"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { addSession, importLogJson, loadLog, saveLog } from "@/lib/storage";
import type { LogStore, SessionRecord } from "@/lib/types";

type GymContextValue = {
  store: LogStore;
  ready: boolean;
  log: (record: SessionRecord) => void;
  replace: (store: LogStore) => void;
  importJson: (raw: string) => void;
};

const GymContext = createContext<GymContextValue | null>(null);

export function GymProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<LogStore>({ version: 1, sessions: [] });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setStore(loadLog());
    setReady(true);
  }, []);

  const log = useCallback((record: SessionRecord) => {
    setStore(addSession(record));
  }, []);

  const replace = useCallback((next: LogStore) => {
    saveLog(next);
    setStore(next);
  }, []);

  const importJson = useCallback((raw: string) => {
    setStore(importLogJson(raw));
  }, []);

  const value = useMemo(
    () => ({ store, ready, log, replace, importJson }),
    [store, ready, log, replace, importJson],
  );

  return <GymContext.Provider value={value}>{children}</GymContext.Provider>;
}

export function useGym() {
  const ctx = useContext(GymContext);
  if (!ctx) throw new Error("useGym outside provider");
  return ctx;
}
