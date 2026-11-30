import type { Locale } from "@/lib/locale";
import { buildQuiz, type ChoiceScoring, type QuizScoringTable, type QuizText } from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const HOUSE_CAT_QUIZ_ID = "house-cat";
export const HOUSE_CAT_TRAIT_IDS = [
  "playfulness",
  "hospitality",
  "curiosity",
  "observation",
  "ease",
  "momentum",
  "steadiness",
  "generosity"
] as const;
export type HouseCatTraitId = (typeof HOUSE_CAT_TRAIT_IDS)[number];
export const HOUSE_CAT_RESULT_TYPE_IDS = [
  "keyboard",
  "greeter",
  "box",
  "lookout",
  "sunbeam",
  "sprinter",
  "kneader",
  "courier"
] as const;
export type HouseCatResultTypeId = (typeof HOUSE_CAT_RESULT_TYPE_IDS)[number];
export const HOUSE_CAT_TYPE_TRAIT_MAP: Record<HouseCatResultTypeId, HouseCatTraitId> = {
  "keyboard": "playfulness",
  "greeter": "hospitality",
  "box": "curiosity",
  "lookout": "observation",
  "sunbeam": "ease",
  "sprinter": "momentum",
  "kneader": "steadiness",
  "courier": "generosity"
};
export const HOUSE_CAT_QUESTION_IDS = [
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
export type HouseCatQuestionId = (typeof HOUSE_CAT_QUESTION_IDS)[number];
export const HOUSE_CAT_CHOICE_IDS = ["a", "b", "c", "d"] as const;
export type HouseCatChoiceId = (typeof HOUSE_CAT_CHOICE_IDS)[number];
export const HOUSE_CAT_CATEGORIES: readonly (readonly HouseCatQuestionId[])[] = [
  ["q01","q02","q03","q04"],
  ["q05","q06","q07","q08"],
  ["q09","q10","q11","q12"],
  ["q13","q14","q15","q16"],
  ["q17","q18","q19","q20"],
  ["q21","q22","q23","q24"],
  ["q25","q26","q27","q28"],
  ["q29","q30","q31","q32"],
];
export type HouseCatQuiz = Quiz<HouseCatResultTypeId, HouseCatTraitId>;
export type HouseCatText = QuizText<HouseCatQuestionId, HouseCatChoiceId>;
export const HOUSE_CAT_RESULT_TYPES: Record<HouseCatResultTypeId, ResultTypeDefinition<HouseCatResultTypeId, HouseCatTraitId>> = {
  keyboard: { id: "keyboard" },
  greeter: { id: "greeter" },
  box: { id: "box" },
  lookout: { id: "lookout" },
  sunbeam: { id: "sunbeam" },
  sprinter: { id: "sprinter" },
  kneader: { id: "kneader" },
  courier: { id: "courier" },
};

function choice(mainType: HouseCatResultTypeId, secondaryType: HouseCatResultTypeId): ChoiceScoring<HouseCatResultTypeId, HouseCatTraitId> {
  return { mainType, secondaryType, traits: { [HOUSE_CAT_TYPE_TRAIT_MAP[mainType]]: 1, [HOUSE_CAT_TYPE_TRAIT_MAP[secondaryType]]: 1 } };
}

export const HOUSE_CAT_SCORING: QuizScoringTable<HouseCatQuestionId, HouseCatChoiceId, HouseCatResultTypeId, HouseCatTraitId> = {
  q01: {
    a: choice("keyboard", "kneader"),
    b: choice("greeter", "sprinter"),
    c: choice("box", "keyboard"),
    d: choice("lookout", "box"),
  },
  q02: {
    a: choice("sunbeam", "greeter"),
    b: choice("sprinter", "courier"),
    c: choice("kneader", "sunbeam"),
    d: choice("courier", "lookout"),
  },
  q03: {
    a: choice("greeter", "sprinter"),
    b: choice("box", "keyboard"),
    c: choice("lookout", "box"),
    d: choice("keyboard", "kneader"),
  },
  q04: {
    a: choice("sprinter", "courier"),
    b: choice("kneader", "sunbeam"),
    c: choice("courier", "lookout"),
    d: choice("sunbeam", "greeter"),
  },
  q05: {
    a: choice("greeter", "sprinter"),
    b: choice("box", "keyboard"),
    c: choice("lookout", "box"),
    d: choice("keyboard", "kneader"),
  },
  q06: {
    a: choice("sprinter", "courier"),
    b: choice("kneader", "sunbeam"),
    c: choice("courier", "lookout"),
    d: choice("sunbeam", "greeter"),
  },
  q07: {
    a: choice("box", "keyboard"),
    b: choice("lookout", "box"),
    c: choice("keyboard", "kneader"),
    d: choice("greeter", "sprinter"),
  },
  q08: {
    a: choice("kneader", "sunbeam"),
    b: choice("courier", "lookout"),
    c: choice("sunbeam", "greeter"),
    d: choice("sprinter", "courier"),
  },
  q09: {
    a: choice("box", "keyboard"),
    b: choice("lookout", "box"),
    c: choice("keyboard", "kneader"),
    d: choice("greeter", "sprinter"),
  },
  q10: {
    a: choice("kneader", "sunbeam"),
    b: choice("courier", "lookout"),
    c: choice("sunbeam", "greeter"),
    d: choice("sprinter", "courier"),
  },
  q11: {
    a: choice("lookout", "box"),
    b: choice("keyboard", "kneader"),
    c: choice("greeter", "sprinter"),
    d: choice("box", "keyboard"),
  },
  q12: {
    a: choice("courier", "lookout"),
    b: choice("sunbeam", "greeter"),
    c: choice("sprinter", "courier"),
    d: choice("kneader", "sunbeam"),
  },
  q13: {
    a: choice("lookout", "box"),
    b: choice("keyboard", "kneader"),
    c: choice("greeter", "sprinter"),
    d: choice("box", "keyboard"),
  },
  q14: {
    a: choice("courier", "lookout"),
    b: choice("sunbeam", "greeter"),
    c: choice("sprinter", "courier"),
    d: choice("kneader", "sunbeam"),
  },
  q15: {
    a: choice("keyboard", "kneader"),
    b: choice("greeter", "sprinter"),
    c: choice("box", "keyboard"),
    d: choice("lookout", "box"),
  },
  q16: {
    a: choice("sunbeam", "greeter"),
    b: choice("sprinter", "courier"),
    c: choice("kneader", "sunbeam"),
    d: choice("courier", "lookout"),
  },
  q17: {
    a: choice("keyboard", "kneader"),
    b: choice("greeter", "sprinter"),
    c: choice("box", "keyboard"),
    d: choice("lookout", "box"),
  },
  q18: {
    a: choice("sunbeam", "greeter"),
    b: choice("sprinter", "courier"),
    c: choice("kneader", "sunbeam"),
    d: choice("courier", "lookout"),
  },
  q19: {
    a: choice("greeter", "sprinter"),
    b: choice("box", "keyboard"),
    c: choice("lookout", "box"),
    d: choice("keyboard", "kneader"),
  },
  q20: {
    a: choice("sprinter", "courier"),
    b: choice("kneader", "sunbeam"),
    c: choice("courier", "lookout"),
    d: choice("sunbeam", "greeter"),
  },
  q21: {
    a: choice("greeter", "sprinter"),
    b: choice("box", "keyboard"),
    c: choice("lookout", "box"),
    d: choice("keyboard", "kneader"),
  },
  q22: {
    a: choice("sprinter", "courier"),
    b: choice("kneader", "sunbeam"),
    c: choice("courier", "lookout"),
    d: choice("sunbeam", "greeter"),
  },
  q23: {
    a: choice("box", "keyboard"),
    b: choice("lookout", "box"),
    c: choice("keyboard", "kneader"),
    d: choice("greeter", "sprinter"),
  },
  q24: {
    a: choice("kneader", "sunbeam"),
    b: choice("courier", "lookout"),
    c: choice("sunbeam", "greeter"),
    d: choice("sprinter", "courier"),
  },
  q25: {
    a: choice("box", "keyboard"),
    b: choice("lookout", "box"),
    c: choice("keyboard", "kneader"),
    d: choice("greeter", "sprinter"),
  },
  q26: {
    a: choice("kneader", "sunbeam"),
    b: choice("courier", "lookout"),
    c: choice("sunbeam", "greeter"),
    d: choice("sprinter", "courier"),
  },
  q27: {
    a: choice("lookout", "box"),
    b: choice("keyboard", "kneader"),
    c: choice("greeter", "sprinter"),
    d: choice("box", "keyboard"),
  },
  q28: {
    a: choice("courier", "lookout"),
    b: choice("sunbeam", "greeter"),
    c: choice("sprinter", "courier"),
    d: choice("kneader", "sunbeam"),
  },
  q29: {
    a: choice("lookout", "box"),
    b: choice("keyboard", "kneader"),
    c: choice("greeter", "sprinter"),
    d: choice("box", "keyboard"),
  },
  q30: {
    a: choice("courier", "lookout"),
    b: choice("sunbeam", "greeter"),
    c: choice("sprinter", "courier"),
    d: choice("kneader", "sunbeam"),
  },
  q31: {
    a: choice("keyboard", "kneader"),
    b: choice("greeter", "sprinter"),
    c: choice("box", "keyboard"),
    d: choice("lookout", "box"),
  },
  q32: {
    a: choice("sunbeam", "greeter"),
    b: choice("sprinter", "courier"),
    c: choice("kneader", "sunbeam"),
    d: choice("courier", "lookout"),
  },
};

export function createHouseCatQuiz(locale: Locale, text: HouseCatText): HouseCatQuiz {
  return buildQuiz({ id: HOUSE_CAT_QUIZ_ID, locale, questionIds: HOUSE_CAT_QUESTION_IDS, choiceIds: HOUSE_CAT_CHOICE_IDS, traitIds: HOUSE_CAT_TRAIT_IDS, resultTypeIds: HOUSE_CAT_RESULT_TYPE_IDS, typeTraitMap: HOUSE_CAT_TYPE_TRAIT_MAP, resultTypes: HOUSE_CAT_RESULT_TYPES, maxResultVariations: 3, categories: HOUSE_CAT_CATEGORIES, scoring: HOUSE_CAT_SCORING, text });
}
