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
