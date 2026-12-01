import { RAMEN_QUIZ_ID } from "@/data/quizzes/ramen/definition";
import { ramenQuizJa } from "@/data/quizzes/ramen/ja";
import { ramenQuizEn } from "@/data/quizzes/ramen/en";
import { getRamenResultContent } from "@/data/quizzes/ramen/results";
import { GEM_QUIZ_ID } from "@/data/quizzes/gem/definition";
import { gemQuizJa } from "@/data/quizzes/gem/ja";
import { gemQuizEn } from "@/data/quizzes/gem/en";
import { getGemResultContent } from "@/data/quizzes/gem/results";
import { CAR_QUIZ_ID } from "@/data/quizzes/car/definition";
import { carQuizJa } from "@/data/quizzes/car/ja";
import { carQuizEn } from "@/data/quizzes/car/en";
import { getCarResultContent } from "@/data/quizzes/car/results";
import { DOG_QUIZ_ID } from "@/data/quizzes/dog/definition";
import { dogQuizJa } from "@/data/quizzes/dog/ja";
import { dogQuizEn } from "@/data/quizzes/dog/en";
import { getDogResultContent } from "@/data/quizzes/dog/results";
import { HOUSE_CAT_QUIZ_ID } from "@/data/quizzes/house-cat/definition";
import { houseCatQuizJa } from "@/data/quizzes/house-cat/ja";
import { houseCatQuizEn } from "@/data/quizzes/house-cat/en";
import { getHouseCatResultContent } from "@/data/quizzes/house-cat/results";
import { STATIONERY_QUIZ_ID } from "@/data/quizzes/stationery/definition";
import { stationeryQuizJa } from "@/data/quizzes/stationery/ja";
import { stationeryQuizEn } from "@/data/quizzes/stationery/en";
import { getStationeryResultContent } from "@/data/quizzes/stationery/results";
import { PIZZA_QUIZ_ID } from "@/data/quizzes/pizza/definition";
import { pizzaQuizJa } from "@/data/quizzes/pizza/ja";
import { pizzaQuizEn } from "@/data/quizzes/pizza/en";
import { getPizzaResultContent } from "@/data/quizzes/pizza/results";
import { CAMP_GEAR_QUIZ_ID } from "@/data/quizzes/camp-gear/definition";
import { campGearQuizEn } from "@/data/quizzes/camp-gear/en";
import { campGearQuizJa } from "@/data/quizzes/camp-gear/ja";
import { getCampGearResultContent } from "@/data/quizzes/camp-gear/results";
import { SPAGHETTI_QUIZ_ID } from "@/data/quizzes/spaghetti/definition";
import { spaghettiQuizJa } from "@/data/quizzes/spaghetti/ja";
import { spaghettiQuizEn } from "@/data/quizzes/spaghetti/en";
import { getSpaghettiResultContent } from "@/data/quizzes/spaghetti/results";
import { SUSHI_QUIZ_ID } from "@/data/quizzes/sushi/definition";
import { sushiQuizEn } from "@/data/quizzes/sushi/en";
import { sushiQuizJa } from "@/data/quizzes/sushi/ja";
import { getSushiResultContent } from "@/data/quizzes/sushi/results";
import { ICE_CREAM_QUIZ_ID } from "@/data/quizzes/ice-cream/definition";
import { iceCreamQuizEn } from "@/data/quizzes/ice-cream/en";
import { iceCreamQuizJa } from "@/data/quizzes/ice-cream/ja";
import { getIceCreamResultContent } from "@/data/quizzes/ice-cream/results";
import { DONUT_QUIZ_ID } from "@/data/quizzes/donut/definition";
import { donutQuizEn } from "@/data/quizzes/donut/en";
import { donutQuizJa } from "@/data/quizzes/donut/ja";
import { getDonutResultContent } from "@/data/quizzes/donut/results";
import { LOCALES, type Locale } from "@/lib/locale";

import type { Quiz } from "./types";
import type { QuizResultContent } from "./resolveResult";

