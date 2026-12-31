# MG / Fundamentos / Recursos gráficos

**Gym (oficiales de la Versión 27´)**
- **Riel:** tres tramos 60 / 15 / 25, separación 0,8 del alto, extremos a 7,5°. Debajo del título o al pie, uno por pieza. Nunca como viñeta ni repetido.
- **Corte a 7,5°:** único ángulo. Un borde por foto o bloque.
- **Franja amarilla** (`mg-barra-mov`), **trama** (solo fondos sin texto) y **etiqueta** (fondo inclinado, texto derecho).
- **Riel vertical:** la línea «Oscuro con riel». Cuenta como el riel de la pieza.

**Pilates (arco, píldora y superficie: propuestos)**
- **Punto sol:** círculo amarillo, uno chico o uno grande detrás de la foto. Aparte, puede marcar los renglones de una lista.
- **Arco:** marco de foto, radio = mitad del ancho. **Píldora:** acciones y nombres. **Superficie:** una idea, nunca una dentro de otra.
- **M Cinta:** es logo, no recurso. No se corta, no se repite, no va de fondo.

SVG en `assets/graphic-elements/`. **En código:** `MG.separador()`, `MG.sol(d)`, `MG.foto({ corte: 'abajo'|'izquierda'|'derecha' })`, `MG.foto({ arco: true })`.
