import type { Locale } from "@/lib/locale";
import {
  buildQuiz,
  type ChoiceScoring,
  type QuizScoringTable,
  type QuizText,
} from "@/lib/type-engine/buildQuiz";
import type { Quiz, ResultTypeDefinition } from "@/lib/type-engine/types";

export const CAMP_GEAR_QUIZ_ID = "camp-gear";

export const CAMP_GEAR_TRAIT_IDS = [
  "supportive",
  "protective",
  "social",
  "relaxed",
  "passionate",
  "peaceful",
  "logical",
  "action",
] as const;

export type CampGearTraitId = (typeof CAMP_GEAR_TRAIT_IDS)[number];

export const CAMP_GEAR_RESULT_TYPE_IDS = [
  "peg",
  "tent",
  "lantern",
  "chair",
  "firePit",
  "sleepingBag",
  "knife",
  "hammer",
] as const;

export type CampGearResultTypeId = (typeof CAMP_GEAR_RESULT_TYPE_IDS)[number];

export const CAMP_GEAR_TYPE_TRAIT_MAP: Record<
  CampGearResultTypeId,
  CampGearTraitId
> = {
  peg: "supportive",
  tent: "protective",
  lantern: "social",
  chair: "relaxed",
  firePit: "passionate",
  sleepingBag: "peaceful",
  knife: "logical",
  hammer: "action",
};

export const CAMP_GEAR_QUESTION_IDS = [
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
  "q32",
] as const;

export type CampGearQuestionId = (typeof CAMP_GEAR_QUESTION_IDS)[number];

export const CAMP_GEAR_CHOICE_IDS = ["a", "b", "c", "d"] as const;

export type CampGearChoiceId = (typeof CAMP_GEAR_CHOICE_IDS)[number];

/** 8 categories × 4 questions — one question drawn from each per session. */
export const CAMP_GEAR_CATEGORIES: readonly (readonly CampGearQuestionId[])[] =
  [
    ["q01", "q02", "q03", "q04"],
    ["q05", "q06", "q07", "q08"],
    ["q09", "q10", "q11", "q12"],
    ["q13", "q14", "q15", "q16"],
    ["q17", "q18", "q19", "q20"],
    ["q21", "q22", "q23", "q24"],
    ["q25", "q26", "q27", "q28"],
    ["q29", "q30", "q31", "q32"],
  ];

export type CampGearQuiz = Quiz<CampGearResultTypeId, CampGearTraitId>;

export type CampGearText = QuizText<CampGearQuestionId, CampGearChoiceId>;

export const CAMP_GEAR_RESULT_TYPES: Record<
  CampGearResultTypeId,
  ResultTypeDefinition<CampGearResultTypeId, CampGearTraitId>
> = {
  peg: { id: "peg" },
  tent: { id: "tent" },
  lantern: { id: "lantern" },
  chair: { id: "chair" },
  firePit: { id: "firePit" },
  sleepingBag: { id: "sleepingBag" },
  knife: { id: "knife" },
  hammer: { id: "hammer" },
};

export const CAMP_GEAR_MAX_RESULT_VARIATIONS = 3;

function choice(
  mainType: CampGearResultTypeId,
  secondaryType: CampGearResultTypeId,
): ChoiceScoring<
  CampGearResultTypeId,
  CampGearTraitId
> {
  return {
    mainType,
    secondaryType,
    traits: {
      [CAMP_GEAR_TYPE_TRAIT_MAP[mainType]]: 1,
      [CAMP_GEAR_TYPE_TRAIT_MAP[secondaryType]]: 1,
    },
  };
}

type ChoiceRow = [
  CampGearResultTypeId,
  CampGearResultTypeId,
  CampGearResultTypeId,
  CampGearResultTypeId,
  CampGearResultTypeId,
  CampGearResultTypeId,
  CampGearResultTypeId,
  CampGearResultTypeId,
];

/** Build four choices (a–d) from eight type pairs (main/secondary × 4). */
function questionChoices(row: ChoiceRow): Record<
  CampGearChoiceId,
  ChoiceScoring<CampGearResultTypeId, CampGearTraitId>
> {
  return {
    a: choice(row[0], row[1]),
    b: choice(row[2], row[3]),
    c: choice(row[4], row[5]),
    d: choice(row[6], row[7]),
  };
}

/**
 * Judgement data shared by both locales, in displayed choice order.
 * Main +3 / Secondary +1; traits +1 each from type-trait mapping.
 */
export const CAMP_GEAR_SCORING: QuizScoringTable<
  CampGearQuestionId,
  CampGearChoiceId,
  CampGearResultTypeId,
  CampGearTraitId