/**
 * Quiz registry. A locale is registered only once its content exists, so a
 * quiz can ship one locale at a time.
 */
const QUIZZES: Record<string, Partial<Record<Locale, Quiz>>> = {
  [CAMP_GEAR_QUIZ_ID]: {
    ja: campGearQuizJa,
    en: campGearQuizEn,
  },
  [SPAGHETTI_QUIZ_ID]: {
    ja: spaghettiQuizJa,
    en: spaghettiQuizEn,
  },
  [SUSHI_QUIZ_ID]: { ja: sushiQuizJa, en: sushiQuizEn },
  [ICE_CREAM_QUIZ_ID]: { ja: iceCreamQuizJa, en: iceCreamQuizEn },
  [DONUT_QUIZ_ID]: { ja: donutQuizJa, en: donutQuizEn },
  [PIZZA_QUIZ_ID]: { ja: pizzaQuizJa, en: pizzaQuizEn },
  [STATIONERY_QUIZ_ID]: { ja: stationeryQuizJa, en: stationeryQuizEn },
  [HOUSE_CAT_QUIZ_ID]: { ja: houseCatQuizJa, en: houseCatQuizEn },
  [DOG_QUIZ_ID]: { ja: dogQuizJa, en: dogQuizEn },
  [CAR_QUIZ_ID]: { ja: carQuizJa, en: carQuizEn },
  [RAMEN_QUIZ_ID]: { ja: ramenQuizJa, en: ramenQuizEn },
  [GEM_QUIZ_ID]: { ja: gemQuizJa, en: gemQuizEn },
};

const RESULT_CONTENT: Record<
  string,
  Partial<Record<Locale, QuizResultContent>>
> = {
  [CAMP_GEAR_QUIZ_ID]: {
    ja: getCampGearResultContent("ja"),
    en: getCampGearResultContent("en"),
  },
  [SPAGHETTI_QUIZ_ID]: {
    ja: getSpaghettiResultContent("ja"),
    en: getSpaghettiResultContent("en"),
  },
  [SUSHI_QUIZ_ID]: { ja: getSushiResultContent("ja"), en: getSushiResultContent("en") },
  [ICE_CREAM_QUIZ_ID]: { ja: getIceCreamResultContent("ja"), en: getIceCreamResultContent("en") },
  [DONUT_QUIZ_ID]: { ja: getDonutResultContent("ja"), en: getDonutResultContent("en") },
  [PIZZA_QUIZ_ID]: { ja: getPizzaResultContent("ja"), en: getPizzaResultContent("en") },
  [STATIONERY_QUIZ_ID]: { ja: getStationeryResultContent("ja"), en: getStationeryResultContent("en") },
  [HOUSE_CAT_QUIZ_ID]: { ja: getHouseCatResultContent("ja"), en: getHouseCatResultContent("en") },
  [DOG_QUIZ_ID]: { ja: getDogResultContent("ja"), en: getDogResultContent("en") },
  [CAR_QUIZ_ID]: { ja: getCarResultContent("ja"), en: getCarResultContent("en") },
  [RAMEN_QUIZ_ID]: { ja: getRamenResultContent("ja"), en: getRamenResultContent("en") },
  [GEM_QUIZ_ID]: { ja: getGemResultContent("ja"), en: getGemResultContent("en") },
};

export function getQuiz(quizId: string, locale: Locale): Quiz | undefined {
  return QUIZZES[quizId]?.[locale];
}

export function quizExists(quizId: string, locale: Locale): boolean {
  return getQuiz(quizId, locale) !== undefined;
}

export function getQuizIds(): string[] {
  return Object.keys(QUIZZES);
}

export function getQuizLocales(quizId: string): Locale[] {
  return LOCALES.filter((locale) => quizExists(quizId, locale));
}

export function getQuizResultContent(
  quizId: string,
  locale: Locale,
): QuizResultContent | undefined {
  return RESULT_CONTENT[quizId]?.[locale];
}
