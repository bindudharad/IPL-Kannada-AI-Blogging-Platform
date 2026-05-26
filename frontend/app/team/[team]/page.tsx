import type { Metadata } from "next";
import { ArticleCard } from "../../../components/ArticleCard";
import { TeamStrip } from "../../../components/TeamStrip";
import { getTeamArticles } from "../../../lib/api";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ team: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { team } = await params;
  const teamCode = team.toUpperCase();

  return {
    title: `${teamCode} IPL Kannada News`,
    description: `${teamCode} ತಂಡದ ಎಲ್ಲಾ ಕನ್ನಡ IPL ಲೇಖನಗಳು, ಲೈವ್ ಅಪ್ಡೇಟ್‌ಗಳು ಮತ್ತು ಮ್ಯಾಚ್ ಸಾರಾಂಶಗಳು.`
  };
}

export default async function TeamPage({ params }: PageProps) {
  const { team } = await params;
  const teamCode = team.toUpperCase();
  const articles = await getTeamArticles(teamCode);

  return (
    <div className="shell space-y-8 py-8">
      <section className="rounded-[32px] bg-white p-6 shadow-soft md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Team page</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">{teamCode} ಕನ್ನಡ ಕವರೆಜ್</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">
          {teamCode} ತಂಡದ ಮ್ಯಾಚ್ ಅಪ್ಡೇಟ್‌ಗಳು, ಪ್ರಮುಖ ಕ್ಷಣಗಳು, ಲೈವ್ ಕಥೆಗಳು ಮತ್ತು ಫಲಿತಾಂಶದ ವಿಶ್ಲೇಷಣೆ ಇಲ್ಲಿ ಸಿಗುತ್ತದೆ.
        </p>
      </section>

      <section className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Switch team</p>
        <TeamStrip />
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article._id} article={article} />
        ))}
      </section>
    </div>
  );
}
