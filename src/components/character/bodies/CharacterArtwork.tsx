"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";

import { UI_LABELS } from "@/lib/brand/labels";

import type { CharacterBodyProps } from "../types";

type ArtworkProps = { src: string } & (
  | (CharacterBodyProps & { faceTransform: string })
  | { face?: never; faceTransform?: never }
);
type ImageOutcome = { src: string; status: "ready" | "error" };

export function CharacterArtwork({ src, face, faceTransform }: ArtworkProps) {
  const params = useParams<{ locale: string }>();
  const labels = UI_LABELS[params?.locale === "en" ? "en" : "ja"];
  const [outcome, setOutcome] = useState<ImageOutcome>();
  const status = outcome?.src === src ? outcome.status : "loading";

  return (
    <div aria-hidden="true" className="relative aspect-square w-full">
      {status !== "ready" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-1 text-center text-xs font-semibold leading-tight text-[#983959]">
          {status === "loading" && (
            <svg
              viewBox="0 0 40 40"
              className="size-9 text-[#ec5789] motion-safe:animate-[spin_1.6s_linear_infinite]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 20c0-2 3-3 4-1s-1 5-4 5c-4 0-7-4-6-8s6-7 11-5c6 2 9 9 6 15s-10 9-17 6C5 28 3 17 9 10" />
            </svg>
          )}
          <span>{status === "loading" ? labels.artworkLoading : labels.artworkUnavailable}</span>
        </div>
      )}
      <div
        className="absolute inset-0"
        style={{ visibility: status === "ready" ? "visible" : "hidden" }}
      >
        <Image
          key={src}
          src={src}
          alt=""
          fill
          unoptimized
          loading="eager"
          className="object-contain"
          onLoad={({ currentTarget }) => {
            if (currentTarget.naturalWidth > 0) setOutcome({ src, status: "ready" });
          }}
          onError={() => setOutcome({ src, status: "error" })}
        />
        {face && (
          <svg viewBox="0 0 512 512" className="absolute inset-0 h-full w-full">
            <g transform={faceTransform}>{face}</g>
          </svg>
        )}
      </div>
    </div>
  );
}
