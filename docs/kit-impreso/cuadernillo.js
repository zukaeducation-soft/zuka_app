// Cuadernillo de simulacro impreso del Preicfes: arma el HTML de las dos sesiones, las hojas de respuestas y la clave del
// docente a partir de docs/kit-impreso/simulacros/impreso-N/ (formato en simulacros/FORMATO.md).
// Uso: NODE_PATH=<carpeta con qrcode> node docs/kit-impreso/cuadernillo.js [N=1]  → docs/kit-impreso/out/simulacro-N/*.html
// y luego `sh docs/kit-impreso/pdf.sh N` los imprime a PDF con Edge.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const QR = require('qrcode');

const N = process.argv[2] || '1';
// El primero es el diagnóstico de la semana 1 (docs/kit-impreso/metodologia.md).
const NOM = N === '1' ? 'Simulacro diagnóstico' : `Simulacro ${N}`;
const RAIZ = path.join(__dirname, '../..');
const DIR = path.join(__dirname, 'simulacros', `impreso-${N}`);
const OUT = path.join(__dirname, 'out', `simulacro-${N}`);
const APP = 'https://zukaapp-mu.vercel.app';

const PRUEBAS = {
  matematicas: 'Matemáticas', lectura: 'Lectura crítica', sociales: 'Sociales y ciudadanas', ciencias: 'Ciencias naturales', ingles: 'Inglés',
};
const SESIONES = [
  { n: 1, pruebas: ['matematicas', 'lectura', 'sociales'] },
  { n: 2, pruebas: ['ciencias', 'ingles'] },
];
const MIN_POR_PREGUNTA = 2;
const L = 'ABCD';

// ---------- datos ----------
const temario = vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'js/courses/preicfes-temario.js'), 'utf8') + ';PI_TEMARIO', {});
const MUNDO = {};
Object.values(temario).forEach((l) => l.forEach(([id, nombre]) => { MUNDO[id] = nombre; }));
const datos = {};
for (const k of Object.keys(PRUEBAS)) {
  const f = path.join(DIR, `${k}.js`);
  if (fs.existsSync(f)) datos[k] = require(f);
}

// ---------- utilidades ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (v) => { const t = Number.isInteger(v) ? String(v) : String(v).replace('.', ','); return Math.abs(v) >= 10000 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : t; };
const plain = (s) => esc(s).replace(/\(\d+\) ?_{2,}/g, (m) => `<b class="hueco">${m.replace(/_+/, '______')}</b>`);
function ticks(max) {
  const raw = max / 5, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  const paso = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  return { paso, tope: Math.ceil(max / paso) * paso };
}
function rango(vals) {
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (lo > 0 && lo < hi * 0.5) lo = 0;
  const t = ticks(hi - lo || 1), base = lo === 0 ? 0 : Math.floor(lo / t.paso) * t.paso;
  const t2 = ticks(hi - base || 1);
  return { lo: base, hi: base + t2.tope, paso: t2.paso };
}

