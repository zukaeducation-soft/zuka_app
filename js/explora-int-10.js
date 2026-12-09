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
