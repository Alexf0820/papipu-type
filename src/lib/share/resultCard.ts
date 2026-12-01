import type { FaceExpression } from "@/components/character/types";
import { UI_LABELS } from "@/lib/brand/labels";
import type { Locale } from "@/lib/locale";

export const CARD_THEMES = {
  ramen: { tint: "#F8D9B9", ink: "#844B2E" },
  gem: { tint: "#E9DFF4", ink: "#634380" },
  car: { tint: "#CEE9E6", ink: "#31646A" },
  dog: { tint: "#F5E1BA", ink: "#79542E" },
  "camp-gear": { tint: "#D6E8D3", ink: "#426342" },
  spaghetti: { tint: "#FFE4B6", ink: "#8D582D" },
  sushi: { tint: "#FADCD4", ink: "#984E47" },
  "ice-cream": { tint: "#D5ECEC", ink: "#316D78" },
  donut: { tint: "#F5DAE5", ink: "#904569" },
  pizza: { tint: "#FFE0C6", ink: "#915033" },
  stationery: { tint: "#DEE4F8", ink: "#505E91" },
};

export function supportsResultCards(quizId: string) {
  return quizId === "house-cat" || Object.hasOwn(CARD_THEMES, quizId);
}

export function hasIllustratedExpression(quizId: string) {
  return quizId === "house-cat" || quizId === "dog";
}

export function resultCardSlug(quizId: string, typeId: string, mottoIndex: number, face: FaceExpression) {
  const base = `${typeId}-${mottoIndex + 1}`;
  return hasIllustratedExpression(quizId) ? base : `${base}-${face}`;
}

export function resultCardMotto(locale: Locale, motto: string) {
  return UI_LABELS[locale].mottoHeading + (locale === "ja" ? "：" : ": ") + motto;
}

export function resultCardPaths(locale: Locale, quizId: string, card: string) {
  const imageVersion = ["house-cat", "dog", "car", "gem"].includes(quizId) ? 3 : 2;
  return {
    result: `/${locale}/${quizId}/r/${card}`,
    image: `/share/${quizId}/${locale}/${card}.jpg?v=${imageVersion}`,
  };
}
