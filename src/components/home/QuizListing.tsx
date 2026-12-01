import { QuizCard } from "@/components/home/QuizCard";
import { ThemeFilter } from "@/components/home/ThemeFilter";
import { HOME_COPY, HOME_QUIZZES } from "@/lib/home/content";
import type { Locale } from "@/lib/locale";
import { quizExists } from "@/lib/type-engine/registry";

export function QuizListing({ locale }: { locale: Locale }) {
  const copy = HOME_COPY[locale];
  const quizzes = HOME_QUIZZES.filter((quiz) => quizExists(quiz.id, locale)).reverse()
    .map(({ id, name, genre, artwork }) => ({ id, name: name[locale], genre, artwork }));
  const newest = quizzes[0];
  if (!newest) return null;

  return (
    <>
      <QuizCard locale={locale} quiz={newest} cta={copy.takeQuiz} featureLabel={copy.featured} />
      <ThemeFilter locale={locale} heading={copy.explore} all={copy.all} genres={copy.genres}
        entries={quizzes.map((quiz) => ({
          id: quiz.id,
          genre: quiz.genre,
          card: <QuizCard locale={locale} quiz={quiz} cta={copy.takeQuiz} />,
        }))}
      />
    </>
  );
}
