/**
 * EP.16 v3 · Skills 2/3 · Cómo se crean (una sola parte, estilo de los EP.1–13 a 50 fps con motion blur).
 * gancho (el mismo mensaje cada semana → se convierte en un SKILL.md) · intro (rejilla común) · hoy (cuatro pasos y la
 * receta en la nevera) · paso1 (árbol de carpetas) · paso2 (cabecera y descripción; buena frente a mala; la primera
 * línea) · paso3 (instrucciones; para qué sirve; ejemplo frente a reglas; plantilla) · paso4 (pruébala en el panel;
 * barra y nombre; solo cuando la llames) · atajo (pedírsela a Claude, skill-creator, las del autor) · seguridad (tres
 * puntos) · resumen · cta.
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { Escena } from "../../componentes/Escena";
import { Flecha } from "../../componentes/Flecha";
import { Logo } from "../../componentes/Logo";
import { Etiqueta, Sello } from "../../componentes/Sello";
import { Check, Pieza } from "../../componentes/ep08/Dibujos";
import { Chip, Insignia, Rotulo } from "../../componentes/ep12/Piezas12";
import { C, EASE, EASE_OUT, MONO, TITULO, UI, clamp01, ramp, sp, vis } from "../../nucleo";
import type { Evento, Linea as Lin, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { CL, DE, GL, UIx, VA, W1, ZO } from "../ep15/comun15";
import { Burbuja, Caret, Entrada, Fila, IcoArchivo, IcoCalendario, IcoCarpeta, IcoDoc, IcoEstrella, IcoLlave, IcoLupa, IcoPersona, K, Linea, Nevera, Numero, OSC, R, V, VS, Ventana, escribe } from "./comun16v";

const golpe = (t: number, a: number, b: number) => Math.sin(clamp01((t - a) / Math.max(0.01, b - a)) * Math.PI);
const ROJO = "#E5484D";

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// GANCHO · el mismo mensaje cada semana → un SKILL.md
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const G = "gancho";
const tG = (L: Lin) => ({
  hay: L.ini(G), explicas: L.en(G, "explicas"), claude: L.en(G, "Claude"), cada: L.en(G, "cada"), semana: L.en(G, "semana."), lo: L.en(G, "Lo mismo"),
  mismas: L.en(G, "mismas"), palabras: L.en(G, "palabras."), hoy: L.en(G, "Hoy"), escribes: L.en(G, "escribes"), vez: L.en(G, "vez"), no: L.en(G, "no vuelves"),
  nunca: L.en(G, "nunca."), fin: L.fin(G),
});
const MENSAJE = "Fichas: título, tres ventajas, tono cercano y sin inventar datos.";

export const Gancho16v: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tG(L);
  const envios = [T.explicas - 0.1, T.semana, T.lo, T.mismas - 0.2, T.palabras - 0.1, T.palabras + 0.35];
  const semanas = ["LUNES", "OTRO LUNES", "Y OTRO", "OTRA VEZ", "OTRA VEZ", "OTRA VEZ"];
  const junta = ramp(t, T.hoy - 0.1, T.escribes + 0.2, EASE);
  const doc = sp(t, T.escribes + 0.05, { damping: 12, stiffness: 190 });
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1100, z: 1.08 },
    { t: T.mismas - 0.4, x: 540, y: 1080, z: 0.98, d: 1.2 },
    { t: T.hoy - 0.1, x: 540, y: 1120, z: 1.1, d: 0.6 },
    { t: T.nunca - 0.5, x: 540, y: 1080, z: 1.0, d: 0.8 },
  ];
  const BH = 108;
  return (
    <Escena t={t} tomas={tomas}>
      {/* panel de Claude Code donde el mismo mensaje se repite */}
      <Pieza x={540} y={1120} t={t} at={-0.05} out={T.hoy + 0.35}>
        <div style={{ transform: `scale(${1 - 0.25 * junta})`, opacity: 1 - junta }}>
          <Ventana w={900} h={820} titulo="mi-tienda" logo={ep.logos.vscode}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 56, display: "flex", background: "#252526" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 22px", background: VS.fondo, borderTop: `3px solid ${C.acento}` }}>
                <Img src={staticFile(ep.logos.claude_code)} style={{ width: 32 }} />
                <div style={{ fontSize: 24, color: "#E6E6E6", fontWeight: 600 }}>Claude Code</div>
              </div>
            </div>
            <div style={{ position: "absolute", left: 26, right: 26, top: 70, bottom: 150, overflow: "hidden" }}>
              {envios.map((at, i) => {
                if (t < at) return null;
                const s = sp(t, at, { damping: 15, stiffness: 210 });
                const despues = envios.filter((a2) => t > a2).length - 1 - i;
                const y = 520 - despues * BH - (1 - s) * -40;
                return (
                  <div key={i} style={{ position: "absolute", left: 0, right: 0, top: y, opacity: clamp01(s * 1.6) * (despues > 4 ? 0.3 : 1) }}>
                    <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 18, letterSpacing: 2, color: i === 0 ? C.gris : C.acento, marginBottom: 4 }}>{semanas[i]}</div>
                    <Burbuja size={25}>{MENSAJE}</Burbuja>
                  </div>
                );
              })}
            </div>
            <div style={{ position: "absolute", left: 26, right: 26, bottom: 22 }}>
              <Entrada t={t} texto={t > T.palabras + 0.4 ? escribe(MENSAJE, t, T.palabras + 0.4, T.hoy) : ""} foco={t > T.palabras + 0.3} size={25} />
            </div>
          </Ventana>
        </div>
      </Pieza>
      <Etiqueta texto="CADA SEMANA" x={540} y={650} t={t} at={T.cada} out={T.hoy} size={40} variante="acento" fuente="titulo" />
      <Etiqueta texto="LO MISMO, OTRA VEZ" x={540} y={1610} t={t} at={T.lo} out={T.hoy} size={36} variante="borde" fuente="titulo" />
      {/* los mensajes se juntan en un solo archivo */}
      {doc > 0.001 && (
        <div style={{ position: "absolute", left: 540, top: 1080, width: 0, height: 0 }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${doc}) rotate(${-4 * (1 - doc)}deg)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
            <div style={{ width: 460, padding: "34px 36px", borderRadius: 26, background: "#F6EEDC", boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 ${60 * golpe(t, T.vez, T.vez + 0.6)}px ${C.acento}`, display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <IcoArchivo s={54} color={C.acento} />
                <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 44, color: "#2A2622" }}>SKILL.md</div>
              </div>
              {[0.9, 0.75, 0.85, 0.6].map((w, k) => (
                <div key={k} style={{ height: 14, width: `${w * 100 * ramp(t, T.escribes + 0.2 + k * 0.12, T.escribes + 0.5 + k * 0.12)}%`, borderRadius: 7, background: k === 0 ? C.acento : "#CFC6B6" }} />
              ))}
            </div>
          </div>
        </div>
      )}
      <Sello texto="UNA VEZ" x={540} y={1440} t={t} at={T.vez} size={60} rot={-5} />
      <Etiqueta texto="Y NUNCA MÁS" x={540} y={1580} t={t} at={T.nunca - 0.1} size={40} variante="texto" fuente="titulo" />
      {/* los mensajes que llegan y rebotan contra el archivo */}
      {t > T.no && t < T.fin + 0.4 &&
        [0, 1].map((k) => {
          const a = T.no + k * 0.45;
          const u = clamp01((t - a) / 0.5);
          if (u <= 0) return null;
          return (
            <div key={k} style={{ position: "absolute", left: 1100 - 330 * EASE_OUT(Math.min(1, u * 1.4)) + 260 * Math.max(0, u - 0.7), top: 860 + k * 60, opacity: 1 - clamp01((u - 0.6) / 0.4), transform: `rotate(${20 * Math.max(0, u - 0.7)}deg)` }}>
              <div style={{ padding: "10px 18px", borderRadius: 12, background: "#2D2D30", border: "2px solid #3C3C3C", fontFamily: UI, fontSize: 22, color: "#E6E6E6", textDecoration: "line-through", textDecorationColor: C.acento }}>Fichas: título, tres…</div>
            </div>
          );
        })}
    </Escena>
  );
};

export const eventosGancho16v = (L: Lin): Evento[] => {
  const T = tG(L);
  return [
    lib(UIx + "Ventana 03.wav", 0.05, 0.28, "se abre el panel"),
    lib(CL + "Pop up SFX.wav", T.explicas - 0.1, 0.24, "mensaje 1"),
    lib(CL + "Tick 03.wav", T.semana, 0.24, "mensaje 2"),
    lib(CL + "Tick 07.wav", T.lo, 0.24, "mensaje 3"),
    lib(CL + "Tick 02.wav", T.mismas - 0.2, 0.22, "mensaje 4"),
    lib(CL + "Tick 08.wav", T.palabras - 0.1, 0.22, "mensaje 5"),
    lib(CL + "Efecto type de letras.wav", T.palabras + 0.4, 0.16, "lo escribe otra vez", 0.6),
    lib(ZO + "Woosh largo 06.wav", T.hoy, 0.28, "se junta todo"),
    lib(DE + "Destello 06.wav", T.escribes + 0.05, 0.3, "aparece el SKILL.md"),
    lib(VA + "Golpe 07.wav", T.vez, 0.34, "UNA VEZ"),
    lib(VA + "Error y pregunta 07.wav", T.no + 0.3, 0.22, "rebota"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// HOY · cuatro pasos y la receta en la nevera
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const H = "hoy";
const tH = (L: Lin) => ({ hoy: L.ini(H), primera: L.en(H, "primera"), skill: L.en(H, "skill"), cuatro: L.en(H, "cuatro"), pasos: L.en(H, "pasos."), vamos: L.en(H, "Vamos"), receta: L.en(H, "receta"), pegada: L.en(H, "pegada"), nevera: L.en(H, "nevera."), fin: L.fin(H) });
export const PASOS = ["CARPETA", "DESCRIPCIÓN", "INSTRUCCIONES", "PRUEBA"];

export const Hoy16v: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tH(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1060, z: 1.0 }, { t: T.vamos - 0.2, x: 540, y: 2150, z: 1.0, d: 0.8 }];
  const pega = sp(t, T.pegada, { damping: 9, stiffness: 240 });
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="TU PRIMERA SKILL" x={540} y={760} t={t} at={T.hoy + 0.1} size={84} out={T.vamos + 0.3} />
      {PASOS.map((p, i) => (
        <Pieza key={p} x={i % 2 ? 770 : 310} y={1010 + Math.floor(i / 2) * 170} t={t} at={T.cuatro + i * 0.14} out={T.vamos + 0.3}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, width: 420, padding: "22px 24px", boxSizing: "border-box", borderRadius: 24, background: C.panel, border: `3px solid ${C.acento}`, boxShadow: "0 20px 50px rgba(0,0,0,0.45)" }}>
            <Numero n={i + 1} s={66} />
            <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 34, color: C.texto, whiteSpace: "nowrap" }}>{p}</div>
          </div>
        </Pieza>
      ))}
      <Etiqueta texto="EN CUATRO PASOS" x={540} y={1400} t={t} at={T.pasos} out={T.vamos + 0.3} size={36} variante="gris" fuente="titulo" />
      {/* la receta pegada en la nevera */}
      <Pieza x={540} y={2200} t={t} at={T.vamos - 0.1}>
        <div style={{ position: "relative" }}>
          <Nevera w={400} />
          {pega > 0.001 && (
            <div style={{ position: "absolute", left: 90, top: 150, transform: `translateY(${(1 - Math.min(1, pega)) * -500}px) rotate(${-6 + 10 * (1 - Math.min(1, pega))}deg)` }}>
              <div style={{ width: 230, padding: "22px 20px", background: "#FFE08A", boxShadow: "0 14px 30px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 30, color: "#3A3020" }}>RECETA</div>
                {[1, 0.8, 0.9, 0.6].map((w, k) => (
                  <div key={k} style={{ height: 8, width: `${w * 100}%`, borderRadius: 4, background: "#B8952F" }} />
                ))}
              </div>
              <div style={{ position: "absolute", left: 100, top: -16, width: 34, height: 34, borderRadius: "50%", background: C.acento, boxShadow: "0 4px 10px rgba(0,0,0,0.4)" }} />
            </div>
          )}
        </div>
      </Pieza>
      <Etiqueta texto="SIEMPRE A MANO" x={540} y={2640} t={t} at={T.nevera - 0.1} size={38} variante="acento" fuente="titulo" />
    </Escena>
  );
};

export const eventosHoy16v = (L: Lin): Evento[] => {
  const T = tH(L);
  return [
    lib(DE + "Destello 03.wav", T.primera, 0.26, "tu primera skill"),
    lib(CL + "Click suave 03.wav", T.cuatro, 0.26, "paso 1"),
    lib(CL + "Tick 04.wav", T.cuatro + 0.28, 0.24, "paso 3"),
    lib(W1 + "Woosh rapido 16.wav", T.vamos - 0.2, 0.26, "baja a la nevera"),
    lib(VA + "Golpe 09.wav", T.pegada + 0.1, 0.32, "se pega la receta"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 1 · la carpeta
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P1 = "paso1";
const t1 = (L: Lin) => ({
  paso: L.ini(P1), carpeta: L.en(P1, "carpeta."), proyecto: L.en(P1, "proyecto,"), claude: L.en(P1, ".claude,"), crea: L.en(P1, "crea"), skills: L.en(P1, "skills."),
  dentro: L.en(P1, "dentro,"), tarea: L.en(P1, "tarea:"), fichas: L.en(P1, "fichas-producto,"), archivo: L.en(P1, "archivo:"), skillmd: L.en(P1, "SKILL.md."),
  asi: L.en(P1, "Así"), ese: L.en(P1, "ese"), para: L.en(P1, "Para"), todos: L.en(P1, "todos"), claude2: L.en(P1, ".claude", 1), usuario: L.en(P1, "usuario."), fin: L.fin(P1),
});

export const Paso1_16v: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t1(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.skillmd - 0.3, x: 540, y: 1140, z: 1.06, d: 0.8 }, { t: T.para - 0.25, x: 1700, y: 1080, z: 1.0, d: 0.9 }];
  const act = (a: number, b: number) => (t > a && t < b ? ramp(t, a, a + 0.25) : t >= b ? 0 : 0);
  return (
    <Escena t={t} tomas={tomas}>
      <Sello texto="PASO 1" x={540} y={700} t={t} at={T.paso} size={52} rot={-4} />
      <Etiqueta texto="LA CARPETA" x={540} y={800} t={t} at={T.carpeta} size={40} variante="texto" fuente="titulo" />
      <Pieza x={540} y={1180} t={t} at={T.paso + 0.6}>
        <Ventana w={900} h={600} titulo="mi-tienda" logo={ep.logos.vscode}>
          <div style={{ padding: "18px 0", display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: VS.gris, padding: "0 30px 10px" }}>EXPLORER</div>
            <Fila t={t} at={T.proyecto - 0.1} nivel={0} texto="mi-tienda" tipo="carpeta" activa={act(T.proyecto, T.claude)} />
            <Fila t={t} at={T.claude - 0.1} nivel={1} texto=".claude" tipo="carpeta" activa={act(T.claude, T.skills)} />
            <Fila t={t} at={T.skills - 0.1} nivel={2} texto="skills" tipo="carpeta" activa={act(T.skills, T.tarea)} />
            <Fila t={t} at={T.tarea} nivel={3} texto={escribe("fichas-producto", t, T.tarea, T.fichas + 0.4) || " "} tipo="carpeta" activa={act(T.tarea, T.skillmd)} />
            <Fila t={t} at={T.skillmd - 0.1} nivel={4} texto="SKILL.md" tipo="archivo" activa={t > T.skillmd - 0.1 ? 1 : 0} />
          </div>
        </Ventana>
      </Pieza>
      <Etiqueta texto="EL NOMBRE DE TU TAREA" x={540} y={1530} t={t} at={T.tarea} out={T.skillmd - 0.2} size={34} variante="gris" fuente="titulo" />
      <Sello texto="SKILL.md" x={760} y={1540} t={t} at={T.skillmd + 0.05} size={46} rot={4} />
      <Etiqueta texto="SOLO EN ESTE PROYECTO" x={420} y={1630} t={t} at={T.asi} size={32} variante="borde" fuente="titulo" />
      {/* la personal: en tu usuario */}
      <Pieza x={1620} y={1180} t={t} at={T.para - 0.1}>
        <Ventana w={900} h={520} titulo="tu usuario" logo={ep.logos.vscode} resalte={ramp(t, T.usuario - 0.2, T.usuario + 0.2)}>
          <div style={{ padding: "18px 0", display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: VS.gris, padding: "0 30px 10px" }}>TU USUARIO</div>
            <Fila t={t} at={T.para} nivel={0} texto="~" tipo="carpeta" />
            <Fila t={t} at={T.claude2 - 0.1} nivel={1} texto=".claude" tipo="carpeta" activa={act(T.claude2 - 0.1, T.fin + 2)} />
            <Fila t={t} at={T.claude2 + 0.2} nivel={2} texto="skills" tipo="carpeta" />
            <Fila t={t} at={T.claude2 + 0.4} nivel={3} texto="fichas-producto" tipo="carpeta" />
          </div>
        </Ventana>
      </Pieza>
      {["web", "tienda", "citas"].map((n, i) => (
        <Pieza key={n} x={1360 + i * 260} y={1580} t={t} at={T.todos + i * 0.1}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderRadius: 16, background: C.panel, border: `3px solid ${t > T.usuario ? C.acento : C.borde}` }}>
            <IcoCarpeta s={34} />
            <div style={{ fontFamily: MONO, fontSize: 26, color: C.texto }}>{n}</div>
          </div>
        </Pieza>
      ))}
      <Etiqueta texto="EN TODOS TUS PROYECTOS" x={1620} y={1700} t={t} at={T.usuario - 0.1} size={34} variante="acento" fuente="titulo" />
    </Escena>
  );
};

export const eventosPaso1_16v = (L: Lin): Evento[] => {
  const T = t1(L);
  return [
    lib(VA + "Golpe 05.wav", T.paso + 0.05, 0.32, "PASO 1"),
    lib(UIx + "Ventana 05.wav", T.paso + 0.6, 0.24, "explorador"),
    lib(CL + "Click suave 02.wav", T.proyecto, 0.22, "mi-tienda"),
    lib(CL + "Tick 04.wav", T.claude, 0.24, ".claude"),
    lib(CL + "Tick 08.wav", T.skills, 0.24, "skills"),
    lib(CL + "Efecto type de letras.wav", T.tarea, 0.16, "fichas-producto", 1.0),
    lib(VA + "Golpe 13.wav", T.skillmd + 0.05, 0.32, "SKILL.md"),
    lib(UIx + "Hover 03.wav", T.asi, 0.24, "solo en este proyecto"),
    lib(W1 + "Woosh rapido 22.wav", T.para - 0.25, 0.26, "a tu usuario"),
    lib(DE + "Notificacion digital 02.wav", T.usuario, 0.26, "en todos tus proyectos"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 2 · la descripción
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P2 = "paso2";
const t2 = (L: Lin) => ({
  paso: L.ini(P2), descripcion: L.en(P2, "descripción."), arriba: L.en(P2, "Arriba,"), guiones: L.en(P2, "guiones,"), cabecera: L.en(P2, "cabecera,"), frase: L.en(P2, "frase"),
  descripcion2: L.en(P2, "descripción.", 1), claude: L.en(P2, "Claude la lee"), siempre: L.en(P2, "siempre"), skill: L.en(P2, "skill."), ayuda: L.en(P2, "Ayuda"), nada: L.en(P2, "nada."),
  escribe: L.en(P2, "Escribe"), usala: L.en(P2, "Úsala"), si: L.en(P2, "nuevo sí", 0) + 0.56, que: L.en(P2, "Qué hace"), cuando: L.en(P2, "cuándo."), ojo: L.en(P2, "Ojo:"),
  rayas: L.en(P2, "rayas"), primera: L.en(P2, "primera"), sino: L.en(P2, "Si no Claude"), lee: L.en(P2, "no lee"), cabecera2: L.en(P2, "cabecera.", 1), fin: L.fin(P2),
});
const DESC_BUENA = "Escribe fichas de producto.";
const DESC_CUANDO = "Úsala cuando pegue los datos de un producto nuevo.";

export const Paso2_16v: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t2(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.claude - 0.3, x: 540, y: 1120, z: 1.06, d: 0.7 },
    { t: T.ayuda - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 },
    { t: T.ojo - 0.25, x: 540, y: 3400, z: 1.0, d: 0.8 },
  ];
  const lupa = ramp(t, T.claude + 0.2, T.skill + 0.3, EASE);
  const desc = escribe(DESC_BUENA, t, T.descripcion2 - 0.1, T.descripcion2 + 0.5);
  // la línea vacía que empuja la cabecera
  const empuja = ramp(t, T.sino - 0.1, T.sino + 0.3, EASE_OUT);
  const apaga = ramp(t, T.lee - 0.1, T.lee + 0.3);
  return (
    <Escena t={t} tomas={tomas}>
      <Sello texto="PASO 2" x={540} y={700} t={t} at={T.paso} size={52} rot={-4} />
      <Etiqueta texto="LA DESCRIPCIÓN" x={540} y={800} t={t} at={T.descripcion} size={40} variante="texto" fuente="titulo" />
      <Pieza x={540} y={1150} t={t} at={T.arriba - 0.1} out={T.ayuda - 0.05}>
        <Ventana w={980} h={420} titulo="SKILL.md" logo={ep.logos.vscode}>
          <div style={{ padding: "24px 0" }}>
            <Linea n={1} c={<R />} op={ramp(t, T.guiones - 0.2, T.guiones + 0.1)} resalte={golpe(t, T.guiones - 0.1, T.cabecera)} />
            <Linea n={2} c={<><K>name</K>: <V>fichas-producto</V></>} op={ramp(t, T.cabecera - 0.1, T.cabecera + 0.2)} />
            <Linea n={3} c={<><K>description</K>: <V>{desc}{t > T.descripcion2 - 0.1 && t < T.descripcion2 + 0.6 && <span style={{ color: C.acento }}>|</span>}</V></>} op={ramp(t, T.frase - 0.1, T.frase + 0.2)} resalte={ramp(t, T.descripcion2 - 0.1, T.descripcion2 + 0.2)} />
            <Linea n={4} c={<V>{escribe(DESC_CUANDO, t, T.descripcion2 + 0.4, T.claude + 0.2)}</V>} op={ramp(t, T.descripcion2 + 0.3, T.descripcion2 + 0.5)} resalte={ramp(t, T.descripcion2 + 0.3, T.descripcion2 + 0.6)} size={24} />
            <Linea n={5} c={<R />} op={ramp(t, T.guiones - 0.1, T.guiones + 0.2)} resalte={golpe(t, T.guiones, T.cabecera + 0.1)} />
          </div>
        </Ventana>
      </Pieza>
      <Etiqueta texto="LA CABECERA" x={250} y={1420} t={t} at={T.cabecera} out={T.ayuda - 0.2} size={30} variante="borde" fuente="titulo" />
      {/* Claude la lee siempre */}
      <Logo src={ep.logos.claude} x={890} y={1450} w={120} t={t} at={T.claude} out={T.ayuda - 0.2} pulsos={[T.siempre]} />
      {t > T.claude + 0.1 && t < T.ayuda && (
        <div style={{ position: "absolute", left: 220 + 640 * lupa, top: 1135 + 12 * Math.sin(t * 9), opacity: ramp(t, T.claude, T.claude + 0.2) * (1 - ramp(t, T.ayuda - 0.4, T.ayuda - 0.2)) }}>
          <IcoLupa s={90} color={C.acento} />
        </div>
      )}
      <Etiqueta texto="LA LEE SIEMPRE" x={620} y={1540} t={t} at={T.siempre} out={T.ayuda - 0.2} size={32} variante="acento" fuente="titulo" />
      {/* mala frente a buena */}
      <Pieza x={540} y={2000} t={t} at={T.ayuda - 0.1} out={T.ojo - 0.05}>
        <div style={{ position: "relative", width: 960, padding: "26px 30px", boxSizing: "border-box", borderRadius: 24, background: C.panel, border: `3px solid ${C.borde}`, opacity: 1 - 0.5 * ramp(t, T.nada, T.nada + 0.3), fontFamily: MONO, fontSize: 34, color: VS.texto }}>
          <K>description</K>: <V>Ayuda con textos</V>
          <div style={{ position: "absolute", right: -20, top: -24 }}><Insignia s={74} tipo="cruz" color={ROJO} /></div>
        </div>
      </Pieza>
      <Etiqueta texto="NO LE DICE NADA" x={540} y={2120} t={t} at={T.nada - 0.05} out={T.ojo - 0.05} size={30} variante="gris" fuente="titulo" />
      <Pieza x={540} y={2330} t={t} at={T.escribe - 0.1} out={T.ojo - 0.05}>
        <div style={{ position: "relative", width: 960, padding: "26px 30px", boxSizing: "border-box", borderRadius: 24, background: C.panel, border: `3px solid ${t > T.si ? C.acento : C.borde}`, boxShadow: t > T.si ? `0 0 ${40 + 10 * Math.sin(t * 5)}px rgba(217,119,87,0.4)` : "none", fontFamily: MONO, fontSize: 30, color: VS.texto, lineHeight: 1.5, whiteSpace: "normal" }}>
          <K>description</K>:{" "}
          <span style={{ color: VS.valor, borderBottom: `5px solid rgba(217,119,87,${ramp(t, T.que - 0.1, T.que + 0.2)})` }}>{DESC_BUENA}</span>{" "}
          <span style={{ color: VS.valor, borderBottom: `5px solid rgba(217,119,87,${ramp(t, T.cuando - 0.1, T.cuando + 0.2)})`, opacity: ramp(t, T.usala - 0.1, T.usala + 0.2) }}>{DESC_CUANDO}</span>
          {t > T.si && <div style={{ position: "absolute", right: -20, top: -24 }}><Check s={74} p={sp(t, T.si, { damping: 12 })} /></div>}
        </div>
      </Pieza>
      <Etiqueta texto="QUÉ HACE" x={330} y={2530} t={t} at={T.que} out={T.ojo - 0.05} size={34} variante="acento" fuente="titulo" />
      <Etiqueta texto="+  CUÁNDO" x={720} y={2530} t={t} at={T.cuando} out={T.ojo - 0.05} size={34} variante="acento" fuente="titulo" />
      {/* ojo: la primera línea */}
      <Sello texto="OJO" x={540} y={3030} t={t} at={T.ojo} size={56} rot={-4} />
      <Pieza x={540} y={3360} t={t} at={T.ojo + 0.2}>
        <Ventana w={900} h={400} titulo="SKILL.md" logo={ep.logos.vscode}>
          <div style={{ padding: "22px 0" }}>
            {empuja > 0.01 && <Linea n={1} c={<span style={{ color: VS.gris }}>(línea vacía)</span>} op={empuja} error={empuja} />}
            {[<R key="a" />, <><K>description</K>: <V>Escribe fichas…</V></>, <R key="b" />].map((c, i) => (
              <Linea key={i} n={i + 1 + (empuja > 0.5 ? 1 : 0)} c={c} resalte={i === 0 ? ramp(t, T.primera - 0.1, T.primera + 0.2) * (1 - empuja) : 0} apagada={apaga} />
            ))}
          </div>
        </Ventana>
      </Pieza>
      <Etiqueta texto="LÍNEA 1" x={250} y={3620} t={t} at={T.primera} out={T.sino} size={34} variante="acento" fuente="titulo" />
      <Pieza x={540} y={3640} t={t} at={T.lee - 0.05}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Insignia s={70} tipo="cruz" color={ROJO} />
          <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 40, color: C.texto, whiteSpace: "nowrap" }}>NO LEE LA CABECERA</div>
        </div>
      </Pieza>
    </Escena>
  );
};

export const eventosPaso2_16v = (L: Lin): Evento[] => {
  const T = t2(L);
  return [
    lib(VA + "Golpe 16.wav", T.paso + 0.05, 0.32, "PASO 2"),
    lib(UIx + "Ventana 08.wav", T.arriba, 0.24, "SKILL.md"),
    lib(CL + "Tecla.wav", T.guiones, 0.26, "las rayas"),
    lib(CL + "Efecto type de letras.wav", T.descripcion2 - 0.1, 0.16, "descripción", 1.4),
    lib(UIx + "Hover 06.wav", T.claude + 0.2, 0.24, "la lupa recorre la línea"),
    lib(W1 + "Woosh rapido 29.wav", T.ayuda - 0.3, 0.26, "baja a mala y buena"),
    lib(VA + "Error y pregunta 05.wav", T.nada, 0.26, "mala"),
    lib(DE + "Notificacion digital 04.wav", T.si, 0.28, "buena"),
    lib(CL + "Subrayado rotulador.wav", T.que, 0.24, "qué hace", 0.5),
    lib(CL + "Tick 09.wav", T.cuando, 0.24, "cuándo"),
    lib(ZO + "Woosh largo 01.wav", T.ojo - 0.25, 0.26, "baja al ojo"),
    lib(VA + "Golpe 11.wav", T.ojo + 0.05, 0.3, "OJO"),
    lib(UIx + "Switch 04.wav", T.sino, 0.28, "línea vacía"),
    lib(GL + "Glitch 02.wav", T.lee, 0.26, "no la lee"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 3 · las instrucciones
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P3 = "paso3";
const t3 = (L: Lin) => ({
  paso: L.ini(P3), instrucciones: L.en(P3, "instrucciones."), debajo: L.en(P3, "Debajo,"), como: L.en(P3, "como si"), nuevo: L.en(P3, "nuevo."), orden: L.en(P3, "orden,"),
  tono: L.en(P3, "tono,"), nunca: L.en(P3, "nunca"), inventar: L.en(P3, "inventar."), sirve: L.en(P3, "Sirve"), presupuesto: L.en(P3, "presupuesto,"), resena: L.en(P3, "reseña"),
  cita: L.en(P3, "cita."), un: L.en(P3, "Un buen"), vale: L.en(P3, "vale"), reglas: L.en(P3, "reglas."), tienes: L.en(P3, "Tienes"), metela: L.en(P3, "Métela"),
  nombrala: L.en(P3, "nómbrala"), o: L.en(P3, "o Claude"), existe: L.en(P3, "existe."), fin: L.fin(P3),
});

export const Paso3_16v: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t3(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.sirve - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 },
    { t: T.tienes - 0.3, x: 540, y: 3400, z: 1.0, d: 0.8 },
  ];
  const cuerpo = [
    { at: T.debajo, c: <span style={{ color: C.acento }}>## Cómo lo hago</span> },
    { at: T.orden, c: <>1. Orden: título, ventajas, uso</> },
    { at: T.tono, c: <>2. Tono: cercano, de tú</> },
    { at: T.nunca, c: <>3. Nunca falta: medidas y material</> },
    { at: T.inventar - 0.2, c: <>4. No inventes datos</> },
  ];
  const usos = [
    { at: T.presupuesto, txt: "Un presupuesto", ico: <IcoDoc s={44} color={C.acento} /> },
    { at: T.resena, txt: "Responder una reseña", ico: <IcoEstrella s={44} color={C.acento} /> },
    { at: T.cita, txt: "Recordar una cita", ico: <IcoCalendario s={44} color={C.acento} /> },
  ];
  const balanza = -12 * ramp(t, T.vale - 0.1, T.vale + 0.5, EASE_OUT) + 2 * Math.sin(t * 3) * ramp(t, T.vale, T.vale + 0.5);
  const enlaza = ramp(t, T.nombrala, T.nombrala + 0.6);
  const duda = ramp(t, T.o - 0.1, T.o + 0.3);
  return (
    <Escena t={t} tomas={tomas}>
      <Sello texto="PASO 3" x={540} y={700} t={t} at={T.paso} size={52} rot={-4} />
      <Etiqueta texto="LAS INSTRUCCIONES" x={540} y={800} t={t} at={T.instrucciones} size={40} variante="texto" fuente="titulo" />
      <Pieza x={540} y={1150} t={t} at={T.instrucciones + 0.2} out={T.sirve - 0.05}>
        <Ventana w={980} h={520} titulo="SKILL.md" logo={ep.logos.vscode}>
          <div style={{ padding: "18px 0" }}>
            <Linea n={1} c={<R />} apagada={1} size={26} />
            <Linea n={2} c={<><K>description</K>: <V>Escribe fichas…</V></>} apagada={1} size={26} />
            <Linea n={3} c={<R />} apagada={1} size={26} />
            {cuerpo.map((l, i) => (
              <Linea key={i} n={i + 4} c={l.c} size={30} op={ramp(t, l.at - 0.1, l.at + 0.15)} dx={-40 * (1 - ramp(t, l.at - 0.1, l.at + 0.25, EASE_OUT))} resalte={t > l.at - 0.1 && t < l.at + 0.8 ? 1 : 0} />
            ))}
          </div>
        </Ventana>
      </Pieza>
      <Etiqueta texto="COMO A ALGUIEN NUEVO" x={540} y={1490} t={t} at={T.como} out={T.sirve - 0.2} size={34} variante="borde" fuente="titulo" />
      {/* sirve para cualquier tarea */}
      <Etiqueta texto="SIRVE IGUAL PARA…" x={540} y={1920} t={t} at={T.sirve} out={T.tienes - 0.2} size={36} variante="gris" fuente="titulo" />
      {usos.map((u, i) => (
        <Pieza key={i} x={540} y={2050 + i * 120} t={t} at={u.at - 0.1} out={T.tienes - 0.2}>
          <Chip icono={u.ico} texto={u.txt} size={36} activo={t > u.at && t < u.at + 1.2 ? 1 : 0.2} />
        </Pieza>
      ))}
      {/* un ejemplo vale más que diez reglas */}
      <Pieza x={540} y={2560} t={t} at={T.un - 0.1} out={T.tienes - 0.2}>
        <div style={{ position: "relative", width: 820, height: 200 }}>
          <div style={{ position: "absolute", left: 400, top: 60, width: 20, height: 140, background: C.tenue, borderRadius: 6 }} />
          <div style={{ position: "absolute", left: 10, top: 40, width: 800, height: 0, transform: `rotate(${balanza}deg)` }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 800, height: 14, borderRadius: 7, background: C.gris }} />
            <div style={{ position: "absolute", left: 20, top: -86, padding: "14px 26px", borderRadius: 999, background: C.acento, fontFamily: TITULO, fontWeight: 800, fontSize: 36, color: OSC, whiteSpace: "nowrap" }}>1 EJEMPLO</div>
            <div style={{ position: "absolute", right: 20, top: -86, padding: "14px 26px", borderRadius: 999, background: C.panel2, border: `3px solid ${C.borde}`, fontFamily: TITULO, fontWeight: 800, fontSize: 36, color: C.gris, whiteSpace: "nowrap", opacity: ramp(t, T.reglas - 0.3, T.reglas) }}>10 REGLAS</div>
          </div>
        </div>
      </Pieza>
      <Etiqueta texto="VALE MÁS" x={540} y={2720} t={t} at={T.vale} out={T.tienes - 0.2} size={34} variante="acento" fuente="titulo" />
      {/* la plantilla */}
      <Sello texto="¿PLANTILLA?" x={540} y={3020} t={t} at={T.tienes} size={50} rot={-4} />
      <Pieza x={330} y={3330} t={t} at={T.tienes + 0.3}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "20px 26px", borderRadius: 22, background: C.panel, border: `3px solid ${C.borde}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}><IcoCarpeta s={44} /><span style={{ fontFamily: MONO, fontSize: 28, color: C.texto }}>fichas-producto</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, paddingLeft: 40 }}><IcoArchivo s={36} color={C.acento} /><span style={{ fontFamily: MONO, fontSize: 28, color: C.texto }}>SKILL.md</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, paddingLeft: 40, opacity: ramp(t, T.metela, T.metela + 0.3) * (1 - 0.6 * duda), transform: `translateY(${(1 - sp(t, T.metela, { damping: 11 })) * -120}px)` }}>
            <IcoArchivo s={36} color="#9CDCFE" /><span style={{ fontFamily: MONO, fontSize: 28, color: C.texto }}>plantilla.md</span>
            {duda > 0.01 && <div style={{ transform: `scale(${duda})` }}><Insignia s={46} tipo="pregunta" /></div>}
          </div>
        </div>
      </Pieza>
      <Pieza x={790} y={3330} t={t} at={T.nombrala - 0.1}>
        <div style={{ width: 380, padding: "18px 22px", boxSizing: "border-box", borderRadius: 20, background: VS.fondo, border: `3px solid ${enlaza > 0.5 && duda < 0.5 ? C.acento : C.borde}`, fontFamily: MONO, fontSize: 24, color: VS.texto, whiteSpace: "normal", opacity: 1 - 0.6 * duda, textDecoration: duda > 0.5 ? "line-through" : "none", textDecorationColor: C.acento }}>
          Usa <span style={{ color: "#9CDCFE" }}>plantilla.md</span> para el formato
        </div>
      </Pieza>
      <Flecha curva={{ a: { x: 600, y: 3330 }, c: { x: 560, y: 3420 }, b: { x: 500, y: 3400 } }} p={enlaza * (1 - duda)} ancho={7} />
      <Etiqueta texto="NÓMBRALA EN EL ARCHIVO" x={540} y={3570} t={t} at={T.nombrala} out={T.o - 0.05} size={32} variante="acento" fuente="titulo" />
      <Etiqueta texto="SI NO, PUEDE QUE NO LA VEA" x={540} y={3570} t={t} at={T.o} size={32} variante="borde" fuente="titulo" />
    </Escena>
  );
};

