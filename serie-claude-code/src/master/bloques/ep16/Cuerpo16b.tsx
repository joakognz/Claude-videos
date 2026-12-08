/**
 * EP.16 · parte 2 · bloques ep16b_caminos (tres caminos para crearla), ep16b_reglas (cinco reglas, 500 líneas no es
 * un muro), ep16b_cambias (lo cargado no se relee) y ep16b_casco (cae el casco: empieza la seguridad).
 */
import React from "react";
import { Casco, DocSkill, INK, Lapiz, Mensaje, Pegatina, VERDE } from "../../componentes/Iconos";
import { Escena } from "../../componentes/Escena";
import { BACK, E, FT, IN, IO, OUT, Flash, Titular, Trazo, r, tiembla, tildes } from "../../componentes/Mov";
import { C, MONO, UI } from "../../nucleo";
import type { Evento, Linea, Toma } from "../../nucleo";
import { lib } from "../../sfx";
import type { BloqueProps } from "../../tipos";
import { Sello14 } from "../ep14/Inicio14";
import { CL, DE, LogoImg, UIx, VA, W1 } from "../ep15/comun15";
import { CORAL, CREMA, Tarjeta, Tit, Union } from "./comun16";

const golpe = (t: number, a: number, b: number) => Math.sin(r(t, a, b, (x) => x) * Math.PI);
const teclea = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * r(t, a, b, (x) => x)));

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// TRES CAMINOS: cruce con señal de tres flechas; la cámara recorre cada camino
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CA = "caminos";
const tCa = (L: Linea) => ({
  ini: L.ini(CA), pereza: L.en(CA, "pereza"), tres: L.en(CA, "tres"), caminos: L.en(CA, "caminos."), mano: L.en(CA, "mano."),
  pidiendo: L.en(CA, "Pidiéndoselo"), claude: L.en(CA, "Claude:"), cuentale: L.en(CA, "cuéntale"), redacte: L.en(CA, "redacte."),
  con: L.en(CA, "O con"), creator: L.en(CA, "skill-creator,"), oficial: L.en(CA, "oficial"), anthropic: L.en(CA, "Anthropic."),
  instala: L.en(CA, "instala"), aparte: L.en(CA, "aparte,"), ayuda: L.en(CA, "ayuda"), prueba: L.en(CA, "prueba."), fin: L.fin(CA),
});

