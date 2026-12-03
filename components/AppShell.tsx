import { NavLinks } from "./NavLinks";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_1fr]">
      <aside className="hidden border-r border-white/5 bg-surface p-5 md:block">
        <div className="mb-8 font-display text-xl font-semibold text-gold">SocialPred</div>
        <nav className="space-y-1"><NavLinks variant="side" /></nav>
        <p className="mt-8 text-xs leading-relaxed text-muted">Solana Devnet. Test tokens only.</p>
      </aside>
      <div className="flex min-w-0 flex-col pb-16 md:pb-0">
        <header className="flex items-center justify-between border-b border-white/5 px-5 py-3 md:hidden">
          <span className="font-display text-lg font-semibold text-gold">SocialPred</span>
          <span className="rounded-full bg-raised px-2 py-1 text-xs text-muted">Devnet</span>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-8">{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-white/5 bg-surface md:hidden" aria-label="Main">
        <NavLinks variant="bottom" />
      </nav>
    </div>
  );
}
