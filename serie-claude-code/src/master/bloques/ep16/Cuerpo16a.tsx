/**
 * EP.16 · parte 1 · bloques ep16a_negocio (Reformas Altamira y el plano del baño), ep16a_carpeta (paso 1 y las
 * excepciones de dónde vive la skill) y ep16a_cabecera (paso 2: los tres guiones, la descripción, el recorte y qué es
 * obligatorio en cada sitio).
 */
import React from "react";
import { Carpeta, Casco, Chispa, Corona, DocSkill, Fachada, INK, Nube, Pegatina, Portatil, PostIt, ROJO, Tijeras } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, Trazo, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, MONO } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, Hoja, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { CORAL, CREMA, CabeceraPaso, Explorador, Tarjeta, Tit, Union } from "./comun16";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// NEGOCIO: Reformas Altamira → el plano del baño se dibuja con las notas
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const N = "negocio";
const tN = (L: Linea) => ({
  ini: L.ini(N), inventado: L.en(N, "inventado:"), reformas: L.en(N, "Reformas"), altamira: L.en(N, "Altamira."), notas: L.en(N, "notas:"),
  bano: L.en(N, "baño"), seis: L.en(N, "6"), metros: L.en(N, "metros,"), fuera: L.en(N, "fuera"), banera: L.en(N, "bañera,"), plato: L.en(N, "plato"),
  ducha: L.en(N, "ducha,"), azulejo: L.en(N, "azulejo"), techo: L.en(N, "techo"), mampara: L.en(N, "mampara."), fin: L.fin(N),
});

