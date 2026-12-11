# EP16 · Skills 2/3 · Cómo se crean

**Estado:** dos partes montadas en Remotion (`episodios/ep-16-p1.json` y `ep-16-p2.json`, bloques `ep16a_*` y `ep16b_*` en `src/master/bloques/ep16/`). Voz: parte 1 «Manu Gordillo PVC» (2:51); parte 2 = toma «Manu Gordillo» (hasta «no la pongas») + toma PVC desde «Cuatro» (empalme a 121,7 s), 2:55.
**Formato:** demo en pantalla con pasos numerados. Es el episodio más práctico de los tres de skills.

## Gancho
«Cada vez que visitas una obra, escribes el mismo presupuesto a mano. Hoy lo conviertes en una skill.»

## Negocio de ejemplo: empresa de reformas (ficticia: «Reformas Altamira»)
Tras cada visita, el encargado tiene notas sueltas en el móvil: «baño 6 m², quitar bañera, plato ducha, alicatado
hasta techo, cliente quiere mampara». La skill `presupuesto-reforma` las convierte siempre en el mismo documento:
datos del cliente, partidas, plazos, qué no incluye y condiciones.
**Sin precios en pantalla:** los importes salen como «— €» (regla de la serie).

## Pasos
1. **Paso uno · La carpeta:** `.claude/skills/presupuesto-reforma/` (del proyecto) frente a `~/.claude/skills/`
   (personal, para todos tus proyectos).
2. **Paso dos · La descripción:** la línea más importante. Mala: «ayuda con presupuestos». Buena: qué hace y cuándo
   usarla («cuando el usuario pegue notas de una visita de obra o pida un presupuesto de reforma»).
3. **Paso tres · El cuerpo:** la estructura fija del presupuesto y una plantilla en `plantillas/`.
4. **Paso cuatro · Pruébala:** se pegan las notas, Claude activa la skill sola y sale el presupuesto.

Atajo al final: tres formas de crearla (pedírselo a Claude, con la skill oficial que crea skills o a mano).
Se cuenta como un cruce de caminos, no como lista.

## Las cinco reglas prácticas (lista que se va tachando sobre el SKILL.md)
Una tarea por skill · descripción concreta · cuerpo corto (menos de 500 líneas) · un ejemplo bueno dentro · lo que
siempre es igual, en un script o una plantilla.

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | Notas de móvil desordenadas que vuelan sobre un plano de un baño |
| Paso dos | Dos descripciones lado a lado: la mala no se enciende y la buena sí |
| Paso cuatro | Pantalla partida: notas a la izquierda y el presupuesto maquetándose a la derecha |
| Cierre | El presupuesto se dobla y entra en un sobre con el logo de Gmail (solo si se nombra) |

## Piezas visuales propias
- `NotasMovil`: burbujas de notas que se ordenan solas en partidas.
- `Presupuesto`: documento que se construye por bloques (cabecera → partidas → condiciones).

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude_code, logo_vscode | TIENES |
| logo_word (si se exporta a Word) | TIENES |
| logo_gmail (si se envía) | TIENES |
| Icono carpeta (linea-coral/carpeta.svg) y check | TIENES |
| Foto o ilustración de una obra o un baño | FALTA · opcional, o se dibuja un plano lineal |

## Tomas (grabar con datos ficticios)
- `toma_01`: en Visual Studio Code, crear `.claude/skills/presupuesto-reforma/SKILL.md` desde el explorador.
- `toma_02`: escribir la cabecera (`name` y `description`) y el cuerpo, o pegarlos.
- `toma_03`: en el panel de Claude Code, pegar las notas de la visita y ver cómo usa la skill.
- `toma_04`: el presupuesto final abierto.
- `toma_05` (opcional): `/skills` mostrando la nueva skill.

## Qué comprobar
- Rutas, campos y límites del SKILL.md: code.claude.com/docs/en/skills. A 6 dic 2026: `name` es opcional (por
  defecto, el nombre de la carpeta); `description` es la recomendada y se recorta a 1.536 caracteres en la lista;
  se recomienda menos de 500 líneas. Volver a mirarlo antes de grabar.
