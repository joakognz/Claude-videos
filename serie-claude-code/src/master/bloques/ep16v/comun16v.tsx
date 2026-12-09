/**
 * EP.16 v3 (rehecho con el estilo de los EP.1–13, a 50 fps con motion blur): piezas comunes.
 * Ventana (Visual Studio Code recreado), filas del explorador, líneas de código, chat de Claude Code, nevera y
 * dibujos de trazo pequeños. Todo depende de t (sin CSS transitions).
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { C, MONO, TITULO, UI, clamp01, sp } from "../../nucleo";

export const OSC = "#0B0D12";
export const VS = { fondo: "#1E1E1E", barra: "#2B2B2B", lateral: "#1B1B1C", borde: "#3C3C3C", texto: "#D4D4D4", gris: "#858585", clave: "#9CDCFE", valor: "#CE9178", raya: "#C586C0" };

/** Ventana tipo Visual Studio Code con título y contenido libre. */
export const Ventana: React.FC<{ w: number; h?: number; titulo: string; logo?: string; resalte?: number; children: React.ReactNode }> = ({ w, h, titulo, logo, resalte = 0, children }) => (
  <div style={{ width: w, height: h, borderRadius: 24, overflow: "hidden", background: VS.fondo, border: `3px solid ${resalte > 0.5 ? C.acento : C.borde}`, boxShadow: `0 40px 100px rgba(0,0,0,0.65), 0 0 ${50 * resalte}px rgba(217,119,87,${0.35 * resalte})`, display: "flex", flexDirection: "column", fontFamily: UI }}>
    <div style={{ height: 62, background: VS.barra, display: "flex", alignItems: "center", gap: 12, padding: "0 22px", flexShrink: 0 }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <div key={c} style={{ width: 16, height: 16, borderRadius: "50%", background: c, opacity: 0.85 }} />
      ))}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
        {logo && <Img src={staticFile(logo)} style={{ width: 30 }} />}
        <div style={{ fontSize: 24, color: "#BBBBBB", fontWeight: 600, whiteSpace: "nowrap" }}>{titulo}</div>
      </div>
      <div style={{ width: 80 }} />
    </div>
    <div style={{ flex: 1, minHeight: 0, position: "relative" }}>{children}</div>
  </div>
);

