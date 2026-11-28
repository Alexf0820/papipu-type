import type { ComponentType } from "react";

import type { CharacterBodyProps } from "@/components/character/types";

/** Keys used by result data — never a direct asset path. */
export type VisualKey =
  | "camp-gear-peg"
  | "camp-gear-tent"
  | "camp-gear-lantern"
  | "camp-gear-chair"
  | "camp-gear-firePit"
  | "camp-gear-sleepingBag"
  | "camp-gear-knife"
  | "camp-gear-hammer"
  | "spaghetti-carbonara"
  | "spaghetti-bolognese"
  | "spaghetti-aglio-e-olio"
  | "spaghetti-pesto"
  | "spaghetti-arrabbiata"
  | "spaghetti-seafood"
  | "spaghetti-mushroom"
  | "spaghetti-squid-ink"
  | "sushi-tuna" | "sushi-salmon" | "sushi-shrimp" | "sushi-egg"
  | "sushi-salmon-roe" | "sushi-eel" | "sushi-sushi-roll" | "sushi-squid"
  | "ice-cream-vanilla"
  | "ice-cream-chocolate"
  | "ice-cream-strawberry"
  | "ice-cream-matcha"
  | "ice-cream-cookies-cream"
  | "ice-cream-caramel"
  | "ice-cream-rainbow"
  | "ice-cream-sorbet"
  | "donut-glazed"
  | "donut-chocolate"
  | "donut-strawberry"
  | "donut-old-fashioned"
  | "donut-sprinkle"
  | "donut-cream-filled"
  | "donut-cinnamon"
  | "donut-mochi"
  | "pizza-margherita"
  | "pizza-pepperoni"
  | "pizza-quattro-formaggi"
  | "pizza-mushroom"
  | "pizza-seafood"
  | "pizza-hawaiian"
  | "pizza-veggie"
  | "pizza-marinara"
  | "stationery-ruler"
  | "stationery-scissors"
  | "stationery-notebook"
  | "stationery-sticky-note"
  | "stationery-binder-clip"
  | "stationery-pencil"
  | "stationery-eraser"
  | "stationery-highlighter";

export type VisualDefinition = {
  /** SVG body today; WebP or animated SVG can replace this later. */
  Body: ComponentType<CharacterBodyProps>;
};
