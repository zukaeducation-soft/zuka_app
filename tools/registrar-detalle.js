// Pone en index.html los archivos de lecciones detalladas (js/explora-det-*.js) que falten, justo antes de player.js: van
// después de las explicaciones que amplían. Uso: node tools/registrar-detalle.js  (y luego node tools/empaquetar.js)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const ruta = path.join(ROOT, 'index.html');
let html = fs.readFileSync(ruta, 'utf8');
const nl = html.includes('\r\n') ? '\r\n' : '\n';
const faltan = fs.readdirSync(path.join(ROOT, 'js')).filter(f => /^explora-det-.+\.js$/.test(f)).sort().filter(f => !html.includes(`src="js/${f}"`));
const marca = /^[ \t]*<script defer src="js\/player\.js"><\/script>/m;
if (!marca.test(html)) throw new Error('no encuentro player.js en index.html');
html = html.replace(marca, m => faltan.map(f => `  <script defer src="js/${f}"></script>${nl}`).join('') + m);
fs.writeFileSync(ruta, html);
console.log(faltan.length ? faltan.join(' ') : 'nada que registrar');
