# EP24 · SaaS seguros con prompts

**Estado:** por hacer. **Duración objetivo:** unos 2:30.
**Formato:** incidencia. Empieza con el correo de un cliente que ha visto lo que no debía; luego se explica por qué
pasa y se cierra con las cuatro claves y el prompt.

## Gancho
Correo en pantalla: «Hola, ¿por qué veo la lista de alumnos de otra academia?». Voz: «Este es el correo que nunca
quieres recibir si vendes un programa a varios negocios».

## Negocio de ejemplo: programa para academias de idiomas (ficticio: «AulaFácil»)
Un SaaS: el mismo programa, muchas academias dentro. La Academia Norte y la Academia Sur comparten servidor y base de
datos.

## La metáfora: un edificio de oficinas
Un mismo edificio (el SaaS) con un despacho para cada cliente. Por fuera todos son iguales; lo que importa es que cada
llave abra solo su puerta. El fallo: alguien dejó una llave maestra en recepción. El programa pedía «dame los alumnos»
en lugar de «dame los alumnos **de esta academia**».

## Las cuatro claves
1. **Cada dato lleva su dueño:** todo lo que se guarda lleva el identificador de la academia.
2. **El filtro va en el servidor, siempre:** nunca te fíes de lo que mande el navegador. Mejor aún, una regla en la
   propia base de datos que no deje leer lo de otro cliente.
3. **Roles dentro de cada cliente:** dentro de la Academia Norte, el profesor no ve lo mismo que la directora.
4. **Pagos y planes, comprobados en el servidor:** que nadie pueda activarse el plan de pago tocando un botón.

Prueba final: dos cuentas de prueba, una de cada academia. Si una ve algo de la otra, no se publica.

## Prompt del episodio
Bloque del EP21 + reglas de SaaS: «Cada tabla lleva el identificador del cliente; toda consulta filtra por el cliente
de la sesión en el servidor; añade reglas en la base de datos que lo impidan también; escribe una prueba con dos
clientes que falle si uno ve datos del otro».

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | Bandeja de entrada ficticia; el correo se abre con un golpe de sonido |
| Edificio | Corte de un edificio con despachos iluminados; una llave maestra brilla en recepción |
| Clave 1 | Cada ficha de alumno recibe una etiqueta de color de su academia |
| Clave 2 | Un portero en la puerta del servidor que mira la etiqueta |
| Prueba | Dos pantallas lado a lado (Norte y Sur); la cruzada se pone en rojo y luego en verde |

## Piezas visuales propias
- `EdificioDespachos` (corte en sección con planta por cliente).
- `BandejaCorreo` ficticia.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude_code | TIENES |
| logo_gmail (el correo del cliente) | TIENES |
| logo_nextjs, logo_vercel (con qué está hecho, si se nombra) | TIENES |
| logo_supabase (si se nombran las reglas de la base de datos) | FALTA · opcional |
| logo_stripe (si se nombran los pagos) | FALTA · opcional; mejor «la pasarela de pago» sin marca |
| Iconos persona, cuenta, servidor, llave, tarjeta (linea-coral) | TIENES |

## Tomas
- `toma_01` (opcional): pedirle a Claude Code la prueba de los dos clientes en un proyecto de prueba y verla fallar y
  después pasar.

## Qué comprobar
- Aislamiento entre clientes («multi-tenant»): OWASP Multi-Tenant Security Cheat Sheet, si existe; si no, la
  documentación de Row Level Security de PostgreSQL (postgresql.org/docs, «Row Security Policies»).
- Comprobación de pagos en el servidor con webhooks firmados: documentación de la pasarela que se nombre.
- No dar cifras de incidentes reales sin fuente.

## Avance
«En el siguiente episodio, cerramos el módulo siguiendo un dato por toda una automatización.»
