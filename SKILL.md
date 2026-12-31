---
name: motivacion-design-system
description: Sistema visual de Motivación Gym y Motivación Pilates (Junín, Mendoza). Usalo para diseñar piezas de redes, papelería, señalética, campañas, ropa o web de cualquiera de las dos marcas.
---
Leé primero `README.md`. Después, decidí **quién firma**: Gym, Pilates o las dos en bloques iguales (`components/Convivencia/Convivencia.prompt.md`).

- **Redes:** `2-plantillas.md` elige la familia. El motor `_ds_bundle.js` expone `window.MG`: `MG.render(id, 'v'|'s'|'h', { marca: 'gym'|'pilates', linea, datos })`. Piezas a 1080 px de ancho.
- **Colores y letras:** `colors_and_type.css` y `tokens.json`. Web y papelería: `tokens/index.css` con `data-theme` y `data-tone`.
- **Logos:** `assets/logos/`. Siempre el archivo oficial, con la terminación de su fondo. Nunca redibujar, recolorear, girar ni estirar.
- **Componentes:** `components/<Nombre>/<Nombre>.html` con su guía `.prompt.md`.
- **Papelería, señales, campañas, ropa:** partí de `templates/`.

No negociable:
- Riel, corte a 7,5° e íconos, solo en Gym. M Cinta, arco y punto sol, solo en Pilates.
- Pilates nunca sobre amarillo pleno. No existe un logo «Motivación» solo.
- Nunca #000000 ni #FFFFFF. «CrossFit» no se usa hasta que se confirme.
- Voseo rioplatense, sin culpa ni promesas de resultados.
- No inventar horarios, precios, nombres, contactos ni testimonios: `[corchetes]`.
- Las fotos de `assets/photography/referencia/` son de Unsplash: no se publican.
