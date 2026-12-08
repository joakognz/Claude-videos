/**
 * EP.18 · cuerpo: ep18_llaves (llavero: web, app de reservas, bot; qué es una llave; entra como tú y gasta a tu
 * nombre), ep18_paso1 (.env: la línea se recorta y cae en la caja fuerte), ep18_paso2 (.gitignore = barrera; excepción:
 * ya subido → git rm --cached; historial), ep18_paso3 (.env.example), ep18_paso4 (revocar en la consola; borrar ≠
 * revocar), ep18_noticia (GitHub bloquea y Anthropic desactiva, con letra pequeña), ep18_extra (Read(./.env), mito del
 * .claudeignore, excepción del script y sandbox), ep18_repo (repositorio público + resumen) y ep18_avance (EP.19).
 */
import React from "react";
import { Barrera, CajaFuerte, Casco, Chispa, Dedo, Gafas, INK, Llave, Lupa, Medidor, Pegatina, ROJO, Tijeras, VERDE, Web, Movil } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, r, tildes } from "../../componentes/Mov";
import { C, MONO, UI } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, GL, LogoImg, UIx, VA, W1, ZO } from "../ep15/comun15";
import { CORAL, CREMA, Tit } from "../ep16/comun16";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);
const teclea = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * r(t, a, b, (x) => x)));
const ORO = "#F4C152";

/** Grupo que se desvanece (antes de que la cámara se mueva). */
const Capa: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) => (o <= 0.001 ? null : <div style={{ opacity: o }}>{children}</div>);
const fuera = (t: number, a: number) => 1 - r(t, a - 0.05, a + 0.25);

/** «PASO N» + título. */
const Paso: React.FC<{ t: number; n: number; at: number; titulo: string; out?: number; y?: number }> = ({ t, n, at, titulo, out, y = 720 }) => (
  <>
    <E x={540} y={y} t={t} at={at - 0.05} out={out} entra="zoom" sale="arriba" dist={0} dur={0.35}>
      <Sello14 texto={`PASO ${n}`} size={48} rot={-4} relleno />
    </E>
    <E x={540} y={y + 115} t={t} at={at + 0.25} out={out} entra="izq" sale="arriba" dist={300}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 76, color: C.acento }}>{titulo}</div>
    </E>
  </>
);

/** Editor recreado (oscuro) con líneas. */
const Editor: React.FC<{ w: number; titulo: string; lineas: React.ReactNode[]; logo?: React.ReactNode; fs?: number }> = ({ w, titulo, lineas, logo, fs = 30 }) => (
  <div style={{ width: w, borderRadius: 24, background: "#181B22", border: "4px solid #2A3140", overflow: "hidden", boxShadow: "10px 16px 0 rgba(0,0,0,0.45)", whiteSpace: "normal" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", background: "#11141A", borderBottom: "3px solid #2A3140" }}>
      {logo}
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: Math.round(fs * 0.9), color: "#C9CED8" }}>{titulo}</div>
    </div>
    <div style={{ padding: "14px 22px", fontFamily: MONO, fontWeight: 700, fontSize: fs, lineHeight: 1.7, color: "#C9CED8" }}>
      {lineas.map((l, i) => <div key={i} style={{ minHeight: fs * 1.7, whiteSpace: "nowrap" }}>{l}</div>)}
    </div>
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// LLAVES + QUÉ ES
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const LL = "llaves";
const QE = "quees";
const tL = (L: Linea) => ({
  si: L.ini(LL), tarde: L.en(LL, "tarde"), llaves: L.en(LL, "llaves."), web: L.en(LL, "web"), correo: L.en(LL, "correo."), app: L.en(LL, "app"), cobra: L.en(LL, "cobra."),
  bot: L.en(LL, "bot"), api: L.en(LL, "API"), cada: L.en(LL, "Cada"), clave: L.en(LL, "clave."),
  que: L.ini(QE), aqui: L.en(QE, "aquí?"), clave2: L.en(QE, "clave"), contrasena: L.en(QE, "contraseña"), token: L.en(QE, "token."), quien: L.en(QE, "Quien"),
  entra: L.en(QE, "entra"), fueras: L.en(QE, "fueras"), gasta: L.en(QE, "gasta"), nombre: L.en(QE, "nombre."), fin: L.fin(QE),
});

export const Llaves18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tL(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.que - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }];
  const junta = r(t, T.cada - 0.1, T.clave + 0.3, IO);
  const items = [
    { x: 190, txt: "WEB", sub: "formularios → correo", at: T.web, ico: <Web s={190} /> },
    { x: 540, txt: "RESERVAS", sub: "la app que cobra", at: T.app, ico: <Movil s={190} /> },
    { x: 890, txt: "BOT", sub: "con la API de Claude", at: T.bot, ico: <LogoImg ep={ep} id="claude" s={170} ficha /> },
  ];
  return (
    <Escena t={t} tomas={tomas}>
      <Capa o={fuera(t, T.que - 0.3)}>
        <Titular palabras={[{ w: "TARDE", at: T.tarde }, { w: "O", at: T.tarde + 0.3 }, { w: "TEMPRANO", at: T.tarde + 0.45 }]} x={540} y={720} t={t} size={66} />
        <Titular palabras={[{ w: "TENDRÁS", at: T.llaves - 0.4 }, { w: "LLAVES", at: T.llaves, acento: true }]} x={540} y={815} t={t} size={84} />
        {items.map((it, i) => {
          const p = r(t, it.at - 0.15, it.at + 0.3, BACK);
          const salta = golpe(t, it.at, it.at + 0.35);
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: it.x, top: 1110 - 30 * salta, width: 0, height: 0, opacity: Math.min(1, p * 2) }}>
                <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  {it.ico}
                  <Tit s={42}>{it.txt}</Tit>
                  <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 25, color: C.gris, whiteSpace: "nowrap" }}>{it.sub}</div>
                </div>
              </div>
              {/* cada una con su llave, que viaja al llavero */}
              {t > it.at + 0.2 && (
                <div style={{ position: "absolute", left: it.x + 70 + (540 - it.x - 70) * junta, top: 990 + (1440 - 990) * junta, transform: `translate(-50%, -50%) rotate(${-30 + 30 * junta + Math.sin(t * 4 + i) * 8}deg) scale(${r(t, it.at + 0.2, it.at + 0.5, BACK)})` }}>
                  <Llave s={120} t={t} cara="sonrisa" />
                </div>
              )}
            </React.Fragment>
          );
        })}
        {/* llavero */}
        <div style={{ position: "absolute", left: 540, top: 1380, width: 0, height: 0, opacity: r(t, T.cada - 0.1, T.cada + 0.2) }}>
          <div style={{ position: "absolute", left: -60, top: -60, width: 120, height: 120, borderRadius: "50%", border: `14px solid ${ORO}`, boxShadow: `0 0 ${30 + 15 * Math.sin(t * 5)}px ${ORO}` }} />
        </div>
        <E x={540} y={1565} t={t} at={T.clave - 0.2} entra="arriba" dist={150}>
          <Tit s={46} color={C.acento}>CADA UNA, CON SU CLAVE</Tit>
        </E>
      </Capa>
      {/* qué es una llave */}
      <Titular palabras={[{ w: "¿QUÉ", at: T.que }, { w: "ES", at: T.que + 0.2 }, { w: "UNA", at: T.que + 0.3 }, { w: "LLAVE?", at: T.aqui - 0.3, acento: true }]} x={540} y={1890} t={t} size={74} />
      {[
        { txt: "CLAVE DE API", at: T.clave2, rot: -6 },
        { txt: "CONTRASEÑA", at: T.contrasena, rot: 4 },
        { txt: "TOKEN", at: T.token, rot: -3 },
      ].map((e2, i) => (
        <E key={i} x={190 + i * 350} y={2120} t={t} at={e2.at - 0.1} entra="zoom" dist={0} dur={0.35}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, transform: `rotate(${e2.rot + Math.sin(t * 2 + i) * 3}deg)` }}>
            <Llave s={160} t={t} />
            <div style={{ padding: "10px 18px", borderRadius: 14, background: ORO, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 28, color: INK, whiteSpace: "nowrap", boxShadow: `6px 8px 0 ${INK}` }}>{tildes(e2.txt)}</div>
          </div>
        </E>
      ))}
      {/* entra como si fueras tú */}
      <E x={290} y={2560} t={t} at={T.quien - 0.1} entra="der" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{ position: "relative", width: 260, height: 286 }}>
            <svg width={260} height={286} viewBox="0 0 100 110">
              <circle cx={50} cy={32} r={22} fill="#20242C" stroke={INK} strokeWidth={4} />
              <path d="M10 108 C10 70 90 70 90 108 Z" fill="#20242C" stroke={INK} strokeWidth={4} />
              <circle cx={42 + 3 * Math.sin(t * 2)} cy={30} r={4} fill="#FFE9A8" /><circle cx={58 + 3 * Math.sin(t * 2)} cy={30} r={4} fill="#FFE9A8" />
            </svg>
            <div style={{ position: "absolute", left: 30, top: 190, padding: "6px 14px", borderRadius: 10, background: CREMA, border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 28, color: INK, whiteSpace: "nowrap", opacity: r(t, T.fueras - 0.1, T.fueras + 0.2), transform: "rotate(-4deg)" }}>Hola, soy «tú»</div>
          </div>
          <Tit s={36}>ENTRA COMO TÚ</Tit>
        </div>
      </E>
      <E x={790} y={2560} t={t} at={T.gasta - 0.15} entra="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <Medidor s={270} aguja={0.2 + 0.75 * r(t, T.gasta, T.nombre + 0.4, IO)} t={t} />
          <Tit s={34} color={ROJO}>Y GASTA A TU NOMBRE</Tit>
        </div>
      </E>
    </Escena>
  );
};

