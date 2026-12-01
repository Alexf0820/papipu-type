import { describe, expect, it } from "vitest";

import {
  RAMEN_CATEGORIES,
  RAMEN_CHOICE_IDS,
  RAMEN_QUESTION_IDS,
} from "./definition";
import { ramenQuizEn } from "./en";
import { ramenQuizJa } from "./ja";

describe("ramen scaffold", () => {
  it("keeps the standard 8-category, 32-question shape", () => {
    expect(ramenQuizJa.id).toBe("ramen");
    expect(ramenQuizEn.id).toBe("ramen");
    expect(RAMEN_QUESTION_IDS).toHaveLength(32);
    expect(RAMEN_CATEGORIES).toHaveLength(8);
    expect(RAMEN_CATEGORIES.every((category) => category.length === 4)).toBe(true);
    expect(ramenQuizJa.questions).toHaveLength(32);
    expect(ramenQuizJa.questions.every(
      (question) => question.choices.map((choice) => choice.id).join(",") === RAMEN_CHOICE_IDS.join(","),
    )).toBe(true);
  });
});
