// Álgebra Lineal · juegos de la lección lin-20 «Independencia lineal» (spec 2026-12-07-curso-algebra-lineal). Un conjunto es
// dependiente cuando una combinación con pesos no todos cero da el vector cero: un vector cae en el plano de los otros, el
// polígono de flechas se cierra, una curva es múltiplo de otra. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores
// propios.
(() => {
  const sg = n => LK.menos(String(n));
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, L, T, ux, uy, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const cuadro = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 80; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 80, y = g(x); if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  const ev = c => x => c.reduce((s, a) => s * x + a, 0);
  const ptxt = (c, tex = false) => {
    const n = c.length - 1, m = tex ? '-' : '−';
    let s = '';
    c.forEach((a, i) => {
      if (!a) return;
      const k = n - i, A = Math.abs(a), t = `${A === 1 && k ? '' : A}${k === 0 ? '' : k === 1 ? 'x' : tex ? `x^${k}` : 'x²'}`;
      s += s ? ` ${a < 0 ? m : '+'} ${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return s || '0';
  };
  const vt = w => `(${w.map(sg).join(', ')})`;

  // --------------------------------------------------- el tercer vector cae en el plano de los otros dos: c = (c₁, c₂, z)
  // a y b generan un plano; se elige z. Al comprobar se ve dónde corta el plano la vertical de c.  v { z }
  //   params { a, b, c2: [c₁, c₂], ini, ok }
  const C3 = LK.p3({ cx: 170, cy: 112, u: 19, az: 35, el: 20 });
  const zPlano = p => {   // la altura del plano gen{a, b} sobre (c₁, c₂), y los pesos
    const M = LK.inv([[p.a[0], p.b[0]], [p.a[1], p.b[1]]]), [al, be] = LK.av(M, p.c2);
    return { al, be, z: LK.F.add(LK.F.mul(al, p.a[2]), LK.F.mul(be, p.b[2])).n };
  };
  XG.figura('le-aplana-tercero', {
    ini: p => ({ z: p.ini }),
    manijas: () => [{ k: 'z', min: -6, max: 6, paso: 1, et: 'z, la altura de c' }],
    ok: (v, p) => v.z === zPlano(p).z,
    sol: p => ({ z: zPlano(p).z }),
    texto: p => `$z = ${zPlano(p).z}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const s = zPlano(p), c = [...p.c2, v.z], pie = [...p.c2, s.z], O = C3.P([0, 0, 0]), bien = v.z === s.z, d = LK.det([p.a, p.b, c]);
      let h = LK.ejes3(K, C3, 3.4) + LK.plano3(K, C3, p.a, p.b, [0, 0, 0], 'fa', 1.6)
        + LK.flecha(K, ...O, ...C3.P(p.a), 'lg', 'a') + LK.flecha(K, ...O, ...C3.P(p.b), 'lg', 'b') + LK.flecha(K, ...O, ...C3.P(c), 'lo gr', 'c')
        + K.t(8, 16, `a = ${vt(p.a)}`, 's tg', 'start') + K.t(8, 34, `b = ${vt(p.b)}`, 's tg', 'start') + K.t(332, 16, `c = ${vt(c)}`, 's to', 'end');
      return h + K.f(f, K.l(...C3.P(c), ...C3.P(pie), 'lf d') + K.c(...C3.P(pie), 5, 'fo')
        + K.t(332, 34, `det[a b c] = ${LK.ftxt(d)}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 52, bien ? `c = ${LK.ftxt(s.al)}a + ${LK.ftxt(s.be)}b: dependientes` : 'c sale del plano: independientes', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}] = ${LK.ftex(LK.det([p.a, p.b, [...p.c2, v.z]]))}$`,
    aviso: (v, p) => `Con z = ${sg(v.z)} el vector c se sale del plano de a y b: los tres siguen independientes. Busca la z que anula el determinante.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------- el polígono que se cierra: a·u + b·v + w = 0 con pesos no todos cero
  // Las tres flechas van una tras otra; si la última vuelve al origen, el conjunto {u, v, w} es dependiente.  v { a, b }
  //   params { u, v, w, ini, ok }
  const PP = LK.plano({ x0: -6, x1: 7, y0: -4, y1: 7 }, 156, 126, 16);
  const cierre = p => { const M = LK.inv([[p.u[0], p.v[0]], [p.u[1], p.v[1]]]), [a, b] = LK.av(M, p.w.map(x => -x)); return { a: a.n, b: b.n }; };
  const cl = q => [Math.max(PP.x0, Math.min(PP.x1, q[0])), Math.max(PP.y0, Math.min(PP.y1, q[1]))];
  XG.figura('le-cierra-poligono', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: () => [{ k: 'a', min: -2, max: 3, paso: 1, et: 'a, el peso de u' }, { k: 'b', min: -2, max: 3, paso: 1, et: 'b, el peso de v' }],
    ok: (v, p) => { const s = cierre(p); return v.a === s.a && v.b === s.b; },
    sol: p => cierre(p),
    texto: p => { const s = cierre(p); return `$a = ${s.a}$, $b = ${s.b}$`; },
    alto: () => 280,
    dib(v, K, p, f) {
      const A = [v.a * p.u[0], v.a * p.u[1]], B = [A[0] + v.b * p.v[0], A[1] + v.b * p.v[1]], E = [B[0] + p.w[0], B[1] + p.w[1]], cerrado = !E[0] && !E[1];
      const at = q => { const c = cl(q); return [PP.X(c[0]), PP.Y(c[1])]; }, O = at([0, 0]);
      let h = LK.rejilla(K, PP, { sin: true }) + LK.flecha(K, ...O, ...at(A), 'lg gr') + LK.flecha(K, ...at(A), ...at(B), 'lo gr') + LK.flecha(K, ...at(B), ...at(E), 'lf gr', 'w')
        + K.c(...O, 5, 'fk') + K.t(8, 16, `u = ${vt(p.u)}`, 's tg', 'start') + K.t(170, 16, `v = ${vt(p.v)}`, 's to') + K.t(332, 16, `w = ${vt(p.w)}`, 's tf', 'end');
      return h + K.f(f, K.c(...at(E), 7, cerrado ? 'fo' : 'ff') + K.t(332, 202, cerrado ? 'el polígono se cierra: dependientes' : `termina en ${vt(E)}`, `s ${cerrado ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const E = [v.a * p.u[0] + v.b * p.v[0] + p.w[0], v.a * p.u[1] + v.b * p.v[1] + p.w[1]]; return `$${v.a}\\mathbf{u} + (${v.b})\\mathbf{v} + \\mathbf{w} = (${E[0]}, ${E[1]})$`; },
    aviso(v, p) {
      const s = cierre(p);
      if (v.a === s.a) return 'El peso de u ya sirve: ajusta el de v hasta que la última flecha vuelva al origen.';
      if (v.b === s.b) return 'El peso de v ya sirve: ajusta el de u hasta que la última flecha vuelva al origen.';
      return 'La última flecha no termina en el origen. Plantea las dos componentes: cada una tiene que sumar cero.';
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------- ¿qué k vuelve dependiente a un conjunto de tres polinomios de P₂?
  // p₃ = 1 + kx + x²; al comprobar se dibuja p₁ + p₂ sobre p₃ y el determinante de los coeficientes.  v { k }
  //   params { p1, p2, p3: [.., null, ..], j, ini, ok }   (j = posición del coeficiente k en p₃)
  const PK = caja(-3, 2, -4, 9, 34, 14, 56, 14);
  const conK = (p, k) => p.p3.map((c, i) => (i === p.j ? k : c));
  const kDep = p => { for (let k = -12; k <= 12; k++) if (LK.F.cero(LK.det([p.p1, p.p2, conK(p, k)]))) return k; return null; };
  const pesos3 = (p, k) => { const n = LK.nulo(LK.T([p.p1, p.p2, conK(p, k)]))[0]; return n ? n.map(q => LK.F.div(q, n[2])) : null; };
  XG.figura('le-k-dependiente', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: -4, max: 6, paso: 1, et: 'k, el coeficiente de p₃' }],
    ok: (v, p) => v.k === kDep(p),
    sol: p => ({ k: kDep(p) }),
    texto: p => `$k = ${kDep(p)}$`,
    alto: () => 260,
    dib(v, K, p, f) {
      const q3 = conK(p, v.k), d = LK.det([p.p1, p.p2, q3]), dep = LK.F.cero(d), w = pesos3(p, kDep(p));
      const mix = p.p1.map((c, i) => LK.F.add(LK.F.mul(LK.F.neg(w[0]), c), LK.F.mul(LK.F.neg(w[1]), p.p2[i])).n);
      let h = cuadro(K, PK) + curva(K, PK, ev(p.p1), 'lg') + curva(K, PK, ev(p.p2), 'lo') + curva(K, PK, ev(q3), 'la gr')
        + K.t(8, 12, `p₁ = ${ptxt(p.p1)}`, 's tg', 'start') + K.t(332, 12, `p₂ = ${ptxt(p.p2)}`, 's to', 'end') + K.t(8, 214, `p₃ = ${ptxt(q3)}`, 's ta', 'start');
      return h + K.f(f, curva(K, PK, ev(mix), 'lf d') + K.t(332, 214, `det = ${LK.ftxt(d)}`, `s ${dep ? 'to' : 'tf'}`, 'end')
        + K.t(8, 232, `${LK.ftxt(LK.F.neg(w[0]))}p₁ + ${LK.ftxt(LK.F.neg(w[1]))}p₂ = ${ptxt(mix)}`, 's tf', 'start'));
    },
    lee: (v, p) => `$p_3 = ${ptxt(conK(p, v.k), true)}$`,
    aviso: v => `Con k = ${sg(v.k)} ninguna combinación de p₁ y p₂ da p₃: los tres son independientes. Prueba sumar p₁ y p₂ con algún peso.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- ¿por qué es dependiente? o «independiente» si no lo es
  //   params { filas: [[vectores]], metas, fichas, mira, trampas, ok }
  const yD = i => 54 + i * 54;
  const MC = (cx, cy) => LK.p3({ cx, cy, u: 7, az: 35, el: 22 });
  const mini = (K, vs, cx, cy) => {
    if (vs[0].length === 2) {
      let h = K.l(cx - 22, cy, cx + 22, cy, 'lm') + K.l(cx, cy - 20, cx, cy + 20, 'lm');
      const m = Math.max(...vs.flat().map(Math.abs)) || 1;
      vs.forEach((w, i) => { h += LK.flecha(K, cx, cy, cx + w[0] * 18 / m, cy - w[1] * 18 / m, ['lg', 'lo', 'lf'][i % 3]); });
      return h;
    }
    const C = MC(cx, cy), O = C.P([0, 0, 0]), m = Math.max(...vs.flat().map(Math.abs)) || 1;
    let h = LK.ejes3(K, C, 2.6).replace(/<text[^>]*>[^<]*<\/text>/g, '');
    vs.forEach((w, i) => { const q = C.P(w.map(x => x * 2.6 / m)); h += w.some(x => x) ? LK.flecha(K, ...O, ...q, ['lg', 'lo', 'lf'][i % 3]) : K.c(...O, 4, 'ff'); });
    return h;
  };
  XG.rotula('le-por-que-depende', {
    slots: p => p.filas.map((_, i) => ({ x: 270, y: yD(i), w: 124, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yD(p.filas.length - 1) + 36,
    fondo: (K, p, f) => K.t(8, 16, '¿Independientes? Y si no, ¿por qué?', 's tm', 'start') + p.filas.map((vs, i) => {
      const y = yD(i), t = vs.map(vt);
      return (i ? K.l(8, y - 27, 332, y - 27, 'ls') : '') + K.t(8, y - 4, t.slice(0, 2).join(', ') + (t.length > 2 ? ',' : ''), 's', 'start') + (t[2] ? K.t(8, y + 13, t[2], 's', 'start') : '')
        + K.f(f, mini(K, vs, 176, y));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------- dos funciones: ¿una es múltiplo de la otra?  v { c }
  // Se dibuja g − c·f; si se vuelve la función cero para algún c, {f, g} es dependiente.
  //   params { f, g, ini, ok }   (coeficientes, mayor grado primero)
  const PM = caja(-1, 3, -6, 6, 40, 14, 66, 15);
  const cMul = p => { const i = p.f.findIndex(x => x); return LK.F.div(p.g[i], p.f[i]).n; };
  const resta = (p, c) => p.g.map((x, i) => x - c * p.f[i]);
  XG.figura('le-multiplo-funcion', {
    ini: p => ({ c: p.ini }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c, el múltiplo de f' }],
    ok: (v, p) => resta(p, v.c).every(x => !x),
    sol: p => ({ c: cMul(p) }),
    texto: p => `$c = ${cMul(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const r = resta(p, v.c), cero = r.every(x => !x);
      let h = cuadro(K, PM) + curva(K, PM, ev(p.f), 'lg') + curva(K, PM, ev(p.g), 'lo') + curva(K, PM, ev(r), 'la gr')
        + K.t(8, 12, `f = ${ptxt(p.f)}`, 's tg', 'start') + K.t(332, 12, `g = ${ptxt(p.g)}`, 's to', 'end') + K.t(8, 214, `g − (${sg(v.c)})f = ${ptxt(r)}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 214, cero ? 'g − cf ≡ 0: dependientes' : 'no es la función cero', `s ${cero ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g - (${v.c})f = ${ptxt(resta(p, v.c), true)}$`,
    aviso: v => `Con c = ${sg(v.c)} la resta no es la función cero: compara el coeficiente principal de g con el de f.`,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------- recorrer la lista: el primer vector que sobra y lo que generan todos
  //   params { vs: [v₁…v₄], metas: [sobra, generan], fichas, mira, trampas, ok }
  const CS = LK.p3({ cx: 238, cy: 92, u: 17, az: 35, el: 20 });
  XG.rotula('le-sobra-uno', {
    slots: () => [{ x: 70, y: 196, w: 100, h: 40 }, { x: 230, y: 196, w: 100, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 240,
    fondo: (K, p, f) => {
      const O = CS.P([0, 0, 0]);
      let h = LK.ejes3(K, CS, 3) + p.vs.map((w, i) => K.t(8, 22 + i * 22, `v${'₁₂₃₄'[i]} = ${vt(w)}`, `s ${['tg', 'to', 'tf', 'ta'][i]}`, 'start')
        + LK.flecha(K, ...O, ...CS.P(w), ['lg', 'lo', 'lf', 'la'][i], `v${'₁₂₃₄'[i]}`)).join('');
      h += K.t(70, 166, 'el primero que sobra', 's tm') + K.t(230, 166, 'los cuatro generan', 's tm');
      return h + K.f(f, K.t(8, 120, p.cuenta, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------ en movimiento: el robot avanza a·u y vuelve a casa con c pasos de v
  // Si u y v son paralelos, a·u + c·v = 0 con pesos no nulos: el conjunto {u, v} es dependiente.
  //   tiro { q, u, v, a, r }
  const PR = caja(-4, 8, -5, 5, 38, 12, 22, 16);
  XG.tiros('le-vuelve-casa', {
    perilla: () => ({ et: 'pasos de v', min: 0, max: 6, cara: v => v, lee: v => `${v} pasos de v` }),
    meta: t => t.r, alto: 190, ms: 1700, pie: 'Fija cuántos pasos de v y suelta el robot.',
    dib(t, v, K, p, f) {
      const O = [PR.X(0), PR.Y(0)], A = t.u.map(x => x * t.a);
      let h = cuadro(K, PR) + K.r(PR.X(0) - 9, PR.Y(0) - 9, 18, 18, 'fo', 3) + K.t(PR.X(0), PR.Y(0) + 24, 'casa', 's to')
        + LK.flecha(K, ...O, PR.X(t.u[0]), PR.Y(t.u[1]), 'lg', 'u') + LK.flecha(K, ...O, PR.X(t.v[0]), PR.Y(t.v[1]), 'lo', 'v')
        + K.t(8, 186, `${t.a} ${t.a === 1 ? 'paso' : 'pasos'} de u, ya fijos`, 's tg', 'start');
      if (v == null) return h;
      const f1 = Math.min(1, f * 2), f2 = Math.max(0, f * 2 - 1), P1 = A.map(x => x * f1), P2 = [A[0] + t.v[0] * v * f2, A[1] + t.v[1] * v * f2];
      const c = q => [Math.max(-4, Math.min(8, q[0])), Math.max(-5, Math.min(5, q[1]))], c1 = c(P1), c2 = c(P2), bien = v === t.r;
      return h + K.l(...O, PR.X(c1[0]), PR.Y(c1[1]), 'lg gr') + (f2 > 0 ? K.l(PR.X(c1[0]), PR.Y(c1[1]), PR.X(c2[0]), PR.Y(c2[1]), 'lo gr') : '')
        + K.c(PR.X(c2[0]), PR.Y(c2[1]), 6, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const e = [t.a * t.u[0] + v * t.v[0], t.a * t.u[1] + v * t.v[1]]; return `Con ${v} pasos de v el robot queda en (${sg(e[0])}, ${sg(e[1])}), no en casa.`; },
    cuenta: t => `$${t.a}(${t.u.join(', ')}) + ${t.r}(${t.v.join(', ')}) = (0, 0)$`,
  });
})();
