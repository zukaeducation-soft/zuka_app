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
