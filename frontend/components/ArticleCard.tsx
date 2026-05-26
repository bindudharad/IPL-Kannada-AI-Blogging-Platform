import Link from "next/link";
import type { Article } from "../lib/types";
import { ArticleVisual } from "./ArticleVisual";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group rounded-[26px] bg-white p-5 shadow-soft transition-transform hover:-translate-y-1">
      <ArticleVisual compact />
      <div className="flex flex-wrap gap-2">
        {article.teams.map((team) => (
          <span key={team} className="mt-4 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink/70">
            {team}
          </span>
        ))}
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-ink group-hover:text-accent">
        <Link href={`/article/${article.slug}`}>{article.title}</Link>
      </h3>
      <p className="mt-3 text-sm leading-6 text-ink/70">{article.excerpt}</p>
      <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-ink/45">
        <span>{article.readingTime} min read</span>
        <span>{article.views} views</span>
      </div>
    </article>
  );
}
