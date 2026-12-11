import type React from "react";
import type { Evento, Linea } from "../nucleo";
import type { BloqueProps, EpisodioMaster } from "../tipos";
import { Analogia, eventosAnalogia } from "./Analogia";
import { Conseguir, eventosConseguir } from "./Conseguir";
import { Cta, eventosCta } from "./Cta";
import { Ide, eventosIde } from "./Ide";
import { Intro, eventosIntro } from "./Intro";
import { Proximo, eventosProximo } from "./Proximo";
import { PushPull, eventosPushPull } from "./PushPull";
import { Avance, eventosAvance } from "./ep08/Avance";
import { Cta8, eventosCta8 } from "./ep08/Cta8";
import { Cuenta, eventosCuenta } from "./ep08/Cuenta";
import { Esperar, eventosEsperar } from "./ep08/Esperar";
import { Gancho, eventosGancho } from "./ep08/Gancho";
import { Lia, eventosLia } from "./ep08/Lia";
import { Resumen, eventosResumen } from "./ep08/Resumen";
import { Status, eventosStatus } from "./ep08/Status";
import { Tienda, eventosTienda } from "./ep08/Tienda";
import { Avance12, eventosAvance12 } from "./ep12/Avance12";
import { Clave, eventosClave } from "./ep12/Clave";
import { Ejemplo, eventosEjemplo } from "./ep12/Ejemplo";
import { Final, eventosFinal } from "./ep12/Final";
import { Intro12, eventosIntro12 } from "./ep12/Intro12";
import { Plan, eventosPlan } from "./ep12/Plan";
import { Preparar, eventosPreparar } from "./ep12/Preparar";
import { Que, eventosQue } from "./ep12/Que";
import { Trabaja, eventosTrabaja } from "./ep12/Trabaja";
import { Avance13, eventosAvance13 } from "./ep13/Avance13";
import { Caminos13, eventosCaminos13 } from "./ep13/Caminos13";
import { Gancho13, eventosGancho13 } from "./ep13/Gancho13";
import { Auto13, Medida13, Web13, eventosAuto13, eventosMedida13, eventosWeb13 } from "./ep13/Opciones13";
import { Repaso13, eventosRepaso13 } from "./ep13/Repaso13";
import { Voto13, eventosVoto13 } from "./ep13/Voto13";
import { Avance14, Cta14, Negocios14, Novedad14, eventosAvance14, eventosCta14, eventosNegocios14, eventosNovedad14 } from "./ep14/Final14";
import { Cifras14, Eleccion14, Regla14, Votado14, eventosCifras14, eventosEleccion14, eventosRegla14, eventosVotado14, silencioVotado14 } from "./ep14/Inicio14";
import { Ruta14, eventosRuta14 } from "./ep14/Ruta14";
import { Cocina15, eventosCocina15 } from "./ep15/Cocina15";
import { Avance15, Cta15, Estandar15, Regla15, Resumen15, eventosAvance15, eventosCta15, eventosEstandar15, eventosRegla15, eventosResumen15 } from "./ep15/Final15";
import { Dos15, Gafas15, Tres15, Una15, eventosDos15, eventosGafas15, eventosTres15, eventosUna15 } from "./ep15/Riesgos15";
import { Gancho16a, eventosGancho16a } from "./ep16/Gancho16a";
import { Cabecera16a, Carpeta16a, Negocio16a, eventosCabecera16a, eventosCarpeta16a, eventosNegocio16a } from "./ep16/Cuerpo16a";
import { Instrucciones16a, Prueba16a, eventosInstrucciones16a, eventosPrueba16a } from "./ep16/Pasos16a";
import { Avance16a, Cta16a, eventosAvance16a, eventosCta16a } from "./ep16/Final16a";
import { Gancho16b, eventosGancho16b } from "./ep16/Gancho16b";
import { Gancho17, eventosGancho17 } from "./ep17/Gancho17";
import { Invisibles17, Promesa17, Rebobina17, Script17, eventosInvisibles17, eventosPromesa17, eventosRebobina17, eventosScript17 } from "./ep17/Historia17";
import { Gancho18, eventosGancho18 } from "./ep18/Gancho18";
import { Gancho17o, Caso17o, Promesa17o, Funciona17o, Rebobina17o, Nombre17o, Descripcion17o, Invisibles17o, Script17o, Dato17o, Gafas17o, H1_17o, H2_17o, H3_17o, Lucia17o, Resumen17o, Avance17o, eventosGancho17o, eventosCaso17o, eventosPromesa17o, eventosFunciona17o, eventosRebobina17o, eventosNombre17o, eventosDescripcion17o, eventosInvisibles17o, eventosScript17o, eventosDato17o, eventosGafas17o, eventosH1_17o, eventosH2_17o, eventosH3_17o, eventosLucia17o, eventosResumen17o, eventosAvance17o } from "./ep17o/Ep17o";
import { Caminos16w, Cambias16w, Casco16w, Cinco16w, Cuatro16w, Dos16w, Gancho16w, Reglas16w, Resumen16w, Tres16w, eventosCaminos16w, eventosCambias16w, eventosCasco16w, eventosCinco16w, eventosCuatro16w, eventosDos16w, eventosGancho16w, eventosReglas16w, eventosResumen16w, eventosTres16w } from "./ep16v/Parte2_16v";
import { Atajo16v, Avance16v, Cta16v, Gancho16v, Hoy16v, Paso1_16v, Paso2_16v, Paso3_16v, Paso4_16v, Resumen16v, Seguridad16v, eventosAtajo16v, eventosAvance16v, eventosCta16v, eventosGancho16v, eventosHoy16v, eventosPaso1_16v, eventosPaso2_16v, eventosPaso3_16v, eventosPaso4_16v, eventosResumen16v, eventosSeguridad16v } from "./ep16v/Ep16v";
import { Avance18, Extra18, Llaves18, Noticia18, Paso1_18, Paso2_18, Paso3_18, Paso4_18, Repo18, eventosAvance18, eventosExtra18, eventosLlaves18, eventosNoticia18, eventosPaso1_18, eventosPaso2_18, eventosPaso3_18, eventosPaso4_18, eventosRepo18 } from "./ep18/Cuerpo18";
import { Avance17, Dato17, Habitos17, Lucia17, Resumen17, eventosAvance17, eventosDato17, eventosHabitos17, eventosLucia17, eventosResumen17 } from "./ep17/Defensa17";
import { Caminos16b, Cambias16b, Casco16b, Reglas16b, eventosCaminos16b, eventosCambias16b, eventosCasco16b, eventosReglas16b } from "./ep16/Cuerpo16b";
import { Avance16b, Cinco16b, Cuatro16b, Dos16b, Resumen16b, Tres16b, Una16b, eventosAvance16b, eventosCinco16b, eventosCuatro16b, eventosDos16b, eventosResumen16b, eventosTres16b, eventosUna16b } from "./ep16/Seguridad16b";
import { Ejemplo15, Gancho15, Que15, eventosEjemplo15, eventosGancho15, eventosQue15 } from "./ep15/Inicio15";