export const eventosPaso3_16v = (L: Lin): Evento[] => {
  const T = t3(L);
  return [
    lib(VA + "Golpe 08.wav", T.paso + 0.05, 0.32, "PASO 3"),
    lib(CL + "Tick 02.wav", T.debajo, 0.22, "## Cómo lo hago"),
    lib(CL + "Tick 06.wav", T.orden, 0.22, "orden"),
    lib(CL + "Tick 03.wav", T.tono, 0.22, "tono"),
    lib(CL + "Tick 07.wav", T.nunca, 0.22, "nunca falta"),
    lib(CL + "Tick 04.wav", T.inventar - 0.2, 0.22, "no inventes"),
    lib(W1 + "Woosh rapido 39.wav", T.sirve - 0.3, 0.26, "baja a los usos"),
    lib(CL + "Pop up SFX.wav", T.presupuesto, 0.24, "presupuesto"),
    lib(CL + "Click suave 03.wav", T.resena, 0.22, "reseña"),
    lib(CL + "Click 02.wav", T.cita, 0.22, "cita"),
    lib(UIx + "Switch 02.wav", T.vale, 0.28, "la balanza"),
    lib(ZO + "Woosh largo 04.wav", T.tienes - 0.3, 0.26, "baja a la plantilla"),
    lib(VA + "Golpe 03.wav", T.metela + 0.15, 0.3, "cae la plantilla"),
    lib(CL + "Subrayado rotulador.wav", T.nombrala, 0.22, "flecha", 0.6),
    lib(VA + "Error y pregunta 09.wav", T.o, 0.24, "no sabe que existe"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 4 · pruébala
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P4 = "paso4";
const t4 = (L: Lin) => ({
  paso: L.ini(P4), pruebala: L.en(P4, "Pruébala."), datos: L.en(P4, "datos"), descripcion: L.en(P4, "descripción,"), usarla: L.en(P4, "usarla"), solo: L.en(P4, "solo."),
  llamala: L.en(P4, "llámala"), barra: L.en(P4, "barra"), nombre: L.en(P4, "nombre."), y: L.en(P4, "Y si hace"), delicado: L.en(P4, "delicado,"), correo: L.en(P4, "correo,"),
  haz: L.en(P4, "haz"), llames: L.en(P4, "llames"), fin: L.fin(P4),
});

export const Paso4_16v: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t4(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.y - 0.25, x: 540, y: 2250, z: 1.0, d: 0.8 }];
  const comando = "/fichas-producto";
  const msgs = [
    { at: T.datos - 0.1, tu: true, c: "Taza de cerámica · 350 ml · hecha a mano" },
    { at: T.usarla, tu: false, c: <span style={{ color: C.acento, fontWeight: 700 }}>Usando la skill fichas-producto</span> },
    { at: T.solo + 0.1, tu: false, c: "Taza artesana de 350 ml, hecha a mano. Ventajas: …" },
  ];
  return (
    <Escena t={t} tomas={tomas}>
      <Sello texto="PASO 4" x={540} y={700} t={t} at={T.paso} size={52} rot={-4} />
      <Etiqueta texto="PRUÉBALA" x={540} y={800} t={t} at={T.pruebala} size={40} variante="texto" fuente="titulo" />
      <Pieza x={540} y={1190} t={t} at={T.pruebala} out={T.y - 0.05}>
        <Ventana w={920} h={640} titulo="mi-tienda" logo={ep.logos.vscode}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 56, display: "flex", background: "#252526" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 22px", background: VS.fondo, borderTop: `3px solid ${C.acento}` }}>
              <Img src={staticFile(ep.logos.claude_code)} style={{ width: 32 }} />
              <div style={{ fontSize: 24, color: "#E6E6E6", fontWeight: 600 }}>Claude Code</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 26, right: 26, top: 78, display: "flex", flexDirection: "column", gap: 14 }}>
            {msgs.filter((m) => t > m.at).map((m, i) => {
              const s = sp(t, m.at, { damping: 14, stiffness: 200 });
              return (
                <div key={i} style={{ opacity: clamp01(s * 1.6), transform: `translateY(${(1 - s) * 20}px)` }}>
                  <Burbuja tu={m.tu} size={26}>{m.c}</Burbuja>
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 22 }}>
            <Entrada t={t} texto={t > T.barra - 0.1 ? escribe(comando, t, T.barra - 0.1, T.nombre + 0.3) : ""} foco={t > T.llamala} size={28} />
          </div>
        </Ventana>
      </Pieza>
      <Etiqueta texto="LA USA SOLO" x={300} y={1570} t={t} at={T.usarla} out={T.llamala - 0.1} size={34} variante="acento" fuente="titulo" />
      <Etiqueta texto="O LLÁMALA TÚ" x={300} y={1570} t={t} at={T.llamala} size={34} variante="borde" fuente="titulo" />
      <Etiqueta texto="/ + SU NOMBRE" x={760} y={1570} t={t} at={T.barra} size={34} variante="acento" fuente="titulo" />
      {/* algo delicado: solo cuando la llames */}
      <Logo src={ep.logos.gmail} x={540} y={1900} w={170} t={t} at={T.correo - 0.1} pulsos={[T.correo + 0.2]} />
      <Etiqueta texto="ALGO DELICADO" x={540} y={2060} t={t} at={T.delicado - 0.05} size={34} variante="gris" fuente="titulo" />
      <Pieza x={540} y={2240} t={t} at={T.haz - 0.1}>
        <div style={{ padding: "24px 30px", borderRadius: 22, background: VS.fondo, border: `3px solid ${C.acento}`, fontFamily: MONO, fontSize: 34, color: VS.texto, whiteSpace: "nowrap" }}>
          <K>{escribe("disable-model-invocation", t, T.haz - 0.05, T.llames - 0.2)}</K>{t > T.llames - 0.2 && <>: <V>true</V></>}
        </div>
      </Pieza>
      <Etiqueta texto="SOLO CUANDO TÚ LA LLAMES" x={540} y={2420} t={t} at={T.llames - 0.1} size={38} variante="acento" fuente="titulo" />
    </Escena>
  );
};

export const eventosPaso4_16v = (L: Lin): Evento[] => {
  const T = t4(L);
  return [
    lib(VA + "Golpe 14.wav", T.paso + 0.05, 0.32, "PASO 4"),
    lib(UIx + "Ventana 11.wav", T.pruebala, 0.24, "panel"),
    lib(CL + "Pop up SFX.wav", T.datos - 0.1, 0.24, "pega los datos"),
    lib(DE + "Destello 07.wav", T.usarla, 0.26, "usa la skill"),
    lib(CL + "8-bit Game digital typing.wav", T.barra - 0.1, 0.14, "/fichas-producto", 1.2),
    lib(W1 + "Woosh rapido 08.wav", T.y - 0.25, 0.26, "baja a lo delicado"),
    lib(DE + "Notificacion digital 05.wav", T.correo, 0.26, "correo"),
    lib(CL + "Type Digital SFX.wav", T.haz - 0.05, 0.16, "disable-model-invocation", 1.0),
    lib(VA + "Golpe 18.wav", T.llames - 0.1, 0.3, "solo cuando la llames"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ATAJO · pedírsela a Claude, skill-creator y las del autor
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AT = "atajo";
const tA = (L: Lin) => ({
  pereza: L.ini(AT), cuentale: L.en(AT, "Cuéntale"), redacte: L.en(AT, "redacte."), o: L.en(AT, "O usa"), skill: L.en(AT, "skill"), oficial: L.en(AT, "oficial"),
  prueba: L.en(AT, "prueba."), yo: L.en(AT, "Yo"), serie: L.en(AT, "serie:"), guion: L.en(AT, "guion,"), montaje: L.en(AT, "montaje"), descripcion: L.en(AT, "descripción."), fin: L.fin(AT),
});

export const Atajo16v: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tA(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.yo - 0.25, x: 540, y: 2250, z: 1.0, d: 0.8 }];
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="¿PEREZA?" x={540} y={720} t={t} at={T.pereza + 0.1} size={90} out={T.yo + 0.1} />
      {/* camino 1: pedírsela a Claude */}
      <Pieza x={290} y={1130} t={t} at={T.cuentale - 0.1} out={T.yo + 0.1}>
        <div style={{ width: 460, height: 560, boxSizing: "border-box", padding: "30px 26px", borderRadius: 30, background: C.panel, border: `3px solid ${C.acento}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <Img src={staticFile(ep.logos.claude)} style={{ width: 110 }} />
          <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 34, color: C.texto, textAlign: "center", lineHeight: 1.15 }}>PÍDESELA<br />A CLAUDE</div>
          <Burbuja size={22} ancho={380}>{escribe("Así hago mis fichas: título, ventajas…", t, T.cuentale, T.redacte - 0.2)}</Burbuja>
          {t > T.redacte - 0.1 && (
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderRadius: 16, background: "#F6EEDC", transform: `scale(${sp(t, T.redacte - 0.1, { damping: 11 })})` }}>
              <IcoArchivo s={36} color={C.acento} /><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: "#2A2622" }}>SKILL.md</span>
            </div>
          )}
        </div>
      </Pieza>
      {/* camino 2: skill-creator */}
      <Pieza x={790} y={1130} t={t} at={T.skill - 0.1} out={T.yo + 0.1}>
        <div style={{ width: 460, height: 560, boxSizing: "border-box", padding: "30px 26px", borderRadius: 30, background: C.panel, border: `3px solid ${C.acento}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <div style={{ padding: "16px 20px", borderRadius: 20, background: "#F2EEE6" }}><Img src={staticFile(ep.logos.anthropic)} style={{ width: 170, display: "block" }} /></div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.acento }}>skill-creator</div>
          <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 26, color: C.gris, opacity: ramp(t, T.oficial - 0.1, T.oficial + 0.2) }}>COMPLEMENTO OFICIAL</div>
          {t > T.prueba - 0.1 && (
            <div style={{ display: "flex", alignItems: "center", gap: 14, transform: `scale(${sp(t, T.prueba - 0.1, { damping: 11 })})` }}>
              <Check s={56} p={sp(t, T.prueba, { damping: 12 })} />
              <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 28, color: C.texto }}>LA PONE A PRUEBA</div>
            </div>
          )}
        </div>
      </Pieza>
      <Etiqueta texto="O" x={540} y={1130} t={t} at={T.o} out={T.yo + 0.1} size={40} variante="acento" fuente="titulo" />
      {/* las del autor */}
      <Logo src={ep.logos.aigencyx} x={540} y={1890} w={150} t={t} at={T.yo - 0.1} ficha="circulo" />
      <Etiqueta texto="LAS QUE USO EN ESTA SERIE" x={540} y={2040} t={t} at={T.serie - 0.1} size={34} variante="gris" fuente="titulo" />
      {[
        { txt: "GUION", at: T.guion },
        { txt: "MONTAJE", at: T.montaje },
        { txt: "DESCRIPCIÓN", at: T.descripcion },
      ].map((k, i) => (
        <Pieza key={i} x={200 + i * 340} y={2300} t={t} at={k.at - 0.1}>
          <div style={{ width: 300, padding: "26px 20px", boxSizing: "border-box", borderRadius: 24, background: "#F6EEDC", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, boxShadow: "0 24px 60px rgba(0,0,0,0.5)", transform: `rotate(${(i - 1) * 4}deg)` }}>
            <IcoArchivo s={60} color={C.acento} />
            <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 30, color: "#2A2622" }}>{k.txt}</div>
            <div style={{ fontFamily: MONO, fontSize: 20, color: "#7A6F62" }}>SKILL.md</div>
          </div>
        </Pieza>
      ))}
    </Escena>
  );
};

