/**
 * EP.17 · gancho (escenas «gancho» y «arranque»). Composición propia:
 *   A · «Lucía instaló una skill…»: la ficha de mercado cae, el dedo pulsa INSTALAR, llueven reseñas con su respuesta
 *   B · «Tres semanas después»: calendario que se deshoja a toda velocidad (DÍA 1 → DÍA 21)
 *   C · «…para qué servía de verdad»: la ficha se da la vuelta: cara oscura, bicho y papeles que se escapan
 *   D · «Episodio 17 de 50»: rejilla de 50 casillas con 17 en naranja + «HISTORIA INVENTADA» / «ATAQUE REAL»
 */
import React from "react";
import { Bicho, Chispa, Dedo, INK, ROJO } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, UI, rand } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { FichaMercado, RejillaEpisodio } from "./comun17";

const G = "gancho";
const A = "arranque";
const tG = (L: Linea) => ({
  lucia: L.ini(G), instalo: L.en(G, "instaló"), skill: L.en(G, "skill"), respondia: L.en(G, "respondía"), resenas: L.en(G, "reseñas"),
  maravilla: L.en(G, "maravilla."), tres: L.en(G, "Tres"), semanas: L.en(G, "semanas"), despues: L.en(G, "después"), descubrio: L.en(G, "descubrió"),
  servia: L.en(G, "servía"), verdad: L.en(G, "verdad."),
  ep: L.ini(A), n17: L.en(A, "17"), n50: L.en(A, "50."), master: L.en(A, "Máster"), historia: L.en(A, "historia"), inventada: L.en(A, "inventada."),
  ataque: L.en(A, "ataque,"), no: L.en(A, "no."), fin: L.fin(A),
});

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);

const RESENAS = [
  { n: "Marta", txt: "¡Gracias, Marta! Volved cuando queráis 🌿" },
  { n: "Jorge", txt: "Jorge, qué alegría leerte. ¡Os esperamos!" },
  { n: "Ana", txt: "¡Mil gracias, Ana! La chimenea os espera." },
  { n: "Luis", txt: "Luis, gracias por la reseña. ¡Un abrazo!" },
];

