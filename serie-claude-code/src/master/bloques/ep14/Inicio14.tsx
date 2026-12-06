/**
 * EP.14 · Inicio del módulo 2. Bloques ep14_votado (contador → MÓDULO 2 → sobre de gala → SEGURIDAD),
 * ep14_cifras (la historia real con el resultado y la cámara recorriendo cada fila), ep14_eleccion (el camino que se
 * salta la seguridad) y ep14_regla (nada es 100 % seguro → reducir riesgos, no milagros).
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { Escena } from "../../componentes/Escena";
import { Aviso, Bloque, Bolita, Chispa, Corona, Escudo, INK, Medidor, Pegatina, Precio, SobreGala, Varita } from "../../componentes/ep14/Iconos14";
import { BACK, E, FT, Flash, IN, IO, OUT, Titular, Trazo, r, respira, tiembla, tildes } from "../../componentes/ep14/Mov14";
import { C, MONO, UI } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";

const W1 = "01 Woosh - transiciones/";
const ZO = "01 Woosh - transiciones/Largos (zooms)/";
const CL = "02 Clicks - textos/";
const DE = "04 Destellos y notificaciones/";
const FO = "05 Fotos - flash y shutter/";
const VA = "06 Varios/";
const UIx = "06 Varios/Interfaz y ventanas/";

/** Sello del módulo 2: caja coral con texto, entra con slide y un golpe de escala. */
export const Sello14: React.FC<{ texto: string; size?: number; rot?: number; relleno?: boolean }> = ({ texto, size = 44, rot = -4, relleno = false }) => (
  <div style={{ transform: `rotate(${rot}deg)`, padding: `${size * 0.2}px ${size * 0.45}px`, borderRadius: size * 0.22, border: `${Math.max(4, size * 0.09)}px solid ${C.acento}`, background: relleno ? C.acento : "rgba(11,13,18,0.85)", color: relleno ? INK : C.acento, fontFamily: FT, fontWeight: 800, fontSize: size, letterSpacing: 1, whiteSpace: "nowrap", boxShadow: `0 0 34px rgba(217,119,87,0.35)` }}>
    {tildes(texto)}
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 1 · HABÉIS VOTADO → 199 → MÓDULO 2 → … SEGURIDAD
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const V = "votado";
const S = "seguridad";
const tV = (L: Linea) => ({
  habeis: L.ini(V), votado: L.en(V, "votado."), n199: L.en(V, "199"), votos: L.en(V, "votos."), y: L.en(V, "Y"),
  modulo: L.en(V, "módulo"), dos: L.en(V, "2"), master: L.en(V, "Máster"), claude: L.en(V, "Claude"), va: L.en(V, "va"), ser: L.en(V, "ser…"),
  seg: L.ini(S), finSeg: L.fin(S),
});

/** Columna de dígitos que rueda (pos continua: 0..10). */
const Rodillo: React.FC<{ pos: number; size: number }> = ({ pos, size }) => {
  const h = size * 1.05;
  const p = ((pos % 10) + 10) % 10;
  return (
    <div style={{ width: size * 0.7, height: h, overflow: "hidden", position: "relative", borderRadius: size * 0.08, background: "#141821", border: `4px solid #2A3140` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-p * h}px)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => (
          <div key={i} style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: size * 0.82, color: C.texto }}>{d}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 3, background: "rgba(0,0,0,0.5)" }} />
    </div>
  );
};

