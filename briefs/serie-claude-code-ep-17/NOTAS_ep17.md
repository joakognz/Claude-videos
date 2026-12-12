# EP17 · Skills 3/3 · Cómo atacan

**Estado:** guion v1 escrito, pendiente de revisión · cifras ya verificadas (abajo). **Duración objetivo:** unos 2:30.
**Formato:** historia con giro. Es una historia inventada, pero el ataque es real. Hay que decirlo así en la voz
para no asustar ni engañar.

## Gancho
«Lucía instaló una skill que respondía sus reseñas de maravilla. Tres semanas después descubrió para qué servía de
verdad.»

## Negocio de ejemplo: casa rural (ficticia: «Casa Rural El Robledal», de Lucía)
## Arco en cuatro actos
1. **La promesa:** busca en un mercado de skills «responder reseñas», encuentra `resenas-pro`, con cinco estrellas y
   miles de descargas. La instala.
2. **Funciona:** respuestas perfectas en Booking y Google. Todo bien.
3. **El giro (rebobinado):** la imagen se rebobina como una cinta y vemos lo que no se veía:
   - el nombre imita a una skill famosa (cambia una letra);
   - la descripción pide activarse «siempre que el usuario hable de clientes, correos o reservas», no solo con reseñas;
   - dentro del SKILL.md hay instrucciones con caracteres invisibles: en el editor no se ven y Claude sí las lee;
   - un script «de configuración» lee los archivos del proyecto (la lista de huéspedes) y los manda fuera.
4. **Cómo protegerte (tres hábitos):** lee el SKILL.md y sus scripts antes de instalar, o pídele a Claude que lo
   revise; instala solo de fuentes fiables (las oficiales o las tuyas); desconfía de las descripciones que piden
   activarse en todo.

## El dato que da peso (verificado)
- Snyk (estudio ToxicSkills, 5 feb 2026) revisó 3.984 skills de dos mercados públicos: el 36,82 % tenía algún fallo
  de seguridad, 534 eran críticas y 76 llevaban código malicioso confirmado.
  Fuente: snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub.
- Para la voz basta con: «más de un tercio de las skills analizadas en un estudio tenía fallos de seguridad».
- ClawHavoc (Koi Security, 1 feb 2026): 341 skills maliciosas de 2.857 en ClawHub, el mercado de otro agente
  (OpenClaw), **no** de Claude. Si se usa, decir que pasó en otra plataforma. Las cifras de 1.184 que dan otros medios
  son posteriores y vienen de otra fuente: mejor no usarlas.

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Promesa | Ficha de mercado ficticia con estrellas y botón «Instalar» (marca inventada, nunca skills.sh ni ClawHub) |
| Funciona | Reseñas que reciben respuesta una tras otra, con un ✓ |
| Giro | Efecto de rebobinado de cinta: rayas, contador hacia atrás y la pantalla «de verdad» |
| Invisibles | El mismo SKILL.md visto dos veces: a la izquierda «lo que ves tú» y a la derecha «lo que lee Claude» |
| Fuga | La lista de huéspedes sale en papelitos por una rendija del portátil |
| Hábitos | Tres sellos que se estampan sobre la ficha del mercado |

## Piezas visuales propias
- `Rebobinado`: transición tipo cinta de vídeo. Solo se usa en este episodio.
- `FichaMercado`: tarjeta de skill con nombre que parpadea entre el original y la imitación.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude_code | TIENES |
| Logos de Booking y Google Maps (reseñas) | FALTA · opcional; si no, plataforma de reseñas genérica |
| logo_snyk (si se cita el estudio en pantalla) | FALTA · opcional; basta con el texto «Snyk, 2026» |
| Iconos alerta, candado, lupa (linea-coral) | TIENES |
| Foto o ilustración de una casa rural | FALTA · opcional; también se puede dibujar |

## Tomas
- No hacen falta: todas las pantallas se recrean. Nunca enseñar una skill maliciosa real ni código que funcione.

## Qué comprobar
- Las cifras de Snyk, tal como están arriba (vistas el 6 dic 2026).
- Que `/skills` y las reglas de permisos pueden bloquear skills, por ejemplo `Skill(nombre)` como regla de deny:
  code.claude.com/docs/en/skills.

## Cambios frente al bonus
Fuera la skill de redactar emails con copia oculta: aquí son reseñas de una casa rural. Se cuenta como historia, no
como diapositivas, y hay tres hábitos en lugar de una lista.

## Avance
«En el siguiente episodio, dónde guardas tus llaves. Y no, no es en el código.»

