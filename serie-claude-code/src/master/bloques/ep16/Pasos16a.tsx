/**
 * EP.16 · parte 1 · bloques ep16a_instrucciones (paso 3: el orden fijo, pendiente, importes; la plantilla que hay que
 * nombrar) y ep16a_prueba (paso 4: Claude puede usarla sola, no está garantizado, /nombre; disable-model-invocation;
 * /reload-skills).
 */
import React from "react";
import { Aviso, Candado, Carpeta, DocSkill, Dedo, Gafas, INK, Interruptores, Pegatina, Presupuesto, ROJO, VERDE } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, r, respira, tildes } from "../../componentes/Mov";
import { C, MONO } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, Hoja, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { CORAL, CabeceraPaso, Tit, Union, VentanaCC } from "./comun16";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);
const teclea = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * r(t, a, b, (x) => x)));

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 3 · LAS INSTRUCCIONES (y la plantilla)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P3 = "paso3";
const PL = "plantilla";
const tI = (L: Linea) => ({
  paso: L.ini(P3), instr: L.en(P3, "instrucciones."), debajo: L.en(P3, "Debajo"), fijo: L.en(P3, "fijo:"), cliente: L.en(P3, "cliente,"),
  partidas: L.en(P3, "partidas,"), plazos: L.en(P3, "plazos,"), noincl: L.en(P3, "qué no"), condic: L.en(P3, "condiciones."),
  falta: L.en(P3, "falta"), pendiente: L.en(P3, "pendiente."), importes: L.en(P3, "importes,"), invente: L.en(P3, "invente."),
  tienes: L.ini(PL), plantilla: L.en(PL, "plantilla?"), metela: L.en(PL, "Métela"), nombrala: L.en(PL, "nómbrala"), skillmd: L.en(PL, "SKILL.md,"),
  explicando: L.en(PL, "explicando"), sirve: L.en(PL, "sirve."), sino: L.en(PL, "Si no"), claude: L.en(PL, "Claude"), enterarse: L.en(PL, "enterarse"), esta: L.en(PL, "está."),
});

