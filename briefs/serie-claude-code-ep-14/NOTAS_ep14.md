# EP14 · Ganó Seguridad: así será el módulo 2

**Estado:** montado en Remotion (`episodios/ep-14.json`, composición «Master» con bloques propios `ep14_*`), render a 50 fps y QA
en verde (abajo). Entregado en `entregas/serie-claude-code-ep-14.mp4`. Guion definitivo en `1_guion_y_voz/voz_ep14_v2.txt`; voz de ElevenLabs «Manu Gordillo»
v4, stability 50 y similarity 75 (`audio/raw/serie-claude-code/ep-14.mp3`, 1:46).

## Decisiones tomadas (guion v2, el del usuario)
- **CTA:** el fijo desde el EP14 (Comenta AUDITORIA, todo en el link de la bio). No se promete nada por privado.
- **Tramo de prompts (EP21–25):** entra en el guion: «lo que tienes que decirle exactamente a Claude para que tus
  webs, tus apps, tus programas para clientes y tus automatizaciones nazcan seguros».
- **Confesión quitada:** ya no dice «lo que menos domino». En su lugar, por qué es la mejor elección (lo que todos se
  saltan y lo que más caro sale) y la regla «nada es cien por cien seguro».
- **Novedad:** recursos mejorados y estructura nueva, ordenada por módulos. Cada episodio tiene cinco recursos (son las
  carpetas de su Drive «Master Claude Code - Recursos»): esquemas, guía de texto, guía visual, práctica (ficha de
  ejercicios en PDF) y paso a paso (vídeo). La voz nombra los tres primeros; los otros dos salen en pantalla.

## Estilo nuevo (desde el módulo 2)
Lo pidió el usuario y vale para los siguientes episodios:
- **Movimiento:** slide left, slide up, fade y zoom con curvas que arrancan y frenan suave (`componentes/Mov.tsx`:
  curvas IO, OUT, IN y BACK, `E`, `Titular`, `Trazo`, `Flash`). Entre bloques, transición `slide` con la dirección
  en `bloques[].transicion` del JSON.
- **Motion blur siempre, bastante fuerte:** `"fps": 50` y `"motion_blur": {"samples": 10, "shutterAngle": 360}` en el JSON (la plantilla acepta cualquier fps; por defecto 30)
  (`CameraMotionBlur` envuelve las escenas; subtítulos e insignia quedan nítidos). El render tarda bastante más.
  Para revisar fotogramas rápido: `SIN_BLUR=1 node scripts/fotogramas.mjs …`.
- **Fuente de títulos: Owners Wide** (versión de prueba, en `public/fonts/owners-trial/`; el usuario confirmó que se
  puede publicar). No trae tildes, eñe ni ¿¡: `tildes()` las dibuja encima de la letra base sin tocar la fuente.
- **Iconos nuevos con personalidad** (`componentes/Iconos.tsx`, también en PNG en `public/iconos/`), estilo pegatina con cara: escudo, sobre de
  gala, llave, candado, documento de skill, bicho, fachadas de negocios, carpetas, engranajes, dedo… Sustituyen a
  los iconos y dibujos antiguos de la serie.
- **Sonidos de la librería del usuario** (repo `joakognz/sonidos-videos`): JSON `"sonidos": "libreria"`, función
  `lib()` en `src/master/sfx.ts` (el pico del sonido cae en el momento), catálogo en `sfxCatalogo.ts`
  (`scripts/sfx_libreria.py`). `node scripts/cues.mjs episodios/ep-14.json` comprueba las reglas, copia a
  `public/sfx/` los archivos usados y escribe `5_proyecto_remotion/cues_ep14.json` (momento → archivo).

## Escenas
| Bloque | Qué pasa |
|---|---|
| `ep14_votado` | HABÉIS VOTADO, marcador que rueda hasta 199, MÓDULO 2, sobre de gala que tiembla y se abre en SEGURIDAD (la música calla hasta la revelación) |
| `ep14_cifras` | La imagen del resultado; la cámara pasa por cada fila con un marco coral, corona y sello «¡GANADORA!», «A SOLO 6 VOTOS» |
| `ep14_eleccion` | LA MEJOR ELECCIÓN; camino IDEA → CREAR → SEGURIDAD (fantasma) → PUBLICAR, la bolita se salta la seguridad y PUBLICAR se rompe: «SI FALLA, SALE CARO» |
| `ep14_regla` | UNA REGLA: NADA ES 100% (tachado) SEGURO; medidor de riesgo que baja y varita tachada: SIN MILAGROS |
| `ep14_ruta` | Mapa del módulo (12 paradas, 3 tramos). Tramo 1: tres tarjetas de skills (la del ataque con bicho escondido). Tramo 2: carrusel de tarjetas con slide left (claves, permisos, datos, copias). Tramo 3: mensaje a Claude que se escribe y cuatro tipos de proyecto que reciben su escudo |
| `ep14_negocios` | Fila de fachadas de negocios; jerga tachada (API, TOKEN…): SIN TECNICISMOS |
| `ep14_novedad` | Carpeta del máster que se abre en módulos; los cinco recursos de cada episodio: esquema, guía de texto, guía visual, práctica y paso a paso |
| `ep14_cta` | Caja de comentario escribe AUDITORIA, respuesta pública «¡Hecho! Lo tienes en el link de mi bio», perfil recreado con el link; AUDITORÍA PARA TU NEGOCIO |
| `ep14_avance` | Carretera de paradas hasta EP.15 «QUÉ SON LAS SKILLS»; botón Seguir → Siguiendo |

## Comprobado
- Las cifras coinciden con la imagen de la votación (59 / 53 / 42 / 23 / 22 = 199).
- Fotogramas revisados en todo el vídeo: sin textos cortados ni solapes (Owners Wide es muy ancha: los titulares
  largos van en dos líneas).

## Render y QA
- 1080x1920 a 50 fps, 107,5 s, motion blur 10 muestras · 360°. Render de unos 35 min con 4 núcleos.
- v2 (la entregada): añade práctica y paso a paso a los recursos de la novedad. Lo demás, igual que la v1.
- `qa_master.py`: todo en verde. -13,9 LUFS, pico real -1,8 dBTP, hueco máximo sin cambio visible 0,83 s y
  subtítulos de 2 líneas como mucho.
- Revisado un fotograma cada 2,5 s.

## Avance
«En el siguiente episodio, qué son las skills y por qué todo el mundo habla de ellas.»
