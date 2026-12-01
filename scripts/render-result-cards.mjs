// Generate public JPEGs at build time so scrapers and downloads use the same static file.
import { mkdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { createTypeScriptModuleLoader } from "./lib/ts-module-loader.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const fontfile = require.resolve("@expo-google-fonts/zen-maru-gothic/700Bold/ZenMaruGothic_700Bold.ttf");
const { load } = createTypeScriptModuleLoader(root);
const { CharacterFace } = load(join(root, "src/components/character/CharacterFace.tsx"));
const { UI_LABELS } = load(join(root, "src/lib/brand/labels.ts"));
const { getVisual } = load(join(root, "src/lib/visual/registry.ts"));
const { CARD_THEMES } = load(join(root, "src/lib/share/resultCard.ts"));
const { listResultCards } = load(join(root, "src/lib/share/resultCardCatalog.ts"));
const { getQuizLocales } = load(join(root, "src/lib/type-engine/registry.ts"));

function paper(tint) {
  return Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="${tint}"/>
    <rect x="18" y="18" width="1164" height="594" rx="30" fill="#FFFCF6"/>
    <rect x="45" y="45" width="490" height="540" rx="28" fill="white" stroke="${tint}" stroke-width="3"/>
    <path d="M588 120h550" stroke="${tint}" stroke-width="3"/>
    <rect x="588" y="320" width="550" height="169" rx="20" fill="${tint}"/>
  </svg>`);
}

async function textLayer(text, color, left, centerY, width, height, fontSize, minSingleLineSize = 28) {
  const safe = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const render = (size, wrapWidth) => sharp({ text: {
    text: `<span foreground="${color}">${safe}</span>`, rgba: true, fontfile,
    font: `Zen Maru Gothic Bold ${size}`, dpi: 72, width: wrapWidth, wrap: "word-char",
  } }).png().toBuffer({ resolveWithObject: true });
  const layer = ({ data, info }) => ({ input: data, left, top: Math.round(centerY - info.height / 2) });
  const single = await render(fontSize);
  const fittedSize = Math.min(fontSize, Math.floor(fontSize * width / single.info.width));
  if (fittedSize >= Math.min(minSingleLineSize, fontSize)) {
    const fitted = fittedSize === fontSize ? single : await render(fittedSize);
    if (fitted.info.width <= width && fitted.info.height <= height) return layer(fitted);
  }
  // Balance longer mottos over two lines, keeping a short final word off a line by itself.
  const balancedWidth = Math.min(width, Math.ceil(single.info.width * 0.56));
  for (let size = fontSize; size >= 16; size -= 2) {
    for (const wrapWidth of new Set([balancedWidth, width])) {
      const wrapped = await render(size, wrapWidth);
      if (wrapped.info.height <= height && wrapped.info.width <= width) return layer(wrapped);
    }
  }
  throw new Error(`Card text does not fit: ${text}`);
}

async function character(visual, face) {
  const size = 464;
  const { src, faceTransform } = visual;
  const layers = [];
  if (faceTransform) {
    const svg = createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 512 512" },
      createElement("g", { transform: faceTransform }, createElement(CharacterFace, { expression: face })));
    layers.push({ input: Buffer.from(renderToStaticMarkup(svg)) });
  }
  return sharp(join(root, "public", src)).resize(size, size, { fit: "contain", background: "#fff" })
    .flatten({ background: "#fff" }).composite(layers).png().toBuffer();
}

let count = 0;
for (const [quizId, { tint, ink }] of Object.entries(CARD_THEMES)) {
  const background = paper(tint);
  // Longer character names can span two lines at a legible size.
  const title = ["dog", "car", "gem"].includes(quizId) ? { y: 263, height: 101, minSize: 39 } : { y: 266, height: 81, minSize: 28 };
  const art = new Map();
  for (const locale of getQuizLocales(quizId)) {
    const cards = listResultCards(quizId, locale);
    const folder = join(root, "public/share", quizId, locale);
    await mkdir(folder, { recursive: true });
    const text = new Map();
    function cachedText(...args) {
      const key = JSON.stringify(args);
      if (!text.has(key)) text.set(key, textLayer(...args));
      return text.get(key);
    }
    for (const card of cards) {
      const key = `${card.visualKey}/${card.face}`;
      if (!art.has(key)) {
        const visual = getVisual(card.visualKey);
        if (!visual) throw new Error(`Missing artwork for ${key}`);
        art.set(key, await character(visual, card.face));
      }
      const label = locale === "ja" ? `わたしの${card.category}タイプ` : `MY ${card.category.toUpperCase()} TYPE`;
      // Give the Japanese gem name its own line after the personality phrase.
      const cardName = quizId === "gem" && locale === "ja"
        ? card.name.replace(/([ァ-ヺー]+)$/u, "\n$1")
        : card.name;
      const layers = await Promise.all([
        cachedText("PAPIPU", "#BD325E", 588, 82, 115, 38, 33),
        cachedText("TYPE", "#137F78", 710, 82, 98, 38, 33),
        cachedText(label, ink, 588, 186, 550, 48, 30),
        cachedText(cardName, "#2D2631", 586, title.y, 552, title.height, 64, title.minSize),
        cachedText(UI_LABELS[locale].mottoHeading, ink, 612, 352, 502, 36, 28),
        cachedText(card.motto, "#2D2631", 612, 425, 502, 100, 34),
        cachedText("papiputype.com", ink, 588, 541, 540, 36, 26),
      ]);
      await sharp(background).composite([{ input: art.get(key), left: 58, top: 84 }, ...layers])
        .jpeg({ quality: 86, chromaSubsampling: "4:4:4" }).toFile(join(folder, `${card.card}.jpg`));
      count++;
    }
  }
}
console.log(`Generated ${count} result cards.`);
