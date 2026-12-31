# 02. Identidad visual

Todos los archivos son copias exactas de los oficiales vigentes. `tests/probar.mjs` compara su huella con la de los originales.

## Gym, Versión 27´

| Versión | Uso | Archivo (`assets/logos/gym/motivacion-gym-…`) |
| --- | --- | --- |
| Horizontal | Por defecto: papelería, web, firmas | `horizontal-*` |
| Frente | Fachada, ropa, piezas grandes | `frente-*` |
| Nombre | Franjas largas y bajas | `nombre-*` |
| Vertical | Espacios altos | `vertical-*` |
| Compacta | Cuadrados con nombre | `compacta-*` |
| Isotipo | Cuando el nombre ya está cerca | `isotipo-*` |
| Mínimo | Debajo de 24 px u 8 mm | `minimo-*` |

Terminaciones: `color` para fondo claro (positiva), `negativo` para fondo oscuro, `sobre-amarillo`, `mono-negro` y `mono-blanco`.

## Pilates

| Versión | Uso | Archivo (`assets/logos/pilates/…`) | Mínimo |
| --- | --- | --- | --- |
| Punto sol | Principal, propuesto | `principal-punto-sol-*` | 120 px o 30 mm |
| Apilado | Donde el punto molesta por técnica | `apilado-*` | 120 px o 30 mm |
| En línea | Franjas y pies | `linea-*` | 200 px o 50 mm |
| M como inicial | Piezas de presentación | `inicial-*` | 160 px o 40 mm |
| Con la M Cinta | Primer contacto con la marca | `con-simbolo-*` | 160 px o 40 mm |
| Isotipo, M Cinta | Avatar, ropa, sello | `isotipo-*` | 24 px u 8 mm |

Terminaciones: `color` para arena y blanco, `negativo` para negro, `negro` y `blanco` para una tinta. Las `rosa` siguen propuestas.

## Reglas

- **Protección.** Gym: según los planos oficiales de `assets/graphic-elements/gym/construccion/`. Pilates: la zona viene dentro del SVG.
- **Alineación.** Alinear por la tinta. En Gym, el borde inclinado de la M se compensa a ojo hacia la izquierda.
- **Sobre foto.** Solo en una zona calma. Si no la hay, placa de color.
- **Fondos claros y oscuros.** Ver `preview/identidad-visual/fondos.jpg`.
- **Incorrecto.** Estirar, girar, espejar, sombrear, cambiar color, recortar la Cinta, sumar el Riel a Pilates. Ver las láminas de usos incorrectos.

## Prueba de reducción

Hecha en pantalla, a 100 %, en `preview/identidad-visual/reduccion.jpg`.

| Uso | Tamaño probado | Versión | Resultado |
| --- | --- | --- | --- |
| Avatar | 110 px dentro del círculo | Isotipo | Se lee en los dos casos |
| Favicon | 32 y 24 px | Isotipo | Se lee. A 24 px el tramo amarillo del Riel queda muy fino |
| Favicon 16 px | 16 px | Mínimo de Gym | Se lee. **Pilates no tiene versión para 16 px** |
| Tarjeta y etiqueta | 200 a 100 px de ancho | Horizontal, Punto sol | Se leen |
| Pantalla de sala | Pieza de 1920 px | Isotipo | Se lee |
| Bordado, cartelería, sello | Pendiente | | Requiere muestra física |

**Variante que falta.** Un favicon de Pilates para menos de 24 px. Ya se descartó una versión de trazo redondeado (24/12), así que no se propone otra: por debajo de 24 px se usa el nombre en texto o el círculo del avatar a 32 px.
