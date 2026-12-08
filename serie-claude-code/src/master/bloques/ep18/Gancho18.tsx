/**
 * EP.18 · gancho (escenas «gancho» y «arranque»):
 *   A · el felpudo «BIENVENIDO» cae con polvo, se levanta y debajo brilla la llave sk-ant-…FICTICIA
 *   B · latigazo al código: la llave vuela y se clava en una línea de config.js; ojos que miran en la oscuridad
 *   C · «Episodio 18 de 50»: rejilla de 50 casillas con 18 en naranja + máster
 */
import React from "react";
import { Chispa, Felpudo, INK, Llave, ROJO } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { E, FT, IN, IO, OUT, Flash, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, MONO, rand } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { CL, DE, GL, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { RejillaEpisodio } from "../ep17/comun17";

const G = "gancho";
const A = "arranque";
const tG = (L: Linea) => ({
  dejarias: L.ini(G), llave: L.en(G, "llave"), negocio: L.en(G, "negocio"), debajo: L.en(G, "debajo"), felpudo: L.en(G, "felpudo?"),
  eso: L.en(G, "Eso"), haces: L.en(G, "haces"), pegas: L.en(G, "pegas"), clave: L.en(G, "clave"), dentro: L.en(G, "dentro"), codigo: L.en(G, "código."),
  ep: L.ini(A), n18: L.en(A, "18"), n50: L.en(A, "50."), master: L.en(A, "Máster"), fin: L.fin(A),
});

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);
const ORO = "#F4C152";

