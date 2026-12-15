import { useMemo, useState } from "react";
import type { Lang, Store } from "../types";
import { CATEGORIES } from "../data";
import { allQuestions, findQuestion } from "../lib/bank";
import { pick, t } from "../lib/i18n";
import {
  DAY,
  buildQueue,
  dayKey,
  mastery,
  matchesProfile,
  startOfToday,
  streakOf,
  weakness,
} from "../lib/srs";
import { mergeStore } from "../lib/storage";
import { Figure, Meter } from "./bits";

interface Props {
  store: Store;
  setStore: (fn: (prev: Store) => Store) => void;
  lang: Lang;
  onDrill: (qid: string) => void;
}

const WEEKS = 14;

export function Progress({ store, setStore, lang, onDrill }: Props) {
  const [paste, setPaste] = useState("");
  const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const queue = useMemo(() => buildQueue(allQuestions(store), store), [store]);
  const inProfile = useMemo(
    () => allQuestions(store).filter((q) => matchesProfile(q, store.profile)),
    [store],
  );

  const seen = useMemo(
    () => inProfile.filter((q) => (store.cards[q.id]?.reps ?? 0) > 0).length,
    [inProfile, store.cards],
  );

  const rows = useMemo(
    () =>
      CATEGORIES.map((c) => {
        const qs = inProfile.filter((q) => q.cat === c.id);
        return { c, n: qs.length, pct: mastery(qs.map((q) => q.id), store) };
      }).filter((r) => r.n > 0),
    [inProfile, store],
  );

  const weak = useMemo(
    () =>
      inProfile
        .map((q) => ({ q, score: weakness(store.cards[q.id]) }))
        .filter((r) => r.score > 0.4)
        .sort((a, b) => b.score - a.score)
        .slice(0, 6),
    [inProfile, store.cards],
  );

  const recent = useMemo(() => store.logs.slice(-12).reverse(), [store.logs]);

  const cells = useMemo(() => {
    const days = new Set(store.days);
    const today = startOfToday();
    const total = WEEKS * 7;
    const out: { key: string; on: boolean; today: boolean }[] = [];
    for (let i = total - 1; i >= 0; i -= 1) {
      const key = dayKey(today - i * DAY);
      out.push({ key, on: days.has(key), today: i === 0 });
    }
    return out;
  }, [store.days]);

  const copyBackup = () => {
    const text = JSON.stringify(store);
    navigator.clipboard
      .writeText(text)
      .then(() => setMsg({ text: t("copied", lang) }))
      .catch(() => {
        setPaste(text);
        setMsg({ text: t("copied", lang) });
      });
  };

  const restore = () => {
    try {
      const parsed = JSON.parse(paste) as Partial<Store>;
      if (!parsed || typeof parsed !== "object" || !("cards" in parsed)) throw new Error("bad");
      setStore(() => mergeStore(parsed));
      setPaste("");
      setMsg({ text: t("restoreOk", lang) });
    } catch {
      setMsg({ text: t("restoreFail", lang), bad: true });
    }
  };

  return (
    <>
      <div className="figures">
        <Figure label={t("streak", lang)} value={streakOf(store.days)} sub={t("streakUnit", lang)} />
        <Figure label={t("answered", lang)} value={store.logs.length} />
        <Figure label={t("covered", lang)} value={seen} sub={`/ ${inProfile.length}`} />
        <Figure label={t("dueToday", lang)} value={queue.due.length} />
      </div>

      <section className="block">
        <h3>{t("calendarTitle", lang)}</h3>
        <p className="sub">{t("how3", lang)}</p>
        <div className="grid-weeks" aria-hidden="true">
          {cells.map((c) => (
            <i key={c.key} className={`${c.on ? "on" : ""} ${c.today ? "today" : ""}`} title={c.key} />
          ))}
        </div>
      </section>

      <section className="block">
        <h3>{t("masteryTitle", lang)}</h3>
        <p className="sub">{t("masteryNote", lang)}</p>
        <div className="meters">
          {rows.map((r) => (
            <Meter key={r.c.id} name={pick(r.c.name, lang)} pct={r.pct} />
          ))}
        </div>
      </section>

      {weak.length > 0 ? (
        <section className="block">
          <h3>{t("weakTitle", lang)}</h3>
          <p className="sub">{t("weakNote", lang)}</p>
          <div className="entries">
            {weak.map(({ q }) => (
              <div className="entry" key={q.id}>
                <div className="top">
                  <span className="q">{pick(q.q, lang)}</span>
                  <button type="button" className="tbtn" onClick={() => onDrill(q.id)}>
                    {t("practiceThis", lang)}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="block">
        <h3>{t("historyTitle", lang)}</h3>
        {recent.length === 0 ? (
          <p className="empty">{t("noHistory", lang)}</p>
        ) : (
          <div className="entries">
            {recent.map((log) => {
              const q = findQuestion(store, log.qid);
              return (
                <div className="entry" key={log.id}>
                  <div className="top">
                    <span className="q">{q ? pick(q.q, lang) : log.qid}</span>
                    <span className={`badge ${log.grade}`}>
                      {t(
                        log.grade === "again"
                          ? "gradeAgain"
                          : log.grade === "hard"
                            ? "gradeHard"
                            : log.grade === "good"
                              ? "gradeGood"
                              : "gradeEasy",
                        lang,
                      )}
                    </span>
                    <span className="mono">{new Date(log.ts).toLocaleDateString()}</span>
                  </div>
                  {log.notes ? <p className="n">{log.notes}</p> : null}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="keep">
        <span className="micro">{t("backupTitle", lang)}</span>
        <p className="sub" style={{ marginTop: 8, marginBottom: 0 }}>
          {t("backupNote", lang)}
        </p>
        <textarea
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          placeholder={t("restore", lang)}
          aria-label={t("restore", lang)}
        />
        <div className="acts">
          <button type="button" className="btn line" onClick={copyBackup}>
            {t("copyBackup", lang)}
          </button>
          <button type="button" className="btn line" onClick={restore} disabled={!paste.trim()}>
            {t("restore", lang)}
          </button>
          {confirmReset ? (
            <>
              <button
                type="button"
                className="btn warn"
                onClick={() => {
                  setStore(() => ({ ...mergeStore(null), lang: store.lang }));
                  setConfirmReset(false);
                  setMsg(null);
                }}
              >
                {t("resetYes", lang)}
              </button>
              <button type="button" className="btn line" onClick={() => setConfirmReset(false)}>
                {t("cancel", lang)}
              </button>
              <span className="say bad">{t("resetConfirm", lang)}</span>
            </>
          ) : (
            <button type="button" className="btn warn" onClick={() => setConfirmReset(true)}>
              {t("reset", lang)}
            </button>
          )}
          {msg ? <span className={`say ${msg.bad ? "bad" : ""}`}>{msg.text}</span> : null}
        </div>
      </section>
    </>
  );
}
