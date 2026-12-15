import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Grade, Lang, Question, Store } from "../types";
import { CATEGORY_BY_ID } from "../data";
import { allQuestions } from "../lib/bank";
import { pick, t } from "../lib/i18n";
import { buildQueue, dayKey, freshCard, previewInterval, schedule, todaySession } from "../lib/srs";
import type { SampleFn, Tts } from "../lib/claude";
import { buildPrompt, hasContent, parseFeedback, type Feedback } from "../lib/feedback";
import { CatTag, DiffTag, pad2 } from "./bits";
import { Hints } from "./Hints";

interface Props {
  store: Store;
  setStore: (fn: (prev: Store) => Store) => void;
  lang: Lang;
  pinned: string | null;
  onPinnedConsumed: () => void;
  sample: SampleFn | null;
  tts: Tts | null;
  onProgress: (ratio: number) => void;
}

type LabelKey = "gradeAgain" | "gradeHard" | "gradeGood" | "gradeEasy";
type HintKey = "gradeAgainHint" | "gradeHardHint" | "gradeGoodHint" | "gradeEasyHint";

const GRADES: { grade: Grade; labelKey: LabelKey; hintKey: HintKey }[] = [
  { grade: "again", labelKey: "gradeAgain", hintKey: "gradeAgainHint" },
  { grade: "hard", labelKey: "gradeHard", hintKey: "gradeHardHint" },
  { grade: "good", labelKey: "gradeGood", hintKey: "gradeGoodHint" },
  { grade: "easy", labelKey: "gradeEasy", hintKey: "gradeEasyHint" },
];

