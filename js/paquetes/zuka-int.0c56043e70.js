// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/int-kit.js
// Cálculo Integral · kit de dibujo común (spec 2026-12-07-curso-calculo-integral). Plano cartesiano con escalas propias en x y
// en y, curvas, áreas bajo (o entre) curvas y rectángulos de Riemann, todo con las piezas XPK (clases de css/explora.css; sin
// colores propios). Lo usan los juegos js/games/int-escena-N.js y las explicaciones js/explora-int-N.js, siempre al dibujar.
//   const P = INTK.plano({ x0, x1, y0, y1 }, { x, y, w, h })   caja en píxeles del lienzo (340 de ancho)
//   INTK.ejes(K, P, { dx, dy, etx, ety, rejilla })   ejes (y marcas cada dx, dy; rejilla fina si se pide)
//   INTK.curva(K, P, f, cls, a, b)                  la gráfica de f entre a y b (por defecto todo el plano), recortada al cuadro
//   INTK.area(K, P, f, a, b, cls, g)                 la región entre f y g (g = 0 por defecto) de a a b
//   INTK.rects(K, P, f, a, b, n, modo, cls, clsNeg)  n rectángulos de Riemann: modo 'izq', 'der' o 'medio'
//   INTK.suma(f, a, b, n, modo)                       el valor de esa suma de Riemann
//   INTK.num(v, d)                                    número para la escena: hasta d decimales, con punto y signo «−»
const INTK = (() => {
  const n2 = v => Math.round(v * 100) / 100;
  const num = (v, d = 2) => {
    if (!Number.isFinite(v)) return '—';
    const r = Math.round(v * 10 ** d) / 10 ** d;
    return String(Object.is(r, -0) ? 0 : r).replace('-', '−');
  };
  function plano(B, caja) {
    const ux = caja.w / (B.x1 - B.x0), uy = caja.h / (B.y1 - B.y0);
    return { ...B, caja, ux, uy, X: x => caja.x + (x - B.x0) * ux, Y: y => caja.y + caja.h - (y - B.y0) * uy,
      x: px => B.x0 + (px - caja.x) / ux, y: py => B.y0 + (caja.y + caja.h - py) / uy };
  }
  const marcas = (a, b, d) => { const l = []; if (!d) return l; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(n2(v)); return l; };
  function ejes(K, P, o = {}) {
    const { dx = 1, dy = 1, etx = 'x', ety = 'y', rejilla = false, rotx, roty } = o;
    const ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
    let h = '';
    if (rejilla) {
      for (const v of marcas(P.x0, P.x1, dx)) h += K.l(P.X(v), P.Y(P.y0), P.X(v), P.Y(P.y1), 'ls');
      for (const v of marcas(P.y0, P.y1, dy)) h += K.l(P.X(P.x0), P.Y(v), P.X(P.x1), P.Y(v), 'ls');
    }
    h += K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
    for (const v of marcas(P.x0, P.x1, dx)) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, rotx ? rotx(v) : num(v), 's tm');
    for (const v of marcas(P.y0, P.y1, dy)) if (Math.abs(v - oy) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, roty ? roty(v) : num(v), 's tm', 'end');
    if (etx) h += K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start');
    if (ety) h += K.t(P.X(ox) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
    return h;
  }
  // Trozos de la gráfica dentro del cuadro (se corta donde f sale del cuadro o no está definida).
  function trozos(P, f, a = P.x0, b = P.x1, n = 120) {
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x);
      if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out;
  }
  const curva = (K, P, f, cls = 'la gr', a, b) => trozos(P, f, a, b).map(t => K.pl(t, cls)).join('');
  const recorta = (P, y) => Math.min(P.y1, Math.max(P.y0, y));
  function area(K, P, f, a, b, cls = 'fa', g = () => 0, n = 80) {
    if (!(b > a)) return '';
    const arriba = [], abajo = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; arriba.push([P.X(x), P.Y(recorta(P, f(x)))]); abajo.push([P.X(x), P.Y(recorta(P, g(x)))]); }
    return K.p([...arriba, ...abajo.reverse()], cls);
  }
  const alturaEn = (f, x, dx, modo) => f(modo === 'izq' ? x : modo === 'der' ? x + dx : x + dx / 2);
  function suma(f, a, b, n, modo = 'der') {
    const dx = (b - a) / n; let s = 0;
    for (let i = 0; i < n; i++) s += alturaEn(f, a + i * dx, dx, modo) * dx;
    return s;
  }
  function rects(K, P, f, a, b, n, modo = 'der', cls = 'fa', clsNeg = 'ff') {
    const dx = (b - a) / n; let h = '';
    for (let i = 0; i < n; i++) {
      const x = a + i * dx, y = recorta(P, alturaEn(f, x, dx, modo)), y0 = recorta(P, 0);
      const top = Math.min(P.Y(y), P.Y(y0)), alto = Math.abs(P.Y(y) - P.Y(y0));
      h += K.r(P.X(x), top, P.X(x + dx) - P.X(x), alto, y >= 0 ? cls : clsNeg, 0);
      h += K.l(P.X(x), top, P.X(x), top + alto, 'lm') + K.l(P.X(x + dx), top, P.X(x + dx), top + alto, 'lm');
    }
    return h;
  }
  return { plano, ejes, curva, trozos, area, rects, suma, num, marcas };
})();
;
//#archivo js/games/int-escena-1.js
// Cálculo Integral · juegos de la lección int-1 «Notación sigma y sumas» (spec 2026-12-07-curso-calculo-integral).
// Una sigma es una receta para sumar: dónde arranca el índice, dónde termina y qué término se suma. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con las piezas XPK y el kit INTK; sin lienzo ni colores propios.
(() => {
  const N = INTK.num;
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;
  // Σ grande con sus límites y el término a la derecha (texto Unicode de la escena).
  const sigma = (K, x, y, arriba, abajo, termino, cls = 'ta') =>
    `<text class="xt ${cls}" x="${XPK.n(x)}" y="${XPK.n(y)}" style="text-anchor:middle;font-size:30px">Σ</text>`
    + K.t(x, y - 26, arriba, 's tm') + K.t(x, y + 14, abajo, 's tm') + K.t(x + 16, y - 5, termino, cls, 'start');
  // Términos generales: valor, texto de la escena y TeX.
  const TERM = {
    cuad: { f: i => i * i, u: 'i²', t: 'i^2' },
    impar: { f: i => 2 * i - 1, u: '(2i − 1)', t: '(2i - 1)' },
    tres: { f: i => 3 * i + 1, u: '(3i + 1)', t: '(3i + 1)' },
  };
  const sumaDe = (f, m, n) => { let s = 0; for (let i = m; i <= n; i++) s += f(i); return s; };
  const lista = (f, m, n) => { const l = []; for (let i = m; i <= n; i++) l.push(N(f(i))); return l; };

  // ------------------------------------------------------------- dónde arranca y dónde termina el índice
  // La meta es una suma desplegada; se mueven los límites m y n de Σ término(i) hasta que la sigma diga lo mismo.
  //   v { m, n }   params { term, m, n, m0, n0, ok }
  const XI = i => 34 + i * 272 / 12, BASE1 = 162;
  XG.figura('sigma-arranca-termina', {
    ini: p => ({ m: p.m0, n: p.n0 }),
    manijas: () => [{ k: 'm', min: 0, max: 12, paso: 1, et: 'm: el índice arranca en' }, { k: 'n', min: 0, max: 12, paso: 1, et: 'n: el índice termina en' }],
    ok: (v, p) => v.m === p.m && v.n === p.n,
    sol: p => ({ m: p.m, n: p.n }),
    texto: p => `$\\sum_{i=${p.m}}^{${p.n}} ${TERM[p.term].t}$`,
    alto: () => 290, pie: 'Mueve m y n: las barras encendidas son los términos de tu suma.',
    dib(v, K, p, f) {
      const T = TERM[p.term], mx = Math.max(...Array.from({ length: 13 }, (_, i) => Math.abs(T.f(i)))) || 1;
      const m = Math.round(v.m), n = Math.round(v.n);
      let h = K.t(8, 18, `Meta: ${lista(T.f, p.m, p.n).join(' + ')}`, 'to', 'start') + sigma(K, 26, 66, `n = ${n}`, `i = ${m}`, T.u);
      for (let i = 0; i <= 12; i++) {
        const y = T.f(i), alto = Math.abs(y) / mx * 70, dentro = i >= m && i <= n;
        h += K.r(XI(i) - 8, y >= 0 ? BASE1 - alto : BASE1, 16, alto, dentro ? 'fa' : 'fn', 2) + K.t(XI(i), 178, `${i}`, 's tm');
        if (dentro) h += K.t(XI(i), y >= 0 ? BASE1 - alto - 4 : BASE1 - 4, N(y), 's ta');
      }
      h += K.l(24, BASE1, 316, BASE1, 'lm') + K.t(8, 178, 'i', 's tm', 'start');
      const tuya = m > n ? 0 : sumaDe(T.f, m, n), meta = sumaDe(T.f, p.m, p.n), bien = m === p.m && n === p.n;
      return h + K.f(f, K.t(332, 60, m > n ? 'tu suma: vacía' : `tu suma: ${N(tuya)}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 78, `meta: ${N(meta)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => {
      const T = TERM[p.term];
      return v.m > v.n ? `$\\sum_{i=${v.m}}^{${v.n}} ${T.t}$: el índice no alcanza a arrancar (suma vacía)`
        : `$\\sum_{i=${v.m}}^{${v.n}} ${T.t} = ${lista(T.f, v.m, v.n).join(' + ')}$`;
    },
    aviso(v, p) {
      const T = TERM[p.term], cuantos = v.n - v.m + 1, meta = p.n - p.m + 1;
      if (v.m > v.n) return 'Con m mayor que n la suma queda vacía: el índice no alcanza a arrancar.';
      if (v.m === T.f(p.m) || v.n === T.f(p.n)) return 'Los límites cuentan el índice i, no el valor del término: busca qué i produce el primer y el último número de la meta.';
      if (v.m === p.m) return `Arranca bien, pero tu último término es ${N(T.f(v.n))} y la meta termina en ${N(T.f(p.n))}.`;
      if (v.n === p.n) return `Termina bien, pero tu primer término es ${N(T.f(v.m))} y la meta arranca en ${N(T.f(p.m))}.`;
      if (cuantos === meta) return `Tienes ${cuantos} términos, como la meta, pero corridos: tu primer término es ${N(T.f(v.m))}.`;
      return `Tu suma tiene ${cuantos} términos y la meta tiene ${meta}. Mira qué i da el primer término de la meta.`;
    },
    bien: (v, p) => p.ok || 'La sigma dice lo mismo que la suma desplegada: de m a n hay n − m + 1 términos.',
  });

  // ------------------------------------------------------------- el término general: a·i + b
  // Seis términos de la meta (i = 1 … 6); se eligen a y b para que (a·i + b) los produzca.  v { a, b }
  //   params { vals, a, b, a0, b0, trampa, ok }
  const XB = i => 128 + (i - 1) * 38, BASE2 = 160, U2 = 84 / 42;
  XG.figura('sigma-termino-general', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: 0, max: 6, paso: 1, et: 'a: lo que multiplica a i' }, { k: 'b', min: -4, max: 6, paso: 1, et: 'b: lo que se suma' }],
    ok: (v, p) => v.a === p.a && v.b === p.b,
    sol: p => ({ a: p.a, b: p.b }),
    texto: p => `$\\sum_{i=1}^{6} (${p.a}i ${p.b < 0 ? '-' : '+'} ${Math.abs(p.b)})$`,
    alto: () => 290, pie: 'Mueve a y b: las barras son tus seis términos.',
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b);
      const t = `(${a}i ${b < 0 ? '−' : '+'} ${Math.abs(b)})`;
      let h = K.t(8, 18, `Meta: ${p.vals.map(x => N(x)).join(' + ')}`, 'to', 'start') + sigma(K, 26, 72, '6', 'i = 1', t);
      h += K.l(112, BASE2, 332, BASE2, 'lm');
      for (let i = 1; i <= 6; i++) {
        const y = a * i + b, top = Math.min(BASE2, BASE2 - y * U2), al = Math.abs(y) * U2;
        h += K.r(XB(i) - 13, top, 26, al, 'fa', 2) + K.t(XB(i), y >= 0 ? top - 4 : top + al + 12, N(y), 's ta') + K.t(XB(i), 188, `i = ${i}`, 's tm');
        h += K.f(f, K.l(XB(i) - 17, BASE2 - p.vals[i - 1] * U2, XB(i) + 17, BASE2 - p.vals[i - 1] * U2, `${y === p.vals[i - 1] ? 'lo' : 'lr'} gr`));
      }
      const bien = a === p.a && b === p.b;
      return h + K.f(f, K.t(8, 128, bien ? 'coinciden ✓' : 'no coinciden ✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$${[1, 2, 3].map(i => `${v.a} \\cdot ${i} ${v.b < 0 ? '-' : '+'} ${Math.abs(v.b)} = ${v.a * i + v.b}`).join(',\\; ')}, \\ldots$`,
    aviso(v, p) {
      if (v.a === p.a && v.b === p.vals[0]) return p.trampa;
      if (v.a !== p.a) return v.a === 0 ? `Con a = 0 todos los términos son iguales; los de la meta crecen de ${p.a} en ${p.a}.` : `Tus términos crecen de ${v.a} en ${v.a} y los de la meta, de ${p.a} en ${p.a}.`;
      return `Crecen bien, pero tu primer término (i = 1) es ${N(v.a + v.b)} y la meta empieza en ${N(p.vals[0])}.`;
    },
    bien: (v, p) => p.ok || 'El término general produce cada número de la suma al cambiar i.',
  });

  // ------------------------------------------------------------- propiedades: separar y sacar constantes
  // Σ (a·i + c) de 1 a n = a·Σ i + Σ c. Se arrastra el valor de cada pieza y el total.
  //   params { n, a, c, ok }
  const metas3 = p => { const s = p.n * (p.n + 1) / 2; return [`${s}`, `${p.n * p.c}`, `${p.a * s + p.n * p.c}`]; };
  const SL3 = [{ x: 200, y: 82, w: 74, h: 40 }, { x: 200, y: 136, w: 74, h: 40 }, { x: 200, y: 190, w: 74, h: 40 }];
  XG.rotula('sigma-separa-cuenta', {
    slots: () => SL3,
    fichas: p => { const s = p.n * (p.n + 1) / 2; return [...metas3(p), `${p.c}`, `${p.n * (p.n + 1)}`, `${p.a * s + p.c}`]; },
    metas: metas3,
    texto: p => { const [a, b, c] = metas3(p); return `$\\sum i = ${a}$, $\\sum ${p.c} = ${b}$ y el total es $${c}$`; },
    alto: () => 222,
    fondo: (K, p, f) => {
      const [s, nc] = metas3(p);
      return K.t(8, 22, `Σ (${p.a}i + ${p.c}) = ${p.a}·Σ i + Σ ${p.c}`, 'ta', 'start') + K.t(8, 42, `con i de 1 a ${p.n}`, 's tm', 'start')
        + K.t(158, 88, 'Σ i =', '', 'end') + K.t(158, 142, `Σ ${p.c} =`, '', 'end') + K.t(158, 196, 'total =', '', 'end')
        + K.f(f, K.t(244, 88, `${p.n}·${p.n + 1}/2`, 's tm', 'start') + K.t(244, 142, `${p.n} veces ${p.c}`, 's tm', 'start') + K.t(244, 196, `${p.a}·${s} + ${nc}`, 's tm', 'start'));
    },
    aviso(q, p) {
      const m = metas3(p), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0], s = p.n * (p.n + 1) / 2;
      if (i === 1 && y === `${p.c}`) return `Σ ${p.c} no vale ${p.c}: el término no depende de i, así que se suma ${p.n} veces.`;
      if (i === 0 && y === `${p.n * (p.n + 1)}`) return 'Ese es n(n + 1); la fórmula de Gauss lo divide entre 2.';
      if (i === 2 && y === `${p.a * s + p.c}`) return `El ${p.c} también se suma ${p.n} veces: en el total va Σ ${p.c}, no ${p.c}.`;
      return ['Σ i de 1 a n es la suma de Gauss: n(n + 1)/2.', 'Un término que no cambia con i se repite tantas veces como términos hay.', `El total es ${p.a} veces Σ i más Σ ${p.c}.`][i];
    },
    bien: p => p.ok || 'Separar la suma y sacar la constante convierte la sigma en fórmulas conocidas.',
  });

  // ------------------------------------------------------------- Gauss: la escalera y su copia forman un rectángulo
  // Una escalera de columnas 1, 2, …, n; se arrastra su borde hasta que tenga T bloques. Al comprobar, la copia girada
  // completa el rectángulo n × (n + 1).  v { n }   params { T, n, n0, trampa, ok }
  const B4 = 11, X4 = 20, Y4 = 200;
  XG.figura('suma-gauss-escalera', {
    ini: p => ({ n: p.n0 }),
    manijas: () => [{ k: 'n', min: 3, max: 16, paso: 1, rot: () => 'n', en: v => [X4 + v.n * B4, 220], de: x => (x - X4) / B4 }],
    ok: (v, p) => v.n === p.n,
    sol: p => ({ n: p.n }),
    texto: p => `$n = ${p.n}$: $\\tfrac{${p.n} \\cdot ${p.n + 1}}{2} = ${p.T}$`,
    alto: () => 240, pie: 'Arrastra la n: la escalera gana o pierde columnas.',
    dib(v, K, p, f) {
      const n = Math.round(v.n), S = n * (n + 1) / 2, bien = n === p.n;
      let h = K.l(X4 - 4, Y4, X4 + 16 * B4 + 6, Y4, 'lm');
      for (let j = 1; j <= n; j++) for (let k = 0; k < j; k++) h += K.r(X4 + (j - 1) * B4 + 0.5, Y4 - (k + 1) * B4 + 0.5, B4 - 1, B4 - 1, 'fa', 1);
      let copia = '';
      for (let j = 1; j <= n; j++) for (let k = j; k <= n; k++) copia += K.r(X4 + (j - 1) * B4 + 0.5, Y4 - (k + 1) * B4 + 0.5, B4 - 1, B4 - 1, 'fg', 1);
      const xa = X4, xb = X4 + n * B4, ya = Y4 - (n + 1) * B4;
      h += K.f(f, copia + K.l(xa, ya, xb, ya, 'lg gr') + K.l(xa, ya, xa, Y4, 'lg gr') + K.l(xb, ya, xb, Y4, 'lg gr'));
      h += K.t(332, 24, `meta: ${p.T} bloques`, 'to', 'end') + K.t(332, 44, `columnas: ${n}`, 's ta', 'end');
      return h + K.f(f, K.t(332, 92, `dos escaleras: ${n} · ${n + 1}`, 's tg', 'end') + K.t(332, 112, `una: ${n}·${n + 1}/2 = ${S}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 132, bien ? '✓' : '✗', bien ? 'to' : 'tf', 'end'));
    },
    lee: v => `$1 + 2 + \\cdots + ${v.n} = \\tfrac{${v.n} \\cdot ${v.n + 1}}{2} = ${v.n * (v.n + 1) / 2}$`,
    aviso(v, p) {
      const S = v.n * (v.n + 1) / 2;
      if (v.n * (v.n - 1) / 2 === p.T) return p.trampa;
      return S < p.T ? `Con ${v.n} columnas hay ${S} bloques: faltan ${p.T - S}.` : `Con ${v.n} columnas hay ${S} bloques: sobran ${S - p.T}.`;
    },
    bien: (v, p) => p.ok || 'Dos escaleras iguales forman un rectángulo n por n + 1: una sola es la mitad.',
  });

  // ------------------------------------------------------------- telescópica: los términos se cancelan en cadena
  // Piezas 1/i − 1/(i+1) para i de m a n. Se marca en la regla cuánto suman; al comprobar se ponen una tras otra.
  //   v { s }   params { m, n, s0, ok }
  const XT = s => 34 + s / 1.2 * 272, YT = 176;
  const telSol = p => Math.round((1 / p.m - 1 / (p.n + 1)) * 1000) / 1000;
  XG.figura('suma-telescopica-tira', {
    ini: p => ({ s: p.s0 }),
    manijas: () => [{ k: 's', min: 0, max: 1.2, paso: 0.1, et: 'cuánto suman todas las piezas' }],
    ok: (v, p) => cerca(v.s, telSol(p)),
    sol: p => ({ s: telSol(p) }),
    texto: p => `$\\tfrac{1}{${p.m}} - \\tfrac{1}{${p.n + 1}} = ${telSol(p)}$`,
    alto: () => 250, pie: 'Mueve el marcador hasta lo que crees que suman las piezas.',
    dib(v, K, p, f) {
      let h = K.t(8, 16, `Σ (1/i − 1/(i + 1)), i de ${p.m} a ${p.n}`, 'ta', 'start');
      h += K.l(XT(0), YT, XT(1.2), YT, 'lm');
      for (const [s, e] of [[0, '0'], [0.5, '0.5'], [1, '1']]) h += K.l(XT(s), YT - 4, XT(s), YT + 4, 'lm') + K.t(XT(s), YT + 16, e, 's tm');
      const k = p.n - p.m + 1, fila = Math.min(14, 130 / k);
      let acum = 0;
      for (let i = p.m; i <= p.n; i++) {
        const w = 1 / i - 1 / (i + 1), r = i - p.m, y0 = 28 + r * fila, yF = YT - 12;
        const x = XT(0) + (XT(acum) - XT(0)) * f, y = y0 + (yF - y0) * f;
        h += K.r(x, y, XT(w) - XT(0), Math.max(4, fila - 4), r % 2 ? 'fg' : 'fa', 1);
        if (f < 0.5) h += K.t(XT(w) + 6, y0 + fila - 5, `1/${i} − 1/${i + 1}`, 's tm', 'start');
        acum += w;
      }
      h += K.l(XT(v.s), YT - 18, XT(v.s), YT + 4, 'lf gr d');
      const bien = cerca(v.s, telSol(p));
      return h + K.f(f * 2 - 1, K.t(332, 34, `= 1/${p.m} − 1/${p.n + 1} = ${N(telSol(p), 3)}`, `s ${bien ? 'to' : 'tf'}`, 'end') + K.l(XT(acum), YT - 16, XT(1 / p.m), YT - 16, 'lr gr'));
    },
    lee: (v, p) => `Las piezas suman $\\tfrac{1}{${p.m}} - \\tfrac{1}{${p.n + 1}} = ${telSol(p)}$; marcaste $${v.s}$`,
    aviso(v, p) {
      if (cerca(v.s, 1 / p.m)) return `Las piezas no llegan a 1/${p.m}: queda por fuera el último pedazo, 1/${p.n + 1}. Sobreviven el primer término y el último.`;
      if (cerca(v.s, Math.round(1 / (p.n + 1) * 10) / 10)) return `Eso es más o menos el último término, 1/${p.n + 1}; también sobrevive el primero, 1/${p.m}.`;
      return 'Escribe los términos seguidos: cada −1/(i + 1) se cancela con el +1/(i + 1) del término siguiente. ¿Qué queda sin pareja?';
    },
    bien: (v, p) => p.ok || 'En una suma telescópica solo sobreviven el primero y el último: lo de en medio se cancela.',
  });

  // ------------------------------------------------------------- el límite de una suma cuando n crece
  // Los puntos (n, Sₙ) bajan hacia un nivel; se arrastra la línea hasta el valor del límite.  v { L }
  //   params { k, L, L0, ok }
  const SUMAS = {
    c6: { s: n => (n + 1) * (2 * n + 1) / (n * n), u: 'Sₙ = Σ 6i²/n³', t: '\\sum_{i=1}^{n} \\tfrac{6i^2}{n^3} = \\tfrac{(n+1)(2n+1)}{n^2}', lim: 2 },
    l3: { s: n => 3 * (n + 1) / (2 * n), u: 'Sₙ = Σ 3i/n²', t: '\\sum_{i=1}^{n} \\tfrac{3i}{n^2} = \\tfrac{3(n+1)}{2n}', lim: 1.5 },
  };
  const P6 = INTK.plano({ x0: 0, x1: 13, y0: 0, y1: 6.5 }, { x: 40, y: 30, w: 260, h: 192 });
  XG.figura('sigma-limite-nivel', {
    ini: p => ({ L: p.L0 }),
    manijas: () => [{ k: 'L', min: 0, max: 6, paso: 0.5, rot: () => 'L', en: v => [318, P6.Y(v.L)], de: (x, y) => P6.y(y) }],
    ok: (v, p) => cerca(v.L, SUMAS[p.k].lim),
    sol: p => ({ L: SUMAS[p.k].lim }),
    texto: p => `$${SUMAS[p.k].t} \\to ${SUMAS[p.k].lim}$`,
    alto: () => 250, pie: 'Arrastra la L: la línea punteada es tu límite.',
    dib(v, K, p, f) {
      const S = SUMAS[p.k];
      let h = INTK.ejes(K, P6, { dx: 2, dy: 1, etx: 'n', ety: '' }) + K.t(8, 16, S.u, 'ta', 'start');
      for (let n = 1; n <= 12; n++) h += K.c(P6.X(n), P6.Y(S.s(n)), 4, 'fa');
      h += K.l(P6.X(0), P6.Y(v.L), P6.X(13), P6.Y(v.L), 'lf gr d');
      const bien = cerca(v.L, S.lim);
      return h + K.f(f, K.l(P6.X(0), P6.Y(S.lim), P6.X(13), P6.Y(S.lim), 'lo') + K.t(332, 16, `n = 1000: Sₙ ≈ ${N(S.s(1000), 3)}`, 's to', 'end')
        + K.t(332, 34, `límite ${N(S.lim)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${SUMAS[p.k].t} \\to ${SUMAS[p.k].lim}$; marcaste $${v.L}$`,
    aviso(v, p) {
      const S = SUMAS[p.k];
      if (v.L === 0) return 'Cada término se achica, pero hay n términos: la suma no se va a cero. Cambia la sigma por su fórmula.';
      if (cerca(v.L, Math.round(S.s(1) * 2) / 2)) return 'Ese es el valor con n = 1; mira hacia dónde van los puntos cuando n crece.';
      return 'Con la fórmula de la sigma, Sₙ queda como un cociente de polinomios: divide arriba y abajo por la mayor potencia de n.';
    },
    bien: (v, p) => p.ok || 'La suma tiene un límite aunque cada término tienda a cero: así nacerá el área.',
  });

  // ------------------------------------------------------------- en movimiento: llenar un tanque término a término
  // Cada hora entra el término aᵢ; se fija cuántas horas n y al soltar el agua sube hasta Σ aᵢ.
  //   tiro { q, term: 'impar' | 'cuatro' | 'cuad', T, n, et, u }
  const AT = { impar: i => 2 * i - 1, cuatro: i => 4 * i, cuad: i => i * i };
  const AT_TEX = { impar: n => `\\sum_{i=1}^{${n}} (2i - 1) = ${n}^2`, cuatro: n => `\\sum_{i=1}^{${n}} 4i = 4 \\cdot \\tfrac{${n} \\cdot ${n + 1}}{2}`, cuad: n => `\\sum_{i=1}^{${n}} i^2 = \\tfrac{${n} \\cdot ${n + 1} \\cdot ${2 * n + 1}}{6}` };
  const TX = 214, TW = 96, TY = 20, TH = 130;
  XG.tiros('sigma-llena-tanque', {
    perilla: t => ({ et: t.et, min: 0, max: 12, cara: v => v, lee: v => `${v} ${t.u}` }),
    meta: t => t.n, alto: 170, ms: 1600, pie: 'Fija n y suelta: entran los términos uno por uno.',
    dib(t, v, K, p, f) {
      const a = AT[t.term], esc = TH * 0.75 / t.T, yT = TY + TH - t.T * esc;
      let h = K.r(TX, TY, TW, TH, 'fn', 4) + K.l(TX - 6, yT, TX + TW + 6, yT, 'lo gr') + K.t(TX - 10, yT + 4, `${t.T}`, 's to', 'end');
      if (v == null) return h + K.t(20, 80, 'tanque vacío', 's tm', 'start');
      const total = sumaDe(a, 1, v), k = f * v, llenos = Math.floor(k);
      const nivel = sumaDe(a, 1, llenos) + (llenos < v ? a(llenos + 1) * (k - llenos) : 0);
      const alto = Math.min(TH, nivel * esc);
      h += K.r(TX, TY + TH - alto, TW, alto, f >= 1 ? (total === t.T ? 'fo' : 'ff') : 'fa', 4);
      const mx = a(Math.max(1, v)), anch = Math.min(14, 180 / Math.max(1, v));
      for (let i = 1; i <= v; i++) {
        const al = a(i) / mx * 90, x = 14 + (i - 1) * anch;
        h += K.r(x, 140 - al, anch - 2, al, i <= llenos ? 'fn' : 'fg', 1);
      }
      h += K.l(10, 140, 200, 140, 'lm') + K.t(14, 158, `n = ${v}`, 's tm', 'start');
      if (total > t.T && f >= 1) h += K.t(TX + TW / 2, TY - 6 + 14, 'se rebosa', 's tf');
      return h + K.f(f * 3 - 2, K.t(TX + TW / 2, TY + TH + 16, `Σ = ${total}`, `s ${total === t.T ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const s = sumaDe(AT[t.term], 1, v); return s > t.T ? `Con n = ${v} entran ${s}: se pasa de ${t.T}.` : `Con n = ${v} entran ${s}: faltan ${t.T - s}.`; },
    cuenta: t => `$${AT_TEX[t.term](t.n)} = ${t.T}$`,
  });
})();
;
//#archivo js/games/int-escena-2.js
// Cálculo Integral · juegos de la lección int-2 «El área con rectángulos» (spec 2026-12-07-curso-calculo-integral). El área
// bajo una curva se aproxima partiendo [a, b] en n franjas de ancho Δx y cambiando cada una por un rectángulo (extremo izquierdo,
// derecho o punto medio). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con INTK y las piezas XPK.
(() => {
  const N = (v, d) => INTK.num(v, d);
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;
  // f(x) = c₀ + c₁x + c₂x² … (los parámetros son datos: la función va como coeficientes).
  const F = c => x => c.reduce((s, a, k) => s + a * x ** k, 0);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d] || d).join('');
  const DES = { izq: 0, medio: 0.5, der: 1 };
  const LETRA = { izq: 'L', der: 'R', medio: 'M' };
  const REGLA = { izq: 'extremo izquierdo', der: 'extremo derecho', medio: 'punto medio' };
  const dxDe = p => (p.b - p.a) / p.n;
  const muestra = (p, i) => r6(p.a + (i + DES[p.modo]) * dxDe(p));   // punto de muestra de la franja i (desde 0)
  const cortes = (K, P, p, g, cls = 'ls d') => { let h = ''; for (let j = 0; j <= p.n; j++) { const x = p.a + j * dxDe(p); h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(Math.min(P.y1, Math.max(0, g(x)))), cls); } return h; };

  // ------------------------------------------------------------------------- el punto de muestra de una franja
  // Se arrastra el punto por el eje x hasta el punto de muestra de la franja i (1, 2, …) con la regla pedida.  v { x }
  //   params { c, et, a, b, n, i, modo, B, mira: { izq, medio, der, dentro, otro }, ok }
  const C1 = { x: 30, y: 22, w: 290, h: 168 };
  const P1 = p => INTK.plano(p.B, C1);
  const meta1 = p => muestra(p, p.i - 1);
  XG.figura('franjas-punto-muestra', {
    ini: p => ({ x: p.a }),
    manijas: p => { const P = P1(p); return [{ k: 'x', min: p.a, max: p.b, paso: dxDe(p) / 2, en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => cerca(v.x, meta1(p)),
    sol: p => ({ x: meta1(p) }),
    texto: p => `$x = ${N(meta1(p))}$`,
    alto: () => 234, pie: 'Arrastra el punto por el eje x.',
    dib(v, K, p, f) {
      const P = P1(p), g = F(p.c), dx = dxDe(p), k = p.i - 1, xl = p.a + k * dx, x = v.x, t = meta1(p), y = Math.min(P.y1, g(x));
      let h = K.r(P.X(xl), P.Y(P.y1), P.X(xl + dx) - P.X(xl), P.Y(0) - P.Y(P.y1), 'fg', 0) + INTK.ejes(K, P, { dx: 1, dy: 2 });
      h += cortes(K, P, p, g);
      for (let j = 1; j <= p.n; j++) h += K.t(P.X(p.a + (j - 0.5) * dx), 226, String(j), j === p.i ? 's ta' : 's tm');
      h += K.r(P.X(xl), P.Y(y), P.X(xl + dx) - P.X(xl), P.Y(0) - P.Y(y), 'fa', 0) + INTK.curva(K, P, g, 'la gr');
      h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(y), 'lm d') + K.c(P.X(x), P.Y(y), 4, 'fk');
      h += K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `franja ${p.i}: ${REGLA[p.modo]}`, 's tm', 'end');
      const bien = cerca(x, t);
      return h + K.f(f, K.c(P.X(t), P.Y(g(t)), 6, 'fo')
        + K.t(332, 32, `${N(p.a)} + ${N(k + DES[p.modo])}·${N(dx)} = ${N(t)}`, 's to', 'end')
        + K.t(332, 50, `tu punto: x = ${N(x)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$x = ${N(v.x)}$, altura $f(${N(v.x)}) = ${N(F(p.c)(v.x))}$`,
    aviso(v, p) {
      const dx = dxDe(p), L = p.a + (p.i - 1) * dx;
      if (cerca(v.x, L)) return p.mira.izq;
      if (cerca(v.x, L + dx / 2)) return p.mira.medio;
      if (cerca(v.x, L + dx)) return p.mira.der;
      return v.x > L && v.x < L + dx ? p.mira.dentro : p.mira.otro;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- las tapas de los rectángulos
  // Cada rectángulo tiene su tapa: se sube o se baja hasta la altura de la curva en el punto que manda la regla.
  //   v { h0, h1, … }   params { c, et, a, b, n, modo, B, dy, ph, h0, mira: { izq, der, medio, otro }, ok }
  const C2 = { x: 34, y: 26, w: 286, h: 170 };
  const P2 = p => INTK.plano(p.B, C2);
  const altos = (p, des) => Array.from({ length: p.n }, (_, i) => r6(F(p.c)(p.a + (i + des) * dxDe(p))));
  const hs2 = (v, p) => Array.from({ length: p.n }, (_, i) => v[`h${i}`]);
  XG.figura('riemann-tapas', {
    ini: p => Object.fromEntries(Array.from({ length: p.n }, (_, i) => [`h${i}`, p.h0])),
    manijas: p => { const P = P2(p), dx = dxDe(p); return Array.from({ length: p.n }, (_, i) => ({ k: `h${i}`, min: 0, max: p.B.y1, paso: p.ph,
      en: v => [P.X(p.a + (i + 0.5) * dx), P.Y(v[`h${i}`])], de: (x, y) => P.y(y) })); },
    ok: (v, p) => altos(p, DES[p.modo]).every((y, i) => cerca(v[`h${i}`], y)),
    sol: p => Object.fromEntries(altos(p, DES[p.modo]).map((y, i) => [`h${i}`, y])),
    texto: p => { const a = altos(p, DES[p.modo]); return `$${LETRA[p.modo]}_{${p.n}} = ${N(dxDe(p))} \\cdot (${a.map(y => N(y)).join(' + ')}) = ${N(a.reduce((s, y) => s + y, 0) * dxDe(p))}$`; },
    alto: () => 236, pie: 'Sube o baja la tapa de cada rectángulo.',
    dib(v, K, p, f) {
      const P = P2(p), g = F(p.c), dx = dxDe(p), hs = hs2(v, p), buenas = altos(p, DES[p.modo]);
      let h = INTK.ejes(K, P, { dx: p.dx || 1, dy: p.dy || 2 }) + cortes(K, P, p, g);
      hs.forEach((y, i) => { const x = p.a + i * dx; h += K.r(P.X(x), P.Y(y), P.X(x + dx) - P.X(x), P.Y(0) - P.Y(y), 'fa', 0) + K.l(P.X(x), P.Y(y), P.X(x + dx), P.Y(y), 'la gr'); });
      h += INTK.curva(K, P, g, 'lg gr') + K.t(8, 14, p.et, 's tg', 'start') + K.t(332, 14, `regla: ${REGLA[p.modo]}`, 's tm', 'end');
      const s = hs.reduce((a, y) => a + y, 0) * dx;
      let rev = '';
      buenas.forEach((y, i) => { const xm = p.a + (i + DES[p.modo]) * dx, si = cerca(hs[i], y); rev += K.c(P.X(xm), P.Y(Math.min(P.y1, y)), 5, si ? 'fo' : 'fF') + K.t(P.X(p.a + (i + 0.5) * dx), P.Y(Math.max(hs[i], 0)) - 10, si ? '✓' : '✗', `s ${si ? 'to' : 'tf'}`); });
      rev += K.t(332, 32, `${LETRA[p.modo]}${sub(p.n)} = ${N(dx)}·(${hs.map(y => N(y)).join(' + ')}) = ${N(s)}`, 's ta', 'end');
      return h + K.f(f, rev);
    },
    lee: (v, p) => { const hs = hs2(v, p); return `$${LETRA[p.modo]}_{${p.n}} = ${N(dxDe(p))} \\cdot (${hs.map(y => N(y)).join(' + ')}) = ${N(hs.reduce((s, y) => s + y, 0) * dxDe(p))}$`; },
    aviso(v, p) {
      const hs = hs2(v, p), igual = des => altos(p, des).every((y, i) => cerca(hs[i], y));
      if (p.modo !== 'izq' && igual(0)) return p.mira.izq;
      if (p.modo !== 'der' && igual(1)) return p.mira.der;
      if (p.modo !== 'medio' && igual(0.5)) return p.mira.medio;
      const k = altos(p, DES[p.modo]).findIndex((y, i) => !cerca(hs[i], y));
      return `${p.mira.otro} Revisa la franja ${k + 1}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- L y R encierran el área
  // Dos funciones, una por fila: en cada fila se arrastra cuál suma queda por debajo y cuál por encima del área A.
  //   params { filas: [{ c, a, b, n, B, et }], metas: [abajo₁, arriba₁, abajo₂, arriba₂], fichas, mira, trampas, ok }
  const yF = i => 14 + i * 104;
  const C3 = i => ({ x: 22, y: yF(i) + 10, w: 120, h: 74 });
  XG.rotula('riemann-encierra', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 192, y: yF(i) + 48, w: 64, h: 40 }, { x: 302, y: yF(i) + 48, w: 64, h: 40 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => p.filas.map((r, i) => `${r.et}: ${p.metas[2 * i]} ≤ A ≤ ${p.metas[2 * i + 1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const P = INTK.plano(r.B, C3(i)), g = F(r.c);
      let h = (i ? K.l(8, yF(i) - 6, 332, yF(i) - 6, 'ls') : '') + K.l(P.X(r.B.x0), P.Y(0), P.X(r.B.x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(r.B.y1), 'lm');
      h += K.f(f, INTK.rects(K, P, g, r.a, r.b, r.n, 'der', 'fg') + INTK.rects(K, P, g, r.a, r.b, r.n, 'izq', 'fa'));
      h += INTK.curva(K, P, g, 'la gr') + K.t(8, yF(i) + 8, r.et, 's ta', 'start');
      h += K.t(247, yF(i) + 53, '≤ A ≤', 'tm');
      return h + K.f(f, K.t(247, yF(i) + 88, `L${sub(r.n)} = ${N(INTK.suma(g, r.a, r.b, r.n, 'izq'))}   R${sub(r.n)} = ${N(INTK.suma(g, r.a, r.b, r.n, 'der'))}`, 's tm'));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- la pila de tiras: R − L
  // Entre Lₙ y Rₙ sobresalen tiras; corridas a la derecha se apilan en una columna de alto |f(b) − f(a)| y ancho Δx.
  // Se elige el menor n con el que esa diferencia queda a lo sumo en el tope.  v { n }
  //   params { c, et, a, b, tope, B, n0, nmax, mira: { poco, mas }, ok }
  const C4 = { x: 30, y: 30, w: 290, h: 150 };
  const D4 = p => { const g = F(p.c); return Math.abs(g(p.b) - g(p.a)); };
  const nPila = p => Math.ceil(r6(D4(p) * (p.b - p.a) / p.tope));
  XG.figura('riemann-pila-franjas', {
    ini: p => ({ n: p.n0 }),
    manijas: p => [{ k: 'n', min: 1, max: p.nmax, paso: 1, et: 'n, el número de franjas' }],
    ok: (v, p) => v.n === nPila(p),
    sol: p => ({ n: nPila(p) }),
    texto: p => `$n = ${nPila(p)}$: $R_{${nPila(p)}} - L_{${nPila(p)}} = ${N(D4(p))} \\cdot ${N((p.b - p.a) / nPila(p))} = ${N(D4(p) * (p.b - p.a) / nPila(p))}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), g = F(p.c), n = Math.max(1, Math.round(v.n)), dx = (p.b - p.a) / n, D = D4(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.rects(K, P, x => Math.min(g(x), g(x + dx)), p.a, p.b, n, 'izq', 'fa');
      const ancho = Math.min(P.X(dx) - P.X(0), 330 - P.X(p.b) - 6);
      for (let i = 0; i < n; i++) {
        const x = p.a + i * dx, y1 = Math.min(g(x), g(x + dx)), y2 = Math.max(g(x), g(x + dx));
        const x0 = P.X(x) + (P.X(p.b) + 6 - P.X(x)) * f, w = (P.X(x + dx) - P.X(x)) + (ancho - (P.X(x + dx) - P.X(x))) * f;
        h += K.r(x0, P.Y(y2), w, P.Y(y1) - P.Y(y2), 'ff', 0);
      }
      h += INTK.curva(K, P, g, 'la gr') + K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `tope: R − L ≤ ${N(p.tope)}`, 's tm', 'end');
      const d = D * dx, bien = n === nPila(p);
      return h + K.f(f, K.t(332, 32, `R${sub(n)} − L${sub(n)} = ${N(D)}·${N(dx, 3)} = ${N(d, 3)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$R_{${v.n}} - L_{${v.n}} = ${N(D4(p))} \\cdot \\tfrac{${N(p.b - p.a)}}{${v.n}} = ${N(D4(p) * (p.b - p.a) / v.n, 3)}$`,
    aviso: (v, p) => (v.n < nPila(p) ? `${p.mira.poco} Con n = ${v.n} la pila mide ${N(D4(p) * (p.b - p.a) / v.n, 3)}.` : p.mira.mas),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- Rₙ escrita con sigma
  // La suma de Riemann se arma con fichas: dónde empieza y dónde termina i, el punto xᵢ = a + iΔx y el ancho Δx.
  //   params { c, et, a, b, n, B, letra, metas: [arriba, abajo, xᵢ, Δx], fichas, mira, trampas, ok }
  const C5 = { x: 30, y: 156, w: 290, h: 74 };
  XG.rotula('riemann-sigma-arma', {
    slots: () => [{ x: 86, y: 30, w: 46, h: 34 }, { x: 86, y: 122, w: 46, h: 34 }, { x: 180, y: 76, w: 96, h: 40 }, { x: 284, y: 76, w: 64, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 252,
    texto: p => `$${p.letra}_{${p.n}} = \\sum_{i=${p.metas[1]}}^{${p.metas[0]}} f(${p.metas[2]}) \\cdot ${p.metas[3]}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, C5), g = F(p.c);
      let h = K.t(8, 82, `${p.letra}${sub(p.n)} =`, '', 'start') + K.t(86, 86, 'Σ', 'B ta') + K.t(124, 82, 'f(', '', 'start') + K.t(230, 82, ')·', '', 'start');
      h += K.t(332, 14, p.et, 's tm', 'end');
      h += INTK.ejes(K, P, { dx: 1, dy: 100, ety: '' }) + INTK.curva(K, P, g, 'la gr');
      for (const x of [p.a, p.b]) h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(Math.min(P.y1, g(x))), 'lm d');
      return h + K.f(f, INTK.rects(K, P, g, p.a, p.b, p.n, p.letra === 'L' ? 'izq' : 'der', 'fa'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- distancia con una tabla de velocidades
  // Lecturas de velocidad cada Δt: se lleva el odómetro (la regla) a la distancia estimada con la regla pedida.  v { d }
  //   params { t, v, modo: 'izq' | 'der', min, max, paso, d0, B, dy, et, mira: { otra, todos, otro }, ok }
  const C6 = { x: 40, y: 60, w: 280, h: 110 };
  const tramos6 = (p, modo) => p.v.slice(0, -1).map((_, k) => [p.t[k], p.t[k + 1], modo === 'izq' ? p.v[k] : p.v[k + 1]]);
  const dist6 = (p, modo) => tramos6(p, modo).reduce((s, [a, b, h]) => s + h * (b - a), 0);
  XG.figura('riemann-odometro', {
    ini: p => ({ d: p.d0 }),
    manijas: p => [{ k: 'd', min: p.min, max: p.max, paso: p.paso, et: p.et }],
    ok: (v, p) => v.d === dist6(p, p.modo),
    sol: p => ({ d: dist6(p, p.modo) }),
    texto: p => { const tr = tramos6(p, p.modo); return `$(${tr.map(x => x[2]).join(' + ')}) \\cdot ${tr[0][1] - tr[0][0]} = ${dist6(p, p.modo)}$ m`; },
    alto: () => 262,
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C6), x0 = 70, paso = 234 / (p.t.length - 1);
      let h = K.t(8, 16, 't (s)', 's tm', 'start') + K.t(8, 36, 'v (m/s)', 's tm', 'start');
      p.t.forEach((t, k) => { h += K.t(x0 + 16 + k * paso, 16, String(t), 's') + K.t(x0 + 16 + k * paso, 36, String(p.v[k]), 's ta'); });
      h += K.l(8, 44, 332, 44, 'ls') + INTK.ejes(K, P, { dx: p.t[1] - p.t[0], dy: p.dy, etx: 't', ety: 'v' });
      const tr = tramos6(p, p.modo), bien = v.d === dist6(p, p.modo);
      h += K.f(f, tr.map(([a, b, y]) => K.r(P.X(a), P.Y(y), P.X(b) - P.X(a), P.Y(0) - P.Y(y), bien ? 'fo' : 'fa', 0) + K.l(P.X(b), P.Y(0), P.X(b), P.Y(y), 'lm')).join('')
        + K.t(332, 56, `${tr.map(x => x[2]).join(' + ')} = ${tr.reduce((s, x) => s + x[2], 0)}; × ${tr[0][1] - tr[0][0]} = ${dist6(p, p.modo)} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      h += INTK.curva(K, P, t => { const k = Math.min(p.t.length - 2, Math.max(0, Math.floor((t - p.t[0]) / (p.t[1] - p.t[0])))); const u = (t - p.t[k]) / (p.t[k + 1] - p.t[k]); return p.v[k] + (p.v[k + 1] - p.v[k]) * u; }, 'lm d', p.t[0], p.t.at(-1));
      p.t.forEach((t, k) => { h += K.c(P.X(t), P.Y(p.v[k]), 4, 'fk'); });
      return h;
    },
    lee: v => `$d \\approx ${v.d}$ m`,
    aviso: (v, p) => {
      if (v.d === dist6(p, p.modo === 'izq' ? 'der' : 'izq')) return p.mira.otra;
      if (v.d === p.v.reduce((s, x) => s + x, 0) * (p.t[1] - p.t[0])) return p.mira.todos;
      return p.mira.otro;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- en movimiento: llenar el tanque
  // Lecturas del caudal (L/min): se fija el volumen estimado (perilla en decenas de litros) y al soltar el tanque se llena.
  //   tiro { q, t, r, barras: [[t₀, t₁, altura], …], regla, max, ymax, et }   (el volumen es la suma de altura × duración)
  const ESC = 10;
  const vol7 = t => t.barras.reduce((s, [a, b, h]) => s + h * (b - a), 0);
  const C7 = { x: 36, y: 34, w: 170, h: 112 };
  XG.tiros('franjas-tanque', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v * ESC, lee: v => `${v * ESC} L` }),
    meta: t => Math.round(vol7(t) / ESC), alto: 186, ms: 1600, pie: 'Fija el volumen y suelta: el tanque se llena.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.t.at(-1) * 1.08, y0: 0, y1: t.ymax }, C7), cap = t.max * ESC;
      let h = INTK.ejes(K, P, { dx: t.t[1] - t.t[0], dy: t.ymax / 2, etx: 'min', ety: 'L/min' });
      t.t.forEach((x, k) => { h += K.c(P.X(x), P.Y(t.r[k]), 4, 'fk') + K.t(P.X(x) + 5, P.Y(t.r[k]) - 7, String(t.r[k]), 's ta', 'start'); });
      h += K.t(8, 14, `caudal; ${t.regla}`, 's tm', 'start');
      h += K.r(244, 34, 76, 112, 'fn', 4) + K.t(282, 26, `tanque de ${cap} L`, 's tm') + K.l(240, 146, 324, 146, 'lm');
      if (v == null) return h;
      const real = vol7(t), bien = v * ESC === real, alto = Math.min(1, v * ESC / cap) * 112 * Math.min(1, f * 1.25);
      h += K.r(244, 146 - alto, 76, alto, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 0) + K.t(282, Math.max(46, 140 - alto), `${Math.round(v * ESC * Math.min(1, f * 1.25))} L`, 's');
      return h + K.f(f * 3 - 2, bien ? t.barras.map(([a, b, y]) => K.r(P.X(a), P.Y(y), P.X(b) - P.X(a), P.Y(0) - P.Y(y), 'fo', 0)).join('') + K.t(282, 172, `${real} L`, 's to') : '');
    },
    falla: (t, v) => { const real = vol7(t); return `Con ${v * ESC} L te ${v * ESC > real ? 'pasaste' : 'quedaste corto'}: suma caudal × minutos de cada tramo, con ${t.regla}.`; },
    cuenta: t => { const d = t.barras[0][1] - t.barras[0][0]; return `$(${t.barras.map(x => x[2]).join(' + ')}) \\cdot ${d} = ${vol7(t)}$ L`; },
  });
})();
;
//#archivo js/games/int-escena-3.js
// Cálculo Integral · juegos de la lección int-3 «La integral definida» (spec 2026-12-07-curso-calculo-integral). La integral es
// el límite de las sumas de Riemann; mide el área neta (lo de abajo del eje resta) y, si la región es una figura conocida, se
// calcula con geometría. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const pol = c => x => c.reduce((s, a, k) => s + a * x ** k, 0);   // c = [c0, c1, c2…]: c0 + c1·x + c2·x²…
  const cerca = (a, b) => Math.abs(a - b) < 1e-9;

  // ----------------------------------------------------------------------------------- una suma de Riemann con signo
  // f = pol(c) en [a, b] con n rectángulos (extremos derechos); se arrastra cuánto suman los de arriba, los de abajo y Rₙ.
  //   params { c, a, b, n, B: cuadro del plano, et: [rótulo de cada lugar], metas, fichas, exacta, mira, trampas, ok }
  const yR = i => 46 + i * 66;
  const cajaR = { x: 30, y: 22, w: 190, h: 170 };
  XG.rotula('riemann-con-signo', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: yR(i), w: 92, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `arriba $${p.metas[0]}$, abajo $${p.metas[1]}$ y $R_{${p.n}} = ${p.metas[2]}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      const P = INTK.plano(p.B, cajaR), g = pol(p.c), dx = (p.b - p.a) / p.n;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.rects(K, P, g, p.a, p.b, p.n, 'der', 'fa', 'ff') + INTK.curva(K, P, g, 'lg gr', p.a, p.b);
      h += p.et.map((e, i) => K.t(284, yR(i) - 25, e, 's tm')).join('');
      return h + K.f(f, Array.from({ length: p.n }, (_, i) => {
        const x = p.a + (i + 1) * dx, y = g(x);
        return K.t(P.X(x - dx / 2), y >= 0 ? P.Y(y) - 5 : P.Y(y) + 14, N(y * dx), `s ${y >= 0 ? 'ta' : 'tf'}`);
      }).join('') + K.t(8, 210, `la integral exacta vale ${N(p.exacta)}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- área neta: se corre el límite b hasta que dé 0
  // f(x) = m·x + c (una recta que cruza el eje); se arrastra b hasta que ∫ de 0 a b de f valga 0.  v { b }
  //   params { m, c, B, bmax, b0, funi (texto de la escena), ftex (TeX), trampa (aviso si b se queda en el cruce), ok }
  const cajaN = { x: 34, y: 34, w: 270, h: 150 };
  const PN = p => INTK.plano(p.B, cajaN);
  const FN = (p, b) => p.m * b * b / 2 + p.c * b;              // ∫ de 0 a b de (m x + c)
  XG.figura('area-neta-limite', {
    ini: p => ({ b: p.b0 }),
    manijas: p => [{ k: 'b', min: 0.5, max: p.bmax, paso: 0.5, rot: () => 'b', en: v => [PN(p).X(v.b), PN(p).Y(0)], de: x => PN(p).x(x) }],
    ok: (v, p) => cerca(FN(p, v.b), 0),
    sol: p => ({ b: -2 * p.c / p.m }),
    texto: p => `$b = ${-2 * p.c / p.m}$`,
    alto: () => 214, pie: 'Arrastra b por el eje.',
    dib(v, K, p, f) {
      const P = PN(p), g = x => p.m * x + p.c, r = -p.c / p.m, b = v.b;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + K.t(332, 18, `f(x) = ${p.funi}`, 's ta', 'end');
      if (f < 0.01) h += INTK.area(K, P, g, 0, b, 'fg');
      else {
        const pos = x => Math.max(0, g(x)), neg = x => Math.min(0, g(x));
        h += K.f(f, INTK.area(K, P, pos, 0, b, 'fa') + INTK.area(K, P, neg, 0, b, 'ff'));
        const z = Math.min(r, b), A1 = FN(p, z), A2 = FN(p, b) - A1;   // de 0 al cruce y del cruce a b
        h += K.f(f, K.t(P.X(z / 2), A1 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A1), `s ${A1 >= 0 ? 'ta' : 'tf'}`)
          + (b > r ? K.t(P.X((r + b) / 2), A2 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A2), `s ${A2 >= 0 ? 'ta' : 'tf'}`) : '')
          + K.t(8, 18, `∫ de 0 a ${N(b)} = ${N(FN(p, b))}`, `s ${cerca(FN(p, b), 0) ? 'to' : 'tf'}`, 'start'));
      }
      h += INTK.curva(K, P, g, 'la gr');
      return h + K.l(P.X(b), P.Y(P.y0), P.X(b), P.Y(P.y1), 'lm d');
    },
    lee: (v, p) => `$\\int_0^{${v.b}} (${p.ftex})\\,dx = ${N(FN(p, v.b)).replace('−', '-')}$`,
    aviso: (v, p) => {
      const F = FN(p, v.b);
      if (cerca(v.b, -p.c / p.m)) return p.trampa;
      return `Con b = ${N(v.b)} la integral da ${N(F)}, no 0: ${(F < 0) === (p.c < 0) ? 'todavía no se compensan las dos partes; corre b a la derecha' : 'la segunda parte ya pesa más; corre b a la izquierda'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- piezas: triángulos y semicírculos con signo
  // f hecha de segmentos { a, b, ya, yb } y semicírculos { c, r, s } (s = 1 arriba, −1 abajo). Se arrastra el valor de cada
  // integral con signo.  params { piezas, B, et, metas, fichas, valores (para mostrar), mira, trampas, ok }
  const cajaP = { x: 22, y: 26, w: 206, h: 160 };
  const enPieza = (q, x) => (q.r == null ? q.ya + (q.yb - q.ya) * (x - q.a) / (q.b - q.a) : q.s * Math.sqrt(Math.max(0, q.r * q.r - (x - q.c) ** 2)));
  const ab = q => (q.r == null ? [q.a, q.b] : [q.c - q.r, q.c + q.r]);
  XG.rotula('integral-por-piezas', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: yR(i), w: 92, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => p.et.map((e, i) => `${e} = $${p.metas[i].replace(/π/g, '\\pi ').replace(/−/g, '-')}$`).join('; '),
    fondo(K, p, f) {
      const P = INTK.plano(p.B, cajaP);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 });
      for (const q of p.piezas) {
        const [a, b] = ab(q), g = x => enPieza(q, x), signo = q.r == null ? q.ya + q.yb : q.s;
        h += INTK.area(K, P, g, a, b, f > 0.5 ? (signo >= 0 ? 'fa' : 'ff') : 'fg', () => 0, 120) + INTK.curva(K, P, g, 'la gr', a, b);
      }
      h += p.et.map((e, i) => K.t(284, yR(i) - 25, e, 's tm')).join('');
      return h + K.f(f, p.piezas.map((q, i) => {
        const [a, b] = ab(q), y = q.r == null ? (q.ya + q.yb) / 3 : q.s * q.r * 0.45;
        return K.t(P.X((a + b) / 2), P.Y(y) + 5, p.valores[i], `s ${p.valores[i].includes('−') ? 'tf' : 'ta'}`);
      }).join(''));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------- trapecio con signo: se arrastra la altura del final de la recta
  // La recta va de (0, y0) a (L, h); se arrastra h hasta que ∫ de 0 a L valga la meta. ∫ = (y0 + h)/2 · L.  v { h }
  //   params { L, y0, meta, hmin, hmax, h0, B, sin2 (aviso de olvidar el ½), positiva (aviso de dar la meta con signo cambiado), ok }
  const cajaT = { x: 40, y: 20, w: 250, h: 200 };
  const PT = p => INTK.plano(p.B, cajaT);
  const IT = (p, h) => (p.y0 + h) / 2 * p.L;
  XG.figura('area-neta-trapecio', {
    ini: p => ({ h: p.h0 }),
    manijas: p => [{ k: 'h', min: p.hmin, max: p.hmax, paso: 0.5, rot: () => 'h', en: v => [PT(p).X(p.L), PT(p).Y(v.h)], de: (x, y) => PT(p).y(y) }],
    ok: (v, p) => cerca(IT(p, v.h), p.meta),
    sol: p => ({ h: 2 * p.meta / p.L - p.y0 }),
    texto: p => `$h = ${2 * p.meta / p.L - p.y0}$`,
    alto: () => 240, pie: 'Arrastra el final de la recta hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = PT(p), g = x => p.y0 + (v.h - p.y0) * x / p.L;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + K.t(8, 236, `meta: ∫ de 0 a ${p.L} = ${N(p.meta)}`, 's tm', 'start');
      if (f < 0.01) h += INTK.area(K, P, g, 0, p.L, 'fg');
      else {
        const r = g(p.L) < 0 !== p.y0 < 0 ? p.y0 * p.L / (p.y0 - v.h) : p.L, A1 = (p.y0 + g(r)) / 2 * r, A2 = IT(p, v.h) - A1;
        h += K.f(f, INTK.area(K, P, x => Math.max(0, g(x)), 0, p.L, 'fa') + INTK.area(K, P, x => Math.min(0, g(x)), 0, p.L, 'ff')
          + K.t(P.X(r / 2), A1 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A1), `s ${A1 >= 0 ? 'ta' : 'tf'}`)
          + (r < p.L ? K.t(P.X((r + p.L) / 2), A2 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A2), `s ${A2 >= 0 ? 'ta' : 'tf'}`) : '')
          + K.t(334, 236, `tu integral: ${N(IT(p, v.h))}`, `s ${cerca(IT(p, v.h), p.meta) ? 'to' : 'tf'}`, 'end'));
      }
      return h + K.l(P.X(0), P.Y(p.y0), P.X(p.L), P.Y(v.h), 'la gr') + K.c(P.X(0), P.Y(p.y0), 4, 'fk');
    },
    lee: (v, p) => `$\\tfrac{${N(p.y0).replace('−', '-')} + (${N(v.h).replace('−', '-')})}{2} \\cdot ${p.L} = ${N(IT(p, v.h)).replace('−', '-')}$`,
    aviso: (v, p) => {
      const I = IT(p, v.h);
      if (cerca((p.y0 + v.h) * p.L, p.meta)) return p.sin2;
      if (cerca(I, -p.meta)) return p.positiva;
      return `Con h = ${N(v.h)} la integral da ${N(I)}: ${I > p.meta ? 'sobra región arriba del eje; baja el final' : 'hay demasiada región abajo; sube el final'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ reconocer un límite de sumas como integral
  // Se ve un límite de sumas de Riemann; se arrastran a, b y el integrando.  params { suma, metas, fichas, dx, xi, mira, trampas, ok }
  XG.rotula('limite-suma-integral', {
    slots: () => [{ x: 64, y: 136, w: 76, h: 38 }, { x: 164, y: 136, w: 76, h: 38 }, { x: 272, y: 136, w: 96, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$\\int_{${p.metas[0]}}^{${p.metas[1]}} ${p.metas[2].replace('²', '^2').replace('³', '^3')}\\,dx$`,
    fondo: (K, p, f) => K.t(170, 30, 'lím (n → ∞)', 's tm') + K.t(170, 58, p.suma, 'ta')
      + K.t(170, 92, '= ∫ de a hasta b de f(x) dx', 's tm')
      + [['a', 64], ['b', 164], ['f(x)', 272]].map(([e, x]) => K.t(x, 108, e, 's tm')).join('')
      + K.f(f, K.t(170, 182, p.dx, 's to') + K.t(170, 202, p.xi, 's to')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- por definición: el límite de Rₙ en tercios
  // La cuenta de Rₙ ya está hecha (renglones); se arrastra un punto en una recta graduada en 1/den hasta lím Rₙ.  v { L }
  //   params { c, a, b, B, lineas, L (en 1/den), den, max, L0, trampas: { L: aviso }, mira, ok }
  const yL = 252, xL = k => (p => 30 + k / p.max * 280);
  const frac = (L, den) => (L % den === 0 ? `${L / den}` : `${L}/${den}`);
  const fracT = (L, den) => (L % den === 0 ? `${L / den}` : `\\tfrac{${L}}{${den}}`);
  const cajaD = { x: 200, y: 112, w: 120, h: 96 };
  XG.figura('integral-por-definicion', {
    ini: p => ({ L: p.L0 }),
    manijas: p => [{ k: 'L', min: 0, max: p.max, paso: 1, rot: v => frac(v.L, p.den), en: v => [xL(v.L)(p), yL], de: x => (x - 30) / 280 * p.max }],
    ok: (v, p) => v.L === p.L,
    sol: p => ({ L: p.L }),
    texto: p => `$${fracT(p.L, p.den)}$`,
    alto: () => 280, pie: 'Arrastra el punto hasta el valor al que se acerca Rₙ.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, cajaD), g = pol(p.c);
      let h = p.lineas.map((l, i) => K.t(8, 20 + i * 22, l, i ? 's' : 's ta', 'start')).join('');
      h += INTK.ejes(K, P, { dx: 1, dy: 2, etx: '', ety: '' }) + INTK.area(K, P, g, p.a, p.b, 'fg') + INTK.curva(K, P, g, 'la gr', p.a, p.b);
      h += K.l(30, yL, 310, yL, 'lm');
      for (let k = 0; k <= p.max; k++) h += K.l(xL(k)(p), yL - (k % p.den ? 3 : 6), xL(k)(p), yL + (k % p.den ? 3 : 6), 'lm') + (k % p.den ? '' : K.t(xL(k)(p), yL + 22, `${k / p.den}`, 's tm'));
      return h + K.f(f, [4, 10, 100].map((n, i) => K.t(8, 130 + i * 20, `R${['₄', '₁₀', '₁₀₀'][i]} = ${N(INTK.suma(g, p.a, p.b, n, 'der'))}`, 's to', 'start')).join('')
        + K.t(8, 194, `lím Rₙ = ${frac(p.L, p.den)} ≈ ${N(p.L / p.den)}`, 's to', 'start')
        + K.c(xL(p.L)(p), yL, 6, 'fo'));
    },
    lee: (v, p) => `Tu valor: $${fracT(v.L, p.den)} \\approx ${N(v.L / p.den)}$`,
    aviso: (v, p) => p.trampas[v.L] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: un dron sube y baja con la velocidad v(t)
  // La gráfica de v(t) son tramos rectos (puntos [t, v]); se fija la altura final y al soltar el dron vuela: la altura final
  // es el área neta bajo v(t).  tiro { q, pts, r, dist, c (cuenta en TeX) }
  const cajaV = { x: 34, y: 34, w: 190, h: 160 }, yA = h => 214 - h * 9;
  const vEn = (pts, t) => {
    for (let i = pts.length - 1; i > 0; i--) { const [t0, v0] = pts[i - 1], [t1, v1] = pts[i]; if (t >= t0 && t <= t1 && t1 > t0) return v0 + (v1 - v0) * (t - t0) / (t1 - t0); }
    return pts[0][1];
  };
  const acum = (pts, t) => {   // ∫ de 0 a t de v (tramos rectos: trapecios exactos)
    let s = 0;
    for (let i = 1; i < pts.length; i++) {
      const [t0, v0] = pts[i - 1], [t1, v1] = pts[i];
      if (t1 <= t0 || t <= t0) continue;
      const u = Math.min(t, t1), vu = v0 + (v1 - v0) * (u - t0) / (t1 - t0);
      s += (v0 + vu) / 2 * (u - t0);
    }
    return s;
  };
  XG.tiros('dron-area-neta', {
    perilla: () => ({ et: 'Altura final del dron', min: 0, max: 20, cara: v => v, lee: v => `${v} m` }),
    meta: t => t.r, alto: 240, ms: 2200, pie: 'Fija la altura final y suelta: el dron vuela.',
    dib(t, v, K, p, f) {
      const T = t.pts.at(-1)[0], P = INTK.plano({ x0: 0, x1: T, y0: -5, y1: 7 }, cajaV), g = x => vEn(t.pts, x), tt = v == null ? 0 : f * T;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 't', ety: 'v' }) + K.t(34, 16, 'velocidad (m/s)', 's tm', 'start');
      if (tt > 0) h += INTK.area(K, P, x => Math.max(0, g(x)), 0, tt, 'fa', () => 0, 120) + INTK.area(K, P, x => Math.min(0, g(x)), 0, tt, 'ff', () => 0, 120);
      h += K.pl(t.pts.map(([a, b]) => [P.X(a), P.Y(b)]), 'la gr');
      if (tt > 0) h += K.l(P.X(tt), P.Y(-5), P.X(tt), P.Y(7), 'lm d');
      // la columna de altura: 0 a 20 m
      h += K.l(290, yA(0), 290, yA(20), 'lm') + K.l(262, yA(0), 330, yA(0), 'lm') + K.t(304, 16, 'altura', 's tm');
      for (let k = 0; k <= 20; k += 5) h += K.l(286, yA(k), 294, yA(k), 'lm') + K.t(282, yA(k) + 4, `${k}`, 's tm', 'end');
      if (v != null) h += K.l(294, yA(v), 326, yA(v), 'lg gr') + K.p([[326, yA(v)], [326, yA(v) - 10], [314, yA(v) - 5]], 'fg');
      const A = acum(t.pts, tt), y = yA(Math.max(0, Math.min(20, A)));
      h += K.r(298, y - 9, 20, 6, 'fk', 2) + K.c(298, y - 11, 3, 'fk') + K.c(318, y - 11, 3, 'fk') + K.l(308, y - 3, 308, y, 'lm');
      if (v != null && f >= 1) h += K.t(170, 232, `terminó a ${N(t.r)} m · distancia recorrida ${N(t.dist)} m`, `s ${v === t.r ? 'to' : 'tf'}`);
      return h;
    },
    falla: (t, v) => (v === t.dist ? 'Esa es la distancia recorrida: sumaste también lo que bajó. La altura final es el área neta.'
      : v > t.r ? 'Tu marca quedó arriba: el área bajo el eje es bajada y resta.' : 'Tu marca quedó abajo: mide bien las áreas de arriba con triángulos y trapecios.'),
    cuenta: t => t.c,
  });
})();
;
//#archivo js/games/int-escena-4.js
// Cálculo Integral · juegos de la lección int-4 «Propiedades y valor medio» (spec 2026-12-07-curso-calculo-integral). Las reglas de
// la integral (linealidad, límites iguales o al revés, partir el intervalo), comparar y acotar con m y M, y el valor promedio como la
// altura que nivela el área, con el punto c del teorema del valor medio. Armazones de figura-kit.js con INTK y las piezas XPK.
(() => {
  const num = (v, d = 2) => INTK.num(v, d);
  // Poligonal por puntos [[x, y], …]: su valor en x y el área bajo ella entre el primero y t (trapecios).
  const poli = pts => x => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      if (x <= x1 + 1e-12 || i === pts.length - 2) return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
    return pts.at(-1)[1];
  };
  const acum = (pts, t) => {
    const f = poli(pts); let s = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0] = pts[i], x1 = Math.min(pts[i + 1][0], t);
      if (x1 <= x0) break;
      s += (f(x0) + f(x1)) / 2 * (x1 - x0);
    }
    return s;
  };
  const areaPoli = pts => acum(pts, pts.at(-1)[0]);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  const lim = (a, b) => `∫${String(a).split('').map(c => SUB[c] || c).join('')}${String(b).split('').map(c => SUP[c] || c).join('')}`;

  // ------------------------------------------------------------------- reglas: piezas, límites al revés y linealidad
  // Con tres integrales dadas se arrastra el valor de otras cuatro.  params { datos: [texto], filas: [texto], cuentas: [texto],
  //   metas, fichas, mira: [aviso por fila], trampas: { 'fila:ficha': aviso }, ok }
  const yR = i => 70 + i * 46;
  XG.rotula('integral-trozos-reglas', {
    slots: p => p.filas.map((_, i) => ({ x: 284, y: yR(i), w: 84, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.filas.map((t, i) => `${t} = ${p.metas[i]}`).join('; '), alto: () => 250,
    fondo: (K, p, f) => K.r(8, 8, 324, 30, 'fn', 6) + K.t(170, 28, p.datos.join('     '), 's ta')
      + p.filas.map((t, i) => (i ? K.l(8, yR(i) - 23, 332, yR(i) - 23, 'ls') : '') + K.t(14, yR(i) + 5, t, '', 'start') + K.t(230, yR(i) + 5, '=', 'ta')
        + K.f(f, K.t(14, yR(i) + 20, p.cuentas[i], 's tm', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------- partir el intervalo: dónde poner la pared c
  // f(t) = m·t + q en [a, b]; se arrastra c para que ∫_c^b f valga `der`.  v { c }   params { m, q, a, b, der, c, c0, y1, mira, ok }
  const fLin = p => t => p.m * t + p.q;
  const izq = (p, c) => p.m * (c * c - p.a * p.a) / 2 + p.q * (c - p.a);
  const planoP = p => INTK.plano({ x0: p.a, x1: p.b, y0: 0, y1: p.y1 }, { x: 34, y: 22, w: 280, h: 180 });
  XG.figura('integral-parte-intervalo', {
    ini: p => ({ c: p.c0 }),
    manijas: p => { const P = planoP(p); return [{ k: 'c', min: p.a, max: p.b, paso: 1, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.c,
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $\\int_{${p.a}}^{${p.c}} = ${izq(p, p.c)}$ y $\\int_{${p.c}}^{${p.b}} = ${p.der}$`,
    alto: () => 236, pie: 'Arrastra la pared c por el eje.',
    dib(v, K, p, f) {
      const P = planoP(p), F = fLin(p), c = v.c, T = izq(p, p.b), L = izq(p, c), R = T - L, bien = R === p.der;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: '', rejilla: true })
        + INTK.area(K, P, F, p.a, c, 'fg') + INTK.area(K, P, F, c, p.b, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.l(P.X(c), P.Y(0), P.X(c), P.Y(F(c)), 'lf gr') + K.t(40, 16, `${lim(p.a, p.b)} f dt = ${T}`, 's tm', 'start');
      return h + K.f(f, K.t(332, 16, `${lim(p.a, 'c')} = ${num(L)}   ${lim('c', p.b)} = ${num(R)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_{${p.a}}^{${v.c}} f\\,dt = ${num(izq(p, v.c))}$ y $\\int_{${v.c}}^{${p.b}} f\\,dt = ${izq(p, p.b)} - ${num(izq(p, v.c))} = ${num(izq(p, p.b) - izq(p, v.c))}$`,
    aviso: (v, p) => { const R = izq(p, p.b) - izq(p, v.c); return `${R > p.der ? p.mira[0] : p.mira[1]} Con c = ${v.c}, a la derecha de la pared quedan ${num(R)}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- comparar: ≤ entre dos integrales
  // Tres renglones ∫ f ☐ ∫ g en el mismo intervalo (a puede ser mayor que b); se arrastra <, > o =. Al lado, las dos curvas.
  //   params { filas: [{ a, b, f, g, vf, vg }], metas, fichas, mira, trampas, ok }   f, g: nombres de FN
  const FN = { x3: [x => x ** 3, 'x³'], x: [x => x, 'x'], rx: [x => Math.sqrt(x), '√x'], x2m: [x => x / 2, 'x/2'], x2: [x => x * x, 'x²'], ux: [x => 1 / x, '1/x'], uno: [() => 1, '1'] };
  const yC = i => 42 + i * 80;
  const mini = (K, r, y) => {
    const lo = Math.min(r.a, r.b), hi = Math.max(r.a, r.b), [f] = FN[r.f], [g] = FN[r.g];
    let top = 0; for (let k = 0; k <= 20; k++) { const x = lo + (hi - lo) * k / 20; top = Math.max(top, f(x), g(x)); }
    const P = INTK.plano({ x0: lo, x1: hi, y0: 0, y1: top * 1.1 }, { x: 14, y: y - 28, w: 66, h: 50 });
    return K.l(14, y + 22, 80, y + 22, 'lm') + INTK.curva(K, P, f, 'la gr') + INTK.curva(K, P, g, 'lg gr')
      + K.t(14, y + 36, String(lo), 's tm') + K.t(80, y + 36, String(hi), 's tm');
  };
  XG.rotula('integral-compara-curvas', {
    slots: p => p.filas.map((_, i) => ({ x: 206, y: yC(i), w: 48, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    texto: p => p.filas.map((r, i) => `${lim(r.a, r.b)} ${FN[r.f][1]} ${p.metas[i]} ${lim(r.a, r.b)} ${FN[r.g][1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => (i ? K.l(8, yC(i) - 40, 332, yC(i) - 40, 'ls') : '') + mini(K, r, yC(i))
      + K.t(178, yC(i) + 5, `${lim(r.a, r.b)} ${FN[r.f][1]} dx`, 'ta', 'end') + K.t(236, yC(i) + 5, `${lim(r.a, r.b)} ${FN[r.g][1]} dx`, 'tg', 'start')
      + K.f(f, K.t(178, yC(i) + 24, `= ${r.vf}`, 's tm', 'end') + K.t(236, yC(i) + 24, `= ${r.vg}`, 's tm', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------- cotas: m y M, el mínimo y el máximo en [a, b]
  // f(x) = c0 + c1·x + c2·x²; se arrastran las rectas m y M.  v { m, M }   params { cs, a, b, x1, y1, m, M, m0, M0, ok }
  const fCua = p => x => p.cs[0] + p.cs[1] * x + p.cs[2] * x * x;
  const extremos = p => { const F = fCua(p); let lo = [p.a, F(p.a)], hi = [p.a, F(p.a)]; for (let k = 0; k <= 400; k++) { const x = p.a + (p.b - p.a) * k / 400, y = F(x); if (y < lo[1]) lo = [x, y]; if (y > hi[1]) hi = [x, y]; } return { lo, hi }; };
  const planoC = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.y1 }, { x: 34, y: 24, w: 240, h: 196 });
  XG.figura('cota-alturas-min-max', {
    ini: p => ({ m: p.m0, M: p.M0 }),
    manijas: p => { const P = planoC(p); return [
      { k: 'm', min: 0, max: p.y1, paso: 1, rot: () => 'm', en: v => [P.X(p.b) + 22, P.Y(v.m)], de: (x, y) => P.y(y) },
      { k: 'M', min: 0, max: p.y1, paso: 1, rot: () => 'M', en: v => [P.X(p.b) + 50, P.Y(v.M)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.m === p.m && v.M === p.M,
    sol: p => ({ m: p.m, M: p.M }),
    texto: p => `$m = ${p.m}$ y $M = ${p.M}$: $${p.m * (p.b - p.a)} \\le \\int_{${p.a}}^{${p.b}} f(x)\\,dx \\le ${p.M * (p.b - p.a)}$`,
    alto: () => 250, pie: 'Arrastra m y M hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = planoC(p), F = fCua(p), w = p.b - p.a, { m, M } = v;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + INTK.curva(K, P, F, 'lm', 0, p.x1)
        + K.l(P.X(p.a), P.Y(0), P.X(p.a), P.Y(p.y1), 'lm d') + K.l(P.X(p.b), P.Y(0), P.X(p.b), P.Y(p.y1), 'lm d')
        + K.f(f, INTK.area(K, P, F, p.a, p.b, 'fa') + K.r(P.X(p.a), P.Y(m), P.X(p.b) - P.X(p.a), P.Y(0) - P.Y(m), 'fo', 0))
        + INTK.curva(K, P, F, 'la gr', p.a, p.b)
        + K.l(P.X(p.a), P.Y(m), P.X(p.b), P.Y(m), 'lo gr') + K.l(P.X(p.a), P.Y(M), P.X(p.b), P.Y(M), 'lf gr');
      const debajo = x => (F(x) < m - 1e-9 ? F(x) : NaN), encima = x => (F(x) > M + 1e-9 ? F(x) : NaN);
      const bien = m === p.m && M === p.M;
      return h + K.f(f, INTK.curva(K, P, debajo, 'lf gr', p.a, p.b) + INTK.curva(K, P, encima, 'lf gr', p.a, p.b)
        + K.t(40, 16, `${m}·${w} = ${m * w}  ≤  ${lim(p.a, p.b)} f dx  ≤  ${M}·${w} = ${M * w}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$${v.m} \\cdot ${p.b - p.a} \\le \\int_{${p.a}}^{${p.b}} f(x)\\,dx \\le ${v.M} \\cdot ${p.b - p.a}$`,
    aviso(v, p) {
      const { lo, hi } = extremos(p), F = fCua(p), punta = y => [p.a, p.b].some(x => Math.abs(F(x) - y) < 1e-9);
      if (v.m > p.m) return `${punta(v.m) ? 'Tomaste el valor de un extremo, pero adentro la curva baja más.' : 'La curva baja de tu m.'} Cerca de x = ${num(lo[0], 1)} queda por debajo: m no es una cota.`;
      if (v.m < p.m) return 'Tu m sí queda debajo de toda la curva, pero sobra espacio: súbela hasta que toque el punto más bajo de [a, b].';
      if (v.M < p.M) return `${punta(v.M) ? 'Tomaste el valor de un extremo, pero la curva sube más.' : 'La curva se sale por encima de tu M.'} Cerca de x = ${num(hi[0], 1)} pasa por arriba.`;
      return 'Tu M sí queda encima de toda la curva, pero sobra espacio: bájala hasta que toque el punto más alto de [a, b].';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- nivelar la montaña: el valor promedio
  // Perfil poligonal; se arrastra la línea h hasta la altura del rectángulo de igual área.  v { h }
  //   params { pts, h, h0, y1, ok }
  const planoN = p => INTK.plano({ x0: p.pts[0][0], x1: p.pts.at(-1)[0], y0: 0, y1: p.y1 }, { x: 34, y: 16, w: 252, h: 200 });
  XG.figura('valor-medio-nivela', {
    ini: p => ({ h: p.h0 }),
    manijas: p => { const P = planoN(p); return [{ k: 'h', min: 0, max: p.y1, paso: 0.5, rot: () => 'h', en: v => [P.X(P.x1) + 24, P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.h === p.h,
    sol: p => ({ h: p.h }),
    texto: p => { const a = p.pts[0][0], b = p.pts.at(-1)[0]; return `$h = \\tfrac{${areaPoli(p.pts)}}{${b - a}} = ${p.h}$`; },
    alto: () => 244, pie: 'Arrastra la línea h hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = planoN(p), F = poli(p.pts), a = P.x0, b = P.x1, w = b - a, A = areaPoli(p.pts), hv = v.h, R = hv * w, bien = R === A;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '', rejilla: true }) + INTK.area(K, P, F, a, b, 'fa') + K.pl(p.pts.map(([x, y]) => [P.X(x), P.Y(y)]), 'la gr');
      h += K.f(f, INTK.area(K, P, x => Math.max(F(x), hv), a, b, 'ff', () => hv) + INTK.area(K, P, () => hv, a, b, 'fo', x => Math.min(F(x), hv)));
      h += K.l(P.X(a), P.Y(hv), P.X(b), P.Y(hv), 'lo gr d') + K.l(P.X(a), P.Y(hv), P.X(a), P.Y(0), 'lo d') + K.l(P.X(b), P.Y(hv), P.X(b), P.Y(0), 'lo d');
      return h + K.f(f, K.t(332, 14, `montaña ${num(A)}   rectángulo ${num(hv)}·${w} = ${num(R)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const w = p.pts.at(-1)[0] - p.pts[0][0], A = areaPoli(p.pts); return `$\\tfrac{1}{${w}}\\int f\\,dx = \\tfrac{${A}}{${w}} = ${num(A / w)}$; tu rectángulo: $${v.h} \\cdot ${w} = ${num(v.h * w)}$`; },
    aviso(v, p) {
      const ys = p.pts.map(q => q[1]), mx = Math.max(...ys), mn = Math.min(...ys), w = p.pts.at(-1)[0] - p.pts[0][0], A = areaPoli(p.pts);
      if (v.h === (ys[0] + ys.at(-1)) / 2) return 'Promediaste solo las dos puntas: el promedio de una función mira todas sus alturas, es el área entre el ancho.';
      if (v.h === (mx + mn) / 2) return 'Esa es la mitad entre el pico y el fondo; el nivel que conserva la arena es el área repartida en el ancho.';
      if (v.h === mx / 2) return 'La mitad del pico no conserva el área: mide la montaña por trozos y reparte ese total en todo el ancho.';
      return v.h * w > A ? 'Tu rectángulo tiene más área que la montaña: con ese nivel faltaría arena. Bájalo.' : 'Tu rectángulo tiene menos área que la montaña: con ese nivel sobraría arena. Súbelo.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- el punto c del teorema del valor medio, con f = k/x²
  // Se sabe ∫_a^b f = I; se mueve c hasta que el rectángulo f(c)·(b − a) tenga esa área.  v { c }
  //   params { k, a, b, I, c, c0, paso, y1, dy, ok }
  const fInv = p => x => p.k / (x * x);
  const planoV = p => INTK.plano({ x0: 0, x1: p.b, y0: 0, y1: p.y1 }, { x: 34, y: 18, w: 280, h: 180 });
  XG.figura('valor-medio-punto-c', {
    ini: p => ({ c: p.c0 }),
    manijas: p => { const P = planoV(p); return [{ k: 'c', min: p.a, max: p.b, paso: p.paso, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.c,
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $f(${p.c}) = ${num(p.I / (p.b - p.a))}$, el promedio`,
    alto: () => 236, pie: 'Arrastra c por el eje: la tapa del rectángulo sigue a la curva.',
    dib(v, K, p, f) {
      const P = planoV(p), F = fInv(p), w = p.b - p.a, fc = F(v.c), yc = Math.min(fc, p.y1), R = fc * w, bien = Math.abs(R - p.I) < 1e-9;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, etx: 'x', ety: '', rejilla: false }) + INTK.area(K, P, F, p.a, p.b, 'fa')
        + INTK.curva(K, P, F, 'la gr')
        + K.l(P.X(p.a), P.Y(yc), P.X(p.b), P.Y(yc), 'lo gr') + K.l(P.X(p.a), P.Y(yc), P.X(p.a), P.Y(0), 'lo gr') + K.l(P.X(p.b), P.Y(yc), P.X(p.b), P.Y(0), 'lo gr')
        + K.l(P.X(v.c), P.Y(0), P.X(v.c), P.Y(yc), 'lo d') + (fc <= p.y1 ? K.c(P.X(v.c), P.Y(fc), 5, 'fk') : '')
        + K.t(40, 14, `${lim(p.a, p.b)} f dx = ${p.I}`, 's tm', 'start');
      return h + K.f(f, K.t(332, 14, `f(${num(v.c)})·${w} = ${num(fc)}·${w} = ${num(R)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$f(${v.c}) \\cdot (${p.b} - ${p.a}) = ${num(fInv(p)(v.c))} \\cdot ${p.b - p.a} = ${num(fInv(p)(v.c) * (p.b - p.a))}$`,
    aviso(v, p) {
      const R = fInv(p)(v.c) * (p.b - p.a);
      if (v.c === (p.a + p.b) / 2) return 'El punto medio del intervalo no es el c del teorema: c es donde f toma su valor promedio, la integral entre el ancho.';
      return R > p.I ? 'Ese rectángulo tiene más área que la región: f(c) quedó por encima del promedio. Mueve c hacia donde la curva es más baja.'
        : 'Ese rectángulo tiene menos área que la región: f(c) quedó por debajo del promedio. Mueve c hacia donde la curva es más alta.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- en movimiento: la bomba de caudal medio
  // La manguera echa Q(t) (poligonal); se fija el caudal constante de una bomba y al soltar se llenan los dos tanques.
  //   tiro { q, pts, r }
  const YQ = 14, TQ = { x: 30, y: 30, w: 166, h: 140 };
  XG.tiros('valor-medio-bomba', {
    perilla: () => ({ et: 'Caudal constante de la bomba (L/min)', min: 0, max: YQ, cara: v => v, lee: v => `${v} L/min` }),
    meta: t => t.r, alto: 206, ms: 1800, pie: 'Fija el caudal de la bomba y suelta.',
    dib(t, v, K, p, f) {
      const T = t.pts.at(-1)[0], P = INTK.plano({ x0: 0, x1: T, y0: 0, y1: YQ }, TQ), Q = poli(t.pts), V = areaPoli(t.pts), S = YQ * T;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 't', ety: '' }) + K.t(8, 16, 'Q(t) de la manguera, en L/min', 's tm', 'start')
        + INTK.curva(K, P, Q, 'la gr', 0, T);
      const tanque = (x, et) => K.r(x, 30, 44, 140, 'fn', 4) + K.t(x + 22, 188, et, 's tm');
      h += tanque(226, 'manguera') + tanque(284, 'bomba');
      if (v == null) return h;
      const tf = f * T, A = acum(t.pts, tf), B = v * tf, nivel = q => 170 - 140 * Math.min(1, q / S), bien = v === t.r;
      h += INTK.area(K, P, Q, 0, tf, 'fa') + K.l(P.X(0), P.Y(v), P.X(T), P.Y(v), 'lo gr d')
        + K.r(226, nivel(A), 44, 170 - nivel(A), 'fa', 0) + K.r(284, nivel(B), 44, 170 - nivel(B), f >= 1 ? (bien ? 'fo' : 'ff') : 'fo', 0);
      return h + K.f(f * 3 - 2, K.l(220, nivel(V), 334, nivel(V), 'lm d') + K.t(248, nivel(V) - 6, `${num(V)} L`, 's ta') + K.t(306, Math.max(24, nivel(v * T) - 6), `${num(v * T)} L`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const T = t.pts.at(-1)[0], V = areaPoli(t.pts), B = v * T; return `Con ${v} L/min la bomba echa ${v}·${T} = ${B} L y la manguera ${num(V)} L: ${B > V ? 'sobran' : 'faltan'} ${num(Math.abs(B - V))} L.`; },
    cuenta: t => { const T = t.pts.at(-1)[0]; return `$\\bar Q = \\tfrac{1}{${T}}\\int_0^{${T}} Q(t)\\,dt = \\tfrac{${num(areaPoli(t.pts))}}{${T}} = ${t.r}$`; },
  });
})();
;
//#archivo js/games/int-escena-5.js
// Cálculo Integral · juegos de la lección int-5 «Antiderivadas» (spec 2026-12-07-curso-calculo-integral). Una primitiva F de f
// es una función con F' = f: su pendiente en cada x es lo que vale f ahí. Todas las primitivas son F + C (la misma curva subida
// o bajada). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni
// colores propios.
(() => {
  const N = INTK.num;
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  // a·xⁿ para la escena: 0, 5, 3x, 2x³…
  const mono = (a, n) => (a === 0 ? '0' : n === 0 ? N(a) : `${a === 1 ? '' : a === -1 ? '−' : N(a)}x${n === 1 ? '' : sup(n)}`);
  const monoT = (a, n) => (a === 0 ? '0' : n === 0 ? `${a}` : `${a === 1 ? '' : a === -1 ? '-' : a}x${n === 1 ? '' : `^{${n}}`}`);
  // Segmento tangente: por (x, y) con pendiente s (en unidades del plano), de largo L píxeles.
  const tangente = (K, P, x, y, s, cls, L = 34) => {
    const dx = P.ux, dy = -s * P.uy, m = Math.hypot(dx, dy) || 1, ex = dx / m * L / 2, ey = dy / m * L / 2, X = P.X(x), Y = P.Y(y);
    return K.l(X - ex, Y - ey, X + ex, Y + ey, cls);
  };
  const dentro = (P, y) => y >= P.y0 && y <= P.y1;

  // --------------------------------------------------------------------- F' = f: armar F con las pendientes que da f
  // f vale una constante en cada tramo [i, i + 1]; F empieza en F(0) = F0 y se arrastran F(1), F(2), F(3).  v { a, b, c }
  //   params { f: [f₀, f₁, f₂], F0, trampa (pusiste los valores de f como alturas), ok }
  const PPf = INTK.plano({ x0: 0, x1: 3, y0: -2, y1: 3 }, { x: 46, y: 26, w: 270, h: 62 });
  const PPF = INTK.plano({ x0: 0, x1: 3, y0: -2, y1: 4 }, { x: 46, y: 118, w: 270, h: 132 });
  const KS = ['a', 'b', 'c'];
  const metasF = p => { const o = [p.F0]; p.f.forEach(s => o.push(o.at(-1) + s)); return o; };
  XG.figura('primitiva-por-pendientes', {
    ini: p => ({ a: p.F0, b: p.F0, c: p.F0 }),
    manijas: () => KS.map((k, i) => ({ k, min: -2, max: 4, paso: 1, en: v => [PPF.X(i + 1), PPF.Y(v[k])], de: (x, y) => PPF.y(y) })),
    ok: (v, p) => { const m = metasF(p); return KS.every((k, i) => v[k] === m[i + 1]); },
    sol: p => { const m = metasF(p); return { a: m[1], b: m[2], c: m[3] }; },
    texto: p => { const m = metasF(p); return `$F(1) = ${m[1]},\\; F(2) = ${m[2]},\\; F(3) = ${m[3]}$`; },
    alto: () => 270, pie: 'Arrastra los tres puntos de F, arriba o abajo.',
    dib(v, K, p, f) {
      let h = INTK.ejes(K, PPf, { dx: 1, dy: 2, etx: '', ety: 'f' }) + INTK.ejes(K, PPF, { dx: 1, dy: 2, rejilla: true, etx: 'x', ety: 'F' });
      p.f.forEach((s, i) => {
        const x0 = PPf.X(i), x1 = PPf.X(i + 1), y = PPf.Y(s), y0 = PPf.Y(0);
        h += K.r(x0, Math.min(y, y0), x1 - x0, Math.abs(y - y0), 'fg', 0) + K.l(x0, y, x1, y, 'lg gr') + K.t((x0 + x1) / 2, Math.min(y, y0) - 4, `f = ${N(s)}`, 's tg');
      });
      const pts = [[0, p.F0], ...KS.map((k, i) => [i + 1, Math.round(v[k])])];
      h += K.pl(pts.map(([x, y]) => [PPF.X(x), PPF.Y(y)]), 'la gr') + K.c(PPF.X(0), PPF.Y(p.F0), 5, 'fk');
      return h + K.f(f, pts.slice(1).map(([x, y], i) => {
        const d = y - pts[i][1], bien = d === p.f[i];
        return K.t((PPF.X(x) + PPF.X(x - 1)) / 2, PPF.Y(PPF.y1) + 14, `cambia ${N(d)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`);
      }).join(''));
    },
    lee: (v, p) => `$F(0) = ${p.F0},\\; F(1) = ${v.a},\\; F(2) = ${v.b},\\; F(3) = ${v.c}$`,
    aviso(v, p) {
      if (KS.every((k, i) => v[k] === p.f[i])) return p.trampa;
      const pts = [p.F0, v.a, v.b, v.c], i = p.f.findIndex((s, j) => pts[j + 1] - pts[j] !== s), d = pts[i + 1] - pts[i];
      return `Entre x = ${i} y x = ${i + 1}, f vale ${N(p.f[i])}: F tiene que cambiar ${N(p.f[i])} en ese tramo, y la tuya cambia ${N(d)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la familia F + C: otra primitiva de la misma f
  // F es un polinomio (coeficientes cF). La curva G = F + (una recta que pasa por c en xa y por d en xb) se arrastra con dos
  // manijas; G es otra primitiva de f solo si c = d ≠ 0: la misma curva subida o bajada.  v { c, d }
  //   params { cF: [c₀, c₁, c₂], fe, Fe, B: { x0, x1, y0, y1 }, dy, xa, xb, ini: [c, d], recta, misma, ok }
  const pv = (c, x) => c.reduce((s, a, i) => s + a * x ** i, 0);
  const pd = (c, x) => c.reduce((s, a, i) => s + (i ? i * a * x ** (i - 1) : 0), 0);
  const CAJA2 = { x: 34, y: 40, w: 290, h: 196 };
  const P2 = p => INTK.plano(p.B, CAJA2);
  XG.figura('familia-copia-paralela', {
    ini: p => ({ c: p.ini[0], d: p.ini[1] }),
    manijas: p => {
      const P = P2(p);
      return [
        { k: 'c', min: -3, max: 3, paso: 1, en: v => [P.X(p.xa), P.Y(pv(p.cF, p.xa) + v.c)], de: (x, y) => P.y(y) - pv(p.cF, p.xa) },
        { k: 'd', min: -3, max: 3, paso: 1, en: v => [P.X(p.xb), P.Y(pv(p.cF, p.xb) + v.d)], de: (x, y) => P.y(y) - pv(p.cF, p.xb) }];
    },
    ok: (v, p) => v.c === v.d && v.c !== 0,
    sol: p => ({ c: p.ini[0] || 2, d: p.ini[0] || 2 }),
    texto: () => '$G(x) = F(x) + C$ con $C \\neq 0$: la misma curva subida o bajada entera',
    alto: () => 250, pie: 'Arrastra las dos manijas de la curva G.',
    dib(v, K, p, f) {
      const P = P2(p), c = v.c, d = v.d, m = (d - c) / (p.xb - p.xa), G = x => pv(p.cF, x) + c + m * (x - p.xa);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, rejilla: true }) + INTK.curva(K, P, x => pv(p.cF, x), 'lg gr') + INTK.curva(K, P, G, 'la gr')
        + K.t(8, 14, `${p.fe}`, 's tm', 'start') + K.t(8, 30, `${p.Fe}`, 's tg', 'start') + K.t(332, 30, 'G: la tuya', 's ta', 'end');
      const xs = [p.B.x0 + 0.5, (p.B.x0 + p.B.x1) / 2, p.B.x1 - 0.5], igual = c === d;
      return h + K.f(f, xs.map(x => (dentro(P, pv(p.cF, x)) ? tangente(K, P, x, pv(p.cF, x), pd(p.cF, x), 'lm gr') : '')
        + (dentro(P, G(x)) ? tangente(K, P, x, G(x), pd(p.cF, x) + m, `${igual ? 'lo' : 'lf'} gr`) : '')).join('')
        + K.t(332, 14, igual ? `G − F = ${N(c)} en todo x` : `G − F va de ${N(c)} a ${N(d)}`, `s ${igual && c ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$G(${p.xa}) - F(${p.xa}) = ${v.c}$ y $G(${p.xb}) - F(${p.xb}) = ${v.d}$`,
    aviso: (v, p) => (v.c !== v.d ? p.recta : p.misma),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la regla de la potencia: F(x) = a·xⁿ para f(x) = k·xʳ
  // Dos reglas: el coeficiente a y el exponente n. Al comprobar se dibuja F' sobre f.  v { a, n }
  //   params { k, r, x1, ymax, dy, ok }
  const CAJA3 = { x: 40, y: 30, w: 280, h: 148 };
  const P3 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.ymax }, CAJA3);
  XG.figura('primitiva-sube-exponente', {
    ini: () => ({ a: 1, n: 1 }),
    manijas: () => [{ k: 'a', min: 0, max: 12, paso: 1, et: 'a, el coeficiente de F' }, { k: 'n', min: 0, max: 5, paso: 1, et: 'n, el exponente de F' }],
    ok: (v, p) => v.n === p.r + 1 && v.a === p.k / (p.r + 1),
    sol: p => ({ a: p.k / (p.r + 1), n: p.r + 1 }),
    texto: p => `$F(x) = ${monoT(p.k / (p.r + 1), p.r + 1)}$`,
    alto: () => 296,
    dib(v, K, p, f) {
      const P = P3(p), a = Math.round(v.a), n = Math.round(v.n), da = a * n, dn = Math.max(0, n - 1), bien = da === p.k && dn === p.r && n > 0;
      let h = INTK.ejes(K, P, { dx: 0.5, dy: p.dy }) + INTK.curva(K, P, x => p.k * x ** p.r, 'lg gr') + INTK.curva(K, P, x => a * x ** n, 'la gr')
        + K.t(8, 16, `f(x) = ${mono(p.k, p.r)}`, 's tg', 'start') + K.t(332, 16, `F(x) = ${mono(a, n)}`, 's ta', 'end');
      return h + K.f(f, INTK.curva(K, P, x => da * x ** dn, 'lf gr d') + K.t(332, 34, `F′(x) = ${mono(da, dn)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$F(x) = ${monoT(v.a, v.n)}$, $F'(x) = ${monoT(v.a * v.n, Math.max(0, v.n - 1))}$`,
    aviso(v, p) {
      if (v.n === p.r - 1 && v.a === p.k * p.r) return `Eso es derivar f, no integrarla: al integrar el exponente sube a ${p.r + 1}.`;
      if (v.n === p.r + 1 && v.a === p.k) return `El exponente ya sube, pero falta dividir: al derivar ${mono(p.k, p.r + 1)} el ${p.r + 1} baja y multiplica.`;
      if (v.n !== p.r + 1) return `Al derivar xⁿ el exponente baja uno; para que F′ tenga exponente ${p.r}, F tiene que tener uno más.`;
      return `El exponente está bien. Al derivar ${mono(v.a, v.n)} sale ${mono(v.a * v.n, v.n - 1)}: el coeficiente tiene que dar ${p.k}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- rótulos: integrando y su primitiva
  // Cada renglón es una integral; se le arrastra su primitiva. Al comprobar sale la derivada que lo confirma.
  //   params { filas, metas, fichas, deriva, mira, trampas, ok }
  const yT = i => 30 + i * 52;
  const avisoRot = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  XG.rotula('tabla-de-primitivas', {
    slots: p => p.filas.map((_, i) => ({ x: 258, y: yT(i), w: 144, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => yT(p.filas.length - 1) + 30,
    texto: p => p.filas.map((r, i) => `${r} = ${p.metas[i]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(8, yT(i) + 3, `${r} =`, '', 'start') + K.f(f, K.t(8, yT(i) + 21, p.deriva[i], 's to', 'start'))).join(''),
    aviso: avisoRot,
    bien: p => p.ok,
  });

  // Simplificar antes de integrar: cada integrando se multiplica, se divide o se desarrolla primero.
  //   params { filas, simple, metas, fichas, mira, trampas, ok }
  const yS = i => 52 + i * 76;
  XG.rotula('simplifica-y-primitiva', {
    slots: p => p.filas.map((_, i) => ({ x: 222, y: yS(i), w: 212, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => yS(p.filas.length - 1) + 24,
    texto: p => p.filas.map((r, i) => `${r} = ${p.metas[i]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(8, yS(i) - 26, r, '', 'start') + K.t(108, yS(i) + 5, 'primitiva:', 's tm', 'end')
      + K.f(f, K.t(332, yS(i) - 26, p.simple[i], 's to', 'end')) + (i ? K.l(8, yS(i) - 44, 332, yS(i) - 44, 'ls') : '')).join(''),
    aviso: avisoRot,
    bien: p => p.ok,
  });

  // ----------------------------------------------------- dos respuestas que se ven distintas y son de la misma familia
  // sen²x y −cos²x son primitivas de 2·sen x·cos x. Se sube o se baja −cos²x + C hasta que se encime con sen²x.  v { c }
  //   params { c0, mira, cero, ok }
  const P6 = INTK.plano({ x0: 0, x1: 6.3, y0: -3, y1: 2.5 }, { x: 30, y: 40, w: 296, h: 190 });
  const PIS = ['0', 'π/2', 'π', '3π/2', '2π'];
  const A6 = x => Math.sin(x) ** 2, B6 = (x, c) => -(Math.cos(x) ** 2) + c;
  XG.figura('dos-respuestas-una-familia', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: -2, max: 2, paso: 0.5, en: v => [P6.X(Math.PI), P6.Y(B6(Math.PI, v.c))], de: (x, y) => P6.y(y) + 1 }],
    ok: v => v.c === 1,
    sol: () => ({ c: 1 }),
    texto: () => '$C = 1$: $-\\cos^2 x + 1 = \\operatorname{sen}^2 x$',
    alto: () => 250, pie: 'Arrastra la curva −cos²x + C arriba o abajo.',
    dib(v, K, p, f) {
      const c = Math.round(v.c * 2) / 2;
      let h = INTK.ejes(K, P6, { dx: Math.PI / 2, dy: 1, rotx: x => PIS[Math.round(x / (Math.PI / 2))] || '' })
        + INTK.curva(K, P6, A6, 'lg gr') + INTK.curva(K, P6, x => B6(x, c), 'la gr')
        + K.t(8, 14, 'primera: sen²x', 's tg', 'start') + K.t(332, 14, `segunda: −cos²x ${c < 0 ? '−' : '+'} ${N(Math.abs(c))}`, 's ta', 'end');
      const bien = c === 1;
      return h + K.f(f, [Math.PI / 2, 3 * Math.PI / 2, 2.4].map(x => {
        const ya = A6(x), yb = B6(x, c);
        return Math.abs(ya - yb) < 0.05 ? K.c(P6.X(x), P6.Y(ya), 5, 'fo') : K.ar(P6.X(x), P6.Y(Math.max(P6.y0, yb)), P6.X(x), P6.Y(ya), 'lf');
      }).join('') + K.t(332, 32, bien ? 'se enciman: difieren en una constante' : `sen²x − (−cos²x + C) = ${N(1 - c)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$-\\cos^2 x + (${v.c})$`,
    aviso: (v, p) => (v.c === 0 ? p.cero : `${p.mira} Con C = ${N(v.c)} todavía no se enciman.`),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------- en movimiento: un carrito que recorre la gráfica de F = k·g(x)
  // Se fija k y al soltar el carrito recorre F; su pendiente (flecha) se compara en cada punto con f (flecha punteada).
  //   tiro { q, g: 'pot3' | 'ln' | 'at', r }   (f = r·g′, así que la meta es k = r)
  const FORMAS = {
    pot3: { F: x => x ** 3, d: x => 3 * x * x, B: { x0: 0, x1: 1.5, y0: 0, y1: 28 }, dx: 0.5, dy: 7,
      Ft: k => `${k}x³`, dt: k => `${3 * k}x²`, FT: k => `${k}x^3`, dT: k => `${3 * k}x^2` },
    ln: { F: Math.log, d: x => 1 / x, B: { x0: 0.5, x1: 3, y0: -6, y1: 9 }, dx: 0.5, dy: 3,
      Ft: k => `${k} ln x`, dt: k => `${k}/x`, FT: k => `${k}\\ln x`, dT: k => `\\tfrac{${k}}{x}` },
    at: { F: Math.atan, d: x => 1 / (1 + x * x), B: { x0: 0, x1: 3, y0: 0, y1: 10 }, dx: 1, dy: 2,
      Ft: k => `${k} arctan x`, dt: k => `${k}/(1 + x²)`, FT: k => `${k}\\arctan x`, dT: k => `\\tfrac{${k}}{1 + x^2}` },
  };
  const CAJA7 = { x: 40, y: 34, w: 280, h: 128 };
  XG.tiros('carrito-sobre-primitiva', {
    perilla: () => ({ et: 'k, el coeficiente de F', min: 0, max: 8, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1700, pie: 'Fija k y suelta el carrito.',
    dib(t, v, K, p, f) {
      const S = FORMAS[t.g], P = INTK.plano(S.B, CAJA7);
      let h = INTK.ejes(K, P, { dx: S.dx, dy: S.dy }) + K.t(8, 16, `f(x) = ${S.dt(t.r)}`, 's tg', 'start');
      if (v == null) return h;
      const x = S.B.x0 + (S.B.x1 - S.B.x0) * Math.max(0.001, f), y = v * S.F(x), bien = v === t.r;
      h += K.t(332, 16, `F(x) = ${S.Ft(v)}`, 's ta', 'end') + INTK.curva(K, P, z => v * S.F(z), f >= 1 ? (bien ? 'lo gr' : 'lf gr') : 'la gr', S.B.x0, x);
      if (dentro(P, y)) h += tangente(K, P, x, y, t.r * S.d(x), 'lm d', 52) + tangente(K, P, x, y, v * S.d(x), 'la gr', 52) + K.c(P.X(x), P.Y(y), 7, 'fA');
      return h + K.f(f * 3 - 2, K.t(332, 180, `F′(x) = ${S.dt(v)} ${bien ? '= f(x) ✓' : '≠ f(x) ✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const S = FORMAS[t.g]; return `Con k = ${v}, F′(x) = ${S.dt(v)}: ${v < t.r ? 'se queda corta' : 'se pasa'} frente a f(x) = ${S.dt(t.r)}.`; },
    cuenta: t => { const S = FORMAS[t.g]; return `$F(x) = ${S.FT(t.r)} \\;\\Rightarrow\\; F'(x) = ${S.dT(t.r)} = f(x)$`; },
  });
})();
;
//#archivo js/games/int-escena-6.js
// Cálculo Integral · juegos de la lección int-6 «Condiciones iniciales y movimiento» (spec 2026-12-07-curso-calculo-integral).
// Una ecuación dy/dx = f(x) tiene toda una familia de soluciones F + C; una condición inicial escoge la copia que pasa por un
// punto. En el movimiento rectilíneo se integra dos veces, a → v → s, y cada integral trae su constante: la velocidad y la
// posición de partida. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con el kit INTK y las piezas XPK.
(() => {
  const N = INTK.num;
  const SUP = { 2: '²', 3: '³' };
  const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  // Polinomio en Unicode: cs[i] es el coeficiente de x^i («x³ − x² + 2x + 2»).
  const poly = (cs, x = 'x') => {
    let s = '';
    for (let i = cs.length - 1; i >= 0; i--) {
      const a = cs[i];
      if (!a) continue;
      const m = Math.abs(a), t = i === 0 ? N(m) : `${m === 1 ? '' : N(m)}${x}${i > 1 ? SUP[i] : ''}`;
      s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`;
    }
    return s || '0';
  };
  // El mismo polinomio en TeX.
  const polyT = (cs, x = 'x') => poly(cs, x).replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3');
  const ev = (cs, x) => cs.reduce((a, c, i) => a + c * x ** i, 0);
  // Primitiva sin constante: los coeficientes de F con F' = f.
  const prim = cs => [0, ...cs.map((c, i) => c / (i + 1))];

  // ------------------------------------------------------------------------- la familia F + C y la copia que pasa por P
  // Se arrastra la curva por su corte con el eje y (el valor de C) hasta la que pasa por el punto P.  v { C }
  //   params { d: coeficientes de dy/dx, P: [x0, y0], B: { x0, x1, y0, y1 }, C0, mira, trampa (C igual a la y del punto), ok }
  const plF = p => INTK.plano(p.B, { x: 34, y: 42, w: 290, h: 182 });
  const cSol = p => p.P[1] - ev(prim(p.d), p.P[0]);
  XG.figura('inicial-sube-familia', {
    ini: p => ({ C: p.C0 }),
    manijas: p => { const P = plF(p); return [{ k: 'C', min: p.B.y0, max: p.B.y1, paso: 1, rot: () => 'C', en: v => [P.X(0), P.Y(v.C)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.C === cSol(p),
    sol: p => ({ C: cSol(p) }),
    texto: p => `$C = ${cSol(p)}$: $y = ${polyT([cSol(p), ...prim(p.d).slice(1)])}$`,
    alto: () => 240, pie: 'Arrastra la curva por el punto C del eje y.',
    dib(v, K, p, f) {
      const P = plF(p), F = prim(p.d), C = Math.round(v.C), [x0, y0] = p.P, g = c => x => ev(F, x) + c;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 });
      for (const k of [-6, -3, 3, 6]) h += INTK.curva(K, P, g(C + k), 'ls');
      h += INTK.curva(K, P, g(C), 'la gr') + K.t(8, 14, `dy/dx = ${poly(p.d)}`, 's tg', 'start') + K.t(332, 14, `y = ${poly(F)} + C`, 's ta', 'end')
        + K.c(P.X(x0), P.Y(y0), 5, 'fk') + K.t(P.X(x0) + 9, P.Y(y0) - 8, `P(${N(x0)}, ${N(y0)})`, 's', 'start');
      const yv = ev(F, x0) + C, bien = yv === y0;
      return h + K.f(f, INTK.curva(K, P, g(cSol(p)), 'lo gr')
        + K.t(8, 32, `y(${N(x0)}) = ${N(ev(F, x0))} + ${N(C)} = ${N(yv)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const F = prim(p.d), x0 = p.P[0]; return `$y(${x0}) = F(${x0}) + C = ${N(ev(F, x0)).replace('−', '-')} + (${v.C}) = ${N(ev(F, x0) + v.C).replace('−', '-')}$; debe dar $${p.P[1]}$`; },
    aviso: (v, p) => (v.C === p.P[1] ? p.trampa : `${p.mira} Con C = ${N(v.C)}, en x = ${N(p.P[0])} la curva pasa por y = ${N(ev(prim(p.d), p.P[0]) + v.C)}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- un tanque: el caudal se integra y se suma lo que había
  // El caudal Q(t) = a·t + b entra a un tanque que ya tenía V0. Se arrastra el nivel hasta lo que hay en t = T.  v { V }
  //   params { Q: [b, a], V0, T, max, paso, u, ut, mira, ok }   (Q en coeficientes: Q(t) = b + a·t)
  const TQ = { x0: 40, x1: 130, top: 34, base: 214 };
  const vSol = p => p.V0 + ev(prim(p.Q), p.T);
  const esc = p => (TQ.base - TQ.top) / p.max;
  const plQ = p => { const qm = Math.ceil(ev(p.Q, p.T + 1) / 2) * 2; return INTK.plano({ x0: 0, x1: p.T + 1, y0: 0, y1: qm }, { x: 196, y: 50, w: 128, h: 134 }); };
  XG.figura('tanque-condicion-inicial', {
    ini: p => ({ V: p.V0 }),
    manijas: p => [{ k: 'V', min: 0, max: p.max, paso: p.paso, rot: () => '≡', en: v => [TQ.x1 + 12, TQ.base - v.V * esc(p)], de: (x, y) => (TQ.base - y) / esc(p) }],
    ok: (v, p) => v.V === vSol(p),
    sol: p => ({ V: vSol(p) }),
    texto: p => `$V(${p.T}) = ${vSol(p)}$ ${p.u}`,
    alto: () => 244, pie: 'Arrastra el nivel del agua.',
    dib(v, K, p, f) {
      const s = esc(p), V = v.V, P = plQ(p), sol = vSol(p);
      let h = K.r(TQ.x0, TQ.top, TQ.x1 - TQ.x0, TQ.base - TQ.top, 'fn', 4)
        + K.r(TQ.x0, TQ.base - V * s, TQ.x1 - TQ.x0, V * s, 'fa', 0)
        + K.l(TQ.x0, TQ.base - p.V0 * s, TQ.x1, TQ.base - p.V0 * s, 'lm d') + K.t(TQ.x0 - 4, TQ.base - p.V0 * s + 4, `${N(p.V0)}`, 's tm', 'end')
        + K.t(TQ.x0 - 4, TQ.top + 4, `${N(p.max)}`, 's tm', 'end') + K.t(TQ.x0 - 4, TQ.base + 4, '0', 's tm', 'end')
        + K.t((TQ.x0 + TQ.x1) / 2, TQ.top - 8, `nivel: ${N(V)} ${p.u}`, 's ta')
        + K.t(332, 14, `Q(t) = ${poly(p.Q, 't')} ${p.u}/${p.ut}`, 's tg', 'end') + K.t(332, 32, `V(0) = ${N(p.V0)} ${p.u}`, 's tm', 'end');
      h += INTK.ejes(K, P, { dx: 1, dy: Math.max(2, Math.round(P.y1 / 4 / 2) * 2), etx: 't', ety: 'Q' }) + INTK.curva(K, P, t => ev(p.Q, t), 'lg gr');
      return h + K.f(f, INTK.area(K, P, t => ev(p.Q, t), 0, p.T, 'fa') + K.l(TQ.x0, TQ.base - sol * s, TQ.x1, TQ.base - sol * s, 'lo gr')
        + K.t(260, 218, `entra ∫₀${sup(p.T)} Q dt = ${N(sol - p.V0)} ${p.u}`, 's ta')
        + K.t(260, 236, `V(${p.T}) = ${N(p.V0)} + ${N(sol - p.V0)} = ${N(sol)}`, `s ${V === sol ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$V(t) = ${polyT(prim(p.Q), 't')} + C$ y $V(0) = ${p.V0}$, así que $V(${p.T}) = ${vSol(p)}$; tu nivel: $${v.V}$`,
    aviso: (v, p) => {
      const sol = vSol(p);
      if (v.V === sol - p.V0) return `Esa es solo el agua que entró. Falta la condición inicial: ya había ${N(p.V0)} ${p.u} en t = 0.`;
      if (v.V === ev(p.Q, p.T) * p.T) return `Multiplicaste el caudal de t = ${p.T} por el tiempo, pero el caudal cambia: hay que integrarlo.`;
      return `${p.mira} Con ${N(v.V)} ${p.u} el nivel ${v.V > sol ? 'sobra' : 'falta'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- f'' con dos condiciones: dos constantes, dos fichas
  // La segunda derivada y dos condiciones; se arrastra la primera derivada y la función a sus renglones.
  //   params { dato: [renglón, renglón], et: [rótulo de cada lugar], metas, fichas, cuenta: [lo que sale al comprobar], mira, trampas, ok }
  const yD = i => 98 + i * 72;
  XG.rotula('inicial-dos-constantes', {
    slots: () => [0, 1].map(i => ({ x: 246, y: yD(i), w: 172, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => p.metas.map((m, i) => `${p.et[i]} ${m}`).join('; ').replace(/′/g, "'"),
    fondo: (K, p, f) => p.dato.map((d, k) => K.t(8, 18 + k * 22, d, k ? 's tg' : 'ta', 'start')).join('')
      + p.et.map((e, i) => K.t(152, yD(i) + 5, e, 'ta', 'end') + K.f(f, K.t(160, yD(i) + 34, p.cuenta[i], 's to', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- frenar justo en la raya: a → v → s
  // Un carro frena con desaceleración a constante; se fija su velocidad inicial (la punta de la recta v(t) en t = 0) para que
  // se detenga justo en la raya, a D metros. Al comprobar se ve el área bajo v (la distancia) y el carro corre.  v { v0 }
  //   params { a, D, vmax, paso, v0, mira, ok }
  const plV = p => INTK.plano({ x0: 0, x1: 8, y0: 0, y1: p.vmax }, { x: 40, y: 84, w: 280, h: 128 });
  const RD = { x0: 30, x1: 320, y: 46, m: 60 };
  const rx = s => RD.x0 + Math.min(s, RD.m + 3) * (RD.x1 - RD.x0) / RD.m;
  const v0Sol = p => Math.sqrt(2 * p.a * p.D);
  XG.figura('frena-en-la-raya', {
    ini: p => ({ v0: p.v0 }),
    manijas: p => { const P = plV(p); return [{ k: 'v0', min: 0, max: p.vmax, paso: p.paso, rot: () => 'v₀', en: v => [P.X(0), P.Y(v.v0)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.v0 === v0Sol(p),
    sol: p => ({ v0: v0Sol(p) }),
    texto: p => `$v_0 = ${v0Sol(p)}$ m/s`,
    alto: () => 246, pie: 'Arrastra la velocidad inicial, la punta de la recta.',
    dib(v, K, p, f) {
      const P = plV(p), v0 = v.v0, tp = v0 / p.a, s = v0 * v0 / (2 * p.a), bien = Math.abs(s - p.D) < 1e-9;
      let h = K.l(RD.x0, RD.y + 12, RD.x1, RD.y + 12, 'lm') + K.l(rx(p.D), RD.y - 14, rx(p.D), RD.y + 12, 'lo gr') + K.t(rx(p.D), RD.y + 26, `${N(p.D)} m`, 's to')
        + K.t(8, 14, `a = −${N(p.a)} m/s²`, 's tg', 'start') + K.t(332, 14, `v(t) = v₀ − ${N(p.a)}t`, 's ta', 'end');
      const cx = rx(s * f);
      h += K.r(cx - 22, RD.y - 6, 22, 14, 'fa', 4) + K.c(cx - 17, RD.y + 9, 3, 'fk') + K.c(cx - 5, RD.y + 9, 3, 'fk');
      h += INTK.ejes(K, P, { dx: 1, dy: Math.max(2, p.vmax / 5), etx: 't', ety: 'v' });
      if (v0 > 0) h += K.f(f, K.p([[P.X(0), P.Y(0)], [P.X(0), P.Y(v0)], [P.X(Math.min(tp, 8)), P.Y(v0 - p.a * Math.min(tp, 8))], [P.X(Math.min(tp, 8)), P.Y(0)]], 'fa'))
        + K.l(P.X(0), P.Y(v0), P.X(Math.min(tp, 8)), P.Y(v0 - p.a * Math.min(tp, 8)), 'la gr');
      return h + K.f(f, K.t(250, 104, `s = ∫ v dt = ${N(s)} m`, `s ${bien ? 'to' : 'tf'}`) + K.t(250, 122, `se detiene en t = ${N(tp)} s`, 's tm'));
    },
    lee: (v, p) => `$s(t) = ${v.v0}t - ${N(p.a / 2)}t^2$; se detiene en $t = ${N(v.v0 / p.a)}$ s y recorre $${N(v.v0 * v.v0 / (2 * p.a))}$ m`,
    aviso: (v, p) => {
      const s = v.v0 * v.v0 / (2 * p.a);
      if (!v.v0) return 'Con velocidad cero el carro ni arranca: no llega a la raya.';
      return `${p.mira} Con v₀ = ${N(v.v0)} m/s frena en ${N(s)} m: ${s > p.D ? 'se pasa de la raya' : 'se detiene antes de la raya'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- la cima de un lanzamiento vertical
  // Se arrastra un punto del plano (t, s) hasta la cima: v(t) = v0 − g·t = 0 y s = s0 + v0·t − g·t²/2.  v { t, s }
  //   params { s0, v0, g, tmax, smax, ds, ini: [t, s], mira, ok }
  const plC = p => INTK.plano({ x0: 0, x1: p.tmax, y0: 0, y1: p.smax }, { x: 40, y: 40, w: 280, h: 176 });
  const sT = (p, t) => p.s0 + p.v0 * t - p.g * t * t / 2;
  const cima = p => ({ t: p.v0 / p.g, s: p.s0 + p.v0 * p.v0 / (2 * p.g) });
  XG.figura('cima-del-lanzamiento', {
    ini: p => ({ t: p.ini[0], s: p.ini[1] }),
    manijas: p => { const P = plC(p); return [{ k: ['t', 's'], min: [0, 0], max: [p.tmax, p.smax], paso: [0.5, p.ds], en: v => [P.X(v.t), P.Y(v.s)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => { const c = cima(p); return v.t === c.t && v.s === c.s; },
    sol: p => cima(p),
    texto: p => { const c = cima(p); return `$t = ${c.t}$ s y $s = ${c.s}$ m`; },
    alto: () => 246, pie: 'Arrastra el punto a la cima del vuelo.',
    dib(v, K, p, f) {
      const P = plC(p), c = cima(p), bien = v.t === c.t && v.s === c.s, fin = (p.v0 + Math.sqrt(p.v0 ** 2 + 2 * p.g * p.s0)) / p.g;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.ds * 2, etx: 't', ety: 's' })
        + K.t(332, 14, `s(0) = ${N(p.s0)} m · v(0) = ${N(p.v0)} m/s · g = ${N(p.g)}`, 's tg', 'end')
        + K.c(P.X(0), P.Y(p.s0), 5, 'fk');
      h += K.f(f, INTK.curva(K, P, t => sT(p, t), 'la gr', 0, Math.min(fin, p.tmax))
        + K.l(P.X(c.t) - 40, P.Y(c.s), P.X(c.t) + 40, P.Y(c.s), 'lo d') + K.c(P.X(c.t), P.Y(c.s), 6, 'fo')
        + K.t(P.X(c.t), P.Y(c.s) - 12, `v = 0 en t = ${N(c.t)}`, 's to')
        + K.t(332, 32, `s(${N(v.t)}) = ${N(sT(p, v.t))} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$v(t) = ${p.v0} - ${N(p.g)}t$, $s(t) = ${p.s0} + ${p.v0}t - ${N(p.g / 2)}t^2$; en $t = ${v.t}$: $s = ${N(sT(p, v.t)).replace('−', '-')}$ m`,
    aviso: (v, p) => {
      const c = cima(p);
      if (v.t === c.t && v.s === c.s - p.s0) return `Olvidaste la altura de partida: al integrar v aparece la constante s(0) = ${N(p.s0)} m.`;
      if (v.t === c.t && v.s === p.s0 + p.v0 * c.t) return 'Falta restar g·t²/2: la gravedad frena la pelota todo el tiempo, no solo al final.';
      if (v.t === 2 * c.t) return `En t = ${N(v.t)} la pelota vuelve a la altura de partida. La cima está a la mitad, donde v = 0.`;
      if (v.t === c.t) return 'El instante está bien, porque ahí v = 0; revisa la altura con s(t).';
      if (v.s === c.s) return 'La altura está bien, pero la cima llega cuando la velocidad se vuelve cero.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- ¿cuándo toca el suelo? la raíz que tiene sentido
  // s(t) = s0 + v0·t − g·t²/2 = 0 tiene dos raíces; se arrastra el instante por el eje t hasta la que sirve.  v { t }
  //   params { s0, v0, g, ini, mira, ok }
  const raices = p => { const r = Math.sqrt(p.v0 ** 2 + 2 * p.g * p.s0); return [(p.v0 - r) / p.g, (p.v0 + r) / p.g]; };
  const plS = p => { const y1 = Math.ceil(cima(p).s / 10) * 10 + 10; return INTK.plano({ x0: -3, x1: 7, y0: -y1 / 2, y1 }, { x: 20, y: 30, w: 300, h: 180 }); };
  XG.figura('caida-raiz-positiva', {
    ini: p => ({ t: p.ini }),
    manijas: p => { const P = plS(p); return [{ k: 't', min: -3, max: 7, paso: 0.5, rot: () => 't', en: v => [P.X(v.t), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.t === raices(p)[1],
    sol: p => ({ t: raices(p)[1] }),
    texto: p => `$t = ${raices(p)[1]}$ s`,
    alto: () => 240, pie: 'Arrastra la t por el eje del tiempo.',
    dib(v, K, p, f) {
      const P = plS(p), [r1, r2] = raices(p), s = sT(p, v.t), bien = v.t === r2;
      let h = INTK.ejes(K, P, { dx: 1, dy: P.y1 / 3, etx: 't', ety: 's' })
        + K.t(332, 14, `a = −${N(p.g)} · v(0) = ${N(p.v0)} m/s · s(0) = ${N(p.s0)} m`, 's tg', 'end')
        + K.c(P.X(0), P.Y(p.s0), 5, 'fk') + K.t(P.X(0) + 8, P.Y(p.s0) - 6, 'sale', 's', 'start');
      h += K.f(f, INTK.curva(K, P, t => sT(p, t), 'lm d', -3, 0) + INTK.curva(K, P, t => sT(p, t), 'la gr', 0, 7)
        + K.c(P.X(r2), P.Y(0), 6, 'fo') + K.c(P.X(r1), P.Y(0), 6, 'ff')
        + K.t(P.X(r1), P.Y(0) + 30, `t = ${N(r1)} ✗ antes de lanzar`, 's tf', r1 < -1 ? 'start' : 'middle')
        + K.t(P.X(r2), P.Y(0) - 12, `t = ${N(r2)}`, 's to')
        + K.t(332, 232, `s(${N(v.t)}) = ${N(s)} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$s(t) = ${p.s0}${p.v0 ? ` + ${p.v0}t` : ''} - ${N(p.g / 2)}t^2$; en $t = ${v.t}$: $s = ${N(sT(p, v.t)).replace('−', '-')}$ m`,
    aviso: (v, p) => {
      const [r1] = raices(p), s = sT(p, v.t);
      if (v.t === r1) return 'Esa raíz es negativa: sería un instante antes del lanzamiento. Cumple la ecuación, pero no el problema: se descarta.';
      if (p.v0 > 0 && v.t === p.v0 / p.g) return 'En ese instante la velocidad es cero: es la cima, no el suelo. El suelo es donde s(t) = 0.';
      if (v.t < 0) return 'Antes de t = 0 la piedra aún no se ha lanzado: el instante que sirve es positivo.';
      return `${p.mira} En t = ${N(v.t)} la piedra ${s > 0 ? `aún está a ${N(s)} m del suelo` : 'ya habría atravesado el suelo'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- en movimiento: lanzar hasta la cornisa justa
  // Se fija la velocidad inicial y al soltar la pelota sube desde s0 hasta su cima s0 + v0²/(2g); debe quedar justo en h.
  //   tiro { q, s0, h, g, r (la v0 que sirve), max, que }
  const Yc = (t, s) => 186 - s * 160 / (t.h * 1.3);
  XG.tiros('lanza-a-la-cornisa', {
    perilla: t => ({ et: 'v₀, velocidad inicial (m/s)', min: 0, max: t.max, cara: v => v, lee: v => `${v} m/s` }),
    meta: t => t.r, alto: 200, ms: 1600, pie: 'Fija la velocidad inicial y suelta.',
    dib(t, v, K, p, f) {
      let h = K.l(20, 186, 320, 186, 'lm') + K.t(330, 196, `g = ${N(t.g)} m/s²`, 's tm', 'end');
      if (t.s0 > 0) h += K.r(150, Yc(t, t.s0), 70, 186 - Yc(t, t.s0), 'fn', 2) + K.t(146, Yc(t, t.s0) + 4, `${N(t.s0)} m`, 's tm', 'end');
      h += K.l(110, Yc(t, t.h), 250, Yc(t, t.h), 'lo gr') + K.t(254, Yc(t, t.h) + 4, `${t.que}: ${N(t.h)} m`, 's to', 'start');
      if (v == null) return h + K.c(185, Yc(t, t.s0) - 7, 7, 'fA');
      const tau = f * v / t.g, s = t.s0 + v * tau - t.g * tau * tau / 2, top = t.s0 + v * v / (2 * t.g), bien = v === t.r;
      h += K.l(185, Yc(t, t.s0) - 7, 185, Yc(t, s) - 7, 'lm d') + K.c(185, Yc(t, s) - 7, 7, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
      return h + K.f(f * 3 - 2, K.t(20, 20, `cima: ${N(top)} m`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => { const top = t.s0 + v * v / (2 * t.g); return `Con v₀ = ${v} m/s sube hasta ${N(top)} m: ${top > t.h ? 'se pasa de' : 'no llega a'} los ${N(t.h)} m.`; },
    cuenta: t => `$v_0^2 = 2 \\cdot ${N(t.g)} \\cdot ${t.s0 ? `(${t.h} - ${t.s0})` : t.h} = ${N(t.r * t.r)} \\;\\Rightarrow\\; v_0 = ${t.r}$ m/s`,
  });
})();
;
//#archivo js/games/int-escena-7.js
// Cálculo Integral · juegos de la lección int-7 «La función área» (spec 2026-12-07-curso-calculo-integral). La función
// g(x) = ∫ₐˣ f(t) dt acumula el área bajo f: sube donde f > 0, tiene su cumbre donde f pasa de positiva a negativa, se curva hacia
// arriba donde f crece, su derivada es f y, con límites que se mueven, entra la regla de la cadena. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  // f lineal a trozos por sus puntos [[t, f(t)], …] (fuera de ellos se queda en el último valor).
  const lin = pts => t => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (t - a) / (b - a); }
    return pts.at(-1)[1];
  };
  // ∫ₐᵇ f exacta para f lineal a trozos: trapecios entre los quiebres.
  const integ = (pts, a, b) => {
    if (b < a) return -integ(pts, b, a);
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b];
    let s = 0;
    for (let i = 1; i < xs.length; i++) s += (f(xs[i - 1]) + f(xs[i])) / 2 * (xs[i] - xs[i - 1]);
    return Math.round(s * 1e6) / 1e6;
  };
  const N = (v, d = 3) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  const P_ = v => (v < 0 ? `(${T(v)})` : T(v));                  // con paréntesis si es negativo
  // Área con signo: lo de arriba del eje con `pos`, lo de abajo con `neg` (se parte en los quiebres y en los cruces con el eje).
  function areaSigno(K, P, pts, a, b, pos = 'fa', neg = 'ff') {
    if (!(b > a)) return '';
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b], cortes = [a];
    for (let i = 1; i < xs.length; i++) {
      const u = xs[i - 1], w = xs[i], fu = f(u), fw = f(w);
      if (fu * fw < 0) cortes.push(u + (w - u) * fu / (fu - fw));
      cortes.push(w);
    }
    let h = '';
    for (let i = 1; i < cortes.length; i++) {
      const u = cortes[i - 1], w = cortes[i];
      if (w - u < 1e-9) continue;
      h += INTK.area(K, P, f, u, w, f((u + w) / 2) >= 0 ? pos : neg, () => 0, 12);
    }
    return h;
  }
  // Recta por (c, yc) con pendiente m, recortada al cuadro del plano y a ±w de c: [xa, xb] o null.
  const trozoRecta = (P, c, yc, m, w) => {
    let xa = Math.max(P.x0, c - w), xb = Math.min(P.x1, c + w);
    if (m !== 0) { const q = [(P.y0 - yc) / m + c, (P.y1 - yc) / m + c].sort((u, v) => u - v); xa = Math.max(xa, q[0]); xb = Math.min(xb, q[1]); }
    return xb > xa ? [xa, xb] : null;
  };
  const recta = (K, P, c, yc, m, w, cls) => { const s = trozoRecta(P, c, yc, m, w); return s ? K.l(P.X(s[0]), P.Y(yc + m * (s[0] - c)), P.X(s[1]), P.Y(yc + m * (s[1] - c)), cls) : ''; };
  const rango = (pts, a, b, n = 80) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= n; i++) { const g = integ(pts, a, a + (b - a) * i / n); lo = Math.min(lo, g); hi = Math.max(hi, g); } return [lo, hi]; };

  // ------------------------------------------------------------------------------- el área barrida: dónde llega g a un valor
  // Se arrastra x por el eje; el área de a a x se pinta en vivo (se pueden contar los cuadritos). Al comprobar sale g(x).
  //   params { pts, a, T: valor pedido, x0, x1, ini, sol, trampa (x donde f(x) = T), mira: [falta área, sobra área], ok }
  const B1 = { x0: 0, x1: 6.5, y0: 0, y1: 6.5 }, C1 = { x: 34, y: 26, w: 280, h: 190 };
  XG.figura('acumula-cuadritos', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = INTK.plano(B1, C1); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$: $g(${p.sol}) = \\int_{${p.a}}^{${p.sol}} f(t)\\,dt = ${p.T}$`,
    alto: () => 250, pie: 'Arrastra x por el eje: el área desde a se pinta sola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), F = lin(p.pts), g = integ(p.pts, p.a, v.x), bien = Math.abs(g - p.T) < 1e-9;
      return INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true, etx: 't', ety: 'f' }) + INTK.area(K, P, F, p.a, v.x, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.l(P.X(p.a), P.Y(0), P.X(p.a), P.Y(F(p.a)) - 18, 'lm d') + K.t(P.X(p.a), P.Y(F(p.a)) - 22, `a = ${N(p.a)}`, 's tm')
        + K.t(8, 16, `meta: g(x) = ${N(p.T)}`, 's ta', 'start')
        + K.f(f, K.t(332, 16, `g(${N(v.x)}) = ${N(g)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
          + K.l(P.X(v.x), P.Y(0), P.X(v.x), P.Y(F(v.x)), 'lo gr'));
    },
    lee: (v, p) => `$g(${v.x}) = \\int_{${p.a}}^{${v.x}} f(t)\\,dt = ${T(integ(p.pts, p.a, v.x))}$`,
    aviso: (v, p) => { const g = integ(p.pts, p.a, v.x); return Math.abs(lin(p.pts)(v.x) - p.T) < 1e-9 ? p.trampa : g < p.T ? p.mira[0] : p.mira[1]; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- la cumbre de la función área
  // Arriba f con el área con signo hasta x (en vivo); abajo, al comprobar, la gráfica de g. Se arrastra x a donde g es máxima.
  //   params { pts, a, x0, x1, ini, sol, fmax (x donde f es máxima), valles: [x donde g es mínima], trampa, valle, final, sube, baja, ok }
  const C2f = { x: 34, y: 14, w: 280, h: 108 }, C2g = { x: 34, y: 150, w: 280, h: 92 };
  const pf2 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C2f);
  const pg2 = p => { const [lo, hi] = rango(p.pts, p.a, p.x1); return INTK.plano({ x0: 0, x1: p.x1, y0: Math.min(0, lo) - 0.6, y1: hi + 0.8 }, C2g); };
  XG.figura('acumula-cumbre', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = pf2(p); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$, donde $f$ pasa de positiva a negativa: $g(${p.sol}) = ${T(integ(p.pts, p.a, p.sol))}$`,
    alto: () => 256, pie: 'Arrastra x: arriba se pinta el área con su signo.',
    dib(v, K, p, f) {
      const P = pf2(p), G = pg2(p), F = lin(p.pts), gx = x => integ(p.pts, p.a, x);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + areaSigno(K, P, p.pts, p.a, v.x) + INTK.curva(K, P, F, 'la gr')
        + INTK.ejes(K, G, { dx: 1, dy: 0, etx: 'x', ety: 'g' });
      h += K.f(1 - f, K.t(G.X(G.x1), G.caja.y + 12, 'g(x) sale al comprobar', 's tm', 'end'));
      const bien = v.x === p.sol;
      return h + K.f(f, INTK.curva(K, G, gx, 'lo gr', G.x0, G.x1) + K.c(G.X(v.x), G.Y(gx(v.x)), 5, bien ? 'fo' : 'fF')
        + K.l(P.X(v.x), P.Y(0), G.X(v.x), G.Y(gx(v.x)), 'lm d') + K.t(332, G.caja.y + 12, `g(${N(v.x)}) = ${N(gx(v.x))}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g(${v.x}) = \\int_{${p.a}}^{${v.x}} f(t)\\,dt = ${T(integ(p.pts, p.a, v.x))}$`,
    aviso: (v, p) => {
      const fx = lin(p.pts)(v.x);
      if (p.valles.includes(v.x)) return p.valle;
      if (v.x === p.fmax) return p.trampa;
      if (v.x === p.x1) return p.final;
      return fx > 1e-9 ? p.sube : fx < -1e-9 ? p.baja : p.final;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- leer g desde la gráfica de f: rótulos por tramo
  // Tres tramos de f; para cada uno se arrastra si g sube o baja (fila 1) y hacia dónde se curva (fila 2).
  //   params { pts, x1, tramos: [[a, b] × 3], metas (6: fila 1 y fila 2), fichas, mira: [fila 1, fila 2], trampas, ok }
  const CX = [62, 170, 278], C3 = { x: 34, y: 12, w: 280, h: 108 };
  const p3 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C3);
  XG.rotula('acumula-lee-grafica', {
    slots: () => [166, 214].flatMap(y => CX.map(x => ({ x, y, w: 96, h: 36 }))),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => p.tramos.map((t, i) => `${'ABC'[i]}: ${p.metas[i]}, ${p.metas[i + 3]}`).join('; '),
    fondo(K, p, f) {
      const P = p3(p), F = lin(p.pts);
      let h = p.tramos.map(([a, b], i) => K.r(P.X(a), C3.y, P.X(b) - P.X(a), C3.h, 'fc', 0) + K.t((P.X(a) + P.X(b)) / 2, C3.y + 12, 'ABC'[i], 's ta')).join('');
      h += INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + INTK.curva(K, P, F, 'la gr');
      h += CX.map((x, i) => K.t(x, 142, `tramo ${'ABC'[i]}`, 's tm')).join('');
      // Al comprobar: la gráfica de g = ∫₀ˣ f, a otra escala vertical, encima de f.
      const [lo, hi] = rango(p.pts, 0, p.x1), G = INTK.plano({ x0: 0, x1: p.x1, y0: lo - (hi - lo) * 0.1, y1: hi + (hi - lo) * 0.25 }, C3);
      return h + K.f(f, INTK.curva(K, G, x => integ(p.pts, 0, x), 'lo gr d') + K.t(G.X(p.x1) - 4, G.Y(integ(p.pts, 0, p.x1)) - 8, 'g', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || `${p.mira[i < 3 ? 0 : 1]} Revisa el tramo ${'ABC'[i % 3]}.`; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------------------- la pendiente de g en c es f(c): g′ = f
  // Arriba f; abajo g = ∫ₐˣ f con su tangente en c, que se inclina con la regla. Al comprobar sale la pendiente buena.
  //   params { pts, a, c, x1, m0, sol, trampa (pendiente = g(c)), mira, ok }
  const C4f = { x: 34, y: 14, w: 280, h: 84 }, C4g = { x: 34, y: 122, w: 280, h: 92 };
  const pf4 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C4f);
  const pg4 = p => { const [lo, hi] = rango(p.pts, p.a, p.x1); return INTK.plano({ x0: 0, x1: p.x1, y0: Math.min(0, lo) - 0.5, y1: hi + 0.6 }, C4g); };
  XG.figura('acumula-pendiente', {
    ini: p => ({ m: p.m0 }),
    manijas: () => [{ k: 'm', min: -3, max: 3, paso: 0.5, et: 'pendiente de la recta tangente a g en c' }],
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$g'(${p.c}) = f(${p.c}) = ${p.sol}$`,
    alto: () => 280,
    dib(v, K, p, f) {
      const P = pf4(p), G = pg4(p), F = lin(p.pts), gx = x => integ(p.pts, p.a, x), gc = gx(p.c), bien = v.m === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + INTK.curva(K, P, F, 'la gr')
        + INTK.ejes(K, G, { dx: 1, dy: 0, etx: 'x', ety: 'g' }) + INTK.curva(K, G, gx, 'lg gr')
        + K.l(P.X(p.c), P.caja.y, P.X(p.c), G.caja.y + G.caja.h, 'lm d') + K.t(P.X(p.c) + 4, G.caja.y + G.caja.h - 4, 'c', 's tm', 'start')
        + K.c(P.X(p.c), P.Y(F(p.c)), 4, 'fk') + recta(K, G, p.c, gc, v.m, 1.6, 'lf gr') + K.c(G.X(p.c), G.Y(gc), 5, 'fk');
      return h + K.f(f, (bien ? '' : recta(K, G, p.c, gc, p.sol, 1.6, 'lo d')) + K.t(332, G.caja.y + 6, `g′(${N(p.c)}) = f(${N(p.c)}) = ${N(p.sol)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g'(${p.c}) = f(${p.c}) = ${p.sol}$; tu pendiente: $${v.m}$`,
    aviso: (v, p) => (Math.abs(v.m - integ(p.pts, p.a, p.c)) < 1e-9 ? p.trampa : p.mira),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ límite de arriba que se mueve: regla de la cadena
  // h(x) = ∫ₐ^{xⁿ} f(t) dt. Se arrastran las dos piezas de h′(x) = f(□)·□. Al comprobar, la franja que gana el área crece
  // n·xⁿ⁻¹ veces más que x.   params { h, fn, n, u (texto de xⁿ), metas: [u, u′], fichas, mira, trampas, ok }
  const C5 = { x: 30, y: 36, w: 280, h: 70 };
  XG.rotula('acumula-cadena-limite', {
    slots: () => [{ x: 182, y: 158, w: 74, h: 38 }, { x: 290, y: 158, w: 74, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 182,
    texto: p => `$h'(x) = \\${p.fn}(x^${p.n}) \\cdot ${p.n}x^${p.n - 1}$`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 2, y0: -0.2, y1: 1.2 }, C5), F = t => Math[p.fn](t), u0 = 1, u1 = 1.1 ** p.n;
      let h = K.t(170, 20, p.h, 's ta') + INTK.ejes(K, P, { dx: 0.5, dy: 0, etx: 't', ety: '' }) + INTK.area(K, P, F, 0, u0, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.t(P.X(0.5), P.Y(F(0.5)) - 8, `${p.fn} t`, 's ta');
      h += K.t(140, 164, `h′(x) = ${p.fn}(`, 'ta', 'end') + K.t(234, 164, ') ·', 'ta');
      return h + K.f(f, INTK.area(K, P, F, u0, u1, 'fo') + K.t(170, 128, `x: 1 → 1.1   ${p.u}: 1 → ${N(u1)}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ dos límites que se mueven: lo que entra y lo que sale
  // G(x) = ∫ₓ^{kx} f(t) dt; la ventana [c, kc] se ve sobre f. Se elige G′(c) con la regla. Al comprobar, la ventana avanza: por la
  // derecha entra una franja k veces más ancha y por la izquierda sale otra.   params { pts, k, c, x1, y0, y1, d0, min, max, sol, trampas, mira, ok }
  const C6 = { x: 34, y: 34, w: 280, h: 140 };
  const p6 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C6);
  XG.figura('acumula-ventana', {
    ini: p => ({ d: p.d0 }),
    manijas: p => [{ k: 'd', min: p.min, max: p.max, paso: 1, et: `G′(${p.c}), el ritmo al que cambia G` }],
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => { const F = lin(p.pts); return `$G'(${p.c}) = ${p.k}f(${p.k * p.c}) - f(${p.c}) = ${p.k} \\cdot ${P_(F(p.k * p.c))} - ${P_(F(p.c))} = ${p.sol}$`; },
    alto: () => 250,
    dib(v, K, p, f) {
      const P = p6(p), F = lin(p.pts), c = p.c, kc = p.k * c, hh = 0.25 * f;
      let h = K.t(8, 16, `G(x) = ∫ f(t) dt, de t = x a t = ${p.k}x`, 's ta', 'start')
        + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + INTK.area(K, P, F, c + hh, kc + p.k * hh, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.l(P.X(c), P.Y(P.y1), P.X(c), P.Y(P.y0), 'lm d') + K.l(P.X(kc), P.Y(P.y1), P.X(kc), P.Y(P.y0), 'lm d')
        + K.t(P.X(c), P.Y(P.y1) - 4, `x = ${c}`, 's tm') + K.t(P.X(kc), P.Y(P.y1) - 4, `${p.k}x = ${kc}`, 's tm');
      const fc = F(c), fk = F(kc), bien = v.d === p.sol;
      return h + K.f(f, INTK.area(K, P, F, c, c + hh, 'ff') + INTK.area(K, P, F, kc, kc + p.k * hh, 'fo')
        + K.t(332, 16, `G′(${c}) = ${p.k}·${N(fk)} − ${N(fc)} = ${N(p.sol)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = lin(p.pts); return `Entra $${p.k} f(${p.k * p.c}) = ${p.k} \\cdot ${P_(F(p.k * p.c))}$, sale $f(${p.c}) = ${T(F(p.c))}$; tu valor: $${v.d}$`; },
    aviso: (v, p) => p.trampas?.[String(v.d)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- en movimiento: el tanque que se llena con el caudal integrado
  // Caudal r(t) en L/min (puede ser negativo: sale agua) y V₀ litros al empezar. Se fija el minuto en que el agua queda en la
  // raya de N litros y al soltar corre el tiempo: el área bajo r se pinta y el tanque sube o baja con ella.
  //   tiro { q, pts, V0, N, T, Tmax, Vmax, otra (aviso si el agua pasa por N en otro momento) }
  const CT = { x: 30, y: 30, w: 176, h: 140 }, TQ = { x: 246, y: 30, w: 76, h: 140 };
  const V = (t, s) => t.V0 + integ(t.pts, 0, s);
  const pr = t => { const ys = t.pts.map(q => q[1]); return INTK.plano({ x0: 0, x1: t.Tmax, y0: Math.min(0, ...ys) - 0.5, y1: Math.max(0, ...ys) + 0.5 }, CT); };
  const yT = (t, v) => TQ.y + TQ.h - v / t.Vmax * TQ.h;
  XG.tiros('acumula-tanque', {
    perilla: t => ({ et: 'minuto en que el agua queda en la raya', min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} min` }),
    meta: t => t.T, alto: 200, ms: 1800, pie: 'Fija el minuto y suelta: el tiempo corre.',
    dib(t, v, K, p, f) {
      const P = pr(t), F = lin(t.pts), s = v == null ? 0 : v * f, Vs = V(t, s);
      let h = INTK.ejes(K, P, { dx: t.Tmax > 6 ? 2 : 1, dy: 2, etx: 't', ety: 'r(t)' }) + K.t(CT.x, 16, 'caudal en L/min', 's tm', 'start');
      h += areaSigno(K, P, t.pts, 0, s) + INTK.curva(K, P, F, 'la gr');
      if (v != null) h += K.l(P.X(s), P.Y(P.y0), P.X(s), P.Y(P.y1), 'lm d');
      h += K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + K.r(TQ.x, yT(t, Vs), TQ.w, TQ.y + TQ.h - yT(t, Vs), 'fa', 2)
        + K.l(TQ.x - 6, yT(t, t.N), TQ.x + TQ.w + 6, yT(t, t.N), 'lo gr') + K.t(TQ.x - 8, yT(t, t.N) + 4, `${t.N} L`, 's to', 'end')
        + K.t(TQ.x + TQ.w / 2, 16, 'tanque', 's tm') + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 16, `${N(Vs, 1)} L`, 's tm');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(CT.x, 194, `t = ${N(s, 1)} min`, 's tm', 'start') + K.f(f * 3 - 2, K.t(CT.x + CT.w, 194, `a los ${v} min: ${N(V(t, v), 1)} L`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const Vv = V(t, v); return Math.abs(Vv - t.N) < 1e-9 ? t.otra : `A los ${v} min el tanque tiene ${N(Vv, 2)} L, ${Vv > t.N ? 'más' : 'menos'} de ${t.N}.`; },
    cuenta: t => `$${t.V0} + \\int_0^{${t.T}} r(t)\\,dt = ${t.V0} + ${P_(integ(t.pts, 0, t.T))} = ${t.N}$`,
  });
})();
;
//#archivo js/games/int-escena-8.js
// Cálculo Integral · juegos de la lección int-8 «Evaluar con primitivas y cambio neto» (spec 2026-12-07-curso-calculo-integral).
// El área bajo f es lo que sube una primitiva F entre a y b; antes de usar la regla se mira que f sea continua; |f| se parte en
// sus raíces; y la integral de una razón de cambio es el cambio neto (costo, posición, masa). Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = INTK.num;
  // Una función es una lista de términos [coeficiente, exponente]: f(x) = Σ c·xᵉ (exponentes ≠ −1).
  const ev = (T, x) => T.reduce((s, [c, e]) => s + c * (e === 0 ? 1 : x ** e), 0);
  const prim = T => T.map(([c, e]) => [c / (e + 1), e + 1]);
  const integ = (T, a, b) => { const F = prim(T); return ev(F, b) - ev(F, a); };
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const igual = (u, w) => Math.abs(u - w) < 1e-6;
  // Número corto para la escena: entero, fracción n/d (d ≤ 12) o decimal.
  const fr = v => {
    for (let d = 1; d <= 12; d++) {
      const n = Math.round(v * d);
      if (Math.abs(v * d - n) < 1e-6) return d === 1 ? N(n, 0) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`;
    }
    return N(v);
  };
  const frT = v => {
    for (let d = 1; d <= 12; d++) {
      const n = Math.round(v * d);
      if (Math.abs(v * d - n) < 1e-6) return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}`;
    }
    return String(Math.round(v * 100) / 100);
  };
  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const ind = (n, m) => String(n).replace('-', '₋').replace(/\d/g, d => m[d]);
  const int = (a, b) => `∫${ind(a, SUB)}${ind(b, SUP)}`;
  // Raíces de f en (a, b) (cambios de signo, refinados por bisección).
  function raices(T, a, b) {
    const out = [], n = 400;
    let x0 = a, y0 = ev(T, a);
    for (let i = 1; i <= n; i++) {
      const x1 = a + (b - a) * i / n, y1 = ev(T, x1);
      if (y0 * y1 < 0 || (y1 === 0 && i < n)) {
        let lo = x0, hi = x1;
        for (let k = 0; k < 60 && y1 !== 0; k++) { const m = (lo + hi) / 2; if (ev(T, lo) * ev(T, m) <= 0) hi = m; else lo = m; }
        const r = y1 === 0 ? x1 : r6((lo + hi) / 2);
        if (!out.some(q => igual(q, r))) out.push(r);
      }
      x0 = x1; y0 = y1;
    }
    return out;
  }
  // ∫ |f| de a a b, partiendo en las raíces.
  const total = (T, a, b) => { const c = [a, ...raices(T, a, b), b]; let s = 0; for (let i = 1; i < c.length; i++) s += Math.abs(integ(T, c[i - 1], c[i])); return s; };

  // ------------------------------------------------------------------- el área bajo f es lo que sube F
  // Dos paneles: f con su área de a a b, y una primitiva F. Junto a x = b se levanta una barra desde la altura F(a); se arrastra
  // su tope hasta que mida el área.  v { k }   params { f, a, b, x1, yf, dyf, yF, dyF, max, ft, Ft, ok }
  const pf = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.yf }, { x: 26, y: 40, w: 124, h: 170 });
  const pF = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.yF }, { x: 196, y: 40, w: 124, h: 170 });
  const area1 = p => integ(p.f, p.a, p.b);
  XG.figura('primitiva-desnivel', {
    ini: () => ({ k: 0 }),
    manijas: p => { const P = pF(p), Fa = ev(prim(p.f), p.a); return [{ k: 'k', min: 0, max: p.max, paso: 1, en: v => [P.X(p.b), P.Y(Fa + v.k)], de: (x, y) => P.y(y) - Fa }]; },
    ok: (v, p) => igual(v.k, area1(p)),
    sol: p => ({ k: r6(area1(p)) }),
    texto: p => `$F(${p.b}) - F(${p.a}) = ${frT(area1(p))}$`,
    alto: () => 250, pie: 'Arrastra el tope de la barra.',
    dib(v, K, p, f) {
      const Pf = pf(p), PF = pF(p), F = prim(p.f), Fa = ev(F, p.a), Fb = ev(F, p.b), A = Fb - Fa, k = v.k, bien = igual(k, A);
      let h = INTK.ejes(K, Pf, { dx: 1, dy: p.dyf, ety: '' }) + INTK.area(K, Pf, x => ev(p.f, x), p.a, p.b, 'fa') + INTK.curva(K, Pf, x => ev(p.f, x), 'la gr')
        + K.t(26, 20, p.ft, 's ta', 'start') + K.t(88, 244, `área de ${p.a} a ${p.b}`, 's tm')
        + INTK.ejes(K, PF, { dx: 1, dy: p.dyF, ety: '', rejilla: true }) + INTK.curva(K, PF, x => ev(F, x), 'lg gr') + K.t(196, 20, p.Ft, 's tg', 'start')
        + K.l(PF.X(p.a), PF.Y(Fa), PF.X(p.b) + 10, PF.Y(Fa), 'lm d') + K.c(PF.X(p.a), PF.Y(Fa), 4, 'fk') + K.c(PF.X(p.b), PF.Y(Fb), 4, 'fk');
      h += K.r(PF.X(p.b) - 6, PF.Y(Fa + k), 12, PF.Y(Fa) - PF.Y(Fa + k), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg', 2);
      return h + K.f(f, K.t(88, 30, `área = ${fr(A)}`, 's ta') + K.t(258, 244, `F(${p.b}) − F(${p.a}) = ${fr(A)}`, `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu barra sube ${N(v.k)} desde $F(${p.a})$; $F(${p.b}) - F(${p.a}) = ${frT(ev(prim(p.f), p.b))} - ${frT(ev(prim(p.f), p.a))}$`,
    aviso(v, p) {
      const F = prim(p.f), Fa = ev(F, p.a), Fb = ev(F, p.b), A = Fb - Fa;
      if (igual(v.k, Fb)) return `La barra empieza en F(${p.a}), no en cero: el área es lo que F sube de ${p.a} a ${p.b}, no la altura de F en ${p.b}.`;
      if (igual(v.k, Fb + Fa)) return `Sumaste F(${p.b}) y F(${p.a}). El área es la diferencia: lo que F sube entre los dos puntos.`;
      if (igual(v.k, ev(p.f, p.b) - ev(p.f, p.a))) return 'Restaste valores de f, el integrando. La regla resta valores de la primitiva F.';
      return v.k > A ? `Tu barra se pasa de la gráfica de F en x = ${p.b}: el tope debe tocarla.` : `Tu barra se queda corta: su tope debe tocar la gráfica de F en x = ${p.b}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- la cuenta F(x) evaluada de a a b
  // Renglones: la primitiva, sus valores en los extremos y la resta. Se arrastra cada ficha a su renglón.
  //   params { q (texto de la escena), et: [rótulo de cada renglón], metas, fichas, subs: [cuenta que sale al comprobar], mira, trampas, ok }
  const yR = i => 62 + i * 50;
  XG.rotula('evalua-corchete', {
    slots: p => p.metas.map((m, i) => ({ x: 262, y: yR(i), w: i ? 84 : 130, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 250,
    fondo: (K, p, f) => K.t(8, 22, p.q, 'ta', 'start') + p.et.map((e, i) => K.t(186, yR(i) + 5, e, '', 'end')
      + K.f(f, K.t(8, yR(i) + 24, p.subs[i], 's tm', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- antes de evaluar: ¿f es continua en [a, b]?
  // f(x) = k/(x − p)² y F(x) = −k/(x − p). Se arrastra b por el eje hasta el mayor entero con el que la regla aún vale; al
  // comprobar sale lo que daría F(b) − F(a).  v { b }   params { k, p, a, bmax, b0, ft, Ft, ok }
  const pA = p => INTK.plano({ x0: 0, x1: p.bmax, y0: 0, y1: 3 }, { x: 26, y: 40, w: 290, h: 150 });
  const fA = p => x => p.k / (x - p.p) ** 2, FA = p => x => -p.k / (x - p.p);
  XG.figura('asintota-frontera', {
    ini: p => ({ b: p.b0 }),
    manijas: p => { const P = pA(p); return [{ k: 'b', min: p.a + 1, max: p.bmax, paso: 1, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.p - 1,
    sol: p => ({ b: p.p - 1 }),
    texto: p => `$b = ${p.p - 1}$: $F(${p.p - 1}) - F(${p.a}) = ${frT(FA(p)(p.p - 1) - FA(p)(p.a))}$`,
    alto: () => 250, pie: 'Arrastra b por el eje.',
    dib(v, K, p, f) {
      const P = pA(p), g = fA(p), b = v.b, ib = Math.round(b);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, ety: '' }) + INTK.area(K, P, g, p.a, Math.min(b, p.p - 0.03), 'fa');
      if (b > p.p + 0.03) h += INTK.area(K, P, g, p.p + 0.03, b, 'fa');
      h += INTK.curva(K, P, g, 'la gr', 0, p.p - 0.01) + INTK.curva(K, P, g, 'la gr', p.p + 0.01, p.bmax)
        + K.t(26, 20, p.ft, 's ta', 'start') + K.t(320, 20, p.Ft, 's tg', 'end');
      if (f <= 0) return h;
      const val = FA(p)(ib) - FA(p)(p.a);
      const dice = ib < p.p ? `F(${ib}) − F(${p.a}) = ${fr(val)}: f es continua en [${p.a}, ${ib}]` : ib === p.p ? `F(${p.p}) no existe: f no está definida en ${p.p}` : `F(${ib}) − F(${p.a}) = ${fr(val)}: negativo con f > 0`;
      return h + K.f(f, K.l(P.X(p.p), P.Y(0), P.X(p.p), P.Y(3), 'lf d') + K.t(170, 236, dice, `s ${ib === p.p - 1 ? 'to' : 'tf'}`));
    },
    lee(v, p) {
      const val = FA(p)(v.b) - FA(p)(p.a);
      if (v.b < p.p) return `$F(${v.b}) - F(${p.a}) = ${frT(val)}$, con $f$ continua en $[${p.a}, ${v.b}]$`;
      if (v.b === p.p) return `$F(${p.p})$ no existe: $f$ no está definida en $x = ${p.p}$`;
      return `$F(${v.b}) - F(${p.a}) = ${frT(val)}$, pero $f$ no es continua en $[${p.a}, ${v.b}]$`;
    },
    aviso(v, p) {
      if (v.b < p.p) return `En [${p.a}, ${v.b}] la regla vale, pero todavía puedes llevar b más lejos sin tocar el problema.`;
      if (v.b === p.p) return `En x = ${p.p} f no está definida: un intervalo que llega ahí ya no sirve para la regla.`;
      return `El intervalo [${p.a}, ${v.b}] contiene x = ${p.p}, donde f no es continua: F(b) − F(a) daría un número negativo con f positiva.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- ∫|f|: partir en las raíces
  // Se arrastran los cortes (uno por raíz) sobre su riel; al comprobar sale |∫| de cada trozo y la suma.
  //   v { c0, c1… }   params { f, a, b, n (cortes), y0, y1, dy, ini: [cortes], ft, ok }
  const pR = p => INTK.plano({ x0: p.a, x1: p.b, y0: p.y0, y1: p.y1 }, { x: 34, y: 34, w: 276, h: 150 });
  const cortes = (v, p) => Array.from({ length: p.n }, (_, i) => v[`c${i}`]);
  const trozos = (v, p) => { const c = [p.a, ...[...cortes(v, p)].sort((x, y) => x - y), p.b]; return c.slice(1).map((x, i) => [c[i], x, Math.abs(integ(p.f, c[i], x))]); };
  const yRiel = i => 212 + 28 * i;
  XG.figura('corte-en-raices', {
    ini: p => Object.fromEntries(p.ini.map((c, i) => [`c${i}`, c])),
    manijas: p => { const P = pR(p); return Array.from({ length: p.n }, (_, i) => ({ k: `c${i}`, min: p.a, max: p.b, paso: 0.5, rot: () => (p.n > 1 ? `c${SUB[i + 1]}` : 'c'), en: v => [P.X(v[`c${i}`]), yRiel(i)], de: x => P.x(x) })); },
    ok: (v, p) => { const c = [...cortes(v, p)].sort((x, y) => x - y), r = raices(p.f, p.a, p.b); return c.length === r.length && c.every((x, i) => igual(x, r[i])); },
    sol: p => Object.fromEntries(raices(p.f, p.a, p.b).map((r, i) => [`c${i}`, r])),
    texto: p => `$\\int_{${p.a}}^{${p.b}} |f(x)|\\,dx = ${frT(total(p.f, p.a, p.b))}$, partiendo en $x = ${raices(p.f, p.a, p.b).join('$ y $x = ')}$`,
    alto: p => 212 + 28 * (p.n - 1) + 16, pie: 'Arrastra cada corte por su riel.',
    dib(v, K, p, f) {
      const P = pR(p), g = x => ev(p.f, x);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, ety: '' }) + INTK.area(K, P, x => Math.max(0, g(x)), p.a, p.b, 'fa') + INTK.area(K, P, x => Math.min(0, g(x)), p.a, p.b, 'ff')
        + INTK.curva(K, P, g, 'la gr') + K.t(34, 20, p.ft, 's ta', 'start');
      cortes(v, p).forEach((c, i) => { h += K.l(P.X(c), P.Y(p.y1), P.X(c), yRiel(i), 'lm d') + K.l(P.X(p.a), yRiel(i), P.X(p.b), yRiel(i), 'ls'); });
      if (f <= 0) return h;
      const tr = trozos(v, p), s = tr.reduce((x, t) => x + t[2], 0), T = total(p.f, p.a, p.b), bien = igual(s, T);
      return h + K.f(f, tr.filter(t => t[1] - t[0] > 0.01).map(t => K.t((P.X(t[0]) + P.X(t[1])) / 2, 46, fr(t[2]), 's to')).join('')
        + K.t(320, 20, `suma = ${fr(s)}${bien ? '' : `, ∫|f| = ${fr(T)}`}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tus trozos: $${trozos(v, p).map(t => frT(t[2])).join(' + ')} = ${frT(trozos(v, p).reduce((x, t) => x + t[2], 0))}$`,
    aviso(v, p) {
      const c = cortes(v, p), r = raices(p.f, p.a, p.b), en = c.filter(x => r.some(q => igual(q, x))).length;
      if (c.every(x => igual(x, p.a) || igual(x, p.b))) return 'Así no partiste nada: la integral de f resta lo que queda bajo el eje. Corta donde f cambia de signo.';
      if (p.n > 1 && new Set(c).size < c.length) return 'Dos cortes en el mismo lugar cuentan como uno: f cambia de signo en más de un punto.';
      if (en) return 'Un corte ya está donde f cambia de signo; el otro deja un trozo con área arriba y abajo mezclada.';
      return 'Algún trozo tiene área arriba y abajo del eje, y al integrarlo se cancelan. Corta justo donde f cruza el eje.';
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- costo marginal: el cambio neto del costo
  // A la izquierda C′(x) con el área de x1 a x2; a la derecha la barra del costo, que arranca en C(x1). Se arrastra su tope
  // hasta C(x2).  v { C }   params { cp, x1, x2, X, ymax, dy, C1, max, paso, ct, ok }
  const pC = p => INTK.plano({ x0: 0, x1: p.X, y0: 0, y1: p.ymax }, { x: 34, y: 40, w: 196, h: 160 });
  const yB = (p, c) => 200 - c / p.max * 160;
  const C2 = p => p.C1 + integ(p.cp, p.x1, p.x2);
  XG.figura('costo-marginal-acumula', {
    ini: p => ({ C: p.C1 }),
    manijas: p => [{ k: 'C', min: 0, max: p.max, paso: p.paso, en: v => [286, yB(p, v.C)], de: (x, y) => (200 - y) / 160 * p.max }],
    ok: (v, p) => igual(v.C, C2(p)),
    sol: p => ({ C: r6(C2(p)) }),
    texto: p => `$C(${p.x2}) = ${p.C1} + ${N(integ(p.cp, p.x1, p.x2), 2)} = ${N(C2(p), 2)}$ mil`,
    alto: () => 250, pie: 'Arrastra el tope de la barra del costo.',
    dib(v, K, p, f) {
      const P = pC(p), g = x => ev(p.cp, x), A = integ(p.cp, p.x1, p.x2), bien = igual(v.C, C2(p));
      let h = INTK.ejes(K, P, { dx: p.X / 4, dy: p.dy, ety: '', etx: '' }) + INTK.area(K, P, g, p.x1, p.x2, 'fa') + INTK.curva(K, P, g, 'la gr')
        + K.t(34, 20, p.ct, 's ta', 'start') + K.t(132, 232, 'unidades producidas', 's tm') + K.t(286, 20, 'costo (miles)', 's tm');
      for (let c = 0; c <= p.max + 1e-9; c += p.max / 6) h += K.l(268, yB(p, c), 274, yB(p, c), 'lm') + K.t(262, yB(p, c) + 4, N(c, 0), 's tm', 'end');
      h += K.r(276, 40, 20, 160, 'fc', 3) + K.r(276, yB(p, v.C), 20, 200 - yB(p, v.C), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg', 3)
        + K.l(270, yB(p, p.C1), 300, yB(p, p.C1), 'lm d') + K.t(300, yB(p, p.C1) - 4, `C(${p.x1})`, 's tm', 'start');
      return h + K.f(f, K.t((P.X(p.x1) + P.X(p.x2)) / 2, P.Y(0) - 12, `∫ = ${N(A, 2)}`, 's to') + K.l(270, yB(p, C2(p)), 306, yB(p, C2(p)), 'lo gr')
        + K.t(330, yB(p, C2(p)) - 6, N(C2(p), 2), 's to', 'end'));
    },
    lee: (v, p) => `Tu barra: $C(${p.x2}) = ${N(v.C, 2)}$, un cambio de $${N(v.C, 2)} - ${p.C1} = ${N(v.C - p.C1, 2)}$ mil`,
    aviso(v, p) {
      const A = integ(p.cp, p.x1, p.x2), dx = p.x2 - p.x1;
      if (igual(v.C, A)) return `Ese número es solo lo que cambia el costo. Falta lo que ya costaba producir ${p.x1} unidades.`;
      if (igual(v.C, p.C1 + ev(p.cp, p.x2) * dx)) return `Usaste el costo marginal de la unidad ${p.x2} para todo el tramo, pero C′ va cambiando: se suma el área.`;
      if (igual(v.C, p.C1 + ev(p.cp, p.x1) * dx)) return `Usaste el costo marginal de la unidad ${p.x1} para todo el tramo, pero C′ va cambiando: se suma el área.`;
      if (v.C < p.C1) return 'El costo bajó, pero C′ es positivo en todo el tramo: producir más siempre suma costo.';
      return v.C > C2(p) ? 'La barra subió más de lo que suma el área bajo C′ entre las dos producciones.' : 'La barra subió menos de lo que suma el área bajo C′ entre las dos producciones.';
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- desplazamiento frente a distancia recorrida
  // Arriba v(t) con su área (lo de abajo del eje en otro color); en el carril se arrastra dónde termina el móvil y abajo el
  // odómetro con los metros recorridos.  v { s, d }   params { v, T, s0, smin, smax, dmax, vy0, vy1, dyv, vt, mira, trampa, sin0, ok }
  const pV = p => INTK.plano({ x0: 0, x1: p.T, y0: p.vy0, y1: p.vy1 }, { x: 34, y: 30, w: 276, h: 90 });
  const tX = (p, s) => 34 + (s - p.smin) / (p.smax - p.smin) * 276, YC = 180;
  const desp = p => integ(p.v, 0, p.T), dist = p => total(p.v, 0, p.T);
  XG.figura('odometro-ida-vuelta', {
    ini: p => ({ s: p.s0, d: 0 }),
    manijas: p => [
      { k: 's', min: p.smin, max: p.smax, paso: 1, en: v => [tX(p, v.s), YC], de: x => p.smin + (x - 34) / 276 * (p.smax - p.smin) },
      { k: 'd', min: 0, max: p.dmax, paso: 1, et: 'odómetro: metros recorridos' }],
    ok: (v, p) => igual(v.s, p.s0 + desp(p)) && igual(v.d, dist(p)),
    sol: p => ({ s: r6(p.s0 + desp(p)), d: r6(dist(p)) }),
    texto: p => `termina en $${frT(p.s0 + desp(p))}$ y recorre $${frT(dist(p))}$ m`,
    alto: () => 300, pie: 'Arrastra el móvil por el carril y el odómetro abajo.',
    dib(v, K, p, f) {
      const P = pV(p), g = t => ev(p.v, t);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dyv, ety: '', etx: 't' }) + INTK.area(K, P, t => Math.max(0, g(t)), 0, p.T, 'fa') + INTK.area(K, P, t => Math.min(0, g(t)), 0, p.T, 'ff')
        + INTK.curva(K, P, g, 'la gr') + K.t(34, 18, p.vt, 's ta', 'start');
      h += K.l(34, YC, 310, YC, 'lm');
      for (let s = p.smin; s <= p.smax; s++) h += K.l(tX(p, s), YC - 3, tX(p, s), YC + 3, 'lm') + (s % 2 === 0 ? K.t(tX(p, s), YC + 18, N(s, 0), 's tm') : '');
      h += K.l(tX(p, p.s0), YC + 22, tX(p, p.s0), YC + 28, 'lg gr') + K.t(tX(p, p.s0), YC + 40, 'sale', 's tg');
      h += K.r(tX(p, v.s) - 10, YC - 28, 20, 12, 'fg', 3);
      if (f <= 0) return h;
      // El recorrido: de la salida a cada vuelta y al final.
      const ts = [0, ...raices(p.v, 0, p.T), p.T], xs = ts.map(t => p.s0 + integ(p.v, 0, t)), prog = Math.min(1, f) * (xs.length - 1);
      let path = '';
      for (let i = 1; i < xs.length; i++) {
        const y = 128 + 8 * (i - 1), u = Math.max(0, Math.min(1, prog - i + 1));
        if (u > 0) path += K.ar(tX(p, xs[i - 1]), y, tX(p, xs[i - 1] + (xs[i] - xs[i - 1]) * u), y, 'lf');
      }
      const bs = igual(v.s, p.s0 + desp(p)), bd = igual(v.d, dist(p));
      return h + K.f(f, path + K.t(110, 238, `Δs = ${fr(desp(p))}`, `s ${bs ? 'to' : 'tf'}`) + K.t(240, 238, `recorrido = ${fr(dist(p))}`, `s ${bd ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu móvil termina en $${N(v.s, 2)}$ (cambió $${N(v.s - p.s0, 2)}$) y tu odómetro marca $${N(v.d, 2)}$ m`,
    aviso(v, p) {
      const S = p.s0 + desp(p), D = dist(p), bs = igual(v.s, S), bd = igual(v.d, D);
      if (bs && igual(v.d, Math.abs(desp(p)))) return 'La distancia no es el valor absoluto del desplazamiento: el móvil fue y volvió, y el odómetro cuenta la ida y la vuelta.';
      if (igual(v.s, desp(p)) && p.s0) return `La integral de v da cuánto cambió la posición; el móvil salió de ${p.s0}, no de 0.`;
      if (igual(v.s, p.s0 + D)) return 'El final del carril sale de ∫ v, con signo: lo de abajo del eje es camino hacia atrás.';
      if (bs) return 'El final está bien. El odómetro suma todo el camino: cada trozo de área cuenta positivo.';
      if (bd) return 'El odómetro está bien. Para el final, el área de abajo del eje resta: el móvil retrocede.';
      return 'Ni el final ni el odómetro: el final sale de ∫ v (con signo) y el odómetro de ∫ |v| (todo positivo).';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: la masa de una varilla
  // La varilla tiene densidad ρ(x) (más oscura donde es más densa). Se marca en la balanza la masa que se espera y al soltar
  // la varilla se barre de izquierda a derecha: la aguja acumula ∫ρ.  tiro { q, rho (términos), L, m, dt, tx }
  const RX = 40, RW = 260, SX = 40, SW = 260, MAXM = 50;
  const xm = m => SX + m / MAXM * SW;
  XG.tiros('varilla-balanza', {
    perilla: () => ({ et: 'Masa marcada (kg)', min: 0, max: MAXM, cara: v => v, lee: v => `${v} kg` }),
    meta: t => t.m, alto: 200, ms: 1800, pie: 'Marca la masa en la balanza y suelta.',
    dib(t, v, K, p, f) {
      const n = 24, rmax = Math.max(...Array.from({ length: n + 1 }, (_, i) => ev(t.rho, t.L * i / n)));
      let h = K.t(RX, 18, t.dt, 's ta', 'start');
      for (let i = 0; i < n; i++) {
        const x0 = RX + RW * i / n, w = RW / n, rho = ev(t.rho, t.L * (i + 0.5) / n), ido = v != null && f * n > i;
        h += K.f(ido ? 0.15 : 0.2 + 0.8 * rho / rmax, K.r(x0, 28, w, 18, 'fA', 0));
      }
      h += K.r(RX, 28, RW, 18, 'fn', 2) + K.t(RX, 62, '0', 's tm') + K.t(RX + RW, 62, `${t.L} m`, 's tm');
      // La balanza: escala de 0 a 40 kg.
      h += K.l(SX, 150, SX + SW, 150, 'lm');
      for (let m = 0; m <= MAXM; m += 5) h += K.l(xm(m), 145, xm(m), 155, 'lm') + (m % 10 === 0 ? K.t(xm(m), 170, String(m), 's tm') : '');
      h += K.t(SX + SW + 6, 154, 'kg', 's tm', 'start');
      if (v == null) return h;
      const acc = integ(t.rho, 0, t.L * Math.min(1, f));
      h += K.l(xm(v), 118, xm(v), 158, 'lg gr') + K.t(xm(v), 112, `tu marca: ${v}`, 's tg') + K.r(SX, 82, SW * Math.min(1, f), 10, 'fa', 2);
      h += K.p([[xm(acc), 142], [xm(acc) - 6, 130], [xm(acc) + 6, 130]], f >= 1 ? (v === t.m ? 'fO' : 'fF') : 'fA') + K.t(SX, 190, `acumulado: ${N(acc, 1)} kg`, 's tm', 'start');
      return h;
    },
    falla(t, v) {
      if (v === Math.round(ev(t.rho, t.L) * t.L)) return 'Usaste la densidad del extremo pesado para toda la varilla, pero la densidad cambia: se suma ρ(x)·Δx.';
      if (v === Math.round(ev(t.rho, 0) * t.L)) return 'Usaste la densidad del extremo liviano para toda la varilla, pero la densidad cambia: se suma ρ(x)·Δx.';
      return v < t.m ? `La aguja pasó tu marca de ${v} kg: la varilla pesa más.` : `La aguja no llegó a tu marca de ${v} kg: la varilla pesa menos.`;
    },
    cuenta: t => `$m = \\int_0^{${t.L}} ${t.tx}\\,dx = ${t.m}$ kg`,
  });
})();
;
//#archivo js/games/int-escena-9.js
// Cálculo Integral · juegos de la lección int-9 «Sustitución y simetría» (spec 2026-12-07-curso-calculo-integral).
// La sustitución es la regla de la cadena al revés: se nombra lo de adentro (u), su derivada se vuelve du, se ajustan las
// constantes y, en una integral definida, los límites viajan con la u. La simetría ahorra cuentas: una par dobla, una impar
// se cancela. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con el kit INTK y las piezas XPK.
(() => {
  const N = INTK.num;
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '-': '₋' };
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sb = n => String(n).split('').map(c => SUB[c] ?? c).join('');
  const sp = n => String(n).split('').map(c => SUP[c] ?? c).join('');
  const tn = v => String(Math.round(v * 100) / 100);   // número para TeX (con guion como signo)
  // «1/8» → 0.125; «4» → 4
  const val = s => (String(s).includes('/') ? +String(s).split('/')[0] / +String(s).split('/')[1] : +s);
  const tfr = s => (String(s).includes('/') ? `\\tfrac{${String(s).split('/')[0]}}{${String(s).split('/')[1]}}` : String(s));
  // Un número racional pequeño en TeX: 2, \tfrac{1}{2}, \tfrac{3}{4}…
  const tq = r => {
    for (let d = 1; d <= 64; d++) { const n = Math.round(r * d); if (Math.abs(n / d - r) < 1e-9) return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}`; }
    return tn(r);
  };

  // ------------------------------------------------------------------------------------- qué parte es la u
  // Tres integrales; a cada una se le arrastra la u que la vuelve ∫ f(u) du. Al comprobar sale su du y la integral nueva.
  //   params { ints, metas, fichas, du: [lo que queda en u], texu: [u en TeX], mira: [3], trampas, ok }
  const yU = i => 34 + i * 62;
  XG.rotula('sustituye-elige-u', {
    slots: p => p.ints.map((_, i) => ({ x: 284, y: yU(i), w: 96, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.texu.map(t => `$u = ${t}$`).join('; '),
    fondo: (K, p, f) => p.ints.map((s, i) => K.t(8, yU(i) + 2, s, '', 'start') + K.t(228, yU(i) + 5, 'u =', 'ta', 'end')
      + K.f(f, K.t(8, yU(i) + 22, p.du[i], 's to', 'start')) + (i ? K.l(8, yU(i) - 31, 332, yU(i) - 31, 'ls') : '')).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el ajuste de constantes
  // La primitiva es c · G(x); se elige c con la regla. Mientras se responde se ve la curva c·G; al comprobar entra su
  // derivada (punteada) encima del integrando.  v { k }  (índice de cs)
  //   params { fn, cs: ['1/16', …], k, k0, trampas: { índice: aviso }, mira, ok }
  const FN = {
    'x-cubo': { f: x => x * (x * x + 1) ** 3, G: x => (x * x + 1) ** 4, m: 8, fx: 'x·(x² + 1)³', Gx: '(x² + 1)⁴', ft: 'x\\,(x^2+1)^3', Gt: '(x^2+1)^4',
      B: { x0: 0, x1: 1.1, y0: 0, y1: 12 }, dx: 0.5, dy: 4 },
    'x2-cos': { f: x => x * x * Math.cos(x ** 3), G: x => Math.sin(x ** 3), m: 3, fx: 'x²·cos(x³)', Gx: 'sen(x³)', ft: 'x^2\\cos(x^3)', Gt: '\\operatorname{sen}(x^3)',
      B: { x0: 0, x1: 1.6, y0: -3, y1: 3 }, dx: 0.5, dy: 1 },
  };
  const PA = F => INTK.plano(F.B, { x: 34, y: 34, w: 290, h: 130 });
  XG.figura('sustituye-ajusta-constante', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.cs.length - 1, paso: 1, et: 'c, el número de adelante', rot: v => p.cs[Math.round(v.k)] }],
    ok: (v, p) => v.k === p.k,
    sol: p => ({ k: p.k }),
    texto: p => { const F = FN[p.fn]; return `$${tfr(p.cs[p.k])}\\,${F.Gt} + C$`; },
    alto: () => 240, pie: 'Corre c por la regla.',
    dib(v, K, p, f) {
      const F = FN[p.fn], P = PA(F), k = Math.round(v.k), c = val(p.cs[k]), bien = k === p.k;
      let h = INTK.ejes(K, P, { dx: F.dx, dy: F.dy }) + INTK.curva(K, P, F.f, 'lg gr') + INTK.curva(K, P, x => c * F.G(x), 'la gr')
        + K.t(8, 16, `f(x) = ${F.fx}`, 's tg', 'start') + K.t(332, 16, `F(x) = ${p.cs[k]}·${F.Gx}`, 's ta', 'end');
      return h + K.f(f, INTK.curva(K, P, x => c * F.m * F.f(x), 'lf gr d')
        + K.t(332, 34, `F′(x) = ${N(c * F.m, 3)}·${F.fx} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = FN[p.fn], c = val(p.cs[v.k]); return `Con $c = ${tfr(p.cs[v.k])}$: $F'(x) = ${tq(c * F.m)}\\,${F.ft}$`; },
    aviso: (v, p) => p.trampas?.[v.k] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- lo de adentro lineal: un solo factor
  // Tres primitivas de f(ax + b) con un hueco adelante; se arrastra el número que las hace correctas.
  //   params { filas: [[izquierda, derecha]], metas, fichas, deriv: [comprobación], texu, mira, trampas, ok }
  const yL = i => 36 + i * 64;
  XG.rotula('sustituye-factor-lineal', {
    slots: p => p.filas.map((_, i) => ({ x: 200, y: yL(i), w: 64, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => p.texu.join('; '),
    fondo: (K, p, f) => p.filas.map(([a, b], i) => K.t(162, yL(i) + 5, a, '', 'end') + K.t(238, yL(i) + 5, b, 's', 'start')
      + K.f(f, K.t(8, yL(i) + 33, `derivando: ${p.deriv[i]}`, 's to', 'start')) + (i ? K.l(8, yL(i) - 25, 332, yL(i) - 25, 'ls') : '')).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- los límites viajan con la u
  // Arriba, ∫ de a a b de f(g(x))·g′(x) dx; abajo, f(u). Se arrastran u₁ y u₂ por el eje u. Al comprobar se ven las flechas
  // de x a u y las dos áreas.  v { ua, ub }
  //   params { fn, a, b, u0: [ua, ub], mira: [abajo, arriba], trampa (límites de x sin cambiar), ok }
  const FL = {
    raiz: { fx: x => 2 * x * Math.sqrt(x * x + 1), fu: Math.sqrt, g: x => x * x + 1, F: u => 2 / 3 * u ** 1.5, tx: '2x·√(x² + 1)', tu: '√u', tut: '\\sqrt{u}',
      Bx: { x0: 0, x1: 2.2, y0: 0, y1: 10 }, dyx: 5, Bu: { x0: 0, x1: 10, y0: 0, y1: 3.4 } },
    raiz3: { fx: x => 3 * x * x * Math.sqrt(x ** 3 + 1), fu: Math.sqrt, g: x => x ** 3 + 1, F: u => 2 / 3 * u ** 1.5, tx: '3x²·√(x³ + 1)', tu: '√u', tut: '\\sqrt{u}',
      Bx: { x0: 0, x1: 2.2, y0: 0, y1: 40 }, dyx: 20, Bu: { x0: 0, x1: 10, y0: 0, y1: 3.4 } },
  };
  const PX = F => INTK.plano(F.Bx, { x: 34, y: 30, w: 290, h: 84 });
  const PU = F => INTK.plano(F.Bu, { x: 34, y: 168, w: 290, h: 72 });
  const areaU = (F, a, b) => (a >= 0 && b >= 0 ? F.F(b) - F.F(a) : NaN);
  XG.figura('sustituye-cambia-limites', {
    ini: p => ({ ua: p.u0[0], ub: p.u0[1] }),
    manijas: p => { const P = PU(FL[p.fn]); return [
      { k: 'ua', min: 0, max: 10, paso: 1, rot: () => 'u₁', en: v => [P.X(v.ua), P.Y(0)], de: x => P.x(x) },
      { k: 'ub', min: 0, max: 10, paso: 1, rot: () => 'u₂', en: v => [P.X(v.ub), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => { const F = FL[p.fn]; return v.ua === F.g(p.a) && v.ub === F.g(p.b); },
    sol: p => { const F = FL[p.fn]; return { ua: F.g(p.a), ub: F.g(p.b) }; },
    texto: p => { const F = FL[p.fn]; return `$\\int_{${F.g(p.a)}}^{${F.g(p.b)}} ${F.tut}\\,du \\approx ${tn(F.F(F.g(p.b)) - F.F(F.g(p.a)))}$`; },
    alto: () => 276, pie: 'Arrastra u₁ y u₂ por el eje de abajo.',
    dib(v, K, p, f) {
      const F = FL[p.fn], X = PX(F), U = PU(F), ua = Math.round(v.ua), ub = Math.round(v.ub), A = F.F(F.g(p.b)) - F.F(F.g(p.a)), B = ub > ua ? areaU(F, ua, ub) : 0;
      const bien = ua === F.g(p.a) && ub === F.g(p.b);
      let h = INTK.ejes(K, X, { dx: 0.5, dy: F.dyx }) + INTK.area(K, X, F.fx, p.a, p.b, 'fg') + INTK.curva(K, X, F.fx, 'lg gr')
        + K.t(8, 16, `en x: ∫${sb(p.a)}${sp(p.b)} ${F.tx} dx`, 's tg', 'start')
        + INTK.ejes(K, U, { dx: 1, dy: 1, etx: 'u' }) + INTK.area(K, U, F.fu, ua, ub, 'fa') + INTK.curva(K, U, F.fu, 'la gr')
        + K.t(8, 150, `en u: ∫ de u₁ a u₂ de ${F.tu} du`, 's ta', 'start');
      const fl = K.l(X.X(p.a), X.Y(0) + 4, U.X(F.g(p.a)), U.Y(F.Bu.y1), 'lf d') + K.l(X.X(p.b), X.Y(0) + 4, U.X(F.g(p.b)), U.Y(F.Bu.y1), 'lf d');
      return h + K.f(f, fl + K.t(332, 46, `área ≈ ${N(A)}`, 's to', 'end')
        + K.t(332, 166, ub > ua ? `área ≈ ${N(B)} ${bien ? '✓' : '✗'}` : 'sin área ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = FL[p.fn]; return v.ub > v.ua ? `$\\int_{${v.ua}}^{${v.ub}} ${F.tut}\\,du \\approx ${tn(areaU(F, v.ua, v.ub))}$` : `$u_1 = ${v.ua}$ y $u_2 = ${v.ub}$: no queda un intervalo`; },
    aviso: (v, p) => { const F = FL[p.fn]; return v.ua === p.a && v.ub === p.b ? p.trampa : v.ua !== F.g(p.a) ? p.mira[0] : p.mira[1]; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- simetría: la otra mitad en el espejo
  // Se ve la mitad derecha (una poligonal por x = 0, 1, 2, 3); se arrastran los puntos de x = −1, −2, −3 para que f sea par o
  // impar. Al comprobar salen las áreas de cada lado y la integral de −3 a 3.  v { l1, l2, l3 }
  //   params { modo: 'par' | 'impar', d: [f(0), f(1), f(2), f(3)], trampa (el reflejo del otro tipo), mira, ok }
  const PE = INTK.plano({ x0: -3.5, x1: 3.5, y0: -4.5, y1: 4.5 }, { x: 16, y: 26, w: 308, h: 196 });
  const espejo = (p, k) => (p.modo === 'par' ? p.d[k] : -p.d[k]);
  const trap = ys => ys.slice(1).reduce((s, y, i) => s + (y + ys[i]) / 2, 0);   // trapecios de ancho 1
  const tramos = (K, xs, ys, cls) => xs.slice(1).map((x, i) => K.p([[PE.X(xs[i]), PE.Y(0)], [PE.X(xs[i]), PE.Y(ys[i])], [PE.X(x), PE.Y(ys[i + 1])], [PE.X(x), PE.Y(0)]], cls)).join('');
  XG.figura('simetria-espejo', {
    ini: () => ({ l1: 0, l2: 0, l3: 0 }),
    manijas: () => [1, 2, 3].map(k => ({ k: `l${k}`, min: -4, max: 4, paso: 1, en: v => [PE.X(-k), PE.Y(v[`l${k}`])], de: (x, y) => PE.y(y) })),
    ok: (v, p) => [1, 2, 3].every(k => v[`l${k}`] === espejo(p, k)),
    sol: p => ({ l1: espejo(p, 1), l2: espejo(p, 2), l3: espejo(p, 3) }),
    texto: p => `$f(-1) = ${espejo(p, 1)},\\; f(-2) = ${espejo(p, 2)},\\; f(-3) = ${espejo(p, 3)}$`,
    alto: () => 250, pie: 'Arrastra los tres puntos de la izquierda, hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const L = [3, 2, 1].map(k => Math.round(v[`l${k}`])), ysL = [...L, p.d[0]], xsL = [-3, -2, -1, 0], xsR = [0, 1, 2, 3];
      const AL = trap(ysL), AR = trap(p.d), bien = L.every((y, i) => y === espejo(p, 3 - i));
      let h = INTK.ejes(K, PE, { dx: 1, dy: 2 }) + K.t(8, 16, `f es ${p.modo}`, 's ta', 'start');
      h += K.f(f, tramos(K, xsL, ysL, 'fg') + tramos(K, xsR, p.d, 'fa'));
      h += K.pl(xsR.map((x, i) => [PE.X(x), PE.Y(p.d[i])]), 'la gr') + K.pl(xsL.map((x, i) => [PE.X(x), PE.Y(ysL[i])]), 'lg gr d');
      h += xsR.map((x, i) => K.c(PE.X(x), PE.Y(p.d[i]), 4, 'fa')).join('');
      return h + K.f(f, K.t(PE.X(-1.5), 244, `izquierda: ${N(AL)}`, 's tg') + K.t(PE.X(1.5), 244, `derecha: ${N(AR)}`, 's ta')
        + K.t(332, 16, `∫ de −3 a 3 = ${N(AL + AR)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const ysL = [v.l3, v.l2, v.l1, p.d[0]]; return `$\\int_{-3}^{0} f \\approx ${tn(trap(ysL))}$ y $\\int_{0}^{3} f \\approx ${tn(trap(p.d))}$`; },
    aviso: (v, p) => {
      const otro = [1, 2, 3].every(k => v[`l${k}`] === (p.modo === 'par' ? -p.d[k] : p.d[k]));
      return otro && p.d.slice(1).some(y => y) ? p.trampa : p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------------- simetría: lo que se cancela
  // f impar; se arrastra el extremo izquierdo c (negativo) hasta que ∫ de c a b de f valga 0. Mientras se responde se ven las
  // áreas de arriba y de abajo; al comprobar, sus valores y el intervalo simétrico.  v { c }
  //   params { fn, b, c (la respuesta), c0, min, mira: [falta cancelar, se pasó], trampas: { valor: aviso }, ok }
  const FI = { cubica: { f: x => x ** 3 - x, F: x => x ** 4 / 4 - x * x / 2, tx: 'x³ − x' } };
  const PI2 = INTK.plano({ x0: -2.75, x1: 2.5, y0: -7, y1: 7 }, { x: 24, y: 30, w: 300, h: 180 });
  XG.figura('simetria-cancela-impar', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: p.min, max: 0, paso: 0.25, rot: () => 'c', en: v => [PI2.X(v.c), PI2.Y(0)], de: x => PI2.x(x) }],
    ok: (v, p) => Math.abs(v.c - p.c) < 1e-9,
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $\\int_{${p.c}}^{${p.b}} f(x)\\,dx = 0$`,
    alto: () => 240, pie: 'Arrastra c por el eje.',
    dib(v, K, p, f) {
      const F = FI[p.fn], c = Math.round(v.c * 4) / 4, I = F.F(p.b) - F.F(c), bien = Math.abs(c - p.c) < 1e-9;
      let h = INTK.ejes(K, PI2, { dx: 1, dy: 2 }) + K.t(8, 16, `f(x) = ${F.tx}, impar`, 's tm', 'start')
        + INTK.area(K, PI2, x => Math.max(0, F.f(x)), c, p.b, 'fa') + INTK.area(K, PI2, x => Math.min(0, F.f(x)), c, p.b, 'fg')
        + INTK.curva(K, PI2, F.f, 'lm gr') + K.l(PI2.X(p.b), PI2.Y(-6.5), PI2.X(p.b), PI2.Y(6.5), 'lm d');
      return h + K.f(f, K.l(PI2.X(-p.b), PI2.Y(-6.5), PI2.X(-p.b), PI2.Y(6.5), 'lo d') + K.t(PI2.X(0), 228, `de −${p.b} a ${p.b} se cancela`, 's to')
        + K.t(332, 16, `∫ de c a ${p.b} = ${N(I)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = FI[p.fn]; return `$\\int_{${v.c}}^{${p.b}} f(x)\\,dx = ${tn(F.F(p.b) - F.F(v.c))}$`; },
    aviso: (v, p) => p.trampas?.[String(v.c)] || (v.c > p.c ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: los litros que entran
  // Un caudal r(t) llena un tanque. Se pone la marca de litros y, al soltar, el área bajo r(t) se acumula y el agua sube.
  //   tiro { q, fn, r (litros), max, trampas: { valor: aviso }, cu (la cuenta en TeX) }
  const RT = {
    pol: { r: t => 6 * t * (t * t + 1) ** 2, tx: '6t(t² + 1)²', T: [0, 1], y1: 25, dx: 0.5, dy: 10 },
    raiz: { r: t => 8 * t / Math.sqrt(t * t + 16), tx: '8t / √(t² + 16)', T: [0, 3], y1: 5, dx: 1, dy: 2 },
    lin: { r: t => 3 * (2 * t + 1) ** 2, tx: '3(2t + 1)²', T: [0, 1], y1: 28, dx: 0.5, dy: 10 },
  };
  const TQ = { x: 244, y: 28, w: 72, h: 112 };
  XG.tiros('sustituye-llena-tanque', {
    perilla: t => ({ et: 'Marca: litros que entrarán', min: 0, max: t.max, cara: v => v, lee: v => `${v} L` }),
    meta: t => t.r, alto: 170, ms: 1700, pie: 'Fija la marca de litros y suelta: el agua empieza a entrar.',
    dib(t, v, K, p, f) {
      const R = RT[t.fn], [t0, t1] = R.T, P = INTK.plano({ x0: t0, x1: t1, y0: 0, y1: R.y1 }, { x: 30, y: 28, w: 170, h: 112 });
      const tf = t0 + (t1 - t0) * f, A = f > 0 ? INTK.suma(R.r, t0, tf, 200, 'medio') : 0, Y = L => TQ.y + TQ.h - L / t.max * TQ.h;
      let h = INTK.ejes(K, P, { dx: R.dx, dy: R.dy, etx: 't', ety: '' }) + K.t(8, 16, `r(t) = ${R.tx} L/min`, 's ta', 'start')
        + K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fc', 4) + K.t(TQ.x + TQ.w / 2, 18, 'tanque', 's tm');
      if (f > 0) h += INTK.area(K, P, R.r, t0, tf, 'fa');
      h += INTK.curva(K, P, R.r, 'la gr');
      if (v == null) return h;
      const bien = v === t.r, lleno = Math.min(A, t.max);
      if (A > 0) h += K.r(TQ.x + 2, Y(lleno), TQ.w - 4, lleno / t.max * TQ.h - 2, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 2);
      h += K.l(TQ.x - 6, Y(v), TQ.x + TQ.w + 6, Y(v), 'lf gr') + K.t(TQ.x - 8, Y(v) + 4, `${v}`, 's tf', 'end');
      return h + K.f(f * 3 - 2, K.t(TQ.x + TQ.w / 2, 158, `entraron ${N(A, 1)} L`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => t.trampas?.[v] || (v > t.r ? `El agua no llegó a tu marca de ${v} L: entró menos.` : `El agua pasó tu marca de ${v} L: entró más.`),
    cuenta: t => t.cu,
  });
})();
;
//#archivo js/games/int-escena-10.js
// Cálculo Integral · juegos de la lección int-10 «Integración por partes» (spec 2026-12-07-curso-calculo-integral). La regla del
// producto al revés: ∫ u dv = uv − ∫ v du (el rectángulo uv partido en dos regiones), elegir una u que se simplifique al derivar,
// el signo menos, aplicarla dos veces, el caso que vuelve a la integral del principio y las integrales definidas, donde uv se
// evalúa en los dos límites. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con el kit INTK y las piezas XPK.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const T = v => String(Math.round(v * 1000) / 1000);
  const PI = Math.PI;
  // Múltiplos de π: k cuartos (q = 4) o k medios (q = 2), en texto plano y en TeX.
  const piTxt = (k, q = 4) => {
    if (k === 0) return '0';
    const g = (a, b) => (b ? g(b, a % b) : a), d = g(k, q), n = k / d, m = q / d;
    return `${n === 1 ? '' : n}π${m === 1 ? '' : `/${m}`}`;
  };
  const piTex = (k, q = 4) => {
    if (k === 0) return '0';
    const g = (a, b) => (b ? g(b, a % b) : a), d = g(k, q), n = k / d, m = q / d;
    return m === 1 ? `${n === 1 ? '' : n}\\pi` : `\\tfrac{${n === 1 ? '' : n}\\pi}{${m}}`;
  };
  // Área con signo bajo una f suave: se parte donde f cambia de signo (arriba con `pos`, abajo con `neg`).
  function areaS(K, P, f, a, b, pos = 'fa', neg = 'ff') {
    if (!(b - a > 1e-9)) return '';
    const n = 120, cortes = [a];
    for (let i = 1; i <= n; i++) {
      const u = a + (b - a) * (i - 1) / n, w = a + (b - a) * i / n;
      if (f(u) * f(w) < 0) { let lo = u, hi = w; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } cortes.push((lo + hi) / 2); }
    }
    cortes.push(b);
    let h = '';
    for (let i = 1; i < cortes.length; i++) {
      const u = cortes[i - 1], w = cortes[i];
      if (w - u < 1e-9) continue;
      h += INTK.area(K, P, f, u, w, f((u + w) / 2) >= 0 ? pos : neg);
    }
    return h;
  }

  // ------------------------------------------------------------------------- el rectángulo uv partido en dos regiones
  // La curva va de (u(a), v(a)) a (u(b), v(b)). Debajo de ella está ∫ v du (dato); a su izquierda, ∫ u dv. Las dos juntas son el
  // rectángulo grande menos el pequeño. Se elige ∫ u dv con la regla; al comprobar se pinta la región de la izquierda.
  //   params { pts: [[u, v], …] (crecientes), max, ini, sol, trampas: { valor: aviso }, mira: [poco, mucho], ok }
  const B1 = { x0: 0, x1: 5, y0: 0, y1: 5 }, C1 = { x: 34, y: 22, w: 176, h: 176 };
  const abajo = pts => pts.slice(1).reduce((s, q, i) => s + (pts[i][1] + q[1]) / 2 * (q[0] - pts[i][0]), 0);
  const izq = pts => pts.slice(1).reduce((s, q, i) => s + (pts[i][0] + q[0]) / 2 * (q[1] - pts[i][1]), 0);
  const uvAB = pts => { const [ua, va] = pts[0], [ub, vb] = pts.at(-1); return [ub * vb, ua * va]; };
  XG.figura('partes-rectangulo', {
    ini: p => ({ A: p.ini }),
    manijas: p => [{ k: 'A', min: 0, max: p.max, paso: 1, et: 'tu valor del área ∫ u dv' }],
    ok: (v, p) => v.A === p.sol,
    sol: p => ({ A: p.sol }),
    texto: p => { const [g, c] = uvAB(p.pts); return `$\\int u\\,dv = \\big[uv\\big] - \\int v\\,du = (${g} - ${c}) - ${T(abajo(p.pts))} = ${p.sol}$`; },
    alto: () => 288, pie: 'Elige el área de la región de la izquierda con la regla.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), q = p.pts.map(([u, w]) => [P.X(u), P.Y(w)]), [ua, va] = p.pts[0], [ub, vb] = p.pts.at(-1);
      const [g, c] = uvAB(p.pts), ab = abajo(p.pts), bien = v.A === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true, etx: 'u', ety: 'v' });
      h += K.p([...q, [P.X(ub), P.Y(0)], [P.X(ua), P.Y(0)]], 'fg');
      const zona = [...q, [P.X(0), P.Y(vb)], [P.X(0), P.Y(va)]];
      h += K.pl([...zona, zona[0]], 'lm d') + K.f(f, K.p(zona, bien ? 'fo' : 'fa'));
      h += K.l(P.X(0), P.Y(vb), P.X(ub), P.Y(vb), 'lo d') + K.l(P.X(ub), P.Y(vb), P.X(ub), P.Y(0), 'lo d')
        + K.l(P.X(0), P.Y(va), P.X(ua), P.Y(va), 'lm d') + K.l(P.X(ua), P.Y(va), P.X(ua), P.Y(0), 'lm d');
      h += K.pl(q, 'la gr') + K.c(q[0][0], q[0][1], 4, 'fk') + K.c(q.at(-1)[0], q.at(-1)[1], 4, 'fk');
      h += K.t(222, 40, 'abajo:', 's tm', 'start') + K.t(222, 58, `∫ v du = ${N(ab)}`, 's tg', 'start')
        + K.t(222, 88, 'izquierda:', 's tm', 'start') + K.t(222, 106, `∫ u dv = ${v.A}`, 's ta', 'start');
      return h + K.f(f, K.t(222, 140, `uv: ${N(g)} − ${N(c)} = ${N(g - c)}`, 's to', 'start')
        + K.t(222, 160, `${N(g - c)} − ${N(ab)} = ${N(g - c - ab)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const [g, c] = uvAB(p.pts); return `Tu valor: $${v.A}$; $\\big[uv\\big] - \\int v\\,du = ${g - c} - ${T(abajo(p.pts))} = ${T(izq(p.pts))}$`; },
    aviso: (v, p) => p.trampas?.[String(v.A)] || (v.A < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- elegir u: la que se simplifica al derivar
  // Tres integrales; a cada una se le arrastra su u. Al comprobar, junto a cada fila sale la integral ∫ v du que queda.
  //   params { ints: [3 textos], metas: [u de cada una], fichas, resto: [lo que queda con la buena elección], trampas, mira, ok }
  XG.rotula('partes-elige-u', {
    slots: () => [0, 1, 2].map(i => ({ x: 168, y: 52 + i * 52, w: 92, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => p.ints.map((s, i) => `${s}: u = ${p.metas[i]}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(14, 16, 'integral', 's tm', 'start') + K.t(168, 16, 'u', 's tm') + K.f(f, K.t(222, 16, 'queda: ∫ v du', 's to', 'start'));
      p.ints.forEach((s, i) => {
        const y = 52 + i * 52;
        h += K.t(14, y + 5, s, 'ta', 'start') + K.t(116, y + 5, 'u =', 's tm', 'end') + K.f(f, K.t(222, y + 5, p.resto[i], 's to', 'start'));
      });
      return h;
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ el signo menos: se arma la primitiva y se deriva
  // ∫ x·trig(ax) dx por partes. Se elige el coeficiente k del último término de F; al comprobar se dibuja F′ encima del integrando:
  // solo con el k bueno coinciden.   params { fn: 'cos' | 'sen', a, min, max, paso, ini, sol, ver (texto de F con k), trampas, mira, ok }
  const C3 = { x: 34, y: 34, w: 280, h: 160 };
  const fTrig = p => (p.fn === 'cos' ? x => x * Math.cos(p.a * x) : x => x * Math.sin(p.a * x));
  // F_k y su derivada: cos → x·sen(ax)/a + k·cos(ax);  sen → −x·cos(ax)/a + k·sen(ax).
  const Fk = (p, k) => (p.fn === 'cos' ? x => x * Math.sin(p.a * x) / p.a + k * Math.cos(p.a * x) : x => -x * Math.cos(p.a * x) / p.a + k * Math.sin(p.a * x));
  const dFk = (p, k) => (p.fn === 'cos' ? x => Math.sin(p.a * x) / p.a + x * Math.cos(p.a * x) - k * p.a * Math.sin(p.a * x)
    : x => -Math.cos(p.a * x) / p.a + x * Math.sin(p.a * x) + k * p.a * Math.cos(p.a * x));
  const p3 = () => INTK.plano({ x0: 0, x1: 3, y0: -3.2, y1: 3.2 }, C3);
  XG.figura('partes-coeficiente', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: p.paso, et: 'el coeficiente k del último término' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${T(p.sol)}$: ${p.tex}`,
    alto: () => 290, pie: 'Mueve k; al comprobar se deriva tu F.',
    dib(v, K, p, f) {
      const P = p3(), bien = v.k === p.sol;
      let h = K.t(8, 16, p.ver.replace('k', N(v.k)), 's ta', 'start')
        + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.curva(K, P, fTrig(p), 'lg gr') + K.t(P.X(3) - 4, P.Y(3) + 2, p.fnTxt, 's tg', 'end');
      h += K.f(1 - f, INTK.curva(K, P, Fk(p, v.k), 'la') + K.t(P.X(0.1), P.Y(-3) - 2, 'F(x), tu primitiva', 's ta', 'start'));
      return h + K.f(f, INTK.curva(K, P, dFk(p, v.k), `${bien ? 'lo' : 'lf'} gr d`)
        + K.t(P.X(0.1), P.Y(-3) - 2, bien ? 'F′ = integrando ✓' : 'F′ no es el integrando ✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const r = (p.fn === 'cos' ? 1 : -1) * (1 / p.a - v.k * p.a); return `Con $k = ${T(v.k)}$: $F'(x) - \\text{integrando} = ${T(r)}\\,${p.fn === 'cos' ? '\\operatorname{sen}' : '\\cos'} ${p.a === 1 ? '' : p.a}x$`; },
    aviso: (v, p) => p.trampas?.[String(v.k)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------------------- dos veces: la tabla de partes
  // ∫ x²·e^{cx} dx: se deriva x² hasta 0 y se integra la exponencial; los productos en diagonal llevan signos + − +. Se arrastran
  // los tres términos del resultado; al comprobar se dibujan las flechas de la tabla.   params { int, D, I, metas, fichas, trampas, mira, ok }
  XG.rotula('partes-dos-veces', {
    slots: () => [62, 170, 278].map(x => ({ x, y: 160, w: 100, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => `${p.int} = ${p.metas.join(' ')} + C`,
    fondo(K, p, f) {
      let h = K.t(14, 16, 'u y sus derivadas', 's tm', 'start') + K.t(326, 16, 'dv y sus integrales', 's tm', 'end');
      p.D.forEach((s, i) => { h += K.t(60, 40 + i * 20, s, 's ta'); });
      p.I.forEach((s, i) => { h += K.t(280, 40 + i * 20, s, 's tg'); });
      h += K.f(f, [0, 1, 2].map(i => K.ar(84, 36 + i * 20, 246, 54 + i * 20, 'lo') + K.t(165, 44 + i * 20, '+−+'[i], 's to')).join(''));
      return h + K.t(170, 124, `${p.int} =`, 'ta') + K.t(326, 192, '+ C', 's tm', 'end');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el caso que vuelve: la balanza de la I
  // Tras dos veces por partes queda I = R − b·I. Se elige cuántas I quedan a la izquierda al pasar la de la derecha; la balanza se
  // queda quieta mientras se responde y al comprobar se inclina si no equilibra (R vale c·I con c el bueno).
  //   params { eq, R, b, min, max, paso, ini, sol, trampas, mira, ok }
  XG.figura('partes-ciclica', {
    ini: p => ({ c: p.ini }),
    manijas: p => [{ k: 'c', min: p.min, max: p.max, paso: p.paso, et: 'cuántas I quedan a la izquierda' }],
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$${T(p.sol)}\\,I = R$, así que $I = \\tfrac{R}{${T(p.sol)}}$`,
    alto: () => 270, pie: 'Elige cuántas I quedan del lado izquierdo.',
    dib(v, K, p, f) {
      const bien = v.c === p.sol, ang = f * Math.max(-0.22, Math.min(0.22, (p.sol - v.c) * 0.25));   // > 0: pesa más R (derecha)
      const cx = 170, cy = 104, L = 120, at = s => [cx + s * L * Math.cos(ang), cy + s * L * Math.sin(ang)];
      const [xa, ya] = at(-1), [xb, yb] = at(1);
      let h = K.t(170, 18, p.eq, 'ta') + K.t(170, 38, p.R, 's tm');
      h += K.p([[cx, cy], [cx - 16, 196], [cx + 16, 196]], 'fn') + K.l(xa, ya, xb, yb, 'lm gr') + K.c(cx, cy, 4, 'fk');
      // Platillo izquierdo: c unidades de I, en bloques de un cuarto.
      const n = Math.round(v.c / 0.25), w = 9, x0 = xa - Math.min(n, 12) * w / 2;
      h += K.l(xa - 44, ya + 34, xa + 44, ya + 34, 'lm gr') + K.l(xa, ya, xa - 40, ya + 34, 'lm') + K.l(xa, ya, xa + 40, ya + 34, 'lm');
      for (let i = 0; i < n; i++) { const fila = Math.floor(i / 12), col = i % 12; h += K.r(x0 + col * w, ya + 34 - 12 * (fila + 1), w - 1, 11, i < 4 * Math.floor(n / 4) ? 'fa' : 'fg', 1); }
      h += K.t(xa, ya + 52, `${N(v.c)} · I`, 's ta');
      // Platillo derecho: R.
      h += K.l(xb - 44, yb + 34, xb + 44, yb + 34, 'lm gr') + K.l(xb, yb, xb - 40, yb + 34, 'lm') + K.l(xb, yb, xb + 40, yb + 34, 'lm')
        + K.r(xb - 26, yb + 8, 52, 25, 'fk', 3) + K.t(xb, yb + 26, 'R', 'ta') + K.t(xb, yb + 52, 'R', 's tm');
      return h + K.f(f, K.t(170, 212, bien ? 'equilibra ✓' : 'no equilibra ✗', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu lado izquierdo: $${T(v.c)}\\,I$; queda $I + ${T(p.b)}\\,I = ${T(p.sol)}\\,I = R$`,
    aviso: (v, p) => p.trampas?.[String(v.c)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- partes con límites: el área neta de x·sen x o x·cos x
  // Se arrastra b (en cuartos de π) por el eje; el área con signo de 0 a b se pinta en vivo. Hay que llegar a la meta usando la
  // primitiva por partes y evaluándola en los dos límites. Al comprobar sale el valor.
  //   params { fn: 'sen' | 'cos', meta (texto), M (valor), ini, sol (k), trampas: { k: aviso }, mira: [poco, mucho] }
  const C6 = { x: 34, y: 30, w: 280, h: 186 };
  const f6 = p => (p.fn === 'sen' ? x => x * Math.sin(x) : x => x * Math.cos(x));
  const F6 = p => (p.fn === 'sen' ? b => Math.sin(b) - b * Math.cos(b) : b => b * Math.sin(b) + Math.cos(b) - 1);
  const p6 = p => INTK.plano(p.fn === 'sen' ? { x0: 0, x1: 2 * PI, y0: -5.2, y1: 2.6 } : { x0: 0, x1: 2 * PI, y0: -3.8, y1: 6.6 }, C6);
  XG.figura('partes-area-seno', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'k', min: 1, max: 8, paso: 1, rot: () => 'b', en: v => [P.X(v.k * PI / 4), P.Y(0)], de: x => P.x(x) / (PI / 4) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$b = ${piTex(p.sol)}$: $\\int_0^{${piTex(p.sol)}} x\\,${p.fn === 'sen' ? '\\operatorname{sen}' : '\\cos'} x\\,dx = ${p.metaTex}$`,
    alto: () => 250, pie: 'Arrastra b por el eje: el área con signo se pinta sola.',
    dib(v, K, p, f) {
      const P = p6(p), b = v.k * PI / 4, val = F6(p)(b), bien = v.k === p.sol;
      let h = INTK.ejes(K, P, { dx: PI / 2, dy: 2, etx: 'x', ety: '', rotx: x => piTxt(Math.round(x / (PI / 4))) });
      h += areaS(K, P, f6(p), 0, b) + INTK.curva(K, P, f6(p), 'la gr') + K.t(8, 16, `meta: ∫ de 0 a b = ${p.meta}`, 's ta', 'start');
      h += K.t(332, 16, `x·${p.fn} x`, 's tm', 'end');
      return h + K.f(f, K.t(332, 238, `∫ de 0 a ${piTxt(v.k)} = ${N(val)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_0^{${piTex(v.k)}} x\\,${p.fn === 'sen' ? '\\operatorname{sen}' : '\\cos'} x\\,dx = ${T(F6(p)(v.k * PI / 4))}$`,
    aviso: (v, p) => { const val = F6(p)(v.k * PI / 4); return p.trampas?.[String(v.k)] || `En b = ${piTxt(v.k)} el área neta vale ${N(val)}, ${val < p.M ? 'menos' : 'más'} que la meta.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: el carrito cuya posición sale integrando por partes
  // v(t) = c·t·cos t o c·t·sen t (m/s), sale de s = 0. Se fija el instante (en medios de π) y al soltar el tiempo corre: el área
  // bajo v se pinta y el carrito avanza o retrocede con ella.   tiro { q, fn, c, N (posición pedida), T (k), otra }
  const CV = { x: 34, y: 26, w: 280, h: 92 }, TMAX = 3 * PI;
  const vel = t => (t.fn === 'cos' ? s => t.c * s * Math.cos(s) : s => t.c * s * Math.sin(s));
  const pos = t => (t.fn === 'cos' ? s => t.c * (s * Math.sin(s) + Math.cos(s) - 1) : s => t.c * (Math.sin(s) - s * Math.cos(s)));
  const rango = t => { let lo = 0, hi = 0; for (let i = 0; i <= 120; i++) { const y = pos(t)(TMAX * i / 120); lo = Math.min(lo, y); hi = Math.max(hi, y); } return [lo, hi]; };
  XG.tiros('partes-carrito', {
    perilla: () => ({ et: 'instante pedido', min: 0, max: 6, cara: k => piTxt(k, 2), lee: k => `t = ${piTxt(k, 2)} s` }),
    meta: t => t.T, alto: 206, ms: 1900, pie: 'Fija el instante y suelta: el tiempo corre.',
    dib(t, v, K, p, f) {
      const vm = Math.max(...Array.from({ length: 61 }, (_, i) => Math.abs(vel(t)(TMAX * i / 60)))) * 1.1;
      const P = INTK.plano({ x0: 0, x1: TMAX, y0: -vm, y1: vm }, CV), s = v == null ? 0 : v * PI / 2 * f;
      let h = K.t(8, 16, 'velocidad v(t) en m/s', 's tm', 'start') + INTK.ejes(K, P, { dx: PI, dy: 0, etx: 't', ety: '', rotx: x => piTxt(Math.round(x / PI), 1) });
      h += areaS(K, P, vel(t), 0, s) + INTK.curva(K, P, vel(t), 'la gr');
      if (v != null) h += K.l(P.X(s), CV.y, P.X(s), CV.y + CV.h, 'lm d');
      // El riel: de lo a hi metros.
      const [lo, hi] = rango(t), m = Math.max(1, (hi - lo) * 0.06), X = y => 34 + (y - (lo - m)) / (hi - lo + 2 * m) * 272, yr = 178;
      h += K.l(34, yr, 306, yr, 'lm gr') + K.l(X(0), yr - 6, X(0), yr + 6, 'lm') + (Math.abs(X(t.N) - X(0)) > 30 ? K.t(X(0), yr + 18, '0', 's tm') : '')
        + K.l(X(t.N), yr - 30, X(t.N), yr + 6, 'lo gr') + K.t(X(t.N), yr + 18, `${N(t.N)} m`, 's to');
      const xc = X(v == null ? 0 : pos(t)(s));
      h += K.r(xc - 14, yr - 22, 28, 14, 'fk', 3) + K.c(xc - 8, yr - 5, 4, 'fn') + K.c(xc + 8, yr - 5, 4, 'fn');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.f(f * 3 - 2, K.t(332, 200, `en t = ${piTxt(v, 2)}: s = ${N(pos(t)(v * PI / 2))} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const y = pos(t)(v * PI / 2); return Math.abs(y - t.N) < 1e-9 ? (t.otra || (v === 0 ? 'En t = 0 el carrito apenas sale; se pide cuándo vuelve a estar ahí.' : 'En ese instante también está ahí, pero no es el que se pide.')) : `En t = ${piTxt(v, 2)} s el carrito está en ${N(y)} m, no en ${N(t.N)} m.`; },
    cuenta: t => `$s(${piTex(t.T, 2)}) = \\int_0^{${piTex(t.T, 2)}} v(t)\\,dt = ${t.Ntex || T(t.N)}$`,
  });
})();
;
//#archivo js/games/int-escena-11.js
// Cálculo Integral · juegos de la lección int-11 «Potencias trigonométricas» (spec 2026-12-07-curso-calculo-integral). Con una
// potencia impar se guarda un factor y se usa sen² + cos² = 1; con las dos pares, el ángulo medio (una onda de doble frecuencia
// alrededor de ½); tan y sec van en pareja (1 + tan² = sec²); un producto de ondas se parte en una suma, y en un periodo completo
// las frecuencias distintas son ortogonales. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y
// las piezas XPK; sin lienzo ni colores propios.
(() => {
  const PI = Math.PI;
  const N = (v, d = 3) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  const P_ = v => (v < 0 ? `(${T(v)})` : T(v));                  // con paréntesis si es negativo
  // Rótulos del eje x en fracciones de π (marcas cada π/4 o π/2).
  const PIS = { 1: 'π/4', 2: 'π/2', 3: '3π/4', 4: 'π', 5: '5π/4', 6: '3π/2', 7: '7π/4', 8: '2π' };
  const piT = v => PIS[Math.round(v / (PI / 4))] || '';
  // ∫ₐᵇ f por Simpson (n par): basta para comprobar valores exactos a 1e-9.
  const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
  // Área con signo de g entre a y b: lo de arriba con `pos`, lo de abajo con `neg`.
  const areaSigno = (K, P, g, a, b, pos = 'fa', neg = 'ff') => INTK.area(K, P, x => Math.max(0, g(x)), a, b, pos, () => 0, 160) + INTK.area(K, P, x => Math.min(0, g(x)), a, b, neg, () => 0, 160);
  const piTex = k => (k === 0 ? '0' : k === 1 ? '\\pi' : k === -1 ? '-\\pi' : `${k}\\pi`);
  const piUni = k => (k === 0 ? '0' : k === 1 ? 'π' : k === -1 ? '−π' : `${N(k)}π`);

  // ------------------------------------------------------------------ piezas que se arrastran a una cuenta (guardar un factor)
  // Arriba la integral y sus factores en fichitas; abajo tres lugares con su rótulo. Al comprobar se marca el factor que se guarda,
  // se agrupan los demás y sale la integral en u.   params { titulo, et: [3 rótulos], metas, fichas, mira: [3], trampas, res, ok }
  const SL = [58, 170, 282].map(x => ({ x, y: 150, w: 104, h: 36 }));
  const rotulaCuenta = (name, figura) => XG.rotula(name, {
    slots: () => SL, fichas: p => p.fichas, metas: p => p.metas, alto: () => 208,
    texto: p => `${p.et.map((e, i) => `${e} ${p.metas[i]}`).join('; ')}: $${p.resTex}$`,
    fondo(K, p, f) {
      let h = K.t(170, 18, p.titulo, 'ta') + figura(K, p, f);
      h += SL.map((s, i) => K.t(s.x, 124, p.et[i], 's tm')).join('');
      return h + K.f(f, K.t(170, 198, p.res, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // Potencia impar de sen o cos: una fila de factores; al comprobar uno se aparta (se guarda) y los demás se juntan de a dos.
  //   params extra { tiles: ['sen x', …], guarda (índice del que se guarda), pares: [[i, j, rótulo], …] }
  rotulaCuenta('trigpot-guarda-factor', (K, p, f) => {
    const n = p.tiles.length, w = 40, x0 = 170 - (n * 44 - 4) / 2;
    let h = '';
    p.tiles.forEach((t, i) => {
      const x = x0 + i * 44, sale = i === p.guarda ? 12 * f : 0;
      h += K.r(x, 34 + sale, w, 24, i === p.guarda && f > 0.5 ? 'fo' : 'fn', 4) + K.t(x + w / 2, 50 + sale, t, 's');
    });
    h += K.f(f, p.pares.map(([i, j, et]) => { const a = x0 + i * 44, b = x0 + j * 44 + w; return K.l(a, 64, b, 64, 'lo') + K.t((a + b) / 2, 80, et, 's to'); }).join('')
      + K.t(x0 + p.guarda * 44 + w / 2, 98, 'se guarda', 's to'));
    return h;
  });

  // tan y sec: el triángulo de cateto 1 y ángulo x (lados tan x y sec x) con la identidad y las dos derivadas.
  //   params extra { lineas: [3 renglones a la derecha del triángulo] }
  rotulaCuenta('trigpot-tan-sec', (K, p, f) => {
    const A = [26, 100], B = [126, 100], C = [126, 38];
    let h = K.p([A, B, C], 'fn') + K.l(...A, ...B, 'la gr') + K.l(...B, ...C, 'la gr') + K.l(...A, ...C, 'la gr')
      + K.r(116, 90, 10, 10, 'fn', 0) + K.arc(26, 100, 24, 0, 32, 'lm') + K.t(58, 94, 'x', 's tm')
      + K.t(76, 114, '1', 's tm') + K.t(132, 74, 'tan x', 's tm', 'start') + K.t(70, 62, 'sec x', 's tm', 'end');
    h += p.lineas.map((l, i) => K.t(176, 46 + i * 22, l, `s ${i === 0 ? 'ta' : 'tm'}`, 'start')).join('');
    return h + K.f(f, K.l(176, 54, 300, 54, 'lo'));
  });

  // ------------------------------------------------------------------------ el ángulo medio: armar cos²x como onda de doble frecuencia
  // La meta (fn²x) está dibujada; se arrastra la línea media c (punto en x = π/4, donde cos 2x = 0) y la cresta (punto en x = π,
  // donde la curva vale c + A). La curva del estudiante, c + A·cos 2x, se mueve en vivo.   params { fn: 'cos' | 'sen', c0, A0, c, A }
  const B2 = { x0: 0, x1: 1.25 * PI, y0: -1.6, y1: 2.1 }, C2 = { x: 34, y: 26, w: 280, h: 196 };
  const meta2 = p => (p.fn === 'cos' ? x => Math.cos(x) ** 2 : x => Math.sin(x) ** 2);
  const nom2 = p => (p.fn === 'cos' ? 'cos²x' : 'sen²x'), otro2 = p => (p.fn === 'cos' ? 'sen²x' : 'cos²x');
  const tex2 = p => (p.fn === 'cos' ? '\\cos^2 x' : '\\operatorname{sen}^2 x');
  XG.figura('trigpot-onda-media', {
    ini: p => ({ c: p.c0, A: p.A0 }),
    manijas: () => {
      const P = INTK.plano(B2, C2);
      return [{ k: 'c', min: -0.5, max: 1, paso: 0.25, rot: () => 'c', en: v => [P.X(PI / 4), P.Y(v.c)], de: (x, y) => P.y(y) },
        { k: 'A', min: -1, max: 1, paso: 0.25, rot: () => 'A', en: v => [P.X(PI), P.Y(v.c + v.A)], de: (x, y, v) => P.y(y) - v.c }];
    },
    ok: (v, p) => v.c === p.c && v.A === p.A,
    sol: p => ({ c: p.c, A: p.A }),
    texto: p => `$${tex2(p)} = \\tfrac{1}{2} ${p.A < 0 ? '-' : '+'} \\tfrac{1}{2}\\cos 2x$`,
    alto: () => 240, pie: 'Arrastra c (la línea media) y A (la cresta).',
    dib(v, K, p, f) {
      const P = INTK.plano(B2, C2), bien = v.c === p.c && v.A === p.A;
      let h = INTK.ejes(K, P, { dx: PI / 4, dy: 1, rotx: piT, etx: 'x', ety: 'y' })
        + INTK.curva(K, P, meta2(p), 'la gr') + K.t(P.X(PI / 2), P.Y(meta2(p)(PI / 2)) - 8, nom2(p), 's ta')
        + K.l(P.X(0), P.Y(v.c), P.X(P.x1), P.Y(v.c), 'lm d') + INTK.curva(K, P, x => v.c + v.A * Math.cos(2 * x), 'lf gr')
        + K.t(8, 16, 'tu curva: c + A·cos 2x', 's tf', 'start');
      return h + K.f(f, K.t(332, 16, `${N(v.c)} + ${N(v.A)}·cos 2x ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + (bien ? '' : INTK.curva(K, P, x => p.c + p.A * Math.cos(2 * x), 'lo d')));
    },
    lee: v => `$c + A\\cos 2x = ${T(v.c)} + ${P_(v.A)}\\cos 2x$`,
    aviso(v, p) {
      if (v.c === p.c && v.A === -p.A) return `Esa curva es ${otro2(p)}: el signo de A está al revés. Mira cuánto vale ${nom2(p)} en x = 0.`;
      if (v.c === 2 * p.c && v.A === 2 * p.A) return `Esa curva llega a 2: es 2·${nom2(p)}. Falta el factor ½ del ángulo medio.`;
      if (v.c === 0) return 'Con línea media 0 la curva baja de cero, pero un cuadrado nunca es negativo.';
      if (v.c !== p.c) return `La línea media no cuadra: ${nom2(p)} oscila entre 0 y 1, y su línea media está a la mitad.`;
      return `La línea media va bien; falta la amplitud: en x = 0 tu curva vale c + A y la meta vale ${p.fn === 'cos' ? 1 : 0}.`;
    },
    bien: p => `${nom2(p)} = ½ ${p.A < 0 ? '−' : '+'} ½·cos 2x: una onda de doble frecuencia alrededor de ½.`,
  });

  // ------------------------------------------------------------------------- la altura media: el rectángulo que iguala el área
  // Sobre [0, π] la curva y un rectángulo de base π; se arrastra su altura h. Al comprobar se ve la línea de la altura media.
  //   params { fn: 'c4' | 'sc2', y1, min, max, paso, ini, sol, solTex, areaTex, trampas: { h: aviso } }
  const C3 = { x: 34, y: 30, w: 270, h: 168 };
  const F3 = { c4: x => Math.cos(x) ** 4, sc2: x => (Math.sin(x) * Math.cos(x)) ** 2 };
  const TX3 = { c4: '\\cos^4 x', sc2: '\\operatorname{sen}^2 x\\cos^2 x' }, NO3 = { c4: 'cos⁴x', sc2: 'sen²x cos²x' };
  const p3 = p => INTK.plano({ x0: 0, x1: PI, y0: 0, y1: p.y1 }, C3);
  XG.figura('trigpot-nivel-cuarta', {
    ini: p => ({ h: p.ini }),
    manijas: p => { const P = p3(p); return [{ k: 'h', min: p.min, max: p.max, paso: p.paso, rot: () => 'h', en: v => [P.X(PI), P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.solTex}$: $\\int_0^{\\pi} ${TX3[p.fn]}\\,dx = ${p.areaTex} = \\pi \\cdot ${p.solTex}$`,
    alto: () => 246, pie: 'Arrastra la altura h del rectángulo.',
    dib(v, K, p, f) {
      const P = p3(p), F = F3[p.fn], area = simpson(F, 0, PI), bien = v.h === p.sol;
      let h = INTK.ejes(K, P, { dx: PI / 4, dy: p.y1 > 0.7 ? 0.25 : 0.125, rotx: piT, etx: 'x', ety: 'y' })
        + INTK.area(K, P, F, 0, PI, 'fa') + K.r(P.X(0), P.Y(v.h), P.X(PI) - P.X(0), P.Y(0) - P.Y(v.h), 'fn', 0)
        + K.l(P.X(0), P.Y(v.h), P.X(PI), P.Y(v.h), 'lf gr') + INTK.curva(K, P, F, 'la gr')
        + K.t(8, 16, `curva: ${NO3[p.fn]}`, 's ta', 'start') + K.t(150, 16, `rectángulo: π · ${N(v.h)}`, 's tf', 'start');
      return h + K.f(f, K.l(P.X(0), P.Y(p.sol), P.X(PI), P.Y(p.sol), 'lo d')
        + K.t(332, 238, `área = ${N(area, 3)}; π·h = ${N(PI * v.h, 3)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\pi \\cdot ${T(v.h)} = ${T(PI * v.h)}$; $\\int_0^{\\pi} ${TX3[p.fn]}\\,dx = ${p.areaTex} \\approx ${T(simpson(F3[p.fn], 0, PI))}$`,
    aviso: (v, p) => p.trampas[String(v.h)] || (v.h < p.sol ? 'El rectángulo queda corto: la curva encierra más área. Usa el ángulo medio para calcularla.' : 'El rectángulo se pasa: la curva encierra menos área. Usa el ángulo medio para calcularla.'),
    bien: p => `La altura media es ${N(p.sol)}: lo que la curva tiene de más arriba llena lo que le falta abajo.`,
  });

  // ------------------------------------------------------------------------------- el detector de frecuencias: ortogonalidad
  // Una señal hecha de senos y cosenos; se elige la frecuencia n de la sonda sen(nx). Al comprobar se pinta el producto con su área
  // neta en [0, 2π]: solo sobrevive el término sen(nx) de la señal.   params { terms: [[coef, 'sen' | 'cos', k]], s (rótulo), meta, ini, sol }
  const C5a = { x: 34, y: 24, w: 280, h: 62 }, C5b = { x: 34, y: 112, w: 280, h: 72 };
  const sen5 = p => x => p.terms.reduce((s, [a, fn, k]) => s + a * (fn === 'sen' ? Math.sin(k * x) : Math.cos(k * x)), 0);
  const I5 = (p, n) => p.terms.filter(([, fn, k]) => fn === 'sen' && k === n).reduce((s, [a]) => s + a, 0);   // en múltiplos de π
  const amp5 = p => p.terms.reduce((s, [a]) => s + Math.abs(a), 0) + 0.5;
  XG.figura('trigpot-detector', {
    ini: p => ({ n: p.ini }),
    manijas: () => [{ k: 'n', min: 1, max: 6, paso: 1, et: 'frecuencia n de la sonda sen(nx)' }],
    ok: (v, p) => v.n === p.sol,
    sol: p => ({ n: p.sol }),
    texto: p => `$n = ${p.sol}$: $\\int_0^{2\\pi} s(x)\\operatorname{sen}(${p.sol}x)\\,dx = ${piTex(p.meta)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const a = amp5(p), S = sen5(p), PA = INTK.plano({ x0: 0, x1: 2 * PI, y0: -a, y1: a }, C5a), PB = INTK.plano({ x0: 0, x1: 2 * PI, y0: -1.25, y1: 1.25 }, C5b);
      const PC = INTK.plano({ x0: 0, x1: 2 * PI, y0: -a, y1: a }, C5b), n = v.n, g = x => S(x) * Math.sin(n * x), k = I5(p, n), bien = n === p.sol;
      let h = K.t(8, 14, `señal: ${p.s}`, 's ta', 'start') + INTK.ejes(K, PA, { dx: PI / 2, dy: 0, rotx: piT, etx: '', ety: '' }) + INTK.curva(K, PA, S, 'la gr');
      h += INTK.ejes(K, PB, { dx: PI / 2, dy: 0, rotx: piT, etx: 'x', ety: '' });
      h += K.f(1 - f, K.t(8, 104, `sonda: sen ${n}x`, 's tf', 'start') + INTK.curva(K, PB, x => Math.sin(n * x), 'lf gr'));
      return h + K.f(f, areaSigno(K, PC, g, 0, 2 * PI) + INTK.curva(K, PC, g, 'lo')
        + K.t(8, 104, `s(x)·sen ${n}x: área neta = ${piUni(k)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\int_0^{2\\pi} s(x)\\operatorname{sen}(${v.n}x)\\,dx = ${piTex(I5(p, v.n))}$`,
    aviso(v, p) {
      const k = I5(p, v.n), cos = p.terms.find(([, fn, q]) => fn === 'cos' && q === v.n);
      if (k !== 0) return `Con n = ${v.n} da ${piUni(k)}: sobrevive el término sen ${v.n}x de la señal, con su coeficiente.`;
      if (cos) return `El término ${N(cos[0])}cos ${v.n}x tiene esa frecuencia, pero seno por coseno da 0 en un periodo completo.`;
      return `La señal no tiene un término sen ${v.n}x: cada producto de frecuencias distintas da área neta 0.`;
    },
    bien: (v, p) => `Solo sobrevive el término de la misma frecuencia: ∫ a·sen²(nx) = aπ. Los demás son ortogonales a la sonda.`,
  });

  // ---------------------------------------------------------------------------- producto a suma: dos ondas que lo reconstruyen
  // Se ve sen(mx)·cos(kx); con dos reglas se eligen las frecuencias de ½[sen(ax) + sen(bx)], que se dibuja encima en vivo.
  //   params { m, k, a0, b0 }   (la meta: {a, b} = {m + k, m − k}, en cualquier orden)
  const C6 = { x: 34, y: 26, w: 280, h: 150 };
  const ab6 = p => [p.m + p.k, p.m - p.k];
  const ok6 = (v, p) => { const [s, r] = ab6(p); return (v.a === s && v.b === r) || (v.a === r && v.b === s); };
  XG.figura('trigpot-producto-suma', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: 0, max: 10, paso: 1, et: 'frecuencia a de la primera onda' }, { k: 'b', min: 0, max: 10, paso: 1, et: 'frecuencia b de la segunda onda' }],
    ok: ok6,
    sol: p => { const [s, r] = ab6(p); return { a: s, b: r }; },
    texto: p => { const [s, r] = ab6(p); return `$\\operatorname{sen} ${p.m}x\\cos ${p.k}x = \\tfrac{1}{2}[\\operatorname{sen} ${s}x + \\operatorname{sen} ${r}x]$`; },
    alto: () => 282,
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: PI, y0: -1.2, y1: 1.2 }, C6), bien = ok6(v, p), [s, r] = ab6(p);
      let h = INTK.ejes(K, P, { dx: PI / 4, dy: 1, rotx: piT, etx: 'x', ety: '' })
        + INTK.curva(K, P, x => Math.sin(p.m * x) * Math.cos(p.k * x), 'la gr') + K.t(8, 16, `sen ${p.m}x · cos ${p.k}x`, 's ta', 'start')
        + INTK.curva(K, P, x => (Math.sin(v.a * x) + Math.sin(v.b * x)) / 2, 'lf gr d') + K.t(332, 16, `½[sen ${v.a}x + sen ${v.b}x]`, 's tf', 'end');
      return h + K.f(f, K.t(332, 184, bien ? 'las dos curvas coinciden ✓' : `la buena: ½[sen ${s}x + sen ${r}x] ✗`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + (bien ? '' : INTK.curva(K, P, x => (Math.sin(s * x) + Math.sin(r * x)) / 2, 'lo d')));
    },
    lee: v => `$\\tfrac{1}{2}[\\operatorname{sen} ${v.a}x + \\operatorname{sen} ${v.b}x]$`,
    aviso(v, p) {
      const [s, r] = ab6(p), q = [v.a, v.b];
      if ((v.a === p.m && v.b === p.k) || (v.a === p.k && v.b === p.m)) return 'Esas son las frecuencias de los factores. Al multiplicar ondas, las frecuencias se suman y se restan.';
      if (q.includes(p.m * p.k)) return `Las frecuencias no se multiplican (${p.m}·${p.k}): se suman y se restan.`;
      if (q.includes(s)) return 'Una de las dos va bien, la suma de las frecuencias; la otra es su resta.';
      if (q.includes(r)) return 'Una de las dos va bien, la resta de las frecuencias; la otra es su suma.';
      return 'Usa sen A cos B = ½[sen(A + B) + sen(A − B)] con A y B las frecuencias de los factores.';
    },
    bien: () => 'sen A cos B = ½[sen(A + B) + sen(A − B)]: el producto es la mitad de la suma de dos ondas.',
  });

  // ----------------------------------------------------------- en movimiento: el calentador que acumula la energía de su potencia
  // Potencia P(t) = A·fn(wπt)^pot en kW; la energía es el área bajo P (kW·s = kJ). Se fija cuántos segundos queda encendido y al
  // soltar corre el tiempo: el área se pinta y la barra de energía sube hasta la raya de N kJ.
  //   tiro { q, A, fn, pot, w, tex, N, T, Tmax, otra? }
  const CT = { x: 30, y: 30, w: 186, h: 130 }, TQ = { x: 252, y: 30, w: 66, h: 130 };
  const pot7 = t => s => t.A * (t.fn === 'sen' ? Math.sin(t.w * PI * s) : Math.cos(t.w * PI * s)) ** t.pot;
  const E7 = (t, s) => (s > 0 ? Math.round(simpson(pot7(t), 0, s) * 1e6) / 1e6 : 0);
  const Emax = t => E7(t, t.Tmax) * 1.06;
  const yT = (t, e) => TQ.y + TQ.h - e / Emax(t) * TQ.h;
  XG.tiros('trigpot-calentador', {
    perilla: t => ({ et: 'segundos encendido', min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} s` }),
    meta: t => t.T, alto: 200, ms: 1800, pie: 'Fija los segundos y suelta: el calentador se enciende.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.Tmax, y0: 0, y1: t.A * 1.12 }, CT), F = pot7(t), s = v == null ? 0 : v * f, Es = E7(t, s);
      let h = INTK.ejes(K, P, { dx: 1, dy: t.A > 10 ? 4 : 2, etx: 't', ety: 'kW' }) + K.t(CT.x, 16, 'potencia P(t)', 's tm', 'start');
      if (s > 0) h += INTK.area(K, P, F, 0, s, 'fa', () => 0, 200);
      h += INTK.curva(K, P, F, 'la gr');
      if (v != null) h += K.l(P.X(s), P.Y(0), P.X(s), P.Y(P.y1), 'lm d');
      h += K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + K.r(TQ.x, yT(t, Es), TQ.w, TQ.y + TQ.h - yT(t, Es), 'fa', 2)
        + K.l(TQ.x - 6, yT(t, t.N), TQ.x + TQ.w + 6, yT(t, t.N), 'lo gr') + K.t(TQ.x - 8, yT(t, t.N) + 4, `${t.N} kJ`, 's to', 'end')
        + K.t(TQ.x + TQ.w / 2, 16, 'energía', 's tm') + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 16, `${N(Es, 1)} kJ`, 's tm');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(CT.x, 194, `t = ${N(s, 1)} s`, 's tm', 'start') + K.f(f * 3 - 2, K.t(CT.x + CT.w, 194, `a los ${v} s: ${N(E7(t, v), 1)} kJ`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla(t, v) {
      const e = E7(t, v);
      if (Math.abs(e - t.N) < 1e-6) return t.otra;
      if (Math.abs(v * t.A - t.N) < 1e-9) return `Así sería si la potencia fuera siempre ${t.A} kW, el pico. La potencia media es menor.`;
      return `Con ${v} s el calentador entrega ${N(e, 2)} kJ, ${e > t.N ? 'más' : 'menos'} de ${t.N} kJ.`;
    },
    cuenta: t => `$\\int_0^{${t.T}} ${t.tex}\\,dt = ${t.N}$ kJ`,
  });
})();
;
//#archivo js/games/int-escena-12.js
// Cálculo Integral · juegos de la lección int-12 «Sustitución trigonométrica» (spec 2026-12-07-curso-calculo-integral). Una raíz
// √(a² − x²), √(a² + x²) o √(x² − a²) es un lado de un triángulo rectángulo: con x = a sen θ, a tan θ o a sec θ la identidad
// pitagórica se come la raíz; el triángulo de referencia devuelve a x, los límites se pasan a θ, un término en x se arregla
// completando el cuadrado, y el círculo y la elipse salen de un cuarto de círculo. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const raiz = n => { const r = Math.round(Math.sqrt(n)); return r * r === n ? String(r) : `√${n}`; };
  const raizT = n => { const r = Math.round(Math.sqrt(n)); return r * r === n ? String(r) : `\\sqrt{${n}}`; };
  const RAD = { 0: '0', 15: 'π/12', 30: 'π/6', 45: 'π/4', 60: 'π/3', 75: '5π/12', 90: 'π/2' };
  const RADT = { 0: '0', 15: '\\tfrac{\\pi}{12}', 30: '\\tfrac{\\pi}{6}', 45: '\\tfrac{\\pi}{4}', 60: '\\tfrac{\\pi}{3}', 75: '\\tfrac{5\\pi}{12}', 90: '\\tfrac{\\pi}{2}' };
  const sen = g => Math.sin(g * Math.PI / 180), cos = g => Math.cos(g * Math.PI / 180);
  // El primer lugar mal puesto decide el aviso de un juego de rótulos.
  const avisoRot = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ------------------------------------------------------------------------- qué sustitución le toca a cada raíz
  // Tres raíces en tarjetas; se arrastra a cada una su sustitución. Al comprobar sale la identidad que se come la raíz.
  //   params { cards, metas, fichas, ids (identidad de cada una), queda (la raíz sin raíz), mira: [× 3], trampas, ok }
  const CX = [62, 170, 278];
  XG.rotula('trisust-elige', {
    slots: () => CX.map(x => ({ x, y: 166, w: 100, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => p.cards.map((c, i) => `${c} → ${p.metas[i]}`).join('; '),
    fondo(K, p, f) {
      let h = '';
      CX.forEach((x, i) => {
        h += K.r(x - 50, 22, 100, 42, 'fn', 8) + K.t(x, 48, p.cards[i], 'ta') + K.l(x, 70, x, 136, 'lm d');
        h += K.f(1 - f, K.t(x, 100, '¿x = ?', 's tm'));
        h += K.f(f, K.t(x, 92, p.ids[i], 's tg') + K.t(x, 114, `queda ${p.queda[i]}`, 's to'));
      });
      return h + K.t(170, 14, 'cada raíz y su sustitución', 's tm');
    },
    aviso: avisoRot,
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- el cuarto de círculo: x = a sen θ es la sombra
  // Un punto sobre el cuarto de círculo de radio a; θ se mide desde el eje vertical. Su sombra en el eje es x = a sen θ y su altura,
  // √(a² − x²) = a cos θ. Se arrastra el punto al θ que da la x pedida.   params { a, xv, sol (grados), ini, trampa, mira: [corto, largo], ok }
  const QX = 56, QY = 204, QR = 164;
  const qpt = t => [QX + QR * sen(t), QY - QR * cos(t)];
  XG.figura('trisust-cuarto', {
    ini: p => ({ t: p.ini }),
    manijas: () => [{ k: 't', min: 0, max: 90, paso: 15, rot: () => 'θ', en: v => qpt(v.t), de: (x, y) => Math.atan2(x - QX, QY - y) * 180 / Math.PI }],
    ok: (v, p) => v.t === p.sol,
    sol: p => ({ t: p.sol }),
    texto: p => `$\\theta = ${RADT[p.sol]}$: $x = ${p.a}\\operatorname{sen}${RADT[p.sol]} = ${p.xv}$ y $\\sqrt{${p.a * p.a} - x^2} = ${p.a}\\cos${RADT[p.sol]}$`,
    alto: () => 244, pie: 'Arrastra el punto por el círculo: θ se abre desde el eje vertical.',
    dib(v, K, p, f) {
      const [px, py] = qpt(v.t), bien = v.t === p.sol;
      let h = K.sec(QX, QY, QR, 0, 90, 'fn') + K.l(QX, QY, QX + QR + 22, QY, 'lm') + K.l(QX, QY, QX, QY - QR - 8, 'lm') + K.arc(QX, QY, QR, 0, 90, 'la gr');
      h += K.t(QX, QY + 16, '0', 's tm') + K.t(QX + QR, QY + 16, `${p.a}`, 's tm') + K.t(QX - 8, QY - QR + 4, `${p.a}`, 's tm', 'end');
      h += K.l(QX, QY, px, py, 'lm') + K.l(px, py, px, QY, 'lg gr') + K.l(QX, QY, px, QY, 'lo gr');
      if (v.t >= 15) { const m = K.at(QX, QY, 50, 90 - v.t / 2); h += K.arc(QX, QY, 34, 90 - v.t, 90, 'la') + K.t(m[0], m[1] + 4, 'θ', 's ta'); }
      if (px - QX > 30) h += K.t((QX + px) / 2, QY + 32, 'x', 's to');
      if (QY - py > 24) h += K.t(px + 8, (py + QY) / 2 + 4, 'altura', 's tg', 'start');
      h += K.t(8, 16, `x = ${p.a} sen θ; se busca x = ${N(p.xv)}`, 's ta', 'start') + K.t(332, 16, `θ = ${v.t}° = ${RAD[v.t]}`, 's ta', 'end');
      const X = QX + p.xv / p.a * QR;
      return h + K.f(f, K.l(X, QY - QR, X, QY, 'lo d') + K.c(px, QY, 5, bien ? 'fo' : 'fF')
        + K.t(332, 34, `altura = √(${p.a * p.a} − x²) = ${p.a} cos θ = ${N(p.a * cos(v.t))}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$x = ${p.a}\\operatorname{sen}${RADT[v.t]} = ${N(p.a * sen(v.t), 3).replace('−', '-')}$`,
    aviso: (v, p) => (v.t === 90 - p.sol ? p.trampa : p.a * sen(v.t) < p.xv ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el triángulo de referencia
  // Se arrastran dos esquinas (catetos enteros de 1 a 7) hasta que la razón de θ sea la de la sustitución: sen θ = x/a, tan θ = x/a o
  // sec θ = x/a. Al comprobar, el triángulo bueno sale con sus lados en términos de x.
  //   params { tipo: 'sen' | 'tan' | 'sec', a, xv, ini: [ad, op], sol: [ad, op], trampa (catetos al revés), casi, mira, ok }
  const TX = 44, TY = 222, TU = 25;
  const cumple = (ad, op, p) => {
    const h2 = ad * ad + op * op;
    return p.tipo === 'sen' ? op * op * p.a * p.a === p.xv * p.xv * h2 : p.tipo === 'tan' ? op * p.a === p.xv * ad : h2 * p.a * p.a === p.xv * p.xv * ad * ad;
  };
  const razon = (ad, op, tipo) => (tipo === 'sen' ? [op, raiz(ad * ad + op * op)] : tipo === 'tan' ? [op, ad] : [raiz(ad * ad + op * op), ad]);
  // Lados del triángulo bueno en términos de x: [adyacente, opuesto, hipotenusa] y la otra razón.
  const enX = p => {
    const a2 = p.a * p.a;
    if (p.tipo === 'sen') return { lados: [`√(${a2} − x²)`, 'x', `${p.a}`], otra: `cos θ = √(${a2} − x²)/${p.a}` };
    if (p.tipo === 'tan') return { lados: [`${p.a}`, 'x', `√(x² + ${a2})`], otra: `sen θ = x/√(x² + ${a2})` };
    return { lados: [`${p.a}`, `√(x² − ${a2})`, 'x'], otra: `tan θ = √(x² − ${a2})/${p.a}` };
  };
  const triangulo = (K, ad, op, cls, lados, tcls) => {
    const B = [TX + ad * TU, TY], C = [B[0], TY - op * TU], L = Math.hypot(ad, op), nx = -op / L, ny = -ad / L;
    let h = K.l(TX, TY, B[0], B[1], cls) + K.l(B[0], B[1], C[0], C[1], cls) + K.l(TX, TY, C[0], C[1], cls);
    if (lados) h += K.t((TX + B[0]) / 2, TY + 16, lados[0], tcls) + K.t(B[0] + 16, (TY + C[1]) / 2 + 4, lados[1], tcls, 'start')
      + K.t((TX + C[0]) / 2 + nx * 12, (TY + C[1]) / 2 + ny * 12, lados[2], tcls, 'end');
    return h;
  };
  XG.figura('trisust-triangulo', {
    ini: p => ({ ad: p.ini[0], op: p.ini[1] }),
    manijas: () => [
      { k: 'ad', min: 1, max: 7, paso: 1, en: v => [TX + v.ad * TU, TY], de: x => (x - TX) / TU },
      { k: 'op', min: 1, max: 7, paso: 1, en: v => [TX + v.ad * TU, TY - v.op * TU], de: (x, y) => (TY - y) / TU },
    ],
    ok: (v, p) => cumple(v.ad, v.op, p),
    sol: p => ({ ad: p.sol[0], op: p.sol[1] }),
    texto: p => { const [ad, op] = p.sol, e = enX(p); return `$\\${p.tipo === 'sen' ? 'operatorname{sen}' : p.tipo}\\theta = \\tfrac{${p.xv}}{${p.a}}$: catetos ${ad} y ${op}, hipotenusa ${raiz(ad * ad + op * op)}; en $x$: ${e.otra}`; },
    alto: () => 246, pie: 'Arrastra las dos esquinas: la del ángulo recto y la de arriba.',
    dib(v, K, p, f) {
      const B = [TX + v.ad * TU, TY], C = [B[0], TY - v.op * TU], [n, d] = razon(v.ad, v.op, p.tipo), ang = Math.atan2(v.op, v.ad) * 180 / Math.PI, m = K.at(TX, TY, 44, ang / 2);
      let h = K.p([[TX, TY], B, C], 'fn') + K.pl([[B[0] - 10, TY], [B[0] - 10, TY - 10], [B[0], TY - 10]], 'lm');
      h += K.arc(TX, TY, 30, 0, ang, 'la') + K.t(m[0] + 2, m[1] + 5, 'θ', 's ta', 'start');
      h += triangulo(K, v.ad, v.op, 'la gr');
      h += K.f(1 - f, K.t((TX + B[0]) / 2, TY + 16, `${v.ad}`, 's tm') + K.t(B[0] + 16, (TY + C[1]) / 2 + 4, `${v.op}`, 's tm', 'start')
        + K.t((TX + C[0]) / 2 - v.op / Math.hypot(v.ad, v.op) * 12, (TY + C[1]) / 2 - v.ad / Math.hypot(v.ad, v.op) * 12, raiz(v.ad * v.ad + v.op * v.op), 's tm', 'end'));
      h += K.t(8, 16, `x = ${p.a} ${p.tipo} θ, con x = ${p.xv}`, 's ta', 'start') + K.t(8, 34, `${p.tipo} θ = ${n}/${d}`, 's tm', 'start');
      const bien = cumple(v.ad, v.op, p), e = enX(p);
      return h + K.f(f, triangulo(K, p.sol[0], p.sol[1], 'lo d', e.lados, 's to')
        + K.t(332, 16, `${p.tipo} θ = x/${p.a} = ${p.xv}/${p.a}`, `s ${bien ? 'to' : 'tf'}`, 'end') + K.t(332, 34, e.otra, 's to', 'end'));
    },
    lee: (v, p) => { const [n, d] = razon(v.ad, v.op, p.tipo).map(s => String(s).replace(/√(\d+)/, '\\sqrt{$1}')); return `$\\${p.tipo === 'sen' ? 'operatorname{sen}' : p.tipo}\\theta = \\tfrac{${n}}{${d}}$`; },
    aviso: (v, p) => (cumple(v.op, v.ad, p) ? p.trampa : (p.tipo === 'sen' ? v.op === p.xv : v.ad === p.a) ? p.casi : p.mira),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- los límites también se cambian
  // La franja de x = xa a x = xb bajo el cuarto de círculo; con x = a sen θ se arrastran sus límites en θ. Al comprobar salen los
  // radios en esos ángulos.   params { a, h, sub, xa, xb, xav, xbv, ta, tb, metas, fichas, mira: [× 2], trampas, ok }
  const LX = 30, LY = 206, LR = 150;
  const lpt = t => [LX + LR * sen(t), LY - LR * cos(t)];
  XG.rotula('trisust-limites', {
    slots: () => [{ x: 270, y: 112, w: 96, h: 36 }, { x: 270, y: 182, w: 96, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 230,
    texto: p => `$x = ${p.xa} \\to \\theta = ${RADT[p.ta]}$; $x = ${p.xb} \\to \\theta = ${RADT[p.tb]}$`.replace(/(\d)√(\d)/g, '$1\\sqrt{$2}'),
    fondo(K, p, f) {
      const X = x => LX + x / p.a * LR, alt = x => Math.sqrt(Math.max(0, p.a * p.a - x * x)) / p.a * LR, pts = [];
      for (let i = 0; i <= 30; i++) { const x = p.xav + (p.xbv - p.xav) * i / 30; pts.push([X(x), LY - alt(x)]); }
      let h = K.p([...pts, [X(p.xbv), LY], [X(p.xav), LY]], 'fa') + K.l(LX, LY, LX + LR + 14, LY, 'lm') + K.l(LX, LY, LX, LY - LR - 8, 'lm') + K.arc(LX, LY, LR, 0, 90, 'la gr');
      h += K.l(X(p.xav), LY - 3, X(p.xav), LY + 3, 'lm') + K.t(X(p.xav), LY + 16, p.xa, 's tm') + K.t(X(p.xbv), LY + 16, p.xb, 's tm');
      h += K.t(8, 16, `∫ ${p.h} dx, de x = ${p.xa} a x = ${p.xb}`, 's ta', 'start') + K.t(8, 34, `con ${p.sub}: ¿de qué θ a qué θ?`, 's tm', 'start');
      h += K.t(270, 84, `θ de abajo (x = ${p.xa})`, 's tm') + K.t(270, 154, `θ de arriba (x = ${p.xb})`, 's tm');
      let r = '';
      for (const t of [p.ta, p.tb]) { const [qx, qy] = lpt(t), m = K.at(LX, LY, 46 + (t === p.tb ? 20 : 0), 90 - t / 2); r += K.l(LX, LY, qx, qy, 'lo gr') + K.c(qx, qy, 4, 'fo') + K.l(qx, qy, qx, LY, 'lo d') + K.arc(LX, LY, 30 + (t === p.tb ? 20 : 0), 90 - t, 90, 'lo') + K.t(m[0], m[1] + 4, RAD[t], 's to'); }
      return h + K.f(f, r + K.t(270, 222, `sen θ = x/${p.a}`, 's to'));
    },
    aviso: avisoRot,
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- completar el cuadrado
  // Se arrastra el vértice (h, k) de y = (x − h)² + k; la cuenta se desarrolla sola. Meta: x² + bx + c. Al comprobar sale la
  // parábola buena y la sustitución que queda.   params { b, c, hmin, hmax, kmin, kmax, ini: [h, k], ok }
  const sgn = (v, x = '') => (v < 0 ? ` − ${-v}${x}` : v > 0 ? ` + ${v}${x}` : '');
  const poli = (b, c) => `x²${sgn(b, 'x')}${sgn(c)}`;
  const cuad = h => (h < 0 ? `(x + ${-h})²` : h > 0 ? `(x − ${h})²` : 'x²');
  const cuadT = h => (h < 0 ? `(x + ${-h})^2` : h > 0 ? `(x - ${h})^2` : 'x^2');
  const poliT = (b, c) => poli(b, c).replace(/²/g, '^2').replace(/−/g, '-');
  const pq = p => INTK.plano({ x0: p.hmin - 1.5, x1: p.hmax + 1.5, y0: -1, y1: p.kmax + 3 }, { x: 34, y: 44, w: 280, h: 176 });
  const vert = p => ({ h: -p.b / 2, k: p.c - p.b * p.b / 4 });
  XG.figura('trisust-cuadrado', {
    ini: p => ({ h: p.ini[0], k: p.ini[1] }),
    manijas: p => { const P = pq(p); return [{ k: ['h', 'k'], min: [p.hmin, p.kmin], max: [p.hmax, p.kmax], paso: 1, en: v => [P.X(v.h), P.Y(v.k)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => { const s = vert(p); return v.h === s.h && v.k === s.k; },
    sol: p => vert(p),
    texto: p => { const s = vert(p); return `$${poliT(p.b, p.c)} = ${cuadT(s.h)} + ${s.k}$: con $u = ${cuadT(s.h).replace('^2', '').replace(/[()]/g, '')}$ queda $\\sqrt{u^2 + ${s.k}}$, $u = ${raizT(s.k)}\\tan\\theta$`; },
    alto: () => 250, pie: 'Arrastra el vértice de la parábola: la cuenta se desarrolla sola.',
    dib(v, K, p, f) {
      const P = pq(p), s = vert(p), bien = v.h === s.h && v.k === s.k;
      let h = INTK.ejes(K, P, { dx: 2, dy: 2, rejilla: true, etx: 'x', ety: 'y' }) + INTK.curva(K, P, x => (x - v.h) ** 2 + v.k, 'la gr');
      h += K.t(8, 16, `meta: ${poli(p.b, p.c)}`, 's ta', 'start') + K.t(8, 34, `${cuad(v.h)}${sgn(v.k)} = ${poli(-2 * v.h, v.h * v.h + v.k)}`, 's tm', 'start');
      const u = cuad(s.h).replace('²', '').replace(/[()]/g, '');
      return h + K.f(f, INTK.curva(K, P, x => x * x + p.b * x + p.c, 'lo d') + K.c(P.X(s.h), P.Y(s.k), 5, 'fo')
        + K.t(332, 16, `${cuad(s.h)} + ${s.k}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(170, 242, `√(${poli(p.b, p.c)}) = √(${cuad(s.h)} + ${s.k}) → ${u} = ${raiz(s.k)} tan θ`, 's to'));
    },
    lee: (v, p) => `$${cuadT(v.h)}${sgn(v.k).replace('−', '-')} = ${poliT(-2 * v.h, v.h * v.h + v.k)}$`,
    aviso: (v, p) => {
      const s = vert(p), mitad = p.b / 2;
      if (v.h === s.h) return `El término en x ya está: ${cuad(s.h)} da x²${sgn(p.b, 'x')}${sgn(mitad * mitad)}. El número que sumaste para completar se resta: k = ${p.c} − ${mitad * mitad}.`;
      if (v.h === -s.h) return `Ojo con el signo: ${cuad(v.h)} da ${poli(-2 * v.h, v.h * v.h)}, con el término en x al revés.`;
      if (Math.abs(v.h) === Math.abs(p.b)) return `Va la mitad del coeficiente de x: (x − h)² da −2hx, así que h es la mitad de ${Math.abs(p.b)}, con su signo.`;
      return `El término en x de (x − h)² es −2hx: tiene que dar ${p.b}x. Busca h con eso antes de mover k.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el área de la elipse
  // El círculo de radio a (punteado) y la elipse de semiejes a y b; se arrastra b. Al comprobar, cada franja vertical de la elipse
  // es b/a de la del círculo y sale el área πab.   params { a, meta (área en unidades de π), sol, ini, casi, trampa, mira: [menos, más], ok }
  const EX = 170, EY = 140, EU = 28;
  XG.figura('trisust-elipse', {
    ini: p => ({ b: p.ini }),
    manijas: () => [{ k: 'b', min: 0.5, max: 4, paso: 0.5, rot: () => 'b', en: v => [EX, EY - v.b * EU], de: (x, y) => (EY - y) / EU }],
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $\\pi \\cdot ${p.a} \\cdot ${p.sol} = ${p.meta}\\pi$`,
    alto: () => 262, pie: 'Arrastra la b hacia arriba o hacia abajo: la elipse se estira.',
    dib(v, K, p, f) {
      const A = p.a * EU, B = v.b * EU, pts = [], bien = v.b === p.sol;
      for (let i = 0; i < 72; i++) { const s = i / 72 * 2 * Math.PI; pts.push([EX + A * Math.cos(s), EY - B * Math.sin(s)]); }
      let h = K.arc(EX, EY, A, 0, 360, 'lm d') + K.p(pts, 'fa') + K.l(EX - A - 10, EY, EX + A + 10, EY, 'lm') + K.l(EX, EY - A - 6, EX, EY + A + 6, 'lm');
      h += K.t(EX + A / 2, EY + 16, `a = ${p.a}`, 's tm') + K.t(EX + 18, EY - B / 2 + 4, `b = ${N(v.b)}`, 's ta', 'start');
      h += K.t(8, 16, `meta: área = ${p.meta}π`, 's ta', 'start') + K.t(8, 34, `círculo: π·${p.a}² = ${p.a * p.a}π`, 's tm', 'start');
      let fr = '';
      for (const k of [-3, -2, -1, 1, 2, 3].map(j => j * p.a / 4)) {
        const yc = Math.sqrt(p.a * p.a - k * k) * EU, ye = yc * v.b / p.a, x = EX + k * EU;
        fr += K.l(x, EY, x, EY - yc, 'lm d') + K.l(x, EY, x, EY - ye, 'lo gr');
      }
      return h + K.f(f, fr + K.t(332, 16, `área = π·${p.a}·${N(v.b)} = ${N(p.a * v.b)}π`, `s ${bien ? 'to' : 'tf'}`, 'end') + K.t(332, 34, `franjas × b/${p.a}`, 's to', 'end'));
    },
    lee: (v, p) => `$A = \\pi \\cdot ${p.a} \\cdot ${v.b} = ${p.a * v.b}\\pi$`,
    aviso: (v, p) => (v.b === p.casi ? p.trampa : p.a * v.b < p.meta ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- en movimiento: el carrito que frena
  // Velocidad v(t) = a²c / (t² + a²)^{3/2}; con t = a tan θ el recorrido es s(T) = cT / √(T² + a²) (nunca pasa de c). Se fija el
  // segundo en que el carrito llega a la bandera y al soltar corre el tiempo: el área bajo v se pinta y el carrito avanza.
  //   tiro { q, a, c, D (metros de la bandera), T, Tmax }
  const VT = (t, s) => t.a * t.a * t.c / (s * s + t.a * t.a) ** 1.5;
  const ST = (t, s) => t.c * s / Math.sqrt(s * s + t.a * t.a);
  const CV = { x: 40, y: 26, w: 270, h: 96 }, PX = 30, PW = 280, PY = 170;
  const pv = t => INTK.plano({ x0: 0, x1: t.Tmax, y0: 0, y1: t.c / t.a * 1.2 }, CV);
  const pista = (t, m) => PX + m / t.c * PW;
  XG.tiros('trisust-carrito', {
    perilla: t => ({ et: 'segundo en que llega a la bandera', min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} s` }),
    meta: t => t.T, alto: 214, ms: 1800, pie: 'Fija el segundo y suelta: el tiempo corre.',
    dib(t, v, K, p, f) {
      const P = pv(t), s = v == null ? 0 : v * f, pos = ST(t, s), cx = pista(t, pos), paso = t.c > 8 ? 2 : 1;
      let h = INTK.ejes(K, P, { dx: t.Tmax > 10 ? 3 : 1, dy: 1, etx: 't', ety: 'v(t)' }) + INTK.area(K, P, x => VT(t, x), 0, s, 'fa') + INTK.curva(K, P, x => VT(t, x), 'la gr');
      if (v != null) h += K.l(P.X(s), P.Y(0), P.X(s), P.Y(P.y1), 'lm d');
      h += K.l(PX, PY, PX + PW, PY, 'lm gr') + K.l(PX + PW, PY - 10, PX + PW, PY + 4, 'lm d');
      for (let m = 0; m <= t.c + 1e-9; m += paso) h += K.l(pista(t, m), PY, pista(t, m), PY + 4, 'lm') + K.t(pista(t, m), PY + 16, `${m}`, 's tm');
      const fx = pista(t, t.D);
      h += K.l(fx, PY, fx, PY - 32, 'lo gr') + K.p([[fx, PY - 32], [fx + 14, PY - 27], [fx, PY - 22]], 'fo') + K.t(fx + 4, PY - 36, `${t.D} m`, 's to', 'start');
      h += K.r(cx - 12, PY - 15, 24, 11, 'fk', 3) + K.c(cx - 7, PY - 3, 3, 'fn') + K.c(cx + 7, PY - 3, 3, 'fn');
      h += K.t(332, 14, `nunca pasa de ${t.c} m`, 's tm', 'end');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(PX, 206, `t = ${N(s, 1)} s · ${N(pos, 2)} m`, 's tm', 'start') + K.f(f * 3 - 2, K.t(PX + PW, 206, `a los ${v} s: ${N(ST(t, v), 2)} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const m = ST(t, v); return `A los ${v} s el carrito va en ${N(m, 2)} m, ${m > t.D ? 'más allá de' : 'antes de'} la bandera de ${t.D} m.`; },
    cuenta: t => `$\\int_0^{${t.T}} v(t)\\,dt = \\tfrac{${t.c}t}{\\sqrt{t^2 + ${t.a * t.a}}}\\Big|_0^{${t.T}} = \\tfrac{${t.c} \\cdot ${t.T}}{${raizT(t.T * t.T + t.a * t.a)}} = ${t.D}$`,
  });
})();
;
//#archivo js/games/int-escena-13.js
// Cálculo Integral · juegos de la lección int-13 «Fracciones parciales» (spec 2026-12-07-curso-calculo-integral). Una fracción
// de polinomios se desarma en fracciones parciales: primero se divide si el grado de arriba no es menor, cada factor lineal da
// A/(x − r) (y se halla tapando), un factor repetido da una fracción por potencia, un cuadrático irreducible lleva Cx + D (y se
// completa el cuadrado para el arcotangente), y ∫ dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 3) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  const fac = r => (r === 0 ? 'x' : r < 0 ? `x + ${-r}` : `x − ${r}`);          // factor x − r en Unicode
  const facT = r => (r === 0 ? 'x' : r < 0 ? `x + ${-r}` : `x - ${r}`);         // y en TeX
  // Recta y = m x + b en Unicode (para la escena) y en TeX.
  const recta = (m, b, tex) => {
    const menos = tex ? '-' : '−', mm = Math.abs(m) === 1 ? '' : N(Math.abs(m));
    let s = m === 0 ? '' : `${m < 0 ? menos : ''}${mm}x`;
    if (b !== 0 || !s) s += s ? ` ${b < 0 ? menos : '+'} ${N(Math.abs(b))}` : (b < 0 ? `${menos}${N(-b)}` : N(b));
    return s;
  };
  // Fracción apilada en la escena: arriba, raya y abajo, centrada en x.
  const frac = (K, x, y, arriba, abajo, w, cls = 'ta') => K.t(x, y - 6, arriba, cls) + K.l(x - w / 2, y, x + w / 2, y, 'lm') + K.t(x, y + 18, abajo, cls);

  // ------------------------------------------------------------------------------------ primero dividir: la recta cociente
  // f = (polinomio de grado 2)/(x − polo) = m x + b + r/(x − polo). Se arrastra una recta por dos manijas (su altura en x = 0 y en
  // x = 4) hasta que sea el cociente. Mientras se responde no se ve f; al comprobar aparece y se pega a la recta lejos del polo.
  //   params { num, polo, m, b, r, f (TeX de f), ini: { b, c }, bmin, bmax, cmin, cmax, trampa, mira: [constante, inclinación, otro], ok }
  const C1 = { x: 34, y: 56, w: 280, h: 170 }, B1 = { x0: -2, x1: 6, y0: -4, y1: 10 }, X4 = 4;
  XG.figura('fracpar-cociente', {
    ini: p => ({ ...p.ini }),
    manijas: p => { const P = INTK.plano(B1, C1); return [
      { k: 'b', min: p.bmin, max: p.bmax, paso: 1, rot: () => '0', en: v => [P.X(0), P.Y(v.b)], de: (x, y) => P.y(y) },
      { k: 'c', min: p.cmin, max: p.cmax, paso: 1, rot: () => '4', en: v => [P.X(X4), P.Y(v.c)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.b === p.b && v.c === p.m * X4 + p.b,
    sol: p => ({ b: p.b, c: p.m * X4 + p.b }),
    texto: p => `$${p.f} = ${recta(p.m, p.b, true)} + \\tfrac{${p.r}}{${facT(p.polo)}}$: el cociente es $y = ${recta(p.m, p.b, true)}$`,
    alto: () => 244, pie: 'Arrastra la recta por sus dos puntos: en x = 0 y en x = 4.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), m = (v.c - v.b) / X4, bien = v.b === p.b && m === p.m;
      const F = x => p.m * x + p.b + p.r / (x - p.polo);
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + K.l(P.X(p.polo), P.Y(P.y1), P.X(p.polo), P.Y(P.y0), 'lm d')
        + K.t(P.X(p.polo) + 4, P.Y(P.y1) + 12, `x = ${N(p.polo)}`, 's tm', 'start')
        + K.t(8, 16, `f(x) = (${p.num}) / (${fac(p.polo)})`, 's ta', 'start')
        + K.t(8, 36, `tu cociente: y = ${recta(m, v.b)}`, 's tf', 'start');
      h += INTK.curva(K, P, x => m * x + v.b, 'lf gr');
      return h + K.f(f, INTK.curva(K, P, F, 'la gr', P.x0, p.polo - 0.01) + INTK.curva(K, P, F, 'la gr', p.polo + 0.01, P.x1)
        + (bien ? '' : INTK.curva(K, P, x => p.m * x + p.b, 'lo d'))
        + K.t(332, 36, `f = ${recta(p.m, p.b)} + ${p.r}/(${fac(p.polo)}) ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu recta: $y = ${recta((v.c - v.b) / X4, v.b, true)}$; el cociente es $${recta(p.m, p.b, true)}$ y sobra $\\tfrac{${p.r}}{${facT(p.polo)}}$`,
    aviso: (v, p) => {
      const m = (v.c - v.b) / X4;
      if (m === p.m && v.b === 0) return p.trampa;
      if (m === p.m) return p.mira[0];
      if (v.b === p.b) return p.mira[1];
      return p.mira[2];
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ tapar: un número por factor lineal
  // (a x + c)/((x − r₁)(x − r₂)) = A/(x − r₁) + B/(x − r₂). Se arrastran A y B. Al comprobar se tapa cada factor y se evalúa el
  // resto en su raíz.   params { a, c, r: [r₁, r₂], metas: [A, B], fichas, trampas, mira: [para A, para B], ok }
  const vale = (p, i) => { const [r1, r2] = i ? [p.r[1], p.r[0]] : p.r; return [(p.a * r1 + p.c), (r1 - r2)]; };
  const numTxt = p => recta(p.a, p.c);
  XG.rotula('fracpar-tapa', {
    slots: () => [{ x: 204, y: 82, w: 54, h: 34 }, { x: 296, y: 82, w: 54, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => `$A = ${p.metas[0].replace('−', '-')}$, $B = ${p.metas[1].replace('−', '-')}$`,
    fondo(K, p, f) {
      let h = K.t(8, 22, 'Tapa un factor y evalúa el resto en su raíz', 's tm', 'start');
      h += K.t(80, 94, numTxt(p), 'ta') + K.l(20, 100, 140, 100, 'lm') + K.t(52, 122, `(${fac(p.r[0])})`, 'ta') + K.t(108, 122, `(${fac(p.r[1])})`, 'ta');
      h += K.t(154, 106, '=', 'ta') + K.l(176, 104, 232, 104, 'lm') + K.t(204, 124, fac(p.r[0]), 'ta') + K.t(250, 106, '+', 'ta')
        + K.l(268, 104, 324, 104, 'lm') + K.t(296, 124, fac(p.r[1]), 'ta');
      const f1 = Math.min(1, 2 * f), f2 = Math.max(0, 2 * f - 1);
      const linea = i => { const r = p.r[i], [u, w] = vale(p, i); return `x = ${N(r)}: (${N(u)}) / (${N(w)}) = ${p.metas[i]}`; };
      return h + K.f(f1, K.r(25, 106, 54, 22, 'fg', 4) + K.t(8, 160, `Tapa (${fac(p.r[0])}) y pon ${linea(0)}`, 's to', 'start'))
        + K.f(f2, K.r(81, 106, 54, 22, 'fg', 4) + K.t(8, 184, `Tapa (${fac(p.r[1])}) y pon ${linea(1)}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el molde: una fracción por cada potencia
  // Se arrastra el denominador de cada fracción parcial del molde A/□ + B/□ + (Cx + D)/□ (las dos primeras pueden ir en cualquier
  // orden). Al comprobar se cuentan las constantes contra el grado de abajo.
  //   params { num, den, metas: [lineal, lineal al cuadrado, cuadrático], fichas, grado, solo, trampas, mira, ok }
  const CM = [62, 170, 278];
  const juzgaMolde = (q, p) => {
    const a = q[0][0], b = q[1][0], par = a !== b && [a, b].includes(p.metas[0]) && [a, b].includes(p.metas[1]);
    return [par || a === p.metas[0], par || b === p.metas[1], q[2][0] === p.metas[2]];
  };
  XG.rotula('fracpar-molde', {
    slots: () => CM.map(x => ({ x, y: 132, w: 88, h: 34 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196, juzga: juzgaMolde,
    texto: p => `$\\tfrac{A}{${p.tex[0]}} + \\tfrac{B}{${p.tex[1]}} + \\tfrac{Cx + D}{${p.tex[2]}}$`,
    fondo(K, p, f) {
      let h = frac(K, 170, 46, p.num, p.den, 170);
      h += K.t(8, 104, '=', 'ta', 'start') + ['A', 'B', 'Cx + D'].map((t, i) => K.t(CM[i], 104, t, 'ta') + K.l(CM[i] - 44, 112, CM[i] + 44, 112, 'lm')).join('')
        + K.t(116, 116, '+', 'ta') + K.t(224, 116, '+', 'ta');
      return h + K.f(f, K.t(170, 182, `${p.grado} constantes (A, B, C, D) = grado ${p.grado} de abajo`, 's to'));
    },
    aviso: (q, p) => {
      if (q[0][0] === q[1][0]) return p.solo;
      const i = juzgaMolde(q, p).findIndex(x => !x);
      return p.trampas?.[q[i][0]] || p.mira[i < 2 ? 0 : 1];
    },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------------- polo doble: A/(x − a) + B/(x − a)²
  // Dos reglas fijan A y B; la suma se dibuja en vivo. Al comprobar aparece la fracción dada encima.
  //   params { A, B, a, num, den, solo, signo, mira: [falta A, falta B, otro], ok }
  const C4 = { x: 34, y: 40, w: 280, h: 146 }, B4 = { x0: -4, x1: 3, y0: -6, y1: 6 };
  const dobleF = (A, B, a) => x => A / (x - a) + B / ((x - a) * (x - a));
  XG.figura('fracpar-doble-polo', {
    ini: () => ({ A: 0, B: 0 }),
    manijas: () => [{ k: 'A', min: -3, max: 3, paso: 1, et: 'A, sobre la potencia 1' }, { k: 'B', min: -3, max: 3, paso: 1, et: 'B, sobre la potencia 2' }],
    ok: (v, p) => v.A === p.A && v.B === p.B,
    sol: p => ({ A: p.A, B: p.B }),
    texto: p => `$${p.f} = \\tfrac{${p.A}}{${facT(p.a)}} ${p.B < 0 ? '-' : '+'} \\tfrac{${Math.abs(p.B)}}{(${facT(p.a)})^2}$`,
    alto: () => 290, pie: 'Mueve A y B: la suma se dibuja sola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B4, C4), g = dobleF(v.A, v.B, p.a), bien = v.A === p.A && v.B === p.B;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + K.l(P.X(p.a), P.Y(P.y1), P.X(p.a), P.Y(P.y0), 'lm d')
        + K.t(8, 14, `f(x) = (${p.num}) / ${p.den}`, 's ta', 'start')
        + K.t(332, 14, `A = ${N(v.A)}   B = ${N(v.B)}`, 's tf', 'end');
      if (v.A || v.B) h += INTK.curva(K, P, g, 'lf gr', P.x0, p.a - 0.01) + INTK.curva(K, P, g, 'lf gr', p.a + 0.01, P.x1);
      else h += INTK.curva(K, P, () => 0, 'lf gr');
      const F = dobleF(p.A, p.B, p.a);
      return h + K.f(f, INTK.curva(K, P, F, 'la gr d', P.x0, p.a - 0.01) + INTK.curva(K, P, F, 'la gr d', p.a + 0.01, P.x1)
        + K.t(332, 30, bien ? 'tu suma es f ✓' : 'tu suma no es f ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu suma: $\\tfrac{${v.A}}{${facT(p.a)}} + \\tfrac{${v.B}}{(${facT(p.a)})^2}$; la buena: $A = ${p.A}$, $B = ${p.B}$`,
    aviso: (v, p) => {
      if (v.A === 0 && v.B !== 0) return p.solo;
      if (v.A === p.A && v.B === -p.B) return p.signo;
      if (v.A === p.A) return p.mira[1];
      if (v.B === p.B) return p.mira[0];
      return p.mira[2];
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- cuadrático irreducible: completar el cuadrado (vértice)
  // x² + b x + c = (x − h)² + k. Se arrastra el vértice de la parábola; al comprobar aparece la parábola dada y el arcotangente.
  //   params { b, c, ini: { h, k }, signo, mitad, sobra, mira, ok }
  const C5 = { x: 34, y: 40, w: 280, h: 170 }, B5 = { x0: -7, x1: 3, y0: -1, y1: 9 };
  const vert = p => ({ h: -p.b / 2, k: p.c - p.b * p.b / 4 });
  const cuad = (h, k, tex) => (tex ? `${h === 0 ? 'x^2' : `(${facT(h)})^2`} + ${T(k)}` : `${h === 0 ? 'x²' : `(${fac(h)})²`} + ${N(k)}`);
  XG.figura('fracpar-vertice', {
    ini: p => ({ ...p.ini }),
    manijas: () => { const P = INTK.plano(B5, C5); return [{ k: ['h', 'k'], min: [-6, 0], max: [2, 7], paso: 1, en: v => [P.X(v.h), P.Y(v.k)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => v.h === vert(p).h && v.k === vert(p).k,
    sol: p => vert(p),
    texto: p => { const { h, k } = vert(p); return `$x^2 + ${p.b}x + ${p.c} = ${cuad(h, k, true)}$, así $\\int \\tfrac{dx}{x^2 + ${p.b}x + ${p.c}} = \\tfrac{1}{${T(Math.sqrt(k))}}\\arctan\\tfrac{${facT(h)}}{${T(Math.sqrt(k))}} + C$`; },
    alto: () => 244, pie: 'Arrastra el vértice de la parábola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B5, C5), s = vert(p), bien = v.h === s.h && v.k === s.k;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true })
        + K.t(8, 14, `x² + ${p.b}x + ${p.c} = (x − h)² + k`, 's ta', 'start')
        + K.t(332, 30, `tu forma: ${cuad(v.h, v.k)}`, 's tf', 'end')
        + INTK.curva(K, P, x => (x - v.h) ** 2 + v.k, 'lf gr');
      return h + K.f(f, INTK.curva(K, P, x => x * x + p.b * x + p.c, 'la gr d')
        + K.t(8, 238, `${cuad(s.h, s.k)} ${bien ? '✓' : '✗'}: nunca toca el eje → arctan`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const s = vert(p); return `Tu forma: $${cuad(v.h, v.k, true)}$; la de $x^2 + ${p.b}x + ${p.c}$ es $${cuad(s.h, s.k, true)}$`; },
    aviso: (v, p) => {
      const s = vert(p);
      if (v.h === -s.h) return p.signo;
      if (v.h === -p.b) return p.mitad;
      if (v.h === s.h) return p.sobra;
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el área bajo 1/(x² − a²): hasta dónde llega
  // ∫ desde lo hasta b de dx/(x² − a²) = (1/2a) ln[((b − a)/(b + a)) · ((lo + a)/(lo − a))]. Se arrastra b hasta que el área sea
  // (1/2a) ln k. El área se pinta en vivo; su valor sale al comprobar.   params { a, lo, k, b0, b1, ini, sol, mira: [falta, sobra], ok }
  const C6 = { x: 34, y: 44, w: 280, h: 160 };
  const razon = (p, b) => ((b - p.a) / (b + p.a)) * ((p.lo + p.a) / (p.lo - p.a));
  const areaA = (p, b) => Math.log(razon(p, b)) / (2 * p.a);
  const pl6 = p => INTK.plano({ x0: p.a, x1: p.b1 + 0.5, y0: 0, y1: Math.ceil(16 / (p.lo * p.lo - p.a * p.a)) / 10 }, C6);
  XG.figura('fracpar-area-limite', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = pl6(p); return [{ k: 'b', min: p.b0, max: p.b1, paso: 0.5, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $\\int_{${p.lo}}^{${p.sol}} \\tfrac{dx}{x^2 - ${p.a * p.a}} = \\tfrac{1}{${2 * p.a}}\\ln ${p.k}$`,
    alto: () => 236, pie: 'Arrastra b: el área desde el borde izquierdo se pinta sola.',
    dib(v, K, p, f) {
      const P = pl6(p), F = x => 1 / (x * x - p.a * p.a), A = areaA(p, v.b), meta = Math.log(p.k) / (2 * p.a), bien = v.b === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.1, etx: 'x', ety: '' }) + INTK.area(K, P, F, p.lo, v.b, 'fa') + INTK.curva(K, P, F, 'la gr', p.a + 0.05, P.x1)
        + K.l(P.X(p.lo), P.Y(0), P.X(p.lo), P.Y(F(p.lo)), 'lm d')
        + K.t(8, 16, `f(x) = 1 / (x² − ${p.a * p.a})`, 's ta', 'start')
        + K.t(332, 16, `meta: área = (1/${2 * p.a}) ln ${p.k}`, 's ta', 'end');
      return h + K.f(f, K.t(332, 34, `área = ${N(A)}; meta ≈ ${N(meta)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.l(P.X(v.b), P.Y(0), P.X(v.b), P.Y(F(v.b)), 'lo gr'));
    },
    lee: (v, p) => `$\\int_{${p.lo}}^{${v.b}} \\tfrac{dx}{x^2 - ${p.a * p.a}} = \\tfrac{1}{${2 * p.a}}\\ln ${T(razon(p, v.b))} \\approx ${T(areaA(p, v.b))}$`,
    aviso: (v, p) => (areaA(p, v.b) < Math.log(p.k) / (2 * p.a) ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- en movimiento: la población que crece con freno (logística)
  // dP/dt = (ln B / K) P (K − P). Con fracciones parciales, P/(K − P) = c · Bᵗ con c = P₀/(K − P₀). Se fija la hora y al soltar el
  // tiempo corre: la curva crece y la barra se llena.   tiro { q, K, P0, B, N, T, Tmax, que, u (unidad de tiempo) }
  const CP = { x: 40, y: 30, w: 196, h: 140 }, BAR = { x: 266, y: 30, w: 50, h: 140 };
  const pob = (t, s) => { const c = t.P0 / (t.K - t.P0), e = c * t.B ** s; return t.K * e / (1 + e); };
  const plP = t => INTK.plano({ x0: 0, x1: t.Tmax, y0: 0, y1: t.K * 1.1 }, CP);
  XG.tiros('fracpar-poblacion', {
    perilla: t => ({ et: 'tiempo en que llega a la raya', min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} ${t.u}` }),
    meta: t => t.T, alto: 210, ms: 1800, pie: 'Fija el tiempo y suelta: el reloj corre.',
    dib(t, v, K, p, f) {
      const P = plP(t), s = v == null ? 0 : v * f, Ps = pob(t, s), yb = q => BAR.y + BAR.h - q / (t.K * 1.1) * BAR.h;
      let h = INTK.ejes(K, P, { dx: 1, dy: t.K / 2, etx: 't', ety: 'P' }) + K.t(CP.x, 16, `${t.que} (tope ${t.K})`, 's tm', 'start')
        + K.l(P.X(0), P.Y(t.N), P.X(t.Tmax), P.Y(t.N), 'lo d') + K.l(P.X(0), P.Y(t.K), P.X(t.Tmax), P.Y(t.K), 'lm d');
      if (s > 0.01) h += INTK.curva(K, P, x => pob(t, x), 'la gr', 0, s);
      h += K.c(P.X(s), P.Y(Ps), 5, 'fk');
      h += K.r(BAR.x, BAR.y, BAR.w, BAR.h, 'fn', 4) + K.r(BAR.x, yb(Ps), BAR.w, BAR.y + BAR.h - yb(Ps), 'fa', 2)
        + K.l(BAR.x - 6, yb(t.N), BAR.x + BAR.w + 6, yb(t.N), 'lo gr') + K.t(BAR.x - 8, yb(t.N) + 4, `${t.N}`, 's to', 'end')
        + K.t(BAR.x + BAR.w / 2, BAR.y + BAR.h + 16, `${Math.round(Ps)}`, 's tm');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(CP.x, 204, `t = ${N(s, 1)} ${t.u}`, 's tm', 'start')
        + K.f(f * 3 - 2, K.t(CP.x + CP.w, 204, `con t = ${v}: ${Math.round(pob(t, v))}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const q = Math.round(pob(t, v)); return `Con t = ${v} ${t.u} hay unas ${q}, ${q > t.N ? 'más' : 'menos'} de ${t.N}. Despeja t en P/(K − P) = c·Bᵗ.`; },
    cuenta: t => `$\\tfrac{P}{${t.K} - P} = \\tfrac{${t.P0}}{${t.K - t.P0}}\\cdot ${t.B}^t$; con $P = ${t.N}$: $${t.B}^t = ${t.B ** t.T}$, $t = ${t.T}$ ${t.u}`,
  });
})();
;
//#archivo js/games/int-escena-14.js
// Cálculo Integral · juegos de la lección int-14 «Trapecio y Simpson» (spec 2026-12-07-curso-calculo-integral). Integrar con
// números: el trapecio une con rectas los puntos de la curva (pesos 1 2 2 … 2 1 y Δx/2), Simpson los une de tres en tres con
// parábolas (pesos 1 4 2 4 … 4 1 y Δx/3, n par), la concavidad dice si el trapecio se pasa o se queda corto y las cotas del error
// dicen cuántas franjas hacen falta. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con INTK y XPK.
(() => {
  const N = (v, d) => INTK.num(v, d);
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;
  // f(x) = c₀ + c₁x + c₂x² … (la función va en los parámetros como coeficientes).
  const F = c => x => c.reduce((s, a, k) => s + a * x ** k, 0);
  const integra = (c, a, b) => c.reduce((s, q, k) => s + q * (b ** (k + 1) - a ** (k + 1)) / (k + 1), 0);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d] || d).join('');
  const rango = n => Array.from({ length: n }, (_, i) => i);
  const pesosT = n => rango(n + 1).map(i => (i === 0 || i === n ? 1 : 2));
  const pesosS = n => rango(n + 1).map(i => (i === 0 || i === n ? 1 : i % 2 ? 4 : 2));
  // Regla del trapecio o de Simpson con valores igualmente espaciados (paso h).
  const reglaT = (ys, h) => h / 2 * ys.reduce((s, y, i) => s + pesosT(ys.length - 1)[i] * y, 0);
  const reglaS = (ys, h) => h / 3 * ys.reduce((s, y, i) => s + pesosS(ys.length - 1)[i] * y, 0);

  // ------------------------------------------------------------------------- los techos del trapecio
  // Cada corte xᵢ tiene un vértice que se sube o se baja; los techos son las rectas entre vértices vecinos. Vale cuando cada
  // vértice toca la curva: entonces el área de los trapecios es Tₙ.  v { h0, h1, … }
  //   params { c, et, a, b, n, B, dy, ph, h0, mira: { bordes, otro }, ok }
  const C1 = { x: 34, y: 26, w: 286, h: 170 };
  const P1 = p => INTK.plano(p.B, C1);
  const xs1 = p => rango(p.n + 1).map(i => r6(p.a + i * (p.b - p.a) / p.n));
  const ys1 = p => xs1(p).map(x => r6(F(p.c)(x)));
  const hs1 = (v, p) => rango(p.n + 1).map(i => v[`h${i}`]);
  const T1 = (hs, p) => reglaT(hs, (p.b - p.a) / p.n);
  XG.figura('trapecio-nodos', {
    ini: p => Object.fromEntries(rango(p.n + 1).map(i => [`h${i}`, p.h0])),
    manijas: p => { const P = P1(p); return xs1(p).map((x, i) => ({ k: `h${i}`, min: 0, max: p.B.y1, paso: p.ph, en: v => [P.X(x), P.Y(v[`h${i}`])], de: (px, py) => P.y(py) })); },
    ok: (v, p) => ys1(p).every((y, i) => cerca(v[`h${i}`], y)),
    sol: p => Object.fromEntries(ys1(p).map((y, i) => [`h${i}`, y])),
    texto: p => { const y = ys1(p), n = p.n; return `$T_{${n}} = \\tfrac{${N((p.b - p.a) / n)}}{2}\\,(${N(y[0])} + 2(${y.slice(1, -1).map(q => N(q)).join(' + ')}) + ${N(y[n])}) = ${N(T1(y, p), 3)}$`; },
    alto: () => 230, pie: 'Sube o baja cada vértice de los techos.',
    dib(v, K, p, f) {
      const P = P1(p), g = F(p.c), xs = xs1(p), hs = hs1(v, p), buenas = ys1(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 1 });
      h += K.p([[P.X(xs[0]), P.Y(0)], ...xs.map((x, i) => [P.X(x), P.Y(hs[i])]), [P.X(xs.at(-1)), P.Y(0)]], 'fa');
      xs.forEach((x, i) => { h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(hs[i]), 'lm'); });
      h += K.pl(xs.map((x, i) => [P.X(x), P.Y(hs[i])]), 'la gr') + INTK.curva(K, P, g, 'lg gr', p.a, p.b);
      h += K.t(8, 14, p.et, 's tg', 'start') + K.t(332, 14, `${p.n} franjas de ${N((p.b - p.a) / p.n)}`, 's tm', 'end');
      let rev = '';
      buenas.forEach((y, i) => { const si = cerca(hs[i], y); rev += K.c(P.X(xs[i]), P.Y(y), 5, si ? 'fo' : 'fF') + K.t(P.X(xs[i]), P.Y(Math.max(hs[i], y)) - 10, si ? '✓' : '✗', `s ${si ? 'to' : 'tf'}`); });
      rev += K.t(332, 32, `T${sub(p.n)} = ${N(T1(hs, p), 3)}   área exacta ≈ ${N(integra(p.c, p.a, p.b), 3)}`, 's ta', 'end');
      return h + K.f(f, rev);
    },
    lee: (v, p) => `$T_{${p.n}} = ${N(T1(hs1(v, p), p), 3)}$`,
    aviso(v, p) {
      const hs = hs1(v, p), y = ys1(p), mal = rango(p.n + 1).filter(i => !cerca(hs[i], y[i]));
      if (mal.every(i => i === 0 || i === p.n)) return p.mira.bordes;
      return `${p.mira.otro} Revisa el vértice en x = ${N(xs1(p)[mal[0]])}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- trapecio y punto medio encierran el área
  // Una curva cóncava hacia arriba y otra hacia abajo: en cada fila se arrastra la estimación que queda por debajo del área A y
  // la que queda por encima.  params { filas: [{ c, a, b, n, B, et }], metas, fichas, mira, trampas, ok }
  const yF = i => 14 + i * 104;
  const C2 = i => ({ x: 22, y: yF(i) + 12, w: 120, h: 72 });
  const medio2 = (g, a, b, n) => INTK.suma(g, a, b, n, 'medio');
  const trap2 = (g, a, b, n) => reglaT(rango(n + 1).map(i => g(a + i * (b - a) / n)), (b - a) / n);
  XG.rotula('trapecio-medio-encierra', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 192, y: yF(i) + 48, w: 64, h: 40 }, { x: 302, y: yF(i) + 48, w: 64, h: 40 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => p.filas.map((r, i) => `${r.et}: ${p.metas[2 * i]} ≤ A ≤ ${p.metas[2 * i + 1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const P = INTK.plano(r.B, C2(i)), g = F(r.c), dx = (r.b - r.a) / r.n, xs = rango(r.n + 1).map(k => r.a + k * dx);
      let h = (i ? K.l(8, yF(i) - 6, 332, yF(i) - 6, 'ls') : '') + K.l(P.X(r.B.x0), P.Y(0), P.X(r.B.x1), P.Y(0), 'lm') + K.l(P.X(r.a), P.Y(0), P.X(r.a), P.Y(r.B.y1), 'lm');
      h += K.f(f, INTK.rects(K, P, g, r.a, r.b, r.n, 'medio', 'fg') + K.p([[P.X(r.a), P.Y(0)], ...xs.map(x => [P.X(x), P.Y(g(x))]), [P.X(r.b), P.Y(0)]], 'fa')
        + K.pl(xs.map(x => [P.X(x), P.Y(g(x))]), 'la'));
      h += INTK.curva(K, P, g, 'lg gr', r.a, r.b) + K.t(8, yF(i) + 8, r.et, 's ta', 'start');
      h += K.t(247, yF(i) + 53, '≤ A ≤', 'tm');
      return h + K.f(f, K.t(247, yF(i) + 88, `M${sub(r.n)} = ${N(medio2(g, r.a, r.b, r.n))}  A ≈ ${N(integra(r.c, r.a, r.b))}  T${sub(r.n)} = ${N(trap2(g, r.a, r.b, r.n))}`, 's tm'));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- Simpson como una altura media
  // Sobre dos franjas, Simpson cambia la curva por la parábola que pasa por sus tres puntos. Su área es la de un rectángulo de
  // base 2Δx y altura (f₀ + 4f₁ + f₂)/6: se sube o se baja esa altura.  v { h }
  //   params { c, et, a, b, B, dy, ph, h0, mira: { prom, trap, medio, otro }, ok }
  const C3 = { x: 34, y: 26, w: 286, h: 170 };
  const P3 = p => INTK.plano(p.B, C3);
  const ys3 = p => [p.a, (p.a + p.b) / 2, p.b].map(x => r6(F(p.c)(x)));
  const h3 = p => { const [a, m, b] = ys3(p); return r6((a + 4 * m + b) / 6); };
  // la parábola por los tres puntos (forma de Lagrange)
  const parab = p => { const [y0, y1, y2] = ys3(p), m = (p.a + p.b) / 2, d = (p.b - p.a) / 2; return x => { const u = (x - m) / d; return y1 + (y2 - y0) / 2 * u + (y0 - 2 * y1 + y2) / 2 * u * u; }; };
  XG.figura('simpson-altura-media', {
    ini: p => ({ h: p.h0 }),
    manijas: p => { const P = P3(p), xm = p.a + 0.78 * (p.b - p.a); return [{ k: 'h', min: 0, max: p.B.y1, paso: p.ph, en: v => [P.X(xm), P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => cerca(v.h, h3(p)),
    sol: p => ({ h: h3(p) }),
    texto: p => { const [a, m, b] = ys3(p); return `$h = \\tfrac{${N(a)} + 4 \\cdot ${N(m)} + ${N(b)}}{6} = ${N(h3(p))}$; área $= ${N(p.b - p.a)} \\cdot ${N(h3(p))} = ${N((p.b - p.a) * h3(p))}$`; },
    alto: () => 230, pie: 'Sube o baja la tapa del rectángulo.',
    dib(v, K, p, f) {
      const P = P3(p), g = F(p.c), xs = [p.a, (p.a + p.b) / 2, p.b], ys = ys3(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 1 });
      h += K.r(P.X(p.a), P.Y(v.h), P.X(p.b) - P.X(p.a), P.Y(0) - P.Y(v.h), 'fa', 0) + K.l(P.X(p.a), P.Y(v.h), P.X(p.b), P.Y(v.h), 'la gr');
      h += INTK.curva(K, P, parab(p), 'lm d', p.a, p.b) + INTK.curva(K, P, g, 'lg gr', p.a, p.b);
      xs.forEach((x, i) => { h += K.c(P.X(x), P.Y(ys[i]), 4, 'fk') + K.t(P.X(x) + (i === 2 ? -6 : 6), P.Y(ys[i]) - 8, `f${sub(i)} = ${N(ys[i])}`, 's ta', i === 2 ? 'end' : 'start'); });
      h += K.t(8, 14, p.et, 's tg', 'start') + K.t(332, 14, `dos franjas de ${N((p.b - p.a) / 2)}`, 's tm', 'end');
      const t = h3(p), bien = cerca(v.h, t);
      return h + K.f(f, K.l(P.X(p.a), P.Y(t), P.X(p.b), P.Y(t), 'lo gr d')
        + K.t(332, 32, `(f₀ + 4f₁ + f₂)/6 = ${N(t)}`, 's to', 'end')
        + K.t(332, 50, `tu altura: ${N(v.h)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$h = ${N(v.h)}$, área $= ${N(p.b - p.a)} \\cdot ${N(v.h)} = ${N((p.b - p.a) * v.h)}$`,
    aviso(v, p) {
      const [a, m, b] = ys3(p);
      if (cerca(v.h, r6((a + m + b) / 3))) return p.mira.prom;
      if (cerca(v.h, r6((a + 2 * m + b) / 4))) return p.mira.trap;
      if (cerca(v.h, m)) return p.mira.medio;
      return p.mira.otro;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- los pesos de Simpson
  // Lecturas igualmente espaciadas (n par): bajo cada una va su peso (1, 4, 2, 4, …, 4, 1) y aparte el factor Δx/3.
  //   params { xs, ys, et, etx, ety, ymax, metas, fichas, ok }   (el último lugar es el del factor)
  const sx4 = (p, i) => 56 + i * 262 / (p.ys.length - 1);
  const C4 = { x: 56, y: 36, w: 262, h: 72 };
  const tipo4 = (p, i) => (i === p.ys.length ? 'f' : i === 0 || i === p.ys.length - 1 ? 'e' : i % 2 ? 'i' : 'p');
  const DICE4 = {
    e: 'Los extremos los toca una sola parábola: su peso es 1.',
    i: 'Las lecturas de lugar impar (x₁, x₃, …) son el centro de una parábola: su peso es 4.',
    p: 'Las lecturas de lugar par de adentro (x₂, x₄, …) son borde de dos parábolas a la vez: su peso es 2.',
    f: 'El factor de Simpson es Δx/3, porque cada parábola de dos franjas aporta Δx/3 · (1, 4, 1); el Δx/2 es del trapecio.',
  };
  XG.rotula('simpson-pesos', {
    slots: p => [...p.ys.map((_, i) => ({ x: sx4(p, i), y: 168, w: 36, h: 34 })), { x: 150, y: 222, w: 62, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 248,
    texto: p => `pesos ${p.metas.slice(0, -1).join(', ')} y factor ${p.metas.at(-1)}`,
    fondo(K, p, f) {
      const n = p.ys.length - 1, P = INTK.plano({ x0: 0, x1: n, y0: 0, y1: p.ymax }, C4), h = p.xs[1] - p.xs[0];
      let s = K.t(8, 14, p.et, 's ta', 'start') + K.l(P.X(0), P.Y(0), P.X(n), P.Y(0), 'lm');
      s += K.pl(p.ys.map((y, i) => [P.X(i), P.Y(y)]), 'lm d');
      p.ys.forEach((y, i) => { s += K.l(P.X(i), P.Y(0), P.X(i), P.Y(y), 'ls') + K.c(P.X(i), P.Y(y), 3.5, 'fk') + K.t(sx4(p, i), 128, String(p.xs[i]), 's tm') + K.t(sx4(p, i), 144, N(y), 's ta'); });
      s += K.t(8, 128, p.etx, 's tm', 'start') + K.t(8, 144, p.ety, 's tm', 'start');
      s += K.t(8, 172, 'pesos', 's tm', 'start') + K.t(8, 226, 'S =', '', 'start') + K.t(70, 226, `Δx = ${N(h)}`, 's tm', 'start') + K.t(188, 226, '· Σ peso · lectura', 's tm', 'start');
      const sum = p.ys.reduce((a, y, i) => a + pesosS(n)[i] * y, 0);
      return s + K.f(f, K.t(332, 30, `Σ = ${N(sum)};  S${sub(n)} = ${N(h)}/3 · ${N(sum)} = ${N(reglaS(p.ys, h))}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return DICE4[tipo4(p, i)]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- cuántas franjas para Simpson (n par)
  // La cota |E_S| ≤ K(b − a)⁵/(180n⁴) baja muy rápido con n; se elige el menor n que cumple el tope, y debe ser par.  v { n }
  //   params { fn, et, K, Ket, a, b, tol, B, n0, nmax, mira: { impar, poco, mas }, ok }
  const FN = { exp: Math.exp, cos: Math.cos, inv: x => 1 / x };
  const C5 = { x: 34, y: 40, w: 286, h: 140 };
  const cota5 = (p, n) => p.K * (p.b - p.a) ** 5 / (180 * n ** 4);
  const nS = p => { let n = 2; while (cota5(p, n) > p.tol) n += 2; return n; };
  XG.figura('simpson-n-par', {
    ini: p => ({ n: p.n0 }),
    manijas: p => [{ k: 'n', min: 1, max: p.nmax, paso: 1, et: 'n, el número de franjas' }],
    ok: (v, p) => v.n === nS(p),
    sol: p => ({ n: nS(p) }),
    texto: p => `$n = ${nS(p)}$: $\\tfrac{${p.Ket} \\cdot ${N(p.b - p.a)}^5}{180 \\cdot ${nS(p)}^4} \\approx ${N(cota5(p, nS(p)), 6)} \\le ${N(p.tol, 6)}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C5), g = FN[p.fn], n = Math.max(1, Math.round(v.n)), dx = (p.b - p.a) / n;
      let h = INTK.ejes(K, P, { dx: 0.5, dy: p.B.y1 / 4 });
      for (let i = 0; i < n; i++) {
        const sola = n % 2 === 1 && i === n - 1, cls = sola ? 'fF' : Math.floor(i / 2) % 2 ? 'fg' : 'fa';
        h += INTK.area(K, P, g, p.a + i * dx, p.a + (i + 1) * dx, cls) + K.l(P.X(p.a + i * dx), P.Y(0), P.X(p.a + i * dx), P.Y(g(p.a + i * dx)), 'lm');
      }
      h += INTK.curva(K, P, g, 'la gr', p.a, p.b) + K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `tope: error ≤ ${N(p.tol, 6)}`, 's tm', 'end');
      if (n % 2) h += K.t(P.X(p.b - dx / 2), P.Y(0) - 8, 'sola', 's tf');
      const c = cota5(p, n), bien = n === nS(p);
      return h + K.f(f, K.t(332, 32, `K = ${p.Ket.replace('^2', '²')}: cota con n = ${n}: ${N(c, 6)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\tfrac{${p.Ket} \\cdot ${N(p.b - p.a)}^5}{180 \\cdot ${v.n}^4} \\approx ${N(cota5(p, v.n), 6)}$`,
    aviso(v, p) {
      if (v.n % 2) return `${p.mira.impar}${cota5(p, v.n) <= p.tol ? ' La cota ya cumple, pero con n impar Simpson no se puede usar.' : ''}`;
      return v.n < nS(p) ? `${p.mira.poco} Con n = ${v.n} la cota es ${N(cota5(p, v.n), 6)}.` : p.mira.mas;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- K: el tamaño de la segunda derivada
  // La cota del trapecio usa K, el mayor valor de |f''| en [a, b]. Se arrastra el punto por la gráfica de f'' hasta donde |f''|
  // es mayor; al comprobar se dibuja |f''| y la cota K(b − a)³/(12n²).  v { x }
  //   params { c2, et, a, b, n, B, paso, x0, dy, mira: { senal, otro }, ok }
  const C6 = { x: 34, y: 36, w: 286, h: 166 };
  const P6 = p => INTK.plano(p.B, C6);
  const xs6 = p => { const l = []; for (let x = p.a; x <= p.b + 1e-9; x += p.paso) l.push(r6(x)); return l; };
  const argmax = (p, h) => xs6(p).reduce((m, x) => (h(x) > h(m) + 1e-9 ? x : m), p.a);
  const xK = p => argmax(p, x => Math.abs(F(p.c2)(x)));
  const K6 = p => Math.abs(F(p.c2)(xK(p)));
  const cota6 = p => K6(p) * (p.b - p.a) ** 3 / (12 * p.n ** 2);
  XG.figura('trapecio-cota-k', {
    ini: p => ({ x: p.x0 }),
    manijas: p => { const P = P6(p); return [{ k: 'x', min: p.a, max: p.b, paso: p.paso, en: v => [P.X(v.x), P.Y(F(p.c2)(v.x))], de: x => P.x(x) }]; },
    ok: (v, p) => cerca(v.x, xK(p)),
    sol: p => ({ x: xK(p) }),
    texto: p => `$K = |f''(${N(xK(p))})| = ${N(K6(p))}$; $|E_T| \\le \\tfrac{${N(K6(p))} \\cdot ${N(p.b - p.a)}^3}{12 \\cdot ${p.n}^2} \\approx ${N(cota6(p), 3)}$`,
    alto: () => 236, pie: 'Arrastra el punto por la gráfica de f\'\'.',
    dib(v, K, p, f) {
      const P = P6(p), g = F(p.c2), y = g(v.x), t = xK(p), bien = cerca(v.x, t);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 2, ety: "f''" });
      h += K.f(f, INTK.curva(K, P, x => Math.abs(g(x)), 'lo d', p.a, p.b) + K.c(P.X(t), P.Y(Math.abs(g(t))), 5, 'fo'));
      h += INTK.curva(K, P, g, 'la gr', p.a, p.b) + K.l(P.X(v.x), P.Y(0), P.X(v.x), P.Y(y), 'lm d');
      h += K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `f''(${N(v.x)}) = ${N(y)}`, 's tm', 'end');
      return h + K.f(f, K.t(332, 30, `K = ${N(K6(p))}; cota con n = ${p.n}: ${N(cota6(p), 3)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$|f''(${N(v.x)})| = ${N(Math.abs(F(p.c2)(v.x)))}$`,
    aviso: (v, p) => (cerca(v.x, argmax(p, F(p.c2))) ? p.mira.senal : p.mira.otro),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- en movimiento: el dron
  // Lecturas de la velocidad de un dron: se fija la distancia que da la regla del tiro (trapecio o Simpson) y al soltar el dron
  // vuela esa distancia; si es justa, aterriza en la plataforma.
  //   tiro { q, t, v, regla: 'T' | 'S', max, trampas: { valor: aviso } }
  const dist7 = t => r6((t.regla === 'S' ? reglaS : reglaT)(t.v, t.t[1] - t.t[0]));
  const C7 = { x: 40, y: 30, w: 270, h: 84 };
  const dron = (K, x, y) => K.l(x - 14, y, x + 14, y, 'la gr') + K.r(x - 7, y - 2, 14, 8, 'fk', 2) + K.c(x - 14, y - 3, 4, 'fa') + K.c(x + 14, y - 3, 4, 'fa');
  XG.tiros('simpson-dron', {
    perilla: t => ({ et: 'distancia (m)', min: 0, max: t.max, cara: v => v, lee: v => `${v} m` }),
    meta: t => Math.round(dist7(t)), alto: 214, ms: 1700, pie: 'Fija la distancia y suelta: el dron vuela.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.t.at(-1) * 1.06, y0: 0, y1: Math.max(...t.v) * 1.2 }, C7);
      let h = INTK.ejes(K, P, { dx: t.t[1] - t.t[0], dy: Math.ceil(Math.max(...t.v) / 2), etx: 't (s)', ety: 'v (m/s)' });
      h += K.pl(t.t.map((x, k) => [P.X(x), P.Y(t.v[k])]), 'lm d');
      t.t.forEach((x, k) => { h += K.c(P.X(x), P.Y(t.v[k]), 4, 'fk') + K.t(P.X(x) + 5, P.Y(t.v[k]) - 7, String(t.v[k]), 's ta', 'start'); });
      h += K.t(8, 14, t.regla === 'S' ? 'regla de Simpson' : 'regla del trapecio', 's tm', 'start');
      const X = d => 20 + 300 * d / t.max, yP = 186;
      h += K.l(20, yP, 320, yP, 'lm');
      for (let d = 0; d <= t.max; d += 10) h += K.l(X(d), yP - 3, X(d), yP + 3, 'lm') + K.t(X(d), yP + 16, String(d), 's tm');
      if (v == null) return h + dron(K, X(0), yP - 12);
      const real = dist7(t), bien = v === Math.round(real), d = v * Math.min(1, f * 1.2);
      h += K.f(f * 3 - 2, bien ? K.r(X(real) - 16, yP - 4, 32, 4, 'fo', 1) + K.t(X(real), yP - 34, `${N(real)} m`, 's to') : '');
      return h + dron(K, X(d), yP - 12 - 18 * Math.sin(Math.PI * Math.min(1, f * 1.2))) + K.t(320, 154, `${Math.round(d)} m`, 's', 'end');
    },
    falla: (t, v) => t.trampas?.[v] || `Con ${v} m te ${v > dist7(t) ? 'pasaste' : 'quedaste corto'}: usa los pesos y el factor de la regla ${t.regla === 'S' ? 'de Simpson' : 'del trapecio'}.`,
    cuenta: t => { const n = t.v.length - 1, h = t.t[1] - t.t[0], w = t.regla === 'S' ? pesosS(n) : pesosT(n);
      return `$\\tfrac{${N(h)}}{${t.regla === 'S' ? 3 : 2}}(${t.v.map((y, i) => (w[i] === 1 ? N(y) : `${w[i]} \\cdot ${N(y)}`)).join(' + ')}) = ${N(dist7(t))}$ m`; },
  });
})();
;
//#archivo js/games/int-escena-15.js
// Cálculo Integral · juegos de la lección int-15 «Intervalos infinitos» (spec 2026-12-07-curso-calculo-integral). La integral
// impropia ∫ₐ^∞ f = lím ∫ₐᵗ f: el área que se alarga y se estabiliza (converge) o crece sin tope (diverge); la regla de 1/xᵖ
// (converge si y solo si p > 1, y vale 1/(p − 1)); exponenciales; toda la recta partida en dos colas que deben converger cada una;
// que f → 0 no basta; densidades de probabilidad y la energía para escapar. Armazones de figura-kit.js (XG.figura, XG.rotula,
// XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                        // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  // Funciones de las escenas, por nombre (los parámetros solo llevan el nombre).
  const FN = {
    'x-3': x => x ** -3, 'e-3x': x => Math.exp(-3 * x), raiz: x => 1 / Math.sqrt(x), inv: x => 1 / x, 'x-2': x => x ** -2,
    log: x => 2 * x / (1 + x * x), gauss: x => 2 * x * Math.exp(-x * x),
  };
  // Área de 1 a t bajo 1/xᵖ (finita para todo t; su límite existe solo si p > 1).
  const Ap = (p, t) => (Math.abs(p - 1) < 1e-12 ? Math.log(t) : (t ** (1 - p) - 1) / (1 - p));

  // ------------------------------------------------------------------------------------- la cola que falta por pintar
  // f(x) = k/x² desde 1: se arrastra t; de 1 a t se pinta el área. Se pide el t desde el cual lo que falta (la cola de t a ∞, que
  // vale k/t) es `meta`. Al comprobar se pinta la cola y salen las cuentas.
  //   params { k, meta, ini, sol, x1, y1, trampa (t donde la altura f(t) vale meta), ok }
  const C1 = { x: 34, y: 30, w: 280, h: 186 };
  const p1 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.y1 }, C1);
  XG.figura('impropia-cola', {
    ini: p => ({ t: p.ini }),
    manijas: p => { const P = p1(p); return [{ k: 't', min: 1, max: p.x1 - 1, paso: 1, rot: () => 't', en: v => [P.X(v.t), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.t === p.sol,
    sol: p => ({ t: p.sol }),
    texto: p => `$t = ${p.sol}$: $\\int_{${p.sol}}^{\\infty} \\tfrac{${p.k}}{x^2}\\,dx = \\tfrac{${p.k}}{${p.sol}} = ${T(p.k / p.sol)}$`,
    alto: () => 240, pie: 'Arrastra t por el eje: de 1 a t el área se pinta.',
    dib(v, K, p, f) {
      const P = p1(p), F = x => p.k / (x * x), cola = p.k / v.t, bien = v.t === p.sol;
      return INTK.ejes(K, P, { dx: 1, dy: 3, etx: 'x', ety: 'f' }) + INTK.area(K, P, F, 1, v.t, 'fa')
        + K.f(f, INTK.area(K, P, F, v.t, p.x1, 'fo') + K.t(P.X(p.x1), Math.max(46, P.Y(F(v.t)) - 30), `cola = ${p.k}/${v.t} = ${N(cola)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
          + K.t(P.X(p.x1), Math.max(62, P.Y(F(v.t)) - 14), `pintado = ${N(p.k - cola)} de ${p.k}`, 's tm', 'end'))
        + INTK.curva(K, P, F, 'la gr', 1, p.x1) + K.l(P.X(v.t), P.Y(0), P.X(v.t), P.Y(Math.min(p.y1, F(v.t))), 'lo gr')
        + K.t(8, 14, `f(x) = ${p.k}/x²  ·  meta: lo que falta = ${N(p.meta)}`, 's ta', 'start');
    },
    lee: (v, p) => `$\\int_1^{${v.t}} \\tfrac{${p.k}}{x^2}\\,dx = ${T(p.k - p.k / v.t)}$; falta $\\int_{${v.t}}^{\\infty} \\tfrac{${p.k}}{x^2}\\,dx = \\lim_{s\\to\\infty}\\left(\\tfrac{${p.k}}{${v.t}} - \\tfrac{${p.k}}{s}\\right) = ${T(p.k / v.t)}$`,
    aviso: (v, p) => {
      const cola = p.k / v.t;
      if (v.t === p.trampa) return `En t = ${v.t} la altura de la curva es ${N(p.meta)}, pero lo que falta es el área de toda la cola, ${p.k}/${v.t} = ${N(cola)}: no la altura.`;
      return cola > p.meta ? `Desde t = ${v.t} todavía falta ${N(cola)} de área a la derecha: más que ${N(p.meta)}. Sigue más lejos.`
        : `Desde t = ${v.t} solo faltan ${N(cola)}: menos que ${N(p.meta)}. Te pasaste.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------------ la regla de 1/xᵖ
  // Arriba 1/xᵖ con su área desde 1 (se ve hasta x = 10); abajo, al comprobar, la función área A(t), que se estabiliza o no.
  // Se elige p para que ∫₁^∞ dx/xᵖ valga `meta`.   params { meta, sol, ini, min, max, paso, ok }
  const C2 = { x: 34, y: 24, w: 280, h: 96 }, C2b = { x: 34, y: 150, w: 280, h: 82 };
  XG.figura('impropia-umbral-p', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: p.min, max: p.max, paso: p.paso, et: 'p, el exponente de la potencia' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: $\\int_1^{\\infty} \\tfrac{dx}{x^{${p.sol}}} = \\tfrac{1}{${p.sol} - 1} = ${T(p.meta)}$`,
    alto: () => 286,
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 1.15 }, C2), G = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: p.meta * 2 }, C2b);
      const F = x => x ** -v.p, conv = v.p > 1, val = conv ? 1 / (v.p - 1) : Infinity, bien = v.p === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, P, F, 1, 10, 'fa') + INTK.curva(K, P, F, 'la gr', 1, 10)
        + K.t(332, 14, `1/xᵖ con p = ${N(v.p)}`, 's ta', 'end') + K.t(8, 14, 'el área sigue a la derecha →', 's tm', 'start');
      h += INTK.ejes(K, G, { dx: 1, dy: p.meta, etx: 't', ety: 'A(t)' }) + K.l(G.X(0), G.Y(p.meta), G.X(10), G.Y(p.meta), 'lo d')
        + K.t(G.X(10), G.Y(p.meta) - 5, `meta ${N(p.meta)}`, 's to', 'end');
      return h + K.f(f, INTK.curva(K, G, t => Ap(v.p, t), 'lf gr', 1, 10)
        + K.t(8, 268, conv ? `área de 1 a ∞ = 1/(p − 1) = ${N(val)} ${bien ? '✓' : '✗'}` : 'A(t) crece sin tope: diverge ✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => (v.p > 1 ? `$\\int_1^{\\infty} x^{-${v.p}}\\,dx = \\lim_{t\\to\\infty}\\tfrac{1 - t^{1-${v.p}}}{${v.p} - 1} = \\tfrac{1}{${v.p} - 1} = ${T(1 / (v.p - 1))}$`
      : v.p === 1 ? '$\\int_1^t \\tfrac{dx}{x} = \\ln t \\to \\infty$: diverge' : `$\\int_1^t x^{-${v.p}}\\,dx = \\tfrac{t^{${T(1 - v.p)}} - 1}{${T(1 - v.p)}} \\to \\infty$: diverge`),
    aviso: (v, p) => {
      if (v.p < 1 && Math.abs(1 / (1 - v.p) - p.meta) < 1e-9) return `Con p = ${N(v.p)} la cuenta 1/(1 − p) da ${N(p.meta)}, pero t^(1 − p) crece sin tope: la integral diverge. Hace falta p > 1.`;
      if (v.p === 1) return 'Con p = 1 el área de 1 a t es ln t: crece despacio, pero sin tope. Diverge.';
      if (v.p < 1) return `Con p = ${N(v.p)} la curva cae, pero muy despacio: el área crece sin tope. Hace falta p > 1.`;
      const val = 1 / (v.p - 1);
      return val > p.meta ? `Con p = ${N(v.p)} el área vale ${N(val)}: más que ${N(p.meta)}. La curva debe caer más rápido: sube p.`
        : `Con p = ${N(v.p)} el área vale ${N(val)}: menos que ${N(p.meta)}. Baja p, sin llegar a 1.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------------- cuatro colas: cuánto vale cada una
  // Cuatro integrales impropias con su dibujo; a cada una se le arrastra su valor o «diverge». Al comprobar, bajo cada una se
  // dice si su función área se estabiliza o crece sin tope.
  //   params { cols: [{ f, a, et, lim }] × 4, metas, fichas, mira: [4], trampas: { 'i:ficha': aviso }, ok }
  const CX = [46, 128, 212, 294];
  XG.rotula('impropia-valores', {
    slots: () => CX.map(x => ({ x, y: 126, w: 72, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 176,
    texto: p => p.cols.map((c, i) => `${'ABCD'[i]}: ${p.metas[i]}`).join('; '),
    fondo(K, p, f) {
      return p.cols.map((c, i) => {
        const x = CX[i], P = INTK.plano({ x0: 0, x1: 6, y0: 0, y1: 1.15 }, { x: x - 34, y: 36, w: 68, h: 56 }), F = FN[c.f];
        return K.t(x, 12, `${'ABCD'[i]} · ${c.et}`, 's ta') + K.t(x, 26, c.lim, 's tm')
          + K.l(P.X(0), P.Y(0), P.X(6), P.Y(0), 'lm') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(1.15), 'lm')
          + INTK.area(K, P, F, c.a, 6, 'fa') + INTK.curva(K, P, F, 'la gr', Math.max(c.a, 0.05), 6) + K.t(P.X(c.a), P.Y(0) + 11, String(c.a), 's tm')
          + K.f(f, K.t(x, 164, p.metas[i] === 'diverge' ? 'crece sin tope' : 'se estabiliza', `s ${p.metas[i] === 'diverge' ? 'tf' : 'to'}`));
      }).join('');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || `${p.mira[i]} Revisa la ${'ABCD'[i]}.`; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------------------- toda la recta: las dos colas
  // f en toda la recta, con el área de la derecha y la de la izquierda (con su signo). Tres lugares: el límite de la cola derecha,
  // el de la izquierda y lo que vale (o no) la integral de −∞ a ∞.
  //   params { f, et, metas: [derecha, izquierda, total], fichas, mira: [3], trampas, revela: [3 textos], ok }
  const C4 = { x: 34, y: 26, w: 280, h: 104 }, CX4 = [62, 170, 278];
  XG.rotula('impropia-dos-colas', {
    slots: () => CX4.map(x => ({ x, y: 184, w: 96, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 230,
    texto: p => `de 0 a ∞: ${p.metas[0]}; de −∞ a 0: ${p.metas[1]}; de −∞ a ∞: ${p.metas[2]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: -6, x1: 6, y0: -1.2, y1: 1.2 }, C4), F = FN[p.f];
      let h = K.t(8, 14, `f(x) = ${p.et}`, 's ta', 'start') + INTK.ejes(K, P, { dx: 2, dy: 0, etx: 'x', ety: '' })
        + INTK.area(K, P, F, 0, 6, 'fa') + INTK.area(K, P, F, -6, 0, 'ff') + INTK.curva(K, P, F, 'la gr');
      h += ['cola derecha', 'cola izquierda', 'toda la recta'].map((e, i) => K.t(CX4[i], 158, e, 's tm')).join('');
      return h + K.f(f, p.revela.map((e, i) => K.t(CX4[i], 220, e, `s ${i === 2 ? 'to' : 'tm'}`)).join(''));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- f → 0 no basta: bloques que duplican su ancho
  // f desde 1, partida en bloques [1, 2], [2, 4], [4, 8], [8, 16]…: el ancho se duplica. Se arrastra el área de los tres primeros
  // y lo que vale toda el área de 1 a ∞. Al comprobar aparece el bloque siguiente.
  //   params { f, et, y1, metas: [4], fichas, mira: [4], trampas, otro (texto del bloque [8, 16]), ok }
  const C5 = { x: 34, y: 26, w: 280, h: 96 }, B5 = [[1, 2], [2, 4], [4, 8]];
  XG.rotula('impropia-bloques-dobles', {
    slots: () => CX.map(x => ({ x, y: 178, w: 72, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `${B5.map(([a, b], i) => `de ${a} a ${b}: ${p.metas[i]}`).join('; ')}; de 1 a ∞: ${p.metas[3]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 17, y0: 0, y1: p.y1 }, C5), F = FN[p.f];
      let h = K.t(8, 14, `f(x) = ${p.et}: cada bloque es el doble de ancho`, 's ta', 'start')
        + K.l(P.X(0), P.Y(0), P.X(17), P.Y(0), 'lm') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(p.y1), 'lm');
      h += B5.map(([a, b], i) => INTK.area(K, P, F, a, b, i % 2 ? 'fg' : 'fa')).join('') + INTK.curva(K, P, F, 'la gr', 0.95, 17);
      h += [1, 2, 4, 8, 16].map(x => K.l(P.X(x), P.Y(0) - 3, P.X(x), P.Y(0) + 3, 'lm') + K.t(P.X(x), P.Y(0) + 14, String(x), 's tm')).join('');
      h += ['de 1 a 2', 'de 2 a 4', 'de 4 a 8', 'de 1 a ∞'].map((e, i) => K.t(CX[i], 152, e, 's tm')).join('');
      return h + K.f(f, INTK.area(K, P, F, 8, 16, 'fo') + K.t(P.X(12), P.Y(F(8)) - 10, p.otro, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ densidad de probabilidad: el área total es 1
  // f(x) = c·e^(−r·x) para x ≥ 0: se arrastra la altura c (el punto sobre el eje vertical). Una densidad necesita área total 1.
  // Al comprobar sale la función área, que se estabiliza en c/r.   params { r, et, ini, sol, trampa (c = 1/r), ok }
  const C6 = { x: 34, y: 30, w: 280, h: 176 };
  const p6 = () => INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 3.3 }, C6);
  XG.figura('impropia-densidad', {
    ini: p => ({ c: p.ini }),
    manijas: () => { const P = p6(); return [{ k: 'c', min: 0.25, max: 3, paso: 0.25, rot: () => 'c', en: v => [P.X(0), P.Y(v.c)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $\\int_0^{\\infty} ${p.sol}\\,e^{-${p.r}x}\\,dx = \\tfrac{${p.sol}}{${p.r}} = 1$`,
    alto: () => 236, pie: 'Arrastra c, la altura de la curva en x = 0.',
    dib(v, K, p, f) {
      const P = p6(), F = x => v.c * Math.exp(-p.r * x), tot = v.c / p.r, bien = v.c === p.sol;
      return INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.area(K, P, F, 0, 10, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.t(332, 14, `f(x) = c · ${p.et}`, 's ta', 'end') + K.t(8, 14, 'densidad: el área total debe ser 1', 's tm', 'start')
        + K.f(f, K.l(P.X(0), P.Y(1), P.X(10), P.Y(1), 'lo d') + INTK.curva(K, P, x => tot * (1 - Math.exp(-p.r * x)), 'lf gr')
          + K.t(P.X(10), P.Y(Math.min(3.1, tot)) - 6, `área total = c/${N(p.r)} = ${N(tot)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_0^{\\infty} ${v.c}\\,e^{-${p.r}x}\\,dx = \\lim_{t\\to\\infty} \\tfrac{${v.c}}{${p.r}}\\left(1 - e^{-${p.r}t}\\right) = ${T(v.c / p.r)}$`,
    aviso: (v, p) => {
      const tot = v.c / p.r;
      if (v.c === p.trampa) return `Con c = ${N(v.c)} el área es ${N(tot)}: la primitiva de ${p.et} es −(1/${N(p.r)})·${p.et}, así que el área bajo ${p.et} es ${N(1 / p.r)}, no ${N(p.r)}.`;
      return tot > 1 ? `Con c = ${N(v.c)} el área total es ${N(tot)}: más que 1. Baja la curva.` : `Con c = ${N(v.c)} el área total es ${N(tot)}: menos que 1. Sube la curva.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ en movimiento: la energía para escapar
  // Una fuerza de atracción F(r) = k/rᵖ frena el cohete desde la superficie r = R. Se fija la energía del lanzamiento y al soltar
  // sube: el área bajo F que recorre es la energía que gasta. Escapa si alcanza para toda la cola: ∫_R^∞ F.
  //   tiro { q, k, p, R, E (la mínima para escapar), max }
  const CE = { x: 30, y: 44, w: 290, h: 120 }, X1 = 14;
  const Winf = t => t.k / ((t.p - 1) * t.R ** (t.p - 1));
  const W = (t, r) => t.k / (t.p - 1) * (t.R ** (1 - t.p) - r ** (1 - t.p));
  // Hasta dónde llega con energía v (Infinity si escapa).
  const tope = (t, v) => { const q = t.R ** (1 - t.p) - v * (t.p - 1) / t.k; return q <= 1e-12 ? Infinity : q ** (1 / (1 - t.p)); };
  const pe = t => INTK.plano({ x0: 0, x1: X1, y0: 0, y1: t.k / t.R ** t.p * 1.15 }, CE);
  const cohete = (K, x, y) => K.p([[x + 12, y], [x - 6, y - 6], [x - 6, y + 6]], 'fk');
  XG.tiros('impropia-escape', {
    perilla: t => ({ et: 'energía del lanzamiento', min: 0, max: t.max, cara: v => v, lee: v => `${v} unidades` }),
    meta: t => t.E, alto: 200, ms: 2000, pie: 'Fija la energía y suelta: el cohete sube.',
    dib(t, v, K, p, f) {
      const P = pe(t), F = r => t.k / r ** t.p, h = v == null ? t.R : tope(t, v);
      let r = t.R;
      if (v != null) r = h === Infinity ? t.R + f * (X1 + 4 - t.R) : f < 0.6 ? t.R + (h - t.R) * Math.sin(Math.PI / 2 * f / 0.6) : t.R + (h - t.R) * Math.cos(Math.PI / 2 * (f - 0.6) / 0.4);
      const hasta = v != null && f >= 0.6 && h !== Infinity ? h : Math.min(r, X1);
      let s = INTK.ejes(K, P, { dx: 2, dy: 0, etx: 'r', ety: 'F(r)' }) + K.c(P.X(0), P.Y(0), P.X(t.R) - P.X(0), 'fn')
        + INTK.area(K, P, F, t.R, Math.min(hasta, X1), 'fa') + INTK.curva(K, P, F, 'la gr', t.R, X1)
        + K.t(8, 16, `F(r) = ${t.k}/r${t.p === 2 ? '²' : '³'}, desde r = ${t.R}`, 's ta', 'start');
      if (r <= X1 + 2) s += cohete(K, P.X(r), P.Y(0) - 10);
      if (v == null) return s;
      s += K.t(332, 16, `gastado: ${N(W(t, Math.min(r, 1e6)), 1)} de ${v}`, 's tm', 'end');
      const fin = h === Infinity ? 'escapa' : `llega a r = ${N(h, 1)} y cae`;
      return s + K.f(f * 3 - 2, K.t(332, 194, fin, `s ${v === t.E ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v < t.E ? `Con ${v} unidades el cohete llega a r = ${N(tope(t, v), 1)} y cae: no alcanza para toda la cola del área bajo F.`
      : `Con ${v} unidades escapa, pero sobra energía: se pide la mínima, justo el área bajo F de ${t.R} a ∞.`),
    cuenta: t => { const c = t.k / (t.p - 1), den = t.p === 2 ? 'r' : `r^{${t.p - 1}}`; return `$\\int_{${t.R}}^{\\infty} \\tfrac{${t.k}}{r^{${t.p}}}\\,dr = \\lim_{s\\to\\infty}\\left[-\\tfrac{${c}}{${den}}\\right]_{${t.R}}^{s} = ${t.E}$`; },
  });
})();
;
//#archivo js/games/int-escena-16.js
// Cálculo Integral · juegos de la lección int-16 «Discontinuidades y comparación» (spec 2026-12-07-curso-calculo-integral). Cuando
// el integrando se dispara en un extremo o dentro del intervalo, la integral es un límite: el área desde t, con t que se acerca a la
// asíntota; ∫₀¹ dx/xᵖ converge solo si p < 1; una asíntota adentro obliga a partir (y la primitiva a través de ella engaña); y,
// sin primitiva, se compara con un techo de área finita o un piso de área infinita. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                     // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);          // número para TeX
  const INF = '∞';
  // Funciones con nombre (los params son datos): f, texto plano para la escena y TeX.
  const FUN = {
    'raiz-mas-cuadrado': { f: x => 1 / (Math.sqrt(x) + x * x), et: '1/(√x + x²)' },
    'seno-cuadrado-x2': { f: x => (1 + Math.sin(x) ** 2) / (x * x), et: '(1 + sen²x)/x²' },
    'inv-x2': { f: x => 1 / (x * x), et: '1/x²', tex: '\\tfrac{1}{x^2}' },
    'inv-x3': { f: x => 1 / x ** 3, et: '1/x³', tex: '\\tfrac{1}{x^3}' },
    'inv-x': { f: x => 1 / x, et: '1/x', tex: '\\tfrac{1}{x}' },
    'dos-x': { f: x => 2 / x, et: '2/x', tex: '\\tfrac{2}{x}' },
    'dos-x2': { f: x => 2 / (x * x), et: '2/x²', tex: '\\tfrac{2}{x^2}' },
    'inv-raiz': { f: x => 1 / Math.sqrt(x), et: '1/√x', tex: '\\tfrac{1}{\\sqrt{x}}' },
    'inv-2raiz': { f: x => 1 / (2 * Math.sqrt(x)), et: '1/(2√x)', tex: '\\tfrac{1}{2\\sqrt{x}}' },
    'inv-cbrt': { f: x => 1 / Math.cbrt(x), et: '1/∛x', tex: '\\tfrac{1}{\\sqrt[3]{x}}' },
  };

  // ------------------------------------------------------------------- el área que se estabiliza junto a la asíntota
  // f(x) = k/√x en (0, b]. Se mueve t (el área de t a b se pinta en vivo) y se arrastra el nivel L al valor de la integral
  // impropia; el nivel más alto es «∞» (no tiene tope). Al comprobar, t corre hacia 0 y el área llena su columna.
  //   params { k, b, y1, t0, L0, Lmax (= ∞), sol, trampa, mira: [falta, sobra], ok }
  const A1 = (p, t) => 2 * p.k * (Math.sqrt(p.b) - Math.sqrt(t));
  const P1 = p => INTK.plano({ x0: 0, x1: p.b, y0: 0, y1: p.y1 }, { x: 34, y: 30, w: 200, h: 180 });
  const C1 = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.Lmax + 0.5 }, { x: 270, y: 30, w: 44, h: 180 });
  XG.figura('polo-nivel-limite', {
    ini: p => ({ t: p.t0, L: p.L0 }),
    manijas: p => {
      const P = P1(p), C = C1(p);
      return [{ k: 't', min: 0.25, max: p.b - 1, paso: 0.25, rot: () => 't', en: v => [P.X(v.t), P.Y(0)], de: x => P.x(x) },
        { k: 'L', min: 1, max: p.Lmax, paso: 0.5, rot: v => (v.L === p.Lmax ? INF : 'L'), en: v => [C.X(0.5), C.Y(v.L)], de: (x, y) => C.y(y) }];
    },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ t: p.t0, L: p.sol }),
    texto: p => `$\\int_0^{${p.b}} f(x)\\,dx = \\lim_{t \\to 0^+} \\left(${T(2 * p.k * Math.sqrt(p.b))} - ${T(2 * p.k)}\\sqrt{t}\\right) = ${p.sol}$`,
    alto: () => 250, pie: 'Mueve t por el eje y sube el nivel L de la columna.',
    dib(v, K, p, f) {
      const P = P1(p), C = C1(p), g = x => p.k / Math.sqrt(x), tt = v.t * (1 - f) + 0.0004 * f, A = A1(p, tt);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.area(K, P, g, tt, p.b, 'fa') + INTK.curva(K, P, g, 'la gr', 0.002, p.b)
        + K.l(P.X(tt), P.Y(0), P.X(tt), P.Y(Math.min(p.y1, g(tt))), 'lo gr') + K.t(34, 16, `f(x) = ${p.k === 1 ? 1 : p.k}/√x`, 's ta', 'start')
        + K.t(234, 16, `área de t a ${p.b} = ${N(A)}`, 's tm', 'end');
      // la columna del nivel
      h += K.r(C.caja.x, C.caja.y, C.caja.w, C.caja.h, 'fc', 4);
      for (let y = 1; y < p.Lmax; y++) h += K.l(C.caja.x, C.Y(y), C.caja.x + 8, C.Y(y), 'lm') + K.t(C.caja.x - 4, C.Y(y) + 4, String(y), 's tm', 'end');
      h += K.t(C.caja.x - 4, C.Y(p.Lmax) + 4, INF, 's tm', 'end') + K.l(C.caja.x - 2, C.Y(v.L), C.caja.x + C.caja.w + 2, C.Y(v.L), 'la gr')
        + K.t(C.X(0.5), C.caja.y + C.caja.h + 18, 'nivel', 's tm');
      if (f <= 0) return h;
      const bien = v.L === p.sol;
      return h + K.f(f, K.r(C.caja.x + 4, C.Y(Math.min(A, p.Lmax)), C.caja.w - 8, C.Y(0) - C.Y(Math.min(A, p.Lmax)), 'fa', 2)
        + K.l(C.caja.x - 6, C.Y(p.sol), C.caja.x + C.caja.w + 6, C.Y(p.sol), 'lo gr d')
        + K.t(234, 246, `t → 0⁺: el área tiende a ${N(p.sol)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_{${v.t}}^{${p.b}} f(x)\\,dx = ${T(A1(p, v.t))}$; tu nivel: $${v.L === p.Lmax ? '\\infty' : v.L}$`,
    aviso: (v, p) => {
      if (v.L === p.Lmax) return p.trampa;
      if (Math.abs(v.L - A1(p, v.t)) < 1e-9) return `Ese es el área desde t = ${N(v.t)}. Se pide hacia dónde va cuando t se acerca a 0.`;
      return v.L < p.sol ? p.mira[0] : p.mira[1];
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------- la regla de p junto a la asíntota
  // f(x) = 1/xᵖ en (0, 1]; p se elige en la regla. modo 'max': el mayor p de la regla con área finita; modo 'valor': el p con
  // ∫₀¹ x⁻ᵖ dx = T. Al comprobar sale el valor 1/(1 − p) o «diverge».   params { modo, T, p0, sol, ok }
  const P2 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 8 }, { x: 34, y: 26, w: 200, h: 150 });
  const val2 = q => (q < 1 ? 1 / (1 - q) : Infinity);
  XG.figura('polo-exponente-p', {
    ini: p => ({ p: p.p0 }),
    manijas: () => [{ k: 'p', min: 0.25, max: 2, paso: 0.25, et: 'exponente p' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => (p.modo === 'valor'
      ? `$\\tfrac{1}{1 - p} = ${p.T}$ da $p = ${p.sol}$`
      : `$p = ${p.sol}$: $\\int_0^1 \\tfrac{dx}{x^{${p.sol}}} = \\tfrac{1}{1 - ${p.sol}} = ${T(val2(p.sol))}$; con $p \\ge 1$ diverge`),
    alto: () => 250,
    dib(v, K, p, f) {
      const q = v.p, g = x => 1 / x ** q;
      let h = INTK.ejes(K, P2, { dx: 0.5, dy: 2, etx: 'x', ety: '' }) + INTK.area(K, P2, g, 0.001, 1, 'fa') + INTK.curva(K, P2, g, 'la gr', 0.001, 1)
        + K.t(34, 16, `f(x) = 1/xᵖ, p = ${N(q)}`, 's ta', 'start')
        + K.t(332, 40, p.modo === 'valor' ? `meta: área = ${N(p.T)}` : 'meta: área finita', 's ta', 'end')
        + (p.modo === 'valor' ? '' : K.t(332, 60, 'con el p más grande', 's tm', 'end'));
      if (f <= 0) return h;
      const bien = q === p.sol, r = val2(q);
      return h + K.f(f, K.t(332, 110, Number.isFinite(r) ? `∫₀¹ = 1/(1 − ${N(q)})` : `con p = ${N(q)}`, 's tm', 'end')
        + K.t(332, 130, Number.isFinite(r) ? `= ${N(r)}` : 'diverge', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => (v.p < 1 ? `$\\int_0^1 \\tfrac{dx}{x^{${v.p}}} = \\tfrac{1}{1 - ${v.p}} = ${T(val2(v.p))}$` : `$\\int_0^1 \\tfrac{dx}{x^{${v.p}}}$ diverge`),
    aviso: (v, p) => {
      if (v.p === 1) return 'Con p = 1 el área desde t es −ln t, que crece sin tope cuando t → 0⁺: diverge.';
      if (v.p > 1) return 'Con p > 1 la curva sube aún más rápido junto a 0 y el área no tiene tope. Es al revés que en [1, ∞).';
      if (p.modo === 'valor') { const r = val2(v.p); return `Con p = ${N(v.p)} el área vale ${N(r)}, ${r < p.T ? 'menos' : 'más'} de ${N(p.T)}.`; }
      return `Con p = ${N(v.p)} el área es finita, pero en la regla hay un p más grande que también da área finita.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la trampa: la primitiva a través de la asíntota
  // ∫ₐᵇ dx/x² con 0 dentro de [a, b]. Se arrastra dónde falla f, cuánto da la pieza derecha y qué hace la integral entera.
  //   params { a, b, cab, et: [3 rótulos], metas, fichas, trampas, mira: [3], ok }
  const CX3 = [62, 170, 278];
  XG.rotula('polo-trampa-tfc', {
    slots: () => CX3.map(x => ({ x, y: 200, w: 96, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 230,
    texto: p => `${p.metas[0]}; la pieza de la derecha: ${p.metas[1]}; la integral: ${p.metas[2]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: p.a, x1: p.b, y0: 0, y1: 6 }, { x: 34, y: 34, w: 272, h: 110 }), g = x => 1 / (x * x);
      let h = K.t(170, 18, p.cab, 's ta') + INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: '' })
        + INTK.area(K, P, g, p.a, -0.01, 'fa') + INTK.area(K, P, g, 0.01, p.b, 'fa')
        + INTK.curva(K, P, g, 'la gr', p.a, -0.005) + INTK.curva(K, P, g, 'la gr', 0.005, p.b);
      h += CX3.map((x, i) => K.t(x, 172, p.et[i], 's tm')).join('');
      return h + K.f(f, K.l(P.X(0), P.Y(0), P.X(0), P.Y(6), 'lf gr d') + K.t(P.X(0) + 6, 46, 'aquí f no tiene tope', 's tf', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- asíntota adentro que converge: un límite a cada lado
  // f(x) = 1/∛((x − c)²) en [a, b], con primitiva 3∛(x − c). Dos barras: el valor de cada lado (la marca de arriba es ∞).
  //   params { a, c, b, max (= ∞), L0, R0, sl, sr, ok }
  const P4 = p => INTK.plano({ x0: p.a, x1: p.b, y0: 0, y1: 4 }, { x: 30, y: 30, w: 200, h: 170 });
  const B4 = (p, x) => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.max + 0.5 }, { x, y: 30, w: 30, h: 170 });
  const f4 = p => x => 1 / Math.cbrt((x - p.c) ** 2);
  const lado = (p, w) => (w === p.max ? INF : String(w));
  XG.figura('polo-dos-lados', {
    ini: p => ({ L: p.L0, R: p.R0 }),
    manijas: p => {
      const BL = B4(p, 250), BR = B4(p, 296);
      return [{ k: 'L', min: 0, max: p.max, paso: 1, rot: v => lado(p, v.L), en: v => [BL.X(0.5), BL.Y(v.L)], de: (x, y) => BL.y(y) },
        { k: 'R', min: 0, max: p.max, paso: 1, rot: v => lado(p, v.R), en: v => [BR.X(0.5), BR.Y(v.R)], de: (x, y) => BR.y(y) }];
    },
    ok: (v, p) => v.L === p.sl && v.R === p.sr,
    sol: p => ({ L: p.sl, R: p.sr }),
    texto: p => `$\\int_{${p.a}}^{${p.c}} f = ${p.sl}$, $\\int_{${p.c}}^{${p.b}} f = ${p.sr}$: converge a $${p.sl + p.sr}$`,
    alto: () => 250, pie: 'Sube o baja cada barra.',
    dib(v, K, p, f) {
      const P = P4(p), g = f4(p), e = 0.004, BL = B4(p, 250), BR = B4(p, 296);
      const il = p.c - (p.c - p.a) * (1 - f) - e, ir = p.c + (p.b - p.c) * (1 - f) + e;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' })
        + INTK.area(K, P, g, p.a, p.c - e, 'fa') + INTK.area(K, P, g, p.c + e, p.b, 'fg')
        + INTK.curva(K, P, g, 'la gr', p.a, p.c - e) + INTK.curva(K, P, g, 'la gr', p.c + e, p.b)
        + K.l(P.X(p.c), P.Y(0), P.X(p.c), P.Y(4), 'lm d') + K.t(30, 16, `F(x) = 3∛(x − ${p.c})`, 's ta', 'start');
      for (const [B, w, et] of [[BL, v.L, 'izq'], [BR, v.R, 'der']]) {
        h += K.r(B.caja.x, B.caja.y, B.caja.w, B.caja.h, 'fc', 4) + K.r(B.caja.x + 3, B.Y(w), B.caja.w - 6, B.Y(0) - B.Y(w), et === 'izq' ? 'fa' : 'fg', 2)
          + K.t(B.X(0.5), 218, et, 's tm');
      }
      for (let y = 2; y < p.max; y += 2) h += K.t(BL.caja.x - 4, BL.Y(y) + 4, String(y), 's tm', 'end');
      h += K.t(BL.caja.x - 4, BL.Y(p.max) + 4, INF, 's tm', 'end');
      if (f <= 0) return h;
      // al comprobar: cada lado se acerca a la asíntota y su área llega a su valor
      const vl = 3 * (Math.cbrt(Math.min(il, p.c) - p.c) - Math.cbrt(p.a - p.c)), vr = 3 * (Math.cbrt(p.b - p.c) - Math.cbrt(Math.max(ir, p.c) - p.c));
      const bien = v.L === p.sl && v.R === p.sr;
      return h + K.f(f, K.l(P.X(il), P.Y(0), P.X(il), P.Y(Math.min(4, g(il))), 'lo gr') + K.l(P.X(ir), P.Y(0), P.X(ir), P.Y(Math.min(4, g(ir))), 'lo gr')
        + K.l(BL.caja.x - 4, BL.Y(p.sl), BL.caja.x + BL.caja.w + 4, BL.Y(p.sl), 'lo gr') + K.l(BR.caja.x - 4, BR.Y(p.sr), BR.caja.x + BR.caja.w + 4, BR.Y(p.sr), 'lo gr')
        + K.t(332, 242, `${N(vl, 1)} + ${N(vr, 1)} → ${p.sl} + ${p.sr} = ${p.sl + p.sr}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tus barras: $\\int_{${p.a}}^{${p.c}} f = ${v.L === p.max ? '\\infty' : v.L}$, $\\int_{${p.c}}^{${p.b}} f = ${v.R === p.max ? '\\infty' : v.R}$`,
    aviso: (v, p) => {
      if (v.L === p.max || v.R === p.max) return 'Ningún lado diverge: el exponente 2/3 es menor que 1, así que cada lado encierra área finita.';
      if (v.L === p.sl + p.sr || v.R === p.sl + p.sr) return `Ese es el total. Se pide cada lado por separado: un límite hacia x = ${p.c} desde cada lado.`;
      if (v.L === p.sr && v.R === p.sl) return 'Están al revés: la izquierda va de a hasta la asíntota y es la más corta.';
      if (v.L === p.sl) return `La izquierda está bien. Revisa la derecha: F(${p.b}) menos el límite de F(t) cuando t → ${p.c}⁺.`;
      if (v.R === p.sr) return `La derecha está bien. Revisa la izquierda: el límite de F(t) cuando t → ${p.c}⁻ menos F(${p.a}).`;
      return `Cada lado es un límite hacia x = ${p.c}: allí 3∛(x − ${p.c}) vale 0. Evalúa F en los extremos con cuidado.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- comparar: qué curva permite concluir
  // f fija; se elige con la regla una de varias curvas g. Solo sirve un techo con área finita o un piso con área infinita, que
  // no cruce a f. Al comprobar se lee la conclusión.   params { f, dom: [x0, x1], y1, dx, cands: [{ g, pos, conv, dice }], sol, k0, ok }
  const P5 = p => INTK.plano({ x0: p.dom[0], x1: p.dom[1], y0: 0, y1: p.y1 }, { x: 34, y: 24, w: 190, h: 150 });
  const fin5 = c => (c.pos === 'cruza' ? 'f y g se cruzan: no hay comparación'
    : c.pos === 'arriba' ? (c.conv ? 'g ≥ f y ∫g converge: ∫f converge' : 'g ≥ f, pero ∫g diverge: nada')
      : (c.conv ? 'g ≤ f, pero ∫g converge: nada' : 'g ≤ f y ∫g diverge: ∫f diverge'));
  XG.figura('compara-elige-cota', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.cands.length - 1, paso: 1, rot: v => String(v.k + 1), et: 'curva de comparación g' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => { const c = p.cands[p.sol]; return `$g = ${FUN[c.g].tex}$: ${c.pos === 'arriba' ? '$f \\le g$ y $\\int g$ converge, así que $\\int f$ converge' : '$f \\ge g$ y $\\int g$ diverge, así que $\\int f$ diverge'}`; },
    alto: () => 260,
    dib(v, K, p, f) {
      const P = P5(p), F = FUN[p.f].f, c = p.cands[v.k], G = FUN[c.g].f, lo = p.dom[0] || 0.002;
      let h = INTK.ejes(K, P, { dx: p.dx, dy: 1, etx: 'x', ety: '' }) + INTK.curva(K, P, F, 'la gr', lo, p.dom[1]) + INTK.curva(K, P, G, 'lg gr d', lo, p.dom[1])
        + K.t(P.X(p.dom[1]) + 2, P.Y(Math.min(p.y1, F(p.dom[1]))) + 4, 'f', 's ta', 'start') + K.t(34, 14, `f(x) = ${FUN[p.f].et}`, 's ta', 'start');
      h += p.cands.map((q, i) => K.t(240, 40 + 22 * i, `${i + 1}. g = ${FUN[q.g].et}`, `s ${i === v.k ? 'tg' : 'tm'}`, 'start')).join('');
      if (f <= 0) return h;
      const bien = v.k === p.sol;
      return h + K.f(f, K.t(332, 200, fin5(c), `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g(x) = ${FUN[p.cands[v.k].g].tex}$`,
    aviso: (v, p) => p.cands[v.k].dice,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el piso más alto: más grande que una divergente
  // f(x) = (2 + sen x)/√x en [1, ∞) y g = c/√x. Se sube c hasta el piso más alto que no cruza a f. Al comprobar se marcan los
  // tramos donde g pasa por encima de f.   params { c0, sol, ok }
  const P6 = INTK.plano({ x0: 1, x1: 14, y0: 0, y1: 3.2 }, { x: 34, y: 26, w: 280, h: 150 });
  const f6 = x => (2 + Math.sin(x)) / Math.sqrt(x);
  XG.figura('compara-piso-divergente', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: 0.5, max: 3.5, paso: 0.5, et: 'constante c del piso g = c/√x' }],
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $\\tfrac{1}{\\sqrt{x}} \\le f$ y $\\int_1^\\infty \\tfrac{dx}{\\sqrt{x}}$ diverge, así que $\\int_1^\\infty f$ diverge`,
    alto: () => 250,
    dib(v, K, p, f) {
      const g = x => v.c / Math.sqrt(x);
      let h = INTK.ejes(K, P6, { dx: 2, dy: 1, etx: 'x', ety: '' }) + INTK.curva(K, P6, f6, 'la gr') + INTK.curva(K, P6, g, 'lg gr d')
        + K.t(34, 16, 'f(x) = (2 + sen x)/√x', 's ta', 'start') + K.t(332, 16, `g = ${N(v.c)}/√x`, 's tg', 'end');
      if (f <= 0) return h;
      let marcas = '';
      for (let x = 1; x <= 14; x += 0.25) if (g(x) > f6(x) + 1e-9 && g(x) <= P6.y1) marcas += K.c(P6.X(x), P6.Y(g(x)), 3, 'fF');
      const bien = v.c === p.sol, msg = v.c >= 3 ? 'g por encima: techo divergente, nada' : marcas ? 'g pasa por encima de f: no es piso' : v.c === p.sol ? 'piso con área infinita: f diverge' : 'es piso, pero se puede subir';
      return h + K.f(f, marcas + K.t(332, 196, msg, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$g(x) = \\tfrac{${v.c}}{\\sqrt{x}}$`,
    aviso: (v, p) => {
      if (v.c >= 3) return `Con c = ${N(v.c)}, g queda encima de f: es un techo con área infinita, y eso no dice nada.`;
      if (v.c > p.sol) return 'g cruza a f: donde sen x baja cerca de −1, g queda encima. Un piso debe quedar debajo en todo [1, ∞).';
      return 'Ese piso sirve, pero se puede subir más sin cruzar a f: ¿cuánto es lo menos que vale 2 + sen x?';
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------- en movimiento: el tanque que se vacía por un orificio
  // dh/dt = −k√h: cada metro cerca del fondo tarda 1/(k√h) minutos. El tiempo total es ∫₀ᴴ dh/(k√h) = 2√H/k (impropia, pero
  // finita). Se fija el minuto en que queda vacío (el último valor es «nunca») y al soltar corre el tiempo.
  //   tiro { q, H, k, T, max }
  const CT = { x: 30, y: 30, w: 180, h: 140 }, TQ = { x: 246, y: 30, w: 76, h: 140 };
  const nivel = (t, s) => (s >= t.T ? 0 : (Math.sqrt(t.H) - t.k * s / 2) ** 2);
  XG.tiros('polo-vacia-tanque', {
    perilla: t => ({ et: 'minuto en que el tanque queda vacío', min: 0, max: t.max, cara: v => (v === t.max ? INF : v), lee: v => (v === t.max ? 'nunca' : `${v} min`) }),
    meta: t => t.T, alto: 210, ms: 1800, pie: 'Fija el minuto y suelta: el tiempo corre.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.H, y0: 0, y1: 2.5 / t.k }, CT), g = h => 1 / (t.k * Math.sqrt(h));
      const s = v == null ? 0 : Math.min(v, t.max) * f, hs = nivel(t, s);
      let h = INTK.ejes(K, P, { dx: t.H > 10 ? 5 : t.H > 5 ? 2 : 1, dy: 0, etx: 'h', ety: '' }) + K.t(CT.x, 16, 'minutos por metro: 1/(k√h)', 's tm', 'start');
      h += INTK.area(K, P, g, Math.max(hs, 0.001), t.H, 'fa') + INTK.curva(K, P, g, 'la gr', 0.001, t.H);
      const y = TQ.y + TQ.h - hs / t.H * TQ.h;
      h += K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + (hs > 0 ? K.r(TQ.x, y, TQ.w, TQ.y + TQ.h - y, 'fa', 2) : '')
        + K.t(TQ.x + TQ.w / 2, 16, 'tanque', 's tm') + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 16, `h = ${N(hs, 2)} m`, 's tm');
      if (v == null) return h;
      const bien = v === t.T, fin = v === t.max ? `se vació a los ${t.T} min` : hs > 0 ? `a los ${v} min quedan ${N(hs, 2)} m` : `vacío desde el minuto ${t.T}`;
      return h + K.t(CT.x, 196, `t = ${N(s, 1)} min`, 's tm', 'start') + K.f(f * 3 - 2, K.t(CT.x + CT.w + 30, 196, fin, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => {
      if (v === t.max) return 'Al final baja muy despacio, pero ∫ dh/(k√h) converge (exponente 1/2 < 1): el tanque sí se vacía.';
      if (v < t.T) return `A los ${v} min todavía quedan ${N(nivel(t, v), 2)} m de agua.`;
      return `A los ${v} min ya estaba vacío: se vació antes.`;
    },
    cuenta: t => `$T = \\int_0^{${t.H}} \\tfrac{dh}{${t.k === 1 ? '' : t.k}\\sqrt{h}} = \\tfrac{2\\sqrt{${t.H}}}{${t.k}} = ${t.T}$ min`,
  });
})();
;
//#archivo js/games/int-escena-17.js
// Cálculo Integral · juegos de la lección int-17 «Área entre curvas» (spec 2026-12-07-curso-calculo-integral). El área entre dos
// curvas es ∫ (arriba − abajo): los límites son las x donde las curvas se cortan; si se cruzan dentro, se parte ahí y se suman los
// pedazos; con franjas acostadas es ∫ (derecha − izquierda) dy entre los y de los cortes. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  // Polinomio por sus coeficientes [c₀, c₁, c₂, …] y su integral exacta de a a b.
  const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
  const prim = c => x => c.reduce((s, a, i) => s + a * x ** (i + 1) / (i + 1), 0);
  const integ = (c, a, b) => prim(c)(b) - prim(c)(a);
  const resta = (f, g) => Array.from({ length: Math.max(f.length, g.length) }, (_, i) => (f[i] || 0) - (g[i] || 0));
  // Región entre dos curvas y = F(x), y = G(x) de a a b: cada tramo con su color según cuál va arriba (pos si F > G).
  function entre(K, P, F, G, a, b, pos = 'fa', neg = 'fg', n = 120) {
    if (!(b - a > 1e-9)) return '';
    const top = x => Math.max(F(x), G(x)), bot = x => Math.min(F(x), G(x));
    let h = '', ini = a, sg = Math.sign(F(a + (b - a) * 1e-3) - G(a + (b - a) * 1e-3)) || 1;
    for (let i = 1; i <= n; i++) {
      const x = a + (b - a) * i / n, s = Math.sign(F(x) - G(x)) || sg;
      if (s !== sg || i === n) { h += INTK.area(K, P, top, ini, x, sg > 0 ? pos : neg, bot, 40); ini = x; sg = s; }
    }
    return h;
  }
  // Curva acostada x = g(y) entre y0 y y1, recortada al cuadro.
  function curvaY(K, P, g, cls, y0 = P.y0, y1 = P.y1, n = 120) {
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const y = y0 + (y1 - y0) * i / n, x = g(y);
      if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(t => K.pl(t, cls)).join('');
  }
  // Región entre x = R(y) y x = L(y) de y = c a y = d (franjas horizontales), recortada al cuadro.
  function entreY(K, P, R, L, c, d, cls = 'fa', n = 60) {
    if (!(d - c > 1e-9)) return '';
    const cx = x => Math.min(P.x1, Math.max(P.x0, x)), der = [], izq = [];
    for (let i = 0; i <= n; i++) { const y = c + (d - c) * i / n, a = R(y), b = L(y); der.push([P.X(cx(Math.max(a, b))), P.Y(y)]); izq.push([P.X(cx(Math.min(a, b))), P.Y(y)]); }
    return K.p([...der, ...izq.reverse()], cls);
  }
  // Los nombres de las dos curvas arriba, cada uno en el color de su trazo.
  const dos = (K, a, b, cb = 'tg', x = 8, y = 16) => K.t(x, y, a, 's ta', 'start') + K.t(x + a.length * 6.2 + 18, y, b, `s ${cb}`, 'start');
  const ojo = (bien, s) => K => K.t(332, 16, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------------- encerrar la región: los límites son los cortes
  // Dos manijas sobre el eje x, a y b; entre ellas se pinta en vivo lo que queda entre las curvas. Al comprobar salen los cortes.
  //   params { f, g (coeficientes; f la de arriba en la región), ef, eg, B, mn, mx, a0, b0, sol: [a, b], ejes: [x donde una curva
  //   corta el eje], A (área en texto), eje, orden, mira, ok }
  const C1 = { x: 34, y: 28, w: 280, h: 196 };
  XG.figura('entre-curvas-encierra', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: p => { const P = INTK.plano(p.B, C1); return ['a', 'b'].map(k => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => k, en: v => [P.X(v[k]), P.Y(0)], de: x => P.x(x) })); },
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1],
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$a = ${p.sol[0]}$, $b = ${p.sol[1]}$: $A = \\int_{${p.sol[0]}}^{${p.sol[1]}} (\\text{arriba} - \\text{abajo})\\,dx = ${p.A}$`,
    alto: () => 250, pie: 'Arrastra a y b por el eje: entre ellos se pinta la región.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C1), F = pol(p.f), G = pol(p.g), lo = Math.min(v.a, v.b), hi = Math.max(v.a, v.b), bien = v.a === p.sol[0] && v.b === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + entre(K, P, F, G, lo, hi, 'fa', 'fa')
        + INTK.curva(K, P, F, 'la gr') + INTK.curva(K, P, G, 'lg gr')
        + [v.a, v.b].map(x => K.l(P.X(x), P.Y(0), P.X(x), P.Y(Math.max(F(x), G(x), 0)), 'lm d')).join('')
        + dos(K, p.ef, p.eg);
      return h + K.f(f, p.sol.map(x => K.c(P.X(x), P.Y(F(x)), 5, 'fo')).join('')
        + ojo(bien, bien ? `A = ${p.A}` : `cortes: ${N(p.sol[0])} y ${N(p.sol[1])}`)(K));
    },
    lee: (v, p) => `$a = ${T(v.a)}$, $b = ${T(v.b)}$; las curvas se cortan en $x = ${p.sol[0]}$ y $x = ${p.sol[1]}$`,
    aviso: (v, p) => {
      if (v.a === p.sol[1] && v.b === p.sol[0]) return p.orden;
      if (p.ejes.includes(v.a) || p.ejes.includes(v.b)) return p.eje;
      if (v.a === p.sol[0]) return 'El límite a está bien; b no: busca el otro punto donde las dos curvas se cortan.';
      if (v.b === p.sol[1]) return 'El límite b está bien; a no: busca el otro punto donde las dos curvas se cortan.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ armar la integral: límites, arriba y abajo
  // Se arrastran a ∫ □→□ ( □ − □ ) dx los dos límites y las dos curvas. Al comprobar, la región se pinta y sale su área.
  //   params { f (arriba), g (abajo), ef, eg (texto de cada curva), B, sol: [a, b], metas, fichas, trampas, mira: [4], A, ok }
  const C2 = { x: 34, y: 10, w: 280, h: 120 };
  XG.rotula('entre-curvas-arma', {
    slots: () => [{ x: 64, y: 196, w: 50, h: 30 }, { x: 64, y: 158, w: 50, h: 30 }, { x: 152, y: 177, w: 86, h: 36 }, { x: 256, y: 177, w: 86, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$A = \\int_{${p.sol[0]}}^{${p.sol[1]}} \\big((${p.tf}) - (${p.tg})\\big)\\,dx = ${p.A}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, C2), F = pol(p.f), G = pol(p.g);
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + INTK.curva(K, P, F, 'la gr') + INTK.curva(K, P, G, 'lg gr')
        + K.t(P.X(p.rf[0]), P.Y(p.rf[1]), p.ef, 's ta', 'start') + K.t(P.X(p.rg[0]), P.Y(p.rg[1]), p.eg, 's tg', 'start');
      h += K.t(30, 186, '∫', 'ta') + K.t(104, 182, '(', 'ta') + K.t(204, 182, '−', 'ta') + K.t(304, 182, ') dx', 'ta', 'start');
      return h + K.f(f, entre(K, P, F, G, p.sol[0], p.sol[1], 'fa', 'fa') + p.sol.map(x => K.c(P.X(x), P.Y(F(x)), 4, 'fo')).join('')
        + K.t(332, 150, `A = ${p.A}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- partir donde se cruzan: el cuchillo
  // Las curvas se cruzan dentro del intervalo. Se arrastra el corte c: a la izquierda se integra (izq.) y a la derecha (der.), cada
  // pedazo con su resta. Al comprobar salen los dos pedazos y su suma; solo en el cruce los dos son positivos.
  //   params { f, g (coeficientes; f arriba a la izquierda), ef, eg, dl, dr (texto de las restas), x0, x1, B, paso, ini, sol, A,
  //   entera, antes, despues, ok }
  const C3 = { x: 34, y: 40, w: 280, h: 172 };
  const piezas = (p, c) => { const d = resta(p.f, p.g); return [integ(d, p.x0, c), -integ(d, c, p.x1)]; };
  XG.figura('entre-curvas-cuchillo', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C3); return [{ k: 'c', min: p.x0, max: p.x1, paso: p.paso, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $A = \\int_{${p.x0}}^{${p.sol}} (${p.tl})\\,dx + \\int_{${p.sol}}^{${p.x1}} (${p.tr})\\,dx = ${p.A}$`,
    alto: () => 250, pie: 'Arrastra c: a cada lado se integra con su propia resta.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C3), F = pol(p.f), G = pol(p.g), [L, R] = piezas(p, v.c), bien = v.c === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 1 }) + entre(K, P, F, G, p.x0, v.c, 'fa', 'fa') + entre(K, P, F, G, v.c, p.x1, 'fg', 'fg')
        + INTK.curva(K, P, F, 'la gr', p.x0, p.x1) + INTK.curva(K, P, G, 'lg gr', p.x0, p.x1)
        + K.l(P.X(v.c), P.Y(P.y0), P.X(v.c), P.Y(P.y1), 'lo gr d')
        + K.t(8, 16, `izq.: ${p.dl}`, 's ta', 'start') + K.t(8, 32, `der.: ${p.dr}`, 's tg', 'start')
        + K.t(P.X(p.rf[0]), P.Y(p.rf[1]), p.ef, 's ta', 'end') + K.t(P.X(p.rg[0]), P.Y(p.rg[1]), p.eg, 's tg', 'end');
      return h + K.f(f, K.t(332, 16, `${N(L)} + ${N(R)} = ${N(L + R)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const [L, R] = piezas(p, v.c); return `$\\int_{${p.x0}}^{${T(v.c)}} (${p.tl})\\,dx = ${T(L)}$, $\\int_{${T(v.c)}}^{${p.x1}} (${p.tr})\\,dx = ${T(R)}$`; },
    aviso: (v, p) => (v.c === p.x0 || v.c === p.x1 ? p.entera : v.c < p.sol ? p.antes : p.despues),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- franjas acostadas: derecha menos izquierda en y
  // Curvas x = R(y) (derecha) y x = L(y) (izquierda). Se arrastran c y d por el eje y; entre ellos se pinta la región con franjas
  // horizontales. Al comprobar salen los cortes y el área.   params { R, L (coeficientes en y), eR, eL, B, mn, mx, c0, d0, sol,
  //   xs (las x de los cortes), A, conx, orden, mira, ok }
  const C4 = { x: 30, y: 26, w: 280, h: 200 };
  XG.figura('entre-curvas-acostada', {
    ini: p => ({ c: p.c0, d: p.d0 }),
    manijas: p => { const P = INTK.plano(p.B, C4); return ['c', 'd'].map(k => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => k, en: v => [P.X(0), P.Y(v[k])], de: (x, y) => P.y(y) })); },
    ok: (v, p) => v.c === p.sol[0] && v.d === p.sol[1],
    sol: p => ({ c: p.sol[0], d: p.sol[1] }),
    texto: p => `$c = ${p.sol[0]}$, $d = ${p.sol[1]}$: $A = \\int_{${p.sol[0]}}^{${p.sol[1]}} \\big((${p.tR}) - (${p.tL})\\big)\\,dy = ${p.A}$`,
    alto: () => 250, pie: 'Arrastra c y d por el eje y: entre ellos se pinta la región.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), R = pol(p.R), L = pol(p.L), lo = Math.min(v.c, v.d), hi = Math.max(v.c, v.d), bien = v.c === p.sol[0] && v.d === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true }) + entreY(K, P, R, L, lo, hi, 'fa')
        + curvaY(K, P, R, 'la gr') + curvaY(K, P, L, 'lg gr')
        + [v.c, v.d].map(y => K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), 'lm d')).join('')
        + dos(K, p.eR, p.eL);
      const fr = (lo + hi) / 2;
      h += K.f(f, p.sol.map(y => K.c(P.X(R(y)), P.Y(y), 5, 'fo')).join('')
        + K.l(P.X(Math.min(R(fr), L(fr))), P.Y(fr), P.X(Math.max(R(fr), L(fr))), P.Y(fr), 'lo gr')
        + ojo(bien, bien ? `A = ${p.A}` : `cortes: y = ${N(p.sol[0])} y y = ${N(p.sol[1])}`)(K));
      return h;
    },
    lee: (v, p) => `$c = ${T(v.c)}$, $d = ${T(v.d)}$; las curvas se cortan en $y = ${p.sol[0]}$ y $y = ${p.sol[1]}$`,
    aviso: (v, p) => {
      if (v.c === p.sol[1] && v.d === p.sol[0]) return p.orden;
      if (p.xs.includes(v.c) || p.xs.includes(v.d)) return p.conx;
      if (v.c === p.sol[0]) return 'El límite c está bien; d no: busca la otra altura donde las curvas se cortan.';
      if (v.d === p.sol[1]) return 'El límite d está bien; c no: busca la otra altura donde las curvas se cortan.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- la recta que gira: el área entre y = kx² y y = mx
  // Se arrastra la recta por el origen (su manija en x = xh) y cambia su pendiente m: corta a la parábola en x = m/k y encierra
  // un área que se pinta en vivo. Se busca la m que encierra el área pedida.   params { k, T (área), sol, ini, mn, mx, xh, B, ok }
  const C5 = { x: 34, y: 26, w: 280, h: 200 };
  const area5 = (p, m) => m ** 3 / (6 * p.k * p.k);
  XG.figura('entre-curvas-gira-recta', {
    ini: p => ({ m: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C5); return [{ k: 'm', min: p.mn, max: p.mx, paso: 0.5, en: v => [P.X(p.xh), P.Y(v.m * p.xh)], de: (x, y) => P.y(y) / p.xh }]; },
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$m = ${p.sol}$: se cortan en $x = ${T(p.sol / p.k)}$ y $\\int_0^{${T(p.sol / p.k)}} (${p.sol}x - ${p.tk})\\,dx = ${p.T}$`,
    alto: () => 250, pie: 'Arrastra la recta: gira sobre el origen.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C5), Pa = x => p.k * x * x, Re = x => v.m * x, xc = v.m / p.k, A = area5(p, v.m), bien = v.m === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + entre(K, P, Re, Pa, 0, Math.min(xc, P.x1), 'fa', 'fa')
        + INTK.curva(K, P, Pa, 'lg gr') + INTK.curva(K, P, Re, 'la gr', 0, P.x1)
        + K.t(8, 16, `meta: área = ${N(p.T)}`, 's ta', 'start') + K.t(P.X(p.lx), P.Y(p.ly), p.eg, 's tg', 'end');
      return h + K.f(f, K.c(P.X(xc), P.Y(Re(xc)), 5, 'fo') + K.l(P.X(xc), P.Y(0), P.X(xc), P.Y(Re(xc)), 'lo d')
        + K.t(P.X(xc), P.Y(0) + 26, `x = ${N(xc)}`, 's to')
        + K.t(332, 16, `área = ${N(A)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$m = ${T(v.m)}$: se cortan en $x = ${T(v.m / p.k)}$; el área encerrada es $${T(area5(p, v.m))}$`,
    aviso: (v, p) => (area5(p, v.m) < p.T ? `Falta área. La recta y = ${N(v.m)}x corta la parábola en x = ${N(v.m / p.k)}: inclínala más.` : `Sobra área. La recta y = ${N(v.m)}x corta la parábola en x = ${N(v.m / p.k)}: bájala.`),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- el área total de dos pedazos: una barra que se llena
  // Las curvas se cruzan en `cruce`: dos pedazos (pintados con dos colores). Se sube la barra hasta el área total. Al comprobar,
  // los dos pedazos se apilan en la barra.   params { f, g, ef, eg, x0, x1, cruce, B, mx, ini, sol, trampas, mira, ok }
  const C6 = { x: 34, y: 30, w: 196, h: 190 }, CB = { x: 270, y: 30, w: 44, h: 190 };
  const lobulos = p => { const d = resta(p.f, p.g); return [Math.abs(integ(d, p.x0, p.cruce)), Math.abs(integ(d, p.cruce, p.x1))]; };
  XG.figura('entre-curvas-total', {
    ini: p => ({ A: p.ini }),
    manijas: p => { const Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB); return [{ k: 'A', min: 0, max: p.mx, paso: 1, rot: () => 'A', en: v => [CB.x + CB.w / 2, Q.Y(v.A)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.A === p.sol,
    sol: p => ({ A: p.sol }),
    texto: p => { const [a1, a2] = lobulos(p); return `$A = ${T(a1)} + ${T(a2)} = ${p.sol}$`; },
    alto: () => 250, pie: 'Sube la barra hasta el área total entre las curvas.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C6), Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB), F = pol(p.f), G = pol(p.g), [a1, a2] = lobulos(p), bien = v.A === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 2, rejilla: true }) + entre(K, P, F, G, p.x0, p.cruce, 'fa', 'fa') + entre(K, P, F, G, p.cruce, p.x1, 'fg', 'fg')
        + INTK.curva(K, P, F, 'la gr', p.x0, p.x1) + INTK.curva(K, P, G, 'lm gr', p.x0, p.x1)
        + dos(K, p.ef, p.eg, 'tm');
      h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Q.Y(v.A), CB.w, Q.Y(0) - Q.Y(v.A), 'fk', 0);
      for (let k = 1; k < p.mx; k++) h += K.l(CB.x, Q.Y(k), CB.x + CB.w, Q.Y(k), 'ls');
      for (let k = 0; k <= p.mx; k += 2) h += K.t(CB.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `tu área: ${N(v.A)}`, 's tm');
      return h + K.f(f, K.r(CB.x + 6, Q.Y(a1), CB.w - 12, Q.Y(0) - Q.Y(a1), 'fa', 0) + K.r(CB.x + 6, Q.Y(a1 + a2), CB.w - 12, Q.Y(a1) - Q.Y(a1 + a2), 'fg', 0)
        + K.t(CB.x - 6, 16, `${N(a1)} + ${N(a2)} = ${N(a1 + a2)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const [a1, a2] = lobulos(p); return `Pedazos: $${T(a1)}$ y $${T(a2)}$; tu área: $${T(v.A)}$`; },
    aviso: (v, p) => p.trampas?.[String(v.A)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: dos carros y el área entre sus velocidades
  // Arriba la pista con A y B; abajo vA(t) y vB(t). La ventaja de A es d₀ + ∫₀ᵗ (vA − vB). Se fija el segundo y al soltar corre
  // el tiempo: el área entre las velocidades se pinta (a favor de A o de B) y los carros avanzan.
  //   tiro { q, et, vA, vB (coeficientes), d0, T, Tmax, igual (t con vA = vB), otra, otras: { t: aviso }, cuenta }
  const CV = { x: 34, y: 74, w: 280, h: 100 };
  const gap = (t, s) => t.d0 + integ(resta(t.vA, t.vB), 0, s);
  const posA = (t, s) => t.d0 + integ(t.vA, 0, s), posB = (t, s) => integ(t.vB, 0, s);
  const pv = t => { let hi = 0; for (let i = 0; i <= 40; i++) { const s = t.Tmax * i / 40; hi = Math.max(hi, pol(t.vA)(s), pol(t.vB)(s)); } return INTK.plano({ x0: 0, x1: t.Tmax, y0: 0, y1: Math.ceil(hi + 1) }, CV); };
  const lejos = t => { let hi = 1; for (let i = 0; i <= 40; i++) { const s = t.Tmax * i / 40; hi = Math.max(hi, posA(t, s), posB(t, s)); } return hi; };
  XG.tiros('entre-curvas-carrera', {
    perilla: t => ({ et: t.et, min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} s` }),
    meta: t => t.T, alto: 214, ms: 2000, pie: 'Fija el segundo y suelta: los carros arrancan.',
    dib(t, v, K, p, f) {
      const P = pv(t), FA = pol(t.vA), FB = pol(t.vB), s = v == null ? 0 : v * f, L = lejos(t), X = d => 40 + d / L * 270;
      let h = K.l(40, 30, 310, 30, 'lm') + K.l(40, 56, 310, 56, 'lm') + K.t(8, 34, 'A', 's ta', 'start') + K.t(8, 60, 'B', 's tg', 'start')
        + K.r(X(posA(t, s)) - 10, 22, 20, 14, 'fa', 3) + K.r(X(posB(t, s)) - 10, 48, 20, 14, 'fg', 3);
      h += INTK.ejes(K, P, { dx: t.Tmax > 8 ? 2 : 1, dy: P.y1 > 10 ? 4 : 2, etx: 't', ety: 'v' }) + entre(K, P, FA, FB, 0, s, 'fa', 'fg')
        + INTK.curva(K, P, FA, 'la gr') + INTK.curva(K, P, FB, 'lg gr') + K.t(332, 70, 'v en m/s', 's tm', 'end');
      if (v == null) return h;
      const D = gap(t, s), bien = v === t.T;
      return h + K.l(P.X(s), P.Y(P.y0), P.X(s), P.Y(P.y1), 'lm d') + K.t(34, 208, `t = ${N(s, 1)} s`, 's tm', 'start')
        + K.t(332, 208, Math.abs(D) < 1e-6 ? 'van parejos' : `adelante ${D > 0 ? 'A' : 'B'} por ${N(Math.abs(D), 1)} m`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (t.otras?.[v]) return t.otras[v];
      if (v === t.igual) return t.otra;
      const D = gap(t, v);
      return Math.abs(D) < 1e-9 ? `A los ${v} s van parejos, pero eso no es lo que se pide.` : `A los ${v} s ${D > 0 ? 'A' : 'B'} va adelante por ${N(Math.abs(D), 1)} m.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-18.js
// Cálculo Integral · juegos de la lección int-18 «Secciones transversales y discos» (spec 2026-12-07-curso-calculo-integral). Un
// sólido se rebana: si cada corte tiene área A(x), el volumen es ∫ A(x) dx. Con secciones de forma conocida A sale de la base; si
// el sólido gira, cada corte es un disco de área πR², con R medido desde el eje de giro. Los sólidos van en 2D con perspectiva
// sencilla (óvalos para los discos). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas
// XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  // f lineal a trozos por sus puntos [[x, f(x)], …] y su integral exacta (trapecios entre los quiebres).
  const lin = pts => t => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (t - a) / (b - a); }
    return pts.at(-1)[1];
  };
  const integ = (pts, a, b) => {
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b];
    let s = 0;
    for (let i = 1; i < xs.length; i++) s += (f(xs[i - 1]) + f(xs[i])) / 2 * (xs[i] - xs[i - 1]);
    return Math.round(s * 1e6) / 1e6;
  };
  // Óvalo (un disco o un corte visto de lado) como polígono.
  const ovalo = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.p(q, cls);
  };
  // Sólido acostado: eje horizontal a la altura Y0 del lienzo, radio rad(x) en píxeles, de a a b.
  const acostado = (K, X, Y0, rad, a, b, cls, n = 48) => {
    if (!(b - a > 1e-9)) return '';
    const up = [], dn = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, r = rad(x); up.push([X(x), Y0 - r]); dn.push([X(x), Y0 + r]); }
    return K.p([...up, ...dn.reverse()], cls);
  };
  const TAPA = 0.32;   // un disco de radio r se ve como un óvalo de r · 0.32 por r

  // ---------------------------------------------------------------------------- rebanar: el volumen es el área bajo A(x)
  // Arriba un poste torneado con la sección A(x) de la gráfica de abajo. Se arrastra el corte x: el trozo de la izquierda y el área
  // bajo A se pintan en vivo. Al comprobar sale el volumen.
  //   params { pts, x1, ymax, T, x0, ini, sol, k (píxeles por √A), trampas: { fin, ini }, mira: [falta, sobra], ok }
  const C1 = { x: 34, y: 142, w: 280, h: 94 }, Y1 = 68;
  const p1 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.ymax }, C1);
  XG.figura('rebanada-corta-volumen', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = p1(p); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), Y1], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$: $\\int_0^{${p.sol}} A(x)\\,dx = ${p.T}$ dm³`,
    alto: () => 262, pie: 'Arrastra el corte x: el trozo de la izquierda se pinta.',
    dib(v, K, p, f) {
      const P = p1(p), A = lin(p.pts), rad = x => p.k * Math.sqrt(Math.max(0, A(x))), V = integ(p.pts, 0, v.x), bien = Math.abs(V - p.T) < 1e-9;
      let h = K.t(8, 16, `meta: V = ${N(p.T)} dm³`, 's ta', 'start');
      h += acostado(K, P.X, Y1, rad, 0, p.x1, 'fc') + acostado(K, P.X, Y1, rad, 0, v.x, 'fa')
        + ovalo(K, P.X(p.x1), Y1, TAPA * rad(p.x1), rad(p.x1), 'fc') + ovalo(K, P.X(v.x), Y1, TAPA * rad(v.x), rad(v.x), 'fg')
        + K.l(P.X(0) - 8, Y1, P.X(p.x1) + 12, Y1, 'lm d');
      h += INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'A(x)' }) + INTK.area(K, P, A, 0, v.x, 'fa') + INTK.curva(K, P, A, 'la gr')
        + K.l(P.X(v.x), Y1 + rad(v.x), P.X(v.x), P.Y(0), 'lm d');
      return h + K.f(f, K.t(332, 16, `V(${N(v.x)}) = ${N(V)} dm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$V(${v.x}) = \\int_0^{${v.x}} A(x)\\,dx = ${T(integ(p.pts, 0, v.x))}$`,
    aviso: (v, p) => {
      const A = lin(p.pts), V = integ(p.pts, 0, v.x);
      if (p.trampas?.fin && Math.abs(A(v.x) * v.x - p.T) < 1e-9) return p.trampas.fin;
      if (p.trampas?.ini && Math.abs(A(0) * v.x - p.T) < 1e-9) return p.trampas.ini;
      return V < p.T ? p.mira[0] : p.mira[1];
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- secciones de forma conocida: el área de cada una
  // Tres secciones apoyadas en un segmento s de la base: cuadrado, semicírculo con ese diámetro y triángulo rectángulo isósceles con
  // un cateto en él. Se arrastra a cada una su área.   params { metas, fichas, trampas, mira, ok }
  const CX2 = [62, 170, 278], B2 = 122, S2 = 70;
  XG.rotula('rebanada-forma-seccion', {
    slots: () => CX2.map(x => ({ x, y: 170, w: 96, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 226,
    texto: p => `cuadrado: ${p.metas[0]}; semicírculo: ${p.metas[1]}; triángulo: ${p.metas[2]}`,
    fondo(K, p, f) {
      const [a, b, c] = CX2, m = S2 / 2;
      let h = K.r(a - m, B2 - S2, S2, S2, 'fa', 0) + K.sec(b, B2, m, 0, 180, 'fa') + K.p([[c - m, B2], [c + m, B2], [c - m, B2 - S2]], 'fa')
        + K.r(c - m, B2 - 10, 10, 10, 'fn', 0);
      h += CX2.map(x => K.l(x - m, B2, x + m, B2, 'lf gr') + K.t(x, B2 + 15, 's', 's tf')).join('');
      h += K.t(a, 30, 'cuadrado', 's tm') + K.t(b, 30, 'semicírculo', 's tm') + K.t(c, 30, 'triángulo', 's tm');
      return h + K.f(f, K.t(a, 212, 'con s = 2: 4', 's to') + K.t(b, 212, '≈ 1.57', 's to') + K.t(c, 212, '= 2', 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ secciones cuadradas sobre una base del piso
  // La base es la región entre y = −√x y y = √x (0 ≤ x ≤ L), dibujada en el piso. En x = c se levanta un cuadrado: se arrastra su
  // altura. Al comprobar se levantan los demás y sale el volumen.   params { L, c, ini, min, max, sol, trampa, mira: [bajo, alto], ok }
  const O3 = [44, 206], U3 = 56, DX3 = 20, DY3 = 14, UZ3 = 30;
  const S3 = (x, y, z) => [O3[0] + x * U3 + y * DX3, O3[1] - y * DY3 - z * UZ3];
  const cuadro = (K, x, w, s, cls) => K.p([S3(x, -w, 0), S3(x, w, 0), S3(x, w, s), S3(x, -w, s)], cls);
  XG.figura('rebanada-base-cuadrados', {
    ini: p => ({ s: p.ini }),
    manijas: p => [{ k: 's', min: p.min, max: p.max, paso: 0.5, en: v => S3(p.c, 0, v.s), de: (x, y) => (O3[1] - y) / UZ3 }],
    ok: (v, p) => v.s === p.sol,
    sol: p => ({ s: p.sol }),
    texto: p => `$s = 2\\sqrt{${p.c}} = ${p.sol}$, $A(${p.c}) = ${p.sol * p.sol}$ y $V = \\int_0^{${p.L}} (2\\sqrt{x})^2\\,dx = ${2 * p.L * p.L}$`,
    alto: () => 256, pie: 'Arrastra hacia arriba o hacia abajo el borde del cuadrado.',
    dib(v, K, p, f) {
      const w = x => Math.sqrt(Math.max(0, x)), q = [], n = 40;
      for (let i = 0; i <= n; i++) q.push(S3(p.L * i / n, w(p.L * i / n), 0));
      for (let i = n; i >= 0; i--) q.push(S3(p.L * i / n, -w(p.L * i / n), 0));
      let h = K.p(q, 'fh') + K.pl(q, 'la') + K.l(...S3(0, 0, 0), ...S3(p.L + 0.5, 0, 0), 'lm d') + K.t(S3(p.L + 0.5, 0, 0)[0] + 4, S3(p.L + 0.5, 0, 0)[1] + 4, 'x', 's tm', 'start');
      for (let x = 1; x <= p.L; x++) { const [a, b] = S3(x, 0, 0); h += K.l(a, b - 3, a, b + 3, 'lm') + K.t(a + 2, b + 14, String(x), 's tm'); }
      h += K.t(S3(p.L, w(p.L), 0)[0] - 4, S3(p.L, w(p.L), 0)[1] - 8, 'y = √x', 's tm', 'end') + K.t(S3(p.L, -w(p.L), 0)[0], S3(p.L, -w(p.L), 0)[1] + 16, 'y = −√x', 's tm', 'end');
      const wc = w(p.c), bien = v.s === p.sol;
      // Al comprobar: los otros cuadrados (con su lado verdadero) detrás y delante del que se arrastra.
      let otros = '';
      for (let x = 0.5; x < p.L; x += 0.5) if (Math.abs(x - p.c) > 0.3) otros += cuadro(K, x, w(x), 2 * w(x), 'fh') + K.pl([S3(x, -w(x), 0), S3(x, -w(x), 2 * w(x)), S3(x, w(x), 2 * w(x)), S3(x, w(x), 0)], 'lm');
      h += K.f(f, otros) + K.l(...S3(p.c, -wc, 0), ...S3(p.c, wc, 0), 'lf gr') + cuadro(K, p.c, wc, v.s, 'fa');
      h += K.t(8, 16, `sección en x = ${N(p.c)}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `lado ${N(v.s)}: área ${N(v.s * v.s)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 36, `V = ∫ (2√x)² dx, de 0 a ${p.L}: ${2 * p.L * p.L}`, 's to', 'end'));
    },
    lee: (v, p) => `lado $s = ${v.s}$, área $A = s^2 = ${T(v.s * v.s)}$`,
    aviso: (v, p) => (v.s === p.trampa ? p.mira[2] : v.s < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- discos: armar la integral sobre cada eje
  // La región bajo y = 4 − x² (primer cuadrante). Se arrastran límite de arriba, radio y variable para girar sobre el eje x (arriba)
  // y sobre el eje y (abajo). Al comprobar salen los dos volúmenes.   params { metas, fichas, trampas, mira, vx, vy, ok }
  const C4 = { x: 40, y: 12, w: 110, h: 104 }, R4 = [166, 222], COL4 = [{ x: 86, w: 44 }, { x: 172, w: 100 }, { x: 282, w: 56 }];
  XG.rotula('disco-arma-integral', {
    slots: () => R4.flatMap(y => COL4.map(c => ({ x: c.x, y, w: c.w, h: 36 }))),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 246,
    texto: p => `eje x: $V = \\pi\\int_0^{${p.metas[0]}}$ (${p.metas[1]})² ${p.metas[2]}; eje y: $V = \\pi\\int_0^{${p.metas[3]}}$ (${p.metas[4]})² ${p.metas[5]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: -0.4, x1: 2.6, y0: -0.4, y1: 4.6 }, C4), g = x => 4 - x * x;
      let h = INTK.area(K, P, g, 0, 2, 'fa') + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.curva(K, P, g, 'la gr', 0, 2)
        + K.t(P.X(1.15) + 6, P.Y(g(1.15)) - 4, 'y = 4 − x²', 's ta', 'start') + K.t(P.X(0.5), P.Y(1.2), 'R', 'ta');
      h += K.t(8, R4[0] - 24, 'girando sobre el eje x:', 's tm', 'start') + K.t(8, R4[1] - 24, 'girando sobre el eje y:', 's tm', 'start');
      for (const y of R4) h += K.t(8, y + 5, 'V = π ∫₀', 'ta', 'start') + K.t(116, y + 5, '(', 'ta') + K.t(226, y + 5, ')²', 'ta', 'start');
      return h + K.f(f, K.t(332, 40, `eje x: V = ${p.vx}`, 's to', 'end') + K.t(332, 64, `eje y: V = ${p.vy}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- discos con el eje desplazado: y = k
  // La región entre y = a·x² y la recta y = k gira sobre esa recta. En x = c se ve el disco: se arrastra su borde de abajo hasta el
  // radio verdadero. Al comprobar se dibuja el sólido entero y sale su volumen.
  //   params { a, k, c, ini, min, max, sol, trampas: { abajo, linea }, mira: [corto, largo], ok }
  const C5 = { x: 40, y: 24, w: 270, h: 216 };
  const b5 = p => Math.sqrt(p.k / p.a);
  const p5 = p => INTK.plano({ x0: -b5(p) - 0.6, x1: b5(p) + 0.6, y0: p.k - p.max - 0.4, y1: p.k + p.max + 0.4 }, C5);
  const V5 = p => { const b = b5(p); return 2 * (p.k * p.k * b - 2 * p.a * p.k * b ** 3 / 3 + p.a * p.a * b ** 5 / 5); };   // V / π
  XG.figura('disco-eje-desplazado', {
    ini: p => ({ R: p.ini }),
    manijas: p => { const P = p5(p); return [{ k: 'R', min: p.min, max: p.max, paso: 0.5, en: v => [P.X(p.c), P.Y(p.k - v.R)], de: (x, y) => p.k - P.y(y) }]; },
    ok: (v, p) => v.R === p.sol,
    sol: p => ({ R: p.sol }),
    texto: p => `$R(${p.c}) = ${p.k} - ${T(p.a * p.c * p.c)} = ${p.sol}$; $V = \\pi\\int_{-${T(b5(p))}}^{${T(b5(p))}} (${p.k} - ${p.a === 1 ? '' : T(p.a)}x^2)^2\\,dx \\approx ${T(Math.round(V5(p) * Math.PI * 10) / 10)}$`,
    alto: () => 262, pie: 'Arrastra el borde de abajo del disco.',
    dib(v, K, p, f) {
      const P = p5(p), b = b5(p), g = x => p.a * x * x, Rx = x => p.k - g(x), bien = v.R === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: 'y' });
      // Al comprobar: el sólido entero, la región y su espejo al otro lado del eje.
      h += K.f(f, INTK.area(K, P, x => p.k + Rx(x), -b, b, 'fh', g) + INTK.curva(K, P, x => p.k + Rx(x), 'lm', -b, b));
      h += INTK.area(K, P, () => p.k, -b, b, 'fa', g) + INTK.curva(K, P, g, 'la gr', -b, b)
        + K.l(P.X(P.x0), P.Y(p.k), P.X(P.x1), P.Y(p.k), 'lo d') + K.t(P.X(P.x1), P.Y(p.k) - 6, `eje y = ${N(p.k)}`, 's to', 'end');
      const cy = P.Y(p.k), ry = v.R * P.uy;
      h += ovalo(K, P.X(p.c), cy, TAPA * ry, ry, 'fg') + K.l(P.X(p.c), cy, P.X(p.c), P.Y(p.k - v.R), 'lf gr') + K.c(P.X(p.c), P.Y(g(p.c)), 4, 'fk')
        + K.t(8, 16, `disco en x = ${N(p.c)}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `R = ${N(v.R)} ${bien ? '✓' : '✗'}   V ≈ ${N(V5(p) * Math.PI, 1)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `radio $R = ${v.R}$; la curva está a $${T(p.k - p.a * p.c * p.c)}$ del eje`,
    aviso: (v, p) => {
      if (Math.abs(v.R - p.a * p.c * p.c) < 1e-9) return p.trampas.abajo;
      if (v.R === p.k) return p.trampas.linea;
      return v.R < p.sol ? p.mira[0] : p.mira[1];
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- discos: el radio va al cuadrado
  // Una tolva: la recta y = m·x gira sobre el eje x, de 0 a h. Se arrastra el extremo h; al comprobar sale su volumen π∫(mx)².
  //   params { m, T (V/π pedido), min, max, ini, sol, trampa (h con π∫R = Tπ), mira: [falta, sobra, sinCuadrado], ok }
  const C6 = { x: 30, w: 280 }, Y6 = 110, SC6 = 7;
  const X6 = x => C6.x + x * 40;
  const V6 = (p, h) => p.m * p.m * h ** 3 / 3;   // V / π
  XG.figura('disco-tolva-volumen', {
    ini: p => ({ h: p.ini }),
    manijas: p => [{ k: 'h', min: p.min, max: p.max, paso: 0.5, rot: () => 'h', en: v => [X6(v.h), Y6], de: x => (x - C6.x) / 40 }],
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.sol}$: $\\pi\\int_0^{${p.sol}} (${p.m}x)^2\\,dx = \\tfrac{${p.m * p.m}\\pi h^3}{3} = ${p.T}\\pi$`,
    alto: () => 240, pie: 'Arrastra el extremo h de la tolva.',
    dib(v, K, p, f) {
      const rad = x => SC6 * p.m * x, V = V6(p, v.h), bien = Math.abs(V - p.T) < 1e-9;
      let h = K.l(X6(0), 214, X6(7), 214, 'lm');
      for (let x = 0; x <= 7; x++) h += K.l(X6(x), 210, X6(x), 218, 'lm') + K.t(X6(x), 232, String(x), 's tm');
      h += K.t(X6(7) + 6, 218, 'x', 's tm', 'start');
      h += acostado(K, X6, Y6, rad, 0, v.h, 'fa') + ovalo(K, X6(v.h), Y6, TAPA * rad(v.h), rad(v.h), 'fc')
        + K.l(X6(0) - 6, Y6, X6(7), Y6, 'lm d') + K.l(X6(v.h), Y6 + rad(v.h), X6(v.h), 210, 'lm d');
      h += K.t(8, 16, `meta: V = ${p.T}π dm³`, 's ta', 'start');
      return h + K.f(f, K.t(8, 34, `V = ${N(V)}π dm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$V = \\pi\\int_0^{${v.h}} (${p.m}x)^2\\,dx = ${T(V6(p, v.h))}\\pi$`,
    aviso: (v, p) => (v.h === p.trampa ? p.mira[2] : V6(p, v.h) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- en movimiento: el agua que llena una copa de revolución
  // La copa sale de girar x = R(y) = √c2 · y^e sobre el eje y. Se fija la altura del agua y al soltar el agua sube hasta ahí; al
  // final se ve si cupo el volumen pedido.   tiro { q, c2, e, r2 (R² en TeX), V (volumen pedido / π), H, Hmax }
  const X7 = 112, YB7 = 196, UY7 = 20, UX7 = 24;
  const R7 = (t, y) => Math.sqrt(t.c2) * Math.max(0, y) ** t.e;
  const V7 = (t, h) => t.c2 * h ** (2 * t.e + 1) / (2 * t.e + 1);   // V / π
  XG.tiros('disco-llena-copa', {
    perilla: t => ({ et: 'altura del agua (cm)', min: 0, max: t.Hmax, cara: v => v, lee: v => `${v} cm` }),
    meta: t => t.H, alto: 216, ms: 1700, pie: 'Fija la altura y suelta: el agua cae.',
    dib(t, v, K, p, f) {
      const s = v == null ? 0 : v * f, n = 40, izq = [], der = [];
      for (let i = 0; i <= n; i++) { const y = t.Hmax * i / n; izq.push([X7 - R7(t, y) * UX7, YB7 - y * UY7]); der.push([X7 + R7(t, y) * UX7, YB7 - y * UY7]); }
      let h = '';
      if (s > 1e-6) {
        const ag = [];
        for (let i = 0; i <= n; i++) { const y = s * i / n; ag.push([X7 - R7(t, y) * UX7, YB7 - y * UY7]); }
        for (let i = n; i >= 0; i--) { const y = s * i / n; ag.push([X7 + R7(t, y) * UX7, YB7 - y * UY7]); }
        h += K.p(ag, 'fa') + ovalo(K, X7, YB7 - s * UY7, R7(t, s) * UX7, 0.22 * R7(t, s) * UX7, 'fa');
      }
      h += K.pl(izq, 'la gr') + K.pl(der, 'la gr') + ovalo(K, X7, YB7 - t.Hmax * UY7, R7(t, t.Hmax) * UX7, 0.22 * R7(t, t.Hmax) * UX7, 'fn')
        + K.l(X7, YB7 + 6, X7, YB7 - t.Hmax * UY7 - 12, 'lm d');
      // Regla de alturas a la derecha.
      h += K.l(224, YB7, 224, YB7 - t.Hmax * UY7, 'lm');
      for (let y = 0; y <= t.Hmax; y++) h += K.l(220, YB7 - y * UY7, 228, YB7 - y * UY7, 'lm') + K.t(232, YB7 - y * UY7 + 4, String(y), 's tm', 'start');
      if (v != null) h += K.l(214, YB7 - s * UY7, 232, YB7 - s * UY7, 'lo gr');
      h += K.t(332, 16, `meta: ${t.V}π cm³`, 's ta', 'end');
      if (v == null) return h;
      const bien = v === t.H;
      return h + K.t(332, 40, `h = ${N(s, 1)} cm`, 's tm', 'end') + K.f(f * 3 - 2, K.t(332, 62, `V = ${N(V7(t, v))}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const Vv = V7(t, v); return `Con ${v} cm de agua caben ${N(Vv)}π cm³: ${Vv > t.V ? 'más' : 'menos'} que ${t.V}π.`; },
    cuenta: t => `$\\pi\\int_0^{${t.H}} ${t.r2}\\,dy = ${t.V}\\pi$`,
  });
})();
;
//#archivo js/games/int-escena-19.js
// Cálculo Integral · juegos de la lección int-19 «Arandelas» (spec 2026-12-07-curso-calculo-integral). Una región entre dos
// curvas gira alrededor de un eje y cada rebanada es una arandela: área π(R² − r²), nunca π(R − r)²; los radios se miden desde el
// eje de giro (|curva − k|), el de afuera sale de la curva más lejana y, con eje vertical, se integra en y. Los sólidos se dibujan
// en 2D con perspectiva sencilla (elipses para las arandelas), con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  // Una curva por sus datos: { c: [c₀, c₁, c₂], s } es c₀ + c₁x + c₂x² + s·√x (x ≥ 0 en la raíz). Así caben en los parámetros.
  const fn = s => x => (s.c || []).reduce((t, c, i) => t + c * x ** i, 0) + (s.s || 0) * Math.sqrt(Math.max(0, x));
  // ∫ₐᵇ h por Simpson (las funciones de aquí son polinomios y raíces: basta y sobra).
  const simp = (h, a, b, n = 600) => { const d = (b - a) / n; let s = h(a) + h(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * h(a + i * d); return s * d / 3; };
  const N = (v, d = 2) => INTK.num(v, d);
  const T = v => String(Math.round(v * 1000) / 1000);
  const neg = v => (v < 0 ? `(${T(v)})` : T(v));
  // Puntos de una elipse (o de un arco de ella) de centro (cx, cy), semiejes rx, ry; ángulos en radianes, contra el reloj.
  const ovalo = (cx, cy, rx, ry, t0 = 0, t1 = 2 * Math.PI, n = 40) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; q.push([cx + rx * Math.cos(t), cy - ry * Math.sin(t)]); }
    return q;
  };
  // Arandela en perspectiva (su eje es horizontal): elipse angosta de alto 2R con el hueco de alto 2r (en píxeles).
  const E = 0.3;
  const arandela = (K, cx, cy, R, r, cls = 'fg') => (R > 0.5 ? K.p(ovalo(cx, cy, E * R, R), cls) : '') + (r > 0.5 ? K.p(ovalo(cx, cy, E * r, r), 'fc') : '');
  // Media arandela (el corte de un lado del eje): dir = 1 hacia arriba en pantalla, −1 hacia abajo.
  const media = (K, cx, cy, R, r, dir, cls = 'fg') => {
    if (R < 0.5) return '';
    const fuera = ovalo(cx, cy, E * R, dir * R, 0, Math.PI), dentro = r > 0.5 ? ovalo(cx, cy, E * r, dir * r, 0, Math.PI).reverse() : [[cx, cy]];
    return K.p([...fuera, ...dentro], cls);
  };
  // Región entre dos curvas de x (arriba f, abajo g) de a a b.
  const region = (K, P, f, g, a, b, cls = 'fa') => INTK.area(K, P, f, a, b, cls, g);

  // ----------------------------------------------------------------------------- los radios se miden desde el eje de giro
  // La región entre f y g gira alrededor de y = k; en x = c se arrastran el radio de afuera R y el del hueco r (desde el eje).
  // Mientras tanto se ve la media arandela que forman; al comprobar salen los radios buenos.
  //   params { f, g, a, b, k, c, vista: [x0, x1, y0, y1], max, ini: { R, r }, desdeX, cambia, soloR, soloR2, mira, ok }
  const C1 = { x: 34, y: 26, w: 236, h: 226 };
  const p1 = p => INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: p.vista[2], y1: p.vista[3] }, C1);
  const radios = p => {
    const f = fn(p.f)(p.c), g = fn(p.g)(p.c), s = (f + g) / 2 > p.k ? 1 : -1;
    const lejos = s > 0 ? Math.max(f, g) : Math.min(f, g), cerca = s > 0 ? Math.min(f, g) : Math.max(f, g);
    return { s, lejos, cerca, R: Math.abs(lejos - p.k), r: Math.abs(cerca - p.k) };
  };
  XG.figura('arandela-radios', {
    ini: p => ({ ...p.ini }),
    manijas: p => {
      const P = p1(p), { s } = radios(p);
      return [{ k: 'R', min: 0.5, max: p.max, paso: 0.5, rot: () => 'R', en: v => [P.X(p.c), P.Y(p.k + s * v.R)], de: (x, y) => s * (P.y(y) - p.k) },
        { k: 'r', min: 0, max: p.max, paso: 0.5, rot: () => 'r', en: v => [P.X(p.c) + 36, P.Y(p.k + s * v.r)], de: (x, y) => s * (P.y(y) - p.k) }];
    },
    ok: (v, p) => { const b = radios(p); return v.R === b.R && v.r === b.r; },
    sol: p => { const b = radios(p); return { R: b.R, r: b.r }; },
    texto: p => { const b = radios(p); return `$R = ${T(b.R)}$ y $r = ${T(b.r)}$, medidos desde el eje $y = ${T(p.k)}$`; },
    alto: () => 262, pie: 'Arrastra R y r: miden desde el eje de giro.',
    dib(v, K, p, f) {
      const P = p1(p), F = fn(p.f), G = fn(p.g), b = radios(p), s = b.s, X = P.X(p.c), Yk = P.Y(p.k), u = P.uy;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + region(K, P, F, G, p.a, p.b) + INTK.curva(K, P, F, 'la gr', p.a, p.b) + INTK.curva(K, P, G, 'la gr', p.a, p.b);
      h += K.l(P.X(P.x0), Yk, P.X(P.x1), Yk, 'lg gr d') + K.t(332, Yk + (s > 0 ? 16 : -8), `eje y = ${N(p.k)}`, 's tg', 'end');
      h += K.l(X, P.Y(P.y0), X, P.Y(P.y1), 'ls d') + K.t(X, P.Y(P.y0) + 12, `x = ${N(p.c)}`, 's tm');
      h += media(K, X, Yk, v.R * u, v.r * u, s) + K.l(X, Yk, X, P.Y(p.k + s * v.R), 'la gr') + K.l(X + 36, Yk, X + 36, P.Y(p.k + s * v.r), 'la');
      const bien = v.R === b.R && v.r === b.r;
      return h + K.t(8, 14, 'la región gira alrededor del eje', 's tm', 'start') + K.f(f, K.l(X - 12, Yk, X - 12, P.Y(b.lejos), 'lo gr') + K.l(X + 48, Yk, X + 48, P.Y(b.cerca), 'lo gr')
        + K.t(332, 32, `R = ${N(b.R)}   r = ${N(b.r)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const b = radios(p); return b.s > 0 ? `$R = ${T(b.lejos)} - ${neg(p.k)} = ${T(b.R)}$, $r = ${T(b.cerca)} - ${neg(p.k)} = ${T(b.r)}$` : `$R = ${T(p.k)} - ${T(b.lejos)} = ${T(b.R)}$, $r = ${T(p.k)} - ${T(b.cerca)} = ${T(b.r)}$`; },
    aviso: (v, p) => {
      const b = radios(p);
      if (p.k !== 0 && v.R === Math.abs(b.lejos) && v.r === Math.abs(b.cerca)) return p.desdeX;
      if (v.R === b.r && v.r === b.R) return p.cambia;
      if (v.R === b.R) return p.soloR;
      if (v.r === b.r) return p.soloR2;
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- el hueco justo: π(R² − r²), no π(R − r)²
  // De frente, una rebanada de tubo: el borde de afuera es fijo y se agranda o achica el hueco hasta que el área sea la pedida.
  //   params { R, A (en múltiplos de π), ini, sol, trampas: { r: aviso }, mira: [poco material, mucho material], ok }
  const CX2 = 112, CY2 = 124, U2 = 20;
  XG.figura('arandela-hueco', {
    ini: p => ({ r: p.ini }),
    manijas: p => [{ k: 'r', min: 0.5, max: p.R - 0.5, paso: 0.5, rot: () => 'r', en: v => [CX2 + v.r * U2, CY2], de: x => (x - CX2) / U2 }],
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = ${p.sol}$: $\\pi(${p.R}^2 - ${p.sol}^2) = ${p.A}\\pi$`,
    alto: () => 258, pie: 'Arrastra el borde del hueco.',
    dib(v, K, p, f) {
      const A = p.R ** 2 - v.r ** 2, bien = v.r === p.sol;
      let h = K.c(CX2, CY2, p.R * U2, 'fg') + K.c(CX2, CY2, v.r * U2, 'fc') + K.l(CX2, CY2, CX2 + v.r * U2, CY2, 'la gr');
      const q = K.at(CX2, CY2, p.R * U2, 135);
      h += K.l(CX2, CY2, q[0], q[1], 'lm') + K.t(q[0] - 4, q[1] - 6, `R = ${N(p.R)}`, 's tm', 'end');
      h += K.l(CX2, 244, CX2 + p.R * U2, 244, 'lm');
      for (let i = 0; i <= p.R; i++) h += K.l(CX2 + i * U2, 240, CX2 + i * U2, 248, 'lm') + K.t(CX2 + i * U2, 258, String(i), 's tm');
      // De lado: la misma rebanada con grosor Δx.
      const x2 = 276, y2 = 124, k2 = 9;
      h += arandela(K, x2 + 12, y2, p.R * k2, v.r * k2, 'fg') + arandela(K, x2, y2, p.R * k2, v.r * k2, 'fg') + K.t(x2 + 6, y2 + p.R * k2 + 18, 'grosor Δx', 's tm');
      h += K.t(8, 16, `meta: área = ${N(p.A)}π`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `π(${N(p.R)}² − ${N(v.r)}²) = ${N(A)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\pi(R^2 - r^2) = \\pi(${p.R}^2 - ${T(v.r)}^2) = ${T(p.R ** 2 - v.r ** 2)}\\pi$`,
    aviso: (v, p) => p.trampas?.[String(v.r)] || (p.R ** 2 - v.r ** 2 < p.A ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- armar la integral: rótulos para límites y radios
  // Arriba la región y el eje (horizontal: se integra en x; vertical: en y); abajo V = π ∫ (□² − □²) d· con cuatro lugares.
  //   params { f, g (de x; en el vertical, x = f(y) a la derecha y x = g(y) a la izquierda), a, b, k (eje), vista, metas, fichas,
  //            et: [rótulo de f, rótulo de g], trampas, mira: [límites, radios], ok }
  const SL = [{ x: 62, y: 180, w: 46, h: 32 }, { x: 62, y: 226, w: 46, h: 32 }, { x: 156, y: 204, w: 86, h: 38 }, { x: 270, y: 204, w: 86, h: 38 }];
  const CF = { x: 34, y: 18, w: 280, h: 128 };
  // Una ficha (texto plano) escrita en TeX para la solución: x² → x^2, √y → \sqrt{y}, y/2 → \tfrac{y}{2}, − → -.
  const aTex = s => s.replace(/−/g, '-').replace(/√(\w)/g, '\\sqrt{$1}').replace(/(\w)\/(\d)/g, '\\tfrac{$1}{$2}').replace(/²/g, '^2');
  function arma(name, vertical) {
    const d = vertical ? 'dy' : 'dx';
    XG.rotula(name, {
      slots: () => SL,
      fichas: p => p.fichas, metas: p => p.metas, alto: () => 252,
      texto: p => { const m = p.metas.map(aTex); return `$V = \\pi\\int_{${m[1]}}^{${m[0]}} \\left((${m[2]})^2 - (${m[3]})^2\\right)${d}$`; },
      fondo(K, p, f) {
        const P = INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: p.vista[2], y1: p.vista[3] }, CF), F = fn(p.f), G = fn(p.g);
        let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
        if (!vertical) {
          h += region(K, P, F, G, p.a, p.b) + INTK.curva(K, P, F, 'la gr', p.a, p.b) + INTK.curva(K, P, G, 'la gr', p.a, p.b)
            + K.l(P.X(P.x0), P.Y(p.k), P.X(P.x1), P.Y(p.k), 'lg gr d') + K.t(P.X(P.x1), P.Y(p.k) - 6, `eje y = ${N(p.k)}`, 's tg', 'end');
          const xm = (p.a + p.b) / 2, fm = F(xm), gm = G(xm), lj = Math.abs(fm - p.k) > Math.abs(gm - p.k) ? fm : gm, cc = lj === fm ? gm : fm;
          h += K.f(f, K.l(P.X(xm) - 5, P.Y(p.k), P.X(xm) - 5, P.Y(lj), 'lo gr') + K.l(P.X(xm) + 5, P.Y(p.k), P.X(xm) + 5, P.Y(cc), 'lo'));
        } else {
          const izq = [], der = [];
          for (let i = 0; i <= 40; i++) { const y = p.a + (p.b - p.a) * i / 40; der.push([P.X(F(y)), P.Y(y)]); izq.push([P.X(G(y)), P.Y(y)]); }
          h += K.p([...der, ...izq.reverse()], 'fa') + K.pl(der, 'la gr') + K.pl(izq.reverse(), 'la gr')
            + K.l(P.X(p.k), P.Y(P.y0), P.X(p.k), P.Y(P.y1), 'lg gr d') + K.t(P.X(p.k) + 4, P.Y(P.y1) + 10, `eje x = ${N(p.k)}`, 's tg', 'start');
          const ym = (p.a + p.b) / 2, fm = F(ym), gm = G(ym), lj = Math.abs(fm - p.k) > Math.abs(gm - p.k) ? fm : gm, cc = lj === fm ? gm : fm;
          h += K.f(f, K.l(P.X(p.k), P.Y(ym) - 5, P.X(lj), P.Y(ym) - 5, 'lo gr') + K.l(P.X(p.k), P.Y(ym) + 5, P.X(cc), P.Y(ym) + 5, 'lo'));
        }
        h += K.t(P.X(p.lf[0]), P.Y(p.lf[1]), p.et[0], 's ta', 'start') + K.t(P.X(p.lg[0]), P.Y(p.lg[1]), p.et[1], 's ta', 'start');
        return h + K.t(8, 168, 'V =', 'ta', 'start') + K.t(36, 212, 'π∫', 'ta', 'end') + K.t(104, 210, '(', 'ta')
          + K.t(213, 210, '² −', 'ta') + K.t(314, 210, `)²${d}`, 's ta', 'start')
          + K.t(156, 170, 'R, de afuera', 's tm') + K.t(270, 170, 'r, del hueco', 's tm');
      },
      aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i < 2 ? 0 : 1]; },
      bien: p => p.ok,
    });
  }
  arma('arandela-arma-integral', false);
  arma('arandela-eje-vertical', true);

  // -------------------------------------------------------------------------- ¿alrededor de qué eje? leer la integral
  // Se da la integral; se arrastra el eje horizontal y = k hasta que sus radios sean los de la integral. Mientras tanto, los
  // radios se ven como trazos del eje a las curvas; al comprobar salen escritos y el eje bueno.
  //   params { f, g, a, b, sol, kmin, kmax, ini, vista, R, r (textos de la integral), trampas: { k: aviso }, mira, ok }
  const C4 = { x: 34, y: 26, w: 250, h: 222 };
  const p4 = p => INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: p.vista[2], y1: p.vista[3] }, C4);
  XG.figura('arandela-eje-busca', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = p4(p); return [{ k: 'k', min: p.kmin, max: p.kmax, paso: 0.5, rot: () => 'k', en: v => [P.X(P.x1) + 22, P.Y(v.k)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `El eje es $y = ${p.sol}$: $R = ${p.R}$ y $r = ${p.r}$`,
    alto: () => 262, pie: 'Arrastra el eje de giro.',
    dib(v, K, p, f) {
      const P = p4(p), F = fn(p.f), G = fn(p.g);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + region(K, P, F, G, p.a, p.b) + INTK.curva(K, P, F, 'la gr', p.a, p.b) + INTK.curva(K, P, G, 'la gr', p.a, p.b);
      for (const x of [p.a + (p.b - p.a) * 0.25, p.a + (p.b - p.a) * 0.75]) {
        const fy = F(x), gy = G(x), lj = Math.abs(fy - v.k) >= Math.abs(gy - v.k) ? fy : gy, cc = lj === fy ? gy : fy;
        h += K.l(P.X(x) - 3, P.Y(v.k), P.X(x) - 3, P.Y(lj), 'lg gr') + K.l(P.X(x) + 3, P.Y(v.k), P.X(x) + 3, P.Y(cc), 'lg');
      }
      h += K.l(P.X(P.x0), P.Y(v.k), P.X(P.x1) + 10, P.Y(v.k), 'lg gr d') + K.t(8, 14, 'eje de giro: y = k', 's tm', 'start');
      const bien = v.k === p.sol;
      return h + K.f(f, (bien ? '' : K.l(P.X(P.x0), P.Y(p.sol), P.X(P.x1), P.Y(p.sol), 'lo d'))
        + K.t(332, 14, `k = ${N(v.k)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Con $y = ${T(v.k)}$: $R = ${p.et[0]} - ${neg(v.k)}$ y $r = ${p.et[1]} - ${neg(v.k)}$`,
    aviso: (v, p) => p.trampas?.[String(v.k)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ el sólido que se alarga: V(b) = π ∫₀ᵇ (R² − r²) dx
  // Un cilindro de radio R con una cavidad r(x) que se ensancha (gira alrededor del eje x). Se arrastra el largo b hasta que el
  // material sea el pedido. El sólido se ve de lado, con su cara final en perspectiva.
  //   params { R, cav (curva del hueco), T (en múltiplos de π), bmin, bmax, ini, sol, vista, mira: [falta, sobra], trampa, ok }
  const C6 = { x: 34, y: 34, w: 270, h: 196 };
  const p6 = p => INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: -p.vista[2], y1: p.vista[2] }, C6);
  const V6 = (p, b) => simp(x => p.R ** 2 - fn(p.cav)(x) ** 2, 0, b);
  XG.figura('arandela-largo', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'b', min: p.bmin, max: p.bmax, paso: 0.5, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $\\pi\\int_0^{${p.sol}} \\left(${p.R}^2 - r(x)^2\\right)dx = ${p.T}\\pi$`,
    alto: () => 250, pie: 'Arrastra b: el sólido se alarga.',
    dib(v, K, p, f) {
      const P = p6(p), r = fn(p.cav), R = () => p.R, mr = x => -r(x), mR = () => -p.R, Vb = V6(p, v.b), bien = Math.abs(Vb - p.T) < 1e-6;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' });
      h += region(K, P, R, r, 0, v.b, 'fa') + region(K, P, mr, mR, 0, v.b, 'fh') + INTK.curva(K, P, r, 'la', 0, v.b) + INTK.curva(K, P, mr, 'la d', 0, v.b)
        + K.l(P.X(0), P.Y(p.R), P.X(v.b), P.Y(p.R), 'la gr') + K.l(P.X(0), P.Y(-p.R), P.X(v.b), P.Y(-p.R), 'la d');
      h += arandela(K, P.X(v.b), P.Y(0), p.R * P.uy, r(v.b) * P.uy, 'fg') + K.t(P.X(0), P.Y(p.R) - 8, `R = ${N(p.R)}`, 's tm', 'start');
      h += K.t(8, 16, `meta: V = ${N(p.T)}π`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `V = ${N(Vb)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$V(${T(v.b)}) = \\pi\\int_0^{${T(v.b)}} \\left(${p.R}^2 - r(x)^2\\right)dx = ${T(V6(p, v.b))}\\pi$`,
    aviso: (v, p) => (Math.abs(simp(x => (p.R - fn(p.cav)(x)) ** 2, 0, v.b) - p.T) < 0.3 ? p.trampa : V6(p, v.b) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ en movimiento: el torno que talla la pieza
  // Se fija el volumen (en múltiplos de π) y al soltar el torno gira: las arandelas se apilan de a a b, el sólido aparece y el
  // medidor de material sube hasta el volumen de verdad; la raya marca el valor elegido.
  //   tiro { q, f, g, a, b, k, V (meta, entero), trampas: { valor: aviso } }
  const CT = { x: 30, y: 30, w: 206, h: 160 }, MT = { x: 284, y: 34, w: 34, h: 150 }, VMAX = 24;
  const pt = t => {
    const F = fn(t.f), G = fn(t.g); let lo = t.k, hi = t.k;
    for (let i = 0; i <= 20; i++) { const x = t.a + (t.b - t.a) * i / 20; for (const y of [F(x), G(x)]) { const d = Math.abs(y - t.k); lo = Math.min(lo, t.k - d); hi = Math.max(hi, t.k + d); } }
    return INTK.plano({ x0: 0, x1: t.b + 0.4, y0: Math.min(lo, 0) - 0.3, y1: Math.max(hi, 0) + 0.3 }, CT);
  };
  const Vt = (t, s) => simp(x => { const F = fn(t.f)(x) - t.k, G = fn(t.g)(x) - t.k; return Math.max(F * F, G * G) - Math.min(F * F, G * G); }, t.a, s);
  const yM = v => MT.y + MT.h - Math.min(v, VMAX) / VMAX * MT.h;
  XG.tiros('arandela-torno', {
    perilla: () => ({ et: 'volumen ÷ π', min: 0, max: VMAX, cara: v => v, lee: v => `${v}π` }),
    meta: t => t.V, alto: 212, ms: 2000, pie: 'Fija el volumen y suelta: el torno gira.',
    dib(t, v, K, p, f) {
      const P = pt(t), F = fn(t.f), G = fn(t.g), s = v == null ? t.a : t.a + (t.b - t.a) * f;
      const R = x => Math.max(Math.abs(F(x) - t.k), Math.abs(G(x) - t.k)), r = x => Math.min(Math.abs(F(x) - t.k), Math.abs(G(x) - t.k));
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: 'y' }) + K.l(P.X(P.x0), P.Y(t.k), P.X(P.x1), P.Y(t.k), 'lg gr d') + K.t(CT.x, 16, `eje y = ${N(t.k)}`, 's tg', 'start');
      if (s > t.a + 1e-6) {
        h += region(K, P, x => t.k + R(x), x => t.k + r(x), t.a, s, 'fh') + region(K, P, x => t.k - r(x), x => t.k - R(x), t.a, s, 'fh');
        const n = 8;
        for (let i = 0; i <= n; i++) { const x = t.a + (t.b - t.a) * i / n; if (x <= s + 1e-9) h += arandela(K, P.X(x), P.Y(t.k), R(x) * P.uy, r(x) * P.uy, 'fg'); }
      }
      h += region(K, P, F, G, t.a, t.b, 'fa') + INTK.curva(K, P, F, 'la gr', t.a, t.b) + INTK.curva(K, P, G, 'la gr', t.a, t.b);
      const Vs = v == null ? 0 : Vt(t, s);
      h += K.r(MT.x, MT.y, MT.w, MT.h, 'fc', 4) + K.r(MT.x, yM(Vs), MT.w, MT.y + MT.h - yM(Vs), 'fg', 2) + K.t(MT.x + MT.w / 2, 16, 'material', 's tm')
        + K.t(MT.x + MT.w / 2, MT.y + MT.h + 16, `${N(Vs, 1)}π`, 's tm');
      if (v == null) return h;
      const bien = v === t.V;
      return h + K.l(MT.x - 8, yM(v), MT.x + MT.w + 4, yM(v), 'lf gr') + K.t(MT.x - 10, yM(v) + 4, `${v}π`, 's tf', 'end')
        + K.f(f * 3 - 2, K.t(CT.x, 206, `V = ${N(Vt(t, t.b), 2)}π · elegiste ${v}π`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => t.trampas?.[String(v)] || `Con ese eje el volumen no es ${v}π: el torno talló ${N(Vt(t, t.b), 2)}π. Revisa los radios desde el eje.`,
    cuenta: t => `$V = \\pi\\int_{${t.a}}^{${t.b}} \\left(R^2 - r^2\\right)dx = ${t.V}\\pi$`,
  });
})();
;
//#archivo js/games/int-escena-20.js
// Cálculo Integral · juegos de la lección int-20 «Cascarones cilíndricos» (spec 2026-12-07-curso-calculo-integral). Una tira
// delgada paralela al eje de giro barre un tubo hueco, un cascarón: desenrollado es una lámina de largo 2πr, alto h y grosor Δx, y
// el volumen del sólido es 2π∫(radio)(altura) dx, con el radio medido desde el eje de giro. Los sólidos van en 2D con perspectiva
// sencilla (óvalos para las bocas de los tubos). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y
// las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  // Óvalo (la boca de un tubo vista de lado) como polígono, o solo su borde.
  const ovalo = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.p(q, cls);
  };
  const borde = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.pl(q, cls);
  };
  // Pared de un tubo parado: de la boca de arriba (yT) a la de abajo (yB), con la mitad de enfrente de cada boca.
  const tubo = (K, cx, yT, yB, rx, ry, cls, n = 24) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; q.push([cx + rx * Math.cos(a), yB + ry * Math.sin(a)]); }
    for (let i = n; i >= 0; i--) { const a = Math.PI * i / n; q.push([cx + rx * Math.cos(a), yT + ry * Math.sin(a)]); }
    return K.p(q, cls);
  };

  // ------------------------------------------------------------------------- un cascarón desenrollado: largo 2πr
  // Arriba un tubo delgado (radio r, altura h, grosor e). Se corta y se desenrolla: se arrastra el extremo de la lámina sobre una
  // regla marcada en múltiplos de π. Al comprobar sale el largo verdadero y el volumen 2πr·h·e.
  //   params { r, h, e, ini, min, max, sol (= 2r), trampas: { valor: aviso }, mira: [corto, largo], ok }
  const X1 = L => 24 + 32 * L, YP1 = 140, U1 = 20;
  XG.figura('cascaron-desenrolla', {
    ini: p => ({ L: p.ini }),
    manijas: p => [{ k: 'L', min: p.min, max: p.max, paso: 1, rot: () => 'L', en: v => [X1(v.L), YP1 + p.h * U1 / 2], de: x => (x - 24) / 32 }],
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `largo $2\\pi r = ${p.sol}\\pi$; $\\Delta V \\approx 2\\pi r\\,h\\,\\Delta x = ${T(p.sol * p.h * p.e)}\\pi$`,
    alto: () => 236, pie: 'Arrastra el extremo de la lámina.',
    dib(v, K, p, f) {
      const cx = 92, yT = 30, yB = yT + p.h * U1, rx = p.r * U1, ry = 0.28 * rx, ri = (p.r - p.e) * U1, bien = v.L === p.sol;
      let h = tubo(K, cx, yT, yB, rx, ry, 'fa') + ovalo(K, cx, yT, rx, ry, 'fg') + ovalo(K, cx, yT, ri, 0.28 * ri, 'fn')
        + K.l(cx, yT + ry, cx, yB + ry, 'lf gr d') + K.l(cx, yT, cx + rx, yT, 'lm');
      h += K.t(174, 30, `radio r = ${N(p.r)} cm`, 's tm', 'start') + K.t(174, 50, `altura h = ${N(p.h)} cm`, 's tm', 'start')
        + K.t(174, 70, `grosor Δx = ${N(p.e)} cm`, 's tm', 'start');
      h += K.ar(cx, yB + ry + 6, cx, YP1 - 12, 'lm') + K.t(cx + 10, YP1 - 16, 'se corta y se desenrolla', 's tm', 'start');
      // La lámina: cara de enfrente y su canto (el grosor).
      const x1 = X1(v.L), alto = p.h * U1, g = 8;
      h += K.p([[24, YP1], [x1, YP1], [x1 + g, YP1 - g], [24 + g, YP1 - g]], 'fg') + K.r(24, YP1, x1 - 24, alto, 'fa', 0);
      // Regla en múltiplos de π.
      h += K.l(24, 194, X1(p.max), 194, 'lm') + K.t(24, 210, '0', 's tm');
      for (let k = 1; k <= p.max; k++) h += K.l(X1(k), 190, X1(k), 198, 'lm') + K.t(X1(k), 210, k === 1 ? 'π' : `${k}π`, 's tm');
      h += K.f(f, K.pl([[24, YP1], [X1(p.sol), YP1], [X1(p.sol), YP1 + alto], [24, YP1 + alto]], 'lo gr d')
        + K.t(8, 230, `ΔV ≈ ${v.L}π · ${N(p.h)} · ${N(p.e)} = ${N(v.L * p.h * p.e)}π cm³`, 's to', 'start'));
      return h + K.f(f, K.t(332, 16, `largo ${v.L}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `largo $= ${v.L}\\pi$; volumen $\\approx ${v.L}\\pi \\cdot ${p.h} \\cdot ${p.e} = ${T(v.L * p.h * p.e)}\\pi$`,
    aviso: (v, p) => p.trampas?.[v.L] || (v.L < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------ qué tira pesa más: el cascarón vale radio × altura
  // La región bajo la recta y = H(1 − x/b) gira sobre el eje y. Se arrastra una tira vertical; se ve el cascarón que barre. Al
  // comprobar sale su r·h y el mayor.   params { H, b, w, ini, min, max, sol, trampas: { alta, ancha }, mira: [antes, despues], ok }
  const C2 = { x: 20, y: 34, w: 300, h: 186 };
  const p2 = p => INTK.plano({ x0: -p.b - 0.4, x1: p.b + 0.6, y0: -0.6, y1: p.H + 0.6 }, C2);
  const f2 = p => x => p.H * (1 - x / p.b);
  XG.figura('cascaron-pesa-tira', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = p2(p); return [{ k: 'c', min: p.min, max: p.max, paso: 0.25, rot: () => 'x', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$x = ${p.sol}$: $r \\cdot h = ${p.sol} \\cdot ${T(f2(p)(p.sol))} = ${T(p.sol * f2(p)(p.sol))}$, el mayor; $V = 2\\pi\\int_0^{${p.b}} x\\,(${p.H} - ${T(p.H / p.b)}x)\\,dx = ${T(p.H * p.b * p.b / 3)}\\pi$`,
    alto: () => 246, pie: 'Arrastra la tira por el eje x.',
    dib(v, K, p, f) {
      const P = p2(p), g = f2(p), hc = g(v.c), rx = v.c * P.ux, ry = 0.2 * rx, bien = v.c === p.sol;
      let h = tubo(K, P.X(0), P.Y(hc), P.Y(0), rx, ry, 'fh') + borde(K, P.X(0), P.Y(hc), rx, ry, 'lm');
      h += INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: '' }) + INTK.area(K, P, g, 0, p.b, 'fc') + INTK.curva(K, P, g, 'la gr', 0, p.b)
        + K.t(P.X(p.b * 0.55) + 8, P.Y(g(p.b * 0.55)) - 6, `y = ${N(p.H)} − ${N(p.H / p.b)}x`, 's ta', 'start');
      h += K.r(P.X(-v.c - p.w / 2), P.Y(hc), p.w * P.ux, hc * P.uy, 'fh', 0) + K.r(P.X(v.c - p.w / 2), P.Y(hc), p.w * P.ux, hc * P.uy, 'fa', 0)
        + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lo d') + K.t(P.X(0) - 6, 46, 'eje de giro', 's to', 'end');
      h += K.t(8, 16, 'el cascarón de más volumen', 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `r·h = ${N(v.c)} · ${N(hc)} = ${N(v.c * hc)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, `el mayor: ${N(p.sol * g(p.sol))}, en x = ${N(p.sol)}`, 's to', 'end'));
    },
    lee: (v, p) => `cascarón en $x = ${v.c}$: $r \\cdot h = ${v.c} \\cdot ${T(f2(p)(v.c))} = ${T(v.c * f2(p)(v.c))}$`,
    aviso: (v, p) => (v.c === p.min ? p.trampas.alta : v.c === p.max ? p.trampas.ancha : v.c < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------- todas las tiras pesan igual: la región bajo y = c/x
  // La región bajo y = c/x, de x = 1 a x = b, gira sobre el eje y. Cada cascarón tiene r·h = c, así que el volumen 2πc(b − 1)
  // crece parejo. Se arrastra b; al comprobar sale el volumen.   params { c, T (V/π pedido), ini, min, max, sol, trampa, mira, ok }
  const C3 = { x: 14, y: 40, w: 312, h: 152 };
  const p3 = p => INTK.plano({ x0: -p.max - 0.6, x1: p.max + 0.6, y0: -0.5, y1: p.c + 0.8 }, C3);
  const V3 = (p, b) => 2 * p.c * (b - 1);   // V / π
  XG.figura('cascaron-campana', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = p3(p); return [{ k: 'b', min: p.min, max: p.max, paso: 0.5, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $V = 2\\pi\\int_1^{${p.sol}} x \\cdot \\tfrac{${p.c}}{x}\\,dx = ${2 * p.c}\\pi(${p.sol} - 1) = ${p.T}\\pi$`,
    alto: () => 236, pie: 'Arrastra el borde b de la región.',
    dib(v, K, p, f) {
      const P = p3(p), g = x => p.c / x, V = V3(p, v.b), bien = Math.abs(V - p.T) < 1e-9;
      let h = ovalo(K, P.X(0), P.Y(0), v.b * P.ux, 0.12 * v.b * P.ux, 'fh') + ovalo(K, P.X(0), P.Y(0), P.ux, 0.12 * P.ux, 'fn');
      h += INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '', rotx: x => (x % 2 === 0 ? N(x) : '') }) + INTK.curva(K, P, g, 'lm d', 1, p.max + 0.4)
        + INTK.area(K, P, x => g(-x), -v.b, -1, 'fh') + INTK.area(K, P, g, 1, v.b, 'fa') + INTK.curva(K, P, g, 'la gr', 1, v.b)
        + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lo d') + K.t(P.X(1.3), P.Y(g(1.3)) - 6, `y = ${p.c}/x`, 's ta', 'start');
      h += K.t(8, 16, `meta: V = ${p.T}π dm³`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `V = ${N(V)}π dm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, `cada tira: r·h = x · ${p.c}/x = ${p.c}`, 's to', 'end'));
    },
    lee: (v, p) => `$V = 2\\pi\\int_1^{${v.b}} x \\cdot \\tfrac{${p.c}}{x}\\,dx = ${T(V3(p, v.b))}\\pi$`,
    aviso: (v, p) => (v.b === p.trampa ? p.mira[2] : V3(p, v.b) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- armar la integral con el eje desplazado x = −1
  // La región entre y = 4x − x² y y = x gira sobre la recta x = −1. Se arrastran el factor, el límite de arriba, el radio y la
  // altura de 2π∫(radio)(altura) dx.   params { metas, fichas, trampas, mira, v (volumen en texto), ok }
  const C4 = { x: 40, y: 8, w: 240, h: 132 };
  const P4 = INTK.plano({ x0: -1.6, x1: 3.6, y0: -0.4, y1: 4.6 }, C4);
  XG.rotula('cascaron-arma-integral', {
    slots: () => [{ x: 66, y: 178, w: 56, h: 36 }, { x: 186, y: 178, w: 46, h: 36 }, { x: 62, y: 226, w: 86, h: 36 }, { x: 202, y: 226, w: 104, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    texto: p => `$V = ${p.metas[0].replace('π', '\\pi ')}\\int_0^{${p.metas[1]}}$ (${p.metas[2]})(${p.metas[3]}) dx`,
    fondo(K, p, f) {
      const P = P4, F = x => 4 * x - x * x, G = x => x;
      let h = INTK.area(K, P, F, 0, 3, 'fa', G) + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' })
        + INTK.curva(K, P, F, 'la gr', 0, 3.6) + INTK.curva(K, P, G, 'la gr', 0, 3.6)
        + K.t(P.X(2), P.Y(4) - 6, 'y = 4x − x²', 's ta') + K.t(P.X(3.2) + 4, P.Y(3.2) + 14, 'y = x', 's ta', 'start');
      h += K.l(P.X(-1), P.Y(P.y0), P.X(-1), P.Y(P.y1), 'lo gr d') + K.t(P.X(-1) - 4, P.Y(4.3), 'eje x = −1', 's to', 'end');
      h += K.r(P.X(1.9), P.Y(F(2)), 0.2 * P.ux, (F(2) - G(2)) * P.uy, 'fg', 0) + K.ar(P.X(-1), P.Y(0.5), P.X(1.9), P.Y(0.5), 'lf')
        + K.t(P.X(1.25), P.Y(0.5) - 5, 'radio', 's tf');
      h += K.t(8, 183, 'V =', 'ta', 'start') + K.t(100, 183, '∫ de 0 a', 'ta', 'start')
        + K.t(8, 231, '(', 'ta', 'start') + K.t(108, 231, ') · (', 'ta', 'start') + K.t(258, 231, ') dx', 'ta', 'start');
      return h + K.f(f, K.t(332, 183, `= ${p.v}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------- el mismo sólido por los dos métodos: cascarones y arandelas
  // La región bajo y = √x, de 0 a 4, gira sobre el eje y. Arriba se arma con cascarones (en x) y abajo con arandelas (en y).
  // Al comprobar se ve que dan lo mismo.   params { metas, fichas, trampas, mira, v, ok }
  const P5 = INTK.plano({ x0: -0.4, x1: 4.6, y0: -0.3, y1: 2.5 }, { x: 40, y: 8, w: 260, h: 112 });
  XG.rotula('cascaron-dos-metodos', {
    slots: () => [{ x: 136, y: 172, w: 40, h: 36 }, { x: 222, y: 172, w: 64, h: 36 }, { x: 130, y: 230, w: 40, h: 36 }, { x: 190, y: 230, w: 52, h: 36 }, { x: 268, y: 230, w: 60, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 256,
    texto: p => `cascarones: $V = 2\\pi\\int_0^{${p.metas[0]}}$ x·${p.metas[1]} dx; arandelas: $V = \\pi\\int_0^{${p.metas[2]}}$ (${p.metas[3]} − ${p.metas[4]}) dy`,
    fondo(K, p, f) {
      const P = P5, g = x => Math.sqrt(Math.max(0, x));
      let h = INTK.area(K, P, g, 0, 4, 'fa') + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.curva(K, P, g, 'la gr', 0, 4)
        + K.l(P.X(4), P.Y(0), P.X(4), P.Y(2), 'la') + K.t(P.X(4) + 6, P.Y(2) + 4, 'y = √x', 's ta', 'start');
      h += K.r(P.X(2.4), P.Y(g(2.5)), 0.2 * P.ux, g(2.5) * P.uy, 'fg', 0) + K.r(P.X(1.44), P.Y(1.3), (4 - 1.44) * P.ux, 0.2 * P.uy, 'fo', 0);
      h += K.t(8, 148, 'con cascarones (tiras verticales):', 's tm', 'start') + K.t(8, 177, 'V = 2π ∫ de 0 a', 'ta', 'start')
        + K.t(162, 177, 'x ·', 'ta', 'start') + K.t(260, 177, 'dx', 'ta', 'start');
      h += K.t(8, 206, 'con arandelas (tiras horizontales):', 's tm', 'start') + K.t(8, 235, 'V = π ∫ de 0 a', 'ta', 'start')
        + K.t(155, 235, '(', 'ta', 'start') + K.t(220, 235, '−', 'ta', 'start') + K.t(302, 235, ') dy', 'ta', 'start');
      return h + K.f(f, K.t(92, 24, `los dos dan ${p.v}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- el eje lejos de la región: un molde de rosca
  // La región bajo y = H(1 − x/a), de 0 a a, gira sobre la recta x = k (k ≤ 0). Cada tira tiene radio x − k. Se arrastra el eje;
  // al comprobar sale el volumen πHa(a/3 − k).   params { H, a, T (V/π pedido), kmin, ini, sol, trampa, trampas: { cero, dos }, mira, ok }
  const C6 = { x: 16, y: 34, w: 306, h: 170 };
  const p6 = p => INTK.plano({ x0: p.kmin - 0.6, x1: p.a + 0.6, y0: -0.5, y1: p.H + 0.8 }, C6);
  const V6 = (p, k) => p.H * p.a * (p.a / 3 - k);   // V / π
  const alt6 = p => (p.H / p.a === 1 ? `${p.H} - x` : `${p.H} - ${T(p.H / p.a)}x`);
  const rad6 = k => (k === 0 ? 'x' : `x + ${T(-k)}`);
  XG.figura('cascaron-molde-rosca', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'k', min: p.kmin, max: 0, paso: 0.5, rot: () => 'k', en: v => [P.X(v.k), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${p.sol}$: $V = 2\\pi\\int_0^{${p.a}} (${rad6(p.sol)})(${alt6(p)})\\,dx = ${p.T}\\pi$`,
    alto: () => 244, pie: 'Arrastra el eje de giro x = k.',
    dib(v, K, p, f) {
      const P = p6(p), g = x => p.H * (1 - x / p.a), xs = p.a / 3, V = V6(p, v.k), bien = Math.abs(V - p.T) < 1e-9;
      const rx = (xs - v.k) * P.ux, ry = 0.16 * rx;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.H > 4 ? 2 : 1, etx: 'x', ety: '', rotx: x => (x % 2 === 0 ? N(x) : '') });
      h += borde(K, P.X(v.k), P.Y(g(xs)), rx, ry, 'lm d') + borde(K, P.X(v.k), P.Y(0), rx, ry, 'lm d');
      h += INTK.area(K, P, g, 0, p.a, 'fa') + INTK.curva(K, P, g, 'la gr', 0, p.a) + K.t(P.X(p.a * 0.5) + 8, P.Y(g(p.a * 0.5)) - 6, `y = ${alt6(p).replace('-', '−')}`, 's ta', 'start')
        + K.r(P.X(xs - 0.1), P.Y(g(xs)), 0.2 * P.ux, g(xs) * P.uy, 'fg', 0);
      h += K.l(P.X(v.k), P.Y(P.y0), P.X(v.k), P.Y(P.y1), 'lo gr d') + K.t(P.X(v.k) + 4, P.Y(P.y1) + 4, 'eje', 's to', 'start')
        + K.ar(P.X(v.k), P.Y(0) - 14, P.X(xs - 0.1), P.Y(0) - 14, 'lf') + K.t((P.X(v.k) + P.X(xs)) / 2, P.Y(0) - 20, 'radio', 's tf');
      h += K.t(8, 16, `meta: V = ${p.T}π cm³`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `V = ${N(V)}π cm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `radio $x - (${T(v.k)})$; $V = 2\\pi\\int_0^{${p.a}} (${rad6(v.k)})(${alt6(p)})\\,dx = ${T(V6(p, v.k))}\\pi$`,
    aviso: (v, p) => (v.k === 0 ? p.trampas.cero : v.k === p.trampa ? p.trampas.dos : V6(p, v.k) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- en movimiento: el torno del alfarero
  // La región bajo y = f(x) (polinomio de coeficientes c), de 0 a b, gira sobre el eje y. Se fija b y al soltar el torno la hace
  // girar: los cascarones se van sumando desde el eje. Al final se ve si salió el volumen pedido.
  //   tiro { q, c: [c0, c1, c2], V (V/π pedido), B (b correcto), max, xf (x·f(x) en TeX) }
  const F7 = t => x => (t.c[0] || 0) + (t.c[1] || 0) * x + (t.c[2] || 0) * x * x;
  const V7 = (t, b) => 2 * ((t.c[0] || 0) * b ** 2 / 2 + (t.c[1] || 0) * b ** 3 / 3 + (t.c[2] || 0) * b ** 4 / 4);   // V / π
  const p7 = t => { const F = F7(t); let m = 0; for (let i = 0; i <= 40; i++) m = Math.max(m, F(t.max * i / 40)); return INTK.plano({ x0: -t.max - 0.4, x1: t.max + 0.4, y0: -0.4, y1: m + 0.6 }, { x: 16, y: 44, w: 308, h: 148 }); };
  XG.tiros('cascaron-torno-alfarero', {
    perilla: t => ({ et: 'hasta x = b (dm)', min: 1, max: t.max, cara: v => v, lee: v => `b = ${v}` }),
    meta: t => t.B, alto: 214, ms: 1700, pie: 'Fija b y suelta: el torno gira la región.',
    dib(t, v, K, p, f) {
      const P = p7(t), F = F7(t);
      let h = INTK.ejes(K, P, { dx: 1, dy: P.y1 > 7 ? 3 : 1, etx: 'x', ety: '' }) + INTK.curva(K, P, F, 'lm d', 0, t.max)
        + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lo d');
      h += K.t(8, 16, `meta: ${t.V}π dm³`, 's ta', 'start');
      if (v == null) return h;
      const s = v * f;
      h += ovalo(K, P.X(0), P.Y(0), s * P.ux, 0.14 * s * P.ux, 'fn') + INTK.area(K, P, x => F(-x), -s, 0, 'fh')
        + INTK.area(K, P, F, 0, v, 'fa') + INTK.curva(K, P, F, 'la gr', 0, v) + K.l(P.X(v), P.Y(0), P.X(v), P.Y(P.y1), 'lo');
      const bien = v === t.B;
      return h + K.t(332, 16, `b = ${N(s, 1)}`, 's tm', 'end') + K.f(f * 3 - 2, K.t(332, 34, `V = ${N(V7(t, v))}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const Vv = V7(t, v); return `Con b = ${v} el sólido tiene ${N(Vv)}π dm³: ${Vv > t.V ? 'más' : 'menos'} que ${t.V}π.`; },
    cuenta: t => `$2\\pi\\int_0^{${t.B}} ${t.xf}\\,dx = ${t.V}\\pi$`,
  });
})();
;
//#archivo js/games/int-escena-21.js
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
;
//#archivo js/games/int-escena-22.js
// Cálculo Integral · juegos de la lección int-22 «Longitud de arco y superficie» (spec 2026-12-07-curso-calculo-integral).
// Una curva se mide con polígonos inscritos cada vez más finos: cada tramo es la hipotenusa de un triangulito, ds = √(1 + (y′)²) dx;
// en paramétricas ds = √(x′² + y′²) dt, y al girar la curva cada trocito barre una banda de área 2π·y·ds. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const T = v => String(Math.round(v * 1000) / 1000);
  // Curvas con su derivada (los parámetros las nombran por clave).
  const CURVAS = {
    'x2/4': { f: x => x * x / 4, d: x => x / 2 },
    x3: { f: x => x ** 3, d: x => 3 * x * x },
    x32: { f: x => 2 / 3 * x ** 1.5, d: x => Math.sqrt(Math.max(0, x)) },
    lncos: { f: x => Math.log(Math.cos(x)), d: x => -Math.tan(x) },
    ex2: { f: x => x * x / 2, d: x => x },
  };
  // Longitud de arco ∫ₐᵇ √(1 + (y′)²) dx por Simpson (n par, fino).
  const largo = (c, a, b, n = 600) => {
    if (b <= a) return 0;
    const g = x => Math.sqrt(1 + c.d(x) ** 2), h = (b - a) / n;
    let s = g(a) + g(b);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * g(a + i * h);
    return s * h / 3;
  };
  // Polígono inscrito de n tramos iguales en x.
  const poli = (c, a, b, n) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.hypot(h, c.f(a + (i + 1) * h) - c.f(a + i * h)); return s; };

  // ---------------------------------------------------------------------------------- la rampa recta: L = Δx·√(1 + m²)
  // Se arrastra el extremo de la rampa (cambia la pendiente m); al comprobar, una cinta mide la rampa.
  //   params { dx, L, ini, sol, raiz (m si se olvida la raíz), uno (m si se olvida el 1), ok }
  const B1 = p => INTK.plano({ x0: -0.5, x1: p.dx + 0.5, y0: -0.3, y1: p.dx * 1.5 + 0.3 }, { x: 40, y: 22, w: 150, h: 150 * (p.dx * 1.5 + 0.6) / (p.dx + 1) });
  const L1 = (p, m) => p.dx * Math.sqrt(1 + m * m);
  XG.figura('rectifica-rampa', {
    ini: p => ({ m: p.ini }),
    manijas: p => { const P = B1(p); return [{ k: 'm', min: 0, max: 1.5, paso: 0.25, en: v => [P.X(p.dx), P.Y(p.dx * v.m)], de: (x, y) => P.y(y) / p.dx }]; },
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$m = ${p.sol}$: $L = \\int_0^{${p.dx}} \\sqrt{1 + ${p.sol}^2}\\,dx = ${p.dx} \\cdot ${T(Math.sqrt(1 + p.sol * p.sol))} = ${p.L}$`,
    alto: () => 256, pie: 'Arrastra la punta de la rampa: cambia su pendiente.',
    dib(v, K, p, f) {
      const P = B1(p), y = p.dx * v.m, L = L1(p, v.m), bien = Math.abs(L - p.L) < 1e-9;
      let h = K.l(P.X(-0.5), P.Y(0), P.X(p.dx + 0.5), P.Y(0), 'lm gr')
        + K.p([[P.X(0), P.Y(0)], [P.X(p.dx), P.Y(0)], [P.X(p.dx), P.Y(y)]], 'fn')
        + K.l(P.X(p.dx), P.Y(0), P.X(p.dx), P.Y(y), 'lm d') + K.l(P.X(0), P.Y(0), P.X(p.dx), P.Y(y), 'la gr')
        + K.t((P.X(0) + P.X(p.dx)) / 2, P.Y(0) + 16, `Δx = ${p.dx} m`, 's tm');
      h += K.t(206, 40, `pendiente m = ${N(v.m)}`, 's ta', 'start') + K.t(206, 60, `sube ${N(y)} m`, 's tm', 'start')
        + K.t(206, 92, `meta: rampa de ${p.L} m`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(0) - 4, P.Y(0) - 6, P.X(p.dx) - 4, P.Y(y) - 6, 'lo gr d')
        + K.t(206, 124, `L = ${p.dx}·√(1 + m²)`, 's to', 'start') + K.t(206, 144, `L = ${N(L)} m ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$L = ${p.dx}\\sqrt{1 + ${v.m}^2} = ${T(L1(p, v.m))}$`,
    aviso: (v, p) => {
      if (v.m === p.raiz) return `Con esa pendiente ${p.dx}(1 + m²) = ${p.L}: se olvidó la raíz. La rampa es la hipotenusa, √(Δx² + Δy²).`;
      if (v.m === p.uno) return `Con esa pendiente ${p.dx}·m = ${p.L}: se olvidó el 1. Eso mide solo lo que sube, no la rampa entera.`;
      const L = L1(p, v.m); return `Con m = ${N(v.m)} la rampa mide ${N(L)} m, ${L < p.L ? 'le falta' : 'se pasa'}. Usa L = Δx·√(1 + m²).`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- polígonos inscritos que se pegan a la curva
  // Se elige el número de tramos n: el polígono se dibuja y su largo se escribe. Al comprobar sale lo que le falta para L.
  //   params { curva, a, b, L (texto), tol, ini, sol, nmax }
  const C2 = { x: 34, y: 30, w: 280, h: 150 };
  const P2 = p => { const c = CURVAS[p.curva]; return INTK.plano({ x0: p.a, x1: p.b, y0: Math.min(0, c.f(p.a)), y1: c.f(p.b) * 1.08 }, C2); };
  XG.figura('rectifica-poligono', {
    ini: p => ({ n: p.ini }),
    manijas: p => [{ k: 'n', min: 1, max: p.nmax, paso: 1, et: 'número de tramos del polígono' }],
    ok: (v, p) => v.n === p.sol,
    sol: p => ({ n: p.sol }),
    texto: p => { const c = CURVAS[p.curva], L = largo(c, p.a, p.b); return `$n = ${p.sol}$: $P_${p.sol} = ${T(poli(c, p.a, p.b, p.sol))}$ y $L - P_${p.sol} = ${T(L - poli(c, p.a, p.b, p.sol))} < ${p.tol}$`; },
    alto: () => 270,
    dib(v, K, p, f) {
      const c = CURVAS[p.curva], P = P2(p), L = largo(c, p.a, p.b), Pn = poli(c, p.a, p.b, v.n), h0 = (p.b - p.a) / v.n;
      const pts = []; for (let i = 0; i <= v.n; i++) { const x = p.a + i * h0; pts.push([P.X(x), P.Y(c.f(x))]); }
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.curva(K, P, c.f, 'la gr') + K.pl(pts, 'lf gr') + pts.map(q => K.c(q[0], q[1], 3, 'fk')).join('');
      h += K.t(8, 16, `L = ${N(L, 3)}`, 's ta', 'start') + K.t(110, 16, `polígono P${v.n} = ${N(Pn, 3)}`, 's tf', 'start');
      const bien = v.n === p.sol, gap = L - Pn;
      return h + K.f(f, K.t(332, 212, `L − P${v.n} = ${N(gap, 3)} ${gap < p.tol ? '<' : '≥'} ${p.tol} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const c = CURVAS[p.curva]; return `$P_{${v.n}} = ${T(poli(c, p.a, p.b, v.n))}$, $L - P_{${v.n}} = ${T(largo(c, p.a, p.b) - poli(c, p.a, p.b, v.n))}$`; },
    aviso: (v, p) => {
      const c = CURVAS[p.curva], g = largo(c, p.a, p.b) - poli(c, p.a, p.b, v.n);
      return v.n < p.sol ? `Con ${v.n} tramos al polígono le faltan ${N(g, 3)} para llegar a L: más tramos lo pegan a la curva.`
        : `Con ${v.n} tramos ya cumple, pero con ${v.n - 1} también: se pide el menor número de tramos.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- armar el integrando √(1 + (y′)²)
  // Arriba la curva; abajo L = ∫ √(□ + □) dx. Al comprobar, sale el triangulito dx, dy, ds en un punto de la curva.
  //   params { curva, a, b, ta (texto del límite b), titulo, metas, fichas, trampas, mira, ok }
  const C3 = { x: 40, y: 36, w: 250, h: 96 };
  const P3 = p => { const c = CURVAS[p.curva], ys = [c.f(p.a), c.f(p.b)]; return INTK.plano({ x0: p.a, x1: p.b, y0: Math.min(0, ...ys), y1: Math.max(0, ...ys) + 0.05 }, C3); };
  XG.rotula('rectifica-integrando', {
    slots: () => [{ x: 142, y: 186, w: 84, h: 38 }, { x: 248, y: 186, w: 84, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => `$L = \\int ${p.tex}$`,
    fondo(K, p, f) {
      const c = CURVAS[p.curva], P = P3(p);
      let h = K.t(170, 18, p.titulo, 's ta') + INTK.curva(K, P, c.f, 'la gr') + K.l(P.X(p.a), P.Y(0), P.X(p.b), P.Y(0), 'lm')
        + K.t(P.X(p.a), P.Y(0) + 14, N(p.a), 's tm') + K.t(P.X(p.b), P.Y(0) + 14, p.ta, 's tm');
      h += K.t(98, 192, `L = ∫ √(`, 'ta', 'end') + K.t(195, 192, '+', 'ta') + K.t(294, 192, ') dx', 'ta', 'start');
      const x0 = p.a + (p.b - p.a) * 0.55, dx = (p.b - p.a) * 0.3, y0 = c.f(x0), y1 = y0 + c.d(x0) * dx;
      return h + K.f(f, K.p([[P.X(x0), P.Y(y0)], [P.X(x0 + dx), P.Y(y0)], [P.X(x0 + dx), P.Y(y1)]], 'fn')
        + K.l(P.X(x0), P.Y(y0), P.X(x0 + dx), P.Y(y1), 'lo gr') + K.t(P.X(x0 + dx / 2), P.Y(y0) + (y1 > y0 ? 12 : -5), 'dx', 's tm')
        + K.t(P.X(x0 + dx) + 4, (P.Y(y0) + P.Y(y1)) / 2 + 4, 'dy = y′dx', 's tm', 'start') + K.t(332, 30, `L ≈ ${N(largo(c, p.a, p.b), 3)}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- hasta dónde alcanza un cable de largo dado
  // Se arrastra b por el eje; el tramo de curva de a a b se resalta. Al comprobar se escribe su longitud.
  //   params { curva, a, Ltex, L, min, max, paso, ini, sol, plano (b si se toma el largo como avance horizontal), ok, x1, y1 }
  const C4 = { x: 34, y: 28, w: 280, h: 178 };
  const P4 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.y1 }, C4);
  XG.figura('rectifica-hasta-donde', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = P4(p); return [{ k: 'b', min: p.min, max: p.max, paso: p.paso, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $\\int_{${p.a}}^{${p.sol}} \\sqrt{1 + (y')^2}\\,dx = ${p.Ltex}$`,
    alto: () => 250, pie: 'Arrastra b: el cable va de a hasta b sobre la curva.',
    dib(v, K, p, f) {
      const c = CURVAS[p.curva], P = P4(p), L = largo(c, p.a, v.b), bien = v.b === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + INTK.curva(K, P, c.f, 'lm') + INTK.curva(K, P, c.f, 'la gr', p.a, v.b)
        + K.l(P.X(v.b), P.Y(0), P.X(v.b), P.Y(c.f(v.b)), 'lm d') + K.c(P.X(v.b), P.Y(c.f(v.b)), 4, 'fk')
        + K.t(8, 16, `meta: cable de ${p.Lmeta}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `L(${N(v.b)}) = ${N(L, 3)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$L = \\int_{${p.a}}^{${v.b}} \\sqrt{1 + (y')^2}\\,dx = ${T(largo(CURVAS[p.curva], p.a, v.b))}$`,
    aviso: (v, p) => {
      if (v.b === p.plano) return 'Así sería si el cable fuera horizontal: la curva también sube, así que con menos avance ya mide lo pedido.';
      const L = largo(CURVAS[p.curva], p.a, v.b);
      return `Hasta b = ${N(v.b)} el cable mide ${N(L, 2)}: ${L < p.L ? 'le falta' : 'se pasa'}. Integra √(1 + (y′)²) de ${p.a} a b.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- paramétricas: el recorrido es ∫ √(x′² + y′²) dt
  // Arriba el camino del dron; abajo L = ∫ √(□ + □) dt. Al comprobar, el dron recorre el camino con su odómetro.
  //   params { titulo, xs, ys (para dibujar: 'a·t^k'), T, ta, tex, metas, fichas, trampas, mira, Lval, ok }
  const C5 = { x: 40, y: 34, w: 250, h: 106 };
  const pos5 = (p, t) => [p.xs[0] * t ** p.xs[1], p.ys[0] * t ** p.ys[1]];
  XG.rotula('rectifica-dron', {
    slots: () => [{ x: 142, y: 196, w: 84, h: 38 }, { x: 248, y: 196, w: 84, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 224,
    texto: p => `$L = \\int ${p.tex} = ${p.Lval}$`,
    fondo(K, p, f) {
      const [X1, Y1] = pos5(p, p.T), P = INTK.plano({ x0: 0, x1: X1 * 1.05, y0: 0, y1: Y1 * 1.05 }, C5), q = [];
      for (let i = 0; i <= 60; i++) { const [x, y] = pos5(p, p.T * i / 60); q.push([P.X(x), P.Y(y)]); }
      let h = K.t(170, 18, p.titulo, 's ta') + INTK.ejes(K, P, { dx: 0, dy: 0 }) + K.pl(q, 'la gr') + K.c(q[0][0], q[0][1], 4, 'fk')
        + K.t(142, 166, '(x′)²', 's tm') + K.t(248, 166, '(y′)²', 's tm');
      h += K.t(98, 202, 'L = ∫ √(', 'ta', 'end') + K.t(195, 202, '+', 'ta') + K.t(294, 202, ') dt', 'ta', 'start');
      const k = Math.round(f * 60), [xf, yf] = pos5(p, p.T * k / 60);
      return h + K.f(f, K.pl(q.slice(0, k + 1), 'lo gr') + K.c(P.X(xf), P.Y(yf), 5, 'fo') + K.t(332, 150, `recorrido: ${N(p.Lval * Math.min(1, f), 1)} m`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------- girar un segmento: la superficie de un cono
  // y = (r/h)·x de 0 a h gira alrededor del eje x. Se arrastra el radio r del borde; al comprobar sale S = π·r·√(h² + r²).
  //   params { h, S (múltiplo de π), ini, sol, dxmal (r si se usa dx en vez de ds), ok }
  const B6 = p => INTK.plano({ x0: -0.4, x1: p.h + 0.6, y0: -6.4, y1: 6.4 }, { x: 30, y: 24, w: 180, h: 204 });
  const S6 = (p, r) => r * Math.sqrt(p.h * p.h + r * r);
  XG.figura('manto-cono', {
    ini: p => ({ r: p.ini }),
    manijas: p => { const P = B6(p); return [{ k: 'r', min: 0.5, max: 6, paso: 0.25, rot: () => 'r', en: v => [P.X(p.h), P.Y(v.r)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = ${p.sol}$: $S = 2\\pi\\int_0^{${p.h}} y\\,ds = \\pi \\cdot ${p.sol} \\cdot ${T(Math.sqrt(p.h * p.h + p.sol * p.sol))} = ${p.S}\\pi$`,
    alto: () => 240, pie: 'Arrastra el borde: el cono se abre o se cierra.',
    dib(v, K, p, f) {
      const P = B6(p), r = v.r, X = P.X(p.h), rx = Math.max(4, r * P.ux * 0.28), S = S6(p, r), bien = Math.abs(S - p.S) < 1e-9;
      const el = []; for (let i = 0; i <= 40; i++) { const a = Math.PI * 2 * i / 40; el.push([X + rx * Math.cos(a), P.Y(r * Math.sin(a))]); }
      let h = K.l(P.X(-0.4), P.Y(0), P.X(p.h + 0.6), P.Y(0), 'lm d') + K.p([[P.X(0), P.Y(0)], [X, P.Y(r)], [X, P.Y(-r)]], 'fn')
        + K.pl(el, 'lm') + K.l(P.X(0), P.Y(0), X, P.Y(r), 'la gr') + K.l(P.X(0), P.Y(0), X, P.Y(-r), 'lm')
        + K.t((P.X(0) + X) / 2, P.Y(0) + 16, `${p.h}`, 's tm') + K.t(8, 16, `y = (r/${p.h})·x gira en torno al eje x`, 's tm', 'start');
      h += K.t(222, 60, `radio r = ${N(r)}`, 's ta', 'start') + K.t(222, 86, `meta: S = ${p.S}π`, 's ta', 'start');
      return h + K.f(f, K.t(222, 120, `generatriz = ${N(Math.sqrt(p.h * p.h + r * r))}`, 's to', 'start')
        + K.t(222, 142, `S = π·r·generatriz`, 's to', 'start') + K.t(222, 164, `S = ${N(S)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$S = \\pi \\cdot ${v.r} \\cdot \\sqrt{${p.h}^2 + ${v.r}^2} = ${T(S6(p, v.r))}\\pi$`,
    aviso: (v, p) => {
      if (v.r === p.dxmal) return `Ese radio cumple 2π∫ y dx = ${p.S}π: se usó dx en vez de ds. La banda está inclinada: mide ds = √(1 + (y′)²) dx.`;
      const S = S6(p, v.r); return `Con r = ${N(v.r)} la superficie es ${N(S)}π, ${S < p.S ? 'menos' : 'más'} de ${p.S}π. Cada banda mide 2π·y·ds.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- la esfera cortada: el casquete y su área
  // Esfera de radio R (vista de lado). Se arrastra el corte c; el casquete de c a R se pinta. Al comprobar: S = 2π·R·(R − c).
  //   params { R, S (múltiplo de π), ini, sol, ok }
  const B7 = p => INTK.plano({ x0: -p.R - 0.4, x1: p.R + 0.4, y0: -p.R - 0.4, y1: p.R + 0.4 }, { x: 30, y: 26, w: 180, h: 180 });
  XG.figura('manto-casquete', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = B7(p); return [{ k: 'c', min: -p.R + 0.5, max: p.R - 0.5, paso: 0.5, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $S = 2\\pi\\int_{${p.sol}}^{${p.R}} y\\sqrt{1 + (y')^2}\\,dx = 2\\pi \\cdot ${p.R} \\cdot ${T(p.R - p.sol)} = ${p.S}\\pi$`,
    alto: () => 236, pie: 'Arrastra el corte c: el casquete va de c hasta el borde.',
    dib(v, K, p, f) {
      const P = B7(p), R = p.R, c = v.c, w = Math.sqrt(R * R - c * c), arco = [];
      const a0 = Math.acos(c / R);
      for (let i = 0; i <= 40; i++) { const a = -a0 + 2 * a0 * i / 40; arco.push([P.X(R * Math.cos(a)), P.Y(R * Math.sin(a))]); }
      const S = 2 * R * (R - c), bien = v.c === p.sol;
      let h = K.c(P.X(0), P.Y(0), R * P.ux, 'fn') + K.p(arco, 'fa') + K.pl(arco, 'la gr') + K.l(P.X(-R - 0.4), P.Y(0), P.X(R + 0.4), P.Y(0), 'lm d')
        + K.l(P.X(c), P.Y(w), P.X(c), P.Y(-w), 'lf gr') + K.t(P.X(0), P.Y(R) - 6, `esfera de radio ${R}`, 's tm');
      h += K.t(222, 60, `corte c = ${N(c)}`, 's ta', 'start') + K.t(222, 86, `meta: S = ${p.S}π`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(c), P.Y(-R) + 8, P.X(R), P.Y(-R) + 8, 'lo') + K.t((P.X(c) + P.X(R)) / 2, P.Y(-R) + 22, `ancho ${N(R - c)}`, 's to')
        + K.t(222, 120, `y·ds = ${R}·dx`, 's to', 'start') + K.t(222, 142, `S = 2π·${R}·${N(R - c)}`, 's to', 'start')
        + K.t(222, 164, `S = ${N(S)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$S = 2\\pi \\cdot ${p.R} \\cdot (${p.R} - ${v.c < 0 ? `(${v.c})` : v.c}) = ${T(2 * p.R * (p.R - v.c))}\\pi$`,
    aviso: (v, p) => {
      const S = 2 * p.R * (p.R - v.c);
      return `Ahí el casquete tiene ${N(S)}π, ${S < p.S ? 'menos' : 'más'} de ${p.S}π. En la esfera y·√(1 + (y′)²) = ${p.R}: el área solo depende del ancho.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- en movimiento: la piedrita en la rueda (la cicloide)
  // Una rueda de radio r rueda sin resbalar; una piedrita pegada al borde traza una cicloide. Se fija el tiempo T (en sextos de π)
  // y al soltar la rueda rueda: el odómetro de la piedrita suma √(x′² + y′²) dt = 4r(1 − cos(T/2)).
  //   tiro { q, r, d (metros pedidos), T (sextos de π) }
  const piFr = v => { if (v === 0) return '0'; const g = (a, b) => (b ? g(b, a % b) : a), k = g(v, 6), n = v / k, d = 6 / k; return `${n === 1 ? '' : n}π${d === 1 ? '' : `/${d}`}`; };
  const piTx = v => { const g = (a, b) => (b ? g(b, a % b) : a), k = g(v, 6), n = v / k, d = 6 / k; return d === 1 ? `${n === 1 ? '' : n}\\pi` : `\\tfrac{${n === 1 ? '' : n}\\pi}{${d}}`; };
  const rec8 = (r, t) => 4 * r * (1 - Math.cos(t / 2));
  XG.tiros('rectifica-piedrita', {
    perilla: () => ({ et: 'tiempo T, en sextos de π', min: 0, max: 12, cara: v => v, lee: v => `T = ${piFr(v)}` }),
    meta: t => t.T, alto: 206, ms: 1900, pie: 'Fija el tiempo y suelta: la rueda rueda.',
    dib(t, v, K, p, f) {
      const r = t.r, s = Math.min(280 / (2 * Math.PI * r + 2 * r), 22), x0 = 30, y0 = 150, X = x => x0 + r * s + x * s, Y = y => y0 - y * s;
      const T1 = v == null ? 0 : v * Math.PI / 6 * f, q = [];
      for (let i = 0; i <= 60; i++) { const u = T1 * i / 60; q.push([X(r * (u - Math.sin(u))), Y(r * (1 - Math.cos(u)))]); }
      let h = K.l(10, y0, 330, y0, 'lm gr') + K.c(X(r * T1), Y(r), r * s, 'fn') + K.l(X(r * T1), Y(r), X(r * (T1 - Math.sin(T1))), Y(r * (1 - Math.cos(T1))), 'lm')
        + (T1 > 0 ? K.pl(q, 'lo gr') : '') + K.c(X(r * (T1 - Math.sin(T1))), Y(r * (1 - Math.cos(T1))), 5, 'fF')
        + K.t(8, 16, `rueda de radio ${r} m · meta: ${t.d} m`, 's ta', 'start');
      h += K.t(8, 176, `piedrita: ${N(rec8(r, T1), 2)} m`, 's to', 'start') + K.t(332, 176, `centro: ${N(r * T1, 2)} m`, 's tm', 'end');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.f(f * 3 - 2, K.t(170, 198, `a T = ${piFr(v)}: ${N(rec8(r, v * Math.PI / 6), 2)} m`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const d = rec8(t.r, v * Math.PI / 6); return `A T = ${piFr(v)} la piedrita recorrió ${N(d, 2)} m (el centro, ${N(t.r * v * Math.PI / 6, 2)} m): ${d < t.d ? 'le falta' : 'se pasó'}.`; },
    cuenta: t => `$\\int_0^{${piTx(t.T)}} \\sqrt{x'^2 + y'^2}\\,dt = 4 \\cdot ${t.r}\\left(1 - \\cos\\tfrac{T}{2}\\right) = ${t.d}$`,
  });
})();
;
//#archivo js/games/int-escena-23.js
// Cálculo Integral · juegos de la lección int-23 «Coordenadas polares» (spec 2026-12-07-curso-calculo-integral). Un punto es un
// giro θ y una distancia r; el ángulo se decide con los signos de x y de y (no solo con arctan), r negativo camina hacia atrás del
// rayo, las rosas tienen n o 2n pétalos y se completan en 180° o 360°, los caracoles se leen con a y b, las simetrías con un cambio
// de variable y las tangentes con dy/dθ. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con las piezas XPK e INTK;
// sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                        // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);            // número para TeX
  const RAD = Math.PI / 180;
  const at = (cx, cy, r, g) => [cx + r * Math.cos(g * RAD), cy - r * Math.sin(g * RAD)];
  // Ángulo (en grados, de 0 a 360) del píxel (x, y) visto desde (cx, cy); un poco por debajo del eje cuenta como 0.
  const giro = (cx, cy, x, y, corte = -15) => { let a = Math.atan2(cy - y, x - cx) / RAD; if (a < corte) a += 360; return a; };
  // Curva polar r = rf(θ) para θ de a a b (grados); se corta donde rf no está definida.
  function curvaPolar(K, cx, cy, u, rf, a, b, cls = 'la gr', n = 240) {
    if (!(b - a > 1e-6)) return '';
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const g = a + (b - a) * i / n, r = rf(g);
      if (Number.isFinite(r)) cur.push(at(cx, cy, r * u, g)); else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(q => K.pl(q, cls)).join('');
  }
  // Rejilla polar: circunferencias r = 1 … R, rayos cada 30° y los dos ejes; `marcas` pone los grados afuera.
  function rejilla(K, cx, cy, u, R, o = {}) {
    let h = '';
    for (let k = 1; k <= R; k++) h += K.arc(cx, cy, k * u, 0, 360, 'ls');
    for (let g = 0; g < 360; g += 30) { const [x, y] = at(cx, cy, R * u, g); h += K.l(cx, cy, x, y, 'ls'); }
    h += K.l(cx - R * u - 8, cy, cx + R * u + 8, cy, 'lm') + K.l(cx, cy - R * u - 8, cx, cy + R * u + 8, 'lm');
    if (o.numeros) for (let k = 1; k <= R; k++) h += K.t(cx + k * u, cy + 13, String(k), 's tm');
    if (o.marcas) for (let g = 0; g < 360; g += o.marcas) { const [x, y] = at(cx, cy, (R + 0.7) * u, g); h += K.t(x, y + 4, `${g}°`, 's tm'); }
    return h;
  }
  const cuadrante = g => {
    const m = ((g % 360) + 360) % 360;
    if (m % 90 === 0) return ['sobre el eje x positivo', 'sobre el eje y positivo', 'sobre el eje x negativo', 'sobre el eje y negativo'][m / 90];
    return `en el cuadrante ${['I', 'II', 'III', 'IV'][Math.floor(m / 90)]}`;
  };

  // ---------------------------------------------------------------------- de cartesianas a polares: el ángulo con su cuadrante
  // Se arrastra el punto por la rejilla polar (r de 1 a 7, θ cada 30°). La escena muestra (r, θ); el punto pedido (x, y) solo
  // aparece al comprobar.   params { x, y, xs (texto de (x, y)), r, g, trampa (θ de arctan), ini: [r, θ], cuenta, avisos, ok }
  const C1 = { cx: 170, cy: 138, u: 15, R: 7 };
  XG.figura('polares-cuadrante', {
    ini: p => ({ r: p.ini[0], g: p.ini[1] }),
    manijas: () => [{ k: ['r', 'g'], min: [1, 0], max: [7, 330], paso: [1, 30],
      en: v => at(C1.cx, C1.cy, v.r * C1.u, v.g), de: (x, y) => [Math.hypot(x - C1.cx, y - C1.cy) / C1.u, giro(C1.cx, C1.cy, x, y)] }],
    ok: (v, p) => v.r === p.r && v.g === p.g,
    sol: p => ({ r: p.r, g: p.g }),
    texto: p => p.cuenta,
    alto: () => 276, pie: 'Arrastra el punto: cambia su distancia al polo y su giro.',
    dib(v, K, p, f) {
      const { cx, cy, u } = C1, [qx, qy] = at(cx, cy, v.r * u, v.g), bien = v.r === p.r && v.g === p.g;
      let h = rejilla(K, cx, cy, u, C1.R, { marcas: 30 });
      h += K.sec(cx, cy, 20, 0, v.g, 'fa') + K.l(cx, cy, qx, qy, 'la gr');
      h += K.t(8, 14, `(r, θ) = (${v.r}, ${v.g}°)`, 's ta', 'start') + K.t(332, 14, `pedido: (x, y) = (${p.xs})`, 's tm', 'end');
      const [px, py] = [cx + p.x * u, cy - p.y * u], X = v.r * Math.cos(v.g * RAD), Y = v.r * Math.sin(v.g * RAD);
      h += K.f(f, K.c(px, py, 7, 'fo') + K.t(px + 10, py - 8, '(x, y)', 's to', 'start')
        + K.t(332, 270, `tu punto: (${N(X)}, ${N(Y)}) ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: v => `$(r, \\theta) = (${v.r}, ${v.g}^\\circ)$: $x = ${v.r}\\cos ${v.g}^\\circ = ${T(v.r * Math.cos(v.g * RAD))}$, $y = ${v.r}\\operatorname{sen} ${v.g}^\\circ = ${T(v.r * Math.sin(v.g * RAD))}$`,
    aviso: (v, p) => {
      if (v.r === p.r && v.g === p.trampa) return p.avisos.trampa;
      if (v.g === p.g) return p.avisos.r;
      if (v.r === p.r) return p.avisos.g;
      return p.avisos.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ el mismo punto con r negativo
  // Se gira el rayo (manija en el aro) y se elige r con la regla: con r < 0 el punto camina hacia atrás del rayo.
  //   params { P: [r, θ], r, g (la respuesta con r < 0), ini: [r, θ], cuenta, avisos: { positivo, cero, trampa, mira }, ok }
  const C2 = { cx: 170, cy: 120, u: 20, R: 4, RR: 92 };
  const pos2 = (r, g) => at(C2.cx, C2.cy, r * C2.u, g);
  XG.figura('polares-r-negativo', {
    ini: p => ({ g: p.ini[1], r: p.ini[0] }),
    manijas: () => [
      { k: 'g', min: 0, max: 330, paso: 30, rot: () => 'θ', en: v => at(C2.cx, C2.cy, C2.RR, v.g), de: (x, y) => giro(C2.cx, C2.cy, x, y) },
      { k: 'r', min: -4, max: 4, paso: 1, et: 'r: pasos sobre el rayo (si es negativo, hacia atrás)' }],
    ok: (v, p) => v.r === p.r && v.g === p.g,
    sol: p => ({ g: p.g, r: p.r }),
    texto: p => p.cuenta,
    alto: () => 270, pie: 'Gira el rayo desde el aro y elige r abajo.',
    dib(v, K, p, f) {
      const { cx, cy, u, RR } = C2, [ex, ey] = at(cx, cy, RR, v.g), [bx, by] = at(cx, cy, RR, v.g + 180), [qx, qy] = pos2(v.r, v.g), [px, py] = pos2(...p.P);
      const mismo = Math.hypot(qx - px, qy - py) < 0.5, bien = v.r === p.r && v.g === p.g;
      let h = rejilla(K, cx, cy, u, C2.R, { numeros: true });
      h += K.t(cx + 104, cy + 4, '0°', 's tm', 'start') + K.t(cx, cy - 100, '90°', 's tm') + K.t(cx - 104, cy + 4, '180°', 's tm', 'end');
      h += K.l(cx, cy, ex, ey, 'la') + K.l(cx, cy, bx, by, 'lm d');
      h += K.c(px, py, 7, 'fa') + K.t(px + 10, py - 8, 'P', 's ta', 'start');
      if (v.r !== 0) h += K.l(cx, cy, qx, qy, v.r > 0 ? 'la gr' : 'lf gr');
      h += K.c(qx, qy, 5, 'fk');
      h += K.t(8, 16, `(r, θ) = (${N(v.r)}, ${v.g}°)`, 's ta', 'start') + K.t(332, 16, `P = (${p.P[0]}, ${p.P[1]}°)`, 's tm', 'end');
      h += K.f(f, K.t(332, 34, mismo ? (bien ? 'mismo punto que P, con r < 0 ✓' : 'mismo punto, pero no con r < 0 ✗') : 'no es el punto P ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: v => `$(${N(v.r).replace('−', '-')}, ${v.g}^\\circ)$ es el punto $(x, y) = (${T(v.r * Math.cos(v.g * RAD))}, ${T(v.r * Math.sin(v.g * RAD))})$`,
    aviso: (v, p) => {
      const [qx, qy] = pos2(v.r, v.g), [px, py] = pos2(...p.P);
      if (v.r === 0) return p.avisos.cero;
      if (Math.hypot(qx - px, qy - py) < 0.5) return p.avisos.positivo;
      if (v.r === p.r && v.g === p.P[1]) return p.avisos.trampa;
      return p.avisos.mira;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------------- rosas: n o 2n pétalos
  // La rosa pedida se ve tenue; mientras se mueve n se dibuja el primer pétalo de r = a cos(nθ) (de −90°/n a 90°/n). Al
  // comprobar sale la rosa completa.   params { a, n (respuesta), petalos, ini, trampas: { n: aviso }, ok }
  const C3 = { cx: 170, cy: 120, u: 30 };
  const petalos = n => (n % 2 ? n : 2 * n);
  XG.figura('rosa-cuenta-petalos', {
    ini: p => ({ n: p.ini }),
    manijas: p => [{ k: 'n', min: 1, max: 10, paso: 1, et: `n en r = ${p.a} cos(nθ)` }],
    ok: (v, p) => v.n === p.n,
    sol: p => ({ n: p.n }),
    texto: p => `$n = ${p.n}$, ${p.n % 2 ? `impar: $${p.n}$ pétalos` : `par: $2n = ${2 * p.n}$ pétalos`}`,
    alto: () => 280, pie: 'Mueve n: tu primer pétalo se dibuja sobre la rosa.',
    dib(v, K, p, f) {
      const { cx, cy } = C3, u = 90 / p.a, rf = n => g => p.a * Math.cos(n * g * RAD), n = v.n, bien = n === p.n;
      let h = K.l(cx - 100, cy, cx + 100, cy, 'lm') + K.l(cx, cy - 100, cx, cy + 100, 'lm');
      h += curvaPolar(K, cx, cy, u, rf(p.n), 0, 360, 'lm', 360);
      const pts = []; for (let i = 0; i <= 60; i++) { const g = -90 / n + 180 / n * i / 60; pts.push(at(cx, cy, rf(n)(g) * u, g)); }
      h += K.p(pts, 'fa') + K.pl(pts, 'la gr');
      h += K.t(8, 16, `r = ${p.a} cos(${n}θ)`, 's ta', 'start') + K.t(332, 16, `la rosa: ${p.petalos} pétalos`, 's tm', 'end');
      h += K.f(f, curvaPolar(K, cx, cy, u, rf(n), 0, 360, 'lo gr', 480)
        + K.t(332, 34, `n = ${n}: ${petalos(n)} pétalos ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$r = ${p.a}\\cos(${v.n}\\theta)$: $n$ ${v.n % 2 ? 'impar' : 'par'}, ${petalos(v.n)} pétalos`,
    aviso: (v, p) => p.trampas?.[v.n] || (petalos(v.n) < p.petalos
      ? `Con n = ${v.n} salen ${petalos(v.n)} pétalos: faltan. Tu pétalo es más ancho que los de la rosa.`
      : `Con n = ${v.n} salen ${petalos(v.n)} pétalos: sobran. Tu pétalo es más angosto que los de la rosa.`),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- hasta dónde girar para dibujar la rosa completa
  // Un lápiz traza r = a cos(kθ) mientras θ va de 0 al valor de la regla; con r < 0 pinta al lado opuesto. Se busca el menor θ
  // final con la curva completa.   params { a, k, sol, ini, cuenta, avisos: { falta, repasa, doble }, ok }
  const C4 = { cx: 170, cy: 118, u: 30 };
  XG.figura('rosa-traza-completa', {
    ini: p => ({ T: p.ini }),
    manijas: () => [{ k: 'T', min: 0, max: 360, paso: 15, et: 'θ final del lápiz (°)' }],
    ok: (v, p) => v.T === p.sol,
    sol: p => ({ T: p.sol }),
    texto: p => p.cuenta,
    alto: () => 280, pie: 'Mueve la regla: el lápiz traza la curva hasta ese ángulo.',
    dib(v, K, p, f) {
      const { cx, cy } = C4, u = 90 / p.a, rf = g => p.a * Math.cos(p.k * g * RAD), r = rf(v.T), [qx, qy] = at(cx, cy, r * u, v.T), [ex, ey] = at(cx, cy, p.a * u, v.T);
      let h = K.l(cx - 100, cy, cx + 100, cy, 'lm') + K.l(cx, cy - 100, cx, cy + 100, 'lm') + K.arc(cx, cy, p.a * u, 0, 360, 'ls');
      h += K.f(f, curvaPolar(K, cx, cy, u, rf, 0, p.sol, 'lo d', 360));
      h += K.l(cx, cy, ex, ey, 'lm d') + curvaPolar(K, cx, cy, u, rf, 0, v.T, 'la gr', 360);
      if (v.T > p.sol) h += K.f(f, curvaPolar(K, cx, cy, u, rf, p.sol, v.T, 'lf gr d', 240));
      h += K.l(cx, cy, qx, qy, r < 0 ? 'lf' : 'la') + K.c(qx, qy, 5, 'fk');
      h += K.t(8, 16, `θ = ${v.T}°   r = ${N(r)}`, 's ta', 'start') + K.t(332, 16, `r = ${p.a} cos(${p.k}θ)`, 's tm', 'end');
      if (r < -1e-9) h += K.t(8, 34, 'r < 0: pinta al lado opuesto', 's tf', 'start');
      h += K.f(f, K.t(332, 34, `completa en θ = ${p.sol}°`, 's to', 'end'));
      return h;
    },
    lee: (v, p) => `$r = ${p.a}\\cos(${p.k}\\theta)$ con $0 \\le \\theta \\le ${v.T}^\\circ$`,
    aviso: (v, p) => (v.T < p.sol ? p.avisos.falta : v.T === 360 ? p.avisos.doble : p.avisos.repasa),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ caracoles: la ecuación de cada curva
  // Tres curvas r = a + b·cos θ (o sen θ); se arrastra la ecuación de cada una. Al comprobar se nombra su forma.
  //   params { curvas: [[a, b, 'cos' | 'sen']] × 3, formas: [texto] × 3, metas, fichas, trampas, mira, ok }
  const PX = [60, 170, 280], CY5 = 74, U5 = 14;
  XG.rotula('caracol-ecuacion', {
    slots: () => PX.map(x => ({ x, y: 148, w: 100, h: 34 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 172,
    texto: p => p.tex.map((m, i) => `${'ABC'[i]}: $r = ${m}$`).join('; '),
    fondo(K, p, f) {
      return p.curvas.map(([a, b, fn], i) => {
        const cx = PX[i] - 50 + 32, rf = g => a + b * (fn === 'cos' ? Math.cos(g * RAD) : Math.sin(g * RAD));
        return K.t(PX[i] - 48, 14, 'ABC'[i], 's ta', 'start')
          + [2, 4].map(k => K.arc(cx, CY5, k * U5, 0, 360, 'ls')).join('')
          + K.l(PX[i] - 48, CY5, PX[i] + 48, CY5, 'lm') + K.l(cx, CY5 - 46, cx, CY5 + 46, 'lm')
          + curvaPolar(K, cx, CY5, U5, rf, 0, 360, 'la gr', 240)
          + K.f(f, K.t(PX[i] + 48, 14, p.formas[i], 's to', 'end'));
      }).join('');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || `${p.mira} Revisa la curva ${'ABC'[i]}.`; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------------- tangente horizontal: donde y = r sen θ deja de subir
  // Se arrastra el punto por la mitad de arriba de r = a(1 + cos θ); la escena escribe su altura y. Al comprobar se dibuja la
  // tangente con su pendiente (dy/dθ)/(dx/dθ).   params { a, sol, ini, cuenta, avisos: { cero, noventa, sube, baja }, ok }
  const C6 = { cx: 110, cy: 120, u: 30 };
  const r6 = (p, g) => p.a * (1 + Math.cos(g * RAD));
  const der6 = (p, g) => { const t = g * RAD, r = r6(p, g), rp = -p.a * Math.sin(t); return [rp * Math.cos(t) - r * Math.sin(t), rp * Math.sin(t) + r * Math.cos(t)]; };
  function tangente6(K, p, g, cls) {
    const { cx, cy, u } = C6, [dx, dy] = der6(p, g), L = Math.hypot(dx, dy) || 1, [qx, qy] = at(cx, cy, r6(p, g) * u, g);
    return K.l(qx - 55 * dx / L, qy + 55 * dy / L, qx + 55 * dx / L, qy - 55 * dy / L, cls);
  }
  const pend6 = (p, g) => { const [dx, dy] = der6(p, g); return Math.abs(dx) < 1e-9 ? 'vertical' : Math.abs(dy) < 1e-9 ? 'horizontal' : `pendiente ${N(dy / dx)}`; };
  XG.figura('cardioide-tangente', {
    ini: p => ({ g: p.ini }),
    manijas: p => [{ k: 'g', min: 0, max: 150, paso: 15, en: v => at(C6.cx, C6.cy, r6(p, v.g) * C6.u, v.g),
      de: (x, y) => { const a = Math.atan2(C6.cy - y, x - C6.cx) / RAD; return a < 0 ? (a < -90 ? 180 : 0) : a; } }],
    ok: (v, p) => v.g === p.sol,
    sol: p => ({ g: p.sol }),
    texto: p => p.cuenta,
    alto: () => 230, pie: 'Arrastra el auto por la curva.',
    dib(v, K, p, f) {
      const { cx, cy, u } = C6, r = r6(p, v.g), [qx, qy] = at(cx, cy, r * u, v.g), y = r * Math.sin(v.g * RAD), bien = v.g === p.sol;
      let h = [1, 2, 3, 4].map(k => K.arc(cx, cy, k * u, 0, 360, 'ls')).join('');
      h += K.l(cx - 34, cy, cx + 140, cy, 'lm') + K.l(cx, cy - 98, cx, cy + 98, 'lm') + K.t(cx + 4 * u, cy + 13, String(2 * p.a), 's tm');
      h += curvaPolar(K, cx, cy, u, g => r6(p, g), 0, 360, 'la gr', 240);
      h += K.l(qx, qy, qx, cy, 'lm d') + K.t(qx + 6, (qy + cy) / 2 + 4, `y = ${N(y)}`, 's ta', 'start') + K.c(qx, qy, 6, 'fk');
      h += K.t(8, 16, `θ = ${v.g}°   r = ${N(r)}`, 's ta', 'start') + K.t(332, 16, `y = r·sen θ = ${N(y)}`, 's tm', 'end');
      h += K.f(f, tangente6(K, p, v.g, bien ? 'lo gr' : 'lf gr') + (bien ? '' : tangente6(K, p, p.sol, 'lo d'))
        + K.t(332, 222, `en θ = ${v.g}°: ${pend6(p, v.g)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => { const r = r6(p, v.g); return `$\\theta = ${v.g}^\\circ$: $y = r\\operatorname{sen}\\theta = ${T(r)} \\cdot ${T(Math.sin(v.g * RAD))} = ${T(r * Math.sin(v.g * RAD))}$`; },
    aviso: (v, p) => (v.g === 0 ? p.avisos.cero : v.g === 90 ? p.avisos.noventa : der6(p, v.g)[1] > 0 ? p.avisos.sube : p.avisos.baja),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------------------- simetrías de una curva polar
  // Tres ecuaciones; a cada una se le arrastra su simetría. Al comprobar se dibujan las curvas con su espejo.
  //   params { filas: [[texto, tipo]] × 3 (tipo 'cx', 'sy', 'lem' para dibujar), metas, fichas, trampas, mira, ok }
  const FY = [36, 96, 156];
  const curva7 = {
    cx: (a, b) => g => a - b * Math.cos(g * RAD),
    sy: (a, b) => g => a + b * Math.sin(g * RAD),
    lem: a => g => { const s = Math.sin(2 * g * RAD); return s >= -1e-12 ? Math.sqrt(a * Math.max(0, s)) : NaN; },
  };
  XG.rotula('polares-simetria', {
    slots: () => FY.map(y => ({ x: 278, y, w: 100, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.filas.map((r, i) => `$${r[2]}$: ${p.metas[i]}`).join('; '),
    fondo(K, p, f) {
      return p.filas.map(([t, tipo, , q], i) => {
        const cx = 180, cy = FY[i], u = 5;
        let h = K.t(10, cy + 5, t, 'ta', 'start');
        const esp = p.metas[i] === 'eje x' ? K.l(cx - 30, cy, cx + 30, cy, 'lo d') : p.metas[i] === 'eje y' ? K.l(cx, cy - 28, cx, cy + 28, 'lo d') : K.c(cx, cy, 3, 'fo');
        return h + K.f(f, curvaPolar(K, cx, cy, u, curva7[tipo](...q), 0, 360, 'la', 240) + esp);
      }).join('');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: el aspersor que apunta a la planta
  // Un aspersor en el origen gira desde el eje x positivo; se fija el giro (en pasos de 15°) y al soltar gira y lanza el chorro.
  // La planta, en (x, y), solo aparece al final.   tiro { q, x, y, g (respuesta en grados), atan (θ de arctan, o null), c }
  const O8 = { cx: 170, cy: 116, u: 18 };
  XG.tiros('polares-aspersor', {
    perilla: () => ({ et: 'giro del aspersor', min: 0, max: 24, cara: v => `${v * 15}°`, lee: v => `θ = ${v * 15}°` }),
    meta: t => t.g / 15, alto: 236, ms: 1900, pie: 'Fija el giro y suelta: el aspersor gira y dispara.',
    dib(t, v, K, p, f) {
      const { cx, cy, u } = O8;
      let h = '';
      for (let k = -5; k <= 5; k++) if (k) h += K.l(cx + k * u, cy - 5 * u, cx + k * u, cy + 5 * u, 'ls') + K.l(cx - 5 * u, cy + k * u, cx + 5 * u, cy + k * u, 'ls');
      h += K.l(cx - 5 * u - 6, cy, cx + 5 * u + 6, cy, 'lm') + K.l(cx, cy - 5 * u - 6, cx, cy + 5 * u + 6, 'lm');
      for (const k of [-4, -2, 2, 4]) h += K.t(cx + k * u, cy + 13, N(k), 's tm') + K.t(cx - 6, cy - k * u + 4, N(k), 's tm', 'end');
      h += K.t(cx + 5 * u + 10, cy + 4, 'x', 's tm', 'start') + K.t(cx + 6, cy - 5 * u - 2, 'y', 's tm', 'start');
      const g = v == null ? 0 : v * 15 * Math.min(1, f / 0.55), [bx, by] = at(cx, cy, 36, g);
      h += K.sec(cx, cy, 16, 0, g, 'fa') + K.l(cx, cy, bx, by, 'la gr') + K.c(cx, cy, 6, 'fk');
      if (v == null) return h;
      const R = Math.hypot(t.x, t.y), s = Math.max(0, (f - 0.55) / 0.45), d = R * s;
      for (let k = 0.5; k < d; k += 0.6) { const [x, y] = at(cx, cy, k * u, g); h += K.c(x, y, 2.5, 'fa'); }
      if (s > 0) { const [x, y] = at(cx, cy, d * u, g); h += K.c(x, y, 4, 'fa'); }
      const [px, py] = [cx + t.x * u, cy - t.y * u], bien = v === t.g / 15;
      h += K.f(f * 3 - 2, K.c(px, py, 7, bien ? 'fo' : 'fF') + K.t(px + 10, py - 8, 'planta', `s ${bien ? 'to' : 'tf'}`, 'start')
        + K.t(332, 230, bien ? 'el chorro llega a la planta ✓' : `a ${v * 15}° el chorro no llega ✗`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    falla: (t, v) => {
      const g = v * 15;
      if (t.atan != null && g === t.atan) return `${g}° es lo que da arctan(y/x): apunta al lado opuesto. Mira los signos de x y de y.`;
      if (g === (t.g + 180) % 360) return 'El chorro salió justo hacia el lado contrario: la planta está a media vuelta de ahí.';
      return `A ${g}° el chorro cae ${cuadrante(g)}; la planta está ${cuadrante(t.g)}.`;
    },
    cuenta: t => t.c,
  });
})();
;
//#archivo js/games/int-escena-24.js
// Cálculo Integral · juegos de la lección int-24 «Área y longitud en polares» (spec 2026-12-07-curso-calculo-integral). En polares
// el área se barre con sectores (½ r² Δθ), una hoja va de un cero de r al siguiente, la curva se recorre una sola vez, entre dos
// curvas se restan los cuadrados de los radios y la longitud es ∫ √(r² + r′²) dθ. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con las piezas XPK; sin lienzo ni colores propios. Los ángulos de las manijas van en grados.
(() => {
  const RAD = Math.PI / 180;
  const N = (v, d = 2) => INTK.num(v, d);
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  // n/d · π, simplificado: texto plano y TeX.
  const fr = (n, d) => { const g = mcd(n, d) || 1; return [n / g, d / g]; };
  const piTxt = (n, d = 1) => {
    const [a, b] = fr(n, d);
    if (a === 0) return '0';
    return `${a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}π${b === 1 ? '' : `/${b}`}`;
  };
  const piTex = (n, d = 1) => {
    const [a, b] = fr(n, d);
    if (a === 0) return '0';
    const s = a < 0 ? '-' : '', k = Math.abs(a) === 1 ? '' : Math.abs(a);
    return b === 1 ? `${s}${k}\\pi` : `${s}\\tfrac{${k}\\pi}{${b}}`;
  };
  const gTxt = g => piTxt(g, 180), gTex = g => piTex(g, 180);
  // En los límites de una integral, la fracción va en línea: π/3 y no apilada.
  const limTex = (n, d = 180) => piTxt(n, d).replace('π', '\\pi').replace('−', '-');
  // Punto del plano polar: centro O (píxeles), S píxeles por unidad, radio r, ángulo g en grados (r puede ser negativo).
  const pt = (O, S, r, g) => [O[0] + S * r * Math.cos(g * RAD), O[1] - S * r * Math.sin(g * RAD)];
  // Ángulo en grados del punto (x, y) visto desde O; por debajo de `lo` se le suma una vuelta.
  const grados = (O, x, y, lo) => { let g = Math.atan2(O[1] - y, x - O[0]) / RAD; if (g < lo) g += 360; return g; };
  const muestras = (a, b) => { const n = Math.max(6, Math.ceil(Math.abs(b - a) / 2)), l = []; for (let i = 0; i <= n; i++) l.push(a + (b - a) * i / n); return l; };
  const traza = (K, O, S, f, a, b, cls = 'la gr') => (b - a > 0.2 ? K.pl(muestras(a, b).map(g => pt(O, S, f(g * RAD), g)), cls) : '');
  const barre = (K, O, S, f, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([O, ...muestras(a, b).map(g => pt(O, S, f(g * RAD), g))], cls) : '');
  const entre = (K, O, S, fR, fr2, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([...muestras(a, b).map(g => pt(O, S, fR(g * RAD), g)), ...muestras(a, b).reverse().map(g => pt(O, S, fr2(g * RAD), g))], cls) : '');
  // ½ ∫ r² dθ de a a b (grados), por Simpson.
  const area = (f, a, b) => { if (!(b > a)) return 0; const n = 600, h = (b - a) * RAD / n; let s = 0; for (let i = 0; i <= n; i++) { const r = f(a * RAD + i * h); s += r * r * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); } return s * h / 6; };
  // Rejilla polar: circunferencias de radio 1, 2, … y rayos cada 30°.
  const rejilla = (K, O, S, rmax) => {
    let h = '';
    for (let k = 1; k <= rmax; k++) h += K.arc(O[0], O[1], k * S, 0, 360, 'ls');
    for (let g = 0; g < 180; g += 30) { const [x1, y1] = pt(O, S, rmax, g), [x2, y2] = pt(O, S, -rmax, g); h += K.l(x1, y1, x2, y2, g % 90 ? 'ls' : 'lm'); }
    return h;
  };
  const trig = (fn, n) => (fn === 'sin' ? t => Math.sin(n * t) : t => Math.cos(n * t));
  const nomF = (a, n, fn) => `r = ${a === 1 ? '' : a} ${fn === 'sin' ? 'sen' : 'cos'} ${n === 1 ? '' : n}θ`;
  const texF = (a, n, fn) => `${a === 1 ? '' : a}${fn === 'sin' ? '\\operatorname{sen}' : '\\cos'} ${n === 1 ? '' : n}\\theta`;

  // ------------------------------------------------------------------------------------------- el sector: ½ r² θ
  // Se arrastra el borde de un sector del círculo r = R hasta que el área barrida sea T·π.
  //   params { R, T, sol (grados), ini, sinMedio (grados que darían T·π sin el ½), ok }
  const O1 = [170, 134], S1 = 30;
  XG.figura('abanico-sector', {
    ini: p => ({ g: p.ini }),
    manijas: p => [{ k: 'g', min: 15, max: 345, paso: 15, rot: () => 'θ', en: v => pt(O1, S1, p.R, v.g), de: (x, y) => grados(O1, x, y, 7.5) }],
    ok: (v, p) => v.g === p.sol,
    sol: p => ({ g: p.sol }),
    texto: p => `$\\theta = ${gTex(p.sol)}$: $A = \\tfrac12 \\cdot ${p.R}^2 \\cdot ${gTex(p.sol)} = ${piTex(p.R * p.R * p.sol, 360)}$`,
    alto: () => 256, pie: 'Arrastra el borde del sector por el círculo.',
    dib(v, K, p, f) {
      const A = p.R * p.R * v.g, bien = v.g === p.sol, [mx, my] = pt(O1, 34, 1, v.g / 2);
      return rejilla(K, O1, S1, p.R) + K.sec(O1[0], O1[1], p.R * S1, 0, v.g, 'fa') + K.arc(O1[0], O1[1], p.R * S1, 0, 360, 'la gr')
        + K.l(O1[0], O1[1], ...pt(O1, S1, p.R, 0), 'la gr') + K.l(O1[0], O1[1], ...pt(O1, S1, p.R, v.g), 'la gr')
        + K.arc(O1[0], O1[1], 22, 0, v.g, 'lm') + K.t(mx, my + 4, 'θ', 's ta') + K.t(...pt(O1, S1, p.R / 2, -12), `r = ${p.R}`, 's tm')
        + K.t(8, 16, `meta: área = ${piTxt(p.T)}`, 's ta', 'start')
        + K.f(f, K.t(332, 16, `área = ${piTxt(A, 360)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A = \\tfrac12 \\cdot ${p.R}^2 \\cdot ${gTex(v.g)} = ${piTex(p.R * p.R * v.g, 360)}$`,
    aviso: (v, p) => {
      const A = p.R * p.R * v.g / 360;
      if (v.g === p.sinMedio) return `Con θ = ${gTxt(v.g)} el área es ${piTxt(p.R * p.R * v.g, 360)}: r²θ daría ${piTxt(p.T)}, pero falta el ½ del sector.`;
      return `Con θ = ${gTxt(v.g)} el sector mide ${piTxt(p.R * p.R * v.g, 360)}, ${A < p.T ? 'menos' : 'más'} que ${piTxt(p.T)}. Un sector es ½ r² θ.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- una hoja: de un cero de r al otro
  // Rosa r = a·trig(nθ); una hoja se marca. Se arrastran los rayos α y β a los ángulos que la encierran (donde r = 0).
  //   params { a, n, fn, hoja: [α, β] (grados), min, max, ini: { a, b }, ok }
  const O2 = [170, 130], S2 = p => 90 / p.a;
  const rosa = p => { const t = trig(p.fn, p.n); return th => p.a * t(th); };
  XG.figura('abanico-petalo', {
    ini: p => ({ ...p.ini }),
    manijas: p => ['a', 'b'].map(k => ({ k, min: p.min, max: p.max, paso: 15, rot: () => (k === 'a' ? 'α' : 'β'),
      en: v => pt(O2, 108, 1, v[k]), de: (x, y) => grados(O2, x, y, p.min - 7.5) })),
    ok: (v, p) => v.a === p.hoja[0] && v.b === p.hoja[1],
    sol: p => ({ a: p.hoja[0], b: p.hoja[1] }),
    texto: p => `$\\alpha = ${gTex(p.hoja[0])}$, $\\beta = ${gTex(p.hoja[1])}$: $A = \\tfrac12\\int_{${limTex(p.hoja[0])}}^{${limTex(p.hoja[1])}} ${p.a * p.a}${p.fn === 'sin' ? '\\operatorname{sen}' : '\\cos'}^2 ${p.n}\\theta\\,d\\theta = ${piTex(p.a * p.a, 4 * p.n)}$`,
    alto: () => 256, pie: 'Arrastra los rayos α y β.',
    dib(v, K, p, f) {
      const S = S2(p), r = rosa(p), bien = v.a === p.hoja[0] && v.b === p.hoja[1], gm = (p.hoja[0] + p.hoja[1]) / 2, cg = Math.cos(gm * RAD);
      const [hx, hy] = pt(O2, 1, Math.abs(r(gm * RAD)) * S + 8, gm), anc = cg > 0.3 ? 'start' : cg < -0.3 ? 'end' : 'middle';
      let h = rejilla(K, O2, S, p.a) + traza(K, O2, S, r, 0, 360, 'lm') + traza(K, O2, S, r, p.hoja[0], p.hoja[1], 'la gr')
        + K.t(hx, hy + (Math.sin(gm * RAD) < -0.3 ? 12 : 0), 'esta hoja', 's ta', anc) + K.t(8, 16, nomF(p.a, p.n, p.fn), 's ta', 'start');
      for (const k of ['a', 'b']) h += K.l(O2[0], O2[1], ...pt(O2, 108, 1, v[k]), 'lf d');
      return h + K.f(f, barre(K, O2, S, r, v.a, v.b, bien ? 'fa' : 'ff')
        + K.t(332, 16, v.a < v.b ? `½∫ r² dθ ≈ ${N(area(r, v.a, v.b))} ${bien ? '✓' : '✗'}` : 'α ≥ β ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => (v.a < v.b ? `$\\tfrac12\\int_{${limTex(v.a)}}^{${limTex(v.b)}} r^2\\,d\\theta \\approx ${N(area(rosa(p), v.a, v.b), 3)}$` : 'Con $\\alpha \\ge \\beta$ no se barre nada.'),
    aviso: (v, p) => {
      const [h0, h1] = p.hoja;
      if (v.a >= v.b) return 'El rayo α es donde empieza el barrido y β donde termina: α tiene que ser menor que β.';
      if (v.a <= h0 && v.b >= h1) return 'Ese barrido se pasa de la hoja y traza otro pedazo de la rosa. La hoja termina donde r vuelve a 0.';
      if (v.a >= h0 && v.b <= h1) return 'Ese barrido se queda corto: la hoja empieza y termina en el polo, donde r = 0.';
      if (v.b <= h0 || v.a >= h1) return 'Entre α y β no se traza esa hoja. Busca a cada lado de ella el ángulo donde r = 0.';
      return 'Ese barrido toma solo parte de la hoja y parte de otra. Los bordes de la hoja son ceros de r.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- entre dos curvas: ½ ∫ (R² − r²) dθ
  // Región dentro de r = a·cos θ y fuera del círculo r = c. Se arma la integral con fichas: límites, R² y r².
  //   params { a, c, corte (grados), fichas, metas: [α, β, R², r²], mira: [límites, radios], trampas, ok, valor }
  const O3 = [62, 80], S3 = 22;
  XG.rotula('abanico-entre-curvas', {
    slots: () => [{ x: 84, y: 160, w: 60, h: 32 }, { x: 84, y: 228, w: 60, h: 32 }, { x: 174, y: 194, w: 104, h: 38 }, { x: 274, y: 194, w: 72, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    texto: p => `$A = \\tfrac12\\int_{${limTex(-p.corte)}}^{${limTex(p.corte)}} (${p.a * p.a}\\cos^2\\theta - ${p.c * p.c})\\,d\\theta = ${p.valor}$`,
    fondo(K, p, f) {
      const R = t => p.a * Math.cos(t), c = () => p.c;
      let h = rejilla(K, O3, S3, Math.max(p.a, p.c) - 1) + entre(K, O3, S3, R, c, -p.corte, p.corte, 'fa')
        + traza(K, O3, S3, R, -90, 90, 'la gr') + K.arc(O3[0], O3[1], p.c * S3, 0, 360, 'lg gr');
      h += K.t(200, 40, `afuera: r = ${p.a} cos θ`, 's ta', 'start') + K.t(200, 62, `adentro: r = ${p.c}`, 's tg', 'start')
        + K.t(200, 84, 'zona pintada: el área', 's tm', 'start');
      h += K.t(8, 200, 'A = ½', 'ta', 'start') + K.t(56, 210, '∫', 'B ta') + K.t(122, 200, '(', 'ta') + K.t(229, 200, '−', 'ta') + K.t(318, 200, ')dθ', 's ta', 'start');
      const [x1, y1] = pt(O3, S3, p.c, p.corte), [x2, y2] = pt(O3, S3, p.c, -p.corte);
      return h + K.f(f, K.l(O3[0], O3[1], x1, y1, 'lo gr') + K.l(O3[0], O3[1], x2, y2, 'lo gr') + K.c(x1, y1, 4, 'fo') + K.c(x2, y2, 4, 'fo')
        + K.t(200, 106, `corte: ${p.a} cos θ = ${p.c}`, 's to', 'start') + K.t(200, 126, `A = ${p.valorTxt}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i < 2 ? 0 : 1]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------------- recorrer la rosa una sola vez
  // Rosa r = a·trig(nθ); con la regla se elige β (múltiplos de π/6) para que ½∫₀^β r² dθ cuente la rosa entera una vez.
  // Al comprobar se traza de 0 a β: lo que se pasa por encima por segunda vez sale en otro color.
  //   params { a, n, fn, k0, kmax, sol (en π/6), trampas: { k: aviso }, ok }
  const O4 = [170, 116];
  const vuelta = p => (p.n % 2 ? 180 : 360);
  const aRosa = (p, g) => area(rosa(p), 0, g);
  const aTxt = (p, g) => { const A = aRosa(p, g), q = A / Math.PI * 24; return Math.abs(q - Math.round(q)) < 1e-6 ? piTxt(Math.round(q), 24) : `≈ ${N(A)}`; };
  XG.figura('abanico-vuelta', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 1, max: p.kmax, paso: 1, rot: v => piTxt(v.k, 6), et: 'β, el ángulo donde termina la integral' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$\\beta = ${piTex(p.sol, 6)}$: $\\tfrac12\\int_0^{${limTex(p.sol, 6)}} ${p.a * p.a}${p.fn === 'sin' ? '\\operatorname{sen}' : '\\cos'}^2 ${p.n}\\theta\\,d\\theta = ${piTex(p.a * p.a * (p.n % 2 ? 1 : 2), 4)}$`,
    alto: () => 270,
    dib(v, K, p, f) {
      const S = 80 / p.a, r = rosa(p), g = v.k * 30, T = vuelta(p), gf = g * f, bien = v.k === p.sol;
      let h = rejilla(K, O4, S, p.a) + traza(K, O4, S, r, 0, 360, 'lm d') + K.t(8, 16, nomF(p.a, p.n, p.fn), 's ta', 'start')
        + K.l(O4[0], O4[1], ...pt(O4, 98, 1, g), 'lf gr') + K.t(...pt(O4, 104, 1, g).map((z, i) => z + (i ? 4 : 0)), 'β', 's tf');
      if (f > 0.01) {
        h += barre(K, O4, S, r, 0, Math.min(gf, T), 'fa') + traza(K, O4, S, r, 0, Math.min(gf, T), 'la gr');
        if (gf > T) h += barre(K, O4, S, r, T, gf, 'ff') + traza(K, O4, S, r, T, gf, 'lf gr');
      }
      return h + K.f(f, K.t(332, 16, `½∫₀^β r² dθ = ${aTxt(p, g)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\tfrac12\\int_0^{${limTex(v.k, 6)}} r^2\\,d\\theta ${aTxt(p, v.k * 30).startsWith('≈') ? '\\approx' : '='} ${aTxt(p, v.k * 30).replace('≈ ', '').replace('π', '\\pi').replace('−', '-')}$`,
    aviso: (v, p) => {
      if (p.trampas?.[v.k]) return p.trampas[v.k];
      const T = vuelta(p) / 30;
      if (v.k < T) return `Hasta β = ${piTxt(v.k, 6)} solo se trazó parte de la rosa: el área va en ${aTxt(p, v.k * 30)}.`;
      return `Pasaste de ${piTxt(T, 6)}: desde ahí la rosa se vuelve a trazar encima y esa área se cuenta dos veces.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- la longitud: ∫ √(r² + r′²) dθ
  // Circunferencia r = a·cos θ. Se arma L = ∫₀^□ √(□ + □) dθ con fichas: el límite de arriba, r² y (r′)².
  //   params { a, fichas, metas: [β, r², (r′)²], trampas, mira, ok }
  const O5 = [40, 82], S5 = 18;
  XG.rotula('abanico-longitud', {
    slots: () => [{ x: 58, y: 164, w: 54, h: 32 }, { x: 150, y: 202, w: 100, h: 38 }, { x: 266, y: 202, w: 100, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    // r² y (r′)² se suman: valen en cualquier orden.
    juzga: (q, p) => { const [m0, m1, m2] = p.metas, a = q[1]?.[0], b = q[2]?.[0], par = (a === m1 && b === m2) || (a === m2 && b === m1); return [q[0]?.[0] === m0, par, par]; },
    texto: p => `$L =\\int_0^{\\pi} \\sqrt{${p.a * p.a}\\cos^2\\theta + ${p.a * p.a}\\operatorname{sen}^2\\theta}\\,d\\theta = \\int_0^{\\pi} ${p.a}\\,d\\theta = ${p.a}\\pi$`,
    fondo(K, p, f) {
      const S = 108 / p.a, r = t => p.a * Math.cos(t);
      let h = rejilla(K, O5, S, 0) + K.l(O5[0], O5[1], O5[0] + 118, O5[1], 'lm') + traza(K, O5, S, r, 0, 180, 'la gr')
        + K.t(170, 40, `r = ${p.a} cos θ`, 's ta', 'start') + K.t(170, 62, `r′ = −${p.a} sen θ`, 's tm', 'start');
      h += K.t(8, 210, 'L =', 'ta', 'start') + K.t(42, 214, '∫', 'B ta') + K.t(58, 238, '0', 's tm') + K.t(94, 208, '√(', 'ta', 'start')
        + K.t(208, 208, '+', 'ta') + K.t(318, 208, ')dθ', 's ta', 'start');
      return h + K.f(f, traza(K, O5, S, r, 0, 180 * f, 'lo gr') + K.c(...pt(O5, S, r(180 * f * RAD), 180 * f), 5, 'fo')
        + K.t(170, 86, `√(${p.a * p.a}) = ${p.a} en todo θ`, 's to', 'start') + K.t(170, 108, `una vuelta: L = ${p.a}π`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------------------- los cortes de dos curvas polares
  // Cardioide r = 1 + cos θ y círculo r = 3 cos θ. Se arrastra un rayo hasta su corte en el primer cuadrante.
  //   params { sol, polo (grados), ini, ok }
  const O6 = [120, 150], S6 = 40, C6 = t => 1 + Math.cos(t), K6 = t => 3 * Math.cos(t);
  XG.figura('abanico-corte', {
    ini: p => ({ g: p.ini }),
    manijas: () => [{ k: 'g', min: 15, max: 165, paso: 15, rot: () => 'θ', en: v => pt(O6, 90, 1, v.g), de: (x, y) => grados(O6, x, y, -82) }],
    ok: (v, p) => v.g === p.sol,
    sol: p => ({ g: p.sol }),
    texto: p => `$1 + \\cos\\theta = 3\\cos\\theta \\Rightarrow \\cos\\theta = \\tfrac12$: $\\theta = ${gTex(p.sol)}$, con $r = \\tfrac32$`,
    alto: () => 230, pie: 'Arrastra el rayo hasta donde se cortan.',
    dib(v, K, p, f) {
      const bien = v.g === p.sol, t = v.g * RAD;
      let h = rejilla(K, O6, S6, 2) + traza(K, O6, S6, C6, 0, 360, 'la gr') + traza(K, O6, S6, K6, 0, 180, 'lg gr')
        + K.t(250, 40, 'r = 1 + cos θ', 's ta', 'start') + K.t(250, 60, 'r = 3 cos θ', 's tg', 'start')
        + K.l(O6[0], O6[1], ...pt(O6, 90, 1, v.g), 'lf');
      return h + K.f(f, entre(K, O6, S6, K6, C6, -60, 60, 'fa') + K.c(...pt(O6, S6, C6(t), v.g), 4, 'fk') + K.c(...pt(O6, S6, K6(t), v.g), 4, 'fk')
        + K.t(250, 84, `r₁ = ${N(C6(t))}`, `s ${bien ? 'to' : 'tf'}`, 'start') + K.t(250, 104, `r₂ = ${N(K6(t))}`, `s ${bien ? 'to' : 'tf'}`, 'start')
        + K.t(250, 128, 'área entre: π', 's to', 'start'));
    },
    lee: (v, p) => `$\\theta = ${gTex(v.g)}$: $1 + \\cos\\theta = ${N(C6(v.g * RAD), 3)}$ y $3\\cos\\theta = ${N(K6(v.g * RAD), 3).replace('−', '-')}$`,
    aviso: (v, p) => {
      if (v.g === p.polo) return 'En θ = π/2 el círculo pasa por el polo (r = 0), pero la cardioide tiene r = 1: ahí no se cortan.';
      return `En θ = ${gTxt(v.g)} la cardioide da r = ${N(C6(v.g * RAD))} y el círculo r = ${N(K6(v.g * RAD))}: no coinciden. Iguala los radios.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: el aspersor que gira y riega ½ ∫ r² dθ
  // Cada tiro tiene un alcance r(θ) y un área pedida. Se fija el ángulo (en pasos de 15°) y al soltar el aspersor gira
  // desde 0: el área regada se pinta y se cuenta (lo que se riega por segunda vez sale en otro color).
  //   tiro { q, tipo: 'c' | 'raiz' | 'sen', a, meta (pasos de 15°), T (texto del área), Ttex, vuelta (grados, si se repite), otra }
  const O7 = [170, 114], S7 = 16;
  const alc = t => (t.tipo === 'c' ? () => t.a : t.tipo === 'raiz' ? th => t.a * Math.sqrt(Math.max(0, th)) : th => t.a * Math.sin(th));
  const nomA = t => (t.tipo === 'c' ? `r = ${t.a}` : t.tipo === 'raiz' ? `r = ${t.a}√θ` : `r = ${t.a} sen θ`);
  XG.tiros('abanico-aspersor', {
    perilla: () => ({ et: 'ángulo en que se detiene el aspersor', min: 0, max: 24, cara: v => `${v * 15}°`, lee: v => `θ = ${gTxt(v * 15)}` }),
    meta: t => t.meta, alto: 214, ms: 1800, pie: 'Fija el ángulo y suelta: el aspersor gira.',
    dib(t, v, K, p, f) {
      const r = alc(t), g = v == null ? 0 : v * 15 * f, fin = t.vuelta || 360;
      let h = rejilla(K, O7, S7, 5) + K.t(8, 16, nomA(t), 's ta', 'start') + K.t(332, 16, `meta: ${t.T} m²`, 's ta', 'end');
      if (t.tipo === 'sen') h += traza(K, O7, S7, r, 0, 180, 'lm d');
      h += barre(K, O7, S7, r, 0, Math.min(g, fin), 'fa') + traza(K, O7, S7, r, 0, Math.min(g, fin), 'la gr');
      if (g > fin) h += barre(K, O7, S7, r, fin, g, 'ff') + traza(K, O7, S7, r, fin, g, 'lf gr');
      h += K.c(O7[0], O7[1], 5, 'fk') + K.l(O7[0], O7[1], ...pt(O7, 92, 1, g), 'lm');
      if (v == null) return h;
      const bien = v === t.meta;
      return h + K.t(8, 204, `regado: ${N(area(r, 0, g))} m²`, 's tm', 'start')
        + K.f(f * 3 - 2, K.t(332, 204, `a ${gTxt(v * 15)}: ${N(area(r, 0, v * 15))} m²`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => {
      if (t.otra && v * 15 === 2 * (t.vuelta || 360)) return t.otra;
      const A = area(alc(t), 0, v * 15), M = area(alc(t), 0, t.meta * 15);
      return `Hasta θ = ${gTxt(v * 15)} riega ${N(A)} m², ${A > M ? 'más' : 'menos'} que ${t.T} m².`;
    },
    cuenta: t => `$\\tfrac12\\int_0^{${limTex(t.meta * 15)}} r^2\\,d\\theta = ${t.Ttex}$`,
  });
})();
;
//#archivo js/games/int-escena-25.js
// Cálculo Integral · juegos de la lección int-25 «Trabajo y resortes» (spec 2026-12-07-curso-calculo-integral). Con fuerza
// constante W = F·d; con fuerza que cambia, W = ∫ F(x) dx es el área bajo la gráfica de la fuerza. Ley de Hooke F = kx, con x
// medido desde la longitud natural; cables que se enrollan (la fuerza es el peso de lo que todavía cuelga). Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  // f lineal a trozos por sus puntos [[x, f(x)], …] (fuera de ellos se queda en el último valor).
  const lin = pts => t => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (t - a) / (b - a); }
    return pts.at(-1)[1];
  };
  // ∫ₐᵇ f exacta para f lineal a trozos.
  const integ = (pts, a, b) => {
    if (b < a) return -integ(pts, b, a);
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b];
    let s = 0;
    for (let i = 1; i < xs.length; i++) s += (f(xs[i - 1]) + f(xs[i])) / 2 * (xs[i] - xs[i - 1]);
    return Math.round(s * 1e6) / 1e6;
  };
  const R = v => Math.round(v * 1e6) / 1e6;
  const N = (v, d = 3) => INTK.num(v, d);
  const T = v => String(R(v));
  const ok1 = (a, b) => Math.abs(a - b) < 1e-9;
  // Resorte horizontal en zigzag de x0 a x1 a la altura y.
  const resorte = (K, x0, x1, y, cls = 'la gr', vueltas = 9, amp = 7) => {
    const q = [[x0, y], [x0 + 6, y]], w = x1 - x0 - 12;
    for (let i = 0; i < vueltas * 2; i++) q.push([x0 + 6 + w * (i + 0.5) / (vueltas * 2), y + (i % 2 ? amp : -amp)]);
    q.push([x1 - 6, y], [x1, y]);
    return K.pl(q, cls);
  };
  // Resorte vertical de y0 (abajo) a y1 (arriba) en x.
  const resorteV = (K, x, y0, y1, cls = 'la gr', vueltas = 7, amp = 9) => {
    const q = [[x, y0], [x, y0 - 4]], h = y0 - y1 - 8;
    for (let i = 0; i < vueltas * 2; i++) q.push([x + (i % 2 ? amp : -amp), y0 - 4 - h * (i + 0.5) / (vueltas * 2)]);
    q.push([x, y1 + 4], [x, y1]);
    return K.pl(q, cls);
  };
  const pared = (K, x, y0, y1) => { let h = K.l(x, y0, x, y1, 'lm gr'); for (let y = y0 + 4; y < y1; y += 8) h += K.l(x - 6, y + 6, x, y, 'lm'); return h; };
  // Malacate en lo alto de un muro: tambor en (x, y) y el cable que cuelga `colgado` píxeles.
  const malacate = (K, x, y, colgado, alto = 150) => K.r(8, y - 6, 26, alto, 'fn', 0) + K.l(8, y - 6, x + 12, y - 6, 'lm gr') + K.c(x, y + 4, 10, 'fk')
    + K.c(x, y + 4, 3, 'fn') + K.l(x + 10, y + 4, x + 10, y + 4 + colgado, 'la gr');

  // ----------------------------------------------------------------------------- el trabajo es el área bajo la fuerza
  // Una caja empujada con la fuerza F(x) de la gráfica (constante un tramo y luego decreciente). Se arrastra hasta dónde llega la
  // caja; el área bajo F hasta ahí se pinta. Al comprobar sale W.
  //   params { pts, W, x0, x1, ini, sol, trampa (x con F(0)·x = W), trampaTxt, mira: [falta, sobra], ok }
  const B1 = { x0: 0, x1: 6.5, y0: 0, y1: 48 }, C1 = { x: 44, y: 52, w: 248, h: 148 };
  XG.figura('trabajo-area-bajo-fuerza', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = INTK.plano(B1, C1); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$ m: $W = \\int_0^{${p.sol}} F(x)\\,dx = ${p.W}$ J`,
    alto: () => 236, pie: 'Arrastra x: el área bajo la fuerza se pinta sola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), F = lin(p.pts), W = integ(p.pts, 0, v.x), bien = ok1(W, p.W), cx = P.X(v.x);
      let h = K.l(P.X(0), 36, P.X(6.5), 36, 'lm') + K.r(cx - 22, 18, 22, 18, 'fk', 2) + K.ar(cx - 44, 27, cx - 24, 27, 'lo gr');
      h += INTK.ejes(K, P, { dx: 1, dy: 10, rejilla: true, etx: 'x (m)', ety: 'F (N)' }) + INTK.area(K, P, F, 0, v.x, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.t(332, 14, `meta: W = ${p.W} J`, 's ta', 'end');
      return h + K.f(f, K.l(P.X(v.x), P.Y(0), P.X(v.x), P.Y(F(v.x)), 'lo gr') + K.t(P.X(6.5), P.Y(44), `W = ${N(W, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$W = \\int_0^{${v.x}} F(x)\\,dx = ${T(integ(p.pts, 0, v.x))}$ J`,
    aviso: (v, p) => (v.x === p.trampa ? p.trampaTxt : integ(p.pts, 0, v.x) < p.W ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------------------------- ley de Hooke: k con un dato
  // Arriba el resorte: suelto mide L0 y una fuerza F lo sostiene en L. Abajo, la recta F = kx contra el estiramiento x; se elige k
  // con la regla. Al comprobar aparece el dato en la gráfica: (L − L0, F).
  //   params { L0, L, F, kmin, kmax, paso, ini, sol, xmax, ymax, trampas: { k: aviso }, mira: [k chico, k grande], ok }
  const C2 = { x: 46, y: 104, w: 246, h: 104 };
  const pl2 = p => INTK.plano({ x0: 0, x1: p.xmax, y0: 0, y1: p.ymax }, C2);
  const esc2 = p => 250 / p.L;   // píxeles por metro del dibujo del resorte
  XG.figura('resorte-halla-k', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.kmin, max: p.kmax, paso: p.paso, et: 'constante k del resorte (N/m)' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = \\tfrac{F}{x} = \\tfrac{${p.F}}{${T(p.L - p.L0)}} = ${p.sol}$ N/m`,
    alto: () => 274,
    dib(v, K, p, f) {
      const P = pl2(p), e = esc2(p), x0 = 30, x = R(p.L - p.L0), bien = v.k === p.sol;
      let h = pared(K, x0, 14, 58) + K.l(x0, 72, x0 + p.L0 * e, 72, 'lm d') + K.t(x0 + p.L0 * e / 2, 68, `suelto: ${N(p.L0 * 100)} cm`, 's tm')
        + resorte(K, x0, x0 + p.L * e, 36) + K.c(x0 + p.L * e + 6, 36, 6, 'fk') + K.ar(x0 + p.L * e + 12, 36, x0 + p.L * e + 40, 36, 'lo gr')
        + K.t(x0 + p.L * e + 26, 26, `${p.F} N`, 's to') + K.l(x0 + p.L * e, 50, x0 + p.L * e, 88, 'lm d') + K.t(x0 + p.L * e, 98, `${N(p.L * 100)} cm`, 's tm');
      h += INTK.ejes(K, P, { dx: p.xmax > 0.1 ? 0.04 : 0.02, dy: 10, etx: 'x (m)', ety: 'F (N)' }) + INTK.curva(K, P, t => v.k * t, 'lf gr', 0, p.xmax);
      return h + K.f(f, K.c(P.X(x), P.Y(p.F), 5, 'fo') + K.t(P.X(x) + 8, P.Y(p.F) + 14, `(${N(x)}, ${p.F})`, 's to', 'start')
        + (bien ? '' : INTK.curva(K, P, t => p.sol * t, 'lo d', 0, p.xmax))
        + K.t(332, C2.y + 8, `k = ${v.k} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const x = R(p.L - p.L0); return `Con $k = ${v.k}$: $F = kx = ${v.k} \\cdot ${T(x)} = ${T(v.k * x)}$ N; el dato es $${p.F}$ N`; },
    aviso: (v, p) => p.trampas[String(v.k)] || (v.k * (p.L - p.L0) < p.F ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el trabajo de un tramo, desde la longitud natural
  // El resorte (natural L0 cm, constante k N/m) ya mide a cm; se arrastra su extremo hasta la longitud b en que el trabajo hecho
  // desde a vale W. La gráfica es F contra la longitud: la recta arranca en L0. Al comprobar sale W.
  //   params { L0, k, a, W, bmin, bmax, ini, sol, trampa (b con k/2(b² − a²) = W usando longitudes), trampaTxt, mira, ok }
  const B3 = { x0: 0, x1: 42, y0: 0, y1: 160 }, C3 = { x: 44, y: 86, w: 250, h: 124 };
  const W3 = (p, b) => R(p.k / 2 * (((b - p.L0) / 100) ** 2 - ((p.a - p.L0) / 100) ** 2));
  XG.figura('resorte-desde-natural', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = INTK.plano(B3, C3); return [{ k: 'b', min: p.bmin, max: p.bmax, paso: 1, rot: () => 'L', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$L = ${p.sol}$ cm: $W = \\int_{${T((p.a - p.L0) / 100)}}^{${T((p.sol - p.L0) / 100)}} ${p.k}x\\,dx = ${p.W}$ J`,
    alto: () => 250, pie: 'Arrastra L, el largo final del resorte.',
    dib(v, K, p, f) {
      const P = INTK.plano(B3, C3), F = L => (L > p.L0 ? p.k * (L - p.L0) / 100 : 0), W = W3(p, v.b), bien = ok1(W, p.W);
      let h = pared(K, P.X(0), 18, 58) + resorte(K, P.X(0), P.X(v.b), 38) + K.c(P.X(v.b) + 5, 38, 5, 'fk')
        + K.l(P.X(p.L0), 22, P.X(p.L0), 70, 'lm d') + K.t(P.X(p.L0), 16, 'natural', 's tm') + K.l(P.X(p.a), 50, P.X(p.a), 70, 'lf d') + K.t(P.X(p.a), 80, `${p.a} cm`, 's tf');
      h += INTK.ejes(K, P, { dx: 5, dy: 50, etx: 'L (cm)', ety: 'F (N)' }) + INTK.area(K, P, F, p.a, v.b, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.t(332, 14, `meta: W = ${p.W} J`, 's ta', 'end');
      return h + K.f(f, K.t(332, 32, `W = ${N(W, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$W = \\tfrac{${p.k}}{2}\\left(${T((v.b - p.L0) / 100)}^2 - ${T((p.a - p.L0) / 100)}^2\\right) = ${T(W3(p, v.b))}$ J`,
    aviso: (v, p) => (v.b === p.trampa ? p.trampaTxt : W3(p, v.b) < p.W ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- el cable que se enrolla
  // Un malacate enrolla un cable de L m que pesa ρ N/m. Se arrastra cuántos metros y se han enrollado; el cable se acorta y bajo
  // F(y) = ρ(L − y) se pinta el trabajo hecho. Al comprobar sale W(y).
  //   params { L, rho, W, ymin, ymax, ini, sol, trampas: { y: aviso }, mira: [falta, sobra], ok }
  const C4 = { x: 118, y: 26, w: 176, h: 172 };
  const pl4 = p => INTK.plano({ x0: 0, x1: p.L, y0: 0, y1: p.rho * p.L * 1.1 }, C4);
  const W4 = (p, y) => R(p.rho * (p.L * y - y * y / 2));
  XG.figura('cable-que-se-enrolla', {
    ini: p => ({ y: p.ini }),
    manijas: p => { const P = pl4(p); return [{ k: 'y', min: p.ymin, max: p.ymax, paso: 0.5, rot: () => 'y', en: v => [P.X(v.y), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.y === p.sol,
    sol: p => ({ y: p.sol }),
    texto: p => `$y = ${p.sol}$ m: $W = \\int_0^{${p.sol}} ${p.rho}(${p.L} - y)\\,dy = ${p.W}$ J`,
    alto: () => 240, pie: 'Arrastra y, los metros ya enrollados.',
    dib(v, K, p, f) {
      const P = pl4(p), F = y => p.rho * (p.L - y), W = W4(p, v.y), bien = ok1(W, p.W), e = 170 / p.L, colg = (p.L - v.y) * e;
      let h = malacate(K, 56, 22, colg, 196) + K.r(60, 26 + colg, 12, 7, 'fk', 2) + K.t(78, 34 + colg, `${N(p.L - v.y, 1)} m`, 's tm', 'start');
      h += INTK.ejes(K, P, { dx: p.L > 16 ? 5 : 4, dy: p.rho * p.L > 70 ? 20 : 10, etx: 'y (m)', ety: 'F (N)' }) + INTK.area(K, P, F, 0, v.y, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.t(332, 14, `meta: W = ${p.W} J`, 's ta', 'end');
      return h + K.f(f, K.l(P.X(v.y), P.Y(0), P.X(v.y), P.Y(F(v.y)), 'lo gr') + K.t(332, 30, `W = ${N(W, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$W = \\int_0^{${v.y}} ${p.rho}(${p.L} - y)\\,dy = ${T(W4(p, v.y))}$ J`,
    aviso: (v, p) => p.trampas[String(v.y)] || (W4(p, v.y) < p.W ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------------- cable con carga: armar la integral
  // W = ∫ (□ + □) dy con y de 0 a □: el límite de arriba, el peso del cable que todavía cuelga y el del balde. Al comprobar el malacate
  // enrolla todo y sale el trabajo.   params { L, rho, carga, metas, fichas, trampas, mira: [3], ok }
  const SL5 = [{ x: 278, y: 212, w: 96, h: 36 }, { x: 62, y: 212, w: 96, h: 36 }, { x: 170, y: 212, w: 96, h: 36 }];
  XG.rotula('cable-con-carga', {
    slots: () => SL5, fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => `$W = \\int_0^{${p.L}} \\left[${p.rho}(${p.L} - y) + ${p.carga}\\right]dy = ${R(p.rho * p.L * p.L / 2)} + ${p.carga * p.L} = ${R(p.rho * p.L * p.L / 2 + p.carga * p.L)}$ J`,
    fondo(K, p, f) {
      const e = 84 / p.L, colg = (1 - f) * p.L * e;
      let h = malacate(K, 56, 18, colg, 126) + K.p([[58, 22 + colg], [74, 22 + colg], [72, 36 + colg], [60, 36 + colg]], 'fk') + K.t(78, 34 + colg, `${p.carga} N`, 's tm', 'start');
      h += K.t(120, 30, `cable: ${p.L} m, ${p.rho} N por metro`, 's ta', 'start') + K.t(120, 50, `balde: ${p.carga} N`, 's ta', 'start')
        + K.t(120, 76, 'y = metros ya enrollados', 's tm', 'start');
      h += K.t(170, 152, 'W = ∫ ( ▢ + ▢ ) dy, con y de 0 a ▢', 'ta') + K.t(62, 186, 'cable que cuelga', 's tm') + K.t(170, 186, 'balde', 's tm') + K.t(278, 186, 'y llega hasta', 's tm');
      const cab = R(p.rho * p.L * p.L / 2), bal = p.carga * p.L;
      return h + K.f(f, K.t(120, 102, `W = ${cab} + ${bal} = ${cab + bal} J`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------------- la longitud natural con dos datos
  // Estirar de a a b cuesta W1 y de b a c cuesta W2. Se arrastra la longitud natural L0; la recta F = k(L − L0) se ajusta para que
  // el primer tramo cueste W1 y se ven los dos trapecios. Al comprobar sale lo que cuesta el segundo.
  //   params { a, b, c, W1, W2, min, max, ini, sol, trampaTxt (L0 = 0), mira: [corto, largo], ok }
  const B6 = { x0: 0, x1: 44, y0: 0, y1: 40 }, C6 = { x: 44, y: 40, w: 250, h: 152 };
  const k6 = (p, L0) => 2 * p.W1 / (((p.b - L0) / 100) ** 2 - ((p.a - L0) / 100) ** 2);
  const W6 = (p, L0) => R(k6(p, L0) / 2 * (((p.c - L0) / 100) ** 2 - ((p.b - L0) / 100) ** 2));
  XG.figura('resorte-longitud-natural', {
    ini: p => ({ L0: p.ini }),
    manijas: p => { const P = INTK.plano(B6, C6); return [{ k: 'L0', min: p.min, max: p.max, paso: 1, rot: () => 'L₀', en: v => [P.X(v.L0), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.L0 === p.sol,
    sol: p => ({ L0: p.sol }),
    texto: p => `$L_0 = ${p.sol}$ cm, $k = ${R(k6(p, p.sol))}$ N/m`,
    alto: () => 230, pie: 'Arrastra L₀, la longitud del resorte suelto.',
    dib(v, K, p, f) {
      const P = INTK.plano(B6, C6), k = k6(p, v.L0), F = L => (L > v.L0 ? k * (L - v.L0) / 100 : 0), W2 = W6(p, v.L0), bien = ok1(W2, p.W2);
      let h = K.t(8, 16, `de ${p.a} a ${p.b} cm: ${p.W1} J · de ${p.b} a ${p.c} cm: ${p.W2} J`, 's ta', 'start');
      h += INTK.ejes(K, P, { dx: 5, dy: 10, etx: 'L (cm)', ety: 'F (N)' }) + INTK.area(K, P, F, p.a, p.b, 'fa') + INTK.area(K, P, F, p.b, p.c, 'fo')
        + INTK.curva(K, P, F, 'la gr', v.L0, 44) + K.t(P.X((p.a + p.b) / 2), P.Y(F((p.a + p.b) / 2)) - 8, '1.º', 's ta') + K.t(P.X((p.b + p.c) / 2), P.Y(F((p.b + p.c) / 2)) - 8, '2.º', 's to');
      return h + K.f(f, K.t(P.X(1), P.Y(34), `2.º tramo: ${N(W2, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start') + K.t(P.X(1), P.Y(28), `k = ${N(k, 1)} N/m`, 's tm', 'start'));
    },
    lee: (v, p) => `Con $L_0 = ${v.L0}$ cm, el segundo tramo cuesta $${T(W6(p, v.L0))}$ J; el dato es $${p.W2}$ J`,
    aviso: (v, p) => (v.L0 === 0 ? p.trampaTxt : W6(p, v.L0) < p.W2 ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: el lanzador de resorte
  // Se fija cuántos centímetros se comprime el resorte; al soltar, el trabajo ½kx² se vuelve altura (mgh, g = 10) y la bola sube.
  //   tiro { q, k (N/m), m (kg), h (m), x (cm, la respuesta) }
  const SU = 206, TUBO = 180, PX = 70;   // suelo, x del tubo, píxeles por metro de altura
  const Wl = (t, v) => R(t.k / 2 * (v / 100) ** 2), Hl = (t, v) => R(Wl(t, v) / (t.m * 10));
  XG.tiros('resorte-lanzador', {
    perilla: () => ({ et: 'cuánto comprimes el resorte (cm)', min: 0, max: 20, cara: v => v, lee: v => `${v} cm` }),
    meta: t => t.x, alto: 220, ms: 1700, pie: 'Comprime el resorte y suelta.',
    dib(t, v, K, p, f) {
      const c = v == null ? 0 : v, suelta = Math.min(1, f / 0.15), alto = 60 - 2 * c * (1 - suelta), hm = v == null ? 0 : Hl(t, v);
      const vuela = f <= 0.15 ? 0 : hm * (1 - (1 - (f - 0.15) / 0.85) ** 2), yb = SU - alto - 9 - vuela * PX, yh = SU - 69 - t.h * PX;
      let h = K.l(20, SU, 320, SU, 'lm gr') + K.l(TUBO - 16, SU, TUBO - 16, SU - 70, 'lm') + K.l(TUBO + 16, SU, TUBO + 16, SU - 70, 'lm')
        + resorteV(K, TUBO, SU, SU - alto) + K.c(TUBO, yb, 9, 'fk');
      h += K.l(TUBO - 40, yh, TUBO + 60, yh, 'lo gr') + K.t(TUBO + 64, yh + 4, `meta: ${t.h} m`, 's to', 'start')
        + K.t(12, 20, `k = ${t.k} N/m`, 's tm', 'start') + K.t(12, 38, `bola: ${t.m} kg`, 's tm', 'start');
      if (v == null) return h;
      const bien = v === t.x;
      return h + K.t(12, 62, `x = ${v} cm`, 's ta', 'start') + K.f(f * 3 - 2, K.t(12, 82, `W = ${N(Wl(t, v), 3)} J`, 's ta', 'start')
        + K.t(12, 100, `sube ${N(hm, 2)} m`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => {
      const hm = Hl(t, v);
      return v === 0 ? 'Sin comprimir el resorte no guarda trabajo: la bola no sube.' : `Con ${v} cm el resorte guarda ${N(Wl(t, v), 3)} J y la bola sube ${N(hm, 2)} m, ${hm > t.h ? 'más' : 'menos'} de ${t.h} m.`;
    },
    cuenta: t => `$W = \\int_0^{${T(t.x / 100)}} ${t.k}x\\,dx = ${T(Wl(t, t.x))}$ J $= mgh = ${t.m} \\cdot 10 \\cdot ${t.h}$`,
  });
})();
;
//#archivo js/games/int-escena-26.js
// Cálculo Integral · juegos de la lección int-26 «Bombear líquidos» (spec 2026-12-07-curso-calculo-integral). Para sacar un
// líquido de un tanque se rebana en capas horizontales: la capa a la altura y pesa ρg·A(y)·dy y sube su propia distancia hasta la
// salida, así que W = ∫ ρg·A(y)·(distancia) dy, solo donde hay líquido. Armazones de figura-kit.js (XG.figura, XG.rotula,
// XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                                        // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);                            // número para TeX
  const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');  // 90 000
  // Plano con la misma escala en x y en y (los tanques no se deforman), centrado en cx y con el borde de arriba en top.
  const cuadro = (B, cx, top, hmax, wmax = 320) => {
    const u = Math.min(hmax / (B.y1 - B.y0), wmax / (B.x1 - B.x0)), w = u * (B.x1 - B.x0), h = u * (B.y1 - B.y0);
    return INTK.plano(B, { x: cx - w / 2, y: top, w, h });
  };
  // Simpson (exacto para los polinomios de grado ≤ 3 de estos tanques).
  const integra = (f, a, b, n = 60) => {
    if (!(b > a)) return 0;
    const h = (b - a) / n; let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  };
  // Tanque de paredes rectas (vista de lado), agua hasta h y regla de alturas.
  const paredes = (K, P, R, H) => K.pl([[P.X(-R), P.Y(H)], [P.X(-R), P.Y(0)], [P.X(R), P.Y(0)], [P.X(R), P.Y(H)]], 'lm gr');
  const regla = (K, P, x, y1, dy = 1) => {
    let h = K.l(P.X(x), P.Y(0), P.X(x), P.Y(y1), 'lm');
    for (let y = 0; y <= y1 + 1e-9; y += dy) h += K.l(P.X(x) - 3, P.Y(y), P.X(x) + 3, P.Y(y), 'lm') + K.t(P.X(x) + 7, P.Y(y) + 4, N(y), 's tm', 'start');
    return h + K.t(P.X(x), P.Y(y1) - 8, 'y (m)', 's tm');
  };
  // Tubo de salida: sube por dentro del tanque desde el fondo y sale por la izquierda a la altura ys.
  const tubo = (K, P, xt, ys, xs) => K.l(P.X(xt), P.Y(0.25), P.X(xt), P.Y(ys), 'lm gr') + K.l(P.X(xt), P.Y(ys), P.X(xs), P.Y(ys), 'lm gr')
    + K.c(P.X(xs), P.Y(ys), 4, 'fk') + K.t(P.X(xs), P.Y(ys) - 9, 'salida', 's tm');

  // ------------------------------------------------------------------------------------ cuánto sube cada capa
  // Tanque recto de alto H, lleno, con la salida s metros por encima del borde. Se arrastra la capa hasta la que recorre d metros.
  //   params { H, R, s, d, ini, sol, trampas: { y: aviso }, mira: [recorre de más, recorre de menos], ok }
  const p1 = p => cuadro({ x0: -p.R - 1.4, x1: p.R + 2, y0: -0.5, y1: p.H + p.s + 0.9 }, 170, 26, 214);
  XG.figura('bombea-recorrido-capa', {
    ini: p => ({ y: p.ini }),
    manijas: p => { const P = p1(p); return [{ k: 'y', min: 0.5, max: p.H, paso: 0.5, rot: () => 'y', en: v => [P.X(p.R), P.Y(v.y)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.y === p.sol,
    sol: p => ({ y: p.sol }),
    texto: p => `La capa a la altura $y = ${p.sol}$: recorre $${p.H + p.s} - ${p.sol} = ${p.d}$ m`,
    alto: () => 250, pie: 'Arrastra la capa hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = p1(p), top = p.H + p.s, rec = top - v.y, bien = v.y === p.sol, xa = p.R * 0.45;
      let h = K.r(P.X(-p.R), P.Y(p.H), P.X(p.R) - P.X(-p.R), P.Y(0) - P.Y(p.H), 'fa', 0) + paredes(K, P, p.R, p.H)
        + tubo(K, P, -p.R * 0.6, top, -p.R - 0.9) + regla(K, P, p.R + 1.1, top)
        + K.l(P.X(-p.R - 0.9), P.Y(top), P.X(p.R + 1.1), P.Y(top), 'lm d')
        + K.r(P.X(-p.R), P.Y(v.y + 0.14), P.X(p.R) - P.X(-p.R), P.Y(v.y - 0.14) - P.Y(v.y + 0.14), 'fk', 1)
        + K.t(8, 16, `meta: la capa que recorre ${N(p.d)} m`, 's ta', 'start');
      return h + K.f(f, K.ar(P.X(xa), P.Y(v.y) - 4, P.X(xa), P.Y(top) + 3, `${bien ? 'lo' : 'lf'} gr`)
        + K.t(P.X(xa) + 8, P.Y((v.y + top) / 2) + 4, `sube ${N(rec)} m`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `La capa en $y = ${v.y}$ sube hasta $y = ${p.H + p.s}$: recorre $${p.H + p.s} - ${v.y} = ${T(p.H + p.s - v.y)}$ m`,
    aviso: (v, p) => p.trampas[v.y] || (p.H + p.s - v.y > p.d ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ el radio de la capa en un cono
  // Cono con la punta abajo (alto H, radio R arriba); la pared está tapada. Se arrastra el borde de la capa de altura yc hasta su
  // radio; al comprobar aparece la pared y los triángulos semejantes.   params { H, R, yc, ini, sol, max, trampas, mira, ok }
  const p2 = p => cuadro({ x0: -p.R - 1.9, x1: p.R + 1.3, y0: -0.7, y1: p.H + 1 }, 170, 12, 214);
  XG.figura('bombea-radio-cono', {
    ini: p => ({ r: p.ini }),
    manijas: p => { const P = p2(p); return [{ k: 'r', min: 0.5, max: p.max, paso: 0.5, rot: () => 'r', en: v => [P.X(v.r), P.Y(p.yc)], de: x => P.x(x) }]; },
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$\\tfrac{r}{${p.yc}} = \\tfrac{${p.R}}{${p.H}}$, así que $r = ${p.sol}$ m y $A(${p.yc}) = \\pi \\cdot ${p.sol}^2$`,
    alto: () => 240, pie: 'Arrastra el borde de la capa: la pared del tanque está tapada.',
    dib(v, K, p, f) {
      const P = p2(p), bien = v.r === p.sol, rv = p.R * p.yc / p.H;
      let h = K.l(P.X(-p.R), P.Y(p.H), P.X(p.R), P.Y(p.H), 'lm gr') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(p.H), 'lm d')
        + K.c(P.X(0), P.Y(0), 4, 'fk') + K.t(P.X(0) + 8, P.Y(0) + 12, 'punta', 's tm', 'start')
        + K.t(P.X(p.R / 2), P.Y(p.H) - 8, `radio ${N(p.R)} m`, 's tm')
        + K.l(P.X(-p.R - 1.2), P.Y(0), P.X(-p.R - 1.2), P.Y(p.H), 'lm') + K.t(P.X(-p.R - 1.2) - 4, P.Y(p.H / 2), `${N(p.H)} m`, 's tm', 'end')
        + K.l(P.X(-p.R - 1.2) - 3, P.Y(0), P.X(-p.R - 1.2) + 3, P.Y(0), 'lm') + K.l(P.X(-p.R - 1.2) - 3, P.Y(p.H), P.X(-p.R - 1.2) + 3, P.Y(p.H), 'lm')
        + K.t(P.X(0) - 6, P.Y(p.yc) - 8, `y = ${N(p.yc)}`, 's ta', 'end')
        + K.r(P.X(-v.r), P.Y(p.yc) - 3, P.X(v.r) - P.X(-v.r), 6, 'fk', 2);
      h += K.f(f, K.l(P.X(0), P.Y(0), P.X(-p.R), P.Y(p.H), 'lg gr') + K.l(P.X(0), P.Y(0), P.X(p.R), P.Y(p.H), 'lg gr')
        + K.l(P.X(0), P.Y(p.yc), P.X(rv), P.Y(p.yc), 'lo gr')
        + K.t(P.X(0) - 6, P.Y(p.yc) + 18, `r = ${N(p.R)}·${N(p.yc)}/${N(p.H)} = ${N(rv)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$r = ${p.R} \\cdot \\tfrac{${p.yc}}{${p.H}} = ${T(p.R * p.yc / p.H)}$ m; tu radio: $${v.r}$ m`,
    aviso: (v, p) => p.trampas[v.r] || (v.r < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ armar la integral de una esfera a medias
  // Esfera de radio R (centro en y = R) con agua hasta y = h; la salida arriba, en y = 2R. Se arrastran el radio² de la capa, lo que
  // sube y el límite de arriba.   params { R, h, ys, W (TeX del resultado), metas, fichas, trampas, mira, ok }
  const p3 = p => cuadro({ x0: -p.R - 0.6, x1: p.R + 0.6, y0: -0.4, y1: 2 * p.R + 0.9 }, 88, 10, 160, 160);
  const SL3 = [46, 108, 170].map(y => ({ x: 258, y, w: 136, h: 34 }));
  XG.rotula('bombea-arma-integral', {
    slots: () => SL3, fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `$W = \\rho g \\int_0^{${p.metas[2]}} \\pi\\,[${p.metas[0].replace(/−/g, '-').replace('²', '^2')}]\\,(${p.metas[1].replace(/−/g, '-')})\\,dy = ${p.W}\\,\\pi \\rho g$`,
    fondo(K, p, f) {
      const P = p3(p), R = p.R, rr = y => Math.sqrt(Math.max(0, R * R - (y - R) ** 2)), der = [], izq = [];
      for (let i = 0; i <= 24; i++) { const y = p.h * i / 24; der.push([P.X(rr(y)), P.Y(y)]); izq.push([P.X(-rr(y)), P.Y(y)]); }
      const cy = P.Y(R), cx = P.X(0), ru = P.X(R) - P.X(0), rs = rr(p.ys);
      let h = K.p([...der, ...izq.reverse()], 'fa') + `<circle class="xl lm gr" cx="${K.n(cx)}" cy="${K.n(cy)}" r="${K.n(ru)}"/>`
        + K.l(P.X(0), P.Y(2 * R), P.X(0), P.Y(2 * R + 0.6), 'lm gr') + K.c(P.X(0), P.Y(2 * R + 0.6), 4, 'fk') + K.t(P.X(0) + 8, P.Y(2 * R + 0.6) + 4, 'salida', 's tm', 'start')
        + K.c(cx, cy, 2.5, 'fk') + K.t(cx + 6, cy - 4, `centro y = ${N(R)}`, 's tm', 'start')
        + K.r(P.X(-rs), P.Y(p.ys) - 3, P.X(rs) - P.X(-rs), 6, 'fk', 2) + K.t(P.X(-rs) - 4, P.Y(p.ys) + 4, 'y', 's ta', 'end')
        + K.ar(P.X(-0.5), P.Y(p.ys) - 4, P.X(-0.5), P.Y(2 * R) + 4, 'lm d')
        + K.t(P.X(0), P.Y(-0.4) + 14, `agua hasta y = ${N(p.h)}`, 's tm');
      h += [['radio² de la capa', 24], ['cuánto sube', 86], ['límite de arriba', 148]].map(([s, y]) => K.t(258, y, s, 's tm')).join('');
      h += K.t(170, 214, 'W = ρg ∫ π · (radio²) · (sube) dy, de y = 0 al límite', 's ta');
      return h + K.f(f, K.l(cx, cy, P.X(rs), P.Y(p.ys), 'lo') + K.l(cx, cy, cx, P.Y(p.ys), 'lo gr') + K.l(cx, P.Y(p.ys), P.X(rs), P.Y(p.ys), 'lo gr')
        + K.t(P.X(rs / 2), P.Y(p.ys) + 14, 'r', 's to') + K.t(cx - 4, (cy + P.Y(p.ys)) / 2 + 4, 'y − 3', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------------ hasta dónde llenarlo: el trabajo y el nivel
  // Cilindro de radio R y alto H; el agua llega hasta h y se bombea hasta el borde. Se arrastra el nivel hasta que vaciarlo cueste
  // meta·ρgπ. Al comprobar se llena el medidor de trabajo.   params { R, H, meta, ini, sol, trampas, mira: [falta, sobra], ok }
  const W4 = (p, h) => p.R * p.R * (p.H * h - h * h / 2);
  const p4 = p => cuadro({ x0: -p.R - 0.8, x1: p.R + 1.6, y0: -0.4, y1: p.H + 0.8 }, 110, 12, 218, 200);
  XG.figura('bombea-nivel-trabajo', {
    ini: p => ({ h: p.ini }),
    manijas: p => { const P = p4(p); return [{ k: 'h', min: 0.5, max: p.H, paso: 0.5, rot: () => 'h', en: v => [P.X(p.R), P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.sol}$: $${p.R === 1 ? '' : `${p.R * p.R}`}\\rho g \\pi \\int_0^{${p.sol}} (${p.H} - y)\\,dy = ${T(p.meta)}\\,\\rho g \\pi$`,
    alto: () => 250, pie: 'Arrastra el nivel del agua.',
    dib(v, K, p, f) {
      const P = p4(p), Wf = W4(p, p.H), Wv = W4(p, v.h), bien = v.h === p.sol;
      let h = K.r(P.X(-p.R), P.Y(v.h), P.X(p.R) - P.X(-p.R), P.Y(0) - P.Y(v.h), 'fa', 0) + paredes(K, P, p.R, p.H) + regla(K, P, p.R + 0.8, p.H);
      for (let y = 0.5; y < v.h - 1e-9; y += 1) h += K.ar(P.X(-p.R * 0.5), P.Y(y), P.X(-p.R * 0.5), P.Y(p.H) + 2, 'lm d');
      h += K.t(8, 16, `meta: W = ${N(p.meta)} ρgπ`, 's ta', 'start');
      // Medidor: de 0 al trabajo con el tanque lleno.
      const M = { x: 250, y: 36, w: 34, h: 190 }, yM = w => M.y + M.h - w / Wf * M.h;
      h += K.r(M.x, M.y, M.w, M.h, 'fn', 3) + K.t(M.x + M.w / 2, M.y + M.h + 16, 'trabajo', 's tm')
        + K.l(M.x - 6, yM(p.meta), M.x + M.w + 6, yM(p.meta), 'lo gr') + K.t(M.x - 8, yM(p.meta) + 4, N(p.meta), 's to', 'end')
        + K.t(M.x + M.w / 2, M.y - 8, `lleno: ${N(Wf)}`, 's tm');
      return h + K.f(f, K.r(M.x, yM(Wv), M.w, M.y + M.h - yM(Wv), bien ? 'fo' : 'fF', 2)
        + K.t(M.x + M.w + 6, yM(Wv) + 4, N(Wv), `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$W = ${p.R === 1 ? '' : `${p.R * p.R}`}\\rho g \\pi \\int_0^{${v.h}} (${p.H} - y)\\,dy = ${T(W4(p, v.h))}\\,\\rho g \\pi$`,
    aviso: (v, p) => p.trampas[v.h] || (W4(p, v.h) < p.meta ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ la salida más alta: cuánto cuesta el tubo
  // Cilindro de radio R y alto H, lleno; la salida está s metros sobre el borde. Se arrastra la salida hasta que el trabajo sea
  // meta·ρgπ. Al comprobar, el medidor separa lo que cuesta llegar al borde y lo que cuesta el tubo.
  //   params { R, H, meta, ini, sol, max, trampas, mira: [falta, sobra], ok }
  const W5 = (p, s) => p.R * p.R * (p.H * (p.H + s) - p.H * p.H / 2);
  const p5 = p => cuadro({ x0: -p.R - 1.6, x1: p.R + 1.4, y0: -0.4, y1: p.H + p.max + 0.8 }, 110, 12, 218, 200);
  XG.figura('bombea-tubo-alto', {
    ini: p => ({ s: p.ini }),
    manijas: p => { const P = p5(p); return [{ k: 's', min: 0, max: p.max, paso: 0.5, rot: () => 's', en: v => [P.X(-p.R - 1.1), P.Y(p.H + v.s)], de: (x, y) => P.y(y) - p.H }]; },
    ok: (v, p) => v.s === p.sol,
    sol: p => ({ s: p.sol }),
    texto: p => `$s = ${p.sol}$: $\\rho g \\pi \\int_0^{${p.H}} (${p.H + p.sol} - y)\\,dy = ${T(p.meta)}\\,\\rho g \\pi$`,
    alto: () => 250, pie: 'Arrastra la salida del tubo hacia arriba.',
    dib(v, K, p, f) {
      const P = p5(p), top = p.H + v.s, Wv = W5(p, v.s), bien = v.s === p.sol, Wb = W5(p, 0), Wmax = W5(p, p.max);
      let h = K.r(P.X(-p.R), P.Y(p.H), P.X(p.R) - P.X(-p.R), P.Y(0) - P.Y(p.H), 'fa', 0) + paredes(K, P, p.R, p.H)
        + regla(K, P, p.R + 0.6, p.H + p.max) + K.l(P.X(-p.R * 0.5), P.Y(0.2), P.X(-p.R * 0.5), P.Y(top), 'lm gr')
        + K.l(P.X(-p.R * 0.5), P.Y(top), P.X(-p.R - 1.1), P.Y(top), 'lm gr') + K.t(P.X(-p.R - 1.1), P.Y(top) - 20, 'salida', 's tm')
        + K.t(8, 16, `meta: W = ${N(p.meta)} ρgπ`, 's ta', 'start');
      const M = { x: 250, y: 36, w: 34, h: 190 }, yM = w => M.y + M.h - w / Wmax * M.h;
      h += K.r(M.x, M.y, M.w, M.h, 'fn', 3) + K.t(M.x + M.w / 2, M.y + M.h + 16, 'trabajo', 's tm')
        + K.l(M.x - 6, yM(p.meta), M.x + M.w + 6, yM(p.meta), 'lo gr') + K.t(M.x - 8, yM(p.meta) + 4, N(p.meta), 's to', 'end');
      return h + K.f(f, K.r(M.x, yM(Wb), M.w, M.y + M.h - yM(Wb), 'fa', 2) + K.r(M.x, yM(Wv), M.w, yM(Wb) - yM(Wv), bien ? 'fo' : 'fF', 2)
        + K.t(M.x + M.w + 6, (yM(Wb) + M.y + M.h) / 2 + 4, 'al borde', 's tm', 'start')
        + K.t(M.x + M.w + 6, yM(Wv) + 4, `${N(Wv)}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$W = \\rho g \\pi \\int_0^{${p.H}} (${p.H + v.s} - y)\\,dy = ${T(W5(p, 0))} + ${T(W5(p, v.s) - W5(p, 0))} = ${T(W5(p, v.s))}$ (en $\\rho g \\pi$)`,
    aviso: (v, p) => p.trampas[v.s] || (W5(p, v.s) < p.meta ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ qué capa cuesta más
  // Cono con la punta abajo (alto H, radio R arriba) partido en capas de 1 m; la salida está en y = top. Se arrastra el marcador a
  // la capa que aporta más trabajo. Al comprobar salen las barras del trabajo de cada capa.
  //   params { H, R, top, ini, sol, trampas, mira, ok }
  const capaW = (p, a) => integra(y => (p.R * y / p.H) ** 2 * (p.top - y), a, a + 1);   // en ρgπ
  const p6 = p => cuadro({ x0: -p.R - 0.6, x1: p.R + 5.4, y0: -0.4, y1: p.top + 0.6 }, 170, 14, 196);
  XG.figura('bombea-capa-mayor', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'c', min: 0.5, max: p.H - 0.5, paso: 1, rot: () => '◂', en: v => [P.X(p.R + 0.6), P.Y(v.c)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `La capa de ${p.sol - 0.5} a ${p.sol + 0.5} m: $\\rho g \\pi \\int_{${p.sol - 0.5}}^{${p.sol + 0.5}} \\left(\\tfrac{${p.R}y}{${p.H}}\\right)^2 (${p.top} - y)\\,dy \\approx ${T(Math.round(capaW(p, p.sol - 0.5) * 100) / 100)}\\,\\rho g \\pi$`,
    alto: () => 230, pie: 'Arrastra el marcador a una capa.',
    dib(v, K, p, f) {
      const P = p6(p), rr = y => p.R * y / p.H, ws = [];
      let h = '';
      for (let k = 0; k < p.H; k++) {
        const a = k, b = k + 1, sel = Math.abs(k + 0.5 - v.c) < 1e-9;
        h += K.p([[P.X(-rr(a)), P.Y(a)], [P.X(rr(a)), P.Y(a)], [P.X(rr(b)), P.Y(b)], [P.X(-rr(b)), P.Y(b)]], sel ? 'fk' : 'fa');
        ws.push(capaW(p, a));
      }
      for (let k = 1; k < p.H; k++) h += K.l(P.X(-rr(k)), P.Y(k), P.X(rr(k)), P.Y(k), 'lr');
      h += K.l(P.X(0), P.Y(0), P.X(-p.R), P.Y(p.H), 'lm gr') + K.l(P.X(0), P.Y(0), P.X(p.R), P.Y(p.H), 'lm gr')
        + K.l(P.X(0), P.Y(p.H), P.X(0), P.Y(p.top), 'lm gr') + K.c(P.X(0), P.Y(p.top), 4, 'fk') + K.t(P.X(0) + 8, P.Y(p.top) + 4, 'salida', 's tm', 'start')
        + K.ar(P.X(-rr(v.c) * 0.4), P.Y(v.c), P.X(-rr(v.c) * 0.4), P.Y(p.top) + 3, 'lm d')
        + K.t(P.X(-p.R), P.Y(p.H) - 8, `radio ${N(p.R)} m`, 's tm', 'start');
      const mx = Math.max(...ws), bx = p.R + 1.4, L = 3.8;
      h += K.t(P.X(bx), P.Y(p.top) + 4, 'trabajo de cada capa', 's tm', 'start');
      return h + K.f(f, ws.map((w, k) => { const sel = Math.abs(k + 0.5 - v.c) < 1e-9, best = Math.abs(k + 0.5 - p.sol) < 1e-9;
        return K.r(P.X(bx), P.Y(k + 0.85), P.X(bx + L * w / mx) - P.X(bx), P.Y(k + 0.15) - P.Y(k + 0.85), best ? 'fo' : sel ? 'fF' : 'fn', 2)
          + K.t(P.X(bx + L * w / mx) + 4, P.Y(k + 0.5) + 4, N(w, 1), `s ${best ? 'to' : sel ? 'tf' : 'tm'}`, 'start'); }).join(''));
    },
    lee: (v, p) => `La capa de $${v.c - 0.5}$ a $${v.c + 0.5}$ m: $\\approx ${T(Math.round(capaW(p, v.c - 0.5) * 100) / 100)}\\,\\rho g \\pi$`,
    aviso: (v, p) => p.trampas[v.c] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ en movimiento: el motor que vacía el tanque
  // Un motor de P vatios saca el agua (ρg = 10 000 N/m³). Se fijan los minutos que debe estar encendido y al soltar corre el
  // tiempo: el trabajo se acumula a P julios por segundo y el agua baja desde arriba (la capa de arriba sale primero).
  //   tiro { q, forma: 'caja' | 'piramide', a (ancho de la caja o lado de arriba de la pirámide), b (fondo de la caja), H, h, s, P, T, cuenta, otra }
  const RG = 10000, CT = { x: 14, y: 12, w: 150, h: 176 };
  const area7 = (t, y) => (t.forma === 'caja' ? t.a * t.b : (t.a * y / t.H) ** 2);
  const ancho7 = (t, y) => (t.forma === 'caja' ? t.a : t.a * y / t.H);
  const arriba7 = (t, l) => RG * integra(y => area7(t, y) * (t.H + t.s - y), l, t.h);   // trabajo para sacar el agua de l a h
  const W7 = t => arriba7(t, 0);
  const nivel7 = (t, w) => { if (w >= W7(t)) return 0; let lo = 0, hi = t.h; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (arriba7(t, m) > w) lo = m; else hi = m; } return (lo + hi) / 2; };
  const pl7 = t => cuadro({ x0: -t.a / 2 - 1.3, x1: t.a / 2 + 0.6, y0: -0.3, y1: t.H + t.s + 0.6 }, CT.x + CT.w / 2, CT.y, CT.h, CT.w);
  XG.tiros('bombea-motor-tanque', {
    perilla: () => ({ et: 'minutos que el motor está encendido', min: 0, max: 12, cara: v => v, lee: v => `${v} min` }),
    meta: t => t.T, alto: 200, ms: 2000, pie: 'Fija los minutos y suelta: el motor arranca.',
    dib(t, v, K, p, f) {
      const P = pl7(t), seg = v == null ? 0 : v * 60 * f, hecho = t.P * seg, l = Math.min(t.h, nivel7(t, hecho)), w = y => ancho7(t, y) / 2, top = t.H + t.s;
      let h = '';
      if (l > 1e-6) {
        const der = [], izq = [];
        for (let i = 0; i <= 12; i++) { const y = l * i / 12; der.push([P.X(w(y)), P.Y(y)]); izq.push([P.X(-w(y)), P.Y(y)]); }
        h += K.p([...der, ...izq.reverse()], 'fa');
      }
      h += K.pl([[P.X(-t.a / 2), P.Y(t.H)], [P.X(-w(0)), P.Y(0)], [P.X(w(0)), P.Y(0)], [P.X(t.a / 2), P.Y(t.H)]], 'lm gr')
        + tubo(K, P, t.forma === 'caja' ? -t.a / 4 : 0, top, -t.a / 2 - 0.9)
        + K.l(P.X(t.a / 2 + 0.3), P.Y(0), P.X(t.a / 2 + 0.3), P.Y(t.H), 'lm') + K.t(P.X(t.a / 2 + 0.3) + 4, P.Y(t.H / 2) + 4, `${N(t.H)} m`, 's tm', 'start');
      h += K.t(192, 40, `motor: ${t.P} W`, 's ta', 'start') + K.t(192, 62, `= ${t.P} J cada segundo`, 's tm', 'start');
      if (v == null) return h + K.t(192, 100, 'el agua sale por la salida', 's tm', 'start');
      h += K.t(192, 100, `t = ${N(seg / 60, 1)} min`, 's tm', 'start') + K.t(192, 122, `trabajo: ${mil(hecho)} J`, 's tm', 'start');
      const bien = v === t.T, W = W7(t), fin = f * 3 - 2;
      return h + K.f(fin, K.t(192, 150, `vaciarlo: ${mil(W)} J`, 's ta', 'start')
        + K.t(192, 172, bien ? 'vacío justo a tiempo' : t.P * v * 60 < W ? 'quedó agua' : 'sobró tiempo', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => { const hecho = t.P * v * 60, W = W7(t); return hecho < W ? `En ${v} min el motor hace ${mil(hecho)} J y no alcanza: vaciarlo cuesta más. Revisa cuánto sube cada capa.` : `En ${v} min el motor hace ${mil(hecho)} J: le sobra tiempo. ${t.otra || 'Revisa la distancia y hasta dónde hay agua.'}`; },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-27.js
// Cálculo Integral · juegos de la lección int-27 «Presión de líquidos» (spec 2026-12-07-curso-calculo-integral). La presión a la
// profundidad h es P = ρgh (se mide desde la superficie); sobre una placa vertical la presión cambia con h, así que se parte en
// franjas horizontales (cada una a una sola profundidad) y F = ∫ ρg·h·w(h) dh; el resultado es ρg·h̄·A, con h̄ la profundidad del
// centro de la placa (no la de un borde). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con las piezas XPK;
// sin lienzo ni colores propios. En todos, ρg se da en kN/m³ (agua: 10, con g = 10), las fuerzas en kN y las presiones en kPa.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const ok2 = (a, b) => Math.abs(a - b) < 1e-9;
  // Simpson con n pares (exacta para polinomios de grado ≤ 3).
  const simpson = (g, a, b, n = 200) => {
    if (!(b > a)) return 0;
    const dx = (b - a) / n; let s = g(a) + g(b);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * g(a + i * dx);
    return s * dx / 3;
  };
  // Placa con ancho lineal: w(h) va de wa a la profundidad a hasta wb a la profundidad b.
  const ancho = p => h => p.wa + (p.wb - p.wa) * (h - p.a) / (p.b - p.a);
  const areaP = p => (p.wa + p.wb) * (p.b - p.a) / 2;
  const momento = p => simpson(h => h * ancho(p)(h), p.a, p.b, 2);   // ∫ h w(h) dh, exacta
  // Agua: un rectángulo claro con su superficie; y una regla de profundidad (0 arriba) a la izquierda.
  const agua = (K, x0, x1, ys, yb) => K.r(x0, ys, x1 - x0, yb - ys, 'fh', 0) + K.l(x0, ys, x1, ys, 'la gr');
  const regla = (K, x, Y, d0, d1, paso = 1, u = 'm') => {
    let h = K.l(x, Y(d0), x, Y(d1), 'lm');
    for (let d = d0; d <= d1 + 1e-9; d += paso) h += K.l(x - 3, Y(d), x + 3, Y(d), 'lm') + K.t(x - 6, Y(d) + 4, `${N(d)}${d === d0 ? ` ${u}` : ''}`, 's tm', 'end');
    return h;
  };
  const marca = (bien, s) => `s ${bien ? 'to' : 'tf'}`;

  // ------------------------------------------------------------------------------- la presión crece con la profundidad: P = ρgh
  // Un sensor se arrastra dentro de un tanque; la profundidad se lee en la regla (desde la superficie). Hay que dejarlo donde la
  // presión del líquido es P. Al comprobar se pinta la columna de líquido que pesa encima y sale la lectura.
  //   params { liq, rg (ρg en kN/m³), P (kPa), H (hondo del tanque), sol, ini, ok }
  const Y1 = p => d => 44 + d * 184 / p.H;
  XG.figura('presion-profundidad', {
    ini: p => ({ h: p.ini }),
    manijas: p => { const Y = Y1(p); return [{ k: 'h', min: 0, max: p.H, paso: 0.5, en: v => [180, Y(v.h)], de: (x, y) => (y - 44) * p.H / 184 }]; },
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = \\tfrac{P}{\\rho g} = \\tfrac{${p.P}}{${p.rg}} = ${p.sol}$ m bajo la superficie`,
    alto: () => 250, pie: 'Arrastra el sensor: la regla mide la profundidad.',
    dib(v, K, p, f) {
      const Y = Y1(p), P = p.rg * v.h, bien = v.h === p.sol;
      let h = K.t(8, 16, `${p.liq}: ρg = ${N(p.rg)} kN/m³`, 's ta', 'start') + K.t(332, 16, `meta: P = ${N(p.P)} kPa`, 's ta', 'end')
        + agua(K, 110, 250, Y(0), Y(p.H)) + K.l(110, Y(0) - 14, 110, Y(p.H), 'lm gr') + K.l(250, Y(0) - 14, 250, Y(p.H), 'lm gr') + K.l(110, Y(p.H), 250, Y(p.H), 'lm gr')
        + regla(K, 92, Y, 0, p.H) + K.t(256, Y(0) - 4, 'superficie', 's tm', 'start') + K.t(256, Y(p.H) - 4, 'fondo', 's tm', 'start')
        + K.l(180, Y(0), 180, Y(v.h), 'lm d') + K.t(206, Y(v.h) + 4, `h = ${N(v.h)} m`, 's tm', 'start');
      h += K.f(f, K.r(168, Y(0), 24, Y(v.h) - Y(0), 'fa', 0)
        + K.t(332, 36, `P = ${N(p.rg)} · ${N(v.h)} = ${N(P)} kPa ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$h = ${T(v.h)}$ m: $P = \\rho g\\,h = ${p.rg} \\cdot ${T(v.h)} = ${T(p.rg * v.h)}$ kPa`,
    aviso: (v, p) => {
      if (v.h === p.H - p.sol) return 'Contaste la profundidad desde el fondo. La presión la hace el líquido que hay encima: h se mide desde la superficie hacia abajo.';
      if (p.rg !== 10 && ok2(v.h, p.P / 10)) return `Con ${N(v.h)} m tendrías ${N(p.P)} kPa en agua (ρg = 10), pero el líquido es ${p.liq}, con ρg = ${N(p.rg)}: ${p.rg < 10 ? 'pesa menos y hay que bajar más' : 'pesa más y hay que bajar menos'}.`;
      const P = p.rg * v.h;
      return `A ${N(v.h)} m la presión es ${N(p.rg)} · ${N(v.h)} = ${N(P)} kPa: ${P < p.P ? 'todavía falta bajar' : 'te pasaste'}. Despeja h de P = ρg·h.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- una franja horizontal: ρg·h·w(h) y dónde pesa más
  // Una placa triangular (base arriba, punta abajo) bajo el agua. Se arrastra una franja horizontal: toda ella está a la misma
  // profundidad h y tiene ancho w(h). Hay que dejarla donde soporta la mayor fuerza por metro de alto, ρg·h·w(h). Al comprobar
  // sale, a la derecha, el perfil de ρg·h·w para todas las profundidades.   params { a, b (profundidad de la base y la punta), B
  //   (ancho de la base), rg, sol, ini, tw (w(h) en TeX), ok }
  const Y2 = d => 40 + 44 * d;
  const w2 = p => h => p.B * (p.b - h) / (p.b - p.a);
  XG.figura('presion-franja', {
    ini: p => ({ h: p.ini }),
    manijas: p => [{ k: 'h', min: p.a, max: p.b, paso: 0.25, en: v => [214, Y2(v.h)], de: (x, y) => (y - 40) / 44 }],
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$\\rho g\\,h\\,w(h) = ${p.rg}\\,h \\cdot ${p.tw}$ es máxima en $h = ${p.sol}$ m`,
    alto: () => 250, pie: 'Arrastra la franja: toda ella está a la misma profundidad.',
    dib(v, K, p, f) {
      const W = w2(p), X = u => 128 + 26 * u, w = W(v.h), bien = v.h === p.sol, G = h => p.rg * h * W(h);
      let mx = 0; for (let i = 0; i <= 60; i++) mx = Math.max(mx, G(p.a + (p.b - p.a) * i / 60));
      const XB = q => 238 + 88 * q / mx;
      let h = agua(K, 36, 226, Y2(0), 236) + regla(K, 30, Y2, 0, 4)
        + K.p([[X(-p.B / 2), Y2(p.a)], [X(p.B / 2), Y2(p.a)], [X(0), Y2(p.b)]], 'fg')
        + K.r(X(-w / 2), Y2(v.h) - 4, X(w / 2) - X(-w / 2), 8, 'fo', 0) + K.l(X(w / 2), Y2(v.h), 214, Y2(v.h), 'lm d')
        + K.t(8, 16, 'Placa con la punta abajo', 's ta', 'start') + K.t(332, 16, `h = ${N(v.h)} m, w = ${N(w)} m`, 's tm', 'end');
      const perfil = []; for (let i = 0; i <= 60; i++) { const hh = p.a + (p.b - p.a) * i / 60; perfil.push([XB(G(hh)), Y2(hh)]); }
      h += K.f(f, K.l(238, Y2(p.a), 238, Y2(p.b), 'lm') + K.pl(perfil, 'la gr') + K.c(XB(G(v.h)), Y2(v.h), 4, bien ? 'fo' : 'ff')
        + K.t(332, 34, `ρg·h·w = ${N(G(v.h), 1)} kN/m ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$h = ${T(v.h)}$, $w = ${T(w2(p)(v.h))}$: $\\rho g\\,h\\,w = ${T(p.rg * v.h * w2(p)(v.h))}$ kN por metro de alto`,
    aviso: (v, p) => {
      if (v.h >= p.b - 0.5) return 'Abajo la presión es la mayor, pero la franja es tan angosta que casi no tiene área: soporta poco.';
      if (v.h <= p.a + 0.25) return 'Arriba la franja es la más ancha, pero ahí la presión es la menor: no es la que más soporta.';
      if (v.h === (p.a + p.b) / 2) return 'Es la mitad de la placa, pero no la franja que más soporta: compara el producto h·w un poco más arriba.';
      return `Ahí ρg·h·w vale ${N(p.rg * v.h * w2(p)(v.h), 1)} kN por metro. ${v.h < p.sol ? 'Más abajo' : 'Más arriba'} el producto h·w todavía crece.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ armar la integral: límites, profundidad y ancho
  // Una compuerta con forma de trapecio en la pared de un canal. Se arrastran a F = ρg ∫ □→□ (□)(□) dh los límites (las
  // profundidades de sus bordes), la profundidad de la franja y su ancho. Al comprobar se pinta una franja y sale la fuerza.
  //   params { a, b, wa, wb, rg, metas, fichas, trampas, mira: [4], tF (fuerza en texto), tw, ok }
  const Y3 = d => 26 + 34 * d;
  XG.rotula('presion-arma', {
    slots: () => [{ x: 70, y: 206, w: 46, h: 30 }, { x: 70, y: 168, w: 46, h: 30 }, { x: 150, y: 187, w: 70, h: 36 }, { x: 250, y: 187, w: 82, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 228,
    texto: p => `$F = ${p.rg} \\int_{${p.a}}^{${p.b}} h\\,(${p.tw})\\,dh = ${p.tF}$ kN`,
    fondo(K, p, f) {
      const W = h => p.wa + (p.wb - p.wa) * (h - p.a) / (p.b - p.a), X = u => 200 + 22 * u;
      let h = agua(K, 40, 320, Y3(0), Y3(3.6)) + regla(K, 34, Y3, 0, 3)
        + K.p([[X(-p.wa / 2), Y3(p.a)], [X(p.wa / 2), Y3(p.a)], [X(p.wb / 2), Y3(p.b)], [X(-p.wb / 2), Y3(p.b)]], 'fg')
        + K.t(X(p.wa / 2) + 6, Y3(p.a) + 4, `${N(p.wa)} m`, 's tm', 'start') + K.t(X(p.wb / 2) + 6, Y3(p.b) + 4, `${N(p.wb)} m`, 's tm', 'start')
        + K.t(332, 16, `ρg = ${N(p.rg)} kN/m³`, 's ta', 'end');
      h += K.t(8, 192, `${p.rg}`, 'ta', 'start') + K.t(32, 196, '∫', 'ta') + K.t(110, 192, '(', 'ta') + K.t(193, 192, ')(', 'ta') + K.t(296, 192, ') dh', 'ta', 'start');
      const m = (p.a + p.b) / 2;
      return h + K.f(f, K.r(X(-W(m) / 2), Y3(m) - 4, 22 * W(m), 8, 'fo', 0) + K.l(X(W(m) / 2) + 2, Y3(m), 300, Y3(m), 'lm d')
        + K.t(332, Y3(m) - 6, 'h desde arriba', 's to', 'end') + K.t(332, 140, `F = ${p.fF} kN`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------- la profundidad del centro: F = ρg·h̄·A, no la de un borde
  // Una placa de ancho lineal bajo el agua. Se arrastra una línea de profundidad h: ¿con cuál, multiplicando ρg·h·A, sale la fuerza
  // de verdad F = ∫ ρg·h·w dh? Al comprobar salen las dos cuentas y el centro de la placa.
  //   params { a, b, wa, wb, rg, sol, ini, mx (fondo de la regla), forma, ok }
  const Y4 = d => 36 + 38 * d;
  XG.figura('presion-centro', {
    ini: p => ({ h: p.ini }),
    manijas: p => [{ k: 'h', min: 0, max: p.mx, paso: 0.25, en: v => [300, Y4(v.h)], de: (x, y) => (y - 36) / 38 }],
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$\\bar h = \\tfrac{1}{A}\\int_{${p.a}}^{${p.b}} h\\,w(h)\\,dh = \\tfrac{${T(momento(p))}}{${T(areaP(p))}} = ${p.sol}$ m, y $F = \\rho g\\,\\bar h\\,A = ${T(p.rg * momento(p))}$ kN`,
    alto: () => 250, pie: 'Arrastra la línea a la profundidad que, por el área, da la fuerza.',
    dib(v, K, p, f) {
      const X = u => 150 + 30 * u, A = areaP(p), F = p.rg * momento(p), Fh = p.rg * v.h * A, bien = v.h === p.sol;
      let h = agua(K, 40, 316, Y4(0), Y4(p.mx)) + regla(K, 34, Y4, 0, p.mx)
        + K.p([[X(-p.wa / 2), Y4(p.a)], [X(p.wa / 2), Y4(p.a)], [X(p.wb / 2), Y4(p.b)], [X(-p.wb / 2), Y4(p.b)]], 'fg')
        + K.l(40, Y4(v.h), 316, Y4(v.h), 'lo gr d') + K.t(276, Y4(v.h) - 6, `h = ${N(v.h)}`, 's to', 'end')
        + K.t(8, 16, `${p.forma}: A = ${N(A)} m²`, 's ta', 'start') + K.t(332, 16, '¿ρg·h·A = F?', 's tm', 'end');
      h += K.f(f, K.c(X(0), Y4(momento(p) / A), 5, 'fo') + K.t(X(0) - 8, Y4(momento(p) / A) + 4, 'centro', 's to', 'end')
        + K.t(332, 34, `F = ${N(F, 1)} kN; ρg·h·A = ${N(Fh, 1)} kN ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$\\rho g\\,h\\,A = ${p.rg} \\cdot ${T(v.h)} \\cdot ${T(areaP(p))} = ${T(p.rg * v.h * areaP(p))}$ kN; la fuerza es $${T(p.rg * momento(p))}$ kN`,
    aviso: (v, p) => {
      const A = areaP(p), F = p.rg * momento(p), Fh = p.rg * v.h * A, mid = (p.a + p.b) / 2;
      if (v.h === mid && mid !== p.sol) return 'Esa es la mitad de la altura de la placa, pero no su centro: donde la placa es más ancha hay más área y el centro se corre hacia allá.';
      if (v.h === p.a) return `Esa es la profundidad del borde de arriba: ahí la presión es la menor y ρg·h·A = ${N(Fh, 1)} kN se queda corta.`;
      if (v.h === p.b) return `Esa es la profundidad del borde de abajo: ahí la presión es la mayor y ρg·h·A = ${N(Fh, 1)} kN se pasa.`;
      return `Con h = ${N(v.h)} m sale ρg·h·A = ${N(Fh, 1)} kN, ${Fh < F ? 'menos' : 'más'} que la fuerza de verdad. Busca la profundidad del centro de la placa.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ la represa: la fuerza crece con el cuadrado de la altura
  // Un muro rectangular de ancho W contiene agua hasta la altura H. Se da la fuerza con H₀ y se pide subir el nivel hasta otra
  // fuerza. La cuña de presión crece con H y su área también. Al comprobar sale F(H) = ρg·W·H²/2.
  //   params { W, rg, H0, F (meta), sol, lin (el error de pensar que crece en línea recta), max, ini, ok }
  const Z5 = z => 226 - 23 * z;
  const F5 = (p, H) => p.rg * p.W * H * H / 2;
  XG.figura('presion-represa', {
    ini: p => ({ H: p.ini }),
    manijas: p => [{ k: 'H', min: 0.5, max: p.max, paso: 0.5, en: v => [130, Z5(v.H)], de: (x, y) => (226 - y) / 23 }],
    ok: (v, p) => v.H === p.sol,
    sol: p => ({ H: p.sol }),
    texto: p => `$F(H) = \\int_0^H ${p.rg}\\,h \\cdot ${p.W}\\,dh = ${T(p.rg * p.W / 2)}H^2$, y $${T(p.rg * p.W / 2)}H^2 = ${p.F}$ da $H = ${p.sol}$ m`,
    alto: () => 250, pie: 'Arrastra la superficie del agua.',
    dib(v, K, p, f) {
      const bien = v.H === p.sol, F = F5(p, v.H);
      let h = agua(K, 40, 236, Z5(v.H), Z5(0)) + K.r(236, Z5(p.max + 0.6), 14, Z5(0) - Z5(p.max + 0.6), 'fg', 0) + K.l(30, Z5(0), 300, Z5(0), 'lm gr')
        + K.p([[236, Z5(v.H)], [236, Z5(0)], [236 - 9 * v.H, Z5(0)]], 'fa');
      for (let z = 0; z <= p.max + 1e-9; z += 1) h += K.l(256, Z5(z), 262, Z5(z), 'lm') + K.t(266, Z5(z) + 4, `${z}${z === 0 ? ' m' : ''}`, 's tm', 'start');
      h += K.l(40, Z5(p.H0), 236, Z5(p.H0), 'lm d') + K.t(44, Z5(p.H0) - 5, `con ${N(p.H0)} m: ${N(F5(p, p.H0))} kN`, 's tm', 'start')
        + K.t(8, 16, `muro de ${N(p.W)} m de ancho`, 's ta', 'start') + K.t(332, 16, `meta: F = ${N(p.F)} kN`, 's ta', 'end')
        + K.t(152, Z5(v.H) - 8, `H = ${N(v.H)} m`, 's tm', 'start');
      h += K.f(f, K.ar(236 - 3 * v.H - 30, Z5(v.H / 3), 234, Z5(v.H / 3), 'lo gr')
        + K.t(332, 34, `F = ${N(p.rg * p.W / 2)} · ${N(v.H)}² = ${N(F)} kN ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$H = ${T(v.H)}$ m: $F = ${T(p.rg * p.W / 2)} \\cdot ${T(v.H)}^2 = ${T(F5(p, v.H))}$ kN`,
    aviso: (v, p) => {
      if (v.H === p.lin) return 'Subiste la altura en la misma proporción que la fuerza, pero al subir el agua crece la presión y también el área mojada: la fuerza crece con el cuadrado de H.';
      const F = F5(p, v.H);
      return `Con H = ${N(v.H)} m la fuerza es ${N(F)} kN: ${F < p.F ? 'falta' : 'sobra'}. Recuerda que F crece con H².`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- la ventana que baja: la fuerza va con el centro
  // Una ventana cuadrada de lado L en la pared de un acuario. Se arrastra hacia abajo (su borde de arriba a la profundidad d) hasta
  // que la fuerza sea k veces la que tiene con el borde en la superficie. Al comprobar sale F = ρg·(d + L/2)·L².
  //   params { L, rg, k, sol, trap (el error de multiplicar la profundidad del borde de abajo), max, ini, ok }
  const Y6 = d => 40 + 26 * d;
  const F6 = (p, d) => p.rg * p.L * p.L * (d + p.L / 2);
  XG.figura('presion-ventana', {
    ini: p => ({ d: p.ini }),
    manijas: p => [{ k: 'd', min: 0, max: p.max, paso: 0.5, en: v => [170, Y6(v.d + p.L / 2)], de: (x, y) => (y - 40) / 26 - p.L / 2 }],
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => `$F(d) = ${p.rg} \\cdot ${p.L * p.L} \\cdot (d + ${T(p.L / 2)}) = ${T(p.k * F6(p, 0))}$ da $d = ${p.sol}$ m`,
    alto: () => 250, pie: 'Arrastra la ventana hacia abajo.',
    dib(v, K, p, f) {
      const s = 26 * p.L, F = F6(p, v.d), meta = p.k * F6(p, 0), bien = v.d === p.sol;
      let h = agua(K, 40, 310, Y6(0), Y6(p.max + p.L + 0.4)) + regla(K, 34, Y6, 0, p.max + p.L)
        + K.r(170 - s / 2, Y6(v.d), s, s, 'fg', 2) + K.l(170 + s / 2 + 4, Y6(v.d), 300, Y6(v.d), 'lm d')
        + K.t(304, Y6(v.d) + 4, `d = ${N(v.d)}`, 's tm', 'end')
        + K.t(8, 16, `con el borde en la superficie: ${N(F6(p, 0))} kN`, 's tm', 'start') + K.t(332, 16, `meta: ${N(meta)} kN`, 's ta', 'end');
      h += K.f(f, K.c(170, Y6(v.d + p.L / 2), 4, 'fo') + K.t(170 + s / 2 + 6, Y6(v.d + p.L / 2) + 4, `centro a ${N(v.d + p.L / 2)} m`, 's to', 'start')
        + K.t(332, 34, `F = ${N(p.rg)} · ${N(v.d + p.L / 2)} · ${N(p.L * p.L)} = ${N(F)} kN ${bien ? '✓' : '✗'}`, marca(bien), 'end'));
      return h;
    },
    lee: (v, p) => `$d = ${T(v.d)}$ m: centro a $${T(v.d + p.L / 2)}$ m y $F = ${T(F6(p, v.d))}$ kN`,
    aviso: (v, p) => {
      if (v.d === p.trap) return `Multiplicaste la profundidad del borde de abajo (de ${N(p.L)} a ${N(p.k * p.L)} m). La fuerza va con la profundidad del centro de la ventana, no con la de un borde.`;
      const F = F6(p, v.d), meta = p.k * F6(p, 0);
      return `Con el borde a ${N(v.d)} m el centro queda a ${N(v.d + p.L / 2)} m y F = ${N(F)} kN: ${F < meta ? 'falta bajar' : 'te pasaste'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- en movimiento: la compuerta que se abre sola con cierta fuerza
  // Un embalse con una compuerta en el muro (de z₀ a z₁ sobre el fondo, ancho lineal de w₀ a w₁). Se fija la altura del agua y al
  // soltar el agua sube: la fuerza sobre la compuerta crece y, si llega al límite, la compuerta se abre.
  //   tiro { q, F (límite en kN), z0, z1, w0, w1, otras: { altura: aviso }, cuenta }   params { rg, tiros }
  const ZT = z => 214 - 24 * z;
  const fuerza = (t, rg, H) => {
    const w = z => t.w0 + (t.w1 - t.w0) * (z - t.z0) / (t.z1 - t.z0), top = Math.min(t.z1, H);
    return rg * simpson(z => (H - z) * w(z), t.z0, top);
  };
  XG.tiros('presion-compuerta', {
    perilla: () => ({ et: 'altura del agua sobre el fondo', min: 0, max: 7, cara: v => v, lee: v => `${v} m` }),
    meta: (t, p) => { for (let H = 1; H <= 7; H++) if (Math.abs(fuerza(t, p.rg, H) - t.F) < 1e-6) return H; return -1; },
    alto: 236, ms: 2000, pie: 'Fija la altura del agua y suelta: el embalse se llena.',
    dib(t, v, K, p, f) {
      const s = v == null ? 0 : v * f, F = fuerza(t, p.rg, s), abre = v != null && F >= t.F - 1e-6;
      const X = u => 300 + 6 * u;
      let h = K.l(30, ZT(0), 262, ZT(0), 'lm gr') + K.l(250, ZT(7.4), 250, ZT(t.z1), 'lm gr') + K.l(250, ZT(t.z0), 250, ZT(0), 'lm gr')
        + (s > 0 ? agua(K, 36, 250, ZT(s), ZT(0)) : '');
      for (let z = 1; z <= 7; z++) h += K.l(30, ZT(z), 36, ZT(z), 'lm') + K.t(26, ZT(z) + 4, `${z}`, 's tm', 'end');
      const L = 24 * (t.z1 - t.z0);
      h += abre ? K.l(250, ZT(t.z1), 250 + L * 0.7, ZT(t.z1) + L * 0.7, 'lf gr') + K.ar(250, ZT((t.z0 + Math.min(s, t.z1)) / 2), 290, ZT(t.z0) + 4, 'la')
        : K.l(250, ZT(t.z1), 250, ZT(t.z0), 'lo gr');
      // la compuerta vista de frente, a la derecha
      h += K.p([[X(-t.w0 / 2 * 4), ZT(t.z0)], [X(t.w0 / 2 * 4), ZT(t.z0)], [X(t.w1 / 2 * 4), ZT(t.z1)], [X(-t.w1 / 2 * 4), ZT(t.z1)]], 'fg')
        + K.t(300, ZT(t.z1) - 8, 'de frente', 's tm');
      h += K.t(8, 16, `se abre con ${N(t.F)} kN`, 's ta', 'start');
      if (v == null) return h;
      return h + K.t(8, 228, `agua a ${N(s, 1)} m: F = ${N(F, 1)} kN`, 's tm', 'start')
        + (f >= 1 ? K.t(332, 228, abre ? (Math.abs(F - t.F) < 1e-6 ? 'se abre justo al llegar' : 'se abrió antes') : 'sigue cerrada', 's tm', 'end') : '');
    },
    falla: (t, v, p) => {
      if (t.otras?.[v]) return t.otras[v];
      const F = fuerza(t, p.rg, v);
      return F < t.F ? `Con el agua a ${v} m la fuerza es ${N(F, 1)} kN: no alcanza los ${N(t.F)} kN.` : `Con el agua a ${v} m la fuerza ya es ${N(F, 1)} kN: la compuerta se abrió antes de que el agua llegara ahí.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-28.js
// Cálculo Integral · juegos de la lección int-28 «Centro de masa y Pappus» (spec 2026-12-07-curso-calculo-integral). Un balancín
// se equilibra en el promedio pesado x̄ = Σ mᵢxᵢ / Σ mᵢ; una lámina homogénea se parte en franjas que pesan f·dx, con centro en
// (x, f/2): x̄ = (1/A) ∫ x f dx y ȳ = (1/A) ∫ ½ f² dx; la simetría y las piezas ahorran cuentas; y Pappus: al girar una región, el
// volumen es el área por la distancia que recorre su centroide, V = A · 2πd. Armazones de figura-kit.js (XG.figura, XG.rotula,
// XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  // Polinomios por sus coeficientes [c₀, c₁, …]: valor, producto e integral exacta de a a b.
  const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
  const mul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((u, i) => b.forEach((w, j) => { r[i + j] += u * w; })); return r; };
  const integ = (c, a, b) => c.reduce((s, k, i) => s + k * (b ** (i + 1) - a ** (i + 1)) / (i + 1), 0);
  // Área, momentos y centroide de la región bajo y = f(x) (coeficientes) de a a b.
  const lamina = (f, a, b) => {
    const A = integ(f, a, b), My = integ(mul([0, 1], f), a, b), Mx = integ(mul(f, f), a, b) / 2;
    return { A, My, Mx, xb: My / A, yb: Mx / A };
  };
  const sub = s => `<tspan baseline-shift="sub" style="font-size:10px">${s}</tspan>`;
  // Gira puntos [x, y] alrededor de (cx, cy) un ángulo th (radianes; positivo = a favor del reloj en la pantalla).
  const gira = (pts, cx, cy, th) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(th) - (y - cy) * Math.sin(th), cy + (x - cx) * Math.sin(th) + (y - cy) * Math.cos(th)]);
  const elipse = (cx, cy, rx, ry, n = 48) => Array.from({ length: n + 1 }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]);
  const marca = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------------------- el balancín: masas sobre una regla
  // Una regla de largo L con pesas; mientras se responde descansa sobre dos calzas. Se arrastra el apoyo; al comprobar se quitan
  // las calzas y la regla gira hacia el lado cuyo momento gana (o se queda quieta si el apoyo está en x̄).
  //   params { L, m: [[x, masa], …], ini, sol, prom (promedio de las posiciones sin pesar), promedio (aviso), ok }
  const YB = 104;
  const balance = p => { const M = p.m.reduce((s, [, m]) => s + m, 0), My = p.m.reduce((s, [x, m]) => s + m * x, 0); return { M, My, xb: My / M }; };
  XG.figura('centroide-balancin', {
    ini: p => ({ p: p.ini }),
    manijas: p => { const X = x => 30 + x * 280 / p.L; return [{ k: 'p', min: 0, max: p.L, paso: 0.5, rot: () => '▲', en: v => [X(v.p), 140], de: x => (x - 30) * p.L / 280 }]; },
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => { const b = balance(p); return `$\\bar x = \\dfrac{\\sum m_i x_i}{\\sum m_i} = \\dfrac{${T(b.My)}}{${T(b.M)}} = ${T(b.xb)}$`; },
    alto: () => 200, pie: 'Arrastra el apoyo bajo la regla.',
    dib(v, K, p, f) {
      const X = x => 30 + x * 280 / p.L, b = balance(p), tau = p.m.reduce((s, [x, m]) => s + m * (x - v.p), 0);
      const th = f * Math.max(-1, Math.min(1, tau / (b.M * p.L * 0.12))) * 14 * Math.PI / 180, cx = X(v.p), bien = v.p === p.sol;
      let h = K.l(X(0), 176, X(p.L), 176, 'lm');
      for (let k = 0; k <= p.L; k++) h += K.l(X(k), 172, X(k), 180, 'lm') + K.t(X(k), 194, N(k), 's tm');
      h += K.f(1 - f, K.r(X(0) - 2, 108, 12, 68, 'fn', 1) + K.r(X(p.L) - 10, 108, 12, 68, 'fn', 1));
      h += K.p([[cx, YB + 4], [cx - 14, 150], [cx + 14, 150]], 'fg');
      h += K.p(gira([[X(0) - 6, YB - 4], [X(p.L) + 6, YB - 4], [X(p.L) + 6, YB + 4], [X(0) - 6, YB + 4]], cx, YB, th), 'fk');
      for (const [x, m] of p.m) {
        const w = 12 + 4 * m, alto = 10 + 3 * m, q = gira([[X(x) - w / 2, YB - 4 - alto], [X(x) + w / 2, YB - 4 - alto], [X(x) + w / 2, YB - 4], [X(x) - w / 2, YB - 4]], cx, YB, th);
        const [tx, ty] = gira([[X(x), YB - 10 - alto]], cx, YB, th)[0];
        h += K.p(q, 'fa') + K.t(tx, ty, `${N(m)} kg`, 's ta');
      }
      return h + K.f(f, K.c(X(b.xb), 176, 5, 'fo') + marca(K, bien, `Σm·x / Σm = ${N(b.My)}/${N(b.M)} = ${N(b.xb)}`)
        + K.t(8, 16, Math.abs(tau) < 1e-9 ? 'en equilibrio' : `se va a la ${tau > 0 ? 'derecha' : 'izquierda'}`, 's tm', 'start'));
    },
    lee: (v, p) => { const b = balance(p); return `$\\bar x = \\dfrac{${p.m.map(([x, m]) => `${m}\\cdot ${x}`).join(' + ')}}{${T(b.M)}} = ${T(b.xb)}$; tu apoyo: $${T(v.p)}$`; },
    aviso: (v, p) => {
      if (v.p === p.prom) return p.promedio;
      const tau = p.m.reduce((s, [x, m]) => s + m * (x - v.p), 0);
      return tau > 0 ? `Con el apoyo en ${N(v.p)} la regla cae a la derecha: los momentos de ese lado pesan más. Corre el apoyo hacia allá.`
        : `Con el apoyo en ${N(v.p)} la regla cae a la izquierda: los momentos de ese lado pesan más. Corre el apoyo hacia allá.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- armar los momentos de una lámina: x f y ½ f²
  // La región bajo y = f(x) con una franja marcada (su centro en (x, f/2)). Se arrastran los integrandos de Mᵧ y Mₓ y el valor del
  // área. Al comprobar aparece el centroide.   params { f, a, b, B, ef, xs, metas: [Mᵧ, Mₓ, A], fichas, trampas, mira: [3], ok }
  const CA = { x: 34, y: 10, w: 190, h: 120 };
  XG.rotula('centroide-arma-formulas', {
    slots: () => [{ x: 150, y: 168, w: 100, h: 32 }, { x: 150, y: 214, w: 100, h: 32 }, { x: 294, y: 168, w: 68, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => { const L = lamina(p.f, p.a, p.b); return `$M_y = \\int_{${p.a}}^{${p.b}} ${p.tMy}\\,dx = ${T(L.My)}$, $M_x = \\int_{${p.a}}^{${p.b}} ${p.tMx}\\,dx = ${T(L.Mx)}$, $A = ${T(L.A)}$: $(\\bar x, \\bar y) = (${T(L.xb)}, ${T(L.yb)})$`; },
    fondo(K, p, f) {
      const P = INTK.plano(p.B, CA), F = pol(p.f), L = lamina(p.f, p.a, p.b), w = (p.b - p.a) / 12;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + INTK.area(K, P, F, p.a, p.b, 'fn') + INTK.curva(K, P, F, 'la gr', p.a, p.b)
        + K.r(P.X(p.xs - w / 2), P.Y(F(p.xs)), P.X(p.xs + w / 2) - P.X(p.xs - w / 2), P.Y(0) - P.Y(F(p.xs)), 'fa', 0)
        + K.c(P.X(p.xs), P.Y(F(p.xs) / 2), 4, 'fo') + K.t(P.X(p.xs) - 8, P.Y(F(p.xs) / 2) + 4, '(x, f/2)', 's to', 'end')
        + K.t(P.X(p.b) - 4, P.Y(F(p.b)) + 2, p.ef, 's ta', 'end');
      h += K.t(236, 34, 'franja:', 's tm', 'start') + K.t(236, 52, 'masa f·dx', 's tm', 'start') + K.t(236, 70, 'centro (x, f/2)', 's tm', 'start');
      h += K.t(8, 174, `M${sub('y')} = ∫`, 'ta', 'start') + K.t(204, 174, 'dx', 'ta', 'start') + K.t(236, 174, 'A =', 'ta', 'start')
        + K.t(8, 220, `M${sub('x')} = ∫`, 'ta', 'start') + K.t(204, 220, 'dx', 'ta', 'start')
        + K.t(236, 208, `x̄ = M${sub('y')}/A`, 's tm', 'start') + K.t(236, 226, `ȳ = M${sub('x')}/A`, 's tm', 'start');
      return h + K.f(f, K.c(P.X(L.xb), P.Y(L.yb), 6, 'fo') + K.l(P.X(L.xb), P.Y(0), P.X(L.xb), P.Y(L.yb), 'lo d')
        + K.t(236, 100, `x̄ = ${N(L.xb)}`, 's to', 'start') + K.t(236, 118, `ȳ = ${N(L.yb)}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- el punto donde se sostiene una lámina (x̄, ȳ)
  // La región bajo y = f(x) de a a b. Se arrastra un punto a cualquier lugar; al comprobar aparecen x̄ y ȳ con sus cuentas.
  //   params { f, a, b, ef, B, px, py, ymax, ini: [x, y], sol: [x̄, ȳ], doble, medio, mitad, mira, ok }
  const CL = { x: 40, y: 24, w: 270, h: 200 };
  XG.figura('centroide-lamina-punto', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => { const P = INTK.plano(p.B, CL); return [{ k: ['x', 'y'], min: [p.a, 0], max: [p.b, p.ymax], paso: [p.px, p.py], en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => v.x === p.sol[0] && v.y === p.sol[1],
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => { const L = lamina(p.f, p.a, p.b); return `$A = ${T(L.A)}$, $\\bar x = \\tfrac{1}{A}\\int x\\,f\\,dx = ${T(L.xb)}$, $\\bar y = \\tfrac{1}{A}\\int \\tfrac12 f^2\\,dx = ${T(L.yb)}$`; },
    alto: () => 250, pie: 'Arrastra el punto adonde la lámina se sostendría en un dedo.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, CL), F = pol(p.f), L = lamina(p.f, p.a, p.b), bien = v.x === p.sol[0] && v.y === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 0.5, dy: 1, rejilla: true }) + INTK.area(K, P, F, p.a, p.b, 'fa') + INTK.curva(K, P, F, 'la gr', p.a, p.b)
        + K.t(8, 16, p.ef, 's ta', 'start');
      return h + K.f(f, K.l(P.X(L.xb), P.Y(P.y0), P.X(L.xb), P.Y(P.y1), 'lo d') + K.l(P.X(P.x0), P.Y(L.yb), P.X(P.x1), P.Y(L.yb), 'lo d')
        + K.c(P.X(L.xb), P.Y(L.yb), 6, 'fo') + K.c(P.X(v.x), P.Y(v.y), 4, bien ? 'fo' : 'ff')
        + marca(K, bien, `x̄ = ${N(L.My)}/${N(L.A)} = ${N(L.xb)}`) + K.t(332, 32, `ȳ = ${N(L.Mx)}/${N(L.A)} = ${N(L.yb)}`, 's to', 'end'));
    },
    lee: (v, p) => { const L = lamina(p.f, p.a, p.b); return `Tu punto: $(${T(v.x)}, ${T(v.y)})$; el centroide: $\\left(\\tfrac{${T(L.My)}}{${T(L.A)}}, \\tfrac{${T(L.Mx)}}{${T(L.A)}}\\right) = (${T(L.xb)}, ${T(L.yb)})$`; },
    aviso: (v, p) => {
      if (v.y === 2 * p.sol[1]) return p.doble;
      if (v.x === (p.a + p.b) / 2) return p.medio;
      if (v.y === p.ymax / 2) return p.mitad;
      if (v.x === p.sol[0]) return 'x̄ está bien; ȳ no: cada franja tiene su centro a media altura, f/2, y pesa f·dx.';
      if (v.y === p.sol[1]) return 'ȳ está bien; x̄ no: cada franja pesa f·dx y su brazo es x. Divide el momento por el área.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- una figura hecha de piezas rectangulares
  // Se arrastra el punto de equilibrio; al comprobar cada pieza se vuelve una pesa en su centro (con su área) y el centroide
  // queda sobre la recta que las une.   params { piezas: [[x0, x1, y0, y1], …], B, mx, my, ini, sol, simetria, ys: { y: aviso },
  //   bajo, alto, ok }
  const CP = { x: 40, y: 26, w: 260, h: 200 };
  const juntas = p => {
    const ps = p.piezas.map(([a, b, c, d]) => ({ A: (b - a) * (d - c), x: (a + b) / 2, y: (c + d) / 2 })), A = ps.reduce((s, q) => s + q.A, 0);
    return { ps, A, x: ps.reduce((s, q) => s + q.A * q.x, 0) / A, y: ps.reduce((s, q) => s + q.A * q.y, 0) / A };
  };
  XG.figura('centroide-suma-piezas', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => { const P = INTK.plano(p.B, CP); return [{ k: ['x', 'y'], min: [0, 0], max: [p.mx, p.my], paso: 0.5, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => v.x === p.sol[0] && v.y === p.sol[1],
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => { const J = juntas(p); return `$\\bar y = \\dfrac{${J.ps.map(q => `${T(q.A)}\\cdot ${T(q.y)}`).join(' + ')}}{${T(J.A)}} = ${T(J.y)}$, $\\bar x = ${T(J.x)}$`; },
    alto: () => 250, pie: 'Arrastra el punto donde la placa se sostiene.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, CP), J = juntas(p), bien = v.x === p.sol[0] && v.y === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true });
      for (const [a, b, c, d] of p.piezas) h += K.r(P.X(a), P.Y(d), P.X(b) - P.X(a), P.Y(c) - P.Y(d), 'fa', 0);
      let g = J.ps.slice(1).map((q, i) => K.l(P.X(J.ps[i].x), P.Y(J.ps[i].y), P.X(q.x), P.Y(q.y), 'lo d')).join('');
      g += J.ps.map(q => K.c(P.X(q.x), P.Y(q.y), 4, 'fg') + K.t(P.X(q.x) + 8, P.Y(q.y) - 6, `A = ${N(q.A)}`, 's tg', 'start')).join('');
      g += K.c(P.X(J.x), P.Y(J.y), 6, 'fo') + K.c(P.X(v.x), P.Y(v.y), 4, bien ? 'fo' : 'ff')
        + marca(K, bien, `ȳ = ${J.ps.map(q => `${N(q.A)}·${N(q.y)}`).join(' + ')} / ${N(J.A)} = ${N(J.y)}`);
      return h + K.f(f, g);
    },
    lee: (v, p) => { const J = juntas(p); return `Tu punto: $(${T(v.x)}, ${T(v.y)})$; el centroide: $(${T(J.x)}, ${T(J.y)})$`; },
    aviso: (v, p) => (v.x !== p.sol[0] ? p.simetria : p.ys?.[String(v.y)] || (v.y < p.sol[1] ? p.bajo : p.alto)),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- Pappus: el disco que gira y forma una dona
  // Un disco de radio r a distancia d del eje (vertical). Al girar, su centro recorre una vuelta de largo 2πd y el volumen es
  // πr² · 2πd. Se arrastra el disco; al comprobar sale la dona y su volumen.   params { r, meta (en π²), mx, ini, sol, ok }
  const CD = { x: 20, y: 34, w: 300, h: 137 }, BD = { x0: -7, x1: 7, y0: -3.2, y1: 3.2 };
  const vol = (p, d) => 2 * p.r * p.r * d;   // el volumen en unidades de π²
  XG.figura('pappus-dona', {
    ini: p => ({ d: p.ini }),
    manijas: p => { const P = INTK.plano(BD, CD); return [{ k: 'd', min: p.r, max: p.mx, paso: 0.5, rot: () => 'd', en: v => [P.X(v.d), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => `$d = ${p.sol}$: $V = A \\cdot 2\\pi d = ${T(p.r * p.r)}\\pi \\cdot 2\\pi \\cdot ${p.sol} = ${T(p.meta)}\\pi^2$`,
    alto: () => 214, pie: 'Arrastra el disco: el eje es la recta punteada.',
    dib(v, K, p, f) {
      const P = INTK.plano(BD, CD), u = P.ux, bien = v.d === p.sol, ry = 0.24;
      let h = K.l(P.X(0), CD.y - 6, P.X(0), CD.y + CD.h + 6, 'lm d') + K.t(P.X(0) + 6, CD.y + CD.h + 4, 'eje', 's tm', 'start')
        + K.l(P.X(-6.8), P.Y(0), P.X(6.8), P.Y(0), 'ls')
        + K.pl(elipse(P.X(0), P.Y(0), v.d * u, v.d * u * ry), 'lo d')
        + K.c(P.X(-v.d), P.Y(0), p.r * u, 'fn') + K.c(P.X(v.d), P.Y(0), p.r * u, 'fa') + K.c(P.X(v.d), P.Y(0), 3, 'fo')
        + K.t(8, 16, `meta: V = ${N(p.meta)}π²`, 's ta', 'start') + K.t(8, 32, `área del disco: ${N(p.r * p.r)}π`, 's tm', 'start');
      const anillo = [v.d - p.r, v.d + p.r].map(R => K.pl(elipse(P.X(0), P.Y(0), R * u, R * u * ry), 'la')).join('')
        + K.pl(elipse(P.X(0), P.Y(-p.r), v.d * u, v.d * u * ry), 'lg') + K.pl(elipse(P.X(0), P.Y(p.r), v.d * u, v.d * u * ry), 'lg');
      return h + K.f(f, anillo + marca(K, bien, `V = ${N(p.r * p.r)}π · 2π·${N(v.d)} = ${N(vol(p, v.d))}π²`, 196));
    },
    lee: (v, p) => `$V = ${T(p.r * p.r)}\\pi \\cdot 2\\pi \\cdot ${T(v.d)} = ${T(vol(p, v.d))}\\pi^2$; la meta es $${T(p.meta)}\\pi^2$`,
    aviso: (v, p) => {
      if (v.d === p.sol - p.r) return 'Dejaste el borde de afuera del disco a la distancia buena, pero en Pappus cuenta el centroide: el centro del disco.';
      if (v.d === p.sol + p.r) return 'Dejaste el borde de adentro del disco a la distancia buena, pero en Pappus cuenta el centroide: el centro del disco.';
      if (v.d === 2 * p.sol) return 'Así A · π · d daría la meta, pero el centro da una vuelta entera: recorre 2πd, no πd.';
      return `Con d = ${N(v.d)} el volumen es ${N(vol(p, v.d))}π² y la meta es ${N(p.meta)}π²: ${vol(p, v.d) < p.meta ? 'aleja' : 'acerca'} el disco del eje.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- Pappus con fichas: área, centroide, recorrido y volumen
  // Un triángulo gira alrededor del eje y. Se arrastran A, x̄, la distancia 2πx̄ y el volumen. Al comprobar, el centroide recorre
  // su vuelta.   params { tri: [[x, y] ×3], B, metas: [A, x̄, 2πx̄, V], fichas, trampas, mira: [4], ok }
  const CT = { x: 20, y: 8, w: 300, h: 98 };
  XG.rotula('pappus-arma-volumen', {
    slots: () => [{ x: 84, y: 142, w: 64, h: 32 }, { x: 236, y: 142, w: 64, h: 32 }, { x: 150, y: 192, w: 70, h: 32 }, { x: 276, y: 192, w: 76, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$A = ${p.tex[0]}$, $\\bar x = ${p.tex[1]}$, recorre $2\\pi \\bar x = ${p.tex[2]}$: $V = ${p.tex[3]}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, CT), cx = p.tri.reduce((s, q) => s + q[0], 0) / 3, cy = p.tri.reduce((s, q) => s + q[1], 0) / 3;
      let h = K.l(P.X(0), CT.y - 4, P.X(0), CT.y + CT.h + 4, 'lm d') + K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm')
        + K.p(p.tri.map(([x, y]) => [P.X(-x), P.Y(y)]), 'fn') + K.p(p.tri.map(([x, y]) => [P.X(x), P.Y(y)]), 'fa')
        + p.tri.map(([x, y]) => K.t(P.X(x), P.Y(y) + (y ? -6 : 16), `(${N(x)}, ${N(y)})`, 's tm')).join('')
        + K.t(P.X(0) + 4, CT.y + 8, 'eje', 's tm', 'start');
      h += K.t(10, 148, 'A =', 'ta', 'start') + K.t(162, 148, 'x̄ =', 'ta', 'start') + K.t(8, 198, 'recorre 2πx̄ =', 's ta', 'start') + K.t(196, 198, 'V =', 'ta', 'start');
      return h + K.f(f, K.pl(elipse(P.X(0), P.Y(cy), cx * P.ux, cx * P.ux * 0.22), 'lo d') + K.c(P.X(cx), P.Y(cy), 5, 'fo'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: una varilla de densidad variable y su apoyo
  // La varilla es más gruesa donde es más densa. Se fija el apoyo y al soltar se quitan las calzas: la varilla gira hacia el lado
  // cuyo momento ∫ ρ(x)(x − apoyo) dx gana, o se queda quieta en x̄ = ∫ x ρ / ∫ ρ.
  //   tiro { q, et, rho (coeficientes), L, er (texto de ρ), medio (aviso del punto medio), cuenta }
  const YV = 92;
  const varilla = t => { const M = integ(t.rho, 0, t.L), My = integ(mul([0, 1], t.rho), 0, t.L); return { M, My, xb: My / M }; };
  XG.tiros('centroide-varilla-apoyo', {
    perilla: t => ({ et: t.et, min: 0, max: t.L, cara: v => v, lee: v => `${v} m` }),
    meta: t => Math.round(varilla(t).xb),
    alto: 200, ms: 2000, pie: 'Fija el apoyo y suelta: se quitan las calzas.',
    dib(t, v, K, p, f) {
      const X = x => 30 + x * 280 / t.L, R = pol(t.rho), V = varilla(t);
      let rmax = 0; for (let i = 0; i <= 40; i++) rmax = Math.max(rmax, R(t.L * i / 40));
      const g = x => 5 + 22 * R(x) / rmax;
      const puesto = v != null, tau = puesto ? V.M * (V.xb - v) : 0, fase = Math.max(0, Math.min(1, (f - 0.25) / 0.75));
      const th = puesto ? fase * Math.max(-1, Math.min(1, tau / (V.M * t.L * 0.1))) * 16 * Math.PI / 180 : 0, cx = puesto ? X(v) : X(t.L / 2);
      let h = K.t(8, 16, t.er, 's ta', 'start') + K.l(X(0), 176, X(t.L), 176, 'lm');
      for (let k = 0; k <= t.L; k++) h += K.l(X(k), 172, X(k), 180, 'lm') + K.t(X(k), 194, N(k), 's tm');
      h += K.f(puesto ? 1 - Math.min(1, f * 4) : 1, K.r(X(0) - 2, YV + g(0) / 2, 12, 150 - YV - g(0) / 2, 'fn', 1) + K.r(X(t.L) - 10, YV + g(t.L) / 2, 12, 150 - YV - g(t.L) / 2, 'fn', 1));
      if (puesto) h += K.p([[cx, YV + 14], [cx - 14, 150], [cx + 14, 150]], 'fg');
      const arriba = [], abajo = [];
      for (let i = 0; i <= 40; i++) { const x = t.L * i / 40; arriba.push([X(x), YV - g(x) / 2]); abajo.push([X(x), YV + g(x) / 2]); }
      h += K.p(gira([...arriba, ...abajo.reverse()], cx, YV, th), 'fa');
      if (!puesto) return h;
      const bien = v === Math.round(V.xb);
      return h + K.f(f, K.c(X(V.xb), 176, 5, 'fo'))
        + K.t(332, 16, f < 1 ? '' : Math.abs(tau) < 1e-9 ? 'en equilibrio ✓' : `cae a la ${tau > 0 ? 'derecha' : 'izquierda'} ✗`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v === t.L / 2) return t.medio;
      const V = varilla(t);
      return `Con el apoyo en ${v} m la varilla cae a la ${V.xb > v ? 'derecha' : 'izquierda'}: el momento de ese lado, ∫ ρ(x)(x − ${v}) dx, es mayor.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-29.js
// Cálculo Integral · juegos de la lección int-29 «Sucesiones y su límite» (spec 2026-12-07-curso-calculo-integral). Una sucesión es
// una lista de puntos (n, aₙ), no una curva; converge a L si para cada banda L ± ε hay un puesto N desde el cual ningún término sale;
// se calcula con las reglas de límites (dividir por la potencia mayor), pasando a f(x) para usar L'Hôpital, con rⁿ y con compresión;
// oscilar acotada no basta para converger. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las
// piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                              // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);                   // número para TeX
  const SUB = n => String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);      // subíndice: a₁₂
  // Los términos n1…n2 de la sucesión a como puntos (los que caen fuera del cuadro no se dibujan).
  const pts = (K, P, a, n1, n2, cls = 'fA', r = 3.4) => {
    let h = '';
    for (let n = n1; n <= n2; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) h += K.c(P.X(n), P.Y(y), r, typeof cls === 'function' ? cls(n, y) : cls); }
    return h;
  };
  const marca = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ----------------------------------------------------------------------------- la banda: el N desde el cual nadie sale
  // aₙ = L + cp/n si n es par y L + ci/n si es impar. Se pinta la banda L ± ε y se arrastra N por debajo del eje: desde N ningún
  // término puede salir de la banda. Al comprobar se marcan los que salen después de N.
  //   params { L, cp, ci, eps, nmax, y0, y1, dy, ini, sol, et, ok }
  const CB = { x: 34, y: 38, w: 284, h: 166 };
  const banda = p => n => p.L + (n % 2 === 0 ? p.cp : p.ci) / n;
  const sale = (p, n) => Math.abs(banda(p)(n) - p.L) >= p.eps - 1e-12;
  const ultimoFuera = p => { for (let n = p.nmax; n >= 1; n--) if (sale(p, n)) return n; return 0; };
  const primeroDentro = p => { for (let n = 1; n <= p.nmax; n++) if (!sale(p, n)) return n; return 0; };
  const PB = p => INTK.plano({ x0: 0, x1: p.nmax + 0.6, y0: p.y0, y1: p.y1 }, CB);
  XG.figura('limsuc-banda', {
    ini: p => ({ N: p.ini }),
    manijas: p => { const P = PB(p); return [{ k: 'N', min: 1, max: p.nmax, paso: 1, rot: () => 'N', en: v => [P.X(v.N), CB.y + CB.h + 22], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => `$N = ${p.sol}$: desde $a_{${p.sol}}$ todos los términos quedan a menos de $${p.eps}$ de $${p.L}$; $a_{${ultimoFuera(p)}}$ es el último que sale`,
    alto: () => 252, pie: 'Arrastra N: desde ese puesto ningún término debe salir de la banda.',
    dib(v, K, p, f) {
      const P = PB(p), a = banda(p), bien = v.N === p.sol, arriba = P.Y(p.L + p.eps), abajo = P.Y(p.L - p.eps);
      let h = K.r(P.X(0), arriba, P.X(P.x1) - P.X(0), abajo - arriba, 'fa', 0)
        + INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' })
        + K.l(P.X(0), arriba, P.X(P.x1), arriba, 'lo d') + K.l(P.X(0), abajo, P.X(P.x1), abajo, 'lo d') + K.l(P.X(0), P.Y(p.L), P.X(P.x1), P.Y(p.L), 'lm d')
        + K.t(8, 14, p.et, 's ta', 'start') + K.t(8, 30, `banda: ${N(p.L)} ± ${N(p.eps)}`, 's to', 'start');
      h += K.l(P.X(v.N), CB.y, P.X(v.N), CB.y + CB.h, 'la gr d') + K.t(P.X(v.N) + (v.N > p.nmax * 0.7 ? -5 : 5), CB.y + 10, `desde ${v.N}`, 's ta', v.N > p.nmax * 0.7 ? 'end' : 'start');
      h += pts(K, P, a, 1, p.nmax);
      const malos = [];
      for (let n = v.N; n <= p.nmax; n++) if (sale(p, n)) malos.push(n);
      return h + K.f(f, malos.map(n => K.c(P.X(n), P.Y(a(n)), 5, 'ff')).join('')
        + marca(K, bien, bien ? `desde n = ${v.N} nadie sale` : malos.length ? `después de N sale a${SUB(malos.at(-1))}` : `desde antes ya nadie sale`, 30));
    },
    lee: (v, p) => `$N = ${v.N}$; el último término fuera de la banda es $a_{${ultimoFuera(p)}}$`,
    aviso: (v, p) => {
      if (v.N === primeroDentro(p) && v.N < p.sol) return `a${SUB(v.N)} es el primero que entra a la banda, pero después vuelven a salir términos: no basta con entrar una vez.`;
      if (v.N < p.sol) return 'Después de ese N todavía hay términos que se salen de la banda: corre N más a la derecha.';
      return 'Desde ese N nadie sale, pero desde un puesto anterior tampoco: busca el primero desde el cual ya ninguno sale.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- dividir por la potencia mayor: el coeficiente que fija el límite
  // aₙ = (p·n² + r₁n + r₀)/(q₂n² + q₁n + q₀). Se arrastra p por un riel; los puntos se mueven en vivo y la meta es una línea. Al
  // comprobar sale un término lejano y el límite p/q₂.   params { r, q (coeficientes), meta, sol, ini, pmax, y1, dy, et (con «p»),
  //   div (texto del cociente dividido), trampas: { p: aviso }, mira, ok }
  const CC = { x: 34, y: 34, w: 284, h: 150 }, RX = 40, RW = 260, RY = 214;
  const coc = (p, q, n) => (q * n * n + p.r[1] * n + p.r[0]) / (p.q[2] * n * n + p.q[1] * n + p.q[0]);
  XG.figura('limsuc-coeficiente', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: 0, max: p.pmax, paso: 1, rot: v => String(v.p), en: v => [RX + v.p * RW / p.pmax, RY], de: x => (x - RX) * p.pmax / RW }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: al dividir por $n^2$, $a_n \\to \\tfrac{${p.sol}}{${p.q[2]}} = ${p.meta}$`,
    alto: () => 244, pie: 'Arrastra p por el riel: los términos cambian en vivo.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: p.y1 }, CC), a = n => coc(p, v.p, n), L = v.p / p.q[2], bien = v.p === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' })
        + K.l(P.X(0), P.Y(p.meta), P.X(P.x1), P.Y(p.meta), 'lo gr d') + K.t(P.X(P.x1), P.Y(p.meta) - 5, `meta: ${N(p.meta)}`, 's to', 'end')
        + K.t(8, 14, p.et.replace('p', String(v.p)), 's ta', 'start') + pts(K, P, a, 1, 12);
      h += K.l(RX, RY, RX + RW, RY, 'lm');
      for (let k = 0; k <= p.pmax; k++) h += K.l(RX + k * RW / p.pmax, RY - 4, RX + k * RW / p.pmax, RY + 4, 'lm');
      h += K.t(RX, RY + 26, '0', 's tm') + K.t(RX + RW, RY + 26, String(p.pmax), 's tm') + K.t(8, RY + 4, 'p', 's tm', 'start');
      return h + K.f(f, (L <= p.y1 ? K.l(P.X(0), P.Y(L), P.X(P.x1), P.Y(L), 'la gr') : '')
        + K.t(332, CC.y + CC.h - 10, `${p.div.replace(/p/g, String(v.p))} → ${N(L)}`, 's ta', 'end')
        + marca(K, bien, `n = 1000: aₙ = ${N(a(1000), 3)}`, 30));
    },
    lee: (v, p) => `$p = ${v.p}$: $a_n \\to \\tfrac{${v.p}}{${p.q[2]}} = ${T(v.p / p.q[2])}$; la meta es $${p.meta}$`,
    aviso: (v, p) => p.trampas?.[String(v.p)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- pasar a x: L'Hôpital con la función, no con la sucesión
  // Arriba los puntos de la sucesión; abajo se arma el cálculo: f(x) = □, L'Hôpital da lím □, y lím aₙ = □. Al comprobar se dibuja
  // la curva f(x) que pasa por los puntos y su nivel.   params { suc (clave de SUC), y1, dy, et, metas, fichas, L, tex, trampas,
  //   mira: [3], ok }
  const SUC = { nsen: n => n * Math.sin(1 / n), x2sen: n => n * n * (1 - Math.cos(1 / n)) };
  const CR = { x: 34, y: 30, w: 284, h: 92 };
  XG.rotula('limsuc-pasa-a-x', {
    slots: () => [{ x: 206, y: 150, w: 140, h: 34 }, { x: 206, y: 194, w: 140, h: 34 }, { x: 206, y: 238, w: 64, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 260,
    texto: p => p.tex,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: p.y1 }, CR), a = SUC[p.suc];
      let h = INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' }) + K.t(8, 14, p.et, 's ta', 'start') + pts(K, P, a, 1, 12);
      h += K.t(8, 155, 'f(x) =', 'ta', 'start') + K.t(8, 199, 'L’Hôpital: lím', 'ta', 'start') + K.t(8, 243, 'lím aₙ =', 'ta', 'start');
      return h + K.f(f, INTK.curva(K, P, a, 'lg gr', 0.4, 12.6) + K.l(P.X(0), P.Y(p.L), P.X(P.x1), P.Y(p.L), 'lo d')
        + K.t(P.X(P.x1), P.Y(p.L) - 5, `f(x) → ${N(p.L)}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- compresión: dos curvas que atrapan
  // aₙ = (m + sen n)/n. Se arrastran la cota de arriba c/n (manija en n = 1) y la de abajo b/n (manija en n = 2) hasta las que
  // salen de −1 ≤ sen n ≤ 1. Al comprobar, las dos cotas bajan a 0 y se marcan los términos que se escapan.
  //   params { m, y1, dy, mx, ini: [b, c], sol: [b, c], et, ok }
  const CS = { x: 34, y: 34, w: 284, h: 184 };
  const PS = p => INTK.plano({ x0: 0, x1: 12.6, y0: -0.3, y1: p.y1 }, CS);
  const atrapa = p => n => (p.m + Math.sin(n)) / n;
  const escapa = (p, v) => { const a = atrapa(p), out = []; for (let n = 1; n <= 12; n++) if (a(n) > v.c / n + 1e-12 || a(n) < v.b / n - 1e-12) out.push(n); return out; };
  XG.figura('limsuc-sandwich', {
    ini: p => ({ b: p.ini[0], c: p.ini[1] }),
    manijas: p => { const P = PS(p); return [
      { k: 'c', min: 0, max: p.mx, paso: 0.5, rot: () => 'c', en: v => [P.X(1), P.Y(v.c)], de: (x, y) => P.y(y) },
      { k: 'b', min: 0, max: p.mx, paso: 0.5, rot: () => 'b', en: v => [P.X(2), P.Y(v.b / 2)], de: (x, y) => 2 * P.y(y) }]; },
    ok: (v, p) => v.b === p.sol[0] && v.c === p.sol[1],
    sol: p => ({ b: p.sol[0], c: p.sol[1] }),
    texto: p => `$\\tfrac{${p.sol[0]}}{n} \\le a_n \\le \\tfrac{${p.sol[1]}}{n}$ y las dos cotas tienden a 0: $\\lim a_n = 0$`,
    alto: () => 250, pie: 'Arrastra c (arriba, en n = 1) y b (abajo, en n = 2).',
    dib(v, K, p, f) {
      const P = PS(p), a = atrapa(p), bien = v.b === p.sol[0] && v.c === p.sol[1], out = escapa(p, v);
      let h = INTK.area(K, P, x => v.c / x, 0.8, 12.6, 'fa', x => v.b / x) + INTK.ejes(K, P, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' })
        + INTK.curva(K, P, x => v.c / x, 'la gr', 0.6, 12.6) + INTK.curva(K, P, x => v.b / x, 'lg gr', 0.6, 12.6)
        + K.t(8, 14, p.et, 's ta', 'start') + K.t(8, 30, `${N(v.b)}/n ≤ aₙ ≤ ${N(v.c)}/n`, 's tm', 'start') + pts(K, P, a, 1, 12, 'fo');
      return h + K.f(f, out.map(n => K.c(P.X(n), P.Y(a(n)), 5.5, 'ff')).join('') + K.l(P.X(0), P.Y(0), P.X(P.x1), P.Y(0), 'la gr')
        + marca(K, bien, out.length ? `se escapa a${SUB(out[0])}` : bien ? 'las dos cotas → 0' : 'atrapa, pero no son esas'));
    },
    lee: (v, p) => `$\\tfrac{${T(v.b)}}{n}$ y $\\tfrac{${T(v.c)}}{n}$; de $-1 \\le \\operatorname{sen} n \\le 1$ salen $\\tfrac{${p.sol[0]}}{n} \\le a_n \\le \\tfrac{${p.sol[1]}}{n}$`,
    aviso: (v, p) => {
      const a = atrapa(p), up = [], dn = [];
      for (let n = 1; n <= 12; n++) { if (a(n) > v.c / n + 1e-12) up.push(n); if (a(n) < v.b / n - 1e-12) dn.push(n); }
      if (up.length) return `Con c = ${N(v.c)} el término a${SUB(up[0])} queda por encima de c/n: la cota de arriba no lo encierra.`;
      if (dn.length) return `Con b = ${N(v.b)} el término a${SUB(dn[0])} queda por debajo de b/n: la cota de abajo no lo encierra.`;
      return `Esas curvas sí encierran a los términos, pero no son las que salen de −1 ≤ sen n ≤ 1: súmale ${p.m} y divide por n.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- oscilar: los pares y los impares por separado
  // aₙ = m + (−1)ⁿ·s·n/(n + k). Se arrastran dos niveles: P, hacia donde van los términos pares, e I, los impares. Al comprobar se
  // dibujan los dos destinos: si son distintos, la sucesión no converge.   params { m, s, k, lo, hi, dy, ini, sol: [P, I], et, ok }
  const CD = { x: 34, y: 34, w: 284, h: 190 };
  const PD = p => INTK.plano({ x0: 0, x1: 15, y0: p.lo - 0.3, y1: p.hi + 0.3 }, CD);
  const colas = p => n => p.m + (n % 2 === 0 ? 1 : -1) * p.s * n / (n + p.k);
  XG.figura('limsuc-dos-colas', {
    ini: p => ({ P: p.ini, I: p.ini }),
    manijas: p => { const Q = PD(p); return [
      { k: 'P', min: p.lo, max: p.hi, paso: 0.5, rot: () => 'P', en: v => [Q.X(13.2), Q.Y(v.P)], de: (x, y) => Q.y(y) },
      { k: 'I', min: p.lo, max: p.hi, paso: 0.5, rot: () => 'I', en: v => [Q.X(14.4), Q.Y(v.I)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.P === p.sol[0] && v.I === p.sol[1],
    sol: p => ({ P: p.sol[0], I: p.sol[1] }),
    texto: p => `Pares $\\to ${p.sol[0]}$, impares $\\to ${p.sol[1]}$: dos destinos distintos, la sucesión no converge`,
    alto: () => 250, pie: 'Arrastra P al nivel de los pares e I al de los impares.',
    dib(v, K, p, f) {
      const Q = PD(p), a = colas(p), bien = v.P === p.sol[0] && v.I === p.sol[1];
      let h = INTK.ejes(K, Q, { dx: 2, dy: p.dy, etx: 'n', ety: 'aₙ' }) + K.t(8, 14, p.et, 's ta', 'start')
        + K.l(Q.X(0), Q.Y(v.P), Q.X(Q.x1), Q.Y(v.P), 'la d') + K.l(Q.X(0), Q.Y(v.I), Q.X(Q.x1), Q.Y(v.I), 'lg d')
        + K.t(8, 30, 'pares', 's ta', 'start') + K.t(52, 30, 'impares', 's tg', 'start')
        + pts(K, Q, a, 1, 12, n => (n % 2 === 0 ? 'fA' : 'fg'));
      return h + K.f(f, K.l(Q.X(0), Q.Y(p.sol[0]), Q.X(Q.x1), Q.Y(p.sol[0]), 'la gr') + K.l(Q.X(0), Q.Y(p.sol[1]), Q.X(Q.x1), Q.Y(p.sol[1]), 'lg gr')
        + marca(K, bien, `pares → ${N(p.sol[0])}, impares → ${N(p.sol[1])}`));
    },
    lee: (v, p) => `Tus niveles: $P = ${T(v.P)}$, $I = ${T(v.I)}$; los pares van a $${p.sol[0]}$ y los impares a $${p.sol[1]}$`,
    aviso: (v, p) => {
      if (v.P === p.sol[1] && v.I === p.sol[0]) return 'Al revés: en n par, (−1)ⁿ vale 1; en n impar vale −1.';
      if (v.P === v.I) return 'Con un solo nivel no alcanza: los pares y los impares no se acercan al mismo número aunque la sucesión esté acotada.';
      if (v.P === p.sol[0]) return 'Los pares están bien; los impares no: mira hacia dónde van n = 1, 3, 5… cuando n crece.';
      if (v.I === p.sol[1]) return 'Los impares están bien; los pares no: mira hacia dónde van n = 2, 4, 6… cuando n crece.';
      return `Míralos por separado: cuando n crece, n/(n + ${p.k}) se acerca a un número fijo; luego suma o resta ${N(Math.abs(p.s))}·eso.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------------------- rⁿ: la razón en una recta
  // Se arrastra r por una recta de −2 a 2. Abajo, la franja de −1 a 1 y los tres primeros términos de rⁿ; al comprobar salen diez
  // términos y el veredicto. Se pide un r con una condición dicha en el enunciado.
  //   params { pide ('acotada-diverge' | 'converge-no-cero'), ini, sol, ok }
  const RR = { x0: 40, x1: 300, y: 36 }, CP = { x: 34, y: 70, w: 284, h: 150 };
  const rx = r => RR.x0 + (r + 2) / 4 * (RR.x1 - RR.x0);
  const veredicto = r => (r === 1 ? 'converge a 1' : Math.abs(r) < 1 ? 'converge a 0' : r === -1 ? 'salta: no converge' : r > 1 ? 'crece sin tope' : 'salta y crece');
  XG.figura('limsuc-potencia-r', {
    ini: p => ({ r: p.ini }),
    manijas: () => [{ k: 'r', min: -2, max: 2, paso: 0.25, rot: () => 'r', en: v => [rx(v.r), RR.y], de: x => (x - RR.x0) / (RR.x1 - RR.x0) * 4 - 2 }],
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = ${p.sol}$: $a_n = (${p.sol})^n$ ${p.pide === 'acotada-diverge' ? 'vale $-1, 1, -1, 1, \\dots$: está acotada pero no converge' : 'vale siempre 1: converge a 1'}`,
    alto: () => 246, pie: 'Arrastra r por la recta de arriba.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 10.6, y0: -2.2, y1: 2.2 }, CP), a = n => v.r ** n, bien = v.r === p.sol;
      let h = K.l(RR.x0, RR.y, RR.x1, RR.y, 'lm');
      for (let k = -2; k <= 2; k++) h += K.l(rx(k), RR.y - 5, rx(k), RR.y + 5, 'lm') + K.t(rx(k), RR.y + 20, N(k), 's tm');
      h += K.t(8, 14, `aₙ = rⁿ con r = ${N(v.r)}`, 's ta', 'start');
      h += K.r(P.X(0), P.Y(1), P.X(P.x1) - P.X(0), P.Y(-1) - P.Y(1), 'fa', 0) + INTK.ejes(K, P, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' })
        + pts(K, P, a, 1, 3, 'fA', 4);
      const lejos = [];
      for (let n = 4; n <= 10; n++) { const y = a(n); if (Math.abs(y) > 2.2) lejos.push(K.t(P.X(n), y > 0 ? CP.y + 10 : CP.y + CP.h - 2, y > 0 ? '↑' : '↓', 's tf')); }
      return h + K.f(f, pts(K, P, a, 4, 10, 'fg', 3.4) + lejos.join('') + marca(K, bien, veredicto(v.r)));
    },
    lee: (v, p) => `$r = ${T(v.r)}$: $a_n = (${T(v.r)})^n$ ${veredicto(v.r).replace(':', ',')}`,
    aviso: (v, p) => {
      const r = v.r;
      if (p.pide === 'acotada-diverge') {
        if (r === 1) return 'Con r = 1 todos los términos valen 1: está acotada, pero sí converge (a 1).';
        if (Math.abs(r) < 1) return 'Con |r| < 1 los términos se encogen hacia 0: esa sucesión converge.';
        return 'Con |r| > 1 los términos crecen sin tope: se salen de la franja entre −1 y 1.';
      }
      if (r === -1) return 'Con r = −1 los términos saltan entre −1 y 1: está acotada, pero no converge.';
      if (Math.abs(r) < 1) return 'Con |r| < 1 los términos se encogen: converge, pero a 0.';
      return 'Con |r| > 1 los términos crecen sin tope: no converge.';
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: la pelota que rebota y la marca que no vuelve a pasar
  // Una pelota cae de h₀ y en cada rebote sube r veces lo de antes: hₙ = h₀·rⁿ → 0, así que algún rebote queda bajo cualquier marca.
  // Se fija el número de rebote y al soltar la pelota rebota hasta él.   tiro { q, et, h0, r: [a, b], marca, T, cuenta }
  const hT = (t, n) => t.h0 * (t.r[0] / t.r[1]) ** n;
  const SUELO = 200, ALTO = 140, X0 = 30, PASO = 24;
  XG.tiros('limsuc-rebote', {
    perilla: t => ({ et: t.et, min: 0, max: 12, cara: v => v, lee: v => `rebote ${v}` }),
    meta: t => t.T, alto: 230, ms: 2400, pie: 'Fija el rebote y suelta: la pelota cae y rebota.',
    dib(t, v, K, p, f) {
      const Y = h => SUELO - h / t.h0 * ALTO;
      let h = K.l(14, SUELO, 330, SUELO, 'lm gr') + K.l(14, Y(t.marca), 330, Y(t.marca), 'lo d') + K.t(330, Y(t.marca) - 5, `marca: ${N(t.marca)} m`, 's to', 'end')
        + K.t(8, 16, `h₀ = ${N(t.h0)} m, cada rebote sube ${t.r[0]}/${t.r[1]} de lo anterior`, 's ta', 'start');
      if (v == null) return h + K.c(X0 - 12, Y(t.h0), 7, 'fA');
      const s = f * (v + 1);   // la caída cuenta como un tramo y luego cada rebote
      let bx = X0 - 12, by = Y(t.h0);
      if (s < 1) { by = Y(t.h0 * (1 - s * s)); bx = X0 - 12 + 12 * s; }
      const c = Math.min(s, 1);
      h += K.l(X0 - 12, Y(t.h0), X0 - 12 + 12 * c, Y(t.h0 * (1 - c * c)), 'lm d');
      for (let k = 1; k <= v; k++) {
        const u = Math.min(1, Math.max(0, s - k)), x0 = X0 + (k - 1) * PASO, hk = hT(t, k);
        if (s <= k) break;
        const arco = [];
        for (let i = 0; i <= 16 * u; i++) { const w = i / 16; arco.push([x0 + w * PASO, Y(hk * 4 * w * (1 - w))]); }
        if (arco.length > 1) h += K.pl(arco, 'la');
        if (u >= 1) h += K.c(x0 + PASO / 2, Y(hk), 2.4, 'fA');
        bx = x0 + u * PASO; by = Y(hk * 4 * u * (1 - u));
      }
      h += K.c(bx, by - 6, 6, 'fA');
      if (f < 1) return h;
      const hv = hT(t, v), bien = v === t.T;
      return h + K.t(332, 222, v === 0 ? 'no rebotó' : `rebote ${v}: sube ${N(hv)} m ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v < t.T) return `En el rebote ${v} todavía sube ${N(hT(t, v))} m: no ha bajado de la marca. Rebota más.`;
      return `En el rebote ${v} ya va bajo la marca, pero no es la primera vez: un rebote antes ya había bajado.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-30.js
// Cálculo Integral · juegos de la lección int-30 «Monotonía y recurrencias» (spec 2026-12-07-curso-calculo-integral). Una sucesión
// es creciente si aₙ₊₁ − aₙ > 0 (o, con términos positivos, si aₙ₊₁/aₙ > 1); toda sucesión monótona y acotada converge (la creciente,
// a su menor cota superior); en una recurrencia aₙ₊₁ = g(aₙ) el límite, si existe, cumple L = g(L), pero solo después de saber que
// converge. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                           // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);                // número para TeX
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');   // subíndice: a₁₄
  const ok = (bien, s) => K => K.t(332, 16, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  // Puntos (n, aₙ) de n0 a n1 que caen en el cuadro.
  const puntos = (K, P, a, n0, n1, cls = 'fa', r = 4) => {
    let h = '';
    for (let n = n0; n <= n1; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 && y <= P.y1) h += K.c(P.X(n), P.Y(y), r, cls); }
    return h;
  };
  // La telaraña de aₙ₊₁ = g(aₙ) desde a₁: sube a la curva, cruza a la diagonal… `pasos` puede ser fraccionario (medios pasos).
  // Se corta cuando se sale del cuadro.
  function telarana(K, P, g, a1, pasos, cls = 'lo gr') {
    const den = (x, y) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1;
    const pts = [[P.X(a1), P.Y(0)]], seg = Math.round(pasos * 2);
    let x = a1;
    for (let i = 0; i < seg; i++) {
      const y = g(x);
      if (i % 2 === 0) { if (!den(x, y)) break; pts.push([P.X(x), P.Y(y)]); } else { if (!den(y, y)) break; pts.push([P.X(y), P.Y(y)]); x = y; }
    }
    return pts.length > 1 ? K.pl(pts, cls) : '';
  }

  // ---------------------------------------------------------------- el techo: la menor cota superior de una sucesión creciente
  // aₙ = (p·n + q)/(n + s) = p − (p·s − q)/(n + s) crece hacia p. Se arrastra el techo M (una recta horizontal): vale solo la menor
  // cota superior, que es el límite. Se ven los ocho primeros términos; al comprobar sale la recta y = p y un término lejano.
  //   params { p, q, s, ea (texto de aₙ), tx (aₙ en TeX), mx, M0, ok }
  const C1 = { x: 34, y: 30, w: 262, h: 196 };
  const rac = p => n => (p.p * n + p.q) / (n + p.s);
  const P1 = p => INTK.plano({ x0: 0, x1: 9.5, y0: 0, y1: p.mx + 0.5 }, C1);
  XG.figura('monotonia-techo', {
    ini: p => ({ M: p.M0 }),
    manijas: p => { const P = P1(p); return [{ k: 'M', min: 0, max: p.mx, paso: 0.5, rot: () => 'M', en: v => [P.X(9), P.Y(v.M)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.M === p.p,
    sol: p => ({ M: p.p }),
    texto: p => `$M = ${p.p}$: $a_n = ${p.tx} = ${p.p} - \\tfrac{${p.p * p.s - p.q}}{n + ${p.s}}$ crece y se acerca a ${p.p} sin pasarlo; la menor cota superior es el límite`,
    alto: () => 250, pie: 'Arrastra el techo M: ningún término debe pasarlo.',
    dib(v, K, p, f) {
      const P = P1(p), a = rac(p), bien = v.M === p.p;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'n', ety: 'aₙ', rejilla: true }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.l(P.X(0.2), P.Y(v.M), P.X(9.4), P.Y(v.M), 'lo gr') + K.t(P.X(0.3), P.Y(v.M) - 6, `M = ${N(v.M)}`, 's to', 'start')
        + puntos(K, P, a, 1, 8, 'fa');
      return h + K.f(f, K.l(P.X(0.2), P.Y(p.p), P.X(9.4), P.Y(p.p), 'lg d') + K.t(P.X(5), P.Y(p.p) - 6, `aₙ → ${p.p}`, 's tg')
        + K.t(332, 34, `a₁₀₀ = ${N(a(100))}`, 's tm', 'end') + ok(bien, `menor cota: ${p.p}`)(K));
    },
    lee: (v, p) => `$M = ${T(v.M)}$; $a_n = ${p.tx}$ tiende a $${p.p}$`,
    aviso: (v, p) => {
      if (v.M > p.p) return `M = ${N(v.M)} es cota, pero no la menor: los términos se acercan a ${p.p} tanto como quieras sin pasarlo. Baja el techo.`;
      const a = rac(p);
      let n = 1;
      while (a(n) <= v.M && n < 100000) n++;
      return n === 1 ? `Ya a₁ = ${N(a(1))} pasa por encima del techo.` : `El techo no alcanza: a${sub(n)} = ${N(a(n))} ya lo pasa, y los términos siguen subiendo hacia ${p.p}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- la diferencia: se arma aₙ₊₁ − aₙ y se lee el signo
  // Para aₙ = (2n + 1)/(n + 3) se arrastran el numerador y el denominador de aₙ₊₁ − aₙ y la conclusión. Al comprobar, los primeros
  // términos suben en un gráfico.   params { ea, eb (aₙ₊₁), metas, fichas, trampas, mira: [3], a: [coef. de (αn + β)/(n + γ)], tx, ok }
  XG.rotula('monotonia-diferencia', {
    slots: () => [{ x: 226, y: 66, w: 96, h: 32 }, { x: 226, y: 116, w: 152, h: 32 }, { x: 226, y: 166, w: 140, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 262,
    texto: p => `$a_{n+1} - a_n = ${p.tx}$: es positivo para todo $n$, así que la sucesión es creciente`,
    fondo(K, p, f) {
      const [al, be, ga] = p.a, a = n => (al * n + be) / (n + ga);
      let h = K.t(8, 18, p.ea, 's ta', 'start') + K.t(8, 36, p.eb, 's tm', 'start')
        + K.t(16, 96, 'aₙ₊₁ − aₙ =', 'ta', 'start') + K.l(144, 91, 308, 91, 'lm gr') + K.t(16, 171, 'la sucesión es', 'ta', 'start');
      const P = INTK.plano({ x0: 0.5, x1: 8.5, y0: a(1) - 0.1, y1: al }, { x: 40, y: 194, w: 260, h: 56 });
      return h + K.f(f, K.l(P.X(0.5), P.Y(al), P.X(8.5), P.Y(al), 'lg d') + puntos(K, P, a, 1, 8, 'fo', 3.5) + K.t(332, 204, `→ ${al}`, 's tg', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- el cociente: desde qué n la sucesión baja para siempre
  // aₙ = n^k·rⁿ (términos positivos): aₙ₊₁/aₙ = r(1 + 1/n)^k. Se arrastra N por el eje; la zona n ≥ N se sombrea. Vale el primer N
  // desde el que cada término es menor que el anterior. Al comprobar, los puntos se pintan (suben / bajan) y sale el cociente.
  //   params { k, r, ea, tq (cociente en TeX), tc (cociente en texto), y1, dy, ini, sol, ok }
  const C3 = { x: 34, y: 44, w: 286, h: 166 };
  const pot = p => n => n ** p.k * p.r ** n;
  const coc = (p, n) => pot(p)(n + 1) / pot(p)(n);
  const P3 = p => INTK.plano({ x0: 0, x1: 10.6, y0: 0, y1: p.y1 }, C3);
  XG.figura('monotonia-cociente', {
    ini: p => ({ N: p.ini }),
    manijas: p => { const P = P3(p); return [{ k: 'N', min: 1, max: 10, paso: 1, rot: () => 'N', en: v => [P.X(v.N), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => `$N = ${p.sol}$: $\\tfrac{a_{n+1}}{a_n} = ${p.tq} < 1$ desde $n = ${p.sol}$, y en $n = ${p.sol - 1}$ todavía es mayor que 1`,
    alto: () => 250, pie: 'Arrastra N: desde ahí la sucesión debe bajar siempre.',
    dib(v, K, p, f) {
      const P = P3(p), a = pot(p), bien = v.N === p.sol;
      let h = K.r(P.X(v.N - 0.4), P.Y(p.y1), P.X(10.6) - P.X(v.N - 0.4), P.Y(0) - P.Y(p.y1), 'fn', 0)
        + INTK.ejes(K, P, { dx: 1, dy: p.dy, etx: 'n', ety: 'aₙ' }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.t(P.X(10.5), P.Y(p.y1) + 14, `n ≥ ${v.N}`, 's tm', 'end') + puntos(K, P, a, 1, 10, 'fa', 4);
      let g = '';
      for (let n = 1; n <= 10; n++) g += K.c(P.X(n), P.Y(a(n)), 4.5, n < p.sol ? 'fg' : 'fo');
      return h + K.f(f, g + K.t(8, 34, `aₙ₊₁/aₙ = ${p.tc} < 1 desde n = ${p.sol}`, 's to', 'start') + ok(bien, `N = ${p.sol}`)(K));
    },
    lee: (v, p) => `$N = ${v.N}$: $\\tfrac{a_{${v.N + 1}}}{a_{${v.N}}} = ${T(coc(p, v.N))}$`,
    aviso: (v, p) => {
      const a = pot(p);
      if (v.N > p.sol) return `Desde n = ${v.N} sí baja, pero ya bajaba desde antes: busca el primer n con aₙ₊₁/aₙ < 1.`;
      const n = p.sol - 1;
      return `Desde n = ${v.N} no: a${sub(n + 1)} = ${N(a(n + 1))} es mayor que a${sub(n)} = ${N(a(n))}. El cociente ${p.tc} todavía pasa de 1 en n = ${n}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------ la telaraña: el límite es un punto fijo, pero no cualquiera
  // aₙ₊₁ = (aₙ² + c)/b desde a₁. Se arrastra L por la diagonal y = x hasta el límite. L = g(L) tiene dos soluciones; solo una es el
  // límite de esta sucesión. Al comprobar se dibuja la telaraña desde a₁.
  //   params { b, c, a1, sol, otra (el otro punto fijo), ea, mx, ini, tx, trampa, semilla, ok }
  const C4 = { x: 66, y: 30, w: 200, h: 200 };
  const P4 = p => INTK.plano({ x0: -0.3, x1: p.mx + 0.3, y0: -0.3, y1: p.mx + 0.3 }, C4);
  const cuad = p => x => (x * x + p.c) / p.b;
  XG.figura('recurrencia-telarana', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = P4(p); return [{ k: 'L', min: 0, max: p.mx, paso: 0.5, rot: () => 'L', en: v => [P.X(v.L), P.Y(v.L)], de: (x, y) => (P.x(x) + P.y(y)) / 2 }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => p.tx,
    alto: () => 250, pie: 'Arrastra L por la diagonal hasta el límite.',
    dib(v, K, p, f) {
      const P = P4(p), g = cuad(p), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.l(P.X(-0.3), P.Y(-0.3), P.X(p.mx + 0.3), P.Y(p.mx + 0.3), 'lm d') + K.t(P.X(p.mx + 0.3) + 4, P.Y(p.mx + 0.3) + 12, 'y = x', 's tm', 'start')
        + INTK.curva(K, P, g, 'la gr') + K.c(P.X(p.a1), P.Y(0), 5, 'fg') + K.t(P.X(p.a1), P.Y(0) + 18, 'a₁', 's tg');
      return h + K.f(f, telarana(K, P, g, p.a1, 10 * f) + K.c(P.X(p.sol), P.Y(p.sol), 5, 'fo')
        + ok(bien, `lím aₙ = ${p.sol}`)(K));
    },
    lee: (v, p) => `$L = ${T(v.L)}$, $g(L) = ${T(cuad(p)(v.L))}$`,
    aviso: (v, p) => {
      const g = cuad(p);
      if (v.L === p.otra) return p.trampa;
      if (v.L === p.a1) return p.semilla;
      return `L = ${N(v.L)} no es punto fijo: g(${N(v.L)}) = ${N(g(v.L))}. El límite cumple L = g(L): la curva corta ahí la diagonal.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la semilla: con qué inicio la sucesión no se escapa
  // aₙ₊₁ = (aₙ² + c)/b tiene puntos fijos lo < hi. Desde a₁ < hi la sucesión va a lo; desde hi se queda; desde a₁ > hi crece sin
  // cota. Se arrastra a₁ por el eje: vale el mayor inicio con el que converge. Al comprobar se dibuja la telaraña.
  //   params { b, c, lo, hi, mx, ini, ea, ok }
  const C5 = { x: 66, y: 44, w: 192, h: 192 };
  const P5 = p => INTK.plano({ x0: -0.3, x1: p.mx + 0.4, y0: -0.3, y1: p.mx + 0.4 }, C5);
  XG.figura('recurrencia-semilla', {
    ini: p => ({ s: p.ini }),
    manijas: p => { const P = P5(p); return [{ k: 's', min: 0, max: p.mx, paso: 0.5, rot: () => 'a₁', en: v => [P.X(v.s), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.s === p.hi,
    sol: p => ({ s: p.hi }),
    texto: p => `$a_1 = ${p.hi}$: es el punto fijo de arriba y la sucesión se queda ahí; con $a_1 < ${p.hi}$ va a ${p.lo} y con $a_1 > ${p.hi}$, como $g(x) > x$, crece sin cota`,
    alto: () => 250, pie: 'Arrastra la semilla a₁ por el eje.',
    dib(v, K, p, f) {
      const P = P5(p), g = cuad(p), bien = v.s === p.hi;
      const fin = v.s < p.hi ? `converge a ${p.lo}` : v.s === p.hi ? `se queda en ${p.hi}` : 'se escapa';
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.l(P.X(-0.3), P.Y(-0.3), P.X(p.mx + 0.4), P.Y(p.mx + 0.4), 'lm d') + K.t(P.X(p.mx + 0.4) + 4, P.Y(p.mx + 0.4) + 12, 'y = x', 's tm', 'start')
        + INTK.curva(K, P, g, 'la gr');
      return h + K.f(f, telarana(K, P, g, v.s, 9 * f) + K.t(332, 34, `con a₁ = ${N(v.s)}: ${fin}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + ok(bien, `mayor a₁ = ${p.hi}`)(K));
    },
    lee: (v, p) => `$a_1 = ${T(v.s)}$: $a_2 = g(a_1) = ${T(cuad(p)(v.s))}$`,
    aviso: (v, p) => {
      const g = cuad(p);
      if (v.s > p.hi) return `Con a₁ = ${N(v.s)}, a₂ = ${N(g(v.s))} es mayor: arriba de ${p.hi} se cumple g(x) > x y la sucesión crece sin cota.`;
      return `Con a₁ = ${N(v.s)} la sucesión converge a ${p.lo}, pero hay inicios más grandes que no se escapan: prueba donde g(x) = x.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------- la demostración: acotada y creciente, y solo entonces se despeja el límite
  // a₁ = 1, aₙ₊₁ = √(5aₙ + 6). Se arrastran a los huecos: la cota, el signo que hace creciente la sucesión y el límite. Al
  // comprobar salen los primeros términos.   params { ea, l1, l1b, l2, l3a, l3b, l4, terms, metas, fichas, trampas, mira, tx, ok }
  XG.rotula('recurrencia-demuestra', {
    slots: () => [{ x: 196, y: 58, w: 70, h: 32 }, { x: 224, y: 140, w: 80, h: 32 }, { x: 266, y: 192, w: 70, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 246,
    texto: p => p.tx,
    fondo(K, p, f) {
      return K.t(8, 18, p.ea, 's ta', 'start')
        + K.t(8, 63, p.l1, 's', 'start') + K.t(236, 63, p.l1b, 's', 'start')
        + K.t(8, 104, p.l2, 's', 'start') + K.t(8, 145, p.l3, 's', 'start')
        + K.t(8, 197, p.l4, 's', 'start')
        + K.f(f, K.t(8, 236, p.terms, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------ en movimiento: el nivel que se estabiliza (aₙ₊₁ = r·aₙ + d)
  // Cada paso se conserva la fracción r de lo que hay y se agrega d. Se fija el nivel donde se estabiliza (en decenas) y al soltar
  // corre la sucesión: el tanque se llena o se vacía y los puntos se acercan al nivel L = d/(1 − r).
  //   tiro { q, et, u (unidad), a1, r, d, L, otras: { v: aviso }, cuenta }
  const CT = { x: 128, y: 30, w: 190, h: 170 }, TQ = { x: 22, y: 30, w: 64, h: 170 };
  const nivel = (t, n) => { let a = t.a1; for (let i = 1; i < n; i++) a = t.r * a + t.d; return a; };
  XG.tiros('recurrencia-dosis', {
    perilla: t => ({ et: t.et, min: 0, max: 20, cara: v => v * 10, lee: v => `${v * 10} ${t.u}` }),
    meta: t => t.L / 10, alto: 236, ms: 2200, pie: 'Fija el nivel y suelta: corre la sucesión.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 210 }, CT), Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 210 }, TQ);
      const k = v == null ? 1 : 1 + Math.floor(f * 11.999), an = nivel(t, k);
      let h = K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + K.r(TQ.x, Q.Y(an), TQ.w, Q.Y(0) - Q.Y(an), 'fk', 0)
        + INTK.ejes(K, P, { dx: 2, dy: 50, etx: 'n', ety: '' }) + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 18, `${N(an, 1)} ${t.u}`, 's tm')
        + puntos(K, P, n => nivel(t, n), 1, k, 'fa', 3.5) + K.t(8, 16, `aₙ₊₁ = ${N(t.r)}·aₙ + ${t.d}`, 's ta', 'start');
      if (v == null) return h;
      const x = v * 10, bien = v === t.L / 10;
      h += K.l(TQ.x - 4, Q.Y(x), TQ.x + TQ.w + 4, Q.Y(x), 'lo gr d') + K.l(P.X(0), P.Y(x), P.X(12.6), P.Y(x), 'lo d') + K.t(332, 16, `tu nivel: ${x}`, 's to', 'end');
      return h + K.t(128, 228, f < 1 ? `n = ${k}` : `se estabiliza en ${t.L} ${bien ? '✓' : '✗'}`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'start');
    },
    falla: (t, v) => {
      const x = v * 10, gx = t.r * x + t.d;
      if (t.otras?.[v]) return t.otras[v];
      if (x === t.a1) return 'Ese es el nivel con que empieza: la sucesión todavía se mueve.';
      return `Con ${x}: ${N(t.r)}·${x} + ${t.d} = ${N(gx)}, ${gx > x ? 'más' : 'menos'} que ${x}. El nivel no se queda ahí: ${gx > x ? 'sigue subiendo' : 'sigue bajando'}.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-31.js
// Cálculo Integral · juegos de la lección int-31 «Series geométricas y telescópicas» (spec 2026-12-07-curso-calculo-integral). Una
// serie es la sucesión de sus sumas parciales (una pila que crece o se estabiliza); la geométrica suma a/(1 − r) si |r| < 1, con a el
// primer término que aparece; los decimales periódicos son geométricas; en una telescópica (fracciones parciales) casi todo se cancela;
// y la armónica diverge aunque sus términos vayan a 0. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con
// INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const fr = (n, d) => { const g = mcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return (d === 1 ? `${n}` : `${n}/${d}`).replace('-', '−'); };
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------- la pila de sumas parciales y su límite
  // Barras Sₙ (n = 1…8), cada una con la pila de los términos: lo de abajo es Sₙ₋₁ y arriba el término nuevo aₙ. Se arrastra
  // la línea hasta el valor de la serie, el límite de las Sₙ. Al comprobar sale el límite.
  //   params { S: [A, B, C] con Sₙ = (A·n + B)/(n + C), ef (texto), tS (TeX de Sₙ), mx, ini, sol }
  const C1 = { x: 34, y: 30, w: 250, h: 190 };
  const Sn = (p, n) => (n < 1 ? 0 : (p.S[0] * n + p.S[1]) / (n + p.S[2]));
  XG.figura('serie-pila-limite', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: p.mx }, C1); return [{ k: 'L', min: 0, max: p.mx, paso: 0.5, rot: () => 'S', en: v => [312, P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `$S = \\lim_{n\\to\\infty} S_n = \\lim_{n\\to\\infty} ${p.tS} = ${p.sol}$`,
    alto: () => 250, pie: 'Arrastra la línea S hasta el valor de la serie.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: p.mx }, C1), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'n', ety: '' });
      for (let n = 1; n <= 8; n++) {
        const a = Sn(p, n - 1), b = Sn(p, n), x = P.X(n - 0.3), w = P.X(0.6) - P.X(0);
        h += K.r(x, P.Y(a), w, P.Y(0) - P.Y(a), 'fn', 0) + K.r(x, P.Y(b), w, P.Y(a) - P.Y(b), 'fa', 0);
      }
      h += K.t(8, 18, p.ef, 's ta', 'start') + K.t(150, 18, 'arriba de cada barra: aₙ', 's tm', 'start')
        + K.l(34, P.Y(v.L), 312, P.Y(v.L), 'lo gr d');
      return h + K.f(f, K.l(34, P.Y(p.sol), 296, P.Y(p.sol), 'la gr d') + K.t(296, P.Y(p.sol) - 5, `lím Sₙ = ${N(p.sol)}`, 's ta', 'end')
        + ojo(K, bien, `tu S = ${N(v.L)}`, 36));
    },
    lee: (v, p) => `Tu valor: $${T(v.L)}$; $S_1 = ${T(Sn(p, 1))}$ y $\\lim S_n = ${p.sol}$`,
    aviso: (v, p) => {
      if (v.L === 0) return 'Cero es el límite de los términos aₙ, no la suma: la suma es el límite de las sumas parciales Sₙ.';
      if (v.L === Sn(p, 1)) return 'Ese es S₁, el primer término solo. La serie suma todos: mira hacia dónde va Sₙ cuando n crece.';
      if (v.L < p.sol) return 'Las sumas parciales pasan de esa altura y siguen subiendo: busca hacia dónde se acercan cuando n crece.';
      return 'Ninguna suma parcial llega tan alto: se acercan a un valor más bajo. Calcula el límite de Sₙ.';
    },
    bien: () => 'Eso: la serie vale lo que vale el límite de sus sumas parciales.',
  });

  // ----------------------------------------------------------------- armar la geométrica: primer término, razón y suma
  // Barras de los primeros términos (bajo cada una, su n). Se arrastran a, r y la suma a/(1 − r). Al comprobar, las barras se
  // apilan en una columna que llega a la suma.   params { ser, tser, n0, terms, S, tS, ymx, metas, fichas, trampas, mira, ok }
  const C2 = { x: 34, y: 34, w: 180, h: 112 };
  const pilaGeo = (K, p, f) => {
    const P = INTK.plano({ x0: 0.4, x1: p.terms.length + 0.6, y0: 0, y1: p.ymx }, C2), Y = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.ymx }, { x: 260, y: C2.y, w: 40, h: C2.h });
    let h = K.l(C2.x, P.Y(0), C2.x + C2.w, P.Y(0), 'lm') + K.l(250, Y.Y(0), 310, Y.Y(0), 'lm');
    p.terms.forEach((t, i) => { h += K.r(P.X(i + 1) - 12, P.Y(t), 24, P.Y(0) - P.Y(t), i ? 'fn' : 'fa', 0) + K.t(P.X(i + 1), P.Y(0) + 14, `n=${p.n0 + i}`, 's tm'); });
    let acc = 0, col = '';
    p.terms.forEach((t, i) => { col += K.r(262, Y.Y(acc + t), 36, Y.Y(acc) - Y.Y(acc + t), i % 2 ? 'fg' : 'fa', 0); acc += t; });
    col += K.r(262, Y.Y(p.S), 36, Y.Y(acc) - Y.Y(p.S), 'fn', 0) + K.l(250, Y.Y(p.S), 310, Y.Y(p.S), 'la gr') + K.t(280, Y.Y(p.S) - 6, `S = ${p.tS}`, 's ta');
    return h + K.f(f, col);
  };
  XG.rotula('serie-geo-arma', {
    slots: () => [{ x: 74, y: 196, w: 62, h: 34 }, { x: 168, y: 196, w: 62, h: 34 }, { x: 296, y: 196, w: 62, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => `$${p.tser}$: $a = ${p.ta}$, $r = ${p.tr}$ y $S = \\tfrac{a}{1 - r} = ${p.tS}$`,
    fondo(K, p, f) {
      return K.t(8, 18, p.ser, 's ta', 'start') + pilaGeo(K, p, f)
        + K.t(14, 201, 'a =', 'ta', 'start') + K.t(112, 201, 'r =', 'ta', 'start') + K.t(262, 201, 'a/(1 − r) =', 's ta', 'end');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- la razón que da la suma pedida: el dial de r
  // a fijo; se arrastra r por una regla de −1.5 a 1.5 (en décimas) y los puntos Sₙ se mueven en vivo: con |r| < 1 se estabilizan,
  // con |r| ≥ 1 se escapan. Se busca la r con la que la serie suma lo pedido.   params { a, S, sol (r·10), ini, y0, y1 }
  const C3 = { x: 34, y: 30, w: 280, h: 168 };
  const parc = (a, r, n) => { let s = 0, t = a; const out = []; for (let i = 0; i < n; i++) { s += t; t *= r; out.push(s); } return out; };
  const XR = k => 170 + k * 8;
  XG.figura('serie-geo-razon', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: -15, max: 15, paso: 1, rot: () => 'r', en: v => [XR(v.k), 236], de: x => (x - 170) / 8 }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$r = ${T(p.sol / 10)}$: $\\tfrac{${p.a}}{1 - (${T(p.sol / 10)})} = ${p.S}$`,
    alto: () => 252, pie: 'Arrastra r por la regla: los puntos son las sumas parciales.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0.4, x1: 10.6, y0: p.y0, y1: p.y1 }, C3), r = v.k / 10, ss = parc(p.a, r, 10), bien = v.k === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'n', ety: '' }) + K.l(P.X(0.4), P.Y(p.S), P.X(10.6), P.Y(p.S), 'la d') + K.t(P.X(10.6), P.Y(p.S) - 5, `meta: ${N(p.S)}`, 's ta', 'end');
      const dentro = ss.map((s, i) => [i + 1, s]).filter(([, s]) => s >= p.y0 && s <= p.y1);
      if (dentro.length > 1) h += K.pl(dentro.map(([n, s]) => [P.X(n), P.Y(s)]), 'lg');
      h += dentro.map(([n, s]) => K.c(P.X(n), P.Y(s), 4, 'fa')).join('');
      if (dentro.length < ss.length) h += K.t(34, 22, 'algunas Sₙ se salen del cuadro', 's tf', 'start');
      h += K.r(XR(-10), 230, XR(10) - XR(-10), 12, 'fn', 6) + K.l(XR(-15), 236, XR(15), 236, 'lm');
      for (const k of [-15, -10, -5, 0, 5, 10, 15]) h += K.l(XR(k), 231, XR(k), 241, 'lm') + (k % 10 === 0 ? K.t(XR(k), 251, N(k / 10), 's tm') : '');
      h += K.t(8, 240, 'r', 's tm', 'start') + K.t(Math.min(300, Math.max(40, XR(v.k))), 216, `r = ${N(r, 1)}`, 's ta');
      const msg = Math.abs(r) >= 1 ? 'diverge' : `a/(1 − r) = ${N(p.a / (1 - r))}`;
      return h + K.f(f, ojo(K, bien, msg, 40));
    },
    lee: (v, p) => { const r = v.k / 10; return Math.abs(r) >= 1 ? `$r = ${T(r)}$: como $|r| \\ge 1$, la serie diverge` : `$r = ${T(r)}$: $S = \\tfrac{${p.a}}{1 - (${T(r)})} = ${T(p.a / (1 - r))}$`; },
    aviso: (v, p) => {
      const r = v.k / 10;
      if (Math.abs(r) >= 1) return 'Con |r| ≥ 1 los términos no se achican: la serie diverge y la fórmula a/(1 − r) no vale.';
      return `Con r = ${N(r, 1)} la serie suma ${p.a}/(1 − ${N(r, 1)}) = ${N(p.a / (1 - r))}, no ${N(p.S)}. Despeja r de a/(1 − r) = ${N(p.S)}.`;
    },
    bien: () => 'Eso: con esa razón las sumas parciales se acercan justo a la meta.',
  });

  // ------------------------------------------------------------------------- decimales periódicos: una geométrica escondida
  // El decimal se parte en la parte que no se repite más a + ar + ar² + ⋯ (cada bloque que se repite). Abajo, una regla con las
  // primeras sumas parciales; al comprobar sale la fracción.   params { dec, pre, lo, hi, sums, val, tfr, tex, metas, fichas,
  //   trampas, mira, ok }
  XG.rotula('serie-decimal-periodico', {
    slots: () => [{ x: 80, y: 196, w: 70, h: 34 }, { x: 176, y: 196, w: 62, h: 34 }, { x: 296, y: 196, w: 62, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => `$${p.tex}$`,
    fondo(K, p, f) {
      const X = x => 34 + (x - p.lo) / (p.hi - p.lo) * 272;
      let h = K.t(8, 22, `${p.dec} = ${p.pre} a + a·r + a·r² + ⋯`, 's ta', 'start')
        + K.l(34, 110, 306, 110, 'lm') + K.l(34, 104, 34, 116, 'lm') + K.l(306, 104, 306, 116, 'lm')
        + K.t(34, 132, N(p.lo, 3), 's tm') + K.t(306, 132, N(p.hi, 3), 's tm') + K.t(170, 60, 'sumas parciales en la regla (con zoom)', 's tm');
      p.sums.forEach((s, i) => { h += K.c(X(s), 110, 4 - i * 0.5, 'fa') + K.l(X(s), 110, X(s), 84 + i * 7, 'la'); });
      h += K.t(X(p.sums[0]), 80, 'S₁', 's ta');
      return h + K.f(f, K.l(X(p.val), 96, X(p.val), 124, 'lo gr') + K.t(X(p.val) + 4, 150, `= ${p.frac}`, 's to', 'end'))
        + K.t(14, 201, 'a =', 'ta', 'start') + K.t(120, 201, 'r =', 'ta', 'start') + K.t(262, 201, 'fracción =', 's ta', 'end');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- telescópica: la fila que se corre y cancela
  // Arriba los positivos c/n; abajo los negativos −c/(n + s), corridos s columnas. Cada negativo queda bajo el positivo igual y se
  // cancelan; sobreviven los s primeros. Se busca el desfase s con el que c/n − c/(n + s) es el término de la serie.
  //   params { c, k (desfase bueno), et, tt, ini, ts (suma en TeX), sum (texto) }
  const X5 = j => 35 + j * 38;
  XG.figura('telescopica-desfase', {
    ini: p => ({ s: p.ini }),
    manijas: () => [{ k: 's', min: 0, max: 5, paso: 1, rot: () => 's', en: v => [X5(v.s), 194], de: x => (x - 35) / 38 }],
    ok: (v, p) => v.s === p.k,
    sol: p => ({ s: p.k }),
    texto: p => `$${p.tt} = \\tfrac{${p.c}}{n} - \\tfrac{${p.c}}{n+${p.k}}$: sobreviven los ${p.k} primeros y la suma es $${p.ts}$`,
    alto: () => 232, pie: 'Arrastra la fila de abajo: corre los negativos s lugares.',
    dib(v, K, p, f) {
      const s = v.s, bien = s === p.k;
      let h = K.t(8, 18, `aₙ = ${p.et}`, 's ta', 'start') + K.t(332, 18, `¿= ${p.c}/n − ${p.c}/(n + ${s})?`, 's tm', 'end')
        + K.t(8, 72, '+', 'ta', 'start') + K.t(8, 136, '−', 'tg', 'start');
      for (let j = 0; j < 8; j++) {
        const sobra = j < s;
        h += K.r(X5(j) - 17, 52, 34, 30, sobra ? 'fa' : 'fn', 6) + K.t(X5(j), 72, fr(p.c, j + 1), `s ${sobra ? 'ta' : 'tm'}`);
        if (!sobra) h += K.l(X5(j), 84, X5(j), 114, 'lm d');
      }
      for (let n = 1; n <= 8; n++) {
        const j = n - 1 + s;
        if (j > 7) break;
        h += K.r(X5(j) - 17, 116, 34, 30, 'fn', 6) + K.t(X5(j), 136, `−${fr(p.c, n + s)}`, 's tg');
      }
      h += K.l(X5(s), 148, X5(s), 178, 'lm');
      const id = `${p.c}/n − ${p.c}/(n + ${s}) = ${s ? `${p.c * s}/(n(n + ${s}))` : '0'}`;
      return h + K.f(f, K.t(8, 222, id, 's tm', 'start') + ojo(K, bien, bien ? `suma = ${p.sum}` : `no es ${p.et}`, 40));
    },
    lee: (v, p) => (v.s ? `$\\tfrac{${p.c}}{n} - \\tfrac{${p.c}}{n+${v.s}} = \\tfrac{${p.c * v.s}}{n(n+${v.s})}$; con ese desfase sobreviven los ${v.s} primeros`
      : `$\\tfrac{${p.c}}{n} - \\tfrac{${p.c}}{n} = 0$: todo se anula`),
    aviso: (v, p) => (v.s === 0 ? `Con desfase 0 cada término se anula solo: ${p.c}/n − ${p.c}/n = 0, y eso no es ${p.et}.`
      : `${p.c}/n − ${p.c}/(n + ${v.s}) = ${p.c * v.s}/(n(n + ${v.s})), no ${p.et}. Haz la resta con denominador común y compara.`),
    bien: (v, p) => `Eso: con ese desfase cada negativo cancela un positivo y sobreviven los ${p.k} primeros: suma ${p.sum}.`,
  });

  // ---------------------------------------------------------------- la armónica: grupos dobles que aportan al menos 1/2
  // Regla de los términos en escala doble (1, 2, 4, 8, …): el grupo j va de 2^(j−1) + 1 a 2^j y aporta al menos 1/2. Se arrastra
  // el número de grupos k; al comprobar sale la escalera de la cota 1 + k/2 y las sumas de verdad.   params { meta, sol, ini }
  const XA = j => 44 + j * 26;
  const H = n => { let s = 0; for (let i = 1; i <= n; i++) s += 1 / i; return s; };
  const P6 = INTK.plano({ x0: -0.69, x1: 10.69, y0: 0, y1: 8 }, { x: 26, y: 110, w: 296, h: 112 });
  XG.figura('serie-armonica-grupos', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: 0, max: 10, paso: 1, rot: () => 'k', en: v => [XA(v.k), 64], de: x => (x - 44) / 26 }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${p.sol}$: $S_{${2 ** p.sol}} \\ge 1 + \\tfrac{${p.sol}}{2} = ${p.meta}$`,
    alto: () => 240, pie: 'Arrastra k: cuántos grupos dobles se toman.',
    dib(v, K, p, f) {
      const k = v.k, bien = k === p.sol, cota = 1 + k / 2;
      let h = K.t(8, 18, `grupos: ${k} · términos: 1 a ${2 ** k}`, 's ta', 'start') + K.t(322, 68, 'n', 's tm', 'start');
      for (let j = 1; j <= k; j++) h += K.r(XA(j - 1), 56, XA(j) - XA(j - 1), 16, j % 2 ? 'fa' : 'fg', 0);
      h += K.l(XA(0), 64, XA(10), 64, 'lm');
      for (let j = 0; j <= 10; j++) h += K.l(XA(j), 58, XA(j), 70, 'lm') + K.t(XA(j), 44, String(2 ** j), 's tm');
      h += K.t(8, 92, 'grupo j: 2ʲ⁻¹ términos, cada uno ≥ 1/2ʲ (suman ≥ 1/2)', 's tm', 'start');
      h += K.l(P6.X(-0.69), P6.Y(p.meta), P6.X(10.69), P6.Y(p.meta), 'la d') + K.t(P6.X(10.69), P6.Y(p.meta) - 4, `meta: ${N(p.meta)}`, 's ta', 'end') + K.l(26, P6.Y(0), 322, P6.Y(0), 'lm');
      let esc = '';
      for (let j = 0; j <= k; j++) {
        const y = 1 + j / 2;
        esc += K.r(XA(j) - 9, P6.Y(y), 18, P6.Y(0) - P6.Y(y), 'fn', 0) + K.c(XA(j), P6.Y(H(2 ** j)), 3.5, 'fa');
      }
      return h + K.f(f, esc + ojo(K, bien, `cota: 1 + ${k}/2 = ${N(cota)}`, 106));
    },
    lee: (v, p) => `$k = ${v.k}$: $S_{${2 ** v.k}} \\ge 1 + \\tfrac{${v.k}}{2} = ${T(1 + v.k / 2)}$; de verdad $S_{${2 ** v.k}} \\approx ${T(H(2 ** v.k))}$`,
    aviso: (v, p) => (v.k < p.sol ? `Con ${v.k} grupos la cota es 1 + ${v.k}/2 = ${N(1 + v.k / 2)}: todavía no garantiza ${N(p.meta)}.`
      : `Con ${v.k} grupos la cota ya pasa de ${N(p.meta)}, pero con menos grupos ya llegaba: busca el primer k.`),
    bien: (v, p) => `Eso: ${p.sol} grupos garantizan que la suma de los primeros ${2 ** p.sol} términos llega a ${N(p.meta)}. Y sigue creciendo sin tope.`,
  });

  // ----------------------------------------------------------------------------- en movimiento: la dosis que se acumula
  // Cada día se toma una dosis d y al día siguiente queda la fracción r. El nivel justo después de la n-ésima dosis es
  // d + dr + ⋯ + drⁿ⁻¹ → d/(1 − r). Se fija la dosis y al soltar corren ocho días: el nivel sube en dientes de sierra.
  //   tiro { q, d (dosis buena, múltiplo de 10), r, er (r en texto), L (nivel meta), cuenta }
  const CD = { x: 44, y: 26, w: 270, h: 150 };
  XG.tiros('serie-geo-dosis', {
    perilla: () => ({ et: 'dosis diaria', min: 0, max: 12, cara: v => v * 10, lee: v => `${v * 10} mg` }),
    meta: t => t.d / 10, alto: 214, ms: 2200, pie: 'Fija la dosis y suelta: corren ocho días.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 8, y0: 0, y1: 2 * t.L }, CD), cl = y => Math.min(y, P.y1);
      let h = INTK.ejes(K, P, { dx: 1, dy: t.L / 2, etx: 'día', ety: 'mg' }) + K.l(P.X(0), P.Y(t.L), P.X(8), P.Y(t.L), 'la d')
        + K.t(P.X(8), P.Y(t.L) - 5, `meta: ${t.L} mg`, 's ta', 'end');
      if (v == null) return h;
      const d = v * 10, fin = 8 * f, pts = [];
      let nivel = 0, sale = false;
      for (let i = 0; i < 8 && i <= fin; i++) {
        pts.push([P.X(i), P.Y(cl(nivel))]); nivel += d; pts.push([P.X(i), P.Y(cl(nivel))]); if (nivel > P.y1) sale = true;
        const hasta = Math.min(1, fin - i);
        for (let u = 0.1; u <= hasta + 1e-9; u += 0.1) pts.push([P.X(i + u), P.Y(cl(nivel * t.r ** u))]);
        if (hasta < 1) break;
        nivel *= t.r;
      }
      if (pts.length > 1) h += K.pl(pts, 'lg gr');
      const tope = d / (1 - t.r), bien = d === t.d;
      if (sale) h += K.t(44, 20, 'el nivel se sale del cuadro', 's tf', 'start');
      return h + (f >= 1 ? K.t(332, 206, `tras cada dosis → ${N(tope, 1)} mg ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end') : K.t(332, 206, `día ${N(fin, 1)}`, 's tm', 'end'));
    },
    falla: (t, v) => {
      const d = v * 10, tope = d / (1 - t.r);
      if (d === t.L) return `Con ${d} mg cada día no basta mirar la primera dosis: lo que queda se suma y el nivel sube hacia ${N(tope, 1)} mg.`;
      return `Con ${d} mg el nivel tras cada dosis se acerca a ${d}/(1 − ${t.er}) = ${N(tope, 1)} mg, no a ${t.L} mg.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-32.js
// Cálculo Integral · juegos de la lección int-32 «Divergencia y prueba de la integral» (spec 2026-12-07-curso-calculo-integral).
// Si los términos no tienden a 0 la serie diverge (y al revés no vale: la armónica); si f es positiva y decreciente con aₙ = f(n),
// los rectángulos de ancho 1 quedan bajo la curva (corridos a la izquierda) o encima (a la derecha), y la serie y ∫ f convergen o
// divergen juntas; las series p convergen solo con p > 1, y el residuo R_N no pasa de ∫_N^∞ f. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sup = n => String(n).replace(/\d/g, c => SUP[c]);
  const sub = n => String(n).replace(/\d/g, c => SUB[c]);
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------- la prueba del término: ¿a qué altura se apilan los aₙ?
  // Los términos aₙ = (c₀n + c₁)/(c₂n + c₃) son puntos; se arrastra la línea L a la altura a la que se acercan. Al comprobar sale
  // el límite y que, como no es 0, la suma parcial crece sin techo.
  //   params { c, et, tex (TeX del término), B, N (puntos), xh (x de la manija), mn, mx, paso, ini, sol, cero, ok }
  const C1 = { x: 34, y: 34, w: 270, h: 160 };
  const termino = (c, n) => (c[0] * n + c[1]) / (c[2] * n + c[3]);
  XG.figura('diverge-nivel-terminos', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C1); return [{ k: 'L', min: p.mn, max: p.mx, paso: p.paso, rot: () => 'L', en: v => [P.X(p.xh), P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `$\\lim_{n \\to \\infty} ${p.tex} = ${p.sol} \\ne 0$: la serie diverge`,
    alto: () => 236, pie: 'Arrastra la línea L a la altura a la que se acercan los puntos.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C1), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ', rejilla: true })
        + K.l(P.X(P.x0), P.Y(v.L), P.X(P.x1), P.Y(v.L), 'lg gr d');
      let S = 0;
      for (let n = 1; n <= p.N; n++) { S += termino(p.c, n); h += K.c(P.X(n), P.Y(termino(p.c, n)), 4, 'fa'); }
      h += K.t(8, 16, p.et, 's ta', 'start');
      return h + K.f(f, K.l(P.X(P.x0), P.Y(p.sol), P.X(P.x1), P.Y(p.sol), 'lo gr')
        + ojo(K, bien, `aₙ → ${N(p.sol)} ≠ 0: diverge`)
        + K.t(332, 228, `S${sub(p.N)} = ${N(S, 1)}: la suma crece sin techo`, 's to', 'end'));
    },
    lee: (v, p) => `$L = ${T(v.L)}$; $\\lim_{n \\to \\infty} ${p.tex} = ${p.sol}$`,
    aviso: (v, p) => (v.L === 0 ? p.cero
      : v.L < p.sol ? 'Los puntos de la derecha quedan por encima de esa línea: se acercan a una altura mayor.'
        : 'Los puntos nunca llegan tan alto: se acercan a una altura menor. Divide arriba y abajo entre n.'),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- rectángulos bajo y sobre la curva: los índices
  // f(x) = k/x positiva y decreciente, aₙ = f(n). Los rectángulos rellenos (aₙ en [n − 1, n]) quedan bajo la curva y los de
  // contorno (aₙ en [n, n + 1]) encima. Se arrastran los índices que faltan en Σ ≤ ∫₁ᴺ f ≤ Σ.
  //   params { k, N, et, lx, ly, B, metas, fichas, trampas, mira: [2], ok }
  const C3 = { x: 34, y: 22, w: 280, h: 114 };
  XG.rotula('prueba-integral-encaje', {
    slots: () => [{ x: 124, y: 170, w: 40, h: 28 }, { x: 278, y: 212, w: 40, h: 28 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => `$\\sum_{n=2}^{${p.N}} a_n \\le \\int_1^{${p.N}} f(x)\\,dx \\le \\sum_{n=1}^{${p.N - 1}} a_n$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, C3), F = x => p.k / x;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, ety: '' }) + INTK.rects(K, P, F, 1, p.N, p.N - 1, 'der', 'fn');
      for (let n = 1; n < p.N; n++) h += K.pl([[P.X(n), P.Y(0)], [P.X(n), P.Y(F(n))], [P.X(n + 1), P.Y(F(n))], [P.X(n + 1), P.Y(0)]], 'lg');
      h += INTK.curva(K, P, F, 'la gr', 0.9, P.x1) + K.t(P.X(p.lx), P.Y(p.ly), p.et, 's ta', 'start');
      h += K.t(8, 174, 'Σ aₙ desde n =', 's ta', 'start') + K.t(150, 174,`hasta ${p.N}  ≤  ∫₁${sup(p.N)} f(x) dx`, 's ta', 'start')
        + K.t(8, 216, `∫₁${sup(p.N)} f(x) dx  ≤  Σ aₙ desde n = 1 hasta`, 's ta', 'start');
      return h + K.f(f, INTK.rects(K, P, F, 1, p.N, p.N - 1, 'der', 'fa')
        + K.t(332, 14, `bajo la curva: a₂ … a${sub(p.N)} · encima: a₁ … a${sub(p.N - 1)}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- la cota de la suma: a₁ más el área bajo la curva desde 1
  // aₙ = c/nᵖ. Bajo la curva desde x = 1 caben a₂, a₃, …; a₁ queda afuera. Se sube la barra hasta la cota a₁ + ∫₁^∞ f que da la
  // prueba. Al comprobar, la barra se arma con a₁ y la integral, y se marca la suma verdadera.
  //   params { c, p, et, tI (TeX del integrando), mx, paso, ini, sol, solo (∫ sola), B, ok }
  const C4 = { x: 34, y: 34, w: 196, h: 176 }, CB = { x: 272, y: 34, w: 40, h: 176 };
  const suma4 = p => { let t = 0; const M = 20000; for (let n = 1; n <= M; n++) t += p.c / n ** p.p; return t + p.c / ((p.p - 1) * M ** (p.p - 1)); };
  XG.figura('prueba-integral-cota-suma', {
    ini: p => ({ A: p.ini }),
    manijas: p => { const Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB); return [{ k: 'A', min: 0, max: p.mx, paso: p.paso, rot: () => 's', en: v => [CB.x + CB.w / 2, Q.Y(v.A)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.A === p.sol,
    sol: p => ({ A: p.sol }),
    texto: p => `$\\sum a_n \\le a_1 + \\int_1^{\\infty} ${p.tI}\\,dx = ${T(p.c)} + ${T(p.solo)} = ${T(p.sol)}$`,
    alto: () => 250, pie: 'Sube la barra hasta la cota que da la prueba de la integral.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB), F = x => p.c / x ** p.p, bien = v.A === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.5, ety: '' }) + INTK.area(K, P, F, 1, P.x1, 'fn')
        + K.r(P.X(0), P.Y(F(1)), P.X(1) - P.X(0), P.Y(0) - P.Y(F(1)), 'fg', 0) + K.t(P.X(0.5), P.Y(F(1) / 2) + 4, 'a₁', 's tm')
        + INTK.rects(K, P, F, 1, 6, 5, 'der', 'fa') + INTK.curva(K, P, F, 'la gr', 1, P.x1) + K.t(8, 16, p.et, 's ta', 'start');
      h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Q.Y(v.A), CB.w, Q.Y(0) - Q.Y(v.A), 'fk', 0);
      for (let k = 0.5; k < p.mx; k += 0.5) h += K.l(CB.x, Q.Y(k), CB.x + CB.w, Q.Y(k), 'ls');
      for (let k = 0; k <= p.mx + 1e-9; k += 0.5) h += K.t(CB.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `tu cota: ${N(v.A)}`, 's tm');
      const s = suma4(p);
      return h + K.f(f, K.r(CB.x + 6, Q.Y(p.c), CB.w - 12, Q.Y(0) - Q.Y(p.c), 'fg', 0) + K.r(CB.x + 6, Q.Y(p.c + p.solo), CB.w - 12, Q.Y(p.c) - Q.Y(p.c + p.solo), 'fa', 0)
        + K.l(CB.x - 2, Q.Y(s), CB.x + CB.w + 2, Q.Y(s), 'lo gr') + K.t(CB.x - 6, Q.Y(s) - 6, `suma ≈ ${N(s)}`, 's to', 'end')
        + ojo(K, bien, `a₁ + ∫ = ${N(p.c)} + ${N(p.solo)} = ${N(p.sol)}`, 28));
    },
    lee: (v, p) => `Cota: $a_1 + \\int_1^{\\infty} ${p.tI}\\,dx = ${T(p.sol)}$; tu valor: $${T(v.A)}$`,
    aviso: (v, p) => {
      if (Math.abs(v.A - p.solo) < 1e-9) return 'Esa es solo la integral: los rectángulos bajo la curva empiezan en a₂, así que a₁ queda afuera y hay que sumarlo.';
      if (Math.abs(v.A - p.c) < 1e-9) return 'Ese es solo a₁: falta el área bajo la curva desde x = 1, que cubre a a₂, a₃, …';
      return v.A < p.sol ? 'Esa altura queda corta: la cota debe cubrir a₁ y todo el área bajo la curva desde x = 1.'
        : 'Esa altura sí cubre la suma, pero no es la cota de la prueba: a₁ más el área bajo la curva desde 1 da menos.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ series p: el exponente que queda en el denominador
  // El término es nᵃ/n^q = 1/n^(q − a). Se arrastra q por una regla; los términos y la curva cambian en vivo. Se busca el menor q de
  // la rejilla con el que la serie converge (q − a > 1). Al comprobar sale p = q − a y el veredicto.
  //   params { a, tn (término en la escena), mn, mx, paso, ini, sol, y1, ok }
  const C5 = { x: 34, y: 30, w: 280, h: 150 }, TY = 220, TX0 = 50, TX1 = 300;
  const tq = (p, q) => TX0 + (q - p.mn) / (p.mx - p.mn) * (TX1 - TX0);
  XG.figura('serie-p-exponente', {
    ini: p => ({ q: p.ini }),
    manijas: p => [{ k: 'q', min: p.mn, max: p.mx, paso: p.paso, rot: v => N(v.q, 1), en: v => [tq(p, v.q), TY], de: x => p.mn + (x - TX0) / (TX1 - TX0) * (p.mx - p.mn) }],
    ok: (v, p) => v.q === p.sol,
    sol: p => ({ q: p.sol }),
    texto: p => `$q = ${p.sol}$: el término es $\\tfrac{1}{n^{${T(p.sol - p.a)}}}$, una serie $p$ con $p = ${T(p.sol - p.a)} > 1$: converge`,
    alto: () => 250, pie: 'Arrastra q por la regla.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.5, y0: 0, y1: p.y1 }, C5), e = v.q - p.a, F = x => x ** -e, bien = v.q === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P, F, 'lg', 1, P.x1);
      for (let n = 1; n <= 12; n++) { const y = F(n); h += K.c(P.X(n), P.Y(Math.min(y, P.y1)), 4, y > P.y1 ? 'fg' : 'fa'); }
      h += K.t(8, 16, `término: ${p.tn}`, 's ta', 'start');
      h += K.l(TX0, TY, TX1, TY, 'lm') + K.t(TX0 - 10, TY + 4, 'q', 's tm', 'end');
      for (let q = p.mn; q <= p.mx + 1e-9; q += p.paso) h += K.l(tq(p, q), TY - 4, tq(p, q), TY + 4, 'lm') + K.t(tq(p, q), TY + 24, N(q), 's tm');
      return h + K.f(f, INTK.area(K, P, F, 1, P.x1, 'fa') + ojo(K, bien, `p = ${N(e)} ${e > 1 ? '> 1: converge' : '≤ 1: diverge'}`));
    },
    lee: (v, p) => `$q = ${T(v.q)}$: el término es $n^{${T(p.a - v.q)}}$, una serie $p$ con $p = ${T(v.q - p.a)}$`,
    aviso: (v, p) => {
      const e = v.q - p.a;
      if (Math.abs(e - 1) < 1e-9) return 'Con ese q el término queda 1/n: es la armónica, que diverge aunque sus términos bajen a 0.';
      if (e < 1) return 'Con ese q el exponente que queda abajo es menor que 1 (o los términos ni bajan a 0): la serie diverge.';
      return 'Con ese q la serie sí converge, pero hay un valor menor en la regla que también sirve.';
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- positiva y decreciente: desde dónde se puede usar la prueba
  // f(x) = ln x / x sube hasta x = e y luego baja. Se arrastra el inicio m por el eje: desde ahí se pinta la región. Se busca el menor
  // entero desde el que f es positiva y decreciente. Al comprobar se marca el tramo que sube, la cima y el veredicto de la integral.
  //   params { et, mn, mx, ini, sol, B, ok }
  const C6 = { x: 34, y: 30, w: 280, h: 170 };
  const F6 = x => Math.log(x) / x;
  XG.figura('prueba-integral-decreciente', {
    ini: p => ({ m: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C6); return [{ k: 'm', min: p.mn, max: p.mx, paso: 1, rot: () => 'm', en: v => [P.X(v.m), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$m = ${p.sol}$: $f'(x) = \\tfrac{1 - \\ln x}{x^2} < 0$ para $x > e$, y $\\int_{${p.sol}}^{\\infty} \\tfrac{\\ln x}{x}\\,dx = \\infty$: la serie diverge`,
    alto: () => 236, pie: 'Arrastra m por el eje: desde ahí se aplicaría la prueba.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C6), bien = v.m === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.1, ety: '' }) + INTK.area(K, P, F6, v.m, P.x1, 'fn')
        + K.l(P.X(v.m), P.Y(P.y0), P.X(v.m), P.Y(P.y1), 'lg gr d') + INTK.curva(K, P, F6, 'la gr', 1, P.x1);
      for (let n = 1; n <= 9; n++) h += K.c(P.X(n), P.Y(F6(n)), 4, 'fa');
      h += K.t(8, 16, p.et, 's ta', 'start');
      return h + K.f(f, INTK.curva(K, P, F6, 'lf gr', 1, Math.E) + K.c(P.X(Math.E), P.Y(1 / Math.E), 5, 'fo')
        + K.t(P.X(Math.E) + 8, P.Y(1 / Math.E) - 8, 'cima en x = e ≈ 2.72', 's to', 'start')
        + ojo(K, bien, bien ? `desde ${v.m} baja: ∫ = ∞, diverge` : v.m < p.sol ? `desde ${v.m} todavía sube` : `desde ${v.m} baja, pero hay uno menor`, 34));
    },
    lee: v => `$m = ${v.m}$; $f'(x) = \\tfrac{1 - \\ln x}{x^2} < 0$ solo cuando $x > e \\approx 2.72$`,
    aviso: (v, p) => (v.m === 1 ? 'Desde 1 no: f(1) = 0 y la curva sube hasta su cima. La prueba pide f positiva y decreciente.'
      : v.m < p.sol ? 'Entre ese punto y la cima la curva todavía sube: desde ahí no es decreciente.'
        : 'Desde ahí sí es decreciente, pero se pide el menor entero desde el que se cumple.'),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- el residuo: cuántos términos para un error pedido
  // aₙ = 1/nᵖ. Se arrastra N: a la izquierda los términos sumados y a la derecha la cola (rectángulos de aₙ con n > N), que cabe bajo
  // la curva desde N. Se busca el menor N con ∫_N^∞ f ≤ tol. Al comprobar sale el valor de la cota.
  //   params { p, tol, et, tI (TeX), y1, mn, mx, ini, sol, ok }
  const C7 = { x: 34, y: 30, w: 280, h: 160 };
  const cota7 = (p, n) => 1 / ((p.p - 1) * n ** (p.p - 1));
  XG.figura('prueba-integral-residuo', {
    ini: p => ({ N: p.ini }),
    manijas: p => { const P = INTK.plano({ x0: 0, x1: p.mx + 2, y0: 0, y1: p.y1 }, C7); return [{ k: 'N', min: p.mn, max: p.mx, paso: 1, rot: () => 'N', en: v => [P.X(v.N), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => `$R_N \\le \\int_N^{\\infty} ${p.tI}\\,dx = ${p.formula} \\le ${p.tol}$ desde $N = ${p.sol}$`,
    alto: () => 236, pie: 'Arrastra N: a la derecha queda la cola que falta sumar.',
    dib(v, K, p, f) {
      const x1 = p.mx + 2, P = INTK.plano({ x0: 0, x1, y0: 0, y1: p.y1 }, C7), F = x => x ** -p.p, b = cota7(p, v.N), bien = v.N === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.y1 / 3, etx: 'n', ety: '' }) + INTK.rects(K, P, F, 0, v.N, v.N, 'der', 'fg')
        + INTK.area(K, P, F, v.N, x1, 'fn') + INTK.rects(K, P, F, v.N, x1, x1 - v.N, 'der', 'fa')
        + INTK.curva(K, P, F, 'la gr', 1, x1) + K.t(8, 16, `${p.et}, error menor que ${N(p.tol, 4)}`, 's ta', 'start');
      return h + K.f(f, ojo(K, b <= p.tol + 1e-12, `∫${sub(v.N)}^∞ = ${N(b, 4)} ${b <= p.tol + 1e-12 ? '≤' : '>'} ${N(p.tol, 4)}`, 34)
        + K.t(332, 52, bien ? 'el menor N que lo garantiza' : b <= p.tol + 1e-12 ? 'sirve, pero no es el menor' : 'la cola puede pesar más', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$N = ${v.N}$: $R_N \\le \\int_{${v.N}}^{\\infty} ${p.tI}\\,dx = ${T(cota7(p, v.N))}$`,
    aviso: (v, p) => {
      const arriba = cota7(p, v.N) <= p.tol + 1e-12, abajo = cota7(p, v.N + 1) <= p.tol + 1e-12;
      if (!arriba && abajo) return 'Con ese N solo la integral desde N + 1 baja de la tolerancia, y esa es la cota de abajo del residuo. Para garantizar el error se integra desde N.';
      if (!arriba) return 'Con ese N la cola todavía puede pesar más que la tolerancia: hacen falta más términos.';
      return 'Con ese N el error ya queda bajo la tolerancia, pero se pide el menor N que lo garantiza.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: el robot que camina sumando los términos
  // En el paso n el robot avanza aₙ metros (1/n, 1/√n o 1/n²). Abajo, las barras de los pasos, que se achican. Se fija el número de
  // pasos y al soltar camina; se busca el primer paso con el que pasa la marca.
  //   tiro { q, et, k ('arm' | 'raiz' | 'cuad'), marca, max, cuenta }   (la meta es el primer n con Sₙ > marca)
  const paso8 = (k, n) => (k === 'arm' ? 1 / n : k === 'raiz' ? 1 / Math.sqrt(n) : 1 / (n * n));
  const S8 = (k, v) => { let s = 0; for (let n = 1; n <= v; n++) s += paso8(k, n); return s; };
  const meta8 = t => { let n = 1; while (S8(t.k, n) <= t.marca) n++; return n; };
  const TR = { x0: 30, x1: 320, y: 44 }, BB = { x: 30, y: 84, w: 290, h: 86 };
  XG.tiros('diverge-caminante', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `${v} pasos` }),
    meta: t => meta8(t), alto: 214, ms: 2200, pie: 'Fija el número de pasos y suelta: el robot camina.',
    dib(t, v, K, p, f) {
      const D = Math.max(t.marca * 1.25, S8(t.k, t.max)) * 1.05, X = d => TR.x0 + d / D * (TR.x1 - TR.x0);
      const w = BB.w / t.max, k = v == null ? 0 : v * f, j = Math.floor(k), pos = S8(t.k, j) + (j < (v || 0) ? (k - j) * paso8(t.k, j + 1) : 0);
      let h = K.l(TR.x0, TR.y, TR.x1, TR.y, 'lm');
      for (let d = 0; d <= D + 1e-9; d += 0.5) h += K.l(X(d), TR.y - 3, X(d), TR.y + 3, 'lm') + K.t(X(d), TR.y + 16, N(d), 's tm');
      h += K.l(X(t.marca), TR.y - 22, X(t.marca), TR.y + 4, 'lo gr') + K.t(X(t.marca) + 4, TR.y - 14, `${N(t.marca)} m`, 's to', 'start');
      h += K.c(X(pos), TR.y - 9, 7, 'fa');
      for (let n = 1; n <= t.max; n++) {
        const hb = paso8(t.k, n) * BB.h;
        h += K.r(BB.x + (n - 1) * w + 3, BB.y + BB.h - hb, w - 6, hb, n <= k + 1e-9 ? 'fa' : 'fn', 1) + K.t(BB.x + (n - 0.5) * w, BB.y + BB.h + 14, String(n), 's tm');
      }
      h += K.t(8, 16, `paso n: avanza ${t.et}`, 's ta', 'start');
      if (v == null) return h;
      const s = S8(t.k, v), bien = v === meta8(t);
      return h + K.t(332, 206, `tras ${N(k, 1)} pasos: ${N(pos)} m`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'end')
        + (f < 1 ? '' : K.t(8, 206, s > t.marca ? 'pasó la marca' : 'no llega', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => (S8(t.k, v) <= t.marca ? `Tras ${v} pasos lleva ${N(S8(t.k, v))} m: todavía no pasa la marca de ${N(t.marca)} m.`
      : `Tras ${v} pasos ya pasó la marca, pero la había pasado antes: se busca el primer paso.`),
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-33.js
// Cálculo Integral · juegos de la lección int-33 «Pruebas de comparación» (spec 2026-12-07-curso-calculo-integral). Con términos
// positivos: debajo de una serie que converge, converge (y la suma de encima es un techo); encima de una que diverge, diverge; en
// los otros dos sentidos no se concluye nada. En el límite: si aₙ/bₙ → L positivo y finito, las dos hacen lo mismo; con L = 0 solo
// sirve una bₙ que converge y con L = ∞ una que diverge. La serie de comparación sale de los términos que mandan. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = k => String(k).split('').map(c => SUP[+c] ?? c).join('');
  const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
  const marca = (bien, s) => K => K.t(332, 16, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------ el techo: la suma de la serie de encima acota la de abajo
  // aₙ = k/(bⁿ + m·n^q) va debajo de bₙ = k/bⁿ. Se arrastra el techo de la columna hasta la cota que da la comparación, Σ k/bⁿ
  // desde n = 1. Al comprobar se apilan las dos sumas: la de bₙ llega justo al techo y la de aₙ se queda debajo.
  //   params { k, b, m, q, mx, ini, sol, dy, ea, eb, ta, tb, trampas, ok }
  const C1 = { x: 34, y: 46, w: 176, h: 160 }, COL = { x: 252, y: 30, w: 48, h: 190 };
  const a1 = (p, n) => p.k / (p.b ** n + p.m * n ** p.q), b1 = (p, n) => p.k / p.b ** n;
  const parcial1 = (p, M) => { let s = 0; for (let n = 1; n <= M; n++) s += a1(p, n); return s; };
  const suma1 = p => parcial1(p, 200), techo1 = p => p.k / (p.b - 1);
  const Q1 = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, COL);
  XG.figura('cota-serie-techo', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const Q = Q1(p); return [{ k: 'c', min: 0, max: p.mx, paso: 0.25, en: v => [318, Q.Y(v.c)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$${p.ta} \\le ${p.tb}$ y $\\sum_{n=1}^{\\infty} ${p.tb} = \\tfrac{${T(p.k / p.b)}}{1 - 1/${p.b}} = ${T(techo1(p))}$: $\\sum a_n$ converge y no pasa de $${T(techo1(p))}$`,
    alto: () => 240, pie: 'Arrastra el techo de la columna a la cota que da la comparación.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: b1(p, 1) * 1.12 }, C1), Q = Q1(p), bien = v.c === p.sol, S = suma1(p), Sb = techo1(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, etx: 'n', ety: '' }) + K.t(8, 16, p.ea, 's ta', 'start') + K.t(8, 32, p.eb, 's tg', 'start');
      for (let n = 1; n <= 8; n++) {
        h += K.r(P.X(n) - 8, P.Y(b1(p, n)), 16, P.Y(0) - P.Y(b1(p, n)), 'fn', 0) + K.l(P.X(n) - 8, P.Y(b1(p, n)), P.X(n) + 8, P.Y(b1(p, n)), 'lg gr')
          + K.r(P.X(n) - 5, P.Y(a1(p, n)), 10, P.Y(0) - P.Y(a1(p, n)), 'fa', 0);
      }
      h += K.r(COL.x, COL.y, COL.w, COL.h, 'fn', 2) + K.t(COL.x + COL.w / 2, COL.y + COL.h + 16, 'sumas', 's tm');
      for (let k = 0; k <= p.mx + 1e-9; k += p.mx > 2 ? 1 : 0.5) h += K.l(COL.x, Q.Y(k), COL.x + COL.w, Q.Y(k), 'ls') + K.t(COL.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      if (f > 0) {
        h += K.r(COL.x + 4, Q.Y(Sb * f), 18, Q.Y(0) - Q.Y(Sb * f), 'fg', 0) + K.r(COL.x + 26, Q.Y(S * f), 18, Q.Y(0) - Q.Y(S * f), 'fa', 0);
        let sa = 0, sb = 0;
        for (let n = 1; n <= 6; n++) {
          sa += a1(p, n); sb += b1(p, n);
          if (sb <= Sb * f) h += K.l(COL.x + 4, Q.Y(sb), COL.x + 22, Q.Y(sb), 'lm');
          if (sa <= S * f) h += K.l(COL.x + 26, Q.Y(sa), COL.x + 44, Q.Y(sa), 'lm');
        }
      }
      h += K.l(COL.x - 8, Q.Y(v.c), COL.x + COL.w + 8, Q.Y(v.c), 'lo gr');
      return h + K.f(f, marca(bien, `Σbₙ = ${N(Sb)} · Σaₙ ≈ ${N(S)}`)(K));
    },
    lee: (v, p) => `Techo en $${T(v.c)}$; $\\sum b_n = ${T(techo1(p))}$ y $\\sum a_n \\approx ${T(Math.round(suma1(p) * 1000) / 1000)}$`,
    aviso: (v, p) => {
      if (p.trampas?.[String(v.c)]) return p.trampas[String(v.c)];
      if (v.c < suma1(p)) {
        let M = 1; while (parcial1(p, M) <= v.c) M++;
        return M === 1 ? `Ese techo no alcanza: el primer término de aₙ ya mide ${N(a1(p, 1))}.` : `Ese techo no alcanza: los primeros ${M} términos de aₙ ya suman ${N(parcial1(p, M))}.`;
      }
      if (v.c < p.sol) return 'Esa altura sí queda encima de la suma, pero ninguna cuenta lo garantiza: la cota sale de sumar la serie de encima.';
      return 'Esa altura también queda encima, pero no es la cota que da la comparación: suma la geométrica bₙ, que va encima.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- el sentido que sirve: armar la comparación directa
  // Arriba, los puntos de aₙ entre dos curvas; abajo, la frase «aₙ □ □ para todo n; Σ bₙ □ ⇒ Σ aₙ □». Solo un piso que diverge
  // permite concluir. Al comprobar se ilumina el piso.   params { term, ea, curvas: [{ c, et, lx, cls, tc }], metas, fichas,
  //   trampas, mira, piso (c del piso), fin, tx, ok }
  const TERM = { cos: n => (2 + Math.cos(n)) / n, sen: n => (3 + Math.sin(n)) / n };
  XG.rotula('cota-serie-sentido', {
    slots: () => [{ x: 64, y: 160, w: 44, h: 32 }, { x: 126, y: 160, w: 60, h: 32 }, { x: 96, y: 204, w: 84, h: 32 }, { x: 268, y: 204, w: 136, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 226,
    texto: p => p.tx,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 20.5, y0: 0, y1: 4.2 }, { x: 34, y: 30, w: 270, h: 100 }), a = TERM[p.term];
      let h = INTK.ejes(K, P, { dx: 5, dy: 1, etx: 'n', ety: '' }) + K.t(8, 16, p.ea, 's ta', 'start');
      for (const c of p.curvas) h += INTK.curva(K, P, x => c.c / x, c.c === p.piso ? (f > 0.5 ? 'lo gr' : c.cls) : c.cls, 0.2, 20.5) + K.t(P.X(c.lx), P.Y(c.c / c.lx) - 7, c.et, `s ${c.tc}`, 'start');
      for (let n = 1; n <= 20; n++) h += K.c(P.X(n), P.Y(a(n)), 2.6, 'fa');
      h += K.t(30, 165, 'aₙ', 'ta', 'start') + K.t(166, 165, 'para todo n ≥ 1', 's tm', 'start') + K.t(8, 209, 'Σ bₙ', 'ta', 'start') + K.t(144, 209, '⇒ Σ aₙ', 'ta', 'start');
      return h + K.f(f, K.t(332, 16, p.fin, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- los términos que mandan: de aₙ a la p-serie de comparación
  // aₙ es un cociente de polinomios. Se arrastran el término que manda arriba, el que manda abajo, la serie 1/nᵖ que queda y lo
  // que hace Σ aₙ. Al comprobar sale el límite del cociente.   params { ea, metas, fichas, trampas, mira, fin, tx, ok }
  XG.rotula('limite-cociente-dominante', {
    slots: () => [{ x: 86, y: 78, w: 64, h: 30 }, { x: 86, y: 122, w: 64, h: 30 }, { x: 268, y: 100, w: 72, h: 32 }, { x: 150, y: 170, w: 96, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.tx,
    fondo(K, p, f) {
      let h = K.t(170, 30, p.ea, 'ta') + K.t(8, 106, 'aₙ ≈', 'ta', 'start') + K.l(50, 100, 122, 100, 'la') + K.t(130, 104, '→ compara con', 's tm', 'start')
        + K.t(8, 175, '⇒ Σ aₙ', 'ta', 'start') + K.t(170, 50, 'para n grande, ¿qué término manda?', 's tm');
      return h + K.f(f, K.t(332, 175, p.fin, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- el nivel del cociente: L = lim aₙ/bₙ con bₙ = 1/nᵖ
  // Se arrastra una línea a la altura del límite del cociente. Al comprobar aparecen los puntos aₙ/bₙ (n = 1 … 30), que se
  // acercan a su límite.   params { num, den (coeficientes), p, mx, ini, sol, ea, eb, trampas, mira, fin, tx, ok }
  const C4 = { x: 44, y: 44, w: 244, h: 166 };
  const r4 = (p, n) => pol(p.num)(n) * n ** p.p / pol(p.den)(n);
  const P4 = p => INTK.plano({ x0: 0, x1: 30.5, y0: 0, y1: p.mx + 0.4 }, C4);
  XG.figura('limite-cociente-nivel', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = P4(p); return [{ k: 'L', min: 0, max: p.mx, paso: 0.5, rot: () => 'L', en: v => [310, P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => p.tx,
    alto: () => 240, pie: 'Arrastra la línea L a la altura del límite del cociente.',
    dib(v, K, p, f) {
      const P = P4(p), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 5, dy: 1, etx: 'n', ety: 'aₙ/bₙ' }) + K.t(8, 16, p.ea, 's ta', 'start') + K.t(8, 32, p.eb, 's tg', 'start');
      h += K.l(P.X(0), P.Y(v.L), P.X(30.5) + 10, P.Y(v.L), 'lo gr') + K.t(P.X(30.5) - 4, P.Y(v.L) - 6, `L = ${N(v.L, 1)}`, 's to', 'end');
      if (f > 0) {
        const M = Math.max(1, Math.round(30 * f));
        for (let n = 1; n <= M; n++) h += K.c(P.X(n), P.Y(Math.min(r4(p, n), P.y1)), 2.6, 'fa');
        h += K.l(P.X(0), P.Y(p.sol), P.X(30.5), P.Y(p.sol), 'lg d');
      }
      return h + K.f(f, marca(bien, p.fin)(K));
    },
    lee: (v, p) => `Tu $L = ${T(v.L)}$; el cociente $\\tfrac{a_n}{b_n}$ tiende a $${T(p.sol)}$`,
    aviso: (v, p) => p.trampas?.[String(v.L)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------- límite 0 o ∞: qué serie p sirve para aₙ = ln n / n^d
  // Se elige con la regla el exponente p de bₙ = 1/nᵖ. El cociente es ln n · n^(p − d): tiende a 0 si p < d y a ∞ si p ≥ d. Solo
  // concluye L = 0 con Σ bₙ convergente (p > 1) o L = ∞ con Σ bₙ divergente. Al comprobar se dibuja el cociente.
  //   params { d, pmax, ini, sol, ok }
  const PA5 = INTK.plano({ x0: 1.5, x1: 12.5, y0: 0, y1: 0.32 }, { x: 40, y: 40, w: 260, h: 92 });
  const PR5 = INTK.plano({ x0: 1.5, x1: 12.5, y0: 0, y1: 3 }, { x: 40, y: 160, w: 260, h: 44 });
  const lim5 = (p, k) => (k < p.d ? 0 : Infinity);
  const sirve5 = (p, k) => (lim5(p, k) === 0 ? k > 1 : k <= 1);
  const dice5 = (p, k) => `L = ${lim5(p, k) === 0 ? '0' : '∞'}, Σ 1/n${sup(k)} ${k > 1 ? 'converge' : 'diverge'}${sirve5(p, k) ? '' : ': nada'}`;
  XG.figura('limite-cociente-cero', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.pmax, paso: 1, et: 'exponente p de bₙ = 1/nᵖ' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `Con $p = ${p.sol}$: $\\tfrac{a_n}{b_n} = \\tfrac{\\ln n}{n^{${p.d - p.sol}}} \\to 0$ y $\\sum \\tfrac{1}{n^{${p.sol}}}$ converge, así que $\\sum \\tfrac{\\ln n}{n^{${p.d}}}$ converge`,
    alto: () => 260, pie: 'Mueve la regla para elegir el exponente p.',
    dib(v, K, p, f) {
      const a = n => Math.log(n) / n ** p.d, b = x => 1 / x ** v.k, bien = v.k === p.sol;
      let h = INTK.ejes(K, PA5, { dx: 2, dy: 0.1, etx: 'n', ety: '' }) + K.t(8, 16, `aₙ = ln n / n${sup(p.d)}`, 's ta', 'start')
        + K.t(8, 32, v.k === 0 ? 'bₙ = 1 (va por fuera, arriba)' : `bₙ = 1/n${sup(v.k)}`, 's tg', 'start');
      h += INTK.curva(K, PA5, b, 'lg gr', 1.5, 12.5);
      for (let n = 2; n <= 12; n++) h += K.c(PA5.X(n), PA5.Y(a(n)), 2.6, 'fa');
      if (f > 0) {
        h += K.l(PR5.X(1.5), PR5.Y(0), PR5.X(12.5), PR5.Y(0), 'lm') + K.l(PR5.X(1.5), PR5.Y(0), PR5.X(1.5), PR5.Y(3), 'lm') + K.t(36, PR5.Y(1.5) + 4, 'aₙ/bₙ', 's tm', 'end');
        const M = 2 + Math.round(10 * f);
        for (let n = 2; n <= M; n++) { const r = Math.log(n) * n ** (v.k - p.d); h += K.c(PR5.X(n), PR5.Y(Math.min(r, 3)), 2.6, r > 3 ? 'ff' : 'fo'); }
      }
      return h + K.f(f, marca(bien, dice5(p, v.k))(K));
    },
    lee: (v, p) => `$p = ${v.k}$: $\\tfrac{a_n}{b_n} = \\ln n \\cdot n^{${v.k - p.d}} \\to ${lim5(p, v.k) === 0 ? '0' : '\\infty'}$ y $\\sum \\tfrac{1}{n^{${v.k}}}$ ${v.k > 1 ? 'converge' : 'diverge'}`,
    aviso: (v, p) => {
      if (lim5(p, v.k) === 0 && v.k <= 1) return `Con p = ${v.k} el cociente tiende a 0, pero Σ bₙ diverge: ser más chica que una serie que diverge no dice nada. Sube p.`;
      if (lim5(p, v.k) === Infinity && v.k > 1) return `Con p = ${v.k} el cociente crece sin fin y Σ bₙ converge: ser más grande que una serie que converge no dice nada. Baja p.`;
      return 'Busca una p con la que el cociente vaya a 0 y la serie 1/nᵖ converja.';
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- la geométrica del mismo tamaño: aₙ = (Bⁿ + c)/(Dⁿ + e) y rⁿ
  // Se arrastra la curva rⁿ (su manija en n = 1) hasta la razón r con la que aₙ/rⁿ tiende a un número positivo. Al comprobar
  // sale a qué tiende el cociente.   params { B, c, D, e, ini, sol, ea, ok }
  const P6 = INTK.plano({ x0: 0, x1: 8.5, y0: 0, y1: 1.12 }, { x: 40, y: 40, w: 260, h: 170 });
  const a6 = (p, n) => (p.B ** n + p.c) / (p.D ** n + p.e);
  const va6 = (p, r) => (Math.abs(r - p.sol) < 1e-9 ? 'L = 1' : r < p.sol ? 'L = ∞' : 'L = 0');
  XG.figura('limite-cociente-razon', {
    ini: p => ({ r: p.ini }),
    manijas: () => [{ k: 'r', min: 0.05, max: 1, paso: 0.05, rot: () => 'r', en: v => [P6.X(1), P6.Y(v.r)], de: (x, y) => P6.y(y) }],
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = \\tfrac{${p.B}}{${p.D}}$: $\\tfrac{a_n}{r^n} \\to 1$ y $\\sum \\left(\\tfrac{${p.B}}{${p.D}}\\right)^n$ converge, así que $\\sum a_n$ converge`,
    alto: () => 240, pie: 'Arrastra la curva rⁿ desde su punto en n = 1.',
    dib(v, K, p, f) {
      const bien = v.r === p.sol;
      let h = INTK.ejes(K, P6, { dx: 1, dy: 0.25, etx: 'n', ety: '' }) + K.t(8, 16, p.ea, 's ta', 'start') + K.t(8, 32, `bₙ = rⁿ con r = ${N(v.r)}`, 's tg', 'start');
      h += INTK.curva(K, P6, x => v.r ** x, 'lg gr', 1, 8.5);
      for (let n = 1; n <= 8; n++) h += K.c(P6.X(n), P6.Y(a6(p, n)), 3, 'fa');
      if (f > 0) for (let n = 1; n <= 8; n++) h += K.f(f, K.t(P6.X(n), P6.Y(a6(p, n)) - 8, N(a6(p, n) / v.r ** n, 1), 's to'));
      return h + K.f(f, marca(bien, `aₙ/rⁿ: ${va6(p, v.r)}`)(K));
    },
    lee: (v, p) => `$r = ${T(v.r)}$: $\\tfrac{a_n}{r^n}$ tiende a $${Math.abs(v.r - p.sol) < 1e-9 ? '1' : v.r < p.sol ? '\\infty' : '0'}$`,
    aviso: (v, p) => {
      if (v.r === 1) return 'Con r = 1 la «geométrica» es 1 + 1 + 1 + …, que diverge: el cociente va a 0 y no dice nada.';
      if (v.r < p.sol) return `Con r = ${N(v.r)} la geométrica baja más rápido que aₙ: el cociente aₙ/rⁿ crece sin fin. Sube r.`;
      return `Con r = ${N(v.r)} el cociente va a 0: serviría para mostrar que converge, pero no es del mismo tamaño. Mira qué base manda en aₙ.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: cuántos términos sumar para que la cola sea pequeña
  // aₙ ≤ k/bⁿ, así que lo que falta después de sumar N términos (la cola) es a lo más k/((b − 1)·bᴺ). Se fija N y al soltar se
  // suman los términos: la barra de la cola se encoge frente a la línea de tolerancia.
  //   tiro { q, et, k, b, tol, T, Tmax, ec, cuenta }
  const cola = (t, s) => t.k / ((t.b - 1) * t.b ** s);
  XG.tiros('cota-serie-cola', {
    perilla: t => ({ et: t.et, min: 0, max: t.Tmax, cara: v => v, lee: v => `N = ${v}` }),
    meta: t => t.T, alto: 214, ms: 2000, pie: 'Fija cuántos términos sumar y suelta.',
    dib(t, v, K, p, f) {
      const s = v == null ? 0 : v * f, n = Math.floor(s + 1e-9), R = cola(t, s), U = 80, X0 = 40;
      let h = K.t(8, 16, t.ea, 's ta', 'start') + K.t(332, 16, t.ec, 's tg', 'end');
      for (let k = 1; k <= t.Tmax; k++) h += K.r(10 + k * 28, 30, 24, 22, k <= n ? 'fa' : 'fn', 3) + K.t(22 + k * 28, 66, String(k), 's tm');
      h += K.t(8, 46, 'n', 's tm', 'start');
      h += K.r(X0, 96, U * Math.min(R / t.tol, 3.4), 26, R < t.tol ? 'fo' : 'fg', 3) + K.l(X0 + U, 84, X0 + U, 134, 'lf gr d')
        + K.t(X0 + U, 150, `tolerancia ${N(t.tol, 4)}`, 's tf') + K.t(X0, 88, 'cola', 's tm', 'start');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(8, 180, `sumados: ${n} términos`, 's tm', 'start')
        + K.t(332, 180, `cola ≤ ${N(R, 5)}`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v === 0) return 'Sin sumar ningún término, lo que falta es toda la serie.';
      if (v < t.T) return `Con N = ${v} la cola puede medir hasta ${N(cola(t, v), 5)}: más que ${N(t.tol, 4)}.`;
      return `Con N = ${v} alcanza, pero con N = ${v - 1} ya bastaba: se pide el menor N.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-34.js
// Cálculo Integral · juegos de la lección int-34 «Series alternantes» (spec 2026-12-07-curso-calculo-integral). Una serie
// alternante Σ(−1)ⁿ⁺¹bₙ converge si bₙ baja (desde algún n) y bₙ → 0 (Leibniz); su suma queda entre dos sumas parciales seguidas,
// así que el error de Sₙ es menor que el primer término omitido bₙ₊₁; converge absolutamente si Σbₙ converge y condicionalmente
// si no, y una condicional reordenada cambia de suma. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con
// INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');
  const pol = (c, n) => c.reduce((s, a, i) => s + a * n ** i, 0);
  const cociente = p => n => pol(p.num, n) / pol(p.den, n);        // bₙ = (polinomio)/(polinomio) en n
  const parcial = (b, n) => { let s = 0; for (let k = 1; k <= n; k++) s += (k % 2 ? 1 : -1) * b(k); return s; };
  const marca = (K, bien, s, x = 332, y = 16) => K.t(x, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------------- el salto final: bₙ no va a 0
  // Los términos bₙ como puntos; se arrastra una línea horizontal a la altura a la que se acercan. Al comprobar sale el límite y el
  // veredicto: si no es 0, las sumas parciales saltan para siempre y la serie diverge aunque alterne.
  //   params { num, den (bₙ en n), eb, L (límite), Ltex, mx, paso, nmax, cero, mira, ok }
  const C1 = { x: 34, y: 30, w: 250, h: 186 };
  const plano1 = p => INTK.plano({ x0: 0, x1: p.nmax + 1, y0: 0, y1: p.mx }, C1);
  XG.figura('alternante-salto-final', {
    ini: p => ({ L: p.mx }),
    manijas: p => { const P = plano1(p); return [{ k: 'L', min: 0, max: p.mx, paso: p.paso, rot: () => 'L', en: v => [P.X(p.nmax + 1) + 20, P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.L,
    sol: p => ({ L: p.L }),
    texto: p => `$\\lim b_n = ${p.Ltex} \\neq 0$: los saltos no se achican y la serie diverge`,
    alto: () => 250, pie: 'Arrastra la línea L a la altura a la que se acercan los puntos.',
    dib(v, K, p, f) {
      const P = plano1(p), b = cociente(p), bien = v.L === p.L;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.paso * 2, etx: 'n', ety: 'bₙ', rejilla: true });
      for (let n = 1; n <= p.nmax; n++) h += K.c(P.X(n), P.Y(b(n)), 4, 'fa');
      h += K.l(P.X(0), P.Y(v.L), P.X(p.nmax + 1) + 20, P.Y(v.L), 'lo gr d') + K.t(8, 16, `bₙ = ${p.eb}`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(0), P.Y(p.L), P.X(p.nmax + 1), P.Y(p.L), 'lg gr') + K.t(P.X(p.nmax + 1), P.Y(p.L) - 8, `lím = ${p.Ltex}`, 's tg', 'end')
        + K.t(8, 240, `Sₙ salta ±${p.Ltex} sin parar: diverge`, 's tf', 'start') + marca(K, bien, `L = ${N(v.L)}`));
    },
    lee: (v, p) => `Tu línea: $L = ${T(v.L)}$; $\\lim b_n = ${p.Ltex}$`,
    aviso: (v, p) => (v.L === 0 ? p.cero : p.mira),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- desde dónde bajan: la condición de Leibniz
  // Las barras bₙ; se arrastra la bandera al primer n desde el que ya nunca suben. Al comprobar se marcan los pasos en que suben.
  //   params { num, den, eb, nmax, mx (bandera máxima), sol, ok }
  const C2 = { x: 34, y: 40, w: 280, h: 150 };
  const plano2 = p => { const b = cociente(p); let hi = 0; for (let n = 1; n <= p.nmax; n++) hi = Math.max(hi, b(n)); return INTK.plano({ x0: 0.3, x1: p.nmax + 0.7, y0: 0, y1: hi * 1.2 }, C2); };
  const sube = (p, desde) => { const b = cociente(p); for (let k = desde; k < p.nmax + 6; k++) if (b(k + 1) > b(k)) return k; return 0; };
  XG.figura('alternante-desde', {
    ini: p => ({ N: p.mx }),
    manijas: p => { const P = plano2(p); return [{ k: 'N', min: 1, max: p.mx, paso: 1, rot: () => 'N', en: v => [P.X(v.N), P.Y(0) + 34], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => { const b = cociente(p), s = p.sol; return `Desde $n = ${s}$: $b_{${s - 1}} \\approx ${T(b(s - 1))} < b_{${s}} \\approx ${T(b(s))}$, y de ahí en adelante $b_{n+1} \\le b_n$`; },
    alto: () => 250, pie: 'Arrastra la bandera N al primer n desde el que las barras ya no suben.',
    dib(v, K, p, f) {
      const P = plano2(p), b = cociente(p), n0 = Math.round(v.N), bien = v.N === p.sol, w = (P.X(1) - P.X(0)) * 0.6;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0, etx: 'n', ety: '' }) + K.t(8, 16, `bₙ = ${p.eb}`, 's ta', 'start');
      for (let n = 1; n <= p.nmax; n++) h += K.r(P.X(n) - w / 2, P.Y(b(n)), w, P.Y(0) - P.Y(b(n)), n >= n0 ? 'fa' : 'fn', 2);
      h += K.l(P.X(n0) - w / 2 - 3, P.Y(0) + 20, P.X(n0) - w / 2 - 3, P.Y(P.y1), 'lo d');
      let r = '';
      for (let n = 1; n < p.nmax; n++) if (b(n + 1) > b(n)) r += K.l(P.X(n), P.Y(b(n)) - 6, P.X(n + 1), P.Y(b(n + 1)) - 6, 'lf gr');
      const s = p.sol;
      r += K.t(8, 32, `b${sub(s - 1)} ≈ ${N(b(s - 1), 3)} < b${sub(s)} ≈ ${N(b(s), 3)} > b${sub(s + 1)} ≈ ${N(b(s + 1), 3)}`, 's to', 'start');
      return h + K.f(f, r + marca(K, bien, `N = ${n0}`));
    },
    lee: (v, p) => { const b = cociente(p), n = Math.round(v.N); return `$b_{${n}} \\approx ${T(b(n))}$, $b_{${n + 1}} \\approx ${T(b(n + 1))}$`; },
    aviso: (v, p) => {
      const b = cociente(p);
      if (v.N < p.sol) { const k = sube(p, v.N); return `De n = ${k} a n = ${k + 1} todavía suben: b${sub(k)} ≈ ${N(b(k), 3)} < b${sub(k + 1)} ≈ ${N(b(k + 1), 3)}.`; }
      return `Desde n = ${v.N} sí bajan, pero ya bajaban desde antes: busca el primer n desde el que nunca vuelven a subir.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- la horquilla: S entre dos sumas seguidas
  // Las sumas parciales S₁ … Sₙ en escalera (cada fila es un salto). Se arrastran a y b a dos de ellas para encerrar la suma S en el
  // intervalo más estrecho. Al comprobar sale S y el ancho de la horquilla.   params { c, d (bₙ = 1/(c·n + d)), eb, n, S, eS, Stex, ok }
  const bh = p => n => 1 / (p.c * n + p.d);
  const sumas = p => { const b = bh(p), s = [0]; for (let k = 1; k <= p.n; k++) s.push(s[k - 1] + (k % 2 ? 1 : -1) * b(k)); return s; };
  const plano3 = p => { const s = sumas(p).slice(1); const lo = Math.min(...s, p.S), hi = Math.max(...s, p.S), m = (hi - lo) * 0.12; return INTK.plano({ x0: lo - m, x1: hi + m, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 }); };
  const filaY = (p, k) => 40 + (k - 1) * Math.min(30, 160 / p.n);
  const solH = p => (p.n % 2 ? { a: p.n - 1, b: p.n } : { a: p.n, b: p.n - 1 });
  XG.figura('alternante-horquilla', {
    ini: () => ({ a: 1, b: 2 }),
    manijas: p => {
      const P = plano3(p), s = sumas(p);
      const cerca = (x, y) => { let m = 1, dm = Infinity; for (let k = 1; k <= p.n; k++) { const d = Math.hypot(P.X(s[k]) - x, filaY(p, k) - y); if (d < dm) { dm = d; m = k; } } return m; };
      return ['a', 'b'].map(q => ({ k: q, min: 1, max: p.n, paso: 1, rot: () => q, en: v => [P.X(s[Math.round(v[q])]), filaY(p, Math.round(v[q]))], de: (x, y) => cerca(x, y) }));
    },
    ok: (v, p) => { const s = solH(p); return v.a === s.a && v.b === s.b; },
    sol: p => solH(p),
    texto: p => { const s = solH(p); return `$S_{${s.a}} < S < S_{${s.b}}$: la horquilla mide $b_{${p.n}} = ${T(bh(p)(p.n))}$ y $S = ${p.Stex} \\approx ${T(p.S)}$`; },
    alto: () => 250, pie: 'Arrastra a y b a dos sumas parciales: a la de la izquierda y b la de la derecha.',
    dib(v, K, p, f) {
      const P = plano3(p), s = sumas(p), a = Math.round(v.a), bb = Math.round(v.b), yE = 226;
      const s0 = solH(p), bien = v.a === s0.a && v.b === s0.b;
      let h = K.l(24, yE, 316, yE, 'lm') + K.t(8, 16, `Σ(−1)ⁿ⁺¹·${p.eb}`, 's ta', 'start');
      for (const t of INTK.marcas(P.x0, P.x1, 0.1)) h += K.l(P.X(t), yE - 3, P.X(t), yE + 3, 'lm') + K.t(P.X(t), yE + 16, N(t, 1), 's tm');
      const x1 = Math.min(P.X(s[a]), P.X(s[bb])), x2 = Math.max(P.X(s[a]), P.X(s[bb]));
      h += K.r(x1, yE - 8, Math.max(1, x2 - x1), 16, 'fn', 0);
      for (let k = 1; k <= p.n; k++) {
        const y = filaY(p, k), xa = P.X(Math.max(P.x0, s[k - 1])), xb = P.X(s[k]);
        h += K.l(xa, y, xb, y, 'lm') + K.c(xb, y, 4, 'fa') + K.t(xb + (k % 2 ? 10 : -10), y + 4, `S${sub(k)}`, 's ta', k % 2 ? 'start' : 'end');
      }
      for (const k of [a, bb]) h += K.l(P.X(s[k]), filaY(p, k), P.X(s[k]), yE, 'lo d');
      return h + K.f(f, K.l(P.X(p.S), 30, P.X(p.S), yE + 4, 'lg gr') + K.t(P.X(p.S), yE - 12, `S = ${p.eS}`, 's tg')
        + marca(K, bien, `ancho ${N(Math.abs(s[a] - s[bb]), 3)}`));
    },
    lee: (v, p) => { const s = sumas(p), a = Math.round(v.a), b = Math.round(v.b); return `$S_{${a}} \\approx ${T(s[a])}$, $S_{${b}} \\approx ${T(s[b])}$; $S \\approx ${T(p.S)}$`; },
    aviso: (v, p) => {
      const s = sumas(p), a = s[v.a], b = s[v.b], adentro = Math.min(a, b) < p.S && p.S < Math.max(a, b);
      if (v.a === v.b) return 'a y b están en la misma suma parcial: así no encierras nada.';
      if (a > b) return 'Al revés: a va en la suma de la izquierda (la menor) y b en la de la derecha.';
      if (!adentro) return 'La suma S no queda ahí. Tras cada salto la suma parcial se pasa al otro lado de S: S queda entre dos sumas seguidas.';
      if (Math.abs(v.a - v.b) === 1) return 'S sí queda entre esas dos sumas seguidas, pero las dos últimas la encierran más cerca: cada salto achica la horquilla.';
      return 'Esas sumas sí encierran S, pero hay dos sumas seguidas que la encierran más cerca.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- absoluta o condicional: el exponente p
  // Σ(−1)ⁿ⁺¹/nᵖ arriba (sus sumas parciales) y Σ1/nᵖ abajo. Se desliza p. Al comprobar se dice qué hace cada una y el veredicto.
  //   params { mn, mx, paso, sol, ini, ok }
  const CA = { x: 34, y: 28, w: 280, h: 76 }, CB = { x: 34, y: 122, w: 280, h: 76 };
  const veredicto = p => (p <= 0 ? 'diverge' : p <= 1 ? 'condicional' : 'absoluta');
  XG.figura('alternante-perilla-p', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: p.mn, max: p.mx, paso: p.paso, et: 'exponente p' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: $\\sum \\tfrac{(-1)^{n+1}}{n}$ converge por Leibniz y $\\sum \\tfrac{1}{n}$ diverge; con $p > 1$ ya es absoluta`,
    alto: () => 270, pie: 'Desliza p: arriba la serie alternante, abajo la de los valores absolutos.',
    dib(v, K, p, f) {
      const q = v.p, A = INTK.plano({ x0: 0, x1: 41, y0: -0.1, y1: 1.1 }, CA), B = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 6 }, CB);
      let h = K.r(CA.x, CA.y, CA.w, CA.h, 'fn', 4) + K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 4), sa = 0, sb = 0;
      const pa = [], pb = [];
      for (let n = 1; n <= 40; n++) { const t = 1 / n ** q; sa += (n % 2 ? 1 : -1) * t; sb += t; pa.push([A.X(n), A.Y(sa)]); pb.push([B.X(n), B.Y(Math.min(sb, 6))]); }
      h += K.pl(pa, 'la gr') + K.pl(pb, 'lg gr') + K.t(CA.x + 6, CA.y + 14, 'Σ (−1)ⁿ⁺¹/nᵖ', 's ta', 'start') + K.t(CB.x + 6, CB.y + 14, 'Σ 1/nᵖ', 's tg', 'start')
        + K.t(CA.x + CA.w, CA.y - 6, `p = ${N(q)}`, 's tm', 'end');
      const vd = veredicto(q), bien = v.p === p.sol;
      return h + K.f(f, K.t(CA.x + CA.w - 6, CA.y + 14, q > 0 ? 'converge' : 'diverge', `s ${q > 0 ? 'to' : 'tf'}`, 'end')
        + K.t(CB.x + CB.w - 6, CB.y + 14, q > 1 ? 'converge' : 'diverge', `s ${q > 1 ? 'to' : 'tf'}`, 'end')
        + marca(K, bien, vd, 332, 222));
    },
    lee: (v, p) => `$p = ${T(v.p)}$: la serie ${veredicto(v.p) === 'diverge' ? 'diverge' : `converge ${veredicto(v.p) === 'absoluta' ? 'absolutamente' : 'condicionalmente'}`}`,
    aviso: (v, p) => {
      if (v.p <= 0) return 'Con p = 0 o menos los términos no van a 0: la serie diverge.';
      if (v.p < p.sol) return `Con p = ${N(v.p)} converge condicionalmente, pero hay un p mayor que también: busca el mayor.`;
      return `Con p = ${N(v.p)} la serie Σ 1/nᵖ converge (serie p con p > 1): la convergencia ya es absoluta.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- el análisis completo: arma el veredicto
  // Renglones de un análisis con huecos; se arrastran las fichas. Al comprobar sale la conclusión.
  //   params { lineas: [[texto, y]], slots, metas, fichas, trampas, mira, fin, ok }
  XG.rotula('alternante-leibniz-arma', {
    slots: p => p.slots, fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => p.sale,
    fondo(K, p, f) {
      let h = K.t(8, 16, p.serie, 's ta', 'start');
      for (const [t, y] of p.lineas) h += K.t(8, y, t, 's tm', 'start');
      return h + K.f(f, K.t(332, 214, p.fin, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- reordenar cambia la suma
  // La serie armónica alternante, reordenada: p positivos y luego un negativo. Sus sumas parciales se dibujan en vivo; la suma pasa a
  // ln 2 + ½·ln p. Se desliza p hasta la meta.   params { sol, mx, ini, meta (texto), ok }
  const CR = { x: 34, y: 30, w: 280, h: 160 };
  const reord = (p, bloques) => {
    const pts = []; let s = 0, i = 0, j = 0, t = 0;
    for (let b = 0; b < bloques; b++) {
      for (let k = 0; k < p; k++) { i++; s += 1 / (2 * i - 1); t++; pts.push([t / (p + 1), s]); }
      j++; s -= 1 / (2 * j); t++; pts.push([t / (p + 1), s]);
    }
    return pts;
  };
  const sumaR = p => Math.log(2) + Math.log(p) / 2;
  XG.figura('alternante-reordena', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: 1, max: p.mx, paso: 1, et: 'positivos por cada negativo' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: la suma reordenada es $\\ln 2 + \\tfrac{1}{2}\\ln ${p.sol} \\approx ${T(sumaR(p.sol))}$`,
    alto: () => 260, pie: 'Desliza p: cuántos positivos van antes de cada negativo.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 24, y0: 0, y1: 1.8 }, CR), q = Math.max(1, Math.round(v.p)), m = sumaR(p.sol), bien = v.p === p.sol;
      let h = INTK.ejes(K, P, { dx: 4, dy: 0.5, etx: '', ety: 'S' }) + K.t(P.X(24), P.Y(0) + 28, 'bloques', 's tm', 'end');
      h += K.l(P.X(0), P.Y(Math.log(2)), P.X(24), P.Y(Math.log(2)), 'lm d') + K.t(P.X(24), P.Y(Math.log(2)) + 14, 'ln 2: el orden de siempre', 's tm', 'end');
      h += K.l(P.X(0), P.Y(m), P.X(24), P.Y(m), 'lo gr d') + K.t(P.X(24), P.Y(m) - 6, `meta ≈ ${p.meta}`, 's to', 'end');
      h += K.pl([[P.X(0), P.Y(0)], ...reord(q, 24).map(([x, y]) => [P.X(x), P.Y(y)])], 'la gr');
      h += K.t(8, 16, `1 + 1/3 + … (${q}) − 1/2 + …  con p = ${q}`, 's ta', 'start');
      return h + K.f(f, marca(K, bien, `suma ≈ ${N(sumaR(q))}`, 332, 32));
    },
    lee: (v, p) => `Con $p = ${v.p}$: $\\ln 2 + \\tfrac{1}{2}\\ln ${v.p} \\approx ${T(sumaR(v.p))}$`,
    aviso: (v, p) => (v.p < p.sol ? `Con ${v.p} positivos por cada negativo la suma se queda en ≈ ${N(sumaR(v.p))}: faltan positivos.` : `Con ${v.p} positivos por cada negativo la suma llega a ≈ ${N(sumaR(v.p))}: te pasaste.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- en movimiento: la bola que va y viene
  // Una bola avanza b₁, retrocede b₂, avanza b₃… Se fija cuántos tramos y al soltar la bola los recorre. Al llegar se compara el primer
  // tramo que falta (la cota del error) con la tolerancia.   tiro { q, et, b: ['pot', k] | ['mitad'], eb, tol, n, cuenta }
  const btir = t => (t.b[0] === 'mitad' ? n => 1 / 2 ** (n - 1) : n => 1 / n ** t.b[1]);
  const PT = INTK.plano({ x0: -0.05, x1: 1.1, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 });
  XG.tiros('alternante-rebote', {
    perilla: t => ({ et: t.et, min: 0, max: 12, cara: v => v, lee: v => `${v} tramos` }),
    meta: t => t.n, alto: 220, ms: 2200, pie: 'Fija cuántos tramos y suelta: la bola los recorre.',
    dib(t, v, K, p, f) {
      const b = btir(t), yR = 96;
      let h = K.l(PT.X(0), yR, PT.X(1.05), yR, 'lm') + K.t(8, 16, `tramos: bₙ = ${t.eb}`, 's ta', 'start') + K.t(332, 16, `tolerancia ${t.tol} m`, 's tm', 'end');
      for (const x of [0, 0.5, 1]) h += K.l(PT.X(x), yR - 4, PT.X(x), yR + 4, 'lm') + K.t(PT.X(x), yR + 18, N(x, 1), 's tm');
      if (v == null) return h + K.c(PT.X(0), yR - 8, 7, 'fa');
      const hop = v * f, k = Math.floor(hop), u = hop - k, s0 = parcial(b, k), s1 = parcial(b, Math.min(v, k + 1));
      const x = k >= v ? parcial(b, v) : s0 + (s1 - s0) * u, alt = k >= v ? 0 : Math.sin(Math.PI * u) * 30 * b(k + 1);
      for (let i = 1; i <= Math.min(k, v); i++) h += K.c(PT.X(parcial(b, i)), yR, 2.5, 'fA');
      h += K.c(PT.X(x), yR - 8 - alt, 7, 'fa');
      if (f < 1) return h;
      const cota = b(v + 1), esc = 230 / Math.max(cota, t.tol), bien = v === t.n;
      h += K.r(PT.X(x - cota), yR - 3, Math.max(1, PT.X(x + cota) - PT.X(x - cota)), 6, 'fn', 0);
      h += K.t(8, 140, `falta b${sub(v + 1)} = ${N(cota, 4)}`, 's tm', 'start') + K.r(96, 130, cota * esc, 12, bien ? 'fa' : 'fg', 0)
        + K.t(8, 170, `tolerancia ${t.tol}`, 's tm', 'start') + K.r(96, 160, t.tol * esc, 12, 'fk', 0)
        + K.t(332, 204, cota < t.tol ? 'la bola ya está cerca de donde para' : 'todavía puede estar lejos', `s ${bien ? 'to' : 'tf'}`, 'end');
      return h;
    },
    falla: (t, v) => {
      const b = btir(t);
      if (v < t.n) return `Tras ${v} tramos el siguiente mide ${N(b(v + 1), 4)}, que no es menor que ${t.tol}: la bola aún puede estar lejos.`;
      if (v === t.n + 1) return `Con ${v} también basta, pero sobra uno: la cota es el primer tramo que falta, y con ${v - 1} ya medía ${N(b(v), 4)}.`;
      return `Con ${v} tramos basta, pero se pide el menor número: fíjate en el primer tramo que falta.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-35.js
// Cálculo Integral · juegos de la lección int-35 «Razón y raíz» (spec 2026-12-07-curso-calculo-integral). La prueba de la razón
// mira el límite L de |aₙ₊₁/aₙ| y la de la raíz el de ⁿ√|aₙ|: con L < 1 la serie converge (se porta como una geométrica de razón L),
// con L > 1 diverge y con L = 1 la prueba no decide. La razón va bien con factoriales ((n+1)! = (n+1)·n!) y la raíz con potencias
// n-ésimas. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const fact = n => { let s = 1; for (let k = 2; k <= n; k++) s *= k; return s; };
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const veredicto = L => (Math.abs(L - 1) < 1e-9 ? 'no decide' : L < 1 ? 'converge' : 'diverge');
  // Barras de los términos a₁ … aₙ en un plano (escaladas al más alto), con el índice debajo.
  function barras(K, P, vals, cls = 'fn', ver = vals.length) {
    let h = '';
    vals.forEach((a, i) => {
      if (i >= ver) return;
      const n = i + 1, y = Math.min(P.y1, Math.max(0, a));
      h += K.r(P.X(n - 0.3), P.Y(y), P.X(n + 0.3) - P.X(n - 0.3), P.Y(0) - P.Y(y), cls, 0);
    });
    return h;
  }

  // ------------------------------------------------------------------------- el cociente de vecinos: arrastrar la línea L
  // Arriba, los términos aₙ = nᵏ·rⁿ; abajo, los cocientes aₙ₊₁/aₙ (se ven los tres primeros). Se arrastra la línea L al límite de
  // los cocientes; al comprobar salen todos los cocientes, el límite y lo que dice la prueba.
  //   params { k, r (aₙ = nᵏ·rⁿ), et (texto de aₙ), tx (TeX de aₙ), mx (L máximo), ini, sol, trampas: { 'L': aviso }, mira, ok }
  const C1T = { x: 34, y: 26, w: 232, h: 66 }, C1R = { x: 34, y: 114, w: 232, h: 110 };
  const term1 = (p, n) => n ** p.k * p.r ** n, coc1 = (p, n) => term1(p, n + 1) / term1(p, n);
  const plano1 = p => INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: p.mx }, C1R);
  XG.figura('razon-serie-cociente', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const R = plano1(p); return [{ k: 'L', min: 0, max: p.mx, paso: 0.1, rot: () => 'L', en: v => [300, R.Y(v.L)], de: (x, y) => R.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `$L = \\lim \\tfrac{a_{n+1}}{a_n} = ${T(p.sol)}$: la serie ${veredicto(p.sol)}`,
    alto: () => 250, pie: 'Arrastra la línea L al límite de los cocientes.',
    dib(v, K, p, f) {
      const vals = Array.from({ length: 10 }, (_, i) => term1(p, i + 1)), hi = Math.max(...vals);
      const A = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: hi * 1.08 }, C1T), R = plano1(p), bien = v.L === p.sol;
      let h = K.t(8, 16, p.et, 's ta', 'start') + barras(K, A, vals) + K.l(C1T.x, A.Y(0), C1T.x + C1T.w, A.Y(0), 'lm')
        + INTK.ejes(K, R, { dx: 1, dy: p.mx > 2.2 ? 1 : 0.5, etx: 'n', ety: '' }) + K.t(C1R.x + 4, C1R.y - 6, 'aₙ₊₁ / aₙ', 's tm', 'start')
        + K.l(R.X(R.x0), R.Y(1), R.X(R.x1), R.Y(1), 'lf d') + K.t(R.X(R.x1) + 4, R.Y(1) + 4, '1', 's tf', 'start');
      for (let n = 1; n <= 10; n++) {
        const q = coc1(p, n), y = Math.min(p.mx, q), pt = K.c(R.X(n), R.Y(y), 4, 'fa');
        h += n <= 3 ? pt : K.f(f, pt);
      }
      h += K.l(R.X(R.x0), R.Y(v.L), R.X(R.x1), R.Y(v.L), 'la gr') + K.t(280, R.Y(v.L) - 6, `L = ${N(v.L)}`, 's ta', 'end');
      return h + K.f(f, K.l(R.X(R.x0), R.Y(p.sol), R.X(R.x1), R.Y(p.sol), 'lo d')
        + ojo(K, bien, `L = ${N(p.sol)}: ${veredicto(p.sol)}`));
    },
    lee: (v, p) => `Cocientes: $${[1, 2, 3, 10].map(n => T(coc1(p, n))).join(',\\ ')}$; tu $L = ${T(v.L)}$`,
    aviso: (v, p) => p.trampas?.[String(v.L)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- simplificar factoriales: armar la prueba de la razón
  // Arriba, los términos de aₙ = cⁿ/n! (crecen y después caen). Abajo se arman aₙ₊₁, el cociente simplificado, su límite y lo que
  // dice la prueba.   params { et, metas: [aₙ₊₁, cociente, L, veredicto], fichas, trampas: { 'i:ficha': aviso }, mira: [4], c, ok, tx }
  XG.rotula('razon-serie-factorial', {
    slots: () => [{ x: 200, y: 122, w: 140, h: 32 }, { x: 200, y: 162, w: 140, h: 32 }, { x: 122, y: 204, w: 70, h: 32 }, { x: 258, y: 204, w: 104, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 224,
    texto: p => `$\\tfrac{a_{n+1}}{a_n} = ${p.tx}$ y $L = 0$: la serie converge`,
    fondo(K, p, f) {
      const vals = Array.from({ length: 12 }, (_, i) => p.c ** (i + 1) / fact(i + 1)), hi = Math.max(...vals);
      const A = INTK.plano({ x0: 0.4, x1: 12.6, y0: 0, y1: hi * 1.1 }, { x: 34, y: 24, w: 296, h: 70 });
      let h = K.t(8, 16, p.et, 's ta', 'start') + barras(K, A, vals) + K.l(34, A.Y(0), 330, A.Y(0), 'lm');
      for (const n of [1, 4, 8, 12]) h += K.t(A.X(n), A.Y(0) + 12, `${n}`, 's tm');
      h += K.t(122, 127, 'aₙ₊₁ =', 'ta', 'end') + K.t(122, 167, 'aₙ₊₁ / aₙ =', 'ta', 'end') + K.t(80, 209, 'L =', 'ta', 'end') + K.t(196, 209, '→', 'ta');
      return h + K.f(f, K.t(332, 16, 'crecen, pero la razón → 0', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- la raíz n-ésima: la geométrica rⁿ que acompaña a los términos
  // Barras de aₙ = bₙⁿ con bₙ = (P₁n + P₀)/(Q₁n), y la curva rⁿ que pasa por la manija en n = 1. Se arrastra r al límite de
  // ⁿ√aₙ = bₙ; al comprobar salen los puntos bₙ, la línea del límite y lo que dice la prueba.
  //   params { b: [P0, P1, Q1], et, ini, sol, trampas, mira, ok }
  const C3 = { x: 40, y: 30, w: 250, h: 190 };
  const base3 = (p, n) => (p.b[1] * n + p.b[0]) / (p.b[2] * n), plano3 = () => INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 1.6 }, C3);
  XG.figura('raiz-serie-nivel', {
    ini: p => ({ r: p.ini }),
    manijas: () => { const P = plano3(); return [{ k: 'r', min: 0.1, max: 1.5, paso: 0.1, rot: () => 'r', en: v => [P.X(1), P.Y(v.r)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$\\sqrt[n]{a_n} = \\tfrac{${p.b[1]}n + ${p.b[0]}}{${p.b[2]}n} \\to ${T(p.sol)}$: la serie ${veredicto(p.sol)}`,
    alto: () => 250, pie: 'Arrastra r: la curva rⁿ cambia con él.',
    dib(v, K, p, f) {
      const P = plano3(), vals = Array.from({ length: 8 }, (_, i) => base3(p, i + 1) ** (i + 1)), bien = v.r === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.5, etx: 'n', ety: '' }) + K.t(8, 16, p.et, 's ta', 'start') + barras(K, P, vals)
        + K.l(P.X(P.x0), P.Y(1), P.X(P.x1), P.Y(1), 'lf d') + K.t(P.X(P.x1) + 4, P.Y(1) + 4, '1', 's tf', 'start')
        + INTK.curva(K, P, x => v.r ** x, 'la gr', 1, 8.5) + K.t(332, 36, `rⁿ con r = ${N(v.r)}`, 's ta', 'end');
      let pts = '';
      for (let n = 1; n <= 8; n++) pts += K.c(P.X(n), P.Y(Math.min(1.6, base3(p, n))), 4, 'fo');
      return h + K.f(f, pts + K.l(P.X(P.x0), P.Y(p.sol), P.X(P.x1), P.Y(p.sol), 'lo d') + K.t(P.X(8.5), P.Y(p.sol) - 6, 'ⁿ√aₙ', 's to', 'end')
        + ojo(K, bien, `L = ${N(p.sol)}: ${veredicto(p.sol)}`));
    },
    lee: (v, p) => `$\\sqrt[n]{a_n}$ en $n = 1, 2, 3$: $${[1, 2, 3].map(n => T(base3(p, n))).join(',\\ ')}$; tu $r = ${T(v.r)}$`,
    aviso: (v, p) => p.trampas?.[String(v.r)] || (v.r > p.sol ? `${p.mira} Tu r quedó por encima.` : `${p.mira} Tu r quedó por debajo.`),
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------- un parámetro: hasta dónde la razón asegura que converge cⁿ·(n!)²/(2n)!
  // Se arrastra c por una regla; las barras de los términos (escaladas a la más alta) cambian en vivo. Se busca el mayor c de la
  // regla con el que la prueba de la razón asegura la convergencia. Al comprobar sale L = c/4.
  //   params { mn, mx, paso, ini, sol, trampas, mira, ok }
  const term4 = (c, n) => c ** n * fact(n) ** 2 / fact(2 * n), reg4 = { x0: 34, x1: 306, y: 222 };
  const X4 = (p, c) => reg4.x0 + (c - p.mn) / (p.mx - p.mn) * (reg4.x1 - reg4.x0);
  XG.figura('razon-serie-frontera', {
    ini: p => ({ c: p.ini }),
    manijas: p => [{ k: 'c', min: p.mn, max: p.mx, paso: p.paso, rot: () => 'c', en: v => [X4(p, v.c), reg4.y], de: x => p.mn + (x - reg4.x0) / (reg4.x1 - reg4.x0) * (p.mx - p.mn) }],
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$\\tfrac{a_{n+1}}{a_n} = \\tfrac{c\\,(n+1)^2}{(2n+2)(2n+1)} \\to \\tfrac{c}{4}$: converge si $c < 4$; el mayor de la regla es $c = ${p.sol}$`,
    alto: () => 250, pie: 'Arrastra c por la regla: los términos cambian.',
    dib(v, K, p, f) {
      const vals = Array.from({ length: 12 }, (_, i) => term4(v.c, i + 1)), hi = Math.max(...vals);
      const A = INTK.plano({ x0: 0.4, x1: 12.6, y0: 0, y1: hi * 1.1 }, { x: 34, y: 40, w: 296, h: 130 }), L = v.c / 4, bien = v.c === p.sol;
      let h = K.t(8, 16, 'aₙ = cⁿ · (n!)² / (2n)!', 's ta', 'start') + K.t(8, 32, `términos con c = ${N(v.c)}`, 's tm', 'start')
        + barras(K, A, vals, 'fa') + K.l(34, A.Y(0), 330, A.Y(0), 'lm');
      for (const n of [1, 4, 8, 12]) h += K.t(A.X(n), A.Y(0) + 13, `${n}`, 's tm');
      h += K.l(reg4.x0, reg4.y, reg4.x1, reg4.y, 'lm');
      for (let c = p.mn; c <= p.mx + 1e-9; c += p.paso) h += K.l(X4(p, c), reg4.y - 4, X4(p, c), reg4.y + 4, 'lm');
      for (let c = Math.ceil(p.mn); c <= p.mx; c += 1) h += K.t(X4(p, c), reg4.y + 22, `${c}`, 's tm');
      return h + K.f(f, K.l(X4(p, 4), reg4.y - 12, X4(p, 4), reg4.y + 8, 'lf gr') + ojo(K, bien, `L = c/4 = ${N(L, 3)}: ${veredicto(L)}`));
    },
    lee: (v, p) => `$c = ${T(v.c)}$: $\\tfrac{a_{n+1}}{a_n} = \\tfrac{${T(v.c)}\\,(n+1)^2}{(2n+2)(2n+1)} \\to ${T(v.c / 4)}$`,
    aviso: (v, p) => p.trampas?.[String(v.c)] || (v.c > 4 ? 'Con ese c la razón da L > 1: los términos crecen y la serie diverge.' : p.mira),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- L = 1 no decide: una p-serie que converge y su razón
  // Arriba se arrastra p (los términos 1/nᵖ cambian); a la derecha, la línea L. Se busca una p con la que Σ 1/nᵖ converja y se fija
  // lo que da para ella la prueba de la razón. Al comprobar salen los cocientes (n/(n+1))ᵖ, que suben a 1.
  //   params { ini: { p, L }, sol: { p, L }, aviso: { L, p }, ok }
  const C5 = { x: 34, y: 60, w: 210, h: 100 }, C5R = { x: 34, y: 186, w: 210, h: 52 }, G5 = { x: 300, y0: 228, y1: 68, mx: 2 };
  const XP5 = p => 60 + (p - 0.5) / 2.5 * 190, YL5 = L => G5.y0 + L / G5.mx * (G5.y1 - G5.y0);
  XG.figura('razon-serie-empate', {
    ini: p => ({ ...p.ini }),
    manijas: () => [
      { k: 'p', min: 0.5, max: 3, paso: 0.5, rot: () => 'p', en: v => [XP5(v.p), 30], de: x => 0.5 + (x - 60) / 190 * 2.5 },
      { k: 'L', min: 0, max: 2, paso: 0.25, rot: () => 'L', en: v => [G5.x, YL5(v.L)], de: (x, y) => (y - G5.y0) / (G5.y1 - G5.y0) * G5.mx }],
    ok: v => v.L === 1 && v.p > 1,
    sol: p => ({ ...p.sol }),
    texto: () => '$p > 1$ y $L = \\lim \\left(\\tfrac{n}{n+1}\\right)^p = 1$: la razón no decide; converge por ser $p$-serie con $p > 1$',
    alto: () => 250, pie: 'Arrastra p arriba y L a la derecha.',
    dib(v, K, p, f) {
      const A = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: 1.05 }, C5), R = INTK.plano({ x0: 0.4, x1: 10.6, y0: 0, y1: 1.15 }, C5R), bien = v.L === 1 && v.p > 1;
      let h = K.l(60, 30, 250, 30, 'lm') + K.t(8, 34, 'p', 's ta', 'start');
      for (let q = 0.5; q <= 3; q += 0.5) h += K.l(XP5(q), 26, XP5(q), 34, 'lm') + K.t(XP5(q), 50, N(q, 1), 's tm');
      h += barras(K, A, Array.from({ length: 10 }, (_, i) => 1 / (i + 1) ** v.p)) + K.l(34, A.Y(0), 244, A.Y(0), 'lm')
        + K.t(244, C5.y + 12, `aₙ = 1/nᵖ, p = ${N(v.p)}`, 's ta', 'end');
      h += K.l(G5.x, G5.y0, G5.x, G5.y1, 'lm') + K.t(G5.x - 22, G5.y1 - 2, 'L', 's tm', 'end');
      for (let L = 0; L <= 2; L += 0.5) h += K.l(G5.x - 4, YL5(L), G5.x + 4, YL5(L), 'lm') + K.t(G5.x + 22, YL5(L) + 4, N(L), 's tm', 'start');
      let pts = K.l(R.X(R.x0), R.Y(1), R.X(R.x1), R.Y(1), 'lf d') + K.t(36, C5R.y - 4, '(n/(n+1))ᵖ', 's to', 'start');
      for (let n = 1; n <= 10; n++) pts += K.c(R.X(n), R.Y((n / (n + 1)) ** v.p), 3.5, 'fo');
      return h + K.f(f, pts + ojo(K, bien, bien ? 'L = 1 y converge' : `L = 1; ${v.p > 1 ? 'converge' : 'diverge'}`));
    },
    lee: v => `$p = ${T(v.p)}$: $\\left(\\tfrac{n}{n+1}\\right)^{${T(v.p)}} \\to 1$; tu $L = ${T(v.L)}$`,
    aviso: (v, p) => (v.L !== 1 ? p.aviso.L : p.aviso.p),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- potencias de exponente n²: la raíz deja una potencia n
  // Arriba, los términos de aₙ = (n/(n+1))^(n²); abajo se arman ⁿ√aₙ, su límite y lo que dice la prueba. Al comprobar salen los
  // valores de ⁿ√aₙ, que bajan hacia 1/e.   params { et, metas: [raíz, L, veredicto], fichas, trampas, mira: [3], ok }
  XG.rotula('raiz-serie-exponente', {
    slots: () => [{ x: 214, y: 136, w: 130, h: 32 }, { x: 214, y: 176, w: 70, h: 32 }, { x: 214, y: 214, w: 110, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 234,
    texto: () => '$\\sqrt[n]{a_n} = \\left(\\tfrac{n}{n+1}\\right)^n = \\tfrac{1}{(1 + 1/n)^n} \\to \\tfrac{1}{e} < 1$: la serie converge',
    fondo(K, p, f) {
      const vals = Array.from({ length: 8 }, (_, i) => ((i + 1) / (i + 2)) ** ((i + 1) ** 2));
      const A = INTK.plano({ x0: 0.4, x1: 8.6, y0: 0, y1: 0.62 }, { x: 34, y: 28, w: 296, h: 78 });
      let h = K.t(8, 16, p.et, 's ta', 'start') + barras(K, A, vals) + K.l(34, A.Y(0), 330, A.Y(0), 'lm');
      for (const n of [1, 4, 8]) h += K.t(A.X(n), A.Y(0) + 12, `${n}`, 's tm');
      h += K.t(140, 141, 'ⁿ√aₙ =', 'ta', 'end') + K.t(140, 181, 'L =', 'ta', 'end') + K.t(140, 219, 'la serie', 'ta', 'end');
      let pts = '';
      for (let n = 1; n <= 8; n++) pts += K.c(A.X(n), A.Y((n / (n + 1)) ** n), 4, 'fo');
      return h + K.f(f, pts + K.l(34, A.Y(1 / Math.E), 330, A.Y(1 / Math.E), 'lo d') + K.t(332, A.Y(1 / Math.E) - 4, '1/e ≈ 0.37', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------- en movimiento: la semana de más ventas, donde el cociente cruza el 1
  // Las ventas de cada semana son las de la anterior por rₙ = (P₁n + P₀)/(Q₁n + Q₀). Se fija la semana y al soltar las barras
  // crecen semana a semana: suben mientras rₙ > 1 y bajan cuando rₙ < 1. El tiro acierta si es la semana de más ventas.
  //   tiro { q, r: [P0, P1, Q0, Q1], T (semana pico), cuenta }
  const rq = (t, n) => (t.r[1] * n + t.r[0]) / (t.r[3] * n + t.r[2]);
  const ventas = t => { const a = [1]; for (let n = 1; n < 12; n++) a.push(a[n - 1] * rq(t, n)); return a; };
  const C7 = { x: 34, y: 34, w: 290, h: 140 };
  XG.tiros('razon-serie-pico', {
    perilla: () => ({ et: 'semana de más ventas', min: 0, max: 12, cara: v => v, lee: v => `semana ${v}` }),
    meta: t => t.T, alto: 214, ms: 2200, pie: 'Fija la semana y suelta: las ventas avanzan semana a semana.',
    dib(t, v, K, p, f) {
      const a = ventas(t), hi = Math.max(...a), A = INTK.plano({ x0: 0.4, x1: 12.6, y0: 0, y1: hi * 1.12 }, C7);
      let h = K.l(34, A.Y(0), 324, A.Y(0), 'lm') + K.t(8, 18, 'ventas por semana', 's tm', 'start');
      for (let n = 1; n <= 12; n += 1) h += K.t(A.X(n), A.Y(0) + 14, `${n}`, 's tm');
      const ver = v == null ? 1 : Math.min(12, 1 + Math.floor(f * 12));
      h += barras(K, A, a, 'fn', ver);
      if (v == null) return h;
      h += v >= 1 ? K.r(A.X(v - 0.4), C7.y, A.X(v + 0.4) - A.X(v - 0.4), A.Y(0) - C7.y, 'fA', 2) : '';
      const n = Math.max(1, ver - 1), r = rq(t, n);
      h += K.t(34, 204, `a${sub(n + 1)}/a${sub(n)} = ${N(r, 3)} ${r > 1 ? '> 1: sube' : '< 1: baja'}`, `s ${r > 1 ? 'ta' : 'tm'}`, 'start');
      if (f < 1) return h;
      const bien = v === t.T;
      return h + K.r(A.X(t.T - 0.3), A.Y(a[t.T - 1]), A.X(t.T + 0.3) - A.X(t.T - 0.3), A.Y(0) - A.Y(a[t.T - 1]), 'fo', 0)
        + K.t(332, 204, `pico: semana ${t.T} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v < 1) return 'Estira la perilla hasta una semana y suelta.';
      if (v < t.T) return `En la semana ${v} el cociente para pasar a la siguiente es ${N(rq(t, v), 3)} > 1: la semana ${v + 1} vende más.`;
      return `En la semana ${v} ya se vende menos que en la ${v - 1}: el cociente a${sub(v)}/a${sub(v - 1)} = ${N(rq(t, v - 1), 3)} < 1.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-36.js
// Cálculo Integral · juegos de la lección int-36 «Radio e intervalo de convergencia» (spec 2026-12-07-curso-calculo-integral).
// Una serie de potencias Σ cₙ(x − a)ⁿ es un polinomio que no termina; la prueba de la razón da un límite L = |x − a|/R y la serie
// converge si L < 1: en el intervalo de centro a y radio R. En los extremos L = 1 y la prueba no decide: cada extremo se revisa
// aparte. Casos R = 0 (solo el centro) y R = ∞ (toda la recta). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros),
// dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // Recta numérica de lo a hi entre los píxeles x0 y x1.
  const recta = (lo, hi, x0 = 24, x1 = 316) => ({ lo, hi, X: v => x0 + (v - lo) / (hi - lo) * (x1 - x0), x: px => lo + (px - x0) / (x1 - x0) * (hi - lo) });
  // Eje con marcas cada d (y el número debajo) a la altura y.
  function eje(K, L, y, d = 1, et = 'x') {
    let h = K.l(L.X(L.lo), y, L.X(L.hi), y, 'lm');
    for (let v = Math.ceil(L.lo / d - 1e-9) * d; v <= L.hi + 1e-9; v += d) h += K.l(L.X(v), y - 4, L.X(v), y + 4, 'lm') + K.t(L.X(v), y + 18, N(v), 's tm');
    return h + K.t(L.X(L.hi) + 3, y - 6, et, 's tm', 'start');
  }
  // Franja de convergencia de a − R a a + R sobre la recta (R = ∞: toda la recta; R = 0: solo el centro).
  function franja(K, L, y, a, R, cls = 'fa', ci = false, cd = false) {
    if (R === 0) return K.c(L.X(a), y, 6, cls);
    if (!Number.isFinite(R)) return K.r(L.X(L.lo), y - 6, L.X(L.hi) - L.X(L.lo), 12, cls, 3) + K.t(L.X(L.lo) - 2, y + 5, '←', 's ta', 'end') + K.t(L.X(L.hi) + 2, y + 5, '→', 's ta', 'start');
    const i = L.X(clamp(a - R, L.lo, L.hi)), d = L.X(clamp(a + R, L.lo, L.hi));
    return K.r(i, y - 6, d - i, 12, cls, 3) + K.t(i, y + 6, ci ? '[' : '(', 'ta') + K.t(d, y + 6, cd ? ']' : ')', 'ta');
  }
  const ojo = (bien, s, y = 16) => K => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  const intTex = (i, d, ci, cd) => `${ci ? '[' : '('}${T(i)}, ${T(d)}${cd ? ']' : ')'}`;
  const intTxt = (i, d, ci, cd) => `${ci ? '[' : '('}${N(i)}, ${N(d)}${cd ? ']' : ')'}`;

  // ----------------------------------------------------------------- donde la razón no decide: los extremos, L = 1
  // Serie Σ nᵏ (x − a)ⁿ / bⁿ (radio b). Se arrastra x por la recta; abajo, los diez primeros términos cambian en vivo (se achican,
  // crecen o se quedan iguales). Se busca un punto donde el límite de la razón vale 1. Al comprobar sale la franja y L.
  //   params { a, b, k, ef, tl (TeX de |x − a|/b), lo, hi, ini, centro (aviso si se midió R desde 0), ok }
  const W1 = 280;
  const L1 = p => recta(p.lo - 0.5, p.hi + 0.5);
  const termino = (p, x, n) => n ** p.k * ((x - p.a) / p.b) ** n;
  XG.figura('radio-conv-indeciso', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const L = L1(p); return [{ k: 'x', min: p.lo, max: p.hi, paso: 0.5, rot: () => 'x', en: v => [L.X(v.x), 56], de: x => L.x(x) }]; },
    ok: (v, p) => v.x === p.a - p.b || v.x === p.a + p.b,
    sol: p => ({ x: p.a + p.b }),
    texto: p => `$x = ${p.a - p.b}$ y $x = ${p.a + p.b}$: ahí $\\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right| = ${p.tl} = 1$ y la prueba de la razón no decide`,
    alto: () => W1, pie: 'Arrastra x: abajo cambian los términos de la serie.',
    dib(v, K, p, f) {
      const L = L1(p), Lv = Math.abs(v.x - p.a) / p.b, bien = Lv === 1, y0 = 182;
      let h = K.t(8, 18, p.ef, 's ta', 'start') + eje(K, L, 56) + K.c(L.X(p.a), 56, 4, 'fn');
      h += K.f(f, franja(K, L, 56, p.a, p.b, 'fo'));
      h += K.t(8, 104, 'los términos aₙ para n = 1, 2, …, 10', 's tm', 'start') + K.l(30, y0, 320, y0, 'lm');
      for (let n = 1; n <= 10; n++) {
        const t = termino(p, v.x, n), c = clamp(t, -2, 2), x = 34 + (n - 1) * 28, alto = Math.abs(c) * 32;
        h += K.r(x, c >= 0 ? y0 - alto : y0, 18, Math.max(alto, 0.5), 'fa', 2);
        if (Math.abs(t) > 2) h += K.t(x + 9, c > 0 ? y0 - alto - 4 : y0 + alto + 12, c > 0 ? '↑' : '↓', 's ta');
      }
      return h + K.f(f, K.t(8, W1 - 8, `L = ${N(Lv)}: ${Lv < 1 ? 'converge' : Lv > 1 ? 'diverge' : 'la razón no decide'}`, `s ${bien ? 'to' : 'tf'}`, 'start')
        + ojo(bien, bien ? 'L = 1' : `L = ${N(Lv)}`)(K));
    },
    lee: (v, p) => `$x = ${T(v.x)}$: $L = ${p.tl} = ${T(Math.abs(v.x - p.a) / p.b)}$`,
    aviso: (v, p) => {
      const d = Math.abs(v.x - p.a);
      if (v.x === p.a) return 'Ese es el centro: ahí todos los términos desde n = 1 son 0 y la serie converge sin dudas. Busca el borde.';
      if (Math.abs(v.x) === p.b) return p.centro;
      if (d < p.b) return `En x = ${N(v.x)} los términos se achican: el límite de la razón es menor que 1 y la prueba sí decide (converge).`;
      return `En x = ${N(v.x)} los términos crecen: el límite de la razón es mayor que 1 y la prueba sí decide (diverge).`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- armar la prueba de la razón: L, R, centro, intervalo
  // Se arrastran las fichas a «lím |aₙ₊₁/aₙ| =», «R =», «centro =» y «converge en»; al comprobar se pinta el intervalo en la recta.
  //   params { ef, a, R, lo, hi, metas, fichas, trampas: { 'lugar:ficha': aviso }, mira: [4], ok }
  XG.rotula('radio-conv-arma', {
    slots: () => [{ x: 254, y: 58, w: 132, h: 34 }, { x: 122, y: 106, w: 64, h: 34 }, { x: 290, y: 106, w: 64, h: 34 }, { x: 254, y: 154, w: 132, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 240,
    texto: p => `$\\lim \\left|\\tfrac{a_{n+1}}{a_n}\\right| = ${p.tL}$, $R = ${p.R}$, centro $${p.a}$: converge en $(${p.a - p.R}, ${p.a + p.R})$ y los extremos se revisan aparte`,
    fondo(K, p, f) {
      const L = recta(p.lo, p.hi);
      let h = K.t(8, 18, p.ef, 'ta', 'start')
        + K.t(8, 63, 'lím |aₙ₊₁ / aₙ| =', 's tm', 'start') + K.t(8, 111, 'radio R =', 's tm', 'start') + K.t(164, 111, 'centro =', 's tm', 'start')
        + K.t(8, 159, 'converge (sin extremos) en', 's tm', 'start') + eje(K, L, 204, 2);
      return h + K.f(f, franja(K, L, 204, p.a, p.R, 'fo') + K.c(L.X(p.a), 204, 4, 'fo'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el radio en una regla: de 0 a ∞
  // Una regla con radios posibles (0, 1/4, 1/3, 1/2, 1, 2, 3, 4, ∞). Al mover la manija, la franja de convergencia crece o se
  // achica alrededor del centro. Se busca el radio de la serie. Al comprobar sale el límite de la razón.
  //   params { a, ef, lim (texto del límite de la razón), ini, sol (índice), trampas: { índice: aviso }, mira, ok }
  const RS = [0, 1 / 4, 1 / 3, 1 / 2, 1, 2, 3, 4, Infinity], RT = ['0', '1/4', '1/3', '1/2', '1', '2', '3', '4', '∞'];
  const RTX = ['0', '\\tfrac{1}{4}', '\\tfrac{1}{3}', '\\tfrac{1}{2}', '1', '2', '3', '4', '\\infty'];
  const RX = k => 52 + k * 30;
  XG.figura('radio-conv-banda', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: 0, max: 8, paso: 1, rot: v => RT[v.k], en: v => [RX(v.k), 190], de: x => (x - 52) / 30 }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$${p.limTex}$, así que $R = ${RTX[p.sol]}$`,
    alto: () => 236, pie: 'Arrastra el radio por la regla: la franja crece o se achica.',
    dib(v, K, p, f) {
      const L = recta(p.a - 5.5, p.a + 5.5), bien = v.k === p.sol;
      let h = K.t(8, 18, p.ef, 'ta', 'start') + eje(K, L, 100) + K.f(1 - f, franja(K, L, 100, p.a, RS[v.k], 'fa')) + K.f(f, franja(K, L, 100, p.a, RS[p.sol], 'fo'))
        + K.c(L.X(p.a), 100, 4, 'fo') + K.t(L.X(p.a), 80, 'centro', 's tm');
      h += K.l(RX(0), 190, RX(8), 190, 'lm') + RT.map((t, k) => K.l(RX(k), 186, RX(k), 194, 'lm') + K.t(RX(k), 218, t, 's tm')).join('') + K.t(8, 166, 'radio R', 's tm', 'start');
      return h + K.f(f, K.t(8, 44, p.lim, 's to', 'start') + ojo(bien, `R = ${RT[p.sol]}`)(K));
    },
    lee: (v, p) => `Tu radio: $R = ${RTX[v.k]}$; $${p.limTex}$`,
    aviso: (v, p) => p.trampas?.[v.k] || p.mira,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- el abanico: los polinomios se pegan dentro del intervalo
  // Sumas parciales Sₙ(x) = Σ_{n=0}^{N} ((x − a)/b)ⁿ para varios N: dentro del intervalo se pegan a una curva y fuera se abren.
  // Se arrastran p y q a los extremos del intervalo de convergencia. Al comprobar sale la suma 1/(1 − u) en el intervalo.
  //   params { a, b, ef, fl (texto de la suma), Ns, B, ini: [p, q], mn, mx, ok }
  const C4 = { x: 30, y: 34, w: 290, h: 190 };
  const parcial = (p, N) => x => { const u = (x - p.a) / p.b; let s = 0; for (let n = 0; n <= N; n++) s += u ** n; return s; };
  XG.figura('radio-conv-abanico', {
    ini: p => ({ i: p.ini[0], d: p.ini[1] }),
    manijas: p => { const P = INTK.plano(p.B, C4); return [['i', 'p'], ['d', 'q']].map(([k, r]) => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => r, en: v => [P.X(v[k]), P.Y(0)], de: x => P.x(x) })); },
    ok: (v, p) => v.i === p.a - p.b && v.d === p.a + p.b,
    sol: p => ({ i: p.a - p.b, d: p.a + p.b }),
    texto: p => `$p = ${p.a - p.b}$, $q = ${p.a + p.b}$: la serie converge en $(${p.a - p.b}, ${p.a + p.b})$, donde suma $${p.flTex}$`,
    alto: () => 250, pie: 'Arrastra p y q: la ventana debe abarcar donde los polinomios se pegan.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), lo = Math.min(v.i, v.d), hi = Math.max(v.i, v.d), bien = v.i === p.a - p.b && v.d === p.a + p.b;
      let h = K.r(P.X(lo), P.Y(P.y1), P.X(hi) - P.X(lo), P.Y(P.y0) - P.Y(P.y1), 'fn', 0) + INTK.ejes(K, P, { dx: 1, dy: 2 });
      p.Ns.forEach((n, j) => { h += INTK.curva(K, P, parcial(p, n), j === p.Ns.length - 1 ? 'la gr' : 'la'); });
      h += K.t(8, 18, `${p.ef}: sumas parciales con N = ${p.Ns.join(', ')}`, 's ta', 'start');
      const e = 1e-3, fl = x => 1 / (1 - (x - p.a) / p.b);
      return h + K.f(f, INTK.curva(K, P, fl, 'lo gr', p.a - p.b + e, p.a + p.b - e) + [p.a - p.b, p.a + p.b].map(x => K.c(P.X(x), P.Y(0), 5, 'fo')).join('')
        + K.t(8, 246, `suma: ${p.fl}`, 's to', 'start') + ojo(bien, `(${N(p.a - p.b)}, ${N(p.a + p.b)})`, 246)(K));
    },
    lee: (v, p) => `Tu ventana: de $${T(v.i)}$ a $${T(v.d)}$; la serie converge en $(${p.a - p.b}, ${p.a + p.b})$`,
    aviso: (v, p) => {
      const s0 = p.a - p.b, s1 = p.a + p.b;
      if (v.i > v.d) return 'La ventana quedó al revés: p es el extremo izquierdo y q el derecho.';
      if (v.i === -p.b && v.d === p.b) return p.centro;
      if (v.i < s0) return 'Por la izquierda la ventana se pasa: cerca de p los polinomios ya se abren como un abanico.';
      if (v.i > s0) return 'Por la izquierda te quedaste corto: a la izquierda de p los polinomios todavía se pegan a una sola curva.';
      if (v.d > s1) return 'Por la derecha la ventana se pasa: cerca de q los polinomios ya se abren como un abanico.';
      return 'Por la derecha te quedaste corto: a la derecha de q los polinomios todavía se pegan a una sola curva.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------- el intervalo completo: dónde van los extremos y si entran o no
  // Se arrastran los dos extremos por la recta (su ficha muestra «(» o «[») y dos interruptores dicen si cada extremo entra.
  //   params { a, R, ef, lo, hi, mi: [min, max] izquierdo, md: [min, max] derecho, ini, ext: [{ x, s, c, por }, { … }], centro,
  //   mira, ok }
  const L5 = p => recta(p.lo - 0.5, p.hi + 0.5);
  const SW = [{ k: 'ci', x: 92, et: 'extremo izquierdo' }, { k: 'cd', x: 252, et: 'extremo derecho' }];
  const sol5 = p => ({ i: p.a - p.R, d: p.a + p.R, ci: p.ext[0].c ? 1 : 0, cd: p.ext[1].c ? 1 : 0 });
  const ok5 = (v, p) => v.i === p.a - p.R && v.d === p.a + p.R && !!v.ci === p.ext[0].c && !!v.cd === p.ext[1].c;
  XG.figura('radio-conv-intervalo', {
    ini: p => ({ ...p.ini }),
    manijas: p => {
      const L = L5(p);
      return [{ k: 'i', min: p.mi[0], max: p.mi[1], paso: 1, rot: v => (v.ci ? '[' : '('), en: v => [L.X(v.i), 66], de: x => L.x(x) },
        { k: 'd', min: p.md[0], max: p.md[1], paso: 1, rot: v => (v.cd ? ']' : ')'), en: v => [L.X(v.d), 66], de: x => L.x(x) },
        ...SW.map(s => ({ k: s.k, min: 0, max: 1, paso: 1, en: v => [s.x, v[s.k] ? 140 : 176], de: (x, y) => (y < 158 ? 1 : 0) }))];
    },
    ok: ok5,
    sol: sol5,
    texto: p => `$R = ${p.R}$ con centro $${p.a}$; en $x = ${p.ext[0].x}$ ${p.ext[0].c ? 'converge' : 'diverge'} y en $x = ${p.ext[1].x}$ ${p.ext[1].c ? 'converge' : 'diverge'}: el intervalo es $${intTex(p.a - p.R, p.a + p.R, p.ext[0].c, p.ext[1].c)}$`,
    alto: () => 262, pie: 'Arrastra los extremos por la recta y decide con los interruptores si cada uno entra.',
    dib(v, K, p, f) {
      const L = L5(p), s = sol5(p), bien = ok5(v, p);
      let h = K.t(8, 18, p.ef, 'ta', 'start') + eje(K, L, 66) + K.c(L.X(p.a), 66, 4, 'fo');
      h += K.r(L.X(Math.min(v.i, v.d)), 60, Math.abs(L.X(v.d) - L.X(v.i)), 12, 'fn', 3);
      for (const w of SW) h += K.l(w.x, 140, w.x, 176, 'lm gr') + K.t(w.x, 120, w.et, 's tm') + K.t(w.x + 22, 144, 'entra', 's tm', 'start') + K.t(w.x + 22, 180, 'no entra', 's tm', 'start');
      const eT = e => `x = ${N(e.x)}: ${e.s} ${e.c ? 'converge' : 'diverge'} (${e.por})`;
      return h + K.f(f, K.r(L.X(s.i), 80, L.X(s.d) - L.X(s.i), 6, 'fo', 2) + K.t(8, 222, eT(p.ext[0]), 's to', 'start') + K.t(8, 242, eT(p.ext[1]), 's to', 'start')
        + ojo(bien, intTxt(s.i, s.d, s.ci, s.cd), 258)(K));
    },
    lee: (v, p) => `Tu intervalo: $${intTex(v.i, v.d, v.ci, v.cd)}$`,
    aviso: (v, p) => {
      const e = p.ext;
      if (!(v.i === p.a - p.R && v.d === p.a + p.R)) return v.i === -p.R && v.d === p.R ? p.centro : p.mira;
      const di = x => `En x = ${N(x.x)} queda ${x.s}, que ${x.c ? `converge (${x.por}): ese extremo sí entra.` : `diverge (${x.por}): ese extremo no entra.`}`;
      if (!!v.ci !== e[0].c) return di(e[0]);
      return di(e[1]);
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- sustituir los extremos en la serie
  // Se arrastra a cada extremo la serie numérica que queda al poner esa x, y al final el intervalo. Al comprobar se pinta.
  //   params { ef, a, R, ci, cd (si entra cada extremo), lo, hi, metas, fichas, trampas, mira: [3], ok }
  XG.rotula('radio-conv-sustituye', {
    slots: () => [{ x: 250, y: 62, w: 132, h: 36 }, { x: 250, y: 112, w: 132, h: 36 }, { x: 250, y: 162, w: 132, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 244,
    texto: p => `En $x = ${p.a - p.R}$ queda ${p.tx[0]} y en $x = ${p.a + p.R}$ queda ${p.tx[1]}: el intervalo es $${intTex(p.a - p.R, p.a + p.R, p.ci, p.cd)}$`,
    fondo(K, p, f) {
      const L = recta(p.lo, p.hi);
      let h = K.t(8, 18, `${p.ef}   (R = ${N(p.R)})`, 'ta', 'start')
        + K.t(8, 67, `en x = ${N(p.a - p.R)} queda`, 's tm', 'start') + K.t(8, 117, `en x = ${N(p.a + p.R)} queda`, 's tm', 'start')
        + K.t(8, 167, 'intervalo de convergencia', 's tm', 'start') + eje(K, L, 210, 2);
      return h + K.f(f, franja(K, L, 210, p.a, p.R, 'fo', p.ci, p.cd));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: la sonda que sale del centro hasta el borde
  // Se fija una x (en medios) y al soltar sale una sonda desde el centro; abajo crecen los términos |x − a|ⁿ/Rⁿ. Al llegar dice
  // L = |x − a|/R. Se busca el extremo pedido del intervalo.   tiro { q, ef, a, R, lado (1 derecho, −1 izquierdo), cuenta }
  const LS = recta(-0.5, 8.5);
  const metaS = t => Math.round(2 * (t.a + t.lado * t.R));
  XG.tiros('radio-conv-sonda', {
    perilla: t => ({ et: `extremo ${t.lado > 0 ? 'derecho' : 'izquierdo'} del intervalo`, min: 0, max: 16, cara: v => N(v / 2), lee: v => `x = ${N(v / 2)}` }),
    meta: t => metaS(t), alto: 232, ms: 1800, pie: 'Fija la x y suelta: la sonda sale del centro.',
    dib(t, v, K, p, f) {
      let h = K.t(8, 18, t.ef, 'ta', 'start') + eje(K, LS, 70) + K.c(LS.X(t.a), 70, 4, 'fo') + K.t(LS.X(t.a), 50, 'centro', 's tm');
      if (v == null) return h;
      const x = v / 2, xs = t.a + (x - t.a) * f, Lv = Math.abs(x - t.a) / t.R, y0 = 176, bien = v === metaS(t);
      h += K.l(LS.X(t.a), 70, LS.X(xs), 70, 'la gr') + K.c(LS.X(xs), 70, 7, 'fa');
      h += K.t(8, 112, 'términos |x − a|ⁿ / Rⁿ', 's tm', 'start') + K.l(30, y0, 320, y0, 'lm');
      for (let n = 1; n <= 9; n++) {
        const u = (Math.abs(xs - t.a) / t.R) ** n, al = Math.min(u, 2) * 26;
        h += K.r(36 + (n - 1) * 31, y0 - al, 18, Math.max(al, 0.5), 'fa', 2) + (u > 2 ? K.t(45 + (n - 1) * 31, y0 - al - 4, '↑', 's ta') : '');
      }
      if (f < 1) return h;
      return h + franja(K, LS, 70, t.a, t.R, 'fo') + K.t(8, 214, `L = |x − a|/R = ${N(Lv)}: ${Lv < 1 ? 'converge' : Lv > 1 ? 'diverge' : 'es el borde'}`, `s ${bien ? 'to' : 'tf'}`, 'start');
    },
    falla: (t, v) => {
      const x = v / 2, Lv = Math.abs(x - t.a) / t.R, lado = Math.sign(x - t.a);
      if (x === t.lado * t.R) return `Mediste el radio desde el 0, pero la sonda sale del centro ${N(t.a)}.`;
      if (v === Math.round(2 * (t.a - t.lado * t.R))) return `Ese es el extremo del otro lado del centro: se pide el ${t.lado > 0 ? 'derecho' : 'izquierdo'}.`;
      if (lado === 0) return 'Ese es el centro: ahí siempre converge. El borde está a una distancia R.';
      if (lado !== t.lado) return `Esa x queda del otro lado del centro: se pide el extremo ${t.lado > 0 ? 'derecho' : 'izquierdo'}.`;
      return Lv < 1 ? `En x = ${N(x)} todavía converge (L = ${N(Lv)} < 1): el borde está más lejos.` : `En x = ${N(x)} ya diverge (L = ${N(Lv)} > 1): te pasaste del borde.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-37.js
// Cálculo Integral · juegos de la lección int-37 «Funciones como series» (spec 2026-12-07-curso-calculo-integral). El molde es la
// geométrica 1/(1 − u) = Σ uⁿ, válida si |u| < 1: se sustituye u (y la condición se resuelve para x: el radio puede cambiar), se
// multiplica por potencias de x (se corren los exponentes), y se deriva o se integra término a término (el radio no cambia; al
// integrar aparece una constante, que se halla en x = 0). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con
// INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  const sub = n => String(n).split('').map(c => SUB[c]).join('');
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ---------------------------------------------------------------------- la pila: 1 + x + x² + … vale 1/(1 − x)
  // A la izquierda se apilan los primeros seis términos xⁿ (lo que se alcanza a ver); a la derecha, cada término como barrita.
  // Se arrastra x por su riel hasta que la suma COMPLETA llegue a la meta T. Los seis visibles no alcanzan: hay que pensar en
  // 1/(1 − x). Al comprobar se apilan todos los demás términos y sale el total.
  //   params { T, sol, ini, mx, paso, uno (la x que da x + x² + … = T, sin el 1), Y (alto de la escala), ok }
  const PI = { x: 34, y: 26, w: 90, h: 196 }, RX = 176, RW = 140, RY = 232;
  const geo = x => 1 / (1 - x);
  const pilaY = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.Y }, PI);
  XG.figura('serie-funcion-pila', {
    ini: p => ({ x: p.ini }),
    manijas: p => [{ k: 'x', min: 0, max: p.mx, paso: p.paso, rot: () => 'x', en: v => [RX + RW * v.x, RY], de: x => (x - RX) / RW }],
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$: $1 + x + x^2 + \\dots = \\tfrac{1}{1 - ${p.sol}} = ${p.T}$`,
    alto: () => 252, pie: 'Arrastra x por el riel: los términos cambian de tamaño.',
    dib(v, K, p, f) {
      const Q = pilaY(p), bien = v.x === p.sol;
      let h = K.l(PI.x, Q.Y(0), PI.x + PI.w, Q.Y(0), 'lm') + K.l(PI.x, Q.Y(0), PI.x, Q.Y(p.Y), 'lm');
      for (let k = 1; k <= p.Y; k++) h += K.l(PI.x - 3, Q.Y(k), PI.x + 3, Q.Y(k), 'lm') + K.t(PI.x - 6, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.l(PI.x, Q.Y(p.T), PI.x + PI.w + 10, Q.Y(p.T), 'lo d') + K.t(PI.x + PI.w + 12, Q.Y(p.T) + 4, `meta ${N(p.T)}`, 's to', 'start');
      // Los seis primeros términos, apilados.
      let s = 0;
      for (let n = 0; n < 6; n++) {
        const t = v.x ** n, a = Math.min(s + t, p.Y);
        if (a > s) h += K.r(PI.x + 14, Q.Y(a), PI.w - 28, Q.Y(s) - Q.Y(a), n % 2 ? 'fg' : 'fa', 0);
        s += t;
      }
      // Los demás, solo al comprobar: crecen poco a poco.
      if (f > 0) {
        const tot = v.x < 1 ? geo(v.x) : p.Y, hasta = s + (Math.min(tot, p.Y) - s) * f;
        if (hasta > s) h += K.r(PI.x + 14, Q.Y(Math.min(hasta, p.Y)), PI.w - 28, Q.Y(Math.min(s, p.Y)) - Q.Y(Math.min(hasta, p.Y)), 'fk', 0);
      }
      h += K.t(PI.x + PI.w / 2, 16, '1 + x + x² + … + x⁵', 's tm');
      // Riel de x y los términos como barritas.
      h += K.l(RX, RY, RX + RW, RY, 'lm');
      for (const [x, et] of [[0, '0'], [0.5, '0.5'], [1, '1']]) h += K.l(RX + RW * x, RY - 4, RX + RW * x, RY + 4, 'lm') + K.t(RX + RW * x, RY + 16, et, 's tm');
      const by = 196, bh = 120;
      h += K.t(RX + RW / 2, 46, 'términos xⁿ', 's tm');
      for (let n = 0; n < 8; n++) {
        const t = v.x ** n, x = 182 + n * 18;
        h += K.r(x, by - bh * t, 14, bh * t, 'fa', 0) + K.t(x + 7, by + 14, `x${sup(n)}`, 's tm');
      }
      h += K.l(178, by, 332, by, 'lm') + K.t(RX - 8, RY + 4, 'x', 's ta', 'end');
      return h + K.f(f, ojo(K, bien, `suma = ${N(geo(v.x))}`, 30));
    },
    lee: (v, p) => `$x = ${T(v.x)}$: $1 + x + x^2 + \\dots = \\tfrac{1}{1 - ${T(v.x)}} = ${T(geo(v.x))}$`,
    aviso: (v, p) => {
      if (v.x === p.uno) return `Con x = ${N(v.x)} da ${N(p.T)} la suma x + x² + x³ + …, sin el 1. La serie empieza en n = 0: el primer término es x⁰ = 1.`;
      if (v.x === 0) return 'Con x = 0 solo queda el 1: los demás términos valen 0. Sube x.';
      return geo(v.x) < p.T
        ? `Con x = ${N(v.x)} la suma completa es 1/(1 − x) = ${N(geo(v.x))}: falta. Los seis de la pila no son todo; resuelve 1/(1 − x) = ${N(p.T)}.`
        : `Con x = ${N(v.x)} la suma completa es 1/(1 − x) = ${N(geo(v.x))}: se pasa. Resuelve 1/(1 − x) = ${N(p.T)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- la ventana: dónde sirve la serie de 1/(k + x²)
  // La función 1/(k + x²) existe en todo x. Su serie sale del molde con u = −x²/k: (1/k) Σ (−x²/k)ⁿ. Se arrastran a y b por el
  // eje hasta el intervalo donde la serie sirve (|u| < 1, o sea |x| < √k). Al comprobar se dibujan las sumas parciales: se pegan
  // a la curva adentro y se disparan afuera.   params { k, R, B, mn, mx, a0, b0, ok }
  const CV = { x: 30, y: 30, w: 284, h: 190 };
  const fk = p => x => 1 / (p.k + x * x);
  const parcial = (p, n) => x => { let s = 0, u = 1; for (let i = 0; i <= n; i++) { s += u; u *= -x * x / p.k; } return s / p.k; };
  XG.figura('serie-funcion-ventana', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: p => { const P = INTK.plano(p.B, CV); return ['a', 'b'].map(k => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => k, en: v => [P.X(v[k]), P.Y(0)], de: x => P.x(x) })); },
    ok: (v, p) => v.a === -p.R && v.b === p.R,
    sol: p => ({ a: -p.R, b: p.R }),
    texto: p => `$\\left|-\\tfrac{x^2}{${p.k}}\\right| < 1 \\iff |x| < ${p.R}$: la serie sirve en $(${-p.R}, ${p.R})$`,
    alto: () => 250, pie: 'Arrastra a y b: entre ellos va la franja donde crees que sirve la serie.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, CV), lo = Math.min(v.a, v.b), hi = Math.max(v.a, v.b), bien = v.a === -p.R && v.b === p.R;
      let h = K.r(P.X(lo), P.Y(P.y1), P.X(hi) - P.X(lo), P.Y(P.y0) - P.Y(P.y1), 'fn', 0)
        + INTK.ejes(K, P, { dx: 1, dy: 0.1, rotx: x => N(x), roty: y => N(y, 1) })
        + INTK.curva(K, P, fk(p), 'la gr')
        + [v.a, v.b].map(x => K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), 'lm d')).join('')
        + K.t(8, 16, `y = 1/(${p.k} + x²)`, 's ta', 'start');
      h += K.f(f, INTK.curva(K, P, parcial(p, 8), 'lg') + INTK.curva(K, P, parcial(p, 9), 'lg')
        + [-p.R, p.R].map(x => K.c(P.X(x), P.Y(0), 5, 'fo')).join('')
        + ojo(K, bien, `R = ${N(p.R)}`));
      return h;
    },
    lee: (v, p) => `$a = ${T(v.a)}$, $b = ${T(v.b)}$; la serie sirve si $|x| < ${p.R}$`,
    aviso: (v, p) => {
      if (v.a === p.R && v.b === -p.R) return 'La franja va al revés: a es el borde de la izquierda y b el de la derecha.';
      if (Math.abs(v.a) === 1 && Math.abs(v.b) === 1) return `El 1 es el radio en u, no en x. Con u = −x²/${p.k}, |u| < 1 pide x² < ${p.k}.`;
      if (v.a === p.mn && v.b === p.mx) return 'La curva existe en todo x, pero la serie no: fuera del radio sus términos crecen sin parar.';
      if (v.a === -p.R) return 'El borde a está bien; b no. El intervalo es simétrico: |x| < R.';
      if (v.b === p.R) return 'El borde b está bien; a no. El intervalo es simétrico: |x| < R.';
      return `Escribe 1/(${p.k} + x²) como (1/${p.k})·1/(1 − u) y pide |u| < 1; resuelve para x.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- sustituir y multiplicar: la serie de xᵐ/(1 + c·x)
  // Se arrastran a su lugar la u del molde, el término general (multiplicado por xᵐ) y el radio. Al comprobar, sobre la curva se
  // dibuja una suma parcial que se le pega solo dentro del radio.
  //   params { ef, u, gen, R, fichas, c, m, B, trampas, mira, ok }
  const CS = { x: 34, y: 8, w: 280, h: 92 };
  XG.rotula('serie-funcion-sustituye', {
    slots: () => [{ x: 266, y: 128, w: 78, h: 32 }, { x: 220, y: 172, w: 128, h: 32 }, { x: 190, y: 214, w: 64, h: 32 }],
    fichas: p => p.fichas, metas: p => [p.u, p.gen, p.R], alto: () => 236,
    texto: p => `$${p.tex} = \\sum_{n=0}^{\\infty} ${p.texGen}$, para $|x| < ${p.texR}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, CS), F = x => x ** p.m / (1 + p.c * x), S = x => { let s = 0; for (let n = 0; n <= 9; n++) s += (-p.c) ** n * x ** (n + p.m); return s; };
      let h = INTK.ejes(K, P, { dx: 0.5, dy: 1, rotx: x => N(x) }) + INTK.curva(K, P, F, 'la gr') + K.t(332, 16, `y = ${p.ef}`, 's ta', 'end');
      h += K.t(12, 133, `1/(1 + ${p.c}x) = Σ uⁿ con u =`, 's', 'start')
        + K.t(12, 177, `${p.ef} = Σ`, 's', 'start') + K.t(288, 177, '(n ≥ 0)', 's tm', 'start')
        + K.t(12, 219, 'la serie vale si |x| <', 's', 'start');
      return h + K.f(f, INTK.curva(K, P, S, 'lg') + K.r(P.X(-1 / p.c), P.Y(P.y1), P.X(1 / p.c) - P.X(-1 / p.c), P.Y(P.y0) - P.Y(P.y1), 'fn', 0));
    },
    aviso: (q, p) => { const m = [p.u, p.gen, p.R], i = m.findIndex((x, k) => q[k][0] !== x); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- derivar término a término: los coeficientes nuevos
  // Arriba el molde y su gráfica; abajo la derivada 1/(1 − x)² = □ + □x + □x² + □x³ + …: se arrastra cada coeficiente. Al
  // comprobar se dibuja el polinomio armado sobre la curva de la derivada.   params { fichas, metas, trampas, mira, ok }
  const CD = { x: 34, y: 8, w: 280, h: 96 };
  XG.rotula('serie-funcion-deriva', {
    slots: () => [{ x: 34, y: 206, w: 44, h: 32 }, { x: 106, y: 206, w: 44, h: 32 }, { x: 184, y: 206, w: 44, h: 32 }, { x: 264, y: 206, w: 44, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: () => '$\\frac{1}{(1 - x)^2} = 1 + 2x + 3x^2 + 4x^3 + \\dots = \\sum_{n=1}^{\\infty} n x^{n-1}$, para $|x| < 1$',
    fondo(K, p, f) {
      const P = INTK.plano({ x0: -0.95, x1: 0.95, y0: -0.3, y1: 8 }, CD), cs = p.metas.map(Number);
      let h = INTK.ejes(K, P, { dx: 0.5, dy: 2, rotx: x => N(x) }) + INTK.curva(K, P, x => 1 / (1 - x), 'lm gr') + INTK.curva(K, P, x => 1 / (1 - x) ** 2, 'la gr')
        + K.t(8, 16, 'y = 1/(1 − x)²', 's ta', 'start') + K.t(332, 16, 'y = 1/(1 − x)', 's tm', 'end');
      h += K.t(12, 136, '1/(1 − x) = 1 + x + x² + x³ + x⁴ + …', 's', 'start') + K.t(12, 164, 'derivando término a término:', 's tm', 'start')
        + K.t(330, 164, '1/(1 − x)² =', 's ta', 'end');
      h += K.t(62, 211, '+', 's', 'middle') + K.t(130, 211, 'x +', 's', 'start') + K.t(208, 211, 'x² +', 's', 'start') + K.t(288, 211, 'x³ …', 's', 'start');
      return h + K.f(f, INTK.curva(K, P, x => cs.reduce((s, c, i) => s + c * x ** i, 0), 'lg d'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- integrar término a término: la serie y su constante
  // Para ln(c − x): se arrastra el término de f′, el término integrado, la constante C y el radio. Al comprobar se dibuja una suma
  // parcial sobre la curva, pegada a ella dentro del radio.   params { c, fichas, metas, trampas, mira, ok }
  const CI = { x: 34, y: 6, w: 280, h: 82 };
  XG.rotula('serie-funcion-integra', {
    slots: () => [{ x: 168, y: 140, w: 90, h: 32 }, { x: 236, y: 182, w: 172, h: 32 }, { x: 92, y: 224, w: 64, h: 32 }, { x: 262, y: 224, w: 54, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 246,
    texto: p => `$\\ln(${p.c} - x) = \\ln ${p.c} - \\sum_{n=0}^{\\infty} \\frac{x^{n+1}}{(n+1)\\,${p.c}^{n+1}}$, para $|x| < ${p.c}$`,
    fondo(K, p, f) {
      const c = p.c, P = INTK.plano({ x0: -c - 0.6, x1: c + 0.2, y0: -1.2, y1: 2.4 }, CI);
      const S = x => { let s = Math.log(c); for (let n = 0; n <= 10; n++) s -= x ** (n + 1) / ((n + 1) * c ** (n + 1)); return s; };
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.curva(K, P, x => Math.log(c - x), 'la gr', P.x0, c - 0.01) + K.t(8, 16, `y = ln(${c} − x)`, 's ta', 'start');
      h += K.t(12, 110, `f′(x) = −1/(${c} − x) = −(1/${c})·1/(1 − x/${c})`, 's', 'start')
        + K.t(12, 145, 'f′(x) = −Σ', 's', 'start') + K.t(216, 145, '(n ≥ 0)', 's tm', 'start')
        + K.t(12, 187, '∫: f(x) = C − Σ', 's', 'start')
        + K.t(12, 229, 'C =', 's', 'start') + K.t(176, 229, 'radio R =', 's', 'start');
      return h + K.f(f, INTK.curva(K, P, S, 'lg', -c + 0.05, c - 0.05) + K.c(P.X(0), P.Y(Math.log(c)), 4, 'fo'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------- la suma Σ n·xⁿ: una barra que se llena
  // A la izquierda, los términos n·xⁿ como barras; a la derecha una barra que el estudiante sube hasta el valor de la suma, que sale
  // de derivar el molde y multiplicar por x: x/(1 − x)². Al comprobar, los términos se apilan en la barra.
  //   params { num, den, mx, paso, sol, ini, Yt (alto de la escala de términos), trampas, mira, ok }
  const CT = { x: 40, y: 40, w: 190, h: 170 }, CB = { x: 272, y: 30, w: 44, h: 190 };
  const xr = p => p.num / p.den, sumaN = p => xr(p) / (1 - xr(p)) ** 2;
  const barra = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB);
  XG.figura('serie-funcion-suma-n', {
    ini: p => ({ S: p.ini }),
    manijas: p => { const Q = barra(p); return [{ k: 'S', min: 0, max: p.mx, paso: p.paso, rot: () => 'S', en: v => [CB.x + CB.w / 2, Q.Y(v.S)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.S === p.sol,
    sol: p => ({ S: p.sol }),
    texto: p => `$\\sum_{n=1}^{\\infty} n\\left(\\tfrac{${p.num}}{${p.den}}\\right)^n = \\frac{x}{(1 - x)^2}\\Big|_{x = ${p.num}/${p.den}} = ${p.sol}$`,
    alto: () => 250, pie: 'Sube la barra hasta el valor de la suma.',
    dib(v, K, p, f) {
      const x = xr(p), P = INTK.plano({ x0: 0, x1: 13, y0: 0, y1: p.Yt }, CT), Q = barra(p), S = sumaN(p), bien = v.S === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.Yt / 4, etx: 'n', ety: '', roty: y => N(y) });
      for (let n = 1; n <= 12; n++) { const t = n * x ** n; h += K.r(P.X(n - 0.35), P.Y(Math.min(t, p.Yt)), P.X(0.7) - P.X(0), P.Y(0) - P.Y(Math.min(t, p.Yt)), n % 2 ? 'fa' : 'fg', 0); }
      h += K.t(8, 16, `términos n·(${p.num}/${p.den})ⁿ`, 's ta', 'start');
      h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Q.Y(v.S), CB.w, Q.Y(0) - Q.Y(v.S), 'fk', 0);
      const dk = p.mx > 6 ? 2 : 1;
      for (let k = 0; k <= p.mx + 1e-9; k += dk) h += K.l(CB.x, Q.Y(k), CB.x + CB.w, Q.Y(k), 'ls') + K.t(CB.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `tu suma: ${N(v.S)}`, 's tm');
      // Al comprobar: los términos se apilan en la barra.
      if (f > 0) {
        let s = 0, n = 1;
        while (n < 80 && s < S * f - 1e-9) { const t = Math.min(n * x ** n, S * f - s); h += K.r(CB.x + 8, Q.Y(Math.min(s + t, p.mx)), CB.w - 16, Q.Y(Math.min(s, p.mx)) - Q.Y(Math.min(s + t, p.mx)), n % 2 ? 'fa' : 'fg', 0); s += t; n++; }
      }
      return h + K.f(f, ojo(K, bien, `Σ = ${N(S)}`, 16));
    },
    lee: (v, p) => `Tu suma: $${T(v.S)}$; $\\sum n x^n = \\tfrac{x}{(1 - x)^2}$ con $x = \\tfrac{${p.num}}{${p.den}}$ da $${T(sumaN(p))}$`,
    aviso: (v, p) => p.trampas?.[String(v.S)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: lanzar el coeficiente a su columna
  // Las columnas son los coeficientes c₀, c₁, … del molde 1/(1 − x) (todos 1). Se fija el valor de c_k de la serie transformada y
  // al soltar las columnas se transforman (sustituir, derivar, correr) y la ficha vuela a la columna k: cae justo si es su altura.
  //   tiro { q, et, op (texto), a (u = a·x), der (se deriva), m (se multiplica por xᵐ), k, otras: { v: aviso }, cuenta }
  const coef = (t, n) => { const j = n - t.m; if (j < 0) return 0; return t.a ** j * (t.der ? j + 1 : 1); };
  const CL = { x: 40, y: 34, w: 280, h: 150 };
  const PL = INTK.plano({ x0: -0.6, x1: 7.6, y0: -6, y1: 12 }, CL);
  XG.tiros('serie-funcion-lanza-coeficiente', {
    perilla: () => ({ et: 'valor del coeficiente', min: 0, max: 12, cara: v => v, lee: v => `c = ${v}` }),
    meta: t => coef(t, t.k), alto: 214, ms: 2000, pie: 'Fija el coeficiente y suelta: la ficha vuela a su columna.',
    dib(t, v, K, p, f) {
      const P = PL, g = v == null ? 0 : Math.min(1, f * 1.6);
      let h = INTK.ejes(K, P, { dx: 1, dy: 4, etx: 'n', ety: 'cₙ', rotx: () => '' }) + K.t(8, 16, `1/(1 − x)  →  ${t.op}`, 's ta', 'start');
      for (let n = 0; n <= 7; n++) {
        const c = 1 + (coef(t, n) - 1) * g, y = Math.max(P.y0, Math.min(P.y1, c)), top = Math.min(P.Y(y), P.Y(0));
        h += K.r(P.X(n - 0.3), top, P.X(0.6) - P.X(0), Math.abs(P.Y(y) - P.Y(0)), n === t.k ? 'fk' : g > 0 ? 'fa' : 'fn', 0);
        h += K.t(P.X(n), 206, `c${sub(n)}`, `s ${n === t.k ? 'to' : 'tm'}`);
      }
      if (v == null) return h + K.t(332, 16, `buscas c${sub(t.k)}`, 's to', 'end');
      // La ficha sale de la izquierda a la altura v y cae en la columna k.
      const ff = Math.max(0, (f - 0.35) / 0.65), x = -0.4 + (t.k + 0.4) * ff, yv = Math.min(P.y1, v), y = yv + 4 * Math.sin(Math.PI * ff), real = coef(t, t.k), bien = v === real;
      h += K.c(P.X(x), P.Y(Math.min(P.y1, y)), 7, bien || f < 1 ? 'fo' : 'ff') + K.t(P.X(x), P.Y(Math.min(P.y1, y)) - 11, N(v), 's to');
      if (f >= 1) h += K.t(332, 16, `c${sub(t.k)} = ${N(real)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
      return h;
    },
    falla: (t, v) => t.otras?.[v] || `Con ${v} la ficha no cae en la columna: c${sub(t.k)} es otro. Sigue el término x${sup(t.k)} en la transformación.`,
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-38.js
// Cálculo Integral · juegos de la lección int-38 «Taylor y Maclaurin» (spec 2026-12-07-curso-calculo-integral). La serie de Taylor
// de f centrada en a tiene coeficientes cₙ = f⁽ⁿ⁾(a)/n! y potencias de (x − a); las de eˣ, sen x, cos x y (1 + x)ᵏ se combinan
// (sustituir, multiplicar) para hallar límites, integrales sin primitiva elemental y derivadas en el centro. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  const sub = n => String(n).split('').map(c => SUB[c] || c).join('');
  // Fracción exacta de un número con denominador pequeño: [numerador, denominador] (o null si no la hay).
  const frac = v => { for (let d = 1; d <= 720; d++) { const n = Math.round(v * d); if (Math.abs(v * d - n) < 1e-7) { const g = gcd(n, d) || 1; return [n / g, d / g]; } } return null; };
  const fr = v => { const q = frac(v); return !q ? N(v, 3) : q[1] === 1 ? N(q[0]) : `${q[0] < 0 ? '−' : ''}${Math.abs(q[0])}/${q[1]}`; };
  const frT = v => { const q = frac(v); return !q ? T(v) : q[1] === 1 ? String(q[0]) : `${q[0] < 0 ? '-' : ''}\\tfrac{${Math.abs(q[0])}}{${q[1]}}`; };
  const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
  const ojo = (K, bien, s, x = 332, y = 16) => K.t(x, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------- los coeficientes salen de las derivadas: cₙ = f⁽ⁿ⁾(0)/n!
  // Cuatro barras c₀ … c₃ que se suben o bajan; arriba de cada una, la derivada que se conoce. A la derecha, en vivo, el polinomio
  // que arman las barras. Al comprobar salen los coeficientes buenos y el polinomio correcto, punteado.
  //   params { d: [f(0), f′(0), f″(0), f‴(0)], sol: [c₀ … c₃], mn, mx, ini, B (plano de la derecha), ok }
  const DER = ['f(0)', 'f′(0)', 'f″(0)', 'f‴(0)'], BX = [44, 92, 140, 188], Y0 = 128, PX = 8;
  const C1 = { x: 226, y: 44, w: 104, h: 176 };
  const bar = v => Y0 - v * PX;
  XG.figura('taylor-coeficientes', {
    ini: p => Object.fromEntries(p.sol.map((_, i) => [`c${i}`, p.ini])),
    manijas: p => p.sol.map((_, i) => ({ k: `c${i}`, min: p.mn, max: p.mx, paso: 1, rot: v => N(v[`c${i}`]), en: v => [BX[i], bar(v[`c${i}`])], de: (x, y) => (Y0 - y) / PX })),
    ok: (v, p) => p.sol.every((c, i) => v[`c${i}`] === c),
    sol: p => Object.fromEntries(p.sol.map((c, i) => [`c${i}`, c])),
    texto: p => `$c_n = \\tfrac{f^{(n)}(0)}{n!}$: ${p.sol.map((c, i) => `$c_${i} = \\tfrac{${p.d[i]}}{${fact(i)}} = ${c}$`).join(', ')}`,
    alto: () => 262, pie: 'Sube o baja cada barra hasta su coeficiente.',
    dib(v, K, p, f) {
      const c = p.sol.map((_, i) => v[`c${i}`]), bien = c.every((x, i) => x === p.sol[i]), P = INTK.plano(p.B, C1);
      let h = K.l(26, Y0, 206, Y0, 'lm');
      for (let k = p.mn; k <= p.mx; k += 3) h += K.l(24, bar(k), 28, bar(k), 'lm') + K.t(20, bar(k) + 4, N(k), 's tm', 'end');
      p.sol.forEach((_, i) => {
        const y = bar(c[i]);
        h += K.t(BX[i], 20, DER[i], 's tm') + K.t(BX[i], 36, `= ${N(p.d[i])}`, 's ta')
          + K.r(BX[i] - 14, Math.min(y, Y0), 28, Math.abs(Y0 - y), c[i] >= 0 ? 'fa' : 'fg', 2)
          + K.t(BX[i], 250, `c${sub(i)}`, 's tm');
      });
      h += INTK.ejes(K, P, { dx: 1, dy: 4, ety: '' }) + INTK.curva(K, P, pol(c), 'la gr');
      h += K.t(C1.x, 38, 'tu polinomio', 's ta', 'start');
      return h + K.f(f, p.sol.map((s, i) => K.l(BX[i] - 18, bar(s), BX[i] + 18, bar(s), 'lo gr')).join('')
        + INTK.curva(K, P, pol(p.sol), 'lo gr d') + ojo(K, bien, 'cₙ = f⁽ⁿ⁾(0)/n!', 332, 18));
    },
    lee: (v, p) => `Tus coeficientes: ${p.sol.map((_, i) => `$c_${i} = ${T(v[`c${i}`])}$`).join(', ')}`,
    aviso: (v, p) => {
      const i = p.sol.findIndex((s, k) => v[`c${k}`] !== s), x = v[`c${i}`];
      if (i >= 2 && x === p.d[i]) return `En c${sub(i)} pusiste la derivada tal cual: falta dividirla entre ${i}! = ${fact(i)}.`;
      if (i === 3 && x === p.d[3] / 3) return 'En c₃ dividiste entre 3, pero el divisor es 3! = 3 · 2 · 1 = 6.';
      if (x === -p.sol[i] && x !== 0) return `El signo de c${sub(i)} quedó al revés: tiene el mismo signo que su derivada.`;
      if (i === 0) return 'c₀ es el valor de la función en el centro: el polinomio tiene que pasar por f(0).';
      if (i === 1) return 'c₁ = f′(0)/1!: es la pendiente que el polinomio comparte con la función en 0.';
      return `c${sub(i)} = f${['', '′', '″', '‴'][i]}(0)/${i}!: divide la derivada entre ${i}!.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ otro centro: potencias de (x − a) y derivadas en a
  // La serie de eˣ centrada en a: se arrastran el primer coeficiente, la base de las potencias y el término cúbico. Arriba, eˣ con
  // su centro; al comprobar se dibuja T₃, que se pega a eˣ cerca de a.   params { a, fichas, metas, trampas, mira: [4], ok }
  const C2 = { x: 34, y: 10, w: 280, h: 104 };
  XG.rotula('taylor-centro-arma', {
    slots: () => [{ x: 62, y: 150, w: 44, h: 30 }, { x: 166, y: 150, w: 76, h: 30 }, { x: 50, y: 198, w: 44, h: 30 }, { x: 116, y: 198, w: 44, h: 30 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 226,
    texto: p => `$e^x = e^{${p.a}} + e^{${p.a}}(x - ${p.a}) + \\tfrac{e^{${p.a}}}{2!}(x - ${p.a})^2 + \\tfrac{e^{${p.a}}}{3!}(x - ${p.a})^3 + \\cdots$`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 5, y0: 0, y1: 60 }, C2), ea = Math.exp(p.a), ca = `e${sup(p.a)}`;
      const T3 = x => ea * (1 + (x - p.a) + (x - p.a) ** 2 / 2 + (x - p.a) ** 3 / 6);
      let h = INTK.ejes(K, P, { dx: 1, dy: 20 }) + INTK.curva(K, P, Math.exp, 'la gr')
        + K.l(P.X(p.a), P.Y(0), P.X(p.a), P.Y(ea), 'lm d') + K.c(P.X(p.a), P.Y(ea), 4, 'fa')
        + K.t(P.X(4.6), P.Y(52), 'y = eˣ', 's ta', 'end') + K.t(P.X(p.a) + 6, P.Y(ea) + 16, `centro ${p.a}`, 's tm', 'start');
      h += K.t(8, 156, 'eˣ =', 'ta', 'start') + K.t(92, 156, '+', 'ta') + K.t(102, 156, `${ca} ·`, 's ta', 'start')
        + K.t(210, 156, `+ (${ca}/2!)(x − ${p.a})²`, 's ta', 'start')
        + K.t(14, 204, '+', 'ta') + K.t(83, 204, '/', 'ta') + K.t(144, 204, `· (x − ${p.a})³ + …`, 's ta', 'start');
      return h + K.f(f, INTK.curva(K, P, T3, 'lo gr d', 0.5, 5) + K.t(8, 16, 'T₃ se pega a eˣ cerca del centro', 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------- seno y coseno: qué potencias van y con qué signo
  // Ocho columnas, de x⁰/0! a x⁷/7!; en cada una se elige +, 0 o − y arriba se dibuja en vivo la suma. Al comprobar aparece la
  // función de verdad (sen x o cos x) para comparar.   params { fn: 'sen' | 'cos', sol: [8 signos], ini, ok }
  const C3 = { x: 34, y: 8, w: 280, h: 116 }, COL = i => 50 + i * 35, YS = s => 206 - s * 26;
  const PAT = { sen: [0, 1, 0, -1, 0, 1, 0, -1], cos: [1, 0, -1, 0, 1, 0, -1, 0], exp: [1, 1, 1, 1, 1, 1, 1, 1] };
  const TERM = ['1', 'x', 'x²/2!', 'x³/3!', 'x⁴/4!', 'x⁵/5!', 'x⁶/6!', 'x⁷/7!'];
  const suma = s => x => s.reduce((t, a, n) => t + a * x ** n / fact(n), 0);
  const signos = v => PAT.sen.map((_, i) => v[`s${i}`]);
  const igual = (a, b) => a.every((x, i) => x === b[i]);
  XG.figura('maclaurin-signos', {
    ini: p => Object.fromEntries(p.sol.map((_, i) => [`s${i}`, p.ini])),
    manijas: p => p.sol.map((_, i) => ({ k: `s${i}`, min: -1, max: 1, paso: 1, rot: v => (v[`s${i}`] > 0 ? '+' : v[`s${i}`] < 0 ? '−' : '0'), en: v => [COL(i), YS(v[`s${i}`])], de: (x, y) => (206 - y) / 26 })),
    ok: (v, p) => igual(signos(v), p.sol),
    sol: p => Object.fromEntries(p.sol.map((s, i) => [`s${i}`, s])),
    texto: p => (p.fn === 'sen' ? '$\\operatorname{sen} x = x - \\tfrac{x^3}{3!} + \\tfrac{x^5}{5!} - \\tfrac{x^7}{7!} + \\cdots$' : '$\\cos x = 1 - \\tfrac{x^2}{2!} + \\tfrac{x^4}{4!} - \\tfrac{x^6}{6!} + \\cdots$'),
    alto: () => 258, pie: 'Arrastra cada ficha a +, 0 o −.',
    dib(v, K, p, f) {
      const s = signos(v), P = INTK.plano({ x0: -4, x1: 4, y0: -2.5, y1: 2.5 }, C3), bien = igual(s, p.sol), F = p.fn === 'sen' ? Math.sin : Math.cos;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.curva(K, P, suma(s), 'la gr') + K.t(8, 18, 'tu suma', 's ta', 'start');
      h += K.t(22, YS(1) + 4, '+', 's tm') + K.t(22, YS(0) + 4, '0', 's tm') + K.t(22, YS(-1) + 4, '−', 's tm');
      s.forEach((_, i) => { h += K.l(COL(i), YS(1), COL(i), YS(-1), 'ls') + K.t(COL(i), 156, TERM[i], 's tm'); });
      h += K.l(34, YS(0), 314, YS(0), 'ls');
      return h + K.f(f, INTK.curva(K, P, F, 'lo gr d') + K.t(332, 18, `${p.fn === 'sen' ? 'sen x' : 'cos x'} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu suma: $${signos(v).map((a, n) => (a ? `${a < 0 ? '-' : '+'}\\tfrac{x^{${n}}}{${n}!}` : '')).join(' ') || '0'}$`,
    aviso: (v, p) => {
      const s = signos(v), otra = p.fn === 'sen' ? 'cos' : 'sen', par = p.fn === 'sen' ? 0 : 1;
      if (igual(s, PAT[otra])) return `Esa es la serie del ${otra === 'cos' ? 'coseno' : 'seno'}. Mira el valor de la función en 0: ${p.fn === 'sen' ? 'sen 0 = 0' : 'cos 0 = 1'}.`;
      if (igual(s, PAT.exp)) return 'Esos son los términos de eˣ, cuyas derivadas valen todas 1. Aquí las derivadas en 0 van dando vueltas.';
      if (s.some((a, i) => a && i % 2 === par)) return p.fn === 'sen' ? 'El seno es impar: sus derivadas pares en 0 valen 0, así que no lleva potencias pares.' : 'El coseno es par: sus derivadas impares en 0 valen 0, así que no lleva potencias impares.';
      if (s.some((a, i) => !a && i % 2 !== par)) return 'Falta algún término: el ciclo de derivadas no se salta ninguna potencia de las que van.';
      if (s.every(a => a >= 0)) return `Faltan los signos: las derivadas en 0 van ${p.fn === 'sen' ? '0, 1, 0, −1' : '1, 0, −1, 0'} y se repiten.`;
      return `Los signos se alternan empezando en +: las derivadas en 0 son ${p.fn === 'sen' ? '0, 1, 0, −1, 0, 1, …' : '1, 0, −1, 0, 1, …'}`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- la binomial: hallar k por dos de sus coeficientes
  // Se arrastra k por la recta; en vivo se ven los factores que caen, k, k − 1 y k − 2. Al comprobar se calculan los coeficientes
  // k(k − 1)/2! y k(k − 1)(k − 2)/3! y se comparan con los pedidos.   params { t2, t3 (números pedidos), sol, ini, mn, mx, ok }
  const XB = v => 34 + (v + 6) / 10 * 272, YB = 150;
  const bin = (k, n) => { let c = 1; for (let i = 0; i < n; i++) c *= (k - i); return c / fact(n); };
  XG.figura('taylor-binomio-k', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.mn, max: p.mx, paso: 0.5, rot: () => 'k', en: v => [XB(v.k), YB], de: x => (x - 34) / 272 * 10 - 6 }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${frT(p.sol)}$: $\\tfrac{k(k-1)}{2!} = ${frT(p.t2)}$ y $\\tfrac{k(k-1)(k-2)}{3!} = ${frT(p.t3)}$`,
    alto: () => 240, pie: 'Arrastra k por la recta: caen los factores k − 1 y k − 2.',
    dib(v, K, p, f) {
      const k = v.k, c2 = bin(k, 2), c3 = bin(k, 3), b2 = Math.abs(c2 - p.t2) < 1e-9, b3 = Math.abs(c3 - p.t3) < 1e-9;
      let h = K.t(8, 18, `meta: x² lleva ${fr(p.t2)} y x³ lleva ${fr(p.t3)}`, 's ta', 'start')
        + K.t(8, 42, '(1 + x)ᵏ = 1 + kx + k(k − 1)/2! · x²', 's tm', 'start') + K.t(30, 60, '+ k(k − 1)(k − 2)/3! · x³ + …', 's tm', 'start');
      h += K.l(34, YB, 306, YB, 'lm');
      for (let n = -6; n <= 4; n++) h += K.l(XB(n), YB - 4, XB(n), YB + 4, 'lm') + K.t(XB(n), YB + 18, N(n), 's tm');
      h += K.c(XB(k - 1), YB, 6, 'fg') + K.c(XB(k - 2), YB, 6, 'fg')
        + K.ar(XB(k), YB - 22, XB(k - 1) + 4, YB - 22, 'lg') + K.ar(XB(k - 1), YB - 40, XB(k - 2) + 4, YB - 40, 'lg')
        + K.t(XB(k - 1), YB - 28, 'k − 1', 's tg') + K.t(XB(k - 2), YB - 46, 'k − 2', 's tg');
      return h + K.f(f, K.t(8, 196, `con k = ${fr(k)}: x² lleva ${fr(c2)} ${b2 ? '✓' : '✗'}`, `s ${b2 ? 'to' : 'tf'}`, 'start')
        + K.t(8, 218, `y x³ lleva ${fr(c3)} ${b3 ? '✓' : '✗'}`, `s ${b3 ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$k = ${frT(v.k)}$: $\\tfrac{k(k-1)}{2!} = ${frT(bin(v.k, 2))}$, $\\tfrac{k(k-1)(k-2)}{3!} = ${frT(bin(v.k, 3))}$`,
    aviso: (v, p) => {
      const c2 = bin(v.k, 2), c3 = bin(v.k, 3);
      if (Math.abs(c2 - p.t2) < 1e-9) return `Con k = ${fr(v.k)} el x² sí da ${fr(p.t2)}, pero el x³ da ${fr(c3)}: hay otro k que sirve para los dos.`;
      if (Math.abs(2 * c2 - p.t2) < 1e-9) return `Con k = ${fr(v.k)}, k(k − 1) = ${fr(p.t2)}: olvidaste dividir entre 2! = 2.`;
      return `Con k = ${fr(v.k)} el x² lleva ${fr(c2)} y el x³ ${fr(c3)}. Iguala k(k − 1)/2! al coeficiente pedido.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- un límite con series: el coeficiente que sobrevive
  // Se arrastra la altura L (en sextos) del límite de g(x) cuando x → 0; en vivo, la recta y = L con el hueco en x = 0. Al comprobar
  // se dibuja g, que se acerca al hueco de verdad.   params { g: 'sen3' | 'cos2', sol (en sextos), den, ini, mn, mx, eg, serie,
  //   trampas: { k: aviso }, mira, ok }
  const LIM = { sen3: x => (Math.sin(x) - x) / x ** 3, cos2: x => (1 - Math.cos(x)) / x ** 2 };
  const C5 = { x: 34, y: 34, w: 260, h: 190 }, B5 = { x0: -3, x1: 3, y0: -1.2, y1: 1.2 };
  const sexto = (k, d) => { const q = frac(k / d); return q[1] === 1 ? N(q[0]) : `${q[0] < 0 ? '−' : ''}${Math.abs(q[0])}/${q[1]}`; };
  XG.figura('maclaurin-limite', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = INTK.plano(B5, C5); return [{ k: 'k', min: p.mn, max: p.mx, paso: 1, rot: () => 'L', en: v => [P.X(2.4), P.Y(v.k / p.den)], de: (x, y) => P.y(y) * p.den }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$\\lim_{x \\to 0} g(x) = ${frT(p.sol / p.den)}$`,
    alto: () => 250, pie: 'Arrastra la recta y = L a la altura del límite.',
    dib(v, K, p, f) {
      const P = INTK.plano(B5, C5), L = v.k / p.den, bien = v.k === p.sol, g = LIM[p.g];
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 / 3, roty: y => sexto(Math.round(y * 6), 6) })
        + K.l(P.X(P.x0), P.Y(L), P.X(P.x1), P.Y(L), 'la gr') + K.c(P.X(0), P.Y(L), 5, 'fn') + K.t(8, 18, p.eg, 's ta', 'start')
        + K.t(332, 18, `L = ${sexto(v.k, p.den)}`, 's ta', 'end');
      return h + K.f(f, INTK.curva(K, P, x => (Math.abs(x) < 1e-6 ? NaN : g(x)), 'lo gr', -3, 3) + K.t(8, 240, p.serie, 's to', 'start')
        + ojo(K, bien, bien ? 'el límite' : `límite: ${sexto(p.sol, p.den)}`, 332, 34));
    },
    lee: (v, p) => `Tu altura: $L = ${frT(v.k / p.den)}$`,
    aviso: (v, p) => p.trampas?.[String(v.k)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- integrar término a término: una integral sin primitiva
  // e^(−x²) no tiene primitiva elemental, pero su serie sí se integra. Se arrastran los cuatro primeros términos de ∫₀¹ e^(−x²) dx.
  // Al comprobar, la escalera de sumas parciales se acerca al área.   params { fichas, metas, trampas, mira: [4], ok }
  const C6 = { x: 34, y: 116, w: 170, h: 90 }, ESC = { x: 230, y: 116, w: 100, h: 90 };
  XG.rotula('maclaurin-integra', {
    slots: () => [{ x: 50, y: 78, w: 52, h: 32 }, { x: 126, y: 78, w: 52, h: 32 }, { x: 202, y: 78, w: 52, h: 32 }, { x: 278, y: 78, w: 52, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 230,
    texto: () => '$\\int_0^1 e^{-x^2}\\,dx = 1 - \\tfrac{1}{3} + \\tfrac{1}{10} - \\tfrac{1}{42} + \\cdots \\approx 0.743$',
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 1.1, y0: 0, y1: 1.1 }, C6), g = x => Math.exp(-x * x);
      let h = K.t(8, 18, 'e⁻ˣ² = 1 − x² + x⁴/2! − x⁶/3! + …', 's tm', 'start') + K.t(8, 44, '∫₀¹ e⁻ˣ² dx =', 's ta', 'start');
      h += K.t(88, 84, '−', 'ta') + K.t(164, 84, '+', 'ta') + K.t(240, 84, '−', 'ta') + K.t(318, 84, '…', 's ta', 'start');
      h += INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.area(K, P, g, 0, 1, 'fn') + INTK.curva(K, P, g, 'la gr', 0, 1.1) + K.t(P.X(1.1), P.Y(0.62), 'y = e⁻ˣ²', 's ta', 'end');
      const Q = INTK.plano({ x0: 0, x1: 4, y0: 0.6, y1: 1.05 }, ESC), ps = [1, 2 / 3, 23 / 30, 23 / 30 - 1 / 42];
      let e = K.l(ESC.x, Q.Y(0.7468), ESC.x + ESC.w, Q.Y(0.7468), 'lo d') + K.t(ESC.x + ESC.w, Q.Y(0.7468) - 4, 'área', 's to', 'end');
      ps.forEach((s, i) => { e += K.l(Q.X(i), Q.Y(s), Q.X(i + 1), Q.Y(s), 'la gr') + (i ? K.l(Q.X(i), Q.Y(ps[i - 1]), Q.X(i), Q.Y(s), 'la') : ''); });
      e += K.t(ESC.x, ESC.y - 6, 'sumas parciales → 0.743', 's to', 'start');
      return h + K.f(f, e);
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------ en movimiento: la cascada de derivadas que da f⁽ⁿ⁾(0) = cₙ · n!
  // Se fija el valor de f⁽ⁿ⁾(0) y al soltar el término cₙxⁿ baja piso a piso: cada derivada baja el exponente y lo multiplica al
  // coeficiente; abajo llega cₙ · n!. Tu ficha vuela a la regla para compararse.
  //   tiro { q, ef, n, c: [num, den], m (= cₙ · n!), otras: { v: aviso }, cuenta }
  const RX = v => 176 + v / 24 * 150;
  const cascada = (t, pisos) => { let a = t.c[0], b = t.c[1]; for (let i = 0; i < pisos; i++) a *= (t.n - i); const g = gcd(a, b); return [a / g, b / g]; };
  const qtxt = ([a, b]) => (b === 1 ? `${a}` : `${a}/${b}`);
  XG.tiros('taylor-deriva-cascada', {
    perilla: t => ({ et: `f${sup(`(${t.n})`).replace('(', '⁽').replace(')', '⁾')}(0)`, min: 0, max: 24, cara: v => v, lee: v => String(v) }),
    meta: t => t.m, alto: 214, ms: 2200, pie: 'Fija el valor y suelta: el término baja derivada por derivada.',
    dib(t, v, K, p, f) {
      const pisos = v == null ? 0 : Math.min(t.n, Math.floor(f * (t.n + 1))), H = 140 / t.n;
      let h = K.t(8, 18, `f(x) = ${t.ef}`, 's ta', 'start') + K.t(150, 18, `término: c${sub(t.n)} x${sup(t.n)}`, 's tm', 'start');
      for (let i = 0; i < t.n; i++) {
        const y = 40 + i * H;
        h += K.r(30, y, 110, H - 4, i < pisos ? 'fk' : 'fn', 3) + K.t(146, y + H / 2 + 2, `× ${t.n - i}`, `s ${i < pisos ? 'ta' : 'tm'}`, 'start');
      }
      const cy = 40 + pisos * H - (pisos === t.n ? 2 : 0), val = cascada(t, pisos), exp = t.n - pisos;
      const cara = v == null || f < 0.05 ? `? · x${sup(t.n)}` : exp ? `${qtxt(val)} · x${sup(exp)}` : qtxt(val);
      h += K.r(42, Math.min(cy, 188) - 2, 86, 22, 'fa', 6) + K.t(85, Math.min(cy, 188) + 13, cara, 's');
      h += K.l(176, 196, 326, 196, 'lm');
      for (let k = 0; k <= 24; k += 4) h += K.l(RX(k), 192, RX(k), 200, 'lm') + K.t(RX(k), 212, String(k), 's tm');
      if (v == null) return h;
      const bx = 176 + (RX(v) - 176) * Math.min(1, f * 1.4), by = 196 - 60 * Math.sin(Math.PI * Math.min(1, f * 1.4));
      h += K.c(bx, by, 7, 'fg') + K.t(250, 52, `tu valor: ${v}`, 's tg');
      if (f < 1) return h;
      const bien = v === t.m;
      return h + K.l(RX(t.m), 182, RX(t.m), 200, 'lo gr') + K.t(250, 74, `cₙ · n! = ${t.m} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`);
    },
    falla: (t, v) => t.otras?.[v] || `Con ${v} no cuadra: f⁽ⁿ⁾(0) = cₙ · n!, y cₙ es el coeficiente de x${sup(t.n)} en la serie de ${t.ef}.`,
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/games/int-escena-39.js
// Cálculo Integral · juegos de la lección int-39 «Aproximar con polinomios» (spec 2026-12-07-curso-calculo-integral). El polinomio
// de Taylor Tₙ se pega a f cerca del centro a y se despega lejos; el residuo Rₙ = f − Tₙ cumple la desigualdad de Taylor
// |Rₙ(x)| ≤ M·|x − a|ⁿ⁺¹/(n + 1)!, con M la cota de |f⁽ⁿ⁺¹⁾| entre a y x; el grado que hace falta es el primero cuya cota queda bajo
// la tolerancia; y si la serie alterna, el error es menor que el primer término que se deja fuera. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                            // número de la escena (con «−»)
  const T = v => String(Math.round(v * 10000) / 10000);               // número para TeX
  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');
  const sup = n => String(n).split('').map(c => SUP[+c]).join('');
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  // Una cifra pequeña que se lea: 0.0054, 0.00089 o 2.2·10⁻⁵.
  const cifra = v => {
    if (!Number.isFinite(v)) return '—';
    if (v === 0) return '0';
    if (Math.abs(v) >= 1e-4) return N(Number(v.toPrecision(2)), 8);
    const e = Math.floor(Math.log10(Math.abs(v))), m = Math.round(v / 10 ** e * 10) / 10;
    return `${N(m, 1)}·10⁻${sup(-e)}`;
  };
  const marca = (bien, s, y = 16) => K => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  // Funciones con su serie de Maclaurin: valor y coeficiente k-ésimo.
  const FN = {
    sen: { f: Math.sin, c: k => (k % 2 ? (((k - 1) / 2) % 2 ? -1 : 1) / fact(k) : 0) },
    cos: { f: Math.cos, c: k => (k % 2 ? 0 : ((k / 2) % 2 ? -1 : 1) / fact(k)) },
    exp: { f: Math.exp, c: k => 1 / fact(k) },
    expneg: { f: x => Math.exp(-x), c: k => (k % 2 ? -1 : 1) / fact(k) },
  };
  const Tn = (fn, n) => x => { let s = 0; for (let k = 0; k <= n; k++) s += FN[fn].c(k) * x ** k; return s; };
  // Derivadas (en valor absoluto) para el techo M.
  const DER = { 'ln-2': t => 1 / t ** 2, 'ln-3': t => 2 / t ** 3, 'inv-2': t => 2 / t ** 3, 'inv-3': t => 6 / t ** 4 };

  // ------------------------------------------------------------------- el grado justo: Tₙ se pega a f cerca del centro
  // Se desliza el grado n y la curva de Tₙ (centrada en 0) cambia en vivo junto a f. Vale el menor n con |f(x₀) − Tₙ(x₀)| < tol.
  // Al comprobar sale la distancia en x₀.   params { fn, ef, x0, tol, nmax, sol, ini, B, igual, ok }
  const C1 = { x: 34, y: 26, w: 280, h: 158 };
  const err1 = (p, n) => Math.abs(FN[p.fn].f(p.x0) - Tn(p.fn, n)(p.x0));
  XG.figura('aproxima-pega-curva', {
    ini: p => ({ n: p.ini }),
    manijas: p => [{ k: 'n', min: 0, max: p.nmax, paso: 1, et: 'grado n del polinomio' }],
    ok: (v, p) => v.n === p.sol,
    sol: p => ({ n: p.sol }),
    texto: p => `$n = ${p.sol}$: $|${p.tf}(${p.x0}) - T_{${p.sol}}(${p.x0})| \\approx ${T(err1(p, p.sol))} < ${p.tol}$, y con grado menor no alcanza`,
    alto: () => 262, pie: 'Desliza el grado: la curva de Tₙ cambia junto a f.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C1), F = FN[p.fn].f, Q = Tn(p.fn, v.n), e = err1(p, v.n), bien = v.n === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true })
        + K.l(P.X(p.x0), P.Y(P.y0), P.X(p.x0), P.Y(P.y1), 'lm d') + K.t(P.X(p.x0), P.Y(P.y0) + 14, `x₀ = ${N(p.x0)}`, 's tm')
        + INTK.curva(K, P, F, 'lg gr') + INTK.curva(K, P, Q, 'la gr')
        + K.t(8, 16, `y = ${p.ef}`, 's tg', 'start') + K.t(8 + (p.ef.length + 4) * 6.2 + 12, 16, `y = T${sub(v.n)}(x)`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(p.x0), P.Y(Math.max(P.y0, Math.min(P.y1, F(p.x0)))), P.X(p.x0), P.Y(Math.max(P.y0, Math.min(P.y1, Q(p.x0)))), 'lo gr')
        + K.c(P.X(p.x0), P.Y(F(p.x0)), 4, 'fo') + marca(e < p.tol && bien, `|f − T${sub(v.n)}| = ${cifra(e)}`, 34)(K));
    },
    lee: (v, p) => `En $x = ${p.x0}$: $|${p.tf}(${p.x0}) - T_{${v.n}}(${p.x0})| \\approx ${T(err1(p, v.n))}$`,
    aviso: (v, p) => {
      const e = err1(p, v.n);
      if (e >= p.tol) return `T${sub(v.n)} todavía queda a ${cifra(e)} de f en x = ${N(p.x0)}: más que ${N(p.tol, 4)}. Sube el grado.`;
      if (Math.abs(e - err1(p, p.sol)) < 1e-12) return p.igual;
      return `T${sub(v.n)} cumple, pero sobra: hay un grado menor que ya queda a menos de ${N(p.tol, 4)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------- dónde centrar: cerca de x₀ y donde f se conozca exacta
  // Se arrastra el centro a por la curva y = √x; la recta tangente T₁ se mueve con él. Vale el centro que da la mejor estimación de
  // √x₀ con números exactos. Al comprobar salen T₁(x₀) y el error.   params { x0, mn, mx, sol, ini, B, cuadrados, ok }
  const C2 = { x: 34, y: 30, w: 280, h: 186 };
  const t1 = a => x => Math.sqrt(a) + (x - a) / (2 * Math.sqrt(a));
  XG.figura('aproxima-elige-centro', {
    ini: p => ({ a: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C2); return [{ k: 'a', min: p.mn, max: p.mx, paso: 1, rot: () => 'a', en: v => [P.X(v.a), P.Y(Math.sqrt(v.a))], de: x => P.x(x) }]; },
    ok: (v, p) => v.a === p.sol,
    sol: p => ({ a: p.sol }),
    texto: p => `$a = ${p.sol}$: $T_1(x) = ${Math.sqrt(p.sol)} + \\tfrac{x - ${p.sol}}{${2 * Math.sqrt(p.sol)}}$, $T_1(${p.x0}) = ${T(t1(p.sol)(p.x0))}$ y $\\sqrt{${p.x0}} \\approx ${T(Math.sqrt(p.x0))}$`,
    alto: () => 250, pie: 'Arrastra el centro a por la curva: la tangente lo sigue.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C2), L = t1(v.a), e = Math.abs(L(p.x0) - Math.sqrt(p.x0)), bien = v.a === p.sol;
      let h = INTK.ejes(K, P, { dx: 4, dy: 1, rejilla: true })
        + K.l(P.X(p.x0), P.Y(P.y0), P.X(p.x0), P.Y(P.y1), 'lm d') + K.t(P.X(p.x0) + 4, P.Y(P.y1) + 12, `x₀ = ${p.x0}`, 's tm', 'start')
        + INTK.curva(K, P, Math.sqrt, 'lg gr') + INTK.curva(K, P, L, 'la gr') + K.t(8, 16, 'y = √x', 's tg', 'start') + K.t(70, 16, 'tangente T₁', 's ta', 'start');
      return h + K.f(f, K.c(P.X(p.x0), P.Y(L(p.x0)), 4, 'fo') + K.c(P.X(p.x0), P.Y(Math.sqrt(p.x0)), 3, 'fg')
        + K.t(332, 34, `T₁(${p.x0}) = ${N(L(p.x0), 4)}`, 's to', 'end') + marca(bien, `error ≈ ${cifra(e)}`, 50)(K));
    },
    lee: (v, p) => `$a = ${v.a}$: $T_1(${p.x0}) \\approx ${T(t1(v.a)(p.x0))}$, frente a $\\sqrt{${p.x0}} \\approx ${T(Math.sqrt(p.x0))}$`,
    aviso: (v, p) => {
      if (v.a === p.x0) return `Centrar en ${p.x0} pide conocer √${p.x0}, justo el número que quieres estimar.`;
      if (p.cuadrados.includes(v.a)) return `√${v.a} = ${Math.sqrt(v.a)} es exacta, pero ${v.a} queda a ${Math.abs(v.a - p.x0)} de ${p.x0}: lejos del centro la tangente se despega. Hay un cuadrado más cerca.`;
      return `√${v.a} no es un número exacto: para escribir T₁ necesitas f(a) y f′(a) conocidos. Busca un cuadrado perfecto cerca de ${p.x0}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- el techo M: la cota de |f⁽ⁿ⁺¹⁾| entre a y x
  // Se ven |f⁽ⁿ⁾| (gris) y |f⁽ⁿ⁺¹⁾| (acento) y el tramo [a, x] sombreado. Se arrastra el techo M a la menor altura que cubre la
  // derivada correcta en el tramo. Al comprobar salen el punto más alto y la cota del residuo.
  //   params { d1, d2 (claves de DER: derivada n y n + 1), e1, e2, a, x, n, B, mx, paso, ini, sol, otra, fuera, enx, ok }
  const C3 = { x: 34, y: 30, w: 270, h: 186 };
  XG.figura('residuo-techo-m', {
    ini: p => ({ M: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C3); return [{ k: 'M', min: 0, max: p.mx, paso: p.paso, rot: () => 'M', en: v => [P.X(p.B.x1) - 6, P.Y(v.M)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.M === p.sol,
    sol: p => ({ M: p.sol }),
    texto: p => `$M = ${p.sol}$: $|R_${p.n}(${p.x})| \\le \\tfrac{${p.sol} \\cdot ${T(Math.abs(p.x - p.a))}^{${p.n + 1}}}{${p.n + 1}!} \\approx ${T(p.sol * Math.abs(p.x - p.a) ** (p.n + 1) / fact(p.n + 1))}$`,
    alto: () => 250, pie: 'Arrastra el techo M: debe cubrir la derivada que pide la cota.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C3), D1 = DER[p.d1], D2 = DER[p.d2], lo = Math.min(p.a, p.x), hi = Math.max(p.a, p.x), bien = v.M === p.sol;
      const cota = v.M * (hi - lo) ** (p.n + 1) / fact(p.n + 1);
      let h = INTK.ejes(K, P, { dx: 0.5, dy: p.B.y1 > 5 ? 2 : 1, etx: 't', ety: '' }) + INTK.area(K, P, D2, lo, hi, 'fn')
        + K.l(P.X(lo), P.Y(0), P.X(lo), P.Y(P.y1), 'lm d') + K.l(P.X(hi), P.Y(0), P.X(hi), P.Y(P.y1), 'lm d')
        + K.t(P.X(lo) + 4, P.Y(P.y1) + 22, `a = ${N(p.a)}`, 's tm', 'start') + K.t(P.X(hi) + 4, P.Y(P.y1) + 22, `x = ${N(p.x)}`, 's tm', 'start')
        + INTK.curva(K, P, D1, 'lm gr') + INTK.curva(K, P, D2, 'la gr')
        + K.t(8, 16, p.e2, 's ta', 'start') + K.t(170, 16, p.e1, 's tm', 'start')
        + K.l(P.X(P.x0), P.Y(v.M), P.X(P.x1), P.Y(v.M), 'lo gr') + K.t(P.X(P.x0) + 4, P.Y(v.M) - 5, `M = ${N(v.M)}`, 's to', 'start');
      const tope = Math.abs(D2(lo)) > Math.abs(D2(hi)) ? lo : hi;
      return h + K.f(f, K.c(P.X(tope), P.Y(D2(tope)), 5, 'fo') + marca(bien, `|R${sub(p.n)}| ≤ ${cifra(cota)}`, 34)(K));
    },
    lee: (v, p) => `$M = ${T(v.M)}$; en el tramo de $${p.a}$ a $${p.x}$, $|f^{(${p.n + 1})}|$ llega hasta $${T(p.sol)}$`,
    aviso: (v, p) => {
      if (v.M === p.otra) return `Ese techo cubre ${p.e1.split(' =')[0]}, la derivada n = ${p.n}. La cota de Rₙ usa la derivada n + 1 = ${p.n + 1}.`;
      if (v.M < p.sol) return Math.abs(v.M - p.enx) <= p.paso ? `Eso es casi lo que vale la derivada en t = x = ${p.x}; en el otro extremo del tramo es más alta y se sale del techo.` : `La curva de la derivada ${p.n + 1} se sale por encima del techo dentro del tramo: M debe cubrirla de a a x.`;
      if (Math.abs(v.M - p.fuera) <= p.paso) return `Ese techo cubre la curva también fuera del tramo. Solo importa lo que pasa entre a = ${p.a} y x = ${p.x}.`;
      return `M = ${N(v.M)} sirve como cota, pero no es la menor: bájalo hasta que toque la curva dentro del tramo.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------- armar la cota: M, la potencia n + 1 y (n + 1)!
  // Se arrastran a |Rₙ| ≤ □ · □ / □ = □ la cota M, la potencia, el factorial y el resultado. Al comprobar sale el error real.
  //   params { linea1, linea2, linea3, metas, fichas, n, real, trampas, mira: [4], ok }
  XG.rotula('residuo-arma-cota', {
    slots: () => [{ x: 84, y: 156, w: 56, h: 36 }, { x: 172, y: 132, w: 72, h: 34 }, { x: 172, y: 182, w: 72, h: 34 }, { x: 278, y: 156, w: 76, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$|R_${p.n}| \\le \\tfrac{${p.metas[0]} \\cdot ${p.tpot}}{${p.n + 1}!} = ${p.metas[3]}$`,
    fondo(K, p, f) {
      let h = K.t(8, 18, p.linea1, 's ta', 'start') + K.t(8, 40, p.linea2, 's tm', 'start') + K.t(8, 60, p.linea3, 's tm', 'start')
        + K.t(8, 162, `|R${sub(p.n)}| ≤`, '', 'start') + K.t(124, 162, '·', '') + K.l(132, 157, 212, 157, 'la gr') + K.t(226, 162, '=', '');
      return h + K.f(f, K.t(332, 90, `error real ≈ ${p.real} ✓`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------- serie alternante: el error es menor que el primer término omitido
  // Las sumas parciales Sₖ de una serie alternante saltan de un lado al otro del valor. Se arrastra k (cuántos términos se usan):
  // vale el menor k cuyo primer término omitido es menor que la tolerancia. Al comprobar salen el valor verdadero y el término omitido.
  //   params { x (de ln(1 + x)), ev, tol, kmax, sol, ini, B, ultimo, ok }
  const C5 = { x: 40, y: 34, w: 276, h: 176 };
  const term5 = (p, k) => p.x ** k / k;                                // tamaño del término k de ln(1 + x)
  const S5 = (p, k) => { let s = 0; for (let j = 1; j <= k; j++) s += (j % 2 ? 1 : -1) * term5(p, j); return s; };
  XG.figura('residuo-zigzag', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C5); return [{ k: 'k', min: 1, max: p.kmax, paso: 1, rot: () => 'k', en: v => [P.X(v.k), P.Y(S5(p, v.k))], de: x => P.x(x) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${p.sol}$: el primer término que se deja fuera mide $\\tfrac{${p.x}^{${p.sol + 1}}}{${p.sol + 1}} \\approx ${T(term5(p, p.sol + 1))} < ${p.tol}$, y con ${p.sol - 1} términos mediría $${T(term5(p, p.sol))}$`,
    alto: () => 250, pie: 'Arrastra k: usas los primeros k términos.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C5), val = Math.log(1 + p.x), bien = v.k === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.05, etx: 'k', ety: 'Sₖ', rejilla: true }) + K.t(8, 16, p.ev, 's ta', 'start');
      const pts = []; for (let k = 1; k <= p.kmax; k++) pts.push([P.X(k), P.Y(S5(p, k))]);
      h += K.pl(pts, 'lm') + pts.map(([x, y], i) => K.c(x, y, i + 1 <= v.k ? 4 : 3, i + 1 <= v.k ? 'fa' : 'fn')).join('')
        + K.l(P.X(v.k), P.Y(P.y0), P.X(v.k), P.Y(P.y1), 'la d');
      return h + K.f(f, K.l(P.X(P.x0), P.Y(val), P.X(P.x1), P.Y(val), 'lo gr d') + K.t(P.X(P.x1), P.Y(val) - 6, `ln ${N(1 + p.x)}`, 's to', 'end')
        + marca(bien, `omitido: ${cifra(term5(p, v.k + 1))}`, 34)(K));
    },
    lee: (v, p) => `Con $${v.k}$ términos: $S_{${v.k}} \\approx ${T(S5(p, v.k))}$; el primero que se deja fuera mide $${T(term5(p, v.k + 1))}$`,
    aviso: (v, p) => {
      const o = term5(p, v.k + 1);
      if (v.k === p.sol + 1) return p.ultimo;
      if (o >= p.tol) return `Con ${v.k} términos, el primero que dejas fuera mide ${cifra(o)}: más que ${N(p.tol, 4)}. Usa más términos.`;
      return `Con ${v.k} términos también alcanza, pero sobran: con menos, el término omitido ya es menor que ${N(p.tol, 4)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- el péndulo: hasta qué ángulo sirve sen θ ≈ θ
  // Se abre el péndulo arrastrando la pesa (en grados). sen θ = θ − θ³/6 + … alterna, así que el error de sen θ ≈ θ es menor que
  // θ³/6 (θ en radianes). Vale el mayor ángulo entero con θ³/6 < tol. Al comprobar salen θ en radianes, sen θ y la cota.
  //   params { tol, max, sol, ini, ok }
  const PX = 170, PY = 40, LP = 170;
  const rad = d => d * Math.PI / 180;
  XG.figura('aproxima-pendulo', {
    ini: p => ({ d: p.ini }),
    manijas: p => [{ k: 'd', min: 1, max: p.max, paso: 1, en: v => [PX + LP * Math.sin(rad(v.d)), PY + LP * Math.cos(rad(v.d))], de: (x, y) => Math.atan2(x - PX, y - PY) * 180 / Math.PI }],
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => `$\\theta = ${p.sol}^\\circ \\approx ${T(rad(p.sol))}$ rad: $\\tfrac{\\theta^3}{6} \\approx ${T(rad(p.sol) ** 3 / 6)} < ${p.tol}$, y con $${p.sol + 1}^\\circ$ la cota ya pasa de ${p.tol}`,
    alto: () => 250, pie: 'Arrastra la pesa para abrir el péndulo.',
    dib(v, K, p, f) {
      const t = rad(v.d), bx = PX + LP * Math.sin(t), by = PY + LP * Math.cos(t), b = t ** 3 / 6, bien = v.d === p.sol;
      let h = K.r(PX - 60, PY - 8, 120, 8, 'fn', 1) + K.l(PX, PY, PX, PY + LP + 8, 'ls d')
        + K.l(PX, PY, bx, by, 'la gr') + K.c(bx, by, 9, 'fa')
        + K.pl(Array.from({ length: 13 }, (_, i) => { const a = t * i / 12; return [PX + 54 * Math.sin(a), PY + 54 * Math.cos(a)]; }), 'lo')
        + K.t(PX - 10, PY + 74, `θ = ${v.d}°`, 's to', 'end') + K.t(8, 16, `meta: error de sen θ ≈ θ menor que ${N(p.tol, 4)}`, 's ta', 'start');
      return h + K.f(f, K.t(8, 214, `θ = ${N(t, 3)} rad · sen θ = ${N(Math.sin(t), 4)}`, 's tm', 'start')
        + marca(b < p.tol && bien, `θ³/6 ≈ ${cifra(b)}`, 236)(K));
    },
    lee: (v, p) => `$\\theta = ${v.d}^\\circ \\approx ${T(rad(v.d))}$ rad; la cota del error es $\\tfrac{\\theta^3}{6} \\approx ${T(rad(v.d) ** 3 / 6)}$`,
    aviso: (v, p) => {
      const t = rad(v.d), b = t ** 3 / 6;
      if (b >= p.tol) return `Con ${v.d}° = ${N(t, 3)} rad, θ³/6 ≈ ${cifra(b)}: ya pasa de ${N(p.tol, 4)}. Cierra el péndulo.`;
      return `Con ${v.d}° la cota θ³/6 ≈ ${cifra(b)} todavía queda bajo ${N(p.tol, 4)}: puedes abrir más. Se pide el mayor ángulo.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------- en movimiento: la sonda que lleva Tₙ desde el centro hasta x₀
  // Se fija el grado n y al soltar una sonda recorre la curva de Tₙ desde a = 0 hasta x₀; al llegar sale la cota de Taylor
  // M·|x₀|ⁿ⁺¹/(n + 1)!. Vale el menor n cuya cota queda bajo la tolerancia.
  //   tiro { q, et, fn, ef, x0, M, tol, T, max, B, trampas: { n: aviso }, cuenta }
  const C7 = { x: 34, y: 34, w: 280, h: 150 };
  const cota7 = (t, n) => t.M * Math.abs(t.x0) ** (n + 1) / fact(n + 1);
  XG.tiros('aproxima-sonda-grado', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `n = ${v}` }),
    meta: t => t.T, alto: 220, ms: 1800, pie: 'Fija el grado y suelta: la sonda sigue a Tₙ.',
    dib(t, v, K, p, f) {
      const P = INTK.plano(t.B, C7), F = FN[t.fn].f;
      let h = INTK.ejes(K, P, { dx: t.dx || 0.5, dy: t.dy || 1, rejilla: true }) + INTK.curva(K, P, F, 'lg gr')
        + K.l(P.X(t.x0), P.Y(P.y0), P.X(t.x0), P.Y(P.y1), 'lm d') + K.t(P.X(t.x0) - 4, P.Y(P.y1) + 2, `x₀ = ${N(t.x0)}`, 's tm', 'end')
        + K.t(8, 16, `y = ${t.ef} · tolerancia ${N(t.tol, 4)}`, 's tg', 'start');
      if (v == null) return h;
      const Q = Tn(t.fn, v), xs = t.x0 * f, b = cota7(t, v), bien = v === t.T;
      h += INTK.curva(K, P, Q, 'la gr', Math.min(0, xs), Math.max(0, xs)) + K.c(P.X(xs), P.Y(Math.max(P.y0, Math.min(P.y1, Q(xs)))), 6, 'fA');
      if (f < 1) return h + K.t(332, 212, `T${sub(v)} en camino`, 's tm', 'end');
      return h + K.t(332, 212, `cota: ${cifra(b)} ${b < t.tol ? '<' : '≥'} ${N(t.tol, 4)}`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (t.trampas?.[v]) return t.trampas[v];
      const b = cota7(t, v);
      if (b >= t.tol) return `Con n = ${v} la cota es ${cifra(b)}: todavía no baja de ${N(t.tol, 4)}. Sube el grado.`;
      return `Con n = ${v} la cota ya es ${cifra(b)}, pero n = ${v - 1} también alcanza: busca el menor grado.`;
    },
    cuenta: t => t.cuenta,
  });
})();
;
//#archivo js/explora-int-1.js
// Cálculo Integral · explicación de int-1 «Notación sigma y sumas» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: la sigma es una receta para sumar; luego sus reglas, los atajos de Gauss, las sumas que se cancelan y el
// límite de una suma. Los ejemplos no son los de los ejercicios.
{
  // Plano y ejes propios (las explicaciones se cargan sin los kits de los juegos).
  const N = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const plano = (B, c) => ({ ...B, X: x => c.x + (x - B.x0) * c.w / (B.x1 - B.x0), Y: y => c.y + c.h - (y - B.y0) * c.h / (B.y1 - B.y0),
    y: py => B.y0 + (c.y + c.h - py) * (B.y1 - B.y0) / c.h });
  const ejes = (K, P, dx, dy, etx) => {
    let h = K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lm') + K.t(P.X(P.x1) + 4, P.Y(0) - 6, etx, 's tm', 'start');
    for (let x = dx; dx && x <= P.x1 + 1e-9; x += dx) h += K.l(P.X(x), P.Y(0) - 3, P.X(x), P.Y(0) + 3, 'lm') + K.t(P.X(x), P.Y(0) + 14, N(x), 's tm');
    for (let y = dy; dy && y <= P.y1 + 1e-9; y += dy) h += K.l(P.X(0) - 3, P.Y(y), P.X(0) + 3, P.Y(y), 'lm') + K.t(P.X(0) - 6, P.Y(y) + 4, N(y), 's tm', 'end');
    return h;
  };
  const SIG = (K, x, y, arriba, abajo, termino, cls = 'ta') =>
    `<text class="xt ${cls}" x="${XPK.n(x)}" y="${XPK.n(y)}" style="text-anchor:middle;font-size:30px">Σ</text>`
    + K.t(x, y - 26, arriba, 's tm') + K.t(x, y + 14, abajo, 's tm') + K.t(x + 16, y - 5, termino, cls, 'start');

  // 1 · qué dice una sigma: Σ (2i + 1) de i = 2 a 5, término a término
  const XC = i => 120 + i * 30;
  const receta = (v, K) => {
    const k = Math.round(v.k), letra = v.j > 0.5 ? 'k' : 'i';
    let h = SIG(K, 30, 70, '5', `${letra} = 2`, `(2${letra} + 1)`) + K.l(104, 170, 332, 170, 'lm');
    for (let i = 0; i <= 6; i++) {
      const lit = i >= 2 && i < 2 + k, y = 2 * i + 1, al = y * 9;
      h += K.r(XC(i) - 10, 170 - al, 20, al, lit ? 'fa' : 'fn', 2) + K.t(XC(i), 186, `${letra} = ${i}`, 's tm');
      if (lit) h += K.t(XC(i), 166 - al, `${y}`, 's ta');
    }
    return h + K.f(v.tot, K.t(30, 130, '5 + 7 + 9 + 11', 's to', 'start') + K.t(30, 150, '= 32', 'to', 'start'))
      + K.f(v.tot, K.l(XC(2) - 12, 200, XC(5) + 12, 200, 'lo gr') + K.t(XC(3.5), 216, '5 − 2 + 1 = 4 términos', 's to'));
  };
  const XD = i => 40 + (i - 1) * 20;
  const dobles = (v, K) => {
    let h = SIG(K, 30, 48, `${v.n}`, 'i = 1', '2i') + K.l(30, 196, 332, 196, 'lm');
    for (let i = 1; i <= 14; i++) {
      const al = 2 * i * 4.5, lit = i <= v.n;
      h += K.r(XD(i) - 7, 196 - al, 14, al, lit ? 'fa' : 'fn', 2) + K.t(XD(i), 210, `${i}`, 's tm');
    }
    return h + K.t(332, 24, `último término: 2·${v.n} = ${2 * v.n}`, 's ta', 'end');
  };

  // 2 · reglas: cada barra tiene un piso que depende de i (ki·i) y uno constante (kc)
  const XR = i => 60 + (i - 1) * 46;
  const reglas = (v, K) => {
    let h = K.l(30, 200, 310, 200, 'lm');
    for (let i = 1; i <= 5; i++) {
      const a = v.ki * i * 8, b = v.kc * 8;
      h += K.r(XR(i) - 14, 200 - a, 28, a, 'fa', 2) + K.r(XR(i) - 14, 200 - a - b, 28, b, 'fg', 2) + K.t(XR(i), 214, `i = ${i}`, 's tm');
    }
    const ki = Math.round(v.ki), kc = Math.round(v.kc);
    const t = ki && kc ? `Σ (${ki === 1 ? '' : ki}i + ${kc})` : ki ? `Σ ${ki}i` : `Σ ${kc}`;
    h += K.t(8, 18, `${t}, i de 1 a 5`, 'ta', 'start');
    return h + K.f(v.x, K.r(150, 26, 180, 44, 'fn', 6) + K.t(240, 44, 'Σ i·i ≠ (Σ i)·(Σ i)', 'tf') + K.t(240, 62, 'con i de 1 a 2: 5 ≠ 9', 's tf'));
  };
  const cincos = (v, K) => {
    let h = K.l(20, 200, 200, 200, 'lm') + K.t(8, 18, 'Σ 5, con i de 1 a 8', 'ta', 'start');
    for (let i = 1; i <= 8; i++) h += K.r(24 + (i - 1) * 21, 200 - 15, 17, 15, 'fg', 2);
    const al = v.k * 2.6;
    return h + K.r(250, 200 - al, 40, al, 'fa', 3) + K.l(240, 200, 300, 200, 'lm') + K.t(270, 194 - al, N(v.k), 'ta');
  };

  // 3 · Gauss: la escalera, su copia girada y el cuadrado de los impares
  const BE = 16, XE = 20, YE = 200;
  const escalera = (n, K, cls = 'fa') => { let h = ''; for (let j = 1; j <= n; j++) for (let k = 0; k < j; k++) h += K.r(XE + (j - 1) * BE + 0.5, YE - (k + 1) * BE + 0.5, BE - 1, BE - 1, cls, 2); return h; };
  const gauss = (v, K) => {
    const n = Math.round(v.n);
    let h = K.l(XE - 4, YE, XE + 6 * BE + 6, YE, 'lm') + escalera(n, K), copia = '';
    for (let j = 1; j <= 6; j++) for (let k = j; k <= 6; k++) copia += K.r(XE + (j - 1) * BE + 0.5, YE - (k + 1) * BE + 0.5, BE - 1, BE - 1, 'fg', 2);
    h += K.f(v.copia, copia + K.t(XE + 3 * BE, YE + 16, '6 de ancho, 7 de alto', 's tg'));
    let cuadro = '';
    for (let c = 1; c <= 5; c++) for (let a = 0; a < c; a++) for (let b = 0; b < c; b++) if (a === c - 1 || b === c - 1) cuadro += K.r(200 + a * 18, 110 - (b + 1) * 18 + 0.5, 17, 17, c % 2 ? 'fa' : 'fg', 2);
    h += K.f(v.imp, cuadro + K.t(245, 126, '1 + 3 + 5 + 7 + 9 = 5²', 's ta'));
    return h + K.f(v.cub, K.t(332, 160, 'Σ i² = n(n + 1)(2n + 1)/6', 's to', 'end') + K.t(332, 180, 'Σ i³ = (n(n + 1)/2)²', 's to', 'end'));
  };
  const muro = (v, K) => K.l(XE - 4, YE, XE + 10 * BE + 6, YE, 'lm') + escalera(v.n, K) + K.t(332, 24, `columnas: ${v.n}`, 's ta', 'end');

  // 4 · telescópica (escalones de cuadrados) y el límite de Σ i/n²
  const PT = plano({ x0: 0, x1: 6, y0: 0, y1: 37 }, { x: 24, y: 40, w: 130, h: 160 });
  const PL = plano({ x0: 0, x1: 11, y0: 0, y1: 1.2 }, { x: 186, y: 40, w: 136, h: 160 });
  const cancela = (v, K) => {
    let h = K.f(v.tel, ejes(K, PT, 1, 0, 'i'));
    for (let i = 1; i <= 5; i++) {
      const a = i * i, b = (i + 1) * (i + 1);
      h += K.f(v.tel, K.l(PT.X(i), PT.Y(a), PT.X(i + 1), PT.Y(a), 'lm') + K.r(PT.X(i + 1) - 4, PT.Y(b), 8, PT.Y(a) - PT.Y(b), i % 2 ? 'fa' : 'fg', 1));
    }
    h += K.f(v.tel, K.t(8, 22, 'Σ ((i + 1)² − i²), i de 1 a 5', 's ta', 'start'));
    h += K.f(v.sube, K.l(PT.X(6) + 10, PT.Y(1), PT.X(6) + 10, PT.Y(36), 'lo gr') + K.t(PT.X(1), PT.Y(30), 'sube 36 − 1 = 35', 's to', 'start'));
    if (v.lim > 0.01) {
      h += K.f(v.lim, ejes(K, PL, 5, 0.5, 'n') + K.t(332, 22, 'Sₙ = Σ i/n²', 's ta', 'end'));
      for (let n = 1; n <= 10; n++) h += K.f(v.lim, K.c(PL.X(n), PL.Y((n + 1) / (2 * n)), 3.5, 'fa'));
      h += K.f(v.L, K.l(PL.X(0), PL.Y(0.5), PL.X(11), PL.Y(0.5), 'lo d') + K.t(PL.X(11), PL.Y(0.5) + 14, '1/2', 's to', 'end'));
    }
    return h;
  };
  const PH = plano({ x0: 0, x1: 11, y0: 0, y1: 3.2 }, { x: 40, y: 30, w: 250, h: 180 });
  const limite = (v, K) => {
    let h = ejes(K, PH, 2, 1, 'n') + K.t(8, 16, 'Sₙ = Σ 2i/n²', 'ta', 'start');
    for (let n = 1; n <= 10; n++) h += K.c(PH.X(n), PH.Y((n + 1) / n), 4, 'fa');
    return h + K.l(PH.X(0), PH.Y(v.L), PH.X(11), PH.Y(v.L), 'lf gr d');
  };

  // Problema: ahorro de 20 + 10i mil el mes i, durante 12 meses
  const ahorro = (v, K) => {
    let h = K.l(14, 200, 200, 200, 'lm') + K.t(8, 18, 'mes i: 20 + 10i mil', 'ta', 'start');
    for (let i = 1; i <= 12; i++) { const al = (20 + 10 * i) * 1.0; h += K.r(16 + (i - 1) * 15, 200 - al, 12, al, 'fg', 1); }
    const al = v.total / 1800 * 170;
    return h + K.r(250, 200 - al, 50, al, 'fa', 3) + K.l(240, 200, 310, 200, 'lm') + K.t(275, 194 - al, `${v.total}`, 'ta') + K.t(275, 216, 'total (mil)', 's tm');
  };

  xpLec('int-1', [
    ['Qué dice una sigma',
      xpMira('dibujo', 'Una **sigma** es una receta corta para escribir una suma larga.', { dib: receta, v: { k: 0, tot: 0, j: 0 }, alto: 226 }, [
        ['La Σ es una S griega: quiere decir «suma». A su derecha va el término que se suma.', {}],
        ['Abajo dice dónde arranca el índice i; arriba, dónde termina. Aquí i va de 2 a 5, de uno en uno.', {}],
        ['Con cada i se calcula el término 2i + 1: i = 2 da 5; i = 3 da 7.', { k: 2 }, '$2 \\cdot 2 + 1 = 5,\\; 2 \\cdot 3 + 1 = 7$'],
        ['Así hasta i = 5. Desplegada, la sigma es 5 + 7 + 9 + 11.', { k: 4 }, '$\\sum_{i=2}^{5} (2i+1) = 5 + 7 + 9 + 11$'],
        ['Suma 32. Hay 5 − 2 + 1 = 4 términos: se cuentan los dos extremos.', { tot: 1 }, '$n - m + 1$ términos'],
        ['La letra del índice es muda: con k en lugar de i, la suma es la misma.', { j: 1 }],
      ], 'La sigma dice dónde arranca y dónde termina el índice y qué término se suma; de m a n hay n − m + 1 términos.'),
      xpHaz('dibujo', 'Arrastra el límite de arriba para que $\\sum_{i=1}^{n} 2i$ termine en el término **14**.', { dib: dobles, v: { n: 3 }, metas: { n: 7 }, alto: 262,
        manijas: [{ k: 'n', min: 1, max: 14, paso: 1, et: 'n: el índice termina en' }],
        lee: v => `$\\sum_{i=1}^{${v.n}} 2i$ termina en $2 \\cdot ${v.n} = ${2 * v.n}$`,
        dice: v => (v.n === 7 ? 'Termina en 2·7 = 14: siete términos.' : v.n === 14 ? 'Ese 14 es el índice: el término sería 2·14 = 28.' : `Tu último término es 2·${v.n} = ${2 * v.n}.`) },
        'El límite cuenta el índice: el término 14 sale con $i = 7$.')],
    ['Reglas para mover sumas',
      xpMira('dibujo', 'Tres reglas permiten partir una sigma en pedazos fáciles.', { dib: reglas, v: { ki: 0, kc: 4, x: 0 }, alto: 226 }, [
        ['Si el término no depende de i, se repite: cinco cuatros suman 5 · 4 = 20.', {}, '$\\sum_{i=1}^{5} 4 = 5 \\cdot 4 = 20$'],
        ['Error común: decir que esa suma vale 4. Son cinco términos y cada uno vale 4.', {}],
        ['Si cada término lleva un 3, el 3 sale afuera: multiplicar cada barra es multiplicar el total.', { ki: 3, kc: 0 }, '$\\sum 3i = 3\\sum i = 3 \\cdot 15 = 45$'],
        ['Si el término es una suma, cada barra tiene dos pisos y cada piso se suma aparte.', { ki: 1, kc: 4 }, '$\\sum (i + 4) = \\sum i + \\sum 4 = 15 + 20$'],
        ['Un producto no se separa: Σ i·i no es Σ i por Σ i.', { x: 1 }, '$1 + 4 = 5 \\neq 3 \\cdot 3$'],
      ], 'Una constante se suma n veces, lo que no depende de i sale afuera y una suma se separa; un producto no.'),
      xpHaz('dibujo', 'Arrastra cuánto vale $\\sum_{i=1}^{8} 5$.', { dib: cincos, v: { k: 0 }, metas: { k: 40 }, alto: 226,
        manijas: [{ k: 'k', min: 0, max: 60, paso: 5, et: 'el valor de la suma' }],
        lee: v => `$\\sum_{i=1}^{8} 5 = 8 \\cdot 5$; marcaste $${v.k}$`,
        dice: v => (v.k === 40 ? 'Ocho términos de 5: 40.' : v.k === 5 ? 'Ese es un solo término; la suma tiene ocho.' : 'Cuenta los términos: i va de 1 a 8.') },
        'Una constante se suma una vez por cada término: $8 \\cdot 5 = 40$.')],
    ['La escalera de Gauss',
      xpMira('dibujo', 'Para sumar 1 + 2 + … + n no hace falta sumar uno por uno.', { dib: gauss, v: { n: 1, copia: 0, imp: 0, cub: 0 }, alto: 226 }, [
        ['Dibuja 1 + 2 + … + 6 como una escalera: la columna i tiene i bloques.', { n: 6 }],
        ['Pon encima otra escalera igual, girada. Las dos juntas llenan un rectángulo.', { copia: 1 }],
        ['El rectángulo es de 6 por 7: 42 bloques. Una escalera es la mitad: 21.', {}, '$\\tfrac{6 \\cdot 7}{2} = 21$'],
        ['Con n columnas pasa lo mismo: la suma vale n(n + 1)/2.', {}, '$\\sum_{i=1}^{n} i = \\tfrac{n(n+1)}{2}$'],
        ['Los impares seguidos arman un cuadrado, capa por capa: suman n².', { imp: 1 }, '$\\sum_{i=1}^{n} (2i - 1) = 2 \\cdot \\tfrac{n(n+1)}{2} - n = n^2$'],
        ['Para cuadrados y cubos hay fórmulas que se usan igual.', { cub: 1 }, '$\\sum i^2 = \\tfrac{n(n+1)(2n+1)}{6},\\; \\sum i^3 = \\left(\\tfrac{n(n+1)}{2}\\right)^2$'],
      ], 'Dos escaleras forman un rectángulo: $\\sum i = \\tfrac{n(n+1)}{2}$; y hay fórmulas para $\\sum i^2$ y $\\sum i^3$.'),
      xpHaz('dibujo', 'Arrastra el borde de la escalera hasta que tenga **36** bloques.', { dib: muro, v: { n: 3 }, metas: { n: 8 }, alto: 236,
        manijas: [{ k: 'n', min: 2, max: 10, paso: 1, en: v => [XE + v.n * BE, 218], de: x => (x - XE) / BE }],
        lee: v => `$\\tfrac{${v.n} \\cdot ${v.n + 1}}{2} = ${v.n * (v.n + 1) / 2}$`,
        dice: v => (v.n === 8 ? 'Ocho columnas: 8·9/2 = 36.' : `Con ${v.n} columnas hay ${v.n * (v.n + 1) / 2} bloques.`) },
        '$\\tfrac{8 \\cdot 9}{2} = 36$: ocho columnas.')],
    ['Sumas que se cancelan y el límite',
      xpMira('dibujo', 'Dos ideas para las sumas largas: cancelar y mirar a dónde van.', { dib: cancela, v: { tel: 0, sube: 0, lim: 0, L: 0 }, alto: 226 }, [
        ['Cada término de Σ ((i + 1)² − i²) es un escalón: lo que sube de un cuadrado al siguiente.', { tel: 1 }],
        ['Al desplegarla, el +4 de un término se cancela con el −4 del siguiente, y así con cada cuadrado.', {}, '$(4 - 1) + (9 - 4) + (16 - 9) + \\cdots + (36 - 25)$'],
        ['Solo sobreviven el último y el primero: 36 − 1 = 35. Es lo que sube la escalera entera.', { sube: 1 }, '$6^2 - 1^2 = 35$'],
        ['Otra pregunta: ¿qué hace Sₙ = Σ i/n² cuando n crece? Cada término se achica…', { lim: 1 }],
        ['…pero cada vez hay más términos. Con la fórmula de Gauss, Sₙ = (n + 1)/(2n).', {}, '$S_n = \\tfrac{1}{n^2} \\cdot \\tfrac{n(n+1)}{2} = \\tfrac{n+1}{2n}$'],
        ['Cuando n → ∞ eso se acerca a 1/2: la suma tiene límite. Así se calculará el área.', { L: 1 }, '$\\tfrac{n+1}{2n} = \\tfrac{1}{2} + \\tfrac{1}{2n} \\to \\tfrac{1}{2}$'],
      ], 'En una suma telescópica quedan el primero y el último; una suma puede tener límite aunque sus términos se achiquen.'),
      xpHaz('dibujo', 'Con $S_n = \\sum_{i=1}^{n} \\tfrac{2i}{n^2}$, arrastra la línea al valor al que se acerca $S_n$ cuando $n$ crece.', { dib: limite, v: { L: 3 }, metas: { L: 1 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 3, paso: 0.5, en: v => [314, PH.Y(v.L)], de: (x, y) => PH.y(y) }],
        lee: v => `$S_n = \\tfrac{2}{n^2} \\cdot \\tfrac{n(n+1)}{2} = \\tfrac{n+1}{n} \\to 1$; marcaste $${v.L}$`,
        dice: v => (v.L === 1 ? 'Sₙ = (n + 1)/n = 1 + 1/n: se acerca a 1.' : v.L === 0 ? 'Los términos van a cero, pero son cada vez más.' : 'Usa Gauss: Sₙ = (n + 1)/n. ¿Qué pasa con 1/n?') },
        '$S_n = \\tfrac{n+1}{n} = 1 + \\tfrac{1}{n} \\to 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Alguien ahorra $20 + 10i$ mil pesos el mes $i$ (30, 40, 50…). Arrastra el **total** ahorrado en 12 meses.', { dib: ahorro, v: { total: 0 }, metas: { total: 1020 }, alto: 262,
        manijas: [{ k: 'total', min: 0, max: 1800, paso: 60, et: 'total en miles' }],
        lee: v => `$\\sum_{i=1}^{12} (20 + 10i) = 20 \\cdot 12 + 10 \\cdot 78$; marcaste $${v.total}$`,
        dice: v => (v.total === 1020 ? '240 + 780 = 1020 mil pesos.' : 'Separa: Σ 20 son doce veintes y 10·Σ i usa Gauss.') },
        '$\\sum_{i=1}^{12} (20 + 10i) = 240 + 10 \\cdot \\tfrac{12 \\cdot 13}{2} = 240 + 780 = 1020$ mil.')],
  ], 'La sigma resume una suma; sus reglas, las fórmulas de Gauss y el límite preparan el cálculo del área.');
}
;
//#archivo js/explora-int-2.js
// Cálculo Integral · explicación de int-2 «El área con rectángulos» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// solo sabemos medir rectángulos, así que la región se parte en franjas y cada una se cambia por un rectángulo. Los ejemplos no son
// los de los ejercicios. Dibujo con un kit local del mismo estilo que INTK (las pruebas de Explora cargan solo las explicaciones).
{
  const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d] || d).join('');
  const plano = (B, c) => ({ ...B, X: x => c.x + (x - B.x0) * c.w / (B.x1 - B.x0), Y: y => c.y + c.h - (y - B.y0) * c.h / (B.y1 - B.y0) });
  const ejes = (K, P, dx = 1, dy = 1, etx = 'x', ety = 'y') => {
    let h = K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lm');
    for (let v = dx; v <= P.x1 + 1e-9; v += dx) h += K.l(P.X(v), P.Y(0) - 3, P.X(v), P.Y(0) + 3, 'lm') + K.t(P.X(v), P.Y(0) + 14, num(v), 's tm');
    for (let v = dy; v <= P.y1 + 1e-9; v += dy) h += K.l(P.X(0) - 3, P.Y(v), P.X(0) + 3, P.Y(v), 'lm') + K.t(P.X(0) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
    return h + K.t(P.X(P.x1), P.Y(0) - 6, etx, 's tm', 'end') + K.t(P.X(0) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
  };
  const curva = (K, P, f, a = P.x0, b = P.x1, cls = 'la gr') => {
    const q = [];
    for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80, y = f(x); if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([P.X(x), P.Y(y)]); }
    return K.pl(q, cls);
  };
  const area = (K, P, f, a, b, cls = 'fg') => { const q = [[P.X(a), P.Y(0)]]; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; q.push([P.X(x), P.Y(f(x))]); } q.push([P.X(b), P.Y(0)]); return K.p(q, cls); };
  const DES = { izq: 0, medio: 0.5, der: 1 };
  const alto = (f, x, dx, m) => f(x + DES[m] * dx);
  const rects = (K, P, f, a, b, n, m, cls = 'fa') => { const dx = (b - a) / n; let h = ''; for (let i = 0; i < n; i++) { const x = a + i * dx, y = alto(f, x, dx, m); h += K.r(P.X(x), P.Y(y), P.X(x + dx) - P.X(x), P.Y(0) - P.Y(y), cls, 0); } return h; };
  const suma = (f, a, b, n, m) => { const dx = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += alto(f, a + i * dx, dx, m) * dx; return s; };

  // 1 · el problema del área: f(x) = 1 + x²/3 en [0, 3]
  const f1 = x => 1 + x * x / 3, P1 = plano({ x0: 0, x1: 3.4, y0: 0, y1: 5 }, { x: 34, y: 24, w: 280, h: 166 });
  const uno = (v, K) => {
    const n = Math.max(1, Math.round(v.n)), dx = 3 / n;
    let h = ejes(K, P1) + (v.m > 0.5 ? '' : K.f(v.reg, area(K, P1, f1, 0, 3, 'fg')));
    if (v.m > 0.5) h += rects(K, P1, f1, 0, 3, n, 'der');
    h += curva(K, P1, f1) + K.t(8, 14, 'f(x) = 1 + x²/3', 's ta', 'start');
    if (v.xi > 0.5 && n <= 6) for (let i = 0; i <= n; i++) h += K.t(P1.X(i * dx), 222, `x${sub(i)}`, 's ta');
    return h + K.f(v.num, K.t(332, 14, `R${sub(n)} = ${num(suma(f1, 0, 3, n, 'der'))}`, 's to', 'end'));
  };
  // Tu turno: cuántas franjas de 0.5 caben en [1, 4]
  const P1b = plano({ x0: 0, x1: 4.4, y0: -1, y1: 1 }, { x: 24, y: 30, w: 300, h: 70 });
  const parte = (v, K) => {
    const n = v.n, dx = 3 / n;
    let h = K.l(P1b.X(0), P1b.Y(0), P1b.X(4.4), P1b.Y(0), 'lm');
    for (let k = 0; k <= 4; k++) h += K.l(P1b.X(k), P1b.Y(0) - 3, P1b.X(k), P1b.Y(0) + 3, 'lm') + K.t(P1b.X(k), P1b.Y(0) + 34, String(k), 's tm');
    for (let i = 0; i < n; i++) h += K.r(P1b.X(1 + i * dx) + 1, P1b.Y(0) - 22, P1b.X(1 + (i + 1) * dx) - P1b.X(1 + i * dx) - 2, 18, i % 2 ? 'fg' : 'fa', 2);
    return h + K.t(8, 14, 'el intervalo [1, 4] en n franjas', 's tm', 'start');
  };

  // 2 · tres reglas, y qué pasa si la curva sube o baja: f(x) = 1 + x²/5 en [0, 4]
  const f2 = x => 1 + x * x / 5, g2 = x => 1 + (4 - x) * (4 - x) / 5;
  const P2 = plano({ x0: 0, x1: 4.4, y0: 0, y1: 4.6 }, { x: 34, y: 26, w: 280, h: 170 });
  const NOM = { izq: 'L₄', der: 'R₄', medio: 'M₄' };
  const tres = (v, K) => {
    const f = v.dec > 0.5 ? g2 : f2;
    let h = ejes(K, P2);
    if (v.mod === 'ambos') h += v.dec > 0.5 ? rects(K, P2, f, 0, 4, 4, 'izq', 'fg') + rects(K, P2, f, 0, 4, 4, 'der', 'fa') : rects(K, P2, f, 0, 4, 4, 'der', 'fg') + rects(K, P2, f, 0, 4, 4, 'izq', 'fa');
    else h += rects(K, P2, f, 0, 4, 4, v.mod);
    h += curva(K, P2, f) + K.t(8, 14, v.dec > 0.5 ? 'una curva que baja' : 'una curva que sube', 's ta', 'start');
    if (v.mod === 'ambos') return h + K.t(332, 14, v.dec > 0.5 ? 'R₄ ≤ A ≤ L₄' : 'L₄ ≤ A ≤ R₄', 's to', 'end');
    return h + K.t(332, 14, `${NOM[v.mod]} = ${num(suma(f, 0, 4, 4, v.mod))}`, 's to', 'end');
  };
  // Tu turno: una curva que baja; ¿qué regla queda por debajo?
  const g2b = x => 4.5 - x * x / 4, REG = ['izq', 'der', 'medio'], RN = ['izquierda', 'derecha', 'punto medio'];
  const elige = (v, K) => { const m = REG[v.m]; return ejes(K, P2) + rects(K, P2, g2b, 0, 4, 4, m, 'fa') + curva(K, P2, g2b) + K.t(332, 14, `regla: ${RN[v.m]}`, 's tm', 'end'); };

  // 3 · más franjas: las tiras que sobresalen se apilan
  const f3 = x => 1 + x * x / 5, P3 = plano({ x0: 0, x1: 5.2, y0: 0, y1: 4.6 }, { x: 34, y: 26, w: 280, h: 170 });
  const pila = (v, K, f = f3, a = 0, b = 4, P = P3) => {
    const n = Math.max(1, Math.round(v.n)), dx = (b - a) / n, ancho = P.X(dx) - P.X(0);
    let h = ejes(K, P) + rects(K, P, x => Math.min(f(x), f(x + dx)), a, b, n, 'izq', 'fa');
    for (let i = 0; i < n; i++) {
      const x = a + i * dx, y1 = Math.min(f(x), f(x + dx)), y2 = Math.max(f(x), f(x + dx)), x0 = P.X(x) + (P.X(b) + 6 - P.X(x)) * (v.pila || 0);
      h += K.r(x0, P.Y(y2), ancho, P.Y(y1) - P.Y(y2), 'ff', 0);
    }
    return h + curva(K, P, f, P.x0, b);
  };
  const mas = (v, K) => { const n = Math.max(1, Math.round(v.n)); return pila(v, K) + K.t(8, 14, `n = ${n}`, 's ta', 'start') + K.t(332, 14, `R − L = ${num(16 / 5 * 4 / n)}`, 's tf', 'end'); };
  // Tu turno: f(x) = 4 − x/2 en [0, 4]; la pila debe medir a lo sumo 1
  const f3b = x => 4 - x / 2;
  const mas2 = (v, K) => pila(v, K, f3b) + K.t(8, 14, 'f(x) = 4 − x/2', 's ta', 'start') + K.t(332, 14, 'tope: R − L ≤ 1', 's tm', 'end');

  // 4 · velocidad y distancia: lecturas cada 5 s
  const T4 = [0, 5, 10, 15, 20], V4 = [2, 3, 5, 6, 6];
  const P4 = plano({ x0: 0, x1: 22, y0: 0, y1: 7 }, { x: 34, y: 30, w: 280, h: 160 });
  const vel = (v, K) => {
    let h = ejes(K, P4, 5, 1, 't (s)', 'v (m/s)');
    if (v.fase < 0.5) return h + K.r(P4.X(0), P4.Y(4), P4.X(20) - P4.X(0), P4.Y(0) - P4.Y(4), 'fa', 0) + K.l(P4.X(0), P4.Y(4), P4.X(20), P4.Y(4), 'la gr') + K.t(P4.X(10), P4.Y(2), '4 · 20 = 80 m', 'to');
    if (v.r > 0.5) for (let k = 0; k < 4; k++) { const y = V4[v.mod === 'der' ? k + 1 : k]; h += K.r(P4.X(T4[k]), P4.Y(y), P4.X(T4[k + 1]) - P4.X(T4[k]), P4.Y(0) - P4.Y(y), 'fa', 0); }
    T4.forEach((t, k) => { h += K.c(P4.X(t), P4.Y(V4[k]), 4, 'fk') + K.t(P4.X(t) + 5, P4.Y(V4[k]) - 7, String(V4[k]), 's ta', 'start'); });
    return h + (v.r > 0.5 ? K.t(332, 14, v.mod === 'der' ? 'derechos: 100 m' : 'izquierdos: 80 m', 's to', 'end') : '');
  };
  // Tu turno: lecturas cada 4 s, extremos derechos
  const T4b = [0, 4, 8, 12], V4b = [10, 8, 7, 4];
  const P4b = plano({ x0: 0, x1: 13.5, y0: 0, y1: 13 }, { x: 34, y: 26, w: 280, h: 110 });
  const frena = (v, K) => {
    let h = ejes(K, P4b, 4, 5, 't (s)', 'v (m/s)');
    T4b.forEach((t, k) => { h += K.c(P4b.X(t), P4b.Y(V4b[k]), 4, 'fk') + K.t(P4b.X(t) + 4, P4b.Y(V4b[k]) - 8, String(V4b[k]), 's ta', 'start'); });
    return h + K.t(332, 14, `odómetro: ${v.d} m`, 's tm', 'end');
  };

  // Problema: energía de una casa con lecturas de potencia cada 2 h
  const T5 = [0, 2, 4, 6, 8], W5 = [2, 5, 7, 6, 3];
  const P5 = plano({ x0: 0, x1: 9, y0: 0, y1: 8 }, { x: 34, y: 26, w: 280, h: 140 });
  const casa = (v, K) => {
    let h = ejes(K, P5, 2, 2, 't (h)', 'P (kW)');
    T5.forEach((t, k) => { h += K.c(P5.X(t), P5.Y(W5[k]), 4, 'fk') + K.t(P5.X(t) + 5, P5.Y(W5[k]) - 7, String(W5[k]), 's ta', 'start'); });
    return h + K.t(332, 14, `energía: ${v.e} kWh`, 's tm', 'end');
  };

  xpLec('int-2', [
    ['El problema del área',
      xpMira('dibujo', '¿Cuánto mide el área bajo una curva? Solo sabemos medir **rectángulos**.', { dib: uno, v: { reg: 0, n: 1, m: 0, xi: 0, num: 0 }, alto: 232 }, [
        ['Queremos el área bajo la curva, entre x = 0 y x = 3. Ninguna fórmula de colegio sirve para esa forma.', { reg: 1 }],
        ['Sí sabemos medir rectángulos: base por altura. Uno solo, alto como el borde derecho, se pasa mucho.', { m: 1 }],
        ['Mejor partir [0, 3] en n franjas iguales, de ancho Δx = (b − a)/n. Con n = 3, Δx = 1.', { n: 3 }, '$\\Delta x = \\tfrac{b - a}{n} = \\tfrac{3 - 0}{3} = 1$'],
        ['Los cortes se cuentan desde a, de Δx en Δx: el corte número i es xᵢ = a + iΔx.', { xi: 1 }, '$x_i = a + i\\,\\Delta x$'],
        ['Cada franja se cambia por un rectángulo con la altura de su borde derecho. La suma se llama R₃.', { num: 1 }, '$R_3 = 1 \\cdot (f(1) + f(2) + f(3)) \\approx 7.67$'],
        ['Con 6 franjas los rectángulos se pegan más a la curva y la suma baja a unos 6.79.', { n: 6 }, '$R_6 = 0.5 \\cdot \\sum_{i=1}^{6} f(0.5i) \\approx 6.79$'],
      ], 'El área se aproxima con rectángulos: $n$ franjas de ancho $\\Delta x = \\tfrac{b-a}{n}$ y cortes $x_i = a + i\\,\\Delta x$.'),
      xpHaz('dibujo', 'Parte $[1, 4]$ en franjas de ancho $\\Delta x = 0.5$: mueve $n$ hasta lograrlo.', { dib: parte, v: { n: 2 }, metas: { n: 6 }, alto: 176,
        manijas: [{ k: 'n', min: 1, max: 12, paso: 1, et: 'n, el número de franjas' }],
        lee: v => `$\\Delta x = \\tfrac{4 - 1}{${v.n}} = ${num(3 / v.n)}$`,
        dice: v => (v.n === 6 ? 'Seis franjas de 0.5 llenan las 3 unidades del intervalo.' : `Con ${v.n} franjas cada una mide ${num(3 / v.n)}.`) },
        'El ancho total es $4 - 1 = 3$; con $\\Delta x = 0.5$ caben $n = \\tfrac{3}{0.5} = 6$ franjas.')],
    ['Izquierda, derecha o en medio',
      xpMira('dibujo', 'Cada franja admite varios rectángulos: depende de **dónde** se mide la altura.', { dib: tres, v: { mod: 'izq', dec: 0 }, alto: 232 }, [
        ['Con la altura del borde izquierdo de cada franja sale L₄. Como la curva sube, queda por debajo.', { mod: 'izq' }, '$L_4 = 1 \\cdot (1 + 1.2 + 1.8 + 2.8) = 6.8$'],
        ['Con el borde derecho sale R₄: cada rectángulo se pasa un poco de la curva.', { mod: 'der' }, '$R_4 = 1 \\cdot (1.2 + 1.8 + 2.8 + 4.2) = 10$'],
        ['Con el punto medio sale M₄: lo que sobra a un lado casi tapa lo que falta al otro.', { mod: 'medio' }, '$M_4 = 1 \\cdot (1.05 + 1.45 + 2.25 + 3.45) = 8.2$'],
        ['Si la curva sube, la izquierda queda debajo y la derecha encima: el área queda atrapada entre las dos.', { mod: 'ambos' }, '$6.8 \\le A \\le 10$'],
        ['Si la curva baja, se invierte: la altura menor está en el borde derecho, y ahora R queda debajo.', { dec: 1 }, '$R_n \\le A \\le L_n$'],
      ], 'Hay tres reglas: $L_n$, $R_n$ y $M_n$. Si $f$ crece, $L_n \\le A \\le R_n$; si decrece, $R_n \\le A \\le L_n$.'),
      xpHaz('dibujo', 'Esta curva **baja**. Elige la regla con la que **todos** los rectángulos quedan **por debajo** de la curva.', { dib: elige, v: { m: 0 }, metas: { m: 1 }, alto: 268,
        manijas: [{ k: 'm', min: 0, max: 2, paso: 1, et: 'regla: izquierda, derecha o punto medio' }],
        lee: v => `$${['L', 'R', 'M'][v.m]}_4 = ${num(suma(g2b, 0, 4, 4, REG[v.m]))}$`,
        dice: v => (v.m === 1 ? 'Sí: en una curva que baja, el borde derecho tiene la altura menor.' : 'Mira las esquinas de arriba: algún rectángulo se sale de la curva.') },
        'Si la curva baja, la altura menor de cada franja está en su borde derecho: $R_n$ queda debajo del área.')],
    ['Más franjas, mejor',
      xpMira('dibujo', 'Entre $L_n$ y $R_n$ quedan unas **tiras**. ¿Qué pasa con ellas si hay más franjas?', { dib: mas, v: { n: 2, pila: 0 }, alto: 232 }, [
        ['Las tiras pintadas son la diferencia entre R y L: lo que R tiene de más. Con 2 franjas son gruesas.', { n: 2 }],
        ['Con 4 franjas las tiras se adelgazan y L y R se acercan.', { n: 4 }],
        ['Truco: corre todas las tiras a la derecha. Encajan una sobre otra y forman una sola columna.', { pila: 1 }],
        ['La columna mide f(b) − f(a) de alto y Δx de ancho. Por eso R − L = (f(b) − f(a))·Δx.', {}, '$R_4 - L_4 = (4.2 - 1) \\cdot 1 = 3.2$'],
        ['Con 8 franjas, Δx se parte a la mitad y la diferencia también.', { n: 8 }, '$R_8 - L_8 = 3.2 \\cdot 0.5 = 1.6$'],
        ['Si n crece sin fin, Δx tiende a 0 y L y R se aprietan contra un solo número: el área.', { n: 16 }, '$A = \\lim_{n \\to \\infty} R_n = \\lim_{n \\to \\infty} L_n$'],
      ], 'La diferencia $R_n - L_n = |f(b) - f(a)|\\,\\Delta x$ tiende a 0; el área es el límite de las sumas cuando $n \\to \\infty$.'),
      xpHaz('dibujo', 'Con $f(x) = 4 - \\tfrac{x}{2}$ en $[0, 4]$, elige el **menor** $n$ con el que la pila de tiras mida **a lo sumo 1**.', { dib: mas2, v: { n: 2, pila: 1 }, metas: { n: 8 }, alto: 268,
        manijas: [{ k: 'n', min: 1, max: 16, paso: 1, et: 'n, el número de franjas' }],
        lee: v => `$|f(4) - f(0)| \\cdot \\tfrac{4}{${v.n}} = 2 \\cdot \\tfrac{4}{${v.n}} = ${num(8 / v.n)}$`,
        dice: v => (v.n === 8 ? 'Justo: la pila mide 2 · 0.5 = 1.' : v.n < 8 ? `Con n = ${v.n} la pila mide ${num(8 / v.n)}: todavía pasa de 1.` : 'Sirve, pero hay un n más pequeño que también cumple.') },
        'La pila mide $|f(4) - f(0)| = 2$ de alto y $\\tfrac{4}{n}$ de ancho: $\\tfrac{8}{n} \\le 1$ pide $n \\ge 8$.')],
    ['Velocidad y distancia',
      xpMira('dibujo', 'Las mismas sumas sirven para algo muy distinto: la **distancia** recorrida.', { dib: vel, v: { fase: 0, r: 0, mod: 'izq' }, alto: 232 }, [
        ['A velocidad fija, distancia = velocidad × tiempo: es el área de un rectángulo en la gráfica de v contra t.', { fase: 0 }, '$4 \\cdot 20 = 80$ m'],
        ['Un ciclista que arranca cambia de velocidad. Solo hay lecturas cada 5 segundos.', { fase: 1 }],
        ['En cada tramo de 5 s suponemos la velocidad del comienzo: un rectángulo por tramo.', { r: 1 }],
        ['Cada rectángulo es velocidad × tiempo, una distancia. Su suma estima el recorrido.', {}, '$(2 + 3 + 5 + 6) \\cdot 5 = 80$ m'],
        ['Con la velocidad del final de cada tramo sale otra estimación. La distancia real queda entre las dos.', { mod: 'der' }, '$(3 + 5 + 6 + 6) \\cdot 5 = 100$ m'],
      ], 'Con una tabla de velocidades, cada tramo aporta velocidad × duración: la distancia se estima con rectángulos.'),
      xpHaz('dibujo', 'Lecturas cada 4 s: 10, 8, 7 y 4 m/s. Estima la distancia de los 12 s con los extremos **derechos**.', { dib: frena, v: { d: 40 }, metas: { d: 76 }, alto: 226,
        manijas: [{ k: 'd', min: 40, max: 120, paso: 4, et: 'odómetro (m)' }],
        lee: v => `$d \\approx ${v.d}$ m`,
        dice: v => (v.d === 76 ? 'Eso es: (8 + 7 + 4) · 4 = 76 m.' : v.d === 100 ? 'Esa sale con los extremos izquierdos.' : 'Cada tramo de 4 s usa la lectura de su final.') },
        'Tres tramos de 4 s con la velocidad del final: $(8 + 7 + 4) \\cdot 4 = 76$ m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un medidor lee la potencia de una casa cada 2 horas: 2, 5, 7, 6 y 3 kW. Estima la **energía** de las 8 horas con los extremos **izquierdos**.', { dib: casa, v: { e: 0 }, metas: { e: 40 }, alto: 236,
        manijas: [{ k: 'e', min: 0, max: 60, paso: 2, et: 'energía estimada (kWh)' }],
        lee: v => `$E \\approx ${v.e}$ kWh`,
        dice: v => (v.e === 40 ? 'Bien: (2 + 5 + 7 + 6) · 2 = 40 kWh.' : v.e === 42 ? 'Esa sale con los extremos derechos.' : v.e === 46 ? 'Sumaste las cinco lecturas: son solo cuatro tramos.' : 'Cada tramo de 2 h aporta potencia × 2.') },
        'Energía = potencia × tiempo en cada tramo: $(2 + 5 + 7 + 6) \\cdot 2 = 40$ kWh.')],
  ], 'El área bajo una curva se aproxima con rectángulos, y es el número al que se acercan las sumas cuando las franjas se adelgazan.');
}
;
//#archivo js/explora-int-3.js
// Cálculo Integral · explicación de int-3 «La integral definida» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// las sumas de Riemann se acercan a un número, el área neta resta lo de abajo y una figura conocida da la integral sin límites.
// Los ejemplos no son los de los ejercicios. Dibujos con ayudantes locales (mismo estilo que INTK).
{
  const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  // Plano: B = { x0, x1, y0, y1 } en unidades, dentro de la caja { x, y, w, h } en píxeles.
  const pl = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0);
    return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
  const ejes = (K, P, dx = 1, dy = 1) => {
    const oy = Math.min(Math.max(0, P.y0), P.y1), ox = Math.min(Math.max(0, P.x0), P.x1);
    let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
    for (let v = Math.ceil(P.x0 / dx) * dx; v <= P.x1 + 1e-9; v += dx) if (Math.abs(v) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, num(v), 's tm');
    for (let v = Math.ceil(P.y0 / dy) * dy; v <= P.y1 + 1e-9; v += dy) if (Math.abs(v) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
    return h;
  };
  const clip = (P, y) => Math.min(P.y1, Math.max(P.y0, y));
  const curva = (K, P, f, a, b, cls = 'la gr') => K.pl(Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return [P.X(x), P.Y(clip(P, f(x)))]; }), cls);
  const area = (K, P, f, a, b, cls) => {
    if (!(b > a + 1e-9)) return '';
    const up = [], dn = [];
    for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; up.push([P.X(x), P.Y(clip(P, f(x)))]); dn.push([P.X(x), P.Y(clip(P, 0))]); }
    return K.p([...up, ...dn.reverse()], cls);
  };
  const rects = (K, P, f, a, b, n, signo = false) => {
    const dx = (b - a) / n; let h = '';
    for (let i = 0; i < n; i++) {
      const x = a + i * dx, y = clip(P, f(x + dx)), t = Math.min(P.Y(y), P.Y(0)), al = Math.abs(P.Y(y) - P.Y(0));
      h += K.r(P.X(x), t, P.X(x + dx) - P.X(x), al, signo && y < 0 ? 'ff' : 'fa', 0);
    }
    return h;
  };
  const Rn = (f, a, b, n) => { const dx = (b - a) / n; let s = 0; for (let i = 1; i <= n; i++) s += f(a + i * dx) * dx; return s; };

  // 1 · de la suma al límite: f(x) = 1 + x²/4 en [0, 4]
  const f1 = x => 1 + x * x / 4, P1 = pl({ x0: 0, x1: 4.4, y0: 0, y1: 5.4 }, { x: 34, y: 40, w: 290, h: 150 });
  const suma = (v, K) => {
    const n = Math.max(1, Math.round(v.n));
    let h = ejes(K, P1) + rects(K, P1, f1, 0, 4, n) + curva(K, P1, f1, 0, 4.4) + K.t(332, 18, 'f(x) = 1 + x²/4', 's ta', 'end');
    h += K.t(8, 18, `n = ${n}:  Rₙ = ${num(Rn(f1, 0, 4, n))}`, 's', 'start');
    h += K.f(v.lim, K.t(8, 36, 'el límite: 28/3 ≈ 9.33', 's to', 'start'));
    h += K.f(v.nota, K.t(170, 226, 'integrando f(x) · límites a = 0 y b = 4', 's tm'));
    return h + K.f(v.muda, K.t(170, 244, '∫₀⁴ f(x) dx = ∫₀⁴ f(t) dt: la letra no importa', 's tg'));
  };
  // Tu turno 1: Σ (2 + i/n)³ · 1/n → ∫ de 2 a 3 de x³
  const P1b = pl({ x0: 0, x1: 4.4, y0: 0, y1: 30 }, { x: 34, y: 40, w: 290, h: 150 });
  const cubo = (v, K) => ejes(K, P1b, 1, 10) + (v.b > v.a ? area(K, P1b, x => x ** 3, v.a, v.b, 'fg') : '') + curva(K, P1b, x => x ** 3, 0, 4.4)
    + K.t(332, 18, 'y = x³', 's ta', 'end') + K.t(8, 18, `∫ de ${v.a} a ${v.b} de x³ dx`, 's', 'start')
    + K.t(P1b.X(v.a), P1b.Y(0) + 32, 'a', 's tm') + K.t(P1b.X(v.b), P1b.Y(0) + 32, 'b', 's tm');

  // 2 · área neta: g(x) = (x − 1)(x − 3) en [0, 4]
  const g2 = x => (x - 1) * (x - 3), P2 = pl({ x0: 0, x1: 4.4, y0: -1.6, y1: 3.4 }, { x: 34, y: 34, w: 290, h: 160 });
  const neta = (v, K) => {
    let h = ejes(K, P2) + K.t(332, 18, 'g(x) = (x − 1)(x − 3)', 's ta', 'end');
    h += K.f(1 - v.som, rects(K, P2, g2, 0, 4, 8, true));
    h += K.f(v.som, area(K, P2, x => Math.max(0, g2(x)), 0, 4, 'fa') + area(K, P2, x => Math.min(0, g2(x)), 0, 4, 'ff'));
    h += curva(K, P2, g2, 0, 4.4);
    h += K.f(v.et, K.t(P2.X(0.5), P2.Y(0) - 10, '+', 'ta') + K.t(P2.X(2), P2.Y(0) + 26, '−', 'tf') + K.t(P2.X(3.6), P2.Y(0) - 10, '+', 'ta'));
    h += K.f(v.val, K.t(P2.X(0.4), P2.Y(1.6), '4/3', 's ta') + K.t(P2.X(2), P2.Y(-1.4) + 2, '4/3', 's tf') + K.t(P2.X(3.6), P2.Y(1.6), '4/3', 's ta')
      + K.t(8, 18, 'neta: 4/3 − 4/3 + 4/3 = 4/3', 's to', 'start'));
    return h + K.f(v.tot, K.t(8, 236, 'área total, sin signo: 4/3 + 4/3 + 4/3 = 4', 's tg', 'start'));
  };
  // Tu turno 2: f = 2 en [0, 3] y −3 en [3, b]
  const P2b = pl({ x0: 0, x1: 7.4, y0: -3.6, y1: 2.6 }, { x: 34, y: 30, w: 290, h: 160 });
  const escalon = (v, K) => {
    const N2 = 6 - 3 * (v.b - 3);
    return ejes(K, P2b) + K.r(P2b.X(0), P2b.Y(2), P2b.X(3) - P2b.X(0), P2b.Y(0) - P2b.Y(2), 'fa', 0)
      + K.r(P2b.X(3), P2b.Y(0), P2b.X(v.b) - P2b.X(3), P2b.Y(-3) - P2b.Y(0), 'ff', 0)
      + K.l(P2b.X(0), P2b.Y(2), P2b.X(3), P2b.Y(2), 'la gr') + K.l(P2b.X(3), P2b.Y(-3), P2b.X(v.b), P2b.Y(-3), 'la gr')
      + K.t(8, 18, `neta: 6 − 3·(${num(v.b)} − 3) = ${num(N2)}`, N2 === 0 ? 's to' : 's', 'start') + K.t(P2b.X(v.b), P2b.Y(-3) + 20, 'b', 's tm');
  };

  // 3 · con geometría: ∫ de −2 a 2 de (1 + √(4 − x²)) dx
  const P3 = pl({ x0: -2.6, x1: 2.6, y0: -0.4, y1: 3.4 }, { x: 60, y: 30, w: 220, h: 160 });
  const semi = x => Math.sqrt(Math.max(0, 4 - x * x));
  const geo = (v, K) => {
    const s = v.sube, f = x => s + semi(x);
    let h = ejes(K, P3);
    h += K.f(v.semi, area(K, P3, f, -2, 2, 'fg') + curva(K, P3, f, -2, 2));
    h += K.f(v.val, K.r(P3.X(-2), P3.Y(1), P3.X(2) - P3.X(-2), P3.Y(0) - P3.Y(1), 'fa', 0) + K.t(170, P3.Y(0.5) + 5, 'rectángulo 4 · 1 = 4', 's')
      + K.t(170, P3.Y(2), 'semicírculo π·2²/2 = 2π', 's'));
    h += K.t(332, 18, s > 0.5 ? 'y = 1 + √(4 − x²)' : 'y = √(4 − x²)', 's ta', 'end');
    return h + K.f(v.tot, K.t(8, 236, '∫ de −2 a 2 = 4 + 2π ≈ 10.28', 's to', 'start'));
  };
  // Tu turno 3: una carpa de base 6 con el vértice en (c, h)
  const P3b = pl({ x0: 0, x1: 6.4, y0: 0, y1: 5.4 }, { x: 34, y: 34, w: 280, h: 170 });
  const carpa = (v, K) => {
    const pts = [[0, 0], [v.c, v.h], [6, 0]].map(([x, y]) => [P3b.X(x), P3b.Y(y)]);
    return ejes(K, P3b) + K.p(pts, 'fg') + K.pl(pts, 'la gr') + K.t(8, 18, `∫ de 0 a 6 = 6 · ${v.h} / 2 = ${num(3 * v.h)}`, 3 * v.h === 9 ? 's to' : 's', 'start');
  };

  // 4 · por definición: ∫ de 0 a 2 de 3x² dx
  const f4 = x => 3 * x * x, P4 = pl({ x0: 0, x1: 2.2, y0: 0, y1: 13 }, { x: 214, y: 40, w: 110, h: 150 });
  const LIN = ['Δx = 2/n,  xᵢ = 2i/n', 'f(xᵢ) · Δx = 12i²/n² · 2/n', 'Rₙ = (24/n³) · Σ i²', 'Rₙ = 4(n + 1)(2n + 1)/n²', 'lím Rₙ = 4 · 1 · 2 = 8'];
  const defi = (v, K) => {
    const n = Math.max(1, Math.round(v.n));
    let h = ejes(K, P4, 1, 4) + rects(K, P4, f4, 0, 2, n) + curva(K, P4, f4, 0, 2) + K.t(332, 18, 'f(x) = 3x²', 's ta', 'end');
    LIN.forEach((l, i) => { h += K.f(v.paso - i, K.t(8, 50 + i * 30, l, i === 4 ? 's to' : 's', 'start')); });
    return h + K.t(214, 226, `n = ${n}: Rₙ = ${num(Rn(f4, 0, 2, n))}`, 's tm', 'start');
  };

  // Problema: un tanque con caudal q(t) = 4 − t L/min durante 6 min; empieza con 10 L
  const PQ = pl({ x0: 0, x1: 6.4, y0: -2.6, y1: 4.6 }, { x: 34, y: 40, w: 190, h: 150 });
  const yT = l => 220 - l * 7.5;
  const tanque = (v, K) => {
    const q = t => 4 - t;
    let h = ejes(K, PQ) + area(K, PQ, x => Math.max(0, q(x)), 0, 6, 'fa') + area(K, PQ, x => Math.min(0, q(x)), 0, 6, 'ff') + curva(K, PQ, q, 0, 6)
      + K.t(8, 18, 'caudal q(t), L/min', 's ta', 'start');
    h += K.r(262, yT(24), 56, yT(0) - yT(24), 'fc', 4) + K.r(262, yT(v.l), 56, yT(0) - yT(v.l), 'fg', 0) + K.l(258, yT(10), 322, yT(10), 'lm d');
    return h + K.t(290, 18, `${v.l} L`, 's', 'middle') + K.t(256, yT(10) + 4, 'inicio 10 L', 's tm', 'end');
  };

  xpLec('int-3', [
    ['De la suma al límite',
      xpMira('dibujo', 'Las sumas de Riemann no se quedan en una aproximación: tienen un **límite**.', { dib: suma, v: { n: 2, lim: 0, nota: 0, muda: 0 }, alto: 252 }, [
        ['Partimos [0, 4] en franjas y sumamos rectángulos: la altura f(xᵢ) por el ancho Δx.', { n: 2 }, '$R_2 = \\sum_{i=1}^{2} f(x_i)\\,\\Delta x$'],
        ['Con más franjas, los rectángulos se pegan a la curva y la suma cambia cada vez menos.', { n: 8 }],
        ['Con muchísimas franjas las sumas se acercan a un número fijo: ese número es la integral definida.', { n: 32, lim: 1 }, '$\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*)\\,\\Delta x$'],
        ['En la notación, f es el integrando y a, b son los límites de integración.', { nota: 1 }],
        ['La x es una variable muda: con t o con u se obtiene el mismo número.', { muda: 1 }, '$\\int_0^4 f(x)\\,dx = \\int_0^4 f(t)\\,dt$'],
        ['Los puntos xᵢ* pueden ser izquierdos, derechos o medios: si f es continua, el límite es el mismo.', {}],
      ], 'La integral definida es el número al que se acercan las sumas de Riemann cuando el ancho de las franjas tiende a cero.'),
      xpHaz('dibujo', 'El límite de $\\sum_{i=1}^{n} \\left(2 + \\tfrac{i}{n}\\right)^3 \\tfrac{1}{n}$ es $\\int_a^b x^3\\,dx$. Arrastra **a** y **b** por el eje.', { dib: cubo, v: { a: 0, b: 4 }, metas: { a: 2, b: 3 }, alto: 232,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, en: v => [P1b.X(v.a), P1b.Y(0)], de: x => P1b.x(x) }, { k: 'b', min: 0, max: 4, paso: 1, en: v => [P1b.X(v.b), P1b.Y(0) + 14], de: x => P1b.x(x) }],
        lee: v => `$\\int_{${v.a}}^{${v.b}} x^3\\,dx$`,
        dice: v => (v.a === 2 && v.b === 3 ? 'Así: Δx = 1/n y los puntos van de 2 + 1/n hasta 2 + n/n = 3.' : v.a !== 2 ? 'Mira dónde arrancan los puntos: con i = 0 queda 2 + 0.' : 'Con i = n el último punto es 2 + n/n.') },
        'El ancho $\\tfrac{1}{n}$ es $\\tfrac{b - a}{n}$ y $x_i = 2 + \\tfrac{i}{n}$ va de 2 a 3.')],
    ['Área neta',
      xpMira('dibujo', '¿Y si la curva baja del eje? La integral **resta** esa parte.', { dib: neta, v: { som: 0, et: 0, val: 0, tot: 0 }, alto: 246 }, [
        ['Donde g baja del eje, g(xᵢ) es negativo y su rectángulo resta en la suma.', {}, '$g(x_i)\\,\\Delta x < 0$'],
        ['En el límite pasa lo mismo: el área de arriba suma y el área de abajo resta.', { som: 1 }],
        ['Aquí hay tres regiones: arriba de 0 a 1, abajo de 1 a 3 y otra vez arriba de 3 a 4.', { et: 1 }],
        ['Cada una mide 4/3. La integral es el área neta: 4/3 − 4/3 + 4/3 = 4/3.', { val: 1 }, '$\\int_0^4 g(x)\\,dx = \\tfrac{4}{3}$'],
        ['El área total, sin signos, sería 4: integral y área total son cosas distintas.', { tot: 1 }],
      ], 'La integral es un área neta: lo de arriba del eje suma y lo de abajo resta.'),
      xpHaz('dibujo', 'La función vale 2 de 0 a 3 y $-3$ de 3 a $b$. Arrastra **b** para que la integral de 0 a $b$ valga **0**.', { dib: escalon, v: { b: 7 }, metas: { b: 5 }, alto: 220,
        manijas: [{ k: 'b', min: 3.5, max: 7, paso: 0.5, en: v => [P2b.X(v.b), P2b.Y(-3)], de: x => P2b.x(x) }],
        lee: v => `$2 \\cdot 3 - 3(${v.b} - 3) = ${num(6 - 3 * (v.b - 3)).replace('−', '-')}$`,
        dice: v => { const s = 6 - 3 * (v.b - 3); return s === 0 ? 'Lo de abajo (−6) cancela lo de arriba (+6): la neta es 0.' : s > 0 ? 'Todavía gana lo de arriba: alarga la parte de abajo.' : 'Te pasaste: ahora pesa más lo de abajo.'; } },
        'Arriba hay $2 \\cdot 3 = 6$; abajo, $3(b - 3)$. Se cancelan con $b = 5$.')],
    ['Con geometría',
      xpMira('dibujo', 'A veces no hace falta ningún límite: la región es una **figura conocida**.', { dib: geo, v: { semi: 0, sube: 0, val: 0, tot: 0 }, alto: 246 }, [
        ['Si la región bajo la curva es un triángulo, un rectángulo o un círculo, su área da la integral.', {}],
        ['La curva y = √(4 − x²) es la mitad de arriba del círculo de radio 2.', { semi: 1 }, '$x^2 + y^2 = 4,\\; y \\ge 0$'],
        ['Sumarle 1 la sube: debajo queda un rectángulo de 4 por 1 y encima el semicírculo.', { sube: 1 }],
        ['Rectángulo: 4 · 1 = 4. Semicírculo: π por 2² entre 2, o sea 2π.', { val: 1 }, '$4 \\cdot 1 = 4 \\quad \\tfrac{\\pi \\cdot 2^2}{2} = 2\\pi$'],
        ['Así la integral de −2 a 2 vale 4 + 2π, cerca de 10.28, sin sumar un solo rectángulo.', { tot: 1 }, '$\\int_{-2}^{2} \\left(1 + \\sqrt{4 - x^2}\\right)dx = 4 + 2\\pi$'],
      ], 'Si la región es una figura conocida, su área con signo es la integral.'),
      xpHaz('dibujo', 'La gráfica es una carpa de base 6. Arrastra su vértice para que la integral de 0 a 6 valga **9**.', { dib: carpa, v: { c: 2, h: 5 }, cumple: v => 3 * v.h === 9, sol: { h: 3 }, alto: 232,
        manijas: [{ k: ['c', 'h'], min: [1, 0], max: [5, 5], paso: 1, en: v => [P3b.X(v.c), P3b.Y(v.h)], de: (x, y) => [P3b.x(x), P3b.y(y)] }],
        lee: v => `$\\tfrac{6 \\cdot ${v.h}}{2} = ${3 * v.h}$`,
        dice: v => (3 * v.h === 9 ? 'Vale 9 y no importa dónde quede el vértice: solo cuentan base y altura.' : `Da ${3 * v.h}: el triángulo mide base por altura entre 2.`) },
        'Base 6 y altura 3: $\\tfrac{6 \\cdot 3}{2} = 9$, con el vértice en cualquier lugar.')],
    ['Por definición',
      xpMira('dibujo', 'Cuando no hay figura conocida, se usa la **definición** con las fórmulas de sigma.', { dib: defi, v: { n: 4, paso: 0 }, alto: 236 }, [
        ['Para ∫ de 0 a 2 de 3x² se usan extremos derechos: Δx = 2/n y xᵢ = 2i/n.', { paso: 1 }, '$\\Delta x = \\tfrac{2}{n},\\; x_i = \\tfrac{2i}{n}$'],
        ['La altura es 3(2i/n)² = 12i²/n², y cada rectángulo mide eso por 2/n.', { paso: 2 }],
        ['Sumando sale 24/n³ por la suma de los cuadrados, y su fórmula la vuelve sencilla.', { paso: 3 }, '$\\sum_{i=1}^{n} i^2 = \\tfrac{n(n+1)(2n+1)}{6}$'],
        ['Queda Rₙ = 4(n + 1)(2n + 1)/n². Con n = 10 da 9.24; con más franjas baja.', { paso: 4, n: 10 }],
        ['Si n crece, (n + 1)/n → 1 y (2n + 1)/n → 2: el límite es 4 · 2 = 8.', { paso: 5, n: 40 }, '$\\int_0^2 3x^2\\,dx = 8$'],
      ], 'Por definición: Δx, xᵢ, la suma simplificada con las fórmulas de sigma y el límite cuando n crece.'),
      xpHaz('fichas', 'Para $\\int_1^3 x\\,dx$ con extremos derechos, arrastra el ancho $\\Delta x$ y el punto $x_i$.', {
        slots: [{ x: 230, y: 40, w: 120, h: 40 }, { x: 230, y: 100, w: 120, h: 40 }],
        fichas: ['2/n', '1 + 2i/n', '3/n', '2i/n', '1 + i/n'], meta: ['2/n', '1 + 2i/n'], alto: 130,
        fondo: K => K.t(150, 46, 'Δx =', 'ta', 'end') + K.t(150, 106, 'xᵢ =', 'ta', 'end') },
        '$\\Delta x = \\tfrac{3 - 1}{n} = \\tfrac{2}{n}$ y $x_i = 1 + i \\cdot \\tfrac{2}{n}$: empieza en $a = 1$, no en 0.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tanque tiene 10 L. Durante 6 min le entra agua con caudal $q(t) = 4 - t$ L/min (negativo: sale). Arrastra el **nivel final**.', { dib: tanque, v: { l: 10 }, metas: { l: 16 }, alto: 236,
        manijas: [{ k: 'l', min: 0, max: 24, paso: 1, en: v => [290, yT(v.l)], de: (x, y) => (220 - y) / 7.5 }],
        lee: v => `Nivel final: $${v.l}$ L`,
        dice: v => (v.l === 16 ? 'Entran 8 L, salen 2: el cambio neto es 6 y quedan 16 L.' : v.l === 20 ? 'Contaste los 2 L que salieron como si entraran.' : v.l === 18 ? 'Te faltó restar lo que salió entre los minutos 4 y 6.' : v.l === 6 ? 'Ese es el cambio; súmale los 10 L del principio.' : 'Suma lo que entra (área arriba) y resta lo que sale (área abajo).') },
        'Entran $\\tfrac{4 \\cdot 4}{2} = 8$ L y salen $\\tfrac{2 \\cdot 2}{2} = 2$ L: quedan $10 + 6 = 16$ L.')],
  ], 'La integral definida es el límite de las sumas de Riemann: un área neta que, con figuras conocidas, sale con geometría.');
}
;
//#archivo js/explora-int-4.js
// Cálculo Integral · explicación de int-4 «Propiedades y valor medio» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// las reglas de la integral son las de las áreas; m y M atrapan el área; el promedio es la altura que nivela la montaña.
// Los ejemplos no son los de los ejercicios.
{
  const num = (v, d = 1) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  // Plano: B = { x0, x1, y0, y1 } en unidades y caja { x, y, w, h } en píxeles.
  const pl = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
  const ejes = (K, P, dx = 1, dy = 1) => {
    let h = '';
    for (let x = P.x0; x <= P.x1 + 1e-9; x += dx) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), 'ls') + K.t(P.X(x), P.Y(P.y0) + 14, num(x), 's tm');
    for (let y = P.y0; y <= P.y1 + 1e-9; y += dy) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), 'ls') + (y ? K.t(P.X(P.x0) - 6, P.Y(y) + 4, num(y), 's tm', 'end') : '');
    return h + K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(P.x0), P.Y(P.y0), P.X(P.x0), P.Y(P.y1), 'lm');
  };
  const pts = (P, f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [P.X(x), P.Y(f(x))]; });
  const curva = (K, P, f, a, b, cls = 'la gr') => K.pl(pts(P, f, a, b), cls);
  const area = (K, P, f, a, b, cls = 'fa', g = () => 0) => (b > a ? K.p([...pts(P, f, a, b), ...pts(P, g, a, b).reverse()], cls) : '');
  const poli = q => x => { for (let i = 0; i < q.length - 1; i++) if (x <= q[i + 1][0] + 1e-12 || i === q.length - 2) return q[i][1] + (q[i + 1][1] - q[i][1]) * (x - q[i][0]) / (q[i + 1][0] - q[i][0]); return q.at(-1)[1]; };

  // 1 · reglas: f(x) = 1 + x/2 en [0, 6], área 15
  const f1 = x => 1 + x / 2, P1 = pl({ x0: 0, x1: 6, y0: 0, y1: 9 }, { x: 34, y: 24, w: 270, h: 180 });
  const izq1 = c => c + c * c / 4;
  const reglas = (v, K) => {
    const g = x => v.k * f1(x);
    let h = ejes(K, P1);
    h += v.cut > 0.5 ? area(K, P1, g, 0, 2, 'fg') + area(K, P1, g, 2, 6, 'fa') : area(K, P1, g, 0, 6, 'fa');
    h += curva(K, P1, g, 0, 6) + K.f(v.tot, K.t(P1.X(4), P1.Y(1), `área ${num(15 * v.k)}`, 'ta'));
    h += K.f(v.cut, K.l(P1.X(2), P1.Y(0), P1.X(2), P1.Y(g(2)), 'lf gr') + K.t(P1.X(1), P1.Y(0.5), '3', 's tg') + K.t(P1.X(4), P1.Y(2.3), '12', 's ta'));
    h += K.f(v.cero, K.l(P1.X(4), P1.Y(0), P1.X(4), P1.Y(g(4)), 'lo gr') + K.t(P1.X(4) + 6, P1.Y(g(4)) - 8, '∫₄⁴ f = 0', 's to', 'start'));
    h += K.f(v.rev, K.ar(P1.X(6), 14, P1.X(0) + 4, 14, 'lf') + K.t(P1.X(3), 30, 'de 6 a 0: −15', 's tf'));
    return h;
  };
  const pared = (v, K) => { const c = v.c, L = izq1(c);
    return ejes(K, P1) + area(K, P1, f1, 0, c, 'fg') + area(K, P1, f1, c, 6, 'fa') + curva(K, P1, f1, 0, 6) + K.l(P1.X(c), P1.Y(0), P1.X(c), P1.Y(f1(c)), 'lf gr')
      + K.t(40, 16, `izquierda ${num(L, 2)}`, 's tg', 'start') + K.t(304, 16, `derecha ${num(15 - L, 2)}`, 's ta', 'end'); };

  // 2 · comparar y acotar: f(x) = 5 − (x − 2)²/2 en [0, 4]
  const f2 = x => 5 - (x - 2) ** 2 / 2, P2 = pl({ x0: 0, x1: 5, y0: 0, y1: 8 }, { x: 34, y: 28, w: 270, h: 176 });
  const cotas = (v, K) => {
    let h = ejes(K, P2) + K.f(v.M, K.r(P2.X(0), P2.Y(5), P2.X(4) - P2.X(0), P2.Y(0) - P2.Y(5), 'fF', 0)) + area(K, P2, f2, 0, 4, 'fa')
      + K.f(v.m, K.r(P2.X(0), P2.Y(3), P2.X(4) - P2.X(0), P2.Y(0) - P2.Y(3), 'fo', 0));
    h += K.f(v.g, curva(K, P2, x => f2(x) + 1.5, 0, 4, 'lg gr') + K.t(P2.X(4) + 6, P2.Y(f2(4) + 1.5), 'g', 's tg', 'start')) + curva(K, P2, f2, 0, 4) + K.t(P2.X(4) + 6, P2.Y(f2(4)) + 4, 'f', 's ta', 'start');
    h += K.f(v.m, K.l(P2.X(0), P2.Y(3), P2.X(4.6), P2.Y(3), 'lo gr') + K.t(P2.X(4.7), P2.Y(3) + 14, 'm = 3', 's to', 'start'));
    h += K.f(v.M, K.l(P2.X(0), P2.Y(5), P2.X(4.6), P2.Y(5), 'lf gr') + K.t(P2.X(4.7), P2.Y(5) - 6, 'M = 5', 's tf', 'start'));
    return h + K.f(v.t, K.c(P2.X(2), P2.Y(5), 6, 'fk') + K.c(P2.X(0), P2.Y(3), 5, 'fk') + K.c(P2.X(4), P2.Y(3), 5, 'fk'));
  };
  const h2 = x => 4 + x - x * x / 4, P2b = pl({ x0: 0, x1: 6, y0: 0, y1: 8 }, { x: 34, y: 20, w: 252, h: 184 });
  const techo = (v, K) => ejes(K, P2b) + area(K, P2b, h2, 0, 6, 'fa') + curva(K, P2b, h2, 0, 6)
    + K.l(P2b.X(0), P2b.Y(v.M), P2b.X(6), P2b.Y(v.M), 'lf gr') + K.t(40, 14, `M·6 = ${v.M * 6}`, 's tf', 'start');

  // 3 · nivelar la montaña: perfil (0,2) (2,8) (4,2) (6,2), área 24, promedio 4
  const Q3 = [[0, 2], [2, 8], [4, 2], [6, 2]], P3 = pl({ x0: 0, x1: 6, y0: 0, y1: 9 }, { x: 34, y: 24, w: 270, h: 180 });
  const monta = (v, K) => {
    const q = Q3.map(([x, y]) => [x, y + (4 - y) * v.t]), F = poli(q), F0 = poli(Q3);
    let h = ejes(K, P3) + area(K, P3, F, 0, 6, 'fa') + K.pl(q.map(([x, y]) => [P3.X(x), P3.Y(y)]), 'la gr');
    h += K.f(v.h * (1 - v.t), area(K, P3, x => Math.max(F0(x), 4), 0, 6, 'ff', () => 4) + area(K, P3, () => 4, 0, 6, 'fo', x => Math.min(F0(x), 4)));
    h += K.f(v.h, K.l(P3.X(0), P3.Y(4), P3.X(6), P3.Y(4), 'lo gr d') + K.t(P3.X(6) + 4, P3.Y(4) + 4, '4', 's to', 'start'));
    h += K.t(304, 16, 'área 24', 's ta', 'end');
    return h + K.f(v.c, [2 / 3, 10 / 3].map(c => K.c(P3.X(c), P3.Y(4), 6, 'fk') + K.l(P3.X(c), P3.Y(0), P3.X(c), P3.Y(4), 'lm d') + K.t(P3.X(c), P3.Y(0) - 6, 'c', 's')).join(''));
  };
  const T3 = [[0, 0], [2, 8], [4, 4]], f3 = poli(T3), P3b = pl({ x0: 0, x1: 4, y0: 0, y1: 9 }, { x: 40, y: 22, w: 240, h: 182 });
  const nivel = (v, K) => ejes(K, P3b) + area(K, P3b, f3, 0, 4, 'fa') + K.pl(T3.map(([x, y]) => [P3b.X(x), P3b.Y(y)]), 'la gr')
    + K.r(P3b.X(0), P3b.Y(v.h), P3b.X(4) - P3b.X(0), P3b.Y(0) - P3b.Y(v.h), 'fo', 0) + K.l(P3b.X(0), P3b.Y(v.h), P3b.X(4), P3b.Y(v.h), 'lo gr')
    + K.t(304, 14, `rectángulo ${num(4 * v.h)}`, 's to', 'end');
  const punto = (v, K) => ejes(K, P3b) + area(K, P3b, f3, 0, 4, 'fa') + K.pl(T3.map(([x, y]) => [P3b.X(x), P3b.Y(y)]), 'la gr')
    + K.l(P3b.X(0), P3b.Y(5), P3b.X(4), P3b.Y(5), 'lo d') + K.t(P3b.X(4) + 4, P3b.Y(5) + 4, '5', 's to', 'start')
    + K.l(P3b.X(v.c), P3b.Y(0), P3b.X(v.c), P3b.Y(f3(v.c)), 'lf gr') + K.c(P3b.X(v.c), P3b.Y(f3(v.c)), 5, 'fk') + K.t(304, 14, `f(${num(v.c)}) = ${num(f3(v.c))}`, 's tf', 'end');

  // Problema: potencia de un panel solar de 6 h a 18 h (sube a 6 kW al mediodía)
  const T4 = [[6, 0], [12, 6], [18, 0]], f4 = poli(T4), P4 = pl({ x0: 6, x1: 18, y0: 0, y1: 7 }, { x: 34, y: 22, w: 264, h: 168 });
  const panel = (v, K) => ejes(K, P4, 2, 1) + area(K, P4, f4, 6, 18, 'fa') + K.pl(T4.map(([x, y]) => [P4.X(x), P4.Y(y)]), 'la gr')
    + K.r(P4.X(6), P4.Y(v.p), P4.X(18) - P4.X(6), P4.Y(0) - P4.Y(v.p), 'fo', 0) + K.l(P4.X(6), P4.Y(v.p), P4.X(18), P4.Y(v.p), 'lo gr')
    + K.t(40, 14, 'kW', 's tm', 'start') + K.t(304, 14, `${num(v.p)} kW · 12 h = ${num(12 * v.p)} kWh`, 's to', 'end');

  xpLec('int-4', [
    ['Reglas de la integral',
      xpMira('dibujo', 'La integral de una función positiva es un **área**, y las áreas siguen reglas que ya conoces.', { dib: reglas, v: { tot: 0, cut: 0, cero: 0, rev: 0, k: 1 }, alto: 230 }, [
        ['Esta es la región bajo f entre 0 y 6. Su área es la integral: aquí vale 15.', { tot: 1 }, '$\\int_0^6 f(x)\\,dx = 15$'],
        ['Una pared en x = 2 parte el área en dos piezas, de 3 y de 12. Juntas suman 15.', { cut: 1 }, '$\\int_0^2 f + \\int_2^6 f = 3 + 12 = 15$'],
        ['Si una integral empieza y termina en el mismo punto no hay franja: vale 0.', { cero: 1 }, '$\\int_4^4 f(x)\\,dx = 0$'],
        ['Recorrer de 6 hacia 0 es ir al revés: la misma área, con el signo cambiado.', { rev: 1, cero: 0 }, '$\\int_6^0 f(x)\\,dx = -\\int_0^6 f(x)\\,dx = -15$'],
        ['Si la altura se duplica, el área también: las constantes salen de la integral.', { k: 2, rev: 0, cut: 0 }, '$\\int_0^6 2f(x)\\,dx = 2 \\cdot 15 = 30$'],
        ['Y la integral de una suma es la suma de las integrales. Juntas: linealidad.', {}, '$\\int (af + bg) = a\\int f + b\\int g$'],
      ], 'Las integrales se parten, se escalan y se suman como áreas; con límites iguales dan 0 y al revés cambian de signo.'),
      xpHaz('dibujo', 'Con la misma f, $\\int_0^6 f = 15$. Mueve la pared **c** hasta que la pieza de la derecha, $\\int_c^6 f\\,dx$, valga **7**.', { dib: pared, v: { c: 1 }, metas: { c: 4 }, alto: 230,
        manijas: [{ k: 'c', min: 0, max: 6, paso: 1, en: v => [P1.X(v.c), P1.Y(0)], de: x => P1.x(x) }],
        lee: v => `$\\int_0^{${v.c}} f + \\int_{${v.c}}^6 f = ${num(izq1(v.c), 2)} + ${num(15 - izq1(v.c), 2)} = 15$`,
        dice: v => (v.c === 4 ? 'Justo: a la izquierda quedan 8 y a la derecha 7. Las piezas suman 15.' : 15 - izq1(v.c) > 7 ? 'A la derecha sobra área: corre la pared hacia la derecha.' : 'A la derecha falta área: corre la pared hacia la izquierda.') },
        'Si a la derecha deben quedar 7, a la izquierda quedan $15 - 7 = 8$: la pared va en $c = 4$.')],
    ['Comparar y acotar',
      xpMira('dibujo', 'Sin calcular una integral ya se puede decir **entre qué valores** está.', { dib: cotas, v: { g: 0, m: 0, M: 0, t: 0 }, alto: 230 }, [
        ['Si g va siempre por encima de f, la región bajo g contiene a la de f: su integral es mayor.', { g: 1 }, '$f \\le g \\;\\Rightarrow\\; \\int_a^b f \\le \\int_a^b g$'],
        ['Una recta horizontal también es una función. Bájala hasta el punto más bajo de f en [0, 4]: m = 3.', { g: 0, m: 1 }],
        ['Como f nunca baja de 3, el rectángulo de altura 3 queda debajo de toda la región.', {}, '$m(b-a) = 3 \\cdot 4 = 12$'],
        ['Sube otra recta hasta el punto más alto, M = 5: su rectángulo cubre toda la región.', { M: 1 }, '$M(b-a) = 5 \\cdot 4 = 20$'],
        ['El área queda atrapada entre los dos rectángulos.', {}, '$12 \\le \\int_0^4 f(x)\\,dx \\le 20$'],
        ['Ojo: el máximo está adentro, en x = 2. En las dos puntas f vale 3: mirar solo los extremos engaña.', { t: 1 }],
        ['Y si los límites van al revés, las dos integrales cambian de signo y la desigualdad se voltea.', {}, '$\\int_4^0 f \\ge \\int_4^0 g$'],
      ], 'Con el mínimo m y el máximo M de f en [a, b]: m(b − a) ≤ ∫ f ≤ M(b − a). Mayor función, mayor integral.'),
      xpHaz('dibujo', 'Arrastra la recta **M** hasta la altura más baja que quede **por encima de toda la curva** en $[0, 6]$.', { dib: techo, v: { M: 8 }, metas: { M: 5 }, alto: 230,
        manijas: [{ k: 'M', min: 0, max: 8, paso: 1, en: v => [P2b.X(6) + 20, P2b.Y(v.M)], de: (x, y) => P2b.y(y) }],
        lee: v => `$\\int_0^6 f(x)\\,dx \\le ${v.M} \\cdot 6 = ${v.M * 6}$`,
        dice: v => (v.M === 5 ? 'Toca el punto más alto, en x = 2: la cota de arriba es 5 · 6 = 30.' : v.M < 5 ? 'La curva se sale por encima de M: súbela.' : 'Queda por encima, pero sobra espacio: bájala hasta tocar la curva.') },
        'El punto más alto está adentro: en $x = 2$ la curva vale $4 + 2 - 1 = 5$. Así $\\int_0^6 f \\le 30$.')],
    ['Nivelar la montaña',
      xpMira('dibujo', 'El **valor promedio** de una función no es el promedio de dos números: es una altura.', { dib: monta, v: { t: 0, h: 0, c: 0 }, alto: 230 }, [
        ['Piensa en la región como un montón de arena sobre [0, 6]. Su área es 24.', {}, '$\\int_0^6 f(x)\\,dx = 24$'],
        ['Aplana la arena sin sacar ni meter: queda un rectángulo con la misma área.', { t: 1 }],
        ['Su altura es el valor promedio de f: el área repartida en todo el ancho.', { h: 1 }, '$f_{\\text{prom}} = \\tfrac{1}{6 - 0}\\int_0^6 f(x)\\,dx = \\tfrac{24}{6} = 4$'],
        ['Vuelve la montaña: lo que sobresale de la línea llena justo los huecos de debajo.', { t: 0 }],
        ['f es continua y pasa por arriba y por debajo de 4: en algún punto c la toca. Aquí, en dos.', { c: 1 }, '$f(c) = 4$'],
        ['Ese es el teorema del valor medio para integrales: el área es f(c) por el ancho.', {}, '$\\int_a^b f(x)\\,dx = f(c)(b-a)$'],
      ], 'El valor promedio es el área entre el ancho; si f es continua, existe c en [a, b] con f(c) igual a ese promedio.'),
      xpHaz('dibujo', 'La región del dibujo tiene área 20 sobre $[0, 4]$. Arrastra la altura **h** del rectángulo hasta **nivelarla**: misma área.', { dib: nivel, v: { h: 8 }, metas: { h: 5 }, alto: 230,
        manijas: [{ k: 'h', min: 0, max: 9, paso: 0.5, en: v => [P3b.X(4) + 24, P3b.Y(v.h)], de: (x, y) => P3b.y(y) }],
        lee: v => `$4 \\cdot ${v.h} = ${num(4 * v.h)}$ contra el área $20$`,
        dice: v => (v.h === 5 ? 'Nivelado: 4 · 5 = 20. El promedio de f en [0, 4] es 5.' : 4 * v.h > 20 ? 'El rectángulo tiene más área que la región: bájalo.' : 'El rectángulo tiene menos área que la región: súbelo.') },
        'La altura que nivela es $\\tfrac{20}{4} = 5$: el valor promedio. No es la mitad del pico, que es 4: es área entre ancho.'),
      xpHaz('dibujo', 'El promedio de esa f es 5. Mueve **c** hasta un punto donde $f(c) = 5$: el c del teorema del valor medio.', { dib: punto, v: { c: 0 }, cumple: v => f3(v.c) === 5, sol: { c: 3.5 }, alto: 230,
        manijas: [{ k: 'c', min: 0, max: 4, paso: 0.5, en: v => [P3b.X(v.c), P3b.Y(0)], de: x => P3b.x(x) }],
        lee: v => `$f(${v.c}) = ${num(f3(v.c))}$`,
        dice: v => (f3(v.c) === 5 ? 'Ahí f vale su promedio. En la subida hay otro, en 1.25: c no tiene por qué ser único.' : `Ahí f vale ${num(f3(v.c))}; busca dónde vale 5.`) },
        'Bajando, $f(x) = 8 - 2(x - 2)$ y $f(c) = 5$ da $c = 3.5$; subiendo, $4c = 5$ da otro, $c = 1.25$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un panel solar entrega una potencia que sube de 0 a 6 kW entre las 6 y las 12 h, y baja a 0 a las 18 h. ¿Qué potencia **constante** daría la misma energía?', { dib: panel, v: { p: 0 }, metas: { p: 3 }, alto: 262,
        manijas: [{ k: 'p', min: 0, max: 6, paso: 0.5, et: 'potencia constante (kW)' }],
        lee: v => `$${v.p} \\cdot 12 = ${num(12 * v.p)}$ kWh`,
        dice: v => (v.p === 3 ? 'Justo: 3 kW durante 12 h dan los 36 kWh del triángulo.' : 12 * v.p > 36 ? 'Así darías más energía que el panel: baja la potencia.' : 'Así darías menos energía que el panel: sube la potencia.') },
        'La energía es el área del triángulo: $\\tfrac{12 \\cdot 6}{2} = 36$ kWh. La potencia promedio es $\\tfrac{36}{12} = 3$ kW.')],
  ], 'Las integrales se parten y se escalan como áreas, se acotan con m y M, y su promedio es la altura que nivela la región.');
}
;
//#archivo js/explora-int-5.js
// Cálculo Integral · explicación de int-5 «Antiderivadas» (spec 2026-12-07-curso-calculo-integral). Intuición primero: integrar
// es derivar al revés, y la respuesta es una familia de curvas paralelas. Los ejemplos no son los de los ejercicios.
{
  // El kit INTK (js/games/int-kit.js) se carga antes en la app; si no está (pruebas de las escenas), una copia mínima.
  const IK = typeof INTK !== 'undefined' ? INTK : (() => {
    const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
    const plano = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, caja: c, ux, uy, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
    const marcas = (a, b, d) => { const l = []; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(Math.round(v * 100) / 100); return l; };
    const ejes = (K, P, o = {}) => {
      const { dx = 1, dy = 1, etx = 'x', ety = 'y', rejilla = false } = o, ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
      let h = '';
      if (rejilla) { for (const v of marcas(P.x0, P.x1, dx)) h += K.l(P.X(v), P.Y(P.y0), P.X(v), P.Y(P.y1), 'ls'); for (const v of marcas(P.y0, P.y1, dy)) h += K.l(P.X(P.x0), P.Y(v), P.X(P.x1), P.Y(v), 'ls'); }
      h += K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
      for (const v of marcas(P.x0, P.x1, dx)) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, num(v), 's tm');
      for (const v of marcas(P.y0, P.y1, dy)) if (Math.abs(v - oy) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
      if (etx) h += K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start');
      if (ety) h += K.t(P.X(ox) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
      return h;
    };
    const curva = (K, P, f, cls = 'la gr', a = P.x0, b = P.x1) => {
      const out = []; let cur = [];
      for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120, y = f(x); if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]); else { if (cur.length > 1) out.push(cur); cur = []; } }
      if (cur.length > 1) out.push(cur);
      return out.map(t => K.pl(t, cls)).join('');
    };
    const area = (K, P, f, a, b, cls = 'fa') => {
      const r = y => Math.min(P.y1, Math.max(P.y0, y)), up = [], dn = [];
      for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; up.push([P.X(x), P.Y(r(f(x)))]); dn.push([P.X(x), P.Y(r(0))]); }
      return K.p([...up, ...dn.reverse()], cls);
    };
    return { num, plano, ejes, curva, area };
  })();
  const N = IK.num;
  const tg = (K, P, x, y, s, cls, L = 40) => {
    const dx = P.ux, dy = -s * P.uy, m = Math.hypot(dx, dy) || 1, ex = dx / m * L / 2, ey = dy / m * L / 2;
    return K.l(P.X(x) - ex, P.Y(y) - ey, P.X(x) + ex, P.Y(y) + ey, cls);
  };

  // 1 · derivar al revés: x² y sus copias subidas o bajadas
  const P1 = IK.plano({ x0: -2.5, x1: 2.5, y0: -3, y1: 6 }, { x: 40, y: 24, w: 270, h: 186 });
  const CS = [0, 2, -2];
  const reves = (v, K) => {
    let h = IK.ejes(K, P1, { dx: 1, dy: 2 }) + K.f(v.f, IK.curva(K, P1, x => 2 * x, 'lg gr') + K.t(332, 180, 'f(x) = 2x', 's tg', 'end'));
    CS.forEach((c, i) => {
      h += K.f(v.c - i, IK.curva(K, P1, x => x * x + c, 'la gr') + K.t(P1.X(-2.2) + 4, P1.Y(Math.min(5.6, 4.84 + c)) - 4, c ? `x² ${c > 0 ? '+' : '−'} ${Math.abs(c)}` : 'x²', 's ta', 'start')
        + K.f(v.t, tg(K, P1, 1, 1 + c, 2, 'lo gr') + K.c(P1.X(1), P1.Y(1 + c), 4, 'fo')));
    });
    return h + K.f(v.t, K.t(332, 198, 'pendiente en x = 1: 2', 's to', 'end'));
  };
  // Tu turno: f = 3 en [0, 2]; F empieza en F(0) = 1.
  const P1b = IK.plano({ x0: 0, x1: 3, y0: 0, y1: 9 }, { x: 40, y: 24, w: 260, h: 172 });
  const recta3 = (v, K) => IK.ejes(K, P1b, { dx: 1, dy: 1, rejilla: true, ety: 'F' }) + K.t(332, 16, 'f(x) = 3 en [0, 2]', 's tg', 'end')
    + K.l(P1b.X(0), P1b.Y(1), P1b.X(2), P1b.Y(v.y), 'la gr') + K.c(P1b.X(0), P1b.Y(1), 5, 'fk');

  // 2 · la tabla al revés: cada fila con su gráfica
  const P2 = IK.plano({ x0: -3, x1: 3, y0: -3, y1: 3 }, { x: 16, y: 30, w: 150, h: 150 });
  const PARES = [[x => x ** 3, x => x ** 4 / 4], [x => 1 / x, x => Math.log(Math.abs(x))], [Math.exp, Math.exp], [Math.sin, x => -Math.cos(x)], [x => 1 / Math.cos(x) ** 2, Math.tan]];
  const FILAS = ['xʳ → xʳ⁺¹/(r + 1)', '1/x → ln|x|', 'eˣ → eˣ', 'sen x → −cos x', 'cos x → sen x', 'sec² x → tan x', '1/(1 + x²) → arctan x', '1/√(1 − x²) → arcsen x'];
  const tabla = (v, K) => {
    const [f, F] = PARES[Math.min(4, Math.max(0, Math.round(v.g)))];
    return IK.ejes(K, P2, { dx: 1, dy: 1, etx: '', ety: '' }) + IK.curva(K, P2, f, 'lg gr') + IK.curva(K, P2, F, 'la gr d')
      + K.t(16, 16, 'f', 's tg', 'start') + K.t(40, 16, 'F (punteada)', 's ta', 'start') + K.t(186, 16, 'f → una primitiva F', 's tm', 'start')
      + FILAS.map((t, i) => K.f(v.n - i, K.t(186, 40 + i * 20, t, `s ${Math.round(v.g) === Math.min(4, i > 3 ? i - 1 : i) ? 'ta' : ''}`, 'start'))).join('');
  };

  // 3 · término a término: 3x(x − 2), bien y mal
  const P3 = IK.plano({ x0: 0, x1: 3.5, y0: -6, y1: 8 }, { x: 40, y: 86, w: 270, h: 130 });
  const f3 = x => 3 * x * x - 6 * x, F3 = x => x ** 3 - 3 * x * x, G3 = x => 0.75 * x ** 4 - 3 * x ** 3;
  const LIN = ['∫ (4x³ + 5) dx = x⁴ + 5x + C', '∫ 3x(x − 2) dx = ∫ (3x² − 6x) dx', '= x³ − 3x² + C   ✓', '∫3x · ∫(x − 2) = (3x²/2)(x²/2 − 2x)   ✗'];
  const termino = (v, K) => LIN.map((t, i) => K.f(v.s - i, K.t(8, 18 + i * 18, t, `s ${i === 2 ? 'to' : i === 3 ? 'tf' : ''}`, 'start'))).join('')
    + IK.ejes(K, P3, { dx: 1, dy: 2 }) + K.f(v.s - 1, IK.curva(K, P3, f3, 'lg gr'))
    + K.f(v.s - 2, IK.curva(K, P3, F3, 'la gr') + tg(K, P3, 1, F3(1), -3, 'lo gr') + K.c(P3.X(1), P3.Y(F3(1)), 4, 'fo'))
    + K.f(v.s - 3, IK.curva(K, P3, G3, 'lf gr d') + tg(K, P3, 1, G3(1), -6, 'lf gr') + K.c(P3.X(1), P3.Y(G3(1)), 4, 'ff'));
  // a·x³ + b·x escrito como se lee: x³ − 2x, −x³ + 3x, 0…
  const terms = l => { const t = l.filter(([c]) => c); if (!t.length) return '0';
    return t.map(([c, x], i) => `${c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(c) === 1 && x ? '' : N(Math.abs(c))}${x}`).join(''); };
  const pol = (a, b) => terms([[a, 'x³'], [b, 'x']]);
  // Tu turno: (6x³ − 4x)/(2x) = 3x² − 2; F = a·x³ + b·x
  const P3b = IK.plano({ x0: -2, x1: 2, y0: -6, y1: 10 }, { x: 40, y: 26, w: 270, h: 150 });
  const ajusta = (v, K) => IK.ejes(K, P3b, { dx: 1, dy: 4 }) + IK.curva(K, P3b, x => 3 * x * x - 2, 'lg gr') + IK.curva(K, P3b, x => v.a * x ** 3 + v.b * x, 'la gr')
    + K.t(8, 14, 'f(x) = 3x² − 2', 's tg', 'start') + K.t(332, 14, `F(x) = ${pol(v.a, v.b)}`, 's ta', 'end');

  // Problema: el perfil de un tobogán
  const P5 = IK.plano({ x0: 0, x1: 3, y0: 0, y1: 6 }, { x: 40, y: 26, w: 270, h: 150 });
  const tobogan = (v, K) => {
    const h = x => v.a * x ** v.n;
    return IK.ejes(K, P5, { dx: 1, dy: 2, etx: 'x (m)', ety: 'h (m)' }) + IK.area(K, P5, h, 0, 3, 'fg') + IK.curva(K, P5, h, 'la gr')
      + K.t(100, 14, 'pendiente pedida: 0.6x²', 's tg', 'start') + K.t(100, 32, `la tuya: h′(x) = ${N(v.a * v.n)}${['', 'x', 'x²', 'x³'][v.n - 1] ?? ''}`, 's ta', 'start');
  };

  xpLec('int-5', [
    ['Derivar al revés',
      xpMira('dibujo', 'Integrar empieza por una pregunta: ¿de qué función salió esta derivada?', { dib: reves, v: { c: 0, t: 0, f: 0 }, alto: 230 }, [
        ['Derivar convierte x² en 2x. Ahora vamos al revés: nos dan 2x y buscamos de qué función salió.', { f: 1 }, '$\\tfrac{d}{dx}\\,x^2 = 2x$'],
        ['x² sirve: su pendiente en cada x es 2x. Se dice que x² es una primitiva de 2x.', { c: 1 }, "$F'(x) = f(x)$"],
        ['En x = 1 la pendiente de x² es 2, justo lo que vale 2x en ese punto.', { t: 1 }, "$F'(1) = 2 = f(1)$"],
        ['Pero x² + 2 también sirve: subir la curva entera no cambia su inclinación en ningún punto.', { c: 2 }],
        ['Y x² − 2 igual. Todas las copias subidas o bajadas forman la familia x² + C.', { c: 3 }, '$\\int 2x\\,dx = x^2 + C$'],
        ['La integral indefinida es esa familia entera. La definida, con sus límites, es un solo número.', {}],
      ], 'Una primitiva de $f$ cumple $F\' = f$; todas las primitivas son $F + C$, la misma curva subida o bajada.'),
      xpHaz('dibujo', 'Aquí $f(x) = 3$ en todo $[0, 2]$ y $F$ empieza en $F(0) = 1$. Arrastra el final de $F$ para que su **pendiente** sea $f$.', { dib: recta3, v: { y: 2 }, metas: { y: 7 }, alto: 220,
        manijas: [{ k: 'y', min: 0, max: 9, paso: 1, en: v => [P1b.X(2), P1b.Y(v.y)], de: (x, y) => P1b.y(y) }],
        lee: v => `$\\tfrac{F(2) - F(0)}{2} = \\tfrac{${v.y} - 1}{2}$`,
        dice: v => (v.y === 7 ? 'Sube 6 en 2 unidades: pendiente 3, igual a f.' : `Sube ${N(v.y - 1)} en 2 unidades: pendiente ${N((v.y - 1) / 2)}; tiene que ser 3.`) },
        'Pendiente 3 durante 2 unidades: $F(2) = 1 + 3 \\cdot 2 = 7$.')],
    ['La tabla al revés',
      xpMira('dibujo', 'Cada derivada que ya conoces, leída al revés, da una primitiva.', { dib: tabla, v: { n: 0, g: 0 }, alto: 200 }, [
        ['Al derivar xʳ el exponente baja uno. Al integrar se hace al revés: sube uno y se divide entre el nuevo.', { n: 1 }, '$\\int x^3\\,dx = \\tfrac{x^4}{4} + C$'],
        ['Se comprueba derivando: x⁴/4 da 4x³/4, o sea x³. Si no vuelve el integrando, algo está mal.', {}],
        ['Con r = −1 la regla dividiría entre cero. Para 1/x la primitiva es ln|x|, con valor absoluto.', { n: 2, g: 1 }, '$\\int \\tfrac{1}{x}\\,dx = \\ln|x| + C$'],
        ['eˣ es su propia derivada, así que también es su propia primitiva.', { n: 3, g: 2 }, '$\\int e^x\\,dx = e^x + C$'],
        ['Seno y coseno salen de la tabla al revés. Ojo con el signo: la primitiva de sen x es −cos x.', { n: 5, g: 3 }, "$(-\\cos x)' = \\operatorname{sen} x$"],
        ['Y sec² x da tan x; 1/(1 + x²) da arctan x; 1/√(1 − x²) da arcsen x.', { n: 8, g: 4 }],
      ], 'La tabla de primitivas es la de derivadas al revés; la potencia sube uno salvo con $r = -1$, que da $\\ln|x|$.'),
      xpHaz('fichas', 'Arrastra a cada integral su primitiva. Deriva cada ficha para estar seguro.', {
        slots: [{ x: 252, y: 28, w: 140, h: 40 }, { x: 252, y: 76, w: 140, h: 40 }, { x: 252, y: 124, w: 140, h: 40 }],
        fichas: ['−x⁻¹ + C', '−cos x + C', 'arcsen x + C', 'cos x + C', '−2x⁻³ + C', 'arccos x + C'], meta: ['−x⁻¹ + C', '−cos x + C', 'arcsen x + C'], alto: 150,
        fondo: K => ['∫ x⁻² dx =', '∫ sen x dx =', '∫ 1/√(1 − x²) dx ='].map((t, i) => K.t(10, 33 + i * 48, t, '', 'start')).join('') },
        '$\\int x^{-2}\\,dx = -x^{-1} + C$; $\\int \\operatorname{sen} x\\,dx = -\\cos x + C$; la tercera es $\\operatorname{arcsen} x + C$.')],
    ['Término a término',
      xpMira('dibujo', 'Las sumas y las constantes se integran fácil. Los productos, no.', { dib: termino, v: { s: 0 }, alto: 230 }, [
        ['Una constante sale de la integral y una suma se integra parte por parte: eso es la linealidad.', { s: 1 }, '$\\int (4x^3 + 5)\\,dx = x^4 + 5x + C$'],
        ['Un producto, en cambio, no se parte. Para 3x(x − 2) primero se multiplica: queda 3x² − 6x.', { s: 2 }],
        ['Ahora sí, término a término: x³ − 3x² + C. Al derivar vuelve 3x² − 6x.', { s: 3 }, "$(x^3 - 3x^2)' = 3x^2 - 6x$"],
        ['Si se integran los factores por separado sale otra curva: en x = 1 su pendiente es −6, no −3.', { s: 4 }],
        ['Así que ∫ f·g no es ∫ f por ∫ g. Y nunca se olvida la + C.', {}, '$\\int f g \\neq \\int f \\cdot \\int g$'],
      ], 'Constantes afuera y sumas por partes; un producto o un cociente se simplifica antes de integrar.'),
      xpHaz('dibujo', 'Simplifica $\\tfrac{6x^3 - 4x}{2x}$ y ajusta $F(x) = a\\,x^3 + b\\,x$ para que sea una primitiva.', { dib: ajusta, v: { a: 0, b: 0 }, metas: { a: 1, b: -2 }, alto: 280,
        manijas: [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a, coeficiente de x³' }, { k: 'b', min: -6, max: 6, paso: 1, et: 'b, coeficiente de x' }],
        lee: v => `$F'(x) = ${3 * v.a}x^2 + (${v.b})$`,
        dice: v => (v.a === 1 && v.b === -2 ? 'F′(x) = 3x² − 2: vuelve el integrando simplificado.' : `F′(x) = ${terms([[3 * v.a, 'x²'], [v.b, '']])}; tiene que dar 3x² − 2.`) },
        'Dividiendo cada término entre $2x$: $3x^2 - 2$. Su primitiva es $x^3 - 2x + C$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tobogán arranca en el piso y en cada punto su pendiente es $h\'(x) = 0.6x^2$ (en metros). Ajusta su perfil $h(x) = a\\,x^n$ para que sea una primitiva.', { dib: tobogan, v: { a: 0.5, n: 1 }, metas: { a: 0.2, n: 3 }, alto: 290,
        manijas: [{ k: 'a', min: 0, max: 1, paso: 0.1, et: 'a, el coeficiente' }, { k: 'n', min: 1, max: 4, paso: 1, et: 'n, el exponente' }],
        lee: v => `$h'(x) = ${N(v.a * v.n)}x^{${v.n - 1}}$`,
        dice: v => (Math.abs(v.a - 0.2) < 1e-9 && v.n === 3 ? 'h′(x) = 0.6x²: el perfil tiene la pendiente pedida en cada punto.' : 'Su pendiente todavía no es 0.6x² en cada punto: deriva a·xⁿ y compara.') },
        'Sube el exponente a 3 y divide: $0.6 \\cdot \\tfrac{x^3}{3} = 0.2x^3$. En $x = 3$ mide $5.4$ m.')],
  ], 'Integrar es derivar al revés: la respuesta es una familia $F + C$, y siempre se comprueba derivando.');
}
;
//#archivo js/explora-int-6.js
// Cálculo Integral · explicación de int-6 «Condiciones iniciales y movimiento» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: la familia F + C sube y baja, y un dato de partida escoge una copia; en el movimiento se integra dos veces.
// Los ejemplos no son los de los ejercicios.
{
  // Kit mínimo de plano (como INTK de js/games/int-kit.js, que carga con los juegos y no con las explicaciones).
  const N = (v, d = 2) => { if (!Number.isFinite(v)) return '—'; const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const plano = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, ux, uy }; };
  const marcas = (a, b, d) => { const l = []; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(Math.round(v * 100) / 100); return l; };
  const ejes = (K, P, { dx = 1, dy = 1, etx = 'x', ety = 'y' } = {}) => {
    const ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
    let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
    for (const v of marcas(P.x0, P.x1, dx)) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, N(v), 's tm');
    for (const v of marcas(P.y0, P.y1, dy)) if (Math.abs(v - oy) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, N(v), 's tm', 'end');
    return h + K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start') + K.t(P.X(ox) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
  };
  const curva = (K, P, f, cls, a = P.x0, b = P.x1) => {
    const out = []; let cur = [];
    for (let i = 0; i <= 120; i++) {
      const x = a + (b - a) * i / 120, y = f(x);
      if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(t => K.pl(t, cls)).join('');
  };
  const IK = { plano, ejes, curva };
  const ev = (cs, x) => cs.reduce((a, c, i) => a + c * x ** i, 0);

  // 1 · la familia de y' = 2x: copias de x² que suben y bajan
  const P1 = IK.plano({ x0: -3, x1: 3, y0: -2, y1: 10 }, { x: 34, y: 30, w: 290, h: 180 });
  const familia = (v, K) => {
    let h = IK.ejes(K, P1, { dx: 1, dy: 2 }) + K.t(8, 16, 'dy/dx = 2x', 's tg', 'start');
    let campo = '';
    for (let x = -2.5; x <= 2.6; x += 1) for (let y = 0; y <= 8; y += 2) {
      const m = 2 * x, d = 0.35 / Math.sqrt(1 + m * m * (P1.uy / P1.ux) ** 2);
      campo += K.l(P1.X(x - d), P1.Y(y - m * d), P1.X(x + d), P1.Y(y + m * d), 'lm');
    }
    h += K.f(v.s, campo);
    for (const c of [-2, 0, 2, 4, 6, 8]) h += K.f(v.g, IK.curva(K, P1, x => x * x + c, 'ls'));
    h += K.f(v.c, IK.curva(K, P1, x => x * x + v.k, 'la gr') + K.t(332, 16, `y = x² + ${N(v.k)}`, 's ta', 'end'));
    return h + K.f(v.p, K.c(P1.X(1), P1.Y(3), 6, 'fo') + K.t(P1.X(1) + 10, P1.Y(3) + 4, '(1, 3)', 's to', 'start'));
  };
  const P1b = IK.plano({ x0: -4, x1: 2, y0: -4, y1: 6 }, { x: 34, y: 26, w: 290, h: 150 });
  const turno1 = (v, K) => IK.ejes(K, P1b, { dx: 1, dy: 2 }) + IK.curva(K, P1b, x => x * x + 2 * x + v.C, 'la gr')
    + K.c(P1b.X(1), P1b.Y(1), 6, 'fk') + K.t(P1b.X(1) - 8, P1b.Y(1) + 4, '(1, 1)', 's', 'end') + K.t(8, 14, `y = x² + 2x + ${N(v.C)}`, 's ta', 'start');

  // 2 · f'' = −2: C₁ inclina, C₂ sube
  const P2 = IK.plano({ x0: -2, x1: 5, y0: -6, y1: 8 }, { x: 34, y: 30, w: 290, h: 190 });
  const dos = (v, K) => {
    const f = x => -x * x + v.c1 * x + v.c2;
    let h = IK.ejes(K, P2, { dx: 1, dy: 2 }) + K.t(8, 16, 'f″ = −2', 's tg', 'start')
      + K.f(v.a, IK.curva(K, P2, f, 'la gr') + K.t(332, 16, `f = −x² + ${N(v.c1)}x + ${N(v.c2)}`, 's ta', 'end'));
    return h + K.f(v.t, K.l(P2.X(-1), P2.Y(v.c2 - v.c1), P2.X(1), P2.Y(v.c2 + v.c1), 'lo gr') + K.c(P2.X(0), P2.Y(v.c2), 5, 'fo')
      + K.t(332, 34, `f(0) = ${N(v.c2)}, f′(0) = ${N(v.c1)}`, 's to', 'end'));
  };
  const P2b = IK.plano({ x0: -2, x1: 4, y0: -4, y1: 8 }, { x: 34, y: 26, w: 290, h: 130 });
  const turno2 = (v, K) => IK.ejes(K, P2b, { dx: 1, dy: 2 }) + IK.curva(K, P2b, x => x * x + v.c1 * x + v.c2, 'la gr')
    + K.c(P2b.X(1), P2b.Y(2), 6, 'fk') + K.l(P2b.X(0.4), P2b.Y(2), P2b.X(1.6), P2b.Y(2), 'lm d')
    + K.t(8, 14, `f = x² + ${N(v.c1)}x + ${N(v.c2)}`, 's ta', 'start');

  // 3 y 4 · una pelota que sale de 15 m a 10 m/s: v(t) = 10 − 10t, s(t) = 15 + 10t − 5t²
  const PV = IK.plano({ x0: 0, x1: 3, y0: -20, y1: 10 }, { x: 34, y: 50, w: 120, h: 150 });
  const PS = IK.plano({ x0: 0, x1: 3, y0: 0, y1: 25 }, { x: 206, y: 50, w: 120, h: 150 });
  const sube = (v, K) => {
    let h = IK.ejes(K, PV, { dx: 1, dy: 10, etx: 't', ety: 'v' }) + IK.ejes(K, PS, { dx: 1, dy: 5, etx: 't', ety: 's' })
      + K.f(v.a, K.t(8, 18, 'a = −10 siempre', 's tg', 'start'))
      + K.f(v.v, IK.curva(K, PV, t => 10 - 10 * t, 'la gr') + K.t(94, 32, 'v = 10 − 10t', 's ta'))
      + K.f(v.s, IK.curva(K, PS, t => 15 + 10 * t - 5 * t * t, 'lg gr') + K.t(266, 32, 's = 15 + 10t − 5t²', 's tg'));
    return h + K.f(v.m, K.c(PV.X(1), PV.Y(0), 5, 'fo') + K.l(PS.X(1), PS.Y(0), PS.X(1), PS.Y(20), 'lm d'))
      + K.f(v.h, K.c(PS.X(1), PS.Y(20), 6, 'fo') + K.t(PS.X(1) + 8, PS.Y(20) - 8, 'cima: 20 m', 's to', 'start'));
  };
  const PT = IK.plano({ x0: 0, x1: 6, y0: -30, y1: 30 }, { x: 34, y: 26, w: 290, h: 150 });
  const turno3 = (v, K) => IK.ejes(K, PT, { dx: 1, dy: 10, etx: 't', ety: 'v' }) + IK.curva(K, PT, t => 30 - 10 * t, 'la gr')
    + K.l(PT.X(v.t), PT.Y(-30), PT.X(v.t), PT.Y(30), 'lf d') + K.t(8, 14, 'v(t) = 30 − 10t', 's ta', 'start');

  const PR = IK.plano({ x0: -2, x1: 4, y0: -25, y1: 25 }, { x: 30, y: 30, w: 296, h: 190 });
  const suelo = (v, K) => {
    const s = t => 15 + 10 * t - 5 * t * t;
    let h = IK.ejes(K, PR, { dx: 1, dy: 10, etx: 't', ety: 's' }) + IK.curva(K, PR, s, 'la gr', 0, 3)
      + K.t(332, 16, '15 + 10t − 5t² = 0', 's ta', 'end');
    h += K.f(v.e, IK.curva(K, PR, s, 'lm d', -2, 0)) + K.f(v.r, K.c(PR.X(3), PR.Y(0), 6, 'fA') + K.c(PR.X(-1), PR.Y(0), 6, 'fA')
      + K.t(PR.X(3), PR.Y(0) + 20, 't = 3', 's') + K.t(PR.X(-1), PR.Y(0) - 12, 't = −1', 's'));
    return h + K.f(v.x, K.c(PR.X(-1), PR.Y(0), 7, 'ff') + K.t(PR.X(-1), PR.Y(0) + 22, 'antes de lanzar', 's tf'))
      + K.f(v.ok, K.c(PR.X(3), PR.Y(0), 7, 'fo') + K.t(PR.X(3), PR.Y(0) - 12, 'toca el suelo', 's to'));
  };
  const PU = IK.plano({ x0: -3, x1: 4, y0: -20, y1: 20 }, { x: 30, y: 26, w: 296, h: 150 });
  const turno4 = (v, K) => IK.ejes(K, PU, { dx: 1, dy: 10, etx: 't', ety: 's' }) + K.c(PU.X(0), PU.Y(10), 5, 'fk')
    + K.l(PU.X(v.t), PU.Y(-20), PU.X(v.t), PU.Y(20), 'lf d') + K.t(8, 14, 'a = −10, v(0) = 5, s(0) = 10', 's ta', 'start');

  // Problema: un trineo en una ladera
  const trineo = (v, K) => {
    const X = s => 30 + s * 7, Y = s => 60 + s * 3.2;
    let h = K.l(X(0), Y(0), X(40), Y(40), 'lm gr');
    for (let s = 0; s <= 40; s += 5) h += K.l(X(s), Y(s) - 5, X(s), Y(s) + 5, 'lm') + K.t(X(s) - 4, Y(s) + 18, `${s}`, 's tm');
    return h + K.c(X(3), Y(3), 4, 'fk') + K.t(X(3), Y(3) - 12, 'sale', 's', 'middle')
      + K.r(X(v.s) - 12, Y(v.s) - 16, 24, 10, 'fa', 3) + K.t(332, 16, `posición: ${N(v.s)} m`, 's ta', 'end')
      + K.t(8, 16, 'a = 2 m/s², v(0) = 1, s(0) = 3', 's tg', 'start');
  };

  xpLec('int-6', [
    ['Una familia de curvas',
      xpMira('dibujo', 'Saber la derivada no basta para saber la función: hay muchas con la misma pendiente en cada punto.', { dib: familia, v: { s: 0, c: 0, k: 0, g: 0, p: 0 }, alto: 226 }, [
        ['La ecuación dy/dx = 2x pide una curva cuya pendiente, en cada x, sea 2x.', { s: 1 }, '$\\tfrac{dy}{dx} = 2x$'],
        ['Una respuesta es y = x²: su derivada es justo 2x.', { c: 1, k: 0 }, '$(x^2)\' = 2x$'],
        ['Pero y = x² + 3 también sirve: subir la curva no cambia ninguna pendiente.', { k: 3 }, '$(x^2 + 3)\' = 2x$'],
        ['Todas las copias y = x² + C son soluciones. A eso se le llama la solución general.', { g: 1 }],
        ['Si además la curva debe pasar por (1, 3), de toda la familia solo una copia sirve.', { p: 1 }],
        ['En x = 1 debe valer 3, así que C = 2: la solución particular es y = x² + 2.', { k: 2, g: 0.3 }, '$1 + C = 3 \\Rightarrow C = 2$'],
      ], 'Las soluciones de $\\tfrac{dy}{dx} = f(x)$ son $F(x) + C$; un punto por donde pasa la curva fija la constante.'),
      xpHaz('dibujo', 'Las soluciones de $\\tfrac{dy}{dx} = 2x + 2$ son $y = x^2 + 2x + C$. Elige $C$ para que la curva pase por $(1, 1)$.', { dib: turno1, v: { C: 0 }, metas: { C: -2 }, alto: 236,
        manijas: [{ k: 'C', min: -5, max: 5, paso: 1, et: 'C, la constante' }],
        lee: v => `$y(1) = 1 + 2 + (${v.C}) = ${3 + v.C}$`,
        dice: v => (v.C === -2 ? 'Pasa por (1, 1): es la solución particular.' : `En x = 1 la curva vale ${N(3 + v.C)}; debe valer 1.`) },
        'En $x = 1$: $3 + C = 1$, así que $C = -2$.')],
    ['Dos derivadas, dos constantes',
      xpMira('dibujo', 'Si lo que se conoce es la segunda derivada, hay que integrar dos veces, y cada vez aparece una constante.', { dib: dos, v: { a: 0, c1: 0, c2: 0, t: 0 }, alto: 236 }, [
        ['Ahora se sabe que f″ = −2. Integrando una vez: f′ = −2x + C₁.', {}, "$f' = -2x + C_1$"],
        ['Integrando otra vez: f = −x² + C₁x + C₂. Dos integrales, dos constantes.', { a: 1 }, '$f = -x^2 + C_1x + C_2$'],
        ['C₁ inclina la curva: es la pendiente que tiene en x = 0.', { c1: 4 }],
        ['C₂ la sube o la baja sin cambiar su forma: es el valor en x = 0.', { c2: 1 }],
        ['Con f′(0) = 4 se fija C₁ = 4, y con f(0) = 1 se fija C₂ = 1.', { t: 1 }, "$f'(0) = C_1,\\; f(0) = C_2$"],
        ['Dos condiciones para dos constantes: f(x) = −x² + 4x + 1.', {}],
      ], "Con $f''$ dada se integra dos veces: $C_1$ y $C_2$ necesitan dos condiciones, una para cada una."),
      xpHaz('dibujo', "Se sabe que $f'' = 2$, $f'(1) = 0$ y $f(1) = 2$, así que $f = x^2 + C_1x + C_2$. Ajusta las dos constantes.", { dib: turno2, v: { c1: 0, c2: 0 }, metas: { c1: -2, c2: 3 }, alto: 260,
        manijas: [{ k: 'c1', min: -4, max: 4, paso: 1, et: 'C₁' }, { k: 'c2', min: -4, max: 4, paso: 1, et: 'C₂' }],
        lee: v => `$f'(1) = 2 + (${v.c1}) = ${2 + v.c1}$ y $f(1) = 1 + (${v.c1}) + (${v.c2}) = ${1 + v.c1 + v.c2}$`,
        dice: v => { const a = 2 + v.c1 === 0, b = 1 + v.c1 + v.c2 === 2; return a && b ? 'Cumple las dos condiciones: pendiente 0 y altura 2 en x = 1.' : a ? 'La pendiente en x = 1 ya es 0; falta la altura.' : 'Primero la pendiente: f′(1) = 2 + C₁ debe ser 0.'; } },
        "$f'(1) = 2 + C_1 = 0$ da $C_1 = -2$; $f(1) = 1 - 2 + C_2 = 2$ da $C_2 = 3$.")],
    ['De la aceleración a la posición',
      xpMira('dibujo', 'En una recta, la velocidad es la derivada de la posición y la aceleración es la derivada de la velocidad. Se va de a a v y de v a s.', { dib: sube, v: { a: 0, v: 0, s: 0, m: 0, h: 0 }, alto: 226 }, [
        ['Una pelota sale de 15 m hacia arriba a 10 m/s. La gravedad la frena: a = −10 siempre.', { a: 1 }, '$a(t) = -10$'],
        ['La velocidad es una primitiva de a: v = −10t + C₁. Como v(0) = 10, C₁ = 10.', { v: 1 }, '$v(t) = 10 - 10t$'],
        ['La posición es una primitiva de v. Su constante es la altura de partida, 15 m.', { s: 1 }, '$s(t) = 15 + 10t - 5t^2$'],
        ['Mientras v es positiva la pelota sube; cuando v llega a 0, se detiene arriba.', { m: 1 }, '$10 - 10t = 0 \\Rightarrow t = 1$'],
        ['En t = 1 está la cima: s(1) = 15 + 10 − 5 = 20 m.', { h: 1 }, '$s(1) = 20$'],
      ], 'Se integra $a$ para tener $v$ y $v$ para tener $s$; las constantes son la velocidad y la posición iniciales.'),
      xpHaz('dibujo', 'Una pelota sale del suelo hacia arriba a 30 m/s, con $g = 10$. Mueve $t$ al instante en que llega a la **cima**.', { dib: turno3, v: { t: 0 }, metas: { t: 3 }, alto: 236,
        manijas: [{ k: 't', min: 0, max: 6, paso: 0.5, et: 't, en segundos' }],
        lee: v => `$v(${v.t}) = 30 - 10 \\cdot ${v.t} = ${N(30 - 10 * v.t).replace('−', '-')}$`,
        dice: v => (v.t === 3 ? 'Ahí v = 0: la pelota se detiene un instante arriba.' : `En t = ${N(v.t)} la velocidad es ${N(30 - 10 * v.t)}: aún no es la cima.`) },
        'La cima es donde $v(t) = 30 - 10t = 0$: en $t = 3$ s.')],
    ['¿Cuándo llega al suelo?',
      xpMira('dibujo', 'Para saber cuándo cae, se pide que la altura sea cero. La ecuación da dos raíces, y hay que pensar cuál tiene sentido.', { dib: suelo, v: { e: 0, r: 0, x: 0, ok: 0 }, alto: 236 }, [
        ['La misma pelota toca el suelo cuando su altura es cero: 15 + 10t − 5t² = 0.', {}, '$s(t) = 0$'],
        ['Dividiendo entre −5 queda t² − 2t − 3 = 0, que se factoriza como (t − 3)(t + 1).', { e: 1 }, '$(t - 3)(t + 1) = 0$'],
        ['Salen dos raíces: t = 3 y t = −1.', { r: 1 }],
        ['t = −1 sería un segundo antes de lanzar: la fórmula vale ahí, pero el vuelo no existía.', { x: 1 }],
        ['Se queda la positiva: la pelota toca el suelo a los 3 segundos.', { ok: 1 }, '$t = 3$ s'],
      ], 'El suelo es $s(t) = 0$; de sus dos raíces se descarta la negativa, que es anterior al lanzamiento.'),
      xpHaz('dibujo', 'Con $a = -10$, $v(0) = 5$ y $s(0) = 10$ queda $s(t) = 10 + 5t - 5t^2$. Mueve $t$ al instante en que **toca el suelo**.', { dib: turno4, v: { t: 0 }, metas: { t: 2 }, alto: 236,
        manijas: [{ k: 't', min: -3, max: 4, paso: 0.5, et: 't, en segundos' }],
        lee: v => `$s(${v.t}) = ${N(10 + 5 * v.t - 5 * v.t * v.t).replace('−', '-')}$`,
        dice: v => (v.t === 2 ? 'Altura cero después de lanzar: toca el suelo a los 2 s.' : v.t === -1 ? 'Altura cero, pero antes de lanzar: esa raíz se descarta.' : `En t = ${N(v.t)} la altura es ${N(10 + 5 * v.t - 5 * v.t * v.t)} m, no cero.`) },
        '$10 + 5t - 5t^2 = 0$ es $(t - 2)(t + 1) = 0$; se queda $t = 2$ s.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un trineo baja por una ladera con aceleración de 2 m/s². Sale de la marca de 3 m a 1 m/s. Pon el trineo donde estará a los **4 segundos**.', { dib: trineo, v: { s: 0 }, metas: { s: 23 }, alto: 260,
        manijas: [{ k: 's', min: 0, max: 40, paso: 1, et: 'posición del trineo (m)' }],
        lee: v => `Tu posición: $${v.s}$ m`,
        dice: v => (v.s === 23 ? 'Justo: s(4) = 3 + 4 + 16 = 23 m.' : 'Integra dos veces: v = 2t + 1 y s = t² + t + 3. Evalúa en t = 4.') },
        '$v(t) = 2t + 1$ y $s(t) = t^2 + t + 3$, así que $s(4) = 16 + 4 + 3 = 23$ m.')],
  ], 'Integrar da una familia; los datos de partida (un punto, la velocidad y la posición iniciales) escogen la que es.');
}
;
//#archivo js/explora-int-7.js
// Cálculo Integral · explicación de int-7 «La función área» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un área
// que se pinta mientras x avanza es una función; sube con f > 0, se curva con f′, su derivada es f y, si el final del área corre
// más rápido que x, entra la regla de la cadena. Los ejemplos no son los de los ejercicios.
{
  // Plano con escalas propias (las de INTK, que aquí no se carga): B en unidades, c la caja en píxeles.
  const pl = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, c, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, xi: px => B.x0 + (px - c.x) / ux }; };
  const lin = pts => t => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (t - a) / (b - a); }
    return pts.at(-1)[1];
  };
  const integ = (pts, a, b) => {
    if (b < a) return -integ(pts, b, a);
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b];
    let s = 0;
    for (let i = 1; i < xs.length; i++) s += (f(xs[i - 1]) + f(xs[i])) / 2 * (xs[i] - xs[i - 1]);
    return s;
  };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  const curva = (K, P, f, cls = 'la gr', a = P.x0, b = P.x1, n = 90) => {
    if (!(b > a)) return '';
    const q = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; q.push([P.X(x), P.Y(Math.max(P.y0, Math.min(P.y1, f(x))))]); }
    return K.pl(q, cls);
  };
  // Área con signo entre f y el eje, de a a b: arriba con `pos`, abajo con `neg`.
  const area = (K, P, f, a, b, pos = 'fa', neg = 'ff', n = 60) => {
    if (!(b - a > 1e-6)) return '';
    let h = '', ini = a, sg = Math.sign(f(a + (b - a) * 1e-3)) || 1;
    const pieza = (u, w, s) => { const up = [], dn = []; for (let i = 0; i <= 20; i++) { const x = u + (w - u) * i / 20; up.push([P.X(x), P.Y(f(x))]); dn.push([P.X(x), P.Y(0)]); } return K.p([...up, ...dn.reverse()], s > 0 ? pos : neg); };
    for (let i = 1; i <= n; i++) {
      const x = a + (b - a) * i / n, s = Math.sign(f(x)) || sg;
      if (s !== sg || i === n) { h += pieza(ini, x, sg); ini = x; sg = s; }
    }
    return h;
  };
  const ejes = (K, P, etx = 't', ety = 'f', dx = 1) => {
    let h = K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lm');
    for (let v = Math.ceil(P.x0 / dx) * dx; v <= P.x1 + 1e-9; v += dx) if (Math.abs(v) > 1e-9) h += K.l(P.X(v), P.Y(0) - 3, P.X(v), P.Y(0) + 3, 'lm') + K.t(P.X(v), P.Y(0) + 14, nm(v), 's tm');
    return h + K.t(P.X(P.x1) + 4, P.Y(0) - 6, etx, 's tm', 'start') + K.t(P.X(0) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
  };
  const rejilla = (K, P) => { let h = ''; for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), 'ls'); for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), 'ls'); return h; };

  // 1 · el área que se acumula: arriba f, abajo g
  const F1 = [[0, 2], [3, 2], [5, 4], [6, 4]], f1 = lin(F1);
  const A1 = pl({ x0: 0, x1: 6, y0: 0, y1: 4.6 }, { x: 34, y: 18, w: 280, h: 110 }), G1 = pl({ x0: 0, x1: 6, y0: 0, y1: 17 }, { x: 34, y: 152, w: 280, h: 78 });
  const acumula = (v, K) => {
    const g = integ(F1, 0, v.x);
    return rejilla(K, A1) + ejes(K, A1) + area(K, A1, f1, 0, v.x) + curva(K, A1, f1) + K.l(A1.X(v.x), A1.Y(0), A1.X(v.x), A1.Y(f1(v.x)), 'lo gr')
      + K.t(332, 14, `área = ${nm(g, 1)}`, 's ta', 'end')
      + K.f(v.gv, ejes(K, G1, 'x', 'g', 2) + curva(K, G1, x => integ(F1, 0, x), 'lo gr', 0, v.x) + K.c(G1.X(v.x), G1.Y(g), 5, 'fk') + K.t(G1.X(v.x) - 8, G1.Y(g) - 6, `g(${nm(v.x, 1)}) = ${nm(g, 1)}`, 's to', 'end'))
      + K.f(v.nota, K.t(8, 14, 'g(x) = ∫₀ˣ f(t) dt', 's ta', 'start'));
  };
  const H1 = [[0, 0.5], [6.5, 3.75]], h1 = lin(H1), PH1 = pl({ x0: 0, x1: 6.5, y0: 0, y1: 4 }, { x: 34, y: 24, w: 280, h: 170 });

  // 2 · sube, baja y se curva
  const F2 = [[0, 1], [1, 2], [3, 0], [5, -2], [6, -1]], f2 = lin(F2);
  const A2 = pl({ x0: 0, x1: 6, y0: -2.5, y1: 2.6 }, { x: 34, y: 16, w: 280, h: 112 }), G2 = pl({ x0: 0, x1: 6, y0: -0.6, y1: 4.4 }, { x: 34, y: 150, w: 280, h: 86 });
  const g2 = x => integ(F2, 0, x);
  const sube = (v, K) => ejes(K, A2) + area(K, A2, f2, 0, v.x) + curva(K, A2, f2) + ejes(K, G2, 'x', 'g') + curva(K, G2, g2, 'lo gr', 0, v.x) + K.c(G2.X(v.x), G2.Y(g2(v.x)), 5, 'fk')
    + K.f(v.marca, K.c(G2.X(3), G2.Y(g2(3)), 6, 'fo') + K.t(G2.X(3), G2.Y(g2(3)) - 10, 'cumbre de g', 's to'))
    + K.f(v.fm, K.c(A2.X(1), A2.Y(2), 5, 'fF') + K.t(A2.X(1) + 8, A2.Y(2) - 6, 'f es máxima', 's tf', 'start'))
    + K.f(v.conc, K.t(G2.X(0.5), G2.Y(0.2) - 26, '∪', 'tg') + K.t(G2.X(4.4), G2.Y(g2(4.4)) - 14, 'cóncava ↓', 's tg') + K.t(G2.X(5.6), G2.Y(0) + 16, '∪', 'tg'));
  const H2 = [[0, -2], [2, 0], [4, 2], [6, 1]], h2 = lin(H2), PH2 = pl({ x0: 0, x1: 6, y0: -2.5, y1: 2.5 }, { x: 34, y: 20, w: 280, h: 170 });

  // 3 · la derivada de g es f: la franja nueva
  const F3 = [[0, 1], [4, 3], [6, 3]], f3 = lin(F3), A3 = pl({ x0: 0, x1: 6, y0: 0, y1: 3.6 }, { x: 34, y: 30, w: 280, h: 170 });
  const franja = (v, K) => {
    const h = v.h, nueva = integ(F3, 2, 2 + h);
    return rejilla(K, A3) + ejes(K, A3) + area(K, A3, f3, 0, 2) + area(K, A3, f3, 2, 2 + h, 'fo') + curva(K, A3, f3)
      + K.f(v.rect, K.l(A3.X(2), A3.Y(f3(2)), A3.X(2 + h), A3.Y(f3(2)), 'lf gr') + K.t(A3.X(2 + h) + 6, A3.Y(f3(2)) + 4, 'alto f(2) = 2', 's tf', 'start'))
      + K.t(8, 16, `h = ${nm(h)}`, 's ta', 'start') + K.t(332, 16, `área nueva ÷ h = ${nm(nueva / h)}`, 's to', 'end');
  };
  const H3 = [[0, 3], [6, -3]], h3 = lin(H3), PH3f = pl({ x0: 0, x1: 6, y0: -3.2, y1: 3.2 }, { x: 34, y: 14, w: 280, h: 96 }), PH3g = pl({ x0: 0, x1: 6, y0: -0.5, y1: 5 }, { x: 34, y: 134, w: 280, h: 96 });
  const tang = (v, K) => {
    const c = v.c, gc = integ(H3, 0, c), m = h3(c), w = 1.2;
    const a = Math.max(0, c - w), b = Math.min(6, c + w), yy = x => Math.max(PH3g.y0, Math.min(PH3g.y1, gc + m * (x - c)));
    return ejes(K, PH3f) + curva(K, PH3f, h3) + K.c(PH3f.X(c), PH3f.Y(m), 4, 'fk') + ejes(K, PH3g, 'x', 'g') + curva(K, PH3g, x => integ(H3, 0, x), 'lg gr')
      + K.l(PH3f.X(c), PH3f.c.y, PH3f.X(c), PH3g.c.y + PH3g.c.h, 'lm d') + K.l(PH3g.X(a), PH3g.Y(yy(a)), PH3g.X(b), PH3g.Y(yy(b)), 'lo gr') + K.c(PH3g.X(c), PH3g.Y(gc), 5, 'fk');
  };

  // 4 · límites que se mueven: el final del área es u = x²
  const F4 = [[0, 1], [4.4, 3.2]], f4 = lin(F4), A4 = pl({ x0: 0, x1: 4.4, y0: 0, y1: 3.4 }, { x: 34, y: 56, w: 280, h: 130 });
  const mueve = (v, K) => {
    const x = v.x, u = x * x, ini = v.dos * x;
    return K.l(A4.X(0), 30, A4.X(4.4), 30, 'lm') + K.t(8, 34, 'x', 's tm', 'start') + K.c(A4.X(x), 30, 6, 'fk') + K.t(A4.X(x), 20, `x = ${nm(x)}`, 's ta')
      + ejes(K, A4) + area(K, A4, f4, ini, u) + curva(K, A4, f4) + K.l(A4.X(u), A4.Y(0), A4.X(u), A4.Y(f4(u)), 'lo gr') + K.t(A4.X(u), A4.Y(0) + 28, `u = x² = ${nm(u)}`, 's to')
      + K.f(v.dos, K.l(A4.X(x), A4.Y(0), A4.X(x), A4.Y(f4(x)), 'lf gr') + K.t(A4.X(x), A4.Y(f4(x)) - 8, 'v = x', 's tf'))
      + K.f(v.form, K.t(44, 74, 'entra f(u) · u′', 's to', 'start'));
  };
  const PH4 = pl({ x0: 0, x1: 4.4, y0: 0, y1: 3.4 }, { x: 34, y: 20, w: 280, h: 110 });

  // Problema: la represa
  const R5 = [[0, 1], [2, 3], [5, 0], [8, -2]], r5 = lin(R5), P5 = pl({ x0: 0, x1: 8, y0: -2.4, y1: 3.4 }, { x: 34, y: 24, w: 226, h: 160 });
  const represa = (v, K) => {
    const V = integ(R5, 0, v.t), y0 = 184, alto = 150, yv = y0 - (2 + V) / 11 * alto;
    return ejes(K, P5, 't', 'r', 1) + area(K, P5, r5, 0, v.t) + curva(K, P5, r5) + K.t(34, 14, 'caudal neto (miles de m³/h)', 's tm', 'start')
      + K.r(282, y0 - alto, 44, alto, 'fn', 4) + K.r(282, yv, 44, y0 - yv, 'fa', 2) + K.t(304, y0 + 16, 'agua', 's tm');
  };

  xpLec('int-7', [
    ['El área que se acumula',
      xpMira('dibujo', 'Un área que se pinta mientras un punto avanza es una **función**.', { dib: acumula, v: { x: 0, gv: 0, nota: 0 }, alto: 252 }, [
        ['Esta es una función f. Desde a = 0 pintamos el área bajo la curva hasta un punto x que se mueve.', { x: 1 }],
        ['Llamamos g(x) al área pintada. Con x = 1 es un rectángulo de 1 por 2: g(1) = 2.', { gv: 1 }, '$g(1) = 1 \\cdot 2 = 2$'],
        ['Si x avanza hasta 3, el área ya es 6: g cuenta todo lo que se ha barrido.', { x: 3 }, '$g(3) = 3 \\cdot 2 = 6$'],
        ['Desde 3, f es más alta: cada paso suma más área y la gráfica de g se empina.', { x: 5 }, '$g(5) = 6 + 6 = 12$'],
        ['En símbolos, g(x) es la integral de f de a hasta x. La t recorre; la x dice hasta dónde.', { nota: 1 }, '$g(x) = \\int_0^x f(t)\\,dt$'],
      ], 'La función área $g(x) = \\int_a^x f(t)\\,dt$ guarda el área bajo $f$ desde $a$ hasta $x$.'),
      xpHaz('dibujo', 'Arrastra **x** hasta que el área acumulada desde 0 sea $g(x) = 6$. Cuenta los cuadritos.', {
        dib: (v, K) => rejilla(K, PH1) + ejes(K, PH1) + area(K, PH1, h1, 0, v.x) + curva(K, PH1, h1) + K.t(8, 14, 'meta: g(x) = 6', 's ta', 'start'),
        v: { x: 1 }, metas: { x: 4 }, alto: 230,
        manijas: [{ k: 'x', min: 0.5, max: 6, paso: 0.5, en: v => [PH1.X(v.x), PH1.Y(0)], de: x => PH1.xi(x) }],
        lee: v => `$g(${v.x}) = \\int_0^{${v.x}} f(t)\\,dt = ${tx(integ(H1, 0, v.x))}$`,
        dice: v => { const g = integ(H1, 0, v.x); return Math.abs(g - 6) < 1e-9 ? 'Justo: el área desde 0 hasta 4 es 6.' : `El área llega a ${nm(g)}; la meta es 6.`; } },
        'Bajo $f(t) = \\tfrac{1}{2} + \\tfrac{t}{2}$, de 0 a 4 hay un trapecio de bases 0.5 y 2.5: área 6.')],
    ['Sube, baja y se curva',
      xpMira('dibujo', 'La forma de $g$ se lee en la gráfica de $f$.', { dib: sube, v: { x: 0, marca: 0, fm: 0, conc: 0 }, alto: 246 }, [
        ['Ahora f cruza el eje. Mientras está arriba, el área pintada se suma y g sube.', { x: 2 }],
        ['En x = 3 f vale cero: la franja nueva no suma y g deja de subir. Es la cumbre de g.', { x: 3, marca: 1 }, '$g(3) = 1.5 + 2 = 3.5$'],
        ['Después f es negativa: esa área se resta y g baja.', { x: 5 }, '$g(5) = 3.5 - 2 = 1.5$'],
        ['Ojo: f es más alta en 1, pero g sube hasta 3. El máximo de f no es el de g.', { x: 6, fm: 1 }],
        ['Si f crece, g se empina cada vez más (∪); si f decrece, g se va aplanando (cóncava hacia abajo).', { conc: 1 }, '$g\'\' = f\'$'],
      ], 'g sube donde $f > 0$ y baja donde $f < 0$; su cumbre está donde $f$ pasa de positiva a negativa.'),
      xpHaz('dibujo', 'Con $g(x) = \\int_0^x f(t)\\,dt$, arrastra **x** hasta donde $g$ es **mínima**.', {
        dib: (v, K) => ejes(K, PH2) + area(K, PH2, h2, 0, v.x) + curva(K, PH2, h2),
        v: { x: 5 }, metas: { x: 2 }, alto: 226,
        manijas: [{ k: 'x', min: 0.5, max: 6, paso: 0.5, en: v => [PH2.X(v.x), PH2.Y(0)], de: x => PH2.xi(x) }],
        lee: v => `$g(${v.x}) = ${tx(integ(H2, 0, v.x))}$`,
        dice: v => (v.x === 2 ? 'Eso: f pasa de negativa a positiva y g deja de bajar.' : h2(v.x) < 0 ? 'Ahí f es negativa: g todavía baja.' : 'Ahí f es positiva: g ya viene subiendo.') },
        'g baja mientras $f < 0$ (de 0 a 2) y sube después: su mínimo es $g(2) = -2$.')],
    ['La derivada de g es f',
      xpMira('dibujo', '¿Qué tan rápido crece el área? Mira la **franja** que se agrega.', { dib: franja, v: { h: 2, rect: 0 }, alto: 226 }, [
        ['Tomemos x = 2. Si x avanza un trozo h, g gana una franja nueva de área.', { h: 2 }],
        ['La franja es casi un rectángulo de base h y alto f(2) = 2. Solo sobra el triangulito de arriba.', { rect: 1 }, '$g(2+h) - g(2) \\approx f(2)\\,h$'],
        ['Al dividir el área nueva entre h queda casi la altura: con h = 1 da 2.25.', { h: 1 }, '$\\tfrac{g(3) - g(2)}{1} = 2.25$'],
        ['Con h más pequeño el triangulito casi desaparece: con h = 0.2 el cociente ya es 2.05.', { h: 0.2 }, '$\\tfrac{g(2.2) - g(2)}{0.2} = 2.05$'],
        ['Cuando h → 0 el cociente es la altura: g′(x) = f(x). Es la primera parte del teorema fundamental.', { h: 0.05 }, '$\\dfrac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$'],
        ['Pide que f sea continua. Así, la función área es una primitiva de f: derivarla devuelve f.', { rect: 0 }],
      ], 'Si $f$ es continua, $g(x) = \\int_a^x f(t)\\,dt$ cumple $g\'(x) = f(x)$.'),
      xpHaz('dibujo', 'Arriba $f$; abajo $g(x) = \\int_0^x f(t)\\,dt$ con su tangente en $c$. Mueve **c** hasta donde la pendiente de $g$ es **1**.', {
        dib: tang, v: { c: 5 }, metas: { c: 2 }, alto: 246,
        manijas: [{ k: 'c', min: 0, max: 6, paso: 0.5, rot: () => 'c', en: v => [PH3f.X(v.c), PH3f.Y(0)], de: x => PH3f.xi(x) }],
        lee: v => `$g'(${v.c}) = f(${v.c}) = ${tx(h3(v.c))}$`,
        dice: v => (v.c === 2 ? 'Eso: la altura de f en c es 1, y esa es la pendiente de g.' : `En c = ${nm(v.c)} la tangente sube ${nm(h3(v.c))} por cada 1.`) },
        'La pendiente de $g$ en $c$ es $f(c) = 3 - c$, que vale 1 en $c = 2$.')],
    ['Límites que se mueven',
      xpMira('dibujo', 'Si el final del área no es $x$ sino algo que depende de $x$, corre a **otro ritmo**.', { dib: mueve, v: { x: 1, dos: 0, form: 0 }, alto: 230 }, [
        ['Ahora el área termina en u = x², no en x. Con x = 1 termina en 1.', { x: 1 }],
        ['Con x = 2 termina en 4: el final del área corre más rápido que x.', { x: 2 }, '$u = x^2,\\quad u\' = 2x$'],
        ['No basta con f(x²): se multiplica por lo rápido que corre el final, u′ = 2x. Es la cadena.', { form: 1 }, '$\\tfrac{d}{dx}\\int_0^{x^2} f(t)\\,dt = f(x^2) \\cdot 2x$'],
        ['Si también se mueve el límite de abajo, por ahí sale área: lo que entra arriba menos lo que sale abajo.', { x: 1.5, dos: 1 }, '$\\tfrac{d}{dx}\\int_{v}^{u} f = f(u)\\,u\' - f(v)\\,v\'$'],
        ['Con x = 2: entra f(4)·4 = 12 y sale f(2)·1 = 2. El área crece a ritmo 10.', { x: 2 }, '$3 \\cdot 4 - 2 \\cdot 1 = 10$'],
      ], 'Con límite de arriba $u(x)$: $\\tfrac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = f(u(x))\\,u\'(x)$.'),
      xpHaz('dibujo', 'Sea $h(x) = \\int_1^{2x} f(t)\\,dt$, con la $f$ del dibujo. Elige $h\'(1)$.', {
        dib: (v, K) => ejes(K, PH4) + area(K, PH4, f4, 1, 2) + curva(K, PH4, f4) + K.t(PH4.X(2), PH4.Y(f4(2)) - 10, 'f(2) = 2', 's ta') + K.t(8, 14, 'en x = 1 el área va de 1 a 2x = 2', 's tm', 'start'),
        v: { d: 0 }, metas: { d: 4 }, alto: 200,
        manijas: [{ k: 'd', min: 0, max: 8, paso: 1, et: 'tu valor de h′(1)' }],
        lee: v => `Tu valor: $h'(1) = ${v.d}$`,
        dice: v => (v.d === 4 ? 'Eso: f(2) por 2, lo rápido que corre 2x.' : v.d === 2 ? 'Ese es f(2); falta multiplicar por la derivada de 2x.' : 'Evalúa f en el límite de arriba y multiplica por su derivada.') },
        '$h\'(x) = f(2x) \\cdot 2$, así que $h\'(1) = f(2) \\cdot 2 = 4$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una represa recibe un caudal neto $r(t)$: positivo al principio y negativo después. Arrastra **t** a la hora en que la represa tiene **más agua**.', {
        dib: represa, v: { t: 1 }, metas: { t: 5 }, alto: 214,
        manijas: [{ k: 't', min: 0, max: 8, paso: 0.5, rot: () => 't', en: v => [P5.X(v.t), P5.Y(0)], de: x => P5.xi(x) }],
        lee: v => `$V(${v.t}) - V(0) = \\int_0^{${v.t}} r(s)\\,ds = ${tx(integ(R5, 0, v.t))}$`,
        dice: v => (v.t === 5 ? 'Ahí el caudal llega a cero: deja de entrar agua y empieza a salir.' : v.t === 2 ? 'Ahí entra agua más rápido, pero sigue entrando hasta que r llega a cero.' : r5(v.t) > 0 ? 'Todavía entra agua: la represa sigue llenándose.' : 'Ya sale agua: la represa viene bajando.') },
        'El agua acumulada es una función área: es máxima donde el caudal pasa de positivo a negativo, en $t = 5$.')],
  ], 'La función área acumula: sube con $f > 0$, su cumbre está donde $f$ cambia de signo, $g\' = f$ y, con límites móviles, entra la cadena.');
}
;
//#archivo js/explora-int-8.js
// Cálculo Integral · explicación de int-8 «Evaluar con primitivas y cambio neto» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: el área bajo f es lo que sube una primitiva; antes de usar la regla se mira la continuidad; |f| se parte en
// sus raíces; y la integral de una razón de cambio es el cambio neto. Los ejemplos no son los de los ejercicios.
{
  // El kit INTK (js/games/int-kit.js) se carga antes en la app; si no está (pruebas de las escenas), una copia mínima.
  const IK = typeof INTK !== 'undefined' ? INTK : (() => {
    const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
    const plano = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
    const marcas = (a, b, d) => { const l = []; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(Math.round(v * 100) / 100); return l; };
    const ejes = (K, P, o = {}) => {
      const { dx = 1, dy = 1, etx = 'x', ety = 'y' } = o, ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
      let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
      for (const v of marcas(P.x0, P.x1, dx)) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, num(v), 's tm');
      for (const v of marcas(P.y0, P.y1, dy)) if (Math.abs(v - oy) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
      if (etx) h += K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start');
      if (ety) h += K.t(P.X(ox) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
      return h;
    };
    const curva = (K, P, f, cls = 'la gr', a = P.x0, b = P.x1) => {
      const out = []; let cur = [];
      for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120, y = f(x); if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]); else { if (cur.length > 1) out.push(cur); cur = []; } }
      if (cur.length > 1) out.push(cur);
      return out.map(t => K.pl(t, cls)).join('');
    };
    const rc = (P, y) => Math.min(P.y1, Math.max(P.y0, y));
    const area = (K, P, f, a, b, cls = 'fa', g = () => 0) => {
      if (!(b > a)) return '';
      const up = [], dn = [];
      for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; up.push([P.X(x), P.Y(rc(P, f(x)))]); dn.push([P.X(x), P.Y(rc(P, g(x)))]); }
      return K.p([...up, ...dn.reverse()], cls);
    };
    return { plano, ejes, curva, area, num };
  })();
  const N = (v, d) => IK.num(v, d);
  // Los planos se arman al dibujar (INTK carga con los juegos).
  const pl = (B, c) => { let P = null; return () => P || (P = IK.plano(B, c)); };
  const tn = v => String(Math.round(v * 100) / 100);   // número para TeX
  const fa = x => x * x, Fa = x => x ** 3 / 3;

  // 1 · el área bajo f = x² es lo que sube F = x³/3 (o F + C)
  const P1 = pl({ x0: 0, x1: 3, y0: 0, y1: 10 }, { x: 26, y: 34, w: 124, h: 150 });
  const P1F = pl({ x0: 0, x1: 3, y0: 0, y1: 12 }, { x: 196, y: 34, w: 124, h: 150 });
  const sube = (v, K) => {
    const G = x => Fa(x) + v.C, b = v.b;
    return IK.ejes(K, P1(), { dx: 1, dy: 2, ety: '' }) + IK.area(K, P1(), fa, 0, b, 'fa') + IK.curva(K, P1(), fa, 'la gr') + K.t(26, 20, 'f(x) = x²', 's ta', 'start')
      + K.f(b, K.t(88, 214, `área = ${N(Fa(b), 2)}`, 's ta'))
      + IK.ejes(K, P1F(), { dx: 1, dy: 3, ety: '' }) + IK.curva(K, P1F(), G, 'lg gr') + K.t(196, 20, `F(x) = x³/3${v.C > 0.5 ? ' + 2' : ''}`, 's tg', 'start')
      + K.c(P1F().X(0), P1F().Y(G(0)), 4, 'fk') + K.c(P1F().X(b), P1F().Y(G(b)), 4, 'fk')
      + K.f(v.bar, K.l(P1F().X(0), P1F().Y(G(0)), P1F().X(3) + 8, P1F().Y(G(0)), 'lm d') + K.r(P1F().X(3) - 6, P1F().Y(G(b)), 12, P1F().Y(G(0)) - P1F().Y(G(b)), 'fg', 2)
        + K.t(258, 214, `sube ${N(Fa(b), 2)}`, 's tg'));
  };
  // Tu turno: f = 2x, F = x², área de 1 a b
  const P1b = pl({ x0: 0, x1: 5, y0: 0, y1: 10 }, { x: 34, y: 30, w: 280, h: 140 });
  const turno1 = (v, K) => IK.ejes(K, P1b(), { dx: 1, dy: 2, ety: '' }) + IK.area(K, P1b(), x => 2 * x, 1, v.b, 'fa') + IK.curva(K, P1b(), x => 2 * x, 'la gr')
    + K.t(34, 18, 'f(x) = 2x,  F(x) = x²', 's ta', 'start') + K.t(320, 18, `F(${v.b}) − F(1) = ${v.b * v.b - 1}`, `s ${v.b === 3 ? 'to' : 'tm'}`, 'end');

  // 2 · la trampa de 1/x² en [−1, 1]
  const P2 = pl({ x0: -2, x1: 2, y0: 0, y1: 5 }, { x: 34, y: 30, w: 276, h: 150 });
  const inv = x => 1 / (x * x);
  const trampa = (v, K) => IK.ejes(K, P2(), { dx: 1, dy: 1, ety: '' }) + K.f(v.area, IK.area(K, P2(), inv, -1, -0.02, 'fa') + IK.area(K, P2(), inv, 0.02, 1, 'fa'))
    + IK.curva(K, P2(), inv, 'la gr', -2, -0.01) + IK.curva(K, P2(), inv, 'la gr', 0.01, 2) + K.t(34, 18, 'f(x) = 1/x²,  F(x) = −1/x', 's ta', 'start')
    + K.f(v.cuenta, K.t(172, 214, 'F(1) − F(−1) = −2: ¡negativo!', 's tf'))
    + K.f(v.mal, K.l(P2().X(0), P2().Y(0), P2().X(0), P2().Y(5), 'lf gr d') + K.t(P2().X(0) + 8, 44, 'x = 0: f no existe', 's tf', 'start'));
  // Tu turno: ventana [a, a + 1] con f = 1/(x − 2)²
  const P2b = pl({ x0: -1, x1: 5, y0: 0, y1: 4 }, { x: 34, y: 30, w: 276, h: 130 });
  const g2 = x => 1 / (x - 2) ** 2;
  const turno2 = (v, K) => {
    const a = v.a, toca = a <= 2 && a + 1 >= 2;
    return IK.ejes(K, P2b(), { dx: 1, dy: 1, ety: '' }) + K.r(P2b().X(a), P2b().Y(4), P2b().X(a + 1) - P2b().X(a), P2b().Y(0) - P2b().Y(4), toca ? 'ff' : 'fo', 0)
      + IK.curva(K, P2b(), g2, 'la gr', -1, 1.99) + IK.curva(K, P2b(), g2, 'la gr', 2.01, 5) + K.l(P2b().X(2), P2b().Y(0), P2b().X(2), P2b().Y(4), 'lm d')
      + K.t(34, 18, 'f(x) = 1/(x − 2)²', 's ta', 'start') + K.t(320, 18, `ventana [${a}, ${a + 1}]`, 's tm', 'end');
  };

  // 3 · |2 − x| en [0, 4]: lo de abajo se refleja
  const P3 = pl({ x0: 0, x1: 4, y0: -2.5, y1: 2.5 }, { x: 34, y: 30, w: 276, h: 160 });
  const h3 = x => 2 - x;
  const absol = (v, K) => IK.ejes(K, P3(), { dx: 1, dy: 1, ety: '' }) + K.f(v.pos, IK.area(K, P3(), h3, 0, 2, 'fa'))
    + K.f(v.neg * (1 - v.abs), IK.area(K, P3(), h3, 2, 4, 'ff')) + K.f(v.abs, IK.area(K, P3(), x => x - 2, 2, 4, 'fa') + IK.curva(K, P3(), x => x - 2, 'lg gr d', 2, 4))
    + IK.curva(K, P3(), h3, 'la gr') + K.t(34, 18, 'f(x) = 2 − x', 's ta', 'start')
    + K.f(v.cut, K.l(P3().X(2), P3().Y(-2.5), P3().X(2), P3().Y(2.5), 'lo d') + K.t(P3().X(1), P3().Y(0) + 18, '2', 's to') + K.t(P3().X(3), P3().Y(0) - 8, '2', 's to'));
  // Tu turno: |x² − 1| en [0, 2] con un corte c
  const P3b = pl({ x0: 0, x1: 2, y0: -1.5, y1: 3.5 }, { x: 34, y: 30, w: 276, h: 140 });
  const g3 = x => x * x - 1, G3 = x => x ** 3 / 3 - x;
  const piezas = c => [Math.abs(G3(c) - G3(0)), Math.abs(G3(2) - G3(c))];
  const turno3 = (v, K) => IK.ejes(K, P3b(), { dx: 0.5, dy: 1, ety: '' }) + IK.area(K, P3b(), x => Math.max(0, g3(x)), 0, 2, 'fa') + IK.area(K, P3b(), x => Math.min(0, g3(x)), 0, 2, 'ff')
    + IK.curva(K, P3b(), g3, 'la gr') + K.t(34, 18, 'f(x) = x² − 1', 's ta', 'start') + K.l(P3b().X(v.c), P3b().Y(3.5), P3b().X(v.c), 196, 'lm d');

  // 4 · cambio neto: v(t) = 3 − t, ida y vuelta
  const P4 = pl({ x0: 0, x1: 6, y0: -3.5, y1: 3.5 }, { x: 34, y: 30, w: 276, h: 100 });
  const v4 = t => 3 - t, s4 = t => 3 * t - t * t / 2;
  const tX4 = s => 34 + s / 6 * 276;
  const neto = (v, K) => {
    const t = v.t;
    let h = K.f(v.ej, K.t(170, 18, 'tanque · población · costo · masa', 's tm')) + IK.ejes(K, P4(), { dx: 1, dy: 1, ety: '', etx: 't' })
      + IK.area(K, P4(), x => Math.max(0, v4(x)), 0, Math.min(t, 3), 'fa') + (t > 3 ? IK.area(K, P4(), x => Math.min(0, v4(x)), 3, t, 'ff') : '')
      + IK.curva(K, P4(), v4, 'la gr') + K.t(34, 150, 'v(t) = 3 − t', 's ta', 'start');
    h += K.l(34, 186, 310, 186, 'lm');
    for (let s = 0; s <= 6; s++) h += K.l(tX4(s), 183, tX4(s), 189, 'lm') + K.t(tX4(s), 204, String(s), 's tm');
    h += K.r(tX4(s4(t)) - 10, 164, 20, 12, 'fg', 3);
    return h + K.f(v.odo, K.t(170, 226, 'desplazamiento 0 · odómetro 9 m', 's to'));
  };
  // Tu turno: v(t) = 2t − 2 en [0, 3]
  const P4b = pl({ x0: 0, x1: 3, y0: -2.5, y1: 4.5 }, { x: 34, y: 30, w: 276, h: 130 });
  const turno4 = (v, K) => IK.ejes(K, P4b(), { dx: 1, dy: 1, ety: '', etx: 't' }) + IK.area(K, P4b(), t => Math.min(0, 2 * t - 2), 0, 1, 'ff') + IK.area(K, P4b(), t => Math.max(0, 2 * t - 2), 1, 3, 'fa')
    + IK.curva(K, P4b(), t => 2 * t - 2, 'la gr') + K.t(34, 18, 'v(t) = 2t − 2 (m/s)', 's ta', 'start') + K.t(320, 18, `odómetro: ${v.d} m`, 's tg', 'end');

  // Problema: un tanque con caudal r(t) = 8 − 2t
  const P5 = pl({ x0: 0, x1: 6, y0: -5, y1: 9 }, { x: 30, y: 30, w: 170, h: 180 });
  const yT = V => 210 - V / 60 * 180;
  const tanque = (v, K) => {
    let h = IK.ejes(K, P5(), { dx: 1, dy: 2, ety: '', etx: 't' }) + IK.area(K, P5(), t => Math.max(0, 8 - 2 * t), 0, 4, 'fa') + IK.area(K, P5(), t => Math.min(0, 8 - 2 * t), 4, 6, 'ff')
      + IK.curva(K, P5(), t => 8 - 2 * t, 'la gr') + K.t(30, 18, 'r(t) = 8 − 2t (L/min)', 's ta', 'start');
    h += K.r(250, 30, 50, 180, 'fc', 4) + K.r(250, yT(v.V), 50, 210 - yT(v.V), 'fa', 4) + K.l(244, yT(30), 306, yT(30), 'lm d') + K.t(240, yT(30) + 4, '30', 's tm', 'end');
    for (let V = 0; V <= 60; V += 10) h += K.l(300, yT(V), 306, yT(V), 'lm');
    return h + K.t(275, 228, `${v.V} L`, 's tg');
  };

  xpLec('int-8', [
    ['Lo que sube la primitiva',
      xpMira('dibujo', 'Un atajo para las áreas: **una primitiva** ya trae la suma hecha.', { dib: sube, v: { b: 0, bar: 0, C: 0 }, alto: 226 }, [
        ['Sumar rectángulos para un área es largo. Hay un atajo: una primitiva de f.', {}],
        ['Mientras el área bajo f = x² se acumula de 0 a 3, la primitiva F = x³/3 va subiendo.', { b: 3 }],
        ['Lo que sube F en ese tramo es justo el área: F(3) − F(0) = 9.', { bar: 1 }, '$\\int_0^3 x^2\\,dx = F(3) - F(0) = 9 - 0 = 9$'],
        ['Con F + 2 toda la gráfica sube 2, pero lo que sube entre 0 y 3 no cambia.', { C: 2 }, '$(9 + 2) - (0 + 2) = 9$'],
        ['Por eso sirve cualquier primitiva y la C no se escribe. Se anota con una barra y los extremos.', { C: 0 }, '$\\int_a^b f(x)\\,dx = F(x)\\Big|_a^b = F(b) - F(a)$'],
      ], 'El área bajo $f$ de $a$ a $b$ es lo que sube una primitiva: $\\int_a^b f = F(b) - F(a)$, sin $+C$.'),
      xpHaz('dibujo', 'Con $f(x) = 2x$ y su primitiva $F(x) = x^2$, arrastra $b$ para que el área bajo $f$ entre 1 y $b$ valga **8**.', { dib: turno1, v: { b: 1 }, alto: 200,
        manijas: [{ k: 'b', min: 1, max: 5, paso: 1, en: v => [P1b().X(v.b), P1b().Y(0)], de: x => P1b().x(x) }],
        cumple: v => v.b === 3, sol: { b: 3 }, lee: v => `$F(${v.b}) - F(1) = ${v.b * v.b} - 1 = ${v.b * v.b - 1}$`,
        dice: v => (v.b === 3 ? 'Justo: F sube 8 entre 1 y 3, y esa es el área.' : `F sube ${v.b * v.b - 1} entre 1 y ${v.b}; tiene que subir 8.`) },
        'Con $b = 3$: $F(3) - F(1) = 9 - 1 = 8$.')],
    ['Antes de evaluar: ¿es continua?',
      xpMira('dibujo', 'La regla tiene una condición, y saltársela da **resultados imposibles**.', { dib: trampa, v: { area: 0, cuenta: 0, mal: 0 }, alto: 226 }, [
        ['Calculemos la integral de 1/x² entre −1 y 1. Una primitiva es F(x) = −1/x.', { area: 1 }, '$F(x) = -\\tfrac{1}{x}$'],
        ['La regla diría F(1) − F(−1) = −1 − 1 = −2.', { cuenta: 1 }, '$F(1) - F(-1) = -1 - 1 = -2$'],
        ['Pero f es positiva en todas partes: el área no puede ser negativa.', {}],
        ['El problema está en x = 0: ahí f no está definida y crece sin límite.', { mal: 1 }],
        ['La regla solo vale si f es continua en todo [a, b]. Primero se busca dónde podría fallar.', {}, '$f$ continua en $[a, b] \\;\\Rightarrow\\; \\int_a^b f = F(b) - F(a)$'],
      ], 'Antes de usar $F(b) - F(a)$, se revisa que $f$ sea continua en todo $[a, b]$: una asíntota adentro lo arruina.'),
      xpHaz('dibujo', 'Con $f(x) = \\tfrac{1}{(x - 2)^2}$, mueve la ventana $[a, a + 1]$ para que la regla valga y la ventana quede a la **derecha** de la asíntota.', { dib: turno2, v: { a: 1 }, alto: 226,
        manijas: [{ k: 'a', min: -1, max: 4, paso: 1, et: 'a: dónde empieza la ventana' }],
        cumple: v => v.a >= 3, sol: { a: 3 }, lee: v => `Ventana $[${v.a}, ${v.a + 1}]$`,
        dice: v => (v.a <= 2 && v.a + 1 >= 2 ? 'La ventana toca x = 2: ahí f no es continua.' : v.a < 2 ? 'La regla vale, pero quedó a la izquierda de la asíntota.' : 'Vale: f es continua en toda la ventana.') },
        'Desde $a = 3$ la ventana no toca $x = 2$ y $f$ es continua en ella.')],
    ['Integrar |f|: partir en las raíces',
      xpMira('dibujo', 'La integral resta lo que está bajo el eje. A veces queremos **todo** el área.', { dib: absol, v: { pos: 0, neg: 0, abs: 0, cut: 0 }, alto: 226 }, [
        ['f(x) = 2 − x es positiva hasta x = 2 y negativa después.', { pos: 1 }],
        ['Su integral de 0 a 4 da 0: el triángulo de arriba y el de abajo se cancelan.', { neg: 1 }, '$\\int_0^4 (2 - x)\\,dx = (8 - 8) - 0 = 0$'],
        ['Pero el área no es cero. Con |f| lo de abajo se refleja hacia arriba.', { abs: 1 }],
        ['Se parte en la raíz x = 2: cada trozo tiene un solo signo y vale 2 en valor absoluto.', { cut: 1 }, '$\\int_0^2 (2 - x)\\,dx = 2,\\quad \\int_2^4 (2 - x)\\,dx = -2$'],
        ['Se suman los valores absolutos: la integral de |f| es 2 + 2 = 4.', {}, '$\\int_0^4 |2 - x|\\,dx = 2 + 2 = 4$'],
      ], 'Para $\\int |f|$ se parte donde $f$ cambia de signo y se suma el valor absoluto de cada trozo.'),
      xpHaz('dibujo', 'Para $\\int_0^2 |x^2 - 1|\\,dx$, arrastra el corte $c$ hasta donde hay que partir.', { dib: turno3, v: { c: 0 }, alto: 210,
        manijas: [{ k: 'c', min: 0, max: 2, paso: 0.25, en: v => [P3b().X(v.c), 196], de: x => P3b().x(x) }],
        cumple: v => v.c === 1, sol: { c: 1 }, lee: v => { const [u, w] = piezas(v.c); return `$${tn(u)} + ${tn(w)} = ${tn(u + w)}$`; },
        dice: v => (v.c === 1 ? 'Ahí f cruza el eje: cada trozo tiene un solo signo.' : 'Algún trozo mezcla área de arriba y de abajo: se cancelan.') },
        'Se parte en $x = 1$: $\\tfrac{2}{3} + \\tfrac{4}{3} = 2$.')],
    ['Cambio neto: desplazamiento y distancia',
      xpMira('dibujo', 'Integrar una razón de cambio da **cuánto cambió** algo en total.', { dib: neto, v: { ej: 0, t: 0, odo: 0 }, alto: 236 }, [
        ['Si Q′ es la rapidez con que cambia algo, su integral es el cambio total.', {}, "$\\int_a^b Q'(t)\\,dt = Q(b) - Q(a)$"],
        ['Sirve para el agua de un tanque, una población, un costo o la masa de una varilla.', { ej: 1 }],
        ['Con velocidad v(t) = 3 − t, el móvil avanza mientras v es positiva.', { t: 3 }],
        ['Desde t = 3 la velocidad es negativa: retrocede, y en t = 6 está otra vez en la salida.', { t: 6 }],
        ['El desplazamiento es ∫ v = 0, pero el odómetro marcó 4.5 + 4.5 = 9 metros.', { odo: 1 }, '$\\int_0^6 v\\,dt = 0, \\quad \\int_0^6 |v|\\,dt = 9$'],
      ], 'El cambio neto es $\\int Q\'$. Con la velocidad: $\\int v$ es el desplazamiento y $\\int |v|$ la distancia recorrida.'),
      xpHaz('dibujo', 'Un corredor va con $v(t) = 2t - 2$ m/s de $t = 0$ a $t = 3$. Ajusta los **metros que marca el odómetro**.', { dib: turno4, v: { d: 0 }, alto: 226,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, et: 'odómetro (m)' }],
        cumple: v => v.d === 5, sol: { d: 5 }, lee: v => `Odómetro: $${v.d}$ m`,
        dice: v => (v.d === 5 ? 'Justo: 1 m hacia atrás y 4 m hacia adelante.' : v.d === 3 ? 'Eso es el desplazamiento: primero retrocedió.' : 'Suma cada trozo de área en positivo.') },
        'Retrocede $\\int_0^1 |2t - 2|\\,dt = 1$ m y avanza $\\int_1^3 (2t - 2)\\,dt = 4$ m: el odómetro marca 5 m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tanque con 30 L recibe agua a razón de $r(t) = 8 - 2t$ L/min (negativo: sale agua). Arrastra el nivel a los **litros que hay a los 6 minutos**.', { dib: tanque, v: { V: 30 }, alto: 236,
        manijas: [{ k: 'V', min: 0, max: 60, paso: 1, en: v => [275, yT(v.V)], de: (x, y) => (210 - y) / 180 * 60 }],
        cumple: v => v.V === 42, sol: { V: 42 }, lee: v => `Nivel: $${v.V}$ L, un cambio de $${v.V - 30}$ L`,
        dice: v => (v.V === 42 ? 'Cuadra: 30 L más un cambio neto de 12 L.' : v.V === 46 ? 'Ese es el nivel a los 4 minutos; después sale agua.' : v.V === 50 ? 'Contaste el agua que sale como si entrara: ese trozo resta.' : v.V === 12 ? 'Ese es solo el cambio; el tanque empezó con 30 L.' : 'Todavía no: suma a los 30 L el área con signo.') },
        '$\\int_0^6 (8 - 2t)\\,dt = 48 - 36 = 12$, así que hay $30 + 12 = 42$ L.')],
  ], 'Se evalúa con una primitiva, $F(b) - F(a)$, si $f$ es continua; y la integral de una razón de cambio es el cambio neto.');
}
;
//#archivo js/explora-int-9.js
// Cálculo Integral · explicación de int-9 «Sustitución y simetría» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: la sustitución es la regla de la cadena leída al revés, las constantes se acomodan, los límites viajan con
// la u y la simetría ahorra cuentas. Los ejemplos no son los de los ejercicios.
{
  // El kit INTK (js/games/int-kit.js) se carga antes en la app; si no está (pruebas de las escenas), una copia mínima.
  const IK = typeof INTK !== 'undefined' ? INTK : (() => {
    const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
    const plano = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, caja: c, ux, uy, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
    const marcas = (a, b, d) => { const l = []; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(Math.round(v * 100) / 100); return l; };
    const ejes = (K, P, o = {}) => {
      const { dx = 1, dy = 1, etx = 'x', ety = 'y', rejilla = false } = o, ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
      let h = '';
      if (rejilla) { for (const v of marcas(P.x0, P.x1, dx)) h += K.l(P.X(v), P.Y(P.y0), P.X(v), P.Y(P.y1), 'ls'); for (const v of marcas(P.y0, P.y1, dy)) h += K.l(P.X(P.x0), P.Y(v), P.X(P.x1), P.Y(v), 'ls'); }
      h += K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
      for (const v of marcas(P.x0, P.x1, dx)) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, num(v), 's tm');
      for (const v of marcas(P.y0, P.y1, dy)) if (Math.abs(v - oy) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
      if (etx) h += K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start');
      if (ety) h += K.t(P.X(ox) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
      return h;
    };
    const curva = (K, P, f, cls = 'la gr', a = P.x0, b = P.x1) => {
      const out = []; let cur = [];
      for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120, y = f(x); if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]); else { if (cur.length > 1) out.push(cur); cur = []; } }
      if (cur.length > 1) out.push(cur);
      return out.map(t => K.pl(t, cls)).join('');
    };
    const area = (K, P, f, a, b, cls = 'fa') => {
      if (!(b > a)) return '';
      const r = y => Math.min(P.y1, Math.max(P.y0, y)), up = [], dn = [];
      for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; up.push([P.X(x), P.Y(r(f(x)))]); dn.push([P.X(x), P.Y(r(0))]); }
      return K.p([...up, ...dn.reverse()], cls);
    };
    return { num, plano, ejes, curva, area };
  })();
  const N = IK.num;

  // 1 · la cadena al revés: e^(x²) y su derivada 2x·e^(x²)
  const P1 = IK.plano({ x0: 0, x1: 1.3, y0: 0, y1: 15 }, { x: 30, y: 30, w: 180, h: 150 });
  const cadena = (v, K) => IK.ejes(K, P1, { dx: 0.5, dy: 5 })
    + K.f(v.F, IK.curva(K, P1, x => Math.exp(x * x), 'la gr') + K.t(40, 62, 'F = e^(x²)', 's ta', 'start'))
    + K.f(v.f, IK.curva(K, P1, x => 2 * x * Math.exp(x * x), 'lg gr') + K.t(40, 44, 'F′ = 2x·e^(x²)', 's tg', 'start'))
    + K.f(v.u, K.t(332, 60, 'u = x²', 'ta', 'end')) + K.f(v.u - 1, K.t(332, 84, 'du = 2x dx', 'ta', 'end'))
    + K.f(v.c, K.t(332, 116, '∫ eᵘ du', 'to', 'end') + K.t(332, 140, '= eᵘ + C', 'to', 'end') + K.t(332, 164, '= e^(x²) + C', 'to', 'end'));
  const CAND = ['4x³', 'x⁴', 'cos x⁴', 'x'], CT = ['4x^3', 'x^4', '\\cos x^4', 'x'], DT = ['12x^2\\,dx', '4x^3\\,dx', '-4x^3\\operatorname{sen}(x^4)\\,dx', 'dx'];
  const DU = ['du = 12x² dx', 'du = 4x³ dx', 'du = −4x³·sen(x⁴) dx', 'du = dx'];
  const eligeU = (v, K) => K.t(170, 30, '∫ 4x³·cos(x⁴) dx', 'ta') + K.t(170, 62, `u = ${CAND[v.k]}`, '') + K.t(170, 88, DU[v.k], 's tm')
    + K.t(170, 114, v.k === 1 ? 'queda ∫ cos u du' : 'ese du no está en la integral', `s ${v.k === 1 ? 'to' : 'tf'}`);

  // 2 · ajustar la constante: x·cos(x²) contra c·sen(x²) y su derivada
  const P2 = IK.plano({ x0: 0, x1: 1.7, y0: -3, y1: 3 }, { x: 30, y: 28, w: 290, h: 150 });
  const ajusta = (v, K) => IK.ejes(K, P2, { dx: 0.5, dy: 1 }) + IK.curva(K, P2, x => x * Math.cos(x * x), 'lg gr')
    + K.t(36, 44, 'f = x·cos(x²)', 's tg', 'start') + K.f(v.d, IK.curva(K, P2, x => v.c * 2 * x * Math.cos(x * x), 'lf gr d')
      + K.t(36, 60, `derivada de ${N(v.c)}·sen(x²)`, 's tf', 'start'))
    + K.f(v.l, K.t(170, 206, '∫ e^(3x) dx = (1/3)·e^(3x) + C', 'ta'));
  const CS = ['1/3', '1/5', '1/15', '3', '5', '15'];
  const lineal = (v, K) => K.t(170, 30, '∫ (3x − 2)⁴ dx = c·(3x − 2)⁵ + C', 'ta') + K.t(170, 62, `c = ${CS[v.k]}`, '')
    + K.t(170, 90, `al derivar: ${CS[v.k]} · 5 · 3 · (3x − 2)⁴`, 's tm');

  // 3 · los límites viajan con la u: 3x²(x³ − 1) de 1 a 2 es u de 0 a 7
  const X3 = IK.plano({ x0: 0, x1: 2.2, y0: 0, y1: 90 }, { x: 34, y: 28, w: 290, h: 72 });
  const U3 = IK.plano({ x0: 0, x1: 8, y0: 0, y1: 8 }, { x: 34, y: 140, w: 290, h: 72 });
  const viaja = (v, K) => IK.ejes(K, X3, { dx: 0.5, dy: 40 }) + K.f(v.a, IK.area(K, X3, x => 3 * x * x * (x ** 3 - 1), 1, 2, 'fg'))
    + IK.curva(K, X3, x => 3 * x * x * (x ** 3 - 1), 'lg gr', 1, 2.2) + K.t(8, 16, 'en x: ∫ de 1 a 2 de 3x²(x³ − 1) dx', 's tg', 'start')
    + IK.ejes(K, U3, { dx: 1, dy: 4, etx: 'u' }) + K.f(v.b, IK.area(K, U3, u => u, 0, 7, 'fa')) + K.f(v.t, IK.area(K, U3, u => u, 1, 2, 'ff'))
    + IK.curva(K, U3, u => u, 'la gr') + K.t(8, 130, 'en u: ∫ u du', 's ta', 'start')
    + K.f(v.l, K.l(X3.X(1), X3.Y(0) + 4, U3.X(0), U3.Y(8), 'lf d') + K.l(X3.X(2), X3.Y(0) + 4, U3.X(7), U3.Y(8), 'lf d')
      + K.t(170, 244, 'x = 1 → u = 0      x = 2 → u = 7', 's tf'))
    + K.f(v.n, K.t(332, 52, 'área 24.5', 's to', 'end') + K.t(332, 164, 'área 24.5', 's to', 'end'))
    + K.f(v.t, K.t(332, 130, 'con 1 y 2: otra región', 's tf', 'end'));
  const XH = IK.plano({ x0: 0, x1: 3.2, y0: 0, y1: 1.2 }, { x: 34, y: 28, w: 290, h: 72 });
  const UH = IK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.1 }, { x: 34, y: 140, w: 290, h: 72 });
  const limites = (v, K) => IK.ejes(K, XH, { dx: 1, dy: 1 }) + IK.area(K, XH, x => 2 * x / (x * x + 1), 0, 3, 'fg') + IK.curva(K, XH, x => 2 * x / (x * x + 1), 'lg gr')
    + K.t(8, 16, 'en x: ∫ de 0 a 3 de 2x / (x² + 1) dx', 's tg', 'start')
    + IK.ejes(K, UH, { dx: 1, dy: 1, etx: 'u' }) + (v.ub > v.ua && v.ua > 0 ? IK.area(K, UH, u => 1 / u, v.ua, v.ub, 'fa') : '')
    + IK.curva(K, UH, u => 1 / u, 'la gr', 0.9, 11) + K.t(8, 130, 'en u: ∫ de u₁ a u₂ de 1/u du', 's ta', 'start');

  // 4 · simetría: una par dobla, una impar se cancela
  const P4 = IK.plano({ x0: -2.5, x1: 2.5, y0: -3.5, y1: 4 }, { x: 20, y: 26, w: 300, h: 180 });
  const par = x => x * x / 2 + 1, impar = x => x ** 3 / 3;
  const simetria = (v, K) => IK.ejes(K, P4, { dx: 1, dy: 1 })
    + K.f((1 - v.i) * v.p, K.l(P4.X(0), P4.Y(-3.3), P4.X(0), P4.Y(3.8), 'lo d'))
    + K.f((1 - v.i) * v.L, IK.area(K, P4, par, -2, 0, 'fg') + IK.area(K, P4, par, 0, 2, 'fa') + K.t(P4.X(-1), P4.Y(0.6), 'A', 'tg') + K.t(P4.X(1), P4.Y(0.6), 'A', 'ta')
      + K.t(170, 226, 'de −2 a 2: A + A = 2A', 's to'))
    + K.f(1 - v.i, IK.curva(K, P4, par, 'la gr', -2.4, 2.4) + K.t(8, 16, 'par: f(x) = x²/2 + 1', 's ta', 'start'))
    + K.f(v.i * v.iL, IK.area(K, P4, impar, 0, 2, 'fo') + IK.area(K, P4, impar, -2, 0, 'ff') + K.t(P4.X(1.6), P4.Y(1), '+A', 'to') + K.t(P4.X(-1.6), P4.Y(-1.3), '−A', 'tf')
      + K.t(170, 226, 'de −2 a 2: A − A = 0', 's to'))
    + K.f(v.i, IK.curva(K, P4, impar, 'lf gr', -2.4, 2.4) + K.t(332, 16, 'impar: f(x) = x³/3', 's tf', 'end'));
  const P4b = IK.plano({ x0: -2.5, x1: 2.5, y0: -2, y1: 5 }, { x: 20, y: 26, w: 300, h: 130 });
  const cancela = (v, K) => IK.ejes(K, P4b, { dx: 1, dy: 1 }) + K.r(P4b.X(-2), P4b.Y(2), P4b.X(2) - P4b.X(-2), P4b.Y(0) - P4b.Y(2), 'fn')
    + K.l(P4b.X(-2), P4b.Y(2), P4b.X(2), P4b.Y(2), 'lo d') + IK.curva(K, P4b, x => x ** 3 - 3 * x + 2, 'la gr', -2.2, 2.2)
    + K.t(8, 16, '∫ de −2 a 2 de (x³ − 3x + 2) dx', 's ta', 'start') + K.t(332, 172, `tu valor: ${N(v.k)}`, 'tf', 'end');

  // 5 · problema: un cultivo que crece a razón 8t / (t² + 1)²
  const P5 = IK.plano({ x0: 0, x1: 1.2, y0: 0, y1: 3 }, { x: 30, y: 30, w: 190, h: 120 });
  const BAR = { x: 262, y: 30, w: 40, h: 120 };
  const cultivo = (v, K) => IK.ejes(K, P5, { dx: 0.5, dy: 1, etx: 't' }) + IK.area(K, P5, t => 8 * t / (t * t + 1) ** 2, 0, 1, 'fa')
    + IK.curva(K, P5, t => 8 * t / (t * t + 1) ** 2, 'la gr') + K.t(8, 16, 'crece a razón 8t / (t² + 1)² mil por hora', 's ta', 'start')
    + K.r(BAR.x, BAR.y, BAR.w, BAR.h, 'fc', 4) + K.r(BAR.x + 2, BAR.y + BAR.h - v.k / 6 * BAR.h, BAR.w - 4, v.k / 6 * BAR.h, 'fg', 3)
    + K.t(BAR.x + BAR.w / 2, 170, `${N(v.k)} mil`, 'tg');

  xpLec('int-9', [
    ['La cadena al revés',
      xpMira('dibujo', 'Derivar una función compuesta deja una **huella**: lo de adentro sale multiplicando. Integrar es leer esa huella.', { dib: cadena, v: { F: 0, f: 0, u: 0, c: 0 }, alto: 200 }, [
        ['Al derivar una función compuesta se multiplica: derivada de afuera por derivada de adentro.', { F: 1 }, '$\\tfrac{d}{dx}\\,e^{x^2} = e^{x^2} \\cdot 2x$'],
        ['La curva de abajo es e^(x²); la de arriba, su derivada: el mismo e^(x²) por 2x.', { f: 1 }],
        ['Al revés: si una integral trae 2x · e^(x²), ese 2x es la derivada de lo de adentro.', { u: 1 }],
        ['A lo de adentro se le da nombre: u = x². Entonces du = 2x dx, y los dos pedazos encajan.', { u: 2 }, '$u = x^2,\\quad du = 2x\\,dx$'],
        ['La integral se vuelve ∫ eᵘ du = eᵘ + C. Al devolver la x queda e^(x²) + C.', { c: 1 }, '$\\int 2x\\,e^{x^2}dx = \\int e^u\\,du = e^{x^2} + C$'],
        ['Son tres pasos: nombrar u y su du, integrar en u y devolver la x. Derivar comprueba.', {}],
      ], 'Si la integral trae una función de g(x) por g′(x), se nombra u = g(x), du = g′(x) dx, y se integra en u.'),
      xpHaz('dibujo', 'En $\\int 4x^3\\cos(x^4)\\,dx$, corre la regla hasta la **u** cuyo $du$ aparece completo en la integral.', { dib: eligeU, v: { k: 0 }, metas: { k: 1 }, alto: 180,
        manijas: [{ k: 'k', min: 0, max: 3, paso: 1, et: 'la u que eliges', rot: v => CAND[v.k] }],
        lee: v => `$u = ${CT[v.k]}$, $du = ${DT[v.k]}$`,
        dice: v => (v.k === 1 ? 'Sí: du = 4x³ dx está completo afuera y queda ∫ cos u du.' : 'Con esa u, su du no aparece tal cual en la integral.') },
        'Con $u = x^4$: $\\int \\cos u\\,du = \\operatorname{sen}(x^4) + C$.')],
    ['Ajustar las constantes',
      xpMira('dibujo', 'A veces el $du$ no está **completo**. Si lo que falta es solo un número, se acomoda.', { dib: ajusta, v: { c: 1, d: 0, l: 0 }, alto: 220 }, [
        ['En ∫ x · cos(x²) dx la u natural es x². Pero du = 2x dx, y aquí solo hay x dx.', {}, '$u = x^2,\\quad du = 2x\\,dx$'],
        ['No importa: x dx es la mitad de du. Los números se acomodan; las x, no.', {}, '$x\\,dx = \\tfrac{1}{2}\\,du$'],
        ['Sin el ajuste, sen(x²) no sirve: su derivada, punteada, sale el doble de la curva pedida.', { d: 1 }],
        ['Con la mitad, ½ · sen(x²), la derivada cae justo encima de la curva.', { c: 0.5 }, '$\\int x\\cos(x^2)\\,dx = \\tfrac{1}{2}\\operatorname{sen}(x^2) + C$'],
        ['Con algo lineal adentro pasa lo mismo: u = 3x da du = 3 dx, y se divide entre 3.', { l: 1 }],
        ['Regla corta: la integral de f(ax + b) es F(ax + b) dividida entre a. Se divide, nunca se multiplica.', {}, '$\\int f(ax + b)\\,dx = \\tfrac{1}{a}F(ax + b) + C$'],
      ], 'Si al du le falta un número, se compensa con su inverso; con ax + b adentro, se divide entre a.'),
      xpHaz('dibujo', 'Elige la constante $c$ para que $\\int (3x - 2)^4\\,dx = c\\,(3x - 2)^5 + C$.', { dib: lineal, v: { k: 0 }, metas: { k: 2 }, alto: 170,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'c, el número de adelante', rot: v => CS[v.k] }],
        lee: v => `Al derivar: $${CS[v.k]} \\cdot 5 \\cdot 3\\,(3x - 2)^4$`,
        dice: v => (v.k === 2 ? 'Justo: 1/15 · 5 · 3 = 1, y la derivada es (3x − 2)⁴.' : 'Al derivar salen un 5 y un 3; c tiene que cancelar los dos.') },
        '$c = \\tfrac{1}{15}$: el 5 del exponente y el 3 de adentro se dividen.')],
    ['Los límites viajan con la u',
      xpMira('dibujo', 'En una integral **definida** también cambian los extremos: la misma área se mide en otra variable.', { dib: viaja, v: { a: 0, l: 0, b: 0, n: 0, t: 0 }, alto: 250 }, [
        ['En la integral de 1 a 2 de 3x²(x³ − 1) dx se toma u = x³ − 1.', {}, '$u = x^3 - 1,\\quad du = 3x^2\\,dx$'],
        ['Arriba está el área en x, de 1 a 2. Abajo se va a medir lo mismo en u.', { a: 1 }],
        ['Cuando x = 1, u = 0; cuando x = 2, u = 7. Los extremos viajan con la u.', { l: 1 }, '$u(1) = 0,\\quad u(2) = 7$'],
        ['Abajo queda el área bajo u, de 0 a 7: un triángulo de 7 por 7 entre 2.', { b: 1 }, '$\\int_0^7 u\\,du = \\tfrac{49}{2}$'],
        ['Las dos áreas valen 24.5: las franjas se estiran o se encogen, pero el área no cambia.', { n: 1 }],
        ['Error típico: dejar 1 y 2 como límites de u. Eso mide otra región, más pequeña.', { t: 1 }],
      ], 'Con u = g(x), la integral de a a b en x es la integral de g(a) a g(b) en u: los extremos cambian con la variable.'),
      xpHaz('dibujo', 'Para $\\int_0^3 \\tfrac{2x}{x^2 + 1}\\,dx$ con $u = x^2 + 1$, arrastra **u₁** y **u₂** a los límites nuevos.', { dib: limites, v: { ua: 0, ub: 3 }, metas: { ua: 1, ub: 10 }, alto: 250,
        manijas: [
          { k: 'ua', min: 0, max: 11, paso: 1, rot: () => 'u₁', en: v => [UH.X(v.ua), UH.Y(0)], de: x => UH.x(x) },
          { k: 'ub', min: 0, max: 11, paso: 1, rot: () => 'u₂', en: v => [UH.X(v.ub), UH.Y(0)], de: x => UH.x(x) }],
        lee: v => `$\\int_{${v.ua}}^{${v.ub}} \\tfrac{1}{u}\\,du$`,
        dice: v => (v.ua === 1 && v.ub === 10 ? 'Así es: x = 0 da u = 1 y x = 3 da u = 10.' : 'Pasa cada límite de x por la fórmula u = x² + 1.') },
        '$\\int_1^{10} \\tfrac{du}{u} = \\ln 10 \\approx 2.30$.')],
    ['Pares e impares',
      xpMira('dibujo', 'En un intervalo de $-a$ a $a$, la **forma** de la función puede ahorrarse la cuenta entera.', { dib: simetria, v: { p: 0, L: 0, i: 0, iL: 0 }, alto: 236 }, [
        ['Una función par se ve igual en un espejo puesto sobre el eje y: f(−x) = f(x).', { p: 1 }, '$f(x) = \\tfrac{x^2}{2} + 1$'],
        ['Las áreas de −2 a 0 y de 0 a 2 son iguales: de −a a a hay el doble.', { L: 1 }, '$\\int_{-a}^{a} f = 2\\int_0^a f$'],
        ['Una función impar da media vuelta: f(−x) = −f(x). Lo de la izquierda queda abajo.', { i: 1 }, '$f(x) = \\tfrac{x^3}{3}$'],
        ['Las dos áreas son iguales, pero una suma y la otra resta: la integral de −a a a da 0.', { iL: 1 }, '$\\int_{-a}^{a} f = 0$'],
        ['Solo vale en un intervalo simétrico, de −a a a, y con la función continua en él.', {}],
        ['Para reconocerlas: x², x⁴ y cos x son pares; x, x³ y sen x son impares.', {}],
      ], 'En [−a, a] una función par da el doble de la integral de 0 a a, y una impar da 0.'),
      xpHaz('dibujo', 'Corre la regla hasta el valor de $\\int_{-2}^{2} (x^3 - 3x + 2)\\,dx$. Separa lo impar de lo par.', { dib: cancela, v: { k: 0 }, metas: { k: 8 }, alto: 230,
        manijas: [{ k: 'k', min: 0, max: 16, paso: 1, et: 'el valor de la integral' }],
        lee: v => `Tu valor: $${v.k}$`,
        dice: v => (v.k === 8 ? 'Sí: x³ − 3x es impar y se cancela; queda el 2 por un ancho de 4.' : 'La parte impar se cancela; mira cuánto aporta el 2 de −2 a 2.') },
        '$x^3 - 3x$ es impar: aporta 0. Queda $\\int_{-2}^{2} 2\\,dx = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un cultivo crece a razón de $\\tfrac{8t}{(t^2 + 1)^2}$ miles de células por hora. ¿Cuánto crece de $t = 0$ a $t = 1$? Ajusta la barra.', { dib: cultivo, v: { k: 5 }, metas: { k: 2 }, alto: 230,
        manijas: [{ k: 'k', min: 0, max: 6, paso: 0.5, et: 'crecimiento en miles' }],
        lee: v => `Crecimiento: $${v.k}$ mil`,
        dice: v => (v.k === 2 ? 'Exacto: con u = t² + 1, la integral de 1 a 2 de 4/u² du da 4(1 − ½) = 2.' : 'Usa u = t² + 1 y cambia los límites: t = 0 da u = 1 y t = 1 da u = 2.') },
        '$u = t^2 + 1$, $8t\\,dt = 4\\,du$: $\\int_1^2 \\tfrac{4}{u^2}\\,du = 4\\left(1 - \\tfrac{1}{2}\\right) = 2$ mil.')],
  ], 'Sustituir es la regla de la cadena al revés: u, du y límites nuevos. La simetría ahorra cuentas de −a a a.');
}
;
//#archivo js/explora-int-10.js
// Cálculo Integral · explicación de int-10 «Integración por partes» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// el rectángulo uv se parte en dos regiones (∫ v du abajo, ∫ u dv a la izquierda), así que conocida una sale la otra; luego elegir
// u, aplicarla dos veces, el caso que vuelve, ∫ ln x con dv = dx y los límites. Los ejemplos no son los de los ejercicios.
{
  // Los planos se piden a INTK al dibujar (el kit va con los juegos del curso).
  const plano = (B, c) => { let P = null; return () => (P = P || INTK.plano(B, c)); };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  const PI = Math.PI;
  const piTxt = k => { if (k === 0) return '0'; const g = (a, b) => (b ? g(b, a % b) : a), d = g(k, 4), n = k / d, m = 4 / d; return `${n === 1 ? '' : n}π${m === 1 ? '' : `/${m}`}`; };
  const piTex = k => { if (k === 0) return '0'; const g = (a, b) => (b ? g(b, a % b) : a), d = g(k, 4), n = k / d, m = 4 / d; return m === 1 ? `${n === 1 ? '' : n}\\pi` : `\\tfrac{${n === 1 ? '' : n}\\pi}{${m}}`; };

  // 1 · el rectángulo uv partido en dos regiones: la curva u = t, v = t², t de 1 a 2
  const P1 = plano({ x0: 0, x1: 3, y0: 0, y1: 5 }, { x: 34, y: 18, w: 150, h: 180 });
  const c1 = Array.from({ length: 21 }, (_, i) => 1 + i / 20).map(t => [t, t * t]);
  const regiones = (K, P, q, ab, iz) => {
    const pts = q.map(([u, v]) => [P.X(u), P.Y(v)]), [ua, va] = q[0], [ub, vb] = q.at(-1);
    return K.f(ab, K.p([...pts, [P.X(ub), P.Y(0)], [P.X(ua), P.Y(0)]], 'fg')) + K.f(iz, K.p([...pts, [P.X(0), P.Y(vb)], [P.X(0), P.Y(va)]], 'fa'))
      + K.pl(pts, 'la gr') + K.c(pts[0][0], pts[0][1], 4, 'fk') + K.c(pts.at(-1)[0], pts.at(-1)[1], 4, 'fk');
  };
  const marcos = (K, P, q, f) => {
    const [ua, va] = q[0], [ub, vb] = q.at(-1);
    return K.f(f, K.l(P.X(0), P.Y(vb), P.X(ub), P.Y(vb), 'lo d') + K.l(P.X(ub), P.Y(vb), P.X(ub), P.Y(0), 'lo d')
      + K.l(P.X(0), P.Y(va), P.X(ua), P.Y(va), 'lm d') + K.l(P.X(ua), P.Y(va), P.X(ua), P.Y(0), 'lm d'));
  };
  const rect = (v, K) => {
    const P = P1();
    return INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true, etx: 'u', ety: 'v' }) + regiones(K, P, c1, v.ab, v.iz) + marcos(K, P, c1, v.rect)
      + K.f(v.ab, K.t(196, 40, 'debajo: ∫ v du', 's tg', 'start')) + K.f(v.iz, K.t(196, 70, 'izquierda: ∫ u dv', 's ta', 'start'))
      + K.f(v.rect, K.t(196, 104, 'uv: 2·4 − 1·1 = 7', 's to', 'start'))
      + K.f(v.form, K.t(196, 138, '∫ v du = 7/3', 's tg', 'start') + K.t(196, 158, '∫ u dv = 7 − 7/3', 's ta', 'start') + K.t(196, 178, '= 14/3', 's ta', 'start'));
  };
  const P1h = plano({ x0: 0, x1: 4, y0: 0, y1: 5 }, { x: 34, y: 18, w: 150, h: 170 }), c1h = [[1, 2], [3, 4]];

  // 2 · elegir u: ∫ x·e²ˣ dx
  const P2 = plano({ x0: 0, x1: 1.2, y0: 0, y1: 8 }, { x: 34, y: 18, w: 150, h: 170 });
  const f2 = x => x * Math.exp(2 * x);
  const LIATE = ['L', 'I', 'A', 'T', 'E'];
  const elige = (v, K) => {
    const P = P2();
    let h = INTK.ejes(K, P, { dx: 0.5, dy: 2, etx: 'x', ety: '' }) + INTK.area(K, P, f2, 0, v.x, 'fa') + INTK.curva(K, P, f2, 'la gr')
      + K.t(P.X(0.05), 30, 'x·e²ˣ', 's ta', 'start');
    h += K.f(v.lab, K.t(196, 34, 'u = x, du = dx', 's ta', 'start') + K.t(196, 54, 'dv = e²ˣ dx', 's tg', 'start') + K.t(196, 74, 'v = e²ˣ/2', 's tg', 'start'));
    h += K.f(v.ar, K.t(196, 108, `área de 0 a ${nm(v.x, 1)}`, 's tm', 'start') + K.t(196, 126, `≈ ${nm((v.x * Math.exp(2 * v.x)) / 2 - Math.exp(2 * v.x) / 4 + 0.25, 1)}`, 's to', 'start'));
    h += K.f(v.mal, K.t(196, 156, 'u = e²ˣ da x²/2 ✗', 's tf', 'start'));
    return h + K.f(v.liate, LIATE.map((l, i) => K.r(196 + i * 26, 196, 22, 24, l === 'A' ? 'fa' : 'fn', 4) + K.t(207 + i * 26, 213, l, 's')).join(''));
  };
  const OPC = [['x', 'du = dx', 'v = ∫ arctan x dx: lo difícil'], ['arctan x', 'du = dx/(1+x²)', 'v = x²/2'], ['x·arctan x', 'du: regla del producto', 'v = x, pero se complica'], ['1', 'du = 0', 'v = ∫ x·arctan x dx: lo mismo']];

  // 3 · dos veces y en círculo
  const D3 = ['x²', '2x', '2', '0'];
  const tabla = (v, K) => {
    let h = K.t(60, 20, 'deriva', 's tm') + K.t(150, 20, 'integra', 's tm');
    D3.forEach((s, i) => { h += K.t(60, 44 + 20 * i, s, 's ta') + K.t(150, 44 + 20 * i, 'eˣ', 's tg'); });
    for (let i = 0; i < 3; i++) h += K.f(v.n >= i + 1 ? 1 : 0, K.ar(74, 40 + 20 * i, 136, 58 + 20 * i, 'lo') + K.t(100, 46 + 20 * i, '+−+'[i], 's to'));
    h += K.f(v.n >= 3 ? 1 : 0, K.t(20, 140, 'eˣ·(x² − 2x + 2)', 's to', 'start'));
    // El caso que vuelve: balanza de la I.
    if (v.ci >= 1) {
      const dos = v.ci >= 2;
      h += K.t(262, 34, dos ? (v.ci >= 3 ? 'I = R ÷ 2' : '2·I = R') : 'I = R − I', 'ta') + K.t(262, 56, 'R = eˣsen x − eˣcos x', 's tm');
      h += K.l(196, 160, 328, 160, 'lm gr') + K.p([[262, 160], [252, 196], [272, 196]], 'fn');
      for (let i = 0; i < (dos ? 2 : 1); i++) h += K.r(204 + i * 26, 132, 22, 26, 'fa', 3) + K.t(215 + i * 26, 150, 'I', 's');
      h += K.r(282, 132, 40, 26, 'fn', 3) + K.t(302, 150, 'R', 's ta');
      if (!dos) h += K.t(302, 120, '− I', 's tf');
    }
    return h;
  };

  // 4 · ln x con dv = dx, y los límites
  const P4 = plano({ x0: 0, x1: 3, y0: -0.6, y1: 1.4 }, { x: 34, y: 18, w: 200, h: 170 });
  const lnx = (v, K) => {
    const P = P4(), E = Math.E;
    let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' }) + K.f(v.ar, INTK.area(K, P, Math.log, 1, E, 'fg'));
    const izq = Array.from({ length: 21 }, (_, i) => i / 20).map(y => [P.X(Math.exp(y)), P.Y(y)]);
    h += K.f(v.rect, K.p([[P.X(0), P.Y(0)], ...izq, [P.X(0), P.Y(1)]], 'fa') + K.l(P.X(0), P.Y(1), P.X(E), P.Y(1), 'lo d') + K.l(P.X(E), P.Y(1), P.X(E), P.Y(0), 'lo d')
      + K.t(P.X(E), P.Y(0) + 28, 'e', 's to'));
    h += INTK.curva(K, P, x => (x > 0.3 ? Math.log(x) : NaN), 'la gr') + K.t(P.X(2.6), P.Y(Math.log(2.6)) - 8, 'ln x', 's ta');
    h += K.f(v.at, INTK.curva(K, P, Math.atan, 'lf d') + K.t(P.X(0.9), P.Y(Math.atan(0.9)) - 8, 'arctan x', 's tf'));
    h += K.f(v.lab, K.t(240, 34, 'u = ln x, dv = dx', 's ta', 'start') + K.t(240, 54, 'du = dx/x, v = x', 's ta', 'start'));
    h += K.f(v.rect, K.t(240, 92, '[x ln x] = e', 's to', 'start'));
    return h + K.f(v.res, K.t(240, 116, 'e − (e − 1) = 1', 's to', 'start'));
  };
  const P4h = plano({ x0: 0, x1: 2, y0: 0, y1: 15 }, { x: 34, y: 24, w: 280, h: 180 }), f4h = x => x * Math.exp(x);

  // Problema: el pistón que empuja aceite
  const P5 = plano({ x0: 0, x1: 2 * PI, y0: 0, y1: 4 }, { x: 34, y: 24, w: 210, h: 160 });
  const r5 = t => t * Math.sin(t / 2), Q5 = T => 4 * Math.sin(T / 2) - 2 * T * Math.cos(T / 2);
  const piston = (v, K) => {
    const P = P5(), T = v.k * PI / 4, Q = Q5(T), y0 = 184, alto = 160, yv = y0 - Q / 13 * alto, y4 = y0 - 4 / 13 * alto;
    return INTK.ejes(K, P, { dx: PI / 2, dy: 1, etx: 't', ety: '', rotx: x => piTxt(Math.round(x / (PI / 4))) }) + INTK.area(K, P, r5, 0, T, 'fa') + INTK.curva(K, P, r5, 'la gr')
      + K.t(34, 14, 'caudal r(t) en L/s', 's tm', 'start')
      + K.r(272, y0 - alto, 48, alto, 'fn', 4) + K.r(272, yv, 48, y0 - yv, 'fa', 2) + K.l(266, y4, 326, y4, 'lo gr') + K.t(262, y4 + 4, '4 L', 's to', 'end')
      + K.t(296, y0 + 18, 'aceite', 's tm');
  };

  xpLec('int-10', [
    ['De la regla del producto',
      xpMira('dibujo', 'Una curva, un rectángulo y dos áreas que se reparten el trabajo.', { dib: rect, v: { ab: 0, iz: 0, rect: 0, form: 0 }, alto: 226 }, [
        ['Una curva va de (1, 1) a (2, 4). Cada punto tiene una u, hacia la derecha, y una v, hacia arriba.', {}],
        ['Debajo de la curva queda un área: es ∫ v du, porque suma alturas v por anchos du.', { ab: 1 }, '$\\int v\\,du$'],
        ['A su izquierda queda otra región: ∫ u dv, que suma anchos u por alturas dv.', { iz: 1 }, '$\\int u\\,dv$'],
        ['Juntas llenan el rectángulo grande, 2 por 4, menos el pequeño de la esquina, 1 por 1.', { rect: 1 }, '$\\int u\\,dv + \\int v\\,du = 2 \\cdot 4 - 1 \\cdot 1 = 7$'],
        ['Si sabes una de las dos áreas, la otra sale restando. Esa es la integración por partes.', { form: 1 }, '$\\int u\\,dv = \\big[uv\\big] - \\int v\\,du$'],
        ['Es la regla del producto al revés: se integra (uv)′ = u′v + uv′ a los dos lados.', { rect: 0.4 }, '$(uv)\' = u\'v + uv\'$'],
      ], 'Integración por partes: $\\int u\\,dv = uv - \\int v\\,du$. El rectángulo $uv$ se parte en dos regiones.'),
      xpHaz('dibujo', 'La curva va de $(1, 2)$ a $(3, 4)$ y el área de abajo es $\\int v\\,du = 6$. Elige el área de la izquierda, $\\int u\\,dv$.', {
        dib: (v, K) => { const P = P1h(); return INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true, etx: 'u', ety: 'v' }) + regiones(K, P, c1h, 1, 0) + marcos(K, P, c1h, 1)
          + K.t(196, 40, 'debajo: ∫ v du = 6', 's tg', 'start') + K.t(196, 70, `tu ∫ u dv = ${v.A}`, 's ta', 'start'); },
        v: { A: 0 }, metas: { A: 4 }, alto: 260,
        manijas: [{ k: 'A', min: 0, max: 12, paso: 1, et: 'tu valor de ∫ u dv' }],
        lee: v => `Tu valor: $\\int u\\,dv = ${v.A}$`,
        dice: v => (v.A === 4 ? 'Eso: 3·4 − 1·2 = 10, y sin el área de abajo quedan 4.' : v.A === 6 ? 'Ese es el área de abajo. La de la izquierda es otra.' : v.A === 10 ? 'Eso es [uv], las dos juntas. Falta quitar el área de abajo.' : 'Rectángulo grande menos el pequeño, y luego quita el área de abajo.') },
        'El rectángulo grande menos el pequeño es $12 - 2 = 10$; sin el área de abajo, $\\int u\\,dv = 10 - 6 = 4$.')],
    ['Elegir u',
      xpMira('dibujo', 'La fórmula cambia una integral por otra: hay que escoger bien para que la nueva sea **más fácil**.', { dib: elige, v: { x: 0, lab: 0, ar: 0, mal: 0, liate: 0 }, alto: 230 }, [
        ['Queremos ∫ x·e²ˣ dx. Hay dos factores, x y e²ˣ: uno será u y el otro dv.', {}],
        ['Si u = x, al derivar queda du = dx: la x desaparece. Y dv = e²ˣ dx se integra fácil.', { lab: 1 }, '$u = x,\\quad v = \\tfrac{e^{2x}}{2}$'],
        ['La fórmula deja x·e²ˣ/2 menos la integral de e²ˣ/2, que ya es directa.', { x: 0.5 }, '$\\int xe^{2x}dx = \\tfrac{xe^{2x}}{2} - \\tfrac{e^{2x}}{4} + C$'],
        ['Con la primitiva, el área de 0 a 1 se calcula sin contar: (e² + 1)/4, unas 2.1 unidades.', { x: 1, ar: 1 }, '$\\big[\\tfrac{xe^{2x}}{2} - \\tfrac{e^{2x}}{4}\\big]_0^1 = \\tfrac{e^2 + 1}{4}$'],
        ['Al revés, con u = e²ˣ habría que integrar x: sale x²/2 y la integral nueva es peor.', { mal: 1 }],
        ['LIATE orienta: logaritmos, inversas, algebraicas, trigonométricas, exponenciales. Las primeras suelen ser u.', { liate: 1 }],
      ], 'Como $u$ va lo que se simplifica al derivar; como $dv$, algo que sabes integrar. LIATE ayuda, pero no es una ley.'),
      xpHaz('dibujo', 'Para $\\int x\\arctan x\\,dx$, elige con la regla qué tomar como $u$.', {
        dib: (v, K) => {
          const k = Math.round(v.k);
          let h = OPC.map(([s], i) => K.r(14 + i * 80, 24, 72, 40, i === k ? 'fa' : 'fn', 6) + K.t(50 + i * 80, 49, s, 's')).join('');
          return h + K.t(170, 96, `u = ${OPC[k][0]}:  ${OPC[k][1]}`, 's ta') + K.t(170, 120, OPC[k][2], 's tm');
        },
        v: { k: 0 }, metas: { k: 1 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 3, paso: 1, et: 'qué factor es u' }],
        lee: v => `$u = ${['x', '\\arctan x', 'x\\arctan x', '1'][v.k]}$`,
        dice: v => (v.k === 1 ? 'Eso: arctan x se vuelve 1/(1+x²) al derivar y x se integra fácil.' : v.k === 0 ? 'Con u = x habría que integrar arctan x: lo difícil.' : 'Así la integral nueva no es más fácil. Busca el factor que se simplifica.') },
        'Con $u = \\arctan x$ y $dv = x\\,dx$ queda $\\int \\tfrac{x^2}{2(1+x^2)}dx$, que se resuelve dividiendo. Inversas antes que algebraicas.')],
    ['Dos veces y en círculo',
      xpMira('dibujo', 'A veces una sola vez no alcanza, y a veces la integral **vuelve a aparecer**.', { dib: tabla, v: { n: 0, ci: 0 }, alto: 210 }, [
        ['∫ x²·eˣ dx: con u = x² sale ∫ 2x·eˣ dx. La potencia bajó, pero falta otra vuelta.', { n: 1 }, '$\\int x^2e^x dx = x^2e^x - \\int 2xe^x dx$'],
        ['Otra vez, con u = 2x: queda ∫ 2·eˣ dx, que ya es directa.', { n: 2 }],
        ['En una tabla: derivadas de x² a la izquierda, integrales de eˣ a la derecha y signos + − +.', { n: 3 }, '$\\int x^2e^x dx = e^x(x^2 - 2x + 2) + C$'],
        ['Con eˣ·sen x no hay potencia que baje: tras dos vueltas sale otra vez la misma integral, I.', { ci: 1 }, '$I = e^x\\operatorname{sen} x - e^x\\cos x - I$'],
        ['No es un callejón sin salida: I es una incógnita. Se pasa al otro lado y quedan dos I.', { ci: 2 }, '$2I = e^x(\\operatorname{sen} x - \\cos x)$'],
        ['Se divide por 2 y listo. Ojo: al pasar al otro lado las I se suman, no se cancelan.', { ci: 3 }, '$I = \\tfrac{e^x(\\operatorname{sen} x - \\cos x)}{2} + C$'],
      ], 'Se aplica las veces que haga falta; si la integral reaparece, se despeja como una incógnita.'),
      xpHaz('dibujo', 'Con $I = \\int e^x\\operatorname{sen} 2x\\,dx$, dos vueltas por partes dan $I = R - 4I$. ¿Cuántas $I$ quedan a la izquierda al despejar?', {
        dib: (v, K) => {
          let h = K.t(170, 22, 'I = R − 4·I', 'ta') + K.l(60, 120, 280, 120, 'lm gr') + K.p([[170, 120], [158, 156], [182, 156]], 'fn');
          for (let i = 0; i < v.c; i++) h += K.r(62 + (i % 4) * 22, 94 - 28 * Math.floor(i / 4), 20, 24, 'fa', 3) + K.t(72 + (i % 4) * 22, 111 - 28 * Math.floor(i / 4), 'I', 's');
          return h + K.r(222, 94, 50, 24, 'fn', 3) + K.t(247, 111, 'R', 's ta') + K.t(100, 140, `${v.c} · I`, 's ta') + K.t(247, 140, 'R', 's tm');
        },
        v: { c: 0 }, metas: { c: 5 }, alto: 220,
        manijas: [{ k: 'c', min: 0, max: 8, paso: 1, et: 'cuántas I a la izquierda' }],
        lee: v => `$${v.c}\\,I = R$`,
        dice: v => (v.c === 5 ? 'Eso: I + 4I = 5I = R.' : v.c === 3 ? 'Al pasar −4I a la izquierda se suma, no se resta.' : v.c === 1 ? 'Faltan las 4I de la derecha: pásalas a la izquierda.' : 'Junta la I que ya estaba con las que pasan de la derecha.') },
        '$I + 4I = R$, así que $5I = R$ e $I = \\tfrac{R}{5}$.')],
    ['ln, arctan y límites',
      xpMira('dibujo', 'Con un solo factor también se puede: el otro es un **1** escondido.', { dib: lnx, v: { ar: 0, rect: 0, res: 0, lab: 0, at: 0 }, alto: 226 }, [
        ['¿Y ∫ ln x dx, con un solo factor? Se toma u = ln x y dv = dx: el 1 escondido.', {}],
        ['Así du = dx/x y v = x. Lo que queda es ∫ x·(1/x) dx = ∫ dx, directa.', { lab: 1 }, '$\\int \\ln x\\,dx = x\\ln x - x + C$'],
        ['Ahora con límites: el área bajo ln x de 1 a e. ¿Cuánto vale?', { ar: 1 }],
        ['Primero uv en los dos límites: [x ln x] de 1 a e da e·1 − 1·0 = e, el rectángulo.', { rect: 1 }, '$\\big[x\\ln x\\big]_1^e = e$'],
        ['Luego se resta lo que queda, también con límites: e − (e − 1) = 1. El área vale justo 1.', { res: 1 }, '$\\int_1^e \\ln x\\,dx = e - (e - 1) = 1$'],
        ['Con arctan x pasa igual: u = arctan x, dv = dx, y queda ∫ x/(1+x²) dx.', { at: 1 }, '$\\int \\arctan x\\,dx = x\\arctan x - \\tfrac12\\ln(1+x^2) + C$'],
      ], 'Para $\\ln x$ o $\\arctan x$ se toma $dv = dx$. Con límites, $uv$ se evalúa en los dos y se resta la integral que queda.'),
      xpHaz('dibujo', 'Con $\\int_0^b xe^x\\,dx = \\big[(x - 1)e^x\\big]_0^b$, arrastra **b** hasta que el área bajo $xe^x$ sea exactamente **1**.', {
        dib: (v, K) => { const P = P4h(); return INTK.ejes(K, P, { dx: 0.5, dy: 5, etx: 'x', ety: '' }) + INTK.area(K, P, f4h, 0, v.b, 'fa') + INTK.curva(K, P, f4h, 'la gr') + K.t(8, 16, 'meta: área = 1', 's ta', 'start'); },
        v: { b: 2 }, metas: { b: 1 }, alto: 240,
        manijas: [{ k: 'b', min: 0.25, max: 2, paso: 0.25, rot: () => 'b', en: v => [P4h().X(v.b), P4h().Y(0)], de: x => P4h().x(x) }],
        lee: v => `$\\big[(x - 1)e^x\\big]_0^{${v.b}} = ${tx((v.b - 1) * Math.exp(v.b) + 1)}$`,
        dice: v => (v.b === 1 ? 'Justo: (1 − 1)·e − (0 − 1)·1 = 1.' : `En b = ${nm(v.b)} el área vale ${nm((v.b - 1) * Math.exp(v.b) + 1)}; la meta es 1.`) },
        'En $b = 1$: $(1 - 1)e - (0 - 1)e^0 = 1$. El límite de abajo también cuenta: ahí $uv$ no vale 0.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un pistón empuja aceite con caudal $r(t) = t\\operatorname{sen}\\tfrac{t}{2}$ L/s. Arrastra **T** al instante en que han pasado exactamente **4 L**.', {
        dib: piston, v: { k: 8 }, metas: { k: 4 }, alto: 230,
        manijas: [{ k: 'k', min: 1, max: 8, paso: 1, rot: () => 'T', en: v => [P5().X(v.k * PI / 4), P5().Y(0)], de: x => P5().x(x) / (PI / 4) }],
        lee: v => `$T = ${piTex(v.k)}$`,
        dice: v => (v.k === 4 ? 'Justo: 4·sen(π/2) − 2π·cos(π/2) = 4 L.' : `En T = ${piTxt(v.k)} el aceite no está en la raya de 4 L.`) },
        'Por partes, el aceite hasta $T$ es $4\\operatorname{sen}\\tfrac{T}{2} - 2T\\cos\\tfrac{T}{2}$: vale 4 en $T = \\pi$.')],
  ], '$\\int u\\,dv = uv - \\int v\\,du$: elige la $u$ que se simplifica, repite si hace falta, despeja si vuelve y evalúa $uv$ en los límites.');
}
;
//#archivo js/explora-int-11.js
// Cálculo Integral · explicación de int-11 «Potencias trigonométricas» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: una potencia impar deja un factor que es justo du; un cuadrado es una onda de doble frecuencia alrededor de ½; tan y
// sec salen del mismo triángulo; un producto de ondas se parte en una suma y, en un periodo, las frecuencias distintas se
// cancelan. Los ejemplos no son los de los ejercicios.
{
  const PI = Math.PI;
  const nm = (v, d = 2) => INTK.num(v, d);
  const PIS = { 1: 'π/4', 2: 'π/2', 3: '3π/4', 4: 'π', 5: '5π/4', 6: '3π/2', 7: '7π/4', 8: '2π' };
  const piT = v => PIS[Math.round(v / (PI / 4))] || '';
  const signo = (K, P, g, a, b) => INTK.area(K, P, x => Math.max(0, g(x)), a, b, 'fa', () => 0, 160) + INTK.area(K, P, x => Math.min(0, g(x)), a, b, 'ff', () => 0, 160);
  // Fila de fichitas con los factores de la potencia.
  const fila = (K, ts, y, marca = -1) => {
    const x0 = 170 - (ts.length * 44 - 4) / 2;
    return ts.map((t, i) => K.r(x0 + i * 44, y, 40, 24, i === marca ? 'fo' : 'fn', 4) + K.t(x0 + i * 44 + 20, y + 16, t, 's')).join('');
  };

  // 1 · potencia impar: el área bajo cos³x de 0 a π/2
  const P1 = INTK.plano({ x0: 0, x1: PI / 2, y0: 0, y1: 1.1 }, { x: 40, y: 24, w: 270, h: 96 }), c3 = x => Math.cos(x) ** 3;
  const impar = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: PI / 4, dy: 0.5, rotx: piT, etx: 'x', ety: 'y' }) + K.f(v.area, INTK.area(K, P1, c3, 0, PI / 2, 'fa')) + INTK.curva(K, P1, c3, 'la gr')
      + K.t(P1.X(0.35), P1.Y(c3(0.35)) - 8, 'cos³x', 's ta', 'start');
    h += fila(K, ['cos x', 'cos x', 'cos x'], 146, v.guarda > 0.5 ? 2 : -1) + K.t(244, 162, 'dx', 's tm', 'start');
    h += K.f(v.guarda, K.t(214, 188, 'se guarda', 's to'));
    h += K.f(v.cambia, K.l(104, 176, 186, 176, 'lo') + K.t(145, 192, '1 − sen²x', 's to'));
    h += K.f(v.u, K.t(260, 150, 'u = sen x', 's ta', 'start') + K.t(260, 168, 'du = cos x dx', 's ta', 'start'));
    return h + K.f(v.res, K.t(300, 40, 'área = 2/3', 's to', 'end') + K.t(170, 214, '∫₀¹ (1 − u²) du = 1 − 1/3 = 2/3', 's to'));
  };
  const TS = ['sen x', 'sen x', 'sen x', 'cos x', 'cos x', 'cos x', 'cos x'], X0 = 170 - (7 * 44 - 4) / 2;
  const guarda = (v, K) => K.t(170, 20, '∫ sen³x cos⁴x dx', 'ta') + fila(K, TS, 44, v.i) + K.t(170, 128, `se guarda: ${TS[v.i]} dx`, 's tm');

  // 2 · las dos pares: sen²x es una onda alrededor de ½
  const P2 = INTK.plano({ x0: 0, x1: PI, y0: -0.6, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 160 }), s2 = x => Math.sin(x) ** 2;
  const pares = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: PI / 4, dy: 0.5, rotx: piT, etx: 'x', ety: 'y' });
    h += K.f(v.rect, INTK.area(K, P2, s2, 0, PI, 'fa') + K.r(P2.X(0), P2.Y(0.5), P2.X(PI) - P2.X(0), P2.Y(0) - P2.Y(0.5), 'fn', 0));
    h += INTK.curva(K, P2, s2, 'la gr') + K.t(P2.X(PI / 2) + 8, P2.Y(1) + 4, 'sen²x', 's ta', 'start');
    h += K.f(v.media, K.l(P2.X(0), P2.Y(0.5), P2.X(PI), P2.Y(0.5), 'lo d') + K.t(P2.X(PI) + 4, P2.Y(0.5) + 4, '½', 's to', 'start'));
    h += K.f(v.onda, INTK.curva(K, P2, x => 0.5 * v.onda - 0.5 * Math.cos(2 * x), 'lf gr d') + K.t(8, 16, 'onda: −½·cos 2x, subida ½', 's tf', 'start'));
    return h + K.f(v.res, K.t(332, 16, 'área = ½ · π = π/2', 's to', 'end'));
  };
  const PH2 = INTK.plano({ x0: 0, x1: PI, y0: 0, y1: 4.4 }, { x: 34, y: 26, w: 270, h: 170 }), c2 = x => 4 * Math.cos(x) ** 2;
  const nivel = (v, K) => INTK.ejes(K, PH2, { dx: PI / 4, dy: 1, rotx: piT, etx: 'x', ety: 'y' }) + INTK.area(K, PH2, c2, 0, PI, 'fa')
    + K.r(PH2.X(0), PH2.Y(v.h), PH2.X(PI) - PH2.X(0), PH2.Y(0) - PH2.Y(v.h), 'fn', 0) + K.l(PH2.X(0), PH2.Y(v.h), PH2.X(PI), PH2.Y(v.h), 'lf gr')
    + INTK.curva(K, PH2, c2, 'la gr') + K.t(8, 16, 'curva: 4cos²x', 's ta', 'start') + K.t(200, 16, `rectángulo: π · ${nm(v.h)}`, 's tf', 'start');

  // 3 · tangentes y secantes: el triángulo de cateto 1
  const tri = (v, K) => {
    const A = [24, 170], B = [134, 170], C = [134, 170 - 110 * Math.tan(v.x)], g = v.x * 180 / PI, m = K.at(24, 170, 36, g / 2);
    let h = K.p([A, B, C], 'fn') + K.l(...A, ...B, 'la gr') + K.l(...B, ...C, 'la gr') + K.l(...A, ...C, 'la gr') + K.r(124, 160, 10, 10, 'fn', 0)
      + K.arc(24, 170, 26, 0, g, 'lm') + K.t(m[0], m[1] + 4, 'x', 's tm') + K.t(79, 186, '1', 's tm')
      + K.t(140, (170 + C[1]) / 2 + 4, 'tan x', 's tm', 'start') + K.t(72, (170 + C[1]) / 2 - 6, 'sec x', 's tm', 'end');
    h += K.f(v.pit, K.t(176, 30, '1 + tan²x = sec²x', 's ta', 'start'));
    h += K.f(v.der, K.t(176, 56, '(tan x)′ = sec²x', 's tm', 'start') + K.t(176, 76, '(sec x)′ = sec x tan x', 's tm', 'start'));
    h += K.f(v.par, K.t(176, 110, 'sec par: guarda sec²x dx', 's to', 'start') + K.t(176, 128, 'y usa u = tan x', 's to', 'start'));
    return h + K.f(v.impar, K.t(176, 160, 'tan impar: guarda', 's to', 'start') + K.t(176, 178, 'sec x tan x dx; u = sec x', 's to', 'start'));
  };
  const P3 = INTK.plano({ x0: 0, x1: 1.3, y0: 0, y1: 2.2 }, { x: 40, y: 24, w: 260, h: 156 });
  const limite = (v, K) => INTK.ejes(K, P3, { dx: 0.25, dy: 0.5, etx: 'x', ety: 'u' }) + INTK.curva(K, P3, Math.tan, 'la gr')
    + K.t(P3.X(1.08), P3.Y(Math.tan(1.08)) + 4, 'u = tan x', 's ta', 'end')
    + K.l(P3.X(PI / 4), P3.Y(0), P3.X(PI / 4), P3.Y(2.2), 'lm d') + K.t(P3.X(PI / 4) + 4, P3.Y(2.1), 'x = π/4', 's tm', 'start')
    + K.l(P3.X(0), P3.Y(v.u), P3.X(1.3), P3.Y(v.u), 'lf gr') + K.t(P3.X(1.3), P3.Y(v.u) - 6, `u = ${nm(v.u)}`, 's tf', 'end');

  // 4 · producto de ondas y ortogonalidad
  const P4 = INTK.plano({ x0: 0, x1: 2 * PI, y0: -1.15, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 150 });
  const prod = (v, K) => {
    const g = x => (1 - v.igual) * Math.sin(3 * x) * Math.sin(x) + v.igual * Math.sin(3 * x) ** 2;
    let h = INTK.ejes(K, P4, { dx: PI / 2, dy: 1, rotx: piT, etx: 'x', ety: '' }) + K.f(v.area, signo(K, P4, g, 0, 2 * PI)) + INTK.curva(K, P4, g, 'la gr');
    h += K.f(1 - v.igual, K.t(8, 16, 'sen 3x · sen x', 's ta', 'start')) + K.f(v.igual, K.t(8, 16, 'sen 3x · sen 3x', 's ta', 'start'));
    h += K.f(v.dos * (1 - v.igual), INTK.curva(K, P4, x => 0.5 * Math.cos(2 * x), 'lo d') + INTK.curva(K, P4, x => -0.5 * Math.cos(4 * x), 'lf d')
      + K.t(8, 194, '½cos 2x', 's to', 'start') + K.t(120, 194, '−½cos 4x', 's tf', 'start'));
    return h + K.f(v.res * (1 - v.igual), K.t(332, 16, 'área neta = 0', 's to', 'end')) + K.f(v.igual, K.t(332, 16, 'área = π', 's to', 'end'));
  };
  const P4h = INTK.plano({ x0: 0, x1: 2 * PI, y0: -1.15, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 130 });
  const orto = (v, K) => { const g = x => Math.cos(4 * x) * Math.cos(v.n * x); return INTK.ejes(K, P4h, { dx: PI / 2, dy: 1, rotx: piT, etx: 'x', ety: '' }) + signo(K, P4h, g, 0, 2 * PI) + INTK.curva(K, P4h, g, 'la gr') + K.t(8, 16, `cos 4x · cos ${v.n}x`, 's ta', 'start'); };

  // Problema: la plancha (P = 20 i² con i = 10 sen 100πt; un ciclo dura 20 ms)
  const P5 = INTK.plano({ x0: 0, x1: 20, y0: 0, y1: 2600 }, { x: 46, y: 26, w: 270, h: 140 }), pw = t => 2000 * Math.sin(PI * t / 10) ** 2;
  const plancha = (v, K) => INTK.ejes(K, P5, { dx: 5, dy: 1000, etx: 'ms', ety: 'W' }) + INTK.area(K, P5, pw, 0, 20, 'fa')
    + K.r(P5.X(0), P5.Y(v.E * 50), P5.X(20) - P5.X(0), P5.Y(0) - P5.Y(v.E * 50), 'fn', 0) + K.l(P5.X(0), P5.Y(v.E * 50), P5.X(20), P5.Y(v.E * 50), 'lf gr')
    + INTK.curva(K, P5, pw, 'la gr') + K.t(8, 16, 'potencia P(t)', 's ta', 'start') + K.t(332, 16, `${v.E} J en 0.02 s = ${v.E * 50} W`, 's tf', 'end');

  xpLec('int-11', [
    ['Potencia impar: guarda un factor',
      xpMira('dibujo', 'Con una potencia **impar**, un factor se aparta y resulta ser justo el $du$.', { dib: impar, v: { area: 0, guarda: 0, cambia: 0, u: 0, res: 0 }, alto: 226 }, [
        ['Queremos el área bajo cos³x entre 0 y π/2. No hay una primitiva a la vista: es un cubo.', { area: 1 }],
        ['El cubo son tres factores cos x. Como la potencia es impar, apartamos uno junto al dx.', { guarda: 1 }],
        ['Los otros dos forman cos²x, y por Pitágoras cos²x = 1 − sen²x.', { cambia: 1 }, '$\\cos^3 x = (1 - \\operatorname{sen}^2 x)\\cos x$'],
        ['Con u = sen x, du = cos x dx: es justo el factor que apartamos. Todo queda en u.', { u: 1 }],
        ['Los límites cambian: x = 0 da u = 0 y x = π/2 da u = 1. Queda un polinomio.', { res: 1 }, '$\\int_0^{\\pi/2}\\cos^3 x\\,dx = \\int_0^1 (1 - u^2)\\,du = \\tfrac{2}{3}$'],
      ], 'Con una potencia impar se guarda un factor de esa función junto al $dx$; lo demás se escribe con $\\operatorname{sen}^2 + \\cos^2 = 1$.'),
      xpHaz('dibujo', 'Para $\\int \\operatorname{sen}^3 x\\cos^4 x\\,dx$, mueve el marcador hasta un factor que convenga **guardar** junto al $dx$.', {
        dib: guarda, v: { i: 5 }, cumple: v => v.i <= 2, sol: { i: 0 }, alto: 140,
        manijas: [{ k: 'i', min: 0, max: 6, paso: 1, rot: () => '↑', en: v => [X0 + v.i * 44 + 20, 98], de: x => (x - X0 - 20) / 44 }],
        lee: v => (v.i <= 2 ? 'Se guarda $\\operatorname{sen} x\\,dx$ y $u = \\cos x$' : 'Se guarda $\\cos x\\,dx$ y $u = \\operatorname{sen} x$'),
        dice: v => (v.i <= 2 ? 'Eso: quedan sen²x = 1 − cos²x y cos⁴x. Todo en cosenos, con u = cos x.' : 'Si guardas un coseno quedan cos³x: una potencia impar que con u = sen x pide una raíz.') },
        'La potencia impar es la del seno: se guarda $\\operatorname{sen} x\\,dx = -du$ con $u = \\cos x$, y $\\operatorname{sen}^2 x = 1 - u^2$.')],
    ['Las dos pares: ángulo medio',
      xpMira('dibujo', 'Si las dos potencias son **pares** no sobra ningún factor. Mira la forma de $\\operatorname{sen}^2 x$.', { dib: pares, v: { media: 0, onda: 0, rect: 0, res: 0 }, alto: 206 }, [
        ['Ahora sen²x: una potencia par. Si apartamos un factor, el otro queda impar y no ayuda.', {}],
        ['La curva sube y baja entre 0 y 1, siempre alrededor de la altura ½.', { media: 1 }],
        ['Es una onda de doble frecuencia: un coseno de 2x, volteado, achicado a la mitad y subido ½.', { onda: 1 }, '$\\operatorname{sen}^2 x = \\tfrac{1}{2} - \\tfrac{1}{2}\\cos 2x$'],
        ['Lo que la curva tiene de más sobre ½ llena justo lo que le falta debajo: el área es la del rectángulo.', { rect: 1 }],
        ['De 0 a π el área es ½ · π. Con cos²x la onda va al revés: ½ + ½cos 2x.', { res: 1 }, '$\\int_0^{\\pi}\\operatorname{sen}^2 x\\,dx = \\tfrac{\\pi}{2}$'],
        ['Con una cuarta potencia se aplica dos veces: primero a cos²x y luego al cos²2x que aparece.', {}, '$\\cos^4 x = (\\tfrac12 + \\tfrac12\\cos 2x)^2$'],
      ], 'Pares: ángulo medio, $\\operatorname{sen}^2 x = \\tfrac{1 - \\cos 2x}{2}$ y $\\cos^2 x = \\tfrac{1 + \\cos 2x}{2}$, con su ½.'),
      xpHaz('dibujo', 'Arrastra la altura $h$ del rectángulo de base $[0, \\pi]$ hasta que tenga la misma área que $4\\cos^2 x$.', {
        dib: nivel, v: { h: 4 }, metas: { h: 2 }, alto: 226,
        manijas: [{ k: 'h', min: 0.5, max: 4, paso: 0.5, rot: () => 'h', en: v => [PH2.X(PI), PH2.Y(v.h)], de: (x, y) => PH2.y(y) }],
        lee: v => `$\\pi \\cdot ${v.h} = ${nm(PI * v.h)}$; $\\int_0^{\\pi} 4\\cos^2 x\\,dx \\approx 6.28$`,
        dice: v => (v.h === 2 ? 'Eso: 4cos²x = 2 + 2cos 2x y la onda se cancela.' : v.h === 4 ? 'Ese es el pico de la curva, no su altura media.' : v.h === 1 ? 'No olvides el 4: la altura media de cos²x es ½.' : `Con h = ${nm(v.h)} el rectángulo no iguala el área.`) },
        '$4\\cos^2 x = 2 + 2\\cos 2x$: en $[0, \\pi]$ la onda se cancela y el área es $2\\pi$, la de un rectángulo de alto 2.')],
    ['Tangentes y secantes',
      xpMira('dibujo', 'Con $\\tan$ y $\\sec$ todo sale de un **triángulo** de cateto 1.', { dib: tri, v: { x: 0.5, pit: 0, der: 0, par: 0, impar: 0 }, alto: 200 }, [
        ['Un triángulo con cateto 1 y ángulo x: el otro cateto mide tan x y la hipotenusa, sec x.', { x: 0.7 }],
        ['Pitágoras da la identidad que hace el trabajo: 1 + tan²x = sec²x.', { pit: 1 }, '$1 + \\tan^2 x = \\sec^2 x$'],
        ['Y las derivadas van en pareja: la de tan x es sec²x y la de sec x es sec x tan x.', { der: 1 }],
        ['Si sec tiene potencia par, se guarda sec²x dx, u = tan x, y los otros sec² son 1 + u².', { x: 0.9, par: 1 }, '$\\int \\sec^4 x\\,dx = \\int (1 + u^2)\\,du$'],
        ['Si tan tiene potencia impar, se guarda sec x tan x dx, u = sec x, y tan²x = sec²x − 1.', { impar: 1 }],
      ], 'Con $\\sec$ par: se guarda $\\sec^2 x\\,dx$ y $u = \\tan x$. Con $\\tan$ impar: se guarda $\\sec x\\tan x\\,dx$ y $u = \\sec x$.'),
      xpHaz('dibujo', 'Con $u = \\tan x$, la integral $\\int_0^{\\pi/4}\\sec^4 x\\,dx$ pasa a $u$. Arrastra la línea hasta el **límite de arriba en $u$**.', {
        dib: limite, v: { u: 2 }, metas: { u: 1 }, alto: 204,
        manijas: [{ k: 'u', min: 0.25, max: 2, paso: 0.25, rot: () => 'u', en: v => [P3.X(0), P3.Y(v.u)], de: (x, y) => P3.y(y) }],
        lee: v => `$\\int_0^{${v.u}} (1 + u^2)\\,du = ${nm(v.u + v.u ** 3 / 3, 3)}$`,
        dice: v => (v.u === 1 ? 'Eso: con x = π/4, u = tan(π/4) = 1. Los límites cambian con la sustitución.' : v.u === 0.75 ? 'Eso es casi π/4 ≈ 0.79, el límite en x. En u el límite es tan(π/4).' : 'Busca dónde la curva u = tan x cruza la línea x = π/4.') },
        'Con $u = \\tan x$ el límite $x = \\tfrac{\\pi}{4}$ pasa a $u = 1$: $\\int_0^1 (1 + u^2)\\,du = \\tfrac43$.')],
    ['Productos y ortogonalidad',
      xpMira('dibujo', 'Un **producto** de dos ondas parece desordenado, pero es una suma de ondas sencillas.', { dib: prod, v: { dos: 0, area: 0, res: 0, igual: 0 }, alto: 204 }, [
        ['Esta es sen 3x · sen x en una vuelta completa, de 0 a 2π. No se parece a ninguna onda.', {}],
        ['Con producto a suma se parte en dos ondas: ½cos 2x menos ½cos 4x. Las frecuencias se restan y se suman.', { dos: 1 }, '$\\operatorname{sen} A\\operatorname{sen} B = \\tfrac12[\\cos(A - B) - \\cos(A + B)]$'],
        ['En una vuelta completa cada onda tiene tanta área arriba como abajo.', { area: 1 }],
        ['Por eso el área neta es 0: dos ondas de frecuencias distintas son ortogonales.', { res: 1 }, '$\\int_0^{2\\pi}\\operatorname{sen} 3x\\operatorname{sen} x\\,dx = 0$'],
        ['Con la misma frecuencia todo cambia: sen²3x nunca es negativa y su área es π.', { igual: 1 }, '$\\int_0^{2\\pi}\\operatorname{sen}^2 3x\\,dx = \\pi$'],
      ], 'Producto a suma parte el producto en ondas; en $[0, 2\\pi]$ las frecuencias distintas dan 0 y las iguales dan $\\pi$.'),
      xpHaz('dibujo', 'Elige $n$ para que el área neta de $\\cos 4x\\cos nx$ en $[0, 2\\pi]$ **no** sea 0.', {
        dib: orto, v: { n: 1 }, metas: { n: 4 }, alto: 220,
        manijas: [{ k: 'n', min: 1, max: 5, paso: 1, et: 'frecuencia n' }],
        lee: v => `$\\int_0^{2\\pi}\\cos 4x\\cos ${v.n}x\\,dx = ${v.n === 4 ? '\\pi' : '0'}$`,
        dice: v => (v.n === 4 ? 'Eso: cos²4x nunca es negativa y su área es π.' : 'Frecuencias distintas: lo de arriba cancela lo de abajo y el área neta es 0.') },
        'Solo con la misma frecuencia, $\\int_0^{2\\pi}\\cos^2 4x\\,dx = \\pi$; con $n \\ne 4$ el producto se parte en dos cosenos de área neta 0.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una plancha de $20\\,\\Omega$ lleva la corriente $i = 10\\operatorname{sen}(100\\pi t)$ A, así que $P = 20i^2$ W. Elige la **energía** de un ciclo de 0.02 s.', {
        dib: plancha, v: { E: 5 }, metas: { E: 20 }, alto: 226,
        manijas: [{ k: 'E', min: 0, max: 50, paso: 5, et: 'energía de un ciclo, en J' }],
        lee: v => `$E = ${v.E}$ J; potencia media $= ${v.E * 50}$ W`,
        dice: v => (v.E === 20 ? 'Eso: la potencia media es la mitad del pico, 1000 W, por 0.02 s.' : v.E === 40 ? 'Con 40 J tomaste el pico, 2000 W, durante todo el ciclo.' : `Con ${v.E} J la potencia media sería ${v.E * 50} W.`) },
        '$P = 2000\\operatorname{sen}^2(100\\pi t) = 1000 - 1000\\cos(200\\pi t)$: en un ciclo la onda se cancela y $E = 1000 \\cdot 0.02 = 20$ J.')],
  ], 'Impar: guarda un factor. Pares: ángulo medio, con su ½. Tan y sec: el triángulo. Productos: a suma; frecuencias distintas se cancelan.');
}
;
//#archivo js/explora-int-12.js
// Cálculo Integral · explicación de int-12 «Sustitución trigonométrica» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: √(9 − x²) es la altura de un círculo y con x = 3 sen θ vale 3 cos θ; cada forma de raíz es un lado de un triángulo
// rectángulo, el triángulo devuelve a x, los límites se pasan a θ, un término en x se arregla completando el cuadrado, y del
// cuarto de círculo salen el círculo y la elipse. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const sen = g => Math.sin(g * Math.PI / 180), cos = g => Math.cos(g * Math.PI / 180);
  const RAD = { 0: '0', 15: 'π/12', 30: 'π/6', 45: 'π/4', 60: 'π/3', 75: '5π/12', 90: 'π/2' };

  // 1 · la raíz es la altura de un círculo
  const QX = 56, QY = 204, QR = 160, qpt = t => [QX + QR * sen(t), QY - QR * cos(t)];
  const cuarto = (K, a) => K.sec(QX, QY, QR, 0, 90, 'fn') + K.l(QX, QY, QX + QR + 22, QY, 'lm') + K.l(QX, QY, QX, QY - QR - 8, 'lm') + K.arc(QX, QY, QR, 0, 90, 'la gr')
    + K.t(QX, QY + 16, '0', 's tm') + K.t(QX + QR, QY + 16, `${a}`, 's tm') + K.t(QX - 8, QY - QR + 4, `${a}`, 's tm', 'end');
  const punto = (K, t, cls = 'lo gr') => {
    const [px, py] = qpt(t);
    let h = K.l(QX, QY, px, py, 'lm') + K.l(px, py, px, QY, 'lg gr') + K.l(QX, QY, px, QY, cls) + K.c(px, py, 5, 'fk');
    if (t >= 12) { const m = K.at(QX, QY, 50, 90 - t / 2); h += K.arc(QX, QY, 34, 90 - t, 90, 'la') + K.t(m[0], m[1] + 4, 'θ', 's ta'); }
    return h;
  };
  const circulo = (v, K) => {
    const t = v.t, [px, py] = qpt(t);
    let h = cuarto(K, 3) + punto(K, t) + K.t(8, 16, 'y = √(9 − x²)', 's ta', 'start') + K.t(332, 16, `θ = ${Math.round(t)}°`, 's tm', 'end');
    h += K.f(v.sombra, K.t((QX + px) / 2, QY + 32, 'x = 3 sen θ', 's to'));
    h += K.f(v.alt, K.t(px + 8, (py + QY) / 2 + 4, '3 cos θ', 's tg', 'start'));
    if (v.dx > 0.01) {
      const [qx, qy] = qpt(t + 8);
      h += K.f(v.dx, K.arc(QX, QY, QR, 82 - t, 90 - t, 'lf gr') + K.l(px, QY - 6, qx, QY - 6, 'lf gr') + K.t((px + qx) / 2, QY - 12, 'dx', 's tf') + K.t(qx + 6, qy, 'dθ', 's tf', 'start'));
    }
    return h;
  };

  // 2 · tres raíces, tres triángulos
  const TA = [40, 200], TB = [224, 200], TC = [224, 60];
  const LADOS = [['√(a² − x²)', 'x', 'a'], ['a', 'x', '√(a² + x²)'], ['a', '√(x² − a²)', 'x']];
  const SUST = ['x = a sen θ', 'x = a tan θ', 'x = a sec θ'];
  const tres = (v, K) => {
    const k = Math.max(0, Math.min(2, Math.round(v.k))), ref = Math.round(v.ref), L = ref === 2 ? ['√(4 − x²)', 'x', '2'] : LADOS[k];
    const raiz = [0, 2, 1][k];   // qué lado es la raíz: adyacente, hipotenusa u opuesto
    const lados = [[TA, TB], [TB, TC], [TA, TC]];
    let h = K.p([TA, TB, TC], 'fn') + K.pl([[TB[0] - 10, TB[1]], [TB[0] - 10, TB[1] - 10], [TB[0], TB[1] - 10]], 'lm');
    lados.forEach(([P, Q], i) => { h += K.l(P[0], P[1], Q[0], Q[1], i === raiz ? 'lo gr' : 'la gr'); });
    h += K.arc(TA[0], TA[1], 30, 0, 37, 'la') + K.t(TA[0] + 40, TA[1] - 8, 'θ', 's ta', 'start');
    h += K.t((TA[0] + TB[0]) / 2, TA[1] + 18, L[0], `s ${raiz === 0 ? 'to' : 'ta'}`) + K.t(TB[0] + 8, (TB[1] + TC[1]) / 2, L[1], `s ${raiz === 1 ? 'to' : 'ta'}`, 'start')
      + K.t((TA[0] + TC[0]) / 2 - 10, (TA[1] + TC[1]) / 2 - 10, L[2], `s ${raiz === 2 ? 'to' : 'ta'}`, 'end');
    h += K.t(8, 16, ref === 2 ? 'x = 2 sen θ' : SUST[k], 'ta', 'start') + K.t(8, 34, 'el lado resaltado es la raíz', 's tm', 'start');
    const raz = ref === 2 ? ['sen θ = x/2', 'cos θ = √(4 − x²)/2', 'θ = arcsen(x/2)'] : ['sen θ = op/hip', 'cos θ = ady/hip', 'tan θ = op/ady'];
    return h + K.f(v.ref, K.t(332, 16, raz[0], 's tg', 'end') + K.t(332, 34, raz[1], 's tg', 'end') + K.t(332, 236, raz[2], 's tg', 'end'));
  };
  // Práctica: triángulo de x = 2 tan θ con x = 3
  const HX = 44, HY = 214, HU = 28;
  const armaTri = (v, K) => {
    const B = [HX + v.ad * HU, HY], C = [B[0], HY - v.op * HU];
    return K.p([[HX, HY], B, C], 'fn') + K.l(HX, HY, B[0], B[1], 'la gr') + K.l(B[0], B[1], C[0], C[1], 'la gr') + K.l(HX, HY, C[0], C[1], 'la gr')
      + K.arc(HX, HY, 28, 0, Math.atan2(v.op, v.ad) * 180 / Math.PI, 'la') + K.t((HX + B[0]) / 2, HY + 16, `${v.ad}`, 's tm') + K.t(8, 16, 'x = 2 tan θ, con x = 3', 's ta', 'start')
      + K.t(332, 16, `tan θ = ${v.op}/${v.ad}`, 's tm', 'end');
  };

  // 3 · los límites en θ; del círculo a la elipse
  const limites = (v, K) => {
    const esc = 1 - 0.45 * v.el, pts = [];
    for (let i = 0; i <= 40; i++) { const g = Math.min(v.sw, 90) * i / 40, [x, y] = qpt(g); pts.push([x, QY - (QY - y) * esc]); }
    let h = cuarto(K, 3);
    if (v.sw > 0.5) h += K.p([[QX, QY], ...pts, [pts.at(-1)[0], QY]], 'fa');
    if (v.sw > 0.5) h += punto(K, Math.min(v.sw, 90), 'la');
    h += K.t(8, 16, '∫ √(9 − x²) dx, de x = 0 a x = 3', 's ta', 'start');
    h += K.f(v.lim, K.l(QX, QY - QR - 4, QX + 34, QY - QR - 4, 'lo') + K.t(QX + 40, QY - QR, 'θ = 0', 's to', 'start') + K.t(QX + QR - 6, QY - 12, 'θ = π/2', 's to', 'end') + K.t(332, 34, 'de θ = 0 a θ = π/2', 's to', 'end'));
    h += K.f(v.txt, K.t(QX + 70, QY - 60, '9π/4', 'to'));
    if (v.el > 0.01) {
      const e = [];
      for (let i = 0; i <= 40; i++) { const [x, y] = qpt(90 * i / 40); e.push([x, QY - (QY - y) * esc]); }
      h += K.f(v.el, K.pl(e, 'lo gr') + K.t(QX - 8, QY - QR * esc + 4, 'b', 's to', 'end') + K.t(332, 52, 'franjas × b/a: πab', 's to', 'end'));
    }
    return h;
  };

  // 4 · completar el cuadrado
  const PC = INTK.plano({ x0: -5, x1: 4, y0: -1, y1: 14 }, { x: 34, y: 40, w: 280, h: 172 });
  const cuadrado = (v, K) => {
    const s = v.s, h0 = -s, k0 = 9 * s;
    let h = INTK.ejes(K, PC, { dx: 1, dy: 2, etx: 'x', ety: 'y' }) + INTK.curva(K, PC, x => x * x, 'lm d') + INTK.curva(K, PC, x => (x - h0) ** 2 + k0, 'la gr');
    h += K.c(PC.X(h0), PC.Y(k0), 4, 'fk') + K.t(8, 16, 'y = x² + 2x + 10', 's ta', 'start');
    h += K.f(s, K.t(332, 16, '= (x + 1)² + 9', 's to', 'end'));
    h += K.f(Math.min(1, v.u), K.t(332, 34, 'u = x + 1 = 3 tan θ', 's to', 'end'));
    h += K.f(Math.max(0, v.u - 1), INTK.curva(K, PC, x => (x - 1) ** 2, 'lf d') + K.t(PC.X(3.2), PC.Y(9), '(x − 1)²', 's tf'));
    return h;
  };
  const PH = INTK.plano({ x0: -4.5, x1: 5.5, y0: -1, y1: 9 }, { x: 34, y: 40, w: 280, h: 172 });
  const vertice = (v, K) => INTK.ejes(K, PH, { dx: 1, dy: 2, rejilla: true, etx: 'x', ety: 'y' }) + INTK.curva(K, PH, x => (x - v.h) ** 2 + v.k, 'la gr')
    + K.t(8, 16, 'meta: x² − 4x + 5', 's ta', 'start') + K.t(8, 34, `vértice (${nm(v.h)}, ${nm(v.k)})`, 's tm', 'start');

  // Problema: la placa en forma de cuarto de elipse
  const OX = 40, OY = 186, OU = 26;
  const placa = (v, K) => {
    const e = [[OX, OY]], c = [];
    for (let i = 0; i <= 40; i++) { const s = Math.PI / 2 * i / 40; e.push([OX + 6 * OU * Math.cos(s), OY - 2 * OU * Math.sin(s)]); c.push([OX + 6 * OU * Math.cos(s), OY - 6 * OU * Math.sin(s)]); }
    return K.pl(c, 'lm d') + K.p(e, 'fa') + K.l(OX, OY, OX + 6 * OU + 16, OY, 'lm') + K.l(OX, OY, OX, OY - 6 * OU - 6, 'lm')
      + K.t(OX + 3 * OU, OY + 16, '6 m', 's tm') + K.t(OX - 6, OY - OU + 4, '2 m', 's tm', 'end') + K.t(OX + 4 * OU, OY - 5 * OU, 'cuarto de círculo de radio 6', 's tm', 'start')
      + K.t(332, 16, `tu área: ${v.k}π m²`, 's ta', 'end');
  };

  xpLec('int-12', [
    ['Una raíz que es un círculo',
      xpMira('dibujo', 'Una raíz como $\\sqrt{9 - x^2}$ esconde un **círculo**.', { dib: circulo, v: { t: 50, sombra: 0, alt: 0, dx: 0 }, alto: 244 }, [
        ['y = √(9 − x²) es un cuarto de círculo de radio 3: la raíz es la altura de cada punto.', { t: 50 }],
        ['Mide el ángulo θ desde el eje vertical. La sombra del punto en el eje mide x = 3 sen θ.', { t: 40, sombra: 1 }],
        ['Y su altura mide 3 cos θ. Por eso √(9 − x²) se vuelve 3 cos θ: la raíz desaparece.', { alt: 1 }, '$\\sqrt{9 - 9\\operatorname{sen}^2\\theta} = 3\\cos\\theta$'],
        ['Es la identidad 1 − sen²θ = cos²θ escondida en el círculo, y vale para cada punto.', { t: 70 }],
        ['Si θ crece un poquito, x crece 3 cos θ veces eso: dx = 3 cos θ dθ.', { dx: 1 }, '$dx = 3\\cos\\theta\\,d\\theta$'],
      ], 'Con $x = a\\operatorname{sen}\\theta$, la raíz $\\sqrt{a^2 - x^2}$ es la altura del círculo: $a\\cos\\theta$.'),
      xpHaz('dibujo', 'Con $x = 3\\operatorname{sen}\\theta$, arrastra el punto hasta que la **altura** $3\\cos\\theta$ valga **1.5**, la mitad del radio.', {
        dib: (v, K) => cuarto(K, 3) + punto(K, v.t) + K.t(8, 16, 'meta: altura = 1.5', 's ta', 'start') + K.t(332, 16, `θ = ${v.t}°`, 's tm', 'end'),
        v: { t: 15 }, metas: { t: 60 }, alto: 244,
        manijas: [{ k: 't', min: 0, max: 90, paso: 15, rot: () => 'θ', en: v => qpt(v.t), de: (x, y) => Math.atan2(x - QX, QY - y) * 180 / Math.PI }],
        lee: v => `$3\\cos ${v.t}^\\circ = ${nm(3 * cos(v.t)).replace('−', '-')}$`,
        dice: v => (v.t === 60 ? 'Eso: cos θ = 1/2 da θ = π/3, y la altura es 1.5.' : 3 * cos(v.t) > 1.5 ? 'El punto sigue muy alto: abre más el ángulo.' : 'El punto quedó muy bajo: cierra el ángulo.') },
        'La altura es $3\\cos\\theta = 1.5$ cuando $\\cos\\theta = \\tfrac12$: $\\theta = \\tfrac{\\pi}{3}$.')],
    ['Tres raíces, tres triángulos',
      xpMira('dibujo', 'Cada raíz es un **lado** de un triángulo rectángulo.', { dib: tres, v: { k: 0, ref: 0 }, alto: 244 }, [
        ['Para √(a² − x²): hipotenusa a, cateto x. Con x = a sen θ, la raíz es el otro cateto.', { k: 0 }],
        ['Con √(a² + x²), la raíz es la hipotenusa y los catetos son a y x: toca x = a tan θ.', { k: 1 }, '$a^2 + a^2\\tan^2\\theta = a^2\\sec^2\\theta$'],
        ['Con √(x² − a²), x es la hipotenusa y a el cateto pegado a θ: toca x = a sec θ.', { k: 2 }, '$a^2\\sec^2\\theta - a^2 = a^2\\tan^2\\theta$'],
        ['Después de integrar en θ hay que volver a x. El mismo triángulo da todas las razones.', { k: 0, ref: 1 }],
        ['Con x = 2 sen θ: sen θ = x/2, cos θ = √(4 − x²)/2 y θ = arcsen(x/2).', { ref: 2 }, '$\\tan\\theta = \\tfrac{x}{\\sqrt{4 - x^2}}$'],
      ], 'Cada raíz es un lado del triángulo: $a^2 - x^2$ pide seno, $a^2 + x^2$ tangente y $x^2 - a^2$ secante.'),
      xpHaz('dibujo', 'Con $x = 2\\tan\\theta$ y $x = 3$, arrastra las esquinas hasta armar el triángulo de referencia: $\\tan\\theta = \\tfrac{x}{2}$, con los lados $x$ y 2.', {
        dib: armaTri, v: { ad: 4, op: 4 }, metas: { ad: 2, op: 3 }, alto: 236,
        manijas: [
          { k: 'ad', min: 1, max: 6, paso: 1, en: v => [HX + v.ad * HU, HY], de: x => (x - HX) / HU },
          { k: 'op', min: 1, max: 6, paso: 1, en: v => [HX + v.ad * HU, HY - v.op * HU], de: (x, y) => (HY - y) / HU }],
        lee: v => `$\\tan\\theta = \\tfrac{${v.op}}{${v.ad}}$`,
        dice: v => (v.ad === 2 && v.op === 3 ? 'Eso: opuesto x = 3, junto a θ el 2, hipotenusa √13.' : v.ad === 3 && v.op === 2 ? 'Al revés: x va frente a θ y el 2 pegado a θ.' : 'Tangente es opuesto sobre adyacente: x enfrente, 2 al lado.') },
        'Opuesto 3, adyacente 2 e hipotenusa $\\sqrt{13} = \\sqrt{x^2 + 4}$: de ahí $\\operatorname{sen}\\theta = \\tfrac{x}{\\sqrt{x^2 + 4}}$.')],
    ['Límites, círculo y elipse',
      xpMira('dibujo', 'En una integral definida los **límites** también se pasan a $\\theta$.', { dib: limites, v: { sw: 0, lim: 0, txt: 0, el: 0 }, alto: 244 }, [
        ['Queremos la integral de 0 a 3 de √(9 − x²): el área bajo un cuarto de círculo de radio 3.', { sw: 0 }],
        ['Los límites cambian: x = 0 da θ = 0 y x = 3 da θ = π/2.', { lim: 1 }, '$\\int_0^3 \\sqrt{9 - x^2}\\,dx = 9\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta$'],
        ['Mientras θ va de 0 a π/2, el punto barre todo el cuarto de círculo.', { sw: 90 }],
        ['Con cos²θ = (1 + cos 2θ)/2 sale 9π/4, sin volver a x: un cuarto del círculo.', { txt: 1 }, '$9 \\cdot \\tfrac{\\pi}{4} = \\tfrac{9\\pi}{4}$'],
        ['Cuatro cuartos dan el círculo, πa². Si se aplasta a altura b, cada franja se encoge b/a y queda πab.', { el: 1 }, '$\\pi a^2 \\cdot \\tfrac{b}{a} = \\pi ab$'],
      ], 'Los límites se pasan a $\\theta$; de ahí sale el círculo, $\\pi a^2$, y la elipse, $\\pi ab$.'),
      xpHaz('dibujo', 'Con $x = 3\\operatorname{sen}\\theta$, arrastra el punto al límite de arriba de $\\int_0^{3\\sqrt2/2}$: el $\\theta$ que da $x = \\tfrac{3\\sqrt2}{2}$.', {
        dib: (v, K) => { const X = QX + Math.SQRT1_2 * QR; return cuarto(K, 3) + K.l(X, QY - QR, X, QY, 'lf d') + K.t(X, QY - QR - 4, 'x = 3√2/2', 's tf') + punto(K, v.t) + K.t(332, 16, `θ = ${v.t}°`, 's tm', 'end'); },
        v: { t: 75 }, metas: { t: 45 }, alto: 244,
        manijas: [{ k: 't', min: 0, max: 90, paso: 15, rot: () => 'θ', en: v => qpt(v.t), de: (x, y) => Math.atan2(x - QX, QY - y) * 180 / Math.PI }],
        lee: v => `$x = 3\\operatorname{sen} ${v.t}^\\circ = ${nm(3 * sen(v.t)).replace('−', '-')}$`,
        dice: v => (v.t === 45 ? 'Eso: sen θ = √2/2 da θ = π/4, el límite nuevo.' : `Con θ = ${RAD[v.t]} la sombra es ${nm(3 * sen(v.t))}; busca 2.12.`) },
        '$\\operatorname{sen}\\theta = \\tfrac{\\sqrt2}{2}$ da $\\theta = \\tfrac{\\pi}{4}$: la integral pasa a ir de 0 a $\\tfrac{\\pi}{4}$.')],
    ['Completar el cuadrado',
      xpMira('dibujo', 'Si la raíz trae un término en $x$, primero se **completa el cuadrado**.', { dib: cuadrado, v: { s: 0, u: 0 }, alto: 236 }, [
        ['Si adentro hay un término en x, como en √(x² + 2x + 10), no encaja ninguna de las tres formas.', { s: 0 }],
        ['Completa el cuadrado: (x + 1)² da x² + 2x + 1, y faltan 9 para llegar a 10.', { s: 0.5 }, '$x^2 + 2x + 10 = (x + 1)^2 + 9$'],
        ['En la gráfica: es la parábola y = x² corrida 1 a la izquierda y subida 9.', { s: 1 }],
        ['Con u = x + 1 queda √(u² + 9): la forma de la tangente, con u = 3 tan θ.', { u: 1 }, '$u = x + 1 = 3\\tan\\theta$'],
        ['Ojo con los signos: x² − 2x pide (x − 1)². Y lo que sumas para completar, lo restas.', { u: 2 }],
      ], 'Un término en $x$ se arregla completando el cuadrado: $u = x + \\tfrac{b}{2}$ y queda una de las tres formas.'),
      xpHaz('dibujo', 'Arrastra el vértice de $y = (x - h)^2 + k$ hasta que la parábola sea $x^2 - 4x + 5$.', {
        dib: vertice, v: { h: 0, k: 3 }, metas: { h: 2, k: 1 }, alto: 236,
        manijas: [{ k: ['h', 'k'], min: [-3, 0], max: [4, 6], paso: 1, en: v => [PH.X(v.h), PH.Y(v.k)], de: (x, y) => [PH.x(x), PH.y(y)] }],
        lee: v => `$(x ${v.h < 0 ? '+' : '-'} ${Math.abs(v.h)})^2 + ${v.k} = x^2 ${v.h > 0 ? '-' : '+'} ${Math.abs(2 * v.h)}x + ${v.h * v.h + v.k}$`,
        dice: v => (v.h === 2 && v.k === 1 ? 'Eso: (x − 2)² + 1, y la raíz pide x − 2 = tan θ.' : v.h === -2 ? 'Ojo con el signo: (x + 2)² da +4x.' : v.h === 2 ? 'El término en x ya está; ahora ajusta k para que quede 5.' : 'El término en x de (x − h)² es −2hx: tiene que dar −4x.') },
        '$x^2 - 4x + 5 = (x - 2)^2 + 1$: con $u = x - 2$ queda $\\sqrt{u^2 + 1}$, y se usa $u = \\tan\\theta$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una placa de acero tiene forma de **cuarto de elipse**, con semiejes de 6 m y 2 m. Elige su área.', {
        dib: placa, v: { k: 1 }, metas: { k: 3 }, alto: 260,
        manijas: [{ k: 'k', min: 1, max: 12, paso: 1, et: 'área de la placa: k·π m²' }],
        lee: v => `Tu área: $${v.k}\\pi \\approx ${nm(v.k * Math.PI)}$ m²`,
        dice: v => (v.k === 3 ? 'Eso: π·6·2 = 12π la elipse entera, y la placa es un cuarto.' : v.k === 9 ? 'Ese es el cuarto de círculo de radio 6; la placa es más baja.' : v.k === 12 ? 'π·6·2 es la elipse entera; la placa es solo un cuarto.' : 'Toma el cuarto de círculo de radio 6 y encógelo a 2/6 de su altura.') },
        'Un cuarto de elipse es $\\tfrac{\\pi ab}{4} = \\tfrac{\\pi \\cdot 6 \\cdot 2}{4} = 3\\pi \\approx 9.42$ m².')],
  ], 'Cada raíz es un lado del triángulo: seno, tangente o secante se la comen, y el triángulo devuelve a $x$.');
}
;
//#archivo js/explora-int-13.js
// Cálculo Integral · explicación de int-13 «Fracciones parciales» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// sumar fracciones las junta y para integrar se desarman; si arriba el grado no es menor se divide; cada número sale tapando su
// factor; un factor repetido pide una fracción por potencia y un cuadrático que no toca el eje lleva Cx + D. Los ejemplos no son
// los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  // Curva con un polo en x = a: se dibuja a cada lado por separado.
  const polo = (K, P, f, a, cls) => INTK.curva(K, P, f, cls, P.x0, a - 0.01) + INTK.curva(K, P, f, cls, a + 0.01, P.x1);
  const dos = (K, P, f, a, b, cls) => INTK.curva(K, P, f, cls, P.x0, a - 0.01) + INTK.curva(K, P, f, cls, a + 0.01, b - 0.01) + INTK.curva(K, P, f, cls, b + 0.01, P.x1);
  const vert = (K, P, a) => K.l(P.X(a), P.Y(P.y1), P.X(a), P.Y(P.y0), 'lm d');

  // 1 · desarmar: 1/(x − 1) − 1/(x + 1) = 2/(x² − 1)
  const P1 = INTK.plano({ x0: -3, x1: 3, y0: -4, y1: 4 }, { x: 34, y: 40, w: 280, h: 170 });
  const desarma = (v, K) => INTK.ejes(K, P1, { dx: 1, dy: 2 }) + vert(K, P1, 1) + vert(K, P1, -1)
    + K.f(v.p, polo(K, P1, x => 1 / (x - 1), 1, 'lf') + polo(K, P1, x => -1 / (x + 1), -1, 'lg')
      + K.t(8, 16, '1/(x − 1)', 's tf', 'start') + K.t(84, 16, '−1/(x + 1)', 's tg', 'start'))
    + K.f(v.s, dos(K, P1, x => 2 / (x * x - 1), -1, 1, 'la gr') + K.t(332, 16, 'suma: 2/(x² − 1)', 's ta', 'end'))
    + K.f(v.z, K.c(P1.X(1.25), P1.Y(2 / (1.25 * 1.25 - 1)), 14, 'fn') + K.c(P1.X(1.25), P1.Y(2 / (1.25 * 1.25 - 1)), 4, 'fk'))
    + K.f(v.f, K.t(8, 34, '∫ = ln|x − 1| − ln|x + 1| + C', 's to', 'start'));
  const P1h = INTK.plano({ x0: -4, x1: 3, y0: -5, y1: 5 }, { x: 34, y: 30, w: 280, h: 140 });
  const g1 = x => 6 / ((x - 1) * (x + 2));

  // 2 · primero dividir: (x² + 3)/(x + 1) = x − 1 + 4/(x + 1)
  const P2 = INTK.plano({ x0: -5, x1: 4, y0: -9, y1: 7 }, { x: 34, y: 44, w: 280, h: 176 });
  const f2 = x => (x * x + 3) / (x + 1);
  const divide = (v, K) => INTK.ejes(K, P2, { dx: 1, dy: 2 }) + vert(K, P2, -1)
    + K.f(v.c, polo(K, P2, f2, -1, 'la gr') + K.t(8, 16, 'f(x) = (x² + 3)/(x + 1)', 's ta', 'start'))
    + K.f(v.t, K.t(332, 16, 'grado 2 arriba, grado 1 abajo', 's tm', 'end'))
    + K.f(v.l, INTK.curva(K, P2, x => x - 1, 'lo gr') + K.t(P2.X(3.2), P2.Y(2.2) - 8, 'y = x − 1', 's to', 'end'))
    + K.f(v.r, K.l(P2.X(3), P2.Y(2), P2.X(3), P2.Y(f2(3)), 'lf gr') + K.t(P2.X(3) + 6, P2.Y(2.5), '4/(x + 1)', 's tf', 'start'))
    + K.f(v.i, K.t(8, 34, '∫ = x²/2 − x + 4 ln|x + 1| + C', 's to', 'start'));
  const P2h = INTK.plano({ x0: -6, x1: 3, y0: -8, y1: 6 }, { x: 34, y: 30, w: 280, h: 150 });
  const f2h = x => (x * x + 4 * x + 1) / (x + 2);

  // 3 · tapar: (4x + 1)/((x − 2)(x + 1)) = 3/(x − 2) + 1/(x + 1)
  const P3 = INTK.plano({ x0: 0, x1: 4, y0: 0, y1: 4 }, { x: 34, y: 100, w: 280, h: 110 });
  const g3 = x => (4 * x + 1) / (x + 1);
  const tapa = (v, K) => K.f(v.s, K.t(8, 16, '(4x + 1)/((x − 2)(x + 1)) = A/(x − 2) + B/(x + 1)', 's ta', 'start'))
    + K.t(90, 50, '4x + 1', 'ta') + K.l(40, 56, 140, 56, 'lm') + K.t(62, 76, '(x − 2)', 'ta') + K.t(118, 76, '(x + 1)', 'ta')
    + K.f(v.t1, K.r(36, 61, 52, 21, 'fg', 4) + K.t(176, 52, 'A: en x = 2, 9/3 = 3', 's to', 'start'))
    + K.f(v.t2, K.r(92, 61, 52, 21, 'fg', 4) + K.t(176, 76, 'B: en x = −1, −3/−3 = 1', 's to', 'start'))
    + K.f(v.g, INTK.ejes(K, P3, { dx: 1, dy: 1 }) + INTK.curva(K, P3, g3, 'la gr') + K.t(332, 112, '(x − 2)·f = (4x + 1)/(x + 1)', 's ta', 'end'))
    + K.f(v.p, K.l(P3.X(2), P3.Y(0), P3.X(2), P3.Y(3), 'lo d') + K.c(P3.X(2), P3.Y(3), 5, 'fk') + K.t(P3.X(2) + 8, P3.Y(3) + 16, 'A = 3', 's to', 'start'))
    + K.f(v.a, K.t(8, 236, '1/(x² − a²) = (1/2a)(1/(x − a) − 1/(x + a))', 's tf', 'start'));
  const P3h = INTK.plano({ x0: -3, x1: 1.5, y0: -1, y1: 5 }, { x: 34, y: 56, w: 280, h: 120 });
  const g3h = x => (5 * x - 1) / (x - 2);

  // 4 · repetidos y cuadráticos
  const Q1 = INTK.plano({ x0: -1, x1: 3, y0: -4, y1: 4 }, { x: 20, y: 44, w: 140, h: 120 }), Q2 = INTK.plano({ x0: -2, x1: 2, y0: -1, y1: 5 }, { x: 190, y: 44, w: 130, h: 120 });
  const otros = (v, K) => INTK.ejes(K, Q1, { dx: 1, dy: 0, ety: '' }) + vert(K, Q1, 1)
    + K.f(v.d, polo(K, Q1, x => 1 / ((x - 1) * (x - 1)), 1, 'la gr') + K.t(20, 16, '1/(x − 1)²', 's ta', 'start'))
    + K.f(v.d - 1, polo(K, Q1, x => 1 / (x - 1), 1, 'lf d') + K.t(20, 32, 'y también 1/(x − 1)', 's tf', 'start'))
    + K.f(v.i, K.t(20, 186, '∫ B/(x − 1)² = −B/(x − 1)', 's to', 'start'))
    + K.f(v.q, INTK.ejes(K, Q2, { dx: 1, dy: 0, ety: '' }) + INTK.curva(K, Q2, x => x * x + 1, 'lg gr') + K.t(320, 16, 'x² + 1 no toca el eje', 's tg', 'end'))
    + K.f(v.n, K.t(320, 32, 'arriba va Cx + D', 's tg', 'end'))
    + K.f(v.i - 1, K.t(20, 206, '∫ dx/(x² + 1) = arctan x', 's to', 'start'));
  const casillas = ['x − 2', '(x − 2)²', '(x − 2)³', 'x² + 4'];

  // Problema: la reacción química
  const P5 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 5 }, { x: 34, y: 34, w: 280, h: 150 });
  const r5 = s => 1 / ((3 - s) * (1 - s)), t5 = x => Math.log((3 - x) / (3 * (1 - x))) / 2;

  xpLec('int-13', [
    ['Desarmar una fracción',
      xpMira('dibujo', 'Sumar fracciones las **junta**; para integrar hay que **desarmarlas**.', { dib: desarma, v: { p: 0, s: 0, z: 0, f: 0 }, alto: 220 }, [
        ['Dos fracciones parciales: 1/(x − 1) y −1/(x + 1). Cada una se dispara en un solo punto, su polo.', { p: 1 }],
        ['Al sumarlas sale una sola fracción: 2/(x² − 1). Es la curva gruesa, con los dos polos.', { s: 1 }, '$\\tfrac{1}{x-1} - \\tfrac{1}{x+1} = \\tfrac{2}{x^2 - 1}$'],
        ['Cerca de x = 1 manda la pieza 1/(x − 1): la suma copia su forma junto a ese polo.', { z: 1, p: 0.35 }],
        ['Integrar 2/(x² − 1) de frente es difícil; cada pieza simple, en cambio, da un logaritmo.', { z: 0, p: 1 }],
        ['A esto se le llama descomponer en fracciones parciales.', { f: 1 }, '$\\int \\tfrac{2\\,dx}{x^2 - 1} = \\ln|x - 1| - \\ln|x + 1| + C$'],
      ], 'Una fracción de polinomios se desarma en fracciones parciales; cada $\\tfrac{A}{x - r}$ se integra como $A\\ln|x - r|$.'),
      xpHaz('dibujo', 'Ya está $\\tfrac{2}{x - 1}$. Mueve **B** hasta que $\\tfrac{2}{x - 1} + \\tfrac{B}{x + 2}$ sea la curva gruesa, $\\tfrac{6}{(x - 1)(x + 2)}$.', {
        dib: (v, K) => INTK.ejes(K, P1h, { dx: 1, dy: 2 }) + vert(K, P1h, 1) + vert(K, P1h, -2) + dos(K, P1h, g1, -2, 1, 'la gr')
          + dos(K, P1h, x => 2 / (x - 1) + v.B / (x + 2), -2, 1, 'lf d') + K.t(8, 16, `tu suma: 2/(x − 1) + ${nm(v.B)}/(x + 2)`, 's tf', 'start'),
        v: { B: 2 }, metas: { B: -2 }, alto: 230,
        manijas: [{ k: 'B', min: -4, max: 4, paso: 1, et: 'B' }],
        lee: v => `$\\tfrac{2}{x - 1} + \\tfrac{${v.B}}{x + 2} = \\tfrac{${2 + v.B}x + ${4 - v.B}}{(x - 1)(x + 2)}$`,
        dice: v => (v.B === -2 ? 'Las dos curvas coinciden: es la misma fracción.' : 'Todavía no coinciden: mira la curva cerca de x = −2.') },
        '$\\tfrac{2}{x - 1} - \\tfrac{2}{x + 2} = \\tfrac{2(x + 2) - 2(x - 1)}{(x - 1)(x + 2)} = \\tfrac{6}{(x - 1)(x + 2)}$: $B = -2$.')],
    ['Primero, ¿hay que dividir?',
      xpMira('dibujo', 'Para desarmar una fracción, arriba el grado tiene que ser **menor**.', { dib: divide, v: { c: 0, t: 0, l: 0, r: 0, i: 0 }, alto: 230 }, [
        ['Esta fracción tiene grado 2 arriba y grado 1 abajo. Así no se puede desarmar todavía.', { c: 1, t: 1 }],
        ['Primero se divide, como con números: 7/2 = 3 + 1/2. Aquí sale x − 1 y sobran 4.', { t: 0.5 }, '$x^2 + 3 = (x + 1)(x - 1) + 4$'],
        ['El cociente x − 1 es una recta. Lejos del polo, la curva se pega a ella.', { l: 1 }],
        ['Lo que sobra, 4/(x + 1), es la distancia entre curva y recta: se achica al alejarse.', { r: 1 }, '$\\tfrac{x^2 + 3}{x + 1} = x - 1 + \\tfrac{4}{x + 1}$'],
        ['Ahora cada pieza se integra sola: el polinomio con potencias y el resto con un logaritmo.', { i: 1 }],
      ], 'Si arriba el grado no es menor, se divide primero: cociente (un polinomio) más un resto de grado menor.'),
      xpHaz('dibujo', 'Al dividir $\\tfrac{x^2 + 4x + 1}{x + 2}$ el cociente es $x + 2$. Mueve el **resto** $r$ hasta que $x + 2 + \\tfrac{r}{x + 2}$ sea la curva gruesa.', {
        dib: (v, K) => INTK.ejes(K, P2h, { dx: 1, dy: 2 }) + vert(K, P2h, -2) + polo(K, P2h, f2h, -2, 'la gr') + INTK.curva(K, P2h, x => x + 2, 'lo')
          + polo(K, P2h, x => x + 2 + v.r / (x + 2), -2, 'lf d') + K.t(8, 16, `tu forma: x + 2 + ${nm(v.r)}/(x + 2)`, 's tf', 'start'),
        v: { r: 1 }, metas: { r: -3 }, alto: 236,
        manijas: [{ k: 'r', min: -5, max: 5, paso: 1, et: 'resto r' }],
        lee: v => `$(x + 2)(x + 2) + (${v.r}) = x^2 + 4x + ${4 + v.r}$`,
        dice: v => (v.r === -3 ? 'Eso: (x + 2)² = x² + 4x + 4 y faltan −3 para llegar a +1.' : 'Desarrolla (x + 2)²: ¿cuánto falta para llegar a x² + 4x + 1?') },
        '$(x + 2)^2 = x^2 + 4x + 4$, así que $x^2 + 4x + 1 = (x + 2)^2 - 3$: el resto es $-3$.')],
    ['Tapar: un número por factor',
      xpMira('dibujo', 'Cada número sale **tapando** su factor y evaluando en su raíz.', { dib: tapa, v: { s: 0, g: 0, p: 0, t1: 0, t2: 0, a: 0 }, alto: 244 }, [
        ['Buscamos A y B en esta igualdad. Hay un atajo que evita resolver ecuaciones.', { s: 1 }],
        ['Multiplica todo por (x − 2). A la izquierda queda (4x + 1)/(x + 1): es esta curva.', { g: 1 }, '$\\tfrac{4x + 1}{x + 1} = A + \\tfrac{B(x - 2)}{x + 1}$'],
        ['En x = 2 el término de B vale cero: A es la altura de esa curva en x = 2.', { p: 1 }, '$A = \\tfrac{4 \\cdot 2 + 1}{2 + 1} = 3$'],
        ['En la práctica: tapa (x − 2) con el dedo y evalúa lo que se ve en x = 2.', { t1: 1 }],
        ['Igual con B: tapa (x + 1) y evalúa lo demás en x = −1.', { t2: 1 }, '$B = \\tfrac{4(-1) + 1}{-1 - 2} = 1$'],
        ['Con 1/(x² − a²) sale siempre igual, y se integra de una vez.', { a: 1 }, '$\\int \\tfrac{dx}{x^2 - a^2} = \\tfrac{1}{2a}\\ln\\left|\\tfrac{x - a}{x + a}\\right| + C$'],
      ], 'Para el número de $\\tfrac{A}{x - r}$: tapa $x - r$ y evalúa lo demás en $x = r$.'),
      xpHaz('dibujo', 'En $\\tfrac{5x - 1}{(x + 1)(x - 2)} = \\tfrac{A}{x + 1} + \\tfrac{B}{x - 2}$, mueve **A**: tapa $x + 1$ y evalúa en $x = -1$.', {
        dib: (v, K) => INTK.ejes(K, P3h, { dx: 1, dy: 1 }) + INTK.curva(K, P3h, g3h, 'la gr') + K.l(P3h.X(-1), P3h.Y(0), P3h.X(-1), P3h.Y(v.A), 'lf gr')
          + K.c(P3h.X(-1), P3h.Y(v.A), 5, 'fk') + K.t(8, 16, '(x + 1)·f = (5x − 1)/(x − 2)', 's ta', 'start') + K.t(8, 34, `tu A = ${nm(v.A)}`, 's tf', 'start'),
        v: { A: 0 }, metas: { A: 2 }, alto: 236,
        manijas: [{ k: 'A', min: -1, max: 4, paso: 1, et: 'A' }],
        lee: v => `Tu valor: $A = ${v.A}$; tapando: $\\tfrac{5(-1) - 1}{-1 - 2} = 2$`,
        dice: v => (v.A === 2 ? 'Eso: el punto queda sobre la curva en x = −1.' : v.A === 3 ? 'Ese es B: sale de tapar x − 2.' : 'Pon x = −1 en lo que queda sin tapar: (5x − 1)/(x − 2).') },
        'Tapando $x + 1$: $A = \\tfrac{5(-1) - 1}{-1 - 2} = \\tfrac{-6}{-3} = 2$. Y tapando $x - 2$: $B = \\tfrac{9}{3} = 3$.')],
    ['Factores repetidos y cuadráticos',
      xpMira('dibujo', 'No todo denominador se parte en factores **distintos**.', { dib: otros, v: { d: 0, q: 0, n: 0, i: 0 }, alto: 220 }, [
        ['Con un factor al cuadrado, como (x − 1)², la curva no cambia de signo en el polo.', { d: 1 }],
        ['Por eso una fracción no alcanza: va una por cada potencia, A/(x − 1) + B/(x − 1)².', { d: 2 }, '$\\tfrac{A}{x - 1} + \\tfrac{B}{(x - 1)^2}$'],
        ['B/(x − 1)² no da logaritmo: es una potencia, y su primitiva es −B/(x − 1).', { i: 1 }],
        ['Un factor como x² + 1 nunca toca el eje: no se parte en factores reales.', { q: 1 }],
        ['Ese factor lleva arriba Cx + D, no un solo número.', { n: 1 }, '$\\tfrac{Cx + D}{x^2 + 1}$'],
        ['La parte Cx da un logaritmo y la D, un arcotangente.', { i: 2 }, '$\\int \\tfrac{x\\,dx}{x^2 + 1} = \\tfrac12\\ln(x^2 + 1)$'],
      ], 'Un factor repetido pide una fracción por potencia; un cuadrático que no toca el eje lleva $Cx + D$ arriba.'),
      xpHaz('dibujo', 'Para $\\tfrac{x + 5}{(x - 2)^3(x^2 + 4)}$, ¿cuántas **constantes** (A, B, C…) hay que hallar? Mueve el contador.', {
        dib: (v, K) => casillas.map((c, i) => K.r(14 + i * 80, 40, 72, 34, 'fc', 6) + K.t(50 + i * 80, 62, c, 's ta')).join('')
          + K.t(170, 22, 'factores con sus potencias', 's tm')
          + Array.from({ length: v.n }, (_, i) => K.c(30 + i * 40, 110, 14, 'fa') + K.t(30 + i * 40, 115, 'ABCDEFGH'[i], 's ta')).join(''),
        v: { n: 1 }, metas: { n: 5 }, alto: 190,
        manijas: [{ k: 'n', min: 1, max: 8, paso: 1, et: 'constantes' }],
        lee: v => `Tu cuenta: ${v.n}; la buena: $3 + 2 = 5$, igual al grado de abajo`,
        dice: v => (v.n === 5 ? 'Eso: A, B y C para las potencias de x − 2, y Dx + E para x² + 4.' : v.n === 4 ? 'Te falta una: x² + 4 lleva dos, Dx + E.' : 'Cuenta una por cada potencia de x − 2 y dos para x² + 4.') },
        '$\\tfrac{A}{x - 2} + \\tfrac{B}{(x - 2)^2} + \\tfrac{C}{(x - 2)^3} + \\tfrac{Dx + E}{x^2 + 4}$: cinco constantes, el grado del denominador.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En una reacción, el tiempo para formar $x$ gramos es $t = \\int_0^x \\tfrac{ds}{(3 - s)(1 - s)}$ horas (el área). Arrastra **x** hasta que pasen $\\tfrac12\\ln 2 \\approx 0.35$ h.', {
        dib: (v, K) => INTK.ejes(K, P5, { dx: 0.2, dy: 1, etx: 's', ety: '' }) + INTK.area(K, P5, r5, 0, v.x, 'fa') + INTK.curva(K, P5, r5, 'la gr', 0, 0.97)
          + K.t(8, 16, 'el área bajo la curva es el tiempo', 's tm', 'start'),
        v: { x: 0.2 }, metas: { x: 0.6 }, alto: 214,
        manijas: [{ k: 'x', min: 0.1, max: 0.9, paso: 0.1, rot: () => 'x', en: v => [P5.X(v.x), P5.Y(0)], de: x => P5.x(x) }],
        lee: v => `$t = \\tfrac12\\ln\\tfrac{3 - ${v.x}}{3(1 - ${v.x})} \\approx ${tx(t5(v.x))}$ h`,
        dice: v => (Math.abs(v.x - 0.6) < 1e-9 ? 'Justo: con 0.6 g pasan ½ ln 2 ≈ 0.35 h.' : `Con x = ${nm(v.x, 1)} pasan ${nm(t5(v.x))} h; la meta es 0.35 h.`) },
        'Desarmando, $t = \\tfrac12\\ln\\tfrac{3 - x}{3(1 - x)}$; con $\\tfrac12\\ln 2$: $3 - x = 6(1 - x)$, $x = 0.6$ g.')],
  ], 'Divide si arriba el grado no es menor, una fracción por factor (y por potencia), halla los números tapando e integra cada pieza.');
}
