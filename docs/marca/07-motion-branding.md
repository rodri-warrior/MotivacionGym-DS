# 07. Motion branding

Demos: `preview/motion/*.html`, se abren en el navegador y tienen botón para repetir. Videos: `assets/motion/*.mp4`, 30 cuadros por segundo, sin sonido. Código: `components/motion.css` y `scripts/motion.mjs`.

| | Gym | Pilates |
| --- | --- | --- |
| Idea | Directo y con freno | Continuo y sin rebote |
| Tiempos | 260 ms por tramo, 420 ms por elemento | 800 ms por elemento, 1500 ms la cinta |
| Curva | `cubic-bezier(.16,.84,.24,1)` | `cubic-bezier(.45,.05,.25,1)` |
| Gestos | Sube desde una línea, corre, corta a 7,5° | Aparece, crece desde el punto, se descubre |
| Encadenado | 70 a 130 ms entre elementos | 180 a 350 ms |

## Piezas

| Letra | Pieza | Gym | Pilates | Duración |
| --- | --- | --- | --- | --- |
| A | Isotipo | `isotipo-gym` | | 1,05 s |
| B | M Cinta | | `isotipo-pilates` | 1,95 s |
| C | Apertura de YouTube | `apertura-gym` | `apertura-pilates` | 2,1 y 3,1 s |
| D | Cierre | `cierre-gym` | `cierre-pilates` | 1,2 y 2,6 s |
| E | Portada animada de Reel | `portada-reel-gym` | `portada-reel-pilates` | 1,3 y 3,2 s |
| F y G | Subtítulos e identificación de profesores | `titulos-gym` | `titulos-pilates` | 1,3 y 1,9 s |
| H | Placa de horarios | `horarios-gym` | `horarios-pilates` | 1,5 y 2,1 s |
| I | Podcast | `podcast-gym` | `podcast-pilates` | 1,1 y 3 s |
| J | Precarga web | `WEB/5-precarga-gym/` | No lleva | 1,08 s |

La duración es la de la animación; los videos sostienen el final 1,2 s más.

## Los logos no se deforman

El isotipo de Gym usa sus cuatro formas oficiales: la M sube recortada y cada tramo se descubre. La M Cinta es la forma oficial detrás de una máscara que sigue su recorrido; al terminar, la máscara se abre por completo. La imagen final coincide con el archivo oficial, salvo diferencias de suavizado en el borde que no se ven (menos del 4 % por píxel).

## J. Precarga web

Hecha y documentada en `WEB/3-sitio/docs/rediseno-premium.md`. Fondo negro, Riel, acento, isotipo y paso a la web en 1,08 s. Solo la primera visita de la sesión, nunca en Pilates, sin retrasar la carga ni bloquear clics, y ausente si la persona pidió menos movimiento. No faltan vectores.

## Movimiento reducido

Con `prefers-reduced-motion: reduce` las animaciones no corren y se ve el estado final. Lo comprueba `tests/probar.mjs`.

## Nunca

Rebotes, giros, brillos, partículas, estirar logos, dibujar la Cinta con otra línea, usar el gesto de una marca en la otra o repetir en bucle un logo.
