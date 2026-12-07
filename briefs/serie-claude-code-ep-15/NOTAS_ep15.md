# EP15 · Skills 1/3 · Qué son

**Estado:** montado en Remotion (`serie-claude-code/episodios/ep-15.json`, composición «Master» con bloques propios
`ep15_*` en `src/master/bloques/ep15/`). Voz de ElevenLabs «Manu Gordillo» v4, stability 50 y similarity 75, con el
guion v2 tal cual (`1_guion_y_voz/voz_ep15_v2.txt`): `audio/raw/serie-claude-code/ep-15.mp3`, 2:57 (más 1 s de
silencio al final en `ep-15_montaje.mp3`). `preparar.py` ancló 504 de 510 palabras. Render en
`entregas/serie-claude-code-ep-15.mp4` (ver «Render y QA»).
Datos comprobados el 7 dic 2026 en agentskills.io, platform.claude.com (Agent Skills), code.claude.com (skills y
features-overview) y el anuncio de Anthropic del 22 oct 2026 (más de 70 plataformas). `allowed-tools` es el campo
real de la cabecera de una skill en Claude Code (herramientas que puede usar sin pedir permiso mientras la skill está
activa).

## Escenas (montaje)
| Bloque | Qué pasa |
|---|---|
| `ep15_gancho` | Cae la carpeta SKILL, algo se asoma dentro y se esconde; sello MÓDULO 2 · CIBERSEGURIDAD y escudo. VÉRTIGO: el lienzo se inclina, cuenta hasta 1.000.000 de skills mientras se llena de fichas y 280 MILLONES con flechas de descarga que llueven. «Yo, a diario», botón INSTALAR SKILL con un dedo que se acerca, la carpeta vuela hacia TU ORDENADOR y la para un escudo: ANTES, MIRA. ¿QUÉ ES? ¿QUÉ PUEDE HACER? |
| `ep15_que` | UNA SKILL = UNA CARPETA, trazo hasta el logo de Claude y OFICIO NUEVO. Zoom dentro: SKILL.md recreado (`carta-del-dia`) con ARRIBA, NOMBRE, DESCRIPCIÓN y DEBAJO: INSTRUCCIONES. La carpeta abierta: SKILL.md, plantillas/, ejemplos/ y scripts/ con engranajes: LOS EJECUTA |
| `ep15_ejemplo` | EJEMPLO REAL: reels EP.13–15 que salen de la skill `master-reels` (logo AIgencyx: MÍA); el mensaje «hazme el episodio 15» se escribe y salen EL ESTILO, LAS REGLAS y CÓMO TERMINA con check; SIN REPETÍRSELO NUNCA |
| `ep15_cocina` | Fachada del RESTAURANTE que se acerca hasta entrar. Cocina: cocinero con el logo de Claude en el delantal, estantería de recetarios (skills ficticias del restaurante), encimera y cajón. NIVEL 1: un escáner recorre los lomos y sale la ficha `name` + `description`; segunda balda llena y el medidor CABEZA casi vacío: SIN AGOBIARSE. NIVEL 2: llega la comanda MESA 4, línea al recetario `menu-del-dia`, se abre y se escribe la receta entera. NIVEL 3: se abre el cajón, salen plantilla y ejemplo, y el programa `escandallo.py` se pone en marcha; al cocinero solo le llega la nota RESULTADO |
| `ep15_gafas` | TODO MUY BONITO con chispas; caen unas gafas de seguridad con ojos, «te las pones» (zoom hacia cámara) y desde aquí la pantalla lleva un halo coral; 3 COSAS QUE CASI NADIE MIRA |
| `ep15_una` | 1 · LA DESCRIPCIÓN: la ficha decide cuándo se abre el recetario; se estira y se pone roja (DEMASIADO AMPLIA); el recetario se mete en comandas que no le tocan; platos de tarta, ensalada y café con un chorizo con cara que salta a todos: CHORIZO A TODO |
| `ep15_dos` | 2 · LOS PROGRAMAS: el programa se ejecuta en el portátil, a Claude le llega una nota HECHO, baja un telón (con las gafas se intuye un bicho detrás): NO LO VES. ABRE EL ARCHIVO: `escandallo.py` ficticio con dos líneas en rojo |
| `ep15_tres` | 3 · LOS PERMISOS: diálogo de permiso de Claude Code recreado; la cabecera del SKILL.md con `allowed-tools: Bash, Write` resaltado, BASH y WRITE ya aprobadas, interruptor «Skill activa»; PASE VIP: SIN PEDIR PERMISO |
| `ep15_estandar` | ESTÁNDAR ABIERTO, anillo de 70 casillas (MÁS DE 70 PLATAFORMAS), ChatGPT, Cursor y GitHub Copilot, copias que vuelan (GENIAL PARA COMPARTIR) y carpetas que llegan de todas partes, una con bicho: DE CUALQUIER SITIO |
| `ep15_regla` | MI REGLA = LA DE ANTHROPIC, escudo y FUENTES DE CONFIANZA (LAS MÍAS con AIgencyx, OFICIALES con Claude). SI NO, ABRO TODO: las gafas pasan por SKILL.md, plantilla.md y escandallo.py y cada uno recibe su check. INSTALAR UNA SKILL = INSTALAR UN PROGRAMA y ASÍ DE CLARO |
| `ep15_resumen` | EN RESUMEN: 1 lee el título → 2 abre la receta → 3 ejecuta; gafas grandes: TÚ TIENES QUE SABER QUÉ HAY DENTRO |
| `ep15_cta` | ¿QUIERES LOS ESQUEMAS? (esquema), comanda «COMENTARIO» que teclea COMENTA: AUDITORIA, respuesta «¡Hecho! Lo tienes en el link de mi bio», botón del link con dedo, TU NEGOCIO con la comanda AUDITORÍA, sello AUDITORÍA PARA TU NEGOCIO, OPTIMIZA TUS PROCESOS |
| `ep15_avance` | EP.16 · CREAMOS UNA SKILL: recetario en blanco que un lápiz va escribiendo, DESDE CERO, PARA TU NEGOCIO, escudo Y SEGURA; tarjeta del perfil con Seguir → Siguiendo |

