import { describe, expect, it } from "vitest";

import {
  CAR_CATEGORIES,
  CAR_CHOICE_IDS,
  CAR_QUESTION_IDS,
} from "./definition";
import { carQuizEn } from "./en";
import { carQuizJa } from "./ja";

describe("car scaffold", () => {
  it("keeps the standard 8-category, 32-question shape", () => {
    expect(carQuizJa.id).toBe("car");
    expect(carQuizEn.id).toBe("car");
    expect(CAR_QUESTION_IDS).toHaveLength(32);
    expect(CAR_CATEGORIES).toHaveLength(8);
    expect(CAR_CATEGORIES.every((category) => category.length === 4)).toBe(true);
    expect(carQuizJa.questions).toHaveLength(32);
    expect(carQuizJa.questions.every(
      (question) => question.choices.map((choice) => choice.id).join(",") === CAR_CHOICE_IDS.join(","),
    )).toBe(true);
  });
});