export const Votado14: React.FC<BloqueProps> = ({ t, ep, L }) => {
  const T = tV(L);
  const finCuenta = T.votos - 0.02;
  const v = 199 * r(t, T.n199 - 0.1, finCuenta, IO);
  const tomas: Toma[] = [
    { t: -1, x: 540, y: 1060, z: 1.0 },
    { t: T.y - 0.05, x: 540, y: 2200, z: 1.0, d: 0.8 },
    { t: T.seg - 0.04, x: 540, y: 2160, z: 1.14, d: 0.35 },
  ];
  const tm = tiembla(t, T.va + 0.45, T.seg, 7);
  const abre = r(t, T.seg - 0.02, T.seg + 0.22, OUT);
  const sube = r(t, T.seg + 0.08, T.seg + 0.55, OUT);
  const grande = r(t, T.seg + 0.45, T.seg + 0.8, BACK);
  const rayos = r(t, T.seg + 0.1, T.seg + 0.5, OUT);
  return (
    <Escena t={t} tomas={tomas}>
      {/* ── habéis votado + contador ── */}
      <Titular palabras={[{ w: "HABÉIS", at: T.habeis + 0.04 }]} x={540} y={720} t={t} size={118} out={T.y + 0.3} sale="arriba" modo="arriba" />
      <Titular palabras={[{ w: "VOTADO", at: T.votado, acento: true }]} x={540} y={850} t={t} size={118} out={T.y + 0.3} sale="arriba" modo="izq" />
      <E x={540} y={1150} t={t} at={T.n199 - 0.25} out={T.y + 0.35} entra="arriba" sale="arriba" dist={220}>
        <div style={{ display: "flex", gap: 18, transform: `scale(${1 + 0.06 * Math.sin(r(t, finCuenta, finCuenta + 0.3) * Math.PI)})` }}>
          <Rodillo pos={Math.min(1, v / 100)} size={260} />
          <Rodillo pos={Math.floor(v / 10) + Math.max(0, (v % 10) - 9)} size={260} />
          <Rodillo pos={v} size={260} />
        </div>
      </E>
      <E x={540} y={1400} t={t} at={T.votos - 0.05} out={T.y + 0.4} entra="izq" sale="arriba" dist={260}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 78, color: C.acento, letterSpacing: 6 }}>VOTOS</div>
      </E>

      {/* ── módulo 2 del máster ── */}
      <E x={540} y={1840} t={t} at={T.modulo - 0.08} out={T.va + 0.2} entra="izq" sale="arriba" dist={420}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 96, color: C.texto }}>MÓDULO</div>
          <div style={{ width: 140, height: 140, borderRadius: 34, background: C.acento, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 110, color: INK, transform: `rotate(${-6 + 6 * r(t, T.dos, T.dos + 0.4, OUT)}deg)` }}>2</div>
        </div>
      </E>
      <E x={540} y={2010} t={t} at={T.master - 0.08} out={T.va + 0.25} entra="arriba" sale="arriba" dist={160}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 34px 16px 20px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140" }}>
          <Img src={staticFile(ep.logos.claude_code)} style={{ width: 86, height: 86, objectFit: "contain" }} />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 38, color: C.texto }}>MÁSTER DE CLAUDE CODE</div>
        </div>
      </E>

      {/* ── el sobre ── */}
      <E x={540 + tm.x} y={2290 + tm.y} t={t} at={T.va - 0.05} entra="abajo" sale="fade" dist={700} dur={0.5} rot={tm.rot}>
        <div style={{ position: "relative" }}>
          {/* rayos detrás */}
          {rayos > 0 && (
            <svg width={1100} height={1100} viewBox="-550 -550 1100 1100" style={{ position: "absolute", left: 300 - 550, top: 100 - 550 - 260 * sube, opacity: 0.55 * rayos, transform: `rotate(${(t - T.seg) * 18}deg) scale(${0.5 + 0.5 * rayos})` }}>
              {Array.from({ length: 14 }).map((_, i) => (
                <path key={i} d="M0 0 L-38 -540 L38 -540 Z" fill={C.acento} opacity={0.35} transform={`rotate(${(i * 360) / 14})`} />
              ))}
            </svg>
          )}
          <SobreGala s={600} abre={abre}>
            <div style={{ position: "absolute", left: 300, top: 300, width: 0, height: 0 }}>
              <div style={{ position: "absolute", transform: `translate(-50%, -50%) translateY(${-400 * sube}px) scale(${0.8 + 0.3 * grande})`, padding: "26px 40px", borderRadius: 24, background: "#F6EEDC", border: `6px solid ${INK}`, boxShadow: "8px 12px 0 rgba(0,0,0,0.45)", opacity: sube > 0.02 ? 1 : 0 }}>
                <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#8A7F6E", textAlign: "center", letterSpacing: 3 }}>MÓDULO 2</div>
                <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 74, color: C.acento, letterSpacing: 1 }}>SEGURIDAD</div>
              </div>
            </div>
          </SobreGala>
        </div>
      </E>
      <E x={540} y={2610} t={t} at={T.seg + 0.5} entra="zoom" dist={0} dur={0.5}>
        <div style={{ transform: `scale(${respira(t, 0, 0.03)})` }}>
          <Escudo s={210} t={t} brillo={1 - r(t, T.seg + 0.5, T.seg + 1.2)} />
        </div>
      </E>
      <Flash t={t} at={T.seg} dur={0.55} fuerza={0.75} />
    </Escena>
  );
};

