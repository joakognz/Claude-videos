/**
 * EP.15 · piezas comunes de los bloques del episodio (qué es una skill, en la cocina de un restaurante).
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { INK, CREMA, CORAL } from "../../componentes/Iconos";
import { FT, tildes } from "../../componentes/Mov";
import { C, MONO, UI } from "../../nucleo";
import type { EpisodioMaster } from "../../tipos";

export const W1 = "01 Woosh - transiciones/";
export const ZO = "01 Woosh - transiciones/Largos (zooms)/";
export const CL = "02 Clicks - textos/";
export const GL = "03 Glitches/";
export const DE = "04 Destellos y notificaciones/";
export const FO = "05 Fotos - flash y shutter/";
export const VA = "06 Varios/";
export const UIx = "06 Varios/Interfaz y ventanas/";

/** Logo del usuario (solo archivos de public/logos/). `ficha`: sobre tarjeta clara redonda. */
export const LogoImg: React.FC<{ ep: EpisodioMaster; id: string; s: number; ficha?: boolean }> = ({ ep, id, s, ficha }) => {
  const src = (ep.logos as Record<string, string>)[id];
  if (!src) return null;
  const img = <Img src={staticFile(src)} style={{ width: ficha ? s * 0.68 : s, height: ficha ? s * 0.68 : s, objectFit: "contain" }} />;
  if (!ficha) return img;
  return (
    <div style={{ width: s, height: s, borderRadius: "50%", background: "#FFFFFF", border: `${Math.max(4, s * 0.04)}px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `${s * 0.04}px ${s * 0.06}px 0 rgba(0,0,0,0.45)`, boxSizing: "border-box" }}>
      {img}
    </div>
  );
};

/** Plataforma del estándar: con logo si el usuario lo ha pasado; si no, su nombre en una tarjeta (nunca se dibuja). */
export const Plataforma: React.FC<{ ep: EpisodioMaster; id: string; nombre: string; s: number }> = ({ ep, id, nombre, s }) => {
  const src = (ep.logos as Record<string, string>)[id];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: s * 0.12 }}>
      <div style={{ width: s, height: s, borderRadius: s * 0.24, background: "#FFFFFF", border: `${s * 0.04}px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `${s * 0.04}px ${s * 0.06}px 0 rgba(0,0,0,0.45)`, boxSizing: "border-box" }}>
        {src ? (
          <Img src={staticFile(src)} style={{ width: s * 0.66, height: s * 0.66, objectFit: "contain" }} />
        ) : (
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: s * (nombre.length > 7 ? 0.16 : 0.2), color: INK, textAlign: "center" }}>{nombre}</div>
        )}
      </div>
      <div style={{ fontFamily: FT, fontWeight: 800, fontSize: s * 0.17, color: C.texto }}>{tildes(nombre.toUpperCase())}</div>
    </div>
  );
};

