import type { Locale } from "@/lib/locale";
import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

import { ramenResultContentEn } from "./en";
import { ramenResultContentJa } from "./ja";

const RAMEN_RESULT_CONTENT: Record<Locale, QuizResultContent> = {
  ja: ramenResultContentJa,
  en: ramenResultContentEn,
};

export function getRamenResultContent(locale: Locale): QuizResultContent {
  return RAMEN_RESULT_CONTENT[locale];
}
