"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TICK_MS = 100;
const GRACE_MS = 1000;
const DRAIN_MS = 9000;
const REFILL = 10;
const SPEAK_RMS = 0.038;

export function useEnergyVoice(opts: {
  active: boolean;
  voiceOn: boolean;
  onFail: () => void;
}) {
  const { active, voiceOn, onFail } = opts;
  const [energy, setEnergy] = useState(100);
  const [talkingPct, setTalkingPct] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [denied, setDenied] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const failedRef = useRef(false);
  const talkingTicks = useRef(0);
  const totalTicks = useRef(0);
  const lastSpeak = useRef(0);
  const energyRef = useRef(100);
  const onFailRef = useRef(onFail);

  useEffect(() => {
    onFailRef.current = onFail;
  }, [onFail]);

  const teardown = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    void ctxRef.current?.close();
    ctxRef.current = null;
    analyserRef.current = null;
  }, []);

  const stopAndFinalize = useCallback(() => {
    const total = totalTicks.current || 1;
    setTalkingPct(Math.round((talkingTicks.current / total) * 100));
    teardown();
  }, [teardown]);

  useEffect(() => {
    if (!active || !voiceOn) {
      teardown();
      return;
    }
    failedRef.current = false;
    talkingTicks.current = 0;
    totalTicks.current = 0;
    energyRef.current = 100;
    lastSpeak.current = Date.now();
    const id = window.setTimeout(() => {
      setEnergy(100);
      setDenied(false);
    }, 0);

    let cancelled = false;
    let timer = 0;

    const start = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        const ctx = new AudioContext();
        ctxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 2048;
        source.connect(analyser);
        analyserRef.current = analyser;
        const data = new Float32Array(analyser.fftSize);

        const tick = () => {
          if (failedRef.current) return;
          analyser.getFloatTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
          const rms = Math.sqrt(sum / data.length);
          const now = Date.now();
          const isSpeak = rms >= SPEAK_RMS;
          setSpeaking(isSpeak);
          totalTicks.current += 1;
          if (isSpeak) {
            talkingTicks.current += 1;
            lastSpeak.current = now;
            energyRef.current = Math.min(100, energyRef.current + REFILL);
          } else if (now - lastSpeak.current > GRACE_MS) {
            energyRef.current -= (100 * TICK_MS) / DRAIN_MS;
          }
          if (energyRef.current <= 0) {
            energyRef.current = 0;
            setEnergy(0);
            failedRef.current = true;
            teardown();
            onFailRef.current();
            return;
          }
          setEnergy(energyRef.current);
          setTalkingPct(Math.round((talkingTicks.current / totalTicks.current) * 100));
        };

        timer = window.setInterval(tick, TICK_MS);
      } catch {
        if (!cancelled) setDenied(true);
      }
    };

    void start();
    return () => {
      cancelled = true;
      window.clearTimeout(id);
      window.clearInterval(timer);
      teardown();
    };
  }, [active, voiceOn, teardown]);

  useEffect(() => {
    if (denied && active && voiceOn) onFailRef.current();
  }, [denied, active, voiceOn]);

  return { energy, talkingPct, speaking, denied, stopAndFinalize };
}
