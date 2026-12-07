---
name: "episodio-master-reels"
description: "Usar cuando el usuario pida un episodio, guion, prompt o montaje de la serie de reels Máster de Claude Code (AIgencyx Labs): guion y voz, prompt maestro de Remotion, estilo de edición y animaciones (desde el EP.14), logos y tomas."
---

# Episodio del Máster de Claude Code (AIgencyx Labs)

Serie de reels de Instagram (@aigencyx.labs), ~50 episodios, resumiendo un curso de Claude Code en formato TUTORIAL. El usuario es CEO de AIgencyx Labs (IA para pymes y negocios locales), habla español de España y no es técnico: decide tú lo razonable y explícale lo que haga falta.

## Cuándo se activa
Cuando pida "hazme el episodio N", "guion del N", "prompt del N", o pase un vídeo/documento de una lección del curso para convertirlo en reel.

## Estilo de edición (desde el EP.14, aprobado por el usuario)
Todos los episodios nuevos se montan con el estilo del EP.14: 50 fps con motion blur fuerte, slide left / slide up /
fade / zoom con curvas que arrancan y frenan suave, titulares en Owners Wide palabra a palabra, sellos inclinados,
iconos pegatina con cara y personalidad, cámara que viaja por un lienzo grande y sonidos de la librería del usuario.
**Lee `references/estilo-edicion.md` antes de escribir el prompt maestro o de montar en Remotion.** Se reutiliza el
lenguaje (movimiento, letra, iconos, sonido, cámara), nunca las escenas: cada episodio con su propia composición.

## Reglas obligatorias (van siempre, en todos los episodios)

### A. Nunca copiar el vídeo del curso
- El reel NUNCA se hace igual que el vídeo de la lección. Se reinterpreta: otra estructura, otro orden de explicación cuando convenga, otros ejemplos, otras metáforas y otras frases, y escenas y animaciones propias. Se conserva la idea y los hechos de la lección, no la forma.
- No reutilices el ejemplo concreto del vídeo tal cual cuando se pueda cambiar por otro equivalente (por ejemplo, otro tipo de negocio o proyecto), siempre que siga siendo correcto.
- No copies su guion, sus frases, sus diapositivas ni su composición visual. El vídeo del curso nunca se pasa a Remotion.
- En cada entrega, indica en una línea qué cosas has cambiado respecto al vídeo del curso.

### B. Imágenes y logos: siempre muchos, y siempre aportados por el usuario
- A Instagram le funciona el contenido muy visual. Cada reel debe forzar el uso de logos e imágenes que el usuario adjunta (logos de marcas, capturas, iconos, fotos de ejemplo), en cada escena donde se nombre algo que tenga logo o imagen.
- La IA que monta el vídeo no dibuja ni inventa logos ni imágenes de marcas, ni sustituye una imagen del usuario por una propia. Solo usa los archivos adjuntos.
- En CADA entrega muestra siempre una tabla con DOS columnas claras: lo que el episodio NECESITA y lo que el usuario YA TIENE (estado TIENES / FALTA), tanto para logos como para otras imágenes (capturas, fotos de ejemplo, iconos). Nunca la omitas, aunque esté todo completo.
- Si falta algo, pídeselo y espera antes de dar el prompt como final.

### D. /graphify para ahorrar tokens
- `/graphify` es una skill/herramienta externa (se instala con `pip install graphifyy && graphify install`) que construye un mapa de conocimiento de una carpeta (`graphify-out/GRAPH_REPORT.md` y `graph.json`) para consultarla sin releer todos los archivos.
- En cada conversación sobre esta serie, si `/graphify` está disponible, úsala sobre la carpeta del proyecto: si ya existe `graphify-out/`, lee antes `GRAPH_REPORT.md` y actualízala con `/graphify . --update` cuando hayan cambiado archivos; si no existe, créala.
- Aplica solo a las carpetas de texto (`00_COMUN` y las `EPxx`). Nunca la ejecutes sobre `01_CURSO_ORIGINAL` (contenido del curso), renders, publicados ni vídeos/audios: graphify envía el contenido de documentos e imágenes a Claude para extraer conceptos, así que no incluyas nada privado.
- Si no está instalada, no bloquees el trabajo: continúa sin ella, avísalo una sola vez y pregunta al usuario antes de instalarla (instalar software siempre se consulta).
- Para mirar un archivo concreto, léelo directamente: el ahorro solo es real con carpetas grandes.

