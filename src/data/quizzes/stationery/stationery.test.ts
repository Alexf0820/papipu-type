import { describe, expect, it } from "vitest";

import {
  STATIONERY_CATEGORIES,
  STATIONERY_CHOICE_IDS,
  STATIONERY_QUESTION_IDS,
} from "./definition";
import { stationeryQuizEn } from "./en";
import { stationeryQuizJa } from "./ja";

describe("stationery scaffold", () => {
  it("keeps the standard 8-category, 32-question shape", () => {
    expect(stationeryQuizJa.id).toBe("stationery");
    expect(stationeryQuizEn.id).toBe("stationery");
    expect(STATIONERY_QUESTION_IDS).toHaveLength(32);
    expect(STATIONERY_CATEGORIES).toHaveLength(8);
    expect(STATIONERY_CATEGORIES.every((category) => category.length === 4)).toBe(true);
    expect(stationeryQuizJa.questions).toHaveLength(32);
    expect(stationeryQuizJa.questions.every(
      (question) => question.choices.map((choice) => choice.id).join(",") === STATIONERY_CHOICE_IDS.join(","),
    )).toBe(true);
  });
});
