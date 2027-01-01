// Renders product images from src/lib/models.ts with headless Chromium.
// Needs: pip install playwright && python -m playwright install chromium (or npm i -D playwright)
import { build } from "esbuild";
import { writeFileSync, mkdirSync } from "node:fs";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");

const out = await build({ entryPoints: ["scripts/scene.ts"], bundle: true, write: false, format: "iife" });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error(e.message));
await page.setContent("<body></body>");
await page.addScriptTag({ content: out.outputFiles[0].text });
mkdirSync("public/images", { recursive: true });
for (const name of await page.evaluate(() => window.names)) {
  const wide = name === "collection" || name === "experience";
  const url = await page.evaluate(([n, w, h]) => window.render(n, w, h), [name, wide ? 1400 : 900, wide ? 1100 : 900]);
  writeFileSync(`public/images/${name}.webp`, Buffer.from(url.split(",")[1], "base64"));
  console.log(name);
}
await browser.close();
