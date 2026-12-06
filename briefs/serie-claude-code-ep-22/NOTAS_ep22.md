# EP22 · Webs seguras con prompts

**Estado:** por hacer · necesita tomas. **Duración objetivo:** unos 2:30.
**Formato:** auditoría en directo. Una lupa recorre la web y cada hallazgo se clava con una chincheta numerada, como un
parte de inspección. Al final, el parte entero y el prompt que lo arregla.

## Gancho
«Voy a revisar la web de este taller en noventa segundos. Cuenta cuántos fallos encontramos.»
(Contador de hallazgos fijo en una esquina todo el reel.)

## Negocio de ejemplo: taller de bicicletas (ficticio: «Bicis Rueda Libre»)
Web sencilla: inicio, servicios, formulario para pedir cita y un panel para ver las citas.

## Los hallazgos (en el orden en que la lupa los encuentra)
1. **Sin candado:** la web carga sin HTTPS, o no redirige a él.
2. **Clave a la vista:** la clave del mapa o del correo está en el código que descarga el navegador.
3. **Formulario abierto:** no valida lo que llega y no tiene freno contra el spam.
4. **Panel en `/admin`** sin límite de intentos y con un usuario por defecto.
5. **Errores que hablan:** una página de error que enseña rutas y versiones.
6. **Piezas viejas:** plugins o librerías sin actualizar.

## La solución
- Prompt para webs: el bloque del EP21, más lo propio de una web (HTTPS y redirección, cabeceras de seguridad, nada
  secreto en el navegador, formularios validados en el servidor y con antispam, panel protegido).
- Revisión con el comando de Claude Code para revisar la seguridad (`/security-review`, si se confirma) antes de
  publicar.
- Comprobación externa gratuita de las cabeceras (Mozilla Observatory).

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | La web del taller cae dentro de una ventana de navegador y aparece la lupa |
| Hallazgos | La lupa se para, zoom, chincheta con número y nota corta; el contador suma |
| Parte | Hoja de inspección con las seis chinchetas y la casilla «Apto: NO» |
| Arreglo | Las chinchetas saltan una a una al pasar el prompt; la casilla cambia a «Apto: SÍ, revisado» (nunca «100 % seguro») |

## Piezas visuales propias
- `Lupa` con zoom real sobre la ventana.
- `ParteInspeccion` con chinchetas numeradas.
- Se puede reutilizar `Ventana` (navegador del EP12) como pieza común.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_chrome | TIENES |
| logo_wordpress, logo_astro (con qué está hecha la web) | TIENES |
| logo_hostinger, logo_netlify, logo_vercel, logo_cloudflare_pages (dónde se publica) | TIENES |
| logo_claude_code | TIENES |
| Icono lupa, candado, alerta (linea-coral) | TIENES |
| Logo de Mozilla Observatory | FALTA · opcional; si no, se nombra sin logo |

## Tomas (sobre una web de prueba, nunca una web ajena)
- `toma_01`: abrir la web de prueba del taller en el navegador.
- `toma_02`: en Claude Code, lanzar la revisión de seguridad y ver la lista.
- `toma_03`: pedir el arreglo y ver los cambios.
- `toma_04` (opcional): resultado antes y después en el comprobador de cabeceras.

## Qué comprobar
- Que `/security-review` existe hoy y qué hace: code.claude.com/docs.
- Que Mozilla Observatory sigue activo y es gratuito (developer.mozilla.org/observatory).
- Las cabeceras que se nombren (Content-Security-Policy, Strict-Transport-Security…): MDN.
- **Ética:** decir en la voz que esto se hace con tu web o con permiso del dueño.

## Avance
«En el siguiente episodio, un atacante contra Claude: tres asaltos para proteger una app.»
