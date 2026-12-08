/**
 * EP.17 · la defensa: ep17_dato (Snyk: casi 4.000 skills, más de un tercio con fallos, 76 maliciosas; mercados
 * abiertos, no oficiales), ep17_habitos (gafas + tres sellos sobre la ficha), ep17_lucia (qué hizo y las 72 horas de
 * la AEPD, con sus excepciones), ep17_resumen y ep17_avance (EP.18 · tus llaves).
 */
import React from "react";
import { Bicho, Candado, CasaRural, Chispa, DocSkill, Dedo, Felpudo, Gafas, INK, Llave, Pegatina, ROJO, VERDE } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, r, tildes } from "../../componentes/Mov";
import { C, MONO, UI } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, LogoImg, UIx, VA, W1 } from "../ep15/comun15";
import { CORAL, CREMA, Tit } from "../ep16/comun16";
import { FichaMercado } from "./comun17";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// EL DATO
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const DA = "dato";
const tD = (L: Linea) => ({
  exagero: L.ini(DA), febrero: L.en(DA, "febrero"), snyk: L.en(DA, "Snyk"), analizo: L.en(DA, "analizó"), cuatromil: L.en(DA, "4.000"), mercados: L.en(DA, "mercados"),
  tercio: L.en(DA, "tercio"), fallo: L.en(DA, "fallo"), n76: L.en(DA, "76"), maliciosas: L.en(DA, "maliciosas"), ojo: L.en(DA, "Ojo:"), abiertos: L.en(DA, "abiertos,"),
  oficiales: L.en(DA, "oficiales"), anthropic: L.en(DA, "Anthropic."), fin: L.fin(DA),
});

export const Dato17: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tD(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.ojo - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }];
  const cuenta = Math.round(3984 * r(t, T.analizo - 0.2, T.mercados, IO));
  const tercio = r(t, T.tercio - 0.1, T.fallo + 0.5, IO);
  // 100 puntos = muestra; 37 se vuelven rojos (36,82 %)
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "¿EXAGERO?", at: T.exagero, acento: true }]} x={540} y={720} t={t} size={90} />
      <E x={540} y={850} t={t} at={T.snyk - 0.1} entra="arriba" dist={150}>
        <div style={{ padding: "8px 22px", borderRadius: 999, background: "#161A22", border: "3px solid #2A3140", fontFamily: UI, fontWeight: 700, fontSize: 28, color: C.gris }}>Snyk · estudio ToxicSkills · febrero 2026</div>
      </E>
      <E x={540} y={1000} t={t} at={T.analizo - 0.1} entra="zoom" dist={0} dur={0.4}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 130, color: C.texto, fontVariantNumeric: "tabular-nums" }}>{cuenta >= 1000 ? `${Math.floor(cuenta / 1000)}.${String(cuenta % 1000).padStart(3, "0")}` : cuenta}</div>
          <Tit s={44} color={C.gris}>SKILLS</Tit>
        </div>
      </E>
      <div style={{ position: "absolute", left: 140, top: 1110, width: 800, display: "flex", flexWrap: "wrap", gap: 10, opacity: r(t, T.mercados - 0.2, T.mercados + 0.2) }}>
        {Array.from({ length: 100 }).map((_, i) => {
          const malo = i < 37 && i / 37 < tercio;
          const malicioso = i < 2 && t > T.n76;
          return <div key={i} style={{ width: 70, height: 30, borderRadius: 8, background: malicioso ? "#000" : malo ? ROJO : "#2A3140", border: malicioso ? `3px solid ${ROJO}` : "none", transform: `scale(${malo ? 1 + 0.15 * golpe(t, T.tercio + i * 0.01, T.tercio + 0.3 + i * 0.01) : 1})` }} />;
        })}
      </div>
      <E x={540} y={1560} t={t} at={T.tercio - 0.1} entra="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Tit s={46} color={ROJO}>+1/3 CON FALLOS</Tit>
          <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: r(t, T.n76 - 0.1, T.n76 + 0.2), transform: `scale(${0.7 + 0.3 * r(t, T.n76 - 0.1, T.n76 + 0.3, BACK)})` }}>
            <Bicho s={70} t={t} />
            <Tit s={46}>76 MALICIOSAS</Tit>
          </div>
        </div>
      </E>
      {/* ojo: mercados abiertos */}
      <E x={540} y={1900} t={t} at={T.ojo - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="OJO" size={60} rot={-4} relleno />
      </E>
      <E x={290} y={2260} t={t} at={T.abiertos - 0.2} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "24px 30px", borderRadius: 26, background: "#1A0E10", border: `5px solid ${ROJO}` }}>
          <div style={{ fontSize: 0 }}><Bicho s={110} t={t} /></div>
          <Tit s={32} color={ROJO}>MERCADOS ABIERTOS</Tit>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: C.gris }}>cualquiera publica</div>
        </div>
      </E>
      <E x={770} y={2260} t={t} at={T.oficiales - 0.2} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "24px 30px", borderRadius: 26, background: "#161A22", border: `5px solid ${VERDE}` }}>
          <LogoImg ep={ep} id="anthropic" s={110} ficha />
          <Tit s={32} color={VERDE}>NO ERAN OFICIALES</Tit>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: C.gris }}>de Anthropic</div>
        </div>
      </E>
    </Escena>
  );
};

