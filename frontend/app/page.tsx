import { DeferredLiveTicker } from "../components/DeferredLiveTicker";
import { LiveArticleFeed } from "../components/LiveArticleFeed";
import { LiveMatchCard } from "../components/LiveMatchCard";
import { TeamStrip } from "../components/TeamStrip";
import { getLatestArticles, getLiveMatch } from "../lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [liveMatch, latestArticles] = await Promise.all([getLiveMatch(), getLatestArticles()]);

  return (
    <div className="shell space-y-8 py-6 md:space-y-10 md:py-8">
      <LiveMatchCard match={liveMatch} />
      <DeferredLiveTicker />

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Teams</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-4xl">ನಿಮ್ಮ ತಂಡದ ಅಪ್ಡೇಟ್‌ಗಳು</h2>
          </div>
        </div>
        <TeamStrip />
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Latest articles</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-4xl">ಇಂದಿನ ಪ್ರಮುಖ ಲೇಖನಗಳು</h2>
          </div>
        </div>
        <LiveArticleFeed initialArticles={latestArticles} />
      </section>
    </div>
  );
}
