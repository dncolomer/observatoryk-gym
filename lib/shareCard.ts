export type CompleteCardInput = {
  category: string;
  title: string;
  duration: string;
  voiceLine: string | null;
  streak: number;
};

export type AnalyticsCardInput = {
  totalReps: number;
  streak: number;
  voiceReps: number;
  avgTalk: number;
  bars: { label: string; share: number }[];
};

function paintBase(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "#04080f";
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "rgba(77,166,255,0.22)");
  g.addColorStop(1, "rgba(4,8,15,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(90,174,255,0.45)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);
}

function footer(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "#9dd9ff";
  ctx.font = "600 28px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("observatory-k.com", 56, h - 48);
}

export function drawCompleteCard(input: CompleteCardInput): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 675;
  const ctx = c.getContext("2d")!;
  paintBase(ctx, 1200, 675);
  ctx.fillStyle = "#7cc8ff";
  ctx.font = "700 22px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(input.category.toUpperCase(), 56, 86);
  ctx.fillStyle = "#f2f7ff";
  ctx.font = "700 56px ui-sans-serif, system-ui, sans-serif";
  wrap(ctx, input.title, 56, 170, 1080, 64);
  ctx.font = "500 32px ui-sans-serif, system-ui, sans-serif";
  ctx.fillStyle = "#d7e6f8";
  ctx.fillText(`${input.duration}   ·   ${input.streak} day streak`, 56, 430);
  if (input.voiceLine) {
    ctx.fillStyle = "#9dd9ff";
    ctx.fillText(input.voiceLine, 56, 490);
  }
  footer(ctx, 1200, 675);
  return c;
}

export function drawAnalyticsCard(input: AnalyticsCardInput): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 675;
  const ctx = c.getContext("2d")!;
  paintBase(ctx, 1200, 675);
  ctx.fillStyle = "#7cc8ff";
  ctx.font = "700 22px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("THINKING ANALYTICS", 56, 86);
  ctx.fillStyle = "#f2f7ff";
  ctx.font = "700 52px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(`${input.totalReps} reps   ·   ${input.streak} day streak`, 56, 170);
  ctx.font = "500 30px ui-sans-serif, system-ui, sans-serif";
  ctx.fillStyle = "#9dd9ff";
  ctx.fillText(
    `Think Out Loud ${input.voiceReps}  ·  ${input.avgTalk}% avg talking`,
    56,
    230,
  );
  input.bars.forEach((b, i) => {
    const y = 300 + i * 58;
    ctx.fillStyle = "#d7e6f8";
    ctx.font = "600 22px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(b.label, 56, y);
    ctx.strokeStyle = "rgba(90,174,255,0.45)";
    ctx.strokeRect(420, y - 22, 700, 22);
    ctx.fillStyle = "#4da6ff";
    ctx.fillRect(420, y - 22, Math.max(8, (700 * b.share) / 100), 22);
  });
  footer(ctx, 1200, 675);
  return c;
}

function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  max: number,
  lh: number,
) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > max) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
}

export async function canvasToFile(canvas: HTMLCanvasElement, name: string): Promise<File> {
  const blob = await new Promise<Blob>((resolve) =>
    canvas.toBlob((b) => resolve(b!), "image/png"),
  );
  return new File([blob], name, { type: "image/png" });
}

export function tweetIntent(text: string): string {
  return `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;
}
