"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { User } from "@supabase/supabase-js";
import { fetchSessions, insertSession } from "@/lib/cloud";
import { incrementGuestComplete } from "@/lib/guest";
import { addSession, importLogJson, loadLog, saveLog } from "@/lib/storage";
import { createClient } from "@/lib/supabase/client";
import type { LogStore, SessionRecord } from "@/lib/types";

type GymContextValue = {
  store: LogStore;
  ready: boolean;
  user: User | null;
  log: (record: SessionRecord) => void;
  replace: (store: LogStore) => void;
  importJson: (raw: string) => void;
  signOut: () => Promise<void>;
  refreshAuth: () => Promise<void>;
};

const GymContext = createContext<GymContextValue | null>(null);

export function GymProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<LogStore>({ version: 1, sessions: [] });
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const refreshAuth = useCallback(async () => {
    const supabase = createClient();
    if (!supabase) {
      setUser(null);
      return;
    }
    const { data } = await supabase.auth.getUser();
    setUser(data.user ?? null);
  }, []);

  useEffect(() => {
    const boot = window.setTimeout(() => {
      setStore(loadLog());
      setReady(true);
    }, 0);
    const supabase = createClient();
    if (!supabase) return () => window.clearTimeout(boot);
    const authT = window.setTimeout(() => {
      void refreshAuth();
    }, 0);
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      window.clearTimeout(boot);
      window.clearTimeout(authT);
      data.subscription.unsubscribe();
    };
  }, [refreshAuth]);

  useEffect(() => {
    if (!user) return;
    const supabase = createClient();
    if (!supabase) return;
    void (async () => {
      const local = loadLog();
      for (const rec of local.sessions) {
        if (rec.synced) continue;
        const id = await insertSession(supabase, user.id, rec);
        if (id) rec.synced = true;
      }
      saveLog(local);
      const cloud = await fetchSessions(supabase);
      const byKey = new Map<string, SessionRecord>();
      for (const s of [...cloud, ...local.sessions]) {
        const k = `${s.exerciseId}|${s.at}`;
        if (!byKey.has(k)) byKey.set(k, s);
      }
      const merged: LogStore = {
        version: 1,
        sessions: [...byKey.values()].sort((a, b) => (a.at < b.at ? 1 : -1)),
      };
      saveLog(merged);
      setStore(merged);
    })();
  }, [user]);

  const log = useCallback(
    (record: SessionRecord) => {
      if (!user) incrementGuestComplete();
      const next = addSession(record);
      setStore(next);
      if (user) {
        const supabase = createClient();
        if (supabase) {
          void insertSession(supabase, user.id, record).then((id) => {
            if (!id) return;
            const cur = loadLog();
            const hit = cur.sessions.find((s) => s.id === record.id);
            if (hit) hit.synced = true;
            saveLog(cur);
            setStore({ ...cur, sessions: [...cur.sessions] });
          });
        }
      }
    },
    [user],
  );

  const replace = useCallback((next: LogStore) => {
    saveLog(next);
    setStore(next);
  }, []);

  const importJson = useCallback((raw: string) => {
    setStore(importLogJson(raw));
  }, []);

  const signOut = useCallback(async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ store, ready, user, log, replace, importJson, signOut, refreshAuth }),
    [store, ready, user, log, replace, importJson, signOut, refreshAuth],
  );

  return <GymContext.Provider value={value}>{children}</GymContext.Provider>;
}

export function useGym() {
  const ctx = useContext(GymContext);
  if (!ctx) throw new Error("useGym outside provider");
  return ctx;
}