/** Icono de carpeta y de archivo (trazo plano, como los EP.1–13). */
export const IcoCarpeta: React.FC<{ s: number; abierta?: boolean; color?: string }> = ({ s, abierta, color = C.acento }) => (
  <svg width={s} height={s * 0.8} viewBox="0 0 100 80" style={{ display: "block", flexShrink: 0 }}>
    <path d="M 6 14 A 6 6 0 0 1 12 8 L 38 8 L 46 16 L 88 16 A 6 6 0 0 1 94 22 L 94 70 A 6 6 0 0 1 88 76 L 12 76 A 6 6 0 0 1 6 70 Z" fill={abierta ? "none" : color} stroke={color} strokeWidth={7} strokeLinejoin="round" />
    {abierta && <path d="M 6 32 L 94 32" stroke={color} strokeWidth={7} />}
  </svg>
);
export const IcoArchivo: React.FC<{ s: number; color?: string }> = ({ s, color = C.texto }) => (
  <svg width={s * 0.8} height={s} viewBox="0 0 80 100" style={{ display: "block", flexShrink: 0 }}>
    <path d="M 10 6 L 52 6 L 72 26 L 72 94 L 10 94 Z" fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 52 6 L 52 26 L 72 26" fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 22 50 H 60 M 22 66 H 52" stroke={color} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

/** Fila del explorador: entra con spring en `at`; `activa` la enciende en coral. */
export const Fila: React.FC<{ t: number; at: number; nivel: number; texto: string; tipo: "carpeta" | "archivo"; activa?: number; size?: number }> = ({ t, at, nivel, texto, tipo, activa = 0, size = 36 }) => {
  const s = sp(t, at, { damping: 14, stiffness: 200 });
  if (s <= 0.001) return <div style={{ height: size * 1.75 }} />;
  return (
    <div style={{ height: size * 1.75, display: "flex", alignItems: "center", gap: size * 0.45, paddingLeft: 26 + nivel * size * 1.05, opacity: clamp01(s * 1.6), transform: `translateX(${(1 - s) * -60}px)`, background: activa > 0 ? `rgba(217,119,87,${0.16 * activa})` : "transparent", borderLeft: `6px solid rgba(217,119,87,${activa})` }}>
      <div style={{ fontFamily: MONO, fontSize: size * 0.7, color: VS.gris, width: size * 0.5 }}>{tipo === "carpeta" ? "⌄" : ""}</div>
      {tipo === "carpeta" ? <IcoCarpeta s={size * 1.15} color={activa > 0.5 ? C.acento : "#C9A96E"} /> : <IcoArchivo s={size * 1.0} color={activa > 0.5 ? C.acento : VS.texto} />}
      <div style={{ fontFamily: MONO, fontWeight: 600, fontSize: size, color: activa > 0.5 ? C.texto : VS.texto, whiteSpace: "nowrap" }}>{texto}</div>
    </div>
  );
};

/** Línea de código con número de línea. `c` es el contenido (texto o nodos), `resalte` 0–1, `apagada` 0–1. */
export const Linea: React.FC<{ n: number; c: React.ReactNode; size?: number; resalte?: number; apagada?: number; error?: number; op?: number; dx?: number }> = ({ n, c, size = 30, resalte = 0, apagada = 0, error = 0, op = 1, dx = 0 }) => (
  <div style={{ display: "flex", alignItems: "center", minHeight: size * 1.75, opacity: op * (1 - 0.6 * apagada), transform: `translateX(${dx}px)`, background: error > 0 ? `rgba(229,72,77,${0.2 * error})` : resalte > 0 ? `rgba(217,119,87,${0.18 * resalte})` : "transparent", borderLeft: `6px solid ${error > 0 ? `rgba(229,72,77,${error})` : `rgba(217,119,87,${resalte})`}` }}>
    <div style={{ width: size * 2.1, textAlign: "right", paddingRight: size * 0.7, fontFamily: MONO, fontSize: size * 0.85, color: resalte > 0.5 ? C.acento : VS.gris, flexShrink: 0 }}>{n}</div>
    <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: size, color: VS.texto, whiteSpace: "nowrap" }}>{c}</div>
  </div>
);
export const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: VS.clave }}>{children}</span>;
export const V: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: VS.valor }}>{children}</span>;
export const R: React.FC = () => <span style={{ color: VS.raya, fontWeight: 700 }}>---</span>;

/** Texto que se escribe letra a letra entre a y b. */
export const escribe = (texto: string, t: number, a: number, b: number) => texto.slice(0, Math.round(clamp01((t - a) / Math.max(0.05, b - a)) * texto.length));
export const Caret: React.FC<{ t: number; h?: number }> = ({ t, h = 30 }) => (
  <span style={{ display: "inline-block", width: 3, height: h, marginLeft: 3, verticalAlign: "middle", background: C.acento, opacity: Math.floor(t * 2.4) % 2 === 0 ? 1 : 0.1 }} />
);

/** Burbuja de mensaje (chat de Claude Code). */
export const Burbuja: React.FC<{ tu?: boolean; children: React.ReactNode; size?: number; ancho?: number }> = ({ tu = true, children, size = 28, ancho }) => (
  <div style={{ width: ancho, boxSizing: "border-box", padding: tu ? "14px 20px" : "6px 0", borderRadius: 14, background: tu ? "#2D2D30" : "transparent", border: tu ? "2px solid #3C3C3C" : "none", fontFamily: UI, fontSize: size, lineHeight: 1.35, color: "#E6E6E6", display: "flex", gap: 14, alignItems: "flex-start", whiteSpace: "normal" }}>
    {!tu && <div style={{ width: 14, height: 14, borderRadius: "50%", background: C.acento, marginTop: size * 0.45, flexShrink: 0 }} />}
    <div style={{ minWidth: 0 }}>{children}</div>
  </div>
);

