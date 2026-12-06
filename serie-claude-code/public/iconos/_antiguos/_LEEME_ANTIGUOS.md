# Iconos ANTIGUOS (retirados desde el EP.14)

No se usan en episodios nuevos: los sustituyen los de `public/iconos/` (ver `../_LEEME_ICONOS.md`). Se guardan solo
para que los episodios anteriores (EP.8, EP.12) se puedan volver a renderizar igual.

Iconos planos propios de la serie, que se pueden usar en cualquier episodio. **No son marcas:** los logos solo salen de
`public/logos/`. Se ven todos en `_muestrario.png` (o abriendo `_muestrario.html`).

- `_antiguos/linea/`: iconos de trazo blanco, 24x24 escalables (conexion, cuenta, lupa, repite, ramas, atasca, reintentar,
  enlace, alerta, check, cruz, candado, llave, tarjeta, datafono, turnos, servidor, reloj-arena, carpeta,
  llave-inglesa, tecla, tienda, cartel, comentario, enviar, persona).
- `_antiguos/linea-coral/`: los mismos en el acento #D97757.
- `_antiguos/dibujos/`: ilustraciones planas con relleno (candado, llave, tarjeta, datafono, maquina-turnos, ticket, servidor,
  reloj-arena, carpeta, llave-inglesa, tecla-esc, persona, cartel, aviso-error, insignia-check, insignia-cruz).


En Remotion: `<Img src={staticFile("iconos/_antiguos/linea-coral/lupa.svg")} style={{ width: 80 }} />`.

**Versiones animadas** (para mover piezas con la voz): `src/master/componentes/ep08/Dibujos.tsx` (cerradura con la
llave que no gira, datáfono que deniega, máquina de turnos, servidor con aforo y chispas, reloj de arena que gira, cola de
personas, tecla Esc que se hunde, aviso de error con dígitos que ruedan) y `Cartel.tsx` (el cartel colgante que cae, se
balancea y gira para cambiar de cara).

Para añadir un icono: escribe su entrada en `scripts/iconos.py` (en `LINEA` o en `DIBUJOS`) y ejecuta
`python scripts/iconos.py`. Después, captura el muestrario de nuevo.
