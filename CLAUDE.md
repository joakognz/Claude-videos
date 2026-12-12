# Claude-videos · reels de AIgencyx Labs

Reels verticales para Instagram (@aigencyx.labs). El usuario es CEO de AIgencyx Labs (IA para pymes y negocios
locales), habla español de España y no es técnico: decide tú lo razonable, explícale lo justo y escríbele en español.

- `serie-claude-code/`: la serie **«Máster de Claude Code»** (50 episodios) en Remotion. Es lo principal; está todo abajo.
- `reel-*/`: reels sueltos, cada uno con su proyecto. Su plantilla es `briefs/plantilla-reel-remotion.md` y su estilo
  de marca es otro (naranja #FF6B1A, Three.js isométrico).
- `briefs/`: ficha de cada reel o episodio · `entregas/`: los mp4 finales · `audio/raw/`: tomas originales de voz.
- `briefs/esquemas/`: los esquemas de cada episodio (las láminas que promete el CTA, que ahora viven en el link de la bio), con el estilo del usuario, sus
  referencias y la plantilla para hacer uno nuevo (ver `_LEEME.md`).
- **Biblioteca de logos e imágenes (para todo el repositorio):** `serie-claude-code/public/logos/` (índice en
  `_LEEME_LOGOS.md`, muestrario en `_muestrario.png`) y `serie-claude-code/public/imagenes/` (`_LEEME_IMAGENES.md`).
  Antes de pedirle un logo al usuario, búscalo ahí. Cuando te pase uno nuevo, guárdalo ahí y súbelo, para que ninguna
  sesión tenga que volver a pedirlo.

## Serie «Máster de Claude Code»

Resume un curso de Claude Code en formato tutorial. Si el usuario pide un episodio, un guion o un prompt de la serie,
usa también su skill `episodio-master-reels`, si la tienes (guion, bloque de voz, prompt maestro, tabla de logos).
Este archivo cuenta lo que vive en el repositorio.

### Estado
| EP | Lección | Dónde |
|---|---|---|
| 01 Qué es Claude Code | 0.1 | `episodios/ep-01.json` (composición antigua «Episodio») · `entregas/serie-claude-code-ep-01.mp4` |
| 02 VS Code, GitHub, PUSH y PULL | 0.2 | `episodios/ep-02.json` (composición «Master») · `entregas/serie-claude-code-ep-02.mp4` |
| 03 Proyectos, instalación y extensiones (2 partes) | 0.3–0.5 | rama `claude/remotion-master-claude-ep3-jykszo` |
| 04 Meta, etapas y costes (2 partes) | 0.7–0.9 | rama `claude/pensive-gates-1di7iv` |
| 05 CLAUDE.md e /init | 1.1 | rama `claude/ecstatic-clarke-w4sggd` |
| 06 Prompting maestro | 1.3 | rama `claude/hopeful-gauss-ztxf8y` |
| 07 Cambios y correcciones | 1.4 | rama `claude/clever-hopper-qupljb` |
| 08 Errores típicos y troubleshooting | 1.5 | `episodios/ep-08.json` · `entregas/serie-claude-code-ep-08.mp4` · `briefs/serie-claude-code-ep-08/` |
| 09 Nivel experto (2 partes) | 1.6 | rama `claude/episodio-9-guion-logos-z4h3v9` |
| 10 El mapa completo | 1.7 | no está en GitHub |
| 11 Variantes infinitas | 1.8 | rama `claude/funny-faraday-ckjnww` (reel de prueba) |
| 12 Computer Use | 1.9 | `episodios/ep-12.json` · `entregas/serie-claude-code-ep-12.mp4` · `briefs/serie-claude-code-ep-12/` |
| 13 Cierre del módulo 1 y votación | — | `episodios/ep-13.json` · `entregas/serie-claude-code-ep-13.mp4` · `briefs/serie-claude-code-ep-13/` |
| 14 Ganó Seguridad: así será el módulo 2 | — | `episodios/ep-14.json` · `entregas/serie-claude-code-ep-14.mp4` · `briefs/serie-claude-code-ep-14/` (50 fps) |
| 15 Skills 1/3 · Qué son | — | `episodios/ep-15.json` · `entregas/serie-claude-code-ep-15.mp4` · `briefs/serie-claude-code-ep-15/` (50 fps, glow) |
| 16 Skills 2/3 · Cómo se crean | — | **Rehecho en estilo EP.1–13 a 50 fps con blur:** parte 1 nueva (v3) `episodios/ep-16.json` · `entregas/serie-claude-code-ep-16.mp4`; parte 2 (misma voz, montaje nuevo) `episodios/ep-16-p2.json` · `entregas/serie-claude-code-ep-16-p2.mp4`. Lo antiguo: `ep-16-p1.json`, `-p1.mp4`, `-p2_v1_modulo2.mp4` y `briefs/serie-claude-code-ep-16/ep-16-p2_v1_modulo2.json` |
| 17 Skills 3/3 · Cómo atacan | — | **Rehecho con el estilo de los primeros episodios (Sora, 30 fps sin motion blur, bloques `ep17o_*`):** `episodios/ep-17.json` · `entregas/serie-claude-code-ep-17.mp4`. Lo antiguo (estilo módulo 2): `briefs/serie-claude-code-ep-17/ep-17_v1_modulo2.json` y `entregas/serie-claude-code-ep-17_v1_modulo2.mp4` |
| 18 Tus llaves | — | `episodios/ep-18.json` · `entregas/serie-claude-code-ep-18.mp4` · `briefs/serie-claude-code-ep-18/` |
| 19–25 Módulo 2 · Ciberseguridad | — | plan en `briefs/serie-claude-code-modulo-2.md` · una carpeta por episodio en `briefs/` |

Cada episodio se hizo en su propia rama: para leer uno, `git fetch origin <rama>` y
`git show origin/<rama>:briefs/serie-claude-code-ep-NN/...`. Siguiente: módulo 2 · Ciberseguridad (ganó la votación del EP13). Va del EP14 al EP25; el plan y el
formato de cada episodio están en `briefs/serie-claude-code-modulo-2.md`. Cada episodio con composición propia;
esquemas solo si el usuario los pide; se trabaja paso a paso, enseñando cada pieza antes de seguir.

### Lo primero en una sesión nueva («hazme el episodio N»)
Antes de escribir nada, lee en este orden y no le preguntes al usuario nada que ya esté aquí:
1. Este archivo entero (reglas fijas, CTA, logos, trampas).
2. `briefs/serie-claude-code-modulo-2.md`: el mapa del módulo, sus reglas y las decisiones pendientes.
3. `briefs/serie-claude-code-ep-NN/NOTAS_epNN.md`: la ficha del episodio (gancho, negocio de ejemplo, arco o pasos,
   escenas y piezas propias, tabla de logos, tomas, qué comprobar y avance). Es el punto de partida del guion.
4. La ficha del episodio anterior (para no repetir su composición) y su carpeta (`1_guion_y_voz`, `7_publicacion`…),
   por si ya hay guion o voz: si existe, se mejora y se guarda como `_v2`.
5. `serie-claude-code/public/logos/_LEEME_LOGOS.md` y `iconos/_LEEME_ICONOS.md`, para la tabla TIENES / FALTA.

Después, el orden de trabajo es: guion y bloque de voz → el usuario lo revisa → prompt maestro y lista de tomas →
el usuario graba y genera la voz → montaje en Remotion → fotogramas sueltos → render → QA. Una pieza cada vez.
Al terminar cada pieza, guárdala en la carpeta del episodio y actualiza su NOTAS (estado y decisiones).

### Cómo se hace un episodio aquí
Material: la voz en MP3 (de ElevenLabs, la genera el usuario), el documento o esquema de la lección y, si hay, el
vídeo del curso, **solo como referencia**. El vídeo del curso nunca entra en el reel.
```bash
cd serie-claude-code
npm ci                                                    # una vez por sesión
pip install numpy scipy pyloudnorm sherpa-onnx soundfile   # una vez por sesión
# modelo de reconocimiento local (490 MB, se descarga en cada sesión; guárdalo en el scratchpad, no en el repositorio):
#   https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8.tar.bz2
# 1) episodios/ep-NN.json: "escenas" con el texto exacto de la voz (con cifras: «401», «platform.claude.com»…)
#    y "bloques" (tipo + escena de inicio). Copia el MP3 a ../audio/raw/serie-claude-code/ep-NN.mp3
#    Añade 1 s de silencio al final (ffmpeg -af apad=pad_dur=1.0) para que el botón «Seguir» termine.
python scripts/preparar.py episodios/ep-NN.json --mp3 ../audio/raw/serie-claude-code/ep-NN_montaje.mp3 --modelo <carpeta del modelo>
node scripts/fotogramas.mjs episodios/ep-NN.json 5 20 40 …   # revisar fotogramas sueltos (rápido)
node scripts/render-lote.mjs episodios/ep-NN.json            # render final → out/claude-code-ep-NN.mp4 (unos 4 min)
python scripts/qa_master.py episodios/ep-NN.json out/claude-code-ep-NN.mp4   # todo en verde
cp out/claude-code-ep-NN.mp4 ../entregas/serie-claude-code-ep-NN.mp4
```
- La máquina tiene 4 núcleos: no pongas `CONCURRENCIA` por encima de 4 (el valor por defecto ya va bien). Si la
  sesión tiene menos núcleos o corta los procesos largos, renderiza por trozos: `node scripts/render-trozos.mjs
  episodios/ep-NN.json` (luego `… unir`). Vista previa rápida de un tramo: `node scripts/vista_previa.mjs ep.json 0 22`.
- Episodios en dos partes: `"parte": 1` o `2` en el JSON (salidas `ep-NN-p1`, `cues_epNN_p1.json`…).
- La voz no se sube a ningún servicio: los tiempos por palabra salen del reconocedor local.
- Revisa siempre con fotogramas sueltos antes del render y un fotograma cada 2,5 s después.
- Ficha del episodio en `briefs/serie-claude-code-ep-NN/` (voz, prompt maestro, tomas, logos, caption, NOTAS).

### Plantilla «Master» (`serie-claude-code/src/master/`)
- Bloques comunes en `bloques/` (intro, conseguir, ide, analogia, pushpull, proximo, cta). Cuando un episodio
  necesita escenas propias, van en `bloques/epNN/` y sus piezas en `componentes/epNN/`, registradas en
  `bloques/index.ts` con prefijo (`ep8_gancho`…). Así los episodios anteriores no cambian.
- Todo depende del tiempo `t`, y los momentos salen de las palabras de la voz: `L.en(escena, "palabra")`.
  **Ojo:** devuelve la primera vez que sale esa palabra en la escena. Si se repite (`en`, `la`, `qué`), busca una frase
  (`L.en("escape", "«en la web")`) o pasa el número de aparición (`L.en("tienda", "qué", 1)`).
- La cámara (`Toma[]`) encuadra el lienzo. La zona útil está entre y=640 y y=1580 de pantalla: arriba van los
  subtítulos y abajo la interfaz de Instagram.
- Piezas reutilizables: `Sello` (PASO N), `Etiqueta`, `Logo`, `Flecha`, `Rejilla` (las 50 casillas), `Cursor`, `Toque`
  y `Editor`. Del EP.8: `Cartel` (cartel colgante que gira de cara), `Dibujos` y `Pantallas`. Las pantallas son
  recreaciones con datos ficticios de la consola de Claude, los límites de uso, la página de estado y Visual Studio
  Code con el panel de Claude Code. Del EP.12: `Elemento3D` (las mini animaciones 3D del usuario, en
  `public/elementos3d/`, sacadas de su vídeo de muestra con `scripts/elementos3d.py`), `Ventana` (navegador) y las
  pantallas de Google Cloud, la API de Gmail, la verificación de la cuenta y el panel de Claude Code. Del EP.13
  (`componentes/ep13/Piezas13.tsx`): `Carta` (carta 9:16 que se da la vuelta y enseña una ilustración),
  `CajaHerramientas` (se abre, recibe piezas que caen dentro y se cierra), `FilaModulo`, `EditorFlujo` (editor de
  automatizaciones recreado, con nodos, conexiones y un pedido que viaja) y `Comentario` (caja de comentario de Instagram). Del EP.15: los iconos de cocina (`Cocinero`, `Lomo`, `Recetario`,
  `Cajon`, `Gafas`, `Chorizo`, `Plato`, `PaseVip`, `Portatil`, `Comanda`) y, en `bloques/ep15/comun15.tsx`, `Hoja`
  (código en papel con líneas resaltadas) y `Plataforma` (logo del usuario o su nombre si falta). Las palabras con
  glow de los subtítulos van en la lista `glow` del JSON (`{escena, palabra, n}`).

### Vuelta al estilo del principio (decisión del usuario, 11 dic 2026)
Los vídeos con el estilo del módulo 2 no le funcionaron en Instagram. Desde el EP.16 se vuelve al **tipo de vídeo de
los EP.1–13**: letra Sora, piezas grandes y limpias (Sello, Etiqueta, Rotulo, Chip, Pieza, ventanas recreadas), una idea
cada vez, la cuadrícula `intro` al decir el episodio, **30 fps y SIN motion blur** (sin `motion_blur` en el JSON; aclarado por el usuario el 12 dic). Modelo: `bloques/ep17o/Ep17o.tsx`
(y `bloques/ep16v/`, piezas en `ep16v/comun16v.tsx`). Los sonidos siguen saliendo de su librería.

### Estilo del módulo 2 (desde el EP.14, lo pidió el usuario; sustituido por el de arriba)
- Movimiento con slide left / slide up / fade / zoom y curvas que arrancan y frenan suave (`src/master/componentes/Mov.tsx`),
  y transición `slide` entre bloques (`bloques[].transicion` en el JSON).
- **Motion blur siempre, bastante fuerte:** `"fps": 50` y `"motion_blur": {"samples": 10, "shutterAngle": 360}` en el JSON (la plantilla acepta cualquier fps; por defecto 30). Para
  fotogramas rápidos, `SIN_BLUR=1`.
- Títulos en **Owners Wide** (versión de prueba, `public/fonts/owners-trial/`). **Decisión del usuario (7 dic 2026):
  se usa esta versión.** No trae tildes ni eñe: se añaden en la edición con `tildes()` / `E` / `Titular` de `Mov.tsx`,
  que las dibujan. Comprueba en un fotograma cada palabra con tilde o eñe. Es muy ancha: comprueba que nada se corte.
- **Iconos de la serie: los nuevos, con cara y personalidad** (`src/master/componentes/Iconos.tsx`, y en PNG en
  `public/iconos/`, ver `_LEEME_ICONOS.md` y `_muestrario.png`). Los antiguos están retirados en `public/iconos/_antiguos/`:
  al usuario no le gustaban. No los uses en episodios nuevos.
  **Si falta un icono, lo dibujas tú, con personalidad y su toque propio** (pegatina, cara y expresión cuando encaje,
  un gesto ligado a lo que dice la voz y movimiento al nombrarse), y lo añades a la biblioteca. Nunca iconos planos genéricos.
- Sonidos de su librería (repo privado `joakognz/sonidos-videos`, clonar en `/home/user/sonidos-videos`): JSON
  `"sonidos": "libreria"`, `lib()` en `src/master/sfx.ts`, y `node scripts/cues.mjs episodios/ep-NN.json` antes del render.

- La skill de la serie (`episodio-master-reels`) recoge este estilo en su anexo «Estilo de edición». Copia al día
  en `briefs/skills/` (SKILL.md, `.skill` y `.zip` para instalarla); si la cambias, actualiza también esa copia.

### Reglas fijas
- **Estilo:** fondo #0B0D12, acento coral #D97757, texto blanco. Tipos: Owners Wide (títulos), Inter (subtítulos) y
  JetBrains Mono (código). 1080x1920 a 50 fps con motion blur (ver «Estilo del módulo 2»). Los EP.1 a EP.13 se
  hicieron con Sora a 30 fps: no se tocan.
- **Composición:** desde el EP.14, cada episodio abre con su propio gancho (máx. 4 s) y la cuadrícula de 50 casillas
  es opcional (EP.1 a EP.11 abrían con ella). El EP.12 estrenó otra: abre con el gancho (el
  navegador trabaja solo) y el título sale como una página en ese navegador (`ep12_intro`). Subtítulos arriba, palabra a palabra, con la
  activa en caja coral (máx. 2 líneas). Insignia EP.N/50 arriba a la izquierda y @aigencyx.labs arriba a la derecha.
- **Música:** -20 dB y -8 dB más bajo la voz. Sonoridad final de -14 LUFS, pico por debajo de -1 dBTP.
- **Movimiento:** como mucho 3 s sin un cambio visible. Solo `spring`, `interpolate` y `Easing`: nada de CSS
  transitions ni `setTimeout`.
- **Logos:** solo los archivos del usuario (`serie-claude-code/public/logos/`, ver `_LEEME_LOGOS.md` y
  `_muestrario.png`). Hay 52: AIgencyx (oscuro, naranja, naranja grande y claro), Claude, Claude Code (mascota y
  rótulo), Anthropic, Visual Studio Code, Word, Microsoft, Drive, Gmail, Google Sheets, Google Cloud, Chrome, GitHub
  (gato, círculo y rótulo), Copilot, git, npm, WhatsApp, Gemini, Codex, ChatGPT (símbolo y rótulo), Cursor, Next.js, Vite, Tailwind, Vercel, Netlify,
  Cloudflare Pages, Hostinger, n8n, Make, Airtable, MCP, PHP, Astro, AWS, Node.js, Live Server, YouTube y WordPress.
  Nunca se redibujan ni se inventan. Si falta uno, se pide con su nombre `logo_xxx` y se espera. Los nuevos se
  guardan en `_originales/` y se les quita el fondo con `scripts/logo_sin_fondo.py`. Los logos oscuros van sobre
  tarjeta clara (`ficha="tarjeta"`).
- **Iconos e imágenes:** los iconos de la serie son los nuevos (`src/master/componentes/Iconos.tsx`, animados, y sus
  PNG en `public/iconos/`, ver `_LEEME_ICONOS.md`); los antiguos (SVG planos y `componentes/ep08/Dibujos.tsx`) están
  retirados, en `public/iconos/_antiguos/`. Los iconos dibujados del usuario (cronómetro, mano, marcador, matraz,
  tecla Esc, normales y en pegatina) siguen en `public/iconos/usuario/`; y sus ilustraciones (floristería, panadería y
  las tres opciones del EP.13: web, automatización y a medida), en `public/imagenes/` (ver `_LEEME_IMAGENES.md`). Las
  capturas de `public/imagenes/referencias/` son solo modelo para recrear pantallas.
- **Nunca copiar el vídeo del curso:** otra estructura, otras metáforas, otros ejemplos (otro tipo de negocio) y otras
  frases. Las pantallas se recrean con datos ficticios.
- **Voz** (texto para el generador): números en letras, «CLAUDE punto M D», «Visual Studio Code» completo, frases
  cortas, tuteo, sin precios. Arranque «Episodio N de cincuenta. Máster de Claude Code.» y pasos «Paso uno…». CTA
  fijo (desde el EP.14): **ya no se pasa el enlace por mensaje privado**; todo está en el link de la biografía
  (un enlace que lleva a más enlaces). Se mantiene pedir el comentario, porque los comentarios alimentan el
  algoritmo: «¿Quieres los esquemas de este episodio? Comenta AUDITORIA y te respondo con el enlace. Lo tienes
  siempre en el link de mi bio. Y si tienes un negocio, te preparamos una auditoría para optimizar tus procesos.»
  Nunca decir «te paso el enlace», «te lo mando por privado» ni «te escribo».
  Cierre: «En el siguiente episodio, [tema]. Sígueme para no perdértelo.»
- **CTA antiguo (EP.1 a EP.13):** esos vídeos dicen «Comenta AUDITORIA y te paso el enlace». No se regrabaron. Al
  publicarlos: fijar un comentario propio («Todo lo del episodio, esquemas incluidos, está en el link de mi bio 👆»),
  responder en público a los dos o tres primeros comentarios («¡Hecho! Lo tienes en el link de mi bio 🔗») y poner
  en la descripción una línea que diga que todo está en el link de la bio.
- **Bio de Instagram (@aigencyx.labs):** «IA y automatización para negocios locales y pymes. / Esquemas del Máster de
  Claude Code 👇 / Mini auditoría gratis en el link». El enlace de la bio es una página (carrd) con los botones
  «Mini auditoría gratis» y «Esquemas del Máster». No hay que prometer mensajes privados en ningún sitio.
- **Recursos del máster** (los que promete el CTA): en el Drive del usuario, carpeta «Master Claude Code - Recursos»,
  ordenada por módulos. Cada episodio tiene cinco: esquemas, guía de texto, guía visual, práctica (ficha de ejercicios
  en PDF) y paso a paso (vídeo). Si un episodio los enseña, que salgan los cinco.
- **Datos:** no inventes cifras. Comprueba los datos técnicos (p. ej. los códigos de error con la skill `claude-api`).
- **Voz de ElevenLabs:** EP.1 y EP.2 con «Manu Gordillo» v4. La del EP.8 es v4 con stability 50 y similarity 75,
  según el nombre del archivo.

### Trampas ya vistas
- Las sesiones nuevas abren la rama principal del repositorio (`claude/script-to-mp3-animation-pukyip`). Lo que se
  guarda solo en la rama de una sesión no lo ve la siguiente: por eso los logos acababan repartidos y había que
  pedirlos otra vez. Lo común (logos, imágenes, plantilla, CLAUDE.md) tiene que llegar a la rama principal.
- Al teclear una URL al ritmo de la voz, termina en ~1 s y carga la página: si no, se ve una pantalla vacía.
- Cuando la cámara se acerca, comprueba que no corte los bordes de una ventana: con zoom z, el ancho visible es 1080/z.
- Las caras de texto del cartel ajustan la letra a la longitud. Si añades textos largos, compruébalos en un fotograma.
- `L.en` ignora tildes y signos: «Tú» encuentra antes el «tu» de «tu ratón». Busca una frase («Tú lo ves»).
- Los clips con transparencia hacen el render más lento y pesado: renderiza con `CONCURRENCIA=3`.
- `preparar.py` ancla el texto del guion a la voz. Si ancla muchas menos palabras de las que tiene el guion, la voz
  no coincide con el guion: revisa el texto de las escenas.
