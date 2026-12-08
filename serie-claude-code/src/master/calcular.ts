/** calculateMetadata: duración = audio; cortes entre bloques, música con ducking y efectos, todo desde los timestamps. */
import type { CalculateMetadataFunction } from "remotion";
import { staticFile } from "remotion";
import { duracionAudio, leerTimestamps } from "../datos";
import { BLOQUES } from "./bloques";
import { envolventeMusica } from "./componentes/Sonido";
import { FPS, crearLinea, ponerFps } from "./nucleo";
import { lib } from "./sfx";
import type { Evento, Palabra } from "./nucleo";
import type { EpisodioMaster } from "./tipos";

export const calcularMaster: CalculateMetadataFunction<EpisodioMaster> = async ({ props }) => {
  ponerFps(props.fps ?? 30);
  const duracion = await duracionAudio(staticFile(props.voz.audio));
  let palabras = props.voz.palabras as Palabra[] | undefined;
  if (!palabras) {
    if (!props.voz.timestamps) throw new Error("Faltan los timestamps por palabra (voz.timestamps o voz.palabras)");
    const r = await fetch(staticFile(props.voz.timestamps));
    palabras = leerTimestamps(await r.json()) as Palabra[];
  }
  palabras = [...palabras].sort((a, b) => a.inicio - b.inicio);
  const L = crearLinea(palabras, duracion);
  // corte entre bloques: a mitad de la pausa entre la última palabra de un bloque y la primera del siguiente
  const cortes = props.bloques.map((b, i) => {
    if (i === 0) return 0;
    const k = props.escenas.findIndex((e) => e.id === b.desde);
    const fin = L.fin(props.escenas[k - 1].id);
    return (fin + L.ini(b.desde)) / 2;
  });
  const eventos: Evento[] = [];
  props.bloques.forEach((b, i) => {
    const B = BLOQUES[b.tipo];
    if (!B) throw new Error(`Tipo de bloque desconocido: ${b.tipo}`);
    eventos.push(...B.eventos(L, props));
    if (i === 0) return;
    if (props.sonidos === "libreria") {
      // transición entre bloques: woosh de la librería con el pico a mitad del movimiento (se rota la lista)
      const lista = props.sfx_cortes ?? [];
      if (lista.length) eventos.push(lib(lista[(i - 1) % lista.length], cortes[i], 0.26, `transición al bloque ${b.tipo}`));
    } else eventos.push({ t: cortes[i] - 0.3, sfx: "whoosh", vol: 0.28 });
  });
  // silencios de la música que pide algún bloque (p. ej. justo antes de una revelación)
  const silencios = props.bloques.flatMap((b) => BLOQUES[b.tipo].silencioMusica?.(L) ?? []);
  const mus = props.musica;
  const frames = Math.ceil(duracion * FPS);
  return {
    durationInFrames: frames,
    fps: FPS,
    props: {
      ...props,
      calc: {
        duracion,
        frames,
        palabras,
        cortes,
        musica: mus ? silenciar(envolventeMusica(palabras, duracion, mus.db ?? -20, mus.duckingDb ?? -8), silencios) : [],
        eventos: eventos.filter((e) => e.t >= 0 && e.t < duracion).sort((a, b) => a.t - b.t),
      },
    },
    defaultOutName: `claude-code-ep-${String(props.episodio).padStart(2, "0")}${props.parte ? `-p${props.parte}` : ""}`,
  };
};

/** Baja la música casi a cero en cada tramo [a, b] (con rampas de 0,25 s a la entrada y 0,4 s a la salida). */
const silenciar = (vol: number[], tramos: [number, number][]) =>
  tramos.length === 0
    ? vol
    : vol.map((v, f) => {
        const t = f / FPS;
        const k = tramos.reduce((m, [a, b]) => {
          const entra = Math.min(1, Math.max(0, (t - (a - 0.25)) / 0.25));
          const sale = Math.min(1, Math.max(0, (b + 0.4 - t) / 0.4));
          return Math.max(m, Math.min(entra, sale));
        }, 0);
        return Math.round(v * (1 - 0.92 * k) * 10000) / 10000;
      });
