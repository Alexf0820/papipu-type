import type { Locale } from "@/lib/locale";
import {
  buildQuiz,
  type ChoiceScoring,
  type QuizScoringTable,
  type QuizText,
} from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const SPAGHETTI_QUIZ_ID = "spaghetti";

export const SPAGHETTI_TRAIT_IDS = [
  "warmth",
  "stability",
  "independence",
  "individuality",
  "drive",
  "sociability",
  "reflection",
  "originality",
] as const;

export type SpaghettiTraitId = (typeof SPAGHETTI_TRAIT_IDS)[number];

export const SPAGHETTI_RESULT_TYPE_IDS = [
  "carbonara",
  "bolognese",
  "aglioOlio",
  "pesto",
  "arrabbiata",
  "seafood",
  "mushroom",
  "squidInk",
] as const;

export type SpaghettiResultTypeId = (typeof SPAGHETTI_RESULT_TYPE_IDS)[number];

export const SPAGHETTI_TYPE_TRAIT_MAP: Record<
  SpaghettiResultTypeId,
  SpaghettiTraitId
> = {
  carbonara: "warmth",
  bolognese: "stability",
  aglioOlio: "independence",
  pesto: "individuality",
  arrabbiata: "drive",
  seafood: "sociability",
  mushroom: "reflection",
  squidInk: "originality",
};

export const SPAGHETTI_QUESTION_IDS = [
  "q01", "q02", "q03", "q04", "q05", "q06", "q07", "q08",
  "q09", "q10", "q11", "q12", "q13", "q14", "q15", "q16",
  "q17", "q18", "q19", "q20", "q21", "q22", "q23", "q24",
  "q25", "q26", "q27", "q28", "q29", "q30", "q31", "q32",
] as const;

export type SpaghettiQuestionId = (typeof SPAGHETTI_QUESTION_IDS)[number];

export const SPAGHETTI_CHOICE_IDS = ["a", "b", "c", "d"] as const;

export type SpaghettiChoiceId = (typeof SPAGHETTI_CHOICE_IDS)[number];

export const SPAGHETTI_CATEGORIES: readonly (readonly SpaghettiQuestionId[])[] = [
  ["q01", "q02", "q03", "q04"],
  ["q05", "q06", "q07", "q08"],
  ["q09", "q10", "q11", "q12"],
  ["q13", "q14", "q15", "q16"],
  ["q17", "q18", "q19", "q20"],
  ["q21", "q22", "q23", "q24"],
  ["q25", "q26", "q27", "q28"],
  ["q29", "q30", "q31", "q32"],
];

export type SpaghettiQuiz = Quiz<SpaghettiResultTypeId, SpaghettiTraitId>;
export type SpaghettiText = QuizText<SpaghettiQuestionId, SpaghettiChoiceId>;

export const SPAGHETTI_RESULT_TYPES: Record<
  SpaghettiResultTypeId,
  ResultTypeDefinition<SpaghettiResultTypeId, SpaghettiTraitId>
> = {
  carbonara: { id: "carbonara" },
  bolognese: { id: "bolognese" },
  aglioOlio: { id: "aglioOlio" },
  pesto: { id: "pesto" },
  arrabbiata: { id: "arrabbiata" },
  seafood: { id: "seafood" },
  mushroom: { id: "mushroom" },
  squidInk: { id: "squidInk" },
};

/** Result copy is introduced in Phase 2. */
export const SPAGHETTI_MAX_RESULT_VARIATIONS = 0;

function choice(
  mainType: SpaghettiResultTypeId,
  secondaryType: SpaghettiResultTypeId,
): ChoiceScoring<SpaghettiResultTypeId, SpaghettiTraitId> {
  return {
    mainType,
    secondaryType,
    traits: {
      [SPAGHETTI_TYPE_TRAIT_MAP[mainType]]: 1,
      [SPAGHETTI_TYPE_TRAIT_MAP[secondaryType]]: 1,
    },
  };
}

type ChoiceRow = [
  SpaghettiResultTypeId, SpaghettiResultTypeId, SpaghettiResultTypeId, SpaghettiResultTypeId,
  SpaghettiResultTypeId, SpaghettiResultTypeId, SpaghettiResultTypeId, SpaghettiResultTypeId,
];

function questionChoices(
  row: ChoiceRow,
): Record<SpaghettiChoiceId, ChoiceScoring<SpaghettiResultTypeId, SpaghettiTraitId>> {
  return {
    a: choice(row[0], row[1]), b: choice(row[2], row[3]),
    c: choice(row[4], row[5]), d: choice(row[6], row[7]),
  };
}

/** Judgement data shared by both locales, in displayed choice order. Main +3 / Secondary +1. */
export const SPAGHETTI_SCORING: QuizScoringTable<
  SpaghettiQuestionId, SpaghettiChoiceId, SpaghettiResultTypeId, SpaghettiTraitId
