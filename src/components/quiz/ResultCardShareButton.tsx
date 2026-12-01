"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { trackShareClick } from "@/lib/analytics/events";
import type { Locale } from "@/lib/locale";
import { resultCardMotto, resultCardPaths } from "@/lib/share/resultCard";
import { copyTextToClipboard } from "@/lib/share/useShare";

const COPY = {
  ja: {
    title: "結果カード", open: "結果をシェア", send: "画像をシェア", save: "画像を保存",
    copy: "結果リンクをコピー", copied: "リンクをコピーしました", close: "閉じる",
    failed: "「画像を保存」からカードを保存できます。",
  },
  en: {
    title: "Your result card", open: "Share My Result", send: "Share image", save: "Save image",
    copy: "Copy result link", copied: "Link copied", close: "Close",
    failed: "Use Save image to keep a copy of your card.",
  },
};

type Props = {
  locale: Locale;
  resultType: string;
  displayName: string;
  quizId: string;
  card: string;
  motto: string;
  className: string;
};

export function ResultCardShareButton({ locale, quizId, resultType, displayName, motto, card, className }: Props) {
  const labels = COPY[locale];
  const paths = resultCardPaths(locale, quizId, card);
  const filename = `papipu-${quizId}-${locale}-${card}.jpg`;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File>();
  const [feedback, setFeedback] = useState("");
  const [manualLink, setManualLink] = useState("");
  const analytics = { locale, quiz_id: quizId, result_type: resultType };

  useEffect(() => {
    if (!open || !navigator.canShare || !navigator.share) return;
    const controller = new AbortController();
    async function prepareImage() {
      try {
        const response = await fetch(paths.image, { signal: controller.signal });
        if (!response.ok) return;
        const blob = await response.blob();
        if (blob.type !== "image/jpeg") return;
        const image = new File([blob], filename, { type: blob.type });
        if (!controller.signal.aborted && navigator.canShare({ files: [image] })) setFile(image);
      } catch {
        // The card image, download and link also work without native file sharing.
      }
    }
    void prepareImage();
    return () => controller.abort();
  }, [open, paths.image, filename]);

  async function sendImage() {
    if (!file) return;
    try {
      await navigator.share({ files: [file] });
      trackShareClick({ ...analytics, share_type: "native" });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setFeedback(labels.failed);
    }
  }

  async function copyLink() {
    const url = new URL(paths.result, window.location.origin).href;
    if (await copyTextToClipboard(url)) {
      setFeedback(labels.copied);
      trackShareClick({ ...analytics, share_type: "copy" });
    } else {
      setManualLink(url);
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={() => {
        setFeedback("");
        setManualLink("");
        setOpen(true);
        dialog.current?.showModal();
      }}>{labels.open}</button>
      <dialog ref={dialog} aria-labelledby="result-card-title" onClose={() => setOpen(false)}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(92vw,36rem)] overflow-y-auto rounded-3xl bg-white p-5 text-slate-800 shadow-xl backdrop:bg-slate-900/55">
        {open && <>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 id="result-card-title" className="text-xl font-extrabold">{labels.title}</h2>
            <button type="button" aria-label={labels.close} onClick={() => dialog.current?.close()}
              className="grid size-11 place-items-center rounded-full bg-slate-100 text-2xl">×</button>
          </div>
          <Image unoptimized src={paths.image} alt={`${displayName} — ${resultCardMotto(locale, motto)}`} width={1200} height={630}
            className="mb-4 h-auto w-full rounded-xl" />
          <div className="flex flex-wrap justify-center gap-2">
            {file && <button type="button" onClick={sendImage} className="rounded-full bg-[#bf315d] px-5 py-3 font-bold text-white">{labels.send}</button>}
            <a href={paths.image} download={filename} className="rounded-full border border-pink-200 px-5 py-3 font-bold text-[#963954]">{labels.save}</a>
            <button type="button" onClick={copyLink} className="rounded-full border border-slate-200 px-5 py-3 font-bold">{labels.copy}</button>
          </div>
          <p role="status" className="mt-2 text-center text-sm">{feedback}</p>
          {manualLink && <input aria-label={labels.copy} readOnly value={manualLink}
            className="w-full rounded-lg border px-2 py-2" onFocus={(event) => event.currentTarget.select()} />}
        </>}
      </dialog>
    </>
  );
}