export const eventosLlaves18 = (L: Linea): Evento[] => {
  const T = tL(L);
  return [
    lib(CL + "Click suave 03.wav", T.tarde, 0.28, "tarde o temprano"),
    lib(VA + "Golpe 05.wav", T.web, 0.3, "web"),
    lib(VA + "Golpe 09.wav", T.app, 0.3, "app de reservas"),
    lib(VA + "Golpe 01.wav", T.bot, 0.3, "bot"),
    lib(UIx + "Scroll 02.wav", T.cada, 0.26, "las llaves al llavero"),
    lib(DE + "Destello 06.wav", T.clave, 0.28, "llavero"),
    lib(W1 + "Woosh rapido 16.wav", T.que - 0.25, 0.28, "baja: qué es una llave"),
    lib(CL + "Pop up SFX.wav", T.clave2, 0.26, "clave de API"),
    lib(CL + "Tick 04.wav", T.contrasena, 0.28, "contraseña"),
    lib(CL + "Tick 08.wav", T.token, 0.28, "token"),
    lib(GL + "Glitch 02.wav", T.quien, 0.28, "la silueta"),
    lib(VA + "106 Counter_9.wav", T.gasta, 0.18, "el gasto sube", 1.2),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 1 · .env
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P1 = "paso1";
const t1 = (L: Linea) => ({ paso: L.ini(P1), env: L.en(P1, ".env."), saca: L.en(P1, "Saca"), aparte: L.en(P1, "aparte"), llama: L.en(P1, "llama"), env2: L.en(P1, ".env.", 1), codigo: L.en(P1, "El código"), nombre: L.en(P1, "nombre"), nunca: L.en(P1, "nunca"), valor: L.en(P1, "valor."), fin: L.fin(P1) });

export const Paso1_18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t1(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }];
  const corta = r(t, T.saca - 0.1, T.saca + 0.4, IO);
  const cae = r(t, T.saca + 0.4, T.aparte + 0.2, IN);
  const guardada = t > T.aparte + 0.2;
  const nombre = r(t, T.codigo - 0.1, T.nombre + 0.2);
  return (
    <Escena t={t} tomas={tomas}>
      <Paso t={t} n={1} at={T.paso} titulo=".env" out={T.saca - 0.3} />
      <E x={540} y={1040} t={t} at={T.paso + 0.2} entra="arriba" dist={300}>
        <Editor w={940} fs={30} titulo="config.js" logo={<LogoImg ep={ep} id="vscode" s={40} />} lineas={[
          <span style={{ color: "#6B7385" }}>// Pisos, reservas, correos…</span>,
          nombre > 0.5 ? <span>const CLAVE = <span style={{ color: VERDE }}>process.env.CLAVE_CLAUDE</span>;</span> : corta < 0.3 ? <span>const CLAVE = <span style={{ color: ORO }}>"sk-ant-FICTICIA-123"</span>;</span> : <span style={{ color: "#3A4252" }}>const CLAVE = ✂ ─ ─ ─ ─ ─ ─ ─ ─ ;</span>,
          <span>escribirAnuncio(CLAVE, piso);</span>,
        ]} />
      </E>
      {/* tijeras que recortan la línea */}
      {t > T.saca - 0.2 && t < T.aparte + 0.3 && (
        <div style={{ position: "absolute", left: 300 + 520 * corta, top: 1050, transform: "translate(-50%, -50%)" }}>
          <Tijeras s={160} t={t} corta={golpe(t, T.saca, T.saca + 0.4)} />
        </div>
      )}
      {/* la línea recortada cae en la caja fuerte */}
      {corta > 0.3 && !guardada && (
        <div style={{ position: "absolute", left: 540, top: 1060 + 300 * cae, transform: `translate(-50%, -50%) rotate(${-8 + 20 * cae}deg) scale(${1 - 0.6 * cae})`, padding: "10px 20px", borderRadius: 10, background: "#FFFDF6", border: `4px solid ${INK}`, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK, whiteSpace: "nowrap" }}>
          CLAVE_CLAUDE=<span style={{ color: "#B5533A" }}>sk-ant-FICTICIA-123</span>
        </div>
      )}
      <E x={540} y={1370} t={t} at={T.saca + 0.1} entra="abajo" dist={300}>
        <div style={{ transform: `scale(${1 + 0.08 * golpe(t, T.aparte + 0.15, T.aparte + 0.5)})` }}><CajaFuerte s={300} t={t} abre={0.6 * golpe(t, T.saca + 0.3, T.aparte + 0.3)} etiqueta=".env" /></div>
      </E>
      <E x={540} y={1565} t={t} at={T.llama - 0.1} out={T.nunca - 0.15} entra="arriba" sale="arriba" dist={120}>
        <Tit s={38} color={C.gris}>UN ARCHIVO APARTE</Tit>
      </E>
      <E x={540} y={1565} t={t} at={T.nunca - 0.1} entra="zoom" dist={0} dur={0.3}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 24px", borderRadius: 18, background: "rgba(11,13,18,0.92)", border: `4px solid ${VERDE}` }}>
          <Pegatina s={54} tipo="check" p={r(t, T.nunca, T.nunca + 0.3)} />
          <Tit s={32}>EL NOMBRE, SÍ · EL VALOR, NUNCA</Tit>
        </div>
      </E>
    </Escena>
  );
};