> = {
  q01: questionChoices(["aglioOlio", "mushroom", "seafood", "carbonara", "mushroom", "carbonara", "squidInk", "pesto"]),
  q02: questionChoices(["seafood", "carbonara", "arrabbiata", "pesto", "carbonara", "mushroom", "pesto", "aglioOlio"]),
  q03: questionChoices(["seafood", "carbonara", "aglioOlio", "bolognese", "bolognese", "arrabbiata", "pesto", "squidInk"]),
  q04: questionChoices(["carbonara", "mushroom", "mushroom", "carbonara", "seafood", "carbonara", "bolognese", "carbonara"]),
  q05: questionChoices(["aglioOlio", "pesto", "seafood", "arrabbiata", "mushroom", "bolognese", "pesto", "arrabbiata"]),
  q06: questionChoices(["carbonara", "pesto", "seafood", "arrabbiata", "squidInk", "pesto", "mushroom", "aglioOlio"]),
  q07: questionChoices(["squidInk", "arrabbiata", "bolognese", "mushroom", "aglioOlio", "mushroom", "seafood", "arrabbiata"]),
  q08: questionChoices(["seafood", "arrabbiata", "pesto", "aglioOlio", "aglioOlio", "mushroom", "arrabbiata", "squidInk"]),
  q09: questionChoices(["mushroom", "carbonara", "arrabbiata", "seafood", "pesto", "squidInk", "carbonara", "mushroom"]),
  q10: questionChoices(["bolognese", "mushroom", "mushroom", "squidInk", "arrabbiata", "aglioOlio", "aglioOlio", "bolognese"]),
  q11: questionChoices(["carbonara", "arrabbiata", "pesto", "seafood", "mushroom", "aglioOlio", "aglioOlio", "carbonara"]),
  q12: questionChoices(["arrabbiata", "squidInk", "mushroom", "squidInk", "pesto", "arrabbiata", "bolognese", "arrabbiata"]),
  q13: questionChoices(["arrabbiata", "seafood", "carbonara", "mushroom", "bolognese", "arrabbiata", "seafood", "squidInk"]),
  q14: questionChoices(["bolognese", "aglioOlio", "arrabbiata", "squidInk", "aglioOlio", "bolognese", "mushroom", "squidInk"]),
  q15: questionChoices(["squidInk", "seafood", "arrabbiata", "aglioOlio", "seafood", "arrabbiata", "mushroom", "bolognese"]),
  q16: questionChoices(["mushroom", "bolognese", "squidInk", "seafood", "aglioOlio", "carbonara", "arrabbiata", "pesto"]),
  q17: questionChoices(["mushroom", "bolognese", "bolognese", "carbonara", "arrabbiata", "seafood", "pesto", "seafood"]),
  q18: questionChoices(["bolognese", "aglioOlio", "carbonara", "arrabbiata", "mushroom", "bolognese", "aglioOlio", "pesto"]),
  q19: questionChoices(["squidInk", "pesto", "aglioOlio", "bolognese", "pesto", "squidInk", "mushroom", "bolognese"]),
  q20: questionChoices(["pesto", "squidInk", "bolognese", "mushroom", "arrabbiata", "seafood", "squidInk", "aglioOlio"]),
  q21: questionChoices(["mushroom", "aglioOlio", "squidInk", "aglioOlio", "arrabbiata", "pesto", "carbonara", "arrabbiata"]),
  q22: questionChoices(["seafood", "arrabbiata", "bolognese", "pesto", "squidInk", "seafood", "carbonara", "mushroom"]),
  q23: questionChoices(["pesto", "carbonara", "carbonara", "bolognese", "bolognese", "carbonara", "arrabbiata", "carbonara"]),
  q24: questionChoices(["carbonara", "bolognese", "aglioOlio", "carbonara", "seafood", "squidInk", "squidInk", "pesto"]),
  q25: questionChoices(["arrabbiata", "seafood", "pesto", "mushroom", "squidInk", "aglioOlio", "seafood", "bolognese"]),
  q26: questionChoices(["squidInk", "seafood", "aglioOlio", "pesto", "carbonara", "bolognese", "seafood", "mushroom"]),
  q27: questionChoices(["pesto", "squidInk", "squidInk", "seafood", "carbonara", "pesto", "bolognese", "aglioOlio"]),
  q28: questionChoices(["aglioOlio", "bolognese", "pesto", "squidInk", "bolognese", "mushroom", "squidInk", "seafood"]),
  q29: questionChoices(["bolognese", "mushroom", "seafood", "arrabbiata", "pesto", "aglioOlio", "arrabbiata", "seafood"]),
  q30: questionChoices(["aglioOlio", "squidInk", "mushroom", "bolognese", "squidInk", "pesto", "carbonara", "seafood"]),
  q31: questionChoices(["pesto", "aglioOlio", "carbonara", "aglioOlio", "seafood", "squidInk", "bolognese", "carbonara"]),
  q32: questionChoices(["arrabbiata", "pesto", "squidInk", "pesto", "carbonara", "seafood", "aglioOlio", "mushroom"]),
};

export function createSpaghettiQuiz(locale: Locale, text: SpaghettiText): SpaghettiQuiz {
  return buildQuiz({
    id: SPAGHETTI_QUIZ_ID, locale, questionIds: SPAGHETTI_QUESTION_IDS,
    choiceIds: SPAGHETTI_CHOICE_IDS, traitIds: SPAGHETTI_TRAIT_IDS,
    resultTypeIds: SPAGHETTI_RESULT_TYPE_IDS, typeTraitMap: SPAGHETTI_TYPE_TRAIT_MAP,
    resultTypes: SPAGHETTI_RESULT_TYPES, maxResultVariations: SPAGHETTI_MAX_RESULT_VARIATIONS,
    categories: SPAGHETTI_CATEGORIES, scoring: SPAGHETTI_SCORING, text,
  });
}