export const Negocio16a: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tN(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.notas - 0.3, x: 540, y: 2300, z: 1.0, d: 0.6 },
    { t: T.mampara - 0.2, x: 540, y: 2300, z: 1.08, d: 0.5 },
  ];
  // plano: habitación 760x560 centrada en (540, 2330)
  const X0 = 160, Y0 = 2050, W = 760, H = 560;
  const muro = r(t, T.notas - 0.05, T.bano + 0.4, IO);
  const fuera = r(t, T.fuera, T.banera + 0.3, IN);
  const plato = r(t, T.plato - 0.05, T.ducha + 0.2, OUT);
  const azul = r(t, T.azulejo - 0.05, T.techo + 0.3, IO);
  const mamp = r(t, T.mampara - 0.05, T.mampara + 0.35, OUT);
  const brillo = r(t, T.mampara + 0.3, T.mampara + 1.0, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={700} t={t} at={desde} out={T.notas} entra="arriba" sale="arriba" dist={200}>
        <Tit s={62} color={C.gris}>NEGOCIO</Tit>
      </E>
      <E x={540} y={1100} t={t} at={T.reformas - 0.15} out={T.notas} entra="zoom" sale="arriba" dist={0} dur={0.45}>
        <div style={{ transform: `rotate(${Math.sin(t * 1.5) * 1.5}deg)` }}>
          <Fachada w={640} nombre="REFORMAS ALTAMIRA" toldo={CORAL} t={t} />
        </div>
      </E>
      <E x={760} y={1440} t={t} at={T.inventado - 0.05} out={T.notas} entra="zoom" sale="arriba" dist={0} dur={0.3}>
        <Sello14 texto="INVENTADO" size={46} rot={-6} relleno />
      </E>
      <E x={230} y={1470} t={t} at={T.altamira - 0.1} out={T.notas} entra="der" sale="arriba" dist={300}>
        <div style={{ transform: `rotate(${-8 + Math.sin(t * 3) * 4}deg)` }}>
          <Casco s={190} t={t} cara="sonrisa" />
        </div>
      </E>
      <E x={760} y={1540} t={t} at={T.altamira} out={T.notas} entra="izq" sale="arriba" dist={300}>
        <Tit s={36} color={C.gris}>(PARA EL EJEMPLO)</Tit>
      </E>

      {/* el plano del baño */}
      <E x={540} y={1890} t={t} at={T.notas - 0.1} entra="arriba" dist={150}>
        <Tit s={60}>LAS NOTAS, EN EL PLANO</Tit>
      </E>
      <div style={{ position: "absolute", left: X0, top: Y0, width: W, height: H, background: `rgba(91,192,255,${0.06 * muro})`, backgroundImage: `linear-gradient(rgba(91,192,255,0.14) 2px, transparent 2px), linear-gradient(90deg, rgba(91,192,255,0.14) 2px, transparent 2px)`, backgroundSize: "40px 40px", opacity: muro }} />
      {/* azulejo: las paredes se llenan de coral */}
      <div style={{ position: "absolute", left: X0 - 14, top: Y0 - 14, width: W + 28, height: H + 28, borderRadius: 6, border: `${14 + 22 * azul}px solid ${azul > 0 ? `rgba(217,119,87,${0.25 + 0.75 * azul})` : "transparent"}`, boxSizing: "border-box", backgroundImage: "none", clipPath: `inset(${(1 - azul) * 100}% 0 0 0)` }} />
      <Trazo d={`M${X0} ${Y0} H${X0 + W} V${Y0 + H} H${X0} Z`} p={muro} w={1080} h={3000} color={C.texto} ancho={12} style={{ left: 0, top: 0 }} />
      {/* puerta */}
      <Trazo d={`M${X0 + W - 200} ${Y0 + H} A140 140 0 0 0 ${X0 + W - 60} ${Y0 + H - 140}`} p={r(t, T.bano, T.bano + 0.5)} w={1080} h={3000} color={C.gris} ancho={6} style={{ left: 0, top: 0 }} />
      <E x={540} y={2330} t={t} at={T.seis - 0.05} out={T.fuera - 0.1} entra="zoom" sale="fade" dist={0}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 120, color: C.texto, opacity: 0.9 }}>6 m²</div>
      </E>
      {/* bañera: sale */}
      {t > T.bano && fuera < 1 && (
        <div style={{ position: "absolute", left: X0 + 30 - 700 * fuera, top: Y0 + 40, width: 220, height: 470, borderRadius: 100, background: CREMA, border: `8px solid ${INK}`, transform: `rotate(${-30 * fuera}deg)`, opacity: r(t, T.bano, T.bano + 0.3) * (1 - fuera), boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: 30, top: 30, right: 30, bottom: 30, borderRadius: 80, background: "#BFE3FF", border: `5px solid ${INK}` }} />
        </div>
      )}
      <E x={X0 + 140} y={Y0 + 275} t={t} at={T.fuera} out={T.plato + 0.1} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Pegatina s={160} tipo="cruz" p={r(t, T.fuera, T.banera + 0.1)} />
      </E>
      {/* plato de ducha */}
      <div style={{ position: "absolute", left: X0 + 40, top: Y0 + 40, width: 300, height: 300, transformOrigin: "0 0", transform: `scale(${plato})`, background: "#E8EEF5", border: `8px solid ${INK}`, borderRadius: 16, boxSizing: "border-box", opacity: plato > 0 ? 1 : 0 }}>
        <div style={{ position: "absolute", left: 120, top: 120, width: 44, height: 44, borderRadius: 22, border: `6px solid ${INK}`, background: "#9AA3B2" }} />
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 30 + i * 80, top: 220, width: 50, height: 6, borderRadius: 3, background: "#9AA3B2" }} />)}
      </div>
      {/* mampara */}
      <div style={{ position: "absolute", left: X0 + 340, top: Y0 + 30, width: 16, height: 320 * mamp, borderRadius: 8, background: "linear-gradient(180deg, #BFE3FF, #7FC4F5)", border: `4px solid ${INK}`, boxShadow: `0 0 ${30 * brillo}px rgba(191,227,255,0.9)` }} />
      {t > T.mampara + 0.3 && (
        <div style={{ position: "absolute", left: X0 + 330, top: Y0 + 30 + 300 * brillo, width: 36, height: 36, opacity: 1 - brillo }}>
          <Chispa s={40} color="#FFFFFF" />
        </div>
      )}
      {/* etiquetas-nota junto a cada cosa */}
      {[
        { x: 960, y: 2100, txt: "baño\n6 m²", at: T.bano, c: "#F4C152", rot: 8 },
        { x: 120, y: 2700, txt: "fuera\nbañera", at: T.fuera, c: "#F0A989", rot: -6 },
        { x: 400, y: 2720, txt: "plato\nducha", at: T.plato, c: "#9ED9B8", rot: 4 },
        { x: 680, y: 2700, txt: "azulejo\nal techo", at: T.azulejo, c: "#F4C152", rot: -5 },
        { x: 960, y: 2530, txt: "mampara", at: T.mampara, c: "#F0A989", rot: 7 },
      ].map((n, i) => (
        <E key={i} x={n.x} y={n.y} t={t} at={n.at - 0.05} entra={i % 2 ? "izq" : "abajo"} dist={260} dur={0.4} rot={n.rot}>
          <PostIt s={170} texto={n.txt} color={n.c} />
        </E>
      ))}
      <E x={800} y={1960} t={t} at={T.techo - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="HASTA EL TECHO" size={34} rot={-4} relleno />
      </E>
    </Escena>
  );
};

