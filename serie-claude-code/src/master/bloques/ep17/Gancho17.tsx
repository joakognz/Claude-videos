/**
 * EP.17 · gancho (escenas «gancho» y «arranque»). Composición propia:
 *   A · «Esta skill tiene 5 estrellas y hace su trabajo perfecto»: cae la ficha, las estrellas saltan una a una,
 *       llueven reseñas contestadas y sello verde PERFECTO
 *   B · «El problema es lo que hace…»: latigazo; titular rojo y unas gafas (tú) que miran hacia otro lado
 *   C · «…cuando no miras»: la ficha se da la vuelta (cara oscura, bicho, tus clientes que se escapan) y la pantalla
 *       se cierra como un párpado
 *   D · «Episodio 17 de 50»: el párpado se abre a la rejilla (17 naranjas); «el caso de Lucía» (casa rural) y
 *       «HISTORIA INVENTADA» / «ATAQUE REAL»
 */
import React from "react";
import { Bicho, CasaRural, Chispa, Gafas, INK, ROJO, VERDE } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, UI } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { FichaMercado, RejillaEpisodio } from "./comun17";

const G = "gancho";
const A = "arranque";
const tG = (L: Linea) => ({
  esta: L.ini(G), tiene: L.en(G, "tiene"), estrellas: L.en(G, "estrellas"), trabajo: L.en(G, "trabajo"), perfecto: L.en(G, "perfecto."),
  problema: L.en(G, "problema"), es: L.en(G, "es"), hace: L.en(G, "hace", 1), cuando: L.en(G, "cuando"), no: L.en(G, "no"), miras: L.en(G, "miras."),
  te: L.en(A, "Te"), caso: L.en(A, "caso"), lucia: L.en(A, "Lucía."),
  ep: L.ini(A), n17: L.en(A, "17"), n50: L.en(A, "50."), master: L.en(A, "Máster"), historia: L.en(A, "historia"), inventada: L.en(A, "inventada."),
  ataque: L.en(A, "ataque,"), fin: L.fin(A),
});

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);

const RESENAS = [
  { n: "Marta", txt: "¡Gracias, Marta! Volved cuando queráis 🌿" },
  { n: "Jorge", txt: "Jorge, qué alegría leerte. ¡Os esperamos!" },
  { n: "Ana", txt: "¡Mil gracias, Ana! La chimenea os espera." },
  { n: "Luis", txt: "Luis, gracias por la reseña. ¡Un abrazo!" },
];

const CLIENTES = ["Marta · 600 12…", "Jorge · jorge@…", "Ana · 611 45…", "Luis · luis@…", "Sara · 622 98…"];

