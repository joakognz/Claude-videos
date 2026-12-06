/**
 * Un icono de la serie solo, sobre fondo transparente (composición «Icono»). Sirve para sacar la versión PNG de cada
 * uno a public/iconos/ con scripts/iconos_png.mjs y usarlos fuera de Remotion (esquemas, portadas, historias).
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ArchivoEnv, Aviso, Bicho, Bolita, Candado, Carpeta, Charla, Chispa, Corona, CORAL, Dedo, DocSkill, Engranajes, Enlace, Escudo,
  Fachada, FichaCliente, Interruptores, Lapiz, Llave, Medidor, Movil, NubeCopia, Pegatina, Precio, Programa, Recurso, SobreGala,
  Sorpresa, Varita, Web,
} from "./componentes/Iconos";

const T = 0.4; // instante fijo (ojos abiertos)
const S = 420;

/** nombre del archivo → icono */
export const ICONOS: Record<string, React.ReactNode> = {
  escudo: <Escudo s={S} t={T} />,
  "escudo-susto": <Escudo s={S} t={T} cara="o" />,
  sobre: <SobreGala s={S} abre={0} />,
  corona: <Corona s={S} />,
  bolita: <Bolita s={S * 0.8} t={T} />,
  chispa: <Chispa s={S * 0.7} />,
  aviso: <Aviso s={S} t={T} />,
  precio: <Precio s={S} />,
  medidor: <Medidor s={S} aguja={0.5} t={T} />,
  varita: <Varita s={S} t={T} />,
  skill: <DocSkill s={S} t={T} lineas={1} />,
  lapiz: <Lapiz s={S} />,
  bicho: <Bicho s={S * 0.8} t={T} />,
  sorpresa: <Sorpresa s={S} t={T} abre={1} />,
  charla: <Charla s={S} t={T} />,
  llave: <Llave s={S} t={T} />,
  "archivo-env": <ArchivoEnv s={S} candado={1} />,
  candado: <Candado s={S} cierra={1} />,
  "candado-abierto": <Candado s={S} cierra={0} />,
  interruptores: <Interruptores s={S} estados={[1, 0]} />,
  "ficha-cliente": <FichaCliente s={S} t={T} candado={1} />,
  "nube-copia": <NubeCopia s={S} t={T} gira={0} />,
  web: <Web s={S} />,
  movil: <Movil s={S * 0.6} />,
  programa: <Programa s={S} />,
  engranajes: <Engranajes s={S} t={0} />,
  tienda: <Fachada w={S} nombre="TIENDA" toldo={CORAL} t={T} />,
  carpeta: <Carpeta s={S} />,
  "carpeta-abierta": <Carpeta s={S} abre={1} />,
  esquema: <Recurso s={S} tipo="esquema" />,
  "guia-texto": <Recurso s={S} tipo="texto" />,
  "guia-visual": <Recurso s={S} tipo="visual" />,
  practica: <Recurso s={S} tipo="practica" />,
  "paso-a-paso": <Recurso s={S} tipo="paso" />,
  check: <Pegatina s={S * 0.7} tipo="check" />,
  cruz: <Pegatina s={S * 0.7} tipo="cruz" />,
  enlace: <Enlace s={S * 0.7} />,
  dedo: <Dedo s={S * 0.8} />,
};

export const IconoSuelto: React.FC<{ nombre: string }> = ({ nombre }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <div style={{ position: "relative" }}>{ICONOS[nombre]}</div>
  </AbsoluteFill>
);
