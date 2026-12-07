# Owners (MCKL) · versión TRIAL

Familia completa que pasó el usuario (`Owners-Font-Family.zip`, 98 archivos .otf): anchos XXNarrow, XNarrow, Narrow,
normal, Wide y XWide, del XLight al XBlack, con cursivas. Copyright 2021 MCKL Inc. (mckltype.com).

**Es la versión de prueba y está recortada:** cada archivo trae solo 72 caracteres (A–Z, a–z, 0–9 y algunos signos).
**No tiene** tildes (Á É Í Ó Ú), Ñ, Ü, ¿, ¡, %, «:», «·», «…», «-» ni «€».

**Decisión del usuario (7 dic 2026): se usa esta versión en los reels.** Las tildes y la eñe se añaden en la edición:
`tildes()` (y `E` / `Titular`, que la usan) de `src/master/componentes/Mov.tsx` las dibujan encima de la letra. Los
signos que tampoco trae (¿ ¡ % : · … - €) se ponen en otra letra o se evitan en los titulares. Revisa en un fotograma
cada titular con tilde o eñe.

Uso en Remotion: `src/tema.ts` carga la familia **«Owners Wide»** (Bold 700, Black 800, XBlack 900) desde aquí.
Los nombres de archivo son los originales sin el sufijo de descarga (`-BF64361…`).
