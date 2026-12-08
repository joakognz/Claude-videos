/**
 * EP.16 · parte 2 · gancho (escenas «arranque» y «gancho"). Composición distinta a la parte 1:
 *   A · cintas de obra «PRECAUCIÓN» que cruzan la pantalla + EP.16 + PARTE 2 DE 2
 *   B · la skill de presupuestos, monísima e «inofensiva» (aureola, corazones, fondo crema)
 *   C · glitch: rayos X que enseñan lo que lleva dentro → el portátil ejecuta solo → «¿Permitir?» saltado → SIN PERMISO
 *   D · el tiempo se para: tres dianas «dónde mirar» → atajos (varita) → el casco cae a cámara
 */
import React from "react";
import { Bicho, Casco, Chispa, DocSkill, Engranajes, INK, Portatil, Presupuesto, ROJO, Varita } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, MONO, UI, rand } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { CORAL, CREMA, Tit } from "./comun16";

const A = "arranque";
const G = "gancho";
const tG = (L: Linea) => ({
  ep: L.ini(A), n16: L.en(A, "16"), n50: L.en(A, "50."), master: L.en(A, "Máster"), parte: L.en(A, "Parte"), dos: L.en(A, "2."), finA: L.fin(A),
  una: L.ini(G), presu: L.en(G, "presupuestos"), parece: L.en(G, "parece"), inofensivo: L.en(G, "inofensivo"), mundo: L.en(G, "mundo."),
  pero: L.en(G, "Pero"), dentro: L.en(G, "dentro,"), puede: L.en(G, "puede"), cosas: L.en(G, "cosas"), ordenador: L.en(G, "ordenador"),
  sin: L.en(G, "sin"), pedirte: L.en(G, "pedirte"), permiso: L.en(G, "permiso."), antes: L.en(G, "Antes"), pase: L.en(G, "pase,"), ensenyo: L.en(G, "enseño"),
  donde: L.en(G, "dónde"), mirar: L.en(G, "mirar."), primero: L.en(G, "Primero,"), atajos: L.en(G, "atajos"), crearla: L.en(G, "crearla."),
  despues: L.en(G, "Después,"), casco: L.en(G, "casco."), fin: L.fin(G),
});

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);
const AMARILLO = "#F4C152";

