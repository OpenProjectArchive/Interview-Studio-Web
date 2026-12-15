import { useMemo } from "react";
import type { Lang, Question, Store } from "../types";
import { CATEGORIES, QUESTIONS } from "../data";
import { pick, t } from "../lib/i18n";
import { Hints } from "./Hints";

/** 설정 막대의 분야 버튼과 같은 순서. 여기서는 보여 주기만 한다. */
const FIELD_KEYS = [
  "fieldMl",
  "fieldNeuro",
  "fieldCs",
  "fieldDs",
  "fieldStats",
  "fieldMedai",
  "fieldRobo",
  "fieldHci",
  "fieldHw",
] as const;

interface HomeProps {
  store: Store;
  lang: Lang;
  /** 미리보기로 보여 줄 질문. 보통 지금 프로필의 첫 질문. */
  peek: Question | undefined;
  onStart: () => void;
  onBrowse: () => void;
  onDrill: (qid: string) => void;
}

export function Home({ store, lang, peek, onStart, onBrowse, onDrill }: HomeProps) {
  const byCat = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of QUESTIONS) counts.set(q.cat, (counts.get(q.cat) ?? 0) + 1);
    return counts;
  }, []);

  const started = store.logs.length > 0;

  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">{t("homeEyebrow", lang)}</p>
        <h1>{t("homeTitle", lang)}</h1>
        <p className="lede">{t("homeLede", lang)}</p>
        <div className="cta">
          <button type="button" className="btn primary big" onClick={onStart}>
            {t(started ? "homeResume" : "homeStart", lang)}
          </button>
          <button type="button" className="btn line big" onClick={onBrowse}>
            {t("homeBrowse", lang)}
          </button>
        </div>
        <p className="blurb">{t("homeNote", lang)}</p>
      </section>

      <section className="numbers">
        <div className="num-cell">
          <strong>{QUESTIONS.length}</strong>
          <span>{t("homeStatQ", lang)}</span>
        </div>
        <div className="num-cell">
          <strong>{FIELD_KEYS.length}</strong>
          <span>{t("homeStatField", lang)}</span>
        </div>
        <div className="num-cell">
          <strong>{CATEGORIES.length}</strong>
          <span>{t("homeStatCat", lang)}</span>
        </div>
        <div className="num-cell">
          <strong>{t("homeStatLangValue", lang)}</strong>
          <span>{t("homeStatLang", lang)}</span>
        </div>
      </section>

      <section className="hsect">
        <h2>{t("homeWhyTitle", lang)}</h2>
        <div className="whygrid">
          <article className="why">
            <h3>{t("homeWhy1", lang)}</h3>
            <p>{t("homeWhy1Body", lang)}</p>
          </article>
          <article className="why">
            <h3>{t("homeWhy2", lang)}</h3>
            <p>{t("homeWhy2Body", lang)}</p>
          </article>
          <article className="why">
            <h3>{t("homeWhy3", lang)}</h3>
            <p>{t("homeWhy3Body", lang)}</p>
          </article>
          <article className="why">
            <h3>{t("homeWhy4", lang)}</h3>
            <p>{t("homeWhy4Body", lang)}</p>
          </article>
        </div>
      </section>

      <section className="hsect">
        <h2>{t("homeHowTitle", lang)}</h2>
        <ol className="howsteps">
          <li>
            <span className="step-n">1</span>
            <p>{t("how1", lang)}</p>
          </li>
          <li>
            <span className="step-n">2</span>
            <p>{t("how2", lang)}</p>
          </li>
          <li>
            <span className="step-n">3</span>
            <p>{t("how3", lang)}</p>
          </li>
        </ol>
      </section>

      <section className="hsect">
        <h2>{t("homeInsideTitle", lang)}</h2>
        <ul className="catgrid">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <div className="cat-top">
                <span className="cat-name">{pick(c.name, lang)}</span>
                <span className="cat-n">{byCat.get(c.id) ?? 0}</span>
              </div>
              <p>{pick(c.blurb, lang)}</p>
            </li>
          ))}
        </ul>
        <div className="fieldsblock">
          <span className="micro">{t("homeFieldsTitle", lang)}</span>
          <div className="fieldchips">
            {FIELD_KEYS.map((k) => (
              <span key={k} className="tag">
                {t(k, lang)}
              </span>
            ))}
          </div>
          <p className="blurb">{t("homeFieldsNote", lang)}</p>
        </div>
      </section>

      {peek ? (
        <section className="hsect">
          <h2>{t("homePeekTitle", lang)}</h2>
          <div className="peek">
            <h3>{pick(peek.q, lang)}</h3>
            <p className="q-alt">{pick(peek.q, lang === "ko" ? "en" : "ko")}</p>
            <Hints q={peek} lang={lang} />
            <button type="button" className="btn line" onClick={() => onDrill(peek.id)}>
              {t("homePeekStart", lang)}
            </button>
          </div>
        </section>
      ) : null}

      <section className="hend">
        <h2>{t("homeEndTitle", lang)}</h2>
        <p>{t("homeEndBody", lang)}</p>
        <button type="button" className="btn primary big" onClick={onStart}>
          {t(started ? "homeResume" : "homeStart", lang)}
        </button>
        <p className="blurb">{t("shareNote", lang)}</p>
      </section>
    </main>
  );
}
