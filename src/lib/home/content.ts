import { CAMP_GEAR_QUIZ_ID } from "@/data/quizzes/camp-gear/definition";
import { SPAGHETTI_QUIZ_ID } from "@/data/quizzes/spaghetti/definition";
import { SUSHI_QUIZ_ID } from "@/data/quizzes/sushi/definition";
import { ICE_CREAM_QUIZ_ID } from "@/data/quizzes/ice-cream/definition";
import { DONUT_QUIZ_ID } from "@/data/quizzes/donut/definition";
import type { Locale } from "@/lib/locale";

/** Home page hero and CTA copy — separate from quiz in-flow labels. */
export const HOME_COPY: Record<
  Locale,
  {
    heroTitle: string;
    heroSubtitle: string;
    heroMainCta: string;
    takeQuiz: string;
    comingSoonLabel: string;
    comingSoonDescription: string;
  }
> = {
  ja: {
    heroTitle: "あなたは、何タイプ？",
    heroSubtitle:
      "いろんなモノにたとえて、\nあなたのタイプをゆるく診断します。",
    heroMainCta: "🍿 パピプってみる！",
    takeQuiz: "パピプる！ →",
    comingSoonLabel: "COMING SOON",
    comingSoonDescription: "次のパピプを準備中！",
  },
  en: {
    heroTitle: "What type are you?",
    heroSubtitle: "Discover your type\nthrough everyday things.",
    heroMainCta: "🍿 Let's Papipu!",
    takeQuiz: "Your Papipu →",
    comingSoonLabel: "COMING SOON",
    comingSoonDescription: "More Papipu types are on the way!",
  },
};

export const HOME_SHARE_COPY: Record<
  Locale,
  {
    title: string;
    text: string;
    label: string;
    accessibleLabel: string;
  }
> = {
  ja: {
    title: "Papipu Type",
    text: "Papipu Typeで遊んでみよう！\nキャンプ道具、スパゲッティ、お寿司、アイスクリーム…あなたはどのタイプ？",
    label: "Papipu Typeをシェア",
    accessibleLabel: "Papipu Typeのトップページをシェアする",
  },
  en: {
    title: "Papipu Type",
    text: "Try Papipu Type!\nCamp gear, spaghetti, sushi, ice cream… what type are you?",
    label: "Share Papipu Type",
    accessibleLabel: "Share the Papipu Type home page",
  },
};

export type HomeQuizGenreIcon = {
  /** Genre emoji shown on the home quiz card. */
  emoji: string;
  /** Accessible label for the genre icon. */
  label: Record<Locale, string>;
};

export type HomeQuizCardTitle = {
  line1: string;
  line2: string;
};

export type HomeQuizEntry = {
  id: string;
  icon: HomeQuizGenreIcon;
  /** Two-line card title — line1 sits beside the genre icon. */
  cardTitle: Record<Locale, HomeQuizCardTitle>;
  description: Record<Locale, string>;
  /** Optional accessible action label when a quiz needs a specific CTA name. */
  accessibleLabel?: Record<Locale, string>;
};

