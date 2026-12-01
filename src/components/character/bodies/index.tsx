import type { VisualDefinition } from "@/lib/visual/types";
import type { CharacterBodyProps } from "../types";
import { CharacterArtwork } from "./CharacterArtwork";

export function characterArtwork(src: string, faceTransform?: string): VisualDefinition {
  function Body({ face }: CharacterBodyProps) {
    if (!faceTransform) return <CharacterArtwork src={src} />;
    return <CharacterArtwork src={src} face={face} faceTransform={faceTransform} />;
  }

  return { src, faceTransform, Body };
}