export const eventosAtajo16v = (L: Lin): Evento[] => {
  const T = tA(L);
  return [
    lib(VA + "Golpe 04.wav", T.pereza + 0.1, 0.3, "¿pereza?"),
    lib(UIx + "Ventana 13.wav", T.cuentale - 0.1, 0.24, "pídesela a Claude"),
    lib(DE + "Destello 10.wav", T.redacte, 0.26, "SKILL.md redactado"),
    lib(UIx + "Ventana 15.wav", T.skill - 0.1, 0.24, "skill-creator"),
    lib(DE + "Notificacion digital 03.wav", T.prueba, 0.26, "la pone a prueba"),
    lib(W1 + "Woosh rapido 23.wav", T.yo - 0.25, 0.26, "baja a las mías"),
    lib(CL + "Tick 03.wav", T.guion, 0.24, "guion"),
    lib(CL + "Tick 06.wav", T.montaje, 0.24, "montaje"),
    lib(CL + "Tick 09.wav", T.descripcion, 0.24, "descripción"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// SEGURIDAD · tres puntos
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const SG = "seguridad";
const tS = (L: Lin) => ({
  y: L.ini(SG), gafas: L.en(SG, "gafas"), uno: L.en(SG, "Uno:"), contrasenas: L.en(SG, "contraseñas"), clientes: L.en(SG, "clientes"), esa: L.en(SG, "Esa"),
  compartiendo: L.en(SG, "compartiendo."), dos: L.en(SG, "Dos:"), allowed: L.en(SG, "allowed"), herramientas: L.en(SG, "herramientas"), permiso: L.en(SG, "permiso"),
  tres: L.en(SG, "Tres:"), leela: L.en(SG, "léela"), entera: L.en(SG, "entera."), firma: L.en(SG, "firma"), fin: L.fin(SG),
});

export const Seguridad16v: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tS(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.dos - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 },
    { t: T.tres - 0.3, x: 540, y: 3400, z: 1.0, d: 0.8 },
  ];
  const comparte = ramp(t, T.compartiendo - 0.2, T.compartiendo + 0.6, EASE);
  const firma = ramp(t, T.firma - 0.1, T.firma + 0.9, EASE);
  return (
    <Escena t={t} tomas={tomas}>
      <Sello texto="GAFAS DE SEGURIDAD" x={540} y={700} t={t} at={T.gafas} size={50} rot={-4} />
      {/* 1 · nada de contraseñas ni datos de clientes */}
      <Pieza x={120} y={900} t={t} at={T.uno - 0.1} out={T.dos}><Numero n={1} s={84} /></Pieza>
      <Pieza x={460} y={1150} t={t} at={T.uno} out={T.dos}>
        <div style={{ width: 560, padding: "26px 28px", boxSizing: "border-box", borderRadius: 24, background: "#F6EEDC", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", gap: 16, fontFamily: MONO, fontSize: 28, color: "#2A2622" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 700 }}><IcoArchivo s={36} color={C.acento} />SKILL.md</div>
          {[
            { at: T.contrasenas, ico: <IcoLlave s={38} color={ROJO} />, txt: "clave: ********" },
            { at: T.clientes, ico: <IcoPersona s={38} color={ROJO} />, txt: "Ana · 600 12…" },
          ].map((r, i) => (
            <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, opacity: ramp(t, r.at - 0.2, r.at) }}>
              {r.ico}{r.txt}
              <div style={{ position: "absolute", left: -6, right: -6, top: "50%", height: 6, borderRadius: 3, background: ROJO, transformOrigin: "0 50%", transform: `scaleX(${ramp(t, r.at + 0.2, r.at + 0.5)})` }} />
            </div>
          ))}
        </div>
      </Pieza>
      <Etiqueta texto="NADA DE ESTO DENTRO" x={460} y={1370} t={t} at={T.clientes + 0.3} out={T.dos} size={32} variante="acento" fuente="titulo" />
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", left: 870, top: 1000 + k * 140, opacity: ramp(t, T.esa + k * 0.1, T.esa + 0.2 + k * 0.1) * (1 - ramp(t, T.dos - 0.35, T.dos)), transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * comparte})` }}>
          <div style={{ width: 96, height: 96, borderRadius: "50%", background: C.panel2, border: `4px solid ${comparte > 0.5 ? C.acento : C.borde}`, display: "flex", alignItems: "center", justifyContent: "center" }}><IcoPersona s={56} /></div>
        </div>
      ))}
      {[0, 1, 2].map((k) => {
        const u = clamp01((comparte - k * 0.15) / 0.7);
        if (u <= 0 || u >= 1) return null;
        return <div key={k} style={{ position: "absolute", left: 640 + 170 * u, top: 1100 + (k - 1) * 140 * u, transform: "translate(-50%, -50%)", opacity: Math.sin(u * Math.PI) }}><IcoDoc s={50} color={C.acento} /></div>;
      })}
      <Etiqueta texto="SE PUEDE COMPARTIR" x={870} y={1460} t={t} at={T.compartiendo - 0.1} out={T.dos} size={28} variante="borde" fuente="titulo" />
      {/* 2 · allowed-tools */}
      <Pieza x={120} y={2010} t={t} at={T.dos - 0.1} out={T.tres}><Numero n={2} s={84} /></Pieza>
      <Pieza x={560} y={2150} t={t} at={T.dos + 0.1} out={T.tres}>
        <div style={{ padding: "24px 30px", borderRadius: 22, background: VS.fondo, border: `3px solid ${t > T.allowed ? C.acento : C.borde}`, fontFamily: MONO, fontSize: 46, color: VS.texto, whiteSpace: "nowrap", boxShadow: `0 0 ${40 * golpe(t, T.allowed, T.allowed + 0.8)}px rgba(217,119,87,0.5)` }}>
          <K>allowed-tools</K>: <V>Bash</V>
        </div>
      </Pieza>
      <Pieza x={540} y={2400} t={t} at={T.herramientas - 0.1} out={T.tres}>
        <div style={{ position: "relative", width: 560, padding: "22px 26px", boxSizing: "border-box", borderRadius: 22, background: "#F2EEE6", display: "flex", flexDirection: "column", gap: 16, opacity: 1 - 0.55 * ramp(t, T.permiso, T.permiso + 0.3) }}>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: "#2A2622" }}>¿Permitir este comando?</div>
          <div style={{ display: "flex", gap: 14 }}>
            <div style={{ padding: "10px 26px", borderRadius: 12, background: C.acento, fontFamily: UI, fontWeight: 700, fontSize: 24, color: OSC }}>Sí</div>
            <div style={{ padding: "10px 26px", borderRadius: 12, border: "3px solid #B5AEA2", fontFamily: UI, fontWeight: 700, fontSize: 24, color: "#2A2622" }}>No</div>
          </div>
          <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, borderRadius: 4, background: ROJO, transform: `rotate(-8deg) scaleX(${ramp(t, T.permiso, T.permiso + 0.35)})`, transformOrigin: "0 50%" }} />
        </div>
      </Pieza>
      <Etiqueta texto="SIN PEDIRTE PERMISO" x={540} y={2620} t={t} at={T.permiso} out={T.tres} size={36} variante="acento" fuente="titulo" />
      {/* 3 · léela entera; la firma es tuya */}
      <Pieza x={120} y={3160} t={t} at={T.tres - 0.1}><Numero n={3} s={84} /></Pieza>
      <Pieza x={540} y={3380} t={t} at={T.tres}>
        <div style={{ position: "relative", width: 640, padding: "34px 36px", boxSizing: "border-box", borderRadius: 24, background: "#F6EEDC", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: "#2A2622" }}><IcoArchivo s={36} color={C.acento} />SKILL.md</div>
          {[0.9, 0.7, 0.85, 0.6, 0.75].map((w, k) => (
            <div key={k} style={{ height: 12, width: `${w * 100}%`, borderRadius: 6, background: ramp(t, T.leela + k * 0.12, T.leela + 0.1 + k * 0.12) > 0.5 ? C.acento : "#CFC6B6" }} />
          ))}
          <svg width={300} height={70} viewBox="0 0 300 70" style={{ marginTop: 6 }}>
            <path d="M 10 50 C 40 10, 60 60, 90 35 S 140 10, 160 45 S 220 55, 290 30" fill="none" stroke="#2A2622" strokeWidth={5} strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - firma)} />
          </svg>
        </div>
      </Pieza>
      {t > T.leela - 0.1 && t < T.firma && (
        <div style={{ position: "absolute", left: 360 + 220 * Math.sin((t - T.leela) * 3), top: 3300 + 60 * ramp(t, T.leela, T.entera + 0.4), transform: "translate(-50%, -50%)" }}>
          <IcoLupa s={110} color={C.acento} />
        </div>
      )}
      {t > T.firma - 0.1 && (
        <div style={{ position: "absolute", left: 320 + 280 * firma, top: 3530 - 25 * Math.sin(firma * 12), transform: "translate(-20%, -90%)" }}><IcoPluma s={80} color={C.acento} /></div>
      )}
      <Etiqueta texto="LÉELA ENTERA" x={540} y={3680} t={t} at={T.leela} out={T.firma - 0.05} size={36} variante="acento" fuente="titulo" />
      <Etiqueta texto="LA FIRMA ES TUYA" x={540} y={3680} t={t} at={T.firma} size={36} variante="acento" fuente="titulo" />
    </Escena>
  );
};
const IcoPluma: React.FC<{ s: number; color: string }> = ({ s, color }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 20 L8 19 L19 8 L16 5 L5 16 Z" /><path d="M14 7 L17 10" /></svg>
);