/** Número grande en pegatina (los tres riesgos, los niveles). */
export const Numero: React.FC<{ n: string; s: number; color?: string }> = ({ n, s, color = CORAL }) => (
  <div style={{ width: s, height: s, borderRadius: s * 0.28, background: color, border: `${s * 0.06}px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `${s * 0.05}px ${s * 0.08}px 0 rgba(0,0,0,0.45)`, boxSizing: "border-box", fontFamily: FT, fontWeight: 800, fontSize: s * 0.62, color: INK, lineHeight: 1 }}>
    {n}
  </div>
);

/** Etiqueta pequeña tipo chip. */
export const Chip: React.FC<{ texto: string; s?: number; relleno?: boolean; icono?: React.ReactNode; color?: string }> = ({ texto, s = 34, relleno, icono, color = C.acento }) => (
  <div style={{ display: "flex", alignItems: "center", gap: s * 0.4, padding: `${s * 0.35}px ${s * 0.7}px`, borderRadius: 999, background: relleno ? color : "#141821", border: `${Math.max(3, s * 0.1)}px solid ${relleno ? INK : "#2A3140"}`, boxShadow: relleno ? `${s * 0.1}px ${s * 0.16}px 0 rgba(0,0,0,0.45)` : "none" }}>
    {icono}
    <div style={{ fontFamily: FT, fontWeight: 800, fontSize: s, color: relleno ? INK : C.texto, whiteSpace: "nowrap" }}>{tildes(texto)}</div>
  </div>
);

/** Hoja de código (SKILL.md, script…) en papel crema con números de línea. `resalta`: [línea, intensidad 0..1]. */
export const Hoja: React.FC<{
  w: number; titulo: string; lineas: { txt: string; color?: string; p?: number }[]; resalta?: [number, number][]; size?: number; rojo?: number[];
}> = ({ w, titulo, lineas, resalta = [], size = 30, rojo = [] }) => (
  <div style={{ width: w, borderRadius: 26, background: CREMA, border: `6px solid ${INK}`, boxShadow: "10px 16px 0 rgba(0,0,0,0.45)", overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 24px", background: "#E8DCC2", borderBottom: `5px solid ${INK}` }}>
      {["#E5484D", "#F4C152", "#5BB98C"].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: "50%", background: c, border: `3px solid ${INK}` }} />)}
      <div style={{ marginLeft: 14, fontFamily: MONO, fontWeight: 800, fontSize: size * 0.95, color: INK }}>{titulo}</div>
    </div>
    <div style={{ padding: "18px 0 22px" }}>
      {lineas.map((l, i) => {
        const h = resalta.find(([k]) => k === i)?.[1] ?? 0;
        const rj = rojo.includes(i);
        const p = l.p ?? 1;
        return (
          <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", minHeight: size * 1.5, padding: "0 22px", opacity: p > 0 ? 1 : 0 }}>
            <div style={{ position: "absolute", left: 10, right: 10, top: 2, bottom: 2, borderRadius: 10, background: rj ? "rgba(229,72,77,0.28)" : "rgba(217,119,87,0.30)", border: `3px solid ${rj ? "#E5484D" : CORAL}`, opacity: h, transform: `scaleX(${0.6 + 0.4 * h})`, transformOrigin: "0 50%" }} />
            <div style={{ position: "relative", width: size * 1.3, fontFamily: MONO, fontWeight: 500, fontSize: size * 0.8, color: "#A89A80" }}>{i + 1}</div>
            <div style={{ position: "relative", fontFamily: MONO, fontWeight: 700, fontSize: size, color: l.color ?? INK, whiteSpace: "pre", clipPath: `inset(0 ${100 - p * 100}% 0 0)` }}>{l.txt}</div>
          </div>
        );
      })}
    </div>
  </div>
);

/** Corchete con texto al lado (señala una parte de la hoja). */
export const Corchete: React.FC<{ h: number; texto: string; p: number; lado?: "izq" | "der"; size?: number }> = ({ h, texto, p, lado = "izq", size = 30 }) => (
  <div style={{ position: "relative", height: h, width: 40, opacity: Math.min(1, p * 2) }}>
    <div style={{ position: "absolute", [lado === "izq" ? "right" : "left"]: 0, top: 0, width: 26, height: h * p, border: `7px solid ${C.acento}`, [lado === "izq" ? "borderRight" : "borderLeft"]: "none", borderRadius: lado === "izq" ? "16px 0 0 16px" : "0 16px 16px 0", boxSizing: "border-box" }} />
    <div style={{ position: "absolute", [lado === "izq" ? "right" : "left"]: 44, top: h / 2, transform: "translateY(-50%)", padding: "8px 18px", borderRadius: 14, background: C.acento, fontFamily: FT, fontWeight: 800, fontSize: size, color: INK, whiteSpace: "nowrap", textAlign: "center", lineHeight: 1.15 }}>
      {texto.split("\n").map((ln, i) => <div key={i}>{tildes(ln)}</div>)}
    </div>
  </div>
);

export { INK, CREMA, CORAL, MONO, UI };
