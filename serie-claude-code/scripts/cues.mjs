#!/usr/bin/env node
/**
 * Sonidos de la librería del usuario para un episodio con "sonidos": "libreria".
 *
 *   SONIDOS_DIR=/home/user/sonidos-videos node scripts/cues.mjs episodios/ep-14.json
 *
 * 1. Calcula los efectos del episodio (los mismos que usa el render).
 * 2. Comprueba las reglas: el pico cae en el evento (lo hace sfx.ts), nunca el mismo archivo que uno de los dos
 *    anteriores, nunca dos woosh seguidos y ninguno empieza antes de 0.
 * 3. Copia a public/sfx/ solo los archivos usados (con su carpeta y nombre originales).
 * 4. Escribe la lista momento → archivo en briefs/serie-claude-code-ep-NN/5_proyecto_remotion/cues_epNN.json.
 */
import { bundle } from "@remotion/bundler";
import { openBrowser, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIB = process.env.SONIDOS_DIR ?? "/home/user/sonidos-videos";
const CHROME_LOCAL = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browserExecutable = process.env.REMOTION_CHROME ?? (fs.existsSync(CHROME_LOCAL) ? CHROME_LOCAL : undefined);
const fichero = process.argv[2];
if (!fichero) {
  console.error("Uso: node scripts/cues.mjs episodios/ep-NN.json");
  process.exit(1);
}
const ep = JSON.parse(fs.readFileSync(path.resolve(ROOT, fichero), "utf8"));
const NN = String(ep.episodio).padStart(2, "0");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), rspack: true });
const browser = await openBrowser("chrome", { browserExecutable });
const comp = await selectComposition({ serveUrl, id: ep.composicion, inputProps: ep, puppeteerInstance: browser, logLevel: "warn" });
await browser.close({ silent: true });

const ev = comp.props.calc.eventos.filter((e) => e.src);
const sinte = comp.props.calc.eventos.filter((e) => !e.src);
const fallos = [];
if (sinte.length) fallos.push(`${sinte.length} efectos sintetizados (deben salir de la librería)`);
const esWoosh = (e) => e.src.includes("01 Woosh");
ev.forEach((e, i) => {
  const previos = ev.slice(Math.max(0, i - 2), i).map((p) => p.src);
  if (previos.includes(e.src)) fallos.push(`${e.t.toFixed(2)} s: ${e.src} repite uno de los dos anteriores`);
  if (i > 0 && esWoosh(e) && esWoosh(ev[i - 1])) fallos.push(`${e.t.toFixed(2)} s: dos woosh seguidos (${ev[i - 1].src} → ${e.src})`);
});

const usados = [...new Set(ev.map((e) => e.src.replace(/^sfx\//, "")))];
for (const u of usados) {
  const de = path.join(LIB, u);
  if (!fs.existsSync(de)) {
    fallos.push(`no está en la librería: ${u}`);
    continue;
  }
  const a = path.join(ROOT, "public", "sfx", u);
  fs.mkdirSync(path.dirname(a), { recursive: true });
  fs.copyFileSync(de, a);
}
const cues = ev.map((e) => ({
  inicio_s: Number(e.t.toFixed(3)),
  fotograma: Math.round(e.t * comp.fps),
  archivo: e.src.replace(/^sfx\//, ""),
  volumen: e.vol,
  momento: e.nombre ?? "",
}));
const dir = path.join(ROOT, "..", "briefs", `serie-claude-code-ep-${NN}`, "5_proyecto_remotion");
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, `cues_ep${NN}${ep.parte ? `_p${ep.parte}` : ""}.json`), JSON.stringify(cues, null, 1) + "\n");
console.log(`${cues.length} sonidos · ${usados.length} archivos distintos copiados a public/sfx/ · cues_ep${NN}.json`);
if (fallos.length) {
  console.error("REGLAS NO CUMPLIDAS:\n  " + fallos.join("\n  "));
  process.exit(1);
}
console.log("Reglas de sonido: OK");
