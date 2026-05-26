import type { Metadata } from "next";
import Link from "next/link";
import { Share2 } from "lucide-react";
import { ArticleVisual } from "../../../components/ArticleVisual";
import { HighlightsList } from "../../../components/HighlightsList";
import { getArticle } from "../../../lib/api";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  return {
    title: article.seoTitle,
    description: article.seoDescription
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  const shareText = encodeURIComponent(`${article.title} - ${article.excerpt}`);

  return (
    <div className="shell grid gap-8 py-8 lg:grid-cols-[1.15fr_0.85fr]">
      <article className="rounded-[32px] bg-white p-6 shadow-soft md:p-8">
        <div className="flex flex-wrap gap-2">
          {article.teams.map((team) => (
            <Link
              key={team}
              href={`/team/${team.toLowerCase()}`}
              className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink/70"
            >
              {team}
            </Link>
          ))}
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ink md:text-6xl">{article.title}</h1>
        <p className="mt-4 text-base leading-7 text-ink/75">{article.excerpt}</p>
        <div className="mt-6">
          <ArticleVisual priority />
        </div>
        <div className="mt-5 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-ink/45">
          <span>{article.readingTime} min read</span>
          <span>{article.views} views</span>
        </div>
        <div className="mt-8 space-y-5">
          {article.content.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-ink/80">
              {paragraph}
            </p>
          ))}
        </div>
        <a
          href={`https://wa.me/?text=${shareText}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-3 text-sm font-semibold text-white"
        >
          <Share2 className="h-4 w-4" />
          WhatsApp ನಲ್ಲಿ ಹಂಚಿ
        </a>
      </article>
      <div className="space-y-6">
        <HighlightsList highlights={article.highlights} />
        <section className="rounded-[28px] bg-white p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Quick read</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink">ಚಿಕ್ಕ ಪ್ಯಾರಾಗ್ರಾಫ್, ಸ್ಪಷ್ಟ ಮಾಹಿತಿ</h2>
          <p className="mt-4 text-sm leading-6 text-ink/70">
            ಮೊಬೈಲ್‌ನಲ್ಲಿ ವೇಗವಾಗಿ ಓದಲು ಸರಳ ಕನ್ನಡ, ಚಿಕ್ಕ ಪ್ಯಾರಾಗ್ರಾಫ್ ಮತ್ತು ಮುಖ್ಯ ಕ್ಷಣಗಳ ವಿನ್ಯಾಸವನ್ನು ಬಳಸಲಾಗಿದೆ.
          </p>
        </section>
      </div>
    </div>
  );
}