export function Drill({
  store,
  setStore,
  lang,
  pinned,
  onPinnedConsumed,
  sample,
  tts,
  onProgress,
}: Props) {
  const queue = useMemo(() => buildQueue(allQuestions(store), store), [store]);
  const profileKey = `${store.profile.track}|${store.profile.region}|${store.profile.fields.join(",")}|${store.profile.dailyGoal}`;

  const [ids, setIds] = useState<string[]>([]);
  const [pos, setPos] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [note, setNote] = useState("");
  const [showAlt, setShowAlt] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [fbState, setFbState] = useState<"idle" | "running" | "failed" | "empty">("idle");
  const [speaking, setSpeaking] = useState(false);
  const startedAt = useRef(Date.now());
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const session = todaySession(buildQueue(allQuestions(store), store), store.profile.dailyGoal);
    setIds(session.map((q) => q.id));
    setPos(0);
    // 프로필 변화에만 반응한다. 채점할 때마다 오늘의 묶음이 흔들리면 안 된다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileKey]);

  useEffect(() => {
    if (!pinned) return;
    setIds((prev) => [pinned, ...prev.filter((id) => id !== pinned)]);
    setPos(0);
    onPinnedConsumed();
  }, [pinned, onPinnedConsumed]);

  const session = useMemo(
    () =>
      ids
        .map((id) => allQuestions(store).find((q) => q.id === id))
        .filter((q): q is Question => !!q),
    [ids, store],
  );
  const current: Question | null = session[pos] ?? null;

  useEffect(() => {
    onProgress(ids.length === 0 ? 0 : Math.min(1, pos / ids.length));
  }, [pos, ids.length, onProgress]);

  useEffect(() => {
    setShowHints(false);
    setShowAlt(false);
    setNote("");
    setFeedback(null);
    setFbState("idle");
    startedAt.current = Date.now();
    abortRef.current?.abort();
    abortRef.current = null;
    if (tts) tts.stop();
  }, [current?.id, tts]);

  useEffect(() => {
    if (!tts) return;
    tts.onState(({ state }) => setSpeaking(state === "speaking"));
  }, [tts]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const lastNote = useMemo(() => {
    if (!current) return "";
    for (let i = store.logs.length - 1; i >= 0; i -= 1) {
      const log = store.logs[i];
      if (log.qid === current.id && log.notes.trim()) return log.notes;
    }
    return "";
  }, [current, store.logs]);

  const grade = useCallback(
    (g: Grade) => {
      if (!current) return;
      const qid = current.id;
      const seconds = Math.min(3600, Math.round((Date.now() - startedAt.current) / 1000));
      setStore((prev) => {
        const card = prev.cards[qid] ?? freshCard(qid);
        const today = dayKey(Date.now());
        return {
          ...prev,
          cards: { ...prev.cards, [qid]: schedule(card, g) },
          logs: [
            ...prev.logs.slice(-499),
            { id: `${qid}-${Date.now()}`, qid, ts: Date.now(), grade: g, notes: note.trim(), seconds },
          ],
          days: prev.days.includes(today) ? prev.days : [...prev.days, today],
        };
      });
      if (g === "again") setIds((prev) => [...prev, qid]);
      setPos((p) => p + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [current, note, setStore],
  );

  const pullMore = useCallback(() => {
    const next = todaySession(buildQueue(allQuestions(store), store), store.profile.dailyGoal)
      .map((q) => q.id)
      .filter((id) => !ids.includes(id));
    const extra =
      next.length > 0
        ? next
        : queue.all
            .map((q) => q.id)
            .filter((id) => !ids.includes(id))
            .slice(0, store.profile.dailyGoal);
    if (extra.length === 0) return;
    setIds((prev) => [...prev, ...extra]);
    setPos(ids.length);
  }, [ids, queue, store]);

  const speak = useCallback(() => {
    if (!tts || !current) return;
    if (speaking) {
      tts.stop();
      return;
    }
    tts.speak(pick(current.q, lang), { language: lang }).catch(() => setSpeaking(false));
  }, [tts, current, lang, speaking]);

  const askClaude = useCallback(async () => {
    if (!sample || !current) return;
    if (!note.trim()) {
      setFbState("empty");
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setFbState("running");
    setFeedback(null);
    const ctx =
      lang === "ko"
        ? `${store.profile.track === "phd" ? "미국 박사과정 지원" : "취업"} 면접, ${store.profile.region === "us" ? "미국·해외" : "국내"} 시장`
        : `${store.profile.track === "phd" ? "US PhD admissions" : "industry job"} interview, ${store.profile.region === "us" ? "US / global" : "Korea"} market`;
    try {
      const res = await sample(buildPrompt(current, note, lang, ctx), {
        signal: controller.signal,
        modelTier: "default",
        onText: ({ text }) => setFeedback(parseFeedback(text)),
      });
      const parsed = parseFeedback(res.text);
      setFeedback(parsed);
      setFbState(hasContent(parsed) ? "idle" : "failed");
    } catch {
      if (!controller.signal.aborted) setFbState("failed");
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  }, [sample, current, note, lang, store.profile]);

  const rail = (
    <aside className="rail">
      <div className="rail-sect">
        <span className="micro">{t("drillHeading", lang)}</span>
        <div className="steps">
          {session.map((q, i) => (
            <span
              key={`${q.id}-${i}`}
              className={`step ${i < pos ? "done" : ""} ${i === pos ? "now" : ""}`}
            >
              <i className="tick" />
              <span>{pad2(i + 1)}</span>
              <span className="ttl">{pick(CATEGORY_BY_ID[q.cat].name, lang)}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="rail-sect">
        <span className="micro">{t("queueLabel", lang)}</span>
        <div className={`kv ${queue.due.length > 0 ? "hot" : ""}`}>
          <span>{t("dueToday", lang)}</span>
          <b>{queue.due.length}</b>
        </div>
        <div className="kv">
          <span>{t("filterNew", lang)}</span>
          <b>{queue.fresh.length}</b>
        </div>
        <div className="kv">
          <span>{t("totalLabel", lang)}</span>
          <b>{queue.all.length}</b>
        </div>
      </div>
    </aside>
  );

  if (queue.all.length === 0) {
    return (
      <>
        {rail}
        <div className="stage">
          <div className="state">
            <h2>{t("drillHeading", lang)}</h2>
            <p>{t("drillEmpty", lang)}</p>
          </div>
        </div>
      </>
    );
  }

  if (!current) {
    return (
      <>
        {rail}
        <div className="stage">
          <div className="state enter">
            <span className="micro" style={{ display: "block", marginBottom: 14 }}>
              {t("drillHeading", lang)}
            </span>
            <h2>{t("drillDone", lang)}</h2>
            <p>{t("drillDoneBody", lang)}</p>
            <button type="button" className="btn" onClick={pullMore}>
              {t("drillMore", lang)}
            </button>
          </div>
          <Manual lang={lang} />
        </div>
      </>
    );
  }

  const card = store.cards[current.id] ?? freshCard(current.id);
  const starred = store.starred.includes(current.id);

  return (
    <>
      {rail}
      <div className="stage">
        <div key={current.id} className="enter">
          <div className="eyebrow">
            <span className="idx">
              {pad2(pos + 1)} / {pad2(ids.length)}
            </span>
            <CatTag q={current} lang={lang} />
            <DiffTag diff={current.diff} lang={lang} />
            {card.reps > 0 ? (
              <span className="tag plain">
                {t("nextIn", lang)} {card.interval}
                {t("dayUnit", lang)}
              </span>
            ) : null}
            <span className="grow" />
            {tts ? (
              <button type="button" className="tbtn" onClick={speak}>
                {speaking ? t("speaking", lang) : t("speak", lang)}
              </button>
            ) : null}
            <button
              type="button"
              className="tbtn"
              aria-pressed={showAlt}
              onClick={() => setShowAlt((v) => !v)}
            >
              {t("otherLang", lang)}
            </button>
            <button
              type="button"
              className="tbtn"
              aria-pressed={starred}
              onClick={() =>
                setStore((prev) => ({
                  ...prev,
                  starred: starred
                    ? prev.starred.filter((id) => id !== current.id)
                    : [...prev.starred, current.id],
                }))
              }
            >
              {starred ? t("starred", lang) : t("star", lang)}
            </button>
          </div>

          <h2 className={`question${lang === "en" ? " question-en" : ""}`}>
            {pick(current.q, lang)}
          </h2>
          {showAlt ? <p className="q-alt">{pick(current.q, lang === "ko" ? "en" : "ko")}</p> : null}
        </div>

        <div className="compose">
          <div className="head">
            <span className="micro">{t("notesLabel", lang)}</span>
            <span className="grow" />
            <span className="mono">
              {note.trim() ? note.trim().split(/\s+/).length : 0} {lang === "ko" ? "단어" : "w"}
            </span>
          </div>
          {lastNote ? (
            <p className="recall">
              <span className="micro">{t("lastNote", lang)}</span>
              {lastNote}
            </p>
          ) : null}
          <textarea
            id={`note-${current.id}`}
            className="pad"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t("notesPlaceholder", lang)}
          />
          {sample ? (
            <div className="composebar">
              <button
                type="button"
                className="btn line"
                onClick={askClaude}
                disabled={fbState === "running"}
              >
                {fbState === "running" ? t("feedbackRunning", lang) : t("feedback", lang)}
              </button>
              {!feedback && fbState !== "running" ? (
                <span className="hintline">{t("feedbackHint", lang)}</span>
              ) : null}
            </div>
          ) : null}
          {fbState === "empty" ? <p className="alert">{t("feedbackEmpty", lang)}</p> : null}
          {fbState === "failed" ? <p className="alert">{t("feedbackFailed", lang)}</p> : null}
        </div>

        {feedback && hasContent(feedback) ? <Said feedback={feedback} lang={lang} /> : null}

        {showHints ? (
          <>
            <Hints q={current} lang={lang} />
            <div className="reveal">
              <button type="button" className="tbtn" onClick={() => setShowHints(false)}>
                {t("hideHints", lang)}
              </button>
            </div>
          </>
        ) : (
          <div className="reveal">
            <button type="button" className="btn line" onClick={() => setShowHints(true)}>
              {t("showHints", lang)}
            </button>
            <p>{t("hintsLocked", lang)}</p>
          </div>
        )}

        <div className="verdictbar">
          <span className="micro">{t("gradePrompt", lang)}</span>
          <div className="marks">
            {GRADES.map((g) => (
              <button key={g.grade} type="button" className={g.grade} onClick={() => grade(g.grade)}>
                <b>{t(g.labelKey, lang)}</b>
                <small>{t(g.hintKey, lang)}</small>
                <span className="when">
                  {g.grade === "again"
                    ? lang === "ko"
                      ? "오늘 다시"
                      : "today"
                    : `+${previewInterval(card, g.grade)}${t("dayUnit", lang)}`}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Said({ feedback, lang }: { feedback: Feedback; lang: Lang }) {
  const structured =
    feedback.verdict || feedback.strong.length || feedback.missing.length || feedback.rewrite;
  return (
    <div className="said">
      <span className="micro">{t("feedback", lang)}</span>
      {structured ? (
        <>
          {feedback.verdict ? <p className="verdict">{feedback.verdict}</p> : null}
          {feedback.strong.length > 0 ? (
            <>
              <h5>{lang === "ko" ? "살릴 것" : "Keep"}</h5>
              <ul>
                {feedback.strong.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </>
          ) : null}
          {feedback.missing.length > 0 ? (
            <>
              <h5>{lang === "ko" ? "빠진 것" : "Missing"}</h5>
              <ul>
                {feedback.missing.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </>
          ) : null}
          {feedback.rewrite ? (
            <>
              <h5>{lang === "ko" ? "이렇게 열어 보세요" : "Try opening like this"}</h5>
              <p className="rewrite">{feedback.rewrite}</p>
            </>
          ) : null}
          {feedback.followup ? (
            <p className="fup">
              <span className="micro" style={{ marginRight: 8 }}>
                {lang === "ko" ? "꼬리질문" : "Follow-up"}
              </span>
              {feedback.followup}
            </p>
          ) : null}
        </>
      ) : (
        <pre>{feedback.raw}</pre>
      )}
    </div>
  );
}

export function Manual({ lang }: { lang: Lang }) {
  return (
    <section className="manual">
      <span className="micro">{t("howTitle", lang)}</span>
      <ol>
        <li>{t("how1", lang)}</li>
        <li>{t("how2", lang)}</li>
        <li>{t("how3", lang)}</li>
      </ol>
      <p className="note">{t("shareNote", lang)}</p>
    </section>
  );
}
