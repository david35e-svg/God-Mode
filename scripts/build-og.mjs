// מייצר תמונת שיתוף לכל יעד אל public/og/<id>.png
// הרצה: node --experimental-strip-types scripts/build-og.mjs
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { DESTINATIONS, ORIGIN, eventsFor, spotsFor } from "../src/data/content.ts";

// playwright אינו תלות של הפרויקט: התמונות מיוצרות פעם אחת ונשמרות בריפו
let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error("צריך playwright כדי לייצר את התמונות: npx playwright install chromium");
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const fonts = join(root, "src/app/fonts");
const out = join(root, "public/og");
const W = 1200;
const H = 630;
const LIMIT = 120 * 1024;

// הנוסחה מופיעה גם ב-src/lib/geo.ts, שתלוי בכינוי נתיב שאינו זמין לסקריפט
const distanceKm = (a, b) => {
  const r = (d) => (d * Math.PI) / 180;
  const dLat = r(b.lat - a.lat);
  const dLon = r(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
};

const font = (file) => `url(data:font/woff2;base64,${readFileSync(join(fonts, file)).toString("base64")})`;
const faces = `
@font-face { font-family: Display; font-weight: 900; src: ${font("heebo-hebrew-900-normal.woff2")}; }
@font-face { font-family: Mono; font-weight: 500; src: ${font("ibm-plex-mono-latin-500-normal.woff2")}; }
@font-face { font-family: Body; font-weight: 600; src: ${font("ibm-plex-sans-hebrew-hebrew-600-normal.woff2")}; }`;

const page = (d) => {
  const km = distanceKm(ORIGIN, d).toLocaleString("en-US");
  const spots = String(spotsFor(d.id).length).padStart(2, "0");
  // יעד בלי אירועים מקבל במקומם את מספר הימים המומלץ, כדי שלא יוצג אפס
  const n = eventsFor(d.id).length;
  const second = n ? { label: "אירועים", value: String(n).padStart(2, "0") }
                   : { label: "ימים מומלצים", value: String(d.minDays).padStart(2, "0") };
  return `<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><style>
${faces}
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; overflow: hidden; background: #060911; color: #eef2fb;
  font-family: Body, sans-serif; position: relative; }
.glow { position: absolute; inset: -30% -20% auto auto; width: 820px; height: 820px;
  background: radial-gradient(circle, ${d.accent}44, transparent 68%); }
.scan { position: absolute; inset: 0; opacity: .5;
  background: repeating-linear-gradient(to bottom, #ffffff0a 0 1px, transparent 1px 4px); }
.frame { position: absolute; inset: 40px; box-shadow: inset 0 0 0 2px #ffffff14;
  clip-path: polygon(0 26px, 26px 0, 100% 0, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0 100%); }
.bar { position: absolute; top: 40px; bottom: 40px; right: 40px; width: 10px; background: ${d.accent}; }
.in { position: absolute; inset: 40px; padding: 52px 74px 48px; display: grid;
  grid-template-rows: auto 1fr auto; }
.kick { font-family: Mono, monospace; font-size: 24px; letter-spacing: .34em; color: #8b97b5; }
.title { align-self: center; }
h1 { font-family: Display, sans-serif; font-weight: 900; font-size: 158px; line-height: .9; letter-spacing: -.025em; }
.en { font-family: Mono, monospace; font-size: 34px; letter-spacing: .1em; color: ${d.accent}; margin-top: 18px; }
.row { display: flex; justify-content: space-between; align-items: flex-end; }
.g dt { font-size: 20px; color: #8b97b5; letter-spacing: .05em; }
.g dd { font-family: Mono, monospace; font-size: 52px; line-height: 1.05; margin-top: 4px; }
.g dd small { font-family: Body, sans-serif; font-size: 21px; color: #8b97b5; margin-inline-start: 8px; }
.route { position: absolute; left: 74px; top: 156px; width: 288px; height: 178px; }
.route text { font-family: Mono, monospace; font-size: 22px; letter-spacing: .12em; fill: #8b97b5; }
</style>
<div class="glow"></div><div class="scan"></div><div class="frame"></div><div class="bar"></div>
<svg class="route" viewBox="0 0 318 196" fill="none" aria-hidden="true">
  <path d="M26 158 C 96 48, 206 36, 284 74" stroke="${d.accent}" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="9 8"/>
  <circle cx="26" cy="158" r="6" fill="#8b97b5"/>
  <circle cx="284" cy="74" r="9" fill="${d.accent}"/>
  <circle cx="284" cy="74" r="20" fill="${d.accent}" fill-opacity=".18"/>
  <text x="26" y="191" text-anchor="middle">${ORIGIN.iata}</text>
  <text x="284" y="40" text-anchor="middle" fill="${d.accent}">${d.iata.toUpperCase()}</text>
</svg>
<div class="in">
  <p class="kick">GOD MODE TRAVELER</p>
  <div class="title">
    <h1>${d.name}</h1>
    <p class="en"><span dir="ltr">${d.nameEn}</span></p>
  </div>
  <dl class="row">
    <div class="g"><dt>מקומות</dt><dd>${spots}</dd></div>
    <div class="g"><dt>${second.label}</dt><dd>${second.value}</dd></div>
    <div class="g"><dt>מתל אביב</dt><dd>${km}<small>ק״מ</small></dd></div>
  </dl>
</div></html>`;
};

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const heavy = [];
for (const d of DESTINATIONS) {
  await tab.setContent(page(d), { waitUntil: "load" });
  await tab.evaluate(() => document.fonts.ready);
  // JPEG ולא PNG: רקע כהה עם סריקות וזוהר לא נדחס ב-PNG ומגיע למעל 300KB
  const file = join(out, `${d.id}.jpg`);
  await tab.screenshot({ path: file, type: "jpeg", quality: 90 });
  const size = statSync(file).size;
  if (size > LIMIT) heavy.push(`${d.id}.jpg ${(size / 1024).toFixed(0)}KB`);
  console.log(`${d.id}.jpg  ${(size / 1024).toFixed(0)}KB`);
}
await browser.close();
if (heavy.length) {
  console.error(`חורגים מ-${LIMIT / 1024}KB: ${heavy.join(", ")}`);
  process.exit(1);
}
writeFileSync(join(out, ".gitkeep"), "");
console.log(`${DESTINATIONS.length} תמונות ב-public/og/`);
