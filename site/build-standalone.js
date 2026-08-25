#!/usr/bin/env node
/* Crea una versione della vetrina in UN SOLO FILE, con dentro anche i dati.
   Serve per mandarla via mail, caricarla su un hosting o aprirla con doppio clic.
   Uso:  node site/build-standalone.js  [--fragment]
   Output: site/out/vetrina.html  (con --fragment: senza <html>/<head>/<body>) */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const R = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

const fragment = process.argv.includes('--fragment');
const data = {
  'brand/brand.json': R('brand/brand.json'),
  'data/creators.json': R('data/creators.json'),
  'data/services.json': R('data/services.json'),
  'data/cases.json': R('data/cases.json'),
};

const brand = JSON.parse(data['brand/brand.json']);
const html = R('site/index.html');
const css = R('site/assets/css/style.css');
let js = R('site/assets/js/app.js');

// 1. i dati entrano nel file: niente più richieste al server
const oldLoader = js.match(/const BASE = [\s\S]*?const load = [^\n]*\n/);
if (!oldLoader) throw new Error('loader non trovato in app.js');
js = js.replace(oldLoader[0],
  'const __DATA = {\n' +
  Object.entries(data).map(([k, v]) => `  ${JSON.stringify(k)}: ${v.trim()}`).join(',\n') +
  '\n};\nconst load = p => Promise.resolve(__DATA[p]);\n');

// 2. il link al media kit punterebbe a un file che qui non c'è: diventa una mail
js = js.replace(
  /<a href="\.\.\/mediakit\/out\/\$\{esc\(c\.slug\)\}\.html" class="btn btn-ghost"[^>]*>Media kit<\/a>/,
  '<a href="mailto:${esc(BRAND.email)}?subject=${encodeURIComponent(\'Media kit — \' + c.nome)}" class="btn btn-ghost">Richiedi il media kit</a>');

// 3. i colori finiscono anche nel CSS, così la pagina è giusta già al primo istante
const rootVars = `:root{--c-bg:${brand.colori.bg};--c-bg-alt:${brand.colori.bgAlt};--c-surface:${brand.colori.surface};--c-border:${brand.colori.border};--c-text:${brand.colori.text};--c-text-muted:${brand.colori.textMuted};--c-accent:${brand.colori.accent};--c-accent2:${brand.colori.accent2};--c-success:${brand.colori.success};--c-warn:${brand.colori.warn};--c-danger:${brand.colori.danger};--f-display:${brand.font.display};--f-body:${brand.font.body};color-scheme:dark}\n`;

// il titolo della pagina è il nome dell'agenzia: cambia da solo quando cambi brand.json
const head = `<title>${brand.nome}</title>`;
const fonts = html.match(/<link href="https:\/\/fonts\.googleapis[^>]*>/)[0];
const icon = html.match(/<link rel="icon"[^>]*>/)[0];
const body = html.match(/<body>([\s\S]*)<\/body>/)[1].replace(/<script src="[^"]*"><\/script>/, '');

const headPart = `${head}\n${icon}\n${fonts}\n<style>\n${rootVars}${css}</style>`;
const bodyPart = `${body}\n<script>\n${js}\n</script>`;

// Il frammento serve a chi lo incorpora in un'altra pagina (es. un'anteprima condivisibile);
// il file completo si apre da solo nel browser.
const out = fragment
  ? `${headPart}\n${bodyPart}`
  : ['<!DOCTYPE html>', '<html lang="it">', '<head>',
     '<meta charset="utf-8">',
     '<meta name="viewport" content="width=device-width, initial-scale=1">',
     headPart, '</head>', '<body>', bodyPart, '</body>', '</html>'].join('\n');

const dir = path.join(ROOT, 'site/out');
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, fragment ? 'vetrina-fragment.html' : 'vetrina.html');
fs.writeFileSync(file, out);
console.log(`✓ ${path.relative(ROOT, file)}  (${Math.round(out.length / 1024)} KB, un solo file, funziona anche offline)`);
