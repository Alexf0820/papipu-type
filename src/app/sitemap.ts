import type { MetadataRoute } from "next";
import { STATIC_PAGE_IDS } from "@/lib/legal/staticPages";
import { LOCALES, type Locale } from "@/lib/locale";
import { localizedAlternates } from "@/lib/seo";
import { getQuizIds, getQuizLocales } from "@/lib/type-engine/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  function entries(path: string, locales: readonly Locale[]) {
    const languages = localizedAlternates(path, locales);
    return locales.map((locale) => ({ url: languages[locale], alternates: { languages } }));
  }
  return [
    ...entries("", LOCALES),
    ...getQuizIds().flatMap((id) => entries(`/${id}`, getQuizLocales(id))),
    ...STATIC_PAGE_IDS.flatMap((id) => entries(`/${id}`, LOCALES)),
  ];
}
