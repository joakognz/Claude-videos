/**
 * Iconos de la serie (desde el EP.14), dibujados en SVG y con personalidad: estilo pegatina (trazo de tinta grueso,
 * colores planos crema y coral, sombra dura desplazada) y, cuando tiene sentido, ojos que parpadean y miran.
 * Sustituyen a los antiguos (public/iconos/_antiguos/, solo para los episodios anteriores). Hay versión en PNG de cada
 * uno en public/iconos/ (scripts/iconos_png.mjs) para usarlos fuera de Remotion.
 * Todos reciben s (tamaño en px) y, si se animan, t (segundos) y sus parámetros de 0 a 1.
 */
import React from "react";
import { C, MONO, UI, clamp01 } from "../nucleo";
import { FT, tildes } from "./Mov";

export const INK = "#17130F";
export const CREMA = "#F6EEDC";
export const CORAL = "#D97757";
export const CORAL2 = "#F0A989";
export const OSCURO = "#2A2420";
export const ROJO = "#E5484D";
export const VERDE = "#5BB98C";
const TR = 4; // grosor del trazo (en unidades de un viewBox de 100)

const Lienzo: React.FC<{ s: number; children: React.ReactNode; vb?: string; sombra?: boolean; style?: React.CSSProperties }> = ({ s, children, vb = "0 0 100 100", sombra = true, style }) => {
  const [, , w, h] = vb.split(" ").map(Number);
  return (
    <svg width={s} height={(s * h) / w} viewBox={vb} style={{ display: "block", overflow: "visible", filter: sombra ? `drop-shadow(${s * 0.03}px ${s * 0.05}px 0 rgba(0,0,0,0.45))` : undefined, ...style }}>
      {children}
    </svg>
  );
};

/** Parpadeo determinista: devuelve la apertura de los ojos (0 cerrado, 1 abierto). */
export const parpadeo = (t: number, fase = 0) => {
  const ciclo = 3.1 + (fase % 1) * 1.3;
  const k = (t + fase * 2.7) % ciclo;
  return k < 0.14 ? Math.abs(k - 0.07) / 0.07 : 1;
};

/** Par de ojos (centro cx, cy). mira: desplazamiento de las pupilas (-1..1). */
export const Ojos: React.FC<{ cx: number; cy: number; sep?: number; r?: number; t: number; fase?: number; mira?: { x: number; y: number }; susto?: number }> = ({
  cx, cy, sep = 16, r = 7.5, t, fase = 0, mira = { x: 0, y: 0 }, susto = 0,
}) => {
  const a = parpadeo(t, fase);
  const rr = r * (1 + 0.25 * susto);
  return (
    <g>
      {[-1, 1].map((k) => (
        <g key={k}>
          <ellipse cx={cx + k * sep} cy={cy} rx={rr} ry={rr * 1.15 * Math.max(0.08, a)} fill="#FFFFFF" stroke={INK} strokeWidth={2.6} />
          {a > 0.4 && <circle cx={cx + k * sep + mira.x * rr * 0.45} cy={cy + mira.y * rr * 0.45} r={rr * (0.5 - 0.15 * susto)} fill={INK} />}
          {a > 0.4 && <circle cx={cx + k * sep + mira.x * rr * 0.45 + rr * 0.18} cy={cy + mira.y * rr * 0.45 - rr * 0.2} r={rr * 0.16} fill="#FFFFFF" />}
        </g>
      ))}
    </g>
  );
};

export const Boca: React.FC<{ cx: number; cy: number; w?: number; tipo?: "sonrisa" | "o" | "recta" | "mueca" }> = ({ cx, cy, w = 12, tipo = "sonrisa" }) =>
  tipo === "o" ? (
    <ellipse cx={cx} cy={cy + 2} rx={w * 0.45} ry={w * 0.6} fill={INK} />
  ) : tipo === "recta" ? (
    <path d={`M${cx - w / 2} ${cy} H${cx + w / 2}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
  ) : tipo === "mueca" ? (
    <path d={`M${cx - w / 2} ${cy + 2} Q${cx - w / 4} ${cy - 3} ${cx} ${cy + 1} T${cx + w / 2} ${cy - 1}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  ) : (
    <path d={`M${cx - w / 2} ${cy - 1} Q${cx} ${cy + w * 0.55} ${cx + w / 2} ${cy - 1}`} fill={INK} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
  );

// ── seguridad ───────────────────────────────────────────────────────────────────────────────────────────────────
/** Escudo con cara y candado en el pecho. `brillo` 0..1 (destello del borde). */
export const Escudo: React.FC<{ s: number; t: number; brillo?: number; cara?: "sonrisa" | "o" | "recta" }> = ({ s, t, brillo = 0, cara = "sonrisa" }) => (
  <Lienzo s={s}>
    <path d="M50 4 L88 16 V46 C88 72 70 88 50 96 C30 88 12 72 12 46 V16 Z" fill={CORAL} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <path d="M50 13 L79 22 V46 C79 66 66 79 50 86 C34 79 21 66 21 46 V22 Z" fill={CREMA} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M27 26 L45 20" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <Ojos cx={50} cy={40} sep={12} r={6} t={t} fase={0.3} />
    <Boca cx={50} cy={53} w={10} tipo={cara} />
    <rect x={40} y={62} width={20} height={15} rx={3.5} fill={CORAL} stroke={INK} strokeWidth={2.6} />
    <path d="M44 62 V58 A6 6 0 0 1 56 58 V62" fill="none" stroke={INK} strokeWidth={2.6} />
    <circle cx={50} cy={69} r={2.2} fill={INK} />
    {brillo > 0 && <path d="M50 4 L88 16 V46 C88 72 70 88 50 96 C30 88 12 72 12 46 V16 Z" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={brillo} />}
  </Lienzo>
);

/** Sobre de gala con sello de lacre. `abre` 0..1 levanta la solapa. */
export const SobreGala: React.FC<{ s: number; abre: number; children?: React.ReactNode }> = ({ s, abre, children }) => {
  const k = clamp01(abre);
  const flap = 1 - 2 * k; // 1 cerrada (hacia abajo), -1 abierta (hacia arriba)
  return (
    <div style={{ position: "relative", width: s, height: s * 0.68 }}>
      <Lienzo s={s} vb="0 0 140 96" style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={4} y={14} width={132} height={78} rx={8} fill="#EADFC6" stroke={INK} strokeWidth={TR} />
        {k > 0.5 && (
          <g transform={`translate(0 14) scale(1 ${flap}) translate(0 -14)`}>
            <path d="M4 14 L70 58 L136 14 Z" fill="#E2D5B9" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
          </g>
        )}
      </Lienzo>
      {/* lo que sale del sobre va entre el fondo y el frente */}
      <div style={{ position: "absolute", left: 0, top: 0, width: s, height: s * 0.68 }}>{children}</div>
      <Lienzo s={s} vb="0 0 140 96" sombra={false} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M4 40 L70 70 L136 40 V84 A8 8 0 0 1 128 92 H12 A8 8 0 0 1 4 84 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
        <path d="M4 92 L58 60 M136 92 L82 60" stroke={INK} strokeWidth={2.2} opacity={0.5} />
        {k <= 0.5 && (
          <g transform={`translate(0 14) scale(1 ${flap}) translate(0 -14)`}>
            <path d="M4 14 L70 58 L136 14 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
          </g>
        )}
        {k < 0.5 && (
          <g transform={`translate(70 ${14 + 44 * flap})`}>
            <circle r={13} fill={CORAL} stroke={INK} strokeWidth={3} />
            <path d="M0 -7 L2.2 -2.2 L7 -2 L3.2 1.4 L4.4 6.4 L0 3.6 L-4.4 6.4 L-3.2 1.4 L-7 -2 L-2.2 -2.2 Z" fill={CREMA} />
          </g>
        )}
      </Lienzo>
    </div>
  );
};

/** Corona (la ganadora). */
export const Corona: React.FC<{ s: number }> = ({ s }) => (
  <Lienzo s={s} vb="0 0 100 70">
    <path d="M8 60 L4 16 L28 36 L50 6 L72 36 L96 16 L92 60 Z" fill="#F4C152" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <rect x={8} y={56} width={84} height={10} rx={3} fill={CORAL} stroke={INK} strokeWidth={3} />
    {[28, 50, 72].map((x) => <circle key={x} cx={x} cy={44} r={4.5} fill={CREMA} stroke={INK} strokeWidth={2} />)}
  </Lienzo>
);

// ── la elección ─────────────────────────────────────────────────────────────────────────────────────────────────
/** Personaje bola (el que crea con IA y se salta la seguridad). `salto` 0..1 aplasta/estira. */
export const Bolita: React.FC<{ s: number; t: number; estira?: number; cara?: "sonrisa" | "o" | "mueca"; mira?: { x: number; y: number } }> = ({ s, t, estira = 0, cara = "sonrisa", mira }) => (
  <Lienzo s={s}>
    <g transform={`translate(50 92) scale(${1 - 0.18 * estira} ${1 + 0.22 * estira}) translate(-50 -92)`}>
      <ellipse cx={50} cy={56} rx={36} ry={36} fill={CORAL2} stroke={INK} strokeWidth={TR} />
      <path d="M26 40 Q34 28 46 28" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.75} />
      <Ojos cx={52} cy={52} sep={11} r={6.5} t={t} fase={0.7} mira={mira ?? { x: 0.6, y: 0 }} susto={cara === "o" ? 1 : 0} />
      <Boca cx={54} cy={68} w={11} tipo={cara} />
    </g>
  </Lienzo>
);

/** Chispa de IA (estrella de cuatro puntas). */
export const Chispa: React.FC<{ s: number; color?: string }> = ({ s, color = "#F4C152" }) => (
  <Lienzo s={s}>
    <path d="M50 4 C54 34 66 46 96 50 C66 54 54 66 50 96 C46 66 34 54 4 50 C34 46 46 34 50 4 Z" fill={color} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
  </Lienzo>
);

/** Triángulo de aviso con cara de susto. */
export const Aviso: React.FC<{ s: number; t: number }> = ({ s, t }) => (
  <Lienzo s={s}>
    <path d="M50 6 L96 88 H4 Z" fill="#F4C152" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <Ojos cx={50} cy={52} sep={10} r={6} t={t} fase={0.1} susto={1} />
    <Boca cx={50} cy={70} w={9} tipo="o" />
  </Lienzo>
);