export const eventosSeguridad16v = (L: Lin): Evento[] => {
  const T = tS(L);
  return [
    lib(VA + "Golpe 15.wav", T.gafas, 0.32, "gafas de seguridad"),
    lib(CL + "Pop up SFX.wav", T.uno, 0.24, "uno"),
    lib(CL + "Subrayado rotulador.wav", T.contrasenas + 0.2, 0.22, "tacha contraseña", 0.4),
    lib(CL + "Tick 02.wav", T.clientes + 0.2, 0.22, "tacha cliente"),
    lib(UIx + "Scroll 02.wav", T.compartiendo - 0.2, 0.24, "se comparte"),
    lib(W1 + "Woosh rapido 16.wav", T.dos - 0.3, 0.26, "baja al dos"),
    lib(GL + "Glitch 01.wav", T.allowed, 0.24, "allowed-tools"),
    lib(VA + "Error y pregunta 07.wav", T.permiso, 0.24, "sin permiso"),
    lib(ZO + "Woosh largo 06.wav", T.tres - 0.3, 0.26, "baja al tres"),
    lib(UIx + "Hover 04.wav", T.leela, 0.24, "lupa"),
    lib(CL + "Efecto type de letras.wav", T.firma, 0.16, "firma", 0.8),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// RESUMEN
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RS = "resumen";
const tR = (L: Lin) => ({ en: L.ini(RS), carpeta: L.en(RS, "carpeta,"), descripcion: L.en(RS, "descripción,"), instrucciones: L.en(RS, "instrucciones"), prueba: L.en(RS, "prueba."), lo: L.en(RS, "Lo explicas"), vez: L.en(RS, "vez"), siempre: L.en(RS, "siempre"), igual: L.en(RS, "igual."), fin: L.fin(RS) });

export const Resumen16v: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tR(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.lo - 0.2, x: 540, y: 1150, z: 1.04, d: 0.8 }];
  const ats = [T.carpeta, T.descripcion, T.instrucciones, T.prueba];
  return (
    <Escena t={t} tomas={tomas}>
      <Etiqueta texto="EN RESUMEN" x={540} y={720} t={t} at={T.en} size={44} variante="acento" fuente="titulo" />
      {PASOS.map((p, i) => (
        <Pieza key={p} x={540} y={900 + i * 140} t={t} at={ats[i] - 0.1}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, width: 640, padding: "18px 24px", boxSizing: "border-box", borderRadius: 22, background: C.panel, border: `3px solid ${t > ats[i] && t < ats[i] + 0.8 ? C.acento : C.borde}` }}>
            <Numero n={i + 1} s={60} />
            <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 38, color: C.texto }}>{p}</div>
            <div style={{ flex: 1 }} />
            <Check s={50} p={sp(t, ats[i] + 0.15, { damping: 12 })} />
          </div>
        </Pieza>
      ))}
      <Pieza x={540} y={1520} t={t} at={T.vez - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ padding: "16px 30px", borderRadius: 999, background: C.acento, fontFamily: TITULO, fontWeight: 800, fontSize: 40, color: OSC, whiteSpace: "nowrap" }}>UNA VEZ</div>
          <svg width={80} height={40} viewBox="0 0 80 40"><path d="M5 20 H65 M52 8 L68 20 L52 32" fill="none" stroke={C.acento} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={110} strokeDashoffset={110 * (1 - ramp(t, T.siempre - 0.3, T.siempre))} /></svg>
          <div style={{ padding: "16px 30px", borderRadius: 999, border: `4px solid ${C.acento}`, fontFamily: TITULO, fontWeight: 800, fontSize: 40, color: C.texto, whiteSpace: "nowrap", opacity: ramp(t, T.siempre - 0.1, T.siempre + 0.2) }}>SIEMPRE IGUAL</div>
        </div>
      </Pieza>
    </Escena>
  );
};