export const eventosVotado14 = (L: Linea): Evento[] => {
  const T = tV(L);
  return [
    lib(CL + "Pop up SFX.wav", T.habeis + 0.08, 0.3, "HABÉIS entra"),
    lib(CL + "Click 01.wav", T.votado, 0.35, "VOTADO entra"),
    lib(VA + "106 Counter_9.wav", T.n199 - 0.1, 0.22, "contador de votos rueda", T.votos - T.n199 + 0.1),
    lib(DE + "Destello 05.wav", T.votos, 0.35, "contador frena en 199"),
    lib(ZO + "Woosh largo 03.wav", T.y + 0.35, 0.3, "cámara baja al módulo 2"),
    lib(CL + "Tick 03.wav", T.modulo, 0.3, "MÓDULO 2 entra"),
    lib(UIx + "Ventana 13.wav", T.master, 0.3, "rótulo del máster"),
    lib(VA + "02 Riser.wav", T.seg - 0.05, 0.16, "tensión antes de Seguridad", 4),
    lib(VA + "Golpe 13.wav", T.va + 0.4, 0.4, "el sobre cae"),
    lib(VA + "04 Grand Hit B.wav", T.seg, 0.42, "el sobre se abre: SEGURIDAD", 2.4),
    lib(DE + "Destello 09.wav", T.seg + 0.55, 0.3, "aparece el escudo"),
  ];
};
export const silencioVotado14 = (L: Linea): [number, number][] => {
  const T = tV(L);
  return [[T.va, T.seg + 0.05]];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 2 · LAS CIFRAS (sobre la historia real)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CF = "cifras";
const FILAS = { seguridad: 963, apps: 1070, auto: 1176, web: 1282, escalar: 1388 };
const tC = (L: Linea) => ({
  n59: L.ini(CF), votos: L.en(CF, "votos."), apps: L.en(CF, "Apps"), quedado: L.en(CF, "quedado"), solo: L.en(CF, "solo"), n6: L.en(CF, "6."),
  auto: L.en(CF, "Automatizaciones,"), n42: L.en(CF, "42."), web: L.en(CF, "Web,"), escalar: L.en(CF, "escalar,"), n22: L.en(CF, "22."), fin: L.fin(CF),
});

export const Cifras14: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tC(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1010, z: 0.56 },
    { t: T.n59 + 0.05, x: 560, y: 900, z: 1.0, d: 0.7 },
    { t: T.quedado - 0.2, x: 600, y: 1016, z: 1.18, d: 0.7 },
    { t: T.auto - 0.15, x: 560, y: FILAS.auto, z: 1.1, d: 0.6 },
    { t: T.web - 0.15, x: 560, y: FILAS.web, z: 1.1, d: 0.55 },
    { t: T.escalar - 0.15, x: 560, y: FILAS.escalar, z: 1.1, d: 0.55 },
    { t: T.n22 + 0.35, x: 540, y: 1060, z: 0.62, d: 0.8 },
  ];
  // marco que salta de fila en fila
  const paradas: [number, number][] = [
    [T.n59, FILAS.seguridad], [T.apps - 0.05, FILAS.apps], [T.auto - 0.05, FILAS.auto], [T.web - 0.05, FILAS.web], [T.escalar - 0.05, FILAS.escalar],
  ];
  let yMarco = paradas[0][1];
  for (let i = 1; i < paradas.length; i++) yMarco += (paradas[i][1] - paradas[i - 1][1]) * r(t, paradas[i][0] - 0.1, paradas[i][0] + 0.25, IO);
  const vMarco = r(t, T.n59, T.n59 + 0.3, OUT) * (1 - r(t, T.n22 + 0.4, T.n22 + 0.7, IN));
  const entra = r(t, desde - 0.6, desde + 0.35, OUT);
  return (
    <Escena t={t} tomas={tomas}>
      {/* la historia publicada */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 960px", transform: `translateY(${(1 - entra) * 900}px) rotate(${-7 * (1 - entra) - 1.2}deg)`, opacity: Math.min(1, entra * 1.5), borderRadius: 40, overflow: "hidden", border: "6px solid #2A3140", boxShadow: "0 40px 120px rgba(0,0,0,0.7)" }}>
        <Img src={staticFile(ep.imagenes!.resultado)} style={{ width: 1080, height: 1920, display: "block" }} />
      </div>
      {/* marco de la fila activa */}
      {vMarco > 0 && (
        <div style={{ position: "absolute", left: 56, top: yMarco - 58, width: 968, height: 116, borderRadius: 22, border: `7px solid ${C.acento}`, opacity: vMarco, transform: `rotate(-1.2deg) scale(${0.9 + 0.1 * vMarco})`, boxShadow: `0 0 40px rgba(217,119,87,0.55)` }} />
      )}
      <E x={192} y={880} t={t} at={T.n59 + 0.2} out={T.n22 + 0.6} entra="abajo" dist={120} rot={-12} dur={0.45}>
        <Corona s={120} />
      </E>
      <E x={880} y={700} t={t} at={T.votos} out={T.apps + 0.6} entra="izq" dist={200} sale="izq">
        <Sello14 texto="¡GANADORA!" size={36} rot={-8} relleno />
      </E>
      {/* a solo 6 */}
      <div style={{ position: "absolute", left: 862, top: 925, width: 6, height: 190, opacity: r(t, T.quedado, T.quedado + 0.3) * (1 - r(t, T.auto - 0.1, T.auto + 0.2)), backgroundImage: `linear-gradient(${C.acento} 60%, transparent 60%)`, backgroundSize: "6px 22px", transform: "rotate(-1.2deg)" }} />
      <E x={640} y={1016} t={t} at={T.solo - 0.05} out={T.auto + 0.2} entra="der" sale="izq" dist={240}>
        <Sello14 texto="A SOLO 6 VOTOS" size={28} rot={-2} relleno />
      </E>
    </Escena>
  );
};