export const Gancho17: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tG(L);
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1100, z: 1.15 },
    { t: T.tiene - 0.1, x: 540, y: 1100, z: 1.0, d: 0.4 },
    { t: T.problema - 0.3, x: 1700, y: 1100, z: 1.0, d: 0.45 },
    { t: T.cuando - 0.3, x: 1700, y: 2300, z: 1.05, d: 0.4 },
    { t: T.no, x: 1700, y: 2300, z: 1.25, d: 0.5 },
    { t: T.ep - 0.3, x: 540, y: 2300, z: 1.0, d: 0.5 },
    { t: T.historia - 0.15, x: 540, y: 2380, z: 1.0, d: 0.4 },
  ];
  const kicks: [number, number, number][] = [[T.problema - 0.3, 0.45, 4], [T.cuando - 0.3, 0.4, -4], [T.ep - 0.3, 0.5, 3]];
  const inclina = kicks.reduce((s, [a, d, k]) => s + k * golpe(t, a, a + d), 0);
  const sh = [tiembla(t, T.perfecto, T.perfecto + 0.3, 7), tiembla(t, T.no, T.no + 0.5, 14), tiembla(t, T.ataque, T.ataque + 0.4, 10)]
    .reduce((s, k) => ({ x: s.x + k.x, y: s.y + k.y }), { x: 0, y: 0 });
  const instalada = r(t, T.tiene, T.tiene + 0.4);
  // la vuelta de la ficha
  const vuelta = r(t, T.cuando - 0.25, T.cuando + 0.15, IO);
  const oscura = vuelta > 0.5 ? 1 : 0;
  const rojo = r(t, T.cuando, T.no) * (1 - r(t, T.ep - 0.3, T.ep));
  // el párpado: se cierra con «no miras» y se abre con «Episodio»
  const parpado = r(t, T.no - 0.05, T.miras + 0.25, IO) * (1 - r(t, T.ep - 0.4, T.ep - 0.05, IO));
  return (
    <>
      <Escena t={t} tomas={tomas}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "1080px 1700px", transform: `translate(${sh.x}px, ${sh.y}px) rotate(${inclina}deg)` }}>
          {/* ═══ A · cinco estrellas y trabajo perfecto ═══ */}
          <E x={540} y={1000} t={t} at={T.esta - 0.02} out={T.problema - 0.35} entra="zoom" sale="izq" dist={0} dur={0.35}>
            <div style={{ transform: `rotate(${-3 + Math.sin(t * 2) * 1.5}deg)` }}>
              <FichaMercado w={660} t={t} nombre="resenas-pro" instalada={instalada} />
            </div>
          </E>
          {/* las cinco estrellas saltan una a una */}
          {Array.from({ length: 5 }).map((_, i) => {
            const at = T.estrellas - 0.25 + i * 0.1;
            const p = r(t, at, at + 0.3, BACK);
            const q = r(t, T.problema - 0.35, T.problema - 0.05, IN);
            if (t < at || q >= 1) return null;
            return (
              <div key={i} style={{ position: "absolute", left: 300 + i * 120 - 900 * q, top: 690 - 30 * golpe(t, at, at + 0.35), transform: `translate(-50%, -50%) scale(${p}) rotate(${(i - 2) * 8}deg)`, fontSize: 110, color: "#F4C152", textShadow: `5px 7px 0 ${INK}, 0 0 30px rgba(244,193,82,0.6)` }}>★</div>
            );
          })}
          {RESENAS.map((rs, i) => {
            const at = T.trabajo - 0.15 + i * 0.16;
            const p = r(t, at, at + 0.35, BACK);
            const q = r(t, T.problema - 0.35 + i * 0.03, T.problema, IN);
            if (t < at || q >= 1) return null;
            const lado = i % 2 ? 1 : -1;
            return (
              <div key={i} style={{ position: "absolute", left: 540 + lado * 150 - 900 * q, top: 1330 + i * 80, width: 0, height: 0, opacity: Math.min(1, p * 2) }}>
                <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${p}) rotate(${lado * 3}deg)`, display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderRadius: 20, background: "#FFFDF6", border: `4px solid ${INK}`, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>
                  <div style={{ color: "#F4B400", fontSize: 26 }}>★★★★★</div>
                  <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: INK }}>{rs.txt}</div>
                </div>
              </div>
            );
          })}
          <E x={790} y={830} t={t} at={T.perfecto - 0.05} out={T.problema - 0.35} entra="zoom" sale="izq" dist={0} dur={0.3}>
            <div style={{ padding: "12px 30px", borderRadius: 16, border: `7px solid ${VERDE}`, background: "rgba(91,185,140,0.18)", fontFamily: FT, fontWeight: 800, fontSize: 56, color: VERDE, transform: "rotate(-8deg)" }}>PERFECTO</div>
          </E>

          {/* ═══ B · el problema ═══ */}
          <E x={1700} y={900} t={t} at={T.problema - 0.1} out={T.cuando - 0.35} entra="der" sale="arriba" dist={500}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 96, color: ROJO, textShadow: "0 0 40px rgba(229,72,77,0.5)" }}>EL PROBLEMA</div>
          </E>
          <E x={1700} y={1030} t={t} at={T.es - 0.05} out={T.cuando - 0.35} entra="arriba" sale="arriba" dist={150}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 58, color: C.texto }}>ES LO QUE HACE…</div>
          </E>
          <E x={1700} y={1340} t={t} at={T.es} out={T.cuando - 0.35} entra="abajo" sale="arriba" dist={300}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{ transform: `rotate(${-10 * r(t, T.hace, T.hace + 0.3, BACK)}deg)` }}>
                <Gafas s={340} t={t} mira={{ x: -1 * r(t, T.hace - 0.1, T.hace + 0.2), y: -0.3 * r(t, T.hace - 0.1, T.hace + 0.2) }} />
              </div>
              <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 34, color: C.gris, opacity: r(t, T.hace, T.hace + 0.2) }}>(tú, mirando a otro lado)</div>
            </div>
          </E>

          {/* ═══ C · cuando no miras: la ficha se da la vuelta ═══ */}
          <div style={{ position: "absolute", left: 600, top: 1600, width: 2200, height: 1400, background: `radial-gradient(closest-side, rgba(229,72,77,${0.35 + 0.1 * Math.sin(t * 14)}), rgba(229,72,77,0))`, opacity: rojo }} />
          <E x={1700} y={2260} t={t} at={T.cuando - 0.3} out={T.ep - 0.15} entra="arriba" sale="izq" dist={600}>
            <div style={{ transform: `perspective(1600px) rotateY(${180 * vuelta}deg)` }}>
              <div style={{ transform: oscura ? "scaleX(-1)" : undefined, position: "relative" }}>
                <FichaMercado w={640} t={t} nombre={oscura ? "resenas-pr0" : "resenas-pro"} letra={oscura ? 10 : -1} instalada={1} oscura={oscura} autor={oscura ? "por ???" : "por usuario-anónimo"} />
                {oscura > 0 && (
                  <div style={{ position: "absolute", left: 420, top: -130, transform: `scale(${r(t, T.cuando, T.cuando + 0.4, BACK)}) rotate(${Math.sin(t * 8) * 8}deg)` }}>
                    <Bicho s={220} t={t} mira={{ x: 0.6, y: 0.4 }} />
                  </div>
                )}
              </div>
            </div>
          </E>
          {/* tus clientes se escapan por detrás */}
          {t > T.cuando &&
            t < T.ep + 0.2 &&
            CLIENTES.map((c, i) => {
              const k = ((t - T.cuando) * 0.8 + i / CLIENTES.length) % 1;
              return (
                <div key={i} style={{ position: "absolute", left: 1980 + k * 420, top: 2380 - k * 520 + Math.sin(k * 8 + i) * 30, transform: `rotate(${-10 + k * 40}deg)`, opacity: Math.sin(k * Math.PI) }}>
                  <div style={{ padding: "8px 14px", borderRadius: 10, background: "#FFFDF6", border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 22, color: INK, whiteSpace: "nowrap" }}>👤 {c}</div>
                </div>
              );
            })}

          {/* ═══ D · Episodio 17 de 50 ═══ */}
          <RejillaEpisodio t={t} n={17} at={T.ep} numero={T.n17} cincuenta={T.n50} out={T.te - 0.2} cx={540} cy={2200} celda={72} />
          <E x={540} y={2730} t={t} at={T.master - 0.1} out={T.te - 0.2} entra="izq" sale="arriba" dist={400}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 30px 12px 14px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
              <LogoImg ep={ep} id="claude_code" s={60} />
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.texto }}>{tildes("MÁSTER DE CLAUDE CODE")}</div>
            </div>
          </E>
          {/* el caso de Lucía */}
          <E x={540} y={2280} t={t} at={T.te - 0.05} out={T.historia - 0.15} entra="zoom" sale="arriba" dist={0} dur={0.35}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <CasaRural s={330} t={t} cara="sonrisa" />
              <div style={{ padding: "10px 30px", borderRadius: 16, background: C.acento, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 48, color: INK, transform: `rotate(-3deg) scale(${r(t, T.lucia - 0.1, T.lucia + 0.25, BACK)})` }}>{tildes("EL CASO DE LUCÍA")}</div>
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
        <Flash t={t} at={T.cuando} dur={0.35} fuerza={0.5} />
        <Flash t={t} at={T.n17} dur={0.3} fuerza={0.35} />
      </Escena>
      {/* párpado: la pantalla se cierra como un ojo y deja una rendija roja */}
      {parpado > 0.001 && (() => {
        const ry = 1500 - 1470 * parpado;
        const m = `radial-gradient(ellipse 900px ${ry}px at 540px 1100px, transparent 97%, black 100%)`;
        return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, background: "#050608", WebkitMaskImage: m, maskImage: m }} />;
      })()}
    </>
  );
};

export const eventosGancho17 = (L: Linea): Evento[] => {
  const T = tG(L);
  return [
    lib(UIx + "Ventana 03.wav", T.esta + 0.05, 0.3, "cae la ficha del mercado"),
    lib(CL + "Tick 03.wav", T.estrellas - 0.2, 0.24, "estrella 1"),
    lib(CL + "Tick 07.wav", T.estrellas, 0.24, "estrella 3"),
    lib(CL + "Tick 02.wav", T.estrellas + 0.2, 0.26, "estrella 5"),
    lib(CL + "Pop up SFX.wav", T.trabajo - 0.1, 0.28, "reseñas contestadas"),
    lib(DE + "Notificacion digital 03.wav", T.perfecto, 0.3, "sello PERFECTO"),
    lib(W1 + "Loud Whip.wav", T.problema - 0.3, 0.32, "latigazo: el problema"),
    lib(VA + "Golpe 05.wav", T.problema, 0.3, "EL PROBLEMA"),
    lib(UIx + "Hover 03.wav", T.hace, 0.26, "las gafas miran a otro lado"),
    lib(GL + "Electric glitch.wav", T.cuando - 0.1, 0.34, "cara oscura"),
    lib(VA + "Deep Bass Hit 1.wav", T.no, 0.42, "se cierra el párpado"),
    lib(ZO + "Woosh largo 04.wav", T.ep - 0.3, 0.26, "se abre a la rejilla"),
    lib(CL + "8-bit Game digital typing.wav", T.ep + 0.2, 0.16, "se encienden las casillas", T.n17 - T.ep),
    lib(VA + "Golpe 13.wav", T.n17, 0.42, "casilla 17"),
    lib(CL + "Click suave 02.wav", T.n50, 0.28, "de 50"),
    lib(UIx + "Ventana 13.wav", T.master, 0.26, "máster"),
    lib(UIx + "Switch 04.wav", T.te, 0.28, "la casa de Lucía"),
    lib(VA + "Golpe 07.wav", T.historia, 0.32, "historia inventada"),
    lib(VA + "Boom 2.wav", T.ataque, 0.42, "ATAQUE REAL"),
  ];
};