/** Caja de escribir del panel de Claude Code. */
export const Entrada: React.FC<{ t: number; texto: string; foco: boolean; size?: number }> = ({ t, texto, foco, size = 28 }) => (
  <div style={{ borderRadius: 14, border: `2px solid ${foco ? C.acento : "#3C3C3C"}`, background: "#252526", padding: "16px 18px", minHeight: 110, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div style={{ fontFamily: texto.startsWith("/") ? MONO : UI, fontSize: size, color: texto ? (texto.startsWith("/") ? C.acento : "#E6E6E6") : "#7A7A7A", whiteSpace: "nowrap" }}>
      {texto || "Pregunta lo que quieras a Claude"}
      {foco && <Caret t={t} h={size + 2} />}
    </div>
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: texto ? C.acento : "#3C3C3C", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={22} height={22} viewBox="0 0 24 24"><path d="M12 19 V5 M5 12 L12 5 L19 12" stroke="#1E1E1E" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </div>
  </div>
);

/** Nevera (dibujo plano propio): dos puertas y tirador; la nota se pega encima. */
export const Nevera: React.FC<{ w: number }> = ({ w }) => {
  const h = w * 1.7;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.1, background: "#F2EEE6", border: `${w * 0.025}px solid ${C.borde}`, boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.36, height: w * 0.025, background: "#C9C2B6" }} />
      <div style={{ position: "absolute", left: w * 0.08, top: h * 0.12, width: w * 0.05, height: h * 0.16, borderRadius: 99, background: "#B5AEA2" }} />
      <div style={{ position: "absolute", left: w * 0.08, top: h * 0.46, width: w * 0.05, height: h * 0.22, borderRadius: 99, background: "#B5AEA2" }} />
    </div>
  );
};

/** Iconos pequeños de trazo (como los de los EP.1–13). */
type IcoP = { s?: number; color?: string };
const ico = (path: React.ReactNode) => ({ s = 48, color = C.texto }: IcoP) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">{path}</svg>
);
export const IcoDoc = ico(<><path d="M6 3 H14 L18 7 V21 H6 Z" /><path d="M9 12 H15 M9 16 H13" /></>);
export const IcoEstrella = ico(<path d="M12 3 L14.6 9 L21 9.5 L16 13.6 L17.6 20 L12 16.6 L6.4 20 L8 13.6 L3 9.5 L9.4 9 Z" />);
export const IcoCalendario = ico(<><rect x={3.5} y={5} width={17} height={15} rx={2.5} /><path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7" /></>);
export const IcoLlave = ico(<><circle cx={8} cy={12} r={4} /><path d="M12 12 H21 M18 12 V15 M15.5 12 V14" /></>);
export const IcoPersona = ico(<><circle cx={12} cy={8} r={4} /><path d="M4 21 A8 8 0 0 1 20 21" /></>);
export const IcoLupa = ico(<><circle cx={10.5} cy={10.5} r={6.5} /><path d="M15.5 15.5 L21 21" /></>);
export const IcoPluma = ico(<><path d="M4 20 L8 19 L19 8 L16 5 L5 16 Z" /><path d="M14 7 L17 10" /></>);

/** Número redondo coral (los «uno, dos, tres»). */
export const Numero: React.FC<{ n: number; s?: number }> = ({ n, s = 90 }) => (
  <div style={{ width: s, height: s, borderRadius: "50%", background: C.acento, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: TITULO, fontWeight: 800, fontSize: s * 0.55, color: OSC, boxShadow: `0 0 ${s * 0.4}px ${C.acento}66`, flexShrink: 0 }}>{n}</div>
);
