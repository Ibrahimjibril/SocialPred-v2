"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getSupabase } from "../../../lib/supabase";

type Prediction = {
  id: string;
  creator_id: string;
  question: string;
  asset: string;
  kind: "yes_no" | "pump_dump";
  target_price: number | null;
  deadline: string;
  visibility: "public" | "private";
  share_code: string;
  status: string;
  outcome: string | null;
};
type Part = { choice: string; user_id: string };

export default function PredictionPage() {
  const { code } = useParams<{ code: string }>();
  const [p, setP] = useState<Prediction | null>(null);
  const [parts, setParts] = useState<Part[]>([]);
  const [uid, setUid] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    try {
      const sb = getSupabase();
      const { data: u } = await sb.auth.getUser();
      setUid(u.user?.id ?? null);
      const { data, error } = await sb.rpc("get_prediction_by_code", { code });
      if (error) throw error;
      const found = ((data as Prediction[] | null) ?? [])[0] ?? null;
      setP(found);
      if (found) {
        const { data: rows } = await sb.from("participants").select("choice,user_id").eq("prediction_id", found.id);
        setParts((rows as Part[] | null) ?? []);
      }
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [code]);

  useEffect(() => {
    load();
  }, [load]);

  async function join(pick: string) {
    setBusy(true);
    setMsg(null);
    try {
      const { error } = await getSupabase().rpc("join_prediction", { code, pick });
      if (error) throw error;
      await load();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function shareOnX() {
    const text = p ? "Join my prediction: " + p.question : "Join my prediction on SocialPred";
    const u = "https://x.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(window.location.href);
    window.open(u, "_blank", "noopener,noreferrer");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setMsg("Could not copy. Copy the address bar link instead.");
    }
  }

  if (loading) return <p className="text-sm text-muted">Loading...</p>;
  if (!p) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-white/5 bg-surface p-6">
        <p className="text-sm text-muted">{msg ?? "Prediction not found."}</p>
      </div>
    );
  }

  const choices = p.kind === "yes_no" ? ["YES", "NO"] : ["PUMP", "DUMP"];
  const closed = p.status !== "open" || new Date(p.deadline).getTime() <= Date.now();
  const mine = uid ? parts.find((x) => x.user_id === uid)?.choice : undefined;
  const count = (c: string) => parts.filter((x) => x.choice === c).length;

  return (
    <div className="mx-auto max-w-md space-y-4 rounded-xl border border-white/5 bg-surface p-6">
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{p.asset}</span>
        <span>{p.visibility === "private" ? "Private" : "Public"}</span>
      </div>
      <h1 className="font-display text-xl font-semibold text-ink">{p.question}</h1>
      {p.target_price !== null && <p className="text-sm text-muted">Target: ${p.target_price}</p>}
      <p className="text-xs text-muted">Deadline: {new Date(p.deadline).toLocaleString()}</p>
      {p.outcome && <p className="text-sm text-gold">Result: {p.outcome}</p>}

      {p.visibility === "public" && (
        <div className="flex gap-3 text-sm text-ink">
          {choices.map((c) => (
            <span key={c} className="rounded-full bg-raised px-3 py-1">{c}: {count(c)}</span>
          ))}
        </div>
      )}

      {mine ? (
        <p className="text-sm text-up">You picked {mine}.</p>
      ) : closed ? (
        <p className="text-sm text-muted">This prediction is closed.</p>
      ) : uid ? (
        <div className="flex gap-3">
          {choices.map((c) => (
            <button key={c} disabled={busy} onClick={() => join(c)} className="flex-1 rounded-lg bg-gold py-2 text-sm font-semibold text-bg disabled:opacity-50">
              {c}
            </button>
          ))}
        </div>
      ) : (
        <Link href="/login" className="inline-block rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-bg">
          Sign in to join
        </Link>
      )}

      <button onClick={shareOnX} className="w-full rounded-lg bg-white py-2 text-sm font-semibold text-bg">
        Share on X
      </button>
      <button onClick={copyLink} className="w-full rounded-lg bg-raised py-2 text-sm text-ink">
        {copied ? "Link copied" : "Copy link"}
      </button>
      {msg && <p className="text-xs text-down">{msg}</p>}
    </div>
  );
}
