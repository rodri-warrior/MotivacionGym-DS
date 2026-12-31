# MG / Fundamentos / Movimiento

| | Gym | Pilates |
|---|---|---|
| Idea | Directo y con freno | Continuo y sin rebote |
| Tiempos | 260 ms por tramo, 420 ms por elemento | 800 ms por elemento, 1500 ms la cinta |
| Curva | `cubic-bezier(.16,.84,.24,1)` | `cubic-bezier(.45,.05,.25,1)` |
| Encadenado | 70 a 130 ms | 180 a 350 ms |

Siete piezas por marca en `assets/motion/` (isotipo, apertura, cierre, portada de Reel, títulos, horarios, podcast). Clases `mv-*` en `components/motion.css`. Con movimiento reducido se ve el estado final.

**Nunca:** rebotes, giros, brillos, estirar logos o usar el gesto de una marca en la otra. Detalle: `docs/marca/07-motion-branding.md`.
