import type { Locale } from "@/lib/locale";
import { buildQuiz, type ChoiceScoring, type QuizScoringTable, type QuizText } from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const DOG_QUIZ_ID = "dog";
export const DOG_TRAIT_IDS = [
  "independence",
  "warmth",
  "watchfulness",
  "curiosity",
  "organization",
  "showmanship",
  "ease",
  "persistence"
] as const;
export type DogTraitId = (typeof DOG_TRAIT_IDS)[number];
export const DOG_RESULT_TYPE_IDS = [
  "shiba",
  "golden",
  "chihuahua",
  "beagle",
  "collie",
  "papillon",
  "shihtzu",
  "dachshund"
] as const;
export type DogResultTypeId = (typeof DOG_RESULT_TYPE_IDS)[number];
export const DOG_TYPE_TRAIT_MAP: Record<DogResultTypeId, DogTraitId> = {
  "shiba": "independence",
  "golden": "warmth",
  "chihuahua": "watchfulness",
  "beagle": "curiosity",
  "collie": "organization",
  "papillon": "showmanship",
  "shihtzu": "ease",
  "dachshund": "persistence"
};
export const DOG_QUESTION_IDS = [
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
export type DogQuestionId = (typeof DOG_QUESTION_IDS)[number];
export const DOG_CHOICE_IDS = ["a", "b", "c", "d"] as const;
export type DogChoiceId = (typeof DOG_CHOICE_IDS)[number];
export const DOG_CATEGORIES: readonly (readonly DogQuestionId[])[] = [
  ["q01","q02","q03","q04"],
  ["q05","q06","q07","q08"],
  ["q09","q10","q11","q12"],
  ["q13","q14","q15","q16"],
  ["q17","q18","q19","q20"],
  ["q21","q22","q23","q24"],
  ["q25","q26","q27","q28"],
  ["q29","q30","q31","q32"],
];
export type DogQuiz = Quiz<DogResultTypeId, DogTraitId>;
export type DogText = QuizText<DogQuestionId, DogChoiceId>;
export const DOG_RESULT_TYPES: Record<DogResultTypeId, ResultTypeDefinition<DogResultTypeId, DogTraitId>> = {
  shiba: { id: "shiba" },
  golden: { id: "golden" },
  chihuahua: { id: "chihuahua" },
  beagle: { id: "beagle" },
  collie: { id: "collie" },
  papillon: { id: "papillon" },
  shihtzu: { id: "shihtzu" },
  dachshund: { id: "dachshund" },
};

function choice(mainType: DogResultTypeId, secondaryType: DogResultTypeId): ChoiceScoring<DogResultTypeId, DogTraitId> {
  return { mainType, secondaryType, traits: { [DOG_TYPE_TRAIT_MAP[mainType]]: 1, [DOG_TYPE_TRAIT_MAP[secondaryType]]: 1 } };
}

export const DOG_SCORING: QuizScoringTable<DogQuestionId, DogChoiceId, DogResultTypeId, DogTraitId> = {
  q01: {
    a: choice("shiba", "collie"),
    b: choice("golden", "papillon"),
    c: choice("chihuahua", "shihtzu"),
    d: choice("beagle", "dachshund"),
  },
  q02: {
    a: choice("collie", "shiba"),
    b: choice("papillon", "golden"),
    c: choice("shihtzu", "chihuahua"),
    d: choice("dachshund", "beagle"),
  },
  q03: {
    a: choice("shihtzu", "chihuahua"),
    b: choice("shiba", "collie"),
    c: choice("papillon", "beagle"),
    d: choice("golden", "dachshund"),
  },
  q04: {
    a: choice("beagle", "shiba"),
    b: choice("dachshund", "papillon"),
    c: choice("collie", "golden"),
    d: choice("chihuahua", "shihtzu"),
  },
  q05: {
    a: choice("golden", "papillon"),
    b: choice("chihuahua", "shihtzu"),
    c: choice("beagle", "dachshund"),
    d: choice("collie", "shiba"),
  },
  q06: {
    a: choice("papillon", "golden"),
    b: choice("shihtzu", "chihuahua"),
    c: choice("dachshund", "beagle"),
    d: choice("shiba", "collie"),
  },
  q07: {
    a: choice("dachshund", "beagle"),
    b: choice("golden", "papillon"),
    c: choice("shihtzu", "collie"),
    d: choice("chihuahua", "shiba"),
  },
  q08: {
    a: choice("collie", "golden"),
    b: choice("shiba", "shihtzu"),
    c: choice("papillon", "chihuahua"),
    d: choice("beagle", "dachshund"),
  },
  q09: {
    a: choice("chihuahua", "shihtzu"),
    b: choice("beagle", "dachshund"),
    c: choice("collie", "shiba"),
    d: choice("papillon", "golden"),
  },
  q10: {
    a: choice("shihtzu", "chihuahua"),
    b: choice("dachshund", "beagle"),
    c: choice("shiba", "collie"),
    d: choice("golden", "papillon"),
  },
  q11: {
    a: choice("shiba", "collie"),
    b: choice("chihuahua", "shihtzu"),
    c: choice("dachshund", "papillon"),
    d: choice("beagle", "golden"),
  },
  q12: {
    a: choice("papillon", "chihuahua"),
    b: choice("golden", "dachshund"),
    c: choice("shihtzu", "beagle"),
    d: choice("collie", "shiba"),
  },
  q13: {
    a: choice("beagle", "dachshund"),
    b: choice("collie", "shiba"),
    c: choice("papillon", "golden"),
    d: choice("shihtzu", "chihuahua"),
  },
  q14: {
    a: choice("dachshund", "beagle"),
    b: choice("shiba", "collie"),
    c: choice("golden", "papillon"),
    d: choice("chihuahua", "shihtzu"),
  },
  q15: {
    a: choice("golden", "papillon"),
    b: choice("beagle", "dachshund"),
    c: choice("shiba", "shihtzu"),
    d: choice("collie", "chihuahua"),
  },
  q16: {
    a: choice("shihtzu", "beagle"),
    b: choice("chihuahua", "shiba"),
    c: choice("dachshund", "collie"),
    d: choice("papillon", "golden"),
  },
  q17: {
    a: choice("collie", "shiba"),
    b: choice("papillon", "golden"),
    c: choice("shihtzu", "chihuahua"),
    d: choice("dachshund", "beagle"),
  },
  q18: {
    a: choice("shiba", "collie"),
    b: choice("golden", "papillon"),
    c: choice("chihuahua", "shihtzu"),
    d: choice("beagle", "dachshund"),
  },
  q19: {
    a: choice("chihuahua", "shihtzu"),
    b: choice("collie", "shiba"),
    c: choice("golden", "dachshund"),
    d: choice("papillon", "beagle"),
  },
  q20: {
    a: choice("dachshund", "collie"),
    b: choice("beagle", "golden"),
    c: choice("shiba", "papillon"),
    d: choice("shihtzu", "chihuahua"),
  },
  q21: {
    a: choice("papillon", "golden"),
    b: choice("shihtzu", "chihuahua"),
    c: choice("dachshund", "beagle"),
    d: choice("shiba", "collie"),
  },
  q22: {
    a: choice("golden", "papillon"),
    b: choice("chihuahua", "shihtzu"),
    c: choice("beagle", "dachshund"),
    d: choice("collie", "shiba"),
  },
  q23: {
    a: choice("beagle", "dachshund"),
    b: choice("papillon", "golden"),
    c: choice("chihuahua", "shiba"),
    d: choice("shihtzu", "collie"),
  },
  q24: {
    a: choice("shiba", "papillon"),
    b: choice("collie", "chihuahua"),
    c: choice("golden", "shihtzu"),
    d: choice("dachshund", "beagle"),
  },
  q25: {
    a: choice("shihtzu", "chihuahua"),
    b: choice("dachshund", "beagle"),
    c: choice("shiba", "collie"),
    d: choice("golden", "papillon"),
  },
  q26: {
    a: choice("chihuahua", "shihtzu"),
    b: choice("beagle", "dachshund"),
    c: choice("collie", "shiba"),
    d: choice("papillon", "golden"),
  },
  q27: {
    a: choice("collie", "shiba"),
    b: choice("shihtzu", "chihuahua"),
    c: choice("beagle", "golden"),
    d: choice("dachshund", "papillon"),
  },
  q28: {
    a: choice("golden", "shihtzu"),
    b: choice("papillon", "beagle"),
    c: choice("chihuahua", "dachshund"),
    d: choice("shiba", "collie"),
  },
  q29: {
    a: choice("dachshund", "beagle"),
    b: choice("shiba", "collie"),
    c: choice("golden", "papillon"),
    d: choice("chihuahua", "shihtzu"),
  },
  q30: {
    a: choice("beagle", "dachshund"),
    b: choice("collie", "shiba"),
    c: choice("papillon", "golden"),
    d: choice("shihtzu", "chihuahua"),
  },
  q31: {
    a: choice("papillon", "golden"),
    b: choice("dachshund", "beagle"),
    c: choice("collie", "chihuahua"),
    d: choice("shiba", "shihtzu"),
  },
  q32: {
    a: choice("chihuahua", "dachshund"),
    b: choice("shihtzu", "collie"),
    c: choice("beagle", "shiba"),
    d: choice("golden", "papillon"),
  },
};

export function createDogQuiz(locale: Locale, text: DogText): DogQuiz {
  return buildQuiz({ id: DOG_QUIZ_ID, locale, questionIds: DOG_QUESTION_IDS, choiceIds: DOG_CHOICE_IDS, traitIds: DOG_TRAIT_IDS, resultTypeIds: DOG_RESULT_TYPE_IDS, typeTraitMap: DOG_TYPE_TRAIT_MAP, resultTypes: DOG_RESULT_TYPES, maxResultVariations: 3, categories: DOG_CATEGORIES, scoring: DOG_SCORING, text });
}