/** Etiqueta de precio que se balancea (lo caro). */
export const Precio: React.FC<{ s: number; texto?: string }> = ({ s, texto = "€€€" }) => (
  <div style={{ position: "relative", width: s, height: s * 0.62 }}>
    <Lienzo s={s} vb="0 0 120 74" style={{ position: "absolute" }}>
      <path d="M4 37 L28 6 H112 A4 4 0 0 1 116 10 V64 A4 4 0 0 1 112 68 H28 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
      <circle cx={26} cy={37} r={6} fill={C.fondo} stroke={INK} strokeWidth={3} />
    </Lienzo>
    <div style={{ position: "absolute", left: s * 0.3, right: s * 0.06, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: s * 0.26, color: ROJO }}>{tildes(texto)}</div>
  </div>
);

/** Peldaño / bloque del camino con texto. `roto` 0..1 lo agrieta. */
export const Bloque: React.FC<{ w: number; h: number; texto: string; color?: string; tinta?: string; roto?: number; fantasma?: number }> = ({ w, h, texto, color = CREMA, tinta = INK, roto = 0, fantasma = 0 }) => (
  <div style={{ position: "relative", width: w, height: h }}>
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", overflow: "visible", filter: fantasma ? undefined : "drop-shadow(5px 8px 0 rgba(0,0,0,0.45))" }}>
      <rect x={3} y={3} width={w - 6} height={h - 6} rx={18} fill={fantasma ? "transparent" : color} stroke={fantasma ? C.acento : INK} strokeWidth={fantasma ? 5 : 6} strokeDasharray={fantasma ? "18 14" : undefined} />
      {roto > 0 && (
        <path d={`M${w * 0.52} 3 L${w * 0.44} ${h * 0.35} L${w * 0.58} ${h * 0.55} L${w * 0.47} ${h - 3}`} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - roto} />
      )}
    </svg>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: Math.min(h * 0.3, w * 0.1), color: fantasma ? C.acento : tinta, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{tildes(texto)}</div>
  </div>
);

// ── la regla ────────────────────────────────────────────────────────────────────────────────────────────────────
/** Medidor de riesgo: `aguja` 0 (bajo, verde) .. 1 (alto, rojo). */
export const Medidor: React.FC<{ s: number; aguja: number; t: number }> = ({ s, aguja, t }) => {
  const ang = -80 + 160 * aguja;
  const arco = (a0: number, a1: number) => {
    const p = (a: number) => [50 + 38 * Math.sin((a * Math.PI) / 180), 62 - 38 * Math.cos((a * Math.PI) / 180)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return `M${x0} ${y0} A38 38 0 0 1 ${x1} ${y1}`;
  };
  return (
    <Lienzo s={s} vb="0 0 100 80">
      <path d="M6 66 A44 44 0 0 1 94 66 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
      <path d={arco(-80, -28)} stroke={VERDE} strokeWidth={9} fill="none" />
      <path d={arco(-26, 26)} stroke="#F4C152" strokeWidth={9} fill="none" />
      <path d={arco(28, 80)} stroke={ROJO} strokeWidth={9} fill="none" />
      <g transform={`rotate(${ang + Math.sin(t * 9) * 1.5} 50 62)`}>
        <path d="M47 62 L50 26 L53 62 Z" fill={INK} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      </g>
      <circle cx={50} cy={62} r={6} fill={CORAL} stroke={INK} strokeWidth={3} />
    </Lienzo>
  );
};

/** Varita mágica con estrellitas (los milagros). */
export const Varita: React.FC<{ s: number; t: number }> = ({ s, t }) => (
  <Lienzo s={s}>
    <path d="M14 90 L58 46" stroke={INK} strokeWidth={13} strokeLinecap="round" />
    <path d="M14 90 L58 46" stroke={OSCURO} strokeWidth={7} strokeLinecap="round" />
    <path d="M50 54 L58 46" stroke={CREMA} strokeWidth={7} strokeLinecap="round" />
    <path d="M70 12 L75 26 L90 27 L78 36 L82 50 L70 42 L58 50 L62 36 L50 27 L65 26 Z" fill="#F4C152" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" transform={`rotate(${Math.sin(t * 3) * 8} 70 32)`} />
    {[[30, 30], [88, 64], [40, 14]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3 + 1.5 * Math.sin(t * 5 + i * 2)} fill="#F4C152" stroke={INK} strokeWidth={1.6} />
    ))}
  </Lienzo>
);

// ── skills ──────────────────────────────────────────────────────────────────────────────────────────────────────
/** Documento SKILL.md con esquina doblada. `lineas` 0..1 escritas; `oculta` 0..1 enseña la línea maliciosa. */
export const DocSkill: React.FC<{ s: number; t: number; lineas?: number; oculta?: number; cara?: boolean; titulo?: string }> = ({ s, t, lineas = 1, oculta = 0, cara = true, titulo = "SKILL.md" }) => {
  const anchos = [62, 48, 56, 40, 52];
  return (
    <div style={{ position: "relative", width: s * 0.8, height: s }}>
      <Lienzo s={s * 0.8} vb="0 0 80 100" style={{ position: "absolute" }}>
        <path d="M6 4 H56 L76 24 V94 A3 3 0 0 1 73 97 H6 A3 3 0 0 1 3 94 V7 A3 3 0 0 1 6 4 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
        <path d="M56 4 V24 H76" fill={CORAL2} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {anchos.map((w, i) => {
          const k = clamp01(lineas * anchos.length - i);
          return k > 0 ? <rect key={i} x={11} y={38 + i * 10.5} width={w * k} height={5} rx={2.5} fill={i === 3 && oculta > 0 ? ROJO : "#C9BBA0"} opacity={i === 3 && oculta > 0 ? 0.35 + 0.65 * oculta : 1} /> : null;
        })}
        {oculta > 0 && <rect x={7} y={66.5} width={66} height={12} rx={3} fill="none" stroke={ROJO} strokeWidth={2.4} strokeDasharray="4 3" opacity={oculta} />}
        {cara && <Ojos cx={40} cy={27} sep={9} r={4.6} t={t} fase={0.5} mira={{ x: oculta > 0.5 ? -0.8 : 0, y: 0 }} susto={oculta} />}
      </Lienzo>
      <div style={{ position: "absolute", left: s * 0.09, top: s * 0.045, fontFamily: MONO, fontWeight: 700, fontSize: s * 0.075, color: INK }}>{titulo}</div>
    </div>
  );
};

/** Lápiz gordito. */
export const Lapiz: React.FC<{ s: number }> = ({ s }) => (
  <Lienzo s={s}>
    <g transform="rotate(40 50 50)">
      <rect x={38} y={6} width={24} height={60} rx={3} fill="#F4C152" stroke={INK} strokeWidth={TR} />
      <rect x={38} y={6} width={24} height={12} rx={3} fill={CORAL2} stroke={INK} strokeWidth={TR} />
      <path d="M38 66 L50 92 L62 66 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
      <path d="M45.5 82 L50 92 L54.5 82 Z" fill={INK} />
      <path d="M50 18 V66" stroke={INK} strokeWidth={2} opacity={0.35} />
    </g>
  </Lienzo>
);

/** Bichito con cuernos que se esconde (el ataque escondido). */
export const Bicho: React.FC<{ s: number; t: number; mira?: { x: number; y: number } }> = ({ s, t, mira = { x: 0.7, y: -0.2 } }) => (
  <Lienzo s={s}>
    <path d="M30 34 L22 10 L40 26 M70 34 L78 10 L60 26" fill={ROJO} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
    <ellipse cx={50} cy={58} rx={34} ry={32} fill="#3B2A4A" stroke={INK} strokeWidth={TR} />
    <Ojos cx={50} cy={52} sep={12} r={7} t={t} fase={0.9} mira={mira} />
    <path d="M38 72 L42 67 L46 72 L50 67 L54 72 L58 67 L62 72" fill="none" stroke="#FFFFFF" strokeWidth={2.6} strokeLinejoin="round" />
    {[[22, 86], [78, 86]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9} ry={5} fill="#3B2A4A" stroke={INK} strokeWidth={3} />)}
  </Lienzo>
);

/** Cara de sorpresa (boca abierta). `abre` 0..1. */
export const Sorpresa: React.FC<{ s: number; t: number; abre: number }> = ({ s, t, abre }) => (
  <Lienzo s={s}>
    <circle cx={50} cy={52} r={44} fill="#F4C152" stroke={INK} strokeWidth={TR} />
    <path d="M24 26 Q32 18 40 24 M60 24 Q68 18 76 26" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" transform={`translate(0 ${-6 * abre})`} />
    <Ojos cx={50} cy={40} sep={15} r={7.5} t={t} fase={0.2} susto={abre} />
    <ellipse cx={50} cy={70} rx={8 + 3 * abre} ry={4 + 12 * abre} fill={INK} />
    <ellipse cx={50} cy={74 + 4 * abre} rx={5 * abre} ry={4 * abre} fill={ROJO} />
    <circle cx={22} cy={60} r={6} fill={CORAL2} opacity={0.7} />
    <circle cx={78} cy={60} r={6} fill={CORAL2} opacity={0.7} />
  </Lienzo>
);

/** Bocadillos de gente que habla (todo el mundo habla de ellas). */
export const Charla: React.FC<{ s: number; t: number; color?: string }> = ({ s, t, color = CREMA }) => (
  <Lienzo s={s} vb="0 0 100 80">
    <path d="M8 8 H72 A6 6 0 0 1 78 14 V44 A6 6 0 0 1 72 50 H34 L20 62 L22 50 H8 A6 6 0 0 1 2 44 V14 A6 6 0 0 1 8 8 Z" fill={color} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => <circle key={i} cx={24 + i * 16} cy={29 - Math.max(0, Math.sin(t * 7 - i * 0.9)) * 4} r={4.5} fill={INK} />)}
  </Lienzo>
);

