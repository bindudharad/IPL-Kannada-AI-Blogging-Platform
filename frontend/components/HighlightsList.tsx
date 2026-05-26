export function HighlightsList({ highlights }: { highlights: string[] }) {
  return (
    <section className="rounded-[28px] bg-white p-6 shadow-soft">
      <h2 className="font-display text-2xl font-bold text-ink">ಮುಖ್ಯ ಹೈಲೈಟ್ಸ್</h2>
      <ul className="mt-4 space-y-3">
        {highlights.map((item) => (
          <li key={item} className="rounded-2xl bg-sand px-4 py-3 text-sm leading-6 text-ink/75">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