export const Caminos16b: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tCa(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.mano - 0.25, x: 140, y: 2250, z: 1.0, d: 0.5 },
    { t: T.pidiendo - 0.2, x: 1080, y: 2250, z: 1.0, d: 0.5 },
    { t: T.con - 0.2, x: 2020, y: 2250, z: 1.0, d: 0.5 },
    { t: T.prueba - 0.1, x: 1080, y: 1700, z: 0.6, d: 0.6 },
  ];
  const evals = [T.ayuda, T.ayuda + 0.25, T.ayuda + 0.5];
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "¿TE", at: T.ini }, { w: "DA", at: T.ini + 0.2 }, { w: "PEREZA?", at: T.pereza, acento: true }]} x={540} y={720} t={t} size={86} />
      {/* poste de señales */}
      <div style={{ position: "absolute", left: 525, top: 900, width: 30, height: 560 * r(t, T.ini - 0.1, T.tres, OUT), background: "#8A6A4A", border: `5px solid ${INK}`, borderRadius: 8 }} />
      {[
        { y: 960, txt: "A MANO", rot: -8, dx: -1, at: T.tres - 0.05 },
        { y: 1110, txt: "PIDIÉNDOSELO A CLAUDE", rot: 4, dx: 1, at: T.tres + 0.15 },
        { y: 1260, txt: "SKILL-CREATOR", rot: -3, dx: -1, at: T.caminos },
      ].map((s, i) => (
        <E key={i} x={540 + s.dx * 150} y={s.y} t={t} at={s.at} entra={s.dx > 0 ? "izq" : "der"} dist={300} dur={0.4} rot={s.rot}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {s.dx < 0 && <div style={{ width: 0, height: 0, borderTop: "46px solid transparent", borderBottom: "46px solid transparent", borderRight: `46px solid ${CORAL}` }} />}
            <div style={{ padding: "18px 30px", background: CORAL, border: `5px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 34, color: INK }}>{tildes(s.txt)}</div>
            {s.dx > 0 && <div style={{ width: 0, height: 0, borderTop: "46px solid transparent", borderBottom: "46px solid transparent", borderLeft: `46px solid ${CORAL}` }} />}
          </div>
        </E>
      ))}
      <E x={540} y={1540} t={t} at={T.caminos - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="3 CAMINOS" size={50} rot={-4} relleno />
      </E>
      {/* los tres caminos (líneas que bajan del cruce) */}
      {[140, 1080, 2020].map((x, i) => (
        <Trazo key={i} d={`M540 1600 C540 1800 ${x} 1700 ${x} 1900`} p={r(t, T.mano - 0.3 + i * 0.1, T.mano + 0.3 + i * 0.1)} w={2200} h={2000} color="#2A3140" ancho={22} style={{ left: 0, top: 0 }} />
      ))}
      {/* 1 · a mano */}
      <E x={140} y={2100} t={t} at={T.mano - 0.1} entra="arriba" dist={200}>
        <Tit s={64}>1 · A MANO</Tit>
      </E>
      <E x={140} y={2420} t={t} at={T.mano} entra="zoom" dist={0} dur={0.4}>
        <div style={{ position: "relative" }}>
          <DocSkill s={340} t={t} lineas={r(t, T.mano, T.pidiendo + 0.4, (x) => x)} />
          <div style={{ position: "absolute", left: 120 + 80 * Math.sin(t * 9), top: 160 + 60 * r(t, T.mano, T.pidiendo, (x) => x), transform: "rotate(-30deg)" }}><Lapiz s={110} /></div>
        </div>
      </E>
      <E x={140} y={2720} t={t} at={T.mano + 0.2} entra="arriba" dist={100}>
        <Tit s={30} color={C.gris}>COMO EN LA PARTE 1</Tit>
      </E>
      {/* 2 · pídeselo a Claude */}
      <E x={1080} y={2100} t={t} at={T.pidiendo - 0.1} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Tit s={56}>2 ·</Tit>
          <LogoImg ep={ep} id="claude" s={90} ficha />
          <Tit s={56}>CLAUDE</Tit>
        </div>
      </E>
      <E x={1080} y={2330} t={t} at={T.cuentale - 0.15} entra="izq" dist={300}>
        <div style={{ whiteSpace: "normal" }}>
          <Mensaje w={820} texto={teclea("Así hago mis presupuestos: cliente, partidas… Créame una skill para esto.", t, T.cuentale, T.redacte + 0.3)} caret={Math.floor(t * 3) % 2 === 0} />
        </div>
      </E>
      <E x={1080} y={2560} t={t} at={T.redacte - 0.1} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <DocSkill s={150} t={t} />
          <Tit s={40} color={C.acento}>TE LA REDACTA</Tit>
        </div>
      </E>
      {/* 3 · skill-creator */}
      <E x={2020} y={2080} t={t} at={T.con - 0.1} entra="arriba" dist={200}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 60, color: C.texto }}><span style={{ color: CORAL }}>3 · </span>skill-creator</div>
      </E>
      <E x={2020} y={2270} t={t} at={T.oficial - 0.1} entra="izq" dist={300}>
        <Tarjeta w={820} luz={r(t, T.anthropic, T.anthropic + 0.3)} pad={22}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <LogoImg ep={ep} id="anthropic" s={90} ficha />
            <div>
              <Tit s={34}>COMPLEMENTO OFICIAL</Tit>
              <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 26, color: C.gris, marginTop: 6 }}>de Anthropic, para Claude Code</div>
            </div>
          </div>
        </Tarjeta>
      </E>
      <E x={1760} y={2470} t={t} at={T.instala - 0.05} entra="zoom" dist={0} dur={0.3}>
        <Sello14 texto="SE INSTALA APARTE" size={34} rot={-4} relleno />
      </E>
      <E x={2020} y={2640} t={t} at={T.ayuda - 0.15} entra="arriba" dist={200}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 26px", borderRadius: 22, background: "#161A22", border: "4px solid #2A3140" }}>
          <Tit s={32}>LA PONE A PRUEBA</Tit>
          {evals.map((a, i) => <div key={i} style={{ transform: `scale(${r(t, a, a + 0.3, BACK)})` }}><Pegatina s={60} tipo={i === 2 ? "cruz" : "check"} p={r(t, a, a + 0.3)} /></div>)}
        </div>
      </E>
      <Flash t={t} at={T.caminos} dur={0.3} fuerza={0.25} />
    </Escena>
  );
};

export const eventosCaminos16b = (L: Linea): Evento[] => {
  const T = tCa(L);
  return [
    lib(CL + "Pop up SFX.wav", T.pereza, 0.28, "¿te da pereza?"),
    lib(VA + "Golpe 01.wav", T.tres, 0.3, "señal 1"),
    lib(VA + "Golpe 05.wav", T.tres + 0.2, 0.3, "señal 2"),
    lib(VA + "Golpe 09.wav", T.caminos, 0.3, "señal 3"),
    lib(W1 + "Woosh rapido 14.wav", T.mano - 0.05, 0.3, "camino a mano"),
    lib(CL + "Bolígrafo.wav", T.mano + 0.1, 0.26, "se escribe a mano", 0.8),
    lib(UIx + "Scroll 05.wav", T.pidiendo, 0.3, "camino Claude"),
    lib(CL + "Type Digital SFX.wav", T.cuentale, 0.2, "se lo cuentas", 1.0),
    lib(W1 + "Woosh rapido 37.wav", T.con, 0.3, "camino skill-creator"),
    lib(DE + "Destello 04.wav", T.anthropic, 0.28, "oficial"),
    lib(VA + "Golpe 12.wav", T.instala, 0.3, "se instala aparte"),
    lib(DE + "Acierto y error.wav", T.ayuda + 0.1, 0.28, "pruebas"),
    lib(DE + "Destello 09.wav", T.prueba, 0.24, "alejamiento: los tres caminos"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CINCO REGLAS: fichas que caen en una fila; 500 líneas = un muro que se convierte en raya; mueve a otros archivos
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const RG = "reglas";
const tR = (L: Linea) => ({
  ini: L.ini(RG), reglas: L.en(RG, "reglas"), fina: L.en(RG, "fina."), una: L.en(RG, "Una"), descr: L.en(RG, "Descripción"), ejemplo: L.en(RG, "ejemplo"),
  nunca: L.en(RG, "nunca"), plantilla: L.en(RG, "plantilla."), menos: L.en(RG, "menos"), n500: L.en(RG, "500"), lineas: L.en(RG, "líneas."),
  ojo: L.en(RG, "Ojo:"), recomendacion: L.en(RG, "recomendación,"), muro: L.en(RG, "muro."), pasas: L.en(RG, "pasas,"), mueve: L.en(RG, "mueve"),
  otros: L.en(RG, "otros"), archivos: L.en(RG, "archivos."), fin: L.fin(RG),
});

export const Reglas16b: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tR(L);
  const tomas: Toma[] = [
    { t: desde - 1, x: 540, y: 1100, z: 1.0 },
    { t: T.ojo - 0.25, x: 540, y: 2350, z: 1.0, d: 0.55 },
  ];
  const reglas = [
    { txt: "UNA TAREA", sub: "por skill", at: T.una },
    { txt: "DESCRIPCIÓN", sub: "concreta", at: T.descr },
    { txt: "UN EJEMPLO", sub: "bueno, dentro", at: T.ejemplo },
    { txt: "PLANTILLA", sub: "lo que no cambia", at: T.nunca },
    { txt: "< 500 LÍNEAS", sub: "en SKILL.md", at: T.menos },
  ];
  const muro = r(t, T.ojo - 0.1, T.ojo + 0.3, BACK) * (1 - r(t, T.recomendacion + 0.2, T.muro + 0.3, IO));
  const raya = r(t, T.recomendacion + 0.2, T.muro + 0.4, IO);
  const reparte = r(t, T.mueve - 0.1, T.archivos + 0.3, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "5", at: T.ini, acento: true }, { w: "REGLAS", at: T.reglas }]} x={540} y={720} t={t} size={100} />
      <E x={540} y={830} t={t} at={T.fina - 0.05} entra="arriba" dist={100}>
        <Tit s={40} color={C.gris}>PARA QUE QUEDE FINA</Tit>
      </E>
      {reglas.map((g, i) => {
        const y = 980 + i * 120;
        return (
          <E key={i} x={540} y={y} t={t} at={g.at - 0.1} entra={i % 2 ? "izq" : "der"} dist={500} dur={0.4}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, width: 860, padding: "14px 26px", borderRadius: 22, background: "#161A22", border: `4px solid ${i === 4 ? CORAL : "#2A3140"}`, boxSizing: "border-box" }}>
              <div style={{ width: 66, height: 66, borderRadius: 18, background: CORAL, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FT, fontWeight: 800, fontSize: 38, color: INK }}>{i + 1}</div>
              <Tit s={40}>{g.txt}</Tit>
              <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: C.gris }}>{g.sub}</div>
              <div style={{ marginLeft: "auto" }}><Pegatina s={56} tipo="check" p={r(t, g.at + 0.2, g.at + 0.5)} /></div>
            </div>
          </E>
        );
      })}
      {/* el muro de 500 líneas que no es un muro */}
      <Titular palabras={[{ w: "OJO:", at: T.ojo, acento: true }, { w: "RECOMENDACIÓN", at: T.recomendacion }]} x={540} y={1890} t={t} size={60} />
      <div style={{ position: "absolute", left: 540, top: 2230, width: 0, height: 0 }}>
        {muro > 0.01 &&
          Array.from({ length: 12 }).map((_, i) => {
            const fila = Math.floor(i / 4);
            const col = i % 4;
            const caida = r(t, T.recomendacion + 0.2 + i * 0.03, T.muro + 0.4 + i * 0.03, IN);
            return (
              <div key={i} style={{ position: "absolute", left: -330 + col * 165 + (fila % 2) * 40, top: -150 + fila * 90 + 600 * caida, width: 150, height: 80, background: "#B5533A", border: `5px solid ${INK}`, borderRadius: 8, transform: `scale(${Math.min(1, muro * 1.2 + caida)}) rotate(${caida * (i % 2 ? 40 : -40)}deg)`, opacity: 1 - caida }} />
            );
          })}
        <div style={{ position: "absolute", left: -470, top: 0, width: 940, height: 10, background: `repeating-linear-gradient(90deg, ${CORAL} 0 30px, transparent 30px 50px)`, opacity: raya }} />
        <div style={{ position: "absolute", left: -200, top: -90, opacity: raya }}><Tit s={48} color={C.acento}>NO ES UN MURO</Tit></div>
      </div>
      {/* si te pasas: el detalle se va a otros archivos */}
      <E x={300} y={2470} t={t} at={T.pasas - 0.15} entra="der" dist={300}>
        <DocSkill s={300} t={t} lineas={1 - 0.5 * reparte} />
      </E>
      {["referencia.md", "ejemplos.md"].map((n, i) => {
        const p = r(t, T.mueve + i * 0.2, T.archivos + 0.3 + i * 0.2, IO);
        if (t < T.mueve) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 300 + (480 + i * 200) * p, top: 2470 + (-140 + i * 220) * p, width: 0, height: 0, opacity: Math.min(1, p * 3) }}>
            <div style={{ position: "absolute", transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * p}) rotate(${(i ? 6 : -6) * p}deg)` }}>
              <DocSkill s={210} t={t} titulo={n} cara={false} />
            </div>
          </div>
        );
      })}
      <E x={540} y={2790} t={t} at={T.otros - 0.05} entra="arriba" dist={150}>
        <Tit s={42} color={C.acento}>EL DETALLE, EN OTROS ARCHIVOS</Tit>
      </E>
    </Escena>
  );
};

