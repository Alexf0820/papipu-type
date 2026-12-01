import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { CAMP_GEAR_QUIZ_ID } from "@/data/quizzes/camp-gear/definition";
import { SPAGHETTI_QUIZ_ID } from "@/data/quizzes/spaghetti/definition";
import { SUSHI_QUIZ_ID } from "@/data/quizzes/sushi/definition";
import { ICE_CREAM_QUIZ_ID } from "@/data/quizzes/ice-cream/definition";
import { DONUT_QUIZ_ID } from "@/data/quizzes/donut/definition";
import { HOME_COPY, HOME_QUIZZES, HOME_SHARE_COPY } from "@/lib/home/content";
import { getQuiz } from "@/lib/type-engine/registry";

describe("home page content", () => {
  it("lists all released quizzes with locale copy for both languages", () => {
    expect(HOME_QUIZZES).toHaveLength(12);
    expect(HOME_QUIZZES[11]?.id).toBe("ramen");
    expect(HOME_QUIZZES[10]?.id).toBe("gem");
    expect(HOME_QUIZZES[9]?.id).toBe("car");
    expect(HOME_QUIZZES[8]?.id).toBe("dog");
    expect(HOME_QUIZZES[7]?.id).toBe("house-cat");
    expect(HOME_QUIZZES[6]?.id).toBe("stationery");
    expect(HOME_QUIZZES[5]?.id).toBe("pizza");
    expect(HOME_QUIZZES[0]?.id).toBe(CAMP_GEAR_QUIZ_ID);
    expect(HOME_QUIZZES[1]?.id).toBe(SPAGHETTI_QUIZ_ID);
    expect(HOME_QUIZZES[2]?.id).toBe(SUSHI_QUIZ_ID);
    expect(HOME_QUIZZES[3]?.id).toBe(ICE_CREAM_QUIZ_ID);
    expect(HOME_QUIZZES[4]?.id).toBe(DONUT_QUIZ_ID);

    for (const locale of ["ja", "en"] as const) {
      const quiz = getQuiz(CAMP_GEAR_QUIZ_ID, locale);
      expect(quiz?.title).toBeTruthy();
      expect(HOME_QUIZZES[0]?.description[locale]).toBeTruthy();
      expect(HOME_COPY[locale].heroMainCta).toBeTruthy();
      for (const entry of HOME_QUIZZES) {
        expect(entry.name[locale]).toBeTruthy();
        expect(entry.description[locale]).toBeTruthy();
        expect(HOME_COPY[locale].genres[entry.genre]).toBeTruthy();
        expect(existsSync(join(process.cwd(), "public", entry.artwork))).toBe(true);
      }
    }
  });

  it.each([
    [SPAGHETTI_QUIZ_ID, "スパゲッティ", "Spaghetti", "もしあなたがスパゲッティだったら？", "What if you were spaghetti?"],
    [SUSHI_QUIZ_ID, "お寿司", "Sushi", "もしあなたがお寿司だったら？", "What if you were sushi?"],
    [ICE_CREAM_QUIZ_ID, "アイスクリーム", "Ice Cream", "もしあなたがアイスクリームだったら？", "What if you were ice cream?"],
    [DONUT_QUIZ_ID, "ドーナツ", "Donut", "もしあなたがドーナツだったら？", "What if you were a donut?"],
  ])("keeps the approved names and descriptions for %s", (id, ja, en, jaPrompt, enPrompt) => {
    const quiz = HOME_QUIZZES.find((entry) => entry.id === id);
    expect(quiz?.name).toEqual({ ja, en });
    expect(quiz?.description).toEqual({ ja: jaPrompt, en: enPrompt });
  });

  it("uses the branded action on every Japanese home entry point", () => {
    expect(HOME_COPY.ja.heroMainCta).toBe("🍿 パヒプる！");
    expect(HOME_COPY.ja.takeQuiz).toBe("パヒプる！");
  });

  it("uses the approved locale-specific home share copy", () => {
    expect(HOME_SHARE_COPY.ja).toEqual({
      title: "Papipu Type",
      text: "Papipu Typeで遊んでみよう！\nキャンプ道具、スパゲッティ、お寿司、アイスクリーム…あなたはどのタイプ？",
      label: "Papipu Typeをシェア",
      accessibleLabel: "Papipu Typeのトップページをシェアする",
    });
    expect(HOME_SHARE_COPY.en).toEqual({
      title: "Papipu Type",
      text: "Try Papipu Type!\nCamp gear, spaghetti, sushi, ice cream… what type are you?",
      label: "Share Papipu Type",
      accessibleLabel: "Share the Papipu Type home page",
    });
  });
});
