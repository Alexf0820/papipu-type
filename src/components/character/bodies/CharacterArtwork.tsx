"use client";

import Image from "next/image";
import { useState } from "react";

import type { CharacterBodyProps } from "../types";

type ArtworkProps = CharacterBodyProps & { src: string; faceTransform: string };

export function CharacterArtwork({ src, face, faceTransform }: ArtworkProps) {
  const [loadedSrc, setLoadedSrc] = useState<string>();

  return (
    <div
      aria-hidden="true"
      className="relative aspect-square w-full"
      style={{ visibility: loadedSrc === src ? "visible" : "hidden" }}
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
          if (currentTarget.naturalWidth > 0) setLoadedSrc(src);
        }}
      />
      <svg viewBox="0 0 512 512" className="absolute inset-0 h-full w-full">
        <g transform={faceTransform}>{face}</g>
      </svg>
    </div>
  );
}
