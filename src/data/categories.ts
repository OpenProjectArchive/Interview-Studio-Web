import type { Category } from "../types";

export const CATEGORIES: Category[] = [
  {
    id: "story",
    tone: "research",
    name: { ko: "연구 스토리", en: "Research story" },
    blurb: {
      ko: "내가 한 일을 3분, 1분, 20초 길이로 각각 말할 수 있는가.",
      en: "Can you tell what you did in three minutes, one minute, and twenty seconds.",
    },
  },
  {
    id: "fit",
    tone: "people",
    name: { ko: "지원 동기와 핏", en: "Fit and motivation" },
    blurb: {
      ko: "왜 하필 여기인가. 조사해 왔는지 30초면 드러납니다.",
      en: "Why here, of all places. Thirty seconds shows whether you did the reading.",
    },
  },
  {
    id: "vision",
    tone: "research",
    name: { ko: "연구 비전", en: "Research vision" },
    blurb: {
      ko: "앞으로 5년간 무엇을 하고 싶은지, 남의 말이 아닌 내 말로.",
      en: "What you want to spend five years on, in your own words.",
    },
  },
  {
    id: "depth",
    tone: "craft",
    name: { ko: "전공 심층", en: "Technical depth" },
    blurb: {
      ko: "아는 것과 안다고 믿는 것을 가르는 질문들.",
      en: "The questions that separate knowing from thinking you know.",
    },
  },
  {
    id: "critique",
    tone: "research",
    name: { ko: "논문 비평과 디펜스", en: "Critique and defense" },
    blurb: {
      ko: "남의 논문을 읽는 눈, 그리고 내 결과를 지키는 힘.",
      en: "Reading someone else's paper, and holding your own ground.",
    },
  },
  {
    id: "behavioral",
    tone: "people",
    name: { ko: "행동 면접", en: "Behavioral" },
    blurb: {
      ko: "실제 사건 하나로 답합니다. 일반론으로 답하면 바로 감점.",
      en: "Answer with one real episode. Generalities lose points immediately.",
    },
  },
  {
    id: "craft",
    tone: "craft",
    name: { ko: "실무와 엔지니어링", en: "Engineering craft" },
    blurb: {
      ko: "연구를 굴러가는 것으로 만들어 본 적이 있는가.",
      en: "Have you ever made research into something that runs.",
    },
  },
  {
    id: "collab",
    tone: "people",
    name: { ko: "협업과 갈등", en: "Collaboration and conflict" },
    blurb: {
      ko: "같이 일하기 괜찮은 사람인지 보는 자리.",
      en: "Whether you are someone they want in the room for five years.",
    },
  },
  {
    id: "pressure",
    tone: "edge",
    name: { ko: "압박과 돌발", en: "Pressure and curveballs" },
    blurb: {
      ko: "흔들렸을 때 어떤 사람이 되는지를 봅니다.",
      en: "Who you become when you are pushed.",
    },
  },
  {
    id: "ask",
    tone: "edge",
    name: { ko: "역질문", en: "Questions you ask" },
    blurb: {
      ko: "평가의 절반. 여기서 준비 수준이 그대로 드러납니다.",
      en: "Half the evaluation. Your preparation shows here more than anywhere.",
    },
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<Category["id"], Category>;
