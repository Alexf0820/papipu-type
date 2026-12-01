import { describe, expect, it } from "vitest";

import {
  GEM_CATEGORIES,
  GEM_CHOICE_IDS,
  GEM_QUESTION_IDS,
} from "./definition";
import { gemQuizEn } from "./en";
import { gemQuizJa } from "./ja";

describe("gem scaffold", () => {
  it("keeps the standard 8-category, 32-question shape", () => {
    expect(gemQuizJa.id).toBe("gem");
    expect(gemQuizEn.id).toBe("gem");
    expect(GEM_QUESTION_IDS).toHaveLength(32);
    expect(GEM_CATEGORIES).toHaveLength(8);
    expect(GEM_CATEGORIES.every((category) => category.length === 4)).toBe(true);
    expect(gemQuizJa.questions).toHaveLength(32);
    expect(gemQuizJa.questions.every(
      (question) => question.choices.map((choice) => choice.id).join(",") === GEM_CHOICE_IDS.join(","),
    )).toBe(true);
  });
});
