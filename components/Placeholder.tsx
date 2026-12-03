export function Placeholder({ title, summary, phase, items }: { title: string; summary: string; phase: string; items: string[] }) {
  return (
    <section>
      <h1 className="font-display text-3xl font-semibold">{title}</h1>
      <p className="mt-2 max-w-prose text-muted">{summary}</p>
      <div className="mt-8 rounded-xl border border-white/5 bg-surface p-5">
        <p className="text-sm text-gold">Not implemented yet. Planned for {phase}.</p>
        <ul className="mt-3 space-y-1.5 text-sm text-muted">
          {items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </div>
    </section>
  );
}