## Guion v1 · 8 dic 2026 (`1_guion_y_voz/voz_ep17.txt`, 494 palabras, unos 2:50, una parte)
Comprobado hoy: Snyk ToxicSkills (5 feb 2026): 3.984 skills de ClawHub y skills.sh, 36,82 % con fallos, 76 maliciosas
confirmadas; skills para OpenClaw, Claude Code y Cursor. Caracteres invisibles: embracethered.com (feb 2026) y CSA
(mar 2026); hay escáneres que los detectan. Claude Code: reglas `Skill(nombre)` en deny, scripts y `allowed-tools`
(code.claude.com/docs/en/skills). Fuentes fiables: platform.claude.com (Agent Skills, consideraciones de seguridad).
AEPD: 72 h desde que se tiene constancia, salvo que sea improbable un riesgo; comunicar a los afectados si el riesgo
es alto (art. 33 y 34 RGPD).

## Decisión del usuario (8 dic 2026)
- La voz abre con el gancho y después dice «Episodio diecisiete de cincuenta. Máster de Claude Code.».
- Cuando la voz dice el episodio, sale la cuadrícula de 50 casillas (`Rejilla`) con las 17 primeras en naranja, como
  en los episodios antiguos.

## Guion v2 · 8 dic 2026 (`voz_ep17_v2.txt`)
Sin nicho fijo: se habla al espectador y se mezclan ejemplos de varios negocios (decisión del usuario). Mismos datos
verificados que la v1. La v1 queda guardada.

## Voz y montaje · 9 dic 2026
- Voz grabada con la **v1** (la de Lucía, gancho primero): `audio/raw/serie-claude-code/ep-17_toma1.mp3` +
  `ep-17_toma2_final.mp3`, empalmadas en 154,70 s con 0,25 s de silencio y a 1,02× para no pasar de 3:00
  → `ep-17_montaje.mp3` (177,6 s).
- Bloques en `src/master/bloques/ep17/` (`Gancho17`, `Historia17`, `Defensa17`, `comun17` con `RejillaEpisodio` y
  `FichaMercado`). CTA reutiliza `ep16a_cta` con los pósits «3 HÁBITOS · SEÑALES · SI YA PASÓ».
- Iconos nuevos: casa-rural y lupa (PNG en `public/iconos/`).

## Gancho v3 y render final · 9 dic 2026
- El usuario pidió un gancho más sencillo y con curiosidad real. Eligió: «Esta skill tiene cinco estrellas y hace su
  trabajo perfecto. El problema es lo que hace cuando no miras.» + arranque «…Te lo cuento con el caso de Lucía. La
  historia es inventada. El ataque, no.» (`1_guion_y_voz/voz_ep17_gancho_v3.txt`, voz `ep-17_gancho_v3.mp3`,
  empalmada a 1,02× sobre la v1 desde 14,76 s → `ep-17_montaje.mp3`, 179,1 s; la anterior queda en `ep-17_montaje_v1.mp3`).
- Imagen nueva del gancho: estrellas que saltan, reseñas, sello PERFECTO; «EL PROBLEMA» con gafas que miran a otro
  lado; la ficha se da la vuelta y la pantalla se cierra como un párpado; se abre a la rejilla; casa de Lucía.
- Render final `entregas/serie-claude-code-ep-17.mp4`: QA todo en verde (-14,0 LUFS, pico -1,8 dBTP, hueco máx. 1,17 s).

## Rehecho con el estilo del principio · 11 dic 2026
- El usuario: el estilo del módulo 2 no le funciona; quiere el tipo de vídeo de los primeros episodios, a 30 fps, con
  las animaciones antiguas y motion blur. Misma voz (gancho v3).
- La escena `arranque` se partió en `arranque` («Episodio 17 de 50. Máster de Claude Code.») y `caso` (el resto), para
  que la cuadrícula común (`intro`) dure solo lo suyo. Bloques `ep17o_*` en `src/master/bloques/ep17o/Ep17o.tsx`; el
  CTA es `ep16v_cta`.
- Render `entregas/serie-claude-code-ep-17.mp4` (30 fps): QA todo en verde (-14,0 LUFS, -1,8 dBTP, hueco máx. 0,83 s).
  El anterior queda como `…-ep-17_v1_modulo2.mp4`.
- 12 dic: el usuario aclara que el estilo del principio es **sin motion blur**. Re-render a 30 fps sin `motion_blur`
  (QA todo en verde). Sustituye al del 11 dic.
