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
