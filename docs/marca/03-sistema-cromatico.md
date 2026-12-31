# 03. Sistema cromático

Código: `tokens/core/colors.css`. Láminas: `preview/paletas/`.

## Fichas

| Color | HEX | RGB | Marca | Función | Va sobre | No usar |
| --- | --- | --- | --- | --- | --- | --- |
| Amarillo Motivación | #F5C518 | 245, 197, 24 | Las dos | Gym: fondo y acción. Pilates: punto y detalle | Negro, gris, cacao | Como texto sobre blanco, arena o rubor |
| Negro Motivación | #1C1917 | 28, 25, 23 | Las dos | Gym: fondo. Pilates: texto y botón | Todos los claros y el amarillo | Sobre cacao o gris |
| Blanco Motivación | #F8F5F2 | 248, 245, 242 | Las dos | Gym: texto. Pilates: tarjeta | Negro, gris, cacao, rosa | Como texto sobre amarillo |
| Gris | #34302D | 52, 48, 45 | Gym | Paneles | Negro | En Pilates |
| Gris línea (propuesto) | #554F4B | 85, 79, 75 | Gym | Divisores | Negro | Como texto |
| Gris texto (propuesto) | #BDB6B0 | 189, 182, 176 | Gym | Texto secundario | Negro y gris | Sobre blanco |
| Arena | #E8DAD3 | 232, 218, 211 | Pilates | Fondo principal | Texto negro o rosa | En Gym |
| Rubor | #D9B3AB | 217, 179, 171 | Pilates | Superficie suave | Texto negro | Con texto rosa |
| Rosa | #8C504A | 140, 80, 74 | Pilates | Detalle | Blanco y arena | Sobre rubor |
| Cacao | #5C4442 | 92, 68, 66 | Pilates | Bloque profundo | Texto blanco | Con texto negro |

## Grupos

- **A. Compartidos y D. neutros:** amarillo, negro, blanco.
- **B. Exclusivos de Gym:** tres grises.
- **C. Exclusivos de Pilates:** arena, rubor, rosa, cacao.
- **E. Acentos:** amarillo en las dos; en Pilates, además, rosa.
- **F. Funcionales:** no existen colores oficiales de error, éxito o alerta, y no se agregaron. Los estados se comunican con ícono, texto y borde. Si un formulario futuro necesita rojo o verde, es una decisión para aprobar.

## Proporciones

Confirmadas contra los originales. Orientan el conjunto, no cada pieza.

- **Gym:** 60 % negro, 25 % amarillo, 10 % blanco, 5 % gris.
- **Pilates:** 45 % arena y blanco, 25 % negro, 25 % rubor, rosa y cacao, 5 % sol.
- **Piezas conjuntas:** cada mitad respeta la suya. No hay una tercera proporción.

## Contraste medido

| Combinación | Relación | Texto normal (4,5) | Texto grande e íconos (3) |
| --- | --- | --- | --- |
| Blanco sobre negro | 16,10 | Sí | Sí |
| Negro sobre arena | 12,83 | Sí | Sí |
| Blanco sobre gris | 12,03 | Sí | Sí |
| Negro sobre amarillo | 10,73 | Sí | Sí |
| Negro sobre rubor | 9,15 | Sí | Sí |
| Gris texto sobre negro | 8,73 | Sí | Sí |
| Blanco sobre cacao | 8,19 | Sí | Sí |
| Rosa sobre blanco | 5,75 | Sí | Sí |
| Amarillo sobre cacao | 5,46 | Sí | Sí |
| Rosa sobre arena | 4,58 | Sí, justo | Sí |
| Rosa sobre rubor | 3,27 | **No** | Sí |
| Amarillo sobre blanco | 1,50 | **No** | **No** |
| Amarillo sobre arena | 1,20 | **No** | **No** |

## Impresión

- **HEX y RGB** describen luz en pantalla (sRGB). **CMYK** describe tinta sobre un papel concreto: el mismo HEX da valores distintos según papel, máquina y perfil.
- **No hay valores CMYK, Pantone, hilo ni vinilo oficiales.** No los pongas en un archivo como si lo fueran.
- Los PDF de `exports/pdf/` están en RGB, a tamaño, con 3 mm de sangrado cuando corresponde.

| Paso | Qué se pide | Quién aprueba |
| --- | --- | --- |
| 1 | Material exacto y perfil ICC del proveedor (por ejemplo, el de papel estucado o sin estucar que use) | Roma Studio |
| 2 | Conversión y prueba en pantalla | Roma Studio |
| 3 | Prueba física con amarillo, negro, arena, rubor y cacao | Roma Studio y Motivación |
| 4 | Muestra firmada y guardada por duplicado | Motivación |
| 5 | Registro de los valores en este documento, con fecha y material | Roma Studio |

Cuidados: el amarillo pleno puede virar a verdoso o naranja; el negro #1C1917 es cálido y no se reemplaza por negro 100 K en fondos grandes sin comparar; arena y rubor se pierden en papeles absorbentes. Requieren muestra aprobada del proveedor: fachada, vinilos, ropa, bordado y pintura.
