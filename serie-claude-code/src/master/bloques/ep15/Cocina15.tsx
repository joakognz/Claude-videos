/**
 * EP.15 · La cocina de un restaurante (bloque ep15_cocina): Claude es el cocinero y las skills, los recetarios.
 * Nivel 1: solo lee los lomos (nombre y descripción). Nivel 2: entra una comanda y abre el recetario que encaja.
 * Nivel 3: abre el cajón; si hay un programa, lo pone en marcha y solo le llega el resultado.
 */
import React from "react";
import { Cajon, Chispa, Cocinero, Comanda, Engranajes, Fachada, INK, Lomo, Pegatina, Programa, Recetario, Recurso, CORAL, CREMA } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Titular, Trazo, r, respira, tiembla } from "../../componentes/Mov";
import { C, MONO } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, LogoImg, UIx, VA, W1, ZO } from "./comun15";

const GLITCH = "03 Glitches/Ruido de computador 02.wav";
const K = "cocina";
const N1 = "nivel1";
const N2 = "nivel2";
const N3 = "nivel3";
const tK = (L: Linea) => ({
  ini: L.ini(K), como: L.en(K, "cómo"), usa: L.en(K, "usa"), vamonos: L.en(K, "Vámonos"), cocina: L.en(K, "cocina"), restaurante: L.en(K, "restaurante."),
  claudeEs: L.en(K, "Claude es"), cocinero: L.en(K, "cocinero."), skills: L.en(K, "Las skills"), recetarios: L.en(K, "recetarios"), estanteria: L.en(K, "estantería."),
  n1: L.ini(N1), empezar: L.en(N1, "empezar"), turno: L.en(N1, "turno,"), lee: L.en(N1, "lee"), lomos: L.en(N1, "lomos:"), nombre: L.en(N1, "nombre"), descripcion: L.en(N1, "descripción"),
  recetario1: L.en(N1, "recetario."), por: L.en(N1, "Por"), muchos: L.en(N1, "muchos"), mano: L.en(N1, "mano"), agobiarse: L.en(N1, "agobiarse."), fin1: L.fin(N1),
  n2: L.ini(N2), entra: L.en(N2, "Entra"), comanda: L.en(N2, "comanda."), encaja: L.en(N2, "encaja"), recetario2: L.en(N2, "recetario,"), abre2: L.en(N2, "abre"),
  lee2: L.en(N2, "lee"), receta2: L.en(N2, "receta"), entera: L.en(N2, "entera."), fin2: L.fin(N2),
  n3: L.ini(N3), pide: L.en(N3, "pide,"), abre3: L.en(N3, "abre"), cajon: L.en(N3, "cajón"), saca: L.en(N3, "saca"), necesita: L.en(N3, "necesita."), ysi: L.en(N3, "Y si"),
  programa: L.en(N3, "programa,"), pone: L.en(N3, "pone"), marcha: L.en(N3, "marcha"), llega: L.en(N3, "llega"), resultado: L.en(N3, "resultado."), fin3: L.fin(N3),
});

/** Recetarios de la estantería (skills ficticias del restaurante). El primero es el que encaja con la comanda. */
const LOMOS = [
  { n: "menu-del-dia", c: CREMA },
  { n: "alergenos", c: "#F0A989" },
  { n: "arroces", c: "#F4C152" },
  { n: "postres", c: "#9FD3B6" },
  { n: "pedido-proveedor", c: "#A9C3E6" },
  { n: "resenas", c: CREMA },
  { n: "turnos", c: "#F0A989" },
];
const LOMOS2 = [
  { n: "cocteles", c: "#F4C152" }, { n: "catering", c: CREMA }, { n: "inventario", c: "#9FD3B6" }, { n: "reservas", c: "#A9C3E6" },
  { n: "carta-vinos", c: "#F0A989" }, { n: "limpieza", c: CREMA }, { n: "eventos", c: "#F4C152" },
];
const XL = (i: number) => 110 + i * 84;
const RECETA = ["MENÚ DEL DÍA", "1. Crema de calabaza", "2. Merluza en salsa", "3. Flan casero", "→ ficha del cajón"];

