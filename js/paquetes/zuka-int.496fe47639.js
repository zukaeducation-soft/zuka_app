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
