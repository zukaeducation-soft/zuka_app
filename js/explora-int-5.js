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