export const eventosPaso1_18 = (L: Linea): Evento[] => {
  const T = t1(L);
  return [
    lib(VA + "Golpe 07.wav", T.paso + 0.05, 0.3, "paso 1"),
    lib(UIx + "Ventana 05.wav", T.paso + 0.3, 0.26, "config.js"),
    lib(CL + "Chasquido épico.wav", T.saca + 0.1, 0.34, "tijeretazo"),
    lib(UIx + "Switch 02.wav", T.aparte + 0.2, 0.32, "cae en la caja fuerte"),
    lib(CL + "Efecto type de letras.wav", T.codigo, 0.18, "process.env", 0.7),
    lib(DE + "Notificacion digital 04.wav", T.nunca, 0.28, "nunca el valor"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 2 · .gitignore (barrera) + excepción
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P2 = "paso2";
const t2 = (L: Linea) => ({
  paso: L.ini(P2), gitignore: L.en(P2, ".gitignore."), escribe: L.en(P2, "Escribe"), dentro: L.en(P2, "dentro,"), subira: L.en(P2, "subirá"), github: L.en(P2, "GitHub."),
  excepcion: L.en(P2, "Excepción"), subido: L.en(P2, "subido"), saca: L.en(P2, "saca."), primero: L.en(P2, "Primero"), git: L.en(P2, "git"), cached: L.en(P2, "--cached."),
  aun: L.en(P2, "aun"), historial: L.en(P2, "historial:"), salta: L.en(P2, "salta"), cuatro: L.en(P2, "cuatro."), fin: L.fin(P2),
});

export const Paso2_18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t2(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.excepcion - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }, { t: T.aun - 0.3, x: 540, y: 3450, z: 1.0, d: 0.55 }];
  // la caja intenta pasar y la barrera la frena
  const intenta = r(t, T.subira - 0.4, T.subira + 0.2, IO);
  const rebota = golpe(t, T.subira + 0.1, T.github + 0.3);
  const bx = 190 + 210 * intenta - 90 * rebota;
  return (
    <Escena t={t} tomas={tomas}>
      <Capa o={fuera(t, T.excepcion - 0.3)}>
        <Paso t={t} n={2} at={T.paso} titulo=".gitignore" out={T.escribe - 0.1} />
        <E x={540} y={800} t={t} at={T.escribe - 0.15} entra="arriba" dist={200}>
          <Editor w={640} fs={44} titulo=".gitignore" lineas={[<span>{teclea(".env", t, T.escribe + 0.3, T.dentro)}<span style={{ opacity: Math.floor(t * 3) % 2 }}>|</span></span>]} />
        </E>
        <div style={{ position: "absolute", left: bx, top: 1230, width: 0, height: 0, opacity: r(t, T.escribe, T.escribe + 0.3) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${-10 * rebota}deg)` }}><CajaFuerte s={250} t={t} etiqueta=".env" cara={rebota > 0.3 ? "o" : "sonrisa"} /></div>
        </div>
        <E x={560} y={1240} t={t} at={T.dentro - 0.1} entra="arriba" dist={200}>
          <Barrera s={330} t={t} baja={r(t, T.dentro, T.dentro + 0.4, BACK)} cara="recta" />
        </E>
        <E x={900} y={1210} t={t} at={T.github - 0.4} entra="izq" dist={300}>
          <LogoImg ep={ep} id="github" s={190} ficha />
        </E>
        <E x={540} y={1500} t={t} at={T.github - 0.1} entra="arriba" dist={150}>
          <Tit s={56} color={VERDE}>NO SE SUBE</Tit>
        </E>
      </Capa>
      {/* excepción: ya estaba subido */}
      <Capa o={fuera(t, T.aun - 0.3)}>
        <E x={540} y={1890} t={t} at={T.excepcion - 0.05} entra="zoom" dist={0} dur={0.3}>
          <Sello14 texto="EXCEPCIÓN IMPORTANTE" size={50} rot={-3} relleno />
        </E>
        <E x={540} y={2200} t={t} at={T.subido - 0.15} entra="izq" dist={300}>
          <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
            <Barrera s={280} t={t} baja={1} cara={r(t, T.saca - 0.2, T.saca) > 0.5 ? "o" : "recta"} />
            <div style={{ position: "relative" }}>
              <LogoImg ep={ep} id="github" s={190} ficha />
              <div style={{ position: "absolute", left: 100, top: -60, transform: `rotate(${Math.sin(t * 3) * 6}deg)` }}><CajaFuerte s={150} t={t} etiqueta=".env" cara="sonrisa" /></div>
            </div>
          </div>
        </E>
        <E x={540} y={2440} t={t} at={T.saca - 0.1} entra="arriba" dist={150}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <Tit s={44} color={ROJO}>YA ESTABA SUBIDO:</Tit>
            <Tit s={44} color={ROJO}>NO LO SACA</Tit>
          </div>
        </E>
        <E x={540} y={2690} t={t} at={T.primero - 0.1} entra="arriba" dist={200}>
          <div style={{ padding: "20px 34px", borderRadius: 22, background: "#1D212B", border: `5px solid ${CORAL}`, fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.texto }}>
            <span style={{ color: CORAL }}>$ </span>{teclea("git rm --cached .env", t, T.git - 0.1, T.cached + 0.6)}
          </div>
        </E>
      </Capa>
      {/* el historial */}
      <E x={540} y={3070} t={t} at={T.aun - 0.1} entra="arriba" dist={150}>
        <Tit s={56}>Y SIGUE EN EL HISTORIAL</Tit>
      </E>
      <div style={{ position: "absolute", left: 90, top: 3400, width: 900, height: 10, borderRadius: 5, background: "#2A3140", opacity: r(t, T.historial - 0.3, T.historial) }} />
      {Array.from({ length: 6 }).map((_, i) => {
        const p = r(t, T.historial - 0.3 + i * 0.08, T.historial + i * 0.08, BACK);
        const conLlave = i === 2;
        return (
          <div key={i} style={{ position: "absolute", left: 130 + i * 164, top: 3405, transform: `translate(-50%, -50%) scale(${p})` }}>
            <div style={{ width: 74, height: 74, borderRadius: "50%", background: conLlave ? ORO : "#2A3140", border: `6px solid ${INK}`, boxShadow: conLlave ? `0 0 ${30 + 20 * Math.sin(t * 6)}px ${ORO}` : "none" }} />
            <div style={{ position: "absolute", left: 37, top: 100, transform: "translateX(-50%)", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.gris, whiteSpace: "nowrap" }}>{["a1f", "7c2", "e09", "4bd", "91a", "c3e"][i]}</div>
            {conLlave && <div style={{ position: "absolute", left: -40, top: -190, transform: `rotate(${Math.sin(t * 5) * 10}deg)` }}><Llave s={150} t={t} cara="mueca" /></div>}
          </div>
        );
      })}
      <E x={540} y={3650} t={t} at={T.salta - 0.1} entra="zoom" dist={0} dur={0.3}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 34px", borderRadius: 999, background: CORAL, border: `5px solid ${INK}`, transform: `translateX(${12 * Math.sin(t * 6)}px)` }}>
          <Tit s={42} color={INK}>SALTA AL PASO 4 →</Tit>
        </div>
      </E>
    </Escena>
  );
};

export const eventosPaso2_18 = (L: Linea): Evento[] => {
  const T = t2(L);
  return [
    lib(VA + "Golpe 16.wav", T.paso + 0.05, 0.3, "paso 2"),
    lib(CL + "Tecla.wav", T.escribe + 0.3, 0.28, ".env en gitignore"),
    lib(UIx + "Switch 04.wav", T.dentro + 0.1, 0.32, "baja la barrera"),
    lib(VA + "Golpe 03.wav", T.subira + 0.15, 0.34, "la caja choca"),
    lib(W1 + "Woosh rapido 22.wav", T.excepcion - 0.25, 0.28, "baja a la excepción"),
    lib(VA + "Golpe 11.wav", T.excepcion, 0.3, "excepción"),
    lib(VA + "Error y pregunta 07.wav", T.saca, 0.28, "no lo saca"),
    lib(CL + "8-bit Game digital typing.wav", T.git - 0.1, 0.16, "git rm --cached", 1.2),
    lib(ZO + "Woosh largo 06.wav", T.aun - 0.25, 0.26, "al historial"),
    lib(GL + "Glitch 01.wav", T.historial, 0.28, "la llave en el historial"),
    lib(DE + "Destello 07.wav", T.salta, 0.26, "salta al paso 4"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 3 · .env.example
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P3 = "paso3";
const t3 = (L: Linea) => ({ paso: L.ini(P3), example: L.en(P3, ".env.example."), copia: L.en(P3, "copia"), nombres: L.en(P3, "nombres"), sin: L.en(P3, "sin"), valores: L.en(P3, "valores."), esa: L.en(P3, "Esa"), sube: L.en(P3, "sube,"), instale: L.en(P3, "instale"), falta: L.en(P3, "falta."), fin: L.fin(P3) });

export const Paso3_18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t3(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }];
  const vacia = r(t, T.sin - 0.1, T.valores + 0.3, IO);
  const sube = r(t, T.sube - 0.3, T.sube + 0.3, IO);
  const ex = { x: 795 + (540 - 795) * sube, y: 1060 + (960 - 1060) * sube, s: 1 + 0.25 * sube };
  return (
    <Escena t={t} tomas={tomas}>
      <Paso t={t} n={3} at={T.paso} titulo=".env.example" out={T.copia - 0.2} />
      <E x={285} y={1060} t={t} at={T.copia - 0.2} out={T.sube - 0.35} entra="der" sale="izq" dist={300}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <Editor w={490} fs={29} titulo=".env" lineas={[<span>CLAVE_CLAUDE=<span style={{ color: ORO }}>sk-…</span></span>, <span>CLAVE_GMAIL=<span style={{ color: ORO }}>FIC…</span></span>]} />
          <Tit s={26} color={C.gris}>SE QUEDA EN CASA</Tit>
        </div>
      </E>
      <div style={{ position: "absolute", left: ex.x, top: ex.y, width: 0, height: 0 }}>
        <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${ex.s * r(t, T.copia, T.copia + 0.4, BACK)})` }}>
          <Editor w={490} fs={29} titulo=".env.example" lineas={[<span>CLAVE_CLAUDE=<span style={{ color: ORO, opacity: 1 - vacia }}>sk-…</span></span>, <span>CLAVE_GMAIL=<span style={{ color: ORO, opacity: 1 - vacia }}>FIC…</span></span>]} />
        </div>
      </div>
      <E x={540} y={1290} t={t} at={T.valores - 0.1} out={T.sube - 0.3} entra="arriba" sale="abajo" dist={120}>
        <Tit s={44} color={VERDE}>NOMBRES SIN VALORES</Tit>
      </E>
      <E x={540} y={1250} t={t} at={T.sube - 0.05} entra="abajo" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Tit s={42} color={VERDE}>ESTA SÍ SE SUBE →</Tit>
          <div style={{ transform: `scale(${1 + 0.1 * golpe(t, T.sube + 0.3, T.sube + 0.7)})` }}><LogoImg ep={ep} id="github" s={130} ficha /></div>
        </div>
      </E>
      <E x={540} y={1490} t={t} at={T.instale - 0.15} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 30px", borderRadius: 24, background: "#161A22", border: "4px solid #2A3140" }}>
          <Gafas s={110} t={t} mira={{ x: 0.6, y: -0.6 }} />
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: C.texto, whiteSpace: "nowrap" }}>Quien lo instala sabe <b style={{ color: C.acento }}>qué le falta</b></div>
        </div>
      </E>
    </Escena>
  );
};

