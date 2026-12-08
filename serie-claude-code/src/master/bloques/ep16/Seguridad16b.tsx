/**
 * EP.16 · parte 2 · los cinco puntos del casco: ep16b_una (nada de contraseñas ni clientes en la skill), ep16b_dos
 * (a dónde van los datos: planes, entrenamiento y plazos), ep16b_tres (allowed-tools y sus excepciones), ep16b_cuatro
 * (órdenes con !), ep16b_cinco (léela y revisa: la firma es tuya), ep16b_resumen y ep16b_avance (EP.17, la cara oscura).
 */
import React from "react";
import { Bicho, Candado, Carpeta, Chispa, DocSkill, Dedo, Engranajes, FichaCliente, Gafas, INK, Interruptores, Llave, Medidor, Pegatina, Portatil, Presupuesto, ROJO, VERDE } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, Trazo, r, respira, tildes } from "../../componentes/Mov";
import { C, MONO, UI } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, Hoja, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { CORAL, CREMA, Tarjeta, Tit, Union } from "./comun16";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);
const AMARILLO = "#F4C152";

/** Número del punto de seguridad: casco pequeño + número. */
const Punto: React.FC<{ t: number; n: string; titulo: string }> = ({ t, n, titulo }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <div style={{ width: 92, height: 92, borderRadius: 26, background: AMARILLO, border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 56, color: INK, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)", transform: `rotate(${Math.sin(t * 2) * 3}deg)` }}>{n}</div>
    <Tit s={56}>{titulo}</Tit>
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 1 · NADA DE CONTRASEÑAS NI CLIENTES EN LA SKILL
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const U = "una";
const tU = (L: Linea) => ({
  ini: L.ini(U), skill: L.en(U, "skill"), guardan: L.en(U, "guardan"), contrasenas: L.en(U, "contraseñas"), datos: L.en(U, "datos"), clientes: L.en(U, "clientes."),
  carpeta: L.en(U, "carpeta"), compartiendo: L.en(U, "compartiendo."), fin: L.fin(U),
});

export const Una16b: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tU(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.carpeta - 0.2, x: 540, y: 1180, z: 1.05, d: 0.5 }];
  const rebotaL = r(t, T.contrasenas - 0.1, T.contrasenas + 0.5, IO);
  const rebotaF = r(t, T.clientes - 0.3, T.clientes + 0.3, IO);
  const comparte = r(t, T.compartiendo - 0.3, T.compartiendo + 0.5, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.ini - 0.1} entra="izq" dist={400}><Punto t={t} n="1" titulo="LO QUE NO VA" /></E>
      <E x={540} y={1100} t={t} at={T.skill - 0.15} entra="zoom" dist={0} dur={0.4}>
        <div style={{ position: "relative", transform: `scale(${respira(t, 0, 0.03)})` }}>
          <DocSkill s={360} t={t} />
          {/* escudo de cristal delante */}
          <div style={{ position: "absolute", left: -40, top: -30, width: 370, height: 420, borderRadius: 40, border: `6px solid rgba(91,192,255,${0.7 * r(t, T.guardan - 0.1, T.guardan + 0.2)})`, background: `rgba(91,192,255,${0.08 * r(t, T.guardan - 0.1, T.guardan + 0.2)})` }} />
        </div>
      </E>
      {/* la llave intenta entrar y rebota */}
      {t > T.contrasenas - 0.3 && (
        <div style={{ position: "absolute", left: 140 + 230 * Math.sin(rebotaL * Math.PI) - 200 * r(t, T.contrasenas + 0.4, T.datos + 0.2, IN), top: 900, opacity: 1 - r(t, T.datos, T.datos + 0.3) }}>
          <div style={{ transform: `rotate(${-20 + 40 * rebotaL}deg)` }}><Llave s={170} t={t} cara={rebotaL > 0.4 ? "mueca" : "sonrisa"} /></div>
        </div>
      )}
      <E x={170} y={1160} t={t} at={T.contrasenas} out={T.carpeta} entra="arriba" sale="fade" dist={100}>
        <Tit s={30}>CONTRASEÑAS</Tit>
      </E>
      {t > T.datos - 0.3 && (
        <div style={{ position: "absolute", left: 880 - 220 * Math.sin(rebotaF * Math.PI) + 200 * r(t, T.clientes + 0.25, T.carpeta, IN), top: 920, opacity: 1 - r(t, T.carpeta - 0.2, T.carpeta + 0.1) }}>
          <div style={{ transform: `rotate(${20 - 40 * rebotaF}deg)` }}><FichaCliente s={170} t={t} /></div>
        </div>
      )}
      <E x={930} y={1160} t={t} at={T.clientes} out={T.carpeta} entra="arriba" sale="fade" dist={100}>
        <Tit s={30}>CLIENTES</Tit>
      </E>
      <E x={540} y={1400} t={t} at={T.guardan - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="NO SE GUARDAN AQUÍ" size={46} rot={-3} relleno />
      </E>
      {/* la carpeta se comparte */}
      <E x={540} y={1580} t={t} at={T.carpeta - 0.1} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Carpeta s={130} etiqueta="SKILL" />
          <Tit s={38} color={C.acento}>SE PUEDE COMPARTIR</Tit>
        </div>
      </E>
      {[-1, 0, 1].map((k, i) =>
        t > T.compartiendo - 0.3 ? (
          <div key={i} style={{ position: "absolute", left: 540 + 330 * k * comparte, top: 1600 + 230 * comparte - Math.sin(comparte * Math.PI) * 80, opacity: comparte * (1 - r(t, T.fin + 0.3, T.fin + 0.6)), transform: `translate(-50%, -50%) scale(${0.5 + 0.3 * comparte}) rotate(${k * 12}deg)` }}>
            <Carpeta s={120} etiqueta="COPIA" color={CREMA} />
          </div>
        ) : null,
      )}
    </Escena>
  );
};

