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
