import type { Locale } from "@/lib/locale";
import { buildQuiz, type ChoiceScoring, type QuizScoringTable, type QuizText } from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const STATIONERY_QUIZ_ID = "stationery";
export const STATIONERY_TRAIT_IDS = [
  "precision",
  "decisiveness",
  "reflection",
  "attentiveness",
  "connection",
  "experimentation",
  "reassurance",
  "emphasis"
] as const;
export type StationeryTraitId = (typeof STATIONERY_TRAIT_IDS)[number];
export const STATIONERY_RESULT_TYPE_IDS = [
  "ruler",
  "scissors",
  "notebook",
  "stickyNote",
  "binderClip",
  "pencil",
  "eraser",
  "highlighter"
] as const;
export type StationeryResultTypeId = (typeof STATIONERY_RESULT_TYPE_IDS)[number];
export const STATIONERY_TYPE_TRAIT_MAP: Record<StationeryResultTypeId, StationeryTraitId> = {
  "ruler": "precision",
  "scissors": "decisiveness",
  "notebook": "reflection",
  "stickyNote": "attentiveness",
  "binderClip": "connection",
  "pencil": "experimentation",
  "eraser": "reassurance",
  "highlighter": "emphasis"
};
export const STATIONERY_QUESTION_IDS = [
  "q01",
  "q02",
  "q03",
  "q04",
  "q05",
  "q06",
  "q07",
  "q08",
  "q09",
  "q10",
  "q11",
  "q12",
  "q13",
  "q14",
  "q15",
  "q16",
  "q17",
  "q18",
  "q19",
  "q20",
  "q21",
  "q22",
  "q23",
  "q24",
  "q25",
  "q26",
  "q27",
  "q28",
  "q29",
  "q30",
  "q31",
  "q32"
] as const;
export type StationeryQuestionId = (typeof STATIONERY_QUESTION_IDS)[number];
export const STATIONERY_CHOICE_IDS = ["a", "b", "c", "d"] as const;
export type StationeryChoiceId = (typeof STATIONERY_CHOICE_IDS)[number];
export const STATIONERY_CATEGORIES: readonly (readonly StationeryQuestionId[])[] = [
  ["q01","q02","q03","q04"],
  ["q05","q06","q07","q08"],
  ["q09","q10","q11","q12"],
  ["q13","q14","q15","q16"],
  ["q17","q18","q19","q20"],
  ["q21","q22","q23","q24"],
  ["q25","q26","q27","q28"],
  ["q29","q30","q31","q32"],
];
export type StationeryQuiz = Quiz<StationeryResultTypeId, StationeryTraitId>;
export type StationeryText = QuizText<StationeryQuestionId, StationeryChoiceId>;
export const STATIONERY_RESULT_TYPES: Record<StationeryResultTypeId, ResultTypeDefinition<StationeryResultTypeId, StationeryTraitId>> = {
  ruler: { id: "ruler" },
  scissors: { id: "scissors" },
  notebook: { id: "notebook" },
  stickyNote: { id: "stickyNote" },
  binderClip: { id: "binderClip" },
  pencil: { id: "pencil" },
  eraser: { id: "eraser" },
  highlighter: { id: "highlighter" },
};

function choice(mainType: StationeryResultTypeId, secondaryType: StationeryResultTypeId): ChoiceScoring<StationeryResultTypeId, StationeryTraitId> {
  return { mainType, secondaryType, traits: { [STATIONERY_TYPE_TRAIT_MAP[mainType]]: 1, [STATIONERY_TYPE_TRAIT_MAP[secondaryType]]: 1 } };
}