export const eventosDato17 = (L: Linea): Evento[] => {
  const T = tD(L);
  return [
    lib(VA + "Error y pregunta 06.wav", T.exagero, 0.28, "¿exagero?"),
    lib(VA + "106 Counter_9.wav", T.analizo - 0.2, 0.2, "contador de skills", T.mercados - T.analizo + 0.2),
    lib(CL + "Pop up SFX.wav", T.mercados, 0.26, "la muestra"),
    lib(VA + "Sci-fi 03.wav", T.tercio, 0.24, "un tercio en rojo", 1.0),
    lib(VA + "Golpe 10.wav", T.n76, 0.36, "76 maliciosas"),
    lib(W1 + "Woosh rapido 17.wav", T.ojo - 0.25, 0.28, "baja: ojo"),
    lib(VA + "Golpe 06.wav", T.ojo, 0.3, "sello ojo"),
    lib(DE + "Destello 05.wav", T.oficiales, 0.28, "no oficiales"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// GAFAS + TRES HÁBITOS (tres sellos sobre la ficha del mercado)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const GA = "gafas";
const H1 = "h1";
const H2 = "h2";
const H3 = "h3";
const tH = (L: Linea) => ({
  gafas: L.ini(GA), seguridad: L.en(GA, "seguridad."), tres: L.en(GA, "Tres"), habitos: L.en(GA, "hábitos."),
  uno: L.ini(H1), antes: L.en(H1, "Antes"), abre: L.en(H1, "abre"), skillmd: L.en(H1, "SKILL.md"), scripts: L.en(H1, "scripts."), pidele: L.en(H1, "pídele"),
  explique: L.en(H1, "explique"), archivo: L.en(H1, "archivo."), fallar: L.en(H1, "fallar"), invisible: L.en(H1, "invisible:"), cuadra: L.en(H1, "cuadra,"), instales: L.en(H1, "instales."),
  dos: L.ini(H2), fuentes: L.en(H2, "fuentes"), anthropic: L.en(H2, "Anthropic"), escribes: L.en(H2, "escribes"), cinco: L.en(H2, "5"), miles: L.en(H2, "miles"), nada: L.en(H2, "nada"), dentro: L.en(H2, "dentro."),
  tres3: L.ini(H3), desconfia: L.en(H3, "Desconfía"), todo: L.en(H3, "todo."), resenas: L.en(H3, "reseñas."), borrala: L.en(H3, "bórrala,"), bloqueala: L.en(H3, "bloquéala"),
  permisos: L.en(H3, "permisos"), denegar: L.en(H3, "denegar."), fin: L.fin(H3),
});

export const Habitos17: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tH(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.uno - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 },
    { t: T.dos - 0.3, x: 1700, y: 2300, z: 1.0, d: 0.55 },
    { t: T.tres3 - 0.3, x: 1700, y: 3450, z: 1.0, d: 0.55 },
    { t: T.denegar - 0.6, x: 1700, y: 3500, z: 1.06, d: 0.5 },
  ];
  const caen = r(t, T.gafas - 0.15, T.seguridad + 0.1, IN);
  const lee = r(t, T.abre - 0.1, T.archivo + 0.3, (x) => x);
  return (
    <Escena t={t} tomas={tomas}>
      {/* las gafas caen a cámara */}
      <div style={{ position: "absolute", left: 540, top: 1050 - 900 * (1 - caen), width: 0, height: 0 }}>
        <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${1 + 0.15 * golpe(t, T.seguridad, T.seguridad + 0.3)}) rotate(${(1 - caen) * -40 + Math.sin(t * 2) * 3}deg)` }}>
          <Gafas s={460} t={t} mira={{ x: Math.sin(t * 1.5) * 0.6, y: 0.2 }} />
        </div>
      </div>
      <Titular palabras={[{ w: "GAFAS", at: T.gafas }, { w: "DE", at: T.seguridad - 0.15 }, { w: "SEGURIDAD", at: T.seguridad, acento: true }]} x={540} y={1360} t={t} size={70} out={T.uno - 0.2} sale="arriba" />
      <E x={540} y={1500} t={t} at={T.tres - 0.1} out={T.uno - 0.2} entra="arriba" sale="arriba" dist={120}>
        <Tit s={44} color={C.gris}>3 HÁBITOS</Tit>
      </E>

      {/* ── 1 · léela antes ── */}
      <E x={540} y={1880} t={t} at={T.uno - 0.1} out={T.dos} entra="izq" sale="izq" dist={400}>
        <Sello14 texto="1 · LÉELA ANTES DE INSTALAR" size={44} rot={-3} relleno />
      </E>
      <E x={260} y={2240} t={t} at={T.skillmd - 0.2} entra="der" dist={300}>
        <div style={{ position: "relative" }}>
          <DocSkill s={280} t={t} lineas={1} />
          <div style={{ position: "absolute", left: 30, top: 60 + 150 * lee }}><Gafas s={150} t={t} mira={{ x: Math.sin(t * 6) * 0.9, y: 0.5 }} /></div>
        </div>
      </E>
      <E x={260} y={2490} t={t} at={T.scripts - 0.1} entra="arriba" dist={120}>
        <div style={{ display: "flex", gap: 10 }}>
          {["configurar.sh", "ayuda.py"].map((n) => <div key={n} style={{ padding: "6px 14px", borderRadius: 10, background: "#14161C", border: "3px solid #2A3140", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.texto }}>{n}</div>)}
        </div>
      </E>
      <E x={780} y={2200} t={t} at={T.pidele - 0.15} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <LogoImg ep={ep} id="claude" s={110} ficha />
          <div style={{ padding: "12px 20px", borderRadius: 18, background: CREMA, border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 26, color: INK, whiteSpace: "nowrap" }}>¿Qué hace cada archivo?</div>
        </div>
      </E>
      <E x={780} y={2440} t={t} at={T.fallar - 0.1} entra="arriba" dist={150}>
        <div style={{ padding: "10px 20px", borderRadius: 14, background: "#2A2210", border: "4px solid #F4C152", fontFamily: FT, fontWeight: 800, fontSize: 26, color: "#F4C152" }}>{tildes("TAMBIÉN PUEDE FALLAR")}</div>
      </E>
      <E x={540} y={2700} t={t} at={T.cuadra - 0.1} entra="zoom" dist={0} dur={0.3}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 26px", borderRadius: 20, background: "#161A22", border: `4px solid ${ROJO}` }}>
          <Pegatina s={60} tipo="cruz" p={r(t, T.instales - 0.1, T.instales + 0.2)} />
          <Tit s={36}>¿NO TE CUADRA? NO LA INSTALES</Tit>
        </div>
      </E>

      {/* ── 2 · fuentes fiables ── */}
      <E x={1700} y={1880} t={t} at={T.dos - 0.1} entra="izq" dist={400}>
        <Sello14 texto="2 · SOLO FUENTES FIABLES" size={44} rot={3} relleno />
      </E>
      <E x={1460} y={2200} t={t} at={T.anthropic - 0.2} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <LogoImg ep={ep} id="anthropic" s={120} ficha />
          <Tit s={30} color={VERDE}>DE ANTHROPIC</Tit>
        </div>
      </E>
      <E x={1940} y={2200} t={t} at={T.escribes - 0.2} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <DocSkill s={120} t={t} titulo="la-mía" />
          <Tit s={30} color={VERDE}>LAS TUYAS</Tit>
        </div>
      </E>
      <E x={1700} y={2560} t={t} at={T.cinco - 0.2} out={T.tres3} entra="arriba" sale="arriba" dist={200}>
        <div style={{ position: "relative" }}>
          <div style={{ transform: "scale(0.8)" }}><FichaMercado w={600} t={t} nombre="resenas-pr0" letra={10} /></div>
          <div style={{ position: "absolute", left: -20, right: -20, top: "45%", height: 12, borderRadius: 6, background: ROJO, transformOrigin: "0 50%", transform: `rotate(-8deg) scaleX(${r(t, T.nada - 0.1, T.nada + 0.3, IO)})` }} />
        </div>
      </E>
      <E x={1700} y={2880} t={t} at={T.nada - 0.05} out={T.tres3} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Tit s={34} color={ROJO}>★★★★★ ≠ SEGURA</Tit>
      </E>

      {/* ── 3 · desconfía de «actívate en todo» ── */}
      <E x={1700} y={3030} t={t} at={T.tres3 - 0.1} entra="izq" dist={400}>
        <Sello14 texto="3 · DESCONFÍA DE «EN TODO»" size={42} rot={-3} relleno />
      </E>
      <E x={1700} y={3260} t={t} at={T.desconfia - 0.1} entra="arriba" dist={200}>
        <div style={{ width: 880, padding: "16px 24px", borderRadius: 20, background: "#14161C", border: "4px solid #2A3140", fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.texto, whiteSpace: "normal", boxSizing: "border-box" }}>
          description: … <span style={{ color: ROJO }}>siempre</span>, en <span style={{ color: ROJO }}>todo</span> lo que hagas…
        </div>
      </E>
      <E x={1700} y={3420} t={t} at={T.resenas - 0.4} entra="arriba" dist={150}>
        <Tit s={36} color={C.acento}>UNA DE RESEÑAS HABLA DE RESEÑAS</Tit>
      </E>
      <E x={1450} y={3700} t={t} at={T.borrala - 0.15} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ position: "relative", transform: `translateY(${120 * r(t, T.borrala, T.borrala + 0.5, IN)}px) rotate(${30 * r(t, T.borrala, T.borrala + 0.5)}deg)`, opacity: 1 - 0.6 * r(t, T.borrala + 0.3, T.borrala + 0.6) }}>
            <DocSkill s={130} t={t} titulo="resenas-pr0" />
          </div>
          <Papelera />
          <Tit s={28}>{"BÓRRALA"}</Tit>
        </div>
      </E>
      <E x={1960} y={3700} t={t} at={T.bloqueala - 0.15} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Candado s={110} cierra={r(t, T.bloqueala, T.bloqueala + 0.4)} />
          <div style={{ padding: "10px 16px", borderRadius: 14, background: "#14161C", border: `4px solid ${CORAL}`, fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.texto }}>deny: Skill(resenas-pr0)</div>
          <Tit s={28}>{"O BLOQUÉALA"}</Tit>
        </div>
      </E>
      <Flash t={t} at={T.seguridad} dur={0.3} fuerza={0.35} />
    </Escena>
  );
};

const Papelera: React.FC = () => (
  <svg width={120} height={120} viewBox="0 0 100 100">
    <path d="M22 30 H78 L72 92 H28 Z" fill="#5E6B7E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M16 24 H84 M40 24 V14 H60 V24" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M40 42 V80 M50 42 V80 M60 42 V80" stroke={INK} strokeWidth={4} />
  </svg>
);

export const eventosHabitos17 = (L: Linea): Evento[] => {
  const T = tH(L);
  return [
    lib(UIx + "Hover 05.wav", T.gafas - 0.1, 0.3, "caen las gafas"),
    lib(VA + "Golpe 13.wav", T.seguridad, 0.4, "gafas de seguridad"),
    lib(W1 + "Woosh rapido 19.wav", T.uno - 0.25, 0.28, "hábito 1"),
    lib(VA + "Golpe 04.wav", T.uno, 0.3, "sello 1"),
    lib(UIx + "Scroll 01.wav", T.abre, 0.26, "las gafas leen"),
    lib(UIx + "Ventana 21.wav", T.pidele, 0.26, "pregúntale a Claude"),
    lib(VA + "Error y pregunta 04.wav", T.fallar, 0.26, "también puede fallar"),
    lib(VA + "Golpe 12.wav", T.instales, 0.3, "no la instales"),
    lib(W1 + "Woosh rapido 31.wav", T.dos - 0.25, 0.28, "hábito 2"),
    lib(VA + "Golpe 05.wav", T.dos, 0.3, "sello 2"),
    lib(DE + "Destello 09.wav", T.anthropic, 0.26, "fuentes fiables"),
    lib(CL + "Subrayado rotulador.wav", T.nada - 0.05, 0.3, "tachón de las estrellas", 0.6),
    lib(W1 + "Woosh rapido 36.wav", T.tres3 - 0.25, 0.28, "hábito 3"),
    lib(VA + "Golpe 09.wav", T.tres3, 0.3, "sello 3"),
    lib(UIx + "Scroll 03.wav", T.borrala, 0.28, "a la papelera"),
    lib(UIx + "Switch 05.wav", T.bloqueala + 0.1, 0.32, "candado"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ¿Y LUCÍA? Qué hizo + 72 horas (AEPD) con sus excepciones
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const LU = "lucia";
const tL = (L: Linea) => ({
  ini: L.ini(LU), borro: L.en(LU, "Borró"), cambio: L.en(LU, "cambió"), contrasenas: L.en(LU, "contraseñas"), filtraron: L.en(LU, "filtraron"), clientes: L.en(LU, "clientes,"),
  n72: L.en(LU, "72"), horas: L.en(LU, "horas"), agencia: L.en(LU, "Agencia"), datos: L.en(LU, "Datos."), salvo: L.en(LU, "Salvo"), riesgo: L.en(LU, "riesgo"),
  dificil: L.en(LU, "difícil"), lista: L.en(LU, "lista"), alto: L.en(LU, "alto,"), avisar2: L.en(LU, "avisar", 1), afectados: L.en(LU, "afectados."), fin: L.fin(LU),
});

export const Lucia17: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tL(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.filtraron - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }, { t: T.alto - 0.3, x: 540, y: 2380, z: 0.95, d: 0.5 }];
  const restan = Math.max(0, 72 - 5 * r(t, T.horas, T.fin, (x) => x));
  const balanza = r(t, T.dificil - 0.1, T.lista + 0.4, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "¿Y", at: T.ini }, { w: "LUCÍA?", at: T.ini + 0.2, acento: true }]} x={540} y={720} t={t} size={90} />
      <E x={300} y={1100} t={t} at={T.ini} entra="der" dist={300}>
        <CasaRural s={300} t={t} cara="recta" humo={0.6} />
      </E>
      {[
        { y: 960, txt: "BORRÓ LA SKILL", at: T.borro },
        { y: 1100, txt: "CAMBIÓ CONTRASEÑAS", at: T.contrasenas },
      ].map((c, i) => (
        <E key={i} x={760} y={c.y} t={t} at={c.at - 0.1} entra="izq" dist={300}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 22px", borderRadius: 18, background: "#161A22", border: "4px solid #2A3140", width: 460, boxSizing: "border-box" }}>
            <Pegatina s={50} tipo="check" p={r(t, c.at + 0.2, c.at + 0.5)} />
            <Tit s={28}>{c.txt}</Tit>
          </div>
        </E>
      ))}
      <E x={760} y={1260} t={t} at={T.contrasenas + 0.1} entra="zoom" dist={0} dur={0.3}>
        <div style={{ transform: `rotate(${360 * r(t, T.contrasenas + 0.1, T.contrasenas + 0.8, IO)}deg)` }}><Llave s={120} t={t} /></div>
      </E>
      {/* 72 horas */}
      <E x={540} y={1890} t={t} at={T.filtraron - 0.1} entra="arriba" dist={150}>
        <Tit s={42} color={ROJO}>SE FILTRARON DATOS DE CLIENTES</Tit>
      </E>
      <E x={540} y={2140} t={t} at={T.n72 - 0.15} entra="zoom" dist={0} dur={0.4}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, transform: `scale(${1 + 0.06 * Math.abs(Math.sin(t * 4))})` }}>
          <svg width={150} height={150} viewBox="-50 -50 100 100">
            <circle r={44} fill={CREMA} stroke={INK} strokeWidth={6} />
            <path d={`M0 0 L0 -32`} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 360})`} />
            <path d={`M0 0 L22 0`} stroke={CORAL} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 30})`} />
          </svg>
          <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 150, color: C.acento, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{Math.ceil(restan)}<span style={{ fontSize: 60 }}> H</span></div>
        </div>
      </E>
      <E x={540} y={2340} t={t} at={T.agencia - 0.1} entra="arriba" dist={150}>
        <div style={{ padding: "12px 26px", borderRadius: 18, background: "#161A22", border: `4px solid ${CORAL}`, fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.texto, textAlign: "center" }}>{tildes("AGENCIA ESPAÑOLA DE PROTECCIÓN DE DATOS")}</div>
      </E>
      {/* excepción: salvo que no haya riesgo */}
      <E x={300} y={2620} t={t} at={T.salvo - 0.1} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <Sello14 texto="SALVO SIN RIESGO" size={30} rot={-4} relleno />
          <svg width={240} height={130} viewBox="0 0 240 130">
            <path d="M120 20 V120 M70 120 H170" stroke={C.texto} strokeWidth={8} strokeLinecap="round" />
            <g transform={`rotate(${-18 + 36 * balanza} 120 26)`}>
              <path d="M20 26 H220" stroke={C.texto} strokeWidth={8} strokeLinecap="round" />
              <path d="M20 26 L0 76 H40 Z" fill="#5BB98C" stroke={INK} strokeWidth={4} />
              <path d="M220 26 L200 76 H240 Z" fill={ROJO} stroke={INK} strokeWidth={4} />
            </g>
          </svg>
        </div>
      </E>
      <E x={780} y={2620} t={t} at={T.lista - 0.2} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ width: 200, padding: 14, borderRadius: 14, background: "#FFFDF6", border: `4px solid ${INK}`, boxSizing: "border-box" }}>
            {["Ana · 6XX…", "Luis · @…", "Marta · 6XX…"].map((l) => <div key={l} style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, color: INK, lineHeight: 1.6 }}>{l}</div>)}
          </div>
          <Tit s={26} color={ROJO}>CON NOMBRES: HAY RIESGO</Tit>
        </div>
      </E>
      {/* riesgo alto: avisar a los afectados */}
      <E x={540} y={2880} t={t} at={T.alto - 0.1} entra="arriba" dist={150}>
        <Tit s={38} color={C.acento}>RIESGO ALTO → AVISA A LOS AFECTADOS</Tit>
      </E>
      {t > T.avisar2 &&
        [0, 1, 2, 3, 4].map((i) => {
          const k = r(t, T.avisar2 + i * 0.1, T.avisar2 + 0.6 + i * 0.1, OUT);
          return (
            <div key={i} style={{ position: "absolute", left: 540 + (i - 2) * 190 * k, top: 3010 - 30 * Math.sin(k * Math.PI), opacity: k, transform: `translate(-50%, -50%) rotate(${(i - 2) * 8}deg)` }}>
              <div style={{ width: 90, height: 64, borderRadius: 8, background: CREMA, border: `4px solid ${INK}`, position: "relative" }}>
                <svg width={90} height={64} viewBox="0 0 90 64" style={{ position: "absolute", left: -4, top: -4 }}><path d="M4 4 L45 36 L86 4" fill="none" stroke={INK} strokeWidth={4} /></svg>
              </div>
            </div>
          );
        })}
    </Escena>
  );
};

export const eventosLucia17 = (L: Linea): Evento[] => {
  const T = tL(L);
  return [
    lib(CL + "Click suave 01.wav", T.ini, 0.28, "¿y Lucía?"),
    lib(CL + "Tick 02.wav", T.borro + 0.2, 0.28, "borró"),
    lib(CL + "Tick 06.wav", T.contrasenas + 0.2, 0.28, "contraseñas"),
    lib(W1 + "Woosh rapido 40.wav", T.filtraron - 0.25, 0.28, "baja a las 72 horas"),
    lib(VA + "RELOJ.wav", T.n72, 0.24, "72 horas", 1.4),
    lib(VA + "Golpe 18.wav", T.horas, 0.34, "72"),
    lib(UIx + "Ventana 11.wav", T.agencia, 0.26, "AEPD"),
    lib(VA + "Golpe 15.wav", T.salvo, 0.3, "salvo"),
    lib(UIx + "Scroll 04.wav", T.dificil, 0.26, "la balanza"),
    lib(DE + "Notificacion digital 07.wav", T.avisar2 + 0.1, 0.28, "avisos a los afectados"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// RESUMEN: la skill entra con tus llaves
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RS = "resumen";
const tRs = (L: Linea) => ({ ini: L.ini(RS), skill: L.en(RS, "skill"), entra: L.en(RS, "entra"), llaves: L.en(RS, "llaves."), antes: L.en(RS, "Antes"), mira: L.en(RS, "mira"), hace: L.en(RS, "hace."), fin: L.fin(RS) });

export const Resumen17: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tRs(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.antes - 0.2, x: 540, y: 1100, z: 1.1, d: 0.5 }];
  const camina = r(t, T.entra - 0.2, T.llaves + 0.3, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "EN", at: T.ini }, { w: "RESUMEN", at: T.ini + 0.2, acento: true }]} x={540} y={720} t={t} size={80} />
      {/* puerta */}
      <E x={760} y={1150} t={t} at={T.ini} entra="izq" dist={300}>
        <div style={{ width: 260, height: 400, borderRadius: "130px 130px 14px 14px", background: "#9A6A42", border: `6px solid ${INK}`, position: "relative", boxShadow: "8px 12px 0 rgba(0,0,0,0.45)" }}>
          <div style={{ position: "absolute", right: 30, top: 210, width: 26, height: 26, borderRadius: 13, background: "#F4C152", border: `4px solid ${INK}` }} />
        </div>
      </E>
      <div style={{ position: "absolute", left: 200 + 460 * camina, top: 1180, width: 0, height: 0, opacity: r(t, T.skill - 0.2, T.skill) * (1 - r(t, T.llaves + 0.2, T.llaves + 0.5)) }}>
        <div style={{ position: "absolute", transform: `translate(-50%, -50%) translateY(${-Math.abs(Math.sin(t * 9)) * 20 * (camina < 1 ? 1 : 0)}px)`, display: "flex", alignItems: "center" }}>
          <DocSkill s={200} t={t} />
          <div style={{ marginLeft: -40, marginTop: 60, transform: `rotate(${Math.sin(t * 6) * 15}deg)` }}><Llave s={110} t={t} /></div>
        </div>
      </div>
      <E x={540} y={1500} t={t} at={T.llaves - 0.15} entra="arriba" dist={150}>
        <Tit s={40}>ENTRA CON TUS LLAVES</Tit>
      </E>
      <E x={540} y={1050} t={t} at={T.antes - 0.1} entra="zoom" dist={0} dur={0.35}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "26px 36px", borderRadius: 30, background: "rgba(11,13,18,0.94)", border: `5px solid ${CORAL}` }}>
          <Gafas s={160} t={t} mira={{ x: Math.sin(t * 3) * 0.7, y: 0.2 }} />
          <Tit s={46} color={C.acento}>ANTES, MIRA QUÉ HACE</Tit>
        </div>
      </E>
    </Escena>
  );
};

export const eventosResumen17 = (L: Linea): Evento[] => {
  const T = tRs(L);
  return [
    lib(CL + "Click suave 06.wav", T.ini, 0.28, "en resumen"),
    lib(UIx + "Hover 02.wav", T.entra, 0.28, "la skill camina"),
    lib(VA + "Golpe 14.wav", T.antes, 0.34, "mira qué hace"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE: EP.18 · tus llaves (el felpudo) → Seguir
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tV = (L: Linea) => ({ en: L.ini(AV), siguiente: L.en(AV, "siguiente"), guardas: L.en(AV, "guardas"), llaves: L.en(AV, "llaves."), no: L.en(AV, "no,"), codigo: L.en(AV, "código."), sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV) });

export const Avance17: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tV(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.sigueme - 0.25, x: 540, y: 1200, z: 1.05, d: 0.5 }];
  const levanta = r(t, T.llaves - 0.2, T.llaves + 0.4, IO);
  const pulsa = T.sigueme + 0.45;
  const siguiendo = t > pulsa + 0.1;
  const hund = 0.06 * golpe(t, pulsa, pulsa + 0.25);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={720} t={t} at={T.siguiente - 0.15} entra="zoom" dist={0} dur={0.35}>
        <Sello14 texto="EP.18 · TUS LLAVES" size={56} rot={-4} relleno />
      </E>
      <E x={540} y={1060} t={t} at={T.guardas - 0.2} entra="arriba" dist={300}>
        <Felpudo w={520} t={t} levanta={levanta}>
          <div style={{ transform: `rotate(-20deg) scale(${0.6 + 0.4 * levanta})` }}><Llave s={150} t={t} cara="o" /></div>
        </Felpudo>
      </E>
      <E x={540} y={1300} t={t} at={T.no - 0.1} entra="arriba" dist={120}>
        <Tit s={40} color={C.acento}>Y NO, NO ES EN EL CÓDIGO</Tit>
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
              <Chispa s={40} color={i % 2 ? CORAL : "#F4C152"} />
            </div>
          );
        })}
      <Flash t={t} at={pulsa} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosAvance17 = (L: Linea): Evento[] => {
  const T = tV(L);
  return [
    lib(VA + "Golpe 19.wav", T.siguiente, 0.32, "EP.18"),
    lib(UIx + "Ventana 22.wav", T.llaves - 0.1, 0.28, "se levanta el felpudo"),
    lib(UIx + "Hover 01.wav", T.sigueme + 0.1, 0.28, "el dedo va a Seguir"),
    lib(UIx + "Switch 07.wav", T.sigueme + 0.45, 0.4, "pulsa Seguir"),
  ];
};

