import type { Locale } from "@/lib/locale";
import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

import { dogResultContentEn } from "./en";
import { dogResultContentJa } from "./ja";

const DOG_RESULT_CONTENT: Record<Locale, QuizResultContent> = {
  ja: dogResultContentJa,
  en: dogResultContentEn,
};

export function getDogResultContent(locale: Locale): QuizResultContent {
  return DOG_RESULT_CONTENT[locale];
}
