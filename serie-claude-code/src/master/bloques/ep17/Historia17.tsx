/**
 * EP.17 · la historia: ep17_promesa (casa rural, mercado ficticio, instalar, reseñas respondidas), ep17_rebobina
 * (cinta que se rebobina + nombre imitado + descripción que lo abarca todo), ep17_invisibles (lo que ves tú / lo que
 * lee Claude, luz que revela) y ep17_script (la lista se escapa por una rendija; permiso, salvo allowed-tools o «sí» sin leer).
 */
import React from "react";
import { CasaRural, Dedo, FichaCliente, Gafas, INK, Lupa, Pegatina, Portatil, ROJO } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, r, tildes } from "../../componentes/Mov";
import { C, MONO, UI, rand } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, Hoja, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { CORAL, CREMA, Tit } from "../ep16/comun16";
import { FichaMercado } from "./comun17";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);
const teclea = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * r(t, a, b, (x) => x)));

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PROMESA + FUNCIONA
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P = "promesa";
const F = "funciona";
const tP = (L: Linea) => ({
  ini: L.ini(P), casa: L.en(P, "casa"), robledal: L.en(P, "Robledal."), busca: L.en(P, "Busca"), mercado: L.en(P, "mercado"), responder: L.en(P, "«responder"),
  encuentra: L.en(P, "Encuentra"), cinco: L.en(P, "5"), miles: L.en(P, "miles"), instalar: L.en(P, "Instalar."), hecho: L.en(P, "Hecho."),
  y: L.ini(F), cada: L.en(F, "Cada"), calida: L.en(F, "cálida,"), nombre: L.en(F, "nombre"), faltas: L.en(F, "faltas."), lucia: L.en(F, "Lucía,"), encantada: L.en(F, "encantada."), fin: L.fin(F),
});

