/**
 * EP.14 · La ruta del módulo 2 (escenas mapa, skills, basico y prompts). Un solo lienzo horizontal: una carretera con
 * las 12 paradas (EP.14 a EP.25). La cámara empieza muy lejos (el mapa entero) y luego viaja tramo a tramo con slides
 * largos hacia la izquierda: SKILLS (EP.15–17) → LO BÁSICO (EP.18–20) → NACER SEGUROS (EP.21–25).
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { Escena } from "../../componentes/Escena";
import {
  Bicho, Charla, CREMA, DocSkill, Engranajes, Escudo, FichaCliente, INK, Interruptores, Lapiz, Llave, Mensaje, Movil, NubeCopia, Pegatina,
  Programa, Sorpresa, Web,
} from "../../componentes/ep14/Iconos14";
import { BACK, E, FT, IO, OUT, Titular, r, respira, tiembla, tildes } from "../../componentes/ep14/Mov14";
import { C, MONO, UI } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "./Inicio14";

const W1 = "01 Woosh - transiciones/";
const ZO = "01 Woosh - transiciones/Largos (zooms)/";
const CL = "02 Clicks - textos/";
const GL = "03 Glitches/";
const DE = "04 Destellos y notificaciones/";
const VA = "06 Varios/";
const UIx = "06 Varios/Interfaz y ventanas/";

const YR = 1450; // altura de la carretera
const NODOS: { ep: number; x: number }[] = [
  { ep: 14, x: 420 },
  { ep: 15, x: 1380 }, { ep: 16, x: 1700 }, { ep: 17, x: 2020 },
  { ep: 18, x: 2620 }, { ep: 19, x: 2900 }, { ep: 20, x: 3180 },
  { ep: 21, x: 3700 }, { ep: 22, x: 3920 }, { ep: 23, x: 4140 }, { ep: 24, x: 4360 }, { ep: 25, x: 4580 },
];
const TRAMOS = [
  { nombre: "SKILLS", a: 1240, b: 2160 },
  { nombre: "LO BÁSICO", a: 2480, b: 3320 },
  { nombre: "NACER SEGUROS", a: 3560, b: 4720 },
];
const X1 = 1700;
const X2 = 2900;
const X3 = 4140;

const tiempos = (L: Linea) => ({
  // mapa
  asi: L.ini("mapa"), modulo: L.en("mapa", "módulo"), n12: L.en("mapa", "12"), episodios: L.en("mapa", "episodios,"), n3: L.en("mapa", "3"), tramos: L.en("mapa", "tramos."),
  // skills
  empezamos: L.ini("skills"), fuerte: L.en("skills", "fuerte:"), tres: L.en("skills", "3"), skills: L.en("skills", "skills."), que: L.en("skills", "Qué son"),
  habla: L.en("skills", "habla"), como: L.en("skills", "Cómo se"), crean: L.en("skills", "crean."), yComo: L.en("skills", "Y cómo"), esconder: L.en("skills", "esconder"),
  ataque: L.en("skills", "ataque"), sin: L.en("skills", "sin"), cuenta: L.en("skills", "cuenta."), este: L.en("skills", "Este"), boca: L.en("skills", "boca"),
  abierta: L.en("skills", "abierta."),
  // básico
  despues: L.ini("basico"), basico: L.en("basico", "básico"), claude: L.en("basico", "Claude"), claves: L.en("basico", "claves,"), nunca: L.en("basico", "nunca"),
  github: L.en("basico", "GitHub."), permisos: L.en("basico", "permisos:"), tocar: L.en("basico", "tocar"), cuando: L.en("basico", "cuándo"),
  preguntarte: L.en("basico", "preguntarte."), datos: L.en("basico", "datos"), clientes: L.en("basico", "clientes."), copias: L.en("basico", "copias"),
  seguridad: L.en("basico", "seguridad."), finBasico: L.fin("basico"),
  // prompts
  cerrar: L.ini("prompts"), practico: L.en("prompts", "práctico:"), decirle: L.en("prompts", "decirle"), exactamente: L.en("prompts", "exactamente"),
  aClaude: L.en("prompts", "Claude"), webs: L.en("prompts", "webs,"), apps: L.en("prompts", "apps,"), programas: L.en("prompts", "programas"),
  automatizaciones: L.en("prompts", "automatizaciones"), nazcan: L.en("prompts", "nazcan"), seguros: L.en("prompts", "seguros."), fin: L.fin("prompts"),
});
type T14 = ReturnType<typeof tiempos>;

/** Cuándo se enciende cada parada. */
const encendido = (T: T14): Record<number, number> => ({
  14: T.n12, 15: T.que, 16: T.como, 17: T.yComo, 18: T.claves, 19: T.permisos, 20: T.datos,
  21: T.decirle, 22: T.webs, 23: T.apps, 24: T.programas, 25: T.automatizaciones,
});

