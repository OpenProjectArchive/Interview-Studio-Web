import { useCallback, useEffect, useMemo, useState } from "react";
import type { Field, Lang, Region, Store, Theme, Track } from "./types";
import { allQuestions } from "./lib/bank";
import { t } from "./lib/i18n";
import { buildQueue } from "./lib/srs";
import { loadStore, saveStore } from "./lib/storage";
import { getSample, getTts, type SampleFn, type Tts } from "./lib/claude";
import { Opts } from "./components/bits";
import { Drill, Manual } from "./components/Drill";
import { Bank } from "./components/Bank";
import { Progress } from "./components/Progress";
import { Jobs } from "./components/Jobs";
import { Home } from "./components/Home";

type View = "home" | "today" | "bank" | "jobs" | "progress";
const VIEWS: View[] = ["home", "today", "bank", "jobs", "progress"];
const NAV_KEY = {
  home: "navHome",
  today: "navDrill",
  bank: "navBank",
  jobs: "navJobs",
  progress: "navProgress",
} as const;

const THEME_CYCLE: Theme[] = ["auto", "light", "dark"];
const THEME_LABEL: Record<Theme, string> = { auto: "AUTO", light: "LIGHT", dark: "DARK" };

const readHash = (): View => {
  const raw = window.location.hash.replace(/^#/, "");
  return (VIEWS as string[]).includes(raw) ? (raw as View) : "home";
};

export default function App() {
  const [store, setStoreRaw] = useState<Store>(() => loadStore());
  const [view, setView] = useState<View>(readHash);
  const [pinned, setPinned] = useState<string | null>(null);
  const [ratio, setRatio] = useState(0);
  const [sample, setSample] = useState<SampleFn | null>(null);
  const [tts, setTts] = useState<Tts | null>(null);

  const setStore = useCallback((fn: (prev: Store) => Store) => {
    setStoreRaw((prev) => {
      const next = fn(prev);
      saveStore(next);
      return next;
    });
  }, []);

  // 보는 사람이 직접 고른 테마. 플랫폼이 쓰는 data-theme은 건드리지 않는다.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("t-light", "t-dark");
    if (store.theme === "light") root.classList.add("t-light");
    if (store.theme === "dark") root.classList.add("t-dark");
  }, [store.theme]);

  useEffect(() => {
    const onHash = () => setView(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // 런타임 기능은 늦게 오거나 아예 없다. 없으면 그 버튼만 빠지고 나머지는 그대로 돈다.
  useEffect(() => {
    let live = true;
    void getSample().then((s) => live && setSample(() => s));
    void getTts().then((s) => live && setTts(s));
    return () => {
      live = false;
    };
  }, []);

  const lang: Lang = store.lang;
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const queue = useMemo(() => buildQueue(allQuestions(store), store), [store]);

  const go = (next: View) => {
    window.location.hash = next;
    setView(next);
    if (next === "home") window.scrollTo({ top: 0 });
  };

  const drillThis = useCallback((qid: string) => {
    setPinned(qid);
    window.location.hash = "today";
    setView("today");
    window.scrollTo({ top: 0 });
  }, []);

  const toggleField = (f: Field) =>
    setStore((prev) => {
      const next = prev.profile.fields.includes(f)
        ? prev.profile.fields.filter((x) => x !== f)
        : [...prev.profile.fields, f];
      // 하나는 남긴다. 전부 끄면 분야 질문이 사라져 훈련이 얇아진다.
      return {
        ...prev,
        profile: { ...prev.profile, fields: next.length ? next : prev.profile.fields },
      };
    });

  const summary = [
    t(store.profile.track === "phd" ? "trackPhd" : "trackJob", lang),
    t(store.profile.region === "us" ? "regionUs" : "regionKr", lang),
    `${queue.all.length} ${t("bankCount", lang)}`,
  ].join("  ·  ");

  return (
    <>
      <div className="topline">
        <i style={{ width: `${Math.round((view === "today" ? ratio : 0) * 100)}%` }} />
      </div>

      <header className="bar">
        <div className="bar-in">
          <a
            className="mark"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
          >
            {t("appName", lang)}
          </a>
          <nav>
            {VIEWS.map((v) => (
              <a
                key={v}
                href={`#${v}`}
                aria-current={view === v ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(v);
                }}
              >
                {t(NAV_KEY[v], lang)}
                {v === "today" && queue.due.length > 0 ? (
                  <span className="n">{queue.due.length}</span>
                ) : null}
              </a>
            ))}
          </nav>
          <div className="bar-right">
            <button
              type="button"
              className="themebtn"
              aria-label={`Theme: ${THEME_LABEL[store.theme]}`}
              onClick={() =>
                setStore((p) => ({
                  ...p,
                  theme: THEME_CYCLE[(THEME_CYCLE.indexOf(p.theme) + 1) % THEME_CYCLE.length],
                }))
              }
            >
              {THEME_LABEL[store.theme]}
            </button>
            <div className="lang" role="group" aria-label="Language">
              <button
                type="button"
                aria-pressed={lang === "ko"}
                onClick={() => setStore((p) => ({ ...p, lang: "ko" }))}
              >
                Ko
              </button>
              <button
                type="button"
                aria-pressed={lang === "en"}
                onClick={() => setStore((p) => ({ ...p, lang: "en" }))}
              >
                En
              </button>
            </div>
          </div>
        </div>
      </header>

      {view === "home" ? null : (
      <details className="settings">
        <summary>
          <span className="micro">{t("setupLabel", lang)}</span>
          <span className="vals">{summary}</span>
          <span className="open">{t("setupOpen", lang)}</span>
        </summary>
        <div className="settings-grid">
          <Opts<Track>
            label={t("trackLabel", lang)}
            value={store.profile.track}
            options={[
              { value: "phd", label: t("trackPhd", lang) },
              { value: "job", label: t("trackJob", lang) },
            ]}
            onChange={(track) => setStore((p) => ({ ...p, profile: { ...p.profile, track } }))}
          />
          <Opts<Region>
            label={t("regionLabel", lang)}
            value={store.profile.region}
            options={[
              { value: "us", label: t("regionUs", lang) },
              { value: "kr", label: t("regionKr", lang) },
            ]}
            onChange={(region) => setStore((p) => ({ ...p, profile: { ...p.profile, region } }))}
          />
          <div className="ctrl">
            <span className="micro">{t("goalLabel", lang)}</span>
            <div className="goal">
              <input
                type="range"
                min={3}
                max={15}
                step={1}
                value={store.profile.dailyGoal}
                aria-label={t("goalLabel", lang)}
                onChange={(e) =>
                  setStore((p) => ({
                    ...p,
                    profile: { ...p.profile, dailyGoal: Number(e.target.value) },
                  }))
                }
              />
              <span className="num">{store.profile.dailyGoal}</span>
            </div>
          </div>
          <Opts<Field>
            label={t("fieldLabel", lang)}
            value={store.profile.fields}
            options={[
              { value: "ml", label: t("fieldMl", lang) },
              { value: "neuro", label: t("fieldNeuro", lang) },
              { value: "cs", label: t("fieldCs", lang) },
              { value: "ds", label: t("fieldDs", lang) },
              { value: "stats", label: t("fieldStats", lang) },
              { value: "medai", label: t("fieldMedai", lang) },
              { value: "robo", label: t("fieldRobo", lang) },
              { value: "hci", label: t("fieldHci", lang) },
              { value: "hw", label: t("fieldHw", lang) },
            ]}
            onChange={toggleField}
            multi
            wide
          />
        </div>
      </details>
      )}

      <div
        className={`canvas${view === "progress" || view === "home" ? " wide" : ""}${
          view === "home" ? " plain" : ""
        }`}
      >
        {view === "home" ? (
          <Home
            store={store}
            lang={lang}
            peek={queue.all[0]}
            onStart={() => {
              go("today");
              window.scrollTo({ top: 0 });
            }}
            onBrowse={() => {
              go("bank");
              window.scrollTo({ top: 0 });
            }}
            onDrill={drillThis}
          />
        ) : null}
        {view === "today" ? (
          <Drill
            store={store}
            setStore={setStore}
            lang={lang}
            pinned={pinned}
            onPinnedConsumed={() => setPinned(null)}
            sample={sample}
            tts={tts}
            onProgress={setRatio}
          />
        ) : null}
        {view === "bank" ? (
          <Bank store={store} setStore={setStore} lang={lang} onDrill={drillThis} />
        ) : null}
        {view === "jobs" ? (
          <Jobs
            store={store}
            setStore={setStore}
            lang={lang}
            sample={sample}
            onDrill={drillThis}
          />
        ) : null}
        {view === "progress" ? (
          <div className="stage">
            <Progress store={store} setStore={setStore} lang={lang} onDrill={drillThis} />
            <Manual lang={lang} />
          </div>
        ) : null}
      </div>
    </>
  );
}
