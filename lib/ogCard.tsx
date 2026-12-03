import { ImageResponse } from "next/og";

type P = { question: string; asset: string; kind: string; deadline: string; visibility: string };

async function fetchPrediction(code: string): Promise<P | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (!key.startsWith("sb_")) headers.Authorization = "Bearer " + key;
  try {
    const r = await fetch(url + "/rest/v1/rpc/get_prediction_by_code", {
      method: "POST",
      headers,
      body: JSON.stringify({ code }),
      cache: "no-store",
    });
    if (!r.ok) return null;
    const rows = (await r.json()) as P[];
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function renderCard(code: string) {
  const p = await fetchPrediction(code);
  const q = p ? p.question : "Crypto prediction";
  const meta = p
    ? p.asset + " · " + (p.kind === "yes_no" ? "YES / NO" : "PUMP / DUMP") + " · " + (p.visibility === "private" ? "Private" : "Public")
    : "SocialPred";
  const due = p ? "Closes " + new Date(p.deadline).toUTCString().slice(0, 22) + " UTC" : "";
  const qSize = q.length > 90 ? 44 : q.length > 50 ? 56 : 68;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0A0A0C", padding: 64, color: "#ECE9E2" }}>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          <span style={{ color: "#FFFFFF" }}>Social</span>
          <span style={{ color: "#E8B84B" }}>Pred</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, color: "#E8B84B", marginBottom: 20 }}>{meta}</div>
          <div style={{ display: "flex", fontSize: qSize, fontWeight: 700, lineHeight: 1.15 }}>{q}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#8A8780" }}>
          <span>{due}</span>
          <span>Join the prediction</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
