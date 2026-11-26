// בונה תצוגה מקדימה סטטית של דף אחד, לפרסום כקישור לצפייה.
// הרצה: node scripts/build-preview.mjs <נתיב הדף, למשל start>
// התוצאה ב-preview/: index.html והנכסים לצידו בנתיבים יחסיים.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const route = (process.argv[2] ?? "").replace(/^\/|\/$/g, "");
const hold = join(root, ".preview-hold");
const out = join(root, "out");
const preview = join(root, "preview");
// קבצים שמייצרים נתיב דינמי ולכן שוברים את הייצוא הסטטי
const DYNAMIC = ["robots.ts", "sitemap.ts", "manifest.ts"];

const sh = (cmd, args) => execFileSync(cmd, args, { cwd: root, stdio: "inherit" });
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

mkdirSync(hold, { recursive: true });
const moved = [];
for (const f of DYNAMIC) {
  const from = join(root, "src/app", f);
  if (existsSync(from)) { renameSync(from, join(hold, f)); moved.push(f); }
}
const cfg = join(root, "next.config.ts");
const saved = readFileSync(cfg, "utf8");

try {
  writeFileSync(cfg, readFileSync(join(root, "next.config.export.ts"), "utf8"));
  rmSync(out, { recursive: true, force: true });
  sh("npx", ["next", "build"]);
} finally {
  writeFileSync(cfg, saved);
  for (const f of moved) renameSync(join(hold, f), join(root, "src/app", f));
  rmSync(hold, { recursive: true, force: true });
}

const page = join(out, route, "index.html");
if (!existsSync(page)) throw new Error(`לא נמצא דף מיוצא ב-${page}`);

rmSync(preview, { recursive: true, force: true });
mkdirSync(preview, { recursive: true });
// הארטיפקט אינו מגיש נתיב שמתחיל ב-_next, ואינו מגיש נתיב מוחלט
cpSync(join(out, "_next"), join(preview, "assets"), { recursive: true });
if (existsSync(join(out, "og"))) cpSync(join(out, "og"), join(preview, "og"), { recursive: true });

// מקטע שנשמר בקידוד פגום שובר את הפרסום. מסירים אותו ואת התגית שלו.
let html = readFileSync(page, "utf8");
for (const f of walk(join(preview, "assets"))) {
  // \u05E8\u05E7 \u05E7\u05D5\u05D3. \u05D2\u05D5\u05E4\u05DF \u05D0\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05DD \u05D1\u05D9\u05E0\u05D0\u05E8\u05D9\u05D9\u05DD, \u05D5\u05D1\u05D3\u05D9\u05E7\u05EA \u05D8\u05E7\u05E1\u05D8 \u05E2\u05DC\u05D9\u05D4\u05DD \u05EA\u05DE\u05D9\u05D3 \u05EA\u05D9\u05DB\u05E9\u05DC
  if (!f.endsWith(".js")) continue;
  if (readFileSync(f, "utf8").includes("\uFFFD")) {
    const name = f.slice(join(preview, "assets").length + 1).replaceAll("\\", "/");
    html = html.replace(new RegExp(`<script[^>]*/_next/${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^>]*></script>`, "g"), "");
    rmSync(f);
    console.log(`הוסר מקטע עם קידוד פגום: ${name}`);
  }
}

// גם הקוד והעיצוב מרכיבים כתובות מ-_next, ולכן צריך להסב גם אותם.
// קובץ js נטען מול המסמך, וקובץ css פותר כתובות מול עצמו.
for (const f of walk(join(preview, "assets"))) {
  const to = f.endsWith(".js") ? "assets/" : f.endsWith(".css") ? "../../" : null;
  if (!to) continue;
  const text = readFileSync(f, "utf8");
  if (text.includes("/_next/")) writeFileSync(f, text.replaceAll("/_next/", to));
}

writeFileSync(join(preview, "index.html"), html.replaceAll("/_next/", "assets/"));
console.log(`התצוגה המקדימה של /${route} מוכנה ב-preview/`);
