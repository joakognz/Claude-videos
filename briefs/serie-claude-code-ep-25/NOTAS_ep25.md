# EP25 · Automatizaciones seguras + cierre del módulo

**Estado:** por hacer · necesita tomas. **Duración objetivo:** unos 2:50 (es el cierre: si no cabe, 2 partes).
**Formato:** «sigue el dato». Un pedido viaja como un tren por un plano de metro; en cada parada hay un control de
seguridad. El último tramo es el cierre del módulo y el anuncio del siguiente.

## Gancho
«Una clienta compra una taza. Sus datos van a pasar por cinco sitios en diez segundos. Vamos a seguirlos.»

## Negocio de ejemplo: tienda online de cerámica (ficticia: «Barro y Fuego»)
Pedido en la web → automatización en n8n → se apunta en Google Sheets → correo de confirmación por Gmail → aviso por
WhatsApp al taller.

## Las paradas (cada una con su control)
| Parada | Riesgo | Control |
|---|---|---|
| 1 · La puerta (webhook) | Cualquiera que conozca la dirección puede mandar pedidos falsos | Autenticación del webhook (cabecera o clave) |
| 2 · El motor (n8n o Make) | Claves pegadas dentro de los nodos | Credenciales guardadas en su gestor, nunca en el texto del nodo |
| 3 · La hoja (Google Sheets) | La hoja compartida «con cualquiera que tenga el enlace» | Compartida solo con las cuentas que la necesitan |
| 4 · El correo (Gmail) | Mandar más datos de los necesarios o al destinatario equivocado | Solo lo imprescindible y destinatario comprobado |
| 5 · El aviso (WhatsApp) | El teléfono y la dirección de la clienta en un grupo | Al taller solo le llega el número de pedido y el producto |
| Fin de línea · Registros | Las ejecuciones guardan copias de cada pedido para siempre | Borrar el historial de ejecuciones cada cierto tiempo |

## Prompt del episodio
Bloque del EP21 + reglas de automatizaciones: «Antes de montar el flujo, dibújame por dónde pasa cada dato; protege
la entrada; usa el gestor de credenciales; manda a cada paso solo los campos que necesita; dime qué queda guardado y
cuánto tiempo».

## Cierre del módulo (unos 35 s)
- Las doce paradas del módulo en un plano de metro más grande: cada episodio es una estación que se enciende.
- La frase de siempre del módulo: «no existe lo cien por cien seguro, pero ahora se lo pones mucho más difícil».
- Anuncio del siguiente módulo (pendiente de decidir: Apps o nueva votación).

## Escenas clave
| Momento | Qué se ve |
|---|---|
| Gancho | La taza se compra y se convierte en un vagón con una etiqueta de datos |
| Paradas | El tren frena en cada estación; la estación tiene un torno que se abre o se cierra |
| Parada 5 | La etiqueta se recorta: solo pasa «Pedido 214 · taza azul» |
| Cierre | El plano del módulo con 12 estaciones y la línea que se completa hasta el EP25 |

## Piezas visuales propias
- `PlanoMetro` con estaciones y torno. Nada del `EditorFlujo` del EP13: aquí no se ven nodos.
- `EtiquetaDatos` que se recorta en cada parada.

## Logos e imágenes
| NECESITA | ESTADO |
|---|---|
| logo_n8n, logo_make | TIENES |
| logo_google_sheets, logo_gmail, logo_whatsapp, logo_drive | TIENES |
| logo_airtable (alternativa a Sheets, si se nombra) | TIENES |
| logo_claude_code, logo_aigencyx | TIENES |
| Foto o ilustración de una taza de cerámica | FALTA · opcional; también se puede dibujar |
| Iconos conexion, llave, candado, enviar (linea-coral) | TIENES |

## Tomas (n8n de prueba y datos ficticios)
- `toma_01`: en n8n, crear una credencial de Gmail en el gestor de credenciales (no en el nodo).
- `toma_02`: activar la autenticación del nodo Webhook.
- `toma_03`: en el nodo de WhatsApp o Gmail, dejar solo los campos necesarios.
- `toma_04` (opcional): ajustes del historial de ejecuciones.

## Qué comprobar
- Las opciones de autenticación del nodo Webhook de n8n y cómo guarda las credenciales: docs.n8n.io.
- El equivalente en Make, si se nombra: make.com/en/help.
- Las opciones para compartir en Google Sheets: support.google.com.
- La retención del historial de ejecuciones en n8n (variables de borrado automático): docs.n8n.io.

## Avance / CTA
El avance anuncia el módulo 3. Lo decide el usuario antes de escribir el guion.