- Que existe la skill oficial que crea skills (`skill-creator`) y cómo se llama hoy.

## Cambios frente al bonus
Fuera el acta de reunión con Laura, Carlos y Ana: aquí es un presupuesto de reformas. Las reglas se reescriben y se
ordenan de otra manera.

## Avance
«En el siguiente episodio, la cara oscura: cómo te pueden atacar con una skill.»

## Guion v1 · comprobado el 8 dic 2026
- code.claude.com/docs/en/skills: rutas de proyecto y personal; ningún campo obligatorio; `name` = carpeta por defecto;
  invocación sola o con `/nombre`; menos de 500 líneas; `allowed-tools` sin pedir permiso; compartir con git;
  plugin `skill-creator@claude-plugins-official` (incluye pruebas).
- platform.claude.com (best practices de Agent Skills): la descripción dice qué hace y cuándo usarla; plantillas y ejemplos.
- El guion no usa «lo aprendemos juntos» (la skill de guiones lo prohíbe).
- CTA: se mantiene el fijo («esquemas»); sigue pendiente ofrecer la plantilla de skill en su lugar.

## Guion v2 · 8 dic 2026 (pedido: investigar al máximo y decir las excepciones)
Dos partes. Comprobado en code.claude.com/docs/en/skills (nube y skills personales, prioridad por nombre, cabecera en la
primera línea, recorte de la descripción, archivos de apoyo, `disable-model-invocation`, `/reload-skills`, recarga,
`allowed-tools` y sus excepciones, órdenes `!`), code.claude.com/docs/en/data-usage (entrenamiento y conservación) y
platform.claude.com (Agent Skills: nombre y descripción obligatorios fuera de Claude Code).
Antes de grabar, repasar los plazos de datos: pueden cambiar.

## Montaje (8 dic 2026)
- Guion: `1_guion_y_voz/voz_ep16_v2_parte1.txt` y `_parte2.txt` (ganchos nuevos). La v1 de una sola parte queda guardada.
- Episodios en dos partes: campo `"parte"` en el JSON; salidas `ep-16-p1` / `ep-16-p2` (preparar, fotogramas, cues, render).
- Parte 1 · gancho: estallido de notas de obra + EP.16 + PARTE 1 DE 2 → noche (reloj 22:00, pila ×37, «desde cero») →
  cuatro notas, móvil, cena que se congela → se hace de día, Claude, SKILL.md que se escribe, presupuestos solos →
  carpeta SKILL «ESO ES UNA SKILL». Bloques: negocio (plano del baño), carpeta (explorador, proyecto/usuario, nube,
  quién manda), cabecera (tres guiones, mala/buena, recorte, obligatorio), instrucciones (orden fijo, pendiente,
  importes, plantilla), prueba (Claude Code recreado, «puede», /nombre, disable-model-invocation, /reload-skills), CTA, avance.
- Parte 2 · gancho: cintas «PRECAUCIÓN» → skill «inofensiva» → glitch y rayos X → terminal que ejecuta sola, «SIN
  PERMISO» → dónde mirar → atajos → casco a cámara. Bloques: caminos, reglas (muro que no es muro), cambias, casco,
  una…cinco, resumen, CTA (el de la parte 1, notas según la parte), avance EP.17.
- Iconos nuevos con cara: Reloj, PostIt, Presupuesto, Cena, Casco, Nube, Tijeras (Iconos.tsx e IconoSuelto.tsx;
  falta exportar los PNG con `node scripts/iconos_png.mjs reloj post-it presupuesto cena casco nube tijeras`).
- Scripts nuevos: `vista_previa.mjs` (tramo a media resolución) y `render-trozos.mjs` (render final por trozos).

## Render y QA (8 dic 2026)
- Render por trozos (`scripts/render-trozos.mjs`, máquina de 2 núcleos): 1080x1920 a 50 fps, motion blur 10 muestras.
- Parte 1: `entregas/serie-claude-code-ep-16-p1.mp4`, 172,24 s. QA: -14,0 LUFS, pico -1,5 dBTP, hueco máx. 1,50 s,
  90 bloques de subtítulos (máx. 2 líneas). Un punto rojo sin efecto: «un» se resalta 0,02 s tarde.
