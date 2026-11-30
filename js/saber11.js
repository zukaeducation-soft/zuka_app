// Escala vigente de Saber 11 (spec 2026-11-30-tamizaje-saber11): cada prueba de 0 a 100, global de 0 a 500, niveles de desempeño,
// promedio del país y la gráfica de perfil por competencias. La usan la app y el portal de instituciones. Sin red: se prueba en Node.
// El orden es el de la gráfica, en el sentido del reloj desde arriba.
const SABER_PRUEBAS = [['matematicas', 'Matemáticas', 'Matemáticas'], ['lectura', 'Lectura Crítica', 'Lectura'], ['ciencias', 'Ciencias Naturales', 'Ciencias'], ['sociales', 'Sociales y Ciudadanas', 'Sociales'], ['ingles', 'Inglés', 'Inglés']];
const SABER_PESO = { matematicas: 3, lectura: 3, ciencias: 3, sociales: 3, ingles: 1 };
// Puntaje desde el que empiezan el segundo, el tercer y el cuarto nivel. Inglés: cortes de fuentes no oficiales.
const SABER_CORTES = { lectura: [36, 51, 66], matematicas: [36, 51, 71], ciencias: [41, 56, 71], sociales: [41, 56, 71], ingles: [48, 58, 68] };
const SABER_INGLES = ['Pre A1', 'A1', 'A2', 'B1'];
// Colombia, calendario A de 2025. La fila «saber11_nacional» de ajustes los reemplaza.
const SABER_NACIONAL = { anio: 2025, global: 261, matematicas: 53, lectura: 55, ciencias: 52, sociales: 49, ingles: 53 };

const saberNombre = c => (SABER_PRUEBAS.find(p => p[0] === c) || [c, c])[1];
function saberNivel(c, p) {
  if (p == null || !SABER_CORTES[c]) return null;
  const i = SABER_CORTES[c].filter(x => p >= x).length;
  return { i, n: i + 1, t: c === 'ingles' ? SABER_INGLES[i] : `Nivel ${i + 1}` };
}
function saberGlobal(p) {
  if (!p || !SABER_PRUEBAS.every(([c]) => p[c] != null)) return null;
  return Math.round(5 * SABER_PRUEBAS.reduce((t, [c]) => t + SABER_PESO[c] * p[c], 0) / 13);
}
function saberNacional(texto) {
  const r = { ...SABER_NACIONAL };
  try {
    const x = JSON.parse(texto) || {};
    ['anio', 'global', ...SABER_PRUEBAS.map(p => p[0])].forEach(k => {
      const [a, b] = k === 'anio' ? [2020, 2100] : [0, k === 'global' ? 500 : 100];
      if (typeof x[k] === 'number' && x[k] >= a && x[k] <= b) r[k] = x[k];
    });
  } catch (e) { /* las de siempre */ }
  return r;
}
const saberEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Perfil por competencias. comps: áreas que se muestran; series: [{ n, v: { área: 0 a 100 o null }, tipo: 'yo' | 'colegio' | 'pais' }],
// primero la que se destaca. Con tres áreas o más es un radar; con una o dos (un docente), barras.
function saberRadar(comps, series) {
  const ejes = SABER_PRUEBAS.filter(p => comps.includes(p[0]));
  const val = (s, c) => (s.v && s.v[c] != null ? Math.round(s.v[c]) : null);
  const dice = ejes.map(([c, t]) => `${t}: ${series.map(s => `${s.n} ${val(s, c) ?? 'sin dato'}`).join(', ')}`).join('; ');
  const ley = `<ul class="sr-ley">${series.map(s => `<li class="${s.tipo}"><i></i>${saberEsc(s.n)}</li>`).join('')}</ul>`;
  if (ejes.length < 3) {
    return `<div class="sr sr-barras">${ejes.map(([c, t]) => `<div class="sr-b"><b>${t}</b>${series.map(s => `<span class="${s.tipo}"><small>${saberEsc(s.n)}</small><i role="img" aria-label="${saberEsc(s.n)}: ${val(s, c) ?? 'sin dato'}"><s style="width:${val(s, c) ?? 0}%"></s></i><em>${val(s, c) ?? '—'}</em></span>`).join('')}</div>`).join('')}</div>`;
  }
  const n = ejes.length, CX = 200, CY = 160, R = 110, P = (i, v) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [CX + R * v / 100 * Math.cos(a), CY + R * v / 100 * Math.sin(a)]; };
  const pts = f => ejes.map((e, i) => P(i, Math.max(0, Math.min(100, f(e[0], i) ?? 0))).map(x => x.toFixed(1)).join(',')).join(' ');
  const red = [25, 50, 75, 100].map(v => `<polygon class="sr-red" points="${pts(() => v)}"/>`).join('') + ejes.map((_, i) => `<path class="sr-red" d="M${CX} ${CY}L${P(i, 100).map(x => x.toFixed(1)).join(' ')}"/>`).join('');
  const rot = ejes.map(([c, , corto], i) => {
    const [x, y] = P(i, 116), a = Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n), yo = val(series[0], c);
    return `<text x="${x.toFixed(1)}" y="${(y + (i ? 2 : -8)).toFixed(1)}" text-anchor="${a > .3 ? 'start' : a < -.3 ? 'end' : 'middle'}">${corto}<tspan class="sr-v" x="${x.toFixed(1)}" dy="15">${yo ?? '—'}</tspan></text>`;
  }).join('');
  // La destacada se dibuja de última para que quede encima.
  const formas = [...series].reverse().filter(s => ejes.some(([c]) => val(s, c) != null)).map(s => `<polygon class="sr-s ${s.tipo}" points="${pts(c => val(s, c))}"><title>${saberEsc(s.n)}</title></polygon>`).join('');
  return `<div class="sr"><svg viewBox="0 0 400 318" role="img" aria-label="${saberEsc(dice)}">${red}${formas}${rot}</svg>${ley}</div>`;
}
