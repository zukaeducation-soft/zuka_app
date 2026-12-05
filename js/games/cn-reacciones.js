// Preicfes · Ciencias · juegos del mundo «icf-cn-reacciones» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNREA = (() => {
  const R = x => Math.round(x);
  const r1 = x => Math.round(x * 10) / 10;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = (texto, esc = 'drag') => [[esc, texto, { tile: '●', slot: 'ahí' }]];

  // ── Rieles: una regla horizontal con su ficha, su rótulo a la izquierda y, a la derecha, lo que puso el estudiante.
  const rx = (r, x) => r.x0 + (x - r.min) / (r.max - r.min) * r.w;
  const rd = (r, px) => r.min + (px - r.x0) / r.w * (r.max - r.min);
  const asaH = (k, r) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => rd(r, x) });
  const riel = (K, r, etq, val) => {
    let s = K.t(r.x0 - 12, r.y + 4, etq, 's tm', 'end') + K.l(r.x0, r.y, r.x0 + r.w, r.y, 'lm gr');
    for (let q = r.min; q <= r.max + 1e-9; q += r.marca || r.paso || 1) s += K.l(rx(r, q), r.y - 3, rx(r, q), r.y + 3, 'lm');
    return s + K.t(r.x0 + r.w + 12, r.y + 4, val, 's ta', 'start');
  };

  // ── Moléculas: los átomos grandes en fila con su letra y los hidrógenos alrededor (bolitas claras).
  const AT = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', S: 'fg', Fe: 'fv', Mg: 'fo', Na: 'fg' };
  const mol = (K, x, y, at, e = 1, letra = true) => {
    const big = [], h = [];
    at.forEach(([el, n]) => { for (let i = 0; i < n; i++) (el === 'H' ? h : big).push(el); });
    if (!big.length) big.push(...h.splice(0));
    const w = (big.length - 1) * 12 * e;
    let s = '';
    h.forEach((_, i) => { const a = (i + 0.5) / h.length * 2 * Math.PI + 0.6; s += K.c(x + Math.cos(a) * (w / 2 + 10 * e), y + Math.sin(a) * 11 * e, 3.6 * e, 'fc'); });
    big.forEach((el, i) => { s += K.c(x - w / 2 + i * 12 * e, y, 6.8 * e, AT[el] || 'fc') + (letra ? K.t(x - w / 2 + i * 12 * e, y + 4, el, 's') : ''); });
    return s;
  };
  const cuenta = (lado, ks) => { const t = {}; lado.forEach(([, at], i) => at.forEach(([el, n]) => { t[el] = (t[el] || 0) + n * ks[i]; })); return t; };
  const dice = t => Object.keys(t).map(el => `${el}: ${r1(t[el])}`).join(' · ');

  // ── La balanza de dos platos: `ang` en grados (positivo: baja la izquierda). Lo de cada plato se dibuja desde (0, 0).
  const balanza = (K, cx, cy, L, ang, izq, der, pie = 84) => {
    const a = ang * Math.PI / 180, dx = L * Math.cos(a), dy = L * Math.sin(a);
    const plato = (x, y, inner) => K.l(x, y, x, y + 14, 'lm') + `<g transform="translate(${K.n(x)} ${K.n(y + 14)})">${inner}</g>`;
    return K.p([[cx - 9, cy + pie], [cx + 9, cy + pie], [cx + 3, cy], [cx - 3, cy]], 'fz') + K.l(cx - 30, cy + pie, cx + 30, cy + pie, 'gr')
      + K.l(cx - dx, cy + dy, cx + dx, cy - dy, 'gr') + K.c(cx, cy, 4, 'fk') + plato(cx - dx, cy + dy, izq) + plato(cx + dx, cy - dy, der);
  };
  const burbujas = (K, x, y, alto, reloj, n = 4, cls = 'fn') => Array.from({ length: n }, (_, i) => { const u = ((reloj || 0) * 0.5 + i / n) % 1; return K.c(x + Math.sin(i * 2.3 + u * 5) * 5 + (i % 2 ? 6 : -6), y - u * alto, 2 + (i % 3), cls); }).join('');
  const sello = (K, x, y, w, ok, txt) => K.r(x - w / 2, y - 14, w, 20, ok ? 'bien' : 'mal', 4) + K.t(x, y, txt, 's');

  // ══ icf-cn-reacciones-1 · Reacciones y conservación ══

  // ¿Misma sustancia o sustancia nueva? Cada caso trae una señal a la vista (burbujas, color…) y una ficha que se lleva a un lado.
  // La trampa: una señal no es prueba (el agua que hierve burbujea y sigue siendo agua). Al comprobar se ve qué había al final.
  const MN = { y: i => 62 + i * 44, x: v => 262 + (v - 1) * 46 };
  XG.tacto('reacciones-misma-o-nueva', {
    guia: G('Lleva la ficha de cada caso a «misma» o a «nueva», según lo que queda al final.'),
    pie: 'Lleva cada ficha a un lado.', alto: p => 52 + p.casos.length * 44, vive: true,
    ini: p => Object.fromEntries(p.casos.map((_, i) => [`c${i}`, 1])),
    asas: p => p.casos.map((_, i) => ({ k: `c${i}`, min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [MN.x(v[`c${i}`]), MN.y(i)], de: x => 1 + (x - 262) / 46 })),
    ok: (v, p) => p.casos.every((c, i) => v[`c${i}`] === (c.n ? 2 : 0)),
    sol: p => Object.fromEntries(p.casos.map((c, i) => [`c${i}`, c.n ? 2 : 0])),
    texto: p => p.casos.map(c => `${c.t}: ${c.n ? 'sustancia nueva' : 'la misma sustancia'}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = K.t(262, 16, 'la sustancia es…', 's tm') + K.t(216, 32, 'la misma', 's') + K.t(308, 32, 'nueva', 's');
      p.casos.forEach((c, i) => {
        const y = MN.y(i), x = v[`c${i}`], bien = x === (c.n ? 2 : 0);
        s += K.r(8, y - 19, 324, 38, 'fc', 8) + K.t(18, y - 2, c.t, '', 'start') + K.t(18, y + 13, f > 0.5 ? c.fin : c.s, `s ${f > 0.5 ? (c.n ? 'tf' : 'ta') : 'tm'}`, 'start')
          + K.l(216, y, 308, y, 'lm gr') + K.c(216, y, 3, 'fM') + K.c(308, y, 3, 'fM');
        if (c.burb && f < 0.5) s += burbujas(K, 186, y + 14, 26, (mem.reloj || 0) + i, 3);
        if (f >= 1) s += K.c(MN.x(x), y, 15, bien ? 'bien' : 'mal') + K.t(MN.x(x), y + 4, bien ? '✓' : '✗', 's');
        else if (f > 0) s += K.c(MN.x(x), y, 11, 'fa');
      });
      return s;
    },
    aviso(v, p) {
      const i = p.casos.findIndex((c, j) => v[`c${j}`] !== (c.n ? 2 : 0)), c = p.casos[Math.max(0, i)];
      if (v[`c${Math.max(0, i)}`] === 1) return `Te faltó decidir «${c.t}»: pregúntate si al final hay una sustancia que antes no estaba.`;
      return c.n ? `En «${c.t}» lo que queda ya no se comporta como lo que había: mira si apareció algo con otras propiedades.`
        : `En «${c.t}» hay una señal, pero una señal no es prueba: lo que queda al final, ¿es otra sustancia o la misma en otra forma?`;
    },
    bien: () => 'Burbujas, color o calor son pistas. La prueba es que al final haya una sustancia que antes no estaba.',
  });

  // Contar átomos: se ponen moléculas de dos sustancias hasta tener justo los átomos pedidos. Coeficiente (cuántas moléculas) por
  // subíndice (cuántos átomos en cada una). Los totales no se ven hasta comprobar.
  const CA = { a: { x0: 124, w: 140, y: 190 }, b: { x0: 124, w: 140, y: 220 } };
  const caR = (p, k) => ({ ...CA[k], min: 0, max: p.max });
  const caTot = (v, p) => cuenta(p.mols.map(m => [m.f, m.at]), [v.a, v.b]);
  XG.tacto('reacciones-cuenta-atomos', {
    guia: G('Mueve las dos fichas: cada una pone o quita moléculas de su sustancia.'),
    pie: 'Pon moléculas de cada sustancia.', alto: () => 242,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map(k => asaH(k, caR(p, k))),
    ok: (v, p) => { const t = caTot(v, p); return Object.keys(p.meta).every(el => t[el] === p.meta[el]); },
    sol: p => p.sol, texto: p => `${p.sol.a} de ${p.mols[0].f} y ${p.sol.b} de ${p.mols[1].f}`,
    dib(v, K, p, f) {
      const t = caTot(v, p);
      let s = K.t(170, 18, `Meta: ${Object.keys(p.meta).map(el => `${p.meta[el]} átomos de ${el}`).join(' y ')}`, 's tg');
      p.mols.forEach((m, j) => {
        const x0 = 12 + j * 162, n = R(j ? v.b : v.a);
        s += K.r(x0, 28, 154, 132, 'fc', 8) + K.t(x0 + 77, 154, m.f, 's tm');
        for (let i = 0; i < n; i++) s += mol(K, x0 + 40 + (i % 2) * 74, 50 + Math.floor(i / 2) * 34, m.at, 1);
        s += riel(K, caR(p, j ? 'b' : 'a'), m.f, `${n}`);
      });
      if (f > 0) s += K.f(f, sello(K, 170, 174, 190, Object.keys(p.meta).every(el => t[el] === p.meta[el]), `tienes ${dice(t)}`));
      return s;
    },
    aviso(v, p) {
      const t = caTot(v, p), el = Object.keys(p.meta).find(e => t[e] !== p.meta[e]) || Object.keys(p.meta)[0], m = p.mols.filter(q => q.at.some(a => a[0] === el));
      return `De ${el} tienes ${r1(t[el] || 0)}: ${m.length > 1 ? `está en las dos sustancias, así que se suman los de ${m[0].f} y los de ${m[1].f}` : `solo lo trae ${m[0].f}, y cada molécula trae los que dice su subíndice`}.`;
    },
    bien: (v, p) => `Moléculas por subíndice: ${p.mols.map((m, j) => m.at.map(([el, n]) => `${j ? v.b : v.a} × ${n} ${el}`).join(', ')).join('; ')}.`,
  });

  // La balanza de átomos: se arma la ecuación con tres coeficientes y se suelta el seguro. Si a un lado hay más átomos, se inclina.
  // Nivelada con números más grandes de la cuenta no vale: se pide la receta más pequeña.
  const TR = (p, i, n = 3) => ({ x0: 104, w: 160, y: (n === 3 ? 176 : 190) + i * 26, min: 1, max: p.max[i] || p.max });
  const baKs = v => [v.k0, v.k1, v.k2];
  const baLados = (v, p) => { const ks = baKs(v), ni = p.izq.length; return [cuenta(p.izq, ks.slice(0, ni)), cuenta(p.der, ks.slice(ni))]; };
  const baIgual = (v, p) => { const [a, b] = baLados(v, p); return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(el => a[el] === b[el]); };
  const baPeso = (t, p) => Object.keys(t).reduce((s, el) => s + t[el] * (p.masa[el] || 1), 0);
  XG.ensayo('reacciones-balanza-atomos', {
    guia: G('Mueve cuántas moléculas hay de cada sustancia y toca ▶: se suelta la balanza.'),
    pie: 'Arma la ecuación y suelta la balanza.', alto: () => 248, ms: 1700, intentos: 3,
    lanza: () => [310, 202],
    ini: () => ({ k0: 1, k1: 1, k2: 1 }),
    asas: p => [0, 1, 2].map(i => asaH(`k${i}`, TR(p, i))),
    logra: (v, p) => baKs(v).every((k, i) => k === p.sol[i]),
    resultado(v, p) {
      const [a, b] = baLados(v, p);
      if (baIgual(v, p)) return baKs(v).every((k, i) => k === p.sol[i]) ? 'Quedó nivelada: los mismos átomos a los dos lados.' : 'Quedó nivelada, pero se puede con menos moléculas de cada una.';
      return `Se inclinó: a la izquierda hay ${dice(a)} y a la derecha, ${dice(b)}.`;
    },
    sol: p => ({ k0: p.sol[0], k1: p.sol[1], k2: p.sol[2] }),
    texto: p => [...p.izq, ...p.der].map(([f], i) => `${p.sol[i] > 1 ? p.sol[i] : ''}${f}`).join(' , ').replace(' , ', ' + ').replace(' , ', ' → '),
    aviso: (v, p) => (baIgual(v, p) ? 'Está balanceada, pero no con los números más pequeños: divide todos entre lo mismo.' : 'Cuenta cada clase de átomo a los dos lados, cambia un solo coeficiente y vuelve a contar. Los subíndices no se tocan.'),
    bien(v, p) { const [a] = baLados(v, p); return `A cada lado quedan ${dice(a)}: los mismos átomos, reacomodados.`; },
    dib(v, K, p, t, mem) {
      const [a, b] = baLados(v, p), d = baPeso(a, p) - baPeso(b, p), ang = t > 0 ? tope(d, -1, 1) * 7 * Math.min(1, t * 1.6) * (baIgual(v, p) ? 0 : 1) || 0 : 0;
      const todos = [...p.izq, ...p.der], ni = p.izq.length;
      const lado = (ms, k0) => K.l(-70, 52, 70, 52, 'gr') + ms.map(([, at], j) => Array.from({ length: R(baKs(v)[k0 + j]) }, (_, i) => mol(K, -58 + i * 23, 14 + j * 24, at, 0.72, false)).join('')).join('');
      let s = balanza(K, 170, 30, 86, ang, lado(p.izq, 0), lado(p.der, ni), 100);
      s += K.t(170, 14, t > 0 ? '' : 'con seguro', 's tm');
      mem.rastros.forEach((q, j) => { s += K.t(12, 14 + j * 13, `${baKs(q.v).join(' · ')}  ✗`, 's tm rastro', 'start'); });
      if (t >= 1) s += sello(K, 84, 152, 150, baIgual(v, p), dice(a)) + sello(K, 256, 152, 150, baIgual(v, p), dice(b));
      todos.forEach(([f], i) => { s += riel(K, TR(p, i), `${i < ni ? '' : '→ '}${f}`, `${R(baKs(v)[i])}`); });
      return s;
    },
  });

  // La madera que «perdió» masa: dos pilas de masa, lo que entra (madera y oxígeno del aire) y lo que sale (ceniza y gases).
  // Se estira la barra de los gases hasta que las cuentas cuadren. El error típico: olvidar el oxígeno que entró.
  const HU = { base: 196, u: 1.2 };
  const huG = p => p.a[1] + p.b[1] - p.c[1];
  XG.tacto('reacciones-humo-pesa', {
    guia: G('Sube la barra de los gases hasta la masa que tuvieron que llevarse.'),
    pie: 'Estira la barra de los gases.', alto: () => 228, vive: true,
    ini: () => ({ g: 0 }),
    asas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [248, HU.base - (p.c[1] + v.g) * HU.u], de: (x, y) => (HU.base - y) / HU.u - p.c[1] }],
    ok: (v, p) => v.g === huG(p),
    sol: p => ({ g: huG(p) }), texto: p => `${huG(p)} g de gases`,
    vivo: (v, p) => `$${p.a[1]} + ${p.b[1]} \\;\\to\\; ${p.c[1]} + ${r1(v.g)}$`,
    dib(v, K, p, f, mem) {
      const h = x => x * HU.u, yA = HU.base - h(p.a[1]), yB = yA - h(p.b[1]), yC = HU.base - h(p.c[1]), yG = yC - h(v.g);
      let s = K.t(92, 16, 'lo que entra', 's tm') + K.t(248, 16, 'lo que sale', 's tm') + K.l(20, HU.base, 320, HU.base, 'lm')
        + K.r(62, yA, 60, h(p.a[1]), 'fz', 2) + K.t(92, yA + h(p.a[1]) / 2 + 4, `${p.a[1]} g`, 's') + K.t(56, yA + h(p.a[1]) / 2 + 4, p.a[0], 's tm', 'end')
        + K.r(62, yB, 60, h(p.b[1]), 'fa', 2) + K.t(92, yB + h(p.b[1]) / 2 + 4, `${p.b[1]} g`, 's') + K.t(56, yB + h(p.b[1]) / 2 - 3, p.b[0], 's tm', 'end') + K.t(56, yB + h(p.b[1]) / 2 + 11, 'del aire', 's tm', 'end')
        + K.ar(134, 120, 196, 120, 'lm') + K.t(165, 110, 'arde', 's tf')
        + K.r(218, yC, 60, h(p.c[1]), 'fk', 1) + K.t(286, HU.base - 14, p.c[0], 's tm', 'start') + K.t(286, HU.base - 1, `${p.c[1]} g`, 's tm', 'start')
        + K.r(218, yG, 60, h(v.g), 'fg', 2) + (v.g > 14 ? K.t(248, yG + h(v.g) / 2 + 4, `${r1(v.g)} g`, 's') : '') + K.t(286, Math.min(HU.base - 32, yG + 12), 'gases', 's tm', 'start');
      if (f <= 0) s += burbujas(K, 248, yG - 18, 22, mem.reloj, 3);
      if (f > 0) s += K.f(f, K.l(40, yB, 300, yB, `${v.g === huG(p) ? 'lo' : 'lf'} d`) + K.t(170, yB - 6, `entran ${p.a[1] + p.b[1]} g`, 's tm'));
      return s;
    },
    aviso: (v, p) => (v.g === p.a[1] - p.c[1] ? `Contaste solo la ${p.a[0]}. El ${p.b[0]} que se le unió al arder también pesa, y sale en los gases.`
      : v.g > huG(p) ? 'Sale más masa de la que entró: los átomos no se crean. Suma lo que entra y compáralo con lo que pusiste.' : 'Sale menos masa de la que entró: los átomos no se destruyen. Suma todo lo que entra, no solo lo que se ve.'),
    bien: (v, p) => `Entran ${p.a[1]} + ${p.b[1]} = ${p.a[1] + p.b[1]} g y salen ${p.c[1]} + ${huG(p)}: la masa «perdida» se fue en los gases.`,
  });

  // El quemador: una molécula de combustible entra con oxígeno y salen CO₂ y agua. Se arma con tres fichas y se enciende.
  // Orden que enseña la lección: carbono, hidrógeno y el oxígeno de último (está en los dos productos).
  const quR = (p, i) => ({ x0: 104, w: 160, y: 182 + i * 26, min: 1, max: p.max[i] });
  const quFalla = (v, p) => (v.c !== p.C ? ['C', p.C, v.c] : 2 * v.h !== p.H ? ['H', p.H, 2 * v.h] : 2 * v.o !== 2 * v.c + v.h ? ['O', 2 * v.o, 2 * v.c + v.h] : null);
  XG.ensayo('reacciones-quemador-propano', {
    guia: G('Pon cuánto oxígeno entra y cuánto CO₂ y agua salen, y toca ▶ para encender.'),
    pie: 'Arma la combustión y enciéndela.', alto: () => 254, ms: 1800, intentos: 3, vive: true,
    lanza: () => [310, 208],
    ini: () => ({ o: 1, c: 1, h: 1 }),
    asas: p => ['o', 'c', 'h'].map((k, i) => asaH(k, quR(p, i))),
    logra: (v, p) => !quFalla(v, p),
    resultado(v, p) { const q = quFalla(v, p); return q ? `No cuadra el ${q[0] === 'C' ? 'carbono' : q[0] === 'H' ? 'hidrógeno' : 'oxígeno'}: entran ${r1(q[1])} átomos y salen ${r1(q[2])}.` : 'Combustión completa: todos los átomos quedaron en CO₂ y en agua.'; },
    sol: p => ({ c: p.C, h: p.H / 2, o: (2 * p.C + p.H / 2) / 2 }),
    texto: p => { const k = n => (n === 1 ? '' : n); return `${p.f} + ${k((2 * p.C + p.H / 2) / 2)}O₂ → ${k(p.C)}CO₂ + ${k(p.H / 2)}H₂O`; },
    aviso: () => 'Ve en orden: primero el carbono, luego el hidrógeno y de último el oxígeno, que está repartido en los dos productos.',
    bien: (v, p) => `${p.C} C dan ${p.C} CO₂; ${p.H} H dan ${p.H / 2} H₂O; oxígenos: ${2 * p.C} + ${p.H / 2} = ${2 * p.C + p.H / 2}, o sea ${(2 * p.C + p.H / 2) / 2} O₂.`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), c = R(v.c), h = R(v.h), llama = t > 0 ? 10 + 22 * Math.sin(Math.min(1, t) * Math.PI) : 8 + Math.sin((mem.reloj || 0) * 5) * 2;
      let s = K.r(8, 22, 132, 132, 'fc', 8) + K.r(200, 22, 132, 132, 'fc', 8) + K.t(74, 16, 'entra', 's tm') + K.t(266, 16, 'sale', 's tm')
        + mol(K, 74, 46, [['C', p.C], ['H', p.H]], 1) + K.t(74, 76, p.f, 's tm');
      for (let i = 0; i < o; i++) s += mol(K, 26 + (i % 4) * 32, 100 + Math.floor(i / 4) * 26, [['O', 2]], 0.8, false);
      for (let i = 0; i < c; i++) s += mol(K, 222 + i * 22, 44, [['C', 1], ['O', 2]], 0.55, false);
      for (let i = 0; i < h; i++) s += mol(K, 224 + i * 24, 110, [['O', 1], ['H', 2]], 0.8, false);
      s += K.t(266, 72, 'CO₂', 's tm') + K.t(266, 142, 'H₂O', 's tm')
        + K.r(160, 120, 20, 30, 'fz', 3) + K.p([[170, 118 - llama * 1.6], [170 - llama * 0.45, 118], [170 + llama * 0.45, 118]], 'ff');
      mem.rastros.forEach((q, j) => { s += K.t(170, 34 + j * 13, `${q.v.o}·${q.v.c}·${q.v.h} ✗`, 's tm rastro'); });
      if (t >= 1) { const q = quFalla(v, p); s += sello(K, 170, 168, 200, !q, q ? `${q[0]}: entran ${r1(q[1])}, salen ${r1(q[2])}` : 'cuadran C, H y O'); }
      return s + riel(K, quR(p, 0), 'O₂ que entra', `${o}`) + riel(K, quR(p, 1), 'CO₂ que sale', `${c}`) + riel(K, quR(p, 2), 'H₂O que sale', `${h}`);
    },
  });

  // El esquema de una reacción: cuántas sustancias entran, cuántas salen y qué pasa con el calor. Al comprobar dice la clase.
  const ES = { r: { x0: 150, w: 100, y: 176, min: 1, max: 3 }, p: { x0: 150, w: 100, y: 206, min: 1, max: 3 }, qy: q => 86 - q * 38 };
  const esClase = v => (v.r > 1 && v.p === 1 ? 'síntesis' : v.r === 1 && v.p > 1 ? 'descomposición' : 'ni síntesis ni descomposición');
  const esCalor = v => (v.q > 0 ? 'exotérmica' : v.q < 0 ? 'endotérmica' : 'sin cambio de calor');
  XG.tacto('reacciones-esquema-clase', {
    guia: G('Con las fichas de abajo pon cuántas sustancias entran y salen; con la del termómetro, el calor.'),
    pie: 'Arma el esquema de la reacción.', alto: () => 228, vive: true,
    ini: () => ({ r: 1, p: 1, q: 0 }),
    asas: () => [asaH('r', ES.r), asaH('p', ES.p), { k: 'q', min: -1, max: 1, paso: 1, cara: XG.asa.v, en: v => [304, ES.qy(v.q)], de: (x, y) => (86 - y) / 38 }],
    ok: (v, p) => v.r === p.r && v.p === p.p && v.q === p.q,
    sol: p => ({ r: p.r, p: p.p, q: p.q }), texto: p => `${esClase(p)}, ${esCalor(p)}`,
    dib(v, K, p, f, mem) {
      const nr = R(v.r), np = R(v.p), caja = (x, n) => Array.from({ length: n }, (_, i) => K.r(x, 86 - n * 17 + i * 34 - 13 + 17, 70, 26, 'fa', 6)).join('');
      let s = K.t(53, 16, 'entran', 's tm') + K.t(193, 16, 'salen', 's tm') + caja(18, nr) + caja(158, np) + K.ar(96, 86, 150, 86, 'gr')
        + K.r(296, 30, 16, 112, 'fc', 8) + K.c(304, 148, 12, v.q > 0 ? 'ff' : v.q < 0 ? 'fa' : 'fc') + K.l(304, 142, 304, ES.qy(v.q), v.q > 0 ? 'lf gr' : 'la gr')
        + K.t(284, 52, 'libera', 's tm', 'end') + K.t(284, 128, 'absorbe', 's tm', 'end') + K.t(304, 20, 'calor', 's tm');
      if (v.q && f <= 0) for (let i = 0; i < 3; i++) { const u = ((mem.reloj || 0) * 0.6 + i / 3) % 1; s += K.arc(304, 148, 16 + u * 14, 200, 340, v.q > 0 ? 'lf' : 'la'); }
      s += riel(K, ES.r, 'entran', `${nr}`) + riel(K, ES.p, 'salen', `${np}`);
      if (f > 0) s += K.f(f, sello(K, 130, 150, 236, v.r === p.r && v.p === p.p && v.q === p.q, `${esClase(v) === esClase({ r: 2, p: 2 }) ? 'otra clase' : esClase(v)} · ${v.q ? esCalor(v) : 'sin calor'}`));
      return s;
    },
    aviso: (v, p) => (v.r !== p.r || v.p !== p.p ? 'Cuenta las sustancias, no las moléculas: ¿cuántas distintas había antes y cuántas distintas hay después?'
      : 'Fíjate en lo que se siente alrededor: si se calienta, la reacción soltó calor; si se enfría, lo tomó de su entorno.'),
    bien: (v, p) => `${p.r === 1 ? 'Una sola sustancia da varias' : 'Varias sustancias dan una sola'}: ${esClase(p)}. Y como ${p.q > 0 ? 'calienta lo que la rodea, es exotérmica' : 'enfría lo que la rodea, es endotérmica'}.`,
  });

  // En movimiento: la balanza después de la reacción. Se lleva la aguja a lo que marcará y, al soltarla, la reacción ocurre.
  // Tres casos: el gas que se escapa, el frasco tapado y el clavo que gana oxígeno del aire.
  const BD = { x: (t, g) => 30 + (g - t.min) / (t.max - t.min) * 280, y: 174 };
  XG.suelta('reacciones-balanza-despues', {
    guia: G('Lleva la aguja a lo que marcará la balanza al final y suéltala: la reacción ocurre.'),
    alto: 204, ms: 2000, pie: 'Lleva la aguja y suéltala.',
    asa: t => ({ min: t.min, max: t.max, paso: 1, ini: t.min, cara: XG.asa.h, en: x => [BD.x(t, x), BD.y], de: px => t.min + (px - 30) / 280 * (t.max - t.min) }),
    meta: t => t.antes + t.cambia,
    dib(t, x, K, p, f) {
      const real = t.antes + t.cambia * f, fin = t.antes + t.cambia;
      let s = K.r(96, 112, 148, 14, 'fz', 4) + K.r(130, 126, 80, 22, 'fc', 4) + K.t(170, 142, f > 0 ? `${r1(real)} g` : `${t.antes} g`, 's ta')
        + K.t(170, 18, t.nom, 's tm');
      if (t.clavo) s += K.r(120, 100, 100, 7, f > 0.3 ? 'ff' : 'fz', 3) + K.p([[220, 100], [232, 103.5], [220, 107]], f > 0.3 ? 'ff' : 'fz') + (f > 0 ? Array.from({ length: 4 }, (_, i) => mol(K, 130 + i * 28, 40 + f * 44 + (i % 2) * 8, [['O', 2]], 0.7, false)).join('') : '');
      else {
        s += K.p([[140, 112], [200, 112], [196, 44], [144, 44]], 'fc') + K.r(144, 70, 52, 42, 'fa', 2) + (t.tapa ? K.r(138, 34, 64, 11, 'fz', 3) : '');
        if (f > 0) for (let i = 0; i < 5; i++) { const u = (f * 1.6 + i / 5) % 1, y = 108 - u * (t.tapa ? 56 : 96); s += K.c(152 + i * 9, t.tapa ? Math.max(50, y) : y, 3, 'fn'); }
      }
      for (let g = t.min; g <= t.max; g++) s += K.l(BD.x(t, g), BD.y - (g % 5 ? 3 : 6), BD.x(t, g), BD.y + (g % 5 ? 3 : 6), 'lm') + (g % 5 ? '' : K.t(BD.x(t, g), BD.y + 22, g, 's tm'));
      s += K.l(30, BD.y, 310, BD.y, 'lm');
      if (f > 0) s += K.p([[BD.x(t, x), BD.y - 6], [BD.x(t, x) - 7, BD.y - 20], [BD.x(t, x) + 7, BD.y - 20]], f >= 1 ? (x === fin ? 'fo' : 'ff') : 'fa') + (f >= 1 && x !== fin ? K.p([[BD.x(t, fin), BD.y - 6], [BD.x(t, fin) - 7, BD.y - 20], [BD.x(t, fin) + 7, BD.y - 20]], 'fo') : '');
      return s;
    },
    falla: (t, x) => `La balanza marcó ${t.antes + t.cambia} g, no ${x} g: ${t.tapa ? 'con la tapa puesta el gas no puede salir y sigue pesando adentro' : t.cambia < 0 ? 'el gas que se escapa se lleva su masa' : 'el oxígeno del aire que se le une también pesa'}.`,
    cuenta: t => (t.cambia ? `$${t.antes} ${t.cambia < 0 ? '-' : '+'} ${Math.abs(t.cambia)} = ${t.antes + t.cambia}$ g` : `$${t.antes}$ g: nada entra ni sale`),
  });

  // ══ icf-cn-reacciones-2 · Estequiometría ══

  // La masa molar en la balanza: a un lado, un mol de la sustancia; al otro, las pesas que el estudiante pone. Tiene seguro:
  // solo al comprobar se suelta y se ve si se quedó corta o larga. El error típico es contar un átomo de cada clase.
  const MM = { x0: 60, w: 232, y: 202 };
  const mmM = p => p.at.reduce((s, [el, n]) => s + n * p.m[el], 0);
  const mmR = p => ({ ...MM, min: p.min, max: p.max, marca: 10 });
  XG.tacto('reacciones-masa-molar', {
    guia: G('Mueve la ficha para poner pesas: tienen que pesar lo mismo que un mol.'),
    pie: 'Pon las pesas que equilibran un mol.', alto: () => 226,
    ini: p => ({ g: p.min }),
    asas: p => [asaH('g', mmR(p))],
    ok: (v, p) => v.g === mmM(p),
    sol: p => ({ g: mmM(p) }), texto: p => `${mmM(p)} g por mol`,
    dib(v, K, p, f) {
      const M = mmM(p), ang = f > 0 ? tope((M - v.g) / 6, -1, 1) * 8 * f : 0, dec = Math.floor(v.g / 10), uni = R(v.g - dec * 10);
      const izq = K.l(-56, 50, 56, 50, 'gr') + K.p([[-22, 50], [22, 50], [14, 6], [-14, 6]], 'fc') + mol(K, 0, 30, p.at, 0.8, false) + K.t(0, 66, `1 mol de ${p.nom}`, 's tm');
      let der = K.l(-56, 50, 56, 50, 'gr');
      for (let i = 0; i < dec; i++) der += K.r(-50 + (i % 4) * 22, 36 - Math.floor(i / 4) * 16, 20, 14, 'fz', 2);
      for (let i = 0; i < uni; i++) der += K.c(42, 44 - i * 5, 2.4, 'fk');
      let s = balanza(K, 170, 44, 96, ang, izq, der, 112) + K.t(14, 16, p.f, 'b', 'start') + K.t(326, 16, Object.keys(p.m).map(el => `${el} = ${p.m[el]}`).join(' · '), 's tg', 'end');
      if (f <= 0) s += K.t(170, 36, 'con seguro', 's tm');
      if (f >= 1) s += sello(K, 170, 176, 150, v.g === M, v.g === M ? 'nivelada' : v.g < M ? 'faltan pesas' : 'sobran pesas');
      return s + riel(K, mmR(p), 'pesas', `${R(v.g)} g`);
    },
    aviso(v, p) {
      const uno = p.at.reduce((s, [el]) => s + p.m[el], 0);
      return v.g === uno ? 'Sumaste un átomo de cada clase. El subíndice dice cuántos hay de cada uno: cada átomo aporta su masa.' : `${v.g < mmM(p) ? 'Faltan' : 'Sobran'} pesas. Lee la fórmula átomo por átomo: multiplica la masa de cada uno por su subíndice y suma.`;
    },
    bien: (v, p) => `${p.at.map(([el, n]) => `${n} × ${p.m[el]}`).join(' + ')} = ${mmM(p)} g: eso pesa un mol de ${p.nom}.`,
  });

  // La cuchara de moles: del frasco se sacan «paquetes» de un mol. Se arma cuánto pesa un paquete y cuántos caben, y se lanza:
  // la cuchara saca los paquetes y la balanza dice qué quedó. Cadena de dos pasos: masa molar y luego dividir.
  const GM = { m: p => ({ x0: 116, w: 150, y: 190, min: p.mmin, max: p.mmax, marca: 10 }), n: p => ({ x0: 116, w: 150, y: 220, min: 1, max: p.nmax }) };
  XG.ensayo('reacciones-gramos-moles', {
    guia: G('Pon cuánto pesa un mol y cuántos moles hay en el frasco, y toca ▶: la cuchara los saca.'),
    pie: 'Arma el paquete de un mol y cuántos caben.', alto: () => 242, ms: 2200, intentos: 3,
    lanza: () => [312, 204],
    ini: p => ({ mm: p.mmin, n: 1 }),
    asas: p => [asaH('mm', GM.m(p)), asaH('n', GM.n(p))],
    logra: (v, p) => v.mm === mmM(p) && v.n * v.mm === p.g,
    resultado: (v, p) => (v.mm !== mmM(p) ? `Un paquete de ${r1(v.mm)} g no es un mol de ${p.nom}: sacaste ${r1(v.n * v.mm)} g y no dice nada.`
      : v.n * v.mm === p.g ? `Salieron ${v.n} paquetes de un mol y el frasco quedó vacío.` : `El paquete está bien, pero ${v.n * v.mm > p.g ? 'el frasco no alcanzó para tantos' : `quedaron ${p.g - v.n * v.mm} g en el frasco`}.`),
    sol: p => ({ mm: mmM(p), n: p.g / mmM(p) }), texto: p => `${p.g} g ÷ ${mmM(p)} g = ${p.g / mmM(p)} moles`,
    aviso: (v, p) => (v.mm !== mmM(p) ? 'Primero el paquete: suma las masas de todos los átomos de la fórmula, cada una por su subíndice.' : 'El paquete ya está bien. Ahora mira cuántos de esos paquetes caben en los gramos del frasco.'),
    bien: (v, p) => `${p.at.map(([el, n]) => `${n > 1 ? `${n} × ` : ''}${p.m[el]}`).join(' + ')} = ${mmM(p)} g por mol; ${p.g} ÷ ${mmM(p)} = ${p.g / mmM(p)} moles.`,
    lee: (v, p) => `$${r1(v.n)} \\times ${r1(v.mm)} = ${r1(v.n * v.mm)}\\ \\text{g}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), sac = t > 0 ? Math.min(n, Math.floor(t * n + 1e-6)) : 0, queda = Math.max(0, p.g - sac * v.mm), niv = 70 * queda / p.g;
      let s = K.t(14, 16, p.f, 'b', 'start') + K.t(326, 16, Object.keys(p.m).map(el => `${el} = ${p.m[el]}`).join(' · '), 's tg', 'end')
        + K.r(22, 44, 76, 84, 'fc', 6) + K.r(26, 124 - niv, 68, niv, 'fz', 3) + K.r(16, 34, 88, 12, 'fz', 4) + K.t(60, 70, p.nom, 's tm')
        + K.r(12, 130, 96, 12, 'fz', 4) + K.r(30, 144, 60, 20, 'fc', 4) + K.t(60, 159, `${t > 0 ? r1(queda) : p.g} g`, 's ta');
      for (let i = 0; i < n; i++) { const lleno = i < sac, x = 126 + (i % 4) * 50, y = 52 + Math.floor(i / 4) * 54; s += K.p([[x, y], [x + 40, y], [x + 34, y + 34], [x + 6, y + 34]], 'fc') + (lleno ? K.p([[x + 3, y + 14], [x + 37, y + 14], [x + 34, y + 34], [x + 6, y + 34]], 'fz') + K.t(x + 20, y + 48, `${r1(v.mm)} g`, 's tm') : ''); }
      mem.rastros.forEach((q, j) => { s += K.t(326, 34 + j * 13, `${q.v.n} de ${q.v.mm} g ✗`, 's tm rastro', 'end'); });
      if (t >= 1) s += sello(K, 60, 180, 100, v.mm === mmM(p) && v.n * v.mm === p.g, queda > 0 ? 'sobra' : v.n * v.mm > p.g ? 'no alcanzó' : 'vacío');
      return s + riel(K, GM.m(p), 'gramos de 1 mol', `${R(v.mm)} g`) + riel(K, GM.n(p), 'moles', `${n}`);
    },
  });

  // La receta repetida: hay una cantidad de un reactivo y la ecuación balanceada. Se suben las barras del otro reactivo y del
  // producto. Al comprobar, las barras se parten en recetas completas.
  const RO = { base: 190, u: 8.4, x: [62, 170, 278] };
  const roV = p => p.hay / p.co[0];
  XG.tacto('reacciones-receta-oxido', {
    guia: G('Sube las dos barras: lo que se gasta del otro reactivo y lo que se forma.'),
    pie: 'Sube las dos barras.', alto: () => 228,
    ini: () => ({ o: 0, x: 0 }),
    asas: p => ['o', 'x'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [RO.x[i + 1], RO.base - v[k] * RO.u], de: (x, y) => (RO.base - y) / RO.u })),
    ok: (v, p) => v.o === roV(p) * p.co[1] && v.x === roV(p) * p.co[2],
    sol: p => ({ o: roV(p) * p.co[1], x: roV(p) * p.co[2] }), texto: p => `${roV(p) * p.co[1]} moles de ${p.nom[1]} y ${roV(p) * p.co[2]} de ${p.nom[2]}`,
    dib(v, K, p, f) {
      const vals = [p.hay, v.o, v.x], k = roV(p);
      let s = K.r(60, 6, 220, 26, 'fc', 6) + K.t(170, 24, p.eq, 'b') + K.l(16, RO.base, 324, RO.base, 'lm') + K.t(116, 120, '+', 'b tm') + K.ar(206, 116, 240, 116, 'lm');
      vals.forEach((x, i) => {
        const h = x * RO.u, cx = RO.x[i];
        s += K.r(cx - 24, RO.base - h, 48, h, i ? 'fa' : 'fz', 2) + K.t(cx, RO.base + 16, p.nom[i], 's') + K.t(cx, RO.base + 30, `${r1(x)} mol`, `s ${i ? 'ta' : 'tm'}`);
        if (f > 0) { let g = ''; for (let j = 1; j * p.co[i] <= x + 1e-9; j++) g += K.l(cx - 28, RO.base - j * p.co[i] * RO.u, cx + 28, RO.base - j * p.co[i] * RO.u, i && x !== k * p.co[i] ? 'lf d' : 'lo d'); s += K.f(f, g); }
      });
      if (f >= 1) s += K.t(16, 50, `${k} recetas completas`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => (v.o === p.co[1] && v.x === p.co[2] ? `Esa es la receta una sola vez. Con ${p.hay} moles de ${p.nom[0]} la receta se repite: todo crece las mismas veces.`
      : v.o === p.hay || v.x === p.hay ? 'No van de uno a uno: los coeficientes de la ecuación dicen cuánto de cada uno por receta.' : `Mira cuántas veces cabe la receta en el ${p.nom[0]} que hay y repite los otros dos coeficientes ese mismo número de veces.`),
    bien: (v, p) => `${p.hay} ÷ ${p.co[0]} = ${roV(p)} recetas: ${roV(p)} × ${p.co[1]} = ${v.o} de ${p.nom[1]} y ${roV(p)} × ${p.co[2]} = ${v.x} de ${p.nom[2]}.`,
  });

  // Los tanques del reactor: hay dos reactivos y una receta. Se predice cuánto producto sale y cuánto sobra de cada uno, y se
  // enciende: los tanques bajan de verdad. Una corrida fallida muestra cuál tanque se vació, pero no las cifras.
  const LT = { base: 150, u: 7.4, x: [44, 124, 262], r: (p, i) => ({ x0: 104, w: 160, y: 182 + i * 25, min: 0, max: [p.pmax, p.hay[0], p.hay[1]][i] }) };
  const ltReal = p => { const k = Math.min(Math.floor(p.hay[0] / p.co[0]), Math.floor(p.hay[1] / p.co[1])); return { k, x: k * p.co[2], a: p.hay[0] - k * p.co[0], b: p.hay[1] - k * p.co[1] }; };
  XG.ensayo('reacciones-limite-tanques', {
    guia: G('Predice cuánto producto sale y cuánto sobra de cada reactivo, y toca ▶ para encender el reactor.'),
    pie: 'Predice y enciende el reactor.', alto: () => 250, ms: 2400, intentos: 3,
    lanza: () => [312, 207],
    ini: () => ({ x: 0, a: 0, b: 0 }),
    asas: p => ['x', 'a', 'b'].map((k, i) => asaH(k, LT.r(p, i))),
    logra: (v, p) => { const q = ltReal(p); return v.x === q.x && v.a === q.a && v.b === q.b; },
    resultado(v, p) {
      const q = ltReal(p), mal = [v.x !== q.x && 'el producto', v.a !== q.a && `lo que sobra de ${p.nom[0]}`, v.b !== q.b && `lo que sobra de ${p.nom[1]}`].filter(Boolean);
      return mal.length ? `No coincidió ${mal.join(' ni ')}. Mira cuál tanque se vació.` : `Se acabó el ${q.a ? p.nom[1] : p.nom[0]}: ese era el reactivo límite.`;
    },
    sol: p => { const q = ltReal(p); return { x: q.x, a: q.a, b: q.b }; },
    texto: p => { const q = ltReal(p); return `${q.x} de ${p.nom[2]}; sobran ${q.a} de ${p.nom[0]} y ${q.b} de ${p.nom[1]}`; },
    aviso: (v, p) => (v.x === Math.floor(p.hay[1] / p.co[1]) * p.co[2] && ltReal(p).x !== v.x ? 'El que tiene menos moles no siempre es el que limita: divide lo que hay de cada uno entre lo que pide la receta.'
      : 'Averigua cuántas recetas permite cada reactivo por separado. El que permite menos manda; del otro sobra lo que no se usó.'),
    bien(v, p) { const q = ltReal(p); return `${p.nom[0]} alcanza para ${p.hay[0] / p.co[0]} recetas y ${p.nom[1]} para ${p.hay[1] / p.co[1]}: se hacen ${q.k}. Salen ${q.k} × ${p.co[2]} = ${q.x} y sobran ${q.a} y ${q.b}.`; },
    dib(v, K, p, t, mem) {
      const q = ltReal(p), niv = [p.hay[0] - (p.hay[0] - q.a) * t, p.hay[1] - (p.hay[1] - q.b) * t, q.x * t], pred = [v.a, v.b, v.x], cap = [p.hay[0], p.hay[1], p.pmax], bien = [v.a === q.a, v.b === q.b, v.x === q.x];
      let s = K.r(60, 2, 220, 24, 'fc', 6) + K.t(170, 19, p.eq, 'b');
      [0, 1, 2].forEach(i => {
        const x = LT.x[i], H = cap[i] * LT.u;
        s += K.r(x - 22, LT.base - H, 44, H, 'fc', 4) + K.r(x - 20, LT.base - niv[i] * LT.u, 40, niv[i] * LT.u, i === 2 ? 'fg' : 'fa', 2) + K.t(x, LT.base + 15, p.nom[i], 's')
          + (i < 2 ? K.t(x, LT.base - H - 6, `hay ${p.hay[i]}`, 's tm') : '');
        const y = LT.base - pred[i] * LT.u;
        s += K.p([[x + 24, y], [x + 34, y - 6], [x + 34, y + 6]], t >= 1 ? (bien[i] ? 'fo' : 'ff') : 'fG');
        mem.rastros.forEach(z => { const yz = LT.base - [z.v.a, z.v.b, z.v.x][i] * LT.u; s += K.p([[x - 24, yz], [x - 32, yz - 5], [x - 32, yz + 5]], 'fM rastro'); });
      });
      s += K.r(176, 96, 44, 54, 'fz', 6) + K.t(198, 128, t > 0 && t < 1 ? '···' : '', 's tc') + K.ar(148, 124, 174, 124, 'lm') + K.ar(222, 124, 238, 124, 'lm');
      return s + riel(K, LT.r(p, 0), `sale ${p.nom[2]}`, `${R(v.x)}`) + riel(K, LT.r(p, 1), `sobra ${p.nom[0]}`, `${R(v.a)}`) + riel(K, LT.r(p, 2), `sobra ${p.nom[1]}`, `${R(v.b)}`);
    },
  });

  // La electrólisis: se parte agua con corriente y salen dos gases. Tres fichas en cadena: gramos a moles, la receta, y de moles a
  // gramos de cada gas. Al comprobar, los tubos se llenan (dos volúmenes de H₂ por uno de O₂) y se ve si la masa cuadra.
  const EL = { n: p => ({ x0: 118, w: 150, y: 176, min: 0, max: p.nmax }), o: p => ({ x0: 118, w: 150, y: 202, min: 0, max: p.gmax, paso: p.paso, marca: p.paso * 5 }), h: p => ({ x0: 118, w: 150, y: 228, min: 0, max: p.gmax, paso: p.paso, marca: p.paso * 5 }) };
  const elSol = p => { const n = p.g / p.mm; return { n, o: n / 2 * 2 * p.m.O, h: n * 2 * p.m.H }; };
  XG.tacto('reacciones-electrolisis-gramos', {
    guia: G('Tres fichas: los moles de agua, los gramos de oxígeno y los gramos de hidrógeno que salen.'),
    pie: 'Arma la cadena de gramos a gramos.', alto: () => 248, vive: true,
    ini: () => ({ n: 0, o: 0, h: 0 }),
    asas: p => ['n', 'o', 'h'].map(k => asaH(k, EL[k](p))),
    ok: (v, p) => { const s = elSol(p); return v.n === s.n && v.o === s.o && v.h === s.h; },
    sol: p => elSol(p), texto: p => { const s = elSol(p); return `${s.n} moles de agua dan ${s.o} g de O₂ y ${s.h} g de H₂`; },
    dib(v, K, p, f, mem) {
      const suma = v.o + v.h;
      let s = K.r(60, 2, 220, 24, 'fc', 6) + K.t(170, 19, p.eq, 'b') + K.t(14, 44, `${p.g} g de agua`, 's ta', 'start') + K.t(14, 60, `H = ${p.m.H} · O = ${p.m.O}`, 's tg', 'start')
        + K.r(120, 110, 150, 40, 'fa', 6) + K.r(150, 40, 26, 92, 'fc', 4) + K.r(214, 40, 26, 92, 'fc', 4) + K.r(150, 40 + 80 * f, 26, 92 - 80 * f, 'fa', 2) + K.r(214, 40 + 40 * f, 26, 92 - 40 * f, 'fa', 2)
        + K.t(163, 36, 'H₂', 's tm') + K.t(227, 36, 'O₂', 's tm') + K.l(163, 132, 163, 146, 'gr') + K.l(227, 132, 227, 146, 'gr') + K.t(163, 162, '−', 's tm') + K.t(227, 162, '+', 's tm');
      if (f < 1) s += burbujas(K, 163, 128, 60, mem.reloj, 4) + burbujas(K, 227, 128, 60, (mem.reloj || 0) + 0.4, 2);
      if (f > 0) s += K.f(f, sello(K, 290, 84, 84, suma === p.g, `${r1(suma)} g`) + K.t(290, 62, 'gases:', 's tm') + K.t(290, 106, `agua: ${p.g} g`, 's tm'));
      return s + riel(K, EL.n(p), 'moles de agua', `${r1(v.n)}`) + riel(K, EL.o(p), 'gramos de O₂', `${r1(v.o)} g`) + riel(K, EL.h(p), 'gramos de H₂', `${r1(v.h)} g`);
    },
    aviso(v, p) {
      const s = elSol(p);
      if (v.n !== s.n) return 'Empieza por el agua: pasa sus gramos a moles dividiendo entre lo que pesa un mol de agua.';
      if (v.o + v.h !== p.g) return `Tus dos gases suman ${r1(v.o + v.h)} g y el agua pesaba ${p.g} g: la masa se conserva. Revisa la receta en moles y luego multiplica.`;
      return 'La suma cuadra, pero el reparto no: la receta da tantos moles de H₂ como de agua y la mitad de O₂, y cada gas tiene su propia masa molar.';
    },
    bien(v, p) { const s = elSol(p); return `${p.g} ÷ ${p.mm} = ${s.n} moles de agua; salen ${s.n} de H₂ (${s.n} × ${2 * p.m.H} = ${s.h} g) y ${s.n / 2} de O₂ (${s.n / 2} × ${2 * p.m.O} = ${s.o} g).`; },
  });

  // El medidor de rendimiento: primero hay que saber cuánto prometía la receta (moles por masa molar) y luego comparar con lo
  // que salió. Se gira la aguja; al comprobar aparece la barra de lo esperado junto a la de lo obtenido.
  const RM = { cx: 170, cy: 132, r: 92 };
  const rmEn = x => { const a = (180 - x * 1.8) * Math.PI / 180; return [RM.cx + RM.r * Math.cos(a), RM.cy - RM.r * Math.sin(a)]; };
  const rmDe = (x, y) => { let a = Math.atan2(RM.cy - y, x - RM.cx) * 180 / Math.PI; if (a < 0) a = x < RM.cx ? 180 : 0; return (180 - a) / 1.8; };
  const rmEsp = p => p.mol * p.mm;
  XG.tacto('reacciones-rendimiento-medidor', {
    guia: G('Gira la aguja del medidor hasta el rendimiento de la reacción.', 'turn'),
    pie: 'Gira la aguja hasta el rendimiento.', alto: () => 222,
    ini: () => ({ r: 0 }),
    asas: () => [{ k: 'r', min: 0, max: 100, paso: 5, cara: XG.asa.punto, en: v => rmEn(v.r), de: (x, y) => rmDe(x, y) }],
    ok: (v, p) => v.r === p.sale / rmEsp(p) * 100,
    sol: p => ({ r: p.sale / rmEsp(p) * 100 }), texto: p => `${p.sale} ÷ ${rmEsp(p)} = ${p.sale / rmEsp(p) * 100} %`,
    dib(v, K, p, f) {
      const [nx, ny] = rmEn(v.r), u = 1.3;
      let s = K.t(14, 16, p.eq, 'b', 'start') + K.t(326, 16, p.masas, 's tg', 'end') + K.arc(RM.cx, RM.cy, RM.r, 0, 180, 'lm gr');
      for (let q = 0; q <= 100; q += 10) { const [x, y] = rmEn(q), [tx, ty] = [RM.cx + (x - RM.cx) * 0.8, RM.cy + (y - RM.cy) * 0.8]; s += K.l(x, y, RM.cx + (x - RM.cx) * 0.92, RM.cy + (y - RM.cy) * 0.92, 'lm') + (q % 20 ? '' : K.t(tx, ty + 4, q, 's tm')); }
      s += K.l(RM.cx, RM.cy, RM.cx + (nx - RM.cx) * 0.86, RM.cy + (ny - RM.cy) * 0.86, 'la gr') + K.c(RM.cx, RM.cy, 5, 'fk') + K.t(RM.cx, RM.cy - 22, `${R(v.r)} %`, 'b ta')
        + K.t(14, 172, 'salió', 's tm', 'start') + K.r(76, 162, p.sale * u, 13, 'fg', 2) + K.t(82 + p.sale * u, 173, `${p.sale} g`, 's', 'start');
      s += K.t(14, 198, 'esperado', 's tm', 'start') + (f > 0 ? K.f(f, K.r(76, 188, rmEsp(p) * u, 13, 'fn', 2) + K.r(76, 188, rmEsp(p) * u * v.r / 100, 13, v.r === p.sale / rmEsp(p) * 100 ? 'fo' : 'ff', 2) + K.t(82 + rmEsp(p) * u, 199, `${rmEsp(p)} g`, 's', 'start')) : K.t(82, 199, '?', 's tm', 'start'));
      return s;
    },
    aviso: (v, p) => (v.r > p.sale / rmEsp(p) * 100 ? 'Te quedó muy alto. El rendimiento compara lo que salió con lo que la receta prometía: calcula primero esos gramos esperados.'
      : 'Te quedó bajo. Primero pasa los moles de producto que promete la receta a gramos, y luego mira qué parte de eso salió.'),
    bien: (v, p) => `Se esperaban ${p.mol} × ${p.mm} = ${rmEsp(p)} g. Salieron ${p.sale}: ${p.sale} ÷ ${rmEsp(p)} = ${p.sale / rmEsp(p)}, o sea ${p.sale / rmEsp(p) * 100} %.`,
  });

  // En movimiento: la mesa de la receta. Hay moléculas de dos reactivos; se lleva el contador a cuánto producto saldrá y, al
  // soltarlo, la receta se repite hasta que uno se acaba. Lo que sobra queda a la vista.
  const LR = { x: n => 40 + n * 21, y: 184 };
  const lrK = t => Math.min(Math.floor(t.hay[0] / t.co[0]), Math.floor(t.hay[1] / t.co[1]));
  XG.suelta('reacciones-llena-receta', {
    guia: G('Lleva el contador a las moléculas de producto que saldrán y suéltalo: la receta corre.'),
    alto: 214, ms: 2200, pie: 'Lleva el contador y suéltalo.',
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LR.x(x), LR.y], de: px => (px - 40) / 21 }),
    meta: t => lrK(t) * t.co[2],
    dib(t, x, K, p, f) {
      const k = lrK(t), ya = f > 0 ? Math.min(k, Math.floor(f * k + 1e-6) + (f >= 1 ? 0 : 0)) : 0, meta = k * t.co[2];
      let s = K.r(70, 2, 200, 24, 'fc', 6) + K.t(170, 19, t.eq, 'b');
      [0, 1].forEach(i => {
        s += K.t(12, 52 + i * 44, t.nom[i], 's', 'start');
        for (let j = 0; j < t.hay[i]; j++) { const usado = j < ya * t.co[i]; s += `<g${usado ? ' opacity="0.22"' : ''}>${mol(K, 62 + j * 23, 48 + i * 44, t.at[i], 0.72, false)}</g>`; }
        if (f >= 1 && t.hay[i] - k * t.co[i] > 0) s += K.t(330, 68 + i * 44, `sobran ${t.hay[i] - k * t.co[i]}`, 's tf', 'end');
      });
      s += K.l(12, 121, 328, 121, 'ls') + K.t(12, 140, t.nom[2], 's', 'start');
      for (let j = 0; j < ya * t.co[2]; j++) s += mol(K, 62 + j * 23, 136, t.at[2], 0.72, false);
      s += K.l(40, LR.y, 292, LR.y, 'lm');
      for (let n = 0; n <= 12; n++) s += K.l(LR.x(n), LR.y - 3, LR.x(n), LR.y + 3, 'lm') + (n % 2 ? '' : K.t(LR.x(n), LR.y + 20, n, 's tm'));
      if (f > 0) s += K.c(LR.x(x), LR.y, 9, f >= 1 ? (x === meta ? 'fo' : 'ff') : 'fa') + K.t(LR.x(x), LR.y - 14, x, 's');
      return s;
    },
    falla: (t, x) => `Salieron ${lrK(t) * t.co[2]} de ${t.nom[2]}, no ${x}: mira cuál reactivo se acabó primero y cuántas recetas alcanzó a dar.`,
    cuenta: t => `$${t.hay[0]} \\div ${t.co[0]} = ${r1(t.hay[0] / t.co[0])}$ y $${t.hay[1]} \\div ${t.co[1]} = ${r1(t.hay[1] / t.co[1])}$: ${lrK(t)} recetas, $${lrK(t)} \\cdot ${t.co[2]} = ${lrK(t) * t.co[2]}$`,
  });

  // ══ icf-cn-reacciones-3 · Ácidos, bases y pH ══

  // Los tubos con indicador: cada muestra tomó un color con el repollo morado o con el tornasol. Se sube la ficha de cada tubo
  // hasta ácida, neutra o básica. Al comprobar se ve qué ion manda en cada tubo.
  const RT = { x: (i, n) => 88 + i * (212 / (n - 1 || 1)), y: v => 226 - v * 27 };
  const COL = { rojo: 'ff', verde: 'fo', morado: 'fv', azul: 'fa' };
  XG.tacto('reacciones-repollo-tubos', {
    guia: G('Sube la ficha de cada tubo hasta el renglón que le toca: ácida, neutra o básica.'),
    pie: 'Sube la ficha de cada tubo.', alto: () => 246, vive: true,
    ini: p => Object.fromEntries(p.tubos.map((_, i) => [`t${i}`, 0])),
    asas: p => p.tubos.map((_, i) => ({ k: `t${i}`, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [RT.x(i, p.tubos.length), RT.y(v[`t${i}`])], de: (x, y) => (226 - y) / 27 })),
    ok: (v, p) => p.tubos.every((t, i) => v[`t${i}`] === t.z + 1),
    sol: p => Object.fromEntries(p.tubos.map((t, i) => [`t${i}`, t.z + 1])),
    texto: p => p.tubos.map((t, i) => `tubo ${i + 1}: ${['ácida', 'neutra', 'básica'][t.z]}`).join(', '),
    dib(v, K, p, f, mem) {
      const n = p.tubos.length;
      let s = '';
      ['ácida', 'neutra', 'básica'].forEach((z, j) => { s += K.l(58, RT.y(j + 1), 332, RT.y(j + 1), 'ls') + K.t(8, RT.y(j + 1) + 4, z, 's tm', 'start'); });
      p.tubos.forEach((t, i) => {
        const x = RT.x(i, n), bien = v[`t${i}`] === t.z + 1;
        s += K.t(x, 12, t.ind, 's tm') + K.r(x - 13, 18, 26, 84, 'fc', 12) + K.r(x - 11, 44 + Math.sin((mem.reloj || 0) * 2 + i) * 1.2, 22, 56, COL[t.col] || 'fc', 10) + K.t(x, 118, t.col, 's') + K.l(x, 124, x, 226, 'lr');
        if (f > 0) s += K.f(f, K.t(x, 36, ['H⁺', 'H⁺=OH⁻', 'OH⁻'][t.z], 's') + K.c(x, RT.y(v[`t${i}`]), 16, bien ? 'bien' : 'mal'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.tubos.findIndex((t, j) => v[`t${j}`] !== t.z + 1), t = p.tubos[Math.max(0, i)];
      if (v[`t${Math.max(0, i)}`] === 0) return `Falta el tubo ${Math.max(0, i) + 1}: súbelo al renglón que le corresponde por su color.`;
      return /tornasol/.test(t.ind) ? 'El tornasol no usa los mismos colores del repollo: solo tiene dos, uno para los ácidos y otro para las bases.'
        : `Revisa el tubo ${i + 1}: el repollo morado conserva su color solo en lo neutro; con un ácido se va hacia un lado y con una base hacia el otro.`;
    },
    bien: () => 'Repollo morado: rojo con ácido, morado en lo neutro y verde con base. Tornasol: rojo con ácido y azul con base.',
  });

  // Los dieces de la escala: A está fija. B y C se ponen según cuántas veces más o menos H⁺ tienen. Dos trampas: hacia dónde se
  // corre (más H⁺ es pH más bajo) y que cada paso vale por diez, no por uno.
  const PH = { x: q => 24 + q * 21, y: 112 };
  const escala = (K, y = PH.y) => { let s = K.l(PH.x(0), y, PH.x(14), y, 'gr'); for (let q = 0; q <= 14; q++) s += K.l(PH.x(q), y - 5, PH.x(q), y + 5, q === 7 ? 'gr' : 'lm') + K.t(PH.x(q), y + 20, q, 's tm'); return s; };
  const veces = n => (n === 0 ? 'igual que A' : `${Math.abs(n) > 6 ? 'muchísimas' : mil(10 ** Math.abs(n))} veces ${n > 0 ? 'menos' : 'más'} H⁺`);
  XG.tacto('reacciones-dieces-escala', {
    guia: G('Arrastra B y C sobre la escala de pH hasta donde les toca según sus H⁺.'),
    pie: 'Ubica B y C en la escala.', alto: () => 218,
    ini: p => ({ b: p.a, c: p.a }),
    asas: () => ['b', 'c'].map((k, i) => ({ k, min: 0, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PH.x(v[k]), 156 + i * 36], de: x => (x - 24) / 21 })),
    ok: (v, p) => v.b === p.a + p.kb && v.c === p.a + p.kc,
    sol: p => ({ b: p.a + p.kb, c: p.a + p.kc }), texto: p => `B en pH ${p.a + p.kb} y C en pH ${p.a + p.kc}`,
    dib(v, K, p, f) {
      let s = K.t(14, 18, `A tiene pH ${p.a}`, 's', 'start') + K.t(14, 36, `B: ${veces(p.kb)} que A`, 's ta', 'start') + K.t(14, 54, `C: ${veces(p.kc)} que A`, 's tg', 'start')
        + K.t(PH.x(0), 86, '← más ácido', 's tm', 'start') + K.t(PH.x(14), 86, 'más básico →', 's tm', 'end') + escala(K)
        + K.p([[PH.x(p.a), PH.y - 8], [PH.x(p.a) - 7, PH.y - 20], [PH.x(p.a) + 7, PH.y - 20]], 'fk') + K.t(PH.x(p.a), PH.y - 24, 'A', 's');
      ['b', 'c'].forEach((k, i) => {
        const x = PH.x(v[k]), y = 156 + i * 36, bien = v[k] === p.a + (i ? p.kc : p.kb);
        s += K.l(PH.x(0), y, PH.x(14), y, 'ls') + K.l(x, PH.y + 6, x, y, 'lr') + K.t(x < 290 ? x + 20 : x - 20, y + 4, k.toUpperCase(), `s ${i ? 'tg' : 'ta'}`, x < 290 ? 'start' : 'end');
        if (f > 0) s += K.f(f, K.t(x < 170 ? x + 36 : x - 36, y + 4, veces(R(v[k] - p.a)), `s ${bien ? 'to' : 'tf'}`, x < 170 ? 'start' : 'end'));
      });
      return s;
    },
    aviso(v, p) {
      const mb = v.b !== p.a + p.kb, d = mb ? v.b - p.a : v.c - p.a, k = mb ? p.kb : p.kc, quien = mb ? 'B' : 'C';
      if (d * k < 0 || d === 0) return `${quien} quedó del lado equivocado: tener más H⁺ es ser más ácido, y lo más ácido tiene el pH más bajo.`;
      return `${quien} va hacia ese lado, pero no ahí: cada paso de la escala vale por diez. Cuenta cuántos dieces hay que multiplicar para llegar al número.`;
    },
    bien: (v, p) => [['B', p.kb], ['C', p.kc]].map(([q, k]) => { const n = Math.abs(k); return n === 1 ? `10 es un solo diez: ${q} va un paso hacia lo ${k > 0 ? 'básico' : 'ácido'}.` : `${mil(10 ** n)} son ${n} dieces: ${q} va ${n} pasos hacia lo ${k > 0 ? 'básico' : 'ácido'}.`; }).join(' '),
  });

  // Diluir no es neutralizar: se predice el pH del jugo tras echarle agua (un paso por cada vez que el volumen se multiplica por
  // diez) y con muchísima agua más. Al lanzar, el medidor sube… y se frena en 7. Dos intentos: la corrida muestra el camino.
  const DL = { ya: 170, yb: 206 };
  const dlPasos = p => Math.round(Math.log10(p.veces));
  const dlPh = (p, t) => (t < 0.45 ? p.ph + dlPasos(p) * t / 0.45 : 7 - (7 - p.ph - dlPasos(p)) * Math.exp(-(t - 0.45) * 11));
  XG.ensayo('reacciones-diluye-limon', {
    guia: G('Pon las dos marcas de pH en la escala y toca ▶ para echar el agua.'),
    pie: 'Predice el pH al diluir y echa el agua.', alto: () => 232, ms: 3000, intentos: 2, vive: true,
    lanza: () => [306, 46],
    ini: p => ({ a: p.ph, b: p.ph }),
    asas: () => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PH.x(v[k]), i ? DL.yb : DL.ya], de: x => (x - 24) / 21 })),
    logra: (v, p) => v.a === p.ph + dlPasos(p) && v.b === 7,
    resultado: (v, p) => { const a = v.a === p.ph + dlPasos(p), b = v.b === 7; return a && b ? 'El medidor pasó por tu primera marca y se frenó en la segunda.' : `El medidor ${a ? 'sí' : 'no'} pasó por tu primera marca y ${b ? 'sí' : 'no'} terminó en la segunda.`; },
    sol: p => ({ a: p.ph + dlPasos(p), b: 7 }), texto: p => `pH ${p.ph + dlPasos(p)} y, con muchísima agua, pH 7`,
    aviso: (v, p) => (v.b > 7 ? 'El agua es neutra: por más que eches, un ácido no se vuelve base. Piensa en qué número se queda.'
      : v.b < 7 ? 'Con muchísima agua casi no quedan H⁺ del jugo en cada sorbo: lo que manda es el agua misma.' : 'Cada vez que el volumen se multiplica por diez, hay diez veces menos H⁺ en cada sorbo: un paso de pH. Cuenta los dieces.'),
    bien: (v, p) => `${mil(p.veces)} veces son ${dlPasos(p)} dieces: de pH ${p.ph} sube a ${p.ph + dlPasos(p)}. Con muchísima agua se acerca a 7 y no lo pasa: el agua no es una base.`,
    dib(v, K, p, t, mem) {
      const ph = t > 0 ? dlPh(p, t) : p.ph, niv = 20 + 46 * Math.min(1, t * 1.4), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1;
      let s = K.t(14, 16, `${p.nom}: pH ${p.ph}`, 's', 'start') + K.p([[30, 30], [110, 30], [102, 104], [38, 104]], 'fc') + K.r(40, 102 - niv + ola, 60, niv - ola, t > 0.45 ? 'fc' : 'fg', 2)
        + K.r(150, 30, 96, 30, 'fz', 6) + K.t(198, 50, t >= 1 ? 'pH casi 7' : `pH ${r1(ph)}`, 's tc');
      if (t > 0 && t < 1) s += K.p([[112, 22], [142, 12], [142, 30]], 'fa') + K.l(112, 24, 96, 50, 'la gr');
      s += escala(K, 128) + K.p([[PH.x(ph), 120], [PH.x(ph) - 7, 106], [PH.x(ph) + 7, 106]], 'fk');
      [['a', DL.ya, `con ${mil(p.veces)} veces el volumen`], ['b', DL.yb, 'con muchísima agua más']].forEach(([k, y, et], i) => {
        const x = PH.x(v[k]), bien = i ? v.b === 7 : v.a === p.ph + dlPasos(p);
        s += K.l(PH.x(0), y, PH.x(14), y, 'ls') + K.t(x < 170 ? PH.x(14) : PH.x(0), y - 8, et, 's tm', x < 170 ? 'end' : 'start');
        mem.rastros.forEach(q => { s += K.c(PH.x(q.v[k]), y, 5, 'fM rastro'); });
        if (t > 0) s += K.c(x, y, 10, t >= 1 ? (bien ? 'fo' : 'ff') : 'fa') + K.t(x, y + 4, R(v[k]), 's');
      });
      return s;
    },
  });

  // El antiácido justo: en el vaso hay H⁺ de más y cada cucharada trae OH⁻. Se ponen las cucharadas y se lanza: cada OH⁻ se
  // empareja con un H⁺ y forman agua. Si sobra de alguno, ese manda. La trampa: cada Mg(OH)₂ suelta dos OH⁻.
  const AN = { r: p => ({ x0: 116, w: 150, y: 198, min: 0, max: p.max }) };
  const anOh = (v, p) => R(v.c) * p.un * p.oh;
  XG.ensayo('reacciones-antiacido-justo', {
    guia: G('Pon las cucharadas de antiácido y toca ▶: cada OH⁻ busca un H⁺.'),
    pie: 'Pon las cucharadas y lánzalas.', alto: () => 226, ms: 2200, intentos: 3,
    lanza: () => [310, 198],
    ini: () => ({ c: 0 }),
    asas: p => [asaH('c', AN.r(p))],
    logra: (v, p) => anOh(v, p) === p.h,
    resultado(v, p) { const d = anOh(v, p) - p.h; return d === 0 ? 'Todos se emparejaron: quedó neutro, solo sal y agua.' : d < 0 ? `Sigue ácido: quedaron ${-d} H⁺ sin pareja.` : `Te pasaste: sobraron ${d} OH⁻ y quedó básico.`; },
    sol: p => ({ c: p.h / (p.un * p.oh) }), texto: p => `${p.h / (p.un * p.oh)} cucharadas`,
    aviso: (v, p) => (v.c * p.un === p.h ? 'Contaste un OH⁻ por cada unidad de antiácido. Mira el subíndice de (OH) en la fórmula: cada unidad suelta más de uno.'
      : 'Neutralizar es emparejar: un OH⁻ por cada H⁺. Averigua cuántos OH⁻ trae una cucharada y cuántas hacen falta para todos los H⁺.'),
    bien: (v, p) => `Cada cucharada trae ${p.un} × ${p.oh} = ${p.un * p.oh} OH⁻. Para ${p.h} H⁺: ${p.h} ÷ ${p.un * p.oh} = ${p.h / (p.un * p.oh)} cucharadas, y no sobra ninguno.`,
    dib(v, K, p, t, mem) {
      const oh = anOh(v, p), par = t > 0 ? Math.floor(Math.min(oh, p.h) * Math.min(1, t * 1.15)) : 0, llegan = t > 0 ? oh : 0;
      let s = K.p([[14, 24], [196, 24], [186, 150], [24, 150]], 'fc') + K.t(105, 16, t >= 1 ? '' : `${p.h} H⁺ de más`, 's tm') + K.t(266, 16, p.f, 's') + K.t(266, 32, `${p.un} por cucharada`, 's tm');
      for (let i = 0; i < p.h; i++) { const x = 40 + (i % 6) * 26, y = 46 + Math.floor(i / 6) * 26; s += i < par ? K.c(x - 4, y, 6, 'fc') + K.c(x + 5, y, 6, 'fc') : K.c(x, y, 8, 'ff') + K.t(x, y + 4, 'H⁺', 's'); }
      for (let i = par; i < llegan; i++) { const j = i - par, x = 212 + (j % 6) * 20, y = 52 + Math.floor(j / 6) * 18; if (j < 36) s += K.c(x, y + (1 - Math.min(1, t * 2)) * -20, 6.5, 'fa'); }
      if (t <= 0) for (let i = 0; i < R(v.c); i++) s += K.r(212 + (i % 5) * 22, 56 + Math.floor(i / 5) * 26, 18, 9, 'fa', 4) + K.l(230 + (i % 5) * 22 - 18, 60 + Math.floor(i / 5) * 26, 204 + (i % 5) * 22, 72 + Math.floor(i / 5) * 26, 'lm');
      mem.rastros.forEach((q, j) => { s += K.t(326, 150 + j * 13, `${q.v.c} cucharadas ✗`, 's tm rastro', 'end'); });
      if (t >= 1) s += sello(K, 105, 172, 170, oh === p.h, oh === p.h ? 'neutro' : oh < p.h ? `ácido: sobran ${p.h - oh} H⁺` : `básico: sobran ${oh - p.h} OH⁻`);
      return s + riel(K, AN.r(p), 'cucharadas', `${R(v.c)}`);
    },
  });

  // El acuario: el agua quedó básica y los peces la necesitan en 7. Se escoge qué echar (agua, vinagre o bicarbonato) y cuántas
  // medidas. El agua sola acerca a 7 sin llegar; la base lo empeora; el ácido, bien contado, lo deja justo.
  const AC = { bx: q => 196 + q * 52, n: p => ({ x0: 104, w: 150, y: 208, min: 0, max: p.max }) };
  const acPh = (v, p, t = 1) => { const q = R(v.q), n = v.n * t; return q === 0 ? p.meta + (p.ph - p.meta) * Math.pow(0.6, n) : tope(p.ph + (q === 1 ? -1 : 1) * p.paso * n, 0, 14); };
  XG.ensayo('reacciones-acuario-ajusta', {
    guia: G('Lleva la pinza al frasco que vas a usar, pon cuántas medidas y toca ▶.'),
    pie: 'Escoge qué echar y cuánto.', alto: () => 236, ms: 2200, intentos: 3, vive: true,
    lanza: () => [312, 208],
    ini: () => ({ q: 0, n: 0 }),
    asas: p => [{ k: 'q', min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [AC.bx(v.q), 132], de: x => (x - 196) / 52 }, asaH('n', AC.n(p))],
    logra: (v, p) => Math.abs(acPh(v, p) - p.meta) < 1e-9,
    resultado: (v, p) => `El pH quedó en ${r1(acPh(v, p))}.${Math.abs(acPh(v, p) - p.meta) < 1e-9 ? ' Justo para los peces.' : v.q === 0 && v.n > 0 ? ' Se acercó, pero no llega.' : ''}`,
    sol: p => ({ q: p.ph > p.meta ? 1 : 2, n: Math.abs(p.ph - p.meta) / p.paso }), texto: p => `${Math.abs(p.ph - p.meta) / p.paso} medidas de ${p.ops[p.ph > p.meta ? 1 : 2]}`,
    aviso: (v, p) => (v.q === 0 ? 'El agua solo acerca el pH a 7 sin llegar nunca. Para moverlo de verdad hace falta lo contrario de lo que sobra.'
      : (v.q === 2) === (p.ph > p.meta) ? `Echaste algo del mismo lado: el acuario está ${p.ph > 7 ? 'básico' : 'ácido'} y eso lo aleja más del 7.` : 'Vas con la sustancia correcta. Ahora cuenta cuántos pasos de medio punto hay desde donde está hasta el 7.'),
    bien: (v, p) => `El agua está ${p.ph > 7 ? 'básica' : 'ácida'} (pH ${p.ph}): se corrige con ${p.ph > 7 ? 'un ácido' : 'una base'}. De ${p.ph} a ${p.meta} hay ${Math.abs(p.ph - p.meta)} puntos: ${Math.abs(p.ph - p.meta) / p.paso} medidas de ${p.paso}.`,
    dib(v, K, p, t, mem) {
      const ph = t > 0 ? acPh(v, p, t) : p.ph, q = tope(R(v.q), 0, 2);
      let s = K.r(14, 40, 150, 110, 'fc', 6) + K.r(17, 56, 144, 91, 'fa', 3) + burbujas(K, 40, 140, 70, mem.reloj, 3) + burbujas(K, 130, 140, 60, (mem.reloj || 0) + 0.3, 2)
        + K.p([[70, 100], [100, 90], [112, 100], [100, 110]], 'fg') + K.p([[112, 100], [124, 92], [124, 108]], 'fg') + K.l(60, 146, 54, 116, 'lo gr') + K.l(64, 146, 70, 122, 'lo gr')
        + K.r(40, 10, 98, 26, 'fz', 6) + K.t(89, 28, `pH ${r1(ph)}`, 's tc');
      p.ops.forEach((o, i) => { s += K.r(AC.bx(i) - 14, 58, 28, 46, i === q ? 'fa' : 'fc', 5) + K.r(AC.bx(i) - 7, 48, 14, 10, 'fz', 2) + K.t(AC.bx(i), i === 1 ? 26 : 40, o, 's tm'); });
      s += K.l(AC.bx(0), 132, AC.bx(2), 132, 'ls') + K.l(AC.bx(v.q), 106, AC.bx(v.q), 122, 'la gr');
      if (t > 0 && t < 1) s += K.pl([[AC.bx(q), 58], [AC.bx(q) - 30, 30], [150, 44]], 'la d');
      mem.rastros.forEach((z, j) => { s += K.t(14, 170 + j * 13, `${z.v.n} de ${p.ops[tope(R(z.v.q), 0, 2)]}: pH ${r1(acPh(z.v, p))}`, 's tm rastro', 'start'); });
      if (t >= 1) s += sello(K, 250, 168, 150, Math.abs(ph - p.meta) < 1e-9, `quedó en pH ${r1(ph)}`);
      return s + riel(K, AC.n(p), 'medidas', `${R(v.n)}`);
    },
  });

  // La curva de una neutralización: se va echando base a un ácido. Se arrastra dónde da el salto la curva y dónde termina.
  // Idea: cambia poco, salta cuando se emparejan todos los H⁺ y, si se sigue echando base, termina básica.
  const CU = { x: m => 52 + m * 6.4, y: q => 178 - q * 10, fin: z => 3 + 4 * z };
  const cuPh = (p, v, m) => { const lo = p.ph0 + 0.03 * m, hi = CU.fin(v.z) + 0.02 * (m - p.total); return lo + (Math.max(lo, hi) - lo) / (1 + Math.exp(-(m - v.s) * 0.9)); };
  XG.tacto('reacciones-curva-neutraliza', {
    guia: G('Arrastra la ficha de abajo hasta donde salta la curva y la de la derecha hasta donde termina.'),
    pie: 'Arma la curva: dónde salta y dónde termina.', alto: () => 222,
    ini: () => ({ s: 0, z: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.total, paso: 2, teclaH: true, cara: XG.asa.h, en: v => [CU.x(v.s), 198], de: x => (x - 52) / 6.4 },
      { k: 'z', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [CU.x(p.total) + 12, CU.y(CU.fin(v.z))], de: (x, y) => ((178 - y) / 10 - 3) / 4 }],
    ok: (v, p) => v.s === p.justo && v.z === 2,
    sol: p => ({ s: p.justo, z: 2 }), texto: p => `salta a los ${p.justo} mL y termina básica`,
    dib(v, K, p, f) {
      let s = K.l(CU.x(0), CU.y(0), CU.x(p.total), CU.y(0), 'lm') + K.l(CU.x(0), CU.y(0), CU.x(0), CU.y(14), 'lm') + K.t(CU.x(0) - 4, 18, 'pH', 's tm', 'end') + K.t(CU.x(p.total), 216, 'mL de base', 's tm', 'end')
        + K.l(CU.x(0), CU.y(7), CU.x(p.total), CU.y(7), 'lr d');
      for (let q = 0; q <= 14; q += 7) s += K.t(CU.x(0) - 6, CU.y(q) + 4, q, 's tm', 'end');
      for (let m = 0; m <= p.total; m += 8) s += K.l(CU.x(m), CU.y(0), CU.x(m), CU.y(0) + 4, 'lm') + K.t(CU.x(m), CU.y(0) + 16, m, 's tm');
      const pts = []; for (let m = 0; m <= p.total + 1e-9; m += 0.5) pts.push([CU.x(m), CU.y(tope(cuPh(p, v, m), 0, 14))]);
      s += K.pl(pts, 'la gr') + K.t(CU.x(p.total) - 6, CU.y(11) - 8, 'básica', 's tm', 'end') + K.t(CU.x(p.total) - 6, CU.y(3) + 14, 'ácida', 's tm', 'end');
      if (f > 0) s += K.f(f, K.l(CU.x(p.justo), CU.y(0), CU.x(p.justo), CU.y(14), 'lo d') + K.t(CU.x(p.justo) - 6, CU.y(13), 'aquí se emparejan', 's to', 'end') + K.t(CU.x(p.justo) - 6, CU.y(13) + 14, 'todos los H⁺', 's to', 'end'));
      return s;
    },
    aviso: (v, p) => (v.s !== p.justo ? 'El salto no ocurre en cualquier parte: aparece cuando ya no quedan H⁺ libres, justo cuando la base echada los empareja a todos.'
      : v.z === 1 ? 'Después del punto justo se sigue echando base: esos OH⁻ ya no tienen con quién emparejarse. La mezcla no se queda en 7.' : 'Si se echa más base de la que hacía falta, sobra OH⁻: piensa de qué lado del 7 queda la mezcla.'),
    bien: (v, p) => `Hasta los ${p.justo} mL casi no cambia; ahí se emparejan todos los H⁺ y el pH salta. Con ${p.total - p.justo} mL de base de más, sobran OH⁻: termina básica.`,
  });

  // En movimiento: ¿cómo queda la mezcla? En el vaso hay H⁺ y caen OH⁻. Se lleva la ficha a ácida, neutra o básica y, al
  // soltarla, se emparejan de verdad y forman agua: el que sobre, manda.
  const SI = { x: q => 50 + q * 80, y: 180 };
  XG.suelta('reacciones-sobra-ion', {
    guia: G('Lleva la ficha a cómo quedará la mezcla y suéltala: los iones se emparejan.'),
    alto: 210, ms: 2100, pie: 'Lleva la ficha y suéltala.',
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: XG.asa.h, en: x => [SI.x(x), SI.y], de: px => (px - 50) / 80 }),
    meta: t => (t.h > t.oh ? 1 : t.h === t.oh ? 2 : 3),
    dib(t, x, K, p, f) {
      const mn = Math.min(t.h, t.oh), par = f > 0 ? Math.floor(mn * Math.min(1, f * 1.2) + 1e-6) : 0, meta = t.h > t.oh ? 1 : t.h === t.oh ? 2 : 3;
      let s = K.p([[20, 14], [320, 14], [308, 140], [32, 140]], 'fc') + K.t(40, 38, 'H⁺', 's', 'start') + K.t(40, 122, 'OH⁻', 's', 'start');
      for (let i = par; i < t.h; i++) s += K.c(84 + i * 24, 34, 8, 'ff');
      for (let i = par; i < t.oh; i++) s += K.c(84 + i * 24, 118, 8, 'fa');
      for (let i = 0; i < par; i++) s += K.c(78 + i * 24, 76, 7, 'fc') + K.c(88 + i * 24, 76, 7, 'fc');
      if (par) s += K.t(40, 80, 'agua', 's tm', 'start');
      if (f >= 1) s += K.t(300, t.h > t.oh ? 38 : 122, t.h === t.oh ? '' : `sobran ${Math.abs(t.h - t.oh)}`, 's tf', 'end');
      s += K.l(SI.x(0), SI.y, SI.x(3), SI.y, 'lm');
      ['', 'ácida', 'neutra', 'básica'].forEach((z, i) => { s += K.c(SI.x(i), SI.y, 4, 'fM') + K.t(SI.x(i), SI.y + 22, z, 's tm'); });
      if (f > 0) s += K.c(SI.x(x), SI.y, 11, f >= 1 ? (x === meta ? 'fo' : 'ff') : 'fa');
      return s;
    },
    falla: (t, x) => `Se emparejaron ${Math.min(t.h, t.oh)} y ${t.h === t.oh ? 'no sobró ninguno' : `sobraron ${Math.abs(t.h - t.oh)} ${t.h > t.oh ? 'H⁺' : 'OH⁻'}`}: no queda ${['', 'ácida', 'neutra', 'básica'][x] || 'así'}. Manda el ion que queda sin pareja.`,
    cuenta: t => (t.h === t.oh ? `$${t.h} - ${t.oh} = 0$: neutra` : `$${Math.max(t.h, t.oh)} - ${Math.min(t.h, t.oh)} = ${Math.abs(t.h - t.oh)}$ ${t.h > t.oh ? 'H⁺ libres: ácida' : 'OH⁻ libres: básica'}`),
  });

  return { mol, balanza };
})();