// ── lo básico ───────────────────────────────────────────────────────────────────────────────────────────────────
/** Llave con cara en el ojo de la llave. */
export const Llave: React.FC<{ s: number; t: number; cara?: "sonrisa" | "o" | "mueca" }> = ({ s, t, cara = "sonrisa" }) => (
  <Lienzo s={s} vb="0 0 120 70">
    <path d="M58 30 H112 V40 H104 V52 H94 V40 H86 V48 H76 V40 H58 Z" fill="#F4C152" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <circle cx={34} cy={35} r={28} fill="#F4C152" stroke={INK} strokeWidth={TR} />
    <Ojos cx={34} cy={31} sep={9} r={5.5} t={t} fase={0.4} susto={cara === "o" ? 1 : 0} />
    <Boca cx={34} cy={45} w={9} tipo={cara} />
  </Lienzo>
);

/** Archivo .env con la clave (ficticia). */
export const ArchivoEnv: React.FC<{ s: number; candado?: number }> = ({ s, candado = 0 }) => (
  <div style={{ position: "relative", width: s, height: s * 0.62 }}>
    <Lienzo s={s} vb="0 0 120 74" style={{ position: "absolute" }}>
      <rect x={3} y={3} width={114} height={68} rx={8} fill={OSCURO} stroke={INK} strokeWidth={TR} />
      <rect x={3} y={3} width={114} height={16} rx={8} fill="#3A322C" stroke={INK} strokeWidth={TR} />
      {[0, 1, 2].map((i) => <circle key={i} cx={13 + i * 8} cy={11} r={2.6} fill={[ROJO, "#F4C152", VERDE][i]} />)}
    </Lienzo>
    <div style={{ position: "absolute", left: s * 0.08, top: s * 0.2, fontFamily: MONO, fontWeight: 700, fontSize: s * 0.075, color: CORAL2, lineHeight: 1.6 }}>
      <div style={{ color: "#8C93A3" }}>.env</div>
      <div>CLAVE=FICTICIA_••••</div>
    </div>
    {candado > 0 && (
      <div style={{ position: "absolute", right: -s * 0.1, bottom: -s * 0.12, transform: `scale(${candado})` }}>
        <Candado s={s * 0.34} cierra={candado} />
      </div>
    )}
  </div>
);

/** Candado redondito. `cierra` 0..1 baja el arco. */
export const Candado: React.FC<{ s: number; cierra?: number }> = ({ s, cierra = 1 }) => (
  <Lienzo s={s}>
    {/* abierto: el arco sube y su pata izquierda sale del cuerpo */}
    <g transform={`translate(0 ${-14 * (1 - cierra)})`}>
      <path d={`M30 ${48 - 14 * (1 - cierra)} V30 A20 20 0 0 1 70 30 V${48 + 14 * (1 - cierra)}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d={`M30 ${48 - 14 * (1 - cierra)} V30 A20 20 0 0 1 70 30 V${48 + 14 * (1 - cierra)}`} fill="none" stroke="#B9AE98" strokeWidth={6} strokeLinecap="round" />
    </g>
    <rect x={14} y={44} width={72} height={52} rx={12} fill={CORAL} stroke={INK} strokeWidth={TR} />
    <circle cx={50} cy={66} r={7} fill={INK} />
    <path d="M50 70 V82" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </Lienzo>
);

/** Panel de interruptores (permisos). `estados` 0..1 por interruptor. */
export const Interruptores: React.FC<{ s: number; estados: number[]; etiquetas?: string[] }> = ({ s, estados, etiquetas = [] }) => (
  <div style={{ position: "relative", width: s, height: s * 0.2 * estados.length + s * 0.08, borderRadius: s * 0.08, background: CREMA, border: `${s * 0.025}px solid ${INK}`, boxShadow: `${s * 0.03}px ${s * 0.05}px 0 rgba(0,0,0,0.45)`, padding: `${s * 0.04}px ${s * 0.07}px`, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-around" }}>
    {estados.map((e, i) => (
      <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: s * 0.05 }}>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: s * 0.075, color: INK, whiteSpace: "nowrap" }}>{etiquetas[i] ?? ""}</div>
        <div style={{ position: "relative", width: s * 0.26, height: s * 0.13, borderRadius: 999, background: e > 0.5 ? VERDE : "#C9BBA0", border: `${s * 0.018}px solid ${INK}`, flexShrink: 0 }}>
          <div style={{ position: "absolute", top: s * 0.008, left: s * 0.01 + e * s * 0.12, width: s * 0.1, height: s * 0.1, borderRadius: "50%", background: "#FFFFFF", border: `${s * 0.015}px solid ${INK}` }} />
        </div>
      </div>
    ))}
  </div>
);

/** Ficha de cliente (datos) con candado. */
export const FichaCliente: React.FC<{ s: number; t: number; candado?: number }> = ({ s, t, candado = 0 }) => (
  <div style={{ position: "relative", width: s, height: s * 0.64 }}>
    <Lienzo s={s} vb="0 0 120 76" style={{ position: "absolute" }}>
      <rect x={3} y={3} width={114} height={70} rx={9} fill={CREMA} stroke={INK} strokeWidth={TR} />
      <circle cx={30} cy={33} r={15} fill={CORAL2} stroke={INK} strokeWidth={3} />
      <Ojos cx={30} cy={31} sep={5.5} r={3.2} t={t} fase={0.6} />
      <path d="M14 66 A16 14 0 0 1 46 66" fill={CORAL} stroke={INK} strokeWidth={3} />
      {[22, 34, 46].map((y, i) => <rect key={y} x={56} y={y} width={[48, 38, 44][i]} height={6} rx={3} fill="#C9BBA0" />)}
    </Lienzo>
    {candado > 0 && (
      <div style={{ position: "absolute", right: -s * 0.08, bottom: -s * 0.1, transform: `scale(${Math.min(1, candado * 1.2)})` }}>
        <Candado s={s * 0.34} cierra={candado} />
      </div>
    )}
  </div>
);

/** Nube con flecha circular (copias de seguridad). `gira` en vueltas. */
export const NubeCopia: React.FC<{ s: number; t: number; gira: number }> = ({ s, t, gira }) => (
  <Lienzo s={s} vb="0 0 120 84">
    <path d="M30 76 A22 22 0 0 1 26 32 A26 26 0 0 1 76 22 A22 22 0 0 1 98 76 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <g transform={`rotate(${gira * 360} 62 52)`}>
      <path d="M48 52 A14 14 0 1 1 62 66" fill="none" stroke={CORAL} strokeWidth={6} strokeLinecap="round" />
      <path d="M56 66 L64 66 L62 58" fill="none" stroke={CORAL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" transform="rotate(10 62 66)" />
    </g>
    <Ojos cx={40} cy={50} sep={7} r={4} t={t} fase={0.15} />
  </Lienzo>
);

// ── nacer seguros ───────────────────────────────────────────────────────────────────────────────────────────────
export const Web: React.FC<{ s: number }> = ({ s }) => (
  <Lienzo s={s} vb="0 0 100 80">
    <rect x={3} y={3} width={94} height={74} rx={8} fill={CREMA} stroke={INK} strokeWidth={TR} />
    <path d="M3 18 H97" stroke={INK} strokeWidth={3} />
    {[0, 1, 2].map((i) => <circle key={i} cx={12 + i * 8} cy={10.5} r={2.6} fill={[ROJO, "#F4C152", VERDE][i]} />)}
    <rect x={12} y={27} width={44} height={8} rx={4} fill={CORAL} />
    <rect x={12} y={41} width={34} height={5} rx={2.5} fill="#C9BBA0" />
    <rect x={12} y={51} width={28} height={5} rx={2.5} fill="#C9BBA0" />
    <rect x={62} y={27} width={26} height={38} rx={5} fill={CORAL2} stroke={INK} strokeWidth={2.4} />
  </Lienzo>
);

export const Movil: React.FC<{ s: number }> = ({ s }) => (
  <Lienzo s={s} vb="0 0 60 100">
    <rect x={4} y={3} width={52} height={94} rx={10} fill={OSCURO} stroke={INK} strokeWidth={TR} />
    <rect x={9} y={12} width={42} height={74} rx={4} fill={CREMA} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={13 + (i % 2) * 19} y={18 + Math.floor(i / 2) * 19} width={15} height={15} rx={4} fill={[CORAL, "#F4C152", VERDE, CORAL2][i]} stroke={INK} strokeWidth={1.8} />)}
    <rect x={13} y={60} width={34} height={5} rx={2.5} fill="#C9BBA0" />
    <rect x={22} y={90} width={16} height={3} rx={1.5} fill="#8C93A3" />
  </Lienzo>
);

/** Programa para clientes: panel con gráfica y usuarios. */
export const Programa: React.FC<{ s: number }> = ({ s }) => (
  <Lienzo s={s} vb="0 0 100 80">
    <rect x={3} y={3} width={94} height={74} rx={8} fill={CREMA} stroke={INK} strokeWidth={TR} />
    <rect x={3} y={3} width={22} height={74} rx={8} fill={CORAL} stroke={INK} strokeWidth={TR} />
    {[0, 1, 2].map((i) => <circle key={i} cx={14} cy={20 + i * 16} r={5} fill={CREMA} stroke={INK} strokeWidth={2} />)}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={36 + i * 14} y={64 - [18, 30, 24, 40][i]} width={9} height={[18, 30, 24, 40][i]} rx={2} fill={i === 3 ? CORAL : CORAL2} stroke={INK} strokeWidth={2} />)}
    <path d="M32 66 H92" stroke={INK} strokeWidth={2.4} />
  </Lienzo>
);

/** Engranajes que giran (automatizaciones). */
export const Engranajes: React.FC<{ s: number; t: number }> = ({ s, t }) => {
  const rueda = (cx: number, cy: number, R: number, n: number, rot: number, fill: string) => {
    const pts: string[] = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (i / (n * 2)) * Math.PI * 2;
      const rr = i % 2 ? R : R + R * 0.24;
      const a2 = a + Math.PI / (n * 2);
      pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`, `${cx + rr * Math.cos(a2)},${cy + rr * Math.sin(a2)}`);
    }
    return (
      <g transform={`rotate(${rot} ${cx} ${cy})`}>
        <polygon points={pts.join(" ")} fill={fill} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
        <circle cx={cx} cy={cy} r={R * 0.35} fill={CREMA} stroke={INK} strokeWidth={3} />
      </g>
    );
  };
  return (
    <Lienzo s={s}>
      {rueda(38, 58, 26, 8, t * 60, CORAL)}
      {rueda(74, 30, 17, 6, -t * 92 + 15, "#F4C152")}
    </Lienzo>
  );
};