export const eventosUna16b = (L: Linea): Evento[] => {
  const T = tU(L);
  return [
    lib(VA + "Golpe 02.wav", T.ini + 0.05, 0.3, "punto 1"),
    lib(DE + "Destello 01.wav", T.guardan, 0.26, "escudo de cristal"),
    lib(VA + "Error y pregunta 01.wav", T.contrasenas + 0.2, 0.28, "la llave rebota"),
    lib(VA + "Error y pregunta 12.wav", T.clientes, 0.28, "la ficha rebota"),
    lib(UIx + "Scroll 03.wav", T.compartiendo, 0.28, "copias que salen"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 2 · A DÓNDE VAN LOS DATOS
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const D = "dos";
const tD = (L: Linea) => ({
  ini: L.ini(D), datos: L.en(D, "datos"), salen: L.en(D, "salen"), anthropic: L.en(D, "Anthropic."), personales: L.en(D, "personales,"),
  free: L.en(D, "Free,"), ultra: L.en(D, "Ultra,"), activado: L.en(D, "activado"), entrenar: L.en(D, "entrenar"), cinco: L.en(D, "5"), anos: L.en(D, "años."),
  desactivas: L.en(D, "desactivas,"), treinta: L.en(D, "30"), dias: L.en(D, "días."), empresa: L.en(D, "empresa"), api: L.en(D, "API,"), defecto: L.en(D, "defecto"),
  entrena: L.en(D, "entrena"), excepcion: L.en(D, "Excepción:"), feedback: L.en(D, "/feedback"), cinco2: L.en(D, "5", 1), consejo: L.en(D, "consejo:"),
  pega: L.en(D, "pega"), necesario: L.en(D, "necesario."), presupuestar: L.en(D, "presupuestar"), dni: L.en(D, "DNI."), fin: L.fin(D),
});

export const Dos16b: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tD(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.personales - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 },
    { t: T.empresa - 0.3, x: 540, y: 3450, z: 1.0, d: 0.55 },
    { t: T.consejo - 0.3, x: 540, y: 4600, z: 1.0, d: 0.55 },
  ];
  const viaje = (t - T.salen) % 1.1;
  const interruptor = t < T.desactivas ? 1 : 1 - r(t, T.desactivas, T.desactivas + 0.3);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.ini - 0.1} entra="izq" dist={400}><Punto t={t} n="2" titulo="TUS DATOS" /></E>
      <E x={250} y={1150} t={t} at={T.datos - 0.1} entra="der" dist={300}>
        <Portatil w={380}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.texto }}>notas de la obra</div>
        </Portatil>
      </E>
      <E x={830} y={1130} t={t} at={T.anthropic - 0.2} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <LogoImg ep={ep} id="anthropic" s={170} ficha />
          <Tit s={32}>ANTHROPIC</Tit>
        </div>
      </E>
      {t > T.salen && t < T.personales &&
        [0, 0.35, 0.7].map((d, i) => {
          const k = ((viaje + d) % 1.1) / 1.1;
          return (
            <div key={i} style={{ position: "absolute", left: 420 + 280 * k, top: 1120 - Math.sin(k * Math.PI) * 90, opacity: Math.sin(k * Math.PI) }}>
              <div style={{ width: 54, height: 40, borderRadius: 8, background: CREMA, border: `4px solid ${INK}` }} />
            </div>
          );
        })}
      <E x={540} y={1420} t={t} at={T.salen} entra="arriba" dist={150}>
        <Tit s={40} color={C.acento}>SALEN DE TU ORDENADOR</Tit>
      </E>
      {/* planes personales */}
      <E x={540} y={1890} t={t} at={T.personales - 0.15} entra="arriba" dist={200}>
        <Tit s={60}>PLANES PERSONALES</Tit>
      </E>
      <E x={540} y={2010} t={t} at={T.free - 0.1} entra="izq" dist={300}>
        <div style={{ display: "flex", gap: 14 }}>
          {["Free", "Pro", "Max", "Ultra"].map((p, i) => (
            <div key={p} style={{ padding: "8px 22px", borderRadius: 999, background: "#161A22", border: `3px solid ${CORAL}`, fontFamily: UI, fontWeight: 800, fontSize: 32, color: C.texto, opacity: r(t, T.free + i * 0.4, T.free + i * 0.4 + 0.2) }}>{p}</div>
          ))}
        </div>
      </E>
      <E x={540} y={2200} t={t} at={T.activado - 0.2} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 28px", borderRadius: 22, background: "#161A22", border: "4px solid #2A3140" }}>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: C.texto }}>Ayudar a mejorar los modelos</div>
          <Interruptores s={110} estados={[interruptor]} />
        </div>
      </E>
      <E x={300} y={2480} t={t} at={T.entrenar - 0.1} entra="der" dist={300}>
        <Tarjeta w={420} luz={1 - r(t, T.desactivas, T.desactivas + 0.3)} pad={22}>
          <div style={{ textAlign: "center" }}>
            <Tit s={30} color={C.gris}>ACTIVADO</Tit>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.texto, marginTop: 8 }}>{tildes("SE PUEDE ENTRENAR")}</div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 60, whiteSpace: "nowrap", color: C.acento, opacity: r(t, T.cinco - 0.05, T.cinco + 0.2) }}>{tildes("5 AÑOS")}</div>
          </div>
        </Tarjeta>
      </E>
      <E x={790} y={2480} t={t} at={T.desactivas - 0.1} entra="izq" dist={300}>
        <Tarjeta w={420} luz={r(t, T.treinta, T.treinta + 0.3)} pad={22}>
          <div style={{ textAlign: "center" }}>
            <Tit s={30} color={C.gris}>DESACTIVADO</Tit>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.texto, marginTop: 8 }}>{tildes("NO SE ENTRENA")}</div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 60, whiteSpace: "nowrap", color: VERDE, opacity: r(t, T.treinta - 0.05, T.treinta + 0.2) }}>{tildes("30 DÍAS")}</div>
          </div>
        </Tarjeta>
      </E>
      {/* empresa / API + excepción feedback */}
      <E x={540} y={3070} t={t} at={T.empresa - 0.15} entra="arriba" dist={200}>
        <Tit s={58}>EMPRESA O API</Tit>
      </E>
      <E x={540} y={3270} t={t} at={T.defecto - 0.1} entra="izq" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "20px 30px", borderRadius: 24, background: "#161A22", border: `4px solid ${VERDE}` }}>
          <Pegatina s={70} tipo="check" p={r(t, T.entrena, T.entrena + 0.3)} />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.texto }}>{tildes("POR DEFECTO, NO SE ENTRENA")}</div>
        </div>
      </E>
      <E x={540} y={3460} t={t} at={T.excepcion - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="EXCEPCIÓN" size={46} rot={-3} relleno />
      </E>
      <E x={540} y={3640} t={t} at={T.feedback - 0.2} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "18px 30px", borderRadius: 22, background: "#1D212B", border: `4px solid ${CORAL}` }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.texto }}><span style={{ color: CORAL }}>› </span>/feedback</div>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 44, color: C.acento, opacity: r(t, T.cinco2 - 0.05, T.cinco2 + 0.2) }}>{tildes("→ 5 AÑOS")}</div>
        </div>
      </E>
      {/* consejo: solo lo necesario, sin DNI */}
      <Titular palabras={[{ w: "MI", at: T.consejo - 0.15 }, { w: "CONSEJO:", at: T.consejo, acento: true }]} x={540} y={4190} t={t} size={70} />
      <E x={540} y={4300} t={t} at={T.pega - 0.05} entra="arriba" dist={150}>
        <Tit s={44}>SOLO LO NECESARIO</Tit>
      </E>
      <E x={540} y={4640} t={t} at={T.presupuestar - 0.2} entra="izq" dist={300}>
        <div style={{ width: 760, borderRadius: 24, background: "#FFFDF6", border: `5px solid ${INK}`, padding: "18px 26px", boxSizing: "border-box", whiteSpace: "normal", boxShadow: "8px 12px 0 rgba(0,0,0,0.45)" }}>
          {[
            { k: "Obra", v: "Baño · 6 m²", ok: true },
            { k: "Partidas", v: "Bañera, ducha, azulejo…", ok: true },
            { k: "DNI", v: "12345678-FICTICIO", ok: false },
          ].map((f, i) => (
            <div key={i} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 2 ? "3px solid #E2D6BC" : "none" }}>
              <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: INK }}>{f.k}</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: f.ok ? "#5E5646" : ROJO }}>{f.v}</div>
              {!f.ok && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: ROJO, borderRadius: 4, transformOrigin: "0 50%", transform: `scaleX(${r(t, T.dni - 0.1, T.dni + 0.3, IO)})` }} />}
            </div>
          ))}
        </div>
      </E>
      <E x={880} y={4880} t={t} at={T.dni + 0.1} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="NO HACE FALTA" size={38} rot={6} relleno />
      </E>
    </Escena>
  );
};