## Piezas nuevas (para la biblioteca)
- Iconos en `src/master/componentes/Iconos.tsx` (y en `IconoSuelto.tsx` para PNG): `Cocinero`, `Lomo`, `Recetario`
  (se abre y escribe la receta), `Cajon`, `Gafas` (de seguridad, con ojos), `Chorizo`, `Plato`, `PaseVip`, `Portatil`
  y `Comanda` (se teclea).
- Subtítulos con **glow** (pedido del 7 dic 2026): lista `glow` en el JSON (`escena`, `palabra`, `n`); 18 palabras,
  al menos 15 palabras entre dos. Lo dibuja `Subtitulos.tsx` (halo coral que entra con la voz, crece un 9 % y respira).
- Piezas del episodio en `bloques/ep15/comun15.tsx`: `LogoImg`, `Plataforma` (logo del usuario o, si no lo hay, el
  nombre en una tarjeta), `Numero`, `Chip`, `Hoja` (código en papel con líneas resaltadas) y `Corchete`.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude, logo_claude_code | TIENES |
| logo_anthropic (la regla) | TIENES |
| logo_github_copilot (estándar abierto) | TIENES |
| logo_aigencyx (las mías, CTA, Seguir) | TIENES |
| logo_drive | TIENES (declarado; no sale) |
| logo_chatgpt (estándar abierto) | TIENES (lo pasó el 7 dic; `logos/chatgpt.png`, y el rótulo en `chatgpt_texto.png`) |
| logo_cursor (estándar abierto) | TIENES (lo pasó el 7 dic; `logos/cursor.png`) |
| Cocina, cocinero, recetarios, cajón, gafas, chorizo, platos, pase VIP, portátil, comanda | LOS DIBUJÉ YO (iconos de la serie) |

`logo_chatgpt` y `logo_cursor` ya están en `public/logos/` (originales en `_originales/`) y en `logos` del JSON;
`Plataforma` los enseña en sus tarjetas blancas (comprobado en el fotograma de 133,5 s).

## Cambios frente al bonus
Metáfora propia (cocina) con tres niveles; enfoque de seguridad (descripción amplia, programas que se ejecutan,
`allowed-tools`); ejemplo propio (la skill de los guiones de la serie); fuera la comparación con RAG; el negocio pasa
de una agencia a un restaurante.

