import { describe, expect, it } from "vitest";

import {
  DOG_CATEGORIES,
  DOG_CHOICE_IDS,
  DOG_QUESTION_IDS,
} from "./definition";
import { dogQuizEn } from "./en";
import { dogQuizJa } from "./ja";

describe("dog quiz", () => {
  it("keeps the standard 8-category, 32-question shape", () => {
    expect(dogQuizJa.id).toBe("dog");
    expect(dogQuizEn.id).toBe("dog");
    expect(DOG_QUESTION_IDS).toHaveLength(32);
    expect(DOG_CATEGORIES).toHaveLength(8);
    expect(DOG_CATEGORIES.every((category) => category.length === 4)).toBe(true);
    expect(dogQuizJa.questions).toHaveLength(32);
    expect(dogQuizJa.questions.every(
      (question) => question.choices.map((choice) => choice.id).join(",") === DOG_CHOICE_IDS.join(","),
    )).toBe(true);
  });
});
