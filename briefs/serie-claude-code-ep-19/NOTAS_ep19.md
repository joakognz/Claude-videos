# EP19 · Permisos

**Estado:** por hacer · necesita tomas. **Duración objetivo:** unos 2:20.
**Formato:** antes y después, con la pantalla partida en dos columnas espejo durante casi todo el reel.

## Gancho
«Llevas diez veces pulsando "Sí". La undécima es la que borra.»

## Negocio de ejemplo: gimnasio (ficticio: «Gimnasio Forja»)
Claude Code trabaja en la app de socios: cuotas, horarios y fichas. Se le pide lo mismo a los dos Claude: «limpia los
archivos viejos del proyecto».

## Las dos columnas
| ANTES · sin reglas | DESPUÉS · con reglas |
|---|---|
| Le das a «Sí» a todo por cansancio, o lo pones en el modo que se salta los permisos | Reglas pensadas una vez, en `/permissions` |
| Claude decide solo qué borrar | Lo seguro pasa solo, lo delicado pregunta y lo peligroso está prohibido |
| Se lleva por delante la carpeta de copias | El borrado se detiene y te pregunta |

## El semáforo (núcleo del episodio)
- **Verde · permitir:** leer, pasar las pruebas (`npm test`).
- **Ámbar · preguntar:** borrar archivos, `git push`.
- **Rojo · prohibir:** leer el `.env` (enlaza con el EP18) y `rm -rf`.
- Orden en que se aplican: primero prohibir, luego preguntar y luego permitir. Un «permitir» nunca le gana a un
  «prohibir».

## Los modos, en una frase cada uno (sin entrar en todos)
Manual (pregunta casi todo) · Aceptar ediciones · Plan (solo mira, no toca) · Auto (un revisor automático decide) · El que
se salta los permisos: solo dentro de una máquina aislada, nunca en tu ordenador del día a día.

## Idea clave que separa este episodio del EP21
Los permisos los hace cumplir Claude Code, no el modelo. Lo que escribes en el CLAUDE.md orienta a Claude, pero no
cambia estas reglas. Frase para la voz: «el CLAUDE.md es un consejo; los permisos son una cerradura».

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | Contador de «Sí» pulsados: 1, 2, 3… 10, con el dedo cada vez más rápido (icono `mano` del usuario) |
| Columnas | Pantalla partida; el mismo pedido entra por arriba en las dos |
| Semáforo | Cada regla cae en su luz y se queda encendida |
| Final | Columna izquierda en rojo y vacía; la derecha con el aviso «¿Quieres borrar…?» |

## Piezas visuales propias
- `PantallaPartida` con el mismo pedido duplicado.
- `Semaforo` con reglas que caen como fichas.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude_code, logo_vscode | TIENES |
| logo_npm (`npm test`) | TIENES |
| logo_git (`git push`) | TIENES |
| Icono `mano` y `mano_pegatina` del usuario | TIENES |
| Iconos check, cruz, alerta (linea-coral) | TIENES |

## Tomas
- `toma_01`: Claude Code pidiendo permiso para un comando (la ventana de Sí / Sí y no volver a preguntar / No).
- `toma_02`: `/permissions` abierto, añadiendo una regla en deny y otra en ask.
- `toma_03`: el cambio de modo en el panel de Visual Studio Code (Manual → Plan).

## Qué comprobar (code.claude.com/docs/en/permissions, visto el 6 dic 2026)
- Nombres de los modos: `default` (Manual), `acceptEdits`, `plan`, `auto`, `dontAsk` y `bypassPermissions`.
- Orden deny → ask → allow.
- La frase de que los permisos los hace cumplir Claude Code, no el modelo.
- Que `bypassPermissions` solo se recomienda en contenedores o máquinas virtuales.
- Volver a mirarlo antes de grabar: esta página cambia a menudo.

## Avance
«En el siguiente episodio, los datos de tus clientes y qué pasa el día que lo pierdes todo.»
