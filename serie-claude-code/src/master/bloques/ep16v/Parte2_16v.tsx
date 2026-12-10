/**
 * EP.16 parte 2 rehecha (estilo de los EP.1–13 a 50 fps con motion blur), con la voz de la parte 2 que ya había.
 * intro (rejilla común + «PARTE 2») · gancho (la skill inofensiva por dentro) · caminos (tres formas de crearla) ·
 * reglas (cinco reglas; 500 líneas no es un muro) · cambias (recargarla) · casco · una … cinco (seguridad) · resumen.
 * El CTA y el avance son los de la parte 1 v3 (`ep16v_cta`, `ep16v_avance`): el texto de la voz es el mismo.
 */
import React from "react";
import { Img, staticFile } from "remotion";
import { Escena } from "../../componentes/Escena";
import { Flecha } from "../../componentes/Flecha";
import { Etiqueta, Sello } from "../../componentes/Sello";
import { Check, Pieza } from "../../componentes/ep08/Dibujos";
import { Chip, Insignia, Rotulo } from "../../componentes/ep12/Piezas12";
import { C, EASE, EASE_OUT, MONO, TITULO, UI, clamp01, ramp, sp } from "../../nucleo";
import type { Evento, Linea as Lin, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { CL, DE, GL, UIx, VA, W1, ZO } from "../ep15/comun15";
import { Burbuja, Entrada, IcoArchivo, IcoCarpeta, IcoDoc, IcoLlave, IcoLupa, IcoPersona, K, Linea, Numero, OSC, R, V, VS, Ventana, escribe } from "./comun16v";

const golpe = (t: number, a: number, b: number) => Math.sin(clamp01((t - a) / Math.max(0.01, b - a)) * Math.PI);
const ROJO = "#E5484D";
const VERDE = "#5BB98C";
const CREMA = "#F6EEDC";
const TINTA = "#2A2622";

/** Hoja crema de un SKILL.md con renglones. */
const Hoja: React.FC<{ w?: number; titulo?: string; children?: React.ReactNode; brillo?: number; roja?: number }> = ({ w = 520, titulo = "SKILL.md", children, brillo = 0, roja = 0 }) => (
  <div style={{ position: "relative", width: w, padding: "28px 30px", boxSizing: "border-box", borderRadius: 24, background: CREMA, boxShadow: `0 30px 70px rgba(0,0,0,0.5), 0 0 ${60 * brillo}px ${C.acento}, 0 0 ${60 * roja}px ${ROJO}`, display: "flex", flexDirection: "column", gap: 14 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: TINTA }}><IcoArchivo s={38} color={C.acento} />{titulo}</div>
    {children}
  </div>
);
const Renglon: React.FC<{ w: number; color?: string }> = ({ w, color = "#CFC6B6" }) => <div style={{ height: 12, width: `${w * 100}%`, borderRadius: 6, background: color }} />;
const Texto: React.FC<{ s?: number; color?: string; children: React.ReactNode }> = ({ s = 40, color = C.texto, children }) => (
  <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: s, color, whiteSpace: "nowrap", textAlign: "center" }}>{children}</div>
);
/** Interruptor (encendido 0–1). */
const Interruptor: React.FC<{ on: number; s?: number }> = ({ on, s = 90 }) => (
  <div style={{ width: s * 1.8, height: s, borderRadius: s, background: on > 0.5 ? C.acento : C.tenue, position: "relative", flexShrink: 0 }}>
    <div style={{ position: "absolute", top: s * 0.1, left: s * 0.1 + on * s * 0.8, width: s * 0.8, height: s * 0.8, borderRadius: "50%", background: "#FFFFFF" }} />
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// GANCHO · una skill de presupuestos, inofensiva… por fuera
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const G = "gancho";
const tG = (L: Lin) => ({
  una: L.ini(G), presupuestos: L.en(G, "presupuestos"), inofensivo: L.en(G, "inofensivo"), pero: L.en(G, "Pero"), dentro: L.en(G, "dentro,"), puede: L.en(G, "puede"),
  ordenador: L.en(G, "ordenador"), sin: L.en(G, "sin"), permiso: L.en(G, "permiso."), antes: L.en(G, "Antes"), ensenyo: L.en(G, "enseño"), mirar: L.en(G, "mirar."),
  primero: L.en(G, "Primero,"), atajos: L.en(G, "atajos"), despues: L.en(G, "Después,"), casco: L.en(G, "casco."), fin: L.fin(G),
});

export const Gancho16w: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tG(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.pero - 0.2, x: 540, y: 1060, z: 1.12, d: 0.7 },
    { t: T.puede - 0.25, x: 540, y: 2250, z: 1.0, d: 0.8 },
    { t: T.primero - 0.3, x: 540, y: 3400, z: 1.0, d: 0.8 },
  ];
  const rayos = ramp(t, T.pero - 0.1, T.dentro + 0.2, EASE);
  const cmds = ["$ rm -rf ./copias", "$ curl … datos.csv", "$ git push --force"];
  const salta = ramp(t, T.sin, T.permiso + 0.2);
  return (
    <Escena t={t} tomas={tomas}>
      {/* la skill inofensiva */}
      <Pieza x={540} y={1080} t={t} at={T.una - 0.05} out={T.puede}>
        <Hoja w={560} titulo="presupuestos" roja={rayos}>
          <Renglon w={0.9} color={C.acento} /><Renglon w={0.7} /><Renglon w={0.85} />
          {rayos > 0.01 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, opacity: rayos }}>
              <div style={{ padding: "8px 12px", borderRadius: 10, background: "#2A1418", fontFamily: MONO, fontSize: 26, color: "#FFB4B6" }}>allowed-tools: Bash</div>
              <div style={{ padding: "8px 12px", borderRadius: 10, background: "#2A1418", fontFamily: MONO, fontSize: 26, color: "#FFB4B6" }}>!`comando`</div>
            </div>
          )}
          <Renglon w={0.6} />
        </Hoja>
      </Pieza>
      <Etiqueta texto="PARECE INOFENSIVA" x={540} y={1430} t={t} at={T.inofensivo - 0.05} out={T.pero} size={38} variante="gris" fuente="titulo" />
      <Etiqueta texto="SEGÚN LO QUE LLEVE DENTRO" x={540} y={1440} t={t} at={T.pero + 0.1} out={T.puede} size={34} variante="acento" fuente="titulo" />
      {/* cosas en tu ordenador sin pedirte permiso */}
      <Pieza x={540} y={2200} t={t} at={T.puede - 0.1} out={T.primero}>
        <Ventana w={900} h={460} titulo="tu ordenador">
          <div style={{ padding: "26px 30px", display: "flex", flexDirection: "column", gap: 14 }}>
            {cmds.map((c, i) => (
              <div key={i} style={{ fontFamily: MONO, fontSize: 34, color: i === 0 ? "#FFB4B6" : VS.texto, opacity: ramp(t, T.ordenador - 0.2 + i * 0.3, T.ordenador + i * 0.3) }}>{c}</div>
            ))}
          </div>
        </Ventana>
      </Pieza>
      <Pieza x={540} y={2540} t={t} at={T.sin - 0.1} out={T.primero}>
        <div style={{ position: "relative", padding: "20px 30px", borderRadius: 20, background: "#F2EEE6", display: "flex", alignItems: "center", gap: 18, opacity: 1 - 0.5 * salta }}>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, color: TINTA }}>¿Permitir?</div>
          <div style={{ padding: "8px 22px", borderRadius: 10, background: C.acento, fontFamily: UI, fontWeight: 700, fontSize: 24, color: OSC }}>Sí</div>
          <div style={{ padding: "8px 22px", borderRadius: 10, border: "3px solid #B5AEA2", fontFamily: UI, fontWeight: 700, fontSize: 24, color: TINTA }}>No</div>
          <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, borderRadius: 4, background: ROJO, transform: `rotate(-6deg) scaleX(${salta})`, transformOrigin: "0 50%" }} />
        </div>
      </Pieza>
      <Etiqueta texto="SIN PEDIRTE PERMISO" x={540} y={2690} t={t} at={T.permiso - 0.1} out={T.primero} size={38} variante="acento" fuente="titulo" />
      {t > T.antes - 0.1 && t < T.primero && (
        <div style={{ position: "absolute", left: 300 + 300 * ramp(t, T.antes, T.mirar + 0.3, EASE), top: 2160 + 50 * Math.sin(t * 5), transform: "translate(-50%, -50%)" }}><IcoLupa s={130} color={C.acento} /></div>
      )}
      <Etiqueta texto="TE ENSEÑO DÓNDE MIRAR" x={540} y={1890} t={t} at={T.ensenyo} out={T.primero} size={36} variante="borde" fuente="titulo" />
      {/* el plan: atajos y casco */}
      {[{ n: 1, txt: "LOS ATAJOS", at: T.atajos }, { n: 2, txt: "EL CASCO", at: T.casco - 0.1 }].map((k, i) => (
        <Pieza key={i} x={540} y={3300 + i * 190} t={t} at={k.at - 0.1}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, width: 620, padding: "22px 28px", boxSizing: "border-box", borderRadius: 26, background: C.panel, border: `3px solid ${C.acento}` }}>
            <Numero n={k.n} s={76} /><Texto s={46}>{k.txt}</Texto>
          </div>
        </Pieza>
      ))}
    </Escena>
  );
};
export const eventosGancho16w = (L: Lin): Evento[] => {
  const T = tG(L);
  return [
    lib(UIx + "Ventana 03.wav", T.una, 0.26, "la skill"),
    lib(CL + "Tick 03.wav", T.inofensivo, 0.24, "inofensiva"),
    lib(GL + "Electric glitch.wav", T.pero, 0.3, "por dentro"),
    lib(W1 + "Woosh rapido 16.wav", T.puede - 0.25, 0.26, "al ordenador"),
    lib(CL + "8-bit Game digital typing.wav", T.ordenador - 0.2, 0.14, "comandos", 0.9),
    lib(VA + "Error y pregunta 07.wav", T.sin + 0.1, 0.26, "sin permiso"),
    lib(UIx + "Hover 03.wav", T.antes, 0.24, "lupa"),
    lib(ZO + "Woosh largo 06.wav", T.primero - 0.3, 0.26, "al plan"),
    lib(CL + "Pop up SFX.wav", T.atajos - 0.1, 0.24, "atajos"),
    lib(VA + "Golpe 07.wav", T.casco - 0.1, 0.32, "casco"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CAMINOS · a mano, pidiéndosela a Claude o con skill-creator
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CA = "caminos";
const tCa = (L: Lin) => ({
  te: L.ini(CA), tres: L.en(CA, "tres"), mano: L.en(CA, "mano."), pidiendo: L.en(CA, "Pidiéndoselo"), cuentale: L.en(CA, "cuéntale"), redacte: L.en(CA, "redacte."),
  creator: L.en(CA, "skill-creator,"), oficial: L.en(CA, "oficial"), instala: L.en(CA, "instala"), ayuda: L.en(CA, "ayuda"), prueba: L.en(CA, "prueba."), fin: L.fin(CA),
});
export const Caminos16w: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tCa(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const col = (at: number, i: number, children: React.ReactNode, activo: boolean) => (
    <Pieza x={190 + i * 350} y={1180} t={t} at={at - 0.1}>
      <div style={{ width: 320, height: 620, boxSizing: "border-box", padding: "28px 18px", borderRadius: 28, background: C.panel, border: `3px solid ${activo ? C.acento : C.borde}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>{children}</div>
    </Pieza>
  );
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="¿PEREZA?" x={540} y={700} t={t} at={T.te + 0.1} size={84} />
      <Etiqueta texto="TRES CAMINOS" x={540} y={810} t={t} at={T.tres} size={38} variante="acento" fuente="titulo" />
      {col(T.mano, 0, <>
        <div style={{ height: 120, display: "flex", alignItems: "center" }}><IcoPluma s={100} /></div>
        <Texto s={34}>A MANO</Texto>
        <div style={{ fontFamily: UI, fontSize: 24, color: C.gris, textAlign: "center" }}>Lo que viste<br />en la parte 1</div>
      </>, t > T.mano && t < T.pidiendo)}
      {col(T.pidiendo, 1, <>
        <div style={{ height: 120, display: "flex", alignItems: "center" }}><Img src={staticFile(ep.logos.claude)} style={{ width: 100 }} /></div>
        <Texto s={34}>A CLAUDE</Texto>
        <Burbuja size={20} ancho={280}>{escribe("Así hago mis presupuestos…", t, T.cuentale, T.redacte - 0.2)}</Burbuja>
        {t > T.redacte - 0.1 && <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderRadius: 14, background: CREMA, transform: `scale(${sp(t, T.redacte - 0.1, { damping: 11 })})` }}><IcoArchivo s={30} color={C.acento} /><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: TINTA }}>SKILL.md</span></div>}
      </>, t > T.pidiendo && t < T.creator)}
      {col(T.creator, 2, <>
        <div style={{ height: 120, display: "flex", alignItems: "center" }}><div style={{ padding: "14px 16px", borderRadius: 16, background: "#F2EEE6" }}><Img src={staticFile(ep.logos.anthropic)} style={{ width: 150, display: "block" }} /></div></div>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.acento }}>skill-creator</div>
        <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 22, color: C.gris, opacity: ramp(t, T.oficial - 0.1, T.oficial + 0.2) }}>OFICIAL</div>
        <div style={{ fontFamily: UI, fontSize: 24, color: C.texto, opacity: ramp(t, T.instala - 0.1, T.instala + 0.2) }}>Se instala aparte</div>
        {t > T.ayuda - 0.1 && <div style={{ display: "flex", alignItems: "center", gap: 10, transform: `scale(${sp(t, T.ayuda - 0.1, { damping: 11 })})` }}><Check s={44} p={sp(t, T.prueba, { damping: 12 })} /><div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 22, color: C.texto }}>LA PRUEBA</div></div>}
      </>, t > T.creator)}
    </Escena>
  );
};
const IcoPluma: React.FC<{ s: number; color?: string }> = ({ s, color = C.acento }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 20 L8 19 L19 8 L16 5 L5 16 Z" /><path d="M14 7 L17 10" /></svg>
);
export const eventosCaminos16w = (L: Lin): Evento[] => {
  const T = tCa(L);
  return [
    lib(VA + "Golpe 04.wav", T.te + 0.1, 0.3, "¿pereza?"),
    lib(CL + "Click suave 03.wav", T.mano - 0.1, 0.24, "a mano"),
    lib(UIx + "Ventana 13.wav", T.pidiendo - 0.1, 0.24, "a Claude"),
    lib(DE + "Destello 10.wav", T.redacte, 0.26, "SKILL.md"),
    lib(UIx + "Ventana 15.wav", T.creator - 0.1, 0.24, "skill-creator"),
    lib(DE + "Notificacion digital 03.wav", T.prueba, 0.26, "la prueba"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// REGLAS · cinco reglas y las 500 líneas
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RG = "reglas";
const tRg = (L: Lin) => ({
  cinco: L.ini(RG), fina: L.en(RG, "fina."), r1: L.en(RG, "Una tarea"), r2: L.en(RG, "Descripción"), r3: L.en(RG, "Un buen"), r4: L.en(RG, "Lo que nunca"), r5: L.en(RG, "menos"),
  quinientas: L.en(RG, "500"), ojo: L.en(RG, "Ojo:"), recomendacion: L.en(RG, "recomendación,"), muro: L.en(RG, "muro."), pasas: L.en(RG, "pasas,"), mueve: L.en(RG, "mueve"),
  otros: L.en(RG, "otros"), fin: L.fin(RG),
});
export const Reglas16w: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tRg(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.ojo - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 }];
  const reglas = [
    { at: T.r1, txt: "UNA TAREA POR SKILL" },
    { at: T.r2, txt: "DESCRIPCIÓN CONCRETA" },
    { at: T.r3, txt: "UN BUEN EJEMPLO DENTRO" },
    { at: T.r4, txt: "LO FIJO, EN PLANTILLA" },
    { at: T.r5, txt: "MENOS DE 500 LÍNEAS" },
  ];
  const lleno = ramp(t, T.pasas - 0.1, T.mueve + 0.2, EASE);
  const reparte = ramp(t, T.mueve, T.otros + 0.4, EASE);
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="5 REGLAS" x={540} y={700} t={t} at={T.cinco} size={84} out={T.ojo} />
      {reglas.map((r, i) => (
        <Pieza key={i} x={540} y={860 + i * 140} t={t} at={r.at - 0.1} out={T.ojo}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, width: 780, padding: "16px 24px", boxSizing: "border-box", borderRadius: 22, background: C.panel, border: `3px solid ${t > r.at && t < r.at + 1.2 ? C.acento : C.borde}` }}>
            <Numero n={i + 1} s={60} /><Texto s={36}>{r.txt}</Texto>
          </div>
        </Pieza>
      ))}
      {/* 500 líneas: una recomendación, no un muro */}
      <Sello texto="OJO" x={540} y={1880} t={t} at={T.ojo} size={56} rot={-4} />
      <Pieza x={540} y={2150} t={t} at={T.ojo + 0.2}>
        <div style={{ position: "relative", width: 860, height: 120 }}>
          <div style={{ position: "absolute", left: 0, top: 40, width: 860, height: 40, borderRadius: 20, background: C.panel2, border: `3px solid ${C.borde}`, overflow: "hidden" }}>
            <div style={{ width: `${(0.55 + 0.4 * lleno) * (1 - 0.45 * reparte) * 100}%`, height: "100%", background: lleno > 0.6 && reparte < 0.5 ? ROJO : C.acento }} />
          </div>
          <div style={{ position: "absolute", left: 640, top: 0, height: 120, borderLeft: `5px dashed ${C.texto}` }} />
          <div style={{ position: "absolute", left: 660, top: -6, fontFamily: MONO, fontSize: 26, color: C.texto }}>500</div>
        </div>
      </Pieza>
      <Etiqueta texto="RECOMENDACIÓN" x={330} y={2330} t={t} at={T.recomendacion - 0.05} size={34} variante="acento" fuente="titulo" />
      <Etiqueta texto="NO UN MURO" x={780} y={2330} t={t} at={T.muro - 0.1} size={34} variante="borde" fuente="titulo" />
      <Pieza x={300} y={2560} t={t} at={T.pasas - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 22px", borderRadius: 18, background: CREMA }}><IcoArchivo s={40} color={C.acento} /><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: TINTA }}>SKILL.md</span></div>
      </Pieza>
      {["detalle.md", "ejemplos.md"].map((f, i) => (
        <Pieza key={f} x={790} y={2490 + i * 140} t={t} at={T.mueve + 0.2 + i * 0.2}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", borderRadius: 18, background: C.panel, border: `3px solid ${C.acento}` }}><IcoDoc s={38} color={C.acento} /><span style={{ fontFamily: MONO, fontSize: 28, color: C.texto }}>{f}</span></div>
        </Pieza>
      ))}
      <Flecha curva={{ a: { x: 480, y: 2560 }, c: { x: 560, y: 2500 }, b: { x: 600, y: 2490 } }} p={reparte} ancho={6} />
      <Flecha curva={{ a: { x: 480, y: 2580 }, c: { x: 560, y: 2640 }, b: { x: 600, y: 2630 } }} p={ramp(t, T.mueve + 0.3, T.otros + 0.6, EASE)} ancho={6} />
    </Escena>
  );
};
export const eventosReglas16w = (L: Lin): Evento[] => {
  const T = tRg(L);
  return [
    lib(DE + "Destello 03.wav", T.cinco, 0.24, "5 reglas"),
    lib(CL + "Tick 03.wav", T.r1, 0.22, "regla 1"),
    lib(CL + "Tick 07.wav", T.r2, 0.22, "regla 2"),
    lib(CL + "Tick 02.wav", T.r3, 0.22, "regla 3"),
    lib(CL + "Tick 08.wav", T.r4, 0.22, "regla 4"),
    lib(CL + "Tick 04.wav", T.r5, 0.22, "regla 5"),
    lib(W1 + "Woosh rapido 22.wav", T.ojo - 0.3, 0.26, "baja al ojo"),
    lib(VA + "Golpe 11.wav", T.ojo + 0.05, 0.3, "OJO"),
    lib(UIx + "Scroll 02.wav", T.pasas, 0.24, "la barra se pasa"),
    lib(DE + "Notificacion digital 02.wav", T.mueve + 0.2, 0.24, "a otros archivos"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CAMBIAS · lo que Claude ya cargó no se relee solo
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CB = "cambias";
const tCb = (L: Lin) => ({ cambias: L.ini(CB), mitad: L.en(CB, "mitad"), lo: L.en(CB, "Lo que"), cargo: L.en(CB, "cargó"), relee: L.en(CB, "relee"), vuelve: L.en(CB, "Vuelve"), llamarla: L.en(CB, "llamarla"), comprueba: L.en(CB, "comprueba"), nueva: L.en(CB, "nueva."), fin: L.fin(CB) });
export const Cambias16w: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tCb(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const v2 = t > T.mitad;
  const msgs = [
    { at: T.cambias - 0.4, tu: false, c: <span style={{ color: C.gris }}>Skill presupuestos · <b style={{ color: C.texto }}>v1</b> cargada</span> },
    { at: T.nueva - 0.3, tu: false, c: <span style={{ color: C.acento, fontWeight: 700 }}>Skill presupuestos · v2 cargada</span> },
  ];
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={540} y={760} t={t} at={T.cambias - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 22px", borderRadius: 18, background: CREMA, transform: `rotate(${-3 * golpe(t, T.mitad, T.mitad + 0.4)}deg)` }}>
          <IcoArchivo s={40} color={C.acento} /><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: TINTA }}>SKILL.md</span>
          <span style={{ padding: "4px 14px", borderRadius: 999, background: v2 ? C.acento : "#CFC6B6", fontFamily: TITULO, fontWeight: 800, fontSize: 26, color: OSC }}>{v2 ? "v2" : "v1"}</span>
        </div>
      </Pieza>
      <Pieza x={540} y={1200} t={t} at={T.cambias}>
        <Ventana w={920} h={560} titulo="mi-proyecto" logo={ep.logos.vscode}>
          <div style={{ position: "absolute", left: 26, right: 26, top: 26, display: "flex", flexDirection: "column", gap: 14 }}>
            {msgs.filter((m) => t > m.at).map((m, i) => <Burbuja key={i} tu={m.tu} size={28}>{m.c}</Burbuja>)}
          </div>
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 22 }}>
            <Entrada t={t} texto={t > T.llamarla - 0.1 ? escribe("/presupuestos", t, T.llamarla - 0.1, T.comprueba) : ""} foco={t > T.vuelve} size={28} />
          </div>
        </Ventana>
      </Pieza>
      <Etiqueta texto="SIGUE CON LA v1" x={540} y={1550} t={t} at={T.lo} out={T.vuelve} size={36} variante="borde" fuente="titulo" />
      <Etiqueta texto="VUELVE A LLAMARLA" x={540} y={1550} t={t} at={T.vuelve} size={36} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosCambias16w = (L: Lin): Evento[] => {
  const T = tCb(L);
  return [
    lib(UIx + "Ventana 08.wav", T.cambias, 0.24, "panel"),
    lib(UIx + "Switch 04.wav", T.mitad, 0.26, "v1 → v2"),
    lib(VA + "Error y pregunta 05.wav", T.relee, 0.24, "no se relee"),
    lib(CL + "Efecto type de letras.wav", T.llamarla - 0.1, 0.16, "/presupuestos", 0.7),
    lib(DE + "Notificacion digital 04.wav", T.nueva - 0.3, 0.26, "v2 cargada"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CASCO + UNA (sin contraseñas ni datos de clientes)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CS = "casco";
const U1 = "una";
const tU = (L: Lin) => ({
  y: L.ini(CS), casco: L.en(CS, "casco"), seguridad: L.en(CS, "seguridad."),
  una: L.ini(U1), contrasenas: L.en(U1, "contraseñas"), clientes: L.en(U1, "clientes."), carpeta: L.en(U1, "carpeta"), compartiendo: L.en(U1, "compartiendo."), fin: L.fin(U1),
});
export const Casco16w: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tU(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.una - 0.3, x: 540, y: 2250, z: 1.0, d: 0.7 }];
  const comparte = ramp(t, T.compartiendo - 0.3, T.compartiendo + 0.6, EASE);
  return (
    <Escena t={t} tomas={tomas}>
      <Rotulo texto="CASCO" x={540} y={950} t={t} at={T.casco - 0.05} size={110} out={T.una - 0.2} />
      <Sello texto="DE SEGURIDAD" x={540} y={1130} t={t} at={T.seguridad} size={58} rot={-4} out={T.una - 0.2} />
      <Pieza x={120} y={1890} t={t} at={T.una - 0.1}><Numero n={1} s={84} /></Pieza>
      <Pieza x={430} y={2200} t={t} at={T.una}>
        <Hoja w={560} titulo="presupuestos">
          {[{ at: T.contrasenas, ico: <IcoLlave s={38} color={ROJO} />, txt: "clave: ********" }, { at: T.clientes, ico: <IcoPersona s={38} color={ROJO} />, txt: "Ana · 600 12…" }].map((r, i) => (
            <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 28, color: TINTA, opacity: ramp(t, r.at - 0.25, r.at) }}>
              {r.ico}{r.txt}
              <div style={{ position: "absolute", left: -6, right: -6, top: "50%", height: 6, borderRadius: 3, background: ROJO, transformOrigin: "0 50%", transform: `scaleX(${ramp(t, r.at + 0.2, r.at + 0.5)})` }} />
            </div>
          ))}
          <Renglon w={0.7} />
        </Hoja>
      </Pieza>
      <Etiqueta texto="NADA DE ESTO DENTRO" x={430} y={2440} t={t} at={T.clientes + 0.3} size={32} variante="acento" fuente="titulo" />
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", left: 880, top: 2060 + k * 140, opacity: ramp(t, T.carpeta + k * 0.1, T.carpeta + 0.2 + k * 0.1), transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * comparte})` }}>
          <div style={{ width: 96, height: 96, borderRadius: "50%", background: C.panel2, border: `4px solid ${comparte > 0.5 ? C.acento : C.borde}`, display: "flex", alignItems: "center", justifyContent: "center" }}><IcoPersona s={56} /></div>
        </div>
      ))}
      {[0, 1, 2].map((k) => {
        const u = clamp01((comparte - k * 0.15) / 0.7);
        if (u <= 0 || u >= 1) return null;
        return <div key={k} style={{ position: "absolute", left: 640 + 180 * u, top: 2200 + (k - 1) * 140 * u, transform: "translate(-50%, -50%)", opacity: Math.sin(u * Math.PI) }}><IcoCarpeta s={50} /></div>;
      })}
      <Etiqueta texto="SE PUEDE COMPARTIR" x={850} y={2510} t={t} at={T.compartiendo - 0.1} size={28} variante="borde" fuente="titulo" />
    </Escena>
  );
};
export const eventosCasco16w = (L: Lin): Evento[] => {
  const T = tU(L);
  return [
    lib(VA + "Golpe 15.wav", T.casco, 0.34, "casco"),
    lib(CL + "Click suave 02.wav", T.seguridad, 0.24, "de seguridad"),
    lib(W1 + "Woosh rapido 29.wav", T.una - 0.3, 0.26, "al uno"),
    lib(CL + "Subrayado rotulador.wav", T.contrasenas + 0.2, 0.22, "tacha clave", 0.4),
    lib(CL + "Tick 06.wav", T.clientes + 0.2, 0.22, "tacha cliente"),
    lib(UIx + "Scroll 05.wav", T.compartiendo - 0.3, 0.24, "se comparte"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// DOS · qué pasa con los datos que pegas
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const D2 = "dos";
const tD = (L: Lin) => ({
  dos: L.ini(D2), datos: L.en(D2, "datos"), salen: L.en(D2, "salen"), anthropic: L.en(D2, "Anthropic."), planes: L.en(D2, "planes"), free: L.en(D2, "Free,"), pro: L.en(D2, "Pro,"),
  max: L.en(D2, "Max"), ultra: L.en(D2, "Ultra,"), activado: L.en(D2, "activado"), entrenar: L.en(D2, "entrenar"), cinco: L.en(D2, "5"), desactivas: L.en(D2, "desactivas,"),
  treinta: L.en(D2, "30"), empresa: L.en(D2, "empresa"), api: L.en(D2, "API,"), defecto: L.en(D2, "defecto"), excepcion: L.en(D2, "Excepción:"), feedback: L.en(D2, "/feedback"),
  cinco2: L.en(D2, "5", 1), consejo: L.en(D2, "consejo:"), pega: L.en(D2, "pega"), necesario: L.en(D2, "necesario."), banyo: L.en(D2, "baño"), dni: L.en(D2, "DNI."), fin: L.fin(D2),
});
export const Dos16w: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tD(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.empresa - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 },
    { t: T.consejo - 0.3, x: 540, y: 3400, z: 1.0, d: 0.8 },
  ];
  const viaja = ramp(t, T.salen - 0.1, T.anthropic, EASE);
  const on = t < T.desactivas ? ramp(t, T.activado - 0.1, T.activado + 0.2) : 1 - ramp(t, T.desactivas, T.desactivas + 0.3);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={120} y={700} t={t} at={T.dos - 0.1} out={T.empresa}><Numero n={2} s={84} /></Pieza>
      <Etiqueta texto="TUS DATOS" x={540} y={700} t={t} at={T.datos} out={T.empresa} size={40} variante="texto" fuente="titulo" />
      {/* del ordenador a Anthropic */}
      <Pieza x={230} y={900} t={t} at={T.datos - 0.1} out={T.empresa}>
        <div style={{ width: 200, height: 130, borderRadius: 16, background: C.panel2, border: `4px solid ${C.borde}`, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 22, color: C.gris }}>TU ORDENADOR</div></div>
      </Pieza>
      <Pieza x={850} y={900} t={t} at={T.anthropic - 0.4} out={T.empresa}>
        <div style={{ padding: "18px 20px", borderRadius: 18, background: "#F2EEE6" }}><Img src={staticFile(ep.logos.anthropic)} style={{ width: 200, display: "block" }} /></div>
      </Pieza>
      {viaja > 0 && viaja < 1 && <div style={{ position: "absolute", left: 360 + 340 * viaja, top: 900, transform: "translate(-50%, -50%)" }}><IcoDoc s={60} color={C.acento} /></div>}
      {/* planes personales */}
      <Etiqueta texto="PLANES PERSONALES" x={540} y={1070} t={t} at={T.planes - 0.05} out={T.empresa} size={32} variante="gris" fuente="titulo" />
      {[{ n: "Free", at: T.free }, { n: "Pro", at: T.pro }, { n: "Max", at: T.max }, { n: "Ultra", at: T.ultra }].map((p, i) => (
        <Pieza key={p.n} x={210 + i * 220} y={1170} t={t} at={p.at - 0.1} out={T.empresa}>
          <div style={{ width: 190, padding: "14px 0", borderRadius: 999, border: `3px solid ${C.acento}`, background: C.panel, textAlign: "center", fontFamily: UI, fontWeight: 700, fontSize: 32, color: C.texto }}>{p.n}</div>
        </Pieza>
      ))}
      <Pieza x={540} y={1330} t={t} at={T.activado - 0.2} out={T.empresa}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 26px", borderRadius: 20, background: C.panel, border: `3px solid ${C.borde}` }}>
          <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: C.texto, whiteSpace: "nowrap" }}>Ayudar a mejorar los modelos</div>
          <Interruptor on={on} s={56} />
        </div>
      </Pieza>
      <Pieza x={330} y={1500} t={t} at={T.entrenar - 0.1} out={T.empresa}>
        <div style={{ padding: "14px 24px", borderRadius: 18, background: on > 0.5 ? C.acento : C.panel2, opacity: on > 0.5 ? 1 : 0.45, fontFamily: TITULO, fontWeight: 800, fontSize: 30, color: on > 0.5 ? OSC : C.gris, whiteSpace: "nowrap" }}>ENTRENAR · 5 AÑOS</div>
      </Pieza>
      <Pieza x={790} y={1500} t={t} at={T.treinta - 0.1} out={T.empresa}>
        <div style={{ padding: "14px 24px", borderRadius: 18, background: on < 0.5 ? C.acento : C.panel2, fontFamily: TITULO, fontWeight: 800, fontSize: 30, color: on < 0.5 ? OSC : C.gris, whiteSpace: "nowrap" }}>DESACTIVADO · 30 DÍAS</div>
      </Pieza>
      {/* empresa o API */}
      <Etiqueta texto="EMPRESA O API" x={540} y={1900} t={t} at={T.empresa - 0.05} out={T.consejo} size={40} variante="texto" fuente="titulo" />
      <Pieza x={540} y={2060} t={t} at={T.defecto - 0.1} out={T.consejo}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 28px", borderRadius: 22, background: C.panel, border: `3px solid ${C.acento}` }}>
          <Check s={56} p={sp(t, T.defecto + 0.3, { damping: 12 })} /><Texto s={36}>POR DEFECTO, NO SE ENTRENA</Texto>
        </div>
      </Pieza>
      <Sello texto="EXCEPCIÓN" x={540} y={2270} t={t} at={T.excepcion} size={50} rot={-4} out={T.consejo} />
      <Pieza x={540} y={2440} t={t} at={T.feedback - 0.2} out={T.consejo}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ padding: "14px 24px", borderRadius: 16, background: VS.fondo, border: `3px solid ${C.borde}`, fontFamily: MONO, fontSize: 36, color: C.acento }}>/feedback</div>
          <svg width={70} height={36} viewBox="0 0 70 36"><path d="M4 18 H58 M46 6 L62 18 L46 30" fill="none" stroke={C.texto} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={{ padding: "14px 24px", borderRadius: 16, background: C.acento, fontFamily: TITULO, fontWeight: 800, fontSize: 32, color: OSC, opacity: ramp(t, T.cinco2 - 0.1, T.cinco2 + 0.2), whiteSpace: "nowrap" }}>5 AÑOS</div>
        </div>
      </Pieza>
      {/* mi consejo: solo lo necesario */}
      <Etiqueta texto="MI CONSEJO" x={540} y={3020} t={t} at={T.consejo - 0.05} size={38} variante="acento" fuente="titulo" />
      <Rotulo texto="SOLO LO NECESARIO" x={540} y={3140} t={t} at={T.necesario - 0.2} size={56} />
      <Pieza x={540} y={3420} t={t} at={T.banyo - 0.2}>
        <div style={{ width: 640, padding: "24px 30px", boxSizing: "border-box", borderRadius: 24, background: CREMA, display: "flex", flexDirection: "column", gap: 14, boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
          <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 30, color: TINTA }}>PRESUPUESTO · BAÑO</div>
          {[{ txt: "Medidas", ok: true }, { txt: "Azulejo elegido", ok: true }, { txt: "DNI", ok: false }].map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", borderRadius: 12, background: f.ok ? "#EDE4D0" : `rgba(229,72,77,${0.15 * ramp(t, T.dni - 0.1, T.dni + 0.2)})` }}>
              <span style={{ fontFamily: UI, fontWeight: 600, fontSize: 28, color: TINTA, textDecoration: !f.ok && t > T.dni ? "line-through" : "none" }}>{f.txt}</span>
              {f.ok ? <Check s={40} p={sp(t, T.banyo + i * 0.2, { damping: 12 })} /> : t > T.dni - 0.1 && <Insignia s={44} tipo="cruz" color={ROJO} />}
            </div>
          ))}
        </div>
      </Pieza>
    </Escena>
  );
};
export const eventosDos16w = (L: Lin): Evento[] => {
  const T = tD(L);
  return [
    lib(VA + "Golpe 16.wav", T.dos, 0.3, "dos"),
    lib(UIx + "Hover 06.wav", T.salen - 0.1, 0.24, "los datos viajan"),
    lib(CL + "Tick 03.wav", T.free - 0.1, 0.2, "Free"),
    lib(CL + "Tick 07.wav", T.pro - 0.1, 0.2, "Pro"),
    lib(CL + "Tick 02.wav", T.max - 0.1, 0.2, "Max"),
    lib(CL + "Tick 08.wav", T.ultra - 0.1, 0.2, "Ultra"),
    lib(UIx + "Switch 02.wav", T.activado, 0.28, "interruptor activado"),
    lib(UIx + "Switch 09.wav", T.desactivas, 0.28, "interruptor desactivado"),
    lib(W1 + "Woosh rapido 39.wav", T.empresa - 0.3, 0.26, "a empresa"),
    lib(DE + "Notificacion digital 05.wav", T.defecto + 0.3, 0.24, "no se entrena"),
    lib(VA + "Golpe 08.wav", T.excepcion, 0.3, "excepción"),
    lib(ZO + "Woosh largo 01.wav", T.consejo - 0.3, 0.26, "al consejo"),
    lib(DE + "Destello 06.wav", T.necesario - 0.2, 0.24, "solo lo necesario"),
    lib(VA + "Error y pregunta 09.wav", T.dni, 0.26, "DNI fuera"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// TRES · allowed-tools y sus excepciones
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const D3 = "tres";
const tT = (L: Lin) => ({
  tres: L.ini(D3), mira: L.en(D3, "Mira"), allowed: L.en(D3, "allowed-tools."), esas: L.en(D3, "Esas"), permiso: L.en(D3, "permiso,"), hasta: L.en(D3, "hasta"), mensaje: L.en(D3, "mensaje."),
  excepciones: L.en(D3, "Excepciones:"), reglas: L.en(D3, "reglas"), empresa: L.en(D3, "empresa"), las: L.en(D3, "Las que"), siempre: L.en(D3, "siempre."), para: L.en(D3, "Para"), pongas: L.en(D3, "pongas."), fin: L.fin(D3),
});
export const Tres16w: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tT(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.excepciones - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 }, { t: T.para - 0.3, x: 540, y: 1080, z: 1.0, d: 0.8 }];
  const quita = ramp(t, T.pongas - 0.3, T.pongas + 0.2);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={120} y={700} t={t} at={T.tres - 0.1}><Numero n={3} s={84} /></Pieza>
      <Pieza x={540} y={1000} t={t} at={T.mira - 0.1}>
        <Ventana w={940} h={340} titulo="SKILL.md" logo={ep.logos.vscode}>
          <div style={{ padding: "22px 0" }}>
            <Linea n={1} c={<R />} />
            <Linea n={2} c={<><K>description</K>: <V>Presupuestos de reformas…</V></>} size={28} />
            <Linea n={3} c={<span style={{ textDecoration: quita > 0.5 ? "line-through" : "none", textDecorationColor: ROJO }}><K>allowed-tools</K>: <V>Bash</V></span>} error={t > T.allowed - 0.1 ? 1 - 0.5 * quita : 0} op={1 - 0.6 * quita} />
            <Linea n={4} c={<R />} />
          </div>
        </Ventana>
      </Pieza>
      <Etiqueta texto="SIN PEDIRTE PERMISO" x={540} y={1260} t={t} at={T.permiso - 0.2} out={T.excepciones - 0.1} size={36} variante="acento" fuente="titulo" />
      <Pieza x={540} y={1400} t={t} at={T.hasta - 0.1} out={T.excepciones - 0.1}>
        <Chip texto="En principio, hasta tu siguiente mensaje" size={30} activo={1} />
      </Pieza>
      <Sello texto="EXCEPCIONES" x={540} y={1890} t={t} at={T.excepciones} size={52} rot={-4} out={T.para - 0.4} />
      {[
        { at: T.reglas, txt: "Tus reglas de bloquear o preguntar mandan" },
        { at: T.empresa, txt: "Tu empresa puede anularlo" },
        { at: T.las, txt: "Las demás: tus permisos de siempre" },
      ].map((c, i) => (
        <Pieza key={i} x={540} y={2060 + i * 150} t={t} at={c.at - 0.1} out={T.para - 0.4}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, width: 900, padding: "20px 26px", boxSizing: "border-box", borderRadius: 22, background: C.panel, border: `3px solid ${t > c.at && t < c.at + 1.5 ? C.acento : C.borde}` }}>
            <Numero n={i + 1} s={54} /><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: C.texto }}>{c.txt}</div>
          </div>
        </Pieza>
      ))}
      <Etiqueta texto="PARA UN PRESUPUESTO, FUERA" x={540} y={1300} t={t} at={T.para + 0.4} size={36} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosTres16w = (L: Lin): Evento[] => {
  const T = tT(L);
  return [
    lib(VA + "Golpe 14.wav", T.tres, 0.3, "tres"),
    lib(UIx + "Ventana 11.wav", T.mira, 0.24, "cabecera"),
    lib(GL + "Glitch 02.wav", T.allowed, 0.24, "allowed-tools"),
    lib(CL + "Pop up SFX.wav", T.hasta - 0.1, 0.22, "hasta tu siguiente mensaje"),
    lib(W1 + "Woosh rapido 08.wav", T.excepciones - 0.3, 0.26, "a las excepciones"),
    lib(VA + "Golpe 03.wav", T.excepciones, 0.3, "excepciones"),
    lib(CL + "Tick 04.wav", T.reglas, 0.22, "1"),
    lib(CL + "Tick 09.wav", T.empresa, 0.22, "2"),
    lib(CL + "Tick 06.wav", T.las, 0.22, "3"),
    lib(UIx + "Scroll 01.wav", T.para - 0.3, 0.24, "vuelve a la cabecera"),
    lib(CL + "Subrayado rotulador.wav", T.pongas - 0.3, 0.24, "tacha allowed-tools", 0.5),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CUATRO · órdenes con «!» que se ejecutan al cargarla
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const D4 = "cuatro";
const tC4 = (L: Lin) => ({
  cuatro: L.ini(D4), ordenes: L.en(D4, "órdenes"), exclamacion: L.en(D4, "exclamación"), ejecutan: L.en(D4, "ejecutan"), cargarla: L.en(D4, "cargarla,"), antes: L.en(D4, "antes"),
  lea: L.en(D4, "lea"), pasan: L.en(D4, "Pasan"), controles: L.en(D4, "controles"), busca: L.en(D4, "búscalas"), y: L.en(D4, "Y si"), tuya: L.en(D4, "tuya,"), abre: L.en(D4, "abre"),
  archivos: L.en(D4, "archivos."), fin: L.fin(D4),
});
export const Cuatro16w: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tC4(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.pasan - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 }];
  const pasos = [{ at: T.cargarla, txt: "SE CARGA" }, { at: T.cargarla + 0.35, txt: "! SE EJECUTA" }, { at: T.lea, txt: "CLAUDE LEE" }];
  const abre = ramp(t, T.abre - 0.1, T.archivos + 0.3, EASE);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={120} y={700} t={t} at={T.cuatro - 0.1} out={T.pasan}><Numero n={4} s={84} /></Pieza>
      <Pieza x={540} y={960} t={t} at={T.ordenes - 0.1} out={T.pasan}>
        <div style={{ padding: "22px 30px", borderRadius: 22, background: VS.fondo, border: `3px solid ${t > T.exclamacion ? ROJO : C.borde}`, fontFamily: MONO, fontSize: 44, color: VS.texto, whiteSpace: "nowrap", boxShadow: `0 0 ${50 * golpe(t, T.exclamacion, T.exclamacion + 0.8)}px rgba(229,72,77,0.6)` }}>
          <span style={{ color: ROJO, fontWeight: 800, fontSize: 56 * (1 + 0.25 * golpe(t, T.exclamacion, T.exclamacion + 0.5)) }}>!</span>`comando`
        </div>
      </Pieza>
      {pasos.map((p, i) => (
        <Pieza key={i} x={540} y={1170 + i * 140} t={t} at={p.at - 0.1} out={T.pasan}>
          <div style={{ width: 600, padding: "18px 0", borderRadius: 999, textAlign: "center", background: i === 1 ? ROJO : C.panel, border: `3px solid ${i === 1 ? ROJO : C.acento}`, fontFamily: TITULO, fontWeight: 800, fontSize: 36, color: i === 1 ? "#FFFFFF" : C.texto }}>{i + 1} · {p.txt}</div>
        </Pieza>
      ))}
      <Etiqueta texto="ANTES DE QUE CLAUDE LO LEA" x={540} y={1590} t={t} at={T.antes} out={T.pasan} size={32} variante="borde" fuente="titulo" />
      {/* pasan controles, pero búscalas */}
      <Pieza x={540} y={1900} t={t} at={T.pasan - 0.1}>
        <Chip icono={<Check s={44} p={1} />} texto="Pasan por controles de permisos" size={32} activo={1} />
      </Pieza>
      <Pieza x={540} y={2120} t={t} at={T.busca - 0.2}>
        <div style={{ position: "relative", width: 700, padding: "22px 26px", boxSizing: "border-box", borderRadius: 22, background: CREMA, display: "flex", flexDirection: "column", gap: 12 }}>
          <Renglon w={0.8} /><div style={{ fontFamily: MONO, fontSize: 28, color: ROJO, fontWeight: 700, background: `rgba(229,72,77,${0.15 * ramp(t, T.busca + 0.3, T.busca + 0.6)})`, borderRadius: 8, padding: "2px 8px" }}>!`curl …`</div><Renglon w={0.6} />
          {t > T.busca - 0.1 && t < T.y && <div style={{ position: "absolute", left: 80 + 420 * Math.abs(Math.sin((t - T.busca) * 2.4)), top: 20, transform: "translate(-50%, -20%)" }}><IcoLupa s={110} color={C.acento} /></div>}
        </div>
      </Pieza>
      <Etiqueta texto="BÚSCALAS IGUAL" x={540} y={2300} t={t} at={T.busca} size={36} variante="acento" fuente="titulo" />
      {/* si no es tuya, abre todos sus archivos */}
      <Pieza x={540} y={2470} t={t} at={T.y - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <IcoCarpeta s={90} abierta={abre > 0.3} />
          {["SKILL.md", "plantilla.md", "script.py"].map((f, i) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", borderRadius: 14, background: C.panel, border: `3px solid ${abre > (i + 1) / 4 ? C.acento : C.borde}`, opacity: clamp01(abre * 3 - i * 0.6), transform: `translateX(${(1 - clamp01(abre * 3 - i * 0.6)) * -30}px)` }}>
              <IcoDoc s={30} color={C.acento} /><span style={{ fontFamily: MONO, fontSize: 22, color: C.texto }}>{f}</span>
            </div>
          ))}
        </div>
      </Pieza>
      <Etiqueta texto="SI NO ES TUYA: ÁBRELOS TODOS" x={540} y={2620} t={t} at={T.tuya} size={32} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosCuatro16w = (L: Lin): Evento[] => {
  const T = tC4(L);
  return [
    lib(VA + "Golpe 18.wav", T.cuatro, 0.3, "cuatro"),
    lib(GL + "Glitch 01.wav", T.exclamacion, 0.28, "exclamación"),
    lib(CL + "Tick 03.wav", T.cargarla, 0.22, "se carga"),
    lib(VA + "Error y pregunta 07.wav", T.cargarla + 0.35, 0.24, "se ejecuta"),
    lib(CL + "Tick 07.wav", T.lea, 0.22, "Claude lee"),
    lib(W1 + "Woosh rapido 23.wav", T.pasan - 0.3, 0.26, "a los controles"),
    lib(DE + "Notificacion digital 06.wav", T.pasan, 0.24, "controles"),
    lib(UIx + "Hover 04.wav", T.busca, 0.24, "lupa"),
    lib(UIx + "Scroll 02.wav", T.abre, 0.24, "abre los archivos"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CINCO · léela entera, revisa cada presupuesto; la firma es tuya
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const D5 = "cinco";
const tC5 = (L: Lin) => ({
  cinco: L.ini(D5), aunque: L.en(D5, "Aunque"), leela: L.en(D5, "léela"), entera: L.en(D5, "entera."), revisa: L.en(D5, "revisa"), enviarlo: L.en(D5, "enviarlo."), que: L.en(D5, "Que la"),
  ordene: L.en(D5, "ordene"), acierte: L.en(D5, "acierte."), firma: L.en(D5, "firma"), fin: L.fin(D5),
});
export const Cinco16w: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tC5(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }, { t: T.que - 0.3, x: 540, y: 2250, z: 1.0, d: 0.8 }];
  const firma = ramp(t, T.firma - 0.1, T.firma + 0.9, EASE);
  return (
    <Escena t={t} tomas={tomas}>
      <Pieza x={120} y={700} t={t} at={T.cinco - 0.1} out={T.que}><Numero n={5} s={84} /></Pieza>
      <Pieza x={300} y={1100} t={t} at={T.aunque - 0.1} out={T.que}>
        <Hoja w={440} brillo={golpe(t, T.entera, T.entera + 0.8)}>
          {[0.9, 0.7, 0.85, 0.6, 0.75].map((w, k) => <Renglon key={k} w={w} color={ramp(t, T.leela + k * 0.12, T.leela + 0.1 + k * 0.12) > 0.5 ? C.acento : "#CFC6B6"} />)}
        </Hoja>
      </Pieza>
      {t > T.leela - 0.1 && t < T.revisa && <div style={{ position: "absolute", left: 200 + 180 * Math.sin((t - T.leela) * 3), top: 1050 + 80 * ramp(t, T.leela, T.entera + 0.4), transform: "translate(-50%, -50%)" }}><IcoLupa s={110} color={C.acento} /></div>}
      <Etiqueta texto="LÉELA ENTERA" x={300} y={1400} t={t} at={T.leela} out={T.que} size={32} variante="acento" fuente="titulo" />
      <Pieza x={790} y={1100} t={t} at={T.revisa - 0.1} out={T.que}>
        <div style={{ width: 400, padding: "24px 24px", boxSizing: "border-box", borderRadius: 24, background: CREMA, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontFamily: TITULO, fontWeight: 800, fontSize: 26, color: TINTA }}>PRESUPUESTO</div>
          <Renglon w={0.9} /><Renglon w={0.6} /><Renglon w={0.8} />
          <div style={{ alignSelf: "flex-end", padding: "10px 22px", borderRadius: 12, background: t > T.enviarlo ? VERDE : C.acento, fontFamily: UI, fontWeight: 700, fontSize: 24, color: OSC }}>{t > T.enviarlo ? "Revisado ✓" : "Enviar"}</div>
        </div>
      </Pieza>
      <Etiqueta texto="ANTES DE ENVIARLO" x={790} y={1400} t={t} at={T.revisa} out={T.que} size={30} variante="borde" fuente="titulo" />
      {/* ordenar no es acertar */}
      <Pieza x={300} y={1990} t={t} at={T.ordene - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 26px", borderRadius: 22, background: C.panel, border: `3px solid ${C.acento}` }}><Check s={50} p={sp(t, T.ordene + 0.1, { damping: 12 })} /><Texto s={36}>ORDENA</Texto></div>
      </Pieza>
      <Pieza x={780} y={1990} t={t} at={T.acierte - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 26px", borderRadius: 22, background: C.panel, border: `3px solid ${C.borde}` }}><Insignia s={50} tipo="pregunta" /><Texto s={36}>¿ACIERTA?</Texto></div>
      </Pieza>
      <Pieza x={540} y={2280} t={t} at={T.firma - 0.2}>
        <div style={{ position: "relative", width: 620, padding: "26px 30px", boxSizing: "border-box", borderRadius: 24, background: CREMA }}>
          <div style={{ fontFamily: UI, fontSize: 24, color: "#7A6F62" }}>Firma</div>
          <svg width={420} height={90} viewBox="0 0 300 70"><path d="M 10 50 C 40 10, 60 60, 90 35 S 140 10, 160 45 S 220 55, 290 30" fill="none" stroke={TINTA} strokeWidth={5} strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - firma)} /></svg>
          <div style={{ height: 3, background: "#B5AEA2" }} />
        </div>
      </Pieza>
      <Etiqueta texto="LA FIRMA ES TUYA" x={540} y={2500} t={t} at={T.firma} size={40} variante="acento" fuente="titulo" />
    </Escena>
  );
};
export const eventosCinco16w = (L: Lin): Evento[] => {
  const T = tC5(L);
  return [
    lib(VA + "Golpe 19.wav", T.cinco, 0.3, "cinco"),
    lib(UIx + "Hover 05.wav", T.leela, 0.24, "lupa"),
    lib(CL + "Click 02.wav", T.enviarlo, 0.26, "revisado"),
    lib(W1 + "Woosh rapido 16.wav", T.que - 0.3, 0.26, "a ordenar/acertar"),
    lib(CL + "Tick 02.wav", T.ordene, 0.22, "ordena"),
    lib(VA + "Error y pregunta 05.wav", T.acierte, 0.24, "¿acierta?"),
    lib(CL + "Efecto type de letras.wav", T.firma, 0.16, "firma", 0.8),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// RESUMEN
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RS = "resumen";
const tR = (L: Lin) => ({ en: L.ini(RS), crearla: L.en(RS, "crearla"), facil: L.en(RS, "fácil;"), saber: L.en(RS, "saber"), datos: L.en(RS, "datos"), protege: L.en(RS, "protege."), reduce: L.en(RS, "Reduce"), borra: L.en(RS, "borra."), fin: L.fin(RS) });
export const Resumen16w: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tR(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const baja = ramp(t, T.reduce, T.borra + 0.3, EASE_OUT);
  return (
    <Escena t={t} tomas={tomas}>
      <Etiqueta texto="EN RESUMEN" x={540} y={700} t={t} at={T.en} size={44} variante="acento" fuente="titulo" />
      <Pieza x={540} y={860} t={t} at={T.crearla - 0.1}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 28px", borderRadius: 22, background: C.panel, border: `3px solid ${C.borde}` }}><Texto s={38} color={C.gris}>CREARLA</Texto><Texto s={38}>= FÁCIL</Texto></div>
      </Pieza>
      <Pieza x={540} y={1030} t={t} at={T.saber - 0.1}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "20px 30px", borderRadius: 22, background: C.panel, border: `3px solid ${C.acento}` }}>
          <Texto s={34}>SABER QUÉ HACE</Texto><Texto s={34}>Y QUÉ DATOS LE DAS</Texto>
          <Texto s={44} color={C.acento}>{t > T.protege - 0.1 ? "TE PROTEGE" : " "}</Texto>
        </div>
      </Pieza>
      <Pieza x={540} y={1400} t={t} at={T.reduce - 0.1}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ width: 640, height: 34, borderRadius: 17, background: C.panel2, border: `3px solid ${C.borde}`, overflow: "hidden" }}>
            <div style={{ width: `${(0.9 - 0.65 * baja) * 100}%`, height: "100%", background: ROJO }} />
          </div>
          <Texto s={38}>REDUCE RIESGOS, NO LOS BORRA</Texto>
        </div>
      </Pieza>
    </Escena>
  );
};
export const eventosResumen16w = (L: Lin): Evento[] => {
  const T = tR(L);
  return [
    lib(DE + "Destello 03.wav", T.en, 0.24, "en resumen"),
    lib(CL + "Tick 03.wav", T.crearla, 0.22, "crearla"),
    lib(CL + "Pop up SFX.wav", T.saber, 0.22, "saber"),
    lib(VA + "Golpe 20.wav", T.protege, 0.3, "te protege"),
    lib(UIx + "Scroll 05.wav", T.reduce, 0.22, "la barra baja"),
  ];
};