export const Cocina15: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tK(L);
  const dentro = T.restaurante + 0.25; // entramos en la cocina
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: dentro, x: 560, y: 1140, z: 0.94, d: 0.6 },
    { t: T.lee - 0.25, x: 390, y: 1000, z: 1.32, d: 0.7 },
    { t: T.n2 - 0.15, x: 540, y: 1100, z: 1.0, d: 0.65 },
    { t: T.lee2 - 0.2, x: 540, y: 1170, z: 1.12, d: 0.6 },
    { t: T.abre3 - 0.15, x: 380, y: 1450, z: 1.12, d: 0.7 },
    { t: T.llega - 0.25, x: 600, y: 1260, z: 0.9, d: 0.7 },
  ];
  // la fachada se acerca hasta que «entramos» por la puerta
  const entramos = r(t, T.restaurante + 0.05, dentro + 0.35, IN);
  const cocinaVis = r(t, dentro - 0.05, dentro + 0.35, OUT);
  // memoria del cocinero
  const mem = 0.06 * r(t, T.lomos, T.lomos + 0.6) + 0.02 * r(t, T.muchos, T.mano) + 0.3 * r(t, T.lee2, T.entera + 0.3, IO) + 0.08 * r(t, T.saca, T.necesita) + 0.03 * r(t, T.llega, T.resultado + 0.3);
  const memVis = r(t, T.lomos - 0.2, T.lomos + 0.2) * (1 - r(t, T.abre3 - 0.3, T.abre3));
  // el escáner que recorre los lomos
  const escanea = r(t, T.lomos - 0.1, T.recetario1 + 0.2, IO);
  const elegido = r(t, T.encaja, T.encaja + 0.35, OUT);
  const saleLomo = r(t, T.abre2 - 0.15, T.abre2 + 0.2, IO) * (1 - r(t, T.abre3 - 0.2, T.abre3 + 0.2));
  const libro = r(t, T.abre2 - 0.05, T.abre2 + 0.45, OUT);
  const libroFuera = r(t, T.abre3 - 0.3, T.abre3 + 0.05, IN);
  const abreCajon = r(t, T.cajon - 0.1, T.cajon + 0.4, OUT);
  const marcha = r(t, T.marcha - 0.1, T.marcha + 0.2);
  const tm = tiembla(t, T.marcha, T.llega, 5);
  const nota = r(t, T.llega - 0.1, T.resultado + 0.1, IO);
  const comandaX = 1300 - 420 * r(t, T.entra - 0.05, T.entra + 0.45, OUT);
  return (
    <Escena t={t} tomas={tomas}>
      {/* ── ¿y cómo la usa Claude? ── */}
      <Titular palabras={[{ w: "¿Y", at: T.ini + 0.02 }, { w: "CÓMO", at: T.como }, { w: "LA", at: T.usa - 0.1 }, { w: "USA?", at: T.usa, acento: true }]} x={540} y={720} t={t} size={80} out={dentro} sale="arriba" />
      <E x={540} y={1150} t={t} at={T.vamonos - 0.1} out={dentro + 0.3} entra="arriba" sale="fade" dist={300} escala={1 + 7 * entramos}>
        <div style={{ opacity: 1 - entramos }}>
          <Fachada w={470} nombre="RESTAURANTE" toldo={CORAL} t={t} />
        </div>
      </E>
      <E x={540} y={1460} t={t} at={T.cocina - 0.05} out={dentro} entra="arriba" sale="fade" dist={100}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 50, color: C.texto }}>VAMOS A LA <span style={{ color: C.acento }}>COCINA</span></div>
      </E>

      {/* ── la cocina ── */}
      <div style={{ opacity: cocinaVis }}>
        {/* azulejos de la pared */}
        <div style={{ position: "absolute", left: -300, top: 640, width: 1700, height: 760, backgroundImage: "linear-gradient(#1A1F2A 3px, transparent 3px), linear-gradient(90deg, #1A1F2A 3px, transparent 3px)", backgroundSize: "92px 92px", backgroundColor: "#11141B", opacity: 0.9 }} />
        <div style={{ opacity: 1 - 0.78 * r(t, T.n3 + 0.2, T.abre3 + 0.2) }}>
        {/* estantería de arriba */}
        <div style={{ position: "absolute", left: 50, top: 1000, width: 660, height: 26, borderRadius: 6, background: "#8B5E3C", border: `5px solid ${INK}`, boxShadow: "6px 10px 0 rgba(0,0,0,0.45)" }} />
        {LOMOS.map((l, i) => {
          const at = T.recetarios - 0.1 + i * 0.07;
          const sube = i === 0 ? -50 * saleLomo : 0;
          const luzEscaner = Math.max(0, 1 - Math.abs(escanea * 7.5 - i - 0.3)) * (t < T.recetario1 + 0.3 ? 1 : 0);
          return (
            <E key={l.n} x={XL(i)} y={880 + sube} t={t} at={at} entra="abajo" dist={260} dur={0.45} rot={i === 0 ? -6 * saleLomo : (i % 3) - 1}>
              <div style={{ opacity: i === 0 ? 1 - libro * 0.7 * (1 - libroFuera) : 1 }}>
                <Lomo w={70} h={230} nombre={l.n} color={l.c} luz={i === 0 ? Math.max(elegido, luzEscaner) : luzEscaner * 0.6} />
              </div>
            </E>
          );
        })}
        {/* segunda balda: muchos a mano */}
        <div style={{ position: "absolute", left: 50, top: 1270, width: 660, height: 26, borderRadius: 6, background: "#8B5E3C", border: `5px solid ${INK}`, opacity: r(t, T.muchos - 0.3, T.muchos), boxShadow: "6px 10px 0 rgba(0,0,0,0.45)" }} />
        {LOMOS2.map((l, i) => (
          <E key={l.n} x={XL(i)} y={1160} t={t} at={T.muchos - 0.1 + i * 0.06} entra="izq" dist={500} dur={0.45} rot={(i % 3) - 1}>
            <Lomo w={70} h={200} nombre={l.n} color={l.c} />
          </E>
        ))}
        </div>
        {/* encimera y cajón */}
        <div style={{ position: "absolute", left: -300, top: 1400, width: 1700, height: 400, background: "#5A3E2D", borderTop: `10px solid #8B5E3C` }} />
        <div style={{ position: "absolute", left: -300, top: 1400, width: 1700, height: 10, background: INK, opacity: 0.6 }} />
        <div style={{ position: "absolute", left: 230, top: 1450 }}>
          <Cajon w={300} abre={abreCajon} etiqueta="CAJÓN" />
        </div>
        {/* riel de comandas */}
        <div style={{ position: "absolute", left: 740, top: 760, width: 340, height: 12, borderRadius: 6, background: "#8C93A3", border: `3px solid ${INK}` }} />
      </div>

      {/* el cocinero (Claude) */}
      <E x={850} y={1190} t={t} at={T.claudeEs - 0.1} entra="der" dist={500} dur={0.55}>
        <div style={{ transform: `scale(${respira(t, 0.5, 0.015)})` }}>
          <Cocinero
            s={300}
            t={t}
            lee={r(t, T.llega + 0.2, T.resultado, OUT)}
                        mira={t < T.lee - 0.2 ? { x: 0, y: 0 } : t < T.n2 ? { x: -0.9, y: -0.4 } : t < T.abre3 ? { x: -0.6, y: 0.2 } : t < T.llega ? { x: -0.9, y: 0.7 } : { x: -0.6, y: 0.5 }}
          >
            <LogoImg ep={ep} id="claude" s={64} />
          </Cocinero>
        </div>
      </E>
      <E x={820} y={1490} t={t} at={T.cocinero - 0.05} out={T.n1 + 0.2} entra="abajo" sale="arriba" dist={140}>
        <Sello14 texto="CLAUDE = COCINERO" size={36} rot={3} relleno />
      </E>
      <E x={380} y={1110} t={t} at={T.recetarios + 0.3} out={T.n1 + 0.2} entra="abajo" sale="arriba" dist={140}>
        <Sello14 texto="SKILLS = RECETARIOS" size={34} rot={-3} relleno />
      </E>

      {/* ── NIVEL 1: solo los lomos ── */}
      <E x={180} y={705} t={t} at={T.n1 - 0.05} out={T.n2} entra="abajo" sale="arriba" dist={120} dur={0.4}>
        <Sello14 texto="NIVEL 1" size={40} rot={-5} relleno />
      </E>
      <E x={520} y={705} t={t} at={T.turno - 0.15} out={T.lomos + 0.1} entra="izq" sale="arriba" dist={200}>
        <div style={{ padding: "8px 20px", borderRadius: 14, background: "#141821", border: "3px solid #2A3140", fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.texto }}>TURNO · 08:00</div>
      </E>
      {/* ficha con nombre y descripción del recetario que mira */}
      <E x={390} y={1140} t={t} at={T.nombre - 0.1} out={T.por + 0.1} entra="arriba" sale="arriba" dist={100}>
        <div style={{ width: 600, padding: "18px 24px", borderRadius: 20, background: CREMA, border: `5px solid ${INK}`, boxShadow: "6px 10px 0 rgba(0,0,0,0.45)", whiteSpace: "normal" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK }}>
            <span style={{ color: "#8A7F6E" }}>name:</span> menu-del-dia
          </div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 23, color: INK, marginTop: 8, lineHeight: 1.35, opacity: r(t, T.descripcion - 0.05, T.descripcion + 0.3) }}>
            <span style={{ color: "#8A7F6E" }}>description:</span> El menú del día. Úsala cuando pidan el menú.
          </div>
        </div>
      </E>
      {/* memoria del cocinero */}
      {memVis > 0 && (
        <div style={{ position: "absolute", left: 470, top: 640, opacity: memVis }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px", borderRadius: 16, background: "rgba(20,24,33,0.95)", border: "3px solid #2A3140" }}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 22, color: C.gris }}>CABEZA</div>
            <div style={{ width: 160, height: 18, borderRadius: 9, background: "#2A3140", overflow: "hidden" }}>
              <div style={{ width: `${Math.min(100, mem * 100 + 2)}%`, height: "100%", background: C.acento }} />
            </div>
          </div>
        </div>
      )}
      <E x={390} y={1350} t={t} at={T.agobiarse - 0.15} out={T.n2} entra="arriba" sale="fade" dist={100}>
        <Sello14 texto="SIN AGOBIARSE" size={38} rot={-3} relleno />
      </E>

      {/* ── NIVEL 2: entra una comanda ── */}
      <E x={330} y={700} t={t} at={T.n2 - 0.05} out={T.n3} entra="abajo" sale="arriba" dist={120} dur={0.4}>
        <Sello14 texto="NIVEL 2" size={40} rot={-5} relleno />
      </E>
      {t > T.entra - 0.1 && t < T.abre3 + 0.3 && (
        <div style={{ position: "absolute", left: comandaX, top: 780, opacity: 1 - r(t, T.abre3 - 0.2, T.abre3 + 0.2), transform: `rotate(${4 + Math.sin(t * 3) * 2}deg)`, transformOrigin: "50% 0" }}>
          <div style={{ transform: "translateX(-50%)" }}>
            <Comanda w={250} lineas={["MESA 4", "2x MENÚ"]} />
          </div>
        </div>
      )}
      <Trazo d={`M760 900 C600 760 300 700 ${XL(0) + 10} 760`} p={r(t, T.encaja - 0.1, T.encaja + 0.4, IO) * (1 - r(t, T.abre2, T.abre2 + 0.25))} w={1080} h={1920} ancho={7} color={C.acento} style={{ left: 0, top: 0 }} />
      <E x={540} y={1170} t={t} at={T.abre2 - 0.1} out={T.abre3 + 0.05} entra="zoom" sale="zoom" dist={0} dur={0.4}>
        <div style={{ transform: `rotate(${-2 + Math.sin(t * 1.5)}deg)` }}>
          <Recetario s={380} t={t} abre={libro} titulo="MENÚ DEL DÍA" color={CREMA} receta={RECETA} lineas={r(t, T.lee2, T.entera + 0.2)} />
        </div>
      </E>
      {/* «si la receta lo pide»: la última línea se ilumina */}
      <E x={760} y={1370} t={t} at={T.pide - 0.1} out={T.abre3 + 0.05} entra="izq" sale="fade" dist={120}>
        <div style={{ padding: "8px 20px", borderRadius: 14, background: C.acento, border: `4px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 30, color: INK }}>LO PIDE LA RECETA</div>
      </E>
      <E x={540} y={1410} t={t} at={T.entera - 0.1} out={T.n3 + 0.2} entra="arriba" sale="fade" dist={100}>
        <Sello14 texto="RECETA ENTERA" size={38} rot={-2} relleno />
      </E>

      {/* ── NIVEL 3: el cajón ── */}
      <E x={230} y={1105} t={t} at={T.n3 - 0.05} out={T.llega - 0.2} entra="abajo" sale="arriba" dist={120} dur={0.4}>
        <Sello14 texto="NIVEL 3" size={40} rot={-5} relleno />
      </E>
      <E x={140} y={1290} t={t} at={T.saca - 0.05} out={T.llega} entra="abajo" dist={200} rot={-8}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Recurso s={130} tipo="esquema" />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 24, color: C.texto }}>PLANTILLA</div>
        </div>
      </E>
      <E x={620} y={1290} t={t} at={T.saca + 0.15} out={T.llega} entra="abajo" dist={200} rot={7}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Recurso s={130} tipo="texto" />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 24, color: C.texto }}>EJEMPLO</div>
        </div>
      </E>
      {/* el programa sale del cajón, se pone en marcha y solo manda el resultado */}
      <E x={380 + tm.x} y={1270 + tm.y} t={t} at={T.programa - 0.15} entra="abajo" dist={260} dur={0.5} rot={tm.rot}>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Programa s={170} />
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.acento }}>escandallo.py</div>
          <div style={{ position: "absolute", right: -60, top: -50, opacity: marcha, transform: `scale(${0.5 + 0.5 * marcha})` }}>
            <Engranajes s={110} t={t * 3} />
          </div>
        </div>
      </E>
      {t > T.llega - 0.15 && (
        <div style={{ position: "absolute", left: 380 + (700 - 380) * nota, top: 1180 - 150 * nota - Math.sin(nota * Math.PI) * 140, width: 0, height: 0 }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${-10 + 14 * nota}deg) scale(${0.5 + 0.5 * r(t, T.llega - 0.15, T.llega + 0.15, BACK)})` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderRadius: 16, background: CREMA, border: `5px solid ${INK}`, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)" }}>
              <Pegatina s={44} tipo="check" p={r(t, T.resultado - 0.1, T.resultado + 0.2)} />
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.2 }}>
                RESULTADO
                <br />
                <span style={{ color: CORAL }}>24 raciones</span>
              </div>
            </div>
          </div>
        </div>
      )}
      <E x={560} y={830} t={t} at={T.resultado - 0.1} entra="abajo" dist={140}>
        <Sello14 texto="SOLO LE LLEGA EL RESULTADO" size={38} rot={-2} relleno />
      </E>
      <E x={150} y={1060} t={t} at={T.marcha - 0.05} entra="zoom" dist={0} dur={0.35} rot={(t - T.marcha) * 50}>
        <Chispa s={60} />
      </E>
    </Escena>
  );
};

