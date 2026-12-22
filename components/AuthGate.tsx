"use client";

import { useState } from "react";
import { useGym } from "@/components/GymProvider";
import { withBasePath } from "@/lib/paths";
import { createClient } from "@/lib/supabase/client";

export function AuthGate({
  onClose,
  onAuthed,
  reason,
}: {
  onClose: () => void;
  onAuthed?: () => void;
  reason: "stats" | "cap";
}) {
  const { refreshAuth } = useGym();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const supabase = createClient();

  const after = async () => {
    await refreshAuth();
    onAuthed?.();
    onClose();
  };

  const emailAuth = async () => {
    if (!supabase) {
      setMsg("Account services are not configured in this build.");
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      if (mode === "up") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.session) await after();
        else setMsg("Check your email to confirm, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await after();
      }
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  };

  const magic = async () => {
    if (!supabase) {
      setMsg("Account services are not configured in this build.");
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}${withBasePath("/auth/callback")}`,
        },
      });
      if (error) throw error;
      setMsg("Magic link sent. Check your email.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Could not send magic link.");
    } finally {
      setBusy(false);
    }
  };

  const oauth = async (provider: "google" | "twitter") => {
    if (!supabase) {
      setMsg("Account services are not configured in this build.");
      return;
    }
    setBusy(true);
    setMsg("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}${withBasePath("/auth/callback")}`,
      },
    });
    if (error) {
      setMsg(
        `${provider === "twitter" ? "X" : "Google"} is not available yet. Use email sign-up.`,
      );
      setBusy(false);
    }
  };

  return (
    <div className="absolute inset-0 z-[60] flex h-[var(--gym-h)] max-h-[var(--gym-h)] flex-col overflow-hidden bg-[#04080f]/80">
      <button type="button" className="flex-1" aria-label="Close" onClick={onClose} />
      <div className="shrink-0 rounded-none border-t border-[#5aaeff]/40 bg-[#070e18] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-light">
          {reason === "cap" ? "Today's 3 free drills are done" : "Thinking Analytics"}
        </p>
        <p className="mt-2 text-[16px] font-semibold leading-snug text-[#f2f7ff]">
          {reason === "cap"
            ? "Create a free account to keep training unlimited and save your analytics."
            : "Daily streaks, talking %, category breakdown, and synced history need a free account."}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            className={`h-11 rounded-none text-sm font-semibold ${mode === "in" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setMode("in")}
          >
            Sign in
          </button>
          <button
            type="button"
            className={`h-11 rounded-none text-sm font-semibold ${mode === "up" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setMode("up")}
          >
            Sign up
          </button>
        </div>
        <input
          className="input-dark mt-3 h-12 w-full rounded-none px-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <input
          className="input-dark mt-2 h-12 w-full rounded-none px-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "up" ? "new-password" : "current-password"}
        />
        <button
          type="button"
          disabled={busy}
          className="btn-primary mt-3 h-12 w-full rounded-none"
          onClick={() => void emailAuth()}
        >
          {mode === "up" ? "Create free account" : "Sign in"}
        </button>
        <button
          type="button"
          disabled={busy}
          className="btn-ghost mt-2 h-12 w-full rounded-none"
          onClick={() => void magic()}
        >
          Magic link
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={busy}
            className="btn-ghost h-12 rounded-none text-sm"
            onClick={() => void oauth("google")}
          >
            Continue with Google
          </button>
          <button
            type="button"
            disabled={busy}
            className="btn-ghost h-12 rounded-none text-sm"
            onClick={() => void oauth("twitter")}
          >
            Continue with X
          </button>
        </div>
        {msg ? <p className="mt-2 text-[13px] leading-snug text-accent-ice">{msg}</p> : null}
        <button type="button" className="mt-3 h-11 w-full text-sm text-muted" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