/** Cuadro de mensaje (lo que le dices a Claude). */
export const Mensaje: React.FC<{ w: number; texto: string; caret?: boolean; logo?: React.ReactNode }> = ({ w, texto, caret, logo }) => (
  <div style={{ width: w, borderRadius: w * 0.05, background: CREMA, border: `${w * 0.008}px solid ${INK}`, boxShadow: `${w * 0.012}px ${w * 0.02}px 0 rgba(0,0,0,0.45)`, padding: `${w * 0.04}px ${w * 0.05}px`, boxSizing: "border-box", display: "flex", gap: w * 0.035, alignItems: "flex-start" }}>
    {logo}
    <div style={{ flex: 1, fontFamily: MONO, fontWeight: 500, fontSize: w * 0.04, color: INK, lineHeight: 1.45, whiteSpace: "pre-wrap", minHeight: w * 0.12 }}>
      {texto}
      {caret && <span style={{ display: "inline-block", width: w * 0.012, height: w * 0.045, background: CORAL, verticalAlign: "middle", marginLeft: 3 }} />}
    </div>
  </div>
);

// ── negocios ────────────────────────────────────────────────────────────────────────────────────────────────────
/** Fachada de tienda con toldo de rayas y letrero. */
export const Fachada: React.FC<{ w: number; nombre: string; toldo: string; t: number; fase?: number }> = ({ w, nombre, toldo, t, fase = 0 }) => {
  const h = w * 1.05;
  const rayas = 6;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <Lienzo s={w} vb="0 0 100 105" style={{ position: "absolute" }}>
        <rect x={6} y={18} width={88} height={84} rx={4} fill={CREMA} stroke={INK} strokeWidth={TR} />
        <rect x={10} y={4} width={80} height={18} rx={4} fill={OSCURO} stroke={INK} strokeWidth={TR} />
        {Array.from({ length: rayas }).map((_, i) => (
          <path key={i} d={`M${4 + (i * 92) / rayas} 26 H${4 + ((i + 1) * 92) / rayas} V36 Q${4 + ((i + 0.5) * 92) / rayas} 44 ${4 + (i * 92) / rayas} 36 Z`} fill={i % 2 ? CREMA : toldo} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
        ))}
        <rect x={16} y={52} width={30} height={26} rx={3} fill="#BFD7EA" stroke={INK} strokeWidth={3} />
        <rect x={56} y={52} width={28} height={50} rx={3} fill={toldo} stroke={INK} strokeWidth={3} />
        <circle cx={78} cy={78} r={2.4} fill={INK} />
        <Ojos cx={31} cy={64} sep={6.5} r={3.6} t={t} fase={fase} />
      </Lienzo>
      <div style={{ position: "absolute", left: w * 0.1, right: w * 0.1, top: w * 0.045, height: w * 0.17, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: w * 0.085, color: CREMA, whiteSpace: "nowrap", letterSpacing: 0.5 }}>{tildes(nombre)}</div>
    </div>
  );
};

// ── recursos ────────────────────────────────────────────────────────────────────────────────────────────────────
/** Carpeta con pestaña y etiqueta. `abre` 0..1 inclina la tapa. */
export const Carpeta: React.FC<{ s: number; abre?: number; etiqueta?: string; color?: string; children?: React.ReactNode }> = ({ s, abre = 0, etiqueta, color = CORAL, children }) => (
  <div style={{ position: "relative", width: s, height: s * 0.78 }}>
    <Lienzo s={s} vb="0 0 100 78" style={{ position: "absolute" }}>
      <path d="M4 12 A4 4 0 0 1 8 8 H36 L44 16 H92 A4 4 0 0 1 96 20 V72 A4 4 0 0 1 92 76 H8 A4 4 0 0 1 4 72 Z" fill={color} stroke={INK} strokeWidth={TR} strokeLinejoin="round" style={{ filter: "brightness(0.82)" }} />
    </Lienzo>
    <div style={{ position: "absolute", left: 0, top: 0, width: s, height: s * 0.78 }}>{children}</div>
    <Lienzo s={s} vb="0 0 100 78" sombra={false} style={{ position: "absolute", transformOrigin: "50% 98%", transform: `perspective(${s * 3}px) rotateX(${abre * 48}deg)` }}>
      <path d="M4 26 A4 4 0 0 1 8 22 H92 A4 4 0 0 1 96 26 V72 A4 4 0 0 1 92 76 H8 A4 4 0 0 1 4 72 Z" fill={color} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
      <path d="M12 32 H40" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
    </Lienzo>
    {etiqueta && (
      <div style={{ position: "absolute", left: 0, right: 0, top: s * 0.38, textAlign: "center", fontFamily: FT, fontWeight: 800, fontSize: s * 0.11, color: INK, whiteSpace: "nowrap", transformOrigin: "50% 160%", transform: `perspective(${s * 3}px) rotateX(${abre * 48}deg)` }}>{tildes(etiqueta)}</div>
    )}
  </div>
);

/** Miniatura de recurso de cada episodio: esquema, guía de texto, guía visual, práctica (ficha de ejercicios) o paso a
 *  paso (vídeo). */
export const Recurso: React.FC<{ s: number; tipo: "esquema" | "texto" | "visual" | "practica" | "paso" }> = ({ s, tipo }) => (
  <Lienzo s={s} vb="0 0 80 100">
    <rect x={3} y={3} width={74} height={94} rx={7} fill={CREMA} stroke={INK} strokeWidth={TR} />
    {tipo === "esquema" && (
      <g stroke={INK} strokeWidth={2.6} strokeLinejoin="round">
        <rect x={26} y={12} width={28} height={16} rx={4} fill={CORAL} />
        <rect x={10} y={46} width={26} height={16} rx={4} fill={CORAL2} />
        <rect x={44} y={46} width={26} height={16} rx={4} fill="#F4C152" />
        <rect x={27} y={76} width={26} height={14} rx={4} fill={VERDE} />
        <path d="M40 28 V36 H23 V46 M40 36 H57 V46 M23 62 V69 H40 V76 M57 62 V69 H40" fill="none" />
      </g>
    )}
    {tipo === "texto" && (
      <g>
        <rect x={12} y={14} width={42} height={8} rx={4} fill={CORAL} />
        {[30, 40, 50, 60, 70, 80].map((y, i) => <rect key={y} x={12} y={y} width={[56, 50, 54, 40, 52, 30][i]} height={5} rx={2.5} fill="#C9BBA0" />)}
      </g>
    )}
    {tipo === "visual" && (
      <g stroke={INK} strokeWidth={2.6} strokeLinejoin="round">
        <rect x={10} y={12} width={60} height={46} rx={5} fill="#BFD7EA" />
        <circle cx={54} cy={26} r={7} fill="#F4C152" />
        <path d="M10 52 L30 32 L44 46 L52 38 L70 54 V58 H10 Z" fill={VERDE} />
        <rect x={10} y={68} width={44} height={6} rx={3} fill={CORAL} stroke="none" />
        <rect x={10} y={80} width={32} height={5} rx={2.5} fill="#C9BBA0" stroke="none" />
      </g>
    )}
    {tipo === "practica" && (
      <g strokeLinejoin="round">
        <rect x={12} y={12} width={38} height={8} rx={4} fill={CORAL} />
        {[30, 50, 70].map((y, i) => (
          <g key={y}>
            <rect x={12} y={y} width={13} height={13} rx={3} fill={i < 2 ? VERDE : CREMA} stroke={INK} strokeWidth={2.6} />
            {i < 2 && <path d={`M15 ${y + 6.5} L18 ${y + 9.5} L23 ${y + 3.5}`} fill="none" stroke={CREMA} strokeWidth={2.6} strokeLinecap="round" />}
            <rect x={31} y={y + 4} width={[34, 28, 24][i]} height={5} rx={2.5} fill="#C9BBA0" />
          </g>
        ))}
        <g transform="translate(56 66) rotate(35)">
          <rect x={-4} y={-22} width={8} height={26} rx={2} fill="#F4C152" stroke={INK} strokeWidth={2.4} />
          <path d="M-4 4 L0 12 L4 4 Z" fill={CREMA} stroke={INK} strokeWidth={2.2} />
        </g>
      </g>
    )}
    {tipo === "paso" && (
      <g strokeLinejoin="round">
        <rect x={10} y={12} width={60} height={42} rx={6} fill={OSCURO} stroke={INK} strokeWidth={2.6} />
        <circle cx={40} cy={33} r={12} fill={CORAL} stroke={INK} strokeWidth={2.6} />
        <path d="M36 26.5 L46 33 L36 39.5 Z" fill={CREMA} />
        <rect x={10} y={58} width={60} height={4} rx={2} fill="#C9BBA0" />
        <rect x={10} y={58} width={26} height={4} rx={2} fill={CORAL} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={18 + i * 22} cy={80} r={8} fill={i === 0 ? CORAL : CREMA} stroke={INK} strokeWidth={2.4} />
            <text x={18 + i * 22} y={83.5} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={10} fill={INK}>{i + 1}</text>
          </g>
        ))}
        <path d="M26 80 H32 M48 80 H54" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    )}
  </Lienzo>
);

// ── comunes ─────────────────────────────────────────────────────────────────────────────────────────────────────
/** Pegatina redonda de ✓ o ✗. `p` 0..1 dibuja el trazo. */
export const Pegatina: React.FC<{ s: number; tipo: "check" | "cruz"; p?: number }> = ({ s, tipo, p = 1 }) => (
  <Lienzo s={s}>
    <circle cx={50} cy={50} r={44} fill={tipo === "check" ? VERDE : ROJO} stroke={INK} strokeWidth={TR} />
    {tipo === "check" ? (
      <path d="M28 52 L44 67 L73 35" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} />
    ) : (
      <path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} />
    )}
  </Lienzo>
);

/** Eslabón de enlace. */
export const Enlace: React.FC<{ s: number }> = ({ s }) => (
  <Lienzo s={s}>
    <g transform="rotate(-40 50 50)" fill="none" strokeLinecap="round">
      <rect x={8} y={36} width={46} height={28} rx={14} stroke={INK} strokeWidth={12} />
      <rect x={46} y={36} width={46} height={28} rx={14} stroke={INK} strokeWidth={12} />
      <rect x={8} y={36} width={46} height={28} rx={14} stroke={CORAL} strokeWidth={6} />
      <rect x={46} y={36} width={46} height={28} rx={14} stroke="#F4C152" strokeWidth={6} />
    </g>
  </Lienzo>
);

