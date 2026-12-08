/**
 * EP.16 · parte 1 · bloques ep16a_cta (comentario AUDITORIA → respuesta pública → link de la bio → auditoría para tu
 * negocio, con un parte de obra) y ep16a_avance (la parte 2: atajos y lo que puede salir mal → Seguir).
 */
import React from "react";
import { Aviso, Casco, Chispa, Dedo, Enlace, Engranajes, Fachada, INK, Pegatina, PostIt, Varita } from "../../componentes/Iconos";
import { Comentario } from "../../componentes/ep13/Piezas13";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IO, OUT, Flash, Titular, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, UI, clamp01 } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps, EpisodioMaster } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { CORAL, CREMA, Tit } from "./comun16";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);

const AU = "auditoria";
const tA = (L: Linea) => ({
  quieres: L.ini(AU), esquemas: L.en(AU, "esquemas"), comenta: L.en(AU, "Comenta"), clave: L.en(AU, "AUDITORIA"), finClave: L.finDe(AU, "AUDITORIA"),
  respondo: L.en(AU, "respondo"), enlace: L.en(AU, "enlace."), lo: L.en(AU, "Lo"), siempre: L.en(AU, "siempre"), link: L.en(AU, "link"), bio: L.en(AU, "bio."),
  ysi: L.en(AU, "Y si"), negocio: L.en(AU, "negocio,"), preparamos: L.en(AU, "preparamos"), auditoria: L.en(AU, "auditoría"), optimizar: L.en(AU, "optimizar"),
  procesos: L.en(AU, "procesos."), fin: L.fin(AU),
});

