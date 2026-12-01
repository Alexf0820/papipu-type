import type { Locale } from "@/lib/locale";
import { buildQuiz, type ChoiceScoring, type QuizScoringTable, type QuizText } from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const RAMEN_QUIZ_ID = "ramen";
export const RAMEN_TRAIT_IDS = [
  "constancy",
  "clarity",
  "hospitality",
  "practice",
  "initiative",
  "independence",
  "ingenuity",
  "consideration"
] as const;
export type RamenTraitId = (typeof RAMEN_TRAIT_IDS)[number];
export const RAMEN_RESULT_TYPE_IDS = [
  "shoyu",
  "shio",
  "miso",
  "tonkotsu",
  "tantanmen",
  "tsukemen",
  "aburasoba",
  "toripaitan"
] as const;
export type RamenResultTypeId = (typeof RAMEN_RESULT_TYPE_IDS)[number];
export const RAMEN_TYPE_TRAIT_MAP: Record<RamenResultTypeId, RamenTraitId> = {
  "shoyu": "constancy",
  "shio": "clarity",
  "miso": "hospitality",
  "tonkotsu": "practice",
  "tantanmen": "initiative",
  "tsukemen": "independence",
  "aburasoba": "ingenuity",
  "toripaitan": "consideration"
};
export const RAMEN_QUESTION_IDS = [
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
export type RamenQuestionId = (typeof RAMEN_QUESTION_IDS)[number];
export const RAMEN_CHOICE_IDS = ["a", "b", "c", "d"] as const;
export type RamenChoiceId = (typeof RAMEN_CHOICE_IDS)[number];
export const RAMEN_CATEGORIES: readonly (readonly RamenQuestionId[])[] = [
  ["q01","q02","q03","q04"],
  ["q05","q06","q07","q08"],
  ["q09","q10","q11","q12"],
  ["q13","q14","q15","q16"],
  ["q17","q18","q19","q20"],
  ["q21","q22","q23","q24"],
  ["q25","q26","q27","q28"],
  ["q29","q30","q31","q32"],
];
export type RamenQuiz = Quiz<RamenResultTypeId, RamenTraitId>;
export type RamenText = QuizText<RamenQuestionId, RamenChoiceId>;
export const RAMEN_RESULT_TYPES: Record<RamenResultTypeId, ResultTypeDefinition<RamenResultTypeId, RamenTraitId>> = {
  shoyu: { id: "shoyu" },
  shio: { id: "shio" },
  miso: { id: "miso" },
  tonkotsu: { id: "tonkotsu" },
  tantanmen: { id: "tantanmen" },
  tsukemen: { id: "tsukemen" },
  aburasoba: { id: "aburasoba" },
  toripaitan: { id: "toripaitan" },
};

function choice(mainType: RamenResultTypeId, secondaryType: RamenResultTypeId): ChoiceScoring<RamenResultTypeId, RamenTraitId> {
  return { mainType, secondaryType, traits: { [RAMEN_TYPE_TRAIT_MAP[mainType]]: 1, [RAMEN_TYPE_TRAIT_MAP[secondaryType]]: 1 } };
}

export const RAMEN_SCORING: QuizScoringTable<RamenQuestionId, RamenChoiceId, RamenResultTypeId, RamenTraitId> = {
  q01: {
    a: choice("shoyu", "aburasoba"),
    b: choice("tantanmen", "tsukemen"),
    c: choice("shio", "toripaitan"),
    d: choice("tonkotsu", "miso"),
  },
  q02: {
    a: choice("aburasoba", "shoyu"),
    b: choice("tsukemen", "tantanmen"),
    c: choice("toripaitan", "shio"),
    d: choice("miso", "tonkotsu"),
  },
  q03: {
    a: choice("toripaitan", "shio"),
    b: choice("shoyu", "aburasoba"),
    c: choice("tsukemen", "tonkotsu"),
    d: choice("tantanmen", "miso"),
  },
  q04: {
    a: choice("tonkotsu", "shoyu"),
    b: choice("miso", "tsukemen"),
    c: choice("aburasoba", "tantanmen"),
    d: choice("shio", "toripaitan"),
  },
  q05: {
    a: choice("tantanmen", "tsukemen"),
    b: choice("shio", "toripaitan"),
    c: choice("tonkotsu", "miso"),
    d: choice("aburasoba", "shoyu"),
  },
  q06: {
    a: choice("tsukemen", "tantanmen"),
    b: choice("toripaitan", "shio"),
    c: choice("miso", "tonkotsu"),
    d: choice("shoyu", "aburasoba"),
  },
  q07: {
    a: choice("miso", "tonkotsu"),
    b: choice("tantanmen", "tsukemen"),
    c: choice("toripaitan", "aburasoba"),
    d: choice("shio", "shoyu"),
  },
  q08: {
    a: choice("aburasoba", "tantanmen"),
    b: choice("shoyu", "toripaitan"),
    c: choice("tsukemen", "shio"),
    d: choice("tonkotsu", "miso"),
  },
  q09: {
    a: choice("shio", "toripaitan"),
    b: choice("tonkotsu", "miso"),
    c: choice("aburasoba", "shoyu"),
    d: choice("tsukemen", "tantanmen"),
  },
  q10: {
    a: choice("toripaitan", "shio"),
    b: choice("miso", "tonkotsu"),
    c: choice("shoyu", "aburasoba"),
    d: choice("tantanmen", "tsukemen"),
  },
  q11: {
    a: choice("shoyu", "aburasoba"),
    b: choice("shio", "toripaitan"),
    c: choice("miso", "tsukemen"),
    d: choice("tonkotsu", "tantanmen"),
  },
  q12: {
    a: choice("tsukemen", "shio"),
    b: choice("tantanmen", "miso"),
    c: choice("toripaitan", "tonkotsu"),
    d: choice("aburasoba", "shoyu"),
  },
  q13: {
    a: choice("tonkotsu", "miso"),
    b: choice("aburasoba", "shoyu"),
    c: choice("tsukemen", "tantanmen"),
    d: choice("toripaitan", "shio"),
  },
  q14: {
    a: choice("miso", "tonkotsu"),
    b: choice("shoyu", "aburasoba"),
    c: choice("tantanmen", "tsukemen"),
    d: choice("shio", "toripaitan"),
  },
  q15: {
    a: choice("tantanmen", "tsukemen"),
    b: choice("tonkotsu", "miso"),
    c: choice("shoyu", "toripaitan"),
    d: choice("aburasoba", "shio"),
  },
  q16: {
    a: choice("toripaitan", "tonkotsu"),
    b: choice("shio", "shoyu"),
    c: choice("miso", "aburasoba"),
    d: choice("tsukemen", "tantanmen"),
  },
  q17: {
    a: choice("aburasoba", "shoyu"),
    b: choice("tsukemen", "tantanmen"),
    c: choice("toripaitan", "shio"),
    d: choice("miso", "tonkotsu"),
  },
  q18: {
    a: choice("shoyu", "aburasoba"),
    b: choice("tantanmen", "tsukemen"),
    c: choice("shio", "toripaitan"),
    d: choice("tonkotsu", "miso"),
  },
  q19: {
    a: choice("shio", "toripaitan"),
    b: choice("aburasoba", "shoyu"),
    c: choice("tantanmen", "miso"),
    d: choice("tsukemen", "tonkotsu"),
  },
  q20: {
    a: choice("miso", "aburasoba"),
    b: choice("tonkotsu", "tantanmen"),
    c: choice("shoyu", "tsukemen"),
    d: choice("toripaitan", "shio"),
  },
  q21: {
    a: choice("tsukemen", "tantanmen"),
    b: choice("toripaitan", "shio"),
    c: choice("miso", "tonkotsu"),
    d: choice("shoyu", "aburasoba"),
  },
  q22: {
    a: choice("tantanmen", "tsukemen"),
    b: choice("shio", "toripaitan"),
    c: choice("tonkotsu", "miso"),
    d: choice("aburasoba", "shoyu"),
  },
  q23: {
    a: choice("tonkotsu", "miso"),
    b: choice("tsukemen", "tantanmen"),
    c: choice("shio", "shoyu"),
    d: choice("toripaitan", "aburasoba"),
  },
  q24: {
    a: choice("shoyu", "tsukemen"),
    b: choice("aburasoba", "shio"),
    c: choice("tantanmen", "toripaitan"),
    d: choice("miso", "tonkotsu"),
  },
  q25: {
    a: choice("toripaitan", "shio"),
    b: choice("miso", "tonkotsu"),
    c: choice("shoyu", "aburasoba"),
    d: choice("tantanmen", "tsukemen"),
  },
  q26: {
    a: choice("shio", "toripaitan"),
    b: choice("tonkotsu", "miso"),
    c: choice("aburasoba", "shoyu"),
    d: choice("tsukemen", "tantanmen"),
  },
  q27: {
    a: choice("aburasoba", "shoyu"),
    b: choice("toripaitan", "shio"),
    c: choice("tonkotsu", "tantanmen"),
    d: choice("miso", "tsukemen"),
  },
  q28: {
    a: choice("tantanmen", "toripaitan"),
    b: choice("tsukemen", "tonkotsu"),
    c: choice("shio", "miso"),
    d: choice("shoyu", "aburasoba"),
  },
  q29: {
    a: choice("miso", "tonkotsu"),
    b: choice("shoyu", "aburasoba"),
    c: choice("tantanmen", "tsukemen"),
    d: choice("shio", "toripaitan"),
  },
  q30: {
    a: choice("tonkotsu", "miso"),
    b: choice("aburasoba", "shoyu"),
    c: choice("tsukemen", "tantanmen"),
    d: choice("toripaitan", "shio"),
  },
  q31: {
    a: choice("tsukemen", "tantanmen"),
    b: choice("miso", "tonkotsu"),
    c: choice("aburasoba", "shio"),
    d: choice("shoyu", "toripaitan"),
  },
  q32: {
    a: choice("shio", "miso"),
    b: choice("toripaitan", "aburasoba"),
    c: choice("tonkotsu", "shoyu"),
    d: choice("tantanmen", "tsukemen"),
  },
};

export function createRamenQuiz(locale: Locale, text: RamenText): RamenQuiz {
  return buildQuiz({ id: RAMEN_QUIZ_ID, locale, questionIds: RAMEN_QUESTION_IDS, choiceIds: RAMEN_CHOICE_IDS, traitIds: RAMEN_TRAIT_IDS, resultTypeIds: RAMEN_RESULT_TYPE_IDS, typeTraitMap: RAMEN_TYPE_TRAIT_MAP, resultTypes: RAMEN_RESULT_TYPES, maxResultVariations: 3, categories: RAMEN_CATEGORIES, scoring: RAMEN_SCORING, text });
}
