import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/AdSlot";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePageDecorations } from "@/components/home/HomePageDecorations";
import { HomeShareAction } from "@/components/home/HomeShareAction";
import { QuizListing } from "@/components/home/QuizListing";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isValidLocale } from "@/lib/locale";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return locale === "ja"
    ? pageMetadata(locale, "", "パピプタイプ｜身近なモノでパヒプる", "キャンプ道具、お寿司、ピザ。8つの質問に答えると、身近なモノにたとえたあなたのタイプが見つかります。")
    : pageMetadata(locale, "", "Papipu Type | Find your type", "Are you a lantern, a scoop of ice cream, or a slice of pizza? Pick a theme and answer eight questions to find your everyday alter ego.");
}

export default async function LocaleHomePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <div className="min-h-svh bg-gradient-to-b from-[#fff8f0] via-pink-50/35 to-white">
      <div className="relative mx-auto flex w-full max-w-5xl flex-col px-5 py-6 sm:px-8 sm:py-8">
        <HomePageDecorations />
        <SiteHeader locale={locale} path="" />
        <main className="relative z-10 space-y-8 sm:space-y-10">
          <HomeHero locale={locale} />
          <QuizListing locale={locale} />
          <div className="flex justify-center">
            <HomeShareAction locale={locale} />
          </div>
          <div className="mt-2 sm:mt-4">
            <AdSlot placement="home" locale={locale} />
          </div>
        </main>
        <SiteFooter locale={locale} />
      </div>
    </div>
  );
}
