// Cálculo Integral · explicación de int-34 «Series alternantes» (spec 2026-12-07-curso-calculo-integral). Intuición primero: las
// sumas parciales saltan a un lado y al otro; si los saltos se achican y se van a 0, se encierran en un punto (Leibniz); la suma queda
// entre dos sumas seguidas, así que el error es menor que el salto que falta; con y sin signos (absoluta o condicional); y una
// condicional reordenada cambia de suma. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(c => SUB[+c]).join('');
  const parcial = (b, n) => { let s = 0; for (let k = 1; k <= n; k++) s += (k % 2 ? 1 : -1) * b(k); return s; };
  const regla = (K, P, y, d = 0.5) => {
    let h = K.l(P.X(P.x0), y, P.X(P.x1), y, 'lm');
    for (const t of INTK.marcas(P.x0, P.x1, d)) h += K.l(P.X(t), y - 3, P.X(t), y + 3, 'lm') + K.t(P.X(t), y + 15, nm(t, 1), 's tm');
    return h;
  };
  // Escalera de saltos: la fila k va de S₍ₖ₋₁₎ a Sₖ. Muestra hasta m saltos (m puede ser fraccionario mientras se anima).
  const escalera = (K, P, b, m, y0, dy, et = true) => {
    let h = '';
    const n = Math.floor(m + 1e-9), u = m - n;
    for (let k = 1; k <= n + (u > 0.02 ? 1 : 0); k++) {
      const a = parcial(b, k - 1), z = parcial(b, k), e = k <= n ? z : a + (z - a) * u, y = y0 + (k - 1) * dy;
      h += K.l(P.X(a), y, P.X(e), y, k % 2 ? 'la' : 'lg') + K.c(P.X(e), y, 3.5, k % 2 ? 'fa' : 'fg');
      if (et && k <= n) h += K.t(P.X(z) + (k % 2 ? 8 : -8), y + 4, `S${sub(k)}`, 's tm', k % 2 ? 'start' : 'end');
    }
    return h;
  };

  // 1 · saltos que van y vienen: bₙ = 3/(n + 2) (o, si `mal`, unos que no van a 0)
  const P1 = INTK.plano({ x0: -0.05, x1: 1.15, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 });
  const b1 = mal => n => (1 - mal) * 3 / (n + 2) + mal * (0.45 + 0.55 / n);
  const vaiven = (v, K) => {
    const b = b1(v.mal), m = v.n, n = Math.floor(m + 1e-9);
    let h = regla(K, P1, 214) + escalera(K, P1, b, m, 44, 16);
    h += K.f(v.sig, K.t(8, 18, '+ b₁ − b₂ + b₃ − b₄ + …', 's ta', 'start'));
    if (v.caja > 0.01 && n >= 2) {
      const a = parcial(b, n - 1), z = parcial(b, n);
      h += K.f(v.caja, K.r(P1.X(Math.min(a, z)), 192, Math.abs(P1.X(z) - P1.X(a)), 14, 'fn', 2) + K.t(332, 18, 'encerrada', 's to', 'end'));
    }
    h += K.f(v.S * (1 - v.mal), K.l(P1.X(0.5794), 36, P1.X(0.5794), 214, 'lo gr d') + K.t(P1.X(0.5794), 200, 'S ≈ 0.58', 's to'));
    h += K.f(v.mal, K.t(332, 18, 'bₙ → 0.45: no se cierra', 's tf', 'end'));
    return h;
  };
  // Práctica: bₙ = n/(n² + 5), ¿desde dónde bajan?
  const bp1 = n => n / (n * n + 5), PB1 = INTK.plano({ x0: 0.3, x1: 8.7, y0: 0, y1: 0.27 }, { x: 34, y: 34, w: 280, h: 150 });
  const barras1 = (v, K) => {
    let h = INTK.ejes(K, PB1, { dx: 1, dy: 0, etx: 'n', ety: '' }) + K.t(8, 18, 'bₙ = n/(n² + 5)', 's ta', 'start');
    for (let n = 1; n <= 8; n++) h += K.r(PB1.X(n) - 10, PB1.Y(bp1(n)), 20, PB1.Y(0) - PB1.Y(bp1(n)), n >= v.N ? 'fa' : 'fn', 2);
    return h;
  };

  // 2 · cuánto falta: la horquilla entre Sₙ y Sₙ₊₁
  const b2 = n => 3 / (n + 2);
  const horquilla = (v, K) => {
    const m = Math.round(v.n), a = parcial(b2, m), z = parcial(b2, m + 1);
    let h = regla(K, P1, 214) + escalera(K, P1, b2, m + v.band, 40, 15);
    h += K.f(v.band, K.r(P1.X(Math.min(a, z)), 192, Math.abs(P1.X(z) - P1.X(a)), 14, 'fn', 2));
    h += K.f(v.omit, K.l(P1.X(0.5794), 32, P1.X(0.5794), 214, 'lo gr d') + K.t(332, 18, `|S − S${sub(m)}| < b${sub(m + 1)} = ${nm(b2(m + 1))}`, 's to', 'end'));
    h += K.t(8, 18, `estás en S${sub(m)}`, 's ta', 'start');
    h += K.f(v.trampa, K.t(332, 34, `no b${sub(m)} = ${nm(b2(m))}`, 's tf', 'end'));
    return h;
  };
  // Práctica: bₙ = 2/n², tolerancia 0.05
  const bp2 = n => 2 / (n * n);
  const cota2 = (v, K) => {
    const n = v.n, c = bp2(n + 1), esc = 220 / 0.5;
    return K.t(8, 18, 'bₙ = 2/n²   tolerancia 0.05', 's ta', 'start')
      + K.t(8, 66, `S${sub(n)}: falta b${sub(n + 1)}`, 's tm', 'start') + K.r(100, 56, Math.min(c, 0.5) * esc, 14, c < 0.05 ? 'fa' : 'fg', 0)
      + K.t(8, 106, 'tolerancia', 's tm', 'start') + K.r(100, 96, 0.05 * esc, 14, 'fk', 0)
      + K.t(332, 150, `b${sub(n + 1)} = ${nm(c, 3)}`, 's tm', 'end');
  };

  // 3 · absoluta o condicional: bₙ = 1/(3nᵉ)
  const CA = { x: 34, y: 34, w: 280, h: 70 }, CB = { x: 34, y: 124, w: 280, h: 70 };
  const dos = (v, K) => {
    const e = v.e, A = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 0.36 }, CA), B = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 1.6 }, CB);
    let sa = 0, sb = 0; const pa = [], pb = [];
    for (let n = 1; n <= 40; n++) { const t = 1 / (3 * n ** e); sa += (n % 2 ? 1 : -1) * t; sb += t; pa.push([A.X(n), A.Y(sa)]); pb.push([B.X(n), B.Y(Math.min(sb, 1.6))]); }
    let h = K.r(CA.x, CA.y, CA.w, CA.h, 'fn', 4) + K.pl(pa, 'la gr') + K.t(CA.x + 6, CA.y + 14, e < 1.5 ? 'con signos: Σ(−1)ⁿ⁺¹/(3n)' : 'con signos: Σ(−1)ⁿ⁺¹/(3n²)', 's ta', 'start');
    h += K.f(v.abs, K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 4) + K.pl(pb, 'lg gr') + K.t(CB.x + 6, CB.y + 14, e < 1.5 ? 'sin signos: Σ 1/(3n)' : 'sin signos: Σ 1/(3n²)', 's tg', 'start'));
    const et = Math.round(v.et);
    if (et) h += K.t(332, 18, ['', 'condicional', 'absoluta', 'absoluta ⇒ converge'][et], `s ${et === 1 ? 'tf' : 'to'}`, 'end');
    return h;
  };
  // Práctica: el menor p (de 0.5 en 0.5) con convergencia absoluta
  const PP = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 8 }, { x: 34, y: 34, w: 280, h: 140 });
  const absP = (v, K) => {
    let s = 0; const pts = [];
    for (let n = 1; n <= 40; n++) { s += 1 / n ** v.p; pts.push([PP.X(n), PP.Y(Math.min(s, 8))]); }
    return INTK.ejes(K, PP, { dx: 10, dy: 2, etx: 'n', ety: '' }) + K.pl(pts, 'lg gr') + K.t(8, 18, `Σ 1/nᵖ con p = ${nm(v.p, 1)}`, 's tg', 'start');
  };

  // 4 · reordenar: p positivos y q negativos de 1 − 1/2 + 1/3 − …
  const reord = (p, q, bloques) => {
    const pts = []; let s = 0, i = 0, j = 0, t = 0;
    for (let b = 0; b < bloques; b++) {
      for (let k = 0; k < p; k++) { i++; s += 1 / (2 * i - 1); t++; pts.push([t / (p + q), s]); }
      for (let k = 0; k < q; k++) { j++; s -= 1 / (2 * j); t++; pts.push([t / (p + q), s]); }
    }
    return pts;
  };
  const PR = INTK.plano({ x0: 0, x1: 24, y0: 0, y1: 1.5 }, { x: 34, y: 34, w: 280, h: 160 });
  const orden = (v, K) => {
    const p = Math.max(1, Math.round(v.p));
    let h = INTK.ejes(K, PR, { dx: 4, dy: 0.5, etx: '', ety: 'S' }) + K.t(PR.X(24), PR.Y(0) + 28, 'bloques', 's tm', 'end');
    h += K.l(PR.X(0), PR.Y(Math.log(2)), PR.X(24), PR.Y(Math.log(2)), 'lm d') + K.t(PR.X(24), PR.Y(Math.log(2)) + 14, 'ln 2 ≈ 0.69', 's tm', 'end');
    h += K.pl([[PR.X(0), PR.Y(0)], ...reord(p, 1, 24).map(([x, y]) => [PR.X(x), PR.Y(y)])], 'la gr');
    h += K.t(8, 18, p === 1 ? '1 − 1/2 + 1/3 − 1/4 + …' : '1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + …', 's ta', 'start');
    h += K.f(v.sep, K.t(332, 34, 'positivos → ∞, negativos → −∞', 's tf', 'end'));
    h += K.f(v.lin, K.l(PR.X(0), PR.Y(1.5 * Math.log(2)), PR.X(24), PR.Y(1.5 * Math.log(2)), 'lo gr d') + K.t(PR.X(24), PR.Y(1.5 * Math.log(2)) - 6, '1.5·ln 2 ≈ 1.04', 's to', 'end'));
    h += K.f(v.abs, K.t(332, 34, 'absoluta: el orden no importa', 's to', 'end'));
    return h;
  };
  const PQ = INTK.plano({ x0: 0, x1: 20, y0: -0.2, y1: 1.2 }, { x: 34, y: 34, w: 280, h: 150 });
  const ordenQ = (v, K) => {
    const q = v.q;
    let h = INTK.ejes(K, PQ, { dx: 4, dy: 0.5, etx: '', ety: 'S' }) + K.t(PQ.X(20), PQ.Y(-0.2) + 14, 'bloques', 's tm', 'end');
    h += K.l(PQ.X(0), PQ.Y(0.35), PQ.X(20), PQ.Y(0.35), 'lo gr d') + K.t(PQ.X(20), PQ.Y(0.35) - 6, 'meta ≈ 0.35', 's to', 'end');
    h += K.pl([[PQ.X(0), PQ.Y(0)], ...reord(1, q, 20).map(([x, y]) => [PQ.X(x), PQ.Y(y)])], 'la gr');
    return h + K.t(8, 18, `1 positivo y luego ${q} negativo${q > 1 ? 's' : ''}`, 's ta', 'start');
  };

  // Problema: el péndulo que se amortigua; vaivenes de 0.8ⁿ⁻¹ m
  const PN = INTK.plano({ x0: -0.05, x1: 1.1, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 });
  const bpen = n => 0.8 ** (n - 1), Spen = 1 / 1.8;
  const pendulo = (v, K) => {
    const n = v.n, x = parcial(bpen, n), c = bpen(n + 1);
    let h = regla(K, PN, 150) + K.t(8, 18, `tras ${n} vaivenes`, 's ta', 'start');
    h += K.r(PN.X(x - c), 112, Math.max(1, PN.X(x + c) - PN.X(x - c)), 12, c < 0.1 ? 'fa' : 'fg', 0) + K.t(8, 106, `falta un vaivén de ${nm(c, 3)} m`, 's tm', 'start');
    h += K.l(PN.X(x), 60, PN.X(x), 150, 'lm') + K.c(PN.X(x), 60, 8, 'fa') + K.l(PN.X(x), 30, PN.X(x), 52, 'lm');
    return h + K.t(332, 18, 'meta: menos de 0.1 m', 's tm', 'end');
  };

  xpLec('int-34', [
    ['Saltos que van y vienen',
      xpMira('dibujo', 'En una serie **alternante** los signos se turnan y las sumas parciales saltan a un lado y al otro.', { dib: vaiven, v: { n: 0, sig: 0, caja: 0, S: 0, mal: 0 }, alto: 232 }, [
        ['Una serie alternante cambia de signo en cada término: suma, resta, suma, resta…', { sig: 1 }, '$\\sum (-1)^{n+1} b_n,\\ b_n > 0$'],
        ['Cada suma parcial es un salto: a la derecha, luego a la izquierda, cada vez más corto.', { n: 4 }],
        ['Si los saltos se achican, cada vaivén cae dentro del anterior: las sumas quedan encerradas.', { n: 7, caja: 1 }],
        ['Si además los saltos se van a 0, el encierro se cierra en un punto: la suma S.', { n: 10, S: 1, caja: 0 }],
        ['Esa es la prueba de Leibniz. Basta que bₙ baje desde algún n: los primeros términos no cambian nada.', { sig: 0 }, '$b_{n+1} \\le b_n,\\ b_n \\to 0 \\Rightarrow$ converge'],
        ['Ojo: si bₙ no va a 0, los saltos no se achican y la serie diverge aunque alterne.', { mal: 1, S: 0 }],
      ], 'Leibniz: si $b_n$ baja (desde algún $n$) y $b_n \\to 0$, la serie alternante converge.'),
      xpHaz('dibujo', 'Arrastra la bandera **N** al primer $n$ desde el que las barras de $b_n = \\tfrac{n}{n^2+5}$ ya nunca suben.', {
        dib: barras1, v: { N: 6 }, metas: { N: 2 }, alto: 232,
        manijas: [{ k: 'N', min: 1, max: 8, paso: 1, rot: () => 'N', en: v => [PB1.X(v.N), PB1.Y(0) + 34], de: x => PB1.x(x) }],
        lee: v => `$b_{${v.N}} \\approx ${nm(bp1(v.N), 3)}$`,
        dice: v => (v.N === 2 ? 'Eso: b₁ ≈ 0.17 < b₂ ≈ 0.22 y desde ahí siempre bajan.' : v.N < 2 ? 'En n = 1 todavía suben: b₁ < b₂.' : 'Desde ahí bajan, pero ya bajaban antes.') },
        '$b_1 = \\tfrac{1}{6} < b_2 = \\tfrac{2}{9}$, y desde $n = 2$ cada término es menor que el anterior.')],
    ['Cuánto falta para la suma',
      xpMira('dibujo', 'La suma $S$ siempre queda entre dos sumas parciales **seguidas**.', { dib: horquilla, v: { n: 4, band: 0, omit: 0, trampa: 0 }, alto: 232 }, [
        ['Tras cuatro saltos estamos en S₄. ¿Qué tan lejos queda la suma S?', {}],
        ['El próximo salto, b₅, nos lleva al otro lado de S: S queda entre S₄ y S₅.', { band: 1 }],
        ['Entonces la distancia de S₄ a S es menor que ese salto que faltaba.', { omit: 1 }, '$|S - S_n| < b_{n+1}$'],
        ['Más saltos, horquilla más estrecha: tras ocho saltos el error ya es menor que b₉.', { n: 8 }],
        ['Trampa común: la cota no es el último término sumado sino el primero que falta.', { trampa: 1 }],
      ], 'El error de cortar en $S_n$ es menor que el primer término omitido: $|S - S_n| < b_{n+1}$.'),
      xpHaz('dibujo', 'Para $\\sum (-1)^{n+1}\\tfrac{2}{n^2}$, desliza **n** al menor número de términos que asegura un error menor que **0.05**.', {
        dib: cota2, v: { n: 1 }, metas: { n: 6 }, alto: 210,
        manijas: [{ k: 'n', min: 1, max: 10, paso: 1, et: 'términos sumados' }],
        lee: v => `$b_{${v.n + 1}} = \\tfrac{2}{${(v.n + 1) ** 2}} \\approx ${nm(bp2(v.n + 1), 3)}$`,
        dice: v => (v.n === 6 ? 'Eso: b₇ = 2/49 ≈ 0.041 < 0.05, y b₆ ≈ 0.056 no alcanzaba.' : v.n < 6 ? 'El término que falta aún es mayor que 0.05.' : 'Basta, pero con menos también alcanza.') },
        'Se busca el primer $b_{n+1} = \\tfrac{2}{(n+1)^2} < 0.05$: $(n+1)^2 > 40$, así que $n + 1 = 7$ y $n = 6$.')],
    ['Con signos y sin signos',
      xpMira('dibujo', 'Quitar los signos dice qué tan **firme** es la convergencia.', { dib: dos, v: { e: 1, abs: 0, et: 0 }, alto: 210 }, [
        ['Con signos, la serie de 1/(3n) converge por Leibniz: sus sumas se encierran.', {}],
        ['Sin signos, Σ 1/(3n) es un tercio de la armónica: crece sin parar.', { abs: 1 }],
        ['Converge con signos pero no sin ellos: eso se llama convergencia condicional.', { et: 1 }, '$\\sum a_n$ converge, $\\sum |a_n|$ diverge'],
        ['Con 1/(3n²) los valores absolutos también convergen: convergencia absoluta.', { e: 2, et: 2 }, '$\\sum |a_n|$ converge'],
        ['Si Σ|aₙ| converge, la serie converge sin importar los signos, alternen o no.', { et: 3 }],
      ], 'Absoluta: $\\sum |a_n|$ converge. Condicional: $\\sum a_n$ converge pero $\\sum |a_n|$ no.'),
      xpHaz('dibujo', 'En $\\sum (-1)^{n+1}\\tfrac{1}{n^p}$, con $p$ de 0.5 en 0.5, desliza **p** al **menor** valor con convergencia **absoluta**.', {
        dib: absP, v: { p: 0.5 }, metas: { p: 1.5 }, alto: 230,
        manijas: [{ k: 'p', min: 0.5, max: 3, paso: 0.5, et: 'exponente p' }],
        lee: v => `$p = ${v.p}$`,
        dice: v => (v.p === 1.5 ? 'Eso: Σ 1/n^1.5 es una serie p con p > 1, converge.' : v.p < 1.5 ? 'Con p ≤ 1 la serie sin signos diverge: es condicional.' : 'Es absoluta, pero hay un p menor que también.') },
        'La serie sin signos es una serie $p$: converge solo si $p > 1$. De 0.5 en 0.5, el menor es $p = 1.5$.')],
    ['Cambiar el orden',
      xpMira('dibujo', 'En una serie condicional el **orden** de los términos cambia la suma.', { dib: orden, v: { p: 1, sep: 0, lin: 0, abs: 0 }, alto: 232 }, [
        ['La serie 1 − 1/2 + 1/3 − 1/4 + … suma ln 2 ≈ 0.69, pero solo condicionalmente.', {}],
        ['Sus positivos solos suman infinito, y sus negativos también: todo depende del orden.', { sep: 1 }],
        ['Tomemos dos positivos por cada negativo: 1 + 1/3 − 1/2 + 1/5 + 1/7 − 1/4 + …', { p: 2, sep: 0 }],
        ['Mismos términos, otra suma: la curva se aplana en 1.5·ln 2 ≈ 1.04.', { lin: 1 }, '$\\tfrac{3}{2}\\ln 2 \\neq \\ln 2$'],
        ['Con una serie absolutamente convergente esto no pasa: cualquier orden da la misma suma.', { abs: 1 }],
      ], 'Una condicional reordenada puede sumar otra cosa; una absoluta suma lo mismo en cualquier orden.'),
      xpHaz('dibujo', 'Reordena $1 - \\tfrac{1}{2} + \\tfrac{1}{3} - \\cdots$ con **1** positivo y luego **q** negativos. Desliza q hasta que la suma se aplane en la meta.', {
        dib: ordenQ, v: { q: 1 }, metas: { q: 2 }, alto: 240,
        manijas: [{ k: 'q', min: 1, max: 4, paso: 1, et: 'negativos por cada positivo' }],
        lee: v => `$q = ${v.q}$`,
        dice: v => (v.q === 2 ? 'Eso: con dos negativos por positivo la suma baja a la mitad de ln 2.' : v.q < 2 ? 'La suma se queda arriba de la meta: faltan negativos.' : 'Bajó de más: sobran negativos.') },
        'Con un positivo y dos negativos, la suma baja a $\\tfrac{1}{2}\\ln 2 \\approx 0.35$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un péndulo se mueve 1 m a la derecha, 0.8 m a la izquierda, 0.64 a la derecha… Desliza **n** al menor número de vaivenes que lo deja a menos de **0.1 m** de donde se detiene.', {
        dib: pendulo, v: { n: 1 }, metas: { n: 11 }, alto: 210,
        manijas: [{ k: 'n', min: 1, max: 15, paso: 1, et: 'vaivenes' }],
        lee: v => `$|S - S_{${v.n}}| < 0.8^{${v.n}} \\approx ${nm(0.8 ** v.n, 3)}$`,
        dice: v => (v.n === 11 ? 'Eso: el vaivén que falta mide 0.8¹¹ ≈ 0.086 m, menos que 0.1.' : v.n < 11 ? 'El vaivén que falta todavía mide 0.1 m o más.' : 'Basta, pero con menos vaivenes también alcanza.') },
        'Tras $n$ vaivenes falta uno de $0.8^n$ m: $0.8^{10} \\approx 0.107$ no alcanza y $0.8^{11} \\approx 0.086$ sí.')],
  ], 'Alternante: Leibniz da la convergencia, $b_{n+1}$ acota el error, y absoluta o condicional decide si el orden importa.');
}
