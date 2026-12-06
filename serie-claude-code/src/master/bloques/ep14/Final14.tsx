/**
 * EP.14 · Final. Bloques ep14_negocios (escaparate de los negocios del módulo que pasa en slide + fuera tecnicismos),
 * ep14_novedad (la carpeta del máster se ordena por módulos y enseña los tres recursos), ep14_cta (comentario
 * AUDITORIA → respuesta → link de la bio → auditoría) y ep14_avance (la carretera avanza a la parada 15 → Seguir).
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { Escena } from "../../componentes/Escena";
import { Carpeta, Chispa, CREMA, Dedo, DocSkill, Enlace, Engranajes, Fachada, INK, Pegatina, Recurso } from "../../componentes/Iconos";
import { BACK, E, FT, IN, IO, OUT, Titular, Trazo, r, respira } from "../../componentes/Mov";
import { C, MONO, UI, clamp01 } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps, EpisodioMaster } from "../../tipos";
import { Sello14 } from "./Inicio14";

const W1 = "01 Woosh - transiciones/";
const ZO = "01 Woosh - transiciones/Largos (zooms)/";
const CL = "02 Clicks - textos/";
const GL = "03 Glitches/";
const DE = "04 Destellos y notificaciones/";
const VA = "06 Varios/";
const UIx = "06 Varios/Interfaz y ventanas/";

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// NEGOCIOS COMO EL TUYO · SIN TECNICISMOS
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const NG = "negocios";
const tN = (L: Linea) => ({
  todo: L.ini(NG), ejemplos: L.en(NG, "ejemplos"), negocios: L.en(NG, "negocios"), como: L.en(NG, "como"), tuyo: L.en(NG, "tuyo"), sin: L.en(NG, "sin"),
  tecnicismos: L.en(NG, "tecnicismos."), fin: L.fin(NG),
});
const TIENDAS = [
  { n: "RESTAURANTE", c: "#D97757" }, { n: "REFORMAS", c: "#F4C152" }, { n: "CASA RURAL", c: "#5BB98C" }, { n: "INMOBILIARIA", c: "#7FA7D9" },
  { n: "GIMNASIO", c: "#E5484D" }, { n: "FISIOTERAPIA", c: "#5BB98C" }, { n: "PELUQUERÍA", c: "#F0A989" }, { n: "BICICLETAS", c: "#F4C152" },
  { n: "VETERINARIA", c: "#7FA7D9" }, { n: "ACADEMIA", c: "#D97757" }, { n: "CERÁMICA", c: "#F0A989" },
];
const JERGA = ["API", "TOKEN", "OAUTH", "HASH", "SSH"];

export const Negocios14: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tN(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  // escaparate: las fachadas pasan de derecha a izquierda (rápido al principio, frenando al final)
  const avance = r(t, desde - 0.6, T.fin + 0.2, (n) => 1 - (1 - n) ** 1.6);
  const desp = 700 - 3000 * avance;
  const barre = r(t, T.tecnicismos + 0.2, T.tecnicismos + 0.6, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "NEGOCIOS", at: T.negocios }, { w: "COMO", at: T.como }]} x={540} y={700} t={t} size={64} />
      <Titular palabras={[{ w: "EL", at: T.tuyo - 0.1 }, { w: "TUYO", at: T.tuyo, acento: true }]} x={540} y={800} t={t} size={84} />
      {TIENDAS.map((s, i) => {
        const x = desp + i * 330;
        if (x < -400 || x > 1500) return null;
        return (
          <div key={s.n} style={{ position: "absolute", left: x, top: 1080, width: 0, height: 0 }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) translateY(${Math.sin(t * 3 + i) * 6}px) rotate(${Math.sin(t * 2 + i * 1.7) * 1.5}deg)` }}>
              <Fachada w={300} nombre={s.n} toldo={s.c} t={t} fase={i * 0.37} />
            </div>
          </div>
        );
      })}
      {/* sin tecnicismos */}
      {JERGA.map((j, i) => {
        const at = T.sin + i * 0.07;
        const x = 150 + i * 195;
        const cae = r(t, T.tecnicismos + 0.45 + i * 0.05, T.tecnicismos + 0.9 + i * 0.05, IN);
        return (
          <E key={j} x={x} y={1400 + cae * 300} t={t} at={at} entra="arriba" dist={120} rot={(i % 2 ? 6 : -6) + cae * 40}>
            <div style={{ opacity: 1 - cae, padding: "12px 22px", borderRadius: 16, background: "#141821", border: "3px solid #3A4253", fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.gris }}>{j}</div>
          </E>
        );
      })}
      <Trazo d="M40 1410 C300 1380 700 1440 1040 1390" p={barre} w={1080} h={1920} ancho={16} style={{ left: 0, top: 0 }} />
      <E x={540} y={1540} t={t} at={T.tecnicismos + 0.2} entra="arriba" dist={80}>
        <Sello14 texto="SIN TECNICISMOS" size={38} rot={-3} relleno />
      </E>
    </Escena>
  );
};