> = {
  q01: questionChoices(["peg", "knife", "hammer", "tent", "firePit", "lantern", "chair", "sleepingBag"]),
  q02: questionChoices(["knife", "chair", "firePit", "lantern", "tent", "lantern", "sleepingBag", "chair"]),
  q03: questionChoices(["chair", "sleepingBag", "lantern", "sleepingBag", "sleepingBag", "tent", "firePit", "hammer"]),
  q04: questionChoices(["hammer", "peg", "tent", "knife", "firePit", "peg", "chair", "peg"]),
  q05: questionChoices(["peg", "hammer", "knife", "hammer", "lantern", "firePit", "chair", "tent"]),
  q06: questionChoices(["sleepingBag", "chair", "firePit", "lantern", "tent", "peg", "peg", "knife"]),
  q07: questionChoices(["chair", "sleepingBag", "firePit", "hammer", "peg", "knife", "lantern", "tent"]),
  q08: questionChoices(["tent", "lantern", "sleepingBag", "tent", "hammer", "firePit", "peg", "knife"]),
  q09: questionChoices(["lantern", "firePit", "knife", "hammer", "chair", "sleepingBag", "peg", "tent"]),
  q10: questionChoices(["firePit", "lantern", "chair", "knife", "hammer", "peg", "knife", "sleepingBag"]),
  q11: questionChoices(["peg", "tent", "sleepingBag", "tent", "knife", "hammer", "hammer", "knife"]),
  q12: questionChoices(["peg", "knife", "sleepingBag", "chair", "hammer", "firePit", "lantern", "firePit"]),
  q13: questionChoices(["lantern", "firePit", "tent", "peg", "peg", "hammer", "chair", "firePit"]),
  q14: questionChoices(["knife", "hammer", "sleepingBag", "chair", "firePit", "hammer", "tent", "chair"]),
  q15: questionChoices(["hammer", "tent", "lantern", "peg", "peg", "hammer", "tent", "knife"]),
  q16: questionChoices(["hammer", "peg", "chair", "sleepingBag", "tent", "knife", "firePit", "hammer"]),
  q17: questionChoices(["lantern", "firePit", "peg", "tent", "sleepingBag", "chair", "firePit", "hammer"]),
  q18: questionChoices(["firePit", "hammer", "knife", "peg", "lantern", "knife", "sleepingBag", "chair"]),
  q19: questionChoices(["chair", "sleepingBag", "firePit", "lantern", "peg", "knife", "tent", "lantern"]),
  q20: questionChoices(["firePit", "knife", "lantern", "sleepingBag", "sleepingBag", "chair", "knife", "peg"]),
  q21: questionChoices(["tent", "peg", "chair", "firePit", "sleepingBag", "chair", "lantern", "firePit"]),
  q22: questionChoices(["knife", "tent", "hammer", "firePit", "firePit", "lantern", "lantern", "sleepingBag"]),
  q23: questionChoices(["knife", "chair", "hammer", "firePit", "lantern", "tent", "sleepingBag", "chair"]),
  q24: questionChoices(["tent", "peg", "lantern", "firePit", "chair", "sleepingBag", "hammer", "lantern"]),
  q25: questionChoices(["sleepingBag", "tent", "peg", "knife", "tent", "lantern", "hammer", "lantern"]),
  q26: questionChoices(["tent", "lantern", "knife", "peg", "hammer", "firePit", "peg", "tent"]),
  q27: questionChoices(["sleepingBag", "chair", "hammer", "lantern", "lantern", "tent", "knife", "peg"]),
  q28: questionChoices(["sleepingBag", "lantern", "peg", "hammer", "chair", "sleepingBag", "tent", "sleepingBag"]),
  q29: questionChoices(["firePit", "hammer", "tent", "chair", "chair", "sleepingBag", "knife", "peg"]),
  q30: questionChoices(["chair", "sleepingBag", "peg", "knife", "knife", "tent", "hammer", "firePit"]),
  q31: questionChoices(["lantern", "firePit", "chair", "sleepingBag", "knife", "peg", "firePit", "hammer"]),
  q32: questionChoices(["hammer", "knife", "tent", "chair", "knife", "chair", "sleepingBag", "lantern"]),
};

/** Build the camp-gear quiz for one locale from the shared judgement data. */
export function createCampGearQuiz(
  locale: Locale,
  text: CampGearText,
): CampGearQuiz {
  return buildQuiz({
    id: CAMP_GEAR_QUIZ_ID,
    locale,
    questionIds: CAMP_GEAR_QUESTION_IDS,
    choiceIds: CAMP_GEAR_CHOICE_IDS,
    traitIds: CAMP_GEAR_TRAIT_IDS,
    resultTypeIds: CAMP_GEAR_RESULT_TYPE_IDS,
    typeTraitMap: CAMP_GEAR_TYPE_TRAIT_MAP,
    resultTypes: CAMP_GEAR_RESULT_TYPES,
    maxResultVariations: CAMP_GEAR_MAX_RESULT_VARIATIONS,
    categories: CAMP_GEAR_CATEGORIES,
    scoring: CAMP_GEAR_SCORING,
    text,
  });
}
