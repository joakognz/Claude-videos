/**
 * EP.15 · Final. Bloques ep15_estandar (estándar abierto: más de 70 plataformas; genial para compartir, pero llegan
 * de cualquier sitio), ep15_regla (fuentes de confianza; si no, abro todos sus archivos; skill = programa),
 * ep15_resumen (lee el título → abre la receta → ejecuta; tú tienes que saber qué hay dentro), ep15_cta (la comanda
 * del comentario AUDITORIA → link de la bio → auditoría) y ep15_avance (el recetario en blanco del EP.16 → Seguir).
 */
import React from "react";
import { Aviso, Bicho, Carpeta, Chispa, DocSkill, Dedo, Engranajes, Enlace, Escudo, Fachada, Gafas, INK, Lapiz, Lomo, Pegatina, Programa, Recetario, Recurso, Comanda, CORAL, CREMA } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IO, OUT, Titular, Trazo, r, respira, tiembla, tildes } from "../../componentes/Mov";
import { C, MONO, UI, clamp01, rand } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps, EpisodioMaster } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, Chip, DE, GL, LogoImg, Plataforma, UIx, VA, W1, ZO } from "./comun15";

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ESTÁNDAR ABIERTO
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const S = "estandar";
const tS = (L: Linea) => ({
  ini: L.ini(S), ojo: L.en(S, "ojo:"), estandar: L.en(S, "estándar"), abierto: L.en(S, "abierto."), funcionan: L.en(S, "Funcionan"), n70: L.en(S, "70"),
  plataformas: L.en(S, "plataformas,"), como: L.en(S, "como"), chatgpt: L.en(S, "ChatGPT,"), cursor: L.en(S, "Cursor"), github: L.en(S, "GitHub"), genial: L.en(S, "Genial"),
  compartir: L.en(S, "compartirlas."), pero: L.en(S, "Pero"), llegar: L.en(S, "llegar"), cualquier: L.en(S, "cualquier"), sitio: L.en(S, "sitio."), fin: L.fin(S),
});
const PLATS = [
  { id: "chatgpt", n: "ChatGPT", x: 220 },
  { id: "cursor", n: "Cursor", x: 540 },
  { id: "github_copilot", n: "Copilot", x: 860 },
];

