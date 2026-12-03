import Link from "next/link";

const STATUS = [
  { name: "Application shell and navigation", state: "Built", live: true },
  { name: "Social feed, profiles, follows", state: "Not implemented", live: false },
  { name: "Token explorer and charts", state: "Not implemented", live: false },
  { name: "Nansen Smart Money intelligence", state: "Not implemented", live: false },
  { name: "Prediction markets and Solana escrow", state: "Not implemented", live: false },
  { name: "Embedded wallet and Devnet faucet", state: "Not implemented", live: false },
];

export default function Home() {
  return (
    <>
      <section>
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Analyze. Discuss.<br />Predict. Win.</h1>
        <p className="mt-4 max-w-prose text-muted">
          Research tokens, follow what Smart Money is doing, share your read on the market, and back it with
          crypto-only predictions you can run publicly or with friends.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/markets" className="rounded-lg bg-gold-bright px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-gold">Browse markets</Link>
          <Link href="/intelligence" className="rounded-lg border border-white/10 px-4 py-2.5 text-sm transition-colors hover:bg-raised">Open intelligence</Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold">Build status</h2>
        <ul className="mt-3 divide-y divide-white/5 rounded-xl border border-white/5 bg-surface">
          {STATUS.map((s) => (
            <li key={s.name} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <span>{s.name}</span>
              <span className={s.live ? "text-up" : "text-muted"}>{s.state}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">Solana Devnet only. Test tokens have no monetary value.</p>
      </section>
    </>
  );
}
