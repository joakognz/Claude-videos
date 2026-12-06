/**
 * EP.14 · Lenguaje de movimiento (desde el módulo 2): slide left / right / up / down, fade y zoom con curvas de
 * velocidad (arrancan y frenan suave). Todo es función de t: solo interpolate y Easing. El motion blur lo pone
 * <CameraMotionBlur> en Master.tsx (JSON: "motion_blur"), así que cuanto más rápido es el tramo central de una curva,
 * más estela deja.
 */
import React from "react";
import { Easing, interpolate } from "remotion";
import { C, UI, clamp01 } from "../../nucleo";

/** Fuente de títulos del módulo 2. Si public/fonts/ no tiene Owners Wide, el navegador usa Sora. */
export const FT = '"Owners Wide", "Sora", sans-serif';
export { UI };

// ── tildes para la Owners de prueba (no trae Á É Í Ó Ú Ñ Ü ¿ ¡) ──────────────────────────────────────────────────
// La letra base es de Owners y la marca se dibuja encima con la misma tinta (no se modifica el archivo de la fuente).
// Medidas de Owners Wide: ascendente 1029, descendente 354, altura de mayúscula 700 y de x 565 (por 1000).
type Marca = "agudo" | "tilde" | "dieresis" | "invertido";
const COMPUESTAS: Record<string, [string, Marca]> = {
  Á: ["A", "agudo"], É: ["E", "agudo"], Í: ["I", "agudo"], Ó: ["O", "agudo"], Ú: ["U", "agudo"], Ñ: ["N", "tilde"], Ü: ["U", "dieresis"],
  á: ["a", "agudo"], é: ["e", "agudo"], ó: ["o", "agudo"], ú: ["u", "agudo"], ñ: ["n", "tilde"], "¿": ["?", "invertido"], "¡": ["!", "invertido"],
};
const SUSTITUYE: Record<string, string> = { "…": "..." };
const Compuesta: React.FC<{ base: string; marca: Marca }> = ({ base, marca }) => {
  // con line-height 1 la caja empieza 0,8375 em por encima de la línea base: la mayúscula arranca a 0,1375 em
  const minus = base === base.toLowerCase();
  const tope = minus ? 0.2725 : 0.1375; // arranque de la letra (mayúscula o altura de x)
  if (marca === "invertido")
    return <span style={{ display: "inline-block", lineHeight: 1, transform: "rotate(180deg) translateY(0.12em)" }}>{base}</span>;
  return (
    <span style={{ position: "relative", display: "inline-block", lineHeight: 1 }}>
      {base}
      {marca === "agudo" && (
        <span style={{ position: "absolute", left: "50%", top: `${tope - 0.27}em`, width: "0.15em", height: "0.2em", background: "currentColor", borderRadius: "0.02em", transform: "translateX(-25%) skewX(-40deg)" }} />
      )}
      {marca === "tilde" && (
        <svg viewBox="0 0 100 34" style={{ position: "absolute", left: "50%", top: `${tope - 0.25}em`, width: "0.52em", height: "0.17em", transform: "translateX(-50%)", overflow: "visible" }}>
          <path d="M8 26 C22 2 40 6 50 16 C60 26 78 30 92 8" fill="none" stroke="currentColor" strokeWidth={15} strokeLinecap="round" />
        </svg>
      )}
      {marca === "dieresis" &&
        [-1, 1].map((k) => (
          <span key={k} style={{ position: "absolute", left: `calc(50% + ${k * 0.15}em)`, top: `${tope - 0.19}em`, width: "0.12em", height: "0.12em", background: "currentColor", transform: "translateX(-50%)" }} />
        ))}
    </span>
  );
};

/** Texto con tildes compuestas (solo para Owners). */
export const tildes = (s: string): React.ReactNode => {
  const out: React.ReactNode[] = [];
  let buf = "";
  for (const ch0 of s) {
    const ch = SUSTITUYE[ch0] ?? ch0;
    const c = COMPUESTAS[ch];
    if (c) {
      if (buf) out.push(buf);
      buf = "";
      out.push(<Compuesta key={out.length} base={c[0]} marca={c[1]} />);
    } else buf += ch;
  }
  if (buf) out.push(buf);
  return out.length === 1 ? out[0] : out;
};

/** Recorre un árbol de React y compone las tildes en los textos que van con la fuente FT (Owners). */
export const tx = (n: React.ReactNode, enFT = false): React.ReactNode => {
  if (typeof n === "string") return enFT ? tildes(n) : n;
  if (Array.isArray(n)) return n.map((k, i) => <React.Fragment key={i}>{tx(k, enFT)}</React.Fragment>);
  if (React.isValidElement(n)) {
    const props = n.props as { style?: React.CSSProperties; children?: React.ReactNode };
    const ff = props.style?.fontFamily;
    const dentro = ff ? ff === FT : enFT;
    if (props.children === undefined) return n;
    return React.cloneElement(n, undefined, tx(props.children, dentro));
  }
  return n;
};

// ── curvas ──────────────────────────────────────────────────────────────────────────────────────────────────────
/** ease in-out fuerte: arranca y frena suave, muy rápido en el centro (mucha estela con el motion blur) */
export const IO = Easing.bezier(0.83, 0, 0.17, 1);
/** ease out: entra rápido y frena largo */
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
/** ease in: arranca lento y se va rápido */
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
/** ease out con un pelín de rebote */
export const BACK = Easing.bezier(0.34, 1.45, 0.64, 1);

