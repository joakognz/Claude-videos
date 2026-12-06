# EP23 · Apps seguras con prompts

**Estado:** por hacer. **Duración objetivo:** unos 2:30.
**Formato:** atacante contra defensor, como un combate a tres asaltos con marcador. Arriba el atacante (en sombra, rojo
apagado) y abajo Claude con el prompt (coral). Cada asalto: el ataque, el fallo que aprovecha y la línea de prompt que
lo cierra.

## Gancho
«Tres ataques que cualquiera puede intentar contra tu app. Vamos a ver si aguanta.»

## Negocio de ejemplo: clínica veterinaria (ficticia: «Veterinaria Huellas»)
App donde cada dueño ve la ficha de su mascota, sus vacunas y sus citas.

## Los tres asaltos
| Asalto | Ataque | Fallo | Lo que se le pide a Claude |
|---|---|---|---|
| 1 · La URL | Cambia `/mascota/1042` por `/mascota/1043` y ve la ficha de otro perro | El servidor no comprueba de quién es el dato | «Comprueba en el servidor que cada dato pertenece al usuario que lo pide» |
| 2 · La puerta | Prueba miles de contraseñas en el inicio de sesión | Sin límite de intentos | «Limita los intentos, bloquea temporalmente y guarda las contraseñas con argon2 o bcrypt» |
| 3 · El formulario | Escribe código en el campo «nombre de la mascota» | Entradas sin validar y consultas montadas a mano | «Valida todas las entradas y usa siempre consultas parametrizadas» |

Marcador final: Defensor 3 · Atacante 0. Matiz en la voz: «hoy ha ganado, pero hay que revisarlo cada vez que
cambias algo».

## Cierre práctico
El prompt de revisión del EP21 en versión app: «Ataca tú mi app: prueba estos tres asaltos y dime dónde caería».

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Presentación | Rótulo de combate: ATACANTE vs CLAUDE, con un campanazo |
| Asalto 1 | La barra de direcciones; el número cambia y aparece la ficha de otro perro → rebobina → «Acceso denegado» |
| Asalto 2 | Una lluvia de contraseñas contra un candado; a los cinco intentos, la puerta se cierra |
| Asalto 3 | El texto malicioso (ficticio y que no funcione) rebota en un escudo |
| Marcador | Marcador 3-0 con el `marcador` del usuario |

## Piezas visuales propias
- `Ring` con rótulo de asalto y campana.
- `MarcadorCombate`.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude_code | TIENES |
| logo_nextjs o logo_nodejs (con qué está hecha la app, si se nombra) | TIENES |
| Iconos `marcador` y `mano` del usuario | TIENES |
| Iconos candado, persona, cruz, check (linea-coral) | TIENES |
| Ilustración de un perro o un gato para la ficha | FALTA · opcional, o silueta dibujada |

## Tomas
- No son obligatorias: las pantallas se recrean.
- `toma_01` (opcional): el prompt de revisión de la app sobre un proyecto de prueba.

## Qué comprobar
- El asalto 1 es el primer riesgo del OWASP API Security Top 10: «Broken Object Level Authorization»
  (owasp.org/API-Security).
- Límite de intentos y almacenamiento de contraseñas: OWASP Authentication Cheat Sheet y Password Storage Cheat Sheet.
- Inyección: OWASP Top 10, última edición.
- **Nunca** enseñar una cadena de ataque que funcione de verdad: en pantalla, texto simbólico.

## Avance
«En el siguiente episodio, el error que más miedo da en un programa con muchos clientes: que uno vea los datos de otro.»