export const eventosDos16b = (L: Linea): Evento[] => {
  const T = tD(L);
  return [
    lib(VA + "Golpe 06.wav", T.ini + 0.05, 0.3, "punto 2"),
    lib(UIx + "Hover 04.wav", T.salen, 0.28, "los datos viajan"),
    lib(W1 + "Woosh rapido 18.wav", T.personales - 0.2, 0.28, "baja a planes personales"),
    lib(CL + "Tick 02.wav", T.free, 0.26, "planes"),
    lib(UIx + "Switch 02.wav", T.activado, 0.3, "interruptor activado"),
    lib(VA + "Golpe 11.wav", T.anos, 0.3, "5 años"),
    lib(UIx + "Switch 09.wav", T.desactivas, 0.32, "interruptor apagado"),
    lib(DE + "Notificacion digital 01.wav", T.dias, 0.28, "30 días"),
    lib(W1 + "Woosh rapido 29.wav", T.empresa - 0.2, 0.28, "baja a empresa"),
    lib(DE + "Destello 10.wav", T.entrena, 0.26, "no se entrena"),
    lib(VA + "Golpe 18.wav", T.excepcion, 0.3, "excepción"),
    lib(CL + "Tecla.wav", T.feedback, 0.28, "/feedback"),
    lib(W1 + "Woosh rapido 35.wav", T.consejo - 0.2, 0.28, "baja al consejo"),
    lib(CL + "Subrayado rotulador.wav", T.dni - 0.05, 0.3, "tachón del DNI", 0.6),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 3 · ALLOWED-TOOLS: sin permiso hasta tu siguiente mensaje; excepciones; no la pongas
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const TR = "tres";
const tT = (L: Linea) => ({
  ini: L.ini(TR), cabecera: L.en(TR, "cabecera"), allowed: L.en(TR, "allowed-tools."), herramientas: L.en(TR, "herramientas"), permiso: L.en(TR, "permiso,"),
  principio: L.en(TR, "principio"), siguiente: L.en(TR, "siguiente"), mensaje: L.en(TR, "mensaje."), excepciones: L.en(TR, "Excepciones:"), bloquear: L.en(TR, "bloquear"),
  preguntar: L.en(TR, "preguntar"), mandando: L.en(TR, "mandando,"), empresa: L.en(TR, "empresa"), anularlo: L.en(TR, "anularlo."), lista: L.en(TR, "lista"),
  siempre: L.en(TR, "siempre."), presupuesto: L.en(TR, "presupuesto,"), pongas: L.en(TR, "pongas."), fin: L.fin(TR),
});

export const Tres16b: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tT(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.excepciones - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 },
    { t: T.presupuesto - 0.3, x: 540, y: 1150, z: 1.0, d: 0.6 },
  ];
  const pase = r(t, T.herramientas - 0.1, T.herramientas + 0.3, BACK);
  const caduca = r(t, T.mensaje - 0.1, T.mensaje + 0.5, IO);
  const tacha = r(t, T.pongas - 0.1, T.pongas + 0.3, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.ini - 0.1} entra="izq" dist={400}><Punto t={t} n="3" titulo="LOS PERMISOS" /></E>
      <E x={540} y={960} t={t} at={T.cabecera - 0.15} entra="arriba" dist={300}>
        <div style={{ position: "relative" }}>
          <Hoja w={900} titulo="SKILL.md" size={30} lineas={[{ txt: "---", color: "#B5533A" }, { txt: "name: presupuesto-reforma" }, { txt: "allowed-tools: Bash Write" }, { txt: "---", color: "#B5533A" }]} resalta={[[2, r(t, T.allowed - 0.1, T.allowed + 0.3) * (1 - tacha)]]} rojo={tacha > 0.5 ? [2] : []} />
          <div style={{ position: "absolute", left: 60, top: 168, width: 600 * tacha, height: 10, borderRadius: 5, background: ROJO }} />
        </div>
      </E>
      {/* sin pedir permiso … hasta tu siguiente mensaje */}
      <E x={300} y={1370} t={t} at={T.herramientas - 0.1} out={T.excepciones} entra="der" sale="arriba" dist={300}>
        <div style={{ display: "flex", gap: 14, transform: `scale(${pase})` }}>
          {["Bash", "Write"].map((h) => (
            <div key={h} style={{ padding: "12px 24px", borderRadius: 16, background: caduca > 0.5 ? "#2A3140" : AMARILLO, border: `4px solid ${INK}`, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: INK, opacity: 1 - 0.5 * caduca }}>{h} ✓</div>
          ))}
        </div>
      </E>
      <E x={760} y={1370} t={t} at={T.permiso - 0.1} out={T.excepciones} entra="izq" sale="arriba" dist={300}>
        <Tit s={36} color={C.acento}>SIN PEDIRTE PERMISO</Tit>
      </E>
      <E x={540} y={1520} t={t} at={T.principio - 0.1} out={T.excepciones} entra="arriba" sale="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* reloj de arena */}
          <svg width={60} height={80} viewBox="0 0 60 80" style={{ transform: `rotate(${180 * r(t, T.siguiente, T.mensaje + 0.3, IO)}deg)` }}>
            <path d="M8 4 H52 M8 76 H52 M12 4 C12 30 48 50 48 76 M48 4 C48 30 12 50 12 76" fill="none" stroke={C.texto} strokeWidth={5} strokeLinecap="round" />
            <path d="M18 12 H42 L30 34 Z" fill={AMARILLO} opacity={1 - caduca} />
            <path d="M18 70 H42 L30 52 Z" fill={AMARILLO} opacity={0.3 + 0.7 * caduca} />
          </svg>
          <Tit s={36}>HASTA TU SIGUIENTE MENSAJE</Tit>
        </div>
      </E>
      {/* excepciones */}
      <E x={540} y={1890} t={t} at={T.excepciones - 0.05} out={T.presupuesto - 0.2} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Sello14 texto="EXCEPCIONES" size={50} rot={-3} relleno />
      </E>
      <E x={300} y={2160} t={t} at={T.bloquear - 0.15} entra="der" dist={300}>
        <Tarjeta w={440} luz={r(t, T.mandando, T.mandando + 0.3)} pad={22}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <Candado s={110} cierra={r(t, T.bloquear, T.bloquear + 0.4)} />
            <Tit s={30}>TUS REGLAS</Tit>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 26, color: C.gris }}>bloquear · preguntar</div>
            <Tit s={30} color={C.acento}>SIGUEN MANDANDO</Tit>
          </div>
        </Tarjeta>
      </E>
      <E x={790} y={2160} t={t} at={T.empresa - 0.15} entra="izq" dist={300}>
        <Tarjeta w={440} luz={r(t, T.anularlo, T.anularlo + 0.3)} pad={22}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ transform: `rotate(${Math.sin(t * 3) * 6}deg)` }}><Engranajes s={110} t={t} /></div>
            <Tit s={30}>TU EMPRESA</Tit>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 26, color: C.gris }}>con su configuración</div>
            <Tit s={30} color={C.acento}>PUEDE ANULARLO</Tit>
          </div>
        </Tarjeta>
      </E>
      <E x={540} y={2560} t={t} at={T.lista - 0.15} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 28px", borderRadius: 22, background: CREMA, border: `5px solid ${INK}` }}>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, color: INK }}>Las demás → ¿Permitir?</div>
          <div style={{ padding: "6px 16px", borderRadius: 10, background: CORAL, border: `3px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 24, color: INK }}>Sí</div>
          <div style={{ padding: "6px 16px", borderRadius: 10, background: "#FFFFFF", border: `3px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 24, color: INK }}>No</div>
        </div>
      </E>
      <E x={540} y={2690} t={t} at={T.siempre - 0.1} entra="arriba" dist={120}>
        <Tit s={32} color={C.gris}>TUS PERMISOS DE SIEMPRE</Tit>
      </E>
      {/* para un presupuesto, no la pongas */}
      <E x={540} y={1400} t={t} at={T.pongas - 0.1} entra="zoom" dist={0} dur={0.3}>
        <div style={{ transform: "rotate(-5deg)" }}>
          <div style={{ padding: "14px 36px", borderRadius: 18, border: `8px solid ${ROJO}`, background: "rgba(229,72,77,0.18)", fontFamily: FT, fontWeight: 800, fontSize: 62, color: ROJO }}>NO LA PONGAS</div>
        </div>
      </E>
      <E x={540} y={1560} t={t} at={T.presupuesto - 0.1} entra="arriba" dist={150}>
        <Tit s={34}>PARA UN PRESUPUESTO</Tit>
      </E>
    </Escena>
  );
};

