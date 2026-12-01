import type { Locale } from "@/lib/locale";
import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

import { houseCatResultContentEn } from "./en";
import { houseCatResultContentJa } from "./ja";

const HOUSE_CAT_RESULT_CONTENT: Record<Locale, QuizResultContent> = {
  ja: houseCatResultContentJa,
  en: houseCatResultContentEn,
};

export function getHouseCatResultContent(locale: Locale): QuizResultContent {
  return HOUSE_CAT_RESULT_CONTENT[locale];
}
