# MG / Web / Componentes

Botón, etiqueta, tarjeta, horario, foto, panel de marca, títulos y separador para web y pantallas, en los dos temas.

```html
<link rel="stylesheet" href="tokens/index.css">
<link rel="stylesheet" href="components/index.css">
<section data-theme="gym" data-tone="accent">…</section>
<section data-theme="pilates" data-tone="soft">…</section>
```

| Tema | Tonos |
|---|---|
| `gym` | base (negro), `accent` (amarillo), `light` (blanco) |
| `pilates` | base (arena), `light` (blanco), `soft` (rubor), `deep` (cacao), `dark` (negro) |

Usar roles (`--color-bg`, `--font-display`), nunca HEX. Un rol nuevo se agrega en los dos temas. `components/motion.css` está propuesto.