export const eventosTres16b = (L: Linea): Evento[] => {
  const T = tT(L);
  return [
    lib(VA + "Golpe 07.wav", T.ini + 0.05, 0.3, "punto 3"),
    lib(CL + "Resaltador highlighter Sound Effect.wav", T.allowed, 0.26, "allowed-tools", 0.7),
    lib(CL + "Pop up SFX.wav", T.herramientas, 0.28, "herramientas aprobadas"),
    lib(VA + "RELOJ.wav", T.mensaje, 0.18, "caduca con tu siguiente mensaje", 1.0),
    lib(W1 + "Woosh rapido 23.wav", T.excepciones - 0.2, 0.28, "baja a excepciones"),
    lib(VA + "Golpe 16.wav", T.excepciones + 0.05, 0.3, "sello excepciones"),
    lib(UIx + "Switch 05.wav", T.bloquear + 0.1, 0.3, "candado"),
    lib(DE + "Destello 05.wav", T.anularlo, 0.28, "empresa"),
    lib(UIx + "Ventana 11.wav", T.lista, 0.26, "las demás preguntan"),
    lib(ZO + "Woosh largo 01.wav", T.presupuesto - 0.2, 0.26, "vuelve a la cabecera"),
    lib(VA + "Golpe 20.wav", T.pongas, 0.36, "NO LA PONGAS"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 4 · ÓRDENES CON «!»: se ejecutan al cargar, antes de que Claude lea
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CU = "cuatro";
const tC = (L: Linea) => ({
  ini: L.ini(CU), ordenes: L.en(CU, "órdenes"), exclamacion: L.en(CU, "exclamación"), ejecutan: L.en(CU, "ejecutan"), cargarla: L.en(CU, "cargarla,"),
  antes: L.en(CU, "antes"), claude: L.en(CU, "Claude"), resultado: L.en(CU, "resultado."), pasan: L.en(CU, "Pasan"), controles: L.en(CU, "controles"),
  pero: L.en(CU, "pero"), buscalas: L.en(CU, "búscalas"), tuya: L.en(CU, "tuya,"), abre: L.en(CU, "abre"), archivos: L.en(CU, "archivos."), fin: L.fin(CU),
});

export const Cuatro16b: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tC(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.tuya - 0.3, x: 540, y: 2350, z: 1.0, d: 0.55 },
  ];
  const lupaX = 200 + 600 * (0.5 + 0.5 * Math.sin((t - T.buscalas) * 3));
  const abre = r(t, T.abre - 0.1, T.abre + 0.4, OUT);
  // línea de tiempo: cargar → ejecutar → Claude lee
  const paso = (a: number) => r(t, a - 0.1, a + 0.3, BACK);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.ini - 0.1} entra="izq" dist={400}><Punto t={t} n="4" titulo={'ÓRDENES CON "!"'} /></E>
      <E x={540} y={960} t={t} at={T.ordenes - 0.15} entra="arriba" dist={300}>
        <div style={{ position: "relative" }}>
          <Hoja w={900} titulo="SKILL.md (de otra persona)" size={28} lineas={[{ txt: "# Instrucciones", color: "#B5533A" }, { txt: "Prepara el presupuesto…" }, { txt: "!`comando-de-ejemplo`" }, { txt: "Revisa las partidas…" }]} resalta={[[2, r(t, T.exclamacion - 0.1, T.exclamacion + 0.3)]]} rojo={[2]} />
          {t > T.buscalas - 0.1 && t < T.tuya && (
            <div style={{ position: "absolute", left: lupaX - 70, top: 120, opacity: r(t, T.buscalas - 0.1, T.buscalas + 0.2) }}>
              <svg width={140} height={140} viewBox="0 0 100 100"><circle cx={40} cy={40} r={28} fill="rgba(91,192,255,0.15)" stroke={INK} strokeWidth={8} /><circle cx={40} cy={40} r={28} fill="none" stroke={AMARILLO} strokeWidth={4} /><path d="M60 60 L88 88" stroke={INK} strokeWidth={12} strokeLinecap="round" /></svg>
            </div>
          )}
        </div>
      </E>
      {/* orden de los hechos */}
      {[
        { x: 190, txt: "SE CARGA", at: T.cargarla, ico: <DocSkill s={110} t={t} cara={false} /> },
        { x: 540, txt: "SE EJECUTA", at: T.ejecutan, ico: <div style={{ transform: `rotate(${t * 200}deg)` }}><Engranajes s={110} t={t} /></div> },
        { x: 890, txt: "CLAUDE LEE", at: T.claude, ico: <LogoImg ep={ep} id="claude" s={100} ficha /> },
      ].map((s, i) => (
        <div key={i} style={{ position: "absolute", left: s.x, top: 1380, width: 0, height: 0, opacity: Math.min(1, paso(s.at) * 2) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${paso(s.at)})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            {s.ico}
            <Tit s={28} color={i === 1 ? ROJO : C.texto}>{s.txt}</Tit>
          </div>
        </div>
      ))}
      {[0, 1].map((i) => t > [T.ejecutan, T.claude][i] && <Union key={i} a={{ x: 270 + 350 * i, y: 1360 }} b={{ x: 460 + 350 * i, y: 1360 }} p={r(t, [T.ejecutan, T.claude][i] - 0.1, [T.ejecutan, T.claude][i] + 0.2)} curva={-0.2} ancho={6} />)}
      <E x={540} y={1560} t={t} at={T.pasan - 0.1} entra="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Pegatina s={56} tipo="check" p={r(t, T.controles, T.controles + 0.3)} />
          <Tit s={34}>PASAN POR TUS PERMISOS</Tit>
        </div>
      </E>
      <E x={540} y={1650} t={t} at={T.buscalas - 0.1} entra="arriba" dist={120}>
        <Tit s={34} color={C.acento}>PERO TÚ, BÚSCALAS</Tit>
      </E>
      {/* si no es tuya: abre todos sus archivos */}
      <Titular palabras={[{ w: "¿NO", at: T.tuya - 0.4 }, { w: "ES", at: T.tuya - 0.2 }, { w: "TUYA?", at: T.tuya, acento: true }]} x={540} y={1890} t={t} size={80} />
      <E x={540} y={2150} t={t} at={T.tuya - 0.1} entra="arriba" dist={200}>
        <Carpeta s={300} abre={0.5 * abre} etiqueta="SKILL" />
      </E>
      {["SKILL.md", "plantilla.md", "script.sh", "ejemplos.md"].map((n, i) => {
        const p = r(t, T.abre + i * 0.15, T.abre + 0.5 + i * 0.15, BACK);
        if (t < T.abre) return null;
        const ang = (-0.75 + i * 0.5) * 1.1;
        return (
          <div key={i} style={{ position: "absolute", left: 540 + Math.sin(ang) * 380 * p, top: 2150 + 300 * p - Math.cos(ang) * 60 * p, width: 0, height: 0, opacity: Math.min(1, p * 2) }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * p}) rotate(${ang * 12}deg)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <DocSkill s={170} t={t + i} titulo={n} cara={false} />
              <div style={{ marginTop: -30 }}><Gafas s={110} t={t + i} mira={{ x: Math.sin(t * 3 + i) * 0.8, y: 0.3 }} /></div>
            </div>
          </div>
        );
      })}
      <E x={540} y={2760} t={t} at={T.archivos - 0.1} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="ABRE TODOS SUS ARCHIVOS" size={40} rot={-3} relleno />
      </E>
    </Escena>
  );
};

