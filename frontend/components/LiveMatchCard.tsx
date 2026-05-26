import type { LiveMatch } from "../lib/types";

export function LiveMatchCard({ match }: { match: LiveMatch | null }) {
  if (!match) {
    return (
      <section className="rounded-[28px] bg-white p-6 shadow-soft">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-accent">Live center</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-ink">ಈಗ ಲೈವ್ ಪಂದ್ಯ ಇಲ್ಲ</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/70">
          ಪಂದ್ಯ ಶುರುವಾದ ಕ್ಷಣದಿಂದಲೇ ಲೈವ್ ಅಪ್ಡೇಟ್, ಸಣ್ಣ ಸಾರಾಂಶ ಮತ್ತು ಸಂಪೂರ್ಣ ಲೇಖನ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-[32px] bg-hero-glow p-6 shadow-soft md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Live match</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight text-ink md:text-6xl">
            {match.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/75">{match.description}</p>
        </div>
        <div className="grid min-w-[260px] gap-3 rounded-[24px] bg-white/85 p-4 backdrop-blur">
          {match.score.map((item) => (
            <div key={item.team} className="flex items-center justify-between text-sm">
              <span className="font-semibold text-ink">{item.team}</span>
              <span className="text-ink/75">
                {item.score} {item.overs ? `(${item.overs})` : ""}
              </span>
            </div>
          ))}
          <div className="text-xs uppercase tracking-[0.2em] text-ink/45">{match.eventType.replace("_", " ")}</div>
        </div>
      </div>
    </section>
  );
}

