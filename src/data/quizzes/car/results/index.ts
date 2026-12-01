import type { Locale } from "@/lib/locale";
import type { QuizResultContent } from "@/lib/type-engine/resolveResult";

import { carResultContentEn } from "./en";
import { carResultContentJa } from "./ja";

const CAR_RESULT_CONTENT: Record<Locale, QuizResultContent> = {
  ja: carResultContentJa,
  en: carResultContentEn,
};

export function getCarResultContent(locale: Locale): QuizResultContent {
  return CAR_RESULT_CONTENT[locale];
}
