/**
 * EP.17 en adelante · piezas comunes.
 * - `RejillaEpisodio`: cuando la voz dice «Episodio N de cincuenta», entran las 50 casillas en ola diagonal, se
 *   encienden en naranja de la 1 a la N al ritmo de la voz, la N late y aparece «EP.N / 50». Pedido del usuario
 *   (8 dic 2026), como en los episodios antiguos pero con el movimiento del módulo 2.
 * - `FichaMercado`: tarjeta de una skill en un mercado ficticio (estrellas, descargas, botón Instalar).
 */
import React from "react";
import { INK, CORAL, CREMA, Pegatina } from "../../componentes/Iconos";
import { BACK, FT, IN, OUT, r, tildes } from "../../componentes/Mov";
import { C, MONO, UI } from "../../nucleo";
import { posCasilla, type RejillaGeo } from "../../componentes/Rejilla";

export const RejillaEpisodio: React.FC<{ t: number; n: number; at: number; numero: number; cincuenta: number; out: number; cx: number; cy: number; celda?: number }> = ({ t, n, at, numero, cincuenta, out, cx, cy, celda = 70 }) => {
  const g: RejillaGeo = { cx, cy, celda, hueco: celda * 0.22, cols: 10, filas: 5 };
  const sale = r(t, out - 0.3, out + 0.1, IN);
  if (t < at - 0.2 || sale >= 1) return null;
  const llenado = (k: number) => at + 0.2 + ((k - 1) / Math.max(1, n - 1)) * Math.max(0.3, numero - at - 0.25);
  return (
    <>
      {Array.from({ length: 50 }, (_, i) => {
        const k = i + 1;
        const { x, y, col, fila } = posCasilla(g, k);
        const d = (col + fila) * 0.025;
        const p = r(t, at - 0.15 + d, at + 0.3 + d, BACK);
        const on = k <= n ? r(t, llenado(k), llenado(k) + 0.12) : 0;
        const actual = k === n;
        const lat = actual && t > numero ? 0.12 * Math.abs(Math.sin((t - numero) * 6)) : 0;
        const huye = sale * (1 + rnd(k) * 0.6);
        return (
          <div key={k} style={{
            position: "absolute", left: x - celda / 2, top: y - celda / 2 - 500 * huye * (0.6 + 0.4 * rnd(k + 3)), width: celda, height: celda, borderRadius: celda * 0.22,
            opacity: Math.min(1, p * 2) * (1 - sale), transform: `scale(${p * (1 + lat + (actual ? 0.12 * r(t, numero - 0.05, numero + 0.2, BACK) : 0))}) rotate(${(1 - Math.min(1, p)) * 30 + sale * (rnd(k) - 0.5) * 60}deg)`,
            background: on > 0 ? `color-mix(in srgb, ${C.acento} ${Math.round(on * 100)}%, #1A1E27)` : "#1A1E27",
            border: `${Math.max(2, celda * 0.04)}px solid ${on > 0.5 || actual ? C.acento : "#2A3140"}`,
            boxShadow: on > 0.5 ? `0 0 ${celda * (actual ? 0.9 : 0.35)}px ${C.acento}${actual ? "CC" : "66"}` : "none",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: FT, fontWeight: 800, fontSize: celda * 0.36, color: on > 0.5 ? INK : "#3A4252",
          }}>{actual && t > numero - 0.1 ? n : ""}</div>
        );
      })}
      {/* «EP.N / 50» debajo */}
      {(() => {
        const { y } = posCasilla(g, 50);
        const a = r(t, numero - 0.1, numero + 0.3, BACK);
        const b = r(t, cincuenta - 0.1, cincuenta + 0.25, OUT);
        return (
          <div style={{ position: "absolute", left: cx, top: y + celda * 1.25 - 400 * sale, width: 0, height: 0, opacity: 1 - sale }}>
            <div style={{ position: "absolute", transform: "translate(-50%, -50%)", display: "flex", alignItems: "baseline", gap: 18, whiteSpace: "nowrap" }}>
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 120, color: C.acento, transform: `scale(${a})`, textShadow: "0 0 50px rgba(217,119,87,0.55)" }}>EP.{n}</div>
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 56, color: C.gris, opacity: b, transform: `translateX(${(1 - b) * 120}px)` }}>/ 50</div>
            </div>
          </div>
        );
      })()}
    </>
  );
};

const rnd = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Tarjeta de una skill en un mercado ficticio. `nombre` admite resaltar una letra (`letra`: índice en rojo). */
export const FichaMercado: React.FC<{ w: number; t: number; nombre: string; letra?: number; autor?: string; descargas?: string; pulsa?: number; instalada?: number; oscura?: number }> = ({
  w, t, nombre, letra = -1, autor = "por usuario-anónimo", descargas = "12.480 descargas", pulsa = 0, instalada = 0, oscura = 0,
}) => (
  <div style={{ width: w, borderRadius: w * 0.05, background: oscura > 0.5 ? "#1A0E10" : "#FFFDF6", border: `${w * 0.012}px solid ${oscura > 0.5 ? "#E5484D" : INK}`, boxShadow: `${w * 0.02}px ${w * 0.03}px 0 rgba(0,0,0,0.5)`, padding: w * 0.06, boxSizing: "border-box", whiteSpace: "normal", textAlign: "left" }}>
    <div style={{ display: "flex", alignItems: "center", gap: w * 0.04 }}>
      <div style={{ width: w * 0.2, height: w * 0.2, borderRadius: w * 0.05, background: oscura > 0.5 ? "#3A1418" : CORAL, border: `${w * 0.01}px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: w * 0.09, color: INK }}>★</div>
      <div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: w * 0.068, color: oscura > 0.5 ? "#FFD7D9" : INK }}>
          {nombre.split("").map((ch, i) => (
            <span key={i} style={i === letra ? { color: "#E5484D", background: "rgba(229,72,77,0.18)", borderRadius: 6, boxShadow: `0 0 0 ${w * 0.006}px #E5484D` } : undefined}>{ch}</span>
          ))}
        </div>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: w * 0.042, color: oscura > 0.5 ? "#C99" : "#7A7262" }}>{autor}</div>
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: w * 0.05 }}>
      <div style={{ fontSize: w * 0.06, color: "#F4B400", letterSpacing: 2, textShadow: "0 1px 0 #00000055" }}>★★★★★</div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: w * 0.042, color: oscura > 0.5 ? "#C99" : "#7A7262" }}>{descargas}</div>
    </div>
    <div style={{ marginTop: w * 0.05, height: w * 0.13, borderRadius: w * 0.035, background: instalada > 0.5 ? "#5BB98C" : CORAL, border: `${w * 0.01}px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", gap: w * 0.03, transform: `scale(${1 - 0.06 * pulsa})`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.min(1, instalada * 2) * 100}%`, background: "rgba(255,255,255,0.25)" }} />
      <div style={{ position: "relative", fontFamily: FT, fontWeight: 800, fontSize: w * 0.055, color: INK }}>{instalada > 0.5 ? tildes("INSTALADA") : "INSTALAR"}</div>
      {instalada > 0.5 && <div style={{ position: "relative" }}><Pegatina s={w * 0.09} tipo="check" p={1} /></div>}
    </div>
  </div>
);

export { CREMA };
