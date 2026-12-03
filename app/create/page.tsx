"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabase } from "../../lib/supabase";

const ASSETS = ["SOL", "BTC", "ETH", "USDC", "OTHER"];
const field = "w-full rounded-lg border border-white/5 bg-raised px-3 py-2 text-sm text-ink outline-none";

export default function CreatePage() {
  const router = useRouter();
  const [uid, setUid] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [question, setQuestion] = useState("");
  const [asset, setAsset] = useState("SOL");
  const [kind, setKind] = useState<"yes_no" | "pump_dump">("yes_no");
  const [target, setTarget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      getSupabase()
        .auth.getUser()
        .then(({ data }) => {
          setUid(data.user?.id ?? null);
          setReady(true);
        });
    } catch (e) {
      setMsg((e as Error).message);
      setReady(true);
    }
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (!uid) return setMsg("Please sign in first.");
    const when = new Date(deadline);
    if (!deadline || Number.isNaN(when.getTime()) || when.getTime() <= Date.now()) {
      return setMsg("Deadline must be in the future.");
    }
    const price = target.trim() === "" ? null : Number(target);
    if (price !== null && (!Number.isFinite(price) || price <= 0)) {
      return setMsg("Target price must be a positive number.");
    }
    setBusy(true);
    try {
      const { data, error } = await getSupabase()
        .from("predictions")
        .insert({
          creator_id: uid,
          question: question.trim(),
          asset,
          kind,
          target_price: price,
          deadline: when.toISOString(),
          visibility,
        })
        .select("share_code")
        .single();
      if (error) throw error;
      router.push("/p/" + (data as { share_code: string }).share_code);
    } catch (err) {
      setMsg((err as Error).message);
      setBusy(false);
    }
  }

  if (!ready) return <p className="text-sm text-muted">Loading...</p>;
  if (!uid) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-white/5 bg-surface p-6">
        <p className="text-sm text-muted">You need to sign in to create a prediction.</p>
        <Link href="/login" className="mt-4 inline-block rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-bg">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-xl border border-white/5 bg-surface p-6">
      <h1 className="font-display text-xl font-semibold text-ink">New prediction</h1>
      <p className="text-xs text-muted">Crypto only. No stakes yet: this is a free-to-join prediction.</p>
      <input required minLength={5} maxLength={200} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="e.g. Will SOL reach $200 by Friday?" className={field} />
      <select value={asset} onChange={(e) => setAsset(e.target.value)} className={field}>
        {ASSETS.map((a) => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>
      <select value={kind} onChange={(e) => setKind(e.target.value as "yes_no" | "pump_dump")} className={field}>
        <option value="yes_no">YES / NO</option>
        <option value="pump_dump">PUMP / DUMP</option>
      </select>
      <input type="number" step="any" min="0" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Target price (optional, USD)" className={field} />
      <input type="datetime-local" required value={deadline} onChange={(e) => setDeadline(e.target.value)} className={field} />
      <select value={visibility} onChange={(e) => setVisibility(e.target.value as "public" | "private")} className={field}>
        <option value="public">Public</option>
        <option value="private">Private (link only)</option>
      </select>
      <button type="submit" disabled={busy} className="w-full rounded-lg bg-gold py-2 text-sm font-semibold text-bg disabled:opacity-50">
        {busy ? "Creating..." : "Create prediction"}
      </button>
      {msg && <p className="text-xs text-down">{msg}</p>}
    </form>
  );
}