- Parte 2: `entregas/serie-claude-code-ep-16-p2.mp4`, 176,16 s. QA: -13,9 LUFS, pico -1,6 dBTP, hueco máx. 0,67 s,
  89 bloques. Dos puntos rojos sin efecto: «la» y «tu» se resaltan 0,02 s tarde.
- Revisado un fotograma cada 2,5 s en las dos partes.
- Captions: `7_publicacion/caption_ep16_p1.txt` y `_p2.txt`.

## Rehacer · guion v3 en una sola parte · 9 dic 2026
- Motivo: el EP16 (dos partes, estilo módulo 2) no tuvo visualizaciones. El usuario pide rehacerlo **en una sola
  parte** y con el **estilo antiguo (EP.1–EP.13: Sora, cuadrícula de 50 casillas, más limpio)** pero a **50 fps con
  motion blur fuerte**.
- Guion `1_guion_y_voz/voz_ep16_v3.txt` (~465 palabras, ~2:40): gancho primero, sin nicho (fichas de producto,
  presupuesto, reseña, cita), cuatro pasos, atajo (pedírsela a Claude o skill-creator) y tres puntos de seguridad.
- Comprobado hoy en code.claude.com/docs/en/skills: rutas de proyecto y personal; campos opcionales, `description`
  recomendada y siempre en contexto; la cabecera solo se lee si `---` es la primera línea; invocación automática o
  con `/nombre`; `disable-model-invocation`; `allowed-tools` sin pedir permiso de forma temporal; archivos de apoyo
  hay que nombrarlos en SKILL.md; plugin `skill-creator@claude-plugins-official` (con pruebas).

## Montaje v3 · 9 dic 2026
- Voz `audio/raw/serie-claude-code/ep-16-v3.mp3` (155,9 s) **sin la frase del avance** (ElevenLabs la cortó): pedida
  al usuario. Cuando llegue, se empalma detrás de «…tus procesos.», se añade 1 s de silencio, se vuelve a pasar
  `preparar.py` y se añade el bloque `ep16v_avance` (ya escrito) al JSON.
- `episodios/ep-16.json` (una parte; los de dos partes siguen en `ep-16-p1/p2.json`). Bloques en
  `src/master/bloques/ep16v/` con piezas del estilo antiguo (Sello, Etiqueta, Pieza, Chip, ventanas de Visual Studio
  Code recreadas, rejilla `intro` común). `Intro.tsx` ahora busca la escena que empieza por «Episodio» (el gancho va
  antes) y, con `"sonidos": "libreria"`, usa sonidos de la librería.
- Render por trozos ya hecho hasta el fotograma 7500 (150 s) en `out/trozos/claude-code-ep-16/`; falta el final.
- 10 dic: llegó la frase del avance (`ep-16-v3_avance.mp3`), empalmada con 0,45 s de pausa → `ep-16_montaje.mp3`
  (164,7 s). Se conservaron los tiempos por palabra de antes para no desincronizar los trozos ya renderizados.
  Render final `entregas/serie-claude-code-ep-16.mp4`: -14,0 LUFS, pico -1,5 dBTP, hueco máx. 1,33 s; el único punto
  rojo es la palabra resaltada fuera de su bloque por centésimas (conocido).

## Parte 2 rehecha · 11 dic 2026
- El usuario pidió lo mismo con la parte 2, con la voz que ya había (`ep-16-p2_montaje.mp3`). Bloques nuevos en
  `src/master/bloques/ep16v/Parte2_16v.tsx` (`ep16w_*`); CTA y avance reutilizan `ep16v_cta` y `ep16v_avance`.
  `Intro.tsx` enseña un sello «PARTE N» cuando el JSON tiene `parte` y la voz dice «Parte».
- `episodios/ep-16-p2.json` ahora apunta a los bloques nuevos; el JSON antiguo queda en
  `briefs/serie-claude-code-ep-16/ep-16-p2_v1_modulo2.json` y el vídeo antiguo en `entregas/…-p2_v1_modulo2.mp4`.
- Render final `entregas/serie-claude-code-ep-16-p2.mp4`: -14,0 LUFS, pico -1,7 dBTP, hueco máx. 0,67 s.