## Render y QA (7 dic 2026)
- Render: 1080x1920 a 50 fps con motion blur (10 muestras, 360°), 178,20 s, 62 MB, 53 min con `CONCURRENCIA=4`.
- `qa_master.py`: formato y duración ✓ · 94 bloques de subtítulos, máx. 2 líneas ✓ · hueco más largo sin cambio
  1,17 s ✓ · -13,9 LUFS y pico -1,7 dBTP ✓.
- Un punto en rojo, sin efecto visible: 3 palabras cortas («la estantería», «se lee», «que necesita») se resaltan
  0,02 s tarde (1 fotograma), porque la palabra anterior dura solo 80 ms en la voz. No merece otro render.
- Revisado un fotograma cada 2,5 s: nada cortado ni solapado; los logos de ChatGPT, Cursor y Copilot salen bien.
- Pendiente: exportar los PNG de los iconos de cocina (`node scripts/iconos_png.mjs cocinero lomo recetario …`).

## Avance
«En el siguiente episodio, creamos una skill desde cero para tu negocio. Y segura, claro.»

## Ideas previas (ficha original)
## Gancho
«Claude puede aprender un oficio nuevo en un minuto. Sin programar. Con una carpeta.»

## La metáfora: la cocina de un restaurante
Claude es el cocinero; las skills, los recetarios de la estantería. Así se explica la **carga progresiva** sin
tecnicismos:
1. **Lomos de la estantería:** el cocinero solo lee el título y una línea de cada recetario (nombre y descripción).
   Puede tener cientos sin que le pese.
2. **Abre el que toca:** entra el pedido «arroz para ocho» y abre solo ese recetario (el SKILL.md entero).
3. **Saca la ficha de emplatado:** solo si la receta lo pide, coge la plantilla o el utensilio del cajón (los
   recursos y scripts de la carpeta).

Después, quién es quién en la cocina, en una sola escena:
- **Skill** = la receta (cómo se hace algo).
- **MCP** = el proveedor que trae el género de fuera (conectar con otras herramientas).
- **Herramienta** = el cuchillo (lo que Claude ya sabe usar: leer, escribir, ejecutar).

Cierre: la receta vale en otras cocinas. Es un estándar abierto (agentskills.io) que también usan otros agentes.

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | Una carpeta cae sobre la encimera y se abre en abanico |
| Qué es | Anatomía de la carpeta: `SKILL.md` + `plantillas/` + `scripts/` (el único momento con código) |
| Niveles 1-2-3 | Estantería → recetario abierto → cajón; cada nivel ilumina lo que entra en la memoria de Claude |
| Quién es quién | Tres tarjetas: receta, proveedor, cuchillo, cada una con su logo |
| Estándar abierto | La misma carpeta entra en varias cocinas, con los logos de cada agente |
| De fábrica | Las que ya trae Claude: Word, Excel, PowerPoint y PDF |

## Piezas visuales propias
- `Estanteria`: lomos con nombres de skills ficticias del restaurante (`carta-del-dia`, `alergenos`, `pedido-proveedor`).
- `Recetario`: libro que se abre con un giro de página (no reutilizar la `Carta` del EP13).

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude, logo_claude_code | TIENES |
| logo_anthropic (quién creó el formato) | TIENES |
| logo_mcp | TIENES |
| logo_word (skill de fábrica) | TIENES |
| logo_openai_codex, logo_gemini, logo_github_copilot (estándar abierto) | TIENES (si se verifica que lo soportan) |
| logo_cursor (estándar abierto) | TIENES (desde el 7 dic) |
| Iconos de Excel, PowerPoint y PDF | FALTA · o se nombran sin logo |
| Ilustración de cocina | No hace falta: se dibuja en el estilo de la serie |

## Tomas
- `toma_01` (opcional): escribir `/skills` en Claude Code y ver la lista de skills cargadas.

## Qué comprobar
- Qué agentes soportan el estándar: agentskills.io (lista oficial de clientes compatibles).
- Que el nombre y la descripción de cada skill están siempre a la vista y el cuerpo se carga solo al usarla:
  code.claude.com/docs/en/skills (lo confirma a 6 dic 2026).
- Qué skills trae Claude de fábrica: documentación de Agent Skills de Anthropic.
- No dar cifras del ranking de skills.sh (cambian cada día).

## Cambios frente al bonus
Metáfora propia (cocina); fuera la comparación con RAG; el ejemplo pasa de una agencia a un restaurante.

## Avance
«En el siguiente episodio, creamos una skill desde cero para tu negocio.»
