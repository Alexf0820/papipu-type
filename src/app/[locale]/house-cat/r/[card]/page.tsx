import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/SiteHeader";
import { HOUSE_CAT_RESULT_TYPE_IDS } from "@/data/quizzes/house-cat/definition";
import { getHouseCatResultContent } from "@/data/quizzes/house-cat/results";
import { isValidLocale, LOCALES } from "@/lib/locale";
import { SITE_ORIGIN } from "@/lib/seo";
import { houseCatCardPaths } from "@/lib/share/houseCatCard";

type Props = PageProps<"/[locale]/house-cat/r/[card]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => HOUSE_CAT_RESULT_TYPE_IDS.flatMap((cat) =>
    [1, 2, 3].map((n) => ({ locale, card: `${cat}-${n}` })),
  ));
}

async function getCard(params: Props["params"]) {
  const { locale, card } = await params;
  const match = /^([a-z]+)-([1-3])$/.exec(card);
  if (!isValidLocale(locale) || !match) notFound();
  const cat = HOUSE_CAT_RESULT_TYPE_IDS.find((id) => id === match[1]);
  if (!cat) notFound();
  const result = getHouseCatResultContent(locale)[cat];
  const motto = result.mottos[Number(match[2]) - 1];
  return { locale, card, name: result.displayName, motto, ...houseCatCardPaths(locale, card) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = await getCard(params);
  const origin = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}` : SITE_ORIGIN;
  const title = `${card.name} | Papipu Type`;
  const image = { url: origin + card.image, width: 1200, height: 630, alt: `${card.name} — ${card.motto}` };
  return {
    title,
    description: card.motto,
    robots: { index: false, follow: true },
    openGraph: { title, description: card.motto, url: origin + card.result, images: [image] },
    twitter: { card: "summary_large_image", title, description: card.motto, images: [image] },
  };
}

export default async function SharedHouseCat({ params }: Props) {
  const { locale, card, image, name, motto } = await getCard(params);
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-6">
      <SiteHeader locale={locale} path={`/house-cat/r/${card}`} />
      <main className="space-y-6 text-center">
        <h1 className="text-2xl font-extrabold text-slate-800">{name}</h1>
        <Image src={image} width={1200} height={630} alt={`${name} — ${motto}`}
          unoptimized className="h-auto w-full rounded-2xl" />
        <Link href={`/${locale}/house-cat`} className="inline-block rounded-full bg-[#FF4785] px-8 py-4 font-bold text-white">
          {locale === "ja" ? "自分の家猫タイプも診断する" : "Find my house cat type"}
        </Link>
      </main>
    </div>
  );
}