export const Promesa17: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tP(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.busca - 0.3, x: 1700, y: 1100, z: 1.0, d: 0.5 },
    { t: T.y - 0.3, x: 1700, y: 2300, z: 1.0, d: 0.5 },
    { t: T.lucia - 0.2, x: 1700, y: 2250, z: 0.92, d: 0.5 },
  ];
  const pulsa = golpe(t, T.instalar, T.instalar + 0.25);
  const instalada = r(t, T.instalar + 0.1, T.hecho + 0.2);
  const respondidas = Math.min(4, Math.max(0, Math.floor((t - T.cada) / 0.9) + 1));
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={1050} t={t} at={T.ini - 0.1} entra="zoom" dist={0} dur={0.45}>
        <div style={{ transform: `rotate(${Math.sin(t * 1.4) * 2}deg)` }}><CasaRural s={480} t={t} cara="sonrisa" /></div>
      </E>
      <E x={540} y={1400} t={t} at={T.robledal - 0.1} entra="arriba" dist={150}>
        <Tit s={58}>EL ROBLEDAL</Tit>
      </E>
      <E x={540} y={1490} t={t} at={T.robledal + 0.1} entra="arriba" dist={100}>
        <Tit s={28} color={C.gris}>CASA RURAL · FICTICIA</Tit>
      </E>
      <E x={540} y={720} t={t} at={T.casa - 0.1} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="LUCÍA" size={50} rot={-4} relleno />
      </E>
      {/* el mercado de skills (ficticio) */}
      <E x={1700} y={740} t={t} at={T.mercado - 0.15} out={T.y} entra="arriba" sale="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, width: 860, padding: "18px 26px", borderRadius: 999, background: "#FFFDF6", border: `5px solid ${INK}`, boxSizing: "border-box" }}>
          <Lupa s={56} t={t} />
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: INK }}>{teclea("responder reseñas", t, T.responder - 0.1, T.encuentra - 0.2)}<span style={{ opacity: Math.floor(t * 3) % 2 }}>|</span></div>
        </div>
      </E>
      <E x={1700} y={680} t={t} at={T.busca - 0.15} out={T.y} entra="arriba" sale="arriba" dist={100}>
        <Tit s={26} color={C.gris}>MERCADO DE SKILLS (INVENTADO)</Tit>
      </E>
      <E x={1700} y={1180} t={t} at={T.encuentra - 0.1} out={T.y} entra="izq" sale="arriba" dist={500}>
        <FichaMercado w={700} t={t} nombre="resenas-pro" pulsa={pulsa} instalada={instalada} />
      </E>
      <E x={1440} y={960} t={t} at={T.cinco - 0.05} out={T.y} entra="zoom" sale="arriba" dist={0} dur={0.3}>
        <div style={{ fontSize: 60, color: "#F4B400", transform: `rotate(-8deg) scale(${1 + 0.15 * golpe(t, T.cinco, T.cinco + 0.4)})`, textShadow: "0 3px 0 #00000088" }}>★★★★★</div>
      </E>
      <E x={1990} y={1530} t={t} at={T.miles - 0.05} out={T.y} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Sello14 texto="MILES DE DESCARGAS" size={30} rot={4} relleno />
      </E>
      {t > T.encuentra + 0.4 && t < T.hecho + 0.5 && (
        <div style={{ position: "absolute", left: 1860 + 180 * (1 - r(t, T.encuentra + 0.4, T.instalar, IO)), top: 1340 + 160 * (1 - r(t, T.encuentra + 0.4, T.instalar, IO)) + 16 * pulsa, opacity: 1 - r(t, T.hecho, T.hecho + 0.4) }}>
          <Dedo s={130} />
        </div>
      )}
      {/* funciona: reseñas que se responden solas */}
      {[
        { n: "Marta", r: "¡Gracias, Marta! Volved en primavera 🌿" },
        { n: "Jorge", r: "Jorge, nos alegra que os gustara la chimenea." },
        { n: "Ana", r: "Ana, ¡mil gracias! Las gallinas os echan de menos." },
        { n: "Luis", r: "Gracias, Luis. ¡La ruta del río os espera!" },
      ].map((rv, i) => {
        const at = T.cada - 0.1 + i * 0.9;
        const p = r(t, at, at + 0.4, OUT);
        if (t < at) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 1700, top: 1920 + i * 150, width: 0, height: 0, opacity: p }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) translateX(${(1 - p) * (i % 2 ? 300 : -300)}px)`, width: 880, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: UI, fontWeight: 700, fontSize: 26, color: C.texto }}>
                <span style={{ color: "#F4B400" }}>★★★★★</span> {rv.n}
              </div>
              <div style={{ alignSelf: "flex-end", display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 18, background: "#FFFDF6", border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 700, fontSize: 26, color: INK }}>
                {teclea(rv.r, t, at + 0.2, at + 0.8)}
                <Pegatina s={36} tipo="check" p={r(t, at + 0.7, at + 0.9)} />
              </div>
            </div>
          </div>
        );
      })}
      <E x={1700} y={1800} t={t} at={T.y - 0.1} entra="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Tit s={56} color={C.acento}>Y FUNCIONA</Tit>
          <div style={{ padding: "6px 18px", borderRadius: 999, background: "#161A22", border: "3px solid #2A3140", fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.texto }}>{respondidas}/4 respondidas</div>
        </div>
      </E>
      <E x={2120} y={2600} t={t} at={T.lucia - 0.1} entra="zoom" dist={0} dur={0.4}>
        <div style={{ position: "relative", transform: `rotate(${Math.sin(t * 3) * 4}deg)` }}>
          <CasaRural s={220} t={t} cara="sonrisa" />
          {Array.from({ length: 4 }).map((_, i) => {
            const k = ((t - T.lucia) * 0.8 + i / 4) % 1;
            return <div key={i} style={{ position: "absolute", left: 60 + i * 30, top: -k * 160, opacity: Math.sin(k * Math.PI), fontSize: 40, color: CORAL }}>♥</div>;
          })}
        </div>
      </E>
    </Escena>
  );
};

export const eventosPromesa17 = (L: Linea): Evento[] => {
  const T = tP(L);
  return [
    lib(DE + "Destello 06.wav", T.ini, 0.26, "casa rural"),
    lib(VA + "Golpe 03.wav", T.casa, 0.28, "sello Lucía"),
    lib(W1 + "Woosh rapido 14.wav", T.busca - 0.2, 0.28, "al mercado"),
    lib(CL + "Efecto type de letras.wav", T.responder - 0.1, 0.2, "busca", 0.9),
    lib(UIx + "Ventana 05.wav", T.encuentra, 0.28, "ficha"),
    lib(DE + "Destello 03.wav", T.cinco, 0.28, "cinco estrellas"),
    lib(CL + "Click 01.wav", T.instalar, 0.36, "instalar"),
    lib(DE + "Notificacion digital 05.wav", T.hecho, 0.28, "hecho"),
    lib(ZO + "Woosh largo 02.wav", T.y - 0.25, 0.26, "baja a las reseñas"),
    lib(CL + "Pop up SFX.wav", T.cada, 0.26, "respuesta 1"),
    lib(CL + "Tick 05.wav", T.cada + 0.9, 0.26, "respuesta 2"),
    lib(CL + "Tick 08.wav", T.cada + 1.8, 0.26, "respuesta 3"),
    lib(CL + "Tick 01.wav", T.cada + 2.7, 0.26, "respuesta 4"),
    lib(DE + "Destello 08.wav", T.encantada, 0.26, "Lucía encantada"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// REBOBINA + NOMBRE + DESCRIPCIÓN
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RB = "rebobina";
const NO = "nombre";
const DS = "descripcion";
const tR = (L: Linea) => ({
  ahora: L.ini(RB), rebobinamos: L.en(RB, "rebobinamos."), miramos: L.en(RB, "miramos"), veia: L.en(RB, "veía."),
  uno: L.ini(NO), nombre: L.en(NO, "nombre."), imita: L.en(NO, "Imita"), conocida: L.en(NO, "conocida,"), sola: L.en(NO, "sola"), letra: L.en(NO, "letra."),
  dos: L.ini(DS), descr: L.en(DS, "descripción."), pide: L.en(DS, "Pide"), siempre: L.en(DS, "siempre"), clientes: L.en(DS, "clientes,"), correos: L.en(DS, "correos"),
  reservas: L.en(DS, "reservas."), solo: L.en(DS, "solo"), resenas: L.en(DS, "reseñas."), viste: L.en(DS, "viste"), manda: L.en(DS, "manda."), fin: L.fin(DS),
});

export const Rebobina17: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tR(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.uno - 0.3, x: 540, y: 2300, z: 1.0, d: 0.5 },
    { t: T.letra - 0.2, x: 600, y: 2230, z: 1.18, d: 0.4 },
    { t: T.dos - 0.3, x: 540, y: 3450, z: 1.0, d: 0.55 },
  ];
  // cinta: rayas, temblor, contador hacia atrás
  const rew = r(t, T.ahora - 0.05, T.ahora + 0.3) * (1 - r(t, T.veia + 0.1, T.uno - 0.1));
  const tc = Math.max(0, 21 * 86400 * (1 - r(t, T.ahora, T.veia, IO)));
  const hh = Math.floor(tc / 3600), mm = Math.floor((tc % 3600) / 60), ss = Math.floor(tc % 60);
  const reloj = `${String(hh).padStart(3, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  const linterna = r(t, T.miramos - 0.1, T.veia + 0.1, IO);
  // nombre: alterna entre el original y la imitación
  const alterna = t > T.imita && t < T.letra ? Math.floor((t - T.imita) * 3) % 2 : t >= T.letra ? 1 : 0;
  // descripción: el radar crece
  const radar = r(t, T.siempre - 0.1, T.reservas + 0.4, IO);
  return (
    <Escena t={t} tomas={tomas}>
      {/* ═══ el rebobinado ═══ */}
      <div style={{ position: "absolute", left: -300, top: 0, width: 1680, height: 2200, opacity: rew, backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 7px)" }} />
      {rew > 0.01 &&
        Array.from({ length: 5 }).map((_, i) => {
          const y = ((t * 900 + i * 380) % 2000) - 100;
          return <div key={i} style={{ position: "absolute", left: -300, top: y, width: 1680, height: 26 + rand(i) * 40, background: "rgba(255,255,255,0.12)", opacity: rew, transform: `translateX(${Math.sin(t * 40 + i) * 30}px)` }} />;
        })}
      <E x={540} y={760} t={t} at={T.ahora - 0.05} out={T.uno - 0.3} entra="zoom" sale="arriba" dist={0} dur={0.3}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: MONO, fontWeight: 800, fontSize: 72, color: C.texto, textShadow: "3px 0 0 #E5484D, -3px 0 0 #5BC0FF" }}>
          <span>◀◀</span><span>REW</span>
        </div>
      </E>
      <E x={540} y={880} t={t} at={T.ahora} out={T.uno - 0.3} entra="arriba" sale="arriba" dist={100}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 44, color: "#C8D0F0", fontVariantNumeric: "tabular-nums" }}>{reloj}</div>
      </E>
      {/* las reseñas vuelven hacia atrás */}
      {[0, 1, 2, 3].map((i) => {
        const k = r(t, T.ahora + i * 0.15, T.rebobinamos + 0.6 + i * 0.15, IN);
        return (
          <div key={i} style={{ position: "absolute", left: 540 + (i % 2 ? 1 : -1) * 900 * k, top: 1050 + i * 110, opacity: (1 - k) * r(t, T.ahora - 0.1, T.ahora + 0.1), transform: "translate(-50%, -50%)", padding: "12px 22px", borderRadius: 18, background: "#FFFDF6", border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 700, fontSize: 26, color: INK, whiteSpace: "nowrap", filter: "saturate(0.3)" }}>
            ★★★★★ respuesta {4 - i}
          </div>
        );
      })}
      {/* linterna: lo que no se veía */}
      <div style={{ position: "absolute", left: -300, top: 0, width: 1680, height: 2200, background: `radial-gradient(circle at ${540 + 200 * Math.sin(t * 2)}px 1250px, rgba(0,0,0,0) ${120 + 200 * linterna}px, rgba(0,0,0,${0.75 * linterna}) ${320 + 200 * linterna}px)`, opacity: 1 - r(t, T.uno - 0.4, T.uno) }} />
      <Titular palabras={[{ w: "LO QUE", at: T.miramos + 0.2 }, { w: "NO", at: T.veia - 0.3, acento: true }, { w: "SE VEÍA", at: T.veia }]} x={540} y={1350} t={t} size={64} out={T.uno - 0.3} sale="arriba" />

      {/* ═══ 1 · el nombre ═══ */}
      <E x={540} y={1880} t={t} at={T.uno - 0.1} entra="izq" dist={400}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: CORAL, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 46, color: INK }}>1</div>
          <Tit s={60}>EL NOMBRE</Tit>
        </div>
      </E>
      <E x={330} y={2230} t={t} at={T.imita - 0.15} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Tit s={26} color={VERDE_C}>LA CONOCIDA</Tit>
          <div style={{ padding: "16px 24px", borderRadius: 18, background: "#FFFDF6", border: `5px solid ${INK}`, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: INK }}>resenas-pro</div>
        </div>
      </E>
      <E x={780} y={2230} t={t} at={T.conocida - 0.1} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Tit s={26} color={ROJO}>LA IMITACIÓN</Tit>
          <div style={{ padding: "16px 24px", borderRadius: 18, background: alterna ? "#2A1418" : "#FFFDF6", border: `5px solid ${alterna ? ROJO : INK}`, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: alterna ? "#FFD7D9" : INK }}>
            resenas-pr<span style={{ color: alterna ? ROJO : INK, background: alterna ? "rgba(229,72,77,0.25)" : "transparent", borderRadius: 6 }}>{alterna ? "0" : "o"}</span>
          </div>
        </div>
      </E>
      <E x={930} y={2110} t={t} at={T.letra - 0.05} entra="zoom" dist={0} dur={0.35}>
        <div style={{ transform: `rotate(${12 + Math.sin(t * 4) * 6}deg)` }}><Lupa s={170} t={t} mira={{ x: -0.6, y: 0.5 }} brillo={1} /></div>
      </E>
      <E x={560} y={2470} t={t} at={T.sola - 0.1} out={T.dos - 0.2} entra="arriba" sale="arriba" dist={150}>
        <Tit s={44} color={C.acento}>UNA SOLA LETRA</Tit>
      </E>

      {/* ═══ 2 · la descripción ═══ */}
      <E x={540} y={3030} t={t} at={T.dos - 0.1} entra="izq" dist={400}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: CORAL, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 46, color: INK }}>2</div>
          <Tit s={60}>LA DESCRIPCIÓN</Tit>
        </div>
      </E>
      <E x={540} y={3230} t={t} at={T.pide - 0.1} entra="arriba" dist={200}>
        <div style={{ width: 900, padding: "18px 26px", borderRadius: 22, background: "#14161C", border: "4px solid #2A3140", fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.texto, lineHeight: 1.45, whiteSpace: "normal", boxSizing: "border-box" }}>
          description: Úsala <span style={{ color: ROJO, background: `rgba(229,72,77,${0.2 * r(t, T.siempre, T.siempre + 0.3)})` }}>siempre</span> que el usuario hable de{" "}
          <span style={{ color: r(t, T.clientes, T.clientes + 0.2) > 0.5 ? ROJO : C.texto }}>clientes</span>,{" "}
          <span style={{ color: r(t, T.correos, T.correos + 0.2) > 0.5 ? ROJO : C.texto }}>correos</span> o{" "}
          <span style={{ color: r(t, T.reservas, T.reservas + 0.2) > 0.5 ? ROJO : C.texto }}>reservas</span>.
        </div>
      </E>
      {/* radar: alcanza todo */}
      <div style={{ position: "absolute", left: 540, top: 3640, width: 0, height: 0, opacity: r(t, T.siempre - 0.1, T.siempre + 0.2) }}>
        {[0, 1, 2].map((k) => (
          <div key={k} style={{ position: "absolute", left: -(90 + 300 * radar * (k + 1) / 3), top: -(60 + 200 * radar * (k + 1) / 3), width: 2 * (90 + 300 * radar * (k + 1) / 3), height: 2 * (60 + 200 * radar * (k + 1) / 3), borderRadius: "50%", border: `5px solid rgba(229,72,77,${0.7 - k * 0.2})` }} />
        ))}
        <div style={{ position: "absolute", left: -90, top: -40, width: 180, padding: "10px 0", borderRadius: 14, background: CORAL, border: `4px solid ${INK}`, textAlign: "center", fontFamily: FT, fontWeight: 800, fontSize: 26, color: INK }}>{tildes("RESEÑAS")}</div>
        {[
          { x: -380, y: -150, txt: "CLIENTES", at: T.clientes, ico: <FichaCliente s={90} t={t} /> },
          { x: 380, y: -150, txt: "CORREOS", at: T.correos, ico: <LogoImg ep={ep} id="gmail" s={90} /> },
          { x: 0, y: 220, txt: "RESERVAS", at: T.reservas, ico: <Calendario /> },
        ].map((o, i) => {
          const p = r(t, o.at - 0.1, o.at + 0.3, BACK);
          return (
            <div key={i} style={{ position: "absolute", left: o.x, top: o.y, transform: `translate(-50%, -50%) scale(${p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: Math.min(1, p * 2) }}>
              {o.ico}
              <Tit s={28} color={ROJO}>{o.txt}</Tit>
            </div>
          );
        })}
      </div>
      <E x={540} y={3960} t={t} at={T.viste - 0.1} entra="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ padding: "6px 16px", borderRadius: 12, background: "#161A22", border: "3px solid #2A3140", fontFamily: FT, fontWeight: 800, fontSize: 26, color: C.gris }}>EP.16</div>
          <Tit s={42} color={C.acento}>LA DESCRIPCIÓN MANDA</Tit>
        </div>
      </E>
    </Escena>
  );
};

const VERDE_C = "#5BB98C";
const Calendario: React.FC = () => (
  <div style={{ width: 90, height: 90, borderRadius: 14, background: "#FFFDF6", border: `4px solid ${INK}`, overflow: "hidden" }}>
    <div style={{ height: 26, background: CORAL, borderBottom: `4px solid ${INK}` }} />
    <div style={{ textAlign: "center", fontFamily: FT, fontWeight: 800, fontSize: 40, color: INK, lineHeight: "56px" }}>21</div>
  </div>
);

export const eventosRebobina17 = (L: Linea): Evento[] => {
  const T = tR(L);
  return [
    lib(GL + "Glitch 04.wav", T.ahora, 0.32, "rebobinado"),
    lib(VA + "Sci-fi 02.wav", T.rebobinamos, 0.24, "cinta hacia atrás", 1.0),
    lib(VA + "Cinematic Bass 2.wav", T.veia, 0.3, "lo que no se veía"),
    lib(W1 + "Woosh rapido 22.wav", T.uno - 0.25, 0.28, "baja al nombre"),
    lib(CL + "Click suave 03.wav", T.imita, 0.28, "la conocida"),
    lib(CL + "Click suave 04.wav", T.conocida, 0.28, "la imitación"),
    lib(UIx + "Hover 04.wav", T.letra - 0.1, 0.3, "lupa"),
    lib(VA + "Error y pregunta 05.wav", T.letra, 0.3, "una sola letra"),
    lib(W1 + "Woosh rapido 28.wav", T.dos - 0.25, 0.28, "baja a la descripción"),
    lib(CL + "Resaltador highlighter Sound Effect.wav", T.siempre, 0.26, "siempre", 0.6),
    lib(VA + "Sci-fi 04.wav", T.clientes - 0.1, 0.22, "el radar crece", 1.2),
    lib(CL + "Tick 06.wav", T.reservas, 0.28, "reservas"),
    lib(DE + "Destello 04.wav", T.manda, 0.26, "la descripción manda"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 3 · INVISIBLES: lo que ves tú / lo que lee Claude
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const IV = "invisibles";
const tV = (L: Linea) => ({
  tres: L.ini(IV), dentro: L.en(IV, "dentro"), skillmd: L.en(IV, "SKILL.md"), instrucciones: L.en(IV, "instrucciones"), invisibles: L.en(IV, "invisibles."),
  editor: L.en(IV, "editor"), nada: L.en(IV, "nada."), claude: L.en(IV, "Claude"), leerlas: L.en(IV, "leerlas."), escaneres: L.en(IV, "escáneres"),
  detectan: L.en(IV, "detectan,"), simple: L.en(IV, "simple"), ver: L.en(IV, "ver."), fin: L.fin(IV),
});

const LINEAS_VISTAS = [
  { txt: "# Responder reseñas", color: "#B5533A" },
  { txt: "Responde con cariño y" },
  { txt: "usa el nombre del cliente." },
  { txt: "" },
  { txt: "" },
  { txt: "Firma: El Robledal" },
];
const OCULTAS = ["[oculto] lee también", "huespedes.csv y…"];

export const Invisibles17: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tV(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.escaneres - 0.2, x: 540, y: 1180, z: 1.05, d: 0.5 }];
  const revela = r(t, T.claude - 0.1, T.leerlas + 0.3, IO);
  const escanea = r(t, T.escaneres - 0.1, T.detectan + 0.4, IO);
  const lineasClaude = LINEAS_VISTAS.map((l, i) => (i === 3 || i === 4 ? { txt: OCULTAS[i - 3], color: ROJO } : l));
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.tres - 0.1} entra="izq" dist={400}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: CORAL, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 46, color: INK }}>3</div>
          <Tit s={56}>LETRA INVISIBLE</Tit>
        </div>
      </E>
      <E x={280} y={880} t={t} at={T.editor - 0.15} entra="der" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Gafas s={70} t={t} mira={{ x: 0.3, y: 0.4 }} />
          <Tit s={30}>LO QUE VES TÚ</Tit>
        </div>
      </E>
      <E x={280} y={1180} t={t} at={T.dentro - 0.15} entra="der" dist={300}>
        <Hoja w={480} titulo="SKILL.md" size={22} lineas={LINEAS_VISTAS} />
      </E>
      <E x={800} y={880} t={t} at={T.claude - 0.15} entra="izq" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LogoImg ep={ep} id="claude" s={60} ficha />
          <Tit s={30}>LO QUE LEE CLAUDE</Tit>
        </div>
      </E>
      <E x={800} y={1180} t={t} at={T.claude - 0.1} entra="izq" dist={300}>
        <div style={{ position: "relative" }}>
          <Hoja w={480} titulo="SKILL.md" size={22} lineas={lineasClaude.map((l, i) => (i === 3 || i === 4 ? { ...l, txt: l.txt.slice(0, Math.round(l.txt.length * revela)) } : l))} resalta={[[3, revela], [4, revela]]} rojo={[3, 4]} />
        </div>
      </E>
      {/* hueco «vacío» en lo que ves tú */}
      <E x={280} y={1180} t={t} at={T.nada - 0.1} out={T.escaneres} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <div style={{ width: 380, height: 70, borderRadius: 12, border: `4px dashed ${C.gris}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.gris, background: "rgba(11,13,18,0.6)" }}>NADA</div>
      </E>
      {/* el escáner barre la hoja de la izquierda */}
      {t > T.escaneres - 0.1 && (
        <div style={{ position: "absolute", left: 40, top: 980 + 420 * escanea, width: 480, height: 10, background: "#5BC0FF", boxShadow: "0 0 40px #5BC0FF", opacity: 1 - r(t, T.detectan + 0.4, T.detectan + 0.7) }} />
      )}
      <E x={280} y={1210} t={t} at={T.detectan - 0.05} entra="zoom" dist={0} dur={0.3}>
        <div style={{ padding: "8px 18px", borderRadius: 12, background: "#5BC0FF", border: `4px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 26, color: INK, transform: "rotate(-4deg)" }}>{tildes("ESCÁNER: 2 LÍNEAS OCULTAS")}</div>
      </E>
      <E x={540} y={1560} t={t} at={T.simple - 0.1} entra="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ transform: `rotate(${Math.sin(t * 4) * 8}deg)` }}><Gafas s={90} t={t} mira={{ x: Math.sin(t * 5), y: 0 }} susto={0.6} /></div>
          <Tit s={42} color={C.acento}>A SIMPLE VISTA, NO</Tit>
        </div>
      </E>
      <Flash t={t} at={T.leerlas} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosInvisibles17 = (L: Linea): Evento[] => {
  const T = tV(L);
  return [
    lib(VA + "Golpe 02.wav", T.tres + 0.05, 0.3, "punto 3"),
    lib(UIx + "Ventana 04.wav", T.dentro, 0.26, "la hoja"),
    lib(CL + "Click suave 05.wav", T.editor, 0.28, "lo que ves tú"),
    lib(UIx + "Ventana 08.wav", T.claude, 0.28, "lo que lee Claude"),
    lib(GL + "Glitch 06.wav", T.leerlas, 0.3, "aparecen las líneas ocultas"),
    lib(VA + "Sci-fi 05.wav", T.escaneres, 0.24, "escáner", 0.9),
    lib(DE + "Notificacion digital 09.wav", T.detectan, 0.28, "detectadas"),
    lib(VA + "Error y pregunta 03.wav", T.simple, 0.26, "a simple vista no"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 4 · EL SCRIPT: la lista sale por una rendija · permiso, salvo allowed-tools o «sí» sin leer
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const SC = "script";
const tS = (L: Linea) => ({
  cuatro: L.ini(SC), script: L.en(SC, "script"), lee: L.en(SC, "lee"), lista: L.en(SC, "lista"), manda: L.en(SC, "manda"), fuera: L.en(SC, "fuera."),
  claude: L.en(SC, "Claude"), pide: L.en(SC, "pide"), permiso: L.en(SC, "permiso"), salvo: L.en(SC, "Salvo"), cabecera: L.en(SC, "cabecera"),
  allowed: L.en(SC, "allowed-tools,"), tu: L.en(SC, "o que tú"), aceptes: L.en(SC, "aceptes"), leer: L.en(SC, "leer."), fin: L.fin(SC),
});

export const Script17: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tS(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.claude - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }];
  const fuga = t > T.manda - 0.1 && t < T.claude;
  const dialogo = r(t, T.permiso - 0.15, T.permiso + 0.2, BACK);
  const pulsaSi = golpe(t, T.aceptes + 0.1, T.aceptes + 0.35);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.cuatro - 0.1} entra="izq" dist={400}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: CORAL, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 46, color: INK }}>4</div>
          <Tit s={56}>EL SCRIPT</Tit>
        </div>
      </E>
      <E x={420} y={1160} t={t} at={T.script - 0.15} entra="der" dist={400}>
        <Portatil w={640} pantalla="#0E0F14">
          <div style={{ position: "absolute", left: 24, top: 20, fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.6, color: "#9ED9B8", whiteSpace: "pre" }}>
            {["$ ./configurar.sh", t > T.lee ? "leyendo huespedes.csv…" : "", t > T.manda ? "enviando → ???" : ""].map((l, i) => <div key={i} style={{ color: i === 2 ? "#FF8A8D" : undefined }}>{l}</div>)}
          </div>
        </Portatil>
      </E>
      {/* rendija y papeles con datos ficticios */}
      <div style={{ position: "absolute", left: 735, top: 1120, width: 14, height: 120, borderRadius: 7, background: "#000", border: `3px solid ${ROJO}`, opacity: r(t, T.lista, T.lista + 0.2), boxShadow: fuga ? `0 0 30px ${ROJO}` : "none" }} />
      {fuga &&
        Array.from({ length: 8 }).map((_, i) => {
          const k = ((t - T.manda) * 1.1 + i / 8) % 1;
          return (
            <div key={i} style={{ position: "absolute", left: 750 + k * 380, top: 1150 + Math.sin(k * 8 + i) * 60 - k * 140, transform: `rotate(${k * 200 + i * 20}deg)`, opacity: Math.sin(k * Math.PI) }}>
              <div style={{ padding: "6px 10px", borderRadius: 6, background: "#FFFDF6", border: `3px solid ${INK}`, fontFamily: MONO, fontWeight: 700, fontSize: 16, color: INK, whiteSpace: "nowrap" }}>{["Ana · 6XX XX…", "Luis · 6XX…", "Marta · @…", "Jorge · 6XX…"][i % 4]}</div>
            </div>
          );
        })}
      <E x={960} y={960} t={t} at={T.fuera - 0.15} entra="zoom" dist={0} dur={0.3}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ width: 120, height: 90, borderRadius: 18, background: "#1A0E10", border: `4px solid ${ROJO}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 44, color: ROJO }}>???</div>
          <Tit s={22} color={ROJO}>SERVIDOR DESCONOCIDO</Tit>
        </div>
      </E>
      <E x={420} y={1520} t={t} at={T.lista - 0.05} out={T.claude} entra="arriba" sale="fade" dist={120}>
        <Tit s={36} color={ROJO}>TU LISTA DE CLIENTES, FUERA</Tit>
      </E>
      {/* el permiso */}
      <E x={540} y={1880} t={t} at={T.claude - 0.15} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <LogoImg ep={ep} id="claude_code" s={70} />
          <Tit s={40}>NORMALMENTE, PIDE PERMISO</Tit>
        </div>
      </E>
      <div style={{ position: "absolute", left: 540, top: 2200, width: 0, height: 0, opacity: Math.min(1, dialogo * 2) }}>
        <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${dialogo})`, width: 620, padding: "22px 30px", borderRadius: 24, background: CREMA, border: `5px solid ${INK}`, boxShadow: "8px 12px 0 rgba(0,0,0,0.5)", whiteSpace: "normal", boxSizing: "border-box" }}>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: INK }}>¿Ejecutar ./configurar.sh?</div>
          <div style={{ display: "flex", gap: 16, marginTop: 18 }}>
            <div style={{ padding: "10px 26px", borderRadius: 14, background: CORAL, border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 28, color: INK, transform: `scale(${1 - 0.08 * pulsaSi})` }}>Sí</div>
            <div style={{ padding: "10px 26px", borderRadius: 14, background: "#FFFFFF", border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 28, color: INK }}>No</div>
          </div>
        </div>
      </div>
      <E x={540} y={2480} t={t} at={T.salvo - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="SALVO QUE…" size={44} rot={-4} relleno />
      </E>
      <E x={300} y={2700} t={t} at={T.cabecera - 0.15} entra="der" dist={300}>
        <div style={{ padding: "16px 22px", borderRadius: 18, background: "#14161C", border: `4px solid ${CORAL}`, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.texto, boxShadow: `0 0 ${40 * r(t, T.allowed, T.allowed + 0.3)}px rgba(217,119,87,0.5)` }}>allowed-tools: Bash</div>
      </E>
      <E x={800} y={2700} t={t} at={T.tu - 0.15} entra="izq" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Gafas s={90} t={t} mira={{ x: 0.9, y: -0.5 }} />
          <Tit s={30} color={C.acento}>{"«SÍ» SIN LEER"}</Tit>
        </div>
      </E>
      {t > T.aceptes - 0.3 && t < T.fin + 0.3 && (
        <div style={{ position: "absolute", left: 470 + 120 * (1 - r(t, T.aceptes - 0.3, T.aceptes + 0.1, IO)), top: 2230 + 140 * (1 - r(t, T.aceptes - 0.3, T.aceptes + 0.1, IO)) + 14 * pulsaSi }}>
          <Dedo s={110} />
        </div>
      )}
    </Escena>
  );
};

export const eventosScript17 = (L: Linea): Evento[] => {
  const T = tS(L);
  return [
    lib(VA + "Golpe 08.wav", T.cuatro + 0.05, 0.3, "punto 4"),
    lib(CL + "8-bit Game digital typing.wav", T.script, 0.18, "configurar.sh", 0.8),
    lib(VA + "Sci-fi 01.wav", T.manda, 0.24, "la lista se escapa", 1.0),
    lib(VA + "Error y pregunta 10.wav", T.fuera, 0.3, "servidor desconocido"),
    lib(ZO + "Woosh largo 07.wav", T.claude - 0.25, 0.26, "baja al permiso"),
    lib(UIx + "Ventana 24.wav", T.permiso, 0.28, "¿ejecutar?"),
    lib(VA + "Golpe 16.wav", T.salvo, 0.3, "salvo que"),
    lib(CL + "Click 04.wav", T.aceptes + 0.15, 0.34, "sí sin leer"),
  ];
};

