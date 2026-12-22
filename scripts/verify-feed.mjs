import { chromium } from "playwright";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000";

async function checkPhone(page, label) {
  const log = [];
  const slides = await page.locator("[data-feed-slide]").count();
  if (slides !== 50) throw new Error(`${label}: slides ${slides} !== 50`);
  log.push("slides=50");

  const counts = await page.evaluate(() => {
    const els = [...document.querySelectorAll("[data-feed-slide]")];
    const by = { systems: 0, decomposition: 0, rebuild: 0, fermi: 0 };
    for (const el of els) by[el.dataset.lift] += 1;
    return by;
  });
  if (
    counts.systems !== 13 ||
    counts.decomposition !== 13 ||
    counts.rebuild !== 12 ||
    counts.fermi !== 12
  ) {
    throw new Error(`${label}: lift mix ${JSON.stringify(counts)}`);
  }
  log.push("mix 13/13/12/12");

  const radii = await page.evaluate(() =>
    [...document.querySelectorAll("button, a.btn-primary, .btn-primary, .pill, .pill-on")]
      .map((el) => getComputedStyle(el).borderRadius)
      .filter((v) => v && v !== "0px"),
  );
  if (radii.length) throw new Error(`${label}: rounded controls ${radii.slice(0, 8)}`);
  log.push("border-radius 0px");

  await page.locator("text=Systems Tracing").first().waitFor();
  const title = await page.locator("h1").first().innerText();
  log.push(`badge+title ${title}`);

  await page.getByRole("button", { name: "Stats" }).first().click();
  const analytics = page.locator("[data-analytics=thinking]");
  await analytics.waitFor();
  const overflow = await page.evaluate(() => ({
    inner: window.innerHeight,
    overlay: document.querySelector("[data-analytics=thinking]")?.scrollHeight ?? 0,
  }));
  if (overflow.overlay > overflow.inner + 1) {
    throw new Error(`${label}: analytics overflow ${JSON.stringify(overflow)}`);
  }
  await analytics.getByText("By exercise type").waitFor();
  await analytics.getByText("Decomposition").waitFor();
  await analytics.getByText("Export JSON").waitFor();
  log.push(`stats overlay ok overlayH=${overflow.overlay} inner=${overflow.inner}`);
  await analytics.getByLabel("Close stats").click();

  await page.getByRole("link", { name: "Start" }).first().click({ force: true });
  await page.waitForTimeout(2800);
  const inputs = await page.evaluate(
    () =>
      [...document.querySelectorAll("input, textarea")].filter(
        (el) => el.type !== "hidden" && el.type !== "file",
      ).length,
  );
  if (inputs !== 0) throw new Error(`${label}: found ${inputs} inputs in drill`);
  const drillOverflow = await page.evaluate(() => ({
    inner: window.innerHeight,
    scroll: document.documentElement.scrollHeight,
  }));
  if (drillOverflow.scroll > drillOverflow.inner + 2) {
    throw new Error(`${label}: drill overflow ${JSON.stringify(drillOverflow)}`);
  }
  log.push("drill no inputs, no overflow");
  return log;
}

const browser = await chromium.launch({ headless: true });
const results = [];

for (const size of [
  { w: 390, h: 844 },
  { w: 375, h: 667 },
]) {
  const ctx = await browser.newContext({
    viewport: { width: size.w, height: size.h },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  const log = await checkPhone(page, `${size.w}x${size.h}`);
  results.push({ size, log });
  await ctx.close();
}

const desk = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await desk.newPage();
await page.goto(BASE, { waitUntil: "networkidle" });
const qr = await page.getByLabel(/QR code/i).count();
const heading = await page.getByText("Thinking Gym is built for your phone").count();
if (!qr || !heading) throw new Error("1280x800 missing QR gate");
results.push({ size: { w: 1280, h: 800 }, log: [`QR gate qr=${qr}`] });
await desk.close();
await browser.close();

console.log(JSON.stringify(results, null, 2));
console.log("VERIFY_OK");