export const eventosNegocios14 = (L: Linea): Evento[] => {
  const T = tN(L);
  return [
    lib(CL + "Tick 05.wav", T.negocios, 0.3, "NEGOCIOS COMO EL TUYO"),
    lib(DE + "Destello 07.wav", T.tuyo, 0.3, "EL TUYO"),
    lib(GL + "Glitch digital 02.wav", T.sin, 0.25, "aparece la jerga técnica"),
    lib(CL + "Chasquido épico.wav", T.tecnicismos + 0.3, 0.3, "la jerga se tacha y cae"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// NOVEDAD: los recursos del máster
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const NV = "novedad";
const tV = (L: Linea) => ({
  y: L.ini(NV), novedad: L.en(NV, "novedad:"), he: L.en(NV, "he"), mejorado: L.en(NV, "mejorado"), recursos: L.en(NV, "recursos"), actualizado: L.en(NV, "actualizado"),
  estructura: L.en(NV, "estructura."), esquemas: L.en(NV, "Esquemas,"), guias: L.en(NV, "guías"), visuales: L.en(NV, "guías", 1), cada: L.en(NV, "cada"),
  ordenado: L.en(NV, "ordenado"), modulos: L.en(NV, "módulos."), fin: L.fin(NV),
});
const MODS = [
  { n: "MÓDULO 0", y: 830, c: "#F6EEDC" },
  { n: "MÓDULO 1", y: 1040, c: "#F0A989" },
  { n: "MÓDULO 2", y: 1250, c: "#D97757" },
];

export const Novedad14: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tV(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.esquemas - 0.25, x: 540, y: 1960, z: 1.0, d: 0.75 },
    { t: T.ordenado - 0.1, x: 540, y: 1580, z: 0.55, d: 0.8 },
  ];
  const orden = r(t, T.actualizado - 0.05, T.actualizado + 0.6, IO);
  const abre = r(t, T.actualizado, T.actualizado + 0.4, OUT);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.novedad - 0.05} out={T.ordenado + 0.25} entra="abajo" sale="arriba" dist={220} dur={0.4}>
        <Sello14 texto="NOVEDAD" size={66} rot={-4} relleno />
      </E>
      {/* la carpeta del máster: del centro pasa a la izquierda y se abre en módulos */}
      <div style={{ position: "absolute", left: 540 - 300 * orden, top: 1080 - 40 * orden, width: 0, height: 0 }}>
        <E x={0} y={0} t={t} at={T.he - 0.1} entra="arriba" dist={300} escala={1 - 0.42 * orden}>
          <div style={{ position: "relative" }}>
            <Carpeta s={430} abre={abre} etiqueta="MÁSTER" />
            <div style={{ position: "absolute", right: -30, top: -30, transform: `scale(${r(t, T.recursos, T.recursos + 0.35, BACK)})` }}>
              <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#FFFFFF", border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "5px 8px 0 rgba(0,0,0,0.45)" }}>
                <Img src={staticFile(ep.logos.drive)} style={{ width: 80, height: 80, objectFit: "contain" }} />
              </div>
            </div>
          </div>
        </E>
      </div>
      {[[-210, -170, 0], [220, -130, 1], [-160, 170, 2]].map(([dx, dy, i]) => (
        <E key={i} x={540 + dx - 300 * orden} y={1080 + dy} t={t} at={T.mejorado + i * 0.12} out={T.actualizado} entra="zoom" sale="zoom" dist={0} dur={0.35} rot={(t - T.mejorado) * 60 * (i % 2 ? 1 : -1)}>
          <Chispa s={[80, 60, 70][i]} />
        </E>
      ))}
      <E x={540} y={1450} t={t} at={T.mejorado} out={T.actualizado} entra="arriba" dist={80} sale="arriba">
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 52, color: C.texto }}>RECURSOS <span style={{ color: C.acento }}>MEJORADOS</span></div>
      </E>
      {/* ramas a los módulos */}
      {MODS.map((m, i) => (
        <React.Fragment key={m.n}>
          <Trazo d={`M320 1060 C430 1060 430 ${m.y} 560 ${m.y}`} p={r(t, T.actualizado + 0.2 + i * 0.15, T.actualizado + 0.6 + i * 0.15, IO)} w={1080} h={1920} ancho={8} color="#3A4253" style={{ left: 0, top: 0 }} />
          <E x={770} y={m.y} t={t} at={T.actualizado + 0.35 + i * 0.15} entra="izq" dist={300}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Carpeta s={150} color={m.c} />
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: i === 2 ? C.acento : C.texto }}>{m.n}</div>
            </div>
          </E>
        </React.Fragment>
      ))}
      <E x={540} y={1450} t={t} at={T.estructura} entra="arriba" dist={80}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 46, color: C.gris }}>NUEVA ESTRUCTURA</div>
      </E>
      {/* los cinco recursos de cada episodio (carpetas del Drive: esquemas, guía de texto, guía visual, práctica y paso a paso) */}
      <Trazo d="M540 1500 V1640" p={r(t, T.esquemas - 0.3, T.esquemas + 0.1, IO)} w={1080} h={1920} ancho={8} color="#3A4253" style={{ left: 0, top: 0 }} />
      <E x={540} y={1680} t={t} at={T.cada - 0.1} entra="abajo" dist={120}>
        <div style={{ padding: "10px 28px", borderRadius: 999, background: C.acento, fontFamily: FT, fontWeight: 800, fontSize: 40, color: INK }}>EN CADA EPISODIO</div>
      </E>
      {[
        { x: 220, y: 1850, at: T.esquemas, tipo: "esquema" as const, n: "ESQUEMA" },
        { x: 540, y: 1850, at: T.guias, tipo: "texto" as const, n: "GUÍA DE TEXTO" },
        { x: 860, y: 1850, at: T.visuales, tipo: "visual" as const, n: "GUÍA VISUAL" },
        { x: 370, y: 2160, at: T.visuales + 0.42, tipo: "practica" as const, n: "PRÁCTICA" },
        { x: 710, y: 2160, at: T.cada + 0.32, tipo: "paso" as const, n: "PASO A PASO" },
      ].map((k, i) => (
        <E key={k.n} x={k.x} y={k.y} t={t} at={k.at - 0.08} entra={["der", "arriba", "izq", "arriba", "izq"][i] as "der" | "arriba" | "izq"} dist={260}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `rotate(${[-4, 2, 5, -3, 4][i]}deg) translateY(${Math.sin(t * 2 + i) * 6}px)` }}>
            <Recurso s={190} tipo={k.tipo} />
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 28, color: C.texto }}>{k.n}</div>
          </div>
        </E>
      ))}
      <E x={1070} y={1250} t={t} at={T.modulos} entra="zoom" dist={0} dur={0.35}>
        <Pegatina s={140} tipo="check" p={r(t, T.modulos + 0.05, T.modulos + 0.4)} />
      </E>
      <E x={540} y={2440} t={t} at={T.ordenado} entra="arriba" dist={100}>
        <Sello14 texto="TODO ORDENADO POR MÓDULOS" size={46} rot={-2} relleno />
      </E>
    </Escena>
  );
};