export const eventosPaso3_18 = (L: Linea): Evento[] => {
  const T = t3(L);
  return [
    lib(VA + "Golpe 08.wav", T.paso + 0.05, 0.3, "paso 3"),
    lib(UIx + "Ventana 08.wav", T.copia, 0.26, "la copia"),
    lib(CL + "Subrayado rotulador.wav", T.sin, 0.26, "se borran los valores", 0.6),
    lib(UIx + "Hover 06.wav", T.sube - 0.1, 0.28, "sube a GitHub"),
    lib(DE + "Notificacion digital 02.wav", T.falta, 0.26, "sabe qué le falta"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PASO 4 · si se escapa: revocar
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const P4 = "paso4";
const t4 = (L: Linea) => ({
  paso: L.ini(P4), escapa: L.en(P4, "escapa,"), basta: L.en(P4, "basta"), borrarla: L.en(P4, "borrarla"), queda: L.en(P4, "Queda"), historial: L.en(P4, "historial."),
  revoca: L.en(P4, "revoca:"), entras: L.en(P4, "entras"), borras: L.en(P4, "borras"), creas: L.en(P4, "creas"), claude: L.en(P4, "Claude,"), consola: L.en(P4, "consola,"),
  pagina: L.en(P4, "página"), cambias: L.en(P4, "cambias"), usabas: L.en(P4, "usabas."), fin: L.fin(P4),
});

export const Paso4_18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = t4(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.entras - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }];
  const parte = r(t, T.revoca - 0.05, T.revoca + 0.3, OUT);
  const menu = r(t, T.borras - 0.2, T.borras, OUT);
  const borrada = t > T.borras + 0.2;
  const nueva = r(t, T.creas - 0.05, T.creas + 0.3, BACK);
  const dedo = r(t, T.entras, T.borras - 0.3, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Capa o={fuera(t, T.entras - 0.3)}>
        <Paso t={t} n={4} at={T.paso} titulo="SI SE ESCAPA" out={T.basta - 0.2} />
        <E x={540} y={960} t={t} at={T.basta - 0.15} entra="arriba" dist={200}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ padding: "16px 26px", borderRadius: 18, background: "#161A22", border: "4px solid #2A3140", fontFamily: FT, fontWeight: 800, fontSize: 44, color: C.gris, textDecoration: r(t, T.queda, T.queda + 0.2) > 0.5 ? "line-through" : "none", textDecorationColor: ROJO, textDecorationThickness: 7 }}>BORRARLA</div>
            <div style={{ fontFamily: FT, fontWeight: 800, fontSize: 70, color: ROJO, opacity: r(t, T.queda - 0.1, T.queda + 0.2) }}>≠</div>
            <div style={{ padding: "16px 26px", borderRadius: 18, background: CORAL, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 44, color: INK, opacity: r(t, T.revoca - 0.1, T.revoca + 0.2), transform: `scale(${0.7 + 0.3 * r(t, T.revoca - 0.1, T.revoca + 0.3, BACK)}) rotate(-3deg)` }}>REVOCARLA</div>
          </div>
        </E>
        {/* la llave se parte */}
        <E x={540} y={1260} t={t} at={T.queda - 0.1} entra="zoom" dist={0} dur={0.35}>
          <div style={{ position: "relative", width: 380, height: 300 }}>
            {[0, 1].map((k) => (
              <div key={k} style={{ position: "absolute", left: 40, top: 10, clipPath: k ? "polygon(52% 0, 100% 0, 100% 100%, 40% 100%)" : "polygon(0 0, 52% 0, 40% 100%, 0 100%)", transform: `translate(${(k ? 1 : -1) * 70 * parte}px, ${40 * parte}px) rotate(${(k ? 1 : -1) * 18 * parte}deg)` }}>
                <Llave s={290} t={t} cara="mueca" />
              </div>
            ))}
          </div>
        </E>
        <E x={540} y={1520} t={t} at={T.historial - 0.1} entra="arriba" dist={120}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <Tit s={34} color={C.gris}>BORRADA DEL CÓDIGO,</Tit>
            <Tit s={34} color={C.gris}>SIGUE EN EL HISTORIAL</Tit>
          </div>
        </E>
      </Capa>
      {/* consola de claves recreada */}
      <E x={540} y={2230} t={t} at={T.entras - 0.15} entra="arriba" dist={300}>
        <div style={{ width: 980, borderRadius: 26, background: "#F7F4EC", border: `5px solid ${INK}`, overflow: "hidden", whiteSpace: "normal", boxShadow: "10px 16px 0 rgba(0,0,0,0.45)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 24px", background: "#ECE6D8", borderBottom: `4px solid ${INK}` }}>
            <LogoImg ep={ep} id="claude" s={52} ficha />
            <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 34, color: INK, opacity: r(t, T.consola - 0.1, T.consola + 0.2) }}>Consola · Claves de API</div>
          </div>
          <div style={{ padding: "18px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { n: "app-anuncios", v: "sk-ant-…FICT", borrar: true },
              { n: "pruebas", v: "sk-ant-…EJEM", borrar: false },
            ].map((k, i) => (
              <div key={i} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderRadius: 16, background: "#FFFFFF", border: `4px solid ${k.borrar && t > T.borras - 0.3 ? ROJO : "#D9D2C4"}`, opacity: k.borrar && borrada ? 0.3 : 1 }}>
                <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: INK, textDecoration: k.borrar && borrada ? "line-through" : "none" }}>{k.n}</div>
                <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: "#7A7262" }}>{k.v}</div>
                <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 34, color: INK }}>⋯</div>
                {k.borrar && menu > 0 && !borrada && (
                  <div style={{ position: "absolute", right: 10, top: 64, padding: "12px 22px", borderRadius: 12, background: "#FFFFFF", border: `4px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 30, color: ROJO, transform: `scale(${menu})`, transformOrigin: "100% 0", zIndex: 2 }}>Eliminar clave</div>
                )}
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderRadius: 16, background: "#EAF7EF", border: `4px solid ${VERDE}`, opacity: Math.min(1, nueva * 2), transform: `scale(${nueva})` }}>
              <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: INK }}>app-anuncios-2</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: "#3E8A62" }}>sk-ant-…NUEVA</div>
              <Pegatina s={46} tipo="check" p={r(t, T.creas + 0.1, T.creas + 0.4)} />
            </div>
          </div>
        </div>
      </E>
      {t > T.entras && t < T.borras + 0.4 && (
        <div style={{ position: "absolute", left: 1000 - 40 * dedo, top: 2420 - 150 * dedo + 14 * golpe(t, T.borras - 0.1, T.borras + 0.15) }}><Dedo s={130} /></div>
      )}
      <E x={540} y={2640} t={t} at={T.cambias - 0.1} entra="arriba" dist={150}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ transform: `rotate(${Math.sin(t * 4) * 10}deg)` }}><Llave s={100} t={t} /></div>
          <Tit s={38} color={C.acento}>Y CÁMBIALA DONDE LA USABAS</Tit>
        </div>
      </E>
    </Escena>
  );
};

export const eventosPaso4_18 = (L: Linea): Evento[] => {
  const T = t4(L);
  return [
    lib(VA + "Golpe 14.wav", T.paso + 0.05, 0.3, "paso 4"),
    lib(VA + "Error y pregunta 05.wav", T.queda, 0.28, "queda en el historial"),
    lib(VA + "Crash with glass.wav", T.revoca, 0.28, "la llave se parte"),
    lib(W1 + "Woosh rapido 29.wav", T.entras - 0.25, 0.28, "a la consola"),
    lib(UIx + "Ventana 11.wav", T.entras, 0.26, "consola de claves"),
    lib(CL + "Click 02.wav", T.borras, 0.34, "eliminar clave"),
    lib(DE + "Notificacion digital 06.wav", T.creas + 0.1, 0.28, "clave nueva"),
    lib(UIx + "Scroll 05.wav", T.cambias, 0.26, "cámbiala"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// BUENA NOTICIA, CON LETRA PEQUEÑA
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const NT = "noticia";
const tN = (L: Linea) => ({
  buena: L.ini(NT), letra: L.en(NT, "letra"), github: L.en(NT, "GitHub"), bloquea: L.en(NT, "bloquea"), subirlas: L.en(NT, "subirlas."), aparece: L.en(NT, "aparece"),
  publico: L.en(NT, "público,"), desactiva: L.en(NT, "desactiva"), correo: L.en(NT, "correo."), pero: L.en(NT, "Pero"), formatos: L.en(NT, "formatos"), publicos: L.en(NT, "públicos."),
  otras: L.en(NT, "Otras"), pasar: L.en(NT, "pasar."), saltar: L.en(NT, "saltar"), clic: L.en(NT, "clic."), red: L.en(NT, "red:"), casco: L.en(NT, "casco."), fin: L.fin(NT),
});

export const Noticia18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tN(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.pero - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }];
  const empuje = r(t, T.bloquea - 0.2, T.bloquea + 0.2, IO);
  const rebota = golpe(t, T.bloquea + 0.1, T.subirlas + 0.2);
  const cuela = r(t, T.otras - 0.1, T.pasar + 0.2, IO);
  const salta = golpe(t, T.saltar - 0.1, T.clic + 0.2);
  const casco = r(t, T.red - 0.15, T.red + 0.25, BACK);
  return (
    <Escena t={t} tomas={tomas}>
      <Capa o={fuera(t, T.pero - 0.3)}>
        <Titular palabras={[{ w: "BUENA", at: T.buena }, { w: "NOTICIA", at: T.buena + 0.3, acento: true }]} x={540} y={720} t={t} size={84} />
        <E x={540} y={830} t={t} at={T.letra - 0.1} entra="arriba" dist={120}>
          <Tit s={32} color={C.gris}>(CON LETRA PEQUEÑA)</Tit>
        </E>
        {/* GitHub bloquea la clave */}
        <div style={{ position: "absolute", left: 200 + 260 * empuje - 110 * rebota, top: 1090, width: 0, height: 0, opacity: r(t, T.github - 0.2, T.github + 0.1) }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${-20 + 30 * rebota}deg)` }}><Llave s={190} t={t} cara={rebota > 0.3 ? "o" : "sonrisa"} /></div>
        </div>
        <E x={790} y={1080} t={t} at={T.github - 0.15} entra="izq" dist={300}>
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `translateX(${8 * golpe(t, T.bloquea + 0.05, T.bloquea + 0.3)}px)` }}>
            <LogoImg ep={ep} id="github" s={200} ficha />
            <div style={{ padding: "8px 16px", borderRadius: 12, background: "#2A1418", border: `4px solid ${ROJO}`, fontFamily: MONO, fontWeight: 800, fontSize: 25, color: "#FFD7D9", opacity: r(t, T.bloquea, T.bloquea + 0.2), whiteSpace: "nowrap" }}>push bloqueado ✋</div>
          </div>
        </E>
        <E x={540} y={1420} t={t} at={T.aparece - 0.15} entra="arriba" dist={200}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 28px", borderRadius: 22, background: "#FFFDF6", border: `5px solid ${INK}`, boxShadow: `8px 10px 0 ${INK}` }}>
            <LogoImg ep={ep} id="anthropic" s={76} ficha />
            <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: INK, whiteSpace: "nowrap" }}>
              {r(t, T.desactiva - 0.1, T.desactiva + 0.2) > 0.5 ? "Clave desactivada · te avisamos" : "Clave en un repo público…"}
            </div>
            {r(t, T.desactiva - 0.1, T.desactiva + 0.2) > 0.5 && <LogoImg ep={ep} id="gmail" s={56} />}
          </div>
        </E>
      </Capa>
      {/* letra pequeña */}
      <Capa o={1 - casco * 0.85}>
        <E x={540} y={1880} t={t} at={T.pero - 0.1} entra="zoom" dist={0} dur={0.3}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Lupa s={130} t={t} mira={{ x: 0.6, y: 0.3 }} brillo={1} />
            <Tit s={56} color={C.acento}>LETRA PEQUEÑA</Tit>
          </div>
        </E>
        {[
          { txt: "SOLO FORMATOS CONOCIDOS", at: T.formatos },
          { txt: "SOLO REPOS PÚBLICOS", at: T.publicos },
        ].map((c, i) => (
          <E key={i} x={540} y={2075 + i * 105} t={t} at={c.at - 0.15} entra={i ? "der" : "izq"} dist={300}>
            <div style={{ padding: "12px 28px", borderRadius: 16, background: "#161A22", border: "4px solid #2A3140", fontFamily: FT, fontWeight: 800, fontSize: 36, color: C.texto }}>{tildes(c.txt)}</div>
          </E>
        ))}
        {/* otra clave se cuela por debajo de la barrera */}
        <E x={400} y={2470} t={t} at={T.otras - 0.2} entra="arriba" dist={200}>
          <Barrera s={300} t={t} baja={1} cara={cuela > 0.6 ? "o" : "recta"} />
        </E>
        {t > T.otras - 0.1 && (
          <div style={{ position: "absolute", left: 130 + 560 * cuela, top: 2560 + 30 * Math.sin(cuela * Math.PI), transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", gap: 8 }}>
            <Llave s={110} t={t} cara="sonrisa" />
            <div style={{ padding: "4px 12px", borderRadius: 8, background: CREMA, border: `3px solid ${INK}`, fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK }}>otra-clave</div>
          </div>
        )}
        <E x={830} y={2400} t={t} at={T.saltar - 0.2} entra="izq" dist={200}>
          <div style={{ padding: "14px 26px", borderRadius: 16, background: "#FFFFFF", border: `5px solid ${INK}`, fontFamily: UI, fontWeight: 800, fontSize: 32, color: INK, transform: `scale(${1 - 0.08 * salta})` }}>Saltar bloqueo</div>
        </E>
        {t > T.saltar - 0.2 && t < T.red && (
          <div style={{ position: "absolute", left: 900, top: 2420 + 14 * salta }}><Dedo s={120} /></div>
        )}
      </Capa>
      {casco > 0.001 && (
        <div style={{ position: "absolute", left: 540, top: 2330, width: 0, height: 0 }}>
          <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${casco})`, display: "flex", alignItems: "center", gap: 26, padding: "26px 40px", borderRadius: 34, background: "rgba(11,13,18,0.96)", border: `6px solid ${ORO}`, boxShadow: `0 0 60px rgba(244,193,82,0.35)` }}>
            <div style={{ transform: `rotate(${-8 + 8 * Math.sin(t * 3)}deg)` }}><Casco s={190} t={t} cara="sonrisa" luz={1} /></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Tit s={42} color={C.gris} style={{ textDecoration: "line-through", textDecorationColor: ROJO, textDecorationThickness: 6 }}>NO ES UNA RED</Tit>
              <Tit s={64} color={ORO}>ES UN CASCO</Tit>
            </div>
          </div>
        </div>
      )}
    </Escena>
  );
};

export const eventosNoticia18 = (L: Linea): Evento[] => {
  const T = tN(L);
  return [
    lib(DE + "Destello 03.wav", T.buena, 0.28, "buena noticia"),
    lib(VA + "Golpe 05.wav", T.bloquea + 0.1, 0.34, "GitHub bloquea"),
    lib(DE + "Notificacion digital 05.wav", T.desactiva, 0.28, "correo de Anthropic"),
    lib(W1 + "Woosh rapido 08.wav", T.pero - 0.25, 0.28, "baja a la letra pequeña"),
    lib(UIx + "Hover 04.wav", T.pero, 0.28, "lupa"),
    lib(CL + "Tick 02.wav", T.formatos, 0.28, "formatos conocidos"),
    lib(CL + "Tick 07.wav", T.publicos, 0.28, "repos públicos"),
    lib(UIx + "Scroll 01.wav", T.otras, 0.28, "otra clave se cuela"),
    lib(CL + "Click 04.wav", T.clic, 0.34, "saltar el bloqueo"),
    lib(VA + "Golpe 18.wav", T.casco, 0.36, "es un casco"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// EXTRA CON CLAUDE CODE: Read(./.env), mito del .claudeignore, excepción y sandbox
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const EX = "extra";
const EC = "excepcion";
const tE = (L: Linea) => ({
  extra: L.ini(EX), claude: L.en(EX, "Que Claude"), tampoco: L.en(EX, "tampoco"), env: L.en(EX, ".env."), permisos: L.en(EX, "permisos,"), anade: L.en(EX, "añade"),
  regla: L.en(EX, "regla"), read: L.en(EX, "Read(./.env)."), mito: L.en(EX, "Mito"), claudeignore: L.en(EX, ".claudeignore"), sirve: L.en(EX, "sirve"), nada: L.en(EX, "nada."),
  vale: L.en(EX, "vale"), denegar: L.en(EX, "denegar.", 1),
  y: L.ini(EC), excepcion: L.en(EC, "excepción:"), frena: L.en(EC, "frena"), herramientas: L.en(EC, "herramientas"), cat: L.en(EC, "cat."), pero: L.en(EC, "Pero"),
  script: L.en(EC, "script"), abra: L.en(EC, "abra"), leerlo: L.en(EC, "leerlo."), cerrar: L.en(EC, "cerrar"), sandbox: L.en(EC, "sandbox,"), permisos2: L.en(EC, "permisos."), fin: L.fin(EC),
});

export const Extra18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tE(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.mito - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }, { t: T.y - 0.3, x: 540, y: 3450, z: 1.0, d: 0.55 }];
  const rebote = golpe(t, T.read + 0.3, T.read + 1.2);
  const tacha = r(t, T.nada - 0.1, T.nada + 0.3, IO);
  const rodea = r(t, T.abra - 0.2, T.leerlo + 0.2, IO);
  const arena = r(t, T.sandbox - 0.15, T.sandbox + 0.4, BACK);
  return (
    <Escena t={t} tomas={tomas}>
      <Capa o={fuera(t, T.mito - 0.3)}>
        <E x={540} y={720} t={t} at={T.extra - 0.05} entra="zoom" dist={0} dur={0.35}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <LogoImg ep={ep} id="claude_code" s={90} />
            <Sello14 texto="EXTRA CON CLAUDE CODE" size={44} rot={-3} relleno />
          </div>
        </E>
        <E x={540} y={980} t={t} at={T.permisos - 0.15} entra="arriba" dist={200}>
          <div style={{ width: 960, borderRadius: 26, background: "#14161C", border: "4px solid #2A3140", padding: "20px 28px", boxSizing: "border-box", whiteSpace: "normal" }}>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: "#8C93A3", marginBottom: 12 }}>permisos · denegar</div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: "#2A1418", border: `5px solid ${ROJO}`, fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.texto }}>
              {teclea("Read(./.env)", t, T.regla, T.read + 0.6)}<span style={{ opacity: Math.floor(t * 3) % 2 }}>|</span>
            </div>
          </div>
        </E>
        {/* Claude intenta leer el .env y rebota */}
        <div style={{ position: "absolute", left: 250 + 220 * rebote, top: 1340, transform: `translate(-50%, -50%) rotate(${-12 * rebote}deg)`, opacity: r(t, T.tampoco - 0.2, T.tampoco + 0.1) }}>
          <LogoImg ep={ep} id="claude" s={170} ficha />
        </div>
        <E x={790} y={1340} t={t} at={T.tampoco - 0.15} entra="izq" dist={300}>
          <CajaFuerte s={260} t={t} etiqueta=".env" cara={rebote > 0.4 ? "o" : "sonrisa"} />
        </E>
        {rebote > 0.5 && <div style={{ position: "absolute", left: 560, top: 1240, transform: `translate(-50%, -50%) scale(${r(t, T.read + 0.6, T.read + 0.9, BACK)})` }}><Pegatina s={110} tipo="cruz" p={1} /></div>}
        <E x={540} y={1560} t={t} at={T.read + 0.7} entra="arriba" dist={120}>
          <Tit s={40} color={VERDE}>NI CLAUDE LO LEE</Tit>
        </E>
      </Capa>
      {/* mito: .claudeignore */}
      <Capa o={fuera(t, T.y - 0.3)}>
        <E x={540} y={1890} t={t} at={T.mito - 0.05} entra="zoom" dist={0} dur={0.3}>
          <Sello14 texto="MITO DESMONTADO" size={56} rot={3} relleno />
        </E>
        <E x={540} y={2170} t={t} at={T.claudeignore - 0.15} entra="arriba" dist={200}>
          <div style={{ position: "relative", padding: "22px 40px", borderRadius: 22, background: "#181B22", border: "5px solid #2A3140", fontFamily: MONO, fontWeight: 800, fontSize: 64, color: C.texto }}>
            .claudeignore
            <div style={{ position: "absolute", left: -14, right: -14, top: "50%", height: 12, borderRadius: 6, background: ROJO, transformOrigin: "0 50%", transform: `rotate(-6deg) scaleX(${tacha})` }} />
          </div>
        </E>
        <E x={540} y={2370} t={t} at={T.sirve - 0.1} entra="arriba" dist={150}>
          <Tit s={50} color={ROJO}>NO SIRVE PARA NADA</Tit>
        </E>
        <E x={540} y={2590} t={t} at={T.vale - 0.1} entra="arriba" dist={150}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Pegatina s={80} tipo="check" p={r(t, T.vale, T.vale + 0.3)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Tit s={44} color={VERDE}>VALEN LAS REGLAS</Tit>
              <Tit s={44} color={VERDE}>DE DENEGAR</Tit>
            </div>
          </div>
        </E>
      </Capa>
      {/* excepción */}
      <E x={540} y={3030} t={t} at={T.y - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="Y SU EXCEPCIÓN" size={52} rot={-3} relleno />
      </E>
      {/* sandbox: caja de arena que lo rodea todo */}
      <div style={{ position: "absolute", left: 540, top: 3380, width: 0, height: 0, opacity: Math.min(1, arena * 2) }}>
        <div style={{ position: "absolute", left: -470 * arena, top: -230 * arena, width: 940 * arena, height: 460 * arena, borderRadius: 34, border: `9px dashed ${ORO}`, background: "rgba(244,193,82,0.08)" }} />
      </div>
      <E x={540} y={3380} t={t} at={T.herramientas - 0.2} entra="zoom" dist={0} dur={0.4}>
        <div style={{ transform: `scale(${1 - 0.1 * arena})` }}><CajaFuerte s={260} t={t} etiqueta=".env" cara={rodea > 0.6 && arena < 0.5 ? "o" : "sonrisa"} /></div>
      </E>
      <E x={190} y={3330} t={t} at={T.herramientas} entra="der" dist={200}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ padding: "10px 18px", borderRadius: 14, background: "#14161C", border: `4px solid ${VERDE}`, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.texto }}>Read · cat</div>
          <Pegatina s={70} tipo="cruz" p={r(t, T.cat, T.cat + 0.3)} />
          <Tit s={28} color={VERDE}>FRENADOS</Tit>
        </div>
      </E>
      {/* el script rodea por detrás */}
      {t > T.script - 0.2 && (
        <div style={{ position: "absolute", left: 900 - 230 * rodea, top: 3380 + 180 * Math.sin(rodea * Math.PI), transform: `translate(-50%, -50%) rotate(${Math.sin(t * 6) * 4}deg)`, opacity: 1 - 0.6 * arena }}>
          <div style={{ padding: "12px 20px", borderRadius: 14, background: "#2A2210", border: `5px solid ${ORO}`, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: ORO, whiteSpace: "nowrap" }}>script.py</div>
        </div>
      )}
      <E x={540} y={3680} t={t} at={T.leerlo - 0.15} entra="arriba" dist={150}>
        <Tit s={40} color={ORO}>UN SCRIPT AÚN PODRÍA LEERLO</Tit>
      </E>
      <E x={540} y={3150} t={t} at={T.sandbox - 0.05} entra="zoom" dist={0} dur={0.3}>
        <div style={{ padding: "12px 30px", borderRadius: 999, background: ORO, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 40, color: INK }}>MODO SANDBOX</div>
      </E>
      <E x={540} y={3830} t={t} at={T.permisos2 - 0.3} entra="arriba" dist={120}>
        <div style={{ padding: "10px 24px", borderRadius: 999, background: "#161A22", border: "3px solid #2A3140", fontFamily: FT, fontWeight: 800, fontSize: 30, color: C.gris }}>EP.19 · PERMISOS</div>
      </E>
      <Flash t={t} at={T.read + 0.6} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosExtra18 = (L: Linea): Evento[] => {
  const T = tE(L);
  return [
    lib(VA + "Golpe 04.wav", T.extra, 0.3, "extra"),
    lib(UIx + "Ventana 21.wav", T.permisos, 0.26, "permisos"),
    lib(CL + "Type Digital SFX.wav", T.regla, 0.2, "Read(./.env)", 1.0),
    lib(VA + "Error y pregunta 09.wav", T.read + 0.6, 0.3, "Claude rebota"),
    lib(W1 + "Woosh rapido 23.wav", T.mito - 0.25, 0.28, "baja al mito"),
    lib(VA + "Golpe 15.wav", T.mito, 0.3, "mito desmontado"),
    lib(CL + "Subrayado rotulador.wav", T.nada - 0.05, 0.3, "tachón"),
    lib(DE + "Destello 10.wav", T.vale, 0.26, "reglas de denegar"),
    lib(ZO + "Woosh largo 01.wav", T.y - 0.25, 0.26, "baja a la excepción"),
    lib(VA + "Golpe 17.wav", T.y + 0.05, 0.3, "su excepción"),
    lib(UIx + "Hover 01.wav", T.script, 0.28, "el script rodea"),
    lib(VA + "Cinematic Bass 4.wav", T.sandbox, 0.3, "sandbox"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// MI REPOSITORIO ES PÚBLICO + RESUMEN
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RP = "repo";
const RS = "resumen";
const tRp = (L: Linea) => ({
  mi: L.ini(RP), repositorio: L.en(RP, "repositorio"), publico: L.en(RP, "público."), aplico: L.en(RP, "aplico"), primero: L.en(RP, "primero."),
  en: L.ini(RS), llaves: L.en(RS, "llaves"), codigo: L.en(RS, "código,"), env: L.en(RS, ".env"), github: L.en(RS, "GitHub,"), escapa: L.en(RS, "escapa,"), revoca: L.en(RS, "revoca."),
  borrar: L.en(RS, "Borrar"), basta: L.en(RS, "basta."), fin: L.fin(RS),
});

export const Repo18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tRp(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.en - 0.3, x: 540, y: 2300, z: 1.0, d: 0.55 }];
  const archivos = [
    { n: ".gitignore", ok: true },
    { n: ".env.example", ok: true },
    { n: ".env", ok: false },
  ];
  return (
    <Escena t={t} tomas={tomas}>
      <Capa o={fuera(t, T.en - 0.3)}>
        <E x={540} y={820} t={t} at={T.mi - 0.1} entra="arriba" dist={300}>
          <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "26px 40px", borderRadius: 30, background: "#161A22", border: "4px solid #2A3140" }}>
            <LogoImg ep={ep} id="github" s={140} ficha />
            <div>
              <Tit s={50}>MI REPOSITORIO</Tit>
              <div style={{ marginTop: 12, display: "inline-block", padding: "6px 20px", borderRadius: 999, border: `4px solid ${VERDE}`, fontFamily: UI, fontWeight: 800, fontSize: 32, color: VERDE, opacity: r(t, T.publico - 0.1, T.publico + 0.2) }}>Público</div>
            </div>
          </div>
        </E>
        {archivos.map((a, i) => (
          <E key={i} x={540} y={1060 + i * 105} t={t} at={T.publico + 0.2 + i * 0.3} entra={i % 2 ? "der" : "izq"} dist={300}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 700, padding: "14px 26px", borderRadius: 18, background: a.ok ? "#14161C" : "#2A1418", border: `4px solid ${a.ok ? "#2A3140" : ROJO}`, boxSizing: "border-box" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 36, color: a.ok ? C.texto : "#FFB4B6", textDecoration: a.ok ? "none" : "line-through" }}>{a.n}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {!a.ok && <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 26, color: ROJO }}>no está</div>}
                <Pegatina s={50} tipo={a.ok ? "check" : "cruz"} p={r(t, T.publico + 0.4 + i * 0.3, T.publico + 0.7 + i * 0.3)} />
              </div>
            </div>
          </E>
        ))}
        <E x={540} y={1510} t={t} at={T.aplico - 0.15} entra="arriba" dist={150}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <LogoImg ep={ep} id="aigencyx" s={80} ficha />
            <Tit s={42} color={C.acento}>ME LO APLICO EL PRIMERO</Tit>
          </div>
        </E>
      </Capa>
      <Titular palabras={[{ w: "EN", at: T.en }, { w: "RESUMEN", at: T.en + 0.15, acento: true }]} x={540} y={1890} t={t} size={84} />
      {[
        { txt: "LLAVES FUERA DEL CÓDIGO", at: T.llaves, ico: <Llave s={100} t={t} /> },
        { txt: ".ENV FUERA DE GITHUB", at: T.env, ico: <CajaFuerte s={100} t={t} etiqueta=".env" /> },
        { txt: "SI SE ESCAPA, SE REVOCA", at: T.escapa, ico: <Tijeras s={100} t={t} corta={golpe(t, T.revoca, T.revoca + 0.4)} /> },
      ].map((f, i) => (
        <E key={i} x={540} y={2100 + i * 175} t={t} at={f.at - 0.15} entra={i % 2 ? "der" : "izq"} dist={400}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, width: 980, padding: "18px 28px", borderRadius: 24, background: "#161A22", border: `4px solid ${t > f.at && t < f.at + 0.6 ? CORAL : "#2A3140"}`, boxSizing: "border-box" }}>
            {f.ico}
            <Tit s={40}>{f.txt}</Tit>
          </div>
        </E>
      ))}
      <E x={540} y={2670} t={t} at={T.borrar - 0.1} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="BORRAR NO BASTA" size={64} rot={-4} relleno />
      </E>
    </Escena>
  );
};

export const eventosRepo18 = (L: Linea): Evento[] => {
  const T = tRp(L);
  return [
    lib(UIx + "Ventana 15.wav", T.mi, 0.28, "mi repositorio"),
    lib(DE + "Notificacion digital 03.wav", T.publico, 0.28, "público"),
    lib(W1 + "Woosh rapido 39.wav", T.en - 0.25, 0.28, "al resumen"),
    lib(CL + "Tick 03.wav", T.llaves, 0.28, "resumen 1"),
    lib(CL + "Tick 06.wav", T.env, 0.28, "resumen 2"),
    lib(CL + "Tick 09.wav", T.escapa, 0.28, "resumen 3"),
    lib(VA + "Golpe 19.wav", T.borrar, 0.34, "borrar no basta"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// AVANCE: EP.19 · permisos (semáforo) → Seguir
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const AV = "avance";
const tV = (L: Linea) => ({ en: L.ini(AV), siguiente: L.en(AV, "siguiente"), dejas: L.en(AV, "dejas"), claude: L.en(AV, "Claude"), preguntarte: L.en(AV, "preguntarte."), sigueme: L.en(AV, "Sígueme"), fin: L.fin(AV) });

export const Avance18: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tV(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.sigueme - 0.25, x: 540, y: 1180, z: 1.05, d: 0.5 }];
  const luz = t < T.dejas ? 0 : t < T.claude ? 1 : t < T.preguntarte ? 2 : Math.floor(t * 2) % 3;
  const pulsa = T.sigueme + 0.45;
  const siguiendo = t > pulsa + 0.1;
  const hund = 0.06 * golpe(t, pulsa, pulsa + 0.25);
  return (
    <Escena t={t} tomas={tomas}>
      <E x={540} y={730} t={t} at={T.siguiente - 0.15} entra="zoom" dist={0} dur={0.35}>
        <Sello14 texto="EP.19 · PERMISOS" size={60} rot={-4} relleno />
      </E>
      <E x={540} y={1060} t={t} at={T.dejas - 0.2} entra="arriba" dist={300}>
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <div style={{ width: 150, padding: 16, borderRadius: 34, background: "#20242C", border: `6px solid ${INK}`, display: "flex", flexDirection: "column", gap: 14 }}>
            {[ROJO, ORO, VERDE].map((c, i) => <div key={i} style={{ width: 118, height: 118, borderRadius: "50%", background: c, opacity: luz === i ? 1 : 0.2, boxShadow: luz === i ? `0 0 40px ${c}` : "none" }} />)}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Tit s={48}>¿QUÉ DEJAS</Tit>
            <Tit s={48}>HACER A CLAUDE</Tit>
            <Tit s={48} color={C.acento}>SIN PREGUNTARTE?</Tit>
          </div>
        </div>
      </E>
      <E x={540} y={1470} t={t} at={T.sigueme - 0.1} entra="arriba" dist={300}>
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
        <div style={{ position: "absolute", left: 760 + 160 * (1 - r(t, T.sigueme, pulsa, IO)), top: 1510 + 180 * (1 - r(t, T.sigueme, pulsa, IO)) + 12 * golpe(t, pulsa, pulsa + 0.25), opacity: 1 - r(t, pulsa + 0.3, pulsa + 0.6) }}>
          <Dedo s={120} />
        </div>
      )}
      {t > pulsa &&
        Array.from({ length: 8 }).map((_, i) => {
          const k = r(t, pulsa, pulsa + 0.7, OUT);
          const a = (i / 8) * Math.PI * 2;
          return <div key={i} style={{ position: "absolute", left: 770 + Math.cos(a) * 200 * k, top: 1520 + Math.sin(a) * 120 * k, opacity: 1 - r(t, pulsa + 0.4, pulsa + 0.9) }}><Chispa s={40} color={i % 2 ? CORAL : ORO} /></div>;
        })}
      <Flash t={t} at={pulsa} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosAvance18 = (L: Linea): Evento[] => {
  const T = tV(L);
  return [
    lib(VA + "Golpe 20.wav", T.siguiente, 0.32, "EP.19"),
    lib(UIx + "Switch 09.wav", T.dejas, 0.28, "semáforo"),
    lib(UIx + "Hover 05.wav", T.sigueme + 0.1, 0.28, "el dedo va a Seguir"),
    lib(UIx + "Switch 07.wav", T.sigueme + 0.45, 0.4, "pulsa Seguir"),
  ];
};

