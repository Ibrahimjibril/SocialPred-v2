"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase } from "../lib/supabase";

type Row = { share_code: string; question: string; asset: string; kind: string; deadline: string };

export default function Home() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    try {
      getSupabase()
        .from("predictions")
        .select("share_code,question,asset,kind,deadline")
        .eq("visibility", "public")
        .eq("status", "open")
        .gt("deadline", new Date().toISOString())
        .order("created_at", { ascending: false })
        .limit(20)
        .then(({ data, error }) => {
          if (error) setErr(error.message);
          else setRows((data as Row[] | null) ?? []);
        });
    } catch (e) {
      setErr((e as Error).message);
    }
  }, []);

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="font-display text-4xl font-semibold leading-tight text-ink">
          Analyze. Discuss. <span className="text-gold">Predict. Win.</span>
        </h1>
        <p className="text-muted">
          Make a crypto-only prediction, share the link on X, and see who joins. Public or private, free to join on Devnet.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/create" className="rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-bg">
            Create prediction
          </Link>
          <Link href="/login" className="rounded-xl border border-white/10 px-5 py-3 text-sm text-ink">
            Sign in
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-ink">Open predictions</h2>
        {err && <p className="text-xs text-down">{err}</p>}
        {rows === null && !err && <p className="text-sm text-muted">Loading...</p>}
        {rows !== null && rows.length === 0 && (
          <p className="text-sm text-muted">No open public predictions yet. Be the first to create one.</p>
        )}
        {rows?.map((r) => (
          <Link key={r.share_code} href={"/p/" + r.share_code} className="block rounded-xl border border-white/5 bg-surface p-4">
            <div className="flex justify-between text-xs text-muted">
              <span>{r.asset}</span>
              <span>{r.kind === "yes_no" ? "YES / NO" : "PUMP / DUMP"}</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-ink">{r.question}</p>
            <p className="mt-1 text-xs text-muted">Closes {new Date(r.deadline).toLocaleString()}</p>
          </Link>
        ))}
      </section>

      <p className="text-xs text-muted">Markets and Smart Money intelligence pages are still in development. Devnet only, test tokens have no value.</p>
    </div>
  );
}