export const eventosNovedad14 = (L: Linea): Evento[] => {
  const T = tV(L);
  return [
    lib(VA + "Golpe 13.wav", T.novedad + 0.2, 0.4, "sello NOVEDAD"),
    lib(UIx + "Ventana 26.wav", T.he, 0.3, "carpeta del máster"),
    lib(DE + "Destello 08.wav", T.mejorado, 0.3, "chispas: recursos mejorados"),
    lib(DE + "Notificacion digital 04.wav", T.recursos + 0.05, 0.25, "logo de Drive"),
    lib(UIx + "Ventana 17.wav", T.actualizado + 0.3, 0.3, "la carpeta se abre en módulos"),
    lib(CL + "Tick 06.wav", T.actualizado + 0.45, 0.25, "módulos 0, 1 y 2 en fila"),
    lib(ZO + "Woosh largo 10.wav", T.esquemas - 0.1, 0.28, "la cámara baja a los recursos"),
    lib(UIx + "Ventana 32.wav", T.esquemas, 0.3, "ESQUEMA"),
    lib(UIx + "Ventana 33.wav", T.guias, 0.3, "GUÍA DE TEXTO"),
    lib(UIx + "Ventana 34.wav", T.visuales, 0.3, "GUÍA VISUAL"),
    lib(UIx + "Ventana 22.wav", T.visuales + 0.42, 0.3, "PRÁCTICA"),
    lib(UIx + "Ventana 23.wav", T.cada + 0.32, 0.3, "PASO A PASO"),
    lib(CL + "Pop up SFX.wav", T.cada, 0.25, "EN CADA EPISODIO"),
    lib(ZO + "Woosh largo 09.wav", T.ordenado + 0.3, 0.25, "zoom out: todo ordenado"),
    lib(VA + "Correct Answer sound effect.mp3", T.modulos + 0.1, 0.22, "pegatina ✓"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CTA: comenta AUDITORIA → te respondo → link de la bio → auditoría para tu negocio
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AU = "auditoria";
const tA = (L: Linea, ep: EpisodioMaster) => ({
  los: L.ini(AU), quieres: L.en(AU, "quieres?"), comenta: L.en(AU, "Comenta"), clave: L.en(AU, ep.cta.palabra_clave), finClave: L.finDe(AU, ep.cta.palabra_clave),
  respondo: L.en(AU, "respondo"), enlace: L.en(AU, "enlace."), lo: L.en(AU, "Lo tienes"), siempre: L.en(AU, "siempre"), link: L.en(AU, "link"), bio: L.en(AU, "bio."),
  ysi: L.en(AU, "Y si"), negocio: L.en(AU, "negocio,"), preparamos: L.en(AU, "preparamos"), auditoria: L.en(AU, "auditoría"), optimizar: L.en(AU, "optimizar"),
  tus: L.en(AU, "tus"), procesos: L.en(AU, "procesos."), fin: L.fin(AU),
});

const Avatar: React.FC<{ src: string; s: number }> = ({ src, s }) => (
  <div style={{ width: s, height: s, borderRadius: "50%", padding: s * 0.05, background: `conic-gradient(${C.acento}, #F4C152, ${C.acento})`, flexShrink: 0 }}>
    <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: C.fondo, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: "86%", height: "86%", objectFit: "contain" }} />
    </div>
  </div>
);

export const Cta14: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tA(L, ep);
  const clave = ep.cta.palabra_clave;
  const envia = T.finClave + 0.06;
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.lo - 0.2, x: 540, y: 2020, z: 1.0, d: 0.75 },
    { t: T.ysi - 0.15, x: 540, y: 2960, z: 1.0, d: 0.75 },
  ];
  const n = Math.round(clamp01((t - T.clave) / Math.max(0.3, T.finClave - T.clave)) * clave.length);
  const enviado = r(t, envia, envia + 0.3, OUT);
  const pulsa = T.bio - 0.05;
  const dedo = r(t, T.link - 0.35, pulsa, IO);
  const hund = Math.sin(r(t, pulsa, pulsa + 0.25) * Math.PI);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "¿LOS", at: T.los + 0.05 }, { w: "QUIERES?", at: T.quieres, acento: true }]} x={540} y={760} t={t} size={96} out={T.lo + 0.3} sale="arriba" />
      {/* comentario */}
      <E x={540} y={980} t={t} at={T.comenta - 0.1} out={T.lo + 0.35} entra="der" sale="fade" dist={500}>
        <div style={{ width: 940, height: 130, borderRadius: 65, background: "#1B202B", border: `4px solid ${n > 0 && enviado < 0.5 ? C.acento : "#2A3140"}`, display: "flex", alignItems: "center", gap: 22, padding: "0 20px", boxSizing: "border-box" }}>
          <div style={{ width: 86, height: 86, borderRadius: "50%", background: "#4A5263", flexShrink: 0 }} />
          <div style={{ flex: 1, fontFamily: MONO, fontWeight: 700, fontSize: 58, color: C.acento, letterSpacing: 3 }}>
            {enviado < 1 ? clave.slice(0, n) : ""}
            {enviado < 0.3 && <span style={{ display: "inline-block", width: 5, height: 58, marginLeft: 4, verticalAlign: "middle", background: C.texto, opacity: Math.floor(t * 2.6) % 2 === 0 ? 1 : 0.15 }} />}
          </div>
          <div style={{ width: 96, height: 96, borderRadius: "50%", background: n === clave.length ? C.acento : "#4A5263", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - 0.15 * Math.sin(r(t, envia - 0.1, envia + 0.15) * Math.PI)})` }}>
            <svg width={46} height={46} viewBox="0 0 24 24"><path d="M3 11.5 L21 3 L13.5 21 L11 13 Z" fill={INK} /></svg>
          </div>
        </div>
      </E>
      {/* el comentario publicado y la respuesta */}
      <E x={360} y={1150} t={t} at={envia} out={T.lo + 0.4} entra="arriba" sale="fade" dist={160}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px 14px 14px", borderRadius: 30, background: "#141821", border: "3px solid #2A3140" }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#4A5263" }} />
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: C.texto }}>{clave}</div>
        </div>
      </E>
      <E x={600} y={1330} t={t} at={T.respondo - 0.1} out={T.lo + 0.45} entra="izq" sale="fade" dist={420}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 28px 18px 18px", borderRadius: 32, background: CREMA, border: `5px solid ${INK}`, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)" }}>
          <Avatar src={ep.logos.aigencyx} s={78} />
          <div>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: "#7A6F62" }}>{ep.handle}</div>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: INK }}>¡Hecho! Lo tienes en el link de mi bio</div>
          </div>
          <div style={{ transform: `scale(${r(t, T.enlace, T.enlace + 0.35, BACK)})` }}>
            <Enlace s={70} />
          </div>
        </div>
      </E>
      {/* el perfil con el link de la bio (recreado) */}
      <E x={540} y={2010} t={t} at={T.lo - 0.2} out={T.ysi + 0.4} entra="arriba" sale="fade" dist={260}>
        <div style={{ width: 900, borderRadius: 40, background: "#141821", border: "4px solid #2A3140", padding: "34px 40px", boxSizing: "border-box", boxShadow: "0 30px 70px rgba(0,0,0,0.55)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Avatar src={ep.logos.aigencyx} s={150} />
            <div>
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 44, color: C.texto }}>{ep.handle}</div>
              <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 26, color: C.gris }}>AIgencyx Labs</div>
            </div>
          </div>
          <div style={{ marginTop: 24, fontFamily: UI, fontWeight: 600, fontSize: 30, color: C.texto, lineHeight: 1.45, whiteSpace: "normal" }}>
            IA y automatización para negocios locales y pymes.
            <br />
            Esquemas del Máster de Claude Code
            <br />
            Mini auditoría gratis en el link
          </div>
          <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 16, padding: "18px 26px", borderRadius: 22, background: hund > 0.05 || t > pulsa ? C.acento : "#1B202B", border: `4px solid ${C.acento}`, transform: `scale(${1 - 0.05 * hund})` }}>
            <Enlace s={52} />
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: t > pulsa ? INK : C.texto }}>Esquemas del máster · Mini auditoría</div>
          </div>
        </div>
      </E>
      {t > T.link - 0.4 && t < T.ysi + 0.3 && (
        <div style={{ position: "absolute", left: 640 + 260 * (1 - dedo), top: 2250 + 240 * (1 - dedo) + 14 * hund, opacity: Math.min(1, (t - T.link + 0.4) * 4) * (1 - r(t, T.ysi - 0.1, T.ysi + 0.3)) }}>
          <Dedo s={130} />
        </div>
      )}
      <E x={540} y={1690} t={t} at={T.siempre} out={T.ysi + 0.4} entra="arriba" sale="fade" dist={80}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 50, color: C.texto }}>SIEMPRE EN EL <span style={{ color: C.acento }}>LINK DE MI BIO</span></div>
      </E>
      {/* auditoría para tu negocio */}
      <E x={540} y={2700} t={t} at={T.negocio + 0.05} entra="abajo" dist={240} dur={0.4}>
        <Sello14 texto="AUDITORÍA PARA TU NEGOCIO" size={52} rot={-4} relleno />
      </E>
      <E x={540} y={2960} t={t} at={T.preparamos - 0.1} entra="arriba" dist={240}>
        <div style={{ transform: `scale(${respira(t)})` }}>
          <Engranajes s={290} t={t * (1 + 2 * r(t, T.optimizar, T.optimizar + 0.4))} />
        </div>
      </E>
      <Titular palabras={[{ w: "OPTIMIZA", at: T.optimizar }]} x={540} y={3170} t={t} size={76} />
      <Titular palabras={[{ w: "TUS", at: T.tus }, { w: "PROCESOS", at: T.procesos, acento: true }]} x={540} y={3270} t={t} size={76} />
    </Escena>
  );
};

export const eventosCta14 = (L: Linea, ep: EpisodioMaster): Evento[] => {
  const T = tA(L, ep);
  return [
    lib(CL + "Click suave 05.wav", T.quieres, 0.3, "¿LOS QUIERES?"),
    lib(W1 + "Woosh rapido 20.wav", T.comenta + 0.15, 0.22, "entra la caja de comentario"),
    lib(CL + "Efecto type de letras.wav", T.clave, 0.3, "se escribe AUDITORIA", T.finClave - T.clave),
    lib(UIx + "Ventana 25.wav", T.finClave + 0.06, 0.35, "se envía el comentario"),
    lib(DE + "Notificacion digital 09.wav", T.respondo, 0.3, "llega la respuesta"),
    lib(ZO + "Woosh largo 08.wav", T.lo + 0.15, 0.25, "la cámara baja al perfil"),
    lib(UIx + "Hover 06.wav", T.bio - 0.05, 0.4, "el dedo toca el link de la bio"),
    lib(ZO + "Woosh largo 01.wav", T.ysi + 0.2, 0.25, "la cámara baja a la auditoría"),
    lib(VA + "Golpe 12.wav", T.negocio + 0.2, 0.4, "sello AUDITORÍA PARA TU NEGOCIO"),
    lib(VA + "Sci-fi 10.wav", T.optimizar, 0.25, "los engranajes aceleran"),
    lib(CL + "Tick 10.wav", T.procesos, 0.35, "PROCESOS"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE: la carretera avanza a la parada 15 y Seguir
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tAv = (L: Linea) => ({
  en: L.ini(AV), siguiente: L.en(AV, "siguiente"), episodio: L.en(AV, "episodio,"), que: L.en(AV, "qué son"), skills: L.en(AV, "skills"),
  habla: L.en(AV, "habla"), sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV),
});

export const Avance14: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tAv(L);
  const sig = ep.siguiente_episodio;
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const paso = r(t, T.siguiente - 0.1, T.siguiente + 0.6, IO);
  const xs = (k: number) => 540 + (k - ep.episodio - paso) * 270;
  const pulsa = T.sigueme + 0.45;
  const hund = Math.sin(r(t, pulsa - 0.05, pulsa + 0.2) * Math.PI) * 0.08;
  const siguiendo = t > pulsa + 0.1;
  const sale = T.sigueme - 0.1;
  return (
    <Escena t={t} tomas={tomas}>
      {/* carretera */}
      <div style={{ position: "absolute", left: -200, top: 1390, width: 1480, height: 110, borderRadius: 55, background: "#1F2430" }} />
      <div style={{ position: "absolute", left: -200 - ((paso * 270) % 110), top: 1440, width: 1700, height: 10, backgroundImage: `linear-gradient(90deg, ${C.acento} 55%, transparent 55%)`, backgroundSize: "110px 10px", opacity: 0.7 }} />
      {[ep.episodio - 2, ep.episodio - 1, ep.episodio, sig, sig + 1, sig + 2, sig + 3].map((k) => {
        const hecho = k <= ep.episodio;
        const prox = k === sig;
        const brilla = prox ? r(t, T.siguiente + 0.3, T.siguiente + 0.7, OUT) : 0;
        return (
          <div key={k} style={{ position: "absolute", left: xs(k), top: 1445, width: 0, height: 0 }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${prox ? 1 + 0.18 * brilla + 0.05 * brilla * Math.sin(t * 6) : 0.82})`, width: 170, height: 170, borderRadius: "50%", background: hecho ? "#2A3140" : prox && brilla > 0.5 ? C.acento : "#141821", border: `9px solid ${prox && brilla > 0.5 ? INK : "#3A4253"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 70, color: prox && brilla > 0.5 ? INK : hecho ? C.gris : "#5A6273", boxShadow: prox ? `0 0 ${70 * brilla}px rgba(217,119,87,0.6)` : "none" }}>
              {k}
              {hecho && (
                <div style={{ position: "absolute", right: -18, top: -18 }}>
                  <Pegatina s={64} tipo="check" />
                </div>
              )}
            </div>
          </div>
        );
      })}
      <E x={540} y={740} t={t} at={T.episodio - 0.05} out={sale} entra="arriba" sale="arriba" dist={140}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 92, color: C.texto }}>
          EP.<span style={{ color: C.acento }}>{sig}</span>
        </div>
      </E>
      <E x={540} y={870} t={t} at={T.que - 0.05} out={sale} entra="izq" sale="arriba" dist={400}>
        <div style={{ padding: "16px 36px", borderRadius: 999, background: C.acento, fontFamily: FT, fontWeight: 800, fontSize: 52, color: INK }}>{ep.avance?.titulo ?? "PRÓXIMAMENTE"}</div>
      </E>
      <E x={540} y={975} t={t} at={T.habla - 0.2} out={sale} entra="arriba" sale="arriba" dist={80}>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 36, color: C.gris }}>{ep.avance?.subtitulo}</div>
      </E>
      <E x={540} y={1180} t={t} at={T.skills - 0.1} out={sale} entra="arriba" sale="arriba" dist={200} rot={-4}>
        <DocSkill s={200} t={t} />
      </E>
      {/* seguir */}
      <E x={540} y={1050} t={t} at={T.sigueme - 0.15} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "20px 22px 20px 20px", borderRadius: 999, background: "#141821", border: "3px solid #2A3140", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
          <Avatar src={ep.logos.aigencyx} s={104} />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 42, color: C.texto }}>{ep.handle}</div>
          <div style={{ width: 290, height: 96, borderRadius: 999, transform: `scale(${1 - hund})`, background: siguiendo ? "#1B202B" : C.acento, border: `4px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontFamily: UI, fontWeight: 700, fontSize: 42, color: siguiendo ? C.texto : INK }}>
            {siguiendo ? "Siguiendo" : "Seguir"}
            {siguiendo && <Pegatina s={40} tipo="check" p={r(t, pulsa + 0.1, pulsa + 0.4)} />}
          </div>
        </div>
      </E>
      {t > pulsa - 0.6 && t < pulsa + 0.7 && (
        <div style={{ position: "absolute", left: 770 + 200 * (1 - r(t, pulsa - 0.6, pulsa - 0.05, IO)), top: 1070 + 260 * (1 - r(t, pulsa - 0.6, pulsa - 0.05, IO)) + 10 * Math.sin(r(t, pulsa - 0.05, pulsa + 0.2) * Math.PI), opacity: 1 - r(t, pulsa + 0.3, pulsa + 0.7) }}>
          <Dedo s={120} />
        </div>
      )}
    </Escena>
  );
};

export const eventosAvance14 = (L: Linea): Evento[] => {
  const T = tAv(L);
  return [
    lib(UIx + "Scroll 03.wav", T.siguiente + 0.25, 0.25, "la carretera avanza a la parada 15"),
    lib(DE + "Destello 04.wav", T.siguiente + 0.6, 0.35, "se enciende la parada 15"),
    lib(CL + "Tick 03.wav", T.episodio, 0.3, "EP.15"),
    lib(UIx + "Ventana 29.wav", T.que, 0.3, "QUÉ SON LAS SKILLS"),
    lib(UIx + "Ventana 12.wav", T.sigueme - 0.1, 0.3, "aparece el perfil"),
    lib(UIx + "Switch 07.wav", T.sigueme + 0.45, 0.4, "pulsa Seguir"),
  ];
};
