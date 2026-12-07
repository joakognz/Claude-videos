# Estilo de edición de la serie (desde el EP.14)

Es el estilo que el usuario aprobó con el EP.14 («me encanta este estilo de edición, para los próximos quiero hacerlos
así»). Vale para todos los episodios nuevos. Lo que aquí se describe ya está construido en el repositorio
`joakognz/Claude-videos` (plantilla «Master», `serie-claude-code/src/master/`). El episodio de referencia es
`episodios/ep-14.json` con sus bloques en `src/master/bloques/ep14/`: ábrelo antes de montar uno nuevo.

**Se reutiliza el lenguaje, no las escenas.** Cada episodio inventa su propia composición y sus propias metáforas,
pero con este vocabulario de movimiento, letra, iconos, sonido y cámara.

## 1. Formato
- 1080x1920 a **50 fps** (`"fps": 50` en el JSON; la plantilla acepta cualquier fps, por defecto 30).
- **Motion blur siempre, bastante fuerte:** `"motion_blur": {"samples": 10, "shutterAngle": 360}`. Lo aplica
  `CameraMotionBlur` de `@remotion/motion-blur` alrededor de las escenas; subtítulos, insignia y sonido quedan fuera
  (nítidos). Cuanto más rápido es el centro de una curva, más estela deja: por eso las curvas son muy in-out.
- Fondo #0B0D12, acento coral #D97757, texto blanco. Subtítulos arriba (Inter, palabra a palabra, la activa en caja
  coral, máx. 2 líneas), insignia EP.N/50 arriba a la izquierda y @aigencyx.labs arriba a la derecha.
- Zona útil de pantalla entre y=640 y y=1580.

## 2. Movimiento (`src/master/componentes/Mov.tsx`)
- Vocabulario: **slide left, slide up, fade, zoom** (y slide right / down y giro como variación). Arrancan y frenan
  suave: nunca lineal.
- Curvas:
  - `IO` = bezier(0.83, 0, 0.17, 1): in-out fuerte, para cámara, carruseles y cosas que cruzan la pantalla (deja
    mucha estela).
  - `OUT` = bezier(0.16, 1, 0.3, 1): entradas (llega rápido y frena largo).
  - `IN` = bezier(0.7, 0, 0.84, 0): salidas (arranca lento y se va rápido).
  - `BACK` = bezier(0.34, 1.45, 0.64, 1): pops con un pelín de rebote (pegatinas, escudos, sellos).
- `E` (elemento con entrada y salida): entra en ~0,5 s con OUT y sale en ~0,35–0,4 s con IN **siguiendo la
  dirección** (lo que entra con slide left sale por la izquierda). Recorrido típico 160–500 px.
- `Titular`: el titular entra **palabra a palabra cuando la voz la dice**, alternando slide up y slide left. La
  palabra clave en coral.
- **Variaciones:** alterna direcciones entre elementos vecinos (der / arriba / izq), escalona 0,1–0,2 s, pequeñas
  rotaciones (±2–6°) y respiración (`respira`) o temblor (`tiembla`) para que nada esté quieto más de 3 s.
- Otros recursos: `Trazo` (tachones y líneas que se dibujan con IO), `Flash` (destello cálido en una revelación).
- Solo `interpolate`, `spring` y `Easing`. Nada de CSS transitions ni `setTimeout`.

## 3. Transiciones entre bloques
- `slide` de `@remotion/transitions`, con la dirección por bloque en el JSON (`bloques[].transicion`: `"izq"` =
  slide left, `"arriba"` = slide up, `"der"`, `"abajo"`). Alterna izq / arriba. Duran 0,67 s con curva IO.
- Cada corte lleva un woosh de la librería con el pico en el corte, rotando una lista (`"sfx_cortes"` en el JSON).

## 4. Cámara
- El lienzo es grande y la cámara (`Toma[]`, easeIO) lo recorre: **paneos** de una sección a otra (bajar a la
  siguiente idea, viajar por un mapa o una carretera), **acercamientos** a un detalle y **alejamiento** final para ver
  todo junto.
- Con zoom z el ancho visible es 1080/z: comprueba que nada se corte en los bordes.
- **Antes de que la cámara se mueva, lo que queda atrás se desvanece** (dale `out` a esos elementos); si no, asoma
  detrás de los subtítulos.

## 5. Letra
- Titulares en **Owners Wide** (versión de prueba, en `public/fonts/owners-trial/`; el usuario confirmó que se puede
  publicar), peso 800. No trae Á É Í Ó Ú Ñ Ü ¿ ¡: `tildes()` (y `E` / `Titular`, que la usan) las dibujan encima.
- Es muy ancha: los titulares largos van en **dos líneas** (p. ej. «NEGOCIOS COMO» / «EL TUYO») y hay que revisar
  cada uno en un fotograma.
