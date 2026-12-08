/**
 * EP.16 · piezas comunes: cabecera de paso, explorador de archivos recreado (estilo Visual Studio Code, datos
 * ficticios), ventana de Claude Code recreada, tarjeta y línea de unión.
 */
import React from "react";
import { INK, CREMA, CORAL } from "../../componentes/Iconos";
import { E, FT, OUT, Titular, r, tildes } from "../../componentes/Mov";
import { C, MONO, UI } from "../../nucleo";
import { Sello14 } from "../ep14/Inicio14";

export { INK, CREMA, CORAL };

/** «PASO N» que cae como sello + el título palabra a palabra. */
export const CabeceraPaso: React.FC<{ t: number; n: number; at: number; palabras: { w: string; at: number; acento?: boolean }[]; out: number; x?: number; y?: number; size?: number }> = ({ t, n, at, palabras, out, x = 540, y = 720, size = 84 }) => (
  <>
    <E x={x} y={y} t={t} at={at - 0.05} out={out} entra="zoom" sale="arriba" dist={0} dur={0.35}>
      <Sello14 texto={`PASO ${n}`} size={52} rot={-4} relleno />
    </E>
    <Titular palabras={palabras} x={x} y={y + 120} t={t} size={size} out={out} sale="arriba" />
  </>
);

export type Fila = { nombre: string; nivel: number; at: number; tipo: "carpeta" | "archivo"; luz?: number };

/** Explorador de archivos recreado. Cada fila entra (slide left) en `at` y el nombre se teclea. */
export const Explorador: React.FC<{ t: number; w: number; filas: Fila[]; titulo?: string; logo?: React.ReactNode }> = ({ t, w, filas, titulo = "EXPLORADOR", logo }) => (
  <div style={{ width: w, borderRadius: 26, background: "#181B22", border: "4px solid #2A3140", boxShadow: "10px 16px 0 rgba(0,0,0,0.45)", overflow: "hidden", whiteSpace: "normal" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 22px", background: "#11141A", borderBottom: "3px solid #2A3140" }}>
      {logo}
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#8C93A3", letterSpacing: 2 }}>{titulo}</div>
    </div>
    <div style={{ padding: "14px 0 18px" }}>
      {filas.map((f, i) => {
        const p = r(t, f.at, f.at + 0.4, OUT);
        if (t < f.at) return <div key={i} style={{ height: 58 }} />;
        const n = Math.round(f.nombre.length * r(t, f.at, f.at + 0.35, (x) => x));
        const luz = f.luz ?? 0;
        return (
          <div key={i} style={{ position: "relative", height: 58, display: "flex", alignItems: "center", gap: 14, paddingLeft: 24 + f.nivel * 40, opacity: p, transform: `translateX(${(1 - p) * 80}px)` }}>
            <div style={{ position: "absolute", left: 8, right: 8, top: 4, bottom: 4, borderRadius: 10, background: "rgba(217,119,87,0.22)", border: `3px solid ${CORAL}`, opacity: luz }} />
            {f.tipo === "carpeta" ? (
              <svg width={40} height={32} viewBox="0 0 100 78" style={{ position: "relative" }}><path d="M4 12 A4 4 0 0 1 8 8 H36 L44 16 H92 A4 4 0 0 1 96 20 V72 A4 4 0 0 1 92 76 H8 A4 4 0 0 1 4 72 Z" fill={CORAL} stroke={INK} strokeWidth={6} /></svg>
            ) : (
              <svg width={30} height={36} viewBox="0 0 80 100" style={{ position: "relative" }}><path d="M6 4 H56 L76 24 V96 H6 Z" fill={CREMA} stroke={INK} strokeWidth={7} /></svg>
            )}
            <div style={{ position: "relative", fontFamily: MONO, fontWeight: 700, fontSize: 32, color: f.tipo === "archivo" ? "#F6EEDC" : C.texto }}>{f.nombre.slice(0, n)}</div>
          </div>
        );
      })}
    </div>
  </div>
);

/** Ventana de Claude Code recreada (chat): cabecera con logo, cuerpo libre y caja de entrada con texto. */
export const VentanaCC: React.FC<{ w: number; h: number; logo?: React.ReactNode; entrada?: string; caret?: boolean; children?: React.ReactNode }> = ({ w, h, logo, entrada = "", caret, children }) => (
  <div style={{ position: "relative", width: w, height: h, borderRadius: 28, background: "#14161C", border: "4px solid #2A3140", boxShadow: "10px 16px 0 rgba(0,0,0,0.45)", overflow: "hidden", whiteSpace: "normal" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 22px", background: "#0F1116", borderBottom: "3px solid #2A3140" }}>
      {["#E5484D", "#F4C152", "#5BB98C"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: "50%", background: c }} />)}
      <div style={{ marginLeft: 10 }}>{logo}</div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 26, color: "#C9CED8" }}>Claude Code</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, bottom: 110 }}>{children}</div>
    <div style={{ position: "absolute", left: 20, right: 20, bottom: 18, minHeight: 70, borderRadius: 18, background: "#1D212B", border: `3px solid ${entrada ? CORAL : "#2A3140"}`, padding: "14px 20px", boxSizing: "border-box", fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.texto }}>
      <span style={{ color: CORAL }}>{"› "}</span>
      {entrada}
      {caret && <span style={{ display: "inline-block", width: 12, height: 30, background: CORAL, verticalAlign: "middle", marginLeft: 3 }} />}
    </div>
  </div>
);

