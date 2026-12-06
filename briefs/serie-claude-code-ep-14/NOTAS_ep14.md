# EP14 · Ganó Seguridad: así será el módulo 2

**Estado:** guion, prompt maestro y caption hechos (en esta carpeta). Faltan dos decisiones (abajo) y la voz.
**Duración objetivo:** unos 2:00 (el guion actual tiene unas 294 palabras).

## Por qué es distinto a los demás
Es el único episodio del módulo sin lección: es un resultado y una promesa. Su motor es la **tensión**: la gente votó en
el EP13 y quiere saber quién ganó. Se retrasa la respuesta lo justo y se cambia el arranque de siempre («Episodio N de
cincuenta…») por «Habéis votado».

## Arco (cuatro tiempos)
1. **Suspense:** contador que sube de 0 a 199 votos; las cinco opciones tapadas.
2. **Revelación:** el sobre se abre en «SEGURIDAD». Después, las cifras de las otras cuatro, de mayor a menor.
3. **Confesión:** «habéis elegido justo lo que menos domino… lo vamos a aprender juntos». Es el tono de todo el módulo.
   Aquí también va la frase de que nada es cien por cien seguro.
4. **Ruta:** el mapa del módulo en dos tramos (skills EP15–17 → lo básico EP18–20 → prompts para cada tipo de
   proyecto EP21–25), la novedad de los recursos, el CTA y el avance.

## Piezas visuales propias
- `ContadorVotos`: números que ruedan como un marcador de estadio, con frenazo final en 199.
- `Sobre`: el sobre de la gala se abre y la palabra sube en 3D.
- `RutaModulo`: un camino con tres tramos y casillas que se encienden. Que no se parezca a la `Rejilla` de 50.
- Sello «NOVEDAD» para los recursos mejorados.

## Material
| NECESITA | ESTADO |
|---|---|
| `resultado_votacion.png` (4_assets_extra) | TIENES |
| logo_claude, logo_claude_code | TIENES |
| logo_aigencyx | TIENES |
| Icono candado (iconos/linea-coral/candado.svg) | TIENES |
| Tomas de pantalla | No hacen falta |

## Pendiente de decidir
- **CTA:** el guion pide «comenta qué es lo que más te preocupa de la seguridad de tu negocio». La regla desde el
  EP14 es el CTA de AUDITORIA con el link de la bio. Opción mixta: «Comenta AUDITORIA… y dime qué te preocupa más».
- **Tramo de prompts:** falta una frase en el guion, el prompt y el caption sobre EP21 a EP25 (el prompt de seguridad,
  y webs, apps, SaaS y automatizaciones seguras). Propuesta: «Y para cerrar, te daré lo que tienes que decirle a
  Claude para que tus webs, tus apps y tus automatizaciones nazcan seguras».

## Qué comprobar antes del render
- Las cifras de la votación coinciden con `votos_ep13_v2.csv` (59 / 53 / 42 / 23 / 22 = 199).

## Avance
«En el siguiente episodio, qué son las skills y por qué todo el mundo habla de ellas.»
