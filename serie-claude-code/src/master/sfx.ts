/** Sonidos de la librería del usuario: el pico del archivo cae en el momento del evento. */
import type { Evento } from "./nucleo";
import { CATALOGO_SFX } from "./sfxCatalogo";

/**
 * `archivo`: ruta dentro de la librería, tal cual sale en CATALOGO.md («04 Destellos y notificaciones/Destello 05.wav»).
 * `en`: segundo del evento (en zooms y transiciones, la mitad del movimiento). `vol`: ganancia (≈ 0,3 = 10 dB bajo la voz).
 * `dur`: corta el sonido a esa duración (con su pico dentro).
 */
export const lib = (archivo: string, en: number, vol = 0.3, nombre?: string, dur?: number): Evento => {
  const c = CATALOGO_SFX[archivo];
  if (!c) throw new Error(`No está en la librería de sonidos: ${archivo}`);
  return { t: en - c.pico, src: `sfx/${archivo}`, vol, dur: dur ?? c.dur + 0.05, nombre };
};
