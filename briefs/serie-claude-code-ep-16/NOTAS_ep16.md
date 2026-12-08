# EP16 · Skills 2/3 · Cómo se crean

**Estado:** guion v2 en dos partes (`1_guion_y_voz/voz_ep16_v2_parte1.txt` y `_parte2.txt`; la v1 queda guardada), pendiente de que el usuario lo revise · **necesita tomas**. **Duración objetivo:** unos 2:40 (si no cabe, 2 partes).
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
