import { notFound } from "next/navigation";
import { HOME_QUIZZES } from "@/lib/home/content";
import { isValidLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import { getQuiz, getQuizLocales } from "@/lib/type-engine/registry";

export function quizMetadata(quizId: string) {
  return async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    if (!isValidLocale(locale)) notFound();
    const quiz = getQuiz(quizId, locale);
    if (!quiz) notFound();
    const prompt = HOME_QUIZZES.find((entry) => entry.id === quizId)?.description[locale];
    const invitation = locale === "ja"
      ? "8つの質問に答えて、あなたのタイプと相性のいいタイプを見てみよう。"
      : "Answer eight questions to meet your type and find out who you click with.";
    return pageMetadata(locale, `/${quizId}`, `${quiz.title} | Papipu Type`,
      [prompt, invitation].filter(Boolean).join(locale === "ja" ? "" : " "), getQuizLocales(quizId));
  };
}