export const eventosNegocio16a = (L: Linea): Evento[] => {
  const T = tN(L);
  return [
    lib(VA + "Golpe 03.wav", T.inventado + 0.05, 0.32, "sello INVENTADO"),
    lib(UIx + "Ventana 03.wav", T.reformas, 0.28, "fachada Reformas Altamira"),
    lib(CL + "Pop up SFX.wav", T.altamira, 0.26, "casco"),
    lib(ZO + "Woosh largo 02.wav", T.notas - 0.05, 0.26, "baja al plano"),
    lib(CL + "Subrayado rotulador.wav", T.notas + 0.1, 0.24, "se dibujan las paredes", 0.9),
    lib(CL + "Tick 05.wav", T.seis, 0.3, "6 m²"),
    lib(W1 + "Woosh rapido 09.wav", T.fuera + 0.2, 0.28, "la bañera sale"),
    lib(VA + "Error y pregunta 05.wav", T.banera, 0.26, "cruz"),
    lib(UIx + "Ventana 02.wav", T.plato + 0.1, 0.28, "plato de ducha"),
    lib(CL + "Resaltador highlighter Sound Effect.wav", T.azulejo + 0.1, 0.26, "azulejo hasta el techo", 0.9),
    lib(DE + "Destello 03.wav", T.mampara + 0.2, 0.28, "mampara que brilla"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 1 · LA CARPETA y dónde vive (proyecto / usuario / nube / quién manda)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P1 = "paso1";
const PE = "personal";
const tC = (L: Linea) => ({
  paso: L.ini(P1), carpeta: L.en(P1, "carpeta."), proyecto: L.en(P1, "proyecto,"), crea: L.en(P1, "crea"), claude: L.en(P1, ".claude."),
  dentro1: L.en(P1, "Dentro,"), skills: L.en(P1, "skills."), dentro2: L.en(P1, "Dentro,", 1), presu: L.en(P1, "presupuesto-reforma."),
  archivo: L.en(P1, "archivo:"), skillmd: L.en(P1, "SKILL.md."),
  asi: L.ini(PE), ese: L.en(PE, "proyecto."), todos: L.en(PE, "todos,"), usuario: L.en(PE, "usuario."), excepcion: L.en(PE, "Excepción"),
  personal: L.en(PE, "personal"), nube: L.en(PE, "nube,"), porque: L.en(PE, "porque"), ordenador: L.en(PE, "ordenador."),
  repites: L.en(PE, "repites"), manda1: L.en(PE, "manda"), empresa: L.en(PE, "empresa"), manda2: L.en(PE, "esa manda"), dos: L.en(PE, "dos."), fin: L.fin(PE),
});

export const Carpeta16a: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tC(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.skillmd + 0.25, x: 540, y: 1180, z: 1.12, d: 0.5 },
    { t: T.asi - 0.25, x: 540, y: 2300, z: 1.0, d: 0.6 },
    { t: T.excepcion - 0.3, x: 540, y: 3520, z: 1.0, d: 0.6 },
    { t: T.repites - 0.3, x: 1700, y: 3450, z: 1.0, d: 0.6 },
    { t: T.empresa - 0.2, x: 1700, y: 3380, z: 0.95, d: 0.5 },
  ];
  const filas = [
    { nombre: "mi-proyecto", nivel: 0, at: T.proyecto - 0.05, tipo: "carpeta" as const },
    { nombre: ".claude", nivel: 1, at: T.claude - 0.1, tipo: "carpeta" as const, luz: golpe(t, T.claude - 0.1, T.dentro1 + 0.2) },
    { nombre: "skills", nivel: 2, at: T.skills - 0.1, tipo: "carpeta" as const, luz: golpe(t, T.skills - 0.1, T.dentro2 + 0.2) },
    { nombre: "presupuesto-reforma", nivel: 3, at: T.presu - 0.1, tipo: "carpeta" as const, luz: golpe(t, T.presu - 0.1, T.archivo) },
    { nombre: "SKILL.md", nivel: 4, at: T.skillmd - 0.1, tipo: "archivo" as const, luz: r(t, T.skillmd, T.skillmd + 0.3) },
  ];
  // tres proyectos que tiran de la carpeta del usuario
  const proyectos = [
    { x: 700, y: 2560, nombre: "obra-calle-mayor" },
    { x: 870, y: 2330, nombre: "cocina-garcia" },
    { x: 700, y: 2100, nombre: "baño-altamira" },
  ];
  const rebota = r(t, T.nube - 0.3, T.nube + 0.25, IO);
  const cae = r(t, T.nube + 0.25, T.porque + 0.2, IN);
  const coronaY = (() => {
    const a = r(t, T.manda1 - 0.1, T.manda1 + 0.4, BACK);
    const b = r(t, T.manda2 - 0.1, T.manda2 + 0.4, BACK);
    return 3720 - 260 * a - 260 * b;
  })();
  return (
    <Escena t={t} tomas={tomas}>
      <CabeceraPaso t={t} n={1} at={T.paso} palabras={[{ w: "LA", at: T.carpeta - 0.15 }, { w: "CARPETA", at: T.carpeta, acento: true }]} out={T.proyecto + 0.1} y={800} />
      <E x={540} y={1180} t={t} at={T.proyecto - 0.15} out={T.asi + 0.1} entra="arriba" sale="arriba" dist={300}>
        <Explorador t={t} w={860} filas={filas} logo={<LogoImg ep={ep} id="vscode" s={40} />} titulo="VISUAL STUDIO CODE" />
      </E>
      <E x={700} y={1560} t={t} at={T.crea} out={T.skillmd - 0.2} entra="izq" sale="fade" dist={200}>
        <Tit s={34} color={C.acento}>EN TU PROYECTO</Tit>
      </E>
      <E x={850} y={1530} t={t} at={T.skillmd} out={T.asi + 0.1} entra="zoom" sale="arriba" dist={0} dur={0.4}>
        <div style={{ transform: `rotate(8deg) scale(${respira(t, 0, 0.04)})` }}>
          <DocSkill s={190} t={t} />
        </div>
      </E>

      {/* proyecto vs. usuario */}
      <E x={290} y={1900} t={t} at={T.asi - 0.1} entra="der" dist={300}>
        <Tit s={38}>ESTE PROYECTO</Tit>
      </E>
      <E x={260} y={2300} t={t} at={T.asi} entra="arriba" dist={300}>
        <Carpeta s={300} etiqueta="PROYECTO" abre={0.2 * golpe(t, T.ese, T.ese + 0.5)} />
      </E>
      <E x={260} y={2620} t={t} at={T.ese} entra="arriba" dist={100}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.gris }}>.claude/skills/</div>
      </E>
      <E x={760} y={1900} t={t} at={T.todos - 0.1} entra="izq" dist={300}>
        <Tit s={44} color={C.acento}>TODOS</Tit>
      </E>
      {proyectos.map((p, i) => (
        <React.Fragment key={i}>
          <E x={p.x} y={p.y} t={t} at={T.todos + i * 0.12} entra="izq" dist={300} dur={0.4}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 16, background: "#161A22", border: "3px solid #2A3140" }}>
              <Carpeta s={60} />
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.texto }}>{p.nombre}</div>
            </div>
          </E>
        </React.Fragment>
      ))}
      <E x={760} y={2790} t={t} at={T.usuario - 0.25} entra="abajo" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 26px", borderRadius: 22, background: CORAL, border: `5px solid ${INK}`, boxShadow: "8px 12px 0 rgba(0,0,0,0.45)" }}>
          <Carpeta s={80} color="#F4C152" />
          <div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 32, color: INK }}>TU USUARIO</div>
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK }}>~/.claude/skills/</div>
          </div>
        </div>
      </E>
      {t > T.usuario &&
        proyectos.map((p, i) => (
          <Union key={i} a={{ x: 760, y: 2720 }} b={{ x: p.x - 150, y: p.y + 30 }} p={r(t, T.usuario + i * 0.1, T.usuario + 0.4 + i * 0.1)} curva={0.25} ancho={6} />
        ))}

      {/* excepción: la nube no la lee */}
      <E x={540} y={3090} t={t} at={T.excepcion - 0.05} out={T.repites - 0.1} entra="zoom" sale="izq" dist={0} dur={0.35}>
        <Sello14 texto="EXCEPCIÓN IMPORTANTE" size={50} rot={-3} relleno />
      </E>
      <E x={380} y={3290} t={t} at={T.nube - 0.4} out={T.repites - 0.1} entra="abajo" sale="izq" dist={300}>
        <div style={{ transform: `translate(${tiembla(t, T.nube + 0.2, T.nube + 0.8, 8).x}px, 0)` }}>
          <Nube s={330} t={t} triste={r(t, T.nube + 0.1, T.nube + 0.4)} />
        </div>
      </E>
      <E x={780} y={3290} t={t} at={T.nube} out={T.repites - 0.1} entra="izq" sale="izq" dist={200}>
        <Tit s={30} color={C.gris}>SESIONES EN LA NUBE</Tit>
      </E>
      {t > T.personal - 0.1 && t < T.repites && (
        <div style={{ position: "absolute", left: 540, top: 3700 - 330 * rebota + 700 * cae, width: 0, height: 0, opacity: r(t, T.personal - 0.1, T.personal + 0.2) * (1 - cae) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${-8 + 90 * cae}deg)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 22px", borderRadius: 18, background: CORAL, border: `5px solid ${INK}` }}>
              <Carpeta s={70} color="#F4C152" />
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 30, color: INK }}>PERSONAL</div>
            </div>
          </div>
        </div>
      )}
      <E x={540} y={3470} t={t} at={T.nube + 0.15} out={T.repites - 0.1} entra="zoom" sale="izq" dist={0} dur={0.3}>
        <Sello14 texto="NO LA LEEN" size={56} rot={4} relleno />
      </E>
      <E x={540} y={3730} t={t} at={T.ordenador - 0.2} out={T.repites - 0.1} entra="arriba" sale="izq" dist={200}>
        <Portatil w={380}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 28, color: C.texto, textAlign: "center" }}>
            {tildes("ESTÁ AQUÍ")}
          </div>
        </Portatil>
      </E>
      <E x={540} y={3960} t={t} at={T.ordenador} out={T.repites - 0.1} entra="arriba" sale="izq" dist={120}>
        <Tit s={38}>EN TU ORDENADOR</Tit>
      </E>

      {/* quién manda si repites nombre */}
      <E x={1700} y={3060} t={t} at={T.repites - 0.1} entra="izq" dist={300}>
        <Tit s={42}>MISMO NOMBRE, ¿QUIÉN MANDA?</Tit>
      </E>
      {[
        { y: 3200, txt: "EMPRESA", at: T.empresa - 0.1, sub: "la reparte tu empresa" },
        { y: 3460, txt: "PERSONAL", at: T.repites, sub: "~/.claude/skills/" },
        { y: 3720, txt: "PROYECTO", at: T.repites + 0.15, sub: ".claude/skills/" },
      ].map((f, i) => {
        const gana = (i === 1 && t > T.manda1 && t < T.manda2) || (i === 0 && t > T.manda2);
        const pierde = (i === 2 && t > T.manda1) || (i === 1 && t > T.manda2);
        return (
          <E key={i} x={1650} y={f.y} t={t} at={f.at} entra={i % 2 ? "izq" : "der"} dist={400}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, width: 720, padding: "20px 30px", borderRadius: 24, boxSizing: "border-box", background: gana ? CORAL : "#161A22", border: `5px solid ${gana ? INK : "#2A3140"}`, opacity: pierde ? 0.45 : 1, transform: `scale(${gana ? 1.04 : 1})`, boxShadow: gana ? "0 0 60px rgba(217,119,87,0.5)" : "none" }}>
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 44, color: gana ? INK : C.texto, width: 300 }}>{f.txt}</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: gana ? INK : C.gris }}>{f.sub}</div>
            </div>
          </E>
        );
      })}
      {t > T.manda1 - 0.15 && (
        <div style={{ position: "absolute", left: 2080, top: coronaY - 80, transform: `translate(-50%, -50%) rotate(${12 + Math.sin(t * 4) * 6}deg)` }}>
          <Corona s={130} />
        </div>
      )}
      {[T.manda1, T.manda2].map((a, i) =>
        t > a && t < a + 0.8 ? (
          <div key={i} style={{ position: "absolute", left: 2080, top: 3460 - 260 * i - 80, opacity: 1 - r(t, a, a + 0.8) }}>
            {Array.from({ length: 6 }).map((_, k) => (
              <div key={k} style={{ position: "absolute", transform: `translate(${Math.cos(k) * 120 * r(t, a, a + 0.6, OUT)}px, ${Math.sin(k) * 90 * r(t, a, a + 0.6, OUT)}px)` }}>
                <Chispa s={36} />
              </div>
            ))}
          </div>
        ) : null,
      )}
      <E x={1700} y={3990} t={t} at={T.dos - 0.2} entra="arriba" dist={150}>
        <Tit s={40} color={C.acento}>{"EMPRESA > PERSONAL > PROYECTO"}</Tit>
      </E>
    </Escena>
  );
};

