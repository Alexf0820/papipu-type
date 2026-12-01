import {
  illustratedBody,
  stationeryBody,
  PizzaMargheritaBody, PizzaPepperoniBody, PizzaQuattroFormaggiBody, PizzaMushroomBody, PizzaSeafoodBody, PizzaHawaiianBody, PizzaVeggieBody, PizzaMarinaraBody,
  ChairBody,
  FirePitBody,
  HammerBody,
  KnifeBody,
  LanternBody,
  PegBody,
  SleepingBagBody,
  TentBody,
  SpaghettiAglioOlioBody,
  SpaghettiArrabbiataBody,
  SpaghettiBologneseBody,
  SpaghettiCarbonaraBody,
  SpaghettiMushroomBody,
  SpaghettiPestoBody,
  SpaghettiSeafoodBody,
  SpaghettiSquidInkBody,
  SushiEelBody, SushiEggBody, SushiSalmonBody, SushiSalmonRoeBody, SushiShrimpBody, SushiSquidBody, SushiSushiRollBody, SushiTunaBody,
  IceCreamCaramelBody, IceCreamChocolateBody, IceCreamCookiesCreamBody, IceCreamMatchaBody, IceCreamRainbowBody, IceCreamSorbetBody, IceCreamStrawberryBody, IceCreamVanillaBody,
  DonutChocolateBody, DonutCinnamonBody, DonutCreamFilledBody, DonutGlazedBody, DonutMochiBody, DonutOldFashionedBody, DonutSprinkleBody, DonutStrawberryBody,
} from "@/components/character/bodies";

import type { VisualDefinition, VisualKey } from "./types";

/**
 * Visual registry. Result data references visualKey; this map resolves it to
 * a renderable body component. Swap entries here to change visuals without
 * touching quiz logic or result copy.
 */
const VISUALS: Record<VisualKey, VisualDefinition> = {
  "camp-gear-peg": { Body: PegBody },
  "camp-gear-tent": { Body: TentBody },
  "camp-gear-lantern": { Body: LanternBody },
  "camp-gear-chair": { Body: ChairBody },
  "camp-gear-firePit": { Body: FirePitBody },
  "camp-gear-sleepingBag": { Body: SleepingBagBody },
  "camp-gear-knife": { Body: KnifeBody },
  "camp-gear-hammer": { Body: HammerBody },
  "spaghetti-carbonara": { Body: SpaghettiCarbonaraBody },
  "spaghetti-bolognese": { Body: SpaghettiBologneseBody },
  "spaghetti-aglio-e-olio": { Body: SpaghettiAglioOlioBody },
  "spaghetti-pesto": { Body: SpaghettiPestoBody },
  "spaghetti-arrabbiata": { Body: SpaghettiArrabbiataBody },
  "spaghetti-seafood": { Body: SpaghettiSeafoodBody },
  "spaghetti-mushroom": { Body: SpaghettiMushroomBody },
  "spaghetti-squid-ink": { Body: SpaghettiSquidInkBody },
  "sushi-tuna": { Body: SushiTunaBody }, "sushi-salmon": { Body: SushiSalmonBody }, "sushi-shrimp": { Body: SushiShrimpBody }, "sushi-egg": { Body: SushiEggBody },
  "sushi-salmon-roe": { Body: SushiSalmonRoeBody }, "sushi-eel": { Body: SushiEelBody }, "sushi-sushi-roll": { Body: SushiSushiRollBody }, "sushi-squid": { Body: SushiSquidBody },
  "ice-cream-vanilla": { Body: IceCreamVanillaBody },
  "ice-cream-chocolate": { Body: IceCreamChocolateBody },
  "ice-cream-strawberry": { Body: IceCreamStrawberryBody },
  "ice-cream-matcha": { Body: IceCreamMatchaBody },
  "ice-cream-cookies-cream": { Body: IceCreamCookiesCreamBody },
  "ice-cream-caramel": { Body: IceCreamCaramelBody },
  "ice-cream-rainbow": { Body: IceCreamRainbowBody },
  "ice-cream-sorbet": { Body: IceCreamSorbetBody },
  "donut-glazed": { Body: DonutGlazedBody },
  "donut-chocolate": { Body: DonutChocolateBody },
  "donut-strawberry": { Body: DonutStrawberryBody },
  "donut-old-fashioned": { Body: DonutOldFashionedBody },
  "donut-sprinkle": { Body: DonutSprinkleBody },
  "donut-cream-filled": { Body: DonutCreamFilledBody },
  "donut-cinnamon": { Body: DonutCinnamonBody },
  "donut-mochi": { Body: DonutMochiBody },
  "pizza-margherita": { Body: PizzaMargheritaBody },
  "pizza-pepperoni": { Body: PizzaPepperoniBody },
  "pizza-quattro-formaggi": { Body: PizzaQuattroFormaggiBody },
  "pizza-mushroom": { Body: PizzaMushroomBody },
  "pizza-seafood": { Body: PizzaSeafoodBody },
  "pizza-hawaiian": { Body: PizzaHawaiianBody },
  "pizza-veggie": { Body: PizzaVeggieBody },
  "pizza-marinara": { Body: PizzaMarinaraBody },
  "stationery-ruler": { Body: stationeryBody("/characters/stationery-ruler.png", "translate(254 259) scale(0.78)") },
  "stationery-scissors": { Body: stationeryBody("/characters/stationery-scissors.png", "translate(255 262) scale(0.68)") },
  "stationery-notebook": { Body: stationeryBody("/characters/stationery-notebook.png", "translate(263 251) scale(0.95)") },
  "stationery-sticky-note": { Body: stationeryBody("/characters/stationery-sticky-note.png", "translate(252 252) scale(0.95)") },
  "stationery-binder-clip": { Body: stationeryBody("/characters/stationery-binder-clip.png", "translate(251 349) scale(0.9)") },
  "stationery-pencil": { Body: stationeryBody("/characters/stationery-pencil.png", "translate(255 246) scale(0.78)") },
  "stationery-eraser": { Body: stationeryBody("/characters/stationery-eraser.png", "translate(318 253) scale(0.89)") },
  "stationery-highlighter": { Body: stationeryBody("/characters/stationery-highlighter.png", "translate(255 249) scale(0.85)") },
  "house-cat-keyboard": { Body: illustratedBody("/characters/house-cat/keyboard.webp") },
  "house-cat-greeter": { Body: illustratedBody("/characters/house-cat/greeter.webp") },
  "house-cat-box": { Body: illustratedBody("/characters/house-cat/box.webp") },
  "house-cat-lookout": { Body: illustratedBody("/characters/house-cat/lookout.webp") },
  "house-cat-sunbeam": { Body: illustratedBody("/characters/house-cat/sunbeam.webp") },
  "house-cat-sprinter": { Body: illustratedBody("/characters/house-cat/sprinter.webp") },
  "house-cat-kneader": { Body: illustratedBody("/characters/house-cat/kneader.webp") },
  "house-cat-courier": { Body: illustratedBody("/characters/house-cat/courier.webp") },
};

export function getVisual(key: string): VisualDefinition | undefined {
  return VISUALS[key as VisualKey];
}

export function isVisualKey(key: string): key is VisualKey {
  return key in VISUALS;
}
