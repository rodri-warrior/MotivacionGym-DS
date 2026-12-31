# MG / Fundamentos / Logo

| Marca | Versión | Cuándo | Mínimo |
|---|---|---|---|
| Gym | `horizontal` | Por defecto: papelería, web, firmas | |
| Gym | `frente`, `vertical`, `nombre`, `compacta` | Fachada y ropa, espacios altos, franjas, cuadrados | |
| Gym | `isotipo` | Redes, cuando el nombre ya está cerca | 24 px |
| Gym | `minimo` | Debajo de 24 px u 8 mm | |
| Pilates | `principal-punto-sol` (propuesto como principal) | Por defecto | 120 px |
| Pilates | `linea` | Franjas y pies | 200 px |
| Pilates | `apilado`, `inicial`, `con-simbolo` | Una tinta, presentación, primer contacto | 120 / 160 / 160 px |
| Pilates | `isotipo` (M Cinta, siempre completa) | Avatar, ropa, sello | 24 px |

- **Terminación según el fondo.** Gym: `negativo` sobre negro, `sobre-amarillo`, `color` sobre blanco. Pilates: `color` sobre arena y blanco, `negro` sobre rubor, `blanco` sobre cacao, `negativo` sobre negro.
- **Protección.** Gym: planos en `assets/graphic-elements/gym/construccion/`. Pilates: la zona viene dentro del SVG; se alinea por la tinta.
- **Sobre foto:** solo en zona calma; si no, en placa de color.
- Nunca estirar, girar, espejar, recolorear, sombrear ni recortar. No crear un logo «Motivación» solo.

**En código:** `MG.logo({ linea, version, ancho, placa })` elige la terminación oficial de esa línea.
