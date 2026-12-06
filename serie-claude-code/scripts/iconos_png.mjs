#!/usr/bin/env node
/**
 * Exporta cada icono de la serie (src/master/IconoSuelto.tsx) a PNG transparente en public/iconos/ y, con
 * scripts/iconos_muestrario.py, recorta los bordes y rehace public/iconos/_muestrario.png.
 *
 *   node scripts/iconos_png.mjs            (todos)
 *   node scripts/iconos_png.mjs llave web  (solo esos)
 */
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME_LOCAL = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browserExecutable = process.env.REMOTION_CHROME ?? (fs.existsSync(CHROME_LOCAL) ? CHROME_LOCAL : undefined);
const fuente = fs.readFileSync(path.join(ROOT, "src/master/IconoSuelto.tsx"), "utf8");
const bloque = fuente.slice(fuente.indexOf("export const ICONOS"));
const todos = [...bloque.matchAll(/^\s+"?([a-z-]+)"?: </gm)].map((m) => m[1]);
const nombres = process.argv.length > 2 ? process.argv.slice(2) : todos;
const OUT = path.join(ROOT, "public", "iconos");

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), rspack: true });
const browser = await openBrowser("chrome", { browserExecutable });
for (const nombre of nombres) {
  const composition = await selectComposition({ serveUrl, id: "Icono", inputProps: { nombre }, puppeteerInstance: browser, logLevel: "warn" });
  const output = path.join(OUT, `${nombre}.png`);
  await renderStill({ serveUrl, composition, inputProps: { nombre }, frame: 0, output, imageFormat: "png", scale: 2, puppeteerInstance: browser, logLevel: "warn" });
  console.log(path.relative(ROOT, output));
}
await browser.close({ silent: true });
execFileSync("python3", [path.join(ROOT, "scripts/iconos_muestrario.py"), ...nombres.map((n) => path.join(OUT, `${n}.png`))], { stdio: "inherit" });