## Flujo (en este orden)

### 1. Contexto (lo primero, antes de escribir nada)
Lee todo esto antes de empezar y no preguntes al usuario nada que ya esté resuelto ahí. Lo que digan estas fuentes manda sobre esta skill.
- **Repositorio `joakognz/Claude-videos`** (si está accesible; la rama principal es `claude/script-to-mp3-animation-pukyip`): `CLAUDE.md` entero (sección «Lo primero en una sesión nueva»), el documento del módulo actual (`briefs/serie-claude-code-modulo-2.md` para EP14–EP25), la ficha del episodio `briefs/serie-claude-code-ep-NN/NOTAS_epNN.md` (gancho, negocio de ejemplo, arco o pasos, escenas, piezas propias, logos, tomas, qué comprobar y avance), la ficha del episodio anterior (para no repetir su composición) y `serie-claude-code/public/logos/_LEEME_LOGOS.md`.
- **Proyecto «Sistema Carpetas Máster Claude»** (si el chat lo tiene): `claude/00_EMPIEZA_AQUI.md`, `claude/REGLAS_DE_TRABAJO.md`, `claude/MODULO_2_CIBERSEGURIDAD.md`, `EPNN/NOTAS_epNN.md` y `claude/HOJA_DE_RUTA_MODULOS_2-6.md`. Si no coincide con el repositorio, manda el repositorio.
- La ficha NOTAS del episodio es el punto de partida del guion: respeta su negocio de ejemplo, su formato y sus piezas visuales, y actualízala al terminar cada pieza.
- **Paso a paso:** una pieza cada vez (guion → prompt y tomas → montaje → render), y el usuario revisa cada una antes de seguir. Cada episodio con su propia composición y sus propias animaciones: nunca la misma plantilla en todos.
- Identifica el episodio con la hoja de ruta de abajo. Si ya existe guion o mp3 de ese episodio, MEJÓRALO, no lo rehagas, y no sobrescribas uno aprobado (guarda `_v2`).
- Material de la lección: vídeo + documento. No transcribas el audio del curso ni lo subas a servicios externos. Trabaja con el documento, fotogramas del vídeo si es posible, o la transcripción que pegue el usuario. Si no hay material, pídelo (es lo único que bloquea).

### 2. Preguntas
- Máximo 3 preguntas, solo las que bloquean y no estén resueltas en la carpeta. Lo demás se asume con la opción por defecto y se dice en una línea al final.
- Pregunta SIEMPRE antes de: instalar software, gastar créditos o dinero, subir archivos a servicios externos, borrar/mover/sobrescribir archivos del usuario.

### 3. Guion y bloque de voz
- Una sola parte de ~2:00-2:40 (máx. 3:00 por reel; ~150-160 palabras por minuto). Si no cabe, parte en Parte 1 y Parte 2 (como EP03 y EP04), con cierre "Sígueme para no perdértela" en la parte 1.
- Estructura: arranque "Episodio N de cincuenta. Máster de Claude Code." → gancho y por qué importa → pasos numerados ("Paso uno…") → resumen en una frase → CTA → teaser del siguiente episodio.
- CTA fijo (desde el EP14): "¿Quieres los esquemas de este episodio? Comenta AUDITORIA y te respondo con el enlace. Lo tienes siempre en el link de mi bio. Y si tienes un negocio, te preparamos una auditoría para optimizar tus procesos." Nunca decir "te paso el enlace", "te lo mando por privado" ni "te escribo". Si el episodio no tiene esquema, lo que se ofrece cambia (el prompt, la plantilla…): mira la decisión vigente en el documento del módulo.
- Cierre: "En el siguiente episodio, [tema]. Sígueme para no perdértelo."
- Texto pensado para voz de IA: números en letras, "CLAUDE punto M D", "barra init", "Next punto js", "Visual Studio Code" completo (VS Code solo en etiquetas pequeñas), frases cortas, tuteo, sin precios, sin siglas sin explicar. "Etapas", nunca "fases".
- Nunca prometer resultados garantizados, criticar a personas/cursos (tampoco al curso de origen), ni política o polémicas. No inventar datos: si no está en la lección, pregunta.
- Reglas de contenido ya aprendidas: los archivos están en TU ordenador y luego los SUBES a Drive/GitHub; VS Code → GitHub: PUSH = subir, PULL = sacar; ERP = Planificación de Recursos Empresariales; precios solo como "PRECIOS ORIENTATIVOS · COMPRUÉBALOS" y verifica cifras del curso antes de usarlas.
- ENTREGA el bloque de voz completo EN EL CHAT (listo para copiar al generador de voz) y guárdalo en `EPxx/1_guion_y_voz/voz_epN.txt` si hay carpeta.
- El usuario genera la voz él mismo (voz de IA genérica). Tú no generas voz salvo que lo pida.

