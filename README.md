Sistema de diseño de **Motivación Gym** y **Motivación Pilates**, versión 2.0.0 (31/12/2026). Colores, letras, logos, componentes, 12 familias de plantillas para redes en las dos marcas y 78 piezas editables de papelería, señalética, campañas y ropa.

**En una línea:** abrí el **Estudio MG** (`estudio-mg.html`), elegí marca y plantilla, cambiá textos y foto, y descargá el PNG a 1080 px.

> **Estado: para aprobación.** Gym (Versión 27´) y la paleta de Pilates («Carbón y arena») están aprobadas. Lo marcado como *propuesto* falta confirmarlo. Qué cambió desde la versión 1: [CHANGELOG.md](CHANGELOG.md).

## Dos marcas, un lugar

| | Motivación Gym | Motivación Pilates |
|---|---|---|
| Lema | Siempre Motivados | Fuerza con atención *(propuesto)* |
| Juntas | «Mismo lugar, dos maneras de moverte» | |
| Voz | Directa y con ritmo | Pausada y atenta |
| Color propio | Grises | Arena, rubor, rosa, cacao |
| Letra | Bebas Neue, Barlow Condensed, Barlow | Cal Sans, Manrope |
| Forma | Riel, corte a 7,5°, rectas | M Cinta, arco, punto sol, píldora |
| Hashtag | #siempremotivados | No lleva |

Comparten el amarillo, el negro, el blanco y el trato de vos. **Nada más se presta.** Si hablan las dos, van en bloques iguales, cada uno con su sistema. No existe un logo «Motivación» solo.

## Qué hay

| Querés | Abrí |
|---|---|
| Hacer una placa para redes | `estudio-mg.html` |
| Ver las reglas con ejemplos | `components/` (cada carpeta tiene su tarjeta `.html` y su guía `.prompt.md`) |
| Papelería, señales, campañas, ropa | `templates/` |
| Logos, letras, íconos, recursos, videos | `assets/` |
| Usar el sistema en una web | `tokens/index.css` y `components/index.css` |
| Las guías de marca completas | `docs/marca/` |

**Nombres.** De mayor a menor: `MG / Plantilla / Horarios / Feed vertical / Amarillo`. Los archivos salen como `MG_Plantilla_Horarios_FeedVertical_Amarillo.png` en Gym y `MP_…` en Pilates.

## Voz

Español rioplatense con voseo. Motivamos desde la invitación, no desde la culpa.

- **Gym:** «Cada día suma», «Tu primer día empieza acá», «Vení a conocernos». Títulos en MAYÚSCULAS, hasta seis palabras.
- **Pilates:** «Tomate tu tiempo», «Un movimiento a la vez», «Te guiamos desde la primera». Títulos en oración.
- **No:** «No hay excusas», «Sin dolor no hay ganancia», «Cuerpo de verano». Nada de castigo, comparaciones de cuerpos ni resultados garantizados. Sin consejos médicos.
- **No se inventan** horarios, precios, nombres, contactos ni testimonios: van entre `[corchetes]`.
- «CrossFit» no se usa hasta que Motivación lo confirme.

## Color

| Compartidos | Solo Gym | Solo Pilates |
|---|---|---|
| `amarillo` #F5C518 | `gris` #34302D | `arena` #E8DAD3 |
| `negro` #1C1917 | `gris-linea` #554F4B *(propuesto)* | `rubor` #D9B3AB |
| `blanco` #F8F5F2 | `gris-texto` #BDB6B0 *(propuesto)* | `rosa` #8C504A |
| | | `cacao` #5C4442 |

Nunca #000000 ni #FFFFFF. Proporciones del conjunto, no de cada pieza: Gym 60 % negro, 25 % amarillo, 10 % blanco, 5 % gris; Pilates 45 % arena y blanco, 25 % negro, 25 % rubor, rosa y cacao, 5 % sol. Combinaciones medidas en la tarjeta *Color*.

## Líneas

Cada pieza usa una línea, y la línea define la marca.

| Gym | Para qué | Pilates | Para qué |
|---|---|---|---|
| Oscuro | Información y comunidad | Arena | Base |
| Amarillo | Campañas y avisos | Blanco cálido | Lectura y educación |
| Oscuro con riel | Educación y carruseles | Rubor | Avisos y propuestas |
| Blanco | Bienvenida y lectura | Cacao | Motivacional |
| | | Carbón | Alternativa oscura |

## Tipografía

Los mismos nombres de estilo (`display-xl`, `bajada`, `dato`, `cuerpo`…) en las dos marcas, cada una con su letra y su escala. **Piso absoluto: 26 px** en piezas de 1080. Si un texto no entra: acortalo, pasalo a la descripción o dividilo en un carrusel. Destacá una o dos palabras por título con *asteriscos*.

## Composición

- Márgenes: 80/80/72/80 en 4:5, 64/72/60/72 en 1:1, 288/80/340/80 en 9:16. Retícula de 6 columnas.
- Alineación a la izquierda. Un título, un acento, un llamado a la acción.
- Las zonas de interfaz de historias no llevan texto.
- Adaptar es **reacomodar**, nunca estirar.

## Recursos

Hasta tres por pieza, contando el logo, y siempre de una sola marca.

- **Gym:** Riel (60/15/25, una vez por pieza), corte de foto a 7,5°, franja, trama sin texto encima, etiqueta inclinada y 18 íconos.
- **Pilates:** punto sol (uno chico o uno grande), arco para la foto, píldora y superficie. Sin íconos de Gym y sin fondo amarillo pleno.

## Fotografía

Fotos **reales y con autorización escrita**. Gym: en el medio del entrenamiento, luz con dirección. Pilates: movimiento de cerca, luz de ventana, aire. Las de `assets/photography/referencia/` son de Unsplash: no muestran a Motivación y no se publican. Toda plantilla con foto tiene su versión sin foto.

## Desarrollo

```
npm install
npm run construir   # rehace el Estudio y pone los logos en el motor
npm run probar      # logos, colores, rutas, y las 12 familias en todas las líneas
```

`_ds_bundle.js` expone `window.MG`: `MG.render('horarios', 'v', { marca: 'pilates' })`. `estudio-mg.html` se genera: se edita `scripts/estudio-base.html`.

Desarrollado por Roma Studio.
