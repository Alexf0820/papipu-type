"use client";

import { useState, type ReactNode } from "react";

import type { HomeGenre } from "@/lib/home/content";
import type { Locale } from "@/lib/locale";

type Props = {
  locale: Locale;
  heading: string;
  all: string;
  genres: Record<HomeGenre, string>;
  entries: { id: string; genre: HomeGenre; card: ReactNode }[];
};

export function ThemeFilter({ locale, heading, all, genres, entries }: Props) {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? entries : entries.filter((entry) => entry.genre === active);
  const labels = { all, ...genres };

  return (
    <section aria-labelledby="explore-themes">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 id="explore-themes" className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">{heading}</h2>
        <span role="status" className="shrink-0 text-sm font-semibold text-slate-600">
          {locale === "ja" ? `${visible.length}テーマ` : `${visible.length} ${visible.length === 1 ? "theme" : "themes"}`}
        </span>
      </div>
      <div role="group" aria-labelledby="explore-themes" className="mb-3 flex flex-wrap gap-1 sm:gap-1.5">
        {Object.entries(labels).map(([key, label]) => (
          <button key={key} type="button" aria-pressed={active === key} aria-controls="theme-list"
            onClick={() => setActive(key)}
            className="min-h-10 cursor-pointer rounded-full border border-pink-100 bg-white px-2 py-1 text-xs font-semibold text-slate-700 sm:px-3 sm:text-sm hover:border-teal-600 aria-pressed:border-teal-600 aria-pressed:bg-teal-50 aria-pressed:text-teal-800">
            {label}
          </button>
        ))}
      </div>
      <ul id="theme-list" className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:gap-3 lg:grid-cols-3">
        {visible.map(({ id, card }) => <li key={id} className="min-w-0">{card}</li>)}
      </ul>
    </section>
  );
}
