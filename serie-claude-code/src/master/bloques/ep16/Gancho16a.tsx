/**
 * EP.16 · parte 1 · gancho (escenas «arranque» y «gancho»). Cuatro tramos en un lienzo grande y la cámara saltando
 * entre ellos con latigazos (mucha estela con el motion blur):
 *   A · estallido de notas de obra + EP.16 + PARTE 1
 *   B · las diez de la noche: el reloj, la pila de presupuestos iguales y «desde cero»
 *   C · cuatro notas, el móvil y la cena que se enfría
 *   D · se hace de día: se lo explicas a Claude, queda por escrito, salen presupuestos solos → ESO ES UNA SKILL
 */
import React from "react";
import { Carpeta, Cena, Chispa, DocSkill, INK, Lapiz, Mensaje, Movil, Pegatina, PostIt, Presupuesto, Reloj } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, UI, rand } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, FO, GL, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";

const A = "arranque";
const G = "gancho";
const tG = (L: Linea) => ({
  ep: L.ini(A), n16: L.en(A, "16"), n50: L.en(A, "50."), master: L.en(A, "Máster"), parte: L.en(A, "Parte"), uno: L.en(A, "1."), finA: L.fin(A),
  son: L.ini(G), diez: L.en(G, "10"), noche: L.en(G, "noche."), ytu: L.en(G, "Y tú,"), otra: L.en(G, "otra"), montando: L.en(G, "montando"),
  mismo: L.en(G, "mismo"), presu: L.en(G, "presupuesto"), desde: L.en(G, "desde"), cero: L.en(G, "cero."),
  cuatro: L.en(G, "Cuatro"), notas: L.en(G, "notas"), obra: L.en(G, "obra,"), movil: L.en(G, "móvil"), mano: L.en(G, "mano"),
  cena: L.en(G, "cena"), fria: L.en(G, "fría."), hoy: L.en(G, "Hoy"), explicas: L.en(G, "explicas"), claude: L.en(G, "Claude"),
  como: L.en(G, "cómo"), haces: L.en(G, "haces,"), dejas: L.en(G, "dejas"), escrito: L.en(G, "escrito"), proximas: L.en(G, "próximas"),
  veces: L.en(G, "veces."), eso: L.en(G, "Eso"), es: L.en(G, "es una"), skill: L.en(G, "skill."), fin: L.fin(G),
});

/** Golpe de ida y vuelta (0 → 1 → 0) entre a y b. */
const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);

const NOTAS_A = [
  "baño 6 m²", "fuera\nbañera", "plato\nducha", "azulejo\nhasta techo", "mampara", "llamar\nal cliente", "¿plazo?",
  "fontanero\njueves", "— €", "medir\nventana", "¿licencia?", "presupuesto\nYA",
];
const COLORES = ["#F4C152", "#F0A989", "#9ED9B8", "#F6EEDC"];

