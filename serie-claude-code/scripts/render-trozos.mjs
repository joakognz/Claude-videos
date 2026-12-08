/**
 * Render final por trozos (para máquinas lentas o sesiones que cortan los procesos largos). Mismo resultado que
 * render-lote.mjs: vídeo por trozos sin audio, audio entero aparte, se unen sin recomprimir y se pasa el limitador.
 *
 *   node scripts/render-trozos.mjs episodios/ep-NN.json <desde> <hasta>   → renderiza los fotogramas [desde, hasta)
 *                                                                           en trozos de TROZO fotogramas (300)
 *   node scripts/render-trozos.mjs episodios/ep-NN.json unir              → audio + unión → out/claude-code-ep-NN.mp4
 *   node scripts/render-trozos.mjs episodios/ep-NN.json estado            → qué trozos faltan
 * Los trozos ya hechos se saltan. Variables: CONCURRENCIA (núcleos), CRF (18), TROZO (300), LIMITE_S (no empieza
 * un trozo nuevo pasado ese tiempo).
 */
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, selectComposition } from "@remotion/renderer";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME_LOCAL = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browserExecutable = process.env.REMOTION_CHROME ?? (fs.existsSync(CHROME_LOCAL) ? CHROME_LOCAL : undefined);
const [fichero, a1, a2] = process.argv.slice(2);
const ep = JSON.parse(fs.readFileSync(path.resolve(ROOT, fichero), "utf8"));
const nombre = `claude-code-ep-${String(ep.episodio).padStart(2, "0")}${ep.parte ? `-p${ep.parte}` : ""}`;
const DIR = path.join(ROOT, "out", "trozos", nombre);
fs.mkdirSync(DIR, { recursive: true });
const TROZO = Number(process.env.TROZO ?? 300);
const crf = Number(process.env.CRF ?? 18);
const concurrency = Number(process.env.CONCURRENCIA ?? os.cpus().length);

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), rspack: true });
const browser = await openBrowser("chrome", { browserExecutable });
const composition = await selectComposition({ serveUrl, id: ep.composicion ?? "Episodio", inputProps: ep, puppeteerInstance: browser, logLevel: "warn" });
const N = composition.durationInFrames;
const trozos = [];
for (let a = 0; a < N; a += TROZO) trozos.push([a, Math.min(N, a + TROZO)]);
const archivo = ([a]) => path.join(DIR, `v${String(a).padStart(6, "0")}.mp4`);

if (a1 === "estado") {
  const faltan = trozos.filter((k) => !fs.existsSync(archivo(k)));
  console.log(`${nombre}: ${N} fotogramas, ${trozos.length} trozos, faltan ${faltan.length}: ${faltan.map(([a, b]) => `${a}-${b}`).join(" ")}`);
} else if (a1 === "unir") {
  const faltan = trozos.filter((k) => !fs.existsSync(archivo(k)));
  if (faltan.length) { console.error(`Faltan trozos: ${faltan.map(([a]) => a).join(" ")}`); process.exit(1); }
  const audio = path.join(DIR, "audio.wav");
  // el audio no depende del motion blur: sin él, la pasada de audio es mucho más rápida
  const sinBlur = { ...ep };
  delete sinBlur.motion_blur;
  const compAudio = await selectComposition({ serveUrl, id: ep.composicion ?? "Episodio", inputProps: sinBlur, puppeteerInstance: browser, logLevel: "warn" });
  await renderMedia({ serveUrl, composition: compAudio, inputProps: compAudio.props, codec: "wav", outputLocation: audio, overwrite: true, puppeteerInstance: browser, logLevel: "warn", concurrency });
  const lista = path.join(DIR, "lista.txt");
  fs.writeFileSync(lista, trozos.map((k) => `file '${archivo(k)}'`).join("\n") + "\n");
  const salida = path.join(ROOT, "out", `${nombre}.mp4`);
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lista, "-i", audio, "-map", "0:v", "-map", "1:a",
    "-c:v", "copy", "-af", "alimiter=limit=0.794:attack=5:release=60:level=0", "-c:a", "aac", "-b:a", "320k", "-shortest", "-movflags", "+faststart", salida]);
  if (r.status !== 0) { console.error(String(r.stderr)); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, "out", `${nombre}.plan.json`), JSON.stringify(composition.props.plan ?? composition.props.calc, null, 1));
  console.log(path.relative(ROOT, salida));
} else {
  const desde = Number(a1 ?? 0);
  const hasta = Number(a2 ?? N);
  const inicio = Date.now();
  const LIMITE = Number(process.env.LIMITE_S ?? Infinity) * 1000;
  for (const k of trozos) {
    if (Date.now() - inicio > LIMITE) break;
    if (k[0] < desde || k[0] >= hasta || fs.existsSync(archivo(k))) continue;
    const t0 = Date.now();
    const tmp = archivo(k).replace(/\.mp4$/, ".tmp.mp4");
    await renderMedia({
      serveUrl, composition, inputProps: composition.props, codec: "h264", crf, pixelFormat: "yuv420p", muted: true, imageFormat: "jpeg", jpegQuality: 92,
      concurrency, puppeteerInstance: browser, outputLocation: tmp, overwrite: true, frameRange: [k[0], k[1] - 1], logLevel: "warn",
    });
    fs.renameSync(tmp, archivo(k));
    console.log(`trozo ${k[0]}-${k[1]} en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
}
await browser.close({ silent: true });