export const eventosResumen16v = (L: Lin): Evento[] => {
  const T = tR(L);
  return [
    lib(DE + "Destello 03.wav", T.en, 0.24, "en resumen"),
    lib(CL + "Tick 03.wav", T.carpeta, 0.24, "carpeta"),
    lib(CL + "Tick 07.wav", T.descripcion, 0.24, "descripción"),
    lib(CL + "Tick 02.wav", T.instrucciones, 0.24, "instrucciones"),
    lib(CL + "Tick 08.wav", T.prueba, 0.24, "prueba"),
    lib(VA + "Golpe 19.wav", T.vez, 0.3, "una vez"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CTA (copia del CTA del EP.8 con el texto nuevo: «te respondo con el enlace… link de mi bio»)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CT = "auditoria";
const tC = (L: Lin) => ({
  quieres: L.ini(CT), esquemas: L.en(CT, "esquemas"), comenta: L.en(CT, "Comenta"), clave: L.en(CT, "AUDITORIA"), finClave: L.finDe(CT, "AUDITORIA"), respondo: L.en(CT, "respondo"),
  enlace: L.en(CT, "enlace."), lo: L.en(CT, "Lo tienes"), link: L.en(CT, "link"), bio: L.en(CT, "bio."), si: L.en(CT, "si tienes"), negocio: L.en(CT, "negocio,"),
  optimizar: L.en(CT, "optimizar"), tus: L.en(CT, "tus"), procesos: L.en(CT, "procesos."), fin: L.fin(CT),
});

export const Cta16v: React.FC<BloqueProps> = ({ t, ep, L, desde, hasta }) => {
  const T = tC(L);
  const envia = T.finClave + 0.08;
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1000, z: 1.04 },
    { t: T.lo - 0.3, x: 540, y: 1150, z: 1.0, d: 0.8 },
    { t: T.si - 0.3, x: 540, y: 1700, z: 1.0, d: 0.9 },
  ];
  const clave = ep.cta.palabra_clave;
  const nLetras = Math.round(clamp01((t - T.clave) / Math.max(0.3, T.finClave - T.clave)) * clave.length);
  const enviado = sp(t, envia, { damping: 15, stiffness: 160 });
  const vCom = vis(t, T.comenta - 0.1, T.si, 0.8);
  const resp = vis(t, T.respondo - 0.1, T.si, 0.8);
  const pulsa = T.bio + 0.2;
  const palabras = ["¿Quieres", "los", "esquemas", "de", "este", "episodio?"];
  const ws = L.palabras.filter((p) => p.escena === CT);
  return (
    <Escena t={t} tomas={tomas}>
      <div style={{ position: "absolute", left: 540, top: 800, width: 0, height: 0, opacity: 1 - ramp(t, T.lo - 0.2, T.lo + 0.2) }}>
        <div style={{ position: "absolute", transform: "translate(-50%, -50%)", textAlign: "center", fontFamily: TITULO, fontWeight: 800, fontSize: 68, lineHeight: 1.12, color: C.texto, whiteSpace: "nowrap" }}>
          {[palabras.slice(0, 3), palabras.slice(3)].map((ln, i) => (
            <div key={i}>
              {ln.map((w, k) => {
                const at = ws[i * 3 + k]?.inicio ?? T.quieres;
                const s = sp(t, at - 0.04, { damping: 13, stiffness: 220 });
                return <span key={k} style={{ display: "inline-block", marginRight: 20, opacity: Math.min(1, s * 1.6), transform: `translateY(${(1 - s) * 40}px) scale(${0.8 + 0.2 * s})`, color: w === "esquemas" ? C.acento : C.texto }}>{w}</span>;
              })}
            </div>
          ))}
        </div>
      </div>
      {/* comentario */}
      {vCom.on && (
        <div style={{ position: "absolute", left: 70, top: 1000, width: 940, height: 124, opacity: vCom.opacity, transform: `translateY(${vCom.y}px) scale(${vCom.scale})`, display: "flex", alignItems: "center", gap: 22, padding: "0 18px 0 22px", boxSizing: "border-box", borderRadius: 62, background: C.panel2, border: `3px solid ${nLetras > 0 && enviado < 0.5 ? C.acento : C.borde}` }}>
          <div style={{ width: 84, height: 84, borderRadius: "50%", background: C.tenue, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><IcoPersona s={54} color={C.gris} /></div>
          <div style={{ flex: 1, fontFamily: MONO, fontWeight: 700, fontSize: 56, color: C.acento, letterSpacing: 3, whiteSpace: "nowrap", opacity: 1 - enviado }}>
            {clave.slice(0, nLetras)}{enviado < 0.2 && <Caret t={t} h={56} />}
          </div>
          <div style={{ width: 92, height: 92, borderRadius: "50%", background: nLetras === clave.length ? C.acento : C.tenue, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - 0.15 * golpe(t, envia - 0.1, envia + 0.1)})` }}>
            <svg width={46} height={46} viewBox="0 0 24 24"><path d="M3 11.5 L21 3 L13.5 21 L11 13 Z" fill={C.oscuro} /></svg>
          </div>
        </div>
      )}
      {t > envia && (
        <div style={{ position: "absolute", left: 540, top: 1062, width: 0, height: 0, opacity: Math.min(1, enviado * 2) * (1 - ramp(t, T.lo - 0.2, T.lo + 0.2)) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) translateY(${-120 * enviado}px) scale(${0.6 + 0.4 * enviado})`, display: "flex", alignItems: "center", gap: 18, padding: "16px 32px", borderRadius: 999, background: C.acento, boxShadow: `0 16px 50px ${C.acento}66`, whiteSpace: "nowrap" }}>
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 54, color: C.oscuro, letterSpacing: 3 }}>{clave}</span>
          </div>
        </div>
      )}
      {/* la respuesta pública */}
      {resp.on && (
        <div style={{ position: "absolute", left: 90, top: 1180, width: 940, opacity: resp.opacity, transform: `translateY(${resp.y}px) scale(${resp.scale})`, transformOrigin: "0 0", display: "flex", alignItems: "center", gap: 18, padding: "18px 24px", boxSizing: "border-box", borderRadius: 28, background: C.panel, border: `3px solid ${C.borde}` }}>
          <Img src={staticFile(ep.logos.aigencyx)} style={{ width: 70, borderRadius: "50%" }} />
          <div style={{ fontFamily: UI, fontSize: 27, color: C.texto, whiteSpace: "nowrap" }}><b>{ep.handle}</b> ¡Hecho! Lo tienes en el link de mi bio</div>
        </div>
      )}
      {/* el link de la bio */}
      <Pieza x={540} y={1450} t={t} at={T.lo - 0.05} out={T.si + 0.1}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, padding: "26px 40px", borderRadius: 30, background: C.panel, border: `3px solid ${C.borde}` }}>
          <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 40, color: C.texto }}>{ep.handle}</div>
          <div style={{ padding: "14px 30px", borderRadius: 999, background: t > pulsa ? C.acento : C.panel2, border: `3px solid ${C.acento}`, fontFamily: UI, fontWeight: 700, fontSize: 32, whiteSpace: "nowrap", color: t > pulsa ? OSC : C.texto, transform: `scale(${1 - 0.08 * golpe(t, pulsa - 0.1, pulsa + 0.15)})` }}>🔗 Esquemas · Mini auditoría</div>
        </div>
      </Pieza>
      <Etiqueta texto="SIEMPRE EN EL LINK DE MI BIO" x={540} y={1650} t={t} at={T.link} out={T.si + 0.1} size={34} variante="acento" fuente="titulo" />
      {ep.cta.sello && <Sello texto={ep.cta.sello.texto} x={540} y={1640} t={t} at={T.negocio} out={hasta + 0.3} size={46} rot={-4} />}
      <div style={{ position: "absolute", left: 540, top: 1840, width: 0, height: 0 }}>
        <div style={{ position: "absolute", transform: "translate(-50%, -50%)", whiteSpace: "nowrap", fontFamily: TITULO, fontWeight: 800, fontSize: 68 }}>
          {[{ w: "Optimiza", at: T.optimizar }, { w: "tus", at: T.tus }, { w: "procesos", at: T.procesos }].map(({ w, at }, k) => {
            const s = sp(t, at - 0.04, { damping: 14, stiffness: 220 });
            return <span key={k} style={{ display: "inline-block", marginRight: k < 2 ? 22 : 0, transform: `translateY(${(1 - s) * 30}px)`, opacity: Math.min(1, s * 1.6), color: k === 2 ? C.acento : C.texto }}>{w}</span>;
          })}
        </div>
      </div>
      <Pieza x={540} y={1960} t={t} at={T.procesos + 0.3} out={hasta + 0.3}>
        <div style={{ width: 300, height: 8, borderRadius: 4, background: C.acento, transform: `scaleX(${ramp(t, T.procesos + 0.3, T.procesos + 0.8)})` }} />
      </Pieza>
    </Escena>
  );
};