/** Dedo que toca (mano con personalidad). */
export const Dedo: React.FC<{ s: number }> = ({ s }) => (
  <Lienzo s={s} vb="0 0 80 100">
    <path d="M30 50 V14 A8 8 0 0 1 46 14 V44 L64 47 A10 10 0 0 1 72 58 L68 82 A14 14 0 0 1 54 94 H38 A14 14 0 0 1 26 87 L10 64 A7 7 0 0 1 20 54 L30 62 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <path d="M46 44 V58 M58 47 V60" stroke={INK} strokeWidth={2.4} strokeLinecap="round" opacity={0.5} />
  </Lienzo>
);

// ── EP.15 · la cocina de las skills ─────────────────────────────────────────────────────────────────────────────
/** Cocinero con gorro alto y pañuelo coral. `children` va en el pecho del delantal (p. ej. el logo de Claude).
 *  `cara`: sonrisa / o (susto) / mueca. `lee` 0..1 inclina la cabeza para leer. */
export const Cocinero: React.FC<{ s: number; t: number; mira?: { x: number; y: number }; cara?: "sonrisa" | "o" | "mueca"; lee?: number; children?: React.ReactNode }> = ({ s, t, mira = { x: 0, y: 0 }, cara = "sonrisa", lee = 0, children }) => (
  <div style={{ position: "relative", width: s, height: s * 1.3 }}>
    <Lienzo s={s} vb="0 0 100 130" style={{ position: "absolute" }}>
      {/* cuerpo y delantal */}
      <path d="M14 128 V104 A26 26 0 0 1 40 78 H60 A26 26 0 0 1 86 104 V128 Z" fill="#FFFFFF" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
      <path d="M32 128 V96 H68 V128" fill={CREMA} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M38 80 L50 92 L62 80 L58 76 H42 Z" fill={CORAL} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <g transform={`rotate(${-8 * lee} 50 74)`}>
        {/* cabeza */}
        <circle cx={50} cy={56} r={22} fill="#F3C9A6" stroke={INK} strokeWidth={TR} />
        <circle cx={34} cy={62} r={3.6} fill={CORAL2} opacity={0.8} />
        <circle cx={66} cy={62} r={3.6} fill={CORAL2} opacity={0.8} />
        <Ojos cx={50} cy={54} sep={9} r={5} t={t} fase={0.3} mira={mira} susto={cara === "o" ? 1 : 0} />
        <path d="M41 66 Q45 63 50 65 Q55 63 59 66" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <Boca cx={50} cy={71} w={9} tipo={cara} />
        {/* gorro */}
        <path d="M30 38 C18 34 18 14 32 14 C34 2 50 0 54 10 C62 2 80 6 76 20 C86 22 84 38 70 38 Z" fill="#FFFFFF" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
        <rect x={30} y={34} width={40} height={9} rx={2} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        <path d="M40 18 Q42 26 40 32 M56 16 Q58 24 56 32" fill="none" stroke={INK} strokeWidth={2} opacity={0.35} />
      </g>
    </Lienzo>
    {children && <div style={{ position: "absolute", left: s * 0.5, top: s * 1.12, transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>}
  </div>
);

/** Lomo de recetario de pie en la estantería, con su nombre en vertical. `luz` 0..1 lo enciende en coral. */
export const Lomo: React.FC<{ w: number; h: number; nombre: string; color?: string; luz?: number }> = ({ w, h, nombre, color = CREMA, luz = 0 }) => (
  <div style={{ position: "relative", width: w, height: h, borderRadius: w * 0.12, background: luz > 0.5 ? CORAL : color, border: `${Math.max(3, w * 0.06)}px solid ${INK}`, boxSizing: "border-box", boxShadow: `${w * 0.06}px ${w * 0.08}px 0 rgba(0,0,0,0.45)${luz > 0 ? `, 0 0 ${50 * luz}px rgba(217,119,87,${0.8 * luz})` : ""}`, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.08, height: Math.max(4, w * 0.08), background: INK, opacity: 0.8 }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: h * 0.08, height: Math.max(4, w * 0.08), background: INK, opacity: 0.8 }} />
    <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%) rotate(-90deg)", fontFamily: MONO, fontWeight: 700, fontSize: Math.min(w * 0.36, (h * 0.78) / Math.max(6, nombre.length) * 1.55), color: INK, whiteSpace: "nowrap" }}>{nombre}</div>
  </div>
);

/** Recetario: libro con cara que se abre (`abre` 0..1). Abierto enseña la receta: `lineas` (0..1) la va escribiendo. */
export const Recetario: React.FC<{ s: number; t: number; abre?: number; titulo?: string; lineas?: number; receta?: string[]; color?: string; cara?: boolean }> = ({ s, t, abre = 0, titulo = "RECETAS", lineas = 1, receta, color = CORAL, cara = true }) => {
  const w = s;
  const h = s * 0.72;
  const rot = -178 * abre;
  const filas = receta ?? ["", "", "", "", ""];
  return (
    <div style={{ position: "relative", width: w * 2, height: h, perspective: w * 4 }}>
      {/* página derecha (la receta) */}
      <div style={{ position: "absolute", left: w, top: 0, width: w, height: h, background: "#FFFDF6", border: `${w * 0.018}px solid ${INK}`, borderRadius: `0 ${w * 0.04}px ${w * 0.04}px 0`, boxSizing: "border-box", boxShadow: `${w * 0.03}px ${w * 0.045}px 0 rgba(0,0,0,0.45)`, padding: `${h * 0.1}px ${w * 0.08}px`, opacity: abre > 0.02 ? 1 : 0 }}>
        {filas.map((f, i) => {
          const k = clamp01(lineas * filas.length - i);
          return f ? (
            <div key={i} style={{ fontFamily: MONO, fontWeight: 700, fontSize: w * 0.065, color: i === 0 ? CORAL : INK, lineHeight: 1.55, whiteSpace: "nowrap", opacity: k, clipPath: `inset(0 ${100 - k * 100}% 0 0)` }}>{f}</div>
          ) : (
            <div key={i} style={{ height: h * 0.07, width: `${[70, 88, 60, 80, 52][i % 5] * k}%`, background: "#D9CCB2", borderRadius: 6, marginBottom: h * 0.075 }} />
          );
        })}
      </div>
      {/* página izquierda (se ve al abrir) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#F6EEDC", border: `${w * 0.018}px solid ${INK}`, borderRadius: `${w * 0.04}px 0 0 ${w * 0.04}px`, boxSizing: "border-box", opacity: abre > 0.5 ? 1 : 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: w * 0.1, color: CORAL, textAlign: "center", lineHeight: 1.1 }}>{tildes(titulo)}</div>
      </div>
      {/* tapa */}
      <div style={{ position: "absolute", left: w, top: 0, width: w, height: h, transformOrigin: "0% 50%", transform: `rotateY(${rot}deg)`, backfaceVisibility: "hidden", background: color, border: `${w * 0.018}px solid ${INK}`, borderRadius: `${w * 0.02}px ${w * 0.05}px ${w * 0.05}px ${w * 0.02}px`, boxSizing: "border-box", boxShadow: abre < 0.05 ? `${w * 0.03}px ${w * 0.045}px 0 rgba(0,0,0,0.45)` : "none", opacity: abre < 0.5 ? 1 : 0 }}>
        <div style={{ position: "absolute", left: w * 0.06, top: 0, bottom: 0, width: w * 0.05, background: INK, opacity: 0.25 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.14, textAlign: "center", fontFamily: FT, fontWeight: 800, fontSize: w * 0.1, color: INK }}>{tildes(titulo)}</div>
        {cara && (
          <svg viewBox="0 0 100 60" style={{ position: "absolute", left: w * 0.2, top: h * 0.42, width: w * 0.6, overflow: "visible" }}>
            <Ojos cx={50} cy={22} sep={14} r={8} t={t} fase={0.6} />
            <Boca cx={50} cy={44} w={14} tipo="sonrisa" />
          </svg>
        )}
      </div>
    </div>
  );
};

/** Cajón de la encimera: el frontal baja y asoma lo de dentro (`abre` 0..1). `children` = lo que sale del cajón. */
export const Cajon: React.FC<{ w: number; abre: number; etiqueta?: string; children?: React.ReactNode }> = ({ w, abre, etiqueta, children }) => {
  const h = w * 0.36;
  const sale = abre * h * 0.9;
  return (
    <div style={{ position: "relative", width: w, height: h + sale }}>
      {/* caja interior */}
      <div style={{ position: "absolute", left: w * 0.04, top: 0, width: w * 0.92, height: sale + h * 0.2, background: "#3A2C22", border: `${w * 0.012}px solid ${INK}`, boxSizing: "border-box", borderRadius: w * 0.02 }} />
      <div style={{ position: "absolute", left: w * 0.5, top: sale * 0.5, width: 0, height: 0 }}>{children}</div>
      {/* frontal */}
      <div style={{ position: "absolute", left: 0, top: sale, width: w, height: h, background: CORAL2, border: `${w * 0.014}px solid ${INK}`, borderRadius: w * 0.03, boxSizing: "border-box", boxShadow: `${w * 0.015}px ${w * 0.025}px 0 rgba(0,0,0,0.45)`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: h * 0.08 }}>
        <div style={{ width: w * 0.3, height: h * 0.16, borderRadius: 99, background: INK }} />
        {etiqueta && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: h * 0.16, color: INK }}>{etiqueta}</div>}
      </div>
    </div>
  );
};

