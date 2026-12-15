export type Lang = "ko" | "en";

/** auto는 보는 사람의 시스템 설정을 따른다. */
export type Theme = "auto" | "light" | "dark";

/** 지원 트랙 — 미국 박사과정 지원인지, 취업인지. */
export type Track = "phd" | "job";

/** 면접 시장 — 미국·해외인지 국내인지. 질문 문화가 꽤 다르다. */
export type Region = "us" | "kr";

/** 전공 분야. "any"는 분야를 가리지 않는 질문. */
export type Field =
  | "ml"
  | "neuro"
  | "cs"
  | "robo"
  | "stats"
  | "medai"
  | "ds"
  | "hci"
  | "hw"
  | "any";

export type CategoryId =
  | "story"
  | "fit"
  | "vision"
  | "depth"
  | "critique"
  | "behavioral"
  | "craft"
  | "collab"
  | "pressure"
  | "ask";

/** 1 = 거의 반드시 나온다, 2 = 자주 나온다, 3 = 깊게 파고들 때 나온다. */
export type Difficulty = 1 | 2 | 3;

export interface Bilingual {
  ko: string;
  en: string;
}

export interface Question {
  id: string;
  track: Track[];
  region: Region[];
  field: Field[];
  cat: CategoryId;
  diff: Difficulty;
  /** 면접장에서 실제로 던져지는 문장. */
  q: Bilingual;
  /** 면접관이 이 질문으로 확인하려는 것. */
  asks: Bilingual;
  /** 답변을 어떤 뼈대로 짤지. */
  frame: Bilingual;
  /** 지원자들이 여기서 가장 자주 무너지는 지점. */
  trap?: Bilingual;
  /** 이어서 들어올 가능성이 큰 꼬리질문. */
  probes?: Bilingual[];
}

export interface Category {
  id: CategoryId;
  name: Bilingual;
  blurb: Bilingual;
  /** 카테고리 칩 색을 고르는 키. */
  tone: "research" | "people" | "craft" | "edge";
}

/** 간격 반복 카드 한 장의 상태. */
export interface CardState {
  qid: string;
  /** 다음 복습 예정일 (epoch ms). */
  due: number;
  /** 현재 간격 (일). */
  interval: number;
  /** 난이도 계수. 2.5에서 시작해 1.3까지 떨어진다. */
  ease: number;
  reps: number;
  lapses: number;
  lastGrade: Grade | null;
  lastSeen: number | null;
}

/** 답변 직후 자기 평가. SM-2의 0~5를 4단계로 줄인 것. */
export type Grade = "again" | "hard" | "good" | "easy";

export interface AnswerLog {
  id: string;
  qid: string;
  ts: number;
  grade: Grade;
  /** 입력해 둔 답변 메모. */
  notes: string;
  seconds: number;
}

export interface Profile {
  track: Track;
  region: Region;
  fields: Field[];
  /** 하루 훈련 분량 (질문 수). */
  dailyGoal: number;
}

/** 공고 하나의 진행 단계. */
export type JobStage = "watch" | "applied" | "screen" | "onsite" | "offer" | "closed";

/** 지원 중인 채용 공고 또는 박사과정 모집. */
export interface JobPosting {
  id: string;
  company: string;
  role: string;
  /** 공고 링크. LinkedIn, 회사 채용 페이지, 교수 홈페이지 등. */
  url: string;
  location: string;
  stage: JobStage;
  /** YYYY-MM-DD, 없으면 "". */
  deadline: string;
  /** 다음에 할 일 한 줄. */
  next: string;
  nextOn: string;
  notes: string;
  /** 공고에서 뽑아 둔 요구 역량. 질문을 고르는 데 쓴다. */
  keywords: string[];
  /** 이 공고에 붙여 둔 질문 id. 생성된 질문은 job- 으로 시작한다. */
  qids: string[];
  track: Track;
  region: Region;
  created: number;
  updated: number;
}

export interface Store {
  version: 1;
  profile: Profile;
  cards: Record<string, CardState>;
  logs: AnswerLog[];
  starred: string[];
  /** 훈련을 완료한 날짜들 (YYYY-MM-DD). */
  days: string[];
  lang: Lang;
  theme: Theme;
  /** 지원 현황. */
  jobs: JobPosting[];
  /** 공고에서 만들어진 질문. 기본 은행과 합쳐서 같은 방식으로 훈련한다. */
  custom: Question[];
}
