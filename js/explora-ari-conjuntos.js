// Aritmética · «Conjuntos» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde cero, con los ejercicios
// intercalados (`practica`). Valeria («Vale») organiza su mochila, la tienda, la cancha y las encuestas del colegio. Los ejemplos
// son propios: no repiten los de los ejercicios, la evaluación, el gimnasio ni los videos. Reemplaza las explicaciones viejas de
// alg-0a, alg-0b y alg-0c (este archivo carga después).
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const cl = x => Math.max(0, Math.min(1, x));
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 200) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const ancho = t => Math.max(30, String(t).length * 7 + 16);
  // Ficha con su rótulo. cls: relleno; tc: color de la letra.
  const chip = (K, x, y, t, cls = 'fc', tc = '') => { const w = ancho(t); return K.r(x - w / 2, y - 12, w, 24, cls, 12) + K.t(x, y + 4, t, `s ${tc}`); };
  const pie = (K, v, y) => K.t(170, 20, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  // Vale: cabeza, pelo, cuerpo y cara. cara 1 = feliz, 0 = pensando.
  const vale = (K, x, y, cara = 1) => K.p([[x - 13, y + 44], [x + 13, y + 44], [x + 9, y + 16], [x - 9, y + 16]], 'fa') +
    K.c(x, y, 12, 'fc') + K.arc(x, y, 13, 20, 160, 'la gr') + K.c(x - 4, y - 1, 1.6, 'fk') + K.c(x + 4, y - 1, 1.6, 'fk') +
    (cara ? K.arc(x, y + 2, 5, 200, 340, 'la') : K.l(x - 4, y + 6, x + 4, y + 5, 'la'));
  const amigo = (K, x, y, cara = 1) => K.p([[x - 13, y + 44], [x + 13, y + 44], [x + 9, y + 16], [x - 9, y + 16]], 'fg') +
    K.c(x, y, 12, 'fc') + K.l(x - 10, y - 8, x + 10, y - 8, 'la gr') + K.c(x - 4, y - 1, 1.6, 'fk') + K.c(x + 4, y - 1, 1.6, 'fk') +
    (cara ? K.arc(x, y + 2, 5, 200, 340, 'la') : K.l(x - 4, y + 6, x + 4, y + 5, 'la'));
  const membrana = (K, x, y, rx, ry, nombre, cls = 'fa') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>` +
    K.t(x - rx + 14, y - ry + 14, nombre, 'b ta');
  const elipse = (K, x, y, rx, ry, cls = 'fn') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>`;

  // ------------------------------------------------------------------------------------------------- escenas
  // Mesa y membrana: los objetos pasan uno por uno; los que cumplen entran. cfg { items: [[t, entra]], nombre }. v { m, t, r }
  const mesa = cfg => (v, K) => {
    const n = cfg.items.length, m = v.m || 0;
    let h = pie(K, v, 192) + membrana(K, 214, 80, 108, 46, cfg.nombre) + vale(K, 46, 64, 1) + K.l(14, 138, 326, 138, 'ls gr');
    let dentro = 0;
    cfg.items.forEach(([t, si], i) => {
      const x0 = 34 + i * (272 / Math.max(1, n - 1)), y0 = 158, p = cl(m - i);
      if (si) {
        const j = dentro++, x1 = 214 + ((j % 3) - 1) * 64, y1 = 70 + Math.floor(j / 3) * 28;
        h += chip(K, K.lerp(x0, x1, p), K.lerp(y0, y1, p), t, p > 0.95 ? 'fg' : 'fc');
      } else h += chip(K, x0, y0, t, 'fc d', p > 0.95 ? 'tm' : '') + (p > 0.95 ? K.t(x0, y0 - 18, '✗', 's tf') : '');
    });
    return h;
  };
  // Dos amigos hacen la lista de una regla: si coinciden, la regla define un conjunto. cfg [{ regla, a, b }]. v { c, f, t, r }
  const jueces = cfg => (v, K) => {
    const c = cfg[Math.max(0, Math.min(cfg.length - 1, N(v.c)))], f = cl(v.f), igual = c.a.join() === c.b.join();
    let h = pie(K, v, 194) + K.t(170, 46, `«${c.regla}»`, 'b ta') + vale(K, 40, 74, igual || f < 0.9 ? 1 : 0) + amigo(K, 300, 74, igual || f < 0.9 ? 1 : 0);
    h += K.f(f, K.r(70, 62, 86, 104, 'fc', 8) + c.a.map((t, i) => K.t(113, 82 + i * 20, t, 's')).join('') +
      K.r(184, 62, 86, 104, 'fc', 8) + c.b.map((t, i) => K.t(227, 82 + i * 20, t, 's')).join(''));
    if (f > 0.95) h += igual ? K.t(170, 182, '✓ las listas coinciden', 's to') : K.t(170, 182, '✗ las listas no coinciden', 's tf');
    return h;
  };
  // La puerta del conjunto: un visitante llega, entra si pertenece y rebota si no. cfg { nombre, dentro, visitas: [[t, si]] }. v { k, f, t, r }
  const puerta = cfg => (v, K) => {
    const k = Math.max(0, Math.min(cfg.visitas.length - 1, N(v.k))), [t, si] = cfg.visitas[k], f = cl(v.f);
    let h = pie(K, v, 194) + membrana(K, 130, 98, 112, 62, cfg.nombre);
    cfg.dentro.forEach((e, i) => { h += chip(K, 74 + (i % 4) * 38, 80 + Math.floor(i / 4) * 34, e, 'fg'); });
    h += K.r(250, 66, 6, 64, 'fz', 2) + K.t(253, 58, 'puerta', 's tm');
    const x = si ? K.lerp(312, 212, f) : 312 - 50 * Math.sin(f * Math.PI);
    h += chip(K, x, 98, t, si && f > 0.95 ? 'fg' : 'fc');
    if (f > 0.95) h += K.t(296, 150, si ? `${t} ∈ ${cfg.nombre}` : `${t} ∉ ${cfg.nombre}`, `b ${si ? 'to' : 'tf'}`);
    return h;
  };
  // Una fila de números y las llaves que se llenan con los que cumplen. cfg { de, a, cumple(x), regla, puerta }. v { k, t, r }
  const fila = cfg => (v, K) => {
    const xs = rango(cfg.a - cfg.de + 1).map(i => cfg.de + i), si = xs.filter(cfg.cumple), k = v.k || 0, w = 300 / xs.length;
    let h = pie(K, v, 194);
    if (cfg.puerta) h += K.r(126, 92, 88, 26, 'fz', 6) + K.t(170, 110, cfg.puerta, 's') + vale(K, 46, 52, 1) + K.t(46, 118, 'Vale revisa', 's tm');
    else h += vale(K, 28, 48, 1) + K.l(14, 132, 326, 132, 'ls');
    const puestos = si.filter((_, i) => i < Math.floor(k + 1e-6));
    h += K.t(170, cfg.puerta ? 70 : 74, `{ ${puestos.join(', ')}${puestos.length ? ' ' : ''}}`, 'B ta');
    xs.forEach((x, i) => {
      const j = si.indexOf(x), p = j >= 0 ? cl(k - j) : 0, cx = 20 + (i + 0.5) * w;
      h += K.r(cx - w / 2 + 2, 140, w - 4, 26, j >= 0 && p > 0.95 ? 'fg' : 'fc', 6) + K.t(cx, 158, x, 's');
      if (j >= 0 && p > 0.05 && p < 0.95) h += K.ar(cx, 136, 170, cfg.puerta ? 82 : 86, 'lg');
    });
    return h;
  };
  // Lista en el celular y conjunto al lado. cfg { pasos: [[lista…]], orden }. v { k, t, r }
  const lista = cfg => (v, K) => {
    const L = cfg.pasos[Math.max(0, Math.min(cfg.pasos.length - 1, N(v.k)))], set = cfg.orden.filter(c => L.includes(c));
    let h = pie(K, v, 194) + K.r(30, 34, 108, 146, 'fz', 14) + K.r(38, 46, 92, 118, 'fc', 6) + K.c(84, 172, 4, 'fn');
    L.forEach((c, i) => { h += K.t(84, 64 + i * 20, `${i + 1}. ${c}`, 's'); });
    h += membrana(K, 246, 104, 82, 58, 'P');
    set.forEach((c, i) => { h += chip(K, 246 + ((i % 2) ? 32 : -32), 92 + Math.floor(i / 2) * 32, c, 'fg'); });
    return h + K.t(246, 34, `n(P) = ${set.length}`, 'b to');
  };
  // Pizarra de errores: cada renglón, lo mal hecho tachado y al lado lo bien hecho. cfg [[mal, bien]]. v { k, t, r }
  const pizarra = cfg => (v, K) => {
    const k = v.k || 0;
    let h = pie(K, v, 194) + K.r(14, 32, 312, 142, 'fz', 8) + K.t(96, 50, 'así no', 's tf') + K.t(254, 50, 'así sí', 's to');
    cfg.forEach(([mal, bien], i) => {
      const y = 76 + i * 28, f = cl(k - i);
      h += K.f(f, K.t(96, y, mal, 's') + K.l(96 - mal.length * 3.2, y - 4, 96 + mal.length * 3.2, y - 4, 'lf') + K.ar(166, y - 4, 186, y - 4, 'lm') + K.t(254, y, bien, 's to'));
    });
    return h;
  };
  // Tres cajas: vacía, con un elemento y con una caja vacía adentro. v { k, t, r }
  const cajas = (v, K) => {
    const k = v.k || 0, caja = (x, f, adentro, et, nota) => K.f(f, K.p([[x - 38, 82], [x + 38, 82], [x + 32, 146], [x - 32, 146]], 'fc') +
      K.l(x - 44, 82, x + 44, 82, 'la gr') + adentro + K.t(x, 168, et, 'b ta') + K.t(x, 50, nota, 's tm'));
    return pie(K, v, 194) +
      caja(62, cl(k), '', '{ } = ∅', 'vacío') +
      caja(170, cl(k - 1), K.c(170, 122, 14, 'fG') + K.t(170, 126, '☀', 's'), '{Sol}', 'unitario') +
      caja(278, cl(k - 2), K.p([[262, 108], [294, 108], [290, 140], [266, 140]], 'fz') + K.l(258, 108, 298, 108, 'la'), '{∅}', 'una caja vacía');
  };
  // Finito, infinito y universal. v { k, u, t, r }
  const infinito = (v, K) => {
    const k = v.k || 0, u = cl(v.u);
    let h = pie(K, v, 194) + K.f(u, K.r(10, 30, 320, 146, 'fn ls', 10) + K.t(24, 48, 'U', 'b tg'));
    h += K.f(cl(k), K.p([[34, 96], [134, 96], [124, 144], [44, 144]], 'fc') + rango(4).map(i => K.c(56 + i * 20, 118, 8, 'fg')).join('') + K.t(84, 164, 'finito: 4', 's'));
    h += K.f(cl(k - 1), K.l(160, 120, 322, 120, 'la') + rango(7).map(i => K.c(170 + i * 22, 120, 5, i < Math.min(7, 2 + (k - 1) * 3) ? 'fG' : 'fc')).join('') +
      K.t(318, 108, '…', 'b') + K.t(240, 164, 'infinito: no se acaba', 's'));
    return h;
  };
  // Estante: un conjunto chico entra en el grande; otro deja una pata afuera. cfg { B, A, C }. v { s, c, t, r }
  const estante = cfg => (v, K) => {
    const s = cl(v.s), c = cl(v.c);
    let h = pie(K, v, 194) + membrana(K, 196, 104, 124, 66, 'B');
    cfg.B.forEach((e, i) => { if (!cfg.A.includes(e)) h += chip(K, 150 + (i % 2) * 96, 70 + Math.floor(i / 2) * 64, e, 'fc'); });
    const ax = K.lerp(-60, 196, s);
    if (s > 0.01) h += elipse(K, ax, 104, 54, 34, 'fg') + K.t(ax - 34, 84, 'A', 's tg') + cfg.A.map((e, i) => chip(K, ax + (i ? 24 : -24), 106, e, 'fc')).join('');
    if (c > 0.01) {
      const cx = K.lerp(380, 290, c);
      h += elipse(K, cx, 154, 52, 24, 'ff') + K.t(cx + 40, 136, 'C', 's tf') + chip(K, cx - 22, 156, cfg.C[0], 'fc') + chip(K, cx + 24, 156, cfg.C[1], c > 0.95 ? 'ff' : 'fc');
    }
    return h;
  };
  // Dos palabras, dos conjuntos: flechas de ida y vuelta. v { k, t, r }
  const espejo = (v, K) => {
    const k = v.k || 0, A = ['s', 'a', 'l'];
    let h = pie(K, v, 194) + K.t(84, 46, 'SALA', 'b') + K.t(256, 46, 'ALAS', 'b');
    h += membrana(K, 84, 108, 66, 46, 'A') + membrana(K, 256, 108, 66, 46, 'B');
    A.forEach((e, i) => { h += K.f(cl(k), chip(K, 60 + i * 24, 112, e, 'fg') + chip(K, 232 + i * 24, 112, e, 'fg')); });
    h += K.f(cl(k - 1), K.ar(152, 92, 188, 92, 'lo') + K.t(170, 84, 'A ⊆ B', 's to'));
    h += K.f(cl(k - 2), K.ar(188, 128, 152, 128, 'lo') + K.t(170, 146, 'B ⊆ A', 's to'));
    h += K.f(cl(k - 3), K.t(170, 172, 'A = B', 'B to'));
    return h;
  };
  // Árbol de decisiones: cada topping va o no va. v { k, t, r }
  const arbol = (v, K) => {
    const k = v.k || 0, top = ['c', 'f', 'n'], X = (L, i) => 20 + (i + 0.5) * 300 / 2 ** L, Y = L => 40 + L * 38;
    let h = pie(K, v, 194);
    const et = (L, i) => { const s = top.filter((_, j) => j < L && !((i >> (L - 1 - j)) & 1)).join(''); return s || '∅'; };
    for (let L = 0; L <= 3; L++) {
      const f = L ? cl(k - L + 1) : 1;
      for (const i of rango(2 ** L)) {
        if (L) h += K.f(f, K.l(X(L - 1, i >> 1), Y(L - 1) + 10, X(L, i), Y(L) - 10, i & 1 ? 'lm d' : 'lg'));
        h += K.f(f, chip(K, X(L, i), Y(L), et(L, i), L === 3 ? 'fg' : 'fc'));
      }
      if (L) h += K.f(f, K.t(326, Y(L) + 4, `${2 ** L}`, 's tm', 'end'));
    }
    return h;
  };
  // Diagrama de Venn de dos conjuntos con zonas que se pintan. cfg { na, nb, els: [[t, z]] } con z en a, i, b, o.
  // v { k: fichas que ya entraron, op: zonas pintadas ('a i b o' en cualquier combinación), t, r }
  const venn = cfg => (v, K) => {
    const x1 = 138, x2 = 202, y0 = 100, R = 64, d = x2 - x1, hh = Math.sqrt(R * R - d * d / 4), xm = (x1 + x2) / 2;
    const P = `${K.n(xm)} ${K.n(y0 - hh)}`, Q = `${K.n(xm)} ${K.n(y0 + hh)}`, path = (dd, c) => `<path class="xf ${c}" d="${dd}"/>`;
    const Z = { i: `M${P} A${R} ${R} 0 0 1 ${Q} A${R} ${R} 0 0 1 ${P}Z`, a: `M${P} A${R} ${R} 0 1 0 ${Q} A${R} ${R} 0 0 1 ${P}Z`, b: `M${P} A${R} ${R} 0 1 1 ${Q} A${R} ${R} 0 0 0 ${P}Z` };
    const op = (v.op || '').split(' ').filter(Boolean);
    let h = pie(K, v, 194) + K.r(12, 28, 316, 146, op.includes('o') ? 'fg' : 'fc', 8) + K.t(24, 166, 'U', 's tm', 'start');
    if (op.includes('o')) h += K.c(x1, y0, R, 'fop') + K.c(x2, y0, R, 'fop');
    for (const z of ['a', 'i', 'b']) if (op.includes(z)) h += path(Z[z], 'fg');
    h += K.arc(x1, y0, R, 0, 360, 'la') + K.arc(x2, y0, R, 0, 360, 'la') + K.t(40, 50, cfg.na, 's ta', 'start') + K.t(300, 50, cfg.nb, 's ta', 'end');
    const lugar = { a: [x1 - 34, y0], i: [xm, y0], b: [x2 + 34, y0], o: [292, 150] }, cuenta = { a: 0, i: 0, b: 0, o: 0 }, tot = { a: 0, i: 0, b: 0, o: 0 };
    cfg.els.forEach(([, z]) => { tot[z]++; });
    cfg.els.forEach(([t, z], i) => {
      const j = cuenta[z]++, [x, y] = lugar[z], yy = z === 'o' ? y - j * 26 : y + (j - (tot[z] - 1) / 2) * 26;
      h += K.f(cl((v.k || 0) - i), chip(K, z === 'o' ? x - j * 0 : x, yy, t, 'fc'));
    });
    return h;
  };
  // Venn de tres conjuntos: ocho zonas. cfg { na, nb, nc, els: [[t, zona 0–7]] }. v { k, z, t, r }
  const venn3 = cfg => (v, K) => {
    const A = [134, 86], B = [206, 86], C = [170, 142], R = 54;
    const lugar = [[300, 44], [100, 66], [240, 66], [170, 62], [170, 178], [132, 128], [208, 128], [170, 106]];
    let h = pie(K, v, 214) + K.r(12, 28, 316, 168, 'fc', 8) + K.t(22, 190, 'U', 's tm', 'start');
    h += elipse(K, A[0], A[1], R, R, 'fa') + elipse(K, B[0], B[1], R, R, 'fg') + elipse(K, C[0], C[1], R, R, 'fo');
    h += K.t(56, 44, cfg.na, 's ta') + K.t(286, 98, cfg.nb, 's tg') + K.t(250, 186, cfg.nc, 's to');
    cfg.els.forEach(([t, z], i) => { h += K.f(cl((v.k || 0) - i), chip(K, lugar[z][0], lugar[z][1], t, 'fc')); });
    h += K.f(cl(v.z), lugar.map(([x, y], i) => (cfg.els.some(([, z]) => z === i) ? '' : K.c(x, y, 9, 'fG') + K.t(x, y + 4, i + 1, 's'))).join(''));
    return h;
  };

  // ============================================================================================= 1 · qué es un conjunto
  const mochila = mesa({ nombre: 'M', items: [['cuaderno', 1], ['balón', 0], ['lápiz', 1], ['gorra', 0], ['regla', 1], ['borrador', 1]] });
  xpLec('alg-0a', [
    ['Desde cero: juntar cosas',
      mira(mochila, 'Vale empaca su **mochila** para el colegio. Mira cómo nace un conjunto.', { m: 0, t: 'la mesa de Vale', r: '' }, [
        ['En la mesa hay seis cosas. Vale solo empaca las que usa en clase.', { t: 'útiles de clase' }],
        ['El cuaderno sirve en clase: entra a la mochila M.', { m: 1, r: 'cuaderno: adentro' }],
        ['El balón no es un útil de clase: se queda en la mesa.', { m: 2, r: 'balón: afuera' }],
        ['Lápiz adentro, gorra afuera, regla y borrador adentro.', { m: 6, r: 'cuatro adentro' }],
        ['Lo que quedó adentro es un conjunto: una colección de cosas que cumplen algo.', { t: 'el conjunto M', r: 'M = {cuaderno, lápiz, regla, borrador}' }],
        ['Cada cosa que está adentro se llama elemento del conjunto.', { t: 'cuatro elementos' }],
      ], 'Conjunto: una colección de cosas. Cada una de ellas es un elemento.'),
      mira(mesa({ nombre: 'F', items: [['rosa', 1], ['tulipán', 1], ['piedra', 0], ['girasol', 1], ['hoja', 0]] }), 'Otra colección, ahora en el jardín del colegio: **flores**.', { m: 0, t: 'el jardín', r: '' }, [
        ['Vale arma el conjunto F de las flores que ve en el jardín.', { t: 'flores del jardín' }],
        ['Rosa y tulipán son flores: entran.', { m: 2, r: 'rosa, tulipán' }],
        ['La piedra no es una flor: se queda afuera, aunque esté en el jardín.', { m: 3, r: 'piedra: afuera' }],
        ['El girasol entra. La hoja es de una planta, pero no es una flor.', { m: 5, r: 'F = {rosa, tulipán, girasol}' }],
        ['Un conjunto se nombra con mayúscula y se escribe entre llaves.', { t: 'mayúscula y llaves' }],
      ], 'Los conjuntos se nombran con mayúsculas y sus elementos van entre llaves.'),
      xpHaz('conjunto', 'Arma el conjunto E de las cosas que sirven **para escribir**. Arrastra solo esas.',
        { nombre: 'E', items: ['lápiz', 'balón', 'esfero', 'gorra', 'marcador'], meta: ['lápiz', 'esfero', 'marcador'], pista: 'Pregúntale a cada cosa: ¿con esto se puede escribir?' }, 'En E quedaron las tres cosas con las que se escribe.')],
    ['¿Está bien definido?',
      mira(jueces([
        { regla: 'las notas musicales', a: ['do re mi', 'fa sol', 'la si'], b: ['do re mi', 'fa sol', 'la si'] },
        { regla: 'las comidas deliciosas', a: ['arepa', 'sancocho', 'mango'], b: ['pizza', 'arroz', 'helado'] },
        { regla: 'meses que empiezan por J', a: ['junio', 'julio'], b: ['junio', 'julio'] }]),
      'No toda colección sirve. Para ser conjunto, **cualquiera** debe poder decidir qué entra.', { c: 0, f: 0, t: '', r: '' }, [
        ['Vale y Tomás escriben por separado la lista de las notas musicales.', { f: 1, t: 'cada uno hace su lista' }],
        ['Las dos listas son iguales: la regla está bien definida.', { r: 'sí es un conjunto' }],
        ['Ahora la regla es «las comidas deliciosas». Cada uno escribe lo suyo.', { c: 1, f: 0, r: '' }],
        ['Salen listas distintas: «deliciosas» depende del gusto de cada quien.', { f: 1, r: 'no está bien definido' }],
        ['Con «meses que empiezan por J» vuelven a coincidir: junio y julio.', { c: 2, r: 'sí es un conjunto' }],
        ['Truco: si la regla usa opiniones como bonito, mejor o rico, no sirve.', { t: 'sin opiniones' }],
      ], 'Bien definido: dos personas cualesquiera harían la misma lista.'),
      xpHaz('conjunto', 'Arrastra a la membrana solo las reglas que **sí** forman un conjunto bien definido.',
        { nombre: 'B', items: ['ríos de Colombia', 'frutas sabrosas', 'letras de SOL', 'días calurosos'], meta: ['ríos de Colombia', 'letras de SOL'], pista: '¿Dos personas harían la misma lista, o depende de quién opine?' }, 'Las reglas sin opiniones definen un conjunto.')],
    ['Pertenecer o no pertenecer',
      mira(puerta({ nombre: 'N', dentro: ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'], visitas: [['sol', 1], ['mar', 0], ['re', 1], ['pan', 0]] }),
        'Para decir si algo está en un conjunto hay dos símbolos: $\\in$ y $\\notin$.', { k: 0, f: 0, t: 'N: las notas musicales', r: '' }, [
          ['N tiene siete elementos: las notas musicales. La puerta deja entrar solo a ellas.', { t: 'siete notas adentro' }],
          ['Llega sol. Es una nota: entra. Se escribe sol ∈ N.', { f: 1, r: 'se lee: sol pertenece a N' }],
          ['Llega mar. No es una nota: rebota. Se escribe mar ∉ N.', { k: 1, f: 0, r: '' }],
          ['La raya sobre el símbolo significa «no»: mar no pertenece a N.', { f: 1, r: 'se lee: mar no pertenece a N' }],
          ['Primero va el elemento y después el conjunto: re ∈ N, nunca N ∈ re.', { k: 2, f: 1, r: 'elemento ∈ conjunto' }],
        ], '∈ se lee «pertenece a»; ∉, «no pertenece a». Primero el elemento, luego el conjunto.'),
      xpHaz('casillas', 'Con N, el conjunto de las notas musicales, pon $\\in$ o $\\notin$ en cada renglón.',
        { filas: [{ tex: '$\\text{fa}\\ \\square\\ N$', r: '∈' }, { tex: '$\\text{ma}\\ \\square\\ N$', r: '∉' }, { tex: '$\\text{la}\\ \\square\\ N$', r: '∈' }], fichas: ['∈', '∉', '∈', '∉'], pista: 'Recita do, re, mi, fa, sol, la, si y mira si aparece.' }, 'fa y la son notas; ma no lo es.')],
    ['Por extensión: uno por uno',
      mira(fila({ de: 1, a: 10, cumple: x => x % 2 === 1 }), 'Escribir **por extensión** es nombrar los elementos uno por uno, entre llaves.', { k: 0, t: 'impares menores que 10', r: '' }, [
        ['Queremos el conjunto de los números impares menores que 10.', { t: 'del 1 al 10' }],
        ['El 1 es impar: entra a las llaves.', { k: 1, r: 'primero el 1' }],
        ['El 2 es par, no entra. Siguen el 3 y el 5.', { k: 3, r: '1, 3, 5' }],
        ['Luego el 7 y el 9. El 10 es par y además no es menor que 10.', { k: 5, r: 'I = {1, 3, 5, 7, 9}' }],
        ['Las comas separan los elementos. Las llaves abren y cierran el conjunto.', { t: 'comas y llaves' }],
        ['Por extensión se ve todo de un vistazo, pero solo sirve si hay pocos.', { t: 'útil con pocos elementos' }],
      ], 'Por extensión: los elementos uno por uno, separados por comas y entre llaves.'),
      xpHaz('conjunto', 'Escribe por extensión D, el conjunto de los **divisores de 12**: arrastra adentro los que dividen exacto a 12.',
        { nombre: 'D', items: ['1', '2', '3', '4', '5', '6', '8', '12'], meta: ['1', '2', '3', '4', '6', '12'], pista: 'Prueba cada número: ¿12 entre ese número da exacto?' }, 'D = {1, 2, 3, 4, 6, 12}.')],
    ['Por comprensión: la regla',
      mira(fila({ de: 1, a: 12, cumple: x => x % 3 === 0, puerta: 'múltiplo de 3' }), 'Escribir **por comprensión** es dar la regla que cumplen los elementos, sin nombrarlos.', { k: 0, t: '', r: '' }, [
        ['Vale es la portera. Su regla: dejar pasar los múltiplos de 3.', { t: 'la regla de la portera' }],
        ['Pasa el 3. El 1 y el 2 no cumplen y se quedan.', { k: 1, r: 'el 3 pasa' }],
        ['Luego pasan el 6, el 9 y el 12.', { k: 4, r: 'cuatro pasaron' }],
        ['Por comprensión se escribe la regla: {x : x es múltiplo de 3, x ≤ 12}.', { r: '{x : x es múltiplo de 3}' }],
        ['Los dos puntos se leen «tal que»: los x tales que x es múltiplo de 3.', { t: 'dos puntos: tal que' }],
        ['Así se describen hasta conjuntos enormes con una sola frase.', { t: 'una regla, muchos elementos' }],
      ], 'Por comprensión: {x : regla}. Los dos puntos se leen «tal que».'),
      xpHaz('casillas', 'Cada regla escrita por comprensión, con su conjunto **por extensión**.',
        { filas: [{ tex: '$\\{x : x \\text{ es vocal de LUNA}\\}$', r: '{u, a}' }, { tex: '$\\{x : x \\text{ es cifra de } 525\\}$', r: '{5, 2}' }], fichas: ['{u, a}', '{5, 2}', '{l, u, n, a}', '{5}'], pista: 'Haz la lista de lo que cumple la regla y escribe cada cosa una vez.' }, 'Vocales de LUNA: u y a. Cifras de 525: 5 y 2.')],
    ['Sin repetidos y sin orden',
      mira(lista({ orden: ['Sol', 'Mar', 'Río'], pasos: [[], ['Sol'], ['Sol', 'Mar'], ['Sol', 'Mar', 'Río'], ['Sol', 'Mar', 'Río', 'Mar'], ['Río', 'Mar', 'Mar', 'Sol']] }),
        'Vale arma una lista de canciones. El conjunto P guarda **qué** canciones hay, no cuántas veces ni en qué orden.', { k: 0, t: '', r: '' }, [
          ['Agrega Sol, después Mar y después Río.', { k: 3, t: 'tres canciones', r: 'P = {Sol, Mar, Río}' }],
          ['Por error agrega Mar otra vez. La lista ya tiene cuatro renglones.', { k: 4, t: 'Mar repetida' }],
          ['Pero el conjunto no cambia: Mar ya estaba. En un conjunto nada se repite.', { r: 'P sigue con tres' }],
          ['Ahora pone el modo aleatorio y el orden de la lista cambia.', { k: 5, t: 'otro orden' }],
          ['El conjunto sigue igual: {Río, Mar, Sol} = {Sol, Mar, Río}.', { r: 'el orden no importa' }],
          ['n(P) es el cardinal: cuántos elementos distintos tiene P. Aquí, 3.', { t: 'el cardinal', r: 'n(P) = 3' }],
        ], 'En un conjunto nada se repite y el orden no importa. n(A) cuenta los distintos.'),
      xpHaz('conjunto', 'Mete en G **todas** las letras de GUAYABA, una por una. Mira cómo se funden las repetidas.',
        { nombre: 'G', items: ['g', 'u', 'a', 'y', 'a', 'b', 'a'], meta: ['g', 'u', 'a', 'y', 'b'], cardinal: true, pista: 'Arrastra las siete fichas; las letras iguales quedan como una sola.' }, 'GUAYABA tiene 7 letras pero n(G) = 5.')],
    ['Errores comunes',
      mira(pizarra([['N ∈ sol', 'sol ∈ N'], ['{p, a, p, a}', '{p, a}'], ['{a} ∈ {a, e}', 'a ∈ {a, e}'], ['las niñas lindas', 'las niñas del curso']]),
        'Cuatro tropiezos típicos con conjuntos. Míralos una vez para **no caer**.', { k: 0, t: 'la pizarra de Vale', r: '' }, [
          ['Error 1: poner el conjunto antes del elemento. Se escribe sol ∈ N.', { k: 1, r: 'primero el elemento' }],
          ['Error 2: repetir elementos. {p, a, p, a} es el mismo conjunto que {p, a}.', { k: 2, r: 'nada se repite' }],
          ['Error 3: confundir a con {a}. La letra a es elemento; {a} es un conjunto.', { k: 3, r: 'a no es lo mismo que {a}' }],
          ['Error 4: reglas con opiniones. «Lindas» no está bien definido.', { k: 4, r: 'reglas sin opiniones' }],
          ['Antes de responder, revisa: ¿regla clara?, ¿sin repetidos?, ¿símbolo bien puesto?', { t: 'tres preguntas' }],
        ], 'Revisa: regla sin opiniones, nada repetido y el elemento antes del ∈.'),
      xpHaz('casillas', 'Escribe cada conjunto **sin repetir** elementos.',
        { filas: [{ tex: '$\\{m, i, m, i\\}$', r: '{m, i}' }, { tex: '$\\{4, 1, 4, 4\\}$', r: '{1, 4}' }], fichas: ['{m, i}', '{1, 4}', '{m, i, m}', '{4, 4}'], pista: 'Cada elemento distinto va una sola vez.' }, 'Lo repetido sobra: {m, i} y {1, 4}.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En la heladería, Vale anota los sabores pedidos: fresa, mora, fresa, coco, mora, fresa, limón. ¿Cuántos elementos tiene S, el **conjunto** de sabores?',
        { dib: (v, K) => ['fresa', 'mora', 'fresa', 'coco', 'mora', 'fresa', 'limón'].map((s, i) => K.p([[30 + i * 46, 96], [52 + i * 46, 96], [41 + i * 46, 128]], 'fg') +
          K.c(41 + i * 46, 86, 13, 'fc') + K.t(41 + i * 46, 150, s, 's')).join('') + K.t(170, 40, `n(S) = ${N(v.k)}`, 'B ta'), v: { k: 0 }, alto: 220,
        manijas: [sl('k', 0, 8, 'elementos de S')], metas: { k: 4 }, pista: 'Los sabores repetidos cuentan una sola vez en el conjunto.' }, 'S = {fresa, mora, coco, limón}: n(S) = 4.')],
  ], 'Un conjunto es una colección bien definida, sin repetidos ni orden; se escribe por extensión o por comprensión.');

  // ============================================================================================= 2 · tipos y relaciones
  xpLec('alg-0b', [
    ['Desde cero: cajas vacías y llenas',
      mira(cajas, 'Los conjuntos son como **cajas**. Hay cajas vacías, cajas con una sola cosa y cajas con muchas.', { k: 0, t: '', r: '' }, [
        ['Una caja sin nada es el conjunto vacío. Se escribe ∅ o { }.', { k: 1, t: 'el conjunto vacío', r: 'n(∅) = 0' }],
        ['Ejemplo: los perros que hablan español. No hay ninguno: es vacío.', { r: '{x : x es perro que habla} = ∅' }],
        ['Una caja con un solo elemento es un conjunto unitario.', { k: 2, t: 'conjunto unitario', r: 'n = 1' }],
        ['La estrella de nuestro sistema solar es una sola: el Sol.', { r: '{Sol}' }],
        ['Cuidado: una caja que tiene adentro una caja vacía no está vacía.', { k: 3, t: 'la trampa', r: '{∅} tiene un elemento' }],
        ['Resumen: ∅ no tiene nada; {Sol} y {∅} tienen un elemento cada uno.', { t: 'tres cajas', r: '0, 1 y 1 elementos' }],
      ], 'Vacío: ningún elemento. Unitario: exactamente uno. {∅} tiene un elemento.'),
      xpHaz('casillas', '¿Cuántos elementos tiene cada conjunto?',
        { filas: [{ tex: '$\\text{semanas con 8 días}$', r: '0' }, { tex: '$\\text{el número par que es primo}$', r: '1' }], fichas: ['0', '1', '2', '8'], pista: '¿Existe algo que cumpla? ¿Cuántos cumplen?' }, 'No hay semanas de 8 días; el único par primo es el 2.')],
    ['Finito, infinito y universal',
      mira(infinito, 'Unos conjuntos se terminan de contar y otros no. Y todos viven dentro de un **universo**.', { k: 0, u: 0, t: '', r: '' }, [
        ['La canasta tiene 4 naranjas: se cuentan y se acaba. Es un conjunto finito.', { k: 1, t: 'finito', r: 'n = 4' }],
        ['Los números naturales 1, 2, 3… nunca se acaban: es un conjunto infinito.', { k: 2, t: 'infinito', r: 'ℕ = {1, 2, 3, …}' }],
        ['Los puntos suspensivos dicen «y así sigue sin parar».', { k: 3, r: 'los tres puntos: sigue' }],
        ['Ojo: los granos de arena de una playa son muchísimos, pero se acaban: finito.', { r: 'muchos no es infinito' }],
        ['El universal U es el conjunto de todo aquello de lo que se habla.', { u: 1, t: 'el universo U' }],
        ['Si hablamos de números, U pueden ser todos los naturales.', { r: 'U lo encierra todo' }],
      ], 'Finito: se termina de contar. Infinito: nunca. U: todo aquello de lo que se habla.'),
      xpHaz('casillas', '¿Finito o infinito?',
        { filas: [{ tex: '$\\text{letras del alfabeto}$', r: 'finito' }, { tex: '$\\text{múltiplos de 10}$', r: 'infinito' }, { tex: '$\\text{gotas de agua del mar}$', r: 'finito' }], fichas: ['finito', 'infinito', 'finito', 'infinito', 'finito'], pista: 'Pregunta si, con tiempo suficiente, se termina de contar.' }, 'Muchísimos no es infinito: las gotas del mar se acaban.')],
    ['Subconjunto: caber adentro',
      mira(estante({ B: ['leche', 'queso', 'yogur', 'kumis'], A: ['queso', 'yogur'], C: ['kumis', 'pan'] }), 'En la tienda, el estante B tiene los **lácteos**. Mira qué conjuntos caben en él.', { s: 0, c: 0, t: '', r: '' }, [
          ['B es el conjunto de los lácteos: leche, queso, yogur y kumis.', { t: 'B: lácteos' }],
          ['A tiene queso y yogur. Los dos están en B.', { s: 1, t: 'A cabe entero en B', r: 'A ⊆ B' }],
          ['A es subconjunto de B: todo elemento de A también está en B.', { r: 'se lee: A está contenido en B' }],
          ['C tiene kumis y pan. El kumis está en B, pero el pan no.', { c: 1, t: 'C deja algo afuera' }],
          ['Basta un elemento afuera para que no quepa: C no es subconjunto de B.', { r: 'C ⊄ B' }],
          ['Pertenecer es para elementos (∈); estar contenido, para conjuntos (⊆).', { t: '∈ elemento, ⊆ conjunto' }],
        ], 'A ⊆ B: todo elemento de A está en B. Uno solo afuera basta para que A ⊄ B.'),
      xpHaz('casillas', 'Con $B = \\{2, 3, 5, 7\\}$, pon $\\subseteq$ o $\\not\\subset$.',
        { filas: [{ tex: '$\\{2, 7\\}\\ \\square\\ B$', r: '⊆' }, { tex: '$\\{1, 2\\}\\ \\square\\ B$', r: '⊄' }, { tex: '$\\{5\\}\\ \\square\\ B$', r: '⊆' }], fichas: ['⊆', '⊄', '⊆', '⊄'], pista: 'Revisa cada elemento: si alguno no está en B, no cabe.' }, 'El 1 no está en B; los demás sí caben.')],
    ['Iguales y subconjunto propio',
      mira(espejo, 'Dos conjuntos son **iguales** cuando tienen exactamente los mismos elementos.', { k: 0, t: '', r: '' }, [
        ['A son las letras de SALA y B las de ALAS. Las dos dan s, a y l.', { k: 1, t: 'mismas letras', r: '{s, a, l}' }],
        ['Todo elemento de A está en B: A ⊆ B.', { k: 2, r: 'de ida' }],
        ['Y todo elemento de B está en A: B ⊆ A.', { k: 3, r: 'de vuelta' }],
        ['Cuando caben de ida y de vuelta, son iguales: A = B.', { k: 4, r: 'iguales' }],
        ['{a, l} cabe en A pero no es igual: es un subconjunto propio, {a, l} ⊂ A.', { t: 'subconjunto propio', r: '{a, l} ⊂ A' }],
        ['El vacío es subconjunto de cualquier conjunto: no tiene nada que se salga.', { t: 'el vacío cabe siempre', r: '∅ ⊆ A' }],
      ], 'Iguales: A ⊆ B y B ⊆ A. Propio: contenido pero distinto. ∅ está en todos.'),
      xpHaz('casillas', '¿Los dos conjuntos de letras son iguales? Pon $=$ o $\\neq$.',
        { filas: [{ tex: '$\\text{letras de ROSA y de OSAR}$', r: '=' }, { tex: '$\\text{letras de NIÑO y de NIÑA}$', r: '≠' }], fichas: ['=', '≠', '=', '≠'], pista: 'Escribe las letras de cada palabra sin repetir y compáralas.' }, 'ROSA y OSAR: {r, o, s, a}. NIÑO tiene o; NIÑA, a.')],
    ['Todos los subconjuntos',
      mira(arbol, 'Vale prepara copas de helado con **chispas** (c), **fresas** (f) y **nueces** (n). ¿Cuántas copas distintas hay?', { k: 0, t: '', r: '' }, [
        ['Empezamos sin nada: la copa sola es el vacío.', { t: 'una opción', r: '∅' }],
        ['Las chispas van o no van: dos caminos.', { k: 1, t: 'chispas: sí o no', r: '2 opciones' }],
        ['Con las fresas, cada camino se parte otra vez en dos.', { k: 2, t: 'fresas: sí o no', r: '2 · 2 = 4' }],
        ['Con las nueces se vuelve a duplicar: ocho copas.', { k: 3, t: 'nueces: sí o no', r: '2 · 2 · 2 = 8' }],
        ['Cada copa es un subconjunto de {c, f, n}. Con n elementos hay 2ⁿ subconjuntos.', { r: '2³ = 8 subconjuntos' }],
        ['Juntos forman el conjunto de partes: incluye a ∅ y a {c, f, n}.', { t: 'el conjunto de partes' }],
      ], 'Cada elemento va o no va: con n elementos hay 2ⁿ subconjuntos.'),
      xpHaz('casillas', '¿Cuántos subconjuntos tiene cada conjunto?',
        { filas: [{ tex: '$\\{x\\}$', r: '2' }, { tex: '$\\{1, 2, 3, 4, 5, 6\\}$', r: '64' }], fichas: ['2', '64', '1', '12', '36'], pista: 'Multiplica 2 por sí mismo tantas veces como elementos haya.' }, '2¹ = 2 y 2⁶ = 64.')],
    ['Disjuntos',
      mira(venn({ na: 'natación', nb: 'fútbol', els: [['lunes', 'a'], ['miércoles', 'a'], ['martes', 'b'], ['jueves', 'b'], ['domingo', 'o']] }),
        'Dos conjuntos son **disjuntos** cuando no comparten ningún elemento.', { k: 0, op: '', t: 'la semana de Vale', r: '' }, [
          ['Vale nada los lunes y miércoles. Juega fútbol los martes y jueves.', { k: 4, t: 'dos horarios' }],
          ['Ningún día está en los dos: el cruce queda vacío.', { op: 'i', r: 'N ∩ F = ∅' }],
          ['Por eso N y F son disjuntos. Sus círculos podrían dibujarse separados.', { op: '', r: 'disjuntos' }],
          ['El domingo no está en ninguno: queda afuera de los círculos, dentro de U.', { k: 5, r: 'domingo: descanso' }],
          ['Si Vale nadara también los martes, ya compartirían un día y no serían disjuntos.', { t: 'un día en común lo cambia' }],
          ['En el Venn de dos disjuntos, el cruce siempre queda sin nada que poner.', { op: 'i', t: 'cruce vacío', r: 'disjuntos: A ∩ B = ∅' }],
        ], 'Disjuntos: no comparten ningún elemento; su cruce es vacío.'),
      xpHaz('casillas', '¿Son disjuntos o se cruzan?',
        { filas: [{ tex: '$\\{1, 3, 5\\}\\text{ y }\\{2, 4\\}$', r: 'disjuntos' }, { tex: '$\\{a, b\\}\\text{ y }\\{b, c\\}$', r: 'se cruzan' }], fichas: ['disjuntos', 'se cruzan', 'disjuntos', 'se cruzan'], pista: 'Busca algún elemento que esté en los dos.' }, 'La b está en los dos; el otro par no comparte nada.')],
    ['Errores comunes',
      mira(pizarra([['n({∅}) = 0', 'n({∅}) = 1'], ['3 ⊆ {1, 3}', '3 ∈ {1, 3}'], ['{1} ∈ {1, 3}', '{1} ⊆ {1, 3}'], ['{a, b}: 3 partes', '{a, b}: 4 partes']]),
        'Los tropiezos de esta lección casi siempre son de **símbolos**. Repásalos.', { k: 0, t: '', r: '' }, [
          ['Error 1: creer que {∅} es vacío. Es una caja con algo adentro: un elemento.', { k: 1, r: 'n({∅}) = 1' }],
          ['Error 2: usar ⊆ con un elemento suelto. El 3 pertenece: 3 ∈ {1, 3}.', { k: 2, r: 'elemento con ∈' }],
          ['Error 3: usar ∈ con un conjunto. {1} está contenido: {1} ⊆ {1, 3}.', { k: 3, r: 'conjunto con ⊆' }],
          ['Error 4: olvidar el vacío o el conjunto completo al contar subconjuntos.', { k: 4, r: '∅, {a}, {b} y {a, b}' }],
          ['Pregunta clave: ¿a la izquierda hay un elemento o un conjunto?', { t: 'mira la izquierda' }],
        ], 'Elemento con ∈, conjunto con ⊆. {∅} tiene un elemento. ∅ y A también son partes de A.'),
      xpHaz('casillas', '¿Cuántos elementos tiene cada uno?',
        { filas: [{ tex: '$\\varnothing$', r: '0' }, { tex: '$\\{\\varnothing\\}$', r: '1' }, { tex: '$\\{\\varnothing, \\{1\\}\\}$', r: '2' }], fichas: ['0', '1', '2', '3'], pista: 'Cuenta lo que hay dentro de las llaves de afuera: cada caja cuenta como un elemento.' }, 'El vacío no tiene nada; las cajas de adentro cuentan como elementos.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un subconjunto **propio** de A es uno que cabe en A pero no es A. ¿Cuántos subconjuntos propios tiene $A = \\{r, s, t, u\\}$?',
        { dib: (v, K) => ['r', 's', 't', 'u'].map((e, i) => chip(K, 110 + i * 40, 84, e, 'fg')).join('') + membrana(K, 170, 84, 112, 40, 'A') +
          K.t(170, 160, `propios: ${N(v.k)}`, 'B ta'), v: { k: 0 }, alto: 220,
        manijas: [sl('k', 0, 20, 'subconjuntos propios')], metas: { k: 15 }, pista: 'Cuenta primero todos los subconjuntos y quita el que es igual a A.' }, '2⁴ = 16 subconjuntos; sin A mismo quedan 15.')],
  ], 'Vacío, unitario, finito e infinito; A ⊆ B si todo A está en B; con n elementos hay 2ⁿ subconjuntos.');

  // ============================================================================================= 3 · operaciones
  const clases = { na: 'Ana', nb: 'Juan', els: [['arte', 'a'], ['inglés', 'a'], ['música', 'i'], ['historia', 'i'], ['química', 'b'], ['física', 'o']] };
  xpLec('alg-0c', [
    ['Desde cero: dos círculos en una caja',
      mira(venn(clases), 'Ana y Juan dicen qué clases les gustan. Un **diagrama de Venn** lo muestra todo de una vez.', { k: 0, op: '', t: 'U: las clases del colegio', r: '' }, [
        ['El rectángulo es U: todas las clases del colegio. Cada círculo es un gusto.', { t: 'un círculo por persona' }],
        ['A Ana le gustan arte e inglés, y a Juan no: van en la parte de Ana sola.', { k: 2, r: 'solo Ana' }],
        ['Música e historia les gustan a los dos: van en el cruce de los círculos.', { k: 4, r: 'a los dos' }],
        ['Química solo le gusta a Juan. Física, a ninguno: queda afuera, dentro de U.', { k: 6, r: 'solo Juan; ninguno' }],
        ['Dos círculos parten la caja en cuatro zonas: solo A, ambos, solo B y ninguno.', { t: 'cuatro zonas' }],
      ], 'El diagrama de Venn: U es la caja, cada conjunto un círculo, y lo común va en el cruce.'),
      xpHaz('casillas', 'A cada caso, la zona del diagrama donde va.',
        { filas: [{ tex: '$\\text{está en A y en B}$', r: 'el cruce' }, { tex: '$\\text{solo está en B}$', r: 'solo B' }, { tex: '$\\text{no está en A ni en B}$', r: 'afuera' }], fichas: ['el cruce', 'solo B', 'afuera', 'solo A'], pista: 'Haz dos preguntas: ¿está en A? ¿está en B?' }, 'Las dos respuestas deciden la zona.')],
    ['Unión e intersección',
      mira(venn({ na: 'tienda 1', nb: 'tienda 2', els: [['arroz', 'a'], ['panela', 'a'], ['leche', 'i'], ['huevos', 'i'], ['café', 'b'], ['sal', 'o']] }),
        'Vale compara lo que venden dos tiendas del barrio. Dos operaciones nacen de ahí: **unión** e **intersección**.', { k: 6, op: '', t: '', r: '' }, [
          ['La unión A ∪ B junta todo lo que está en A o en B.', { op: 'a i b', t: 'A ∪ B: en A o en B' }],
          ['Se pinta todo lo de los dos círculos: arroz, panela, leche, huevos y café.', { r: 'A ∪ B tiene 5 elementos' }],
          ['La intersección A ∩ B deja solo lo que está en A y en B a la vez.', { op: 'i', t: 'A ∩ B: en A y en B' }],
          ['Se pinta solo el cruce: leche y huevos.', { r: 'A ∩ B = {leche, huevos}' }],
          ['Truco: ∪ parece una taza que recoge todo; ∩ es la parte de arriba, lo común.', { op: '', t: '∪ recoge, ∩ comparte' }],
          ['La sal no está en ninguna de las dos: no entra ni en la unión.', { t: 'la sal queda afuera' }],
        ], 'Unión ∪: en A o en B. Intersección ∩: en A y en B a la vez.'),
      xpHaz('conjunto', 'A son los pares hasta 12: {2, 4, 6, 8, 10, 12}. B, los múltiplos de 3 hasta 12: {3, 6, 9, 12}. Mete en C lo de $A \\cap B$.',
        { nombre: 'C', items: ['2', '6', '9', '12', '4', '3'], meta: ['6', '12'], pista: 'Solo entra lo que esté en las dos listas.' }, 'A ∩ B = {6, 12}.')],
    ['Diferencia: lo de uno solo',
      mira(venn({ na: 'Vale', nb: 'Tomás', els: [['ajedrez', 'a'], ['parqués', 'a'], ['dominó', 'i'], ['uno', 'b'], ['jenga', 'b']] }),
        'Vale y Tomás tienen juegos de mesa. ¿Cuáles tiene Vale que Tomás **no** tiene? Eso es la **diferencia**.', { k: 5, op: '', t: '', r: '' }, [
          ['A − B es lo que está en A pero no en B: la luna de A sin el cruce.', { op: 'a', t: 'A − B' }],
          ['Vale tiene ajedrez y parqués que Tomás no tiene.', { r: 'A − B = {ajedrez, parqués}' }],
          ['El dominó lo tienen los dos, así que no entra en la diferencia.', { t: 'lo común se quita' }],
          ['Al revés, B − A es lo de Tomás que Vale no tiene: uno y jenga.', { op: 'b', t: 'B − A', r: 'B − A = {uno, jenga}' }],
          ['A − B y B − A no son iguales: en la diferencia el orden importa.', { r: 'A − B ≠ B − A' }],
        ], 'A − B: lo de A que no está en B. El orden importa.'),
      xpHaz('casillas', 'Con $A = \\{m, a, r\\}$ y $B = \\{r, i, o\\}$:',
        { filas: [{ tex: '$A - B$', r: '{m, a}' }, { tex: '$B - A$', r: '{i, o}' }], fichas: ['{m, a}', '{i, o}', '{r}', '{m, a, i, o}'], pista: 'Al primero quítale lo que comparte con el segundo.' }, 'La r es común: se quita en las dos.')],
    ['Complemento: lo que falta',
      mira(venn({ na: 'colegio', nb: 'natación', els: [['lun', 'a'], ['mar', 'a'], ['jue', 'a'], ['mié', 'i'], ['vie', 'i'], ['sáb', 'b'], ['dom', 'o']] }),
        'El **complemento** de A es todo lo de U que no está en A. Por eso depende de quién sea U.', { k: 7, op: '', t: 'U: los días de la semana', r: '' }, [
          ['U son los siete días. A son los días de colegio, de lunes a viernes.', { op: 'a i', t: 'A: días de colegio' }],
          ['El complemento A′ son los días de U que no son de colegio.', { op: 'b o', t: 'A′: lo que falta' }],
          ['Quedan el sábado y el domingo.', { r: 'A′ = {sáb, dom}' }],
          ['A y A′ juntos forman todo U, y no comparten nada.', { op: 'a i b o', r: 'A ∪ A′ = U' }],
          ['Si U fueran solo los días de lunes a viernes, A′ sería vacío.', { op: '', t: 'sin U no hay complemento' }],
        ], 'A′: lo de U que no está en A. Depende del universo.'),
      xpHaz('conjunto', 'U = {1, 2, …, 8} y A son los primos: {2, 3, 5, 7}. Mete en P los elementos de $A\'$.',
        { nombre: 'P', items: ['1', '2', '3', '4', '5', '6', '7', '8'], meta: ['1', '4', '6', '8'], pista: 'Recorre U y deja por fuera los que están en A.' }, 'A′ = {1, 4, 6, 8}.')],
    ['Diferencia simétrica',
      mira(venn({ na: 'Ana', nb: 'Juan', els: [['L', 'a'], ['M', 'a'], ['P', 'i'], ['Q', 'i'], ['R', 'b'], ['S', 'b']] }),
        'Ana y Juan coleccionan láminas. Quieren cambiarse las que el otro **no** tiene: eso es la **diferencia simétrica**.', { k: 6, op: '', t: 'láminas de un álbum', r: '' }, [
          ['Ana tiene L, M, P y Q. Juan tiene P, Q, R y S.', { t: 'dos colecciones' }],
          ['Las que tienen los dos, P y Q, no sirven para cambiar.', { op: 'i', r: 'P y Q: repetidas' }],
          ['Sirven las que están en una sola colección: L, M, R y S.', { op: 'a b', r: 'A △ B = {L, M, R, S}' }],
          ['A △ B es estar en uno o en otro, pero no en los dos.', { t: 'A △ B: uno solo' }],
          ['Se arma juntando las dos diferencias: (A − B) ∪ (B − A).', { r: '(A − B) ∪ (B − A)' }],
        ], 'A △ B: en uno o en otro, pero no en los dos. Es (A − B) ∪ (B − A).'),
      xpHaz('casillas', 'Con $A = \\{1, 2, 3\\}$ y $B = \\{2, 3, 4, 5\\}$:',
        { filas: [{ tex: '$A \\triangle B$', r: '{1, 4, 5}' }, { tex: '$A \\cap B$', r: '{2, 3}' }], fichas: ['{1, 4, 5}', '{2, 3}', '{1, 2, 3, 4, 5}', '{4, 5}'], pista: 'Primero encuentra lo común; la simétrica es todo lo demás de los dos.' }, 'Común: 2 y 3. Lo de uno solo: 1, 4 y 5.')],
    ['Tres conjuntos',
      mira(venn3({ na: 'canta', nb: 'baila', nc: 'actúa', els: [['Lía', 1], ['Pablo', 2], ['Eva', 4], ['Tito', 3], ['Rosa', 7], ['Iván', 0]] }),
        'Con **tres** círculos el diagrama tiene más zonas. Vale ordena a los artistas de la feria del colegio.', { k: 0, z: 0, t: '', r: '' }, [
          ['Lía solo canta, Pablo solo baila y Eva solo actúa.', { k: 3, r: 'una cosa cada uno' }],
          ['Tito canta y baila, pero no actúa: va en el cruce de dos círculos.', { k: 4, r: 'dos cosas' }],
          ['Rosa hace las tres cosas: va en el centro, donde se cruzan los tres.', { k: 5, r: 'las tres' }],
          ['Iván no hace ninguna: afuera de los círculos, dentro de U.', { k: 6, r: 'ninguna' }],
          ['Los puntos marcan las zonas que quedaron vacías. En total hay 8 zonas.', { z: 1, r: '8 zonas' }],
          ['Para ubicar algo, hazle tres preguntas: ¿está en A? ¿en B? ¿en C?', { t: 'tres preguntas' }],
        ], 'Tres conjuntos dan 8 zonas; tres preguntas de sí o no dicen dónde va cada cosa.', 220),
      xpHaz('casillas', '¿Cuántas zonas tiene el diagrama, contando la de afuera?',
        { filas: [{ tex: '$\\text{con 2 conjuntos}$', r: '4' }, { tex: '$\\text{con 3 conjuntos}$', r: '8' }], fichas: ['4', '8', '3', '6', '9'], pista: 'Cada conjunto nuevo responde una pregunta más de sí o no.' }, '2² = 4 y 2³ = 8 zonas.')],
    ['Contar sin repetir',
      mira(venn({ na: 'bailaron', nb: 'cantaron', els: [['10', 'a'], ['4', 'i'], ['8', 'b'], ['3', 'o']] }),
        'En una fiesta de 25 invitados, 14 bailaron, 12 cantaron y 4 hicieron las dos cosas. ¿Cuántos hicieron **algo**?', { k: 0, op: '', t: '25 invitados', r: '' }, [
          ['Empieza por el cruce: 4 bailaron y cantaron.', { k: 2, op: 'i', r: 'cruce: 4' }],
          ['De los 14 que bailaron, 4 ya están en el cruce: solo bailaron 10.', { op: 'a', r: '14 − 4 = 10' }],
          ['De los 12 que cantaron, solo cantaron 12 − 4 = 8.', { k: 3, op: 'b', r: '12 − 4 = 8' }],
          ['Hicieron algo 10 + 4 + 8 = 22. Si sumas 14 + 12 = 26, cuentas dos veces a los 4.', { op: 'a i b', r: '14 + 12 − 4 = 22' }],
          ['Los que no hicieron nada: 25 − 22 = 3.', { k: 4, op: 'o', r: 'ninguno: 3' }],
          ['Regla: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', { op: '', t: 'lo común se resta una vez' }],
        ], 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B): lo común se resta una vez.'),
      xpHaz('casillas', 'Usa la regla para contar.',
        { filas: [{ tex: '$n(A) = 9,\\ n(B) = 7,\\ n(A \\cap B) = 2:\\ n(A \\cup B)$', r: '14' }, { tex: '$n(A \\cup B) = 20,\\ n(A) = 12,\\ n(B) = 11:\\ n(A \\cap B)$', r: '3' }], fichas: ['14', '3', '16', '18', '23'], pista: 'Suma los dos grupos y quita lo común; en la segunda, lo que la suma se pasa es el cruce.' }, '9 + 7 − 2 = 14 y 12 + 11 − 20 = 3.')],
    ['Errores comunes',
      mira(pizarra([['∪ es «y»', '∪ es «o»'], ['A − B = B − A', 'A − B ≠ B − A'], ['n(A ∪ B) = 14 + 12', 'restar lo común'], ['A′ sin decir U', 'A′ dentro de U']]),
        'Los errores típicos con operaciones. Uno de ellos cuesta muchos puntos en los exámenes: **sumar sin restar**.', { k: 0, t: '', r: '' }, [
          ['Error 1: confundir ∪ con ∩. Unión es «o»: basta estar en uno.', { k: 1, r: 'unión: o; intersección: y' }],
          ['Error 2: creer que A − B es lo mismo que B − A. El orden importa.', { k: 2, r: 'el orden importa' }],
          ['Error 3: sumar dos grupos que se cruzan sin restar lo común.', { k: 3, r: 'lo común se resta una vez' }],
          ['Error 4: hablar de complemento sin saber cuál es el universo U.', { k: 4, r: 'primero U' }],
          ['Antes de operar, dibuja el Venn: las zonas no se equivocan.', { t: 'dibuja primero' }],
        ], 'Unión es «o», intersección es «y»; la diferencia tiene orden; al contar, resta lo común.'),
      xpHaz('casillas', 'Con $A = \\{1, 2\\}$ y $B = \\{2, 3\\}$:',
        { filas: [{ tex: '$A - B$', r: '{1}' }, { tex: '$B - A$', r: '{3}' }, { tex: '$A \\cap B$', r: '{2}' }], fichas: ['{1}', '{3}', '{2}', '{1, 3}'], pista: 'Ubica cada número en su zona del diagrama.' }, 'El 2 es común; el 1 es solo de A y el 3, solo de B.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un grupo de **45** estudiantes, 30 leen en el bus, 19 oyen música y 7 hacen las dos cosas. ¿Cuántos **no** hacen ninguna?',
        { dib: (v, K) => venn({ na: 'leen', nb: 'música', els: [['30 en total', 'a'], ['7', 'i'], ['19 en total', 'b']] })({ k: 3, op: '', t: '45 estudiantes', r: `ninguna: ${N(v.k)}` }, K), v: { k: 0 }, alto: 250,
        manijas: [sl('k', 0, 15, 'no hacen ninguna')], metas: { k: 3 }, pista: 'Cuenta primero cuántos hacen algo, sin contar dos veces el cruce.' }, '30 + 19 − 7 = 42 hacen algo; 45 − 42 = 3 no hacen nada.')],
  ], 'Unión, intersección, diferencia, complemento y simétrica son zonas del Venn; al contar, lo común se resta una vez.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-0a', {
    '¿Está bien definido?': ['cj-bien-definido'], 'Pertenecer o no pertenecer': ['cj-lonchera', 'cj-pertenece'], 'Por extensión: uno por uno': ['cj-extension'],
    'Por comprensión: la regla': ['cj-traduce', 'cj-regla'], 'Sin repetidos y sin orden': ['cj-sin-repetir'], 'Ahora sí, un problema': ['cj-tiro-cardinal'],
  });
  reparte('alg-0b', {
    'Finito, infinito y universal': ['cj-cuantos'], 'Subconjunto: caber adentro': ['cj-camisetas', 'cj-cabe-en'], 'Iguales y subconjunto propio': ['cj-gemelo', 'cj-simbolos'],
    'Todos los subconjuntos': ['cj-arma-partes'], 'Disjuntos': ['cj-traslapa'], 'Ahora sí, un problema': ['cj-tiro-partes'],
  });
  reparte('alg-0c', {
    'Unión e intersección': ['cj-jugos'], 'Diferencia: lo de uno solo': ['cj-opera'], 'Complemento: lo que falta': ['cj-casilleros'], 'Diferencia simétrica': ['cj-elige-op'],
    'Tres conjuntos': ['cj-tres-zonas'], 'Contar sin repetir': ['cj-encuesta', 'cj-zonas-tienda'], 'Ahora sí, un problema': ['cj-tiro-union'],
  });
}
