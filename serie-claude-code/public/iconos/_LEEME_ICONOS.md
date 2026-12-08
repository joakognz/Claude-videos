# Iconos de la serie (no son logos)

**Desde el EP.14 estos son los iconos de la serie.** Los dibujé con personalidad: estilo pegatina (trazo de tinta
grueso, colores planos crema y coral, sombra dura) y, cuando tiene sentido, con cara y ojos que parpadean y miran.
Sustituyen a los iconos planos de antes, que el usuario no quería: están retirados en `_antiguos/` (solo para volver a
renderizar episodios viejos). **No son marcas:** los logos solo salen de `public/logos/`.

Se ven todos en `_muestrario.png`.

## En Remotion (animados)
Componentes en `src/master/componentes/Iconos.tsx`. Todos reciben `s` (tamaño en px) y, si se mueven, `t` (segundos)
y parámetros de 0 a 1:
- Seguridad: `Escudo` (cara sonrisa / o / recta), `Candado` (`cierra`), `Llave` (con cara), `ArchivoEnv` (`candado`),
  `FichaCliente` (`candado`), `NubeCopia` (`gira`), `Interruptores` (`estados`, `etiquetas`), `Bicho`, `Aviso`.
- Proyectos: `Web`, `Movil`, `Programa`, `Engranajes` (giran), `Fachada` (tienda con nombre y toldo), `Mensaje`
  (mensaje que se escribe, con el logo que le pases).
- Recursos y carpetas: `Carpeta` (`abre`, `etiqueta`), `Recurso` (esquema / texto / visual / practica / paso), `DocSkill` (SKILL.md),
  `Lapiz`, `Charla`, `Enlace`.
- Reacciones y efectos: `Pegatina` (check / cruz), `Sorpresa` (`abre`), `Bolita`, `Chispa`, `Corona`, `Varita`,
  `Medidor` (`aguja`), `Precio`, `SobreGala` (`abre`), `Dedo`, `Bloque`.
- Cocina (EP.15): `Cocinero` (gorro, `children` en el delantal, `lee`), `Lomo` (recetario en la balda, `luz`),
  `Recetario` (`abre`, `receta`, `lineas`), `Cajon` (`abre`), `Gafas` (de seguridad, con ojos), `Chorizo`, `Plato`,
  `PaseVip`, `Portatil` (`children` en la pantalla) y `Comanda` (se teclea con `n`).
- Piezas para dibujar más: `Ojos` (parpadean y miran), `Boca`, `parpadeo` y los colores `INK`, `CREMA`, `CORAL`,
  `CORAL2`, `ROJO`, `VERDE`.

Su texto va en Owners Wide con tildes compuestas (`tildes()` de `src/master/componentes/Mov.tsx`, donde también está
el lenguaje de movimiento de la serie: `E`, `Titular`, `Trazo`, `Flash` y las curvas `IO`, `OUT`, `IN` y `BACK`).

## En PNG (para esquemas, portadas, historias…)
`public/iconos/<nombre>.png`, con fondo transparente: archivo-env, aviso, bicho, bolita, candado, candado-abierto,
carpeta, carpeta-abierta, charla, check, chispa, corona, cruz, dedo, engranajes, enlace, escudo, escudo-susto,
esquema, ficha-cliente, guia-texto, guia-visual, interruptores, lapiz, llave, medidor, movil, nube-copia, paso-a-paso,
practica, precio,
programa, skill, sobre, sorpresa, tienda, varita y web. Del EP.15: cocinero, lomo, recetario, recetario-abierto,
cajon, gafas, chorizo, plato, pase-vip, portatil y comanda. Del EP.16: reloj (despertador que suena), post-it,
presupuesto (se construye por bloques, importes «— €»), cena (se congela), casco (de obra, con linterna), nube y tijeras. Del EP.17 y EP.18: casa-rural (con humo en la chimenea), lupa (con
ojo que mira), felpudo (se levanta y enseña lo que hay debajo), caja-fuerte (la del .env, se abre) y barrera (baja y
frena lo que no debe pasar).

Para añadir uno: dibújalo en `Iconos.tsx`, añádelo a la lista `ICONOS` de `src/master/IconoSuelto.tsx` y ejecuta
`node scripts/iconos_png.mjs <nombre>` (rehace también el muestrario).

## Del usuario
`usuario/`: iconos dibujados que aportó el usuario (cronómetro, mano, marcador, matraz y tecla Esc), normales y en
versión `_pegatina` para fondo oscuro. Siguen disponibles.
