// Cálculo Integral · juegos de la lección int-21 «Curvas paramétricas» (spec 2026-12-07-curso-calculo-integral). Un móvil con
// reloj: (x(t), y(t)) dice dónde está en cada instante; el rastro es la curva y el reloj pone sentido y rapidez. Eliminar el
// parámetro, la misma curva con otro reloj, la cicloide, la pendiente y′/x′ (tangentes horizontales y verticales), el área
// ∫ y x′ dt y un lanzamiento donde el tiempo une x con y. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados
// con INTK y las piezas XPK; sin lienzo ni colores propios. Las curvas polinómicas van como coeficientes [c₀, c₁, c₂, …].
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const pv = (c, t) => c.reduce((s, a, i) => s + a * t ** i, 0);          // valor del polinomio
  const pd = c => c.slice(1).map((a, i) => a * (i + 1));                    // su derivada
  const PI = Math.PI;
  // t = k·π/4 escrito corto (escena) y en TeX.
  const piU = (k, d = 4) => { const g = (a, b) => (b ? g(b, a % b) : a), m = g(Math.abs(k), d), n = k / m, q = d / m; if (!k) return '0'; const s = `${Math.abs(n) === 1 ? '' : Math.abs(n)}π${q === 1 ? '' : `/${q}`}`; return k < 0 ? `−${s}` : s; };
  const piT = (k, d = 4) => { const g = (a, b) => (b ? g(b, a % b) : a), m = g(Math.abs(k), d), n = k / m, q = d / m; if (!k) return '0'; const s = q === 1 ? `${Math.abs(n) === 1 ? '' : Math.abs(n)}\\pi` : `\\tfrac{${Math.abs(n) === 1 ? '' : Math.abs(n)}\\pi}{${q}}`; return k < 0 ? `-${s}` : s; };
  // El rastro de (X(t), Y(t)) entre a y b (en el sentido que sea), recortado al cuadro del plano.
  function traza(K, P, X, Y, a, b, cls = 'la gr', n = 140) {
    if (Math.abs(b - a) < 1e-9) return '';
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const t = a + (b - a) * i / n, x = X(t), y = Y(t);
      if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(q => K.pl(q, cls)).join('');
  }
  // Flecha de la velocidad en t (largo fijo en píxeles), para el sentido del móvil.
  function flecha(K, P, X, Y, t, cls = 'lo gr', largo = 22, h = 1e-4) {
    const x = P.X(X(t)), y = P.Y(Y(t)), dx = P.X(X(t + h)) - x, dy = P.Y(Y(t + h)) - y, m = Math.hypot(dx, dy);
    return m < 1e-12 ? '' : K.ar(x, y, x + dx / m * largo, y + dy / m * largo, cls);
  }
  const anillo = (K, x, y, r = 8, cls = 'lo gr') => K.arc(x, y, r, 0, 360, cls);

  // ------------------------------------------------------------------------------- el móvil que pasa dos veces por el mismo punto
  // x = t², y = t³ − a·t (con a = k²) pasa por P = (a, 0) en t = −k y en t = k. Se arrastra el reloj al instante pedido; el rastro
  // se pinta en vivo con una marca cada medio segundo. Al comprobar se ven las dos pasadas.
  //   params { a, pide: 1 | 2 (primera o segunda pasada), t0, t1, ini, ok }
  const cruce = p => {
    const k = Math.sqrt(p.a), X = t => t * t, Y = t => t ** 3 - p.a * t;
    let m = 0; for (let i = 0; i <= 100; i++) m = Math.max(m, Math.abs(Y(p.t0 + (p.t1 - p.t0) * i / 100)));
    return { k, X, Y, sol: p.pide === 2 ? k : -k, P: INTK.plano({ x0: -0.5, x1: Math.max(p.t0 ** 2, p.t1 ** 2) + 0.5, y0: -m - 0.6, y1: m + 0.6 }, { x: 40, y: 14, w: 270, h: 176 }) };
  };
  XG.figura('movil-cruce', {
    ini: p => ({ t: p.ini }),
    manijas: p => [{ k: 't', min: p.t0, max: p.t1, paso: 0.5, et: 'el reloj: t', rot: v => N(v.t) }],
    ok: (v, p) => v.t === cruce(p).sol,
    sol: p => ({ t: cruce(p).sol }),
    texto: p => { const c = cruce(p); return `$t = ${c.sol}$: $x = ${c.sol * c.sol}$, $y = ${c.sol ** 3 - p.a * c.sol}$, ${p.pide === 2 ? 'segunda' : 'primera'} pasada por $P$`; },
    alto: () => 262, pie: 'Arrastra el reloj: el móvil avanza y deja su rastro.',
    dib(v, K, p, f) {
      const { k, X, Y, P, sol } = cruce(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: 'y' }) + traza(K, P, X, Y, p.t0, p.t1, 'lm d') + traza(K, P, X, Y, p.t0, v.t);
      for (let t = p.t0; t <= v.t + 1e-9; t += 0.5) h += K.c(P.X(X(t)), P.Y(Y(t)), 2.5, 'fa');
      h += anillo(K, P.X(p.a), P.Y(0), 9) + K.t(P.X(p.a) + 12, P.Y(0) - 10, `P = (${N(p.a)}, 0)`, 's to', 'start');
      h += K.c(P.X(X(v.t)), P.Y(Y(v.t)), 6, 'fk') + flecha(K, P, X, Y, v.t, 'la gr');
      h += K.t(8, 16, `t = ${N(v.t)}`, 's ta', 'start');
      const bien = v.t === sol;
      return h + K.f(f, K.c(P.X(p.a), P.Y(0), 5, 'fo') + K.t(332, 16, `pasa por P en t = ${N(-k)} y en t = ${N(k)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const { X, Y } = cruce(p); return `$t = ${v.t}$: el móvil está en $(${N(X(v.t)).replace('−', '-')}, ${N(Y(v.t)).replace('−', '-')})$`; },
    aviso: (v, p) => {
      const { k, X, Y, sol } = cruce(p);
      if (v.t === -sol) return `En t = ${N(-sol)} el móvil también está en P, pero es la ${p.pide === 2 ? 'primera' : 'segunda'} pasada: el reloj ${p.pide === 2 ? 'todavía no llega' : 'ya pasó'} a la que se pide.`;
      if (v.t === 0) return 'En t = 0 vale y = 0, pero x = 0: el móvil está en el origen, no en P. Un punto pide las dos coordenadas.';
      return `En t = ${N(v.t)} el móvil está en (${N(X(v.t))}, ${N(Y(v.t))}), no en P. Busca los t con x(t) = ${N(p.a)} y y(t) = 0 (son ±${N(k)}).`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------------ eliminar el parámetro: la elipse
  // x = h + a cos t, y = k + b sen t. Se arrastran el centro y los cuadrados de los semiejes a la ecuación (x ∓ □)²/□ + (y ∓ □)²/□ = 1.
  // Arriba, el móvil en t = 0, π/2, π, 3π/2; al comprobar se traza la curva entera.
  //   params { h, k, a, b, metas: [|h|, a², |k|, b²], fichas, mira: [centro, semiejes], trampas, ok }
  const pElipse = p => INTK.plano({ x0: Math.min(-0.5, p.h - p.a - 0.8), x1: Math.max(0.5, p.h + p.a + 0.8), y0: Math.min(-0.5, p.k - p.b - 0.6), y1: Math.max(0.5, p.k + p.b + 0.6) }, { x: 40, y: 28, w: 260, h: 132 });
  const sg = v => (v >= 0 ? '−' : '+');           // x − h: con h ≥ 0 se ve «x −», con h < 0 se ve «x +»
  XG.rotula('movil-elimina', {
    slots: () => [{ x: 108, y: 194, w: 44, h: 30 }, { x: 102, y: 240, w: 44, h: 30 }, { x: 250, y: 194, w: 44, h: 30 }, { x: 244, y: 240, w: 44, h: 30 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 260,
    texto: p => `$\\dfrac{(x ${p.h >= 0 ? '-' : '+'} ${Math.abs(p.h)})^2}{${p.a * p.a}} + \\dfrac{(y ${p.k >= 0 ? '-' : '+'} ${Math.abs(p.k)})^2}{${p.b * p.b}} = 1$`,
    fondo(K, p, f) {
      const P = pElipse(p), X = t => p.h + p.a * Math.cos(t), Y = t => p.k + p.b * Math.sin(t);
      let h = K.t(170, 16, `x = ${N(p.h)} + ${p.a} cos t,   y = ${N(p.k)} + ${p.b} sen t`, 's ta') + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
      [[0, 't = 0'], [PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2']].forEach(([t, s], i) => {
        const x = P.X(X(t)), y = P.Y(Y(t));
        h += K.c(x, y, 4.5, 'fk') + K.t(x + [10, 0, -10, 0][i], y + [4, -9, 4, 17][i], s, 's tm', ['start', 'middle', 'end', 'middle'][i]);
      });
      h += K.t(84, 199, '(x ' + sg(p.h), 'ta', 'end') + K.t(134, 199, ')²', 'ta', 'start') + K.l(50, 217, 158, 217, 'lm gr')
        + K.t(178, 222, '+', 'ta') + K.t(226, 199, '(y ' + sg(p.k), 'ta', 'end') + K.t(276, 199, ')²', 'ta', 'start') + K.l(192, 217, 300, 217, 'lm gr')
        + K.t(306, 222, '= 1', 'ta', 'start');
      return h + K.f(f, traza(K, P, X, Y, 0, 2 * PI * Math.max(0.02, f), 'lo gr') + K.c(P.X(p.h), P.Y(p.k), 3.5, 'fo') + K.t(P.X(p.h), P.Y(p.k) - 8, 'centro', 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i % 2]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------------------- la misma curva con otro reloj: x = cos(k s)
  // x = cos(k s), y = sen(k s) con 0 ≤ s ≤ S·π dibuja la circunferencia unitaria; k decide cuántas vueltas y en qué sentido. Se elige
  // k con la regla; al comprobar el móvil recorre su camino.   params { S (en unidades de π), St (texto), sentido: 1 antihorario | −1 horario, min, max, ini, sol, ok }
  const PC = INTK.plano({ x0: -1.6, x1: 1.6, y0: -1.25, y1: 1.25 }, { x: 54, y: 26, w: 232, h: 181 });
  const vueltas = (k, p) => Math.abs(k) * p.S / 2;
  XG.figura('movil-otro-reloj', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k: cuántas veces más rápido corre el ángulo', rot: v => N(v.k) }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${p.sol}$: una vuelta en sentido ${p.sentido > 0 ? 'antihorario' : 'horario'}`,
    alto: () => 270,
    dib(v, K, p, f) {
      const X = s => Math.cos(v.k * s), Y = s => Math.sin(v.k * s), fin = p.S * PI * f;
      let h = K.arc(PC.X(0), PC.Y(0), PC.X(1) - PC.X(0), 0, 360, 'lm d') + K.l(PC.X(-1.4), PC.Y(0), PC.X(1.4), PC.Y(0), 'ls') + K.l(PC.X(0), PC.Y(-1.15), PC.X(0), PC.Y(1.15), 'ls');
      const kt = v.k === 1 ? '' : v.k === -1 ? '−' : N(v.k);
      h += K.t(8, 16, `x = cos(${kt}s),  y = sen(${kt}s)`, 's ta', 'start') + K.t(332, 16, `0 ≤ s ≤ ${p.St}`, 's tm', 'end');
      h += K.c(PC.X(1), PC.Y(0), 4.5, 'fk') + K.t(PC.X(1) + 8, PC.Y(0) + 16, 's = 0', 's tm', 'start');
      if (f < 0.01 || v.k === 0) return h + K.f(f, K.t(170, 214, 'no se mueve: se queda en (1, 0)', 's tf'));
      const n = vueltas(v.k, p), bien = v.k === p.sol;
      // Cada vuelta un poco más afuera, para que se vea que pasa otra vez por los mismos puntos.
      let tr = '';
      for (let j = 0; j * 2 * PI / Math.abs(v.k) < fin - 1e-9; j++) {
        const a = j * 2 * PI / Math.abs(v.k), b = Math.min(fin, (j + 1) * 2 * PI / Math.abs(v.k)), r = 1 + 0.1 * j;
        tr += traza(K, PC, s => r * Math.cos(v.k * s), s => r * Math.sin(v.k * s), a, b, j ? 'lf gr' : 'lo gr', 90);
      }
      return h + tr + K.c(PC.X(X(fin)), PC.Y(Y(fin)), 6, 'fk') + flecha(K, PC, X, Y, fin, 'la gr')
        + K.t(170, 214, `${N(n)} vuelta${n === 1 ? '' : 's'}, sentido ${v.k > 0 ? 'antihorario' : 'horario'}`, `s ${bien ? 'to' : 'tf'}`);
    },
    lee: (v, p) => `$k = ${v.k}$: el ángulo recorre de $0$ a $${v.k * p.S === Math.round(v.k * p.S) ? v.k * p.S : N(v.k * p.S).replace('−', '-')}\\pi$`,
    aviso: (v, p) => {
      if (v.k === 0) return 'Con k = 0 el ángulo no cambia: el móvil se queda quieto en (1, 0) y no dibuja ninguna curva.';
      const n = vueltas(v.k, p), lado = v.k * p.sentido > 0;
      if (Math.abs(n - 1) < 1e-9) return 'Da una vuelta completa, pero al revés: con k > 0 gira en sentido antihorario y con k < 0, en horario.';
      if (n < 1) return `Solo recorre ${N(n)} de vuelta: el reloj se acaba antes de cerrar la circunferencia.${lado ? '' : ' Y además gira al revés.'}`;
      return `Recorre ${N(n)} vueltas: la curva es la misma, pero pasa más de una vez por algunos puntos.${lado ? '' : ' Y además gira al revés.'}`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------------------- la cicloide: la rueda que rueda
  // Rueda de radio r con un punto de su borde que empieza en el suelo. Se arrastran la bandera del suelo (múltiplos de π/2) a donde el
  // punto vuelve a tocar el suelo y la raya de altura a lo más alto del arco. Al comprobar, la rueda da una vuelta y dibuja la cicloide.
  //   params { r, umax (en π/2), ymax, ini: { u, h }, ok }
  // Misma escala en x y en y (la rueda es redonda): el suelo queda en y ≈ 186 y el cuadro sube lo que pida la altura.
  const pCic = p => { const B = { x0: -p.r - 0.3, x1: p.umax * PI / 2 + 0.4, y0: -0.2, y1: p.ymax + 0.3 }, u = 270 / (B.x1 - B.x0), h = (B.y1 - B.y0) * u; return INTK.plano(B, { x: 18, y: 190 - h, w: 270, h }); };
  const cicX = (r, th) => r * (th - Math.sin(th)), cicY = (r, th) => r * (1 - Math.cos(th));
  XG.figura('movil-cicloide', {
    ini: p => ({ ...p.ini }),
    manijas: p => {
      const P = pCic(p);
      return [{ k: 'u', min: 1, max: p.umax, paso: 1, rot: () => '⚑', en: v => [P.X(v.u * PI / 2), P.Y(0) + 18], de: x => P.x(x) / (PI / 2) },
        { k: 'h', min: 0.5, max: p.ymax, paso: 0.5, rot: () => '↕', en: v => [314, P.Y(v.h)], de: (x, y) => P.y(y) }];
    },
    ok: (v, p) => v.u === 4 * p.r && v.h === 2 * p.r,
    sol: p => ({ u: 4 * p.r, h: 2 * p.r }),
    texto: p => `Vuelve al suelo en $x = 2\\pi r = ${2 * p.r === 1 ? '' : N(2 * p.r)}\\pi$ y sube hasta $y = 2r = ${N(2 * p.r)}$`,
    alto: () => 236, pie: 'Arrastra la bandera y la raya de altura.',
    dib(v, K, p, f) {
      const P = pCic(p), r = p.r, th = 2 * PI * f, cx = r * th, R = P.X(r) - P.X(0);
      let h = K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm gr');
      for (let k = 1; k <= p.umax; k++) h += K.l(P.X(k * PI / 2), P.Y(0) - 3, P.X(k * PI / 2), P.Y(0) + 3, 'lm') + (k % 2 ? '' : K.t(P.X(k * PI / 2), P.Y(0) - 7, piU(k, 2), 's tm'));
      h += K.t(8, 16, `rueda de radio r = ${N(r)}`, 's ta', 'start');
      // La raya de altura y la bandera.
      h += K.l(P.X(P.x0), P.Y(v.h), 300, P.Y(v.h), 'lf d') + K.t(300, P.Y(v.h) - 6, `altura ${N(v.h)}`, 's tf', 'end');
      h += K.l(P.X(v.u * PI / 2), P.Y(0), P.X(v.u * PI / 2), P.Y(0) + 6, 'lf gr') + K.t(P.X(v.u * PI / 2), 230, `x = ${piU(v.u, 2)}`, 's tf');
      // La rueda: en reposo al empezar; al comprobar rueda una vuelta y el punto dibuja la cicloide.
      h += K.arc(P.X(cx), P.Y(r), R, 0, 360, 'la gr') + K.l(P.X(cx), P.Y(r), P.X(cicX(r, th)), P.Y(cicY(r, th)), 'lm') + K.c(P.X(cx), P.Y(r), 2.5, 'fk');
      h += traza(K, P, s => cicX(r, s), s => cicY(r, s), 0, th, 'lo gr') + K.c(P.X(cicX(r, th)), P.Y(cicY(r, th)), 5, 'fk');
      const bien = v.u === 4 * r && v.h === 2 * r;
      return h + K.f(f * 2 - 1, K.t(332, 16, `2πr ≈ ${N(2 * PI * r)} · 2r = ${N(2 * r)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu bandera: $x = ${piT(v.u, 2)}$; tu altura: $${v.h}$`,
    aviso: (v, p) => {
      const r = p.r, bu = v.u === 4 * r, bh = v.h === 2 * r;
      if (!bu && v.u === 2 * r) return 'En x = πr la rueda dio media vuelta: el punto va arriba de todo, no en el suelo. Una vuelta entera avanza 2πr.';
      if (!bh && v.h === r) return 'Esa es la altura del centro de la rueda, r. El punto del borde sube hasta la cima de la rueda: 2r.';
      if (bu) return 'Dónde vuelve a tocar el suelo está bien; revisa la altura: en lo más alto, el punto queda en la cima de la rueda.';
      if (bh) return 'La altura está bien; revisa dónde vuelve a tocar el suelo: la rueda avanza lo que mide su borde.';
      return 'En una vuelta la rueda avanza su perímetro, 2πr, y el punto del borde sube hasta el diámetro, 2r.';
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- tangente vertical u horizontal en la figura de ocho
  // x = A cos t, y = B sen 2t, con t = k·π/4. Se arrastra el reloj al punto pedido; al comprobar sale la tangente con x′ y y′.
  //   params { A, B, pide: 'v' | 'h', zona (texto), donde: (x, y) → ¿está en la zona? como [sx, sy] (signos exigidos, 0 = cualquiera), sol, ini, ok }
  const ocho = p => ({ X: t => p.A * Math.cos(t), Y: t => p.B * Math.sin(2 * t), dX: t => -p.A * Math.sin(t), dY: t => 2 * p.B * Math.cos(2 * t),
    P: INTK.plano({ x0: -p.A - 0.6, x1: p.A + 0.6, y0: -p.B - 0.5, y1: p.B + 0.5 }, { x: 34, y: 24, w: 272, h: 162 }) });
  const cero = v => Math.abs(v) < 1e-9;
  XG.figura('movil-tangente', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: 0, max: 8, paso: 1, et: 'el reloj: t (en cuartos de π)', rot: v => piU(v.k) }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$t = ${piT(p.sol)}$: ${p.pide === 'v' ? "$x'(t) = 0$ y $y'(t) \\neq 0$" : "$y'(t) = 0$ y $x'(t) \\neq 0$"}`,
    alto: () => 266, pie: 'Arrastra el reloj: el móvil recorre el ocho.',
    dib(v, K, p, f) {
      const { X, Y, dX, dY, P } = ocho(p), t = v.k * PI / 4, x = X(t), y = Y(t), a = dX(t), b = dY(t), bien = v.k === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + traza(K, P, X, Y, 0, 2 * PI, 'lm gr') + traza(K, P, X, Y, 0, t, 'la gr');
      h += K.c(P.X(x), P.Y(y), 6, 'fk') + K.t(8, 16, `x = ${p.A} cos t,  y = ${p.B} sen 2t`, 's ta', 'start') + K.t(332, 16, `t = ${piU(v.k)}`, 's ta', 'end');
      // Al comprobar: la tangente (recta por el punto en la dirección (x′, y′), medida en píxeles) y las dos derivadas.
      const dir = [a * P.ux, -b * P.uy], dm = Math.hypot(...dir), L = 60, tx = dm > 1e-9 ? dir[0] / dm * L : 0, ty = dm > 1e-9 ? dir[1] / dm * L : 0;
      return h + K.f(f, (dm > 1e-9 ? K.l(P.X(x) - tx, P.Y(y) - ty, P.X(x) + tx, P.Y(y) + ty, bien ? 'lo gr' : 'lf gr') : '')
        + K.t(170, 208, `x′ = ${N(a)},  y′ = ${N(b)}`, `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const { dX, dY } = ocho(p), t = v.k * PI / 4; return `$t = ${piT(v.k)}$: $x'(t) = ${N(dX(t)).replace('−', '-')}$, $y'(t) = ${N(dY(t)).replace('−', '-')}$`; },
    aviso: (v, p) => {
      const { X, Y, dX, dY } = ocho(p), t = v.k * PI / 4, a = dX(t), b = dY(t), x = X(t), y = Y(t);
      const enZona = (p.zona[0] === 0 || Math.sign(x) === p.zona[0]) && (p.zona[1] === 0 || Math.sign(y) === p.zona[1]);
      if (p.pide === 'v' && cero(b)) return "Ahí y′ = 0: la tangente es horizontal. Cuidado con el orden: dy/dx = y′/x′, y la vertical pide x′ = 0.";
      if (p.pide === 'h' && cero(a)) return "Ahí x′ = 0: la tangente es vertical. Cuidado con el orden: dy/dx = y′/x′, y la horizontal pide y′ = 0.";
      if ((p.pide === 'v' && cero(a)) || (p.pide === 'h' && cero(b))) return enZona ? p.ok : `La tangente sí es ${p.pide === 'v' ? 'vertical' : 'horizontal'} ahí, pero el punto no está ${p.lugar}.`;
      return `En t = ${piU(v.k)} la pendiente es y′/x′ = ${N(b)} / ${N(a)} = ${N(b / a)}: ni horizontal ni vertical.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------------------- la pendiente es y′ sobre x′
  // Curva x(t), y(t) polinómicas y un instante t₀. Se inclina la recta por el punto eligiendo su pendiente; al comprobar sale la
  // tangente buena y la cuenta y′/x′.   params { x: coef, y: coef, fx, fy (texto), t0, ta, tb, caja, m0, sol, trampa (= x′/y′), mira, ok }
  const pPen = p => INTK.plano(p.caja, { x: 40, y: 24, w: 270, h: 150 });
  function recta(K, P, x0, y0, m, cls) {
    // Trozo de la recta y − y₀ = m (x − x₀) dentro del cuadro.
    let xa = P.x0, xb = P.x1;
    if (m !== 0) { const q = [(P.y0 - y0) / m + x0, (P.y1 - y0) / m + x0].sort((u, w) => u - w); xa = Math.max(xa, q[0]); xb = Math.min(xb, q[1]); }
    return xb > xa ? K.l(P.X(xa), P.Y(y0 + m * (xa - x0)), P.X(xb), P.Y(y0 + m * (xb - x0)), cls) : '';
  }
  XG.figura('movil-pendiente', {
    ini: p => ({ m: p.m0 }),
    manijas: () => [{ k: 'm', min: -3, max: 3, paso: 0.5, et: 'pendiente de la recta' }],
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => { const a = pv(pd(p.x), p.t0), b = pv(pd(p.y), p.t0); return `$\\tfrac{dy}{dx} = \\tfrac{y'(${p.t0})}{x'(${p.t0})} = \\tfrac{${b}}{${a}} = ${p.sol}$`; },
    alto: () => 262,
    dib(v, K, p, f) {
      const P = pPen(p), X = t => pv(p.x, t), Y = t => pv(p.y, t), x0 = X(p.t0), y0 = Y(p.t0), bien = v.m === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + traza(K, P, X, Y, p.ta, p.tb) + flecha(K, P, X, Y, p.tb - 0.3, 'la gr');
      h += K.t(8, 16, `x = ${p.fx},  y = ${p.fy}`, 's ta', 'start') + recta(K, P, x0, y0, v.m, 'lf gr') + K.c(P.X(x0), P.Y(y0), 5.5, 'fk')
        + K.t(P.X(x0) + 8, P.Y(y0) + 16, `t = ${N(p.t0)}`, 's tm', 'start');
      return h + K.f(f, (bien ? '' : recta(K, P, x0, y0, p.sol, 'lo d')) + K.t(332, 16, `y′/x′ = ${N(pv(pd(p.y), p.t0))}/${N(pv(pd(p.x), p.t0))} = ${N(p.sol)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$x'(${p.t0}) = ${pv(pd(p.x), p.t0)}$, $y'(${p.t0}) = ${pv(pd(p.y), p.t0)}$; tu pendiente: $${v.m}$`,
    aviso: (v, p) => (v.m === p.trampa ? 'Esa es x′/y′, al revés. La pendiente es lo que sube y por cada unidad que avanza x: dy/dx = y′/x′.'
      : v.m === pv(pd(p.y), p.t0) ? 'Ese es y′ solo: lo que sube por unidad de tiempo. Falta dividir por lo que avanza x en ese tiempo, x′.' : p.mira),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------------------------- el área con reloj: ∫ y(t) x′(t) dt
  // Se arman los límites (del reloj) y el factor x′(t) de A = ∫ y(t) · □ dt; la región se ve debajo de la curva.
  //   params { x: coef, y: coef, fx, fy, ta, tb (el reloj de punta a punta), caja, metas: [abajo, arriba, factor], fichas, mira, trampas, ok }
  const pAr = p => INTK.plano(p.caja, { x: 40, y: 28, w: 270, h: 108 });
  XG.rotula('movil-area-arma', {
    slots: () => [{ x: 88, y: 176, w: 44, h: 30 }, { x: 88, y: 238, w: 44, h: 30 }, { x: 236, y: 207, w: 58, h: 32 }],
    fichas: p => p.fichas, metas: p => [p.metas[1], p.metas[0], p.metas[2]], alto: () => 262,
    texto: p => `$A = \\int_{${p.metas[0]}}^{${p.metas[1]}} (${p.ty})\\,(${p.metas[2].replace('−', '-')})\\,dt = ${p.Atex}$`,
    fondo(K, p, f) {
      const P = pAr(p), X = t => pv(p.x, t), Y = t => pv(p.y, t);
      const pts = []; for (let i = 0; i <= 60; i++) { const t = p.ta + (p.tb - p.ta) * i / 60; pts.push([P.X(X(t)), P.Y(Y(t))]); }
      if (pts[0][0] > pts.at(-1)[0]) pts.reverse();
      let h = K.p([...pts, [pts.at(-1)[0], P.Y(0)], [pts[0][0], P.Y(0)]], 'fa') + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + traza(K, P, X, Y, p.ta, p.tb)
        + flecha(K, P, X, Y, (p.ta + p.tb) / 2, 'lo gr');
      h += K.t(8, 16, `x = ${p.fx},  y = ${p.fy},  ${N(p.ta)} ≤ t ≤ ${N(p.tb)}`, 's ta', 'start');
      for (const t of [p.ta, p.tb]) h += K.c(P.X(X(t)), P.Y(Y(t)), 4, 'fk') + K.t(P.X(X(t)), P.Y(Y(t)) - 9, `t = ${N(t)}`, 's tm');
      h += K.t(30, 212, 'A =', 'ta', 'start') + K.t(88, 214, '∫', 'ta') + K.t(116, 212, `(${p.fy}) ·`, 'ta', 'start') + K.t(270, 212, 'dt', 'ta', 'start');
      return h + K.f(f, K.t(332, 40, `A = ${p.Atx} ≈ ${N(p.Anum)}`, 's to', 'end'));
    },
    aviso: (q, p) => { const m = [p.metas[1], p.metas[0], p.metas[2]], i = m.findIndex((x, k) => q[k][0] !== x); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i < 2 ? 0 : 1]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- en movimiento: el reloj une la x con la y (lanzar a la canasta)
  // x = v·t, y = y(t). Se fija la rapidez horizontal v y al soltar el balón vuela; entra si pasa por la canasta (D, H) en el
  // instante bueno (y bajando, si se pide).   tiro { q, y: coef, D, H, baja, T (la v buena), vmax, otra }
  const CQ = { x: 34, y: 24, w: 290, h: 146 };
  const tAire = t => { const [c, b, a] = t.y; return a ? (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a) : -c / b; };   // cuando y vuelve a 0
  const pQ = t => { let m = 0; for (let i = 0; i <= 60; i++) m = Math.max(m, pv(t.y, tAire(t) * i / 60)); return INTK.plano({ x0: 0, x1: t.D + 6, y0: 0, y1: Math.ceil(m + 3) }, CQ); };
  XG.tiros('movil-lanza', {
    perilla: t => ({ et: 'rapidez horizontal v (m/s)', min: 0, max: t.vmax, cara: v => v, lee: v => `${v} m/s` }),
    meta: t => t.T, alto: 206, ms: 1800, pie: 'Fija la rapidez y suelta: el balón vuela.',
    dib(t, v, K, p, f) {
      const P = pQ(t), Y = s => pv(t.y, s), ta = tAire(t);
      let h = INTK.ejes(K, P, { dx: 3, dy: 5, etx: 'x', ety: 'y' }) + K.t(CQ.x, 14, 'metros', 's tm', 'start');
      if (t.y[0] > 0) h += K.r(P.X(0) - 10, P.Y(t.y[0]), 10, P.Y(0) - P.Y(t.y[0]), 'fn', 0);
      h += K.l(P.X(t.D) - 9, P.Y(t.H) - 7, P.X(t.D) - 6, P.Y(t.H) + 3, 'lo gr') + K.l(P.X(t.D) - 6, P.Y(t.H) + 3, P.X(t.D) + 6, P.Y(t.H) + 3, 'lo gr')
        + K.l(P.X(t.D) + 6, P.Y(t.H) + 3, P.X(t.D) + 9, P.Y(t.H) - 7, 'lo gr') + K.t(P.X(t.D), P.Y(t.H) + 17, 'canasta', 's to');
      if (v == null) return h + K.c(P.X(0), P.Y(Y(0)), 5, 'fk');
      const s = ta * f, X = q => v * q;
      h += traza(K, P, X, Y, 0, s, 'la gr');
      if (X(s) <= P.x1) h += K.c(P.X(X(s)), P.Y(Math.max(0, Y(s))), 5, 'fk');
      const bien = v === t.T;
      return h + K.t(CQ.x, 200, `t = ${N(s, 1)} s`, 's tm', 'start') + K.f(f * 3 - 2, K.t(CQ.x + CQ.w, 200, `cae en x = ${N(v * ta, 1)} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => {
      const ta = tAire(t), tc = t.D / v, yc = pv(t.y, tc);
      if (tc > ta + 1e-9) return `Con v = ${v} el balón toca el suelo en x = ${N(v * ta, 1)} m, antes de llegar a la canasta.`;
      if (Math.abs(yc - t.H) < 1e-9 && t.otra) return t.otra;
      return `Con v = ${v} llega a x = ${t.D} m en t = ${N(tc, 2)} s, a ${N(yc, 2)} m de altura: ${yc > t.H ? 'pasa por encima' : 'por debajo'} de la canasta.`;
    },
    cuenta: t => { const s = t.D / t.T; return `$y(${N(s, 2)}) = ${t.H}$ m y $x = ${t.T} \\cdot ${N(s, 2)} = ${t.D}$ m`; },
  });
})();
