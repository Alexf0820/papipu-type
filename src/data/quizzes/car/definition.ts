import type { Locale } from "@/lib/locale";
import { buildQuiz, type ChoiceScoring, type QuizScoringTable, type QuizText } from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const CAR_QUIZ_ID = "car";
export const CAR_TRAIT_IDS = [
  "initiative",
  "exploration",
  "inclusion",
  "simplicity",
  "foresight",
  "flair",
  "comfort",
  "helpfulness"
] as const;
export type CarTraitId = (typeof CAR_TRAIT_IDS)[number];
export const CAR_RESULT_TYPE_IDS = [
  "sports",
  "suv",
  "minivan",
  "compact",
  "sedan",
  "convertible",
  "camper",
  "truck"
] as const;
export type CarResultTypeId = (typeof CAR_RESULT_TYPE_IDS)[number];
export const CAR_TYPE_TRAIT_MAP: Record<CarResultTypeId, CarTraitId> = {
  "sports": "initiative",
  "suv": "exploration",
  "minivan": "inclusion",
  "compact": "simplicity",
  "sedan": "foresight",
  "convertible": "flair",
  "camper": "comfort",
  "truck": "helpfulness"
};
export const CAR_QUESTION_IDS = [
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
export type CarQuestionId = (typeof CAR_QUESTION_IDS)[number];
export const CAR_CHOICE_IDS = ["a", "b", "c", "d"] as const;
export type CarChoiceId = (typeof CAR_CHOICE_IDS)[number];
export const CAR_CATEGORIES: readonly (readonly CarQuestionId[])[] = [
  ["q01","q02","q03","q04"],
  ["q05","q06","q07","q08"],
  ["q09","q10","q11","q12"],
  ["q13","q14","q15","q16"],
  ["q17","q18","q19","q20"],
  ["q21","q22","q23","q24"],
  ["q25","q26","q27","q28"],
  ["q29","q30","q31","q32"],
];
export type CarQuiz = Quiz<CarResultTypeId, CarTraitId>;
export type CarText = QuizText<CarQuestionId, CarChoiceId>;
export const CAR_RESULT_TYPES: Record<CarResultTypeId, ResultTypeDefinition<CarResultTypeId, CarTraitId>> = {
  sports: { id: "sports" },
  suv: { id: "suv" },
  minivan: { id: "minivan" },
  compact: { id: "compact" },
  sedan: { id: "sedan" },
  convertible: { id: "convertible" },
  camper: { id: "camper" },
  truck: { id: "truck" },
};

function choice(mainType: CarResultTypeId, secondaryType: CarResultTypeId): ChoiceScoring<CarResultTypeId, CarTraitId> {
  return { mainType, secondaryType, traits: { [CAR_TYPE_TRAIT_MAP[mainType]]: 1, [CAR_TYPE_TRAIT_MAP[secondaryType]]: 1 } };
}

export const CAR_SCORING: QuizScoringTable<CarQuestionId, CarChoiceId, CarResultTypeId, CarTraitId> = {
  q01: {
    a: choice("sports", "sedan"),
    b: choice("suv", "convertible"),
    c: choice("minivan", "camper"),
    d: choice("compact", "truck"),
  },
  q02: {
    a: choice("sedan", "sports"),
    b: choice("convertible", "suv"),
    c: choice("camper", "minivan"),
    d: choice("truck", "compact"),
  },
  q03: {
    a: choice("camper", "minivan"),
    b: choice("sports", "sedan"),
    c: choice("convertible", "compact"),
    d: choice("suv", "truck"),
  },
  q04: {
    a: choice("compact", "sports"),
    b: choice("truck", "convertible"),
    c: choice("sedan", "suv"),
    d: choice("minivan", "camper"),
  },
  q05: {
    a: choice("suv", "convertible"),
    b: choice("minivan", "camper"),
    c: choice("compact", "truck"),
    d: choice("sedan", "sports"),
  },
  q06: {
    a: choice("convertible", "suv"),
    b: choice("camper", "minivan"),
    c: choice("truck", "compact"),
    d: choice("sports", "sedan"),
  },
  q07: {
    a: choice("truck", "compact"),
    b: choice("suv", "convertible"),
    c: choice("camper", "sedan"),
    d: choice("minivan", "sports"),
  },
  q08: {
    a: choice("sedan", "suv"),
    b: choice("sports", "camper"),
    c: choice("convertible", "minivan"),
    d: choice("compact", "truck"),
  },
  q09: {
    a: choice("minivan", "camper"),
    b: choice("compact", "truck"),
    c: choice("sedan", "sports"),
    d: choice("convertible", "suv"),
  },
  q10: {
    a: choice("camper", "minivan"),
    b: choice("truck", "compact"),
    c: choice("sports", "sedan"),
    d: choice("suv", "convertible"),
  },
  q11: {
    a: choice("sports", "sedan"),
    b: choice("minivan", "camper"),
    c: choice("truck", "convertible"),
    d: choice("compact", "suv"),
  },
  q12: {
    a: choice("convertible", "minivan"),
    b: choice("suv", "truck"),
    c: choice("camper", "compact"),
    d: choice("sedan", "sports"),
  },
  q13: {
    a: choice("compact", "truck"),
    b: choice("sedan", "sports"),
    c: choice("convertible", "suv"),
    d: choice("camper", "minivan"),
  },
  q14: {
    a: choice("truck", "compact"),
    b: choice("sports", "sedan"),
    c: choice("suv", "convertible"),
    d: choice("minivan", "camper"),
  },
  q15: {
    a: choice("suv", "convertible"),
    b: choice("compact", "truck"),
    c: choice("sports", "camper"),
    d: choice("sedan", "minivan"),
  },
  q16: {
    a: choice("camper", "compact"),
    b: choice("minivan", "sports"),
    c: choice("truck", "sedan"),
    d: choice("convertible", "suv"),
  },
  q17: {
    a: choice("sedan", "sports"),
    b: choice("convertible", "suv"),
    c: choice("camper", "minivan"),
    d: choice("truck", "compact"),
  },
  q18: {
    a: choice("sports", "sedan"),
    b: choice("suv", "convertible"),
    c: choice("minivan", "camper"),
    d: choice("compact", "truck"),
  },
  q19: {
    a: choice("minivan", "camper"),
    b: choice("sedan", "sports"),
    c: choice("suv", "truck"),
    d: choice("convertible", "compact"),
  },
  q20: {
    a: choice("truck", "sedan"),
    b: choice("compact", "suv"),
    c: choice("sports", "convertible"),
    d: choice("camper", "minivan"),
  },
  q21: {
    a: choice("convertible", "suv"),
    b: choice("camper", "minivan"),
    c: choice("truck", "compact"),
    d: choice("sports", "sedan"),
  },
  q22: {
    a: choice("suv", "convertible"),
    b: choice("minivan", "camper"),
    c: choice("compact", "truck"),
    d: choice("sedan", "sports"),
  },
  q23: {
    a: choice("compact", "truck"),
    b: choice("convertible", "suv"),
    c: choice("minivan", "sports"),
    d: choice("camper", "sedan"),
  },
  q24: {
    a: choice("sports", "convertible"),
    b: choice("sedan", "minivan"),
    c: choice("suv", "camper"),
    d: choice("truck", "compact"),
  },
  q25: {
    a: choice("camper", "minivan"),
    b: choice("truck", "compact"),
    c: choice("sports", "sedan"),
    d: choice("suv", "convertible"),
  },
  q26: {
    a: choice("minivan", "camper"),
    b: choice("compact", "truck"),
    c: choice("sedan", "sports"),
    d: choice("convertible", "suv"),
  },
  q27: {
    a: choice("sedan", "sports"),
    b: choice("camper", "minivan"),
    c: choice("compact", "suv"),
    d: choice("truck", "convertible"),
  },
  q28: {
    a: choice("suv", "camper"),
    b: choice("convertible", "compact"),
    c: choice("minivan", "truck"),
    d: choice("sports", "sedan"),
  },
  q29: {
    a: choice("truck", "compact"),
    b: choice("sports", "sedan"),
    c: choice("suv", "convertible"),
    d: choice("minivan", "camper"),
  },
  q30: {
    a: choice("compact", "truck"),
    b: choice("sedan", "sports"),
    c: choice("convertible", "suv"),
    d: choice("camper", "minivan"),
  },
  q31: {
    a: choice("convertible", "suv"),
    b: choice("truck", "compact"),
    c: choice("sedan", "minivan"),
    d: choice("sports", "camper"),
  },
  q32: {
    a: choice("minivan", "truck"),
    b: choice("camper", "sedan"),
    c: choice("compact", "sports"),
    d: choice("suv", "convertible"),
  },
};

export function createCarQuiz(locale: Locale, text: CarText): CarQuiz {
  return buildQuiz({ id: CAR_QUIZ_ID, locale, questionIds: CAR_QUESTION_IDS, choiceIds: CAR_CHOICE_IDS, traitIds: CAR_TRAIT_IDS, resultTypeIds: CAR_RESULT_TYPE_IDS, typeTraitMap: CAR_TYPE_TRAIT_MAP, resultTypes: CAR_RESULT_TYPES, maxResultVariations: 3, categories: CAR_CATEGORIES, scoring: CAR_SCORING, text });
}
