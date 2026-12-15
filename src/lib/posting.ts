import type { CategoryId, Difficulty, JobPosting, Lang, Question, Region, Track } from "../types";

/** Claude에게 공고를 정리시킬 때 쓰는 프롬프트. 형식을 고정해야 파싱이 안정된다. */
export function postingPrompt(raw: string, lang: Lang, track: Track): string {
  const who =
    track === "phd"
      ? lang === "ko"
        ? "대학원·연구직 지원자"
        : "an applicant to a research position"
      : lang === "ko"
        ? "경력직 지원자"
        : "a candidate for this role";
  const head =
    lang === "ko"
      ? `아래는 채용 공고 또는 모집 공고 원문입니다. ${who}의 면접 준비를 돕기 위해 정리해 주세요.`
      : `Below is a job or position posting. Organise it to help ${who} prepare for the interview.`;

  return [
    head,
    "",
    lang === "ko"
      ? "정확히 아래 형식의 평문으로만 답하세요. 머리말, 설명, 마크다운 없이. 설명 문장은 존댓말로 쓰세요."
      : "Answer in exactly this plain-text format. No preamble, no markdown.",
    "",
    "COMPANY: <조직 이름 / organisation>",
    "ROLE: <직무명 / role title>",
    "LOCATION: <근무지 / location>",
    "KEYWORDS: <요구 역량 5~8개를 세미콜론으로 구분 / 5-8 required capabilities, semicolon separated>",
    "FOCUS: <이 공고가 면접에서 가장 깊게 팔 지점 한 줄 / one line on what this interview will dig into>",
    "",
    lang === "ko"
      ? "이어서 이 공고의 면접에서 실제로 나올 법한 질문 6개를 아래 형식으로. 일반론 말고 이 공고의 내용에 붙은 질문으로."
      : "Then six questions this interview is likely to ask, in the format below. Tied to this posting, not generic.",
    "",
    "Q1: <질문 / question> || <면접관이 확인하려는 것 / what it checks> || <답변 뼈대 / how to structure the answer>",
    "Q2: ...",
    "Q3: ...",
    "Q4: ...",
    "Q5: ...",
    "Q6: ...",
    "",
    lang === "ko" ? "--- 공고 원문 ---" : "--- posting ---",
    raw.slice(0, 12_000),
  ].join("\n");
}

export interface ParsedPosting {
  company: string;
  role: string;
  location: string;
  keywords: string[];
  focus: string;
  questions: { q: string; asks: string; frame: string }[];
}

const field = (text: string, name: string): string => {
  const m = text.match(new RegExp(`^${name}\\s*:\\s*(.+)$`, "mi"));
  return m ? m[1].trim() : "";
};

/** 모델 출력은 흔들린다. 줄 단위로 느슨하게 읽고, 없는 항목은 빈칸으로 둔다. */
export function parsePosting(text: string): ParsedPosting {
  const questions: ParsedPosting["questions"] = [];
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*Q\d+\s*:\s*(.+)$/i);
    if (!m) continue;
    const parts = m[1].split("||").map((s) => s.trim());
    if (!parts[0]) continue;
    questions.push({ q: parts[0], asks: parts[1] ?? "", frame: parts[2] ?? "" });
  }
  return {
    company: field(text, "COMPANY"),
    role: field(text, "ROLE"),
    location: field(text, "LOCATION"),
    focus: field(text, "FOCUS"),
    keywords: field(text, "KEYWORDS")
      .split(/[;,]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 10),
    questions,
  };
}

/** 공고 질문을 카테고리로 거칠게 분류한다. 훈련 화면에서 종류를 보여 주기 위한 것. */
function guessCat(q: string): CategoryId {
  const s = q.toLowerCase();
  if (/왜 저희|왜 우리|지원 동기|why (us|this|do you want)|fit|관심/.test(s)) return "fit";
  if (/경험|사례|tell me about a time|했던|적이 있/.test(s)) return "behavioral";
  if (/협업|팀|stakeholder|함께|communicat/.test(s)) return "collab";
  if (/설계|구현|운영|파이프라인|design|implement|production|deploy/.test(s)) return "craft";
  if (/계획|앞으로|향후|roadmap|vision|next/.test(s)) return "vision";
  if (/질문 있|any questions|물어보고/.test(s)) return "ask";
  return "depth";
}

/** 파싱 결과를 훈련 가능한 질문으로 바꾼다. 양쪽 언어에 같은 문장을 넣는다 — 공고는 한 언어로만 쓰여 있다. */
export function toQuestions(
  parsed: ParsedPosting,
  jobId: string,
  track: Track,
  region: Region,
): Question[] {
  return parsed.questions.slice(0, 8).map((item, i) => ({
    id: `${jobId}-q${i + 1}`,
    track: [track],
    region: [region],
    field: ["any"],
    cat: guessCat(item.q),
    diff: (i === 0 ? 1 : 2) as Difficulty,
    q: { ko: item.q, en: item.q },
    asks: { ko: item.asks, en: item.asks },
    frame: { ko: item.frame, en: item.frame },
  }));
}

export const newJobId = (): string => `job-${Date.now().toString(36)}`;

export const emptyJob = (track: Track, region: Region): JobPosting => ({
  id: newJobId(),
  company: "",
  role: "",
  url: "",
  location: "",
  stage: "watch",
  deadline: "",
  next: "",
  nextOn: "",
  notes: "",
  keywords: [],
  qids: [],
  track,
  region,
  created: Date.now(),
  updated: Date.now(),
});

/** 공고 검색 바로가기. 사이트 안에서 가져올 수는 없으니 조건을 조립한 링크만 만든다. */
export function searchLinks(keywords: string[], location: string, region: Region) {
  const kw = encodeURIComponent(keywords.slice(0, 3).join(" ") || "machine learning");
  const loc = encodeURIComponent(location || (region === "kr" ? "South Korea" : "United States"));
  const base = [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/jobs/search/?keywords=${kw}&location=${loc}`,
    },
  ];
  return region === "kr"
    ? [
        ...base,
        { name: "원티드", href: `https://www.wanted.co.kr/search?query=${kw}` },
        { name: "사람인", href: `https://www.saramin.co.kr/zf_user/search?searchword=${kw}` },
      ]
    : [
        ...base,
        { name: "Indeed", href: `https://www.indeed.com/jobs?q=${kw}&l=${loc}` },
        {
          name: "Google Jobs",
          href: `https://www.google.com/search?q=${kw}+jobs+${loc}&ibp=htl;jobs`,
        },
      ];
}
