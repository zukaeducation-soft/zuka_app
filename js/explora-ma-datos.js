// Preicfes · Matemáticas · mundo icf-ma-datos: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
{
  const N = x => String(Math.round(x * 100) / 100);
  const Y0 = 168, H = 136, X0 = 66, W = 250;
  const yDe = (o, x) => Y0 - (Math.max(o.lo || 0, x) - (o.lo || 0)) / (o.hi - (o.lo || 0)) * H;
  const deY = (o, y) => (o.lo || 0) + (Y0 - y) / H * (o.hi - (o.lo || 0));
  // Barras con su eje (de o.lo a o.hi, rayas cada o.st). `anchos` reparte el ancho según el peso; `lin` dibuja la línea del promedio.
  const cajas = o => { const a = o.anchos || o.rot.map(() => 1), t = a.reduce((s, x) => s + x, 0); let x = X0; return a.map(w => { const c = [x, w / t * W]; x += w / t * W; return c; }); };
  const barras = (K, o) => {
    let h = '';
    for (let k = o.lo || 0; k <= o.hi + 1e-6; k += o.st) h += K.l(X0 - 6, yDe(o, k), 320, yDe(o, k), 'ls') + K.t(X0 - 12, yDe(o, k) + 4, N(k), 's tm', 'end');
    cajas(o).forEach(([x, w], i) => {
      const on = Array.isArray(o.on) ? o.on.includes(i) : o.on === i;
      h += K.r(x + (o.anchos ? 2 : 8), yDe(o, o.vals[i]), w - (o.anchos ? 4 : 16), Y0 - yDe(o, o.vals[i]), on ? 'fA' : 'fa', 3) + K.t(x + w / 2, Y0 + 17, o.rot[i], 's');
    });
    if (o.lin != null) h += K.l(X0 - 6, yDe(o, o.lin), 326, yDe(o, o.lin), 'lg d');
    if (o.lin2 != null) h += K.l(X0 - 6, yDe(o, o.lin2), 326, yDe(o, o.lin2), 'lo d');
    return h + (o.nota ? K.t(190, 18, o.nota, 's tg') : '');
  };
  const asaBarra = (k, i, o, paso, min = o.lo || 0) => ({ k, min, max: o.hi, paso, cara: 'v', en: v => { const [x, w] = cajas(o)[i]; return [x + w / 2, yDe(o, v[k])]; }, de: (x, y) => deY(o, y) });
  const asaLinea = (k, o, paso, x = 318) => ({ k, min: o.lo || 0, max: o.hi, paso, cara: 'v', en: v => [x, yDe(o, v[k])], de: (x2, y) => deY(o, y) });
  const sobra = (d, m) => d.reduce((s, x) => s + Math.max(0, x - m), 0), falta = (d, m) => d.reduce((s, x) => s + Math.max(0, m - x), 0);
  const nivel = d => v => `arriba sobran ${N(sobra(d, v.m))}, abajo faltan ${N(falta(d, v.m))}`;
  const nivelDice = d => v => `Arriba sobran ${N(sobra(d, v.m))} y abajo faltan ${N(falta(d, v.m))}.`;

  // Torta con un borde que se gira (g en grados, en el sentido del reloj desde arriba).
  const TC = [170, 104], TR = 78;
  const torta = (K, g, rot) => {
    const m = K.at(TC[0], TC[1], TR * 0.6, 90 - g / 2);
    return K.sec(TC[0], TC[1], TR, 90 - 360, 90 - g, 'fn') + (g > 0.5 ? K.sec(TC[0], TC[1], TR, 90 - g, 90, 'fA') : '') + K.t(m[0], m[1] + 5, rot, 's') + K.t(318, 30, `${N(g)}°`, 'tm', 'end');
  };
  const asaTorta = { k: 'g', min: 0, max: 360, paso: 15, cara: 'xy', en: v => [TC[0] + TR * Math.sin(v.g * Math.PI / 180), TC[1] - TR * Math.cos(v.g * Math.PI / 180)], de: (x, y) => (Math.atan2(x - TC[0], TC[1] - y) * 180 / Math.PI + 360) % 360 };

  // El piso del eje, que se sube o se baja con una perilla a la izquierda.
  const PT = [26, 168, 48];   // x de la perilla, y del piso 0, y del piso más alto
  const asaPiso = max => ({ k: 'p', min: 0, max, paso: 1, cara: 'v', en: v => [PT[0], PT[1] - v.p / max * (PT[1] - PT[2])], de: (x, y) => (PT[1] - y) / (PT[1] - PT[2]) * max });
  const conPiso = (K, o, p) => K.l(PT[0], PT[1], PT[0], PT[2], 'lm') + K.t(PT[0], PT[1] + 18, 'piso', 's tm') + barras(K, { ...o, lo: p, st: Math.max(1, Math.ceil((o.hi - p) / 6)) }) + K.t(190, 18, `A se ve de ${N(o.vals[0] - p)}, B de ${N(o.vals[1] - p)}`, 's tg');

  // Columnas del mismo alto: cada una es el 100 % de su grupo y lo pintado es la parte que cumple.
  const colX = [120, 240];
  const columnas = (K, cs) => cs.map((c, i) => K.r(colX[i] - 34, Y0 - H, 68, H, 'fn', 4) + K.r(colX[i] - 34, Y0 - c.val / c.tot * H, 68, c.val / c.tot * H, 'fA', 4) + K.t(colX[i], Y0 + 17, c.rot, 's') + K.t(colX[i], Y0 - H - 8, `${N(c.val)} de ${c.tot}`, 's tm')).join('') + K.l(40, Y0, 300, Y0, 'lm');
  const asaCol = (k, i, tot, paso) => ({ k, min: 0, max: tot, paso, cara: 'v', en: v => [colX[i], Y0 - v[k] / tot * H], de: (x, y) => (Y0 - y) / H * tot });

  // Una recta de 0 a 12 con los datos apilados y dos marcas que se corren.
  const RX = x => 30 + x / 12 * 280;
  const recta = (K, d, v) => {
    let h = K.l(30, 120, 310, 120, 'lm');
    for (let k = 0; k <= 12; k += 1) h += K.l(RX(k), 116, RX(k), 124, 'lm') + (k % 2 ? '' : K.t(RX(k), 140, k, 's tm'));
    const vistos = {};
    d.forEach(x => { vistos[x] = (vistos[x] || 0) + 1; h += K.c(RX(x), 120 - 12 * vistos[x], 5, 'fA'); });
    h += K.l(RX(v.m), 72, RX(v.m), 118, 'lg d') + K.t(RX(v.m), 50, 'mediana', 's tg');
    return h + K.l(RX(v.o), 122, RX(v.o), 160, 'lo d') + K.t(RX(v.o), 192, 'moda', 's to');
  };

  // ============================================================== Lección 1 · Leer tablas y gráficas (el periódico)
  const F1 = { hi: 8, st: 2, rot: ['mora', 'lulo', 'mango'] };
  const C1 = { hi: 60, st: 10, rot: ['antes', 'ahora'] };
  const V1 = { hi: 60, st: 10, rot: ['antes', 'después', 'vuelta'] };
  const P1 = { hi: 10, st: 2, rot: ['lun', 'mar', 'mié'] };
  const det = id => !!(EXPLORA[id] && EXPLORA[id].detalle);   // los cambios van sobre la explicación detallada (explora-det-icf-ma-datos.js)
  if (det('icf-ma-datos-1')) xpCambia('icf-ma-datos-1', {
    '^': { ...xpHaz('dibujo', '**Tu turno.** Vienes de contar frecuencias: en la tabla, jugos de **mora 4, lulo 7 y mango 2**. Esa tabla se dibuja: sube cada barra hasta su frecuencia.', {
      dib: (v, K) => barras(K, { ...F1, vals: [v.a, v.b, v.c] }), v: { a: 1, b: 1, c: 1 }, metas: { a: 4, b: 7, c: 2 }, alto: 195,
      manijas: [asaBarra('a', 0, F1, 1), asaBarra('b', 1, F1, 1), asaBarra('c', 2, F1, 1)],
      lee: v => `mora ${v.a} · lulo ${v.b} · mango ${v.c}`, dice: v => `Las barras dicen ${v.a}, ${v.b} y ${v.c}.` },
    'Una gráfica de barras es la tabla de frecuencias dibujada: la altura de cada barra es cuántas veces salió.'), conecta: 'icf-ma-frecuencias-1' },
    'Escribe cada cambio con su signo.': xpHaz('dibujo', 'Antes había **50**. Arrastra la barra de ahora hasta que el cambio sea de **−15**.', {
      dib: (v, K) => barras(K, { ...C1, vals: [50, v.b], on: 1 }), v: { b: 50 }, metas: { b: 35 }, alto: 195, manijas: [asaBarra('b', 1, C1, 5)],
      lee: v => `$${v.b} - 50 = ${v.b - 50 > 0 ? '+' : ''}${v.b - 50}$`, dice: v => (v.b > 50 ? `Subió ${v.b - 50}: el cambio lleva signo más.` : v.b < 50 ? `Bajó ${50 - v.b}: el cambio lleva signo menos.` : 'Sin cambio: 0.') },
    'El signo dice hacia dónde va: más si sube, menos si baja. $35 - 50 = -15$.'),
    'Un número pasa de **20** a **50**': xpHaz('dibujo', 'De **20** subió a **50**, un +150 %. Arrastra la tercera barra hasta que baje el **60 %** desde 50, y mira adónde llega.', {
      dib: (v, K) => barras(K, { ...V1, vals: [20, 50, v.c], on: 2 }), v: { c: 50 }, metas: { c: 20 }, alto: 195, manijas: [asaBarra('c', 2, V1, 5)],
      lee: v => `$\\tfrac{${v.c} - 50}{50} = ${N((v.c - 50) / 50 * 100)}\\,\\%$`, dice: v => `Desde 50 el cambio es de ${N((v.c - 50) / 50 * 100)} %.` },
    'Bajar el 60 % desde 50 devuelve a 20: subir 150 % y bajar 60 % se deshacen, porque cada porcentaje mira su propio «antes».'),
    'Calcula cuántos grados mide cada pedazo.': xpHaz('dibujo', 'En un curso de **24**, a **9** les gusta el cine. Gira el borde hasta que el sector del cine mida lo que le toca.', {
      dib: (v, K) => torta(K, v.g, 'cine'), v: { g: 60 }, metas: { g: 135 }, alto: 200, manijas: [asaTorta],
      lee: v => `$\\tfrac{${N(v.g)}}{360}$ de 24 son ${N(v.g / 360 * 24)}`, dice: v => `Ese sector sería de ${N(v.g / 360 * 24)} estudiantes.` },
    '$\\tfrac{9}{24}$ de 360° son 135°: el sector es la misma fracción de la vuelta que el grupo del total.'),
    '$': { ...xpHaz('dibujo', '**Tu turno.** Lo que lees en una gráfica se resume con un número. Barras **2, 9 y 4**: sube la línea hasta que lo que sobra arriba llene lo que falta abajo.', {
      dib: (v, K) => barras(K, { ...P1, vals: [2, 9, 4], lin: v.m }), v: { m: 8 }, metas: { m: 5 }, alto: 195, manijas: [asaLinea('m', P1, 0.5)],
      lee: nivel([2, 9, 4]), dice: nivelDice([2, 9, 4]) },
    'Esa altura pareja es el **promedio**: la próxima lección empieza justo aquí.'), prepara: 'icf-ma-datos-2' },
  });

  // Un eje que no empieza en cero, antes de rotula-eje (que pide hallar el piso y lo que vale cada raya).
  const PISO = ['', 'el eje empieza en 200, no en 0', 'cada raya suma 10', 'A: 200 + 1.5 · 10 = 215', 'de A a B: 2.5 rayas y 25 más', 'piso: 215 − 1.5 · 10 = 200'];
  const pisoDib = (v, K) => barras(K, { lo: 200, hi: 260, st: 10, rot: ['A', 'B', 'C'], vals: [215, 240, 225], on: v.f === 3 || v.f === 5 ? 0 : v.f === 4 ? [0, 1] : -1, nota: PISO[v.f] })
    + (v.f === 1 || v.f === 5 ? K.l(X0 - 6, Y0, 320, Y0, 'la gr') : '') + (v.f === 2 ? K.l(X0 + 2, yDe({ lo: 200, hi: 260 }, 210), X0 + 2, yDe({ lo: 200, hi: 260 }, 220), 'la gr') : '');
  const T1 = { lo: 40, hi: 70, st: 5, rot: ['A', 'B'] };
  if (det('icf-ma-datos-1')) xpCambia('icf-ma-datos-1', {
    'Aquí las rayas van de **12** en 12': viejo => [viejo,
      xpMira('dibujo', 'Algunos ejes **no empiezan en cero**. Antes de leer una barra, mira el número de abajo: ese es el **piso** del eje.', { dib: pisoDib, v: { f: 0 }, alto: 195 }, [
        ['Mira primero el número de abajo del eje. Aquí no es cero: es doscientos.', { f: 1 }],
        ['Cada raya suma diez: doscientos diez, doscientos veinte, y así hasta doscientos sesenta.', { f: 2 }],
        ['La barra A sube raya y media sobre el piso: 200 más 1.5 por 10 da 215.', { f: 3 }, '$200 + 1.5 \\cdot 10 = 215$'],
        ['Al revés: si A vale 215 y B vale 240, entre ellas hay 2.5 rayas y 25 de diferencia.', { f: 4 }, '$25 \\div 2.5 = 10$ por raya'],
        ['Para hallar el piso, bájate desde A: le quitas sus 1.5 rayas de 10 y llegas a 200.', { f: 5 }, '$215 - 1.5 \\cdot 10 = 200$'],
      ], 'Valor = piso + rayas · lo que vale cada raya. Con dos barras conocidas salen la raya y el piso.'),
      xpHaz('dibujo', 'Este eje empieza en **40** y cada raya vale **5**. Sube la barra B hasta **57.5**.', {
        dib: (v, K) => barras(K, { ...T1, vals: [50, v.b], on: 1 }), v: { b: 45 }, metas: { b: 57.5 }, alto: 195, manijas: [asaBarra('b', 1, T1, 2.5, 40)],
        lee: v => `$40 + ${N((v.b - 40) / 5)} \\cdot 5 = ${N(v.b)}$`, dice: v => `B sube ${N((v.b - 40) / 5)} rayas sobre el piso: vale ${N(v.b)}.` },
      'Se cuenta desde el piso: 40 + 3.5 · 5 = 57.5. Leída desde cero, la barra engaña.')],
  });

  // ============================================================== Lección 2 · Promedio, mediana y moda (el estadio)
  const G2 = { hi: 8, st: 2, rot: ['1', '2', '3', '4'] };
  const D2 = { hi: 8, st: 2, rot: ['Ana', 'Beto', 'Caro', 'Dani', 'cada uno'] };
  const W2 = { hi: 5, st: 1, rot: ['taller 30 %', 'examen 70 %'], anchos: [30, 70] };
  const E2 = { hi: 40, st: 10, rot: ['1', '2', '3', '4', '5'] };
  const K2 = { lo: 50, hi: 90, st: 10, rot: ['20 personas', '5'], anchos: [20, 5] };
  const H2 = { hi: 10, st: 2, rot: ['1', '2', '3', '4'] };
  const O2 = { hi: 32, st: 8, rot: ['1.º', '2.º', '3.º', '4.º'] };
  const M2 = { hi: 20, st: 4, rot: ['1', '2', '3', '4', '5'] };
  const P2 = { hi: 5, st: 1, rot: ['nota', '30 %'] };
  const kilos = d => [20 * Math.max(0, 60 - d) + 5 * Math.max(0, 80 - d), 20 * Math.max(0, d - 60) + 5 * Math.max(0, d - 80)];
  if (det('icf-ma-datos-2')) xpCambia('icf-ma-datos-2', {
    '^': { ...xpHaz('dibujo', '**Tu turno.** De frecuencias: **3** jugadoras hicieron **2** goles y **1** hizo **6**. Las cuatro son barras: sube la línea a su promedio.', {
      dib: (v, K) => barras(K, { ...G2, vals: [2, 2, 2, 6], lin: v.m }), v: { m: 4 }, metas: { m: 3 }, alto: 195, manijas: [asaLinea('m', G2, 0.5)],
      lee: nivel([2, 2, 2, 6]), dice: nivelDice([2, 2, 2, 6]) },
    'No es 4, la mitad entre 2 y 6: el 2 sale tres veces y pesa más. $\\tfrac{3 \\cdot 2 + 6}{4} = 3$.'), conecta: 'icf-ma-frecuencias-1' },
    'Cuatro hermanos tienen 2, 6, 3 y 5 dulces': xpHaz('dibujo', 'Cuatro hermanos tienen **2, 6, 3 y 5** dulces. Si los juntan y los reparten parejo, ¿cuánto le toca a cada uno? Sube su barra.', {
      dib: (v, K) => barras(K, { ...D2, vals: [2, 6, 3, 5, v.c], on: 4 }), v: { c: 1 }, metas: { c: 4 }, alto: 195, manijas: [asaBarra('c', 4, D2, 0.5)],
      lee: v => `$4 \\cdot ${N(v.c)} = ${N(4 * v.c)}$ de 16 dulces`, dice: v => (4 * v.c < 16 ? `Sobran ${N(16 - 4 * v.c)} dulces sin repartir.` : 4 * v.c > 16 ? `Faltan ${N(4 * v.c - 16)} dulces.` : 'Alcanza justo.') },
    'Juntos son 16 y $16 \\div 4 = 4$: el promedio es lo que le toca a cada uno al repartir parejo.'),
    'Con estos datos, 8, 2, 6, 2, 10 y 5': xpHaz('dibujo', 'Datos: **8, 2, 6, 2, 10 y 5**. Corre la marca de la **mediana** y la de la **moda** hasta su lugar en la recta.', {
      dib: (v, K) => recta(K, [8, 2, 6, 2, 10, 5], v), v: { m: 9, o: 11 }, metas: { m: 5.5, o: 2 }, alto: 200,
      manijas: [{ k: 'm', min: 0, max: 12, paso: 0.5, cara: 'h', en: v => [RX(v.m), 72], de: x => (x - 30) / 280 * 12 }, { k: 'o', min: 0, max: 12, paso: 0.5, cara: 'h', en: v => [RX(v.o), 160], de: x => (x - 30) / 280 * 12 }],
      lee: v => `mediana ${N(v.m)} · moda ${N(v.o)}`, dice: v => `A la izquierda de la mediana quedan ${[8, 2, 6, 2, 10, 5].filter(x => x < v.m).length} datos.` },
    'Ordenados: 2, 2, 5, 6, 8, 10. La mediana queda entre 5 y 6, en 5.5; la moda es el 2, la pila más alta.'),
    'Ordena de menor a mayor **30, 18, 25 y 18**': xpHaz('dibujo', 'Datos **30, 18, 25 y 18**. Ordenados quedan en escalera: sube cada barra hasta su dato, del menor al mayor.', {
      dib: (v, K) => barras(K, { ...O2, vals: [v.a, v.b, v.c, v.d], on: [0, 1, 2, 3] }), v: { a: 10, b: 10, c: 10, d: 10 }, metas: { a: 18, b: 18, c: 25, d: 30 }, alto: 195,
      manijas: [asaBarra('a', 0, O2, 1), asaBarra('b', 1, O2, 1), asaBarra('c', 2, O2, 1), asaBarra('d', 3, O2, 1)],
      lee: v => `${v.a}, ${v.b}, ${v.c}, ${v.d}`, dice: v => (v.a <= v.b && v.b <= v.c && v.c <= v.d ? 'La escalera sube: van en orden.' : 'Alguna barra baja: la escalera no va en orden.') },
    'En orden: 18, 18, 25, 30. El 18 que se repite va dos veces, una al lado de la otra.'),
    'Ordena de menor a mayor **12, 7, 19, 7 y 15**': xpHaz('dibujo', 'Datos **12, 7, 19, 7 y 15**. Lleva la línea a la **mediana**: tiene que dejar dos barras por debajo y dos por encima.', {
      dib: (v, K) => barras(K, { ...M2, vals: [12, 7, 19, 7, 15], lin: v.m }), v: { m: 7 }, metas: { m: 12 }, alto: 195, manijas: [asaLinea('m', M2, 1)],
      lee: v => `debajo ${[12, 7, 19, 7, 15].filter(x => x < v.m).length} · encima ${[12, 7, 19, 7, 15].filter(x => x > v.m).length}`, dice: v => `Debajo de la línea quedan ${[12, 7, 19, 7, 15].filter(x => x < v.m).length} barras y encima ${[12, 7, 19, 7, 15].filter(x => x > v.m).length}.` },
    'Ordenados: 7, 7, 12, 15, 19. La mediana es 12, el del centro: dos datos abajo y dos arriba.'),
    'Completa las tres cuentas.': xpHaz('dibujo', 'El **30 %** se escribe **0.3**. Una nota vale **5**: sube la barra hasta el **30 %** de esa nota.', {
      dib: (v, K) => barras(K, { ...P2, vals: [5, v.c], on: 1 }), v: { c: 4 }, metas: { c: 1.5 }, alto: 195, manijas: [asaBarra('c', 1, P2, 0.1)],
      lee: v => `$\\tfrac{${N(v.c)}}{5} = ${N(v.c / 5 * 100)}\\,\\%$`, dice: v => `Esa barra es el ${N(v.c / 5 * 100)} % de la nota.` },
    '$0.3 \\cdot 5 = 1.5$: tomar el 30 % de algo es multiplicarlo por 0.3.'),
    'En el taller, que vale el 30 %': xpHaz('dibujo', 'Taller **5** (vale **30 %**) y examen **3** (vale **70 %**): cada barra es tan ancha como su peso. Sube la línea hasta la nota definitiva.', {
      dib: (v, K) => barras(K, { ...W2, vals: [5, 3], lin: v.d }), v: { d: 4.5 }, metas: { d: 3.6 }, alto: 195, manijas: [asaLinea('d', W2, 0.1)],
      lee: v => `arriba $0.3 \\cdot ${N(Math.max(0, 5 - v.d))}$, abajo $0.7 \\cdot ${N(Math.max(0, v.d - 3))}$`, dice: v => `Sobra ${N(0.3 * Math.max(0, 5 - v.d))} arriba y falta ${N(0.7 * Math.max(0, v.d - 3))} abajo.` },
    'La barra ancha pesa más y jala la línea: $0.3 \\cdot 5 + 0.7 \\cdot 3 = 3.6$, más cerca del 3 que del 5.'),
    'En **5, 8, 8, 11, 18** el 18 se copió': xpHaz('dibujo', 'En **5, 8, 8, 11, 18** el 18 se copió como **38**. Lleva la línea del **promedio** (derecha) y la de la **mediana** (izquierda) a lo que da la lista mal copiada.', {
      dib: (v, K) => barras(K, { ...E2, vals: [5, 8, 8, 11, 38], on: 4, lin: v.p, lin2: v.m }), v: { p: 8, m: 14 }, metas: { p: 14, m: 8 }, alto: 195,
      manijas: [asaLinea('p', E2, 1, 318), asaLinea('m', E2, 1, 36)],
      lee: v => `promedio ${v.p} · mediana ${v.m}`, dice: v => `Con la línea en ${v.p} arriba sobran ${sobra([5, 8, 8, 11, 38], v.p)} y abajo faltan ${falta([5, 8, 8, 11, 38], v.p)}.` },
    'El 38 sube el promedio de 10 a 14, pero la mediana sigue en 8: el del centro no cambia.'),
    'Un grupo de 20 personas promedia 60 kg': xpHaz('dibujo', '**20** personas promedian **60** kg y otras **5** promedian **80** kg. Cada bloque es tan ancho como su grupo: sube la línea al promedio de las 25.', {
      dib: (v, K) => barras(K, { ...K2, vals: [60, 80], lin: v.d }), v: { d: 70 }, metas: { d: 64 }, alto: 195, manijas: [asaLinea('d', K2, 1)],
      lee: v => `arriba sobran ${kilos(v.d)[0]} kg · abajo faltan ${kilos(v.d)[1]} kg`, dice: v => `Sobran ${kilos(v.d)[0]} kg arriba y faltan ${kilos(v.d)[1]} abajo.` },
    'No es 70, el punto medio: $\\tfrac{20 \\cdot 60 + 5 \\cdot 80}{25} = 64$. El grupo grande jala el promedio.'),
    '$': { ...xpHaz('dibujo', '**Tu turno.** Estos datos salen de **4** hinchas en el estadio: **3, 5, 4 y 8** partidos al mes. Sube la línea a su promedio.', {
      dib: (v, K) => barras(K, { ...H2, vals: [3, 5, 4, 8], lin: v.m }), v: { m: 8 }, metas: { m: 5 }, alto: 195, manijas: [asaLinea('m', H2, 0.5)],
      lee: nivel([3, 5, 4, 8]), dice: nivelDice([3, 5, 4, 8]) },
    'Promedio 5, pero solo de quienes estaban en el estadio. Si esa muestra sirve para toda la ciudad, lo verás en la próxima lección.'), prepara: 'icf-ma-datos-3' },
  });

  // ============================================================== Lección 3 · Muestras y conclusiones (la encuestadora)
  const S3 = { hi: 24, st: 4, rot: ['1', '2', '3', '4', '5'] };
  const T3 = { hi: 30, st: 2, lo: 18, rot: ['A', 'B'] };
  const R3 = { hi: 100, st: 20, rot: ['rojo', 'azul'] };
  const M3 = { hi: 80, st: 20, rot: ['10 y 11', '8 y 9', 'otros'] };
  const Z3 = { hi: 10, st: 2, rot: ['1', '2', '3'] };
  if (det('icf-ma-datos-3')) xpCambia('icf-ma-datos-3', {
    '^': { ...xpHaz('dibujo', '**Tu turno.** De la lección anterior: un dato raro jala el promedio. Horas de sueño: **6, 7, 7, 8** y alguien anotó **22**. Lleva la línea al promedio.', {
      dib: (v, K) => barras(K, { ...S3, vals: [6, 7, 7, 8, 22], on: 4, lin: v.m }), v: { m: 7 }, metas: { m: 10 }, alto: 195, manijas: [asaLinea('m', S3, 0.5)],
      lee: nivel([6, 7, 7, 8, 22]), dice: nivelDice([6, 7, 7, 8, 22]) },
    'Da 10 horas, y casi nadie duerme así. Antes de concluir algo de una encuesta, mira de dónde salen sus datos.'), conecta: 'icf-ma-datos-2' },
    'Baja el piso del eje hasta que el dibujo deje de engañar': xpHaz('dibujo', 'La tienda A vendió **30** y la B, **36**. Baja el piso del eje con la perilla de la izquierda hasta que el dibujo deje de engañar.', {
      dib: (v, K) => conPiso(K, { hi: 40, rot: ['A', 'B'], vals: [30, 36] }, v.p), v: { p: 27 }, metas: { p: 0 }, alto: 200, manijas: [asaPiso(28)],
      lee: v => `B se ve $\\tfrac{${36 - v.p}}{${30 - v.p}} = ${N((36 - v.p) / (30 - v.p))}$ veces A`, dice: v => `En el dibujo B parece ${N((36 - v.p) / (30 - v.p))} veces A; de verdad es 1.2 veces.` },
    'Con el piso en 0, B se ve 1.2 veces A, que es la verdad: vendió un 20 % más, no el triple.'),
    'Mueve el **piso** hasta que B parezca **5 veces**': xpHaz('dibujo', 'A vale **33** y B vale **45**. Sube el **piso** hasta que B parezca **5 veces** más alta que A.', {
      dib: (v, K) => conPiso(K, { hi: 48, rot: ['A', 'B'], vals: [33, 45] }, v.p), v: { p: 0 }, metas: { p: 30 }, alto: 200, manijas: [asaPiso(32)],
      lee: v => `$\\tfrac{45 - ${v.p}}{33 - ${v.p}} = ${N((45 - v.p) / (33 - v.p))}$`, dice: v => `B sobresale ${45 - v.p} y A, ${33 - v.p}.` },
    'Con el piso en 30, A sobresale 3 y B 15, cinco veces más. Y de verdad B solo tiene 12 más que A.'),
    'Un eje empieza en 18': xpHaz('dibujo', 'El eje empieza en **18** y A vendió **20**. Sube la barra de B hasta que **parezca 4 veces** la de A, y lee cuánto vendió de verdad.', {
      dib: (v, K) => barras(K, { ...T3, vals: [20, v.b], on: 1 }), v: { b: 20 }, metas: { b: 26 }, alto: 195, manijas: [asaBarra('b', 1, T3, 1, 18)],
      lee: v => `en el dibujo $\\tfrac{${v.b - 18}}{2}$ · de verdad $\\tfrac{${v.b}}{20}$`, dice: v => `Se ve ${N((v.b - 18) / 2)} veces A; de verdad vende ${N(v.b / 20)} veces.` },
    'Se ve 4 veces más alta con 26 contra 20, pero B vendió solo un 30 % más que A.'),
    'El equipo rojo ganó 12 de sus 20': xpHaz('dibujo', 'El rojo ganó **12 de 20** partidos y el azul **15 de 30**. Sube cada barra hasta el porcentaje de partidos que ganó.', {
      dib: (v, K) => barras(K, { ...R3, vals: [v.r, v.a], on: [0, 1] }), v: { r: 20, a: 20 }, metas: { r: 60, a: 50 }, alto: 195, manijas: [asaBarra('r', 0, R3, 5), asaBarra('a', 1, R3, 5)],
      lee: v => `rojo ${v.r} % · azul ${v.a} %`, dice: v => `${v.r} % de 20 son ${N(v.r / 5)}; ${v.a} % de 30 son ${N(v.a * 0.3)}.` },
    'Rojo 60 % y azul 50 %: el azul ganó más partidos, pero una parte menor de los suyos.'),
    'En el grupo A, **21 de 28** reciclan': xpHaz('dibujo', 'En el grupo A, **21 de 28** reciclan. En B hay **40**. Sube la parte pintada de B hasta tener la **misma proporción**.', {
      dib: (v, K) => columnas(K, [{ val: 21, tot: 28, rot: 'grupo A' }, { val: v.b, tot: 40, rot: 'grupo B' }]), v: { b: 10 }, metas: { b: 30 }, alto: 195, manijas: [asaCol('b', 1, 40, 1)],
      lee: v => `$\\tfrac{21}{28}$ frente a $\\tfrac{${v.b}}{40}$`, dice: v => `B recicla el ${N(v.b / 40 * 100)} %; A, el 75 %.` },
    '$\\tfrac{21}{28} = 75\\,\\%$ y el 75 % de 40 son 30: las dos columnas quedan pintadas a la misma altura.'),
    'Hay **70 %** en grado 10 y 11': xpHaz('dibujo', 'Hay **70 %** en grado 10 y 11, **25 %** en 8 y 9, y **5 %** en otros. Sube cada barra para una muestra de **80** con esa mezcla.', {
      dib: (v, K) => barras(K, { ...M3, vals: [v.a, v.b, v.c], on: [0, 1, 2] }), v: { a: 30, b: 30, c: 20 }, metas: { a: 56, b: 20, c: 4 }, alto: 195,
      manijas: [asaBarra('a', 0, M3, 2), asaBarra('b', 1, M3, 2), asaBarra('c', 2, M3, 2)],
      lee: v => `${v.a} + ${v.b} + ${v.c} = ${v.a + v.b + v.c}`, dice: v => `Así serían ${N(v.a / 0.8)} %, ${N(v.b / 0.8)} % y ${N(v.c / 0.8)} %.` },
    'El 70 % de 80 son 56, el 25 % son 20 y el 5 % son 4: la muestra tiene la misma mezcla que el colegio.'),
    'Una ciudad tiene 30 000 jóvenes': xpHaz('dibujo', 'Una ciudad tiene **30 000** jóvenes. De **200** sorteados, **50** montan en bici a diario. Sube la columna de la ciudad (en miles) hasta tu estimación.', {
      dib: (v, K) => columnas(K, [{ val: 50, tot: 200, rot: 'muestra' }, { val: v.c, tot: 30, rot: 'ciudad (miles)' }]), v: { c: 15 }, metas: { c: 7.5 }, alto: 195, manijas: [asaCol('c', 1, 30, 0.5)],
      lee: v => `$\\tfrac{50}{200}$ frente a $\\tfrac{${N(v.c)}}{30}$`, dice: v => `En la ciudad serían el ${N(v.c / 30 * 100)} %; en la muestra, el 25 %.` },
    'En la muestra monta el 25 %, y el 25 % de 30 000 son 7 500 jóvenes. Vale si el sorteo fue entre todos.'),
    '$': { ...xpHaz('dibujo', '**Tu turno.** Lo que sigue es medir cuánto se **separan** los datos. Barras **2, 6 y 10**: lleva la línea al promedio y mira cuánto se aleja cada una.', {
      dib: (v, K) => barras(K, { ...Z3, vals: [2, 6, 10], lin: v.m }), v: { m: 9 }, metas: { m: 6 }, alto: 195, manijas: [asaLinea('m', Z3, 0.5)],
      lee: v => `distancias ${[2, 6, 10].map(d => N(Math.abs(d - v.m))).join(', ')}`, dice: nivelDice([2, 6, 10]) },
    'Promedio 6, y las barras se alejan 4, 0 y 4: esa distancia al promedio es la **dispersión**, el tema que sigue.'), prepara: 'icf-ma-dispersion-1' },
  });

  // Los ejercicios nuevos, cada uno tras el capítulo que practica (la zona de examen sigue cerrando la lección).
  if (det('icf-ma-datos-1')) EXPLORA['icf-ma-datos-1'].practica = {
    'Paso a paso: leer entre las rayas': ['rotula-eje'], 'Paso a paso: dibujar una tabla': ['tabla-manchada'], 'Paso a paso: subir y volver': ['vuelve-precio'],
    'Paso a paso: la línea que sube': ['titular-contra'], 'La torta': ['torta-desde-barras'], 'Paso a paso: de la tabla a la torta': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
  if (det('icf-ma-datos-2')) EXPLORA['icf-ma-datos-2'].practica = {
    'Paso a paso: el centro de muchos': ['marcador-danado'], 'Paso a paso: tres resúmenes': ['cinco-notas'], 'El dato que jala y el que pesa': ['boletin-ponderado'],
    'Paso a paso: qué cambia y qué no': ['balancin-datos'], 'Más difícil: juntar dos grupos': ['estadio-promedio'], 'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
  if (det('icf-ma-datos-3')) EXPLORA['icf-ma-datos-3'].practica = {
    'Paso a paso: cortar el eje': ['afiche-piso'], 'Grupos de distinto tamaño': ['junta-sondeos'], 'Paso a paso: la misma proporción': ['mayoria-barrios'],
    'Paso a paso: una muestra con la misma mezcla': ['encuesta-estadio'], 'Más difícil: lo que sí se concluye': ['lago-marcados'], 'Paso a paso: escribir la conclusión': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
}
