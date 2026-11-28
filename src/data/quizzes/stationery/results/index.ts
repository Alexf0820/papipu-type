import type { Locale } from "@/lib/locale";
import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

import { stationeryResultContentEn } from "./en";
import { stationeryResultContentJa } from "./ja";

const STATIONERY_RESULT_CONTENT: Record<Locale, QuizResultContent> = {
  ja: stationeryResultContentJa,
  en: stationeryResultContentEn,
};

export function getStationeryResultContent(locale: Locale): QuizResultContent {
  return STATIONERY_RESULT_CONTENT[locale];
}