export const eventosCta16v = (L: Lin): Evento[] => {
  const T = tC(L);
  return [
    lib(CL + "Pop up SFX.wav", T.comenta - 0.1, 0.26, "caja de comentario"),
    lib(CL + "Efecto type de letras.wav", T.clave, 0.2, "AUDITORIA", Math.max(0.3, T.finClave - T.clave)),
    lib(UIx + "Switch 07.wav", T.finClave + 0.08, 0.3, "enviar"),
    lib(DE + "Notificacion digital 06.wav", T.respondo, 0.26, "respuesta"),
    lib(UIx + "Ventana 21.wav", T.lo, 0.24, "perfil"),
    lib(CL + "Click 04.wav", T.bio + 0.2, 0.3, "pulsa el link"),
    lib(VA + "Golpe 20.wav", T.negocio + 0.1, 0.32, "auditoría para tu negocio"),
    lib(DE + "Destello 07.wav", T.optimizar, 0.24, "optimiza tus procesos"),
  ];
};


// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE · EP.17 la cara oscura → Seguir (como el avance del EP.12)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tV = (L: Lin) => ({ en: L.ini(AV), episodio: L.en(AV, "episodio,"), oscura: L.en(AV, "oscura:"), atacar: L.en(AV, "atacar"), skill: L.en(AV, "skill."), sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV) });