export const Cta16a: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tA(L);
  const clave = ep.cta.palabra_clave;
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.lo - 0.2, x: 1700, y: 1100, z: 1.0, d: 0.55 },
    { t: T.ysi - 0.2, x: 1700, y: 2300, z: 1.0, d: 0.55 },
  ];
  const escrito = clave.slice(0, Math.round(clave.length * clamp01((t - T.clave) / Math.max(0.3, T.finClave - T.clave))));
  const pulsa = T.bio - 0.05;
  const dedo = r(t, T.link - 0.35, pulsa, IO);
  const hund = golpe(t, pulsa, pulsa + 0.25);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "¿QUIERES", at: T.quieres }, { w: "LOS", at: T.quieres + 0.3 }]} x={540} y={720} t={t} size={70} />
      <Titular palabras={[{ w: "ESQUEMAS?", at: T.esquemas, acento: true }]} x={540} y={830} t={t} size={100} />
      {/* esquemas como notas de obra que se clavan */}
      {(ep.episodio === 17 ? ["3 HÁBITOS", "SEÑALES", "SI YA PASÓ"] : ep.episodio === 18 ? [".ENV", "GITIGNORE", "REVOCAR"] : ep.parte === 2 ? ["ATAJOS", "5 REGLAS", "SEGURIDAD"] : ["PASO 1-4", "EXCEPCIONES", "PLANTILLA"]).map((s, i) => (
        <E key={i} x={260 + i * 280} y={1060} t={t} at={T.esquemas + i * 0.12} entra="abajo" dist={300} dur={0.4} rot={[-8, 4, 9][i]}>
          <PostIt s={200} texto={s} color={["#F4C152", "#F0A989", "#9ED9B8"][i]} />
        </E>
      ))}
      <E x={540} y={1330} t={t} at={T.comenta - 0.15} entra="arriba" dist={300}>
        <Comentario w={900} texto={`${escrito}`} caret={t < T.respondo} envia={r(t, T.respondo - 0.2, T.respondo + 0.1)} />
      </E>
      <E x={540} y={1500} t={t} at={T.respondo - 0.1} entra="izq" dist={400}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 26px 16px 16px", borderRadius: 30, background: CREMA, border: `5px solid ${INK}`, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)" }}>
          <LogoImg ep={ep} id="aigencyx" s={72} ficha />
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: INK }}>¡Hecho! Lo tienes en el link de mi bio</div>
          <div style={{ transform: `scale(${r(t, T.enlace, T.enlace + 0.35, BACK)})` }}>
            <Enlace s={60} />
          </div>
        </div>
      </E>
      {/* siempre en el link de la bio */}
      <Titular palabras={[{ w: "SIEMPRE", at: T.siempre }, { w: "EN", at: T.siempre + 0.2 }, { w: "EL", at: T.link - 0.15 }]} x={1700} y={760} t={t} size={60} />
      <Titular palabras={[{ w: "LINK", at: T.link, acento: true }, { w: "DE", at: T.link + 0.15 }, { w: "MI", at: T.bio - 0.12 }, { w: "BIO", at: T.bio, acento: true }]} x={1700} y={870} t={t} size={80} />
      <E x={1700} y={1110} t={t} at={T.lo - 0.1} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 34px", borderRadius: 34, background: "#161A22", border: "4px solid #2A3140" }}>
          <LogoImg ep={ep} id="aigencyx" s={110} ficha />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.texto }}>{ep.handle}</div>
            <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 26, color: C.gris }}>IA y automatización para negocios locales</div>
          </div>
        </div>
      </E>
      <E x={1700} y={1330} t={t} at={T.lo} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "24px 44px", borderRadius: 999, background: t > pulsa ? C.acento : "#1B202B", border: `5px solid ${C.acento}`, transform: `scale(${1 - 0.06 * hund})`, boxShadow: t > pulsa ? "0 0 60px rgba(217,119,87,0.5)" : "none" }}>
          <Enlace s={64} />
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 40, color: t > pulsa ? INK : C.texto }}>Esquemas · Mini auditoría</div>
        </div>
      </E>
      {t > T.link - 0.4 && t < T.ysi + 0.3 && (
        <div style={{ position: "absolute", left: 1820 + 240 * (1 - dedo), top: 1360 + 260 * (1 - dedo) + 14 * hund, opacity: Math.min(1, (t - T.link + 0.4) * 4) * (1 - r(t, T.ysi - 0.1, T.ysi + 0.3)) }}>
          <Dedo s={130} />
        </div>
      )}
      {/* si tienes un negocio: parte de obra de la auditoría */}
      <E x={1440} y={2200} t={t} at={T.negocio - 0.15} entra="der" dist={400} rot={-3}>
        <Fachada w={380} nombre="TU NEGOCIO" toldo={CORAL} t={t} />
      </E>
      <E x={1440} y={1930} t={t} at={T.negocio} entra="zoom" dist={0} dur={0.35}>
        <div style={{ transform: `rotate(${Math.sin(t * 3) * 6}deg)` }}><Casco s={150} t={t} luz={r(t, T.auditoria, T.auditoria + 0.4)} /></div>
      </E>
      <E x={1960} y={2180} t={t} at={T.preparamos - 0.1} entra="izq" dist={400}>
        <div style={{ width: 380, borderRadius: 24, background: "#FFFDF6", border: `5px solid ${INK}`, boxShadow: "8px 12px 0 rgba(0,0,0,0.45)", overflow: "hidden", whiteSpace: "normal" }}>
          <div style={{ background: CORAL, padding: "14px 22px", borderBottom: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 34, color: INK }}>{tildes("AUDITORÍA")}</div>
          {["Procesos", "Horas perdidas", "Qué automatizar"].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 22px", opacity: r(t, T.preparamos + 0.3 + i * 0.35, T.preparamos + 0.6 + i * 0.35) }}>
              <Pegatina s={40} tipo="check" p={r(t, T.preparamos + 0.4 + i * 0.35, T.preparamos + 0.7 + i * 0.35)} />
              <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, color: INK }}>{s}</div>
            </div>
          ))}
        </div>
      </E>
      <E x={1700} y={2540} t={t} at={T.auditoria - 0.05} entra="abajo" dist={200} dur={0.4}>
        <Sello14 texto="AUDITORÍA PARA TU NEGOCIO" size={44} rot={-3} relleno />
      </E>
      <E x={2020} y={2700} t={t} at={T.optimizar - 0.1} entra="zoom" dist={0} dur={0.4}>
        <Engranajes s={150} t={t * 2} />
      </E>
      <Titular palabras={[{ w: "OPTIMIZA", at: T.optimizar }, { w: "TUS", at: T.procesos - 0.2 }]} x={1600} y={2690} t={t} size={56} />
      <Titular palabras={[{ w: "PROCESOS", at: T.procesos, acento: true }]} x={1600} y={2780} t={t} size={66} />
    </Escena>
  );
};

