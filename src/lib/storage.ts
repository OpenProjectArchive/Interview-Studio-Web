import type {
  CategoryId,
  Difficulty,
  Field,
  JobPosting,
  JobStage,
  Question,
  Store,
} from "../types";

const KEY = "interview-dojo.v1";

export const emptyStore = (): Store => ({
  version: 1,
  profile: { track: "phd", region: "us", fields: ["ml", "neuro", "cs"], dailyGoal: 6 },
  cards: {},
  logs: [],
  starred: [],
  days: [],
  lang: "en",
  theme: "auto",
  jobs: [],
  custom: [],
});

const STAGES: JobStage[] = ["watch", "applied", "screen", "onsite", "offer", "closed"];
const CATS: CategoryId[] = [
  "story", "fit", "vision", "depth", "critique", "behavioral", "craft", "collab", "pressure", "ask",
];

const str = (v: unknown, max = 400): string =>
  typeof v === "string" ? v.slice(0, max) : "";

/** 백업 파일은 사람이 손으로 고칠 수 있으니, 들어오는 값을 전부 좁혀서 받는다. */
function cleanJob(raw: unknown): JobPosting | null {
  if (!raw || typeof raw !== "object") return null;
  const j = raw as Partial<JobPosting>;
  if (!j.id || typeof j.id !== "string") return null;
  return {
    id: j.id.slice(0, 64),
    company: str(j.company, 120),
    role: str(j.role, 160),
    url: /^https?:\/\//i.test(String(j.url ?? "")) ? String(j.url).slice(0, 500) : "",
    location: str(j.location, 120),
    stage: STAGES.includes(j.stage as JobStage) ? (j.stage as JobStage) : "watch",
    deadline: /^\d{4}-\d{2}-\d{2}$/.test(String(j.deadline ?? "")) ? String(j.deadline) : "",
    next: str(j.next, 200),
    nextOn: /^\d{4}-\d{2}-\d{2}$/.test(String(j.nextOn ?? "")) ? String(j.nextOn) : "",
    notes: str(j.notes, 4000),
    keywords: Array.isArray(j.keywords) ? j.keywords.filter((k) => typeof k === "string").slice(0, 16).map((k) => k.slice(0, 40)) : [],
    qids: Array.isArray(j.qids) ? j.qids.filter((k) => typeof k === "string").slice(0, 24) : [],
    track: j.track === "phd" ? "phd" : "job",
    region: j.region === "kr" ? "kr" : "us",
    created: typeof j.created === "number" ? j.created : Date.now(),
    updated: typeof j.updated === "number" ? j.updated : Date.now(),
  };
}

function cleanQuestion(raw: unknown): Question | null {
  if (!raw || typeof raw !== "object") return null;
  const q = raw as Partial<Question>;
  if (typeof q.id !== "string" || !q.q || typeof q.q !== "object") return null;
  const bi = (v: unknown, max = 1200) => {
    const b = (v ?? {}) as { ko?: unknown; en?: unknown };
    const ko = str(b.ko, max);
    const en = str(b.en, max);
    return { ko: ko || en, en: en || ko };
  };
  const text = bi(q.q, 400);
  if (!text.ko) return null;
  return {
    id: q.id.slice(0, 64),
    track: Array.isArray(q.track) && q.track.includes("phd") ? ["phd"] : ["job"],
    region: Array.isArray(q.region) && q.region.includes("kr") ? ["kr"] : ["us"],
    field: ["any"],
    cat: CATS.includes(q.cat as CategoryId) ? (q.cat as CategoryId) : "fit",
    diff: (q.diff === 1 || q.diff === 3 ? q.diff : 2) as Difficulty,
    q: text,
    asks: bi(q.asks),
    frame: bi(q.frame),
  };
}

/** localStorage는 없을 수도 있고 던질 수도 있다. 실패하면 기본값으로 계속 돌아간다. */
export function loadStore(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as Partial<Store>;
    return mergeStore(parsed);
  } catch {
    return emptyStore();
  }
}

export function saveStore(store: Store): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // 저장이 막혀 있어도 이번 세션은 그대로 쓸 수 있게 둔다.
  }
}

/** 백업 문자열에서 복원할 때도 같은 경로를 쓴다. 모르는 필드는 버리고 모자란 필드는 채운다. */
const FIELDS: Field[] = ["ml", "neuro", "cs", "robo", "stats", "medai", "ds", "hci", "hw"];

/** 저장된 분야 목록에서 모르는 값을 걷어낸다. 하나도 안 남으면 null. */
function cleanFields(raw: unknown): Field[] | null {
  if (!Array.isArray(raw)) return null;
  const kept = raw.filter((f): f is Field => FIELDS.includes(f as Field));
  return kept.length > 0 ? Array.from(new Set(kept)) : null;
}

export function mergeStore(parsed: Partial<Store> | null | undefined): Store {
  const base = emptyStore();
  if (!parsed || typeof parsed !== "object") return base;
  const profile = parsed.profile ?? base.profile;
  return {
    version: 1,
    profile: {
      track: profile.track === "job" ? "job" : "phd",
      region: profile.region === "kr" ? "kr" : "us",
      fields: cleanFields(profile.fields) ?? base.profile.fields,
      dailyGoal:
        typeof profile.dailyGoal === "number" && profile.dailyGoal >= 1 && profile.dailyGoal <= 30
          ? Math.round(profile.dailyGoal)
          : base.profile.dailyGoal,
    },
    cards: typeof parsed.cards === "object" && parsed.cards ? parsed.cards : {},
    logs: Array.isArray(parsed.logs) ? parsed.logs.slice(-500) : [],
    starred: Array.isArray(parsed.starred) ? parsed.starred : [],
    days: Array.isArray(parsed.days) ? parsed.days : [],
    lang: parsed.lang === "ko" ? "ko" : "en",
    theme:
      parsed.theme === "light" || parsed.theme === "dark" ? parsed.theme : "auto",
    jobs: Array.isArray(parsed.jobs)
      ? parsed.jobs.map(cleanJob).filter((j): j is JobPosting => j !== null).slice(0, 100)
      : [],
    custom: Array.isArray(parsed.custom)
      ? parsed.custom.map(cleanQuestion).filter((q): q is Question => q !== null).slice(0, 400)
      : [],
  };
}

export function clearStore(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // 지울 수 없어도 메모리상의 상태는 초기화된다.
  }
}
