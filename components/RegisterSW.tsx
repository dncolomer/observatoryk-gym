"use client";

import { useEffect } from "react";
import { withBase } from "@/lib/paths";

export function RegisterSW() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register(withBase("/sw.js"));
  }, []);
  return null;
}