/** Quizzes listed on the home page — append new entries here later. */
export const HOME_QUIZZES: readonly HomeQuizEntry[] = [
  {
    id: CAMP_GEAR_QUIZ_ID,
    icon: {
      emoji: "⛺",
      label: {
        ja: "キャンプ",
        en: "Camping",
      },
    },
    cardTitle: {
      ja: {
        line1: "キャンプ道具",
        line2: "タイプ診断",
      },
      en: {
        line1: "Camping Gear",
        line2: "Type Quiz",
      },
    },
    description: {
      ja: "もしあなたがキャンプ道具だったら？",
      en: "If you were a piece of camping gear, what would you be?",
    },
  },
  {
    id: SPAGHETTI_QUIZ_ID,
    icon: { emoji: "🍝", label: { ja: "スパゲッティ", en: "Spaghetti" } },
    cardTitle: {
      ja: { line1: "スパゲッティ", line2: "タイプ診断" },
      en: { line1: "Spaghetti", line2: "Type" },
    },
    description: {
      ja: "もしあなたがスパゲッティだったら？",
      en: "What if you were spaghetti?",
    },
    accessibleLabel: {
      ja: "スパゲッティタイプ診断を始める",
      en: "Start the Spaghetti Type quiz",
    },
  },
  {
    id: SUSHI_QUIZ_ID,
    icon: { emoji: "🍣", label: { ja: "お寿司", en: "Sushi" } },
    cardTitle: { ja: { line1: "お寿司", line2: "タイプ診断" }, en: { line1: "Sushi", line2: "Type" } },
    description: { ja: "もしあなたがお寿司だったら？", en: "What if you were sushi?" },
    accessibleLabel: { ja: "お寿司タイプ診断を始める", en: "Start the Sushi Type quiz" },
  },
  {
    id: ICE_CREAM_QUIZ_ID,
    icon: { emoji: "🍨", label: { ja: "アイスクリーム", en: "Ice cream" } },
    cardTitle: { ja: { line1: "アイスクリーム", line2: "タイプ診断" }, en: { line1: "Ice Cream", line2: "Type" } },
    description: { ja: "もしあなたがアイスクリームだったら？", en: "What if you were ice cream?" },
    accessibleLabel: { ja: "アイスクリームタイプ診断を始める", en: "Start the Ice Cream Type quiz" },
  },
  {
    id: DONUT_QUIZ_ID,
    icon: { emoji: "🍩", label: { ja: "ドーナツ", en: "Donut" } },
    cardTitle: { ja: { line1: "ドーナツ", line2: "タイプ診断" }, en: { line1: "Donut", line2: "Type" } },
    description: { ja: "もしあなたがドーナツだったら？", en: "What if you were a donut?" },
    accessibleLabel: { ja: "ドーナツタイプ診断を始める", en: "Start the Donut Type quiz" },
  },
  {
    "id": "pizza",
    "icon": {
      "emoji": "🍕",
      "label": {
        "ja": "ピザ",
        "en": "Pizza"
      }
    },
    "cardTitle": {
      "ja": {
        "line1": "ピザ",
        "line2": "タイプ診断"
      },
      "en": {
        "line1": "Pizza",
        "line2": "Type"
      }
    },
    "description": {
      "ja": "もしあなたがピザだったら？",
      "en": "What if you were a pizza?"
    },
    "accessibleLabel": {
      "ja": "ピザタイプ診断を始める",
      "en": "Start the Pizza Type quiz"
    }
  },
  {
    id: "stationery",
    icon: { emoji: "✏️", label: { ja: "文房具", en: "Stationery" } },
    cardTitle: { ja: { line1: "文房具", line2: "タイプ診断" }, en: { line1: "Stationery", line2: "Type" } },
    description: { ja: "もしあなたが文房具だったら？", en: "Which piece of stationery would you be?" },
    accessibleLabel: { ja: "文房具タイプ診断を始める", en: "Start the Stationery Type quiz" },
  },
  {
    id: "house-cat",
    icon: { emoji: "🐈", label: { ja: "家猫", en: "House cat" } },
    cardTitle: { ja: { line1: "家猫", line2: "タイプ診断" }, en: { line1: "House Cat", line2: "Type" } },
    description: { ja: "もしもあなたが家猫だったら？", en: "Would you claim the keyboard or squeeze into the delivery box?" },
    accessibleLabel: { ja: "家猫タイプ診断を始める", en: "Start the House Cat Type quiz" },
  },
  {
    id: "dog",
    icon: { emoji: "🐶", label: { ja: "犬", en: "Dog" } },
    cardTitle: { ja: { line1: "犬", line2: "タイプ診断" }, en: { line1: "Dog", line2: "Type" } },
    description: { ja: "もしもあなたが犬だったら、何犬？", en: "Would you greet every guest with a slipper or stay tucked in your blanket?" },
    accessibleLabel: { ja: "犬タイプ診断を始める", en: "Start the Dog Type quiz" },
  },
  {
    id: "car",
    icon: { emoji: "🚗", label: { ja: "車", en: "Car" } },
    cardTitle: { ja: { line1: "車", line2: "タイプ診断" }, en: { line1: "Car", line2: "Type" } },
    description: {ja: "いちばんに動くスポーツカー？ それとも、どこでもお茶を沸かすキャンピングカー？", en: "First off the line, or first to put the kettle on? Find your four-wheeled alter ego."},
    accessibleLabel: { ja: "車タイプ診断を始める", en: "Start the Car Type quiz" },
  },
  {
    id: "gem",
    icon: { emoji: "💎", label: { ja: "宝石", en: "Gem" } },
    cardTitle: { ja: { line1: "宝石", line2: "タイプ診断" }, en: { line1: "Gem", line2: "Type" } },
    description: {
      ja: "窓際だけは譲れないダイヤモンド？ それとも、見方を変えるのが得意なオパール？",
      en: "A diamond with one firm rule, or an opal with a fresh angle on everything?",
    },
    accessibleLabel: { ja: "宝石タイプ診断を始める", en: "Start the Gem Type quiz" },
  },
];

/** Primary quiz linked from the hero main CTA. */
export const HOME_PRIMARY_QUIZ_ID = HOME_QUIZZES[0]?.id ?? CAMP_GEAR_QUIZ_ID;

/** Placeholder cards shown on the home quiz grid before launch. */
export const HOME_COMING_SOON_CARD_COUNT = 7;