/** 0 → 1 entre a y b con curva. */
export const r = (t: number, a: number, b: number, e: (n: number) => number = IO) =>
  interpolate(t, [a, Math.max(a + 1e-4, b)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

export type Modo = "izq" | "der" | "arriba" | "abajo" | "fade" | "zoom" | "giro";

/**
 * Entrada y salida de un elemento. `entra`: desde dónde llega (izq = viene de la derecha y se desliza a la izquierda,
 * como un slide left). `sale`: hacia dónde se va. `dist`: recorrido en px.
 */
export const mov = (t: number, at: number, out = Infinity, entra: Modo = "arriba", sale: Modo = "fade", dist = 160, dur = 0.55, durOut = 0.4) => {
  const p = r(t, at, at + dur, OUT);
  const q = out === Infinity ? 0 : r(t, out - durOut, out, IN);
  const d = (m: Modo, k: number) => {
    switch (m) {
      case "izq": return { x: k * dist, y: 0, s: 1, rot: 0 };
      case "der": return { x: -k * dist, y: 0, s: 1, rot: 0 };
      case "arriba": return { x: 0, y: k * dist, s: 1, rot: 0 };
      case "abajo": return { x: 0, y: -k * dist, s: 1, rot: 0 };
      case "zoom": return { x: 0, y: 0, s: 1 - 0.45 * k, rot: 0 };
      case "giro": return { x: 0, y: k * dist * 0.4, s: 1 - 0.3 * k, rot: -14 * k };
      default: return { x: 0, y: 0, s: 1 - 0.06 * k, rot: 0 };
    }
  };
  const a = d(entra, 1 - p);
  // al salir sigue la dirección: slide left sale por la izquierda, slide up sale por arriba
  const b = d(sale, -q);
  return {
    x: a.x + b.x, y: a.y + b.y, s: a.s * (sale === "zoom" ? 1 + 0.35 * q : b.s), rot: a.rot + b.rot,
    o: clamp01(p * 1.4) * (1 - q), p, q, on: t >= at && q < 1,
  };
};

/** Elemento centrado en (x, y) con entrada y salida (ver mov). */
export const E: React.FC<{
  x: number; y: number; t: number; at: number; out?: number; entra?: Modo; sale?: Modo; dist?: number; dur?: number; durOut?: number;
  rot?: number; escala?: number; children: React.ReactNode; z?: number;
}> = ({ x, y, t, at, out, entra = "arriba", sale = "fade", dist = 160, dur, durOut, rot = 0, escala = 1, children, z }) => {
  const m = mov(t, at, out, entra, sale, dist, dur, durOut);
  if (!m.on) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, zIndex: z }}>
      <div style={{ position: "absolute", transform: `translate(-50%, -50%) translate(${m.x}px, ${m.y}px) scale(${m.s * escala}) rotate(${m.rot + rot}deg)`, opacity: m.o, whiteSpace: "nowrap" }}>
        {tx(children)}
      </div>
    </div>
  );
};

/** Título palabra a palabra: cada palabra entra con slide (alternando arriba / izquierda) cuando la dice la voz. */
export const Titular: React.FC<{
  palabras: { w: string; at: number; acento?: boolean }[]; x: number; y: number; t: number; size: number; out?: number;
  sale?: Modo; color?: string; gap?: number; modo?: Modo; ancla?: "centro" | "izq";
}> = ({ palabras, x, y, t, size, out, sale = "arriba", color = C.texto, gap, modo, ancla = "centro" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
    <div style={{ position: "absolute", transform: `translate(${ancla === "centro" ? "-50%" : "0"}, -50%)`, display: "flex", gap: gap ?? size * 0.28, whiteSpace: "nowrap", alignItems: "baseline" }}>
      {palabras.map((p, i) => {
        const m = mov(t, p.at - 0.06, out, modo ?? (i % 2 ? "izq" : "arriba"), sale, size * 1.1, 0.5, 0.35);
        return (
          <span key={i} style={{ display: "inline-block", fontFamily: FT, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -0.5, color: p.acento ? C.acento : color, opacity: m.o, transform: `translate(${m.x}px, ${m.y}px) scale(${m.s})` }}>
            {tildes(p.w)}
          </span>
        );
      })}
    </div>
  </div>
);

/** Línea que se dibuja (tachón, subrayado) con curva in-out. */
export const Trazo: React.FC<{ d: string; p: number; w: number; h: number; color?: string; ancho?: number; style?: React.CSSProperties }> = ({ d, p, w, h, color = C.acento, ancho = 14, style }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", overflow: "visible", ...style }}>
    <path d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
  </svg>
);

/** Destello de pantalla completa (blanco cálido) que se apaga con ease out. */
export const Flash: React.FC<{ t: number; at: number; dur?: number; fuerza?: number }> = ({ t, at, dur = 0.5, fuerza = 0.8 }) => {
  if (t < at || t > at + dur) return null;
  return <div style={{ position: "absolute", left: -4000, top: -4000, width: 12000, height: 12000, background: "#FFF6EE", opacity: fuerza * (1 - r(t, at, at + dur, OUT)), pointerEvents: "none" }} />;
};

/** Temblor determinista (px) entre a y b, con fuerza que sube y baja. */
export const tiembla = (t: number, a: number, b: number, fuerza = 6) => {
  if (t < a || t > b) return { x: 0, y: 0, rot: 0 };
  const k = Math.sin(((t - a) / (b - a)) * Math.PI) * fuerza;
  return { x: Math.sin(t * 61) * k, y: Math.cos(t * 47) * k * 0.6, rot: Math.sin(t * 53) * k * 0.4 };
};

/** Respiración suave (escala) para que nada esté quieto más de 3 s. */
export const respira = (t: number, fase = 0, k = 0.025) => 1 + k * Math.sin(t * 2.2 + fase);
