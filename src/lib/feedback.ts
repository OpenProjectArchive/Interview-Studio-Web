import type { Lang, Question } from "../types";
import { pick } from "./i18n";

export interface Feedback {
  verdict: string;
  strong: string[];
  missing: string[];
  rewrite: string;
  followup: string;
  /** 형식을 벗어난 응답은 통째로 여기에 담아 그대로 보여 준다. */
  raw: string;
}

export function buildPrompt(q: Question, answer: string, lang: Lang, context: string): string {
  const instructions =
    lang === "ko"
      ? [
          "당신은 면접 코치입니다. 아래 답변을 평가하세요.",
          "칭찬은 짧게, 고칠 점은 구체적으로. 추상적인 조언(더 구체적으로 말하세요 같은)은 쓰지 마세요.",
          "답변에 없는 사실을 지어내지 말고, 빠진 자리는 무엇을 채워야 하는지만 지적하세요.",
          "평가는 한국어 존댓말(합니다 체)로 쓰세요. 반말은 쓰지 마세요.",
          "한국어로, 아래 형식만 지켜서 답하세요. 다른 말은 덧붙이지 마세요.",
        ].join(" ")
      : [
          "You are an interview coach. Assess the answer below.",
          "Keep praise short and make the fixes concrete. Do not give abstract advice like be more specific.",
          "Do not invent facts that are not in the answer; for gaps, only say what needs to go there.",
          "Answer in English, in exactly the format below, with nothing added.",
        ].join(" ");

  const format = [
    "VERDICT: <one sentence>",
    "STRONG:",
    "- <point>",
    "MISSING:",
    "- <point>",
    "REWRITE: <a stronger opening, 2-3 sentences, written in the first person as the candidate>",
    "FOLLOWUP: <one probing follow-up question an interviewer would ask next>",
  ].join("\n");

  return [
    instructions,
    "",
    `CONTEXT: ${context}`,
    `QUESTION: ${pick(q.q, lang)}`,
    `WHAT THE INTERVIEWER IS CHECKING: ${pick(q.asks, lang)}`,
    "",
    "CANDIDATE ANSWER:",
    answer.trim(),
    "",
    "FORMAT:",
    format,
  ].join("\n");
}

const SECTIONS = ["VERDICT", "STRONG", "MISSING", "REWRITE", "FOLLOWUP"] as const;
type Section = (typeof SECTIONS)[number];

export function parseFeedback(text: string): Feedback {
  const out: Feedback = {
    verdict: "",
    strong: [],
    missing: [],
    rewrite: "",
    followup: "",
    raw: text.trim(),
  };
  let current: Section | null = null;
  let matched = false;

  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const head = SECTIONS.find((s) => trimmed.toUpperCase().startsWith(`${s}:`));
    if (head) {
      matched = true;
      current = head;
      const rest = trimmed.slice(head.length + 1).trim();
      if (rest) appendTo(out, head, rest);
      continue;
    }
    const headNoColon = SECTIONS.find((s) => trimmed.toUpperCase() === s);
    if (headNoColon) {
      matched = true;
      current = headNoColon;
      continue;
    }
    if (!current) continue;
    const bullet = trimmed.replace(/^[-*•]\s*/, "");
    appendTo(out, current, bullet);
  }

  if (!matched) out.verdict = "";
  return out;
}

function appendTo(out: Feedback, section: Section, value: string): void {
  if (!value) return;
  switch (section) {
    case "VERDICT":
      out.verdict = out.verdict ? `${out.verdict} ${value}` : value;
      break;
    case "STRONG":
      out.strong.push(value);
      break;
    case "MISSING":
      out.missing.push(value);
      break;
    case "REWRITE":
      out.rewrite = out.rewrite ? `${out.rewrite} ${value}` : value;
      break;
    case "FOLLOWUP":
      out.followup = out.followup ? `${out.followup} ${value}` : value;
      break;
  }
}

export const hasContent = (f: Feedback): boolean =>
  Boolean(f.verdict || f.strong.length || f.missing.length || f.rewrite || f.followup);