export const Instrucciones16a: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tI(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.debajo - 0.3, x: 540, y: 1180, z: 0.92, d: 0.5 },
    { t: T.importes - 0.2, x: 760, y: 1170, z: 1.35, d: 0.5 },
    { t: T.tienes - 0.3, x: 540, y: 2350, z: 1.0, d: 0.6 },
    { t: T.sino - 0.2, x: 540, y: 2420, z: 1.0, d: 0.5 },
  ];
  const marcas = [T.cliente, T.partidas, T.plazos, T.noincl, T.condic];
  const nLin = marcas.filter((m) => t > m - 0.1).length;
  const cuerpo = [
    { txt: "# Instrucciones", color: "#B5533A" },
    { txt: "1. Cliente" }, { txt: "2. Partidas" }, { txt: "3. Plazos" }, { txt: "4. Qué no incluye" }, { txt: "5. Condiciones" },
    { txt: "· Falta un dato → PENDIENTE" }, { txt: "· Importes: nunca los inventes" },
  ].map((l, i) => ({
    ...l,
    p: i === 0 ? r(t, T.debajo - 0.1, T.debajo + 0.3) : i <= 5 ? (i <= nLin ? r(t, marcas[i - 1] - 0.1, marcas[i - 1] + 0.3) : 0) : i === 6 ? r(t, T.falta, T.pendiente + 0.2) : r(t, T.importes, T.invente),
    color: i === 7 ? "#B5533A" : l.color,
  }));
  const pres = Math.min(1, (nLin + 1) / 6);
  // plantilla
  const entra = r(t, T.metela - 0.05, T.metela + 0.6, IO);
  const enlace = r(t, T.skillmd - 0.1, T.skillmd + 0.6, IO);
  const rompe = r(t, T.sino, T.sino + 0.35, IN);
  return (
    <Escena t={t} tomas={tomas}>
      <CabeceraPaso t={t} n={3} at={T.paso} palabras={[{ w: "LAS", at: T.instr - 0.2 }, { w: "INSTRUCCIONES", at: T.instr, acento: true }]} out={T.debajo} y={760} size={60} />
      <E x={265} y={1170} t={t} at={T.debajo - 0.2} out={T.tienes} entra="der" sale="arriba" dist={300}>
        <Hoja w={500} titulo="SKILL.md" lineas={cuerpo} size={23} resalta={[[6, r(t, T.pendiente - 0.1, T.pendiente + 0.2) * (1 - r(t, T.importes - 0.2, T.importes))], [7, r(t, T.invente - 0.1, T.invente + 0.2)]]} />
      </E>
      <E x={800} y={1170} t={t} at={T.fijo - 0.15} out={T.tienes} entra="izq" sale="arriba" dist={300}>
        <div style={{ transform: `scale(${respira(t, 0.5, 0.015)})` }}>
          <Presupuesto w={460} t={t} p={pres} cara pendiente={r(t, T.pendiente - 0.05, T.pendiente + 0.35, BACK)} />
        </div>
      </E>
      {marcas.map((m, i) => (
        <React.Fragment key={i}>{t > m && t < T.falta && <Union a={{ x: 470, y: 1010 + i * 52 }} b={{ x: 600, y: 900 + i * 95 }} p={r(t, m, m + 0.35)} curva={0.1} ancho={5} />}</React.Fragment>
      ))}
      <E x={540} y={690} t={t} at={T.fijo - 0.05} out={T.importes - 0.2} entra="zoom" sale="arriba" dist={0} dur={0.3}>
        <Sello14 texto="ORDEN FIJO" size={42} rot={-3} relleno />
      </E>
      {/* importes: nunca inventados */}
      <E x={900} y={1180} t={t} at={T.invente - 0.1} out={T.tienes} entra="zoom" sale="arriba" dist={0} dur={0.35}>
        <div style={{ transform: `rotate(-14deg)` }}>
          <div style={{ padding: "8px 20px", borderRadius: 12, border: `6px solid ${ROJO}`, background: "rgba(229,72,77,0.15)", fontFamily: FT, fontWeight: 800, fontSize: 34, color: ROJO, whiteSpace: "nowrap" }}>{tildes("— € · LOS PONES TÚ")}</div>
        </div>
      </E>

      {/* la plantilla: entra en la carpeta y se nombra en SKILL.md */}
      <Titular palabras={[{ w: "¿TIENES", at: T.tienes }, { w: "PLANTILLA?", at: T.plantilla, acento: true }]} x={540} y={1890} t={t} size={70} />
      <E x={300} y={2350} t={t} at={T.tienes - 0.1} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><Carpeta s={360} abre={0.45 * golpe(t, T.metela - 0.1, T.metela + 0.8)} etiqueta="SKILL" /><div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.gris }}>presupuesto-reforma/</div></div>
      </E>
      {t > T.plantilla - 0.2 && (
        <div style={{ position: "absolute", left: 820 - 520 * entra, top: 2140 + 160 * entra - Math.sin(entra * Math.PI) * 180, width: 0, height: 0, opacity: r(t, T.plantilla - 0.2, T.plantilla + 0.1) * (entra > 0.95 ? 0 : 1) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${20 * entra}deg) scale(${1 - 0.4 * entra})` }}>
            <DocSkill s={220} t={t} titulo="plantilla.md" cara />
          </div>
        </div>
      )}
      {entra >= 0.95 && (
        <div style={{ position: "absolute", left: 300, top: 2200, transform: "translate(-50%, -50%) scale(0.55) rotate(6deg)", opacity: 1 - 0.6 * rompe }}>
          <DocSkill s={220} t={t} titulo="plantilla.md" cara oculta={0} />
        </div>
      )}
      <E x={790} y={2380} t={t} at={T.nombrala - 0.15} entra="izq" dist={300}>
        <Hoja w={470} titulo="SKILL.md" size={22} lineas={[
          { txt: "# Formato", color: "#B5533A" },
          { txt: teclea("Usa plantilla.md: es el", t, T.skillmd, T.explicando + 0.3) },
          { txt: teclea("formato de mis presupuestos.", t, T.explicando, T.sirve + 0.3) },
        ]} resalta={[[1, r(t, T.explicando, T.explicando + 0.3) * (1 - rompe)], [2, r(t, T.sirve - 0.1, T.sirve + 0.2) * (1 - rompe)]]} rojo={rompe > 0.5 ? [1, 2] : []} />
      </E>
      {t > T.skillmd - 0.1 && (
        <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - rompe }}>
          <Union a={{ x: 560, y: 2420 }} b={{ x: 360, y: 2220 }} p={enlace} curva={-0.3} ancho={8} />
        </div>
      )}
      <E x={790} y={2620} t={t} at={T.explicando} out={T.sino} entra="arriba" sale="fade" dist={120}>
        <Tit s={34} color={C.acento}>Y PARA QUÉ SIRVE</Tit>
      </E>
      {/* si no la nombras: Claude no se entera */}
      <E x={540} y={2700} t={t} at={T.claude - 0.15} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <LogoImg ep={ep} id="claude" s={110} ficha />
          <div style={{ transform: `rotate(${Math.sin(t * 3) * 8}deg)` }}><Gafas s={150} t={t} mira={{ x: -0.8 * Math.sin(t * 2), y: 0 }} susto={0.5} /></div>
          <Tit s={56} color={C.acento}>¿?</Tit>
        </div>
      </E>
      <Titular palabras={[{ w: "PUEDE", at: T.claude + 0.4 }, { w: "NO", at: T.enterarse - 0.2 }, { w: "ENTERARSE", at: T.enterarse, acento: true }]} x={540} y={2860} t={t} size={56} />
      <E x={250} y={2100} t={t} at={T.sino + 0.1} entra="zoom" dist={0} dur={0.3}>
        <Pegatina s={100} tipo="cruz" p={r(t, T.sino + 0.1, T.sino + 0.4)} />
      </E>
    </Escena>
  );
};

export const eventosInstrucciones16a = (L: Linea): Evento[] => {
  const T = tI(L);
  return [
    lib(VA + "Golpe 08.wav", T.paso + 0.05, 0.32, "sello PASO 3"),
    lib(UIx + "Ventana 04.wav", T.debajo - 0.1, 0.26, "hoja y presupuesto"),
    lib(VA + "Golpe 02.wav", T.fijo, 0.28, "sello ORDEN FIJO"),
    lib(CL + "Tick 01.wav", T.cliente, 0.28, "cliente"),
    lib(CL + "Tick 04.wav", T.partidas, 0.28, "partidas"),
    lib(CL + "Tick 06.wav", T.plazos, 0.28, "plazos"),
    lib(CL + "Tick 09.wav", T.noincl, 0.28, "qué no incluye"),
    lib(CL + "Tick 10.wav", T.condic, 0.28, "condiciones"),
    lib(CL + "Pop up SFX.wav", T.pendiente, 0.3, "PENDIENTE"),
    lib(ZO + "Woosh largo 08.wav", T.importes - 0.1, 0.26, "zoom a los importes"),
    lib(VA + "Golpe 19.wav", T.invente, 0.34, "los importes los pones tú"),
    lib(W1 + "Woosh rapido 19.wav", T.tienes - 0.2, 0.28, "baja a la plantilla"),
    lib(UIx + "Scroll 01.wav", T.metela + 0.3, 0.28, "la plantilla entra en la carpeta"),
    lib(CL + "Escribir teclado.wav", T.skillmd, 0.2, "se nombra en SKILL.md", 1.6),
    lib(GL + "Glitch 02.wav", T.sino + 0.1, 0.3, "se rompe el enlace"),
    lib(VA + "Error y pregunta 11.wav", T.enterarse, 0.28, "no se entera"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 4 · PRUÉBALA (+ disable-model-invocation y /reload-skills)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P4 = "paso4";
const DI = "disable";
const RE = "reload";
const tP = (L: Linea) => ({
  paso: L.ini(P4), pruebala: L.en(P4, "Pruébala."), pega: L.en(P4, "Pega"), encajan: L.en(P4, "encajan"), descr: L.en(P4, "descripción,"),
  claude: L.en(P4, "Claude"), nombres: L.en(P4, "nombres."), puede: L.en(P4, "Puede:"), garantizado: L.en(P4, "garantizado."), forzarlo: L.en(P4, "forzarlo,"),
  escribe: L.en(P4, "escribe"), barra: L.en(P4, "barra"), carpeta: L.en(P4, "carpeta."), finP: L.fin(P4),
  otra: L.ini(DI), excepcion: L.en(DI, "excepción:"), cabecera: L.en(DI, "cabecera"), lleva: L.en(DI, "lleva"), disable: L.en(DI, "disable-model-invocation"), true_: L.en(DI, "true,"),
  claude2: L.en(DI, "Claude"), usara: L.en(DI, "usará"), llames: L.en(DI, "llames"), tu: L.en(DI, "tú."), util: L.en(DI, "útil"), delicadas: L.en(DI, "delicadas,"), enviar: L.en(DI, "enviar"),
  aparece: L.ini(RE), escribe2: L.en(RE, "Escribe"), reload: L.en(RE, "/reload-skills."), finR: L.fin(RE),
});

const NOTAS_PEGADAS = "baño 6 m², fuera bañera, plato ducha,\nazulejo hasta techo, mampara";

export const Prueba16a: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tP(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.puede - 0.2, x: 540, y: 1100, z: 1.08, d: 0.4 },
    { t: T.forzarlo - 0.2, x: 540, y: 1180, z: 1.0, d: 0.4 },
    { t: T.otra - 0.3, x: 540, y: 2350, z: 1.0, d: 0.6 },
    { t: T.aparece - 0.25, x: 540, y: 3450, z: 1.0, d: 0.5 },
  ];
  const pegado = t > T.pega + 0.15;
  const usa = r(t, T.claude - 0.1, T.claude + 0.3, OUT);
  const sale = r(t, T.claude + 0.2, T.nombres + 0.4, (x) => x);
  const entrada = t < T.barra ? "" : "/" + teclea("presupuesto-reforma", t, T.barra + 0.1, T.carpeta + 0.3);
  const duda = golpe(t, T.puede - 0.05, T.garantizado + 0.9);
  const apaga = r(t, T.claude2, T.usara + 0.3, IO);
  const cierra = r(t, T.usara, T.usara + 0.4, BACK);
  const pulsa = golpe(t, T.llames, T.tu + 0.2);
  const gira = r(t, T.reload, T.finR + 0.6, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <CabeceraPaso t={t} n={4} at={T.paso} palabras={[{ w: "PRUÉBALA", at: T.pruebala, acento: true }]} out={T.pega - 0.05} y={760} size={96} />
      <E x={540} y={1180} t={t} at={T.pega - 0.25} out={T.otra} entra="arriba" sale="arriba" dist={400}>
        <VentanaCC w={940} h={690} logo={<LogoImg ep={ep} id="claude_code" s={40} />} entrada={entrada} caret={t > T.escribe && t < T.finP}>
          {/* las notas pegadas */}
          <div style={{ position: "absolute", right: 24, top: 22, maxWidth: 700, padding: "16px 22px", borderRadius: 20, background: "#262B36", fontFamily: MONO, fontWeight: 700, fontSize: 25, color: C.texto, lineHeight: 1.4, whiteSpace: "pre-wrap", opacity: pegado ? 1 : 0, transform: `translateY(${pegado ? 0 : 30}px) scale(${pegado ? 1 : 0.9})` }}>
            {NOTAS_PEGADAS}
          </div>
          {/* Claude usa la skill */}
          <div style={{ position: "absolute", left: 24, top: 170, display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", borderRadius: 999, background: `rgba(217,119,87,${0.2 * usa})`, border: `3px solid ${CORAL}`, opacity: usa, transform: `scale(${0.7 + 0.3 * r(t, T.claude - 0.1, T.claude + 0.35, BACK)})`, transformOrigin: "0 50%" }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: CORAL, boxShadow: `0 0 ${16 * (0.5 + 0.5 * Math.sin(t * 8))}px ${CORAL}` }} />
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.texto }}>Usando la skill presupuesto-reforma</div>
          </div>
          <div style={{ position: "absolute", left: 24, top: 250, transformOrigin: "0 0", transform: "scale(0.62)", opacity: r(t, T.claude + 0.1, T.claude + 0.4), clipPath: `inset(0 0 ${100 - 100 * sale}% 0)` }}>
            <Presupuesto w={560} t={t} p={sale} />
          </div>
          {/* autocompletado de /presupuesto-reforma */}
          {t > T.barra && (
            <div style={{ position: "absolute", left: 24, bottom: -10, padding: "10px 20px", borderRadius: 16, background: "#262B36", border: `3px solid ${CORAL}`, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.texto, opacity: r(t, T.barra, T.barra + 0.2) }}>
              /presupuesto-reforma · <span style={{ color: C.gris }}>Crea presupuestos de reforma…</span>
            </div>
          )}
        </VentanaCC>
      </E>
      <E x={540} y={1570} t={t} at={T.encajan} out={T.puede - 0.1} entra="arriba" sale="fade" dist={120}>
        <Tit s={36} color={C.acento}>SI ENCAJA CON LA DESCRIPCIÓN</Tit>
      </E>
      {/* «puede» no es «siempre» */}
      <E x={540} y={1100} t={t} at={T.puede - 0.05} out={T.forzarlo - 0.1} entra="zoom" sale="zoom" dist={0} dur={0.3}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, padding: "34px 50px", borderRadius: 34, background: "rgba(11,13,18,0.94)", border: `5px solid ${CORAL}`, transform: `rotate(${-3 + 3 * Math.sin(t * 4) * duda}deg)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <Aviso s={120} t={t} />
            <Tit s={120} color={C.acento}>PUEDE</Tit>
          </div>
          <div style={{ opacity: r(t, T.garantizado - 0.15, T.garantizado + 0.2) }}>
            <Tit s={46}>NO ESTÁ GARANTIZADO</Tit>
          </div>
        </div>
      </E>
      <E x={540} y={1570} t={t} at={T.forzarlo - 0.05} out={T.otra} entra="arriba" sale="arriba" dist={150}>
        <Tit s={40} color={C.acento}>PARA FORZARLO: /NOMBRE</Tit>
      </E>

      {/* disable-model-invocation */}
      <E x={540} y={1880} t={t} at={T.otra - 0.05} entra="zoom" dist={0} dur={0.35}>
        <Sello14 texto="OTRA EXCEPCIÓN" size={50} rot={3} relleno />
      </E>
      <E x={540} y={2120} t={t} at={T.cabecera - 0.15} entra="izq" dist={400}>
        <Hoja w={920} titulo="SKILL.md" size={28} lineas={[
          { txt: "---", color: "#B5533A" },
          { txt: "name: enviar-presupuesto" },
          { txt: teclea("disable-model-invocation: true", t, T.lleva, T.true_ + 0.3) },
          { txt: "---", color: "#B5533A" },
        ]} resalta={[[2, r(t, T.true_, T.true_ + 0.3)]]} />
      </E>
      <E x={215} y={2520} t={t} at={T.claude2 - 0.15} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ position: "relative" }}>
            <LogoImg ep={ep} id="claude" s={150} ficha />
            <div style={{ position: "absolute", right: -40, bottom: -20, transform: `scale(${cierra})` }}><Candado s={100} cierra={cierra} /></div>
          </div>
          <Tit s={26}>CLAUDE, SOLO: NO</Tit>
        </div>
      </E>
      <E x={450} y={2540} t={t} at={T.claude2} entra="zoom" dist={0} dur={0.3}>
        <div style={{ transform: `scale(1.4)` }}><Interruptores s={150} estados={[1 - apaga]} /></div>
      </E>
      <E x={800} y={2510} t={t} at={T.llames - 0.2} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ padding: "14px 24px", borderRadius: 18, background: "#1D212B", border: `4px solid ${CORAL}`, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.texto, transform: `scale(${1 - 0.06 * pulsa})` }}>/enviar-presupuesto</div>
          <Tit s={30} color={C.acento}>{"SOLO TÚ, CON /"}</Tit>
        </div>
      </E>
      {t > T.llames - 0.3 && t < T.util + 0.5 && (
        <div style={{ position: "absolute", left: 830, top: 2540 + 60 * (1 - r(t, T.llames - 0.3, T.llames, IO)) + 14 * pulsa, opacity: 1 - r(t, T.util, T.util + 0.4) }}>
          <Dedo s={110} />
        </div>
      )}
      <E x={540} y={2770} t={t} at={T.util - 0.1} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 30px", borderRadius: 26, background: "#161A22", border: "4px solid #2A3140" }}>
          <LogoImg ep={ep} id="gmail" s={70} />
          <Tit s={36}>{"PARA LO DELICADO:"}</Tit>
          <div style={{ padding: "10px 22px", borderRadius: 14, background: CORAL, border: `4px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 30, color: INK, opacity: r(t, T.enviar - 0.1, T.enviar + 0.2), transform: `scale(${0.7 + 0.3 * r(t, T.enviar - 0.1, T.enviar + 0.3, BACK)})` }}>ENVIAR</div>
        </div>
      </E>

      {/* /reload-skills */}
      <Titular palabras={[{ w: "¿NO", at: T.aparece }, { w: "APARECE?", at: T.aparece + 0.3, acento: true }]} x={540} y={3080} t={t} size={80} />
      <E x={540} y={3420} t={t} at={T.escribe2 - 0.2} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "22px 34px", borderRadius: 24, background: "#1D212B", border: `4px solid ${CORAL}` }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 46, color: C.texto }}>
            <span style={{ color: CORAL }}>› </span>{teclea("/reload-skills", t, T.escribe2 + 0.3, T.reload + 0.4)}
          </div>
          <svg width={70} height={70} viewBox="-50 -50 100 100" style={{ transform: `rotate(${gira * 720}deg)`, opacity: r(t, T.reload, T.reload + 0.2) }}>
            <path d="M30 -20 A36 36 0 1 0 36 10" fill="none" stroke={CORAL} strokeWidth={10} strokeLinecap="round" />
            <path d="M18 -32 L38 -22 L26 -4 Z" fill={CORAL} />
          </svg>
        </div>
      </E>
      <E x={540} y={3640} t={t} at={T.reload + 0.5} entra="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Pegatina s={64} tipo="check" p={r(t, T.reload + 0.6, T.reload + 0.9)} />
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 32, color: VERDE }}>presupuesto-reforma</div>
        </div>
      </E>
      <Flash t={t} at={T.puede} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosPrueba16a = (L: Linea): Evento[] => {
  const T = tP(L);
  return [
    lib(VA + "Golpe 14.wav", T.paso + 0.05, 0.32, "sello PASO 4"),
    lib(UIx + "Ventana 01.wav", T.pega - 0.15, 0.28, "ventana de Claude Code"),
    lib(CL + "Click 05.wav", T.pega + 0.15, 0.3, "se pegan las notas"),
    lib(DE + "Notificacion digital 07.wav", T.claude, 0.3, "usa la skill"),
    lib(CL + "Efecto type de letras.wav", T.claude + 0.3, 0.16, "sale el presupuesto", 1.2),
    lib(VA + "Error y pregunta 04.wav", T.puede, 0.3, "PUEDE"),
    lib(VA + "Golpe 04.wav", T.garantizado, 0.3, "no está garantizado"),
    lib(CL + "Tecla.wav", T.barra, 0.3, "barra"),
    lib(W1 + "Woosh rapido 40.wav", T.otra - 0.2, 0.28, "baja a la excepción"),
    lib(VA + "Golpe 12.wav", T.otra + 0.05, 0.3, "sello OTRA EXCEPCIÓN"),
    lib(CL + "Type Digital SFX.wav", T.disable, 0.18, "disable-model-invocation", 0.9),
    lib(UIx + "Switch 04.wav", T.usara, 0.34, "interruptor que se apaga"),
    lib(CL + "Click 01.wav", T.llames + 0.1, 0.32, "lo llamas tú"),
    lib(CL + "Pop up SFX.wav", T.enviar, 0.28, "ENVIAR"),
    lib(W1 + "Woosh rapido 26.wav", T.aparece - 0.15, 0.28, "baja a recargar"),
    lib(CL + "8-bit Game digital typing.wav", T.escribe2 + 0.3, 0.16, "teclea /reload-skills", 1.0),
    lib(UIx + "Scroll 03.wav", T.reload + 0.1, 0.28, "recarga"),
    lib(DE + "Notificacion digital 04.wav", T.reload + 0.7, 0.3, "aparece la skill"),
  ];
};
