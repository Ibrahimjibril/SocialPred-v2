"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabase } from "../../lib/supabase";

export default function LoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let sb: ReturnType<typeof getSupabase>;
    try {
      sb = getSupabase();
    } catch (e) {
      setMsg((e as Error).message);
      return;
    }
    sb.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: sub } = sb.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const sb = getSupabase();
      if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password });
        if (error) throw error;
        setMsg(data.session ? "Account created. You are signed in." : "Check your email to confirm your account.");
      } else {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      setMsg((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await getSupabase().auth.signOut();
  }

  if (user) {
    return (
      <div className="mx-auto max-w-sm rounded-xl border border-white/5 bg-surface p-6">
        <h1 className="font-display text-xl font-semibold text-ink">You are signed in</h1>
        <p className="mt-2 break-all text-sm text-muted">{user.email}</p>
        <button onClick={signOut} className="mt-6 w-full rounded-lg bg-raised py-2 text-sm text-ink">
          Sign out
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-4 rounded-xl border border-white/5 bg-surface p-6">
      <h1 className="font-display text-xl font-semibold text-ink">
        {mode === "signin" ? "Sign in" : "Create account"}
      </h1>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full rounded-lg border border-white/5 bg-raised px-3 py-2 text-sm text-ink outline-none"
      />
      <input
        type="password"
        required
        minLength={6}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password (min 6)"
        className="w-full rounded-lg border border-white/5 bg-raised px-3 py-2 text-sm text-ink outline-none"
      />
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-lg bg-gold py-2 text-sm font-semibold text-bg disabled:opacity-50"
      >
        {busy ? "Please wait..." : mode === "signin" ? "Sign in" : "Sign up"}
      </button>
      {msg && <p className="text-xs text-muted">{msg}</p>}
      <button
        type="button"
        onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        className="w-full text-xs text-muted"
      >
        {mode === "signin" ? "No account? Sign up" : "Have an account? Sign in"}
      </button>
    </form>
  );
}