// ---------- figuras ----------
function figTabla(g) {
  const [cab, ...filas] = g.filas;
  return `<table class="ftab"><tr>${cab.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map((f) => `<tr>${f.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
}
function figBarras(g) {
  const W = 320, H = 180, x0 = 40, y0 = 150, top = 22, d = g.datos, r = rango([0, ...d.map((x) => x[1])]);
  const k = (y0 - top) / (r.hi - r.lo), bw = Math.min(42, (W - x0 - 10) / d.length * 0.62), paso = (W - x0 - 10) / d.length;
  let s = `<svg viewBox="0 0 ${W} ${H}" class="fsvg">`;
  if (g.titulo) s += `<text x="${W / 2}" y="11" class="ft" text-anchor="middle">${esc(g.titulo)}</text>`;
  for (let v = r.lo; v <= r.hi + 1e-9; v += r.paso) s += `<line x1="${x0}" x2="${W - 6}" y1="${y0 - (v - r.lo) * k}" y2="${y0 - (v - r.lo) * k}" class="fg"/><text x="${x0 - 4}" y="${y0 - (v - r.lo) * k + 3}" class="fl" text-anchor="end">${fmt(+v.toFixed(6))}</text>`;
  d.forEach(([e, v], i) => {
    const cx = x0 + paso * (i + 0.5);
    s += `<rect x="${cx - bw / 2}" y="${y0 - (v - r.lo) * k}" width="${bw}" height="${(v - r.lo) * k}" class="fb"/>`;
    s += `<text x="${cx}" y="${y0 + 12}" class="fl" text-anchor="middle">${esc(e)}</text>`;
    s += `<text x="${cx}" y="${y0 - (v - r.lo) * k - 3}" class="fv" text-anchor="middle">${fmt(v)}</text>`;
  });
  s += `<line x1="${x0}" x2="${W - 6}" y1="${y0}" y2="${y0}" class="fa"/>`;
  if (g.ejeY) s += `<text x="4" y="${top - 6}" class="fl">${esc(g.ejeY)}</text>`;
  return s + '</svg>';
}
function figLineas(g) {
  const W = 320, H = 196, x0 = 42, y0 = 156, top = 32, right = W - 12;
  const xs = g.series.flatMap((s) => s.puntos.map((p) => p[0])), ys = g.series.flatMap((s) => s.puntos.map((p) => p[1]));
  const rx = rango(xs), ry = rango(ys);
  const X = (x) => x0 + (x - rx.lo) / (rx.hi - rx.lo) * (right - x0), Y = (y) => y0 - (y - ry.lo) / (ry.hi - ry.lo) * (y0 - top);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="fsvg">`;
  if (g.titulo) s += `<text x="${W / 2}" y="11" class="ft" text-anchor="middle">${esc(g.titulo)}</text>`;
  for (let v = ry.lo; v <= ry.hi + 1e-9; v += ry.paso) s += `<line x1="${x0}" x2="${right}" y1="${Y(v)}" y2="${Y(v)}" class="fg"/><text x="${x0 - 4}" y="${Y(v) + 3}" class="fl" text-anchor="end">${fmt(+v.toFixed(6))}</text>`;
  for (let v = rx.lo; v <= rx.hi + 1e-9; v += rx.paso) s += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0}" y2="${top}" class="fg"/><text x="${X(v)}" y="${y0 + 12}" class="fl" text-anchor="middle">${fmt(+v.toFixed(6))}</text>`;
  const est = ['fs0', 'fs1', 'fs2'];
  g.series.forEach((se, i) => {
    s += `<polyline points="${se.puntos.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" class="${est[i]}"/>`;
    se.puntos.forEach(([x, y]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="2.3" class="${est[i]}p"/>`; });
  });
  s += `<line x1="${x0}" x2="${right}" y1="${y0}" y2="${y0}" class="fa"/><line x1="${x0}" x2="${x0}" y1="${y0}" y2="${top}" class="fa"/>`;
  if (g.ejeX) s += `<text x="${right}" y="${y0 + 26}" class="fl" text-anchor="end">${esc(g.ejeX)}</text>`;
  if (g.ejeY) s += `<text x="4" y="${top - 8}" class="fl">${esc(g.ejeY)}</text>`;
  if (g.series.length > 1) g.series.forEach((se, i) => { const lx = x0 + 4 + i * 95; s += `<line x1="${lx}" x2="${lx + 14}" y1="${y0 + 34}" y2="${y0 + 34}" class="${est[i]}"/><text x="${lx + 18}" y="${y0 + 37}" class="fl">${esc(se.nombre)}</text>`; });
  return s + '</svg>';
}
function figTorta(g) {
  const W = 320, H = 176, cx = 80, cy = 98, R = 64, tonos = ['#10223f', '#a21caf', '#7c8aa3', '#e879f9', '#c9d1de', '#4a5d7e'];
  let s = `<svg viewBox="0 0 ${W} ${H}" class="fsvg">`, a = -Math.PI / 2;
  if (g.titulo) s += `<text x="${W / 2}" y="11" class="ft" text-anchor="middle">${esc(g.titulo)}</text>`;
  g.datos.forEach(([e, v], i) => {
    const b = a + v / 100 * 2 * Math.PI, gr = b - a > Math.PI ? 1 : 0;
    s += `<path d="M${cx},${cy} L${cx + R * Math.cos(a)},${cy + R * Math.sin(a)} A${R},${R} 0 ${gr} 1 ${cx + R * Math.cos(b)},${cy + R * Math.sin(b)} Z" fill="${tonos[i % 6]}" stroke="#fff" stroke-width="1.2"/>`;
    s += `<rect x="166" y="${32 + i * 21}" width="12" height="12" rx="2" fill="${tonos[i % 6]}"/><text x="184" y="${42 + i * 21}" class="fl fl-g">${esc(e)} · ${fmt(v)} %</text>`;
    a = b;
  });
  return s + '</svg>';
}
function figura(g) {
  if (!g) return '';
  const cuerpo = g.t === 'tabla' ? figTabla(g) : g.t === 'barras' ? figBarras(g) : g.t === 'lineas' ? figLineas(g) : g.t === 'torta' ? figTorta(g)
    : g.t === 'svg' ? g.svg.replace('<svg ', `<svg class="fsvg libre" style="width:${Math.min(120, Math.max(40, g.ancho || 80))}mm" `) : '';
  return `<div class="fig">${cuerpo}</div>`;
}

// ---------- cuadernillo ----------
function pregunta(p, n) {
  const largo = p.o.some((o) => o.length > 34);
  return `<div class="preg"><span class="n">${n}</span><div class="pc"><p class="q">${plain(p.q)}</p>${figura(p.g)}
  <ol class="opc${largo ? ' larga' : ''}">${p.o.map((o, i) => `<li><b>${L[i]}.</b> <span>${plain(o)}</span></li>`).join('')}</ol></div></div>`;
}
function texto(t, nums) {
  const corto = t.paras.join(' ').length < 700;
  return `<div class="texto${corto ? ' corto' : ''}"><p class="t-instr">Responde las preguntas ${nums[0]} a ${nums[nums.length - 1]} de acuerdo con la siguiente información.</p>
  ${t.title ? `<h3>${esc(t.title)}</h3>` : ''}${t.paras.map((x) => `<p>${plain(x)}</p>`).join('')}${figura(t.g)}</div>`;
}
function prueba(k, desde) {
  const { textos, preguntas } = datos[k];
  const hasta = desde + preguntas.length - 1;
  let h = `<section class="prueba"><header class="pr-cab"><p class="kicker">Prueba de</p><h2>${PRUEBAS[k]}</h2>
    <p class="pr-meta">Preguntas ${desde} a ${hasta} · tiempo sugerido ${preguntas.length * MIN_POR_PREGUNTA} minutos</p></header>`;
  let i = 0;
  while (i < preguntas.length) {
    const d = preguntas[i].d;
    let j = i;
    while (j < preguntas.length && preguntas[j].d === d) j++;
    const grupo = preguntas.slice(i, j);
    const nums = grupo.map((_, x) => desde + i + x);
    if (d != null) h += texto(textos[d], nums);
    h += `<div class="cols">${grupo.map((p, x) => pregunta(p, nums[x])).join('')}</div>`;
    i = j;
  }
  return h + '</section>';
}
function portadaSesion(s, rangos) {
  const total = rangos.reduce((a, r) => a + r.n, 0);
  const min = total * MIN_POR_PREGUNTA;
  return `<section class="portada">
  <div class="pt-logo">${LOGO}</div>
  <p class="kicker">Preicfes Saber 11 · ${NOM}</p>
  <h1>Sesión ${s.n}</h1>
  <p class="lead">${s.pruebas.map((k) => PRUEBAS[k]).join(' · ')}</p>
  <div class="pt-datos"><p><span>Nombre</span><i></i></p><p><span>Grupo</span><i></i><span>Fecha</span><i></i></p></div>
  <div class="pt-dos">
    <div class="caja"><p class="mini-t">Instrucciones</p><ol>
      <li>No abras el cuadernillo hasta que el docente lo indique.</li>
      <li>Responde solo en la <b>hoja de respuestas</b>, con lápiz, rellenando el círculo completo. Lo que marques aquí no se cuenta.</li>
      <li>Cada pregunta tiene <b>una sola respuesta correcta</b>. No dejes ninguna en blanco: una respuesta en blanco nunca suma.</li>
      <li>Puedes rayar, subrayar y hacer cuentas en este cuadernillo. Si una pregunta se complica, márcala con * y vuelve al final.</li>
      <li>No se permite calculadora ni celular.</li></ol></div>
    <div class="caja"><p class="mini-t">Contenido</p><table class="t">
      <tr><th>Prueba</th><th>Preguntas</th><th>Tiempo</th></tr>
      ${rangos.map((r) => `<tr><td>${PRUEBAS[r.k]}</td><td>${r.desde} – ${r.desde + r.n - 1}</td><td>${r.n * MIN_POR_PREGUNTA} min</td></tr>`).join('')}
      <tr class="tot"><td>Total</td><td>${total}</td><td>${Math.floor(min / 60)} h ${min % 60 ? `${min % 60} min` : ''}</td></tr></table>
      <p class="nota">Mira el reloj al terminar cada prueba: unos ${MIN_POR_PREGUNTA} minutos por pregunta.</p></div>
  </div>
  <div class="caja suave"><p class="mini-t">Después del simulacro</p><p>Tu docente registra tu hoja de respuestas en el portal de Zuka. En la app verás tu puntaje por prueba y global (de 0 a 500), las preguntas que fallaste explicadas paso a paso y la lección que conviene repasar para cada una.</p></div>
  <p class="pt-pie">Material de uso exclusivo del colegio que tiene el servicio Zuka. Todas las preguntas son originales.</p>
</section>`;
}

// ---------- hoja de respuestas ----------
function hoja(s, rangos, qr) {
  const codigo = Array.from({ length: 6 }, () => `<div class="col"><span class="caj"></span>${'0123456789'.split('').map((d) => `<span class="bb s">${d}</span>`).join('')}</div>`).join('');
  const bloques = rangos.map((r) => `<div class="bloque"><p class="mini-t">${PRUEBAS[r.k]}</p>${Array.from({ length: r.n }, (_, i) => `<div class="fila"><span class="nq">${r.desde + i}</span>${'ABCD'.split('').map((l) => `<span class="bb">${l}</span>`).join('')}</div>`).join('')}</div>`).join('');
  return `<section class="hoja-p"><div class="hoja">
    <span class="reg r1"></span><span class="reg r2"></span><span class="reg r3"></span><span class="reg r4"></span>
    <div class="hj-cab">${LOGO}<div><p class="kicker">Hoja de respuestas</p><p class="hj-t">${NOM} · Sesión ${s.n}</p></div><span class="hj-id">ZK-SIM${N}-S${s.n}</span></div>
    <div class="hj-top">
      <div class="hj-datos">
        <p><span class="lbl">Nombre</span><span class="lin"></span></p>
        <p><span class="lbl">Colegio</span><span class="lin"></span></p>
        <p><span class="lbl">Grupo</span><span class="lin corta"></span><span class="lbl">Fecha</span><span class="lin corta"></span></p>
        <p class="nota bloque-n">Usa lápiz. Rellena el círculo completo <span class="bb lleno">B</span> y borra bien si cambias de respuesta. No hagas marcas fuera de los círculos.</p>
      </div>
      <div class="hj-codigo"><p class="mini-t">Código del estudiante</p><div class="cod">${codigo}</div></div>
    </div>
    <div class="hj-resp c${rangos.length}">${bloques}</div>
    <div class="hj-pie"><div>${qr}</div><div><p class="mini-t">Para el docente</p><p>Portal de Zuka → <b>Simulacros → Registrar hojas</b>: toma una foto de cada hoja o digita las respuestas. Los resultados llegan a tu tablero y al informe de cada estudiante.</p></div></div>
  </div></section>`;
}

// ---------- clave del docente ----------
function clave(rangosPorSesion) {
  let h = `<section class="portada clave-port"><div class="pt-logo">${LOGO}</div><p class="kicker">Preicfes Saber 11 · ${NOM}</p><h1>Clave del docente</h1>
  <p class="lead">Respuestas, el mundo de la app que evalúa cada pregunta y por qué es correcta. No se entrega a los estudiantes.</p>
  <div class="caja"><p class="mini-t">Cómo usarla</p><ol>
    <li>Registra las hojas en el portal: la calificación, los puntajes y el informe de cada estudiante se hacen solos.</li>
    <li>Usa esta clave para la clase de revisión: empieza por las preguntas que más falló el grupo (tu tablero las ordena).</li>
    <li>La columna «Mundo» dice qué lección de la app repasar. Asígnala desde el portal a quienes la fallaron.</li></ol></div>
  <div class="caja"><p class="mini-t">Respuestas en una línea</p>${rangosPorSesion.map(({ s, rangos }) => rangos.map((r) => `<p class="linea-clave"><b>S${s.n} · ${PRUEBAS[r.k]}</b> ${datos[r.k].preguntas.map((p, i) => `<span>${r.desde + i}${L[p.r]}</span>`).join('')}</p>`).join('')).join('')}</div>
  </section>`;
  for (const { s, rangos } of rangosPorSesion) {
    for (const r of rangos) {
      const ps = datos[r.k].preguntas;
      const cuenta = {};
      ps.forEach((p) => { cuenta[p.m] = (cuenta[p.m] || 0) + 1; });
      h += `<section class="clave"><h2>Sesión ${s.n} · ${PRUEBAS[r.k]}</h2>
      <p class="nota">Mundos evaluados: ${Object.entries(cuenta).sort((a, b) => b[1] - a[1]).map(([m, c]) => `${esc(MUNDO[m] || m)} (${c})`).join(' · ')}</p>
      <table class="t clave-t"><tr><th>N.º</th><th>Resp.</th><th>Mundo</th><th>Por qué</th></tr>
      ${ps.map((p, i) => `<tr><td>${r.desde + i}</td><td class="rl">${L[p.r]}</td><td>${esc(MUNDO[p.m] || p.m)}</td><td>${plain(p.e)}</td></tr>`).join('')}</table></section>`;
    }
  }
  return h;
}

// ---------- página ----------
const marca = fs.readFileSync(path.join(RAIZ, 'js/marca.js'), 'utf8');
const BRAIN = marca.match(/const BRAIN_HTML = '([^']+)'/)[1];
const WORD = marca.match(/const WORDMARK = '([^']+)'/)[1];
let nb = 0;
const LOGO_F = () => `<span class="logo">${BRAIN.replace(/__ID__/g, 'zg' + (++nb)).replace('<svg ', '<svg style="height:9mm" ')}${WORD.replace('<svg ', '<svg style="height:3.8mm" ')}</span>`;
let LOGO = '';
const CSS = fs.readFileSync(path.join(__dirname, 'cuadernillo.css'), 'utf8');
const doc = (titulo, cuerpo, cabeza) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${esc(titulo)}</title>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<style>${CSS}
@page { @top-left { content: "${cabeza}"; } }</style></head><body>${cuerpo}</body></html>`;

async function main() {
  const faltan = Object.keys(PRUEBAS).filter((k) => !datos[k]);
  if (faltan.length) console.warn('Faltan pruebas:', faltan.join(', '));
  fs.mkdirSync(OUT, { recursive: true });
  const qr = await QR.toString(APP + '/instituciones/portal/', { type: 'svg', margin: 0, color: { dark: '#10223f', light: '#ffffff00' } });
  const qrH = qr.replace('<svg ', '<svg style="width:20mm;height:20mm;display:block" ');
  const porSesion = [];
  let hojas = '';
  for (const s of SESIONES) {
    const ks = s.pruebas.filter((k) => datos[k]);
    if (!ks.length) continue;
    let desde = 1;
    const rangos = ks.map((k) => { const r = { k, desde, n: datos[k].preguntas.length }; desde += r.n; return r; });
    porSesion.push({ s, rangos });
    LOGO = LOGO_F();
    const cuerpo = portadaSesion(s, rangos) + rangos.map((r) => prueba(r.k, r.desde)).join('') + `<section class="fin"><p>Fin de la sesión ${s.n}.</p><p class="nota">Revisa que todas tus respuestas estén en la hoja de respuestas.</p></section>`;
    fs.writeFileSync(path.join(OUT, `sesion-${s.n}.html`), doc(`${NOM} · Sesión ${s.n}`, cuerpo, `Zuka · Preicfes Saber 11 · ${NOM} · Sesión ${s.n}`));
    LOGO = LOGO_F();
    hojas += hoja(s, rangos, qrH);
  }
  fs.writeFileSync(path.join(OUT, 'hojas.html'), doc(`${NOM} · Hojas de respuestas`, hojas, ''));
  LOGO = LOGO_F();
  fs.writeFileSync(path.join(OUT, 'clave.html'), doc(`${NOM} · Clave del docente`, clave(porSesion), `Zuka · ${NOM} · Clave del docente · No entregar a estudiantes`));
  console.log('ok', OUT, porSesion.map(({ s, rangos }) => `S${s.n}: ${rangos.map((r) => `${r.k} ${r.n}`).join(', ')}`).join(' | '));
}
main();