export const STATIONERY_SCORING: QuizScoringTable<StationeryQuestionId, StationeryChoiceId, StationeryResultTypeId, StationeryTraitId> = {
  q01: {
    a: choice("ruler", "eraser"),
    b: choice("scissors", "pencil"),
    c: choice("notebook", "ruler"),
    d: choice("stickyNote", "notebook"),
  },
  q02: {
    a: choice("binderClip", "scissors"),
    b: choice("pencil", "highlighter"),
    c: choice("eraser", "binderClip"),
    d: choice("highlighter", "stickyNote"),
  },
  q03: {
    a: choice("scissors", "pencil"),
    b: choice("notebook", "ruler"),
    c: choice("stickyNote", "notebook"),
    d: choice("ruler", "eraser"),
  },
  q04: {
    a: choice("pencil", "highlighter"),
    b: choice("eraser", "binderClip"),
    c: choice("highlighter", "stickyNote"),
    d: choice("binderClip", "scissors"),
  },
  q05: {
    a: choice("scissors", "pencil"),
    b: choice("notebook", "ruler"),
    c: choice("stickyNote", "notebook"),
    d: choice("ruler", "eraser"),
  },
  q06: {
    a: choice("pencil", "highlighter"),
    b: choice("eraser", "binderClip"),
    c: choice("highlighter", "stickyNote"),
    d: choice("binderClip", "scissors"),
  },
  q07: {
    a: choice("notebook", "ruler"),
    b: choice("stickyNote", "notebook"),
    c: choice("ruler", "eraser"),
    d: choice("scissors", "pencil"),
  },
  q08: {
    a: choice("eraser", "binderClip"),
    b: choice("highlighter", "stickyNote"),
    c: choice("binderClip", "scissors"),
    d: choice("pencil", "highlighter"),
  },
  q09: {
    a: choice("notebook", "ruler"),
    b: choice("stickyNote", "notebook"),
    c: choice("ruler", "eraser"),
    d: choice("scissors", "pencil"),
  },
  q10: {
    a: choice("eraser", "binderClip"),
    b: choice("highlighter", "stickyNote"),
    c: choice("binderClip", "scissors"),
    d: choice("pencil", "highlighter"),
  },
  q11: {
    a: choice("stickyNote", "notebook"),
    b: choice("ruler", "eraser"),
    c: choice("scissors", "pencil"),
    d: choice("notebook", "ruler"),
  },
  q12: {
    a: choice("highlighter", "stickyNote"),
    b: choice("binderClip", "scissors"),
    c: choice("pencil", "highlighter"),
    d: choice("eraser", "binderClip"),
  },
  q13: {
    a: choice("stickyNote", "notebook"),
    b: choice("ruler", "eraser"),
    c: choice("scissors", "pencil"),
    d: choice("notebook", "ruler"),
  },
  q14: {
    a: choice("highlighter", "stickyNote"),
    b: choice("binderClip", "scissors"),
    c: choice("pencil", "highlighter"),
    d: choice("eraser", "binderClip"),
  },
  q15: {
    a: choice("ruler", "eraser"),
    b: choice("scissors", "pencil"),
    c: choice("notebook", "ruler"),
    d: choice("stickyNote", "notebook"),
  },
  q16: {
    a: choice("binderClip", "scissors"),
    b: choice("pencil", "highlighter"),
    c: choice("eraser", "binderClip"),
    d: choice("highlighter", "stickyNote"),
  },
  q17: {
    a: choice("ruler", "eraser"),
    b: choice("scissors", "pencil"),
    c: choice("notebook", "ruler"),
    d: choice("stickyNote", "notebook"),
  },
  q18: {
    a: choice("binderClip", "scissors"),
    b: choice("pencil", "highlighter"),
    c: choice("eraser", "binderClip"),
    d: choice("highlighter", "stickyNote"),
  },
  q19: {
    a: choice("scissors", "pencil"),
    b: choice("notebook", "ruler"),
    c: choice("stickyNote", "notebook"),
    d: choice("ruler", "eraser"),
  },
  q20: {
    a: choice("pencil", "highlighter"),
    b: choice("eraser", "binderClip"),
    c: choice("highlighter", "stickyNote"),
    d: choice("binderClip", "scissors"),
  },
  q21: {
    a: choice("scissors", "pencil"),
    b: choice("notebook", "ruler"),
    c: choice("stickyNote", "notebook"),
    d: choice("ruler", "eraser"),
  },
  q22: {
    a: choice("pencil", "highlighter"),
    b: choice("eraser", "binderClip"),
    c: choice("highlighter", "stickyNote"),
    d: choice("binderClip", "scissors"),
  },
  q23: {
    a: choice("notebook", "ruler"),
    b: choice("stickyNote", "notebook"),
    c: choice("ruler", "eraser"),
    d: choice("scissors", "pencil"),
  },
  q24: {
    a: choice("eraser", "binderClip"),
    b: choice("highlighter", "stickyNote"),
    c: choice("binderClip", "scissors"),
    d: choice("pencil", "highlighter"),
  },
  q25: {
    a: choice("notebook", "ruler"),
    b: choice("stickyNote", "notebook"),
    c: choice("ruler", "eraser"),
    d: choice("scissors", "pencil"),
  },
  q26: {
    a: choice("eraser", "binderClip"),
    b: choice("highlighter", "stickyNote"),
    c: choice("binderClip", "scissors"),
    d: choice("pencil", "highlighter"),
  },
  q27: {
    a: choice("stickyNote", "notebook"),
    b: choice("ruler", "eraser"),
    c: choice("scissors", "pencil"),
    d: choice("notebook", "ruler"),
  },
  q28: {
    a: choice("highlighter", "stickyNote"),
    b: choice("binderClip", "scissors"),
    c: choice("pencil", "highlighter"),
    d: choice("eraser", "binderClip"),
  },
  q29: {
    a: choice("stickyNote", "notebook"),
    b: choice("ruler", "eraser"),
    c: choice("scissors", "pencil"),
    d: choice("notebook", "ruler"),
  },
  q30: {
    a: choice("highlighter", "stickyNote"),
    b: choice("binderClip", "scissors"),
    c: choice("pencil", "highlighter"),
    d: choice("eraser", "binderClip"),
  },
  q31: {
    a: choice("ruler", "eraser"),
    b: choice("scissors", "pencil"),
    c: choice("notebook", "ruler"),
    d: choice("stickyNote", "notebook"),
  },
  q32: {
    a: choice("binderClip", "scissors"),
    b: choice("pencil", "highlighter"),
    c: choice("eraser", "binderClip"),
    d: choice("highlighter", "stickyNote"),
  },
};

export function createStationeryQuiz(locale: Locale, text: StationeryText): StationeryQuiz {
  return buildQuiz({ id: STATIONERY_QUIZ_ID, locale, questionIds: STATIONERY_QUESTION_IDS, choiceIds: STATIONERY_CHOICE_IDS, traitIds: STATIONERY_TRAIT_IDS, resultTypeIds: STATIONERY_RESULT_TYPE_IDS, typeTraitMap: STATIONERY_TYPE_TRAIT_MAP, resultTypes: STATIONERY_RESULT_TYPES, maxResultVariations: 3, categories: STATIONERY_CATEGORIES, scoring: STATIONERY_SCORING, text });
}
