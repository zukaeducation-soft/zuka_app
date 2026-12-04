// Preicfes · Matemáticas · mundo icf-ma-argumenta: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Es el último mundo de la ruta: cada juego valida un razonamiento con una escena de un mundo anterior (porcentajes, conjuntos,
// rectas, ruletas, parábolas, promedios, primos, áreas, sistemas, urnas, triángulos, desigualdades).
//   1 · ¿Es correcto el razonamiento?  la pizarra del detective: eslabones, hilo rojo y lupa.
//   2 · Contraejemplos                  el tribunal: el abogado afirma un «todos» y se arma el caso que lo tumba.
//   3 · ¿Alcanza la información?        el expediente: datos que se encienden y lo que queda posible.
const MAARG = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const primo = m => { if (m < 2) return false; for (let d = 2; d * d <= m; d++) if (m % d === 0) return false; return true; };
  const menorFactor = m => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return d; return 1; };
  // Lupa de detective, sello y mazo: la ficha del asa con su mango.
  const lupa = (x, y) => `<line class="xl la" x1="${x + 9}" y1="${y + 9}" x2="${x + 19}" y2="${y + 19}" style="stroke-width:5"/>` + XG.asa.v(x, y);
  const sello = (x, y) => `<rect class="xf fF" x="${x - 9}" y="${y - 24}" width="18" height="12" rx="3"/>` + XG.asa.v(x, y);
  const mazo = (x, y) => `<rect class="xf fk" x="${x - 4}" y="${y - 30}" width="8" height="18" rx="2"/><rect class="xf fF" x="${x - 14}" y="${y - 40}" width="28" height="12" rx="3"/>` + XG.asa.h(x, y);
  const llave = (x, y, on) => `<rect class="xf ${on ? 'fo' : 'fn'}" x="${x - (on ? 30 : 10)}" y="${y - 8}" width="40" height="16" rx="8"/>` + XG.asa.h(x, y);

  // ══════════════════════════════════════════════════════════ 1 · ¿Es correcto el razonamiento? (la pizarra del detective)

  // 1.1 · El eslabón falso: una cadena de pasos clavada en la pizarra con hilo rojo. La lupa se lleva al PRIMER paso que no se
  // sostiene y, abajo, la barra del resultado se repara hasta lo que de verdad queda. Dos condiciones a la vez: dónde y cuánto.
  const E1 = { y0: 14, dy: 38, rail: 296, base: 296 };
  const eslY = k => E1.y0 + (k - 1) * E1.dy + 15;   // centro del eslabón k (1…n)
  XG.tacto('lupa-eslabon', {
    guia: [['drag', 'Lleva la lupa al primer paso falso y sube o baja la barra hasta lo que de verdad queda.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la lupa por la pizarra y la barra del resultado.', alto: () => 322, vive: true,
    ini: p => ({ i: 0, r: p.ini }),
    asas: p => [
      { k: 'i', min: 0, max: p.pasos.length, paso: 1, inv: true, cara: lupa, en: v => [E1.rail, v.i ? eslY(v.i) : 194], de: (x, y) => (y > 172 ? 0 : (y - eslY(1)) / E1.dy + 1) },
      { k: 'r', min: p.rmin, max: p.rmax, paso: p.rpaso, cara: XG.asa.v, en: v => [40 + p.barras.length * 80 + 22, E1.base - v.r * 90 / p.rmax], de: (x, y) => (E1.base - y) * p.rmax / 90 },
    ],
    ok: (v, p) => v.i === p.malo && v.r === p.meta, sol: p => ({ i: p.malo, r: p.meta }), texto: p => `el paso ${p.malo} es el primero falso; queda ${p.meta}`,
    vivo: v => (v.i ? `Lupa en el paso ${v.i}. Resultado reparado: ${v.r}.` : `Resultado reparado: ${v.r}.`),
    dib(v, K, p, f, mem) {
      const ola = Math.sin((mem.reloj || 0) * 1.6) * 1.4;
      let s = '';
      // El hilo rojo entre las chinchetas (se mece un poco).
      const pins = p.pasos.map((_, k) => [k % 2 ? 236 : 24, E1.y0 + k * E1.dy + 6]);
      s += `<g transform="translate(0 ${K.n(ola)})">` + K.pl(pins, 'lf') + '</g>';
      p.pasos.forEach((t, k) => {
        const y = E1.y0 + k * E1.dy, sel = v.i === k + 1, falso = f > 0 && k + 1 === p.malo;
        s += K.r(14, y, 236, 30, falso ? 'ff' : sel ? 'fo' : 'fc', 5) + K.t(132, y + 19, t, 's') + K.c(pins[k][0], pins[k][1], 4.5, 'fF') + K.t(6, y + 19, k + 1, 's tm', 'start');
        if (sel) s += K.l(250, y + 15, E1.rail - 14, eslY(k + 1), 'lf d');
      });
      s += K.l(E1.rail, eslY(1) - 10, E1.rail, 194, 'lm d') + K.t(E1.rail, 222, 'lupa', 's tm');
      // Las barras: lo que se sabe y la que se repara.
      s += K.l(18, E1.base, 230, E1.base, 'lm');
      p.barras.forEach(([et, val], j) => {
        const x = 40 + j * 80, h = val * 90 / p.rmax;
        s += K.r(x, E1.base - h, 44, h, 'fg', 3) + K.t(x + 22, E1.base - h - 6, N(val), 's tg') + K.t(x + 22, E1.base + 16, et, 's tm');
      });
      const xr = 40 + p.barras.length * 80, hr = v.r * 90 / p.rmax;
      s += K.r(xr, E1.base - hr, 44, hr, 'fa', 3) + K.t(xr + 22, E1.base + 16, 'al final', 's ta');
      s += K.f(f, K.t(xr + 50, E1.base - hr + 4, N(v.r), v.r === p.meta ? 'b to' : 'b tf', 'start'));
      return s + K.f(f, K.t(132, 172, p.real, 's to'));
    },
    aviso: (v, p) => (v.i !== p.malo ? 'Ese no es el primer eslabón falso: rehaz cada cuenta desde el principio y detente en la primera que no da.' : `El eslabón es ese, pero la reparación no: ${p.porque}`),
    bien: (v, p) => p.bien,
    lee: (v, p) => `$\\text{al final: } ${p.meta}$`,
  });

  // 1.2 · Harina en los zapatos: «todo el que estuvo en la cocina tiene harina». Los conjuntos uno dentro del otro; cada
  // sospechoso se lleva a donde lo deja su pista, o a la banca de «no se sabe» si la pista no alcanza.
  const H2 = { x0: 58, dx: 78.67, lanes: [92, 152, 212] };
  const zx = z => H2.x0 + z * H2.dx;
  XG.tacto('harina-cocina', {
    guia: [['drag', 'Lleva a cada sospechoso a la zona donde su pista lo obliga a estar, o a la banca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra a cada sospechoso por su carril.', alto: () => 250,
    ini: p => ({ a: p.ini, b: p.ini, c: p.ini }),
    asas: () => ['a', 'b', 'c'].map((k, j) => ({ k, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [zx(v[k]), H2.lanes[j]], de: x => (x - H2.x0) / H2.dx })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, j) => v[k] === p.sol[j]), sol: p => ({ a: p.sol[0], b: p.sol[1], c: p.sol[2] }),
    texto: p => p.sol.map((z, j) => `${'ABC'[j]}: ${['cocina', 'harina sin cocina', 'afuera', 'no se sabe'][z]}`).join('; '),
    dib(v, K, p, f) {
      let s = K.r(10, 22, 172, 222, 'fg', 10) + K.r(20, 50, 76, 186, 'fa', 8) + K.r(258, 22, 74, 222, 'fn d', 10);
      s += K.t(140, 40, p.grande, 's tg') + K.t(58, 68, p.chico, 's ta') + K.t(215, 40, 'afuera', 's tm') + K.t(295, 40, '¿no se sabe?', 's tm');
      ['a', 'b', 'c'].forEach((k, j) => {
        const y = H2.lanes[j], x = zx(v[k]), bien = v[k] === p.sol[j];
        s += K.l(24, y, 320, y, 'lr d') + K.c(x, y - 30, 6, 'fk') + K.r(x - 7, y - 23, 14, 9, 'fk', 3) + K.t(x + 14, y - 22, 'ABC'[j], 'b', 'start');
        s += K.f(f, K.t(x - 18, y - 26, bien ? '✓' : '✗', bien ? 'b to' : 'b tf'));
      });
      return s;
    },
    aviso: (v, p) => { const j = ['a', 'b', 'c'].findIndex((k, q) => v[k] !== p.sol[q]); return `${'ABC'[j]} no va ahí: ${p.mira[j]}`; },
    bien: (v, p) => p.bien,
  });

  // 1.3 · La coartada del taxi: dos recibos clavados en el plano y una coartada que dice cuánto se cobra al subir y cuánto a
  // los 8 km. Se reparan los dos puntos de la coartada; la recta de verdad solo sale al comprobar.
  const R3 = { ox: 44, oy: 226, ux: 26, uy: 6.4 };
  const rX = x => R3.ox + x * R3.ux, rY = y => R3.oy - y * R3.uy;
  const tarifa = p => { const [[x1, y1], [x2, y2]] = p.q, m = (y2 - y1) / (x2 - x1); return { m, b: y1 - m * x1 }; };
  XG.tacto('recta-coartada', {
    guia: [['drag', 'Sube o baja los dos puntos de la coartada hasta que digan la verdad de los recibos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el punto del cobro al subir y el del final.', alto: () => 258,
    ini: p => ({ b: p.dice[0], y: p.dice[1] }),
    asas: p => [
      { k: 'b', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [rX(0), rY(v.b)], de: (x, y) => (R3.oy - y) / R3.uy },
      { k: 'y', min: 10, max: 30, paso: 1, cara: XG.asa.v, en: v => [rX(p.x), rY(v.y)], de: (x, y) => (R3.oy - y) / R3.uy },
    ],
    ok: (v, p) => { const { m, b } = tarifa(p); return v.b === b && v.y === b + m * p.x; },
    sol: p => { const { m, b } = tarifa(p); return { b, y: b + m * p.x }; },
    texto: p => { const { m, b } = tarifa(p); return `${b} mil al subir y ${b + m * p.x} mil a los ${p.x} km`; },
    vivo: (v, p) => `Coartada reparada: ${v.b} mil al subir; ${v.y} mil a los ${p.x} km.`,
    dib(v, K, p, f) {
      let s = K.l(rX(0), rY(0), rX(10.6), rY(0), 'lm') + K.l(rX(0), rY(0), rX(0), rY(31), 'lm');
      for (let x = 2; x <= 10; x += 2) s += K.l(rX(x), rY(0) - 3, rX(x), rY(0) + 3, 'lm') + K.t(rX(x), rY(0) + 16, x, 's tm');
      for (let y = 6; y <= 30; y += 6) s += K.l(rX(0) - 3, rY(y), rX(10), rY(y), 'lr') + K.t(rX(0) - 8, rY(y) + 4, y, 's tm', 'end');
      s += K.t(rX(10.4), rY(0) - 6, 'km', 's tm', 'end') + K.t(rX(0) - 8, 22, 'mil', 's tm', 'start');
      const { m, b } = tarifa(p);
      s += K.f(f, K.l(rX(0), rY(b), rX(10), rY(b + 10 * m), 'lo'));
      p.q.forEach(([x, y]) => { s += K.c(rX(x), rY(y), 6, 'fF') + K.t(rX(x) + 9, rY(y) + 16, `recibo: ${y} mil`, 's', 'start'); });
      s += K.l(rX(0), rY(v.b), rX(p.x), rY(v.y), 'lf d') + K.t(rX(p.x) + 14, rY(v.y) + 4, `${p.x} km`, 's tm', 'start');
      s += K.r(118, 8, 210, 22, 'fc', 5) + K.t(223, 23, `coartada: ${p.dice[0]} al subir, ${p.dice[1]} a los ${p.x} km`, 's tf');
      return s + K.f(f, K.t(rX(0) + 16, rY(v.b) - 8, N(v.b), v.b === b ? 'b to' : 'b tf', 'start'));
    },
    aviso: (v, p) => { const [[x1, y1], [x2, y2]] = p.q; return `De un recibo al otro hay ${x2 - x1} km y ${y2 - y1} mil más: eso dice cuánto vale cada km. Devuélvete hasta 0 km y avanza hasta ${p.x}.`; },
    bien: (v, p) => { const [[x1, y1], [x2, y2]] = p.q, { m, b } = tarifa(p); return `${y2 - y1} mil en ${x2 - x1} km son ${m} por km: al subir ${y1} − ${x1 * m} = ${b}, y a los ${p.x} km, ${b} + ${p.x * m} = ${b + m * p.x}.`; },
    lee: p => '',
  });

  // 1.4 · La ruleta que engaña: tres sectores rojos y tres azules, «así que salen igual». Se ajusta el ángulo de los rojos para
  // que salgan solo la fracción pedida: lo que cuenta es el ángulo, no cuántos sectores hay.
  const W4 = { cx: 116, cy: 122, R: 92 };
  XG.tacto('ruleta-dicho', {
    guia: [['drag', 'Gira el borde del sector rojo: los tres rojos crecen o se achican juntos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el borde del primer sector rojo.', alto: () => 244, vive: true,
    ini: () => ({ a: 60 }),
    asas: () => [{ k: 'a', min: 15, max: 105, paso: 15, cara: XG.asa.xy, en: v => XPK.at(W4.cx, W4.cy, W4.R, 90 - v.a), de: (x, y) => { let g = Math.atan2(W4.cy - y, x - W4.cx) * 180 / Math.PI; if (g < -100) g += 360; return 90 - g; } }],
    ok: (v, p) => 3 * v.a * p.den === 360 * p.num, sol: p => ({ a: 120 * p.num / p.den }), texto: p => `cada sector rojo de ${120 * p.num / p.den}°`,
    vivo: v => `Cada sector rojo mide ${v.a}°.`,
    dib(v, K, p, f, mem) {
      const { cx, cy, R } = W4, ola = Math.sin((mem.reloj || 0) * 2.2) * 6, ok = 3 * v.a * p.den === 360 * p.num;
      let s = K.c(cx, cy, R, 'fa');
      for (let k = 0; k < 3; k++) s += K.sec(cx, cy, R, 90 - k * 120 - v.a, 90 - k * 120, 'ff');
      for (let k = 0; k < 6; k++) { const g = k % 2 ? 90 - Math.floor(k / 2) * 120 - v.a : 90 - (k / 2) * 120, q = XPK.at(cx, cy, R, g); s += K.l(cx, cy, q[0], q[1], 'lm'); }
      s += K.c(cx, cy, 6, 'fk') + `<g transform="rotate(${K.n(ola)} ${cx} ${cy - R - 4})">` + K.p([[cx, cy - R + 8], [cx - 7, cy - R - 8], [cx + 7, cy - R - 8]], 'fk') + '</g>';
      s += K.r(226, 30, 108, 70, 'fc', 6) + K.t(280, 50, '«3 rojos y', 's') + K.t(280, 66, '3 azules: salen', 's') + K.t(280, 82, 'igual»', 's');
      return s + K.f(f, K.t(280, 128, `rojo: ${3 * v.a}°`, ok ? 'b to' : 'b tf') + K.t(280, 148, 'de 360°', 's tm') + K.t(280, 170, `${3 * v.a} ÷ 360 = ${N(3 * v.a / 360)}`, 's'));
    },
    aviso: (v, p) => `Los rojos ocupan ${3 * v.a}° de 360°: la fracción la decide el ángulo. Para ${p.num} de cada ${p.den}, entre los tres deben llenar esa parte de la vuelta.`,
    bien: (v, p) => `Tres sectores de ${v.a}° son ${3 * v.a}° de 360°: el rojo sale ${p.num} de cada ${p.den} veces. Contar sectores no basta, pesa su ángulo.`,
    lee: v => `$P(\\text{rojo}) = \\tfrac{${3 * v.a}}{360}$`,
  });

  // 1.5 · La máquina de la parábola (prueba y ajusta): la regla «si f(x) = 3, entonces x = 3» se usa al revés. Se elige una
  // entrada y la máquina lanza la bola hasta la altura f(x): se logra cuando cae en la repisa con otra entrada.
  const M5 = { x0: 40, ux: 32, y0: 222, uy: 11 };
  const mX = x => M5.x0 + (x + 3) * M5.ux, mY = y => M5.y0 - y * M5.uy;
  const fM = (p, x) => x * x + p.b * x;
  XG.ensayo('maquina-cuadrado', {
    guia: [['drag', 'Elige la entrada en la vía y toca ▶: la bola sube hasta lo que da la máquina.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige una entrada para la máquina y lánzala.', alto: () => 254, ms: 1900, intentos: 3,
    lanza: () => [312, 64],
    ini: p => ({ x: p.conocido }),
    asas: () => [{ k: 'x', min: -3, max: 5, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [mX(v.x), 238], de: x => (x - M5.x0) / M5.ux - 3 }],
    logra: (v, p) => fM(p, v.x) === p.sale && v.x !== p.conocido,
    resultado: (v, p) => `Con x = ${N(v.x)} la máquina dio ${N(fM(p, v.x))}.`,
    sol: p => ({ x: p.otro }), texto: p => `x = ${N(p.otro)}`,
    aviso: () => 'La parábola es simétrica: dos entradas dan lo mismo si quedan a igual distancia del eje. Busca la que queda al otro lado.',
    bien: (v, p) => `f(${N(v.x)}) = ${N(fM(p, v.x))} también: «si f(x) = ${p.sale}, entonces x = ${p.conocido}» es falsa. La regla de ida no va de vuelta.`,
    lee: (v, p) => `$f(${N(v.x)}) = ${N(fM(p, v.x))}$`,
    dib(v, K, p, t, mem) {
      let s = K.l(mX(-3) - 10, mY(0), mX(5) + 10, mY(0), 'lm');
      for (let x = -3; x <= 5; x++) s += K.l(mX(x), mY(0) - 3, mX(x), mY(0) + 3, 'lm') + K.t(mX(x), 252, N(x), 's tm');
      s += K.l(mX(-3) - 12, mY(p.sale), mX(5) + 12, mY(p.sale), 'lo gr') + K.t(mX(-3) - 10, mY(p.sale) - 8, `repisa ${p.sale}`, 's to', 'start');
      s += K.r(14, 10, 214, 40, 'fc', 6) + K.t(121, 26, `f(x) = x² ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)}x`, 's') + K.t(121, 43, `«si f(x) = ${p.sale}, entonces x = ${p.conocido}»`, 's tf');
      s += K.c(mX(p.conocido), mY(fM(p, p.conocido)), 5, 'fG') + K.t(mX(p.conocido) + 8, mY(fM(p, p.conocido)) - 8, `x = ${p.conocido}`, 's tg', 'start');
      mem.rastros.forEach(r => { const y = fM(p, r.v.x); s += K.l(mX(r.v.x), mY(0), mX(r.v.x), mY(y), 'la rastro') + K.c(mX(r.v.x), mY(y), 5, 'fA rastro') + K.t(mX(r.v.x), mY(y) - 8, N(y), 's tm rastro'); });
      const y = fM(p, v.x) * Math.min(1, t * 1.2);
      if (t > 0) s += K.l(mX(v.x), mY(0), mX(v.x), mY(y), 'la');
      s += K.c(mX(v.x), mY(y), 7, 'fA');
      if (t >= 1) s += K.t(mX(v.x) + 11, mY(y) + 4, N(fM(p, v.x)), 'b ' + (fM(p, v.x) === p.sale ? 'to' : 'tf'), 'start');
      if (t >= 1 && fM(p, v.x) === p.sale && v.x !== p.conocido) {
        const pts = []; for (let x = -3; x <= 5.001; x += 0.25) { const yy = fM(p, x); if (yy <= 15) pts.push([mX(x), mY(yy)]); }
        s += K.pl(pts, 'lo d');
      }
      return s;
    },
  });

  // 1.6 · La mediana no es el promedio: «la mediana es 6, así que el promedio también». Se sube el dato mayor (la mediana no
  // se mueve) hasta que el promedio quede donde se pide. La línea del promedio solo sale al comprobar.
  const P6 = { x0: 50, dx: 56, base: 236, u: 8 };
  const suma = a => a.reduce((x, y) => x + y, 0);
  XG.tacto('pista-promedio', {
    guia: [['drag', 'Sube o baja la barra del dato mayor: la mediana no cambia, el promedio sí.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la barra del último dato.', alto: () => 260,
    ini: p => ({ x: p.ini }),
    asas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, cara: XG.asa.v, en: v => [P6.x0 + p.d.length * P6.dx + 18, P6.base - v.x * P6.u], de: (x, y) => (P6.base - y) / P6.u }],
    ok: (v, p) => suma(p.d) + v.x === p.meta * (p.d.length + 1), sol: p => ({ x: p.meta * (p.d.length + 1) - suma(p.d) }),
    texto: p => `el dato mayor en ${p.meta * (p.d.length + 1) - suma(p.d)}`,
    vivo: (v, p) => `Datos: ${[...p.d, v.x].join(', ')}.`,
    dib(v, K, p, f) {
      const datos = [...p.d, v.x], med = [...datos].sort((a, b) => a - b)[Math.floor(datos.length / 2)], prom = suma(datos) / datos.length;
      let s = K.l(24, P6.base, 326, P6.base, 'lm');
      datos.forEach((d, j) => { const x = P6.x0 + j * P6.dx; s += K.r(x, P6.base - d * P6.u, 36, d * P6.u, j === datos.length - 1 ? 'fa' : 'fg', 3) + K.t(x + 18, P6.base + 16, j === datos.length - 1 ? '?' : d, 's tm'); });
      s += K.l(30, P6.base - med * P6.u, 326, P6.base - med * P6.u, 'lg d') + K.t(30, P6.base - med * P6.u - 6, `mediana ${med}`, 's tg', 'start');
      s += K.r(130, 10, 196, 24, 'fc', 5) + K.t(228, 26, `«el promedio también es ${med}»`, 's tf');
      return s + K.f(f, K.l(30, P6.base - prom * P6.u, 326, P6.base - prom * P6.u, 'lo') + K.t(30, P6.base - prom * P6.u - 6, `promedio ${N(prom)}`, 's to', 'start') + K.t(P6.x0 + p.d.length * P6.dx + 18, Math.max(50, P6.base - v.x * P6.u - 8), v.x, 'b', 'middle'));
    },
    aviso: (v, p) => `Con ${p.d.length + 1} datos y promedio ${p.meta}, todos juntos deben sumar ${p.meta * (p.d.length + 1)}: mira cuánto suman los que ya están.`,
    bien: (v, p) => `${[...p.d, v.x].join(' + ')} = ${p.meta * (p.d.length + 1)}, entre ${p.d.length + 1} da ${p.meta}: la mediana sigue igual, así que una no dice la otra.`,
    lee: (v, p) => `$\\bar{x} = \\tfrac{${suma(p.d) + v.x}}{${p.d.length + 1}}$`,
  });

  // 1.7 · El sello del error (en movimiento): cada procedimiento tiene un paso que no se sostiene. Se arrastra el sello hasta
  // ese paso y, al soltarlo, cae sobre él.
  const S7y = k => (k ? 52 + (k - 1) * 46 : 22);
  XG.suelta('sello-error', {
    guia: [['drag', 'Arrastra el sello hasta el primer paso que no se sostiene y suéltalo encima.', { tile: '●', slot: 'ahí' }]],
    alto: 226, ms: 1100,
    asa: t => ({ min: 0, max: t.pasos.length, paso: 1, ini: 0, en: x => [306, S7y(x)], de: (px, py) => (py < 37 ? 0 : (py - 52) / 46 + 1), cara: (px, py) => sello(px, py) }),
    meta: t => t.malo,
    dib(t, x, K, p, f) {
      let s = '';
      t.pasos.forEach((q, k) => {
        const y = 34 + k * 46, aqui = x === k + 1;
        s += K.r(14, y, 268, 36, aqui && f >= 1 ? (x === t.malo ? 'bien' : 'mal') : aqui ? 'fo' : 'fc', 5) + K.t(148, y + 23, q, 's') + K.t(8, y + 23, k + 1, 's tm', 'start');
      });
      if (f > 0 && x > 0) {
        const y = 34 + (x - 1) * 46, k = Math.min(1, f * 1.6), xs = 306 - (306 - 214) * k;
        s += `<g transform="rotate(-8 ${K.n(xs)} ${K.n(y + 18)})">` + K.r(xs - 40, y + 4, 80, 28, 'fn', 4) + K.t(xs, y + 23, 'FALSO', 'b tf') + '</g>';
      }
      return s;
    },
    falla: (t, x) => (x < t.malo ? 'Ese paso se sostiene: el primero que falla está más abajo.' : 'Ahí ya se arrastra un error: busca el primer paso que falla.'),
    cuenta: t => t.c,
  });

  // ══════════════════════════════════════════════════════════ 2 · Contraejemplos (el tribunal)

  // 2.1 · El terreno del abogado: «si el perímetro crece, el área también». Se estira una esquina hasta un terreno con más
  // perímetro y menos área que el cuadrado de siempre. Valen muchos: cualquier caso que la tumbe.
  const T1 = { ox: 28, oy: 228, u: 14 };
  XG.tacto('rectangulo-abogado', {
    guia: [['drag', 'Estira la esquina del terreno hasta un caso que tumbe lo que dice el abogado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina del terreno.', alto: () => 250, vive: true,
    ini: p => ({ b: p.l, h: p.l }),
    asas: () => [{ k: ['b', 'h'], min: [1, 1], max: [12, 12], paso: [1, 1], cara: XG.asa.xy, en: v => [T1.ox + v.b * T1.u, T1.oy - v.h * T1.u], de: (x, y) => [(x - T1.ox) / T1.u, (T1.oy - y) / T1.u] }],
    ok: (v, p) => v.b + v.h > 2 * p.l && v.b * v.h < p.l * p.l, sol: p => ({ b: p.sol[0], h: p.sol[1] }), texto: p => `por ejemplo ${p.sol[0]} × ${p.sol[1]}`,
    vivo: v => `Terreno de ${v.b} × ${v.h}.`,
    dib(v, K, p, f, mem) {
      const { ox, oy, u } = T1, tumba = v.b + v.h > 2 * p.l && v.b * v.h < p.l * p.l;
      let s = '';
      for (let i = 1; i <= 12; i++) s += K.l(ox + i * u, oy, ox + i * u, oy + 4, 'lm') + K.l(ox - 4, oy - i * u, ox, oy - i * u, 'lm');
      s += K.r(ox, oy - v.h * u, v.b * u, v.h * u, 'fa', 2) + K.r(ox, oy - p.l * u, p.l * u, p.l * u, 'fn d', 2) + K.t(ox + 4, oy - p.l * u - 6, `antes: ${p.l} × ${p.l}`, 's tm', 'start');
      s += K.l(ox, oy, ox + 12.5 * u, oy, 'lm') + K.l(ox, oy, ox, oy - 12.5 * u, 'lm');
      // La balanza de la justicia: se mece mientras espera; al comprobar se inclina.
      const g = f > 0 ? (tumba ? 14 : -14) * f : Math.sin((mem.reloj || 0) * 1.3) * 3, bx = 276, by = 92;
      s += K.l(bx, by, bx, 190, 'lm gr') + K.r(bx - 24, 188, 48, 8, 'fk', 2);
      s += `<g transform="rotate(${K.n(g)} ${bx} ${by})">` + K.l(bx - 44, by, bx + 44, by, 'lm gr') + K.l(bx - 44, by, bx - 44, by + 24, 'lm') + K.l(bx + 44, by, bx + 44, by + 24, 'lm')
        + K.r(bx - 60, by + 24, 32, 6, 'fg', 2) + K.r(bx + 28, by + 24, 32, 6, 'ff', 2) + '</g>' + K.c(bx, by, 5, 'fk');
      s += K.t(bx, 214, 'el abogado:', 's tm') + K.t(bx, 230, '«más perímetro,', 's tf') + K.t(bx, 245, 'más área»', 's tf');
      return s + K.f(f, K.t(ox + v.b * u / 2, oy - v.h * u / 2 + 4, `P ${2 * (v.b + v.h)} · A ${v.b * v.h}`, 'b') + K.t(bx, 64, tumba ? 'cae' : 'sigue en pie', tumba ? 'b to' : 'b tf'));
    },
    aviso: (v, p) => `Con ${v.b} × ${v.h} el perímetro es ${2 * (v.b + v.h)} y el área ${v.b * v.h}: debe pasar de ${4 * p.l} de perímetro y quedar por debajo de ${p.l * p.l} de área a la vez.`,
    bien: (v, p) => `${v.b} × ${v.h}: perímetro ${2 * (v.b + v.h)}, más que ${4 * p.l}; área ${v.b * v.h}, menos que ${p.l * p.l}. Un solo caso basta para tumbar el «siempre».`,
    lee: v => `$P = ${2 * (v.b + v.h)},\\; A = ${v.b * v.h}$`,
  });

  // 2.2 · El primo impostor (prueba y ajusta): «n² + n + 11 siempre da un primo». La máquina arma con esos puntos un rectángulo
  // si puede; se logra cuando el número se deja armar: entonces no era primo.
  const Q2x = n => 36 + n * 18;
  XG.ensayo('primo-impostor', {
    guia: [['drag', 'Elige n en el riel y toca ▶: la máquina intenta armar un rectángulo con los puntos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige n y lanza la máquina.', alto: () => 258, ms: 2200, intentos: 3,
    lanza: () => [312, 236],
    ini: () => ({ n: 1 }),
    asas: () => [{ k: 'n', min: 0, max: 12, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [Q2x(v.n), 236], de: x => (x - 36) / 18 }],
    logra: (v, p) => !primo(v.n * v.n + v.n + p.c),
    resultado: (v, p) => { const m = v.n * v.n + v.n + p.c, d = menorFactor(m); return d > 1 ? `Con n = ${v.n} salen ${m} puntos: ${d} × ${m / d}. No es primo.` : `Con n = ${v.n} salen ${m} puntos: no se arman en rectángulo, es primo.`; },
    sol: p => ({ n: p.sol }), texto: p => `n = ${p.sol}`,
    aviso: p => `Mira qué pasa cuando n hace que n² + n sea múltiplo del número que se suma: entonces todo se agrupa.`,
    bien: (v, p) => { const m = v.n * v.n + v.n + p.c, d = menorFactor(m); return `${v.n}² + ${v.n} + ${p.c} = ${m} = ${d} × ${m / d}: un solo caso tumba el «siempre», aunque los primeros funcionen.`; },
    lee: (v, p) => `$${v.n}^2 + ${v.n} + ${p.c} = ${v.n * v.n + v.n + p.c}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(14, 8, 210, 26, 'fc', 6) + K.t(119, 26, `«n² + n + ${p.c} siempre es primo»`, 's tf');
      s += K.l(Q2x(0), 236, Q2x(12), 236, 'lm gr');
      for (let n = 0; n <= 12; n++) s += K.t(Q2x(n), 218, n, 's tm');
      s += K.t(236, 52, 'probados', 's tm', 'start');
      mem.rastros.forEach((r, j) => { const m = r.v.n * r.v.n + r.v.n + p.c; s += K.t(236, 70 + j * 16, `n = ${r.v.n} → ${m}: primo`, 's rastro', 'start'); });
      if (t > 0) {
        const m = v.n * v.n + v.n + p.c, d = menorFactor(m), cols = d > 1 ? m / d : 14, ver = Math.round(m * Math.min(1, t * 1.4)), sp = Math.min(11.5, 196 / cols);
        let pts = '';
        for (let i = 0; i < ver; i++) pts += K.c(22 + (i % cols) * sp, 48 + Math.floor(i / cols) * sp, sp * 0.33, d > 1 ? 'fo' : 'fg');
        s += pts;
        if (t >= 1) s += K.t(236, 196, d > 1 ? `${d} × ${m / d}` : 'solo en fila', 'b ' + (d > 1 ? 'to' : 'tg'), 'start');
      }
      return s;
    },
  });

  // 2.3 · El cuadrado que no crece: «el cuadrado de un número siempre es mayor que el número». Se lleva el número por la
  // recta hasta un caso que la tumbe; la balanza del juez solo se inclina al comprobar.
  const C3x = x => 40 + (x + 1) * 65;
  XG.tacto('balanza-cuadrado', {
    guia: [['drag', 'Lleva el número por la recta hasta uno cuyo cuadrado no sea mayor que él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el número por la recta.', alto: () => 240,
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: -1, max: 3, paso: 0.25, teclaH: true, cara: XG.asa.h, en: v => [C3x(v.x), 56], de: x => (x - 40) / 65 - 1 }],
    ok: v => v.x * v.x <= v.x, sol: () => ({ x: 0.5 }), texto: () => 'cualquier número de 0 a 1',
    vivo: v => `x = ${N(v.x)}`,
    dib(v, K, p, f) {
      let s = K.l(24, 56, 316, 56, 'lm');
      for (let x = -1; x <= 3; x += 0.5) s += K.l(C3x(x), 50, C3x(x), 62, 'lm') + (Number.isInteger(x) ? K.t(C3x(x), 82, N(x), 's tm') : '');
      const lado = Math.abs(v.x) * 34;
      s += K.r(40, 204 - lado, lado, lado, 'fa', 2) + K.t(40, 222, 'el cuadrado sobre x', 's ta', 'start') + K.l(40, 204, 40 + lado, 204, 'lg gr');
      s += K.r(166, 96, 160, 22, 'fc', 5) + K.t(246, 111, '«x² siempre es mayor»', 's tf');
      const q = v.x * v.x, g = (q > v.x ? 12 : q < v.x ? -12 : 0) * f, bx = 246, by = 150;
      s += K.f(f, K.l(bx, by, bx, 208, 'lm') + `<g transform="rotate(${K.n(g)} ${bx} ${by})">` + K.l(bx - 50, by, bx + 50, by, 'lm gr') + K.t(bx - 50, by + 20, `x = ${N(v.x)}`, 's') + K.t(bx + 50, by + 20, `x² = ${N(q)}`, 's') + '</g>'
        + K.t(bx, 230, q > v.x ? 'se cumple' : 'cae', q > v.x ? 'b tf' : 'b to'));
      return s + K.f(f, q <= 3 ? K.c(C3x(q), 56, 5, 'fG') + K.t(C3x(q), 40, 'x²', 's tg') : '');
    },
    aviso: v => `Con x = ${N(v.x)} el cuadrado vale ${N(v.x * v.x)}, que sí es mayor: prueba con fracciones, el cero o el uno.`,
    bien: v => `${N(v.x)}² = ${N(v.x * v.x)}, que no es mayor que ${N(v.x)}: entre 0 y 1 el cuadrado se encoge. La frase solo vale fuera de ahí.`,
    lee: v => `$${N(v.x)}^2 = ${N(v.x * v.x)}$`,
  });

  // 2.4 · El plan barato: «el plan con menor cargo fijo siempre sale más barato». Se llena el consumo del celular hasta un mes
  // en que ese plan cuesta más. Los dos recibos salen al comprobar.
  XG.tacto('planes-abogado', {
    guia: [['drag', 'Llena las horas del mes hasta que el plan de menor cargo fijo salga más caro.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la barra de consumo del celular.', alto: () => 244,
    ini: () => ({ x: 2 }),
    asas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.x * 240 / p.max, 206], de: x => (x - 40) * p.max / 240 }],
    ok: (v, p) => { const caro = x => p.a[0] + p.a[1] * x > p.c[0] + p.c[1] * x; return caro(v.x) && !caro(v.x - 1); },   // la primera hora entera en que cae
    sol: p => ({ x: p.sol }), texto: p => `${p.sol} horas, la primera después de ${N((p.c[0] - p.a[0]) / (p.a[1] - p.c[1]))}`,
    vivo: v => `${v.x} horas en el mes.`,
    dib(v, K, p, f) {
      const A = p.a[0] + p.a[1] * v.x, B = p.c[0] + p.c[1] * v.x, top = Math.max(A, B, 1);
      let s = K.r(14, 14, 150, 44, 'fc', 6) + K.t(89, 32, `plan A: ${p.a[0]} fijos`, 's') + K.t(89, 49, `y ${p.a[1]} por hora`, 's');
      s += K.r(176, 14, 150, 44, 'fc', 6) + K.t(251, 32, `plan B: ${p.c[0]} fijos`, 's') + K.t(251, 49, `y ${p.c[1]} por hora`, 's');
      s += K.t(170, 80, '«A tiene menos fijo: siempre es más barato»', 's tf');
      s += K.r(28, 192, 264, 28, 'fn', 14) + K.r(28, 192, 12 + v.x * 240 / p.max, 28, 'fg', 14) + K.t(170, 238, 'horas de datos en el mes', 's tm');
      s += K.f(f, K.r(90, 182 - 70 * A / top, 40, 70 * A / top, 'fa', 3) + K.t(110, 176 - 70 * A / top, `A: ${A}`, 's') + K.r(210, 182 - 70 * B / top, 40, 70 * B / top, 'fg', 3) + K.t(230, 176 - 70 * B / top, `B: ${B}`, 's')
        + K.t(170, 142, A > B ? 'A más caro' : 'A más barato', A > B ? 's to' : 's tf') + K.t(170, 162, A > B ? 'cae' : 'aguanta', A > B ? 'b to' : 'b tf'));
      return s;
    },
    aviso: (v, p) => `Con ${v.x} horas A cobra ${p.a[0] + p.a[1] * v.x} y B ${p.c[0] + p.c[1] * v.x}. B empieza ${p.c[0] - p.a[0]} arriba, pero A sube ${p.a[1] - p.c[1]} más por hora: ¿cuándo lo alcanza?`,
    bien: (v, p) => `Con ${v.x} horas A cobra ${p.a[0] + p.a[1] * v.x} y B ${p.c[0] + p.c[1] * v.x}: el cargo fijo no decide solo, las rectas se cruzan.`,
    lee: (v, p) => `$${p.a[0]} + ${p.a[1]}\\cdot${v.x} \\text{ frente a } ${p.c[0]} + ${p.c[1]}\\cdot${v.x}$`,
  });

  // 2.5 · Los dados del abogado: «todas las sumas de dos dados salen igual de seguido». Se ponen dos fichas en dos sumas que
  // salgan una el triple de veces que la otra; la tabla de los 36 resultados se pinta con lo que se elige.
  const D5x = s => 44 + (s - 2) * 27, ways = s => 6 - Math.abs(s - 7);
  XG.tacto('dado-abogado', {
    guia: [['drag', 'Pon cada ficha en una suma: la de arriba debe salir el triple de veces que la de abajo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra las dos fichas por las sumas.', alto: () => 250, vive: true,
    ini: () => ({ a: 2, b: 12 }),
    asas: () => [
      { k: 'a', min: 2, max: 12, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [D5x(v.a), 192], de: x => (x - 44) / 27 + 2 },
      { k: 'b', min: 2, max: 12, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [D5x(v.b), 232], de: x => (x - 44) / 27 + 2 },
    ],
    ok: (v, p) => ways(v.a) === p.veces * ways(v.b), sol: () => ({ a: 7, b: 3 }), texto: p => `una suma que sale ${p.veces} veces más que otra, como 7 y 3`,
    vivo: v => `Fichas en ${v.a} y en ${v.b}.`,
    dib(v, K, p, f, mem) {
      let s = '';
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
        const x = 96 + (j - 1) * 25, y = 14 + (i - 1) * 25, sm = i + j;
        s += K.r(x, y, 23, 23, sm === v.a ? 'fa' : sm === v.b ? 'ff' : 'fc', 3) + K.t(x + 11.5, y + 16, sm, 's');
      }
      for (let k = 1; k <= 6; k++) s += K.t(96 + (k - 1) * 25 + 11.5, 172, k, 's tm') + K.t(88, 14 + (k - 1) * 25 + 16, k, 's tm', 'end');
      const r = Math.sin((mem.reloj || 0) * 1.7) * 8;
      s += `<g transform="rotate(${K.n(r)} 44 60)">` + K.r(26, 42, 36, 36, 'fn', 7) + K.c(36, 52, 3, 'fk') + K.c(52, 68, 3, 'fk') + K.c(44, 60, 3, 'fk') + '</g>';
      s += K.t(290, 40, '«todas las', 's tf') + K.t(290, 56, 'sumas salen', 's tf') + K.t(290, 72, 'igual»', 's tf');
      for (let q = 2; q <= 12; q++) s += K.t(D5x(q), 215, q, 's tm');
      s += K.t(10, 197, 'a', 'b ta', 'start') + K.t(10, 237, 'b', 'b tf', 'start');
      const bien = ways(v.a) === p.veces * ways(v.b);
      return s + K.f(f, K.t(298, 106, `${v.a} → ${ways(v.a)}`, 'b ta') + K.t(298, 128, `${v.b} → ${ways(v.b)}`, 'b tf') + K.t(298, 146, 'formas', 's tm') + K.t(298, 166, bien ? 'triple: cae' : 'no es triple', bien ? 's to' : 's tf'));
    },
    aviso: v => `La suma ${v.a} sale de ${ways(v.a)} formas y la ${v.b} de ${ways(v.b)}: cuenta las casillas de cada una en la tabla.`,
    bien: v => `${v.a} sale de ${ways(v.a)} formas y ${v.b} de ${ways(v.b)}: no salen igual, y con un solo par así la frase cae.`,
    lee: v => `$${ways(v.a)} \\text{ formas frente a } ${ways(v.b)}$`,
  });

  // 2.6 · El promedio que sube: «si el promedio subió, todos subieron». Se mueven las cuatro notas nuevas hasta que el
  // promedio suba y, aun así, alguien haya bajado.
  const N6x = j => 60 + j * 64, N6 = { base: 222, u: 30 };
  XG.tacto('media-abogado', {
    guia: [['drag', 'Sube o baja las notas nuevas: el promedio debe subir y alguien debe bajar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra las cuatro notas.', alto: () => 250,
    ini: p => ({ a: p.d[0], b: p.d[1], c: p.d[2], d: p.d[3] }),
    asas: () => ['a', 'b', 'c', 'd'].map((k, j) => ({ k, min: 1, max: 5, paso: 1, cara: XG.asa.v, en: v => [N6x(j) + 18, N6.base - v[k] * N6.u], de: (x, y) => (N6.base - y) / N6.u })),
    ok: (v, p) => { const n = [v.a, v.b, v.c, v.d]; return suma(n) > suma(p.d) && n.some((x, j) => x < p.d[j]); },
    sol: () => ({ a: 5, b: 5, c: 5, d: 2 }), texto: () => 'subir algunas notas y bajar otra, como 5, 5, 5 y 2',
    vivo: v => `Notas nuevas: ${v.a}, ${v.b}, ${v.c}, ${v.d}.`,
    dib(v, K, p, f) {
      const n = [v.a, v.b, v.c, v.d], antes = suma(p.d) / 4, ahora = suma(n) / 4;
      let s = K.l(30, N6.base, 320, N6.base, 'lm');
      for (let q = 1; q <= 5; q++) s += K.t(24, N6.base - q * N6.u + 4, q, 's tm', 'end');
      n.forEach((x, j) => {
        s += K.r(N6x(j), N6.base - x * N6.u, 36, x * N6.u, x < p.d[j] ? 'ff' : 'fa', 3) + K.r(N6x(j) - 3, N6.base - p.d[j] * N6.u - 1, 42, 2, 'fk', 0) + K.t(N6x(j) + 18, N6.base + 16, p.nombres[j], 's tm');
      });
      s += K.t(170, 22, '«si el promedio subió, todos subieron»', 's tf') + K.t(320, 40, '▬ nota de antes', 's tm', 'end');
      return s + K.f(f, K.l(30, N6.base - antes * N6.u, 320, N6.base - antes * N6.u, 'lm d') + K.l(30, N6.base - ahora * N6.u, 320, N6.base - ahora * N6.u, 'lo') + K.t(320, N6.base - ahora * N6.u - 6, `promedio ${N(ahora)}`, 's to', 'end'));
    },
    aviso: (v, p) => { const s = suma([v.a, v.b, v.c, v.d]); return s <= suma(p.d) ? `Las notas suman ${s}: el promedio no subió. Sube algunas.` : 'El promedio subió, pero nadie bajó: así la frase se cumple. Baja a alguien y compensa con los demás.'; },
    bien: (v, p) => `El promedio pasó de ${N(suma(p.d) / 4)} a ${N(suma([v.a, v.b, v.c, v.d]) / 4)} y aun así alguien bajó: el promedio no dice nada de cada uno.`,
    lee: v => `$\\bar{x} = \\tfrac{${v.a + v.b + v.c + v.d}}{4}$`,
  });

  // 2.7 · El mazo del juez (en movimiento): para cada «todos», el MENOR número que lo tumba. Se arrastra el mazo hasta ese
  // número y, al soltarlo, golpea.
  const J7x = n => 30 + n * 23.33;
  XG.suelta('martillo-juez', {
    guia: [['drag', 'Lleva el mazo hasta el menor número que tumba la frase y suéltalo: golpea.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1000,
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, en: x => [J7x(x), 150], de: px => (px - 30) / 23.33, cara: (px, py) => mazo(px, py) }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(40, 24, 260, 44, 'fn', 8) + K.t(170, 52, 'tribunal: el menor caso', 's tm');
      for (let n = 0; n <= 12; n++) {
        const hit = f >= 1 && n === x;
        s += K.r(J7x(n) - 10, 180, 20, 22, hit ? (x === t.r ? 'bien' : 'mal') : 'fc', 4) + K.t(J7x(n), 196, n, 's');
      }
      if (f > 0) {
        const g = -40 + 40 * Math.min(1, f * 1.5);
        s += `<g transform="rotate(${K.n(g)} ${K.n(J7x(x))} ${K.n(176)})">` + K.r(J7x(x) - 4, 132, 8, 44, 'fk', 2) + K.r(J7x(x) - 16, 120, 32, 14, 'fF', 3) + '</g>';
      }
      return s;
    },
    falla: (t, x) => (x < t.r ? `Con ${x} la frase no cae: no cumple la condición o sí cumple la conclusión. Prueba más arriba.` : `Revisa: ¿${x} cumple la condición y falla la conclusión? ¿Hay uno menor que lo haga?`),
    cuenta: t => t.c,
  });

  // ══════════════════════════════════════════════════════════ 3 · ¿Alcanza la información? (el expediente)

  // 3.1 · El expediente de precios: cuatro datos con su interruptor. En el plano, cada dato encendido traza su recta y solo
  // quedan los puntos que cumplen todo. Se encienden solo dos que, juntos, dejan un único par de precios.
  const X1x = i => 162 + i * 15.6, X1y = j => 210 - j * 17;
  const exCumple = (v, p) => { const on = p.cartas.filter((c, k) => v['k' + k]); const r = []; for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) if (on.every(c => c.f(i, j))) r.push([i, j]); return r; };
  XG.tacto('expediente-precios', {
    guia: [['drag', 'Enciende datos con su interruptor: en el plano quedan los precios posibles.', { tile: '●', slot: 'ahí' }]],
    pie: 'Desliza los interruptores de los datos del expediente.', alto: () => 238, vive: true,
    ini: p => Object.fromEntries(p.cartas.map((c, k) => ['k' + k, 0])),
    asas: p => p.cartas.map((c, k) => ({ k: 'k' + k, min: 0, max: 1, paso: 1, teclaH: true, cara: (x, y, v) => llave(x, y, v['k' + k]), en: v => [106 + v['k' + k] * 20, 47 + k * 48], de: x => (x - 106) / 20 })),
    ok: (v, p) => p.cartas.filter((c, k) => v['k' + k]).length === 2 && exCumple(v, p).length === 1,
    sol: p => Object.fromEntries(p.cartas.map((c, k) => ['k' + k, p.sol.includes(k) ? 1 : 0])),
    texto: p => `${p.sol.map(k => p.cartas[k].t).join(' con ')} (o con el que dice lo mismo)`,
    vivo: (v, p) => `Datos encendidos: ${p.cartas.filter((c, k) => v['k' + k]).length}.`,
    dib(v, K, p, f, mem) {
      const quedan = exCumple(v, p), luz = 0.55 + 0.45 * Math.abs(Math.sin((mem.reloj || 0) * 0.9));
      let s = `<g opacity="${K.n(luz)}">` + K.c(16, 14, 5, 'fG') + '</g>' + K.t(26, 18, 'expediente', 's tm', 'start');
      p.cartas.forEach((c, k) => { const y = 28 + k * 48; s += K.r(8, y, 132, 38, v['k' + k] ? 'fo' : 'fc', 5) + K.t(14, y + 23, c.t, 's', 'start'); });
      s += K.l(X1x(0), X1y(0), X1x(10.5), X1y(0), 'lm') + K.l(X1x(0), X1y(0), X1x(0), X1y(10.5), 'lm') + K.t(X1x(10.5), X1y(0) + 26, p.ex, 's tm', 'end') + K.t(X1x(0) + 6, 22, p.ey, 's tm', 'start');
      for (let i = 0; i <= 10; i += 2) s += K.t(X1x(i), X1y(0) + 14, i, 's tm') + K.t(X1x(0) - 6, X1y(i) + 4, i, 's tm', 'end');
      p.cartas.forEach((c, k) => { if (v['k' + k] && c.l) { const [a, b, q] = c.l, pts = []; for (let i = 0; i <= 10; i += 0.5) { const j = (q - a * i) / b; if (j >= 0 && j <= 10) pts.push([X1x(i), X1y(j)]); } if (pts.length > 1) s += K.pl(pts, 'la'); } });
      for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) s += K.c(X1x(i), X1y(j), 1.6, 'fn');
      quedan.forEach(([i, j]) => { s += K.c(X1x(i), X1y(j), quedan.length === 1 ? 6 : 3.2, 'fA'); });
      s += K.t(236, 236, quedan.length === 1 ? 'queda un solo par' : `quedan ${quedan.length} pares posibles`, quedan.length === 1 ? 's to' : 's tm');
      return s + K.f(f, quedan.length === 1 ? K.t(X1x(quedan[0][0]) + 10, X1y(quedan[0][1]) - 8, `(${quedan[0][0]}, ${quedan[0][1]})`, 'b to', 'start') : '');
    },
    aviso: (v, p) => { const on = p.cartas.filter((c, k) => v['k' + k]).length; return on !== 2 ? `Encendiste ${on} datos: se piden solo dos que, juntos, alcancen.` : 'Esos dos no alcanzan: quedan varios pares. Mira si dicen lo mismo con otras palabras o si uno no fija nada.'; },
    bien: (v, p) => p.bien,
  });

  // 3.2 · La urna del expediente: dos datos sobre rojas y azules. Se suben las dos palancas hasta la única urna que cumple los
  // dos a la vez.
  XG.tacto('urna-dos-datos', {
    guia: [['drag', 'Sube o baja las dos palancas hasta la urna que cumple los dos datos a la vez.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la palanca de las rojas y la de las azules.', alto: () => 244,
    ini: () => ({ r: 2, a: 2 }),
    asas: () => [
      { k: 'r', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [44, 212 - v.r * 12], de: (x, y) => (212 - y) / 12 },
      { k: 'a', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [296, 212 - v.a * 12], de: (x, y) => (212 - y) / 12 },
    ],
    ok: (v, p) => v.a === v.r + p.mas && v.r * p.den === (v.r + v.a) * p.num, sol: p => { const r = p.mas * p.num / (p.den - 2 * p.num); return { r, a: r + p.mas }; },
    texto: p => { const r = p.mas * p.num / (p.den - 2 * p.num); return `${r} rojas y ${r + p.mas} azules`; },
    vivo: v => `${v.r} rojas y ${v.a} azules.`,
    dib(v, K, p, f) {
      let s = K.l(44, 68, 44, 212, 'lm gr') + K.l(296, 68, 296, 212, 'lm gr') + K.t(44, 234, 'rojas', 's tf') + K.t(296, 234, 'azules', 's ta');
      s += K.p([[96, 66], [244, 66], [232, 214], [108, 214]], 'fn') + K.r(118, 54, 104, 14, 'fc', 5);
      const bolas = [...Array(v.r).fill('ff'), ...Array(v.a).fill('fa')];
      bolas.forEach((c, i) => { s += K.c(124 + (i % 6) * 18, 202 - Math.floor(i / 6) * 18, 7.5, c); });
      s += K.r(96, 6, 148, 40, 'fc', 5) + K.t(170, 21, `${p.mas} azules más que rojas`, 's') + K.t(170, 38, `roja: ${p.num} de cada ${p.den}`, 's');
      const bien = v.r * p.den === (v.r + v.a) * p.num && v.a === v.r + p.mas;
      return s + K.f(f, K.t(170, 132, `${v.r} de ${v.r + v.a}`, 'b ' + (bien ? 'to' : 'tf')));
    },
    aviso: (v, p) => (v.a !== v.r + p.mas ? `Primer dato: debe haber ${p.mas} azules más que rojas, y hay ${v.a - v.r}.` : `Las azules cumplen, pero la roja sale ${v.r} de ${v.r + v.a}, no ${p.num} de cada ${p.den}. Cada dato solo deja muchas urnas.`),
    bien: (v, p) => `${v.a} = ${v.r} + ${p.mas} y ${v.r} de ${v.r + v.a} es ${p.num} de cada ${p.den}: un dato solo deja muchas urnas; juntos, una.`,
    lee: v => `$P(\\text{roja}) = \\tfrac{${v.r}}{${v.r + v.a}}$`,
  });

  // 3.3 · El balancín del promedio (prueba y ajusta): el promedio es el punto de equilibrio. Faltan dos datos iguales; se ponen
  // en la tabla y, al soltarla, el balancín se queda quieto o se va de lado.
  const B3x = x => 30 + x * 28, B3 = { y: 150 };
  const torque = (v, p) => p.d.reduce((s, x) => s + (x - p.m), 0) + 2 * (v.x - p.m);
  XG.ensayo('balancin-promedio', {
    guia: [['drag', 'Pon los dos datos iguales en la tabla y toca ▶: el balancín se suelta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los dos datos que faltan por la tabla.', alto: () => 250, ms: 1700, intentos: 3,
    lanza: () => [312, 226],
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: 0, max: 10, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [B3x(v.x), 98], de: x => (x - 30) / 28 }],
    logra: (v, p) => Math.abs(torque(v, p)) < 1e-9,
    resultado: (v, p) => { const q = torque(v, p); return Math.abs(q) < 1e-9 ? `Con los dos en ${N(v.x)} el balancín se queda quieto.` : `Con los dos en ${N(v.x)} el balancín se fue a la ${q > 0 ? 'derecha' : 'izquierda'}.`; },
    sol: p => ({ x: (p.m * (p.d.length + 2) - suma(p.d)) / 2 }), texto: p => `los dos en ${N((p.m * (p.d.length + 2) - suma(p.d)) / 2)}`,
    aviso: (v, p) => `Con promedio ${p.m}, los ${p.d.length + 2} datos suman ${p.m * (p.d.length + 2)}; los que ya están suman ${suma(p.d)}. Lo que falta se reparte entre los dos.`,
    bien: (v, p) => `${p.d.join(' + ')} + ${N(v.x)} + ${N(v.x)} = ${p.m * (p.d.length + 2)}: con el promedio y «son iguales» alcanza. Sin el segundo dato, no.`,
    lee: (v, p) => `$\\tfrac{${p.d.join(' + ')} + 2\\cdot${N(v.x)}}{${p.d.length + 2}} = ${N((suma(p.d) + 2 * v.x) / (p.d.length + 2))}$`,
    dib(v, K, p, t, mem) {
      const g = Math.max(-11, Math.min(11, torque(v, p) * 2.4)) * Math.min(1, t * 1.3), fx = B3x(p.m);
      let s = K.p([[fx, B3.y + 4], [fx - 14, B3.y + 30], [fx + 14, B3.y + 30]], 'fk') + K.l(16, B3.y + 30, 324, B3.y + 30, 'lm') + K.t(fx, B3.y + 46, `promedio ${p.m}`, 's to');
      if (t === 0) s += K.r(B3x(0.2) - 6, B3.y + 4, 12, 26, 'fn', 2) + K.r(B3x(9.8) - 6, B3.y + 4, 12, 26, 'fn', 2);
      mem.rastros.forEach(r => { s += K.t(B3x(r.v.x), 72, torque(r.v, p) > 0 ? '→' : '←', 's tm rastro'); });
      let tabla = K.r(B3x(0) - 8, B3.y - 4, B3x(10) - B3x(0) + 16, 8, 'fc', 3);
      for (let x = 0; x <= 10; x++) tabla += K.l(B3x(x), B3.y - 4, B3x(x), B3.y + 4, 'lm') + K.t(B3x(x), B3.y + 18, x, 's tm');
      const cuenta = {};
      p.d.forEach(x => { cuenta[x] = (cuenta[x] || 0) + 1; tabla += K.r(B3x(x) - 9, B3.y - 4 - 16 * cuenta[x], 18, 15, 'fg', 3); });
      tabla += K.r(B3x(v.x) - 9, B3.y - 20, 18, 15, 'fa', 3) + K.r(B3x(v.x) - 9, B3.y - 36, 18, 15, 'fa', 3);
      s += `<g transform="rotate(${K.n(g)} ${K.n(fx)} ${B3.y})">${tabla}</g>`;
      s += K.r(14, 10, 230, 24, 'fc', 5) + K.t(129, 26, `datos: ${p.d.join(', ')} y dos iguales`, 's');
      return s;
    },
  });

  // 3.4 · Las varillas: dos lados de un triángulo y el tercero entero. Se ponen en la regla las marcas del menor y del mayor
  // tercer lado posibles; al comprobar se arman los dos triángulos.
  const V4x = c => 30 + (c - 1) * 20;
  const tri = (K, cx, by, a, b, c, k, ok) => {
    const x0 = cx - c * k / 2, x1 = cx + c * k / 2, px = (a * a - b * b + c * c) / (2 * c), py = Math.sqrt(Math.max(0, a * a - px * px));
    return ok ? K.p([[x0, by], [x1, by], [x0 + px * k, by - py * k]], 'fa') + K.l(x0, by, x1, by, 'lo gr')
      : K.l(x0, by, x1, by, 'lf gr') + K.l(x0, by, x0 + a * k * 0.94, by - 6, 'lm gr') + K.l(x1, by, x1 - b * k * 0.94, by - 6, 'lm gr');
  };
  XG.tacto('varilla-extremos', {
    guia: [['drag', 'Pon en la regla la marca del tercer lado más corto y la del más largo que caben.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra las dos marcas de la regla.', alto: () => 248,
    ini: () => ({ lo: 1, hi: 15 }),
    asas: () => [
      { k: 'lo', min: 1, max: 15, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [V4x(v.lo), 228], de: x => (x - 30) / 20 + 1 },
      { k: 'hi', min: 1, max: 15, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [V4x(v.hi), 174], de: x => (x - 30) / 20 + 1 },
    ],
    ok: (v, p) => v.lo === Math.abs(p.a - p.b) + 1 && v.hi === p.a + p.b - 1, sol: p => ({ lo: Math.abs(p.a - p.b) + 1, hi: p.a + p.b - 1 }), texto: p => `de ${Math.abs(p.a - p.b) + 1} a ${p.a + p.b - 1}`,
    vivo: v => `Marcas: el menor en ${v.lo}, el mayor en ${v.hi}.`,
    dib(v, K, p, f) {
      let s = K.l(V4x(1) - 8, 200, V4x(15) + 8, 200, 'lm gr');
      for (let c = 1; c <= 15; c++) s += K.l(V4x(c), 195, V4x(c), 205, 'lm') + K.t(V4x(c), 216, c, 's tm');
      s += K.t(334, 160, 'mayor', 's tm', 'end') + K.t(334, 246, 'menor', 's tm', 'end');
      s += K.l(30, 30, 30 + p.a * 14, 30, 'la gr') + K.t(36 + p.a * 14, 34, p.a, 's ta', 'start') + K.l(30, 52, 30 + p.b * 14, 52, 'lg gr') + K.t(36 + p.b * 14, 56, p.b, 's tg', 'start');
      s += K.t(334, 34, 'dos varillas', 's tm', 'end') + K.t(334, 52, 'y el tercer lado entero', 's tm', 'end');
      const vale = c => c > Math.abs(p.a - p.b) && c < p.a + p.b;
      return s + K.f(f, tri(K, 92, 146, p.a, p.b, v.lo, 6, vale(v.lo)) + K.t(92, 162, `menor: ${v.lo}`, vale(v.lo) && v.lo === Math.abs(p.a - p.b) + 1 ? 's to' : 's tf')
        + tri(K, 244, 146, p.a, p.b, v.hi, 6, vale(v.hi)) + K.t(244, 162, `mayor: ${v.hi}`, vale(v.hi) && v.hi === p.a + p.b - 1 ? 's to' : 's tf'));
    },
    aviso: (v, p) => `El tercer lado debe ser menor que ${p.a} + ${p.b} (si no, las varillas no se alcanzan) y mayor que ${p.b} − ${p.a} (si no, queda chato).`,
    bien: (v, p) => `Entre ${Math.abs(p.a - p.b)} y ${p.a + p.b}, sin tocarlos: de ${v.lo} a ${v.hi}. No se sabe el lado, pero sí hasta dónde llega.`,
    lee: (v, p) => `$${Math.abs(p.a - p.b)} < c < ${p.a + p.b}$`,
  });

  // 3.5 · Los dos testigos: cada uno da una pista sobre la edad; ninguna sola alcanza. Se lleva la marca de la edad a la única
  // que cumple las dos. Los intervalos de cada testigo salen al comprobar.
  const A5x = e => 30 + (e - 10) * 18.6;
  XG.tacto('edad-testigos', {
    guia: [['drag', 'Lleva la marca por la línea de edades hasta la única que cumple las dos pistas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la marca de la edad.', alto: () => 236,
    ini: () => ({ e: 12 }),
    asas: () => [{ k: 'e', min: 10, max: 25, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [A5x(v.e), 184], de: x => (x - 30) / 18.6 + 10 }],
    ok: (v, p) => v.e >= p.lo && v.e <= p.hi, sol: p => ({ e: p.lo }), texto: p => `${p.lo} años`,
    vivo: v => `Edad marcada: ${v.e}.`,
    dib(v, K, p, f) {
      let s = K.r(8, 12, 156, 52, 'fc', 8) + K.p([[50, 63], [62, 63], [46, 76]], 'fc') + K.t(86, 34, p.t1[0], 's') + K.t(86, 52, p.t1[1], 's');
      s += K.r(176, 12, 156, 52, 'fc', 8) + K.p([[278, 63], [290, 63], [296, 76]], 'fc') + K.t(254, 34, p.t2[0], 's') + K.t(254, 52, p.t2[1], 's');
      s += K.c(46, 94, 9, 'fk') + K.c(296, 94, 9, 'fk') + K.t(170, 100, 'dos testigos', 's tm');
      s += K.l(A5x(10) - 6, 184, A5x(25) + 6, 184, 'lm gr');
      for (let e = 10; e <= 25; e++) s += K.l(A5x(e), 179, A5x(e), 189, 'lm') + (e % 5 ? '' : K.t(A5x(e), 208, e, 's tm'));
      return s + K.f(f, K.r(A5x(p.lo) - 4, 128, A5x(25) - A5x(p.lo) + 8, 12, 'fg', 6) + K.r(A5x(10) - 4, 146, A5x(p.hi) - A5x(10) + 8, 12, 'fa', 6)
        + K.t(A5x(v.e), 228, `${v.e} años`, v.e >= p.lo && v.e <= p.hi ? 'b to' : 'b tf'));
    },
    aviso: (v, p) => `Cada pista deja muchas edades: la primera, de ${p.lo} en adelante; la segunda, hasta ${p.hi}. Busca la que está en las dos.`,
    bien: (v, p) => `La primera pista deja ${p.lo} o más; la segunda, ${p.hi} o menos: juntas solo dejan ${v.e}.`,
    lee: (v, p) => `$e \\ge ${p.lo} \\text{ y } e \\le ${p.hi}$`,
  });

  // 3.6 · Las tapas de Ana y Beto: no se sabe cuántas tiene cada uno, pero sí lo seguro. Se corre la marca hasta el menor
  // número de tapas que Ana tiene en todos los casos posibles.
  const T6x = k => 20 + k * 10;
  XG.tacto('reparto-tapas', {
    guia: [['drag', 'Corre la marca hasta el menor número de tapas que Ana tiene con seguridad.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la marca por la fila de tapas.', alto: () => 238,
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [T6x(v.k), 196], de: x => (x - 20) / 10 }],
    ok: (v, p) => v.k === Math.floor(p.total / 2) + 1, sol: p => ({ k: Math.floor(p.total / 2) + 1 }), texto: p => `al menos ${Math.floor(p.total / 2) + 1}`,
    vivo: (v, p) => `Ana tiene seguro al menos ${v.k} de ${p.total}.`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, `${p.total} tapas entre Ana y Beto; Ana tiene más`, 's');
      for (let i = 0; i < p.total; i++) s += K.c(T6x(i) + 5, 56, 4.5, i < v.k ? 'fa' : 'fn');
      s += K.l(T6x(0), 196, T6x(p.total), 196, 'lm gr') + K.t(T6x(0), 220, 0, 's tm') + K.t(T6x(p.total), 220, p.total, 's tm') + K.t(170, 234, 'lo seguro de Ana', 's ta');
      const m = Math.floor(p.total / 2) + 1;
      const fila = (y, a) => { let q = ''; for (let i = 0; i < p.total; i++) q += K.c(T6x(i) + 5, y, 4.5, i < a ? 'fa' : 'fg'); return q; };
      return s + K.f(f, fila(104, m) + K.t(330, 92, `Ana ${m}, Beto ${p.total - m}`, 's tm', 'end') + fila(146, p.total - 1) + K.t(330, 134, `Ana ${p.total - 1}, Beto 1`, 's tm', 'end'));
    },
    aviso: () => 'Busca el caso más apretado: si Ana tiene más, ¿cuál es el reparto más parejo posible? Con la mitad exacta empatarían.',
    bien: (v, p) => `Con ${v.k} y ${p.total - v.k}, Ana apenas pasa; en cualquier otro reparto tiene más. Seguro: al menos ${v.k}.`,
    lee: p => '',
  });

  // 3.7 · El cajón del archivo (en movimiento): no se sabe el valor exacto, pero sí hasta dónde llega. Se saca el cajón hasta
  // ese número y, al soltarlo, la ficha cae en su lugar.
  const K7x = n => 24 + n * 12;
  XG.suelta('archivo-extremo', {
    guia: [['drag', 'Saca el cajón hasta el número extremo que se pide y suéltalo: cae la ficha.', { tile: '●', slot: 'ahí' }]],
    alto: 212, ms: 1100,
    asa: () => ({ min: 0, max: 24, paso: 1, ini: 0, en: x => [K7x(x), 120], de: px => (px - 24) / 12, cara: (px, py) => XG.asa.h(px, py) }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(10, 40, 320, 60, 'fn', 6) + K.r(Math.max(12, K7x(x) - 30), 52, 30, 36, 'fc', 4) + K.t(Math.max(12, K7x(x) - 30) + 15, 76, x, 's');
      s += K.l(K7x(0), 170, K7x(24), 170, 'lm gr');
      for (let n = 0; n <= 24; n++) s += K.l(K7x(n), 165, K7x(n), 175, 'lm') + (n % 2 ? '' : K.t(K7x(n), 192, n, 's tm'));
      if (f > 0) { const y = 20 + 140 * Math.min(1, f * 1.3); s += K.r(K7x(x) - 10, y - 14, 20, 14, f >= 1 ? (x === t.r ? 'bien' : 'mal') : 'fo', 3); }
      return s;
    },
    falla: (t, x) => ((/mínimo/.test(t.q) ? x > t.r : x < t.r) ? 'Se puede llegar más lejos: lleva los demás al otro extremo.' : 'Ahí ya no cabe: revisa la condición con ese número.'),
    cuenta: t => t.c,
  });

  return { primo, ways, exCumple };
})();

// XG.tacto no copia `vive` al registro: se marca aquí para que estas escenas cuenten como juegos en movimiento.
['lupa-eslabon', 'ruleta-dicho', 'rectangulo-abogado', 'dado-abogado', 'expediente-precios'].forEach(g => { if (GAMES[g]) GAMES[g].vive = true; });
