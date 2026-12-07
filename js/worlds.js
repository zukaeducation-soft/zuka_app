// Mundos del mapa de cada curso (spec 2026-11-11-mapa-de-mundos; nombres de la spec 2026-11-24-mundos-sobrios; estilo
// «neón» de la interfaz red, 2026-11-27): cada unidad es un «mundo» con nombre de capítulo y una lámina (SVG 160×80):
// el mismo fondo para todos (degradado negro azulado, sin cuadrícula ni color propio del mundo) y el diagrama de su idea
// central a línea fina que brilla, en blanco con un solo acento azul hielo. Trae su propio fondo, así se ve igual en los
// dos temas. La idea va en el centro (x entre 44 y 116): en el mapa la lámina se recorta en un círculo.

const WORLDS = (() => {
  // Un solo acento para todos los mundos. Los nombres se conservan porque cada lámina los usa (y video/lamina/tools/plates.js los lee).
  const INK = '#E6ECFF', TEAL = '#6FD3FF', AMBER = '#6FD3FF', ROSE = '#6FD3FF', VIOLET = '#6FD3FF', SKY = '#6FD3FF', CORAL = '#6FD3FF', LIME = '#6FD3FF';
  const r2 = n => Math.round(n * 100) / 100;
  // `ac` ya no tiñe el fondo: todas las láminas comparten degradado. El diagrama lleva un halo suave (filtro glow).
  // Los cuatro colores salen como variables CSS con su valor por defecto: la app (css/styles.css, .world-art y .wnode-art)
  // pone en --plate-ac el color del curso y, en tema claro, cambia fondo y tinta. Sin esas variables se ve en neón hielo.
  const VARS = { '#141A33': '--plate-bg0', '#07080F': '--plate-bg1', '#E6ECFF': '--plate-ink', '#6FD3FF': '--plate-ac' };
  // Desde el 2026-12-01 (spec 2026-12-01-laminas-y-viaje) el acento no es un color plano: cada trazo o relleno de acento usa
  // el degradado `ac-<id>` de la lámina (cuatro paradas: --plate-g0, --plate-ac, --plate-g2 y --plate-g3, que css/marca-ui.css
  // llena con el azul, el cian, el turquesa y la lima de la identidad).
  const themed = (svg, id) => svg.replace(/#141A33|#07080F|#E6ECFF|#6FD3FF/g, h => `var(${VARS[h]}, ${h})`)
    .replace(/(stroke|fill)="var\(--plate-ac, #6FD3FF\)"/g, (_, k) => `${k}="url(#ac-${id})"`);
  const plate = (id, ac, body) => themed(plateRaw(id, ac, body), id);
  // Polvo: unos puntos pequeños a los lados (nunca sobre la idea, que va en x entre 44 y 116), propios de cada lámina y
  // siempre los mismos (salen del nombre, no del azar).
  const polvo = id => {
    let h = 2166136261; for (const ch of String(id)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; h = (h ^ (h >>> 16)) >>> 0; return h / 4294967296; };
    return Array.from({ length: 7 }, (_, i) => {
      const izq = i % 2 === 0, x = izq ? 4 + rnd() * 34 : 122 + rnd() * 34, y = 6 + rnd() * 68;
      return `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(.45 + rnd() * .55)}" opacity="${r2(.22 + rnd() * .4)}"/>`;
    }).join('');
  };
  const plateRaw = (id, ac, body) => `<svg viewBox="0 0 160 80" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" data-style="neon">
  <defs><radialGradient id="bg-${id}" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#141A33"/><stop offset="1" stop-color="#07080F"/></radialGradient>
  <linearGradient id="ac-${id}" gradientUnits="userSpaceOnUse" x1="34" y1="72" x2="126" y2="8"><stop offset="0" stop-color="var(--plate-g0, #6FD3FF)"/><stop offset=".36" stop-color="#6FD3FF"/><stop offset=".7" stop-color="var(--plate-g2, #6FD3FF)"/><stop offset="1" stop-color="var(--plate-g3, #6FD3FF)"/></linearGradient>
  <radialGradient id="l1-${id}" cx=".2" cy=".16" r=".6"><stop offset="0" stop-color="var(--plate-g0, #6FD3FF)" stop-opacity="var(--plate-luz, .3)"/><stop offset="1" stop-color="var(--plate-g0, #6FD3FF)" stop-opacity="0"/></radialGradient>
  <radialGradient id="l2-${id}" cx=".84" cy=".9" r=".55"><stop offset="0" stop-color="var(--plate-g3, #6FD3FF)" stop-opacity="var(--plate-luz, .3)"/><stop offset="1" stop-color="var(--plate-g3, #6FD3FF)" stop-opacity="0"/></radialGradient>
  <filter id="glow-${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.1" result="b"/><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .7 0" result="h"/><feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <rect width="160" height="80" fill="url(#bg-${id})"/><rect width="160" height="80" fill="url(#l1-${id})"/><rect width="160" height="80" fill="url(#l2-${id})"/>
  <g class="lam-polvo" fill="#E6ECFF" stroke="none">${polvo(id)}</g>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow-${id})">${body}</g></svg>`;
  // Trazo, trazo punteado, relleno, círculo, punto, punto hueco, letra en cursiva de libro y flecha.
  const L = (d, c = INK, w = 1.3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" pathLength="1"/>`;   // pathLength: la app lo dibuja trazo a trazo
  const Ld = (d, c = INK, w = .9) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="2.5 2.5" opacity=".75"/>`;
  const F = (d, c, o = .28) => `<path d="${d}" fill="${c}" fill-opacity="${o}" stroke="none"/>`;
  const C = (x, y, r, c = INK, w = 1.2, dash) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" stroke="${c}" stroke-width="${w}"${dash ? ' stroke-dasharray="2.5 2.5" opacity=".75"' : ''}/>`;
  const D = (x, y, r = 2, c = INK) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${c}" stroke="none"/>`;
  const H = (x, y, r = 2.2, c = INK) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="#07080F" stroke="${c}" stroke-width="1.2"/>`;
  const T = (x, y, txt, c = INK, s = 7, a = 'middle') => `<text x="${r2(x)}" y="${r2(y)}" text-anchor="${a}" font-size="${s}" font-style="italic" font-family="Georgia,'Times New Roman',serif" fill="${c}" stroke="#07080F" stroke-width="2.2" stroke-opacity=".85" paint-order="stroke">${txt}</text>`;
  const A = (x1, y1, x2, y2, c = INK, w = 1.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 3 + w, s = 1.5 + w * .6, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
    return `<path d="M${r2(x1)} ${r2(y1)}L${r2(bx)} ${r2(by)}" stroke="${c}" stroke-width="${w}"/><path d="M${r2(x2)} ${r2(y2)}L${r2(bx - s * Math.sin(a))} ${r2(by + s * Math.cos(a))}L${r2(bx + s * Math.sin(a))} ${r2(by - s * Math.cos(a))}z" fill="${c}" stroke="none"/>`;
  };
  // Curva y = f(x) en coordenadas de la lámina, o una curva paramétrica t → [x, y].
  const fn = (f, x0, x1, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return `${i ? 'L' : 'M'}${r2(x)} ${r2(f(x))}`; }).join('');
  const par = (g, t0, t1, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const [x, y] = g(t0 + (t1 - t0) * i / n); return `${i ? 'L' : 'M'}${r2(x)} ${r2(y)}`; }).join('');
  const axes = (ox, oy, x0, x1, y0, y1) => L(`M${x0} ${oy}H${x1}M${ox} ${y0}V${y1}`, INK, .7) ;
  const rad = d => d * Math.PI / 180;

  return {
    // ---------- Álgebra ----------
    conjuntos: { name: 'Teoría de Conjuntos', art: plate('conjuntos', TEAL, `
      ${F('M80 20.96A17 17 0 0 1 80 45.04A17 17 0 0 1 80 20.96Z', TEAL, .4)}
      ${C(68, 33, 17)}${C(92, 33, 17)}${C(80, 53, 17, INK, .9, true)}
      ${L('M80 20.96A17 17 0 0 1 80 45.04A17 17 0 0 1 80 20.96Z', TEAL, 1.4)}
      ${D(80, 33, 1.8, TEAL)}${D(59, 29, 1.4)}${D(101, 28, 1.4)}${D(80, 60, 1.4)}
      ${T(52, 18, 'A')}${T(108, 18, 'B')}${T(62, 70, 'C', INK, 6.5)}
      ${T(24, 44, 'A ∩ B', TEAL, 6.5)}${T(137, 44, 'x ∈ A', INK, 6.5)}`) },

    numeros: { name: 'La Recta Real', art: plate('numeros', AMBER, `
      ${L('M16 52H142')}${L('M139 49.5L143 52L139 54.5', INK, 1)}
      ${[-2, -1, 0, 1, 2, 3, 4, 5].map(k => L(`M${56 + 16 * k} 49.5V54.5`, INK, .9) + T(56 + 16 * k, 62, k < 0 ? `−${-k}` : k, INK, 5.5)).join('')}
      ${L('M56 52V36H72V52', INK, .8)}${L('M56 52L72 36', AMBER, 1.3)}
      ${Ld('M72 36A22.63 22.63 0 0 1 78.63 52', AMBER)}${D(78.63, 52, 2.2, AMBER)}${T(84, 46, '√2', AMBER, 6.5)}
      ${C(106.27, 44, 8, INK, .8, true)}${D(106.27, 52, 2.2, AMBER)}${T(106.27, 32, 'π', AMBER, 7)}
      ${T(24, 30, 'ℚ ⊂ ℝ', INK, 6.5)}`) },

    razones: { name: 'Escalas y Proporciones', art: plate('razones', ROSE, `
      ${F('M46 62L80 62L80 43Z', ROSE, .25)}
      ${L('M46 62H114V24Z')}${L('M80 62V43', ROSE, 1.5)}
      ${D(46, 62, 1.8)}${D(80, 43, 1.8, ROSE)}${D(114, 24, 1.8)}
      ${T(63, 70, 'a', ROSE, 6.5)}${T(80, 77, '2a', INK, 6.5)}${T(85, 55, 'h', ROSE, 6.5)}${T(121, 45, '2h', INK, 6.5)}
      ${T(26, 26, 'a : b', INK, 7)}${T(26, 36, '= c : d', INK, 7)}`) },

    // ---------- Aritmética: mundos propios ----------
    'ari-operar': { name: 'Operaciones con Naturales', art: plate('ari-operar', SKY, `
      ${[0, 1, 2].map(i => L(`M${50 + i * 22} 22h16v36h-16z`, INK, .8)).join('')}${[0, 1, 2, 3].map(i => D(58, 52 - i * 8, 2.4, SKY)).join('')}${[0, 1].map(i => D(80, 52 - i * 8, 2.4)).join('')}${[0, 1, 2].map(i => D(102, 52 - i * 8, 2.4)).join('')}
      ${T(58, 68, 'c', INK, 6)}${T(80, 68, 'd', INK, 6)}${T(102, 68, 'u', INK, 6)}${T(28, 34, '+ −', SKY, 10)}${T(132, 52, '× ÷', INK, 10)}`) },

    'ari-divisibilidad': { name: 'Divisibilidad y Primos', art: plate('ari-divisibilidad', TEAL, `
      ${L('M80 20L62 40M80 20L98 40M62 40L50 60M62 40L74 60', INK, 1)}${C(80, 18, 7, INK)}${C(62, 40, 7, INK)}${C(98, 40, 7, TEAL, 1.6)}${C(50, 61, 7, TEAL, 1.6)}${C(74, 61, 7, TEAL, 1.6)}
      ${T(80, 20.5, '12', INK, 6.5)}${T(62, 42.5, '4', INK, 7)}${T(98, 42.5, '3', TEAL, 7)}${T(50, 63.5, '2', TEAL, 7)}${T(74, 63.5, '2', TEAL, 7)}
      ${T(28, 30, 'mcd', INK, 8)}${T(130, 58, 'mcm', INK, 8)}`) },

    'ari-signos': { name: 'Números con Signo', art: plate('ari-signos', SKY, `
      ${L('M44 44H116', INK, 1)}${[0, 1, 2, 3, 4, 5, 6].map(i => L(`M${50 + i * 10} 41v6`, INK, .8)).join('')}${D(80, 44, 2.4)}${T(80, 57, '0', INK, 7)}${T(60, 57, '−2', SKY, 7)}${T(100, 57, '+2', INK, 7)}
      ${A(80, 30, 60, 30, SKY, 1.4)}${A(80, 22, 100, 22, INK, 1.1)}${T(28, 44, '−', SKY, 16)}${T(132, 44, '+', INK, 16)}`) },

    'ari-fracciones': { name: 'Fracciones', art: plate('ari-fracciones', ROSE, `
      ${F('M80 40L80 18A22 22 0 0 1 102 40Z', ROSE, .45)}${F('M80 40L102 40A22 22 0 0 1 80 62Z', ROSE, .45)}${F('M80 40L80 62A22 22 0 0 1 58 40Z', ROSE, .45)}
      ${C(80, 40, 22, INK, 1.2)}${L('M58 40H102M80 18V62', INK, .9)}${T(28, 36, '3', ROSE, 11)}${L('M20 40H36', INK, 1)}${T(28, 52, '4', INK, 11)}${T(131, 43, '= ¾', INK, 8)}`) },

    'ari-decimales': { name: 'Decimales', art: plate('ari-decimales', AMBER, `
      ${F('M56 16h14.4v48h-14.4z', AMBER, .4)}${F('M70.4 16h4.8v24h-4.8z', AMBER, .6)}${L('M56 16h48v48h-48z', INK, 1.1)}${L([1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `M${56 + i * 4.8} 16v48`).join(''), INK, .4)}
      ${D(63, 58, 1.6, AMBER)}${C(72.8, 28, 5, INK, .8)}${C(63, 58, 3.4, INK, .6)}${T(28, 44, '0.35', AMBER, 10)}${T(132, 34, '10⁻²', INK, 8)}${T(132, 54, '0.01', INK, 7)}`) },

    'ari-logaritmos': { name: 'Logaritmos desde Cero', art: plate('ari-logaritmos', VIOLET, `
      ${[[46, 58, 4], [60, 52, 10], [74, 42, 20], [88, 26, 36]].map(([x, y, h]) => F(`M${x} ${y}h10v${h > 36 ? 36 : h}h-10z`, VIOLET, .3) + L(`M${x} ${y}h10v${62 - y}h-10z`, INK, .9)).join('')}
      ${L('M44 62H114', INK, 1)}${T(51, 70, '1', INK, 5.5)}${T(65, 70, '2', INK, 5.5)}${T(79, 70, '3', INK, 5.5)}${T(93, 70, '4', INK, 5.5)}${T(28, 36, 'log', VIOLET, 11)}${T(132, 34, '2³ = 8', INK, 7)}${T(132, 52, '→ 3', VIOLET, 8)}`) },

    'ari-medidas': { name: 'Magnitudes y Medidas', art: plate('ari-medidas', TEAL, `
      ${L('M44 52h72v12h-72z', INK, 1.1)}${L([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `M${44 + i * 6} 52v${i % 2 ? 4 : 7}`).join(''), INK, .6)}
      ${C(66, 30, 14, INK, 1.2)}${L('M66 30V20M66 30l7 4', TEAL, 1.5)}${L('M92 20h18v18h-18zM92 20l6-5h18l-6 5M116 15v18l-6 5', TEAL, 1)}
      ${T(28, 42, 'm', TEAL, 11)}${T(132, 42, 'kg', INK, 10)}`) },

    'ari-problemas': { name: 'Problemas del Día a Día', art: plate('ari-problemas', LIME, `
      ${[[50, 30], [66, 46], [82, 22], [98, 42]].map(([x, y]) => F(`M${x} ${y}h12v${64 - y}h-12z`, LIME, .22) + L(`M${x} ${y}h12v${64 - y}h-12z`, INK, .9)).join('')}
      ${L('M44 64H116', INK, 1.1)}${L('M44 35H116', LIME, 1.4)}${L('M46 35h4M112 35h4', LIME, .6)}
      ${T(28, 30, 'x̄', LIME, 12)}${T(132, 32, 'Σ ÷ n', INK, 7)}${T(132, 52, '%', LIME, 10)}`) },

    potencias: { name: 'Exponentes y Radicales', art: plate('potencias', VIOLET, `
      ${[[48, .1], [24, .18], [12, .3], [6, .5]].map(([s, o]) => F(`M52 ${66 - s}h${s}v${s}h-${s}z`, VIOLET, o) + L(`M52 ${66 - s}h${s}v${s}h-${s}z`, s === 48 ? VIOLET : INK, s === 48 ? 1.3 : .8)).join('')}
      ${[[6, '1'], [12, '2'], [24, '4'], [48, '8']].map(([s, t]) => T(52 + s, 73, t, INK, 5.5)).join('')}
      ${T(128, 26, 'aⁿ', VIOLET, 11)}${L('M112 50l3-1.5l4 9l6-21h17', INK, 1.1)}${T(133, 52, 'x', INK, 7)}
      ${T(28, 30, '2⁰ = 1', INK, 6)}`) },

    progresiones: { name: 'Sucesiones y Series', art: plate('progresiones', SKY, `
      ${[['M56 16h24v48h-24z', .5], ['M80 16h24v24h-24z', .36], ['M80 40h12v24h-12z', .26], ['M92 40h12v12h-12z', .18], ['M92 52h6v12h-6z', .12], ['M98 52h6v6h-6z', .08]].map(([d, o]) => F(d, SKY, o) + L(d, INK, .8)).join('')}
      ${L('M56 16h48v48h-48z', SKY, 1.3)}
      ${T(68, 43, '½', INK, 8)}${T(92, 31, '¼', INK, 7)}${T(86, 55, '⅛', INK, 5.5)}
      ${T(30, 48, 'Σ', INK, 20)}${T(128, 44, '= 1', SKY, 9)}`) },

    polinomios: { name: 'Álgebra de Polinomios', art: plate('polinomios', AMBER, `
      ${F('M58 14h32v32h-32z', AMBER, .3)}${F('M90 14h20v32h-20zM58 46h32v20h-32z', AMBER, .12)}${F('M90 46h20v20h-20z', AMBER, .5)}
      ${L('M58 14h52v52h-52z', AMBER, 1.3)}${L('M90 14V66M58 46H110', INK, .9)}
      ${T(74, 33, 'a²', INK, 8)}${T(100, 59, 'b²', INK, 6.5)}${T(100, 33, 'ab', INK, 6)}${T(74, 59, 'ab', INK, 6)}
      ${T(74, 10, 'a', INK, 6)}${T(100, 10, 'b', INK, 6)}${T(52, 33, 'a', INK, 6)}${T(52, 59, 'b', INK, 6)}
      ${T(136, 44, '(a + b)²', AMBER, 7)}`) },

    cuadraticas: { name: 'Parábolas y Complejos', art: plate('cuadraticas', TEAL, `
      ${axes(40, 56, 26, 136, 8, 74)}
      ${Ld('M84 14V66')}
      ${L(fn(x => 56 - 38 * (1 - ((x - 84) / 24) ** 2), 56, 112), TEAL, 1.5)}
      ${D(84, 18, 2.2, TEAL)}${D(60, 56, 2)}${D(108, 56, 2)}
      ${T(93, 15, 'V', TEAL, 6.5)}${T(60, 65, 'x₁', INK, 5.5)}${T(108, 65, 'x₂', INK, 5.5)}
      ${T(136, 22, 'i² = −1', INK, 6)}`) },

    'grado-superior': { name: 'Raíces de Polinomios', art: plate('grado-superior', CORAL, `
      ${axes(80, 44, 24, 136, 8, 76)}
      ${L(fn(x => 44 - .00266 * (x - 52) * (x - 80) * (x - 112), 48, 116), CORAL, 1.5)}
      ${D(52, 44, 2.3, CORAL)}${D(80, 44, 2.3, CORAL)}${D(112, 44, 2.3, CORAL)}
      ${T(124, 16, 'P(x)', CORAL, 6.5)}${T(30, 30, 'P(r) = 0', INK, 6)}`) },

    racionales: { name: 'Fracciones Algebraicas', art: plate('racionales', VIOLET, `
      ${Ld('M80 6V74')}${Ld('M22 40H138')}
      ${L(fn(x => 40 - 120 / (x - 80), 84.5, 138), VIOLET, 1.5)}${L(fn(x => 40 - 120 / (x - 80), 22, 75.5), VIOLET, 1.5)}
      ${H(110, 36, 2.3, VIOLET)}
      ${T(86, 10, 'x = a', INK, 5.5, 'start')}${T(140, 47, 'y = b', INK, 5.5)}${T(30, 20, 'P / Q', INK, 7)}`) },

    'exp-log': { name: 'Crecimiento Exponencial', art: plate('exp-log', LIME, `
      ${axes(60, 60, 30, 142, 6, 74)}
      ${Ld('M44 76L112 8')}
      ${L(par(u => [60 + 12 * u, 60 - 12 * Math.exp(u)], -2.5, 1.5), LIME, 1.5)}
      ${L(par(u => [60 + 12 * Math.exp(u), 60 - 12 * u], -.9, 1.9), INK, 1.3)}
      ${D(60, 48, 2, LIME)}${D(72, 60, 2)}
      ${T(84, 12, 'eˣ', LIME, 7.5)}${T(130, 32, 'ln x', INK, 6.5)}${T(114, 18, 'y = x', INK, 5)}`) },

    // ---------- Trigonometría ----------
    ondas: { name: 'Funciones Periódicas', art: plate('ondas', SKY, `
      ${L('M38 40H146', INK, .7)}${L('M56 24V56', INK, .7)}
      ${C(56, 40, 13)}${L('M56 40L64.36 30.04', INK, 1.1)}${L('M61 40A5 5 0 0 0 59.21 36.17', INK, .8)}
      ${Ld('M64.36 30.04V40', SKY)}${Ld('M64.36 30.04H81.44', SKY)}
      ${L(fn(x => 40 - 13 * Math.sin((x - 72) / 68 * 2 * Math.PI), 72, 140), SKY, 1.5)}
      ${D(64.36, 30.04, 2, SKY)}${D(81.44, 30.04, 2, SKY)}
      ${T(65, 39.5, 'θ', INK, 4.5)}${T(132, 70, 'T = 2π', INK, 5.5)}`) },

    inversas: { name: 'Identidades y Triángulos', art: plate('inversas', AMBER, `
      ${Ld('M90 14V74')}${L('M34 48H100', INK, .7)}
      ${C(64, 48, 26)}${F('M64 48H85.3V33.09Z', AMBER, .2)}
      ${L('M64 48L90 29.8', INK, 1.2)}${L('M85.3 48V33.09', AMBER, 1.6)}${L('M64 48H85.3', INK, 1.2)}${L('M90 48V29.8', INK, 1.6)}
      ${L('M71 48A7 7 0 0 0 69.73 43.98', INK, .9)}${D(85.3, 33.09, 2, AMBER)}
      ${T(76, 45.5, 'θ', INK, 5.5)}${T(74.6, 54.5, 'cos θ', INK, 5)}${T(96, 41, 'tan θ', INK, 5, 'start')}
      ${T(128, 16, 'sen²θ + cos²θ = 1', AMBER, 5.5)}`) },

    polar: { name: 'El Plano Complejo', art: plate('polar', VIOLET, `
      ${[13, 26, 39].map(r => C(80, 40, r, INK, .5)).join('')}
      ${[0, 30, 60, 90, 120, 150].map(a => L(`M${r2(80 + 34 * Math.cos(rad(a)))} ${r2(40 - 34 * Math.sin(rad(a)))}L${r2(80 - 34 * Math.cos(rad(a)))} ${r2(40 + 34 * Math.sin(rad(a)))}`, INK, a % 90 ? .35 : .8)).join('')}
      ${F(par(t => [80 + 26 * Math.cos(rad(t)), 40 - 26 * Math.sin(rad(t))], 0, 360, 6) + 'Z', VIOLET, .16)}
      ${L(par(t => [80 + 26 * Math.cos(rad(t)), 40 - 26 * Math.sin(rad(t))], 0, 360, 6) + 'Z', VIOLET, 1.3)}
      ${L(`M80 40L${r2(80 + 26 * Math.cos(rad(60)))} ${r2(40 - 26 * Math.sin(rad(60)))}`, INK, 1.1)}
      ${[0, 60, 120, 180, 240, 300].map(a => D(80 + 26 * Math.cos(rad(a)), 40 - 26 * Math.sin(rad(a)), 2, VIOLET)).join('')}
      ${T(118, 37, 'Re', INK, 5)}${T(84, 9, 'Im', INK, 5, 'start')}${T(136, 70, 'z⁶ = 1', VIOLET, 6.5)}`) },

    // ---------- Cálculo ----------
    intervalos: { name: 'Intervalos y Distancias', art: plate('intervalos', SKY, `
      ${L('M18 46H142')}${[32, 44, 56, 68, 80, 92, 104, 116, 128].map(x => L(`M${x} 44V48`, INK, .8)).join('')}
      ${L('M56 46H104', SKY, 3)}${H(56, 46, 2.6, SKY)}${H(104, 46, 2.6, SKY)}
      ${A(80, 33, 58, 33, INK, .9)}${A(80, 33, 102, 33, INK, .9)}${D(80, 46, 1.6)}
      ${T(68, 29, 'r', INK, 6)}${T(92, 29, 'r', INK, 6)}${T(80, 57, 'c', INK, 6)}${T(80, 71, '|x − c| &lt; r', SKY, 7)}`) },

    funciones: { name: 'Lenguaje de Funciones', art: plate('funciones', ROSE, `
      <ellipse cx="56" cy="42" rx="12" ry="24" stroke="${INK}" stroke-width="1.1"/><ellipse cx="104" cy="42" rx="12" ry="24" stroke="${INK}" stroke-width="1.1"/>
      ${[[28, 26], [38, 42], [48, 42], [58, 58]].map(([y1, y2]) => A(59, y1, 99, y2, ROSE, .9) + D(56, y1, 1.8)).join('')}
      ${[26, 42, 58].map(y => D(104, y, 1.8, ROSE)).join('')}${D(108, 50, 1.4)}
      ${T(56, 14, 'A', INK, 6.5)}${T(104, 14, 'B', INK, 6.5)}${T(80, 20, 'f', ROSE, 9)}`) },

    limites: { name: 'Aproximación y Límite', art: plate('limites', TEAL, `
      ${axes(40, 66, 34, 142, 6, 70)}
      ${L(fn(x => 66 - (8 + 44 / (1 + Math.exp(-(x - 80) / 12))), 42, 85.8), TEAL, 1.5)}${L(fn(x => 66 - (8 + 44 / (1 + Math.exp(-(x - 80) / 12))), 90.2, 140), TEAL, 1.5)}
      ${Ld('M88 31V66')}${Ld('M40 28.92H85.8')}${H(88, 28.92, 2.3, TEAL)}
      ${A(66, 73, 82, 73, TEAL, .9)}${A(110, 73, 94, 73, TEAL, .9)}
      ${T(88, 77, 'a', INK, 5.5)}${T(34, 31, 'L', INK, 6.5)}${T(124, 30, 'x → a', INK, 6)}`) },

    derivada: { name: 'Razón de Cambio', art: plate('derivada', AMBER, `
      ${axes(36, 68, 30, 140, 6, 74)}
      ${L(fn(x => 66 - .0055 * (x - 30) ** 2, 36, 128), INK, 1.4)}
      ${L('M58 67.32L122 25.08', AMBER, 1.5)}${Ld('M90 46.2L118 23.41')}
      ${L('M98 40.92H110V33', INK, .8)}${D(90, 46.2, 2.3, AMBER)}${D(118, 23.41, 1.8)}
      ${T(104, 46, 'Δx', INK, 5)}${T(116, 38, 'Δy', INK, 5, 'start')}${T(136, 60, 'f′(x)', AMBER, 7)}`) },

    aplicaciones: { name: 'Optimización', art: plate('aplicaciones', CORAL, `
      ${L('M30 66H140', INK, .7)}
      ${L(fn(x => 64 - 42 * Math.exp(-(((x - 84) / 22) ** 2)), 34, 136), INK, 1.4)}
      ${L('M64 22H104', CORAL, 1.5)}${Ld('M84 22V66')}${D(84, 22, 2.4, CORAL)}
      ${T(84, 14, 'máx', CORAL, 6)}${T(128, 30, 'f′ = 0', INK, 6)}`) },

    // ---------- Geometría vectorial y analítica ----------
    sistemas: { name: 'Álgebra Matricial', art: plate('sistemas', SKY, `
      ${L('M30 60.5H140M61 6V74', INK, .5)}
      ${L('M32 66L132 14', INK, 1.4)}${L('M36 18L128 64', SKY, 1.4)}
      ${C(81.02, 40.51, 4.5, SKY, .8)}${D(81.02, 40.51, 2.2, SKY)}
      ${T(8, 16, 'x − 2y = −2', INK, 5.5, 'start')}${T(8, 25, 'x + 2y = 6', SKY, 5.5, 'start')}`) },

    determinantes: { name: 'Inversión y Determinante', art: plate('determinantes', VIOLET, `
      ${Ld('M58 62H74V46H58Z')}
      ${F('M58 62L94 54L108 20L72 28Z', VIOLET, .22)}${L('M94 54L108 20L72 28', VIOLET, 1.2)}
      ${A(58, 62, 94, 54)}${A(58, 62, 72, 28)}
      ${T(85, 44, 'det', VIOLET, 6.5)}${T(98, 62, 'u', INK, 6.5)}${T(66, 26, 'v', INK, 6.5)}`) },

    vectores: { name: 'Geometría Vectorial', art: plate('vectores', TEAL, `
      ${Ld('M46 62L68 34L108 18')}
      ${A(46, 62, 86, 46)}${A(86, 46, 108, 18)}${A(46, 62, 108, 18, TEAL, 1.5)}
      ${T(66, 61, 'u', INK, 6.5)}${T(102, 38, 'v', INK, 6.5)}${T(94, 13, 'u + v', TEAL, 6.5)}`) },

    productos: { name: 'Productos Vectoriales', art: plate('productos', ROSE, `
      ${L('M72 52L52 66M72 52H130', INK, .6)}${Ld('M72 52V8')}
      ${F('M72 52L100 58L118 44L90 38Z', ROSE, .2)}${L('M100 58L118 44L90 38', ROSE, .9)}
      ${A(72, 52, 100, 58)}${A(72, 52, 90, 38)}${A(72, 52, 68, 16, ROSE, 1.5)}
      ${T(102, 66, 'u', INK, 6.5)}${T(89, 34, 'v', INK, 6.5)}${T(54, 16, 'u × v', ROSE, 6.5)}`) },

    mecanica: { name: 'Fuerza, Trabajo y Momento', art: plate('mecanica', AMBER, `
      ${A(80, 42, 80, 14)}${A(80, 42, 108, 56, AMBER, 1.4)}${A(80, 42, 52, 56, AMBER, 1.4)}${D(80, 42, 2.6)}
      ${A(126, 64, 126, 51.4, INK, .8)}${A(126, 51.4, 138.6, 57.7, AMBER, .8)}${A(138.6, 57.7, 126, 64, AMBER, .8)}
      ${T(86, 18, 'F₁', INK, 6, 'start')}${T(110, 65, 'F₂', AMBER, 6)}${T(50, 65, 'F₃', AMBER, 6)}${T(132, 43, 'ΣF = 0', INK, 5.5)}`) },

    conicas: { name: 'Secciones Cónicas', art: plate('conicas', SKY, `
      <ellipse cx="80" cy="40" rx="34" ry="22" stroke="${INK}" stroke-width="1.3"/>
      ${Ld('M40 40H120')}${L('M54.08 40L97 20.95L105.92 40', SKY, 1.1)}
      ${D(54.08, 40, 2.2, SKY)}${D(105.92, 40, 2.2, SKY)}${D(97, 20.95, 2)}
      ${T(54, 49, 'F₁', INK, 5.5)}${T(106, 49, 'F₂', INK, 5.5)}${T(80, 74, 'd₁ + d₂ = 2a', SKY, 6)}`) },

    // ---------- Física ----------
    cinematica: { name: 'Movimiento en el Plano', art: plate('cinematica', LIME, `
      ${L('M30 62H130', INK, .7)}
      ${Ld(fn(x => 62 - 40 * (1 - ((x - 80) / 40) ** 2), 40, 120))}
      ${A(50, 44.5, 58, 32.5, LIME, 1.3)}${A(80, 22, 88, 22, LIME, 1.3)}${A(110, 44.5, 118, 56.5, LIME, 1.3)}
      ${D(50, 44.5, 2)}${D(80, 22, 2)}${D(110, 44.5, 2)}
      ${A(136, 22, 136, 38, INK, .9)}${T(141, 33, 'g', INK, 6, 'start')}${T(63, 32, 'v', LIME, 6.5)}`) },

    dinamica: { name: 'Leyes de Newton', art: plate('dinamica', CORAL, `
      ${L('M34 66H126V22Z', INK, 1.1)}${L('M46 66A12 12 0 0 0 44.82 60.81', INK, .9)}
      <g transform="translate(86 41.13) rotate(-25.6)"><rect x="-8" y="-16" width="16" height="16" fill="#07080F" stroke="${INK}" stroke-width="1.2"/></g>
      ${A(82.54, 33.91, 82.54, 60, CORAL, 1.4)}${A(82.54, 33.91, 73.04, 14.07)}${A(82.54, 33.91, 96.97, 27, INK, .9)}
      ${T(89, 61, 'mg', CORAL, 5.5, 'start')}${T(68, 12, 'N', INK, 6)}${T(101, 24, 'f', INK, 5.5)}${T(53, 63, 'α', INK, 5)}${T(138, 14, 'F = ma', CORAL, 6.5)}`) },

    // ---------- Cálculo integral ----------
    integral: { name: 'Acumulación y Área', art: plate('integral', TEAL, `
      ${axes(44, 66, 36, 140, 8, 72)}
      ${[48, 56, 64, 72, 80, 88, 96, 104].map(x => { const y = 66 - (14 + 30 * Math.sin((x + 4 - 44) / 72 * Math.PI)); return F(`M${x} 66V${r2(y)}H${x + 8}V66Z`, TEAL, .25) + L(`M${x} 66V${r2(y)}H${x + 8}V66`, TEAL, .7); }).join('')}
      ${L(fn(x => 66 - (14 + 30 * Math.sin((x - 44) / 72 * Math.PI)), 44, 116), INK, 1.5)}
      ${T(48, 74, 'a', INK, 5.5)}${T(112, 74, 'b', INK, 5.5)}${T(28, 40, '∫', INK, 18)}`) },
    // La función área: lo acumulado desde a hasta x crece al ritmo de la altura f(x).
    'int-tfc': { name: 'El Teorema Fundamental', art: plate('int-tfc', TEAL, `
      ${axes(44, 66, 36, 140, 8, 72)}
      ${F(`M48 66${fn(x => 66 - (18 + 22 * Math.sin((x - 44) / 30)), 48, 96).replace(/^M/, 'L')}L96 66Z`, TEAL, .25)}
      ${L(fn(x => 66 - (18 + 22 * Math.sin((x - 44) / 30)), 44, 118), INK, 1.5)}
      ${L(`M96 66V${r2(66 - (18 + 22 * Math.sin(52 / 30)))}`, TEAL, 1.4)}
      ${T(48, 74, 'a', INK, 5.5)}${T(96, 74, 'x', TEAL, 5.5)}${T(70, 58, 'A(x)', INK, 5.5)}${T(128, 22, "A′ = f", TEAL, 6.5)}`) },

    // Partes: el rectángulo uv partido por la curva en ∫v du y ∫u dv.
    'int-tecnicas': { name: 'Técnicas de Integración', art: plate('int-tecnicas', TEAL, `
      ${axes(44, 68, 40, 124, 10, 72)}
      ${F(`M52 68${fn(x => 68 - 6 - 46 * ((x - 52) / 56) ** 1.6, 52, 108).replace(/^M/, 'L')}L108 68Z`, TEAL, .25)}
      ${F(`M44 62${fn(x => 68 - 6 - 46 * ((x - 52) / 56) ** 1.6, 52, 108).replace(/^M/, 'L')}L44 16Z`, INK, .1)}
      ${L(fn(x => 68 - 6 - 46 * ((x - 52) / 56) ** 1.6, 52, 108), INK, 1.5)}
      ${Ld('M108 68V16H44')}
      ${T(84, 60, '∫v du', TEAL, 5.5)}${T(62, 28, '∫u dv', INK, 5.5)}${T(130, 14, 'uv', TEAL, 7)}`) },
    // Impropias: el área que se alarga sin fin bajo 1/x² y se queda finita.
    'int-impropias': { name: 'Integrales Impropias', art: plate('int-impropias', TEAL, `
      ${axes(40, 66, 36, 150, 6, 70)}
      ${F(`M54 66${fn(x => 66 - 30000 / ((x - 26) ** 2), 54, 150).replace(/^M/, 'L')}L150 66Z`, TEAL, .25)}
      ${L(fn(x => 66 - 30000 / ((x - 26) ** 2), 50, 150), INK, 1.5)}
      ${Ld('M54 66V12')}${A(118, 56, 146, 56, TEAL, 1)}
      ${T(54, 74, '1', INK, 5.5)}${T(130, 50, '→ ∞', TEAL, 6)}${T(96, 26, 'área finita', INK, 6)}`) },
    // Volúmenes: la curva gira alrededor del eje y deja discos.
    'int-volumen': { name: 'Áreas y Sólidos', art: plate('int-volumen', TEAL, `
      ${Ld('M34 42H136')}
      ${L(fn(x => 42 - (6 + 22 * Math.sqrt((x - 44) / 72)), 44, 116), INK, 1.5)}
      ${L(fn(x => 42 + (6 + 22 * Math.sqrt((x - 44) / 72)), 44, 116), INK, 1.1)}
      ${[56, 72, 88, 104].map(x => { const r = 6 + 22 * Math.sqrt((x - 44) / 72); return `<ellipse cx="${x}" cy="42" rx="${r2(r * .28)}" ry="${r2(r)}" stroke="${TEAL}" stroke-width="1" fill="${TEAL}" fill-opacity=".14"/>`; }).join('')}
      ${A(128, 22, 128, 32, TEAL, .9)}${T(130, 16, 'πR²', TEAL, 6.5)}${T(80, 74, 'V = ∫ A(x) dx', INK, 6)}`) },
    // Polares: una rosa de tres pétalos y un sector de ángulo dθ.
    'int-curvas': { name: 'Paramétricas y Polares', art: plate('int-curvas', TEAL, `
      ${Ld('M40 42H120M80 6V78')}
      ${L(par(t => [80 + 32 * Math.cos(3 * t) * Math.cos(t), 42 - 32 * Math.cos(3 * t) * Math.sin(t)], 0, Math.PI, 120), INK, 1.4)}
      ${F(`M80 42L${r2(80 + 32 * Math.cos(.12))} ${r2(42 - 32 * Math.sin(.12) * Math.cos(.36))}L${r2(80 + 30 * Math.cos(.3) * Math.cos(.9))} ${r2(42 - 30 * Math.cos(.9) * Math.sin(.3))}Z`, TEAL, .35)}
      ${T(132, 20, '½∫r² dθ', TEAL, 6.5)}${T(46, 74, 'r = cos 3θ', INK, 5.5, 'start')}`) },
    // Física: un resorte que se estira y la fuerza kx que crece.
    'int-fisica': { name: 'Trabajo, Presión y Masa', art: plate('int-fisica', TEAL, `
      ${L('M40 20V44', INK, 1.2)}
      ${L('M40 32' + Array.from({ length: 9 }, (_, i) => `L${44 + i * 5} ${i % 2 ? 26 : 38}`).join('') + 'L92 32', TEAL, 1.1)}
      ${L('M92 24H104V40H92Z', INK, 1.2)}${A(104, 32, 120, 32, CORAL, 1.2)}${T(126, 30, 'F', CORAL, 6)}
      ${axes(48, 70, 44, 124, 48, 72)}${F('M48 70L112 52V70Z', TEAL, .25)}${L('M48 70L112 52', INK, 1.3)}
      ${T(80, 78, 'W = ∫ kx dx', INK, 5.5)}`) },
    // Sucesiones: puntos aₙ que se acercan a su límite dentro de la banda.
    'int-sucesiones': { name: 'Sucesiones', art: plate('int-sucesiones', TEAL, `
      ${axes(40, 70, 36, 140, 8, 72)}
      ${F('M40 30H136V38H40Z', TEAL, .14)}${Ld('M40 34H136', TEAL)}
      ${Array.from({ length: 12 }, (_, i) => D(48 + i * 7.6, 34 + 26 * (i % 2 ? -1 : 1) * 0.72 ** i, 1.6, i > 5 ? TEAL : INK)).join('')}
      ${T(142, 36, 'L', TEAL, 7)}${T(70, 18, 'aₙ → L', INK, 6)}`) },
    // Series: la pila de sumas parciales que sube hacia 1 (½ + ¼ + ⅛ …).
    'int-series': { name: 'Series y Convergencia', art: plate('int-series', TEAL, `
      ${L('M44 70H116', INK, .8)}${Ld('M40 14H120', TEAL)}
      ${[0, 1, 2, 3, 4, 5].map(i => { const y0 = 70 - 56 * (1 - .5 ** i), y1 = 70 - 56 * (1 - .5 ** (i + 1)); return F(`M${48 + i * 11} 70V${r2(y1)}H${56 + i * 11}V70Z`, TEAL, .16 + i * .05) + L(`M${48 + i * 11} ${r2(y0)}V${r2(y1)}H${56 + i * 11}`, INK, .9); }).join('')}
      ${T(126, 16, '1', TEAL, 7)}${T(80, 8, 'Σ 1/2ⁿ', INK, 6)}`) },
    // Taylor: polinomios que se pegan cada vez más a sen x cerca de 0.
    'int-taylor': { name: 'Series de Taylor', art: plate('int-taylor', TEAL, `
      ${axes(80, 42, 36, 124, 6, 78)}
      ${L(fn(x => 42 - 24 * Math.sin((x - 80) / 14), 36, 124), INK, 1.6)}
      ${L(fn(x => 42 - 24 * ((x - 80) / 14), 62, 98), TEAL, .9)}
      ${L(fn(x => { const t = (x - 80) / 14; return 42 - 24 * (t - t ** 3 / 6); }, 48, 112), TEAL, .9)}
      ${L(fn(x => { const t = (x - 80) / 14; return 42 - 24 * (t - t ** 3 / 6 + t ** 5 / 120); }, 40, 120), TEAL, 1.1)}
      ${T(132, 16, 'Tₙ(x)', TEAL, 6.5)}${T(44, 74, 'sen x', INK, 5.5, 'start')}`) },

    // ---------- Álgebra lineal ----------
    lineal: { name: 'Transformaciones Lineales', art: plate('lineal', VIOLET, `
      ${Ld('M30 42H130M80 6V76')}
      ${[-3, -2, -1, 0, 1, 2, 3].map(a => L(`M${r2(80 + 16 * a - 16)} ${r2(42 - 4 * a + 32)}L${r2(80 + 16 * a + 16)} ${r2(42 - 4 * a - 32)}`, VIOLET, .55)).join('')}
      ${[-2, -1, 0, 1, 2].map(b => L(`M${r2(80 - 48 + 8 * b)} ${r2(42 + 12 - 16 * b)}L${r2(80 + 48 + 8 * b)} ${r2(42 - 12 - 16 * b)}`, VIOLET, .55)).join('')}
      ${F('M80 42L96 38L104 22L88 26Z', VIOLET, .28)}
      ${A(80, 42, 96, 38, INK, 1.5)}${A(80, 42, 88, 26, VIOLET, 1.5)}
      ${T(100, 46, 'T(e₁)', INK, 5.5, 'start')}${T(84, 20, 'T(e₂)', VIOLET, 5.5)}`) },

    // Álgebra Lineal (spec 2026-12-07-curso-algebra-lineal): una lámina por mundo.
    'lin-vectores': { name: 'Vectores en ℝⁿ', art: plate('lin-vectores', SKY, `
      ${Ld('M30 66H130M50 6V76')}
      ${Ld('M98 54L110 22', INK, .7)}${Ld('M62 34L110 22', INK, .7)}
      ${A(50, 66, 98, 54, INK, 1.4)}${A(50, 66, 62, 34, INK, 1.4)}${A(50, 66, 110, 22, SKY, 1.6)}
      ${T(98, 64, 'u', INK, 7)}${T(56, 30, 'v', INK, 7)}${T(116, 18, 'u + v', SKY, 6.5, 'start')}`) },
    'lin-sistemas': { name: 'Sistemas Lineales', art: plate('lin-sistemas', SKY, `
      ${L('M48 14H44V66H48M112 14H116V66H112', INK, 1)}${L('M98 16V64', INK, .6)}
      ${[0, 1, 2].map(i => [0, 1, 2, 3].map(j => (j < i ? T(56 + j * 14, 28 + i * 16, '0', INK, 6) : j === i ? C(56 + j * 14, 26 + i * 16, 4, SKY, 1.1) + T(56 + j * 14, 28 + i * 16, '1', SKY, 6) : T(56 + j * 14, 28 + i * 16, '•', INK, 6))).join('') + T(106, 28 + i * 16, '•', INK, 6)).join('')}
      ${L('M49 34H63V50H77V66', SKY, 1.1)}${T(80, 76, '[A | b]', INK, 5.5)}`) },
    'lin-matrices': { name: 'Álgebra de Matrices', art: plate('lin-matrices', SKY, `
      ${L('M38 22H35V58H38M66 22H69V58H66', INK, .9)}${L('M80 22H77V58H80M108 22H111V58H108', INK, .9)}
      ${F('M37 26H67V36H37Z', SKY, .3)}${F('M86 24H96V56H86Z', SKY, .3)}
      ${[0, 1, 2].map(i => [0, 1, 2].map(j => D(43 + j * 9, 31 + i * 11, 1.3, INK) + D(85 + j * 9, 29 + i * 11, 1.3, INK)).join('')).join('')}
      ${T(73, 44, '·', INK, 9)}${L('M114 40H122', INK, .8)}${C(130, 40, 4.5, SKY, 1.1)}${D(130, 40, 2, SKY)}${T(91, 70, 'AB', INK, 6)}`) },
    'lin-determinantes': { name: 'Determinantes', art: plate('lin-determinantes', SKY, `
      ${F('M56 62L92 56L104 30L68 36Z', SKY, .18)}${F('M68 36L104 30L112 14L76 20Z', SKY, .3)}${F('M92 56L104 30L112 14L100 40Z', SKY, .12)}
      ${L('M56 62L92 56L100 40L112 14L76 20L68 36Z', SKY, 1)}${L('M68 36L104 30L92 56M104 30L112 14', SKY, .7)}
      ${Ld('M56 62L64 46L100 40M64 46L76 20', INK, .6)}
      ${A(56, 62, 92, 56)}${A(56, 62, 68, 36)}${A(56, 62, 64, 46)}${T(40, 30, 'det', INK, 7)}`) },
    'lin-espacios': { name: 'Espacios Vectoriales', art: plate('lin-espacios', SKY, `
      ${F('M36 54L84 66L124 34L76 22Z', SKY, .2)}${L('M36 54L84 66L124 34L76 22Z', SKY, .9)}
      ${Ld('M80 44V8', INK, .7)}${A(80, 44, 104, 48, INK, 1.3)}${A(80, 44, 92, 30, INK, 1.3)}${A(80, 44, 66, 56, SKY, 1.3)}
      ${D(80, 44, 1.8, INK)}${T(118, 56, 'W', SKY, 8)}${T(58, 18, 'V', INK, 8)}`) },
    'lin-bases': { name: 'Base y Dimensión', art: plate('lin-bases', SKY, `
      ${[-2, -1, 0, 1, 2].map(k => L(`M${r2(80 + k * 16 - 24)} ${r2(40 + k * 4 + 30)}L${r2(80 + k * 16 + 24)} ${r2(40 + k * 4 - 30)}`, INK, .45) + L(`M${r2(80 - 40 + k * 8)} ${r2(40 - 10 - k * 15)}L${r2(80 + 40 + k * 8)} ${r2(40 + 10 - k * 15)}`, INK, .45)).join('')}
      ${A(80, 40, 96, 44, SKY, 1.5)}${A(80, 40, 88, 25, SKY, 1.5)}${D(112, 33, 2.2, INK)}
      ${Ld('M80 40L112 33', INK, .7)}${T(100, 52, 'b₁', SKY, 6)}${T(84, 21, 'b₂', SKY, 6)}${T(118, 30, '[x]_B', INK, 5.5, 'start')}`) },
    'lin-propios': { name: 'Valores y Vectores Propios', art: plate('lin-propios', SKY, `
      ${Ld('M36 66L124 14', SKY, .7)}${Ld('M40 22L120 58', INK, .5)}
      ${A(80, 40, 120, 16.4, SKY, 1.6)}${A(80, 40, 96, 30.6, INK, 1.4)}
      ${A(80, 40, 68, 22, INK, .9)}${A(80, 40, 58, 22, INK, .7)}
      ${T(98, 38, 'v', INK, 7)}${T(124, 26, 'Av = λv', SKY, 6, 'start')}`) },
    'lin-ortogonal': { name: 'Ortogonalidad', art: plate('lin-ortogonal', SKY, `
      ${L('M34 62L128 30', INK, .9)}${A(50, 56.5, 98, 18)}${A(50, 56.5, 93, 41.8, SKY, 1.6)}
      ${Ld('M98 18L93 41.8', INK, .8)}${L('M88.2 43.4L89.2 38.7L94 37', INK, .7)}
      ${T(90, 14, 'v', INK, 7)}${T(84, 54, 'proy', SKY, 6)}${T(128, 24, 'W', INK, 7)}`) },
    'lin-espectral': { name: 'Diagonalización Ortogonal', art: plate('lin-espectral', SKY, `
      ${Ld('M38 64L122 16M58 10L102 70', INK, .6)}
      ${L(par(t => [80 + 34 * Math.cos(t) * 0.866 - 14 * Math.sin(t) * 0.5, 40 - 34 * Math.cos(t) * 0.5 - 14 * Math.sin(t) * 0.866], 0, 2 * Math.PI, 64), SKY, 1.4)}
      ${A(80, 40, 106, 25, SKY, 1.3)}${A(80, 40, 87, 52, SKY, 1.3)}
      ${T(110, 22, 'q₁', SKY, 6, 'start')}${T(90, 62, 'q₂', SKY, 6, 'start')}${T(24, 72, 'xᵀAx', INK, 6, 'start')}`) },

    // ---------- Preuniversitario UdeA · Razonamiento lógico ----------
    'pu-cuentas': { name: 'Las Cuatro Cuentas', art: plate('pu-cuentas', TEAL, `
      ${[0, 1, 2].map(i => [0, 1, 2, 3].map(j => L(`M${46 + j * 8} ${22 + i * 8}h6v6h-6z`, i === 2 ? TEAL : INK, .8)).join('')).join('')}
      ${F('M46 38h30v6h-30z', TEAL, .3)}${T(61, 56, '3 × 4', INK, 6.5)}
      ${T(100, 28, '47', INK, 9)}${T(100, 41, '+ 38', INK, 9)}${L('M88 46h24', INK, .9)}${T(101, 58, '85', TEAL, 10)}
      ${C(92, 15, 4.5, TEAL, .9)}${T(92, 17.5, '1', TEAL, 6)}
      ${T(28, 40, '÷', TEAL, 13)}${T(132, 40, '0.5', INK, 9)}${A(60, 68, 100, 68, TEAL, .9)}`) },
    'pu-calculo': { name: 'Cálculo Mental', art: plate('pu-calculo', TEAL, `
      ${L('M50 22h60M50 58h60', INK, .8)}${T(80, 34, '8 − 2·(5 − 7)²', INK, 8)}
      ${A(80, 40, 80, 48, TEAL, 1)}${T(80, 55, '= 0', TEAL, 9)}
      ${C(44, 40, 6, INK, .8, true)}${T(44, 42.5, '÷', INK, 7)}${C(116, 40, 6, INK, .8, true)}${T(116, 42.5, '×', INK, 7)}
      ${T(26, 72, '¼ = 0.25', INK, 5.5)}${T(134, 72, '25 %', TEAL, 6)}`) },
    'pu-geometria': { name: 'Geometría Plana y Sólida', art: plate('pu-geometria', TEAL, `
      ${F('M50 60H96V24Z', TEAL, .2)}${L('M50 60H96V24Z')}${L('M90 60v-6h6', INK, .8)}
      ${T(73, 68, 'a', INK, 6.5)}${T(102, 44, 'b', INK, 6.5)}${T(68, 38, 'c', TEAL, 7)}
      ${C(118, 30, 10, INK, .9)}${L('M118 30h10', TEAL, 1)}${D(118, 30, 1.2)}${T(124, 27, 'r', TEAL, 5.5)}
      ${T(30, 24, 'c² = a² + b²', INK, 5.5)}`) },
    'pu-orden': { name: 'Acertijos de Orden', art: plate('pu-orden', TEAL, `
      ${[0, 1, 2, 3, 4].map(i => L(`M${46 + i * 14} 30h12v14h-12z`, i === 2 ? TEAL : INK, i === 2 ? 1.3 : .8) + T(52 + i * 14, 52, i + 1, INK, 5)).join('')}
      ${D(52, 37, 2, TEAL)}${D(66, 37, 2)}${D(94, 37, 2)}${H(108, 37, 2.2, TEAL)}
      ${A(66, 24, 52, 24, TEAL, .9)}${T(80, 20, 'antes de…', INK, 5.5)}
      ${T(80, 66, '¿tiene que · podría · no puede?', INK, 4.8)}`) },
    'pu-proporcion': { name: 'Proporcionalidad', art: plate('pu-proporcion', TEAL, `
      ${F('M48 58h20v-10h-20z', TEAL, .35)}${F('M70 58h30v-15h-30z', TEAL, .35)}${L('M48 58h20v-10h-20zM70 58h30v-15h-30z')}
      ${T(58, 66, '2', INK, 6)}${T(85, 66, '3', INK, 6)}
      ${T(110, 30, '× 1.19', TEAL, 7)}${T(52, 30, 'a : b', INK, 7)}${A(66, 28, 98, 28, INK, .8)}
      ${T(124, 56, '%', TEAL, 12)}`) },
    'pu-conteo': { name: 'Conteo y Combinatoria', art: plate('pu-conteo', TEAL, `
      ${D(56, 40, 2.2, TEAL)}${[24, 40, 56].map(y => L(`M56 40L80 ${y}`, INK, .9) + D(80, y, 1.8)).join('')}
      ${[24, 40, 56].map(y => [-5, 5].map(d => L(`M80 ${y}L104 ${y + d}`, INK, .6) + D(104, y + d, 1.4, TEAL)).join('')).join('')}
      ${T(80, 70, '3 · 2 = 6', TEAL, 7)}${T(126, 30, 'n!', INK, 9)}${T(30, 30, 'C(n, k)', INK, 6)}`) },
    'pu-espacial': { name: 'Razonamiento Espacial', art: plate('pu-espacial', TEAL, `
      ${F('M66 34l14-8 14 8-14 8z', TEAL, .3)}${L('M66 34l14-8 14 8-14 8zM66 34v18l14 8 14-8V34M80 42v18')}
      ${Ld('M66 52l14-8 14 8M80 26v18')}
      ${L('M106 30h8v8h-8zM114 30h8v8h-8zM114 22h8v8h-8zM114 38h8v8h-8z', INK, .7)}${T(118, 56, 'desarrollo', INK, 4.5)}
      ${L('M40 26v28', TEAL, .8)}${T(34, 34, 'F', INK, 9)}${L('M48 26v10M48 26h-5M48 30.5h-4', TEAL, 1.1)}`) },
    'pu-secuencias': { name: 'Secuencias y Patrones', art: plate('pu-secuencias', TEAL, `
      ${[3, 4, 7, 11, 18].map((v, i) => C(46 + i * 17, 40, 6, i === 4 ? TEAL : INK, .9) + T(46 + i * 17, 42.5, v, i === 4 ? TEAL : INK, 6)).join('')}
      ${T(80, 58, 'a + b', TEAL, 5)}
      ${L('M50 33q4-6 8 0M67 33q4-6 8 0M84 33q4-6 8 0M101 33q4-6 8 0', INK, .7)}
      ${T(134, 22, 'n mod 7', INK, 5.5)}`) },
    'pu-codigos': { name: 'Códigos y Claves', art: plate('pu-codigos', TEAL, `
      ${C(80, 40, 22, INK, 1)}${C(80, 40, 14, TEAL, 1)}
      ${['A', 'B', 'C', 'D', 'E', 'F'].map((ch, i) => { const a = rad(i * 60 - 90); return T(80 + 18.5 * Math.cos(a), 42 + 18.5 * Math.sin(a), ch, INK, 5); }).join('')}
      ${['C', 'D', 'E', 'F', 'G', 'H'].map((ch, i) => { const a = rad(i * 60 - 90); return T(80 + 9 * Math.cos(a), 42 + 9 * Math.sin(a), ch, TEAL, 4.5); }).join('')}
      ${L('M80 18v8M80 54v8', TEAL, 1)}${L('M58 40h-6M108 40h-6', INK, .8)}${D(80, 40, 1.6, TEAL)}${L('M120 26h20M120 34h14', INK, .7)}${T(130, 46, 'SOL → VRO', INK, 5)}${T(30, 54, '+2', TEAL, 8)}`) },
    'pu-graficas': { name: 'Tablas y Gráficas', art: plate('pu-graficas', TEAL, `
      ${axes(50, 60, 46, 114, 20, 60)}
      ${[[56, 20], [68, 30], [80, 14], [92, 24]].map(([x, h]) => F(`M${x} 60h8v-${h}h-8z`, TEAL, .35) + L(`M${x} 60h8v-${h}h-8z`, TEAL, .9)).join('')}
      ${L('M100 46L106 34L112 38', INK, 1)}${D(106, 34, 1.6)}
      ${C(128, 34, 10, INK, .9)}${F('M128 34V24A10 10 0 0 1 137.5 37.1Z', TEAL, .45)}`) },
    'pu-logica': { name: 'Lógica Proposicional', art: plate('pu-logica', TEAL, `
      ${L('M48 24h64v32H48zM48 32h64M80 24v32M48 40h64M48 48h64', INK, .7)}
      ${T(64, 30, 'p → q', TEAL, 5)}${T(96, 30, 'valor', INK, 5)}
      ${[['V V', 'V'], ['V F', 'F'], ['F V', 'V']].map(([a, b], i) => T(64, 38 + i * 8, a, INK, 5) + T(96, 38 + i * 8, b, b === 'F' ? TEAL : INK, 5)).join('')}
      ${T(30, 66, '¬(p ∧ q)', INK, 5.5)}${T(132, 66, '¬p ∨ ¬q', TEAL, 5.5)}${D(112, 52, 1.6, TEAL)}${C(136, 30, 6, TEAL, .9)}${Ld('M44 60h72')}${D(48, 52, 1.2)}${D(48, 44, 1.2)}${L('M133 30l2 3 4-6', TEAL, 1)}`) },
    'pu-operadores': { name: 'Operadores Definidos', art: plate('pu-operadores', TEAL, `
      ${L('M60 28h40v24H60z', INK, 1)}${T(80, 44, '★', TEAL, 13)}
      ${A(40, 34, 58, 34, INK, .9)}${A(40, 46, 58, 46, INK, .9)}${T(34, 36, 'a', INK, 7)}${T(34, 48, 'b', INK, 7)}
      ${A(102, 40, 120, 40, TEAL, 1)}${T(136, 42, '2a − b', TEAL, 6)}
      ${T(80, 66, 'a ★ b = 2a − b', INK, 5.5)}`) },
    'pu-aritmetica': { name: 'Aritmética y Promedios', art: plate('pu-aritmetica', TEAL, `
      ${L('M46 50h72', INK, .9)}
      ${[3, 7, 7, 8, 10].map((v, i) => D(46 + v * 7, 46 - i % 2 * 6, 2, i === 2 ? TEAL : INK)).join('')}
      ${L('M95 32V54', TEAL, 1.2)}${T(95, 28, 'x̄ = 7', TEAL, 6)}
      ${F('M50 62h18v-6h-18z', INK, .3)}${F('M70 62h12v-6h-12z', TEAL, .4)}${T(100, 61, '⅓ · ¼', INK, 5.5)}`) },
    'pu-ecuaciones': { name: 'Ecuaciones con Contexto', art: plate('pu-ecuaciones', TEAL, `
      ${L('M80 22v30M54 30h52', INK, 1.1)}${L('M80 52l-6 6h12z', INK, .9)}
      ${L('M54 30l-8 12h16zM106 30l-8 12h16z', INK, .8)}
      ${T(54, 40, 'x + y', TEAL, 5)}${T(106, 40, '10', TEAL, 5)}
      ${T(80, 70, 'x − y = 2', TEAL, 7)}${T(28, 22, 'x = 6', INK, 5)}${D(54, 30, 1.6, TEAL)}${D(106, 30, 1.6, TEAL)}${Ld('M40 62h80')}`) },
    'pu-conjuntos': { name: 'Conjuntos y Encuestas', art: plate('pu-conjuntos', TEAL, `
      ${F('M80 26.8A15 15 0 0 1 80 49.2A15 15 0 0 1 80 26.8Z', TEAL, .4)}
      ${C(70, 38, 15)}${C(90, 38, 15)}${L('M44 18h72v44H44z', INK, .6)}
      ${T(62, 41, 'A', INK, 6)}${T(80, 41, '∩', TEAL, 6)}${T(98, 41, 'B', INK, 6)}${T(52, 58, 'U', INK, 5.5)}
      ${T(136, 30, 'n(A ∪ B)', INK, 5.5)}${D(60, 46, 1.2)}${D(98, 46, 1.2)}${Ld('M118 36h-10')}`) },
    'pu-numeros': { name: 'Teoría de Números', art: plate('pu-numeros', TEAL, `
      ${T(80, 26, '360', INK, 9)}${L('M80 30L68 40M80 30L92 40', INK, .9)}
      ${T(66, 46, '36', INK, 7)}${T(94, 46, '10', INK, 7)}${L('M66 50l-6 8M66 50l6 8M94 50l-5 8M94 50l5 8', INK, .7)}
      ${T(60, 64, '6', TEAL, 5.5)}${T(72, 64, '6', TEAL, 5.5)}${T(89, 64, '2', TEAL, 5.5)}${T(99, 64, '5', TEAL, 5.5)}
      ${T(132, 34, 'MCD', INK, 5.5)}${T(30, 34, 'MCM', INK, 5.5)}${D(80, 30, 1.4, TEAL)}${C(132, 46, 5, TEAL, .8)}${C(30, 46, 5, INK, .8, true)}${Ld('M46 70h68')}`) },
    'pu-probabilidad': { name: 'Azar y Probabilidad', art: plate('pu-probabilidad', TEAL, `
      ${L('M52 30h22v22H52z', INK, 1)}${D(57, 35, 1.6)}${D(63, 41, 1.6)}${D(69, 47, 1.6)}
      ${L('M86 30h22v22H86z', TEAL, 1)}${D(91, 35, 1.6, TEAL)}${D(103, 35, 1.6, TEAL)}${D(91, 47, 1.6, TEAL)}${D(103, 47, 1.6, TEAL)}
      ${T(80, 68, 'P = 6 / 36', TEAL, 6.5)}${T(80, 20, 'favorables / posibles', INK, 4.8)}`) },

    // ---------- Preuniversitario UdeA · Comprensión lectora ----------
    'pu-oracion': { name: 'La Oración y sus Signos', art: plate('pu-oracion', TEAL, `
      ${T(58, 34, 'Ana', INK, 8)}${T(84, 34, 'riega', TEAL, 8)}${T(108, 34, 'solo', INK, 6)}
      ${L('M48 40h20', INK, .8)}${L('M72 40h24', TEAL, 1.8)}${Ld('M100 40h18')}
      ${A(58, 54, 58, 44, INK, .8)}${T(58, 62, 'quién', INK, 4.8)}${A(84, 54, 84, 44, TEAL, .8)}${T(84, 62, 'qué hace', TEAL, 4.8)}
      ${C(112, 56, 7, TEAL, 1)}${T(112, 59, ',', TEAL, 10)}${T(30, 36, '¿ ?', INK, 7)}${D(122, 33, 1.8, TEAL)}${T(136, 62, 'no · ni', INK, 5)}`) },
    'pu-estrategias': { name: 'Estrategias de Lectura', art: plate('pu-estrategias', TEAL, `
      ${L('M56 18h48v46H56z', INK, 1)}${L('M62 26h24', TEAL, 1.5)}
      ${[34, 40, 46, 52].map(y => L(`M62 ${y}h36`, INK, .6)).join('')}
      ${F('M60 37h40v6H60z', TEAL, .3)}${A(112, 40, 104, 40, TEAL, 1)}${T(126, 42, 'idea', TEAL, 5.5)}
      ${T(32, 26, '15 min', INK, 5.5)}${C(32, 40, 7, INK, .8)}${L('M32 40v-4M32 40l3 2', INK, .8)}`) },
    'pu-tipos': { name: 'Tipos de Texto', art: plate('pu-tipos', TEAL, `
      ${[[46, 'narra'], [66, 'describe'], [86, 'explica'], [106, 'argumenta']].map(([x, t], i) => L(`M${x} 22h14v34h-14z`, i === 3 ? TEAL : INK, i === 3 ? 1.2 : .8) + L(`M${x + 3} 30h8M${x + 3} 36h8M${x + 3} 42h6`, INK, .5) + T(x + 7, 64, t, i === 3 ? TEAL : INK, 3.8)).join('')}
      ${T(80, 16, 'tesis → argumentos', INK, 4.8)}`) },
    'pu-explicita': { name: 'Información Explícita', art: plate('pu-explicita', TEAL, `
      ${[24, 31, 38, 45, 52].map(y => L(`M46 ${y}h56`, INK, .6)).join('')}
      ${F('M60 35h28v6H60z', TEAL, .45)}
      ${C(110, 46, 9, TEAL, 1.2)}${L('M116.5 52.5l7 7', TEAL, 1.6)}
      ${T(80, 66, '«según el texto…»', INK, 5)}`) },
    'pu-inferencia': { name: 'Inferencia', art: plate('pu-inferencia', TEAL, `
      ${[26, 33, 40].map(y => L(`M42 ${y}h40`, INK, .6)).join('')}${D(84, 40, 1.5, TEAL)}
      ${A(88, 34, 104, 34, TEAL, 1)}${C(116, 34, 9, TEAL, 1)}${T(116, 37, '∴', TEAL, 8)}
      ${Ld('M42 50h40')}${T(62, 60, 'pistas del texto', INK, 4.5)}${T(116, 54, 'conclusión', TEAL, 4.5)}`) },
    'pu-vocabulario': { name: 'Vocabulario en Contexto', art: plate('pu-vocabulario', TEAL, `
      ${L('M44 30h22M94 30h22', INK, .6)}${L('M68 24h24v12H68z', TEAL, 1.2)}${T(80, 33, 'sólida', TEAL, 5.5)}
      ${A(80, 38, 80, 48, INK, .8)}${T(80, 56, 'bien fundada', INK, 5.5)}
      ${Ld('M80 38L56 52')}${T(50, 60, 'dura', INK, 5)}${L('M44 58l12 4', INK, .8)}
      ${T(126, 66, 'bio · logía', TEAL, 5)}`) },
    'pu-aplicacion': { name: 'Aplicación y Analogía', art: plate('pu-aplicacion', TEAL, `
      ${T(58, 32, 'A', INK, 9)}${T(74, 32, ':', INK, 9)}${T(90, 32, 'B', INK, 9)}
      ${T(58, 56, 'C', TEAL, 9)}${T(74, 56, ':', TEAL, 9)}${T(90, 56, 'D', TEAL, 9)}
      ${L('M50 40h48', INK, .5)}${T(74, 44, '::', INK, 7)}
      ${A(104, 28, 116, 40, INK, .8)}${A(116, 40, 104, 52, TEAL, .8)}${T(128, 42, 'misma relación', INK, 4.2)}`) },
    'pu-fuentes': { name: 'Voces y Citas', art: plate('pu-fuentes', TEAL, `
      ${L('M48 22h30q4 0 4 4v12q0 4-4 4H60l-6 6v-6h-6q-4 0-4-4V26q0-4 4-4z', INK, 1)}${T(63, 35, '«…»', INK, 7)}
      ${L('M86 34h26q4 0 4 4v10q0 4-4 4h-6v6l-6-6H86q-4 0-4-4V38q0-4 4-4z', TEAL, 1.1)}${T(99, 46, 'según', TEAL, 5)}
      ${T(80, 68, 'autor · citado', INK, 5)}${D(56, 30, 1.3)}${D(70, 30, 1.3)}${D(94, 42, 1.3, TEAL)}${Ld('M44 62h72')}`) },
    'pu-conectores': { name: 'Conectores y Funciones', art: plate('pu-conectores', TEAL, `
      ${L('M42 34h22v12H42zM96 34h22v12H96z', INK, .9)}
      ${L('M64 40h32', TEAL, 1.5)}${C(80, 40, 5, TEAL, 1.1)}
      ${T(80, 28, 'sin embargo', TEAL, 5)}${T(53, 54, 'idea 1', INK, 4.5)}${T(107, 54, 'idea 2', INK, 4.5)}
      ${T(80, 68, '«» · ( ) · — · :', INK, 5.5)}${D(42, 40, 1.4)}${D(118, 40, 1.4)}${Ld('M46 60h68')}`) },
    'pu-argumentacion': { name: 'Argumentación y Tono', art: plate('pu-argumentacion', TEAL, `
      ${L('M64 22h32v10H64z', TEAL, 1.2)}${T(80, 29, 'tesis', TEAL, 5.5)}
      ${L('M70 32V48M80 32V48M90 32V48', INK, .9)}${L('M58 48h44v6H58z', INK, .8)}
      ${T(66, 62, 'datos', INK, 4)}${T(80, 62, 'ejemplo', INK, 4)}${T(95, 62, 'autoridad', INK, 4)}
      ${T(126, 30, 'hecho', INK, 5)}${T(126, 40, 'opinión', TEAL, 5)}${D(70, 48, 1.3)}${D(80, 48, 1.3)}${D(90, 48, 1.3)}${Ld('M116 35h20')}`) },
    'pu-dos-textos': { name: 'Lectura de Dos Textos', art: plate('pu-dos-textos', TEAL, `
      ${L('M46 22h26v36H46z', INK, .9)}${L('M88 22h26v36H88z', TEAL, 1)}
      ${[30, 36, 42, 48].map(y => L(`M50 ${y}h18M92 ${y}h18`, INK, .5)).join('')}
      ${L('M72 34h16M72 46h16', INK, .7)}${D(80, 34, 1.4, TEAL)}${D(80, 46, 1.4, TEAL)}
      ${T(59, 66, 'A', INK, 6)}${T(101, 66, 'B', TEAL, 6)}`) },
    'pu-referencia': { name: 'Referencia y Cohesión', art: plate('pu-referencia', TEAL, `
      ${L('M44 30h18M84 50h18', INK, .6)}${L('M64 26h18v8H64z', INK, 1)}${T(73, 32, 'gato', INK, 4.5)}
      ${L('M104 46h12v8h-12z', TEAL, 1.1)}${T(110, 52, 'felino', TEAL, 4)}
      ${L('M110 46C110 30 90 22 76 26', TEAL, .9)}${D(76, 26, 1.4, TEAL)}
      ${T(60, 64, 'este · aquel · lo cual', INK, 4.6)}`) },
    'pu-figurado': { name: 'Lenguaje Figurado', art: plate('pu-figurado', TEAL, `
      ${T(62, 34, 'calles', INK, 6)}${T(62, 48, '=', INK, 7)}${T(62, 60, 'ríos', TEAL, 7)}
      ${L('M86 50q6-14 12 0t12 0', TEAL, 1.2)}${L('M86 56q6-14 12 0t12 0', INK, .7)}
      ${T(110, 28, 'como', INK, 5)}${T(30, 30, 'ironía', INK, 5)}${C(30, 44, 5, TEAL, .8, true)}${D(86, 50, 1.3, TEAL)}${D(110, 50, 1.3, TEAL)}${Ld('M50 40h24')}`) },
    // ---------- Preicfes Saber 11 (spec 2026-11-20-curso-preicfes): el primer mundo de cada componente ----------
    'icf-ma-datos': { name: 'Datos y Gráficas', art: plate('icf-ma-datos', TEAL, `
      ${L('M50 62V18M50 62h66', INK, .9)}${[[56, 30], [70, 18], [84, 24], [98, 12]].map(([x, h], i) => (i === 1 ? F(`M${x} 62v-${h + 12}h10v${h + 12}z`, TEAL, .35) : '') + L(`M${x} 62v-${h + 12}h10v${h + 12}`, i === 1 ? TEAL : INK, i === 1 ? 1.3 : .9)).join('')}
      ${Ld('M50 40h66', TEAL)}${T(126, 42, 'x̄', TEAL, 8)}
      ${C(30, 34, 10, INK, .9)}${F('M30 34V24A10 10 0 0 1 39.5 37z', TEAL, .4)}${L('M30 34V24M30 34l9.5 3', TEAL, 1)}${T(30, 56, '25 %', INK, 5.5)}`) },
    'icf-lc-literal': { name: 'Lo que Dice el Texto', art: plate('icf-lc-literal', TEAL, `
      ${L('M50 18h44v46H50z', INK, .9)}${[26, 34, 42, 50].map((y, i) => L(`M56 ${y}h${i === 1 ? 24 : 32}`, i === 1 ? TEAL : INK, i === 1 ? 1.3 : .7)).join('')}
      ${C(102, 44, 9, TEAL, 1.2)}${L('M108.5 50.5l9 9', TEAL, 1.6)}${T(102, 47, '¶', INK, 8)}
      ${T(30, 30, 'dice', INK, 6)}${T(30, 46, '≠', TEAL, 8)}${T(30, 60, 'supone', INK, 5.5)}`) },
    'icf-sc-bases': { name: 'Tiempo, Mapa y Estado', art: plate('icf-sc-bases', TEAL, `
      ${L('M40 62h80', INK, .9)}${[52, 72, 92, 112].map(x => L(`M${x} 58v8`, INK, .7)).join('')}${D(72, 62, 2, TEAL)}${T(72, 74, 'XX', TEAL, 6)}
      ${L('M70 18l10 -6 12 4 6 10 -4 12 -10 6 -12 -4 -4 -12z', INK, .9)}${F('M70 18l10 -6 12 4 6 10 -4 12 -10 6 -12 -4 -4 -12z', TEAL, .2)}
      ${L('M122 20v14M115 27h14', TEAL, 1)}${T(122, 16, 'N', TEAL, 5)}${T(30, 40, '§', INK, 10)}`) },
    'icf-sc-constitucion': { name: 'Constitución y Estado', art: plate('icf-sc-constitucion', TEAL, `
      ${L('M56 30l24-12 24 12z', INK, 1)}${L('M58 34h44M58 60h44', INK, .9)}
      ${[64, 80, 96].map((x, i) => L(`M${x} 36v22`, i === 1 ? TEAL : INK, i === 1 ? 1.6 : 1)).join('')}
      ${T(64, 70, 'L', INK, 5.5)}${T(80, 70, 'E', TEAL, 5.5)}${T(96, 70, 'J', INK, 5.5)}
      ${T(28, 34, 'Art. 86', INK, 5.5)}${T(132, 34, 'tutela', TEAL, 6)}${A(118, 42, 104, 48, TEAL, .9)}`) },
    'icf-cn-particulas': { name: 'De Qué Está Hecho Todo', art: plate('icf-cn-particulas', TEAL, `
      ${C(80, 38, 11, TEAL, 1.4)}${C(63, 50, 8, INK, 1)}${C(97, 50, 8, INK, 1)}${D(80, 38, 2, TEAL)}${D(63, 50, 1.4, INK)}${D(97, 50, 1.4, INK)}
      ${[[52, 20], [108, 22], [116, 62], [46, 66]].map(([x, y]) => C(x, y, 4, INK, .8) + L(`M${x - 9} ${y + 3}l5 -1.5`, TEAL, .7)).join('')}
      ${T(28, 44, 'H₂O', INK, 7.5)}${T(134, 44, '°C', TEAL, 8)}`) },
    'icf-cn-organelos': { name: 'Dentro de la Célula', art: plate('icf-cn-organelos', TEAL, `
      <ellipse cx="80" cy="40" rx="34" ry="28" stroke="${INK}" stroke-width="1.2"/>${C(70, 34, 9, TEAL, 1.3)}${D(72, 33, 2.4, TEAL)}
      <ellipse cx="96" cy="50" rx="10" ry="6" stroke="${TEAL}" stroke-width="1.1"/>${L('M89 50l3 -3 3 6 3 -6 3 6 2 -3', TEAL, .8)}
      <ellipse cx="92" cy="24" rx="9" ry="5" stroke="${INK}" stroke-width="1"/>${L('M88 21v6M92 20v8M96 21v6', INK, .7)}
      ${D(62, 52, 1.2)}${D(74, 58, 1.2)}${D(104, 36, 1.2)}
      ${T(28, 34, 'O₂', INK, 7.5)}${T(132, 54, 'ATP', TEAL, 7)}${A(36, 40, 46, 42, TEAL, .9)}`) },
    'icf-en-verbos': { name: 'El Verbo Paso a Paso', art: plate('icf-en-verbos', TEAL, `
      ${L('M40 52h80', INK, .9)}${[52, 80, 108].map(x => L(`M${x} 48v8`, INK, .7)).join('')}${D(80, 52, 2.4, TEAL)}${L('M56 30q24 -18 48 0', TEAL, 1.2)}${L('M104 30l-7 -1M104 30l-2 -7', TEAL, 1.1)}
      ${T(52, 68, 'went', INK, 6)}${T(80, 68, 'is going', TEAL, 6)}${T(108, 68, 'goes', INK, 6)}${T(30, 36, '-ed', INK, 7)}${T(132, 36, '-ing', TEAL, 7)}`) },
    'icf-en-modales': { name: 'Advice, Rules and If', art: plate('icf-en-modales', TEAL, `
      ${L('M80 18l24 22-24 22-24-22z', INK, 1)}${T(80, 44, 'if', TEAL, 12)}${A(104, 40, 116, 24, TEAL, 1)}${A(104, 40, 116, 56, INK, .9)}
      ${C(124, 20, 7, TEAL, 1.1)}${L('M121 20l2 2 4-4', TEAL, 1)}${C(124, 60, 7, INK, 1)}${L('M121 57l6 6M127 57l-6 6', INK, .9)}
      ${L('M22 24h22v16H22zM33 40v12', INK, .9)}${T(33, 35, '!', TEAL, 9)}${T(32, 66, 'should', TEAL, 6)}${T(80, 74, 'is made', INK, 6)}${D(44, 40, 2, TEAL)}`) },
    'icf-en-palabras': { name: 'Everyday Words', art: plate('icf-en-palabras', TEAL, `
      ${L('M56 34h48l-6 28H62z', INK, 1)}${L('M66 34q0-16 14-16t14 16', TEAL, 1.2)}${C(72, 29, 5, TEAL, 1.1)}${C(88, 28, 6, INK, 1)}
      ${L('M72 24l2-4M88 22l1-4', TEAL, .9)}${L('M68 40v16M80 40v16M92 40v16', INK, .6)}${T(80, 72, 'words', TEAL, 7)}
      ${L('M26 28l-8 6 4 5 4-3v14h14V36l4 3 4-5-8-6q-3 3-7 3t-7-3z', INK, .9)}
      ${L('M120 40h20v18h-20zM117 40l13-12 13 12M127 58V48h6v10', INK, .9)}${D(130, 18, 2.4, TEAL)}${T(32, 64, 'food', INK, 5.5)}${T(130, 70, 'town', INK, 5.5)}`) },
    'icf-en-base': { name: 'Primeros Pasos', art: plate('icf-en-base', TEAL, `
      ${L('M48 20h40v22H68l-7 8v-8H48z', INK, 1)}${T(68, 34, 'I am', INK, 8)}${L('M80 44h34v20H104l-6 7v-7H80z', TEAL, 1.2)}${T(97, 57, 'You are', TEAL, 6.5)}
      ${C(122, 28, 10, INK, 1)}${L('M122 28v-6M122 28l5 2', TEAL, 1.1)}${L('M48 56h22', TEAL, .8)}${L('M48 62h14', INK, .8)}${D(74, 62, 1.6, TEAL)}${T(30, 44, 'Aa', TEAL, 11)}${T(132, 60, '1 2 3', INK, 6)}`) },
    'icf-cn-medir': { name: 'Medir y Leer Datos', art: plate('icf-cn-medir', TEAL, `
      ${L('M44 48h72v14H44z', INK, .9)}${[52, 64, 76, 88, 100, 108].map(x => L(`M${x} 48v6`, INK, .7)).join('')}
      ${L('M52 40V22', TEAL, 1.1)}${L('M52 40h30', TEAL, 1.1)}${L('M52 38l9 -8 8 4 11 -12', TEAL, 1.1)}${D(80, 22, 2, TEAL)}
      ${L('M112 20v22a8 8 0 0 0 16 0V20', INK, .9)}${F('M112 32v10a8 8 0 0 0 16 0V32z', TEAL, .3)}
      ${T(30, 40, 'kg', INK, 7)}${T(132, 62, 'x²', TEAL, 8)}`) },
    'icf-cn-indaga': { name: 'Indagación Científica', art: plate('icf-cn-indaga', TEAL, `
      ${L('M70 18h12M73 18v14l-12 24a4 4 0 0 0 4 6h22a4 4 0 0 0 4-6L79 32V18', INK, 1)}${F('M64 50h24l3 6a4 4 0 0 1-4 6H65a4 4 0 0 1-4-6z', TEAL, .35)}
      ${D(72, 54, 1.4, TEAL)}${D(80, 50, 1.1, TEAL)}${H(76, 44, 1.6, TEAL)}
      ${L('M104 62V30M104 62h30', INK, .8)}${L('M106 58l7-8 7-6 7-10', TEAL, 1.2)}${[[113, 50], [120, 44], [127, 34]].map(([x, y]) => D(x, y, 1.4, INK)).join('')}
      ${T(30, 36, 'x → y', INK, 6.5)}${T(30, 52, 'control', TEAL, 5.5)}`) },
    'icf-en-avisos': { name: 'Avisos y Vocabulario', art: plate('icf-en-avisos', TEAL, `
      ${L('M52 20h56v24H52z', INK, 1)}${T(80, 35, 'NO ENTRY', TEAL, 7)}${L('M80 44v18M70 62h20', INK, .9)}
      ${C(30, 34, 9, TEAL, 1.1)}${L('M24 40l12-12', TEAL, 1.3)}
      ${T(130, 30, 'word', INK, 6)}${A(130, 36, 130, 46, TEAL, .9)}${T(130, 56, 'meaning', INK, 5)}`) },
    // ---------- segundos mundos (spec 2026-11-25-preicfes-estructura) ----------
    'icf-ma-frecuencias': { name: 'Contar y Graficar', art: plate('icf-ma-frecuencias', TEAL, `
      ${[46, 51, 56, 61].map(x => L(`M${x} 24v18`, INK, 1)).join('')}${L('M43 38l21-10', TEAL, 1.2)}${T(54, 56, '5', TEAL, 9)}
      ${L('M72 58h42', INK, .9)}${[[72, 46, 12], [82, 34, 24], [92, 22, 36], [102, 40, 18]].map(([x, y, h]) => `${F(`M${x} ${y}h10v${h}h-10z`, TEAL, .22)}${L(`M${x} ${y}h10v${h}h-10z`, TEAL, .9)}`).join('')}
      ${L('M77 38l10-12 10-12 10 18', INK, .9)}${[[77, 38], [87, 26], [97, 14], [107, 32]].map(([x, y]) => D(x, y, 1.6, INK)).join('')}
      ${T(30, 40, 'f', INK, 11)}${T(134, 40, '%', TEAL, 10)}`) },
    'icf-ma-cuentas': { name: 'Cuentas desde Cero', art: plate('icf-ma-cuentas', TEAL, `
      ${L('M46 22h28v28H46z', INK, .9)}${F('M46 22h28v28H46z', TEAL, .2)}${L('M53 22v28M60 22v28M67 22v28M46 29h28M46 36h28M46 43h28', INK, .35)}
      ${[82, 89, 96].map(x => L(`M${x} 22h4v28h-4z`, TEAL, 1)).join('')}${[104, 112].map(x => L(`M${x} 44h6v6h-6z`, INK, .9)).join('')}
      ${T(80, 66, '347', TEAL, 8)}${T(30, 40, '× ÷', INK, 9)}${T(134, 40, '+ −', TEAL, 9)}`) },
    'icf-ma-base': { name: 'Operar sin Miedo', art: plate('icf-ma-base', TEAL, `
      ${L('M44 40h72', INK, .9)}${[52, 64, 76, 88, 100, 112].map(x => L(`M${x} 37v6`, INK, .7)).join('')}${L('M80 34v12', TEAL, 1.3)}
      ${D(64, 40, 1.8, TEAL)}${A(64, 32, 100, 32, TEAL, .9)}${T(82, 28, '+ 3', TEAL, 5.5)}
      ${L('M58 52h44v8H58z', INK, .8)}${F('M58 52h33v8H58z', TEAL, .3)}${L('M69 52v8M80 52v8M91 52v8', INK, .5)}
      ${T(30, 44, '−2', INK, 8)}${T(132, 44, '¾', TEAL, 9)}`) },
    'icf-ma-potencias': { name: 'Potencias, Raíces y Plano', art: plate('icf-ma-potencias', TEAL, `
      ${L('M48 22h30v30H48z', INK, .9)}${F('M48 22h30v30H48z', TEAL, .22)}${L('M58 22v30M68 22v30M48 32h30M48 42h30', INK, .45)}
      ${T(63, 64, '√9 = 3', TEAL, 6)}
      ${L('M86 46h28M100 24v36', INK, .8)}${D(108, 34, 2, TEAL)}${L('M100 34h8M108 34v12', TEAL, .7)}
      ${T(30, 42, 'x²', INK, 9)}${T(132, 44, '10⁶', TEAL, 7)}`) },
    'icf-ma-proporcion': { name: 'Proporciones y Porcentajes', art: plate('icf-ma-proporcion', TEAL, `
      ${L('M50 24h60v12H50z', INK, 1)}${F('M50 24h24v12H50z', TEAL, .4)}${L('M74 24v12', TEAL, 1.3)}${L('M50 50h60v12H50z', INK, .8)}${F('M50 50h36v12H50z', TEAL, .25)}${L('M86 50v12', TEAL, 1)}
      ${T(62, 45, '40 %', TEAL, 6)}${T(98, 45, '60 %', INK, 6)}${T(28, 42, '2 : 3', INK, 8)}${T(134, 42, '× 1.25', TEAL, 7)}`) },
    'icf-lc-inferir': { name: 'Leer entre Líneas', art: plate('icf-lc-inferir', TEAL, `
      ${[22, 34, 46, 58].map(y => L(`M50 ${y}h60`, INK, .7)).join('')}${[28, 40, 52].map(y => L(`M56 ${y}h46`, TEAL, .5)).join('')}
      ${C(88, 40, 13, TEAL, 1.3)}${L('M97.5 49.5l11 11', TEAL, 1.8)}${D(88, 40, 2, TEAL)}
      ${T(30, 34, 'pista', INK, 6)}${T(30, 52, '⇒', TEAL, 9)}${T(134, 44, '¿?', INK, 8)}`) },
    'icf-lc-bases': { name: 'Leer por Partes', art: plate('icf-lc-bases', TEAL, `
      ${L('M50 18h60v44H50z', INK, .9)}${[26, 34, 42].map(y => L(`M56 ${y}h40`, INK, .6)).join('')}${L('M56 50h30', INK, .6)}
      ${L('M50 30h60M50 46h60', TEAL, .9)}${D(46, 24, 1.8, TEAL)}${D(46, 38, 1.8, TEAL)}${D(46, 54, 1.8, TEAL)}
      ${T(28, 44, '¶', TEAL, 11)}${T(132, 44, 'pero', INK, 6)}`) },
    'icf-lc-estructura': { name: 'Cómo se Arma un Texto', art: plate('icf-lc-estructura', TEAL, `
      ${[16, 32, 48].map((y, i) => L(`M58 ${y}h44v12H58z`, i === 1 ? TEAL : INK, i === 1 ? 1.3 : .9) + L(`M64 ${y + 6}h${i === 1 ? 24 : 32}`, INK, .6)).join('')}
      ${A(80, 28, 80, 32, TEAL, .9)}${A(80, 44, 80, 48, TEAL, .9)}${T(30, 40, 'pero', TEAL, 6.5)}${T(130, 40, 'por eso', INK, 6)}`) },
    'icf-sc-ciudadania': { name: 'Derechos y Diversidad', art: plate('icf-sc-ciudadania', TEAL, `
      ${L('M48 24h26v34H48z', INK, .9)}${L('M52 32h18M52 40h18M52 48h12', INK, .5)}${T(61, 20, 'derecho', TEAL, 5)}
      ${L('M86 58h28M90 50h20M94 42h12', INK, .9)}${F('M86 50h28v8H86z', TEAL, .25)}
      ${[30, 132].map((x, i) => D(x, 40, 3, i ? TEAL : INK)).join('')}${T(30, 54, 'deber', INK, 5)}${T(132, 54, 'diverso', TEAL, 5)}`) },
    'icf-sc-participacion': { name: 'Participación y Control', art: plate('icf-sc-participacion', TEAL, `
      ${L('M60 36h40v28H60z', INK, 1.1)}${L('M72 36h16', TEAL, 1.6)}${L('M74 18h12v16H74z', TEAL, 1.1)}${L('M77 25l2 3 5-6', TEAL, 1.2)}
      ${C(116, 50, 6, INK, 1)}${D(116, 50, 2, TEAL)}${L('M104 50q12-12 24 0q-12 12-24 0', INK, .8)}${T(34, 46, 'voto', INK, 6.5)}`) },
    'icf-cn-celula': { name: 'Célula y Organismos', art: plate('icf-cn-celula', TEAL, `
      ${C(80, 40, 24, INK, 1.1)}${C(84, 38, 8, TEAL, 1.2)}${D(84, 38, 2, TEAL)}${D(68, 48, 1.4)}${D(72, 28, 1.4)}${D(94, 54, 1.4)}
      ${A(44, 40, 54, 40, TEAL, 1)}${A(116, 40, 106, 40, TEAL, 1)}${T(30, 42, 'H₂O', TEAL, 7)}${T(134, 42, 'sal', INK, 6.5)}`) },
    'icf-en-dialogos': { name: 'Conversaciones Cortas', art: plate('icf-en-dialogos', TEAL, `
      ${L('M50 18h38v20H66l-6 7v-7H50z', INK, 1)}${T(69, 31, 'How?', INK, 7)}${L('M74 42h36v18H100l-6 7v-7H74z', TEAL, 1.2)}${T(92, 54, 'Sure!', TEAL, 7)}
      ${D(54, 24, 1, INK)}${D(106, 48, 1, TEAL)}${D(54, 24, 1, INK)}${D(58, 24, 1, INK)}${D(106, 48, 1, TEAL)}${T(30, 60, 'ask', INK, 5.5)}${T(132, 32, 'reply', TEAL, 5.5)}`) },
    // ---------- terceros mundos ----------
    'icf-ma-azar': { name: 'Conteo y Probabilidad', art: plate('icf-ma-azar', TEAL, `
      ${L('M50 40L72 24M50 40L72 56M72 24L94 16M72 24L94 32M72 56L94 48M72 56L94 64', INK, 1)}${D(50, 40, 2, TEAL)}${[16, 32, 48, 64].map(y => D(94, y, 1.8, TEAL)).join('')}
      ${L('M104 34h12v12h-12z', TEAL, 1.2)}${D(107, 37, 1)}${D(113, 43, 1)}${T(28, 42, '2 · 2', INK, 7)}${T(134, 42, '1/4', TEAL, 8)}`) },
    'icf-lc-argumento': { name: 'Tesis y Argumentos', art: plate('icf-lc-argumento', TEAL, `
      ${L('M52 30l28-14 28 14z', TEAL, 1.3)}${[60, 80, 100].map(x => L(`M${x} 32v28`, INK, 1.2)).join('')}${L('M52 62h56', INK, 1)}
      ${T(80, 28, 'tesis', TEAL, 5.5)}${T(28, 46, 'porque', INK, 6)}${T(134, 46, 'pero', TEAL, 6.5)}${D(52, 30, 1.2, TEAL)}${D(108, 30, 1.2, TEAL)}`) },
    'icf-sc-perspectivas': { name: 'Perspectivas e Intereses', art: plate('icf-sc-perspectivas', TEAL, `
      ${C(80, 40, 10, TEAL, 1.3)}${[[54, 22], [106, 22], [54, 58], [106, 58]].map(([x, y]) => C(x, y, 6, INK, 1) + Ld(`M${x + (80 - x) * .24} ${y + (40 - y) * .24}L${x + (80 - x) * .68} ${y + (40 - y) * .68}`)).join('')}
      ${D(80, 40, 2, TEAL)}${T(26, 42, '¿qué?', INK, 6)}${T(136, 42, '¿para qué?', TEAL, 5.5)}`) },
    'icf-cn-movimiento': { name: 'Movimiento y Fuerzas', art: plate('icf-cn-movimiento', TEAL, `
      ${L('M48 62h66', INK, .9)}${L('M66 44h24v18H66z', INK, 1.2)}${A(90, 53, 112, 53, TEAL, 1.4)}${A(66, 53, 52, 53, INK, 1)}${C(72, 62, 3, INK, 1)}${C(84, 62, 3, INK, 1)}
      ${L('M50 36C64 36 84 34 104 14', TEAL, 1.1)}${T(28, 42, 'F = m a', INK, 6.5)}${T(134, 42, 'v', TEAL, 8)}`) },
    'icf-en-gramatica': { name: 'Gramática en Contexto', art: plate('icf-en-gramatica', TEAL, `
      ${L('M48 40h64', INK, 1)}${[56, 80, 104].map((x, i) => D(x, 40, 2.4, i === 1 ? TEAL : INK)).join('')}${A(80, 40, 108, 40, TEAL, 1.1)}${C(80, 40, 7, TEAL, 1)}${L('M56 36v8M104 36v8', INK, .8)}
      ${T(56, 56, 'was', INK, 6)}${T(80, 30, 'is', TEAL, 7)}${T(104, 56, 'will be', INK, 6)}${T(28, 42, 'since', INK, 5.5)}${T(134, 42, 'than', TEAL, 5.5)}`) },
    // ---------- cuartos mundos ----------
    'icf-ma-medida': { name: 'Áreas y Volúmenes', art: plate('icf-ma-medida', TEAL, `
      ${L('M50 34l12-8h22l-12 8z', INK, 1)}${L('M50 34h22v26H50z', INK, 1.1)}${L('M72 34l12-8v26l-12 8', INK, 1)}${C(102, 46, 13, TEAL, 1.3)}${L('M102 46h13', TEAL, 1)}${D(102, 46, 1.6, TEAL)}
      ${T(28, 46, 'a · b · c', INK, 6.5)}${T(136, 46, 'πr²', TEAL, 8)}`) },
    'icf-lc-literario': { name: 'Textos Literarios', art: plate('icf-lc-literario', TEAL, `
      ${L('M80 24C70 18 58 18 48 22v36c10-4 22-4 32 2 10-6 22-6 32-2V22c-10-4-22-4-32 2z', INK, 1.1)}${L('M80 24v36', INK, .9)}${L('M98 14c8 4 12 12 8 24l-10 8c-2-12-2-22 2-32z', TEAL, 1.2)}${L('M96 46l8-26', TEAL, .8)}
      ${L('M56 32h16M56 40h14', INK, .8)}${D(96, 48, 1.5, TEAL)}${T(28, 44, 'yo', INK, 7)}${T(134, 44, 'como', TEAL, 6.5)}`) },
    'icf-sc-fuentes': { name: 'Fuentes y Argumentos', art: plate('icf-sc-fuentes', TEAL, `
      ${L('M50 18h26v34H50z', INK, 1)}${L('M55 26h16M55 33h16M55 40h10', INK, .8)}${L('M68 28h26v34H68z', INK, 1)}${C(96, 40, 11, TEAL, 1.4)}${L('M104 48l10 10', TEAL, 1.6)}
      ${T(28, 42, '¿quién?', INK, 6)}${T(134, 42, '¿prueba?', TEAL, 6)}${D(96, 40, 1.6, TEAL)}`) },
    'icf-cn-materia': { name: 'Materia y Mezclas', art: plate('icf-cn-materia', TEAL, `
      ${L('M72 14h16M75 14v18L56 62h48L85 32V14', INK, 1.2)}${L('M65 48h30', TEAL, 1.1)}${D(72, 54, 2, TEAL)}${D(82, 56, 2, TEAL)}${D(90, 53, 2, TEAL)}${C(78, 42, 2, INK, .8)}${C(84, 37, 1.5, INK, .8)}
      ${T(30, 42, 'm / V', INK, 7)}${T(134, 42, 'g/cm³', TEAL, 6.5)}`) },
    'icf-en-corto': { name: 'Textos Cortos', art: plate('icf-en-corto', TEAL, `
      ${L('M48 22h44v30H48z', INK, 1.1)}${L('M48 22l22 16 22-16', INK, 1)}${L('M84 34h28v26H84z', TEAL, 1.2)}${L('M89 42h18M89 48h18M89 54h10', TEAL, .9)}${D(98, 34, 1.8, TEAL)}
      ${T(28, 42, 'Dear…', INK, 6.5)}${T(134, 42, 'Love', TEAL, 6.5)}`) },
    // ---------- quintos mundos ----------
    'icf-ma-lineal': { name: 'Funciones Lineales', art: plate('icf-ma-lineal', TEAL, `
      ${L('M50 14v50h62', INK, 1)}${L('M50 54L110 22', TEAL, 1.5)}${L('M50 34L110 46', INK, 1.1)}${D(74, 41, 2.4, TEAL)}${Ld('M74 41V64')}${L('M86 35h16v-9', TEAL, .9)}
      ${T(26, 42, 'b + mx', INK, 7)}${T(134, 42, 'm', TEAL, 9)}`) },
    'icf-lc-filosofico': { name: 'Textos Filosóficos', art: plate('icf-lc-filosofico', TEAL, `
      ${C(80, 38, 20, INK, 1.1)}${C(80, 38, 12, TEAL, 1.1)}${L('M76 34c0-6 9-6 9 0 0 4-5 4-5 8', TEAL, 1.4)}${D(80, 47, 1.4, TEAL)}${L('M60 62h40', INK, 1)}${D(60, 38, 1.4)}${D(100, 38, 1.4)}${D(80, 18, 1.4)}
      ${T(28, 42, '¿qué es?', INK, 6)}${T(134, 42, 'pero…', TEAL, 6.5)}`) },
    'icf-sc-sistemico': { name: 'Problemas Complejos', art: plate('icf-sc-sistemico', TEAL, `
      ${C(80, 18, 7, TEAL, 1.2)}${C(54, 52, 7, INK, 1.1)}${C(106, 52, 7, INK, 1.1)}${A(76, 25, 58, 45, INK, 1)}${A(62, 52, 98, 52, TEAL, 1.2)}${A(102, 45, 84, 25, INK, 1)}${D(80, 18, 1.8, TEAL)}${D(54, 52, 1.8)}${D(106, 52, 1.8)}
      ${T(26, 42, 'causa', INK, 6.5)}${T(134, 42, 'efecto', TEAL, 6.5)}`) },
    'icf-cn-ecosistemas': { name: 'Ecosistemas y Energía', art: plate('icf-cn-ecosistemas', TEAL, `
      ${L('M50 62h60v-11H50z', INK, 1.1)}${L('M58 51h44V40H58z', INK, 1.1)}${L('M66 40h28V29H66z', INK, 1.1)}${L('M74 29h12V18H74z', TEAL, 1.3)}${A(114, 60, 114, 24, TEAL, 1.2)}${D(80, 56, 1.4, TEAL)}${D(80, 45, 1.4, TEAL)}
      ${T(28, 42, '10 %', INK, 7)}${T(136, 42, 'kcal', TEAL, 7)}`) },
    'icf-en-largo': { name: 'Textos Largos', art: plate('icf-en-largo', TEAL, `
      ${L('M56 14h48v52H56z', INK, 1.1)}${L('M62 22h36', TEAL, 1.6)}${L('M62 30h36M62 35h36M62 40h22', INK, .8)}${L('M62 48h36M62 53h36M62 58h18', INK, .8)}${C(94, 42, 9, TEAL, 1.3)}${L('M101 49l8 8', TEAL, 1.5)}
      ${T(28, 42, 'main idea', INK, 5.5)}${T(134, 42, 'why?', TEAL, 7)}`) },
    // ---------- sextos mundos ----------
    'icf-ma-forma': { name: 'Triángulos y Semejanza', art: plate('icf-ma-forma', TEAL, `
      ${L('M50 60h58V24z', INK, 1.1)}${L('M50 60h28V42.6z', TEAL, 1.4)}${L('M102 60v-6h6', INK, .8)}${L('M72 60v-4h6', TEAL, .8)}${L('M62 60a12 12 0 0 0-1.8-6.3', TEAL, 1)}${D(50, 60, 1.6, TEAL)}${D(108, 24, 1.6)}
      ${T(28, 42, 'a²+b²', INK, 7)}${T(134, 42, 'k', TEAL, 9)}`) },
    'icf-lc-discontinuo': { name: 'Textos Discontinuos', art: plate('icf-lc-discontinuo', TEAL, `
      ${L('M48 16h28v22H48z', INK, 1)}${L('M82 16h28v22H82z', INK, 1)}${L('M48 44h62v20H48z', TEAL, 1.2)}${L('M54 34v-6M60 34V24M66 34v-9', TEAL, 1.6)}${L('M88 22h14v8h-8l-3 4v-4h-3z', INK, .9)}${L('M56 58l12-8 12 5 12-9 12 6', TEAL, 1.1)}${D(96, 26, 1, TEAL)}
      ${T(28, 42, 'imagen', INK, 6)}${T(134, 42, 'texto', TEAL, 6.5)}`) },
    'icf-sc-historia': { name: 'Historia de Colombia', art: plate('icf-sc-historia', TEAL, `
      ${L('M44 42h72', INK, 1.2)}${[52, 70, 88, 106].map((x, i) => L(`M${x} 36v12`, INK, .9) + D(x, 42, 2.2, i === 1 ? TEAL : INK)).join('')}${L('M60 34V16h20l-5 5 5 5H60', TEAL, 1.2)}${L('M92 60h14v-8H92z', INK, .9)}${L('M95 55h8', TEAL, .9)}
      ${T(52, 62, '1781', INK, 5)}${T(70, 62, '1810', TEAL, 5)}${T(28, 32, 'antes', INK, 6)}${T(134, 32, 'hoy', TEAL, 6.5)}`) },
    'icf-cn-energia': { name: 'Energía y Calor', art: plate('icf-cn-energia', TEAL, `
      ${L('M46 20C58 62 76 64 88 46 96 34 104 30 114 30', INK, 1.3)}${C(50, 24, 4, TEAL, 1.3)}${C(80, 54, 4, TEAL, 1)}${A(56, 34, 64, 50, TEAL, 1)}${L('M100 62c-4-4 4-6 0-10M107 62c-4-4 4-6 0-10M114 62c-4-4 4-6 0-10', TEAL, 1)}${D(50, 24, 1.4, TEAL)}
      ${T(28, 42, 'm g h', INK, 7)}${T(136, 42, '½mv²', TEAL, 7)}`) },
    'icf-en-vocabulario': { name: 'Palabras en Contexto', art: plate('icf-en-vocabulario', TEAL, `
      ${L('M48 24h20M74 24h38M48 34h30', INK, 1)}${L('M84 30h20v9H84z', TEAL, 1.3)}${L('M108 34h6M48 48h12M66 48h46M48 58h34', INK, 1)}${A(94, 62, 94, 42, TEAL, 1.2)}${D(94, 64, 2, TEAL)}${L('M86 64h16', TEAL, 1)}
      ${T(28, 42, 'bore-dom', INK, 5.5)}${T(134, 42, 'un-, -ly', TEAL, 6)}`) },
    // ---------- séptimos mundos ----------
    'icf-ma-ecuaciones': { name: 'Ecuaciones en Contexto', art: plate('icf-ma-ecuaciones', TEAL, `
      ${L('M50 30h60', INK, 1.3)}${L('M80 30v30M68 62h24', INK, 1.1)}${L('M44 30l6 14h-12z', INK, .9)}${L('M116 30l6 14h-12z', INK, .9)}${L('M56 18h10v10H56z', TEAL, 1.3)}${L('M94 18h10v10H94z', TEAL, 1.3)}${D(80, 30, 2.2, TEAL)}${T(61, 26, 'x', TEAL, 7)}
      ${T(28, 42, '2x + 3', INK, 7)}${T(134, 42, '≤', TEAL, 10)}`) },
    'icf-lc-evalua': { name: 'Evaluar un Texto', art: plate('icf-lc-evalua', TEAL, `
      ${L('M52 14h42v52H52z', INK, 1.1)}${L('M59 24h28M59 32h28M59 40h18M59 48h24', INK, .8)}${C(98, 50, 12, TEAL, 1.4)}${L('M92 50l4 4 8-9', TEAL, 1.6)}${L('M59 56h12', INK, .8)}${D(55, 24, 1.1, TEAL)}${D(55, 40, 1.1, TEAL)}
      ${T(28, 42, '¿válido?', INK, 6)}${T(134, 42, 'supone', TEAL, 6)}`) },
    'icf-sc-mundo': { name: 'Historia del Mundo', art: plate('icf-sc-mundo', TEAL, `
      ${C(80, 40, 24, INK, 1.1)}${L('M56 40h48M80 16v48', INK, .8)}${L('M80 16c-16 12-16 36 0 48M80 16c16 12 16 36 0 48', INK, .8)}${D(72, 30, 2, TEAL)}${D(92, 34, 2, TEAL)}${D(76, 52, 2, TEAL)}${Ld('M72 30L92 34L76 52')}
      ${T(28, 42, '1789', INK, 7)}${T(134, 42, '1945', TEAL, 7)}`) },
    'icf-cn-atomo': { name: 'Átomo y Enlaces', art: plate('icf-cn-atomo', TEAL, `
      ${C(66, 40, 18, INK, 1)}${C(66, 40, 9, INK, .8)}${D(66, 40, 3, TEAL)}${C(96, 40, 18, TEAL, 1.2)}${D(96, 40, 3, INK)}${D(81, 36, 1.8, TEAL)}${D(81, 44, 1.8, TEAL)}${D(66, 31, 1.4)}${D(48, 40, 1.4)}${D(114, 40, 1.4)}
      ${T(28, 42, 'Na⁺', INK, 7)}${T(134, 42, 'Cl⁻', TEAL, 7)}`) },
    'icf-en-inferencia': { name: 'Inferir y Opinar', art: plate('icf-en-inferencia', TEAL, `
      ${L('M48 20h34M48 30h26M48 40h34', INK, 1)}${L('M86 18h26v22H98l-6 7v-7h-6z', TEAL, 1.3)}${T(99, 33, 'so…', TEAL, 7)}${A(78, 30, 86, 30, TEAL, 1.1)}${D(52, 52, 2)}${D(66, 52, 2)}${A(70, 52, 92, 60, INK, 1)}${C(97, 61, 4, TEAL, 1.2)}
      ${T(28, 42, 'fact', INK, 6.5)}${T(134, 52, 'must be', TEAL, 6)}`) },
    // ---------- octavos mundos ----------
    'icf-ma-argumenta': { name: 'Validar Procedimientos', art: plate('icf-ma-argumenta', TEAL, `
      ${L('M50 18h22v12H50zM50 36h22v12H50zM50 54h22v10H50z', INK, 1)}${A(61, 30, 61, 36, INK, 1)}${A(61, 48, 61, 54, INK, 1)}${L('M80 24l4 4 8-9', TEAL, 1.6)}${L('M82 38l8 8M90 38l-8 8', TEAL, 1.6)}${C(100, 56, 8, INK, 1)}${D(100, 56, 2, TEAL)}
      ${T(28, 42, 'p → q', INK, 7)}${T(134, 42, '¿todos?', TEAL, 6.5)}`) },
    'icf-lc-comparar': { name: 'Comparar Textos', art: plate('icf-lc-comparar', TEAL, `
      ${L('M48 16h26v40H48z', INK, 1.1)}${L('M86 24h26v40H86z', TEAL, 1.2)}${L('M53 24h16M53 32h16M53 40h10', INK, .8)}${L('M91 32h16M91 40h16M91 48h10', TEAL, .9)}${A(74, 34, 86, 40, TEAL, 1.1)}${A(86, 50, 74, 46, INK, 1)}${D(80, 37, 1.6, TEAL)}
      ${T(28, 42, 'texto 1', INK, 6)}${T(134, 46, 'texto 2', TEAL, 6)}`) },
    'icf-sc-geografia': { name: 'Territorio y Ambiente', art: plate('icf-sc-geografia', TEAL, `
      ${L('M46 62L64 26l10 16 10-24 26 44z', INK, 1.2)}${L('M79 30l5-12 8 14', TEAL, 1.3)}${L('M60 62c6-8 2-12 10-18M96 62c-4-8 2-10-4-18', TEAL, 1)}${C(104, 20, 6, TEAL, 1.1)}${L('M46 66h68', INK, .9)}${D(70, 44, 1.6, TEAL)}${D(92, 44, 1.6, TEAL)}
      ${T(28, 34, '3 000 m', INK, 6)}${T(134, 42, '1 : 10 000', TEAL, 5.5)}`) },
    'icf-cn-herencia': { name: 'Herencia y Evolución', art: plate('icf-cn-herencia', TEAL, `
      ${L('M58 14c24 12-24 36 0 52M78 14c-24 12 24 36 0 52', TEAL, 1.3)}${[22, 32, 48, 58].map(y => L(`M62 ${y}h12`, INK, .9)).join('')}${L('M90 26h24v24H90zM102 26v24M90 38h24', INK, 1)}${T(96, 35, 'AA', TEAL, 5)}${T(108, 47, 'aa', INK, 5)}${D(102, 38, 1.4, TEAL)}
      ${T(28, 42, 'A a', INK, 8)}${T(136, 42, '3 : 1', TEAL, 7)}`) },
    // ---------- novenos mundos ----------
    'icf-ma-finanzas': { name: 'Dinero y Créditos', art: plate('icf-ma-finanzas', TEAL, `
      ${L('M46 64h68M46 64V16', INK, .9)}${[0, 1, 2, 3, 4].map(i => L(`M${52 + i * 12} 64V${58 - i * i * 2.2}h8V64`, i === 4 ? TEAL : INK, 1)).join('')}${L('M52 56L112 34', INK, .9)}${C(104, 18, 8, TEAL, 1.2)}${T(104, 21, '%', TEAL, 7)}
      ${T(28, 42, 'C·i·t', INK, 7)}${T(134, 42, '(1 + i)ⁿ', TEAL, 6.5)}`) },
    'icf-sc-economia': { name: 'Economía y Globalización', art: plate('icf-sc-economia', TEAL, `
      ${C(80, 40, 26, INK, 1.1)}${L('M54 40h52M80 14v52', INK, .7)}${L('M62 22c12 10 24 10 36 0M62 58c12-10 24-10 36 0', INK, .7)}${L('M60 56L100 24', TEAL, 1.3)}${L('M60 24L100 56', TEAL, 1.3)}${D(80, 40, 2.2, TEAL)}
      ${T(28, 42, 'oferta', INK, 6)}${T(134, 42, 'demanda', TEAL, 6)}`) },
    'icf-cn-reacciones': { name: 'Reacciones y Cantidades', art: plate('icf-cn-reacciones', TEAL, `
      ${L('M72 14h16M76 14v16L58 62h44L84 30V14', INK, 1.2)}${L('M66 48h28', TEAL, 1.2)}${C(74, 55, 3, TEAL, 1)}${C(84, 53, 2.2, TEAL, 1)}${C(82, 40, 1.8, TEAL, 1)}${D(92, 57, 1.4, TEAL)}${A(106, 40, 116, 40, INK, 1)}
      ${T(28, 42, '2H₂ + O₂', INK, 6)}${T(136, 43, '2H₂O', TEAL, 7)}`) },
    // ---------- décimos mundos ----------
    'icf-ma-curvas': { name: 'Funciones que Curvan', art: plate('icf-ma-curvas', TEAL, `
      ${L('M46 62h68M80 14v52', INK, .9)}${L('M50 18C62 74 98 74 110 18', TEAL, 1.4)}${L('M48 52C60 34 68 34 80 48S102 62 114 44', INK, 1)}${D(80, 60, 2, TEAL)}${L('M80 60v-40', INK, .6)}
      ${T(28, 42, 'x²', INK, 8)}${T(134, 42, '2ˣ', TEAL, 8)}`) },
    'icf-sc-modelos': { name: 'Modelos para Decidir', art: plate('icf-sc-modelos', TEAL, `
      ${L('M56 24h48M56 24l-8 20h16zM104 24l-8 20h16zM80 14v50M66 64h28', INK, 1.1)}${L('M48 44c2 8 14 8 16 0', TEAL, 1.3)}${L('M96 44c2 8 14 8 16 0', TEAL, 1.3)}${D(56, 40, 1.4, TEAL)}${D(104, 40, 1.4, TEAL)}${D(80, 24, 2.2, TEAL)}
      ${T(28, 42, 'quién decide', INK, 5)}${T(134, 42, 'quién paga', TEAL, 5)}`) },
    'icf-cn-ondas': { name: 'Ondas, Luz y Sonido', art: plate('icf-cn-ondas', TEAL, `
      ${L('M46 30C52 14 58 14 64 30S76 46 82 30 94 14 100 30 112 46 116 30', TEAL, 1.4)}${L('M46 30h70', INK, .6)}${L('M54 64L80 48L106 64', INK, 1.2)}${L('M50 64h60', INK, 1)}${L('M80 44v20', INK, .6)}${D(80, 64, 1.8, TEAL)}
      ${T(28, 42, 'v = λ·f', INK, 7)}${T(136, 42, '340 m/s', TEAL, 6)}`) },
    // ---------- onceavos mundos y Electricidad ----------
    'icf-ma-espacio': { name: 'Movimientos y Vistas', art: plate('icf-ma-espacio', TEAL, `
      ${L('M46 64h68M80 12v54', INK, .7)}${L('M52 52l16 0-16-18z', INK, 1.1)}${L('M108 52l-16 0 16-18z', TEAL, 1.2)}${L('M80 12v54', TEAL, .8)}${L('M62 18h14l6-6H68zM62 18v12h14V18M76 30l6-6V12', INK, .9)}${D(80, 52, 1.6, TEAL)}
      ${T(28, 42, '(x, y)', INK, 7)}${T(134, 42, '(−x, y)', TEAL, 7)}`) },
    'icf-cn-gases': { name: 'Gases y Disoluciones', art: plate('icf-cn-gases', TEAL, `
      ${L('M56 16v48h34V16', INK, 1.2)}${L('M56 34h34', TEAL, 1.4)}${L('M73 34V10M66 10h14', INK, 1)}${[[62, 42], [80, 46], [70, 54], [84, 58], [62, 60]].map(([a, b]) => D(a, b, 1.6, TEAL)).join('')}${C(106, 44, 10, INK, 1.1)}${L('M106 54v10', INK, .8)}
      ${T(28, 42, 'P · V', INK, 7)}${T(136, 42, 'g/L', TEAL, 7)}`) },
    'icf-cn-electrico': { name: 'Electricidad y Magnetismo', art: plate('icf-cn-electrico', TEAL, `
      ${L('M50 40V18h60v44H50V48', INK, 1.1)}${L('M44 40h12M47 48h6', TEAL, 1.4)}${L('M70 18l4-5 6 10 6-10 6 10 4-5', TEAL, 1.2)}${C(110, 40, 7, INK, 1.1)}${L('M105 35l10 10M115 35l-10 10', INK, .8)}${L('M68 62v-10h24v10', TEAL, 1)}
      ${T(28, 42, 'V = I·R', INK, 6)}${T(134, 42, 'N  S', TEAL, 7)}`) },
    // ---------- últimos mundos ----------
    'icf-ma-dispersion': { name: 'Dispersión y Comparación', art: plate('icf-ma-dispersion', TEAL, `
      ${L('M46 62h68', INK, .9)}${L('M50 26h60M50 20v12M110 20v12', INK, 1)}${L('M66 18h28v16H66z', TEAL, 1.2)}${L('M78 18v16', TEAL, 1.4)}${[[52, 58], [60, 54], [68, 55], [76, 48], [86, 47], [94, 42], [104, 41]].map(([a, b]) => D(a, b, 1.6, TEAL)).join('')}${L('M50 60L110 38', INK, .7)}
      ${T(28, 42, 'Q₁ Q₂ Q₃', INK, 5.5)}${T(134, 42, 'r = 0.9', TEAL, 6)}`) },
    'icf-ma-numeros': { name: 'Números y Sucesiones', art: plate('icf-ma-numeros', TEAL, `
      ${C(68, 32, 16, INK, 1.1)}${C(88, 32, 16, TEAL, 1.2)}${D(78, 32, 1.8, TEAL)}${L('M46 62h68', INK, .8)}${[0, 1, 2, 3, 4].map(i => D(48 + 64 * (1 - 0.5 ** i), 62, 1.8 - i * 0.2, TEAL)).join('')}${L('M112 56v12', TEAL, 1)}
      ${T(28, 42, 'A ∩ B', INK, 7)}${T(134, 42, '10ⁿ', TEAL, 8)}`) },
    'icf-cn-cts': { name: 'Ciencia y Sociedad', art: plate('icf-cn-cts', TEAL, `
      ${C(68, 30, 13, INK, 1.1)}${C(92, 30, 13, TEAL, 1.2)}${C(80, 50, 13, INK, 1.1)}${D(80, 37, 2.2, TEAL)}${L('M46 66h68', INK, .8)}${L('M62 30h12M86 30h12M80 46v10', TEAL, .9)}
      ${T(28, 42, 'control', INK, 6)}${T(134, 42, 'decidir', TEAL, 6)}`) },
    // ---------- Geometría Euclidiana (spec 2026-11-26-curso-euclidiana): un mundo por capítulo del libro ----------
    'euc-demostrar': { name: 'Lógica de la Demostración', art: plate('euc-demostrar', TEAL, `
      ${L('M50 22h26v12H50z', INK, 1.1)}${L('M84 46h26v12H84z', TEAL, 1.3)}${L('M76 28h12v18', INK, 1)}${L('M84 42l4 4 4-4', INK, 1)}${L('M56 28h14', INK, .8)}${L('M90 52h14', TEAL, .9)}${L('M50 52l5 5 9-10', TEAL, 1.4)}
      ${T(28, 42, 'p ⇒ q', INK, 7)}${T(134, 42, '∴', TEAL, 10)}`) },
    'euc-elementos': { name: 'Puntos, Rectas y Ángulos', art: plate('euc-elementos', TEAL, `
      ${L('M48 60h64', INK, 1.1)}${L('M60 60L98 20', TEAL, 1.4)}${L('M78 60a18 18 0 0 0-5.6-13', TEAL, 1)}${D(60, 60, 2, TEAL)}${D(104, 60, 1.6)}${D(92.3, 26, 1.6, TEAL)}${L('M52 24h22', INK, 1)}${D(52, 24, 1.5)}${D(74, 24, 1.5)}
      ${T(28, 42, 'AB', INK, 8)}${T(134, 42, '∠', TEAL, 10)}`) },
    'euc-triangulo': { name: 'Triángulos Congruentes', art: plate('euc-triangulo', TEAL, `
      ${L('M46 58h30L58 24z', INK, 1.2)}${L('M84 58h30L96 24z', TEAL, 1.4)}${L('M59 60.5v-5M63 60.5v-5M97 60.5v-5M101 60.5v-5', INK, .8)}${L('M50 40l4 2M88 40l4 2', INK, .8)}${L('M52 58a6 6 0 0 0-2.7-5M90 58a6 6 0 0 0-2.7-5', TEAL, .9)}
      ${T(28, 42, 'L-A-L', INK, 6.5)}${T(136, 42, '≅', TEAL, 10)}`) },
    'euc-cuadrilateros': { name: 'Paralelas y Cuadriláteros', art: plate('euc-cuadrilateros', TEAL, `
      ${L('M52 58h44l14-34H66z', INK, 1.2)}${L('M52 58l58-34M96 58L66 24', TEAL, 1)}${D(81, 41, 1.8, TEAL)}${L('M72 60l3-2-3-2M86 26l3-2-3-2', INK, .8)}${D(52, 58, 1.5)}${D(110, 24, 1.5)}${L('M58 58a6 6 0 0 0-1.6-5.2', TEAL, .9)}
      ${T(28, 42, 'ℓ ∥ m', INK, 7)}${T(136, 42, '360°', TEAL, 7)}`) },
    'euc-circunferencia': { name: 'La Circunferencia', art: plate('euc-circunferencia', TEAL, `
      ${C(80, 40, 24, INK, 1.2)}${L('M60 53.3L96 22.1L100 53.3', TEAL, 1.4)}${L('M60 53.3L80 40L100 53.3', INK, .9)}${D(80, 40, 1.8)}${D(96, 22.1, 1.8, TEAL)}${L('M46 64.3h68', INK, .8)}
      ${T(28, 42, '2α', INK, 8)}${T(136, 42, 'α', TEAL, 9)}`) },
    'euc-metricas': { name: 'Semejanza y Métricas', art: plate('euc-metricas', TEAL, `
      ${L('M48 60h64L48 20z', INK, 1.2)}${L('M48 60l28.8-22', TEAL, 1.4)}${L('M48 54h6v6', INK, .8)}${L('M72.3 40.5l3.7 4.5 4.5-3.5', TEAL, .8)}${D(76.8, 38, 1.8, TEAL)}
      ${T(28, 42, 'a² + b²', INK, 6)}${T(136, 42, 'h² = mn', TEAL, 5.5)}`) },
    'euc-areas': { name: 'Áreas de Figuras Planas', art: plate('euc-areas', TEAL, `
      ${L('M50 60V22h44v38z', INK, 1.1)}${F('M50 60V22a38 38 0 0 1 38 38z', TEAL, .3)}${L('M50 22a38 38 0 0 1 38 38', TEAL, 1.4)}${L('M100 60l12-24 0 24z', INK, 1)}${Ld('M50 41h44M72 22v38', INK, .7)}
      ${T(28, 42, 'b · h', INK, 7)}${T(136, 42, 'πr²', TEAL, 8)}`) },
    'euc-construcciones': { name: 'Regla y Compás', art: plate('euc-construcciones', TEAL, `
      ${L('M52 46h56', INK, 1.2)}${D(52, 46, 1.8)}${D(108, 46, 1.8)}${L('M72.6 18.1a40 40 0 0 1 0 55.8', TEAL, 1.1)}${L('M87.4 18.1a40 40 0 0 0 0 55.8', TEAL, 1.1)}${Ld('M80 12v62', INK, .9)}${D(80, 17.4, 1.6, TEAL)}${D(80, 74.6, 1.6, TEAL)}${L('M80 42v4h4', INK, .8)}
      ${T(28, 42, 'compás', INK, 6)}${T(136, 42, '⊥', TEAL, 10)}`) },
  };
})();

// Trazo del sendero que une niveles o mundos: xs son los desplazamientos horizontales de cada botón
// (centro = 0), step la altura de cada fila y cy el centro vertical del botón dentro de su fila.
function worldTrail(xs, step, cy = 34) {
  if (xs.length < 2) return '';
  const y = i => cy + i * step, h = step / 2;
  return `M${xs[0]} ${y(0)}` + xs.slice(1).map((x, i) => ` C${xs[i]} ${y(i) + h} ${x} ${y(i + 1) - h} ${x} ${y(i + 1)}`).join('');
}

// Resumen en PDF de cada mundo (spec 2026-11-13-resumenes-pdf): fuente LaTeX en docs/resumenes/tex/<mundo>.tex,
// compilado con `sh docs/resumenes/build.sh` en media/resumenes/<mundo>.pdf. Por ahora: Álgebra y Trigonometría.
const RESUMENES = ['conjuntos', 'numeros', 'razones', 'potencias', 'progresiones', 'polinomios', 'cuadraticas',
  'grado-superior', 'racionales', 'exp-log', 'ondas', 'inversas', 'polar'];
function summaryOf(u) {
  return u && RESUMENES.includes(u.world) ? `media/resumenes/${u.world}.pdf` : null;
}