export type DefBloque = {
  Componente: React.FC<BloqueProps>;
  eventos: (L: Linea, ep: EpisodioMaster) => Evento[];
  /** tramos (s) en los que la música baja casi a cero */
  silencioMusica?: (L: Linea) => [number, number][];
};

/** Tipos de bloque disponibles para "bloques[].tipo" en el JSON del episodio. */
export const BLOQUES: Record<string, DefBloque> = {
  intro: { Componente: Intro, eventos: eventosIntro },
  conseguir: { Componente: Conseguir, eventos: eventosConseguir },
  ide: { Componente: Ide, eventos: eventosIde },
  analogia: { Componente: Analogia, eventos: eventosAnalogia },
  pushpull: { Componente: PushPull, eventos: eventosPushPull },
  proximo: { Componente: Proximo, eventos: eventosProximo },
  cta: { Componente: Cta, eventos: eventosCta },
  // EP.8 · errores típicos y troubleshooting
  ep8_gancho: { Componente: Gancho, eventos: eventosGancho },
  ep8_tienda: { Componente: Tienda, eventos: eventosTienda },
  ep8_cuenta: { Componente: Cuenta, eventos: eventosCuenta },
  ep8_esperar: { Componente: Esperar, eventos: eventosEsperar },
  ep8_status: { Componente: Status, eventos: eventosStatus },
  ep8_lia: { Componente: Lia, eventos: eventosLia },
  ep8_resumen: { Componente: Resumen, eventos: eventosResumen },
  ep8_cta: { Componente: Cta8, eventos: eventosCta8 },
  ep8_avance: { Componente: Avance, eventos: eventosAvance },
  // EP.12 · Computer Use (intro nueva: el navegador trabaja solo)
  ep12_intro: { Componente: Intro12, eventos: eventosIntro12 },
  ep12_que: { Componente: Que, eventos: eventosQue },
  ep12_ejemplo: { Componente: Ejemplo, eventos: eventosEjemplo },
  ep12_preparar: { Componente: Preparar, eventos: eventosPreparar },
  ep12_plan: { Componente: Plan, eventos: eventosPlan },
  ep12_trabaja: { Componente: Trabaja, eventos: eventosTrabaja },
  ep12_clave: { Componente: Clave, eventos: eventosClave },
  ep12_final: { Componente: Final, eventos: eventosFinal },
  ep12_avance: { Componente: Avance12, eventos: eventosAvance12 },
  // EP.13 · cierre del módulo 1 y votación
  ep13_gancho: { Componente: Gancho13, eventos: eventosGancho13 },
  ep13_repaso: { Componente: Repaso13, eventos: eventosRepaso13 },
  ep13_caminos: { Componente: Caminos13, eventos: eventosCaminos13 },
  ep13_web: { Componente: Web13, eventos: eventosWeb13 },
  ep13_auto: { Componente: Auto13, eventos: eventosAuto13 },
  ep13_medida: { Componente: Medida13, eventos: eventosMedida13 },
  ep13_voto: { Componente: Voto13, eventos: eventosVoto13 },
  ep13_avance: { Componente: Avance13, eventos: eventosAvance13 },
  // EP.14 · ganó Seguridad: así será el módulo 2 (sonidos de la librería, motion blur, iconos nuevos)
  ep14_votado: { Componente: Votado14, eventos: eventosVotado14, silencioMusica: silencioVotado14 },
  ep14_cifras: { Componente: Cifras14, eventos: eventosCifras14 },
  ep14_eleccion: { Componente: Eleccion14, eventos: eventosEleccion14 },
  ep14_regla: { Componente: Regla14, eventos: eventosRegla14 },
  ep14_ruta: { Componente: Ruta14, eventos: eventosRuta14 },
  ep14_negocios: { Componente: Negocios14, eventos: eventosNegocios14 },
  ep14_novedad: { Componente: Novedad14, eventos: eventosNovedad14 },
  ep14_cta: { Componente: Cta14, eventos: eventosCta14 },
  ep14_avance: { Componente: Avance14, eventos: eventosAvance14 },
  // EP.15 · qué es una skill (la cocina de un restaurante; palabras con glow en los subtítulos)
  ep15_gancho: { Componente: Gancho15, eventos: eventosGancho15 },
  ep15_que: { Componente: Que15, eventos: eventosQue15 },
  ep15_ejemplo: { Componente: Ejemplo15, eventos: eventosEjemplo15 },
  ep15_cocina: { Componente: Cocina15, eventos: eventosCocina15 },
  ep15_gafas: { Componente: Gafas15, eventos: eventosGafas15 },
  ep15_una: { Componente: Una15, eventos: eventosUna15 },
  ep15_dos: { Componente: Dos15, eventos: eventosDos15 },
  ep15_tres: { Componente: Tres15, eventos: eventosTres15 },
  ep15_estandar: { Componente: Estandar15, eventos: eventosEstandar15 },
  ep15_regla: { Componente: Regla15, eventos: eventosRegla15 },
  ep15_resumen: { Componente: Resumen15, eventos: eventosResumen15 },
  ep15_cta: { Componente: Cta15, eventos: eventosCta15 },
  ep15_avance: { Componente: Avance15, eventos: eventosAvance15 },
  // EP.16 · creamos una skill (parte 1)
  ep16a_gancho: { Componente: Gancho16a, eventos: eventosGancho16a },
  ep16a_negocio: { Componente: Negocio16a, eventos: eventosNegocio16a },
  ep16a_carpeta: { Componente: Carpeta16a, eventos: eventosCarpeta16a },
  ep16a_cabecera: { Componente: Cabecera16a, eventos: eventosCabecera16a },
  ep16a_instrucciones: { Componente: Instrucciones16a, eventos: eventosInstrucciones16a },
  ep16a_prueba: { Componente: Prueba16a, eventos: eventosPrueba16a },
  ep16a_cta: { Componente: Cta16a, eventos: eventosCta16a },
  ep16a_avance: { Componente: Avance16a, eventos: eventosAvance16a },
  // EP.16 · parte 2
  ep16b_gancho: { Componente: Gancho16b, eventos: eventosGancho16b },
  ep16b_caminos: { Componente: Caminos16b, eventos: eventosCaminos16b },
  ep16b_reglas: { Componente: Reglas16b, eventos: eventosReglas16b },
  ep16b_cambias: { Componente: Cambias16b, eventos: eventosCambias16b },
  ep16b_casco: { Componente: Casco16b, eventos: eventosCasco16b },
  ep16b_una: { Componente: Una16b, eventos: eventosUna16b },
  ep16b_dos: { Componente: Dos16b, eventos: eventosDos16b },
  ep16b_tres: { Componente: Tres16b, eventos: eventosTres16b },
  ep16b_cuatro: { Componente: Cuatro16b, eventos: eventosCuatro16b },
  ep16b_cinco: { Componente: Cinco16b, eventos: eventosCinco16b },
  ep16b_resumen: { Componente: Resumen16b, eventos: eventosResumen16b },
  ep16b_avance: { Componente: Avance16b, eventos: eventosAvance16b },
  // EP.17 · cómo atacan las skills
  ep17_gancho: { Componente: Gancho17, eventos: eventosGancho17 },
  ep17_promesa: { Componente: Promesa17, eventos: eventosPromesa17 },
  ep17_rebobina: { Componente: Rebobina17, eventos: eventosRebobina17 },
  ep17_invisibles: { Componente: Invisibles17, eventos: eventosInvisibles17 },
  ep17_script: { Componente: Script17, eventos: eventosScript17 },
  ep17_dato: { Componente: Dato17, eventos: eventosDato17 },
  ep17_habitos: { Componente: Habitos17, eventos: eventosHabitos17 },
  ep17_lucia: { Componente: Lucia17, eventos: eventosLucia17 },
  ep17_resumen: { Componente: Resumen17, eventos: eventosResumen17 },
  ep17_avance: { Componente: Avance17, eventos: eventosAvance17 },
  ep18_gancho: { Componente: Gancho18, eventos: eventosGancho18 },
  ep16v_gancho: { Componente: Gancho16v, eventos: eventosGancho16v },
  ep16v_hoy: { Componente: Hoy16v, eventos: eventosHoy16v },
  ep16v_paso1: { Componente: Paso1_16v, eventos: eventosPaso1_16v },
  ep16v_paso2: { Componente: Paso2_16v, eventos: eventosPaso2_16v },
  ep16v_paso3: { Componente: Paso3_16v, eventos: eventosPaso3_16v },
  ep16v_paso4: { Componente: Paso4_16v, eventos: eventosPaso4_16v },
  ep16v_atajo: { Componente: Atajo16v, eventos: eventosAtajo16v },
  ep16v_seguridad: { Componente: Seguridad16v, eventos: eventosSeguridad16v },
  ep16v_resumen: { Componente: Resumen16v, eventos: eventosResumen16v },
  ep16v_cta: { Componente: Cta16v, eventos: eventosCta16v },
  ep16v_avance: { Componente: Avance16v, eventos: eventosAvance16v },
  ep17o_gancho: { Componente: Gancho17o, eventos: eventosGancho17o },
  ep17o_caso: { Componente: Caso17o, eventos: eventosCaso17o },
  ep17o_promesa: { Componente: Promesa17o, eventos: eventosPromesa17o },
  ep17o_funciona: { Componente: Funciona17o, eventos: eventosFunciona17o },
  ep17o_rebobina: { Componente: Rebobina17o, eventos: eventosRebobina17o },
  ep17o_nombre: { Componente: Nombre17o, eventos: eventosNombre17o },
  ep17o_descripcion: { Componente: Descripcion17o, eventos: eventosDescripcion17o },
  ep17o_invisibles: { Componente: Invisibles17o, eventos: eventosInvisibles17o },
  ep17o_script: { Componente: Script17o, eventos: eventosScript17o },
  ep17o_dato: { Componente: Dato17o, eventos: eventosDato17o },
  ep17o_gafas: { Componente: Gafas17o, eventos: eventosGafas17o },
  ep17o_h1: { Componente: H1_17o, eventos: eventosH1_17o },
  ep17o_h2: { Componente: H2_17o, eventos: eventosH2_17o },
  ep17o_h3: { Componente: H3_17o, eventos: eventosH3_17o },
  ep17o_lucia: { Componente: Lucia17o, eventos: eventosLucia17o },
  ep17o_resumen: { Componente: Resumen17o, eventos: eventosResumen17o },
  ep17o_avance: { Componente: Avance17o, eventos: eventosAvance17o },
  ep16w_gancho: { Componente: Gancho16w, eventos: eventosGancho16w },
  ep16w_caminos: { Componente: Caminos16w, eventos: eventosCaminos16w },
  ep16w_reglas: { Componente: Reglas16w, eventos: eventosReglas16w },
  ep16w_cambias: { Componente: Cambias16w, eventos: eventosCambias16w },
  ep16w_casco: { Componente: Casco16w, eventos: eventosCasco16w },
  ep16w_dos: { Componente: Dos16w, eventos: eventosDos16w },
  ep16w_tres: { Componente: Tres16w, eventos: eventosTres16w },
  ep16w_cuatro: { Componente: Cuatro16w, eventos: eventosCuatro16w },
  ep16w_cinco: { Componente: Cinco16w, eventos: eventosCinco16w },
  ep16w_resumen: { Componente: Resumen16w, eventos: eventosResumen16w },
  ep18_llaves: { Componente: Llaves18, eventos: eventosLlaves18 },
  ep18_paso1: { Componente: Paso1_18, eventos: eventosPaso1_18 },
  ep18_paso2: { Componente: Paso2_18, eventos: eventosPaso2_18 },
  ep18_paso3: { Componente: Paso3_18, eventos: eventosPaso3_18 },
  ep18_paso4: { Componente: Paso4_18, eventos: eventosPaso4_18 },
  ep18_noticia: { Componente: Noticia18, eventos: eventosNoticia18 },
  ep18_extra: { Componente: Extra18, eventos: eventosExtra18 },
  ep18_repo: { Componente: Repo18, eventos: eventosRepo18 },
  ep18_avance: { Componente: Avance18, eventos: eventosAvance18 },
};
