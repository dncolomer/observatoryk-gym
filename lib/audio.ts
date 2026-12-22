const MUSIC_KEY = "ok-gym-music";

type Cue = "start" | "step" | "complete";
type CountMark = 3 | 2 | 1 | "GO";

class GymAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private duckGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicOn = false;
  private built = false;
  private lfoTimer = 0;
  private pulseTimer = 0;
  private kickOsc: OscillatorNode | null = null;
  private kickGain: GainNode | null = null;

  isOn(): boolean {
    return this.musicOn;
  }

  private async ensure(): Promise<AudioContext> {
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }
    if (!this.built) this.buildGraph(this.ctx);
    return this.ctx;
  }

  private buildGraph(ctx: AudioContext) {
    this.master = ctx.createGain();
    this.master.gain.value = 0.22;
    this.master.connect(ctx.destination);

    this.duckGain = ctx.createGain();
    this.duckGain.gain.value = 1;
    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0;
    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.value = 0.55;

    this.musicGain.connect(this.duckGain);
    this.duckGain.connect(this.master);
    this.sfxGain.connect(this.master);

    const drone = this.makeDrone(ctx, 55, 0.22);
    const fifth = this.makeDrone(ctx, 82.5, 0.12);
    const shimmer = ctx.createOscillator();
    shimmer.type = "sine";
    shimmer.frequency.value = 660;
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.035;
    const shimmerFilter = ctx.createBiquadFilter();
    shimmerFilter.type = "highpass";
    shimmerFilter.frequency.value = 420;
    shimmer.connect(shimmerFilter);
    shimmerFilter.connect(shimmerGain);
    shimmerGain.connect(this.musicGain);
    shimmer.start();

    drone.connect(this.musicGain);
    fifth.connect(this.musicGain);

    const noise = this.makeNoise(ctx);
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = 240;
    noiseFilter.Q.value = 2.4;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.045;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.musicGain);

    this.kickGain = ctx.createGain();
    this.kickGain.gain.value = 0;
    this.kickOsc = ctx.createOscillator();
    this.kickOsc.type = "sine";
    this.kickOsc.frequency.value = 70;
    this.kickOsc.connect(this.kickGain);
    this.kickGain.connect(this.musicGain);
    this.kickOsc.start();

    const arp = ctx.createOscillator();
    arp.type = "triangle";
    const arpGain = ctx.createGain();
    arpGain.gain.value = 0;
    const arpFilter = ctx.createBiquadFilter();
    arpFilter.type = "lowpass";
    arpFilter.frequency.value = 1200;
    arp.connect(arpFilter);
    arpFilter.connect(arpGain);
    arpGain.connect(this.musicGain);
    arp.start();

    const notes = [220, 247, 277, 330, 370, 330, 277, 247];
    let i = 0;
    this.lfoTimer = window.setInterval(() => {
      if (!this.ctx || !this.musicOn) return;
      const t = this.ctx.currentTime;
      noiseFilter.frequency.setTargetAtTime(180 + Math.random() * 160, t, 0.2);
      shimmer.frequency.setTargetAtTime(620 + Math.random() * 80, t, 0.4);
    }, 900);

    this.pulseTimer = window.setInterval(() => {
      if (!this.ctx || !this.musicOn || !this.kickOsc || !this.kickGain) return;
      const t = this.ctx.currentTime;
      this.kickOsc.frequency.cancelScheduledValues(t);
      this.kickOsc.frequency.setValueAtTime(92, t);
      this.kickOsc.frequency.exponentialRampToValueAtTime(42, t + 0.18);
      this.kickGain.gain.cancelScheduledValues(t);
      this.kickGain.gain.setValueAtTime(0.16, t);
      this.kickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

      const n = notes[i % notes.length];
      i += 1;
      arp.frequency.setValueAtTime(n, t);
      arpGain.gain.cancelScheduledValues(t);
      arpGain.gain.setValueAtTime(0.0001, t);
      arpGain.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
      arpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    }, 480);

    this.built = true;
  }

  private makeDrone(ctx: AudioContext, freq: number, gain: number) {
    const a = ctx.createOscillator();
    const b = ctx.createOscillator();
    a.type = "sawtooth";
    b.type = "sawtooth";
    a.frequency.value = freq;
    b.frequency.value = freq * 1.003;
    const g = ctx.createGain();
    g.gain.value = gain;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 220;
    f.Q.value = 0.7;
    a.connect(f);
    b.connect(f);
    f.connect(g);
    a.start();
    b.start();
    return g;
  }

  private makeNoise(ctx: AudioContext) {
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.start();
    return src;
  }

  async toggleMusic(): Promise<boolean> {
    const ctx = await this.ensure();
    this.musicOn = !this.musicOn;
    const g = this.musicGain;
    if (g) {
      g.gain.cancelScheduledValues(ctx.currentTime);
      g.gain.setTargetAtTime(this.musicOn ? 1 : 0, ctx.currentTime, 0.12);
    }
    window.localStorage.setItem(MUSIC_KEY, this.musicOn ? "1" : "0");
    return this.musicOn;
  }

  setDuck(active: boolean) {
    if (!this.ctx || !this.duckGain) return;
    this.duckGain.gain.setTargetAtTime(active ? 0.18 : 1, this.ctx.currentTime, 0.12);
  }

  async cue(kind: Cue) {
    const ctx = await this.ensure();
    const now = ctx.currentTime;
    if (kind === "start") {
      this.blip(ctx, now, 392, 0.09);
      this.blip(ctx, now + 0.12, 523, 0.11);
    } else if (kind === "step") {
      this.blip(ctx, now, 660, 0.06, 0.08);
    } else {
      this.blip(ctx, now, 392, 0.12, 0.14);
      this.blip(ctx, now + 0.08, 494, 0.12, 0.16);
      this.blip(ctx, now + 0.16, 587, 0.14, 0.22);
      this.blip(ctx, now + 0.28, 784, 0.16, 0.32);
    }
  }

  async countdownPip(mark: CountMark) {
    if (!this.musicOn) return;
    const ctx = await this.ensure();
    const now = ctx.currentTime;
    if (mark === "GO") {
      this.blip(ctx, now, 523, 0.12, 0.16);
      this.blip(ctx, now + 0.08, 784, 0.16, 0.28);
      return;
    }
    const freq = mark === 3 ? 392 : mark === 2 ? 440 : 494;
    this.blip(ctx, now, freq, 0.11, 0.12);
  }

  private blip(
    ctx: AudioContext,
    at: number,
    freq: number,
    amp: number,
    dur = 0.18,
  ) {
    if (!this.sfxGain) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, at);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(amp, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g);
    g.connect(this.sfxGain);
    o.start(at);
    o.stop(at + dur + 0.02);
  }
}

export const gymAudio = new GymAudio();
