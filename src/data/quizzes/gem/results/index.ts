import type { Locale } from "@/lib/locale";
import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

import { gemResultContentEn } from "./en";
import { gemResultContentJa } from "./ja";

const GEM_RESULT_CONTENT: Record<Locale, QuizResultContent> = {
  ja: gemResultContentJa,
  en: gemResultContentEn,
};

export function getGemResultContent(locale: Locale): QuizResultContent {
  return GEM_RESULT_CONTENT[locale];
}
