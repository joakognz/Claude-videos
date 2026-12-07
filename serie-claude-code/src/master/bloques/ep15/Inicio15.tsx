/**
 * EP.15 · Qué es una skill. Bloques ep15_gancho (la carpeta que cae y algo que se asoma; vértigo con las cifras;
 * antes de meter nada en tu ordenador), ep15_que (la carpeta, el SKILL.md por dentro y lo que puede llevar) y
 * ep15_ejemplo (la skill de los guiones de esta serie).
 */
import React from "react";
import { Bicho, Carpeta, Chispa, DocSkill, Dedo, Escudo, INK, Mensaje, Pegatina, Portatil, Programa, Recurso, Engranajes } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Titular, Trazo, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, MONO, rand } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, Chip, DE, Hoja, LogoImg, UIx, VA, W1, ZO, GL } from "./comun15";

const fmt = (n: number) => Math.round(n).toLocaleString("es-ES").replace(/,/g, ".");

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 1 · GANCHO: la carpeta cae y algo se asoma → vértigo → antes de meter nada en tu ordenador
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const A = "arranque";
const V = "vertigo";
const tG = (L: Linea) => ({
  ep: L.ini(A), n15: L.en(A, "15"), master: L.en(A, "Máster"), claude: L.en(A, "Claude"), primer: L.en(A, "Primer"), modulo: L.en(A, "módulo"),
  ciber: L.en(A, "ciberseguridad."), finA: L.fin(A),
  arranc: L.ini(V), vertigo: L.en(V, "vértigo."), ya: L.en(V, "Ya"), uno: L.en(V, "1"), millon: L.en(V, "millón"), skills: L.en(V, "skills"), publicadas: L.en(V, "publicadas."),
  casi: L.en(V, "casi"), n280: L.en(V, "280"), millones: L.en(V, "millones"), instalaciones: L.en(V, "instalaciones."), yo: L.en(V, "Yo"), diario: L.en(V, "diario,"),
  tarde: L.en(V, "tarde"), tu: L.en(V, "tú también"), instalar: L.en(V, "instalar"), una: L.en(V, "una."), asi: L.en(V, "Así"), antes: L.en(V, "antes"), meter: L.en(V, "meter"),
  ordenador: L.en(V, "ordenador,"), vamos: L.en(V, "vamos"), quees: L.en(V, "qué es"), puede: L.en(V, "puede"), hacer: L.en(V, "hacer."), finV: L.fin(V),
});

