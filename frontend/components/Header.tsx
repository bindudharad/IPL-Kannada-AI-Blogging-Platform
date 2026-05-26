import Link from "next/link";

const teams = ["RCB", "CSK", "MI", "KKR", "SRH", "DC", "RR", "PBKS", "GT", "LSG"];

export function Header() {
  return (
    <header className="border-b border-ink/10 bg-white/85 backdrop-blur">
      <div className="shell flex items-center justify-between gap-4 py-4">
        <Link href="/" className="font-display text-xl font-bold tracking-tight text-ink">
          ಐಪಿಎಲ್ ಕನ್ನಡ AI
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-ink/70 md:flex">
          {teams.slice(0, 6).map((team) => (
            <Link key={team} href={`/team/${team.toLowerCase()}`} className="hover:text-accent">
              {team}
            </Link>
          ))}
          <Link href="/admin" className="rounded-full bg-ink px-4 py-2 text-white">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

