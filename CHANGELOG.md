# Cambios

## 2.0.0 · 31/12/2026 · para aprobación

Fuente: paquete MOTIVACION-BRANDING-2027 (versión 1.0, 27/12/2026).

**Nuevo**
- **Motivación Pilates**, con su logo, paleta «Carbón y arena», Cal Sans y Manrope, cinco líneas y textos propios en las 12 familias.
- Estudio MG con selector de marca. Guarda por separado los textos y datos de cada una.
- Línea «Blanco» en Gym. Tarjetas *Convivencia*, *Movimiento*, *Aplicaciones* y *Componentes web*.
- `tokens/` y `components/*.css` para web, 78 piezas en `templates/`, 14 videos en `assets/motion/`, guías en `docs/marca/`.
- Pruebas automáticas (`npm run probar`).

**Cambia en Gym**

| | Versión 1 | Versión 2 |
|---|---|---|
| Logo | PNG vectorizado | Versión 27´: siete versiones; isotipo en redes |
| Negro | #0D0D0D | #1C1917 |
| Blanco | #FFFFFF | #F8F5F2 |
| Gris, línea, texto | #2A2A2A, #4A4A4A, #B8B8B8 | #34302D, #554F4B, #BDB6B0 |
| Separador | Barra de dos tramos y dos bloques | Riel 60/15/25 |
| Ángulo | 14° | 7,5°, único |
| Franja lateral | Amarilla con hashtag | Riel vertical oficial |
| Etiqueta y CTA | Rectos, 4 px de radio | Fondo a 7,5°, texto derecho |
| Foto | Borde recto | Un borde cortado a 7,5° |

**Se retira**
- `mg-logo-*`, la carpeta `fonts/` (ahora `assets/fonts/`) y `assets/iconos/` (ahora `assets/graphic-elements/gym/iconos/`).
- «CrossFit», hasta que Motivación lo confirme.
- La cita inventada de la plantilla de testimonio.

**Si usabas la versión 1 en código**
- `MG.logo({ color })` pasa a `MG.logo({ linea, version })`: no se recolorea.
- La etiqueta `inclinada` sigue funcionando y equivale a `solida`.
- Los nombres de color no cambian, sí sus valores. `radio-s` y `trazo-barra` ya no existen.
- El Estudio abre proyectos `.json` viejos como piezas de Gym.

## 1.0.0 · 30/09/2026

Primera versión, solo Motivación Gym.