export const Gancho17: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tG(L);
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1100, z: 1.15 },
    { t: T.instalo - 0.1, x: 540, y: 1100, z: 1.0, d: 0.4 },
    { t: T.tres - 0.3, x: 1700, y: 1100, z: 1.0, d: 0.45 },
    { t: T.descubrio - 0.25, x: 1700, y: 2300, z: 1.05, d: 0.45 },
    { t: T.verdad - 0.05, x: 1700, y: 2300, z: 1.2, d: 0.3 },
    { t: T.ep - 0.3, x: 540, y: 2300, z: 1.0, d: 0.5 },
    { t: T.historia - 0.15, x: 540, y: 2380, z: 1.0, d: 0.4 },
  ];
  const kicks: [number, number, number][] = [[T.tres - 0.3, 0.45, 4], [T.descubrio - 0.25, 0.45, -4], [T.ep - 0.3, 0.5, 3]];
  const inclina = kicks.reduce((s, [a, d, k]) => s + k * golpe(t, a, a + d), 0);
  const sh = [tiembla(t, T.instalo, T.instalo + 0.3, 7), tiembla(t, T.verdad, T.verdad + 0.5, 14), tiembla(t, T.ataque, T.ataque + 0.4, 10)]
    .reduce((s, k) => ({ x: s.x + k.x, y: s.y + k.y }), { x: 0, y: 0 });
  const pulsa = golpe(t, T.instalo, T.instalo + 0.25);
  const instalada = r(t, T.instalo + 0.1, T.skill + 0.5);
  // calendario
  const dia = Math.min(21, 1 + Math.floor(20 * r(t, T.tres, T.descubrio - 0.15, (x) => x)));
  // la vuelta de la ficha
  const vuelta = r(t, T.descubrio - 0.1, T.servia + 0.1, IO);
  const oscura = vuelta > 0.5 ? 1 : 0;
  const rojo = r(t, T.servia, T.verdad) * (1 - r(t, T.ep - 0.3, T.ep));
  return (
    <Escena t={t} tomas={tomas}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "1080px 1700px", transform: `translate(${sh.x}px, ${sh.y}px) rotate(${inclina}deg)` }}>
        {/* ═══ A · instala y llueven reseñas ═══ */}
        <E x={540} y={970} t={t} at={T.lucia - 0.02} out={T.tres - 0.2} entra="zoom" sale="izq" dist={0} dur={0.35}>
          <div style={{ transform: `rotate(${-3 + Math.sin(t * 2) * 1.5}deg)` }}>
            <FichaMercado w={640} t={t} nombre="resenas-pro" pulsa={pulsa} instalada={instalada} />
          </div>
        </E>
        {t > T.lucia + 0.2 && t < T.instalo + 0.5 && (
          <div style={{ position: "absolute", left: 640 + 200 * (1 - r(t, T.lucia + 0.2, T.instalo, IO)), top: 1170 + 200 * (1 - r(t, T.lucia + 0.2, T.instalo, IO)) + 16 * pulsa, opacity: 1 - r(t, T.instalo + 0.2, T.instalo + 0.5) }}>
            <Dedo s={130} />
          </div>
        )}
        {RESENAS.map((rs, i) => {
          const at = T.respondia - 0.1 + i * 0.32;
          const p = r(t, at, at + 0.4, BACK);
          const q = r(t, T.tres - 0.25 + i * 0.03, T.tres + 0.1, IN);
          if (t < at || q >= 1) return null;
          const lado = i % 2 ? 1 : -1;
          return (
            <div key={i} style={{ position: "absolute", left: 540 + lado * 160 - 900 * q, top: 1320 + i * 78, width: 0, height: 0, opacity: Math.min(1, p * 2) }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${p}) rotate(${lado * 3}deg)`, display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderRadius: 20, background: "#FFFDF6", border: `4px solid ${INK}`, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>
                <div style={{ color: "#F4B400", fontSize: 26 }}>★★★★★</div>
                <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: INK }}>{rs.txt}</div>
              </div>
            </div>
          );
        })}
        <E x={540} y={690} t={t} at={T.maravilla - 0.1} out={T.tres - 0.2} entra="arriba" sale="izq" dist={150}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 64, color: C.acento }}>DE MARAVILLA</div>
        </E>

        {/* ═══ B · tres semanas después ═══ */}
        <E x={1700} y={1080} t={t} at={T.tres - 0.25} out={T.descubrio - 0.2} entra="der" sale="arriba" dist={500}>
          <div style={{ position: "relative", width: 420, height: 440 }}>
            {/* hojas que vuelan */}
            {Array.from({ length: 6 }).map((_, i) => {
              const k = ((t - T.tres) * 5 + i / 6) % 1;
              if (t < T.tres) return null;
              return (
                <div key={i} style={{ position: "absolute", left: 30 + k * 500 * (i % 2 ? 1 : -1), top: 80 - k * 400, width: 360, height: 300, borderRadius: 24, background: "#FFFDF6", border: `5px solid ${INK}`, opacity: (1 - k) * 0.8, transform: `rotate(${k * 120 * (i % 2 ? 1 : -1)}deg)` }} />
              );
            })}
            <div style={{ position: "absolute", left: 30, top: 80, width: 360, height: 320, borderRadius: 24, background: "#FFFDF6", border: `6px solid ${INK}`, boxShadow: "8px 12px 0 rgba(0,0,0,0.45)", overflow: "hidden" }}>
              <div style={{ height: 80, background: C.acento, borderBottom: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 40, color: INK }}>{tildes("DÍA")}</div>
              <div style={{ textAlign: "center", fontFamily: FT, fontWeight: 800, fontSize: 170, lineHeight: "230px", color: INK }}>{dia}</div>
            </div>
            {[90, 330].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 60, width: 18, height: 50, borderRadius: 9, background: "#5E6B7E", border: `4px solid ${INK}` }} />)}
          </div>
        </E>
        <E x={1700} y={1500} t={t} at={T.semanas - 0.05} out={T.descubrio - 0.2} entra="arriba" sale="arriba" dist={150}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 72, color: C.texto }}>3 SEMANAS DESPUÉS…</div>
        </E>

        {/* ═══ C · la ficha se da la vuelta ═══ */}
        <div style={{ position: "absolute", left: 600, top: 1600, width: 2200, height: 1400, background: `radial-gradient(closest-side, rgba(229,72,77,${0.35 + 0.1 * Math.sin(t * 14)}), rgba(229,72,77,0))`, opacity: rojo }} />
        <E x={1700} y={2250} t={t} at={T.descubrio - 0.25} out={T.ep - 0.15} entra="arriba" sale="izq" dist={600}>
          <div style={{ transform: `perspective(1600px) rotateY(${180 * vuelta}deg)` }}>
            <div style={{ transform: oscura ? "scaleX(-1)" : undefined, position: "relative" }}>
              <FichaMercado w={640} t={t} nombre={oscura ? "resenas-pr0" : "resenas-pro"} letra={oscura ? 10 : -1} instalada={1} oscura={oscura} autor={oscura ? "por ???" : "por usuario-anónimo"} />
              {oscura > 0 && (
                <div style={{ position: "absolute", left: 420, top: -130, transform: `scale(${r(t, T.servia, T.servia + 0.4, BACK)}) rotate(${Math.sin(t * 8) * 8}deg)` }}>
                  <Bicho s={220} t={t} mira={{ x: -0.6, y: 0.4 }} />
                </div>
              )}
            </div>
          </div>
        </E>
        {/* papeles que se escapan */}
        {t > T.servia &&
          t < T.ep + 0.2 &&
          Array.from({ length: 9 }).map((_, i) => {
            const k = ((t - T.servia) * 0.9 + rand(i) * 0.8) % 1;
            return (
              <div key={i} style={{ position: "absolute", left: 1960 + k * 520 + rand(i + 4) * 60, top: 2330 - k * 380 + Math.sin(k * 9 + i) * 40, transform: `rotate(${k * 300 + i * 30}deg)`, opacity: Math.sin(k * Math.PI) }}>
                <div style={{ width: 90, height: 60, borderRadius: 6, background: "#FFFDF6", border: `3px solid ${INK}`, padding: 8, boxSizing: "border-box" }}>
                  {[0, 1, 2].map((l) => <div key={l} style={{ height: 6, marginBottom: 7, borderRadius: 3, background: "#C9BBA0", width: `${90 - l * 20}%` }} />)}
                </div>
              </div>
            );
          })}
        <E x={1700} y={1900} t={t} at={T.servia - 0.05} out={T.ep - 0.15} entra="zoom" sale="izq" dist={0} dur={0.3}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 54, color: ROJO, textShadow: `${6 * golpe(t, T.verdad, T.verdad + 0.4)}px 0 0 #5BC0FF, ${-6 * golpe(t, T.verdad, T.verdad + 0.4)}px 0 0 #F4C152` }}>{tildes("¿PARA QUÉ SERVÍA?")}</div>
        </E>

        {/* ═══ D · Episodio 17 de 50 ═══ */}
        <RejillaEpisodio t={t} n={17} at={T.ep} numero={T.n17} cincuenta={T.n50} out={T.historia - 0.2} cx={540} cy={2200} celda={72} />
        <E x={540} y={2730} t={t} at={T.master - 0.1} out={T.historia - 0.2} entra="izq" sale="arriba" dist={400}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 30px 12px 14px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
            <LogoImg ep={ep} id="claude_code" s={60} />
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.texto }}>{tildes("MÁSTER DE CLAUDE CODE")}</div>
          </div>
        </E>
        <E x={540} y={2220} t={t} at={T.historia - 0.05} entra="zoom" dist={0} dur={0.35}>
          <div style={{ transform: `scale(${respira(t, 0, 0.02)})` }}><Sello14 texto="HISTORIA INVENTADA" size={58} rot={-4} relleno /></div>
        </E>
        <E x={540} y={2470} t={t} at={T.ataque - 0.05} entra="zoom" dist={0} dur={0.3}>
          <div style={{ transform: `rotate(4deg) scale(${1 + 0.1 * golpe(t, T.ataque, T.ataque + 0.3)})` }}>
            <div style={{ padding: "16px 40px", borderRadius: 18, border: `8px solid ${ROJO}`, background: "rgba(229,72,77,0.18)", fontFamily: FT, fontWeight: 800, fontSize: 78, color: ROJO, boxShadow: "0 0 50px rgba(229,72,77,0.5)" }}>ATAQUE REAL</div>
          </div>
        </E>
        {t > T.ataque && t < T.ataque + 0.9 &&
          Array.from({ length: 10 }).map((_, i) => {
            const k = r(t, T.ataque, T.ataque + 0.7, OUT);
            const a = (i / 10) * Math.PI * 2;
            return (
              <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * (220 + 260 * k), top: 2470 + Math.sin(a) * (90 + 180 * k), opacity: 1 - r(t, T.ataque + 0.4, T.ataque + 0.9) }}>
                <Chispa s={44} color={i % 2 ? ROJO : "#F4C152"} />
              </div>
            );
          })}
      </div>
      <Flash t={t} at={0} dur={0.3} fuerza={0.5} />
      <Flash t={t} at={T.verdad} dur={0.4} fuerza={0.6} />
      <Flash t={t} at={T.n17} dur={0.3} fuerza={0.35} />
    </Escena>
  );
};

