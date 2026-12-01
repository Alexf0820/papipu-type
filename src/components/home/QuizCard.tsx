import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/lib/locale";

const CTA_CLASS =
  "inline-flex w-full items-center justify-center rounded-full bg-[#FF4785] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#e63d75] active:scale-[0.99] touch-manipulation after:absolute after:inset-0 after:rounded-2xl sm:w-auto sm:min-w-[200px] sm:px-8";

type QuizCardProps = {
  locale: Locale;
  quiz: { id: string; name: string; artwork: string };
  cta: string;
  featureLabel?: string;
};

export function QuizCard({ locale, quiz, cta, featureLabel }: QuizCardProps) {
  const action = (
    <Link
      href={`/${locale}/${quiz.id}`}
      aria-label={`${cta} (${quiz.name})`}
      className={CTA_CLASS}
    >
      {cta}<span aria-hidden="true" className="ml-1">→</span>
    </Link>
  );

  if (featureLabel) {
    return (
      <article className="relative grid grid-cols-[minmax(0,1fr)_32%] items-center gap-3 rounded-3xl border border-[#f4baca] bg-[#ffe6ef] px-4 py-5 sm:px-10 sm:py-7">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-[#9c3059] before:size-2 before:rotate-45 before:bg-[#FF4785]">
            {featureLabel}
          </p>
          <h2 className="mt-2 mb-3 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
            {quiz.name}{locale === "ja" ? "タイプ" : " Type"}
          </h2>
          {action}
        </div>
        <Image src={quiz.artwork} alt="" width={192} height={160} sizes="(min-width: 640px) 172px, 28vw"
          className="h-24 w-full object-contain mix-blend-multiply sm:h-36" />
      </article>
    );
  }

  return (
    <article className="relative flex h-full min-w-0 flex-col items-stretch justify-between gap-2 rounded-2xl border border-pink-100 bg-white px-2 py-3 sm:px-4 sm:py-4">
      <div className="flex min-h-12 items-center gap-1.5 sm:gap-3">
        <Image src={quiz.artwork} alt="" width={64} height={64} sizes="(min-width: 640px) 52px, 36px"
          className="size-9 shrink-0 object-contain mix-blend-multiply sm:size-13" />
        <h3 className="min-w-0 text-sm leading-snug font-bold text-slate-800 sm:text-base">{quiz.name}</h3>
      </div>
      {action}
    </article>
  );
}
