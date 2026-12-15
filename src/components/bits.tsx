import type { CSSProperties, ReactNode } from "react";
import type { Category, Difficulty, Lang, Question } from "../types";
import { CATEGORY_BY_ID } from "../data";
import { pick, t } from "../lib/i18n";

/**
 * 색을 쓰지 않으므로 카테고리는 점의 형태로 구분한다.
 * 채운 원 · 빈 원 · 채운 사각 · 빈 사각.
 */
export type Tone = Category["tone"];

export function CatTag({ q, lang }: { q: Question; lang: Lang }) {
  const cat = CATEGORY_BY_ID[q.cat];
  return (
    <span className="tag" data-tone={cat.tone}>
      {pick(cat.name, lang)}
    </span>
  );
}

export function DiffTag({ diff, lang }: { diff: Difficulty; lang: Lang }) {
  const key = diff === 1 ? "diff1" : diff === 2 ? "diff2" : "diff3";
  return <span className={`tag plain${diff === 1 ? " must" : ""}`}>{t(key, lang)}</span>;
}

interface OptsProps<T extends string> {
  label: string;
  value: T | T[];
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  multi?: boolean;
  /** 선택지가 많을 때 설정 그리드 한 줄을 통째로 쓴다. */
  wide?: boolean;
}

export function Opts<T extends string>({
  label,
  value,
  options,
  onChange,
  multi = false,
  wide = false,
}: OptsProps<T>) {
  const on = (v: T) => (Array.isArray(value) ? value.includes(v) : value === v);
  return (
    <div className={wide ? "ctrl wide" : "ctrl"}>
      <span className="micro">{label}</span>
      <div className="opts" role={multi ? "group" : "radiogroup"} aria-label={label}>
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={on(o.value)} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Figure({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="fig">
      <span className="micro">{label}</span>
      <div className="v">
        {value}
        {sub ? <u>{sub}</u> : null}
      </div>
    </div>
  );
}

export function Meter({ name, pct }: { name: string; pct: number }) {
  return (
    <div className="meter">
      <span className="nm" title={name}>
        {name}
      </span>
      <span className="ln">
        <i style={{ width: `${pct}%` } as CSSProperties} />
      </span>
      <span className="pc">{pct}</span>
    </div>
  );
}

/** 번호는 그냥 번호로 보이게 둔다. 0을 채우면 장식처럼 읽힌다. */
export const pad2 = (n: number): string => `${n}`;
export const pad3 = (n: number): string => `${n}`;
