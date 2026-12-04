// Aritmética · «Razones, proporciones y porcentajes» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección,
// desde cero, con los ejercicios intercalados (`practica`). Reemplaza las de js/explora-alg-mundos-3-5.js (carga después).
// Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const mil = n => String(N(n)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 190) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // Jarra con a partes de color (abajo) y b de base (arriba); con m la mezcla se revuelve.
  const jarra = (K, x, y, w, h, a, b, cap, m, tinte = 'fG', base = 'fg') => {
    const u = h / cap, ha = Math.max(0, a) * u, hb = Math.max(0, b) * u, fondo = y + h, top = fondo - ha - hb, fu = a + b > 0 ? a / (a + b) : 0;
    const capas = K.r(x + 2, fondo - ha, w - 4, ha, `${tinte} sn`, 2) + K.r(x + 2, top, w - 4, hb, 'fc sn', 2);
    const mezcla = K.r(x + 2, top, w - 4, ha + hb, `${base} sn`, 2) + K.f(fu * 1.5, K.r(x + 2, top, w - 4, ha + hb, `${tinte} sn`, 2));
    return K.f(1 - m, capas) + K.f(m, mezcla) + K.r(x, y, w, h, 'fn', 7) + K.arc(x + w, y + h * 0.42, h * 0.2, 90, -90, '');
  };
  // Dos jarras. v { a1, b1, a2, b2, m, la, lb, t, r }
  const jarras = (v, K) => pie(K, v, 178) + jarra(K, 56, 36, 76, 104, v.a1, v.b1, 14, v.m) + jarra(K, 196, 36, 76, 104, v.a2, v.b2, 14, v.m) +
    K.t(98, 156, v.la || '', 's') + K.t(238, 156, v.lb || '', 's');
  // Objetos de dos clases en fila; con g se encierran en grupos de g. v { a, b, g, gente, t, r }
  const fila = (v, K) => {
    const a = N(v.a), b = N(v.b), n = a + b, g = N(v.g), X = i => 170 + (i % 10 - 4.5) * 29, Y = i => 72 + Math.floor(i / 10) * 44;
    let h = pie(K, v, 176);
    for (const i of rango(n)) {
      const c = i < a ? 'fo' : 'fG';
      h += N(v.gente) ? K.c(X(i), Y(i) - 9, 6, c) + K.r(X(i) - 7, Y(i) - 2, 14, 15, c, 6) : K.c(X(i), Y(i), 10, c);
    }
    if (g) for (let s = 0; s < n; s += g) h += K.r(X(s) - 14, Y(s) - 20, 29 * Math.min(g, n - s) - 1, 40, 'fn d', 10);
    return h;
  };
  // Dos ofertas de paquetes. v { n1, p1, n2, p2, u (1 = ver precio de uno), t, r }
  const tienda = (v, K) => {
    let h = pie(K, v, 180);
    [[N(v.n1), v.p1, 90], [N(v.n2), v.p2, 250]].forEach(([n, P, cx]) => {
      h += K.r(cx - 70, 36, 140, 86, 'fc', 10) + K.p([[cx + 38, 36], [cx + 62, 36], [cx + 70, 44], [cx + 70, 66]], 'fop');
      for (const i of rango(n)) h += K.r(cx - 60 + (i % 6) * 20, 46 + Math.floor(i / 6) * 30, 14, 24, 'fg', 3);
      h += K.t(cx, 140, `${n} por ${mil(P)}`, 's') + K.f(v.u, K.t(cx, 158, `uno: ${mil(P / Math.max(1, n))}`, 's to'));
    });
    return h + K.l(10, 127, 330, 127, 'lm') + K.c(170, 70, 7, 'fk') + K.p([[160, 122], [180, 122], [176, 82], [164, 82]], 'fa');
  };
  // Mapa con su escala: c centímetros de k km. v { c, k, t, r }
  const mapa = (v, K) => {
    const c = N(v.c);
    let h = pie(K, v, 182) + K.r(14, 34, 312, 96, 'fc', 8) + K.pl([[40, 34], [70, 70], [56, 130]], 'la') + K.c(40, 104, 7, 'fk');
    for (const i of rango(c)) h += K.r(40 + i * 24, 98, 23, 12, i % 2 ? 'fa' : 'fg', 2);
    h += K.c(40 + c * 24, 104, 7, 'fk') + K.r(190, 42, 126, 24, 'fop', 4) + K.t(196, 58, `1 cm : ${N(v.k)} km`, 's ta', 'start');
    for (let i = 0; i <= 10; i++) h += K.l(40 + i * 24, 140, 40 + i * 24, i % 5 ? 145 : 150, 'lm');
    return h + K.l(40, 140, 280, 140, 'lm') + K.t(40, 162, '0', 's tm') + K.t(160, 162, '5 cm', 's tm') + K.t(280, 162, '10 cm', 's tm');
  };
  // Balanza con dos rótulos. v { a (inclinación), L, D, t, r }
  const balz = (v, K) => {
    const g = v.a * Math.PI / 180, c = Math.cos(g) * 100, s = Math.sin(g) * 100, P = [170 - c, 70 + s], Q = [170 + c, 70 - s];
    let h = pie(K, v, 184) + K.p([[170, 70], [154, 150], [186, 150]], 'fc') + K.l(130, 150, 210, 150, 'gr') + K.l(P[0], P[1], Q[0], Q[1], 'gr');
    for (const [W, t] of [[P, v.L], [Q, v.D]]) h += K.l(W[0], W[1], W[0] - 24, W[1] + 32, 'lm') + K.l(W[0], W[1], W[0] + 24, W[1] + 32, 'lm') + K.r(W[0] - 36, W[1] + 32, 72, 8, 'fa', 4) + K.t(W[0], W[1] + 26, t || '', 's');
    return h + K.c(170, 70, 5, 'fk');
  };
  // Tabla de dos filas con números escritos en texto. v { e1, e2, f1, f2, t, r }
  const tabla = (v, K) => {
    const a = (v.f1 || '').split(' '), b = (v.f2 || '').split(' ');
    let h = pie(K, v, 176) + K.l(14, 104, 326, 104, 'lm') + K.l(92, 52, 92, 150, 'lm') + K.t(18, 86, v.e1 || '', 's', 'start') + K.t(18, 134, v.e2 || '', 's', 'start');
    a.forEach((x, i) => { h += K.t(124 + i * 52, 86, x.replace(/_/g, ' '), 'b'); });
    b.forEach((x, i) => { h += K.t(124 + i * 52, 134, x.replace(/_/g, ' '), 'b ta'); });
    return h;
  };
  // Rectángulo de trabajo: o filas (trabajadores) por d columnas (días). v { o, d, t, r }
  const rect = (v, K) => {
    const o = N(v.o), d = N(v.d), c = Math.min(20, 300 / Math.max(1, d)), x0 = 170 - d * c / 2;
    let h = pie(K, v, 182);
    for (const i of rango(o)) h += K.c(x0 - 14, 46 + i * 15, 5, 'fg');
    for (const i of rango(o)) for (const j of rango(d)) h += K.r(x0 + j * c, 40 + i * 15, c - 2, 13, 'fa', 2);
    return h;
  };
  // Dos barras para comparar cantidades. v { a, b, max, la, lb, t, r }
  const barras2 = (v, K) => {
    const u = 210 / Math.max(1, v.max);
    const xa = 108 + v.a * u, xb = 108 + v.b * u, d = xb > xa + 6 ? 1 : xb < xa - 6 ? -1 : 0;
    return pie(K, v, 172) + K.l(108, 42, 108, 140, 'lm') + K.t(100, 70, v.la || '', 's', 'end') + K.r(108, 50, v.a * u, 30, 'fg', 4) + K.t(100, 122, v.lb || '', 's', 'end') + K.r(108, 102, v.b * u, 30, 'fa', 4) +
      K.l(xa, 44, xa, 140, 'ls d') + (d ? K.l(xa, 91, xb, 91, 'lo') + K.p([[xb, 91], [xb - 7 * d, 86], [xb - 7 * d, 96]], 'fop') : '');
  };
  // Cuadrícula de 100: k casillas de un color y q del otro. v { k, q, t, r }
  const cuad = (v, K) => {
    const k = N(v.k), q = N(v.q), s = 12, x = 110, y = 36;
    let h = pie(K, v, 184) + K.r(x, y, 120, 120, 'fc', 2);
    for (const i of rango(Math.min(100, k + q))) h += K.r(x + (i % 10) * s, y + Math.floor(i / 10) * s, s, s, i < k ? 'fa' : 'fg', 1);
    for (let i = 1; i < 10; i++) h += K.l(x + i * s, y, x + i * s, y + 120, 'ls') + K.l(x, y + i * s, x + 120, y + i * s, 'ls');
    return h;
  };
  // Barra del 100 %: se pinta hasta k %, partida en d trozos. v { k, d, t, r, s (rótulo de cada trozo) }
  const barra100 = (v, K) => {
    const d = Math.max(1, N(v.d));
    let h = pie(K, v, 164) + K.r(20, 60, 300, 40, 'fc', 4) + K.r(20, 60, v.k * 3, 40, 'fa', 3);
    for (let i = 1; i < d; i++) h += K.l(20 + i * 300 / d, 54, 20 + i * 300 / d, 106, 'lm');
    if (v.s) for (const i of rango(d)) h += K.t(20 + (i + 0.5) * 300 / d, 126, v.s, 's');
    return h + K.t(20, 50, '0 %', 's tm', 'start') + K.t(320, 50, '100 %', 's tm', 'end');
  };
  // Etiqueta de precio y barra de antes y de ahora. v { P, n, max, t, r }
  const precio = (v, K) => {
    const u = 280 / Math.max(1, v.max);
    let h = pie(K, v, 176) + K.p([[20, 52], [34, 38], [130, 38], [130, 66], [34, 66]], 'fg') + K.c(32, 52, 3, 'fop') + K.t(82, 58, `${mil(v.P)}`, 's');
    h += K.t(20, 92, 'antes', 's tm', 'start') + K.r(64, 78, v.P * u, 20, 'fc', 3);
    return h + K.t(20, 130, 'ahora', 's tm', 'start') + K.r(64, 116, v.n * u, 20, 'fa', 3) + K.l(64 + v.P * u, 72, 64 + v.P * u, 142, 'ls d');
  };
  // Escalones: hasta cuatro barras seguidas. v { b0, b1, b2, b3, esc, t, r }
  const escalones = (v, K) => {
    let h = pie(K, v, 180) + K.l(14, 150, 326, 150, 'lm');
    [v.b0, v.b1, v.b2, v.b3].forEach((b, i) => { if (b > 0.5) h += K.r(30 + i * 76, 150 - b * v.esc, 56, b * v.esc, i ? 'fa' : 'fg', 4) + K.t(58 + i * 76, 144 - b * v.esc, mil(b), 's'); });
    return h;
  };
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);

  // ============================================================================================= 1 · razones
  xpLec('alg-12', [
    ['Desde cero: comparar dos cantidades',
      mira(fila, 'En la cancha hay **4 balones** y **6 conos**. ¿Cómo se comparan dos cantidades?', { a: 4, b: 6, g: 0, gente: 0, t: '', r: '' }, [
        ['Verde son balones y dorado son conos. Hay 4 y 6.', { t: '4 balones y 6 conos' }],
        ['Una forma de comparar es restar: hay 2 conos más que balones.', { r: '6 − 4 = 2' }],
        ['La otra es dividir: cuántos de uno hay por cada uno del otro.', { r: '4 : 6' }],
        ['Esa comparación por división se llama razón. Se lee «4 es a 6».', { t: 'una razón' }],
        ['Si los juntamos de a dos, quedan 2 grupos de balones y 3 de conos.', { g: 2, t: 'grupos de 2', r: '4 : 6 = 2 : 3' }],
        ['Dos balones por cada tres conos: así se dice la razón más simple.', { r: '2 : 3' }],
      ], 'Razón: comparar dos cantidades dividiendo. Se simplifica como una fracción.'),
      casillas('Escribe la razón **simplificada**.', [['$\\text{12 lápices y 4 borradores}$', '3 : 1'], ['$\\text{10 sillas y 15 mesas}$', '2 : 3']], ['3 : 1', '2 : 3', '1 : 3', '12 : 4', '3 : 2'],
        'Divide los dos números entre el número más grande que los divida a ambos.', 'La razón se simplifica dividiendo las dos partes por lo mismo.')],
    ['Parte con parte, parte con el todo',
      mira(fila, 'En una fila del banco hay **3 mujeres** y **5 hombres**. Hay dos maneras de compararlos.', { a: 3, b: 5, g: 0, gente: 1, t: '', r: '' }, [
        ['Tres mujeres en verde y cinco hombres en dorado.', { t: '3 mujeres y 5 hombres' }],
        ['Parte con parte: mujeres a hombres. La razón es 3 : 5.', { r: 'mujeres : hombres = 3 : 5' }],
        ['Parte con el todo: mujeres a toda la fila. Primero se cuenta el total.', { t: 'el todo: 3 + 5 = 8' }],
        ['Las mujeres son 3 de cada 8 personas de la fila.', { r: 'mujeres : total = 3 : 8' }],
        ['Y los hombres, 5 de cada 8. Esa razón es como una fracción: 5/8.', { r: 'hombres : total = 5 : 8' }],
        ['Ojo con el orden: 3 : 5 no es lo mismo que 5 : 3.', { t: 'el orden importa' }],
      ], 'Parte con parte compara dos grupos; parte con el todo compara un grupo con la suma de todos.'),
      casillas('En un parqueadero hay **4 motos** y **8 carros**. Escribe cada razón simplificada.', [['$\\text{motos : carros}$', '1 : 2'], ['$\\text{motos : total}$', '1 : 3']], ['1 : 2', '1 : 3', '2 : 1', '4 : 12', '1 : 4'],
        'El total son todos los vehículos. Después simplifica.', 'Para la razón con el todo, primero se suman las partes.')],
    ['La misma razón, más grande',
      mira(jarras, 'Un fresco de maracuyá: **1 vaso de pulpa por cada 3 de agua**. ¿Qué pasa si se prepara más?', { a1: 1, b1: 3, a2: 0, b2: 0, m: 0, la: '', lb: '', t: '', r: '' }, [
        ['La jarra de la izquierda tiene la receta: 1 de pulpa y 3 de agua.', { la: '1 : 3', t: 'la receta' }],
        ['Al revolver, toma un color. Ese color depende de la razón.', { m: 1 }],
        ['Si se duplica todo, 2 de pulpa y 6 de agua, el color es el mismo.', { a2: 2, b2: 6, lb: '2 : 6', m: 0 }],
        ['Revuelta, la jarra grande sabe igual: la razón no cambió.', { m: 1, r: '1 : 3 = 2 : 6' }],
        ['Pero si se suma 1 a cada parte, 2 y 4, el fresco queda más fuerte.', { a2: 2, b2: 4, lb: '2 : 4', r: '2 : 4 ≠ 1 : 3' }],
        ['La razón se conserva multiplicando las dos partes por el mismo número.', { a2: 3, b2: 9, lb: '3 : 9', r: '× 3 y × 3' }],
      ], 'Multiplicar o dividir las dos partes por lo mismo conserva la razón; sumar no.'),
      xpHaz('dibujo', 'La receta es **1 : 3**. Ya hay **3 vasos de pulpa**. Pon el agua que conserva el sabor.', { dib: jarras, v: { a1: 1, b1: 3, a2: 3, b2: 0, m: 0, la: '1 : 3', lb: '', t: '', r: '' }, alto: 240,
        manijas: [sl('b2', 0, 11, 'vasos de agua')], metas: { b2: 9 }, pista: 'La pulpa se multiplicó por 3: el agua también.' }, '3 de pulpa piden 9 de agua.')],
    ['Razón unitaria: el precio de uno',
      mira(tienda, 'En la tienda: **4 bolsas de leche por 13 200** o **6 por 19 200**. ¿Cuál conviene?', { n1: 4, p1: 13200, n2: 6, p2: 19200, u: 0, t: '', r: '' }, [
        ['La oferta de 4 cuesta menos plata, pero trae menos bolsas.', { t: 'dos ofertas distintas' }],
        ['Para comparar con justicia, se mira cuánto vale una sola bolsa.', { r: 'precio ÷ cantidad' }],
        ['13 200 entre 4 da 3 300 por bolsa.', { u: 1, r: '13 200 ÷ 4 = 3 300' }],
        ['19 200 entre 6 da 3 200 por bolsa.', { r: '19 200 ÷ 6 = 3 200' }],
        ['La de 6 bolsas sale 100 pesos más barata por bolsa.', { t: 'gana la de 6', r: '3 200 < 3 300' }],
        ['Esa razón precio entre unidades se llama razón unitaria.', { t: 'razón unitaria' }],
      ], 'Razón unitaria: cuánto vale o cuánto rinde una sola unidad. Sirve para comparar ofertas.'),
      casillas('Halla el precio de **uno**.', [['$\\text{5 panes por 3\\,000}$', '600'], ['$\\text{8 huevos por 4\\,400}$', '550']], ['600', '550', '1 500', '440', '650'],
        'Divide el precio entre la cantidad.', 'Precio de uno = precio total ÷ número de unidades.')],
    ['Escalas: mapas y planos',
      mira(mapa, 'Un mapa es un dibujo achicado. La **escala** dice cuánto se achicó.', { c: 0, k: 20, t: '', r: '' }, [
        ['Este mapa tiene escala 1 cm : 20 km.', { t: 'la escala del mapa' }],
        ['Quiere decir que cada centímetro del papel son 20 km de verdad.', { c: 1, r: '1 cm → 20 km' }],
        ['Un camino de 4 cm en el mapa mide 4 veces 20 km.', { c: 4, r: '4 · 20 = 80 km' }],
        ['Al revés: 120 km reales son 120 entre 20, o sea 6 cm.', { c: 6, r: '120 ÷ 20 = 6 cm' }],
        ['Un plano 1 : 100 es igual: 1 cm del papel son 100 cm de verdad.', { t: 'plano 1 : 100', r: '1 cm → 1 m' }],
        ['La escala es una razón entre el dibujo y la realidad.', { t: 'dibujo : realidad' }],
      ], 'Escala: dibujo : realidad. Del mapa a la realidad se multiplica; de la realidad al mapa se divide.'),
      casillas('Escala **1 cm : 20 km**.', [['$\\text{3 cm en el mapa}$', '60 km'], ['$\\text{180 km reales}$', '9 cm']], ['60 km', '9 cm', '23 km', '3 cm', '90 cm'],
        'Del mapa a la realidad multiplica por 20; de la realidad al mapa divide entre 20.', 'Cada centímetro son 20 km.')],
    ['Razón, fracción y decimal',
      mira(fila, 'Un equipo jugó **20 partidos**: ganó **12** y perdió **8**. La misma razón se escribe de varias formas.', { a: 12, b: 8, g: 0, gente: 0, t: '', r: '' }, [
        ['Verde son los partidos ganados y dorado, los perdidos.', { t: '12 ganados y 8 perdidos' }],
        ['Ganados a perdidos: 12 : 8. Juntándolos de a 4 queda 3 : 2.', { g: 4, r: '12 : 8 = 3 : 2' }],
        ['Por cada 3 partidos ganados, perdió 2. Así se dice más corto.', { t: '3 por cada 2' }],
        ['Ganados al total: 12 : 20, que simplificado es 3 : 5.', { r: '12 : 20 = 3 : 5' }],
        ['Como fracción: 3/5 de los partidos fueron victorias.', { g: 0, r: '3/5 de los partidos' }],
        ['Y como división: 3 entre 5 da 0.6. Ganó 0.6 de lo que jugó.', { r: '3 ÷ 5 = 0.6' }],
      ], 'Una razón se escribe a : b, como fracción a/b o como el decimal de dividir a entre b.'),
      casillas('Un club ganó **14** de **20** partidos. Escribe cada razón **simplificada**.', [['$\\text{ganados : perdidos}$', '7 : 3'], ['$\\text{ganados : total}$', '7 : 10']], ['7 : 3', '7 : 10', '3 : 7', '10 : 7', '7 : 6'],
        'Primero halla los perdidos; después divide entre lo mismo.', 'Perdió 6: 14 : 6 = 7 : 3 y 14 : 20 = 7 : 10.')],
    ['Errores comunes',
      mira(fila, 'Cuatro tropiezos típicos con las razones. Míralos una vez.', { a: 2, b: 6, g: 0, gente: 0, t: '', r: '' }, [
        ['Hay 2 verdes y 6 dorados. Error 1: cambiar el orden.', { t: 'verdes : dorados', r: '2 : 6, no 6 : 2' }],
        ['Error 2: olvidar el todo. Verdes con el total es 2 : 8, no 2 : 6.', { r: 'verdes : total = 2 : 8' }],
        ['Error 3: sumar para agrandar. 2 : 6 no es lo mismo que 4 : 8.', { a: 4, b: 8, r: '4 : 8 ≠ 2 : 6' }],
        ['Lo correcto es multiplicar las dos: 2 : 6 es igual a 4 : 12.', { a: 4, b: 12, r: '2 : 6 = 4 : 12' }],
        ['Error 4: comparar ofertas por el precio total y no por el de uno.', { a: 2, b: 6, t: 'compara por unidad' }],
        ['Error 5: mezclar unidades. Una razón de tazas con vasos no sirve: primero se igualan.', { t: 'mismas unidades' }],
      ], 'Respeta el orden, mira si te piden el todo, multiplica para agrandar y compara por unidad.'),
      casillas('¿Cuál razón es **igual** a $3 : 4$?', [['$\\text{con 9 arriba}$', '9 : 12'], ['$\\text{con 8 abajo}$', '6 : 8']], ['9 : 12', '6 : 8', '9 : 10', '5 : 8', '4 : 3'],
        'Multiplica las dos partes por el mismo número.', '3 : 4 = 6 : 8 = 9 : 12.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un abono para matas mezcla **2 tazas de compost por cada 5 de tierra**. Hay **10 tazas de tierra**. Pon el compost.', { dib: jarras, v: { a1: 2, b1: 5, a2: 0, b2: 10, m: 0, la: '2 : 5', lb: '', t: '', r: '' }, alto: 240,
        manijas: [sl('a2', 0, 4, 'tazas de compost')], metas: { a2: 4 }, pista: 'La tierra se multiplicó por 2: el compost también.' }, '10 de tierra son 2 veces 5: van 2 veces 2 de compost, 4 tazas.')],
  ], 'Razón: comparar dividiendo. Se conserva multiplicando las dos partes por lo mismo.');

  // ============================================================================================= 2 · proporciones
  xpLec('alg-12e', [
    ['Desde cero: dos razones que valen lo mismo',
      mira(jarras, 'Dos tazas de chocolate: una con **2 cucharadas por 3 de leche** y otra con **4 por 6**.', { a1: 2, b1: 3, a2: 4, b2: 6, m: 0, la: '2 : 3', lb: '4 : 6', t: '', r: '' }, [
        ['La de la derecha tiene el doble de todo.', { t: 'el doble de cada parte' }],
        ['Al revolver, las dos quedan del mismo color: saben igual.', { m: 1 }],
        ['Cuando dos razones valen lo mismo, se escribe una igualdad.', { r: '2/3 = 4/6' }],
        ['Esa igualdad entre dos razones se llama proporción.', { t: 'una proporción' }],
        ['Se lee: 2 es a 3 como 4 es a 6.', { r: '2 : 3 :: 4 : 6' }],
        ['Si las mezclas tuvieran otro color, no habría proporción.', { a2: 4, b2: 3, lb: '4 : 3', r: '2/3 ≠ 4/3' }],
        ['Una proporción sirve para preparar más sin dañar el sabor: 6 por 9 también vale.', { a2: 6, b2: 9, lb: '6 : 9', m: 1, r: '2/3 = 6/9' }],
      ], 'Proporción: dos razones iguales. Se escribe como dos fracciones iguales.'),
      casillas('¿Forman proporción? Completa para que sí.', [['$\\tfrac{1}{4} = \\tfrac{3}{?}$', '12'], ['$\\tfrac{5}{2} = \\tfrac{?}{6}$', '15']], ['12', '15', '7', '9', '10'],
        'Mira por cuánto se multiplicó la parte que conoces.', 'Lo que se hace arriba se hace abajo.')],
    ['Productos cruzados',
      mira(balz, 'Hay un truco para saber si dos razones forman proporción: **multiplicar en cruz**.', { a: 0, L: '', D: '', t: '', r: '' }, [
        ['Tomemos 3/5 y 9/15. Se multiplica el 3 por el 15.', { L: '3 · 15', t: '3/5 = 9/15' }],
        ['Y el 5 por el 9. Son los que quedan en cruz.', { D: '5 · 9' }],
        ['Los dos dan 45: la balanza queda en equilibrio.', { L: '45', D: '45', r: 'proporción' }],
        ['Si un producto da más, la balanza se inclina: no hay proporción.', { a: 10, L: '3 · 16 = 48', D: '45', t: '3/5 y 9/16', r: 'no es proporción' }],
        ['Para hallar un número escondido: 2/7 = 6/x. En cruz, 2 · x = 7 · 6.', { a: 0, L: '2 · x', D: '7 · 6 = 42', t: '2/7 = 6/x' }],
        ['Si 2 veces x es 42, x es 21. Ese número se llama cuarto proporcional.', { L: '2 · 21 = 42', r: 'x = 21' }],
        ['Comprueba siempre: con 2/7 y 6/21 los dos productos en cruz dan 42.', { L: '2 · 21 = 42', D: '7 · 6 = 42' }],
      ], 'En una proporción, los productos cruzados son iguales. Así se halla el término que falta.'),
      casillas('Halla la x multiplicando en cruz.', [['$\\tfrac{4}{6} = \\tfrac{x}{9}$', '6'], ['$\\tfrac{5}{x} = \\tfrac{10}{14}$', '7']], ['6', '7', '12', '28', '3'],
        'Multiplica los dos números conocidos que quedan en cruz y divide entre el otro.', '4 · 9 = 36 = 6x; 5 · 14 = 70 = 10x.')],
    ['Directamente proporcionales',
      mira(tabla, 'En la panadería, cada pan vale **500 pesos**. Mira cómo crecen juntos panes y precio.', { e1: 'panes', e2: 'pesos', f1: '', f2: '', t: '', r: '' }, [
        ['Un pan, 500 pesos.', { f1: '1', f2: '500' }],
        ['Dos panes, el doble: 1 000.', { f1: '1 2', f2: '500 1_000' }],
        ['Tres panes, el triple: 1 500. Si una crece, la otra crece igual.', { f1: '1 2 3 4', f2: '500 1_000 1_500 2_000' }],
        ['Pesos entre panes da siempre 500. Ese número fijo es la clave.', { r: 'pesos ÷ panes = 500' }],
        ['Cuando el cociente no cambia, son directamente proporcionales.', { t: 'proporcionalidad directa' }],
        ['En una gráfica, sus puntos quedan en una recta que sale del 0.', { t: 'recta por el origen' }],
        ['Si un pan costara 600, la constante sería 600 y toda la fila de abajo cambiaría.', { f2: '600 1_200 1_800 2_400', r: 'pesos ÷ panes = 600' }],
      ], 'Directa: si una se duplica, la otra también; el cociente se queda quieto.'),
      casillas('Una llave echa **6 litros por minuto**.', [['$\\text{3 minutos}$', '18'], ['$\\text{7 minutos}$', '42']], ['18', '42', '9', '13', '36'],
        'Multiplica los minutos por los litros de un minuto.', 'Directa: litros = 6 · minutos.')],
    ['Inversamente proporcionales',
      mira(rect, 'Un lote de **24 cajas** se descarga. Entre más personas, menos viajes hace cada una.', { o: 2, d: 12, t: '', r: '' }, [
        ['Con 2 personas, cada una hace 12 viajes. Cada cuadrito es un viaje.', { t: '2 personas', r: '2 · 12 = 24' }],
        ['Con 4 personas, cada una hace 6. El doble de gente, la mitad de viajes.', { o: 4, d: 6, t: '4 personas', r: '4 · 6 = 24' }],
        ['Con 6 personas, 4 viajes cada una.', { o: 6, d: 4, t: '6 personas', r: '6 · 4 = 24' }],
        ['El rectángulo cambia de forma, pero siempre tiene 24 cuadritos.', { r: 'el producto es 24' }],
        ['Cuando una crece y la otra baja así, son inversamente proporcionales.', { t: 'proporcionalidad inversa' }],
        ['La clave aquí es el producto: no cambia.', { o: 3, d: 8, t: '3 personas', r: '3 · 8 = 24' }],
      ], 'Inversa: si una se duplica, la otra se reduce a la mitad; el producto se queda quieto.'),
      xpHaz('dibujo', 'Hay **24 viajes** de cajas. Con **8 personas**, ¿cuántos viajes hace cada una?', { dib: rect, v: { o: 8, d: 1, t: '8 personas', r: '' }, alto: 250,
        manijas: [sl('d', 1, 12, 'viajes de cada una')], metas: { d: 3 }, pista: 'El rectángulo debe tener 24 cuadritos.' }, '8 · 3 = 24.')],
    ['El cuarto proporcional en la vida',
      mira(barras2, 'Las proporciones resuelven preguntas de todos los días. Ejemplo: una **foto que se agranda**.', { a: 0, b: 0, max: 30, la: '', lb: '', t: '', r: '' }, [
        ['Una foto mide 10 cm de ancho y 15 cm de alto.', { a: 10, b: 15, la: 'ancho', lb: 'alto', t: 'la foto' }],
        ['Se quiere ampliar a 20 cm de ancho sin que se deforme.', { a: 20, t: 'la ampliación' }],
        ['Sin deformar quiere decir que ancho y alto guardan la misma razón.', { r: '10/15 = 20/x' }],
        ['En cruz: 10 · x = 15 · 20 = 300.', { r: '10 · x = 300' }],
        ['Entonces x = 30: la foto queda de 20 por 30 cm.', { b: 30, r: 'x = 30 cm' }],
        ['Si al alto le sumaras 10 como al ancho, saldría estirada.', { b: 25, t: 'sumar deforma', r: '25 cm, mal' }],
        ['Comprueba: 10/15 y 20/30 se simplifican las dos a 2/3.', { b: 30, t: 'la misma razón', r: '10/15 = 20/30 = 2/3' }],
      ], 'Para no deformar, las medidas nuevas guardan la misma razón: se plantea la proporción y se cruza.'),
      casillas('Una foto de **8 × 12** se amplía. Completa.', [['$\\text{ancho 16, alto}$', '24'], ['$\\text{alto 30, ancho}$', '20']], ['24', '20', '20 cm', '18', '26'],
        'Escribe la proporción ancho/alto y multiplica en cruz.', 'Ancho y alto crecen por el mismo factor.')],
    ['La constante de proporcionalidad',
      mira(tabla, 'Una ciclista pedalea parejo: **15 km en cada hora**. Mira qué número nunca cambia.', { e1: 'horas', e2: 'km', f1: '', f2: '', t: '', r: '' }, [
        ['En una hora avanza 15 km.', { f1: '1', f2: '15', t: '15 km cada hora' }],
        ['En 2 horas, 30 km; en 4 horas, 60 km.', { f1: '1 2 4', f2: '15 30 60' }],
        ['Divide cada distancia entre su tiempo: siempre da 15.', { r: 'km ÷ horas = 15' }],
        ['Ese número fijo se llama constante de proporcionalidad.', { t: 'la constante: 15' }],
        ['Con ella sale cualquier valor: en 6 horas, 6 por 15, 90 km.', { f1: '1 2 4 6', f2: '15 30 60 90', r: '6 · 15 = 90' }],
        ['Y al revés: 45 km entre 15 son 3 horas.', { f1: '2 3 4 6', f2: '30 45 60 90', r: '45 ÷ 15 = 3' }],
      ], 'Constante de proporcionalidad: el cociente fijo de una directa. Se multiplica o se divide por ella.'),
      casillas('En una tabla directa, **3 h** son **12 km** y **5 h** son **20 km**.', [['$\\text{la constante}$', '4'], ['$\\text{km en 7 h}$', '28']], ['4', '28', '36', '15', '3'],
        'Divide los km entre las horas y usa ese número.', '12 ÷ 3 = 4 y 7 · 4 = 28.')],
    ['Errores comunes',
      mira(tabla, 'Tres confusiones típicas. Míralas para **no caer**.', { e1: 'A', e2: 'B', f1: '1 2 3', f2: '4 8 12', t: '', r: '' }, [
        ['Error 1: creer que todo lo que crece junto es directo. Mira el cociente.', { t: 'aquí 4, 8, 12', r: 'B ÷ A = 4 siempre' }],
        ['Esta tabla también crece, pero 5, 6, 7 no es directa: el cociente cambia.', { f2: '5 6 7', r: '5, 3, 2.33…' }],
        ['Error 2: en una inversa, usar el cociente. Ahí se mira el producto.', { f1: '2 3 6', f2: '9 6 3', t: 'inversa', r: '2 · 9 = 3 · 6 = 18' }],
        ['Error 3: multiplicar en línea y no en cruz. En 2/5 = 6/x van 2 · x y 5 · 6.', { f1: '', f2: '', t: '2/5 = 6/x', r: '2x = 30, x = 15' }],
        ['Antes de calcular: ¿el cociente queda fijo o el producto queda fijo?', { t: 'mira antes de calcular' }],
        ['Y al final, comprueba: pon el número hallado y mira si las dos razones valen igual.', { t: 'comprueba al final' }],
      ], 'Directa: cociente fijo. Inversa: producto fijo. Y en la proporción, se multiplica en cruz.'),
      casillas('¿Qué queda fijo en cada tabla?', [['$\\text{(2, 10), (3, 15), (4, 20)}$', 'cociente 5'], ['$\\text{(2, 15), (3, 10), (5, 6)}$', 'producto 30']], ['cociente 5', 'producto 30', 'cociente 2', 'producto 20', 'nada'],
        'Prueba dividir y multiplicar los números de cada pareja.', 'La primera es directa; la segunda, inversa.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un plano de una finca guarda la razón **ancho : largo = 3 : 5**. El largo real es de **40 m**. Pon el ancho.', { dib: barras2, v: { a: 0, b: 40, max: 40, la: 'ancho', lb: 'largo', t: '3 : 5', r: '' }, alto: 230,
        manijas: [sl('a', 0, 40, 'metros de ancho')], metas: { a: 24 }, pista: 'Plantea 3/5 = x/40 y multiplica en cruz.' }, '5x = 120 y x = 24 m.')],
  ], 'Proporción: dos razones iguales. Directa, cociente fijo; inversa, producto fijo.');

  // ============================================================================================= 3 · regla de tres
  xpLec('alg-12f', [
    ['Desde cero: pasar por la unidad',
      mira(tienda, 'Doña Rosa vende **arepas**: 3 por 4 500. ¿Cuánto valen 7? Primero se piensa en **una**.', { n1: 3, p1: 4500, n2: 7, p2: 10500, u: 0, t: '', r: '' }, [
        ['A la izquierda, las 3 arepas que conocemos.', { t: '3 arepas: 4 500 pesos' }],
        ['Si 3 cuestan 4 500, una cuesta la tercera parte.', { r: '4 500 ÷ 3 = 1 500' }],
        ['Con el precio de una, se arma cualquier cantidad.', { u: 1, t: 'el precio de una' }],
        ['Siete arepas son siete veces 1 500.', { r: '7 · 1 500 = 10 500' }],
        ['Ir de lo que se sabe a uno, y de uno a lo que se pide, se llama reducir a la unidad.', { t: 'reducir a la unidad' }],
        ['Así se resuelve toda regla de tres: con calma y sin fórmulas.', { r: '3 → 1 → 7' }],
        ['Si cambian los números, el camino es el mismo: dividir primero y multiplicar después.', { t: 'siempre el mismo camino' }],
      ], 'Pasar por la unidad: divide para hallar cuánto vale uno y multiplica para llegar a lo pedido.'),
      casillas('**6 empanadas** cuestan **9 000**.', [['$\\text{una}$', '1 500'], ['$\\text{diez}$', '15 000']], ['1 500', '15 000', '13 000', '900', '54 000'],
        'Divide entre 6 para una; multiplica por 10 para diez.', 'De 6 a 1 y de 1 a 10.')],
    ['Regla de tres directa',
      mira(tabla, 'Una impresora saca **24 hojas en 3 minutos**. ¿Cuántas en **8 minutos**?', { e1: 'minutos', e2: 'hojas', f1: '3', f2: '24', t: '', r: '' }, [
        ['Más minutos, más hojas: es directa.', { t: 'si una crece, la otra crece' }],
        ['Se escriben los datos en una tabla: arriba los minutos, abajo las hojas.', { f1: '3 8', f2: '24 ?' }],
        ['En un minuto saca 24 entre 3: 8 hojas.', { f1: '3 1 8', f2: '24 8 ?', r: '24 ÷ 3 = 8' }],
        ['En 8 minutos, 8 veces 8 hojas.', { f2: '24 8 64', r: '8 · 8 = 64' }],
        ['En una sola cuenta: x = 24 · 8 ÷ 3 = 64.', { r: 'x = 24 · 8 ÷ 3' }],
        ['Comprueba: más minutos dio más hojas. Tiene sentido.', { t: 'comprobar el sentido' }],
        ['Con 12 minutos sería igual: 8 hojas por minuto, 12 veces, son 96 hojas.', { f1: '3 1 12', f2: '24 8 96', r: '8 · 12 = 96' }],
      ], 'Directa: se multiplica en cruz como en una proporción (o se pasa por la unidad).'),
      casillas('Un carro gasta **5 litros** en **60 km**.', [['$\\text{litros para 180 km}$', '15'], ['$\\text{km con 2 litros}$', '24']], ['15', '24', '12', '30', '36'],
        'Halla cuántos km anda con un litro.', 'Un litro: 12 km.')],
    ['Regla de tres inversa',
      mira(rect, 'Para recoger café, **3 recolectores** tardan **8 días**. ¿Y **6 recolectores**?', { o: 3, d: 8, t: '', r: '' }, [
        ['Cada fila es un recolector y cada cuadrito, un día de trabajo.', { t: '3 recolectores, 8 días' }],
        ['Todo el trabajo son 3 por 8: 24 jornadas.', { r: '3 · 8 = 24 jornadas' }],
        ['Con 6 recolectores, las 24 jornadas se reparten entre más.', { o: 6, d: 4, t: '6 recolectores' }],
        ['24 entre 6 da 4 días. Más gente, menos días: es inversa.', { r: '24 ÷ 6 = 4 días' }],
        ['En la inversa no se cruza: se multiplica en línea y se divide.', { r: 'x = 3 · 8 ÷ 6' }],
        ['Comprueba: duplicar la gente redujo a la mitad los días.', { t: 'el doble, la mitad' }],
        ['Con solo 2 recolectores serían 24 entre 2: 12 días de trabajo.', { o: 2, d: 12, t: '2 recolectores', r: '24 ÷ 2 = 12 días' }],
      ], 'Inversa: el producto se conserva. Se multiplica lo que va junto y se divide entre el dato nuevo.'),
      casillas('**4 llaves** llenan una piscina en **6 horas**.', [['$\\text{con 8 llaves}$', '3 h'], ['$\\text{con 3 llaves}$', '8 h']], ['3 h', '8 h', '12 h', '4.5 h', '2 h'],
        'Multiplica llaves por horas: ese trabajo se reparte.', '4 · 6 = 24.')],
    ['Directa o inversa: decidir antes',
      mira(barras2, 'Antes de calcular, **una pregunta**: si una cantidad crece, ¿la otra crece o disminuye?', { a: 0, b: 0, max: 12, la: '', lb: '', t: '', r: '' }, [
        ['Más kilos de arroz cuestan más pesos: las dos suben. Directa.', { a: 4, b: 8, la: 'kilos', lb: 'pesos', t: 'suben juntas' }],
        ['Más velocidad, menos tiempo de viaje: una sube y la otra baja. Inversa.', { a: 10, b: 3, la: 'velocidad', lb: 'tiempo', t: 'una sube, otra baja' }],
        ['Más trabajadores, menos días. Inversa.', { a: 9, b: 2, la: 'personas', lb: 'días', t: 'inversa' }],
        ['Más horas trabajadas, más paga. Directa.', { a: 6, b: 9, la: 'horas', lb: 'paga', t: 'directa' }],
        ['Y algunas no son ninguna: la edad y la estatura no van en proporción.', { a: 8, b: 5, la: 'edad', lb: 'estatura', t: 'ni una ni otra' }],
        ['Más grifos abiertos, menos minutos para llenar la tina. Inversa.', { a: 8, b: 3, la: 'grifos', lb: 'minutos', t: 'inversa' }],
        ['Más litros de pintura alcanzan para más paredes. Directa.', { a: 5, b: 10, la: 'litros', lb: 'paredes', t: 'directa' }],
      ], 'Primero se decide si es directa o inversa. Después se calcula.'),
      casillas('¿Directa o inversa?', [['$\\text{personas y comida por persona}$', 'inversa'], ['$\\text{metros de tela y precio}$', 'directa']], ['inversa', 'directa', 'ninguna'],
        'Imagina que la primera cantidad se duplica: ¿la otra se duplica o se reduce a la mitad?', 'Comida repartida: inversa. Tela comprada: directa.')],
    ['Regla de tres compuesta',
      mira(rect, 'Con **tres magnitudes**: **2 hornos** hornean **60 panes** en **3 horas**. ¿Cuántos con **4 hornos** en **5 horas**?', { o: 2, d: 3, t: '', r: '' }, [
        ['Cada fila es un horno y cada cuadrito, una hora de horno.', { t: '2 hornos, 3 horas', r: '2 · 3 = 6 horas-horno' }],
        ['60 panes en 6 horas-horno: 10 panes por cada una.', { r: '60 ÷ 6 = 10' }],
        ['Con 4 hornos y 5 horas hay 4 por 5: 20 horas-horno.', { o: 4, d: 5, t: '4 hornos, 5 horas', r: '4 · 5 = 20' }],
        ['20 por 10 panes: 200 panes.', { r: '20 · 10 = 200 panes' }],
        ['Otra forma: un factor por magnitud. Hornos 4/2 y horas 5/3, los dos directos.', { r: '60 · 4/2 · 5/3 = 200' }],
        ['Si una magnitud es inversa, su fracción va volteada.', { t: 'inversa: fracción volteada' }],
        ['Comprueba por la unidad: en las dos cuentas salen 10 panes por horno y por hora.', { t: '10 por horno y hora' }],
      ], 'Compuesta: se pasa por la unidad de todas a la vez, o se multiplica un factor por cada magnitud.'),
      casillas('**3 máquinas** hacen **90 piezas** en **2 h**.', [['$\\text{piezas por máquina y hora}$', '15'], ['$\\text{5 máquinas en 4 h}$', '300']], ['15', '300', '30', '180', '450'],
        'Divide 90 entre 3 · 2 y después multiplica por 5 · 4.', '15 piezas por máquina-hora.')],
    ['Plantear sin perderse',
      mira(tabla, 'Con **12 m** de tela salen **4 cortinas**. ¿Cuántas salen con **30 m**? Primero se ordena.', { e1: 'metros', e2: 'cortinas', f1: '', f2: '', t: '', r: '' }, [
        ['Se ordenan los datos: metros arriba, cortinas abajo.', { f1: '12 30', f2: '4 ?', t: 'ordenar los datos' }],
        ['La incógnita es lo que se pregunta: las cortinas que salen de 30 m.', { r: 'x = cortinas con 30 m' }],
        ['Más tela da más cortinas: es directa.', { t: 'directa' }],
        ['Una cortina gasta 12 entre 4: 3 metros.', { f1: '12 3 30', f2: '4 1 ?', r: '12 ÷ 4 = 3 m' }],
        ['Con 30 m salen 30 entre 3: 10 cortinas.', { f2: '4 1 10', r: '30 ÷ 3 = 10' }],
        ['Comprueba con la razón: 12 : 4 y 30 : 10 valen 3 las dos.', { r: '12/4 = 30/10 = 3' }],
        ['Si fueran 18 m, saldrían 18 entre 3: 6 cortinas.', { f1: '12 3 18', f2: '4 1 6', r: '18 ÷ 3 = 6' }],
      ], 'Ordena los datos en una tabla, nombra la incógnita, decide el tipo y comprueba con la razón.'),
      casillas('Con **9 m** de tela salen **3 manteles**.', [['$\\text{metros por mantel}$', '3'], ['$\\text{manteles con 21 m}$', '7']], ['3', '7', '27', '63', '6'],
        'Halla lo que gasta un mantel y reparte los 21 m.', '9 ÷ 3 = 3 m y 21 ÷ 3 = 7.')],
    ['Errores comunes',
      mira(rect, 'Los tropiezos más comunes con la regla de tres.', { o: 2, d: 6, t: '', r: '' }, [
        ['Error 1: calcular sin decidir. 2 albañiles en 6 días; 4 albañiles no tardan 12.', { t: 'no son 12 días', r: '4 albañiles: 3 días' }],
        ['Con el doble de albañiles el rectángulo se hace más alto y más corto.', { o: 4, d: 3, r: '4 · 3 = 2 · 6' }],
        ['Error 2: sumar en vez de multiplicar. 2 albañiles más no quitan 2 días.', { t: 'no se resta igual' }],
        ['Error 3: en la compuesta, olvidar una magnitud.', { t: 'mira todas las magnitudes' }],
        ['Comprueba siempre: ¿el resultado tiene sentido con la vida real?', { o: 2, d: 6, t: 'comprobar el sentido' }],
        ['Y ordena bien los datos: en cada fila va lo que es de la misma clase.', { t: 'cada cosa en su fila' }],
      ], 'Decide directa o inversa, multiplica (no sumes), no olvides magnitudes y comprueba.'),
      casillas('**6 obreros** tardan **4 días**. ¿Cuántos días tardan **3 obreros**?', [['$\\text{días}$', '8']], ['8', '2', '7', '12'],
        'Menos obreros, ¿más o menos días? Multiplica obreros por días.', '6 · 4 = 24 y 24 ÷ 3 = 8.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una cosecha la recogen **5 personas en 6 días**. Si vienen **10 personas**, ¿en cuántos días?', { dib: rect, v: { o: 10, d: 1, t: '10 personas', r: '' }, alto: 270,
        manijas: [sl('d', 1, 12, 'días')], metas: { d: 3 }, pista: 'El trabajo son 5 · 6 jornadas: repártelas entre 10.' }, '30 jornadas entre 10 personas: 3 días.')],
  ], 'Regla de tres: decide si es directa o inversa, pasa por la unidad y comprueba.');

  // ============================================================================================= 4 · porcentajes
  xpLec('alg-13', [
    ['Desde cero: de cada cien',
      mira(cuad, 'La palabra **por ciento** quiere decir **de cada cien**. Imagina 100 casillas.', { k: 0, q: 0, t: '', r: '' }, [
        ['Esta cuadrícula tiene 100 casillas: es el todo, el 100 %.', { t: 'el todo: 100 casillas' }],
        ['Pintamos 40: el 40 %, 40 de cada 100.', { k: 40, r: '40 %' }],
        ['La mitad son 50 casillas: el 50 %.', { k: 50, r: '50 % = la mitad' }],
        ['Una sola casilla es el 1 %.', { k: 1, r: '1 %' }],
        ['El signo % es como escribir «sobre 100»: 7 % es 7/100.', { k: 7, r: '7 % = 7/100' }],
        ['Todo pintado es el 100 %: la cantidad completa.', { k: 100, r: '100 % = todo' }],
      ], 'Porcentaje: cuántas partes de cada 100. El 100 % es el todo.'),
      xpHaz('dibujo', 'Pinta el **35 %** de la cuadrícula.', { dib: cuad, v: { k: 0, q: 0, t: '', r: '' }, alto: 250, manijas: [sl('k', 0, 100, 'casillas')], metas: { k: 35 }, pista: 'El porcentaje dice cuántas casillas de 100.' }, '35 de 100.')],
    ['Porcentaje y fracción',
      mira(cuad, 'Un porcentaje es una **fracción sobre 100**, y se puede simplificar.', { k: 0, q: 0, t: '', r: '' }, [
        ['50 de 100 es la mitad.', { k: 50, r: '50 % = 1/2' }],
        ['10 de 100 es la décima parte: una fila de diez.', { k: 10, r: '10 % = 1/10' }],
        ['40 de 100 se simplifica: 40/100 = 2/5.', { k: 40, r: '40 % = 2/5' }],
        ['Al revés: 3/10 son 30 de cada 100.', { k: 30, r: '3/10 = 30 %' }],
        ['Y un grupo que no es de 100: 9 de 20 son 45 de cada 100.', { k: 45, t: 'cada uno de 20 vale 5', r: '9/20 = 45 %' }],
        ['También en decimal: 45 % es 0.45.', { r: '45 % = 0.45' }],
      ], 'Porcentaje, fracción y decimal: tres formas de decir lo mismo. 45 % = 45/100 = 0.45.'),
      casillas('Escribe como porcentaje.', [['$\\tfrac{1}{2}$', '50 %'], ['$\\tfrac{7}{10}$', '70 %'], ['$\\tfrac{3}{20}$', '15 %']], ['50 %', '70 %', '15 %', '7 %', '3 %'],
        'Lleva el número de abajo a 100.', '1/2 = 50/100; 7/10 = 70/100; 3/20 = 15/100.')],
    ['El porcentaje de una cantidad',
      mira(barra100, 'Un bono de **60 mil** y te dan el **30 %**. La barra entera es el 100 %: los 60 mil.', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['Toda la barra son los 60 mil: el 100 %.', { t: 'el 100 %: 60 mil' }],
        ['Partida en diez, cada trozo es el 10 %: 60 entre 10, 6 mil.', { d: 10, s: '6', r: '10 % = 6 mil' }],
        ['El 30 % son tres trozos: 18 mil.', { k: 30, r: '30 % = 18 mil' }],
        ['En una cuenta: 30 % es 0.30, y 0.30 por 60 es 18.', { r: '0.3 · 60 = 18' }],
        ['El 5 % es medio trozo: 3 mil. Así se arma cualquier porcentaje.', { k: 5, r: '5 % = 3 mil' }],
      ], 'Porcentaje de una cantidad: pasa el porcentaje a decimal y multiplica (o usa trozos de 10 %).', 176),
      casillas('Calcula.', [['$20\\,\\%\\text{ de }70$', '14'], ['$15\\,\\%\\text{ de }40$', '6']], ['14', '6', '50', '35', '3'],
        'El 10 % es dividir entre 10; arma el resto con eso.', '20 % = 2 · 7; 15 % = 4 + 2.')],
    ['De cabeza: 10 %, 25 % y 50 %',
      mira(barra100, 'Hay porcentajes que se sacan **de cabeza**. Un precio de **120 mil**.', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['El 50 % es la mitad: 60 mil.', { k: 50, d: 2, t: 'la mitad', r: '50 % = 120 ÷ 2 = 60' }],
        ['El 25 % es la cuarta parte: 30 mil.', { k: 25, d: 4, t: 'la cuarta parte', r: '25 % = 120 ÷ 4 = 30' }],
        ['El 10 % es la décima parte: 12 mil.', { k: 10, d: 10, t: 'la décima parte', r: '10 % = 120 ÷ 10 = 12' }],
        ['El 20 % es el doble del 10 %: 24 mil.', { k: 20, r: '20 % = 2 · 12 = 24' }],
        ['El 75 % es tres cuartas partes: 90 mil.', { k: 75, d: 4, r: '75 % = 3 · 30 = 90' }],
        ['El 1 % es la centésima parte: 1.2 mil. Sirve para los porcentajes raros.', { k: 1, d: 10, r: '1 % = 120 ÷ 100 = 1.2' }],
      ], '50 %: la mitad. 25 %: un cuarto. 10 %: la décima parte. Con ellos se arman muchos más.', 176),
      casillas('De cabeza.', [['$50\\,\\%\\text{ de }64$', '32'], ['$25\\,\\%\\text{ de }80$', '20'], ['$10\\,\\%\\text{ de }250$', '25']], ['32', '20', '25', '128', '2.5'],
        'Mitad, cuarta parte y décima parte.', '64 ÷ 2, 80 ÷ 4, 250 ÷ 10.')],
    ['Qué porcentaje es',
      mira(cuad, 'En un salón de **20 estudiantes**, **6** llegaron en bicicleta. ¿Qué porcentaje es?', { k: 0, q: 0, t: '', r: '' }, [
        ['El salón son 20 estudiantes, pero el porcentaje se cuenta sobre 100.', { t: '6 de 20' }],
        ['Si los 20 llenan las 100 casillas, a cada uno le tocan 5.', { k: 5, r: '100 ÷ 20 = 5' }],
        ['Los 6 de la bicicleta pintan 6 por 5: 30 casillas.', { k: 30, r: '6 · 5 = 30' }],
        ['Son el 30 %. En fracción: 6/20 = 30/100.', { r: '6/20 = 30 %' }],
        ['Con una división: 6 entre 20 da 0.3, que es el 30 %.', { r: '6 ÷ 20 = 0.3' }],
        ['Comprueba al revés: el 30 % de 20 es 6. La cuenta cierra.', { k: 30, r: '0.3 · 20 = 6' }],
      ], 'Qué porcentaje es: parte ÷ total, y el resultado por 100.'),
      casillas('¿Qué porcentaje?', [['$\\text{9 de 25}$', '36 %'], ['$\\text{14 de 50}$', '28 %']], ['36 %', '28 %', '9 %', '14 %', '18 %'],
        'Lleva el total a 100 multiplicando arriba y abajo por lo mismo.', '9/25 = 36/100; 14/50 = 28/100.')],
    ['Hallar el total',
      mira(barra100, 'A veces se sabe la **parte** y no el todo: **16 mil** son el **40 %** de una deuda. ¿De cuánto es?', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['Los 16 mil ocupan el 40 % de la barra.', { k: 40, t: '16 mil = 40 %' }],
        ['Partida en diez, el 40 % son cuatro trozos. Cada trozo vale 4 mil.', { d: 10, r: '16 ÷ 4 = 4 mil' }],
        ['Toda la barra son diez trozos: 40 mil.', { k: 100, s: '4', r: '10 · 4 = 40 mil' }],
        ['En una cuenta: 16 entre 0.4 da 40.', { r: '16 ÷ 0.4 = 40' }],
        ['Comprueba: el 40 % de 40 es 16. Sí.', { k: 40, r: '0.4 · 40 = 16' }],
        ['Otro camino, por el 1 %: 16 entre 40 da 0.4 mil, y cien veces eso son 40 mil.', { r: '16 ÷ 40 · 100 = 40' }],
      ], 'Hallar el total: halla cuánto vale el 10 % (o el 1 %) y llega al 100 %. O divide entre el decimal.', 176),
      casillas('Halla el total.', [['$12 = 30\\,\\%\\text{ de ?}$', '40'], ['$9 = 25\\,\\%\\text{ de ?}$', '36']], ['40', '36', '3.6', '360', '4'],
        'Halla cuánto vale el 10 % o el 25 % y completa el 100 %.', '30 % = 12 → 10 % = 4; 25 % = 9 → 100 % = 36.')],
    ['Más del 100 %',
      mira(barras2, 'Un porcentaje puede pasar de 100. Una **mata** medía **20 cm** y no ha parado de crecer.', { a: 20, b: 0, max: 60, la: 'antes', lb: 'ahora', t: '', r: '' }, [
        ['Los 20 cm de antes son el todo: el 100 %.', { t: 'antes: 20 cm = 100 %' }],
        ['Ahora mide 40 cm: el doble, el 200 % de lo que medía.', { b: 40, r: '40 = 200 % de 20' }],
        ['Un porcentaje mayor que 100 dice que hay más que el todo de antes.', { t: 'más del 100 %' }],
        ['Si llega a 50 cm, es 50 entre 20: 2.5 veces, el 250 %.', { b: 50, r: '50 ÷ 20 = 2.5 = 250 %' }],
        ['Y también hay menos del 1 %: el 0.5 % de 200 es apenas 1.', { t: 'menos del 1 %', r: '0.5 % de 200 = 1' }],
        ['El porcentaje compara con el todo, aunque la parte sea más grande.', { t: 'siempre contra el todo' }],
      ], 'Más del 100 % es más que el todo de antes: 200 % es el doble y 250 % es dos veces y media.'),
      casillas('Una mata pasó de **30 cm** a otras alturas. ¿Qué porcentaje de 30 es cada una?', [['$\\text{60 cm}$', '200 %'], ['$\\text{45 cm}$', '150 %']], ['200 %', '150 %', '100 %', '50 %', '30 %'],
        'Divide la altura nueva entre 30 y pasa el resultado a porcentaje.', '60 ÷ 30 = 2 y 45 ÷ 30 = 1.5.')],
    ['Errores comunes',
      mira(cuad, 'Los tropiezos típicos con los porcentajes.', { k: 0, q: 0, t: '', r: '' }, [
        ['Error 1: confundir el 25 % con 1/25. El 25 % es 25 de 100: un cuarto.', { k: 25, r: '25 % = 1/4' }],
        ['Error 2: tomar la parte como porcentaje. 6 de 20 no es el 6 %.', { k: 30, r: '6 de 20 = 30 %' }],
        ['Error 3: olvidar sobre qué total se calcula. Siempre se pregunta: ¿de qué?', { t: '¿por ciento de qué?' }],
        ['Error 4: correr mal la coma. El 10 % de 450 es 45, no 4.5.', { k: 10, r: '10 % de 450 = 45' }],
        ['Comprueba con un número fácil: el 50 % de algo siempre es su mitad.', { k: 50, r: 'comprueba con la mitad' }],
      ], 'Porcentaje = de cada cien, sobre un total que hay que saber. Comprueba con la mitad o el 10 %.'),
      casillas('Corrige.', [['$\\text{20 de 80 es el}$', '25 %'], ['$10\\,\\%\\text{ de }730$', '73']], ['25 %', '73', '20 %', '7.3', '60 %'],
        'En la primera, lleva el total a 100. En la segunda, la décima parte.', '20/80 = 1/4 = 25 %.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una tienda vendió **450 helados** en un día, y el **20 %** fueron de mora. Marca el porcentaje en la barra; cada trozo de 10 % son **45 helados**.', { dib: barra100, v: { k: 0, d: 10, t: '450 helados', r: '', s: '45' }, alto: 230,
        manijas: [sl('k', 0, 100, 'por ciento', 10)], metas: { k: 20 }, pista: 'El 20 % son dos trozos de 10 %.' }, 'Dos trozos de 45: 90 helados de mora.')],
  ], 'Porcentaje: de cada cien. Parte, total y porcentaje: con dos se halla el tercero.');

  // ============================================================================================= 5 · aumentos y descuentos
  xpLec('alg-13c', [
    ['Desde cero: el precio que cambia',
      mira(precio, 'Un balón cuesta **40 mil**. El precio puede **subir** o **bajar** un porcentaje.', { P: 40, n: 40, max: 60, t: '', r: '' }, [
        ['Antes y ahora: por ahora el precio es el mismo.', { t: 'el precio de antes: 40 mil' }],
        ['Si sube el 25 %, se le suma el 25 % de 40, que son 10 mil.', { n: 50, t: 'sube 25 %', r: '40 + 10 = 50' }],
        ['Si baja el 25 %, se le resta ese mismo 25 %.', { n: 30, t: 'baja 25 %', r: '40 − 10 = 30' }],
        ['El porcentaje siempre se calcula sobre el precio de antes.', { t: 'sobre el precio de antes' }],
        ['Aumento: más de lo que había. Descuento: menos.', { n: 44, t: 'sube 10 %', r: '40 + 4 = 44' }],
        ['Un aumento deja más del 100 % del precio y un descuento, menos del 100 %.', { t: 'más o menos del 100 %' }],
      ], 'Aumentar o descontar un porcentaje: se calcula sobre el precio de antes y se suma o se resta.'),
      casillas('Una gorra de **30 mil**.', [['$\\text{sube }10\\,\\%$', '33'], ['$\\text{baja }20\\,\\%$', '24']], ['33', '24', '40', '10', '27'],
        'Halla el porcentaje de 30 y súmalo o réstalo.', '10 % de 30 = 3; 20 % de 30 = 6.')],
    ['Descuentos',
      mira(precio, 'Un pantalón de **80 mil** con **30 %** de descuento. Hay dos caminos.', { P: 80, n: 80, max: 90, t: '', r: '' }, [
        ['Camino 1: el descuento es el 30 % de 80, o sea 24 mil.', { t: 'descuento: 24 mil', r: '0.3 · 80 = 24' }],
        ['Se paga 80 menos 24: 56 mil.', { n: 56, r: '80 − 24 = 56' }],
        ['Camino 2: si se quita el 30 %, se paga el 70 %.', { t: 'queda el 70 %' }],
        ['El 70 % de 80 es 56. El mismo resultado, en una sola cuenta.', { r: '0.7 · 80 = 56' }],
        ['El segundo camino es el más rápido y es el que más se usa.', { t: 'se paga lo que queda' }],
        ['De cabeza también sale: el 10 % de 80 son 8 mil, y 3 trozos son 24.', { n: 56, r: '80 − 3 · 8 = 56' }],
      ], 'Con un descuento se paga lo que queda: 100 % menos el descuento.'),
      casillas('Con descuento.', [['$50\\text{ mil con }40\\,\\%$', '30'], ['$90\\text{ mil con }10\\,\\%$', '81']], ['30', '81', '20', '9', '46'],
        'Piensa qué porcentaje se paga y saca ese porcentaje.', '50 · 0.6 = 30; 90 · 0.9 = 81.')],
    ['Un solo factor',
      mira(precio, 'Cada cambio se puede hacer con **una sola multiplicación**. Se llama **factor**.', { P: 50, n: 50, max: 70, t: '', r: '' }, [
        ['Subir el 20 % es quedar con el 120 %: multiplicar por 1.2.', { n: 60, t: 'sube 20 %: × 1.2', r: '50 · 1.2 = 60' }],
        ['Bajar el 20 % es quedar con el 80 %: multiplicar por 0.8.', { n: 40, t: 'baja 20 %: × 0.8', r: '50 · 0.8 = 40' }],
        ['Subir el 6 % es multiplicar por 1.06.', { n: 53, t: 'sube 6 %: × 1.06', r: '50 · 1.06 = 53' }],
        ['Bajar el 6 % es multiplicar por 0.94.', { n: 47, t: 'baja 6 %: × 0.94', r: '50 · 0.94 = 47' }],
        ['Si el factor es mayor que 1, sube; si es menor que 1, baja.', { t: 'mayor que 1 sube' }],
      ], 'Factor: 1 más el aumento o 1 menos el descuento, en decimal.'),
      casillas('Escribe el factor.', [['$\\text{sube }30\\,\\%$', '× 1.3'], ['$\\text{baja }5\\,\\%$', '× 0.95']], ['× 1.3', '× 0.95', '× 0.3', '× 1.05', '× 0.7'],
        'Piensa qué porcentaje del precio queda después del cambio.', '130 % = 1.3; 95 % = 0.95.')],
    ['IVA y propina',
      mira(precio, 'Dos aumentos de todos los días: el **IVA** de la factura y la **propina** del restaurante.', { P: 30, n: 30, max: 40, t: '', r: '' }, [
        ['El IVA es un impuesto: en Colombia, en muchos productos, es el 19 %.', { t: 'IVA: 19 %' }],
        ['Un producto de 30 mil sin IVA: el impuesto es 0.19 por 30, 5.7 mil.', { r: '0.19 · 30 = 5.7' }],
        ['Con IVA cuesta 35.7 mil. En un paso: 30 por 1.19.', { n: 35.7, r: '30 · 1.19 = 35.7' }],
        ['La propina suele ser el 10 %: sobre una cuenta de 30 mil son 3 mil.', { n: 33, t: 'propina: 10 %', r: '30 · 1.1 = 33' }],
        ['Los dos son aumentos sobre el precio de la cuenta.', { t: 'aumentos sobre la cuenta' }],
        ['La factura suele separar el IVA: así se ve qué parte del pago es impuesto.', { t: 'la factura lo separa' }],
      ], 'IVA y propina: aumentos. Con IVA del 19 %, se multiplica por 1.19; con 10 % de propina, por 1.1.'),
      casillas('Una cuenta de **20 mil**.', [['$\\text{con }10\\,\\%\\text{ de propina}$', '22'], ['$\\text{con }19\\,\\%\\text{ de IVA}$', '23.8']], ['22', '23.8', '21.9', '39', '30'],
        'Multiplica por 1.1 y por 1.19.', '20 · 1.1 = 22; 20 · 1.19 = 23.8.')],
    ['Volver al precio de antes',
      mira(precio, 'Un mercado costó **46.8 mil** después de subir el **4 %**. ¿Cuánto costaba antes?', { P: 45, n: 46.8, max: 50, t: '', r: '' }, [
        ['El precio nuevo es el de antes multiplicado por 1.04.', { t: 'antes × 1.04 = 46.8' }],
        ['Para volver, se deshace la multiplicación: se divide entre 1.04.', { r: '46.8 ÷ 1.04 = 45' }],
        ['Costaba 45 mil. Comprueba: 45 por 1.04 da 46.8.', { r: '45 · 1.04 = 46.8' }],
        ['Restar el 4 % de 46.8 daría 44.9: no es el precio de antes.', { t: 'restar no devuelve', r: '44.9 no es' }],
        ['El 4 % se calculó sobre 45, no sobre 46.8: por eso hay que dividir.', { t: 'dividir entre el factor' }],
      ], 'Para volver al precio de antes se divide entre el factor. Restar el porcentaje no sirve.'),
      casillas('¿Cuánto costaba antes?', [['$\\text{con }10\\,\\%\\text{ más: }55$', '50'], ['$\\text{con }20\\,\\%\\text{ menos: }32$', '40']], ['50', '40', '49.5', '38.4', '45'],
        'Divide entre el factor: 1.1 en la primera y 0.8 en la segunda.', '55 ÷ 1.1 = 50; 32 ÷ 0.8 = 40.')],
    ['Cuánto cambió en porcentaje',
      mira(barras2, 'Una libra de café pasó de **20 mil** a **23 mil**. ¿Qué porcentaje subió?', { a: 20, b: 20, max: 26, la: 'antes', lb: 'ahora', t: '', r: '' }, [
        ['Antes 20 mil. Ahora 23 mil.', { b: 23, t: 'de 20 a 23' }],
        ['Subió 3 mil. Esa diferencia se compara con el precio de antes.', { r: '23 − 20 = 3' }],
        ['3 sobre 20 es 0.15: subió el 15 %.', { r: '3 ÷ 20 = 0.15 = 15 %' }],
        ['Si se compara con 23, sale otro número: no se hace así.', { t: 'siempre sobre el de antes' }],
        ['Si baja de 20 a 17, también bajó 3, el 15 %.', { b: 17, r: '3 ÷ 20 = 15 % menos' }],
      ], 'Porcentaje de cambio = cuánto cambió ÷ el valor de antes.'),
      casillas('¿Qué porcentaje cambió?', [['$\\text{de 40 a 50}$', 'sube 25 %'], ['$\\text{de 50 a 40}$', 'baja 20 %']], ['sube 25 %', 'baja 20 %', 'sube 10 %', 'baja 25 %', 'sube 20 %'],
        'Divide el cambio entre el valor de antes en cada caso.', '10 ÷ 40 = 25 %; 10 ÷ 50 = 20 %.')],
    ['Pesos o porcentaje',
      mira(precio, 'Unos zapatos de **100 mil**. La tienda A rebaja **15 mil** y la tienda B, el **12 %**. ¿Cuál rebaja más?', { P: 100, n: 100, max: 110, t: '', r: '' }, [
        ['En la tienda A quedan en 100 menos 15: 85 mil.', { n: 85, t: 'A: 15 mil menos', r: '100 − 15 = 85' }],
        ['La tienda B anuncia el 12 % de descuento.', { n: 100, t: 'B: 12 % menos' }],
        ['El 12 % de 100 son 12 mil: en B quedan en 88.', { n: 88, r: '100 · 0.88 = 88' }],
        ['A rebaja más: sus 15 mil son el 15 % del precio.', { n: 85, t: 'gana A', r: '15 ÷ 100 = 15 %' }],
        ['Para comparar, todo se pasa a lo mismo: pesos o porcentaje.', { t: 'la misma unidad' }],
        ['Con un precio de 50 mil, los mismos 15 mil serían el 30 %.', { P: 50, n: 35, r: '15 ÷ 50 = 30 %' }],
      ], 'Una rebaja en pesos y otra en porcentaje se comparan pasando las dos a la misma unidad.'),
      casillas('Un reloj de **80 mil**.', [['$\\text{rebaja de 20 mil: porcentaje}$', '25 %'], ['$\\text{con }10\\,\\%\\text{ menos queda}$', '72']], ['25 %', '72', '20 %', '70', '60'],
        'Divide la rebaja entre el precio; para el 10 %, piensa qué parte se paga.', '20 ÷ 80 = 25 % y 80 · 0.9 = 72.')],
    ['Errores comunes',
      mira(precio, 'Los tropiezos típicos con aumentos y descuentos.', { P: 60, n: 60, max: 80, t: '', r: '' }, [
        ['Error 1: restar el número del porcentaje. 60 con 15 % no es 45.', { n: 51, r: '60 · 0.85 = 51' }],
        ['Error 2: usar 0.15 como factor de un descuento. Ese es solo el descuento.', { t: 'queda el 85 %: × 0.85' }],
        ['Error 3: restar para volver. Se divide entre el factor.', { t: 'volver: dividir' }],
        ['Error 4: medir el cambio sobre el precio nuevo. Se mide sobre el de antes.', { t: 'sobre el de antes' }],
        ['Comprueba: un descuento siempre deja menos y un aumento, más.', { n: 69, t: 'sube 15 %', r: '60 · 1.15 = 69' }],
      ], 'Un solo factor para cambiar; dividir para volver; y el porcentaje, sobre el precio de antes.'),
      casillas('Corrige.', [['$80\\text{ con }25\\,\\%\\text{ menos}$', '60'], ['$\\text{antes de subir }20\\,\\%\\text{: }72$', '60']], ['60', '55', '57.6', '52', '100'],
        'Multiplica por 0.75 en la primera; divide entre 1.2 en la segunda.', '80 · 0.75 = 60; 72 ÷ 1.2 = 60.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una bicicleta de **90 mil** tiene **20 %** de descuento. Mueve el precio que se paga.', { dib: precio, v: { P: 90, n: 0, max: 100, t: 'baja 20 %', r: '' }, alto: 240,
        manijas: [sl('n', 0, 100, 'precio en miles', 2)], metas: { n: 72 }, pista: 'Se paga el 80 % del precio.' }, '90 · 0.8 = 72 mil.')],
  ], 'Aumentos y descuentos: un solo factor. Para volver, se divide entre el factor.');

  // ============================================================================================= 6 · cambios sucesivos
  xpLec('alg-13d', [
    ['Desde cero: un cambio después de otro',
      mira(escalones, 'Un arriendo de **100 mil** sube el **10 %** este año y otro **10 %** el siguiente.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Empieza en 100 mil.', { t: 'el arriendo hoy' }],
        ['El primer año sube 10 % de 100: 10 mil. Queda en 110.', { b1: 110, r: '100 · 1.1 = 110' }],
        ['El segundo año sube 10 %, pero de 110: 11 mil. Queda en 121.', { b2: 121, r: '110 · 1.1 = 121' }],
        ['En total subió 21 mil, el 21 %, no el 20 %.', { r: '121 − 100 = 21' }],
        ['Cada cambio se calcula sobre lo que dejó el anterior.', { t: 'sobre lo que quedó' }],
        ['Sumar los dos 10 % daría 120: se pierde el aumento sobre el aumento, 1 mil.', { r: '121, no 120' }],
      ], 'Cambios sucesivos: cada porcentaje se aplica sobre el valor que dejó el cambio anterior.', 196),
      casillas('Un precio de **100** sube **20 %** dos veces.', [['$\\text{tras el primero}$', '120'], ['$\\text{tras el segundo}$', '144']], ['120', '144', '140', '40', '124'],
        'El segundo 20 % es de 120, no de 100.', '100 · 1.2 = 120; 120 · 1.2 = 144.')],
    ['Los factores se multiplican',
      mira(escalones, 'Con factores es más fácil: cada cambio es una multiplicación, y se **multiplican** entre sí.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Sube 30 %: por 1.3. Queda 130.', { b1: 130, t: '× 1.3', r: '100 · 1.3 = 130' }],
        ['Después baja 10 %: por 0.9. Queda 117.', { b2: 117, t: '× 0.9', r: '130 · 0.9 = 117' }],
        ['Un solo factor: 1.3 por 0.9 es 1.17.', { r: '1.3 · 0.9 = 1.17' }],
        ['1.17 quiere decir que en total subió el 17 %.', { b3: 117, t: 'un factor: 1.17', r: 'sube 17 %' }],
        ['No es 30 menos 10: los porcentajes no se suman ni se restan.', { t: 'no es 20 %' }],
        ['Y el orden no importa: 0.9 por 1.3 da lo mismo.', { r: '0.9 · 1.3 = 1.17' }],
      ], 'Varios cambios = multiplicar sus factores. El resultado dice el cambio total.', 196),
      casillas('Un solo factor.', [['$\\times 1.1\\text{ y }\\times 1.5$', '× 1.65'], ['$\\times 0.5\\text{ y }\\times 1.2$', '× 0.6']], ['× 1.65', '× 0.6', '× 2.6', '× 1.7', '× 0.7'],
        'Multiplica los dos factores.', '1.1 · 1.5 = 1.65; 0.5 · 1.2 = 0.6.')],
    ['Subir y bajar no se cancelan',
      mira(escalones, 'Una acción vale **100**. Sube el **50 %** y después baja el **50 %**. ¿Vuelve a 100?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.7, t: '', r: '' }, [
        ['Sube 50 %: queda en 150.', { b1: 150, r: '100 · 1.5 = 150' }],
        ['Baja 50 %, pero de 150: pierde 75. Queda en 75.', { b2: 75, r: '150 · 0.5 = 75' }],
        ['¡Quedó en 75! Perdió la cuarta parte.', { t: 'no vuelve a 100', r: '1.5 · 0.5 = 0.75' }],
        ['La subida se calculó sobre 100 y la bajada sobre 150, que es más.', { t: 'distintas bases' }],
        ['Por eso subir y bajar el mismo porcentaje siempre deja menos.', { b3: 75, t: 'siempre baja' }],
        ['En el otro orden pasa igual: baja a 50 y después sube a 75.', { b1: 50, b2: 75, r: '0.5 · 1.5 = 0.75' }],
      ], 'Subir y bajar el mismo porcentaje no deja igual: el segundo se calcula sobre otro número.', 196),
      casillas('Empieza en **100**.', [['$\\text{sube }20\\,\\%\\text{ y baja }20\\,\\%$', '96'], ['$\\text{baja }10\\,\\%\\text{ y sube }10\\,\\%$', '99']], ['96', '99', '100', '104', '101'],
        'Multiplica los factores: 1.2 · 0.8 y 0.9 · 1.1.', '0.96 y 0.99: siempre menos que 100.')],
    ['El mismo cambio, varias veces',
      mira(escalones, 'Una colonia de bacterias se **duplica** cada hora: crece el **100 %**.', { b0: 10, b1: 0, b2: 0, b3: 0, esc: 1.5, t: '', r: '' }, [
        ['Empieza con 10 mil bacterias.', { t: 'la colonia: 10 mil' }],
        ['En una hora se duplica: por 2. Hay 20 mil.', { b1: 20, r: '10 · 2 = 20' }],
        ['En la segunda hora otra vez por 2: 40 mil.', { b2: 40, r: '20 · 2 = 40' }],
        ['En la tercera, 80 mil. Repetir un cambio es multiplicar varias veces.', { b3: 80, r: '10 · 2 · 2 · 2 = 80' }],
        ['Se escribe con potencia: 10 por 2 al cubo.', { r: '10 · 2³ = 80' }],
        ['Con un 5 % cada año durante 4 años, el factor es 1.05 a la 4.', { t: '× 1.05 cuatro veces' }],
      ], 'Repetir el mismo cambio n veces: multiplicar por el factor n veces (una potencia).', 196),
      casillas('Un cultivo de **1 000** crece **10 %** por semana.', [['$\\text{a la semana 1}$', '1 100'], ['$\\text{a la semana 2}$', '1 210']], ['1 100', '1 210', '1 200', '1 300', '1 110'],
        'Multiplica por 1.1 cada semana.', '1 000 · 1.1 = 1 100; 1 100 · 1.1 = 1 210.')],
    ['Dos descuentos seguidos',
      mira(escalones, 'Un almacén da **30 %** y en caja otro **10 %**. ¿Es un 40 %?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Con 100: el 30 % deja 70.', { b1: 70, r: '100 · 0.7 = 70' }],
        ['El 10 % se quita de 70: 7. Queda 63.', { b2: 63, r: '70 · 0.9 = 63' }],
        ['Se paga el 63 %: el descuento total es el 37 %, no el 40 %.', { t: 'descuento total: 37 %', r: '0.7 · 0.9 = 0.63' }],
        ['Dos descuentos seguidos dan menos que su suma.', { t: 'menos que la suma' }],
        ['El orden no cambia nada: 0.9 por 0.7 también es 0.63.', { b3: 63, r: '0.9 · 0.7 = 0.63' }],
        ['Con 30 % dos veces queda el 49 %: el descuento total es del 51 %.', { b1: 70, b2: 49, r: '0.7 · 0.7 = 0.49' }],
      ], 'Dos descuentos seguidos: multiplica lo que queda de cada uno. El total es menos que la suma.', 196),
      casillas('Descuento total.', [['$10\\,\\%\\text{ y luego }10\\,\\%$', '19 %'], ['$50\\,\\%\\text{ y luego }20\\,\\%$', '60 %']], ['19 %', '60 %', '20 %', '70 %', '81 %'],
        'Multiplica lo que queda: 0.9 · 0.9 y 0.5 · 0.8. Después mira cuánto falta para 100 %.', 'Queda 81 % y 40 %.')],
    ['Volver al valor de antes',
      mira(escalones, 'Un precio de **100** baja el **25 %**. ¿Cuánto debe subir para volver a 100?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Baja 25 %: queda en 75.', { b1: 75, r: '100 · 0.75 = 75' }],
        ['Subir 25 % de 75 da 93.75: no alcanza.', { b2: 93.75, t: 'subir 25 % no basta', r: '75 · 1.25 = 93.75' }],
        ['Para volver faltan 25, y hay que compararlos con 75.', { r: '25 ÷ 75 = 1/3' }],
        ['Un tercio es un 33.3 %. Debe subir más de lo que bajó.', { b3: 100, t: 'sube 33.3 %', r: '75 · 4/3 = 100' }],
        ['La subida se calcula sobre un número más pequeño: por eso es mayor.', { t: 'base más pequeña' }],
      ], 'Para volver, el aumento se calcula sobre lo que quedó: siempre es mayor que la bajada.', 196),
      casillas('¿Cuánto debe subir para volver?', [['$\\text{bajó }50\\,\\%$', '100 %'], ['$\\text{bajó }20\\,\\%$', '25 %']], ['100 %', '25 %', '50 %', '20 %', '40 %'],
        'Halla lo que quedó de 100 y compara lo que falta con eso.', '50 sobre 50; 20 sobre 80.')],
    ['De una vez o en dos pasos',
      mira(escalones, 'Un sueldo de **100 mil** puede subir **30 %** de una vez, o **10 %** y luego **20 %**. ¿Da lo mismo?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['De una vez: 100 por 1.3 da 130.', { b1: 130, t: 'una vez: 30 %', r: '100 · 1.3 = 130' }],
        ['En dos pasos: primero 10 %, y queda en 110.', { b1: 110, t: '10 % y luego 20 %', r: '100 · 1.1 = 110' }],
        ['El 20 % de 110 son 22: llega a 132.', { b2: 132, r: '110 · 1.2 = 132' }],
        ['En dos pasos gana 2 mil más: el segundo aumento crece sobre el primero.', { r: '132 > 130' }],
        ['Con descuentos pasa al revés: dos pasos quitan menos que uno solo.', { t: 'descuentos: al revés' }],
        ['Por eso, antes de elegir, se multiplican los factores.', { b3: 132, r: '1.1 · 1.2 = 1.32' }],
      ], 'Dos aumentos seguidos dan más que su suma de una vez; dos descuentos seguidos, menos.', 196),
      casillas('Empieza en **100**. Pon el valor final.', [['$\\text{sube }20\\,\\%\\text{ y luego }30\\,\\%$', '156'], ['$\\text{sube }50\\,\\%\\text{ de una vez}$', '150']], ['156', '150', '160', '144', '130'],
        'Multiplica los factores en la primera; en la segunda, uno solo.', '1.2 · 1.3 = 1.56 y 1.5.')],
    ['Errores comunes',
      mira(escalones, 'Los tropiezos típicos con cambios sucesivos.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Error 1: sumar porcentajes. 10 % y 20 % no dan 30 %, dan 32 %.', { b1: 132, r: '1.1 · 1.2 = 1.32' }],
        ['Error 2: creer que subir y bajar lo mismo deja igual.', { b1: 0, b2: 96, t: '20 % arriba y abajo', r: 'queda 96' }],
        ['Error 3: calcular el segundo cambio sobre el valor inicial.', { t: 'el segundo, sobre lo nuevo' }],
        ['Error 4: repetir sumando. 3 veces 10 % no es 30 %, es 33.1 %.', { b2: 0, b3: 133.1, r: '1.1 · 1.1 · 1.1 ≈ 1.33' }],
        ['La salida es siempre la misma: escribe los factores y multiplícalos.', { t: 'factores multiplicados' }],
      ], 'En cadena, los factores se multiplican; nunca se suman los porcentajes.', 196),
      casillas('Corrige con factores (empieza en 100).', [['$\\text{sube }10\\,\\%\\text{ y }10\\,\\%$', '121'], ['$\\text{baja }30\\,\\%\\text{ y sube }30\\,\\%$', '91']], ['121', '91', '120', '100', '130'],
        'Multiplica 1.1 · 1.1 y 0.7 · 1.3.', '1.21 y 0.91.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un celular de **100 mil** baja **20 %** y después sube **10 %**. Mueve el precio final.', { dib: escalones, v: { b0: 100, b1: 80, b2: 0, b3: 0, esc: 0.9, t: 'baja 20 % y sube 10 %', r: '' }, alto: 250,
        manijas: [sl('b2', 0, 120, 'precio final')], metas: { b2: 88 }, pista: 'Multiplica 100 por 0.8 y luego por 1.1.' }, '100 · 0.8 · 1.1 = 88 mil.')],
  ], 'Cambios en cadena: se multiplican los factores. Subir y bajar lo mismo no deja igual.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-12', {
    'Parte con parte, parte con el todo': ['rz-parte-todo'], 'La misma razón, más grande': ['rz-receta-jugo', 'rz-razon-equiv'],
    'Razón unitaria: el precio de uno': ['rz-precio-unidad', 'rz-compara-ofertas'], 'Escalas: mapas y planos': ['rz-escala-mapa', 'rz-plano-casa'], 'Ahora sí, un problema': ['rz-tiro-jarra'],
  });
  reparte('alg-12e', {
    'Productos cruzados': ['rz-balanza-prop', 'rz-cruzados'], 'Directamente proporcionales': ['rz-tabla-directa', 'rz-recta-origen'],
    'Inversamente proporcionales': ['rz-tabla-inversa', 'rz-llaves-tanque'], 'El cuarto proporcional en la vida': ['rz-sombras'], 'Ahora sí, un problema': ['rz-tiro-balanza'],
  });
  reparte('alg-12f', {
    'Regla de tres directa': ['rz-unidad-camino', 'rz-gasolina'], 'Regla de tres inversa': ['rz-pintores', 'rz-viaje-bus'], 'Directa o inversa: decidir antes': ['rz-raciones'],
    'Regla de tres compuesta': ['rz-costureras', 'rz-compuesta-factores'], 'Ahora sí, un problema': ['rz-tiro-tres'],
  });
  reparte('alg-13', {
    'Porcentaje y fracción': ['rz-porc-fraccion', 'rz-pinta-cien'], 'El porcentaje de una cantidad': ['rz-ahorro-porc', 'rz-tanque-porc'], 'De cabeza: 10 %, 25 % y 50 %': ['rz-cabeza'],
    'Qué porcentaje es': ['rz-bus-sillas'], 'Hallar el total': ['rz-hallar-total'], 'Ahora sí, un problema': ['rz-tiro-cien'],
  });
  reparte('alg-13c', {
    'Descuentos': ['rz-etiqueta-desc'], 'Un solo factor': ['rz-factor'], 'IVA y propina': ['rz-iva', 'rz-propina'], 'Volver al precio de antes': ['rz-precio-original', 'rz-quita-iva'],
    'Cuánto cambió en porcentaje': ['rz-cuanto-subio'], 'Ahora sí, un problema': ['rz-tiro-factor'],
  });
  reparte('alg-13d', {
    'Los factores se multiplican': ['rz-dos-escalones', 'rz-factor-total'], 'Subir y bajar no se cancelan': ['rz-cadena'], 'El mismo cambio, varias veces': ['rz-repite', 'rz-depreciacion'],
    'Dos descuentos seguidos': ['rz-dos-descuentos'], 'Volver al valor de antes': ['rz-vuelve'], 'Ahora sí, un problema': ['rz-tiro-sucesivos'],
  });
}