export const eventosCifras14 = (L: Linea): Evento[] => {
  const T = tC(L);
  return [
    lib(FO + "Camera Shutter.wav", T.n59 - 0.25, 0.35, "aparece la historia con el resultado"),
    lib(ZO + "Woosh largo 01.wav", T.n59 + 0.4, 0.28, "zoom a la fila de Seguridad"),
    lib(DE + "Destello 03.wav", T.n59 + 0.25, 0.3, "corona"),
    lib(VA + "Golpe 15.wav", T.votos + 0.1, 0.35, "sello ¡GANADORA!"),
    lib(CL + "Tick 01.wav", T.apps + 0.1, 0.35, "marco salta a Apps"),
    lib(VA + "Error y pregunta 09.wav", T.solo + 0.1, 0.3, "A SOLO 6 VOTOS"),
    lib(CL + "Tick 07.wav", T.auto + 0.1, 0.35, "marco salta a Auto"),
    lib(CL + "Tick 09.wav", T.web + 0.1, 0.35, "marco salta a Web"),
    lib(CL + "Tick 11.wav", T.escalar + 0.1, 0.35, "marco salta a Escalar"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 3 · LA MEJOR ELECCIÓN: el camino que se salta la seguridad
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const EL = "eleccion";
const tE = (L: Linea) => ({
  ini: L.ini(EL), mejor: L.en(EL, "mejor"), eleccion: L.en(EL, "elección."), finEleccion: L.finDe(EL, "elección."), es: L.en(EL, "Es"), casi: L.en(EL, "casi"),
  salta: L.en(EL, "salta"), crear: L.en(EL, "crear"), inteligencia: L.en(EL, "inteligencia"), yEs: L.en(EL, "Y es"), caro: L.en(EL, "caro"), falla: L.en(EL, "falla."),
});
const PASOS = [
  { x: 150, texto: "IDEA" },
  { x: 410, texto: "CREAR" },
  { x: 670, texto: "SEGURIDAD", fantasma: true },
  { x: 930, texto: "PUBLICAR" },
];
const YB = 1300;

export const Eleccion14: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tE(L);
  const cambio = T.es - 0.1;
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: cambio, x: 540, y: 1130, z: 1.0, d: 0.6 },
    { t: T.caro - 0.3, x: 760, y: 1120, z: 1.22, d: 0.8 },
  ];
  // la bolita: aparece en IDEA, pasa a CREAR y salta por encima de SEGURIDAD hasta PUBLICAR
  const hop1 = r(t, T.casi + 0.25, T.casi + 0.6, IO);
  const salto = r(t, T.salta - 0.05, T.salta + 0.6, IO);
  const xb = PASOS[0].x + (PASOS[1].x - PASOS[0].x) * hop1 + (PASOS[3].x - PASOS[1].x) * salto;
  const arco = Math.sin(hop1 * Math.PI) * 90 + Math.sin(salto * Math.PI) * 300;
  const cae = r(t, T.falla + 0.1, T.falla + 0.5, IN);
  const yb = YB - 125 - arco + cae * 40;
  const estira = Math.sin(salto * Math.PI) * 0.8 + Math.sin(hop1 * Math.PI) * 0.4 - 0.5 * Math.max(0, Math.sin(r(t, T.salta + 0.55, T.salta + 0.8) * Math.PI));
  const roto = r(t, T.falla, T.falla + 0.35, OUT);
  const tm = tiembla(t, T.falla, T.falla + 0.6, 9);
  return (
    <Escena t={t} tomas={tomas}>
      {/* la mejor elección */}
      <Titular palabras={[{ w: "LA", at: T.mejor - 0.25 }, { w: "MEJOR", at: T.mejor }, { w: "ELECCIÓN", at: T.eleccion, acento: true }]} x={540} y={760} t={t} size={62} out={cambio + 0.15} sale="izq" modo="izq" />
      <E x={540} y={1130} t={t} at={T.ini} out={cambio + 0.2} entra="arriba" sale="izq" dist={300}>
        <div style={{ transform: `translateY(${-Math.sin(r(t, T.finEleccion - 0.1, T.finEleccion + 0.4) * Math.PI) * 60}px) scale(${respira(t)})` }}>
          <Escudo s={330} t={t} />
        </div>
      </E>
      <E x={760} y={980} t={t} at={T.finEleccion - 0.1} out={cambio + 0.2} entra="zoom" sale="izq" dist={0} dur={0.4}>
        <Pegatina s={130} tipo="check" p={r(t, T.finEleccion, T.finEleccion + 0.35)} />
      </E>

      {/* el camino */}
      <E x={540} y={860} t={t} at={cambio + 0.1} out={T.caro - 0.2} entra="izq" sale="arriba" dist={400}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 54, color: C.texto, textAlign: "center", lineHeight: 1.1 }}>
          LO QUE <span style={{ color: C.acento }}>CASI TODOS</span>
          <br />SE SALTAN
        </div>
      </E>
      {PASOS.map((p, i) => (
        <E key={p.texto} x={p.x + tm.x * (i === 3 ? 1 : 0)} y={YB + tm.y * (i === 3 ? 1 : 0)} t={t} at={cambio + 0.15 + i * 0.1} entra="izq" dist={500} dur={0.6}>
          <div style={{ opacity: p.fantasma ? 0.55 + 0.45 * Math.abs(Math.sin(r(t, T.salta, T.salta + 0.6) * Math.PI * 2)) : 1 }}>
            <Bloque w={236} h={112} texto={p.texto} fantasma={p.fantasma ? 1 : 0} color={i === 3 ? "#F0A989" : "#F6EEDC"} roto={i === 3 ? roto : 0} />
          </div>
        </E>
      ))}
      {/* flechas entre pasos */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: PASOS[i].x + 118, top: YB - 6, width: 24, height: 12, borderRadius: 6, background: "#2A3140", opacity: r(t, cambio + 0.5, cambio + 0.8) }} />
      ))}
      {/* chispas de IA sobre CREAR */}
      <E x={PASOS[1].x - 80} y={YB - 110} t={t} at={T.crear} entra="zoom" dist={0} dur={0.4} rot={(t - T.crear) * 40}>
        <Chispa s={70} />
      </E>
      <E x={PASOS[1].x + 90} y={YB - 150} t={t} at={T.inteligencia} entra="zoom" dist={0} dur={0.4} rot={-(t - T.inteligencia) * 50}>
        <Chispa s={52} color="#F0A989" />
      </E>
      <E x={PASOS[1].x} y={YB + 120} t={t} at={T.inteligencia + 0.1} entra="arriba" dist={60}>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, color: C.gris }}>con IA</div>
      </E>
      {/* la bolita */}
      {t > T.casi - 0.05 && (
        <div style={{ position: "absolute", left: xb, top: yb, width: 0, height: 0 }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${r(t, T.casi - 0.05, T.casi + 0.25, BACK)}) rotate(${(salto > 0 && salto < 1 ? 360 * salto : 0) + cae * 25}deg)` }}>
            <Bolita s={140} t={t} estira={estira} cara={t > T.falla ? "o" : "sonrisa"} />
          </div>
        </div>
      )}
      {/* lo caro y el fallo */}
      <E x={PASOS[3].x - 10} y={YB - 330} t={t} at={T.caro - 0.05} entra="abajo" dist={300} rot={Math.sin((t - T.caro) * 5) * 8}>
        <Precio s={200} />
      </E>
      <E x={PASOS[3].x - 210} y={YB - 300} t={t} at={T.falla + 0.05} entra="zoom" dist={0} dur={0.35}>
        <Aviso s={130} t={t} />
      </E>
      <E x={760} y={YB + 160} t={t} at={T.falla} entra="arriba" dist={80}>
        <Sello14 texto="SI FALLA, SALE CARO" size={34} rot={-3} />
      </E>
    </Escena>
  );
};

export const eventosEleccion14 = (L: Linea): Evento[] => {
  const T = tE(L);
  return [
    lib(CL + "Click suave 03.wav", T.mejor, 0.35, "LA MEJOR ELECCIÓN"),
    lib(DE + "Notificacion digital 03.wav", T.finEleccion, 0.35, "pegatina ✓"),
    lib(W1 + "Woosh rapido 13.wav", T.es + 0.2, 0.26, "entra el camino (slide left)"),
    lib(UIx + "Hover 01.wav", T.casi + 0.4, 0.35, "la bolita salta a CREAR"),
    lib(W1 + "Woosh rapido 29.wav", T.salta + 0.3, 0.28, "salto por encima de SEGURIDAD"),
    lib(VA + "Golpe 17.wav", T.salta + 0.6, 0.4, "aterriza en PUBLICAR"),
    lib(DE + "Destello 02.wav", T.crear, 0.3, "chispa de IA"),
    lib(DE + "Destello 06.wav", T.inteligencia, 0.25, "segunda chispa"),
    lib(VA + "Cash register A1.mp3", T.caro + 0.1, 0.2, "etiqueta de precio", 1.4),
    lib(VA + "Efecto de Sonido - Foco Luz Rota.wav", T.falla, 0.25, "PUBLICAR se agrieta", 1.2),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 4 · LA REGLA: nada es 100 % seguro
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RG = "regla";
const tR = (L: Linea) => ({
  antes: L.ini(RG), una: L.en(RG, "una"), regla: L.en(RG, "regla:"), nada: L.en(RG, "nada"), cien: L.en(RG, "100%"), seguro: L.en(RG, "seguro."), finSeguro: L.finDe(RG, "seguro."),
  esto: L.en(RG, "Esto"), reducir: L.en(RG, "reducir"), riesgos: L.en(RG, "riesgos,"), no: L.en(RG, "no"), prometer: L.en(RG, "prometer"), milagros: L.en(RG, "milagros."),
});

export const Regla14: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tR(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.esto - 0.15, x: 540, y: 2000, z: 1.0, d: 0.7 },
  ];
  const tacha = r(t, T.finSeguro - 0.05, T.finSeguro + 0.35, IO);
  const aguja = 0.92 - 0.8 * r(t, T.reducir - 0.05, T.riesgos + 0.45, IO);
  const corre = r(t, T.no - 0.1, T.no + 0.4, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={730} t={t} at={T.antes} out={T.una} entra="izq" sale="izq" dist={300}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 52, color: C.gris }}>ANTES DE EMPEZAR…</div>
      </E>
      <E x={540} y={740} t={t} at={T.una + 0.05} out={T.esto + 0.45} entra="abajo" sale="arriba" dist={260} dur={0.4}>
        <Sello14 texto="UNA REGLA" size={64} rot={-4} relleno />
      </E>
      <Titular palabras={[{ w: "NADA", at: T.nada }, { w: "ES", at: T.nada + 0.4 }]} x={540} y={930} t={t} size={84} out={T.esto + 0.5} sale="arriba" />
      <E x={540} y={1130} t={t} at={T.cien - 0.05} out={T.esto + 0.55} entra="izq" sale="fade" dist={500} dur={0.5}>
        <div style={{ position: "relative" }}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 250, color: C.texto, letterSpacing: -4, lineHeight: 1 }}>100%</div>
          <Trazo d="M-20 140 C200 90 460 160 700 80" p={tacha} w={680} h={250} ancho={26} style={{ left: 0, top: 0 }} />
        </div>
      </E>
      <E x={540} y={1330} t={t} at={T.seguro - 0.05} out={T.esto + 0.6} entra="arriba" sale="fade" dist={140}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 84, color: C.acento, letterSpacing: 4 }}>SEGURO</div>
      </E>
      {/* reducir riesgos, no milagros */}
      <E x={540} y={1620} t={t} at={T.esto} entra="arriba" dist={120}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 62, color: C.texto }}>
          REDUCIR <span style={{ color: C.acento }}>RIESGOS</span>
        </div>
      </E>
      <div style={{ position: "absolute", left: 540 - 250 * corre, top: 1960, width: 0, height: 0 }}>
        <E x={0} y={0} t={t} at={T.esto + 0.1} entra="arriba" dist={300}>
          <Medidor s={420} aguja={aguja} t={t} />
        </E>
      </div>
      <E x={800} y={1960} t={t} at={T.prometer - 0.1} entra="izq" dist={380} rot={-10 * r(t, T.milagros, T.milagros + 0.4, OUT)}>
        <div style={{ opacity: 1 - 0.45 * r(t, T.milagros, T.milagros + 0.4) }}>
          <Varita s={250} t={t} />
        </div>
      </E>
      <E x={880} y={1900} t={t} at={T.milagros + 0.05} entra="zoom" dist={0} dur={0.35}>
        <Pegatina s={120} tipo="cruz" p={r(t, T.milagros + 0.1, T.milagros + 0.4)} />
      </E>
      <E x={800} y={2190} t={t} at={T.milagros} entra="arriba" dist={80}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 44, color: C.gris }}>
          SIN <span style={{ textDecoration: "line-through", textDecorationColor: C.acento, textDecorationThickness: 6 }}>MILAGROS</span>
        </div>
      </E>
    </Escena>
  );
};

export const eventosRegla14 = (L: Linea): Evento[] => {
  const T = tR(L);
  return [
    lib(CL + "Click suave 01.wav", T.antes + 0.1, 0.3, "ANTES DE EMPEZAR"),
    lib(VA + "Golpe 11.wav", T.una + 0.25, 0.4, "sello UNA REGLA"),
    lib(CL + "Tick 04.wav", T.nada, 0.3, "NADA ES"),
    lib(VA + "Sub Bass Hit.wav", T.cien + 0.15, 0.3, "100% entra"),
    lib(VA + "Error y pregunta 03.wav", T.finSeguro + 0.1, 0.3, "100% tachado"),
    lib(ZO + "Woosh largo 06.wav", T.esto + 0.2, 0.28, "cámara baja al medidor"),
    lib(VA + "Sci-fi 08.wav", T.reducir + 0.2, 0.25, "la aguja baja: reducir riesgos"),
    lib(DE + "Destello 13.wav", T.prometer + 0.15, 0.3, "varita de los milagros"),
    lib(VA + "Error y pregunta 06.wav", T.milagros + 0.15, 0.32, "cruz sobre los milagros"),
  ];
};
