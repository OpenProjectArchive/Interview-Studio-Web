import type { Question, Store } from "../types";
import { QUESTIONS, QUESTION_BY_ID } from "../data";

/** 기본 은행 + 공고에서 만들어진 질문. 훈련은 둘을 구분하지 않는다. */
export function allQuestions(store: Store): Question[] {
  return store.custom.length ? [...QUESTIONS, ...store.custom] : QUESTIONS;
}

export function findQuestion(store: Store, id: string): Question | undefined {
  return QUESTION_BY_ID.get(id) ?? store.custom.find((q) => q.id === id);
}

export const isCustom = (id: string): boolean => id.startsWith("job-");
