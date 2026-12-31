/** Pruebas del sistema. Uso: npm run probar. Con otro navegador: CHROMIUM=<ruta> npm run probar */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('@playwright/test')); } catch { ({ chromium } = require('playwright')); }
process.chdir(join(dirname(fileURLToPath(import.meta.url)), '..'));
let mal = 0;
const ok = (n, fallas, detalle = '') => { const f = fallas.filter(Boolean); if (f.length) mal++; console.log(f.length ? '✗' : '✓', n, detalle, f.length ? `\n   ${f.slice(0, 12).join('\n   ')}` : ''); };
const todos = (d, ext) => readdirSync(d, { recursive: true }).filter((f) => ext.test(f)).map((f) => join(d, f));
const leer = (f) => readFileSync(f, 'utf8');
const url = (f) => pathToFileURL(resolve(f)).href;

// 1. Logos y recursos oficiales
const huella = (f) => createHash('sha256').update(leer(f).replace(/<metadata>[\s\S]*?<\/metadata>/g, '').replace(/\s+xmlns:c2pa="[^"]*"/g, '').replace(/\s+/g, ' ').replace(/\s+>/g, '>').trim()).digest('hex');
const hu = JSON.parse(leer('tests/huellas.json'));
ok('Logos y recursos oficiales sin cambios', Object.entries(hu).map(([f, h]) => (!existsSync(f) ? `falta ${f}` : huella(f) !== h && f)), `${Object.keys(hu).length} archivos`);

// 2. Colores: motor = tokens, y nada fuera de la paleta
const prim = Object.fromEntries([...leer('tokens/core/colors.css').matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2].toLowerCase()]));
const par = { amarillo: 'brand-yellow', negro: 'brand-black', blanco: 'brand-white', gris: 'gym-gray', 'gris-linea': 'gym-gray-line', 'gris-texto': 'gym-gray-text', arena: 'pilates-sand', rubor: 'pilates-blush', rosa: 'pilates-rose', cacao: 'pilates-cocoa' };
const json = Object.fromEntries(JSON.parse(leer('tokens.json')).color.tokens.map((t) => [t.name, t.value]));
ok('Un solo valor por color', Object.entries(par).flatMap(([n, p]) => [['_ds_bundle.css', leer('_ds_bundle.css')], ['colors_and_type.css', leer('colors_and_type.css')]].map(([f, t]) => t.match(new RegExp(`--${n}:(#[0-9a-f]{6})`, 'i'))?.[1].toLowerCase() !== prim[p] && `${n} en ${f}`).concat(json[n] !== prim[p] && `${n} en tokens.json`)));
const paleta = new Set([...Object.values(prim), '#ff2d8a']); // el rosa fuerte es la guía de edición: no se exporta
ok('Sin colores ajenos a la paleta', [...todos('templates', /\.(html|css)$/), ...todos('tokens', /\.css$/), ...todos('components', /\.css$/), '_ds_bundle.css', 'colors_and_type.css'].flatMap((f) => [...new Set([...leer(f).replace(/data:[^"')]+/g, '').matchAll(/(?<![&\w(])#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})\b(?=[;\s"',)}!])/gi)].map((m) => `#${m[1].slice(0, m[1].length === 8 ? 6 : 9).toLowerCase()}`))].filter((c) => !paleta.has(c)).map((c) => `${f} ${c}`)));

// 3. Contraste publicado en la tarjeta Color
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2).replace('.', ','); };
const pares = [...leer('components/Color/Color.html').matchAll(/\['([^']+)','([\w-]+)','([\w-]+)','(\d+,\d+)',[01]\]/g)];
ok('Contraste publicado', pares.map(([, n, a, b, v]) => cr(json[a], json[b]) !== v && `${n}: da ${cr(json[a], json[b])}, dice ${v}`), `${pares.length} pares`);

// 4. Archivos citados
const pag = [...todos('templates', /\.html$/), ...todos('components', /\.html$/)];
ok('Recursos de las páginas', pag.flatMap((f) => [...leer(f).matchAll(/(?:src|href)="([^"#]+)"|url\((\.\.[^)]+)\)/g)].map((m) => m[1] ?? m[2]).filter((u) => !/^(https?:|data:|mailto:)|['+]/.test(u) && !existsSync(join(dirname(f), decodeURI(u)))).map((u) => `${f}: ${u}`)), `${pag.length} páginas`);
const mds = [...readdirSync('.').filter((f) => f.endsWith('.md') && f !== 'CHANGELOG.md'), ...todos('components', /\.md$/)];
ok('Rutas citadas en las guías', mds.flatMap((f) => [...leer(f).matchAll(/`((?:assets|docs|templates|tokens|components|scripts|tests)\/[^`\s*<…]*)`/g)].filter((m) => !existsSync(m[1])).map((m) => `${f}: ${m[1]}`)), `${mds.length} guías`);
ok('«CrossFit» sin usar en piezas', [...pag, '_ds_bundle.js', 'tokens.json'].filter((f) => /crossfit/i.test(leer(f))));

const nav = await chromium.launch({ executablePath: process.env.CHROMIUM });
// 5. Las 12 familias
{ const p = await nav.newPage({ viewport: { width: 1200, height: 900 } }); await p.goto(url('components/EjemplosAplicados/EjemplosAplicados.html')); await p.evaluate(() => Promise.all([...document.fonts].map((f) => f.load())));
  const r = await p.evaluate(async () => { const f = []; let n = 0; const d = document.createElement('div'); document.body.append(d);
    for (const l of Object.keys(MG.LINEAS)) for (const id of MG.ORDEN) for (const fm of ['v', 's', 'h']) { const t = MG.PLANTILLAS[id], c = [{}];
      for (let i = 2; i <= (t.slides || 0); i++) c.push({ slide: i }); if (t.variantes) c.push({ variante: Object.keys(t.variantes)[1] }); if (t.foto) c.push({ conFoto: false }); if (t.opciones?.sinPrecio) c.push({ sinPrecio: true });
      for (const o of c) { n++; d.innerHTML = MG.render(id, fm, { linea: l, ...o }); const x = MG.ajustar(d); if (x.length) f.push(`${l} ${id} ${fm} ${JSON.stringify(o)}: ${x[0].texto}`);
        const pil = MG.marcaDe(l) === 'pilates', nom = d.querySelector('.mg-logo svg')?.getAttribute('aria-label') || ''; if (!nom.includes(pil ? 'Pilates' : 'Gym')) f.push(`${l} ${id} ${fm}: logo «${nom}»`); } }
    return { f, n }; });
  ok('Las 12 familias, sin desbordes y con su logo', r.f, `${r.n} piezas`); await p.close(); }
// 6. Tarjetas sin errores
{ const f = []; const p = await nav.newPage(); let c; p.on('pageerror', (e) => f.push(`${c}: ${e.message}`)); for (c of todos('components', /\.html$/)) await p.goto(url(c)); ok('Tarjetas sin errores', f); await p.close(); }
// 7. Estudio: exporta a tamaño real en las dos marcas
{ const f = []; const p = await nav.newPage({ viewport: { width: 1400, height: 900 } }); p.on('pageerror', (e) => f.push(e.message)); await p.goto(url('estudio-mg.html'));
  for (const [m, nombre] of [['gym', 'MG_Plantilla_Horarios_FeedVertical_Oscuro.png'], ['pilates', 'MP_Plantilla_Horarios_FeedVertical_Arena.png']]) { await p.click(`#marca [data-k=${m}]`); const [d] = await Promise.all([p.waitForEvent('download'), p.click('#exp1')]); const b = readFileSync(await d.path()); if (d.suggestedFilename() !== nombre) f.push(`nombre ${d.suggestedFilename()}`); if (b.readUInt32BE(16) !== 1080 || b.readUInt32BE(20) !== 1350) f.push(`${m}: ${b.readUInt32BE(16)} × ${b.readUInt32BE(20)}`); if (process.env.SALIDA) await d.saveAs(join(process.env.SALIDA, nombre)); }
  ok('El Estudio exporta en las dos marcas', f); await p.close(); }
await nav.close();
console.log(mal ? `${mal} con fallas` : 'Todo bien'); process.exit(mal ? 1 : 0);
