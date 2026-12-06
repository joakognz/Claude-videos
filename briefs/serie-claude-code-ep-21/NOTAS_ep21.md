# EP21 · El prompt de seguridad

**Estado:** por hacer · el borrador de los dos prompts está hecho (conversación del 6 dic 2026).
**Duración objetivo:** unos 2:40. Si no cabe, en dos partes: 1/2 el bloque del CLAUDE.md y 2/2 el prompt de revisión.
**Formato:** regla a regla. El reel construye en pantalla el bloque de seguridad del CLAUDE.md, línea a línea, y
cada regla se explica con lo que evita en la peluquería.

## Gancho
«Estas líneas, pegadas una vez en tu proyecto, hacen que Claude programe pensando en la seguridad desde el
principio.»

## Negocio de ejemplo: peluquería con app de reservas (ficticia: «Peluquería Tijera de Oro»)
## Las reglas, agrupadas en cinco bloques
| Bloque | Reglas | Qué evita en la peluquería |
|---|---|---|
| Llaves | `.env` + `.gitignore` + `.env.example` | Que la clave del SMS de recordatorio acabe en GitHub |
| Puertas | Inicio de sesión obligatorio; comprobar en el servidor que cada dato es de quien lo pide | Que una clienta vea las citas de otra |
| Contraseñas | Guardarlas cifradas con bcrypt o argon2, nunca en texto | Que una filtración enseñe las contraseñas |
| Entradas | Validar todo lo que llega, consultas parametrizadas y límite de intentos | Que alguien meta código en el campo «nombre» o pruebe mil contraseñas |
| Silencio | Errores sin detalles internos, registros sin datos personales y guardar solo lo necesario | Que un error enseñe la base de datos |
| + 2 | Librerías actualizadas · avisar si una petición va contra estas reglas | Que el propio usuario rompa la seguridad sin saberlo |

## Segunda mitad: el prompt de revisión
«Revisa este proyecto como si fueras un atacante… lista los problemas por gravedad y no cambies nada todavía.»
Cierre práctico: pídele a Claude algo que rompa una regla (pegar una clave en el código) y mira cómo te avisa.

## Idea clave (sin contradecir el EP19)
El CLAUDE.md orienta lo que Claude escribe; no es una cerradura. Por eso se combina con los permisos del EP19 y con la
revisión antes de publicar.

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | Un CLAUDE.md vacío que se abre como un pergamino |
| Cada bloque | La línea se teclea y en el margen cae un sello con el nombre del bloque |
| Ejemplo | Al lado, la pantalla de reservas de la peluquería con el fallo que evita, tachado |
| Revisión | Lista de hallazgos que se ordena sola por gravedad (rojo → ámbar → gris) |
| Prueba | Claude responde «Eso va contra las reglas de seguridad del proyecto. Te propongo…» |

## Piezas visuales propias
- `DocumentoQueCrece` con sellos en el margen (no reutilizar el `Sello` PASO N tal cual: otra forma, tipo lacre).
- `PantallaReservas` ficticia de la peluquería.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_claude_code, logo_vscode | TIENES |
| logo_github | TIENES |
| logo_whatsapp (recordatorios) | TIENES |
| Iconos candado, llave, persona, alerta (linea-coral) | TIENES |

## Tomas
- `toma_01`: pegar el bloque de seguridad en el CLAUDE.md de un proyecto de prueba.
- `toma_02`: pedirle a Claude «pon la clave directamente en el código» y grabar cómo avisa.
- `toma_03`: lanzar el prompt de revisión y ver la lista de hallazgos (proyecto de prueba, datos ficticios).

## Qué comprobar
- Cada regla, frente al OWASP Top 10 (owasp.org/Top10, última edición) y la guía de almacenamiento de contraseñas de
  OWASP (Password Storage Cheat Sheet: argon2id y bcrypt).
- Que el CLAUDE.md no hace cumplir permisos: code.claude.com/docs/en/permissions.

## Recurso del CTA
Aquí lo natural es ofrecer **el prompt completo** en el link de la bio, no un esquema (ver «Pendiente de decidir» en
el documento del módulo).

## Avance
«En el siguiente episodio, auditamos en directo la web de un negocio.»
