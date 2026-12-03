// Pasa docs/kit-impreso/metodologia.md a out/metodologia.html (para imprimir a PDF con Edge).
// Uso: node docs/kit-impreso/metodologia.js
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..', '..');
const md = fs.readFileSync(path.join(__dirname, 'metodologia.md'), 'utf8').replace(/\r/g, '');
const marca = fs.readFileSync(path.join(RAIZ, 'js/marca.js'), 'utf8');
const BRAIN = marca.match(/const BRAIN_HTML = '([^']+)'/)[1];
const WORD = marca.match(/const WORDMARK = '([^']+)'/)[1];
const LOGO = `<span class="logo">${BRAIN.replace(/__ID__/g, 'zg1').replace('<svg ', '<svg style="height:11mm" ')}${WORD.replace('<svg ', '<svg style="height:4.6mm" ')}</span>`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const enLinea = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

const lineas = md.split('\n');
const titulo = lineas.find((l) => l.startsWith('# ')).slice(2);
let html = '';
let secciones = [];
let i = lineas.findIndex((l) => l.startsWith('## '));
const intro = lineas.slice(1, i).filter((l) => l.trim());
while (i < lineas.length) {
  const l = lineas[i];
  if (l.startsWith('## ')) {
    const t = l.slice(3);
    const m = t.match(/^(\d+)\. (.+)$/);
    secciones.push(m ? m[2] : t);
    html += `${secciones.length > 1 ? '</section>' : ''}<section class="sec"><h2>${m ? `<span class="num">${m[1]}</span>` : ''}${enLinea(m ? m[2] : t)}</h2>`;
    i++;
  } else if (l.startsWith('### ')) {
    html += `<h3>${enLinea(l.slice(4))}</h3>`;
    i++;
  } else if (l.startsWith('|')) {
    const filas = [];
    while (i < lineas.length && lineas[i].startsWith('|')) filas.push(lineas[i++].replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
    const cab = filas[0];
    const cuerpo = filas.slice(2);
    html += `<table class="t c${cab.length}"><thead><tr>${cab.map((c) => `<th>${enLinea(c)}</th>`).join('')}</tr></thead><tbody>${cuerpo
      .map((f) => `<tr>${f.map((c) => `<td>${enLinea(c)}</td>`).join('')}</tr>`)
      .join('')}</tbody></table>`;
  } else if (/^(\d+\.|-) /.test(l)) {
    const ord = /^\d/.test(l);
    const items = [];
    while (i < lineas.length && /^(\d+\.|-) /.test(lineas[i])) items.push(lineas[i++].replace(/^(\d+\.|-) /, ''));
    html += `<${ord ? 'ol' : 'ul'}>${items.map((x) => `<li>${enLinea(x)}</li>`).join('')}</${ord ? 'ol' : 'ul'}>`;
  } else if (l.trim()) {
    html += `<p>${enLinea(l)}</p>`;
    i++;
  } else i++;
}
html += '</section>';

const pagina = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${titulo}</title>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../metodologia.css"></head><body>
<section class="portada">
  <div class="pt-logo">${LOGO}</div>
  <p class="kicker">${enLinea(intro[0]).replace(/<\/?b>/g, '')}</p>
  <h1>${titulo}</h1>
  <p class="lead">${enLinea(intro[1])}</p>
  <ol class="indice">${secciones.map((s) => `<li>${enLinea(s)}</li>`).join('')}</ol>
  <p class="pt-pie">Zuka · Preicfes Saber 11 · Documento para colegios</p>
</section>
${html}
</body></html>`;

fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'out', 'metodologia.html'), pagina);
console.log('out/metodologia.html', secciones.length, 'secciones');
