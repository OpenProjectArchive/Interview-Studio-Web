import type { Lang, Question } from "../types";
import { pick, t } from "../lib/i18n";

/** 질문 하나의 해설. 훈련 화면과 질문 은행이 같은 것을 쓴다. */
export function Hints({ q, lang }: { q: Question; lang: Lang }) {
  return (
    <div className="hints">
      <div className="hint">
        <span className="micro">{t("asksTitle", lang)}</span>
        <p>{pick(q.asks, lang)}</p>
      </div>
      <div className="hint">
        <span className="micro">{t("frameTitle", lang)}</span>
        <p>{pick(q.frame, lang)}</p>
      </div>
      {q.trap ? (
        <div className="hint warnish">
          <span className="micro">{t("trapTitle", lang)}</span>
          <p>{pick(q.trap, lang)}</p>
        </div>
      ) : null}
      {q.probes && q.probes.length > 0 ? (
        <div className="hint">
          <span className="micro">{t("probesTitle", lang)}</span>
          <ul>
            {q.probes.map((p, i) => (
              <li key={i}>{pick(p, lang)}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
