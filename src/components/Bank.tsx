import { useMemo, useState } from "react";
import type { CategoryId, Lang, Store } from "../types";
import { CATEGORIES } from "../data";
import { allQuestions } from "../lib/bank";
import { pick, t } from "../lib/i18n";
import { matchesProfile } from "../lib/srs";
import { CatTag, DiffTag, pad3 } from "./bits";
import { Hints } from "./Hints";

type Filter = "all" | "new" | "due" | "starred";
const FILTERS: Filter[] = ["all", "new", "due", "starred"];
const FILTER_KEY = {
  all: "filterAll",
  new: "filterNew",
  due: "filterDue",
  starred: "filterStarred",
} as const;

interface Props {
  store: Store;
  setStore: (fn: (prev: Store) => Store) => void;
  lang: Lang;
  onDrill: (qid: string) => void;
}

export function Bank({ store, setStore, lang, onDrill }: Props) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [filter, setFilter] = useState<Filter>("all");

  const now = Date.now();
  const inProfile = useMemo(
    () => allQuestions(store).filter((q) => matchesProfile(q, store.profile)),
    [store],
  );

  const byFilter = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return inProfile.filter((q) => {
      const card = store.cards[q.id];
      if (filter === "starred" && !store.starred.includes(q.id)) return false;
      if (filter === "due" && !(card && card.reps > 0 && card.due <= now)) return false;
      if (filter === "new" && card && card.reps > 0) return false;
      if (!needle) return true;
      return (
        q.q.ko.toLowerCase().includes(needle) ||
        q.q.en.toLowerCase().includes(needle) ||
        q.asks.ko.toLowerCase().includes(needle) ||
        q.asks.en.toLowerCase().includes(needle)
      );
    });
  }, [inProfile, query, filter, store.cards, store.starred, now]);

  const list = useMemo(
    () => (cat === "all" ? byFilter : byFilter.filter((q) => q.cat === cat)),
    [byFilter, cat],
  );

  const cats = useMemo(
    () =>
      CATEGORIES.map((c) => ({ c, n: byFilter.filter((q) => q.cat === c.id).length })).filter(
        (r) => inProfile.some((q) => q.cat === r.c.id),
      ),
    [byFilter, inProfile],
  );

  const active = cat === "all" ? null : CATEGORIES.find((c) => c.id === cat)!;

  return (
    <>
      <aside className="rail">
        <div className="rail-sect">
          <span className="micro">{t("searchPlaceholder", lang)}</span>
          <input
            className="seek"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="···"
            aria-label={t("searchPlaceholder", lang)}
          />
        </div>
        <div className="rail-sect">
          <span className="micro">{t("viewLabel", lang)}</span>
          <div className="opts">
            {FILTERS.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {t(FILTER_KEY[f], lang)}
              </button>
            ))}
          </div>
        </div>
        <div className="rail-sect">
          <span className="micro">{t("catLabel", lang)}</span>
          <div className="railnav">
            <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
              {t("filterAll", lang)}
              <span className="n">{byFilter.length}</span>
            </button>
            {cats.map(({ c, n }) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
              >
                {pick(c.name, lang)}
                <span className="n">{n}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="stage">
        <div className="bankhead">
          <h2>{active ? pick(active.name, lang) : t("navBank", lang)}</h2>
          <span className="mono">
            {list.length} {t("bankCount", lang)}
          </span>
          {active ? <p className="blurb">{pick(active.blurb, lang)}</p> : null}
        </div>

        {list.length === 0 ? <p className="empty">{t("noMatch", lang)}</p> : null}

        <div className="rows">
          {list.map((q, i) => {
            const starred = store.starred.includes(q.id);
            const card = store.cards[q.id];
            return (
              <details className="row" key={q.id}>
                <summary>
                  <span className="no">{pad3(i + 1)}</span>
                  <span className="txt">{pick(q.q, lang)}</span>
                  <span className="meta">
                    <CatTag q={q} lang={lang} />
                    <DiffTag diff={q.diff} lang={lang} />
                    {card && card.reps > 0 ? (
                      <span className="tag plain">
                        {t("nextIn", lang)} {card.interval}
                        {t("dayUnit", lang)}
                      </span>
                    ) : null}
                    {starred ? <span className="tag plain">{t("starred", lang)}</span> : null}
                  </span>
                </summary>
                <div className="rowbody">
                  <p className="q-alt" style={{ marginTop: 0, marginBottom: 18 }}>
                    {pick(q.q, lang === "ko" ? "en" : "ko")}
                  </p>
                  <Hints q={q} lang={lang} />
                  <div className="acts">
                    <button type="button" className="btn" onClick={() => onDrill(q.id)}>
                      {t("practiceThis", lang)}
                    </button>
                    <button
                      type="button"
                      className="btn line"
                      aria-pressed={starred}
                      onClick={() =>
                        setStore((prev) => ({
                          ...prev,
                          starred: starred
                            ? prev.starred.filter((id) => id !== q.id)
                            : [...prev.starred, q.id],
                        }))
                      }
                    >
                      {starred ? t("starred", lang) : t("star", lang)}
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </>
  );
}