export const Estandar15: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tS(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.pero - 0.1, x: 540, y: 1100, z: 0.78, d: 0.7 },
  ];
  const nDots = Math.floor(70 * r(t, T.n70 - 0.1, T.plataformas + 0.2, OUT));
  const anillo = 1 - r(t, T.como - 0.2, T.como + 0.2);
  const sube = r(t, T.como - 0.2, T.como + 0.3, IO) * (1 - r(t, T.pero - 0.1, T.pero + 0.4, IO));
  const llegan = Array.from({ length: 10 }).map((_, i) => {
    const a = (i / 10) * Math.PI * 2 + 0.3;
    const at = T.llegar - 0.2 + i * 0.07;
    const k = r(t, at, at + 0.9, OUT);
    const R = 900 - 520 * k;
    return { x: 540 + Math.cos(a) * R, y: 1100 + Math.sin(a) * R * 1.15, k, at, rot: (rand(i) - 0.5) * 40 };
  });
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "ESTÁNDAR", at: T.estandar }, { w: "ABIERTO", at: T.abierto, acento: true }]} x={540} y={720} t={t} size={70} out={T.pero} sale="arriba" />
      <E x={150} y={850} t={t} at={T.ojo - 0.1} out={T.estandar + 0.3} entra="zoom" sale="zoom" dist={0} dur={0.35} rot={-10}>
        <Sello14 texto="OJO" size={44} rot={-8} relleno />
      </E>
      {/* la skill en el centro */}
      <E x={540} y={1100 - 220 * sube} t={t} at={T.ini} entra="zoom" dist={0} dur={0.45}>
        <div style={{ transform: `scale(${(1 - 0.35 * sube) * respira(t)}) rotate(-3deg)` }}>
          <DocSkill s={240} t={t} titulo="SKILL.md" />
        </div>
      </E>
      {/* anillo de plataformas: más de 70 */}
      {Array.from({ length: nDots }).map((_, i) => {
        const a = (i / 70) * Math.PI * 2 - Math.PI / 2;
        const R = 330 + (i % 2) * 40;
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * R - 13, top: 1100 + Math.sin(a) * R - 13, width: 26, height: 26, borderRadius: 8, background: i % 3 ? "#2A3140" : C.acento, border: `3px solid ${INK}`, opacity: anillo, transform: `scale(${0.8 + 0.2 * Math.sin(t * 4 + i)})` }} />;
      })}
      <E x={540} y={1520} t={t} at={T.n70 - 0.05} out={T.como} entra="arriba" sale="fade" dist={120}>
        <Chip texto="MÁS DE 70 PLATAFORMAS" s={42} relleno />
      </E>
      {/* ChatGPT, Cursor, GitHub Copilot */}
      {PLATS.map((p, i) => (
        <E key={p.id} x={p.x} y={1190} t={t} at={[T.chatgpt, T.cursor, T.github][i] - 0.1} out={T.pero + 0.1} entra="arriba" sale="fade" dist={200}>
          <div style={{ position: "relative", transform: `rotate(${[-4, 2, 5][i]}deg) translateY(${Math.sin(t * 2 + i) * 5}px)` }}>
            <Plataforma ep={ep} id={p.id} nombre={p.n} s={200} />
            <div style={{ position: "absolute", right: -20, top: -24, transform: `scale(${r(t, T.compartir - 0.1 + i * 0.12, T.compartir + 0.25 + i * 0.12, BACK)})` }}>
              <Pegatina s={64} tipo="check" />
            </div>
          </div>
        </E>
      ))}
      {/* genial para compartirlas: copias que vuelan a cada plataforma */}
      {PLATS.map((p, i) => {
        const k = r(t, T.genial + i * 0.12, T.genial + 0.6 + i * 0.12, IO);
        if (k <= 0 || k >= 1) return null;
        return (
          <div key={p.id} style={{ position: "absolute", left: 540 + (p.x - 540) * k, top: 880 + 260 * k - Math.sin(k * Math.PI) * 120, transform: `translate(-50%, -50%) rotate(${k * 30}deg)` }}>
            <Carpeta s={90} />
          </div>
        );
      })}
      <E x={540} y={1500} t={t} at={T.genial - 0.05} out={T.pero + 0.1} entra="arriba" sale="fade" dist={100}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 50, color: C.texto }}>GENIAL PARA <span style={{ color: C.acento }}>COMPARTIR</span></div>
      </E>
      {/* … pero te pueden llegar de cualquier sitio */}
      {llegan.map((c, i) =>
        t < c.at ? null : (
          <div key={i} style={{ position: "absolute", left: c.x, top: c.y, width: 0, height: 0, opacity: Math.min(1, (t - c.at) * 4) }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${c.rot * (1 - c.k)}deg)` }}>
              <Carpeta s={150} color={i % 3 ? "#F0A989" : CORAL}>
                {i === 3 && (
                  <div style={{ position: "absolute", left: 75, top: 20 - 50 * r(t, T.cualquier, T.cualquier + 0.3, BACK), transform: "translate(-50%, -50%)" }}>
                    <Bicho s={80} t={t} mira={{ x: 0.5, y: 0.3 }} />
                  </div>
                )}
              </Carpeta>
            </div>
          </div>
        ),
      )}
      <E x={540} y={1100} t={t} at={T.cualquier - 0.05} entra="zoom" dist={0} dur={0.35}>
        <Aviso s={170} t={t} />
      </E>
      <E x={540} y={1780} t={t} at={T.cualquier} entra="abajo" dist={200} dur={0.4}>
        <Sello14 texto="DE CUALQUIER SITIO" size={62} rot={-3} relleno />
      </E>
    </Escena>
  );
};

export const eventosEstandar15 = (L: Linea): Evento[] => {
  const T = tS(L);
  return [
    lib(VA + "Error y pregunta 02.wav", T.ojo, 0.3, "OJO"),
    lib(CL + "Click suave 04.wav", T.abierto, 0.3, "ESTÁNDAR ABIERTO"),
    lib(VA + "106 Counter_9.wav", T.n70 - 0.05, 0.18, "el anillo de plataformas se llena", T.plataformas - T.n70 + 0.3),
    lib(UIx + "Ventana 20.wav", T.chatgpt, 0.28, "ChatGPT"),
    lib(UIx + "Ventana 21.wav", T.cursor, 0.28, "Cursor"),
    lib(UIx + "Ventana 24.wav", T.github, 0.28, "GitHub Copilot"),
    lib(W1 + "Woosh rapido 03.wav", T.genial + 0.3, 0.24, "las copias vuelan"),
    lib(DE + "Notificacion digital 08.wav", T.compartir + 0.1, 0.3, "checks de compartir"),
    lib(ZO + "Woosh largo 10.wav", T.pero + 0.25, 0.26, "zoom out: llegan carpetas de todas partes"),
    lib(GL + "Glitch digital 09.wav", T.cualquier + 0.1, 0.26, "una trae un bicho"),
    lib(VA + "Golpe 10.wav", T.cualquier + 0.2, 0.36, "DE CUALQUIER SITIO"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// MI REGLA
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const R = "regla";
const tR = (L: Linea) => ({
  ini: L.ini(R), regla: L.en(R, "regla,"), misma: L.en(R, "misma"), anthropic: L.en(R, "Anthropic:"), solo: L.en(R, "solo"), fuentes: L.en(R, "fuentes"), confianza: L.en(R, "confianza,"),
  mias: L.en(R, "mías"), oficiales: L.en(R, "oficiales."), ysino: L.en(R, "Y si no"), primero: L.en(R, "primero"), abro: L.en(R, "abro"), todos: L.en(R, "todos"), archivos: L.en(R, "archivos."),
  instalar: L.en(R, "Instalar"), skill: L.en(R, "skill"), instalar2: L.en(R, "instalar un"), programa: L.en(R, "programa."), asi: L.en(R, "Así"), claro: L.en(R, "claro."), fin: L.fin(R),
});

export const Regla15: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tR(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.ysino - 0.2, x: 540, y: 2160, z: 1.0, d: 0.7 },
    { t: T.instalar - 0.25, x: 540, y: 3360, z: 1.0, d: 0.7 },
  ];
  const archivos = [
    { x: 230, at: T.abro, n: "SKILL.md", ic: <DocSkill s={170} t={t} cara={false} /> },
    { x: 540, at: T.todos, n: "plantilla.md", ic: <Recurso s={160} tipo="esquema" /> },
    { x: 850, at: T.archivos - 0.1, n: "escandallo.py", ic: <Programa s={180} /> },
  ];
  // las gafas pasan por encima de cada archivo
  const g1 = r(t, T.abro, T.todos, IO);
  const g2 = r(t, T.todos, T.archivos, IO);
  const gx = 230 + 310 * g1 + 310 * g2;
  const golpe = Math.sin(r(t, T.asi, T.asi + 0.25) * Math.PI);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.regla - 0.1} out={T.ysino} entra="abajo" sale="arriba" dist={200} dur={0.4}>
        <Sello14 texto="MI REGLA" size={66} rot={-4} relleno />
      </E>
      <E x={540} y={880} t={t} at={T.misma} out={T.ysino} entra="izq" sale="arriba" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "12px 28px 12px 16px", borderRadius: 999, background: "#FFFFFF", border: `5px solid ${INK}`, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)" }}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 34, color: INK }}>= LA DE</div>
          <LogoImg ep={ep} id="anthropic" s={64} />
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 34, color: INK }}>ANTHROPIC</div>
        </div>
      </E>
      <E x={540} y={1090} t={t} at={T.fuentes - 0.1} out={T.ysino} entra="zoom" sale="arriba" dist={0} dur={0.45}>
        <div style={{ transform: `scale(${respira(t)})` }}>
          <Escudo s={200} t={t} />
        </div>
      </E>
      <Titular palabras={[{ w: "FUENTES", at: T.fuentes }, { w: "DE", at: T.fuentes + 0.3 }, { w: "CONFIANZA", at: T.confianza, acento: true }]} x={540} y={1270} t={t} size={56} out={T.ysino} sale="arriba" />
      {[
        { x: 290, at: T.mias, txt: "LAS MÍAS", id: "aigencyx" },
        { x: 790, at: T.oficiales, txt: "OFICIALES", id: "claude" },
      ].map((k, i) => (
        <E key={k.txt} x={k.x} y={1450} t={t} at={k.at - 0.08} out={T.ysino + 0.1} entra={i ? "izq" : "der"} sale="arriba" dist={260} rot={[-3, 3][i]}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 22px 12px 12px", borderRadius: 22, background: "#141821", border: `4px solid ${C.acento}` }}>
            <LogoImg ep={ep} id={k.id} s={80} ficha />
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 34, color: C.texto }}>{tildes(k.txt)}</div>
            <Pegatina s={50} tipo="check" p={r(t, k.at + 0.1, k.at + 0.4)} />
          </div>
        </E>
      ))}
      {/* y si no, abro todos sus archivos */}
      <E x={540} y={1850} t={t} at={T.ysino - 0.1} entra="abajo" dist={200}>
        <Titular palabras={[{ w: "SI", at: T.ysino }, { w: "NO,", at: T.ysino + 0.2 }, { w: "ABRO", at: T.abro }, { w: "TODO", at: T.todos, acento: true }]} x={0} y={0} t={t} size={70} />
      </E>
      <E x={540} y={2000} t={t} at={T.primero - 0.15} entra="arriba" dist={200}>
        <Carpeta s={220} abre={r(t, T.abro - 0.1, T.abro + 0.3, OUT)} etiqueta="SKILL" />
      </E>
      {archivos.map((a, i) => (
        <React.Fragment key={a.n}>
          <E x={a.x} y={2330} t={t} at={a.at - 0.1} entra="abajo" dist={300} rot={[-5, 2, 5][i]}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              {a.ic}
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.texto }}>{a.n}</div>
            </div>
          </E>
          <E x={a.x + 80} y={2230} t={t} at={a.at + 0.3} entra="zoom" dist={0} dur={0.3}>
            <Pegatina s={70} tipo="check" p={r(t, a.at + 0.35, a.at + 0.6)} />
          </E>
        </React.Fragment>
      ))}
      {t > T.abro - 0.2 && t < T.instalar && (
        <div style={{ position: "absolute", left: gx, top: 2180 + Math.sin(t * 6) * 8, width: 0, height: 0, opacity: Math.min(1, (t - T.abro + 0.2) * 4) * (1 - r(t, T.instalar - 0.3, T.instalar)) }}>
          <div style={{ position: "absolute", transform: "translate(-50%, -50%)" }}>
            <Gafas s={170} t={t} mira={{ x: 0, y: 0.8 }} />
          </div>
        </div>
      )}
      {/* instalar una skill = instalar un programa */}
      <Titular palabras={[{ w: "INSTALAR", at: T.instalar }, { w: "UNA", at: T.instalar + 0.3 }, { w: "SKILL", at: T.skill }]} x={540} y={3080} t={t} size={60} />
      <E x={260} y={3330} t={t} at={T.skill - 0.1} entra="der" dist={300} rot={-6}>
        <DocSkill s={240} t={t} />
      </E>
      <E x={540} y={3330} t={t} at={T.instalar2 - 0.15} entra="zoom" dist={0} dur={0.35}>
        <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 150, color: C.acento }}>=</div>
      </E>
      <E x={820} y={3330} t={t} at={T.programa - 0.15} entra="izq" dist={300} rot={5}>
        <Programa s={250} />
      </E>
      <Titular palabras={[{ w: "INSTALAR", at: T.instalar2 }, { w: "UN", at: T.instalar2 + 0.25 }, { w: "PROGRAMA", at: T.programa, acento: true }]} x={540} y={3570} t={t} size={60} />
      <E x={540} y={3740} t={t} at={T.asi - 0.03} entra="zoom" dist={0} dur={0.25}>
        <div style={{ transform: `scale(${1 + 0.12 * golpe})` }}>
          <Sello14 texto="ASÍ DE CLARO" size={58} rot={-5} relleno />
        </div>
      </E>
    </Escena>
  );
};

export const eventosRegla15 = (L: Linea): Evento[] => {
  const T = tR(L);
  return [
    lib(VA + "Golpe 04.wav", T.regla + 0.15, 0.38, "MI REGLA"),
    lib(UIx + "Ventana 27.wav", T.misma, 0.28, "= la de Anthropic"),
    lib(DE + "Destello 04.wav", T.fuentes, 0.3, "escudo: fuentes de confianza"),
    lib(DE + "Notificacion digital 01.wav", T.mias + 0.1, 0.3, "las mías"),
    lib(DE + "Notificacion digital 02.wav", T.oficiales + 0.1, 0.3, "las oficiales"),
    lib(ZO + "Woosh largo 03.wav", T.ysino + 0.15, 0.26, "cámara baja a los archivos"),
    lib(UIx + "Ventana 15.wav", T.abro, 0.3, "se abre la carpeta"),
    lib(CL + "Tick 01.wav", T.abro + 0.4, 0.3, "check SKILL.md"),
    lib(CL + "Tick 11.wav", T.todos + 0.4, 0.3, "check plantilla"),
    lib(CL + "Tick 03.wav", T.archivos + 0.3, 0.3, "check script"),
    lib(ZO + "Woosh largo 06.wav", T.instalar - 0.05, 0.26, "cámara baja a la ecuación"),
    lib(VA + "Sub Bass Drop 3.wav", T.programa, 0.32, "= UN PROGRAMA"),
    lib(VA + "Golpe 20.wav", T.asi, 0.42, "ASÍ DE CLARO"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// RESUMEN
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RS = "resumen";
const tRs = (L: Linea) => ({
  ini: L.ini(RS), resumen: L.en(RS, "resumen:"), lee: L.en(RS, "lee"), titulo: L.en(RS, "título,"), abre: L.en(RS, "abre"), receta: L.en(RS, "receta"), toca: L.en(RS, "toca"),
  ejecuta: L.en(RS, "ejecuta"), dentro: L.en(RS, "dentro."), por: L.en(RS, "Por"), tu: L.en(RS, "tú"), saber: L.en(RS, "saber"), quehay: L.en(RS, "qué hay"), dentro2: L.en(RS, "dentro.", 1), fin: L.fin(RS),
});

export const Resumen15: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tRs(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const fuera = T.por - 0.1;
  const pasos = [
    { x: 200, at: T.lee, n: "LEE EL TÍTULO", ic: <Lomo w={70} h={210} nombre="menu-del-dia" color={CREMA} /> },
    { x: 540, at: T.abre, n: "ABRE LA RECETA", ic: <Recetario s={130} t={t} abre={r(t, T.abre, T.abre + 0.4, OUT)} titulo="MENÚ" color={CREMA} lineas={r(t, T.receta, T.toca + 0.3)} /> },
    { x: 880, at: T.ejecuta, n: "EJECUTA", ic: <div style={{ position: "relative" }}><Programa s={170} /><div style={{ position: "absolute", right: -40, top: -50 }}><Engranajes s={90} t={t * 2} /></div></div> },
  ];
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.resumen - 0.1} out={fuera} entra="abajo" sale="arriba" dist={200} dur={0.4}>
        <Sello14 texto="EN RESUMEN" size={60} rot={-3} relleno />
      </E>
      {pasos.map((p, i) => (
        <React.Fragment key={p.n}>
          <E x={p.x} y={1060} t={t} at={p.at - 0.1} out={fuera + i * 0.06} entra={i % 2 ? "arriba" : "izq"} sale="arriba" dist={260}>
            <div style={{ transform: `translateY(${Math.sin(t * 2.2 + i) * 6}px)` }}>{p.ic}</div>
          </E>
          <E x={p.x} y={1260} t={t} at={p.at} out={fuera + i * 0.06} entra="arriba" sale="arriba" dist={100}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: C.acento, border: `3px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 28, color: INK }}>{i + 1}</div>
              <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 28, color: C.texto }}>{tildes(p.n)}</div>
            </div>
          </E>
          {i < 2 && <Trazo d={`M${p.x + 110} 1060 H${pasos[i + 1].x - 110}`} p={r(t, pasos[i + 1].at - 0.3, pasos[i + 1].at, IO) * (1 - r(t, fuera, fuera + 0.2))} w={1080} h={1920} ancho={7} color="#4A5263" style={{ left: 0, top: 0 }} />}
        </React.Fragment>
      ))}
      {/* tú tienes que saber qué hay dentro */}
      <E x={540} y={1080} t={t} at={T.por} entra="zoom" dist={0} dur={0.5}>
        <div style={{ transform: `scale(${respira(t, 0, 0.03)}) rotate(${Math.sin(t * 2) * 3}deg)` }}>
          <Gafas s={480} t={t} mira={{ x: Math.sin(t * 1.5) * 0.6, y: 0.3 }} />
        </div>
      </E>
      <Titular palabras={[{ w: "TÚ", at: T.tu, acento: true }, { w: "TIENES", at: T.tu + 0.2 }, { w: "QUE", at: T.saber - 0.2 }, { w: "SABER", at: T.saber }]} x={540} y={1360} t={t} size={54} />
      <Titular palabras={[{ w: "QUÉ", at: T.quehay }, { w: "HAY", at: T.quehay + 0.2 }, { w: "DENTRO", at: T.dentro2, acento: true }]} x={540} y={1470} t={t} size={76} />
    </Escena>
  );
};

