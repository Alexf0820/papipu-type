import type { Locale } from "@/lib/locale";

export function houseCatCardPaths(locale: Locale, card: string) {
  return {
    result: `/${locale}/house-cat/r/${card}`,
    image: `/share/house-cat/${locale}/${card}.jpg`,
  };
}