export const eventosCarpeta16a = (L: Linea): Evento[] => {
  const T = tC(L);
  return [
    lib(VA + "Golpe 07.wav", T.paso + 0.05, 0.32, "sello PASO 1"),
    lib(UIx + "Ventana 05.wav", T.proyecto, 0.26, "explorador"),
    lib(CL + "Tecla.wav", T.claude, 0.3, ".claude"),
    lib(CL + "Click suave 04.wav", T.skills, 0.3, "skills"),
    lib(CL + "Tick 02.wav", T.presu, 0.3, "presupuesto-reforma"),
    lib(CL + "Pop up SFX.wav", T.skillmd + 0.05, 0.3, "SKILL.md"),
    lib(ZO + "Woosh largo 05.wav", T.asi - 0.1, 0.26, "baja: proyecto o usuario"),
    lib(CL + "Click 03.wav", T.todos + 0.1, 0.28, "todos tus proyectos"),
    lib(DE + "Notificacion digital 02.wav", T.usuario + 0.2, 0.28, "carpeta de tu usuario"),
    lib(W1 + "Woosh rapido 17.wav", T.excepcion - 0.2, 0.3, "baja a la excepción"),
    lib(VA + "Golpe 11.wav", T.excepcion + 0.05, 0.32, "sello EXCEPCIÓN"),
    lib(VA + "Error y pregunta 02.wav", T.nube + 0.2, 0.3, "la nube no la lee"),
    lib(UIx + "Ventana 07.wav", T.ordenador - 0.1, 0.26, "tu ordenador"),
    lib(W1 + "Woosh rapido 28.wav", T.repites - 0.2, 0.3, "a quién manda"),
    lib(DE + "Destello 07.wav", T.manda1 + 0.1, 0.3, "manda la personal"),
    lib(DE + "Destello 12.wav", T.manda2 + 0.1, 0.32, "manda la de empresa"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 2 · LA CABECERA: tres guiones en la línea 1 → la descripción (mala / buena) → se recorta → qué es obligatorio
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P2 = "paso2";
const D = "descripcion";
const O = "obligatorios";
const tK = (L: Linea) => ({
  paso: L.ini(P2), cabecera: L.en(P2, "cabecera."), entre: L.en(P2, "entre"), tres: L.en(P2, "tres"), guiones: L.en(P2, "guiones,"),
  primera: L.en(P2, "primera línea"), archivo: L.en(P2, "archivo."), sino: L.en(P2, "Si no,"), lee: L.en(P2, "lee"), descr: L.en(P2, "descripción."),
  ayuda: L.ini(D), albanil: L.en(D, "albañil"), haz: L.en(D, "haz"), buena: L.en(D, "buena"), quehace: L.en(D, "qué hace"), cuando: L.en(D, "cuándo:"),
  crea: L.en(D, "Crea"), usala: L.en(D, "Úsala"), presu: L.en(D, "presupuesto»."), importante: L.en(D, "importante,"), principio: L.en(D, "principio:"),
  lista: L.en(D, "lista"), largo: L.en(D, "largo"), recorta: L.en(D, "recorta."),
  enCC: L.ini(O), nombre: L.en(O, "nombre"), obligatorios: L.en(O, "obligatorios."), pero: L.en(O, "Pero"), app: L.en(O, "app"), exige: L.en(O, "exige"), dos: L.en(O, "dos."),
});

const CABECERA = [
  { txt: "---", color: "#B5533A" },
  { txt: "name: presupuesto-reforma" },
  { txt: "description: Crea presupuestos" },
  { txt: "  de reforma. Úsala cuando pegue" },
  { txt: "  notas de una visita de obra o" },
  { txt: "  pida un presupuesto." },
  { txt: "---", color: "#B5533A" },
  { txt: "# Instrucciones", color: "#8A7F6A" },
];

export const Cabecera16a: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tK(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.primera - 0.2, x: 400, y: 1020, z: 1.3, d: 0.5 },
    { t: T.sino - 0.1, x: 540, y: 1120, z: 1.0, d: 0.5 },
    { t: T.ayuda - 0.3, x: 540, y: 2300, z: 1.0, d: 0.6 },
    { t: T.importante - 0.3, x: 540, y: 3450, z: 1.0, d: 0.6 },
    { t: T.enCC - 0.3, x: 540, y: 4600, z: 1.0, d: 0.6 },
  ];
  const vacia = r(t, T.sino, T.sino + 0.35, OUT) * (1 - r(t, T.descr - 0.3, T.descr, IO));
  const lineas = (vacia > 0.02 ? [{ txt: " " }, ...CABECERA] : CABECERA).map((l, i) => ({ ...l, p: 1, color: vacia > 0.5 && i > 0 && i < 8 ? "#B9AE98" : l.color }));
  const off = vacia > 0.02 ? 1 : 0;
  const res: [number, number][] = [
    [0 + off, golpe(t, T.tres - 0.1, T.primera + 0.4) * (1 - vacia)],
    [6 + off, golpe(t, T.tres - 0.1, T.guiones + 0.8) * (1 - vacia)],
    ...[2, 3, 4, 5].map((k) => [k + off, r(t, T.descr - 0.1, T.descr + 0.3)] as [number, number]),
  ];
  // descripción: la tira larga que se recorta
  const corte = r(t, T.recorta - 0.05, T.recorta + 0.2, IN);
  const caeCola = r(t, T.recorta + 0.15, T.recorta + 0.9, IN);
  return (
    <Escena t={t} tomas={tomas}>
      <CabeceraPaso t={t} n={2} at={T.paso} palabras={[{ w: "LA", at: T.cabecera - 0.15 }, { w: "CABECERA", at: T.cabecera, acento: true }]} out={T.entre + 0.05} y={760} />
      <E x={540} y={1150} t={t} at={T.entre - 0.15} out={T.ayuda} entra="arriba" sale="arriba" dist={300}>
        <div style={{ position: "relative", filter: vacia > 0.5 ? "saturate(0.4)" : "none" }}>
          <Hoja w={860} titulo="SKILL.md" lineas={lineas} resalta={res} size={30} rojo={vacia > 0.5 ? [0] : []} />
        </div>
      </E>
      <E x={300} y={1470} t={t} at={T.tres - 0.05} out={T.sino} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Sello14 texto="TRES GUIONES" size={36} rot={5} relleno />
      </E>
      <E x={150} y={1015} t={t} at={T.primera - 0.05} out={T.sino} entra="der" sale="fade" dist={160}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 26, color: C.acento }}>{tildes("LÍNEA 1 →")}</div>
      </E>
      <E x={540} y={1530} t={t} at={T.lee - 0.25} out={T.descr - 0.2} entra="izq" sale="fade" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 24px", borderRadius: 999, background: "#2A1418", border: `4px solid ${ROJO}` }}>
          <LogoImg ep={ep} id="claude_code" s={48} />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 30, color: ROJO }}>NO LA LEE COMO CABECERA</div>
        </div>
      </E>
      <E x={950} y={1420} t={t} at={T.sino + 0.15} out={T.descr - 0.2} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Pegatina s={110} tipo="cruz" p={r(t, T.sino + 0.2, T.sino + 0.5)} />
      </E>

      {/* la descripción: mala vs. buena */}
      <E x={540} y={1960} t={t} at={T.ayuda - 0.1} out={T.importante} entra="izq" sale="arriba" dist={400}>
        <Tarjeta w={900} luz={0} style={{ opacity: 1 - 0.45 * r(t, T.buena, T.buena + 0.3) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Pegatina s={70} tipo="cruz" p={r(t, T.albanil, T.albanil + 0.3)} />
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.texto }}>description: Ayuda con presupuestos</div>
          </div>
        </Tarjeta>
      </E>
      <E x={180} y={2210} t={t} at={T.albanil - 0.15} out={T.buena + 0.3} entra="der" sale="izq" dist={300}>
        <div style={{ transform: `rotate(${Math.sin(t * 5) * 6}deg)` }}>
          <Casco s={170} t={t} cara="o" mira={{ x: 0.6, y: -0.3 }} />
        </div>
      </E>
      <E x={620} y={2200} t={t} at={T.haz - 0.05} out={T.buena + 0.3} entra="zoom" sale="izq" dist={0} dur={0.3}>
        <div style={{ padding: "14px 26px", borderRadius: 26, background: CREMA, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 42, color: INK, transform: `rotate(-3deg)` }}>{tildes("«HAZ COSAS» ¿QUÉ COSAS?")}</div>
      </E>
      <E x={540} y={2420} t={t} at={T.buena - 0.1} out={T.importante} entra="arriba" sale="arriba" dist={300}>
        <Tarjeta w={940} luz={r(t, T.crea, T.crea + 0.4)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ padding: "6px 16px", borderRadius: 12, background: CORAL, fontFamily: FT, fontWeight: 800, fontSize: 26, color: INK, opacity: r(t, T.quehace - 0.05, T.quehace + 0.2) }}>{tildes("QUÉ HACE")}</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.texto, opacity: r(t, T.crea - 0.1, T.crea + 0.2) }}>Crea presupuestos de reforma.</div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <div style={{ padding: "6px 16px", borderRadius: 12, background: "#F4C152", fontFamily: FT, fontWeight: 800, fontSize: 26, color: INK, opacity: r(t, T.cuando - 0.05, T.cuando + 0.2) }}>{tildes("CUÁNDO")}</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.texto, lineHeight: 1.35, width: 640 }}>
                {"Úsala cuando pegue notas de una visita de obra o pida un presupuesto.".slice(0, Math.round(72 * r(t, T.usala - 0.05, T.presu + 0.3, (x) => x)))}
              </div>
            </div>
          </div>
        </Tarjeta>
      </E>
      <E x={960} y={2250} t={t} at={T.crea + 0.1} out={T.importante} entra="zoom" sale="arriba" dist={0} dur={0.35}>
        <Pegatina s={110} tipo="check" p={r(t, T.crea + 0.15, T.crea + 0.5)} />
      </E>

      {/* lo importante, al principio: la lista recorta */}
      <Titular palabras={[{ w: "LO", at: T.importante - 0.1 }, { w: "IMPORTANTE,", at: T.importante }, { w: "PRIMERO", at: T.principio, acento: true }]} x={540} y={2980} t={t} size={50} out={T.enCC - 0.2} />
      <E x={540} y={3330} t={t} at={T.lista - 0.15} entra="arriba" dist={200}>
        <div style={{ width: 920, borderRadius: 24, background: "#14161C", border: "4px solid #2A3140", padding: "18px 0", whiteSpace: "normal", position: "relative", overflow: "visible" }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#8C93A3", padding: "0 26px 12px", letterSpacing: 2 }}>LO QUE VE CLAUDE</div>
          {["actas-obra · Resume la visita…", "presupuesto-reforma · Crea presupuestos de reforma. Úsala cuando pegue notas de una visita de obra o pida un presupuesto. También sirve para…", "facturas · Prepara facturas…"].map((s, i) => {
            const larga = i === 1;
            return (
              <div key={i} style={{ position: "relative", height: 56, padding: "0 26px", display: "flex", alignItems: "center", background: larga ? "rgba(217,119,87,0.12)" : "transparent" }}>
                <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 25, color: larga ? C.texto : C.gris, whiteSpace: "nowrap", clipPath: larga ? `inset(0 ${-400 + 470 * corte}px 0 0)` : undefined }}>
                  {larga ? <><span style={{ color: "#9ED9B8" }}>presupuesto-reforma · Crea presupuestos de reforma.</span>{s.slice(50)}</> : s}
                </div>
              </div>
            );
          })}
          {/* la cola recortada cae */}
          {t > T.recorta + 0.1 && (
            <div style={{ position: "absolute", left: 830, top: 132 + 600 * caeCola, transform: `rotate(${50 * caeCola}deg)`, opacity: 1 - caeCola, fontFamily: MONO, fontWeight: 700, fontSize: 25, color: C.gris, whiteSpace: "nowrap" }}>Úsala cuando pegue notas…</div>
          )}
          <div style={{ position: "absolute", left: 820, top: 60, width: 6, height: 140, background: `repeating-linear-gradient(180deg, ${CORAL} 0 12px, transparent 12px 22px)`, opacity: r(t, T.largo - 0.1, T.largo + 0.2) }} />
        </div>
      </E>
      {t > T.largo - 0.2 && t < T.recorta + 1.2 && (
        <div style={{ position: "absolute", left: 860, top: 3260 + 120 * r(t, T.largo, T.recorta, IO), transform: `translate(-50%, -50%) rotate(90deg)`, opacity: 1 - r(t, T.recorta + 0.6, T.recorta + 1.0) }}><Tijeras s={150} t={t} corta={golpe(t, T.recorta - 0.1, T.recorta + 0.25)} /></div>
      )}
      <E x={540} y={3650} t={t} at={T.recorta} out={T.enCC - 0.1} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="SE RECORTA" size={50} rot={-4} relleno />
      </E>

      {/* ¿obligatorio? Claude Code vs. app de Claude */}
      {[
        { x: 300, id: "claude_code", tit: "CLAUDE CODE", at: T.enCC - 0.1, ok: false, sello: T.obligatorios },
        { x: 780, id: "claude", tit: "APP DE CLAUDE", at: T.app - 0.1, ok: true, sello: T.exige },
      ].map((c, i) => (
        <E key={i} x={c.x} y={4560} t={t} at={c.at} entra={i ? "izq" : "der"} dist={400}>
          <Tarjeta w={440} luz={c.ok ? r(t, T.exige, T.exige + 0.3) : 0} pad={24}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <LogoImg ep={ep} id={c.id} s={110} ficha={c.id === "claude"} />
              <Tit s={34}>{c.tit}</Tit>
              {["name", "description"].map((n, k) => (
                <div key={n} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", borderRadius: 14, background: "#0F1116", opacity: r(t, (i ? T.app : T.nombre) + k * 0.15, (i ? T.app : T.nombre) + 0.3 + k * 0.15) }}>
                  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.texto }}>{n}</div>
                  <div style={{ padding: "4px 12px", borderRadius: 10, background: c.ok ? CORAL : "#2A3140", fontFamily: FT, fontWeight: 800, fontSize: 18, color: c.ok ? INK : C.gris, opacity: r(t, c.sello - 0.05, c.sello + 0.25), transform: `scale(${0.6 + 0.4 * r(t, c.sello - 0.05, c.sello + 0.3, BACK)})` }}>{c.ok ? "OBLIGATORIO" : "OPCIONAL"}</div>
                </div>
              ))}
            </div>
          </Tarjeta>
        </E>
      ))}
      <E x={540} y={4150} t={t} at={T.enCC - 0.15} entra="arriba" dist={200}>
        <Tit s={52}>{"¿OBLIGATORIO?"}</Tit>
      </E>
      <E x={780} y={4920} t={t} at={T.dos - 0.2} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="LOS DOS" size={44} rot={-5} relleno />
      </E>
      <Flash t={t} at={T.exige} dur={0.35} fuerza={0.3} />
    </Escena>
  );
};

