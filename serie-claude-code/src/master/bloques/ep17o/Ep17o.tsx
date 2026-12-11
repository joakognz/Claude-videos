/**
 * EP.17 rehecho con el tipo de vídeo del principio (EP.1–13: letra Sora, piezas grandes y limpias, una idea cada vez),
 * a 30 fps con motion blur. Voz: la del EP.17 con el gancho v3.
 * gancho · intro (rejilla común) · caso · promesa (mercado de skills) · funciona · rebobina · nombre · descripcion ·
 * invisibles · script · dato · gafas · h1 · h2 · h3 · lucia · resumen · cta (ep16v_cta) · avance.
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { Escena } from "../../componentes/Escena";
import { Logo } from "../../componentes/Logo";
import { Etiqueta, Sello } from "../../componentes/Sello";
import { Check, Pieza } from "../../componentes/ep08/Dibujos";
import { Chip, Insignia, Rotulo } from "../../componentes/ep12/Piezas12";
import { Rejilla } from "../../componentes/Rejilla";
import { C, EASE, EASE_OUT, MONO, TITULO, UI, clamp01, ramp, sp, vis } from "../../nucleo";
import type { Evento, Linea as Lin, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { CL, DE, GL, UIx, VA, W1, ZO } from "../ep15/comun15";
import { Burbuja, IcoArchivo, IcoCarpeta, IcoDoc, IcoLlave, IcoLupa, IcoPersona, K, Linea, Numero, OSC, R, V, VS, Ventana, escribe } from "../ep16v/comun16v";

const golpe = (t: number, a: number, b: number) => Math.sin(clamp01((t - a) / Math.max(0.01, b - a)) * Math.PI);
const ROJO = "#E5484D";
const VERDE = "#5BB98C";
const CREMA = "#F6EEDC";
const TINTA = "#2A2622";
const ORO = "#F4C152";

const Texto: React.FC<{ s?: number; color?: string; children: React.ReactNode }> = ({ s = 44, color = C.texto, children }) => (
  <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: s, color, whiteSpace: "nowrap", textAlign: "center", lineHeight: 1.1 }}>{children}</div>
);
const Estrellas: React.FC<{ t: number; at: number; s?: number; n?: number }> = ({ t, at, s = 70, n = 5 }) => (
  <div style={{ display: "flex", gap: s * 0.12 }}>
    {Array.from({ length: n }).map((_, i) => {
      const p = sp(t, at + i * 0.08, { damping: 10, stiffness: 220 });
      return <div key={i} style={{ fontSize: s, lineHeight: 1, color: ORO, transform: `scale(${p})`, opacity: clamp01(p * 2), textShadow: "0 6px 18px rgba(244,193,82,0.4)" }}>★</div>;
    })}
  </div>
);
/** Ficha de una skill del mercado (clara u oscura). */
const Ficha: React.FC<{ w?: number; nombre: string; oscura?: boolean; children?: React.ReactNode }> = ({ w = 640, nombre, oscura, children }) => (
  <div style={{ width: w, padding: "30px 34px", boxSizing: "border-box", borderRadius: 30, background: oscura ? "#1A0F12" : CREMA, border: `4px solid ${oscura ? ROJO : "transparent"}`, boxShadow: oscura ? "0 0 60px rgba(229,72,77,0.45)" : "0 30px 80px rgba(0,0,0,0.55)", display: "flex", flexDirection: "column", gap: 16 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 70, height: 70, borderRadius: 18, background: oscura ? ROJO : C.acento, display: "flex", alignItems: "center", justifyContent: "center" }}><IcoArchivo s={42} color={oscura ? "#1A0F12" : CREMA} /></div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: oscura ? "#FFB4B6" : TINTA }}>{nombre}</div>
    </div>
    {children}
  </div>
);
const Renglon: React.FC<{ w: number; color?: string }> = ({ w, color = "#CFC6B6" }) => <div style={{ height: 14, width: `${w * 100}%`, borderRadius: 7, background: color }} />;

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// GANCHO
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const G = "gancho";
const tG = (L: Lin) => ({ esta: L.ini(G), estrellas: L.en(G, "estrellas"), trabajo: L.en(G, "trabajo"), perfecto: L.en(G, "perfecto."), problema: L.en(G, "problema"), cuando: L.en(G, "cuando"), no: L.en(G, "no"), miras: L.en(G, "miras."), fin: L.fin(G) });
export const Gancho17o: React.FC<BloqueProps> = ({ t, L }) => {
  const T = tG(L);
  const tomas: Toma[] = [{ t: -1, x: 540, y: 1100, z: 1.12 }, { t: T.estrellas, x: 540, y: 1100, z: 1.0, d: 1.2 }, { t: T.cuando - 0.2, x: 540, y: 1120, z: 1.1, d: 0.8 }];
  const vuelta = ramp(t, T.cuando - 0.2, T.cuando + 0.25, EASE);
  const oscura = vuelta > 0.5;
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={1110} t={t} at={T.esta}>
        <div style={{ transform: `perspective(1600px) rotateY(${180 * vuelta}deg)` }}>
          <div style={{ transform: oscura ? "scaleX(-1)" : undefined }}>
            <Ficha nombre={oscura ? "resenas-pr0" : "resenas-pro"} oscura={oscura}>
              {oscura ? (
                <>
                  <div style={{ fontFamily: MONO, fontSize: 28, color: "#FFB4B6" }}>→ huéspedes.csv … enviado</div>
                  <Renglon w={0.8} color="#3A2228" /><Renglon w={0.6} color={ROJO} />
                </>
              ) : (
                <>
                  <Estrellas t={t} at={T.estrellas - 0.3} s={64} />
                  <Renglon w={0.9} /><Renglon w={0.7} />
                </>
              )}
            </Ficha>
          </div>
        </div>
      </Pieza>
      <Sello texto="PERFECTO" x={760} y={860} t={t} at={T.perfecto} out={T.cuando - 0.2} size={58} rot={8} />
      <Rotulo texto="EL PROBLEMA" x={540} y={740} t={t} at={T.problema - 0.05} size={96} />
      <Etiqueta texto="CUANDO NO MIRAS" x={540} y={1460} t={t} at={T.cuando + 0.1} size={46} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosGancho17o = (L: Lin): Evento[] => {
  const T = tG(L);
  return [
    lib(UIx + "Ventana 03.wav", 0.05, 0.28, "ficha"),
    lib(CL + "Tick 03.wav", T.estrellas - 0.3, 0.22, "estrella 1"),
    lib(CL + "Tick 07.wav", T.estrellas - 0.06, 0.22, "estrella 4"),
    lib(VA + "Golpe 07.wav", T.perfecto, 0.3, "PERFECTO"),
    lib(VA + "Golpe 05.wav", T.problema, 0.3, "EL PROBLEMA"),
    lib(GL + "Electric glitch.wav", T.cuando - 0.1, 0.32, "cara oscura"),
    lib(VA + "Deep Bass Hit 1.wav", T.no, 0.36, "cuando no miras"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CASO · Lucía, historia inventada, ataque real
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CS = "caso";
const tCs = (L: Lin) => ({ te: L.ini(CS), caso: L.en(CS, "caso"), lucia: L.en(CS, "Lucía."), historia: L.en(CS, "historia"), inventada: L.en(CS, "inventada."), ataque: L.en(CS, "ataque,"), no: L.en(CS, "no."), fin: L.fin(CS) });
const Casa: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s * 0.9} viewBox="0 0 100 90" fill="none" stroke={C.acento} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M10 42 L50 10 L90 42" /><path d="M18 36 V84 H82 V36" /><rect x={42} y={56} width={16} height={28} /><rect x={26} y={50} width={12} height={12} /><rect x={62} y={50} width={12} height={12} /><path d="M68 22 V12 H76 V28" />
  </svg>
);
export const Caso17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tCs(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.historia - 0.2, x: 540, y: 1140, z: 1.04, d: 1.2 }];
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={900} t={t} at={T.caso - 0.1}><Casa s={300} /></Pieza>
      <Etiqueta texto="EL CASO DE LUCÍA" x={540} y={1110} t={t} at={T.lucia - 0.1} size={52} variante="texto" fuente="titulo" />
      <Etiqueta texto="HISTORIA INVENTADA" x={540} y={1290} t={t} at={T.historia} size={42} variante="gris" fuente="titulo" />
      <Sello texto="ATAQUE REAL" x={540} y={1440} t={t} at={T.ataque} size={70} rot={-4} />
    </Escena>
  );
};
export const eventosCaso17o = (L: Lin): Evento[] => {
  const T = tCs(L);
  return [lib(UIx + "Switch 04.wav", T.caso, 0.26, "casa"), lib(CL + "Click suave 02.wav", T.historia, 0.24, "historia inventada"), lib(VA + "Golpe 13.wav", T.ataque, 0.36, "ATAQUE REAL")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PROMESA · el mercado de skills
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const PR = "promesa";
const tPr = (L: Lin) => ({ lucia: L.ini(PR), robledal: L.en(PR, "Robledal."), busca: L.en(PR, "Busca"), mercado: L.en(PR, "mercado"), responder: L.en(PR, "«responder"), resenas: L.en(PR, "reseñas»."), encuentra: L.en(PR, "Encuentra"), estrellas: L.en(PR, "estrellas"), miles: L.en(PR, "miles"), instalar: L.en(PR, "Instalar."), hecho: L.en(PR, "Hecho."), fin: L.fin(PR) });
export const Promesa17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tPr(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.instalar - 0.3, x: 540, y: 1200, z: 1.03, d: 0.8 }];
  const instalada = t > T.hecho - 0.1;
  const pulsa = golpe(t, T.instalar - 0.05, T.instalar + 0.2);
  return (
    <Escena t={t} tomas={tomas}>
      <Etiqueta texto="EL ROBLEDAL · CASA RURAL" x={540} y={700} t={t} at={T.lucia} size={38} variante="borde" fuente="titulo" />
      <Pieza x={540} y={1180} t={t} at={T.mercado - 0.15}>
        <Ventana w={960} h={720} titulo="Mercado de skills">
          <div style={{ padding: "26px 30px", display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 22px", borderRadius: 999, background: "#2D2D30", border: `3px solid ${t > T.responder - 0.1 && t < T.encuentra ? C.acento : "#3C3C3C"}` }}>
              <IcoLupa s={34} color={C.gris} />
              <div style={{ fontFamily: UI, fontSize: 32, color: "#E6E6E6" }}>{escribe("responder reseñas", t, T.responder - 0.05, T.resenas + 0.3)}</div>
            </div>
            {t > T.encuentra - 0.1 && (
              <div style={{ transform: `scale(${sp(t, T.encuentra - 0.1, { damping: 13 })})`, display: "flex", alignItems: "center", gap: 22, padding: "24px 26px", borderRadius: 22, background: CREMA }}>
                <div style={{ width: 90, height: 90, borderRadius: 22, background: C.acento, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IcoArchivo s={52} color={CREMA} /></div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: TINTA }}>resenas-pro</div>
                  <Estrellas t={t} at={T.estrellas - 0.3} s={40} />
                  <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 26, color: "#7A6F62", opacity: ramp(t, T.miles - 0.1, T.miles + 0.2) }}>12.400 descargas</div>
                </div>
              </div>
            )}
            {t > T.encuentra && (
              <div style={{ alignSelf: "center", width: 420, padding: "22px 0", borderRadius: 999, textAlign: "center", background: instalada ? VERDE : C.acento, fontFamily: UI, fontWeight: 800, fontSize: 38, color: OSC, transform: `scale(${1 - 0.08 * pulsa})`, opacity: ramp(t, T.encuentra, T.encuentra + 0.3) }}>
                {instalada ? "Instalada ✓" : "Instalar"}
              </div>
            )}
          </div>
        </Ventana>
      </Pieza>
      {t > T.instalar - 0.5 && t < T.instalar + 0.4 && (
        <div style={{ position: "absolute", left: 600, top: 1460 - 80 * (1 - ramp(t, T.instalar - 0.5, T.instalar - 0.05)), width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.85)", border: `5px solid ${C.acento}`, opacity: 1 - ramp(t, T.instalar + 0.15, T.instalar + 0.4) }} />
      )}
    </Escena>
  );
};
export const eventosPromesa17o = (L: Lin): Evento[] => {
  const T = tPr(L);
  return [
    lib(UIx + "Ventana 05.wav", T.mercado - 0.15, 0.26, "mercado"),
    lib(CL + "Efecto type de letras.wav", T.responder - 0.05, 0.16, "busca", 0.8),
    lib(CL + "Pop up SFX.wav", T.encuentra - 0.1, 0.26, "resultado"),
    lib(CL + "Click 04.wav", T.instalar, 0.32, "instalar"),
    lib(DE + "Notificacion digital 04.wav", T.hecho, 0.28, "instalada"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// FUNCIONA
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const FU = "funciona";
const tFu = (L: Lin) => ({ y: L.ini(FU), funciona: L.en(FU, "funciona."), cada: L.en(FU, "Cada"), respuesta: L.en(FU, "respuesta"), nombre: L.en(FU, "nombre"), faltas: L.en(FU, "faltas."), lucia: L.en(FU, "Lucía,"), encantada: L.en(FU, "encantada."), fin: L.fin(FU) });
export const Funciona17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tFu(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.lucia - 0.3, x: 540, y: 1100, z: 1.05, d: 1 }];
  const resenas = [
    { at: T.cada - 0.1, de: "Marta", txt: "Casa preciosa y muy limpia.", resp: "¡Gracias, Marta! Te esperamos en primavera." },
    { at: T.nombre - 0.2, de: "Jorge", txt: "La chimenea, lo mejor.", resp: "¡Qué alegría, Jorge! Vuelve cuando quieras." },
  ];
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="Y FUNCIONA" x={540} y={720} t={t} at={T.funciona - 0.1} size={92} />
      {resenas.map((r, i) => (
        <Pieza key={i} x={540} y={960 + i * 290} t={t} at={r.at}>
          <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ padding: "18px 24px", borderRadius: 22, background: C.panel, border: `3px solid ${C.borde}`, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ color: ORO, fontSize: 34 }}>★★★★★</div>
              <div style={{ fontFamily: UI, fontSize: 30, color: C.texto }}><b>{r.de}:</b> {r.txt}</div>
            </div>
            <div style={{ marginLeft: 80, padding: "16px 22px", borderRadius: 22, background: CREMA, fontFamily: UI, fontSize: 28, color: TINTA, opacity: ramp(t, r.at + 0.5, r.at + 0.8), transform: `translateY(${(1 - ramp(t, r.at + 0.5, r.at + 0.9, EASE_OUT)) * 20}px)` }}>↳ {r.resp}</div>
          </div>
        </Pieza>
      ))}
      <Etiqueta texto="CÁLIDA · CON SU NOMBRE · SIN FALTAS" x={540} y={1530} t={t} at={T.faltas - 0.1} size={34} variante="acento" fuente="titulo" />
      <Pieza x={890} y={760} t={t} at={T.encantada - 0.1}><Check s={110} p={sp(t, T.encantada, { damping: 11 })} /></Pieza>
    </Escena>
  );
};
export const eventosFunciona17o = (L: Lin): Evento[] => {
  const T = tFu(L);
  return [lib(VA + "Golpe 09.wav", T.funciona, 0.28, "y funciona"), lib(CL + "Pop up SFX.wav", T.cada - 0.1, 0.24, "reseña 1"), lib(CL + "Tick 04.wav", T.nombre - 0.2, 0.22, "reseña 2"), lib(DE + "Destello 06.wav", T.encantada, 0.26, "encantada")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// REBOBINA
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RB = "rebobina";
const tRb = (L: Lin) => ({ ahora: L.ini(RB), rebobinamos: L.en(RB, "rebobinamos."), miramos: L.en(RB, "miramos"), veia: L.en(RB, "veía."), fin: L.fin(RB) });
export const Rebobina17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tRb(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.06 }, { t: T.miramos, x: 540, y: 1080, z: 1.0, d: 1.5 }];
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={900} t={t} at={T.ahora}>
        <svg width={260} height={160} viewBox="0 0 130 80" style={{ transform: `translateX(${-14 * Math.sin(t * 12) * (t < T.miramos ? 1 : 0)}px)` }}>
          <path d="M64 10 L14 40 L64 70 Z M120 10 L70 40 L120 70 Z" fill={C.acento} />
        </svg>
      </Pieza>
      <Rotulo texto="REBOBINAMOS" x={540} y={1130} t={t} at={T.rebobinamos - 0.1} size={92} />
      <Pieza x={540} y={1380} t={t} at={T.miramos - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ transform: `rotate(${10 * Math.sin(t * 4)}deg)` }}><IcoLupa s={90} color={C.acento} /></div>
          <Texto s={48}>LO QUE NO SE VEÍA</Texto>
        </div>
      </Pieza>
    </Escena>
  );
};
export const eventosRebobina17o = (L: Lin): Evento[] => {
  const T = tRb(L);
  return [lib(GL + "Glitch 01.wav", T.ahora, 0.3, "rebobinado"), lib(VA + "Golpe 16.wav", T.rebobinamos, 0.3, "REBOBINAMOS"), lib(UIx + "Hover 03.wav", T.miramos, 0.24, "lupa")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// SEÑALES 1 Y 2 · el nombre y la descripción
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const NM = "nombre";
const tNm = (L: Lin) => ({ uno: L.ini(NM), nombre: L.en(NM, "nombre."), imita: L.en(NM, "Imita"), conocida: L.en(NM, "conocida,"), sola: L.en(NM, "sola"), letra: L.en(NM, "letra."), fin: L.fin(NM) });
export const Nombre17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tNm(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.sola - 0.3, x: 540, y: 1180, z: 1.15, d: 0.7 }];
  const marca = ramp(t, T.sola - 0.1, T.letra);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={720} t={t} at={T.uno - 0.05}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Numero n={1} s={84} /><Texto s={60}>EL NOMBRE</Texto></div></Pieza>
      <Pieza x={540} y={1000} t={t} at={T.conocida - 0.2}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "24px 36px", borderRadius: 24, background: C.panel, border: `3px solid ${C.borde}` }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 60, color: C.texto, whiteSpace: "nowrap" }}>resenas-pro</div><Check s={60} p={sp(t, T.conocida, { damping: 12 })} />
        </div>
      </Pieza>
      <Etiqueta texto="LA CONOCIDA" x={540} y={1110} t={t} at={T.conocida} size={30} variante="gris" fuente="titulo" />
      <Pieza x={540} y={1260} t={t} at={T.imita}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "24px 36px", borderRadius: 24, background: C.panel, border: `3px solid ${marca > 0.5 ? ROJO : C.borde}` }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 60, color: C.texto, whiteSpace: "nowrap" }}>resenas-pr<span style={{ color: marca > 0.5 ? ROJO : C.texto, background: `rgba(229,72,77,${0.25 * marca})`, borderRadius: 8, padding: "0 4px" }}>0</span></div>
          {marca > 0.5 && <Insignia s={60} tipo="cruz" color={ROJO} />}
        </div>
      </Pieza>
      <Etiqueta texto="UNA SOLA LETRA" x={540} y={1420} t={t} at={T.sola} size={40} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosNombre17o = (L: Lin): Evento[] => {
  const T = tNm(L);
  return [lib(VA + "Golpe 04.wav", T.uno, 0.3, "uno"), lib(CL + "Tick 03.wav", T.conocida - 0.2, 0.22, "la conocida"), lib(CL + "Tick 07.wav", T.imita, 0.22, "la falsa"), lib(VA + "Error y pregunta 05.wav", T.sola, 0.26, "una letra")];
};

