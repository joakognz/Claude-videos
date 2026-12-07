# EP15 · Skills 1/3 · Qué son

**Estado:** guion v2 (`1_guion_y_voz/voz_ep15_v2.txt`, el bueno), pendiente de que el usuario lo revise. El v1 se descarta:
explicaba otra vez el CLAUDE.md (ya visto en el EP05) y no tenía el enfoque de seguridad del módulo. El v2 abre con las
cifras de instalaciones y mira la skill «con ojos de seguridad» (descripción amplia, programas que se ejecutan,
`allowed-tools` que preaprueba herramientas).
Datos comprobados el 7 dic 2026 en agentskills.io, platform.claude.com (Agent Skills), code.claude.com (skills y
features-overview) y el anuncio de Anthropic del 22 oct 2026 (más de 70 plataformas). Claude Code no trae las skills de
Word, Excel, PowerPoint y PDF (son de la app de Claude): no decirlo en el vídeo. **Duración objetivo:** unos 2:20. **Formato:** explicación con una sola metáfora que lo sostiene
todo, sin pasos numerados (los pasos se guardan para el EP16).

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
| logo_cursor (estándar abierto) | FALTA · opcional |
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