### 4. Prompt maestro de Remotion
Genera `PROMPT_MAESTRO_epN.txt` con esta plantilla (rellena lo que va entre corchetes con el episodio):

```
Eres un motion designer senior que trabaja con Remotion. Vas a construir UN reel vertical del episodio [N] de la serie "Máster de Claude Code" de AIgencyx Labs. Público: dueños de negocio y gente que quiere aprender a usar Claude Code. Estilo tutorial, con ritmo.

PASO 0 — ANTES DE GENERAR NADA
1. Comprueba que existen todos los archivos del manifiesto. Lista los que faltan.
2. Calcula la duración real del audio. Si supera 180 s, avísame.
3. Si hay dudas que BLOQUEAN el trabajo (un archivo que falta, un logo que no tienes), pregúntalas todas juntas en una sola lista numerada.
4. No hace falta que me pidas confirmación para empezar: si no hay dudas bloqueantes, empieza directamente. Si las hay, espera solo esas respuestas y sigue.

CONFIG
{ "serie":"Máster de Claude Code","episodio":[N],"total":50,"handle":"@aigencyx.labs","resolucion":"1080x1920","fps":50,
 "motion_blur":{"samples":10,"shutterAngle":360},
 "estilo":{"fondo":"#0B0D12","acento":"#D97757","texto":"#FFFFFF","titulos":"Owners Wide 800 (tildes compuestas)","subtitulos":"Inter","codigo":"JetBrains Mono","look":"iconos pegatina con cara, sellos inclinados, cámara que viaja por un lienzo grande"},
 "audio":"voz_ep[N].mp3","timestamps":"ts_ep[N].json",
 "cta":{"palabra_clave":"AUDITORIA","texto":"[CTA fijo]"},
 "avance":{"titulo":"EP.[N+1] · [TÍTULO]","subtitulo":"[SUBTÍTULO]"},"cierre":"Sígueme para no perdértelo." }

ASSETS (usa SOLO estos archivos; NUNCA redibujes ni inventes un logo de marca; si falta uno, pregúntame)
Logos: [lista con nombres logo_xxx]
Iconos de la serie (estilo pegatina con cara; los que no existan se dibujan en ese estilo): [lista]
Tomas (referencia para animar): toma_01…toma_[NN]
Audio: voz_ep[N].mp3, ts_ep[N].json (timestamps por palabra), musica.mp3 (opcional).

IMÁGENES Y LOGOS (OBLIGATORIO)
Cada escena donde se nombre una marca, herramienta o concepto con imagen debe mostrar el logo o la imagen que adjunto, en el momento exacto en que se dice. Usa muchos, de forma visible y con animación (entrada con spring, escalonados). No dibujes ni inventes logos ni imágenes de marcas: solo mis archivos. Si necesitas uno que no te he pasado, pídemelo y espera.

ORIGINALIDAD
Este reel NO debe parecerse al vídeo del curso: composición, escenas, metáforas y animaciones propias. Solo se mantiene la idea y los datos.

TOMAS = MATERIAL DE REFERENCIA PARA ANIMAR
Las tomas son grabaciones reales de mi pantalla. NO las muestres tal cual: recrea cada una como animación fiel, en el estilo de la serie, con la misma interfaz: mismos menús, paneles, texto y orden de clics. El texto se teclea animado y el cursor se mueve y hace clic como en la toma. No inventes pasos ni pantallas que no salgan en la toma. Sustituye por datos ficticios cualquier correo, token, ruta o nombre real.

INTRO (máx. 4 s)
Abre con un gancho visual propio del episodio (suspense, un dato, una pregunta) y el título del episodio entrando palabra a palabra con slide. La cuadrícula de 50 casillas es opcional (se puede mostrar un instante como «EP.[N]/50»); no hace falta empezar siempre igual.

ESCENAS (tiempos orientativos; mandan los timestamps)
[tabla: minuto — qué se ve — qué logos/tomas. Cada concepto nombrado en la voz muestra su logo en el momento exacto. Termina con CTA AUDITORIA + logo_drive y tarjeta de avance.]

ANIMACIÓN (estilo de la serie desde el EP.14)
- Tiempos derivados de los timestamps por palabra, nunca a ojo.
- 50 fps con motion blur fuerte (10 muestras, obturador 360°) sobre las escenas; subtítulos e insignia, nítidos.
- Movimiento: slide left, slide up, fade y zoom, con curvas que arrancan y frenan suave: in-out fuerte bezier(0.83,0,0.17,1) para cámara y carruseles, ease out bezier(0.16,1,0.3,1) para entradas (~0,5 s), ease in bezier(0.7,0,0.84,0) para salidas (~0,35 s, en la misma dirección en la que entró) y un pop con rebote bezier(0.34,1.45,0.64,1). Varía direcciones y escalona.
- Titulares en Owners Wide, palabra a palabra cuando la voz la dice, la clave en coral; los largos en dos líneas. Sellos inclinados en coral para las ideas clave.
- Iconos pegatina con cara (ojos que parpadean y miran), trazo de tinta grueso, crema y coral, sombra dura.
- Cámara que recorre un lienzo grande: paneos entre ideas, acercamientos a detalles y alejamiento final. Lo que queda atrás se desvanece antes de moverse.
- Transiciones entre bloques: slide (alternando izquierda / arriba) de 0,67 s con curva in-out y un woosh en el corte.
- Nada quieto más de 3 s. Solo spring, interpolate y Easing. Prohibido CSS transitions y setTimeout.
- Subtítulos arriba, palabra a palabra, palabra activa en caja coral #D97757.
- Sonidos de la librería del usuario con el pico en el momento exacto; nunca dos woosh seguidos ni el mismo sonido repetido de cerca. Silencio de música antes de una revelación.
- Música (si la hay) a -20 dB con ducking bajo la voz; final a -14 LUFS.
- Handle arriba a la derecha y badge "EP.[N]/50" arriba a la izquierda.

ENTREGA
Haz directamente el render final a 1080x1920, con voz y música (si la hay). NO hagas render de prueba y NO esperes mi aprobación: entrega el vídeo terminado.
```

