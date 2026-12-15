import { useMemo, useState } from "react";
import type { JobPosting, JobStage, Lang, Question, Store } from "../types";
import { pick, t } from "../lib/i18n";
import { findQuestion } from "../lib/bank";
import type { SampleFn } from "../lib/claude";
import {
  emptyJob,
  parsePosting,
  postingPrompt,
  searchLinks,
  toQuestions,
} from "../lib/posting";
import { DiffTag } from "./bits";

const STAGES: JobStage[] = ["watch", "applied", "screen", "onsite", "offer", "closed"];
const STAGE_KEY = {
  watch: "jobStageWatch",
  applied: "jobStageApplied",
  screen: "jobStageScreen",
  onsite: "jobStageOnsite",
  offer: "jobStageOffer",
  closed: "jobStageClosed",
} as const;

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

const daysTo = (iso: string): number | null => {
  if (!iso) return null;
  const ms = Date.parse(`${iso}T00:00:00`);
  if (Number.isNaN(ms)) return null;
  return Math.round((ms - today()) / 86_400_000);
};

interface Props {
  store: Store;
  setStore: (fn: (prev: Store) => Store) => void;
  lang: Lang;
  sample: SampleFn | null;
  onDrill: (qid: string) => void;
}

export function Jobs({ store, setStore, lang, sample, onDrill }: Props) {
  const [filter, setFilter] = useState<JobStage | "all">("all");
  const [draft, setDraft] = useState<JobPosting | null>(null);
  const [raw, setRaw] = useState("");
  const [drafted, setDrafted] = useState<Question[]>([]);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const jobs = store.jobs;
  const counts = useMemo(() => {
    const out: Record<string, number> = { all: jobs.length };
    for (const s of STAGES) out[s] = jobs.filter((j) => j.stage === s).length;
    return out;
  }, [jobs]);

  const list = useMemo(() => {
    const picked = filter === "all" ? jobs : jobs.filter((j) => j.stage === filter);
    return [...picked].sort((a, b) => {
      const da = daysTo(a.nextOn || a.deadline);
      const db = daysTo(b.nextOn || b.deadline);
      if (da === null && db === null) return b.updated - a.updated;
      if (da === null) return 1;
      if (db === null) return -1;
      return da - db;
    });
  }, [jobs, filter]);

  const upcoming = useMemo(
    () =>
      jobs
        .map((j) => ({ j, d: daysTo(j.nextOn || j.deadline) }))
        .filter((x): x is { j: JobPosting; d: number } => x.d !== null && x.j.stage !== "closed")
        .sort((a, b) => a.d - b.d)
        .slice(0, 5),
    [jobs],
  );

  const links = useMemo(() => {
    const kws = jobs.flatMap((j) => j.keywords);
    return searchLinks(kws, jobs[0]?.location ?? "", store.profile.region);
  }, [jobs, store.profile.region]);

  const startDraft = () => {
    setDraft(emptyJob(store.profile.track, store.profile.region));
    setDrafted([]);
    setRaw("");
    setFailed(false);
  };

  const patch = (p: Partial<JobPosting>) =>
    setDraft((prev) => (prev ? { ...prev, ...p } : prev));

  const analyse = async () => {
    if (!sample || !draft || !raw.trim()) return;
    setBusy(true);
    setFailed(false);
    try {
      const res = await sample(postingPrompt(raw, lang, draft.track), {
        modelTier: "default",
      });
      const parsed = parsePosting(res.text);
      if (!parsed.company && !parsed.role && parsed.questions.length === 0) {
        setFailed(true);
      } else {
        patch({
          company: parsed.company || draft.company,
          role: parsed.role || draft.role,
          location: parsed.location || draft.location,
          keywords: parsed.keywords,
          notes: parsed.focus ? `${parsed.focus}\n\n${draft.notes}`.trim() : draft.notes,
        });
        setDrafted(toQuestions(parsed, draft.id, draft.track, draft.region));
      }
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const save = () => {
    if (!draft) return;
    const job: JobPosting = {
      ...draft,
      company: draft.company.trim() || (lang === "ko" ? "이름 없는 공고" : "Untitled posting"),
      qids: drafted.map((q) => q.id),
      updated: Date.now(),
    };
    setStore((prev) => ({
      ...prev,
      jobs: [job, ...prev.jobs.filter((j) => j.id !== job.id)],
      custom: [...prev.custom.filter((q) => !q.id.startsWith(`${job.id}-`)), ...drafted],
    }));
    setDraft(null);
    setDrafted([]);
    setRaw("");
  };

  const update = (id: string, p: Partial<JobPosting>) =>
    setStore((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === id ? { ...j, ...p, updated: Date.now() } : j)),
    }));

  const remove = (id: string) =>
    setStore((prev) => ({
      ...prev,
      jobs: prev.jobs.filter((j) => j.id !== id),
      custom: prev.custom.filter((q) => !q.id.startsWith(`${id}-`)),
    }));

  return (
    <>
      <aside className="rail">
        <div className="rail-block">
          <span className="label">{t("jobStage", lang)}</span>
          <ul className="stagelist">
            {(["all", ...STAGES] as const).map((s) => (
              <li key={s}>
                <button
                  type="button"
                  aria-pressed={filter === s}
                  onClick={() => setFilter(s)}
                  disabled={s !== "all" && !counts[s]}
                >
                  <span>{s === "all" ? t("jobAll", lang) : t(STAGE_KEY[s], lang)}</span>
                  <b>{counts[s] ?? 0}</b>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rail-block">
          <span className="label">{t("jobUpcoming", lang)}</span>
          {upcoming.length === 0 ? (
            <p className="muted">{t("jobNothingDue", lang)}</p>
          ) : (
            <ul className="duelist">
              {upcoming.map(({ j, d }) => (
                <li key={j.id}>
                  <span className="who">{j.company}</span>
                  <span className={`when${d < 0 ? " past" : ""}`}>
                    {d === 0
                      ? t("jobToday", lang)
                      : d < 0
                        ? `${-d}${lang === "ko" ? "일 " : "d "}${t("jobPast", lang)}`
                        : `${d}${lang === "ko" ? "" : "d "}${lang === "ko" ? t("jobDaysLeft", lang) : ""}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rail-block">
          <span className="label">{t("jobSearchTitle", lang)}</span>
          <ul className="linklist">
            {links.map((l) => (
              <li key={l.name}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="muted">{t("jobSearchNote", lang)}</p>
        </div>
      </aside>

      <div className="stage">
        <header className="pagehead">
          <div>
            <h2>{t("jobsTitle", lang)}</h2>
            <p>{t("jobsIntro", lang)}</p>
          </div>
          {!draft ? (
            <button type="button" className="btn primary" onClick={startDraft}>
              {t("jobAdd", lang)}
            </button>
          ) : null}
        </header>

        {draft ? (
          <section className="card form">
            <label className="fld">
              <span>{t("jobPasteLabel", lang)}</span>
              <textarea
                rows={7}
                value={raw}
                placeholder={t("jobPastePlaceholder", lang)}
                onChange={(e) => setRaw(e.target.value)}
              />
            </label>

            {sample ? (
              <div className="row-actions">
                <button
                  type="button"
                  className="btn"
                  disabled={busy || !raw.trim()}
                  onClick={() => void analyse()}
                >
                  {busy ? `${t("jobAnalysing", lang)}…` : t("jobAnalyse", lang)}
                </button>
                <p className="muted">
                  {failed ? t("jobAnalyseFailed", lang) : t("jobAnalyseHint", lang)}
                </p>
              </div>
            ) : null}

            <div className="fldgrid">
              <label className="fld">
                <span>{t("jobCompany", lang)}</span>
                <input
                  value={draft.company}
                  onChange={(e) => patch({ company: e.target.value })}
                />
              </label>
              <label className="fld">
                <span>{t("jobRole", lang)}</span>
                <input value={draft.role} onChange={(e) => patch({ role: e.target.value })} />
              </label>
              <label className="fld">
                <span>{t("jobLocation", lang)}</span>
                <input
                  value={draft.location}
                  onChange={(e) => patch({ location: e.target.value })}
                />
              </label>
              <label className="fld">
                <span>{t("jobDeadline", lang)}</span>
                <input
                  type="date"
                  value={draft.deadline}
                  onChange={(e) => patch({ deadline: e.target.value })}
                />
              </label>
              <label className="fld wide">
                <span>{t("jobUrl", lang)}</span>
                <input
                  type="url"
                  placeholder="https://"
                  value={draft.url}
                  onChange={(e) => patch({ url: e.target.value })}
                />
              </label>
            </div>

            {draft.keywords.length > 0 ? (
              <div className="kwrow">
                <span className="label">{t("jobKeywords", lang)}</span>
                <ul className="kws">
                  {draft.keywords.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {drafted.length > 0 ? (
              <div className="qprev">
                <span className="label">
                  {t("jobQuestions", lang)} · {drafted.length}
                </span>
                <ol>
                  {drafted.map((q) => (
                    <li key={q.id}>{q.q.ko}</li>
                  ))}
                </ol>
                <p className="muted">{t("jobInQueue", lang)}</p>
              </div>
            ) : null}

            <div className="row-actions end">
              <button type="button" className="btn ghost" onClick={() => setDraft(null)}>
                {t("jobCancel", lang)}
              </button>
              <button type="button" className="btn primary" onClick={save}>
                {t("jobSave", lang)}
              </button>
            </div>
          </section>
        ) : null}

        {list.length === 0 && !draft ? <p className="empty">{t("jobsEmpty", lang)}</p> : null}

        <ul className="jobs">
          {list.map((j) => {
            const d = daysTo(j.nextOn || j.deadline);
            return (
              <li key={j.id} className="card job">
                <div className="job-head">
                  <div className="job-id">
                    <h3>{j.company}</h3>
                    {j.role ? <p>{j.role}</p> : null}
                    <div className="job-meta">
                      {j.location ? <span>{j.location}</span> : null}
                      {j.deadline ? (
                        <span>
                          {t("jobDeadline", lang)} {j.deadline}
                        </span>
                      ) : null}
                      {j.url ? (
                        <a href={j.url} target="_blank" rel="noopener noreferrer">
                          {t("jobUrl", lang)}
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <div className="job-ctl">
                    <select
                      value={j.stage}
                      aria-label={t("jobStage", lang)}
                      onChange={(e) => update(j.id, { stage: e.target.value as JobStage })}
                    >
                      {STAGES.map((s) => (
                        <option key={s} value={s}>
                          {t(STAGE_KEY[s], lang)}
                        </option>
                      ))}
                    </select>
                    {d !== null ? (
                      <span className={`chip${d < 0 ? " past" : ""}`}>
                        {d === 0 ? t("jobToday", lang) : d < 0 ? `D+${-d}` : `D-${d}`}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="fldgrid">
                  <label className="fld wide">
                    <span>{t("jobNext", lang)}</span>
                    <input
                      value={j.next}
                      placeholder={t("jobNextPlaceholder", lang)}
                      onChange={(e) => update(j.id, { next: e.target.value })}
                    />
                  </label>
                  <label className="fld">
                    <span>{t("jobNext", lang)} · {t("jobDeadline", lang)}</span>
                    <input
                      type="date"
                      value={j.nextOn}
                      onChange={(e) => update(j.id, { nextOn: e.target.value })}
                    />
                  </label>
                </div>

                {j.keywords.length > 0 ? (
                  <ul className="kws">
                    {j.keywords.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                ) : null}

                <details>
                  <summary>
                    {t("jobQuestions", lang)} · {j.qids.length}
                  </summary>
                  {j.qids.length === 0 ? (
                    <p className="muted">{t("jobNoQuestions", lang)}</p>
                  ) : (
                    <ol className="jobqs">
                      {j.qids.map((qid) => {
                        const q = findQuestion(store, qid);
                        if (!q) return null;
                        return (
                          <li key={qid}>
                            <div className="jobq-top">
                              <DiffTag diff={q.diff} lang={lang} />
                              <button type="button" className="link" onClick={() => onDrill(qid)}>
                                {t("jobDrill", lang)}
                              </button>
                            </div>
                            <p className="jobq-q">{pick(q.q, lang)}</p>
                            {pick(q.asks, lang) ? (
                              <p className="jobq-a">{pick(q.asks, lang)}</p>
                            ) : null}
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </details>

                <label className="fld">
                  <span>{t("jobNotes", lang)}</span>
                  <textarea
                    rows={2}
                    value={j.notes}
                    onChange={(e) => update(j.id, { notes: e.target.value })}
                  />
                </label>

                <div className="row-actions end">
                  <button
                    type="button"
                    className="btn warn"
                    title={t("jobDeleteConfirm", lang)}
                    onClick={() => remove(j.id)}
                  >
                    {t("jobDelete", lang)}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