/** Gafas de seguridad con ojos detrás de los cristales (miran y parpadean). */
export const Gafas: React.FC<{ s: number; t: number; mira?: { x: number; y: number }; susto?: number }> = ({ s, t, mira = { x: 0, y: 0 }, susto = 0 }) => (
  <Lienzo s={s} vb="0 0 100 56">
    <path d="M2 24 Q0 30 4 34 M98 24 Q100 30 96 34" stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
    <path d="M8 14 Q50 2 92 14 Q98 30 90 44 Q72 54 56 44 Q50 40 44 44 Q28 54 10 44 Q2 30 8 14 Z" fill={CORAL} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <path d="M15 19 Q30 14 44 19 Q46 32 40 38 Q28 44 18 38 Q12 30 15 19 Z" fill="#CFE8F2" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M85 19 Q70 14 56 19 Q54 32 60 38 Q72 44 82 38 Q88 30 85 19 Z" fill="#CFE8F2" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <Ojos cx={50} cy={29} sep={20.5} r={6.2} t={t} fase={0.15} mira={mira} susto={susto} />
    <path d="M19 22 L26 20 M60 22 L67 20" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.9} />
    {[20, 36, 64, 80].map((x) => <circle key={x} cx={x} cy={10.5} r={1.8} fill={INK} opacity={0.5} />)}
  </Lienzo>
);

/** Chorizo con cara pícara (el que se mete en todos los platos). */
export const Chorizo: React.FC<{ s: number; t: number; rot?: number }> = ({ s, t, rot = 0 }) => (
  <Lienzo s={s} vb="0 0 100 60">
    <g transform={`rotate(${rot} 50 30)`}>
      <path d="M6 30 Q4 28 2 24 M94 30 Q96 28 98 24" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <rect x={6} y={10} width={88} height={40} rx={20} fill="#B8433A" stroke={INK} strokeWidth={TR} />
      {[[24, 18], [70, 40], [82, 22], [18, 38], [56, 16]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={3.4} ry={2.4} fill="#F3D3C2" opacity={0.85} />)}
      <path d="M16 18 Q30 13 44 15" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.5} />
      <Ojos cx={50} cy={27} sep={10} r={5.2} t={t} fase={0.8} mira={{ x: 0.7, y: -0.3 }} />
      <path d="M42 38 Q52 46 60 36" fill={INK} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M38 19 L46 21 M56 21 L63 18" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  </Lienzo>
);

/** Plato visto desde arriba con su comida (`color`) y su nombre debajo. */
export const Plato: React.FC<{ s: number; comida?: string; nombre?: string; children?: React.ReactNode }> = ({ s, comida = "#F4C152", nombre, children }) => (
  <div style={{ position: "relative", width: s, height: s * (nombre ? 1.22 : 1) }}>
    <Lienzo s={s} style={{ position: "absolute" }}>
      <circle cx={50} cy={50} r={46} fill="#FFFFFF" stroke={INK} strokeWidth={TR} />
      <circle cx={50} cy={50} r={33} fill="none" stroke="#D9D2C4" strokeWidth={3} />
      <path d="M32 54 C30 38 46 30 58 34 C72 38 72 56 62 62 C52 70 34 66 32 54 Z" fill={comida} stroke={INK} strokeWidth={3} />
    </Lienzo>
    <div style={{ position: "absolute", left: s * 0.5, top: s * 0.5, width: 0, height: 0 }}>{children}</div>
    {nombre && <div style={{ position: "absolute", left: 0, right: 0, top: s * 1.02, textAlign: "center", fontFamily: FT, fontWeight: 800, fontSize: s * 0.14, color: C.texto }}>{tildes(nombre)}</div>}
  </div>
);

/** Pase VIP colgado de su cinta, con estrella que guiña. `vuelo` 0..1 lo balancea. */
export const PaseVip: React.FC<{ s: number; t: number }> = ({ s, t }) => {
  const guino = parpadeo(t, 0.4);
  return (
    <Lienzo s={s} vb="0 0 80 110">
      <path d="M22 0 L36 40 M58 0 L44 40" stroke={CORAL} strokeWidth={7} />
      <path d="M22 0 L36 40 M58 0 L44 40" stroke={INK} strokeWidth={1.6} opacity={0.4} />
      <rect x={30} y={36} width={20} height={10} rx={2} fill="#9AA3B2" stroke={INK} strokeWidth={2.6} />
      <rect x={6} y={44} width={68} height={62} rx={8} fill="#F4C152" stroke={INK} strokeWidth={TR} />
      <rect x={6} y={44} width={68} height={16} rx={8} fill={INK} />
      <text x={40} y={56.5} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={10} fill="#F4C152" letterSpacing={1}>ACCESO</text>
      <text x={40} y={98} textAnchor="middle" fontFamily='"Owners Wide", sans-serif' fontWeight={800} fontSize={17} fill={INK}>VIP</text>
      <path d="M40 64 L43.5 71 L51 72 L45.5 77 L47 84.5 L40 80.5 L33 84.5 L34.5 77 L29 72 L36.5 71 Z" fill="#FFFFFF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <ellipse cx={37.5} cy={74.5} rx={1.3} ry={1.6 * Math.max(0.1, guino)} fill={INK} />
      <path d="M41 74.5 Q42.5 73 44 74.5" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </Lienzo>
  );
};

/** Portátil: `children` se pinta en la pantalla (coordenadas en px, 0..ancho de pantalla). */
export const Portatil: React.FC<{ w: number; children?: React.ReactNode; pantalla?: string }> = ({ w, children, pantalla = "#141821" }) => {
  const sw = w * 0.8;
  const sh = sw * 0.62;
  return (
    <div style={{ position: "relative", width: w, height: sh + w * 0.1 }}>
      <div style={{ position: "absolute", left: (w - sw) / 2 - w * 0.03, top: 0, width: sw + w * 0.06, height: sh + w * 0.05, background: "#2A3140", border: `${w * 0.012}px solid ${INK}`, borderRadius: w * 0.03, boxSizing: "border-box", boxShadow: `${w * 0.015}px ${w * 0.025}px 0 rgba(0,0,0,0.45)` }} />
      <div style={{ position: "absolute", left: (w - sw) / 2, top: w * 0.025, width: sw, height: sh, background: pantalla, borderRadius: w * 0.012, overflow: "hidden" }}>{children}</div>
      <div style={{ position: "absolute", left: 0, top: sh + w * 0.045, width: w, height: w * 0.055, background: "#C9CED8", border: `${w * 0.012}px solid ${INK}`, borderRadius: `${w * 0.008}px ${w * 0.008}px ${w * 0.03}px ${w * 0.03}px`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: w * 0.42, top: sh + w * 0.045, width: w * 0.16, height: w * 0.018, background: "#8C93A3", borderRadius: `0 0 ${w * 0.01}px ${w * 0.01}px` }} />
    </div>
  );
};

/** Comanda de cocina: papel con borde dentado, chincheta y líneas de texto (`n` = caracteres escritos, si se teclea). */
export const Comanda: React.FC<{ w: number; lineas: string[]; n?: number; titulo?: string }> = ({ w, lineas, n = Infinity, titulo = "COMANDA" }) => {
  let quedan = n;
  return (
    <div style={{ position: "relative", width: w, filter: `drop-shadow(${w * 0.02}px ${w * 0.035}px 0 rgba(0,0,0,0.45))` }}>
      <div style={{ background: "#FFFDF6", border: `${w * 0.012}px solid ${INK}`, borderBottom: "none", borderRadius: `${w * 0.03}px ${w * 0.03}px 0 0`, padding: `${w * 0.08}px ${w * 0.07}px ${w * 0.05}px`, boxSizing: "border-box" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: w * 0.075, color: CORAL, letterSpacing: 2, borderBottom: `${w * 0.008}px dashed #B9AE98`, paddingBottom: w * 0.03, marginBottom: w * 0.03 }}>{titulo}</div>
        {lineas.map((l, i) => {
          const vis = l.slice(0, Math.max(0, quedan));
          quedan -= l.length;
          return <div key={i} style={{ fontFamily: MONO, fontWeight: 700, fontSize: w * 0.085, color: INK, lineHeight: 1.4, whiteSpace: "nowrap", minHeight: w * 0.12 }}>{vis}</div>;
        })}
      </div>
      <svg width={w} height={w * 0.06} viewBox="0 0 100 6" preserveAspectRatio="none" style={{ display: "block", marginTop: -1 }}>
        <path d={`M0 0 ${Array.from({ length: 10 }).map((_, i) => `L${i * 10 + 5} 6 L${i * 10 + 10} 0`).join(" ")}`} fill="#FFFDF6" stroke={INK} strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
      </svg>
      <div style={{ position: "absolute", left: w * 0.5 - w * 0.05, top: -w * 0.05, width: w * 0.1, height: w * 0.1, borderRadius: "50%", background: CORAL, border: `${w * 0.012}px solid ${INK}` }} />
    </div>
  );
};