const Nodo: React.FC<{ ep: number; t: number; aparece: number; luz: number; hoy?: boolean }> = ({ ep, t, aparece, luz, hoy }) => {
  const p = r(t, aparece, aparece + 0.4, BACK);
  const l = r(t, luz, luz + 0.3, OUT);
  return (
    <div style={{ width: 190, height: 190, transform: `scale(${p * (1 + 0.12 * Math.sin(r(t, luz, luz + 0.4) * Math.PI))})`, opacity: Math.min(1, p * 2), borderRadius: "50%", background: l > 0.5 ? C.acento : "#141821", border: `10px solid ${l > 0.5 ? INK : "#3A4253"}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: l > 0.5 ? `0 0 ${60 * l}px rgba(217,119,87,0.6)` : "none", fontFamily: FT, fontWeight: 800, fontSize: 84, color: l > 0.5 ? INK : C.gris, position: "relative" }}>
      {ep}
      {hoy && <div style={{ position: "absolute", top: -96, fontFamily: FT, fontWeight: 800, fontSize: 56, color: C.acento, letterSpacing: 2 }}>HOY</div>}
    </div>
  );
};

/** Tarjeta de un episodio del tramo de skills. */
const Tarjeta: React.FC<{ ep: number; titulo: string; activa: number; children: React.ReactNode; w?: number; h?: number; apagada?: number }> = ({ ep, titulo, activa, children, w = 300, h = 450, apagada = 0 }) => (
  <div style={{ opacity: 1 - 0.55 * apagada, filter: apagada > 0.01 ? `grayscale(${apagada})` : undefined, width: w, height: h, borderRadius: 30, background: "#141821", border: `5px solid ${activa > 0.5 ? C.acento : "#2A3140"}`, boxShadow: activa > 0.5 ? "0 0 50px rgba(217,119,87,0.4), 0 30px 60px rgba(0,0,0,0.5)" : "0 30px 60px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "22px 14px 26px", boxSizing: "border-box" }}>
    <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.acento, letterSpacing: 2 }}>EP.{ep}</div>
    <div style={{ position: "relative", width: w - 30, height: h * 0.55, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 34, color: C.texto, textAlign: "center", lineHeight: 1.05, whiteSpace: "normal" }}>{tildes(titulo)}</div>
  </div>
);

/** Tarjeta grande de un tema de lo básico (carrusel). */
const Tema: React.FC<{ ep: number; titulo: string; children: React.ReactNode }> = ({ ep, titulo, children }) => (
  <div style={{ width: 800, height: 560, borderRadius: 40, background: "#141821", border: `6px solid ${C.acento}`, boxShadow: "0 0 60px rgba(217,119,87,0.3), 0 34px 70px rgba(0,0,0,0.55)", display: "flex", flexDirection: "column", alignItems: "center", padding: "26px 30px 30px", boxSizing: "border-box" }}>
    <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.acento, letterSpacing: 3 }}>EP.{ep}</div>
    <div style={{ position: "relative", width: 740, height: 340, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FT, fontWeight: 800, fontSize: Math.min(56, 720 / (titulo.length * 0.86)), color: C.texto, whiteSpace: "nowrap" }}>{tildes(titulo)}</div>
  </div>
);

/** Píldora de tipo de proyecto (tramo 3). */
const Proyecto: React.FC<{ icono: React.ReactNode; titulo: string; sub?: string; escudo: number; t: number }> = ({ icono, titulo, sub, escudo, t }) => (
  <div style={{ position: "relative", width: 520, height: 128, borderRadius: 30, background: "#141821", border: `5px solid ${escudo > 0.5 ? C.acento : "#2A3140"}`, display: "flex", alignItems: "center", gap: 18, padding: "0 20px", boxSizing: "border-box", boxShadow: "0 22px 44px rgba(0,0,0,0.5)" }}>
    <div style={{ width: 110, display: "flex", justifyContent: "center", flexShrink: 0 }}>{icono}</div>
    <div>
      <div style={{ fontFamily: FT, fontWeight: 800, fontSize: Math.min(38, 360 / (titulo.length * 0.82)), whiteSpace: "nowrap", color: C.texto }}>{tildes(titulo)}</div>
      {sub && <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: C.gris }}>{sub}</div>}
    </div>
    {escudo > 0 && (
      <div style={{ position: "absolute", right: -26, top: -30, transform: `scale(${escudo}) rotate(${10 - 10 * escudo}deg)` }}>
        <Escudo s={86} t={t} />
      </div>
    )}
  </div>
);

export const Ruta14: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tiempos(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 2500, y: 1250, z: 0.205 },
    // tramo 1
    { t: T.empezamos - 0.1, x: X1, y: 1060, z: 1.0, d: 1.0 },
    { t: T.este - 0.1, x: 2020, y: 1030, z: 1.45, d: 0.8 },
    // tramo 2
    { t: T.despues - 0.15, x: X2, y: 1060, z: 1.0, d: 1.0 },
    { t: T.claves - 0.4, x: X2, y: 1040, z: 1.0, d: 0.6 },
    // tramo 3
    { t: T.cerrar - 0.15, x: X3, y: 1060, z: 0.92, d: 1.0 },
    { t: T.seguros + 0.25, x: X3, y: 1120, z: 0.86, d: 0.7 },
  ];
  const luz = encendido(T);
  const lejos = 1 - r(t, T.empezamos - 0.1, T.empezamos + 0.3);
  const carretera = r(t, T.asi - 0.2, T.episodios + 0.6, IO);

  // ── tramo 1: skills ──
  const act1 = (k: number) => (k === 0 ? (t >= T.que && t < T.como ? 1 : 0) : k === 1 ? (t >= T.como && t < T.yComo ? 1 : 0) : t >= T.yComo ? 1 : 0);
  const bichoX = 220 - 190 * r(t, T.esconder - 0.05, T.esconder + 0.6, IO);
  const asoma = r(t, T.sin, T.sin + 0.3, OUT) * (1 - r(t, T.este + 0.4, T.este + 0.7));
  // ── tramo 2 ──
  const tm2 = tiembla(t, T.github, T.github + 0.5, 8);
  const llaveVa = r(t, T.nunca - 0.05, T.nunca + 0.45, IO) * (1 - r(t, T.github, T.github + 0.35, OUT));
  const sw = [r(t, T.tocar - 0.1, T.tocar + 0.2, IO), 1 - r(t, T.tocar + 0.25, T.tocar + 0.55, IO)];
  // ── tramo 3 ──
  const frase = "Antes de crear nada, aplica estas reglas de seguridad: claves fuera del código, permisos mínimos y datos protegidos.";
  const escritas = Math.round(frase.length * r(t, T.decirle, T.webs - 0.2, (n) => n));
  const escudoEn = (i: number) => r(t, T.nazcan + i * 0.18, T.nazcan + i * 0.18 + 0.35, BACK);

  return (
    <Escena t={t} tomas={tomas}>
      {/* ═══ carretera ═══ */}
      <svg width={6000} height={300} viewBox={`-600 ${YR - 150} 6000 300`} style={{ position: "absolute", left: -600, top: YR - 150, overflow: "visible" }}>
        <path d={`M-400 ${YR} H${-400 + 5400 * carretera}`} stroke="#1F2430" strokeWidth={120} strokeLinecap="round" />
        <path d={`M-400 ${YR} H${-400 + 5400 * carretera}`} stroke={C.acento} strokeWidth={10} strokeDasharray="60 50" opacity={0.7} />
      </svg>
      {/* tramos (vistos de lejos) */}
      {TRAMOS.map((tr, i) => {
        const at = (i === 0 ? T.n3 : T.tramos - 0.15) + i * 0.18;
        const p = r(t, at, at + 0.5, OUT);
        return (
          <React.Fragment key={tr.nombre}>
            <div style={{ position: "absolute", left: tr.a, top: YR - 230, width: tr.b - tr.a, height: 460, borderRadius: 120, border: `22px solid ${C.acento}`, opacity: p * lejos * 0.9, transform: `scaleX(${0.6 + 0.4 * p})` }} />
            <div style={{ position: "absolute", left: (tr.a + tr.b) / 2, top: YR + 560, width: 0, height: 0, opacity: p * lejos }}>
              <div style={{ position: "absolute", width: tr.b - tr.a, transform: `translate(-50%, -50%) translateY(${(1 - p) * 200}px)`, textAlign: "center", fontFamily: FT, fontWeight: 800, fontSize: 150, lineHeight: 1.05, color: C.texto }}>
                <div style={{ color: C.acento, fontSize: 190 }}>{i + 1}</div>
                {tr.nombre.split(" ").map((w) => <div key={w}>{tildes(w)}</div>)}
              </div>
            </div>
          </React.Fragment>
        );
      })}
      {/* títulos del mapa (tamaño para verse de lejos) */}
      <div style={{ opacity: lejos }}>
        <Titular palabras={[{ w: "MÓDULO", at: T.asi + 0.15 }, { w: "2", at: T.modulo + 0.35, acento: true }]} x={2500} y={-260} t={t} size={430} />
        <Titular palabras={[{ w: "12", at: T.n12, acento: true }, { w: "EPISODIOS", at: T.episodios }, { w: "·", at: T.n3 - 0.1 }, { w: "3", at: T.n3, acento: true }, { w: "TRAMOS", at: T.tramos }]} x={2500} y={330} t={t} size={250} />
      </div>
      {/* paradas */}
      {NODOS.map((n, i) => (
        <div key={n.ep} style={{ position: "absolute", left: n.x, top: YR, width: 0, height: 0 }}>
          <div style={{ position: "absolute", transform: "translate(-50%, -50%)" }}>
            <Nodo ep={n.ep} t={t} aparece={T.n12 + i * 0.09} luz={luz[n.ep]} hoy={n.ep === 14} />
          </div>
        </div>
      ))}

      {/* ═══ TRAMO 1 · SKILLS ═══ */}
      <E x={1200} y={690} t={t} at={T.empezamos} entra="izq" dist={300}>
        <div style={{ transform: "translateX(50%)", fontFamily: FT, fontWeight: 800, fontSize: 60, color: C.texto }}>
          <span style={{ color: C.acento }}>1 ·</span> SKILLS
        </div>
      </E>
      <E x={1990} y={692} t={t} at={T.fuerte} entra="abajo" dist={200} dur={0.4}>
        <Sello14 texto="3 EPISODIOS" size={36} rot={-4} relleno />
      </E>
      <E x={1380} y={1010} t={t} at={T.tres} entra="arriba" dist={260}>
        <Tarjeta ep={15} titulo="QUÉ SON" activa={act1(0)} apagada={1 - r(t, T.que - 0.1, T.que + 0.2)}>
          <DocSkill s={210} t={t} />
          <div style={{ position: "absolute", left: -10, top: -6, transform: `scale(${r(t, T.habla, T.habla + 0.3, BACK)})` }}>
            <Charla s={100} t={t} />
          </div>
          <div style={{ position: "absolute", right: -8, top: 40, transform: `scale(${r(t, T.habla + 0.15, T.habla + 0.45, BACK)}) scaleX(-1)` }}>
            <Charla s={84} t={t + 0.3} color="#F0A989" />
          </div>
        </Tarjeta>
      </E>
      <E x={1700} y={1010} t={t} at={T.tres + 0.12} entra="arriba" dist={260}>
        <Tarjeta ep={16} titulo="CÓMO SE CREAN" activa={act1(1)} apagada={1 - r(t, T.como - 0.1, T.como + 0.2)}>
          <DocSkill s={210} t={t} lineas={0.15 + 0.85 * r(t, T.como + 0.1, T.yComo - 0.1, IO)} />
          <div style={{ position: "absolute", left: 120 + 60 * Math.sin(t * 9) * (t < T.yComo ? 1 : 0), top: 80 + 70 * r(t, T.como + 0.1, T.yComo - 0.1, IO) }}>
            <Lapiz s={110} />
          </div>
        </Tarjeta>
      </E>
      <E x={2020} y={1010} t={t} at={T.tres + 0.24} entra="arriba" dist={260}>
        <Tarjeta ep={17} titulo="CÓMO ATACAN" activa={act1(2)} apagada={1 - r(t, T.yComo - 0.1, T.yComo + 0.2)}>
          {/* el bicho se esconde detrás del documento */}
          <div style={{ position: "absolute", left: 120 + bichoX, top: 40 - 60 * asoma, opacity: r(t, T.esconder - 0.1, T.esconder + 0.1) }}>
            <Bicho s={120} t={t} mira={{ x: -0.8, y: 0.3 }} />
          </div>
          <DocSkill s={210} t={t} oculta={r(t, T.ataque, T.ataque + 0.4, OUT)} />
        </Tarjeta>
      </E>
      <E x={2150} y={810} t={t} at={T.boca - 0.15} entra="zoom" dist={0} dur={0.35} rot={12}>
        <Sorpresa s={170} t={t} abre={r(t, T.boca - 0.05, T.abierta + 0.1, OUT)} />
      </E>
      <E x={2020} y={1290} t={t} at={T.este} entra="arriba" dist={120}>
        <Sello14 texto="TE VA A SORPRENDER" size={34} rot={-3} relleno />
      </E>

      {/* ═══ TRAMO 2 · LO BÁSICO ═══ */}
      <E x={2450} y={690} t={t} at={T.despues + 0.1} entra="izq" dist={300}>
        <div style={{ transform: "translateX(50%)", fontFamily: FT, fontWeight: 800, fontSize: 60, color: C.texto }}>
          <span style={{ color: C.acento }}>2 ·</span> LO BÁSICO
        </div>
      </E>
      <E x={3240} y={690} t={t} at={T.claude - 0.1} entra="izq" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 22px 8px 10px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
          <Img src={staticFile(ep.logos.claude_code)} style={{ width: 70, height: 70, objectFit: "contain" }} />
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: C.texto }}>Claude Code</div>
        </div>
      </E>
      {/* previa: los cuatro temas en fila, se van con slide left cuando entra la primera tarjeta */}
      {[
        <Llave key="l" s={150} t={t} />,
        <Interruptores key="i" s={180} estados={[1, 0]} />,
        <FichaCliente key="f" s={170} t={t} candado={1} />,
        <NubeCopia key="n" s={170} t={t} gira={0} />,
      ].map((icono, i) => (
        <E key={i} x={2560 + i * 230} y={1010} t={t} at={T.basico + 0.05 + i * 0.14} out={T.claves - 0.15 + i * 0.05} entra="arriba" sale="izq" dist={180} dur={0.45} durOut={0.35} rot={i % 2 ? 4 : -4}>
          <div style={{ transform: `scale(${respira(t, i)})` }}>{icono}</div>
        </E>
      ))}
      {/* carrusel: cada tema entra con slide left y empuja al anterior */}
      {[
        { ep: 18, titulo: "TUS CLAVES", at: T.claves, hasta: T.permisos },
        { ep: 19, titulo: "PERMISOS", at: T.permisos, hasta: T.datos },
        { ep: 20, titulo: "DATOS DE CLIENTES", at: T.datos, hasta: T.copias },
        { ep: 20, titulo: "COPIAS DE SEGURIDAD", at: T.copias, hasta: Infinity },
      ].map((k, i) => {
        const entra = r(t, k.at - 0.4, k.at + 0.2, IO);
        const sale = k.hasta === Infinity ? 0 : r(t, k.hasta - 0.4, k.hasta + 0.2, IO);
        if (entra <= 0 || sale >= 1) return null;
        const x = X2 + 1150 * (1 - entra) - 1150 * sale;
        return (
          <div key={k.titulo} style={{ position: "absolute", left: x, top: 1010, width: 0, height: 0 }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${(1 - entra) * 6 - sale * 6}deg)` }}>
              <Tema ep={k.ep} titulo={k.titulo}>
                {i === 0 && (
                  <>
                    <div style={{ position: "absolute", left: 60 + 300 * llaveVa + tm2.x, top: 150 - 90 * llaveVa, transform: `rotate(${-24 * llaveVa}deg)` }}>
                      <Llave s={250} t={t} cara={t > T.github ? "o" : "sonrisa"} />
                    </div>
                    <div style={{ position: "absolute", right: 40, top: 40, opacity: r(t, T.nunca, T.nunca + 0.3), transform: `scale(${r(t, T.nunca, T.nunca + 0.35, BACK)})` }}>
                      <div style={{ width: 160, height: 160, borderRadius: "50%", background: "#FFFFFF", border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "6px 9px 0 rgba(0,0,0,0.45)" }}>
                        <Img src={staticFile(ep.logos.github_circulo)} style={{ width: 120, height: 120, objectFit: "contain" }} />
                      </div>
                      <div style={{ position: "absolute", right: -24, bottom: -24, transform: `scale(${r(t, T.github, T.github + 0.3, BACK)})` }}>
                        <Pegatina s={96} tipo="cruz" p={r(t, T.github + 0.05, T.github + 0.35)} />
                      </div>
                    </div>
                    <div style={{ position: "absolute", left: 40, bottom: 18, fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.acento, opacity: r(t, T.nunca, T.nunca + 0.3) }}>NUNCA A GITHUB</div>
                  </>
                )}
                {i === 1 && (
                  <>
                    <Interruptores s={380} estados={sw} etiquetas={["Leer archivos", "Borrar archivos"]} />
                    <div style={{ position: "absolute", right: 30, top: 10, transform: `scale(${r(t, T.preguntarte, T.preguntarte + 0.35, BACK)}) rotate(6deg)` }}>
                      <div style={{ padding: "10px 20px", borderRadius: 20, background: CREMA, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 36, color: INK, boxShadow: "5px 8px 0 rgba(0,0,0,0.45)" }}>¿PUEDO?</div>
                    </div>
                  </>
                )}
                {i === 2 && <FichaCliente s={380} t={t} candado={r(t, T.clientes, T.clientes + 0.4, OUT)} />}
                {i === 3 && <NubeCopia s={360} t={t} gira={r(t, T.copias, T.seguridad + 0.6, IO)} />}
              </Tema>
            </div>
          </div>
        );
      })}
      {/* puntos del carrusel */}
      <div style={{ position: "absolute", left: X2, top: 1320, width: 0, height: 0, opacity: r(t, T.claves - 0.3, T.claves) }}>
        <div style={{ position: "absolute", transform: "translate(-50%, -50%)", display: "flex", gap: 16 }}>
          {[T.claves, T.permisos, T.datos, T.copias].map((a, i, arr) => {
            const on = t >= a - 0.1 && (i === arr.length - 1 || t < arr[i + 1] - 0.1);
            return <div key={i} style={{ width: on ? 46 : 16, height: 16, borderRadius: 8, background: on ? C.acento : "#3A4253" }} />;
          })}
        </div>
      </div>

      {/* ═══ TRAMO 3 · NACER SEGUROS ═══ */}
      <E x={3640} y={680} t={t} at={T.cerrar} entra="izq" dist={300}>
        <div style={{ transform: "translateX(50%)", fontFamily: FT, fontWeight: 800, fontSize: 60, color: C.texto }}>
          <span style={{ color: C.acento }}>3 ·</span> NACER SEGUROS
        </div>
      </E>
      <E x={4140} y={900} t={t} at={T.practico - 0.05} out={T.decirle} entra="abajo" sale="arriba" dist={200} dur={0.4}>
        <Sello14 texto="LO MÁS PRÁCTICO" size={58} rot={-4} relleno />
      </E>
      <E x={4140} y={890} t={t} at={T.decirle - 0.05} entra="arriba" dist={160}>
        <Mensaje
          w={900}
          texto={frase.slice(0, escritas)}
          caret={t < T.webs && Math.floor(t * 3) % 2 === 0}
          logo={
            <div style={{ transform: `scale(${r(t, T.aClaude, T.aClaude + 0.35, BACK) * respira(t, 1, 0.04)})`, flexShrink: 0 }}>
              <Img src={staticFile(ep.logos.claude)} style={{ width: 84, height: 84, objectFit: "contain" }} />
            </div>
          }
        />
      </E>
      {[
        { x: 3870, y: 1135, at: T.webs, icono: <Web s={96} />, titulo: "WEBS" },
        { x: 4410, y: 1135, at: T.apps, icono: <Movil s={56} />, titulo: "APPS" },
        { x: 3870, y: 1275, at: T.programas, icono: <Programa s={96} />, titulo: "PROGRAMAS", sub: "para clientes" },
        { x: 4410, y: 1275, at: T.automatizaciones, icono: <Engranajes s={90} t={t} />, titulo: "AUTOMATIZACIONES" },
      ].map((p, i) => (
        <E key={p.titulo} x={p.x} y={p.y} t={t} at={p.at - 0.1} entra={i % 2 ? "izq" : "der"} dist={260}>
          <Proyecto icono={p.icono} titulo={p.titulo} sub={p.sub} escudo={escudoEn(i)} t={t} />
        </E>
      ))}
      <E x={4140} y={1650} t={t} at={T.seguros - 0.05} entra="arriba" dist={120}>
        <Sello14 texto="QUE NAZCAN SEGUROS" size={40} rot={-2} relleno />
      </E>
    </Escena>
  );
};