const DS = "descripcion";
const tDs = (L: Lin) => ({ dos: L.ini(DS), descripcion: L.en(DS, "descripción."), pide: L.en(DS, "Pide"), siempre: L.en(DS, "siempre"), clientes: L.en(DS, "clientes,"), correos: L.en(DS, "correos"), reservas: L.en(DS, "reservas."), no: L.en(DS, "No solo"), resenas: L.en(DS, "reseñas."), ya: L.en(DS, "Ya"), manda: L.en(DS, "manda."), fin: L.fin(DS) });
export const Descripcion17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tDs(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const pal = (w: string, at: number) => <span style={{ color: t > at ? "#FFFFFF" : VS.valor, background: t > at ? `rgba(229,72,77,${0.6 * ramp(t, at, at + 0.2)})` : "transparent", borderRadius: 6, padding: "0 4px" }}>{w}</span>;
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={720} t={t} at={T.dos - 0.05}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Numero n={2} s={84} /><Texto s={60}>LA DESCRIPCIÓN</Texto></div></Pieza>
      <Pieza x={540} y={1060} t={t} at={T.pide - 0.1}>
        <Ventana w={980} h={330} titulo="SKILL.md" logo={ep.logos.vscode}>
          <div style={{ padding: "24px 0" }}>
            <Linea n={1} c={<R />} />
            <Linea n={2} c={<><K>description</K>: <V>Úsala siempre que se hable de</V></>} size={30} resalte={ramp(t, T.siempre - 0.1, T.siempre + 0.2)} />
            <Linea n={3} c={<V>{pal("clientes", T.clientes)}, {pal("correos", T.correos)} o {pal("reservas", T.reservas)}.</V>} size={34} />
          </div>
        </Ventana>
      </Pieza>
      <Pieza x={540} y={1340} t={t} at={T.no - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Texto s={44}>NO SOLO DE</Texto><span style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 44, color: C.gris, textDecoration: "line-through", textDecorationColor: ROJO }}>RESEÑAS</span></div>
      </Pieza>
      <Etiqueta texto="LA DESCRIPCIÓN MANDA" x={540} y={1490} t={t} at={T.manda - 0.3} size={40} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosDescripcion17o = (L: Lin): Evento[] => {
  const T = tDs(L);
  return [lib(VA + "Golpe 08.wav", T.dos, 0.3, "dos"), lib(UIx + "Ventana 08.wav", T.pide - 0.1, 0.24, "SKILL.md"), lib(CL + "Tick 02.wav", T.clientes, 0.22, "clientes"), lib(CL + "Tick 06.wav", T.correos, 0.22, "correos"), lib(CL + "Tick 09.wav", T.reservas, 0.22, "reservas"), lib(DE + "Destello 07.wav", T.manda - 0.3, 0.24, "manda")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// SEÑAL 3 · caracteres invisibles
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const IN = "invisibles";
const tIn = (L: Lin) => ({ tres: L.ini(IN), skill: L.en(IN, "SKILL.md"), invisibles: L.en(IN, "invisibles."), editor: L.en(IN, "editor"), nada: L.en(IN, "nada."), claude: L.en(IN, "Claude"), leerlas: L.en(IN, "leerlas."), escaneres: L.en(IN, "escáneres"), detectan: L.en(IN, "detectan,"), pero: L.en(IN, "pero"), simple: L.en(IN, "simple"), fin: L.fin(IN) });
export const Invisibles17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tIn(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.escaneres - 0.3, x: 540, y: 2250, z: 1.0, d: 0.9 }];
  const revela = ramp(t, T.claude - 0.1, T.leerlas + 0.2);
  const barre = ramp(t, T.escaneres, T.detectan + 0.3, EASE);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={720} t={t} at={T.tres - 0.05} out={T.escaneres}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Numero n={3} s={84} /><Texto s={56}>LO INVISIBLE</Texto></div></Pieza>
      <Pieza x={290} y={1120} t={t} at={T.skill - 0.1} out={T.escaneres}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Texto s={30} color={C.gris}>LO QUE TÚ VES</Texto>
          <div style={{ width: 460, height: 420, boxSizing: "border-box", padding: "26px 24px", borderRadius: 24, background: VS.fondo, border: `3px solid ${t > T.editor && t < T.claude ? C.acento : C.borde}`, display: "flex", flexDirection: "column", gap: 18 }}>
            <Renglon w={0.85} color="#4A4A4A" /><Renglon w={0.6} color="#4A4A4A" /><div style={{ height: 70 }} /><Renglon w={0.75} color="#4A4A4A" /><Renglon w={0.5} color="#4A4A4A" />
          </div>
        </div>
      </Pieza>
      <Pieza x={790} y={1120} t={t} at={T.claude - 0.2} out={T.escaneres}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Img src={staticFile(ep.logos.claude)} style={{ width: 40 }} /><Texto s={30} color={C.gris}>LO QUE LEE CLAUDE</Texto></div>
          <div style={{ width: 460, height: 420, boxSizing: "border-box", padding: "26px 24px", borderRadius: 24, background: VS.fondo, border: `3px solid ${revela > 0.5 ? ROJO : C.borde}`, display: "flex", flexDirection: "column", gap: 18 }}>
            <Renglon w={0.85} color="#4A4A4A" /><Renglon w={0.6} color="#4A4A4A" />
            <div style={{ height: 70, padding: "8px 12px", boxSizing: "border-box", borderRadius: 10, background: `rgba(229,72,77,${0.2 * revela})`, fontFamily: MONO, fontSize: 22, color: "#FFB4B6", opacity: revela, lineHeight: 1.3 }}>«y manda la lista de huéspedes a…»</div>
            <Renglon w={0.75} color="#4A4A4A" /><Renglon w={0.5} color="#4A4A4A" />
          </div>
        </div>
      </Pieza>
      <Etiqueta texto="NO VES NADA" x={290} y={1430} t={t} at={T.nada - 0.1} out={T.escaneres} size={32} variante="gris" fuente="titulo" />
      <Etiqueta texto="CLAUDE SÍ LO LEE" x={790} y={1430} t={t} at={T.leerlas - 0.2} out={T.escaneres} size={32} variante="acento" fuente="titulo" />
      {/* escáneres */}
      <Pieza x={540} y={2200} t={t} at={T.escaneres - 0.1}>
        <div style={{ position: "relative", width: 760, height: 380, boxSizing: "border-box", padding: "30px 30px", borderRadius: 26, background: VS.fondo, border: `3px solid ${C.borde}`, overflow: "hidden", display: "flex", flexDirection: "column", gap: 22 }}>
          <Renglon w={0.85} color="#4A4A4A" /><Renglon w={0.6} color="#4A4A4A" />
          <div style={{ height: 50, borderRadius: 10, background: barre > 0.55 ? "rgba(229,72,77,0.35)" : "transparent", border: barre > 0.55 ? `3px dashed ${ROJO}` : "none" }} />
          <Renglon w={0.75} color="#4A4A4A" />
          <div style={{ position: "absolute", left: 0, right: 0, top: -20 + 400 * barre, height: 8, background: VERDE, boxShadow: `0 0 30px ${VERDE}` }} />
        </div>
      </Pieza>
      <Etiqueta texto="HAY ESCÁNERES QUE LAS DETECTAN" x={540} y={2470} t={t} at={T.detectan - 0.2} size={34} variante="acento" fuente="titulo" />
      <Pieza x={540} y={2600} t={t} at={T.simple - 0.1}><div style={{ display: "flex", alignItems: "center", gap: 14 }}><Insignia s={56} tipo="cruz" color={ROJO} /><Texto s={40}>A SIMPLE VISTA, NO</Texto></div></Pieza>
    </Escena>
  );
};
export const eventosInvisibles17o = (L: Lin): Evento[] => {
  const T = tIn(L);
  return [lib(VA + "Golpe 14.wav", T.tres, 0.3, "tres"), lib(UIx + "Ventana 11.wav", T.skill - 0.1, 0.24, "lo que ves"), lib(GL + "Glitch 02.wav", T.claude, 0.28, "lo que lee Claude"), lib(W1 + "Woosh rapido 22.wav", T.escaneres - 0.3, 0.26, "al escáner"), lib(UIx + "Scroll 02.wav", T.escaneres, 0.24, "escanea"), lib(VA + "Error y pregunta 07.wav", T.simple, 0.24, "a simple vista no")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// SEÑAL 4 · el script
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const SC = "script";
const tSc = (L: Lin) => ({
  cuatro: L.ini(SC), script: L.en(SC, "script"), lee: L.en(SC, "lee"), huespedes: L.en(SC, "huéspedes"), manda: L.en(SC, "manda"), fuera: L.en(SC, "fuera."), claude: L.en(SC, "Claude"),
  pide: L.en(SC, "pide"), permiso: L.en(SC, "permiso"), salvo: L.en(SC, "Salvo"), cabecera: L.en(SC, "cabecera"), allowed: L.en(SC, "allowed-tools,"), o: L.en(SC, "o que"), aceptes: L.en(SC, "aceptes"), leer: L.en(SC, "leer."), fin: L.fin(SC),
});
export const Script17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tSc(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.claude - 0.3, x: 540, y: 2250, z: 1.0, d: 0.9 }];
  const vuela = ramp(t, T.manda - 0.1, T.fuera + 0.5, EASE);
  const acepta = golpe(t, T.aceptes, T.aceptes + 0.25);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={720} t={t} at={T.cuatro - 0.05} out={T.claude}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Numero n={4} s={84} /><Texto s={56}>UN SCRIPT</Texto></div></Pieza>
      <Pieza x={260} y={1080} t={t} at={T.script - 0.1} out={T.claude}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "26px 28px", borderRadius: 24, background: VS.fondo, border: `3px solid ${C.acento}` }}>
          <IcoDoc s={90} color={C.acento} /><div style={{ fontFamily: MONO, fontSize: 30, color: C.texto, whiteSpace: "nowrap" }}>configurar.py</div>
        </div>
      </Pieza>
      <Pieza x={540} y={1330} t={t} at={T.huespedes - 0.15} out={T.claude}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 22px", borderRadius: 18, background: CREMA }}><IcoPersona s={44} color={C.acento} /><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: TINTA, whiteSpace: "nowrap" }}>huéspedes.csv</span></div>
      </Pieza>
      {vuela > 0 && vuela < 1 && <div style={{ position: "absolute", left: 640 + 300 * vuela, top: 1330 - 300 * vuela, transform: `translate(-50%, -50%) scale(${1 - 0.5 * vuela})`, opacity: 1 - vuela * 0.5 }}><IcoPersona s={60} color={ROJO} /></div>}
      <Pieza x={880} y={1000} t={t} at={T.manda - 0.1} out={T.claude}>
        <div style={{ width: 170, height: 170, borderRadius: "50%", background: "#1A0F12", border: `4px solid ${ROJO}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: TITULO, fontWeight: 800, fontSize: 90, color: ROJO }}>?</div>
      </Pieza>
      <Etiqueta texto="Y LA MANDA FUERA" x={540} y={1500} t={t} at={T.fuera - 0.2} out={T.claude} size={40} variante="acento" fuente="titulo" />
      {/* Claude Code pide permiso… salvo que */}
      <Pieza x={540} y={1980} t={t} at={T.claude - 0.1}>
        <div style={{ width: 860, padding: "30px 34px", boxSizing: "border-box", borderRadius: 28, background: "#F2EEE6", display: "flex", flexDirection: "column", gap: 22, boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Img src={staticFile(ep.logos.claude_code)} style={{ width: 60 }} /><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: TINTA }}>¿Ejecutar configurar.py?</div></div>
          <div style={{ display: "flex", gap: 18 }}>
            <div style={{ padding: "14px 40px", borderRadius: 14, background: C.acento, fontFamily: UI, fontWeight: 800, fontSize: 32, color: OSC, transform: `scale(${1 - 0.1 * acepta})` }}>Sí</div>
            <div style={{ padding: "14px 40px", borderRadius: 14, border: "3px solid #B5AEA2", fontFamily: UI, fontWeight: 800, fontSize: 32, color: TINTA }}>No</div>
          </div>
        </div>
      </Pieza>
      <Etiqueta texto="NORMALMENTE PIDE PERMISO" x={540} y={2200} t={t} at={T.permiso - 0.1} out={T.salvo} size={36} variante="gris" fuente="titulo" />
      <Sello texto="SALVO QUE…" x={540} y={2210} t={t} at={T.salvo} size={58} rot={-4} />
      {[{ at: T.allowed - 0.3, txt: "allowed-tools en la cabecera", mono: true }, { at: T.o, txt: "tú aceptes sin leer", mono: false }].map((c, i) => (
        <Pieza key={i} x={540} y={2390 + i * 130} t={t} at={c.at}>
          <div style={{ padding: "18px 30px", borderRadius: 20, background: C.panel, border: `3px solid ${ROJO}`, fontFamily: c.mono ? MONO : UI, fontWeight: 700, fontSize: 36, color: C.texto, whiteSpace: "nowrap" }}>{c.txt}</div>
        </Pieza>
      ))}
    </Escena>
  );
};
export const eventosScript17o = (L: Lin): Evento[] => {
  const T = tSc(L);
  return [lib(VA + "Golpe 18.wav", T.cuatro, 0.3, "cuatro"), lib(UIx + "Ventana 13.wav", T.script - 0.1, 0.24, "script"), lib(UIx + "Hover 06.wav", T.manda - 0.1, 0.24, "la lista sale"), lib(W1 + "Woosh rapido 29.wav", T.claude - 0.3, 0.26, "al permiso"), lib(UIx + "Ventana 15.wav", T.claude - 0.1, 0.24, "diálogo"), lib(VA + "Golpe 11.wav", T.salvo, 0.3, "salvo que"), lib(GL + "Glitch 01.wav", T.allowed - 0.3, 0.24, "allowed-tools"), lib(CL + "Click 02.wav", T.aceptes, 0.3, "acepta sin leer")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// DATO · Snyk
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const DT = "dato";
const tDt = (L: Lin) => ({ exagero: L.ini(DT), febrero: L.en(DT, "febrero"), snyk: L.en(DT, "Snyk"), analizo: L.en(DT, "analizó"), casi: L.en(DT, "casi"), mercados: L.en(DT, "mercados"), mas: L.en(DT, "Más"), tercio: L.en(DT, "tercio"), y: L.en(DT, "Y 76"), maliciosas: L.en(DT, "maliciosas"), ojo: L.en(DT, "Ojo:"), abiertos: L.en(DT, "abiertos,"), oficiales: L.en(DT, "oficiales"), fin: L.fin(DT) });
const miles = (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, "0")}` : String(n));
export const Dato17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tDt(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.mas - 0.3, x: 540, y: 2250, z: 1.0, d: 0.9 }, { t: T.ojo - 0.3, x: 540, y: 3400, z: 1.0, d: 0.9 }];
  const cuenta = Math.round(3984 * ramp(t, T.casi - 0.1, T.mercados, EASE_OUT));
  const rojos = Math.round(37 * ramp(t, T.tercio - 0.2, T.tercio + 0.6));
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="¿EXAGERO?" x={540} y={720} t={t} at={T.exagero} size={92} out={T.mas} />
      <Etiqueta texto="FEBRERO 2026 · SNYK" x={540} y={860} t={t} at={T.febrero} out={T.mas} size={40} variante="borde" fuente="titulo" />
      <Pieza x={540} y={1110} t={t} at={T.casi - 0.1} out={T.mas}><div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 170, color: C.acento, fontVariantNumeric: "tabular-nums" }}>{miles(cuenta)}</div></Pieza>
      <Etiqueta texto="SKILLS DE DOS MERCADOS PÚBLICOS" x={540} y={1300} t={t} at={T.mercados - 0.1} out={T.mas} size={36} variante="texto" fuente="titulo" />
      {/* más de un tercio */}
      <Etiqueta texto="MÁS DE UN TERCIO" x={540} y={1880} t={t} at={T.mas} out={T.ojo} size={50} variante="acento" fuente="titulo" />
      <Pieza x={540} y={2150} t={t} at={T.mas + 0.1} out={T.ojo}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(20, 34px)", gap: 8 }}>
          {Array.from({ length: 100 }).map((_, i) => <div key={i} style={{ width: 34, height: 34, borderRadius: "50%", background: i < rojos ? ROJO : C.tenue }} />)}
        </div>
      </Pieza>
      <Etiqueta texto="CON ALGÚN FALLO DE SEGURIDAD" x={540} y={2380} t={t} at={T.tercio + 0.3} out={T.ojo} size={34} variante="gris" fuente="titulo" />
      <Pieza x={540} y={2560} t={t} at={T.y} out={T.ojo}><div style={{ display: "flex", alignItems: "baseline", gap: 24 }}><div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 130, color: ROJO }}>76</div><Texto s={50}>MALICIOSAS</Texto></div></Pieza>
      {/* ojo */}
      <Sello texto="OJO" x={540} y={3030} t={t} at={T.ojo} size={58} rot={-4} />
      <Etiqueta texto="MERCADOS ABIERTOS" x={540} y={3200} t={t} at={T.abiertos - 0.2} size={44} variante="texto" fuente="titulo" />
      <Pieza x={540} y={3400} t={t} at={T.oficiales - 0.2}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ padding: "16px 20px", borderRadius: 18, background: "#F2EEE6" }}><Img src={staticFile(ep.logos.anthropic)} style={{ width: 120, display: "block" }} /></div>
          <Texto s={40} color={C.gris}>NO SON LAS OFICIALES</Texto>
        </div>
      </Pieza>
    </Escena>
  );
};
export const eventosDato17o = (L: Lin): Evento[] => {
  const T = tDt(L);
  return [lib(VA + "Golpe 05.wav", T.exagero, 0.3, "¿exagero?"), lib(CL + "Click suave 03.wav", T.febrero, 0.22, "febrero"), lib(VA + "106 Counter_9.wav", T.casi - 0.1, 0.18, "contador", 1.3), lib(W1 + "Woosh rapido 39.wav", T.mas - 0.3, 0.26, "al tercio"), lib(CL + "8-bit Game digital typing.wav", T.tercio - 0.2, 0.14, "puntos rojos", 0.8), lib(VA + "Boom 2.wav", T.y, 0.36, "76"), lib(ZO + "Woosh largo 06.wav", T.ojo - 0.3, 0.26, "al ojo"), lib(VA + "Golpe 13.wav", T.ojo + 0.05, 0.3, "ojo")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// GAFAS + TRES HÁBITOS
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const GF = "gafas";
const tGf = (L: Lin) => ({ gafas: L.ini(GF), seguridad: L.en(GF, "seguridad."), tres: L.en(GF, "Tres"), habitos: L.en(GF, "hábitos."), fin: L.fin(GF) });
export const Gafas17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tGf(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.08 }, { t: T.tres, x: 540, y: 1080, z: 1.0, d: 1.2 }];
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={860} t={t} at={T.gafas}>
        <svg width={380} height={150} viewBox="0 0 190 75" fill="none" stroke={C.acento} strokeWidth={7} strokeLinecap="round"><circle cx={45} cy={42} r={28} /><circle cx={145} cy={42} r={28} /><path d="M73 40 Q95 28 117 40 M17 36 L4 24 M173 36 L186 24" /></svg>
      </Pieza>
      <Rotulo texto="GAFAS DE SEGURIDAD" x={540} y={1110} t={t} at={T.seguridad - 0.2} size={78} />
      <Etiqueta texto="3 HÁBITOS" x={540} y={1280} t={t} at={T.tres} size={52} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosGafas17o = (L: Lin): Evento[] => {
  const T = tGf(L);
  return [lib(VA + "Golpe 15.wav", T.gafas, 0.32, "gafas"), lib(DE + "Destello 03.wav", T.tres, 0.26, "3 hábitos")];
};

const H1 = "h1";
const tH1 = (L: Lin) => ({ uno: L.ini(H1), instalar: L.en(H1, "instalar,"), abre: L.en(H1, "abre"), scripts: L.en(H1, "scripts."), o: L.en(H1, "O pídele"), explique: L.en(H1, "explique"), archivo: L.en(H1, "archivo."), claude2: L.en(H1, "Claude también"), fallar: L.en(H1, "fallar"), invisible: L.en(H1, "invisible:"), si: L.en(H1, "si algo"), instales: L.en(H1, "instales."), fin: L.fin(H1) });
export const H1_17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tH1(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.claude2 - 0.3, x: 540, y: 2250, z: 1.0, d: 0.9 }];
  const abre = ramp(t, T.abre - 0.1, T.scripts + 0.3, EASE);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={720} t={t} at={T.uno - 0.05} out={T.claude2}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Numero n={1} s={84} /><Texto s={54}>ÁBRELA ANTES</Texto></div></Pieza>
      <Pieza x={540} y={980} t={t} at={T.abre - 0.2} out={T.claude2}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <IcoCarpeta s={110} abierta={abre > 0.3} />
          {["SKILL.md", "configurar.py", "datos.py"].map((f, i) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 16px", borderRadius: 16, background: C.panel, border: `3px solid ${C.acento}`, opacity: clamp01(abre * 3 - i * 0.7), transform: `translateX(${(1 - clamp01(abre * 3 - i * 0.7)) * -30}px)` }}>
              <IcoDoc s={34} color={C.acento} /><span style={{ fontFamily: MONO, fontSize: 24, color: C.texto, whiteSpace: "nowrap" }}>{f}</span>
            </div>
          ))}
        </div>
      </Pieza>
      <Etiqueta texto="EL SKILL.md Y SUS SCRIPTS" x={540} y={1130} t={t} at={T.scripts - 0.2} out={T.claude2} size={34} variante="gris" fuente="titulo" />
      <Pieza x={540} y={1330} t={t} at={T.o - 0.1} out={T.claude2}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Img src={staticFile(ep.logos.claude)} style={{ width: 90 }} />
          <Burbuja size={30} ancho={640}>{escribe("¿Qué hace cada archivo de esta skill?", t, T.o, T.archivo + 0.2)}</Burbuja>
        </div>
      </Pieza>
      {/* Claude también puede fallar */}
      <Pieza x={540} y={1950} t={t} at={T.claude2 - 0.1}>
        <Chip icono={<Insignia s={46} tipo="pregunta" />} texto="Claude también puede fallar con lo invisible" size={36} activo={1} />
      </Pieza>
      <Pieza x={540} y={2230} t={t} at={T.si - 0.2}>
        <div style={{ position: "relative", width: 440, padding: "24px 0", borderRadius: 999, textAlign: "center", background: C.acento, fontFamily: UI, fontWeight: 800, fontSize: 44, color: OSC, opacity: 1 - 0.5 * ramp(t, T.instales - 0.3, T.instales) }}>
          Instalar
          <div style={{ position: "absolute", left: -20, right: -20, top: "50%", height: 10, borderRadius: 5, background: ROJO, transform: `rotate(-8deg) scaleX(${ramp(t, T.instales - 0.3, T.instales + 0.1)})`, transformOrigin: "0 50%" }} />
        </div>
      </Pieza>
      <Etiqueta texto="SI NO TE CUADRA, NO LA INSTALES" x={540} y={2420} t={t} at={T.instales - 0.2} size={36} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosH1_17o = (L: Lin): Evento[] => {
  const T = tH1(L);
  return [lib(VA + "Golpe 03.wav", T.uno, 0.3, "uno"), lib(UIx + "Scroll 05.wav", T.abre, 0.24, "abre"), lib(CL + "Efecto type de letras.wav", T.o, 0.16, "pregunta", 1.2), lib(W1 + "Woosh rapido 08.wav", T.claude2 - 0.3, 0.26, "baja"), lib(VA + "Error y pregunta 09.wav", T.fallar, 0.24, "puede fallar"), lib(CL + "Subrayado rotulador.wav", T.instales - 0.3, 0.24, "tacha instalar", 0.5)];
};