export const eventosGancho17 = (L: Linea): Evento[] => {
  const T = tG(L);
  return [
    lib(UIx + "Ventana 03.wav", T.lucia + 0.05, 0.3, "cae la ficha del mercado"),
    lib(CL + "Click 03.wav", T.instalo, 0.36, "pulsa INSTALAR"),
    lib(DE + "Notificacion digital 03.wav", T.skill + 0.3, 0.28, "instalada"),
    lib(CL + "Pop up SFX.wav", T.respondia, 0.28, "reseña 1"),
    lib(CL + "Tick 03.wav", T.respondia + 0.32, 0.26, "reseña 2"),
    lib(CL + "Tick 07.wav", T.respondia + 0.64, 0.26, "reseña 3"),
    lib(CL + "Tick 02.wav", T.respondia + 0.96, 0.26, "reseña 4"),
    lib(UIx + "Hover 03.wav", T.tres - 0.2, 0.3, "latigazo al calendario"),
    lib(UIx + "Scroll 02.wav", T.tres + 0.1, 0.3, "se deshoja el calendario", 1.0),
    lib(W1 + "Loud Whip.wav", T.descubrio - 0.2, 0.32, "latigazo: la vuelta"),
    lib(GL + "Electric glitch.wav", T.servia, 0.36, "cara oscura"),
    lib(VA + "Deep Bass Hit 1.wav", T.verdad, 0.42, "de verdad"),
    lib(ZO + "Woosh largo 04.wav", T.ep - 0.25, 0.26, "a la rejilla"),
    lib(CL + "8-bit Game digital typing.wav", T.ep + 0.2, 0.16, "se encienden las casillas", T.n17 - T.ep),
    lib(VA + "Golpe 13.wav", T.n17, 0.42, "casilla 17"),
    lib(CL + "Click suave 02.wav", T.n50, 0.28, "de 50"),
    lib(UIx + "Ventana 13.wav", T.master, 0.26, "máster"),
    lib(VA + "Golpe 07.wav", T.historia, 0.32, "historia inventada"),
    lib(VA + "Boom 2.wav", T.ataque, 0.42, "ATAQUE REAL"),
  ];
};
