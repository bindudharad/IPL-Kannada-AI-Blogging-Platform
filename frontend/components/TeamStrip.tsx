import Link from "next/link";

const primaryTeams = ["RCB", "CSK", "MI"];
const moreTeams = ["KKR", "SRH", "DC", "RR", "PBKS", "GT", "LSG"];

export function TeamStrip() {
  return (
    <div className="space-y-3">
      <section className="flex gap-3 overflow-x-auto pb-2">
        {primaryTeams.map((team) => (
          <Link
            key={team}
            href={`/team/${team.toLowerCase()}`}
            className="shrink-0 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
          >
            {team}
          </Link>
        ))}
      </section>
      <section className="flex gap-3 overflow-x-auto pb-2">
        {moreTeams.map((team) => (
          <Link
            key={team}
            href={`/team/${team.toLowerCase()}`}
            className="shrink-0 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
          >
            {team}
          </Link>
        ))}
      </section>
    </div>
  );
}