export const eventosCuatro16b = (L: Linea): Evento[] => {
  const T = tC(L);
  return [
    lib(VA + "Golpe 03.wav", T.ini + 0.05, 0.3, "punto 4"),
    lib(GL + "Glitch 01.wav", T.exclamacion, 0.28, "la línea con !"),
    lib(CL + "Tick 05.wav", T.cargarla, 0.28, "se carga"),
    lib(VA + "Sci-fi 04.wav", T.ejecutan + 0.1, 0.24, "se ejecuta", 0.8),
    lib(CL + "Tick 09.wav", T.claude, 0.28, "Claude lee"),
    lib(DE + "Notificacion digital 09.wav", T.controles, 0.26, "controles de permisos"),
    lib(UIx + "Hover 06.wav", T.buscalas, 0.28, "la lupa busca"),
    lib(W1 + "Woosh rapido 39.wav", T.tuya - 0.2, 0.28, "baja: ¿no es tuya?"),
    lib(UIx + "Ventana 15.wav", T.abre, 0.28, "se abren los archivos"),
    lib(VA + "Golpe 08.wav", T.archivos, 0.3, "sello abre todos"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// 5 · LÉELA Y REVISA: la firma es tuya
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CI = "cinco";
const tI = (L: Linea) => ({
  ini: L.ini(CI), escriba: L.en(CI, "escriba"), leela: L.en(CI, "léela"), entera: L.en(CI, "entera."), revisa: L.en(CI, "revisa"), enviarlo: L.en(CI, "enviarlo."),
  ordene: L.en(CI, "ordene"), significa: L.en(CI, "significa"), acierte: L.en(CI, "acierte."), firma: L.en(CI, "firma"), tuya: L.en(CI, "tuya."), fin: L.fin(CI),
});

export const Cinco16b: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tI(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.firma - 0.3, x: 620, y: 1260, z: 1.25, d: 0.5 }];
  const lee = r(t, T.leela - 0.1, T.entera + 0.5, (x) => x);
  const firma = r(t, T.firma, T.tuya + 0.5, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.ini - 0.1} entra="izq" dist={400}><Punto t={t} n="5" titulo="LA FIRMA ES TUYA" /></E>
      <E x={250} y={1050} t={t} at={T.escriba - 0.15} entra="der" dist={300}>
        <div style={{ position: "relative" }}>
          <DocSkill s={300} t={t} />
          <div style={{ position: "absolute", left: -30, top: -40 }}><LogoImg ep={ep} id="claude" s={80} ficha /></div>
          {t > T.leela - 0.1 && <div style={{ position: "absolute", left: 40, top: 60 + 170 * lee }}><Gafas s={160} t={t} mira={{ x: Math.sin(t * 6) * 0.9, y: 0.5 }} /></div>}
        </div>
      </E>
      <E x={250} y={1300} t={t} at={T.leela} entra="arriba" dist={100}>
        <Tit s={36} color={C.acento}>{"LÉELA ENTERA"}</Tit>
      </E>
      <E x={720} y={1150} t={t} at={T.revisa - 0.15} entra="izq" dist={300}>
        <div style={{ position: "relative" }}>
          <Presupuesto w={420} t={t} />
          {/* firma */}
          <div style={{ position: "absolute", left: 40, bottom: -40, width: 340, height: 90 }}>
            <Trazo d="M10 60 C40 10 60 80 90 40 S140 10 160 50 S210 70 240 30 S300 40 330 55" p={firma} w={340} h={90} color="#1F4FB8" ancho={6} style={{ left: 0, top: 0 }} />
          </div>
        </div>
      </E>
      <E x={720} y={720} t={t} at={T.enviarlo - 0.1} out={T.firma} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Tit s={30} color={C.gris}>ANTES DE ENVIARLO</Tit>
      </E>
      <E x={540} y={1560} t={t} at={T.ordene - 0.15} out={T.firma - 0.1} entra="arriba" sale="fade" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Tit s={42}>ORDENA BIEN</Tit>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 70, color: ROJO, opacity: r(t, T.significa - 0.1, T.significa + 0.2) }}>≠</div>
          <Tit s={42} color={C.acento} style={{ opacity: r(t, T.acierte - 0.1, T.acierte + 0.2) }}>ACIERTA</Tit>
        </div>
      </E>
      <E x={620} y={1530} t={t} at={T.tuya - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="LA FIRMA ES TUYA" size={46} rot={-4} relleno />
      </E>
    </Escena>
  );
};