// ── EP.16 · la obra y el presupuesto ────────────────────────────────────────────────────────────────────────────
/** Despertador con cara cansada. `h` y `m`: hora (las agujas giran si se animan). `suena` 0..1: tiembla y suena. */
export const Reloj: React.FC<{ s: number; t: number; h?: number; m?: number; suena?: number; cara?: "mueca" | "o" | "sonrisa" }> = ({ s, t, h = 10, m = 0, suena = 0, cara = "mueca" }) => {
  const tb = suena * Math.sin(t * 70) * 7;
  const ah = ((h % 12) + m / 60) * 30;
  const am = m * 6;
  return (
    <Lienzo s={s} vb="0 0 100 110">
      <g transform={`rotate(${tb} 50 58)`}>
        {[-1, 1].map((k) => (
          <g key={k} transform={`rotate(${k * (28 + suena * 10 * Math.sin(t * 90 + k))} 50 58)`}>
            <path d="M38 12 A14 14 0 0 1 62 12 Z" transform={`translate(${k * 0}, 0)`} fill={CORAL} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
          </g>
        ))}
        <path d="M30 94 L22 106 M70 94 L78 106" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <circle cx={50} cy={58} r={40} fill={CORAL} stroke={INK} strokeWidth={TR} />
        <circle cx={50} cy={58} r={31} fill={CREMA} stroke={INK} strokeWidth={3} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={49} y={29.5} width={2} height={i % 3 ? 3 : 5.5} rx={1} fill={INK} transform={`rotate(${i * 30} 50 58)`} />
        ))}
        <Ojos cx={50} cy={46} sep={10} r={4.6} t={t} fase={0.2} susto={suena} mira={{ x: 0, y: -0.3 }} />
        {cara === "mueca" && <path d="M38 41 L45 43 M62 41 L55 43" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />}
        <Boca cx={50} cy={76} w={10} tipo={suena > 0.4 ? "o" : cara} />
        <path d={`M50 58 L50 ${58 - 15}`} stroke={INK} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${ah} 50 58)`} />
        <path d={`M50 58 L50 ${58 - 23}`} stroke={CORAL} strokeWidth={3} strokeLinecap="round" transform={`rotate(${am} 50 58)`} />
        <circle cx={50} cy={58} r={3.6} fill={INK} />
      </g>
      {suena > 0.05 &&
        [-1, 1].map((k) => (
          <path key={k} d={k < 0 ? "M10 30 Q4 40 10 50 M4 24 Q-6 40 4 56" : "M90 30 Q96 40 90 50 M96 24 Q106 40 96 56"} fill="none" stroke={CORAL} strokeWidth={3.2} strokeLinecap="round" opacity={suena * (0.5 + 0.5 * Math.sin(t * 30))} />
        ))}
    </Lienzo>
  );
};

/** Nota adhesiva con el texto escrito a mano (`n` = caracteres visibles) y la esquina levantada. */
export const PostIt: React.FC<{ s: number; texto: string; color?: string; n?: number }> = ({ s, texto, color = "#F4C152", n = Infinity }) => (
  <div style={{ position: "relative", width: s, height: s, filter: `drop-shadow(${s * 0.03}px ${s * 0.05}px 0 rgba(0,0,0,0.45))` }}>
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ position: "absolute", overflow: "visible" }}>
      <path d="M4 4 H96 V78 L78 96 H4 Z" fill={color} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
      <path d="M96 78 L78 96 Q80 82 96 78 Z" fill="#FFFFFF" opacity={0.55} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <rect x={34} y={-6} width={32} height={14} rx={2} fill="#FFFFFF" opacity={0.6} transform="rotate(-4 50 0)" />
    </svg>
    <div style={{ position: "absolute", left: s * 0.1, top: s * 0.16, width: s * 0.8, fontFamily: UI, fontWeight: 800, fontSize: s * 0.135, lineHeight: 1.18, color: INK, whiteSpace: "pre-wrap", textAlign: "left" }}>
      {texto.slice(0, Math.max(0, n))}
    </div>
  </div>
);

/** Presupuesto que se construye por bloques (`p` 0..1: cabecera → cliente → partidas → plazos → no incluye →
 *  condiciones). Importes siempre «— €». `cara`: el sello de la esquina mira y sonríe. `borra` 0..1 lo deja en blanco. */
export const Presupuesto: React.FC<{ w: number; t: number; p?: number; cara?: boolean; borra?: number; titulo?: string; partidas?: string[]; pendiente?: number }> = ({
  w, t, p = 1, cara = false, borra = 0, titulo = "PRESUPUESTO", pendiente = 0,
  partidas = ["Retirar bañera", "Plato de ducha", "Azulejo hasta techo", "Mampara"],
}) => {
  const k = (i: number, n = 6) => clamp01((p * n - i) * 1.6) * (1 - clamp01(borra * 1.4 - (n - 1 - i) * 0.08));
  const fs = w * 0.045;
  const fila = (i: number, a: string, b?: string, op = 1) => (
    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: UI, fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.55, opacity: op }}>
      <span>{a}</span>
      {b && <span style={{ fontFamily: MONO, color: "#8A7F6A" }}>{b}</span>}
    </div>
  );
  const seccion = (i: number, tit: string, cuerpo: React.ReactNode) => (
    <div style={{ opacity: k(i), transform: `translateX(${(1 - k(i)) * -w * 0.08}px)`, marginTop: w * 0.025 }}>
      <div style={{ fontFamily: FT, fontWeight: 800, fontSize: fs * 0.95, color: CORAL, letterSpacing: 0.5, borderBottom: `${w * 0.004}px solid #D9CCB0`, paddingBottom: w * 0.008, marginBottom: w * 0.008 }}>{tildes(tit)}</div>
      {cuerpo}
    </div>
  );
  return (
    <div style={{ position: "relative", width: w, borderRadius: w * 0.035, background: "#FFFDF6", border: `${w * 0.012}px solid ${INK}`, boxShadow: `${w * 0.02}px ${w * 0.032}px 0 rgba(0,0,0,0.45)`, padding: `${w * 0.05}px ${w * 0.06}px ${w * 0.06}px`, boxSizing: "border-box", textAlign: "left", whiteSpace: "normal" }}>
      <div style={{ opacity: k(0), display: "flex", alignItems: "center", justifyContent: "space-between", background: CORAL, margin: `${-w * 0.05}px ${-w * 0.06}px 0`, padding: `${w * 0.04}px ${w * 0.06}px`, borderRadius: `${w * 0.022}px ${w * 0.022}px 0 0`, borderBottom: `${w * 0.01}px solid ${INK}` }}>
        <div>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: w * 0.07, color: INK, lineHeight: 1 }}>{tildes(titulo)}</div>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: fs * 0.85, color: INK, opacity: 0.75, marginTop: w * 0.01 }}>Reformas Altamira</div>
        </div>
        {cara && (
          <svg width={w * 0.14} height={w * 0.14} viewBox="0 0 40 40">
            <circle cx={20} cy={20} r={17} fill={CREMA} stroke={INK} strokeWidth={2.6} />
            <Ojos cx={20} cy={17} sep={6} r={3.2} t={t} fase={0.7} />
            <Boca cx={20} cy={26} w={8} />
          </svg>
        )}
      </div>
      {seccion(1, "CLIENTE", fila(1, "Baño · 6 m²", pendiente > 0 ? undefined : "Calle ficticia, 1"))}
      {pendiente > 0 && (
        <div style={{ marginTop: -w * 0.035, marginLeft: w * 0.42, display: "inline-block", padding: `${w * 0.004}px ${w * 0.02}px`, borderRadius: w * 0.012, background: "#F4C152", border: `${w * 0.005}px solid ${INK}`, fontFamily: MONO, fontWeight: 800, fontSize: fs * 0.8, color: INK, opacity: pendiente, transform: `scale(${0.6 + 0.4 * pendiente}) rotate(-3deg)` }}>PENDIENTE</div>
      )}
      {seccion(2, "PARTIDAS", partidas.map((a, i) => <React.Fragment key={i}>{fila(i, a, "— €", clamp01((p * 6 - 2) * 1.6 - i * 0.35))}</React.Fragment>))}
      {seccion(3, "PLAZOS", fila(3, "Ejecución: por confirmar"))}
      {seccion(4, "NO INCLUYE", fila(4, "Licencias y tasas"))}
      {seccion(5, "CONDICIONES", fila(5, "Validez del presupuesto: 30 días"))}
    </div>
  );
};

/** Plato de cena con cara. `frio` 0..1: se va el vapor, entra la escarcha y tirita. */
export const Cena: React.FC<{ s: number; t: number; frio?: number }> = ({ s, t, frio = 0 }) => {
  const tir = frio * Math.sin(t * 80) * 1.6;
  return (
    <Lienzo s={s} vb="0 0 100 100">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${36 + i * 14} 30 q-6 -8 0 -14 q6 -6 0 -14`} fill="none" stroke="#FFFFFF" strokeWidth={3.4} strokeLinecap="round"
          opacity={(1 - frio) * (0.5 + 0.5 * Math.sin(t * 4 + i))} transform={`translate(0 ${-((t * 8 + i * 5) % 6)})`} />
      ))}
      <g transform={`translate(${tir} 0)`}>
        <ellipse cx={50} cy={64} rx={46} ry={30} fill="#FFFFFF" stroke={INK} strokeWidth={TR} />
        <ellipse cx={50} cy={62} rx={33} ry={20} fill="none" stroke="#D9D2C4" strokeWidth={3} />
        <path d="M24 64 C22 46 44 40 56 42 C74 44 80 60 70 68 C60 78 28 78 24 64 Z" fill={frio > 0.5 ? "#C7A07A" : "#E8A15A"} stroke={INK} strokeWidth={3} />
        <ellipse cx={50} cy={64} rx={46} ry={30} fill="#BFE3FF" opacity={0.45 * frio} />
        <Ojos cx={50} cy={56} sep={9} r={4} t={t} fase={0.9} susto={frio * 0.6} mira={{ x: 0, y: -0.4 * frio }} />
        <Boca cx={50} cy={66} w={9} tipo={frio > 0.4 ? "mueca" : "sonrisa"} />
        {frio > 0.05 &&
          [[18, 50], [82, 52], [30, 84], [72, 84], [50, 38]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${frio * (0.8 + 0.2 * Math.sin(t * 6 + i))})`} stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round">
              <path d="M-5 0 H5 M0 -5 V5 M-3.5 -3.5 L3.5 3.5 M-3.5 3.5 L3.5 -3.5" />
            </g>
          ))}
      </g>
    </Lienzo>
  );
};

/** Casco de obra con cara bajo la visera. `cara`: sonrisa / o / recta. `luz` 0..1 enciende la linterna. */
export const Casco: React.FC<{ s: number; t: number; cara?: "sonrisa" | "o" | "recta" | "mueca"; luz?: number; mira?: { x: number; y: number } }> = ({ s, t, cara = "sonrisa", luz = 0, mira }) => (
  <Lienzo s={s} vb="0 0 100 90">
    {luz > 0 && <path d="M50 22 L20 -30 H80 Z" fill="#FFF3C4" opacity={0.35 * luz} />}
    <path d="M14 56 C14 26 30 10 50 10 C70 10 86 26 86 56 Z" fill="#F4C152" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <path d="M44 11 V56 M56 11 V56" stroke={INK} strokeWidth={2.6} opacity={0.35} />
    <rect x={42} y={16} width={16} height={10} rx={3} fill={luz > 0 ? "#FFF3C4" : CREMA} stroke={INK} strokeWidth={2.6} />
    <path d="M4 56 H96 A4 4 0 0 1 96 64 H4 A4 4 0 0 1 4 56 Z" fill="#E2A93B" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <path d="M22 64 C22 80 36 88 50 88 C64 88 78 80 78 64 Z" fill={CREMA} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <Ojos cx={50} cy={72} sep={11} r={4.6} t={t} fase={0.35} mira={mira} susto={cara === "o" ? 0.6 : 0} />
    <Boca cx={50} cy={82} w={9} tipo={cara} />
  </Lienzo>
);