export const eventosReglas16b = (L: Linea): Evento[] => {
  const T = tR(L);
  return [
    lib(VA + "Golpe 04.wav", T.ini + 0.05, 0.3, "5 reglas"),
    lib(CL + "Tick 01.wav", T.una, 0.28, "regla 1"),
    lib(CL + "Tick 04.wav", T.descr, 0.28, "regla 2"),
    lib(CL + "Tick 06.wav", T.ejemplo, 0.28, "regla 3"),
    lib(CL + "Tick 08.wav", T.nunca, 0.28, "regla 4"),
    lib(CL + "Tick 10.wav", T.menos, 0.28, "regla 5"),
    lib(W1 + "Woosh rapido 16.wav", T.ojo - 0.15, 0.28, "baja al muro"),
    lib(VA + "Golpe 15.wav", T.ojo + 0.05, 0.32, "aparece el muro"),
    lib(VA + "Crash with glass.wav", T.muro, 0.26, "el muro se cae"),
    lib(UIx + "Scroll 02.wav", T.mueve + 0.1, 0.28, "el detalle se reparte"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ¿CAMBIAS LA SKILL? Lo cargado no se relee solo → vuelve a llamarla → versión nueva
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CM = "cambias";
const tM = (L: Linea) => ({
  ini: L.ini(CM), mitad: L.en(CM, "mitad"), lo: L.en(CM, "Lo que"), claude: L.en(CM, "Claude"), cargo: L.en(CM, "cargó"), relee: L.en(CM, "relee"),
  vuelve: L.en(CM, "Vuelve"), llamarla: L.en(CM, "llamarla"), comprueba: L.en(CM, "comprueba"), nueva: L.en(CM, "nueva."), fin: L.fin(CM),
});

export const Cambias16b: React.FC<BloqueProps> = ({ t, ep, L, desde }) => {
  const T = tM(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.vuelve - 0.2, x: 540, y: 1150, z: 1.06, d: 0.5 }];
  const v2 = r(t, T.mitad - 0.1, T.mitad + 0.4, OUT);
  const recarga = r(t, T.llamarla, T.llamarla + 0.5, IO);
  return (
    <Escena t={t} tomas={tomas}>
      <Titular palabras={[{ w: "¿LA", at: T.ini }, { w: "CAMBIAS?", at: T.ini + 0.15, acento: true }]} x={540} y={720} t={t} size={90} />
      {/* el archivo: v1 → v2 */}
      <E x={260} y={1080} t={t} at={T.ini - 0.1} entra="der" dist={300}>
        <div style={{ position: "relative" }}>
          <DocSkill s={280} t={t} titulo="SKILL.md" />
          <div style={{ position: "absolute", right: -30, top: -20, padding: "6px 18px", borderRadius: 14, background: v2 > 0.5 ? VERDE : "#2A3140", border: `4px solid ${INK}`, fontFamily: FT, fontWeight: 800, fontSize: 34, color: INK, transform: `scale(${1 + 0.2 * golpe(t, T.mitad, T.mitad + 0.4)})` }}>{v2 > 0.5 ? "v2" : "v1"}</div>
        </div>
      </E>
      <E x={260} y={1330} t={t} at={T.mitad} entra="arriba" dist={100}>
        <Tit s={30} color={C.gris}>EN TU CARPETA</Tit>
      </E>
      {/* lo que Claude tiene cargado */}
      <E x={790} y={1080} t={t} at={T.lo - 0.1} entra="izq" dist={400}>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <LogoImg ep={ep} id="claude" s={110} ficha />
          <div style={{ position: "relative", padding: "18px 26px", borderRadius: 22, background: CREMA, border: `5px solid ${INK}`, transform: `rotate(${3 - 6 * recarga}deg)` }}>
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK }}>SKILL.md</div>
            <div style={{ marginTop: 8, padding: "4px 14px", borderRadius: 10, background: recarga > 0.5 ? VERDE : "#C9BBA0", fontFamily: FT, fontWeight: 800, fontSize: 30, color: INK, textAlign: "center" }}>{recarga > 0.5 ? "v2" : "v1"}</div>
          </div>
        </div>
      </E>
      <E x={790} y={1380} t={t} at={T.relee - 0.1} out={T.vuelve} entra="zoom" sale="fade" dist={0} dur={0.3}>
        <Sello14 texto="NO SE RELEE SOLO" size={36} rot={-4} relleno />
      </E>
      {t > T.relee && t < T.vuelve && <Union a={{ x: 420, y: 1080 }} b={{ x: 640, y: 1100 }} p={1} rota={r(t, T.relee, T.relee + 0.4)} />}
      <E x={540} y={1530} t={t} at={T.vuelve - 0.1} entra="arriba" dist={200}>
        <div style={{ padding: "18px 30px", borderRadius: 20, background: "#1D212B", border: `4px solid ${CORAL}`, fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.texto }}>
          <span style={{ color: CORAL }}>› </span>{teclea("/presupuesto-reforma", t, T.vuelve, T.llamarla + 0.3)}
        </div>
      </E>
      {t > T.llamarla && <Union a={{ x: 380, y: 1080 }} b={{ x: 660, y: 1120 }} p={r(t, T.llamarla, T.llamarla + 0.4)} curva={-0.3} color={VERDE} />}
      <E x={790} y={1380} t={t} at={T.nueva - 0.1} entra="zoom" dist={0} dur={0.3}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Pegatina s={60} tipo="check" p={r(t, T.nueva, T.nueva + 0.3)} />
          <Tit s={34} color={VERDE}>VERSIÓN NUEVA</Tit>
        </div>
      </E>
    </Escena>
  );
};