export const eventosCinco16b = (L: Linea): Evento[] => {
  const T = tI(L);
  return [
    lib(VA + "Golpe 10.wav", T.ini + 0.05, 0.3, "punto 5"),
    lib(UIx + "Hover 02.wav", T.leela, 0.28, "las gafas leen"),
    lib(UIx + "Ventana 12.wav", T.revisa, 0.26, "el presupuesto"),
    lib(VA + "Error y pregunta 03.wav", T.significa, 0.26, "ordena ≠ acierta"),
    lib(CL + "06572 marker drawing on paper-full.wav", T.firma, 0.28, "firma", 1.2),
    lib(VA + "Golpe 14.wav", T.tuya, 0.34, "la firma es tuya"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// RESUMEN: fácil de crear; lo que te protege; reduce riesgos, no los borra
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RE = "resumen";
const tE = (L: Linea) => ({
  ini: L.ini(RE), crearla: L.en(RE, "crearla"), facil: L.en(RE, "fácil;"), saber: L.en(RE, "saber"), hace: L.en(RE, "qué hace"), datos: L.en(RE, "datos"),
  protege: L.en(RE, "protege."), reduce: L.en(RE, "Reduce"), riesgos: L.en(RE, "riesgos,"), borra: L.en(RE, "borra."), fin: L.fin(RE),
});

export const Resumen16b: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tE(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }];
  const aguja = 0.9 - 0.62 * r(t, T.reduce - 0.1, T.riesgos + 0.3, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "EN", at: T.ini }, { w: "RESUMEN", at: T.ini + 0.1, acento: true }]} x={540} y={720} t={t} size={80} />
      <E x={540} y={900} t={t} at={T.crearla - 0.1} entra="izq" dist={400}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Tit s={46}>CREARLA:</Tit>
          <Tit s={56} color={VERDE} style={{ opacity: r(t, T.facil - 0.1, T.facil + 0.2) }}>{"FÁCIL"}</Tit>
        </div>
      </E>
      <E x={540} y={1070} t={t} at={T.saber - 0.1} entra="der" dist={400}>
        <div style={{ display: "flex", gap: 18 }}>
          {[{ txt: "QUÉ HACE", at: T.hace }, { txt: "QUÉ DATOS LE DAS", at: T.datos }].map((c, i) => (
            <div key={i} style={{ padding: "12px 24px", borderRadius: 18, background: "#161A22", border: `4px solid ${CORAL}`, fontFamily: FT, fontWeight: 800, fontSize: 32, color: C.texto, opacity: r(t, c.at - 0.1, c.at + 0.2) }}>{tildes(c.txt)}</div>
          ))}
        </div>
      </E>
      <E x={540} y={1190} t={t} at={T.protege - 0.1} entra="zoom" dist={0} dur={0.3}>
        <Tit s={44} color={C.acento}>= LO QUE TE PROTEGE</Tit>
      </E>
      <E x={540} y={1400} t={t} at={T.reduce - 0.2} entra="arriba" dist={200}>
        <Medidor s={300} aguja={aguja} t={t} />
      </E>
      <E x={540} y={1570} t={t} at={T.borra - 0.1} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="REDUCE RIESGOS, NO LOS BORRA" size={36} rot={-3} relleno />
      </E>
    </Escena>
  );
};

