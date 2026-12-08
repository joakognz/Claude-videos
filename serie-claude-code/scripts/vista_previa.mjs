/**
 * Vista previa rápida de un tramo de un episodio (media resolución, motion blur rebajado), para enseñar al usuario
 * una parte antes del render final.
 *   node scripts/vista_previa.mjs episodios/ep-NN.json <desde s> <hasta s> [salida.mp4]
 * Variables: ESCALA (0.5), MUESTRAS (5; 0 = sin blur), CONCURRENCIA (2)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const CHROME_LOCAL = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browserExecutable = process.env.REMOTION_CHROME ?? (fs.existsSync(CHROME_LOCAL) ? CHROME_LOCAL : undefined);
const [fichero, desde, hasta, salidaArg] = process.argv.slice(2);
const ep = JSON.parse(fs.readFileSync(path.resolve(ROOT, fichero), "utf8"));
const m = Number(process.env.MUESTRAS ?? 5);
if (m === 0) delete ep.motion_blur;
else if (ep.motion_blur) ep.motion_blur.samples = m;
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), rspack: true });
const composition = await selectComposition({ serveUrl, id: ep.composicion ?? "Episodio", inputProps: ep, logLevel: "warn", browserExecutable });
const fps = composition.fps;
const a = Math.round(Number(desde) * fps);
const b = Math.min(composition.durationInFrames - 1, Math.round(Number(hasta) * fps));
const salida = salidaArg ?? path.join(ROOT, "out", `vista_${path.basename(fichero, ".json")}_${desde}-${hasta}.mp4`);
await renderMedia({
  serveUrl, composition, inputProps: composition.props, codec: "h264", outputLocation: salida, frameRange: [a, b],
  scale: Number(process.env.ESCALA ?? 0.5), concurrency: Number(process.env.CONCURRENCIA ?? 2), crf: 23, logLevel: "error", browserExecutable,
  onProgress: ({ progress }) => process.stdout.write(`\r${Math.round(progress * 100)} %`),
});
console.log("\n" + path.relative(ROOT, salida));
