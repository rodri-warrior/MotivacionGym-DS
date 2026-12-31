/** Une las fuentes del sistema en los archivos que se usan sueltos.
 *  1. Copia los logos oficiales (assets/logos) y la trama dentro del motor.
 *  2. Rehace estudio-mg.html con el motor, los estilos y las letras adentro.
 *  Uso: node scripts/construir.mjs */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
process.chdir(join(dirname(fileURLToPath(import.meta.url)), '..'));
const leer = (f) => readFileSync(f, 'utf8');
const limpio = (f) => leer(f).replace(/<metadata>[\s\S]*?<\/metadata>/g, '').replace(/\s*\n\s*/g, '').trim();

// 1. Motor
const usa = {
  gym: { versiones: ['isotipo', 'horizontal', 'frente'], tonos: ['color', 'negativo', 'sobre-amarillo'], ruta: (v, t) => `assets/logos/gym/motivacion-gym-${v}-${t}.svg` },
  pilates: { versiones: ['principal-punto-sol', 'isotipo', 'linea'], tonos: ['color', 'negativo', 'negro', 'blanco'], ruta: (v, t) => `assets/logos/pilates/${v}-${t}.svg` },
};
const logos = {};
for (const [m, u] of Object.entries(usa)) for (const v of u.versiones) for (const t of u.tonos) logos[`${m}/${v}/${t}`] = limpio(u.ruta(v, t));
const js = leer('_ds_bundle.js').replace(/\/\*LOGOS\*\/[\s\S]*?\/\*FIN\*\//, () => `/*LOGOS*/${JSON.stringify(logos)}/*FIN*/`);
writeFileSync('_ds_bundle.js', js);
const trama = 'data:image/svg+xml;base64,' + Buffer.from(limpio('assets/graphic-elements/gym/trama-riel-gris.svg')).toString('base64');
const css = leer('_ds_bundle.css').replace(/url\("(?:\/\*TRAMA\*\/|data:image\/svg\+xml;base64,[^"]*)"\)/, () => `url("${trama}")`);
writeFileSync('_ds_bundle.css', css);

// 2. Estudio
const base = leer('scripts/estudio-base.html');
const fuentes = leer('colors_and_type.css').match(/@font-face\{[^}]*\}/g).join('\n')
  .replace(/url\('([^']+)'\)/g, (_, r) => `url(data:font/woff2;base64,${readFileSync(r).toString('base64')})`);
const poner = { '/*@FUENTES*/': fuentes, '/*@ESTILOS*/': css, '/*@MOTOR*/': js.replace(/<\/script/g, '<\\/script') };
writeFileSync('estudio-mg.html', Object.entries(poner).reduce((h, [k, v]) => h.replace(k, () => v), base));
console.log(Object.keys(logos).length, 'logos en el motor · estudio-mg.html listo');