export const eventosCabecera16a = (L: Linea): Evento[] => {
  const T = tK(L);
  return [
    lib(VA + "Golpe 16.wav", T.paso + 0.05, 0.32, "sello PASO 2"),
    lib(UIx + "Ventana 08.wav", T.entre - 0.1, 0.26, "la hoja SKILL.md"),
    lib(CL + "Resaltador highlighter Sound Effect.wav", T.tres, 0.26, "tres guiones", 0.8),
    lib(ZO + "Woosh largo 06.wav", T.primera - 0.1, 0.24, "zoom a la línea 1"),
    lib(GL + "Glitch 06.wav", T.sino + 0.05, 0.3, "línea en blanco: no la lee"),
    lib(VA + "Error y pregunta 07.wav", T.lee, 0.28, "no la lee como cabecera"),
    lib(W1 + "Woosh rapido 31.wav", T.ayuda - 0.2, 0.28, "baja a la descripción"),
    lib(VA + "Error y pregunta 09.wav", T.albanil + 0.1, 0.26, "descripción mala"),
    lib(CL + "Pop up SFX.wav", T.haz, 0.26, "¿qué cosas?"),
    lib(CL + "Click suave 05.wav", T.quehace, 0.28, "qué hace"),
    lib(CL + "Click suave 06.wav", T.cuando, 0.28, "cuándo"),
    lib(DE + "Destello 02.wav", T.crea + 0.15, 0.3, "la buena se enciende"),
    lib(CL + "Efecto type de letras.wav", T.usala, 0.18, "se escribe el cuándo", 1.2),
    lib(W1 + "Woosh rapido 36.wav", T.importante - 0.2, 0.28, "baja a la lista"),
    lib(CL + "Chasquido épico.wav", T.recorta, 0.34, "tijeretazo"),
    lib(W1 + "Woosh rapido 12.wav", T.enCC - 0.2, 0.28, "baja a obligatorio"),
    lib(CL + "Tick 08.wav", T.obligatorios, 0.3, "opcional"),
    lib(VA + "Golpe 18.wav", T.exige, 0.34, "obligatorio en la app"),
  ];
};