/** Nube con cara (las sesiones en la nube). `triste` 0..1. */
export const Nube: React.FC<{ s: number; t: number; triste?: number }> = ({ s, t, triste = 0 }) => (
  <Lienzo s={s} vb="0 0 100 70">
    <path d="M22 62 A16 16 0 0 1 20 30 A20 20 0 0 1 56 18 A18 18 0 0 1 86 34 A14 14 0 0 1 82 62 Z" fill="#DDE6F3" stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <Ojos cx={52} cy={40} sep={10} r={4.4} t={t} fase={0.15} mira={{ x: -0.5 * triste, y: 0.4 * triste }} />
    {triste > 0.3 && <path d="M38 33 L45 31 M66 33 L59 31" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />}
    <Boca cx={52} cy={52} w={9} tipo={triste > 0.4 ? "mueca" : "sonrisa"} />
  </Lienzo>
);

/** Tijeras con ojos en el tornillo. `corta` 0..1 cierra las hojas. */
export const Tijeras: React.FC<{ s: number; t: number; corta?: number }> = ({ s, t, corta = 0 }) => {
  const a = 22 * (1 - corta);
  return (
    <Lienzo s={s} vb="0 0 100 100">
      <g transform={`rotate(${-a} 50 52)`}>
        <path d="M50 52 L94 40 L92 48 Z" fill="#DCE2EA" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={22} cy={70} r={14} fill="none" stroke={CORAL} strokeWidth={8} />
        <circle cx={22} cy={70} r={14} fill="none" stroke={INK} strokeWidth={2} />
        <path d="M33 62 L50 52" stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
      </g>
      <g transform={`rotate(${a} 50 52)`}>
        <path d="M50 52 L94 64 L92 56 Z" fill="#EEF2F6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={22} cy={34} r={14} fill="none" stroke={CORAL} strokeWidth={8} />
        <circle cx={22} cy={34} r={14} fill="none" stroke={INK} strokeWidth={2} />
        <path d="M33 42 L50 52" stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
      </g>
      <circle cx={50} cy={52} r={9} fill={CREMA} stroke={INK} strokeWidth={2.6} />
      <Ojos cx={50} cy={51} sep={3.6} r={2.2} t={t} fase={0.6} />
    </Lienzo>
  );
};

// ── EP.17 y EP.18 ───────────────────────────────────────────────────────────────────────────────────────────────
/** Casa rural de piedra con cara en la ventana grande. `cara`: sonrisa / o / mueca. `humo` 0..1 chimenea. */
export const CasaRural: React.FC<{ s: number; t: number; cara?: "sonrisa" | "o" | "mueca" | "recta"; humo?: number }> = ({ s, t, cara = "sonrisa", humo = 1 }) => (
  <Lienzo s={s} vb="0 0 100 100">
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={74 + Math.sin(t * 2 + i) * 3} cy={14 - ((t * 9 + i * 7) % 20)} r={4 + i} fill="#D9D2C4" opacity={humo * (0.7 - ((t * 9 + i * 7) % 20) / 30)} />
    ))}
    <rect x={68} y={18} width={10} height={20} fill="#9A7A5A" stroke={INK} strokeWidth={3.5} />
    <path d="M8 50 L50 16 L92 50 Z" fill={CORAL} stroke={INK} strokeWidth={TR} strokeLinejoin="round" />
    <rect x={16} y={48} width={68} height={44} fill="#E9DCC0" stroke={INK} strokeWidth={TR} />
    {[[22, 56], [40, 62], [58, 54], [70, 66], [26, 74], [62, 80]].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width={10} height={6} rx={2} fill="#D2C2A0" stroke={INK} strokeWidth={1.6} />
    ))}
    <rect x={42} y={68} width={16} height={24} rx={3} fill="#9A6A42" stroke={INK} strokeWidth={3} />
    <rect x={24} y={52} width={32} height={20} rx={4} fill={CREMA} stroke={INK} strokeWidth={3} />
    <Ojos cx={40} cy={60} sep={7} r={3.2} t={t} fase={0.45} susto={cara === "o" ? 0.6 : 0} />
    <Boca cx={40} cy={67} w={6} tipo={cara} />
  </Lienzo>
);

/** Lupa con un ojo dentro que mira. `mira` dirección del ojo. */
export const Lupa: React.FC<{ s: number; t: number; mira?: { x: number; y: number }; brillo?: number }> = ({ s, t, mira = { x: 0, y: 0 }, brillo = 0 }) => (
  <Lienzo s={s} vb="0 0 100 100">
    <path d="M62 62 L90 90" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path d="M62 62 L88 88" stroke={CORAL} strokeWidth={9} strokeLinecap="round" />
    <circle cx={40} cy={40} r={30} fill={`rgba(191,227,255,${0.35 + 0.3 * brillo})`} stroke={INK} strokeWidth={TR} />
    <circle cx={40} cy={40} r={30} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeDasharray="20 200" strokeDashoffset={-12} opacity={0.8} />
    <ellipse cx={40} cy={40} rx={14} ry={11 * (1 - 0.9 * parpadeo(t, 0.3))} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    <circle cx={40 + mira.x * 6} cy={40 + mira.y * 4} r={5.5 * (1 - 0.9 * parpadeo(t, 0.3))} fill={INK} />
  </Lienzo>
);

/** Felpudo «BIENVENIDO» que se levanta (`levanta` 0..1) y deja ver lo que hay debajo (children). Ojos en la esquina. */
export const Felpudo: React.FC<{ w: number; t: number; levanta?: number; children?: React.ReactNode }> = ({ w, t, levanta = 0, children }) => {
  const h = w * 0.55;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "50% 0%", transform: `perspective(${w * 2}px) rotateX(${-75 * levanta}deg) translateY(${-h * 0.15 * levanta}px)` }}>
        <svg width={w} height={h} viewBox="0 0 200 110" style={{ overflow: "visible", filter: `drop-shadow(${w * 0.02}px ${w * 0.03}px 0 rgba(0,0,0,0.5))` }}>
          <rect x={4} y={4} width={192} height={102} rx={14} fill="#B9864E" stroke={INK} strokeWidth={6} />
          <rect x={14} y={14} width={172} height={82} rx={8} fill="none" stroke="#8C5E30" strokeWidth={5} strokeDasharray="10 6" />
          {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${10 + i * 9.5} 106 v6`} stroke="#8C5E30" strokeWidth={3} strokeLinecap="round" />)}
          <text x={100} y={62} textAnchor="middle" fontFamily="Owners Wide, sans-serif" fontWeight={800} fontSize={24} fill={INK}>BIENVENIDO</text>
          <Ojos cx={170} cy={28} sep={9} r={4} t={t} fase={0.8} susto={levanta} mira={{ x: -0.4, y: 0.5 }} />
        </svg>
      </div>
    </div>
  );
};

/** Caja fuerte con cara en la puerta. `abre` 0..1 la abre; `etiqueta` en la placa. */
export const CajaFuerte: React.FC<{ s: number; t: number; abre?: number; etiqueta?: string; cara?: "sonrisa" | "o" | "recta" }> = ({ s, t, abre = 0, etiqueta = ".env", cara = "sonrisa" }) => (
  <div style={{ position: "relative", width: s, height: s }}>
    <Lienzo s={s} vb="0 0 100 100">
      <rect x={10} y={10} width={80} height={80} rx={10} fill="#5E6B7E" stroke={INK} strokeWidth={TR} />
      <rect x={18} y={18} width={64} height={64} rx={6} fill="#20242C" stroke={INK} strokeWidth={3} />
      <rect x={16} y={88} width={12} height={8} rx={2} fill={INK} />
      <rect x={72} y={88} width={12} height={8} rx={2} fill={INK} />
      <g transform={`translate(18 18) scale(${1 - 0.85 * abre} 1)`}>
        <rect x={0} y={0} width={64} height={64} rx={6} fill="#8A99AE" stroke={INK} strokeWidth={3.5} />
        <circle cx={44} cy={40} r={11} fill={CREMA} stroke={INK} strokeWidth={3} />
        <g transform={`rotate(${t * 40} 44 40)`}><path d="M44 31 V36 M44 44 V49 M35 40 H40 M48 40 H53" stroke={INK} strokeWidth={2.4} strokeLinecap="round" /></g>
        <Ojos cx={20} cy={22} sep={8} r={3.6} t={t} fase={0.6} susto={cara === "o" ? 0.6 : 0} />
        <Boca cx={20} cy={32} w={7} tipo={cara} />
      </g>
    </Lienzo>
    <div style={{ position: "absolute", left: s * 0.18, top: s * 0.71, width: s * 0.38, padding: `${s * 0.01}px 0`, borderRadius: s * 0.02, background: CORAL, border: `${s * 0.012}px solid ${INK}`, fontFamily: "JetBrains Mono, monospace", fontWeight: 800, fontSize: s * 0.075, color: INK, textAlign: "center", opacity: 1 - abre }}>{etiqueta}</div>
  </div>
);

/** Barrera de parking con cara en la caseta. `baja` 0..1 (1 = cerrada). */
export const Barrera: React.FC<{ s: number; t: number; baja?: number; cara?: "sonrisa" | "o" | "recta" }> = ({ s, t, baja = 1, cara = "recta" }) => (
  <Lienzo s={s} vb="0 0 140 100">
    <g transform={`rotate(${-80 * (1 - baja)} 30 52)`}>
      <rect x={30} y={46} width={106} height={12} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={44 + i * 24} y={46} width={12} height={12} fill={ROJO} />)}
      <rect x={30} y={46} width={106} height={12} rx={6} fill="none" stroke={INK} strokeWidth={4} />
    </g>
    <rect x={8} y={36} width={36} height={60} rx={6} fill="#F4C152" stroke={INK} strokeWidth={TR} />
    <rect x={12} y={44} width={28} height={22} rx={4} fill={CREMA} stroke={INK} strokeWidth={3} />
    <Ojos cx={26} cy={52} sep={7} r={3.2} t={t} fase={0.2} susto={cara === "o" ? 0.6 : 0} />
    <Boca cx={26} cy={60} w={6} tipo={cara} />
    <circle cx={26} cy={30} r={6} fill={baja > 0.5 ? ROJO : VERDE} stroke={INK} strokeWidth={3} />
  </Lienzo>
);