export const eventosResumen15 = (L: Linea): Evento[] => {
  const T = tRs(L);
  return [
    lib(VA + "Golpe 02.wav", T.resumen + 0.15, 0.36, "EN RESUMEN"),
    lib(CL + "Click 02.wav", T.lee, 0.3, "1 · lee el título"),
    lib(UIx + "Ventana 08.wav", T.abre + 0.1, 0.3, "2 · abre la receta"),
    lib(VA + "Sci-fi 05.wav", T.ejecuta, 0.24, "3 · ejecuta"),
    lib(W1 + "Woosh rapido 37.wav", T.por, 0.24, "entran las gafas"),
    lib(DE + "Destello 06.wav", T.dentro2, 0.3, "QUÉ HAY DENTRO"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CTA: la comanda del comentario → link de la bio → auditoría
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AU = "auditoria";
const tA = (L: Linea, ep: EpisodioMaster) => ({
  ini: L.ini(AU), quieres: L.en(AU, "Quieres"), esquemas: L.en(AU, "esquemas"), comenta: L.en(AU, "Comenta"), clave: L.en(AU, ep.cta.palabra_clave), finClave: L.finDe(AU, ep.cta.palabra_clave),
  respondo: L.en(AU, "respondo"), enlace: L.en(AU, "enlace."), lo: L.en(AU, "Lo tienes"), siempre: L.en(AU, "siempre"), link: L.en(AU, "link"), bio: L.en(AU, "bio."),
  ysi: L.en(AU, "Y si"), negocio: L.en(AU, "negocio,"), preparamos: L.en(AU, "preparamos"), auditoria: L.en(AU, "auditoría", 1), optimizar: L.en(AU, "optimizar"), procesos: L.en(AU, "procesos."), fin: L.fin(AU),
});

export const Cta15: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tA(L, ep);
  const clave = ep.cta.palabra_clave;
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1080, z: 1.0 },
    { t: T.lo - 0.2, x: 540, y: 2220, z: 1.0, d: 0.7 },
    { t: T.ysi - 0.15, x: 540, y: 3340, z: 1.0, d: 0.7 },
  ];
  const escrito = "COMENTA:".length + Math.round(clamp01((t - T.clave) / Math.max(0.3, T.finClave - T.clave)) * clave.length);
  const pulsa = T.bio - 0.05;
  const dedo = r(t, T.link - 0.35, pulsa, IO);
  const hund = Math.sin(r(t, pulsa, pulsa + 0.25) * Math.PI);
  const sale = r(t, T.comenta - 0.1, T.comenta + 0.4, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "¿QUIERES", at: T.quieres }, { w: "LOS", at: T.quieres + 0.3 }]} x={540} y={710} t={t} size={70} out={T.lo + 0.2} sale="arriba" />
      <Titular palabras={[{ w: "ESQUEMAS?", at: T.esquemas, acento: true }]} x={540} y={810} t={t} size={92} out={T.lo + 0.2} sale="arriba" />
      <E x={540 - 340 * sale} y={1120 - 60 * sale} t={t} at={T.esquemas - 0.1} out={T.lo + 0.3} entra="zoom" sale="fade" dist={0} dur={0.45}>
        <div style={{ transform: `scale(${1 - 0.45 * sale}) rotate(${-6 + Math.sin(t * 2) * 3}deg)` }}>
          <Recurso s={300} tipo="esquema" />
        </div>
      </E>
      {/* la comanda del comentario */}
      <E x={600} y={1110} t={t} at={T.comenta - 0.1} out={T.lo + 0.3} entra="abajo" sale="fade" dist={300} rot={3}>
        <Comanda w={460} titulo="COMENTARIO" lineas={["COMENTA:", clave]} n={escrito} />
      </E>
      <E x={540} y={1420} t={t} at={T.respondo - 0.1} out={T.lo + 0.35} entra="izq" sale="fade" dist={400}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 26px 16px 16px", borderRadius: 30, background: CREMA, border: `5px solid ${INK}`, boxShadow: "6px 9px 0 rgba(0,0,0,0.45)" }}>
          <LogoImg ep={ep} id="aigencyx" s={72} ficha />
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: INK }}>¡Hecho! Lo tienes en el link de mi bio</div>
          <div style={{ transform: `scale(${r(t, T.enlace, T.enlace + 0.35, BACK)})` }}>
            <Enlace s={60} />
          </div>
        </div>
      </E>
      {/* siempre en el link de la bio */}
      <Titular palabras={[{ w: "SIEMPRE", at: T.siempre }, { w: "EN", at: T.siempre + 0.25 }, { w: "EL", at: T.link - 0.15 }]} x={540} y={1930} t={t} size={60} />
      <Titular palabras={[{ w: "LINK", at: T.link, acento: true }, { w: "DE", at: T.link + 0.15 }, { w: "MI", at: T.bio - 0.15 }, { w: "BIO", at: T.bio, acento: true }]} x={540} y={2030} t={t} size={72} />
      <E x={540} y={2260} t={t} at={T.lo - 0.1} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "26px 44px", borderRadius: 999, background: t > pulsa ? C.acento : "#1B202B", border: `5px solid ${C.acento}`, transform: `scale(${1 - 0.05 * hund})`, boxShadow: t > pulsa ? "0 0 60px rgba(217,119,87,0.5)" : "none" }}>
          <Enlace s={70} />
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 42, color: t > pulsa ? INK : C.texto }}>Esquemas · Mini auditoría</div>
        </div>
      </E>
      <E x={540} y={2440} t={t} at={T.lo} entra="arriba" dist={100}>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 32, color: C.gris }}>{ep.handle} · link en la bio</div>
      </E>
      {t > T.link - 0.4 && t < T.ysi + 0.3 && (
        <div style={{ position: "absolute", left: 660 + 240 * (1 - dedo), top: 2290 + 260 * (1 - dedo) + 14 * hund, opacity: Math.min(1, (t - T.link + 0.4) * 4) * (1 - r(t, T.ysi - 0.1, T.ysi + 0.3)) }}>
          <Dedo s={130} />
        </div>
      )}
      {/* si tienes un negocio: auditoría */}
      <E x={300} y={3150} t={t} at={T.negocio - 0.15} entra="der" dist={300} rot={-3}>
        <Fachada w={330} nombre="TU NEGOCIO" toldo={CORAL} t={t} />
      </E>
      <E x={800} y={3130} t={t} at={T.preparamos - 0.05} entra="izq" dist={300}>
        <div style={{ position: "relative" }}>
          <Comanda w={300} titulo="AUDITORÍA" lineas={["Procesos ✓", "Horas ✓", "Mejoras ✓"]} n={Math.round(30 * r(t, T.preparamos, T.optimizar + 0.4))} />
        </div>
      </E>
      <E x={540} y={3460} t={t} at={T.auditoria - 0.05} entra="abajo" dist={200} dur={0.4}>
        <Sello14 texto="AUDITORÍA PARA TU NEGOCIO" size={44} rot={-3} relleno />
      </E>
      <E x={880} y={3620} t={t} at={T.optimizar - 0.1} entra="zoom" dist={0} dur={0.4}>
        <Engranajes s={170} t={t * 2} />
      </E>
      <Titular palabras={[{ w: "OPTIMIZA", at: T.optimizar }, { w: "TUS", at: T.procesos - 0.2 }]} x={440} y={3610} t={t} size={60} />
      <Titular palabras={[{ w: "PROCESOS", at: T.procesos, acento: true }]} x={440} y={3700} t={t} size={70} />
    </Escena>
  );
};