- **Sellos** inclinados (−4° a 3°) con relleno coral y texto oscuro para las ideas clave («UNA REGLA», «NOVEDAD»,
  «TE VA A SORPRENDER», «SIN TECNICISMOS»).
- Código y etiquetas pequeñas en JetBrains Mono.

## 6. Iconos (`src/master/componentes/Iconos.tsx`, PNG en `public/iconos/`)
- Estilo **pegatina con personalidad**: trazo de tinta grueso (#17130F), colores planos crema (#F6EEDC) y coral,
  sombra dura desplazada y, cuando tiene sentido, **cara con ojos que parpadean y miran** (escudo, llave, bolita,
  bicho, documento de skill, nube…).
- Hay casi 40 hechos (escudo, candado, llave, archivo .env, ficha de cliente, nube de copias, interruptores, web,
  móvil, programa, engranajes, tienda, carpeta, esquema, guía de texto, guía visual, práctica, paso a paso, check,
  cruz, chispa, corona, medidor, varita, dedo…). Muestrario en `public/iconos/_muestrario.png`.
- Si falta uno, se **dibuja en ese mismo estilo** en `Iconos.tsx`, se añade a `IconoSuelto.tsx` y se exporta con
  `node scripts/iconos_png.mjs <nombre>`. Los iconos antiguos (planos) están retirados: no se usan.
- Los logos de marca siguen siendo solo los del usuario (`public/logos/`), nunca redibujados.

## 7. Sonido (librería del usuario)
- Repo privado `joakognz/sonidos-videos` (clonar en `/home/user/sonidos-videos`). JSON `"sonidos": "libreria"`.
- Cada efecto con `lib(archivo, momento, volumen, "qué pasa")`: el **pico del sonido cae en el momento** (está en
  el catálogo).
- Reglas: nunca el mismo archivo que uno de los dos anteriores y nunca dos woosh seguidos.
  `node scripts/cues.mjs episodios/ep-NN.json` lo comprueba, copia a `public/sfx/` los archivos usados y escribe la
  lista momento → archivo.
- La música baja casi a cero justo antes de una revelación (`silencioMusica` del bloque) y vuelve con el golpe.
- Tipos de sonido: woosh en transiciones y cámara, clicks y ticks en textos, ventanas y pops en tarjetas, golpes y
  risers en revelaciones, un sonido «gracioso» puntual (caja registradora, cristal roto…).

## 8. Escenas que funcionaron en el EP.14 (para inspirarse, no para copiar)
- Gancho con **suspense**: contador que rueda como un marcador hasta la cifra, sobre de gala que tiembla y se abre
  con rayos, silencio de música y golpe.
- **Datos reales** (imagen del usuario) recorridos por la cámara fila a fila, con marco coral, corona y sello.
- **Camino de bloques** (IDEA → CREAR → … → PUBLICAR) con una bolita con cara que salta el paso que todos se saltan y
  el último que se rompe.
- **Tachón** sobre una promesa («100%») y medidor cuya aguja baja.
- **Mapa / carretera de paradas** con tramos: la cámara viaja de tramo en tramo; las tarjetas salen apagadas y se
  encienden cuando la voz las nombra.
- **Carrusel de tarjetas grandes** que entran con slide left y empujan a la anterior, con puntos de posición.
- **Mensaje que se escribe** (lo que hay que decirle a Claude) y piezas que reciben su escudo.
- **Marquesina** de fachadas de negocios y jerga tachada que cae.
- **Carpeta** que se abre en ramas (módulos) y recursos que aparecen (los cinco: esquema, guía de texto, guía visual,
  práctica y paso a paso).
- **CTA** recreado: caja de comentario que teclea AUDITORIA, respuesta pública «¡Hecho! Lo tienes en el link de mi
  bio», perfil con el link y un dedo que lo pulsa.
- **Avance**: carretera de episodios que se desliza al siguiente, que se ilumina, y botón Seguir → Siguiendo.

## 9. Revisión y render
1. Fotogramas sueltos sin blur (rápido):
   `SIN_BLUR=1 ESCALA=0.4 node scripts/fotogramas.mjs episodios/ep-NN.json <segundos…>`, mirados en hojas de
   contacto. Busca textos cortados (la letra es muy ancha), solapes, cosas que asoman detrás de los subtítulos y
   huecos vacíos.
2. Unos pocos fotogramas con blur, en momentos de movimiento, para ver la estela.
3. `node scripts/cues.mjs …` (sonidos en regla) y render con `CONCURRENCIA=4`: a 50 fps con blur tarda unos
   35 min por 1:45 de vídeo.
4. `python scripts/qa_master.py …`: todo en verde (-14 LUFS, pico < -1 dBTP, máx. 3 s sin cambio, subtítulos) y
   un fotograma cada 2,5 s.
5. Entrega en `entregas/serie-claude-code-ep-NN.mp4`, se manda al usuario en el chat y se sube a la rama principal
   (`claude/script-to-mp3-animation-pukyip`).