export const Gancho16a: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tG(L);
  // ── cámara: latigazos entre tramos ──
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1100, z: 1.0 },
    { t: T.n16 - 0.05, x: 540, y: 1100, z: 1.1, d: 0.35 },
    { t: T.parte - 0.05, x: 540, y: 1140, z: 1.2, d: 0.35 },
    { t: T.son - 0.32, x: 540, y: 2350, z: 1.0, d: 0.5 },
    { t: T.ytu - 0.08, x: 540, y: 2270, z: 1.22, d: 0.35 },
    { t: T.otra - 0.05, x: 540, y: 2420, z: 0.94, d: 0.45 },
    { t: T.cuatro - 0.35, x: 1700, y: 2390, z: 1.0, d: 0.5 },
    { t: T.cena - 0.1, x: 1760, y: 2460, z: 1.08, d: 0.4 },
    { t: T.hoy - 0.33, x: 1700, y: 3600, z: 1.0, d: 0.5 },
    { t: T.eso - 0.05, x: 1700, y: 3600, z: 1.16, d: 0.35 },
    { t: T.skill - 0.03, x: 1700, y: 3560, z: 0.98, d: 0.45 },
  ];
  // inclinación en cada latigazo (más sensación de velocidad)
  const kicks: [number, number, number][] = [[T.son - 0.32, 0.5, 4], [T.cuatro - 0.35, 0.5, -4], [T.hoy - 0.33, 0.5, 3.5]];
  const inclina = kicks.reduce((s, [a, d, k]) => s + k * golpe(t, a, a + d), 0);
  // temblor de pantalla en los golpes
  const sh = [tiembla(t, 0, 0.35, 10), tiembla(t, T.n16, T.n16 + 0.3, 8), tiembla(t, T.uno, T.uno + 0.35, 9), tiembla(t, T.cero, T.cero + 0.35, 8), tiembla(t, T.skill, T.skill + 0.4, 10)]
    .reduce((s, k) => ({ x: s.x + k.x, y: s.y + k.y }), { x: 0, y: 0 });
  const salA = T.son - 0.35;
  const salB = T.cuatro - 0.18;
  const salC = T.hoy - 0.12;

  // ── A · estallido de notas ──
  const notasA = NOTAS_A.map((txt, i) => {
    const ang = (i / NOTAS_A.length) * Math.PI * 2 + (rand(i + 2) - 0.5) * 0.4 - Math.PI / 2;
    const rad = 360 + rand(i + 5) * 170;
    return { txt, ang, rad, rot: (rand(i + 8) - 0.5) * 50, s: 150 + rand(i + 1) * 50, at: 0.02 + i * 0.025, color: COLORES[i % 4] };
  });
  // ── B · reloj ──
  const horas = 6 + 4 * r(t, T.son, T.noche, IO); // de las seis a las diez
  const suena = r(t, T.diez - 0.05, T.diez + 0.1, OUT) * (1 - r(t, T.noche + 0.4, T.ytu + 0.3));
  const pila = Math.floor(8 * r(t, T.montando - 0.1, T.desde, (x) => x));
  const veces = Math.round(1 + 36 * r(t, T.otra, T.desde, IO));
  // ── C ──
  const notasC = [
    { x: 1330, y: 2075, txt: "baño 6 m²", c: "#F4C152", rot: -8, at: T.cuatro - 0.05 },
    { x: 1575, y: 2040, txt: "fuera\nbañera", c: "#F0A989", rot: 6, at: T.notas - 0.05 },
    { x: 1820, y: 2085, txt: "plato\nducha", c: "#9ED9B8", rot: -4, at: T.obra - 0.15 },
    { x: 2065, y: 2050, txt: "azulejo\n+ mampara", c: "#F4C152", rot: 9, at: T.obra + 0.12 },
  ];
  const frio = r(t, T.fria - 0.05, T.fria + 0.45, OUT);
  // ── D ──
  const escribe = r(t, T.escrito - 0.5, T.proximas - 0.1, (x) => x);
  const absorbe = r(t, T.eso, T.es + 0.25, IN);
  const msg = "Así hago mis presupuestos: cliente, partidas, plazos, qué no incluye…";
  const nMsg = Math.floor(msg.length * r(t, T.como - 0.1, T.dejas, (x) => x));
  const onda = r(t, T.skill, T.skill + 0.8, OUT);

  return (
    <Escena t={t} tomas={tomas}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "1080px 2400px", transform: `translate(${sh.x}px, ${sh.y}px) rotate(${inclina}deg)` }}>
        {/* noche detrás de B y C */}
        <div style={{ position: "absolute", left: -700, top: 1480, width: 3500, height: 1760, borderRadius: 80, background: "linear-gradient(180deg, #0C1230 0%, #121A3D 100%)", opacity: 0.92 * r(t, salA - 0.1, T.son + 0.2) * (1 - r(t, salC, salC + 0.5)) }} />
        {t > salA - 0.2 && t < salC + 0.6 &&
          Array.from({ length: 40 }).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: -300 + rand(i * 3 + 1) * 2700, top: 1560 + rand(i * 5 + 2) * 1550, width: 6, height: 6, borderRadius: 3, background: "#FFF6E0", opacity: (0.3 + 0.7 * Math.abs(Math.sin(t * (1.5 + rand(i)) + i))) * r(t, T.son, T.son + 0.6) * (1 - r(t, salC, salC + 0.4)) }} />
          ))}
        <E x={900} y={1980} t={t} at={T.son + 0.1} out={salB} entra="abajo" sale="izq" dist={200}>
          <svg width={120} height={120} viewBox="0 0 100 100" style={{ transform: `rotate(${Math.sin(t * 1.3) * 6}deg)` }}>
            <path d="M62 8 A44 44 0 1 0 92 70 A34 34 0 1 1 62 8 Z" fill="#F6EEDC" stroke={INK} strokeWidth={4} />
          </svg>
        </E>

        {/* ═══ A · estallido + EP.16 + PARTE 1 ═══ */}
        {t < salA + 0.5 &&
          notasA.map((n, i) => {
            const p = r(t, n.at, n.at + 0.65, OUT);
            const fuera = r(t, salA - 0.2 + i * 0.01, salA + 0.25, IN);
            const rad = n.rad * p + 700 * fuera;
            const deriva = Math.sin(t * 1.4 + i) * 8;
            return (
              <div key={i} style={{ position: "absolute", left: 540 + Math.cos(n.ang) * rad + deriva, top: 1130 + Math.sin(n.ang) * rad * 1.05 - deriva, width: 0, height: 0, opacity: Math.min(1, p * 3) * (1 - fuera) }}>
                <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${0.2 + 0.8 * p}) rotate(${n.rot * p + 360 * (1 - p) + 90 * fuera}deg)` }}>
                  <PostIt s={n.s} texto={n.txt} color={n.color} />
                </div>
              </div>
            );
          })}
        <Titular palabras={[{ w: "EP.", at: T.ep + 0.04 }]} x={540} y={900} t={t} size={90} out={salA} sale="arriba" />
        <E x={540} y={1060} t={t} at={T.n16 - 0.04} out={salA} entra="zoom" sale="arriba" dist={300} dur={0.4}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 300, lineHeight: 0.9, color: C.acento, textShadow: "0 0 60px rgba(217,119,87,0.55)", transform: `scale(${1 + 0.25 * golpe(t, T.n16, T.n16 + 0.3)})` }}>16</div>
        </E>
        <E x={540} y={1215} t={t} at={T.n50 - 0.05} out={salA} entra="izq" sale="arriba" dist={260}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 44, color: C.gris, letterSpacing: 4 }}>DE 50</div>
        </E>
        <E x={540} y={1320} t={t} at={T.master - 0.08} out={salA} entra="izq" sale="arriba" dist={420}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 30px 12px 14px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
            <LogoImg ep={ep} id="claude_code" s={64} />
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 32, color: C.texto }}>{tildes("MÁSTER DE CLAUDE CODE")}</div>
          </div>
        </E>
        {t > T.parte - 0.05 && t < salA + 0.3 && (() => {
          const p = r(t, T.parte - 0.05, T.uno + 0.05, IN);
          const q = r(t, salA - 0.15, salA + 0.2, IN);
          return (
            <div style={{ position: "absolute", left: 540, top: 1480 - 700 * q, width: 0, height: 0, opacity: Math.min(1, p * 4) * (1 - q) }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${3.2 - 2.2 * p}) rotate(${-6 + 10 * (1 - p)}deg)` }}>
                <Sello14 texto="PARTE 1 DE 2" size={64} rot={0} relleno />
              </div>
            </div>
          );
        })()}

        {/* ═══ B · las diez de la noche ═══ */}
        <E x={540} y={2170} t={t} at={T.son - 0.1} out={T.otra} entra="abajo" sale="izq" dist={700} dur={0.5} durOut={0.35}>
          <div style={{ transform: `scale(${respira(t, 0, 0.03)})` }}>
            <Reloj s={330} t={t} h={horas % 12} m={(horas % 1) * 60} suena={suena} />
          </div>
        </E>
        <E x={540} y={2480} t={t} at={T.diez - 0.08} out={T.otra} entra="arriba" sale="izq" dist={160} dur={0.4} durOut={0.35}>
          <div style={{ display: "flex", gap: 6 }}>
            {"22:00".split("").map((ch, i) => {
              const p = r(t, T.diez - 0.08 + i * 0.05, T.diez + 0.32 + i * 0.05, BACK);
              return (
                <div key={i} style={{ width: ch === ":" ? 50 : 130, height: 170, borderRadius: 18, background: ch === ":" ? "transparent" : "#141821", border: ch === ":" ? "none" : "4px solid #2A3140", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 140, color: C.acento, transform: `translateY(${(1 - p) * 170}px)`, textShadow: "0 0 30px rgba(217,119,87,0.6)" }}>{ch}</div>
                </div>
              );
            })}
          </div>
        </E>
        <E x={540} y={2640} t={t} at={T.noche - 0.05} out={T.otra} entra="izq" sale="izq" dist={300}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 48, color: "#C8D0F0", letterSpacing: 3 }}>DE LA NOCHE</div>
        </E>
        <E x={540} y={2770} t={t} at={T.ytu - 0.05} out={T.otra} entra="zoom" sale="izq" dist={0} dur={0.3}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 96, color: C.texto }}>{tildes("¿Y TÚ?")}</div>
        </E>
        {/* la pila de presupuestos iguales */}
        {t > T.montando - 0.2 && t < salB + 0.4 &&
          Array.from({ length: 8 }).map((_, i) => {
            if (i > pila) return null;
            const at = T.montando - 0.1 + (i / 8) * (T.desde - T.montando);
            const p = r(t, at, at + 0.3, OUT);
            const q = r(t, salB - 0.25, salB + 0.15, IN);
            const top = i === 7 || i === pila;
            return (
              <div key={i} style={{ position: "absolute", left: 540 + (rand(i + 40) - 0.5) * 40 - 900 * q + 900 * (1 - p), top: 2470 - i * 9 + 60 * Math.sin((1 - p) * Math.PI), width: 0, height: 0, opacity: Math.min(1, p * 2) }}>
                <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${(rand(i + 30) - 0.5) * 12 * (1 - (top ? r(t, T.desde, T.desde + 0.3) : 0))}deg) scale(0.92)` }}>
                  <Presupuesto w={520} t={t} cara={top} borra={top ? r(t, T.desde - 0.05, T.cero + 0.2, IO) : 0} />
                </div>
              </div>
            );
          })}
        <Titular palabras={[{ w: "OTRA", at: T.otra }, { w: "VEZ", at: T.otra + 0.25, acento: true }]} x={540} y={1985} t={t} size={110} out={salB} sale="izq" />
        <E x={880} y={2130} t={t} at={T.otra + 0.2} out={salB} entra="zoom" sale="izq" dist={0} dur={0.3}>
          <div style={{ padding: "10px 26px", borderRadius: 999, background: C.acento, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 54, color: INK, transform: `rotate(8deg) scale(${1 + 0.12 * Math.abs(Math.sin(t * 14)) * (1 - r(t, T.desde, T.desde + 0.2))})`, fontVariantNumeric: "tabular-nums" }}>×{veces}</div>
        </E>
        <E x={540} y={2830} t={t} at={T.desde - 0.05} out={salB} entra="arriba" sale="izq" dist={200}>
          <div style={{ display: "flex", gap: 26, alignItems: "baseline", transform: `skewX(${tiembla(t, T.cero, T.cero + 0.5, 10).x}deg)` }}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 80, color: C.texto }}>DESDE</div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 120, color: C.acento, opacity: r(t, T.cero - 0.05, T.cero + 0.1), textShadow: `${6 * golpe(t, T.cero, T.cero + 0.4)}px 0 0 #5BC0FF, ${-6 * golpe(t, T.cero, T.cero + 0.4)}px 0 0 #E5484D` }}>CERO</div>
          </div>
        </E>

        {/* ═══ C · cuatro notas, el móvil y la cena fría ═══ */}
        {notasC.map((n, i) => {
          const p = r(t, n.at, n.at + 0.28, IN);
          const q = r(t, salC - 0.25 + i * 0.03, salC + 0.1, IN);
          if (t < n.at || q >= 1) return null;
          const tb = tiembla(t, n.at + 0.28, n.at + 0.5, 5);
          return (
            <div key={i} style={{ position: "absolute", left: n.x + tb.x, top: n.y - 900 * q + tb.y, width: 0, height: 0, opacity: Math.min(1, p * 3) }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${2.4 - 1.4 * p}) rotate(${n.rot + (1 - p) * 30}deg)` }}>
                <PostIt s={215} texto={n.txt} color={n.c} />
              </div>
            </div>
          );
        })}
        <E x={1700} y={2270} t={t} at={T.cuatro + 0.05} out={salC} entra="zoom" sale="arriba" dist={0} dur={0.3}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 64, color: C.acento, transform: "rotate(-6deg)" }}>4 NOTAS</div>
        </E>
        <E x={1440} y={2600} t={t} at={T.movil - 0.12} out={salC} entra="arriba" sale="arriba" dist={500} rot={-10}>
          <div style={{ position: "relative", transform: `translate(${tiembla(t, T.mano - 0.1, T.mano + 0.6, 6).x}px, 0) rotate(${tiembla(t, T.mano - 0.1, T.mano + 0.6, 6).rot}deg)` }}>
            <Movil s={250} />
            <div style={{ position: "absolute", left: 120, top: -40, opacity: r(t, T.mano - 0.05, T.mano + 0.2), transform: `scale(${0.6 + 0.4 * r(t, T.mano - 0.05, T.mano + 0.25, BACK)})`, transformOrigin: "0 100%" }}>
              <div style={{ padding: "12px 20px", borderRadius: 18, background: "#FFFDF6", border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 28, color: INK, whiteSpace: "nowrap", boxShadow: "6px 8px 0 rgba(0,0,0,0.45)" }}>
                Cliente: ¿para cuándo? 🙏
              </div>
            </div>
          </div>
        </E>
        <E x={1960} y={2620} t={t} at={T.cena - 0.12} out={salC} entra="izq" sale="arriba" dist={500}>
          <div style={{ transform: `rotate(${tiembla(t, T.fria, T.fria + 1.2, 4).rot}deg)` }}>
            <Cena s={360} t={t} frio={frio} />
          </div>
        </E>
        <E x={2060} y={2430} t={t} at={T.fria - 0.02} out={salC} entra="zoom" sale="arriba" dist={0} dur={0.3}>
          <Sello14 texto="FRÍA" size={54} rot={-8} relleno />
        </E>
        {t > T.fria && t < salC + 0.2 &&
          Array.from({ length: 10 }).map((_, i) => {
            const k = ((t - T.fria) * (0.6 + rand(i) * 0.5) + rand(i + 9)) % 1;
            return (
              <div key={i} style={{ position: "absolute", left: 1760 + rand(i * 3) * 420, top: 2300 + k * 480, opacity: Math.sin(k * Math.PI) * 0.9, transform: `rotate(${t * 90 + i * 40}deg)` }}>
                <svg width={34} height={34} viewBox="-6 -6 12 12"><path d="M-5 0 H5 M0 -5 V5 M-3.5 -3.5 L3.5 3.5 M-3.5 3.5 L3.5 -3.5" stroke="#D8EEFF" strokeWidth={1.4} strokeLinecap="round" /></svg>
              </div>
            );
          })}

        {/* ═══ D · se lo explicas a Claude → por escrito → próximas veces → ESO ES UNA SKILL ═══ */}
        <div style={{ position: "absolute", left: 900, top: 2900, width: 1600, height: 1400, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(217,119,87,0.28), rgba(217,119,87,0))", opacity: r(t, T.hoy - 0.1, T.hoy + 0.5) * (0.85 + 0.15 * Math.sin(t * 3)) }} />
        <Titular palabras={[{ w: "HOY", at: T.hoy, acento: true }]} x={1700} y={3190} t={t} size={120} out={T.dejas} sale="arriba" />
        <E x={1700} y={3360} t={t} at={T.claude - 0.1} out={T.dejas + 0.1} entra="zoom" sale="izq" dist={0} dur={0.4}>
          <div style={{ transform: `rotate(${Math.sin(t * 2) * 5}deg) scale(${respira(t, 1, 0.05)})` }}>
            <LogoImg ep={ep} id="claude" s={240} ficha />
          </div>
        </E>
        <E x={1700} y={3660} t={t} at={T.como - 0.15} out={T.dejas + 0.1} entra="arriba" sale="izq" dist={260}>
          <div style={{ whiteSpace: "normal" }}>
            <Mensaje w={760} texto={msg.slice(0, nMsg)} caret={Math.floor(t * 3) % 2 === 0} />
          </div>
        </E>
        {/* por escrito: la skill se escribe sola */}
        <E x={1700} y={3560} t={t} at={T.dejas - 0.05} out={T.eso + 0.05} entra="izq" sale="zoom" dist={500}>
          <div style={{ position: "relative", transform: `scale(${1 - 0.6 * absorbe})` }}>
            <DocSkill s={500} t={t} lineas={escribe} titulo="SKILL.md" />
            {escribe > 0 && escribe < 1 && (
              <div style={{ position: "absolute", left: 70 + (escribe * 5 % 1) * 260, top: 180 + Math.floor(escribe * 5) * 52, transform: "rotate(-30deg)" }}>
                <Lapiz s={120} />
              </div>
            )}
          </div>
        </E>
        <E x={1700} y={3200} t={t} at={T.escrito - 0.05} out={T.proximas - 0.02} entra="arriba" sale="arriba" dist={200}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 74, color: C.texto }}>POR ESCRITO</div>
        </E>
        {/* las próximas veces: presupuestos que salen solos */}
        {[{ x: 1340, y: 3920, rot: -12 }, { x: 1700, y: 3990, rot: 2 }, { x: 2060, y: 3920, rot: 12 }].map((f, i) => {
          const at = T.proximas + i * 0.16;
          const p = r(t, at, at + 0.45, BACK);
          const q = absorbe;
          if (t < at) return null;
          return (
            <div key={i} style={{ position: "absolute", left: 1700 + (f.x - 1700) * p * (1 - q), top: 3560 + (f.y - 3560) * p * (1 - q), width: 0, height: 0, opacity: Math.min(1, p * 3) * (1 - q) }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${0.3 + 0.7 * p}) rotate(${f.rot * p}deg)` }}>
                <div style={{ position: "relative" }}>
                  <Presupuesto w={250} t={t} />
                  <div style={{ position: "absolute", right: -26, top: -26 }}><Pegatina s={74} tipo="check" p={r(t, at + 0.3, at + 0.6)} /></div>
                </div>
              </div>
            </div>
          );
        })}
        {t > T.proximas - 0.1 && t < T.eso + 0.3 && (
          <div style={{ position: "absolute", left: 1700, top: 3560, width: 0, height: 0, opacity: r(t, T.proximas - 0.1, T.proximas + 0.2) * (1 - absorbe) }}>
            <svg width={620} height={620} viewBox="-310 -310 620 620" style={{ position: "absolute", left: -310, top: -310, transform: `rotate(${(t - T.proximas) * 260}deg)` }}>
              <circle r={280} fill="none" stroke={C.acento} strokeWidth={10} strokeDasharray="120 60" strokeLinecap="round" />
              <path d="M280 -30 L300 10 L255 5 Z" fill={C.acento} />
            </svg>
          </div>
        )}
        <E x={1700} y={3190} t={t} at={T.proximas - 0.05} out={T.eso} entra="izq" sale="arriba" dist={300}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 60, color: C.acento }}>{tildes("Y LAS PRÓXIMAS VECES")}</div>
        </E>
        {/* la carpeta SKILL se lo traga todo */}
        {t > T.eso - 0.05 && (() => {
          const p = r(t, T.eso - 0.05, T.es + 0.2, BACK);
          return (
            <div style={{ position: "absolute", left: 1700, top: 3600, width: 0, height: 0, opacity: Math.min(1, p * 3) }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${(0.3 + 0.7 * p) * (1 + 0.12 * golpe(t, T.skill, T.skill + 0.35))}) rotate(${(1 - p) * -20 + Math.sin(t * 2) * 2}deg)` }}>
                <Carpeta s={470} abre={0.35 * golpe(t, T.eso, T.skill + 0.2)} etiqueta="SKILL" />
              </div>
            </div>
          );
        })()}
        {t > T.skill && (
          <div style={{ position: "absolute", left: 1700, top: 3600, width: 0, height: 0, opacity: 1 - onda }}>
            <div style={{ position: "absolute", left: -500 * onda - 60, top: -500 * onda - 60, width: 1000 * onda + 120, height: 1000 * onda + 120, borderRadius: "50%", border: `${14 * (1 - onda) + 2}px solid ${C.acento}` }} />
          </div>
        )}
        {t > T.skill &&
          Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const k = r(t, T.skill, T.skill + 0.7, OUT);
            return (
              <div key={i} style={{ position: "absolute", left: 1700 + Math.cos(a) * (180 + 340 * k), top: 3600 + Math.sin(a) * (160 + 300 * k), opacity: 1 - r(t, T.skill + 0.4, T.skill + 0.9), transform: `translate(-50%, -50%) rotate(${i * 30 + t * 120}deg) scale(${0.6 + 0.6 * (1 - k)})` }}>
                <Chispa s={60} color={i % 2 ? "#F4C152" : C.acento} />
              </div>
            );
          })}
        <Titular palabras={[{ w: "ESO", at: T.eso }, { w: "ES", at: T.es }, { w: "UNA", at: T.es + 0.16 }]} x={1700} y={3200} t={t} size={92} />
        <E x={1700} y={3960} t={t} at={T.skill - 0.04} entra="zoom" dist={0} dur={0.35}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 190, lineHeight: 1, color: C.acento, textShadow: "0 0 70px rgba(217,119,87,0.65)", transform: `scale(${respira(t, 0, 0.04)})` }}>SKILL</div>
        </E>
      </div>
      <Flash t={t} at={0} dur={0.4} fuerza={0.9} />
      <Flash t={t} at={T.n16} dur={0.3} fuerza={0.35} />
      <Flash t={t} at={T.uno + 0.02} dur={0.35} fuerza={0.45} />
      <Flash t={t} at={T.hoy - 0.02} dur={0.5} fuerza={0.55} />
      <Flash t={t} at={T.skill} dur={0.5} fuerza={0.85} />
    </Escena>
  );
};

export const eventosGancho16a = (L: Linea): Evento[] => {
  const T = tG(L);
  return [
    lib(VA + "Boom 2.wav", 0.02, 0.4, "estallido de notas"),
    lib(W1 + "Woosh rapido 05.wav", 0.18, 0.26, "las notas salen volando"),
    lib(CL + "Tick 03.wav", T.ep + 0.05, 0.3, "EP."),
    lib(VA + "Golpe 13.wav", T.n16, 0.42, "16 gigante"),
    lib(CL + "Click suave 02.wav", T.n50, 0.28, "de 50"),
    lib(UIx + "Ventana 13.wav", T.master, 0.26, "rótulo del máster"),
    lib(VA + "Deep Bass Hit 1.wav", T.uno + 0.02, 0.45, "sello PARTE 1 DE 2"),
    lib(W1 + "Loud Whip.wav", T.son - 0.12, 0.34, "latigazo a la noche"),
    lib(VA + "RELOJ.wav", T.diez + 0.1, 0.3, "el despertador suena", 1.4),
    lib(CL + "Tick 07.wav", T.diez - 0.02, 0.3, "22:00"),
    lib(ZO + "Woosh largo 04.wav", T.ytu, 0.26, "¿y tú?: zoom"),
    lib(VA + "106 Counter_9.wav", T.otra, 0.2, "contador de veces", T.desde - T.otra),
    lib(FO + "Camera Shutter.wav", T.mismo, 0.26, "presupuestos que se apilan"),
    lib(GL + "Glitch 04.wav", T.cero, 0.32, "DESDE CERO"),
    lib(W1 + "Woosh rapido 22.wav", T.cuatro - 0.12, 0.32, "latigazo a las notas"),
    lib(VA + "Golpe 05.wav", T.cuatro + 0.15, 0.32, "nota 1"),
    lib(CL + "Click 02.wav", T.notas + 0.2, 0.32, "nota 2"),
    lib(VA + "Golpe 09.wav", T.obra + 0.08, 0.3, "nota 3"),
    lib(CL + "Click 04.wav", T.obra + 0.38, 0.3, "nota 4"),
    lib(DE + "Notificacion digital 05.wav", T.mano, 0.3, "el móvil vibra"),
    lib(UIx + "Ventana 06.wav", T.cena, 0.26, "llega la cena"),
    lib(DE + "Vidrio.wav", T.fria, 0.3, "la cena se congela"),
    lib(VA + "01 Riser.wav", T.hoy - 0.4, 0.18, "sube hacia la solución", 0.9),
    lib(W1 + "HIT WHOOSH (1).wav", T.hoy - 0.12, 0.3, "latigazo y se hace de día", 1.2),
    lib(UIx + "Ventana 21.wav", T.claude, 0.28, "Claude"),
    lib(CL + "Type Digital SFX.wav", T.como, 0.2, "se lo explicas", 0.9),
    lib(CL + "Bolígrafo.wav", T.escrito - 0.2, 0.3, "queda por escrito", 1.0),
    lib(CL + "Pop up SFX.wav", T.proximas + 0.1, 0.3, "presupuestos que salen solos"),
    lib(DE + "Notificacion digital 03.wav", T.veces, 0.28, "checks"),
    lib(ZO + "Woosh largo 07.wav", T.eso, 0.26, "la carpeta se lo traga todo"),
    lib(VA + "04 Grand Hit B.wav", T.skill, 0.45, "ESO ES UNA SKILL"),
    lib(DE + "Destello 11.wav", T.skill + 0.25, 0.28, "chispas"),
  ];
};