El modelo de estilo es el EP.14 (`episodios/ep-14.json` y `src/master/bloques/ep14/` en el repositorio; detalle en `references/estilo-edicion.md`). Sirve para el lenguaje, no para copiar sus escenas.

### 5. Lista de logos y tomas, y ESPERAR los que falten
Después del guion y del prompt, entrega:
- **Tabla de imágenes y logos del episodio** (SIEMPRE, aunque esté todo): columnas `NECESITA` y `ESTADO` (TIENES / FALTA), una fila por logo (`logo_xxx`) y por imagen adicional (capturas, fotos de ejemplo, iconos). Compara con la lista de logos que el usuario ya tiene (abajo). Pide primero los que FALTAN, con el nombre exacto de archivo que debe usar.
- **Tomas a grabar**: `toma_01…` con qué hacer en cada una (clics y textos exactos, con los menús que salgan en la lección descritos para que los grabe en su pantalla). El vídeo del curso nunca se pasa a Remotion.
- Si falta algún logo: dilo claramente, pídeselo al usuario y ESPERA su respuesta. No redibujes logos. Cuando los pase, actualiza la sección ASSETS del prompt (con el nombre de archivo real) y entrégalo final.
- No puedes descargar logos ni música: el usuario los aporta. La música es opcional (`musica.mp3` en 00_COMUN/musica o se añade en Instagram).