export const eventosCta16a = (L: Linea, ep: EpisodioMaster): Evento[] => {
  const T = tA(L);
  return [
    lib(CL + "Click suave 01.wav", T.quieres, 0.28, "¿quieres los esquemas?"),
    lib(VA + "Golpe 06.wav", T.esquemas + 0.1, 0.3, "notas de esquemas"),
    lib(CL + "Escribir teclado.wav", T.clave, 0.22, `teclea ${ep.cta.palabra_clave}`, 0.8),
    lib(UIx + "Ventana 23.wav", T.respondo, 0.28, "respuesta pública"),
    lib(W1 + "Woosh rapido 34.wav", T.lo - 0.05, 0.28, "va al perfil"),
    lib(UIx + "Hover 03.wav", T.link, 0.3, "el dedo se acerca"),
    lib(CL + "Click 03.wav", T.bio - 0.05, 0.36, "pulsa el link"),
    lib(ZO + "Woosh largo 09.wav", T.ysi - 0.05, 0.26, "baja a tu negocio"),
    lib(VA + "Golpe 17.wav", T.auditoria, 0.34, "sello AUDITORÍA"),
    lib(DE + "Notificacion digital 08.wav", T.optimizar, 0.26, "procesos"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE: la parte 2 → Seguir
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tV = (L: Linea) => ({
  en: L.ini(AV), parte: L.en(AV, "parte"), dos: L.en(AV, "2,"), atajos: L.en(AV, "atajos"), crearla: L.en(AV, "crearla"), salir: L.en(AV, "salir"),
  mal: L.en(AV, "mal."), sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV),
});

export const Avance16a: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tV(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.sigueme - 0.25, x: 540, y: 1180, z: 1.05, d: 0.5 },
  ];
  const pulsa = T.sigueme + 0.5;
  const siguiendo = t > pulsa + 0.1;
  const hund = 0.06 * golpe(t, pulsa, pulsa + 0.25);
  const peligro = r(t, T.salir - 0.1, T.mal + 0.2, OUT);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={760} t={t} at={T.en - 0.05} entra="zoom" dist={0} dur={0.4}>
        <div style={{ transform: `scale(${respira(t, 0, 0.03)})` }}><Sello14 texto="PARTE 2" size={88} rot={-4} relleno /></div>
      </E>
      <E x={300} y={1080} t={t} at={T.atajos - 0.1} entra="der" dist={400}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{ transform: `rotate(${Math.sin(t * 4) * 10}deg)` }}><Varita s={170} t={t} /></div>
          <Tit s={44} color={C.acento}>ATAJOS</Tit>
          <Tit s={28} color={C.gris}>PARA CREARLA</Tit>
        </div>
      </E>
      <E x={780} y={1080} t={t} at={T.salir - 0.15} entra="izq" dist={400}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `translate(${tiembla(t, T.mal, T.mal + 0.6, 6).x}px, 0)` }}>
          <Aviso s={170} t={t} />
          <Tit s={44} color={C.acento}>LO QUE PUEDE</Tit>
          <Tit s={44} color={C.acento}>SALIR MAL</Tit>
        </div>
      </E>
      <E x={780} y={850} t={t} at={T.mal - 0.05} entra="zoom" dist={0} dur={0.3}>
        <div style={{ transform: `rotate(${12 + Math.sin(t * 6) * 4 * peligro}deg)` }}><Casco s={130} t={t} cara="o" luz={peligro} /></div>
      </E>
      <E x={540} y={1400} t={t} at={T.sigueme - 0.1} entra="arriba" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, padding: "24px 34px", borderRadius: 40, background: "#161A22", border: "4px solid #2A3140" }}>
          <LogoImg ep={ep} id="aigencyx" s={110} ficha />
          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 42, color: C.texto }}>{ep.handle}</div>
            <div style={{ width: 380, height: 96, borderRadius: 999, transform: `scale(${1 - hund})`, background: siguiendo ? "#1B202B" : C.acento, border: `4px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: UI, fontWeight: 800, fontSize: 44, color: siguiendo ? C.texto : INK }}>
              {siguiendo ? "Siguiendo" : "Seguir"}
              {siguiendo && <Pegatina s={44} tipo="check" p={r(t, pulsa + 0.1, pulsa + 0.4)} />}
            </div>
          </div>
        </div>
      </E>
      {t > T.sigueme && t < pulsa + 0.6 && (
        <div style={{ position: "absolute", left: 760 + 160 * (1 - r(t, T.sigueme, pulsa, IO)), top: 1450 + 180 * (1 - r(t, T.sigueme, pulsa, IO)) + 12 * golpe(t, pulsa, pulsa + 0.25), opacity: 1 - r(t, pulsa + 0.3, pulsa + 0.6) }}>
          <Dedo s={120} />
        </div>
      )}
      {t > pulsa &&
        Array.from({ length: 8 }).map((_, i) => {
          const k = r(t, pulsa, pulsa + 0.7, OUT);
          const a = (i / 8) * Math.PI * 2;
          return (
            <div key={i} style={{ position: "absolute", left: 770 + Math.cos(a) * 200 * k, top: 1450 + Math.sin(a) * 120 * k, opacity: 1 - r(t, pulsa + 0.4, pulsa + 0.9) }}>
              <Chispa s={40} color={i % 2 ? CORAL : "#F4C152"} />
            </div>
          );
        })}
      <Flash t={t} at={pulsa} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosAvance16a = (L: Linea): Evento[] => {
  const T = tV(L);
  return [
    lib(VA + "Golpe 20.wav", T.en, 0.34, "sello PARTE 2"),
    lib(UIx + "Ventana 22.wav", T.atajos, 0.28, "atajos"),
    lib(VA + "Error y pregunta 06.wav", T.mal, 0.3, "lo que puede salir mal"),
    lib(UIx + "Hover 05.wav", T.sigueme + 0.1, 0.28, "el dedo va a Seguir"),
    lib(UIx + "Switch 07.wav", T.sigueme + 0.5, 0.4, "pulsa Seguir"),
  ];
};
