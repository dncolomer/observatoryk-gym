"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import QRCode from "qrcode";

const PREVIEW_KEY = "ok-gym-phone-preview";

export function PhoneGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [desktop, setDesktop] = useState(false);
  const [preview, setPreview] = useState(false);
  const [href, setHref] = useState("");
  const [svg, setSvg] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    mq.addEventListener("change", sync);
    const t = window.setTimeout(() => {
      sync();
      setPreview(window.sessionStorage.getItem(PREVIEW_KEY) === "1");
    }, 0);
    return () => {
      mq.removeEventListener("change", sync);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setHref(window.location.href), 0);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!href) return;
    void QRCode.toString(href, {
      type: "svg",
      margin: 1,
      width: 240,
      color: { dark: "#9dd9ff", light: "#04080f" },
    }).then(setSvg);
  }, [href]);

  const openPreview = () => {
    window.sessionStorage.setItem(PREVIEW_KEY, "1");
    setPreview(true);
  };

  const closePreview = () => {
    window.sessionStorage.removeItem(PREVIEW_KEY);
    setPreview(false);
  };

  if (!desktop) return <>{children}</>;

  if (!preview) {
    return (
      <div className="relative flex h-dvh max-h-dvh flex-col items-center justify-center overflow-hidden bg-[#04080f] px-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(720px_420px_at_50%_-10%,rgba(77,166,255,0.18),transparent_65%)]" />
        <div className="relative flex max-w-lg flex-col items-center text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-light">
            Observatory-K
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#f2f7ff] sm:text-4xl">
            Thinking Gym is built for your phone
          </h1>
          <p className="mt-3 text-base leading-snug text-muted">
            Thumb gestures and thinking out loud. Scan to open on mobile.
          </p>
          <div
            className="mt-8 h-[240px] w-[240px] overflow-hidden rounded-none border border-[#5aaeff]/40 bg-[#04080f] p-2"
            dangerouslySetInnerHTML={{ __html: svg }}
            aria-label="QR code to open this page on your phone"
          />
        </div>
        <button
          type="button"
          onClick={openPreview}
          className="relative mt-10 min-h-12 text-sm text-muted underline underline-offset-4 hover:text-text"
        >
          Open phone preview here anyway
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-dvh max-h-dvh flex-col items-center justify-center overflow-hidden bg-[#02050a]">
      <div
        className="relative w-[390px] overflow-hidden rounded-[32px] border border-[rgba(124,200,255,0.28)] bg-[#04080f] shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
        style={{ height: "min(844px, calc(100dvh - 48px))", ["--gym-h" as string]: "100%" }}
      >
        {children}
      </div>
      <button
        type="button"
        onClick={closePreview}
        className="mt-2 min-h-10 px-3 text-xs text-muted hover:text-text"
      >
        Back to QR
      </button>
    </div>
  );
}
