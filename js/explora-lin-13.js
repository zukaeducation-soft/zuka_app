// Álgebra Lineal · explicación de lin-13 «Grafos y cadenas de Markov» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una red se guarda en una tabla de ceros y unos, A² cuenta caminos de dos pasos, una matriz de transición reparte a todos
// (columnas que suman 1) y P·x predice el paso siguiente; Leslie e insumo-producto son otras matrices que predicen. Los ejemplos no
// son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const r1 = x => Math.round(x * 10) / 10;
  // Flecha de nodo a nodo, recortada en el borde de los círculos; si hay ida y vuelta se separa un poco.
  function arco(K, N, i, j, cls, dobla) {
    const [ax, ay] = N[i], [bx, by] = N[j], L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, R = 15, o = dobla ? 5 : 0;
    const x0 = ax + ux * R - uy * o, y0 = ay + uy * R + ux * o, x1 = bx - ux * R - uy * o, y1 = by - uy * R + ux * o;
    return K.l(x0, y0, x1 - ux * 8, y1 - uy * 8, cls) + K.p([[x1, y1], [x1 - ux * 9 - uy * 4, y1 - uy * 9 + ux * 4], [x1 - ux * 9 + uy * 4, y1 - uy * 9 - ux * 4]], cls === 'lo' ? 'fo' : cls === 'lg' ? 'fg' : 'fA');
  }
  const grafo = (K, N, A, cls = () => 'la', nodo = () => 'fk') => {
    let h = '';
    A.forEach((r, i) => r.forEach((a, j) => { if (a && i !== j) h += arco(K, N, i, j, cls(i, j), A[j][i] === 1); }));
    return h + N.map(([x, y], i) => K.c(x, y, 13, nodo(i)) + K.t(x, y + 5, `${i + 1}`, 'b')).join('');
  };

  // 1 · una red en una tabla
  const N1 = [[50, 40], [150, 40], [100, 128]], A1 = [[0, 1, 1], [0, 0, 1], [1, 0, 0]];
  const tabla = (v, K) => {
    const i = Math.round(v.f);
    let h = grafo(K, N1, A1, (a, b) => (v.ver && a === i ? 'lg' : 'la'), k => (v.ver && k === i ? 'fhg' : 'fk'));
    h += mat(K, 206, 30, A1.map((r, a) => r.map((e, b) => (a < v.n ? e : ''))), { fila: a => (v.ver && a === i ? 'fhg' : '') }) + K.t(259, 22, 'A', 's tm');
    return h + K.f(v.ver, K.t(206, 140, 'fila: de dónde sale', 's tg', 'start') + K.t(206, 158, 'columna: a dónde llega', 's tm', 'start'));
  };
  const N1b = [[40, 40], [140, 40], [90, 128]], A1b = [[0, 1, 0], [1, 0, 1], [1, 1, 0]];
  const fondo1 = K => grafo(K, N1b, A1b) + K.t(200, 30, 'la fila 2 de A', 's tm', 'start') + mat(K, 196, 44, [['', '', '']], { w: 44, h: 40 });
  const slot1 = j => ({ x: 196 + 7 + j * 44 + 22, y: 44 + 4 + 20, w: 38, h: 34 });

  // 2 · caminos de dos pasos
  const N2 = [[46, 44], [150, 44], [150, 140], [46, 140]], A2 = [[0, 1, 0, 1], [0, 0, 1, 0], [0, 0, 0, 0], [0, 0, 1, 0]];
  const caminos = (v, K) => {
    const c = Math.round(v.c);
    const en = (a, b) => (c === 1 && ((a === 0 && b === 1) || (a === 1 && b === 2))) || (c === 2 && ((a === 0 && b === 3) || (a === 3 && b === 2)));
    let h = grafo(K, N2, A2, (a, b) => (en(a, b) ? (c === 1 ? 'lg' : 'lo') : 'la'), k => (k === 0 || k === 2 ? 'fhg' : 'fk'));
    h += K.t(200, 36, 'de 1 a 3 en dos pasos', 's tm', 'start');
    h += K.f(c >= 1 ? 1 : 0, K.t(200, 62, '1 → 2 → 3', 's tg', 'start')) + K.f(c >= 2 ? 1 : 0, K.t(200, 84, '1 → 4 → 3', 's to', 'start'));
    return h + K.f(v.s, K.t(200, 118, '(A²)₁₃ = Σ a₁ₖ aₖ₃ = 2', 's ta', 'start') + K.t(200, 140, 'A³, A⁴…: más pasos', 's tm', 'start'));
  };
  const N2b = [[46, 40], [150, 40], [150, 130], [46, 130]], A2b = [[0, 1, 1, 1], [0, 0, 1, 0], [0, 0, 0, 1], [0, 1, 0, 0]];
  const fondo2 = K => grafo(K, N2b, A2b) + K.t(198, 50, 'caminos de dos', 's tm', 'start') + K.t(198, 68, 'pasos de 1 a 3', 's tm', 'start');
  const slot2 = { x: 250, y: 108, w: 60, h: 34 };

  // 3 · matriz de transición y estado siguiente
  const P3 = [[0.9, 0.3], [0.1, 0.7]];
  const markov = (v, K) => {
    let h = mat(K, 14, 30, P3.map(r => r.map(String)), { w: 40, col: j => (v.col && j === 0 ? 'fhg' : '') }) + K.t(56, 22, 'P', 's tm');
    h += K.t(34, 108, 'de A', 's tm') + K.t(74, 108, 'de B', 's tm');
    h += K.f(v.col, K.t(14, 132, 'columna A: 0.9 + 0.1 = 1', 's tg', 'start'));
    const a = 60 + (66 - 60) * v.x, b = 40 + (34 - 40) * v.x, B = 176;
    h += K.r(220, B - a * 1.6, 34, a * 1.6, 'fa', 3) + K.r(270, B - b * 1.6, 34, b * 1.6, 'fo', 3)
      + K.t(237, B + 14, 'A', 's tm') + K.t(287, B + 14, 'B', 's tm') + K.t(237, B - a * 1.6 - 6, `${r1(a)}`, 's ta') + K.t(287, B - b * 1.6 - 6, `${r1(b)}`, 's to');
    return h + K.f(v.x, K.t(14, 160, 'Px = (66, 34)', 's ta', 'start'));
  };
  const haz3 = (v, K) => {
    const p = v.k / 10, ok = v.k === 4;
    return mat(K, 14, 30, [['0.6', '0.2'], [(p).toFixed(1), '0.8']], { w: 44, cls: (i, j) => (i === 1 && j === 0 ? 'ta' : '') }) + K.t(62, 22, 'P', 's tm')
      + K.r(180, 116 - 60, 30, 60 * 0.6, 'fa', 2) + K.r(180, 116 - 60 * (0.6 + p), 30, 60 * p, 'fg', 2) + K.l(170, 56, 220, 56, ok ? 'lo' : 'lf')
      + K.t(195, 132, 'columna 1', 's tm') + K.t(226, 60, '1', 's tm', 'start');
  };

  // 4 · otras matrices que predicen
  const otras = (v, K) => {
    let h = K.f(v.l, mat(K, 14, 30, [[0, 4], ['0.5', 0]], { w: 34 }) + K.t(50, 22, 'L', 's tm') + K.t(14, 106, 'fila 1: crías por adulto', 's tg', 'start')
      + K.t(14, 124, 'abajo: la mitad sobrevive', 's tm', 'start'));
    h += K.f(v.p, K.t(14, 150, 'x = (10, 6)  →  Lx = (24, 5)', 's ta', 'start'));
    h += K.f(v.c, mat(K, 200, 30, [['0.1', '0.3'], ['0.2', '0.1']], { w: 40 }) + K.t(240, 22, 'C', 's tm') + K.t(200, 106, 'Cx: lo que se gasta', 's tm', 'start')
      + K.t(200, 124, 'adentro', 's tm', 'start'));
    return h + K.f(v.d, K.t(200, 150, '(I − C)x = d', 's to', 'start'));
  };
  const haz4 = (v, K) => {
    const used = 0.5 * v.x, sobra = v.x - used, ok = sobra === 30;
    return K.t(8, 26, 'cada unidad gasta 0.5 adentro', 's tm', 'start') + K.r(20, 50, used * 2.4, 22, 'fa', 2) + K.r(20 + used * 2.4, 50, sobra * 2.4, 22, 'fg', 2)
      + K.t(24 + v.x * 2.4, 66, `${v.x}`, 's ta', 'start') + K.r(20, 84, 72, 18, 'fo', 2) + K.t(96, 98, 'pedido 30', 's to', 'start')
      + K.t(20, 130, `sobra ${sg(sobra)}`, `s ${ok ? 'to' : 'tm'}`, 'start');
  };

  // Problema: dos estaciones de patinetas
  const fondo5 = K => mat(K, 14, 30, [['0.5', '0.2'], ['0.5', '0.8']], { w: 44 }) + K.t(64, 22, 'P', 's tm') + K.t(126, 62, '·', 'b')
    + mat(K, 136, 30, [[20], [10]]) + K.t(158, 22, 'x', 's tm') + K.t(188, 62, '=', 'b') + mat(K, 202, 30, [[''], ['']], { w: 56, h: 40 });
  const slot5 = i => ({ x: 202 + 7 + 28, y: 30 + 4 + i * 40 + 20, w: 50, h: 34 });

  xpLec('lin-13', [
    ['Una red en una tabla',
      xpMira('dibujo', 'Un grafo dirigido se guarda en una **matriz de ceros y unos**.', { dib: tabla, v: { f: 0, n: 0, ver: 0 }, alto: 170 }, [
        ['Tres puntos y unas flechas entre ellos: es un grafo dirigido, como una red de calles de una sola vía.', {}],
        ['La matriz de adyacencia tiene un 1 en la fila i, columna j si hay una flecha de i a j.', { n: 1, ver: 1 }],
        ['Del nodo 2 sale una sola flecha, hacia 3: su fila tiene un único 1.', { n: 2, f: 1 }],
        ['Del nodo 3 sale una flecha hacia 1. La diagonal es 0: nadie va a sí mismo.', { n: 3, f: 2 }],
      ], 'En la matriz de adyacencia, a_ij = 1 si hay flecha de i a j: la fila dice de dónde sale y la columna a dónde llega.'),
      xpHaz('fichas', 'Escribe la **fila 2** de la matriz de adyacencia de este grafo.', {
        slots: [slot1(0), slot1(1), slot1(2)], fichas: ['1', '0', '1', '0', '1'], meta: ['1', '0', '1'], alto: 160, fondo: fondo1 },
        'Del nodo 2 salen flechas hacia 1 y hacia 3: la fila es $(1, 0, 1)$.')],
    ['Caminos de dos pasos',
      xpMira('dibujo', 'Al multiplicar $A$ por sí misma se **cuentan caminos**.', { dib: caminos, v: { c: 0, s: 0 }, alto: 180 }, [
        ['¿De cuántas formas se va de 1 a 3 con exactamente dos flechas?', { c: 0 }],
        ['Una forma pasa por 2: la flecha 1 → 2 y luego 2 → 3.', { c: 1 }],
        ['Otra pasa por 4: 1 → 4 y luego 4 → 3. No hay más.', { c: 2 }],
        ['La casilla (1, 3) de A² suma a₁ₖ · aₖ₃: cada producto vale 1 solo si las dos flechas existen.', { s: 1 }],
        ['Así A² cuenta caminos de dos pasos, A³ de tres pasos, y así sucesivamente.', {}],
      ], 'La casilla (i, j) de Aᵏ cuenta los caminos de k pasos de i a j.'),
      xpHaz('fichas', '¿Cuántos caminos de **dos** pasos hay de 1 a 3?', {
        slots: [slot2], fichas: ['1', '2', '3', '0'], meta: ['1'], alto: 160, fondo: fondo2 },
        'Solo $1 \\to 2 \\to 3$. La flecha directa $1 \\to 3$ es de un paso, y por 4 no se llega a 3.')],
    ['Matriz de transición',
      xpMira('dibujo', 'Una matriz de transición **reparte**: cada columna dice a dónde va la gente de un estado.', { dib: markov, v: { col: 0, x: 0 }, alto: 190 }, [
        ['Dos gimnasios, A y B. Cada mes, de A se queda el 90 % y el 10 % pasa a B.', { col: 1 }],
        ['De los de B, el 30 % pasa a A y el 70 % se queda. Cada columna suma 1.', {}],
        ['Con 60 en A y 40 en B, el mes que viene A tiene 66.', { x: 1 }, '$0.9 \\cdot 60 + 0.3 \\cdot 40 = 66$'],
        ['Y B queda con 34. Nadie se pierde: el total sigue en 100.', {}, '$0.1 \\cdot 60 + 0.7 \\cdot 40 = 34$'],
        ['Aplicar P otra vez da el mes siguiente: P²x, P³x…', {}],
      ], 'En una matriz de transición cada columna suma 1; Px da el estado del paso siguiente y conserva el total.'),
      xpHaz('dibujo', 'Completa la casilla que falta para que $P$ sea una matriz de transición.', { dib: haz3, v: { k: 0 }, metas: { k: 4 }, alto: 150,
        manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'la casilla, en décimas' }],
        lee: v => `$0.6 + ${(v.k / 10).toFixed(1)} = ${((6 + v.k) / 10).toFixed(1)}$`,
        dice: v => (v.k === 4 ? 'La columna 1 reparte a todos: suma 1.' : v.k < 4 ? 'A la columna le falta: alguien quedaría sin lugar.' : 'La columna pasa de 1: habría más gente de la que había.') },
        'La columna 1 tiene $0.6 + 0.4 = 1$.')],
    ['Otras matrices que predicen',
      xpMira('dibujo', 'Con la misma idea, una matriz **predice** poblaciones y economías.', { dib: otras, v: { l: 0, p: 0, c: 0, d: 0 }, alto: 170 }, [
        ['En el modelo de Leslie, la primera fila dice cuántas crías tiene cada grupo de edad.', { l: 1 }],
        ['Y debajo de la diagonal, qué fracción sobrevive y pasa al grupo siguiente.', { p: 1 }],
        ['En el modelo de insumo-producto, C dice cuánto gasta cada sector de lo que producen todos.', { c: 1 }],
        ['Lo que sobra, x − Cx, es lo que se vende afuera: tiene que igualar la demanda d.', { d: 1 }],
      ], 'Leslie: Lx es la población del año siguiente. Insumo-producto: se produce x con (I − C)x = d.'),
      xpHaz('dibujo', 'Cada unidad producida gasta 0.5 adentro. Elige la producción para que lo que sobra cubra un pedido de 30.', { dib: haz4, v: { x: 30 }, metas: { x: 60 }, alto: 140,
        manijas: [{ k: 'x', min: 0, max: 100, paso: 10, et: 'producción x' }],
        lee: v => `$${v.x} - 0.5 \\cdot ${v.x} = ${v.x / 2}$`,
        dice: v => (v.x === 60 ? 'De 60 se gastan 30 adentro y sobran 30: el pedido queda cubierto.' : v.x === 30 ? 'Producir solo el pedido no alcanza: la mitad se gasta adentro.' : 'Lo que sobra no es 30.') },
        '$x - 0.5x = 30$ da $x = 60$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Dos estaciones de patinetas: cada noche se reparten según $P$. Hoy hay 20 en la primera y 10 en la segunda. Arrastra cuántas amanecen en cada una.', {
        slots: [slot5(0), slot5(1)], fichas: ['12', '18', '20', '10', '15'], meta: ['12', '18'], alto: 140, fondo: fondo5 },
        '$P\\mathbf{x} = (0.5 \\cdot 20 + 0.2 \\cdot 10,\\ 0.5 \\cdot 20 + 0.8 \\cdot 10) = (12, 18)$: siguen siendo 30.')],
  ], 'Una red cabe en una matriz y Aᵏ cuenta caminos; una matriz de transición reparte y Px predice el paso siguiente.');
}