export const Gancho18: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tG(L);
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1100, z: 1.25 },
    { t: T.debajo - 0.1, x: 540, y: 1120, z: 1.08, d: 0.4 },
    { t: T.eso - 0.3, x: 1700, y: 1100, z: 1.0, d: 0.45 },
    { t: T.codigo - 0.1, x: 1700, y: 1100, z: 1.14, d: 0.35 },
    { t: T.ep - 0.3, x: 540, y: 2300, z: 1.0, d: 0.5 },
  ];
  const kicks: [number, number, number][] = [[T.eso - 0.3, 0.45, -4], [T.ep - 0.3, 0.5, 3]];
  const inclina = kicks.reduce((s, [a, d, k]) => s + k * golpe(t, a, a + d), 0);
  const cae = r(t, -0.05, 0.3, IN);
  const sh = [tiembla(t, 0.3, 0.7, 12), tiembla(t, T.codigo, T.codigo + 0.4, 9)].reduce((s, k) => ({ x: s.x + k.x, y: s.y + k.y }), { x: 0, y: 0 });
  const levanta = r(t, T.debajo - 0.1, T.felpudo + 0.3, IO);
  // la llave vuela del felpudo (540,1150) a la línea del código (1880, 1080)
  const vuela = r(t, T.pegas - 0.35, T.clave + 0.1, IO);
  const kx = 540 + (1880 - 540) * vuela;
  const ky = 1150 + (1060 - 1150) * vuela - Math.sin(vuela * Math.PI) * 260;
  const linea = 'const CLAVE = "sk-ant-FICTICIA-123";';
  const nLin = Math.round(linea.length * r(t, T.pegas, T.dentro + 0.2, (x) => x));
  const ojos = r(t, T.codigo - 0.1, T.codigo + 0.3) * (1 - r(t, T.ep - 0.4, T.ep - 0.1));
  return (
    <Escena t={t} tomas={tomas}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "1080px 1600px", transform: `translate(${sh.x}px, ${sh.y}px) rotate(${inclina}deg)` }}>
        {/* ═══ A · el felpudo ═══ */}
        <div style={{ position: "absolute", left: 540, top: 1150 - 700 * (1 - cae), width: 0, height: 0, opacity: 1 - r(t, T.eso - 0.1, T.eso + 0.3) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${(1 - cae) * -12}deg) scale(${1 + 0.06 * golpe(t, 0.28, 0.5)})` }}>
            <Felpudo w={760} t={t} levanta={levanta}>
              <div style={{ position: "relative", width: 300, height: 220, opacity: vuela > 0.02 ? 0 : 1 }}>
                <div style={{ position: "absolute", left: 40, top: 30, transform: `rotate(-18deg) scale(${0.7 + 0.3 * levanta})`, filter: `drop-shadow(0 0 ${40 * levanta}px ${ORO})` }}>
                  <Llave s={200} t={t} cara="o" />
                </div>
                <div style={{ position: "absolute", left: 120, top: 150, padding: "6px 12px", borderRadius: 10, background: "#FFFDF6", border: `4px solid ${INK}`, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: INK, transform: "rotate(6deg)", opacity: levanta }}>sk-ant-…FICTICIA</div>
              </div>
            </Felpudo>
          </div>
        </div>
        {/* polvo al caer */}
        {t > 0.25 && t < 1.1 &&
          Array.from({ length: 10 }).map((_, i) => {
            const k = r(t, 0.28, 1.0, OUT);
            const lado = i % 2 ? 1 : -1;
            return <div key={i} style={{ position: "absolute", left: 540 + lado * (300 + 200 * k) + rand(i) * 40, top: 1330 - 60 * k * rand(i + 3), width: 50 + 40 * rand(i + 7), height: 50 + 40 * rand(i + 7), borderRadius: "50%", background: "#C8B08A", opacity: 0.6 * (1 - k) }} />;
          })}
        {t > T.felpudo - 0.1 && t < T.eso &&
          Array.from({ length: 8 }).map((_, i) => {
            const k = r(t, T.felpudo - 0.1, T.felpudo + 0.6, OUT);
            const a = (i / 8) * Math.PI * 2;
            return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * 260 * k, top: 1120 + Math.sin(a) * 160 * k, opacity: 1 - k }}><Chispa s={44} color={ORO} /></div>;
          })}
        <E x={540} y={720} t={t} at={T.dejarias + 0.1} out={T.eso - 0.1} entra="arriba" sale="izq" dist={150}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 70, color: C.texto }}>{tildes("¿AQUÍ?")}</div>
        </E>

        {/* ═══ B · al código ═══ */}
        <E x={1700} y={1080} t={t} at={T.eso - 0.3} out={T.ep - 0.2} entra="der" sale="izq" dist={600}>
          <div style={{ width: 900, borderRadius: 26, background: "#181B22", border: "4px solid #2A3140", overflow: "hidden", boxShadow: "10px 16px 0 rgba(0,0,0,0.45)", whiteSpace: "normal" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", background: "#11141A", borderBottom: "3px solid #2A3140" }}>
              <LogoImg ep={ep} id="vscode" s={36} />
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#C9CED8" }}>config.js</div>
            </div>
            <div style={{ padding: "18px 24px", fontFamily: MONO, fontWeight: 700, fontSize: 33, lineHeight: 1.7, color: "#C9CED8" }}>
              <div style={{ color: "#6B7385" }}>// Pisos, reservas, correos…</div>
              <div style={{ position: "relative", background: `rgba(229,72,77,${0.22 * r(t, T.dentro, T.dentro + 0.3)})`, borderRadius: 8, margin: "0 -10px", padding: "0 10px", whiteSpace: "nowrap" }}>
                {linea.slice(0, nLin).split('"').map((p, i) => <span key={i} style={{ color: i === 1 ? ORO : undefined }}>{i > 0 ? '"' : ""}{p}</span>)}
                <span style={{ opacity: Math.floor(t * 3) % 2 }}>|</span>
              </div>
              <div>enviarCorreo(CLAVE, visita);</div>
              <div>escribirAnuncio(CLAVE, piso);</div>
            </div>
          </div>
        </E>
        {vuela > 0.01 && vuela < 1 && (
          <div style={{ position: "absolute", left: kx - 80, top: ky - 80, transform: `rotate(${-18 + 360 * vuela}deg)`, filter: `drop-shadow(0 0 30px ${ORO})` }}>
            <Llave s={160} t={t} cara="o" />
          </div>
        )}
        {vuela >= 1 && t < T.ep && (
          <div style={{ position: "absolute", left: 2040, top: 1000, transform: `rotate(${Math.sin(t * 10) * 6}deg) scale(${respira(t, 0, 0.05)})` }}>
            <Llave s={110} t={t} cara="mueca" />
          </div>
        )}
        {/* ojos en la oscuridad */}
        {[{ x: 1290, y: 760 }, { x: 2130, y: 800 }, { x: 1350, y: 1480 }, { x: 2090, y: 1440 }].map((o, i) => {
          const parp = Math.sin(t * 3 + i * 2) > 0.95 ? 0.15 : 1;
          return (
            <div key={i} style={{ position: "absolute", left: o.x, top: o.y, opacity: ojos * r(t, T.codigo - 0.1 + i * 0.08, T.codigo + 0.2 + i * 0.08), display: "flex", gap: 22 }}>
              {[0, 1].map((k) => <div key={k} style={{ width: 34, height: 34 * parp, borderRadius: "50%", background: "#FFE9A8", boxShadow: "0 0 24px #FFE9A8" }} />)}
            </div>
          );
        })}
        <E x={1700} y={1540} t={t} at={T.dentro - 0.05} out={T.ep - 0.2} entra="zoom" sale="izq" dist={0} dur={0.3}>
          <div style={{ padding: "14px 30px", borderRadius: 18, border: `7px solid ${ROJO}`, background: "rgba(229,72,77,0.18)", fontFamily: FT, fontWeight: 800, fontSize: 48, color: ROJO, transform: "rotate(-4deg)" }}>{tildes("LA LLAVE, EN EL CÓDIGO")}</div>
        </E>

        {/* ═══ C · Episodio 18 de 50 ═══ */}
        <RejillaEpisodio t={t} n={18} at={T.ep} numero={T.n18} cincuenta={T.n50} out={T.fin + 0.6} cx={540} cy={2200} celda={72} />
        <E x={540} y={2730} t={t} at={T.master - 0.1} entra="izq" dist={400}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 30px 12px 14px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
            <LogoImg ep={ep} id="claude_code" s={60} />
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.texto }}>{tildes("MÁSTER DE CLAUDE CODE")}</div>
          </div>
        </E>
      </div>
      <Flash t={t} at={0.28} dur={0.35} fuerza={0.6} />
      <Flash t={t} at={T.felpudo} dur={0.35} fuerza={0.4} />
      <Flash t={t} at={T.n18} dur={0.3} fuerza={0.35} />
    </Escena>
  );
};

export const eventosGancho18 = (L: Linea): Evento[] => {
  const T = tG(L);
  return [
    lib(VA + "Boom 3.wav", 0.28, 0.42, "cae el felpudo"),
    lib(UIx + "Hover 03.wav", T.debajo - 0.1, 0.3, "se levanta el felpudo"),
    lib(DE + "Destello 11.wav", T.felpudo, 0.32, "brilla la llave"),
    lib(W1 + "Loud Whip.wav", T.eso - 0.2, 0.32, "latigazo al código"),
    lib(CL + "Type Digital SFX.wav", T.pegas, 0.2, "se teclea la clave", 1.0),
    lib(VA + "Golpe 13.wav", T.clave + 0.1, 0.36, "la llave se clava"),
    lib(GL + "Glitch 04.wav", T.codigo, 0.32, "ojos en la oscuridad"),
    lib(ZO + "Woosh largo 04.wav", T.ep - 0.25, 0.26, "a la rejilla"),
    lib(CL + "8-bit Game digital typing.wav", T.ep + 0.2, 0.16, "se encienden las casillas", T.n18 - T.ep),
    lib(VA + "Golpe 10.wav", T.n18, 0.42, "casilla 18"),
    lib(CL + "Click suave 02.wav", T.n50, 0.28, "de 50"),
    lib(UIx + "Ventana 13.wav", T.master, 0.26, "máster"),
  ];
};
