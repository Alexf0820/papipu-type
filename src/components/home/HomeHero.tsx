import Link from "next/link";

import { HomeHeroVisual } from "@/components/home/HomeHeroVisual";
import { HOME_COPY, HOME_PRIMARY_QUIZ_ID } from "@/lib/home/content";
import type { Locale } from "@/lib/locale";

type HomeHeroProps = {
  locale: Locale;
};

const MAIN_CTA_CLASS =
  "inline-flex w-full items-center justify-center rounded-full bg-[#FF4785] px-8 py-4 text-base font-bold text-white shadow-lg shadow-pink-300/40 transition hover:bg-[#e63d75] hover:shadow-xl active:scale-[0.99] touch-manipulation sm:w-auto";

export function HomeHero({ locale }: HomeHeroProps) {
  const copy = HOME_COPY[locale];

  return (
    <section className="grid grid-cols-[minmax(0,1fr)_32%] items-center gap-x-2 gap-y-4 sm:gap-x-8 sm:pr-8">
      <div>
        <h1 className="text-[clamp(1.9rem,7vw,4rem)] font-extrabold leading-[1.09] tracking-tight text-slate-800">
          {copy.heroTitle[0]}<br />
          <span className="text-teal-600">{copy.heroTitle[1]}</span>
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
          {copy.heroSubtitle}
        </p>
      </div>
      <div className="relative isolate justify-self-center before:absolute before:inset-x-0 before:top-[18%] before:bottom-[2%] before:-z-10 before:-rotate-12 before:rounded-[46%_54%_43%_57%] before:bg-[#ffe6bd] sm:row-span-2 sm:col-start-2">
        <HomeHeroVisual />
      </div>
      <div className="col-span-2 sm:col-span-1 sm:col-start-1">
        <Link href={`/${locale}/${HOME_PRIMARY_QUIZ_ID}`} className={MAIN_CTA_CLASS}>
          {copy.heroMainCta}
        </Link>
      </div>
    </section>
  );
}
