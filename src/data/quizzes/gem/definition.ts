import type { Locale } from "@/lib/locale";
import { buildQuiz, type ChoiceScoring, type QuizScoringTable, type QuizText } from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const GEM_QUIZ_ID = "gem";
export const GEM_TRAIT_IDS = [
  "conviction",
  "enthusiasm",
  "observation",
  "patience",
  "imagination",
  "focus",
  "tact",
  "humor"
] as const;
export type GemTraitId = (typeof GEM_TRAIT_IDS)[number];
export const GEM_RESULT_TYPE_IDS = [
  "diamond",
  "ruby",
  "sapphire",
  "emerald",
  "opal",
  "amethyst",
  "pearl",
  "citrine"
] as const;
export type GemResultTypeId = (typeof GEM_RESULT_TYPE_IDS)[number];
export const GEM_TYPE_TRAIT_MAP: Record<GemResultTypeId, GemTraitId> = {
  "diamond": "conviction",
  "ruby": "enthusiasm",
  "sapphire": "observation",
  "emerald": "patience",
  "opal": "imagination",
  "amethyst": "focus",
  "pearl": "tact",
  "citrine": "humor"
};
export const GEM_QUESTION_IDS = [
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
export type GemQuestionId = (typeof GEM_QUESTION_IDS)[number];
export const GEM_CHOICE_IDS = ["a", "b", "c", "d"] as const;
export type GemChoiceId = (typeof GEM_CHOICE_IDS)[number];
export const GEM_CATEGORIES: readonly (readonly GemQuestionId[])[] = [
  ["q01","q02","q03","q04"],
  ["q05","q06","q07","q08"],
  ["q09","q10","q11","q12"],
  ["q13","q14","q15","q16"],
  ["q17","q18","q19","q20"],
  ["q21","q22","q23","q24"],
  ["q25","q26","q27","q28"],
  ["q29","q30","q31","q32"],
];
export type GemQuiz = Quiz<GemResultTypeId, GemTraitId>;
export type GemText = QuizText<GemQuestionId, GemChoiceId>;
export const GEM_RESULT_TYPES: Record<GemResultTypeId, ResultTypeDefinition<GemResultTypeId, GemTraitId>> = {
  diamond: { id: "diamond" },
  ruby: { id: "ruby" },
  sapphire: { id: "sapphire" },
  emerald: { id: "emerald" },
  opal: { id: "opal" },
  amethyst: { id: "amethyst" },
  pearl: { id: "pearl" },
  citrine: { id: "citrine" },
};

function choice(mainType: GemResultTypeId, secondaryType: GemResultTypeId): ChoiceScoring<GemResultTypeId, GemTraitId> {
  return { mainType, secondaryType, traits: { [GEM_TYPE_TRAIT_MAP[mainType]]: 1, [GEM_TYPE_TRAIT_MAP[secondaryType]]: 1 } };
}

export const GEM_SCORING: QuizScoringTable<GemQuestionId, GemChoiceId, GemResultTypeId, GemTraitId> = {
  q01: {
    a: choice("diamond", "opal"),
    b: choice("ruby", "amethyst"),
    c: choice("sapphire", "pearl"),
    d: choice("emerald", "citrine"),
  },
  q02: {
    a: choice("opal", "diamond"),
    b: choice("amethyst", "ruby"),
    c: choice("pearl", "sapphire"),
    d: choice("citrine", "emerald"),
  },
  q03: {
    a: choice("pearl", "sapphire"),
    b: choice("diamond", "opal"),
    c: choice("amethyst", "emerald"),
    d: choice("ruby", "citrine"),
  },
  q04: {
    a: choice("emerald", "diamond"),
    b: choice("citrine", "amethyst"),
    c: choice("opal", "ruby"),
    d: choice("sapphire", "pearl"),
  },
  q05: {
    a: choice("ruby", "amethyst"),
    b: choice("sapphire", "pearl"),
    c: choice("emerald", "citrine"),
    d: choice("opal", "diamond"),
  },
  q06: {
    a: choice("amethyst", "ruby"),
    b: choice("pearl", "sapphire"),
    c: choice("citrine", "emerald"),
    d: choice("diamond", "opal"),
  },
  q07: {
    a: choice("citrine", "emerald"),
    b: choice("ruby", "amethyst"),
    c: choice("pearl", "opal"),
    d: choice("sapphire", "diamond"),
  },
  q08: {
    a: choice("opal", "ruby"),
    b: choice("diamond", "pearl"),
    c: choice("amethyst", "sapphire"),
    d: choice("emerald", "citrine"),
  },
  q09: {
    a: choice("sapphire", "pearl"),
    b: choice("emerald", "citrine"),
    c: choice("opal", "diamond"),
    d: choice("amethyst", "ruby"),
  },
  q10: {
    a: choice("pearl", "sapphire"),
    b: choice("citrine", "emerald"),
    c: choice("diamond", "opal"),
    d: choice("ruby", "amethyst"),
  },
  q11: {
    a: choice("diamond", "opal"),
    b: choice("sapphire", "pearl"),
    c: choice("citrine", "amethyst"),
    d: choice("emerald", "ruby"),
  },
  q12: {
    a: choice("amethyst", "sapphire"),
    b: choice("ruby", "citrine"),
    c: choice("pearl", "emerald"),
    d: choice("opal", "diamond"),
  },
  q13: {
    a: choice("emerald", "citrine"),
    b: choice("opal", "diamond"),
    c: choice("amethyst", "ruby"),
    d: choice("pearl", "sapphire"),
  },
  q14: {
    a: choice("citrine", "emerald"),
    b: choice("diamond", "opal"),
    c: choice("ruby", "amethyst"),
    d: choice("sapphire", "pearl"),
  },
  q15: {
    a: choice("ruby", "amethyst"),
    b: choice("emerald", "citrine"),
    c: choice("diamond", "pearl"),
    d: choice("opal", "sapphire"),
  },
  q16: {
    a: choice("pearl", "emerald"),
    b: choice("sapphire", "diamond"),
    c: choice("citrine", "opal"),
    d: choice("amethyst", "ruby"),
  },
  q17: {
    a: choice("opal", "diamond"),
    b: choice("amethyst", "ruby"),
    c: choice("pearl", "sapphire"),
    d: choice("citrine", "emerald"),
  },
  q18: {
    a: choice("diamond", "opal"),
    b: choice("ruby", "amethyst"),
    c: choice("sapphire", "pearl"),
    d: choice("emerald", "citrine"),
  },
  q19: {
    a: choice("sapphire", "pearl"),
    b: choice("opal", "diamond"),
    c: choice("ruby", "citrine"),
    d: choice("amethyst", "emerald"),
  },
  q20: {
    a: choice("citrine", "opal"),
    b: choice("emerald", "ruby"),
    c: choice("diamond", "amethyst"),
    d: choice("pearl", "sapphire"),
  },
  q21: {
    a: choice("amethyst", "ruby"),
    b: choice("pearl", "sapphire"),
    c: choice("citrine", "emerald"),
    d: choice("diamond", "opal"),
  },
  q22: {
    a: choice("ruby", "amethyst"),
    b: choice("sapphire", "pearl"),
    c: choice("emerald", "citrine"),
    d: choice("opal", "diamond"),
  },
  q23: {
    a: choice("emerald", "citrine"),
    b: choice("amethyst", "ruby"),
    c: choice("sapphire", "diamond"),
    d: choice("pearl", "opal"),
  },
  q24: {
    a: choice("diamond", "amethyst"),
    b: choice("opal", "sapphire"),
    c: choice("ruby", "pearl"),
    d: choice("citrine", "emerald"),
  },
  q25: {
    a: choice("pearl", "sapphire"),
    b: choice("citrine", "emerald"),
    c: choice("diamond", "opal"),
    d: choice("ruby", "amethyst"),
  },
  q26: {
    a: choice("sapphire", "pearl"),
    b: choice("emerald", "citrine"),
    c: choice("opal", "diamond"),
    d: choice("amethyst", "ruby"),
  },
  q27: {
    a: choice("opal", "diamond"),
    b: choice("pearl", "sapphire"),
    c: choice("emerald", "ruby"),
    d: choice("citrine", "amethyst"),
  },
  q28: {
    a: choice("ruby", "pearl"),
    b: choice("amethyst", "emerald"),
    c: choice("sapphire", "citrine"),
    d: choice("diamond", "opal"),
  },
  q29: {
    a: choice("citrine", "emerald"),
    b: choice("diamond", "opal"),
    c: choice("ruby", "amethyst"),
    d: choice("sapphire", "pearl"),
  },
  q30: {
    a: choice("emerald", "citrine"),
    b: choice("opal", "diamond"),
    c: choice("amethyst", "ruby"),
    d: choice("pearl", "sapphire"),
  },
  q31: {
    a: choice("amethyst", "ruby"),
    b: choice("citrine", "emerald"),
    c: choice("opal", "sapphire"),
    d: choice("diamond", "pearl"),
  },
  q32: {
    a: choice("sapphire", "citrine"),
    b: choice("pearl", "opal"),
    c: choice("emerald", "diamond"),
    d: choice("ruby", "amethyst"),
  },
};

export function createGemQuiz(locale: Locale, text: GemText): GemQuiz {
  return buildQuiz({ id: GEM_QUIZ_ID, locale, questionIds: GEM_QUESTION_IDS, choiceIds: GEM_CHOICE_IDS, traitIds: GEM_TRAIT_IDS, resultTypeIds: GEM_RESULT_TYPE_IDS, typeTraitMap: GEM_TYPE_TRAIT_MAP, resultTypes: GEM_RESULT_TYPES, maxResultVariations: 3, categories: GEM_CATEGORIES, scoring: GEM_SCORING, text });
}