export const Gancho15: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tG(L);
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1080, z: 1.0 },
    { t: T.arranc - 0.25, x: 540, y: 2260, z: 1.0, d: 0.75 },
    { t: T.casi - 0.2, x: 540, y: 2260, z: 0.86, d: 0.8 },
    { t: T.yo - 0.25, x: 540, y: 3420, z: 1.0, d: 0.75 },
  ];
  // carpeta: cae, tiembla y algo se asoma
  const cae = r(t, T.ep + 0.05, T.ep + 0.5, IN);
  const aplasta = Math.sin(r(t, T.ep + 0.5, T.ep + 0.8) * Math.PI);
  const tm = tiembla(t, T.claude, T.primer + 0.3, 6);
  const abre = 0.42 * r(t, T.master + 0.3, T.master + 0.6, OUT) * (1 - r(t, T.primer + 0.1, T.primer + 0.3, IN));
  const asoma = r(t, T.master + 0.45, T.master + 0.85, BACK) * (1 - r(t, T.primer, T.primer + 0.25, IN));
  // vértigo: el lienzo se inclina un poco
  const inclina = -3 * r(t, T.vertigo - 0.1, T.vertigo + 0.4, OUT) + 3 * r(t, T.yo - 0.3, T.yo + 0.3, IO);
  const cuenta1 = 1_000_000 * r(t, T.uno - 0.05, T.publicadas, IO);
  const cuenta2 = 280 * r(t, T.n280 - 0.05, T.instalaciones, IO);
  // fichas de skill que van llenando el fondo mientras sube la cuenta
  const fichas = Array.from({ length: 44 }).map((_, i) => {
    const col = i % 6;
    const fila = Math.floor(i / 6);
    return { x: 110 + col * 172 + (fila % 2) * 50, y: 1760 + fila * 132, at: T.uno + rand(i + 3) * (T.publicadas - T.uno + 0.6), rot: (rand(i + 9) - 0.5) * 30 };
  });
  const flechas = Array.from({ length: 16 }).map((_, i) => ({ x: 80 + rand(i * 7 + 1) * 920, fase: rand(i * 3 + 2), v: 0.8 + rand(i + 11) * 0.6 }));
  // el dedo se acerca a «instalar» sin pulsar; la carpeta vuela al portátil y la para el escudo
  const dedo = r(t, T.tu - 0.1, T.instalar + 0.2, IO);
  const vuela = r(t, T.asi + 0.1, T.antes + 0.15, IO);
  const freno = tiembla(t, T.antes + 0.1, T.antes + 0.6, 7);
  return (
    <Escena t={t} tomas={tomas}>
      {/* ── A · el arranque ── */}
      <Titular palabras={[{ w: "EP.", at: T.ep + 0.05 }, { w: "15", at: T.n15, acento: true }]} x={540} y={720} t={t} size={130} out={T.arranc + 0.1} sale="arriba" gap={8} />
      <E x={540} y={860} t={t} at={T.master - 0.08} out={T.arranc + 0.15} entra="izq" sale="arriba" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "12px 30px 12px 16px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
          <LogoImg ep={ep} id="claude_code" s={70} />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 34, color: C.texto }}>{tildes("MÁSTER DE CLAUDE CODE")}</div>
        </div>
      </E>
      {t < T.arranc + 0.4 && (
        <div style={{ position: "absolute", left: 540 + tm.x, top: 1150 - 900 * (1 - cae) + tm.y, width: 0, height: 0, opacity: 1 - r(t, T.arranc - 0.1, T.arranc + 0.3) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${tm.rot - 4 + 4 * cae}deg) scale(${1 + 0.1 * aplasta}, ${1 - 0.1 * aplasta})`, transformOrigin: "50% 100%" }}>
            <Carpeta s={420} abre={abre} etiqueta="SKILL">
              <div style={{ position: "absolute", left: 210, top: 120 - 110 * asoma, transform: "translate(-50%, -50%)", opacity: asoma > 0.02 ? 1 : 0 }}>
                <Bicho s={150} t={t} mira={{ x: -0.6, y: 0.2 }} />
              </div>
            </Carpeta>
          </div>
        </div>
      )}
      <E x={860} y={1000} t={t} at={T.master + 0.6} out={T.primer + 0.1} entra="zoom" dist={0} dur={0.3}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 90, color: C.acento, transform: `rotate(12deg) scale(${respira(t, 0, 0.08)})` }}>?</div>
      </E>
      <E x={540} y={1440} t={t} at={T.modulo - 0.1} out={T.arranc + 0.15} entra="abajo" sale="arriba" dist={220} dur={0.45}>
        <Sello14 texto="MÓDULO 2 · CIBERSEGURIDAD" size={42} rot={-3} relleno />
      </E>
      <E x={870} y={1190} t={t} at={T.ciber + 0.1} out={T.arranc + 0.15} entra="zoom" dist={0} dur={0.45}>
        <Escudo s={170} t={t} brillo={1 - r(t, T.ciber + 0.2, T.ciber + 0.9)} />
      </E>

      {/* ── B · vértigo: las cifras ── */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 2260px", transform: `rotate(${inclina}deg)` }}>
        <E x={540} y={1840} t={t} at={T.arranc - 0.05} out={T.ya + 0.15} entra="izq" sale="arriba" dist={300}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 56, color: C.gris }}>ARRANCAMOS CON</div>
        </E>
        <E x={540} y={1990} t={t} at={T.vertigo - 0.05} out={T.ya + 0.2} entra="arriba" sale="arriba" dist={200}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 132, color: C.acento, transform: `translate(${tiembla(t, T.vertigo, T.ya + 0.2, 5).x}px, 0) skewX(${Math.sin(t * 7) * 4}deg)` }}>{tildes("VÉRTIGO")}</div>
        </E>
        {fichas.map((f, i) => (
          <E key={i} x={f.x} y={f.y} t={t} at={f.at} out={T.yo - 0.1} entra="zoom" sale="fade" dist={0} dur={0.3} rot={f.rot}>
            <div style={{ opacity: 0.55 }}>
              <DocSkill s={96} t={t + i} cara={i % 5 === 0} lineas={0.6} />
            </div>
          </E>
        ))}
        {/* 1 millón de skills */}
        <E x={540} y={2200} t={t} at={T.uno - 0.15} out={T.casi + 0.1} entra="arriba" sale="arriba" dist={180}>
          <div style={{ padding: "18px 40px", borderRadius: 30, background: "rgba(11,13,18,0.92)", border: "4px solid #2A3140", textAlign: "center" }}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 112, color: C.texto, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{fmt(cuenta1)}</div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 46, color: C.acento, marginTop: 14, opacity: r(t, T.skills - 0.05, T.skills + 0.3) }}>SKILLS PUBLICADAS</div>
          </div>
        </E>
        {/* 280 millones de instalaciones */}
        <E x={540} y={2250} t={t} at={T.n280 - 0.15} out={T.yo - 0.05} entra="izq" sale="arriba" dist={400}>
          <div style={{ padding: "26px 50px", borderRadius: 34, background: "rgba(11,13,18,0.92)", border: `5px solid ${C.acento}`, textAlign: "center", boxShadow: "0 0 60px rgba(217,119,87,0.35)" }}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 250, color: C.acento, lineHeight: 0.95 }}>{Math.round(cuenta2)}</div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 76, color: C.texto, opacity: r(t, T.millones - 0.05, T.millones + 0.3) }}>MILLONES</div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 44, color: C.gris, marginTop: 8, opacity: r(t, T.instalaciones - 0.05, T.instalaciones + 0.3) }}>DE INSTALACIONES</div>
          </div>
        </E>
        {/* flechas de descarga que llueven */}
        {t > T.n280 - 0.2 && t < T.yo + 0.2 &&
          flechas.map((f, i) => {
            const k = ((t - T.n280) * f.v + f.fase) % 1;
            return (
              <div key={i} style={{ position: "absolute", left: f.x, top: 1700 + k * 1250, opacity: Math.sin(k * Math.PI) * 0.8 * (1 - r(t, T.yo - 0.3, T.yo + 0.1)), zIndex: -1 }}>
                <svg width={56} height={70} viewBox="0 0 40 50"><path d="M14 2 H26 V24 H36 L20 46 L4 24 H14 Z" fill={i % 3 ? "#2A3140" : C.acento} stroke={INK} strokeWidth={3} strokeLinejoin="round" /></svg>
              </div>
            );
          })}
      </div>

      {/* ── C · tú también vas a instalar una → antes de meter nada en tu ordenador ── */}
      <E x={540} y={3060} t={t} at={T.yo - 0.05} out={T.asi + 0.1} entra="izq" sale="arriba" dist={300}>
        <Chip texto="YO, A DIARIO" s={46} relleno icono={<Pegatina s={56} tipo="check" p={r(t, T.diario, T.diario + 0.35)} />} />
      </E>
      <E x={540} y={3300} t={t} at={T.yo + 0.05} out={T.asi + 0.1} entra="arriba" sale="arriba" dist={200} rot={-4}>
        <div style={{ transform: `scale(${respira(t)})` }}>
          <DocSkill s={210} t={t} titulo="mi-skill" />
        </div>
      </E>
      <E x={540} y={3570} t={t} at={T.tarde - 0.1} out={T.asi + 0.1} entra="abajo" sale="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 44px", borderRadius: 999, background: C.acento, border: `5px solid ${INK}`, boxShadow: "8px 12px 0 rgba(0,0,0,0.45)", transform: `scale(${1 + 0.04 * Math.sin(t * 6) * r(t, T.instalar, T.instalar + 0.2)})` }}>
          <svg width={50} height={56} viewBox="0 0 40 50"><path d="M14 2 H26 V24 H36 L20 46 L4 24 H14 Z" fill={INK} /></svg>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 50, color: INK }}>INSTALAR SKILL</div>
        </div>
      </E>
      {t > T.tu - 0.2 && t < T.asi + 0.2 && (
        <div style={{ position: "absolute", left: 700 + 220 * (1 - dedo), top: 3610 + 300 * (1 - dedo) + 8 * Math.sin(t * 5), opacity: Math.min(1, (t - T.tu + 0.2) * 4) * (1 - r(t, T.asi - 0.1, T.asi + 0.2)) }}>
          <Dedo s={130} />
        </div>
      )}
      <E x={840} y={3300} t={t} at={T.tu - 0.05} out={T.asi + 0.1} entra="zoom" dist={0} dur={0.35}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 60, color: C.acento, transform: "rotate(-8deg)" }}>{tildes("¿TÚ?")}</div>
      </E>
      {/* el portátil y la carpeta que vuela hacia él */}
      <E x={540} y={3650} t={t} at={T.asi - 0.05} entra="arriba" dist={300}>
        <Portatil w={600}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.gris }}>TU ORDENADOR</div>
        </Portatil>
      </E>
      {t > T.asi && t < T.vamos + 0.4 && (
        <div style={{ position: "absolute", left: 150 + 260 * vuela + freno.x, top: 3080 + 270 * vuela - Math.sin(vuela * Math.PI) * 120 + freno.y, opacity: Math.min(1, (t - T.asi) * 4) * (1 - r(t, T.vamos, T.vamos + 0.35)) }}>
          <div style={{ transform: `translate(-50%, -50%) rotate(${-20 + 30 * vuela + freno.rot}deg)` }}>
            <Carpeta s={170} etiqueta="SKILL" />
          </div>
        </div>
      )}
      <E x={660} y={3290} t={t} at={T.antes - 0.02} out={T.vamos + 0.3} entra="zoom" dist={0} dur={0.35}>
        <div style={{ transform: `rotate(${Math.sin(t * 3) * 4}deg)` }}>
          <Escudo s={170} t={t} cara="recta" />
        </div>
      </E>
      <E x={760} y={3110} t={t} at={T.meter - 0.05} out={T.vamos + 0.2} entra="izq" sale="izq" dist={200}>
        <Sello14 texto="ANTES, MIRA" size={40} rot={4} relleno />
      </E>
      <Titular palabras={[{ w: "¿QUÉ", at: T.quees }, { w: "ES?", at: T.quees + 0.25, acento: true }]} x={540} y={3110} t={t} size={110} />
      <Titular palabras={[{ w: "¿QUÉ", at: T.puede - 0.2 }, { w: "PUEDE", at: T.puede }, { w: "HACER?", at: T.hacer, acento: true }]} x={540} y={3270} t={t} size={60} />
    </Escena>
  );
};

export const eventosGancho15 = (L: Linea): Evento[] => {
  const T = tG(L);
  return [
    lib(VA + "Golpe 13.wav", T.ep + 0.5, 0.42, "la carpeta SKILL cae"),
    lib(CL + "Tick 03.wav", T.n15, 0.32, "EP.15"),
    lib(UIx + "Ventana 13.wav", T.master, 0.28, "rótulo del máster"),
    lib(GL + "Glitch digital 02.wav", T.master + 0.6, 0.22, "algo se asoma en la carpeta"),
    lib(VA + "Golpe 11.wav", T.modulo + 0.2, 0.36, "sello MÓDULO 2 · CIBERSEGURIDAD"),
    lib(DE + "Destello 09.wav", T.ciber + 0.15, 0.3, "escudo"),
    lib(ZO + "Woosh largo 03.wav", T.arranc - 0.1, 0.3, "cámara baja al vértigo"),
    lib(VA + "Sub Bass Hit.wav", T.vertigo + 0.05, 0.32, "VÉRTIGO"),
    lib(VA + "106 Counter_9.wav", T.uno - 0.05, 0.2, "cuenta hasta un millón", T.publicadas - T.uno + 0.1),
    lib(DE + "Destello 05.wav", T.publicadas, 0.3, "un millón de skills"),
    lib(ZO + "Woosh largo 01.wav", T.casi, 0.24, "zoom out: 280 millones"),
    lib(VA + "Golpe 15.wav", T.instalaciones, 0.38, "280 millones de instalaciones"),
    lib(W1 + "Woosh rapido 13.wav", T.yo - 0.1, 0.26, "cámara baja: yo, a diario"),
    lib(DE + "Notificacion digital 03.wav", T.diario + 0.05, 0.3, "check: a diario"),
    lib(CL + "Pop up SFX.wav", T.tarde, 0.3, "botón INSTALAR SKILL"),
    lib(UIx + "Hover 01.wav", T.instalar + 0.15, 0.32, "el dedo se acerca"),
    lib(UIx + "Ventana 26.wav", T.asi, 0.3, "tu ordenador"),
    lib(VA + "Error y pregunta 03.wav", T.antes + 0.1, 0.3, "el escudo frena la carpeta"),
    lib(CL + "Click suave 03.wav", T.quees, 0.32, "¿QUÉ ES?"),
    lib(CL + "Tick 07.wav", T.hacer, 0.3, "¿QUÉ PUEDE HACER?"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 2 · QUÉ ES: una carpeta → el SKILL.md por dentro → lo que puede llevar
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const Q = "que";
const tQ = (L: Linea) => ({
  ini: L.ini(Q), skill: L.en(Q, "skill"), carpeta: L.en(Q, "carpeta"), ensena: L.en(Q, "enseña"), claude: L.en(Q, "Claude"), oficio: L.en(Q, "oficio"), nuevo: L.en(Q, "nuevo."),
  dentro: L.en(Q, "Dentro"), archivo: L.en(Q, "archivo,"), skillmd: L.en(Q, "SKILL.md."), arriba: L.en(Q, "Arriba,"), nombre: L.en(Q, "nombre"), descripcion: L.en(Q, "descripción:"),
  quehace: L.en(Q, "qué hace"), cuando: L.en(Q, "cuándo"), debajo: L.en(Q, "Debajo,"), instrucciones: L.en(Q, "instrucciones"), paso: L.en(Q, "paso"), paso2: L.en(Q, "paso.", 0),
  puede: L.en(Q, "puede"), plantillas: L.en(Q, "plantillas,"), ejemplos: L.en(Q, "ejemplos"), programas: L.en(Q, "programas"), ejecuta: L.en(Q, "ejecuta."), fin: L.fin(Q),
});

const SKILLMD = [
  { txt: "---", color: "#A89A80" },
  { txt: "name: carta-del-dia" },
  { txt: "description: Escribe la carta del" },
  { txt: "  día. Úsala cuando pidan el menú." },
  { txt: "---", color: "#A89A80" },
  { txt: "# Instrucciones", color: "#B5533A" },
  { txt: "1. Mira qué hay en la despensa." },
  { txt: "2. Propón tres primeros y tres" },
  { txt: "3. Marca los alérgenos." },
];

export const Que15: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tQ(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.dentro - 0.15, x: 330, y: 1180, z: 1.5, d: 0.5 },
    { t: T.archivo - 0.05, x: 540, y: 2280, z: 1.0, d: 0.7 },
    { t: T.puede - 0.2, x: 540, y: 3360, z: 1.0, d: 0.75 },
  ];
  const linea = (at: number, d = 0.45) => r(t, at, at + d, OUT);
  const res: [number, number][] = [
    [1, linea(T.nombre - 0.05) * (1 - r(t, T.descripcion, T.descripcion + 0.3))],
    [2, linea(T.quehace - 0.05) * (1 - r(t, T.debajo, T.debajo + 0.3))],
    [3, linea(T.cuando - 0.05) * (1 - r(t, T.debajo, T.debajo + 0.3))],
    [6, linea(T.instrucciones)],
    [7, linea(T.paso)],
    [8, linea(T.paso2 + 0.1)],
  ];
  const giran = t * (1 + 3 * r(t, T.ejecuta - 0.1, T.ejecuta + 0.3));
  const filas = [
    { y: 3080, at: T.puede - 0.1, nombre: "SKILL.md", icono: <DocSkill s={120} t={t} cara={false} /> },
    { y: 3260, at: T.plantillas - 0.08, nombre: "plantillas/", icono: <Recurso s={120} tipo="esquema" /> },
    { y: 3440, at: T.ejemplos - 0.08, nombre: "ejemplos/", icono: <Recurso s={120} tipo="texto" /> },
    { y: 3640, at: T.programas - 0.08, nombre: "scripts/", icono: <Programa s={130} /> },
  ];
  return (
    <Escena t={t} tomas={tomas}>
      {/* ── una skill = una carpeta que le enseña a Claude un oficio ── */}
      <Titular palabras={[{ w: "UNA", at: T.ini + 0.02 }, { w: "SKILL", at: T.skill, acento: true }]} x={540} y={720} t={t} size={100} out={T.dentro + 0.1} sale="arriba" />
      <Titular palabras={[{ w: "=", at: T.carpeta - 0.25 }, { w: "UNA", at: T.carpeta - 0.15 }, { w: "CARPETA", at: T.carpeta }]} x={540} y={840} t={t} size={64} out={T.dentro + 0.1} sale="arriba" />
      <E x={330} y={1180} t={t} at={T.carpeta - 0.1} out={T.archivo + 0.3} entra="abajo" dist={500} dur={0.5}>
        <Carpeta s={380} etiqueta="SKILL" abre={r(t, T.dentro, T.dentro + 0.4, OUT)}>
          <div style={{ position: "absolute", left: 190, top: 140 - 120 * r(t, T.dentro + 0.1, T.dentro + 0.5, BACK), transform: "translate(-50%, -50%) rotate(-6deg)", opacity: t > T.dentro ? 1 : 0 }}>
            <DocSkill s={170} t={t} />
          </div>
        </Carpeta>
      </E>
      <Trazo d="M480 1110 C600 980 700 1000 760 1080" p={r(t, T.ensena - 0.05, T.ensena + 0.5, IO) * (1 - r(t, T.dentro - 0.2, T.dentro))} w={1080} h={1920} ancho={9} color="#4A5263" style={{ left: 0, top: 0 }} />
      <E x={820} y={1180} t={t} at={T.claude - 0.1} out={T.dentro} entra="izq" sale="fade" dist={300}>
        <div style={{ transform: `scale(${respira(t, 1)})` }}>
          <LogoImg ep={ep} id="claude" s={200} ficha />
        </div>
      </E>
      {[[-120, -120, 70], [110, -140, 50], [130, 90, 60]].map(([dx, dy, s], i) => (
        <E key={i} x={820 + dx} y={1180 + dy} t={t} at={T.nuevo - 0.1 + i * 0.08} out={T.dentro} entra="zoom" sale="zoom" dist={0} dur={0.35} rot={(t - T.nuevo) * 60 * (i % 2 ? 1 : -1)}>
          <Chispa s={s} />
        </E>
      ))}
      <E x={800} y={1430} t={t} at={T.oficio - 0.05} out={T.dentro} entra="arriba" sale="fade" dist={120}>
        <Sello14 texto="OFICIO NUEVO" size={44} rot={-4} relleno />
      </E>

      {/* ── el SKILL.md por dentro ── */}
      <E x={540} y={2270} t={t} at={T.archivo - 0.1} out={T.puede + 0.1} entra="arriba" sale="arriba" dist={400} dur={0.6}>
        <Hoja w={880} titulo="SKILL.md" lineas={SKILLMD} resalta={res} size={31} />
      </E>
      <E x={230} y={1945} t={t} at={T.arriba - 0.05} out={T.debajo} entra="abajo" sale="arriba" dist={120} dur={0.4}>
        <Sello14 texto="ARRIBA" size={40} rot={-6} relleno />
      </E>
      <E x={800} y={2150} t={t} at={T.nombre} out={T.puede + 0.05} entra="izq" sale="fade" dist={200} rot={3}>
        <Chip texto="NOMBRE" s={34} relleno />
      </E>
      <E x={790} y={2328} t={t} at={T.descripcion} out={T.puede + 0.05} entra="izq" sale="fade" dist={200} rot={-3}>
        <Chip texto="DESCRIPCIÓN" s={34} relleno />
      </E>
      <E x={540} y={2610} t={t} at={T.debajo - 0.05} out={T.puede + 0.1} entra="abajo" sale="arriba" dist={140} dur={0.4}>
        <Sello14 texto="DEBAJO: INSTRUCCIONES" size={40} rot={-2} relleno />
      </E>

      {/* ── lo que puede llevar la carpeta ── */}
      <E x={190} y={2930} t={t} at={T.puede - 0.25} entra="izq" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Carpeta s={150} />
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.texto }}>carta-del-dia/</div>
        </div>
      </E>
      <Trazo d={`M130 2990 V${filas[3].y}`} p={r(t, T.puede - 0.1, T.programas, OUT)} w={1080} h={1920} ancho={8} color="#3A4253" style={{ left: 0, top: 0 }} />
      {filas.map((f, i) => (
        <React.Fragment key={f.nombre}>
          <Trazo d={`M130 ${f.y} H260`} p={r(t, f.at, f.at + 0.3, OUT)} w={1080} h={1920} ancho={8} color="#3A4253" style={{ left: 0, top: 0 }} />
          <E x={340} y={f.y} t={t} at={f.at} entra={i % 2 ? "izq" : "arriba"} dist={240}>
            <div style={{ transform: `rotate(${[-3, 4, -4, 3][i]}deg) translateY(${Math.sin(t * 2 + i) * 5}px)` }}>{f.icono}</div>
          </E>
          <E x={430} y={f.y} t={t} at={f.at + 0.08} entra="izq" dist={160}>
            <div style={{ transform: "translateX(50%)", fontFamily: MONO, fontWeight: 800, fontSize: 44, color: i === 3 ? C.acento : C.texto }}>{f.nombre}</div>
          </E>
        </React.Fragment>
      ))}
      <E x={760} y={3560} t={t} at={T.programas} entra="izq" dist={200} rot={-3}>
        <Chip texto="PROGRAMAS" s={36} relleno />
      </E>
      <E x={930} y={3730} t={t} at={T.ejecuta - 0.15} entra="zoom" dist={0} dur={0.4}>
        <Engranajes s={170} t={giran} />
      </E>
      <E x={560} y={3780} t={t} at={T.ejecuta - 0.1} entra="arriba" dist={100}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <LogoImg ep={ep} id="claude" s={64} />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.texto }}>LOS EJECUTA</div>
        </div>
      </E>
    </Escena>
  );
};

export const eventosQue15 = (L: Linea): Evento[] => {
  const T = tQ(L);
  return [
    lib(CL + "Click 01.wav", T.skill, 0.32, "UNA SKILL"),
    lib(VA + "Golpe 17.wav", T.carpeta + 0.35, 0.36, "cae la carpeta"),
    lib(UIx + "Hover 06.wav", T.ensena + 0.2, 0.3, "trazo hacia Claude"),
    lib(DE + "Destello 03.wav", T.nuevo, 0.3, "chispas: oficio nuevo"),
    lib(ZO + "Woosh largo 06.wav", T.dentro + 0.1, 0.28, "zoom dentro de la carpeta"),
    lib(UIx + "Ventana 17.wav", T.archivo + 0.15, 0.3, "sale el SKILL.md"),
    lib(CL + "Tick 04.wav", T.arriba, 0.3, "ARRIBA"),
    lib(CL + "Tick 05.wav", T.nombre, 0.3, "NOMBRE"),
    lib(CL + "Tick 06.wav", T.descripcion, 0.3, "DESCRIPCIÓN"),
    lib(VA + "Golpe 12.wav", T.debajo + 0.2, 0.34, "DEBAJO: INSTRUCCIONES"),
    lib(ZO + "Woosh largo 09.wav", T.puede + 0.15, 0.26, "cámara baja a la carpeta abierta"),
    lib(UIx + "Ventana 32.wav", T.plantillas, 0.28, "plantillas"),
    lib(UIx + "Ventana 33.wav", T.ejemplos, 0.28, "ejemplos"),
    lib(UIx + "Ventana 34.wav", T.programas, 0.3, "programas"),
    lib(VA + "Sci-fi 08.wav", T.ejecuta, 0.24, "los engranajes giran: ejecuta"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 3 · EJEMPLO REAL: los guiones de esta serie salen de una skill mía
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const EJ = "ejemplo";
const tE = (L: Linea) => ({
  ini: L.ini(EJ), ejemplo: L.en(EJ, "ejemplo"), guiones: L.en(EJ, "guiones"), serie: L.en(EJ, "serie"), salen: L.en(EJ, "salen"), skill: L.en(EJ, "skill"), mia: L.en(EJ, "mía."),
  digo: L.en(EJ, "digo"), hazme: L.en(EJ, "hazme"), n15: L.en(EJ, "15»"), fin15: L.finDe(EJ, "15»"), sabe: L.en(EJ, "sabe"), estilo: L.en(EJ, "estilo,"), reglas: L.en(EJ, "reglas"),
  termina: L.en(EJ, "termina"), video: L.en(EJ, "vídeo."), sin: L.en(EJ, "Sin"), repetirselo: L.en(EJ, "repetírselo"), nunca: L.en(EJ, "nunca."), fin: L.fin(EJ),
});

const Reel: React.FC<{ n: number; activo?: boolean }> = ({ n, activo }) => (
  <div style={{ width: 170, height: 300, borderRadius: 26, background: "#141821", border: `6px solid ${activo ? C.acento : INK}`, boxShadow: "8px 12px 0 rgba(0,0,0,0.45)", padding: 14, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10 }}>
    <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 30, color: activo ? C.acento : C.texto }}>EP.{n}</div>
    <div style={{ flex: 1, borderRadius: 14, background: activo ? "rgba(217,119,87,0.25)" : "#1F2430", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={54} height={54} viewBox="0 0 20 20"><path d="M6 4 L16 10 L6 16 Z" fill={activo ? C.acento : "#4A5263"} /></svg>
    </div>
    {[80, 60].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 10, borderRadius: 5, background: "#2A3140" }} />)}
  </div>
);

export const Ejemplo15: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tE(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.digo - 0.2, x: 540, y: 2180, z: 1.0, d: 0.7 },
  ];
  const texto = "hazme el episodio 15";
  const n = Math.round(Math.max(0, Math.min(1, (t - T.hazme) / Math.max(0.3, T.fin15 - T.hazme))) * texto.length);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.ejemplo - 0.05} out={T.digo + 0.1} entra="abajo" sale="arriba" dist={200} dur={0.4}>
        <Sello14 texto="EJEMPLO REAL" size={58} rot={-4} relleno />
      </E>
      {/* los guiones de esta serie */}
      {[13, 14, 15].map((k, i) => (
        <E key={k} x={540 + (i - 1) * 230} y={960 + Math.abs(i - 1) * 30} t={t} at={T.guiones - 0.1 + i * 0.1} out={T.digo + 0.15} entra="arriba" sale="arriba" dist={260} rot={(i - 1) * 9}>
          <div style={{ transform: `translateY(${Math.sin(t * 2.4 + i) * 6}px)` }}>
            <Reel n={k} activo={k === 15} />
          </div>
        </E>
      ))}
      {[0, 1, 2].map((i) => (
        <Trazo key={i} d={`M540 1240 C540 1180 ${540 + (i - 1) * 230} 1170 ${540 + (i - 1) * 230} 1130`} p={r(t, T.salen + 0.1 + i * 0.08, T.salen + 0.5 + i * 0.08, IO) * (1 - r(t, T.digo, T.digo + 0.2))} w={1080} h={1920} ancho={7} color="#4A5263" style={{ left: 0, top: 0 }} />
      ))}
      <E x={540} y={1390} t={t} at={T.salen - 0.1} out={T.digo + 0.15} entra="abajo" sale="arriba" dist={300}>
        <div style={{ position: "relative", transform: `rotate(-3deg) scale(${respira(t)})` }}>
          <DocSkill s={280} t={t} titulo="master-reels" />
          <div style={{ position: "absolute", right: -70, top: -40, transform: `scale(${r(t, T.mia - 0.1, T.mia + 0.25, BACK)}) rotate(8deg)` }}>
            <LogoImg ep={ep} id="aigencyx" s={120} ficha />
          </div>
        </div>
      </E>
      <E x={210} y={1420} t={t} at={T.mia - 0.05} out={T.digo + 0.1} entra="izq" sale="izq" dist={200} rot={-6}>
        <Chip texto="MÍA" s={44} relleno />
      </E>

      {/* le digo «hazme el episodio 15» */}
      <E x={540} y={1880} t={t} at={T.digo - 0.1} entra="izq" dist={400}>
        <Mensaje w={920} texto={texto.slice(0, n)} caret={t < T.sabe} logo={<LogoImg ep={ep} id="claude_code" s={80} />} />
      </E>
      {[
        { y: 2090, at: T.estilo - 0.1, txt: "EL ESTILO" },
        { y: 2210, at: T.reglas - 0.1, txt: "LAS REGLAS" },
        { y: 2330, at: T.termina - 0.1, txt: "CÓMO TERMINA" },
      ].map((c, i) => (
        <E key={c.txt} x={540} y={c.y} t={t} at={c.at} entra={i % 2 ? "der" : "izq"} dist={360}>
          <div style={{ transform: `rotate(${[-2, 2, -1][i]}deg)` }}>
            <Chip texto={c.txt} s={42} icono={<Pegatina s={54} tipo="check" p={r(t, c.at + 0.15, c.at + 0.5)} />} />
          </div>
        </E>
      ))}
      <E x={540} y={2520} t={t} at={T.sin - 0.05} entra="abajo" dist={200} dur={0.4}>
        <Sello14 texto="SIN REPETÍRSELO NUNCA" size={44} rot={-3} relleno />
      </E>
    </Escena>
  );
};

export const eventosEjemplo15 = (L: Linea): Evento[] => {
  const T = tE(L);
  return [
    lib(VA + "Golpe 15.wav", T.ejemplo + 0.2, 0.36, "sello EJEMPLO REAL"),
    lib(UIx + "Ventana 22.wav", T.guiones, 0.28, "los reels de la serie"),
    lib(UIx + "Ventana 26.wav", T.salen, 0.28, "la skill de los guiones"),
    lib(DE + "Destello 07.wav", T.mia, 0.3, "logo AIgencyx: mía"),
    lib(W1 + "Woosh rapido 29.wav", T.digo, 0.24, "cámara baja al mensaje"),
    lib(CL + "Efecto type de letras.wav", T.hazme, 0.3, "se escribe «hazme el episodio 15»", T.fin15 - T.hazme),
    lib(DE + "Notificacion digital 04.wav", T.estilo + 0.1, 0.3, "check: el estilo"),
    lib(DE + "Notificacion digital 09.wav", T.reglas + 0.1, 0.3, "check: las reglas"),
    lib(VA + "Correct Answer sound effect.mp3", T.termina + 0.1, 0.22, "check: cómo termina"),
    lib(VA + "Golpe 12.wav", T.sin + 0.2, 0.36, "SIN REPETÍRSELO NUNCA"),
  ];
};