export const eventosCocina15 = (L: Linea): Evento[] => {
  const T = tK(L);
  return [
    lib(CL + "Click suave 05.wav", T.como, 0.3, "¿Y CÓMO LA USA?"),
    lib(UIx + "Ventana 29.wav", T.vamonos, 0.3, "fachada del restaurante"),
    lib(ZO + "Woosh largo 07.wav", T.restaurante + 0.3, 0.3, "entramos por la puerta a la cocina"),
    lib(CL + "Pop up SFX.wav", T.claudeEs, 0.3, "entra el cocinero"),
    lib(VA + "Golpe 14.wav", T.cocinero + 0.15, 0.34, "CLAUDE = COCINERO"),
    lib(CL + "Tick 08.wav", T.recetarios, 0.3, "caen los recetarios en la balda"),
    lib(VA + "Golpe 16.wav", T.n1 + 0.15, 0.34, "NIVEL 1"),
    lib(ZO + "Woosh largo 02.wav", T.lee - 0.05, 0.25, "zoom a los lomos"),
    lib(CL + "Resaltador highlighter Sound Effect.wav", T.lomos, 0.28, "el escáner recorre los lomos", 1.2),
    lib(UIx + "Ventana 05.wav", T.nombre, 0.28, "ficha: nombre y descripción"),
    lib(UIx + "Scroll 02.wav", T.muchos, 0.3, "segunda balda llena"),
    lib(DE + "Destello 10.wav", T.agobiarse, 0.28, "SIN AGOBIARSE"),
    lib(VA + "Golpe 18.wav", T.n2 + 0.15, 0.34, "NIVEL 2"),
    lib(W1 + "Woosh rapido 20.wav", T.entra + 0.15, 0.24, "entra la comanda"),
    lib(CL + "Subrayado rotulador.wav", T.encaja, 0.3, "línea de la comanda al recetario", 0.8),
    lib(UIx + "Ventana 08.wav", T.abre2 + 0.1, 0.32, "se abre el recetario"),
    lib(CL + "Bolígrafo.wav", T.lee2 + 0.1, 0.28, "se lee la receta", 1.2),
    lib(DE + "Destello 11.wav", T.entera, 0.28, "RECETA ENTERA"),
    lib(VA + "Golpe 19.wav", T.n3 + 0.15, 0.34, "NIVEL 3"),
    lib(ZO + "Woosh largo 05.wav", T.abre3, 0.25, "cámara baja al cajón"),
    lib(UIx + "Switch 03.wav", T.cajon + 0.1, 0.34, "se abre el cajón"),
    lib(UIx + "Ventana 10.wav", T.saca, 0.28, "plantilla y ejemplo"),
    lib(UIx + "Ventana 11.wav", T.programa, 0.3, "sale el programa"),
    lib(GLITCH, T.marcha, 0.24, "el programa se pone en marcha", 1.2),
    lib(UIx + "Hover 04.wav", T.llega, 0.32, "la nota vuela al cocinero"),
    lib(DE + "Notificacion digital 06.wav", T.resultado, 0.32, "solo el resultado"),
  ];
};
