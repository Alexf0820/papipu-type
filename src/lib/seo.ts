import type { Metadata } from "next";

import { LOCALES, type Locale } from "@/lib/locale";

export const SITE_ORIGIN = "https://www.papiputype.com";

export function localizedAlternates(path: string, locales: readonly Locale[] = LOCALES) {
  return Object.fromEntries(locales.map((locale) => [locale, `${SITE_ORIGIN}/${locale}${path}`]));
}

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  locales: readonly Locale[] = LOCALES,
): Metadata {
  const languages = localizedAlternates(path, locales);
  const url = languages[locale];
  const image = `${SITE_ORIGIN}/images/type-mascot.png`;
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: "Papipu Type",
      title,
      description,
      url,
      locale: locale === "ja" ? "ja_JP" : "en_US",
      images: [{ url: image, width: 928, height: 1066, alt: "Papipu Type" }],
    },
    twitter: { card: "summary", title, description, images: [image] },
  };
}