export const eventosResumen16b = (L: Linea): Evento[] => {
  const T = tE(L);
  return [
    lib(CL + "Click suave 01.wav", T.ini, 0.28, "en resumen"),
    lib(DE + "Notificacion digital 02.wav", T.facil, 0.26, "fácil"),
    lib(CL + "Tick 03.wav", T.hace, 0.28, "qué hace"),
    lib(CL + "Tick 07.wav", T.datos, 0.28, "qué datos"),
    lib(UIx + "Scroll 04.wav", T.reduce, 0.26, "la aguja baja"),
    lib(VA + "Golpe 17.wav", T.borra, 0.32, "no los borra"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE: EP.17 · la cara oscura (el bicho que sale de la skill) → Seguir
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tV = (L: Linea) => ({
  en: L.ini(AV), siguiente: L.en(AV, "siguiente"), cara: L.en(AV, "cara"), oscura: L.en(AV, "oscura:"), atacar: L.en(AV, "atacar"), skill: L.en(AV, "skill."),
  sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV),
});

export const Avance16b: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tV(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.sigueme - 0.25, x: 540, y: 1200, z: 1.05, d: 0.5 }];
  const sombra = r(t, T.cara - 0.1, T.oscura + 0.4, IO);
  const asoma = r(t, T.atacar - 0.1, T.atacar + 0.4, BACK);
  const pulsa = T.sigueme + 0.5;
  const siguiendo = t > pulsa + 0.1;
  const hund = 0.06 * golpe(t, pulsa, pulsa + 0.25);
  return (
    <Escena t={t} tomas={tomas}>
      <div style={{ position: "absolute", left: -400, top: 400, width: 1880, height: 1500, background: "radial-gradient(closest-side, rgba(0,0,0,0.85), rgba(0,0,0,0))", opacity: sombra }} />
      <E x={540} y={730} t={t} at={T.siguiente - 0.15} entra="zoom" dist={0} dur={0.35}>
        <Sello14 texto="EP.17" size={70} rot={-4} relleno />
      </E>
      <Titular palabras={[{ w: "LA", at: T.cara - 0.15 }, { w: "CARA", at: T.cara }, { w: "OSCURA", at: T.oscura, acento: true }]} x={540} y={870} t={t} size={80} />
      <E x={540} y={1110} t={t} at={T.cara - 0.1} entra="arriba" dist={200}>
        <div style={{ position: "relative", filter: `brightness(${1 - 0.5 * sombra})` }}>
          <DocSkill s={260} t={t} oculta={sombra} />
          <div style={{ position: "absolute", left: 150, top: 100 - 90 * asoma, opacity: asoma > 0.02 ? 1 : 0, transform: `scale(${0.6 + 0.4 * asoma})` }}>
            <Bicho s={130} t={t} mira={{ x: -0.7, y: 0.4 }} />
          </div>
        </div>
      </E>
      <E x={540} y={1330} t={t} at={T.atacar - 0.1} entra="arriba" dist={120}>
        <Tit s={36} color={ROJO}>CÓMO TE PUEDEN ATACAR</Tit>
      </E>
      <E x={540} y={1500} t={t} at={T.sigueme - 0.1} entra="arriba" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, padding: "22px 32px", borderRadius: 40, background: "#161A22", border: "4px solid #2A3140" }}>
          <LogoImg ep={ep} id="aigencyx" s={100} ficha />
          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 40, color: C.texto }}>{ep.handle}</div>
            <div style={{ width: 360, height: 90, borderRadius: 999, transform: `scale(${1 - hund})`, background: siguiendo ? "#1B202B" : C.acento, border: `4px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: UI, fontWeight: 800, fontSize: 42, color: siguiendo ? C.texto : INK }}>
              {siguiendo ? "Siguiendo" : "Seguir"}
              {siguiendo && <Pegatina s={42} tipo="check" p={r(t, pulsa + 0.1, pulsa + 0.4)} />}
            </div>
          </div>
        </div>
      </E>
      {t > T.sigueme && t < pulsa + 0.6 && (
        <div style={{ position: "absolute", left: 760 + 160 * (1 - r(t, T.sigueme, pulsa, IO)), top: 1540 + 180 * (1 - r(t, T.sigueme, pulsa, IO)) + 12 * golpe(t, pulsa, pulsa + 0.25), opacity: 1 - r(t, pulsa + 0.3, pulsa + 0.6) }}>
          <Dedo s={120} />
        </div>
      )}
      {t > pulsa &&
        Array.from({ length: 8 }).map((_, i) => {
          const k = r(t, pulsa, pulsa + 0.7, OUT);
          const a = (i / 8) * Math.PI * 2;
          return (
            <div key={i} style={{ position: "absolute", left: 770 + Math.cos(a) * 200 * k, top: 1550 + Math.sin(a) * 120 * k, opacity: 1 - r(t, pulsa + 0.4, pulsa + 0.9) }}>
              <Chispa s={40} color={i % 2 ? CORAL : AMARILLO} />
            </div>
          );
        })}
      <Flash t={t} at={pulsa} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosAvance16b = (L: Linea): Evento[] => {
  const T = tV(L);
  return [
    lib(VA + "Golpe 19.wav", T.siguiente, 0.32, "EP.17"),
    lib(VA + "Cinematic Bass 5.wav", T.oscura, 0.3, "la cara oscura"),
    lib(GL + "Glitch 07.wav", T.atacar, 0.3, "asoma el bicho"),
    lib(UIx + "Hover 01.wav", T.sigueme + 0.1, 0.28, "el dedo va a Seguir"),
    lib(UIx + "Switch 07.wav", T.sigueme + 0.5, 0.4, "pulsa Seguir"),
  ];
};

