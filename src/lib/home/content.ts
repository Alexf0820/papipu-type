import { CAMP_GEAR_QUIZ_ID } from "@/data/quizzes/camp-gear/definition";
import { SPAGHETTI_QUIZ_ID } from "@/data/quizzes/spaghetti/definition";
import { SUSHI_QUIZ_ID } from "@/data/quizzes/sushi/definition";
import { ICE_CREAM_QUIZ_ID } from "@/data/quizzes/ice-cream/definition";
import { DONUT_QUIZ_ID } from "@/data/quizzes/donut/definition";
import { PAPIPU_ACTION } from "@/lib/brand/labels";
import type { Locale } from "@/lib/locale";

export const HOME_COPY = {
  ja: {
    heroTitle: ["あなたは、", "何タイプ？"],
    heroSubtitle: "8つの質問で、自分を身近なモノにたとえてみよう。",
    heroMainCta: `🍿 ${PAPIPU_ACTION.ja}！`,
    takeQuiz: `${PAPIPU_ACTION.ja}！`,
    featured: "新着テーマ",
    explore: "テーマをえらぶ",
    all: "すべて",
    genres: { food: "食べもの", sweets: "スイーツ", animals: "どうぶつ", objects: "モノ・道具" },
  },
  en: {
    heroTitle: ["What type", "are you?"],
    heroSubtitle: "Eight questions to find your type in everyday things.",
    heroMainCta: `🍿 Let's ${PAPIPU_ACTION.en}!`,
    takeQuiz: `Let's ${PAPIPU_ACTION.en}!`,
    featured: "Newest theme",
    explore: "Explore themes",
    all: "All",
    genres: { food: "Food", sweets: "Sweets", animals: "Animals", objects: "Objects" },
  },
} as const;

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

export type HomeGenre = keyof typeof HOME_COPY.ja.genres;

export type HomeQuizEntry = {
  id: string;
  genre: HomeGenre;
  artwork: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
};

/** Append releases in order. The latest available in each locale is featured. */
export const HOME_QUIZZES: readonly HomeQuizEntry[] = [
  {
    id: CAMP_GEAR_QUIZ_ID, genre: "objects", artwork: "/characters/tent-body.jpg",
    name: { ja: "キャンプ道具", en: "Camping Gear" },
    description: { ja: "もしあなたがキャンプ道具だったら？", en: "If you were a piece of camping gear, what would you be?" },
  },
  {
    id: SPAGHETTI_QUIZ_ID, genre: "food", artwork: "/characters/spaghetti-bolognese.png",
    name: { ja: "スパゲッティ", en: "Spaghetti" },
    description: { ja: "もしあなたがスパゲッティだったら？", en: "What if you were spaghetti?" },
  },
  {
    id: SUSHI_QUIZ_ID, genre: "food", artwork: "/characters/sushi-salmon.png",
    name: { ja: "お寿司", en: "Sushi" },
    description: { ja: "もしあなたがお寿司だったら？", en: "What if you were sushi?" },
  },
  {
    id: ICE_CREAM_QUIZ_ID, genre: "sweets", artwork: "/characters/ice-cream-strawberry.png",
    name: { ja: "アイスクリーム", en: "Ice Cream" },
    description: { ja: "もしあなたがアイスクリームだったら？", en: "What if you were ice cream?" },
  },
  {
    id: DONUT_QUIZ_ID, genre: "sweets", artwork: "/characters/donut-strawberry.png",
    name: { ja: "ドーナツ", en: "Donut" },
    description: { ja: "もしあなたがドーナツだったら？", en: "What if you were a donut?" },
  },
  {
    id: "pizza", genre: "food", artwork: "/characters/pizza-margherita.png",
    name: { ja: "ピザ", en: "Pizza" },
    description: { ja: "もしあなたがピザだったら？", en: "What if you were a pizza?" },
  },
  {
    id: "stationery", genre: "objects", artwork: "/characters/stationery-pencil.png",
    name: { ja: "文房具", en: "Stationery" },
    description: { ja: "もしあなたが文房具だったら？", en: "Which piece of stationery would you be?" },
  },
  {
    id: "house-cat", genre: "animals", artwork: "/characters/house-cat/box.webp",
    name: { ja: "家猫", en: "House Cat" },
    description: { ja: "もしもあなたが家猫だったら？", en: "If you were a house cat, what would your coat look like?" },
  },
  {
    id: "dog", genre: "animals", artwork: "/characters/dog/shiba.webp",
    name: { ja: "犬", en: "Dog" },
    description: { ja: "もしもあなたが犬だったら、何犬？", en: "If you were a dog, which breed would you be?" },
  },
  {
    id: "car", genre: "objects", artwork: "/characters/car/sports.webp",
    name: { ja: "車", en: "Car" },
    description: { ja: "もしもあなたが車だったら、どの車種？", en: "If you were a car, what kind would you be?" },
  },
  {
    id: "gem", genre: "objects", artwork: "/characters/gem/diamond.webp",
    name: { ja: "宝石", en: "Gem" },
    description: { ja: "もしもあなたが宝石だったら、どの宝石？", en: "If you were a gem, which one would you be?" },
  },
  {
    id: "ramen", genre: "food", artwork: "/characters/ramen/shoyu.webp",
    name: { ja: "ラーメン", en: "Ramen" },
    description: { ja: "もしもあなたがラーメンだったら、どんな一杯？", en: "If you were ramen, which bowl would you be?" },
  },
];

export const HOME_PRIMARY_QUIZ_ID = CAMP_GEAR_QUIZ_ID;
