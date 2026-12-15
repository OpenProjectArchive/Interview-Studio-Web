import type { Question } from "../types";
import { RESEARCH_QUESTIONS } from "./questions.research";
import { RESEARCH2_QUESTIONS } from "./questions.research2";
import { FIT_QUESTIONS } from "./questions.fit";
import { PEOPLE_QUESTIONS } from "./questions.people";
import { PEOPLE2_QUESTIONS } from "./questions.people2";
import { KR_QUESTIONS } from "./questions.kr";
import { ML_QUESTIONS } from "./questions.ml";
import { ML2_QUESTIONS } from "./questions.ml2";
import { NEURO_QUESTIONS } from "./questions.neuro";
import { NEURO2_QUESTIONS } from "./questions.neuro2";
import { CS_QUESTIONS } from "./questions.cs";
import { CS2_QUESTIONS } from "./questions.cs2";
import { DS_QUESTIONS } from "./questions.ds";
import { STATS_QUESTIONS } from "./questions.stats";
import { MEDAI_QUESTIONS } from "./questions.medai";
import { ROBO_QUESTIONS } from "./questions.robo";
import { HCI_QUESTIONS } from "./questions.hci";
import { HW_QUESTIONS } from "./questions.hw";

export const QUESTIONS: Question[] = [
  ...RESEARCH_QUESTIONS,
  ...RESEARCH2_QUESTIONS,
  ...FIT_QUESTIONS,
  ...PEOPLE_QUESTIONS,
  ...PEOPLE2_QUESTIONS,
  ...KR_QUESTIONS,
  ...ML_QUESTIONS,
  ...ML2_QUESTIONS,
  ...NEURO_QUESTIONS,
  ...NEURO2_QUESTIONS,
  ...CS_QUESTIONS,
  ...CS2_QUESTIONS,
  ...DS_QUESTIONS,
  ...STATS_QUESTIONS,
  ...MEDAI_QUESTIONS,
  ...ROBO_QUESTIONS,
  ...HCI_QUESTIONS,
  ...HW_QUESTIONS,
];

export const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

export { CATEGORIES, CATEGORY_BY_ID } from "./categories";
