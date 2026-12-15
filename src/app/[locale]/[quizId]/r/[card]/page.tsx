import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { DogShareInvitation } from "@/components/quiz/DogShareInvitation";
import { SiteHeader } from "@/components/SiteHeader";
import { PAPIPU_ACTION } from "@/lib/brand/labels";
import { isValidLocale } from "@/lib/locale";
import { SITE_ORIGIN } from "@/lib/seo";
import { resultCardMotto } from "@/lib/share/resultCard";
import { listResultCards } from "@/lib/share/resultCardCatalog";
import { getQuizIds, getQuizLocales } from "@/lib/type-engine/registry";

type Props = PageProps<"/[locale]/[quizId]/r/[card]">;

// Pre-render known cards and let getCard handle retired dog links at request time.
export function generateStaticParams() {
  return getQuizIds().flatMap((quizId) => getQuizLocales(quizId).flatMap((locale) =>
    listResultCards(quizId, locale).map(({ card }) => ({ locale, quizId, card })),
  ));
}

async function getCard(params: Props["params"]) {
  const { locale, quizId, card } = await params;
  if (!isValidLocale(locale)) notFound();
  const entry = listResultCards(quizId, locale).find((entry) => entry.card === card);
  if (!entry && quizId === "dog") redirect(`/${locale}/dog`);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = await getCard(params);
  const origin = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}` : SITE_ORIGIN;
  const title = `${card.name} | Papipu Type`;
  const description = resultCardMotto(card.locale, card.motto);
  const image = { url: origin + card.image, width: 1200, height: 630, alt: `${card.name} — ${description}` };
  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: { title, description, url: origin + card.result, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function SharedResult({ params }: Props) {
  const { locale, quizId, typeId, card, category, image, name, motto } = await getCard(params);
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-6">
      <SiteHeader locale={locale} path={`/${quizId}/r/${card}`} />
      <main className="space-y-6 text-center">
        <div>
          {quizId === "dog" && (
            <p className="mb-1 text-sm font-bold text-[#AD355D]">
              {locale === "ja" ? "友だちの犬タイプ" : "Your friend’s dog type"}
            </p>
          )}
          <h1 className="text-2xl font-extrabold text-slate-800">{name}</h1>
        </div>
        <Image src={image} width={1200} height={630} alt={`${name} — ${resultCardMotto(locale, motto)}`}
          unoptimized className="h-auto w-full rounded-2xl" />
        {quizId === "dog" ? (
          <DogShareInvitation locale={locale} typeId={typeId} image={image} card={card} />
        ) : (
          <Link href={`/${locale}/${quizId}`} className="inline-block rounded-full bg-[#FF4785] px-8 py-4 font-bold text-white">
            {locale === "ja" ? `${category}で${PAPIPU_ACTION.ja}！` : `${PAPIPU_ACTION.en} with ${category}`}
          </Link>
        )}
      </main>
    </div>
  );
}