export const eventosCambias16b = (L: Linea): Evento[] => {
  const T = tM(L);
  return [
    lib(CL + "Click suave 03.wav", T.ini, 0.28, "¿la cambias?"),
    lib(DE + "Notificacion digital 06.wav", T.mitad, 0.28, "v1 → v2"),
    lib(VA + "Error y pregunta 08.wav", T.relee, 0.28, "no se relee"),
    lib(CL + "Escribir teclado.wav", T.vuelve, 0.2, "vuelves a llamarla", 0.9),
    lib(DE + "Destello 08.wav", T.nueva, 0.3, "versión nueva"),
  ];
};

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CASCO DE SEGURIDAD (transición de tramo)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const CS = "casco";
const tS = (L: Linea) => ({ y: L.ini(CS), ahora: L.en(CS, "ahora,"), casco: L.en(CS, "casco"), seguridad: L.en(CS, "seguridad."), fin: L.fin(CS) });

export const Casco16b: React.FC<BloqueProps> = ({ t, L, desde }) => {
  const T = tS(L);
  const tomas: Toma[] = [{ t: desde - 1, x: 540, y: 1100, z: 1.0 }, { t: T.casco, x: 540, y: 1080, z: 1.15, d: 0.3 }, { t: T.seguridad + 0.2, x: 540, y: 1100, z: 1.0, d: 0.6 }];
  const cae = r(t, T.ahora - 0.05, T.casco + 0.05, IN);
  const tb = tiembla(t, T.casco + 0.05, T.casco + 0.5, 14);
  return (
    <Escena t={t} tomas={tomas}>
      <div style={{ position: "absolute", left: -200, top: 0, width: 1480, height: 1920, backgroundImage: `repeating-linear-gradient(-45deg, rgba(244,193,82,0.10) 0 60px, transparent 60px 120px)`, opacity: r(t, T.casco, T.casco + 0.3) }} />
      <div style={{ position: "absolute", left: 540 + tb.x, top: 1040 - 900 * (1 - cae) + tb.y, width: 0, height: 0 }}>
        <div style={{ position: "absolute", transform: `translate(-50%, -50%) rotate(${(1 - cae) * 40}deg) scale(${1 + 0.15 * golpe(t, T.casco + 0.05, T.casco + 0.35)})` }}>
          <Casco s={460} t={t} cara="recta" luz={r(t, T.seguridad - 0.1, T.seguridad + 0.3)} />
        </div>
      </div>
      <Titular palabras={[{ w: "CASCO", at: T.casco, acento: true }, { w: "DE", at: T.seguridad - 0.15 }]} x={540} y={1400} t={t} size={96} />
      <Titular palabras={[{ w: "SEGURIDAD", at: T.seguridad }]} x={540} y={1510} t={t} size={96} />
      <Flash t={t} at={T.casco + 0.05} dur={0.35} fuerza={0.5} />
    </Escena>
  );
};

export const eventosCasco16b = (L: Linea): Evento[] => {
  const T = tS(L);
  return [lib(UIx + "Hover 05.wav", T.ahora, 0.3, "cae el casco"), lib(VA + "Golpe 13.wav", T.casco + 0.05, 0.44, "casco"), lib(VA + "Cinematic Bass 4.wav", T.seguridad, 0.3, "seguridad")];
};

