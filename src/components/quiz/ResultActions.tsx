"use client";

import { SupportLink } from "@/components/SupportLink";
import { ResultCardShareButton } from "./ResultCardShareButton";
import type { FaceExpression } from "@/components/character/types";
import { resultCardSlug, supportsResultCards } from "@/lib/share/resultCard";
import { trackRetryClick, trackShareClick } from "@/lib/analytics/events";
import { UI_LABELS } from "@/lib/brand/labels";
import type { Locale } from "@/lib/locale";
import {
  buildCampGearResultShareText,
  buildQuizStartPath,
} from "@/lib/share/buildResultShareText";
import { useShare } from "@/lib/share/useShare";

type ResultActionsProps = {
  locale: Locale;
  displayName: string;
  quizTitle: string;
  quizId: string;
  resultType: string;
  mottoIndex: number;
  motto: string;
  face: FaceExpression;
  onRetry: () => void;
};

const SHARE_BUTTON_CLASS =
  "w-full rounded-full bg-[#FF4785] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#e63d75] active:scale-[0.99] touch-manipulation sm:w-auto sm:min-w-[220px] sm:px-8";
const RETRY_BUTTON_CLASS =
  "w-full rounded-full border border-pink-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-pink-50 active:scale-[0.99] touch-manipulation sm:w-auto sm:min-w-[220px] sm:px-8";

export function ResultActions({
  locale,
  displayName,
  quizTitle,
  quizId,
  resultType,
  mottoIndex,
  motto,
  face,
  onRetry,
}: ResultActionsProps) {
  const labels = UI_LABELS[locale];
  const { share, copied, copiedLabel } = useShare(locale);

  async function handleShare() {
    const url = buildQuizStartPath(locale, quizId);
    const text = buildCampGearResultShareText(locale, displayName);
    const method = await share({ title: quizTitle, text, url });

    if (method === "native") {
      trackShareClick({
        locale,
        quiz_id: quizId,
        result_type: resultType,
        share_type: "native",
      });
      return;
    }

    if (method === "clipboard") {
      trackShareClick({
        locale,
        quiz_id: quizId,
        result_type: resultType,
        share_type: "copy",
      });
    }
  }

  function handleRetry() {
    trackRetryClick({ locale, quiz_id: quizId, result_type: resultType });
    onRetry();
  }

  return (
    <section className="flex flex-col gap-3 sm:grid sm:grid-cols-[repeat(2,minmax(220px,auto))] sm:justify-center sm:gap-4">
      {supportsResultCards(quizId) ? (
        <ResultCardShareButton locale={locale} quizId={quizId} resultType={resultType}
          displayName={displayName} motto={motto} card={resultCardSlug(quizId, resultType, mottoIndex, face)}
          className={SHARE_BUTTON_CLASS} />
      ) : (
        <button type="button" onClick={handleShare} className={SHARE_BUTTON_CLASS}>
          {copied ? copiedLabel : labels.shareResult}
        </button>
      )}
      <button type="button" onClick={handleRetry} className={RETRY_BUTTON_CLASS}>
        {labels.tryAgain}
      </button>
      <SupportLink
        locale={locale}
        className="w-full rounded-full border border-amber-200 bg-[#FFF3CD] px-6 py-3.5 text-center text-base font-semibold text-amber-950 shadow-sm transition hover:bg-amber-100 active:scale-[0.99] touch-manipulation sm:col-span-2 sm:w-auto sm:min-w-[220px] sm:justify-self-center sm:px-8"
      >
        {locale === "ja" ? "応援する" : "Support us"}
      </SupportLink>
    </section>
  );
}
