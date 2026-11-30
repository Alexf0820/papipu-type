import { describe, expect, it } from "vitest";

import {
  HOUSE_CAT_CATEGORIES,
  HOUSE_CAT_CHOICE_IDS,
  HOUSE_CAT_QUESTION_IDS,
} from "./definition";
import { houseCatQuizEn } from "./en";
import { houseCatQuizJa } from "./ja";

describe("house cat quiz", () => {
  it("keeps the standard 8-category, 32-question shape", () => {
    expect(houseCatQuizJa.id).toBe("house-cat");
    expect(houseCatQuizEn.id).toBe("house-cat");
    expect(HOUSE_CAT_QUESTION_IDS).toHaveLength(32);
    expect(HOUSE_CAT_CATEGORIES).toHaveLength(8);
    expect(HOUSE_CAT_CATEGORIES.every((category) => category.length === 4)).toBe(true);
    expect(houseCatQuizJa.questions).toHaveLength(32);
    expect(houseCatQuizJa.questions.every(
      (question) => question.choices.map((choice) => choice.id).join(",") === HOUSE_CAT_CHOICE_IDS.join(","),
    )).toBe(true);
  });
});
