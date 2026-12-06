# EP20 · Datos de clientes y copias de seguridad

**Estado:** por hacer. **Duración objetivo:** unos 2:30.
**Formato:** dos mitades. Primero una lista de comprobación de seis puntos que se marca en directo; después, un
simulacro con cuenta atrás.

## Gancho
«Lunes, nueve de la mañana. El portátil no arranca. ¿Cuánto tardas en volver a abrir tu negocio?»
(Se abre con el simulacro congelado, se explica la lista y se vuelve al simulacro al final.)

## Negocio de ejemplo: clínica de fisioterapia (ficticia: «Fisio Lumbar»)
Fichas de pacientes, citas y notas de las sesiones. Son datos de salud: los más delicados. **Sin consejo legal**:
solo buenas prácticas, y quien tenga dudas, que consulte a su asesor o a la AEPD.

## Lista de comprobación (se marca con el `marcador` del usuario)
1. **Qué guardas:** solo lo que necesitas. Si no hace falta el DNI, no se pide.
2. **Dónde está:** el ordenador, Drive, la app… Un mapa de dónde viven los datos.
3. **Quién entra:** cada persona con su cuenta, y nada de contraseñas compartidas en un pósit.
4. **Nunca datos reales en las pruebas ni en los prompts:** para probar con Claude, pacientes inventados.
5. **Copias 3-2-1:** tres copias, en dos sitios distintos y una fuera de la oficina.
6. **Prueba a restaurar:** una copia que nunca has restaurado no sabes si funciona.

## Simulacro (vuelve el gancho)
Cronómetro en marcha: portátil nuevo → bajar el proyecto de GitHub (EP02) → recuperar los datos de la copia →
clínica abierta. La comparación «sin copia» frente a «con copia» se ve en dos relojes.

## Matiz importante
Los puntos de control de Claude Code (Esc dos veces, `/rewind`) deshacen cambios del código en la sesión. **No son
una copia de seguridad.** Se usa la tecla Esc del usuario para enseñarlo y tacharlo.

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | Pantalla negra del portátil y reloj de pared en 9:00 |
| Lista | Portapapeles de clínica; cada punto se marca con el rotulador |
| Punto 4 | Una ficha real se emborrona y se cambia por «Paciente Ficticio 01» |
| 3-2-1 | Tres cajas que se reparten: portátil, disco y nube |
| Simulacro | Cronómetro del usuario a pantalla completa, con las etapas que se van marcando |

## Piezas visuales propias
- `Portapapeles` con lista de comprobación.
- `DobleReloj` (sin copia / con copia).

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_drive, logo_github, logo_google_sheets | TIENES |
| logo_claude_code | TIENES |
| Iconos `cronometro`, `marcador` y `tecla-esc` del usuario | TIENES |
| Iconos persona, servidor, candado (linea-coral) | TIENES |
| Foto o ilustración de una clínica | FALTA · opcional |

## Tomas
- `toma_01` (opcional): Esc dos veces / `/rewind` en Claude Code, para enseñar qué es y qué no es.
- `toma_02` (opcional): restaurar una carpeta desde Drive.

## Qué comprobar
- La regla 3-2-1 en una fuente oficial: INCIBE (incibe.es, protege tu empresa, copias de seguridad).
- Que los datos de salud son una categoría especial en el RGPD: aepd.es. Decirlo sin dar asesoría.
- Que los puntos de control de Claude Code no cubren cambios hechos fuera de Claude ni sustituyen a git:
  code.claude.com/docs (checkpointing).

## Avance
«En el siguiente episodio, lo que tienes que decirle a Claude para que todo nazca seguro.»
