import { FACE_EXPRESSIONS } from "@/components/character/types";
import { HOME_QUIZZES } from "@/lib/home/content";
import type { Locale } from "@/lib/locale";
import { getQuizResultContent } from "@/lib/type-engine/registry";
import { hasIllustratedExpression, resultCardPaths, resultCardSlug, supportsResultCards } from "./resultCard";

export function listResultCards(quizId: string, locale: Locale) {
  if (!supportsResultCards(quizId)) return [];
  const category = HOME_QUIZZES.find((quiz) => quiz.id === quizId)?.cardTitle[locale].line1;
  const entries = getQuizResultContent(quizId, locale);
  if (!category || !entries) return [];

  const faces = hasIllustratedExpression(quizId) ? (["smile"] as const) : FACE_EXPRESSIONS;
  return Object.entries(entries).flatMap(([typeId, result]) =>
    result.mottos.flatMap((motto, index) => faces.map((face) => {
      const card = resultCardSlug(quizId, typeId, index, face);
      return {
        locale, quizId, card, category, face, name: result.displayName, motto,
        visualKey: result.visualKey, ...resultCardPaths(locale, quizId, card),
      };
    })),
  );
}