export const Avance16v: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tV(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1020, z: 1.02 }, { t: T.sigueme - 0.3, x: 540, y: 1120, z: 1.0, d: 0.9 }];
  const pulsa = T.sigueme + 0.45;
  const hund = Math.sin(clamp01((t - pulsa + 0.08) / 0.2) * Math.PI) * 0.08;
  const siguiendo = ramp(t, pulsa + 0.05, pulsa + 0.25);
  const vPerfil = vis(t, T.sigueme - 0.15, Infinity, 0.8);
  const vuelta = ramp(t, T.oscura - 0.2, T.oscura + 0.25, EASE);
  const oscura = vuelta > 0.5;
  return (
    <Escena t={t} tomas={tomas}>
      <Etiqueta texto={`EP.${ep.siguiente_episodio}`} x={540} y={720} t={t} at={T.en} size={86} variante="texto" fuente="titulo" />
      <Etiqueta texto="LA CARA OSCURA" x={540} y={830} t={t} at={T.oscura - 0.05} size={50} variante="acento" fuente="titulo" />
      <Pieza x={540} y={1110} t={t} at={T.en + 0.1} out={T.sigueme + 0.2}>
        <div style={{ transform: `perspective(1400px) rotateY(${180 * vuelta}deg)` }}>
          <div style={{ transform: oscura ? "scaleX(-1)" : undefined, width: 460, padding: "30px 32px", boxSizing: "border-box", borderRadius: 26, background: oscura ? "#1A0F12" : "#F6EEDC", border: `4px solid ${oscura ? ROJO : "transparent"}`, boxShadow: oscura ? `0 0 ${50 + 20 * Math.sin(t * 8)}px rgba(229,72,77,0.5)` : "0 30px 70px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: oscura ? "#FFB4B6" : "#2A2622" }}><IcoArchivo s={44} color={oscura ? ROJO : C.acento} />SKILL.md</div>
            {[0.9, 0.7, 0.85, 0.55].map((w, k) => (
              <div key={k} style={{ height: 12, width: `${w * 100}%`, borderRadius: 6, background: oscura ? (k === 2 ? ROJO : "#3A2228") : "#CFC6B6" }} />
            ))}
          </div>
        </div>
      </Pieza>
      <Etiqueta texto="CÓMO TE PUEDEN ATACAR" x={540} y={1340} t={t} at={T.atacar - 0.1} out={T.sigueme + 0.2} size={38} variante="borde" fuente="titulo" />
      {vPerfil.on && (
        <div style={{ position: "absolute", left: 540, top: 1500, width: 0, height: 0, opacity: vPerfil.opacity }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) translateY(${vPerfil.y}px) scale(${vPerfil.scale})`, display: "flex", alignItems: "center", gap: 24, padding: "20px 22px 20px 20px", borderRadius: 999, background: C.panel, border: `3px solid ${C.borde}`, whiteSpace: "nowrap", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
            <div style={{ width: 100, height: 100, borderRadius: "50%", background: C.fondo, border: `4px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Img src={staticFile(ep.logos.claude_code)} style={{ width: 70 }} />
            </div>
            <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 44, color: C.texto }}>{ep.handle}</div>
            <div style={{ width: 290, height: 96, borderRadius: 999, transform: `scale(${1 - hund})`, background: siguiendo > 0.5 ? C.panel2 : C.acento, border: `4px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontFamily: UI, fontWeight: 700, fontSize: 42, color: siguiendo > 0.5 ? C.texto : C.oscuro, boxShadow: t < pulsa ? `0 0 ${26 + 18 * Math.sin(t * 6)}px ${C.acento}88` : "none" }}>
              {siguiendo > 0.5 ? (
                <>
                  Siguiendo
                  <svg width={36} height={36} viewBox="0 0 24 24"><path d="M5 12.5 L10 17.5 L19 7" fill="none" stroke={C.acento} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={22} strokeDashoffset={22 * (1 - clamp01((t - pulsa - 0.2) / 0.3))} /></svg>
                </>
              ) : (
                "Seguir"
              )}
            </div>
          </div>
        </div>
      )}
      {t > pulsa - 0.5 && t < pulsa + 0.6 && (
        <div style={{ position: "absolute", left: 790, top: 1510, width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,0.85)", border: `5px solid ${C.acento}`, opacity: Math.min(clamp01((t - pulsa + 0.5) / 0.2), 1 - clamp01((t - pulsa - 0.3) / 0.3)), transform: `translate(${(1 - clamp01((t - pulsa + 0.5) / 0.4)) * 110}px, ${(1 - clamp01((t - pulsa + 0.5) / 0.4)) * 80}px) scale(${1 - 0.25 * Math.sin(clamp01((t - pulsa) / 0.2) * Math.PI)})` }} />
      )}
    </Escena>
  );
};

export const eventosAvance16v = (L: Lin): Evento[] => {
  const T = tV(L);
  return [
    lib(CL + "Click suave 02.wav", T.en, 0.26, "EP.17"),
    lib(GL + "Electric glitch.wav", T.oscura - 0.1, 0.28, "cara oscura"),
    lib(VA + "Golpe 05.wav", T.atacar, 0.3, "cómo te pueden atacar"),
    lib(UIx + "Hover 05.wav", T.sigueme - 0.15, 0.26, "perfil"),
    lib(UIx + "Switch 07.wav", T.sigueme + 0.45, 0.36, "pulsa Seguir"),
  ];
};
