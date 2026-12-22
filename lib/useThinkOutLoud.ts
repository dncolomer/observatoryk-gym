"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type VoiceStatus =
  | "idle"
  | "requesting"
  | "live"
  | "denied"
  | "unsupported"
  | "quiet";

const SILENCE_MS = 9000;
const SPEAK_RMS = 0.045;

function getRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null;
}

export function useThinkOutLoud(opts: {
  active: boolean;
  quiet: boolean;
}) {
  const { active, quiet } = opts;
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [level, setLevel] = useState(0);
  const [bands, setBands] = useState<number[]>(() => Array(32).fill(0));
  const [speaking, setSpeaking] = useState(false);
  const [prompt, setPrompt] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [voiceActiveRatio, setVoiceActiveRatio] = useState(0);
  const [replayUrl, setReplayUrl] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const speakMsRef = useRef(0);
  const totalMsRef = useRef(0);
  const lastSpeakRef = useRef(0);
  const lastTickRef = useRef(0);
  const startedRef = useRef(false);

  const teardown = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    recRef.current?.abort();
    recRef.current = null;
    if (mediaRecRef.current && mediaRecRef.current.state !== "inactive") {
      try {
        mediaRecRef.current.stop();
      } catch {
        /* already stopped */
      }
    }
    mediaRecRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    void ctxRef.current?.close();
    ctxRef.current = null;
    startedRef.current = false;
  }, []);

  const stopAndFinalize = useCallback(() => {
    if (mediaRecRef.current && mediaRecRef.current.state !== "inactive") {
      try {
        mediaRecRef.current.stop();
      } catch {
        /* already stopped */
      }
    }
    recRef.current?.stop();
    const total = totalMsRef.current || 1;
    setVoiceActiveRatio(Math.min(1, speakMsRef.current / total));
  }, []);

  useEffect(() => {
    setSpeechSupported(!!getRecognitionCtor());
  }, []);

  useEffect(() => {
    if (!active || quiet) {
      if (quiet) setStatus("quiet");
      teardown();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("unsupported");
      return;
    }

    let cancelled = false;
    setStatus("requesting");

    const start = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
          },
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        const ctx = new AudioContext();
        ctxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        source.connect(analyser);
        const time = new Uint8Array(analyser.fftSize);
        const freq = new Uint8Array(analyser.frequencyBinCount);
        speakMsRef.current = 0;
        totalMsRef.current = 0;
        lastSpeakRef.current = performance.now();
        lastTickRef.current = performance.now();
        startedRef.current = true;
        setStatus("live");
        setPrompt(false);

        const loop = () => {
          analyser.getByteTimeDomainData(time);
          analyser.getByteFrequencyData(freq);
          let sum = 0;
          for (let i = 0; i < time.length; i++) {
            const v = (time[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / time.length);
          const now = performance.now();
          const dt = now - lastTickRef.current;
          lastTickRef.current = now;
          totalMsRef.current += dt;
          const isSpeak = rms > SPEAK_RMS;
          if (isSpeak) {
            speakMsRef.current += dt;
            lastSpeakRef.current = now;
            setPrompt(false);
          } else if (now - lastSpeakRef.current > SILENCE_MS) {
            setPrompt(true);
          }
          setSpeaking(isSpeak);
          setLevel(Math.min(1, rms * 6));
          const step = Math.floor(freq.length / 32);
          const next: number[] = [];
          for (let i = 0; i < 32; i++) {
            next.push(freq[i * step] / 255);
          }
          setBands(next);
          setVoiceActiveRatio(
            Math.min(1, speakMsRef.current / (totalMsRef.current || 1)),
          );
          rafRef.current = requestAnimationFrame(loop);
        };
        rafRef.current = requestAnimationFrame(loop);

        chunksRef.current = [];
        const mime = MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "";
        try {
          const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
          mediaRecRef.current = rec;
          rec.ondataavailable = (e) => {
            if (e.data.size) chunksRef.current.push(e.data);
          };
          rec.onstop = () => {
            if (!chunksRef.current.length) return;
            const blob = new Blob(chunksRef.current, {
              type: rec.mimeType || "audio/webm",
            });
            const url = URL.createObjectURL(blob);
            setReplayUrl((prev) => {
              if (prev) URL.revokeObjectURL(prev);
              return url;
            });
          };
          rec.start(1000);
        } catch {
          /* recording optional */
        }

        const Ctor = getRecognitionCtor();
        if (Ctor) {
          const recognition = new Ctor();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-US";
          recognition.onresult = (ev) => {
            let out = "";
            for (let i = 0; i < ev.results.length; i++) {
              out += ev.results[i][0].transcript;
              if (ev.results[i].isFinal) out += " ";
            }
            setTranscript(out.trim());
          };
          recognition.onend = () => {
            if (!cancelled && startedRef.current) {
              try {
                recognition.start();
              } catch {
                /* restart race */
              }
            }
          };
          recRef.current = recognition;
          try {
            recognition.start();
          } catch {
            /* already started */
          }
        }
      } catch {
        if (!cancelled) setStatus("denied");
      }
    };

    void start();
    return () => {
      cancelled = true;
      teardown();
    };
  }, [active, quiet, teardown]);

  useEffect(() => {
    return () => {
      if (replayUrl) URL.revokeObjectURL(replayUrl);
    };
  }, [replayUrl]);

  return {
    status,
    level,
    bands,
    speaking,
    prompt,
    transcript,
    setTranscript,
    voiceActiveRatio,
    replayUrl,
    speechSupported,
    stopAndFinalize,
  };
}