export const eventosRuta14 = (L: Linea): Evento[] => {
  const T = tiempos(L);
  return [
    lib(CL + "Efecto type de letras.wav", T.asi + 0.25, 0.25, "MÓDULO 2 (mapa)"),
    lib(DE + "Notificacion digital 01.wav", T.n12 + 0.15, 0.3, "aparecen las 12 paradas"),
    lib(CL + "Tick 02.wav", T.n3 + 0.05, 0.35, "tramo 1"),
    lib(CL + "Tick 08.wav", T.tramos, 0.35, "tramos 2 y 3"),
    lib(ZO + "Woosh largo 04.wav", T.empezamos + 0.4, 0.3, "zoom al tramo 1 · SKILLS"),
    lib(VA + "Golpe 12.wav", T.tres + 0.15, 0.35, "sello 3 EPISODIOS"),
    lib(UIx + "Ventana 30.wav", T.que, 0.3, "tarjeta EP.15"),
    lib(UIx + "Hover 04.wav", T.habla + 0.15, 0.35, "bocadillos: todo el mundo habla"),
    lib(UIx + "Ventana 31.wav", T.como, 0.3, "tarjeta EP.16"),
    lib(CL + "Bolígrafo.wav", T.como + 0.5, 0.18, "el lápiz escribe la skill", 1.0),
    lib(UIx + "Ventana 28.wav", T.yComo, 0.3, "tarjeta EP.17"),
    lib(W1 + "Woosh rapido 05.wav", T.esconder + 0.3, 0.22, "el bicho se esconde"),
    lib(GL + "Glitch digital 06.wav", T.ataque + 0.1, 0.3, "aparece la línea maliciosa"),
    lib(ZO + "Woosh largo 07.wav", T.este + 0.3, 0.28, "zoom a la tarjeta EP.17"),
    lib(DE + "Notificacion digital 05.wav", T.boca, 0.3, "cara de sorpresa"),
    lib(ZO + "Woosh largo 02.wav", T.despues + 0.35, 0.3, "viaje al tramo 2 · LO BÁSICO"),
    lib(UIx + "Ventana 20.wav", T.claude, 0.3, "Claude Code"),
    lib(UIx + "Ventana 14.wav", T.claves, 0.3, "baldosa TUS CLAVES"),
    lib(W1 + "Woosh rapido 16.wav", T.nunca + 0.2, 0.2, "la llave va hacia GitHub"),
    lib(VA + "Error y pregunta 10.wav", T.github + 0.05, 0.32, "GitHub bloqueado"),
    lib(UIx + "Ventana 15.wav", T.permisos, 0.3, "baldosa PERMISOS"),
    lib(UIx + "Switch 01.wav", T.tocar, 0.35, "interruptor se enciende"),
    lib(UIx + "Switch 04.wav", T.tocar + 0.4, 0.35, "interruptor se apaga"),
    lib(CL + "Pop up SFX.wav", T.preguntarte, 0.3, "¿PUEDO?"),
    lib(UIx + "Ventana 27.wav", T.datos, 0.3, "baldosa DATOS"),
    lib(DE + "Destello 10.wav", T.clientes + 0.3, 0.35, "candado se cierra"),
    lib(UIx + "Ventana 16.wav", T.copias, 0.3, "baldosa COPIAS"),
    lib(UIx + "Scroll 02.wav", T.copias + 0.4, 0.25, "la flecha de la copia gira"),
    lib(ZO + "Woosh largo 05.wav", T.cerrar + 0.35, 0.3, "viaje al tramo 3 · NACER SEGUROS"),
    lib(VA + "Golpe 14.wav", T.practico + 0.15, 0.35, "sello LO MÁS PRÁCTICO"),
    lib(CL + "8-bit Game digital typing.wav", T.decirle, 0.12, "se escribe el mensaje a Claude", T.webs - T.decirle - 0.2),
    lib(UIx + "Ventana 21.wav", T.webs, 0.3, "WEBS"),
    lib(UIx + "Ventana 24.wav", T.apps, 0.3, "APPS"),
    lib(UIx + "Ventana 22.wav", T.programas, 0.3, "PROGRAMAS"),
    lib(UIx + "Ventana 19.wav", T.automatizaciones, 0.3, "AUTOMATIZACIONES"),
    lib(DE + "Notificacion digital 06.wav", T.nazcan + 0.1, 0.3, "escudos: nacen seguros"),
    lib(DE + "Destello 05.wav", T.seguros, 0.3, "sello QUE NAZCAN SEGUROS"),
  ];
};