export const eventosCta15 = (L: Linea, ep: EpisodioMaster): Evento[] => {
  const T = tA(L, ep);
  return [
    lib(CL + "Click suave 06.wav", T.quieres, 0.3, "¿QUIERES LOS ESQUEMAS?"),
    lib(DE + "Destello 08.wav", T.esquemas, 0.28, "el esquema"),
    lib(W1 + "Woosh rapido 25.wav", T.comenta, 0.22, "sale la comanda del comentario"),
    lib(CL + "Type Digital SFX.wav", T.clave, 0.3, "se escribe AUDITORIA", T.finClave - T.clave + 0.1),
    lib(DE + "Notificacion digital 09.wav", T.respondo, 0.3, "llega la respuesta"),
    lib(ZO + "Woosh largo 08.wav", T.lo + 0.15, 0.25, "cámara baja al link de la bio"),
    lib(UIx + "Hover 05.wav", T.bio - 0.05, 0.4, "el dedo toca el link"),
    lib(ZO + "Woosh largo 01.wav", T.ysi + 0.2, 0.25, "cámara baja a la auditoría"),
    lib(UIx + "Ventana 30.wav", T.negocio, 0.28, "tu negocio"),
    lib(CL + "8-bit Game digital typing.wav", T.preparamos, 0.2, "se rellena la comanda de la auditoría", 1.2),
    lib(VA + "Golpe 12.wav", T.auditoria + 0.2, 0.38, "sello AUDITORÍA PARA TU NEGOCIO"),
    lib(VA + "Sci-fi 10.wav", T.optimizar, 0.24, "engranajes"),
    lib(CL + "Tick 10.wav", T.procesos, 0.32, "PROCESOS"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE: el recetario en blanco del EP.16 → Seguir
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tAv = (L: Linea) => ({
  en: L.ini(AV), siguiente: L.en(AV, "siguiente"), episodio: L.en(AV, "episodio,"), creamos: L.en(AV, "creamos"), skill: L.en(AV, "skill"), cero: L.en(AV, "cero"), negocio: L.en(AV, "negocio."),
  segura: L.en(AV, "segura,"), claro: L.en(AV, "claro."), sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV),
});

export const Avance15: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tAv(L);
  const sig = ep.siguiente_episodio;
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1080, z: 1.0 }];
  const sale = T.sigueme - 0.1;
  const escribe = r(t, T.creamos, T.negocio + 0.3);
  const pulsa = T.sigueme + 0.5;
  const hund = Math.sin(r(t, pulsa - 0.05, pulsa + 0.2) * Math.PI) * 0.08;
  const siguiendo = t > pulsa + 0.1;
  const tm = tiembla(t, T.segura, T.segura + 0.4, 6);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "EP.", at: T.siguiente }, { w: String(sig), at: T.episodio, acento: true }]} x={540} y={720} t={t} size={100} out={sale} sale="arriba" gap={6} />
      <E x={540} y={850} t={t} at={T.creamos - 0.05} out={sale} entra="izq" sale="arriba" dist={400}>
        <div style={{ padding: "14px 34px", borderRadius: 999, background: C.acento, border: `4px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 50, color: INK }}>{tildes(ep.avance?.titulo ?? "")}</div>
      </E>
      {/* el recetario en blanco que se va escribiendo */}
      <E x={540 + tm.x} y={1150 + tm.y} t={t} at={T.en + 0.1} out={sale} entra="arriba" sale="arriba" dist={300}>
        <div style={{ position: "relative", transform: `rotate(${-2 + Math.sin(t * 1.4)}deg)` }}>
          <Recetario s={330} t={t} abre={r(t, T.en + 0.3, T.creamos, OUT)} titulo="MI SKILL" color={CREMA} lineas={escribe} receta={["", "", "", "", ""]} />
          {escribe > 0 && escribe < 1 && (
            <div style={{ position: "absolute", left: 330 + 40 + 220 * ((escribe * 5) % 1), top: 30 + Math.floor(escribe * 5) * 40 - 110 }}>
              <Lapiz s={130} />
            </div>
          )}
          <div style={{ position: "absolute", right: -40, top: -60, transform: `scale(${r(t, T.segura - 0.05, T.segura + 0.3, BACK)}) rotate(12deg)` }}>
            <Escudo s={170} t={t} />
          </div>
        </div>
      </E>
      <E x={290} y={1420} t={t} at={T.cero - 0.1} out={sale} entra="der" sale="arriba" dist={200} rot={-4}>
        <Chip texto="DESDE CERO" s={34} relleno />
      </E>
      <E x={750} y={1420} t={t} at={T.negocio - 0.1} out={sale} entra="izq" sale="arriba" dist={200} rot={3}>
        <Chip texto="PARA TU NEGOCIO" s={30} />
      </E>
      <E x={540} y={1540} t={t} at={T.segura - 0.05} out={sale} entra="abajo" sale="arriba" dist={200} dur={0.4}>
        <Sello14 texto="Y SEGURA" size={52} rot={-4} relleno />
      </E>
      {/* seguir */}
      <E x={540} y={1100} t={t} at={T.sigueme - 0.1} entra="arriba" dist={300}>
        <div style={{ width: 640, padding: "40px 40px 44px", borderRadius: 44, background: "#141821", border: "4px solid #2A3140", boxShadow: "0 30px 70px rgba(0,0,0,0.55)", display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          <div style={{ width: 180, height: 180, borderRadius: "50%", padding: 8, background: `conic-gradient(${C.acento}, #F4C152, ${C.acento})` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: C.fondo, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <LogoImg ep={ep} id="aigencyx" s={140} />
            </div>
          </div>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 46, color: C.texto }}>{ep.handle}</div>
          <div style={{ width: 400, height: 104, borderRadius: 999, transform: `scale(${1 - hund})`, background: siguiendo ? "#1B202B" : C.acento, border: `4px solid ${C.acento}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: UI, fontWeight: 800, fontSize: 46, color: siguiendo ? C.texto : INK }}>
            {siguiendo ? "Siguiendo" : "Seguir"}
            {siguiendo && <Pegatina s={44} tipo="check" p={r(t, pulsa + 0.1, pulsa + 0.4)} />}
          </div>
        </div>
      </E>
      {t > pulsa - 0.6 && t < pulsa + 0.8 && (
        <div style={{ position: "absolute", left: 640 + 220 * (1 - r(t, pulsa - 0.6, pulsa - 0.05, IO)), top: 1290 + 280 * (1 - r(t, pulsa - 0.6, pulsa - 0.05, IO)) + 10 * Math.sin(r(t, pulsa - 0.05, pulsa + 0.2) * Math.PI), opacity: 1 - r(t, pulsa + 0.4, pulsa + 0.8) }}>
          <Dedo s={120} />
        </div>
      )}
      {[[-330, -150, 70], [330, -120, 56], [320, 220, 64]].map(([dx, dy, s], i) => (
        <E key={i} x={540 + dx} y={1100 + dy} t={t} at={pulsa + 0.1 + i * 0.08} entra="zoom" dist={0} dur={0.35} rot={(t - pulsa) * 70 * (i % 2 ? 1 : -1)}>
          <Chispa s={s} />
        </E>
      ))}
    </Escena>
  );
};

export const eventosAvance15 = (L: Linea): Evento[] => {
  const T = tAv(L);
  return [
    lib(CL + "Tick 06.wav", T.episodio, 0.3, "EP.16"),
    lib(UIx + "Ventana 31.wav", T.creamos, 0.3, "CREAMOS UNA SKILL"),
    lib(CL + "06572 marker drawing on paper-full.wav", T.creamos + 0.2, 0.22, "el lápiz escribe la skill", 1.6),
    lib(VA + "Golpe 01.wav", T.segura + 0.15, 0.38, "Y SEGURA: escudo"),
    lib(UIx + "Ventana 12.wav", T.sigueme, 0.3, "aparece el perfil"),
    lib(UIx + "Switch 07.wav", T.sigueme + 0.5, 0.4, "pulsa Seguir"),
    lib(DE + "Destello 13.wav", T.sigueme + 0.65, 0.26, "chispas: siguiendo"),
  ];
};