/** Tarjeta oscura con borde (coral si `luz`). */
export const Tarjeta: React.FC<{ w: number; luz?: number; children: React.ReactNode; pad?: number; style?: React.CSSProperties }> = ({ w, luz = 0, children, pad = 28, style }) => (
  <div style={{ width: w, borderRadius: 30, background: "#161A22", border: `5px solid ${luz > 0.5 ? CORAL : "#2A3140"}`, boxShadow: `0 0 ${70 * luz}px rgba(217,119,87,${0.45 * luz}), 10px 14px 0 rgba(0,0,0,0.45)`, padding: pad, boxSizing: "border-box", whiteSpace: "normal", ...style }}>
    {children}
  </div>
);

/** Texto de título (Owners) en un div, con tildes. */
export const Tit: React.FC<{ s: number; color?: string; children: string; style?: React.CSSProperties }> = ({ s, color = C.texto, children, style }) => (
  <div style={{ fontFamily: FT, fontWeight: 800, fontSize: s, color, lineHeight: 1.05, whiteSpace: "nowrap", ...style }}>{tildes(children)}</div>
);

/** Línea que se dibuja entre dos puntos (lienzo), con punta. */
export const Union: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; p: number; color?: string; curva?: number; ancho?: number; punta?: boolean; rota?: number }> = ({ a, b, p, color = CORAL, curva = 0.2, ancho = 8, punta = true, rota = 0 }) => {
  const mx = (a.x + b.x) / 2 - (b.y - a.y) * curva;
  const my = (a.y + b.y) / 2 + (b.x - a.x) * curva;
  const minx = Math.min(a.x, b.x, mx) - 40;
  const miny = Math.min(a.y, b.y, my) - 40;
  const d = `M${a.x - minx} ${a.y - miny} Q${mx - minx} ${my - miny} ${b.x - minx} ${b.y - miny}`;
  const ang = Math.atan2(b.y - my, b.x - mx);
  return (
    <svg style={{ position: "absolute", left: minx, top: miny, overflow: "visible" }} width={10} height={10}>
      <path d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" pathLength={1} strokeDasharray={rota > 0 ? "0.06 0.04" : "1"} strokeDashoffset={rota > 0 ? 0 : 1 - p} opacity={rota > 0 ? 1 - rota : 1} />
      {punta && p > 0.95 && !rota && (
        <path d={`M${b.x - minx} ${b.y - miny} l${-26 * Math.cos(ang - 0.45)} ${-26 * Math.sin(ang - 0.45)} M${b.x - minx} ${b.y - miny} l${-26 * Math.cos(ang + 0.45)} ${-26 * Math.sin(ang + 0.45)}`} stroke={color} strokeWidth={ancho} strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
};