const H2 = "h2";
const tH2 = (L: Lin) => ({ dos: L.ini(H2), fiables: L.en(H2, "fiables:"), anthropic: L.en(H2, "Anthropic"), escribes: L.en(H2, "escribes"), cinco: L.en(H2, "5"), descargas: L.en(H2, "descargas"), nada: L.en(H2, "nada"), dentro: L.en(H2, "dentro."), fin: L.fin(H2) });
export const H2_17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tH2(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const tacha = ramp(t, T.nada - 0.2, T.nada + 0.2);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={720} t={t} at={T.dos - 0.05}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Numero n={2} s={84} /><Texto s={54}>FUENTES FIABLES</Texto></div></Pieza>
      <Pieza x={300} y={1000} t={t} at={T.anthropic - 0.2}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ padding: "20px 24px", borderRadius: 22, background: "#F2EEE6" }}><Img src={staticFile(ep.logos.anthropic)} style={{ width: 180, display: "block" }} /></div>
          <Check s={60} p={sp(t, T.anthropic + 0.2, { damping: 12 })} />
        </div>
      </Pieza>
      <Pieza x={780} y={1000} t={t} at={T.escribes - 0.2}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ width: 228, height: 160, borderRadius: 22, background: C.panel, border: `3px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Texto s={38}>LAS TUYAS</Texto></div>
          <Check s={60} p={sp(t, T.escribes + 0.2, { damping: 12 })} />
        </div>
      </Pieza>
      <Pieza x={540} y={1360} t={t} at={T.cinco - 0.1}>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, padding: "18px 30px", borderRadius: 22, background: C.panel, border: `3px solid ${C.borde}`, opacity: 1 - 0.4 * tacha }}>
          <Estrellas t={t} at={T.cinco - 0.1} s={46} />
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: C.texto, opacity: ramp(t, T.descargas - 0.2, T.descargas) }}>miles de descargas</div>
          <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 9, borderRadius: 5, background: ROJO, transform: `rotate(-4deg) scaleX(${tacha})`, transformOrigin: "0 50%" }} />
        </div>
      </Pieza>
      <Etiqueta texto="NO DICEN NADA DE LO QUE LLEVA DENTRO" x={540} y={1520} t={t} at={T.nada} size={30} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosH2_17o = (L: Lin): Evento[] => {
  const T = tH2(L);
  return [lib(VA + "Golpe 19.wav", T.dos, 0.3, "dos"), lib(DE + "Notificacion digital 02.wav", T.anthropic, 0.24, "Anthropic"), lib(DE + "Notificacion digital 05.wav", T.escribes, 0.24, "las tuyas"), lib(CL + "Tick 03.wav", T.cinco - 0.1, 0.22, "estrellas"), lib(CL + "Subrayado rotulador.wav", T.nada - 0.2, 0.24, "tacha", 0.4)];
};

const H3 = "h3";
const tH3 = (L: Lin) => ({ tres: L.ini(H3), desconfia: L.en(H3, "Desconfía"), todo: L.en(H3, "todo."), una: L.en(H3, "Una"), habla: L.en(H3, "habla"), y: L.en(H3, "Y si"), fias: L.en(H3, "fías,"), borrala: L.en(H3, "bórrala,"), bloqueala: L.en(H3, "bloquéala"), regla: L.en(H3, "regla"), denegar: L.en(H3, "denegar."), fin: L.fin(H3) });
export const H3_17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tH3(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.y - 0.3, x: 540, y: 2250, z: 1.0, d: 0.9 }];
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={720} t={t} at={T.tres - 0.05} out={T.y}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Numero n={3} s={84} /><Texto s={50}>DESCONFÍA DEL «TODO»</Texto></div></Pieza>
      <Pieza x={540} y={980} t={t} at={T.desconfia} out={T.y}>
        <div style={{ position: "relative", padding: "22px 30px", borderRadius: 22, background: VS.fondo, border: `3px solid ${ROJO}`, fontFamily: MONO, fontSize: 34, color: VS.texto, whiteSpace: "nowrap" }}>
          <K>description</K>: <V>Úsala en todo</V>
          <div style={{ position: "absolute", right: -24, top: -24 }}><Insignia s={64} tipo="cruz" color={ROJO} /></div>
        </div>
      </Pieza>
      <Pieza x={540} y={1240} t={t} at={T.una - 0.1} out={T.y}>
        <div style={{ position: "relative", padding: "22px 30px", borderRadius: 22, background: VS.fondo, border: `3px solid ${C.acento}`, fontFamily: MONO, fontSize: 34, color: VS.texto, whiteSpace: "nowrap" }}>
          <K>description</K>: <V>Responde reseñas</V>
          <div style={{ position: "absolute", right: -24, top: -24 }}><Check s={64} p={sp(t, T.habla, { damping: 12 })} /></div>
        </div>
      </Pieza>
      <Etiqueta texto="RESEÑAS → RESEÑAS" x={540} y={1430} t={t} at={T.habla} out={T.y} size={38} variante="acento" fuente="titulo" />
      {/* bórrala o bloquéala */}
      <Etiqueta texto="¿NO TE FÍAS?" x={540} y={1880} t={t} at={T.fias - 0.2} size={50} variante="texto" fuente="titulo" />
      <Pieza x={540} y={2070} t={t} at={T.borrala - 0.1}><Chip icono={<Insignia s={46} tipo="cruz" color={ROJO} />} texto="Bórrala" size={40} activo={t > T.borrala && t < T.bloqueala ? 1 : 0.3} /></Pieza>
      <Etiqueta texto="O" x={540} y={2190} t={t} at={T.bloqueala - 0.2} size={36} variante="gris" fuente="titulo" />
      <Pieza x={540} y={2330} t={t} at={T.bloqueala}>
        <div style={{ padding: "22px 30px", borderRadius: 22, background: VS.fondo, border: `3px solid ${t > T.regla ? C.acento : C.borde}`, fontFamily: MONO, fontSize: 36, color: VS.texto, whiteSpace: "nowrap" }}>
          <K>"deny"</K>: [<V>{escribe('"Skill(resenas-pr0)"', t, T.regla - 0.1, T.denegar + 0.3)}</V>]
        </div>
      </Pieza>
      <Etiqueta texto="UNA REGLA DE DENEGAR" x={540} y={2500} t={t} at={T.denegar - 0.2} size={36} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosH3_17o = (L: Lin): Evento[] => {
  const T = tH3(L);
  return [lib(VA + "Golpe 20.wav", T.tres, 0.3, "tres"), lib(VA + "Error y pregunta 05.wav", T.desconfia + 0.2, 0.24, "en todo"), lib(DE + "Destello 06.wav", T.habla, 0.24, "reseñas"), lib(W1 + "Woosh rapido 23.wav", T.y - 0.3, 0.26, "baja"), lib(CL + "Click 04.wav", T.borrala, 0.28, "bórrala"), lib(CL + "Type Digital SFX.wav", T.regla - 0.1, 0.16, "deny", 1.0)];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// LUCÍA · qué hizo y la AEPD
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const LU = "lucia";
const tLu = (L: Lin) => ({
  y: L.ini(LU), borro: L.en(LU, "Borró"), cambio: L.en(LU, "cambió"), contrasenas: L.en(LU, "contraseñas"), como: L.en(LU, "como"), filtraron: L.en(LU, "filtraron"), horas: L.en(LU, "horas"),
  avisar: L.en(LU, "avisar"), agencia: L.en(LU, "Agencia"), salvo: L.en(LU, "Salvo"), riesgo: L.en(LU, "riesgo"), dificil: L.en(LU, "difícil"), y2: L.en(LU, "Y si el"), alto: L.en(LU, "alto,"),
  afectados: L.en(LU, "afectados."), fin: L.fin(LU),
});
export const Lucia17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tLu(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.como - 0.3, x: 540, y: 2250, z: 1.0, d: 0.9 }, { t: T.salvo - 0.3, x: 540, y: 3400, z: 1.0, d: 0.9 }];
  const horas = 72;
  const reloj = ramp(t, T.horas, T.salvo, (x) => x);
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="¿Y LUCÍA?" x={540} y={740} t={t} at={T.y} size={92} out={T.como} />
      {[{ at: T.borro, txt: "Borró la skill" }, { at: T.cambio, txt: "Cambió las contraseñas" }].map((c, i) => (
        <Pieza key={i} x={540} y={960 + i * 150} t={t} at={c.at - 0.1} out={T.como}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, width: 760, padding: "22px 28px", boxSizing: "border-box", borderRadius: 24, background: C.panel, border: `3px solid ${C.acento}` }}>
            <Check s={60} p={sp(t, c.at + 0.2, { damping: 12 })} /><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 38, color: C.texto, whiteSpace: "nowrap" }}>{c.txt}</div>
          </div>
        </Pieza>
      ))}
      {/* 72 horas, AEPD */}
      <Etiqueta texto="SE FILTRARON DATOS DE CLIENTES" x={540} y={1880} t={t} at={T.filtraron - 0.1} out={T.salvo} size={36} variante="borde" fuente="titulo" />
      <Pieza x={540} y={2110} t={t} at={T.horas - 0.2} out={T.salvo}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}><svg width={130} height={130} viewBox="0 0 130 130"><circle cx={65} cy={65} r={54} fill="none" stroke={C.tenue} strokeWidth={12} /><circle cx={65} cy={65} r={54} fill="none" stroke={C.acento} strokeWidth={12} strokeDasharray={339} strokeDashoffset={339 * reloj} transform="rotate(-90 65 65)" strokeLinecap="round" /></svg><div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 170, color: C.acento }}>{horas}</div><Texto s={60}>HORAS</Texto></div>
      </Pieza>
      <Pieza x={540} y={2370} t={t} at={T.agencia - 0.2} out={T.salvo}>
        <div style={{ padding: "22px 34px", borderRadius: 24, background: CREMA, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 56, color: TINTA }}>AEPD</div>
          <div style={{ fontFamily: UI, fontSize: 26, color: "#7A6F62", whiteSpace: "nowrap" }}>Agencia Española de Protección de Datos</div>
        </div>
      </Pieza>
      {/* salvo… y si el riesgo es alto */}
      <Sello texto="SALVO…" x={540} y={3030} t={t} at={T.salvo} size={58} rot={-4} />
      <Pieza x={540} y={3200} t={t} at={T.riesgo - 0.2}><Chip texto="que no suponga un riesgo para ellos" size={34} activo={1} /></Pieza>
      <Etiqueta texto="DIFÍCIL CON UNA LISTA DE HUÉSPEDES" x={540} y={3320} t={t} at={T.dificil - 0.1} size={30} variante="gris" fuente="titulo" />
      <Pieza x={540} y={3500} t={t} at={T.alto - 0.2}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ width: 96, height: 70, borderRadius: 10, background: CREMA, position: "relative", transform: `translateY(${-14 * golpe(t, T.afectados + k * 0.1, T.afectados + 0.4 + k * 0.1)}px)` }}>
              <svg width={96} height={70} viewBox="0 0 96 70"><path d="M6 8 L48 40 L90 8" fill="none" stroke={C.acento} strokeWidth={5} /></svg>
            </div>
          ))}
          <Texto s={40}>Y A LOS AFECTADOS</Texto>
        </div>
      </Pieza>
      <Etiqueta texto="SI EL RIESGO ES ALTO" x={540} y={3640} t={t} at={T.alto - 0.1} size={34} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosLucia17o = (L: Lin): Evento[] => {
  const T = tLu(L);
  return [lib(VA + "Golpe 07.wav", T.y, 0.28, "¿y Lucía?"), lib(CL + "Tick 03.wav", T.borro, 0.22, "borró"), lib(CL + "Tick 07.wav", T.cambio, 0.22, "cambió"), lib(W1 + "Woosh rapido 16.wav", T.como - 0.3, 0.26, "baja"), lib(VA + "106 Counter_9.wav", T.horas, 0.16, "cuenta atrás", 1.2), lib(UIx + "Ventana 21.wav", T.agencia - 0.2, 0.24, "AEPD"), lib(ZO + "Woosh largo 01.wav", T.salvo - 0.3, 0.26, "baja"), lib(VA + "Golpe 11.wav", T.salvo, 0.28, "salvo"), lib(DE + "Notificacion digital 06.wav", T.afectados, 0.24, "afectados")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// RESUMEN
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RS = "resumen";
const tRs = (L: Lin) => ({ en: L.ini(RS), skill: L.en(RS, "skill"), negocio: L.en(RS, "negocio"), llaves: L.en(RS, "llaves."), antes: L.en(RS, "Antes"), mira: L.en(RS, "mira"), hace: L.en(RS, "hace."), fin: L.fin(RS) });
export const Resumen17o: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tRs(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.antes - 0.2, x: 540, y: 1120, z: 1.06, d: 1 }];
  return (
    <Escena t={t} tomas={tomas}>
      <Etiqueta texto="EN RESUMEN" x={540} y={720} t={t} at={T.en} size={46} variante="acento" fuente="titulo" />
      <Pieza x={540} y={970} t={t} at={T.skill - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ padding: "18px 24px", borderRadius: 22, background: CREMA, display: "flex", alignItems: "center", gap: 10 }}><IcoArchivo s={50} color={C.acento} /><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: TINTA }}>skill</span></div>
          <div style={{ transform: `rotate(${Math.sin(t * 4) * 12}deg)`, opacity: ramp(t, T.llaves - 0.3, T.llaves) }}><IcoLlave s={110} color={ORO} /></div>
        </div>
      </Pieza>
      <Pieza x={540} y={1180} t={t} at={T.llaves - 0.2}><Texto s={50}>ENTRA CON TUS LLAVES</Texto></Pieza>
      <Pieza x={540} y={1400} t={t} at={T.mira - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}><IcoLupa s={90} color={C.acento} /><Texto s={56} color={C.acento}>MIRA QUÉ HACE</Texto></div>
      </Pieza>
    </Escena>
  );
};
export const eventosResumen17o = (L: Lin): Evento[] => {
  const T = tRs(L);
  return [lib(DE + "Destello 03.wav", T.en, 0.24, "en resumen"), lib(CL + "Tick 04.wav", T.skill, 0.22, "skill"), lib(UIx + "Switch 02.wav", T.llaves - 0.2, 0.26, "llaves"), lib(VA + "Golpe 16.wav", T.mira, 0.3, "mira qué hace")];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE · EP.18 próximamente → Seguir (como el final de los EP.1–13)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tAv = (L: Lin) => ({ en: L.ini(AV), siguiente: L.en(AV, "siguiente"), llaves: L.en(AV, "llaves."), no: L.en(AV, "no,"), codigo: L.en(AV, "código."), sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV) });
export const Avance17o: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tAv(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.sigueme - 0.35, x: 540, y: 2230, z: 0.96, d: 1.0 }];
  const pulsa = T.sigueme + 0.45;
  const hund = Math.sin(clamp01((t - pulsa + 0.08) / 0.2) * Math.PI) * 0.08;
  const siguiendo = ramp(t, pulsa + 0.05, pulsa + 0.25);
  const g = { cx: 540, cy: 2370, celda: 24, hueco: 7, cols: 25, filas: 2 };
  const vR = vis(t, T.sigueme - 0.2, Infinity, 0.8);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={1100} t={t} at={T.en}>
        <div style={{ width: 760, padding: "50px 40px", boxSizing: "border-box", borderRadius: 40, background: C.panel, border: `3px solid ${C.borde}`, boxShadow: "0 40px 100px rgba(0,0,0,0.55)", display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
          <Texto s={110}>EP.{ep.episodio + 1}</Texto>
          <div style={{ padding: "10px 26px", borderRadius: 999, background: C.acento, fontFamily: TITULO, fontWeight: 800, fontSize: 30, color: OSC }}>PRÓXIMAMENTE</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: ramp(t, T.llaves - 0.4, T.llaves - 0.1) }}>
            <div style={{ transform: `rotate(${Math.sin(t * 4) * 12}deg)` }}><IcoLlave s={80} color={ORO} /></div>
            <Texto s={46}>TUS LLAVES</Texto>
          </div>
          <div style={{ position: "relative", fontFamily: MONO, fontSize: 32, color: C.gris, opacity: ramp(t, T.no - 0.1, T.no + 0.2) }}>
            config.js
            <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 6, borderRadius: 3, background: ROJO, transform: `scaleX(${ramp(t, T.codigo - 0.2, T.codigo + 0.2)})`, transformOrigin: "0 50%" }} />
          </div>
          <div style={{ padding: "10px 24px", borderRadius: 999, border: `3px solid ${C.acento}`, fontFamily: TITULO, fontWeight: 800, fontSize: 28, color: C.texto, opacity: ramp(t, T.codigo - 0.1, T.codigo + 0.2) }}>NO, NO ES EN EL CÓDIGO</div>
        </div>
      </Pieza>
      {/* el perfil y Seguir, como al principio */}
      <Logo src={ep.logos.claude_code_texto} x={540} y={1800} w={440} t={t} at={T.sigueme - 0.2} sombra={false} />
      <Etiqueta texto={ep.handle} x={540} y={2200} t={t} at={T.sigueme - 0.25} size={54} variante="texto" fuente="titulo" />
      {vR.on && (
        <div style={{ position: "absolute", left: 0, top: 0, opacity: vR.opacity }}>
          <Rejilla g={g} total={ep.total} estado={(n) => ({ opacity: 1, escala: 1, encendida: n <= ep.episodio ? 1 : 0, latido: 0, contorno: n === ep.episodio + 1 ? 0.6 : 0, check: 0 })} />
        </div>
      )}
      {t > T.sigueme - 0.2 && (
        <div style={{ position: "absolute", left: 540 - 200, top: 2500 - 56, width: 400, height: 112, borderRadius: 999, transform: `scale(${1 - hund})`, background: siguiendo > 0.5 ? C.panel2 : C.acento, border: `4px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: UI, fontWeight: 700, fontSize: 48, color: siguiendo > 0.5 ? C.texto : C.oscuro, opacity: ramp(t, T.sigueme - 0.2, T.sigueme + 0.1) }}>
          {siguiendo > 0.5 ? "Siguiendo ✓" : "Seguir"}
        </div>
      )}
      {t > pulsa - 0.5 && t < pulsa + 0.6 && (
        <div style={{ position: "absolute", left: 640, top: 2520, width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.85)", border: `5px solid ${C.acento}`, opacity: Math.min(clamp01((t - pulsa + 0.5) / 0.2), 1 - clamp01((t - pulsa - 0.3) / 0.3)), transform: `translate(${(1 - clamp01((t - pulsa + 0.5) / 0.4)) * 120}px, ${(1 - clamp01((t - pulsa + 0.5) / 0.4)) * 90}px)` }} />
      )}
    </Escena>
  );
};
export const eventosAvance17o = (L: Lin): Evento[] => {
  const T = tAv(L);
  return [lib(UIx + "Ventana 03.wav", T.en, 0.26, "EP.18"), lib(UIx + "Switch 04.wav", T.llaves - 0.3, 0.24, "tus llaves"), lib(CL + "Subrayado rotulador.wav", T.codigo - 0.2, 0.22, "no es en el código", 0.4), lib(W1 + "Woosh rapido 40.wav", T.sigueme - 0.35, 0.26, "al perfil"), lib(UIx + "Switch 07.wav", T.sigueme + 0.45, 0.36, "pulsa Seguir")];
};