/** Cinta de obra con rayas y texto que corre. */
const Cinta: React.FC<{ w: number; t: number; v?: number; texto?: string }> = ({ w, t, v = 120, texto = "PRECAUCIÓN" }) => {
  const paso = 520;
  const desp = -((t * v) % paso);
  return (
    <div style={{ position: "relative", width: w, height: 96, overflow: "hidden", background: AMARILLO, borderTop: `6px solid ${INK}`, borderBottom: `6px solid ${INK}`, boxShadow: "0 14px 30px rgba(0,0,0,0.5)" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(-45deg, ${INK} 0 26px, transparent 26px 52px)`, opacity: 0.9, backgroundPosition: `${desp}px 0` }} />
      <div style={{ position: "absolute", left: desp, top: 0, height: "100%", display: "flex", alignItems: "center", gap: 0 }}>
        {Array.from({ length: Math.ceil(w / paso) + 2 }).map((_, i) => (
          <div key={i} style={{ width: paso, display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "4px 22px", background: AMARILLO, fontFamily: FT, fontWeight: 800, fontSize: 46, color: INK, letterSpacing: 2 }}>{tildes(texto)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const LINEAS_TERMINAL = ["$ leer proyecto/*", "$ abrir clientes.csv", "$ ejecutar script.sh", "$ subir datos…", "$ borrar temporal/", "$ instalar paquete"];

export const Gancho16b: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tG(L);
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1100, z: 1.0 },
    { t: T.n16 - 0.05, x: 540, y: 1100, z: 1.12, d: 0.35 },
    { t: T.una - 0.35, x: 540, y: 2350, z: 1.0, d: 0.5 },
    { t: T.pero - 0.05, x: 540, y: 2330, z: 1.35, d: 0.3 },
    { t: T.puede - 0.2, x: 1700, y: 2350, z: 1.0, d: 0.45 },
    { t: T.antes - 0.3, x: 1700, y: 3550, z: 1.0, d: 0.5 },
    { t: T.despues - 0.1, x: 1700, y: 3550, z: 1.12, d: 0.4 },
  ];
  const kicks: [number, number, number][] = [[T.una - 0.35, 0.5, -4], [T.puede - 0.2, 0.45, 5], [T.antes - 0.3, 0.5, -3]];
  const inclina = kicks.reduce((s, [a, d, k]) => s + k * golpe(t, a, a + d), 0);
  const sh = [tiembla(t, 0.05, 0.4, 9), tiembla(t, T.n16, T.n16 + 0.3, 7), tiembla(t, T.dos, T.dos + 0.4, 10), tiembla(t, T.pero, T.pero + 0.5, 14), tiembla(t, T.sin, T.permiso + 0.5, 8), tiembla(t, T.casco, T.casco + 0.5, 16)]
    .reduce((s, k) => ({ x: s.x + k.x, y: s.y + k.y }), { x: 0, y: 0 });
  const salA = T.una - 0.3;
  const salB = T.puede - 0.15;
  const salC = T.antes - 0.12;
  // B → C: el glitch
  const glitch = golpe(t, T.pero - 0.05, T.pero + 0.45);
  const rayos = r(t, T.pero + 0.1, T.dentro + 0.3, IO);
  const rojo = r(t, T.pero, T.pero + 0.3) * (1 - r(t, salC, salC + 0.4));
  // C: terminal que ejecuta sola
  const nLin = Math.floor(LINEAS_TERMINAL.length * r(t, T.cosas - 0.1, T.sin, (x) => x));
  const permiso = r(t, T.sin - 0.15, T.sin + 0.1, BACK);
  const salta = r(t, T.pedirte, T.permiso + 0.2, IN);
  // D: el tiempo se para
  const congela = r(t, T.antes - 0.05, T.antes + 0.3) * (1 - r(t, T.atajos - 0.3, T.atajos));
  const cae = r(t, T.despues + 0.1, T.casco, IN);
  return (
    <Escena t={t} tomas={tomas}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "1080px 2350px", transform: `translate(${sh.x}px, ${sh.y}px) rotate(${inclina}deg)`, filter: congela > 0.01 ? `grayscale(${0.85 * congela})` : undefined }}>
        {/* fondo crema de lo «inofensivo» y rojo de alarma */}
        <div style={{ position: "absolute", left: -600, top: 1700, width: 2300, height: 1300, borderRadius: 90, background: "radial-gradient(closest-side, #3A2E22, rgba(58,46,34,0))", opacity: r(t, salA - 0.1, T.una + 0.2) * (1 - r(t, T.pero, T.pero + 0.2)) }} />
        <div style={{ position: "absolute", left: -600, top: 1600, width: 3500, height: 1500, background: `radial-gradient(closest-side, rgba(229,72,77,${0.32 + 0.12 * Math.sin(t * 14)}), rgba(229,72,77,0))`, opacity: rojo }} />

        {/* ═══ A · cintas de obra + EP.16 + PARTE 2 ═══ */}
        {[
          { y: 760, rot: -9, at: 0.0, v: 260, dx: 1 },
          { y: 1480, rot: 7, at: 0.12, v: -220, dx: -1 },
          { y: 1720, rot: -4, at: T.parte - 0.1, v: 300, dx: 1 },
        ].map((c, i) => {
          const p = r(t, c.at, c.at + 0.5, OUT);
          const q = r(t, salA - 0.15 + i * 0.04, salA + 0.3, IN);
          if (t < c.at || q >= 1) return null;
          return (
            <div key={i} style={{ position: "absolute", left: 540 + c.dx * 1800 * (1 - p) - c.dx * 1800 * q, top: c.y, width: 0, height: 0 }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${c.rot}deg)` }}>
                <Cinta w={1800} t={t} v={c.v} texto={i === 2 ? "PARTE 2 · PRECAUCIÓN" : "PRECAUCIÓN"} />
              </div>
            </div>
          );
        })}
        <Titular palabras={[{ w: "EP.", at: T.ep + 0.04 }]} x={540} y={940} t={t} size={90} out={salA} sale="arriba" />
        <E x={540} y={1110} t={t} at={T.n16 - 0.04} out={salA} entra="zoom" sale="arriba" dist={300} dur={0.4}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 280, lineHeight: 0.9, color: AMARILLO, textShadow: "0 0 60px rgba(244,193,82,0.45)", transform: `scale(${1 + 0.25 * golpe(t, T.n16, T.n16 + 0.3)})` }}>16</div>
        </E>
        <E x={540} y={1265} t={t} at={T.n50 - 0.05} out={salA} entra="izq" sale="arriba" dist={260}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.gris, letterSpacing: 4 }}>DE 50</div>
        </E>
        <E x={540} y={1360} t={t} at={T.master - 0.08} out={salA} entra="der" sale="arriba" dist={420}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 30px 12px 14px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
            <LogoImg ep={ep} id="claude_code" s={60} />
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.texto }}>{tildes("MÁSTER DE CLAUDE CODE")}</div>
          </div>
        </E>
        {t > T.parte - 0.05 && t < salA + 0.3 && (() => {
          const p = r(t, T.parte - 0.05, T.dos + 0.05, IN);
          const q = r(t, salA - 0.15, salA + 0.2, IN);
          return (
            <div style={{ position: "absolute", left: 540 + 900 * q, top: 1560, width: 0, height: 0, opacity: Math.min(1, p * 4) * (1 - q) }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${3 - 2 * p}) rotate(${4 - 8 * (1 - p)}deg)` }}>
                <Sello14 texto="PARTE 2 DE 2" size={62} rot={0} relleno />
              </div>
            </div>
          );
        })()}

        {/* ═══ B · inofensiva ═══ */}
        <E x={540} y={2330} t={t} at={T.una - 0.1} out={salB} entra="arriba" sale="izq" dist={500}>
          <div style={{ position: "relative", transform: `translate(${glitch * 18 * Math.sin(t * 90)}px, 0) scale(${respira(t, 0, 0.04)})` }}>
            {/* aureola */}
            <div style={{ position: "absolute", left: 90, top: -70 + 300 * r(t, T.pero, T.pero + 0.5, IN), width: 240, height: 56, borderRadius: "50%", border: `10px solid ${AMARILLO}`, boxShadow: `0 0 30px ${AMARILLO}`, opacity: r(t, T.presu, T.presu + 0.3) * (1 - r(t, T.pero + 0.2, T.pero + 0.6)), transform: `rotate(${-8 + 30 * r(t, T.pero, T.pero + 0.5)}deg)` }} />
            <DocSkill s={520} t={t} titulo="SKILL.md" lineas={1} oculta={rayos} />
            <div style={{ position: "absolute", left: 208, top: 560, transform: "translateX(-50%)", padding: "8px 20px", borderRadius: 999, background: "#161A22", border: "3px solid #2A3140", fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.texto, whiteSpace: "nowrap" }}>presupuesto-reforma</div>
            {/* rayos X: banda que barre y enseña lo de dentro */}
            {rayos > 0 && (
              <div style={{ position: "absolute", left: -20, top: -10, width: 456, height: 540, overflow: "hidden", clipPath: `inset(0 0 ${100 - 100 * rayos}% 0)`, borderRadius: 18 }}>
                <div style={{ position: "absolute", inset: 0, background: "rgba(20,40,70,0.88)", border: "4px solid #5BC0FF", borderRadius: 18 }} />
                <div style={{ position: "absolute", left: 40, top: 60 }}><Engranajes s={150} t={t * 3} /></div>
                <div style={{ position: "absolute", left: 230, top: 230 }}><Bicho s={150} t={t} mira={{ x: -0.6, y: 0.3 }} /></div>
                <div style={{ position: "absolute", left: 30, top: 400, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: "#FF8A8D" }}>!`comando`</div>
                <div style={{ position: "absolute", left: 30, top: 450, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: "#9ED9FF" }}>allowed-tools: …</div>
              </div>
            )}
            {rayos > 0 && rayos < 1 && <div style={{ position: "absolute", left: -40, top: -10 + 540 * rayos, width: 500, height: 10, background: "#5BC0FF", boxShadow: "0 0 30px #5BC0FF" }} />}
          </div>
        </E>
        {t > T.presu && t < T.pero + 0.2 &&
          Array.from({ length: 7 }).map((_, i) => {
            const k = ((t - T.presu) * (0.5 + rand(i) * 0.4) + rand(i + 3)) % 1;
            return (
              <div key={i} style={{ position: "absolute", left: 220 + rand(i * 5) * 640, top: 2600 - k * 650, opacity: Math.sin(k * Math.PI) * (1 - r(t, T.pero - 0.05, T.pero + 0.15)), fontSize: 0 }}>
                <svg width={52} height={48} viewBox="0 0 100 92"><path d="M50 88 L10 48 A24 24 0 0 1 50 14 A24 24 0 0 1 90 48 Z" fill={i % 2 ? CORAL : "#F0A989"} stroke={INK} strokeWidth={8} /></svg>
              </div>
            );
          })}
        <Titular palabras={[{ w: "LO", at: T.parece + 0.1 }, { w: "MÁS", at: T.inofensivo - 0.15 }]} x={540} y={1890} t={t} size={60} out={T.pero} sale="arriba" />
        <E x={540} y={1990} t={t} at={T.inofensivo - 0.05} out={T.pero} entra="arriba" sale="zoom" dist={150}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 96, color: "#F0A989", transform: `rotate(${Math.sin(t * 3) * 2}deg)` }}>INOFENSIVO</div>
        </E>
        <E x={540} y={2800} t={t} at={T.pero + 0.05} out={salB} entra="zoom" sale="izq" dist={0} dur={0.3}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 64, color: ROJO, textShadow: `${7 * glitch}px 0 0 #5BC0FF, ${-7 * glitch}px 0 0 ${AMARILLO}` }}>PERO DENTRO…</div>
        </E>

        {/* ═══ C · el portátil hace cosas solo ═══ */}
        <E x={1700} y={2300} t={t} at={T.puede - 0.25} out={salC} entra="izq" sale="arriba" dist={600}>
          <div style={{ transform: `translate(${tiembla(t, T.sin, T.permiso + 0.6, 6).x}px, 0)` }}>
            <Portatil w={860} pantalla="#0E0F14">
              <div style={{ position: "absolute", left: 30, top: 24, right: 30, fontFamily: MONO, fontWeight: 700, fontSize: 30, lineHeight: 1.55, color: "#9ED9B8", whiteSpace: "pre" }}>
                {LINEAS_TERMINAL.slice(0, nLin).map((l, i) => (
                  <div key={i} style={{ color: i === nLin - 1 ? "#FFFFFF" : "#9ED9B8" }}>{l}</div>
                ))}
              </div>
              {/* el aviso de permiso que se salta */}
              {t > T.sin - 0.2 && (
                <div style={{ position: "absolute", left: 150, top: 120 - 600 * salta, width: 390, padding: "18px 24px", borderRadius: 20, background: CREMA, border: `5px solid ${INK}`, transform: `scale(${permiso}) rotate(${-25 * salta}deg)`, whiteSpace: "normal", boxShadow: "8px 12px 0 rgba(0,0,0,0.5)" }}>
                  <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, color: INK }}>¿Permitir este comando?</div>
                  <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
                    <div style={{ padding: "8px 18px", borderRadius: 12, background: CORAL, border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 24, color: INK }}>Sí</div>
                    <div style={{ padding: "8px 18px", borderRadius: 12, background: "#FFFFFF", border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 24, color: INK }}>No</div>
                  </div>
                </div>
              )}
            </Portatil>
          </div>
        </E>
        <E x={1700} y={1880} t={t} at={T.cosas - 0.1} out={salC} entra="arriba" sale="arriba" dist={200}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><Tit s={84} color={ROJO}>HACE COSAS</Tit><Tit s={44}>EN TU ORDENADOR</Tit></div>
        </E>
        <E x={1700} y={2760} t={t} at={T.permiso - 0.1} out={salC} entra="zoom" sale="arriba" dist={0} dur={0.3}>
          <div style={{ transform: `rotate(-5deg) scale(${1 + 0.1 * golpe(t, T.permiso, T.permiso + 0.3)})` }}>
            <div style={{ padding: "12px 34px", borderRadius: 18, border: `8px solid ${ROJO}`, background: "rgba(229,72,77,0.18)", fontFamily: FT, fontWeight: 800, fontSize: 70, color: ROJO, boxShadow: "0 0 50px rgba(229,72,77,0.5)" }}>SIN PERMISO</div>
          </div>
        </E>

        {/* ═══ D · dónde mirar → atajos → casco ═══ */}
        <E x={1700} y={3370} t={t} at={T.antes - 0.25} out={T.atajos - 0.05} entra="arriba" sale="arriba" dist={400}>
          <div style={{ transform: "scale(0.8)" }}>
            <Presupuesto w={560} t={t} cara />
          </div>
        </E>
        {[{ x: 1520, y: 3150, n: "1" }, { x: 1880, y: 3320, n: "2" }, { x: 1600, y: 3560, n: "3" }].map((d, i) => {
          const at = T.donde + i * 0.18;
          const p = r(t, at - 0.1, at + 0.35, BACK);
          const q = r(t, T.atajos - 0.2, T.atajos + 0.1, IN);
          if (t < at - 0.1 || q >= 1) return null;
          return (
            <div key={i} style={{ position: "absolute", left: d.x, top: d.y, width: 0, height: 0, opacity: Math.min(1, p * 2) * (1 - q) }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${2.2 - 1.2 * p}) rotate(${(1 - p) * 90 + t * 30}deg)` }}>
                <svg width={150} height={150} viewBox="-60 -60 120 120">
                  <circle r={44} fill="none" stroke={CORAL} strokeWidth={8} />
                  <path d="M0 -58 V-30 M0 30 V58 M-58 0 H-30 M30 0 H58" stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
                </svg>
              </div>
              <div style={{ position: "absolute", left: 40, top: -80, width: 56, height: 56, borderRadius: 16, background: CORAL, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 34, color: INK, transform: `scale(${p})` }}>{d.n}</div>
            </div>
          );
        })}
        <Titular palabras={[{ w: "DÓNDE", at: T.donde, acento: true }, { w: "MIRAR", at: T.mirar }]} x={1700} y={3940} t={t} size={92} out={T.atajos - 0.05} sale="arriba" />
        <E x={1500} y={3400} t={t} at={T.atajos - 0.15} out={T.casco - 0.15} entra="izq" sale="izq" dist={500}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ transform: `rotate(${-20 + 30 * golpe(t, T.atajos, T.atajos + 0.5)}deg)` }}><Varita s={200} t={t} /></div>
            <Tit s={80} color={AMARILLO}>ATAJOS</Tit>
          </div>
        </E>
        {t > T.atajos && t < T.casco &&
          Array.from({ length: 8 }).map((_, i) => {
            const k = r(t, T.atajos, T.atajos + 0.7, OUT);
            const a = (i / 8) * Math.PI * 2;
            return (
              <div key={i} style={{ position: "absolute", left: 1440 + Math.cos(a) * 200 * k, top: 3330 + Math.sin(a) * 160 * k, opacity: 1 - r(t, T.atajos + 0.4, T.atajos + 0.9) }}>
                <Chispa s={44} color={i % 2 ? AMARILLO : CORAL} />
              </div>
            );
          })}
        {/* el casco cae a cámara */}
        {t > T.despues + 0.05 && (
          <div style={{ position: "absolute", left: 1700, top: 3560 - 380 * (1 - cae) + 40 * Math.sin(r(t, T.despues, T.casco - 0.3) * Math.PI * 3) * (1 - cae), width: 0, height: 0 }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${(0.9 + 0.12 * golpe(t, T.casco, T.casco + 0.3)) * respira(t, 0, 0.02)}) rotate(${(1 - cae) * -30 + Math.sin(t * 3) * 3}deg)` }}>
              <Casco s={560} t={t} cara="sonrisa" luz={r(t, T.casco + 0.1, T.casco + 0.4)} />
            </div>
          </div>
        )}
        <E x={1700} y={3920} t={t} at={T.casco + 0.05} entra="zoom" dist={0} dur={0.3}>
          <Sello14 texto="Y EL CASCO" size={64} rot={-4} relleno />
        </E>
      </div>
      {/* barras de glitch */}
      {glitch > 0.05 &&
        Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: 0, top: rand(i + Math.floor(t * 25)) * 1920, width: 1080, height: 20 + rand(i * 7) * 60, background: i % 2 ? "rgba(91,192,255,0.35)" : "rgba(229,72,77,0.35)", transform: `translateX(${(rand(i * 3 + Math.floor(t * 30)) - 0.5) * 200}px)`, opacity: glitch }} />
        ))}
      {/* viñeta roja que late mientras «sin permiso» */}
      <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 ${220 * rojo}px rgba(229,72,77,${0.55 * rojo * (0.6 + 0.4 * Math.sin(t * 12))})`, pointerEvents: "none" }} />
      <Flash t={t} at={0} dur={0.35} fuerza={0.8} />
      <Flash t={t} at={T.dos} dur={0.35} fuerza={0.4} />
      <Flash t={t} at={T.casco} dur={0.4} fuerza={0.7} />
    </Escena>
  );
};

export const eventosGancho16b = (L: Linea): Evento[] => {
  const T = tG(L);
  return [
    lib(VA + "Boom - Cavernous B.wav", 0.05, 0.36, "cintas de obra"),
    lib(W1 + "Woosh rapido 03.wav", 0.15, 0.26, "las cintas cruzan"),
    lib(CL + "Tick 11.wav", T.ep + 0.05, 0.28, "EP."),
    lib(VA + "Golpe 10.wav", T.n16, 0.42, "16"),
    lib(UIx + "Ventana 14.wav", T.master, 0.26, "rótulo del máster"),
    lib(W1 + "Woosh rapido 41.wav", T.parte - 0.05, 0.26, "tercera cinta"),
    lib(VA + "Deep Bass Hit 2.wav", T.dos + 0.02, 0.45, "PARTE 2 DE 2"),
    lib(W1 + "Loud Whip.wav", T.una - 0.15, 0.32, "latigazo a la skill"),
    lib(DE + "Destello 06.wav", T.presu + 0.1, 0.26, "aureola y corazones"),
    lib(GL + "Electric glitch.wav", T.pero, 0.36, "glitch: pero"),
    lib(VA + "Sci-fi 02.wav", T.pero + 0.2, 0.26, "rayos X", 1.0),
    lib(W1 + "Woosh rapido 25.wav", T.puede - 0.1, 0.3, "latigazo al portátil"),
    lib(CL + "8-bit Game digital typing.wav", T.cosas, 0.18, "la terminal ejecuta sola", 1.1),
    lib(UIx + "Ventana 24.wav", T.sin - 0.1, 0.28, "¿permitir?"),
    lib(VA + "Error y pregunta 10.wav", T.permiso, 0.34, "SIN PERMISO"),
    lib(ZO + "Woosh largo 10.wav", T.antes - 0.25, 0.26, "baja: dónde mirar"),
    lib(VA + "Cinematic Bass 2.wav", T.antes, 0.3, "el tiempo se para"),
    lib(CL + "Click 01.wav", T.donde, 0.3, "diana 1"),
    lib(CL + "Click 03.wav", T.donde + 0.18, 0.3, "diana 2"),
    lib(CL + "Click 05.wav", T.donde + 0.36, 0.3, "diana 3"),
    lib(DE + "Destello 13.wav", T.atajos, 0.3, "atajos con varita"),
    lib(VA + "Boom 3.wav", T.casco, 0.45, "cae el casco"),
  ];
};
