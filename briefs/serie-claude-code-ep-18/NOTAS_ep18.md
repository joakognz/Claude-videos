# EP18 · Tus llaves

**Estado:** guion v1 escrito, pendiente de revisión · necesita tomas. **Duración objetivo:** unos 2:20.
**Formato:** metáfora corta (los primeros 20 s) + demo con cuatro pasos.

## Gancho
«¿Dejarías la llave de tu negocio debajo del felpudo? Eso es lo que hace tu código cuando pegas una clave dentro.»

## Negocio de ejemplo: inmobiliaria (ficticia: «Pisos Brisa»)
Su app usa una clave de la API de Claude para escribir los anuncios y otra de Gmail para mandar las visitas. Alguien la
programó con las claves pegadas en `config.js` y subió el proyecto a GitHub.

## Recorrido
1. **Metáfora:** felpudo que se levanta, llave dorada con la etiqueta `sk-ant-…FICTICIA`.
2. **Qué es una llave aquí:** claves de API, contraseñas y tokens. Quien la tiene entra como si fueras tú y gasta
   a tu nombre.
3. **Paso uno · `.env`:** las llaves salen del código y van a un archivo aparte.
4. **Paso dos · `.gitignore`:** ese archivo no se sube nunca (se ve `git status` sin el `.env`).
5. **Paso tres · `.env.example`:** una copia con los nombres y sin los valores, para saber qué falta.
6. **Paso cuatro · Si se escapa:** no basta con borrarla del código, porque queda en el historial. Se **revoca** en
   la consola y se crea otra.
7. **Extra con Claude Code:** que Claude tampoco lea el `.env`, con la regla `Read(./.env)` en las reglas de deny.
   Desmiente un mito: el archivo `.claudeignore` no sirve para esto.

## Detalle propio
El repositorio de esta serie es público. Se puede contar en primera persona: «mi repositorio es público, así que
esto me lo aplico yo el primero».

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Felpudo | Felpudo 3D con «BIENVENIDO»; se levanta y aparece la llave |
| El viaje | La llave sale del portátil, entra en el logo de GitHub y aparecen siluetas que la buscan |
| `.env` | La línea de la clave se recorta del código y cae dentro de una caja fuerte con la etiqueta `.env` |
| `.gitignore` | Una barrera tipo parking que no deja pasar a la caja fuerte hacia GitHub |
| Revocar | La llave se parte en dos y aparece una nueva |

## Piezas visuales propias
- `Felpudo` y `CajaFuerte`.
- `Barrera` (parking) para el `.gitignore`.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_github, logo_github_gato, logo_git | TIENES |
| logo_vscode, logo_claude_code | TIENES |
| logo_anthropic (consola de claves) | TIENES |
| logo_gmail | TIENES |
| Icono llave, candado (linea-coral) | TIENES |
| Captura de la consola de claves de Anthropic | Hay referencias en `imagenes/referencias/` · se recrea |

## Tomas (con claves ficticias)
- `toma_01`: en Visual Studio Code, crear `.env` con `CLAUDE_API_KEY=sk-ant-FICTICIA-123`.
- `toma_02`: crear `.gitignore` con `.env` dentro.
- `toma_03`: terminal con `git status`: el `.env` no aparece.
- `toma_04`: crear `.env.example` con los nombres sin valores.
- `toma_05` (opcional): `/permissions` y añadir `Read(./.env)` en deny.

## Qué comprobar
- La regla `Read(./.env)` y que `.claudeignore` no tiene efecto: code.claude.com/docs/en/permissions (vista el
  6 dic 2026).
- La protección de GitHub que bloquea claves al subir (push protection) y si está activa por defecto en repos
  públicos: docs.github.com, en «secret scanning».
- Cómo se revoca una clave en la consola de Anthropic: docs.claude.com.
- No decir en cuántos minutos encuentran una clave los bots, salvo que haya una fuente seria.

## Avance
«En el siguiente episodio, qué dejas hacer a Claude sin preguntarte.»

## Guion v1 · 8 dic 2026 (`1_guion_y_voz/voz_ep18.txt`, 495 palabras, unos 2:50, una parte)
Comprobado hoy: `Read(./.env)` en deny y `.claudeignore` sin efecto; la regla frena herramientas de archivos y cat/head
…, no scripts que abran el archivo (code.claude.com/docs/en/permissions). `.gitignore` no afecta a archivos ya
seguidos → `git rm --cached` (git-scm.com/docs/gitignore). GitHub bloquea por defecto claves de Anthropic al subir
(changelog 13 oct 2026); push protection de usuario activa por defecto en repos públicos y se puede saltar
(docs.github.com). Anthropic desactiva claves halladas en repos públicos y avisa por correo; se borran en
platform.claude.com/settings/keys (support.claude.com/9767949). El repositorio de la serie es público (comprobado).

## Decisión del usuario (8 dic 2026)
- La voz abre con el gancho y después dice «Episodio dieciocho de cincuenta. Máster de Claude Code.».
- Cuando la voz dice el episodio, sale la cuadrícula de 50 casillas (`Rejilla`) con las 18 primeras en naranja, como
  en los episodios antiguos.

## Guion v2 · 8 dic 2026 (`voz_ep18_v2.txt`)
Sin nicho fijo: se habla al espectador y se mezclan ejemplos de varios negocios (decisión del usuario). Mismos datos
verificados que la v1. La v1 queda guardada.

## Voz y montaje · 9 dic 2026
- Voz grabada con la **v2**: `audio/raw/serie-claude-code/ep-18.mp3` (+1 s de silencio → `ep-18_montaje.mp3`, 175,9 s).
- Bloques en `src/master/bloques/ep18/`: `Gancho18` (felpudo → la llave vuela y se clava en `config.js` → ojos en
  la oscuridad → rejilla con 18 naranjas) y `Cuerpo18` (llavero de web/reservas/bot; qué es una llave; paso 1 con
  tijeras y caja fuerte; paso 2 con barrera, excepción `git rm --cached` e historial; paso 3 `.env.example`; paso 4
  borrar ≠ revocar con la consola de claves recreada; letra pequeña de GitHub/Anthropic y «no es una red, es un
  casco»; extra `Read(./.env)`, mito del `.claudeignore`, excepción del script y sandbox; repositorio público con
  sus archivos; resumen y avance con semáforo). CTA reutiliza `ep16a_cta` con «.ENV · GITIGNORE · REVOCAR».
- Iconos nuevos: felpudo, caja-fuerte y barrera (PNG en `public/iconos/`).

## Render final · 9 dic 2026
`entregas/serie-claude-code-ep-18.mp4` (175,9 s, 50 fps con motion blur). QA: -13,9 LUFS, pico -1,7 dBTP, hueco máx.
2,33 s; el único punto rojo es una palabra resaltada fuera de su bloque por centésimas (conocido, inofensivo).
