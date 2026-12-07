// Tira prints de cada pagina em 1440 e 390 de largura, rolando a pagina, e monta uma
// folha de contato por pagina em screenshots/ (fora do git). Uso:
//   node scripts/screenshots.mjs [baseUrl] [rota1 rota2 ...]
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const base = process.argv[2] ?? "http://localhost:3000";
const routes = process.argv.slice(3).length ? process.argv.slice(3) : ["/"];
const out = path.resolve(import.meta.dirname, "..", "screenshots");
fs.mkdirSync(out, { recursive: true });

const sizes = [
  { name: "desktop", width: 1440, height: 900, cols: 4, thumb: 480, mobile: false },
  { name: "mobile", width: 390, height: 844, cols: 8, thumb: 240, mobile: true },
];

const browser = await chromium.launch();
for (const s of sizes) {
  const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: 1, isMobile: s.mobile, hasTouch: s.mobile });
  await ctx.addInitScript(() => localStorage.setItem("coli_cookies", "aceito"));
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(2600);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const shots = [];
    const step = Math.round(s.height * 0.92);
    for (let y = 0; y < total && shots.length < 40; y += step) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(1500);
      shots.push(await page.screenshot({ type: "jpeg", quality: 70 }));
    }
    const th = Math.round((s.thumb * s.height) / s.width);
    const rows = Math.ceil(shots.length / s.cols);
    const tiles = await Promise.all(shots.map((b) => sharp(b).resize(s.thumb, th).toBuffer()));
    const name = `${route === "/" ? "home" : route.replace(/^\//, "").replace(/[/#]/g, "_")}-${s.name}`;
    await sharp({ create: { width: s.cols * (s.thumb + 6), height: rows * (th + 6), channels: 3, background: "#ff00aa" } })
      .composite(tiles.map((input, i) => ({ input, left: (i % s.cols) * (s.thumb + 6), top: Math.floor(i / s.cols) * (th + 6) })))
      .jpeg({ quality: 82 })
      .toFile(path.join(out, `${name}.jpg`));
    console.log(`${name}: ${shots.length} telas, altura ${total}px, sobra horizontal ${overflow}px${errors.length ? `, ERROS: ${errors.splice(0).slice(0, 3).join(" | ")}` : ""}`);
  }
  await ctx.close();
}
await browser.close();
