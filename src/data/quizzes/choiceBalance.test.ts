import { describe, expect, it } from "vitest";
import { getQuiz } from "@/lib/type-engine/registry";

describe.each(["camp-gear", "spaghetti", "sushi", "house-cat", "dog", "car", "gem", "ramen"])("%s choice assignments", (quizId) => {
  it.each(["ja", "en"] as const)("balances primary and secondary scores at each displayed position in %s", (locale) => {
    const quiz = getQuiz(quizId, locale)!;

    for (const position of [0, 1, 2, 3]) {
      const choices = quiz.questions.map((question) => question.choices[position]!);
      for (const role of ["mainType", "secondaryType"] as const) {
        for (const type of quiz.resultTypeIds) {
          expect(
            choices.filter((choice) => choice[role] === type),
            `Position ${position + 1}, ${role}, ${type}`,
          ).toHaveLength(4);
        }
      }
    }
  });
});