### 6. Publicación
- Redacta el caption si lo pide o no existe: tono cercano y directo, tuteo, 1-3 emojis, mismo CTA AUDITORIA, 5-6 hashtags (#claudecode #inteligenciaartificial #automatizacion #desarrolloweb #pymes). El usuario ya no usa ManyChat: todo está en el link de la bio (una página con «Mini auditoría gratis» y «Esquemas del Máster»).
- Esquemas y recursos: propios, inspirados en el curso; nunca documentos originales del curso ni su marca. Cada episodio tiene cinco recursos en el Drive «Master Claude Code - Recursos»: esquemas, guía de texto, guía visual, práctica (ficha de ejercicios en PDF) y paso a paso (vídeo). Si el reel los enseña, que salgan los cinco.

### 7. Guardar y cerrar
- Guarda en el repositorio (`briefs/serie-claude-code-ep-NN/`) y, si el chat tiene el proyecto, también allí (`EPNN/`). Lo común (iconos, plantilla, fuentes, CLAUDE.md) tiene que llegar a la rama principal del repositorio (`claude/script-to-mp3-animation-pukyip`); si no, la siguiente sesión no lo ve.
- Si hay carpeta del proyecto accesible: guarda cada archivo en su subcarpeta (`1_guion_y_voz`, `3_tomas_pantalla`, `4_assets_extra`, `5_proyecto_remotion`, `7_publicacion`), y actualiza NOTAS y HOJA_DE_RUTA y el teaser del episodio anterior. Nombres en minúsculas, guiones bajos, sin tildes ni espacios.
- Si no, entrega todo en el chat en este orden: voz → prompt → logos/tomas.
- Termina diciendo qué creaste o cambiaste y qué espera de él (logos que faltan, tomas, voz). Sin resumen de pasos.

### 8. Esquemas (las láminas del CTA)
**Solo si el usuario los pide.** No se hacen esquemas por defecto en cada episodio. Cuando los pide («esquema», «mapa mental» o «pásamelo a PDF»), van en PNG Full HD (1920x1080, apaisado) y se hacen así:
- **Herramienta del repositorio:** si el repo `joakognz/Claude-videos` está accesible, usa `briefs/esquemas/` (lee `_LEEME.md`). Copia `esquema_ep13.html` como plantilla y cambia solo el bloque `<script>` con las piezas de `esquema.js` (`cabecera`, `caja`, `texto`, `lista`, `flecha`; coordenadas en píxeles). Se pasa a PNG con `node briefs/esquemas/render.mjs <html> <png>`; si no hay `playwright` para Node, vale Chromium con Python (`#hoja`, 1920x1080, escala 1). Letra Poppins (`fuentes/`) y trazo a mano alzada (`lib/rough.js`), sin internet. Guarda el resultado en `briefs/serie-claude-code-ep-NN/7_publicacion/esquema_epNN.png`.
- **Estilo fijo:** fondo `#1C1C1E`; título arriba a la izquierda en mayúsculas (Poppins 700, 40 px) con subtítulo gris; cajas naranjas `#F2781F` con borde `#F7A766`, texto blanco en mayúsculas y numerado («1 · DA CONTEXTO»; las claves que no son pasos, sin número, p. ej. «TU TAREA», «OJO»); flechas blancas finas curvas con punta abierta; listas con checks naranjas (✓) y «!» amarillo para excepciones y reglas de oro; firma pequeña `@aigencyx.labs` en gris abajo a la derecha. **Nada de marcas de agua grandes ni diagonales**: solo la firma en una esquina. Sin efectos de brillo, sombras ni degradados: liso, sencillo y legible.
- **Composición distinta en cada esquema:** no repitas el mismo tipo en todos. Elige según el contenido: flujo de pasos en fila, mapa mental radial con caja central, árbol de decisión (SÍ / NO), escalera de niveles, línea de tiempo, columnas de claves o bloques por etapas. Casi siempre cierra con «TU TAREA» o una caja de conclusión.
- **Contenido propio:** reformula con tus palabras; no copies frases, diapositivas ni numeración del curso. Quita las menciones «Lección N» / «Módulo N» de títulos y cabeceras, la marca del curso y cualquier enlace de afiliado o personal del autor (p. ej. enlaces de hosting con su nombre): el enlace se elimina, el resto de la información se queda. Usa «etapas», nunca «fases».
- **Cifras y precios:** verifícalos con una búsqueda web antes de ponerlos (los PDFs del curso pueden estar desfasados) y marca los precios como «PRECIOS ORIENTATIVOS · COMPRUÉBALOS». Si un dato del documento no coincide con la fuente oficial, usa el oficial y díselo al usuario en una línea.
- **Muchos datos:** reparte en 2 láminas antes que apretar el texto (mínimo ~20 px). Revisa la imagen entera: nada se sale de su caja ni se monta con otro texto ni toca el borde.
- **PDF:** si lo pide, un PDF apaisado 16:9 (1920x1080 px), una lámina por página, con las láminas insertadas como imagen; para varios esquemas, un solo PDF con una página por lámina. Entrega PNG y PDF con SendUserFile.
- Si hay un vídeo de la lección y no hay transcripción, el esquema se hace con los fotogramas (ffmpeg `fps=1/20` + `tile`) y se avisa de que no se ha transcrito el audio.

## Hoja de ruta (episodio → lección)
EP01 Qué es Claude Code (0.1) · EP02 VS Code y arquitectura (0.2) · EP03 Proyectos, instalación y extensiones (0.3-0.5, 2 partes) · EP04 Meta, etapas y costes (0.7-0.9, 2 partes) · EP05 CLAUDE.md e /init (1.1) · EP06 Prompting maestro (1.3) · EP07 Cambios y correcciones (1.4) · EP08 Errores típicos y troubleshooting (1.5) · EP09 Nivel experto (1.6, probable 2 partes) · EP10 El mapa completo (1.7) · EP11 Variantes infinitas (1.8) · EP12 Computer Use (1.9) · EP13 Cierre del módulo 1: pregunta a la audiencia (web / automatizaciones / a medida). Se salta la 1.2; la 0.6 (Hola Mundo) sin asignar.
Módulo 2 · Ciberseguridad (ganó la votación): EP14 Ganó Seguridad · EP15–17 Skills (qué son, cómo se crean, cómo atacan) · EP18 Tus llaves · EP19 Permisos · EP20 Datos de clientes y copias · EP21 El prompt de seguridad · EP22 Webs seguras · EP23 Apps seguras · EP24 SaaS seguros · EP25 Automatizaciones seguras + cierre. Los módulos terminan en un episodio acabado en 5 o en 0. El detalle de cada uno está en su ficha NOTAS.

## Logos que el usuario ya tiene
La lista al día está en la biblioteca del repositorio: `serie-claude-code/public/logos/_LEEME_LOGOS.md` (y `_muestrario.png`). Compárala siempre con esa lista, no con memoria. A 6 dic 2026 hay, entre otros: claude, claude_code, claude_code_texto, anthropic, vscode, whatsapp, drive, gmail, google_sheets, google_cloud, chrome, nodejs, github (gato, círculo y rótulo), github_copilot, git, npm, microsoft, word, aws, hostinger, youtube, live_server, aigencyx (varias versiones), astro, nextjs, vite, tailwind, vercel, netlify, cloudflare_pages, n8n, make, airtable, mcp, php, wordpress, openai_codex y gemini. Lo que no esté en la biblioteca es "FALTA" y se pide.

## Estilo fijo
Fondo #0B0D12, acento coral #D97757, texto blanco, 1080x1920 a 50 fps con motion blur fuerte. Titulares en Owners Wide, subtítulos en Inter y código en JetBrains Mono. Iconos pegatina con cara (los planos antiguos están retirados). Movimiento con slides y curvas que arrancan y frenan suave, cámara que viaja por el lienzo y sonidos de la librería del usuario. Todo el detalle, en `references/estilo-edicion.md`.