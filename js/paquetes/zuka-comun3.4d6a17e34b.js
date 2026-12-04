// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-alg-mundos-3-5.js
// Álgebra · mundos 3 (Escalas y Proporciones), 4 (Exponentes y Radicales) y 5 (Sucesiones y Series), Explora. Ejemplos propios.
{
  // ---------------------------------------------------------------------------------------------------------- alg-12
  const dosB = (v, K) => XM.bolas(K, 40, 50, v.a, 'fa', 24, 10) + XM.bolas(K, 40, 90, v.b, 'fg', 24, 10) + (v.p ? K.t(170, 136, v.p, 'b ta') : '');
  const parte = (v, K) => XM.barra(K, 50, [...Array.from({ length: Math.round(v.a) }, () => [1, '', 'fa']), ...Array.from({ length: Math.round(v.b) }, () => [1, '', 'fg'])], { h: 44 }) + K.t(170, 34, `${Math.round(v.a)} : ${Math.round(v.b)}`, 'b ta');
  xpLec('alg-12', [
    ['Comparar dividiendo', xpMira('dibujo', 'Empecemos por la idea: una **razón** compara dividiendo.', { dib: dosB, v: { a: 8, b: 4, p: '' }, alto: 150 }, [
      ['Un arroz con 8 tazas de agua y 4 de arroz.', {}],
      ['Restando, hay 4 más de agua. Dividiendo, hay el doble.', { p: '8 : 4' }, '$\\tfrac84 = 2$'],
      ['Con 4 de agua y 2 de arroz sabe igual: la razón es la misma.', { a: 4, b: 2, p: '4 : 2 = 2 : 1' }, '$\\tfrac42 = 2$'],
      ['La resta cambió; la razón, no.', {}, '$8 : 4 = 4 : 2$'],
      ['El orden importa: agua a arroz no es arroz a agua.', { p: '2 : 1 ≠ 1 : 2' }, '$2 : 1 \\neq 1 : 2$'],
    ], 'La razón de a a b es $\\tfrac{a}{b}$; se conserva al agrandar las dos partes por igual.'),
    xpMueve('Con **9** tazas de agua, pon el arroz para conservar la razón 3 : 1.', 220, { a: 9, b: 1, p: '' }, [xpRegla('b', 1, 8, 'tazas de arroz')], { b: 3 }, dosB, '$9 : 3 = 3 : 1$.', { lee: v => `$9 : ${v.b}$` })],
    ['Parte y todo', xpMira('dibujo', 'Segunda idea: de una razón salen las **fracciones del todo**.', { dib: parte, v: { a: 2, b: 3 }, alto: 120 }, [
      ['Una pintura lleva 2 partes de rojo por 3 de blanco.', {}, '$2 : 3$'],
      ['Son 5 partes en total.', {}, '$2 + 3 = 5$'],
      ['El rojo es dos quintos del total, no dos tercios.', {}, '$\\tfrac25$'],
      ['Dos tercios compara rojo con blanco.', {}, '$\\tfrac23$'],
    ], 'Si la razón es a : b, la primera parte es $\\tfrac{a}{a+b}$ del todo.'),
    xpFila('La razón de gatos a perros es 3 : 5 y hay 40 animales. Completa.', ['una parte', 'gatos', 'perros'], ['5', '15', '25'], ['8', '24', '16'], 'Son ocho partes iguales.', '$40 \\div 8 = 5$: $15$ gatos y $25$ perros.')],
    ['Por cada uno', xpMira('dibujo', 'Tercera idea: la **tasa** dice cuánto por cada uno.', { dib: (v, K) => XM.barra(K, 50, Array.from({ length: Math.round(v.k) }, () => [1, v.t, 'fa']), { h: 44, T: 4 }) + K.t(170, 34, v.p, 'b ta'), v: { k: 4, t: '', p: '240 km en 4 h' }, alto: 120 }, [
      ['Un tren hace 240 km en 4 horas.', {}, '$\\tfrac{240}{4}$'],
      ['Se reparte en cuatro horas iguales: 60 por hora.', { t: '60' }, '$60 \\ \\tfrac{\\text{km}}{\\text{h}}$'],
      ['En una hora, 60.', { k: 1, p: '60 km en 1 h' }, '$60$'],
      ['En tres horas, tres veces eso.', { k: 3, p: '180 km en 3 h' }, '$3 \\cdot 60 = 180$'],
    ], 'La tasa por unidad permite comparar y calcular cualquier cantidad.'),
    xpFila('A: 6 libras por 24 mil. B: 4 libras por 18 mil. Pon el precio por libra (en miles) y la más barata.', ['A', 'B', 'barata'], ['4', '4.5', 'tienda A'], ['tienda B', '6'], 'Divide pesos entre libras en cada una.', '$24 \\div 6 = 4$ y $18 \\div 4 = 4.5$.')],
    ['Ahora sí, un problema', xpFila('Una mezcla lleva 3 partes de té por 1 de miel. Para 20 vasos, ¿cuántos de cada una?', ['té', 'miel'], ['15', '5'], ['60', '10', '4'], 'Son cuatro partes: ¿de cuántos vasos cada una?', '$20 \\div 4 = 5$: 15 y 5.')],
  ], 'Razón: comparar dividiendo. Se conserva al escalar y reparte el todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-12e
  const rayo = (v, K) => { const P = XM.plano(K, 0, 6, 0, 12, { H: 170, gy: 2 }); return P.s + XM.curva(K, P, x => v.k * x) + K.c(P.X(v.x), P.Y(v.k * v.x), 6, 'fA') + K.t(P.X(v.x) - 10, P.Y(v.k * v.x) - 8, `(${K.sig(v.x)}, ${K.sig(v.k * v.x)})`, 's', 'end'); };
  const hip = (v, K) => { const P = XM.plano(K, 0, 12, 0, 12, { H: 190, g: 2 }); const y = 24 / v.x; return P.s + XM.curva(K, P, x => 24 / x) + `<rect class="xf fa" x="${P.X(0)}" y="${P.Y(y)}" width="${P.X(v.x) - P.X(0)}" height="${P.Y(0) - P.Y(y)}"/>` + K.c(P.X(v.x), P.Y(y), 6, 'fA') + K.t(Math.min(P.X(v.x) + 8, 236), Math.max(18, P.Y(y) - 8), `${K.sig(v.x)} · ${K.sig(y)} = 24`, 's', 'start'); };
  // Dos barras iguales y, en cruz, dos rectángulos de la misma área.
  const vCruz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    const barra = (y, d, n, tono, rot) => { let s = ''; for (let i = 0; i < d; i++) s += K.r(20 + i * 270 / d, y, 270 / d, 26, i < n && v.e > 0.5 ? tono : 'fc', 2); return s + K.t(298, y + 18, rot, '', 'start'); };
    const reja = (x, y, a, b, tono) => { let s = K.r(x, y, a * 7, b * 7, tono, 2); for (let i = 1; i < a; i++) s += K.l(x + i * 7, y, x + i * 7, y + b * 7, 'lr'); for (let j = 1; j < b; j++) s += K.l(x, y + j * 7, x + a * 7, y + j * 7, 'lr'); return s; };
    let h = barra(14, 6, 4, 'fa', '4/6') + barra(50, 15, 10, 'fg', '10/15') + K.f(c(v.e), K.l(200, 8, 200, 82, 'lf d') + K.t(200, 96, '⅔ las dos', 's tf'));
    h += K.f(c(v.e - 1), reja(30, 130, 15, 4, 'fa') + reja(214, 116, 10, 6, 'fg') + K.t(82, 118, '4 · 15', 'ta') + K.t(249, 108, '6 · 10', 'tg'));
    h += K.f(c(v.e - 2) * c((3.6 - v.e) * 2), K.t(82, 180, '60 cuadros', 's') + K.t(249, 180, '60 cuadros', 's') + K.t(174, 150, '=', 'B'));
    return h + K.f(c((v.e - 3.4) * 2), VV.chip(170, 196, 'a/b = c/d  ⇔  a·d = b·c', 'fa'));
  };
  xpLec('alg-12e', [
    ['Dos razones iguales', xpMira('dibujo', 'Empecemos por la idea: una **proporción** son dos razones iguales.', { dib: vCruz, v: { e: 0 }, alto: 214 }, [
      ['Cuatro sextos y diez quinceavos: las dos valen dos tercios.', { e: 1 }, '$\\tfrac46 = \\tfrac{10}{15}$'],
      ['En cruz: 4 por 15 y 6 por 10.', { e: 2 }, '$4 \\cdot 15 = 6 \\cdot 10$'],
      ['Dan lo mismo. Siempre pasa si las razones son iguales.', { e: 3 }, '$60 = 60$'],
      ['Con eso se halla el que falte.', { e: 4 }, '$\\tfrac{a}{b} = \\tfrac{c}{d} \\Leftrightarrow ad = bc$'],
    ], '$\\tfrac{a}{b} = \\tfrac{c}{d}$ cuando $ad = bc$.'),
    xpFila('Completa: $\\tfrac{6}{9} = \\tfrac{14}{x}$.', ['9 · 14', 'x'], ['126', '21'], ['84', '17', '20'], 'Seis por x es lo mismo que nueve por catorce.', '$x = \\tfrac{126}{6} = 21$.')],
    ['Crecen juntas', xpMira('dibujo', 'Segunda idea: en la **directa**, el cociente no cambia y la gráfica es una recta por el origen.', { dib: rayo, v: { k: 2, x: 1 }, alto: 180 }, [
      ['Cada metro de cinta vale 2 mil: un metro, dos mil.', {}, '$\\tfrac21 = 2$'],
      ['Al doble de metros, el doble de pesos.', { x: 2 }, '$\\tfrac42 = 2$'],
      ['Con 5 metros, 10 mil. El cociente sigue en 2.', { x: 5 }, '$\\tfrac{10}{5} = 2$'],
      ['Todos los puntos caen en una recta que sale del cero.', {}, '$y = 2x$'],
    ], 'Directa: $\\tfrac{y}{x} = k$; si una se multiplica, la otra también.'),
    xpMueve('Mueve la constante hasta que con 4 metros se paguen **6** mil.', 260, { k: 2.5, x: 4 }, [xpRegla('k', 0.5, 2.5, 'miles por metro', 0.5)], { k: 1.5 }, rayo, '$\\tfrac64 = 1.5$.', { lee: v => `$4 \\cdot ${v.k} = ${4 * v.k}$` })],
    ['Una sube y la otra baja', xpMira('dibujo', 'Tercera idea: en la **inversa**, lo que no cambia es el **producto**.', { dib: hip, v: { x: 2 }, alto: 200 }, [
      ['2 pintores tardan 12 horas: 24 horas de trabajo.', {}, '$2 \\cdot 12 = 24$'],
      ['Con el doble de pintores, la mitad del tiempo.', { x: 4 }, '$4 \\cdot 6 = 24$'],
      ['Con 8, tres horas. El área del rectángulo no cambia.', { x: 8 }, '$8 \\cdot 3 = 24$'],
      ['La gráfica baja y nunca toca los ejes.', {}, '$y = \\tfrac{24}{x}$'],
    ], 'Inversa: $x \\cdot y = k$; si una se duplica, la otra queda en la mitad.'),
    xpMueve('El trabajo son 24 horas. ¿Cuántos pintores para terminar en **4** horas?', 280, { x: 2 }, [xpRegla('x', 2, 12, 'pintores')], { x: 6 }, hip, '$24 \\div 4 = 6$.', { lee: v => `$${v.x} \\cdot ${Math.round(2400 / v.x) / 100}$` })],
    ['Ahora sí, un problema', xpFila('Una reserva alcanza para 10 caballos durante 18 días. ¿Cuántas raciones hay y cuánto dura con 12 caballos?', ['raciones', 'días'], ['180', '15'], ['120', '21.6', '20'], 'Más caballos, menos días: se conserva el producto.', '$10 \\cdot 18 = 180$; $180 \\div 12 = 15$.')],
  ], 'Directa conserva el cociente; inversa conserva el producto.');

  // ---------------------------------------------------------------------------------------------------------- alg-12f
  const tabla = (f, v, K) => f.map((r, i) => r.map((t, j) => K.f(v.n - i, K.r(22 + j * 100, 24 + i * 42, 96, 36, i ? 'fc' : 'fa', 6) + K.t(70 + j * 100, 47 + i * 42, t, i ? 'b' : 's'))).join('')).join('');
  // Frascos: de seis a uno y de uno a diez.
  const vFrascos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), n = Math.round(v.n);
    const frasco = (x, y) => `<path class="xf fa" d="M${x - 17} ${y + 9} Q${x - 17} ${y} ${x - 9} ${y} L${x + 9} ${y} Q${x + 17} ${y} ${x + 17} ${y + 9} L${x + 17} ${y + 40} Q${x + 17} ${y + 46} ${x + 11} ${y + 46} L${x - 11} ${y + 46} Q${x - 17} ${y + 46} ${x - 17} ${y + 40} Z"/>` + K.r(x - 11, y - 9, 22, 7, 'fg', 2) + K.f(c(v.e), K.t(x, y + 29, '45', 's'));
    let h = '';
    for (let i = 0; i < n; i++) { const fila = Math.min(5, n - 5 * Math.floor(i / 5)); h += frasco(170 + (i % 5 - (fila - 1) / 2) * 56, (n > 5 ? 56 : 84) + Math.floor(i / 5) * 62); }
    h += VV.num(170, 32, n * 45, 'gramos', 'ta') + K.t(14, 32, `${n} ${n > 1 ? 'frascos' : 'frasco'}`, 's tm', 'start');
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.t(170, 190, '270 ÷ 6 = 45', 'b tg')) + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 196, '10 · 45 = 450', 'b tg'));
    return h + K.f(c((v.e - 2.4) * 2), VV.chip(170, 196, 'x = 10 · 270 ÷ 6', 'fg'));
  };
  // Grifos y minutos: el área (grifos × minutos) no cambia.
  const vGrifos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), g = Math.round(v.g), m = Math.round(60 / v.g);
    let h = K.l(20, 70, 20, 196, '') + K.l(20, 196, 160, 196, '') + K.l(160, 196, 160, 70, '') + K.r(22, 150, 136, 44, 'fa', 2) + VV.particulas(24, 154, 132, 36, 8, { r: 2.5, a: 8 });
    for (let i = 0; i < 5; i++) { const x = 34 + i * 28; h += K.r(x - 8, 36, 16, 12, i < g ? 'fg' : 'fc', 3) + K.l(x, 28, x, 36, 'lm'); if (i < g) h += `<line class="xl la gr xv-fluye" x1="${x}" y1="52" x2="${x}" y2="146"/>`; }
    h += K.t(90, 214, `${g} ${g > 1 ? 'grifos' : 'grifo'}`, 'ta') + VV.num(254, 30, m, 'minutos', 'tg');
    const alto = Math.min(144, v.e >= 0 ? 60 / v.g * 2.4 : 0), ancho = v.g * 22;
    return h + K.f(c(v.e), K.r(192, 196 - alto, ancho, alto, 'fg', 3) + K.t(192, 214, 'grifos × minutos = 60', 's tm', 'start'));
  };
  // Doce días de obrero: la cuadrícula cambia de forma y el muro es el mismo.
  const vObra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), W = 44, H = 24, a = c(v.a);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = K.lerp(104 + (i % 3) * W, 126 + (i % 2) * W, a), y = K.lerp(36 + Math.floor(i / 3) * H, 24 + Math.floor(i / 2) * H, a);
      h += K.r(x, y, W - 4, H - 3, v.e > 2.5 && i === 0 ? 'fg' : 'fa', 5) + (v.e > 1.5 ? K.t(x + 20, y + 15, '5 m', 's') : '');
    }
    const x0 = K.lerp(104, 126, a), y0 = K.lerp(36, 24, a), cols = K.lerp(3, 2, a), filas = K.lerp(4, 6, a);
      h += K.l(x0, y0 - 6, x0 + cols * W - 4, y0 - 6, 'lm') + K.l(x0 - 8, y0, x0 - 8, y0 + filas * H - 3, 'lm') + K.t(x0 - 16, y0 + filas * H / 2 + 4, a > 0.5 ? '6 obreros' : '4 obreros', 's tm', 'end') + K.t(x0 + cols * W / 2, y0 - 11, a > 0.5 ? '2 días' : '3 días', 's tm');
    h += K.f(c(v.e), XM.barra(K, 180, Array.from({ length: 12 }, () => [1, '', 'fg']), { h: 20, x: 20, W: 300 }) + VV.num(170, 222, 60, 'metros de muro', 'tg'));
    return h + K.f(c(v.e - 2), K.t(272, 62, 'uno, en', 's tg') + K.t(272, 78, 'un día: 5 m', 's tg'));
  };
  xpLec('alg-12f', [
    ['Pasar por uno', xpMira('dibujo', 'Empecemos por la idea: la **regla de tres** pasa por uno.', { dib: vFrascos, v: { n: 6, e: 0 }, alto: 212 }, [
      ['Seis frascos traen 270 gramos. ¿Cuánto traen diez?', {}, '$6 \\to 270$'],
      ['Uno solo trae la sexta parte: 45.', { n: 1, e: 1 }, '$270 \\div 6 = 45$'],
      ['Diez, diez veces eso.', { n: 10, e: 2 }, '$10 \\cdot 45 = 450$'],
      ['Es lo mismo que la cruz: diez por 270 entre seis.', { e: 3 }, '$x = \\tfrac{10 \\cdot 270}{6}$'],
    ], 'Primero cuánto toca a uno; luego, a los que pidan.'),
    xpFila('8 m de tela valen 56 mil. ¿Cuánto vale 1 m y cuánto 5 m (en miles)?', ['1 m', '5 m'], ['7', '35'], ['40', '8', '30'], 'Reparte 56 en ocho.', '$56 \\div 8 = 7$ y $7 \\cdot 5 = 35$.')],
    ['Primero, ¿directa o inversa?', xpMira('dibujo', 'Segunda idea: antes de la cuenta se pregunta **qué pasa con más**.', { dib: vGrifos, v: { g: 3, e: 0 }, alto: 224 }, [
      ['Tres grifos llenan un tanque en 20 minutos. ¿Y cinco?', {}, '$3 \\to 20$'],
      ['Más grifos, **menos** tiempo: es inversa.', { e: 1 }, '$3 \\cdot 20 = 60$'],
      ['Uno solo tardaría el triple.', { g: 1 }, '$60$'],
      ['Entre cinco, la quinta parte.', { g: 5 }, '$60 \\div 5 = 12$'],
    ], 'Si más trae menos, se multiplica primero: es inversa.'),
    xpFila('4 tractores aran en 15 h. ¿Cuánto tarda 1 y cuánto tardan 6?', ['1 tractor', '6 tractores'], ['60', '10'], ['22.5', '90', '2.5'], 'Más tractores, menos horas.', '$4 \\cdot 15 = 60$; $60 \\div 6 = 10$.')],
    ['Más de dos cantidades', xpMira('dibujo', 'Tercera idea: en la **compuesta** se lleva todo a uno, paso a paso.', { dib: vObra, v: { a: 0, e: 0 }, alto: 234 }, [
      ['Cuatro obreros en 3 días hacen 60 m de muro.', { e: 1 }, '$4 \\cdot 3 = 12$'],
      ['Son doce días de obrero: cada uno vale 5 metros.', { e: 2 }, '$60 \\div 12 = 5$'],
      ['Seis obreros en 2 días son otra vez doce.', { a: 1 }, '$6 \\cdot 2 \\cdot 5 = 60$'],
      ['Cada cantidad se mira por aparte con lo que se pide.', { e: 3 }, '$\\text{uno, en un día}$'],
    ], 'Compuesta: halla lo que hace uno en una unidad y vuelve a armar.'),
    xpFila('3 máquinas en 4 h llenan 240 frascos. ¿Cuántos llena una en 1 h? ¿Y 5 en 2 h?', ['una en 1 h', '5 en 2 h'], ['20', '200'], ['60', '80', '400'], 'Son doce horas de máquina.', '$240 \\div 12 = 20$ y $5 \\cdot 2 \\cdot 20 = 200$.')],
    ['Ahora sí, un problema', xpFila('6 personas comen 36 panes en 3 días. ¿Cuántos panes por persona y día? ¿Cuántos comen 5 en 4 días?', ['por día', 'total'], ['2', '40'], ['6', '30', '24'], 'Son 18 raciones.', '$36 \\div 18 = 2$; $5 \\cdot 4 \\cdot 2 = 40$.')],
  ], 'Directa o inversa primero; después, pasar por uno.');

  // ---------------------------------------------------------------------------------------------------------- alg-13
  const cien = (v, K) => { const n = Math.round(v.k); let h = ''; for (let i = 0; i < 100; i++) h += K.r(80 + (i % 10) * 18, 12 + Math.floor(i / 10) * 14, 16, 12, i < n ? 'fa' : 'fc', 2); return h + (v.p ? K.t(170, 174, v.p, 'ta') : ''); };
  const doble = (v, K) => XM.barra(K, 60, [[v.k, `${K.sig(v.k)} %`, 'fa'], [100 - v.k, '', 'fc']], { h: 40 }) + K.t(20, 48, '0', 's tm') + K.t(320, 48, v.T, 's tm') + K.t(20 + v.k * 3, 120, K.sig(v.k * v.T / 100), 'b ta');
  xpLec('alg-13', [
    ['De cada cien', xpMira('dibujo', 'Empecemos por la idea: **por ciento** es «de cada cien».', { dib: cien, v: { k: 0, p: '' }, alto: 185 }, [
      ['Cien semillas. Germinan 35.', { k: 35 }, '$35\\,\\%$'],
      ['Es la fracción 35 sobre 100.', {}, '$\\tfrac{35}{100} = 0.35$'],
      ['La mitad es 50 de cada cien.', { k: 50 }, '$50\\,\\% = \\tfrac12$'],
      ['El total completo, cien.', { k: 100 }, '$100\\,\\% = 1$'],
      ['Se puede pasar de 100: 150 % es una vez y media.', {}, '$150\\,\\% = 1.5$'],
    ], '$p\\,\\%$ es $\\tfrac{p}{100}$.'),
    xpMueve('Pinta el porcentaje que equivale a $\\tfrac{3}{20}$.', 250, { k: 50, p: '' }, [xpRegla('k', 0, 60, 'por ciento', 5)], { k: 15 }, cien, '$\\tfrac{3}{20} = \\tfrac{15}{100}$.', { lee: v => `$${v.k}\\,\\%$` })],
    ['El porcentaje de algo', xpMira('dibujo', 'Segunda idea: el **10 %** y la **mitad** sirven para casi todo.', { dib: doble, v: { k: 10, T: 80 }, alto: 140 }, [
      ['De 80 sillas, el 10 % son 8.', {}, '$80 \\div 10 = 8$'],
      ['El 30 %, tres veces eso.', { k: 30 }, '$3 \\cdot 8 = 24$'],
      ['El 5 %, la mitad del 10 %.', { k: 5 }, '$4$'],
      ['El 35 %: 30 más 5.', { k: 35 }, '$24 + 4 = 28$'],
      ['O de una: 0.35 por 80.', {}, '$0.35 \\cdot 80 = 28$'],
    ], '$p\\,\\%$ de T es $\\tfrac{p}{100} \\cdot T$; se arma con el 10 % y el 5 %.'),
    xpMueve('Mueve la barra hasta que la parte sea **33** de 60.', 210, { k: 10, T: 60 }, [xpRegla('k', 0, 100, 'por ciento', 5)], { k: 55 }, doble, '50 % son 30 y 5 % son 3.', { lee: v => `$${v.k}\\,\\% \\to ${v.k * 0.6}$` })],
    ['Qué porcentaje y cuál era el todo', xpMira('dibujo', 'Tercera idea: hay tres preguntas con la misma barra.', { dib: doble, v: { k: 20, T: 150 }, alto: 140 }, [
      ['Parte: el 20 % de 150 es 30.', {}, '$0.2 \\cdot 150 = 30$'],
      ['Porcentaje: 60 de 150. Se divide.', { k: 40 }, '$\\tfrac{60}{150} = 40\\,\\%$'],
      ['Todo: si 45 es el 30 %, el 10 % es 15…', { k: 30 }, '$45 \\div 3 = 15$'],
      ['…y el total, diez veces eso.', { k: 100 }, '$150$'],
    ], 'Parte = porcentaje · todo; las otras dos se despejan.'),
    xpFila('18 es el 24 % de un número. Pon el 1 % y el número.', ['1 %', 'el número'], ['0.75', '75'], ['4.32', '43', '0.24'], 'Reparte 18 en veinticuatro.', '$18 \\div 24 = 0.75$ y $100 \\cdot 0.75 = 75$.')],
    ['Ahora sí, un problema', xpFila('De 250 boletas, se vendió el 64 %. ¿Cuántas se vendieron y cuántas faltan?', ['vendidas', 'faltan'], ['160', '90'], ['64', '186', '100'], 'El 1 % son 2.5 boletas; o la mitad (125) más el 14 %.', '$0.64 \\cdot 250 = 160$.')],
  ], 'Un porcentaje es una razón sobre cien: siempre di de qué todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-13c
  const sube = (v, K) => XM.barra(K, 40, [[100, 'antes: 100', 'fa']], { h: 34, W: 200, T: 100 }) + K.r(20, 96, 2 * v.f, 34, 'fg') + K.t(30, 118, `ahora: ${K.sig(v.f)}`, 's', 'start') + K.l(220, 30, 220, 140, 'lm d');
  // Deshacer una rebaja: 48 son cuatro de cinco partes.
  const vVuelta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    let h = K.t(20, 24, 'precio antes', 's tm', 'start') + VV.num(320, 26, v.e > 2.5 ? 60 : 'x', 'mil', 'ta', 'end');
    h += K.r(20, 40, 300, 38, 'fn', 6) + `<rect class="xf fc d" x="260" y="40" width="60" height="38" rx="6"/>`;
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.r(20, 40, 240, 38, 'fa', 6) + K.t(140, 64, '48 mil', 'b'));
    let p = ''; for (let i = 0; i < 4; i++) p += K.r(20 + i * 60, 40, 58, 38, 'fa', 6) + K.t(49 + i * 60, 64, '12', 'b');
    h += K.f(c(v.e - 1), p) + K.f(c((v.e - 1) * c((2.6 - v.e) * 2)), K.t(290, 64, '?', 'b tm')) + K.f(c(v.e - 2), K.r(262, 40, 58, 38, 'fg', 6) + K.t(291, 64, '12', 'b'));
    h += K.t(140, 96, '80 % · se pagó', 's ta') + K.t(290, 96, '20 %', 's tm');
    return h + K.f(c(v.e - 3), K.r(20, 128, 240, 30, 'fa', 6) + K.r(260, 128, 48, 30, 'ff', 6) + K.t(140, 148, '48', '') + K.t(284, 148, '9.6', 's') +
      K.l(320, 120, 320, 168, 'lg d') + K.t(170, 188, '48 · 1.2 = 57.6: no llega a 60', 'tf'));
  };
  xpLec('alg-13c', [
    ['Un solo factor', xpMira('dibujo', 'Empecemos por la idea: subir o bajar es **multiplicar** por un factor.', { dib: sube, v: { f: 100 }, alto: 150 }, [
      ['El precio de antes es el 100 %.', {}, '$100\\,\\%$'],
      ['Sube 30 %: queda el 130 %, o 1.3 veces.', { f: 130 }, '$1 + 0.3 = 1.3$'],
      ['Baja 30 %: queda el 70 %, o 0.7 veces.', { f: 70 }, '$1 - 0.3 = 0.7$'],
      ['Lo que se paga es lo que queda, no lo que se quita.', {}, '$0.7 \\cdot \\text{precio}$'],
    ], 'Subir p %: $\\cdot (1 + \\tfrac{p}{100})$. Bajar p %: $\\cdot (1 - \\tfrac{p}{100})$.'),
    xpMueve('Pon el nuevo valor de 100 después de **bajar 15 %**.', 230, { f: 100 }, [xpRegla('f', 50, 150, 'de cada 100', 5)], { f: 85 }, sube, 'Queda el 85 %: factor $0.85$.', { lee: v => `$\\cdot ${v.f / 100}$` })],
    ['Cuánto cambió', xpMira('dibujo', 'Segunda idea: el cambio se compara con lo **de antes**.', { dib: (v, K) => XM.barra(K, 40, [[v.a, K.sig(v.a), 'fa']], { h: 34, T: 100 }) + XM.barra(K, 90, [[v.b, K.sig(v.b), 'fg']], { h: 34, T: 100 }), v: { a: 50, b: 50 }, alto: 140 }, [
      ['Un club pasó de 50 socios…', {}],
      ['…a 70. Subió 20.', { b: 70 }, '$70 - 50 = 20$'],
      ['De los 50 que había, 20 es el 40 %.', {}, '$\\tfrac{20}{50} = 40\\,\\%$'],
      ['Si vuelve de 70 a 50, baja 20 de 70: menos del 29 %.', { a: 70, b: 50 }, '$\\tfrac{20}{70} \\approx 28.6\\,\\%$'],
    ], 'Cambio porcentual: $\\tfrac{\\text{nuevo} - \\text{viejo}}{\\text{viejo}}$.'),
    xpFila('De 80 a 92. Pon lo que subió y el porcentaje.', ['subió', 'por ciento'], ['12', '15 %'], ['12 %', '13 %', '172'], 'Compara con el 80.', '$\\tfrac{12}{80} = 0.15$.')],
    ['Volver al precio', xpMira('dibujo', 'Tercera idea: para volver atrás se **divide** entre el factor.', { dib: vVuelta, v: { e: 0 }, alto: 200 }, [
      ['Con 20 % de rebaja un libro quedó en 48 mil.', { e: 1 }, '$x \\cdot 0.8 = 48$'],
      ['48 es el 80 %, no el 100 %.', { e: 2 }, '$x = 48 \\div 0.8$'],
      ['Antes del descuento valía 60.', { e: 3 }, '$60$'],
      ['Sumarle el 20 % a 48 da 57.6: no es lo mismo.', { e: 4 }, '$48 \\cdot 1.2 = 57.6$'],
    ], 'El precio anterior es el nuevo dividido entre el factor.'),
    xpFila('Tras subir 25 %, un arriendo quedó en 900 mil. Pon el factor y el valor de antes.', ['factor', 'antes'], ['1.25', '720'], ['0.75', '675', '0.25'], '900 es el 125 %.', '$900 \\div 1.25 = 720$.')],
    ['Ahora sí, un problema', xpFila('Una silla de 160 mil baja 35 %. Pon el factor y lo que se paga.', ['factor', 'se paga'], ['0.65', '104'], ['0.35', '56', '125'], 'Queda el 65 %.', '$160 \\cdot 0.65 = 104$.')],
  ], 'Un cambio es un factor; volver es dividir; comparar, con lo de antes.');

  // ---------------------------------------------------------------------------------------------------------- alg-13d
  const casc = (v, K) => [100, 100 * v.f, 100 * v.f * v.g].map((x, i) => K.r(40 + i * 95, 160 - x * 0.75, 70, x * 0.75, ['fa', 'fg', 'ff'][i]) + K.t(75 + i * 95, 152 - x * 0.75, K.sig(Math.round(x * 10) / 10), 'b')).join('');
  xpLec('alg-13d', [
    ['Los factores se multiplican', xpMira('dibujo', 'Empecemos por la idea: cambios seguidos **se multiplican**, no se suman.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['El precio empieza en 100.', {}, '$100 \\text{ al principio}$'],
      ['Baja 20 %: quedan 80.', { f: 0.8 }, '$100 \\cdot 0.8 = 80$'],
      ['Baja otro 50 %, pero de 80: quedan 40.', { g: 0.5 }, '$80 \\cdot 0.5 = 40$'],
      ['En total bajó 60 %, no 70 %.', {}, '$0.8 \\cdot 0.5 = 0.4$'],
    ], 'Factor total = producto de los factores.'),
    xpMueve('El primero sube 20 % (120). Mueve el segundo hasta que termine en **90**.', 250, { f: 1.2, g: 1.5 }, [xpRegla('g', 0.5, 1.5, 'segundo factor', 0.25)], { g: 0.75 }, casc, '$1.2 \\cdot 0.75 = 0.9$.', { lee: v => `$1.2 \\cdot ${v.g} = ${Math.round(120 * v.g) / 100}$` })],
    ['Subir y bajar lo mismo', xpMira('dibujo', 'Segunda idea: subir p % y bajar p % **no** deja igual.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['Sube 30 %: de 100 a 130.', { f: 1.3 }, '$\\cdot 1.3$'],
      ['Baja 30 %, pero de 130: son 39.', { g: 0.7 }, '$\\cdot 0.7$'],
      ['Queda 91: se perdió 9 %.', {}, '$1.3 \\cdot 0.7 = 0.91$'],
      ['El orden no importa: multiplicar es conmutativo.', { f: 0.7, g: 1.3 }, '$0.7 \\cdot 1.3 = 0.91$'],
    ], '$(1 + r)(1 - r) = 1 - r^2$: siempre menos de 1.'),
    xpFila('Sube 10 % y luego baja 10 %. Pon el factor total y el cambio.', ['factor', 'cambio'], ['0.99', '−1 %'], ['1', '0 %', '1.01'], '$1.1 \\cdot 0.9$.', 'Se pierde el 1 %.')],
    ['Repetir el mismo cambio', xpMira('dibujo', 'Tercera idea: el mismo cambio muchas veces es una **potencia**.', { dib: (v, K) => Array.from({ length: Math.round(v.n) + 1 }, (_, i) => K.r(22 + i * 50, 170 - 20 * 1.5 ** i, 40, 20 * 1.5 ** i, 'fa') + K.t(42 + i * 50, 162 - 20 * 1.5 ** i, K.sig(Math.round(20 * 1.5 ** i)), 's')).join(''), v: { n: 0 }, alto: 180 }, [
      ['20 abejas; cada mes hay 50 % más.', {}, '$20 \\text{ abejas}$'],
      ['Un mes: por 1.5.', { n: 1 }, '$20 \\cdot 1.5$'],
      ['Dos meses: por 1.5 otra vez.', { n: 2 }, '$20 \\cdot 1.5^2$'],
      ['A los cuatro meses ya pasan de 100.', { n: 4 }, '$20 \\cdot 1.5^4 \\approx 101$'],
    ], 'n veces el factor f: $\\cdot f^n$.'),
    xpFila('Un valor baja a la mitad tres veces. Pon el factor total y la baja en por ciento.', ['factor', 'baja'], ['1/8', '87.5 %'], ['1/6', '150 %', '12.5 %'], 'Un medio por un medio por un medio.', '$\\tfrac18 = 12.5\\,\\%$ queda.')],
    ['Ahora sí, un problema', xpFila('«20 % de descuento más otro 25 %». De 100, ¿cuánto se paga y de cuánto fue el descuento?', ['se paga', 'descuento'], ['60', '40 %'], ['55', '45 %', '80'], '$0.8 \\cdot 0.75$.', 'No es 45 %: el segundo se toma sobre 80.')],
  ], 'Cambios en cadena: multiplica factores.');

  // ---------------------------------------------------------------------------------------------------------- alg-21a
  const torre = (v, K) => { const b = v.b, e = Math.round(v.e), N = Math.round(b ** e); const c = N > 32 ? 16 : Math.max(1, Math.round(Math.sqrt(N))), u = N > 32 ? 13 : 24; return Array.from({ length: Math.min(N, 130) }, (_, i) => K.r(170 - c * u / 2 + (i % c) * u, 40 + Math.floor(i / c) * u, u - 2, u - 2, 'fa', 2)).join('') + K.t(170, 26, `${b}${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'][e]} = ${N}`, 'b ta'); };
  // Cada escalón divide entre 5: del cuadrado de 25 a la veinticincoava parte.
  const vBaja = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 10;
    const celdas = (x, y, a, b, u, tono) => { let s = ''; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += K.r(x + i * u, y + j * u, u - 1, u - 1, tono, 1); return s; };
    const parte = (x, y, n) => { let s = K.r(x, y, 40, 40, 'fc', 3); if (n === 5) { s += K.r(x, y, 8, 40, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls'); } else { s += K.r(x, y, 8, 8, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls') + K.l(x, y + 8 * i, x + 40, y + 8 * i, 'ls'); } return s; };
    const dib = [celdas(8, 40, 5, 5, U, 'fa'), celdas(76, 62, 5, 1, U, 'fa'), celdas(162, 88, 1, 1, U, 'fa'), parte(212, 96, 5), parte(284, 124, 25)];
    const rot = [['5²', '25', 33], ['5¹', '5', 101], ['5⁰', '1', 167], ['5⁻¹', '1/5', 232], ['5⁻²', '1/25', 304]];
    let h = K.f(c(v.n - 2), K.l(171, 88, 212, 96, 'lm d') + K.l(171, 97, 212, 136, 'lm d') + K.t(268, 84, 'la celda 1, con lupa', 's tm'));
    rot.forEach(([e, val, x], k) => {
      h += K.f(c(v.n - k + 1), dib[k] + K.t(x, 184, e, k > 2 ? 'tg' : 'ta') + K.t(x, 204, `= ${val}`, 's'));
      if (k) h += K.f(c(v.n - k + 1), VV.chip((x + rot[k - 1][2]) / 2, 20 + k * 6, '÷5', 'fc', 'tm'));
    });
    return h + K.f(v.f, K.t(170, 226, 'a⁻ⁿ = 1/aⁿ: invierte, no es negativo', 'tg'));
  };
  xpLec('alg-21a', [
    ['Multiplicar repetido', xpMira('dibujo', 'Empecemos por la idea: una **potencia** cuenta factores iguales.', { dib: torre, v: { b: 3, e: 1 }, alto: 190 }, [
      ['Empecemos con un solo factor: el 3.', {}, '$3^1 = 3$'],
      ['Dos factores de 3.', { e: 2 }, '$3^2 = 3 \\cdot 3 = 9$'],
      ['Tres factores: 27, no 9.', { e: 3 }, '$3^3 = 3 \\cdot 3 \\cdot 3 = 27$'],
      ['La base se repite; el exponente dice cuántas veces.', {}, '$a^n$'],
      ['Bajar un exponente divide entre 3. Por eso a la cero da 1.', { e: 0 }, '$3^0 = 1$'],
    ], '$a^n$: n factores iguales a a. Y $a^0 = 1$ si $a \\neq 0$.'),
    xpMueve('¿Qué exponente hace que 2 llegue a **64**?', 240, { b: 2, e: 1 }, [xpRegla('e', 0, 6, 'exponente')], { e: 6 }, torre, '$2^6 = 64$.', { lee: v => `$2^{${v.e}}$` })],
    ['El signo', xpMira('dibujo', 'Segunda idea: con base negativa manda la **cantidad** de factores.', { dib: (v, K) => { const e = Math.round(v.e); return Array.from({ length: e }, (_, i) => K.c(50 + i * 50, 60, 20, 'ff') + K.t(50 + i * 50, 66, v.q > 0.5 ? '2' : '−2', 'b')).join('') + K.t(170, 130, v.q > 0.5 ? '−(2 · 2 · 2 · 2) = −16' : e % 2 ? 'sobra uno: negativo' : 'en parejas: positivo', 'ta'); }, v: { e: 1, q: 0 }, alto: 150 }, [
      ['Un factor −2: negativo.', {}, '$(-2)^1 = -2$'],
      ['Dos: una pareja da positivo.', { e: 2 }, '$(-2)^2 = 4$'],
      ['Con tres factores sobra uno.', { e: 3 }, '$(-2)^3 = -8$'],
      ['Con cuatro hay dos parejas.', { e: 4 }, '$(-2)^4 = 16$'],
      ['Sin paréntesis, el menos no entra en la potencia.', { q: 1 }, '$-2^4 = -16$'],
    ], 'Exponente par: positivo; impar: negativo. Sin paréntesis el signo queda afuera.'),
    xpFila('Pon cada resultado.', ['(−3)²', '−3²', '(−1)⁷'], ['9', '−9', '−1'], ['1', '6', '−6'], '¿El menos está dentro del paréntesis? ¿Cuántos factores hay?', 'El paréntesis mete el signo.')],
    ['Exponentes negativos', xpMira('dibujo', 'Tercera idea: bajar más allá de cero **divide**.', { dib: vBaja, v: { n: 0, f: 0 }, alto: 232 }, [
      ['Cada escalón divide entre 5.', { n: 1 }, '$25 \\div 5 = 5$'],
      ['El siguiente es 1.', { n: 2 }, '$5^0 = 1$'],
      ['Uno más: un quinto.', { n: 3 }, '$5^{-1} = \\tfrac15$'],
      ['Y otro: uno sobre 25.', { n: 4 }, '$5^{-2} = \\tfrac{1}{25}$'],
      ['El exponente negativo no hace negativo: invierte.', { f: 1 }, '$a^{-n} = \\tfrac{1}{a^n}$'],
    ], '$a^{-n} = \\tfrac{1}{a^n}$: invierte, no cambia el signo.'),
    xpFila('Pon cada resultado.', ['2⁻³', '10⁻²', '(1/4)⁻¹'], ['1/8', '1/100', '4'], ['−8', '−4', '1/6'], 'El negativo voltea la fracción.', 'Invertir: $\\tfrac18$, $\\tfrac1{100}$ y 4.')],
    ['Ahora sí, un problema', xpMueve('Una hoja se corta en 3 y cada pedazo otra vez en 3. ¿Cuántas rondas para tener **81** pedazos?', 240, { b: 3, e: 0 }, [xpRegla('e', 0, 4, 'rondas')], { e: 4 }, torre, '$3^4 = 81$.', { lee: v => `$3^{${v.e}}$` })],
  ], 'El exponente cuenta factores; el cero da 1 y el negativo invierte.');

  // ---------------------------------------------------------------------------------------------------------- alg-21b
  const fac = (K, x, y, n, t, c) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + i * 30, y, 26, 26, c, 5) + K.t(x + 13 + i * 30, y + 19, t, 's')).join('');
  // Paquetes de factores: el exponente de afuera repite el paquete.
  const vPaq = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const ficha = (x, y, s, tono) => K.r(x - 15, y - 15, 30, 30, tono, 8) + K.t(x, y + 5, s);
    let xs = '';
    for (let f = 0; f < 3; f++) {
      const op = f ? c(v.e * 1.5) : 1, y = 44 + f * 46;
      xs += K.f(op, K.f(c(2 - v.e), `<rect class="xf fn d" x="78" y="${y - 21}" width="184" height="42" rx="12"/>`) + [0, 1, 2, 3].map(i => ficha(107 + i * 42, y, 'x', 'fa')).join(''));
    }
    const llave = K.f(c(v.e) * c((1.6 - v.e) * 2), K.pl([[272, 26], [282, 26], [282, 154], [272, 154]], 'lg') + K.t(290, 95, '× 3', 'tg', 'start'));
      let h = K.f(c((2.5 - v.e) * 2), llave + xs + K.t(170, 190, v.e < 0.5 ? 'x⁴: cuatro factores' : v.e < 1.5 ? '(x⁴)³: tres paquetes' : '3 · 4 = 12 factores', 'b ta')) + K.f(ver(2), `<rect class="xf fn" x="70" y="16" width="200" height="148" rx="16" style="stroke:var(--gold)"/>`);
    let ab = '';
    for (let i = 0; i < 6; i++) { const esA = i % 2 === 0, k = Math.floor(i / 2), x = K.lerp(62 + i * 43, esA ? 62 + k * 38 : 202 + k * 38, v.q); ab += ficha(x, 88, esA ? 'a' : 'b', esA ? 'fa' : 'fg'); }
    h += K.f(ver(3), ab + K.t(170, 40, '(ab)³', 'b') + K.t(170, 150, v.q > 0.5 ? 'a³ · b³' : 'ab · ab · ab', 'b ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.r(100, 30, 90, 90, 'fa', 2) + K.r(190, 120, 50, 50, 'fa', 2) + K.r(190, 30, 50, 90, 'ff', 2) + K.r(100, 120, 90, 50, 'ff', 2) +
      K.t(145, 80, 'a²') + K.t(215, 150, 'b²') + K.t(215, 80, 'ab', 'tf') + K.t(145, 150, 'ab', 'tf') + K.t(170, 194, '(a + b)² tiene dos piezas más', 'tf'));
  };
  // La coma salta: cada puesto es una potencia de 10.
  const vComa = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const cifras = (l, x0) => l.map((d, i) => K.r(x0 + i * 40 - 16, 52, 32, 44, 'fc', 8) + K.t(x0 + i * 40, 82, d, 'b')).join('');
    let h = '';
    const x45 = 270 - 40 * v.p;
    h += K.f(ver(0), cifras(['4', '5', '0', '0', '0'], 90) + K.c(x45, 98, 6, 'fG') + Array.from({ length: Math.floor(v.p + 0.01) }, (_, k) => K.arc(250 - 40 * k, 108, 20, 360, 180, 'lg')).join('') +
      K.t(170, 164, v.p > 3.5 ? '4.5 · 10⁴' : '45 000', 'B ta') + K.f(c(v.p - 3), K.t(170, 188, '4 puestos a la izquierda', 's tm')));
    h += K.f(ver(1), cifras(['0', '0', '5'], 130) + K.c(150 + 40 * v.q, 98, 6, 'fG') + Array.from({ length: Math.floor(v.q + 0.01) }, (_, k) => K.arc(170 + 40 * k, 108, 20, 180, 360, 'lg')).join('') +
      K.t(170, 164, v.q > 1.5 ? '5 · 10⁻²' : '0.05', 'B ta') + K.f(c(v.q - 1), K.t(170, 188, '2 puestos a la derecha', 's tm')));
    let dieces = '';
    for (let i = 0; i < 8; i++) dieces += VV.bola(58 + i * 32 + (i > 2 ? 0 : -14 * (1 - v.r)) + (i > 2 ? 14 * (1 - v.r) : 0), 96, 13, i < 3 ? 'fa' : 'fg', '10');
    return h + K.f(c((v.e - 1.5) * 2), dieces + K.t(170, 46, '(2 · 10³)(4 · 10⁵)', 'b') + K.t(84, 134, '3 dieces', 's ta') + K.t(228, 134, '5 dieces', 's tg') + K.t(170, 176, '8 · 10⁸', 'B'));
  };
  xpLec('alg-21b', [
    ['Juntar y quitar', xpMira('dibujo', 'Empecemos por la idea: las leyes solo **cuentan factores**.', { dib: (v, K) => fac(K, 40, 40, v.a, 'x', 'fa') + fac(K, 40 + v.a * 30 + 6 * v.s, 40, v.b, 'x', 'fg') + K.f(v.d, K.l(30, 80, 300, 80) + fac(K, 40, 90, v.c, 'x', 'ff')), v: { a: 3, b: 2, s: 5, d: 0, c: 2 }, alto: 130 }, [
      ['Tres factores de x y otros dos.', {}, '$x^3 \\cdot x^2$'],
      ['Juntos son cinco: los exponentes se suman.', { s: 0 }, '$x^{3+2} = x^5$'],
      ['Si abajo hay dos, se cancelan dos de arriba.', { d: 1 }, '$\\tfrac{x^5}{x^2}$'],
      ['Quedan tres: los exponentes se restan.', { b: 0, c: 0 }, '$x^{5-2} = x^3$'],
    ], '$x^m x^n = x^{m+n}$ y $\\tfrac{x^m}{x^n} = x^{m-n}$.'),
    xpFila('Pon cada exponente.', ['x⁴ · x³', 'x⁹ ÷ x²', 'x ÷ x⁴'], ['7', '7', '−3'], ['12', '4', '11'], 'Suma al multiplicar y resta al dividir. x es x a la 1.', '$4+3$, $9-2$ y $1-4$.')],
    ['Potencia de potencia', xpMira('dibujo', 'Segunda idea: repetir un paquete **multiplica** exponentes.', { dib: vPaq, v: { e: 0, q: 0 }, alto: 204 }, [
      ['Un paquete de cuatro x.', {}, '$x^4 = x \\cdot x \\cdot x \\cdot x$'],
      ['El cubo son tres paquetes.', { e: 1 }, '$(x^4)^3$'],
      ['Tres por cuatro: doce factores.', { e: 2 }, '$x^{4 \\cdot 3} = x^{12}$'],
      ['El exponente entra a cada factor de un producto.', { e: 3, q: 1 }, '$(ab)^n = a^n b^n$'],
      ['Pero no a una suma.', { e: 4 }, '$(a + b)^2 \\neq a^2 + b^2$'],
    ], '$(x^m)^n = x^{mn}$ y $(ab)^n = a^n b^n$.'),
    xpFila('$(2x^3)^4$: pon el número y el exponente.', ['número', 'exponente'], ['16', '12'], ['8', '7', '2'], 'El 4 entra al 2 y a la x.', '$2^4 x^{12} = 16x^{12}$.')],
    ['Notación científica', xpMira('dibujo', 'Tercera idea: el 10 elevado **corre la coma**.', { dib: vComa, v: { e: 0, p: 0, q: 0, r: 0 }, alto: 200 }, [
      ['Este es un número grande.', {}, '$45\\,000$'],
      ['La coma corre cuatro puestos a la izquierda.', { p: 4 }, '$4.5 \\cdot 10^4$'],
      ['Uno pequeño la corre a la derecha: exponente negativo.', { e: 1, q: 2 }, '$5 \\cdot 10^{-2}$'],
      ['Al multiplicar, se suman los exponentes del 10.', { e: 2, r: 1 }, '$8 \\cdot 10^8$'],
    ], 'El exponente del 10 dice cuántos puestos corre la coma.'),
    xpFila('Pon el exponente del 10.', ['7 200 000', '0.00006', '(3·10⁴)(2·10⁻⁷)'], ['6', '−5', '−3'], ['5', '−4', '−28'], 'Cuenta los puestos hasta dejar una sola cifra antes de la coma.', '$7.2 \\cdot 10^6$, $6 \\cdot 10^{-5}$ y $6 \\cdot 10^{-3}$.')],
    ['Ahora sí, un problema', xpFila('Un cubo tiene arista $3a^2$. Su volumen es $(3a^2)^3$: pon el número y el exponente.', ['número', 'exponente'], ['27', '6'], ['9', '5', '8'], 'Tres veces el paquete.', '$27a^6$.')],
  ], 'Juntar suma, quitar resta, repetir multiplica.');

  // ---------------------------------------------------------------------------------------------------------- alg-22a
  const cuad = (v, K) => { const s = v.s * 20; return XM.reja(K, 90, 14, v.s, v.s, 20) + K.t(90 + s / 2, 30 + s, `lado ${K.sig(v.s)}`, 's') + K.t(300, 60, `área ${K.sig(v.s * v.s)}`, 'ta', 'end'); };
  // Medio exponente es el lado del cuadrado.
  const vMedio = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), X = t => 50 + 240 * t;
    let h = K.l(X(0), 50, X(1), 50, 'lm') + [0, 1].map(t => K.l(X(t), 44, X(t), 56) + K.t(X(t), 72, `x^${t}`.replace('x^0', '1').replace('x^1', 'x'), 's tm')).join('');
    h = K.f(c((2.6 - v.e) * 2), h);
    h += K.f(c(v.e) * c((2.6 - v.e) * 2), `<path class="xl la gr" d="M${X(0)} 50 Q${X(0.25)} 8 ${X(0.5)} 50"/><path class="xl lg gr" d="M${X(0.5)} 50 Q${X(0.75)} 8 ${X(1)} 50"/>` + K.c(X(0.5), 50, 5, 'fA') + K.t(X(0.25), 20, '½', 'b ta') + K.t(X(0.75), 20, '½', 'b tg'));
    h += K.f(c(v.e - 1) * c((2.6 - v.e) * 2), K.r(115, 90, 110, 110, 'fa', 4) + K.t(170, 150, 'área x', 'b') + K.l(115, 210, 225, 210, 'lg gr') + K.t(170, 228, 'lado x^½ = √x', 'tg'));
    let n = ''; for (let i = 0; i < 3; i++) n += K.r(40 + i * 88, 100, 84, 40, i < 2 ? 'fa' : 'fc', 6);
    h += K.f(ver(3), n + K.t(170, 66, 'x^(m/n)', 'B ta') + K.t(170, 168, 'abajo: la raíz, en 3 partes', 's tm') + K.t(170, 190, 'arriba: la potencia, 2 de ellas', 's ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.caja([110, 178], 40, 2, 2, 2, 'fa') + K.t(250, 100, 'volumen 8', '', 'start') + K.t(250, 130, 'arista 2', 'tg', 'start') + K.t(250, 160, 'cara 4', 'b ta', 'start') + K.t(170, 222, '8^(⅔) = 2² = 4', 'b'));
  };
  // En un producto la raíz se reparte; en una suma, no: el atajo es la hipotenusa.
  const vEntra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    let cu = ''; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) cu += K.r(108 + i * 62, 30 + j * 62, 60, 60, (i + j) % 2 ? 'fg' : 'fa', 4) + K.t(138 + i * 62, 65 + j * 62, '25', 's');
    let h = K.f(c((1.5 - v.e) * 2), cu + K.cota(108, 164, 230, 164, 'lado 10 = 2 · 5', 'ta') + K.t(170, 204, '√(4 · 25) = √4 · √25', 'b'));
    const A = [90, 150], B = [210, 150], C = [210, 60];   // catetos 4 (abajo) y 3 (lado)
    h += K.f(c((v.e - 1.5) * 2) * c((3.5 - v.e) * 2), K.p([A, B, C], 'fa') + K.t(150, 170, '√16 = 4', 's tg') + K.t(220, 110, '√9 = 3', 's tg', 'start') + K.l(A[0], A[1], C[0], C[1], 'la gr') + K.t(132, 94, '5', 'B ta') +
      K.t(170, 30, '√(9 + 16) = √25 = 5', 'b') + K.f(c(v.e - 2), K.pl([A, B, C], 'lf gr d') + K.t(170, 200, 'por los lados son 7: no es igual', 'tf')));
    let q = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) q += K.r(116 + i * 36, 36 + j * 36, 34, 34, i < 2 && j > 0 ? 'fa' : 'fc', 3);
    return h + K.f(c((v.e - 3.5) * 2), q + K.cota(116, 150, 186, 150, '⅔', 'ta') + K.t(170, 190, '√(4/9) = √4 / √9 = ⅔', 'b') + K.t(170, 214, 'con una resta tampoco se reparte', 's tm'));
  };
  xpLec('alg-22a', [
    ['Deshacer la potencia', xpMira('dibujo', 'Empecemos por la idea: la **raíz** pregunta por el lado.', { dib: cuad, v: { s: 2 }, alto: 190 }, [
      ['Un cuadrado de lado 2 tiene área 4.', {}, '$2^2 = 4$'],
      ['Con área 25, el lado es 5.', { s: 5 }, '$\\sqrt{25} = 5$'],
      ['La raíz cúbica pregunta por la arista de un cubo.', {}, '$\\sqrt[3]{27} = 3$'],
      ['El cuadrado borra el signo: raíz de x² es |x|.', {}, '$\\sqrt{x^2} = |x|$'],
      ['De un negativo no hay raíz cuadrada real; cúbica sí.', {}, '$\\sqrt[3]{-8} = -2$'],
    ], '$\\sqrt[n]{a} = b$ si $b^n = a$ (con índice par, $b \\ge 0$).'),
    xpMueve('Halla $\\sqrt{49}$: mueve el lado.', 250, { s: 3 }, [xpRegla('s', 1, 8, 'lado')], { s: 7 }, cuad, '$7^2 = 49$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
    ['El exponente fracción', xpMira('dibujo', 'Segunda idea: la raíz es un **exponente partido**.', { dib: vMedio, v: { e: 0 }, alto: 236 }, [
      ['¿Qué exponente, sumado consigo mismo, da 1? Un medio.', { e: 1 }, '$x^{1/2} \\cdot x^{1/2} = x$'],
      ['Por eso elevar a un medio es sacar raíz cuadrada.', { e: 2 }, '$x^{1/2} = \\sqrt{x}$'],
      ['Abajo va el índice; arriba, la potencia.', { e: 3 }, '$x^{m/n} = \\sqrt[n]{x^m}$'],
      ['Ocho a los dos tercios: raíz cúbica y luego al cuadrado.', { e: 4 }, '$8^{2/3} = 2^2 = 4$'],
    ], '$x^{m/n} = \\sqrt[n]{x^m}$: abajo el índice.'),
    xpFila('Pon cada resultado.', ['81^½', '27^⅔', '16^¾'], ['9', '9', '8'], ['40', '18', '12'], 'Primero la raíz que dice abajo; luego la potencia.', '$9$, $3^2 = 9$ y $2^3 = 8$.')],
    ['La raíz de un producto', xpMira('dibujo', 'Tercera idea: la raíz **entra en productos**, no en sumas.', { dib: vEntra, v: { e: 0 }, alto: 222 }, [
      ['Raíz de 4 por 25: se puede separar.', { e: 1 }, '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$'],
      ['Con una suma, primero se suma.', { e: 2 }, '$\\sqrt{9 + 16} = 5$'],
      ['Separarla daría 7: no es igual.', { e: 3 }, '$\\sqrt{9} + \\sqrt{16} = 7$'],
      ['Lo mismo con cocientes: sí; con restas: no.', { e: 4 }, '$\\sqrt{\\tfrac{a}{b}} = \\tfrac{\\sqrt a}{\\sqrt b}$'],
    ], 'La raíz se reparte en productos y cocientes, nunca en sumas.'),
    xpFila('Pon cada resultado.', ['√(36 · 4)', '√(100/25)', '√(64 + 36)'], ['12', '2', '10'], ['14', '4', '20'], 'Solo la última no se separa.', '$6 \\cdot 2$, $10 \\div 5$ y $\\sqrt{100}$.')],
    ['Ahora sí, un problema', xpMueve('Un mosaico cuadrado usa **36** baldosas. ¿Cuántas van en cada lado?', 250, { s: 2 }, [xpRegla('s', 1, 8, 'por lado')], { s: 6 }, cuad, '$\\sqrt{36} = 6$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
  ], 'La raíz deshace la potencia y es un exponente fraccionario.');

  // ---------------------------------------------------------------------------------------------------------- alg-22b
  const sacar = (v, K) => XM.pasos(K, v, v.l || [], 44, 38);
  // Del techo de la raíz sale uno por cada grupo completo.
  const vSale = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), cubo = c((v.e - 2.5) * 2), techo = x => `<path class="xl gr" d="M${x} 96 L${x + 10} 92 L${x + 22} 122 L${x + 40} 48 L318 48"/>`;
    const bola = (x, y, s, t) => VV.bola(x, y, 19, t, s);
    let h = techo(80) + K.f(cubo, K.t(78, 68, '3', 'tg'));
    let a = K.f(c(1 - 3 * v.e), bola(200, 88, '50', 'fa'));
    a += K.f(c(v.e), bola(164, 88, '2', 'fc') + [0, 1].map(i => K.f(i ? 1 - v.p * 1.2 : 1, bola(K.lerp(214 + i * 48, 44, v.p), 88, '5', 'fg'))).join(''));
    h += K.f(1 - cubo, a + K.f(c(v.p * 2 - 1), K.t(44, 130, 'pareja', 's tg')) + K.f(c(v.e - 1), K.t(170, 168, '√50 = 5√2', 'B ta')));
    let b = bola(150, 88, '2', 'fc') + [0, 1, 2].map(i => K.f(i ? 1 - v.r * 1.2 : 1, bola(K.lerp(194 + i * 44, 38, v.r), 88, '3', 'fg'))).join('');
    return h + K.f(cubo, b + K.f(c(v.r * 2 - 1), K.t(40, 130, 'trío', 's tg') + K.t(170, 168, '∛54 = 3 · ∛2', 'B ta')));
  };
  // Raíces iguales por dentro son barras del mismo pedazo.
  const vJunta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 30, R = Math.sqrt(3) * U, ver = c((3.6 - v.e) * 2);
    const trozos = (x, y, n, tono) => Array.from({ length: n }, (_, i) => K.r(x + i * R, y, R - 2, 30, tono, 5) + K.t(x + i * R + R / 2, y + 20, '√3', 's')).join('');
    const x2 = K.lerp(20, 20 + 2 * R, v.q), y2 = K.lerp(104, 48, v.q);
    let h = K.f(c(2 - v.e), K.r(20, 48, 2 * R - 2, 30, 'fa', 5) + K.t(20 + R, 68, '√12') + K.r(20, 104, 3 * R - 2, 30, 'fg', 5) + K.t(20 + 1.5 * R, 124, '√27'));
    h += K.f(c(v.e - 1) * ver, trozos(20, 48, 2, 'fa') + trozos(x2, y2, 3, 'fg') + K.t(170, 172, v.q > 0.5 ? '5√3' : '2√3 + 3√3', 'B ta'));
    return h + K.f(c((v.e - 3.4) * 2), K.r(20, 40, 1.414 * U * 1.6, 28, 'fa', 5) + K.t(20 + 1.13 * U, 59, '√2', 's') + K.r(20 + 2.263 * U, 40, 1.732 * U * 1.6, 28, 'fg', 5) + K.t(20 + 3.65 * U, 59, '√3', 's') +
      K.r(20, 100, 2.236 * U * 1.6, 28, 'ff', 5) + K.t(20 + 1.79 * U, 119, '√5', 's') + K.l(20 + 5.034 * U, 30, 20 + 5.034 * U, 140, 'lm d') + K.t(170, 172, '√2 + √3 ≠ √5', 'b tf'));
  };
  // Multiplicar por el conjugado: del cuadrado de área 5 se quita el de área 4.
  const vConj = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 56, A = Math.sqrt(5) * U, B = 2 * U, d = A - B, x0 = 70, y0 = 40;
    let h = K.f(c(v.e) * c((1.6 - v.e) * 2), Array.from({ length: 2 }, (_, i) => K.r(36 + i * 104, 74, 102, 36, 'fa', 6) + K.t(87 + i * 104, 98, '√3')).join('') + K.cota(36, 128, 244, 128, '6 ÷ √3 = 2√3', 'ta') + K.t(170, 44, 'arriba y abajo por √3', 's tm'));
    const q = c(v.q);
    let fig = K.f(1 - q, `<rect class="xf fn d" x="${x0}" y="${y0}" width="${K.n(A)}" height="${K.n(A)}" rx="2"/>`) + K.f(1 - q, K.r(x0, y0 + d, B, B, 'fc', 2) + K.t(x0 + B / 2, y0 + d + B / 2, 'quitar 4', 's tm'));
    const L = K.lerp;
    fig += K.r(L(x0, 50, q), L(y0, 190, q), A, d + 3, 'fa', 1) + K.r(L(x0 + B, 50 + A, q), L(y0 + d + 3, 190, q), L(d, B, q), L(B - 3, d + 3, q), 'fg', 1);
    h += K.f(c(v.e - 1) * c((3.6 - v.e) * 2), fig + K.f(1 - q, K.t(170, 24, 'de un área 5…', 's ta')) + K.f(q, K.t(170, 160, '(√5 − 2)(√5 + 2)', 'b') + K.t(170, 222, 'área 5 − 4 = 1', 'tg')));
    return h + K.f(c((v.e - 3.4) * 2), K.r(60, 70, 220, 34, 'fg', 8) + K.t(170, 92, '√5 + 2') + K.l(50, 118, 290, 118, 'gr') + K.r(60, 132, 220, 34, 'fg', 8) + K.t(170, 154, '√5 + 2') + K.t(170, 204, '= 1: el valor no cambia', 'b ta'));
  };
  xpLec('alg-22b', [
    ['Sacar del radical', xpMira('dibujo', 'Empecemos por la idea: de una raíz cuadrada sale **uno por cada pareja**.', { dib: vSale, v: { e: 0, p: 0, r: 0 }, alto: 184 }, [
      ['Se parte 50 en factores primos.', { e: 1 }, '$50 = 2 \\cdot 5 \\cdot 5$'],
      ['Los dos cincos hacen pareja: sale uno.', { p: 1 }, '$\\sqrt{5 \\cdot 5} = 5$'],
      ['El 2 no tiene pareja: se queda.', { e: 2 }, '$5\\sqrt2$'],
      ['En la raíz cúbica salen de a tríos.', { e: 3, r: 1 }, '$\\sqrt[3]{54} = 3\\sqrt[3]{2}$'],
    ], 'Índice n: sale uno por cada grupo de n factores iguales.'),
    xpFila('$\\sqrt{72}$ simplificada al máximo: pon lo que sale y lo que queda.', ['afuera', 'adentro'], ['6', '2'], ['3', '8', '9'], '72 es 36 por 2.', '$\\sqrt{72} = 6\\sqrt2$.')],
    ['Sumar raíces', xpMira('dibujo', 'Segunda idea: solo se suman raíces **iguales por dentro**.', { dib: vJunta, v: { e: 1, q: 0 }, alto: 188 }, [
      ['Parecen distintas. Simplifiquemos cada una.', {}, '$\\sqrt{12} + \\sqrt{27}$'],
      ['Las dos traen raíz de tres.', { e: 2 }, '$2\\sqrt3 + 3\\sqrt3$'],
      ['Dos y tres de lo mismo: cinco.', { e: 3, q: 1 }, '$5\\sqrt3$'],
      ['Raíz de 2 más raíz de 3 no se junta.', { e: 4 }, '$\\sqrt2 + \\sqrt3 \\neq \\sqrt5$'],
    ], 'Simplifica y suma los de la misma raíz.'),
    xpFila('$\\sqrt{8} + \\sqrt{18}$: simplifica cada una y suma.', ['√8', '√18', 'suma'], ['2√2', '3√2', '5√2'], ['√26', '6√2', '4√2'], '8 es 4 por 2; 18 es 9 por 2.', 'Cinco de $\\sqrt2$.')],
    ['Racionalizar', xpMira('dibujo', 'Tercera idea: se multiplica por **un uno bien escogido** para limpiar el denominador.', { dib: vConj, v: { e: 0, q: 0 }, alto: 232 }, [
      ['Con una sola raíz, por ella misma.', { e: 1 }, '$\\tfrac{6}{\\sqrt3} = 2\\sqrt3$'],
      ['Con una resta, por su conjugado: la misma con más.', { e: 2 }, '$(a - b)(a + b) = a^2 - b^2$'],
      ['Los cuadrados borran la raíz.', { e: 3, q: 1 }, '$5 - 4 = 1$'],
      ['El valor no cambió: se multiplicó por 1.', { e: 4 }, '$\\tfrac{\\sqrt5 + 2}{\\sqrt5 + 2} = 1$'],
    ], 'Una raíz: por ella. Suma o resta: por el conjugado.'),
    xpFila('$\\tfrac{4}{\\sqrt7 - \\sqrt3}$: pon el denominador que queda y el resultado.', ['abajo', 'resultado'], ['4', '√7 + √3'], ['10', '√7 − √3', '16'], 'Por el conjugado: $7 - 3$.', 'El 4 se cancela.')],
    ['Ahora sí, un problema', xpFila('Un lote cuadrado mide 80 m². Pon su lado simplificado y su perímetro.', ['lado', 'perímetro'], ['4√5', '16√5'], ['8√10', '20√5', '2√20'], '80 es 16 por 5.', '$\\sqrt{80} = 4\\sqrt5$; por cuatro lados, $16\\sqrt5$.')],
  ], 'Sacar grupos, sumar iguales y limpiar el denominador.');

  // ---------------------------------------------------------------------------------------------------------- alg-14
  const esc = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => { const x = v.a + v.d * i; return K.r(24 + i * 50, 170 - x * 6, 40, Math.max(2, x * 6), 'fa') + K.t(44 + i * 50, 162 - x * 6, K.sig(x), 'b'); }).join('');
  xpLec('alg-14', [
    ['La diferencia', xpMira('dibujo', 'Empecemos por la idea: en una **aritmética** se suma siempre lo mismo.', { dib: esc, v: { a: 4, d: 3, n: 1 }, alto: 180 }, [
      ['El primero es 4.', {}, '$a_1 = 4$'],
      ['Se suma 3: 7, 10, 13…', { n: 4 }, '$d = 3$'],
      ['Para llegar al sexto se dan cinco saltos.', { n: 6 }, '$a_6 = 4 + 5 \\cdot 3 = 19$'],
      ['Siempre un salto menos que el puesto.', {}, '$a_n = a_1 + (n - 1)d$'],
    ], '$a_n = a_1 + (n-1)d$.'),
    xpMueve('El primero es 5. Mueve la diferencia hasta que el **quinto** sea 21.', 250, { a: 5, d: 1, n: 5 }, [xpRegla('d', 1, 5, 'diferencia')], { d: 4 }, esc, '$5 + 4 \\cdot 4 = 21$.', { lee: v => `$5 + 4 \\cdot ${v.d} = ${5 + 4 * v.d}$` })],
    ['Con dos términos basta', xpMira('dibujo', 'Segunda idea: dos términos y los **saltos que los separan** dan la diferencia.', { dib: (v, K) => { const L = XM.linea(K, 3, 8, 110, {}); return L.s + K.t(L.X(3), 80, '11', 'b ta') + K.t(L.X(8), 80, '31', 'b ta') + Array.from({ length: Math.round(v.k) }, (_, i) => K.pl([[L.X(3 + i), 100], [L.X(3.5 + i), 86], [L.X(4 + i), 100]], 'la')).join(''); }, v: { k: 0 }, alto: 150 }, [
      ['El tercero es 11 y el octavo, 31.', {}, '$a_3 = 11, \\ a_8 = 31$'],
      ['Del 3 al 8 hay cinco saltos.', { k: 5 }, '$8 - 3 = 5$'],
      ['Subió 20 en cinco saltos: 4 cada uno.', {}, '$d = \\tfrac{20}{5} = 4$'],
      ['Hacia atrás dos saltos: el primero es 3.', {}, '$11 - 2 \\cdot 4 = 3$'],
    ], '$d = \\tfrac{a_m - a_k}{m - k}$.'),
    xpFila('$a_4 = 17$ y $a_{10} = 47$. Pon los saltos, d y $a_1$.', ['saltos', 'd', 'primero'], ['6', '5', '2'], ['30', '7', '10'], 'De 4 a 10; luego, tres saltos hacia atrás.', '$30 \\div 6 = 5$; $17 - 15 = 2$.')],
    ['¿Está en la lista?', xpMira('dibujo', 'Tercera idea: un número está si cae en un **salto entero**.', { dib: (v, K) => { const L = XM.linea(K, 0, 40, 100, { p: 5 }); return L.s + [0, 1, 2, 3, 4, 5].map(i => K.c(L.X(2 + 7 * i), 100, 6, 'fa')).join('') + K.c(L.X(v.x), 70, 7, 'fF'); }, v: { x: 30 }, alto: 140 }, [
      ['2, 9, 16, 23, 30, 37…: suma 7.', {}, '$a_n = 2 + 7(n-1)$'],
      ['¿El 30? Faltan 28: cuatro saltos justos.', {}, '$28 \\div 7 = 4$'],
      ['¿El 33? Faltan 31: no son saltos enteros.', { x: 33 }, '$31 \\div 7 = 4.4\\ldots$'],
      ['Entonces 33 no está en la lista.', {}],
    ], 'Está si $\\tfrac{x - a_1}{d}$ es un entero no negativo.'),
    xpFila('En 6, 11, 16, … ¿cuántos saltos hay hasta 91 y qué puesto ocupa?', ['saltos', 'puesto'], ['17', '18'], ['16', '91', '15'], 'Faltan 85, de a cinco.', '$85 \\div 5 = 17$; puesto 18.')],
    ['Ahora sí, un problema', xpMueve('Un sendero tiene 3 farolas en la primera cuadra y en cada una siguiente suma las mismas. En la **sexta** hay 18. ¿Cuántas suma?', 250, { a: 3, d: 1, n: 6 }, [xpRegla('d', 1, 4, 'suma')], { d: 3 }, esc, '$3 + 5 \\cdot 3 = 18$.', { lee: v => `$3 + 5 \\cdot ${v.d}$` })],
  ], 'Primero más los saltos: un salto menos que el puesto.');

  // ---------------------------------------------------------------------------------------------------------- alg-14b
  const par = (v, K) => { const n = 6; let h = ''; for (let i = 0; i < n; i++) { const a = 2 + i * 2, b = 2 + (n - 1 - i) * 2; h += K.r(50 + i * 42, 160 - a * 8, 34, a * 8, 'fa') + K.f(v.g, K.r(50 + i * 42, 160 - (a + b) * 8, 34, b * 8, 'fg')); } return h; };
  // Los saltos de 4 en 4: uno menos que los términos.
  const vSaltos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 20 + k * 30;
    let h = K.l(10, 104, 330, 104, 'lm');
    for (let k = 0; k <= 10; k++) {
      const op = c(v.j - k + 1) + (k === 10 && v.j < 9 ? 1 : 0);
      h += K.f(op, K.c(X(k), 104, 7, v.e > 0.5 ? 'fA' : 'fa') + K.t(X(k), 128, 7 + 4 * k, 's') + K.f(c(v.e) * c((1.6 - v.e) * 2), K.t(X(k), 148, k + 1, 's tg')));
      if (k) h += K.f(c(v.j - k + 1), K.arc(X(k) - 15, 104, 15, 180, 0, 'lg gr') + (k === 1 ? K.t(X(k) - 15, 78, '+4', 's tg') : ''));
    }
    h += K.f(c(v.j - 8) * c((0.6 - v.e) * 2), K.t(170, 40, '(47 − 7) ÷ 4 = 10 saltos', 'b tg')) + K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 40, '11 términos: un puesto más', 'b ta') + K.t(170, 174, 'términos contados abajo', 's tm'));
    return h + K.f(c((v.e - 1.4) * 2), [0, 1, 2, 3, 4].map(k => `<path class="xl ${k % 2 ? 'la' : 'lf'}" d="M${X(k)} 94 Q170 ${-4 + k * 22} ${X(10 - k)} 94"/>`).join('') + K.t(170, 174, '11 · 54 ÷ 2 = 297', 'B ta'));
  };
  xpLec('alg-14b', [
    ['La escalera doble', xpMira('dibujo', 'Empecemos por la idea: dos escaleras iguales hacen **un rectángulo**.', { dib: par, v: { g: 0 }, alto: 175 }, [
      ['Sumar 2 + 4 + 6 + 8 + 10 + 12: una escalera.', {}, '$S$'],
      ['Se pone otra igual, volteada, encima.', { g: 1 }, '$2S$'],
      ['Todas las columnas miden lo mismo: 14.', {}, '$2 + 12 = 14$'],
      ['Seis columnas de 14 son dos escaleras.', {}, '$S = \\tfrac{6 \\cdot 14}{2} = 42$'],
      ['Cuántos, por primero más último, sobre dos.', {}, '$S_n = \\tfrac{n(a_1 + a_n)}{2}$'],
    ], '$S_n = \\tfrac{n(a_1 + a_n)}{2}$.'),
    xpFila('$5 + 8 + 11 + \\cdots + 32$ tiene 10 términos. Pon el primero más el último y la suma.', ['1.º + último', 'suma'], ['37', '185'], ['370', '27', '160'], 'Diez columnas de ese alto, la mitad.', '$\\tfrac{10 \\cdot 37}{2} = 185$.')],
    ['Contar los términos', xpMira('dibujo', 'Segunda idea: antes de sumar hay que saber **cuántos son**.', { dib: vSaltos, v: { j: 2, e: 0 }, alto: 190 }, [
      ['De 7 a 47, de cuatro en cuatro.', {}, '$d = 4$'],
      ['Son 40 de diferencia: diez saltos.', { j: 10 }, '$40 \\div 4 = 10$'],
      ['Y un término más que saltos.', { e: 1 }, '$n = 11$'],
      ['Ahora sí, la suma.', { e: 2 }, '$\\tfrac{11 \\cdot 54}{2} = 297$'],
    ], 'Términos = saltos + 1.'),
    xpFila('$10 + 13 + \\cdots + 40$. Pon los saltos, los términos y la suma.', ['saltos', 'términos', 'suma'], ['10', '11', '275'], ['30', '250', '12'], 'De 10 a 40, de a tres.', '$\\tfrac{11 \\cdot 50}{2} = 275$.')],
    ['El promedio', xpMira('dibujo', 'Tercera idea: la suma es el **promedio** por cuántos hay.', { dib: (v, K) => [3, 5, 7, 9, 11].map((a, i) => { const y = K.lerp(a, 7, v.t); return K.r(60 + i * 46, 160 - y * 11, 38, y * 11, 'fa') + K.t(79 + i * 46, 152 - y * 11, K.sig(Math.round(y)), 's'); }).join(''), v: { t: 0 }, alto: 170 }, [
      ['3, 5, 7, 9, 11: cinco barras.', {}, '$n = 5$'],
      ['Se emparejan: lo que sobra a las altas cubre las bajas.', { t: 1 }, '$\\tfrac{3 + 11}{2} = 7$'],
      ['Quedan cinco de siete.', {}, '$5 \\cdot 7 = 35$'],
      ['El promedio es la mitad del primero y el último.', {}, '$\\tfrac{a_1 + a_n}{2}$'],
    ], 'Suma = promedio de los extremos · cantidad.'),
    xpFila('9 términos que van de 4 a 36 en aritmética. Pon el promedio y la suma.', ['promedio', 'suma'], ['20', '180'], ['40', '360', '16'], 'La mitad de 4 más 36.', '$9 \\cdot 20 = 180$.')],
    ['Ahora sí, un problema', xpFila('Un coro tiene 12 filas: la primera con 8 sillas y cada una suma 2. Pon la última fila y el total.', ['última', 'total'], ['30', '228'], ['32', '240', '456'], 'Once saltos de dos; luego, doce columnas.', '$8 + 22 = 30$; $\\tfrac{12 \\cdot 38}{2} = 228$.')],
  ], 'Dos escaleras hacen un rectángulo: $n$ por primero más último, la mitad.');

  // ---------------------------------------------------------------------------------------------------------- alg-14c
  const geo = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => { const x = v.a * v.r ** i, h = Math.min(140, x * v.u); return K.r(24 + i * 50, 170 - h, 40, h, 'fa') + K.t(44 + i * 50, 162 - h, K.sig(x), 's'); }).join('');
  // Del segundo al quinto: tres saltos multiplican por 8.
  const vRaiz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 44 + k * 63, val = [5, 10, 20, 40, 80], H = n => n * 1.1;
    let h = K.l(10, 172, 330, 172, 'lm');
    val.forEach((n, k) => {
      const op = k === 1 || k === 4 ? 1 : k === 0 ? c(v.e - 3) : c(v.e - 2);
      h += K.f(op, K.r(X(k) - 20, 172 - H(n), 40, H(n), k === 0 ? 'fg' : 'fa', 5) + K.t(X(k), 166 - H(n), n, 's')) + K.t(X(k), 190, `a${'₁₂₃₄₅'[k]}`, 's tm');
      if (k === 2 || k === 3) h += K.f(c(3 - v.e), K.t(X(k), 150, '?', 'b tm'));
    });
    const salto = (a, b, y, rot, cls) => `<path class="xl ${cls} gr" d="M${X(a)} ${y} Q${(X(a) + X(b)) / 2} ${y - 36} ${X(b)} ${y}"/>` + K.t((X(a) + X(b)) / 2, y - 24, rot, cls.replace('l', 't'));
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), [1, 2, 3].map(k => salto(k, k + 1, 54, '?', 'la')).join(''));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), salto(1, 4, 54, '× 8', 'lg'));
    h += K.f(c((v.e - 2.4) * 2), [1, 2, 3].map(k => salto(k, k + 1, 54, '× 2', 'lg')).join(''));
    return h + K.f(c(v.e - 3), salto(1, 0, 138, '÷ 2', 'lf'));
  };
  xpLec('alg-14c', [
    ['La razón', xpMira('dibujo', 'Empecemos por la idea: en una **geométrica** se multiplica siempre por lo mismo.', { dib: geo, v: { a: 2, r: 3, n: 1, u: 0.8 }, alto: 180 }, [
      ['El primer término es 2.', {}, '$a_1 = 2 \\text{ primero}$'],
      ['Por 3 cada vez: 6, 18, 54…', { n: 4 }, '$r = 3$'],
      ['El quinto: cuatro veces por 3.', { n: 5 }, '$2 \\cdot 3^4 = 162$'],
      ['Un salto menos que el puesto, pero ahora en el exponente.', {}, '$a_n = a_1 r^{n-1}$'],
    ], '$a_n = a_1 \\cdot r^{\\,n-1}$.'),
    xpMueve('Empieza en 3. ¿Qué razón lleva al **cuarto** a 24?', 250, { a: 3, r: 1, n: 4, u: 1 }, [xpRegla('r', 1, 3, 'razón')], { r: 2 }, geo, '$3 \\cdot 2^3 = 24$.', { lee: v => `$3 \\cdot ${v.r}^3 = ${3 * v.r ** 3}$` })],
    ['Crecer, encoger y alternar', xpMira('dibujo', 'Segunda idea: la **razón** decide cómo se mueve.', { dib: (v, K) => { const P = XM.plano(K, 0, 6, -8, 8, { H: 180, gy: 4 }); return P.s + [0, 1, 2, 3, 4, 5].map(i => { const y = v.a * v.r ** i; return Math.abs(y) <= 8 ? K.c(P.X(i + 0.3), P.Y(y), 6, 'fA') + K.l(P.X(i + 0.3), P.Y(0), P.X(i + 0.3), P.Y(y), 'la') : ''; }).join(''); }, v: { a: 1, r: 1.5 }, alto: 190 }, [
      ['Razón mayor que 1: crece.', {}, '$r > 1$'],
      ['Entre 0 y 1: se encoge hacia cero.', { a: 8, r: 0.5 }, '$0 < r < 1$'],
      ['Negativa: salta de un lado a otro.', { a: 8, r: -0.75 }, '$r < 0$'],
      ['Igual a 1: no se mueve.', { a: 5, r: 1 }, '$r = 1$'],
    ], 'El tamaño de r dice si crece; su signo, si alterna.'),
    xpMueve('Mueve la razón para que, desde 8, los puntos **alternen y se encojan** a la cuarta parte.', 270, { a: 8, r: 1 }, [xpRegla('r', -1, 1, 'razón', 0.25)], { r: -0.25 }, (v, K) => { const P = XM.plano(K, 0, 6, -8, 8, { H: 180, gy: 4 }); return P.s + [0, 1, 2, 3, 4, 5].map(i => { const y = 8 * v.r ** i; return K.c(P.X(i + 0.3), P.Y(y), 6, 'fA') + K.l(P.X(i + 0.3), P.Y(0), P.X(i + 0.3), P.Y(y), 'la'); }).join(''); }, '$r = -\\tfrac14$.', { lee: v => `$r = ${v.r}$` })],
    ['Con dos términos', xpMira('dibujo', 'Tercera idea: entre dos términos se **divide** y se saca la raíz de los saltos.', { dib: vRaiz, v: { e: 0 }, alto: 200 }, [
      ['Del segundo al quinto hay tres saltos.', { e: 1 }, '$5 - 2 = 3$'],
      ['Se multiplicó por 8 en tres saltos.', { e: 2 }, '$r^3 = 8$'],
      ['Cada salto es por 2.', { e: 3 }, '$r = \\sqrt[3]{8} = 2$'],
      ['Un salto atrás, el primero.', { e: 4 }, '$a_1 = 5$'],
    ], '$r^{\\,m-k} = \\tfrac{a_m}{a_k}$.'),
    xpFila('$a_2 = 12$ y $a_4 = 108$, con razón positiva. Pon $r^2$, r y $a_1$.', ['r²', 'r', 'primero'], ['9', '3', '4'], ['96', '48', '6'], 'Divide 108 entre 12.', '$r = 3$ y $12 \\div 3 = 4$.')],
    ['Ahora sí, un problema', xpMueve('Un rumor empieza con 4 personas y cada hora se multiplica igual. A las 2 horas lo saben **36** (tercer término). ¿Por cuánto?', 250, { a: 4, r: 1, n: 3, u: 1 }, [xpRegla('r', 1, 4, 'razón')], { r: 3 }, geo, '$4 \\cdot 3^2 = 36$.', { lee: v => `$4 \\cdot ${v.r}^2 = ${4 * v.r ** 2}$` })],
  ], 'Se multiplica por la razón en cada salto.');

  // ---------------------------------------------------------------------------------------------------------- alg-14d
  const cinta = (v, K) => { let x = 20, h = '', w = 150; for (let i = 0; i < Math.round(v.n); i++) { h += K.r(x, 60, w, 50, ['fa', 'fg', 'ff', 'fo'][i % 4]) + (w > 30 ? K.t(x + w / 2, 90, `1/${2 ** (i + 1)}`, 's') : ''); x += w; w /= 2; } return h + K.r(20, 60, 300, 50, 'fn') + K.t(170, 140, v.p, 'b ta'); };
  // S y 3S corrida un puesto: al restar quedan las puntas.
  const vCorre = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 70 + k * 56;
    const ficha = (x, y, s, t) => K.r(x - 25, y - 17, 50, 34, t, 8) + K.t(x, y + 5, s);
    let h = K.t(24, 49, 'S', 'b ta') + [2, 6, 18, 54].map((n, k) => ficha(X(k), 44, n, 'fa')).join('');
    h += K.f(c(v.e - 1), K.t(24, 109, '3S', 'b tg') + [6, 18, 54, 162].map((n, k) => ficha(X(k + v.q), 104, n, 'fg') + K.ar(X(k), 64, X(k + v.q), 84, 'lm')).join(''));
    h += K.f(c(v.e - 2), [1, 2, 3].map(k => K.l(X(k) - 24, 122, X(k) + 24, 26, 'lf gr')).join('') + K.c(X(0), 44, 29, 'fn') + K.c(X(4), 104, 29, 'fn'));
    return h + K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 164, '3S − S = 162 − 2', 'b')) + K.f(c(1 - 2 * Math.abs(v.e - 4)), K.t(170, 164, '2S = 160 → S = 80', 'b to')) +
      K.f(c((v.e - 4.4) * 2), VV.chip(170, 164, 'Sₙ = a₁ (rⁿ − 1) / (r − 1)', 'fa'));
  };
  // Cada acercamiento repite el 27 % de la ventana.
  const vZoom = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), filas = [[30, '0 a 1', '27/100'], [86, 'de 0.27 a 0.28', '27/10 000'], [142, 'de 0.27 27 a 0.27 28', '27/1 000 000']];
    let h = '';
    filas.forEach(([y, rango, val], k) => {
      h += K.f(c(v.e - k + 1), K.t(20, y - 6, rango, 's tm', 'start') + K.r(20, y, 300, 22, 'fc', 4) + K.r(20, y, 81, 22, k % 2 ? 'fg' : 'fa', 4) + K.t(320, y - 6, `+ ${val}`, 's ta', 'end') +
        (k ? K.l(101, y - 34, 20, y - 18, 'lm d') + K.l(104, y - 34, 320, y - 18, 'lm d') : ''));
    });
    return K.f(c((3.6 - v.e) * 2), h) + K.f(c(v.e - 1) * c((3.6 - v.e) * 2), K.t(170, 200, 'cada vez, 100 veces más pequeño', 's tg')) +
      K.f(c((v.e - 3.4) * 2), Array.from({ length: 11 }, (_, i) => K.r(20 + i * 300 / 11, 70, 300 / 11 - 2, 40, i < 3 ? 'fa' : 'fc', 4)).join('') + K.t(170, 48, '0.27 27 27… = 27/99 = 3/11', 'b ta') + K.t(170, 140, 'tres de once partes', 's tm'));
  };
  xpLec('alg-14d', [
    ['Multiplicar y restar', xpMira('dibujo', 'Empecemos por la idea: si se multiplica por r y se resta, **casi todo se cancela**.', { dib: vCorre, v: { e: 1, q: 0 }, alto: 186 }, [
      ['Una suma geométrica de razón 3.', {}, '$S$'],
      ['Por 3, cada término se corre un puesto.', { e: 2, q: 1 }, '$3S$'],
      ['Al restar solo sobreviven los de las puntas.', { e: 3 }, '$2S = 162 - 2$'],
      ['Y de ahí se despeja.', { e: 4 }, '$S = 80$'],
      ['Con letras, la fórmula.', { e: 5 }, '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$'],
    ], '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$, si $r \\neq 1$.'),
    xpFila('$S = 2 + 8 + 32 + 128$. Pon el término que sobra al hacer 4S, la resta y S.', ['sobra', '3S', 'S'], ['512', '510', '170'], ['128', '168', '126'], 'El siguiente sería 128 por 4; menos 2.', '$510 \\div 3 = 170$.')],
    ['Infinitos y una suma finita', xpMira('dibujo', 'Segunda idea: si cada pedazo se encoge, infinitos pedazos **caben**.', { dib: cinta, v: { n: 0, p: '' }, alto: 160 }, [
      ['Una cinta de largo 1. Se pinta la mitad.', { n: 1 }, '$\\tfrac12$'],
      ['Luego la mitad de lo que falta.', { n: 2 }, '$\\tfrac12 + \\tfrac14$'],
      ['Y así. Siempre falta, pero cada vez menos.', { n: 6 }, '$\\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots$'],
      ['El total al que se acerca es 1.', { n: 8, p: '→ 1' }, '$S = 1$'],
      ['Si la razón está entre −1 y 1, hay suma.', {}, '$S = \\tfrac{a_1}{1 - r}$'],
    ], 'Si $|r| < 1$: $S = \\tfrac{a_1}{1 - r}$.'),
    xpFila('$12 + 3 + \\tfrac34 + \\cdots$ Pon r, $1 - r$ y la suma.', ['r', '1 − r', 'suma'], ['1/4', '3/4', '16'], ['4', '9', '48'], 'Cada uno es un cuarto del anterior.', '$12 \\div \\tfrac34 = 16$.')],
    ['Decimales periódicos', xpMira('dibujo', 'Tercera idea: un decimal periódico es una **suma infinita**.', { dib: vZoom, v: { e: 0 }, alto: 212 }, [
      ['Cero punto 27 que se repite.', { e: 1 }, '$0.\\overline{27}$'],
      ['Es 27 centésimas, más 27 diezmilésimas…', { e: 2 }, '$\\tfrac{27}{100} + \\tfrac{27}{10\\,000} + \\cdots$'],
      ['Geométrica de razón un centésimo.', { e: 3 }, '$r = \\tfrac{1}{100}$'],
      ['La suma es 27 sobre 99.', { e: 4 }, '$\\tfrac{27}{99} = \\tfrac{3}{11}$'],
    ], 'El período sobre tantos nueves como cifras.'),
    xpFila('Pon cada fracción simplificada.', ['0.555…', '0.3636…'], ['5/9', '4/11'], ['55/100', '36/90', '5/10'], 'Cinco novenos y treinta y seis noventa y nueveavos.', '$\\tfrac59$ y $\\tfrac{36}{99} = \\tfrac{4}{11}$.')],
    ['Ahora sí, un problema', xpFila('Un péndulo recorre 20 cm y cada vez el 80 % del anterior. Pon $1 - r$ y el recorrido total (cm).', ['1 − r', 'total'], ['0.2', '100'], ['0.8', '25', '36'], 'La razón es 0.8.', '$20 \\div 0.2 = 100$ cm.')],
  ], 'Multiplicar y restar cancela; con $|r| < 1$ hay suma infinita.');

  // ---------------------------------------------------------------------------------------------------------- alg-15
  // Sigma: una barra por cada k y al final se apilan.
  const vSigma = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 6, base = 186, val = [2, 5, 8, 11], j = v.j > 0.5 ? 'j' : 'k';
    let h = K.t(46, 120, 'Σ', 'B ta') + K.t(46, 88, '4', 's tg') + K.t(46, 142, `${j} = 1`, 's tg') + K.t(46, 170, `3${j} − 1`, '');
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.ar(98, 74, 62, 84, 'lg') + K.t(102, 74, 'hasta aquí', 's tg', 'start') + K.ar(110, 152, 76, 140, 'lg') + K.t(114, 160, 'desde aquí', 's tg', 'start'));
    let acum = 0;
    val.forEach((n, i) => {
      const op = c(v.n - i), x = K.lerp(114 + i * 48, 292, v.s), y = K.lerp(base - n * U, base - (acum + n) * U, v.s);
      h += K.f(op, K.r(x, y, 36, n * U - 1, i % 2 ? 'fg' : 'fa', 4) + (v.s < 0.5 ? K.t(x + 18, y - 6, n, '') + K.t(x + 18, base + 16, `${j}=${i + 1}`, 's tm') : ''));
      acum += n;
    });
    return h + K.f(c(v.s * 2 - 1), VV.num(196, 120, 26, '', 'ta') + K.t(196, 142, '2 + 5 + 8 + 11', 's tm'));
  };
  // Cada término es 2k y 5: se separan las dos familias.
  const vParte = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 4.6, base = 150;
    let h = '';
    for (let k = 1; k <= 10; k++) {
      const x = 18 + (k - 1) * 31, a = 2 * k * U;
      h += K.r(x, base - a, 24, a - 1, 'fa', 3) + K.r(x, K.lerp(base - a - 5 * U, base + 14, v.q), 24, 5 * U - 1, 'fg', 3) + K.t(x + 12, base + (v.q > 0.5 ? 52 : 16), k, 's tm');
    }
    h = K.f(c((3.6 - v.e) * 2), h);
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(18, 22, v.q > 0.5 ? '2 · Σk  +  Σ5' : 'Σ (2k + 5)', 'b ta', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(18, 22, '2 · 55 = 110', 'b ta', 'start') + K.t(18, 46, '10 · 5 = 50', 'b tg', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(18, 30, '110 + 50 = 160', 'B', 'start'));
    return h + K.f(c((v.e - 3.4) * 2), K.r(40, 60, 30, 30, 'fa', 2) + K.r(80, 60, 60, 60, 'fa', 2) + K.t(90, 144, '1·1 + 2·2 = 5', '') + K.r(200, 36, 90, 90, 'fg', 2) + K.l(230, 36, 230, 126, 'lm') + K.l(200, 66, 290, 66, 'lm') +
      K.t(245, 144, '(1+2)(1+2) = 9', '') + K.t(170, 186, 'un producto no se parte', 'b tf'));
  };
  // Los pedazos se encadenan y solo quedan las puntas; Π multiplica.
  const vCancela = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = t => 20 + 300 * t, A = c((2.6 - v.e) * 2);
    let h = K.l(X(0), 100, X(1), 100, 'lm') + K.t(X(0), 124, '0', 's tm') + K.t(X(1), 124, '1', 's');
    [[0.5, 1, 'fa', '1 − ½'], [1 / 3, 0.5, 'fg', '½ − ⅓'], [0.25, 1 / 3, 'ff', '']].forEach(([a, b, t, rot], i) => {
      h += K.f(c(v.n - i), K.r(X(a), 88, X(b) - X(a), 24, t, 3) + (rot ? K.t(X((a + b) / 2), 72, rot, 's') : ''));
    });
    h += K.f(c(v.n - 2), K.t(X(0.29), 54, '⅓ − ¼', 's tf'));
    h += K.t(X(0.5), 128, '½', 's tm') + K.t(X(1 / 3) + 4, 128, '⅓', 's tm') + K.t(X(0.25) - 6, 128, '¼', 's');
    h += K.f(c(v.e - 1), K.c(X(1), 100, 8, 'fA') + K.c(X(0.25), 100, 8, 'fG') + K.t(170, 164, 'quedan las puntas: 1 − ¼', 'b ta'));
    h = K.f(A, h);
    let cad = '';
    [1, 1, 2, 6, 24, 120].forEach((n, i) => {
      const x = 26 + i * 57.6;
      cad += VV.nodo(x, 90, 21, n, i ? 'fa' : v.e > 3.5 ? 'fg' : 'fc') + (i ? VV.flecha(x - 34, 90, x - 24, 90, 'lm') + K.t(x - 29, 62, `×${i}`, 's tg') : '');
    });
    h += K.f(c((v.e - 2.4) * 2), cad + K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 160, '∏ de 1 a 5 = 5! = 120', 'b ta')));
    return h + K.f(c((v.e - 3.4) * 2), K.t(26, 130, '0!', 'tg') + K.t(170, 160, 'sin factores queda 1: 0! = 1', 'b tg'));
  };
  xpLec('alg-15', [
    ['Sumar con instrucciones', xpMira('dibujo', 'Empecemos por la idea: **sigma** es una orden de sumar.', { dib: vSigma, v: { e: 0, n: 0, s: 0, j: 0 }, alto: 210 }, [
      ['Abajo dice dónde empieza k; arriba, dónde acaba.', { e: 1 }, '$\\sum_{k=1}^{4}(3k - 1)$'],
      ['k vale 1: el término es 2.', { n: 1, e: 2 }, '$3 \\cdot 1 - 1 = 2$'],
      ['k vale 2, 3 y 4: 5, 8 y 11.', { n: 4 }, '$5, 8, 11$'],
      ['Al final se suman todos.', { s: 1 }, '$2 + 5 + 8 + 11 = 26$'],
      ['La letra k no importa: puede ser cualquiera.', { j: 1 }, '$\\sum_{j=1}^{4}(3j - 1)$'],
    ], 'Sigma: pon cada k en la receta y suma.'),
    xpFila('$\\sum_{k=2}^{4} k^2$: pon los términos y la suma.', ['k = 2', 'k = 3', 'k = 4', 'suma'], ['4', '9', '16', '29'], ['30', '6', '8'], 'Empieza en 2, no en 1.', '$4 + 9 + 16 = 29$.')],
    ['Partir y sacar', xpMira('dibujo', 'Segunda idea: la suma se **parte** y el número sale.', { dib: vParte, v: { e: 0, q: 0 }, alto: 208 }, [
      ['Diez términos, cada uno con un 2k y un 5.', { e: 0.01 }, '$\\sum_{k=1}^{10}(2k + 5)$'],
      ['Se agrupan: el 2 sale y los cincos se suman aparte.', { e: 1, q: 1 }, '$2\\sum k + \\sum 5$'],
      ['La suma de 1 a 10 es 55; diez cincos, 50.', { e: 2 }, '$\\sum_{k=1}^{n} k = \\tfrac{n(n+1)}{2}$'],
      ['En total son 160.', { e: 3 }, '$110 + 50$'],
      ['Un producto no se parte: solo sumas.', { e: 4 }, '$\\sum ab \\neq \\sum a \\sum b$'],
    ], '$\\sum (ca_k + d) = c\\sum a_k + nd$.'),
    xpFila('$\\sum_{k=1}^{8}(3k + 2)$: pon $\\sum k$, la suma de los 2 y el total.', ['Σ k', 'los 2', 'total'], ['36', '16', '124'], ['52', '2', '110'], 'De 1 a 8; ocho veces 2; y tres por la primera.', '$3 \\cdot 36 + 16 = 124$.')],
    ['Telescopios y productos', xpMira('dibujo', 'Tercera idea: a veces los de en medio **se cancelan**; y con Π se multiplica.', { dib: vCancela, v: { e: 0, n: 0 }, alto: 188 }, [
      ['Cada pedazo quita lo que el siguiente pone.', { n: 3 }, '$\\sum (\\tfrac1k - \\tfrac{1}{k+1})$'],
      ['Sobreviven el primero y el último.', { e: 2 }, '$1 - \\tfrac14$'],
      ['La letra pi mayúscula manda a multiplicar.', { e: 3 }, '$\\prod_{k=1}^{5} k = 5!$'],
      ['El factorial de 0 es 1, por acuerdo.', { e: 4 }, '$0! = 1$'],
    ], 'Telescópica: quedan las puntas. $\\prod$ multiplica.'),
    xpFila('$\\sum_{k=1}^{9}(\\tfrac1k - \\tfrac{1}{k+1})$: pon el primero, lo que se resta al final y la suma.', ['queda', 'se resta', 'suma'], ['1', '1/10', '9/10'], ['1/9', '8/9', '0'], 'El último término lleva 1/(9 + 1).', '$1 - \\tfrac{1}{10}$.')],
    ['Ahora sí, un problema', xpFila('Un taller paga 4k + 1 miles el día k, durante 6 días. Pon $\\sum k$, la suma de los 1 y el pago total.', ['Σ k', 'los 1', 'total'], ['21', '6', '90'], ['25', '85', '24'], 'De 1 a 6 la suma es 21.', '$4 \\cdot 21 + 6 = 90$.')],
  ], 'Sigma ordena sumar: se parte, se saca el número y a veces se cancela.');
}
;
//#archivo js/explora-lectura.js
// Explora · escena «hoja» para las lecciones de comprensión lectora (spec 2026-11-24-lectura-explora): el texto es la escena.
//   { cab: [título, autor, fuente, fecha], paras: [[trozos…]…], tapa, unidos }   trozos: 't','a','f','d' los bordes; 0, 1, 2… el texto
//   piezas: [pieza | null por párrafo] dibuja ese párrafo (discontinuo-kit.js): la pieza entera es su único trozo y `paras` la describe.
//   figura: pieza (o lista) que se mira encima de los párrafos; no se toca.
// En las explicaciones cada momento cambia la hoja (y lo demás se queda como estaba):
//   luz [trozos] (solo ese momento) · tacha [trozos] · nota { párrafo: rótulo } · tapa true | false · sello { trozo: rótulo }
// En la práctica: modo 'toca' (subrayar los que cumplen; meta [trozos]), 'tacha' (igual, pero se quitan) o 'margen'
// (arrastrar o tocar rótulos al margen de cada párrafo; rotulos, meta [rótulo por párrafo]). Va después de explora-escenas.js.
XP.hoja = {
  ini: p => (p.modo === 'margen' ? { n: p.paras.map(() => -1) } : { m: [] }),
  ok(s, p) {
    if (p.modo === 'margen') return s.n.join() === p.meta.join();
    return [...s.m].map(String).sort().join() === p.meta.map(String).sort().join();
  },
  sol: p => (p.modo === 'margen' ? { n: [...p.meta] } : { m: p.meta.map(String) }),
  lee: () => '',
  dice(s, p) {
    if (p.modo === 'margen') { const f = s.n.filter(x => x < 0).length; return f === s.n.length ? 'Arrastra cada rótulo a su párrafo, o tócalo y luego toca el párrafo.' : f ? `${f === 1 ? 'Falta un párrafo' : `Faltan ${f} párrafos`}.` : XP.hoja.ok(s, p) ? 'Cada uno con su rótulo.' : 'Todos con rótulo: mira si cada uno corresponde.'; }
    const n = s.m.length, v = p.modo === 'tacha' ? ['Toca lo que sobra para tacharlo.', 'tachada', 'tachadas'] : ['Toca un trozo para subrayarlo; otro toque lo suelta.', 'subrayada', 'subrayadas'];
    return !n ? v[0] : `${n} de ${p.meta.length} ${n === 1 ? 'marca' : 'marcas'}.`;
  },
};

XPD.hoja = (stage, p, s, api) => {
  const mira = !!p.momentos, toca = !mira && p.modo !== 'margen';
  let k = 0, v = { luz: [], tacha: [], nota: {}, sello: {}, tapa: !!p.tapa }, sel = null, timer = 0, dedo = null, tecla = null;
  const tr = (id, t, cls = '') => `<span class="hj-t ${cls}" data-k="${id}"${toca && !p.quietos?.includes(id) ? ' role="button" tabindex="0"' : ''}>${HOJA.fmt(t)}</span>`;
  const cab = p.cab ? `<header class="hj-cab"><h4>${tr('t', p.cab[0])}</h4><p>${['a', 'f', 'd'].map((id, i) => tr(id, p.cab[i + 1])).join('<i>·</i>')}</p></header>` : '';
  const figura = p.figura ? `<div class="hj-fig">${[].concat(p.figura).map(z => DIB.pieza(z)).join('')}</div>` : '';
  const dibujada = (z, l) => { const id = k++; return `<div class="hj-t dib-t" data-k="${id}" ${toca && !p.quietos?.includes(id) ? 'role="button" tabindex="0"' : 'role="img"'} aria-label="${HOJA.esc(l.join(' ').replace(/\*\*/g, ''))}">${DIB.pieza(z, null, { alt: false })}</div>`; };
  const parrafo = (l, i) => { const z = p.piezas?.[i]; return `<div class="hj-p${z ? ' hj-dib' : ''}" data-p="${i}"><b class="hj-n">${p.letras?.[i] || i + 1}</b><span class="hj-marg"></span>${z ? dibujada(z, l) : `<p>${l.map(t => tr(k++, t)).join(p.unidos ? '' : ' ')}</p>`}</div>`; };
  stage.innerHTML = `<div class="hj hj-mira ${toca ? `hj-toca hj-${p.modo === 'tacha' ? 'tacha' : 'subraya'}` : ''}"><article class="hj-hoja${p.piezas || p.figura ? ' dibujada' : ''}">${cab}${figura}${p.paras.map(parrafo).join('')}</article>${p.modo === 'margen' ? '<div class="hj-band"></div>' : ''}</div>`;
  const root = stage.firstChild, T = id => root.querySelector(`.hj-t[data-k="${id}"]`), P = i => root.querySelector(`.hj-p[data-p="${i}"]`);
  const chip = (i, en) => `<button type="button" class="hj-f${sel === i ? ' hj-sel' : ''}" data-r="${i}" data-en="${en}">${HOJA.esc(p.rotulos[i])}</button>`;

  function pintaMira() {
    root.querySelectorAll('.hj-t').forEach(t => {
      const id = t.dataset.k, en = l => l.map(String).includes(id);
      t.classList.toggle('on', en(v.luz)); t.classList.toggle('tachado', en(v.tacha));
      t.dataset.sello = v.sello[id] || ''; t.classList.toggle('con-sello', !!v.sello[id]);
    });
    root.classList.toggle('foco', v.luz.length > 0);
    root.classList.toggle('tapada', v.tapa);
    p.paras.forEach((_, i) => { const m = P(i).querySelector('.hj-marg'), t = v.nota[i] || ''; if (m.textContent !== t) m.innerHTML = t ? `<em class="hj-nota">${HOJA.esc(t)}</em>` : ''; });
  }
  function pinta() {
    if (mira) return pintaMira();
    if (toca) return root.querySelectorAll('.hj-t').forEach(t => { const on = s.m.includes(t.dataset.k); t.classList.toggle('on', on); if (t.getAttribute('role')) t.setAttribute('aria-pressed', on); });
    root.querySelector('.hj-band').innerHTML = p.rotulos.map((_, i) => (s.n.includes(i) ? '' : chip(i, -1))).join('');
    p.paras.forEach((_, i) => { P(i).querySelector('.hj-marg').innerHTML = s.n[i] >= 0 ? chip(s.n[i], i) : '<em class="hj-hueco">?</em>'; });
    root.querySelectorAll('[data-r]').forEach(b => { b.onkeydown = tecla; });
    root.classList.toggle('hj-lleva', sel != null);
  }
  // Al completar las marcas sin cumplir, se avisa (sin decir cuál).
  const fin = lleno => { XS.pop(); xpTick(); api.nota(''); api.set(s); pinta(); if (lleno && !XP.hoja.ok(s, p)) { XS.nope(); api.nota(p.pista || 'Casi: algo no cumple. Vuelve a leer y cambia una marca.'); } };
  if (toca) {
    const pon = t => {
      const id = t.dataset.k, l = s.m.includes(id) ? s.m.filter(x => x !== id) : s.m.length >= p.meta.length ? [...s.m.slice(1), id] : [...s.m, id];
      s = { m: l }; fin(l.length === p.meta.length);
    };
    const cual = e => e.target.closest?.('.hj-t[role=button]');
    root.onclick = e => { const t = cual(e); if (t) pon(t); };
    root.querySelectorAll('.hj-t[role=button]').forEach(t => { t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pon(t); } }; });
  }
  if (p.modo === 'margen' && !mira) {
    const pon = (r, i) => {
      const n = s.n.map(x => (x === r ? -1 : x)), de = s.n.indexOf(r);
      if (i >= 0) { if (n[i] >= 0 && de >= 0) n[de] = n[i]; n[i] = r; }
      sel = null; s = { n }; fin(n.every(x => x >= 0));
    };
    // Un toque elige el rótulo y otro en el párrafo lo pone; arrastrar hace lo mismo.
    root.onpointerdown = e => { const b = e.target.closest('[data-r]'); if (!b || dedo) return; dedo = { id: e.pointerId, r: +b.dataset.r, en: +b.dataset.en, b, x: e.clientX, y: e.clientY, g: null }; };
    const mueve = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      if (!dedo.g) {
        if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 7) return;
        const r = dedo.b.getBoundingClientRect();
        dedo.g = dedo.b.cloneNode(true); dedo.g.classList.add('exq-ghost'); Object.assign(dedo.g.style, { width: `${r.width / zk()}px`, left: `${r.left / zk()}px`, top: `${r.top / zk()}px` });
        dedo.ox = e.clientX - r.left; dedo.oy = e.clientY - r.top; document.body.appendChild(dedo.g); dedo.b.classList.add('lift');
      }
      e.preventDefault();
      dedo.g.style.left = `${(e.clientX - dedo.ox) / zk()}px`; dedo.g.style.top = `${(e.clientY - dedo.oy) / zk()}px`;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      root.querySelectorAll('.over').forEach(o => o !== q && o.classList.remove('over'));
      if (q && root.contains(q)) q.classList.add('over');
      const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
      if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
    };
    const deja = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      const d = dedo; dedo = null; d.g?.remove(); d.b.classList.remove('lift');
      root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
      if (e.type === 'pointercancel') return;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      if (d.g) { if (q && root.contains(q)) pon(d.r, +q.dataset.p); else if (d.en >= 0) pon(d.r, -1); return; }
      if (sel != null && d.en >= 0 && sel !== d.r) return pon(sel, d.en);
      sel = sel === d.r ? null : d.r; XS.tick(2); pinta();
    };
    root.onclick = e => { const q = e.target.closest('.hj-p'); if (q && sel != null && !e.target.closest('[data-r]')) pon(sel, +q.dataset.p); };
    tecla = e => {   // la explicación solo deja pasar las teclas al manejador del propio botón
      const b = e.currentTarget; if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); const r = +b.dataset.r, en = +b.dataset.en;   // con teclado: de la bandeja al primer párrafo libre, y de vuelta
      pon(r, en >= 0 ? -1 : Math.max(0, s.n.indexOf(-1)));
      (root.querySelector('.hj-band [data-r]') || root.querySelector('[data-r]'))?.focus({ preventScroll: true });
    };
    window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
    timer = () => { window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); dedo?.g?.remove(); };
  }
  pinta();
  const aplica = m => {
    v = { luz: m.luz || [], tacha: [...v.tacha, ...(m.tacha || [])], nota: { ...v.nota, ...m.nota }, sello: { ...v.sello, ...m.sello }, tapa: m.tapa ?? v.tapa };
    if (m.limpia) v = { ...v, tacha: m.tacha || [], nota: m.nota || {}, sello: m.sello || {} };
  };
  let t = 0;
  return Object.assign(() => { clearTimeout(t); if (typeof timer === 'function') timer(); }, {
    anima(m, done) {
      aplica(m); pinta();
      if (m.tacha) XS.tick(-6); else if (m.luz || m.nota || m.sello) XS.pop();
      const q = m.luz?.length ? T(m.luz[0]) : m.nota ? P(Object.keys(m.nota)[0]) : null, st = root.closest('.xp-step');
      // En pantallas pequeñas la hoja puede ser más alta que el paso: lo que se nombra queda a la vista.
      if (q && st && st.scrollHeight > st.clientHeight + 4) { const a = q.getBoundingClientRect(), b = st.getBoundingClientRect(); if (a.bottom > b.bottom - 10 || a.top < b.top + 10) st.scrollBy({ top: (a.top - b.top - b.height * 0.45) / zk(), behavior: xpStill() ? 'auto' : 'smooth' }); }
      t = setTimeout(done, xpStill() ? 0 : 750);
      return () => clearTimeout(t);
    },
    salta(l) { l.forEach(aplica); v.luz = []; pinta(); },
  });
};
;
//#archivo js/explora-voces.js
// GENERADO por tools/subir-voz.js: no editar a mano. Lecciones narradas → su lista de audios en Bunny (EXPLORA_VOZ).
const EXPLORA_VOCES = {
  "icf-ma-base-1": "voz-4cfaec6adebd.json",
  "icf-ma-base-2": "voz-af56e86d3cb8.json",
  "icf-ma-base-3": "voz-ae2545a52dd4.json",
  "icf-ma-cuentas-1": "voz-8bf5c99ec0e8.json",
  "icf-ma-cuentas-2": "voz-36b0c5eaa005.json",
  "icf-ma-cuentas-3": "voz-fc2b83fb154e.json",
  "icf-ma-datos-1": "voz-731e1dfbbf53.json",
  "icf-ma-datos-2": "voz-bcff10db21d7.json",
  "icf-ma-datos-3": "voz-a5a8fb7e3bc1.json",
  "pu-cm-1": "voz-05c26a14b48f.json",
  "pu-cm-2": "voz-d32f237d2c4f.json",
  "pu-cm-3": "voz-a5cfb42918fa.json",
  "pu-cm-4": "voz-cd3065d83bd1.json"
};
;
//#archivo js/explora-pu-cm-2.js
// Preuniversitario · pu-cm-2 «Fracciones»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva; escena «barras»
// en js/explora-numeros.js). Cada capítulo abre explicando, sigue «tu turno» y el problema va al final. Los ejemplos no son los
// de los ejercicios de la lección (tabla de quintos, 6/9, entre 1/2 y 3/5, 11/12, 7/8 − 1/2, 1/3 de 3/4, 3/5 = 21, 1/4 + 2/3…).
EXPLORA['pu-cm-2'] = {
  caps: ['Partes iguales', 'Fracciones equivalentes', 'Comparar y sumar', 'La fracción de una cantidad', 'Ahora sí, un problema'],
  pasos: [
    // ---- Partes iguales ----
    { cap: 0, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Mira esta barra: con ella vas a descubrir **qué es una fracción**.',
      momentos: [
        { barras: [{ n: 0, d: 1 }], dice: 'Está entera, todavía sin cortar. Una fracción aparece cuando la partimos en pedazos iguales.' },
        { barras: [{ n: 0, d: 8 }], dice: 'Aquí la cortamos en 8. Ese número se escribe abajo y se llama **denominador**.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Si tomamos 3 pedazos, el 3 va arriba: es el **numerador**. Tenemos tres octavos.' },
        { barras: [{ n: 8, d: 8 }], cuenta: '$\\tfrac88 = 1$', dice: '¿Y si los tomamos todos? Volvemos a la barra completa: ocho octavos son 1.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Eso sí, los pedazos deben ser iguales; con uno más grande, no sabríamos cuánto es tres octavos.' },
      ],
      idea: 'El denominador dice en cuántas partes **iguales** se corta; el numerador, cuántas se toman.' },
    { cap: 0, tipo: 'barras', meta: [4, 7], d: 7,
      texto: '**Tu turno.** Esta barra viene cortada en séptimos. Arrastra sobre ella hasta tomar cuatro.',
      idea: 'Cuatro de siete partes iguales: $\\tfrac47$.' },

    // ---- Fracciones equivalentes ----
    { cap: 1, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Dos fracciones pueden verse muy distintas y valer **la misma cantidad**. Fíjate.',
      momentos: [
        { barras: [{ n: 1, d: 2, label: '1/2' }], cuenta: '$\\tfrac12$', dice: 'Aquí tenemos media barra, o sea, un medio.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }], cuenta: '$\\tfrac12 = \\tfrac24$',
          dice: 'Cortamos cada mitad en dos. Ahora son dos cuartos, pero ¡mide exactamente lo mismo!' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }], cuenta: '$\\tfrac12 = \\tfrac24 = \\tfrac48$',
          dice: 'Otro corte más y quedan cuatro octavos. Multiplicar arriba y abajo por lo mismo no cambia el valor.' },
        { barras: [{ n: 10, d: 12, label: '10/12' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac{10}{12} = \\tfrac56$',
          dice: 'Simplificar es devolverse: si dividimos arriba y abajo entre 2, diez doceavos se vuelven cinco sextos.' },
      ],
      idea: 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción **equivalente**: la misma cantidad.' },
    { cap: 1, tipo: 'barras', meta: [1, 3], d: 3, cortar: true, dpide: 12,
      texto: '**Tu turno.** ¿Cómo se vería un tercio en una barra de 12 pedazos? Córtala con la regla de abajo y llénala.',
      idea: 'Un tercio son cuatro doceavos: $\\tfrac13 = \\tfrac{4}{12}$.' },

    // ---- Comparar y sumar ----
    { cap: 2, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Para comparar o sumar fracciones hay un truco: usar **partes del mismo tamaño**.',
      momentos: [
        { barras: [{ n: 5, d: 6, label: '5/6' }, { n: 4, d: 5, label: '4/5' }], dice: '¿Cuál es mayor, 5/6 o 4/5? A simple vista cuesta decidir, porque los pedazos no miden igual.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 = \\tfrac{25}{30} \\quad \\tfrac45 = \\tfrac{24}{30}$',
          dice: 'Cortemos las dos barras en treinta partes iguales. Ahora basta con contar: 25 contra 24.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 > \\tfrac45$',
          dice: 'Gana 5/6, por muy poquito. Un atajo es multiplicar en cruz: 5 por 5 da 25, y 4 por 6 da 24.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 1, d: 3, label: '1/3' }], cuenta: '$\\tfrac12 + \\tfrac13$',
          dice: 'Con la suma ocurre igual: un medio y un tercio no se pueden juntar así, porque son pedazos distintos.' },
        { barras: [{ n: 3, d: 6, label: '3/6' }, { n: 2, d: 6, label: '2/6' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac36 + \\tfrac26 = \\tfrac56$',
          dice: 'En sextos sale fácil: tres más dos, cinco sextos. Sumar arriba y abajo daría 2/5, y eso está mal.' },
      ],
      idea: 'Para comparar o sumar, primero partes del mismo tamaño (el mismo denominador); luego se cuentan.' },
    { cap: 2, tipo: 'barras', meta: [7, 10], d: 2, cortar: true,
      texto: '**Tu turno.** Suma un medio y un quinto. Busca un corte en el que quepan los dos y llena el resultado.',
      idea: 'En décimos: $\\tfrac12 + \\tfrac15 = \\tfrac{5}{10} + \\tfrac{2}{10} = \\tfrac{7}{10}$.' },

    // ---- La fracción de una cantidad ----
    { cap: 3, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Ahora la barra va a valer algo. Así se calcula **la fracción de una cantidad**.',
      momentos: [
        { barras: [{ n: 0, d: 1, total: 20 }], dice: 'Imagina que son 20 dulces y quieres tres cuartos. ¿Cuántos te tocan?' },
        { barras: [{ n: 0, d: 4, total: 20 }], cuenta: '$20 \\div 4 = 5$', dice: 'Los repartimos en 4 grupos iguales: quedan 5 en cada uno.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\text{ de } 20 = 3 \\cdot 5 = 15$',
          dice: 'Tomas 3 grupos: son 15 dulces. Dividimos entre el de abajo y multiplicamos por el de arriba.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\cdot 20 = \\tfrac{60}{4} = 15$',
          dice: 'Si prefieres, multiplica primero y divide después: llegas al mismo resultado.' },
      ],
      idea: 'La fracción de una cantidad: se divide entre el denominador y se multiplica por el numerador.' },
    { cap: 3, tipo: 'barras', meta: [5, 6], d: 6, total: 42,
      texto: '**Tu turno.** En un viaje de 42 km ya recorriste cinco sextos. Marca esa parte y descubre cuántos kilómetros llevas.',
      idea: 'Cada sexto son 7 km: $\\tfrac56 \\text{ de } 42 = 35$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'barras', meta: [2, 3], d: 1, cortar: true, total: 24,
      texto: 'Ana se lleva dos tercios de una cinta de 24 m. Corta la cinta y toma su parte: ¿cuántos metros le tocan?',
      idea: 'Cada tercio son 8 m: Ana se lleva $\\tfrac23 \\text{ de } 24 = 16$ m.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-2', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Partes iguales, fracciones equivalentes, comparar y sumar con el mismo denominador, y la fracción de una cantidad.' },
  ],
};
;
//#archivo js/explora-pu-cm-3.js
// Preuniversitario · pu-cm-3 «Decimales y porcentajes»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva;
// escena «cien» en js/explora-numeros.js). Los ejemplos no son los de los ejercicios de la lección (2/5, 0.625, 5/6, 21 de 60,
// 75 % de 16, 15 % de 40, 25 % de 120, 3/5, el 80 % y el 45 % de una elección, el tanque con 14 litros…).
EXPLORA['pu-cm-3'] = {
  caps: ['De cada 100', 'Fracción, decimal y porcentaje', 'El porcentaje de una cantidad', 'Subir y bajar', 'Ahora sí, un problema'],
  pasos: [
    // ---- De cada 100 ----
    { cap: 0, tipo: 'muestra', escena: 'cien', en: {},
      texto: '¿Qué significa **por ciento**? Significa «de cada 100», y aquí lo vas a ver.',
      momentos: [
        { k: 0, dice: 'Esta cuadrícula tiene 100 casillas y todas juntas forman el total.' },
        { k: 30, cuenta: '$30\\,\\%$', dice: 'Si pintamos 30, tenemos el 30 por ciento. Así de simple.' },
        { k: 100, cuenta: '$100\\,\\% = 1$', dice: 'Cuando se pintan todas llegamos al 100 %, que es el total completo.' },
        { k: 50, cuenta: '$50\\,\\% = \\tfrac12$', dice: 'Y con 50 casillas pintadas queda justo la mitad: el 50 %.' },
      ],
      idea: 'Por ciento es «de cada 100»: el $100\\,\\%$ es el total.' },
    { cap: 0, tipo: 'cien', meta: 45,
      texto: '**Tu turno.** Ahora pinta el 45 %, arrastrando sobre la cuadrícula.',
      idea: '45 de cada 100 casillas: $45\\,\\%$.' },

    // ---- Fracción, decimal y porcentaje ----
    { cap: 1, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Lo curioso es que una misma cantidad se puede escribir de **tres formas**.',
      momentos: [
        { k: 20, cuenta: '$\\tfrac15 = \\tfrac{20}{100} = 20\\,\\%$', dice: 'Un quinto de la cuadrícula ocupa 20 casillas, o sea, el 20 %.' },
        { k: 20, cuenta: '$20\\,\\% = 0.20$', dice: 'También son 20 centésimas. Con decimales se escribe 0.20, que es lo mismo que 0.2.' },
        { k: 36, cuenta: '$\\tfrac{9}{25} = \\tfrac{36}{100} = 36\\,\\%$', dice: '¿Y si son 9 de cada 25? Multiplicamos los dos números por 4 y quedan 36 de cada 100: el 36 %.' },
        { k: 36, cuenta: '$9 \\div 25 = 0.36$', dice: 'Dividir también sirve: 9 entre 25 da 0.36. Corremos el punto dos lugares y sale 36 %.' },
      ],
      idea: 'Fracción, decimal y porcentaje son tres formas de lo mismo: $\\tfrac15 = 0.2 = 20\\,\\%$.' },
    { cap: 1, tipo: 'cien', meta: 65,
      texto: '**Tu turno.** Intenta pintar 13 de cada 20 casillas de la cuadrícula. ¿Qué porcentaje es?',
      idea: '$\\tfrac{13}{20} = \\tfrac{65}{100} = 65\\,\\%$.' },

    // ---- El porcentaje de una cantidad ----
    { cap: 2, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Veamos cómo sacar **el porcentaje de una cantidad**. Digamos que la cuadrícula vale 50 000 pesos.',
      momentos: [
        { k: 100, cuenta: '$50\\,000 \\div 100 = 500$', dice: 'Repartimos ese dinero entre las 100 casillas, y a cada una le tocan 500 pesos.' },
        { k: 10, cuenta: '$10\\,\\% \\text{ de } 50\\,000 = 5\\,000$', dice: 'Para el 10 % tomamos 10 casillas: 5 000 pesos. Es la décima parte del total.' },
        { k: 15, cuenta: '$15\\,\\% = 5\\,000 + 2\\,500 = 7\\,500$', dice: 'Con eso armamos el 15 %: al 10 % le sumamos su mitad, el 5 %. Son 7 500 pesos.' },
        { k: 15, cuenta: '$0.15 \\cdot 50\\,000 = 7\\,500$', dice: 'Hay un camino directo: escribir el porcentaje como decimal y multiplicarlo por la cantidad.' },
        { k: 25, cuenta: '$12 \\div 48 = 0.25 = 25\\,\\%$', dice: 'Al revés también funciona. ¿Qué porcentaje es 12 de 48? Dividimos 12 entre 48: da 0.25, el 25 %.' },
      ],
      idea: 'El porcentaje de una cantidad: el porcentaje en decimal por la cantidad. El $10\\,\\%$ corre el punto.' },
    { cap: 2, tipo: 'cien', meta: 30, total: 240,
      texto: '**Tu turno.** Esta vez la cuadrícula vale 240. Pinta el 30 % y mira cuánto es.',
      idea: '$0.30 \\cdot 240 = 72$.' },

    // ---- Subir y bajar ----
    { cap: 3, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Los precios suben y bajan todo el tiempo. Vas a ver que **subir y bajar** un porcentaje es multiplicar.',
      momentos: [
        { k: 100, dice: 'Unos tenis cuestan 200 000 pesos y les hacen un descuento del 20 %.' },
        { k: 100, quita: 20, cuenta: '$200\\,000 \\cdot 0.8 = 160\\,000$', dice: 'Quitamos 20 casillas y queda el 80 %. Por eso, bajar un 20 % es multiplicar por 0.8.' },
        { k: 80, cuenta: '$\\times 1.1$', dice: 'Después, el precio sube un 10 %. Ojo: ese 10 % sale del precio rebajado, no del original.' },
        { k: 88, cuenta: '$0.8 \\cdot 1.1 = 0.88$', dice: 'El 10 % de 80 son 8 casillas, y quedamos en 88 %. ¡No es lo mismo que bajar 10!' },
        { k: 80, cuenta: '$160\\,000 \\div 0.8 = 200\\,000$', dice: '¿Cómo volver al precio original? Si 160 000 es el 80 %, dividimos entre 0.8.' },
        { k: 100, cuenta: '$80 \\cdot 1.25 = 100$', dice: 'Y para volver de 80 a 100 se suben 20, la cuarta parte de 80: un 25 %, ¡no un 20 %!' },
      ],
      idea: 'Bajar un porcentaje es multiplicar por menos de 1; subir, por más de 1. Los cambios seguidos se multiplican.' },
    { cap: 3, tipo: 'cien', meta: 60, k: 100,
      texto: '**Tu turno.** Una batería llena pierde el 40 % de su carga. Deja pintado solo lo que queda.',
      idea: 'Perder el $40\\,\\%$ deja el $60\\,\\%$: se multiplica por $0.6$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'cien', meta: 55, total: 600,
      texto: 'De 600 hinchas en el estadio, el 55 % llevaba la camiseta local. La cuadrícula representa a los 600: pinta ese porcentaje. ¿Cuántos son?',
      idea: 'Cada casilla son 6 hinchas: $0.55 \\cdot 600 = 330$.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-3', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'De cada 100, las tres formas de escribirlo, el porcentaje de una cantidad y subir o bajar multiplicando.' },
  ],
};
;
//#archivo js/explora-pu-cm-4.js
// Preuniversitario · pu-cm-4 «Potencias, raíces y estimación»: explicación interactiva (spec
// 2026-11-23-explora-leccion-interactiva; escena «potencia» en js/explora-numeros.js). Los ejemplos no son los de los
// ejercicios de la lección (81 por reenvíos, la torre del 2 con 2⁶, 3⁵/3³, 0.36 m², 20, √30, 25 y −27, 2⁹·5⁶, 3⁴·3²/(3²)³, 90 cm²…).
EXPLORA['pu-cm-4'] = {
  caps: ['Multiplicar repetido', 'Al cuadrado: un área', 'Contar factores', 'Raíces', 'Ahora sí, un problema'],
  pasos: [
    // ---- Multiplicar repetido ----
    { cap: 0, tipo: 'muestra', escena: 'potencia', en: { base: 2 },
      texto: '¿Qué es una potencia? Es **multiplicar repetido**: el mismo número, varias veces.',
      momentos: [
        { base: 2, e: 1, cuenta: '$2^1 = 2$', dice: 'Tomemos el 2. Uno solo son dos puntos.' },
        { base: 2, e: 3, cuenta: '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$', dice: 'Si multiplicamos 2 por 2 por 2, los puntos se van duplicando y llegan a 8. Eso es 2 a la 3.' },
        { base: 2, e: 5, cuenta: '$2^5 = 32$', dice: 'Cada 2 que se agrega duplica todo lo anterior. Con cinco, ya vamos en 32.' },
        { base: 2, e: 3, cuenta: '$2^3 \\neq 2 \\cdot 3$', dice: 'Ojo: 2 a la 3 no es lo mismo que 2 por 3. Da 8, no 6.' },
        { base: 5, e: 0, cuenta: '$5^0 = 1$', dice: 'Y si el exponente es cero, todavía no hemos multiplicado nada: queda el 1 del que partimos.' },
      ],
      idea: 'Una potencia es multiplicar repetido: $b^n$ son $n$ factores iguales a $b$. Y $b^0 = 1$.' },
    { cap: 0, tipo: 'potencia', base: 3, meta: 3, max: 5,
      texto: '**Tu turno.** Ahora arrastra el exponente hasta que el 3 llegue a 27.',
      idea: 'Tres treses: $3^3 = 27$.' },

    // ---- Al cuadrado: un área ----
    { cap: 1, tipo: 'muestra', escena: 'potencia', en: { modo: 'lado' },
      texto: 'La expresión **al cuadrado** viene de una figura: el área de un cuadrado con ese lado.',
      momentos: [
        { s: 3, cuenta: '$3^2 = 9$', dice: 'Este tiene lado 3: son 3 filas de 3 casillas, 9 en total. Por eso 3 al cuadrado es 9.' },
        { s: 6, cuenta: '$6^2 = 36$', dice: 'Al duplicar el lado, de 3 a 6, uno esperaría el doble de casillas. Pero son 36, ¡el cuádruple!' },
        { s: 10, cuenta: '$10^2 = 100$', dice: 'Con lado 10 llegamos a 100 casillas. El área siempre es lado por lado.' },
        { s: 9, cuenta: '$(3 \\cdot 3)^2 = 9 \\cdot 9 = 81$', dice: '¿Y al triplicar el lado, de 3 a 9? Pasamos de 9 casillas a 81: nueve veces más área.' },
        { s: 3, cuenta: '$0.3^2 = 0.09$', dice: 'También sirve con decimales. Si las 100 casillas valen 1, un lado de 0.3 cubre 9: el área es 0.09.' },
      ],
      idea: 'Elevar al cuadrado es el área de un cuadrado: $n^2 = n \\cdot n$.' },
    { cap: 1, tipo: 'potencia', modo: 'lado', meta: 7, max: 10,
      texto: '**Tu turno.** Mueve el lado hasta que el cuadrado tenga 49 casillas.',
      idea: 'Lado 7: $7^2 = 49$.' },

    // ---- Contar factores ----
    { cap: 2, tipo: 'muestra', escena: 'potencia', en: { base: 2 },
      texto: 'Las leyes de las potencias no hay que memorizarlas: **salen de contar**.',
      momentos: [
        { base: 2, grupos: [3, 4], cuenta: '$2^3 \\cdot 2^4$', dice: 'Mira estos dos grupos: en uno el 2 está tres veces; en el otro, cuatro.' },
        { base: 2, grupos: [3, 4], junta: true, cuenta: '$2^3 \\cdot 2^4 = 2^7$', dice: 'Cuando los multiplicamos se juntan, y el 2 queda siete veces. Por eso se suman los exponentes.' },
        { base: 5, grupos: [2, 2, 2], cuenta: '$(5^2)^3$', dice: 'Veamos otro caso: tres grupos iguales, y en cada uno el 5 está dos veces.' },
        { base: 5, grupos: [2, 2, 2], junta: true, cuenta: '$(5^2)^3 = 5^6$', dice: 'Tres grupos de dos son seis. Al elevar una potencia, los exponentes se multiplican.' },
      ],
      idea: 'Con la misma base, al multiplicar potencias los exponentes se suman; al elevar una potencia, se multiplican.' },
    { cap: 2, tipo: 'casillas', filas: [{ tex: '$3^2 \\cdot 3^5$', r: '3⁷' }, { tex: '$(7^2)^4$', r: '7⁸' }], fichas: ['3¹⁰', '7⁸', '3⁷', '7⁶'],
      pista: 'Cuenta los factores: en el primero se juntan, en el segundo hay grupos iguales.',
      texto: '**Tu turno.** Toca la ficha de cada resultado. Basta con contar los factores, sin calcular nada.',
      idea: '$3^2 \\cdot 3^5 = 3^7$ y $(7^2)^4 = 7^8$.' },

    // ---- Raíces ----
    { cap: 3, tipo: 'muestra', escena: 'potencia', en: { modo: 'lado' },
      texto: 'Hagamos la pregunta al revés: eso es la **raíz cuadrada**.',
      momentos: [
        { s: 1, dice: 'Esta vez conocemos el área, 81 casillas, y queremos saber cuánto mide el lado.' },
        { s: 9, ms: 1800, cuenta: '$\\sqrt{81} = 9$', dice: 'Hacemos crecer el cuadrado hasta las 81 casillas, y el lado mide 9. Esa es la raíz de 81.' },
        { s: 8, cuenta: '$8^2 = 64 < 70$', dice: 'Probemos con la raíz de 70. Un lado de 8 da 64 casillas: todavía no alcanza.' },
        { s: 9, cuenta: '$64 < 70 < 81$', dice: 'Uno de 9 da 81 y se pasa. Entonces la raíz de 70 está entre 8 y 9, más cerca del 8.' },
        { s: 6, cuenta: '$\\sqrt{0.36} = 0.6$', dice: 'Para la raíz de 0.36 pintamos 36 casillas de 100. El lado mide 6 décimas: la raíz es 0.6.' },
        { s: 10, cuenta: '$71 \\cdot 19 \\approx 70 \\cdot 20 = 1\\,400$', dice: 'Estimar también ayuda. En vez de 71 por 19, pensamos en 70 por 20: da cerca de 1 400.' },
      ],
      idea: 'La raíz cuadrada busca el lado: $\\sqrt{81} = 9$ porque $9^2 = 81$. Si no es exacta, se acorrala entre dos cuadrados.' },
    { cap: 3, tipo: 'potencia', modo: 'lado', meta: 8, max: 10,
      texto: '**Tu turno.** Encuentra la raíz de 64: mueve el lado hasta que el cuadrado tenga 64 casillas.',
      idea: '$\\sqrt{64} = 8$ porque $8^2 = 64$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'potencia', base: 10, meta: 5, max: 7,
      texto: 'En un juego, cada nivel multiplica los puntos por 10 y se empieza con 1. ¿Cuántos niveles hay que pasar para llegar a 100 000? Arrastra.',
      idea: 'Cinco veces por 10: $10^5 = 100\\,000$, un 1 con cinco ceros.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-4', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Multiplicar repetido, el cuadrado como área, contar factores y la raíz como la pregunta al revés.' },
  ],
};
;
//#archivo js/explora-pu-cm-1.js
// Preuniversitario · pu-cm-1 «Enteros, signos y jerarquía»: explicación interactiva que reemplaza el video
// (spec 2026-11-23-explora-leccion-interactiva; tipos de paso en js/explora.js). Primero se explica y después se pide:
// cada capítulo abre con una explicación animada (`muestra`), sigue «tu turno» con la misma escena, y el problema va
// al final. Los ejemplos no repiten los de los ejercicios de la lección (js/courses/preuda-r-calculo.js).
EXPLORA['pu-cm-1'] = {
  caps: ['La recta', 'Sumar y restar', 'El menos da la vuelta', 'Las capas', 'Ahora sí, un problema'],
  pasos: [
    // ---- La recta ----
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'llegar', min: -8, max: 8, desde: 0 },
      texto: 'Empecemos por la idea: **dónde viven los enteros**. Piensa en un termómetro acostado.',
      momentos: [
        { de: 0, a: 0, marcas: [0], dice: 'El 0 es como el punto donde el agua se congela: la frontera entre dos lados.' },
        { de: 0, a: 5, ms: 1800, zona: 'pos', dice: 'Si la temperatura sube, avanzamos a la derecha: 1, 2, 3… Son los **positivos**.' },
        { de: 5, a: -5, ms: 2600, zona: 'ambas', dice: 'Si baja del 0, seguimos a la izquierda: −1, −2, −3… Son los **negativos**.' },
        { de: -5, a: -5, zona: 'ambas', marcas: [-5, -2], cuenta: '$-5 < -2$', dice: '¿Qué es más frío, −5 o −2? −5: está más lejos del 0, hacia la izquierda.' },
        { de: -5, a: -5, zona: 'ambas', cuenta: '$-5 < -2 < 0 < 3$', dice: 'Regla de oro: en la recta, el **menor** es siempre el que está más a la izquierda.' },
      ],
      idea: 'A la izquierda del 0 están los negativos; a la derecha, los positivos. Es menor el que está más a la izquierda.' },
    { cap: 0, tipo: 'recta', modo: 'llegar', min: -8, max: 8, desde: 3, meta: -2,
      texto: '**Tu turno.** Arrastra la ficha hasta $-2$.',
      idea: 'Cada entero tiene su lugar: $-2$ está dos pasos a la izquierda del 0.' },
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'espejo', min: -8, max: 8, desde: 1 },
      texto: 'Segunda idea: **el opuesto**. Imagina que en el 0 hay un espejo.',
      momentos: [
        { de: 1, a: 4, ms: 1400, cuenta: '$-(4) = -4$', dice: 'Cada número tiene un reflejo al otro lado del espejo. El reflejo del 4 es −4.' },
        { de: 4, a: 4, marcas: [4, -4], cuenta: '$-(4) = -4$', dice: '4 y −4 están a 4 pasos del 0, uno a cada lado. Se llaman **opuestos**.' },
        { de: 4, a: -6, ms: 2400, cuenta: '$-(-6) = 6$', dice: 'El reflejo de −6 es 6. Por eso −(−6) = 6: el reflejo de un reflejo vuelve al original.' },
        { de: -6, a: 0, ms: 1600, cuenta: '$-(0) = 0$', dice: '¿Y el 0? Está justo sobre el espejo: es su propio opuesto.' },
        { de: 0, a: 3, ms: 1300, cuenta: '$3 + (-3) = 0$', dice: 'Un número más su opuesto siempre da 0: ir 3 pasos y volver 3 deja en el mismo sitio.' },
      ],
      idea: 'Un número y su opuesto están igual de lejos del 0 y suman 0. Dos menos se cancelan: $-(-6) = 6$.' },
    { cap: 0, tipo: 'recta', modo: 'espejo', min: -8, max: 8, desde: 2, meta: 5,
      texto: '**Tu turno.** Mueve la ficha y déjala donde su reflejo caiga en $5$.',
      idea: 'El opuesto de $-5$ es $5$: $-(-5) = 5$.' },
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'distancia', min: -8, max: 8, ancla: -2, desde: -2 },
      texto: 'Tercera idea: **la distancia**. Cuántos pasos hay que caminar de un número a otro.',
      momentos: [
        { de: -2, a: 3, ms: 2000, cuenta: '$|3 - (-2)| = 5$', dice: 'Caminemos de −2 a 3 y contemos cada paso que da la ficha.' },
        { de: 3, a: 3, marcas: [0], cuenta: '$|3 - (-2)| = 5$', dice: 'Son 2 pasos hasta el 0 y 3 más del otro lado: 5 en total. Cruzar el 0 no cuesta nada extra.' },
        { de: 3, a: 3, cuenta: '$|3 - (-2)| = 5$', dice: 'Se escribe con barras, |3 − (−2)|. Las barras dicen: «cuenta los pasos, sin importar el sentido».' },
        { de: 3, a: -6, ms: 2400, cuenta: '$|{-6} - (-2)| = 4$', dice: 'Hacia la izquierda también se cuentan pasos: de −2 a −6 hay 4.' },
        { de: -6, a: -6, cuenta: '$|{-6} - (-2)| = 4$', dice: 'Por eso una distancia **nunca es negativa**: los pasos se cuentan, no se deben.' },
      ],
      idea: 'La distancia es cuántos pasos separan dos números. Se escribe con barras y nunca es negativa.' },
    { cap: 0, tipo: 'recta', modo: 'distancia', min: -8, max: 8, ancla: -3, desde: -3, meta: 4,
      texto: '**Tu turno.** Arrastra la ficha desde $-3$ hasta $4$ y mira cuántos pasos recorre.',
      idea: 'De $-3$ a $4$ hay 7 pasos: $|4 - (-3)| = 7$.' },
    { cap: 0, tipo: 'recta', modo: 'dos', min: -8, max: 8, ancla: 1, dist: 4, metas: [-3, 5],
      texto: 'Como la distancia se cuenta hacia los dos lados, a 4 pasos del $1$ hay **dos** lugares. Toca los dos.',
      idea: 'A una misma distancia hay dos lugares: $1 - 4$ y $1 + 4$, uno a cada lado del 1.' },

    // ---- Sumar y restar ----
    { cap: 1, tipo: 'muestra', escena: 'recta', en: { modo: 'salto', min: -8, max: 8, desde: -4 },
      texto: 'Ahora las operaciones. **Sumar es caminar** por la recta.',
      momentos: [
        { de: -4, a: -4, cuenta: '$-4$', dice: 'Salimos de −4. El número que sumamos dice hacia dónde y cuánto caminar.' },
        { de: -4, a: 1, ms: 1800, cuenta: '$-4 + 5 = 1$', dice: 'Sumar 5, un positivo, es dar 5 pasos a la **derecha**: llegamos a 1.' },
        { de: 1, a: -4, ms: 1000, cuenta: '$-4$', dice: 'Volvamos al punto de partida, el −4.' },
        { de: -4, a: -7, ms: 1500, cuenta: '$-4 + (-3) = -7$', dice: 'Sumar −3, un negativo, es dar 3 pasos a la **izquierda**: llegamos a −7.' },
        { de: -7, a: -7, cuenta: '$-4 + (-3) = -7$', dice: 'El signo dice el sentido y el número, cuántos pasos. Como ganar o gastar dinero.' },
      ],
      idea: 'Sumar es moverse: un positivo lleva a la derecha y un negativo, a la izquierda.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: -4, suma: 6, meta: 2,
      texto: '**Tu turno.** Sales de $-4$: arrastra la ficha para sumar $6$.',
      idea: 'Seis pasos a la derecha: $-4 + 6 = 2$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: 2, suma: -5, meta: -3,
      texto: 'Ahora suma $-5$ saliendo de $2$.',
      idea: 'Cinco pasos a la izquierda: $2 + (-5) = -3$.' },
    { cap: 1, tipo: 'muestra', escena: 'recta', en: { modo: 'salto', min: -8, max: 8, desde: 3 },
      texto: '¿Y restar? **Restar es caminar al revés** de lo que harías al sumar.',
      momentos: [
        { de: 3, a: 3, cuenta: '$3$', dice: 'Partimos de 3. Sumar 5 nos llevaría 5 pasos a la derecha…' },
        { de: 3, a: -2, ms: 1800, cuenta: '$3 - 5 = -2$', dice: '…así que restar 5 es ir 5 pasos al revés, a la izquierda: llegamos a −2.' },
        { de: -2, a: 3, ms: 1000, cuenta: '$3$', dice: 'Volvamos al 3. Ahora la pregunta difícil: ¿qué es restar −4?' },
        { de: 3, a: 7, ms: 1700, cuenta: '$3 - (-4) = 7$', dice: 'Sumar −4 iría a la izquierda. Restarlo es al revés: 4 pasos a la **derecha**.' },
        { de: 7, a: 7, marcas: [7], cuenta: '$3 - (-4) = 7$', dice: 'Piénsalo como dinero: si te perdonan una deuda de 4, tu saldo **sube** 4.' },
        { de: 7, a: 7, cuenta: '$3 - (-4) = 3 + 4 = 7$', dice: 'La regla: restar es sumar el opuesto. Dos menos seguidos se vuelven un más.' },
      ],
      idea: 'Restar es sumar el opuesto. Restar un negativo sube: $3 - (-4) = 3 + 4 = 7$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: 3, resta: 7, meta: -4,
      texto: '**Tu turno.** Haz $3 - 7$ con la ficha.',
      idea: 'Siete pasos a la izquierda: $3 - 7 = 3 + (-7) = -4$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: -2, resta: -6, meta: 4,
      texto: 'Y ahora $-2 - (-6)$: sal de $-2$ y camina al revés de sumar $-6$.',
      idea: 'Quitar seis deudas es ganar seis: $-2 - (-6) = -2 + 6 = 4$.' },

    // ---- El menos da la vuelta ----
    { cap: 2, tipo: 'muestra', escena: 'saltos', en: { a: -3, min: -15, max: 15, meta: 12, desde: 1 },
      texto: 'Multiplicar. La idea: **repetir saltos iguales**, como una rana que siempre salta lo mismo.',
      momentos: [
        { de: -3, a: -3, cuenta: '$(-3) \\cdot 1 = -3$', dice: 'Este salto mide −3: tres pasos hacia la izquierda.' },
        { de: -3, a: -12, ms: 2200, cuenta: '$(-3) \\cdot 4 = -12$', dice: 'Multiplicar por 4 es repetir el mismo salto 4 veces. Mira cada salto.' },
        { de: -12, a: -12, cuenta: '$(-3) \\cdot 4 = -12$', dice: 'Es como deber 3 a cuatro amigos: en total debes 12.' },
        { de: -12, a: 12, ms: 3000, cuenta: '$(-3) \\cdot (-4) = 12$', dice: 'Ahora las veces son −4. El menos de las veces hace que toda la cadena **dé la vuelta** en el 0.' },
        { de: 12, a: 12, cuenta: '$(-3) \\cdot (-4) = 12$', dice: 'Dar la vuelta a algo negativo lo vuelve positivo: menos por menos da más.' },
      ],
      idea: 'Multiplicar es repetir saltos. Multiplicar por un negativo **da la vuelta** en el 0: $(-3)(-4) = 12$.' },
    { cap: 2, tipo: 'saltos', a: 2, min: -12, max: 12, meta: -8,
      texto: '**Tu turno.** Cada salto mide $2$. Lleva la punta hasta el aro.',
      idea: 'Cuatro saltos de $2$ y una vuelta: $2 \\cdot (-4) = -8$.' },
    { cap: 2, tipo: 'saltos', a: -4, min: -16, max: 16, meta: 12,
      texto: 'Ahora los saltos miden $-4$. Lleva la punta hasta el aro.',
      idea: 'Tres saltos de $-4$ y una vuelta: $(-4)(-3) = 12$.' },
    { cap: 2, tipo: 'muestra', escena: 'signos', en: { factores: [2, 3, 2], menos: 9 },
      texto: 'Con varios factores, **cada signo menos es una vuelta**. Mira cómo cambia el resultado.',
      momentos: [
        { dice: 'Multiplicamos 2 · 3 · 2. Sin signos menos nadie da la vuelta: el producto es positivo.' },
        { i: 0, dice: 'Un menos: el producto da una vuelta y queda mirando al lado negativo.' },
        { i: 1, dice: 'Dos menos: dos vueltas. Una deshace la otra y vuelve a ser positivo.' },
        { i: 2, dice: 'Tres menos: otra vuelta más. Negativo otra vez.' },
        { dice: 'No importa **cuál** factor sea negativo, sino **cuántos**: par da positivo, impar da negativo.' },
      ],
      idea: 'Número **par** de signos menos: positivo. Número **impar**: negativo.' },
    { cap: 2, tipo: 'signos', factores: [2, 3, 1, 2], menos: 3,
      texto: '**Tu turno.** Toca los factores para volverlos negativos y deja **tres** signos menos.',
      idea: 'Tres signos menos, impar: el producto es negativo.' },

    // ---- Las capas ----
    { cap: 3, tipo: 'muestra', escena: 'capas', en: { expr: '5 + 3 * ( 2 - 6 ) ^ 2' },
      texto: 'Última idea: en una cuenta larga **el orden importa**. Se resuelve por capas, como pelar una cebolla.',
      momentos: [
        { cuenta: '$2 - 6 = -4$', dice: 'Primero, lo que está dentro del paréntesis: es una caja que se abre antes que todo.' },
        { cuenta: '$(-4)^2 = 16$', dice: 'Luego, la potencia. El menos está dentro del paréntesis, así que también se eleva.' },
        { cuenta: '$3 \\cdot 16 = 48$', dice: 'Después, multiplicaciones y divisiones: 3 por 16 da 48.' },
        { cuenta: '$5 + 48 = 53$', dice: 'Al final, sumas y restas. Si hubieras sumado 5 + 3 primero, saldría otro número.' },
      ],
      idea: 'Primero paréntesis, luego potencias, después × y ÷, y al final + y −.' },
    { cap: 3, tipo: 'capas', expr: '6 + 2 * ( 1 - 4 ) ^ 2',
      texto: '**Tu turno.** Toca la operación que va primero; el resultado se funde solo. Sigue hasta que quede un número.',
      idea: 'Capa por capa: $6 + 2 \\cdot (1 - 4)^2 = 6 + 2 \\cdot 9 = 24$.' },
    { cap: 3, tipo: 'capas', expr: '18 / 3 * 2 - 7',
      texto: '× y ÷ están en la **misma** capa: entre ellas va primero la que está más a la izquierda. Toca en orden.',
      idea: 'En $18 \\div 3 \\cdot 2$ va primero la división, por estar a la izquierda: da $12$, no $3$.' },
    { cap: 3, tipo: 'casillas', filas: [{ tex: '$-3^2$', r: '−9' }, { tex: '$(-3)^2$', r: '9' }], fichas: ['9', '−6', '−9', '6'],
      pista: 'Mira si el menos está dentro del paréntesis: solo entonces se eleva.',
      texto: 'Un detalle: en $-3^2$ la potencia va antes que el menos, que está **afuera**. En $(-3)^2$ se eleva todo. Toca cada resultado.',
      idea: 'En $(-3)^2$ el menos está adentro y se eleva: $9$. En $-3^2$ se queda afuera: $-9$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'recta', modo: 'distancia', min: -8, max: 8, ancla: -2, desde: -2, meta: 6,
      texto: 'Un equipo empezó el torneo con diferencia de gol $-2$ y lo terminó con $+6$. ¿En cuánto mejoró? Mídelo con la ficha.',
      idea: 'De $-2$ a $6$ hay $|6 - (-2)| = 8$: el equipo mejoró en 8 goles.' },
    { cap: 4, tipo: 'cierre', clave: 'gol', real: '8',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Enteros en la recta, opuestos, distancia, sumar y restar, signos y capas.' },
  ],
};
;
//#archivo js/explora-lab.js
// Explora · ilustraciones realistas para Ciencias, Sociales e Inglés (spec 2026-11-28-preicfes-paso-a-paso). Piezas SVG con luz,
// sombra y volumen (vidrio, líquidos, madera, papel viejo, metal) para dibujar experimentos y escenas «como en una foto» dentro de la
// escena `dibujo` (ancho 340). Todo va dentro de un marco con su propio fondo (`XLAB.foto`), como una fotografía: por eso sus colores
// son fijos y se ven igual en tema claro y oscuro; los rótulos sobre la foto van en placas (`XLAB.rot`).
//   dib: (v, K) => XLAB.foto(XLAB.vaso(110, 160, 60, 80, v.n, 'agua') + XLAB.rot(110, 186, 'con sal'), 200, 'lab')
// Va después de explora-escenas.js.
const XLAB = (() => {
  const n = x => Math.round(x * 100) / 100;
  const LIQ = { agua: ['#9fd8f5', '#4aa3d8'], te: ['#e0a560', '#9a5a1e'], leche: ['#ffffff', '#e4e0d6'], rojo: ['#f4877d', '#c0392b'],
    azul: ['#7aa7ff', '#2949b8'], verde: ['#9be08a', '#3e9b35'], morado: ['#c79bf0', '#6c3aa8'], aceite: ['#ffe27a', '#d6a419'],
    turbio: ['#c9b48c', '#8a7350'], cafe: ['#a0703f', '#4b2b12'] };
  const id = 'xlb';
  const DEFS = `<defs>
    <linearGradient id="${id}-vidrio" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".18" stop-color="#e8f4fb" stop-opacity=".18"/><stop offset=".75" stop-color="#e8f4fb" stop-opacity=".1"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>
    <linearGradient id="${id}-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ea"/><stop offset="1" stop-color="#b9c4cb"/></linearGradient>
    <linearGradient id="${id}-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5764a"/><stop offset=".12" stop-color="#8a5a30"/><stop offset="1" stop-color="#5e3a1c"/></linearGradient>
    <linearGradient id="${id}-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8e6"/><stop offset="1" stop-color="#d6ecf7"/></linearGradient>
    <linearGradient id="${id}-pasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fae4a"/><stop offset="1" stop-color="#4b7a2a"/></linearGradient>
    <linearGradient id="${id}-papel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e6c4"/><stop offset=".6" stop-color="#e8d5a6"/><stop offset="1" stop-color="#cfb27a"/></linearGradient>
    <linearGradient id="${id}-metal" x1="0" x2="1"><stop offset="0" stop-color="#8d969c"/><stop offset=".45" stop-color="#e9eef0"/><stop offset="1" stop-color="#6f787e"/></linearGradient>
    <linearGradient id="${id}-llama" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f6bff"/><stop offset=".35" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6a1a" stop-opacity=".2"/></linearGradient>
    <linearGradient id="${id}-hoja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd16a"/><stop offset="1" stop-color="#2f7d2a"/></linearGradient>
    <linearGradient id="${id}-seca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3c35a"/><stop offset="1" stop-color="#9c7a22"/></linearGradient>
    <linearGradient id="${id}-barro" x1="0" x2="1"><stop offset="0" stop-color="#b4552e"/><stop offset=".5" stop-color="#d9754a"/><stop offset="1" stop-color="#8f3f1f"/></linearGradient>
    <linearGradient id="${id}-ladrillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d4"/><stop offset="1" stop-color="#c8bca6"/></linearGradient>
    <radialGradient id="${id}-sol"><stop offset="0" stop-color="#fff7c2"/><stop offset=".55" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffb020" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-luz"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffe680" stop-opacity=".8"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-celula" cx=".4" cy=".35"><stop offset="0" stop-color="#fbe7f0"/><stop offset="1" stop-color="#e7a9c4"/></radialGradient>
    <radialGradient id="${id}-cel-v" cx=".4" cy=".35"><stop offset="0" stop-color="#e6f7d6"/><stop offset="1" stop-color="#a9d98a"/></radialGradient>
    <radialGradient id="${id}-nucleo" cx=".35" cy=".35"><stop offset="0" stop-color="#b98be0"/><stop offset="1" stop-color="#6a3c9a"/></radialGradient>
    <radialGradient id="${id}-piel" cx=".4" cy=".35"><stop offset="0" stop-color="#e9b48c"/><stop offset="1" stop-color="#a86b45"/></radialGradient>
    <filter id="${id}-sombra" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>`;
  const g = (s, extra = '') => `<g ${extra}>${s}</g>`;
  const sombra = (x, y, w) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w / 2)}" ry="${n(Math.max(2, w / 12))}" fill="#000" opacity=".28" filter="url(#${id}-sombra)"/>`;
  const L = (x1, y1, x2, y2, c = '#333', w = 1.2, extra = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const liq = k => LIQ[k] || LIQ.agua;
  const lg = (k, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const [a, b] = liq(k); return `<linearGradient id="${id}-l-${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; };
  const LDEFS = `<defs>${Object.keys(LIQ).map(k => lg(k)).join('')}</defs>`;

  const X = {
    LIQ: Object.keys(LIQ),
    // Marco de foto: fondo 'lab' (pared y mesa), 'campo', 'ciudad', 'papel', 'mesa', 'noche' o 'agua'. H = alto del dibujo.
    foto(cuerpo, H = 200, fondo = 'lab', yMesa = H - 34) {
      let f = '';
      if (fondo === 'lab' || fondo === 'mesa') {
        f = `<rect x="0" y="0" width="340" height="${H}" fill="url(#${id}-pared)"/>`;
        if (fondo === 'lab') for (let y = 18; y < yMesa - 10; y += 22) f += L(0, y, 340, y, '#ffffff', 0.6, 'opacity=".35"') + L(0, y + 1, 340, y + 1, '#8e9aa2', 0.5, 'opacity=".25"');
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-mesa)"/>` + L(0, yMesa, 340, yMesa, '#c79a6a', 1.5);
        for (let k = 0; k < 6; k++) f += `<path d="M0 ${n(yMesa + 8 + k * 5)} Q170 ${n(yMesa + 5 + k * 6)} 340 ${n(yMesa + 9 + k * 5)}" stroke="#4a2c12" stroke-width=".5" fill="none" opacity=".35"/>`;
      } else if (fondo === 'campo') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/><path d="M0 ${n(yMesa - 30)} Q60 ${n(yMesa - 70)} 130 ${n(yMesa - 40)} T260 ${n(yMesa - 50)} T340 ${n(yMesa - 34)} V${H} H0Z" fill="#8fae9a" opacity=".7"/>` +
          `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-pasto)"/>`;
      } else if (fondo === 'ciudad') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/>`;
        [[0, 60, 70], [52, 40, 100], [86, 54, 58], [150, 46, 90], [204, 70, 64], [262, 40, 110], [300, 50, 76]].forEach(([x, w, h]) => {
          f += `<rect x="${x}" y="${n(yMesa - h)}" width="${w}" height="${h}" fill="#8796a3"/>`;
          for (let yy = yMesa - h + 8; yy < yMesa - 8; yy += 12) for (let xx = x + 6; xx < x + w - 6; xx += 10) f += `<rect x="${xx}" y="${n(yy)}" width="5" height="6" fill="#d9e4ec" opacity=".75"/>`;
        });
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="#6f7479"/>` + L(0, yMesa + (H - yMesa) / 2, 340, yMesa + (H - yMesa) / 2, '#f2f2f2', 2, 'stroke-dasharray="14 10"');
      } else if (fondo === 'papel') {
        f = `<rect width="340" height="${H}" fill="#5b4a36"/>`;
      } else if (fondo === 'noche') {
        f = `<rect width="340" height="${H}" fill="#121a2b"/>` + [[30, 20], [90, 44], [150, 16], [220, 36], [290, 22], [318, 60], [60, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" opacity=".8"/>`).join('');
      } else if (fondo === 'agua') {
        f = `<rect width="340" height="${H}" fill="#2a6f97"/><rect width="340" height="${n(H * 0.25)}" fill="#5fa8d3" opacity=".6"/>`;
      }
      // En las lecciones vivas (Matemáticas y Ciencias, spec explicaciones-vivas) el fondo de foto se cambia por una superficie
      // lisa del tema con su línea de suelo: lo decide css/explora.css.
      const suelo = /^(lab|mesa|campo|ciudad)$/.test(fondo) ? L(16, yMesa, 324, yMesa, '#8a969c', 1.4, 'class="xlab-suelo"') : '';
      const plano = `<g class="xlab-plano xlab-p-${fondo}"><rect x="1" y="1" width="338" height="${H - 2}" rx="14" fill="none"/>${suelo}</g>`;
      return `<g class="xlab">${DEFS}${LDEFS}<clipPath id="${id}-marco-${H}"><rect x="1" y="1" width="338" height="${H - 2}" rx="10"/></clipPath>` +
        `<g clip-path="url(#${id}-marco-${H})"><g class="xlab-fondo">${f}</g>${plano}${cuerpo}</g><rect class="xlab-borde" x="1" y="1" width="338" height="${H - 2}" rx="10" fill="none" stroke="#000" stroke-opacity=".25"/></g>`;
    },
    // Placa con texto (rótulo sobre la foto).
    rot(x, y, s, tono = 'claro') {
      const w = Math.max(26, String(s).replace(/<[^>]+>/g, '').length * 6.4 + 14), osc = tono === 'oscuro';
      return `<rect x="${n(x - w / 2)}" y="${n(y - 12)}" width="${n(w)}" height="17" rx="8.5" fill="${osc ? '#1d2328' : '#ffffff'}" fill-opacity=".92" stroke="#000" stroke-opacity=".15"/>` + T(x, y + 1, s, osc ? '#ffffff' : '#1d2328', 11);
    },
    // Flecha sobre la foto.
    flecha(x1, y1, x2, y2, c = '#ffffff') {
      const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 9 * Math.cos(a + d))} ${n(y2 - 9 * Math.sin(a + d))}`;
      return L(x1, y1, x2, y2, '#000', 3.6, 'opacity=".35" stroke-linecap="round"') + L(x1, y1, x2, y2, c, 2, 'stroke-linecap="round"') + `<path d="M${q(0.45)} L${n(x2)} ${n(y2)} L${q(-0.45)}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    },
    // Vaso de precipitado: base en (x, y), ancho w, alto h, nivel 0 a 1. o: { hielo, burbujas, marcas, solido (0 a 1, al fondo) }.
    vaso(x, y, w, h, nivel = 0.5, k = 'agua', o = {}) {
      const x0 = x - w / 2, top = y - h, ly = y - 3 - (h - 10) * Math.max(0, Math.min(1, nivel));
      let s = sombra(x, y + 1, w * 1.05);
      if (nivel > 0.01) s += `<path d="M${n(x0 + 3)} ${n(ly)} H${n(x0 + w - 3)} V${n(y - 4)} Q${n(x0 + w - 3)} ${n(y - 1)} ${n(x0 + w - 6)} ${n(y - 1)} H${n(x0 + 6)} Q${n(x0 + 3)} ${n(y - 1)} ${n(x0 + 3)} ${n(y - 4)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>` +
        `<ellipse cx="${n(x)}" cy="${n(ly)}" rx="${n(w / 2 - 3)}" ry="2.4" fill="#ffffff" opacity=".45"/>`;
      if (o.solido) s += `<path d="M${n(x0 + 4)} ${n(y - 2)} Q${n(x)} ${n(y - 2 - 14 * o.solido)} ${n(x0 + w - 4)} ${n(y - 2)}Z" fill="#f4f1ea" stroke="#bdb6a6" stroke-width=".6"/>`;
      for (let i = 0; i < (o.hielo || 0); i++) s += X.hielo(x0 + 12 + (i % 3) * (w - 24) / 2, ly - 2 + Math.floor(i / 3) * 9, 13, (i * 23) % 30 - 15);
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x0 + 8 + ((i * 37) % (w - 16)))}" cy="${n(y - 8 - ((i * 53) % Math.max(4, y - ly - 10)))}" r="${1.4 + (i % 3) * 0.7}" fill="none" stroke="#ffffff" stroke-width=".9" opacity=".85"/>`;
      s += `<path d="M${n(x0 - 3)} ${n(top)} Q${n(x0)} ${n(top)} ${n(x0)} ${n(top + 4)} V${n(y - 4)} Q${n(x0)} ${n(y)} ${n(x0 + 4)} ${n(y)} H${n(x0 + w - 4)} Q${n(x0 + w)} ${n(y)} ${n(x0 + w)} ${n(y - 4)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3" stroke-opacity=".8"/>`;
      if (o.marcas !== false) for (let k = 1; k <= 4; k++) { const yy = y - 3 - (h - 10) * k / 5; s += L(x0 + w - 13, yy, x0 + w - 3, yy, '#ffffff', 1, 'opacity=".8"'); }
      s += L(x0 + 4, top + 8, x0 + 4, y - 8, '#ffffff', 2.2, 'opacity=".6" stroke-linecap="round"');
      return g(s);
    },
    // Tubo de ensayo vertical en (x, y = fondo), alto h.
    tubo(x, y, h = 70, nivel = 0.4, k = 'agua', o = {}) {
      const r = o.r || 8, top = y - h, ly = y - (h - r) * nivel;
      let s = '';
      if (nivel > 0.01) s += `<path d="M${n(x - r + 1.5)} ${n(ly)} V${n(y - r)} A${r - 1.5} ${r - 1.5} 0 0 0 ${n(x + r - 1.5)} ${n(y - r)} V${n(ly)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<path d="M${n(x - r)} ${n(top)} V${n(y - r)} A${r} ${r} 0 0 0 ${n(x + r)} ${n(y - r)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>` +
        `<rect x="${n(x - r - 2)}" y="${n(top - 3)}" width="${n(2 * r + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>` + L(x - r + 2.5, top + 6, x - r + 2.5, y - r - 2, '#fff', 1.6, 'opacity=".6"');
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x - 3 + (i * 5) % 7)}" cy="${n(y - 8 - i * 7)}" r="1.5" fill="none" stroke="#fff" stroke-width=".8"/>`;
      return g(s);
    },
    // Gradilla con tubos: lista de [nivel, líquido].
    gradilla(x, y, tubos) {
      const w = tubos.length * 26 + 16;
      let s = sombra(x, y + 1, w);
      tubos.forEach(([nv, k], i) => { s += X.tubo(x - w / 2 + 21 + i * 26, y - 6, 62, nv, k); });
      s += `<rect x="${n(x - w / 2)}" y="${n(y - 34)}" width="${n(w)}" height="7" rx="2" fill="#c9965f" stroke="#7a5229" stroke-width=".8"/><rect x="${n(x - w / 2)}" y="${n(y - 7)}" width="${n(w)}" height="7" rx="2" fill="#b07d48" stroke="#7a5229" stroke-width=".8"/>`;
      return g(s);
    },
    // Probeta graduada en (x, y = base).
    probeta(x, y, h = 120, nivel = 0.5, k = 'agua', et = '') {
      const w = 22, top = y - h, ly = y - 8 - (h - 16) * nivel;
      let s = sombra(x, y + 1, 40) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 6)} H${n(x - 14)}Z" fill="#dfe9ef" stroke="#5d7684"/>`;
      if (nivel > 0.01) s += `<path d="M${n(x - w / 2 + 2)} ${n(ly + 2)} Q${n(x)} ${n(ly + 5)} ${n(x + w / 2 - 2)} ${n(ly + 2)} V${n(y - 7)} H${n(x - w / 2 + 2)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<rect x="${n(x - w / 2)}" y="${n(top)}" width="${w}" height="${n(h - 6)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 8 - (h - 16) * i / 10; s += L(x - w / 2, yy, x - w / 2 + (i % 5 ? 5 : 9), yy, '#33424b', 0.8); }
      if (et) s += X.rot(x + 34, ly + 4, et);
      return g(s);
    },
    // Erlenmeyer en (x, y = base), tamaño s (≈ 1).
    matraz(x, y, s = 1, nivel = 0.4, k = 'agua', o = {}) {
      const w = 70 * s, h = 86 * s, cu = 12 * s, top = y - h, hb = h * 0.62, ly = y - 3 - hb * nivel;
      const ancho = yy => (yy > y - hb ? cu / 2 + (w / 2 - cu / 2) * (1 - (y - yy) / hb) : cu / 2);
      let q = sombra(x, y + 1, w);
      if (nivel > 0.01) q += `<path d="M${n(x - ancho(ly) + 2)} ${n(ly)} H${n(x + ancho(ly) - 2)} L${n(x + w / 2 - 3)} ${n(y - 3)} H${n(x - w / 2 + 3)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>`;
      for (let i = 0; i < (o.burbujas || 0); i++) q += `<circle cx="${n(x - w / 4 + (i * 13) % (w / 2))}" cy="${n(y - 6 - (i * 9) % Math.max(4, y - ly - 8))}" r="1.6" fill="none" stroke="#fff" stroke-width=".9"/>`;
      q += `<path d="M${n(x - cu / 2)} ${n(top)} V${n(y - hb)} L${n(x - w / 2)} ${n(y - 3)} Q${n(x - w / 2)} ${n(y)} ${n(x - w / 2 + 4)} ${n(y)} H${n(x + w / 2 - 4)} Q${n(x + w / 2)} ${n(y)} ${n(x + w / 2)} ${n(y - 3)} L${n(x + cu / 2)} ${n(y - hb)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3"/>` +
        `<rect x="${n(x - cu / 2 - 2)}" y="${n(top - 3)}" width="${n(cu + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>`;
      if (o.tapon) q += `<rect x="${n(x - cu / 2 - 1)}" y="${n(top - 10)}" width="${n(cu + 2)}" height="12" rx="2" fill="#7b4f2a"/>`;
      if (o.globo) q += `<path d="M${n(x - cu / 2)} ${n(top + 2)} C${n(x - 26 * o.globo - 6)} ${n(top - 40 * o.globo)} ${n(x + 26 * o.globo + 6)} ${n(top - 40 * o.globo)} ${n(x + cu / 2)} ${n(top + 2)}Z" fill="#e8434f" stroke="#a51f2a" stroke-width=".8"/>`;
      return g(q);
    },
    // Mechero con llama 0 a 1.
    mechero(x, y, llama = 1) {
      let s = sombra(x, y + 1, 46) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 8)} H${n(x - 14)}Z" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>` +
        `<rect x="${n(x - 5)}" y="${n(y - 44)}" width="10" height="37" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>`;
      if (llama > 0.01) s += `<path d="M${n(x)} ${n(y - 44 - 34 * llama)} C${n(x + 9)} ${n(y - 58)} ${n(x + 7)} ${n(y - 46)} ${n(x)} ${n(y - 44)} C${n(x - 7)} ${n(y - 46)} ${n(x - 9)} ${n(y - 58)} ${n(x)} ${n(y - 44 - 34 * llama)}Z" fill="url(#${id}-llama)"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 56)}" r="${n(22 * llama)}" fill="url(#${id}-luz)" opacity=".5"/>`;
      return g(s);
    },
    // Soporte universal con aro a la altura ya (lo que se apoya va encima).
    soporte(x, y, h = 140, ya = 80) {
      return g(sombra(x + 20, y + 1, 70) + `<rect x="${n(x - 16)}" y="${n(y - 6)}" width="72" height="6" rx="2" fill="#3e464c"/>` + `<rect x="${n(x - 3)}" y="${n(y - h)}" width="5" height="${n(h - 6)}" fill="url(#${id}-metal)"/>` +
        L(x, y - ya, x + 36, y - ya, '#59626a', 3) + `<ellipse cx="${n(x + 52)}" cy="${n(y - ya)}" rx="18" ry="4" fill="none" stroke="#59626a" stroke-width="3"/>`);
    },
    // Termómetro vertical: valor 0 a 1 y texto de la lectura.
    termometro(x, y, h = 110, val = 0.5, et = '') {
      const top = y - h, ly = y - 12 - (h - 22) * val;
      let s = `<rect x="${n(x - 6)}" y="${n(top)}" width="12" height="${n(h - 8)}" rx="6" fill="#f6f8f9" stroke="#7d8b93"/>` + `<circle cx="${n(x)}" cy="${n(y - 6)}" r="9" fill="#d7263d" stroke="#8b1222"/>` +
        `<rect x="${n(x - 2.2)}" y="${n(ly)}" width="4.4" height="${n(y - 8 - ly)}" fill="#d7263d"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 12 - (h - 22) * i / 10; s += L(x + 6, yy, x + (i % 5 ? 9 : 12), yy, '#56646c', 0.8); }
      if (et) s += X.rot(x + 30, ly + 4, et);
      return g(s);
    },
    // Balanza digital con su pantalla.
    balanza(x, y, lectura = '0.0 g') {
      return g(sombra(x, y + 1, 104) + `<path d="M${n(x - 50)} ${n(y)} H${n(x + 50)} L${n(x + 44)} ${n(y - 22)} H${n(x - 44)}Z" fill="#e9edef" stroke="#7a868d"/>` +
        `<rect x="${n(x - 42)}" y="${n(y - 30)}" width="84" height="8" rx="2" fill="url(#${id}-metal)" stroke="#6b757b"/>` +
        `<rect x="${n(x - 26)}" y="${n(y - 18)}" width="52" height="13" rx="2" fill="#1f2b22"/>` + T(x, y - 8, lectura, '#9cff8a', 10, 'middle', 600));
    },
    // Cubo de hielo.
    hielo(x, y, s = 14, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})"><rect x="${n(x - s / 2)}" y="${n(y - s / 2)}" width="${n(s)}" height="${n(s)}" rx="3" fill="#eaf7ff" fill-opacity=".85" stroke="#9cc7de"/>` +
        L(x - s / 2 + 3, y - s / 2 + 3, x - s / 2 + s * 0.6, y - s / 2 + 3, '#ffffff', 1.4) + `</g>`;
    },
    // Planta en maceta: alto h, salud 0 (seca) a 1 (verde), o: { hojas, flor }.
    planta(x, y, h = 60, salud = 1, o = {}) {
      const hj = o.hojas ?? 6, col = salud > 0.5 ? `${id}-hoja` : `${id}-seca`, inc = (1 - salud) * 18;
      let s = sombra(x, y + 1, 50) + `<path d="M${n(x - 20)} ${n(y - 34)} H${n(x + 20)} L${n(x + 15)} ${n(y)} H${n(x - 15)}Z" fill="url(#${id}-barro)"/>` +
        `<rect x="${n(x - 23)}" y="${n(y - 38)}" width="46" height="7" rx="2" fill="#c4643a"/><ellipse cx="${n(x)}" cy="${n(y - 37)}" rx="19" ry="3" fill="#4a3120"/>`;
      const top = y - 38 - h;
      s += `<path d="M${n(x)} ${n(y - 37)} Q${n(x + 4 + inc / 2)} ${n((y - 37 + top) / 2)} ${n(x + inc)} ${n(top)}" stroke="#3d7a2c" stroke-width="3" fill="none"/>`;
      for (let i = 0; i < hj; i++) {
        const t = (i + 1) / (hj + 1), yy = y - 37 - h * t, xx = x + inc * t * t, lado = i % 2 ? 1 : -1, cai = (1 - salud) * 30;
        s += `<path d="M${n(xx)} ${n(yy)} q${n(lado * 12)} ${n(-10 + cai / 3)} ${n(lado * 24)} ${n(-2 + cai)} q${n(-lado * 12)} ${n(6)} ${n(-lado * 24)} ${n(2 - cai)}Z" fill="url(#${col})" stroke="#2a5a1e" stroke-width=".6"/>`;
      }
      if (o.flor) s += `<g>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${n(x + inc + 7 * Math.cos(a * Math.PI / 180))}" cy="${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))}" rx="6" ry="4" transform="rotate(${a} ${n(x + inc + 7 * Math.cos(a * Math.PI / 180))} ${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))})" fill="#f5a3c7"/>`).join('')}<circle cx="${n(x + inc)}" cy="${n(top - 4)}" r="4" fill="#ffd23f"/></g>`;
      return g(s);
    },
    sol: (x, y, r = 22) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 2)}" fill="url(#${id}-sol)"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.7)}" fill="#ffe25a"/>`,
    // Lámpara de escritorio apuntando abajo; on 0 a 1.
    lampara(x, y, on = 1) {
      return g(`<rect x="${n(x - 18)}" y="${n(y - 5)}" width="36" height="5" rx="2" fill="#2f3539"/>` + L(x, y - 5, x - 10, y - 70, '#3b4247', 3) + L(x - 10, y - 70, x + 30, y - 96, '#3b4247', 3) +
        `<path d="M${n(x + 22)} ${n(y - 104)} L${n(x + 50)} ${n(y - 90)} L${n(x + 40)} ${n(y - 76)}Z" fill="#2f6f8f"/>` + (on > 0.01 ? `<path d="M${n(x + 45)} ${n(y - 83)} L${n(x + 95)} ${n(y)} L${n(x + 5)} ${n(y)}Z" fill="#fff3a8" opacity="${n(0.35 * on)}"/>` : ''));
    },
    // Resorte colgado de (x, y) con largo largo y una pesa abajo con su texto.
    resorte(x, y, largo = 60, pesa = '') {
      let d = `M${n(x)} ${n(y)} v6`, k = 10, paso = (largo - 12) / k;
      for (let i = 0; i < k; i++) d += ` l${i % 2 ? -9 : 9} ${n(paso / 2)} l${i % 2 ? 9 : -9} ${n(paso / 2)}`;
      d += ' v6';
      let s = `<rect x="${n(x - 40)}" y="${n(y - 8)}" width="80" height="8" fill="url(#${id}-metal)"/>` + `<path d="${d}" stroke="#6e7b83" stroke-width="2" fill="none"/>`;
      if (pesa) s += `<rect x="${n(x - 16)}" y="${n(y + largo)}" width="32" height="26" rx="3" fill="url(#${id}-metal)" stroke="#4d565c"/>` + T(x, y + largo + 17, pesa, '#1d2328', 10);
      return g(s);
    },
    // Imán de barra con N (rojo) y S (azul), ancho w, girado rot grados.
    iman(x, y, w = 90, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})">${sombra(x, y + 13, w)}<rect x="${n(x - w / 2)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#d63a3a"/><rect x="${n(x)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#3a5fd6"/>` +
        L(x - w / 2 + 2, y - 7, x + w / 2 - 2, y - 7, '#fff', 1.4, 'opacity=".45"') + T(x - w / 4, y + 4, 'N', '#fff', 12) + T(x + w / 4, y + 4, 'S', '#fff', 12) + `</g>`;
    },
    // Pila con + y −.
    pila(x, y, et = '1.5 V') {
      return g(sombra(x, y + 14, 60) + `<rect x="${n(x - 28)}" y="${n(y - 11)}" width="56" height="22" rx="4" fill="#2b2f33"/><rect x="${n(x + 6)}" y="${n(y - 11)}" width="22" height="22" rx="0" fill="#d9a400"/>` +
        `<rect x="${n(x + 28)}" y="${n(y - 4)}" width="5" height="8" fill="url(#${id}-metal)"/>` + L(x - 26, y - 8, x + 26, y - 8, '#fff', 1.2, 'opacity=".4"') + T(x - 10, y + 4, et, '#fff', 9) + T(x + 17, y + 4, '+', '#2b2f33', 12));
    },
    // Bombillo encendido de 0 a 1.
    bombillo(x, y, on = 1) {
      return g((on > 0.01 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(36 * on)}" fill="url(#${id}-luz)"/>` : '') +
        `<path d="M${n(x - 9)} ${n(y + 12)} C${n(x - 22)} ${n(y)} ${n(x - 14)} ${n(y - 20)} ${n(x)} ${n(y - 20)} C${n(x + 14)} ${n(y - 20)} ${n(x + 22)} ${n(y)} ${n(x + 9)} ${n(y + 12)}Z" fill="${on > 0.3 ? '#fff6b8' : '#eef3f5'}" fill-opacity=".9" stroke="#8a969c"/>` +
        `<path d="M${n(x - 4)} ${n(y + 10)} L${n(x - 3)} ${n(y - 4)} L${n(x + 3)} ${n(y - 4)} L${n(x + 4)} ${n(y + 10)}" stroke="${on > 0.3 ? '#ff9b1a' : '#7d878c'}" stroke-width="1.2" fill="none"/>` +
        `<rect x="${n(x - 9)}" y="${n(y + 12)}" width="18" height="12" rx="2" fill="url(#${id}-metal)" stroke="#5b646a"/>`);
    },
    // Cable por una lista de puntos.
    cable: (pts, c = '#c0392b') => `<polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="#000" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linejoin="round"/><polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="${c}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    // Microscopio de perfil, tamaño s.
    microscopio(x, y, s = 1) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      return g(sombra(x, y + 1, 80 * s) + `<path d="M${P(-36, 0)} H${n(x + 36 * s)} L${P(30, -10)} H${n(x - 30 * s)}Z" fill="#2f3539"/>` +
        `<path d="M${P(14, -10)} C${P(30, -40)} ${P(30, -90)} ${P(8, -110)}" stroke="#3b4247" stroke-width="${n(12 * s)}" fill="none" stroke-linecap="round"/>` +
        `<rect x="${n(x - 26 * s)}" y="${n(y - 52 * s)}" width="${n(44 * s)}" height="${n(5 * s)}" fill="#4a5258"/>` +
        `<path d="M${P(-6, -112)} L${P(2, -66)} L${P(-10, -64)} L${P(-18, -110)}Z" fill="url(#${id}-metal)" stroke="#4d565c"/>` +
        `<rect x="${n(x - 22 * s)}" y="${n(y - 126 * s)}" width="${n(14 * s)}" height="${n(18 * s)}" rx="2" transform="rotate(-12 ${P(-15, -117).replace(' ', ' ')})" fill="#2f3539"/>` +
        `<circle cx="${n(x - 4 * s)}" cy="${n(y - 30 * s)}" r="${n(6 * s)}" fill="#fff3a8" stroke="#8a969c"/>`);
    },
    // Célula vista al microscopio: tipo 'animal' o 'vegetal'.
    celula(x, y, r = 50, tipo = 'animal') {
      let s = '';
      if (tipo === 'vegetal') {
        s += `<rect x="${n(x - r)}" y="${n(y - r * 0.8)}" width="${n(2 * r)}" height="${n(1.6 * r)}" rx="8" fill="url(#${id}-cel-v)" stroke="#4f8a2e" stroke-width="4"/>` +
          `<rect x="${n(x - r * 0.55)}" y="${n(y - r * 0.45)}" width="${n(r * 0.9)}" height="${n(r * 0.8)}" rx="14" fill="#d7efe9" opacity=".8"/>`;
        for (let i = 0; i < 7; i++) s += `<ellipse cx="${n(x - r * 0.8 + ((i * 41) % (r * 1.6)))}" cy="${n(y - r * 0.6 + ((i * 29) % (r * 1.2)))}" rx="7" ry="4" fill="#3e9b35" stroke="#256b20" stroke-width=".6"/>`;
        s += `<circle cx="${n(x + r * 0.55)}" cy="${n(y + r * 0.3)}" r="${n(r * 0.22)}" fill="url(#${id}-nucleo)"/>`;
      } else {
        s += `<path d="M${n(x - r)} ${n(y)} C${n(x - r)} ${n(y - r * 0.9)} ${n(x + r * 0.7)} ${n(y - r)} ${n(x + r)} ${n(y - r * 0.2)} C${n(x + r * 1.1)} ${n(y + r * 0.7)} ${n(x - r * 0.3)} ${n(y + r)} ${n(x - r)} ${n(y)}Z" fill="url(#${id}-celula)" stroke="#b5527d" stroke-width="1.6"/>`;
        for (let i = 0; i < 6; i++) s += `<ellipse cx="${n(x - r * 0.6 + ((i * 37) % (r * 1.3)))}" cy="${n(y - r * 0.4 + ((i * 23) % (r * 0.9)))}" rx="6" ry="3" fill="#f08a4b" opacity=".8"/>`;
        s += `<circle cx="${n(x + r * 0.05)}" cy="${n(y + r * 0.05)}" r="${n(r * 0.26)}" fill="url(#${id}-nucleo)"/>`;
      }
      return g(s);
    },
    // Lupa: aro en (x, y) de radio r, mango hacia abajo a la derecha.
    lupa(x, y, r = 26) {
      return g(L(x + r * 0.7, y + r * 0.7, x + r * 1.6, y + r * 1.6, '#3b2a1c', 7, 'stroke-linecap="round"') + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#dff3ff" fill-opacity=".35" stroke="#3b4247" stroke-width="4"/>` +
        `<path d="M${n(x - r * 0.6)} ${n(y - r * 0.2)} A${n(r * 0.7)} ${n(r * 0.7)} 0 0 1 ${n(x - r * 0.1)} ${n(y - r * 0.65)}" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`);
    },
    // Cronómetro con su texto.
    cronometro(x, y, r = 22, et = '00:10') {
      return g(sombra(x, y + r + 2, r * 2) + `<rect x="${n(x - 4)}" y="${n(y - r - 8)}" width="8" height="7" fill="#5b646a"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width="1.5"/>` +
        `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 5)}" fill="#f7f9fa"/>` + T(x, y + 4, et, '#1d2328', 10));
    },
    // Regla de madera: largo en px y marcas cada `cada` px.
    regla(x, y, largo = 200, cada = 20) {
      let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(largo)}" height="16" rx="2" fill="#f0d08a" stroke="#a37a2c"/>`;
      for (let k = 0; k * cada <= largo; k++) s += L(x + k * cada, y, x + k * cada, y + (k % 5 ? 5 : 9), '#5a4214', 0.8);
      return g(s);
    },
    gota: (x, y, s = 10, k = 'agua') => `<path d="M${n(x)} ${n(y - s)} C${n(x + s * 0.8)} ${n(y)} ${n(x + s * 0.7)} ${n(y + s * 0.8)} ${n(x)} ${n(y + s * 0.8)} C${n(x - s * 0.7)} ${n(y + s * 0.8)} ${n(x - s * 0.8)} ${n(y)} ${n(x)} ${n(y - s)}Z" fill="url(#${id}-l-${k})" stroke="#2c6f99" stroke-width=".6"/>`,
    // Árbol de copa redonda.
    arbol(x, y, s = 1, salud = 1) {
      const c = salud > 0.5 ? ['#5c9e3c', '#3a7424'] : ['#c9a441', '#8a6d1f'];
      return g(sombra(x, y + 1, 50 * s) + `<path d="M${n(x - 4 * s)} ${n(y)} L${n(x - 3 * s)} ${n(y - 34 * s)} L${n(x + 3 * s)} ${n(y - 34 * s)} L${n(x + 4 * s)} ${n(y)}Z" fill="#6b4423"/>` +
        [[0, -52, 22], [-14, -40, 16], [14, -42, 17], [0, -36, 15]].map(([a, b, r], i) => `<circle cx="${n(x + a * s)}" cy="${n(y + b * s)}" r="${n(r * s)}" fill="${c[i % 2]}"/>`).join('') +
        `<circle cx="${n(x - 6 * s)}" cy="${n(y - 58 * s)}" r="${n(6 * s)}" fill="#fff" opacity=".15"/>`);
    },
    // Pez de lado, mirando a la derecha.
    pez(x, y, s = 1, c = '#f39c32') {
      return g(`<path d="M${n(x - 22 * s)} ${n(y)} C${n(x - 10 * s)} ${n(y - 14 * s)} ${n(x + 14 * s)} ${n(y - 12 * s)} ${n(x + 22 * s)} ${n(y)} C${n(x + 14 * s)} ${n(y + 12 * s)} ${n(x - 10 * s)} ${n(y + 14 * s)} ${n(x - 22 * s)} ${n(y)}Z" fill="${c}"/>` +
        `<path d="M${n(x - 20 * s)} ${n(y)} L${n(x - 32 * s)} ${n(y - 10 * s)} L${n(x - 30 * s)} ${n(y + 10 * s)}Z" fill="${c}"/><circle cx="${n(x + 13 * s)}" cy="${n(y - 3 * s)}" r="${n(2.2 * s)}" fill="#1d2328"/>` +
        `<path d="M${n(x - 4 * s)} ${n(y - 9 * s)} Q${n(x + 2 * s)} ${n(y)} ${n(x - 4 * s)} ${n(y + 9 * s)}" stroke="#fff" stroke-opacity=".4" fill="none"/>`);
    },
    // ---------------------------------------------------------------------------------------------------- sociales e inglés
    // Documento antiguo con renglones de texto (lista de cadenas cortas) y sello.
    documento(x, y, w = 150, h = 120, lineas = [], o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<path d="M${n(x)} ${n(y + 4)} Q${n(x + w / 2)} ${n(y - 3)} ${n(x + w)} ${n(y + 2)} L${n(x + w - 2)} ${n(y + h)} Q${n(x + w / 2)} ${n(y + h + 4)} ${n(x + 2)} ${n(y + h - 2)}Z" fill="url(#${id}-papel)" stroke="#9c7b45" stroke-width=".8"/>`;
      if (o.titulo) s += T(x + w / 2, y + 20, o.titulo, '#3b2a12', 12, 'middle', 600);
      lineas.forEach((t, i) => { s += T(x + 12, y + (o.titulo ? 38 : 22) + i * 15, t, '#3b2a12', 10, 'start', 500); });
      if (o.sello) s += `<circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="14" fill="#a3242a"/><circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="9" fill="none" stroke="#e7a2a2" stroke-width="1"/>` + T(x + w - 26, y + h - 20, o.sello, '#f3d3d3', 8);
      if (o.fecha) s += T(x + 12, y + h - 10, o.fecha, '#6b4f22', 9, 'start', 500);
      return g(s);
    },
    // Hoja de periódico con titular y columnas.
    periodico(x, y, w = 150, h = 110, titular = '', o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#f2f0ea" stroke="#9a978e"/>` +
        T(x + w / 2, y + 14, o.nombre || 'EL DIARIO', '#1d2328', 11, 'middle', 600) + L(x + 6, y + 19, x + w - 6, y + 19, '#1d2328', 1.2) + T(x + 8, y + 34, titular, '#1d2328', 11, 'start', 600);
      const cols = 3, cw = (w - 16 - (cols - 1) * 6) / cols;
      for (let c = 0; c < cols; c++) for (let r = 0; r < Math.floor((h - 50) / 7); r++) s += L(x + 8 + c * (cw + 6), y + 46 + r * 7, x + 8 + c * (cw + 6) + cw * (r % 4 === 3 ? 0.6 : 1), y + 46 + r * 7, '#8d8a82', 1.6);
      if (o.foto) s += `<rect x="${n(x + 8)}" y="${n(y + 44)}" width="${n(cw)}" height="30" fill="#b8c3c9"/>`;
      return g(s);
    },
    // Urna de votación con un voto entrando (entra 0 a 1).
    urna(x, y, s = 1, entra = 0.5) {
      const w = 70 * s, h = 60 * s;
      return g(sombra(x, y + 1, w * 1.1) + `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="3" fill="#e9f1f7" fill-opacity=".75" stroke="#6d8696" stroke-width="1.4"/>` +
        `<rect x="${n(x - w / 2 - 3)}" y="${n(y - h - 6)}" width="${n(w + 6)}" height="7" rx="2" fill="#3f5d73"/><rect x="${n(x - 14 * s)}" y="${n(y - h - 4)}" width="${n(28 * s)}" height="3" fill="#0e1b24"/>` +
        `<rect x="${n(x - 11 * s)}" y="${n(y - h - 4 - 26 * s * (1 - entra))}" width="${n(22 * s)}" height="${n(28 * s)}" fill="#fffdf6" stroke="#9a978e" transform="rotate(-4 ${n(x)} ${n(y - h)})"/>` +
        T(x, y - h / 2 + 4, 'VOTO', '#3f5d73', 11) + `<rect x="${n(x - w / 2 + 4)}" y="${n(y - h + 3)}" width="5" height="${n(h - 8)}" fill="#fff" opacity=".5"/>`);
    },
    // Edificio: 'capitolio', 'fabrica', 'casa', 'colegio', 'hospital'. Base en (x, y), ancho w.
    edificio(x, y, w = 110, tipo = 'casa', o = {}) {
      let s = sombra(x, y + 1, w * 1.05);
      if (tipo === 'capitolio') {
        const h = w * 0.55;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - 8)}" width="${n(w)}" height="8" fill="#cfc6b4"/><rect x="${n(x - w / 2 + 6)}" y="${n(y - h)}" width="${n(w - 12)}" height="${n(h - 8)}" fill="url(#${id}-ladrillo)"/>`;
        for (let k = 0; k < 8; k++) s += `<rect x="${n(x - w / 2 + 12 + k * (w - 30) / 7)}" y="${n(y - h + 8)}" width="6" height="${n(h - 18)}" fill="#f7f3ea" stroke="#b5ab96" stroke-width=".6"/>`;
        s += `<path d="M${n(x - w / 2)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.2)} L${n(x + w / 2)} ${n(y - h)}Z" fill="#e3dccd" stroke="#b5ab96"/>`;
        if (o.bandera !== false) s += L(x, y - h - w * 0.2, x, y - h - w * 0.2 - 26, '#555', 1.4) + `<rect x="${n(x)}" y="${n(y - h - w * 0.2 - 26)}" width="18" height="5" fill="#fcd116"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 21)}" width="18" height="2.5" fill="#003893"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 18.5)}" width="18" height="2.5" fill="#ce1126"/>`;
      } else if (tipo === 'fabrica') {
        const h = w * 0.4;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#9a6b52"/>` + [0, 1, 2].map(k => `<path d="M${n(x - w / 2 + k * w / 3)} ${n(y - h)} l${n(w / 3)} ${n(-h * 0.4)} v${n(h * 0.4)}Z" fill="#7d533e"/>`).join('') +
          `<rect x="${n(x + w / 2 - 24)}" y="${n(y - h - 50)}" width="14" height="50" fill="#8a5c45"/>`;
        for (let k = 0; k < 4; k++) s += `<rect x="${n(x - w / 2 + 10 + k * (w - 20) / 4)}" y="${n(y - h / 2)}" width="12" height="10" fill="#e8d9a8"/>`;
        if (o.humo !== 0) for (let k = 0; k < 4; k++) s += `<circle cx="${n(x + w / 2 - 17 + k * 9)}" cy="${n(y - h - 58 - k * 12)}" r="${8 + k * 3}" fill="#7d7f82" opacity="${n((o.humo ?? 1) * (0.55 - k * 0.1))}"/>`;
      } else if (tipo === 'colegio' || tipo === 'hospital') {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="${tipo === 'hospital' ? '#eef3f6' : '#f0d9a8'}" stroke="#9aa3a8"/>`;
        for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) s += `<rect x="${n(x - w / 2 + 8 + k * (w - 16) / 5)}" y="${n(y - h + 8 + r * h * 0.42)}" width="${n((w - 16) / 5 - 6)}" height="${n(h * 0.28)}" fill="#a9c7da"/>`;
        s += tipo === 'hospital' ? `<rect x="${n(x - 4)}" y="${n(y - h - 22)}" width="8" height="20" fill="#d7263d"/><rect x="${n(x - 10)}" y="${n(y - h - 16)}" width="20" height="8" fill="#d7263d"/>` : `<path d="M${n(x - w / 2 - 4)} ${n(y - h)} L${n(x)} ${n(y - h - 20)} L${n(x + w / 2 + 4)} ${n(y - h)}Z" fill="#b24a30"/>`;
      } else {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#f2e6cf" stroke="#b3a27f"/><path d="M${n(x - w / 2 - 6)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.32)} L${n(x + w / 2 + 6)} ${n(y - h)}Z" fill="#b5492b"/>` +
          `<rect x="${n(x - 9)}" y="${n(y - h * 0.55)}" width="18" height="${n(h * 0.55)}" fill="#7a4b26"/><rect x="${n(x - w / 2 + 10)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/><rect x="${n(x + w / 2 - 28)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/>`;
      }
      return g(s);
    },
    // Persona de pie, tamaño s, color de la ropa, o: { cartel: 'texto' }.
    persona(x, y, s = 1, ropa = '#3f6fb5', o = {}) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      let q = sombra(x, y + 1, 26 * s) + `<path d="M${P(-5, 0)} L${P(-4, -26)} L${P(4, -26)} L${P(5, 0)}" stroke="#2b3440" stroke-width="${n(5 * s)}" fill="none"/>` +
        `<path d="M${P(-10, -24)} Q${P(-11, -50)} ${P(0, -52)} Q${P(11, -50)} ${P(10, -24)}Z" fill="${ropa}"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 60 * s)}" r="${n(8 * s)}" fill="url(#${id}-piel)"/><path d="M${P(-8, -62)} Q${P(0, -73)} ${P(8, -62)}" fill="#2a1c12"/>`;
      if (o.cartel) q += L(x + 12 * s, y - 30 * s, x + 12 * s, y - 86 * s, '#6b4423', 2) + `<rect x="${n(x + 12 * s - 26)}" y="${n(y - 108 * s)}" width="52" height="24" rx="2" fill="#fffdf6" stroke="#9a978e"/>` + T(x + 12 * s, y - 92 * s, o.cartel, '#1d2328', 9);
      return g(q);
    },
    // Moneda y billete.
    moneda: (x, y, r = 14, et = '$') => g(`<circle cx="${n(x)}" cy="${n(y + 2)}" r="${n(r)}" fill="#8a6d1f"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#e2b93b" stroke="#9c7a22"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 4)}" fill="none" stroke="#b8901f"/>` + T(x, y + 4, et, '#6b4f12', 10)),
    billete: (x, y, w = 90, et = '$ 50 000') => g(sombra(x + w / 2, y + w * 0.45 + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w * 0.45)}" rx="3" fill="#bfe0c8" stroke="#4d8a5c"/><circle cx="${n(x + w * 0.25)}" cy="${n(y + w * 0.22)}" r="${n(w * 0.13)}" fill="#8cc29c"/>` + T(x + w * 0.66, y + w * 0.28, et, '#24543a', 10)),
    // Río sinuoso de izquierda a derecha a la altura y.
    rio: (y, ancho = 16) => `<path d="M0 ${n(y)} C90 ${n(y - 20)} 150 ${n(y + 24)} 230 ${n(y)} S320 ${n(y - 10)} 340 ${n(y + 4)}" stroke="#4f97c9" stroke-width="${ancho}" fill="none"/><path d="M0 ${n(y - 3)} C90 ${n(y - 23)} 150 ${n(y + 21)} 230 ${n(y - 3)}" stroke="#bfe3f7" stroke-width="1.4" fill="none" opacity=".7"/>`,
    // Aviso realista (para Inglés): tipo 'metal' (gris con tornillos), 'verde', 'peligro' (amarillo), 'papel' (nota pegada), 'rojo'.
    aviso(x, y, w = 170, h = 80, lineas = [], tipo = 'metal', o = {}) {
      const C = { metal: ['#e9eef0', '#56646c', '#1d2328'], verde: ['#1f7a4a', '#0f4d2d', '#ffffff'], peligro: ['#ffd23f', '#1d2328', '#1d2328'], papel: ['#fff7b8', '#c9b85a', '#2b2b2b'], rojo: ['#c62828', '#7f1515', '#ffffff'], azul: ['#1f5fae', '#0f3a6e', '#ffffff'] }[tipo] || ['#e9eef0', '#56646c', '#1d2328'];
      let s = '';
      if (o.poste) s += `<rect x="${n(x + w / 2 - 4)}" y="${n(y + h)}" width="8" height="${n(o.poste)}" fill="url(#${id}-metal)"/>`;
      s += sombra(x + w / 2, y + h + 3, w) + (tipo === 'papel' ? `<path d="M${n(x)} ${n(y)} H${n(x + w)} V${n(y + h - 8)} L${n(x + w - 10)} ${n(y + h)} H${n(x)}Z" fill="${C[0]}" stroke="${C[1]}"/><rect x="${n(x + w / 2 - 18)}" y="${n(y - 6)}" width="36" height="11" fill="#e9eef0" fill-opacity=".7"/>`
        : `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6" fill="${C[0]}" stroke="${C[1]}" stroke-width="2"/><rect x="${n(x + 5)}" y="${n(y + 5)}" width="${n(w - 10)}" height="${n(h - 10)}" rx="4" fill="none" stroke="${C[2]}" stroke-opacity=".5"/>`);
      if (tipo === 'peligro') s += `<path d="M${n(x + 22)} ${n(y + 14)} L${n(x + 36)} ${n(y + 38)} H${n(x + 8)}Z" fill="#1d2328"/>` + T(x + 22, y + 35, '!', '#ffd23f', 14);
      if (tipo === 'metal' || tipo === 'verde' || tipo === 'azul' || tipo === 'rojo') [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]].forEach(([a, b]) => { s += `<circle cx="${n(x + a)}" cy="${n(y + b)}" r="2" fill="url(#${id}-metal)" stroke="#555" stroke-width=".4"/>`; });
      const x0 = tipo === 'peligro' ? x + 44 + (w - 44) / 2 : x + w / 2, dy = h / (lineas.length + 1);
      lineas.forEach((t, i) => { s += T(x0, y + dy * (i + 1) + 4, t, C[2], i === 0 ? 12 : 10, 'middle', i === 0 ? 600 : 500); });
      return g(s);
    },
  };
  return X;
})();
;
//#archivo js/explora-viva.js
// Explicaciones vivas (spec 2026-11-30-explicaciones-vivas): en matemáticas y ciencias los dibujos se ven y se
// mueven como los laboratorios virtuales.
//   VIVA  el motor: en vez de borrar y volver a pintar un dibujo, cambia solo lo que cambió; las piezas nuevas entran (las líneas
//         se trazan, las figuras crecen, el texto sube) y las que sobran se desvanecen. Así los halos y el movimiento continuo
//         (clases xv-*) no se reinician en cada cuadro. Las escenas lo usan solas: no hay que llamarlo.
//   VV    piezas planas para dibujar escenas nuevas junto a las de XPK (son cadenas de SVG; ancho de lienzo 340).
// Va después de explora-escenas.js y explora-lab.js.
const VIVA = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const V = {
    prefijos: ['icf-ma-', 'icf-cn-', 'alg-', 'trig-', 'geo-', 'euc-',
      'pu-ct-', 'pu-cm-', 'pu-ge-', 'pu-nu-', 'pu-cj-', 'pu-ec-', 'pu-ar-', 'pu-op-', 'pu-lo-', 'pu-gr-', 'pu-cd-', 'pu-se-', 'pu-es-', 'pu-co-', 'pu-pr-', 'pu-or-', 'pu-pb-'],
    aplica: id => typeof id === 'string' && V.prefijos.some(p => id.startsWith(p)),
    // Para cada pieza nueva, la vieja que se conserva (o −1): en orden, buscando la primera de la misma clave algo más adelante.
    empareja(viejas, nuevas, ventana = 16) {
      let j = 0;
      return nuevas.map(c => {
        for (let k = j; k < Math.min(viejas.length, j + ventana); k++) if (viejas[k] === c) { j = k + 1; return k; }
        return -1;
      });
    },
    // El texto sin sus cifras: si solo cambia un número (a mitad de un recorrido) no se vuelve a anunciar.
    esqueleto: t => String(t).replace(/[−-]?\d+(?:[.,]\d+)?/g, '#'),
  };
  if (typeof document === 'undefined') return V;

  const quieto = () => typeof xpStill === 'function' && xpStill();
  const clave = el => `${el.tagName}.${el.getAttribute('class') || ''}.${el.getAttribute('data-casa') ?? ''}.${el.getAttribute('data-slot') ?? ''}`;
  const vivas = el => [...el.children].filter(n => !n.hasAttribute('data-xv-sale'));
  const FIJAS = /^(defs|clipPath|style|title)$/;

  // Una pieza entra: `i` es su turno dentro de lo que apareció a la vez.
  function entra(el, turno) {
    if (FIJAS.test(el.tagName) || !el.animate) return turno;
    if (/\bdrag\b/.test(el.getAttribute('class') || '')) return turno;   // la ficha que va en el dedo no «nace»
    if (el.tagName === 'g') { for (const h of el.children) turno = entra(h, turno); return turno; }
    const delay = Math.min(turno * 26, 620), cls = el.getAttribute('class') || '';
    const trazo = /^(line|path|polyline)$/.test(el.tagName) && /\bxl\b/.test(cls) && !/\b(d|xv-fluye)\b/.test(cls) && !el.hasAttribute('stroke-dasharray');
    let largo = 0;
    if (trazo) { try { largo = el.getTotalLength(); } catch (e) { largo = 0; } }
    if (largo > 12) el.animate([{ strokeDasharray: `${largo} ${largo}`, strokeDashoffset: largo }, { strokeDasharray: `${largo} ${largo}`, strokeDashoffset: 0 }], { duration: 560, delay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
    else if (el.tagName === 'text') el.animate([{ opacity: 0, translate: '0px 7px' }, { opacity: 1, translate: '0px 0px' }], { duration: 380, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    else if (el.hasAttribute('transform') || /\bxv-/.test(cls)) el.animate([{ opacity: 0 }, { opacity: getComputedStyle(el).opacity || 1 }], { duration: 360, delay, fill: 'backwards' });
    else {
      el.setAttribute('data-xv', '');   // css: crece desde su centro
      const a = el.animate([{ opacity: 0, scale: '0.55' }, { opacity: 1, scale: '1' }], { duration: 430, delay, easing: 'cubic-bezier(.3,1.45,.5,1)', fill: 'backwards' });
      a.onfinish = () => el.removeAttribute('data-xv');
    }
    return turno + 1;
  }

  function sale(el) {
    if (FIJAS.test(el.tagName) || !el.animate || quieto() || /\bdrag\b/.test(el.getAttribute('class') || '')) return el.remove();
    el.setAttribute('data-xv-sale', '');
    el.style.pointerEvents = 'none';
    const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    a.onfinish = a.oncancel = () => el.remove();
  }

  // Pone en `viejo` (que está en pantalla) lo que dice `nuevo`, pieza por pieza.
  function morph(viejo, nuevo, turno) {
    const a = vivas(viejo), b = [...nuevo.children], de = V.empareja(a.map(clave), b.map(clave)), usadas = new Set(de);
    a.forEach((el, k) => { if (!usadas.has(k)) sale(el); });
    let ancla = null;   // se recorre de atrás hacia adelante: cada nueva entra antes de la que le sigue
    const nuevas = [];
    for (let i = b.length - 1; i >= 0; i--) {
      if (de[i] < 0) { viejo.insertBefore(b[i], ancla); nuevas.unshift(b[i]); ancla = b[i]; continue; }
      const el = a[de[i]];
      ancla = el;
      turno = parcha(el, b[i], turno);
    }
    if (!quieto()) for (const el of nuevas) turno = entra(el, turno);
    return turno;
  }

  function parcha(el, de, turno) {
    for (const { name, value } of [...de.attributes]) if (el.getAttribute(name) !== value) el.setAttribute(name, value);
    for (const { name } of [...el.attributes]) if (!de.hasAttribute(name) && name !== 'data-xv') el.removeAttribute(name);
    if (/^(text|tspan|style|defs|clipPath)$/.test(el.tagName)) {
      if (el.innerHTML !== de.innerHTML) {
        const antes = V.esqueleto(el.textContent);
        el.innerHTML = de.innerHTML;
        if (el.tagName === 'text' && antes !== V.esqueleto(el.textContent) && el.animate && !quieto()) el.animate([{ opacity: 0.1 }, { opacity: 1 }], { duration: 300 });
      }
      return turno;
    }
    return morph(el, de, turno);
  }

  V.vivo = svg => { const l = svg.closest?.('.lesson[data-leccion]'); return !!l && V.aplica(l.dataset.leccion); };
  // Devuelve false si el dibujo no es de una lección viva (entonces se pinta como siempre).
  V.pinta = (svg, h) => {
    if (!V.vivo(svg)) return false;
    try {
      const caja = document.createElementNS(NS, 'svg');
      caja.innerHTML = h;
      morph(svg, caja, 0);
    } catch (e) { svg.innerHTML = h; }
    return true;
  };
  return V;
})();

// ------------------------------------------------------------------------------------------------------------ piezas
const VV = (() => {
  const n = x => Math.round(x * 100) / 100;
  const largoDe = s => String(s).replace(/<[^>]+>/g, '').length;
  const azar = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // fijo: no tiembla al repintar
  const P = {
    // Flecha; o: { fluye } hace correr el trazo.
    flecha(x1, y1, x2, y2, cls = 'la', o = {}) {
      if (Math.hypot(x2 - x1, y2 - y1) < 3) return '';
      const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 9 * Math.cos(a + d))} ${n(y2 - 9 * Math.sin(a + d))}`;
      return `<line class="xl ${cls}${o.fluye ? ' xv-fluye' : ''}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/><path class="xl ${cls}" d="M${q(0.45)} L${n(x2)} ${n(y2)} L${q(-0.45)}"/>`;
    },
    // Ejes de una gráfica con esquina inferior izquierda en (x, y), de w × h. o: { xmax, ymax, xmin, ymin, xl, yl, xp, yp (cada cuánto marca) }.
    // Devuelve { h: el dibujo, px(v), py(v) }.
    ejes(x, y, w, h, o = {}) {
      const x0 = o.xmin || 0, y0 = o.ymin || 0, x1 = o.xmax ?? 10, y1 = o.ymax ?? 10;
      const px = v => n(x + (v - x0) / (x1 - x0) * w), py = v => n(y - (v - y0) / (y1 - y0) * h);
      let s = '';
      if (o.yp) for (let v = y0 + o.yp; v <= y1 + 1e-9; v += o.yp) s += `<line class="xl ls" x1="${n(x)}" y1="${py(v)}" x2="${n(x + w)}" y2="${py(v)}"/><text class="xt s tm" x="${n(x - 6)}" y="${n(py(v) + 4)}" style="text-anchor:end">${n(v)}</text>`;
      if (o.xp) for (let v = x0 + o.xp; v <= x1 + 1e-9; v += o.xp) s += `<line class="xl lm" x1="${px(v)}" y1="${n(y)}" x2="${px(v)}" y2="${n(y + 4)}"/><text class="xt s tm" x="${px(v)}" y="${n(y + 18)}" style="text-anchor:middle">${n(v)}</text>`;
      s += `<line class="xl lm" x1="${n(x)}" y1="${n(y)}" x2="${n(x + w + 6)}" y2="${n(y)}"/><line class="xl lm" x1="${n(x)}" y1="${n(y)}" x2="${n(x)}" y2="${n(y - h - 6)}"/>`;
      if (o.xl) s += `<text class="xt s tm" x="${n(x + w + 6)}" y="${n(y + (o.xp ? 32 : 18))}" style="text-anchor:end">${o.xl}</text>`;
      if (o.yl) s += `<text class="xt s tm" x="${n(x - 2)}" y="${n(y - h - 14)}" style="text-anchor:start">${o.yl}</text>`;
      return { h: s, px, py };
    },
    curva: (pts, cls = 'la gr') => (pts.length < 2 ? '' : `<polyline class="xl ${cls}" points="${pts.map(q => `${n(q[0])},${n(q[1])}`).join(' ')}"/>`),
    // Punto que late (lo que está pasando ahora). tono: 'fA' hielo, 'fG' oro, 'fF' naranja.
    punto: (x, y, tono = 'fA', r = 5.5) => `<circle class="xf fn xv-late" cx="${n(x)}" cy="${n(y)}" r="${n(r + 5)}" style="stroke:var(--c-ink);opacity:.35"/><circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`,
    // Número grande en vivo con su unidad.
    num: (x, y, v, unidad = '', cls = 'ta', a = 'middle') => `<text class="xt B ${cls}" x="${n(x)}" y="${n(y)}" style="text-anchor:${a}">${v}${unidad ? `<tspan class="xt s tm" dx="4">${unidad}</tspan>` : ''}</text>`,
    // Barra horizontal que se llena (f de 0 a 1), con su rótulo a la izquierda arriba y el valor a la derecha.
    barra(x, y, w, h, f, tono = 'fA', rot = '', valor = '') {
      const k = Math.max(0, Math.min(1, f));
      return `<rect class="xf fc" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}"/>` +
        `<rect class="xf ${tono}" x="${n(x)}" y="${n(y)}" width="${n(Math.max(h * (k > 0), w * k))}" height="${n(h)}" rx="${n(h / 2)}" opacity="${k > 0 ? 1 : 0}"/>` +
        (rot ? `<text class="xt s tm" x="${n(x + 2)}" y="${n(y - 7)}" style="text-anchor:start">${rot}</text>` : '') +
        (valor !== '' ? `<text class="xt s" x="${n(x + w - 2)}" y="${n(y - 7)}" style="text-anchor:end">${valor}</text>` : '');
    },
    // Suelo: una línea con rayitas.
    suelo(y, x1 = 14, x2 = 326) {
      let s = `<line class="xl lm" x1="${n(x1)}" y1="${n(y)}" x2="${n(x2)}" y2="${n(y)}"/>`;
      for (let x = x1 + 8; x < x2 - 4; x += 18) s += `<line class="xl ls" x1="${n(x)}" y1="${n(y + 2)}" x2="${n(x - 7)}" y2="${n(y + 9)}"/>`;
      return s;
    },
    // Carro visto de lado, apoyado en (x = centro, y = suelo). o: { w, tono, rueda (grados) }.
    carro(x, y, o = {}) {
      const w = o.w || 58, t = o.tono || 'fa', g = o.rueda || 0, r = w * 0.13;
      const rueda = cx => `<circle class="xf fc" cx="${n(cx)}" cy="${n(y - r)}" r="${n(r)}" style="stroke:var(--ink)"/><line class="xl" x1="${n(cx - r * Math.cos(g * Math.PI / 180))}" y1="${n(y - r - r * Math.sin(g * Math.PI / 180))}" x2="${n(cx + r * Math.cos(g * Math.PI / 180))}" y2="${n(y - r + r * Math.sin(g * Math.PI / 180))}"/>`;
      return `<path class="xf ${t}" d="M${n(x - w / 2)} ${n(y - r)} L${n(x - w / 2)} ${n(y - r - w * 0.2)} L${n(x - w * 0.24)} ${n(y - r - w * 0.22)} L${n(x - w * 0.12)} ${n(y - r - w * 0.4)} L${n(x + w * 0.2)} ${n(y - r - w * 0.4)} L${n(x + w * 0.32)} ${n(y - r - w * 0.22)} L${n(x + w / 2)} ${n(y - r - w * 0.17)} L${n(x + w / 2)} ${n(y - r)} Z"/>` + rueda(x - w * 0.28) + rueda(x + w * 0.28);
    },
    bloque: (x, y, w, h, rot = '', tono = 'fa') => `<rect class="xf ${tono}" x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="7"/>` + (rot !== '' ? `<text class="xt" x="${n(x)}" y="${n(y - h / 2 + 5)}" style="text-anchor:middle">${rot}</text>` : ''),
    bola: (x, y, r = 12, tono = 'fa', rot = '') => `<circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>` + (rot !== '' ? `<text class="xt s" x="${n(x)}" y="${n(y + 4)}" style="text-anchor:middle">${rot}</text>` : ''),
    // Etiqueta redondeada del tamaño de su texto, centrada en (x, y).
    chip(x, y, s, tono = 'fc', cls = '') {
      const w = Math.max(30, largoDe(s) * 7.4 + 18);
      return `<rect class="xf ${tono}" x="${n(x - w / 2)}" y="${n(y - 13)}" width="${n(w)}" height="26" rx="13"/><text class="xt s ${cls}" x="${n(x)}" y="${n(y + 4)}" style="text-anchor:middle">${s}</text>`;
    },
    // Tarjeta con un título corto y hasta tres renglones cortos. (x, y) = esquina superior izquierda.
    tarjeta(x, y, w, titulo, lineas = [], tono = 'fc') {
      const h = 30 + lineas.length * 18;
      return `<rect class="xf ${tono}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="12"/><text class="xt" x="${n(x + w / 2)}" y="${n(y + 21)}" style="text-anchor:middle">${titulo}</text>` +
        lineas.map((l, i) => `<text class="xt s tm" x="${n(x + w / 2)}" y="${n(y + 40 + i * 18)}" style="text-anchor:middle">${l}</text>`).join('');
    },
    // Nodo de un diagrama (círculo con texto dentro o debajo).
    nodo(x, y, r, s = '', tono = 'fa', abajo = '') {
      return `<circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>` + (s !== '' ? `<text class="xt" x="${n(x)}" y="${n(y + 5)}" style="text-anchor:middle">${s}</text>` : '') +
        (abajo ? `<text class="xt s tm" x="${n(x)}" y="${n(y + r + 16)}" style="text-anchor:middle">${abajo}</text>` : '');
    },
    // Flecha entre dos nodos: sale del borde de uno y llega al borde del otro (r1, r2 = sus radios).
    arista(a, b, r1 = 20, r2 = 20, cls = 'la', o = {}) {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= r1 + r2 + 6) return '';
      const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
      return P.flecha(a[0] + ux * (r1 + 3), a[1] + uy * (r1 + 3), b[0] - ux * (r2 + 3), b[1] - uy * (r2 + 3), cls, o);
    },
    // Partículas que se mueven solas dentro de la caja. o: { tono, r, t (segundos de ida), a (cuánto se mueven), semilla }.
    particulas(x, y, w, h, cuantas, o = {}) {
      const r = o.r || 5, t = o.t || 1.6, a = o.a ?? 18, sem = o.semilla || 1, tono = o.tono || 'fa';
      const cols = Math.max(1, Math.ceil(Math.sqrt(cuantas * w / Math.max(1, h)))), filas = Math.max(1, Math.ceil(cuantas / cols));
      let s = '';
      for (let i = 0; i < Math.round(cuantas); i++) {
        const cx = x + r + (w - 2 * r) * ((i % cols) + 0.2 + 0.6 * azar(i + sem)) / cols;
        const cy = y + r + (h - 2 * r) * (Math.floor(i / cols) + 0.2 + 0.6 * azar(i * 3 + sem)) / filas;
        const mx = Math.max(x + r - cx, Math.min(x + w - r - cx, (azar(i * 7 + sem) - 0.5) * 2 * a));
        const my = Math.max(y + r - cy, Math.min(y + h - r - cy, (azar(i * 11 + sem) - 0.5) * 2 * a));
        s += `<circle class="xf ${tono} xv-p" cx="${n(cx)}" cy="${n(cy)}" r="${r}" style="--dx:${n(mx)}px;--dy:${n(my)}px;--t:${n(t * (0.7 + 0.6 * azar(i * 5 + sem)))}s;--xd:${n(-t * azar(i * 13 + sem))}s"/>`;
      }
      return s;
    },
    // Una persona de medio cuerpo, centrada en (x, y), con su nombre debajo. fantasma: no está (contorno punteado).
    persona(x, y, nombre = '', tono = 'fa', fantasma = false) {
      const t = fantasma ? 'fn d' : tono;
      return `<circle class="xf ${t}" cx="${n(x)}" cy="${n(y - 14)}" r="8"/><path class="xf ${t}" d="M${n(x - 15)} ${n(y + 9)} C${n(x - 15)} ${n(y - 9)} ${n(x + 15)} ${n(y - 9)} ${n(x + 15)} ${n(y + 9)} Z"/>` +
        (nombre !== '' ? `<text class="xt s${fantasma ? ' tm' : ''}" x="${n(x)}" y="${n(y + 25)}" style="text-anchor:middle">${nombre}</text>` : '');
    },
    // Dónde va algo que camina por unos puestos: s = −1 en su banca, 0 en puestos[0], 1.5 a medio camino entre el 1 y el 2.
    camino(s, banca, puestos) {
      const ult = puestos.length - 1, k = Math.max(-1, Math.min(ult, s)), i = Math.floor(k), f = k - i;
      const a = i < 0 ? banca : puestos[i], b = puestos[Math.min(ult, i + 1)];
      return [n(a[0] + (b[0] - a[0]) * f), n(a[1] + (b[1] - a[1]) * f)];
    },
    // Onda desde x hasta x + w alrededor de y. fase en vueltas (anímala con un valor de `v`).
    onda(x, y, w, amp, lambda, fase = 0, cls = 'la gr') {
      const pts = [], paso = Math.max(2, lambda / 16);
      for (let k = 0; k <= w + 0.01; k += paso) pts.push([x + k, y - amp * Math.sin(2 * Math.PI * (k / lambda - fase))]);
      return P.curva(pts, cls);
    },
  };
  return P;
})();
;
//#archivo js/explora-simula.js
// Explora · simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-viva.js.
// El estudiante mueve una variable y la escena responde en vivo: el dibujo cambia, la cuenta se escribe sola (`lee`) y una
// frase dice qué pasó (`dice`). Con `predice`, antes de mover nada elige qué cree que va a pasar; al llegar a la meta se le
// dice si lo vio venir y por qué (predecir, mirar, explicar: así se corrige el error típico y no solo se marca).
//   SIM.modelos[nombre] = { alto, v, mandos: { k: { min, max, paso, et, rot? } }, calc(v) → lo que se deduce,
//                           dib(v, K, c) → SVG de 340 × alto, lee(v, c) → TeX, dice(v, c) → frase (≤ 110 letras) }
//   simHaz(nombre, texto, { v, mueve: [mandos], hasta: (c, v) → bool, sol: { k: valor }, predice: { q, ops, bien, porque } }, idea)
//   simMira(nombre, texto, v, momentos, idea)      la misma escena en una explicación que corre sola
//   xpSuma(id, { 'Capítulo que ya está': [pasos] })  añade práctica al final de un capítulo de una lección ya escrita
//   xpLinea(texto, { hitos: [[año, ficha]…], sobra, pista }, idea)   línea de tiempo que se arma arrastrando (Sociales)
// El paso es de tipo `simula` y se dibuja con el motor de `dibujo` (manijas, teclado, VIVA): un modelo nuevo solo trae datos.
const SIM = { modelos: {} };
const XP_SUMA = {};   // lecciones con práctica añadida (el empaquetador las reconoce por aquí)
const XP_CAMBIA = {};   // lecciones con pasos cambiados por xpCambia (también las reconoce el empaquetador)
const XP_CAMBIA_FALLA = [];   // lo que xpCambia no pudo cambiar: ma-hilo exige que quede vacía

// Cambia pasos de una explicación ya escrita (spec 2026-12-03-ma-hilo), sin tocar su archivo. La clave es un trozo del texto
// del paso viejo que aparece en un solo paso; el valor, el paso nuevo, una lista (para meter pasos antes o después) o una
// función (viejo) → paso | lista | null (null lo quita). Cada paso nuevo queda en el capítulo del viejo; si el viejo empezaba
// con «Tu turno.», el nuevo también. La clave '^' añade al principio (después de la primera explicación) y '$', antes del cierre.
function xpCambia(id, cambios) {
  const L = EXPLORA[id];
  if (!L) return void XP_CAMBIA_FALLA.push(`${id} no tiene explicación`);   // una prueba que carga solo parte de las explicaciones
  const turno = '**Tu turno.** ';
  for (const [clave, nuevo] of Object.entries(cambios)) {
    let i, quita = 1;
    if (clave === '^') { i = 1; quita = 0; } else if (clave === '$') { i = L.pasos.findIndex(p => p.tipo === 'cierre'); quita = 0; if (i < 0) i = L.pasos.length; } else {
      const hay = L.pasos.map((p, k) => ((p.texto || '').includes(clave) ? k : -1)).filter(k => k >= 0);
      if (hay.length !== 1) { XP_CAMBIA_FALLA.push(`«${clave}» aparece en ${hay.length} pasos de ${id}`); continue; }
      i = hay[0];
    }
    const viejo = quita ? L.pasos[i] : null, cap = viejo ? viejo.cap : (L.pasos[Math.max(0, i - 1)] || {}).cap || 0;
    const r = typeof nuevo === 'function' ? nuevo(viejo) : nuevo;
    const lista = (Array.isArray(r) ? r : [r]).filter(Boolean).map(p => {
      if (p === viejo) return p;
      const q = { ...p, cap: p.cap ?? cap };
      if (viejo && (viejo.texto || '').startsWith(turno) && q.texto && !q.texto.startsWith(turno) && q.tipo !== 'muestra') q.texto = turno + q.texto;
      return q;
    });
    L.pasos.splice(i, quita, ...lista);
  }
  const hilo = L.pasos.find(p => p.conecta);   // la lección que recuerda el paso del hilo es la que cuenta como anterior
  if (hilo && L.amplia) L.amplia.conecta = hilo.conecta;
  XP_CAMBIA[id] = (XP_CAMBIA[id] || 0) + 1;
}

function xpSuma(id, porCap) {
  const L = EXPLORA[id];
  if (!L) throw new Error(`xpSuma: ${id} no tiene explicación`);
  let n = 0;
  for (const [titulo, nuevos] of Object.entries(porCap)) {
    const c = L.caps.indexOf(titulo);
    if (c < 0 || c === L.caps.length - 1) throw new Error(`xpSuma: ${id} no tiene el capítulo «${titulo}» (o es el problema final)`);
    const fin = L.pasos.reduce((k, p, i) => (p.cap === c ? i : k), -1);
    L.pasos.splice(fin + 1, 0, ...nuevos.map(p => ({ ...p, cap: c, texto: `**Tu turno.** ${p.texto}` })));
    n += nuevos.length;
  }
  XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
}

const simCasi = (a, b) => Math.abs(a - b) < 1e-9;
const simX = x => String(Math.round(x * 100) / 100);                       // en TeX
const simV = x => simX(x).replace('-', '−');                               // en pantalla
const simMil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // 10 000

function simHaz(nombre, texto, o, idea) {
  const M = SIM.modelos[nombre];
  if (!M) throw new Error(`simHaz: no hay modelo «${nombre}»`);
  const manijas = (o.mueve || Object.keys(M.mandos)).map(k => ({ k, ...M.mandos[k] }));
  return { tipo: 'simula', sim: nombre, texto, idea, alto: M.alto + 54 * manijas.length + 6, sep: 54, v: { ...M.v, ...o.v }, manijas,
    dib: (v, K) => M.dib(v, K, M.calc(v)), lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    cumple: v => !!o.hasta(M.calc(v), v), sol: o.sol, predice: o.predice || null };
}
function simMira(nombre, texto, v, momentos, idea) {
  const M = SIM.modelos[nombre];
  return xpMira('dibujo', texto, { alto: M.alto, v: { ...M.v, ...v }, dib: (x, K) => M.dib(x, K, M.calc(x)) }, momentos, idea);
}

XP.simula = {
  ini: p => ({ v: { ...p.v }, pred: null }),
  ok: (s, p) => (!p.predice || s.pred != null) && p.cumple(s.v),
  sol: p => ({ v: { ...p.v, ...p.sol }, pred: p.predice ? p.predice.bien : null }),
  lee: (s, p) => p.lee(s.v),
  dice(s, p) {
    if (p.predice && s.pred == null) return 'Antes de mover nada, elige qué crees que va a pasar.';
    if (p.predice && p.cumple(s.v)) return `${s.pred === p.predice.bien ? 'Lo viste venir.' : 'No era eso.'} ${p.predice.porque}`;
    return p.dice(s.v);
  },
};

XPD.simula = (stage, p, s, api) => {
  const pre = p.predice;
  stage.innerHTML = `${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}">${tex(o)}</button>`).join('')}</div></div>` : ''}<div class="xs-esc"></div>`;
  const box = stage.lastElementChild;
  const pinta = () => {
    if (!pre) return;
    const fin = XP.simula.ok(s, p);
    stage.querySelectorAll('.xs-op').forEach((b, k) => {
      b.classList.toggle('on', s.pred === k); b.disabled = s.pred != null;
      b.classList.toggle('bien', fin && k === pre.bien); b.classList.toggle('mal', fin && s.pred === k && k !== pre.bien);
    });
    box.classList.toggle('xs-espera', s.pred == null); box.inert = s.pred == null;
  };
  const limpia = XPD.dibujo(box, p, { v: { ...s.v } }, { ...api, set(ns, vivo) { s = { ...s, v: ns.v }; api.set(s, vivo); if (!vivo) pinta(); } });
  stage.onclick = e => {
    const b = e.target.closest('.xs-op'); if (!b || s.pred != null) return;
    s = { ...s, pred: +b.dataset.k }; xpTick(); XS.pop(); api.set(s); pinta();
    box.querySelector('svg')?.focus?.({ preventScroll: true });
  };
  pinta();
  return () => limpia?.();
};

// ------------------------------------------------------------------------------------------------- línea de tiempo
// Los hitos van en su orden verdadero; las fichas salen revueltas. Los años ya están en la línea: se ordena por causa.
function xpLinea(texto, o, idea) {
  const n = o.hitos.length, w = Math.min(136, 480 / (n - 1) - 20), x = i => 50 + i * 240 / (n - 1), cx = i => xpClamp(x(i), w / 2 + 2, 338 - w / 2), y = i => (i % 2 ? 150 : 42);
  const fichas = o.hitos.map((_, i) => o.hitos[(i + 2) % n][1]);   // revueltas, siempre igual
  return xpHaz('fichas', texto, { linea: o.hitos, alto: 192, v: {}, pista: o.pista,
    slots: o.hitos.map((h, i) => ({ x: cx(i), y: y(i), w, h: 40 })),
    fichas: [...fichas, ...(o.sobra || [])], meta: o.hitos.map(h => h[1]),
    fondo: K => K.ar(16, 96, 326, 96, 'lm') + o.hitos.map((h, i) => K.l(x(i), i % 2 ? 96 : 62, x(i), i % 2 ? 130 : 96, 'la') + K.c(x(i), 96, 4.5, 'fA')
      + K.t(x(i), i % 2 ? 86 : 116, h[0], 's')).join(''),
    lee: q => (q.every((l, i) => l[0] === o.hitos[i][1]) ? `De ${o.hitos[0][0]} a ${o.hitos[n - 1][0]}: $${o.hitos[n - 1][0] - o.hitos[0][0]}$ años` : '') }, idea);
}

// ------------------------------------------------------------------------------------------------------- modelos
// Circuito de una pila y un bombillo: I = V / R, P = V · I.
SIM.modelos.circuito = {
  alto: 150, v: { V: 6, R: 3 },
  mandos: { V: { min: 1, max: 12, paso: 1, et: 'Voltaje de la pila (V)' }, R: { min: 1, max: 6, paso: 1, et: 'Resistencia (Ω)' } },
  calc: v => ({ I: v.V / v.R, P: v.V * v.V / v.R }),
  dib(v, K, c) {
    const luz = Math.min(1, c.I / 6), t = K.n(Math.max(0.22, 1.5 / c.I));
    let h = `<path class="xl la xv-fluye" d="M60 122 L60 34 L280 34 L280 122 Z" style="animation-duration:${t}s"/>`;
    h += K.r(46, 64, 28, 28, 'fop', 0) + K.l(46, 72, 74, 72) + K.l(53, 84, 67, 84, 'gr') + K.t(40, 83, `${v.V} V`, 's', 'end');
    h += K.r(138, 26, 64, 16, 'fop', 0) + K.pl([[138, 34], [146, 26], [158, 42], [170, 26], [182, 42], [194, 26], [202, 34]], 'lf') + K.t(170, 16, `${v.R} Ω`, 's tf');
    h += K.r(264, 62, 32, 32, 'fop', 0) + `<circle class="xf fG sn" cx="280" cy="78" r="${K.n(14 + 15 * luz)}" opacity="${K.n(0.12 + 0.4 * luz)}"/>` + K.c(280, 78, 13, 'fg');
    h += K.t(170, 76, 'corriente', 's tm') + VV.num(170, 104, simV(c.I), 'A') + K.t(170, 140, `potencia ${simV(c.P)} W`, 's tm');
    return h;
  },
  lee: (v, c) => `$I = \\dfrac{V}{R} = \\dfrac{${v.V}}{${v.R}} = ${simX(c.I)}\\ \\text{A}$`,
  dice: (v, c) => (c.I >= 4 ? 'Mucha corriente: el bombillo brilla fuerte.' : c.I <= 1 ? 'Poca corriente: el bombillo apenas alumbra.' : 'Más voltaje empuja más; más resistencia estorba más.'),
};

// Onda en una cuerda donde siempre viaja a 8 m/s: λ = v / f. Se ven 8 m de cuerda.
SIM.modelos.onda = {
  alto: 150, v: { f: 2, A: 2 },
  mandos: { f: { min: 1, max: 8, paso: 1, et: 'Frecuencia (ondas por segundo)' }, A: { min: 1, max: 4, paso: 1, et: 'Amplitud (cuadros)' } },
  calc: v => ({ lam: 8 / v.f }),
  dib(v, K, c) {
    const X = m => 20 + m * 37.5, y0 = 70, u = 12;
    let h = '';
    for (let k = -4; k <= 4; k++) h += K.l(20, y0 + k * u, 320, y0 + k * u, k ? 'ls' : 'lm d');
    const pts = []; for (let m = 0; m <= 8.001; m += 0.04) pts.push([X(m), y0 - v.A * u * Math.sin(2 * Math.PI * m / c.lam)]);
    h += VV.curva(pts) + K.cota(X(0), 130, X(c.lam), 130, '') + K.t(Math.max(52, (X(0) + X(c.lam)) / 2), 147, `una onda: ${simV(c.lam)} m`, 's');
    return h + K.t(320, 147, 'rapidez: 8 m/s', 's tm', 'end');
  },
  lee: (v, c) => `$\\lambda = \\dfrac{v}{f} = \\dfrac{8}{${v.f}} = ${simX(c.lam)}\\ \\text{m}$`,
  dice: v => `En 8 m caben ${v.f} ${v.f === 1 ? 'onda' : 'ondas'}. La amplitud cambia la altura, no la longitud.`,
};

// Un bloque en agua: flota si su densidad (masa entre volumen) es menor que 1 g/cm³.
SIM.modelos.flota = {
  alto: 160, v: { m: 60, vol: 100 },
  mandos: { m: { min: 20, max: 200, paso: 20, et: 'Masa del bloque (g)' }, vol: { min: 50, max: 200, paso: 50, et: 'Volumen del bloque (cm³)' } },
  calc: v => ({ d: v.m / v.vol, hunde: v.m / v.vol > 1 }),
  dib(v, K, c) {
    const lado = 26 + v.vol * 0.17, sup = 60, fondo = 152, top = c.hunde ? fondo - lado : sup - lado * (1 - c.d);
    let h = K.r(100, sup, 160, fondo - sup, 'fa sn', 0) + K.pl([[100, 40], [100, fondo], [260, fondo], [260, 40]]);
    h += K.r(180 - lado / 2, top, lado, lado, c.hunde ? 'fz' : 'fg', 5) + K.t(180, top + lado / 2 + 5, `${v.m} g`, 's');
    h += K.t(50, 62, 'densidad', 's tm') + VV.num(50, 92, simV(c.d)) + K.t(50, 110, 'g/cm³', 's tm');
    return h + K.t(300, 120, 'agua:', 's tm') + K.t(300, 136, '1 g/cm³', 's tm');
  },
  lee: (v, c) => `$d = \\dfrac{m}{V} = \\dfrac{${v.m}}{${v.vol}} = ${simX(c.d)}\\ \\text{g/cm}^3$`,
  dice: (v, c) => (c.hunde ? 'Más densa que el agua: se hunde hasta el fondo.' : simCasi(c.d, 1) ? 'Igual de densa que el agua: queda justo bajo la superficie.'
    : `Menos densa que el agua: flota, con el ${Math.round(c.d * 100)} % bajo el agua.`),
};

// La escala de pH: cada unidad es un factor de 10.
SIM.modelos.ph = {
  alto: 150, v: { pH: 7 },
  mandos: { pH: { min: 0, max: 14, paso: 1, et: 'pH de la sustancia' } },
  calc: v => ({ veces: 10 ** Math.abs(7 - v.pH), lado: v.pH < 7 ? 'ácida' : v.pH > 7 ? 'básica' : 'neutra' }),
  dib(v, K, c) {
    let h = '';
    for (let k = 0; k <= 14; k++) h += `<rect class="xf ${k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo'} sn" x="${20 + k * 20}" y="98" width="19" height="18" rx="3" opacity="${k === 7 ? 1 : K.n(0.2 + 0.8 * Math.abs(k - 7) / 7)}"/>`;
    const x = 29.5 + v.pH * 20;
    h += K.p([[x - 7, 84], [x + 7, 84], [x, 95]], 'fk') + K.t(20, 136, '0 · muy ácido', 's tm', 'start') + K.t(170, 136, '7', 's tm') + K.t(320, 136, 'muy básico · 14', 's tm', 'end');
    h += v.pH === 7 ? VV.num(170, 44, 'neutra') + K.t(170, 66, 'como el agua pura', 's tm')
      : VV.num(170, 44, `× ${simMil(c.veces)}`, '', v.pH < 7 ? 'tf' : 'ta') + K.t(170, 66, `veces más ${c.lado} que el agua pura`, 's tm');
    return h;
  },
  lee: v => (v.pH === 7 ? '$\\text{pH } 7$' : `$10^{${Math.abs(7 - v.pH)}} = ${simMil(10 ** Math.abs(7 - v.pH)).replace(/ /g, '\\,')}$`),
  dice: (v, c) => (v.pH === 7 ? 'Ni ácida ni básica. Cada paso que te alejes del 7 multiplica por 10.' : `A ${Math.abs(7 - v.pH)} ${Math.abs(7 - v.pH) === 1 ? 'paso' : 'pasos'} del 7: un 10 por cada paso. Es ${c.lado}.`),
};

// Ácido más base: cada H⁺ se junta con un OH⁻ y forma agua. Lo que sobra decide.
SIM.modelos.neutraliza = {
  alto: 150, v: { ac: 6, ba: 0 },
  mandos: { ac: { min: 1, max: 8, paso: 1, et: 'Gotas de ácido' }, ba: { min: 0, max: 10, paso: 1, et: 'Gotas de base' } },
  calc: v => ({ sobra: v.ac - v.ba, agua: Math.min(v.ac, v.ba) }),
  dib(v, K, c) {
    const tono = c.sobra > 0 ? 'ff' : c.sobra < 0 ? 'fa' : 'fo';
    let h = K.r(86, 50, 168, 90, `${tono} sn`, 0) + K.pl([[86, 30], [86, 140], [254, 140], [254, 30]]);
    for (let i = 0; i < Math.max(v.ac, v.ba); i++) {
      const x = 106 + (i % 5) * 32, y = 74 + Math.floor(i / 5) * 40, par = i < c.agua;
      h += K.c(x, y, 13, par ? 'fo' : c.sobra > 0 ? 'fF' : 'fA') + K.t(x, y + 4, par ? 'H₂O' : c.sobra > 0 ? 'H⁺' : 'OH⁻', `s${par ? '' : ' tc'}`);
    }
    return h + K.t(170, 22, c.sobra > 0 ? `sobran ${c.sobra} H⁺: ácida` : c.sobra < 0 ? `sobran ${-c.sobra} OH⁻: básica` : 'no sobra nada: neutra', '');
  },
  lee: (v, c) => `$${v.ac}\\ \\text{H}^+ + ${v.ba}\\ \\text{OH}^- \\to ${c.agua}\\ \\text{H}_2\\text{O}$`,
  dice: (v, c) => (c.sobra > 0 ? 'Cada gota de base apaga una de ácido. Todavía sobra ácido.' : c.sobra < 0 ? 'Te pasaste: ya no queda ácido y sobra base.' : 'Tantas de base como de ácido: todo se volvió agua (y sal).'),
};

// Cuadro de Punnett de un gen con dominancia completa. a, b: 0 = AA, 1 = Aa, 2 = aa.
const SIM_GEN = ['AA', 'Aa', 'aa'];
SIM.modelos.punnett = {
  alto: 170, v: { a: 1, b: 1 },
  mandos: { a: { min: 0, max: 2, paso: 1, et: 'Progenitor 1', rot: v => SIM_GEN[v.a] }, b: { min: 0, max: 2, paso: 1, et: 'Progenitor 2', rot: v => SIM_GEN[v.b] } },
  calc(v) {
    const hijos = [...SIM_GEN[v.a]].flatMap(x => [...SIM_GEN[v.b]].map(y => (x <= y ? x + y : y + x)));
    return { hijos, dom: hijos.filter(g => g.includes('A')).length };
  },
  dib(v, K, c) {
    const x0 = 96, y0 = 46, w = 62, hh = 52, A = [...SIM_GEN[v.a]], B = [...SIM_GEN[v.b]];
    let h = K.t(x0 - 46, y0 + hh + 5, 'P1', 's tm') + K.t(x0 + w, 14, 'P2', 's tm');
    B.forEach((g, j) => { h += K.t(x0 + (j + 0.5) * w, y0 - 10, g, 'b'); });
    A.forEach((g, i) => { h += K.t(x0 - 16, y0 + (i + 0.5) * hh + 6, g, 'b'); });
    c.hijos.forEach((g, k) => { const i = Math.floor(k / 2), j = k % 2; h += K.r(x0 + j * w + 2, y0 + i * hh + 2, w - 4, hh - 4, g.includes('A') ? 'fa' : 'ff', 8) + K.t(x0 + (j + 0.5) * w, y0 + (i + 0.5) * hh + 6, g, 'b'); });
    return h + VV.num(284, 76, `${c.dom} de 4`) + K.t(284, 94, 'dominante', 's tm') + VV.num(284, 132, `${4 - c.dom} de 4`, '', 'tf') + K.t(284, 150, 'recesivo', 's tm');
  },
  lee: (v, c) => `$\\text{${SIM_GEN[v.a]}} \\times \\text{${SIM_GEN[v.b]}}$ · dominante $\\tfrac{${c.dom}}{4}$ · recesivo $\\tfrac{${4 - c.dom}}{4}$`,
  dice: (v, c) => (c.dom === 4 ? 'Todos reciben al menos una A: todos muestran el rasgo dominante.' : c.dom === 0 ? 'Nadie tiene una A que dar: todos muestran el rasgo recesivo.'
    : `De cada 4 hijos se esperan ${c.dom} con el rasgo dominante y ${4 - c.dom} con el recesivo.`),
};

// Pirámide de energía: a cada nivel le llega la décima parte del anterior.
const SIM_NIVEL = ['Productores', 'Herbívoros', 'Carnívoros', 'Supercarnívoros'];
SIM.modelos.piramide = {
  alto: 170, v: { E: 10000, n: 1 },
  mandos: { E: { min: 1000, max: 10000, paso: 1000, et: 'Energía que captan los productores (kJ)', rot: v => `${v.E / 1000}k` }, n: { min: 1, max: 4, paso: 1, et: 'Nivel que miras' } },
  calc: v => ({ niv: [0, 1, 2, 3].map(k => v.E / 10 ** k), llega: v.E / 10 ** (v.n - 1) }),
  dib(v, K, c) {
    const cx = 216, an = [220, 164, 108, 62];
    let h = '';
    c.niv.forEach((e, k) => {
      const y = 132 - k * 40, w = an[k];
      h += K.r(cx - w / 2, y, w, 34, k === v.n - 1 ? 'fa' : 'fc', 7) + K.t(cx, y + 22, `${simMil(e)} kJ`, k === v.n - 1 ? '' : 's') + K.t(cx - w / 2 - 6, y + 22, SIM_NIVEL[k], `s${k === v.n - 1 ? '' : ' tm'}`, 'end');
      if (k) h += K.t(cx + w / 2 + 8, y + 22, '÷ 10', 's tf', 'start');
    });
    return h;
  },
  lee: (v, c) => (v.n === 1 ? `$${simMil(v.E).replace(/ /g, '\\,')}\\ \\text{kJ}$` : `$${simMil(v.E).replace(/ /g, '\\,')}${' \\div 10'.repeat(v.n - 1)} = ${simMil(c.llega).replace(/ /g, '\\,')}\\ \\text{kJ}$`),
  dice: (v, c) => (v.n === 1 ? 'Los productores captan la energía del sol. Sube de nivel y mira cuánta llega.' : `Al nivel ${v.n} llegan ${simMil(c.llega)} kJ: en cada paso se pierde el 90 % como calor.`),
};

// Gas en un cilindro con pistón: P = (T / 300) · (8 / V) atm. A 300 K y 4 L, 2 atm.
SIM.modelos.gas = {
  alto: 150, v: { V: 4, T: 300 },
  mandos: { V: { min: 1, max: 8, paso: 1, et: 'Volumen (L)' }, T: { min: 150, max: 600, paso: 150, et: 'Temperatura (K)' } },
  calc: v => ({ P: v.T / 300 * 8 / v.V }),
  dib(v, K, c) {
    const x0 = 24, w = v.V * 27, cal = v.T >= 450;
    let h = K.r(x0, 36, 232, 84, 'fc', 4) + K.r(x0, 36, w, 84, cal ? 'ff' : 'fa', 4);
    h += VV.particulas(x0 + 4, 40, w - 8, 76, 10, { r: 3.5, t: K.n(1.5 * Math.sqrt(300 / v.T)), a: 14, tono: cal ? 'fF' : 'fA' });
    h += K.r(x0 + w, 34, 10, 88, 'fz', 3) + K.l(x0 + w + 10, 78, 262, 78, 'gr') + K.t(x0 + 4, 140, `${v.V} L · ${v.T} K`, 's tm', 'start');
    return h + K.t(302, 60, 'presión', 's tm') + VV.num(302, 90, simV(c.P)) + K.t(302, 108, 'atm', 's tm');
  },
  lee: (v, c) => `$P \\cdot V = ${simX(c.P)} \\cdot ${v.V} = ${simX(c.P * v.V)}$`,
  dice: v => `A ${v.T} K, presión por volumen da ${simV(v.T / 300 * 8)} atm·L. Menos espacio, más choques.`,
};

// Dos empujes sobre un bloque: la fuerza neta entre la masa da la aceleración.
SIM.modelos.fuerzas = {
  alto: 150, v: { F1: 6, F2: 2, m: 2 },
  mandos: { F1: { min: 0, max: 10, paso: 1, et: 'Empuje a la derecha (N)' }, F2: { min: 0, max: 10, paso: 1, et: 'Empuje a la izquierda (N)' }, m: { min: 1, max: 5, paso: 1, et: 'Masa del bloque (kg)' } },
  calc: v => ({ neta: v.F1 - v.F2, a: (v.F1 - v.F2) / v.m }),
  dib(v, K, c) {
    const w = 36 + v.m * 8, y = 104;
    let h = VV.suelo(y) + VV.bloque(170, y, w, 40, `${v.m} kg`);
    if (v.F1) h += VV.flecha(170 + w / 2 + 2, y - 20, 170 + w / 2 + 2 + v.F1 * 9.5, y - 20, 'la') + K.t(170 + w / 2 + 6 + v.F1 * 4.7, y - 28, `${v.F1} N`, 's ta');
    if (v.F2) h += VV.flecha(170 - w / 2 - 2, y - 20, 170 - w / 2 - 2 - v.F2 * 9.5, y - 20, 'lf') + K.t(170 - w / 2 - 6 - v.F2 * 4.7, y - 28, `${v.F2} N`, 's tf');
    h += c.neta ? VV.flecha(170, 126, 170 + c.neta * 9.5, 126, 'lg') + K.t(170 + c.neta * 4.7, 144, `neta: ${Math.abs(c.neta)} N`, 's tg') : K.t(170, 140, 'fuerza neta: 0 N', 's tg');
    return h + K.t(170, 26, `aceleración: ${simV(c.a)} m/s²`, '');
  },
  lee: (v, c) => `$a = \\dfrac{F_{\\text{neta}}}{m} = \\dfrac{${v.F1} - ${v.F2}}{${v.m}} = ${simX(c.a)}\\ \\text{m/s}^2$`,
  dice: (v, c) => (c.neta === 0 ? 'Los empujes se anulan: el bloque no cambia su movimiento.' : `Gana el empuje a la ${c.neta > 0 ? 'derecha' : 'izquierda'}: el bloque acelera hacia allá.`),
};

// Un carro de 2 kg baja sin roce desde 10 m (g = 10): la potencial se vuelve cinética y la suma no cambia.
SIM.modelos.energia = {
  alto: 170, v: { h: 10 },
  mandos: { h: { min: 0, max: 10, paso: 0.5, et: 'Altura del carro (m)' } },
  calc: v => ({ Ep: 20 * v.h, Ec: 200 - 20 * v.h, vel: Math.sqrt(20 * (10 - v.h)) }),
  dib(v, K, c) {
    const Y = h => 150 - h * 11.5, X = h => 26 + Math.acos(xpClamp(2 * h / 10 - 1, -1, 1)) / Math.PI * 150;
    const pts = []; for (let h = 10; h >= -0.001; h -= 0.25) pts.push([X(h), Y(h)]);
    let h = K.pl([[14, Y(10)], ...pts, [196, Y(0)]], 'gr') + K.l(X(v.h), Y(v.h), X(v.h), 150, 'lm d') + K.l(14, 152, 196, 152, 'lm');
    h += VV.bola(X(v.h), Y(v.h) - 10, 9, 'fA') + K.t(Math.min(170, X(v.h) + 16), Math.max(16, Y(v.h) - 16), `${simV(v.h)} m`, 's', 'start');
    h += VV.barra(214, 44, 112, 12, c.Ep / 200, 'fG', 'Potencial', `${simV(c.Ep)} J`) + VV.barra(214, 92, 112, 12, c.Ec / 200, 'fA', 'Cinética', `${simV(c.Ec)} J`);
    return h + K.t(214, 132, 'Total: 200 J', 's tm', 'start') + K.t(214, 152, `Rapidez: ${Math.round(c.vel * 10) / 10} m/s`, 's', 'start');
  },
  lee: (v, c) => `$E_p + E_c = ${simX(c.Ep)} + ${simX(c.Ec)} = 200\\ \\text{J}$`,
  dice: v => (v.h === 10 ? 'Arriba y quieto: toda la energía es potencial.' : v.h === 0 ? 'Abajo: toda se volvió cinética. Va a su máxima rapidez.' : 'Lo que pierde de potencial lo gana de cinética: la suma no cambia.'),
};

// Hielo a −40 °C en la estufa: sube, se queda en 0 mientras se derrite, sube y se queda en 100 mientras hierve.
SIM.modelos.calienta = {
  alto: 170, v: { t: 0 },
  mandos: { t: { min: 0, max: 12, paso: 1, et: 'Minutos en la estufa' } },
  calc(v) {
    const t = v.t, T = t <= 1 ? -40 + 40 * t : t <= 5 ? 0 : t <= 9 ? (t - 5) * 25 : 100;   // el hielo se calienta más rápido que el agua
    return { T, plano: (t > 1 && t < 5) || t > 9, estado: t <= 1 ? 'sólido' : t < 5 ? 'se derrite' : t <= 9 ? 'líquido' : 'hierve',
      sueltas: xpClamp(Math.round((t - 1) * 9 / 4), 0, 9), gas: xpClamp(Math.round((t - 9) * 3), 0, 9) };
  },
  dib(v, K, c) {
    const T = t => SIM.modelos.calienta.calc({ t }).T, px = t => 160 + t * 13.5, py = g => 136 - (g + 20) * 0.78;
    let h = K.pl([[18, 46], [18, 150], [112, 150], [112, 46]]);
    for (let i = 0; i < 9 - c.sueltas; i++) h += K.c(42 + (i % 3) * 23, 136 - Math.floor(i / 3) * 23, 9, 'fa');
    if (c.sueltas - c.gas > 0) h += VV.particulas(22, 96, 86, 50, c.sueltas - c.gas, { r: 8, a: 7, t: 2.2, tono: 'fa', semilla: 3 });
    if (c.gas) h += VV.particulas(22, 50, 86, 50, c.gas, { r: 6, a: 16, t: 0.9, tono: 'ff', semilla: 7 });
    h += K.t(65, 30, `${simV(c.T)} °C`, 'b') + K.t(65, 166, c.estado, 's tm');
    h += K.l(160, 152, 326, 152, 'lm') + K.l(160, 152, 160, 30, 'lm') + K.l(160, py(0), 322, py(0), 'ls') + K.l(160, py(100), 322, py(100), 'ls');
    h += K.t(154, py(0) + 4, '0', 's tm', 'end') + K.t(154, py(100) + 4, '100', 's tm', 'end') + K.t(326, 168, 'minutos', 's tm', 'end') + K.t(164, 24, '°C', 's tm', 'start');
    const todo = [], hecho = [];
    for (let t = 0; t <= 12; t++) { todo.push([px(t), py(T(t))]); if (t <= v.t) hecho.push([px(t), py(T(t))]); }
    return h + K.pl(todo, 'lm d') + (hecho.length > 1 ? VV.curva(hecho) : '') + VV.punto(px(v.t), py(c.T), c.plano ? 'fG' : 'fA');
  },
  lee: (v, c) => `$${simX(c.T)}\\ ^{\\circ}\\text{C}$ · ${c.estado}`,
  dice: (v, c) => (c.plano ? 'Tramo plano: el calor sigue entrando, pero se gasta en soltar las partículas.' : v.t === 5 ? 'Ya todo es líquido: desde aquí la temperatura vuelve a subir.'
    : v.t === 9 ? 'Llegó a 100 °C: empieza a hervir.' : 'La temperatura sube: las partículas se agitan cada vez más.'),
};

// Mercado de un producto: se piden 12 − p (+ 2 por cada punto de ganas) y se ofrecen p (+ 2 por cada punto de cosecha).
SIM.modelos.mercado = {
  alto: 190, v: { p: 9, dem: 0, ofe: 0 },
  mandos: { p: { min: 2, max: 10, paso: 1, et: 'Precio (miles de pesos)' }, dem: { min: -2, max: 2, paso: 1, et: 'Ganas de comprar' }, ofe: { min: -2, max: 2, paso: 1, et: 'Tamaño de la cosecha' } },
  calc(v) {
    const qd = Math.max(0, 12 - v.p + 2 * v.dem), qs = Math.max(0, v.p + 2 * v.ofe);
    return { qd, qs, dif: qs - qd, eq: 6 + v.dem - v.ofe };
  },
  dib(v, K, c) {
    const E = VV.ejes(52, 168, 250, 148, { xmax: 16, ymax: 12, xl: 'cantidad', yl: 'precio' });
    const linea = f => { const l = []; for (let p = 0; p <= 12; p += 0.5) { const q = f(p); if (q >= 0 && q <= 16) l.push([E.px(q), E.py(p)]); } return l; };
    const D = linea(p => 12 - p + 2 * v.dem), O = linea(p => p + 2 * v.ofe), y = E.py(v.p);
    let h = E.h + VV.curva(D, 'lf gr') + VV.curva(O, 'la gr') + K.t(D.at(-1)[0] + 8, D.at(-1)[1] + 4, 'demanda', 's tf', 'start') + K.t(O[0][0] + 10, O[0][1] + (O[0][1] > 160 ? -6 : 4), 'oferta', 's ta', 'start');
    h += K.l(52, y, 302, y, 'lm d') + K.t(46, y + 4, v.p, 's', 'end');
    if (c.dif) h += K.l(E.px(c.qd), y, E.px(c.qs), y, 'lg gr') + K.t(xpClamp((E.px(c.qd) + E.px(c.qs)) / 2, 90, 280), y - 9, c.dif > 0 ? `sobran ${c.dif}` : `faltan ${-c.dif}`, 's tg');
    return h + K.c(E.px(c.qd), y, 5.5, 'fF') + K.c(E.px(c.qs), y, 5.5, 'fA') + (c.dif ? '' : VV.punto(E.px(c.qs), y, 'fG'));
  },
  lee: (v, c) => `Se ofrecen $${c.qs}$ y se piden $${c.qd}$${c.dif ? ` · ${c.dif > 0 ? 'sobran' : 'faltan'} $${Math.abs(c.dif)}$` : ''}`,
  dice: (v, c) => (c.dif > 0 ? 'Sobra producto: para venderlo, los vendedores bajan el precio.' : c.dif < 0 ? 'Falta producto: hay quien paga más, y el precio sube.' : 'Se ofrece justo lo que se pide: este es el precio de equilibrio.'),
};
;
//#archivo js/explora-simula-2.js
// Explora · segunda tanda de modelos del kit SIM (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.

// Mezclar agua caliente (80 °C) con fría (20 °C): la mezcla queda en el promedio que pesa cada cantidad.
SIM.modelos.mezcla = {
  alto: 160, v: { a: 2, b: 2 },
  mandos: { a: { min: 1, max: 4, paso: 1, et: 'Vasos de agua caliente (80 °C)' }, b: { min: 1, max: 4, paso: 1, et: 'Vasos de agua fría (20 °C)' } },
  calc: v => ({ T: (80 * v.a + 20 * v.b) / (v.a + v.b) }),
  dib(v, K, c) {
    const vaso = (x, n, cls, t) => K.r(x - 26, 132 - n * 22, 52, n * 22, `${cls} sn`, 0) + K.pl([[x - 26, 34], [x - 26, 132], [x + 26, 132], [x + 26, 34]]) + K.t(x, 150, t, 's tm');
    const f = (c.T - 20) / 60;
    let h = vaso(52, v.a, 'ff', '80 °C') + vaso(130, v.b, 'fa', '20 °C') + VV.flecha(166, 90, 206, 90, 'lm');
    h += K.r(222, 132 - (v.a + v.b) * 11, 96, (v.a + v.b) * 11, 'fa sn', 0) + `<rect class="xf ff sn" x="222" y="${K.n(132 - (v.a + v.b) * 11)}" width="96" height="${(v.a + v.b) * 11}" opacity="${K.n(f)}"/>`;
    return h + K.pl([[222, 34], [222, 132], [318, 132], [318, 34]]) + VV.num(270, 28, simV(c.T), '°C') + K.t(270, 150, 'la mezcla', 's tm');
  },
  lee: (v, c) => `$\\dfrac{${v.a} \\cdot 80 + ${v.b} \\cdot 20}{${v.a} + ${v.b}} = ${simX(c.T)}\\ ^{\\circ}\\text{C}$`,
  dice: (v, c) => (v.a === v.b ? 'Cantidades iguales: queda justo en la mitad, 50 °C.' : `Hay más agua ${v.a > v.b ? 'caliente' : 'fría'}: la mezcla queda más cerca de ${v.a > v.b ? 80 : 20} °C.`),
};

// Ósmosis: una célula con 5 de sal por dentro. El agua va hacia donde hay más sal.
SIM.modelos.osmosis = {
  alto: 160, v: { fuera: 1 },
  mandos: { fuera: { min: 0, max: 10, paso: 1, et: 'Sal en el agua de afuera' } },
  calc: v => ({ neto: 5 - v.fuera, r: 34 + (5 - v.fuera) * 3.2 }),
  dib(v, K, c) {
    let h = K.r(20, 14, 200, 136, 'fc', 10) + VV.particulas(26, 20, 188, 124, v.fuera * 2, { r: 2.6, a: 4, t: 3, tono: 'fF', semilla: 5 });
    h += K.c(120, 82, c.r, 'fa') + VV.particulas(120 - c.r * 0.6, 82 - c.r * 0.6, c.r * 1.2, c.r * 1.2, 10, { r: 2.6, a: 3, t: 3, tono: 'fF', semilla: 9 });
    if (c.neto > 0) h += VV.flecha(34, 82, 120 - c.r - 4, 82, 'la') + VV.flecha(206, 82, 120 + c.r + 4, 82, 'la');
    if (c.neto < 0) h += VV.flecha(120 - c.r - 2, 82, 30, 82, 'la') + VV.flecha(120 + c.r + 2, 82, 210, 82, 'la');
    h += K.t(280, 40, 'sal adentro', 's tm') + VV.num(280, 68, '5') + K.t(280, 100, 'sal afuera', 's tm') + VV.num(280, 128, v.fuera, '', 'tf');
    return h;
  },
  lee: (v, c) => (c.neto === 0 ? 'Igual de salado adentro y afuera' : `El agua ${c.neto > 0 ? 'entra' : 'sale'}: hay más sal ${c.neto > 0 ? 'adentro' : 'afuera'}`),
  dice: (v, c) => (c.neto === 0 ? 'Entra tanta agua como sale: la célula conserva su tamaño.' : c.neto > 0 ? 'Afuera hay menos sal: el agua entra y la célula se hincha.' : 'Afuera hay más sal: el agua sale y la célula se arruga.'),
};

// Un rayo de luz llega a una superficie: se refleja con el mismo ángulo y, si abajo hay otro material, se dobla al entrar.
SIM.modelos.rayo = {
  alto: 170, v: { i: 30, n: 1 },
  mandos: { i: { min: 10, max: 80, paso: 10, et: 'Ángulo con que llega (grados)' }, n: { min: 1, max: 2, paso: 0.5, et: 'Cuánto frena la luz el material de abajo' } },
  calc: v => ({ refl: v.i, refr: v.n === 1 ? v.i : Math.round(Math.asin(Math.sin(v.i * Math.PI / 180) / v.n) * 18000 / Math.PI) / 100 }),
  dib(v, K, c) {
    const O = [170, 86], L = 74, g = a => a * Math.PI / 180;
    const P = (a, s) => [O[0] + s * L * Math.sin(g(a)), O[1] - L * Math.cos(g(a))];   // punto arriba, a `a` grados de la normal
    const A = P(v.i, -1), B = P(c.refl, 1), C = [O[0] + L * Math.sin(g(c.refr)), O[1] + L * Math.cos(g(c.refr))];
    let h = K.r(20, 86, 300, 80, v.n > 1 ? 'fa sn' : 'fc sn', 0) + K.l(20, 86, 320, 86) + K.l(170, 8, 170, 164, 'lm d');
    h += VV.flecha(A[0], A[1], O[0], O[1], 'lg') + K.t(A[0] - 6, A[1] + 4, 'llega', 's tm', 'end');
    if (v.n > 1) h += VV.flecha(O[0], O[1], B[0], B[1], 'lg') + K.t(B[0] + 6, B[1] + 4, `rebota a ${simV(c.refl)}°`, 's', 'start');   // sin cambio de material no hay superficie que refleje
    h += VV.flecha(O[0], O[1], C[0], C[1], v.n > 1 ? 'la' : 'lm') + K.t(Math.min(C[0] + 8, 250), Math.min(162, C[1] + 2), `sigue a ${Math.round(c.refr)}°`, 's', 'start');
    return h + K.t(28, 104, v.n > 1 ? (v.n > 1.5 ? 'cristal denso' : 'vidrio') : 'aire', 's tm', 'start') + K.t(28, 78, 'aire', 's tm', 'start') + K.t(164, 162, 'normal', 's tm', 'end');
  },
  lee: (v, c) => (v.n === 1 ? `Llega a $${v.i}^{\\circ}$ y sigue derecho` : '') || `Llega a $${v.i}^{\\circ}$ · rebota a $${v.i}^{\\circ}$ · entra a $${Math.round(c.refr)}^{\\circ}$`,
  dice: v => (v.n === 1 ? 'Abajo también hay aire: no hay superficie que la refleje ni la doble, y la luz sigue derecho.' : 'Al entrar a un material que la frena, la luz se acerca a la normal.'),
};

// Un átomo: los protones dicen qué elemento es; los neutrones, su masa; los electrones, su carga.
const SIM_ELEM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'];
const SIM_ELEMN = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón'];
SIM.modelos.atomo = {
  alto: 160, v: { p: 1, n: 0, e: 1 },
  mandos: { p: { min: 1, max: 10, paso: 1, et: 'Protones' }, n: { min: 0, max: 10, paso: 1, et: 'Neutrones' }, e: { min: 0, max: 10, paso: 1, et: 'Electrones' } },
  calc: v => ({ sim: SIM_ELEM[v.p], nombre: SIM_ELEMN[v.p], masa: v.p + v.n, carga: v.p - v.e }),
  dib(v, K, c) {
    const cx = 110, cy = 80, pos = (k, r0) => { const a = k * 2.4, r = r0 * Math.sqrt((k + 0.5) / 20); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    let h = `<circle class="xl lm d" cx="${cx}" cy="${cy}" r="46"/><circle class="xl lm d" cx="${cx}" cy="${cy}" r="66"/>`;
    for (let k = 0; k < v.p + v.n; k++) { const q = pos(k, 30); h += K.c(q[0], q[1], 5.5, k < v.p ? 'fF' : 'fz'); }
    for (let k = 0; k < v.e; k++) { const dentro = k < 2, m = dentro ? Math.min(2, v.e) : v.e - 2, a = (dentro ? k : k - 2) / m * 2 * Math.PI - 1.2, r = dentro ? 46 : 66; h += K.c(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, 'fA'); }
    const carga = c.carga === 0 ? '' : `${Math.abs(c.carga) > 1 ? Math.abs(c.carga) : ''}${c.carga > 0 ? '+' : '−'}`;
    h += VV.num(268, 62, c.sim) + K.t(240, 44, c.masa, 's', 'end') + K.t(296, 44, carga, 's tf', 'start') + K.t(268, 86, c.nombre, 's tm');
    return h + K.t(268, 112, `masa ${c.masa}`, 's') + K.t(268, 132, c.carga === 0 ? 'neutro' : `ion ${carga}`, `s${c.carga ? ' tf' : ''}`);
  },
  lee: (v, c) => `$^{${c.masa}}\\text{${c.sim}}$ · masa $${v.p} + ${v.n} = ${c.masa}$ · carga $${v.p} - ${v.e} = ${c.carga}$`,
  dice: (v, c) => `Con ${v.p} ${v.p === 1 ? 'protón' : 'protones'} es ${c.nombre}. ${c.carga === 0 ? 'Tantos electrones como protones: neutro.' : c.carga > 0 ? 'Le faltan electrones: ion positivo.' : 'Le sobran electrones: ion negativo.'}`,
};

// Diluir: los gramos de soluto no cambian; al agregar agua baja la concentración.
SIM.modelos.diluye = {
  alto: 160, v: { g: 40, V: 2 },
  mandos: { g: { min: 10, max: 60, paso: 10, et: 'Soluto (g)' }, V: { min: 1, max: 6, paso: 1, et: 'Volumen de la disolución (L)' } },
  calc: v => ({ conc: v.g / v.V }),
  dib(v, K, c) {
    const top = 140 - v.V * 17;
    let h = K.r(60, top, 110, v.V * 17, 'fc sn', 0) + `<rect class="xf fA sn" x="60" y="${top}" width="110" height="${v.V * 17}" opacity="${K.n(Math.min(0.9, 0.08 + c.conc / 70))}"/>`;
    h += VV.particulas(64, top + 4, 102, v.V * 17 - 8, v.g / 5, { r: 2.6, a: 5, t: 2.6, tono: 'fk', semilla: 4 }) + K.pl([[60, 30], [60, 140], [170, 140], [170, 30]]);
    for (let k = 1; k <= 6; k++) h += K.l(170, 140 - k * 17, 178, 140 - k * 17, 'lm') + (k % 2 ? '' : K.t(182, 144 - k * 17, `${k} L`, 's tm', 'start'));
    return h + K.t(270, 50, 'concentración', 's tm') + VV.num(270, 82, simV(c.conc)) + K.t(270, 102, 'g por litro', 's tm') + K.t(115, 156, `${v.g} g de soluto`, 's');
  },
  lee: (v, c) => `$C = \\dfrac{\\text{soluto}}{\\text{volumen}} = \\dfrac{${v.g}}{${v.V}} = ${simX(c.conc)}\\ \\text{g/L}$`,
  dice: v => `Los ${v.g} g siguen ahí: con más agua quedan más repartidos, y con menos, más juntos.`,
};

// Inflación: un salario de 10 canastas. Si los precios suben más que el salario, alcanza para menos.
SIM.modelos.precios = {
  alto: 160, v: { s: 0, i: 10 },
  mandos: { s: { min: 0, max: 20, paso: 5, et: 'Cuánto sube el salario (%)' }, i: { min: 0, max: 20, paso: 5, et: 'Cuánto suben los precios (%)' } },
  calc: v => ({ alcanza: Math.round(1000 * (100 + v.s) / (100 + v.i)) / 100 }),
  dib(v, K, c) {
    let h = VV.barra(30, 34, 170, 14, (100 + v.s) / 125, 'fA', 'Salario', `${100 + v.s}`) + VV.barra(30, 78, 170, 14, (100 + v.i) / 125, 'fF', 'Precio de 10 canastas', `${100 + v.i}`);
    for (let k = 0; k < 12; k++) { const lleno = xpClamp(c.alcanza - k, 0, 1), x = 34 + k * 14.5; h += K.r(x, 118, 11, 22, 'fc', 3) + (lleno > 0 ? `<rect class="xf fG sn" x="${x}" y="${K.n(140 - 22 * lleno)}" width="11" height="${K.n(22 * lleno)}" rx="2"/>` : ''); }
    return h + K.t(30, 110, 'Canastas que alcanzas a comprar', 's tm', 'start') + VV.num(272, 82, simV(c.alcanza), '', c.alcanza < 10 ? 'tf' : 'ta') + K.t(272, 102, 'canastas', 's tm') + K.t(272, 124, 'antes: 10', 's tm');
  },
  lee: (v, c) => `$10 \\times \\dfrac{${100 + v.s}}{${100 + v.i}} = ${simX(c.alcanza)}$ canastas`,
  dice: (v, c) => (c.alcanza < 10 ? 'Los precios subieron más que el salario: hay más plata, pero alcanza para menos.' : c.alcanza > 10 ? 'El salario subió más que los precios: alcanza para más.' : 'Subieron igual: alcanza para lo mismo que antes.'),
};

// Interés: 100 mil pesos a una tasa anual. El simple suma lo mismo cada año; el compuesto multiplica.
SIM.modelos.interes = {
  alto: 180, v: { r: 10, t: 0 },
  mandos: { t: { min: 0, max: 10, paso: 1, et: 'Años' }, r: { min: 5, max: 20, paso: 5, et: 'Tasa anual (%)' } },
  calc: v => ({ simple: 100 + v.r * v.t, comp: Math.round(100 * (1 + v.r / 100) ** v.t * 10) / 10 }),
  dib(v, K) {
    const E = VV.ejes(46, 158, 200, 132, { xmax: 10, ymax: 700, xl: 'años' }), f = t => 100 * (1 + v.r / 100) ** t, s = t => 100 + v.r * t;
    const S = [], C = []; for (let t = 0; t <= 10; t++) { S.push([E.px(t), E.py(s(t))]); C.push([E.px(t), E.py(f(t))]); }
    let h = E.h + K.pl(S, 'lm d') + K.pl(C, 'lm d') + VV.curva(S.slice(0, v.t + 1), 'lg gr') + VV.curva(C.slice(0, v.t + 1), 'la gr');
    h += K.c(E.px(v.t), E.py(s(v.t)), 5, 'fG') + K.c(E.px(v.t), E.py(f(v.t)), 5, 'fA') + K.l(46, E.py(200), 246, E.py(200), 'ls') + K.t(40, E.py(200) + 4, '200', 's tm', 'end') + K.t(40, E.py(100) + 4, '100', 's tm', 'end');
    return h + K.t(294, 44, 'compuesto', 's ta') + VV.num(294, 72, simV(Math.round(f(v.t)))) + K.t(294, 108, 'simple', 's tg') + VV.num(294, 136, simV(s(v.t)), '', 'tg');
  },
  lee: (v, c) => `Simple: $100 + ${v.r} \\cdot ${v.t} = ${c.simple}$ · compuesto: $100 \\cdot ${simX(1 + v.r / 100)}^{${v.t}} = ${simX(c.comp)}$`,
  dice: (v, c) => (v.t === 0 ? 'Año cero: los dos empiezan en 100 mil. Avanza los años.' : v.t === 1 ? 'El primer año ganan lo mismo. La diferencia aparece después.' : `El compuesto ya le lleva ${simV(Math.round((c.comp - c.simple) * 10) / 10)} mil al simple: gana interés sobre el interés.`),
};

// Cinco datos en una recta: cuatro quietos (4, 5, 6, 7) y uno que se mueve. La media se deja jalar; la mediana, casi no.
SIM.modelos.media = {
  alto: 150, v: { x: 8 },
  mandos: { x: { min: 0, max: 20, paso: 1, et: 'El quinto dato' } },
  calc(v) { const d = [4, 5, 6, 7, v.x].sort((a, b) => a - b); return { media: (22 + v.x) / 5, mediana: d[2] }; },
  dib(v, K, c) {
    const X = x => 30 + x * 14;
    let h = K.l(30, 100, 310, 100, 'lm');
    for (let x = 0; x <= 20; x += 5) h += K.l(X(x), 96, X(x), 104, 'lm') + K.t(X(x), 120, x, 's tm');
    for (const x of [4, 5, 6, 7]) h += K.c(X(x), 88, 7, 'fz');
    h += K.c(X(v.x), [4, 5, 6, 7].includes(v.x) ? 72 : 88, 7, 'fF');
    h += K.l(X(c.media), 36, X(c.media), 100, 'la') + K.t(xpClamp(X(c.media), 60, 280), 28, `media ${simV(c.media)}`, 's ta');
    return h + K.l(X(c.mediana), 52, X(c.mediana), 100, 'lg d') + K.t(xpClamp(X(c.mediana), 60, 280), 144, `mediana ${c.mediana}`, 's tg');
  },
  lee: (v, c) => `$\\dfrac{4 + 5 + 6 + 7 + ${v.x}}{5} = ${simX(c.media)}$ · el del centro: $${c.mediana}$`,
  dice: (v, c) => (v.x > 9 ? 'Un dato lejano jala la media hacia él; la mediana sigue en el centro del grupo.' : v.x < 3 ? 'Un dato muy bajo también jala la media; la mediana casi no se entera.' : 'Con los datos juntos, la media y la mediana quedan cerca.'),
};
;
//#archivo js/explora-mapa.js
// Explora · mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.
// El texto se lee arriba, oración por oración, y abajo se arma su esqueleto: la tesis, las razones que la sostienen («porque»),
// lo que diría quien no está de acuerdo («aunque») y la respuesta («pero»). Se toca una oración y luego su casilla, o se arrastra.
//   { oraciones: [{ t, rol, nota }] }   rol: 'tesis' | 'razon' | 'objecion' | 'respuesta', o nada si no entra al mapa (el tema,
//   un ejemplo, un adorno): esas llevan `nota`, que dice por qué no sostienen nada. Al llenar el mapa con algo fuera de sitio,
//   esa casilla tiembla, se explica el error y la oración vuelve al texto.
const XP_ROL = { tesis: ['Tesis', 'lo que se quiere que aceptes'], razon: ['Razón', 'porque'], objecion: ['Contraargumento', 'aunque'], respuesta: ['Respuesta', 'pero'] };
const xpMapaNodos = p => Object.keys(XP_ROL).flatMap(r => p.oraciones.filter(o => o.rol === r).map(() => r));

XP.mapa = {
  ini: p => ({ n: xpMapaNodos(p).map(() => -1) }),
  ok(s, p) {
    const N = xpMapaNodos(p);
    return new Set(s.n).size === N.length && N.every((r, i) => s.n[i] >= 0 && p.oraciones[s.n[i]].rol === r);
  },
  sol(p) {
    const usadas = new Set();
    return { n: xpMapaNodos(p).map(r => { const k = p.oraciones.findIndex((o, i) => o.rol === r && !usadas.has(i)); usadas.add(k); return k; }) };
  },
  lee: () => '',
  dice(s, p) {
    const f = s.n.filter(x => x < 0).length;
    if (f === s.n.length) return 'Toca una oración y luego su casilla del mapa, o arrástrala hasta ella.';
    if (f) return f === 1 ? 'Falta una casilla.' : `Faltan ${f} casillas.`;
    return XP.mapa.ok(s, p) ? 'Lee el mapa de arriba abajo: así se sostiene la tesis.' : 'Algo quedó fuera de sitio.';
  },
  // Por qué la oración k no va en una casilla de rol r.
  falla(p, k, r) {
    const o = p.oraciones[k];
    if (o.nota) return o.nota;
    return { tesis: 'Esa es la tesis: lo que el texto quiere que aceptes. Va arriba.', razon: 'Esa responde «¿por qué?»: es una razón que sostiene la tesis.',
      objecion: 'Eso es lo que diría quien no está de acuerdo: un contraargumento.', respuesta: 'Esa contesta al contraargumento: va después del «pero».' }[o.rol]
      || `Esa oración no es ${XP_ROL[r][0].toLowerCase()}: no sostiene nada, solo acompaña.`;
  },
};

XPD.mapa = (stage, p, s, api) => {
  const N = xpMapaNodos(p), esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let sel = null, malas = [], timer = 0, dedo = null, arrastro = false;
  stage.innerHTML = `<div class="xm"><p class="xm-texto">${p.oraciones.map((o, k) => `<button type="button" class="xm-o" data-o="${k}"><b>${k + 1}</b>${esc(o.t)}</button>`).join(' ')}</p>
    <div class="xm-mapa">${N.map((r, i) => `<div class="xm-rama r-${r}">${r === 'tesis' ? '' : `<i>${XP_ROL[r][1]}</i>`}<button type="button" class="xm-nodo" data-n="${i}"><span class="xm-rol">${XP_ROL[r][0]}</span><span class="xm-en"></span></button></div>`).join('')}</div></div>`;
  const root = stage.firstChild;
  // En el celular el mapa puede quedar más abajo que la pantalla: lo que sigue se trae a la vista.
  const mira = q => root.querySelector(q)?.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
  function pinta() {
    root.querySelectorAll('.xm-o').forEach(b => { const k = +b.dataset.o; b.classList.toggle('usada', s.n.includes(k)); b.classList.toggle('sel', sel === k); b.setAttribute('aria-pressed', sel === k); });
    root.querySelectorAll('.xm-nodo').forEach(b => {
      const i = +b.dataset.n, k = s.n[i];
      b.classList.toggle('llena', k >= 0); b.classList.toggle('mal', malas.includes(i));
      b.lastElementChild.innerHTML = k >= 0 ? `<b>${k + 1}</b>${esc(p.oraciones[k].t)}` : '';
      b.setAttribute('aria-label', `${XP_ROL[N[i]][0]}: ${k >= 0 ? p.oraciones[k].t : 'vacía'}`);
    });
    root.classList.toggle('lleva', sel != null);
  }
  // Lo que quedó fuera de sitio sigue a la vista, con su explicación, hasta el siguiente toque; entonces vuelve al texto.
  const marca = () => { malas = N.map((r, j) => (s.n[j] >= 0 && p.oraciones[s.n[j]].rol === r ? -1 : j)).filter(j => j >= 0); api.nota(XP.mapa.falla(p, s.n[malas[0]], N[malas[0]])); };
  const devuelve = () => { if (!malas.length) return; s = { n: s.n.map((x, j) => (malas.includes(j) ? -1 : x)) }; malas = []; api.nota(''); api.set(s); };
  function pon(k, i) {
    devuelve();
    const n = s.n.map(x => (x === k ? -1 : x));
    if (i >= 0) n[i] = k;
    sel = null; s = { n }; xpTick(); XS.pop(); api.nota(''); api.set(s); pinta();
    if (n.includes(-1)) mira('.xm-o:not(.usada)');
    if (!n.includes(-1) && !XP.mapa.ok(s, p)) {
      XS.nope(); marca(); pinta();
      root.closest('.xp-step')?.querySelector('.xp-nota')?.scrollIntoView?.({ block: 'nearest' });   // la explicación del error, a la vista
    }
  }
  root.onclick = e => {
    if (arrastro) { arrastro = false; return; }
    const o = e.target.closest('.xm-o'), nodo = e.target.closest('.xm-nodo');
    if (o) { const k = +o.dataset.o; if (malas.length) { devuelve(); pinta(); } if (s.n.includes(k)) return pon(k, -1); sel = sel === k ? null : k; XS.tick(2); pinta(); if (sel != null) mira('.xm-nodo:not(.llena)'); return; }
    if (!nodo) return;
    const i = +nodo.dataset.n;
    if (sel != null) pon(sel, i); else if (malas.length) { devuelve(); pinta(); } else if (s.n[i] >= 0) pon(s.n[i], -1);
  };
  // Arrastrar una oración hasta su casilla.
  root.onpointerdown = e => { const b = e.target.closest('.xm-o'); if (!b || dedo || s.n.includes(+b.dataset.o)) return; dedo = { id: e.pointerId, k: +b.dataset.o, b, x: e.clientX, y: e.clientY, g: null }; };
  const mueve = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    if (!dedo.g) {
      if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
      dedo.g = document.createElement('div'); dedo.g.className = 'xm-fantasma'; dedo.g.textContent = `${dedo.k + 1} · ${p.oraciones[dedo.k].t}`;
      document.body.appendChild(dedo.g); dedo.b.classList.add('sel');
    }
    e.preventDefault();
    dedo.g.style.left = `${e.clientX / zk()}px`; dedo.g.style.top = `${e.clientY / zk()}px`;   // píxeles de la interfaz (zoom en computador)
    const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    root.querySelectorAll('.sobre').forEach(x => x !== q && x.classList.remove('sobre'));
    if (q && root.contains(q)) q.classList.add('sobre');
    const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
    if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
  };
  const deja = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const d = dedo; dedo = null;
    root.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
    if (!d.g) return;
    d.g.remove(); arrastro = true; setTimeout(() => { arrastro = false; }, 60);
    const q = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    if (q && root.contains(q)) pon(d.k, +q.dataset.n); else pinta();
  };
  window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
  pinta();
  if (!s.n.includes(-1) && !XP.mapa.ok(s, p)) setTimeout(() => { marca(); pinta(); }, 0);   // se volvió a un mapa lleno y equivocado: se explica otra vez
  return () => { clearTimeout(timer); dedo?.g?.remove(); window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); };
};
;
//#archivo js/explora-charla.js
// Explora · inglés en situación (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-mapa.js.
// El idioma del examen pasa en lugares: alguien pregunta en un paradero, un aviso cuelga en una piscina. Dos escenas:
//   charla    una conversación con huecos; se arrastra (o se toca) la respuesta natural a cada hueco.
//             { lugar: { en, es }, quien: [nombre, nombre], turnos: [{ de, t, es } | { de, hueco }], fichas: [{ t, es, ok | nota }] }
//             `ok`: el hueco donde va; sin `ok` es la respuesta que suena parecida y no contesta: su `nota` dice por qué.
//   letrero   avisos que se cuelgan en el lugar donde se verían.
//             { lugares: [clave de XP_LUGAR…], avisos: [{ t, es, ok, clave, nota }] }   `clave`: la palabra que delata el lugar.
// Lo que queda fuera de sitio tiembla, se explica y vuelve con el siguiente toque. Al acertar aparece el sentido en español.
const XP_LUGAR = {
  library: { en: 'library', es: 'biblioteca', d: 'M12 7v12M12 7c-2-1.5-5-2-8-2v12c3 0 6 .5 8 2 2-1.5 5-2 8-2V5c-3 0-6 .5-8 2z' },
  pool: { en: 'swimming pool', es: 'piscina', d: 'M3 16c2 0 2-1.5 4.5-1.5S10 16 12 16s2-1.5 4.5-1.5S19 16 21 16M3 20c2 0 2-1.5 4.5-1.5S10 20 12 20s2-1.5 4.5-1.5S19 20 21 20M8 12V5a2 2 0 0 1 4 0M14 12V5a2 2 0 0 1 4 0M8 9h6' },
  restaurant: { en: 'restaurant', es: 'restaurante', d: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 2-2 6 0 9v9' },
  market: { en: 'market', es: 'plaza de mercado', d: 'M4 10h16l-2 10H6zM8 10l4-6 4 6' },
  aquarium: { en: 'aquarium', es: 'acuario', d: 'M3 12c3-5 9-5 13 0-4 5-10 5-13 0zM16 12l5-4v8zM7.5 11h.01' },
  park: { en: 'park', es: 'parque', d: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 14v7M5 21h14' },
  hospital: { en: 'hospital', es: 'hospital', d: 'M5 21V5h14v16M3 21h18M12 8v6M9 11h6' },
  hotel: { en: 'hotel', es: 'hotel', d: 'M3 18v-8M3 14h18v4M21 18v-6a3 3 0 0 0-3-3h-7v5M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z' },
  shop: { en: 'clothes shop', es: 'tienda de ropa', d: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2' },
  airport: { en: 'airport', es: 'aeropuerto', d: 'M3 14l18-6-2 4-5 2-3 6-2-1 1-5-4 1-2 2z' },
};

// La situación dibujada (piezas XLAB): un letrero que nombra el lugar, lo que hay allí y las dos personas que hablan, con la
// ropa del color de sus globos. `XP_ESCENA[clave] = [fondo, texto del letrero, tipo de letrero, edificio u objeto]`.
const XP_ESCENA = {
  paradero: ['ciudad', 'BUS STOP', 'azul'], colegio: ['campo', 'SCHOOL', 'verde', 'colegio'], tienda: ['mesa', 'SHOP', 'rojo'],
  ropa: ['mesa', 'CLOTHES', 'azul'], cafe: ['mesa', 'CAFÉ', 'verde'], calle: ['ciudad', 'MAIN STREET', 'verde', 'casa'],
  medico: ['lab', 'DOCTOR', 'azul'], club: ['campo', 'SPORTS CLUB', 'rojo'], casa: ['campo', 'HOME', 'metal', 'casa'], mercado: ['ciudad', 'MARKET', 'peligro'],
};
const XP_ROPA = ['#2f6fd0', '#e0782a'];
function xpEscena(clave) {
  const E = XP_ESCENA[clave];
  if (!E || typeof XLAB === 'undefined') return '';
  const [fondo, texto, tipo, edif] = E, yM = 86, w = Math.max(74, texto.length * 8 + 26);
  return `<svg class="xp-svg xd xc-foto" viewBox="0 0 340 108" role="img" aria-label="${texto}">${XLAB.foto((edif ? XLAB.edificio(276, yM + 4, 92, edif) : '')
    + XLAB.aviso(16, 12, w, 30, [texto], tipo, { poste: yM - 38 }) + XLAB.persona(150, yM + 12, 0.82, XP_ROPA[0]) + XLAB.persona(206, yM + 12, 0.82, XP_ROPA[1]), 108, fondo, yM)}</svg>`;
}

// Lógica común: piezas (fichas o avisos) que van a un destino (hueco o lugar). Estado: d[pieza] = destino o −1.
function xpEncaja(piezas, destinos, textos) {
  const T = {
    ini: p => ({ d: piezas(p).map(() => -1) }),
    ok: (s, p) => piezas(p).every((f, k) => (f.ok == null ? s.d[k] < 0 : s.d[k] === f.ok)),
    sol: p => ({ d: piezas(p).map(f => (f.ok == null ? -1 : f.ok)) }),
    lee: () => '',
    llenos: (s, p) => new Set(s.d.filter(x => x >= 0)).size === destinos(p),
    falla: (p, k) => piezas(p)[k].nota || textos.otra,
    dice(s, p) {
      const f = destinos(p) - new Set(s.d.filter(x => x >= 0)).size;
      if (f === destinos(p)) return textos.empieza;
      if (f) return f === 1 ? textos.una : textos.varias.replace('#', f);
      return T.ok(s, p) ? textos.bien : 'Algo quedó fuera de sitio.';
    },
  };
  return T;
}
const xpTurnosHuecos = p => p.turnos.filter(x => x.hueco != null).length;
XP.charla = xpEncaja(p => p.fichas, xpTurnosHuecos, { otra: 'Esa respuesta sirve, pero para otra pregunta de la conversación.',
  empieza: 'Toca una respuesta y luego su hueco en la conversación, o arrástrala.', una: 'Falta un hueco.', varias: 'Faltan # huecos.',
  bien: 'Así suena natural. Debajo de cada frase quedó lo que quiere decir.' });
XP.letrero = xpEncaja(p => p.avisos, p => p.lugares.length, { otra: 'Ese aviso se vería en otro lugar: busca la palabra que lo delata.',
  empieza: 'Toca un aviso y luego el lugar donde lo verías, o arrástralo.', una: 'Falta un lugar.', varias: 'Faltan # lugares.',
  bien: 'Cada aviso en su lugar. La palabra resaltada es la que lo delata.' });

// La interacción común: `pieza` y `destino` son selectores; `pinta()` redibuja la piel.
function xpEncajaUI(root, tipo, p, estado, api, pinta) {
  const T = XP[tipo], P = tipo === 'charla' ? p.fichas : p.avisos;
  const U = { s: estado, sel: null, malas: [] };
  let dedo = null, arrastro = false, fallos = 0;
  const en = t => U.s.d.indexOf(t);   // la pieza que hay en el destino t
  const marca = () => { U.malas = P.map((f, k) => (U.s.d[k] >= 0 && U.s.d[k] !== f.ok ? k : -1)).filter(k => k >= 0); api.nota(++fallos > 1 && p.pista ? p.pista : T.falla(p, U.malas[0])); };   // al segundo tropiezo, la pista
  const devuelve = () => { if (!U.malas.length) return; U.s = { d: U.s.d.map((x, k) => (U.malas.includes(k) ? -1 : x)) }; U.malas = []; api.nota(''); api.set(U.s); };
  const mira = q => root.querySelector(q)?.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
  function pon(k, t) {
    devuelve();
    const d = U.s.d.map((x, j) => (j === k ? t : x === t && t >= 0 ? -1 : x));
    U.sel = null; U.s = { d }; xpTick(); XS.pop(); api.nota(''); api.set(U.s);
    if (T.llenos(U.s, p) && !T.ok(U.s, p)) { XS.nope(); marca(); root.closest('.xp-step')?.querySelector('.xp-nota')?.scrollIntoView?.({ block: 'nearest' }); }
    pinta(U);
    if (!T.llenos(U.s, p)) mira('.xc-f');
  }
  root.onclick = e => {
    if (arrastro) { arrastro = false; return; }
    const f = e.target.closest('.xc-f'), d = e.target.closest('[data-t]');
    if (U.malas.length) { devuelve(); pinta(U); if (!f) return; }
    if (f && !f.closest('[data-t]')) { const k = +f.dataset.k; U.sel = U.sel === k ? null : k; XS.tick(2); pinta(U); if (U.sel != null) mira('[data-t]:not(.llena)'); return; }
    if (!d) return;
    const t = +d.dataset.t;
    if (U.sel != null) pon(U.sel, t); else if (en(t) >= 0) pon(en(t), -1);
  };
  root.onpointerdown = e => { const b = e.target.closest('.xc-f'); if (!b || dedo || b.closest('[data-t]')) return; dedo = { id: e.pointerId, k: +b.dataset.k, b, x: e.clientX, y: e.clientY, g: null }; };
  const mueve = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    if (!dedo.g) {
      if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
      dedo.g = document.createElement('div'); dedo.g.className = 'xm-fantasma xc-fantasma'; dedo.g.textContent = P[dedo.k].t;
      document.body.appendChild(dedo.g); dedo.b.classList.add('sel');
    }
    e.preventDefault();
    dedo.g.style.left = `${e.clientX / zk()}px`; dedo.g.style.top = `${e.clientY / zk()}px`;   // píxeles de la interfaz (zoom en computador)
    const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]');
    root.querySelectorAll('.sobre').forEach(x => x !== q && x.classList.remove('sobre'));
    if (q && root.contains(q)) q.classList.add('sobre');
    const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
    if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
  };
  const deja = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const d = dedo; dedo = null;
    root.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
    if (!d.g) return;
    d.g.remove(); arrastro = true; setTimeout(() => { arrastro = false; }, 60);
    const q = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]');
    if (q && root.contains(q)) pon(d.k, +q.dataset.t); else pinta(U);
  };
  window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
  pinta(U);
  // Se volvió a un paso lleno y equivocado: se explica otra vez (después de que el reproductor escriba su frase; no cuenta como otro fallo).
  if (T.llenos(U.s, p) && !T.ok(U.s, p)) setTimeout(() => { fallos--; marca(); pinta(U); }, 0);
  return () => { dedo?.g?.remove(); window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); };
}
const xpEsc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const xpFichaHTML = (f, k, U, cls = '') => `<button type="button" class="xc-f ${cls}${U.sel === k ? ' sel' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-k="${k}" aria-pressed="${U.sel === k}">${xpEsc(f.t)}</button>`;

XPD.charla = (stage, p, s, api) => {
  stage.innerHTML = `<div class="xc-ch">${xpEscena(p.escena)}<div class="xc-lugar"><b>${xpEsc(p.lugar.en)}</b><span>${xpEsc(p.lugar.es)}</span></div><div class="xc-chat"></div><div class="xc-band"></div></div>`;
  const root = stage.firstChild, chat = root.querySelector('.xc-chat'), band = root.querySelector('.xc-band');
  return xpEncajaUI(root, 'charla', p, s, api, U => {
    const hecho = XP.charla.ok(U.s, p);
    root.classList.toggle('hecho', hecho); root.classList.toggle('lleva', U.sel != null);
    chat.innerHTML = p.turnos.map(x => {
      const quien = `<em>${xpEsc(p.quien[x.de])}</em>`;
      if (x.hueco == null) return `<div class="xc-b de${x.de}">${quien}<p>${xpEsc(x.t)}</p><small class="xc-es">${xpEsc(x.es)}</small></div>`;
      const k = U.s.d.indexOf(x.hueco), f = p.fichas[k];
      return `<div class="xc-b de${x.de} xc-hueco${f ? ' llena' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-t="${x.hueco}" role="button" tabindex="0" aria-label="${f ? xpEsc(f.t) : 'Hueco: falta la respuesta'}">${quien}<p>${f ? xpEsc(f.t) : '…'}</p>${f ? `<small class="xc-es">${xpEsc(f.es)}</small>` : ''}</div>`;
    }).join('');
    band.innerHTML = p.fichas.map((f, k) => (U.s.d[k] >= 0 ? '' : xpFichaHTML(f, k, U))).join('');
    chat.querySelectorAll('[data-t]').forEach(b => { b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; });
  });
};

XPD.letrero = (stage, p, s, api) => {
  stage.innerHTML = '<div class="xc-le"><div class="xc-lugares"></div><div class="xc-band"></div></div>';
  const root = stage.firstChild, lug = root.children[0], band = root.children[1];
  const resalta = a => { const i = a.t.toLowerCase().indexOf(a.clave.toLowerCase()); return i < 0 ? xpEsc(a.t) : `${xpEsc(a.t.slice(0, i))}<mark>${xpEsc(a.t.slice(i, i + a.clave.length))}</mark>${xpEsc(a.t.slice(i + a.clave.length))}`; };
  return xpEncajaUI(root, 'letrero', p, s, api, U => {
    const hecho = XP.letrero.ok(U.s, p);
    root.classList.toggle('hecho', hecho); root.classList.toggle('lleva', U.sel != null);
    lug.innerHTML = p.lugares.map((g, t) => {
      const L = XP_LUGAR[g], k = U.s.d.indexOf(t), a = p.avisos[k];
      return `<div class="xc-lug${a ? ' llena' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-t="${t}" role="button" tabindex="0" aria-label="${L.en}: ${a ? xpEsc(a.t) : 'sin aviso'}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${L.d}"/></svg><b>${L.en}</b><span>${L.es}</span>
        <div class="xc-colg">${a ? `<p class="xc-aviso">${hecho ? resalta(a) : xpEsc(a.t)}</p><small class="xc-es">${xpEsc(a.es)}</small>` : ''}</div></div>`;
    }).join('');
    band.innerHTML = p.avisos.map((a, k) => (U.s.d[k] >= 0 ? '' : xpFichaHTML(a, k, U, 'xc-aviso'))).join('');
    lug.querySelectorAll('[data-t]').forEach(b => { b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; });
  });
};
;
//#archivo js/explora-icf-ma-cuentas.js
// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): explicación de cada lección, desde el
// valor de cada cifra hasta los primos, paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-cuentas.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-cuentas.js.
{
  const R = Math.round, clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);

  // =================================================================================================== 1 · valor posicional
  // Casillas de la tabla de posiciones, centradas: rótulos arriba, cifra dentro. luz: la columna encendida.
  const posiciones = (K, rot, cifras, y, luz = -1, paso = 70) => rot.map((t, i) => {
    const x = 170 + (i - (rot.length - 1) / 2) * paso, w = paso - 8;
    return K.t(x, y - 8, t, i === luz ? 's tg' : 's tm') + K.r(x - w / 2, y, w, 46, i === luz ? 'fg' : 'fc', 8) + K.t(x, y + 32, cifras[i] ?? '', 'B');
  }).join('');
  const lugar = (v, K) => {
    const f = R(v.f);
    const pie = ['', '3 centenas: 300', '5 decenas: 50', '2 unidades: 2'][f] || '';
    return posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['3', '5', '2'] : [], 36, f - 1) +
      K.t(170, 118, pie, 'tg') + K.f(v.s, K.t(170, 160, '300 + 50 + 2 = 352', 'b ta'));
  };
  const cero = (v, K) => posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['4', v.z > 0.5 ? '0' : '', '8'] : [], 36, v.f > 0.5 ? 0 : v.z > 0.5 ? 1 : -1) +
    K.f(v.q, K.r(96, 104, 148, 30, 'ff', 8) + K.t(170, 124, 'sin la columna: 48', '')) + K.f(v.z, K.t(170, 154, 'el número es 408', 'b ta')) +
    K.f(v.g, K.r(96, 166, 148, 30, 'fc', 8) + K.t(170, 186, '480 es otro número', 'tg'));
  const compara = (v, K) => {
    const X = i => 110 + i * 40, f = R(v.f), A = '2847', B = '2874';
    let h = ['UM', 'C', 'D', 'U'].map((t, i) => K.t(X(i), 20, t, 's tm')).join('');
    if (f) h += K.r(X(f - 1) - 17, 32, 34, 76, f === 3 ? 'fg' : 'fa', 6);
    h += K.f(v.a, [0, 1, 2, 3].map(i => K.t(X(i), 58, A[i], 'b') + K.t(X(i), 96, B[i], 'b')).join(''));
    return h + K.f(v.r, K.t(170, 136, '2 874 > 2 847', 'b to')) + K.f(v.m, K.r(98, 150, 144, 30, 'fc', 8) + K.t(170, 170, '1 000 > 999', 'ta'));
  };
  // Recta entre dos marcas grandes para redondear. d: distancias; r: resultado; t: el segundo caso.
  const redondeaEn = (n, lo, hi, res, extra) => (v, K) => {
    const X = m => 40 + (m - lo) / (hi - lo) * 260, y = 100, mitad = (lo + hi) / 2;
    let h = K.l(30, y, 310, y, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i * (hi - lo) / 10), y - 4, X(lo + i * (hi - lo) / 10), y + 4, 'lm');
    h += K.f(v.b, K.l(X(lo), y - 9, X(lo), y + 9, 'la gr') + K.l(X(hi), y - 9, X(hi), y + 9, 'la gr') + K.t(X(lo), 128, mil(lo), 'ta') + K.t(X(hi), 128, mil(hi), 'ta'));
    h += K.f(v.a, K.c(X(n), y, 6, 'fG') + K.t(X(n), 70, mil(n), 'b tg'));
    h += K.f(v.m, K.l(X(mitad), y - 9, X(mitad), y + 9, 'lf gr') + K.t(X(mitad), 148, `mitad ${mil(mitad)}`, 's tf'));
    h += K.f(v.d, K.l(X(lo), 84, X(n) - 4, 84, 'lf') + K.l(X(n) + 4, 84, X(hi), 84, 'la') + K.t((X(lo) + X(n)) / 2, 52, `a ${mil(n - lo)}`, 's tf') + K.t((X(n) + X(hi)) / 2, 52, `a ${mil(hi - n)}`, 's ta'));
    return h + K.f(v.r, K.t(170, 174, `${mil(n)} ≈ ${mil(res)}`, 'b to')) + K.f(v.t, K.t(170, 24, extra, 's tg'));
  };

  // Diez en uno: unidades, barra, placa y millar.
  const agrupa = (v, K) => {
    let h = '';
    for (let i = 0; i < 10; i++) h += K.f(clip(v.u - i), K.r(20 + i * 16, 16, 12, 12, 'ff', 2));
    h += K.t(190, 27, 'unidades', 's tm', 'start');
    let barra = K.r(20, 46, 156, 14, 'fg', 2);
    for (let i = 1; i < 10; i++) barra += K.l(20 + i * 15.6, 46, 20 + i * 15.6, 60, 'lr');
    h += K.f(v.b, barra + K.t(190, 58, '1 decena: 10', 's tg', 'start'));
    let placa = K.r(20, 74, 84, 84, 'fa', 3);
    for (let i = 1; i < 10; i++) placa += K.l(20 + i * 8.4, 74, 20 + i * 8.4, 158, 'lr') + K.l(20, 74 + i * 8.4, 104, 74 + i * 8.4, 'lr');
    h += K.f(v.p, placa + K.t(120, 102, '1 centena: 100', 'ta', 'start'));
    h += K.f(v.m, Array.from({ length: 10 }, (_, i) => K.r(20 + i * 15, 174, 12, 18, 'fa', 2)).join('') + K.t(190, 188, '1 millar: 1 000', 's ta', 'start'));
    return h + K.f(v.r, K.t(120, 140, 'siempre diez en uno', 's tg', 'start'));
  };
  // Siete columnas, hasta los millones, y los grupos de tres.
  const grandes = (v, K) => {
    const X = i => 38 + i * 44, D = '4206053', f = R(v.f);
    let h = ['Mill', 'CM', 'DM', 'UM', 'C', 'D', 'U'].map((t, i) => K.f(i > 3 ? 1 : i === 0 ? v.m : v.a, K.t(X(i), 38, t, 's tm'))).join('');
    D.split('').forEach((c, i) => {
      const g = i === 0 ? 1 : i < 4 ? 2 : 3;
      h += K.r(X(i) - 19, 50, 38, 42, f === g ? 'fg' : 'fc', 6) + K.f(v.g, K.t(X(i), 79, c, 'b'));
    });
    h += K.f(v.g, [[0, 0], [1, 3], [4, 6]].map(([a, b]) => K.l(X(a) - 17, 104, X(b) + 17, 104, 'la gr')).join(''));
    return h + K.t(170, 140, ['', 'cuatro millones', 'doscientos seis mil', 'cincuenta y tres'][f] || '', 'b ta');
  };

  xpLec('icf-ma-cuentas-1', [
    ['El lugar de cada cifra',
      xpMira('dibujo', 'En un número, cada cifra **vale según el lugar** que ocupa. Miremos el 352.', { dib: lugar, v: { a: 0, f: 0, s: 0 }, alto: 178 }, [
        ['Este número es 352. Tiene tres cifras, cada una en su casilla.', { a: 1 }, '$352$'],
        ['El 2 está a la derecha: son 2 unidades, dos cosas sueltas.', { f: 3 }, '$2 \\cdot 1 = 2$'],
        ['El 5 está en las decenas: son 5 grupos de diez, o sea 50.', { f: 2 }, '$5 \\cdot 10 = 50$'],
        ['El 3 está en las centenas: son 3 grupos de cien, o sea 300.', { f: 1 }, '$3 \\cdot 100 = 300$'],
        ['Juntos son 300 más 50 más 2. Eso es descomponer un número.', { f: 0, s: 1 }, '$352 = 300 + 50 + 2$'],
      ], 'Cada cifra vale según su lugar: unidades, decenas (grupos de diez) y centenas (grupos de cien).'),
      xpHaz('casillas', '¿Cuánto vale cada cifra de $847$?', { filas: [{ tex: '$\\text{el 8}$', r: '800' }, { tex: '$\\text{el 4}$', r: '40' }, { tex: '$\\text{el 7}$', r: '7' }], fichas: ['800', '40', '7', '8', '4', '70'], pista: 'Mira en qué columna está cada cifra: centenas, decenas o unidades.' },
        '$847 = 800 + 40 + 7$.'),
      xpHaz('fichas', 'Escribe «doscientos sesenta y nueve»: una cifra en cada columna.', { slots: fila('centenas', 'decenas', 'unidades'), fichas: ['2', '6', '9', '0', '200', '60'], meta: ['2', '6', '9'], alto: 96, pista: 'En cada columna cabe una sola cifra, no el valor completo.' },
        'Doscientos sesenta y nueve se escribe 269.')],
    ['El cero guarda el puesto',
      xpMira('dibujo', 'Cuando una columna queda **vacía**, se escribe un **0**. Sin él el número cambia.', { dib: cero, v: { a: 0, q: 0, z: 0, f: 0, g: 0 }, alto: 204 }, [
        ['Queremos 4 centenas y 8 unidades, sin ninguna decena.', { a: 1 }],
        ['Si se borra la columna vacía, queda 48: un número muy distinto.', { q: 1 }, '$48$'],
        ['El 0 se escribe para decir: aquí no hay decenas.', { q: 0, z: 1 }, '$408$'],
        ['Así el 4 se queda en las centenas y vale 400.', { f: 1 }, '$408 = 400 + 8$'],
        ['Cuidado: 480 es otro. Ahí el 8 está en las decenas.', { g: 1 }, '$480 \\ne 408$'],
      ], 'El 0 marca una columna vacía y mantiene a las demás cifras en su lugar.'),
      xpHaz('casillas', 'Escribe el número que forman.', { filas: [{ tex: '$\\text{7 centenas y 1 unidad}$', r: '701' }, { tex: '$\\text{7 centenas y 1 decena}$', r: '710' }], fichas: ['701', '710', '71', '7 001', '17'], pista: 'Hay tres columnas. La que no se nombra lleva 0.' },
        '701 tiene cero decenas y 710 tiene cero unidades.')],
    ['Comparar números',
      xpMira('dibujo', 'Para saber cuál es **mayor** se comparan las cifras **de izquierda a derecha**.', { dib: compara, v: { a: 0, f: 0, r: 0, m: 0 }, alto: 188 }, [
        ['¿Cuál es mayor, 2 847 o 2 874? Los dos tienen cuatro cifras.', { a: 1 }],
        ['Se empieza por la izquierda: miles contra miles. Empate en 2.', { f: 1 }],
        ['Centenas: 8 contra 8. Siguen empatados.', { f: 2 }],
        ['Decenas: 4 contra 7. Aquí se decide: gana el 7.', { f: 3 }, '$4 < 7$'],
        ['Entonces 2 874 es mayor. El signo > se lee «es mayor que».', { r: 1 }, '$2\\,874 > 2\\,847$'],
        ['Y si uno tiene más cifras, es mayor: 1 000 le gana a 999.', { m: 1 }, '$1\\,000 > 999$'],
      ], 'Gana el que tiene más cifras; con las mismas, la primera columna distinta, de izquierda a derecha.'),
      xpHaz('fichas', 'Ordena de menor a mayor: $5\\,900$, $599$ y $5\\,090$.', { slots: fila('menor', 'medio', 'mayor'), fichas: ['5 900', '599', '5 090', '509'], meta: ['599', '5 090', '5 900'], alto: 96, pista: 'Primero cuenta las cifras. Entre los de cuatro cifras, compara las centenas.' },
        '$599 < 5\\,090 < 5\\,900$.')],
    ['Redondear',
      xpMira('dibujo', '**Redondear** es cambiar un número por una marca cercana y sencilla, como una centena.', { dib: redondeaEn(368, 300, 400, 400, '350 ≈ 400: en la mitad se sube'), v: { a: 0, b: 0, m: 0, d: 0, r: 0, t: 0 }, alto: 186 }, [
        ['Tenemos 368 y queremos decir más o menos cuántos son.', { a: 1 }, '$368$'],
        ['Está entre 300 y 400: son las dos centenas que lo encierran.', { b: 1 }],
        ['La mitad del camino entre ellas es 350.', { m: 1 }, '$350$'],
        ['368 queda a 68 de 300 y a 32 de 400: está más cerca de 400.', { d: 1 }],
        ['Redondeado a la centena es 400. El signo ≈ se lee «aproximadamente».', { r: 1 }, '$368 \\approx 400$'],
        ['Si cae justo en la mitad, como 350, por acuerdo se sube.', { t: 1 }, '$350 \\approx 400$'],
      ], 'Busca las dos marcas que encierran el número y escoge la más cercana; en la mitad exacta, se sube.'),
      xpHaz('casillas', 'Redondea cada número a la **decena**.', { filas: [{ tex: '$84$', r: '80' }, { tex: '$126$', r: '130' }, { tex: '$355$', r: '360' }], fichas: ['80', '90', '130', '120', '360', '350'], pista: 'Las decenas vecinas terminan en 0. Mira si el número pasó la mitad, que termina en 5.' },
        '$84 \\approx 80$, $126 \\approx 130$ y $355 \\approx 360$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una colecta hay 4 billetes de mil, 3 monedas de cien y 6 de un peso. Pon el total.', { slots: fila('total'), fichas: ['4 306', '436', '4 360', '4 036'], meta: ['4 306'], alto: 96, pista: 'Mil, cien y uno son columnas distintas. Falta una columna: ¿cuál lleva 0?' },
        '$4\\,000 + 300 + 6 = 4\\,306$ pesos.')],
  ], 'Cada cifra vale por su lugar; el cero guarda el puesto; se compara desde la izquierda y se redondea a la marca más cercana.');

  xpAmplia('icf-ma-cuentas-1', {
    conecta: null,
    desde: [
      ['Desde cero: contar de a diez',
        xpMira('dibujo', 'Para contar muchas cosas se hacen **grupos de diez**. Diez grupos forman uno más grande.', { dib: agrupa, v: { u: 0, b: 0, p: 0, m: 0, r: 0 }, alto: 200 }, [
          ['Contar piedritas de una en una cansa. Cada una es una unidad.', { u: 10 }, '$10 \\text{ unidades}$'],
          ['Diez sueltas se amarran en un grupo: eso es una decena.', { b: 1 }, '$10 \\text{ unidades} = 1 \\text{ decena}$'],
          ['Diez decenas juntas forman una placa: una centena, cien.', { p: 1 }, '$10 \\cdot 10 = 100$'],
          ['Y diez centenas juntas forman un millar: mil.', { m: 1 }, '$10 \\cdot 100 = 1\\,000$'],
          ['Siempre es igual: diez de un tamaño hacen uno del siguiente.', { r: 1 }],
        ], 'Diez unidades son una decena, diez decenas una centena y diez centenas un millar.'),
        xpHaz('casillas', 'Cambia de tamaño con grupos de diez.', { filas: [{ tex: '$\\text{30 unidades, en decenas}$', r: '3' }, { tex: '$\\text{5 centenas, en unidades}$', r: '500' }, { tex: '$\\text{2 millares, en centenas}$', r: '20' }], fichas: ['3', '500', '20', '300', '50', '200'], pista: 'Cada vez que pasas a un tamaño mayor, diez se vuelven uno; al revés, uno se vuelve diez.' },
          '30 unidades son 3 decenas; 5 centenas son 500; 2 millares son 20 centenas.')],
    ],
    despues: [
      ['Más difícil: miles y millones',
        xpMira('dibujo', 'Los lugares siguen creciendo. Para leer un número grande se parte en **grupos de tres**.', { dib: grandes, v: { a: 0, m: 0, g: 0, f: 0 }, alto: 164 }, [
          ['Después del millar vienen las decenas y las centenas de mil.', { a: 1 }],
          ['Y mil millares forman un millón.', { m: 1 }, '$1\\,000 \\cdot 1\\,000 = 1\\,000\\,000$'],
          ['Para leer, se agrupan las cifras de tres en tres desde la derecha.', { g: 1 }, '$4\\,206\\,053$'],
          ['El primer grupo es 4: se dice «cuatro millones».', { f: 1 }],
          ['El segundo es 206: «doscientos seis mil».', { f: 2 }],
          ['El último es 053: «cincuenta y tres». El número se lee todo seguido.', { f: 3 }],
        ], 'Se agrupa de a tres desde la derecha: millones, miles y unidades. El cero sigue guardando su puesto.'),
        xpHaz('casillas', 'Escribe con cifras.', { filas: [{ tex: '$\\text{dos millones ochenta mil}$', r: '2 080 000' }, { tex: '$\\text{novecientos mil quince}$', r: '900 015' }], fichas: ['2 080 000', '2 000 080', '900 015', '900 150', '2 800 000'], pista: 'Cada grupo después del primero tiene tres cifras. Rellena con ceros lo que no se nombra.' },
          '$2\\,080\\,000$ y $900\\,015$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una bodega guarda tornillos: 7 millares, 5 decenas y 2 unidades. ¿Cuántos tornillos son?', { letras: ABCD, paras: [['752'], ['7 520'], ['7 052'], ['70 052']] }, [
        ['No se nombran centenas: esa columna va con 0.', {}, '$7\\,000 + 50 + 2$'],
        ['La A saltó el cero: 752 no tiene millares.', { luz: [0], nota: { 0: 'sin millares' } }],
        ['La B corre las cifras: pone el 5 en las centenas.', { luz: [1], nota: { 1: 'corrido' } }],
        ['La D agrega una columna que nadie pidió.', { luz: [3], nota: { 3: 'un cero de más' } }],
        ['La C acierta: 7 052.', { luz: [2], nota: { 2: 'correcta' } }, '$7\\,052$'],
      ], 'Ubica cada cantidad en su columna y rellena con 0 las que no se nombran.'),
      xpHaz('hoja', 'Un vivero tiene 9 millares, 3 centenas y 4 unidades de plantas. Toca cuántas son.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['934'], ['9 304'], ['9 340'], ['93 004']], pista: 'Son cuatro columnas: millares, centenas, decenas y unidades. Una está vacía.' }, '$9\\,000 + 300 + 4 = 9\\,304$.')],
    cierre: 'El lugar manda: cada columna vale diez veces la de su derecha, y el cero guarda las que están vacías.',
  });

  // =================================================================================================== 2 · operar por partes
  const XC = [150, 192, 234];
  // Suma en columnas 357 + 285. s: 1 unidades, 2 decenas, 3 centenas, 4 resultado.
  const suma = (v, K) => {
    const s = R(v.s), col = s >= 1 && s <= 3 ? 3 - s : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, 'fa', 6);
    h += K.f(v.a, '357'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '285'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '+', 'b') + K.l(96, 112, 258, 112));
    h += (s >= 1 ? K.t(XC[1], 40, '1', 'tg') : '') + (s >= 2 ? K.t(XC[0], 40, '1', 'tg') : '');
    h += (s >= 1 ? K.t(XC[2], 138, '2', 'b ta') : '') + (s >= 2 ? K.t(XC[1], 138, '4', 'b ta') : '') + (s >= 3 ? K.t(XC[0], 138, '6', 'b ta') : '');
    return h + K.t(64, 40, s >= 1 ? 'llevo' : '', 's tm') + (s >= 4 ? K.t(170, 172, '357 + 285 = 642', 'b to') : '');
  };
  // Resta en columnas 524 − 268, prestando dos veces.
  const resta = (v, K) => {
    const s = R(v.s), col = s === 1 ? 2 : s === 2 || s === 3 ? 1 : s === 4 ? 0 : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, s === 2 ? 'ff' : 'fa', 6);
    h += K.f(v.a, '524'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '268'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '−', 'b') + K.l(96, 112, 258, 112));
    if (s >= 1) h += K.l(XC[1] - 8, 72, XC[1] + 8, 58, 'lf') + K.t(XC[2], 40, '14', 'tg') + K.t(XC[1], 40, s >= 3 ? '11' : '1', 'tg') + K.t(XC[2], 138, '6', 'b ta');
    if (s >= 3) h += K.l(XC[0] - 8, 72, XC[0] + 8, 58, 'lf') + K.t(XC[0], 40, '4', 'tg') + K.t(XC[1], 138, '5', 'b ta');
    if (s >= 4) h += K.t(XC[0], 138, '2', 'b ta');
    return h + (s >= 5 ? K.t(170, 174, '256 + 268 = 524', 'b to') : '');
  };
  // El rectángulo filas × columnas partido en decenas y unidades.
  const partes = (f, d, u) => (v, K) => {
    const w = 270, wd = Math.max(160, Math.min(226, w * d / (d + u))), x0 = 46;
    let h = K.f(v.a, K.r(x0, 40, w, 84, 'fc', 3) + K.t(28, 87, f, 'b') + K.t(x0 + w / 2, 146, `${f} filas de ${d + u}`, 's tm'));
    h += K.f(v.c, K.r(x0, 40, wd - 2, 84, 'fa', 3) + K.r(x0 + wd + 2, 40, w - wd - 2, 84, 'fg', 3) + K.t(x0 + wd / 2, 30, d, 'ta') + K.t(x0 + wd + (w - wd) / 2, 30, u, 'tg'));
    h += K.f(v.g, K.t(x0 + wd / 2, 90, f * d, 'B')) + K.f(v.h, K.t(x0 + wd + (w - wd) / 2 + 1, 88, f * u, 'b'));
    return h + K.f(v.t, K.t(170, 174, `${f * d} + ${f * u} = ${f * (d + u)}`, 'b to'));
  };
  // Repartir 23 dulces en 4 bolsas, ronda por ronda.
  const reparte = (v, K) => {
    const r = R(v.r), quedan = 23 - 4 * r;
    let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
    for (let i = 0; i < quedan; i++) h += K.c(20 + i * 13.4, 30, 5, v.s > 0.5 ? 'fF' : 'fg');
    for (let j = 0; j < 4; j++) {
      const x = 20 + j * 78;
      h += K.r(x, 52, 66, 100, 'fc', 12) + K.t(x + 33, 170, `bolsa ${j + 1}`, 's tm');
      for (let i = 0; i < r; i++) h += K.c(x + 22 + (i % 2) * 22, 72 + Math.floor(i / 2) * 26, 8, 'fa');
    }
    return h + K.f(v.t, K.t(170, 194, '23 = 4 · 5 + 3', 'b to'));
  };
  // Alinear dos números por la derecha; m: mal alineados.
  const alinea = (v, K) => {
    const X = i => 150 + i * 40, corre = -40 * (v.m || 0);
    let h = ['C', 'D', 'U'].map((t, i) => K.t(X(i), 18, t, v.f > 0.5 ? 's ta' : 's tm')).join('');
    h += K.f(v.f, [0, 1, 2].map(i => K.r(X(i) - 17, 26, 34, 96, 'fn d', 6)).join(''));
    h += K.f(v.a, '305'.split('').map((c, i) => K.t(X(i), 56, c, 'b')).join(''));
    h += K.f(v.b, K.t(X(1) + corre, 96, '4', 'b tg') + K.t(X(2) + corre, 96, '2', 'b tg') + K.t(98, 96, '+', 'b') + K.l(86, 128, 258, 128));
    h += K.f(v.m, K.t(170, 164, 'mal puestos: se mezclan lugares', 's tf'));
    return h + K.f(v.t, '347'.split('').map((c, i) => K.t(X(i), 154, c, 'b to')).join(''));
  };
  const compra = (v, K) => {
    let h = [0, 1, 2].map(i => K.f(v.a, caja(K, 16 + i * 62, 14, 54, 34, '12', 'fa'))).join('') + K.f(v.a, caja(K, 214, 14, 108, 34, 'balón 25', 'fg'));
    h += K.f(v.b, caja(K, 30, 62, 150, 30, '3 · 12 = 36', 'fc', 'ta'));
    h += K.f(v.c, caja(K, 190, 62, 132, 30, '36 + 25 = 61', 'fc', 'tg'));
    h += K.f(v.d, caja(K, 90, 108, 160, 34, '100 − 61 = 39', 'fo', 'b'));
    return h + K.f(v.e, K.ar(105, 94, 130, 106, 'lm') + K.ar(255, 94, 220, 106, 'lm') + K.t(170, 170, 'un paso alimenta al siguiente', 's tm'));
  };

  xpLec('icf-ma-cuentas-2', [
    ['Sumar llevando',
      xpMira('dibujo', 'Para **sumar** en columnas se empieza por las unidades. Lo que pasa de 9 se **lleva** a la izquierda.', { dib: suma, v: { a: 0, s: 0 }, alto: 182 }, [
        ['Para sumar 357 y 285 se pone un número debajo del otro.', { a: 1 }, '$357 + 285$'],
        ['Unidades: 7 + 5 son 12. Escribo 2 y llevo 1 a las decenas.', { s: 1 }, '$7 + 5 = 12$'],
        ['Decenas: 5 + 8 y la que llevé son 14. Escribo 4 y llevo 1.', { s: 2 }, '$5 + 8 + 1 = 14$'],
        ['Centenas: 3 + 2 y la que llevé son 6.', { s: 3 }, '$3 + 2 + 1 = 6$'],
        ['El resultado es 642. Llevar es cambiar diez de un lugar por uno del siguiente.', { s: 4 }, '$642$'],
      ], 'Se suma de derecha a izquierda; si una columna llega a 10 o más, se lleva uno a la siguiente.'),
      xpHaz('casillas', 'Suma por columnas.', { filas: [{ tex: '$48 + 37$', r: '85' }, { tex: '$264 + 178$', r: '442' }], fichas: ['85', '442', '75', '332', '452', '715'], pista: 'Empieza por las unidades y no olvides sumar la que llevas.' },
        '$48 + 37 = 85$ y $264 + 178 = 442$.'),
      xpHaz('fichas', 'En $596 + 238$, empieza por las unidades: pon la cifra que se escribe y lo que se lleva.', { slots: fila('se escribe', 'se lleva'), fichas: ['4', '1', '14', '8'], meta: ['4', '1'], alto: 96, pista: 'Suma 6 y 8. De ese resultado, la última cifra se escribe y la otra se lleva.' },
        '$6 + 8 = 14$: se escribe 4 y se lleva 1.')],
    ['Restar prestando',
      xpMira('dibujo', 'Para **restar**, si arriba no alcanza, se **presta** uno de la columna de la izquierda: vale diez.', { dib: resta, v: { a: 0, s: 0 }, alto: 184 }, [
        ['Ahora 524 − 268. Se resta columna por columna, desde las unidades.', { a: 1 }, '$524 - 268$'],
        ['A 4 no se le quitan 8. Pido 1 decena: quedan 14 unidades.', { s: 1 }, '$14 - 8 = 6$'],
        ['Arriba queda 1 decena, y no alcanza para quitar 6.', { s: 2 }],
        ['Pido 1 centena, que son 10 decenas. Ahora 11 − 6 = 5.', { s: 3 }, '$11 - 6 = 5$'],
        ['Quedan 4 centenas: 4 − 2 = 2. El resultado es 256.', { s: 4 }, '$256$'],
        ['Se comprueba sumando: 256 + 268 vuelve a dar 524.', { s: 5 }, '$256 + 268 = 524$'],
      ], 'Si arriba no alcanza, presta uno de la izquierda: son diez de esta columna. Comprueba sumando.'),
      xpHaz('casillas', 'Resta y comprueba en tu cabeza sumando.', { filas: [{ tex: '$63 - 28$', r: '35' }, { tex: '$402 - 175$', r: '227' }], fichas: ['35', '227', '45', '373', '237', '335'], pista: 'Cuando prestas, la columna de la izquierda queda con uno menos.' },
        '$63 - 28 = 35$ y $402 - 175 = 227$.')],
    ['Multiplicar por partes',
      xpMira('dibujo', 'Un producto grande se calcula **por partes**: se separan las decenas de las unidades.', { dib: partes(6, 20, 4), v: { a: 0, c: 0, g: 0, h: 0, t: 0 }, alto: 186 }, [
        ['Son 6 filas de 24 cuadritos. ¿Cuántos hay en total?', { a: 1 }, '$6 \\cdot 24$'],
        ['Parto el 24 en 20 y 4: el rectángulo queda en dos pedazos.', { c: 1 }, '$24 = 20 + 4$'],
        ['El pedazo grande: 6 por 20 son 120.', { g: 1 }, '$6 \\cdot 20 = 120$'],
        ['El pedazo pequeño: 6 por 4 son 24.', { h: 1 }, '$6 \\cdot 4 = 24$'],
        ['Juntos, 120 + 24 = 144. Así se multiplica por partes.', { t: 1 }, '$6 \\cdot 24 = 144$'],
      ], 'Parte el número en decenas y unidades, multiplica cada parte y suma.'),
      xpHaz('fichas', 'Calcula $4 \\cdot 38$ por partes.', { slots: fila('4 · 30', '4 · 8', 'total'), fichas: ['120', '32', '152', '12', '1 232', '124'], meta: ['120', '32', '152'], alto: 96, pista: 'Multiplica 4 por 30 y 4 por 8, y después suma los dos resultados.' },
        '$120 + 32 = 152$.'),
      xpHaz('casillas', 'Por 10, por 100 y por decenas.', { filas: [{ tex: '$23 \\cdot 10$', r: '230' }, { tex: '$14 \\cdot 100$', r: '1 400' }, { tex: '$7 \\cdot 30$', r: '210' }], fichas: ['230', '1 400', '210', '2 300', '140', '73'], pista: 'Por 10 se agrega un cero. 7 · 30 es 7 · 3 con un cero.' },
        '$230$, $1\\,400$ y $210$.')],
    ['Dividir es repartir',
      xpMira('dibujo', '**Dividir** es repartir en partes iguales. Lo que no alcanza para otra ronda es el **residuo**.', { dib: reparte, v: { r: 0, s: 0, t: 0 }, alto: 204 }, [
        ['Dividir 23 entre 4 es repartir 23 dulces en 4 bolsas iguales.', {}, '$23 \\div 4$'],
        ['Doy uno a cada bolsa: en esta primera ronda salen 4 dulces.', { r: 1 }, '$4 \\cdot 1 = 4$'],
        ['Sigo hasta la quinta ronda: 20 repartidos, 5 en cada bolsa.', { r: 5 }, '$4 \\cdot 5 = 20$'],
        ['Quedan 3 y no alcanza otra ronda: ese es el residuo.', { s: 1 }, '$23 - 20 = 3$'],
        ['Se escribe 23 = 4 · 5 + 3. El 5 se llama cociente.', { t: 1 }, '$23 = 4 \\cdot 5 + 3$'],
      ], 'El cociente es lo que toca a cada parte; el residuo es lo que sobra y es menor que el divisor.'),
      xpHaz('fichas', 'Reparte 26 colores entre 3 niños, en partes iguales.', { slots: fila('a cada uno', 'sobran'), fichas: ['8', '2', '9', '1', '23'], meta: ['8', '2'], alto: 96, pista: 'Busca en la tabla del 3 el resultado más cercano a 26 sin pasarte.' },
        '$26 = 3 \\cdot 8 + 2$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un puesto recibe 4 cubetas de 36 huevos y 19 llegan rotos. Calcula los huevos que llegaron y los buenos.', { filas: [{ tex: '$4 \\cdot 36$', r: '144' }, { tex: '$144 - 19$', r: '125' }], fichas: ['144', '125', '124', '163', '135'], pista: 'Primero todos los huevos, por partes; después quita los rotos.' },
        'Llegaron 144 huevos y 125 están buenos.')],
  ], 'Se suma llevando, se resta prestando, se multiplica por partes y dividir es repartir mirando lo que sobra.');

  xpAmplia('icf-ma-cuentas-2', {
    conecta: 'icf-ma-cuentas-1',
    desde: [
      ['Desde cero: las columnas',
        xpMira('dibujo', 'Antes de operar, los números se **alinean**: cada lugar debajo del mismo lugar.', { dib: alinea, v: { a: 0, b: 0, f: 0, m: 0, t: 0 }, alto: 178 }, [
          ['Ya sabes que cada cifra vale según su lugar: 305 tiene 3 centenas.', { a: 1 }],
          ['Para sumarle 42, se escribe debajo, alineado por la derecha.', { b: 1 }],
          ['Unidades con unidades, decenas con decenas, centenas con centenas.', { f: 1 }],
          ['Si se corre a la izquierda, se suman decenas con centenas.', { m: 1 }],
          ['Bien puestos, columna por columna, 305 + 42 da 347.', { m: 0, t: 1 }, '$305 + 42 = 347$'],
        ], 'Antes de operar, alinea por la derecha: unidades con unidades y decenas con decenas.'),
        xpHaz('casillas', 'Alinea en tu cabeza y suma.', { filas: [{ tex: '$520 + 7$', r: '527' }, { tex: '$41 + 308$', r: '349' }], fichas: ['527', '349', '590', '718', '357'], pista: 'El número corto va debajo de las últimas cifras del largo.' },
          '$520 + 7 = 527$ y $41 + 308 = 349$.')],
    ],
    despues: [
      ['Más difícil: varias cuentas seguidas',
        xpMira('dibujo', 'Un problema puede pedir **varias operaciones**: se hace una a la vez, en orden.', { dib: compra, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 180 }, [
          ['Se compran 3 bolsas de 12 mil y un balón de 25 mil, con 100 mil.', { a: 1 }],
          ['Primero lo repetido: 3 por 12 son 36.', { b: 1 }, '$3 \\cdot 12 = 36$'],
          ['Luego se junta el balón: 36 + 25 = 61.', { c: 1 }, '$36 + 25 = 61$'],
          ['La devuelta es lo que se entrega menos el costo.', { d: 1 }, '$100 - 61 = 39$'],
          ['Cada paso usa el resultado del paso anterior.', { e: 1 }],
        ], 'Decide qué se repite, qué se junta y qué se quita; haz una operación a la vez.'),
        xpHaz('fichas', '5 cuadernos de 7 mil y un morral de 48 mil, con 100 mil. Pon los cuadernos, el costo y la devuelta.', { slots: fila('cuadernos', 'costo', 'devuelta'), fichas: ['35', '83', '17', '27', '55'], meta: ['35', '83', '17'], alto: 96, pista: 'Multiplica primero; suma el morral; resta el costo de 100.' },
          '$5 \\cdot 7 = 35$, $35 + 48 = 83$ y $100 - 83 = 17$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una escuela hay 7 salones de 32 niños. Si hoy faltaron 15, ¿cuántos asistieron?', { letras: ABCD, paras: [['209'], ['224'], ['239'], ['54']] }, [
        ['Primero cuántos son en total: 7 salones de 32 niños.', {}, '$7 \\cdot 32 = 224$'],
        ['La B se queda ahí: olvidó a los que faltaron.', { luz: [1], nota: { 1: 'a medias' } }],
        ['La C suma los ausentes en vez de quitarlos.', { luz: [2], nota: { 2: 'sumó' } }],
        ['La D suma los tres números: no cuenta grupos iguales.', { luz: [3], nota: { 3: '7 + 32 + 15' } }],
        ['224 − 15 = 209. La A es la correcta.', { luz: [0], nota: { 0: 'correcta' } }, '$224 - 15 = 209$'],
      ], 'Lee qué se repite y qué se quita; las opciones suelen ser pasos a medias.'),
      xpHaz('hoja', 'Un bus hace 6 viajes de 45 puestos y en total quedaron 28 puestos vacíos. Toca cuántas personas viajaron.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['270'], ['298'], ['242'], ['79']], pista: 'Primero todos los puestos de los 6 viajes; después quita los vacíos.' }, '$6 \\cdot 45 = 270$ y $270 - 28 = 242$.')],
    cierre: 'Alinea, opera por columnas o por partes, reparte mirando el residuo y comprueba con la operación contraria.',
  });

  // =================================================================================================== 3 · múltiplos, divisores y primos
  // Saltos de 5 sobre la recta de 0 a 35.
  const saltos5 = (v, K) => {
    const X = n => 20 + n * 300 / 35, y = 110;
    let h = K.l(12, y, 328, y, 'lm');
    for (let n = 0; n <= 35; n++) h += K.l(X(n), y - (n % 5 ? 3 : 6), X(n), y + (n % 5 ? 3 : 6), 'lm') + (n % 5 ? '' : K.t(X(n), y + 24, n, 's'));
    const k = v.k;
    for (let i = 0; i < k - 0.02 && i < 7; i++) h += K.arc((X(i * 5) + X(i * 5 + 5)) / 2, y, (X(5) - X(0)) / 2, 180, 180 - 180 * clip(k - i), 'la gr');
    h += K.c(X(Math.min(35, 5 * k)), y, 6, 'fA');
    h += K.f(v.n, K.t(170, 34, '5 · 4 = 20', 'b ta'));
    return h + K.f(v.m, K.c(X(23), y, 5, 'fF') + K.t(X(23), 62, 'el 23 no', 's tf') + K.l(X(23), 68, X(23), y - 8, 'lf d')) + K.t(170, 164, 'saltos de 5 en 5', 's tm');
  };
  // n puntos en filas de a w. Escribe qué sobra.
  const enFilas = (K, n, w, y0 = 18, paso = 22) => {
    const x0 = 170 - (Math.min(w, n) - 1) * paso / 2, llenas = Math.floor(n / w) * w;
    let h = '';
    for (let i = 0; i < n; i++) h += K.c(x0 + (i % w) * paso, y0 + Math.floor(i / w) * paso, 8, i < llenas ? 'fa' : 'fF');
    return h;
  };
  const doce = (v, K) => {
    const w = Math.max(1, R(v.w)), r = 12 % w;
    return enFilas(K, 12, w) + K.t(170, 142, r ? `de a ${w}: sobran ${r}` : `de a ${w}: filas completas`, r ? 'tf' : 'ta') + K.f(v.t, K.t(170, 168, 'divisores de 12: 1 2 3 4 6 12', 's tg'));
  };
  const primoDib = (v, K) => {
    const n = Math.max(1, R(v.n)), w = Math.max(1, Math.min(n, R(v.w)));
    return enFilas(K, n, w, 22) + K.t(170, 100, `${n} puntos de a ${w}`, 's tm') + K.f(v.t, K.t(170, 126, 'divisores de 7: 1 y 7', 'ta')) +
      K.f(v.p, K.r(100, 140, 140, 30, 'fg', 8) + K.t(170, 160, 'primo', 'b')) + K.f(v.u, K.t(170, 160, 'el 1: un solo divisor', 'tf'));
  };
  // Múltiplos de 4 y de 6; divisores de 12 y de 18.
  const comunes = (v, K) => {
    const fil = (y, rot, ns, cual, tono) => K.t(58, y + 5, rot, 's tm', 'end') + ns.map((n, i) => K.r(66 + i * 44, y - 13, 38, 26, n === cual ? tono : 'fc', 8) + K.t(85 + i * 44, y + 5, n, 's')).join('');
    let h = K.f(v.a, fil(24, 'de 4', [4, 8, 12, 16, 20, 24], v.m > 0.5 ? 12 : 0, 'fg')) + K.f(v.b, fil(56, 'de 6', [6, 12, 18, 24, 30, 36], v.m > 0.5 ? 12 : 0, 'fg'));
    h += K.f(v.m, K.t(170, 90, 'mcm: 12', 'tg'));
    h += K.f(v.d, fil(120, 'de 12', [1, 2, 3, 4, 6, 12], v.g > 0.5 ? 6 : 0, 'fa') + fil(152, 'de 18', [1, 2, 3, 6, 9, 18], v.g > 0.5 ? 6 : 0, 'fa'));
    return h + K.f(v.g, K.t(170, 186, 'mcd: 6', 'ta'));
  };
  // 20 o 22 repartidos en 5 grupos.
  const exacta = (v, K) => {
    const n = R(v.n), c = Math.floor(n / 5), r = n - 5 * c;
    let h = '';
    for (let j = 0; j < 5; j++) {
      const x = 14 + j * 64;
      h += K.r(x, 14, 56, 76, 'fc', 10);
      for (let i = 0; i < c; i++) h += K.c(x + 17 + (i % 2) * 22, 32 + Math.floor(i / 2) * 22, 7, 'fa');
    }
    h += K.t(14, 116, r ? 'sobran' : 'no sobra nada', r ? 's tf' : 's to', 'start');
    for (let i = 0; i < r; i++) h += K.c(86 + i * 22, 112, 7, 'fF');
    return h + K.f(v.e, K.t(170, 146, 'división exacta', 'b to')) + K.f(v.r, K.t(170, 170, 'residuo: lo que sobra', 's tg'));
  };
  const relacion = (v, K) => {
    let h = K.f(v.a, K.r(100, 12, 140, 42, 'fa', 10) + K.t(170, 40, '28 = 4 · 7', 'b'));
    h += K.f(v.m, caja(K, 20, 68, 300, 30, '28 es múltiplo de 4 y de 7', 'fc', 'ta'));
    h += K.f(v.d, caja(K, 20, 104, 300, 30, '4 y 7 son divisores de 28', 'fc', 'tg'));
    h += K.f(v.i, K.t(170, 160, 'múltiplos de 7: 7, 14, 21, 28, 35…', 's ta'));
    return h + K.f(v.f, K.t(170, 186, 'divisores de 28: 1, 2, 4, 7, 14, 28', 's tg'));
  };

  xpLec('icf-ma-cuentas-3', [
    ['Múltiplos: las tablas sin fin',
      xpMira('dibujo', 'Los **múltiplos** de un número son los lugares donde caes saltando de ese tamaño.', { dib: saltos5, v: { k: 0, n: 0, m: 0 }, alto: 178 }, [
        ['Salta de 5 en 5 desde el 0 sobre la recta.', { k: 1 }, '$5$'],
        ['Caes en 5, 10, 15 y 20: son múltiplos de 5.', { k: 4 }, '$5, 10, 15, 20$'],
        ['Son los resultados de la tabla del 5.', { n: 1 }, '$5 \\cdot 4 = 20$'],
        ['Y no se acaban: siguen 25, 30, 35 sin fin.', { k: 7 }],
        ['El 23 no es múltiplo de 5: ningún salto cae ahí.', { m: 1 }],
      ], 'Los múltiplos de un número son los resultados de su tabla; hay infinitos.'),
      xpHaz('casillas', 'Halla cada múltiplo con la tabla.', { filas: [{ tex: '$\\text{2.º múltiplo de 7}$', r: '14' }, { tex: '$\\text{5.º múltiplo de 9}$', r: '45' }, { tex: '$\\text{3.º múltiplo de 12}$', r: '36' }], fichas: ['14', '45', '36', '21', '54', '15'], pista: 'El 5.º múltiplo de un número es ese número por 5.' },
        '$7 \\cdot 2 = 14$, $9 \\cdot 5 = 45$ y $12 \\cdot 3 = 36$.')],
    ['Divisores: partir sin resto',
      xpMira('dibujo', 'Un **divisor** de un número es un tamaño de fila que lo acomoda **sin que sobre nada**.', { dib: doce, v: { w: 12, t: 0 }, alto: 180 }, [
        ['Con 12 puntos, una sola fila de 12 no deja nada suelto.', {}],
        ['De a 6 quedan dos filas completas.', { w: 6 }, '$12 = 6 \\cdot 2$'],
        ['De a 4 son tres filas completas.', { w: 4 }, '$12 = 4 \\cdot 3$'],
        ['De a 5 sobran 2: el 5 no es divisor de 12.', { w: 5 }, '$12 = 5 \\cdot 2 + 2$'],
        ['Los que sirven son 1, 2, 3, 4, 6 y 12.', { w: 3, t: 1 }, '$12 = 3 \\cdot 4$'],
      ], 'a es divisor de n si n dividido entre a no deja resto.'),
      xpHaz('fichas', 'Pon en la caja las **dos** fichas que son divisores de 15.', { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'divisores de 15' }], fichas: ['5', '4', '3', '6', '10'], meta: [['3', '5']], alto: 96, pista: 'Un divisor de 15 aparece en una multiplicación que da 15.' },
        '$15 = 3 \\cdot 5$.')],
    ['Números primos',
      xpMira('dibujo', 'Un número **primo** solo se acomoda en una fila: tiene exactamente **dos divisores**.', { dib: primoDib, v: { n: 7, w: 1, t: 0, p: 0, u: 0 }, alto: 178 }, [
        ['Con 7 puntos solo salen una fila de 7 o 7 filas de 1.', { w: 7 }],
        ['Sus únicos divisores son el 1 y el 7.', { t: 1 }, '$7 = 1 \\cdot 7$'],
        ['Un número así se llama primo: tiene exactamente dos divisores.', { p: 1 }],
        ['El 8 se parte en 2 filas de 4: tiene más divisores. Es compuesto.', { n: 8, w: 4, t: 0, p: 0 }, '$8 = 2 \\cdot 4$'],
        ['El 1 tiene un solo divisor: no es primo ni compuesto.', { n: 1, w: 1, u: 1 }],
      ], 'Primo: exactamente dos divisores, 1 y él mismo. Compuesto: más de dos. El 1 no es ninguno.'),
      xpHaz('fichas', 'Separa los primos de los compuestos.', { slots: [{ x: 87, y: 44, w: 160, h: 56, n: 3, et: 'primos' }, { x: 253, y: 44, w: 160, h: 56, n: 3, et: 'compuestos' }], fichas: ['11', '15', '13', '21', '2', '27'], meta: [['11', '13', '2'], ['15', '21', '27']], alto: 100, pista: 'Si aparece en alguna tabla además de la del 1 y la suya, es compuesto.' },
        '2, 11 y 13 son primos; 15, 21 y 27 se parten.')],
    ['Lo que comparten dos números',
      xpMira('dibujo', 'Dos números pueden compartir múltiplos y divisores. Se buscan en sus **listas**.', { dib: comunes, v: { a: 0, b: 0, m: 0, d: 0, g: 0 }, alto: 196 }, [
        ['Escribo los múltiplos de 4: 4, 8, 12, 16, 20, 24.', { a: 1 }],
        ['Y los de 6: 6, 12, 18, 24, 30, 36.', { b: 1 }],
        ['El primero que comparten es 12: es el mínimo común múltiplo, mcm.', { m: 1 }, '$\\text{mcm}(4, 6) = 12$'],
        ['Ahora los divisores de 12 y los de 18.', { d: 1 }],
        ['El más grande que comparten es 6: máximo común divisor, mcd.', { g: 1 }, '$\\text{mcd}(12, 18) = 6$'],
      ], 'mcm: el primer múltiplo que comparten. mcd: el divisor más grande que comparten.'),
      xpHaz('casillas', 'Haz las dos listas en tu cabeza.', { filas: [{ tex: '$\\text{mcm}(3, 5)$', r: '15' }, { tex: '$\\text{mcd}(16, 24)$', r: '8' }], fichas: ['15', '8', '30', '4', '48'], pista: 'Para el mcm recorre múltiplos; para el mcd, divisores, empezando por el más grande.' },
        '$\\text{mcm}(3, 5) = 15$ y $\\text{mcd}(16, 24) = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Con 24 rosas y 40 claveles se arman los más ramos iguales posibles, sin que sobre. Completa.', { filas: [{ tex: '$\\text{ramos}$', r: '8' }, { tex: '$\\text{rosas en cada uno}$', r: '3' }, { tex: '$\\text{claveles en cada uno}$', r: '5' }], fichas: ['8', '3', '5', '4', '6', '10'], pista: 'La cantidad de ramos debe dividir a 24 y a 40: busca la mayor.' },
        'mcd(24, 40) = 8 ramos, con 3 rosas y 5 claveles.')],
  ], 'Los múltiplos salen de las tablas, los divisores parten exacto, los primos solo se parten en una fila.');

  xpAmplia('icf-ma-cuentas-3', {
    conecta: 'icf-ma-cuentas-2',
    desde: [
      ['Desde cero: exacta o con resto',
        xpMira('dibujo', 'En la lección anterior repartiste. A veces **no sobra nada** y a veces sí.', { dib: exacta, v: { n: 0, e: 0, r: 0 }, alto: 180 }, [
          ['Reparte 20 entre 5 grupos: a cada uno le tocan 4.', { n: 20 }, '$20 \\div 5 = 4$'],
          ['No sobra nada: la división es exacta.', { e: 1 }, '$20 = 5 \\cdot 4 + 0$'],
          ['Con 22 sobran 2: ahora la división no es exacta.', { n: 22, e: 0 }, '$22 = 5 \\cdot 4 + 2$'],
          ['Lo que sobra es el residuo. Si es 0, el reparto es justo.', { r: 1 }],
        ], 'Una división es exacta cuando el residuo es 0.'),
        xpHaz('casillas', '¿Cuánto sobra en cada reparto?', { filas: [{ tex: '$\\text{resto de } 31 \\div 4$', r: '3' }, { tex: '$\\text{resto de } 45 \\div 9$', r: '0' }], fichas: ['3', '0', '1', '7', '5'], pista: 'Busca el múltiplo más cercano sin pasarte y resta.' },
          '$31 = 4 \\cdot 7 + 3$ y $45 = 9 \\cdot 5 + 0$.')],
    ],
    despues: [
      ['Más difícil: ¿múltiplo o divisor?',
        xpMira('dibujo', '**Múltiplo** y **divisor** son las dos caras de la misma multiplicación.', { dib: relacion, v: { a: 0, m: 0, d: 0, i: 0, f: 0 }, alto: 196 }, [
          ['Mira la cuenta 28 = 4 · 7. De ahí salen dos frases.', { a: 1 }],
          ['28 es múltiplo de 4 y de 7: está en sus tablas.', { m: 1 }],
          ['4 y 7 son divisores de 28: lo parten exacto.', { d: 1 }],
          ['Los múltiplos de un número son iguales o mayores y nunca se acaban.', { i: 1 }],
          ['Los divisores son pocos y nunca pasan del número.', { f: 1 }],
        ], 'Si a = b · c, entonces a es múltiplo de b y de c, y b y c son divisores de a.'),
        xpHaz('fichas', 'Con $45 = 5 \\cdot 9$, completa las dos frases.', { slots: [{ x: 90, y: 40, w: 112, et: '45 es … de 5' }, { x: 250, y: 40, w: 112, et: '9 es … de 45' }], fichas: ['múltiplo', 'divisor', 'resto'], meta: ['múltiplo', 'divisor'], alto: 96, pista: 'El grande es el que está en la tabla; el pequeño es el que lo parte.' },
          '45 es múltiplo de 5 y 9 es divisor de 45.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un bus pasa cada 8 minutos y otro cada 12. Si pasan juntos a las 6:00, ¿cuándo coinciden de nuevo?', { letras: ABCD, paras: [['6:20'], ['6:24'], ['6:04'], ['7:36']] }, [
        ['Se busca el primer múltiplo que comparten 8 y 12.', {}, '$8, 16, 24$'],
        ['La A suma 8 y 12: sumar no encuentra coincidencias.', { luz: [0], nota: { 0: '8 + 12' } }],
        ['La C usa el divisor común, 4: ahí no pasa ningún bus.', { luz: [2], nota: { 2: 'es el mcd' } }],
        ['La D usa 8 · 12 = 96 minutos: coinciden, pero ya lo habían hecho.', { luz: [3], nota: { 3: 'no es la primera' } }],
        ['El primero común es 24: la B.', { luz: [1], nota: { 1: 'correcta' } }, '$\\text{mcm}(8, 12) = 24$'],
      ], '«Cuándo vuelven a coincidir» pide un múltiplo común; «los grupos más grandes», un divisor común.'),
      xpHaz('hoja', 'Con 36 lápices y 54 borradores se arman estuches iguales sin que sobre. Toca el mayor número de estuches.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['6'], ['18'], ['108'], ['90']], pista: 'El número de estuches debe partir exacto a 36 y a 54. Busca el más grande.' }, 'mcd(36, 54) = 18 estuches.')],
    cierre: 'Múltiplos para coincidir, divisores para repartir sin sobras y primos como ladrillos de todos los números.',
  });
}
;
//#archivo js/explora-icf-ma-base.js
// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): explicación de cada lección, desde
// cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (recta, saltos, signos,
// barras, cuadrícula de 100, capas, fichas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no
// salen en los ejercicios de la lección (js/courses/preicfes-ma-base.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];

  // El número n con el punto corrido k lugares (k > 0 a la derecha): las cifras quietas en sus casillas y el punto que se mueve.
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -4; i <= 5; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');   // el resultado lo dice la cuenta de abajo
  };
  // Antes y ahora, en porcentaje del precio de antes. v { b: porcentaje de ahora, t: rótulo }
  const factor = (v, K) => {
    const s = 1.4, b = Math.max(0, v.b);
    return K.r(70, 30, 100 * s, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(76 + 100 * s, 50, '100 %', 's', 'start') +
      K.r(70, 76, b * s, 30, b >= 100 ? 'fA' : 'fg', 4) + K.t(64, 96, 'ahora', 's tm', 'end') + K.t(76 + b * s, 96, `${Math.round(b)} %`, 's', 'start') +
      K.l(70 + 100 * s, 22, 70 + 100 * s, 114, 'lm d') + K.t(170, 132, v.t || '', 'ta');
  };
  // La máquina de un parqueadero: entran horas, sale 3 + 2 · horas (en miles). v { x, s: 0 oculta | 1 muestra la salida, t }
  const maquina = (v, K) => {
    const y = 64, x = Math.round(v.x), sale = 3 + 2 * x;
    return K.t(170, 18, v.t || '', 's ta') + K.c(34, y, 20, 'fc') + K.t(34, y + 6, `${x}`, 'b ta') + K.t(34, y + 38, 'horas', 's tm') +
      K.l(54, y, 84, y, 'lm') + K.r(84, y - 22, 66, 44, 'fa', 10) + K.t(117, y + 6, '× 2', 'b') +
      K.l(150, y, 180, y, 'lm') + K.r(180, y - 22, 66, 44, 'fg', 10) + K.t(213, y + 6, '+ 3', 'b') +
      K.l(246, y, 280, y, 'lm') + K.c(302, y, 22, 'fc') + K.t(302, y + 6, v.s >= 0.5 ? `${sale}` : '?', `b ${v.s >= 0.5 ? 'ta' : 'tm'}`) + K.t(302, y + 40, 'mil', 's tm');
  };
  // Balanza: lo de cada plato y, si se quita de un solo lado, se inclina. v { L, R, tilt: 0 derecha | 1 inclinada }
  const balanza = (v, K) => {
    const g = (v.tilt || 0) * 12, yl = 74 + g, yr = 74 - g;
    return K.p([[160, 128], [180, 128], [170, 84]], 'fa') + K.l(70, yl, 270, yr, 'la gr') +
      K.l(70, yl, 70, yl + 10, 'lm') + K.r(28, yl + 10, 84, 30, 'fc', 8) + K.t(70, yl + 30, v.L || '', 'b') +
      K.l(270, yr, 270, yr + 10, 'lm') + K.r(228, yr + 10, 84, 30, 'fc', 8) + K.t(270, yr + 30, v.R || '', 'b') +
      K.t(170, 24, (v.tilt || 0) > 0.5 ? 'se inclinó' : 'derecha', `s ${(v.tilt || 0) > 0.5 ? 'tg' : 'tm'}`);
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const sg = x => String(Math.round(x) || 0).replace('-', '−');
  // La recta de los enteros a la altura y; X pasa un número a píxeles.
  const NX = t => 170 + t * 18.5;
  const regla = (K, y, lo = -8, hi = 8, X = NX) => {
    let h = K.l(X(lo) - 8, y, X(hi) + 8, y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, sg(t), t ? 's tm' : 's');
    return h;
  };
  // Saltos de uno en uno desde `de` hasta x (a medio camino, el último arco va a medias).
  const brincos = (K, de, x, y, cls, X = NX) => {
    const d = x >= de ? 1 : -1, n = Math.abs(x - de); let h = '';
    for (let i = 0; i < n - 0.02 && i < 18; i++) {
      const a = X(de + d * i), b = X(de + d * (i + 1)), f = clip(n - i), r = Math.abs(b - a) / 2;
      h += K.arc((a + b) / 2, y, r, d > 0 ? 180 : 0, d > 0 ? 180 - 180 * f : 180 * f, cls);
    }
    return h;
  };
  // A cada lado del cero: pilas de fichas de lo que se tiene o se debe.
  const lados = (v, K) => {
    const y = 140, x = v.x, n = Math.abs(x);
    const pila = (en, k, tono) => { let s = ''; for (let i = 0; i < 8; i++) s += K.f(clip(k - i), K.r(NX(en) - 8, 116 - i * 11, 16, 9, tono, 3)); return s; };
    const rot = (en, k) => K.f(clip(Math.abs(k)), VV.chip(NX(en), 116 - 11 * Math.max(0, Math.abs(k) - 1) - 17, `${k < 0 ? 'debe' : 'tiene'} ${Math.abs(Math.round(k))}`, k < 0 ? 'ff' : 'fa'));
    let h = K.f(v.e, K.l(NX(0), 34, NX(0), y - 10, 'lm d') + K.t(NX(0), 24, 'frontera', 's tm')) + regla(K, y);
    h += pila(x, n, x > 0 ? 'fa' : 'ff') + rot(x, x) + K.f(v.c, pila(-2, 2 * clip(v.c), 'ff') + rot(-2, -2));
    h += VV.punto(NX(x), y, x < -0.05 ? 'fF' : 'fA') + K.f(v.c, VV.punto(NX(-2), y, 'fF', 5));
    h += K.f(v.t, K.t(270, 184, 'tener', 'ta')) + K.f(v.d, K.t(70, 184, 'deber', 'tf'));
    return h + K.f(v.r, VV.flecha(292, 196, 48, 196, 'lg gr', { fluye: true }) + K.t(170, 216, 'más a la izquierda: menor', 's tg'));
  };
  // Un termómetro y la recta: sumar es caminar; al final, la misma cuenta con dinero.
  const camina = (v, K) => {
    const y = 176, x = v.x, ty = t => 106 - (t + 8) / 16 * 84, n = Math.abs(x - v.de);
    const nivel = ty(mez(-8, x, v.t));
    let s = K.r(36, 16, 14, 100, 'fc', 7) + K.r(39, nivel, 8, 114 - nivel, x < 0 ? 'fF' : 'fA', 4) + K.c(43, 118, 13, x < 0 ? 'fF' : 'fA') +
      K.l(52, ty(0), 60, ty(0), 'lm') + K.t(66, ty(0) + 4, '0', 's tm', 'start') + VV.num(190, 62, `${sg(x)} °C`) + K.t(190, 88, 'temperatura', 's tm');
    let h = K.f(1 - 2 * v.m, s);
    let d = K.t(66, 22, 'tienes 2', 's ta') + K.c(52, 46, 12, 'fa') + K.c(82, 46, 12, 'fa') + K.t(66, 80, 'gastas 7', 's tf');
    for (let i = 0; i < 7; i++) d += K.r(18 + (i % 4) * 25, 88 + Math.floor(i / 4) * 17, 20, 12, i < 2 ? 'fa' : 'ff', 3);
    h += K.f(2 * v.m - 1, d + VV.num(228, 62, `${sg(x)} mil`, '', 'tf') + K.t(228, 88, 'tu saldo: debes', 's tm'));
    h += regla(K, y) + brincos(K, v.de, x, y, x < v.de ? 'lf gr' : 'la gr') + K.c(NX(v.de), y, 5, 'fg');
    h += K.f(clip(n), K.t(NX((x + v.de) / 2), y - 22, `${x >= v.de ? '+' : ''}${sg(x - v.de)}`, x >= v.de ? 'ta' : 'tf'));
    return h + VV.punto(NX(x), y);
  };
  // Sumar s iría por la flecha punteada; restar s camina al revés. La recta va de −6 a 10.
  const reves = (v, K) => {
    const y = 140, X = t => 170 + (t - 2) * 18.5, x = v.x, s = Math.round(v.s), a = X(4);
    let h = regla(K, y, -6, 10, X) + K.l(a, 90, a, y - 9, 'lm d');
    h += K.f(v.g * clip(Math.abs(v.s)), VV.flecha(a, 96, X(4 + v.s), 96, 'lg d gr') + K.t(X(4 + v.s / 2), 86, `sumar ${sg(s)}`, 's tg'));
    h += VV.flecha(a, 120, X(x), 120, 'la gr', { fluye: true }) + K.f(clip((Math.abs(x - 4) - 1) / 2), K.t(X((4 + x) / 2), 188, `restar ${sg(s)}: al revés`, 's ta'));
    let p = '';
    for (let i = 0; i < 3; i++) p += K.r(112 + i * 42, 14, 32, 24, 'ff', 5) + K.t(128 + i * 42, 31, '−1', 's tf') + K.l(110 + i * 42, 40, 110 + i * 42 + 36 * clip(v.p * 3 - i), 40 - 28 * clip(v.p * 3 - i), 'lm');
    h += K.f(v.p, p + K.t(170, 60, 'deuda perdonada: +3', 's to'));
    return h + K.c(a, y, 5, 'fg') + VV.punto(X(x), y);
  };
  // La cadena de saltos de −2; con veces negativas (g) toda la cadena da la vuelta en el cero.
  const cadena = (v, K) => {
    const y = 142, s = 1 - 2 * clip(v.g), n = v.n, tot = -2 * n * s, veces = Math.round(n) * (v.g > 0.5 ? -1 : 1);
    let h = regla(K, y);
    for (let i = 0; i < 3; i++) h += K.f(clip(n - i), K.c(110 + i * 60, 24, 13, 'fc') + K.c(105 + i * 60, 21, 1.8, 'fk') + K.c(115 + i * 60, 21, 1.8, 'fk') + K.arc(110 + i * 60, 24, 6, 215, 325, '') +
      VV.chip(110 + i * 60, 56, '−2', v.g > 0.5 ? 'fc' : 'ff'));
    for (let i = 0; i < n - 0.02 && i < 4; i++) {
      const a = NX(-2 * i * s), b = NX(-2 * (i + clip(n - i)) * s);
      h += `<path class="xl ${s < 0 ? 'la' : 'lf'} gr" d="M${K.n(a)} ${y} Q${K.n((a + b) / 2)} ${K.n(y - 44 * Math.abs(s) - 4)} ${K.n(b)} ${y}"/>`;
    }
    h += K.c(NX(0), y, 5, 'fg') + VV.punto(NX(tot), y, tot > 0.05 ? 'fA' : 'fF') + K.t(170, 94, `veces: ${sg(veces)}`, v.g > 0.5 ? 'ta' : 'tm');
    h += K.f(v.d, VV.num(170, 202, sg(tot), 'mil', tot > 0 ? 'ta' : 'tf'));
    return h + K.f(v.w, VV.chip(276, 192, 'ganancia', 'fa'));
  };
  // Tres factores: cada signo menos le da una vuelta al producto.
  const vueltas = (v, K) => {
    const val = [1, 2, 5], en = [v.a, v.b, v.c], prod = en.reduce((p, a) => p * (1 - 2 * clip(a)), 1), menos = en.filter(a => a > 0.5).length;
    let h = '';
    val.forEach((n, i) => { const x = 80 + i * 90, neg = en[i] > 0.5; h += K.r(x - 30, 14, 60, 48, neg ? 'ff' : 'fa', 10) + K.t(x, 47, `${neg ? '−' : ''}${n}`, `B ${neg ? 'tf' : 'ta'}`) + (i < 2 ? K.t(x + 45, 45, '·', 'b') : ''); });
    h += VV.chip(170, 86, `signos menos: ${menos}`, menos % 2 ? 'ff' : 'fc');
    h += K.l(34, 134, 306, 134, 'lm') + [-10, 0, 10].map(t => K.l(170 + t * 12, 128, 170 + t * 12, 140, 'lm') + K.t(170 + t * 12, 158, sg(t), 's tm')).join('') +
      K.t(40, 118, 'negativo', 's tf', 'start') + K.t(300, 118, 'positivo', 's ta', 'end');
    h += K.f(v.m, VV.punto(170 + 120 * prod, 134, prod < 0 ? 'fF' : 'fA', 8));
    return h + K.f(v.r, K.t(170, 186, 'menos en número par: positivo', 's ta') + K.t(170, 206, 'menos en número impar: negativo', 's tf'));
  };
  // Cuánto separa −5 de 2: una cinta que se estira y se parte en el cero.
  const separa = (v, K) => {
    const y = 120, x = v.x, n = x + 5, fin = Math.min(0, x);
    let h = regla(K, y) + brincos(K, -5, x, y, 'la');
    for (let i = 0; i < 7; i++) h += K.f(clip((n - i - 0.5) * 2), K.t(NX(-4.5 + i), y - 16, `${i + 1}`, 's ta'));
    const bandera = (t, rot, tono) => K.l(NX(t), 60, NX(t), y - 9, 'lm') + VV.chip(NX(t), 50, rot, tono);
    h += K.f(v.p, bandera(-5, 'madrugada', 'fa') + bandera(2, 'mediodía', 'fg'));
    h += K.r(NX(-5), 152, NX(fin) - NX(-5), 11, v.t > 0.5 ? 'fg' : 'fa', 3) + (x > 0 ? K.r(NX(0), 152, NX(x) - NX(0), 11, 'fa', 3) : '');
    h += K.f(v.t, K.t(NX(-2.5), 180, '5', 'tg') + K.t(NX(1), 180, '2', 'ta'));
    h += K.f(v.u, K.cota(NX(-5), 190, NX(2), 190, '7 grados', 'ta'));
    h += K.f(v.w, `<rect class="xl lf d" x="${K.n(NX(-5) - 4)}" y="148" width="${K.n(NX(0) - NX(-5) + 4)}" height="19" rx="6"/>` + K.t(272, 207, 'no lo olvides', 's tf'));
    return h + K.c(NX(-5), y, 5, 'fg') + VV.punto(NX(x), y);
  };
  // Una barra que se parte en cinco partes iguales (o, con e, en partes desiguales).
  const tableta = (v, K) => {
    const raro = [0, 30, 128, 164, 242, 280], corte = i => 30 + mez(i * 56, raro[i], v.e), gap = 4 * clip(v.c), n = Math.round(v.n);
    let h = K.f(1 - v.c, K.r(30, 34, 280, 52, 'fa', 6)) + K.f(v.t, K.t(170, 22, 'un entero', 'tm'));
    for (let i = 0; i < 5; i++) { const x = corte(i) + gap / 2, w = corte(i + 1) - corte(i) - gap; h += K.f(v.c, K.r(x, 34, w, 52, 'fc', 5) + K.f(clip(v.n - i), K.r(x, 34, w, 52, 'fA', 5))); }
    h += K.f(v.b * (1 - 2 * v.e), K.l(146, 150, 194, 150, 'gr') + K.t(170, 180, '5', 'B') + K.t(136, 174, 'partes iguales', 's tm', 'end') + VV.flecha(140, 170, 156, 170, 'lm'));
    h += K.f(v.a * (1 - 2 * v.e), K.t(170, 139, `${n}`, 'B ta') + K.t(136, 132, 'las que tomas', 's ta', 'end') + VV.flecha(140, 128, 156, 128, 'la'));
    h += K.f(2 * v.q - 1, VV.chip(266, 150, 'tres quintos', 'fa'));
    return h + K.f(2 * v.e - 1, K.t(170, 110, 'las partes no son iguales', 'tf') + K.t(170, 150, '¿qué fracción es?', 'b tf'));
  };
  // Dos tercios arriba; abajo la misma barra cortada más fino. Las flechas multiplican o dividen.
  const equivale = (v, K) => {
    const x0 = 24, W = 240, k = v.k > 3 ? 4 : v.k > 1.5 ? 2 : 1, corta = (y, i, f) => K.f(f, K.l(x0 + W * i, y, x0 + W * i, y + 28, ''));
    let h = K.r(x0, 28, W, 28, 'fc', 3) + K.r(x0, 28, W * 2 / 3 * clip(v.a), 28, 'fa', 3) + corta(28, 1 / 3, 1) + corta(28, 2 / 3, 1) + K.t(300, 49, '2/3', 'b ta');
    let b = K.r(x0, 70, W, 28, 'fc', 3) + K.r(x0, 70, W * 2 / 3, 28, 'fg', 3);
    for (let i = 1; i < 12; i++) b += corta(70, i / 12, i % 4 === 0 ? 1 : i % 2 === 0 ? clip(v.k - 1) : clip((v.k - 2) / 2));
    h += K.f(v.b, b + K.t(300, 91, `${2 * k}/${3 * k}`, 'b tg') + K.l(x0 + W * 2 / 3, 18, x0 + W * 2 / 3, 110, 'la d'));
    const frac = (x, a, d, cls) => K.t(x, 145, a, `b ${cls}`) + K.l(x - 16, 154, x + 16, 154, '') + K.t(x, 178, d, `b ${cls}`);
    const paso = (izq, rot, cls) => [139, 172].map(y => VV.flecha(izq ? 210 : 130, y, izq ? 130 : 210, y, cls, { fluye: true })).join('') + K.t(170, 130, rot, 's') + K.t(170, 192, rot, 's');
    h += K.f(Math.max(v.m, v.s), frac(100, '2', '3', 'ta') + frac(240, '8', '12', 'tg'));
    return h + K.f(2 * v.m - 1, paso(false, '× 4', 'la')) + K.f(2 * v.s - 1, paso(true, '÷ 4', 'lg'));
  };
  // Dos barras que se cortan en doceavos; al sumar, los pedazos bajan a una sola.
  const doceavos = (v, K) => {
    const x0 = 22, u = 22, W = 264, suma = v.s > 0.5, A = mez(9, 2, v.s) * u * clip(v.e), B = mez(8, 3, v.s) * u * clip(v.e);
    const barra = (y, f, tono, n, rot, cuenta) => {
      let s = K.r(x0, y, W, 28, 'fc', 3) + K.r(x0, y, f, 28, tono, 3);
      for (let i = 1; i < n; i++) s += K.f((1 - v.d) * (1 - v.s), K.l(x0 + i * W / n, y, x0 + i * W / n, y + 28, ''));
      for (let i = 1; i < 12; i++) s += K.f(Math.max(v.d, v.s), K.l(x0 + i * u, y, x0 + i * u, y + 28, 'lm'));
      return s + K.t(x0, y - 7, rot, 's tm', 'start') + K.f(v.e, K.t(312, y + 20, cuenta, `b ${tono === 'fa' ? 'ta' : 'tg'}`));
    };
    let h = barra(26, A, 'fa', 4, suma ? 'un sexto' : 'tres cuartos', suma ? '2/12' : v.d > 0.5 ? '9/12' : '3/4') +
      barra(84, B, 'fg', 3, suma ? 'un cuarto' : 'dos tercios', suma ? '3/12' : v.d > 0.5 ? '8/12' : '2/3');
    h += K.f(v.c * (1 - v.s), `<rect class="xl lf gr" x="${x0 + 8 * u}" y="26" width="${u}" height="28" rx="3"/>` + K.t(x0 + 8.5 * u, 70, 'un pedazo más', 's tf'));
    let j = K.r(x0, 156, W, 28, 'fc', 3);
    for (let i = 1; i < 12; i++) j += K.l(x0 + i * u, 156, x0 + i * u, 184, 'lm');
    h += K.f(v.j, j + K.t(x0, 149, 'juntas', 's tm', 'start') + K.f(clip(v.j * 3 - 2), K.t(312, 176, '5/12', 'b to')));
    return h + K.f(clip(v.j * 4), K.r(x0, mez(26, 156, v.j), 2 * u, 28, 'fa', 3) + K.r(mez(x0, x0 + 2 * u, v.j), mez(84, 156, v.j), 3 * u, 28, 'fg', 3));
  };
  // Treinta láminas que se reparten en grupos; después, la mitad de dos tercios.
  const laminas = (v, K) => {
    const n = Math.round(v.n);
    let s = '';
    for (let k = 0; k < 5; k++) s += K.f(v.g, K.r(18 + k * 62, 24, 52, 88, k < v.n - 0.5 ? 'fg' : 'fc', 10));
    for (let i = 0; i < 30; i++) {
      const k = Math.floor(i / 6), c = Math.floor((i % 6) / 3), x = mez(62 + Math.floor(i / 3) * 24, 33 + k * 62 + c * 22, v.g), y = 44 + (i % 3) * 24;
      s += K.c(x, y, 8, k < v.n - 0.5 ? 'fG' : 'fA');
    }
    s += K.t(170, 136, n ? `${n} grupos: ${n * 6} láminas` : v.g > 0.5 ? '5 grupos de 6' : '30 láminas', n ? 'b tg' : 'b ta');
    s += K.f(v.r, VV.chip(92, 166, '30 ÷ 5 = 6', 'fa') + VV.chip(248, 166, `${n || 2} · 6 = ${(n || 2) * 6}`, 'fg'));
    let h = K.f(v.i * (1 - v.f), s);
    let b = K.r(30, 50, 280, 48, 'fc', 3) + K.r(30, 50, 280 * 2 / 3, 48, 'fa', 3) + K.l(30 + 280 / 3, 50, 30 + 280 / 3, 98, '') + K.l(30 + 560 / 3, 50, 30 + 560 / 3, 98, '');
    for (const i of [1, 3, 5]) b += K.f(v.h, K.l(30 + 280 * i / 6, 50, 30 + 280 * i / 6, 50 + 48 * clip(v.h), 'lm'));
    b += K.f(v.h, K.r(30, 50, 280 / 3, 48, 'fg', 3) + K.l(30 + 280 / 6, 50, 30 + 280 / 6, 98, 'lm'));
    b += K.t(30 + 280 / 3, 36, 'lo pintado: 2/3', 'ta') + K.f(v.h, K.t(30 + 280 / 6, 122, 'su mitad', 's tg') + K.t(170, 160, '2/6 = 1/3', 'B tg'));
    return h + K.f(v.f, b);
  };
  // 40 mil en una barra: lo gastado cae y la segunda fracción se saca de lo que quedó.
  const quedo = (v, K) => {
    const X = m => 30 + 7 * m, queda = v.b > 0.5 ? 20 : v.a > 0.5 ? 30 : 40;
    let h = K.t(mez(mez(170, 205, v.a), 240, v.b), 28, queda === 40 ? '40 mil' : `quedan ${queda} mil`, 'b ta');
    [[0, v.a, 'almuerzo'], [10, v.b, 'un tercio'], [20, 0, ''], [30, 0, '']].forEach(([m, cae, rot]) => {
      const y = mez(44, 126, cae);
      h += K.r(X(m) + 1.5 * clip(v.c), y, 70 - 3 * clip(v.c), 40, cae > 0.05 ? 'fg' : 'fa', 5) + K.f(v.c, K.t(X(m) + 35, y + 26, '10', 'b'));
      if (rot) h += K.f(clip(cae * 3 - 2), K.t(X(m) + 35, 186, rot, 's tg'));
    });
    h += [0, 1, 2].map(i => K.f(v.r * (i ? 1 : 1 - 2 * v.b), K.t(X(15 + i * 10), 104, '1/3', 's tm'))).join('');
    h += K.f(v.w, `<rect class="xl lf gr d" x="${X(10)}" y="40" width="93" height="48" rx="6"/>` + K.t(250, 146, '1/3 de 40: no', 'tf') + K.t(250, 168, 'ya cambió', 's tf'));
    return h + K.f(v.t * (1 - v.c), K.t(170, 70, 'el dinero', 's'));
  };
  // La cuadrícula de 100: filas, casillas y el círculo que muestra qué parte es.
  const grilla = (K, k) => { let h = ''; for (let i = 0; i < 100; i++) h += K.r(18 + (i % 10) * 15.5, 16 + Math.floor(i / 10) * 15.5, 13.5, 13.5, i < Math.round(k) ? 'fA' : 'fc', 2); return h; };
  const centesimas = (v, K) => {
    const k = Math.round(v.k), rot = { 1: 'una casilla', 10: 'una fila', 25: 'dos filas y cinco', 50: 'la mitad' }[k] || (k ? `${k} casillas` : '100 casillas');
    let h = grilla(K, v.k) + K.f(v.e, `<rect class="xl lg gr" x="13" y="11" width="163" height="163" rx="7"/>`) + K.t(95, 194, rot, 's tm');
    h += K.t(258, 50, k ? `${k / 100}` : '1 entero', k ? 'B ta' : 'b tg') + K.f(clip(v.k), K.t(258, 76, `${k} de 100`, 's tm'));
    h += K.f(v.q, K.c(258, 126, 34, 'fc') + K.sec(258, 126, 34, 90 - 3.6 * v.k, 90, 'fa') + K.t(258, 178, v.k > 37 ? 'medio' : 'un cuarto', 's ta'));
    return h + K.f(v.z, K.t(258, 196, '0.5 = 0.50', 's tg'));
  };
  const porciento = (v, K) => {
    const k = Math.round(v.k), val = Math.round(v.k * 1.5);
    let h = grilla(K, v.k) + K.f(v.e, `<rect class="xl lg gr" x="13" y="11" width="163" height="163" rx="7"/>`) + K.t(95, 194, k ? `${k} de cada 100` : 'las 100 casillas', 's tm');
    h += K.t(226, 52, k ? `${k} %` : '100 %', 'B ta');
    h += K.f(v.d, VV.flecha(226, 66, 226, 90, 'lg', { fluye: true }) + K.t(226, 116, (k / 100).toFixed(2), 'B tg') + K.t(226, 140, 'dos lugares', 's tm'));
    return h + K.f(v.t, K.t(298, 20, '150', 's') + K.r(284, 28, 28, 140, 'fc', 6) + K.r(284, 168 - 1.4 * v.k, 28, 1.4 * v.k, 'fg', 6) + K.t(298, 190, `${val}`, 'b tg'));
  };
  // Las capas de una cuenta: a la izquierda la capa que toca; a la derecha, cómo va quedando.
  const pastel = (v, K) => {
    const p = v.p, paso = Math.round(p);
    let h = '';
    ['paréntesis', 'potencias', '× y ÷', '+ y −'].forEach((c, i) => { h += VV.chip(56, 54 + i * 40, c, paso - 1 === i ? 'fg' : 'fc', paso - 1 === i ? '' : 'tm'); });
    const R = [[['4', 140], ['+', 166], ['2', 192], ['·', 215], ['(7 − 3)²', 266]], [['4', 140], ['+', 166], ['2', 192], ['·', 215], ['4²', 266]],
      [['4', 140], ['+', 166], ['2', 192], ['·', 215], ['16', 266]], [['4', 170], ['+', 208], ['32', 252]], [['36', 214]]];
    const MARCA = [[230, 74], [248, 36], [180, 108], [150, 128]];
    R.forEach((fila, k) => {
      const y = 36 + k * 40;
      if (k < 4) h += K.f(paso === k + 1 ? clip(1 - 2 * Math.abs(p - k - 1)) : 0, K.r(MARCA[k][0], y - 20, MARCA[k][1], 28, 'fa', 7));   // lo que se resuelve en este momento
      h += K.f(k ? clip(p - k + 1) : 1, fila.map(([t, x]) => K.t(x, y, t, k === 4 ? 'B to' : paso > k ? 'b tm' : 'b')).join(''));
    });
    return h;
  };
  // El número escondido como una caja: el doble, más 6, da 30; para hallarlo se quita y se reparte.
  const escondido = (v, K) => {
    const hallado = v.d > 0.5, rot = hallado ? '12' : 'x', W = mez(280, 224, v.d);
    let h = K.f(v.t, K.r(30, 18, W, 30, 'fa', 6) + K.t(30 + W / 2, 38, hallado ? '30 − 6 = 24' : 'en total: 30', 'b ta'));
    h += K.f(v.a, K.r(31, 64, 110, 36, 'fa', 6) + K.t(86, 88, rot, 'b ta')) + K.f(v.b, K.r(143, 64, 110, 36, 'fa', 6) + K.t(198, 88, rot, 'b ta'));
    h += K.f(v.c * (1 - 0.35 * clip(v.d)), K.r(255, mez(64, 108, v.d), 54, 36, 'fg', 6) + K.t(282, mez(88, 132, v.d), '+ 6', 'b tg'));
    h += K.f(v.d, K.t(142, 128, '24 ÷ 2 = 12', 'b ta'));
    let e = '';
    for (const x of [30, 176]) e += K.r(x, 156, 88, 30, 'fa', 6) + K.t(x + 44, 176, 'x', 'b ta') + K.r(x + 90, 156, 45, 30, 'fg', 6) + K.t(x + 112, 176, '6', 'b tg') + `<rect class="xl lf d" x="${x - 3}" y="152" width="141" height="38" rx="8"/>`;
    return h + K.f(v.e, e + K.t(170, 208, '2(x + 6): dos veces todo', 's tf'));
  };

  // ------------------------------------------------------------------------------------------- 1 · enteros: deber y tener
  xpLec('icf-ma-base-1', [
    ['Subir y bajar',
      xpMira('dibujo', 'Sumar es **moverse** por la recta: un positivo lleva a la derecha y un negativo, a la izquierda.', { dib: camina, v: { de: 2, x: 2, m: 0, t: 0 }, alto: 208 }, [
        ['Salimos de 2, como un termómetro que marca 2 grados.', { t: 1 }, '$2$'],
        ['Si la temperatura sube 4, damos 4 pasos a la derecha: llegamos a 6.', { x: 6 }, '$2 + 4 = 6$'],
        ['Volvamos al 2. Ahora la temperatura baja 7 grados.', { x: 2 }, '$2$'],
        ['Son 7 pasos a la izquierda: pasamos por el cero y quedamos en −5.', { x: -5 }, '$2 + (-7) = -5$'],
        ['Con dinero es igual: tener 2 mil y gastar 7 mil deja una deuda de 5 mil.', { m: 1 }, '$2 - 7 = -5$'],
      ], 'Sumar un positivo mueve a la derecha; sumar un negativo, a la izquierda. Al pasar el cero se sigue contando.'),
      xpHaz('recta', 'Sales de $-3$: arrastra la ficha para sumar $8$.', { modo: 'salto', min: -8, max: 8, desde: -3, suma: 8, meta: 5 }, 'Ocho pasos a la derecha: $-3 + 8 = 5$.'),
      xpHaz('recta', 'Ahora sales de $1$ y sumas $-6$.', { modo: 'salto', min: -8, max: 8, desde: 1, suma: -6, meta: -5 }, 'Seis pasos a la izquierda: $1 + (-6) = -5$.')],
    ['Restar es al revés',
      xpMira('dibujo', '**Restar** es caminar al revés de sumar. Por eso restar un negativo hace **subir**.', { dib: reves, v: { x: 4, s: 0, g: 0, p: 0 }, alto: 200 }, [
        ['Salimos de 4. Sumar 6 nos llevaría 6 pasos a la derecha.', { s: 6, g: 1 }, '$4$'],
        ['Restar 6 es ir al revés: 6 pasos a la izquierda. Llegamos a −2.', { x: -2 }, '$4 - 6 = -2$'],
        ['Volvamos al 4. ¿Qué será restar −3?', { x: 4, s: -3 }, '$4$'],
        ['Sumar −3 iría a la izquierda; restarlo va a la derecha. Llegamos a 7.', { x: 7 }, '$4 - (-3) = 7$'],
        ['Es como si te perdonaran una deuda de 3 mil: tu saldo sube 3.', { p: 1 }, '$4 - (-3) = 4 + 3$'],
      ], 'Restar es sumar el opuesto: restar un negativo sube. Quitar una deuda es ganar.'),
      xpHaz('recta', 'Haz $5 - 9$ con la ficha.', { modo: 'salto', min: -8, max: 8, desde: 5, resta: 9, meta: -4 }, 'Nueve pasos a la izquierda: $5 - 9 = -4$.'),
      xpHaz('recta', 'Y ahora $-6 - (-4)$: camina al revés de sumar $-4$.', { modo: 'salto', min: -8, max: 8, desde: -6, resta: -4, meta: -2 }, 'Quitar cuatro deudas sube cuatro: $-6 - (-4) = -6 + 4 = -2$.')],
    ['Repetir deudas',
      xpMira('dibujo', '**Multiplicar** es repetir el mismo salto. Una deuda repetida crece hacia los negativos.', { dib: cadena, v: { n: 0, g: 0, d: 0, w: 0 }, alto: 212 }, [
        ['Este salto mide −2: es deberle 2 mil a un amigo.', { n: 1 }, '$(-2) \\cdot 1 = -2$'],
        ['Si le debes 2 mil a cada uno de 3 amigos, el salto se repite 3 veces.', { n: 3 }, '$(-2) \\cdot 3 = -6$'],
        ['En total debes 6 mil: una deuda repetida sigue siendo deuda.', { d: 1 }, '$(-2) \\cdot 3 = -6$'],
        ['Si las veces son negativas, toda la cadena da la vuelta en el cero.', { g: 1 }, '$(-2) \\cdot (-3) = 6$'],
        ['Darle la vuelta a una deuda la vuelve ganancia: menos por menos da más.', { w: 1 }, '$(-2)(-3) = 6$'],
      ], 'Multiplicar es repetir saltos. Si las veces son negativas, la cadena da la vuelta: menos por menos da más.'),
      xpHaz('saltos', 'Cada salto mide $-3$. Lleva la punta hasta el aro.', { a: -3, min: -15, max: 15, meta: -9 }, 'Tres saltos de $-3$: $(-3) \\cdot 3 = -9$.'),
      xpMira('dibujo', 'Con varios factores no hay que pensar mucho: se **cuentan los signos menos**.', { dib: vueltas, v: { a: 0, b: 0, c: 0, m: 0, r: 0 }, alto: 214 }, [
        ['Multiplicamos 1 · 2 · 5. Sin signos menos, el producto es positivo: 10.', { m: 1 }],
        ['Con un signo menos, el producto da una vuelta y queda negativo.', { a: 1 }],
        ['Con dos, dos vueltas: una deshace la otra y vuelve a ser positivo.', { b: 1 }],
        ['Con tres, otra vuelta más: negativo otra vez.', { c: 1 }],
        ['No importa cuál es negativo, sino cuántos: par da más, impar da menos.', { r: 1 }],
      ], 'Número par de signos menos: el producto es positivo. Número impar: negativo.'),
      xpHaz('signos', 'Toca los factores para volverlos negativos y deja **dos** signos menos.', { factores: [3, 1, 2, 4], menos: 2 }, 'Dos signos menos, par: el producto es positivo.')],
    ['Ahora sí, un problema',
      xpHaz('recta', 'Un equipo empezó con $-4$ puntos de sanción y terminó con $3$ puntos. ¿Cuántos subió? Lleva la ficha de $-4$ a $3$ y cuenta.', { modo: 'distancia', min: -8, max: 8, ancla: -4, desde: -4, meta: 3 }, 'De $-4$ a $3$ hay $3 - (-4) = 7$: subió 7 puntos.')],
  ], 'Sumar mueve, restar va al revés, multiplicar repite y los signos menos se cuentan.');

  xpAmplia('icf-ma-base-1', {
    conecta: 'icf-ma-cuentas-2',
    desde: [
      ['Desde cero: deber y tener',
        xpMira('dibujo', 'Los números con signo dicen **de qué lado del cero** está algo: tener o deber, arriba o abajo.', { dib: lados, v: { e: 0, x: 0, t: 0, d: 0, c: 0, r: 0 }, alto: 224 }, [
          ['Ya sumas y restas. ¿Y si hay que quitar más de lo que se tiene?', {}],
          ['El cero es la frontera: ni tienes ni debes.', { e: 1 }],
          ['A la derecha están los positivos: tener 1, 2, 3 o 4 mil pesos.', { x: 4, t: 1 }, '$+4$'],
          ['A la izquierda, los negativos: −3 es deber 3 mil, o estar 3 grados bajo cero.', { x: -3, d: 1 }, '$-3$'],
          ['¿Qué es menos, −6 o −2? Deber 6 es peor que deber 2: −6 es menor.', { x: -6, c: 1 }, '$-6 < -2$'],
          ['La regla: en la recta es menor el que está más a la izquierda.', { r: 1 }, '$-6 < -2 < 0 < 4$'],
        ], 'El signo dice el lado: a la derecha del cero, tener; a la izquierda, deber. Es menor el que está más a la izquierda.'),
        xpHaz('recta', 'Arrastra la ficha hasta $-4$: deber 4 mil.', { modo: 'llegar', min: -8, max: 8, desde: 2, meta: -4 }, '$-4$ está cuatro pasos a la izquierda del cero.'),
        xpHaz('fichas', 'En tres pueblos hace $3$ °C, $-1$ °C y $-7$ °C. Ordénalos de la más fría a la más caliente.', { slots: fila('la más fría', 'la del medio', 'la más caliente'), fichas: ['3', '−1', '−7', '7'], meta: ['−7', '−1', '3'], alto: 96, pista: 'La más fría es la que está más a la izquierda del cero en la recta.' }, '$-7 < -1 < 3$: el más frío es el que está más lejos del cero hacia la izquierda.')],
    ],
    despues: [
      ['Más difícil: la distancia entre dos números',
        xpMira('dibujo', 'A veces no importa el lado sino **cuánto separa** dos números: cuánto subió una temperatura.', { dib: separa, v: { p: 0, x: -5, t: 0, u: 0, w: 0 }, alto: 216 }, [
          ['De madrugada hacía −5 grados y al mediodía, 2. ¿Cuánto subió?', { p: 1 }],
          ['Caminemos de −5 a 2 y contemos los pasos.', { x: 2 }, '$|2 - (-5)| = 7$'],
          ['Son 5 pasos hasta el cero y 2 más: 7 grados en total.', { t: 1 }, '$5 + 2 = 7$'],
          ['La cuenta es el mayor menos el menor: 2 − (−5) = 2 + 5 = 7.', { u: 1 }, '$2 - (-5) = 7$'],
          ['Quien hace 5 − 2 = 3 olvida el tramo que va bajo el cero.', { w: 1 }, '$5 - 2 = 3 \\text{ no}$'],
        ], 'La diferencia es el mayor menos el menor; si cruza el cero, se suman los dos tramos.'),
        xpHaz('recta', 'Una cava estaba a $-6$ °C y una ventana abierta la dejó en $3$ °C. Lleva la ficha y mide cuánto subió.', { modo: 'distancia', min: -8, max: 8, ancla: -6, desde: -6, meta: 3 }, 'De $-6$ a $3$ hay $3 - (-6) = 9$ grados.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un minero está a 50 m bajo tierra. Sube 20 m y luego baja dos veces 15 m cada vez. Con respecto a la superficie, queda en:', { letras: ABCD, paras: [['−80 m'], ['−45 m'], ['−60 m'], ['60 m']] }, [
        ['Escribe todo con signo: bajo tierra es −50; subir suma y bajar resta.', {}, '$-50 + 20 = -30$'],
        ['La A olvidó la subida: −50 − 30 = −80.', { luz: [0], nota: { 0: 'sin la subida' } }],
        ['Bajar dos veces 15 es bajar 30. La B baja una sola vez.', { luz: [1], nota: { 1: 'una sola bajada' } }],
        ['La D olvidó el signo: 60 m sería por encima del suelo.', { luz: [3], nota: { 3: 'sin signo' } }],
        ['−30 − 30 = −60. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$-50 + 20 - 2 \\cdot 15 = -60$'],
      ], 'Escribe cada movimiento con su signo y haz uno a la vez; las bajadas repetidas se multiplican.'),
      xpHaz('hoja', 'Un pez está en $-12$ m. Sube 5 m y luego baja 9 m. Toca dónde queda.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['−26 m'], ['2 m'], ['−8 m'], ['−16 m']], pista: 'Subir acerca al cero y bajar aleja. Haz un movimiento a la vez.' }, '$-12 + 5 = -7$ y $-7 - 9 = -16$ m.')],
    cierre: 'El signo dice el lado; sumar mueve, restar va al revés, multiplicar repite y una diferencia cuenta los dos tramos.',
  });

  // ------------------------------------------------------------------------------------------- 2 · fracciones con barras
  xpLec('icf-ma-base-2', [
    ['La misma cantidad',
      xpMira('dibujo', 'Dos fracciones pueden verse distintas y valer **lo mismo**. Mira las barras.', { dib: equivale, v: { a: 0, b: 0, k: 1, m: 0, s: 0 }, alto: 200 }, [
        ['Una barra partida en 3, con 2 partes tomadas: dos tercios.', { a: 1 }, '$\\tfrac23$'],
        ['Partimos cada tercio en 2: ahora hay 6 partes y tomamos 4.', { b: 1, k: 2 }, '$\\tfrac23 = \\tfrac46$'],
        ['Partiendo cada tercio en 4 quedan 8 de 12. Lo pintado no cambió.', { k: 4 }, '$\\tfrac23 = \\tfrac{8}{12}$'],
        ['Multiplicar arriba y abajo por el mismo número no cambia la cantidad.', { m: 1 }, '$\\tfrac{2 \\cdot 4}{3 \\cdot 4} = \\tfrac{8}{12}$'],
        ['Al revés se simplifica: 8/12 dividido arriba y abajo entre 4 es 2/3.', { m: 0, s: 1 }, '$\\tfrac{8 \\div 4}{12 \\div 4} = \\tfrac23$'],
      ], 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción equivalente.'),
      xpHaz('barras', 'Muestra $\\tfrac34$ en una barra de **8** pedazos: córtala con la regla de abajo y llénala.', { meta: [3, 4], d: 4, cortar: true, dpide: 8 }, 'Tres cuartos son seis octavos: $\\tfrac34 = \\tfrac68$.')],
    ['Pedazos del mismo tamaño',
      xpMira('dibujo', 'Para **comparar o sumar** fracciones hay que usar pedazos del mismo tamaño.', { dib: doceavos, v: { e: 0, d: 0, c: 0, s: 0, j: 0 }, alto: 196 }, [
        ['¿Qué es más, 3/4 o 2/3? Los pedazos no miden igual y cuesta decidir.', { e: 1 }],
        ['Las cortamos en doceavos: 3/4 son 9 pedazos y 2/3 son 8.', { d: 1 }, '$\\tfrac{9}{12} > \\tfrac{8}{12}$'],
        ['Con pedazos iguales se compara contando: 3/4 es mayor.', { c: 1 }, '$\\tfrac34 > \\tfrac23$'],
        ['Para sumar 1/6 y 1/4 también se pasan a doceavos: 2 y 3 pedazos.', { s: 1, c: 0 }, '$\\tfrac{2}{12} + \\tfrac{3}{12}$'],
        ['Se juntan los pedazos: 5 doceavos. El tamaño del pedazo no cambia.', { j: 1 }, '$\\tfrac16 + \\tfrac14 = \\tfrac{5}{12}$'],
      ], 'Con pedazos del mismo tamaño se compara contando y se suman los de arriba; el de abajo no cambia.'),
      xpHaz('barras', 'Suma $\\tfrac12$ y $\\tfrac13$: busca un corte donde quepan los dos y llena el resultado.', { meta: [5, 6], d: 2, cortar: true }, 'En sextos: $\\tfrac12 + \\tfrac13 = \\tfrac36 + \\tfrac26 = \\tfrac56$.')],
    ['La fracción de una cantidad',
      xpMira('dibujo', 'Una fracción también sirve para tomar **una parte de una cantidad**.', { dib: laminas, v: { i: 0, g: 0, n: 0, r: 0, f: 0, h: 0 }, alto: 196 }, [
        ['Hay 30 láminas y quieres dos quintos. ¿Cuántas son?', { i: 1 }],
        ['Se reparten en 5 grupos iguales: 6 en cada uno.', { g: 1 }, '$30 \\div 5 = 6$'],
        ['Dos quintos son dos de esos grupos: 12 láminas.', { n: 2 }, '$2 \\cdot 6 = 12$'],
        ['La regla: divide entre el de abajo y multiplica por el de arriba.', { r: 1 }, '$\\tfrac25 \\text{ de } 30 = 12$'],
        ['Si fueran tres quintos, serían tres grupos: 18 láminas.', { n: 3 }, '$\\tfrac35 \\text{ de } 30 = 18$'],
        ['También se saca una fracción de otra fracción: ¿cuánto es la mitad de dos tercios?', { f: 1 }, '$\\tfrac12 \\text{ de } \\tfrac23$'],
        ['Partimos cada tercio en 2: lo pintado son 4 sextos, y su mitad son 2 sextos, un tercio.', { h: 1 }, '$\\tfrac12 \\cdot \\tfrac23 = \\tfrac26 = \\tfrac13$'],
      ], 'Fracción de una cantidad: divide entre el de abajo y multiplica por el de arriba. De una fracción: se multiplica.'),
      xpHaz('barras', 'De un viaje de 28 km ya recorriste tres cuartos. Marca esa parte y descubre cuántos kilómetros llevas.', { meta: [3, 4], d: 4, total: 28 }, 'Cada cuarto son 7 km: $\\tfrac34 \\text{ de } 28 = 21$.')],
    ['Ahora sí, un problema',
      xpHaz('barras', 'Una cuerda de 36 m se reparte y Juan se lleva cinco sextos. Corta la cuerda y toma su parte.', { meta: [5, 6], d: 1, cortar: true, total: 36 }, 'Cada sexto son 6 m: $\\tfrac56 \\text{ de } 36 = 30$ m.')],
  ], 'Fracciones iguales, pedazos del mismo tamaño y la fracción de una cantidad.');

  xpAmplia('icf-ma-base-2', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('dibujo', 'Una **fracción** sale de partir algo en partes **iguales** y tomar algunas.', { dib: tableta, v: { t: 0, c: 0, b: 0, n: 0, a: 0, q: 0, e: 0 }, alto: 200 }, [
          ['Con los enteros contaste pasos completos. Ahora vamos a partir el entero.', { t: 1 }],
          ['Partimos la barra en 5 partes iguales. Ese 5 va abajo: es el denominador.', { c: 1, b: 1, t: 0 }, '$\\tfrac{\\ }{5}$'],
          ['Tomamos 3 de esas partes. Ese 3 va arriba: es el numerador.', { n: 3, a: 1 }, '$\\tfrac35$'],
          ['Se lee «tres quintos»: tres partes de cinco iguales.', { q: 1 }, '$\\tfrac35$'],
          ['Si las partes no fueran iguales, no sería una fracción: solo un pedazo.', { q: 0, e: 1 }],
        ], 'Abajo va en cuántas partes iguales se parte; arriba, cuántas se toman.'),
        xpHaz('barras', 'Esta barra viene cortada en novenos. Arrastra sobre ella hasta tomar **cuatro**.', { meta: [4, 9], d: 9 }, 'Cuatro de nueve partes iguales: $\\tfrac49$.')],
    ],
    despues: [
      ['Más difícil: la parte de lo que quedó',
        xpMira('dibujo', 'Cuidado con «**de lo que queda**»: la segunda fracción no se saca del total.', { dib: quedo, v: { t: 0, c: 0, a: 0, r: 0, b: 0, w: 0 }, alto: 196 }, [
          ['Hay 40 mil pesos y se gasta un cuarto en un almuerzo.', { t: 1, c: 1 }, '$40 \\div 4 = 10$'],
          ['Un cuarto son 10 mil: quedan 30 mil.', { a: 1 }, '$40 - 10 = 30$'],
          ['Ahora se gasta un tercio de lo que queda: de los 30 mil.', { r: 1 }, '$30 \\div 3 = 10$'],
          ['Un tercio de 30 son 10: quedan 20 mil.', { b: 1 }, '$30 - 10 = 20$'],
          ['Sacar el tercio de 40 sería un error: la barra ya había cambiado.', { w: 1 }],
        ], '«De lo que queda» se saca de lo que quedó, no del total del principio.'),
        xpHaz('barras', 'Quedaron 24 naranjas y se regalan dos tercios de ellas. Marca lo regalado.', { meta: [2, 3], d: 3, total: 24 }, 'Cada tercio son 8: se regalan $\\tfrac23 \\text{ de } 24 = 16$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pedro tiene 36 000 pesos. Gasta un cuarto en un libro y luego un tercio de lo que le queda en comida. ¿Cuánto le queda?', { letras: ABCD, paras: [['9 000'], ['15 000'], ['18 000'], ['27 000']] }, [
        ['Un cuarto de 36 000 son 9 000: después del libro quedan 27 000.', {}, '$36\\,000 - 9\\,000 = 27\\,000$'],
        ['La D se queda ahí: olvidó la comida.', { luz: [3], nota: { 3: 'falta un gasto' } }],
        ['La B saca el tercio de los 36 000, no de lo que quedaba.', { luz: [1], nota: { 1: 'tercio del total' } }],
        ['La A es lo que costó la comida, no lo que le queda.', { luz: [0], nota: { 0: 'lo gastado' } }],
        ['Un tercio de 27 000 son 9 000: quedan 18 000. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$27\\,000 - 9\\,000 = 18\\,000$'],
      ], 'Haz un gasto a la vez y fíjate de qué cantidad se saca cada fracción.'),
      xpHaz('hoja', 'Una huerta de 48 m² siembra la mitad con maíz y un tercio de lo que queda con fríjol. Toca cuántos m² tienen fríjol.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['16 m²'], ['8 m²'], ['24 m²'], ['4 m²']], pista: 'El tercio se saca de lo que quedó sin maíz, no de los 48.' }, 'Sin maíz quedan 24 m² y un tercio de 24 son 8 m².')],
    cierre: 'Una fracción parte en iguales; con pedazos del mismo tamaño se compara y se suma, y «de lo que queda» se saca de lo que quedó.',
  });

  // ------------------------------------------------------------------------------------------- 3 · decimales y el porcentaje como factor
  xpLec('icf-ma-base-3', [
    ['Correr el punto',
      xpMira('dibujo', 'Multiplicar por **10, 100 o 1 000** corre el punto a la derecha; por **0.1 o 0.01**, a la izquierda.', { dib: coma, v: { k: 0, n: '2.45', t: '2.45' }, alto: 130 }, [
        ['El número 2.45: dos enteros, cuatro décimas y cinco centésimas.', {}, '$2.45$'],
        ['Por 10, el punto corre un lugar a la derecha: 24.5.', { k: 1, t: '× 10' }, '$2.45 \\times 10 = 24.5$'],
        ['Por 100, dos lugares: 245. Corre tantos lugares como ceros hay.', { k: 2, t: '× 100' }, '$2.45 \\times 100 = 245$'],
        ['Por 0.1 el número se achica: el punto va un lugar a la izquierda.', { k: -1, t: '× 0.1' }, '$2.45 \\times 0.1 = 0.245$'],
        ['Dividir entre 10 es lo mismo que multiplicar por 0.1.', { k: -1, t: '÷ 10' }, '$2.45 \\div 10 = 0.245$'],
      ], 'Por 10, 100 o 1 000 el punto corre a la derecha tantos lugares como ceros; por 0.1 o 0.01, a la izquierda.'),
      xpHaz('dibujo', 'Un lápiz cuesta 1.8 mil. Corre el punto para hallar cuánto cuestan **100** lápices.', { dib: coma, v: { k: 0, n: '1.8', t: '1.8 × 100' }, metas: { k: 2 }, alto: 196,
        manijas: [{ k: 'k', min: -3, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('1.8', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$1.8 \\times 100 = 180$ mil: el punto corre dos lugares y se agrega un cero.')],
    ['De cada cien',
      xpMira('dibujo', 'Un **porcentaje** es una cantidad de cada 100, y también se escribe como decimal.', { dib: porciento, v: { k: 0, e: 0, d: 0, t: 0 }, alto: 204 }, [
        ['La cuadrícula entera es el 100 %: las 100 casillas.', { e: 1 }],
        ['Pintamos 40 casillas: es el 40 %, 40 de cada 100.', { k: 40, e: 0 }, '$40\\,\\% = \\tfrac{40}{100}$'],
        ['Como decimal son 40 centésimas, 0.40: el punto corre dos lugares a la izquierda.', { d: 1 }, '$40\\,\\% = 0.4$'],
        ['Para sacar el 40 % de 150 se multiplica por 0.4: da 60.', { t: 1 }, '$0.4 \\cdot 150 = 60$'],
        ['Ojo: el 8 % es 0.08, no 0.8. Con una sola cifra se pone un cero.', { k: 8, t: 0 }, '$8\\,\\% = 0.08$'],
      ], 'Un porcentaje es de cada 100: el 40 % es 0.4 y el 8 % es 0.08. Para sacarlo de algo, se multiplica.'),
      xpHaz('cien', 'Una caja trae 80 huevos y el 15 % salió roto. Pinta el 15 % y mira cuántos son.', { meta: 15, total: 80 }, '$0.15 \\cdot 80 = 12$ huevos rotos.')],
    ['El porcentaje como factor',
      xpMira('dibujo', 'Subir o bajar un porcentaje es **multiplicar por un factor**: el 100 % más o menos el cambio.', { dib: factor, v: { b: 100, t: '' }, alto: 150 }, [
        ['Un arriendo de 600 mil: es el 100 % del precio.', { t: '600 mil' }],
        ['Sube 15 %: ahora es el 115 % del precio de antes.', { b: 115, t: '100 % + 15 %' }, '$115\\,\\% = 1.15$'],
        ['El precio nuevo es 600 por 1.15: 690 mil, en un solo paso.', { b: 115, t: '690 mil' }, '$600 \\cdot 1.15 = 690$'],
        ['Si en cambio baja 30 %, queda el 70 %: se multiplica por 0.7.', { b: 70, t: '100 % − 30 %' }, '$600 \\cdot 0.7 = 420$'],
        ['El factor es 1 más el cambio si sube, y 1 menos el cambio si baja.', { b: 70, t: '420 mil' }],
      ], 'Subir un porcentaje es multiplicar por 1 más el cambio; bajarlo, por 1 menos el cambio.'),
      xpHaz('dibujo', 'Mueve la barra de ahora hasta el **factor** que baja un precio 25 %.', { dib: factor, v: { b: 100, t: 'baja 25 %' }, metas: { b: 75 }, alto: 190,
        manijas: [{ k: 'b', min: 50, max: 150, paso: 5, et: 'ahora, en % de antes' }], lee: v => `$\\times ${v.b / 100}$`, dice: v => (v.b > 100 ? 'Así el precio sube.' : v.b < 100 ? 'Así el precio baja.' : 'Así el precio no cambia.') }, 'Bajar 25 % deja el 75 %: el factor es 0.75.')],
    ['Ahora sí, un problema',
      xpHaz('cien', 'En un colegio de 300 estudiantes, el 12 % usa gafas. Pinta ese porcentaje y mira cuántos son.', { meta: 12, total: 300 }, '$0.12 \\cdot 300 = 36$ estudiantes.')],
  ], 'Correr el punto, el porcentaje como decimal y el porcentaje como factor.');

  xpAmplia('icf-ma-base-3', {
    conecta: 'icf-ma-base-2',
    desde: [
      ['Desde cero: décimas y centésimas',
        xpMira('dibujo', 'Un **decimal** cuenta partes de 10 y de 100. La cuadrícula de 100 lo muestra.', { dib: centesimas, v: { k: 0, e: 0, q: 0, z: 0 }, alto: 204 }, [
          ['En las fracciones partiste barras. Esta cuadrícula es un entero partido en 100.', { e: 1 }],
          ['Una fila es una décima: 10 de 100. Se escribe 0.1.', { k: 10, e: 0 }, '$\\tfrac{10}{100} = 0.1$'],
          ['Una casilla sola es una centésima: 0.01.', { k: 1 }, '$\\tfrac{1}{100} = 0.01$'],
          ['Dos filas y cinco casillas: 25 centésimas, 0.25. Es un cuarto del entero.', { k: 25, q: 1 }, '$0.25 = \\tfrac{25}{100} = \\tfrac14$'],
          ['0.5 y 0.50 son lo mismo: 50 casillas. Los ceros al final no cambian nada.', { k: 50, z: 1 }, '$0.5 = 0.50$'],
        ], 'Una décima es una fila de 10; una centésima, una casilla. 0.25 son 25 de 100.'),
        xpHaz('cien', 'Pinta **0.37** del entero.', { meta: 37 }, '$0.37$ son 37 centésimas: tres filas y siete casillas.')],
    ],
    despues: [
      ['Más difícil: volver al precio de antes',
        xpMira('dibujo', 'Si ya se aplicó un porcentaje, para **volver atrás** se **divide** entre el factor.', { dib: factor, v: { b: 80, t: '' }, alto: 150 }, [
          ['Con un descuento del 20 %, un abrigo quedó en 160 mil.', { t: 'ahora: 160 mil' }],
          ['160 no es el 100 %: es el 80 % del precio de antes.', { t: '160 = 80 % de antes' }, '$160 = 0.8 \\cdot \\text{antes}$'],
          ['Antes por 0.8 dio 160. Para deshacerlo se divide 160 entre 0.8.', { t: '160 ÷ 0.8' }, '$160 \\div 0.8 = 200$'],
          ['El precio de antes era 200 mil. Comprobación: 200 por 0.8 da 160.', { t: 'antes: 200 mil' }, '$200 \\cdot 0.8 = 160$'],
          ['Sumarle el 20 % a 160 da 192: no sirve, porque el 20 % era de 200.', { t: '192 no' }],
        ], 'Para volver al precio de antes se divide entre el factor; sumar el mismo porcentaje no sirve.'),
        xpHaz('fichas', 'Tras subir 25 %, un pasaje quedó en 5 000. Pon el factor y el precio de antes.', { slots: fila('factor', 'antes'), fichas: ['1.25', '4 000', '0.75', '3 750', '1.025'], meta: ['1.25', '4 000'], alto: 96, pista: 'Subir 25 % es multiplicar por 1.25. Para volver, divide entre ese factor.' }, '$5\\,000 \\div 1.25 = 4\\,000$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un televisor costaba 1 200 000 pesos y bajó 25 %. ¿Cuál cuenta da el precio nuevo?', { letras: ABCD, paras: [['1 200 000 · 0.25'], ['1 200 000 − 25'], ['1 200 000 · 0.75'], ['1 200 000 · 1.25']] }, [
        ['Bajar 25 % es quedarse con el 75 % del precio.', {}, '$100\\,\\% - 25\\,\\% = 75\\,\\%$'],
        ['La A calcula solo el descuento: 300 000.', { luz: [0], nota: { 0: 'solo el descuento' } }],
        ['La B resta 25 pesos: un porcentaje no se resta como número suelto.', { luz: [1], nota: { 1: 'resta 25' } }],
        ['La D sube el precio en vez de bajarlo.', { luz: [3], nota: { 3: 'sube' } }],
        ['La C multiplica por 0.75: 900 000. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$1\\,200\\,000 \\cdot 0.75 = 900\\,000$'],
      ], 'Bajar un porcentaje es multiplicar por lo que queda; subirlo, por 1 más el cambio.'),
      xpHaz('hoja', 'Un sueldo de 2 000 000 sube 6 %. Toca el sueldo nuevo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['2 120 000'], ['2 006 000'], ['120 000'], ['2 600 000']], pista: 'Subir 6 % es multiplicar por 1.06. Ojo: 6 % es 0.06, no 0.6.' }, '$2\\,000\\,000 \\cdot 1.06 = 2\\,120\\,000$.')],
    cierre: 'Correr el punto multiplica o divide por 10; un porcentaje es un decimal y subir o bajar es multiplicar por un factor.',
  });

  // ------------------------------------------------------------------------------------------- 4 · orden de operaciones y despeje
  xpLec('icf-ma-base-4', [
    ['La cuenta por capas',
      xpMira('dibujo', 'En una cuenta larga **el orden importa**: se resuelve por capas.', { dib: pastel, v: { p: 0 }, alto: 210 }, [
        ['Primero lo que está entre paréntesis: 7 − 3 = 4.', { p: 1 }, '$7 - 3 = 4$'],
        ['Luego la potencia: 4 al cuadrado es 16.', { p: 2 }, '$4^2 = 16$'],
        ['Después multiplicaciones y divisiones: 2 por 16 es 32.', { p: 3 }, '$2 \\cdot 16 = 32$'],
        ['Al final sumas y restas: 4 + 32 = 36. Sumar 4 + 2 primero daría otra cosa.', { p: 4 }, '$4 + 32 = 36$'],
      ], 'Primero paréntesis, luego potencias, después × y ÷, y al final + y −.'),
      xpHaz('capas', 'Toca la operación que va primero; sigue hasta que quede un número.', { expr: '10 - 3 * ( 5 - 2 )' }, 'Capa por capa: $10 - 3 \\cdot 3 = 10 - 9 = 1$.'),
      xpHaz('capas', '× y ÷ van en la misma capa: entre ellas va primero la de la izquierda.', { expr: '24 / 4 * 2 + 1' }, '$24 \\div 4 = 6$, $6 \\cdot 2 = 12$ y $12 + 1 = 13$.')],
    ['La máquina al revés',
      xpMira('dibujo', 'Si se sabe lo que **salió**, se halla lo que **entró** deshaciendo los pasos **al revés**.', { dib: maquina, v: { x: 0, s: 0, t: 'salió 17 mil' }, alto: 130 }, [
        ['El parqueadero cobró 17 mil. ¿Cuántas horas fueron?', {}],
        ['La máquina primero multiplicó por 2 y después sumó 3.', { t: 'primero × 2, después + 3' }],
        ['Al revés, lo último se deshace primero: 17 − 3 = 14.', { t: '17 − 3 = 14' }, '$17 - 3 = 14$'],
        ['Después se deshace la multiplicación: 14 ÷ 2 = 7 horas.', { t: '14 ÷ 2 = 7' }, '$14 \\div 2 = 7$'],
        ['Comprobación: con 7 horas sale 3 + 2 · 7 = 17. Eran 7.', { x: 7, s: 1, t: 'comprobación' }, '$3 + 2 \\cdot 7 = 17$'],
      ], 'Para hallar lo que entró se deshacen los pasos en orden inverso: primero se quita lo sumado y luego se divide.'),
      xpHaz('dibujo', 'El parqueadero cobró **21** mil. Mueve las horas hasta que salga eso.', { dib: maquina, v: { x: 0, s: 1, t: 'debe salir 21' }, metas: { x: 9 }, alto: 170,
        manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'horas' }], lee: v => `$3 + 2 \\cdot ${v.x} = ${3 + 2 * v.x}$`, dice: v => (3 + 2 * v.x > 21 ? 'Sale más de 21.' : 3 + 2 * v.x < 21 ? 'Sale menos de 21.' : 'Sale justo 21.') }, 'Al revés: $21 - 3 = 18$ y $18 \\div 2 = 9$ horas.')],
    ['La balanza',
      xpMira('dibujo', 'Una **ecuación** es una balanza derecha: lo que se haga a un lado se hace al otro.', { dib: balanza, v: { L: '5x + 2', R: '2x + 17', tilt: 0 }, alto: 140 }, [
        ['La balanza está derecha: 5x + 2 pesa lo mismo que 2x + 17. Hay x en los dos platos.', {}, '$5x + 2 = 2x + 17$'],
        ['Se quitan 2x de cada plato: las x quedan de un solo lado y sigue derecha.', { L: '3x + 2', R: '17' }, '$3x + 2 = 17$'],
        ['Se quitan 2 de cada lado para dejar solas las x.', { L: '3x', R: '15' }, '$3x = 15$'],
        ['Se parte cada lado en 3: una x pesa 5.', { L: 'x', R: '5' }, '$x = 5$'],
        ['Si se quita de un solo lado, la balanza se inclina: ya no es una igualdad.', { L: '3x', R: '17', tilt: 1 }],
        ['La regla: lo mismo a los dos lados. Así se despeja.', { L: 'x', R: '5', tilt: 0 }],
      ], 'Lo que se haga a un lado de la ecuación se hace al otro: así sigue siendo cierta.'),
      xpHaz('fichas', 'Resuelve $4x + 3 = x + 18$ con la balanza: pon cada renglón.', { slots: fila('sin la x', 'sin el 3', 'repartir'), fichas: ['3x + 3 = 18', '3x = 15', 'x = 5', '5x + 3 = 18', '3x = 21', 'x = 15'], meta: ['3x + 3 = 18', '3x = 15', 'x = 5'], alto: 96, pista: 'Primero quita una x de cada lado; después el 3 y al final reparte entre 3.' }, '$3x + 3 = 18$, $3x = 15$ y $x = 5$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un gimnasio cobra 20 mil de matrícula y 30 mil por mes. Alguien pagó 170 mil. Pon la ecuación y los meses.', { slots: fila('ecuación', 'meses'), fichas: ['20 + 30m = 170', '30 + 20m = 170', '50m = 170', '5', '6'], meta: ['20 + 30m = 170', '5'], alto: 96, pista: 'La matrícula se paga una vez; lo del mes se multiplica.' }, '$170 - 20 = 150$ y $150 \\div 30 = 5$ meses.')],
  ], 'Capas en orden, la máquina al revés y la balanza: lo mismo a los dos lados.');

  xpAmplia('icf-ma-base-4', {
    conecta: 'icf-ma-base-3',
    desde: [
      ['Desde cero: una letra es un número',
        xpMira('dibujo', 'Una **letra** en una fórmula es un número que todavía no se conoce. **Reemplazar** es ponerle un valor.', { dib: maquina, v: { x: 0, s: 0, t: 'C = 3 + 2h' }, alto: 130 }, [
          ['Con los porcentajes multiplicaste por un factor. Una fórmula también es una cuenta: C = 3 + 2h.', {}],
          ['Un parqueadero cobra 3 mil por entrar y 2 mil por hora. La h son las horas.', { t: 'h = horas' }],
          ['Si son 4 horas, se reemplaza la h por 4.', { x: 4, t: 'C = 3 + 2 · 4' }, '$C = 3 + 2 \\cdot 4$'],
          ['Primero la multiplicación, 2 por 4 son 8; después la suma: 11 mil.', { x: 4, s: 1, t: '3 + 8 = 11' }, '$3 + 8 = 11$'],
          ['La fórmula es como una máquina: entra un número y sale otro.', { x: 6, s: 1, t: 'con 6 horas: 15' }, '$3 + 2 \\cdot 6 = 15$'],
        ], 'Reemplazar es poner el número en lugar de la letra y hacer la cuenta en orden.'),
        xpHaz('fichas', 'Reemplaza en $C = 3 + 2h$: pon lo que se paga con 2 y con 10 horas.', { slots: fila('2 horas', '10 horas'), fichas: ['7', '23', '10', '25', '13'], meta: ['7', '23'], alto: 96, pista: 'Multiplica las horas por 2 y después suma 3.' }, '$3 + 2 \\cdot 2 = 7$ y $3 + 2 \\cdot 10 = 23$ mil.')],
    ],
    despues: [
      ['Más difícil: del español a la ecuación',
        xpMira('dibujo', 'Muchos problemas vienen **en palabras**: se traducen a una ecuación antes de deshacer.', { dib: escondido, v: { a: 0, b: 0, c: 0, t: 0, d: 0, e: 0 }, alto: 214 }, [
          ['«El doble de un número, más 6, da 30». El número que falta es x.', { a: 1 }],
          ['«El doble de un número» se escribe 2x.', { b: 1 }],
          ['«Más 6» va después: 2x + 6. Y eso da 30.', { c: 1, t: 1 }, '$2x + 6 = 30$'],
          ['Ahora se deshace al revés: 30 − 6 = 24 y 24 ÷ 2 = 12.', { d: 1 }, '$x = 12$'],
          ['«El doble de la suma de un número y 6» sería distinto: 2(x + 6).', { e: 1 }, '$2(x + 6) \\ne 2x + 6$'],
        ], 'Primero se traduce la frase a una ecuación; después se deshace en orden inverso.'),
        xpHaz('fichas', '«El triple de un número, menos 4, da 26.» Pon la ecuación y el número.', { slots: fila('ecuación', 'número'), fichas: ['3x − 4 = 26', '3(x − 4) = 26', '10', '12', '22'], meta: ['3x − 4 = 26', '10'], alto: 96, pista: 'Primero el triple y después se quitan 4. Para deshacer: suma 4 y reparte entre 3.' }, '$3x - 4 = 26$, $3x = 30$ y $x = 10$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda cobra 4 000 pesos de domicilio y 2 500 por cada libra de arroz. Un pedido costó 19 000. ¿Cuántas libras se pidieron?', { letras: ABCD, paras: [['7.6'], ['6'], ['9.2'], ['15 000']] }, [
        ['La cuenta es 4 000 + 2 500 L = 19 000: el domicilio se paga una sola vez.', {}, '$4\\,000 + 2\\,500L = 19\\,000$'],
        ['La A divide 19 000 entre 2 500 sin quitar el domicilio.', { luz: [0], nota: { 0: 'sin quitar' } }],
        ['La C suma el domicilio en vez de quitarlo.', { luz: [2], nota: { 2: 'suma' } }],
        ['La D quitó el domicilio, pero olvidó repartir entre 2 500.', { luz: [3], nota: { 3: 'sin dividir' } }],
        ['19 000 − 4 000 = 15 000 y 15 000 ÷ 2 500 = 6. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$L = 6$'],
      ], 'Escribe la ecuación con lo fijo y lo que se repite; después quita lo fijo y reparte.'),
      xpHaz('hoja', 'Una academia cobra 50 mil de inscripción y 80 mil por mes. Alguien pagó 370 mil. Toca cuántos meses.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['5'], ['4.6'], ['4'], ['320']], pista: 'Quita primero la inscripción, que se paga una vez; después reparte entre lo de cada mes.' }, '$370 - 50 = 320$ y $320 \\div 80 = 4$ meses.')],
    cierre: 'Una letra es un número que falta; la cuenta va por capas y para despejar se deshace al revés, igual a los dos lados.',
  });
}
;
//#archivo js/explora-icf-ma-potencias.js
// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (cuadrados
// que crecen, exponentes, el punto que se corre, la escalera de × 10, el plano con su punto); solo la práctica del examen es A–D.
// Ejemplos propios, que no salen en los ejercicios de la lección (js/courses/preicfes-ma-potencias.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];
  const M = n => String(Math.round(n)).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // El número n con el punto corrido k lugares (k > 0 a la derecha).
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const conEsp = s => { const [e, d] = s.split('.'); return mil(e) + (d ? `.${d}` : ''); };
  // Cifras quietas en sus casillas y el punto que se mueve. v { n, k, t }
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -6; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      if (x < 6 || x > 334) continue;
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');
  };
  // (−4)² frente a −4²: dos tarjetas; a y b revelan cada resultado. v { a, b }
  const signo = (v, K) => {
    const card = (x, tit, paso, res, on, cls) => K.r(x, 14, 150, 106, 'fc', 10) + K.t(x + 75, 44, tit, 'b ta') + K.t(x + 75, 74, paso, 's') + (on ? K.t(x + 75, 104, res, `b ${cls}`) : '');
    return card(10, '(−4)²', '(−4) · (−4)', '= 16', v.a >= 0.5, 'ta') + card(180, '−4²', '−(4 · 4)', '= −16', v.b >= 0.5, 'tg');
  };
  // Una recta de números con el cuadrado de cada entero encima; la bandera en x. v { x, lo, hi }
  const encierra = (v, K) => {
    const lo = v.lo ?? 2, hi = v.hi ?? 7, X = t => 34 + (t - lo) / (hi - lo) * 272, y = 84;
    let h = K.l(X(lo), y, X(hi), y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - 6, X(t), y + 6, 'lm') + K.t(X(t), y + 24, t, 's') + K.t(X(t), y - 20, `${t * t}`, 's tm');
    h += K.t(34, 40, 'cuadrados:', 's tm', 'start');
    if (v.x != null) h += K.l(X(v.x), y - 52, X(v.x), y, 'la') + K.p([[X(v.x), y - 52], [X(v.x) + 20, y - 45], [X(v.x), y - 38]], 'fA');
    return h + K.t(170, 136, v.t || '', 'ta');
  };
  // La escalera de potencias de diez: b marcado y la ficha k saltos más arriba. v { k, b, tb, lo, hi, t }
  const escalera = (v, K) => {
    const lo = v.lo, hi = v.hi, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = Math.round(v.k);
    let h = K.l(X(lo), y, X(hi), y, 'lm') + K.t(170, 22, v.t || '', 'ta');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(v.b + i), b = X(v.b + i + 1); h += K.arc((a + b) / 2, y, (b - a) / 2, 0, 180, 'la gr') + K.t((a + b) / 2, y - (b - a) / 2 - 6, '×10', 's ta'); }
    return h + K.c(X(v.b), y, 6, 'fg') + K.t(X(v.b), y + 44, v.tb || '', 's tg') + K.c(X(v.b + v.k), y, 7, 'fA');
  };
  // Un número grande y su forma m · 10^k. v { n, m, k }
  const cient = (v, K) => {
    const k = Math.round(v.k);
    return K.t(170, 34, conEsp(v.n), 'B') + K.t(170, 80, `${v.m} · 10${SUP(k)}`, 'B ta') + K.t(170, 110, `= ${conEsp(corre(v.m, k))}`, 's tm');
  };
  // Renglones que aparecen uno a uno. v { n, l: [...] }
  const pasos = (v, K) => v.l.slice(0, Math.round(v.n)).map((s, i) => K.t(170, 30 + i * 32, s, i === v.l.length - 1 ? 'b ta' : 's')).join('');

  // El plano de −5 a 5. v { x, y, pts: [[x, y, rótulo]], cam: [x0, y0] desde donde se camina, ref: 'x' | 'y', oculto, et }
  const PU = 16, PX = x => 170 + x * PU, PY = y => 96 - y * PU;
  const plano = (v, K) => {
    let h = '';
    for (let i = -5; i <= 5; i++) h += K.l(PX(i), PY(-5), PX(i), PY(5), i ? 'lr' : 'lm') + K.l(PX(-5), PY(i), PX(5), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    h += K.t(PX(5) + 4, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(5) + 9, 'y', 's tm', 'start');
    if (v.ref) h += v.ref === 'x' ? K.l(PX(-5), PY(0), PX(5), PY(0), 'lg gr') : K.l(PX(0), PY(-5), PX(0), PY(5), 'lg gr');
    for (const [x, y, t] of v.pts || []) h += K.c(PX(x), PY(y), 4.5, 'fa') + (t ? K.t(PX(x) + (izq(x) ? -8 : 8), PY(y) + (bajo(y) ? 18 : -7), t, 's ta', izq(x) ? 'end' : 'start') : '');
    if (v.cam) { const [a, b] = v.cam; h += K.l(PX(a), PY(b), PX(v.x), PY(b), 'la gr') + K.l(PX(v.x), PY(b), PX(v.x), PY(v.y), 'la gr'); }
    if (v.cinta) { const [a, b] = v.cinta; h += K.l(PX(a), PY(b), PX(a + (v.d || 0)), PY(b), 'la gr'); }
    // El rótulo va debajo del punto, salvo cuando caería sobre los números del eje x.
    if (!v.oculto && v.x != null) h += K.c(PX(v.x), PY(v.y), 6, 'fA') + (v.et ? K.t(PX(v.x) + (v.x < 0 ? -9 : 9), PY(v.y) + (v.y > -0.5 && v.y < 1.6 ? -10 : 16), v.et, 's ta', v.x < 0 ? 'end' : 'start') : '');
    return h;
  };
  // Un punto pegado por debajo al eje x lleva su rótulo abajo (y a la izquierda si x es negativa), lejos de los números.
  const bajo = y => y < 0 && y >= -2.5, izq = x => x > 2 || x < 0;
  const pv = o => ({ x: 0, y: 0, cam: null, ref: null, et: '', oculto: 0, d: 0, ...o });
  const libre = (x, y) => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / PU, (96 - b) / PU] }];

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Un cuadrado de cuadritos que crece fila a fila: lado por lado.
  const cuadritos = (v, K) => {
    const u = 28, s = v.s, n = Math.round(s);
    let h = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(s - i) * clip(s - j), K.r(26 + i * u, 176 - (j + 1) * u, u - 3, u - 3, 'fa', 4));
    h += K.f(clip(s), K.t(n === 1 ? 22 : 26 + n * u / 2, 195, n === 1 ? 'una fila de 1' : `${n} filas de ${n}`, 's tm', n === 1 ? 'start' : 'middle'));
    h += K.f(clip(s), VV.num(258, 66, `${n} · ${n} = ${n * n}`)) + K.f(v.e, K.t(258, 108, `${n}² = ${n * n}`, 'B tg'));
    return h + K.f(v.no, `<rect class="xl lf gr" x="22" y="${176 - 2 * u - 2}" width="${5 * u + 5}" height="${2 * u + 3}" rx="7"/>` + K.t(258, 148, '5 · 2 = 10', 'b tf') + K.t(258, 170, 'son solo dos filas', 's tf'));
  };
  // 49 cuadritos sueltos que se acomodan en un cuadrado: la raíz es el lado cuando no sobra ninguno.
  const tapete = (v, K) => {
    const u = 20, s = v.s, n = Math.round(s), sueltos = Math.max(0, 49 - n * n);
    let h = K.f(clip(s), `<rect class="xl lm d" x="14" y="${K.n(176 - s * u - 2)}" width="${K.n(s * u + 2)}" height="${K.n(s * u + 2)}" rx="4"/>`), t = '';
    for (let i = 0; i < 49; i++) {
      const a = Math.floor(Math.sqrt(i)), k = i - a * a, col = k <= a ? a : k - a - 1, fil = k <= a ? k : a, f = clip(s - a), lado = mez(9, 17, f);
      t += K.r(mez(188 + 12 * (i % 5), 16 + col * u, f), mez(150 - 12 * Math.floor(i / 5), 176 - (fil + 1) * u, f), lado, lado, f > 0.99 ? 'fa' : 'fg', 3);
    }
    h += K.f(v.q, t + K.t(86, 196, n ? `lado: ${n}` : 'lado: ?', 'b ta') + K.f(clip(sueltos), K.t(217, 22, `sueltos: ${sueltos}`, 's tg')));
    h += K.f(v.r, VV.num(284, 66, '√49') + K.t(284, 102, '= 7', 'B ta') + K.t(284, 123, 'el lado', 's tm'));
    return h + K.f(v.d, K.t(284, 150, '7² = 49', 'b tg') + VV.flecha(250, 160, 318, 160, 'lg', { fluye: true }) + VV.flecha(318, 172, 250, 172, 'la', { fluye: true }) + K.t(284, 192, '√49 = 7', 'b ta'));
  };
  // El cuadrado de lado 3 repetido: al doble caben 4 y al triple, 9.
  const crece = (v, K) => {
    const u = 17, s = v.s, n = Math.round(s), m = Math.round(s / 3);
    let h = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const ver = i + j ? clip((s - 3 * Math.max(i, j)) / 3) : 1, x = 24 + i * 3 * u, y = 176 - (j + 1) * 3 * u;
      let b = '';
      for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) b += K.r(x + p * u, y + q * u, u - 2, u - 2, (i + j) % 2 ? 'fg' : 'fa', 3);
      h += K.f(ver, b + K.f(v.c, `<rect class="xl gr" x="${x - 1}" y="${y - 1}" width="${3 * u}" height="${3 * u}" rx="5"/>`));
    }
    h += K.f(v.c, Array.from({ length: m >= 2 ? m * m : 0 }, (_, k) => K.t(24 + (k % m) * 3 * u + 1.5 * u - 1, 176 - (Math.floor(k / m) * 3 + 1.5) * u + 6, k + 1, 'B')).join(''));
    h += K.f(clip(s - 2), VV.num(262, 52, `lado ${n}`) + K.t(262, 82, `área ${n * n}`, 'b'));
    return h + K.f(clip((s - 4) / 2), VV.chip(262, 118, `lado × ${m}`, 'fa') + VV.chip(262, 150, `área × ${m * m}`, 'fg'));
  };
  // Los dos números cuyo cuadrado es 49, uno a cada lado del cero.
  const gemelos = (v, K) => {
    const X = t => 170 + t * 18.5, y = 134, x2 = mez(7, -7, v.y);
    let h = K.l(14, y, 326, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, M(t), t ? 's tm' : 's');
    h += K.f(v.q, K.r(138, 14, 64, 64, 'fg', 6) + K.t(170, 55, '49', 'B tg') + K.t(170, 96, '? · ?', 'b') + K.t(128, 52, '?', 'b tm') + K.t(212, 52, '?', 'b tm'));
    h += K.f(v.x, VV.punto(X(7 * clip(v.x)), y) + K.t(330, 112, '7 · 7 = 49', 's ta', 'end'));
    h += K.f(v.y, VV.punto(X(x2), y, 'fF') + K.t(10, 112, '(−7)(−7) = 49', 's tf', 'start'));
    h += K.f(v.d, K.cota(X(-7), 174, X(0) - 2, 174, '7 pasos', 'tf') + K.cota(X(0) + 2, 174, X(7), 174, '7 pasos', 'ta'));
    return h + K.f(v.r, `<circle class="xl lo gr xv-late" cx="${X(7)}" cy="${y}" r="15"/>` + K.t(170, 218, '√49 = 7: la positiva', 'b to'));
  };
  // Un uno al que le salen tantos ceros como dice el exponente.
  const ceros = (v, K) => {
    const e = v.e, n = Math.round(e), x0 = 170 - (40 * (1 + e) - 4) / 2;
    const nombre = ['uno', 'diez', 'cien', 'mil', 'diez mil', 'cien mil', 'un millón'][n] || '';
    let h = VV.num(170, 34, `10${SUP(n)}`);
    for (let i = 0; i < 6; i++) h += K.f(clip(i ? e - i : 2 * e - 1), VV.chip(170 + (i - (e - 1) / 2) * 46, 70, '10', 'fa'));
    h += K.f(1 - 2 * e, K.t(170, 75, 'ningún factor', 'tm'));
    h += K.r(x0, 102, 36, 50, 'fa', 7) + K.t(x0 + 18, 137, '1', 'B ta');
    for (let i = 1; i <= 6; i++) h += K.f(clip(e - i + 1), K.r(x0 + 40 * i, 102, 36, 50, 'fg', 7) + K.t(x0 + 40 * i + 18, 137, '0', 'B tg'));
    return h + K.t(170, 182, nombre, 'b') + K.t(170, 204, `ceros: ${n}`, 's tm');
  };
  // Dos trenes de factores 10 que se enganchan; con m, los números de adelante se multiplican aparte.
  const vagones = (v, K) => {
    const a = v.a, b = v.b, sitio = Math.ceil(a - 0.001), hueco = mez(44, 4, v.j), extra = 80 * clip(v.m), total = extra + 38 * (sitio + b) - 8 + hueco;
    const x0 = 170 - total / 2, xa = x0 + extra, xb = xa + 38 * sitio - 4 + hueco, na = Math.round(a), nb = Math.round(b);
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(a - i), K.r(xa + 38 * i, 42, 34, 40, 'fa', 6) + K.t(xa + 38 * i + 17, 68, '10', 'b ta'));
    for (let i = 0; i < 3; i++) h += K.f(clip(b - i), K.r(xb + 38 * i, 42, 34, 40, 'fg', 6) + K.t(xb + 38 * i + 17, 68, '10', 'b tg'));
    h += K.f(2 * v.m - 1, K.r(x0, 42, 70, 40, 'ff', 6) + K.t(x0 + 35, 68, '3 · 2', 'b tf'));
    h += K.f(1 - 2 * v.j, K.t(xa + (38 * a - 4) / 2, 106, `10${SUP(na)}`, 'b ta') + K.t(xb + (38 * b - 4) / 2, 106, `10${SUP(nb)}`, 'b tg'));
    h += K.f(2 * v.j - 1, K.cota(xa, 96, xb + 38 * b - 4, 96, '') + K.t(xa + (38 * (a + b) - 8 + hueco) / 2, 130, `10${SUP(na + nb)}`, 'B to'));
    h += K.f(v.n, K.t(170, 164, v.m > 0.5 ? '3 000 · 20 = 60 000' : '100 · 1 000 = 100 000', 'b'));
    return K.f(v.g, h) + K.f(v.est, VV.chip(170, 192, '2 800 · 19 ≈ 3 000 · 20', 'fc', 'tg'));
  };

  // ------------------------------------------------------------------------------------- 1 · cuadrado y raíz cuadrada
  xpLec('icf-ma-potencias-1', [
    ['La raíz es el lado',
      xpMira('dibujo', 'La **raíz cuadrada** hace lo contrario del cuadrado: da el área y pregunta por el lado.', { dib: tapete, v: { q: 0, s: 0, r: 0, d: 0 }, alto: 204 }, [
        ['Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', { q: 1 }],
        ['Probemos lados: con 5 hay 25 cuadritos, muy pocos.', { s: 5 }, '$5^2 = 25$'],
        ['Con 7 hay justo 49: el lado es 7.', { s: 7 }, '$7^2 = 49$'],
        ['Eso se escribe con el signo de raíz: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ['La raíz deshace el cuadrado: elevar 7 da 49 y sacar raíz vuelve a 7.', { d: 1 }, '$\\sqrt{7^2} = 7$'],
      ], 'La raíz cuadrada es el lado del cuadrado que tiene esa área: $\\sqrt{49} = 7$ porque $7 \\cdot 7 = 49$.'),
      xpHaz('potencia', 'Un tapete cuadrado tiene **81** cuadritos. Arrastra el lado hasta que el cuadrado tenga 81.', { modo: 'lado', meta: 9, max: 12 }, '$\\sqrt{81} = 9$, porque $9 \\cdot 9 = 81$.')],
    ['El signo y la potencia',
      xpMira('dibujo', 'Con números negativos hay que mirar **qué toma el cuadrado**: el número con su signo o solo el número.', { dib: signo, v: { a: 0, b: 0 }, alto: 130 }, [
        ['A la izquierda, el menos está dentro del paréntesis: se multiplica dos veces.', {}],
        ['Menos por menos da más: el resultado es 16.', { a: 1 }, '$(-4)^2 = 16$'],
        ['A la derecha no hay paréntesis: el cuadrado solo toma el 4.', { a: 1 }],
        ['Primero 4 por 4, que es 16, y después el menos: queda −16.', { a: 1, b: 1 }, '$-4^2 = -16$'],
        ['Primero la potencia y después el signo de afuera.', { a: 1, b: 1 }],
      ], 'Con paréntesis, el cuadrado toma el signo: $(-4)^2 = 16$. Sin paréntesis, solo el número: $-4^2 = -16$.'),
      xpHaz('fichas', 'Pon el valor de cada potencia.', { slots: fila('(−7)²', '−7²'), fichas: ['49', '−49', '14', '−14'], meta: ['49', '−49'], alto: 96, pista: 'Mira si el menos está dentro del paréntesis.' }, '$(-7)^2 = 49$ y $-7^2 = -49$.')],
    ['Raíces que no son exactas',
      xpMira('dibujo', 'Casi ninguna raíz es exacta. Para estimarla se **encierra** entre dos cuadrados conocidos.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, alto: 150 }, [
        ['¿Cuánto es la raíz de 20? Ningún entero por sí mismo da 20.', { x: 2 }],
        ['4 por 4 son 16, que se queda corto.', { x: 4 }, '$4^2 = 16$'],
        ['5 por 5 son 25, que se pasa.', { x: 5 }, '$5^2 = 25$'],
        ['Como 20 está entre 16 y 25, su raíz está entre 4 y 5.', { x: 4.5 }, '$4 < \\sqrt{20} < 5$'],
        ['Y está más cerca de 4.5: 4.5 por 4.5 da 20.25.', { x: 4.5 }, '$4.5^2 = 20.25$'],
      ], 'Una raíz no exacta se encierra entre los dos cuadrados conocidos más cercanos.'),
      xpHaz('dibujo', 'Arrastra la bandera hasta $\\sqrt{12}$, en décimas: el cuadrado de tu número debe quedar lo más cerca posible de 12.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, metas: { x: 3.5 }, alto: 196,
        manijas: [{ k: 'x', min: 2, max: 7, paso: 0.1, et: 'tu número' }], lee: v => `$${v.x}^2 = ${Math.round(v.x * v.x * 100) / 100}$`, dice: v => (v.x * v.x > 12.25 ? 'Su cuadrado se pasa de 12.' : v.x * v.x < 12.25 ? 'Su cuadrado se queda corto.' : 'Muy cerca de 12.') }, '$9 < 12 < 16$: está entre 3 y 4. Y $3.5^2 = 12.25$ es lo más cerca de 12.')],
    ['Si el lado crece',
      xpMira('dibujo', 'Cuando el lado de un cuadrado se multiplica, el área crece **mucho más**: por el número al cuadrado.', { dib: crece, v: { s: 0, c: 0 }, alto: 190 }, [
        ['Un cuadrado de lado 3 tiene 9 cuadritos.', { s: 3 }, '$3^2 = 9$'],
        ['Si el lado se duplica, a 6, el área no se duplica: son 36 cuadritos.', { s: 6 }, '$6^2 = 36$'],
        ['36 son 4 veces 9: lado por 2, área por 4.', { c: 1 }, '$2^2 = 4$'],
        ['Si el lado se triplica, a 9, hay 81 cuadritos: 9 veces los de antes.', { s: 9 }, '$3^2 = 9$'],
      ], 'Si el lado se multiplica por un número, el área se multiplica por ese número al cuadrado.'),
      xpHaz('potencia', 'Un cuadrado de lado 2 tiene 4 cuadritos. Arrastra el lado hasta uno con **16 veces** esos cuadritos.', { modo: 'lado', meta: 8, max: 10 }, '16 veces 4 son 64: lado 8. El lado creció 4 veces, porque $4^2 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Una huerta cuadrada tiene **169** matas, una en cada cuadrito. Arrastra el lado hasta que la huerta tenga 169.', { modo: 'lado', meta: 13, max: 15 }, '$\\sqrt{169} = 13$: 13 matas por lado.')],
  ], 'El cuadrado es un área y la raíz es su lado; el signo depende del paréntesis y las raíces no exactas se encierran.');

  xpAmplia('icf-ma-potencias-1', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: el cuadrado es un área',
        xpMira('dibujo', '**Elevar al cuadrado** es multiplicar un número por sí mismo. Se ve como los cuadritos de un cuadrado.', { dib: cuadritos, v: { s: 0, e: 0, no: 0 }, alto: 204 }, [
          ['En la lección de enteros multiplicar era repetir. Aquí repetimos el mismo número.', { s: 1 }],
          ['Un cuadrado de lado 3: 3 filas de 3 cuadritos.', { s: 3 }, '$3 \\cdot 3 = 9$'],
          ['Eso se escribe con un 2 pequeño arriba: 3 al cuadrado.', { e: 1 }, '$3^2 = 9$'],
          ['Con lado 5 son 5 filas de 5: 25 cuadritos.', { s: 5 }, '$5^2 = 25$'],
          ['Ojo: 5 al cuadrado no es 5 por 2. Es 5 por 5.', { no: 1 }, '$5^2 \\neq 10$'],
        ], 'Elevar al cuadrado es multiplicar un número por sí mismo: $5^2 = 5 \\cdot 5 = 25$, los cuadritos de un cuadrado de lado 5.'),
        xpHaz('potencia', 'Arrastra el lado hasta un cuadrado de **36** cuadritos.', { modo: 'lado', meta: 6, max: 10 }, '$6^2 = 36$: lado 6.'),
        xpHaz('fichas', 'Pon el valor de cada cuadrado.', { slots: fila('8²', '10²', '1²'), fichas: ['64', '100', '1', '16', '20', '2'], meta: ['64', '100', '1'], alto: 96, pista: 'Multiplica cada número por sí mismo, no por 2.' }, '$8^2 = 64$, $10^2 = 100$ y $1^2 = 1$.')],
    ],
    despues: [
      ['Más difícil: dos números con el mismo cuadrado',
        xpMira('dibujo', 'Si un número al cuadrado da 49, **hay dos respuestas**: una positiva y una negativa.', { dib: gemelos, v: { q: 0, x: 0, y: 0, d: 0, r: 0 }, alto: 226 }, [
          ['¿Qué número multiplicado por sí mismo da 49?', { q: 1 }],
          ['El 7, porque 7 por 7 es 49.', { x: 1 }, '$7 \\cdot 7 = 49$'],
          ['Pero también el −7: menos por menos da más.', { y: 1 }, '$(-7)(-7) = 49$'],
          ['Los dos están a 7 pasos del cero, uno a cada lado.', { d: 1 }, '$x^2 = 49 \\Rightarrow x = 7 \\text{ o } x = -7$'],
          ['El signo de raíz da solo el positivo: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ], 'Si $x^2 = 49$, x puede ser 7 o −7. El signo de raíz, $\\sqrt{49}$, da solo el 7.'),
        xpHaz('fichas', 'Pon los **dos** números que al cuadrado dan **100**.', { slots: fila('el positivo', 'el negativo'), fichas: ['10', '−10', '50', '−50'], meta: ['10', '−10'], alto: 96, pista: 'Piensa qué número por sí mismo da 100 y no olvides el negativo.' }, '$10^2 = 100$ y $(-10)^2 = 100$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un jardín cuadrado tiene un área de 144 m². Para ponerle una cerca alrededor se necesitan:', { letras: ABCD, paras: [['12 m'], ['36 m'], ['48 m'], ['72 m']] }, [
        ['Primero el lado: qué número por sí mismo da 144.', {}, '$\\sqrt{144} = 12$'],
        ['La A se queda con un solo lado: la cerca rodea los cuatro.', { luz: [0], nota: { 0: 'un solo lado' } }],
        ['La B parte el área entre 4: eso no da ningún lado.', { luz: [1], nota: { 1: '144 ÷ 4' } }],
        ['La D parte el área entre 2: tampoco.', { luz: [3], nota: { 3: '144 ÷ 2' } }],
        ['Cuatro lados de 12 son 48 m. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$4 \\cdot 12 = 48$'],
      ], 'El área da el lado con la raíz; la cerca suma los cuatro lados.'),
      xpHaz('hoja', 'Una baldosa cuadrada tiene 81 cm² de área. Toca su perímetro.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['9 cm'], ['36 cm'], ['20.25 cm'], ['18 cm']], pista: 'Saca primero el lado con la raíz y luego suma los cuatro lados.' }, '$\\sqrt{81} = 9$ y $4 \\cdot 9 = 36$ cm.')],
    cierre: 'El cuadrado es un área y la raíz, su lado; el signo depende del paréntesis; si el lado se multiplica, el área crece al cuadrado.',
  });

  // ----------------------------------------------------------------------------------------- 2 · potencias de diez
  xpLec('icf-ma-potencias-2', [
    ['Multiplicar potencias de diez',
      xpMira('dibujo', 'Multiplicar potencias de diez es **juntar los ceros**: los exponentes se suman.', { dib: vagones, v: { a: 2, b: 3, g: 0, j: 0, n: 0, m: 0, est: 0 }, alto: 208 }, [
        ['100 por 1 000: el primero tiene dos dieces y el segundo, tres.', { g: 1 }],
        ['Juntos son cinco dieces multiplicados: cinco ceros.', { j: 1 }, '$10^2 \\cdot 10^3 = 10^5$'],
        ['Por eso 100 por 1 000 da 100 000: los ceros se juntan.', { n: 1 }, '$100 \\cdot 1\\,000 = 100\\,000$'],
        ['Con números distintos de 10 se multiplican aparte: 3 000 por 20 son 6 con cuatro ceros.', { a: 3, b: 1, m: 1 }, '$3 \\cdot 2 \\cdot 10^{3+1} = 60\\,000$'],
        ['Para estimar, cada número se redondea a una cifra con ceros: 2 800 es casi 3 000.', { est: 1 }, '$2\\,800 \\cdot 19 \\approx 3\\,000 \\cdot 20$'],
      ], 'Al multiplicar potencias de diez se suman los exponentes: $10^2 \\cdot 10^3 = 10^5$.'),
      xpHaz('fichas', 'Junta los ceros: pon el resultado de cada producto.', { slots: fila('10² · 10⁴', '10⁵ · 10³'), fichas: ['10⁶', '10⁸', '10¹⁵', '10⁹'], meta: ['10⁶', '10⁸'], alto: 96, pista: 'Los exponentes se suman: 2 + 4 y 5 + 3.' }, '$10^{2+4} = 10^6$ y $10^{5+3} = 10^8$.')],
    ['Hacia lo pequeño',
      xpMira('dibujo', 'Con **exponente negativo** el número es menor que 1: el punto corre a la izquierda.', { dib: coma, v: { k: 0, n: '1', t: '1' }, alto: 130 }, [
        ['Empecemos en 1. Dividir entre 10 corre el punto un lugar a la izquierda.', { k: -1, t: '10⁻¹' }, '$10^{-1} = 0.1$'],
        ['Otra vez: una centésima.', { k: -2, t: '10⁻²' }, '$10^{-2} = 0.01$'],
        ['Y otra: una milésima. El exponente dice cuántos lugares.', { k: -3, t: '10⁻³' }, '$10^{-3} = 0.001$'],
        ['Por eso un milímetro es una milésima de metro.', { k: -3, t: '1 mm' }, '$1 \\text{ mm} = 10^{-3} \\text{ m}$'],
      ], 'Un exponente negativo achica: $10^{-3} = 0.001$, el punto corre tres lugares a la izquierda.'),
      xpHaz('dibujo', 'Corre el punto para multiplicar **45** por $10^{-2}$.', { dib: coma, v: { k: 0, n: '45', t: '45 × 10⁻²' }, metas: { k: -2 }, alto: 196,
        manijas: [{ k: 'k', min: -4, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('45', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$45 \\times 10^{-2} = 0.45$: dos lugares a la izquierda.')],
    ['Notación científica',
      xpMira('dibujo', 'La **notación científica** escribe un número muy grande o muy pequeño como un número entre 1 y 10 por una potencia de diez.', { dib: coma, v: { k: 0, n: '52000', t: '52 000' }, alto: 130 }, [
        ['52 000 tiene muchos ceros. Corramos el punto hasta dejar un solo número antes.', { k: 0 }],
        ['Cuatro lugares a la izquierda: queda 5.2.', { k: -4, t: '5.2' }, '$5.2$'],
        ['Para no cambiar el número, se multiplica por diez a la cuatro.', { k: -4, t: '5.2 · 10⁴' }, '$52\\,000 = 5.2 \\cdot 10^4$'],
        ['Con un número pequeño, como 0.0009, el exponente sale negativo.', { n: '9', k: -4, t: '9 · 10⁻⁴' }, '$0.0009 = 9 \\cdot 10^{-4}$'],
      ], 'Notación científica: un número entre 1 y 10 por una potencia de diez. Si el número es menor que 1, el exponente es negativo.'),
      xpHaz('dibujo', 'Escribe **6 300 000** en notación científica: mueve el exponente.', { dib: cient, v: { n: '6300000', m: '6.3', k: 0 }, metas: { k: 6 }, alto: 190,
        manijas: [{ k: 'k', min: -4, max: 8, paso: 1, et: 'exponente' }], dice: v => (v.k === 6 ? 'Es el mismo número.' : 'No es el mismo número.') }, '$6\\,300\\,000 = 6.3 \\cdot 10^6$.')],
    ['Cuántas veces más',
      xpMira('dibujo', 'Para saber **cuántas veces más grande** es algo, se cuentan los saltos de × 10 entre los dos.', { dib: escalera, v: { k: 0, b: 0, lo: -2, hi: 4, tb: 'persona', t: 'una persona: 10⁰ = 1 m' }, alto: 150 }, [
        ['Una persona mide más o menos 1 m: diez a la cero.', {}],
        ['Un edificio mide 100 m. Saltemos de 10 en 10.', { k: 2, t: 'un edificio: 10² = 100 m' }, '$10^0 \\cdot 10^2 = 10^2$'],
        ['Dos saltos de × 10: el edificio es 100 veces más alto.', { k: 2, t: 'dos saltos: 100 veces' }, '$10^2 \\div 10^0 = 10^2 = 100$'],
        ['La cuenta es restar los exponentes: 2 menos 0.', { k: 2, t: 'exponentes: 2 − 0 = 2' }, '$2 - 0 = 2$'],
      ], 'Para comparar potencias de diez se restan los exponentes: cada salto de × 10 es diez veces más.'),
      xpHaz('dibujo', 'Una pulga mide $10^{-3}$ m y un perro, 1 m. Salta desde la pulga hasta el perro.', { dib: escalera, v: { k: 0, b: -3, lo: -4, hi: 2, tb: 'pulga', t: 'un perro: 1 m' }, metas: { k: 3 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'saltos de × 10' }], lee: v => `$10^{-3} \\cdot 10^{${v.k}} = 10^{${v.k - 3}}$` }, 'Tres saltos: el perro es $10^3 = 1\\,000$ veces más largo.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Un gigabyte son **mil millones** de bytes. Arrastra el exponente de 10 hasta mil millones.', { base: 10, meta: 9, max: 10 }, '$10^9 = 1\\,000\\,000\\,000$: un uno con nueve ceros.')],
  ], 'El exponente cuenta los ceros; al multiplicar se suman, al dividir se restan, y un exponente negativo achica.');

  xpAmplia('icf-ma-potencias-2', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: un uno con ceros',
        xpMira('dibujo', 'Una **potencia** repite un factor. Con el 10, el exponente cuenta los ceros.', { dib: ceros, v: { e: 0 }, alto: 212 }, [
          ['Antes elevamos al cuadrado: dos factores iguales. Puede haber más.', { e: 1 }, '$10^1 = 10$'],
          ['Dos factores de 10: un uno con dos ceros.', { e: 2 }, '$10^2 = 100$'],
          ['Tres factores: un uno con tres ceros, mil.', { e: 3 }, '$10^3 = 1\\,000$'],
          ['Seis factores: un millón. No hace falta contar, basta mirar el exponente.', { e: 6 }, '$10^6 = 1\\,000\\,000$'],
          ['Y sin ningún factor, diez a la cero vale 1.', { e: 0 }, '$10^0 = 1$'],
        ], 'En una potencia de diez el exponente cuenta los ceros: $10^4 = 10\\,000$, y $10^0 = 1$.'),
        xpHaz('potencia', 'Arrastra el exponente hasta **diez millones**.', { base: 10, meta: 7, max: 8 }, '$10^7 = 10\\,000\\,000$: siete ceros.')],
    ],
    despues: [
      ['Más difícil: operar en notación científica',
        xpMira('dibujo', 'Para multiplicar en notación científica, se multiplican **aparte** los números y las potencias.', { dib: pasos, v: { n: 0, l: ['(4 · 10³) · (3 · 10⁵)', '4 · 3 = 12', '10³ · 10⁵ = 10⁸', '12 · 10⁸ = 1.2 · 10⁹'] }, alto: 150 }, [
          ['Queremos multiplicar 4 por diez a la 3, por 3 por diez a la 5.', { n: 1 }],
          ['Primero los números: 4 por 3 son 12.', { n: 2 }, '$4 \\cdot 3 = 12$'],
          ['Después las potencias: los exponentes se suman, 3 más 5.', { n: 3 }, '$10^3 \\cdot 10^5 = 10^8$'],
          ['12 no está entre 1 y 10: se corre el punto y sube un exponente.', { n: 4 }, '$12 \\cdot 10^8 = 1.2 \\cdot 10^9$'],
        ], 'Números con números y potencias con potencias; al final se deja un número entre 1 y 10.'),
        xpHaz('fichas', 'Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: pon cada parte.', { slots: fila('números', 'potencias', 'resultado'), fichas: ['8', '10¹⁰', '8 · 10¹⁰', '6', '10²⁴', '8 · 10²⁴'], meta: ['8', '10¹⁰', '8 · 10¹⁰'], alto: 96, pista: 'Multiplica 2 por 4 y suma los exponentes 4 y 6.' }, '$2 \\cdot 4 = 8$ y $10^{4+6} = 10^{10}$: $8 \\cdot 10^{10}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'La distancia de la Tierra a Marte, en su punto más cercano, es de unos 55 000 000 km. En notación científica es:', { letras: ABCD, paras: [['55 · 10⁶ km'], ['5.5 · 10⁷ km'], ['5.5 · 10⁶ km'], ['5.5 · 10⁻⁷ km']] }, [
        ['Corremos el punto hasta dejar un solo número antes: 5.5.', {}, '$5.5$'],
        ['La A vale lo mismo, pero 55 no está entre 1 y 10.', { luz: [0], nota: { 0: 'no es científica' } }],
        ['La C contó solo los seis ceros: el punto corrió siete lugares.', { luz: [2], nota: { 2: 'un lugar menos' } }],
        ['La D tiene el exponente negativo: sería un número pequeñísimo.', { luz: [3], nota: { 3: 'signo' } }],
        ['Siete lugares: 5.5 por diez a la 7. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$55\\,000\\,000 = 5.5 \\cdot 10^7$'],
      ], 'Corre el punto hasta dejar un solo número antes y cuenta los lugares; si el número es pequeño, el exponente es negativo.'),
      xpHaz('hoja', 'Toca cómo se escribe $0.00008$ en notación científica.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['8 · 10⁵'], ['8 · 10⁻⁴'], ['8 · 10⁻⁵'], ['0.8 · 10⁻⁴']], pista: 'Cuenta los lugares que corre el punto hasta quedar después del 8.' }, 'El punto corre 5 lugares: $8 \\cdot 10^{-5}$.')],
    cierre: 'El exponente cuenta los ceros o los lugares del punto; para comparar, se restan los exponentes.',
  });

  // ------------------------------------------------------------------------------------------ 3 · el plano cartesiano
  xpLec('icf-ma-potencias-3', [
    ['Moverse en el plano',
      xpMira('dibujo', 'Moverse de lado **cambia la x**; moverse de alto **cambia la y**.', { dib: plano, v: pv({ x: -2, y: 4, et: '(−2, 4)' }), alto: 196 }, [
        ['Una ficha está en (−2, 4).', {}],
        ['Va 5 a la derecha: a la x se le suman 5.', { x: 3, cam: [-2, 4], et: '(3, 4)' }, '$-2 + 5 = 3$'],
        ['Luego baja 3: a la y se le restan 3.', { y: 1, cam: [-2, 4], et: '(3, 1)' }, '$4 - 3 = 1$'],
        ['Llegó a (3, 1). Derecha y arriba suman; izquierda y abajo restan.', { cam: [-2, 4] }, '$(-2 + 5, 4 - 3) = (3, 1)$'],
      ], 'A la derecha se suma a la x y a la izquierda se resta; arriba se suma a la y y abajo se resta.'),
      xpHaz('dibujo', 'Sales de $(1, -2)$. Muévete **3 a la izquierda** y **4 hacia arriba**: arrastra el punto.', { dib: plano, v: pv({ x: 1, y: -2, oculto: 1, pts: [[1, -2, 'salida']] }), metas: { x: -2, y: 2 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(1 - 3, -2 + 4) = (-2, 2)$.')],
    ['Signos y reflejos',
      xpMira('dibujo', 'Los ejes parten el plano en **cuatro** partes. Los signos dicen en cuál está un punto.', { dib: plano, v: pv({ x: 3, y: 2, et: '(3, 2)' }), alto: 196 }, [
        ['(3, 2): los dos positivos, arriba a la derecha.', {}],
        ['Si la x es negativa, el punto pasa a la izquierda: (−3, 2).', { x: -3, et: '(−3, 2)', ref: 'y' }, '$(3, 2) \\to (-3, 2)$'],
        ['Es su reflejo en el eje y, como en un espejo: igual de lejos, del otro lado.', { ref: 'y' }],
        ['En el eje x el reflejo cambia la y: (3, 2) pasa a (3, −2).', { x: 3, y: -2, et: '(3, −2)', ref: 'x' }, '$(3, 2) \\to (3, -2)$'],
      ], 'x negativa, a la izquierda; y negativa, abajo. Reflejar en el eje y cambia el signo de x; en el eje x, el de y.'),
      xpHaz('dibujo', 'Arrastra el punto al reflejo de $(2, 4)$ en el **eje y**, la línea resaltada.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, ref: 'y', pts: [[2, 4, '(2, 4)']] }), metas: { x: -2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'En el eje y solo cambia el signo de x: $(-2, 4)$.')],
    ['Las esquinas de un rectángulo',
      xpMira('dibujo', 'En un **rectángulo**, los lados opuestos se caminan igual. Así se halla una esquina que falta.', { dib: plano, v: pv({ x: 2, y: -2, oculto: 1, pts: [[-3, 1, 'A'], [-3, -2, 'B'], [2, -2, 'C']] }), alto: 196 }, [
        ['A, B y C son tres esquinas seguidas. Falta la cuarta, D.', {}],
        ['De B a A se suben 3: la x no cambia.', {}, '$(-3, -2) \\to (-3, 1)$'],
        ['De C a D también se suben 3: D tiene la x de C.', { x: 2, y: 1, oculto: 0, et: 'D', cam: [2, -2] }, '$(2, -2 + 3)$'],
        ['D queda en (2, 1): la x de C y la y de A.', { x: 2, y: 1, oculto: 0, et: 'D (2, 1)' }, '$D = (2, 1)$'],
      ], 'En un rectángulo, la esquina que falta toma la x de una vecina y la y de la otra.'),
      xpHaz('dibujo', 'A, B y C son tres esquinas seguidas de un rectángulo. Arrastra el punto a la cuarta esquina.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[1, 4, 'A'], [1, -1, 'B'], [-3, -1, 'C']] }), metas: { x: -3, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'La x de C y la y de A: $(-3, 4)$.')],
    ['Distancia en una misma línea',
      xpMira('dibujo', 'Si dos puntos están **a la misma altura**, la distancia es la resta de sus x.', { dib: plano, v: pv({ x: -3, y: -1, oculto: 1, cinta: [-3, -1], d: 0, pts: [[-3, -1, '(−3, −1)'], [4, -1, '(4, −1)']] }), alto: 196 }, [
        ['Dos puntos con la misma y: −1. ¿Qué tan lejos están?', {}],
        ['De −3 al cero hay 3 pasos.', { d: 3 }, '$3$'],
        ['Y del cero al 4, 4 más: 7 en total.', { d: 7 }, '$3 + 4 = 7$'],
        ['La cuenta es la x mayor menos la menor: 4 − (−3) = 7.', { d: 7 }, '$4 - (-3) = 7$'],
        ['Quien hace 4 − 3 = 1 olvida el tramo del otro lado del cero.', { d: 7 }, '$4 - 3 = 1 \\text{ no}$'],
      ], 'Con la misma y, la distancia es la x mayor menos la menor; si cruza el cero, se suman los dos tramos.'),
      xpHaz('dibujo', 'Mide la distancia de $(-5, 3)$ a $(2, 3)$: arrastra la cinta desde el primero.', { dib: plano, v: pv({ oculto: 1, cinta: [-5, 3], d: 0, pts: [[-5, 3, '(−5, 3)'], [2, 3, '(2, 3)']] }), metas: { d: 7 }, alto: 236,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, et: 'largo de la cinta' }] }, '$2 - (-5) = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La casa de Ana está en $(-3, -2)$. La de Beto queda **5 a la derecha** y **6 arriba** de la de Ana. Arrastra el punto a la casa de Beto.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, -2, 'Ana']] }), metas: { x: 2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(-3 + 5, -2 + 6) = (2, 4)$.')],
  ], 'Primero x, de lado, y después y, de alto; moverse suma o resta, reflejar cambia un signo y las distancias rectas restan.');

  xpAmplia('icf-ma-potencias-3', {
    conecta: 'icf-ma-potencias-2',
    desde: [
      ['Desde cero: dos números para un lugar',
        xpMira('dibujo', 'El **plano cartesiano** ubica un lugar con dos números: cuánto ir de lado y cuánto de alto.', { dib: plano, v: pv({ x: 0, y: 0, et: '(0, 0)' }), alto: 196 }, [
          ['Antes la recta tenía un solo número. Ahora hay dos rectas que se cruzan.', {}],
          ['El eje x va de lado y el eje y, de alto. Se cruzan en el origen.', {}, '$(0, 0)$'],
          ['Para ir a (3, 2), primero 3 a la derecha…', { x: 3, cam: [0, 0] }, '$x = 3$'],
          ['…y después 2 hacia arriba.', { y: 2, cam: [0, 0], et: '(3, 2)' }, '$(3, 2)$'],
          ['El orden importa: (2, 3) es otro lugar.', { x: 2, y: 3, et: '(2, 3)' }, '$(2, 3) \\neq (3, 2)$'],
        ], 'En un par (x, y) el primer número va de lado y el segundo, de alto, siempre desde el origen (0, 0).'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(4, 1)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: 4, y: 1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '4 a la derecha y 1 hacia arriba.'),
        xpHaz('dibujo', 'Ahora hasta $(-3, -4)$: los negativos van a la izquierda y hacia abajo.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: -3, y: -4 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '3 a la izquierda y 4 hacia abajo.')],
    ],
    despues: [
      ['Más difícil: por las calles y a mitad de camino',
        xpMira('dibujo', 'Entre dos puntos que no están en la misma línea, se puede ir **por las calles** o buscar el **punto medio**.', { dib: plano, v: pv({ x: -2, y: -1, oculto: 1, pts: [[-2, -1, '(−2, −1)'], [2, 3, '(2, 3)']] }), alto: 196 }, [
          ['De (−2, −1) a (2, 3). Por las calles se camina de lado y de alto.', {}],
          ['De lado, de −2 a 2: 4 cuadras.', { x: 2, oculto: 0, cam: [-2, -1] }, '$2 - (-2) = 4$'],
          ['De alto, de −1 a 3: 4 más. Por las calles son 8.', { y: 3, oculto: 0, cam: [-2, -1] }, '$4 + 4 = 8$'],
          ['A mitad de camino está el promedio de las x y el de las y.', { x: 0, y: 1, cam: null, et: '(0, 1)' }, '$\\left(\\tfrac{-2 + 2}{2}, \\tfrac{-1 + 3}{2}\\right) = (0, 1)$'],
        ], 'Por las calles se suman el tramo de lado y el de alto; el punto medio promedia las x y las y.'),
        xpHaz('dibujo', 'Arrastra el punto al **medio** entre $(-3, 2)$ y $(5, -4)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, 2, ''], [5, -4, '']] }), metas: { x: 1, y: -1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$\\tfrac{-3 + 5}{2} = 1$ y $\\tfrac{2 - 4}{2} = -1$: $(1, -1)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un plano, el punto A = (−2, 3) se traslada 4 unidades a la derecha y 5 hacia abajo. Queda en:', { letras: ABCD, paras: [['(−6, 8)'], ['(2, 8)'], ['(2, −2)'], ['(3, −1)']] }, [
        ['A la derecha se suma a la x: −2 + 4 = 2.', {}, '$-2 + 4 = 2$'],
        ['La A movió todo al revés: restó a la x y sumó a la y.', { luz: [0], nota: { 0: 'al revés' } }],
        ['La B bajó sumando: hacia abajo se resta.', { luz: [1], nota: { 1: 'abajo suma' } }],
        ['La D mezcló los movimientos: sumó 5 a la x y restó 4 a la y.', { luz: [3], nota: { 3: 'mezcló' } }],
        ['3 − 5 = −2: queda en (2, −2). La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$(2, -2)$'],
      ], 'Derecha suma a la x, abajo resta a la y: un movimiento para cada coordenada.'),
      xpHaz('hoja', 'Toca la distancia entre $(-6, 1)$ y $(2, 1)$.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['4'], ['8'], ['−8'], ['6']], pista: 'Tienen la misma y: resta las x con su signo.' }, '$2 - (-6) = 8$.')],
    cierre: 'Primero x, de lado; luego y, de alto. Moverse suma o resta, reflejar cambia un signo y una distancia que cruza el cero suma dos tramos.',
  });
}
;
//#archivo js/explora-icf-ma.js
// Preicfes · Matemáticas, mundo 1 «Datos y Gráficas» (Explora, escenas «dibujo», «fichas» y «hoja»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 10) / 10), Y0 = 168, H = 136;
  // Barras con eje desde `lo` hasta `hi`, rayas cada `st`; `lin` dibuja una línea a esa altura.
  const barras = (v, K) => {
    const n = v.vals.length, w = 250 / n, Y = x => Y0 - (Math.max(v.lo || 0, x) - (v.lo || 0)) / (v.hi - (v.lo || 0)) * H; let h = '';
    for (let k = v.lo || 0; k <= v.hi + 1e-6; k += v.st) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, N(k), 's tm', 'end');
    v.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === v.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, v.rot[i], 's'); });
    return h + (v.lin > 0 ? K.l(60, Y(v.lin), 320, Y(v.lin), 'lg d') : '') + (v.nota ? K.t(190, 20, v.nota, 'tg') : '');
  };
  const manija = (k, i, n, hi, paso, en = 0) => ({ k, min: en, max: hi, paso, r: 10, en: v => [66 + (i + 0.5) * 250 / n, Y0 - v[k] / hi * H], de: (x, y) => (Y0 - y) / H * hi });
  const torta = (v, K) => { const m = K.at(150, 100, 52, 90 - v.g / 2); return K.sec(150, 100, 80, 90 - 360, 90 - v.g, 'fn') + K.sec(150, 100, 80, 90 - v.g, 90, 'fA') + K.t(m[0], m[1] + 5, v.r || '', 's') + K.t(252, 40, `${N(v.g)}°`, 'tm', 'start'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Cinco datos como barras que se ordenan solas; se marca el centro y el que se repite (con p llega un sexto dato).
  const fila5 = (v, K) => {
    const datos = [9, 3, 7, 3, 4], puesto = [4, 0, 3, 1, 2], x0 = mez(70, 45, v.p), Y = 156, par = v.p > 0.5;
    let h = K.l(18, Y, 322, Y, 'lm');
    datos.forEach((d, i) => {
      const x = x0 + 50 * (mez(i, puesto[i], v.o) + clip(v.p)), alto = d * 12 * clip(v.a);
      const tono = par ? (i === 3 || i === 4 ? 'ff' : 'fa') : v.m > 0.5 && d === 4 ? 'ff' : v.mo > 0.5 && d === 3 ? 'fg' : 'fa';
      h += K.r(x - 15, Y - alto, 30, alto, tono, 5) + K.f(v.a, K.t(x, Y - alto - 7, d, 'b'));
    });
    h += K.f(v.p, K.r(30, Y - 12 * clip(v.p), 30, 12 * clip(v.p), 'fa', 5) + K.t(45, Y - 12 * clip(v.p) - 7, '1', 'b'));
    h += K.f(v.m * (1 - 2 * v.p), K.cota(55, 166, 135, 166, '2 datos') + K.cota(205, 166, 285, 166, '2 datos') + VV.chip(104, 204, 'mediana: 4', 'ff'));
    h += K.f(v.mo * (1 - 2 * v.p), VV.chip(236, 204, 'moda: 3', 'fg'));
    h += K.f(2 * v.p - 1, VV.chip(170, 180, 'dos en el centro', 'ff') + K.t(170, 210, 'mediana: su promedio', 'tf'));
    return h + K.f(1 - v.o, K.f(v.a, K.t(170, 20, 'revueltos', 's tm'))) + K.f(2 * v.o - 1, K.t(170, 20, 'de menor a mayor', 's ta'));
  };
  // El pueblo (cuatro barrios, 60 personas, en oro quienes hacen deporte) y tres maneras de tomar la muestra.
  const barrios = (v, K) => {
    const B = [[14, 16], [174, 16], [14, 84], [174, 84]], deporte = [[0, 1, 2, 3, 5, 6, 7, 8, 10], [3, 11], [6, 14], [1, 9]];
    const gim = [[0, 1, 2, 3, 5, 6, 7, 8], [], [], []], sorteo = [[2, 4], [0, 12], [3, 8], [9, 13]], llaman = [[1, 7], [3, 6], [6, 12], [1, 9]];
    const donde = (b, i) => [B[b][0] + 24 + 26 * (i % 5), B[b][1] + 24 + 14 * Math.floor(i / 5)];
    let h = '';
    B.forEach(([x, y]) => { h += K.r(x, y, 152, 62, 'fc', 10); });
    h += K.t(90, 29, 'gimnasio', 's tm');
    B.forEach((_, b) => { for (let i = 0; i < 15; i++) { const [x, y] = donde(b, i); h += K.c(x, y, 4.5, deporte[b].includes(i) ? 'fG' : 'fA'); } });
    for (const [que, f, cls] of [[gim, v.g, 'lf'], [sorteo, v.s, 'la'], [llaman, v.q, 'lf']]) {
      let s = '';
      que.forEach((l, b) => l.forEach(i => { const [x, y] = donde(b, i); s += `<circle class="xl ${cls}" cx="${x}" cy="${y}" r="7.5"/>`; }));
      h += K.f(f, s);
    }
    h += K.f(v.g, `<rect class="xl lf gr" x="12" y="14" width="156" height="66" rx="12"/>`) + K.f(v.w, `<rect class="xl lg d gr" x="6" y="8" width="328" height="144" rx="14"/>`);
    const suma = v.g + v.s + v.q, parte = suma > 0.01 ? (v.g * 100 + v.s * 25 + v.q * 75) / suma : 0;
    h += K.f(v.p, K.t(76, 172, 'pueblo', 's tm', 'end') + K.r(84, 162, 180, 12, 'fc', 6) + K.r(84, 162, 45, 12, 'fG', 6) + K.t(272, 172, '25 %', 's tg', 'start'));
    h += K.f(clip(suma), K.t(76, 192, 'muestra', 's tm', 'end') + K.r(84, 182, 180, 12, 'fc', 6) + K.r(84, 182, 1.8 * parte, 12, v.s > 0.5 ? 'fA' : 'fF', 6) + K.t(272, 192, `${Math.round(parte)} %`, 's', 'start'));
    const dice = v.w > 0.5 ? ['vale para este pueblo', 'tg'] : v.s > 0.5 ? ['se parece al pueblo', 'ta'] : v.g > 0.5 ? ['solo deportistas', 'tf'] : v.q > 0.5 ? ['solo interesados', 'tf'] : ['la población: todos', 'tm'];
    return h + K.f(v.p, K.t(170, 216, dice[0], dice[1]));
  };

  xpLec('icf-ma-datos-1', [
    ['Primero, la escala',
      xpMira('dibujo', '¿Cómo se lee bien una gráfica? Mirando primero su **escala**, no a ojo.', { dib: barras, v: { vals: [50, 75, 25], hi: 100, st: 50, rot: ['lun', 'mar', 'mié'], on: -1, nota: '' }, alto: 195 }, [
        ['Estas barras muestran la lluvia de tres días. Fíjate en las rayas: van de 50 en 50.', {}],
        ['La barra del lunes llega justo a la primera raya, así que vale 50.', { on: 0, nota: '50' }],
        ['Con el martes hay que pensar un poco más: queda en la mitad entre 50 y 100. Son 75.', { on: 1, nota: '75' }, '$50 + 25 = 75$'],
        ['Y el miércoles está en la mitad entre 0 y 50. Entonces vale 25.', { on: 2, nota: '25' }],
        ['Si hubiéramos pensado que las rayas iban de 10 en 10, todo saldría mal.', { on: -1, nota: '' }],
      ], 'Mira cuánto vale una raya y qué parte de ella alcanza la barra.'),
      xpHaz('dibujo', 'Ahora pasa esta tabla a la gráfica: A vale 30, B vale 60 y C vale 90. Arrastra cada barra.', { dib: (v, K) => barras({ vals: [v.a, v.b, v.c], hi: 120, st: 60, rot: ['A', 'B', 'C'], on: -1 }, K), v: { a: 15, b: 15, c: 15 }, metas: { a: 30, b: 60, c: 90 }, alto: 195, manijas: ['a', 'b', 'c'].map((k, i) => manija(k, i, 3, 120, 15)),
        lee: v => `$${v.a}, \\; ${v.b}, \\; ${v.c}$`, dice: () => 'Las rayas van de 60 en 60: la mitad de una raya son 30.' }, 'El 30 y el 90 caen a mitad de raya.')],
    ['Cambio y porcentaje',
      xpMira('dibujo', 'Cuando algo cambia, el porcentaje se calcula sobre lo que había **antes**.', { dib: barras, v: { vals: [8, 8], hi: 16, st: 4, rot: ['antes', 'ahora'], on: 1, nota: '' }, alto: 195 }, [
        ['Imagina un coro que empezó con 8 estudiantes.', {}],
        ['Hoy son 12, porque entraron 4 más.', { vals: [8, 12], nota: '+4' }, '$12 - 8 = 4$'],
        ['Para saber cuánto creció, comparamos esos 4 con los 8 del comienzo: es la mitad, el 50 %.', { nota: '+50 %' }, '$\\tfrac{4}{8} = 50\\,\\%$'],
        ['¿Y si después pasa de 12 a 8? Pierde 4 de 12, una tercera parte: cerca del 33 %.', { vals: [12, 8], nota: '−33 %' }, '$\\tfrac{4}{12} \\approx 33\\,\\%$'],
        ['Fueron 4 estudiantes las dos veces, pero el porcentaje cambió, porque el punto de partida era otro.', {}],
      ], 'Cambio porcentual = lo que cambió ÷ lo que había antes.'),
      xpHaz('dibujo', 'Antes había 40. Arrastra la barra de ahora hasta que el aumento sea del 25 %.', { dib: (v, K) => barras({ vals: [40, v.b], hi: 80, st: 20, rot: ['antes', 'ahora'], on: 1 }, K), v: { b: 70 }, metas: { b: 50 }, alto: 195, manijas: [manija('b', 1, 2, 80, 5, 10)],
        lee: v => `$\\tfrac{${v.b} - 40}{40} = ${N((v.b - 40) / 40 * 100)}\\,\\%$`, dice: v => (v.b >= 40 ? `Subió ${v.b - 40} sobre 40.` : `Bajó ${40 - v.b} sobre 40.`) }, 'El 25 % de 40 son 10: $40 + 10 = 50$.')],
    ['La torta',
      xpMira('dibujo', 'Otra gráfica muy común es la torta. En ella, el total es la **vuelta completa**.', { dib: torta, v: { g: 360, r: '100 %' }, alto: 200 }, [
        ['Todo el círculo es el 100 %, y una vuelta mide 360°.', {}, '$100\\,\\% = 360^\\circ$'],
        ['Por eso la mitad del total, el 50 %, ocupa media vuelta: 180°.', { g: 180, r: '50 %' }, '$50\\,\\% = 180^\\circ$'],
        ['Para el 10 % dividimos la vuelta entre 10, y quedan 36°.', { g: 36, r: '10 %' }, '$360^\\circ \\div 10 = 36^\\circ$'],
        ['Con ese dato es fácil: el 30 % es tres veces 36°, o sea, 108°.', { g: 108, r: '30 %' }, '$3 \\cdot 36^\\circ = 108^\\circ$'],
        ['También podemos ir al revés: un ángulo de 90°, dividido entre 360, es el 25 %.', { g: 90, r: '25 %' }, '$\\tfrac{90}{360} = 25\\,\\%$'],
      ], 'El sector es la misma fracción de 360° que la parte es del total.'),
      xpHaz('dibujo', 'De 50 personas, 10 prefieren el té. Arrastra el borde hasta abrir su sector.', { dib: (v, K) => torta({ g: v.g, r: 'té' }, K), v: { g: 144 }, metas: { g: 72 }, alto: 200, manijas: [{ k: 'g', min: 18, max: 342, paso: 18, r: 10, en: v => XPK.at(150, 100, 80, 90 - v.g), de: (x, y, v) => { const g = ((90 - Math.atan2(100 - y, x - 150) * 180 / Math.PI) % 360 + 360) % 360; return Math.abs(g - v.g) > 180 ? (v.g > 180 ? 342 : 18) : g; } }],
        lee: v => `$${N(v.g / 3.6)}\\,\\% \\text{ de } 50 = ${N(v.g / 360 * 50)}$`, dice: v => `${v.g}° son el ${N(v.g / 3.6)} % de la vuelta.` }, '10 de 50 son el 20 %: $2 \\cdot 36^\\circ = 72^\\circ$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una tienda vendió 10 cajas en enero, 20 en febrero y 15 en marzo. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Siempre aumentaron.'], ['De enero a febrero subieron el 50 %.'], ['De enero a febrero se duplicaron.'], ['En marzo fueron las menores.']], pista: 'Esa no cuadra con los tres números. Revísala uno por uno.' }, 'De 10 a 20 es el doble: un aumento del 100 %.')],
  ], 'Escala primero, lo de antes para el porcentaje y 360° para la torta.');

  xpLec('icf-ma-datos-2', [
    ['Repartir parejo',
      xpMira('dibujo', '¿Qué es el **promedio**? Es lo que le tocaría a cada uno si repartiéramos todo por igual.', { dib: barras, v: { vals: [2, 11, 5], hi: 12, st: 3, rot: ['Ana', 'Bea', 'Ciro'], on: -1, nota: '', lin: 0 }, alto: 195 }, [
        ['Tres amigos coleccionan láminas: Ana tiene 2, Bea tiene 11 y Ciro tiene 5.', {}],
        ['Si las juntan todas, reúnen 18.', { nota: '18' }, '$2 + 11 + 5 = 18$'],
        ['Al repartir esas 18 entre los tres, a cada uno le tocan 6.', { lin: 6 }, '$18 \\div 3 = 6$'],
        ['Mira lo que pasa: Bea le pasa a los otros lo que le sobra, y todos quedan iguales.', { vals: [6, 6, 6], nota: 'promedio 6' }],
        ['Lo que sobra arriba de la línea llena justo lo que falta abajo. Ese nivel es el promedio.', {}],
      ], 'Promedio: suma todo y reparte entre cuántos son.'),
      xpHaz('dibujo', 'Hay tres datos: 4, 9 y uno que falta. Muévelo hasta que el promedio sea 8.', { dib: (v, K) => barras({ vals: [4, 9, v.c], hi: 15, st: 5, rot: ['4', '9', '?'], on: 2, lin: (13 + v.c) / 3 }, K), v: { c: 5 }, metas: { c: 11 }, alto: 195, manijas: [manija('c', 2, 3, 15, 1)],
        lee: v => `$\\tfrac{4 + 9 + ${v.c}}{3} = ${N((13 + v.c) / 3)}$`, dice: () => 'Tres datos con promedio 8 deben sumar 24.' }, 'Deben sumar 24 y ya hay 13: faltan 11.')],
    ['El del centro y el que más sale',
      xpMira('dibujo', 'Hay otra forma de resumir datos: la **mediana**, que es el dato del centro cuando están **en orden**.', { dib: fila5, v: { a: 0, o: 0, m: 0, mo: 0, p: 0 }, alto: 220 }, [
        ['Aquí tenemos cinco datos, todos revueltos.', { a: 1 }],
        ['Lo primero es ordenarlos de menor a mayor.', { o: 1 }],
        ['El del centro es el 4, con dos datos a cada lado. Esa es la mediana.', { m: 1 }, '$\\text{mediana} = 4$'],
        ['Y la moda es el dato que más se repite. Aquí es el 3, que aparece dos veces.', { mo: 1 }, '$\\text{moda} = 3$'],
        ['Cuando la cantidad de datos es par, quedan dos en el centro, y la mediana es el promedio de esos dos.', { p: 1 }],
      ], 'Mediana: ordena y busca el centro. Moda: el que más se repite.'),
      xpHaz('fichas', 'Con estos datos, 8, 2, 6, 2, 10 y 5, pon la mediana y la moda.', { slots: [{ x: 110, y: 46, w: 90, et: 'mediana' }, { x: 230, y: 46, w: 90, et: 'moda' }], fichas: ['5.5', '2', '6', '4', '10'], meta: ['5.5', '2'], alto: 96, pista: 'Ordena: 2, 2, 5, 6, 8, 10. Con seis datos hay dos en el centro.' }, 'Los del centro son 5 y 6: $\\tfrac{5 + 6}{2} = 5.5$. El 2 se repite.')],
    ['El dato que jala y el que pesa',
      xpMira('dibujo', 'Ojo con algo: un dato muy grande **jala** el promedio, pero a la mediana casi no la mueve.', { dib: barras, v: { vals: [1, 2, 2, 3, 2], hi: 24, st: 6, rot: ['1', '2', '2', '3', '2'], on: -1, nota: '', lin: 0 }, alto: 195 }, [
        ['Piensa en cinco sueldos parecidos, en millones. Aquí el promedio y la mediana valen 2.', { lin: 2 }],
        ['De pronto, uno de ellos sube a 22.', { vals: [1, 2, 2, 3, 22], rot: ['1', '2', '2', '3', '22'], on: 4 }],
        ['El promedio salta a 6, aunque nadie en el grupo gana eso.', { lin: 6, nota: 'promedio 6' }, '$30 \\div 5 = 6$'],
        ['La mediana, en cambio, sigue en 2. Por eso describe mejor a este grupo.', { lin: 2, nota: 'mediana 2' }],
        ['Algo parecido pasa con las notas que tienen peso: cada una cuenta según su porcentaje.', { nota: '' }, '$0.4 \\cdot 5 + 0.6 \\cdot 3 = 3.8$'],
      ], 'Un dato extremo mueve el promedio y casi nunca la mediana.'),
      xpHaz('fichas', 'En el taller, que vale el 30 %, sacaste 5; en el examen, que vale el 70 %, sacaste 3. Pon los aportes y la nota final.', { slots: [{ x: 66, y: 46, w: 80, et: 'taller' }, { x: 170, y: 46, w: 80, et: 'examen' }, { x: 274, y: 46, w: 80, et: 'nota' }], fichas: ['1.5', '2.1', '3.6', '4.0', '3.0'], meta: ['1.5', '2.1', '3.6'], alto: 96, pista: 'Multiplica cada nota por su peso y después suma los aportes.' }, '$0.3 \\cdot 5 = 1.5$, $0.7 \\cdot 3 = 2.1$ y $1.5 + 2.1 = 3.6$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Cuatro amigos tienen en promedio 10 años. Llega uno más, y ahora el promedio es 11. Mueve su edad.', { dib: (v, K) => barras({ vals: [10, 10, 10, 10, v.e], hi: 20, st: 5, rot: ['10', '10', '10', '10', '?'], on: 4, lin: (40 + v.e) / 5 }, K), v: { e: 12 }, metas: { e: 15 }, alto: 195, manijas: [manija('e', 4, 5, 20, 1)],
        lee: v => `$\\tfrac{40 + ${v.e}}{5} = ${N((40 + v.e) / 5)}$`, dice: () => 'Cinco personas con promedio 11 suman 55.' }, 'Antes sumaban 40; ahora deben sumar 55: tiene 15.')],
  ], 'Promedio reparte, mediana parte en dos, moda repite; y los extremos jalan.');

  xpLec('icf-ma-datos-3', [
    ['El eje que engaña',
      xpMira('dibujo', 'Una gráfica también puede engañar: si el eje **no empieza en cero**, la diferencia se ve mucho más grande de lo que es.', { dib: barras, v: { vals: [52, 54], lo: 50, hi: 55, st: 1, rot: ['A: 52', 'B: 54'], on: 1, nota: '' }, alto: 195 }, [
        ['Mira estas dos barras: la segunda parece el doble de la primera.', {}],
        ['Pero fíjate dónde arranca el eje: en 50, no en cero.', { nota: 'desde 50' }],
        ['Si lo dibujamos desde cero, las dos barras casi miden lo mismo.', { lo: 0, hi: 60, st: 20, nota: 'desde 0' }],
        ['Con los números se ve claro: B tiene apenas 2 más que 52, cerca de un 4 %.', { nota: '+4 %' }, '$\\tfrac{2}{52} \\approx 4\\,\\%$'],
        ['Así que no te dejes llevar por las alturas: fíjate en los números.', { nota: '' }],
      ], 'Antes de comparar barras, mira dónde empieza el eje.'),
      xpHaz('dibujo', 'La tienda A vendió 30 y la B, 36. Baja el piso del eje hasta que el dibujo deje de engañar.', { dib: (v, K) => barras({ vals: [30, 36], lo: v.p, hi: 40, st: (40 - v.p) / 4, rot: ['A: 30', 'B: 36'], on: 1 }, K), v: { p: 24 }, metas: { p: 0 }, alto: 240, manijas: [{ k: 'p', min: 0, max: 24, paso: 4, et: 'piso del eje' }],
        lee: v => `$\\text{B parece } ${N((36 - v.p) / (30 - v.p))} \\text{ veces A}$`, dice: v => (v.p ? 'Todavía se corta la parte de abajo de las barras.' : 'Ahora se ven completas.') }, 'Desde 0, B es 1.2 veces A: un 20 % más.')],
    ['Grupos de distinto tamaño',
      xpMira('dibujo', 'Cuando los grupos tienen distinto tamaño, contar no basta: hay que comparar **porcentajes**.', { dib: barras, v: { vals: [30, 40], hi: 100, st: 25, rot: ['A: 30', 'B: 40'], on: -1, nota: '' }, alto: 195 }, [
        ['En el curso A aprobaron 30 y en el B, 40. A primera vista, parece que gana el segundo.', {}],
        ['Pero el curso A tiene 50 estudiantes, y el B tiene 80.', { vals: [50, 80], rot: ['A: 50', 'B: 80'] }],
        ['De los 50 de A aprobaron 30, o sea, el 60 %.', { vals: [60, 80], rot: ['A: 60 %', 'B: 80'], on: 0 }, '$\\tfrac{30}{50} = 60\\,\\%$'],
        ['En el otro curso aprobaron 40 de 80, que es el 50 %. Al final gana el curso más pequeño.', { vals: [60, 50], rot: ['A: 60 %', 'B: 50 %'], on: 1 }, '$\\tfrac{40}{80} = 50\\,\\%$'],
        ['Tener más personas no significa tener una mayor proporción.', { on: -1 }],
      ], 'Cada cantidad se divide entre el total de su propio grupo.'),
      xpHaz('fichas', 'El equipo rojo ganó 12 de sus 20 partidos y el azul, 15 de 30. Pon el porcentaje de cada uno.', { slots: [{ x: 110, y: 46, w: 90, et: 'rojo' }, { x: 230, y: 46, w: 90, et: 'azul' }], fichas: ['60 %', '50 %', '12 %', '15 %', '24 %'], meta: ['60 %', '50 %'], alto: 96, pista: 'Divide 12 entre 20 y 15 entre 30.' }, 'El rojo tiene menos triunfos, pero mayor proporción.')],
    ['La muestra',
      xpMira('dibujo', 'Casi nunca se le pregunta a todo el mundo: se toma una **muestra**, y esa muestra sirve si se parece a todos.', { dib: barrios, v: { p: 0, g: 0, s: 0, q: 0, w: 0 }, alto: 224 }, [
        ['Aquí la población, es decir, todos los que nos interesan, es el pueblo entero.', { p: 1 }],
        ['Si preguntamos en el gimnasio, todos hacen deporte. La respuesta sale cargada.', { g: 1 }],
        ['Con un sorteo en todos los barrios, cualquiera del pueblo puede salir. Esa sí sirve.', { g: 0, s: 1 }],
        ['Y cuando responde solo quien quiere llamar, llaman los interesados, y otra vez se carga.', { s: 0, q: 1 }],
        ['Y recuerda: lo que concluyas solo vale para el grupo del que salió la muestra.', { q: 0, s: 1, w: 1 }],
      ], 'Sirve si cualquiera de la población podía salir.'),
      xpHaz('hoja', 'Un colegio quiere saber qué música prefieren sus estudiantes. Subraya la muestra que sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los de la banda de rock.'], ['Cinco de cada curso, por sorteo.'], ['Los que fueron al concierto.']], pista: 'En esa algunos estudiantes nunca podrían salir.' }, 'Con sorteo en cada curso, todos pueden salir.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una panadería encuestó a 100 de sus clientes, y 70 dijeron que comen pan a diario. **Tacha** las dos conclusiones que no valen.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['El 70 % del país come pan a diario.'], ['30 de los encuestados no comen pan a diario.'], ['Comen pan porque es barato.']], pista: 'Alguna de las tachadas sale directo de los números.' }, 'Los clientes no son el país, y nadie preguntó por qué.')],
  ], 'Eje desde cero, porcentajes para comparar y muestras donde cualquiera pueda salir.');
}
;
//#archivo js/explora-icf-ma-pasos.js
// Preicfes · Matemáticas, mundo 1 «Datos y Gráficas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (tabla de doble entrada, qué es un porcentaje, sumar y repartir, población y muestra), sube hasta lo más
// difícil y termina mostrando cómo lo pregunta el examen, con sus trampas. Ejemplos propios, distintos de los ejercicios.
{
  // Cuadrícula de 100: las primeras k casillas pintadas.
  const cien = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(96 + (i % 10) * 14, 8 + Math.floor(i / 10) * 14, 12, 12, i < Math.round(v.k) ? 'fA' : 'fc', 2);
    return h + K.t(252, 74, `${Math.round(v.k)} %`, 'b ta', 'start') + K.t(252, 96, v.t || '', 's tm', 'start');
  };
  // Línea de tres meses, de 0 a 40.
  const LX = i => 100 + i * 90, LY = y => 170 - y / 40 * 136;
  const linea = (v, K) => {
    let h = '';
    for (let k = 0; k <= 40; k += 10) h += K.l(60, LY(k), 320, LY(k), 'ls') + K.t(52, LY(k) + 4, k, 's tm', 'end');
    const P = [v.a, v.b, v.c].map((y, i) => [LX(i), LY(y)]);
    h += K.pl(P, 'la gr') + P.map((q, i) => K.c(q[0], q[1], i ? 5 : 7, i ? 'fA' : 'fG')).join('');
    return h + ['ene', 'feb', 'mar'].map((m, i) => K.t(LX(i), 190, m, 's tm')).join('') + (v.nota ? K.t(190, 20, v.nota, 'tg') : '');
  };
  // Panes de cada amigo, en pilas; `lin` marca el nivel parejo.
  const pilas = (v, K) => {
    let h = '';
    v.vals.forEach((n, i) => {
      const x = 100 + i * 70;
      for (let j = 0; j < n; j++) h += K.c(x, 150 - j * 22, 9, 'fA');
      h += K.t(x, 176, v.rot[i], 's tm');
    });
    return h + (v.lin ? K.l(70, 150 - (v.lin - 0.5) * 22, 270, 150 - (v.lin - 0.5) * 22, 'lg d') : '') + K.t(170, 22, v.t || '', 'ta');
  };
  // La olla (población) y la cucharada (muestra): m = 1 revuelta, m = 2 solo el fondo.
  const MUESTRA = { 1: [2, 9, 15, 21, 27, 34, 38], 2: [30, 31, 32, 33, 34, 35, 36] };
  const olla = (v, K) => {
    let h = K.r(36, 34, 268, 112, 'fc', 14);
    for (let i = 0; i < 40; i++) {
      const x = 56 + (i % 10) * 25.5, y = 54 + Math.floor(i / 10) * 25;
      h += K.c(x, y, 7, i >= 30 || i % 3 === 0 ? 'fG' : 'fA');
      if ((MUESTRA[v.m] || []).includes(i)) h += K.c(x, y, 11, 'fn');
    }
    return h + K.t(170, 24, v.t || 'la olla entera', 's tm') + K.t(170, 168, v.lab || '', 'ta');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Una tabla de ventas: una banda recorre la fila y otra la columna; donde se cruzan está el dato.
  const ventas = (v, K) => {
    const X = c => 130 + 70 * c, Y = f => 66 + 42 * f, datos = [[12, 8, 5], [9, 14, 6]];
    let h = '';
    ['mango', 'piña', 'uva'].forEach((n, c) => { h += K.c(X(c), 14, 7, ['fG', 'fa', 'ff'][c]) + K.t(X(c), 38, n, 's'); });
    ['lunes', 'martes'].forEach((n, f) => { h += K.t(20, Y(f) + 4, n, 's', 'start'); [0, 1, 2].forEach(c => { h += K.f(v.t, K.r(X(c) - 32, Y(f) - 18, 64, 36, 'fc', 7)); }); });
    h += K.f(v.fh, K.r(14, Y(v.fr) - 19, 320, 38, 'fg', 9)) + K.f(v.ch, K.r(X(v.cc) - 33, 28, 66, 94 + 28 * clip(v.s), 'fa', 9));
    datos.forEach((l, f) => l.forEach((d, c) => { h += K.f(v.n, K.t(X(c), Y(f) + 6, d, 'b')); }));
    h += K.f(2 * v.k - 1, `<rect class="xl lo gr xv-late" x="${X(1) - 27}" y="${Y(1) - 15}" width="54" height="30" rx="7"/>` + K.t(170, 160, 'martes + piña: 14', 'to'));
    h += K.f(2 * v.s - 1, VV.flecha(X(0), 128, X(0), 150, 'la', { fluye: true }) + K.t(X(0), 174, '21', 'B ta') + K.t(236, 170, '12 + 9 = 21', 'b ta'));
    return h + K.f(v.fh * (1 - v.ch), K.t(170, 160, 'una fila: un día', 'tg')) + K.f(v.ch * (1 - v.fh) * (1 - 2 * v.s), K.t(200, 160, 'una columna: una fruta', 'ta'));
  };
  // Dos cursos de distinto tamaño sobre una balanza: el punto de apoyo que la nivela es el promedio de todos.
  const balancin = (v, K) => {
    const X = m => 60 + (m - 3) * 220, ap = X(v.fx), caida = v.f * (v.fx - 3.25) * 0.5, Y = x => 150 + caida * (ap - x);
    let h = K.l(60, Y(60), 280, Y(280), 'gr') + K.f(v.f, K.p([[ap, 151], [ap - 12, 172], [ap + 12, 172]], 'fg') + K.t(ap, 190, v.fx > 3.375 ? '3.5' : '3.25', 'tg'));
    let b = '', a = '';
    for (let i = 0; i < 30; i++) b += K.c(60 + (i % 6 - 2.5) * 11, Y(60) - 9 - Math.floor(i / 6) * 11, 4.5, 'fG');
    for (let i = 0; i < 10; i++) a += K.c(280 + (i % 5 - 2) * 11, Y(280) - 9 - Math.floor(i / 5) * 11, 4.5, 'fA');
    h += K.f(v.g, a + b + K.t(280, 84, '10 de 4.0', 's ta') + K.t(60, 76, '30 de 3.0', 's tg'));
    h += K.f(1 - v.f, K.t(60, 190, '3.0', 's tm') + K.t(280, 190, '4.0', 's tm'));
    h += K.f(v.a, VV.chip(278, 54, '40 puntos', 'fa')) + K.f(v.b, VV.chip(62, 46, '90 puntos', 'fg') + K.t(170, 24, '40 + 90 = 130', 'b'));
    h += K.f(v.f * clip((v.fx - 3.4) * 12), K.t(ap, 214, 'con 3.5 se inclina', 'tf'));
    h += K.f(clip((3.35 - v.fx) * 10), K.t(170, 214, '130 ÷ 40 = 3.25: nivelada', 'to'));
    return h + K.f(v.w, `<ellipse class="xl lg d gr" cx="60" cy="${K.n(Y(60) - 31)}" rx="46" ry="38"/>` + K.t(150, 104, 'pesa más', 's tg'));
  };
  // La muestra de 50 hogares y el pueblo de 2 000 (cada casita son 50): el porcentaje pasa de una al otro.
  const perros = (v, K) => {
    let h = '';
    for (let i = 0; i < 50; i++) h += K.c(24 + 13 * (i % 10), 44 + 13 * Math.floor(i / 10), 5, (i * 7) % 50 < Math.round(v.k) ? 'fG' : 'fc');
    h = K.f(v.s, h + K.t(82, 26, 'muestra: 50 hogares', 's') + K.t(82, 130, `${Math.round(v.k)} con perro`, 's tg'));
    let p = '';
    for (let i = 0; i < 40; i++) { const x = 192 + 17 * (i % 8), y = 42 + 15 * Math.floor(i / 8); p += K.p([[x, y + 5], [x + 6, y], [x + 12, y + 5], [x + 12, y + 12], [x, y + 12]], (i * 7) % 40 < Math.round(v.pop * 40) ? 'fG' : 'fc'); }
    h += K.f(v.s, p + K.t(259, 26, 'pueblo: 2 000', 's') + K.t(259, 130, 'cada casita: 50', 's tm'));
    h += K.f(v.fl, VV.flecha(155, 70, 184, 70, 'lg gr', { fluye: true }));
    h += K.f(v.pc, VV.num(82, 164, '30 %', '', 'tg')) + K.f(v.e, VV.num(259, 164, `${v.ap > 0.5 ? '≈ ' : ''}600`, '', 'ta') + K.t(259, 184, 'hogares', 's tm'));
    h += K.f(v.fl * (1 - v.e), K.t(170, 164, '→', 'b tg'));
    return h + K.f(v.n, K.t(170, 208, '¿por qué tienen perro? nadie preguntó', 's tf'));
  };

  xpAmplia('icf-ma-datos-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: leer una tabla',
        xpMira('dibujo', 'Antes de las gráficas, la **tabla**. Una tabla de doble entrada guarda cada dato donde se cruzan una **fila** y una **columna**.', { dib: ventas, v: { t: 0, n: 0, fr: 0, fh: 0, cc: 0, ch: 0, k: 0, s: 0 }, alto: 186 }, [
          ['En «Porcentajes y cambios» comparaste cantidades. Ahora vienen ordenadas en una tabla.', { t: 1 }],
          ['Una tabla es como un casillero: cada dato vive en su fila y en su columna.', { n: 1 }],
          ['Las filas van de lado a lado. Aquí cada fila es un día de ventas.', { fh: 1 }],
          ['Las columnas van de arriba abajo. Aquí cada columna es una fruta.', { fh: 0, ch: 1, cc: 1 }],
          ['¿Cuánta piña se vendió el martes? Se cruza la fila martes con la columna piña: 14.', { fh: 1, fr: 1, k: 1 }],
          ['Para el total de mango se suma toda su columna.', { fh: 0, k: 0, cc: 0, s: 1 }, '$12 + 9 = 21$'],
        ], 'Un dato de la tabla está donde se cruzan su fila y su columna.'),
        xpHaz('rejilla', 'Esta tabla dice qué deporte prefiere cada grado. Toca la casilla de los estudiantes de **7.°** que prefieren **voleibol**.', { f: 2, c: 3, filas: ['6.°', '7.°'], cols: ['fútbol', 'básquet', 'voleibol'], celda: i => String([15, 9, 6, 11, 7, 12][i]), unoAUno: true, meta: [5] }, 'Fila 7.°, columna voleibol: son 12.')],
      ['Desde cero: qué es un porcentaje',
        xpMira('dibujo', '«Por ciento» quiere decir **de cada cien**. Piensa en una cuadrícula de 100 casillas: el porcentaje dice cuántas están pintadas.', { dib: cien, v: { k: 0, t: '' }, alto: 160 }, [
          ['Aquí hay 100 casillas, y ninguna está pintada todavía: el 0 %.', {}],
          ['Si pintas 25 de las 100, pintaste el 25 %.', { k: 25 }],
          ['La mitad de la cuadrícula son 50 casillas: el 50 %.', { k: 50 }],
          ['Todo pintado es el 100 %: el total completo, sin que falte nada.', { k: 100, t: 'el total' }],
          ['Si el total no es 100, se compara igual: 10 de 20 también es la mitad.', { k: 50, t: '10 de 20' }, '$\\tfrac{10}{20} = \\tfrac{50}{100} = 50\\,\\%$'],
        ], 'Un porcentaje dice cuántos hay de cada 100.'),
        xpHaz('dibujo', 'En un salón de **20** estudiantes, **6** usan gafas. Pinta en la cuadrícula el porcentaje que representan.', { dib: cien, v: { k: 0 }, metas: { k: 30 }, alto: 210, manijas: [{ k: 'k', min: 0, max: 100, paso: 5, et: 'casillas pintadas' }],
          lee: v => `$${v.k}\\,\\%$`, dice: () => '20 estudiantes son el total: ¿cuántos serían de cada 100?' }, '6 de 20 es lo mismo que 30 de 100: el 30 %.')],
    ],
    despues: [
      ['Más difícil: la forma y el punto de partida',
        xpMira('dibujo', 'En el examen te dan una tabla y varias gráficas. Varias tienen la **forma** correcta; solo una **arranca** donde debe.', { dib: linea, v: { a: 20, b: 35, c: 30, nota: '' }, alto: 200 }, [
          ['La tabla dice: 20 en enero, 35 en febrero y 30 en marzo.', { nota: '20, 35, 30' }],
          ['Esta otra gráfica también sube y luego baja, como la tabla. Pero empieza en 30.', { a: 30, nota: 'empieza en 30' }],
          ['La forma engaña: siempre se revisa el primer punto contra la tabla.', {}],
          ['Luego se mira el tipo de cambio: sube 15 y después baja 5.', { a: 20, nota: '+15 y −5' }],
          ['Y al final, el valor de llegada: 30 en marzo. Ahora sí coincide todo.', { nota: 'coincide' }],
        ], 'Revisa punto de partida, tipo de cambio y valor final.'),
        xpHaz('dibujo', 'La tabla dice **15**, **30** y **25**. La gráfica ya tiene la forma, pero el punto de enero está mal. Arrástralo.', { dib: linea, v: { a: 25, b: 30, c: 25 }, metas: { a: 15 }, alto: 200,
          manijas: [{ k: 'a', min: 0, max: 40, paso: 5, r: 10, en: v => [LX(0), LY(v.a)], de: (x, y) => (170 - y) / 136 * 40 }],
          lee: v => `$\\text{enero} = ${v.a}$`, dice: v => (v.a === 15 ? 'Ahora arranca donde dice la tabla.' : `Enero está en ${v.a}; mira la tabla.`) }, 'Enero en 15: sube 15 y baja 5, como la tabla.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se vendieron 30 helados en abril, 45 en mayo y 36 en junio. ¿Cuál afirmación es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['De abril a mayo las ventas subieron el 15 %.'], ['De abril a mayo las ventas subieron el 50 %.'], ['De mayo a junio bajaron el 25 %, porque 9 es la cuarta parte de 36.'], ['Junio fue el mes de más ventas.']] }, [
        ['Primero se lee qué pide: un cambio en porcentaje, comparado con lo de antes.', {}],
        ['A confunde unidades con porcentaje: subieron 15 helados, no el 15 %.', { luz: [0], nota: { 0: 'unidades' } }],
        ['C divide entre 36, lo de después. Lo de antes era 45: bajó el 20 %.', { luz: [2], nota: { 2: 'base mala' } }],
        ['D no cuadra con la tabla: mayo, con 45, vendió más que junio.', { luz: [3], nota: { 3: 'mal leída' } }],
        ['B: subieron 15 sobre 30, la mitad. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$\\tfrac{15}{30} = 50\\,\\%$'],
      ], 'Haz tu propia cuenta y compara cada opción con ella.'),
      xpHaz('hoja', 'Un parque recibió 80 visitantes el sábado y 60 el domingo. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El domingo llegaron un 20 % menos.'], ['Bajaron un 33 %, porque 20 es la tercera parte de 60.'], ['Bajaron un 25 %.'], ['El domingo llegaron más visitantes.']], pista: 'Compara lo que bajó con lo que había antes del cambio, no con lo de después.' }, 'Bajaron 20 sobre 80: el 25 %.')],
    cierre: 'Fila y columna para leer, escala para medir y el cambio siempre sobre lo de antes.',
  });

  xpAmplia('icf-ma-datos-2', {
    conecta: 'icf-ma-datos-1',
    desde: [
      ['Desde cero: juntar y repartir',
        xpMira('dibujo', 'Para el promedio solo hacen falta dos acciones de todos los días: **juntar** (sumar) y **repartir parejo** (dividir).', { dib: pilas, v: { vals: [5, 1, 3], rot: ['Ana', 'Bo', 'Cata'], lin: 0, t: '' }, alto: 190 }, [
          ['En la lección de tablas y gráficas viste que cada barra guarda un número.', {}],
          ['Cada número de una lista se llama dato. Aquí hay tres: 5, 1 y 3 panes.', { t: '5, 1 y 3' }],
          ['Juntar es sumar: entre los tres tienen 9 panes.', { t: '9 panes' }, '$5 + 1 + 3 = 9$'],
          ['Repartir parejo es dividir entre cuántos son: 9 entre 3 da 3.', { lin: 3 }, '$9 \\div 3 = 3$'],
          ['Ana le pasa dos panes a Bo, y los tres quedan con 3.', { vals: [3, 3, 3], lin: 3, t: 'promedio: 3' }],
        ], 'El promedio es lo que tendría cada uno si todo se repartiera parejo.'),
        xpHaz('fichas', 'Cuatro hermanos tienen 2, 6, 3 y 5 dulces. Pon cuánto **suman** y lo que le toca a **cada uno** si se reparten parejo.', { slots: [{ x: 110, y: 46, w: 90, et: 'suman' }, { x: 230, y: 46, w: 90, et: 'a cada uno' }], fichas: ['16', '4', '12', '3', '8'], meta: ['16', '4'], alto: 96, pista: 'Primero junta todo; después divide entre los cuatro hermanos.' }, '$2 + 6 + 3 + 5 = 16$ y $16 \\div 4 = 4$.')],
    ],
    despues: [
      ['Más difícil: juntar dos grupos',
        xpMira('dibujo', 'Cuando se juntan dos grupos de distinto tamaño, el promedio de los dos **no** es el punto medio de sus promedios.', { dib: balancin, v: { g: 0, f: 0, fx: 3.5, a: 0, b: 0, w: 0 }, alto: 226 }, [
          ['Un curso de 10 estudiantes promedia 4.0 y otro de 30 promedia 3.0.', { g: 1 }],
          ['La tentación es promediar 4.0 y 3.0 y decir 3.5. Es una trampa.', { f: 1 }],
          ['Primero los puntos de cada curso: 10 por 4.0 son 40.', { a: 1 }, '$10 \\cdot 4.0 = 40$'],
          ['Y 30 por 3.0 son 90. Entre los dos cursos suman 130.', { b: 1 }, '$40 + 90 = 130$'],
          ['Ahora se reparte entre los 40 estudiantes: 3.25.', { fx: 3.25 }, '$130 \\div 40 = 3.25$'],
          ['El curso grande pesa más; por eso el promedio queda cerca de su 3.0.', { w: 1 }],
        ], 'Para juntar grupos, suma los totales y divide entre todas las personas.'),
        xpHaz('fichas', 'Un grupo de 20 personas promedia 60 kg y otro de 5 promedia 80 kg. Pon el total de kilos y el promedio de las 25.', { slots: [{ x: 110, y: 46, w: 90, et: 'total (kg)' }, { x: 230, y: 46, w: 90, et: 'promedio' }], fichas: ['1600', '64', '70', '140', '320'], meta: ['1600', '64'], alto: 96, pista: 'No promedies 60 y 80: los grupos tienen distinta cantidad de personas.' }, '$1\\,200 + 400 = 1\\,600$ y $1\\,600 \\div 25 = 64$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un equipo hizo 2, 0, 3, 0 y 5 goles en cinco partidos. Luis afirma que su promedio es **más de 3** goles por partido. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 2 + 3 + 5 = 10, y 10 entre los 3 partidos con gol da más de 3.'], ['Sí, porque el dato mayor es 5 y el promedio se acerca al mayor.'], ['No, porque los 10 goles se reparten entre los 5 partidos: 2 por partido.'], ['No, porque la moda es 0, y ese es el promedio.']] }, [
        ['Antes de leer los porqués, haz tu cuenta: 10 goles entre 5 partidos.', {}, '$10 \\div 5 = 2$'],
        ['Con 2 ya sabes que Luis no tiene razón: las dos del Sí caen.', { luz: [0, 1], nota: { 0: 'es No', 1: 'es No' } }],
        ['A divide entre 3, pero los partidos en cero también cuentan. Promedio mal dividido.', { luz: [0], nota: { 0: 'mal dividido' } }],
        ['D dice No, pero con otra medida: la moda es el dato que más se repite.', { luz: [3], nota: { 3: 'otra medida' } }],
        ['C dice No y además hace la cuenta completa. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Decide el Sí o el No con tu cuenta y luego revisa los porqués.'),
      xpHaz('hoja', 'Cuatro primos tienen 8, 9, 9 y 30 años. Ana dice que la mediana los describe mejor que el promedio. ¿Tiene razón? Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['No, porque el promedio siempre es la mejor medida.'], ['Sí: la mediana es 9 y casi todos están cerca de 9; el 30 jala el promedio a 14.'], ['Sí, porque la mediana es 14.'], ['No, porque el promedio es 9.']], pista: 'Calcula las dos medidas y mira cuál queda cerca de la mayoría de los primos.' }, 'Mediana 9, promedio $56 \\div 4 = 14$: el 30 jala el promedio.')],
    cierre: 'Promedio: todo entre cuántos son, contando los ceros. Mediana: el centro. Grupos: se juntan los totales.',
  });

  xpAmplia('icf-ma-datos-3', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: población y muestra',
        xpMira('dibujo', 'Para saber algo de muchos no hace falta preguntarles a todos. Piensa en cómo pruebas una **sopa**.', { dib: olla, v: { m: 0, lab: '' }, alto: 180 }, [
          ['En la lección de promedios viste que un dato extremo puede jalar el resultado.', {}],
          ['Para probar una sopa no te la tomas toda: pruebas una cucharada.', {}],
          ['La olla entera es la población: todos aquellos sobre los que quieres saber algo.', { lab: 'población: la olla' }],
          ['La cucharada es la muestra: los pocos que sí se miran.', { m: 1, lab: 'muestra: la cucharada' }],
          ['Si la sopa está revuelta, la cucharada sabe como toda la olla.', { m: 1, lab: 'revuelta: representa' }],
          ['Si solo pruebas el fondo, donde quedó la sal, la cucharada engaña: muestra sesgada.', { m: 2, lab: 'solo el fondo: sesgada' }],
        ], 'Población: todos. Muestra: los que se miran. Sirve si se parece a todos.'),
        xpHaz('hoja', 'Se quiere saber cuántas horas duermen los estudiantes de un colegio, y se encuesta a 30. Subraya cuál es la **población**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los 30 estudiantes encuestados.'], ['Todos los estudiantes del colegio.'], ['Las horas que duerme cada uno.']], pista: 'Los encuestados son la cucharada. ¿Cuál es la olla entera?' }, 'La población es todo el colegio; los 30 son la muestra.')],
    ],
    despues: [
      ['Más difícil: lo que sí se concluye',
        xpMira('dibujo', 'De una buena muestra se puede **estimar** cuántos hay en toda la población, pasando el porcentaje.', { dib: perros, v: { s: 0, k: 0, pc: 0, fl: 0, pop: 0, e: 0, ap: 0, n: 0 }, alto: 218 }, [
          ['Un pueblo tiene 2 000 hogares. Por sorteo se visitan 50, y 15 tienen perro.', { s: 1, k: 15 }],
          ['En la muestra, 15 de 50 son el 30 %.', { pc: 1 }, '$\\tfrac{15}{50} = 30\\,\\%$'],
          ['Como la muestra fue por sorteo, se espera algo parecido en todo el pueblo.', { fl: 1 }],
          ['El 30 % de 2 000 son unos 600 hogares con perro.', { pop: 0.3, e: 1 }, '$0.3 \\cdot 2\\,000 = 600$'],
          ['Es una estimación: dice cerca de 600, no exactamente 600.', { ap: 1 }],
          ['Y no dice por qué tienen perro: eso nadie lo preguntó.', { n: 1 }],
        ], 'De una buena muestra se pasa el porcentaje a la población, como estimación.'),
        xpHaz('fichas', 'Una ciudad tiene 30 000 jóvenes. Se sortean 200 y 50 montan bicicleta a diario. Pon el porcentaje y cuántos jóvenes se estiman.', { slots: [{ x: 110, y: 46, w: 90, et: 'porcentaje' }, { x: 230, y: 46, w: 90, et: 'en la ciudad' }], fichas: ['25 %', '7 500', '50 %', '15 000', '250'], meta: ['25 %', '7 500'], alto: 96, pista: 'Halla qué parte de los 200 son los 50 y saca esa misma parte de 30 000.' }, '$\\tfrac{50}{200} = 25\\,\\%$ y el 25 % de 30 000 es 7 500.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', '¿La gente de un municipio quiere una ciclovía? Se preguntó a 120 personas en una tienda de bicicletas. ¿Por qué eso no sirve para todo el municipio?', { letras: ['A', 'B', 'C', 'D'], paras: [['Porque 120 personas son muy pocas para cualquier encuesta.'], ['Porque en esa tienda casi todos usan bicicleta y es de esperar que quieran la ciclovía.'], ['Porque debieron preguntar solo a quienes no tienen bicicleta.'], ['Porque una ciclovía cuesta mucho dinero.']] }, [
        ['La pregunta no es si la ciclovía es buena: es por qué falla la muestra.', {}],
        ['D puede ser cierto, pero no habla de la muestra. Queda fuera de la pregunta.', { luz: [3], nota: { 3: 'fuera' } }],
        ['A culpa al tamaño. Pocas personas bien sorteadas sí pueden servir.', { luz: [0], nota: { 0: 'tamaño' } }],
        ['C propone otro grupo cargado: cambia un sesgo por otro.', { luz: [2], nota: { 2: 'otro sesgo' } }],
        ['B señala quiénes quedaron dentro: gente que ya usa bicicleta. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Una muestra falla cuando solo deja entrar a un tipo de personas.'),
      xpHaz('hoja', 'Para saber cuánto gastan en almuerzo los trabajadores de una ciudad, se preguntó a 300 empleados de un banco. ¿Por qué no representa? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Porque se debió preguntar a 3 000 personas.'], ['Porque los empleados de un banco no se parecen a todos los trabajadores en lo que ganan y gastan.'], ['Porque el almuerzo cambia de precio cada día.'], ['Porque solo se debía preguntar a quienes almuerzan en casa.']], pista: 'Pregúntate quiénes podían salir en esa muestra y quiénes nunca.' }, 'Solo entraron empleados de un banco: la muestra está cargada.')],
    cierre: 'La muestra sirve si todos podían salir; de ella se estima un porcentaje, nunca una causa.',
  });
}
;
//#archivo js/explora-icf-ma-frecuencias.js
// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): explicación de cada lección, desde qué
// es una encuesta hasta comparar gráficas de dos grupos (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-frecuencias.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-frecuencias.js,
// que usa las mismas piezas de dibujo (FRX).
const FRX = {
  ABCD: ['A', 'B', 'C', 'D'],
  N: x => String(Math.round(x * 100) / 100).replace('-', '−'),
  clip: x => Math.max(0, Math.min(1, x)),
  fila: (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 92, et: e })),
  caja: (K, x, y, w, h, s, tono = 'fc', cls = 's') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls),
  // Fichas de texto en filas centradas; luz(i): la clase de cada una.
  chips: (K, l, y0, por, w, luz = () => 'fc') => l.map((t, i) => {
    const f = Math.floor(i / por), n = Math.min(por, l.length - f * por), x = 170 + (i % por - (n - 1) / 2) * (w + 4), y = y0 + f * 26;
    return K.r(x - w / 2, y, w, 22, luz(i), 6) + K.t(x, y + 15, t, 's');
  }).join(''),
  // Tabla: filas de textos centrados en las columnas xs; la primera es el encabezado. luz(r, c): casilla encendida.
  tabla: (K, xs, y0, filas, h = 28, luz = () => '') => filas.map((q, r) => (r === 1 ? K.l(10, y0 + h - 19, 330, y0 + h - 19, 'lm') : '') + q.map((t, c) => {
    const cl = luz(r, c);
    return (cl ? K.r(xs[c] - 34, y0 + r * h - 17, 68, 24, cl, 6) : '') + K.t(xs[c], y0 + r * h, t, r ? 's' : 's tm');
  }).join('')).join(''),
  rayas(K, x0, x1, base, u, max, cada) { let h = ''; for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end'); return h; },
  // Barras separadas desde x0, una cada `paso`, con su nombre debajo y, si se quiere, su número arriba.
  barras: (K, vals, { base = 150, u = 4, x0 = 80, paso = 90, w = 50, nombres = [], cls = () => 'fa', num = () => null }) => vals.map((n, i) => {
    const x = x0 + i * paso, a = Math.max(0, n) * u, t = num(i);
    return K.r(x - w / 2, base - a, w, a, cls(i), 0) + (nombres[i] != null ? K.t(x, base + 17, nombres[i], 's') : '') + (t != null ? K.t(x, base - a - 6, t, 's') : '');
  }).join(''),
  // Barras pegadas de un histograma, con los bordes escritos debajo.
  histo: (K, h, { x0 = 48, w = 64, base = 150, u = 10, desde = 0, ancho = 10, cls = () => 'fa', num = () => null, bordes = true }) => h.map((n, i) => {
    const a = Math.max(0, n) * u, t = num(i);
    return K.r(x0 + i * w, base - a, w, a, cls(i), 0) + (t != null ? K.t(x0 + (i + 0.5) * w, base - a - 6, t, 's') : '');
  }).join('') + (bordes ? Array.from({ length: h.length + 1 }, (_, i) => K.l(x0 + i * w, base, x0 + i * w, base + 6, 'lm') + K.t(x0 + i * w, base + 21, desde + i * ancho, 's')).join('') : ''),
  // La barra del 100 %: pedazos seguidos con su color y su rótulo.
  cien(K, y, pc, { x0 = 20, w = 300, h = 30, cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0;
    return pc.map((n, i) => { const x = x0 + a * w / 100, an = n * w / 100; a += n; return K.r(x, y, an, h, cls[i % cls.length], 3) + (an >= 24 && rot(i) !== '' ? K.t(x + an / 2, y + h / 2 + 5, rot(i), 's') : ''); }).join('');
  },
  // Sectores seguidos, en porcentaje, desde arriba y como el reloj.
  torta(K, cx, cy, r, pc, { cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0, h = '';
    pc.forEach((n, i) => { const g = 90 - a * 3.6, m = K.at(cx, cy, r * 0.62, g - n * 1.8); a += n; h += K.sec(cx, cy, r, g - n * 3.6, g, cls[i % cls.length]); if (rot(i) !== '' && n >= 8) h += K.t(m[0], m[1] + 4, rot(i), 's'); });
    return h;
  },
  // Línea que une los datos: X(i), Y(valor).
  linea: (K, vals, X, Y, { cls = 'la gr', num = true, hasta = vals.length } = {}) => {
    const l = vals.slice(0, Math.max(0, Math.round(hasta)));
    return K.pl(l.map((n, i) => [X(i), Y(n)]), cls) + l.map((n, i) => K.c(X(i), Y(n), 3.5, 'fA') + (num ? K.t(X(i), Y(n) - 9, n, 's') : '')).join('');
  },
};
{
  const { ABCD, N, clip, fila, caja, chips, tabla, rayas, barras, histo, cien, torta, linea } = FRX, R = Math.round;

  // =================================================================================================== 1 · variables y frecuencias
  const variable = (v, K) => {
    let h = K.f(v.a, K.c(60, 44, 18, 'fa') + K.t(60, 84, 'Lola', 's') + K.c(170, 44, 18, 'fg') + K.t(170, 84, 'Teo', 's') + K.c(280, 44, 18, 'ff') + K.t(280, 84, 'Nina', 's'));
    h += K.f(v.c, caja(K, 16, 98, 90, 26, 'cafés') + caja(K, 126, 98, 90, 26, 'negros') + caja(K, 234, 98, 90, 26, 'verdes') + K.t(170, 142, 'color de ojos: una cualidad', 's ta'));
    h += K.f(v.n, caja(K, 16, 152, 90, 26, '3 primos', 'fg') + caja(K, 126, 152, 90, 26, '8 primos', 'fg') + caja(K, 234, 152, 90, 26, '0 primos', 'fg') + K.t(170, 196, 'cantidad de primos: un número', 's tg'));
    return h;
  };
  const FRUTAS = ['banano', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'banano', 'uva', 'guayaba', 'banano', 'guayaba', 'banano'];
  const absoluta = (v, K) => {
    const cats = ['banano', 'uva', 'guayaba'], foco = Math.round(v.f);
    let h = chips(K, FRUTAS, 6, 5, 62, i => (foco && FRUTAS[i] === cats[foco - 1] ? 'fg' : 'fc'));
    cats.forEach((c, k) => { const n = FRUTAS.filter(x => x === c).length; h += K.t(70 + k * 100, 134, c, 's tm') + K.r(42 + k * 100, 142, 56, 34, 'fc', 8) + K.f(v[`n${k}`], K.t(70 + k * 100, 166, n, 'b ta')); });
    return h + K.f(v.t, K.t(170, 196, '8 + 3 + 6 = 17 loncheras', 'b to'));
  };
  const relativa = (v, K) => {
    const pc = [44, 26, 30], nom = ['perro', 'gato', 'ninguna'], abs = [22, 13, 15];
    let h = K.t(170, 18, 'mascota en 50 casas', 's tm') + nom.map((n, i) => K.t(72 + i * 98, 42, n, 's') + K.t(72 + i * 98, 64, abs[i], 'b')).join('');
    h += K.f(v.d, nom.map((n, i) => K.t(72 + i * 98, 88, `${abs[i]} ÷ 50`, 's tg') + K.t(72 + i * 98, 108, N(abs[i] / 50), 's tg')).join(''));
    h += K.f(v.b, cien(K, 124, pc, { rot: i => `${pc[i]} %` }));
    return h + K.f(v.s, K.t(170, 180, '44 % + 26 % + 30 % = 100 %', 'to'));
  };
  const goles = (v, K) => {
    const f = [2, 4, 3, 1], ac = [2, 6, 9, 10];
    let h = tabla(K, [60, 130, 190, 250, 308], 20, [['goles', 0, 1, 2, 3], ['partidos', ...f]], 26);
    h += K.l(36, 176, 330, 176, 'lm') + K.t(34, 66, 'acumulado', 's tm', 'start');
    ac.forEach((n, i) => { h += K.f(clip(v.k - i), K.r(106 + i * 60, 176 - n * 9, 48, n * 9, 'fa', 0) + K.t(130 + i * 60, 170 - n * 9, n, 'ta') + K.t(130 + i * 60, 192, `hasta ${i}`, 's tm')); });
    return h + K.f(v.s, K.t(60, 120, 'cada escalón', 's tg') + K.t(60, 138, 'suma el suyo', 's tg'));
  };

  xpLec('icf-ma-frecuencias-1', [
    ['Qué es una variable',
      xpMira('dibujo', 'Una **variable** es lo que se pregunta o se mide a cada persona y puede **cambiar** de una a otra.', { dib: variable, v: { a: 0, c: 0, n: 0 }, alto: 204 }, [
        ['Tenemos tres personas y a cada una le hacemos la misma pregunta.', { a: 1 }],
        ['El color de ojos cambia de una a otra: es una variable.', { c: 1 }],
        ['Su respuesta describe una cualidad: se llama variable cualitativa.', {}],
        ['La cantidad de primos también cambia, pero su respuesta es un número.', { n: 1 }],
        ['Cuando la respuesta es una cantidad, la variable es cuantitativa.', { c: 0.35 }],
      ], 'Cualitativa: la respuesta es una cualidad. Cuantitativa: la respuesta es una cantidad.'),
      xpHaz('fichas', 'Reparte cada variable según el tipo de respuesta que da.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'cualitativa' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'cuantitativa' }],
        fichas: ['color de pelo', 'hermanos', 'masa', 'deporte'], meta: [['color de pelo', 'deporte'], ['hermanos', 'masa']], alto: 112, pista: 'Pregúntate si la respuesta es una palabra que describe o un número que dice cuánto.' },
        'El color y el deporte son cualidades; los hermanos y la masa son cantidades.')],
    ['Contar: frecuencia absoluta',
      xpMira('dibujo', 'La **frecuencia absoluta** de una respuesta es **cuántas veces** aparece. Contemos las frutas de 17 loncheras.', { dib: absoluta, v: { f: 0, n0: 0, n1: 0, n2: 0, t: 0 }, alto: 204 }, [
        ['Cada ficha es la respuesta de una lonchera. Así sueltas cuesta verlas.', {}],
        ['Primero cuento solo los bananos: son 8.', { f: 1, n0: 1 }],
        ['Después solo las uvas: aparecen 3 veces.', { f: 2, n1: 1 }],
        ['Por último las guayabas: son 6.', { f: 3, n2: 1 }],
        ['Las tres frecuencias suman 17, el total de loncheras.', { f: 0, t: 1 }, '$8 + 3 + 6 = 17$'],
      ], 'Frecuencia absoluta: cuántas veces sale cada respuesta. Todas juntas suman el total.'),
      xpHaz('fichas', 'El clima de 7 días: sol, nube, sol, lluvia, sol, lluvia, sol. Pon cada frecuencia.', { slots: fila('sol', 'lluvia', 'nube'), fichas: ['4', '2', '1', '3', '7'], meta: ['4', '2', '1'], alto: 96, pista: 'Cuenta una palabra a la vez. Las tres cantidades deben sumar 7.' },
        'Sol 4, lluvia 2 y nube 1: suman 7 días.')],
    ['La parte del total: frecuencia relativa',
      xpMira('dibujo', 'La **frecuencia relativa** dice qué **parte del total** es cada respuesta: su cantidad dividida entre el total.', { dib: relativa, v: { d: 0, b: 0, s: 0 }, alto: 192 }, [
        ['En 50 casas: 22 tienen perro, 13 gato y 15 ninguna mascota.', {}],
        ['Divido cada cantidad entre 50, que es el total de casas.', { d: 1 }, '$22 \\div 50 = 0.44$'],
        ['0.44 es 44 de cada 100: se escribe 44 %.', { b: 1 }, '$0.44 = 44\\,\\%$'],
        ['Los pedazos llenan toda la barra, sin sobrar ni faltar.', { s: 1 }, '$44 + 26 + 30 = 100$'],
        ['Así se comparan partes aunque cambie la cantidad de casas.', { d: 0.4 }],
      ], 'Relativa = absoluta ÷ total. Juntas, las relativas suman 1, o sea 100 %.'),
      xpHaz('fichas', 'De 20 sillas de un bus, 17 van ocupadas. Pon esa frecuencia relativa de dos formas.', { slots: fila('decimal', 'porcentaje'), fichas: ['0.85', '85 %', '0.17', '17 %', '8.5'], meta: ['0.85', '85 %'], alto: 96, pista: 'Divide las ocupadas entre el total de sillas; luego piensa cuántas serían de cada 100.' },
        '$17 \\div 20 = 0.85$, que es el 85 %.')],
    ['Sumar hacia adelante: frecuencia acumulada',
      xpMira('dibujo', 'Cuando las respuestas tienen **orden**, la **frecuencia acumulada** suma todo lo que va hasta un valor.', { dib: goles, v: { k: 0, s: 0 }, alto: 200 }, [
        ['En 10 partidos se anotó cuántos goles marcó un equipo.', {}],
        ['Hasta 0 goles hay 2 partidos: es el primer acumulado.', { k: 1 }, '$2$'],
        ['Hasta 1 gol: los 2 anteriores y 4 más. Van 6.', { k: 2 }, '$2 + 4 = 6$'],
        ['Hasta 2 goles se suman otros 3, y hasta 3 se suma el último.', { k: 4 }, '$6 + 3 = 9, \\; 9 + 1 = 10$'],
        ['El último acumulado siempre es el total de datos.', { s: 1 }],
      ], 'Acumulada: la frecuencia de un valor más las de todos los anteriores.'),
      xpHaz('casillas', 'Faltas a clase: 0 faltas, 5 personas; 1 falta, 3; 2 faltas, 4. Acumula.', { filas: [{ tex: '$\\text{hasta 0 faltas}$', r: '5' }, { tex: '$\\text{hasta 1 falta}$', r: '8' }, { tex: '$\\text{hasta 2 faltas}$', r: '12' }], fichas: ['5', '8', '12', '3', '4', '9'], pista: 'Cada fila suma la suya a todo lo que ya llevabas.' },
        '$5$, luego $5 + 3 = 8$ y $8 + 4 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En 40 casas hay: ninguna bicicleta en 18, una en 14 y dos en 8. Completa.', { filas: [{ tex: '$\\text{hasta una bicicleta}$', r: '32' }, { tex: '$\\text{relativa de «dos»}$', r: '20 %' }, { tex: '$\\text{más de ninguna}$', r: '22' }], fichas: ['32', '20 %', '22', '14', '8 %', '40'], pista: 'Para la primera suma dos filas; para la segunda divide entre 40.' },
        '$18 + 14 = 32$; $8 \\div 40 = 20\\,\\%$; y $40 - 18 = 22$.')],
  ], 'Cuenta para la absoluta, divide entre el total para la relativa y ve sumando para la acumulada.');

  const encuesta = (v, K) => {
    let h = K.f(v.p, caja(K, 70, 6, 200, 28, '¿a qué hora cenas?', 'fa'));
    const R = ['7', '8', '7', '6', '8', '7', '9', '7'];
    for (let i = 0; i < 8; i++) h += K.f(clip(v.g - i), K.c(30 + i * 40, 62, 13, 'fc') + K.t(30 + i * 40, 67, 'ABCDEFGH'[i], 's'));
    for (let i = 0; i < 8; i++) h += K.f(clip(v.r - i), K.r(15 + i * 40, 90, 30, 28, 'fg', 6) + K.t(30 + i * 40, 109, R[i], 's'));
    h += K.f(v.d, K.t(170, 142, 'cada respuesta es un dato', 'tg'));
    h += K.f(v.n, K.t(170, 164, '8 personas: 8 datos', 'ta'));
    return h + K.f(v.t, K.t(170, 188, 'la tabla los ordenará', 's tm'));
  };
  const falta = (v, K) => {
    let h = tabla(K, [60, 170, 275], 22, [['equipo', 'cuántos', 'relativa'], ['rojo', v.a > 0.5 ? '18' : '?', '0.3'], ['azul', '15', v.b > 0.5 ? '0.25' : '?'], ['verde', v.c > 0.5 ? '27' : '?', v.d > 0.5 ? '0.45' : '?'], ['total', '60', '1']], 28,
      (r, c) => (r === 1 && c === 1 && v.a > 0.5 ? 'fg' : r === 2 && c === 2 && v.b > 0.5 ? 'fg' : r === 3 && ((c === 1 && v.c > 0.5) || (c === 2 && v.d > 0.5)) ? 'fo' : ''));
    return h + K.t(170, 176, v.a > 0.5 && v.b < 0.5 ? '0.3 · 60 = 18' : v.b > 0.5 && v.c < 0.5 ? '15 ÷ 60 = 0.25' : v.c > 0.5 && v.d < 0.5 ? '60 − 18 − 15 = 27' : v.d > 0.5 ? '27 ÷ 60 = 0.45' : 'faltan cuatro casillas', 'ta');
  };

  xpAmplia('icf-ma-frecuencias-1', {
    conecta: 'icf-ma-datos-3',
    desde: [
      ['Desde cero: preguntar y anotar',
        xpMira('dibujo', 'Para saber algo de un grupo se hace una **encuesta**: la misma pregunta a varias personas.', { dib: encuesta, v: { p: 0, g: 0, r: 0, d: 0, n: 0, t: 0 }, alto: 200 }, [
          ['Antes viste muestras. Ahora aprenderás a ordenar lo que responden.', { p: 1 }],
          ['La pregunta se hace igual a cada persona del grupo.', { g: 8 }],
          ['Cada respuesta que se anota se llama dato.', { r: 8, d: 1 }],
          ['Aquí preguntamos a 8 personas, así que tenemos 8 datos.', { n: 1 }],
          ['Sueltos no dicen mucho: hay que contarlos y ordenarlos.', { t: 1 }],
        ], 'Encuesta: la misma pregunta a varias personas. Cada respuesta anotada es un dato.'),
        xpHaz('casillas', 'Respuestas anotadas: pizza, sopa, sopa, arroz, sopa, pizza, sopa. Completa.', { filas: [{ tex: '$\\text{datos anotados}$', r: '7' }, { tex: '$\\text{comidas distintas}$', r: '3' }, { tex: '$\\text{veces que sale sopa}$', r: '4' }], fichas: ['7', '3', '4', '2', '1', '8'], pista: 'Cada palabra de la lista es un dato; las que se repiten cuentan una sola vez como comida.' },
          'Hay 7 datos, 3 comidas distintas y la sopa aparece 4 veces.')],
    ],
    despues: [
      ['Más difícil: completar lo que falta',
        xpMira('dibujo', 'En una tabla, **absoluta, relativa y total** se ayudan: con dos de ellas se halla la tercera.', { dib: falta, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 190 }, [
          ['En un torneo hay 60 jugadores de tres equipos y faltan datos.', {}],
          ['Rojo es 0.3 del total: multiplico 0.3 por 60.', { a: 1 }, '$0.3 \\cdot 60 = 18$'],
          ['De azul sé la cantidad: la divido entre el total.', { b: 1 }, '$15 \\div 60 = 0.25$'],
          ['Verde es lo que falta para completar los 60.', { c: 1 }, '$60 - 18 - 15 = 27$'],
          ['Y su relativa sale dividiendo otra vez entre 60.', { d: 1 }, '$27 \\div 60 = 0.45$'],
        ], 'Cantidad = relativa · total. Relativa = cantidad ÷ total. Y las cantidades suman el total.'),
        xpHaz('casillas', 'Son 40 boletas de tres colores. Completa.', { filas: [{ tex: '$\\text{amarillas: relativa 0.35}$', r: '14' }, { tex: '$\\text{18 blancas: relativa}$', r: '0.45' }, { tex: '$\\text{las demás, grises}$', r: '8' }], fichas: ['14', '0.45', '8', '35', '0.18', '22'], pista: 'Multiplica la relativa por 40, divide la cantidad entre 40 y resta del total.' },
          '$0.35 \\cdot 40 = 14$, $18 \\div 40 = 0.45$ y $40 - 14 - 18 = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un grupo de 50 personas, 16 prefieren el cine. ¿Cuál es la frecuencia relativa de «cine»?', { letras: ABCD, paras: [['16'], ['0.32'], ['0.16'], ['32']] }, [
        ['Piden la parte del total: 16 de 50 personas.', {}, '$16 \\div 50$'],
        ['La A es la frecuencia absoluta: solo cuenta.', { luz: [0], nota: { 0: 'absoluta' } }],
        ['La C trata el 16 como si fuera de cada cien.', { luz: [2], nota: { 2: 'sin dividir' } }],
        ['La D olvida la coma: una parte no pasa de 1.', { luz: [3], nota: { 3: 'es 32 %' } }],
        ['16 entre 50 da 0.32. La correcta es la B.', { luz: [1], nota: { 1: 'correcta' } }, '$16 \\div 50 = 0.32$'],
      ], 'Lee si piden cantidad, parte del total o suma hasta un valor.'),
      xpHaz('hoja', 'Edades de un equipo: 6 tienen 15 años, 10 tienen 16 y 4 tienen 17. ¿Qué porcentaje tiene 16 años o menos?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['50 %'], ['80 %'], ['16 %'], ['20 %']], pista: '«16 o menos» junta dos edades. Después compara con todo el equipo.' }, '$6 + 10 = 16$ de $20$: el 80 %.')],
    cierre: 'Variable, dato, frecuencia absoluta, relativa y acumulada: con esas cinco palabras se arma cualquier tabla.',
  });

  // =================================================================================================== 2 · histogramas y líneas
  const intervalos = (v, K) => {
    const X = n => 30 + (n - 150) * 1.4, y = 96;
    let h = K.l(20, y, 320, y, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(150 + i * 50), y - 6, X(150 + i * 50), y + 6, 'lm') + K.t(X(150 + i * 50), y + 24, 150 + i * 50, 's');
    h += [182, 215, 247, 228, 306, 262].map(n => K.f(v.d, K.c(X(n), y - 12, 4, 'fG'))).join('');
    for (let i = 0; i < 4; i++) h += K.f(clip(v.t - i), K.r(X(150 + i * 50) + 2, 56, 66, 16, i === 1 ? 'fg' : 'fa', 4));
    h += K.f(v.u, K.t(X(225), 42, '[200, 250)', 'tg'));
    h += K.f(v.a, K.c(X(200), y, 6, 'fo') + K.t(X(200), 150, '200 entra', 's to'));
    h += K.f(v.b, K.c(X(250), y, 6, 'fF') + K.t(X(250), 172, '250 no entra', 's tf'));
    return h + K.t(170, 20, 'masa de aguacates, en gramos', 's tm');
  };
  const aguacates = (v, K) => {
    const alt = [4, 9, 5, 2];
    let h = rayas(K, 40, 310, 160, 12, 10, 2) + histo(K, alt.map((n, i) => n * clip(v.k - i)), { x0: 48, w: 62, base: 160, u: 12, desde: 150, ancho: 50, cls: i => (Math.round(v.f) === i + 1 ? 'fg' : 'fa') });
    h += K.t(179, 198, 'gramos', 's tm') + K.f(v.n, K.t(200, 20, 'altura: cuántos aguacates', 's ta'));
    return h + K.f(v.p, K.t(200, 40, 'barras pegadas', 's tg'));
  };
  const EDADES = [9, 11, 12, 14, 15, 15, 16, 18, 21, 23, 24, 29];
  const anchos = (v, K) => {
    const diez = v.w > 0.5, w = diez ? 10 : 5, desde = diez ? 0 : 5, n = diez ? 3 : 5;
    const alt = Array.from({ length: n }, (_, i) => EDADES.filter(d => d >= desde + i * w && d < desde + (i + 1) * w).length);
    return chips(K, EDADES.map(String), 4, 12, 22) + K.f(v.b, rayas(K, 40, 312, 164, 14, 7, 1) + histo(K, alt, { x0: 46, w: 260 / n, base: 164, u: 14, desde, ancho: w, num: i => alt[i] })) +
      K.t(170, 205, diez ? 'ancho 10: pocas barras, altas' : v.b > 0.5 ? 'ancho 5: más barras, bajas' : 'edades de una clase de danza', 's ta');
  };
  const salon = (v, K) => {
    const T = [18, 21, 24, 27, 25, 22], X = i => 52 + i * 52, Y = n => 168 - (n - 15) * 10;
    let h = K.t(170, 14, 'temperatura del salón (°C)', 's tm') + K.l(30, 168, 330, 168, 'lm') + T.map((_, i) => K.t(X(i), 186, `${8 + 2 * i} h`, 's tm')).join('');
    h += linea(K, T, X, Y, { hasta: v.k, num: true });
    h += K.f(v.s, K.l(X(0), 192, X(3), 192, 'lo gr') + K.t(130, 207, 'sube', 's to'));
    return h + K.f(v.b, K.l(X(3), 192, X(5), 192, 'lf gr') + K.t(260, 207, 'baja', 's tf'));
  };

  xpLec('icf-ma-frecuencias-2', [
    ['Intervalos: agrupar medidas',
      xpMira('dibujo', 'Un **intervalo** es un tramo de números. Sirve para agrupar medidas que casi nunca se repiten.', { dib: intervalos, v: { d: 0, t: 0, u: 0, a: 0, b: 0 }, alto: 184 }, [
        ['Se midió la masa de varios aguacates y casi todas salen distintas.', { d: 1 }],
        ['Partimos la recta en tramos iguales, de 50 gramos cada uno.', { t: 4 }],
        ['El tramo de 200 a menos de 250 se escribe con dos signos distintos.', { u: 1 }, '$[200, 250)$'],
        ['El corchete dice que el 200 sí pertenece a ese tramo.', { a: 1 }],
        ['El paréntesis dice que el 250 no: ese abre el tramo siguiente.', { b: 1 }],
      ], '[200, 250) incluye el 200 y llega hasta antes del 250. Así cada dato cae en un solo tramo.'),
      xpHaz('casillas', '¿En cuál intervalo se anota cada masa?', { filas: [{ tex: '$275$', r: '[250, 300)' }, { tex: '$199$', r: '[150, 200)' }, { tex: '$300$', r: '[300, 350)' }], fichas: ['[150, 200)', '[250, 300)', '[300, 350)', '[200, 250)'], pista: 'Si el número es un borde, pertenece al intervalo donde aparece junto al corchete.' },
        '275 va en [250, 300), 199 cabe en [150, 200) y 300 abre [300, 350).')],
    ['El histograma',
      xpMira('dibujo', 'Un **histograma** dibuja una barra por intervalo. Con tramos iguales, la **altura** dice cuántos datos cayeron ahí.', { dib: aguacates, v: { k: 0, f: 0, n: 0, p: 0 }, alto: 206 }, [
        ['Contamos 20 aguacates por intervalo. El primero reúne 4.', { k: 1 }, '$4$'],
        ['El segundo intervalo es el más lleno, con 9.', { k: 2, f: 2 }, '$9$'],
        ['Los otros dos tienen 5 y 2 aguacates.', { k: 4, f: 0 }, '$5, \\; 2$'],
        ['La altura de cada barra se lee en el eje de la izquierda.', { n: 1 }, '$4 + 9 + 5 + 2 = 20$'],
        ['Van pegadas porque donde termina un tramo empieza el otro.', { p: 1 }],
      ], 'Histograma: intervalos seguidos, barras pegadas y la altura dice la frecuencia.'),
      xpHaz('dibujo', 'En [0, 3) hay 5 datos, en [3, 6) hay 8 y en [6, 9) hay 3. Sube las barras.', { dib: (v, K) => rayas(K, 40, 310, 160, 14, 9, 1) + histo(K, [v.a, v.b, v.c], { x0: 48, w: 86, base: 160, u: 14, ancho: 3 }), v: { a: 1, b: 1, c: 1 }, metas: { a: 5, b: 8, c: 3 }, alto: 200,
        manijas: ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 9, paso: 1, r: 11, en: v => [91 + i * 86, 160 - v[k] * 14], de: (x, y) => (160 - y) / 14 })), pista: 'Cada barra sube hasta la raya con el número de datos de su intervalo.' },
        'Las tres barras miden 5, 8 y 3.')],
    ['Cambiar el ancho',
      xpMira('dibujo', 'El **ancho** de un intervalo es su final menos su comienzo. Al cambiarlo cambia la **forma**.', { dib: anchos, v: { b: 0, w: 0 }, alto: 212 }, [
        ['Estas son las edades de 12 personas de una clase de danza.', {}],
        ['Con intervalos de 5 años salen cinco barras.', { b: 1 }, '$10 - 5 = 5$'],
        ['La barra más alta es la de 15 a menos de 20.', {}],
        ['Con ancho 10 quedan tres barras, y la del centro crece.', { w: 1 }],
        ['Son las mismas 12 personas: solo cambió cómo se agruparon.', { b: 0.99 }],
      ], 'Más ancho: menos barras y, por lo general, más llenas. Los datos y su total no cambian.'),
      xpHaz('casillas', 'Con los datos 2, 4, 11, 13, 14, 19, 27 y 28, cuenta cuántos caen en cada tramo.', { filas: [{ tex: '$[0, 10)$', r: '2' }, { tex: '$[10, 20)$', r: '4' }, { tex: '$[0, 20)$', r: '6' }], fichas: ['2', '4', '6', '3', '8', '5'], pista: 'El último tramo junta los dos primeros.' },
        'Hay 2 datos, luego 4, y juntos son 6.')],
    ['La gráfica de líneas',
      xpMira('dibujo', 'Una **gráfica de líneas** muestra cómo **cambia** una cantidad con el paso del tiempo.', { dib: salon, v: { k: 0, s: 0, b: 0 }, alto: 214 }, [
        ['Cada punto es una medida: a las 8 el salón marca 18 grados.', { k: 1 }],
        ['Cada dos horas se anota otra y se unen en orden.', { k: 4 }],
        ['Mientras la línea va hacia arriba, la temperatura sube.', { s: 1 }],
        ['Después de las 14 horas la línea desciende.', { k: 6, b: 1 }],
        ['La raya entre dos puntos orienta: ahí no se midió.', { s: 0.35, b: 0.35 }],
      ], 'Hacia la derecha pasa el tiempo; si la línea sube, la cantidad crece; si baja, disminuye.'),
      xpHaz('casillas', 'Una cantidad vale 12, 15, 15 y 11 en cuatro días. Di qué hace en cada paso.', { filas: [{ tex: '$\\text{del día 1 al 2}$', r: 'sube' }, { tex: '$\\text{del día 2 al 3}$', r: 'igual' }, { tex: '$\\text{del día 3 al 4}$', r: 'baja' }], fichas: ['sube', 'igual', 'baja', 'salta'], pista: 'Compara el número del comienzo de cada paso con el del final.' },
        'De 12 a 15 sube, de 15 a 15 se mantiene y de 15 a 11 baja.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un histograma muestra 7 encomiendas en [0, 4) kg, 11 en [4, 8) y 2 en [8, 12). Completa.', { filas: [{ tex: '$\\text{encomiendas en total}$', r: '20' }, { tex: '$\\text{de menos de 8 kg}$', r: '18' }, { tex: '$\\text{ancho de cada tramo}$', r: '4' }], fichas: ['20', '18', '4', '12', '8', '13'], pista: 'Suma alturas para contar. El ancho es la resta de dos bordes vecinos.' },
        '$7 + 11 + 2 = 20$, $7 + 11 = 18$ y $4 - 0 = 4$.')],
  ], 'Intervalos sin huecos ni repeticiones, barras pegadas para contar y líneas para seguir un cambio.');

  const medir = (v, K) => {
    let h = chips(K, ['182', '215', '247', '228', '306', '262'], 8, 6, 48);
    h += K.f(v.r, K.t(170, 54, 'seis medidas, ninguna repetida', 'ta'));
    const ord = ['182', '215', '228', '247', '262', '306'];
    h += K.f(v.o, chips(K, ord, 68, 6, 48, () => 'fa') + K.t(170, 108, 'ordenadas de menor a mayor', 's tm'));
    h += K.f(v.g, K.r(18, 124, 100, 34, 'fg', 8) + K.t(68, 146, '1 liviano', 's') + K.r(122, 124, 112, 34, 'fa', 8) + K.t(178, 146, '3 medianos', 's') + K.r(238, 124, 84, 34, 'ff', 8) + K.t(280, 146, '2 grandes', 's'));
    return h + K.f(v.t, K.t(170, 184, 'agrupar: contar por tramos', 'tg'));
  };
  const calla = (v, K) => {
    let h = rayas(K, 40, 300, 140, 14, 8, 2) + histo(K, [4, 6], { x0: 70, w: 100, base: 140, u: 14, num: i => [4, 6][i], cls: i => (v.s > 0.5 ? 'fo' : i === 1 && v.q > 0.5 ? 'ff' : 'fa') });
    h += K.f(v.s, K.t(170, 22, 'menos de 20: 4 + 6 = 10', 'to'));
    h += K.f(v.q, K.t(170, 186, '¿cuántos valen 15? no se sabe', 's tf'));
    return h + K.f(v.m, K.l(120, 140, 220, 140, 'lg gr') + K.t(170, 205, '¿de 5 a 15? tampoco', 's tg'));
  };

  xpAmplia('icf-ma-frecuencias-2', {
    conecta: 'icf-ma-frecuencias-1',
    desde: [
      ['Desde cero: medir y agrupar',
        xpMira('dibujo', 'Contaste respuestas repetidas. Al **medir**, casi todos los datos salen distintos.', { dib: medir, v: { r: 0, o: 0, g: 0, t: 0 }, alto: 196 }, [
          ['Pesamos seis aguacates en una balanza, en gramos.', {}],
          ['Ninguna medida se repite: contar cada una no ayuda.', { r: 1 }],
          ['Primero conviene ordenarlas de la menor a la mayor.', { o: 1 }],
          ['Luego se forman grupos de medidas parecidas.', { g: 1 }],
          ['Contar cuántas quedan en cada grupo sí muestra algo.', { t: 1 }],
        ], 'Cuando los datos son medidas variadas, se ordenan y se cuentan por grupos.'),
        xpHaz('casillas', 'Ordena en tu cabeza 41, 18, 33, 27 y 12, y completa.', { filas: [{ tex: '$\\text{el menor}$', r: '12' }, { tex: '$\\text{el mayor}$', r: '41' }, { tex: '$\\text{cuántos pasan de 20}$', r: '3' }], fichas: ['12', '41', '3', '18', '2', '33'], pista: 'Recorre la lista buscando primero el número más pequeño.' },
          'El menor es 12, el mayor 41, y pasan de 20 tres datos: 27, 33 y 41.')],
    ],
    despues: [
      ['Más difícil: lo que el histograma calla',
        xpMira('dibujo', 'Un histograma dice **cuántos** datos hay en cada tramo, pero no **cuánto vale** cada uno.', { dib: calla, v: { s: 0, q: 0, m: 0 }, alto: 214 }, [
          ['Hay 4 datos de 0 a menos de 10, y 6 de 10 a menos de 20.', {}],
          ['Sí se puede saber cuántos son menores que 20.', { s: 1 }, '$4 + 6 = 10$'],
          ['No se sabe cuántos valen exactamente 15.', { s: 0, q: 1 }],
          ['Tampoco cuántos hay de 5 a 15: esos números parten las barras.', { q: 0.4, m: 1 }],
          ['Solo se responde con certeza cuando se cortan en los bordes.', { s: 1 }],
        ], 'Con un histograma se suman tramos completos. Lo que pasa dentro de un tramo no se ve.'),
        xpHaz('fichas', 'Un histograma usa los tramos [0, 5) y [5, 10). Reparte las preguntas.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'se puede saber' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'no se sabe' }],
          fichas: ['menos de 5', 'justo 7', 'en total', 'más de 8'], meta: [['menos de 5', 'en total'], ['justo 7', 'más de 8']], alto: 112, pista: 'Mira si la pregunta usa un borde de los tramos o un número de la mitad.' },
          'Se sabe lo que usa tramos completos; el 7 y el 8 quedan dentro de un tramo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un histograma de edades muestra 9 personas en [10, 20), 15 en [20, 30) y 6 en [30, 40). ¿Cuántas tienen 20 o más?', { letras: ABCD, paras: [['15'], ['24'], ['21'], ['9']] }, [
        ['«20 o más» toma los tramos que empiezan en 20 o después.', {}],
        ['La A mira solo un tramo y olvida el último.', { luz: [0], nota: { 0: 'a medias' } }],
        ['La B suma los dos primeros tramos.', { luz: [1], nota: { 1: '9 + 15' } }],
        ['La D cuenta a quienes tienen menos de 20.', { luz: [3], nota: { 3: 'al revés' } }],
        ['15 más 6 son 21. La correcta es la C.', { luz: [2], nota: { 2: 'correcta' } }, '$15 + 6 = 21$'],
      ], 'Decide qué tramos cumplen la frase antes de sumar.'),
      xpHaz('hoja', 'Tiempos de carrera: 8 personas en [30, 40) min, 12 en [40, 50) y 5 en [50, 60). Toca cuántas tardan menos de 50.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['12'], ['17'], ['20'], ['25']], pista: 'Junta todos los tramos que terminan en 50 o antes.' }, '$8 + 12 = 20$ personas.')],
    cierre: 'Corchete incluye, paréntesis no; el histograma cuenta por tramos y la línea muestra el cambio.',
  });

  // =================================================================================================== 3 · escoger y comparar gráficas
  const preguntas = (v, K) => {
    const q = Math.round(v.q);
    let h = '';
    if (q === 1) h = K.t(170, 20, '¿cómo creció la planta?', 'ta') + K.l(60, 160, 290, 160, 'lm') + linea(K, [4, 7, 12, 18, 21], i => 80 + i * 48, n => 160 - n * 5.4, {}) + K.t(170, 190, 'líneas: sigue un cambio', 'tg');
    if (q === 2) h = K.t(170, 20, '¿qué ruta lleva más gente?', 'ta') + K.l(50, 160, 300, 160, 'lm') + barras(K, [40, 65, 30], { base: 160, u: 1.8, nombres: ['ruta 1', 'ruta 2', 'ruta 3'], num: i => [40, 65, 30][i] }) + K.t(170, 197, 'barras: compara cantidades', 'tg');
    if (q === 3) h = K.t(170, 20, '¿qué parte del gasto va al aseo?', 'ta') + torta(K, 170, 96, 64, [20, 55, 25], { cls: ['fg', 'fa', 'ff'], rot: i => ['aseo', 'comida', 'otros'][i] }) + K.t(170, 190, 'circular: partes de un total', 'tg');
    if (q === 4) h = K.t(170, 20, '¿cómo se reparten los tiempos?', 'ta') + histo(K, [3, 8, 6, 2], { x0: 60, w: 55, base: 150, u: 13, desde: 20, ancho: 5 }) + K.t(170, 197, 'histograma: medidas por tramos', 'tg');
    return h || K.t(170, 100, 'primero, la pregunta', 'b ta') + K.r(70, 120, 200, 4, 'fa', 2);
  };
  const veredas = (v, K) => {
    let h = K.t(90, 20, 'vereda Alta', 's ta') + K.t(250, 20, 'vereda Baja', 's tg') + K.t(90, 40, '12 de 40 con huerta', 's') + K.t(250, 40, '9 de 15 con huerta', 's');
    h += K.l(30, 164, 310, 164, 'lm');
    const pc = v.p > 0.5;
    h += barras(K, [12 + 18 * clip(v.p), 9 + 51 * clip(v.p)], { base: 164, u: 1.6, x0: 90, paso: 160, w: 60, cls: i => (i ? 'fg' : 'fa'), num: i => (v.b > 0.5 ? (pc ? [`${12 + R(18 * v.p)} %`, `${9 + R(51 * v.p)} %`][i] : [12, 9][i]) : null) });
    return h + K.t(170, 186, pc ? 'en porcentaje: gana la Baja' : v.b > 0.5 ? 'en familias: gana la Alta' : 'dos veredas, distinto tamaño', 's ta');
  };
  const justo = (v, K) => {
    const mal = v.m > 0.5, et = mal ? [0, 50, 100, 200, 250] : [0, 50, 100, 150, 200];
    let h = K.l(80, 20, 80, 160);
    for (let k = 0; k < 5; k++) { const y = 160 - k * 34; h += K.l(76, y, 300, y, k ? 'ls' : 'lm') + K.f(v.e, K.t(60, y + 4, et[k], mal && k === 3 ? 'tf' : '')); }
    h += K.f(v.b, K.r(130, 160 - 68, 46, 68, 'fa', 0) + K.r(220, 160 - (mal ? 102 : 136), 46, mal ? 102 : 136, 'fg', 0) + K.t(153, 178, '100', 's') + K.t(243, 178, '200', 's'));
    return h + K.t(180, 198, mal ? 'un salto es más grande: engaña' : v.b > 0.5 ? 'doble dato, doble altura' : 'de raya a raya, siempre igual', mal ? 's tf' : 's ta');
  };
  const tiendas = (v, K) => {
    let h = K.t(20, 20, 'tienda 1: 40 ventas', 's', 'start') + K.f(v.a, cien(K, 28, [50, 30, 20], { rot: i => `${[50, 30, 20][i]} %` }));
    h += K.t(20, 90, 'tienda 2: 80 ventas', 's', 'start') + K.f(v.b, cien(K, 98, [20, 30, 50], { rot: i => `${[20, 30, 50][i]} %` }));
    h += K.f(v.l, ['efectivo', 'tarjeta', 'celular'].map((t, i) => K.r(30 + i * 104, 142, 12, 12, ['fa', 'fg', 'ff'][i], 3) + K.t(48 + i * 104, 152, t, 's', 'start')).join(''));
    return h + K.f(v.r, K.t(170, 182, 'celular: la mitad en la tienda 2', 's tf'));
  };

  xpLec('icf-ma-frecuencias-3', [
    ['Una pregunta, una gráfica',
      xpMira('dibujo', 'Antes de dibujar, mira **qué pregunta** se quiere responder. Cada gráfica sirve para algo.', { dib: preguntas, v: { q: 0 }, alto: 204 }, [
        ['No hay una gráfica mejor para todo: depende de la pregunta.', {}],
        ['Para ver cómo cambia algo en el tiempo, van las líneas.', { q: 1 }],
        ['Para comparar cantidades de varias categorías, las barras.', { q: 2 }],
        ['Para ver las partes de un total, la gráfica circular.', { q: 3 }],
        ['Para ver cómo se reparten medidas en tramos, el histograma.', { q: 4 }],
      ], 'Cambio: líneas. Comparación: barras. Partes de un todo: circular. Medidas por tramos: histograma.'),
      xpHaz('fichas', 'Pon la gráfica que responde mejor a cada pregunta.', { slots: [{ x: 90, y: 46, w: 120, et: 'bebé, mes a mes' }, { x: 250, y: 46, w: 120, et: 'estatura de 6 jugadores' }],
        fichas: ['líneas', 'barras', 'circular'], meta: ['líneas', 'barras'], alto: 96, pista: 'Una pregunta sigue un cambio y la otra compara cantidades.' },
        'El crecimiento va en líneas y la comparación de jugadores en barras.')],
    ['Grupos de distinto tamaño',
      xpMira('dibujo', 'Si dos grupos **no miden lo mismo**, las cantidades solas pueden confundir.', { dib: veredas, v: { b: 0, p: 0 }, alto: 194 }, [
        ['Comparamos cuántas familias tienen huerta en dos veredas.', {}],
        ['Contando familias, la Alta tiene más: 12 contra 9.', { b: 1 }],
        ['Pero en la Alta viven 40 familias y en la Baja solo 15.', {}],
        ['En porcentaje, la Alta llega a 30 % y la Baja a 60 %.', { p: 1 }, '$12 \\div 40 = 30\\,\\%, \\; 9 \\div 15 = 60\\,\\%$'],
        ['La parte con huerta es el doble en la vereda pequeña.', { b: 0.99 }],
      ], 'Para comparar la parte de cada grupo, divide cada cantidad entre su propio total.'),
      xpHaz('fichas', 'El equipo rojo ganó 7 de 10 juegos y el azul, 12 de 30. Pon cada porcentaje.', { slots: fila('rojo', 'azul'), fichas: ['70 %', '40 %', '7 %', '12 %', '58 %'], meta: ['70 %', '40 %'], alto: 96, pista: 'Cada equipo se divide entre los juegos que él mismo jugó.' },
        '$7 \\div 10 = 70\\,\\%$ y $12 \\div 30 = 40\\,\\%$.')],
    ['El eje debe ser justo',
      xpMira('dibujo', 'En el **eje**, de una raya a la siguiente se debe avanzar **siempre lo mismo**.', { dib: justo, v: { e: 0, b: 0, m: 0 }, alto: 206 }, [
        ['Las rayas están separadas por la misma distancia.', {}],
        ['Entonces sus números deben crecer con saltos iguales.', { e: 1 }, '$0, 50, 100, 150, 200$'],
        ['Así, un dato el doble de grande tiene una barra el doble de alta.', { b: 1 }],
        ['Si un salto vale más que los otros, las alturas engañan.', { m: 1 }, '$100 \\to 200$'],
        ['Con barras, además, el eje arranca en cero.', { m: 0 }],
      ], 'Rayas igual de separadas, saltos iguales; y en barras, el cero en la base.'),
      xpHaz('casillas', 'El eje dice 0, ?, 40, ? y 80, con rayas igual de separadas.', { filas: [{ tex: '$\\text{primer hueco}$', r: '20' }, { tex: '$\\text{segundo hueco}$', r: '60' }], fichas: ['20', '60', '10', '50', '30'], pista: 'De 0 a 40 hay dos saltos iguales.' },
        'Cada salto vale 20: 0, 20, 40, 60, 80.')],
    ['Barras apiladas',
      xpMira('dibujo', 'Una **barra del 100 %** por grupo apila sus partes y deja **comparar** grupos distintos.', { dib: tiendas, v: { a: 0, b: 0, l: 0, r: 0 }, alto: 192 }, [
        ['Dos tiendas anotaron cómo les pagan sus clientes.', {}],
        ['La primera barra reparte sus 40 ventas en tres pedazos.', { a: 1, l: 1 }],
        ['La segunda hace lo mismo con sus 80 ventas.', { b: 1 }],
        ['Las barras miden igual porque cada una es el 100 %.', {}],
        ['Se ve enseguida dónde pesa más el pago con celular.', { r: 1 }],
      ], 'En barras apiladas al 100 % se comparan partes; las cantidades se hallan con el total de cada grupo.'),
      xpHaz('dibujo', 'En una tienda, 30 % paga en efectivo y el resto con tarjeta. Mueve el corte.', { dib: (v, K) => K.t(170, 28, 'corte de la barra', 's tm') + cien(K, 60, [v.c, 100 - v.c], { rot: () => '' }) + K.t(20, 112, '0 %', 's tm', 'start') + K.t(170, 112, '50 %', 's tm') + K.t(320, 112, '100 %', 's tm', 'end'), v: { c: 70 }, metas: { c: 30 }, alto: 180,
        manijas: [{ k: 'c', min: 5, max: 95, paso: 5, et: 'efectivo (%)' }], pista: 'El primer pedazo de la barra es el de efectivo.' },
        'El corte queda en el 30 % y a la derecha queda el 70 % de tarjeta.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En el club A, 18 de 60 socios nadan; en el B, 12 de 25. Completa.', { filas: [{ tex: '$\\text{nadan en A}$', r: '30 %' }, { tex: '$\\text{nadan en B}$', r: '48 %' }, { tex: '$\\text{mayor parte}$', r: 'club B' }], fichas: ['30 %', '48 %', 'club B', 'club A', '18 %', '12 %'], pista: 'Divide cada cantidad entre los socios de su club.' },
        'A: $18 \\div 60 = 30\\,\\%$. B: $12 \\div 25 = 48\\,\\%$.')],
  ], 'Escoge según la pregunta, compara con porcentajes y no aceptes un eje con saltos desiguales.');

  const trio = (v, K) => {
    const d = [12, 6, 6], nom = ['arepa', 'jugo', 'café'], C = ['fa', 'fg', 'ff'];
    let h = K.t(170, 16, 'pedidos: arepa 12, jugo 6, café 6', 's');
    h += K.f(v.b, K.l(18, 150, 118, 150, 'lm') + barras(K, d, { base: 150, u: 7, x0: 36, paso: 32, w: 24, cls: i => C[i], num: i => d[i] }) + K.t(68, 172, 'barras', 's tm'));
    h += K.f(v.c, torta(K, 176, 104, 44, [50, 25, 25], {}) + K.t(176, 172, 'circular', 's tm'));
    h += K.f(v.l, K.l(236, 150, 326, 150, 'lm') + linea(K, [8, 11, 14], i => 248 + i * 33, n => 150 - n * 6, { num: false }) + K.t(281, 172, 'líneas: clientes', 's tm'));
    return h + K.f(v.n, nom.map((t, i) => K.r(60 + i * 86, 188, 12, 12, C[i], 3) + K.t(78 + i * 86, 198, t, 's', 'start')).join(''));
  };
  const sostiene = (v, K) => {
    let h = K.t(20, 18, 'colegio A: 30 personas', 's', 'start') + cien(K, 26, [50, 50], { cls: ['fa', 'fc'], rot: i => (i ? '' : '50 % usa bus') });
    h += K.t(20, 84, 'colegio B: 200 personas', 's', 'start') + cien(K, 92, [20, 80], { cls: ['fg', 'fc'], rot: i => (i ? '' : '20 %') });
    h += K.f(v.p, K.t(170, 144, 'la parte es mayor en A', 'ta'));
    h += K.f(v.n, K.t(94, 168, 'A: 15 personas', 's ta') + K.t(250, 168, 'B: 40 personas', 's tg'));
    return h + K.f(v.m, K.t(170, 192, 'pero las personas son más en B', 'tf'));
  };

  xpAmplia('icf-ma-frecuencias-3', {
    conecta: 'icf-ma-frecuencias-2',
    desde: [
      ['Desde cero: tres figuras',
        xpMira('dibujo', 'Hay **varias formas** de dibujar datos. Recordemos tres figuras.', { dib: trio, v: { b: 0, c: 0, l: 0, n: 0 }, alto: 206 }, [
          ['En una cafetería se anotaron los pedidos de una mañana.', {}],
          ['Las barras muestran cada cantidad con una altura.', { b: 1, n: 1 }],
          ['La circular reparte un círculo: la mitad es arepa.', { c: 1 }, '$12 \\div 24 = 50\\,\\%$'],
          ['Las líneas siguen otro dato: clientes a las 7, 8 y 9.', { l: 1 }],
          ['Cada figura deja ver con facilidad una cosa distinta.', { n: 0.99, l: 0.5 }],
        ], 'Barras: alturas. Circular: partes de un total. Líneas: medidas seguidas en el tiempo.'),
        xpHaz('casillas', '¿Qué figura es?', { filas: [{ tex: '$\\text{un círculo en sectores}$', r: 'circular' }, { tex: '$\\text{rectángulos separados}$', r: 'barras' }, { tex: '$\\text{puntos unidos en orden}$', r: 'líneas' }], fichas: ['circular', 'barras', 'líneas', 'tabla'], pista: 'Piensa en la forma que tiene cada dibujo.' },
          'Sectores: circular. Rectángulos: barras. Puntos unidos: líneas.')],
    ],
    despues: [
      ['Más difícil: qué sostiene la figura',
        xpMira('dibujo', 'Una figura en porcentajes habla de **partes**. Para hablar de **personas** hace falta cada total.', { dib: sostiene, v: { p: 0, n: 0, m: 0 }, alto: 202 }, [
          ['Dos colegios de distinto tamaño dicen qué parte usa bus.', {}],
          ['Con los porcentajes se ve que la parte es mayor en A.', { p: 1 }],
          ['Para contar personas se aplica el porcentaje a cada total.', { n: 1 }, '$0.5 \\cdot 30 = 15, \\; 0.2 \\cdot 200 = 40$'],
          ['En B hay más personas en bus, aunque su parte sea menor.', { m: 1 }],
          ['Antes de afirmar algo, pregúntate si habla de partes o de personas.', { p: 0.4 }],
        ], 'Un porcentaje mayor no significa más personas: depende del tamaño de cada grupo.'),
        xpHaz('casillas', 'En A, 40 % de 50 personas leen; en B, 10 % de 300.', { filas: [{ tex: '$\\text{leen en A}$', r: '20' }, { tex: '$\\text{leen en B}$', r: '30' }, { tex: '$\\text{mayor parte}$', r: 'A' }], fichas: ['20', '30', 'A', 'B', '40', '10'], pista: 'Saca cada porcentaje del total de su grupo.' },
          'A tiene 20 lectores y B tiene 30, pero la parte es mayor en A.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En la jornada A, 45 de 90 estudiantes van a un taller; en la B, 36 de 48. ¿Qué es cierto?', { letras: ABCD, paras: [['La parte es mayor en A'], ['La parte es mayor en B'], ['Las dos partes son iguales'], ['No se puede comparar']] }, [
        ['Antes de mirar las opciones, calculo las dos partes.', {}, '$45 \\div 90 = 50\\,\\%, \\; 36 \\div 48 = 75\\,\\%$'],
        ['La A se deja llevar porque 45 es más que 36.', { luz: [0], nota: { 0: 'miró cantidades' } }],
        ['La C no hizo las divisiones.', { luz: [2], nota: { 2: '50 ≠ 75' } }],
        ['La D olvida que con porcentajes sí se compara.', { luz: [3], nota: { 3: 'sí se puede' } }],
        ['75 % es mayor que 50 %: la correcta es la B.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula cada parte con su total y solo entonces compara.'),
      xpHaz('hoja', 'Se quiere mostrar qué parte del presupuesto de una fiesta va a cada gasto. Toca la figura más adecuada.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['Líneas'], ['Histograma'], ['Circular'], ['Un solo número']], pista: 'Los gastos son pedazos que juntos forman todo el presupuesto.' }, 'La circular muestra las partes de un total.')],
    cierre: 'La pregunta escoge la figura, el porcentaje permite comparar y el total convierte partes en personas.',
  });
}
;
//#archivo js/explora-icf-ma-2.js
// Preicfes · Matemáticas, mundo 2 «Proporciones y Porcentajes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Dos barras de puntos: a de un color y b de otro.
  const puntos = (v, K) => { const f = (n, y, cls) => Array.from({ length: Math.round(n) }, (_, i) => K.c(40 + (i % 10) * 28, y + Math.floor(i / 10) * 26, 10, cls)).join(''); return f(v.a, 44, 'fA') + f(v.b, 118, 'fG') + K.t(24, 22, `${Math.round(v.a)} ${v.ea || 'de jugo'}`, 's ta', 'start') + K.t(24, 96, `${Math.round(v.b)} ${v.eb || 'de agua'}`, 's tg', 'start'); };
  // Barra de total T partida en n partes; las primeras k en un color. `m` marca un valor.
  const barra = (v, K) => { const w = 300 / v.n; return Array.from({ length: v.n }, (_, i) => K.r(20 + i * w + 1, 60, w - 2, 42, i < v.k ? 'fA' : 'fa', 3)).join('') + K.f(v.u ?? 0, Array.from({ length: v.n }, (_, i) => K.t(20 + (i + 0.5) * w, 86, N(v.T / v.n), 's')).join('')) + K.t(170, 38, v.tit || '', 'tm') + K.t(170, 134, v.pie || '', 'ta'); };
  // Barra de precio: antes y ahora, a escala.
  const precio = (v, K) => [[v.a, 50, 'fa', 'antes'], [v.b, 110, 'fA', 'ahora']].map(([q, y, c, t]) => K.r(60, y, q * v.s, 36, c, 4) + K.t(54, y + 23, t, 's tm', 'end') + K.t(66 + q * v.s, y + 23, N(q), '', 'start')).join('') + K.t(170, 34, v.tit || '', 'ta');
  // Rectángulo a × b: el producto es el trabajo.
  const rect = (v, K) => { const u = 14; let h = K.r(60, 178 - v.b * u, v.a * u, v.b * u, 'fa', 2); for (let i = 1; i < v.a; i++) h += K.l(60 + i * u, 178 - v.b * u, 60 + i * u, 178, 'lr'); for (let j = 1; j < v.b; j++) h += K.l(60, 178 - j * u, 60 + v.a * u, 178 - j * u, 'lr'); return h + K.t(60 + v.a * u / 2, 196, `${N(v.a)} ${v.ea}`, 's') + K.t(52, 178 - v.b * u / 2 + 4, N(v.b), 's', 'end') + K.t(250, 30, v.tit || '', 'ta'); };
  // Camino con dos móviles.
  const via = (v, K) => K.l(30, 100, 310, 100, 'lm') + K.c(30 + v.x * 280, 100, 10, 'fA') + K.c(30 + v.y * 280, 100, 10, 'fG') + K.t(30, 130, v.i || '', 's tm', 'start') + K.t(310, 130, v.d || '', 's tm', 'end') + K.t(170, 50, v.tit || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Cada casilla es una máquina trabajando una hora: las filas son máquinas y las columnas, horas.
  const maquinas = (v, K) => {
    const X = j => 90 + 62 * j, Y = i => 34 + 36 * i, m = v.m, h = v.h, p = Math.round(v.p);
    let s = '';
    for (let i = 0; i < 4; i++) s += K.f(clip(m - i), K.t(82, Y(i) + 20, `máquina ${i + 1}`, 's tm', 'end'));
    for (let j = 0; j < 3; j++) s += K.f(clip(h - j), K.t(X(j) + 28, 24, `hora ${j + 1}`, 's tm'));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      let c = K.r(X(j), Y(i), 56, 30, v.c > 0.5 ? 'fa' : 'fc', 6);
      for (let k = 0; k < p; k++) c += K.c(X(j) + 12 + 8 * (k % 5), Y(i) + 10 + 10 * Math.floor(k / 5), 3, 'fG');
      s += K.f(clip(m - i) * clip(h - j), c);
    }
    s += K.f(v.p / 10, K.t(308, 58, '10', 'B tg') + K.t(308, 78, 'cada una', 's tm'));
    const dice = v.r > 0.5 ? ['8 · 10 = 80 piezas', 'to'] : m > 3 ? ['4 · 2 = 8 horas de máquina', 'ta'] : v.p > 5 ? ['60 ÷ 6 = 10 por casilla', 'tg'] : v.c > 0.5 ? ['2 · 3 = 6 horas de máquina', 'ta'] : ['entre todas: 60 piezas', ''];
    return K.f(v.t, s + K.t(170, 204, dice[0], `b ${dice[1]}`));
  };
  // Dos paquetes y lo que cuesta un solo gramo de cada uno.
  const paquetes = (v, K) => {
    const bolsa = (x, w, y, g) => `<path class="xf fa" d="M${x - w / 2} ${y + 10} L${x - w / 2 + 8} ${y} L${x + w / 2 - 8} ${y} L${x + w / 2} ${y + 10} L${x + w / 2} 94 L${x - w / 2} 94 Z"/>` + K.l(x - w / 2 + 8, y + 10, x + w / 2 - 8, y + 10, 'lm') + K.t(x, (y + 100) / 2 + 4, g, 'b ta');
    let h = K.f(v.s, bolsa(90, 92, 18, '500 g') + bolsa(250, 64, 44, '250 g') + VV.chip(90, 112, '$10 000', 'fc') + VV.chip(250, 112, '$6 000', 'fc'));
    h += K.f(v.q * (1 - clip(v.a / 5)), K.t(170, 70, '¿?', 'B tg') + K.t(170, 160, '¿cuál sale mejor?', 'tg'));
    const col = (x, val, tono, cls) => K.f(clip(val / 5), K.r(x - 24, 208 - val * 2.4, 48, val * 2.4, tono, 5) + K.t(x, 201 - val * 2.4, `$${Math.round(val)}`, `b ${cls}`));
    h += K.f(clip(v.a / 5), K.l(40, 208, 300, 208, 'lm') + K.t(170, 190, '1 gramo', 's tm')) + col(90, v.a, 'fa', 'ta') + col(250, v.b, 'fg', 'tg');
    return h + K.f(v.w, `<rect class="xl lo gr" x="38" y="12" width="104" height="204" rx="14"/>` + VV.chip(90, 232, 'más barato', 'fo'));
  };

  xpLec('icf-ma-proporcion-1', [
    ['Comparar dividiendo',
      xpMira('dibujo', 'Empecemos por la idea: una **razón** compara cuántas veces, no cuánto más.', { dib: puntos, v: { a: 2, b: 3 }, alto: 170 }, [
        ['Dos de jugo por tres de agua.', {}, '$2 : 3$'],
        ['Si duplico las dos, sabe igual.', { a: 4, b: 6 }, '$4 : 6 = 2 : 3$'],
        ['Si triplico, también: cada 2 sigue teniendo sus 3.', { a: 6, b: 9 }, '$6 : 9 = 2 : 3$'],
        ['Pero si a 2 y 3 les sumo uno a cada lado…', { a: 3, b: 4 }, '$3 : 4 \\ne 2 : 3$'],
        ['…ya no sabe igual: la razón se conserva multiplicando.', {}],
      ], 'Una razón se conserva al multiplicar o dividir las dos cantidades.'),
      xpHaz('dibujo', 'Mueve el jugo hasta que sepa igual que $3 : 2$, con 8 de agua.', { dib: puntos, v: { a: 4, b: 8 }, metas: { a: 12 }, alto: 236, manijas: [{ k: 'a', min: 1, max: 20, paso: 1, et: 'de jugo' }], lee: v => `$${v.a} : 8$`, dice: v => `Por cada 2 de agua hay ${N(v.a / 4)} de jugo.` }, 'El agua es 4 veces 2; el jugo, 4 veces 3: 12.')],
    ['Partes iguales',
      xpMira('dibujo', 'Segunda idea: para repartir se cuentan **partes iguales**.', { dib: barra, v: { n: 8, k: 3, T: 56, u: 0, tit: 'repartir 56 en razón 3 : 5', pie: '' }, alto: 150 }, [
        ['Cincuenta y seis en razón 3 a 5.', {}],
        ['Son 8 partes iguales: 3 de uno y 5 del otro.', { pie: '3 + 5 = 8 partes' }],
        ['Cada parte vale 7.', { u: 1, pie: '56 ÷ 8 = 7' }, '$56 \\div 8 = 7$'],
        ['Tres partes son 21.', { pie: '3 · 7 = 21' }, '$3 \\cdot 7 = 21$'],
        ['Cinco partes son 35; juntas dan 56.', { pie: '5 · 7 = 35' }, '$21 + 35 = 56$'],
      ], 'Suma la razón, divide el total y multiplica por cada número.'),
      xpHaz('fichas', 'Reparte 60 en razón 1 : 4. Pon lo que vale una parte y las dos cantidades.', { slots: [{ x: 66, y: 46, w: 80, et: 'una parte' }, { x: 170, y: 46, w: 80, et: 'la menor' }, { x: 274, y: 46, w: 80, et: 'la mayor' }], fichas: ['12', '12', '48', '15', '45', '30'], meta: ['12', '12', '48'], alto: 96, pista: 'Son 5 partes iguales, no 4.' }, '$60 \\div 5 = 12$; una parte es 12 y cuatro, 48.')],
    ['La escala',
      xpMira('dibujo', 'Tercera idea: una **escala** dice cuánto agranda el mapa.', { dib: barra, v: { n: 4, k: 4, T: 4, u: 0, tit: 'escala 1 : 30 000', pie: '4 cm en el mapa' }, alto: 150 }, [
        ['Cada centímetro del mapa vale 30 000 de verdad.', {}],
        ['Treinta mil centímetros son 300 metros.', { pie: '1 cm → 300 m' }, '$30\\,000 \\div 100 = 300$'],
        ['Cuatro centímetros son 1 200 metros.', { pie: '4 cm → 1 200 m' }, '$4 \\cdot 300 = 1\\,200$'],
        ['Es decir, 1.2 kilómetros.', { pie: '1.2 km' }, '$1\\,200 \\div 1\\,000 = 1.2$'],
        ['Al revés, de la realidad al mapa, se divide.', { pie: '' }],
      ], 'Del mapa a la realidad se multiplica; de la realidad al mapa, se divide.'),
      xpHaz('fichas', 'Plano 1 : 50. Pon cuánto mide de verdad una mesa de 3 cm.', { slots: [{ x: 110, y: 46, w: 90, et: 'en cm' }, { x: 230, y: 46, w: 90, et: 'en m' }], fichas: ['150', '1.5', '53', '15', '0.15'], meta: ['150', '1.5'], alto: 96, pista: 'Multiplica por 50 y después divide entre 100.' }, '$3 \\cdot 50 = 150$ cm, que son 1.5 m.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Verde y blanco van en razón 2 : 7. Hay 21 de blanco. Pon el verde y el total.', { slots: [{ x: 110, y: 46, w: 90, et: 'verde' }, { x: 230, y: 46, w: 90, et: 'total' }], fichas: ['6', '27', '16', '37', '9'], meta: ['6', '27'], alto: 96, pista: '21 son 7 partes: halla cuánto vale una.' }, 'Cada parte vale 3: verde 6, total $9 \\cdot 3 = 27$.')],
  ], 'Razón: multiplica. Reparto: partes iguales. Escala: cuánto vale un centímetro.');

  xpLec('icf-ma-proporcion-2', [
    ['De cada cien',
      xpMira('dibujo', 'Empecemos por la idea: un **porcentaje** se arma con decenas.', { dib: barra, v: { n: 10, k: 0, T: 60, u: 0, tit: 'el 35 % de 60', pie: '' }, alto: 150 }, [
        ['La barra entera son 60, el 100 %.', {}],
        ['Partida en diez, cada parte es el 10 %: 6.', { u: 1, pie: '10 % = 6' }, '$60 \\div 10 = 6$'],
        ['Tres partes son el 30 %: 18.', { k: 3, pie: '30 % = 18' }, '$3 \\cdot 6 = 18$'],
        ['El 5 % es media parte: 3.', { pie: '5 % = 3' }, '$6 \\div 2 = 3$'],
        ['Juntas, el 35 % es 21.', { pie: '35 % = 21' }, '$18 + 3 = 21$'],
      ], 'Halla el 10 % y arma con él cualquier porcentaje.'),
      xpHaz('dibujo', 'Pinta las partes que forman el 70 % de 90.', { dib: (v, K) => barra({ n: 10, k: v.k, T: 90, u: 1, tit: '', pie: `${v.k * 9}` }, K), v: { k: 2 }, metas: { k: 7 }, alto: 200, manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'partes' }], lee: v => `$${v.k * 10}\\,\\% = ${v.k * 9}$`, dice: () => 'Cada parte es el 10 %.' }, 'Siete partes de 9 son 63.')],
    ['Del pedazo al total',
      xpMira('dibujo', 'Segunda idea: si conoces la **parte**, puedes hallar el todo.', { dib: barra, v: { n: 5, k: 1, T: 70, u: 0, tit: '14 son el 20 %', pie: '' }, alto: 150 }, [
        ['Catorce personas son el 20 % de un grupo.', {}],
        ['El 20 % es una de cinco partes iguales.', { pie: '20 % = una de cinco' }],
        ['Si una vale 14, las cinco valen 70.', { u: 1, k: 5, pie: '5 · 14 = 70' }, '$5 \\cdot 14 = 70$'],
        ['También: 14 dividido entre 0.20.', {}, '$14 \\div 0.2 = 70$'],
        ['Sacarle el 20 % a 14 sería ir al revés.', { k: 1 }],
      ], 'Parte ÷ porcentaje (en decimal) = total.'),
      xpHaz('fichas', 'Nueve son el 30 %. Pon cuánto es el 10 % y el total.', { slots: [{ x: 110, y: 46, w: 90, et: 'el 10 %' }, { x: 230, y: 46, w: 90, et: 'el total' }], fichas: ['3', '30', '2.7', '27', '39'], meta: ['3', '30'], alto: 96, pista: 'El 30 % son tres veces el 10 %.' }, 'El 10 % es 3 y el total, 30.')],
    ['Los cambios multiplican',
      xpMira('dibujo', 'Tercera idea: cada cambio es un **factor** y los factores se multiplican.', { dib: precio, v: { a: 100, b: 100, s: 1.5, tit: '' }, alto: 160 }, [
        ['Empecemos con algo que vale 100.', {}],
        ['Sube 20 %: se multiplica por 1.20.', { b: 120, tit: '× 1.20' }, '$100 \\cdot 1.2 = 120$'],
        ['Ahora baja 20 %: se multiplica por 0.80.', { a: 120, b: 96, tit: '× 0.80' }, '$120 \\cdot 0.8 = 96$'],
        ['No volvió a 100: el segundo 20 % es de 120.', { a: 100, b: 96, tit: '−4 %' }],
        ['Para deshacer un cambio se divide entre su factor.', { tit: '' }, '$120 \\div 1.2 = 100$'],
      ], 'Subir p %: por 1 + p. Bajar p %: por 1 − p. Para volver, divide.'),
      xpHaz('dibujo', 'Un precio de 80 **baja 25 %**. Lleva la barra de ahora.', { dib: (v, K) => precio({ a: 80, b: v.b, s: 2.4 }, K), v: { b: 80 }, metas: { b: 60 }, alto: 200, manijas: [{ k: 'b', min: 20, max: 100, paso: 5, et: 'ahora' }], lee: v => `$${v.b} \\div 80 = ${N(v.b / 80)}$`, dice: v => (v.b < 80 ? `Bajó ${80 - v.b} de 80.` : 'Todavía no baja.') }, '$80 \\cdot 0.75 = 60$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un artículo de 200 sube 10 % y luego baja 50 %. Pon los dos valores.', { slots: [{ x: 110, y: 46, w: 90, et: 'después de subir' }, { x: 230, y: 46, w: 90, et: 'al final' }], fichas: ['220', '110', '120', '210', '100'], meta: ['220', '110'], alto: 96, pista: 'El 50 % se quita del precio ya subido.' }, '$200 \\cdot 1.1 = 220$ y $220 \\cdot 0.5 = 110$.')],
  ], 'Decenas para armar, división para volver y factores para los cambios.');

  xpLec('icf-ma-proporcion-3', [
    ['Crecen juntas',
      xpMira('dibujo', 'Empecemos por la idea: en una **directa** lo que vale uno no cambia.', { dib: puntos, v: { a: 2, b: 6, ea: 'kilos', eb: 'mil pesos' }, alto: 190 }, [
        ['Dos kilos cuestan 6 mil.', {}],
        ['Un kilo vale 3 mil.', { a: 1, b: 3 }, '$6 \\div 2 = 3$'],
        ['Cuatro kilos: cuatro veces 3.', { a: 4, b: 12 }, '$4 \\cdot 3 = 12$'],
        ['Se duplicaron los kilos y se duplicó el precio.', { a: 5, b: 15 }],
        ['El cociente siempre es 3: directa.', {}, '$15 \\div 5 = 3$'],
      ], 'Directa: el cociente no cambia. Halla lo que vale uno.'),
      xpHaz('fichas', '3 boletas cuestan 24 mil. Pon lo que vale una y lo que valen 7.', { slots: [{ x: 110, y: 46, w: 90, et: 'una' }, { x: 230, y: 46, w: 90, et: 'siete' }], fichas: ['8', '56', '28', '21', '72'], meta: ['8', '56'], alto: 96, pista: 'Divide para hallar una y multiplica por 7.' }, '$24 \\div 3 = 8$ y $7 \\cdot 8 = 56$.')],
    ['Una sube y la otra baja',
      xpMira('dibujo', 'Segunda idea: en una **inversa** el producto no cambia.', { dib: rect, v: { a: 4, b: 6, ea: 'obreros', tit: '24 cuadros' }, alto: 205 }, [
        ['Cuatro obreros tardan seis días.', {}, '$4 \\cdot 6 = 24$'],
        ['Cada cuadro es el trabajo de uno en un día: 24.', {}],
        ['Con ocho obreros, el mismo trabajo queda más bajo.', { a: 8, b: 3 }, '$24 \\div 8 = 3$'],
        ['Con tres, más alto: ocho días.', { a: 3, b: 8 }, '$24 \\div 3 = 8$'],
        ['El área es la misma; por eso se multiplica y se divide.', {}],
      ], 'Inversa: el producto no cambia. Más obreros, menos días.'),
      xpHaz('dibujo', '6 obreros tardan 4 días. Mueve los días hasta que **3** obreros hagan el mismo trabajo.', { dib: (v, K) => rect({ a: 3, b: v.b, ea: 'obreros', tit: `${3 * v.b} cuadros` }, K), v: { b: 3 }, metas: { b: 8 }, alto: 260, manijas: [{ k: 'b', min: 1, max: 11, paso: 1, et: 'días' }], lee: v => `$3 \\cdot ${v.b} = ${3 * v.b}$`, dice: () => 'Deben quedar 24 cuadros.' }, '$24 \\div 3 = 8$ días.')],
    ['Lo que hace uno en una hora',
      xpMira('dibujo', 'Tercera idea: con tres cantidades, baja a **una máquina en una hora**.', { dib: maquinas, v: { t: 0, c: 0, p: 0, m: 2, h: 3, r: 0 }, alto: 216 }, [
        ['Dos máquinas en tres horas hacen 60 piezas.', { t: 1 }],
        ['Son 2 por 3: seis horas de máquina.', { c: 1 }, '$2 \\cdot 3 = 6$'],
        ['Cada hora de máquina da 10 piezas.', { p: 10 }, '$60 \\div 6 = 10$'],
        ['Cuatro máquinas en dos horas: ocho horas de máquina.', { m: 4, h: 2 }, '$4 \\cdot 2 = 8$'],
        ['A diez por hora, hacen 80 piezas.', { r: 1 }, '$8 \\cdot 10 = 80$'],
      ], 'Halla lo que hace una en una hora y multiplica por lo que tengas.'),
      xpHaz('fichas', '5 vacas en 2 días dan 100 litros. Pon lo de una vaca en un día y lo de 3 vacas en 4 días.', { slots: [{ x: 110, y: 46, w: 90, et: 'una, un día' }, { x: 230, y: 46, w: 90, et: '3 vacas, 4 días' }], fichas: ['10', '120', '20', '60', '40'], meta: ['10', '120'], alto: 96, pista: '100 litros entre 10 vacas·día.' }, '$100 \\div 10 = 10$ y $3 \\cdot 4 \\cdot 10 = 120$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '10 personas tienen agua para 9 días. Si son 15, pon las raciones y los días.', { slots: [{ x: 110, y: 46, w: 90, et: 'raciones' }, { x: 230, y: 46, w: 90, et: 'días' }], fichas: ['90', '6', '13.5', '150', '4'], meta: ['90', '6'], alto: 96, pista: 'Con más personas debe durar menos.' }, '$10 \\cdot 9 = 90$ y $90 \\div 15 = 6$.')],
  ], 'Directa: lo que vale uno. Inversa: el total que no cambia.');

  xpLec('icf-ma-proporcion-4', [
    ['Algo por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: una **tasa** es tanto por cada unidad.', { dib: paquetes, v: { s: 0, q: 0, a: 0, b: 0, w: 0 }, alto: 246 }, [
        ['500 gramos cuestan 10 000 y 250 cuestan 6 000.', { s: 1 }],
        ['El pequeño es más barato… ¿o no?', { q: 1 }],
        ['El grande sale a 20 pesos por gramo.', { a: 20 }, '$10\\,000 \\div 500 = 20$'],
        ['El pequeño, a 24.', { b: 24 }, '$6\\,000 \\div 250 = 24$'],
        ['Se compara lo que vale una unidad.', { w: 1 }],
      ], 'Para comparar, halla cuánto corresponde a una sola unidad.'),
      xpHaz('fichas', '40 dólares son 160 000 pesos. Pon cuánto vale un dólar y cuántos pesos son 15.', { slots: [{ x: 110, y: 46, w: 90, et: 'un dólar' }, { x: 230, y: 46, w: 90, et: '15 dólares' }], fichas: ['4 000', '60 000', '400', '6 000', '160 015'], meta: ['4 000', '60 000'], alto: 96, pista: 'Divide 160 000 entre 40.' }, '$160\\,000 \\div 40 = 4\\,000$ y $15 \\cdot 4\\,000 = 60\\,000$.')],
    ['Distancia, velocidad y tiempo',
      xpMira('dibujo', 'Segunda idea: la **velocidad** es kilómetros por cada hora.', { dib: via, v: { x: 0, y: 0, i: 'salida', d: '120 km', tit: '' }, alto: 150 }, [
        ['Un carro va a 60 kilómetros por hora.', { tit: '60 km/h' }],
        ['En una hora avanza 60: la mitad del camino.', { x: 0.5, tit: '1 h → 60 km' }],
        ['En dos horas, 120.', { x: 1, tit: '2 h → 120 km' }, '$60 \\cdot 2 = 120$'],
        ['Media hora es 0.5 de hora, no 0.30.', { x: 0.25, tit: '0.5 h → 30 km' }, '$60 \\cdot 0.5 = 30$'],
        ['Para el tiempo se divide: distancia entre velocidad.', {}, '$90 \\div 60 = 1.5$'],
      ], 'd = v · t; los minutos se pasan a fracción de hora.'),
      xpHaz('fichas', 'Un bus recorre 100 km a 80 km/h. Pon el tiempo en horas y los minutos de más.', { slots: [{ x: 110, y: 46, w: 90, et: 'horas' }, { x: 230, y: 46, w: 90, et: 'minutos de más' }], fichas: ['1.25', '15', '25', '0.8', '20'], meta: ['1.25', '15'], alto: 96, pista: 'La cuarta parte de una hora no son 25 minutos.' }, '$100 \\div 80 = 1.25$: una hora y 15 minutos.')],
    ['Juntos o detrás',
      xpMira('dibujo', 'Tercera idea: de frente las velocidades **se suman**; detrás, **se restan**.', { dib: via, v: { x: 0, y: 1, i: '50 km/h', d: '30 km/h', tit: '160 km los separan' }, alto: 150 }, [
        ['Dos carros salen uno hacia el otro.', {}],
        ['En una hora se acercan 80 kilómetros.', { x: 0.3125, y: 0.8125, tit: 'quedan 80 km' }, '$50 + 30 = 80$'],
        ['En dos horas se encuentran.', { x: 0.625, y: 0.625, tit: '160 ÷ 80 = 2 h' }, '$160 \\div 80 = 2$'],
        ['Si uno persigue al otro, solo cuenta la diferencia.', { x: 0, y: 0.25, i: '50 km/h', d: 'el otro va a 30 km/h', tit: '40 km de ventaja' }],
        ['Cada hora descuenta 20: lo alcanza en dos.', { x: 0.625, y: 0.625, tit: '40 ÷ 20 = 2 h' }, '$40 \\div 20 = 2$'],
      ], 'De frente: distancia ÷ suma. Detrás: ventaja ÷ diferencia.'),
      xpHaz('fichas', 'Uno va a 40 y otro lo sigue a 65; la ventaja es 75 km. Pon cuánto descuenta por hora y en cuántas lo alcanza.', { slots: [{ x: 110, y: 46, w: 90, et: 'por hora' }, { x: 230, y: 46, w: 90, et: 'horas' }], fichas: ['25', '3', '105', '2', '5'], meta: ['25', '3'], alto: 96, pista: 'Van en el mismo sentido: resta las velocidades.' }, '$65 - 40 = 25$ y $75 \\div 25 = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Ida: 60 km a 20 km/h. Vuelta: 60 km a 60 km/h. Pon las horas en total y la velocidad media.', { slots: [{ x: 110, y: 46, w: 90, et: 'horas' }, { x: 230, y: 46, w: 90, et: 'media (km/h)' }], fichas: ['4', '30', '40', '3', '80'], meta: ['4', '30'], alto: 96, pista: 'Son 120 km; no promedies 20 y 60.' }, '$3 + 1 = 4$ horas y $120 \\div 4 = 30$ km/h.')],
  ], 'Una unidad para comparar, d = v · t y suma o resta según el sentido.');
}
;
//#archivo js/explora-icf-ma-2-pasos.js
// Preicfes · Matemáticas, mundo 2 «Proporciones y Porcentajes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde
// comparar restando o dividiendo, las unidades de medida, el porcentaje como razón con 100, lo que vale uno y las horas en
// decimales, hasta las trampas que más salen (parte frente a total, porcentaje de un porcentaje, directa o inversa, unidades).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos filas de puntos: a de un color, b de otro.
  const filas = (v, K) => {
    const f = (n, y, cls) => Array.from({ length: Math.round(n) }, (_, i) => K.c(40 + (i % 12) * 23, y + Math.floor(i / 12) * 22, 9, cls)).join('');
    return f(v.a, 46, 'fA') + f(v.b, 118, 'fG') + K.t(24, 24, `${Math.round(v.a)} ${v.ea}`, 's ta', 'start') + K.t(24, 96, `${Math.round(v.b)} ${v.eb}`, 's tg', 'start') + K.t(316, 24, v.t || '', 's tm', 'end');
  };
  // Cuadrícula de 100.
  const cien = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(96 + (i % 10) * 14, 8 + Math.floor(i / 10) * 14, 12, 12, i < Math.round(v.k) ? 'fA' : 'fc', 2);
    return h + K.t(252, 74, `${Math.round(v.k)} %`, 'b ta', 'start') + K.t(252, 96, v.t || '', 's tm', 'start');
  };
  // Reloj: el minutero en m minutos y la parte de la hora pintada.
  const reloj = (v, K) => {
    const g = 90 - v.m * 6, [x, y] = K.at(150, 92, 64, g);
    let h = K.c(150, 92, 74, 'fc') + (v.m >= 60 ? K.c(150, 92, 70, 'fa') : K.sec(150, 92, 70, g, 90, 'fa'));
    for (let k = 0; k < 12; k++) { const [a, b] = K.at(150, 92, 66, 90 - k * 30), [c, d] = K.at(150, 92, 74, 90 - k * 30); h += K.l(a, b, c, d, 'lm'); }
    return h + K.l(150, 92, x, y, 'la gr') + K.c(150, 92, 4, 'fk') + K.t(246, 80, `${Math.round(v.m)} min`, 'b', 'start') + K.t(246, 104, `${String(Math.round(v.m / 60 * 100) / 100)} h`, 'ta', 'start');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // La escalera de las unidades: un metro en centímetros, un kilómetro en metros y el kilómetro en centímetros.
  const unidades = (v, K) => {
    let regla = K.r(30, 30, 280, 18, 'fc', 4), via = K.r(30, 90, 280, 16, 'fc', 4) + K.l(34, 98, 306, 98, 'lg d');
    for (let i = 1; i < 100; i++) regla += K.l(30 + 2.8 * i, 48, 30 + 2.8 * i, i % 10 ? 43 : 36, 'lm');
    for (let i = 1; i < 10; i++) via += K.l(30 + 28 * i, 90, 30 + 28 * i, 106, 'lm');
    let h = K.f(v.i, K.t(30, 22, '1 m', 'ta', 'start') + K.r(30, 30, 280, 18, 'fa', 4) + K.t(30, 80, '1 km', 'tg', 'start') + K.r(30, 90, 280, 16, 'fg', 4));
    h += K.f(v.a, regla + K.t(310, 22, '100 cm', 'b ta', 'end'));
    h += K.f(v.b, via + K.t(310, 80, '1 000 m', 'b tg', 'end') + VV.carro(mez(44, 236, v.b), 90, { w: 26, tono: 'ff', rueda: v.b * 720 }));
    h += K.f(v.c, K.t(170, 131, '1 km = 1 000 · 100 cm', 'tm') + K.t(170, 164, '100 000 cm', 'B ta'));
    return h + K.f(v.d, VV.chip(52, 198, 'km', 'fg') + VV.chip(170, 198, 'm', 'fa') + VV.chip(288, 198, 'cm', 'fa') + VV.flecha(80, 198, 144, 198, 'lg', { fluye: true }) + VV.flecha(196, 198, 260, 198, 'lg', { fluye: true }) +
      K.t(112, 188, '× 1 000', 's tg') + K.t(228, 188, '× 100', 's tg') + K.t(170, 232, 'de regreso se divide', 's tm'));
  };
  // 200 personas: la mitad usa transporte público y, de esa mitad, 30 van en metro.
  const metro30 = (v, K) => {
    let h = '';
    for (let c = 0; c < 20; c++) for (let f = 0; f < 10; f++) {
      const pub = c < 10 && c < v.p * 10, met = c < 10 && f < v.m * 3;
      h += K.c(44 + 13 * c + (c > 9 ? 8 : 0), 20 + 13 * f, 4.5, met ? 'fG' : pub ? 'fA' : 'fc');
    }
    h += K.f(v.p, K.l(171, 12, 171, 144, 'lm d') + K.t(104, 166, 'público: 100', 'ta')) + K.f(v.m, K.t(104, 186, 'metro: 30', 'tg'));
    h += K.f(v.t, `<rect class="xl lg d gr" x="34" y="10" width="274" height="137" rx="10"/>`) + K.f(v.t * (1 - 2 * v.at), K.t(170, 208, '30 de 200 = 15 %', 'b tg'));
    h += K.f(2 * v.at - 1, K.t(170, 208, '0.5 · 0.3 = 0.15', 'b tg'));
    return K.f(v.g, h) + K.f(v.x, K.t(170, 230, '50 % + 30 % no sirve', 'tf') + K.l(104, 226, 188, 226, 'lf'));
  };
  // Panes en fila: con lo que vale uno sale cualquier cantidad.
  const panes = (v, K) => {
    const n = v.n, N = Math.round(n), plata = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 30 + 40 * i;
      h += K.f(clip(n - i), `<ellipse class="xf fg" cx="${x}" cy="52" rx="17" ry="13"/>` + K.l(x - 8, 46, x - 3, 56, 'lg') + K.l(x + 2, 46, x + 7, 56, 'lg') + K.f(v.u, K.t(x, 86, '400', 's ta')));
    }
    h += K.f(clip(n), K.pl([[14, 96], [14, 104], [30 + 40 * Math.max(0, n - 1) + 16, 104], [30 + 40 * Math.max(0, n - 1) + 16, 96]], 'lm') + K.f(v.t, K.t(170, 128, `${N} panes: ${plata(N * 400)} pesos`, 'b')));
    h += K.f(v.u * (1 - 2 * v.c) * (1 - 2 * v.e), K.t(170, 160, 'uno solo: 400', 'ta'));
    h += K.f(2 * v.c - 1, K.t(170, 160, 'comprobación: 5 · 400 = 2 000', 'to'));
    return h + K.f(2 * v.e - 1, `<ellipse class="xl lf gr" cx="30" cy="82" rx="19" ry="12"/>` + K.t(170, 160, 'ojo: 400 es solo un pan', 'tf') + K.t(170, 184, 'falta multiplicar por 8', 's tf'));
  };
  // Cuatro situaciones: se duplica la primera barra y se mira qué hace la segunda.
  const dobles = (v, K) => {
    const casos = [['tela', 'precio', 2, v.a, 'directa', 'fa'], ['grifos abiertos', 'tiempo', 0.5, v.b, 'inversa', 'ff'], ['velocidad', 'tiempo', 0.5, v.c, 'inversa', 'ff'], ['edad', 'estatura', 1.2, v.d, 'ninguna', 'fc']];
    let h = '';
    casos.forEach(([a, b, f, k, dice, tono], i) => {
      const y = 22 + 54 * i;
      h += K.t(16, y, a, 's ta', 'start') + K.t(150, y, b, 's tg', 'start') + K.r(16, y + 7, 50 * (1 + clip(k)), 14, 'fa', 4) + K.r(150, y + 7, 50 * (1 + clip(k) * (f - 1)), 14, 'fg', 4);
      h += K.f(2 * k - 1, K.t(134, y + 19, '× 2', 's ta') + VV.chip(297, y + 13, dice, tono));
      h += i < 3 ? K.f(v.u, `<rect class="xl lo" x="8" y="${y - 15}" width="328" height="42" rx="9"/>`) : K.f(v.u, `<rect class="xl lf d" x="8" y="${y - 15}" width="328" height="42" rx="9"/>`);
    });
    return K.f(v.i, h);
  };
  // Tres tasas: cada total se parte en tantas partes como dice lo que va después del «por».
  const porcada = (v, K) => {
    const filas = [['150 km en 3 horas', '150 km', '50', '50 km por hora', 3, v.a, 'fa'], ['4 kilos por 18 000', '18 000', '4 500', '4 500 por kilo', 4, v.b, 'fg'], ['60 litros en 5 min', '60 L', '12', '12 L por minuto', 5, v.c, 'ff']];
    let h = K.f(v.q, K.t(170, 18, 'tasa: cuánto por cada unidad', 'ta'));
    filas.forEach(([cap, total, parte, tasa, n, k, tono], i) => {
      const y = 50 + 56 * i, hueco = 6 * clip(k), w = (292 - hueco * (n - 1)) / n;
      h += K.t(24, y - 7, cap, 's tm', 'start') + K.f(2 * k - 1, K.t(316, y - 7, tasa, v.p > 0.5 ? 's tg' : 's', 'end'));
      h += K.f(1 - 2 * k, K.r(24, y, 292, 24, tono, 5));
      for (let j = 0; j < n; j++) h += K.f(k, K.r(24 + j * (w + hueco), y, w, 24, tono, 5) + K.f(2 * k - 1, K.t(24 + j * (w + hueco) + w / 2, y + 17, parte, 's')));
      h += K.f(1 - 2 * k, K.t(170, y + 17, total, 's'));
      h += K.f(v.p, `<rect class="xl lg gr" x="22" y="${y - 2}" width="${K.n(w + 4)}" height="28" rx="7"/>`);
    });
    return K.f(v.i, h);
  };
  // Un tren que cruza en una hora: para pasar a metros por minuto cambian las dos unidades.
  const tren = (v, K) => {
    let h = K.t(120, 38, v.a > 0.5 ? '90 000 m' : '90 km', 'B ta') + K.l(66, 52, 174, 52, 'gr') + K.t(120, 80, v.b > 0.5 ? '60 min' : '1 hora', 'B tg');
    h += K.f(v.u, `<rect class="xl la d gr" x="56" y="10" width="128" height="36" rx="9"/><rect class="xl lg d gr" x="56" y="58" width="128" height="32" rx="9"/>` + K.t(262, 34, 'cambia', 's ta') + K.t(262, 80, 'cambia', 's tg'));
    h += K.f(v.r, VV.chip(170, 116, '1 500 m por minuto', 'fo'));
    let t = '';
    for (let i = 0; i <= 60; i++) t += K.l(24 + 4.8 * i, 176, 24 + 4.8 * i, 183, 'lm');
    h += K.l(20, 174, 318, 174, 'gr') + K.f(v.b, t) + K.f(1 - 2 * v.r, K.t(24, 200, 'salida', 's tm', 'start')) + K.t(312, 200, v.b > 0.5 ? '60 min' : '1 hora', 's tm', 'end');
    const x = 24 + clip(v.x) * 252;
    // La lupa: el primer minuto de la vía, agrandado.
    h += K.f(v.r, K.l(24, 174, 28.8, 174, 'lf gr') + K.l(24, 186, 24, 208, 'lf d') + K.l(29, 186, 170, 208, 'lf d') + K.l(24, 210, 170, 210, 'lf gr') + K.t(24, 228, 'un minuto: 1 500 m', 's tf', 'start'));
    h += K.r(x, 150, 22, 19, 'fa', 4) + K.r(x + 25, 156, 14, 13, 'fa', 3) + K.c(x + 6, 170, 4, 'fk') + K.c(x + 17, 170, 4, 'fk') + K.c(x + 32, 170, 4, 'fk');
    return h + K.f(v.w, K.t(170, 250, 'cambiar solo arriba no sirve', 'tf'));
  };

  xpAmplia('icf-ma-proporcion-1', {
    conecta: 'icf-ma-base-2',
    desde: [
      ['Desde cero: comparar restando o dividiendo',
        xpMira('dibujo', 'Hay dos maneras de comparar dos cantidades: **restando** (cuánto más) y **dividiendo** (cuántas veces).', { dib: filas, v: { a: 6, b: 2, ea: 'canicas de Juan', eb: 'canicas de Leo', t: '' }, alto: 150 }, [
          ['Con las fracciones partiste en partes iguales. Ahora vas a comparar dos cantidades: hay dos formas.', {}],
          ['Juan tiene 6 canicas y Leo tiene 2. Restando, Juan tiene 4 más.', { t: '6 − 2 = 4' }, '$6 - 2 = 4$'],
          ['Dividiendo, Juan tiene 3 veces las de Leo. Esa comparación es una razón.', { t: '6 ÷ 2 = 3' }, '$6 \\div 2 = 3$'],
          ['Se escribe 6 : 2 y se lee «6 a 2». Vale lo mismo que 3 : 1.', { t: '6 : 2 = 3 : 1' }, '$6 : 2 = 3 : 1$'],
          ['El orden importa: Leo frente a Juan es 2 : 6, o sea 1 : 3.', { t: '2 : 6 = 1 : 3' }],
        ], 'Una razón compara dividiendo: cuántas veces cabe una cantidad en la otra.'),
        xpHaz('fichas', 'En un salón hay 12 niñas y 8 niños. Pon cuántas niñas **más** hay y la **razón** de niñas a niños, simplificada.', { slots: fila('cuántas más', 'razón'), fichas: ['4', '3 : 2', '2 : 3', '12 : 20', '20'], meta: ['4', '3 : 2'], alto: 96, pista: 'La primera se resta. La segunda se divide y se simplifica, con las niñas primero.' }, '$12 - 8 = 4$ y $12 : 8 = 3 : 2$.')],
      ['Desde cero: unidades de medida',
        xpMira('dibujo', 'Las escalas mezclan **centímetros**, **metros** y **kilómetros**. Antes de usarlas hay que saber pasar de una a otra.', { dib: unidades, v: { i: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 238 }, [
          ['Para usar un mapa hay que pasar de una unidad de medida a otra.', { i: 1 }],
          ['Un metro, más o menos un paso largo, tiene 100 centímetros.', { a: 1 }],
          ['Un kilómetro, unas diez cuadras, tiene 1 000 metros.', { b: 1 }],
          ['Entonces un kilómetro tiene 1 000 veces 100 centímetros.', { c: 1 }, '$1\\,000 \\cdot 100 = 100\\,000$'],
          ['De una unidad grande a una pequeña se multiplica; de pequeña a grande, se divide.', { d: 1 }],
        ], '1 m = 100 cm y 1 km = 1 000 m: de grande a pequeña se multiplica.'),
        xpHaz('fichas', 'Pasa **3.5 m** a centímetros y **2 500 m** a kilómetros.', { slots: fila('3.5 m en cm', '2 500 m en km'), fichas: ['350', '2.5', '35', '25', '0.35'], meta: ['350', '2.5'], alto: 96, pista: 'Metros a centímetros: la unidad se achica. Metros a kilómetros: la unidad crece.' }, '$3.5 \\cdot 100 = 350$ y $2\\,500 \\div 1\\,000 = 2.5$.')],
    ],
    despues: [
      ['Más difícil: la parte y el total',
        xpMira('dibujo', 'Una razón 2 : 3 compara **parte con parte**. Para saber qué fracción del **total** es cada una, hay que sumar.', { dib: filas, v: { a: 2, b: 3, ea: 'de azul', eb: 'de blanco', t: '' }, alto: 150 }, [
          ['Una pintura lleva azul y blanco en razón 2 : 3: dos de azul por cada tres de blanco.', {}],
          ['Un grupo completo tiene 2 más 3: cinco tarros.', { t: 'grupo de 5' }, '$2 + 3 = 5$'],
          ['El azul es 2 de cada 5, no 2 de cada 3.', { t: 'azul: 2 de 5' }, '$\\tfrac{2}{5} = 40\\,\\%$'],
          ['Con 20 tarros hay 4 grupos: 8 de azul y 12 de blanco.', { a: 8, b: 12, t: '4 grupos' }, '$4 \\cdot 2 = 8 \\quad 4 \\cdot 3 = 12$'],
          ['Parte a parte es 2 : 3; parte al total es 2 de 5. No las cruces.', {}],
        ], 'Para la parte del total, suma los números de la razón.'),
        xpHaz('hoja', 'En un barrio, los perros y los gatos están en razón **3 : 1**. Subraya qué parte de **todas** las mascotas son gatos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un tercio.'], ['Un cuarto.'], ['Tres cuartos.']], pista: 'Un grupo completo tiene los perros y los gatos juntos. ¿Cuántas mascotas son?' }, 'Cada grupo tiene 4 mascotas y 1 es gato: un cuarto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un mapa está a escala 1 : 20 000 y dos parques quedan a 6 cm en el mapa. ¿Cuál procedimiento da bien la distancia real?', { letras: ['A', 'B', 'C', 'D'], paras: [['6 · 20 000 = 120 000 cm, que son 12 km.'], ['6 · 20 000 = 120 000 cm, que son 1.2 km.'], ['20 000 ÷ 6 ≈ 3 333 cm.'], ['6 + 20 000 = 20 006 cm.']] }, [
        ['La escala dice: 1 cm del mapa son 20 000 cm de verdad.', {}],
        ['Del mapa a la realidad se multiplica. C divide: va al revés.', { luz: [2], nota: { 2: 'al revés' } }],
        ['D suma. Una escala nunca se suma: es una razón.', { luz: [3], nota: { 3: 'suma' } }],
        ['A multiplica bien, pero se equivoca al pasar a kilómetros. Unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['120 000 cm son 1 200 m, o sea 1.2 km. B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$120\\,000 \\div 100\\,000 = 1.2$'],
      ], 'Multiplica por la escala y revisa con cuidado el cambio de unidad.'),
      xpHaz('hoja', 'En un plano a escala 1 : 200, una pared mide 4.5 cm. Subraya cuánto mide de verdad.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['900 m'], ['9 m'], ['44.4 cm'], ['204.5 cm']], pista: 'Multiplica por la escala y fíjate en qué unidad queda el resultado antes de pasarlo.' }, '$4.5 \\cdot 200 = 900$ cm, que son 9 m.')],
    cierre: 'Una razón compara dividiendo; la escala multiplica, y al final se revisa la unidad.',
  });

  xpAmplia('icf-ma-proporcion-2', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: el porcentaje es una razón',
        xpMira('dibujo', 'Un **porcentaje** es una razón contra 100. Por eso se puede escribir como fracción o como decimal.', { dib: cien, v: { k: 0, t: '' }, alto: 160 }, [
          ['En la lección de razones viste que una razón compara dividiendo.', {}],
          ['Un porcentaje es una razón contra 100: el 25 % es 25 de cada 100.', { k: 25 }, '$25\\,\\% = \\tfrac{25}{100}$'],
          ['Como decimal, la coma se corre dos lugares: el 25 % es 0.25.', { t: '0.25' }, '$\\tfrac{25}{100} = 0.25$'],
          ['25 de 100 es la cuarta parte de la cuadrícula: un cuarto.', { t: 'un cuarto' }, '$\\tfrac{25}{100} = \\tfrac14$'],
          ['El 10 % es una fila de diez: la décima parte del total.', { k: 10, t: 'un décimo' }],
          ['Por eso sacar el 10 % de algo es dividirlo entre 10.', {}, '$10\\,\\% \\text{ de } 350 = 35$'],
        ], 'El p % es p de cada 100: sirve como fracción o como decimal.'),
        xpHaz('fichas', 'Escribe el **40 %** como decimal y como fracción simplificada.', { slots: fila('decimal', 'fracción'), fichas: ['0.4', '2/5', '4.0', '40/10', '0.04'], meta: ['0.4', '2/5'], alto: 96, pista: 'El 40 % es 40 de cada 100. Corre la coma y simplifica la fracción.' }, '$\\tfrac{40}{100} = 0.4 = \\tfrac25$.')],
    ],
    despues: [
      ['Más difícil: el porcentaje de un porcentaje',
        xpMira('dibujo', 'Cuando un porcentaje se saca de **otro grupo**, ya no es del total: los porcentajes se **multiplican**.', { dib: metro30, v: { g: 0, p: 0, m: 0, t: 0, at: 0, x: 0 }, alto: 238 }, [
          ['De 200 personas, el 50 % usa transporte público, y de esas, el 30 % va en metro.', { g: 1 }],
          ['El primer porcentaje es de todos: el 50 % de 200 son 100.', { p: 1 }],
          ['El segundo es de esos 100, no de los 200: el 30 % de 100 son 30.', { m: 1 }],
          ['Del total, 30 de 200 son el 15 %.', { t: 1 }, '$\\tfrac{30}{200} = 15\\,\\%$'],
          ['Atajo: se multiplican los porcentajes como decimales.', { at: 1 }, '$0.5 \\cdot 0.3 = 0.15$'],
          ['Sumar el 50 % y el 30 % sería mezclar totales distintos.', { x: 1 }],
        ], 'Un porcentaje de otro porcentaje se multiplica, no se suma.'),
        xpHaz('fichas', 'En un colegio de 400, el 25 % juega fútbol y, de esos, el 40 % es de once. Pon cuántos juegan fútbol y cuántos de ellos son de once.', { slots: fila('fútbol', 'de once'), fichas: ['100', '40', '160', '65', '260'], meta: ['100', '40'], alto: 96, pista: 'El 40 % se saca de los que juegan fútbol, no de todo el colegio.' }, 'El 25 % de 400 es 100, y el 40 % de 100 es 40.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda rebaja un 30 % y luego otro 20 % sobre el precio rebajado. Pedro dice que en total rebajaron el 50 %. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 30 % + 20 % = 50 %.'], ['No, porque el 20 % se saca del precio ya rebajado: la rebaja total es del 44 %.'], ['Sí, porque las dos rebajas se hacen sobre el mismo precio.'], ['No, porque la rebaja total es del 10 %.']] }, [
        ['Haz tu cuenta con un precio fácil: 100 000 pesos.', {}],
        ['Baja 30 %: quedan 70 000. Luego baja 20 % de 70 000: quedan 56 000.', {}, '$100\\,000 \\cdot 0.7 \\cdot 0.8 = 56\\,000$'],
        ['Rebajaron 44 000 de 100 000: el 44 %. Pedro no tiene razón.', {}],
        ['A y C suman los porcentajes como si fueran del mismo precio. Trampa.', { luz: [0, 2], nota: { 0: 'suma', 2: 'premisa falsa' } }],
        ['D resta los porcentajes: no sale de ninguna cuenta del problema.', { luz: [3], nota: { 3: 'resta' } }],
        ['B dice No y da la cuenta correcta. Esa es.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Prueba con 100 y aplica los cambios uno después del otro.'),
      xpHaz('hoja', 'Un salario sube el 10 % un año y el 10 % el siguiente. Juan dice que en total subió el 21 %. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['No, subió el 20 %, porque 10 + 10 = 20.'], ['Sí, porque el segundo 10 % se saca del salario ya subido: 1.1 · 1.1 = 1.21.'], ['No, subió el 11 %.'], ['Sí, porque al subir dos veces siempre se suma un 1 % de más.']], pista: 'Prueba con un salario de 100 y aplica las dos subidas, una después de la otra.' }, '$100 \\to 110 \\to 121$: subió el 21 %.')],
    cierre: 'El porcentaje es una razón con 100; un porcentaje de otro y los cambios seguidos se multiplican.',
  });

  xpAmplia('icf-ma-proporcion-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: lo que vale uno',
        xpMira('dibujo', 'Casi todas las cuentas de proporción se resuelven con una pregunta: **¿cuánto vale uno solo?** A eso se le llama valor unitario.', { dib: panes, v: { n: 0, t: 0, u: 0, c: 0, e: 0 }, alto: 194 }, [
          ['En la lección de razones viste que una razón se conserva al multiplicar las dos cantidades.', { n: 5 }],
          ['Si 5 panes cuestan 2 000 pesos, ¿cuánto cuestan 8? Primero, uno solo.', { t: 1 }],
          ['Un pan vale 2 000 entre 5: 400 pesos. Ese es el valor unitario.', { u: 1 }, '$2\\,000 \\div 5 = 400$'],
          ['Con el unitario, cualquier cantidad sale multiplicando: 8 panes son 3 200.', { n: 8 }, '$8 \\cdot 400 = 3\\,200$'],
          ['Y se comprueba: 5 panes por 400 dan los 2 000 del comienzo.', { n: 5, c: 1 }],
          ['El error típico es hallar el unitario y olvidar multiplicar.', { n: 8, c: 0, e: 1 }],
        ], 'Halla lo que vale uno y multiplica por lo que pides.'),
        xpHaz('fichas', '6 cuadernos cuestan 21 000 pesos. Pon lo que vale **uno** y lo que valen **10**.', { slots: fila('uno', 'diez'), fichas: ['3 500', '35 000', '2 100', '210 000', '3 000'], meta: ['3 500', '35 000'], alto: 96, pista: 'Reparte el precio entre los 6 cuadernos y después multiplica.' }, '$21\\,000 \\div 6 = 3\\,500$ y $10 \\cdot 3\\,500 = 35\\,000$.')],
    ],
    despues: [
      ['Más difícil: ¿directa o inversa?',
        xpMira('dibujo', 'Antes de hacer una regla de tres hay que saber de qué tipo es. Una prueba sencilla: **duplica** una cantidad y mira la otra.', { dib: dobles, v: { i: 0, a: 0, b: 0, c: 0, d: 0, u: 0 }, alto: 214 }, [
          ['Pregunta clave: si una cantidad se duplica, ¿qué le pasa a la otra?', { i: 1 }],
          ['El doble de tela cuesta el doble: directa.', { a: 1 }],
          ['El doble de grifos llena el tanque en la mitad del tiempo: inversa.', { b: 1 }],
          ['Al doble de velocidad se tarda la mitad: inversa.', { c: 1 }],
          ['A los 20 años no se mide el doble que a los 10: no es proporcional.', { d: 1 }],
          ['Usa la regla de tres solo si la relación es proporcional de verdad.', { u: 1 }],
        ], 'Duplica una: si la otra se duplica es directa; si queda a la mitad, inversa.'),
        xpHaz('hoja', 'Subraya la situación de proporción **inversa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Galones de gasolina y kilómetros recorridos.'], ['Pintores y días para pintar una casa.'], ['Horas trabajadas y pago, a 8 000 la hora.']], pista: 'Duplica la primera cantidad de cada una y mira si la otra crece o se achica.' }, 'El doble de pintores tarda la mitad de días.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', '4 pintores pintan un muro en 6 horas. Sofía calcula para 8 así: 1) es directa; 2) 4/8 = 6/x; 3) x = 12 horas. ¿Dónde está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: más pintores tardan menos, es inversa.'], ['En el paso 2: debió escribir 4/6 = 8/x.'], ['En el paso 3: de 4/8 = 6/x sale x = 3.'], ['No hay error: tardan 12 horas.']] }, [
        ['Antes de mirar los pasos piensa: con más pintores, ¿tardan más o menos?', {}],
        ['Tardan menos. Así que 12 horas, el doble, no puede ser.', { luz: [3], nota: { 3: 'no cuadra' } }],
        ['El paso 3 está bien hecho para su ecuación: de 4x = 48 sale x = 12.', { luz: [2], nota: { 2: 'cuenta bien' } }],
        ['B cambia la ecuación, pero sigue tratándola como directa.', { luz: [1], nota: { 1: 'sigue directa' } }],
        ['El error nace en el paso 1: es inversa. El trabajo es 24, y entre 8 da 3 horas.', { luz: [0], nota: { 0: 'correcta' } }, '$4 \\cdot 6 = 24 \\quad 24 \\div 8 = 3$'],
      ], 'Antes de seguir los pasos, decide tú si es directa o inversa.'),
      xpHaz('hoja', 'Un carro a 60 km/h tarda 3 h. Leo calcula a 90 km/h: 1) más velocidad, menos tiempo; 2) 60 · 3 = 180 km; 3) 180 · 90 = 16 200 h. ¿Dónde falla?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En el paso 1.'], ['En el paso 2.'], ['En el paso 3: debió dividir, 180 ÷ 90 = 2 horas.'], ['En ninguno.']], pista: 'Revisa si el resultado final cuadra con lo que el mismo Leo dijo en el paso 1.' }, 'El camino mide 180 km: a 90 km/h tarda 2 horas.')],
    cierre: 'Unitario y multiplicar en la directa; producto fijo en la inversa; y antes, decide cuál es.',
  });

  xpAmplia('icf-ma-proporcion-4', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: qué es una tasa',
        xpMira('dibujo', 'Una **tasa** es un valor unitario con nombre propio: cuánto de algo hay **por cada** unidad de otra cosa.', { dib: porcada, v: { i: 0, q: 0, a: 0, b: 0, c: 0, p: 0 }, alto: 192 }, [
          ['En la lección de regla de tres viste que todo empieza por lo que vale uno.', { i: 1 }],
          ['Una tasa dice cuánto de algo hay por cada unidad de otra cosa.', { q: 1 }],
          ['Una moto recorre 150 km en 3 horas: 50 km por cada hora.', { a: 1 }, '$150 \\div 3 = 50$'],
          ['Un bulto de 4 kilos cuesta 18 000: 4 500 pesos por kilo.', { b: 1 }, '$18\\,000 \\div 4 = 4\\,500$'],
          ['Una llave echa 60 litros en 5 minutos: 12 litros por minuto.', { c: 1 }, '$60 \\div 5 = 12$'],
          ['La palabra «por» te dice qué va abajo al dividir.', { p: 1 }],
        ], 'Tasa: lo de arriba dividido entre lo que va después del «por».'),
        xpHaz('fichas', 'Un ciclista hace 36 km en 2 horas y una bomba saca 90 litros en 6 minutos. Pon las dos tasas.', { slots: fila('km por hora', 'litros por minuto'), fichas: ['18', '15', '72', '540', '34'], meta: ['18', '15'], alto: 96, pista: 'Divide lo que se recorre o se saca entre el tiempo que tarda.' }, '$36 \\div 2 = 18$ y $90 \\div 6 = 15$.')],
      ['Desde cero: horas y minutos',
        xpMira('dibujo', 'Las velocidades van en horas, pero los relojes cuentan minutos. Un minuto es la **sexagésima** parte de una hora.', { dib: reloj, v: { m: 60 }, alto: 190 }, [
          ['Una hora tiene 60 minutos: es la vuelta completa del minutero.', {}],
          ['Media hora son 30 minutos: la mitad de la vuelta, 0.5 horas.', { m: 30 }, '$\\tfrac{30}{60} = 0.5$'],
          ['Un cuarto de hora son 15 minutos: 0.25 horas.', { m: 15 }, '$\\tfrac{15}{60} = 0.25$'],
          ['45 minutos son tres cuartos de hora: 0.75 horas, no 0.45.', { m: 45 }, '$\\tfrac{45}{60} = 0.75$'],
          ['Para pasar minutos a horas siempre se divide entre 60.', { m: 20 }, '$\\tfrac{20}{60} = \\tfrac13$'],
        ], 'Minutos a horas: divide entre 60. Media hora es 0.5, no 0.30.'),
        xpHaz('dibujo', 'Mueve el minutero hasta marcar **0.75** horas.', { dib: reloj, v: { m: 10 }, metas: { m: 45 }, alto: 240, manijas: [{ k: 'm', min: 0, max: 60, paso: 5, et: 'minutos' }],
          lee: v => `$\\tfrac{${v.m}}{60} = ${Math.round(v.m / 60 * 100) / 100} \\text{ h}$`, dice: () => 'Cada hora tiene 60 minutos.' }, '0.75 de 60 minutos son 45 minutos.')],
    ],
    despues: [
      ['Más difícil: cambiar las dos unidades',
        xpMira('dibujo', 'En una tasa hay **dos** unidades. Si te la piden en otras, hay que cambiar **las dos**: la de arriba y la de abajo.', { dib: tren, v: { x: 0, u: 0, a: 0, b: 0, r: 0, w: 0 }, alto: 256 }, [
          ['Un tren va a 90 km/h. ¿Cuántos metros avanza en un minuto?', { x: 1 }],
          ['Cambian las dos unidades: kilómetros a metros y horas a minutos.', { u: 1 }],
          ['Primero arriba: 90 km son 90 000 metros en una hora.', { a: 1 }, '$90 \\cdot 1\\,000 = 90\\,000$'],
          ['Después abajo: una hora tiene 60 minutos, así que se divide entre 60.', { b: 1 }],
          ['Son 1 500 metros por cada minuto.', { r: 1, x: 0.0167 }, '$90\\,000 \\div 60 = 1\\,500$'],
          ['Si solo cambias una unidad, el resultado queda mezclado y falla.', { w: 1 }],
        ], 'Para cambiar una tasa, cambia la unidad de arriba y la de abajo.'),
        xpHaz('fichas', 'Una llave echa 12 litros por minuto. Pon cuántos litros echa en **una hora** y en **media hora**.', { slots: fila('una hora', 'media hora'), fichas: ['720', '360', '72', '12', '6'], meta: ['720', '360'], alto: 96, pista: 'Una hora son 60 minutos y media hora, 30.' }, '$12 \\cdot 60 = 720$ y $12 \\cdot 30 = 360$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se quiere saber cuánto tarda un bus de A a B. Se sabe que sale a las 6:00 y que va a 60 km/h. ¿Qué dato **falta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['La hora de llegada de otro bus.'], ['La distancia entre A y B.'], ['El precio del pasaje.'], ['Ninguno: con la velocidad basta.']] }, [
        ['Para el tiempo se usa distancia entre velocidad. Revisa cuál de las dos tienes.', {}, '$t = d \\div v$'],
        ['La velocidad está: 60 km/h. Falta la distancia.', {}],
        ['D dice que basta la velocidad: sin distancia no hay qué dividir.', { luz: [3], nota: { 3: 'no basta' } }],
        ['C es un dato real de un viaje, pero no entra en la cuenta.', { luz: [2], nota: { 2: 'no sirve' } }],
        ['A habla de otro bus: no dice nada de este viaje.', { luz: [0], nota: { 0: 'otro viaje' } }],
        ['B es lo que falta: con ella, el tiempo es la distancia entre 60.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Escribe la cuenta que harías y mira qué número te falta para hacerla.'),
      xpHaz('hoja', 'Se quiere saber cuántos dólares se reciben por 500 000 pesos. Subraya el dato que hace falta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Cuántos pesos vale un dólar ese día.'], ['Cuánto costaba el dólar hace un año.'], ['El precio de lo que se va a comprar.'], ['Ninguno: un dólar siempre vale lo mismo.']], pista: 'Piensa en la tasa que une los pesos con los dólares y en qué momento se usa.' }, 'Con la tasa del día: dólares = pesos ÷ pesos por dólar.')],
    cierre: 'Tasa es tanto por cada uno; los minutos se pasan a horas y se cambian las dos unidades a la vez.',
  });
}
;
//#archivo js/explora-icf-ma-3.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  // Árbol de a ramas y, en cada una, b: se ve la primera o las dos partes.
  const arbol = (v, K) => {
    let h = ''; const a = Math.round(v.a), b = Math.round(v.b), n = a * b, Y = k => 24 + (k + 0.5) * 160 / n;
    for (let i = 0; i < a; i++) { const y = Y(i * b + (b - 1) / 2); h += K.l(40, 104, 140, y, 'lg gr') + K.c(140, y, 6, 'fA'); for (let j = 0; j < b; j++) h += K.f(v.f, K.l(140, y, 260, Y(i * b + j), 'lm') + K.c(260, Y(i * b + j), 5, 'fG')); }
    return h + K.c(40, 104, 7, 'fF') + K.f(v.f, K.t(300, 108, n, 'b tg')) + K.t(170, 204, v.t || '', 's ta');
  };
  // Dos círculos que se cruzan: solo a, los dos, solo b.
  const venn = (v, K) => K.c(140, 100, 70, 'fa') + K.c(210, 100, 70, 'fg') + K.t(105, 106, v.a, 'b') + K.t(245, 106, v.b, 'b') + K.f(v.f, K.t(175, 106, v.m, 'b tf')) + K.t(170, 196, v.t || '', 's ta');
  // Bolsa: k de un color entre n; las primeras se marcan.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 60 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fG')).join('') + K.t(170, 160, v.t || '', 'ta');
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 80, et: e }));

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Buses y trenes: con «y» cada bus se une con cada tren; con «o» se escoge uno solo entre todos.
  const eleccion = (v, K) => {
    const YB = i => 48 + 34 * i, YT = j => 30 + 27 * j;
    let h = '', l = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) l += K.f(clip(v.y * 24 - (i * 6 + j)), K.l(80, YB(i) + 11, 260, YT(j) + 11, 'lm'));
    h += K.f(clip(v.y * 2), l);
    let m = K.t(55, 20, 'buses', 'ta') + K.t(285, 20, 'trenes', 'tg');
    for (let i = 0; i < 4; i++) m += K.r(30, YB(i), 50, 22, 'fa', 6) + K.t(55, YB(i) + 16, `B${i + 1}`, 's') + K.c(40, YB(i) + 23, 3, 'fk') + K.c(70, YB(i) + 23, 3, 'fk');
    for (let j = 0; j < 6; j++) m += K.r(260, YT(j), 50, 22, 'fg', 6) + K.t(285, YT(j) + 16, `T${j + 1}`, 's');
    h += K.f(v.a, m);
    h += K.f(2 * v.y - 1, K.r(122, 76, 96, 32, 'fc', 10) + K.t(170, 98, '24 viajes', 'b ta'));
    h += K.f(v.o, `<rect class="xl lg d gr" x="20" y="28" width="70" height="154" rx="12"/><rect class="xl lg d gr" x="250" y="24" width="70" height="170" rx="12"/>` + K.t(170, 86, '10 opciones', 'b tg') + K.t(170, 110, 'eliges una', 's tm') +
      VV.flecha(150, 124, 92, YB(1) + 11, 'lg gr', { fluye: true }) + VV.punto(82, YB(1) + 11, 'fG', 5));
    h += K.f(v.q, VV.chip(88, 209, 'y: 4 · 6 = 24', 'fa') + VV.chip(252, 209, 'o: 4 + 6 = 10', 'fg'));
    return h + K.f(v.r, K.t(170, 236, '«y» multiplica · «o» suma', 'b'));
  };
  // Cuatro situaciones en las que dos cosas cambian de lugar: ¿resulta otra cosa o la misma?
  const cambia = (v, K) => {
    const P = [[6, 4], [176, 4], [6, 116], [176, 116]], keys = [v.a, v.b, v.c, v.d];
    const nom = ['oro y plata', 'dos sabores', 'clave de 3', 'equipo de 4'], importa = [true, false, true, false];
    let h = '';
    P.forEach(([x, y], i) => {
      const cx = x + 79, cy = y + 46, t = clip(keys[i]), sube = Math.sin(Math.PI * t);
      h += K.r(x, y, 158, 106, 'fc', 12) + K.t(cx, y + 16, nom[i], 's');
      if (i === 0) {
        h += K.r(cx - 42, cy + 4, 36, 22, 'fg', 4) + K.r(cx + 6, cy + 10, 36, 16, 'fz', 3) + K.t(cx - 24, cy + 20, '1.º', 's') + K.t(cx + 24, cy + 22, '2.º', 's');
        h += VV.bola(cx - 24 + 48 * t, cy - 6 - 8 * sube, 9, 'fa', 'A') + VV.bola(cx + 24 - 48 * t, cy - 6 + 12 * sube, 9, 'ff', 'B');
      } else if (i === 1) {
        h += K.p([[cx - 20, cy + 4], [cx + 20, cy + 4], [cx + 13, cy + 28], [cx - 13, cy + 28]], 'fa') +
          K.c(cx + 20 * sube, cy - 3 - 15 * t, 9, 'fG') + K.c(cx - 20 * sube, cy - 18 + 15 * t, 9, 'fF');
      } else if (i === 2) {
        [['1', -34 + 68 * t, -22 * sube], ['2', 0, 0], ['3', 34 - 68 * t, 22 * sube]].forEach(([d, dx, dy]) => { h += K.r(cx + dx - 12, cy - 4 + dy, 24, 20, 'fa', 5) + K.t(cx + dx, cy + 12 + dy, d, 'b'); });
      } else {
        ['A', 'B', 'C', 'D'].forEach((n, k) => { const [px, py] = K.at(cx, cy + 2, 17, 90 * k + 180 * t); h += VV.bola(px, py, 9, 'fg', n); });
      }
      const dice = v.e > 0.5 ? (importa[i] ? 'permutación' : 'combinación') : importa[i] ? 'importa' : 'no importa';
      h += K.f(2 * t - 1, VV.chip(cx, y + 89, dice, importa[i] ? 'ff' : 'fa'));
    });
    return h;
  };
  // Siete corredoras y tres puestos: cada puesto que se llena deja una opción menos.
  const podio = (v, K) => {
    const X = i => 41 + 43 * i, sube = { 3: [170, 118, v.a], 1: [90, 134, v.b], 5: [250, 144, v.c] };
    let h = K.r(60, 150, 60, 42, 'fc', 5) + K.r(140, 134, 60, 58, 'fg', 5) + K.r(220, 160, 60, 32, 'ff', 5) + K.t(90, 208, 'plata', 's tm') + K.t(170, 208, 'oro', 's tm') + K.t(250, 208, 'bronce', 's tm');
    h += K.f(2 * v.a - 1, K.t(170, 172, '7', 'B')) + K.f(2 * v.b - 1, K.t(90, 180, '6', 'B')) + K.f(2 * v.c - 1, K.t(250, 184, '5', 'B'));
    const quedan = 7 - [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 7; i++) { const s = sube[i], t = s ? clip(s[2]) : 0; h += K.f(v.r, VV.bola(mez(X(i), s ? s[0] : 0, t), mez(52, s ? s[1] : 0, t), 13, t > 0.5 ? 'fa' : 'fc', i + 1)); }
    h += K.f(v.r * (1 - 2 * v.t), K.t(14, 94, `quedan ${quedan}`, 's tm', 'start'));
    return h + K.f(v.t, K.t(170, 22, '7 · 6 · 5 = 210', 'b to'));
  };
  // Tres personas en seis órdenes son un solo grupo; por eso se divide.
  const seisUno = (v, K) => {
    const ORD = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'];
    let h = K.f(v.g, ['A', 'B', 'C'].map((n, i) => VV.bola(136 + 34 * i, 22, 13, ['fa', 'fg', 'ff'][i], n)).join(''));
    ORD.forEach((s, i) => { const x = 70 + 100 * (i % 3), y = 50 + 36 * Math.floor(i / 3); h += K.f(clip(v.o * 6 - i), K.r(x - 34, y, 68, 28, v.s > 0.5 ? 'fa' : 'fc', 7) + K.t(x, y + 20, s, 'b')); });
    h += K.f(v.s, `<rect class="xl lg d gr" x="24" y="42" width="292" height="80" rx="22"/>` + K.t(170, 140, 'un solo grupo: 6 órdenes', 'tg'));
    let b = '';
    for (let i = 0; i < 35; i++) b += K.f(clip(v.n * 35 - i), K.r(31 + 8 * i, 152, 6, 18, 'fa', 2));
    h += K.f(v.n, b + K.t(170, 190, '210 ÷ 6 = 35 grupos', 'ta'));
    let d = '';
    for (let i = 0; i < 7; i++) d += K.c(74 + 32 * i, 214, 9, i < 5 ? 'fA' : 'fG');
    return h + K.f(v.m, d + `<rect class="xl la" x="60" y="201" width="156" height="26" rx="13"/>` + K.t(170, 246, 'escoger 5 es dejar 2: 21', 'tg'));
  };
  // Las caras del dado que sirven se encienden y la marca se mueve entre 0 y 1.
  const dado = (v, K) => {
    const PIP = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    let h = '';
    PIP.forEach((l, i) => {
      const x = 45 + 50 * i, f = Math.max(i === 2 ? v.tres : 0, i % 2 ? v.par : 0, v.all);
      h += K.f(v.d, K.r(x - 20, 24, 40, 40, 'fc', 9) + K.f(f, K.r(x - 20, 24, 40, 40, 'fa', 9)) + l.map(([a, b]) => K.c(x + 10 * a, 44 + 10 * b, 3.4, 'fk')).join(''));
    });
    h += K.l(40, 142, 300, 142, 'gr') + [0, 1 / 6, 1 / 3, 0.5, 2 / 3, 5 / 6, 1].map(t => K.l(40 + 260 * t, 136, 40 + 260 * t, 148, 'lm')).join('');
    h += K.t(40, 168, '0', 'b') + K.t(300, 168, '1', 'b') + K.t(14, 188, 'imposible', 's tm', 'start') + K.t(326, 188, 'seguro', 's tm', 'end');
    const dice = v.all > 0.5 ? 'menos de 7: 1' : v.par > 0.5 ? 'par: 1/2' : v.tres > 0.5 ? 'un 3: 1/6' : 'un 7: 0';
    const x = 40 + 260 * v.m;
    return h + K.f(v.q, VV.flecha(Math.max(70, Math.min(270, x)), 112, x, 132, 'la') + VV.chip(Math.max(70, Math.min(270, x)), 98, dice, 'fa') + VV.punto(x, 142));
  };
  // Lo contrario completa el 100 %; con dos dados se cuentan las parejas de cada suma.
  const parejas = (v, K) => {
    let h = K.f(v.a, K.r(20, 14, 90, 24, 'fa', 6) + K.r(110, 14, 210, 24, 'fg', 6) + K.t(65, 31, 'llueve 30 %', 's') + K.t(215, 31, 'no llueve 70 %', 's'));
    let g = '';
    for (let a = 1; a <= 6; a++) {
      g += K.t(40 + 23 * a - 12, 56, a, 's ta') + K.t(30, 61 + 23 * a - 7, a, 's tg');
      for (let b = 1; b <= 6; b++) {
        const x = 40 + 23 * (a - 1), y = 62 + 23 * (b - 1), s = a + b;
        g += K.r(x, y, 21, 21, 'fc', 4) + (s === 3 ? K.f(v.s3, K.r(x, y, 21, 21, 'fA', 4)) : '') + (s === 2 ? K.f(v.s2, K.r(x, y, 21, 21, 'fG', 4)) : '') + (s === 7 ? K.f(v.c, K.r(x, y, 21, 21, 'ff', 4)) : '');
      }
    }
    h += K.f(v.g, g + K.t(194, 76, '36 parejas', 'b', 'start'));
    h += K.f(v.s3, K.t(194, 102, 'suma 3: 2 de 36', 's ta', 'start')) + K.f(v.s2, K.t(194, 124, 'suma 2: 1 de 36', 's tg', 'start'));
    let b = K.l(196, 192, 320, 192, 'lm');
    [[2, 1, 'fG'], [3, 2, 'fA'], [7, 6, 'ff']].forEach(([s, n, t], i) => { const x = 214 + 42 * i; b += K.r(x - 12, 192 - 8 * n * clip(v.c), 24, 8 * n * clip(v.c), t, 3) + K.t(x, 210, `${s}`, 's tm'); });
    b += K.t(298, 138, '6 de 36', 's tf');
    return h + K.f(v.c, b);
  };
  // Veinte personas; el lazo encierra a quienes cuentan como total y se pintan las que sirven.
  const entre = (v, K) => {
    const X = i => 82 + 24 * i, borde = n => 70 + 24 * n, rt = borde(v.rt), rb = borde(v.rb), medio = 76, bajo = 76 + 50 * clip(v.bt), f = Math.round(v.f);
    let h = '';
    for (let fil = 0; fil < 2; fil++) {
      h += K.t(8, 56 + 50 * fil, fil ? 'hombres' : 'mujeres', 's tm', 'start');
      for (let i = 0; i < 10; i++) {
        const gafas = i < (fil ? 2 : 4), dentro = fil ? v.bt > 0.5 && i + 0.5 < v.rb : i + 0.5 < v.rt, sirve = f === 0 ? !fil : f === 1 ? gafas : !fil && gafas;
        let p = K.c(X(i), 52 + 50 * fil, 9, sirve && dentro ? (f === 1 ? 'fG' : 'fA') : 'fc');
        if (gafas) p += `<circle class="xl" cx="${X(i) - 4}" cy="${49 + 50 * fil}" r="3.4"/><circle class="xl" cx="${X(i) + 4}" cy="${49 + 50 * fil}" r="3.4"/>`;
        h += K.f(v.g * (dentro ? 1 : 0.3), p);
      }
    }
    h += K.f(v.g, K.pl([[70, 30], [rt, 30], [rt, medio], [rb, medio], [rb, bajo], [70, bajo], [70, 30]], 'lf gr'));
    const [frac, dice] = v.s > 0.5 ? ['4/10  y  4/6', 'el mismo 4, otro total'] : f === 0 ? ['10/20', 'entre todos: mujer'] : f === 1 ? ['6/20', 'entre todos: con gafas'] : v.rt > 7 ? ['4/10', 'entre las mujeres: gafas'] : ['4/6', 'entre los de gafas: mujer'];
    return h + K.f(v.g, K.t(170, 164, frac, 'B ta') + K.t(170, 192, dice, v.s > 0.5 ? 'tg' : 'tm'));
  };
  // Un cuadrado de área 1: las columnas son lo que hace A y las franjas, lo que hace B.
  const cuadro = (v, K) => {
    let h = K.f(v.i, K.r(96, 34, 160, 152, 'fc', 4));
    h += K.f(v.d, K.r(96, 34, 80, 152, 'fa', 3) + K.r(176, 34, 80, 38, 'fa', 3) + K.t(88, 100, 'alguno:', 's ta', 'end') + K.t(300, 70, '5/8', 'B ta'));
    h += K.f(v.c, K.r(176, 72, 80, 114, 'ff', 3) + K.t(300, 134, '3/8', 'B tf') + K.t(300, 156, 'ninguno', 's tf'));
    h += K.f(v.e, K.r(96, 34, 80, 38, 'fG', 3) + K.t(170, 214, 'aquí aciertan los dos: se contaría doble', 's tg'));
    let l = K.l(176, 34, 176, 186, '');
    for (let k = 1; k < 4; k++) l += K.l(96, 34 + 38 * k, 256, 34 + 38 * k, k === 1 ? '' : 'lm');
    return h + K.f(v.i, l) + K.f(v.a, K.t(136, 24, 'A acierta', 's') + K.t(216, 24, 'A falla', 's') + K.t(88, 57, 'B acierta', 's', 'end') + K.t(88, 133, 'B falla', 's', 'end'));
  };

  xpLec('icf-ma-azar-1', [
    ['Y multiplica',
      xpMira('dibujo', 'Empecemos por la idea: si haces una cosa **y además** otra, los casos se multiplican.', { dib: arbol, v: { a: 2, b: 3, f: 0, t: '' }, alto: 212 }, [
        ['Dos camisas: dos ramas.', {}],
        ['Con cada camisa van tres pantalones.', { f: 1 }],
        ['Son seis pintas: cada rama se abre en tres.', { t: '2 · 3 = 6' }, '$2 \\cdot 3 = 6$'],
        ['Con tres camisas habría nueve.', { a: 3, t: '3 · 3 = 9' }, '$3 \\cdot 3 = 9$'],
        ['No se suma: cada una va con cada una.', {}],
      ], 'Una cosa y además otra: se multiplica.'),
      xpHaz('dibujo', 'Hay 3 sopas. Mueve los jugos hasta que haya **15** almuerzos de sopa y jugo.', { dib: (v, K) => arbol({ a: 3, b: v.b, f: 1 }, K), v: { b: 2 }, metas: { b: 5 }, alto: 260, manijas: [{ k: 'b', min: 1, max: 7, paso: 1, et: 'jugos' }], lee: v => `$3 \\cdot ${v.b} = ${3 * v.b}$`, dice: () => 'Cada sopa va con cada jugo.' }, '$3 \\cdot 5 = 15$.')],
    ['O suma',
      xpMira('dibujo', 'Segunda idea: si escoges **una sola** cosa, los casos se suman.', { dib: eleccion, v: { a: 0, y: 0, o: 0, q: 0, r: 0 }, alto: 244 }, [
        ['Hay 4 buses y 6 trenes.', { a: 1 }],
        ['Ir en bus y volver en tren: dos decisiones.', { y: 1 }, '$4 \\cdot 6 = 24$'],
        ['Ir en bus o en tren: una sola decisión.', { y: 0, o: 1 }, '$4 + 6 = 10$'],
        ['Pregúntate si al final tienes una cosa o dos.', { q: 1 }],
        ['Y multiplica; o, escogiendo una sola, suma.', { r: 1 }],
      ], 'Dos decisiones se multiplican; una sola elección entre grupos se suma.'),
      xpHaz('fichas', '6 libros y 3 revistas. Pon cuántas maneras hay de llevar un libro **y** una revista, y de llevar **una sola** cosa.', { slots: fila('libro y revista', 'una sola'), fichas: ['18', '9', '63', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'La primera son dos decisiones; la segunda, una.' }, '$6 \\cdot 3 = 18$ y $6 + 3 = 9$.')],
    ['Lo que se cuenta dos veces',
      xpMira('dibujo', 'Tercera idea: lo que está en **los dos** grupos se cuenta una sola vez.', { dib: venn, v: { a: 12, b: 8, m: 4, f: 0, t: '' }, alto: 204 }, [
        ['A nadar van 16 y a correr 12.', { t: '16 nadan · 12 corren' }],
        ['Pero 4 hacen las dos cosas: están en el centro.', { f: 1 }],
        ['Solo nadan 12 y solo corren 8.', {}, '$16 - 4 = 12 \\quad 12 - 4 = 8$'],
        ['Si sumas 16 y 12, los 4 entran dos veces.', { t: '16 + 12 = 28' }, '$16 + 12 = 28$'],
        ['Por eso se quitan una vez: son 24.', { t: '28 − 4 = 24' }, '$28 - 4 = 24$'],
      ], 'Alguno = suma de los dos grupos − los que están en ambos.'),
      xpHaz('fichas', '10 cantan, 7 bailan y 3 hacen las dos. Pon cuántos solo cantan y cuántos hacen alguna.', { slots: fila('solo cantan', 'alguna'), fichas: ['7', '14', '17', '13', '20'], meta: ['7', '14'], alto: 96, pista: 'Quita los 3 a los que cantan; y a la suma, una sola vez.' }, '$10 - 3 = 7$ y $10 + 7 - 3 = 14$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una clave lleva una vocal y luego dos dígitos que pueden repetirse. Pon las opciones de cada casilla y el total.', { slots: fila('vocal', 'dígito', 'dígito', 'total').map(s => ({ ...s, w: 62 })), fichas: ['5', '10', '10', '500', '9', '450', '25'], meta: ['5', '10', '10', '500'], alto: 96, pista: 'Los dígitos se pueden repetir: no se pierde ninguno.' }, '$5 \\cdot 10 \\cdot 10 = 500$.')],
  ], 'Y multiplica, o suma, y lo repetido se quita una vez.');

  xpLec('icf-ma-azar-2', [
    ['¿Importa el orden?',
      xpMira('dibujo', 'Empecemos por la idea: cambia dos de lugar y mira si el resultado **es otro**.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Si cambias oro y plata, gana otro: importa.', { a: 1 }],
        ['Mango y mora o mora y mango: el mismo vaso.', { b: 1 }],
        ['123 no abre lo que abre 321.', { c: 1 }],
        ['El equipo es el mismo aunque los nombres estén al revés.', { d: 1 }],
        ['Con orden es permutación; sin orden, combinación.', { e: 1 }],
      ], 'Cambia el orden: si sale otra cosa, importa.'),
      xpHaz('hoja', 'Subraya los **dos** casos en que el orden **no** importa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Escoger tres cartas para quedarse'], ['Presidenta y secretaria'], ['Dos amigos para ir al cine'], ['Las letras de una placa']], pista: 'En alguno, cambiar de lugar cambia el resultado.' }, 'Las cartas y los amigos son los mismos.')],
    ['Con orden',
      xpMira('dibujo', 'Segunda idea: con orden, cada puesto **gasta** una opción.', { dib: podio, v: { r: 0, a: 0, b: 0, c: 0, t: 0 }, alto: 214 }, [
        ['Siete corredoras y tres medallas.', { r: 1 }],
        ['Para el oro hay siete.', { a: 1 }],
        ['Para la plata quedan seis.', { b: 1 }],
        ['Para el bronce, cinco.', { c: 1 }],
        ['Se multiplican: 210 podios.', { t: 1 }, '$7 \\cdot 6 \\cdot 5 = 210$'],
      ], 'Con orden: n por (n − 1) por… tantas veces como puestos.'),
      xpHaz('fichas', '9 personas, capitán y portero. Pon las opciones de cada puesto y el total.', { slots: fila('capitán', 'portero', 'total'), fichas: ['9', '8', '72', '81', '36', '17'], meta: ['9', '8', '72'], alto: 96, pista: 'Quien es capitán ya no puede ser portero.' }, '$9 \\cdot 8 = 72$.')],
    ['Sin orden se divide',
      xpMira('dibujo', 'Tercera idea: sin orden, cada grupo se contó **varias veces**.', { dib: seisUno, v: { g: 0, o: 0, s: 0, n: 0, m: 0 }, alto: 252 }, [
        ['Escoge a Ana, Beto y Caro.', { g: 1 }],
        ['Contando con orden aparecen seis veces.', { o: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
        ['Pero es el mismo grupo.', { s: 1 }],
        ['Con 7 personas: 210 con orden, entre 6.', { n: 1 }, '$210 \\div 6 = 35$'],
        ['Y escoger 5 de 7 es lo mismo que dejar 2.', { m: 1 }, '$\\tfrac{7 \\cdot 6}{2} = 21$'],
      ], 'Sin orden: cuenta con orden y divide entre los órdenes del grupo.'),
      xpHaz('fichas', 'De 6 personas se escogen 2 sin orden. Pon las parejas con orden y sin orden.', { slots: fila('con orden', 'sin orden'), fichas: ['30', '15', '12', '36', '60'], meta: ['30', '15'], alto: 96, pista: 'Cada pareja salió dos veces.' }, '$6 \\cdot 5 = 30$ y $30 \\div 2 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '4 médicas y 3 enfermeros; se escogen 2 médicas y 1 enfermero. Pon cada elección y el total.', { slots: fila('médicas', 'enfermero', 'total'), fichas: ['6', '3', '18', '12', '9', '35'], meta: ['6', '3', '18'], alto: 96, pista: 'Las médicas van sin orden: 4 por 3 entre 2.' }, '$6 \\cdot 3 = 18$.')],
  ], 'Orden, puestos y división: esas tres preguntas bastan.');

  xpLec('icf-ma-azar-3', [
    ['Favorables entre posibles',
      xpMira('dibujo', 'Empecemos por la idea: la probabilidad es **qué parte** de los casos sirve.', { dib: bolsa, v: { n: 8, k: 2, t: '' }, alto: 176 }, [
        ['Ocho bolas; dos de un color.', {}],
        ['Sirven dos de ocho: un cuarto.', { t: '2 de 8' }, '$\\tfrac28 = \\tfrac14$'],
        ['Con cuatro de ocho, la mitad.', { k: 4, t: '4 de 8' }, '$\\tfrac48 = \\tfrac12$'],
        ['Cuatro de dieciséis: otra vez un cuarto.', { n: 16, t: '4 de 16' }, '$\\tfrac{4}{16} = \\tfrac14$'],
        ['Más favorables no es más probable: mira el total.', {}],
      ], 'Favorables entre posibles; y se compara la parte, no la cantidad.'),
      xpHaz('dibujo', 'Hay 12 bolas. Mueve las del color hasta que su probabilidad sea $\\tfrac13$.', { dib: (v, K) => bolsa({ n: 12, k: v.k }, K), v: { k: 1 }, metas: { k: 4 }, alto: 220, manijas: [{ k: 'k', min: 0, max: 12, paso: 1, et: 'del color' }], lee: v => `$\\tfrac{${v.k}}{12}$`, dice: () => 'Un tercio de doce.' }, '$\\tfrac{4}{12} = \\tfrac13$.')],
    ['De 0 a 1',
      xpMira('dibujo', 'Segunda idea: va de **0** (imposible) a **1** (seguro).', { dib: dado, v: { d: 0, q: 0, m: 0, tres: 0, par: 0, all: 0 }, alto: 196 }, [
        ['Un dado de seis caras.', { d: 1 }],
        ['Que salga 7 es imposible.', { q: 1 }],
        ['Que salga 3: una de seis.', { m: 0.1667, tres: 1 }],
        ['Que salga par: tres de seis.', { m: 0.5, tres: 0, par: 1 }],
        ['Menor que 7: siempre.', { m: 1, par: 0, all: 1 }],
      ], 'Nunca es negativa ni pasa de 1.'),
      xpHaz('fichas', 'Una tarjeta del 1 al 5. Pon la probabilidad de que sea mayor que 3 y de que sea mayor que 5.', { slots: fila('mayor que 3', 'mayor que 5'), fichas: ['2/5', '0', '3/5', '1', '5/2'], meta: ['2/5', '0'], alto: 96, pista: 'Cuenta las que sirven: el 3 no es mayor que 3.' }, 'Sirven el 4 y el 5; mayor que 5 no hay.')],
    ['Lo contrario y dos dados',
      xpMira('dibujo', 'Tercera idea: lo que pasa y lo que no **completan 1**; con dos dados se cuentan **parejas**.', { dib: parejas, v: { a: 0, g: 0, s3: 0, s2: 0, c: 0 }, alto: 216 }, [
        ['Si llueve con 30 %, no llueve con 70 %.', { a: 1 }],
        ['Dos dados: 36 parejas ordenadas.', { g: 1 }, '$6 \\cdot 6 = 36$'],
        ['La suma 3 sale de dos parejas.', { s3: 1 }],
        ['La suma 2, de una sola.', { s2: 1 }],
        ['Por eso no todas las sumas son igual de fáciles.', { c: 1 }],
      ], 'Contrario: 1 menos. Dos dados: 36 parejas ordenadas.'),
      xpHaz('fichas', 'Pon en cuántas parejas la suma es 4 y la probabilidad de que **no** sea 4.', { slots: fila('parejas', 'no es 4'), fichas: ['3', '33/36', '2', '3/36', '1/11'], meta: ['3', '33/36'], alto: 96, pista: 'Busca las parejas ordenadas, como (1, 3), y réstalas de 36.' }, 'Tres parejas; las otras 33 no.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Urna A: 3 rojas de 6. Urna B: 4 rojas de 10. Pon la probabilidad de roja en cada una.', { slots: fila('urna A', 'urna B'), fichas: ['1/2', '2/5', '3/4', '1/3', '4/6'], meta: ['1/2', '2/5'], alto: 96, pista: 'Divide entre todas las bolas de su urna.' }, 'B tiene más rojas, pero A es más probable.')],
  ], 'Parte del total, entre 0 y 1, y lo contrario completa.');

  xpLec('icf-ma-azar-4', [
    ['¿Sobre quiénes?',
      xpMira('dibujo', 'Empecemos por la idea: la pregunta dice **entre quiénes** se escoge.', { dib: entre, v: { g: 0, rt: 10, rb: 10, bt: 1, f: 0, s: 0 }, alto: 200 }, [
        ['Entre todos, la probabilidad de una mujer es 10 de 20.', { g: 1 }, '$\\tfrac{10}{20}$'],
        ['Entre todos, con gafas: 6 de 20.', { f: 1 }, '$\\tfrac{6}{20}$'],
        ['Entre las mujeres, con gafas: 4 de 10.', { f: 2, bt: 0 }, '$\\tfrac{4}{10}$'],
        ['Entre los de gafas, mujer: 4 de 6.', { rt: 4, rb: 2, bt: 1 }, '$\\tfrac46$'],
        ['El mismo 4, sobre totales distintos.', { s: 1 }],
      ], 'Primero di entre quiénes se escoge: ese es el total.'),
      xpHaz('fichas', 'De 30 trabajan 12 de noche; de esos, 3 en moto. Pon la de moto **entre los de la noche** y la de noche **entre todos**.', { slots: fila('moto | noche', 'noche'), fichas: ['1/4', '2/5', '1/10', '3/30', '12/3'], meta: ['1/4', '2/5'], alto: 96, pista: 'La primera se divide entre 12.' }, '$\\tfrac{3}{12} = \\tfrac14$ y $\\tfrac{12}{30} = \\tfrac25$.')],
    ['Con o sin devolver',
      xpMira('dibujo', 'Segunda idea: si no se devuelve, la **segunda vez** cambia.', { dib: bolsa, v: { n: 5, k: 3, t: '' }, alto: 176 }, [
        ['Tres naranjas de cinco.', { t: '3/5' }],
        ['Saco una y la devuelvo: sigue igual.', { t: 'otra vez 3/5' }, '$\\tfrac35 \\cdot \\tfrac35$'],
        ['Saco una naranja y la guardo.', { n: 4, k: 2, t: 'quedan 2 de 4' }],
        ['Ahora la segunda es 2 de 4.', {}, '$\\tfrac35 \\cdot \\tfrac24$'],
        ['Cambian los dos números: las que sirven y el total.', {}],
      ], 'Sin devolver hay una menos en el total, y quizá una menos que sirve.'),
      xpHaz('fichas', '4 rojas y 4 blancas. Sale una roja y **no** se devuelve. Pon la probabilidad de otra roja y de blanca.', { slots: fila('otra roja', 'blanca'), fichas: ['3/7', '4/7', '4/8', '3/8', '1/2'], meta: ['3/7', '4/7'], alto: 96, pista: 'Quedan 7 bolas.' }, 'Quedan 3 rojas y 4 blancas de 7.')],
    ['Al menos uno',
      xpMira('dibujo', 'Tercera idea: «al menos uno» es **todo menos ninguno**.', { dib: cuadro, v: { i: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Uno acierta con un medio y otro con un cuarto.', { i: 1 }],
        ['Fallan con un medio y tres cuartos.', { a: 1 }],
        ['Que fallen los dos: se multiplica.', { c: 1 }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
        ['Lo demás es que acierte alguno.', { d: 1 }, '$1 - \\tfrac38 = \\tfrac58$'],
        ['Sumar los aciertos contaría dos veces cuando aciertan ambos.', { e: 1 }],
      ], 'Alguno = 1 − ninguno.'),
      xpHaz('fichas', 'Dos focos fallan con 1/3 cada uno, sin afectarse. Pon la de que fallen ambos y la de que alguno sirva.', { slots: fila('fallan ambos', 'alguno sirve'), fichas: ['1/9', '8/9', '2/3', '4/9', '1/6'], meta: ['1/9', '8/9'], alto: 96, pista: 'Multiplica los fallos y réstalo de 1.' }, '$\\tfrac13 \\cdot \\tfrac13 = \\tfrac19$ y $1 - \\tfrac19$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '2 verdes y 4 azules; se sacan dos **sin devolver**. Pon la de azul primero y la de dos azules.', { slots: fila('1.ª azul', 'dos azules'), fichas: ['2/3', '2/5', '4/9', '3/5', '7/6'], meta: ['2/3', '2/5'], alto: 96, pista: 'Después de una azul quedan cinco bolas: ¿cuántas son azules?' }, '$\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
  ], 'Entre quiénes, qué queda y todo menos ninguno.');
}
;
//#archivo js/explora-icf-ma-3-pasos.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde contar
// parejas en una tabla, ordenar en fila, qué es la probabilidad y cómo se lee una tabla con totales, hasta las trampas que más
// salen (sumar en vez de multiplicar, contar con orden lo que no lo tiene, casos que no son igual de probables, el total equivocado).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Bolsa: k rojas (de color) entre n bolas.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 50 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fc')).join('') + K.t(170, 150, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const camisa = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${[[-14, -9], [-6, -13], [0, -8], [6, -13], [14, -9], [10, -2], [7, -3], [7, 13], [-7, 13], [-7, -3], [-10, -2]].map(([a, b]) => `${XPK.n(x + a * e)} ${XPK.n(y + b * e)}`).join(' L')} Z"/>`;
  const gorra = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Q${XPK.n(x - 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x)} ${XPK.n(y - 11 * e)} Q${XPK.n(x + 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x + 12 * e)} ${XPK.n(y + 5 * e)} L${XPK.n(x + 19 * e)} ${XPK.n(y + 8 * e)} L${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Z"/>`;
  // Camisas en las filas y gorras en las columnas: cada casilla es una pinta.
  const combos = (v, K) => {
    const CX = c => 180 + 84 * c, FY = f => 96 + 44 * f, ropa = ['ff', 'fa', 'fg'], cubre = ['fk', 'fM'];
    let h = '';
    h += K.f(v.h, K.r(10, FY(0) - 21, 306, 42, 'fg', 10) + K.r(CX(0) - 40, 16, 80, 204, 'fa', 10));
    for (let f = 0; f < 3; f++) for (let c = 0; c < 2; c++) {
      const k = f * 2 + c;
      h += K.f(v.g, K.r(CX(c) - 37, FY(f) - 19, 74, 38, 'fc', 8)) + K.f(clip(v.n - k), camisa(CX(c) - 15, FY(f), ropa[f]) + gorra(CX(c) + 14, FY(f), cubre[c], 0.9));
    }
    h += K.f(v.i, ['gorra 1', 'gorra 2'].map((n, c) => gorra(CX(c) - 3, 40, cubre[c]) + K.t(CX(c), 66, n, 's')).join('') +
      ['naranja', 'azul', 'dorada'].map((n, f) => K.t(18, FY(f) + 4, n, 's', 'start') + camisa(96, FY(f), ropa[f])).join(''));
    h += K.f(v.g * (1 - 2 * v.i), K.t(170, 40, 'filas por columnas', 'tm'));
    h += K.f(v.n, K.t(60, 44, `pintas: ${Math.round(v.n)}`, 'b ta'));
    return h + K.f(v.x, K.t(170, 238, '3 · 2 = 6', 'b to'));
  };
  // Una clave de tres dígitos: al quitar el 7 de cada rueda quedan las que no tienen ninguno.
  const clave7 = (v, K) => {
    const sin = v.x > 0.5;
    let h = '';
    [66, 170, 274].forEach(cx => {
      let s = K.r(cx - 46, 14, 92, 62, 'fc', 10);
      s += K.f(1 - 2 * v.t, K.t(cx, 55, '?', 'B tm'));
      let d = '';
      for (let k = 0; k < 10; k++) { const x = cx - 32 + 16 * (k % 5), y = 40 + 24 * Math.floor(k / 5); d += (k === 7 ? K.f(v.x, K.r(x - 8, y - 14, 16, 19, 'ff', 4)) : '') + K.t(x, y, k, 's') + (k === 7 ? K.f(v.x, K.l(x - 8, y + 5, x + 8, y - 14, 'lf gr')) : ''); }
      h += K.f(v.s, s + K.f(2 * v.t - 1, d + K.t(cx, 94, `${sin ? 9 : 10} opciones`, `s ${sin ? 'tf' : 'ta'}`)));
    });
    h += K.f(v.e * (1 - 2 * v.t), VV.chip(70, 118, '7 2 5', 'fa') + VV.chip(170, 118, '4 7 7', 'fg') + VV.chip(270, 118, '7 7 7', 'ff') + K.t(170, 154, 'un 7, dos o tres: muchos casos', 's tm'));
    h += K.f(2 * v.t - 1, K.t(170, 122, sin ? 'sin 7: 9 · 9 · 9 = 729' : 'todas: 10 · 10 · 10 = 1 000', `b ${sin ? 'tf' : 'ta'}`));
    h += K.f(v.d, K.r(30, 146, 280, 24, 'fc', 6) + K.r(234, 146, 76, 24, 'fF', 6) + K.t(132, 188, '729 sin ningún 7', 's tm') + K.t(272, 188, '271 con 7', 's tf'));
    return h + K.f(v.a, `<rect class="xl lg gr" x="231" y="142" width="82" height="32" rx="8"/>` + K.t(170, 216, '1 000 − 729 = 271', 'b to'));
  };
  // Tres libros pasan a tres puestos: cada vez queda una opción menos.
  const estante = (v, K) => {
    const X = i => 90 + 80 * i, sube = [v.a, v.b, v.c], puestos = sube.filter(x => x > 0.5).length;
    let h = K.f(v.s, [0, 1, 2].map(i => `<rect class="xl lm d" x="${X(i) - 18}" y="38" width="36" height="66" rx="5"/>`).join('') + K.l(52, 108, 288, 108, 'gr'));
    h += K.f(v.a, K.t(X(0), 28, '3', 'b ta')) + K.f(v.b, K.t(X(1), 28, '2', 'b tg')) + K.f(v.c, K.t(X(2), 28, '1', 'b tf'));
    h += K.f(v.l * (1 - 2 * v.g), K.l(52, 200, 288, 200, 'lm'));
    [0, 1, 2].forEach(i => { const y = mez(142, 42, sube[i]); h += K.f(v.l, K.r(X(i) - 14, y, 28, 56, ['fa', 'fg', 'ff'][i], 5) + K.t(X(i), y + 34, 'ABC'[i], 'b')); });
    h += K.f(v.l * (1 - 2 * v.c), K.t(34, 130, `quedan ${3 - puestos}`, 's tm', 'start'));
    h += K.f(2 * v.c - 1, K.t(170, 134, v.g > 0.5 ? '3! = 3 · 2 · 1 = 6' : '3 · 2 · 1 = 6', 'b to'));
    let o = '';
    ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'].forEach((s, k) => {
      const x = 70 + 100 * (k % 3), y = 148 + 28 * Math.floor(k / 3);
      let m = '';
      [...s].forEach((n, i) => { m += K.r(x - 33 + 23 * i, y, 20, 22, ['fa', 'fg', 'ff']['ABC'.indexOf(n)], 4) + K.t(x - 23 + 23 * i, y + 16, n, 's'); });
      o += K.f(clip(v.g * 6 - k), m);
    });
    return h + o;
  };
  // Cinco amigos en fila: primero uno fijo; después dos amarrados como un bloque.
  const amarrados = (v, K) => {
    const X = s => 50 + 60 * s, t = clip(v.sw), arco = 17 * Math.sin(Math.PI * t), Y = 84;
    let h = K.f(v.l, `<rect class="xl lg gr" x="${X(0) - 22}" y="${Y - 24}" width="44" height="48" rx="8"/>` + K.t(X(0), 132, 'fija', 's tg') + K.l(92, 116, 308, 116, 'la') + K.t(200, 136, '4! = 24', 'b ta'));
    h += K.f(v.j, `<rect class="xf fg" x="22" y="${Y - 34}" width="116" height="68" rx="30"/>` + K.t(80, 40, 'bloque', 's tg'));
    h += K.f(v.n, VV.bola(X(1) - 60 * t, Y - arco, 16, 'fa', 'A') + VV.bola(X(0) + 60 * t, Y + arco, 16, 'ff', 'B') + ['C', 'D', 'E'].map((n, i) => VV.bola(X(i + 2), Y, 16, 'fc', n)).join(''));
    h += K.f(v.k, [80, 170, 230, 290].map((x, i) => K.t(x, 140, `pieza ${i + 1}`, 's tm')).join('') + K.t(170, 164, '4 piezas: 4! = 24', 'b ta'));
    h += K.f(v.j * (1 - v.sw), K.t(80, 20, 'dentro: 2 maneras', 's tg'));
    return h + K.f(v.t, K.t(170, 202, '24 · 2 = 48', 'B to'));
  };
  // Dos monedas distintas: cuatro casos igual de fáciles.
  const monedas = (v, K) => {
    const moneda = (x, y, r, cara, tono) => K.c(x, y, r, tono) + K.c(x, y, r * 0.72, 'fn') + K.t(x, y + (r > 18 ? 6 : 4), cara, r > 18 ? 'b' : 's');
    let h = K.f(v.c, `<g class="xv-flota">${moneda(130, 42, 24, 'C', v.d > 0.5 ? 'fa' : 'fc')}</g><g class="xv-flota" style="--xd:-1.4s">${moneda(210, 42, 24, 'S', v.d > 0.5 ? 'fg' : 'fc')}</g>`);
    h += K.f(v.d, K.t(130, 86, '1.ª', 's ta') + K.t(210, 86, '2.ª', 's tg'));
    h += K.f(v.t, VV.chip(64, 122, '2 caras', 'fc') + VV.chip(170, 122, 'una y una', 'fc') + VV.chip(276, 122, '2 sellos', 'fc') + K.t(170, 168, '¿1/3 cada uno? es trampa', 'tf'));
    ['CC', 'CS', 'SC', 'SS'].forEach((s, i) => { const x = 50 + 80 * i; h += K.f(clip(v.f * 4 - i), K.r(x - 33, 108, 66, 40, 'fc', 9) + moneda(x - 15, 128, 12, s[0], 'fa') + moneda(x + 15, 128, 12, s[1], 'fg')); });
    h += K.f(v.m, `<rect class="xl lf gr" x="93" y="100" width="154" height="56" rx="14"/>` + K.t(170, 176, 'una y una: 2 casos', 'tf'));
    return h + K.f(v.r, K.t(170, 206, '2 de 4 = 1/2', 'b to'));
  };
  // Tablas de doble entrada: tres filas por tres columnas.
  const TX = c => 130 + 74 * c, TY = f => 62 + 40 * f;
  const tabla = (K, filas, cols, celdas, ver) => {
    let h = cols.map((n, c) => K.t(TX(c), 30, n, c === 2 ? 's tg' : 's')).join('');
    filas.forEach((n, f) => { h += K.t(10, TY(f) + 5, n, f === 2 ? 's tg' : 's', 'start'); cols.forEach((_, c) => { h += K.r(TX(c) - 34, TY(f) - 17, 68, 34, 'fc', 7); }); });
    return { fondo: h, cifras: () => celdas.map((d, i) => K.f(ver(i), K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, d, 'b'))).join('') };
  };
  const celda = (K, f, c, tono) => K.r(TX(c) - 34, TY(f) - 17, 68, 34, tono, 7);
  const jornadas = (v, K) => {
    const T = tabla(K, ['usa bus', 'no usa', 'total'], ['mañana', 'tarde', 'total'], T4, () => v.n);
    let h = T.fondo + K.f(v.a, celda(K, 0, 0, 'fa'));
    h += K.f(v.s, celda(K, 0, 0, 'fa') + celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    h += K.f(v.c, celda(K, 0, 0, 'fa') + celda(K, 1, 0, 'fa') + celda(K, 2, 0, 'fg'));
    h += K.f(v.u, celda(K, 2, 2, 'fg') + `<rect class="xl lo gr xv-late" x="${TX(2) - 28}" y="${TY(2) - 13}" width="56" height="26" rx="6"/>`);
    h += T.cifras();
    const dice = v.u > 0.5 ? ['en total: 60 estudiantes', 'ta'] : v.c > 0.5 ? ['columna: 12 + 18 = 30', 'tg'] : v.s > 0.5 ? ['fila: 12 + 8 = 20', 'tg'] : v.a > 0.5 ? ['mañana y usa bus: 12', 'ta'] : ['bus según la jornada', 'tm'];
    return K.f(v.t, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };
  const huecos = (v, K) => {
    const val = ['9', '6', '15', '11', '14', '25', '20', '20', '40'], llave = { 1: v.k1, 3: v.k3, 4: v.k4, 5: v.k5 };
    const T = tabla(K, ['con gafas', 'sin gafas', 'total'], ['niñas', 'niños', 'total'], val, i => (i in llave ? 2 * llave[i] - 1 : 1));
    let h = T.fondo + K.f(v.hh, `<rect class="xf fg" x="${K.n(TX(v.hx) - 34)}" y="${K.n(TY(v.hy) - 17)}" width="68" height="34" rx="7"/>`);
    h += K.f(v.p, celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    for (const i of [1, 3, 4, 5]) h += K.f(1 - 2 * llave[i], K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, '?', 'b tm'));
    h += T.cifras();
    const dice = v.p > 0.5 ? ['niño, entre los de gafas: 6/15', 'to'] : v.k5 > 0.5 ? ['11 + 14 = 25', 'tg'] : v.k4 > 0.5 ? ['20 − 6 = 14', 'tg'] : v.k3 > 0.5 ? ['20 − 9 = 11', 'tg'] : v.k1 > 0.5 ? ['15 − 9 = 6', 'tg'] : ['faltan datos: usa los totales', 'tm'];
    return K.f(v.n, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };

  xpAmplia('icf-ma-azar-1', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: contar parejas en una tabla',
        xpMira('dibujo', 'Contar combinaciones es contar **casillas**: cada fila es una opción de una cosa y cada columna, una opción de la otra.', { dib: combos, v: { g: 0, i: 0, h: 0, n: 0, x: 0 }, alto: 244 }, [
          ['En la lección de regla de tres viste que un rectángulo de 4 por 6 tiene 24 cuadros.', { g: 1 }],
          ['Contar combinaciones es lo mismo. Tienes 3 camisas y 2 gorras.', { i: 1 }],
          ['Cada fila es una camisa y cada columna, una gorra.', { h: 1 }],
          ['Cada casilla es una pinta: camisa naranja con la gorra 1, por ejemplo.', { n: 1 }],
          ['Se cuentan las casillas: 3 filas por 2 columnas, 6 pintas.', { n: 6, h: 0 }, '$3 \\cdot 2 = 6$'],
          ['Contar una por una sirve con pocas; multiplicar sirve siempre.', { x: 1 }],
        ], 'Cada pareja posible es una casilla: filas por columnas.'),
        xpHaz('rejilla', 'Hay 4 jugos y 3 empanadas. Marca **todas** las combinaciones de un jugo con una empanada.', { f: 4, c: 3, filas: ['mora', 'lulo', 'mango', 'piña'], cols: ['carne', 'pollo', 'queso'], meta: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 4 \\cdot 3$`, dice: c => `${c.filter(x => x === 1).length} combinaciones marcadas.` }, '$4 \\cdot 3 = 12$ combinaciones.')],
    ],
    despues: [
      ['Más difícil: al menos uno',
        xpMira('dibujo', 'Cuando piden «**al menos uno**», casi siempre es más fácil contar **todo** y quitar lo que **no** sirve.', { dib: clave7, v: { s: 0, e: 0, t: 0, x: 0, d: 0, a: 0 }, alto: 224 }, [
          ['Una clave tiene 3 dígitos del 0 al 9. ¿Cuántas tienen al menos un 7?', { s: 1 }],
          ['Contarlas directo es enredado: un 7, dos 7 o tres 7, en distintos puestos.', { e: 1 }],
          ['Mejor contar todas: 10 opciones en cada puesto, 1 000 claves.', { t: 1 }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
          ['Ahora las que no tienen ningún 7: quedan 9 opciones en cada puesto.', { x: 1 }, '$9 \\cdot 9 \\cdot 9 = 729$'],
          ['Las que tienen algún 7 son el resto.', { d: 1 }, '$1\\,000 - 729 = 271$'],
          ['Al menos uno: todas menos las que no tienen ninguno.', { a: 1 }],
        ], 'Al menos uno = todos los casos − los que no tienen ninguno.'),
        xpHaz('fichas', 'Una placa lleva 2 letras de entre A, B, C, D y E, que se pueden repetir. Pon cuántas hay en total y cuántas tienen **al menos una A**.', { slots: fila('total', 'con alguna A'), fichas: ['25', '9', '16', '10', '5'], meta: ['25', '9'], alto: 96, pista: 'Cuenta todas y quita las que no tienen ninguna A: sin A quedan 4 letras por puesto.' }, '$5 \\cdot 5 = 25$, sin A $4 \\cdot 4 = 16$, y $25 - 16 = 9$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un restaurante ofrece 3 sopas, 5 platos fuertes y 2 postres. Un almuerzo lleva sopa, plato y postre. ¿Cuántos almuerzos distintos hay?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 + 5 + 2 = 10'], ['3 · 5 · 2 = 30'], ['3 · 5 = 15, porque el postre no cambia el almuerzo.'], ['5 · 2 = 10, porque la sopa siempre se sirve.']] }, [
        ['Un almuerzo lleva tres decisiones: una sopa, y un plato, y un postre.', {}],
        ['A suma: eso contaría escoger una sola cosa de todo el menú.', { luz: [0], nota: { 0: 'suma' } }],
        ['C y D dejan por fuera una decisión, y cada una cambia el almuerzo.', { luz: [2, 3], nota: { 2: 'falta una', 3: 'falta una' } }],
        ['Cada sopa va con cada plato, y cada pareja con cada postre: se multiplica.', {}],
        ['B: 3 por 5 por 2 son 30 almuerzos. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$3 \\cdot 5 \\cdot 2 = 30$'],
      ], 'Cuenta las decisiones: si son varias seguidas, multiplica todas.'),
      xpHaz('hoja', 'Para ir al colegio, Ana puede ir a pie por 3 caminos o en bus por 2 rutas. Subraya de cuántas maneras puede ir.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['6, porque 3 · 2 = 6.'], ['5, porque escoge una sola manera: a pie o en bus.'], ['3, porque a pie es lo más común.'], ['2, porque son dos medios de transporte.']], pista: 'Pregúntate si Ana toma una decisión o dos para hacer el viaje.' }, 'Una sola elección entre los dos grupos: $3 + 2 = 5$.')],
    cierre: 'Varias decisiones se multiplican, una sola elección suma, y al menos uno es todo menos ninguno.',
  });

  xpAmplia('icf-ma-azar-2', {
    conecta: 'icf-ma-azar-1',
    desde: [
      ['Desde cero: ordenar en fila',
        xpMira('dibujo', 'Ordenar cosas en fila es tomar **decisiones seguidas**, y en cada puesto queda **una opción menos**.', { dib: estante, v: { l: 0, s: 0, a: 0, b: 0, c: 0, g: 0 }, alto: 204 }, [
          ['En la lección anterior viste que una decisión y otra se multiplican.', { l: 1 }],
          ['Ordenar tres libros en un estante son tres decisiones seguidas.', { s: 1 }],
          ['Para el primer puesto hay 3 libros.', { a: 1 }],
          ['Para el segundo quedan 2, porque uno ya se usó.', { b: 1 }],
          ['Para el último queda 1. En total hay 6 órdenes.', { c: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
          ['A 3 · 2 · 1 se le llama 3 factorial, y se escribe 3!.', { g: 1 }, '$3! = 6$'],
        ], 'n cosas en fila: n · (n − 1) · … · 1, que se escribe n!.'),
        xpHaz('fichas', 'Cinco fotos van en una fila de 5 marcos. Pon las opciones del **primer** marco y el **total** de órdenes.', { slots: fila('primer marco', 'total'), fichas: ['5', '120', '25', '60', '15'], meta: ['5', '120'], alto: 96, pista: 'En cada marco queda una foto menos. Multiplica hasta llegar a 1.' }, '$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.')],
    ],
    despues: [
      ['Más difícil: filas con condiciones',
        xpMira('dibujo', 'Si alguien tiene un puesto **obligado**, se fija primero. Si dos deben ir **juntos**, se amarran como un bloque.', { dib: amarrados, v: { n: 0, sw: 0, l: 0, j: 0, k: 0, t: 0 }, alto: 214 }, [
          ['Cinco amigos se toman una foto en fila. ¿Y si Ana debe ir primera?', { n: 1 }],
          ['Su puesto ya está decidido: los otros 4 se ordenan libres.', { sw: 1, l: 1 }, '$4! = 24$'],
          ['Ahora Ana y Beto deben quedar juntos. Se amarran como un solo bloque.', { l: 0, j: 1 }],
          ['Quedan 4 piezas, el bloque y 3 amigos, que se ordenan de 24 maneras.', { k: 1 }],
          ['Dentro del bloque puede ir Ana y Beto, o Beto y Ana: 2 maneras.', { sw: 0 }],
          ['En total, 24 por 2: 48 fotos con los dos juntos.', { t: 1 }, '$24 \\cdot 2 = 48$'],
        ], 'Fija lo obligado, amarra lo que va junto y cuenta lo demás.'),
        xpHaz('fichas', 'Cuatro libros van en un estante. Pon cuántos órdenes hay si el de arte va **al final**, y cuántos si en cambio dos libros deben ir **juntos**.', { slots: fila('arte al final', 'dos juntos'), fichas: ['6', '12', '24', '4', '8'], meta: ['6', '12'], alto: 96, pista: 'Con el de arte fijo se ordenan 3. Con el bloque hay 3 piezas, y el bloque se voltea.' }, '$3! = 6$ y $3! \\cdot 2 = 12$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'De 8 estudiantes se escogen 2 para representar al curso, con los mismos deberes. Camilo dice que hay 56 maneras. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque hay 8 para el primero y 7 para el segundo.'], ['No, porque cada pareja se contó dos veces: son 28.'], ['No, porque son 8 + 7 = 15.'], ['Sí, porque 8 · 7 = 56 siempre da las parejas.']] }, [
        ['Pregunta primero si importa el orden. Los dos tienen los mismos deberes.', {}],
        ['No importa: Ana y Beto es la misma pareja que Beto y Ana.', {}],
        ['A da una razón cierta, 8 por 7, pero concluye mal: contó con orden.', { luz: [0], nota: { 0: 'contó con orden' } }],
        ['D generaliza: 8 · 7 cuenta parejas con orden, no grupos.', { luz: [3], nota: { 3: 'siempre' } }],
        ['C suma, y con dos decisiones seguidas nunca se suma.', { luz: [2], nota: { 2: 'suma' } }],
        ['B divide entre los 2 órdenes de cada pareja. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$56 \\div 2 = 28$'],
      ], 'Decide si importa el orden antes de leer las razones de cada opción.'),
      xpHaz('hoja', 'De 6 canciones, una emisora escoge 3 para un concurso, sin orden. Rita dice que hay 120 maneras. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Sí, porque 6 · 5 · 4 = 120.'], ['No: son 120 entre 2, o sea 60.'], ['No: cada grupo de 3 se contó 6 veces, así que son 20.'], ['Sí, porque el orden de las canciones siempre importa.']], pista: 'Si el orden no importa, ¿de cuántas maneras se puede ordenar un mismo grupo de 3?' }, 'Un grupo de 3 se ordena de $3! = 6$ maneras: $120 \\div 6 = 20$.')],
    cierre: 'En fila, n factorial; con condiciones, fija y amarra; sin orden, divide entre los órdenes del grupo.',
  });

  xpAmplia('icf-ma-azar-3', {
    conecta: 'icf-ma-azar-2',
    desde: [
      ['Desde cero: qué es la probabilidad',
        xpMira('dibujo', 'La **probabilidad** mide qué tan fácil es que algo pase cuando no sabes qué va a salir. Se calcula **contando**.', { dib: bolsa, v: { n: 10, k: 0, t: '' }, alto: 170 }, [
          ['En la lección de permutaciones aprendiste a contar todos los casos posibles.', {}],
          ['Algo es aleatorio cuando no sabes qué va a salir, como sacar una bola sin mirar.', {}],
          ['Los casos posibles son todo lo que puede salir: aquí, 10 bolas.', { t: '10 posibles' }],
          ['Los favorables son los que te sirven. Si quieres roja, hay 3 rojas.', { k: 3, t: '3 favorables' }],
          ['La probabilidad es favorables entre posibles: 3 de 10.', { t: '3 de 10' }, '$\\tfrac{3}{10} = 0.3 = 30\\,\\%$'],
          ['Fracción, decimal o porcentaje: es el mismo número dicho de tres formas.', {}],
        ], 'Probabilidad = casos favorables ÷ casos posibles.'),
        xpHaz('fichas', 'Se lanza un dado normal. Pon los casos posibles, los favorables a «sale un número mayor que 4» y la probabilidad.', { slots: fila('posibles', 'favorables', 'probabilidad'), fichas: ['6', '2', '1/3', '4', '1/2'], meta: ['6', '2', '1/3'], alto: 96, pista: 'Mayores que 4 son los que pasan del 4: el 4 no cuenta.' }, 'Sirven el 5 y el 6: $\\tfrac26 = \\tfrac13$.')],
    ],
    despues: [
      ['Más difícil: casos igual de probables',
        xpMira('dibujo', 'Para dividir favorables entre posibles, los casos tienen que ser **igual de probables**. Si no, la cuenta engaña.', { dib: monedas, v: { c: 0, t: 0, d: 0, f: 0, m: 0, r: 0 }, alto: 216 }, [
          ['Se lanzan dos monedas. ¿Qué tan probable es que salga una cara y un sello?', { c: 1 }],
          ['Tentación: hay tres resultados, dos caras, mixto y dos sellos. Entonces 1/3. Trampa.', { t: 1 }],
          ['Piensa las monedas como distintas: la primera y la segunda.', { t: 0, d: 1 }],
          ['Salen cuatro casos, todos igual de fáciles.', { f: 1 }],
          ['El mixto sale de dos maneras: cara y sello, o sello y cara.', { m: 1 }],
          ['Entonces es 2 de 4, la mitad, no un tercio.', { r: 1 }, '$\\tfrac24 = \\tfrac12$'],
        ], 'Los casos deben ser igual de probables: separa la primera de la segunda.'),
        xpHaz('fichas', 'Se lanzan tres monedas. Pon cuántos casos hay en total y la probabilidad de que salgan **exactamente dos caras**.', { slots: fila('casos', 'dos caras'), fichas: ['8', '3/8', '6', '1/3', '3/6'], meta: ['8', '3/8'], alto: 96, pista: 'Cada moneda tiene 2 caras. El sello puede quedar en la primera, la segunda o la tercera.' }, '$2 \\cdot 2 \\cdot 2 = 8$ casos, y 3 tienen dos caras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una ruleta tiene 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál afirmación es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Rojo es más probable que azul: 4 de 8 frente a 3 de 8.'], ['La probabilidad de verde es 1/3, porque hay tres colores.'], ['La de azul es 3/5, porque hay 3 azules y 5 que no.'], ['Si salió rojo tres veces, ahora es más probable azul.']] }, [
        ['Primero los casos posibles: 8 casillas iguales. Ese es el total.', {}],
        ['B cuenta colores, no casillas, y los colores no son igual de probables.', { luz: [1], nota: { 1: 'cuenta colores' } }],
        ['C divide entre las que no sirven. Siempre se divide entre el total.', { luz: [2], nota: { 2: 'mal total' } }],
        ['D cree que la ruleta recuerda. Cada giro empieza igual que el primero.', { luz: [3], nota: { 3: 'sin memoria' } }],
        ['A compara 4 de 8 con 3 de 8, sobre el mismo total. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Divide siempre entre el total de casos igual de probables.'),
      xpHaz('hoja', 'Una caja tiene 5 lápices negros, 3 rojos y 2 azules. Se saca uno sin mirar. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La de rojo es 3/7, porque hay 3 rojos y 7 que no.'], ['La de azul es 1/3, porque hay tres colores.'], ['La de negro es 1/2, porque son 5 de 10.'], ['Si salen dos negros y se devuelven, el siguiente será rojo seguro.']], pista: 'Cuenta todos los lápices de la caja: ese es el total de casos posibles.' }, 'Hay 10 lápices y 5 son negros: $\\tfrac{5}{10} = \\tfrac12$.')],
    cierre: 'Favorables entre posibles, con casos igual de probables; y el azar no tiene memoria.',
  });

  const T4 = ['12', '8', '20', '18', '22', '40', '30', '30', '60'];
  xpAmplia('icf-ma-azar-4', {
    conecta: 'icf-ma-azar-3',
    desde: [
      ['Desde cero: una tabla con totales',
        xpMira('dibujo', 'Las preguntas de este tema casi siempre traen una **tabla de doble entrada con totales**. Antes de calcular, hay que saber leerla.', { dib: jornadas, v: { t: 0, n: 0, a: 0, s: 0, c: 0, u: 0 }, alto: 200 }, [
          ['En la lección anterior viste que la probabilidad es favorables entre posibles.', { t: 1 }],
          ['Esta tabla cuenta 60 estudiantes según su jornada y si usan bus.', { n: 1 }],
          ['Cada casilla de adentro cruza dos cosas: 12 son de la mañana y usan bus.', { a: 1 }],
          ['La última columna suma cada fila: 20 usan bus en total.', { a: 0, s: 1 }, '$12 + 8 = 20$'],
          ['La última fila suma cada columna: 30 son de la mañana.', { s: 0, c: 1 }, '$12 + 18 = 30$'],
          ['Y la esquina es el total de todos: 60 estudiantes.', { c: 0, u: 1 }],
        ], 'Adentro, los cruces; en los bordes, los totales; en la esquina, todos.'),
        xpHaz('rejilla', 'Toca la casilla que dice cuántos estudiantes de la **tarde** **no** usan bus.', { f: 3, c: 3, filas: ['usa bus', 'no usa', 'total'], cols: ['mañana', 'tarde', 'total'], izq: 70, celda: i => T4[i], unoAUno: true, meta: [4] }, 'Fila «no usa», columna «tarde»: son 22.')],
    ],
    despues: [
      ['Más difícil: completar la tabla',
        xpMira('dibujo', 'A veces la tabla llega **incompleta**. Con los totales se llenan los huecos restando, y después se calcula.', { dib: huecos, v: { n: 0, k1: 0, k3: 0, k4: 0, k5: 0, p: 0, hx: 1, hy: 0, hh: 0 }, alto: 200 }, [
          ['A veces la tabla llega incompleta. Los totales ayudan a llenarla.', { n: 1 }],
          ['Con gafas hay 15 y 9 son niñas: los niños con gafas son 6.', { k1: 1, hh: 1 }, '$15 - 9 = 6$'],
          ['Las niñas son 20 y 9 tienen gafas: 11 niñas sin gafas.', { k3: 1, hx: 0, hy: 1 }, '$20 - 9 = 11$'],
          ['Los niños son 20 y 6 tienen gafas: 14 niños sin gafas.', { k4: 1, hx: 1 }, '$20 - 6 = 14$'],
          ['Sin gafas en total hay 11 más 14: 25. Y cuadra, porque 15 + 25 = 40.', { k5: 1, hx: 2 }],
          ['Entre los de gafas, la probabilidad de niño es 6 de 15.', { p: 1, hh: 0 }, '$\\tfrac{6}{15} = \\tfrac25$'],
        ], 'Llena los huecos restando de los totales y revisa que todo cuadre.'),
        xpHaz('fichas', 'De 50 clientes, 30 pagan con tarjeta. Compraron ropa 25, y 18 de ellos con tarjeta. Pon los de ropa en efectivo y la de tarjeta **entre** los de ropa.', { slots: fila('ropa, efectivo', 'tarjeta | ropa'), fichas: ['7', '18/25', '18/30', '12', '25/50'], meta: ['7', '18/25'], alto: 96, pista: 'Los de ropa son 25: ese es el total de la segunda pregunta.' }, '$25 - 18 = 7$ y $\\tfrac{18}{25}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se encuestó a 80 personas: 30 viven en el campo, y de ellas 12 tienen moto. Si se escoge al azar una persona **del campo**, ¿qué probabilidad hay de que tenga moto?', { letras: ['A', 'B', 'C', 'D'], paras: [['12/80'], ['12/30'], ['30/80'], ['12/50, porque 50 no viven en el campo.']] }, [
        ['La frase clave es «una persona del campo»: el total ya no son las 80.', {}],
        ['A divide entre todos: sería la de campo y moto entre los 80.', { luz: [0], nota: { 0: 'total de todos' } }],
        ['C es la probabilidad de vivir en el campo: responde otra pregunta.', { luz: [2], nota: { 2: 'otra pregunta' } }],
        ['D divide entre los que no son del campo: el grupo equivocado.', { luz: [3], nota: { 3: 'otro grupo' } }],
        ['B toma las 12 con moto entre las 30 del campo. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$\\tfrac{12}{30} = \\tfrac25$'],
      ], 'Busca la frase que dice entre quiénes se escoge: ese es el total.'),
      xpHaz('hoja', 'En una caja hay 4 jugos de mora y 2 de lulo. Se sacan dos **sin devolver**. Subraya la probabilidad de que los dos sean de mora.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['4/6 · 4/6 = 4/9'], ['4/6 · 3/5 = 2/5'], ['4/6 + 3/5'], ['2/6 · 1/5']], pista: 'Después de sacar el primero, ¿cuántos jugos quedan en la caja y cuántos son de mora?' }, 'Quedan 5 jugos y 3 de mora: $\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
    cierre: 'Lee entre quiénes se escoge, llena la tabla con los totales y, sin devolver, cambia el total.',
  });
}
;
//#archivo js/explora-icf-ma-4.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de b × h en cuadros de 20, con su triángulo (f) y la punta en x.
  const rect = (v, K) => { const u = 18, x0 = 60, y0 = 160, b = v.b * u, h = v.h * u; let s = K.r(x0, y0 - h, b, h, 'fn', 2);
    for (let i = 1; i < v.b - 0.01; i++) s += K.l(x0 + i * u, y0 - h, x0 + i * u, y0, 'ls'); for (let j = 1; j < v.h - 0.01; j++) s += K.l(x0, y0 - j * u, x0 + b, y0 - j * u, 'ls');
    return s + K.f(v.f, K.p([[x0, y0], [x0 + b, y0], [x0 + v.x * u, y0 - h]], 'fa')) + K.t(x0 + b / 2, 182, Math.round(v.b), 's tm') + K.t(x0 - 14, y0 - h / 2, Math.round(v.h), 's tm') + K.t(190, 16, v.t || '', 'ta'); };
  // Trapecio de bases B y b y el rectángulo del promedio (f).
  const trap = (v, K) => { const u = 16, c = 170, B = v.B * u / 2, b = v.k * u / 2, m = (v.B + v.k) * u / 4; return K.p([[c - B, 150], [c + B, 150], [c + b, 70], [c - b, 70]], 'fa') + K.f(v.f, K.r(c - m, 70, 2 * m, 80, 'fg', 0)) + K.t(c, 168, Math.round(v.B), 's tm') + K.t(c, 60, Math.round(v.k), 's tm') + K.t(c, 24, v.t || '', 'ta'); };
  // Círculo de radio r (u = 12) con sector a grados.
  const circ = (v, K) => K.c(170, 92, v.r * 12, 'fn') + K.sec(170, 92, v.r * 12, 0, v.a, 'fa') + K.c(170, 92, v.q * 12, 'fF') + K.l(170, 92, 170 + v.r * 12, 92, 'lg') + K.t(170 + v.r * 6, 84, `r = ${Math.round(v.r)}`, 's') + K.t(170, 186, v.t || '', 'ta');
  // Figura compuesta: casa.
  const casa = (v, K) => K.r(110, 90, 120, 70, 'fa', 0) + K.p([[110, 90], [230, 90], [170, 90 - v.t0]], 'fg') + K.f(v.f, K.r(110, 30, 120, 130, '', 0) + K.p([[110, 30], [170, 30], [110, 90]], 'fF') + K.p([[230, 30], [170, 30], [230, 90]], 'fF')) + K.t(170, 182, v.t || '', 'ta');
  const pila = (v, K) => K.caja([170, 170], 20, 4, 3, v.c, 'fa') + K.t(60, 40, v.t || '', 'ta', 'start');
  // Cilindro y cono de igual base; n: tercios llenos.
  const cono = (v, K) => K.p([[60, 40], [140, 40], [100, 160]], 'fg') + K.r(200, 40, 80, 120, 'fn', 4) + K.r(200, 160 - v.n * 40, 80, v.n * 40, 'fa', 2) + K.t(100, 180, 'cono', 's tm') + K.t(240, 180, 'cilindro', 's tm') + K.t(170, 20, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un cubo de 2 m: sus seis caras desarmadas suman la piel y por dentro caben ocho metros cúbicos de mil litros.
  const piel = (v, K) => {
    const u = 24, I = (x, y, z) => K.iso([80, 108], u, x, y, z);
    let h = K.caja([80, 108], u, 2, 2, 2, 'fa') + K.f(v.f * (1 - v.v), K.p([I(0, 0, 0), I(2, 0, 0), I(2, 0, 2), I(0, 0, 2)], 'fG')) + K.t(80, 128, 'lado: 2 m', 's tm');
    h += K.f(v.f * (1 - 5 * v.n), K.t(244, 64, 'una cara', 's tm') + K.t(244, 94, '2 · 2 = 4', 'b tg'));
    const caras = [[190, 52], [222, 52], [254, 52], [286, 52], [222, 20], [222, 84]];
    caras.forEach(([x, y], i) => { h += K.f(clip(v.n * 6 - i), K.r(x, y, 30, 30, 'fg', 3) + K.t(x + 15, y + 20, '4', 's')); });
    h += K.f(clip(v.n * 6 - 5), K.t(254, 140, 'piel: 6 · 4 = 24 m²', 'tg'));
    h += K.f(v.v, K.t(80, 148, 'dentro: 8 m³', 'ta'));
    let l = '';
    for (let i = 0; i < 8; i++) l += K.f(clip(v.l * 8 - i), K.r(46 + 32 * i, 158, 24, 22, 'fa', 3) + K.t(58 + 32 * i, 193, '1 m³', 's tm'));
    h += l + K.f(v.l, K.t(170, 214, '8 · 1 000 = 8 000 litros', 'b ta'));
    return h + K.f(v.c, K.t(170, 234, '1 litro = 1 000 cm³', 's tm'));
  };

  xpLec('icf-ma-medida-1', [
    ['Borde y superficie',
      xpMira('dibujo', 'Empecemos por la idea: **rodear** no es lo mismo que **cubrir**.', { dib: rect, v: { b: 8, h: 5, f: 0, x: 4, t: '' }, alto: 196 }, [
        ['Cubrir: ocho cuadros por fila, cinco filas.', { t: 'área: 40' }, '$8 \\cdot 5 = 40$'],
        ['Rodear: se suman los cuatro lados.', { t: 'perímetro: 26' }, '$2 \\cdot (8 + 5) = 26$'],
        ['Con el mismo borde, otro rectángulo: 10 por 3.', { b: 10, h: 3, t: 'perímetro: 26' }],
        ['Y su área es otra, aunque el borde no cambió.', { t: 'área: 30' }, '$10 \\cdot 3 = 30$'],
        ['El borde no decide la superficie.', {}],
      ], 'Perímetro: se rodea, en metros. Área: se cubre, en metros cuadrados.'),
      xpHaz('fichas', 'Una cancha mide 12 m por 7 m. Pon su borde y su superficie.', { slots: fila('borde (m)', 'superficie (m²)'), fichas: ['38', '84', '19', '48', '24'], meta: ['38', '84'], alto: 96, pista: 'El borde suma los cuatro lados; la superficie multiplica.' }, '$2 \\cdot 19 = 38$ y $12 \\cdot 7 = 84$.')],
    ['Medio rectángulo',
      xpMira('dibujo', 'Segunda idea: el triángulo es **la mitad** de su rectángulo.', { dib: rect, v: { b: 8, h: 6, f: 0, x: 3, t: '' }, alto: 196 }, [
        ['El rectángulo tiene 48 cuadros.', { t: '48' }],
        ['El triángulo ocupa la mitad: 24.', { f: 1, t: '24' }, '$\\tfrac{8 \\cdot 6}{2} = 24$'],
        ['Si la punta se corre a un lado, sigue valiendo 24.', { x: 7 }],
        ['Solo importan la base y la altura.', { x: 1 }],
        ['La altura va derecha, nunca por el lado inclinado.', {}],
      ], 'Triángulo: base por altura entre 2.'),
      xpHaz('dibujo', 'La base mide 10. Mueve la altura hasta que el triángulo tenga área **25**.', { dib: (v, K) => rect({ b: 10, h: v.h, f: 1, x: 4 }, K), v: { h: 2 }, metas: { h: 5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 7, paso: 1, et: 'altura' }], lee: v => `$10 \\cdot ${v.h} \\div 2 = ${5 * v.h}$`, dice: () => 'Es la mitad del rectángulo.' }, '$10 \\cdot 5 \\div 2 = 25$.')],
    ['El promedio de las bases',
      xpMira('dibujo', 'Tercera idea: un trapecio vale lo mismo que un rectángulo con el **promedio** de sus bases.', { dib: trap, v: { B: 14, k: 6, f: 0, t: '' }, alto: 180 }, [
        ['Una base mide 14 y la otra, 6.', {}],
        ['A mitad de camino está el 10.', { t: 'promedio: 10' }, '$(14 + 6) \\div 2 = 10$'],
        ['Las puntas que sobran llenan los huecos.', { f: 1 }],
        ['Con altura 5, el área es 50.', { t: 'área: 50' }, '$10 \\cdot 5 = 50$'],
        ['Y un rombo: la mitad del rectángulo de sus diagonales.', {}],
      ], 'Trapecio: promedio de bases por altura. Rombo: diagonales entre 2.'),
      xpHaz('fichas', 'Un trapecio tiene bases 11 y 5 y altura 4. Pon el promedio de las bases y el área.', { slots: fila('promedio', 'área'), fichas: ['8', '32', '16', '64', '220'], meta: ['8', '32'], alto: 96, pista: 'Suma las bases, parte en dos y multiplica por la altura.' }, '$(11 + 5) \\div 2 = 8$ y $8 \\cdot 4 = 32$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A un cuadrado de lado 3 se le triplican los lados. Pon por cuánto se multiplican su borde y su área.', { slots: fila('borde', 'área'), fichas: ['3', '9', '6', '27', '12'], meta: ['3', '9'], alto: 96, pista: 'Calcula el borde y el área antes y después.' }, 'Borde: 12 a 36, por 3. Área: 9 a 81, por 9.')],
  ], 'Rodear suma lados; cubrir cuenta cuadros; y si los lados crecen, el área crece más.');

  xpLec('icf-ma-medida-2', [
    ['El círculo',
      xpMira('dibujo', 'Empecemos por la idea: el borde mide $2\\pi r$ y la superficie, $\\pi r^2$.', { dib: circ, v: { r: 3, a: 0, q: 0, t: '' }, alto: 200 }, [
        ['Radio 3: el borde mide seis veces π.', { t: 'borde: 6π' }, '$2 \\cdot 3 = 6$'],
        ['La superficie mide nueve veces π.', { a: 360, t: 'área: 9π' }, '$3 \\cdot 3 = 9$'],
        ['Con radio 6, el borde se duplica.', { r: 6, t: 'borde: 12π' }, '$2 \\cdot 6 = 12$'],
        ['Pero la superficie se hace cuatro veces mayor.', { t: 'área: 36π' }, '$6 \\cdot 6 = 36$'],
        ['Una rueda que da una vuelta avanza su borde.', { t: '1 vuelta = 12π' }],
      ], 'Borde 2πr, superficie πr². Una vuelta avanza el borde.'),
      xpHaz('fichas', 'Un disco tiene **diámetro** 10. Pon su borde y su superficie, contados en π.', { slots: fila('borde', 'superficie'), fichas: ['10', '25', '20', '100', '5'], meta: ['10', '25'], alto: 96, pista: 'El radio es la mitad del diámetro.' }, 'Radio 5: borde $10\\pi$ y superficie $25\\pi$.')],
    ['Partes y anillos',
      xpMira('dibujo', 'Segunda idea: un sector es **una fracción**; un anillo, **una resta**.', { dib: circ, v: { r: 6, a: 90, q: 0, t: '' }, alto: 200 }, [
        ['Noventa grados son un cuarto de la vuelta.', { t: '90 de 360 = un cuarto' }, '$90 \\div 360 = \\tfrac14$'],
        ['Un cuarto de 36π son 9π.', { t: '9π' }, '$36 \\div 4 = 9$'],
        ['Con 180 grados es la mitad: 18π.', { a: 180, t: '18π' }],
        ['Ahora un anillo: se quita un círculo de radio 3.', { a: 360, q: 3, t: '36π − 9π' }, '$36 - 9 = 27$'],
        ['Se restan las superficies, nunca los radios.', { t: '27π' }],
      ], 'Sector: fracción del círculo. Anillo: afuera menos adentro.'),
      xpHaz('dibujo', 'El círculo mide $36\\pi$. Abre el sector hasta que mida **15π**.', { dib: (v, K) => circ({ r: 6, a: v.a, q: 0 }, K), v: { a: 60 }, metas: { a: 150 }, alto: 260, manijas: [{ k: 'a', min: 30, max: 330, paso: 30, et: 'grados' }], lee: v => `$36 \\cdot ${v.a} \\div 360 = ${v.a / 10}$`, dice: () => '¿Qué fracción del círculo es?' }, '15 de 36 son cinco de cada doce partes: 150°.')],
    ['Sumar piezas o quitar sobras',
      xpMira('dibujo', 'Tercera idea: una figura rara se **corta** en piezas o se **completa**.', { dib: casa, v: { t0: 60, f: 0, t: '' }, alto: 200 }, [
        ['La pared mide 12 por 7: son 84.', { t: 'pared: 84' }, '$12 \\cdot 7 = 84$'],
        ['El techo es un triángulo de base 12 y altura 6.', { t: 'techo: 36' }, '$\\tfrac{12 \\cdot 6}{2} = 36$'],
        ['Sumando las dos piezas: 120.', { t: '84 + 36 = 120' }],
        ['También: la caja completa mide 12 por 13.', { f: 1, t: 'caja: 156' }, '$12 \\cdot 13 = 156$'],
        ['Y sobran dos esquinas de 18: quedan 120.', { t: '156 − 36 = 120' }],
      ], 'Suma las piezas o quita lo que sobra: da igual.'),
      xpHaz('fichas', 'A una placa de 9 por 6 se le quita un cuadrado de lado 3 en una esquina. Pon lo que se quita y lo que queda.', { slots: fila('se quita', 'queda'), fichas: ['9', '45', '12', '42', '54'], meta: ['9', '45'], alto: 96, pista: 'El cuadrado mide lado por lado.' }, '$3 \\cdot 3 = 9$ y $54 - 9 = 45$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un jardín redondo de radio 4 m lleva alrededor un camino de 1 m de ancho. Pon, en π, el área del jardín y la del camino.', { slots: fila('jardín', 'camino'), fichas: ['16', '9', '25', '1', '8'], meta: ['16', '9'], alto: 96, pista: 'El borde de afuera del camino tiene radio 5.' }, '$16\\pi$ y $25\\pi - 16\\pi = 9\\pi$.')],
  ], 'Borde, superficie, fracción de la vuelta y afuera menos adentro.');

  xpLec('icf-ma-medida-3', [
    ['Por capas',
      xpMira('dibujo', 'Empecemos por la idea: el volumen es **una capa repetida**.', { dib: pila, v: { c: 1, t: '' }, alto: 190 }, [
        ['Una capa de 4 por 3 tiene doce cubos.', { t: '12' }, '$4 \\cdot 3 = 12$'],
        ['Con tres capas ya hay treinta y seis.', { c: 3, t: '36' }, '$12 \\cdot 3 = 36$'],
        ['Con cinco capas hay sesenta cubos.', { c: 5, t: '60' }, '$12 \\cdot 5 = 60$'],
        ['Con un cilindro es igual: base redonda por altura.', {}, '$\\pi r^2 \\cdot h$'],
        ['Radio 2 y altura 5: veinte veces π.', {}, '$4 \\cdot 5 = 20$'],
      ], 'Prisma o cilindro: área de la base por altura.'),
      xpHaz('dibujo', 'Cada capa es de 4 por 3. Apila hasta tener **48** cubos.', { dib: pila, v: { c: 1 }, metas: { c: 4 }, alto: 250, manijas: [{ k: 'c', min: 1, max: 6, paso: 1, et: 'capas' }], lee: v => `$12 \\cdot ${v.c} = ${12 * v.c}$`, dice: () => 'Cada capa tiene doce.' }, '$48 \\div 12 = 4$.')],
    ['La tercera parte',
      xpMira('dibujo', 'Segunda idea: un cono llena **un tercio** del cilindro de igual base y altura.', { dib: cono, v: { n: 0, t: '' }, alto: 192 }, [
        ['Tienen la misma base y la misma altura.', {}],
        ['Se vacía un cono: un tercio del cilindro.', { n: 1, t: 'un tercio' }],
        ['Se vacía otro cono: ya van dos tercios.', { n: 2, t: 'dos tercios' }],
        ['Con el tercero el cilindro queda lleno.', { n: 3, t: 'lleno' }],
        ['Igual pasa con la pirámide y su prisma.', {}, '$\\tfrac13 \\cdot base \\cdot h$'],
        ['Y una esfera justa llena dos tercios de su cilindro.', { n: 2, t: 'esfera: dos tercios' }],
      ], 'Cono y pirámide: un tercio. Esfera: dos tercios de su cilindro.'),
      xpHaz('fichas', 'Un cilindro mide $30\\pi$. Pon, en π, el cono y la esfera justa de igual base y altura.', { slots: fila('cono', 'esfera'), fichas: ['10', '20', '15', '30', '60'], meta: ['10', '20'], alto: 96, pista: 'Un tercio y dos tercios.' }, '$30 \\div 3 = 10$ y el doble, 20.')],
    ['Piel y litros',
      xpMira('dibujo', 'Tercera idea: la **piel** suma caras y la **capacidad** se pasa a litros.', { dib: piel, v: { f: 0, n: 0, v: 0, l: 0, c: 0 }, alto: 244 }, [
        ['Un cubo de 2 metros: cada cara mide 4.', { f: 1 }, '$2 \\cdot 2 = 4$'],
        ['Tiene seis caras: su piel mide 24.', { n: 1 }, '$6 \\cdot 4 = 24$'],
        ['Su volumen es de ocho metros cúbicos.', { v: 1 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
        ['Cada metro cúbico tiene mil litros.', { l: 1 }, '$8 \\cdot 1\\,000 = 8\\,000$'],
        ['Y un litro son mil centímetros cúbicos.', { c: 1 }],
      ], 'Piel: suma de caras. 1 m³ = 1 000 L; 1 L = 1 000 cm³.'),
      xpHaz('fichas', 'Una caja mide 3 por 2 de base y 4 de alto, en metros. Pon su piel y los litros que caben.', { slots: fila('piel (m²)', 'litros'), fichas: ['52', '24000', '26', '2400', '24'], meta: ['52', '24000'], alto: 96, pista: 'Las caras son 6, 12 y 8, cada una dos veces.' }, '$2 \\cdot 26 = 52$ y $24 \\cdot 1\\,000 = 24\\,000$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A una caja de 2 por 3 por 5 se le duplican las tres medidas. Pon el volumen de antes y por cuánto se multiplica.', { slots: fila('antes', 'se multiplica por'), fichas: ['30', '8', '2', '6', '4'], meta: ['30', '8'], alto: 96, pista: 'Se duplica tres veces: largo, ancho y alto.' }, '$2 \\cdot 3 \\cdot 5 = 30$ y $2 \\cdot 2 \\cdot 2 = 8$.')],
  ], 'Capas, tercios, caras y litros: con eso se mide cualquier recipiente.');
}
;
//#archivo js/explora-icf-ma-4-pasos.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es medir
// (palito y cuadrito), radio, diámetro y π, y qué es el volumen, hasta las trampas que más salen (perímetro frente a área, m² a
// cm², radio frente a diámetro, m³ a litros) y el formato del examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de 5 por 3 en cuadros de 28: `lado` resalta el borde de abajo; k cuadros pintados.
  const malla = (v, K) => {
    const u = 28, x0 = 100, y0 = 140; let h = '';
    for (let i = 0; i < 15; i++) h += K.r(x0 + (i % 5) * u, y0 - (Math.floor(i / 5) + 1) * u, u, u, i < Math.round(v.k) ? 'fa' : 'fc', 0);
    if (v.lado) { h += K.l(x0, y0, x0 + 5 * u, y0, 'lg gr'); for (let i = 0; i <= 5; i++) h += K.l(x0 + i * u, y0 - 5, x0 + i * u, y0 + 5, 'lg'); }
    if (v.uno) h += K.r(x0, y0 - u, u, u, 'fA', 0);
    return h + K.t(x0 + 2.5 * u, y0 + 22, '5 m', 's tm') + K.t(x0 - 10, y0 - 1.5 * u + 4, '3 m', 's tm', 'end') + K.t(170, 22, v.t || '', 'ta');
  };
  // Un metro cuadrado partido en 10 × 10; las primeras f filas pintadas.
  const metro = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(110 + (i % 10) * 12, 24 + Math.floor(i / 10) * 12, 12, 12, Math.floor(i / 10) < Math.round(v.f) ? 'fa' : 'fc', 0);
    return h + K.t(170, 162, '100 cm', 's tm') + K.t(102, 88, '100 cm', 's tm', 'end') + K.t(240, 80, v.t || '', 'ta', 'start');
  };
  // Círculo de radio 3 (u = 12): radio, diámetro y el borde estirado, medido en diámetros.
  const circulo = (v, K) => {
    const c = [170, 66], r = 36; let h = K.c(c[0], c[1], r, 'fc') + K.c(c[0], c[1], 3, 'fk');
    if (v.r) h += K.l(c[0], c[1], c[0] + r, c[1], 'lg gr') + K.t(c[0] + r / 2, c[1] - 6, v.rr || 'r = 3', 's tg');
    if (v.d) h += K.l(c[0] - r, c[1] + 0.1, c[0] + r, c[1] + 0.1, 'lf gr') + K.t(c[0], c[1] + 18, v.dd || 'd = 6', 's tf');
    if (v.e) {
      const L = Math.PI * 2 * r, x0 = 170 - L / 2;
      h += K.l(x0, 140, x0 + L, 140, 'la gr');
      for (let k = 0; k <= 3; k++) h += K.l(x0 + k * 2 * r, 134, x0 + k * 2 * r, 146, 'lf') + (k < 3 ? K.t(x0 + (k + 0.5) * 2 * r, 160, 'd', 's tf') : '');
      h += K.t(x0 + L + 5, 145, '+0.14', 's tm', 'start');
    }
    return h + K.t(170, 186, v.t || '', 'ta');
  };
  // Caja de a × b × c cubitos.
  const caja = (v, K) => K.caja([150, 150], 22, v.a, v.b, v.c, 'fa') + K.t(270, 40, v.t || '', 'ta', 'middle');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un metro cúbico: cien centímetros en cada dirección, así que el cambio de unidad va al cubo.
  const alcubo = (v, K) => {
    let h = K.f(v.q, K.caja([90, 128], 40, 1, 1, 1, 'fa', false) + K.t(90, 38, '1 m³', 'b ta'));
    h += K.f(v.a, K.t(46, 142, '100 cm', 's tg') + K.t(136, 142, '100 cm', 's tg') + K.t(132, 90, '100 cm', 's tg', 'start') + K.t(252, 46, '100 · 100 · 100', 'b tg'));
    h += K.f(v.b, K.t(252, 80, '1 000 000 cm³', 'b ta')) + K.f(v.l, K.t(252, 116, '= 1 000 litros', 'b to'));
    let r = K.l(24, 196, 84, 196, 'la gr') + K.t(54, 230, 'largo: 100', 's') + K.r(140, 164, 44, 44, 'fa', 3) + K.t(162, 230, 'área: 100²', 's') +
      K.caja([268, 210], 26, 1, 1, 1, 'fa', false) + K.t(268, 230, 'volumen: 100³', 's');
    return h + K.f(v.r, r);
  };

  xpAmplia('icf-ma-medida-1', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: medir con palitos y cuadritos',
        xpMira('dibujo', '**Medir** es contar cuántas veces cabe una unidad. Para un borde la unidad es un palito; para una superficie, un cuadrito.', { dib: malla, v: { k: 0, lado: 0, uno: 0, t: '' }, alto: 180 }, [
          ['En la lección de cuadrados viste que filas por columnas cuentan los cuadritos.', {}],
          ['Medir es contar cuántas veces cabe una unidad. Para un borde, un palito de 1 m.', { lado: 1 }],
          ['El lado de abajo mide 5 palitos: 5 metros.', { lado: 1, t: 'borde: metros' }],
          ['Para una superficie, la unidad es un cuadrito de 1 m por 1 m: un metro cuadrado.', { uno: 1, lado: 0, t: '1 m²' }],
          ['Aquí caben 5 por 3 cuadritos: 15 metros cuadrados.', { k: 15, uno: 0, t: '15 m²' }, '$5 \\cdot 3 = 15$'],
          ['Metros para bordes, metros cuadrados para superficies: nunca se mezclan.', { k: 15, lado: 1 }],
        ], 'Borde en metros (m), superficie en metros cuadrados (m²).'),
        xpHaz('hoja', 'Se va a comprar **guardaescoba**, la tira que va pegada a lo largo del borde del piso. Subraya qué hay que medir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El área del piso, en m².'], ['El perímetro del piso, en m.'], ['El volumen del cuarto, en m³.']], pista: 'La tira no cubre el piso: va pegada al borde, alrededor.' }, 'La tira rodea el cuarto: se mide el perímetro, en metros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de área',
        xpMira('dibujo', 'Un metro tiene 100 cm, pero un **metro cuadrado** no tiene 100 cm². Mira por qué.', { dib: metro, v: { f: 0, t: '' }, alto: 176 }, [
          ['Un metro tiene 100 centímetros. ¿Cuántos centímetros cuadrados tiene un metro cuadrado?', {}],
          ['Tentación: decir 100. Pero un metro cuadrado es un cuadrado de 100 por 100.', {}],
          ['Cada fila del dibujo son 100 cuadritos de 1 cm², y hay 100 filas.', { f: 1, t: '100' }],
          ['En total, 100 por 100: 10 000 centímetros cuadrados.', { f: 10, t: '10 000' }, '$100 \\cdot 100 = 10\\,000$'],
          ['Al pasar áreas, el cambio de unidad se eleva al cuadrado.', {}, '$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$'],
        ], '1 m² = 100 · 100 = 10 000 cm²: en área el cambio va al cuadrado.'),
        xpHaz('fichas', 'Una baldosa mide 50 cm por 50 cm. Pon su área en cm² y cuántas baldosas cubren **1 m²**.', { slots: fila('área (cm²)', 'en 1 m²'), fichas: ['2 500', '4', '100', '2', '250'], meta: ['2 500', '4'], alto: 96, pista: 'Un metro cuadrado tiene 10 000 cm². ¿Cuántas veces cabe la baldosa?' }, '$50 \\cdot 50 = 2\\,500$ y $10\\,000 \\div 2\\,500 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lote rectangular mide 20 m por 10 m. Para cercarlo con una vuelta de alambre, Lucía compra 200 m. ¿Hizo bien la cuenta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 20 · 10 = 200.'], ['No, porque la cerca rodea el lote: 2 · (20 + 10) = 60 m.'], ['No, porque bastan 30 m: 20 + 10.'], ['Sí, porque un lote grande necesita mucho alambre.']] }, [
        ['Antes de leer las opciones: cercar es rodear, así que se pide el perímetro.', {}],
        ['Se suman los cuatro lados: 60 m. Entonces la respuesta es No.', {}, '$20 + 10 + 20 + 10 = 60$'],
        ['A multiplica: eso es el área, la superficie, en metros cuadrados.', { luz: [0], nota: { 0: 'es el área' } }],
        ['C suma solo dos lados: le falta la otra mitad del borde.', { luz: [2], nota: { 2: 'dos lados' } }],
        ['D da una razón que suena bien, pero no sale de ninguna cuenta.', { luz: [3], nota: { 3: 'sin cuenta' } }],
        ['B rodea los cuatro lados. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Decide primero si la situación pide rodear o cubrir.'),
      xpHaz('hoja', 'Un salón de 8 m por 5 m se cubrirá con baldosas de 1 m². Diego dice que necesita 26 baldosas. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 · (8 + 5) = 26.'], ['No, necesita 40, porque cubrir es contar cuadros: 8 · 5.'], ['No, necesita 13: 8 + 5.'], ['Sí, porque las baldosas se ponen por el borde.']], pista: 'Las baldosas cubren todo el piso. ¿Eso es rodear o cubrir?' }, 'Cubrir es área: $8 \\cdot 5 = 40$ baldosas.')],
    cierre: 'Rodear suma lados en metros; cubrir cuenta cuadros en m²; y 1 m² son 10 000 cm².',
  });

  xpAmplia('icf-ma-medida-2', {
    conecta: 'icf-ma-medida-1',
    desde: [
      ['Desde cero: radio, diámetro y π',
        xpMira('dibujo', 'El círculo no tiene lados. Para medirlo se usan su **radio**, su **diámetro** y un número especial: **π**.', { dib: circulo, v: { r: 0, d: 0, e: 0, t: '' }, alto: 196 }, [
          ['En la lección de perímetro y área viste que rodear suma lados y cubrir cuenta cuadros.', {}],
          ['El círculo no tiene lados. Su centro es el punto del medio.', { t: 'centro' }],
          ['El radio va del centro hasta el borde. Aquí mide 3.', { r: 1, t: 'radio' }],
          ['El diámetro cruza de borde a borde por el centro: son dos radios, 6.', { r: 1, d: 1, t: 'diámetro = 2 radios' }],
          ['Si estiras el borde, mide un poco más de 3 diámetros: unas 3.14 veces.', { d: 1, e: 1, t: 'borde ≈ 3.14 diámetros' }],
          ['Ese número, 3.14…, se llama π. Por eso el borde es π por el diámetro.', { d: 1, e: 1, t: 'borde = π · d' }, '$\\pi \\cdot 6 = 2\\pi \\cdot 3$'],
        ], 'Diámetro = 2 radios; el borde del círculo mide π por el diámetro.'),
        xpHaz('fichas', 'Una rueda tiene **radio** 20 cm. Pon su diámetro y lo que avanza en una vuelta, con $\\pi \\approx 3.14$.', { slots: fila('diámetro', 'una vuelta (cm)'), fichas: ['40', '125.6', '62.8', '10', '1256'], meta: ['40', '125.6'], alto: 96, pista: 'El diámetro son dos radios. En una vuelta, la rueda avanza su borde.' }, '$d = 40$ y $3.14 \\cdot 40 = 125.6$ cm.')],
    ],
    despues: [
      ['Más difícil: radio frente a diámetro',
        xpMira('dibujo', 'La trampa más común con círculos: el problema da el **diámetro** y la fórmula del área pide el **radio**.', { dib: circulo, v: { r: 0, d: 1, e: 0, dd: 'd = 30 cm', t: '' }, alto: 196 }, [
          ['Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', {}],
          ['La fórmula del área usa el radio, no el diámetro: primero se parte en dos.', { r: 1, rr: 'r = 15', t: 'radio 15' }],
          ['El área es π por 15 al cuadrado: 225π cm².', { r: 1, rr: 'r = 15', t: '225π' }, '$\\pi \\cdot 15^2 = 225\\pi$'],
          ['Quien usa el 30 obtiene 900π: cuatro veces más. Trampa.', { t: '900π: trampa' }, '$30^2 = 900$'],
          ['Dos pizzas de 20 cm de diámetro, con radio 10, dan 200π entre las dos.', { t: '2 · 100π' }, '$2 \\cdot \\pi \\cdot 10^2 = 200\\pi$'],
          ['Una sola de 30 cm, con 225π, trae más que las dos de 20.', { t: '225π > 200π' }],
        ], 'Si te dan el diámetro, pártelo en dos antes de usar πr².'),
        xpHaz('fichas', 'Un tapete redondo mide **4 m de diámetro**. Pon su radio y su área, contada en π.', { slots: fila('radio (m)', 'área (en π)'), fichas: ['2', '4', '16', '8', '1'], meta: ['2', '4'], alto: 96, pista: 'Parte el diámetro en dos y eleva ese número al cuadrado.' }, 'Radio 2: $\\pi \\cdot 2^2 = 4\\pi$ m².')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A una lámina cuadrada de 10 cm de lado se le recorta el círculo más grande posible. ¿Cuál expresión da el área que **sobra**, en cm²?', { letras: ['A', 'B', 'C', 'D'], paras: [['100 − 25π'], ['100 − 100π'], ['40 − 10π'], ['100 − 10π']] }, [
        ['Sobra el cuadrado menos el círculo: hay que hallar las dos áreas.', {}],
        ['El cuadrado de lado 10 tiene 100 cm².', {}, '$10 \\cdot 10 = 100$'],
        ['El círculo más grande toca los cuatro lados: su diámetro es 10 y su radio, 5.', {}],
        ['B usa 10 como radio: confunde el radio con el diámetro.', { luz: [1], nota: { 1: 'diámetro' } }],
        ['C resta bordes y D usa π por el diámetro, la fórmula del borde. No son áreas.', { luz: [2, 3], nota: { 2: 'bordes', 3: 'borde' } }],
        ['A resta π por 5 al cuadrado. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }, '$100 - 25\\pi \\approx 21.5$'],
      ], 'En una figura compuesta, halla cada pieza con su fórmula y luego suma o resta.'),
      xpHaz('hoja', 'Un parque cuadrado de 20 m de lado tiene en el centro una fuente redonda de **6 m de diámetro**. Subraya el área de prado que queda, en m².', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['400 − 36π'], ['400 − 9π'], ['80 − 6π'], ['400 − 6π']], pista: 'La fuente da el diámetro. ¿Qué número va al cuadrado en el área del círculo?' }, 'Radio 3: $400 - 9\\pi$ m² de prado.')],
    cierre: 'El radio es la mitad del diámetro; el área usa el radio al cuadrado, y lo compuesto se suma o se resta.',
  });

  xpAmplia('icf-ma-medida-3', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es el volumen',
        xpMira('dibujo', 'El **volumen** es cuánto espacio ocupa algo. Se mide con **cubitos**, como el área se medía con cuadritos.', { dib: caja, v: { a: 1, b: 1, c: 1, t: '' }, alto: 176 }, [
          ['En la lección de círculos viste que el área del círculo es π por el radio al cuadrado.', {}],
          ['El volumen es cuánto espacio ocupa algo. Se mide con cubitos.', {}],
          ['Un cubito de 1 cm de largo, ancho y alto es un centímetro cúbico: 1 cm³.', { t: '1 cm³' }],
          ['Una caja de 3 por 2 por 2 se llena con 12 cubitos: 12 cm³.', { a: 3, b: 2, c: 2, t: '12 cm³' }, '$3 \\cdot 2 \\cdot 2 = 12$'],
          ['La capacidad es cuánto líquido cabe adentro de un recipiente.', { t: 'capacidad' }],
          ['Un cubo de 10 cm de lado guarda justo 1 litro: 1 000 cm³.', { t: '1 L = 1 000 cm³' }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
        ], 'Volumen en cubitos (cm³, m³); capacidad en litros: 1 L = 1 000 cm³.'),
        xpHaz('fichas', 'Un cartón de leche mide 10 cm por 10 cm de base y 20 cm de alto. Pon su volumen en cm³ y en litros.', { slots: fila('cm³', 'litros'), fichas: ['2 000', '2', '200', '20', '0.2'], meta: ['2 000', '2'], alto: 96, pista: 'Multiplica las tres medidas. Cada 1 000 cm³ es un litro.' }, '$10 \\cdot 10 \\cdot 20 = 2\\,000$ cm³: 2 litros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de volumen',
        xpMira('dibujo', 'Así como 1 m² son 10 000 cm², un **metro cúbico** guarda muchísimos centímetros cúbicos: el cambio va **al cubo**.', { dib: alcubo, v: { q: 0, a: 0, b: 0, l: 0, r: 0 }, alto: 238 }, [
          ['Un metro tiene 100 cm. ¿Cuántos cm³ tiene un metro cúbico?', { q: 1 }],
          ['Un metro cúbico es un cubo de 100 por 100 por 100 centímetros.', { a: 1 }],
          ['Son 100 por 100 por 100: un millón de centímetros cúbicos.', { b: 1 }, '$100^3 = 1\\,000\\,000$'],
          ['Cada litro son 1 000 cm³, así que en 1 m³ caben 1 000 litros.', { l: 1 }, '$1\\,000\\,000 \\div 1\\,000 = 1\\,000$'],
          ['Largo: por 100. Área: por 100 al cuadrado. Volumen: por 100 al cubo.', { r: 1 }],
        ], '1 m³ = 1 000 000 cm³ = 1 000 litros.'),
        xpHaz('fichas', 'Un tanque de **2 m³** se llena con baldes de 10 litros. Pon los litros del tanque y cuántos baldes hacen falta.', { slots: fila('litros', 'baldes'), fichas: ['2 000', '200', '20', '2 000 000', '20 000'], meta: ['2 000', '200'], alto: 96, pista: 'Cada metro cúbico son 1 000 litros. Después reparte en baldes de 10.' }, '$2 \\cdot 1\\,000 = 2\\,000$ L y $2\\,000 \\div 10 = 200$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque cilíndrico tiene 1 m de radio y 2 m de alto. ¿Cuántos litros le caben? Usa $\\pi \\approx 3.14$.', { letras: ['A', 'B', 'C', 'D'], paras: [['6.28 litros'], ['6 280 litros'], ['25 120 litros'], ['2 093 litros']] }, [
        ['Cilindro: área de la base por la altura. La base es un círculo de radio 1.', {}],
        ['Base: π por 1 al cuadrado, 3.14 m². Por 2 de alto: 6.28 m³.', {}, '$3.14 \\cdot 1^2 \\cdot 2 = 6.28$'],
        ['A deja metros cúbicos y los llama litros: unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['C usa 2 como radio: confunde el radio con el diámetro.', { luz: [2], nota: { 2: 'diámetro' } }],
        ['D toma un tercio, como si fuera un cono. Pero es un cilindro.', { luz: [3], nota: { 3: 'es un cono' } }],
        ['Cada metro cúbico son 1 000 litros: 6 280 litros. B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula el volumen en m³ y conviértelo a litros al final.'),
      xpHaz('hoja', 'Una piscina mide 5 m de largo, 3 m de ancho y 1.2 m de hondo. Subraya cuántos litros le caben.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['18 litros'], ['18 000 litros'], ['9.2 litros'], ['1 800 litros']], pista: 'Multiplica las tres medidas en metros y fíjate en la unidad del resultado.' }, '$5 \\cdot 3 \\cdot 1.2 = 18$ m³, que son 18 000 litros.')],
    cierre: 'Volumen es base por altura en cubitos; 1 L = 1 000 cm³ y 1 m³ = 1 000 L.',
  });
}
;
//#archivo js/explora-icf-ma-5.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a 24 (o v.h): recta y = b + m x, con el escalón entre p y q.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const ejes = (K, h) => { let s = ''; for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm'); for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : ''); return s; };
  const plano = (v, K) => { const h = 24, f = x => v.b + v.m * x, seg = (b, m, cls) => K.pl([[X(0), Y(b, h)], [X(8), Y(b + m * 8, h)]], cls); return ejes(K, h) + seg(v.b, v.m, 'la gr') + K.f(v.e, K.pl([[X(v.p), Y(f(v.p), h)], [X(v.q), Y(f(v.p), h)], [X(v.q), Y(f(v.q), h)]], 'lg gr') + K.c(X(v.p), Y(f(v.p), h), 5, 'fG') + K.c(X(v.q), Y(f(v.q), h), 5, 'fG')) + K.f(v.s, seg(v.b2, v.m2, 'lf gr')) + K.t(180, 20, v.t || '', 'ta'); };
  const D = { b: 4, m: 2, p: 1, q: 3, e: 0, s: 0, b2: 12, m2: 1, t: '' };
  // Barra de fijo más n pedazos.
  const barra = (v, K) => { const u = 7; return K.r(30, 60, v.b * u, 34, 'fg', 0) + Array.from({ length: Math.round(v.n) }, (_, i) => K.r(30 + (v.b + i * v.m) * u, 60, v.m * u, 34, 'fa', 0)).join('') + K.t(30, 48, 'fijo', 's tm', 'start') + K.t(170, 128, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres tasas: la carretera partida en horas, el precio partido en kilos y el hongo que crece cada día.
  const unidades = (v, K) => {
    const uni = (y, num, que, cada, cls, on) => K.f(on, K.t(294, y, num, `b ${cls}`)) + K.f(v.n, K.t(294, y + 18, que, `s ${cls}`)) + K.f(v.p, K.t(294, y + 34, cada, 's'));
    let h = K.t(20, 18, '180 km en 3 h', 's tm', 'start') + K.l(20, 54, 236, 54, 'lm');
    for (let i = 0; i < 4; i++) h += K.l(20 + 72 * i, 49, 20 + 72 * i, 59, 'lm');
    for (let i = 0; i < 3; i++) h += K.f(lim(v.a * 3 - i), K.l(20 + 72 * i, 54, 20 + 72 * (i + lim(v.a * 3 - i)), 54, 'la gr') + K.t(56 + 72 * i, 74, '60 km', 's ta'));
    h += VV.carro(20 + 216 * v.a, 51, { w: 30, rueda: v.a * 720 }) + uni(40, '60', 'km', 'por hora', 'ta', lim(v.a * 4 - 3));
    let kg = K.t(20, 98, 'de 2 a 6 kg: sube $12', 's tm', 'start');
    for (let i = 0; i < 4; i++) kg += K.r(20 + 55 * i, 106, 50, 26, 'fc', 5) + K.f(lim(v.b * 4 - i), K.r(20 + 55 * i, 106, 50, 26, 'fg', 5) + K.t(45 + 55 * i, 123, '$3', 's'));
    h += K.f(lim(v.b * 5), kg) + uni(112, '3', '$', 'por kilo', 'tg', lim(v.b * 4 - 3));
    let mm = K.t(20, 158, '20 mm en 5 días', 's tm', 'start') + K.l(14, 212, 240, 212, 'lm');
    for (let i = 0; i < 5; i++) mm += K.r(26 + 44 * i, 212 - 8 * (i + 1) * lim(v.c * 5 - i), 28, 8 * (i + 1) * lim(v.c * 5 - i), 'ff', 4) + K.t(40 + 44 * i, 228, i + 1, 's tm');
    return h + K.f(lim(v.c * 5), mm) + uni(180, '4', 'mm', 'por día', 'tf', lim(v.c * 5 - 4));
  };
  // El total de 50: el fijo se aparta, el resto se parte en horas de 7 y al final se vuelve a armar.
  const quitaFijo = (v, K) => {
    const dy = 58 * v.q * (1 - v.c);
    let h = K.t(170, 28, 'total: 50', 'b') + K.r(30, 46, 280, 34, 'fn d', 4);
    let b = '';
    if (v.r < 0.5) b = K.r(114, 46, 196, 34, 'fa', 4) + K.t(212, 68, v.q > 0.5 ? '50 − 15 = 35' : '7 por cada hora', 's');
    else for (let i = 0; i < 5; i++) b += K.r(114 + 39.2 * i + 2 * v.r, 46, 39.2 - 4 * v.r, 34, 'fa', 4) + K.t(133.6 + 39.2 * i, 68, '7', 's');
    h += K.f(v.a, b + K.r(30, 46 + dy, 82, 34, 'fg', 4) + K.t(71, 68 + dy, 'fijo 15', 's'));
    h += K.f(v.r, K.cota(116, 94, 308, 94, '5 horas', 'ta')) + K.f(v.c, K.t(212, 136, '15 + 35 = 50 ✓', 'to'));
    let mal = '';
    for (let i = 0; i < 7; i++) mal += K.r(30 + 40 * i, 160, 37, 24, 'ff d', 3);
    return h + K.f(v.e, mal + K.l(152, 154, 188, 190, 'lf gr') + K.l(188, 154, 152, 190, 'lf gr') + K.t(170, 208, '50 ÷ 7 reparte también el fijo', 's tf'));
  };
  // Cuánto cuesta cada plan: el fijo (color lleno) y lo que crece con los viajes.
  const planes = (v, K) => {
    const fila2 = (y, letra, fijo, por, n, tono, lleno, cls) => K.t(30, y - 8, n > 0.5 ? `${letra}: ${fijo} + ${por === 1 ? '' : `${por} · `}${Math.round(n)}` : `${letra}: ${fijo} fijos + ${por} por viaje`, 's tm', 'start') +
      K.r(30, y, fijo * 6, 28, lleno, 4) + K.r(30 + fijo * 6, y, por * n * 6, 28, tono, 4) + K.f(lim(n), K.t(38 + (fijo + por * n) * 6, y + 20, Math.round(fijo + por * n), `b ${cls}`, 'start'));
    return K.f(v.f, fila2(40, 'A', 4, 3, v.na, 'fa', 'fA', 'ta') + fila2(110, 'B', 16, 1, v.nb, 'fg', 'fG', 'tg')) + (v.q ? VV.chip(170, 176, v.q, 'fo') : '');
  };

  // Pasos que se tocan sobre la figura (spec 2026-12-03-ma-interactiva): la escalera de escalones iguales, los puntos que faltan
  // de una recta y el camión que avanza por la carretera.
  const escalera = (v, K) => {
    const st = [[2, 3]];
    for (let i = 1; i <= 6; i++) st.push([2 + i, 3 + (i - 1) * v.h], [2 + i, 3 + i * v.h]);
    return ejes(K, 24) + K.pl(st.map(([x, y]) => [X(x), Y(y, 24)]), 'la gr') + K.c(X(2), Y(3, 24), 5, 'fG') + K.c(X(8), Y(21, 24), 5, 'fG')
      + K.t(X(2), Y(3, 24) + 17, '(2, 3)', 's tg') + K.t(X(8) - 8, Y(21, 24) - 9, '(8, 21)', 's tg', 'end') + K.t(180, 20, v.h === 3 ? '3 cm por semana' : '', 'ta');
  };
  const faltan = (v, K) => ejes(K, 24) + (v.a === 22 && v.e === 6 ? K.pl([[X(0), Y(22, 24)], [X(8), Y(6, 24)]], 'la gr') : '') + [[1, 20], [4, 14]].map(([x, y]) => K.c(X(x), Y(y, 24), 5, 'fG') + K.t(X(x) + 9, Y(y, 24) - 7, y, 's tg', 'start')).join('')
    + K.t(X(0) + 20, Y(v.a, 24) + 4, v.a, 'ta', 'start') + K.t(X(8) - 20, Y(v.e, 24) + 4, v.e, 'ta', 'end');
  const ruta = (v, K) => {
    const C = k => 30 + k * 280 / 120; let s = K.l(30, 112, 310, 112, 'gr') + K.t(30, 34, 'con 45 galones: 360 km', 's tm', 'start') + K.t(310, 34, 'ahora: 10 galones', 's tg', 'end');
    for (let k = 0; k <= 120; k += 10) s += K.l(C(k), 112, C(k), k % 20 ? 117 : 121, 'lm') + (k % 20 ? '' : K.t(C(k), 136, k, 's tm'));
    return s + K.l(30, 112, C(v.k), 112, 'la gr') + VV.carro(C(v.k) - 15, 96, { w: 30, rueda: v.k * 9 }) + K.t(310, 152, 'km', 's tm', 'end');
  };

  xpLec('icf-ma-lineal-1', [
    ['Por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: la **pendiente** es lo que sube entre lo que avanza.', { dib: plano, v: { ...D }, alto: 204 }, [
        ['Un tanque empieza con cuatro litros y se va llenando.', {}],
        ['Del minuto 1 al 3 avanza dos minutos.', { e: 1 }, '$3 - 1 = 2$'],
        ['Y sube de 6 a 10: cuatro litros.', {}, '$10 - 6 = 4$'],
        ['Cuatro litros en dos minutos: dos por minuto.', { t: '2 litros por minuto' }, '$4 \\div 2 = 2$'],
        ['En otro tramo, del 2 al 7, también da dos.', { p: 2, q: 7 }, '$10 \\div 5 = 2$'],
      ], 'Pendiente: lo que sube entre lo que avanza, igual en toda la recta.'),
      xpHaz('dibujo', 'De la semana **2** a la **8** una planta pasa de **3** a **21** cm. Arrastra el primer escalón: los demás lo copian. Haz que la escalera llegue al segundo punto.', { dib: escalera, v: { h: 0 }, metas: { h: 3 }, alto: 204,
        manijas: [{ k: 'h', min: 0, max: 3.5, paso: 0.5, cara: 'v', en: v => [X(3), Y(3 + v.h, 24)], de: (x, y) => (176 - y) / 144 * 24 - 3 }],
        lee: v => `$6$ escalones de $${v.h}$ suben $${6 * v.h}$`, dice: () => 'Entre los seis escalones tienen que subir de 3 a 21.' }, '$18 \\div 6 = 3$ cm por semana: eso sube cada escalón.')],
    ['Sube, baja o nada',
      xpMira('dibujo', 'Segunda idea: el **signo** dice si crece o baja.', { dib: plano, v: { ...D, b: 4, m: 2 }, alto: 204 }, [
        ['Si sube hacia la derecha, es positiva.', { t: 'pendiente 2' }],
        ['Más empinada: cambia más rápido.', { b: 0, m: 3, t: 'pendiente 3' }],
        ['Horizontal: no cambia, la pendiente es cero.', { b: 12, m: 0, t: 'pendiente 0' }],
        ['Si baja hacia la derecha, es negativa.', { b: 20, m: -2, t: 'pendiente −2' }],
        ['Una batería que se gasta baja; un ahorro sube.', {}],
      ], 'Positiva sube, negativa baja, cero no cambia.'),
      xpHaz('dibujo', 'La recta empieza en **20** y baja **2 por cada 1**. Arrastra su final hasta donde llega en **8**.', { dib: (v, K) => plano({ ...D, b: 20, m: (v.e - 20) / 8 }, K), v: { e: 20 }, metas: { e: 4 }, alto: 204,
        manijas: [{ k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        lee: v => `$(${v.e} - 20) \\div 8 = ${Math.round((v.e - 20) / 8 * 100) / 100}$`, dice: () => 'Son ocho pasos y en cada uno baja 2.' }, 'Baja 16 en 8 pasos: pendiente −2.')],
    ['Con unidades',
      xpMira('dibujo', 'Tercera idea: la pendiente lleva **dos unidades**.', { dib: unidades, v: { a: 0, b: 0, c: 0, n: 0, p: 0 }, alto: 236 }, [
        ['180 kilómetros en 3 horas: se reparten.', { a: 1 }, '$180 \\div 3 = 60$'],
        ['De 2 a 6 kilos el precio sube 12.', { b: 1 }, '$12 \\div 4 = 3$'],
        ['Un hongo crece 20 milímetros en 5 días.', { c: 1 }, '$20 \\div 5 = 4$'],
        ['Primero se nombra lo que cambia.', { n: 1 }],
        ['Después, por cada cuánto: kilómetros por hora.', { p: 1 }],
      ], 'Lo que cambia por cada unidad de lo que avanza.'),
      xpHaz('dibujo', 'Un camión recorre **360 km** con **45 galones**. Arrastra el camión hasta donde llega con **10 galones**.', { dib: ruta, v: { k: 0 }, metas: { k: 80 }, alto: 160,
        manijas: [{ k: 'k', min: 0, max: 120, paso: 10, cara: 'h', en: v => [30 + v.k * 280 / 120, 112], de: x => (x - 30) * 120 / 280 }],
        lee: v => (v.k ? `$${v.k} \\div 10 = ${v.k / 10}$ km por galón` : ''), dice: () => 'Halla primero cuántos kilómetros hace con un solo galón.' }, '$360 \\div 45 = 8$ km por galón: con 10 galones, 80 km.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una vela mide **20 cm** a la hora 1 y **14 cm** a la hora 4, y baja parejo. Arrastra los puntos de la hora **0** y de la hora **8**.', { dib: faltan, v: { a: 12, e: 12 }, metas: { a: 22, e: 6 }, alto: 204,
        manijas: [{ k: 'a', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(0), Y(v.a, 24)], de: (x, y) => (176 - y) / 144 * 24 }, { k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        dice: () => 'Baja 6 en 3 horas: mira cuánto es en una sola.' }, '$6 \\div 3 = 2$ por hora: empezó en 22 y a la hora 8 le quedan 6.')],
  ], 'Sube entre avanza, con su signo y sus dos unidades.');

  xpLec('icf-ma-lineal-2', [
    ['Fijo más por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: muchos cobros son **un fijo más algo por cada unidad**.', { dib: barra, v: { b: 10, m: 4, n: 0, t: '' }, alto: 148 }, [
        ['Entrar vale diez mil: se paga una sola vez.', { t: '10' }],
        ['Cada juego vale cuatro mil: uno.', { n: 1, t: '10 + 4 = 14' }],
        ['Con tres juegos se suman tres veces cuatro.', { n: 3, t: '10 + 4 · 3 = 22' }, '$10 + 4 \\cdot 3 = 22$'],
        ['Con x juegos: diez más cuatro equis.', { t: '10 + 4x' }, '$y = 10 + 4x$'],
        ['El fijo no se multiplica: se paga una vez.', {}],
      ], 'Total = fijo + cambio · cantidad.'),
      xpHaz('fichas', 'Una pizzería cobra 18 por la base y 3 por ingrediente. Pon lo fijo, el cambio y el precio con 4 ingredientes.', { slots: fila('fijo', 'cambio', 'con 4'), fichas: ['18', '3', '30', '21', '84', '12'], meta: ['18', '3', '30'], alto: 96, pista: 'La base se paga una vez; cada ingrediente suma.' }, '$18 + 3 \\cdot 4 = 30$.')],
    ['En el plano',
      xpMira('dibujo', 'Segunda idea: lo fijo es **donde empieza** la recta; el cambio, **su inclinación**.', { dib: plano, v: { ...D, b: 0, m: 2 }, alto: 204 }, [
        ['Sin fijo, la recta empieza en cero.', { t: 'y = 2x' }],
        ['Con un fijo de seis, empieza más arriba.', { b: 6, t: 'y = 6 + 2x' }],
        ['Si cada unidad vale menos, se inclina menos.', { m: 1, t: 'y = 6 + x' }],
        ['Si se gasta, baja: se resta.', { b: 20, m: -2, t: 'y = 20 − 2x' }],
        ['Leerla al revés: empieza en 20 y pierde 2 cada vez.', {}],
      ], 'Corta el eje en lo fijo y se inclina según el cambio.'),
      xpHaz('dibujo', 'Arma la recta de **8 fijos y 1.5 por cada uno**.', { dib: (v, K) => plano({ ...D, b: v.b, m: v.m }, K), v: { b: 0, m: 0 }, metas: { b: 8, m: 1.5 }, alto: 290, manijas: [{ k: 'b', min: 0, max: 12, paso: 2, et: 'fijo' }, { k: 'm', min: 0, max: 1.5, paso: 0.5, et: 'por cada uno' }], lee: v => `$y = ${v.b} + ${v.m}x$`, dice: () => 'Mira dónde empieza y cuánto sube por paso.' }, 'Empieza en 8 y sube 1.5 por paso.')],
    ['Devolverse',
      xpMira('dibujo', 'Tercera idea: si se conoce el total, **se quita lo fijo y se reparte**.', { dib: quitaFijo, v: { a: 0, q: 0, r: 0, c: 0, e: 0 }, alto: 218 }, [
        ['Pagué 50: quince fijos y siete por hora.', { a: 1 }, '$15 + 7x = 50$'],
        ['Lo fijo se quita de los dos lados.', { q: 1 }, '$50 - 15 = 35$'],
        ['Lo que queda se reparte entre siete.', { r: 1 }, '$35 \\div 7 = 5$'],
        ['Se comprueba: quince más siete por cinco.', { c: 1 }, '$15 + 35 = 50$'],
        ['Dividir antes de quitar el fijo es el error típico.', { e: 1 }],
      ], 'Quita lo fijo, reparte y comprueba.'),
      xpHaz('fichas', 'Un celular tiene 96 fotos y toma 12 por día. Pon cuántas faltan para 180 y en cuántos días se llega.', { slots: fila('faltan', 'días'), fichas: ['84', '7', '15', '276', '8'], meta: ['84', '7'], alto: 96, pista: 'Quita las que ya tiene.' }, '$180 - 96 = 84$ y $84 \\div 12 = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Por 3 clases se pagan 44 y por 8 clases, 84, con matrícula incluida. Pon lo de cada clase, la matrícula y lo de 10 clases.', { slots: fila('por clase', 'matrícula', '10 clases'), fichas: ['8', '20', '100', '10', '24', '80'], meta: ['8', '20', '100'], alto: 96, pista: 'De 3 a 8 clases sube 40 en cinco clases.' }, '$40 \\div 5 = 8$; $44 - 24 = 20$; $20 + 80 = 100$.')],
  ], 'Fijo más cambio por cantidad; y para devolverse, quita y reparte.');

  xpLec('icf-ma-lineal-3', [
    ['El cruce',
      xpMira('dibujo', 'Empecemos por la idea: dos planes empatan **en el cruce**.', { dib: plano, v: { ...D, b: 4, m: 2, s: 0, b2: 12, m2: 1 }, alto: 204 }, [
        ['El plan A empieza en 4 y sube 2 por cada uno.', { t: 'A: 4 + 2x' }],
        ['El plan B empieza en 12 y sube solo 1.', { s: 1, t: 'B: 12 + x' }],
        ['Al comienzo se llevan ocho.', {}, '$12 - 4 = 8$'],
        ['Con cada unidad A se acerca uno.', {}, '$2 - 1 = 1$'],
        ['Se alcanzan en ocho: los dos valen veinte.', { t: 'x = 8, los dos 20' }, '$8 \\div 1 = 8$'],
      ], 'Empate: lo que se llevan entre lo que se acercan.'),
      xpHaz('fichas', 'A: 3 fijos y 5 por día. B: 15 fijos y 2 por día. Pon cuánto se llevan al comienzo, cuánto se acercan por día y el día del empate.', { slots: fila('se llevan', 'se acercan', 'empate'), fichas: ['12', '3', '4', '18', '7', '6'], meta: ['12', '3', '4'], alto: 96, pista: 'Resta los fijos, resta los cambios y reparte.' }, '$12 \\div 3 = 4$ días: los dos valen 23.')],
    ['De cada lado',
      xpMira('dibujo', 'Segunda idea: **antes** del cruce gana el de menor fijo; **después**, el que sube menos.', { dib: plano, v: { ...D, b: 2, m: 2, s: 1, b2: 10, m2: 0 }, alto: 204 }, [
        ['B cobra diez fijos y ya no sube.', { t: 'empatan en 4' }],
        ['A empieza en dos y sube dos por cada uno.', {}],
        ['Con dos unidades A va en seis: gana A.', { t: 'antes: gana A' }, '$2 + 2 \\cdot 2 = 6$'],
        ['Con siete, A va en dieciséis: gana B.', { t: 'después: gana B' }, '$2 + 2 \\cdot 7 = 16$'],
        ['Prueba siempre un número de cada lado.', {}],
      ], 'Antes del cruce, menor fijo; después, menor pendiente.'),
      xpHaz('fichas', 'A: 6 por clase. B: 30 fijos y 1 por clase. Empatan en 6. Pon lo que cuesta cada uno con 10 clases.', { slots: fila('A', 'B'), fichas: ['60', '40', '36', '310', '31'], meta: ['60', '40'], alto: 96, pista: 'Usa diez clases en cada plan.' }, 'A 60 y B 40: después del empate gana B.')],
    ['Decidir',
      xpMira('dibujo', 'Tercera idea: se decide con **lo que vas a usar**.', { dib: planes, v: { f: 0, na: 0, nb: 0, q: '' }, alto: 196 }, [
        ['A: cuatro fijos y tres por viaje. B: dieciséis y uno.', { f: 1 }],
        ['Con tres viajes, A cuesta trece.', { na: 3 }, '$4 + 9 = 13$'],
        ['Y B cuesta diecinueve: conviene A.', { nb: 3, q: '3 viajes: conviene A' }, '$16 + 3 = 19$'],
        ['Con doce viajes, A cuesta cuarenta.', { na: 12, q: '' }, '$4 + 36 = 40$'],
        ['Y B, veintiocho: ahora conviene B.', { nb: 12, q: '12 viajes: conviene B' }, '$16 + 12 = 28$'],
      ], 'No hay plan mejor: hay plan mejor para tu cantidad.'),
      xpHaz('fichas', 'A: 25 fijos y 2 por GB. B: 5 por GB. Usas 10 GB. Pon lo que cuesta cada uno.', { slots: fila('A', 'B'), fichas: ['45', '50', '27', '70', '15'], meta: ['45', '50'], alto: 96, pista: 'Calcula los dos con diez.' }, 'A 45 y B 50: para 10 GB conviene A.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Comprar una impresora cuesta 240 y cada hoja sale a 1. En la tienda cada hoja vale 4 y no hay fijo. Pon cuánto se ahorra por hoja y con cuántas hojas se recupera.', { slots: fila('ahorro', 'hojas'), fichas: ['3', '80', '60', '5', '240'], meta: ['3', '80'], alto: 96, pista: 'Resta lo de cada hoja y reparte lo fijo.' }, '$4 - 1 = 3$ y $240 \\div 3 = 80$.')],
  ], 'Halla el cruce, prueba cada lado y decide con tu cantidad.');
}
;
//#archivo js/explora-icf-ma-5-pasos.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano
// cartesiano, la letra que guarda un número y la tabla para comparar, hasta las trampas que más salen (lo empinado que depende de la
// escala, el fijo cambiado por la pendiente, el empate que no es entero, el «siempre» que no se cumple).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a h. Punto (px, py) con sus guías; recta de (0, b) con pendiente m si `lin`.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const plano = (v, K) => {
    const h = v.h || 24; let s = '';
    for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm');
    for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : '');
    if (v.ex) s += K.t(308, 170, v.ex, 's tg', 'end');
    if (v.ey) s += K.t(58, 26, v.ey, 's ta', 'start');
    if (v.lin) s += K.pl([[X(0), Y(v.b, h)], [X(8), Y(v.b + v.m * 8, h)]], 'la gr');
    if (v.pt) s += K.l(X(v.px), 176, X(v.px), Y(v.py, h), 'lg d') + K.l(52, Y(v.py, h), X(v.px), Y(v.py, h), 'lg d') + K.c(X(v.px), Y(v.py, h), 6, 'fG');
    return s + K.t(190, 20, v.t || '', 'ta');
  };
  const P0 = { h: 24, b: 0, m: 0, lin: 0, pt: 0, px: 0, py: 0, ex: '', ey: '', t: '' };

  const lim = x => Math.max(0, Math.min(1, x));
  // La letra como caja: arriba la caja x, abajo lo que cada frase le hace; al final todas se llenan con 4.
  const cajaLetra = (v, K) => {
    const llena = v.f > 0.5, caja = (x, y) => K.r(x, y, 32, 32, 'fa', 6) + K.t(x + 16, y + 22, llena ? '4' : 'x', llena ? 'b tg' : 'b');
    const fila2 = (y, on, expr, dice, cuerpo, res) => K.f(on, K.t(16, y + 14, expr, 'b ta', 'start') + K.t(16, y + 31, dice, 's tm', 'start') + cuerpo + K.f(v.f, K.t(304, y + 22, `= ${res}`, 'b tg')));
    let h = K.f(v.s, K.pl([[20, 56], [40, 56], [40, 44], [60, 44], [60, 32], [80, 32], [80, 20]], 'lm gr') + VV.punto(80, 20, 'fG', 4) + K.t(54, 72, 'por unidad', 's tm'));
    h += K.f(v.k, `<g class="xv-flota">${caja(150, 20)}</g>` + K.t(196, 41, llena ? 'x vale 4' : '¿qué número?', llena ? 'tg' : 's tm', 'start'));
    let unos = '';
    for (let i = 0; i < 5; i++) unos += K.r(172 + 17 * i, 143, 14, 14, 'fg', 3);
    h += fila2(84, v.a, '2x', 'el doble', caja(130, 84) + caja(168, 84), 8);
    h += fila2(134, v.b, 'x + 5', 'aumentado en 5', caja(130, 134) + unos, 9);
    return h + fila2(184, v.c, '3x − 1', 'triple menos 1', caja(130, 184) + caja(168, 184) + caja(206, 184) + K.t(248, 206, '−', 'b tf') + K.r(258, 193, 14, 14, 'ff d', 3), 11);
  };
  // C = 50 + 20m en columnas mes a mes; con signo negativo, cada mes resta.
  const mensual = (v, K) => {
    const baja = v.d > 0.5;
    let h = K.f(v.e, K.t(114, 26, 'C =', 'b', 'end') + K.t(140, 26, baja ? '150' : '50', 'b tg') + K.t(172, 26, baja ? '−' : '+', 'b') + K.t(206, 26, '20m', 'b ta') +
      K.l(24, 196, 328, 196, 'lm') + [0, 1, 2, 3, 4, 5].map(i => K.t(55 + 50 * i, 212, i, 's tm')).join('') + K.t(180, 228, 'meses (m)', 's tm'));
    h += K.f(v.f, K.t(138, 46, 'fijo', 's tg')) + K.f(v.g, K.t(216, 46, baja ? 'resta cada mes' : 'por cada mes', 's ta'));
    for (let i = 0; i < 6; i++) {
      const x = 40 + 50 * i, sube = 50 + 20 * i, total = sube + (150 - 20 * i - sube) * v.d, alto = total * 0.85;
      const col = baja ? K.r(x, 68.5, 30, 127.5, 'fn d', 3) + K.r(x, 196 - alto, 30, alto, 'fa', 3)
        : K.r(x, 196 - Math.min(50, total) * 0.85, 30, Math.min(50, total) * 0.85, 'fg', 3) + (total > 50.5 ? K.r(x, 196 - alto, 30, alto - 42.5, 'fa', 3) : '');
      h += K.f(i ? lim(v.n - i + 1) : v.f, col + K.t(x + 15, 190 - alto, Math.round(total), 's'));
    }
    return h + K.f(v.h, K.pl([[284, 48], [326, 48], [326, 199], [284, 199], [284, 48]], 'lf gr'));
  };
  // La tabla de los dos planes, con sus columnas dibujadas debajo.
  const comparaTabla = (v, K) => {
    const X = i => 62 + 45 * i, C = i => X(i) + 20.5;
    let g = K.t(30, 18, 'usos', 's tm') + K.t(30, 43, 'A', 'ta') + K.t(30, 69, 'B', 'tg') + K.l(50, 212, 330, 212, 'lm');
    for (let i = 0; i < 6; i++) g += K.t(C(i), 18, i + 1, 's tm') + K.r(X(i), 27, 41, 22, 'fc', 5) + K.r(X(i), 53, 41, 22, 'fc', 5);
    let ejemplo = K.r(78, 104, 76, 34, 'fg', 6) + K.t(116, 126, 'fijo', 's');
    for (let i = 0; i < 3; i++) ejemplo += K.r(158 + 38 * i, 104, 34, 34, 'fa', 6) + K.t(175 + 38 * i, 126, 'uso', 's');
    let h = K.f(v.e * (1 - lim(v.t * 3)), ejemplo) + K.f(v.t, g) + K.f(lim(v.h), K.r(X(Math.max(1, v.h) - 1) - 2, 25, 45, 52, Math.round(v.h) === 5 ? 'fo' : 'fa', 7));
    for (let i = 0; i < 6; i++) {
      const on = lim(v.n - i), a = 12 + 2 * i, b = 4 * (i + 1);
      h += K.f(on, K.t(C(i), 43, a, 's ta') + K.t(C(i), 69, b, 's tg') + K.r(C(i) - 16, 212 - 4 * a * on, 15, 4 * a * on, 'fa', 2) + K.r(C(i) + 1, 212 - 4 * b * on, 15, 4 * b * on, 'fg', 2));
    }
    h += K.f(lim((v.h - 4.5) * 2), v.h > 5.5 ? VV.chip(284, 101, 'B más caro', 'fg') : VV.chip(C(4), 101, 'empate', 'fo'));
    return h + (v.f > 0.5 ? K.f(lim(2 * v.f - 1), K.t(112, 234, 'A: 10 + 2x', 'ta') + K.t(244, 234, 'B: 4x', 'tg')) : K.f(v.e, K.t(170, 234, 'cobro = fijo + por uso · usos', 's tm')));
  };
  // Las rectas de las copias: la distancia se acorta, el cruce cae en 3.5 y se prueban 3 y 4.
  const copias = (v, K) => {
    const E = VV.ejes(46, 186, 260, 150, { xmax: 5, ymax: 16, xp: 1, yp: 4, xl: 'copias', yl: 'miles' }), P = (x, y) => [E.px(x), E.py(y)];
    let h = E.h + K.f(lim(v.a * 3), K.pl([P(0, 0), P(5 * v.a, 15 * v.a)], 'la gr') + K.pl([P(0, 7), P(5 * v.a, 7 + 5 * v.a)], 'lg gr')) +
      K.f(v.a, K.t(318, E.py(15) + 4, 'A', 'ta') + K.t(318, E.py(12) + 4, 'B', 'tg'));
    h += K.f(v.g, K.l(...P(0, 0), ...P(0, 7), 'lf gr') + K.t(52, E.py(7) - 10, '7 mil', 's tf', 'start'));
    for (let x = 1; x <= 3; x++) h += K.f(lim(v.k * 3 - x + 1), K.l(...P(x, 3 * x), ...P(x, 7 + x), 'lf gr') + K.t(E.px(x), E.py(7 + x) - 10, 7 - 2 * x, 's tf'));
    h += K.f(v.c, K.l(...P(3.5, 0), ...P(3.5, 10.5), 'lf d') + K.c(...P(3.5, 10.5), 5, 'fF') + K.t(E.px(3.5), 204, '3.5', 's tf'));
    h += K.f(v.d, VV.punto(...P(4, 12), 'fA', 5) + VV.punto(...P(4, 11), 'fG', 5) + K.t(E.px(4) - 8, E.py(12) - 7, '12', 's ta', 'end') + K.t(E.px(4) + 10, E.py(11) + 19, '11', 's tg', 'start'));
    h += K.f(v.e, K.l(...P(3, 0), ...P(3, 9), 'lm d') + K.l(...P(4, 0), ...P(4, 11), 'lm d') + K.c(...P(3, 9), 5, 'fA') + K.c(...P(3, 10), 5, 'fG'));
    return h + (v.q ? VV.chip(142, 48, v.q, v.c > 0.5 && v.d < 0.5 ? 'ff' : 'fc') : '');
  };

  xpAmplia('icf-ma-lineal-1', {
    conecta: 'icf-ma-proporcion-4',
    desde: [
      ['Desde cero: el plano cartesiano',
        xpMira('dibujo', 'Una gráfica se dibuja en un **plano**: dos reglas que se cruzan. Cada punto guarda **dos** números a la vez.', { dib: plano, v: { ...P0 }, alto: 200 }, [
          ['En la lección de tasas viste que una tasa dice cuánto cambia algo por cada unidad.', {}],
          ['Un plano tiene dos reglas. La horizontal es para lo que avanza, como el tiempo.', { ex: 'minutos →' }],
          ['La vertical es para lo que se mide, como los litros de un tanque.', { ey: '↑ litros' }],
          ['Un punto junta las dos: (2, 10) es «a los 2 minutos hay 10 litros».', { pt: 1, px: 2, py: 10, t: '(2, 10)' }],
          ['Primero se camina a la derecha y después se sube: el orden importa.', { pt: 1, px: 2, py: 10, t: '(x, y)' }],
          ['Si unes los puntos de una misma situación, sale su gráfica.', { lin: 1, b: 6, m: 2, t: 'la gráfica' }],
        ], 'Un punto (x, y): primero lo que avanza, después lo que se mide.'),
        xpHaz('dibujo', 'Ubica el punto **(5, 16)**: a los 5 minutos hay 16 litros.', { dib: plano, v: { ...P0, ex: 'minutos →', ey: '↑ litros', pt: 1, px: 1, py: 4 }, metas: { px: 5, py: 16 }, alto: 200,
          manijas: [{ k: ['px', 'py'], min: [0, 0], max: [8, 24], paso: [1, 2], r: 10, en: v => [X(v.px), Y(v.py, 24)], de: (x, y) => [(x - 52) / 32, (176 - y) / 144 * 24] }],
          lee: v => `$(${v.px}, ${v.py})$`, dice: () => 'Primero a la derecha, después hacia arriba.' }, 'Cinco a la derecha y dieciséis hacia arriba.')],
    ],
    despues: [
      ['Más difícil: lo empinado engaña',
        xpMira('dibujo', 'Dos gráficas pueden **verse** igual de empinadas y tener pendientes muy distintas. Manda la **escala** del eje.', { dib: plano, v: { ...P0, lin: 1, b: 0, m: 3, h: 24 }, alto: 200 }, [
          ['Dos gráficas pueden verse igual de empinadas y tener pendientes distintas.', {}],
          ['En esta, el eje vertical llega a 24: de 0 a 8 sube 24. La pendiente es 3.', { t: '24 ÷ 8 = 3' }, '$24 \\div 8 = 3$'],
          ['Ahora el eje llega a 240, y la recta se ve idéntica.', { h: 240, m: 30, t: '' }],
          ['Pero sube 240 en 8: la pendiente es 30, diez veces más.', { t: '240 ÷ 8 = 30' }, '$240 \\div 8 = 30$'],
          ['Lo empinado depende de la escala; la pendiente sale de los números.', {}],
        ], 'No compares pendientes a ojo: lee los números de los ejes.'),
        xpHaz('dibujo', 'Una gráfica pasa por **(2, 150)** y sube **50 por cada 1**. Arrastra el punto hasta donde está la gráfica en **x = 6**.', { dib: (v, K) => plano({ ...P0, h: 400, pt: 1, px: 2, py: 150 }, K) + K.pl([[X(2), Y(150, 400)], [X(6), Y(v.e, 400)]], 'la gr'), v: { e: 150 }, metas: { e: 350 }, alto: 200,
          manijas: [{ k: 'e', min: 0, max: 400, paso: 50, cara: 'v', en: v => [X(6), Y(v.e, 400)], de: (x, y) => (176 - y) / 144 * 400 }],
          lee: v => `$(${v.e} - 150) \\div 4 = ${(v.e - 150) / 4}$`, dice: () => 'De 2 a 6 hay cuatro pasos, y cada uno sube 50.' }, 'Cuatro pasos de 50 suben 200: $150 + 200 = 350$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque tiene 50 litros y pierde 5 litros por minuto. ¿Cuál tabla representa la situación en los minutos 0, 1 y 2?', { letras: ['A', 'B', 'C', 'D'], paras: [['50, 45, 40'], ['50, 55, 60'], ['45, 40, 35'], ['50, 45, 35']] }, [
        ['Revisa tres cosas: dónde empieza, si sube o baja y cuánto cambia cada vez.', {}],
        ['B sube 5 cada minuto, pero el tanque pierde agua: signo equivocado.', { luz: [1], nota: { 1: 'signo' } }],
        ['C baja bien, pero empieza en 45: el punto de partida es 50.', { luz: [2], nota: { 2: 'partida' } }],
        ['D empieza bien, pero baja 5 y luego 10: el cambio no es parejo.', { luz: [3], nota: { 3: 'no es parejo' } }],
        ['A empieza en 50 y baja 5 cada minuto. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Revisa punto de partida, signo del cambio y que el cambio sea parejo.'),
      xpHaz('hoja', 'Un celular tiene 90 % de batería y pierde 4 % por hora. Subraya la tabla que lo representa en las horas 0, 1 y 2.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['90, 94, 98'], ['86, 82, 78'], ['90, 86, 82'], ['90, 86, 78']], pista: 'Mira el primer número, si sube o baja y si cambia siempre lo mismo.' }, 'Empieza en 90 y baja 4 cada hora.')],
    cierre: 'Lee los ejes, calcula sube entre avanza con números y revisa partida, signo y cambio parejo.',
  });

  xpAmplia('icf-ma-lineal-2', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: la letra que guarda un número',
        xpMira('dibujo', 'En álgebra, una **letra** es una caja donde va un número que todavía no sabemos. Las palabras dicen qué se le hace.', { dib: cajaLetra, v: { s: 0, k: 0, a: 0, b: 0, c: 0, f: 0 }, alto: 226 }, [
          ['En la lección de pendiente viste lo que cambia por cada unidad.', { s: 1 }],
          ['Una letra, como x, es una caja con un número que todavía no conocemos.', { k: 1 }],
          ['«El doble de un número» se escribe 2x: dos veces lo que haya en la caja.', { a: 1 }],
          ['«Un número aumentado en 5» es x + 5.', { b: 1 }],
          ['«El triple de un número, menos 1» es 3x − 1: primero el triple, luego se resta.', { c: 1 }],
          ['Si x vale 4, la caja se llena: 2x es 8, x + 5 es 9 y 3x − 1 es 11.', { f: 1 }],
        ], 'Una letra guarda un número; las palabras dicen qué operaciones se le hacen.'),
        xpHaz('fichas', 'Traduce: «la **mitad** de un número» y «un número **disminuido en 7**».', { slots: fila('la mitad', 'disminuido en 7'), fichas: ['x/2', 'x − 7', '2x', '7 − x', 'x + 7'], meta: ['x/2', 'x − 7'], alto: 96, pista: 'Disminuir es quitarle al número, así que él va primero.' }, 'La mitad es $\\tfrac{x}{2}$ y disminuido en 7 es $x - 7$.')],
    ],
    despues: [
      ['Más difícil: leer la expresión',
        xpMira('dibujo', 'El examen también va al revés: te da la expresión y pregunta qué **significa** cada número.', { dib: mensual, v: { e: 0, f: 0, g: 0, n: 0, h: 0, d: 0 }, alto: 232 }, [
          ['Un gimnasio cobra C = 50 + 20m, en miles, donde m son los meses.', { e: 1 }, '$C = 50 + 20m$'],
          ['El número solo, 50, no depende de m: se paga una vez. Es el fijo.', { f: 1 }],
          ['El 20 va pegado a m: se paga 20 por cada mes. Es la pendiente.', { g: 1, n: 5 }],
          ['Con 5 meses: 50 más 20 por 5, son 150 mil.', { h: 1 }, '$50 + 20 \\cdot 5 = 150$'],
          ['Si el número pegado a la letra es negativo, cada unidad resta en vez de sumar.', { h: 0, d: 1 }],
        ], 'Número solo: fijo. Número pegado a la letra: lo que cambia por cada unidad.'),
        xpHaz('hoja', 'Una tarjeta de bus tiene un saldo S = 40 000 − 2 500v, con v los viajes. Subraya qué significa el **2 500**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo que había en la tarjeta al comienzo.'], ['Lo que se descuenta en cada viaje.'], ['Los viajes que se pueden hacer.']], pista: 'Mira a qué está pegado ese número y si suma o resta.' }, 'Va pegado a v con signo menos: se resta en cada viaje.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lavandería cobra 6 000 por el servicio y 2 500 por cada kilo de ropa. ¿Cuál expresión da el cobro C por k kilos?', { letras: ['A', 'B', 'C', 'D'], paras: [['C = 6 000k + 2 500'], ['C = 6 000 + 2 500k'], ['C = 8 500k'], ['C = 6 000 + 2 500']] }, [
        ['Separa lo que se paga una vez de lo que se paga por cada kilo.', {}],
        ['El 6 000 se paga una vez: va solo. El 2 500 va pegado a k.', {}],
        ['A los cambia: cobraría 6 000 por cada kilo.', { luz: [0], nota: { 0: 'cambiados' } }],
        ['C multiplica todo por k: el fijo terminaría cobrándose por kilo.', { luz: [2], nota: { 2: 'fijo por kilo' } }],
        ['D no tiene letra: daría lo mismo con 1 kilo que con 10.', { luz: [3], nota: { 3: 'sin letra' } }],
        ['B es fijo más 2 500 por kilo. Con 2 kilos da 11 000.', { luz: [1], nota: { 1: 'correcta' } }, '$6\\,000 + 2\\,500 \\cdot 2 = 11\\,000$'],
      ], 'Lo fijo va solo y lo que se cobra por cada uno va pegado a la letra.'),
      xpHaz('hoja', 'Un tanque tiene 800 litros y se le sacan 25 por día. Subraya la expresión de los litros L que quedan después de d días.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['L = 800d − 25'], ['L = 25d − 800'], ['L = 800 − 25d'], ['L = 800 + 25d']], pista: 'Pruébala con d = 0 y con d = 1: ¿cuánta agua debería haber?' }, 'Empieza en 800 y cada día resta 25.')],
    cierre: 'Lo fijo va solo, lo que cambia va pegado a la letra, y la expresión se prueba con un número.',
  });

  const TA = i => String(i < 5 ? 10 + 2 * (i + 1) : 4 * (i - 4));
  const TB = i => String(i < 5 ? 6 + 3 * (i + 1) : 5 * (i - 4));
  xpAmplia('icf-ma-lineal-3', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: comparar con una tabla',
        xpMira('dibujo', 'Para comparar dos planes no hace falta nada raro: una **tabla** con los dos, lado a lado, uso por uso.', { dib: comparaTabla, v: { e: 0, t: 0, n: 0, h: 0, f: 0 }, alto: 242 }, [
          ['En la lección anterior escribiste cobros como fijo más algo por cada unidad.', { e: 1 }],
          ['Para comparar dos planes, lo más sencillo es hacer una tabla.', { t: 1 }],
          ['A cobra 10 fijos y 2 por cada uso. B no tiene fijo y cobra 4 por uso.', { n: 1, f: 1 }],
          ['Con pocos usos, B es más barato: con 2 usos, 8 contra 14.', { n: 2, h: 2 }],
          ['Con 5 usos cuestan lo mismo: 20 cada uno. Ahí empatan.', { n: 5, h: 5 }],
          ['Después del empate, el que sube más rápido, B, se vuelve el más caro.', { n: 6, h: 6 }],
        ], 'Con los dos planes lado a lado se ve cuál conviene y dónde empatan.'),
        xpHaz('rejilla', 'Plan A: 6 fijos y 3 por uso. Plan B: 5 por uso. Toca las **dos** casillas donde cuestan **lo mismo**.', { f: 2, c: 5, filas: ['plan A', 'plan B'], cols: ['1', '2', '3', '4', '5'], izq: 64, celda: TB, unoAUno: true, meta: [2, 7] }, 'Con 3 usos los dos cobran 15.')],
    ],
    despues: [
      ['Más difícil: el empate que no es entero',
        xpMira('dibujo', 'A veces el empate cae en un número que **no existe** en la vida real, como 3.5 copias. Entonces se prueban los enteros.', { dib: copias, v: { a: 0, g: 0, k: 0, c: 0, d: 0, e: 0, q: '' }, alto: 226 }, [
          ['A cobra 3 000 por copia. B cobra 7 000 fijos y 1 000 por copia.', { a: 1 }],
          ['Al comienzo, B va 7 000 más caro.', { g: 1 }],
          ['Pero en cada copia B se acerca 2 000.', { k: 1 }, '$3\\,000 - 1\\,000 = 2\\,000$'],
          ['Empatarían en 3.5 copias, que no existen.', { c: 1, q: '3.5 copias no existen' }, '$7\\,000 \\div 2\\,000 = 3.5$'],
          ['Con 4 copias, A cobra 12 000 y B, 11 000: conviene B desde 4.', { d: 1, q: 'desde 4: conviene B' }, '$4 \\cdot 3\\,000 = 12\\,000 \\quad 7\\,000 + 4\\,000 = 11\\,000$'],
          ['Si el empate no es entero, prueba los enteros de cada lado.', { e: 1, q: 'prueba 3 y 4 copias' }],
        ], 'Si el empate no es entero, prueba el entero de antes y el de después.'),
        xpHaz('fichas', 'Un plan cobra 2 500 por hora. Otro cobra 7 000 fijos más 1 000 por hora. Pon el empate, redondeado, y desde qué hora entera conviene el de fijo.', { slots: fila('empate (≈ h)', 'conviene desde'), fichas: ['4.7', '5', '4', '2.8', '7'], meta: ['4.7', '5'], alto: 96, pista: 'Divide la diferencia de fijos entre lo que se acerca por hora, y prueba los enteros vecinos.' }, '$7\\,000 \\div 1\\,500 \\approx 4.7$: desde la hora 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto, sin fijo. Ana habla 30 minutos y dice que le conviene B. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['No, porque A cobra menos por minuto.'], ['Sí, porque con 30 minutos B cuesta 30 000 y A, 35 000.'], ['Sí, porque B no tiene fijo y siempre es más barato.'], ['No, porque los planes empatan en 40 minutos.']] }, [
        ['Haz tu cuenta con los 30 minutos de Ana antes de leer los porqués.', {}],
        ['A cuesta 20 000 más 500 por 30: 35 000. B cuesta 30 000.', {}, '$20\\,000 + 15\\,000 = 35\\,000$'],
        ['B sale más barato: la respuesta es Sí, y las del No caen.', { luz: [0, 3], nota: { 0: 'es Sí', 3: 'es Sí' } }],
        ['A y D dicen datos ciertos, pero no deciden para 30 minutos.', { luz: [0, 3] }],
        ['C dice «siempre», y después de 40 minutos B sale más caro.', { luz: [2], nota: { 2: 'siempre' } }],
        ['B da la cuenta para la cantidad de Ana. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula con la cantidad que se usa y desconfía del «siempre».'),
      xpHaz('hoja', 'Taller X: 30 000 fijos y 10 000 por hora. Taller Y: 18 000 por hora. Luis necesita 5 horas y dice que le conviene Y. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque Y no cobra fijo.'], ['No: con 5 horas X cobra 80 000 y Y, 90 000.'], ['Sí, porque Y siempre es más barato.'], ['No, porque X cobra más por hora.']], pista: 'Calcula lo que cobra cada taller por 5 horas antes de leer los porqués.' }, 'X: $30\\,000 + 50\\,000 = 80\\,000$; Y: $90\\,000$.')],
    cierre: 'Tabla o cruce para ver el empate; a cada lado gana uno distinto; decide con tu cantidad.',
  });
}
;
//#archivo js/explora-icf-ma-6.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Recta con un rayo a g grados.
  const rayo = (v, K) => { const [x, y] = K.at(170, 150, 120, v.g); return K.l(30, 150, 310, 150, 'lm gr') + K.sec(170, 150, 50, 0, v.g, 'fa') + K.f(v.f, K.sec(170, 150, 40, v.g, 180, 'fg')) + K.l(170, 150, x, y, 'la gr') + K.t(170, 182, v.t || '', 'ta'); };
  // Triángulo con ángulos a y b en la base.
  const tri = (v, K) => { const L = 220, ta = Math.tan(v.a * Math.PI / 180), tb = Math.tan(v.b * Math.PI / 180), h = L / (1 / ta + 1 / tb), x = h / ta, A = [60, 160], B = [280, 160], C = [60 + x, 160 - h]; return K.p([A, B, C], 'fn') + K.ang(A, B, C, 26, `${Math.round(v.a)}°`, 'fa') + K.ang(B, A, C, 26, `${Math.round(v.b)}°`, 'fg') + K.f(v.f, K.ang(C, A, B, 22, `${Math.round(180 - v.a - v.b)}°`, 'ff')) + K.t(170, 192, v.t || '', 'ta'); };
  // Tres varillas.
  const vara = (v, K) => [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'ff']].map(([n, c], i) => K.r(50, 30 + i * 40, n * 18, 24, c, 2) + K.t(42, 47 + i * 40, Math.round(n), 's tm', 'end')).join('') + K.t(170, 170, v.t || '', 'ta');
  // Cuadrados sobre los lados: 3, 4 y 5.
  const pit = (v, K) => { const u = v.u, x = 130, y = 130; return K.p([[x, y], [x + 4 * u, y], [x, y - 3 * u]], 'fn') + K.f(v.p, K.r(x - 3 * u, y - 3 * u, 3 * u, 3 * u, 'fa', 0) + K.t(x - 1.5 * u, y - 1.5 * u + 5, '9')) + K.f(v.q, K.r(x, y, 4 * u, 4 * u, 'fg', 0) + K.t(x + 2 * u, y + 2 * u + 5, '16')) + K.f(v.r, K.p([[x, y - 3 * u], [x + 4 * u, y], [x + 7 * u, y - 4 * u], [x + 3 * u, y - 7 * u]], 'ff') + K.t(x + 3.5 * u, y - 3.5 * u + 5, '25')) + K.t(170, 216, v.t || '', 'ta'); };
  // Dos triángulos semejantes: palo y árbol.
  const som = (v, K) => K.l(20, 160, 320, 160, 'lm') + K.p([[50, 160], [50 + 2 * 9, 160], [50, 160 - 9 * 5]], 'fa') + K.t(40, 144, '5', 's tm', 'end') + K.t(60, 178, '2', 's tm') + K.p([[150, 160], [150 + 2 * 9 * v.k, 160], [150, 160 - 9 * 5 * v.k]], 'fg') + K.t(150 + 9 * v.k, 178, Math.round(2 * v.k), 's tm') + K.f(v.f, K.t(144, 160 - 22 * v.k, Math.round(5 * v.k), 's tg', 'end')) + K.t(250, 24, v.t || '', 'ta');
  // Cuadrado k × k.
  const cuad = (v, K) => { const n = Math.round(v.k), u = 24; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(170 + (i - n / 2) * u, 24 + j * u, u - 1, u - 1, 'fa', 1); return s + K.t(170, 186, v.t || '', 'ta'); };
  // Triángulo rectángulo con θ a la izquierda.
  const rec = (v, K) => { const x = 70, y = 150, b = 40 * v.e, h = 30 * v.e; return K.p([[x, y], [x + b, y], [x + b, y - h]], 'fn') + K.l(x, y, x + b, y, 'lg gr') + K.l(x + b, y, x + b, y - h, 'lf gr') + K.l(x, y, x + b, y - h, 'la gr') + K.t(x + 24, y - 6, 'θ', 's') + K.f(v.f, K.t(x + b / 2, y + 18, `ady ${4 * Math.round(v.e)}`, 's tg') + K.t(x + b + 8, y - h / 2, `op ${3 * Math.round(v.e)}`, 's tf', 'start') + K.t(x + b / 2 - 14, y - h / 2 - 8, `hip ${5 * Math.round(v.e)}`, 's ta', 'end')) + K.t(170, 190, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // El cuadrado de 20 menos el de 12: lo que queda se acomoda en un cuadrado de 16 por 16.
  const restaCuadrados = (v, K) => {
    let h = K.p([[30, 150], [78, 150], [30, 86]], 'fn') + K.r(30, 141, 9, 9, 'fn', 0) +
      K.f(v.e, K.l(30, 86, 78, 150, 'la gr') + K.l(30, 150, 78, 150, 'lg gr') + K.t(54, 169, '12', 's tg') + K.t(60, 112, '20', 's ta', 'start')) +
      K.f(v.d, K.l(30, 86, 30, 150, 'lf gr')) + K.t(22, 123, v.d > 0.5 ? '16' : '?', v.d > 0.5 ? 'b tf' : 'b', 'end');
    h += K.f(v.a * (1 - lim(v.d * 2)), K.r(170, 30, 140, 140, 'fa', 3));
    const L = [[170, 30], [310, 30], [310, 86], [226, 86], [226, 170], [170, 170]], S = [[184, 44], [296, 44], [296, 156], [240, 156], [240, 156], [184, 156]];
    h += K.f(v.c, K.p(L.map((q, i) => [K.lerp(q[0], S[i][0], v.d), K.lerp(q[1], S[i][1], v.d)]), 'ff'));
    h += K.f(v.b * (1 - lim(v.d * 2)), K.r(226, 86, 84, 84, 'fg', 0) + K.t(268, 134, '144', 'b'));
    let rejilla = '';
    for (let k = 1; k < 16; k++) rejilla += K.l(184 + 7 * k, 44, 184 + 7 * k, 156, 'lr') + K.l(184, 44 + 7 * k, 296, 44 + 7 * k, 'lr');
    h += K.f(lim(v.d * 5 - 4), rejilla) + (v.d > 0.8 ? K.r(216, K.lerp(64, 106, v.d) - 18, 48, 25, 'fc', 6) : '') + K.f(v.c, K.t(240, K.lerp(64, 106, v.d), '256', 'b'));
    return h + K.t(240, 20, v.t, 'ta') + K.f(lim(v.d * 2 - 1), K.t(240, 188, 'lado 16', 'tf'));
  };
  // El triángulo 3, 4, 5 que crece diez veces: primero un lado (se deforma) y luego los otros.
  const familia = (v, K) => {
    const u = 3.4, x = 40, y = 160, alto = 3 * v.a * u, ancho = 4 * v.b * u, igual = Math.abs(v.a - v.b) < 0.01;
    let h = K.p([[x, y], [x + ancho, y], [x, y - alto]], igual ? 'fa' : 'fn d') + K.l(x, y, x, y - alto, 'la gr') + K.l(x, y, x + ancho, y, 'lg gr');
    h += K.f(v.e, K.t(x - 8, y - alto / 2 + 3, Math.round(3 * v.a), 'ta', 'end') + K.t(x + ancho / 2, y + 19, Math.round(4 * v.b), 'tg') +
      (igual ? K.t(x + ancho / 2 + 10, y - alto / 2 - 5, Math.round(5 * v.a), '', 'start') : ''));
    h += K.f(v.q, K.r(x, y - 9, 9, 9, 'fn', 0) + K.t(262, 34, '900 + 1 600', 'ta') + K.t(262, 56, '= 2 500 ✓', 'to'));
    return h + K.f(v.f, VV.chip(262, 104, '5, 12, 13', 'fg') + K.p([[244, 142], [280, 142], [280, 127]], 'fg') + VV.chip(262, 164, '8, 15, 17', 'ff') + K.p([[240, 204], [285, 204], [285, 180]], 'ff'));
  };
  // Tales: tres paralelas parten dos rectas; los trozos están a escala (4 y 6, 10 y 15).
  const tales = (v, K) => {
    let h = '';
    for (const y of [44, 76, 124]) h += K.l(16, y, 322, y, v.f > 0.5 ? 'la gr' : 'lm') + K.f(v.f, K.pl([[300, y - 5], [308, y], [300, y + 5]], 'la gr'));
    h += K.l(48.3, 34.4, 65.7, 133.6, 'lm') + K.l(87, 38.4, 300, 129.6, 'lm');
    h += K.f(v.a, K.l(50, 44, 55.6, 76, 'la gr') + K.l(55.6, 76, 64, 124, 'lg gr') + K.t(42, 65, '4', 'ta', 'end') + K.t(48, 105, '6', 'tg', 'end'));
    h += K.f(v.b, VV.chip(70, 162, '6 = 4 × 1.5', 'fc'));
    h += K.f(v.c, K.l(100, 44, 174.8, 76, 'la gr') + K.t(147, 57, '10', 'ta', 'start') + K.t(242, 96, v.d > 0.5 ? '15' : '?', 'tg', 'start'));
    h += K.f(v.d, K.l(174.8, 76, 287, 124, 'lg gr') + VV.chip(250, 162, '15 = 10 × 1.5', 'fc'));
    return h + K.f(v.f, VV.chip(220, 20, 'teorema de Tales', 'fa'));
  };
  // Mirar la punta de un cerro desde 60 m: con la tangente sale la altura, sin subir.
  const cerro = (v, K) => {
    let h = VV.suelo(170, 14, 328) + K.p([[150, 170], [256, 19], [322, 170]], 'fc') + K.c(32, 150, 6, 'fa') + K.l(32, 156, 32, 164, 'la') + K.l(32, 164, 27, 170, 'la') + K.l(32, 164, 37, 170, 'la');
    h += K.f(v.a, K.l(40, 170, 40 + 216 * v.a, 170 - 151 * v.a, v.e > 0.5 ? 'lf gr' : 'la gr') + K.cota(40, 186, 256, 186, '60 m', 'tg'));
    h += K.f(v.b, K.sec(40, 170, 34, 0, 35, 'fa') + K.t(86, 160, 'θ', 's') + VV.chip(88, 50, 'tan θ = 0.7', 'fa'));
    h += K.f(v.c, K.l(256, 170, 256, 19, 'lm d') + K.r(246, 160, 10, 10, 'fn', 0) + K.f(v.d, K.l(256, 170, 256, 170 - 151 * v.d, 'lg gr')) +
      K.t(248, 138, v.d > 0.02 ? `h = ${Math.round(42 * v.d)} m` : 'h = ?', 'tg', 'end'));
    return h + (v.q ? VV.chip(88, 84, v.q, 'fg') : '') + K.f(v.e, K.t(124, 22, 'con la hipotenusa: seno', 'tf'));
  };

  xpLec('icf-ma-forma-1', [
    ['Media vuelta',
      xpMira('dibujo', 'Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.', { dib: rayo, v: { g: 60, f: 0, t: '' }, alto: 194 }, [
        ['Un rayo sobre la recta abre sesenta grados.', { t: '60°' }],
        ['El que falta completa la media vuelta.', { f: 1, t: '60° + 120°' }, '$180 - 60 = 120$'],
        ['Si el rayo se abre, el vecino se cierra.', { g: 110, t: '110° + 70°' }, '$180 - 110 = 70$'],
        ['En la mitad, los dos miden noventa.', { g: 90, t: '90° + 90°' }],
        ['Al cruzarse dos rectas, los de enfrente son iguales.', {}],
      ], 'Vecinos: suman 180°. Opuestos: iguales.'),
      xpHaz('dibujo', 'Gira el rayo hasta que el vecino mida **45°**.', { dib: (v, K) => rayo({ g: v.g, f: 1 }, K), v: { g: 60 }, metas: { g: 135 }, alto: 250, manijas: [{ k: 'g', min: 15, max: 165, paso: 15, et: 'ángulo' }], lee: v => `$180 - ${v.g} = ${180 - v.g}$`, dice: () => 'Los dos llenan media vuelta.' }, '$180 - 45 = 135$.')],
    ['Tres ángulos',
      xpMira('dibujo', 'Segunda idea: los tres ángulos de un triángulo suman **180°**.', { dib: tri, v: { a: 60, b: 50, f: 0, t: '' }, alto: 200 }, [
        ['Uno mide sesenta y otro, cincuenta.', {}],
        ['El tercero completa media vuelta.', { f: 1, t: '60 + 50 + 70' }, '$180 - 110 = 70$'],
        ['Si cambia uno, los otros se acomodan.', { a: 40, t: '40 + 50 + 90' }, '$180 - 90 = 90$'],
        ['Nunca se pasa ni falta.', { a: 50, b: 50, t: '50 + 50 + 80' }],
        ['El exterior de una punta suma los otros dos.', {}],
      ], 'Interiores: 180°. Exterior: la suma de los dos lejanos.'),
      xpHaz('fichas', 'En un triángulo, dos ángulos miden 35° y 85°. Pon el tercero y el exterior que está junto a él.', { slots: fila('tercero', 'su exterior'), fichas: ['60', '120', '50', '95', '145'], meta: ['60', '120'], alto: 96, pista: 'El exterior es vecino del tercero, o la suma de los otros dos.' }, '$180 - 120 = 60$ y $35 + 85 = 120$.')],
    ['¿Cierra?',
      xpMira('dibujo', 'Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.', { dib: vara, v: { a: 5, b: 4, c: 6, t: '' }, alto: 182 }, [
        ['Cinco y cuatro juntas hacen nueve.', { t: '5 + 4 = 9' }],
        ['La de seis es menor que nueve: cierra.', { t: '6 < 9: cierra' }],
        ['Con diez, las otras no la alcanzan.', { c: 10, t: '10 > 9: no cierra' }],
        ['Con nueve queda una línea, sin triángulo.', { c: 9, t: '9 = 9: no cierra' }],
        ['Y con una muy corta la de cinco y la de cuatro no se juntan.', { c: 1, t: '4 + 1 = 5: no cierra' }],
      ], 'El tercer lado va entre la resta y la suma de los otros.'),
      xpHaz('fichas', 'Dos lados miden 8 y 3. Pon el entero más corto y el más largo que sirven.', { slots: fila('más corto', 'más largo'), fichas: ['6', '10', '5', '11', '3'], meta: ['6', '10'], alto: 96, pista: 'Más que la resta y menos que la suma.' }, 'Entre 5 y 11, sin tocarlos: de 6 a 10.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un triángulo isósceles tiene dos lados de 4 y 9. Pon el lado que se repite y el perímetro.', { slots: fila('se repite', 'perímetro'), fichas: ['9', '22', '4', '17', '13'], meta: ['9', '22'], alto: 96, pista: 'Prueba si 4, 4 y 9 cierra.' }, '4, 4 y 9 no cierra: es 9, 9 y 4, que suma 22.')],
  ], 'Media vuelta, tres ángulos y el largo que cierra.');

  // Pitágoras sobre la figura (spec 2026-12-03-ma-interactiva): el plano de un constructor. Se estira un cuadrado, se sube un
  // poste, se tiende una cinta y se busca dónde cae la punta de un árbol.
  const cuadr = (K, x, y, n, u, cls) => { let s = K.r(x, y - n * u, n * u, n * u, cls, 0); for (let i = 1; i < n; i++) s += K.l(x + i * u, y - n * u, x + i * u, y, 'lr') + K.l(x, y - i * u, x + n * u, y - i * u, 'lr'); return s; };
  const esc = (K, x, y, sx = 1) => K.pl([[x + sx * 9, y], [x + sx * 9, y - 9], [x, y - 9]], 'lm');
  const junta = (v, K) => cuadr(K, 14, 176, 6, 10, 'fg') + K.t(44, 150, '36', 'b') + cuadr(K, 84, 176, 8, 10, 'fg') + K.t(124, 142, '64', 'b') + K.t(79, 192, '+', 'b tm')
    + cuadr(K, 186, 176, v.x, 10, v.x === 10 ? 'fo' : 'fa') + K.t(186 + v.x * 5, 192, `${v.x} × ${v.x} = ${v.x * v.x}`, 's ta') + K.t(175, 192, '=', 'b tm');
  const poste = (v, K) => {
    const x = 70, y = 178, u = 13, T = [x, y - v.h * u], E = [x + 9 * u, y], c = Math.hypot(9, v.h), da = v.h === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl la" x1="${x}" y1="${y}" x2="${x}" y2="${K.n(T[1])}" style="stroke-width:6"/>` + K.l(T[0], T[1], E[0], E[1], da ? 'lo gr' : 'lg d') + esc(K, x, y)
      + K.p([[E[0] - 5, y], [E[0] + 5, y], [E[0], y - 10]], 'fz') + K.cota(x, y + 9, E[0], y + 9, '9 m') + K.t((T[0] + E[0]) / 2 + 12, (T[1] + E[1]) / 2 - 6, `${c.toFixed(1)} m`, da ? 'to' : 'tg', 'start') + K.t(300, 26, 'cable: 15 m', 's tm', 'end');
  };
  const parque = (v, K) => {
    const x = 44, y = 178, u = 17, d = [12 / 15, 9 / 15], P = [x + v.l * u * d[0], y - v.l * u * d[1]];
    let s = K.r(x, y - 9 * u, 12 * u, 9 * u, 'fo', 4);
    for (let i = 1; i < 12; i++) s += K.l(x + i * u, y - 9 * u, x + i * u, y, 'lr');
    for (let j = 1; j < 9; j++) s += K.l(x, y - j * u, x + 12 * u, y - j * u, 'lr');
    return s + K.t(x + 6 * u, y + 17, '12 m', 's tm') + K.t(x - 8, y - 4.5 * u, '9 m', 's tm', 'end') + K.l(x, y, P[0], P[1], 'la gr') + K.c(x, y, 5, 'fG') + K.c(x + 12 * u, y - 9 * u, 5, 'fG');
  };
  const arbol = (v, K) => {
    const x = 60, y = 150, u = 14, Q = [x, y - 5 * u], h = Math.hypot(5, v.x), T = [x + v.x * 13 / h * u, y - 5 * u + 5 * 13 / h * u], da = v.x === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl lg" x1="${x}" y1="${y}" x2="${x}" y2="${Q[1]}" style="stroke-width:7"/>` + `<line class="xl ${da ? 'lo' : 'lg'}" x1="${x}" y1="${Q[1]}" x2="${K.n(T[0])}" y2="${K.n(T[1])}" style="stroke-width:5"/>`
      + K.c(T[0], T[1], 9, 'fo') + esc(K, x, y) + K.t(x - 10, y - 2.5 * u + 4, '5 m', 's tm', 'end') + K.t((x + T[0]) / 2 + 10, (Q[1] + T[1]) / 2 - 8, '13 m', 's tg', 'start') + K.l(x, y + 12, x + v.x * u, y + 12, 'la') + K.t(x + v.x * u / 2, y + 28, `${v.x} m`, 's ta');
  };

  xpLec('icf-ma-forma-2', [
    ['Cuadrados sobre los lados',
      xpMira('dibujo', 'Empecemos por la idea: en un triángulo **rectángulo**, dos cuadrados llenan el tercero.', { dib: pit, v: { u: 15, p: 0, q: 0, r: 0, t: '' }, alto: 224 }, [
        ['Los catetos miden tres y cuatro.', {}],
        ['El cuadrado sobre el de tres tiene nueve.', { p: 1 }, '$3^2 = 9$'],
        ['El cuadrado sobre el de cuatro, dieciséis.', { q: 1 }, '$4^2 = 16$'],
        ['Juntos llenan el de la hipotenusa: veinticinco.', { r: 1 }, '$9 + 16 = 25$'],
        ['Entonces la hipotenusa mide cinco.', { t: '3, 4 y 5' }, '$5^2 = 25$'],
      ], 'Hipotenusa al cuadrado = suma de los catetos al cuadrado.'),
      xpHaz('dibujo', 'Los catetos miden **6** y **8**: sus cuadrados tienen 36 y 64 casillas. Estira el cuadrado de la **hipotenusa** hasta que tenga tantas como los dos juntos.', { dib: junta, v: { x: 3 }, metas: { x: 10 }, alto: 200,
        manijas: [{ k: 'x', min: 2, max: 14, paso: 1, cara: 'xy', en: v => [186 + v.x * 10, 176 - v.x * 10], de: (x, y) => ((x - 186) + (176 - y)) / 20 }],
        lee: v => `$36 + 64 = 100$ y tu cuadrado tiene $${v.x * v.x}$`, dice: () => 'Busca el número que multiplicado por sí mismo da 100.' }, '$36 + 64 = 100 = 10^2$: la hipotenusa mide 10.')],
    ['Falta un cateto',
      xpMira('dibujo', 'Segunda idea: para un **cateto** se resta.', { dib: restaCuadrados, v: { e: 0, a: 0, b: 0, c: 0, d: 0, t: '' }, alto: 196 }, [
        ['La hipotenusa mide veinte y un cateto, doce.', { e: 1 }],
        ['El cuadrado grande tiene cuatrocientos.', { a: 1, t: '400' }, '$20^2 = 400$'],
        ['El del cateto, ciento cuarenta y cuatro.', { b: 1, t: '400 y 144' }, '$12^2 = 144$'],
        ['Lo que falta para llenar el grande.', { c: 1, t: '400 − 144 = 256' }, '$400 - 144 = 256$'],
        ['Y el cateto mide dieciséis.', { d: 1, t: '256 = 16 · 16' }, '$16^2 = 256$'],
      ], 'Hipotenusa: suma. Cateto: resta.'),
      xpHaz('dibujo', 'Un cable de **15 m** baja de la punta de un poste hasta una estaca que está a **9 m** del pie. Sube la punta del poste hasta que el cable quede justo.', { dib: poste, v: { h: 4 }, metas: { h: 12 }, alto: 204,
        manijas: [{ k: 'h', min: 2, max: 12.5, paso: 0.5, cara: 'v', en: v => [70, 178 - v.h * 13], de: (x, y) => (178 - y) / 13 }],
        lee: v => `$9^2 + ${v.h}^2 = ${Math.round((81 + v.h * v.h) * 100) / 100}$ y $15^2 = 225$`, dice: () => 'Al cuadrado del cable quítale el del cateto que conoces.' }, '$225 - 81 = 144 = 12^2$: el poste mide 12 m.')],
    ['Familias y atajos',
      xpMira('dibujo', 'Tercera idea: los múltiplos de una **familia** también sirven.', { dib: familia, v: { a: 1, b: 1, e: 0, q: 0, f: 0 }, alto: 210 }, [
        ['Toma tres, cuatro y cinco.', { e: 1 }],
        ['Multiplica por diez el primero.', { a: 10 }],
        ['Y los otros dos también.', { b: 10 }],
        ['Sigue siendo rectángulo: se agrandó parejo.', { q: 1 }, '$900 + 1\\,600 = 2\\,500$'],
        ['Otras familias: 5, 12, 13 y 8, 15, 17.', { f: 1 }],
      ], 'Reconoce 3-4-5, 5-12-13, 8-15-17 y sus múltiplos.'),
      xpHaz('dibujo', 'Un parque mide **12 m** por **9 m**. Tiende la cinta desde una esquina hasta la opuesta y mira cuánto mide.', { dib: parque, v: { l: 2 }, metas: { l: 15 }, alto: 204,
        manijas: [{ k: 'l', min: 1, max: 15, paso: 1, cara: 'xy', en: v => [44 + v.l * 17 * 0.8, 178 - v.l * 17 * 0.6], de: (x, y) => ((x - 44) * 0.8 + (178 - y) * 0.6) / 17 }],
        lee: v => `cinta: $${v.l}$ m · por las orillas: $12 + 9 = 21$ m`, dice: () => 'Llévala hasta la esquina de enfrente.' }, 'Es la familia 3-4-5 por tres: la diagonal mide 15 y ahorra $21 - 15 = 6$ m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un árbol se quiebra a **5 m** del suelo y la parte caída mide **13 m**. Arrastra por el suelo hasta que la punta toque justo ahí.', { dib: arbol, v: { x: 4 }, metas: { x: 12 }, alto: 190,
        manijas: [{ k: 'x', min: 2, max: 16, paso: 1, cara: 'h', en: v => [60 + v.x * 14, 162], de: x => (x - 60) / 14 }],
        lee: v => `$5^2 + ${v.x}^2 = ${25 + v.x * v.x}$ y $13^2 = 169$`, dice: () => 'La parte caída es la hipotenusa: aquí se resta.' }, '$169 - 25 = 144 = 12^2$: la punta cae a 12 m del pie. El árbol medía $5 + 13 = 18$ m.')],
  ], 'Dos cuadrados llenan el tercero: suma o resta.');

  xpLec('icf-ma-forma-3', [
    ['Misma forma',
      xpMira('dibujo', 'Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.', { dib: som, v: { k: 1, f: 0, t: '' }, alto: 190 }, [
        ['Un palo de 5 da una sombra de 2.', {}],
        ['Un poste da una sombra de 6: el triple.', { k: 3, t: 'sombra × 3' }, '$6 \\div 2 = 3$'],
        ['El Sol llega igual: los ángulos no cambian.', {}],
        ['Entonces la altura también es el triple.', { f: 1, t: 'altura × 3' }, '$5 \\cdot 3 = 15$'],
        ['No se suma: se multiplica.', {}],
      ], 'Halla por cuánto creció un lado y úsalo en los demás.'),
      xpHaz('fichas', 'Dos triángulos son semejantes: 5, 7 y 9; y 20, ?, ?. Pon los otros dos.', { slots: fila('el de 7', 'el de 9'), fichas: ['28', '36', '22', '24', '35'], meta: ['28', '36'], alto: 96, pista: 'Mira por cuánto se multiplicó el 5.' }, 'Por 4: $7 \\cdot 4 = 28$ y $9 \\cdot 4 = 36$.')],
    ['Paralelas',
      xpMira('dibujo', 'Segunda idea: las **paralelas** parten dos rectas en la misma razón.', { dib: tales, v: { a: 0, b: 0, c: 0, d: 0, f: 0 }, alto: 184 }, [
        ['En una recta los trozos miden 4 y 6.', { a: 1 }],
        ['El segundo es uno y medio veces el primero.', { b: 1 }, '$6 \\div 4 = 1.5$'],
        ['En la otra recta, el primero mide 10.', { c: 1 }],
        ['El segundo guarda la razón.', { d: 1 }, '$10 \\cdot 1.5 = 15$'],
        ['A eso se le llama teorema de Tales.', { f: 1 }],
      ], 'Tales: la razón entre los trozos es la misma.'),
      xpHaz('fichas', 'Los trozos de una recta miden 3 y 12; en la otra, el primero mide 5. Pon la razón y el segundo trozo.', { slots: fila('razón', 'segundo'), fichas: ['4', '20', '14', '9', '15'], meta: ['4', '20'], alto: 96, pista: 'Divide el segundo entre el primero.' }, '$12 \\div 3 = 4$ y $5 \\cdot 4 = 20$.')],
    ['Al escalar',
      xpMira('dibujo', 'Tercera idea: si los lados crecen por k, el **área** crece por k².', { dib: cuad, v: { k: 1, t: '' }, alto: 196 }, [
        ['Un cuadrado de lado uno: una baldosa.', { t: 'lado 1: 1' }],
        ['Con el lado doble, cuatro baldosas.', { k: 2, t: 'lado 2: 4' }, '$2^2 = 4$'],
        ['Con el triple, nueve.', { k: 3, t: 'lado 3: 9' }, '$3^2 = 9$'],
        ['Un cubo crece con el factor al cubo.', {}, '$3^3 = 27$'],
        ['El perímetro crece igual que el lado.', {}],
      ], 'Largo: k. Área: k². Volumen: k³.'),
      xpHaz('fichas', 'Una maqueta crece por 5. Pon por cuánto se multiplican su pintura y su volumen.', { slots: fila('pintura', 'volumen'), fichas: ['25', '125', '5', '10', '15'], meta: ['25', '125'], alto: 96, pista: 'La pintura cubre superficie.' }, '$5^2 = 25$ y $5^3 = 125$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un plano 1 : 50 una sala mide 8 cm por 6 cm. Pon su largo real en metros y su área real en m².', { slots: fila('largo (m)', 'área (m²)'), fichas: ['4', '12', '24', '3', '48'], meta: ['4', '12'], alto: 96, pista: 'Cada centímetro son 50 cm: medio metro.' }, '8 cm son 4 m y 6 cm son 3 m: $4 \\cdot 3 = 12$.')],
  ], 'Un mismo factor para los lados; su cuadrado para el área.');

  xpLec('icf-ma-forma-4', [
    ['Tres nombres',
      xpMira('dibujo', 'Empecemos por la idea: los lados se nombran **desde θ**.', { dib: rec, v: { e: 3, f: 0, t: '' }, alto: 198 }, [
        ['Este es el ángulo desde el que miramos.', {}],
        ['El cateto de enfrente es el opuesto; el que lo toca, el adyacente.', { f: 1 }],
        ['La hipotenusa está frente al ángulo recto.', {}],
        ['Seno: opuesto sobre hipotenusa.', { t: 'sen θ = 9/15' }, '$\\tfrac{9}{15} = 0.6$'],
        ['Coseno: adyacente sobre hipotenusa.', { t: 'cos θ = 12/15' }, '$\\tfrac{12}{15} = 0.8$'],
        ['Tangente: opuesto sobre adyacente.', { t: 'tan θ = 9/12' }, '$\\tfrac{9}{12} = 0.75$'],
      ], 'Seno op/hip, coseno ady/hip, tangente op/ady.'),
      xpHaz('fichas', 'Opuesto 8, adyacente 6, hipotenusa 10. Pon el seno y la tangente.', { slots: fila('sen', 'tan'), fichas: ['8/10', '8/6', '6/10', '6/8', '10/8'], meta: ['8/10', '8/6'], alto: 96, pista: 'El seno lleva abajo la hipotenusa; la tangente, el adyacente.' }, 'sen = 8/10 y tan = 8/6.')],
    ['Solo importa el ángulo',
      xpMira('dibujo', 'Segunda idea: al agrandar el triángulo la **razón** no cambia.', { dib: rec, v: { e: 1, f: 0, t: '' }, alto: 198 }, [
        ['Uno pequeño: opuesto 3 e hipotenusa 5.', { f: 1, t: '3/5 = 0.6' }],
        ['Al doble: seis y diez.', { e: 2, t: '6/10 = 0.6' }],
        ['Al triple: nueve y quince.', { e: 3, t: '9/15 = 0.6' }],
        ['Los lados cambian; el seno, no.', {}],
        ['Por eso basta saber el ángulo para saber la razón.', {}],
      ], 'Cada ángulo tiene su seno, su coseno y su tangente.'),
      xpHaz('fichas', 'La tangente de un ángulo es 3/4. Si el adyacente mide 20, pon el opuesto y la hipotenusa.', { slots: fila('opuesto', 'hipotenusa'), fichas: ['15', '25', '19', '35', '12'], meta: ['15', '25'], alto: 96, pista: 'Todo creció por cinco.' }, 'Por 5: 15, 20 y 25.')],
    ['Medir sin llegar',
      xpMira('dibujo', 'Tercera idea: con un **ángulo** y un lado se halla otro.', { dib: cerro, v: { a: 0, b: 0, c: 0, d: 0, e: 0, q: '' }, alto: 208 }, [
        ['Desde sesenta metros se mira la punta de un cerro.', { a: 1 }],
        ['La tangente de ese ángulo es 0.7.', { b: 1 }],
        ['Altura sobre distancia es la tangente.', { c: 1, q: 'h ÷ 60 = 0.7' }, '$\\tfrac{h}{60} = 0.7$'],
        ['Entonces la altura es distancia por tangente.', { d: 1, q: 'h = 60 · 0.7' }, '$60 \\cdot 0.7 = 42$'],
        ['Si tienes la hipotenusa, usa el seno.', { e: 1 }],
      ], 'Escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('fichas', 'Una rampa de 12 m forma 30° con el piso (seno 0.5). Pon la altura que sube y la de una de 20 m igual de inclinada.', { slots: fila('de 12 m', 'de 20 m'), fichas: ['6', '10', '24', '12', '15'], meta: ['6', '10'], alto: 96, pista: 'La rampa es la hipotenusa.' }, '$12 \\cdot 0.5 = 6$ y $20 \\cdot 0.5 = 10$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A 40 m de un edificio se ve el techo a 45° (tangente 1), con los ojos a 1.5 m del piso. Pon lo que sube desde los ojos y la altura total.', { slots: fila('desde los ojos', 'total'), fichas: ['40', '41.5', '38.5', '45', '60'], meta: ['40', '41.5'], alto: 96, pista: 'Falta sumar la altura de los ojos.' }, '$40 \\cdot 1 = 40$ y $40 + 1.5 = 41.5$.')],
  ], 'Nombra los lados desde θ y escoge la razón.');
}
;
//#archivo js/explora-icf-ma-6-pasos.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es un
// ángulo, el cuadrado y la raíz, los nombres del triángulo rectángulo, la misma forma con otro tamaño y dividir dos lados, hasta las
// trampas que más salen (paralelas, Pitágoras escondido, el trozo en lugar del lado, k frente a k², la razón mal escogida).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const nombre = g => (g < 89.5 ? 'agudo' : g < 90.5 ? 'recto' : g < 179.5 ? 'obtuso' : 'llano');
  // Ángulo de g grados con vértice en (170, 150).
  const angulo = (v, K) => {
    const [x, y] = K.at(170, 150, 120, v.g);
    return K.l(170, 150, 300, 150, 'lm gr') + K.sec(170, 150, 40, 0, v.g, 'fa') + K.l(170, 150, x, y, 'la gr') + K.c(170, 150, 4, 'fk') +
      K.t(310, 40, `${Math.round(v.g)}°`, 'b', 'end') + K.t(310, 62, v.n ? nombre(v.g) : '', 'ta', 'end') + K.t(170, 182, v.t || '', 's tm');
  };
  // Dos paralelas cortadas por una recta a 65°: k = 1 un ángulo, 2 su copia abajo, 3 los opuestos, 4 los vecinos.
  const PA = [150, 60], PB = [150 - 70 / Math.tan(65 * Math.PI / 180), 130];
  const paralelas = (v, K) => {
    const [x1, y1] = K.at(PA[0], PA[1], 50, 65), [x2, y2] = K.at(PB[0], PB[1], 50, 245);
    let h = K.l(30, 60, 310, 60, 'lm gr') + K.l(30, 130, 310, 130, 'lm gr') + K.l(x1, y1, x2, y2, 'la gr');
    for (const [P, on] of [[PA, v.k >= 1], [PB, v.k >= 2]]) {
      if (on) h += K.sec(P[0], P[1], 20, 0, 65, 'fg');
      if (v.k >= 3 && P === PA) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 3 && P === PB) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 4) h += K.sec(P[0], P[1], 20, 65, 180, 'ff') + K.sec(P[0], P[1], 20, 245, 360, 'ff');
    }
    return h + K.t(170, 178, v.t || '', 'ta') + (v.k >= 1 ? K.t(310, 24, '65°', 's tg', 'end') : '') + (v.k >= 4 ? K.t(310, 44, '115°', 's tf', 'end') : '');
  };
  // Cuadrado de k × k baldosas.
  const cuadro = (v, K) => {
    const n = Math.round(v.k), u = 22; let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(120 - n * u / 2 + i * u, 20 + j * u, u - 2, u - 2, 'fa', 2);
    return s + K.t(250, 80, v.t || '', 'ta', 'start');
  };
  // Triángulo rectángulo: catetos 160 × 90, ángulo recto abajo a la derecha.
  const rectangulo = (v, K) => {
    const A = [70, 150], B = [230, 150], C = [230, 60];
    return K.p([A, B, C], 'fn') + K.r(218, 138, 12, 12, 'fn', 0) +
      (v.c ? K.l(A[0], A[1], B[0], B[1], 'lg gr') + K.l(B[0], B[1], C[0], C[1], 'lg gr') + K.t(150, 170, 'cateto', 's tg') + K.t(240, 110, 'cateto', 's tg', 'start') : '') +
      (v.h ? K.l(A[0], A[1], C[0], C[1], 'lf gr') + K.t(134, 92, 'hipotenusa', 's tf', 'end') : '') + K.t(170, 28, v.t || '', 'ta');
  };
  // Techo isósceles de lados 10 y base 12 (u = 12), con la altura.
  const techo = (v, K) => {
    const u = 12, A = [170 - 6 * u, 160], B = [170 + 6 * u, 160], C = [170, 160 - 8 * u];
    return K.p([A, B, C], 'fa') + K.t(130, 104, '10', 's', 'end') + K.t(210, 104, '10', 's', 'start') +
      (v.a ? K.l(170, 160, 170, C[1], 'lg gr') + K.r(170, 148, 12, 12, 'fn', 0) + K.t(134, 178, '6', 's tm') + K.t(206, 178, '6', 's tm') : K.t(170, 178, '12', 's tm')) +
      (v.hh ? K.t(178, 120, v.hh, 's tg', 'start') : '') + K.t(296, 40, v.t || '', 'ta', 'end');
  };
  // Dos fotos: la de 2 × 3 y otra de w × h (u = 20), con una cara adentro.
  const foto = (v, K) => {
    const u = 20, cara = (x, y, w, h) => `<ellipse class="xf fg" cx="${K.n(x + w / 2)}" cy="${K.n(y + h * 0.45)}" rx="${K.n(w * 0.28)}" ry="${K.n(h * 0.28)}"/>`;
    const fw = v.w * u, fh = v.h * u;
    return K.r(30, 190 - 3 * u, 2 * u, 3 * u, 'fc', 2) + cara(30, 190 - 3 * u, 2 * u, 3 * u) + K.t(50, 204, '2 × 3', 's tm') +
      K.r(120, 190 - fh, fw, fh, 'fc', 2) + cara(120, 190 - fh, fw, fh) + K.t(120 + fw / 2, 204, `${String(Math.round(v.w * 10) / 10)} × ${String(Math.round(v.h * 10) / 10)}`, 's tm') + K.t(320, 24, v.t || '', 'ta', 'end');
  };
  // Triángulo con una paralela a la base que corta un tercio desde la punta.
  const encaje = (v, K) => {
    const A = [170, 20], B = [50, 170], C = [290, 170], D = [A[0] + (B[0] - A[0]) / 3, A[1] + 50], E = [A[0] + (C[0] - A[0]) / 3, A[1] + 50];
    return K.p([A, B, C], 'fn') + K.f(v.p, K.p([A, D, E], 'fa')) + K.l(D[0], D[1], E[0], E[1], 'lg gr') +
      (v.l ? K.t(D[0] - 10, (A[1] + D[1]) / 2 + 6, '4', 's tg', 'end') + K.t((D[0] + B[0]) / 2 - 10, (D[1] + B[1]) / 2, v.l > 1 ? '8' : '', 's tf', 'end') + K.t(72, 110, v.l > 1 ? '' : '12', 's tm', 'end') : '') +
      K.t(170, 188, '15', 's tm') + (v.b ? K.t(170, D[1] - 6, v.b, 's tg') : '') + K.t(330, 30, v.t || '', 'ta', 'end');
  };
  // Rampa: sube e y avanza 4e (u = 28).
  const rampa = (v, K) => {
    const u = 28, x0 = 50, y0 = 160, b = 4 * v.e * u, h = v.e * u;
    return K.p([[x0, y0], [x0 + b, y0], [x0 + b, y0 - h]], 'fa') + K.r(x0 + b - 10, y0 - 10, 10, 10, 'fn', 0) + K.ang([x0, y0], [x0 + b, y0], [x0 + b, y0 - h], 34, '', 'fg') +
      K.t(x0 + b / 2, y0 + 18, `avanza ${Math.round(4 * v.e)}`, 's tm') + K.t(x0 + b + 6, y0 - h / 2 + 4, `sube ${Math.round(v.e)}`, 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
  };
  // Notables: m = 0 equilátero de lado 2, 1 partido en dos (30°-60°-90°), 2 cuadrado con su diagonal (45°).
  const notables = (v, K) => {
    const m = Math.round(v.m);
    if (m === 2) return K.r(120, 50, 100, 100, 'fn', 0) + K.l(120, 150, 220, 50, 'la gr') + K.ang([120, 150], [220, 150], [220, 50], 30, '45°', 'fg') + K.t(170, 168, '1', 's tm') + K.t(230, 104, '1', 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
    const A = [110, 170], B = [230, 170], C = [170, 170 - 103.92];
    let h = K.p([A, B, C], m ? "fn" : "fa") + K.t(132, 112, '2', 's', 'end') + K.t(208, 112, '2', 's', 'start');
    if (m === 1) h += K.p([C, [170, 170], B], 'fa') + K.l(170, 170, C[0], C[1], 'lg gr') + K.t(200, 186, '1', 's tg') + K.t(164, 128, '√3', 's tg', 'end') + K.ang(C, [170, 170], B, 22, '30°', 'fg');
    else h += K.t(170, 186, '2', 's tm');
    return h + K.t(170, 30, v.t || '', 'ta');
  };

  xpAmplia('icf-ma-forma-1', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es un ángulo',
        xpMira('dibujo', 'Un **ángulo** es cuánto se abre un rayo respecto a otro. Se mide en **grados**, y la vuelta completa tiene 360.', { dib: angulo, v: { g: 0, n: 0, t: '' }, alto: 196 }, [
          ['En la lección de círculos viste que un sector es una fracción de la vuelta de 360°.', {}],
          ['Un ángulo es la abertura entre dos rayos que salen del mismo punto: el vértice.', { g: 50, t: 'vértice' }],
          ['Media vuelta forma una recta y mide 180°.', { g: 180, n: 1, t: '' }],
          ['Un cuarto de vuelta mide 90°: el ángulo recto, como la esquina de un cuaderno.', { g: 90, n: 1 }],
          ['Un ángulo de menos de 90° se llama agudo.', { g: 40, n: 1 }],
          ['Uno de más de 90° y menos de 180° se llama obtuso.', { g: 130, n: 1 }],
        ], 'Vuelta 360°, recta 180°, recto 90°; menos de 90° agudo, más, obtuso.'),
        xpHaz('dibujo', 'Abre el ángulo hasta **135°**: un recto y medio recto más.', { dib: angulo, v: { g: 30, n: 1 }, metas: { g: 135 }, alto: 240, manijas: [{ k: 'g', min: 0, max: 180, paso: 15, et: 'grados' }],
          lee: v => `$${v.g}^\\circ$`, dice: () => 'Medio recto son 45°.' }, '$90^\\circ + 45^\\circ = 135^\\circ$: un ángulo obtuso.')],
    ],
    despues: [
      ['Más difícil: ángulos entre paralelas',
        xpMira('dibujo', 'Cuando una recta corta dos **paralelas** aparecen ocho ángulos. Parecen muchos, pero solo hay **dos** medidas.', { dib: paralelas, v: { k: 0, t: '' }, alto: 190 }, [
          ['Dos rectas paralelas nunca se cruzan, como los rieles de un tren.', {}],
          ['Una tercera recta las corta y forma cuatro ángulos en cada cruce: ocho en total.', { t: 'ocho ángulos' }],
          ['Este ángulo mide 65°.', { k: 1, t: '65°' }],
          ['Los dos cruces son copias: abajo, en la misma posición, también mide 65°.', { k: 2, t: 'copia' }],
          ['El de enfrente, opuesto por el vértice, es igual: otro 65° en cada cruce.', { k: 3, t: 'opuestos' }],
          ['Los vecinos sobre una recta suman 180°: los que faltan miden 115°.', { k: 4, t: '65° y 115°' }, '$180 - 65 = 115$'],
        ], 'Entre paralelas solo hay dos medidas, y entre las dos suman 180°.'),
        xpHaz('fichas', 'Una recta corta dos paralelas y uno de los ángulos mide 70°. Pon las dos medidas que aparecen en los ocho ángulos.', { slots: fila('iguales a él', 'los otros'), fichas: ['70°', '110°', '20°', '90°', '140°'], meta: ['70°', '110°'], alto: 96, pista: 'Los vecinos sobre una recta completan media vuelta.' }, 'Cuatro miden 70° y cuatro, $180 - 70 = 110^\\circ$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pablo tiene palitos de 4 cm, 6 cm y 11 cm y dice que con ellos arma un triángulo. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 4 + 6 + 11 = 21, que es un número grande.'], ['Sí, porque 11 − 6 = 5 y 4 es menor que 5.'], ['No, porque 4 + 6 = 10, que no alcanza a 11.'], ['No, porque los tres lados deben ser iguales.']] }, [
        ['Prueba clave: los dos lados cortos juntos deben pasar al largo.', {}],
        ['4 + 6 = 10, menos que 11: los cortos no alcanzan. Es No.', {}, '$4 + 6 = 10 < 11$'],
        ['A suma los tres: ese número no decide nada.', { luz: [0], nota: { 0: 'no decide' } }],
        ['B hace una resta cierta, pero que 4 sea menor que 5 dice justo que no cierra.', { luz: [1], nota: { 1: 'concluye mal' } }],
        ['D exige lados iguales: eso es solo el triángulo equilátero.', { luz: [3], nota: { 3: 'falso' } }],
        ['C compara los cortos con el largo. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Haz la prueba con los dos lados cortos antes de leer los porqués.'),
      xpHaz('hoja', 'Un triángulo tiene ángulos de 50° y 75°. Marta dice que el tercero es obtuso. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 50 + 75 = 125, que pasa de 90.'], ['No, porque el tercero mide 55°, menos de 90.'], ['Sí, porque todo triángulo tiene un ángulo obtuso.'], ['No, porque el tercero mide 125°.']], pista: 'Halla primero el tercer ángulo: los tres suman 180°.' }, '$180 - 125 = 55^\\circ$: es agudo.')],
    cierre: 'Vuelta 360°, recta 180°; entre paralelas, dos medidas; y los lados cortos deben pasar al largo.',
  });

  xpAmplia('icf-ma-forma-2', {
    conecta: 'icf-ma-forma-1',
    desde: [
      ['Desde cero: el cuadrado y la raíz',
        xpMira('dibujo', 'Para Pitágoras hacen falta dos operaciones: **elevar al cuadrado** y su contraria, **sacar la raíz cuadrada**.', { dib: cuadro, v: { k: 1, t: '' }, alto: 170 }, [
          ['En la lección de ángulos viste que un ángulo recto mide 90°, como una esquina.', {}],
          ['Elevar al cuadrado es multiplicar un número por sí mismo: 3² es 3 por 3.', { k: 3, t: '3² = 3 · 3' }],
          ['Se llama así porque es el área de un cuadrado de ese lado: 9 baldosas.', { t: '3² = 9' }],
          ['Un cuadrado de lado 5 tiene 25 baldosas: 5² = 25.', { k: 5, t: '5² = 25' }],
          ['La raíz cuadrada va al revés: un cuadrado de 25 baldosas tiene lado 5.', { t: '√25 = 5' }],
          ['Con números grandes es igual: la raíz de 144 es 12, porque 12 por 12 da 144.', {}, '$\\sqrt{144} = 12$'],
        ], 'Cuadrado: el número por sí mismo. Raíz: el lado del cuadrado que da ese número.'),
        xpHaz('fichas', 'Pon el valor de $7^2$ y de $\\sqrt{81}$.', { slots: fila('7²', '√81'), fichas: ['49', '9', '14', '40.5', '3'], meta: ['49', '9'], alto: 96, pista: 'Al cuadrado no es por 2. La raíz busca el número que, por sí mismo, da 81.' }, '$7 \\cdot 7 = 49$ y $9 \\cdot 9 = 81$.')],
      ['Desde cero: los nombres del triángulo rectángulo',
        xpMira('dibujo', 'Pitágoras solo vale en el **triángulo rectángulo**, y usa los nombres de sus lados.', { dib: rectangulo, v: { c: 0, h: 0, t: '' }, alto: 186 }, [
          ['Un triángulo rectángulo tiene un ángulo recto, marcado con un cuadradito.', { t: 'ángulo recto' }],
          ['Los dos lados que forman el ángulo recto se llaman catetos.', { c: 1, t: 'catetos' }],
          ['El lado de enfrente del ángulo recto se llama hipotenusa.', { h: 1, t: 'hipotenusa' }],
          ['La hipotenusa es siempre el lado más largo.', { t: 'la más larga' }],
          ['Si el triángulo no tiene ángulo recto, Pitágoras no sirve.', { t: '' }],
        ], 'Catetos: los del ángulo recto. Hipotenusa: la de enfrente, la más larga.'),
        xpHaz('hoja', 'Un triángulo rectángulo tiene lados de 9, 12 y 15. Subraya la **hipotenusa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['9'], ['12'], ['15']], pista: 'La hipotenusa está enfrente del ángulo recto. ¿Cómo es comparada con los otros?' }, 'La hipotenusa es la más larga: 15.')],
    ],
    despues: [
      ['Más difícil: Pitágoras escondido',
        xpMira('dibujo', 'Muchas veces el triángulo rectángulo **no está a la vista**: hay que trazarlo, por ejemplo con una altura.', { dib: techo, v: { a: 0, hh: '', t: '' }, alto: 196 }, [
          ['Un techo es un triángulo con dos lados de 10 m y una base de 12 m. ¿Qué tan alto es?', {}],
          ['La altura baja derecho desde la punta y parte la base en dos: 6 y 6.', { a: 1 }],
          ['Aparecen dos triángulos rectángulos, cada uno con hipotenusa 10 y cateto 6.', { a: 1, t: '10 y 6' }],
          ['La altura es el otro cateto: 100 menos 36 da 64, y la raíz es 8.', { a: 1, hh: '8', t: 'altura 8' }, '$\\sqrt{100 - 36} = 8$'],
          ['Con la altura sale el área del techo: 12 por 8 entre 2, son 48 m².', { a: 1, hh: '8', t: 'área 48' }, '$\\tfrac{12 \\cdot 8}{2} = 48$'],
        ], 'Traza la altura o la diagonal: ahí aparece el triángulo rectángulo.'),
        xpHaz('dibujo', 'Un techo tiene **16 m** de base y dos lados iguales de **17 m**. Sube la punta hasta que los lados midan justo eso.', { dib: (v, K) => { const y = 186, u = 10, P = [170, y - v.h * u], l = Math.hypot(8, v.h), da = v.h === 15; return K.p([[90, y], [250, y], P], da ? 'fo' : 'fa') + K.l(170, y, 170, P[1], 'lg d') + K.pl([[179, y], [179, y - 9], [170, y - 9]], 'lm') + K.cota(90, y + 8, 170, y + 8, '8') + K.cota(170, y + 8, 250, y + 8, '8') + K.t(116, y - v.h * u / 2 - 2, `${l.toFixed(1)}`, da ? 'to' : 'tg', 'end') + K.t(178, y - v.h * u / 2 + 4, v.h, 'ta', 'start'); }, v: { h: 6 }, metas: { h: 15 }, alto: 214,
          manijas: [{ k: 'h', min: 3, max: 16, paso: 1, cara: 'v', en: v => [170, 186 - v.h * 10], de: (x, y) => (186 - y) / 10 }],
          lee: v => `$8^2 + ${v.h}^2 = ${64 + v.h * v.h}$ y $17^2 = 289$`, dice: () => 'La altura parte la base en dos de 8: mira uno solo de los dos triángulos.' }, '$\\sqrt{289 - 64} = \\sqrt{225} = 15$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tabla de 25 dm se apoya en un muro, con el pie a 7 dm. Juan halla la altura: 1) 25² + 7² = 674; 2) √674 ≈ 26; 3) llega a 26 dm. ¿Dónde está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: la tabla es la hipotenusa, así que se resta: 625 − 49 = 576.'], ['En el paso 2: la raíz de 674 no se acerca a 26.'], ['En el paso 3: debió dar la respuesta en metros.'], ['No hay error.']] }, [
        ['Antes de los pasos: ¿puede la altura ser mayor que la tabla misma?', {}],
        ['No: la tabla es la hipotenusa, el lado más largo. 26 dm no puede ser.', { luz: [3], nota: { 3: 'no cuadra' } }],
        ['B revisa la raíz, pero la de 674 sí es casi 26: esa cuenta está bien.', { luz: [1], nota: { 1: 'cuenta bien' } }],
        ['C cambia la unidad, y eso no arregla el error.', { luz: [2], nota: { 2: 'no arregla' } }],
        ['El error está en el paso 1: para un cateto se resta. Da 24 dm.', { luz: [0], nota: { 0: 'correcta' } }, '$\\sqrt{625 - 49} = \\sqrt{576} = 24$'],
      ], 'Antes de seguir los pasos, revisa que la hipotenusa quede como el lado más largo.'),
      xpHaz('hoja', 'Una pantalla mide 24 de ancho y 10 de alto. Ana halla la diagonal: 1) 24 + 10 = 34; 2) 34² = 1 156; 3) la diagonal es 34. ¿Dónde está el error?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['En el paso 1: se suman los cuadrados, 576 + 100 = 676, y la diagonal es 26.'], ['En el paso 2: 34² no es 1 156.'], ['En el paso 3: la diagonal es 1 156.'], ['No hay error.']], pista: 'Recuerda qué se suma en Pitágoras: ¿los lados o sus cuadrados?' }, '$\\sqrt{576 + 100} = \\sqrt{676} = 26$.')],
    cierre: 'Busca el ángulo recto: hipotenusa al cuadrado es la suma; un cateto, la resta.',
  });

  xpAmplia('icf-ma-forma-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: misma forma, otro tamaño',
        xpMira('dibujo', 'Dos figuras son **semejantes** si tienen la misma forma, aunque una sea más grande. Piensa en ampliar una foto.', { dib: foto, v: { w: 2, h: 3, t: '' }, alto: 214 }, [
          ['En la lección de escalas viste que una escala multiplica todas las medidas por el mismo número.', {}],
          ['Dos figuras son semejantes si tienen la misma forma, aunque cambie el tamaño.', { t: 'copia igual' }],
          ['Esta foto mide 2 por 3. Ampliada al doble mide 4 por 6: misma forma.', { w: 4, h: 6, t: 'por 2' }],
          ['Si solo estiras el ancho, 4 por 3, la cara se deforma: no es semejante.', { w: 4, h: 3, t: 'deformada' }],
          ['El número por el que se multiplica se llama factor, o razón de semejanza.', { w: 4, h: 6, t: 'factor 2' }],
          ['En las semejantes los ángulos no cambian, y todos los lados crecen por el mismo factor.', {}],
        ], 'Semejantes: misma forma, mismos ángulos, todos los lados por el mismo factor.'),
        xpHaz('dibujo', 'Amplía la foto de 2 por 3 sin deformarla: el ancho ya es **5**. Lleva el alto hasta donde le toca.', { dib: foto, v: { w: 5, h: 4 }, metas: { h: 7.5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, et: 'alto' }],
          lee: v => `$5 \\div 2 = 2.5 \\quad ${v.h} \\div 3 = ${Math.round(v.h / 3 * 100) / 100}$`, dice: () => 'Los dos lados deben crecer por el mismo factor.' }, 'Factor 2.5: el alto es $3 \\cdot 2.5 = 7.5$.')],
    ],
    despues: [
      ['Más difícil: el triángulo dentro del triángulo',
        xpMira('dibujo', 'Una paralela a la base corta un triángulo y deja otro pequeño arriba. Son semejantes, pero hay una **trampa**.', { dib: encaje, v: { p: 0, l: 0, b: '', t: '' }, alto: 200 }, [
          ['Una recta paralela a la base corta el triángulo y deja otro pequeño arriba.', {}],
          ['El pequeño y el grande son semejantes: tienen los mismos ángulos.', { p: 1 }],
          ['El lado del grande mide 12 y el del pequeño, 4: el factor es un tercio.', { p: 1, l: 1, t: '4 de 12' }],
          ['La base grande mide 15, así que la pequeña mide 15 entre 3: 5.', { p: 1, l: 1, b: '5', t: 'base 5' }, '$15 \\cdot \\tfrac{4}{12} = 5$'],
          ['Trampa: comparar con el trozo de abajo, que mide 8. Eso da 7.5 y está mal.', { p: 1, l: 2, b: '¿7.5?', t: 'trampa' }],
          ['Se compara lado completo con lado completo, siempre desde el vértice.', { p: 1, l: 1, b: '5', t: '' }],
        ], 'Compara el lado completo del pequeño con el lado completo del grande.'),
        xpHaz('fichas', 'Un lado de un triángulo mide 20 y una paralela a la base lo corta a 5 de la punta. La base mide 16. Pon el factor y la base del triángulo pequeño.', { slots: fila('factor', 'base pequeña'), fichas: ['1/4', '4', '1/3', '5.3', '12'], meta: ['1/4', '4'], alto: 96, pista: 'Compara 5 con el lado completo, no con el trozo que queda abajo.' }, '$\\tfrac{5}{20} = \\tfrac14$ y $16 \\cdot \\tfrac14 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos terrenos tienen la misma forma y el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', { letras: ['A', 'B', 'C', 'D'], paras: [['120 m², porque el lado es el triple.'], ['360 m², porque el área crece por 3².'], ['43 m², porque 40 + 3.'], ['1 080 m², porque 40 · 27.']] }, [
        ['Piden un área: el factor de los lados no sirve tal cual.', {}],
        ['Si los lados se triplican, el área crece por 3 por 3: nueve veces.', {}, '$3^2 = 9$'],
        ['A usa el factor de los lados: multiplica solo una vez.', { luz: [0], nota: { 0: 'k, no k²' } }],
        ['C suma el factor, y en semejanza se multiplica.', { luz: [2], nota: { 2: 'suma' } }],
        ['D usa 3 al cubo: eso sería un volumen, no un área.', { luz: [3], nota: { 3: 'volumen' } }],
        ['B: 40 por 9, 360 m². Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$40 \\cdot 9 = 360$'],
      ], 'Largo por k, área por k², volumen por k³.'),
      xpHaz('hoja', 'Dos tanques tienen la misma forma y el grande mide el doble de alto. El pequeño guarda 50 litros. Subraya lo que guarda el grande.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['100 litros'], ['200 litros'], ['400 litros'], ['52 litros']], pista: 'Litros son volumen. ¿Cuántas veces se multiplica el factor 2 en un volumen?' }, 'El volumen crece por $2^3 = 8$: $50 \\cdot 8 = 400$.')],
    cierre: 'Misma forma, mismo factor: lados por k, área por k², volumen por k³, lado completo con lado completo.',
  });

  xpAmplia('icf-ma-forma-4', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: dividir dos lados',
        xpMira('dibujo', 'La trigonometría empieza con algo sencillo: **dividir** dos lados de un triángulo rectángulo. Piensa en una **rampa**.', { dib: rampa, v: { e: 1, t: '' }, alto: 186 }, [
          ['En la lección de semejanza viste que al agrandar un triángulo, todos sus lados crecen igual.', {}],
          ['Piensa en una rampa que sube 1 metro por cada 4 que avanza.', { t: '1 de 4' }],
          ['Una rampa más larga pero igual de inclinada sube 2 por cada 8.', { e: 2, t: '2 de 8' }],
          ['Al dividir lo que sube entre lo que avanza, da lo mismo en las dos: 0.25.', { t: '0.25' }, '$\\tfrac14 = \\tfrac28 = 0.25$'],
          ['Esa división no depende del tamaño: depende solo de la inclinación, del ángulo.', {}],
          ['Dividir lados de un triángulo rectángulo es justo lo que hace la trigonometría.', {}],
        ], 'Si el ángulo no cambia, la división entre dos lados tampoco cambia.'),
        xpHaz('fichas', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m. Pon la división de la primera y lo que sube la segunda.', { slots: fila('sube ÷ avanza', 'sube la otra'), fichas: ['0.25', '5', '4', '0.15', '8'], meta: ['0.25', '5'], alto: 96, pista: 'Igual de inclinada quiere decir la misma división.' }, '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$.')],
    ],
    despues: [
      ['Más difícil: los ángulos notables',
        xpMira('dibujo', 'Los ángulos de **30°**, **45°** y **60°** salen tanto que conviene saber sus razones. Se sacan de figuras conocidas.', { dib: notables, v: { m: 0, t: '' }, alto: 196 }, [
          ['Hay ángulos que salen tanto que conviene saber sus razones de memoria.', { t: 'equilátero de lado 2' }],
          ['Parte el triángulo equilátero por la mitad: queda uno de 30°, 60° y 90°.', { m: 1, t: '30°, 60° y 90°' }],
          ['El lado frente a 30° mide 1, la mitad de la hipotenusa: sen 30° = 1/2.', { m: 1, t: 'sen 30° = 1/2' }],
          ['La altura mide raíz de 3, por Pitágoras: 4 menos 1 es 3.', { m: 1, t: 'altura √3' }, '$\\sqrt{2^2 - 1^2} = \\sqrt3$'],
          ['Ahora parte un cuadrado por su diagonal: quedan dos ángulos de 45°.', { m: 2, t: 'medio cuadrado' }],
          ['Los dos catetos son iguales, así que tan 45° = 1.', { m: 2, t: 'tan 45° = 1' }],
        ], 'Medio equilátero: sen 30° = 1/2. Medio cuadrado: tan 45° = 1.'),
        xpHaz('fichas', 'Un triángulo de 30°, 60° y 90° tiene hipotenusa 10. Pon el cateto opuesto a 30° y el seno de 30° en decimal.', { slots: fila('opuesto a 30°', 'sen 30°'), fichas: ['5', '0.5', '10', '0.3', '8.66'], meta: ['5', '0.5'], alto: 96, pista: 'Frente a 30° está la mitad de la hipotenusa.' }, 'La mitad de 10 es 5, y $\\tfrac{5}{10} = 0.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A 30 m de un árbol, su punta se ve con un ángulo de 35° sobre el suelo. ¿Cuál expresión da la altura h del árbol?', { letras: ['A', 'B', 'C', 'D'], paras: [['h = 30 · tan 35°'], ['h = 30 · sen 35°'], ['h = 30 ÷ tan 35°'], ['h = tan 35° ÷ 30']] }, [
        ['Ubica lo que tienes desde el ángulo: los 30 m son el cateto adyacente.', {}],
        ['Lo que buscas, la altura, está enfrente del ángulo: es el opuesto.', {}],
        ['La razón que une opuesto y adyacente es la tangente.', {}, '$\\tan 35^\\circ = \\tfrac{h}{30}$'],
        ['B usa el seno, que necesita la hipotenusa, y no la tienes.', { luz: [1], nota: { 1: 'sin hipotenusa' } }],
        ['C y D despejan mal: si h entre 30 da la tangente, h queda multiplicando.', { luz: [2, 3], nota: { 2: 'despeje', 3: 'despeje' } }],
        ['A multiplica 30 por la tangente. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Nombra los lados desde el ángulo y escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('hoja', 'Una cuerda de 50 m va de la punta de una antena al suelo y forma 60° con el suelo. Subraya la expresión de la altura h de la antena.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['h = 50 · tan 60°'], ['h = 50 · cos 60°'], ['h = 50 · sen 60°'], ['h = 50 ÷ sen 60°']], pista: 'La cuerda es la hipotenusa. ¿La altura está enfrente del ángulo o junto a él?' }, 'Opuesto entre hipotenusa es el seno: $h = 50 \\cdot \\operatorname{sen} 60^\\circ$.')],
    cierre: 'Dividir lados da razones que solo dependen del ángulo; nombra desde θ y escoge la que une lo que tienes.',
  });
}
;
//#archivo js/explora-icf-ma-7.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza: a y c cajas x, b y d pesas a cada lado.
  const bal = (v, K) => { const cajas = (x, n, m) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + (i % 4) * 26, 92 - Math.floor(i / 4) * 26, 24, 24, 'fa', 3) + K.t(x + 12 + (i % 4) * 26, 108 - Math.floor(i / 4) * 26, 'x', 's')).join('') + (m > 0.5 ? K.t(x + 50, 136, `+ ${Math.round(m)}`, 'b tg') : ''); return K.l(30, 118, 310, 118, 'gr') + K.l(170, 118, 170, 160, 'lm') + K.l(140, 162, 200, 162, 'lm') + cajas(36, v.a, v.b) + cajas(196, v.c, v.d) + K.t(170, 30, v.t || '', 'ta'); };
  // Rectángulo (x + a)(x + b).
  const rec = (v, K) => { const x = 90, y = 30, u = 80; return K.r(x, y, u, u, 'fa', 0) + K.f(v.p, K.r(x + u, y, 60, u, 'fg', 0) + K.r(x, y + u, u, 40, 'fg', 0)) + K.f(v.q, K.r(x + u, y + u, 60, 40, 'ff', 0)) + K.t(x + u / 2, y - 8, 'x', 's tm') + K.t(x + u + 30, y - 8, '5', 's tm') + K.t(x - 8, y + u / 2, 'x', 's tm', 'end') + K.t(x - 8, y + u + 24, '2', 's tm', 'end') + K.t(x + u / 2, y + u / 2 + 5, 'x²', 'b') + K.f(v.p, K.t(x + u + 30, y + u / 2 + 5, '5x') + K.t(x + u / 2, y + u + 25, '2x')) + K.f(v.q, K.t(x + u + 30, y + u + 25, '10')) + K.t(170, 178, v.t || '', 'ta'); };
  // Recta numérica con un rayo desde b hacia d; lleno si e.
  const ray = (v, K) => { const X = n => 170 + n * 24; let s = K.l(20, 70, 320, 70, 'lm'); for (let i = -6; i <= 6; i++) s += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, i, 's tm'); return s + (v.d > 0 ? K.r(X(v.b), 62, 320 - X(v.b), 16, 'fa', 0) : K.r(20, 62, X(v.b) - 20, 16, 'fa', 0)) + K.c(X(v.b), 70, 8, v.e > 0.5 ? 'fG' : 'fn') + K.t(170, 34, v.t || '', 'ta'); };
  // Recibos: filas de cuadros y círculos con total.
  const rbo = (v, K) => [[3, v.p, v.s], [3, v.q, v.r]].map(([a, b, t], k) => { const y = 34 + k * 56; return Array.from({ length: a }, (_, i) => K.r(30 + i * 32, y, 26, 26, 'fa', 3)).join('') + Array.from({ length: Math.round(b) }, (_, i) => K.c(142 + i * 30, y + 13, 12, 'fg')).join('') + K.t(316, y + 18, Math.round(t), 'b', 'end'); }).join('') + K.t(170, 168, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres edades como barras a escala (x = 10): al juntarlas sale 4x + 12 = 52.
  const tresEdades = (v, K) => {
    const x = v.r > 0.5 ? '10' : 'x';
    const caja = (px, y) => K.r(px, y, 42, 28, 'fa', 4) + K.t(px + 21, y + 20, x, 'b'), cuatro = (px, y) => K.r(px, y, 16, 28, 'fg', 3) + K.t(px + 8, y + 19, '4', 's');
    let h = K.f(v.a, K.t(60, 37, 'Ana', 's tm', 'end') + caja(70, 18) + K.t(214, 38, 'x', 'ta', 'start'));
    h += K.f(v.b, K.t(60, 75, 'Beto', 's tm', 'end') + caja(70, 56) + cuatro(114, 56) + K.t(214, 76, 'x + 4', 'ta', 'start'));
    h += K.f(v.c, K.t(60, 113, 'Caro', 's tm', 'end') + caja(70, 94) + cuatro(114, 94) + caja(132, 94) + cuatro(176, 94) + K.t(214, 114, '2(x + 4)', 'ta', 'start'));
    let junto = K.t(185, 150, '4x + 12 = 52', 'b');
    for (let i = 0; i < 4; i++) junto += caja(70 + 44 * i, 160);
    for (let i = 0; i < 3; i++) junto += cuatro(247 + 18 * i, 160);
    return h + K.f(v.g, junto) + K.f(v.r, K.cota(70, 196, 244, 196, '40 ÷ 4 = 10', 'ta') + K.cota(247, 196, 299, 196, '12', 'tg'));
  };
  // El menor y el mayor como barras: se aparta el 9, se reparte, se devuelve y se comprueba.
  const comprueba = (v, K) => {
    const aparte = 60 * v.q * (1 - v.r), menor = v.q > 0.5 ? '14' : 'x';
    let h = K.t(170, 22, 'x + x + 9 = 37', v.t > 0.5 ? 'b tf' : 'b');
    h += K.f(v.a, K.t(52, 59, 'menor', 's tm', 'end') + K.t(52, 95, 'mayor', 's tm', 'end') + K.r(60, 40, 84, 28, 'fa', 4) + K.t(102, 59, menor) +
      K.r(60, 76, 84, 28, 'fa', 4) + K.t(102, 95, menor) + K.r(144 + aparte, 76, 54, 28, 'fg', 4) + K.t(171 + aparte, 95, '9'));
    h += K.f(v.q * (1 - v.r), K.t(264, 59, '28 ÷ 2 = 14', 's ta')) + K.f(v.r, K.cota(60, 112, 198, 112, '23', 'tg'));
    h += K.f(v.s, K.r(60, 146, 84, 28, 'fa', 4) + K.t(102, 165, '14') + K.r(144, 146, 138, 28, 'fg', 4) + K.t(213, 165, '23') + K.t(290, 165, '37 ✓', 'to', 'start'));
    return h + K.f(v.t, VV.flecha(308, 142, 244, 22, 'lf', { fluye: true }) + K.t(170, 200, 'si no cuadra, revisa la ecuación', 's tf'));
  };
  // Juntar lo semejante con fichas de álgebra: lo que se resta se empareja con una ficha igual y se apaga.
  const semejantes = (v, K) => {
    const anillo = (x, y, w, h) => K.f(v.c, K.r(x, y, w, h, 'fn d', 8)), apaga = (on, s) => K.f(1 - 0.8 * on, s);
    let h = K.t(170, 22, '3x² + 5x + 7 − 3x − 3', 'b'), f = '';
    for (let i = 0; i < 3; i++) f += K.r(20 + 36 * i, 42, 30, 30, 'fa', 3) + K.t(35 + 36 * i, 62, 'x²', 's');
    for (let i = 0; i < 5; i++) f += i < 3 ? apaga(v.c, K.r(148 + 16 * i, 42, 9, 30, 'fg', 2) + K.r(148 + 16 * i, 84, 9, 30, 'ff', 2)) : K.r(148 + 16 * i, 42, 9, 30, 'fg', 2);
    for (let i = 0; i < 4; i++) f += K.r(256 + 17 * i, 42, 12, 12, 'fg', 2);
    for (let j = 0; j < 3; j++) f += apaga(v.d, K.r(256 + 17 * j, 60, 12, 12, 'fg', 2) + K.r(256 + 17 * j, 92, 12, 12, 'ff', 2));
    h = K.f(v.a, h + f + K.t(172, 134, '−3x', 's tf') + K.t(279, 134, '−3', 's tf'));
    for (let i = 0; i < 3; i++) h += anillo(144.5 + 16 * i, 38, 16, 80);
    for (let j = 0; j < 3; j++) h += K.f(v.d, K.r(253.5 + 17 * j, 56, 17, 52, 'fn d', 8));
    h += K.f(v.b * (1 - v.c), K.pl([[14, 36], [128, 36], [128, 78], [14, 78], [14, 36]], 'la gr'));
    h += K.f(v.b, K.t(71, 164, '3x²', 'b ta')) + K.f(v.c, K.t(180, 164, '2x', 'b tg')) + K.f(v.d, K.t(279, 164, '4', 'b tf'));
    return h + K.f(v.e, K.t(135, 62, '≠', 'b tf') + K.t(170, 196, '3x² + 2x + 4', 'b'));
  };
  // Factor común: 10 barras y 15 unidades se acomodan en 5 filas iguales.
  const factorComun = (v, K) => {
    let f = '';
    for (let r = 0; r < 5; r++) {
      const y = 48 + 20 * r;
      for (let j = 0; j < 2; j++) f += K.r(20 + 54 * j + 50 * v.k, y, 50, 16, 'fa', 3) + K.t(45 + 54 * j + 50 * v.k, y + 12, 'x', 's');
      for (let j = 0; j < 3; j++) f += K.r(232 + 18 * j - 50 * v.k, y, 14, 16, 'fg', 2) + K.t(239 + 18 * j - 50 * v.k, y + 12, '1', 's');
    }
    let h = K.f(v.a, f + K.t(72 + 50 * v.k, 168, '10x', 'ta') + K.t(257 - 50 * v.k, 168, '15', 'tg'));
    h += K.f(lim(v.k * 5 - 4), K.l(62, 48, 62, 144, 'lf gr') + K.t(52, 102, '5', 'b tf', 'end'));
    h += K.f(v.c, K.l(72, 39, 172, 39, 'la gr') + K.t(122, 29, '2x', 'b ta')) + K.f(v.d, K.l(183, 39, 231, 39, 'lg gr') + K.t(207, 29, '3', 'b tg'));
    return h + K.f(v.f, K.pl([[66, 44], [236, 44], [236, 148], [66, 148], [66, 44]], 'lf') + K.t(170, 198, '= 5(2x + 3)', 'b'));
  };
  // Doce animales: primero todos gallinas; cada cambio por una vaca suma dos patas.
  const granja = (v, K) => {
    const vacas = Math.round(v.c), patas = Math.round(24 * v.g + 2 * v.c);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = 45 + 50 * (i % 6), y = 38 + 62 * Math.floor(i / 6), vaca = v.c > i + 0.5;
      let a = vaca ? `<ellipse class="xf fg" cx="${x}" cy="${y}" rx="18" ry="12"/>` + K.l(x + 10, y - 10, x + 7, y - 18, 'lg') + K.l(x + 16, y - 7, x + 20, y - 15, 'lg')
        : v.g > 0.5 ? K.c(x - 2, y, 11, 'fa') + K.c(x + 9, y - 10, 5, 'fa') + K.l(x + 14, y - 10, x + 19, y - 8, 'la')
          : K.c(x, y, 12, 'fc') + K.t(x, y + 5, '?', 'tm');
      a += K.f(v.g, (vaca ? [-12, -5, 5, 12] : [-6, 3]).map(o => K.l(x + o, y + 12, x + o, y + 23, vaca ? 'lg' : 'la')).join(''));
      h += K.f(v.a, a);
    }
    h += K.f(v.a, VV.barra(34, 158, 272, 14, patas / 34, 'fa', `patas contadas: ${patas}`, 'meta: 34'));
    return h + K.f(v.f, patas < 34 ? K.t(266, 193, `faltan ${34 - patas}`, 'tf') : K.t(170, 193, `${vacas} vacas y ${12 - vacas} gallinas ✓`, 'to'));
  };
  // Suma 36 y diferencia 6: se quita la ventaja, se reparte, se devuelve; en el plano es un cruce.
  const sumaDif = (v, K) => {
    const aparte = 40 * v.q * (1 - v.m), t = v.r > 0.5 ? '15' : '?';
    let h = K.f(v.a, K.t(62, 40, 'menor', 's tm', 'end') + K.t(62, 74, 'mayor', 's tm', 'end') + K.r(70, 22, 120, 26, 'fa', 4) + K.t(130, 40, t) +
      K.r(70, 56, 120, 26, 'fa', 4) + K.t(130, 74, t) + K.f(1 - 0.55 * v.q * (1 - v.m), K.r(190 + aparte, 56, 48, 26, 'fg', 4) + K.t(214 + aparte, 74, '6')) +
      K.t(298, 40, v.m > 0.5 ? 'suman 36' : v.q > 0.5 ? 'quedan 30' : 'suman 36', 's'));
    h += K.f(v.m, K.cota(70, 92, 238, 92, '21', 'tg'));
    const E = VV.ejes(70, 232, 200, 100, { xmax: 36, ymax: 36, xp: 12, yp: 12 }), P = (x, y) => [E.px(x), E.py(y)];
    return h + K.f(v.p, E.h + K.l(...P(0, 36), ...P(36, 0), 'lg gr') + K.l(...P(0, 6), ...P(30, 36), 'lf gr') + K.t(212, 195, 'suman 36', 's tg', 'start') +
      K.t(244, 143, 'se llevan 6', 's tf', 'start') + VV.punto(...P(15, 21), 'fA', 5) + K.t(136, 178, '(15, 21)', 's ta', 'end') + K.t(278, 236, 'menor', 's tm', 'start') + K.t(76, 128, 'mayor', 's tm', 'start'));
  };
  // Los puntos 3 y 5 en la recta: sumar y doblar conservan el orden; por −1 lo voltean.
  const volteo = (v, K) => {
    const X = n => 170 + 15 * n, num = n => String(Math.round(n)).replace('-', '−');
    let h = K.l(14, 92, 326, 92, 'lm');
    for (let i = -10; i <= 10; i++) h += K.l(X(i), i % 2 ? 89 : 86, X(i), i % 2 ? 95 : 98, 'lm') + (i % 2 ? '' : K.t(X(i), 116, num(i), 's tm'));
    h += K.f(v.q ? 1 : v.g, K.c(X(3), 92, 5, 'fc') + K.c(X(5), 92, 5, 'fc'));   // de dónde parte cada operación: 3 y 5
    h += K.c(X(v.a), 92, 7, 'fa') + K.c(X(v.b), 92, 7, 'fg') + K.t(X(v.b), 54, num(v.b), 'b tg') + K.t(X(v.a), 76, num(v.a), 'b ta');
    return h + (v.q ? VV.chip(170, 20, v.q, 'fc') : '') + K.t(170, 152, v.t.replace('<', '&lt;').replace('>', '&gt;'), 'B') + K.f(v.e, VV.punto(X(v.b), 92, 'fG', 6) + K.t(170, 180, 'el mayor quedó como el menor', 's tf'));
  };
  // La frase, el signo y la recta: hacia dónde se pinta y si el 10 entra.
  const palabras = (v, K) => {
    const X = n => 170 + 34 * (n - 10), fin = X(10 + 4 * v.d * v.r);
    let h = K.t(170, 28, v.t, 'b') + K.t(170, 62, v.s.replace('<', '&lt;').replace('>', '&gt;'), 'B ta') + K.l(18, 94, 322, 94, 'lm');
    for (let i = 6; i <= 14; i++) h += K.l(X(i), 89, X(i), 99, 'lm') + K.t(X(i), 120, i, 's tm');
    h += K.f(1 - 0.75 * v.n, K.r(Math.min(170, fin), 88, Math.abs(fin - 170), 12, 'fa', 2) + VV.flecha(170, 94, fin, 94, 'la gr', { fluye: true }));
    h += K.f(v.r, (v.e > 0.5 ? K.c(170, 94, 9, 'fG') : K.c(170, 94, 9, 'fc') + K.arc(170, 94, 9, 0, 360, 'lg gr')) + K.t(170, 148, v.e > 0.5 ? 'el 10 entra' : 'el 10 no entra', 'tg'));
    return h + K.f(v.n, [11, 12, 13, 14].map(i => K.c(X(i), 94, 7, 'fF')).join('') + K.t(170, 178, 'personas: 11, 12, 13, 14, …', 's tf'));
  };

  xpLec('icf-ma-ecuaciones-1', [
    ['La balanza',
      xpMira('dibujo', 'Empecemos por la idea: una ecuación es una **balanza derecha**.', { dib: bal, v: { a: 4, b: 3, c: 2, d: 13, t: '4x + 3 = 2x + 13' }, alto: 176 }, [
        ['Cuatro cajas y 3 pesan lo mismo que dos cajas y 13.', {}],
        ['Se quitan dos cajas de cada lado.', { a: 2, c: 0, t: '2x + 3 = 13' }],
        ['Se quitan tres de cada lado.', { b: 0, d: 10, t: '2x = 10' }],
        ['Y se reparte en dos: cada caja pesa cinco.', { a: 1, d: 5, t: 'x = 5' }],
        ['Siempre lo mismo en los dos lados.', {}],
      ], 'Lo que haces en un lado lo haces en el otro.'),
      xpHaz('fichas', '$6x + 2 = 4x + 14$. Pon lo que queda al quitar $4x$ y 2, y el valor de x.', { slots: fila('2x =', 'x ='), fichas: ['12', '6', '16', '8', '10'], meta: ['12', '6'], alto: 96, pista: 'Quita lo mismo de los dos lados.' }, '$2x = 12$ y $x = 6$.')],
    ['De la frase a la letra',
      xpMira('dibujo', 'Segunda idea: se le pone **x** a lo que no se sabe y lo demás se escribe con ella.', { dib: tresEdades, v: { a: 0, b: 0, c: 0, g: 0, r: 0 }, alto: 218 }, [
        ['No sabemos cuánto tiene Ana: le decimos equis.', { a: 1 }],
        ['Beto tiene cuatro más que Ana.', { b: 1 }],
        ['Caro tiene el doble de Beto, con los cuatro incluidos.', { c: 1 }],
        ['Si juntos tienen 52, se suman las tres.', { g: 1 }, '$4x + 12 = 52$'],
        ['Cuarenta en cuatro partes: Ana tiene diez.', { r: 1 }, '$x = 10$'],
      ], 'Una sola letra, y todo escrito con ella.'),
      xpHaz('fichas', 'Iris tiene x años; su tío, el triple menos 5. Pon la edad del tío y la suma de las dos.', { slots: fila('tío', 'suma'), fichas: ['3x − 5', '4x − 5', '5 − 3x', '3x − 4', '4x + 5'], meta: ['3x − 5', '4x − 5'], alto: 96, pista: 'Al triple se le quitan 5; después suma x.' }, '$x + 3x - 5 = 4x - 5$.')],
    ['Comprobar',
      xpMira('dibujo', 'Tercera idea: el valor se **lleva al enunciado**.', { dib: comprueba, v: { a: 0, q: 0, r: 0, s: 0, t: 0 }, alto: 210 }, [
        ['Dos números suman 37 y uno tiene 9 más.', { a: 1 }, '$x + x + 9 = 37$'],
        ['Sin los nueve quedan 28: el menor es catorce.', { q: 1 }, '$28 \\div 2 = 14$'],
        ['El mayor tiene nueve más.', { r: 1 }],
        ['Se comprueba: suman lo que dice el enunciado.', { s: 1 }, '$14 + 23 = 37$'],
        ['Si no cuadra, se revisa la ecuación, no el enunciado.', { t: 1 }],
      ], 'Responde lo que preguntan y comprueba.'),
      xpHaz('fichas', 'Tres números seguidos suman 63. Pon el menor y el mayor.', { slots: fila('menor', 'mayor'), fichas: ['20', '22', '21', '19', '23'], meta: ['20', '22'], alto: 96, pista: 'El del medio es el promedio.' }, '$63 \\div 3 = 21$: 20, 21 y 22.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un terreno es 8 m más largo que ancho y su cerca mide 76 m. Pon el ancho y el largo.', { slots: fila('ancho', 'largo'), fichas: ['15', '23', '30', '38', '19'], meta: ['15', '23'], alto: 96, pista: 'Medio borde es un ancho y un largo: 38.' }, '$2a + 8 = 38$: 15 y 23.')],
  ], 'Nombra, plantea, equilibra y comprueba.');

  xpLec('icf-ma-ecuaciones-2', [
    ['Lo semejante se junta',
      xpMira('dibujo', 'Empecemos por la idea: se juntan los de la **misma clase**.', { dib: semejantes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
        ['Tenemos $3x^2 + 5x + 7 - 3x - 3$.', { a: 1 }],
        ['De equis cuadrado solo hay uno.', { b: 1 }],
        ['Cinco equis menos tres equis.', { c: 1 }, '$5x - 3x = 2x$'],
        ['Y de números, siete menos tres.', { d: 1 }, '$7 - 3 = 4$'],
        ['Equis y equis cuadrado no se juntan.', { e: 1 }],
      ], 'x con x, x² con x², números con números.'),
      xpHaz('fichas', 'Junta $9x + 4 - 6x + 2$.', { slots: fila('de x', 'números'), fichas: ['3x', '6', '15x', '2', '9x'], meta: ['3x', '6'], alto: 96, pista: 'El signo va con su término.' }, '$3x + 6$.')],
    ['Un producto es un rectángulo',
      xpMira('dibujo', 'Segunda idea: $(x + 5)(x + 2)$ es un **rectángulo** con cuatro pedazos.', { dib: rec, v: { p: 0, q: 0, t: '' }, alto: 186 }, [
        ['El cuadrado grande mide equis por equis.', {}],
        ['Una franja mide cinco por equis y otra, dos por equis.', { p: 1 }],
        ['La esquina mide cinco por dos.', { q: 1 }, '$5 \\cdot 2 = 10$'],
        ['Las franjas se juntan: siete equis.', { t: 'x² + 7x + 10' }, '$5x + 2x = 7x$'],
        ['Al revés: de la suma se vuelve al rectángulo.', {}],
      ], 'Cuatro pedazos; las dos franjas se juntan.'),
      xpHaz('fichas', '$(x + 3)(x + 8)$: pon las franjas juntas y la esquina.', { slots: fila('franjas', 'esquina'), fichas: ['11x', '24', '24x', '11', '5x'], meta: ['11x', '24'], alto: 96, pista: 'Las franjas se suman; la esquina se multiplica.' }, '$x^2 + 11x + 24$.')],
    ['Sacar lo común',
      xpMira('dibujo', 'Tercera idea: el **factor común** es el alto que comparten.', { dib: factorComun, v: { a: 0, k: 0, c: 0, d: 0, f: 0 }, alto: 210 }, [
        ['Tenemos diez equis más quince.', { a: 1 }, '$10x + 15$'],
        ['Cinco divide a los dos: es el alto.', { k: 1 }],
        ['Diez equis entre cinco.', { c: 1 }, '$10x \\div 5 = 2x$'],
        ['Y quince repartido entre cinco.', { d: 1 }, '$15 \\div 5 = 3$'],
        ['Queda cinco por todo el paréntesis.', { f: 1 }, '$5(2x + 3)$'],
      ], 'Saca lo que divide a todos y déjalo afuera.'),
      xpHaz('fichas', '$14x + 35$. Pon el factor común y lo que queda adentro.', { slots: fila('factor', 'adentro'), fichas: ['7', '2x + 5', '14', '2x + 35', '5x + 2'], meta: ['7', '2x + 5'], alto: 96, pista: 'Busca el número más grande que divide a los dos.' }, '$7(2x + 5)$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Si $a + b = 12$, pon el valor de $5a + 5b$ y el de $5a + 5b - 8$.', { slots: fila('5a + 5b', 'menos 8'), fichas: ['60', '52', '17', '9', '68'], meta: ['60', '52'], alto: 96, pista: 'Saca el 5 y usa la suma.' }, '$5 \\cdot 12 = 60$ y $60 - 8 = 52$.')],
  ], 'Junta, arma el rectángulo y saca lo común.');

  xpLec('icf-ma-ecuaciones-3', [
    ['Comparar recibos',
      xpMira('dibujo', 'Empecemos por la idea: al **restar**, lo igual desaparece.', { dib: rbo, v: { p: 2, q: 5, s: 19, r: 25, t: '' }, alto: 178 }, [
        ['Tres cuadros y dos círculos valen 19.', {}],
        ['Tres cuadros y cinco círculos, 25.', {}],
        ['Los cuadros son iguales: no cuentan en la diferencia.', { t: '5 − 2 = 3 círculos más' }],
        ['Tres círculos más valen seis más: dos cada uno.', { t: '25 − 19 = 6' }, '$6 \\div 3 = 2$'],
        ['Sin los círculos, tres cuadros valen quince.', { t: '19 − 4 = 15' }, '$15 \\div 3 = 5$'],
      ], 'Resta los recibos: solo queda lo distinto.'),
      xpHaz('fichas', 'Dos tintos y un pan valen 11; dos tintos y cuatro panes, 20. Pon un pan y un tinto.', { slots: fila('pan', 'tinto'), fichas: ['3', '4', '9', '5', '8'], meta: ['3', '4'], alto: 96, pista: 'Tres panes más valen 9 más.' }, '$9 \\div 3 = 3$ y $(11 - 3) \\div 2 = 4$.')],
    ['Suponer que todos son iguales',
      xpMira('dibujo', 'Segunda idea: **supón** que todos son de una clase y corrige.', { dib: granja, v: { a: 0, g: 0, f: 0, c: 0 }, alto: 202 }, [
        ['Doce animales, entre gallinas y vacas, con 34 patas.', { a: 1 }],
        ['Si todas fueran gallinas habría 24 patas.', { g: 1 }, '$12 \\cdot 2 = 24$'],
        ['Faltan diez patas para completar.', { f: 1 }, '$34 - 24 = 10$'],
        ['Cambiar una gallina por una vaca suma dos.', { c: 1 }, '$4 - 2 = 2$'],
        ['Hay cinco vacas y siete gallinas.', { c: 5 }, '$10 \\div 2 = 5$'],
      ], 'Supón, mira lo que falta y reparte entre lo que sube cada cambio.'),
      xpHaz('fichas', 'Hay 16 boletas de 3 y de 8 que suman 78. Pon lo que sumarían todas de 3 y cuántas son de 8.', { slots: fila('todas de 3', 'de 8'), fichas: ['48', '6', '10', '30', '128'], meta: ['48', '6'], alto: 96, pista: 'Faltan 30 y cada cambio sube 5.' }, '$16 \\cdot 3 = 48$; $30 \\div 5 = 6$.')],
    ['Suma y diferencia',
      xpMira('dibujo', 'Tercera idea: con la **suma** y la **diferencia** se hallan los dos.', { dib: sumaDif, v: { a: 0, q: 0, r: 0, m: 0, p: 0 }, alto: 256 }, [
        ['Dos números suman 36 y se llevan 6.', { a: 1 }],
        ['Se quita la ventaja.', { q: 1 }, '$36 - 6 = 30$'],
        ['Quedan dos iguales: el menor.', { r: 1 }, '$30 \\div 2 = 15$'],
        ['El mayor tiene seis más.', { m: 1 }, '$15 + 6 = 21$'],
        ['En el plano es el punto donde se cruzan dos rectas.', { p: 1 }],
      ], 'Quita la ventaja, reparte y devuélvela.'),
      xpHaz('fichas', 'Dos hermanos tienen juntos 52 años y se llevan 8. Pon la edad de cada uno.', { slots: fila('menor', 'mayor'), fichas: ['22', '30', '44', '26', '34'], meta: ['22', '30'], alto: 96, pista: 'Quita los 8 y parte en dos.' }, '$44 \\div 2 = 22$ y $22 + 8 = 30$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se mezclan 4 L de jugo puro con agua hasta que el jugo sea el 20 % de todo. Pon el total de litros y el agua agregada.', { slots: fila('total', 'agua'), fichas: ['20', '16', '8', '24', '5'], meta: ['20', '16'], alto: 96, pista: '4 L son la quinta parte del total.' }, '$4 \\cdot 5 = 20$ y $20 - 4 = 16$.')],
  ], 'Compara, supón o usa suma y diferencia.');

  xpLec('icf-ma-ecuaciones-4', [
    ['Muchas respuestas',
      xpMira('dibujo', 'Empecemos por la idea: una desigualdad la cumplen **muchos** números.', { dib: ray, v: { b: 2, d: 1, e: 0, t: 'x > 2' }, alto: 110 }, [
        ['Los mayores que dos se pintan hacia la derecha.', {}],
        ['El dos no entra: el círculo queda vacío.', {}],
        ['Con mayor o igual, sí entra: se llena.', { e: 1, t: 'x ≥ 2' }],
        ['Menores que tres: hacia la izquierda.', { b: 3, d: -1, e: 0, t: 'x < 3' }],
        ['Prueba un número pintado para comprobar.', { t: '1 < 3' }],
      ], 'Pinta hacia donde se cumple y decide si el borde entra.'),
      xpHaz('dibujo', 'Pinta $x \\le -1$: mueve el borde, el lado y si entra.', { dib: ray, v: { b: 0, d: 1, e: 0 }, metas: { b: -1, d: -1, e: 1 }, alto: 270, manijas: [{ k: 'b', min: -5, max: 5, paso: 1, et: 'borde' }, { k: 'd', min: -1, max: 1, paso: 2, et: 'lado' }, { k: 'e', min: 0, max: 1, paso: 1, et: 'entra' }], lee: v => `$x ${v.d > 0 ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${v.b}$`, dice: () => 'Menor o igual: hacia la izquierda y con el borde.' }, 'El borde −1 entra y se pinta a la izquierda.')],
    ['El signo que se voltea',
      xpMira('dibujo', 'Segunda idea: multiplicar o dividir por un **negativo** voltea el signo.', { dib: volteo, v: { a: 3, b: 5, g: 0, e: 0, q: '', t: '' }, alto: 190 }, [
        ['Tres es menor que cinco.', { t: '3 < 5' }],
        ['Si a los dos se les suma cuatro, sigue igual.', { a: 7, b: 9, q: '3 y 5, + 4', t: '7 < 9' }],
        ['Si los dos se doblan, también.', { a: 6, b: 10, q: '3 y 5, · 2', t: '6 < 10' }],
        ['Con menos uno quedan al otro lado del cero.', { a: -3, b: -5, g: 1, q: '3 y 5, · (−1)', t: '−3 > −5' }],
        ['El más grande pasó a ser el más pequeño.', { e: 1 }],
      ], 'Solo un negativo que multiplica o divide lo voltea.'),
      xpHaz('fichas', 'Resuelve $-3x < 12$ y $2x - 1 \\ge 9$.', { slots: fila('primera', 'segunda'), fichas: ['x > −4', 'x ≥ 5', 'x < −4', 'x ≥ 4', 'x ≤ 5'], meta: ['x > −4', 'x ≥ 5'], alto: 96, pista: 'En la primera se divide entre un negativo.' }, '$x > -4$ y $2x \\ge 10$.')],
    ['Como máximo, al menos',
      xpMira('dibujo', 'Tercera idea: las palabras dicen **qué signo** va.', { dib: palabras, v: { r: 0, d: -1, e: 1, n: 0, t: '', s: '' }, alto: 190 }, [
        ['«Como máximo 10» permite diez o menos.', { r: 1, t: '«como máximo 10»', s: 'x ≤ 10' }],
        ['«Al menos 10» permite diez o más.', { d: 1, t: '«al menos 10»', s: 'x ≥ 10' }],
        ['«Menos de 10» no deja entrar al diez.', { d: -1, e: 0, t: '«menos de 10»', s: 'x < 10' }],
        ['Y «más de 10» tampoco.', { d: 1, t: '«más de 10»', s: 'x > 10' }],
        ['Si son personas o cajas, la respuesta es entera.', { n: 1 }],
      ], 'Máximo ≤, al menos ≥; con «de» el borde no entra.'),
      xpHaz('fichas', 'Con 100 mil se pagan 28 de entrada y 9 por juego. Pon lo que queda para juegos y cuántos como máximo.', { slots: fila('queda', 'máximo'), fichas: ['72', '8', '11', '128', '9'], meta: ['72', '8'], alto: 96, pista: 'Quita la entrada y reparte.' }, '$100 - 28 = 72$ y $72 \\div 9 = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ascensor aguanta 500 kg. Suben 2 personas de 70 y cajas de 25. Pon los kilos libres y las cajas como máximo.', { slots: fila('libres', 'cajas'), fichas: ['360', '14', '15', '430', '20'], meta: ['360', '14'], alto: 96, pista: 'Las cajas no se parten.' }, '$500 - 140 = 360$; $360 \\div 25 = 14.4$: 14.')],
  ], 'Pinta, cuida el signo y lee bien las palabras.');
}
;
//#archivo js/explora-icf-ma-7-pasos.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (qué es una letra, despejar, el plano), sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza de dulces: una caja (x o su valor) con n dulces sueltos a la izquierda y r dulces a la derecha.
  const caja = (v, K) => {
    let h = K.l(20, 118, 320, 118, 'lm') + K.r(24, 62, 52, 52, 'fa', 6) + K.t(50, 96, v.k ? String(Math.round(v.k)) : 'x', 'b') + K.t(170, 98, '=', 'b');
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(96 + i * 22, 102, 9, 'fg');
    for (let i = 0; i < Math.round(v.r); i++) h += K.c(196 + (i % 6) * 22, 102 - Math.floor(i / 6) * 22, 9, 'fg');
    return h + K.t(170, 150, v.t || '', 'ta');
  };
  // Piezas de álgebra: a cuadrados grandes (x²), b barras (x) y c cuadraditos (1).
  const piezas = (v, K) => {
    let h = '', x = 20;
    for (let i = 0; i < Math.round(v.a); i++) { h += K.r(x, 30, 48, 48, 'fa', 3); x += 54; }
    for (let i = 0; i < Math.round(v.b); i++) { h += K.r(x, 30, 14, 48, 'fg', 2); x += 20; }
    for (let i = 0; i < Math.round(v.c); i++) h += K.r(x + (i % 2) * 18, 30 + Math.floor(i / 2) * 18, 14, 14, 'ff', 2);
    return h + K.t(170, 118, v.t || '', 'ta');
  };
  // Plano de 0 a 10: la recta x + y = 10 (a), la recta y = x − 4 (b) y su cruce (p).
  const cruce = (v, K) => {
    const X = x => 40 + x * 24, Y = y => 170 - y * 15;
    let h = K.l(X(0), Y(0), X(10.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(10.5), 'lm');
    for (let i = 2; i <= 10; i += 2) h += K.t(X(i), Y(0) + 15, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end');
    h += K.f(v.a, K.l(X(0), Y(10), X(10), Y(0), 'la gr') + K.t(X(1.2), Y(9.6), 'suman 10', 's ta', 'start'));
    h += K.f(v.b, K.l(X(4), Y(0), X(10), Y(6), 'lg gr') + K.t(X(9.6), Y(6.4), 'uno 4 más', 's tg', 'end'));
    return h + K.f(v.p, K.l(X(7), Y(3), X(7), Y(0), 'lg d') + K.l(X(0), Y(3), X(7), Y(3), 'lg d') + K.c(X(7), Y(3), 7, 'fF') + K.t(318, 40, v.t || '', 'b', 'end'));
  };
  // Recta de −6 a 6 con dos puntos a y b y el letrero s arriba.
  const recta = (v, K) => {
    const X = n => 170 + n * 24;
    let h = K.l(20, 70, 320, 70, 'lm');
    for (let i = -6; i <= 6; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, String(i).replace('-', '−'), 's tm');
    return h + K.c(X(v.a), 70, 7, 'fa') + K.c(X(v.b), 70, 7, 'fg') + K.t(170, 34, v.s || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // El paseo: el bus se paga una vez y cada persona suma 45; la barra de 525 está a escala.
  const paseo = (v, K) => {
    let bus = K.r(20, 18, 92, 38, 'fg', 8) + K.c(38, 58, 7, 'fk') + K.c(94, 58, 7, 'fk') + K.t(66, 51, '120 mil', 's');
    for (let i = 0; i < 4; i++) bus += K.r(28 + 20 * i, 23, 16, 13, 'fc', 3);
    let h = K.f(v.a, bus + K.t(228, 80, '45 mil por persona', 's ta')) + K.f(v.b, K.t(66, 82, 'una sola vez', 's tg'));
    for (let i = 0; i < 9; i++) {
      const x = 142 + 20 * i;
      h += K.f(lim(v.k - i), `<g class="xv-flota" style="--xd:${-i * 0.35}s">` + K.c(x, 26, 6, 'fa') + K.l(x, 32, x, 48, 'la') + K.l(x - 6, 39, x + 6, 39, 'la') + K.l(x, 48, x - 5, 59, 'la') + K.l(x, 48, x + 5, 59, 'la') + '</g>');
    }
    if (v.e > 0.5 && v.k < 5 && v.n < 0.5) h += K.t(280, 46, '…', 'b ta');
    h += K.f(v.e, K.t(170, 104, '45x + 120 = 525', 'b')) + K.f(v.g, K.t(298, 104, 'x = 9', 'b ta'));
    h += K.f(v.b, K.r(20, 116, 68.6, 28, 'fg', 3) + K.t(54, 135, '120', 's'));
    h += K.f(v.e * (1 - lim(v.n * 4)), K.r(88.6, 116, 231.4, 28, 'fa d', 3) + K.t(204, 135, '45x', 's'));
    for (let i = 0; i < 9; i++) h += K.f(lim(v.n - i), K.r(88.6 + 25.7 * i, 116, 24.7, 28, 'fa', 2) + K.t(101 + 25.7 * i, 135, '45', 's'));
    h += K.f(v.g, K.cota(20, 154, 320, 154, '525 mil'));
    let mal = '';
    for (let i = 0; i < 11; i++) mal += K.r(20 + 25.7 * i, 184, 24.7, 22, 'ff d', 2);
    return h + K.f(v.w, mal + K.r(302.7, 184, 17.2, 22, 'ff', 2) + K.t(170, 226, '525 ÷ 45 ≈ 11.7 personas: mal', 's tf'));
  };
  // Reemplazar x = −2: el paréntesis entra a la fórmula y los cuadritos cuentan cada resultado.
  const reemplaza = (v, K) => {
    let h = K.t(136, 34, '3 ·', 'B', 'end') + K.t(156, 34, '(', v.p > 0.5 ? 'B tf' : 'B') + K.t(224, 34, ')²', v.p > 0.5 ? 'B tf' : 'B') + (v.a < 0.35 ? K.t(188, 34, 'x', 'B ta') : '');
    h += VV.chip(188, 78 - 53 * v.a, v.a > 0.35 ? '−2' : 'x = −2', 'fg');
    for (let g = 0; g < 3; g++) {
      let q = '';
      for (let c = 0; c < 4; c++) q += K.r(92 + 52 * g + 15 * (c % 2), 58 + 15 * Math.floor(c / 2), 14, 14, 'fa', 2);
      h += K.f(lim(v.n * 3 - g), q + K.t(106.5 + 52 * g, 104, '4', 's ta'));
    }
    h += K.f(v.n, K.t(262, 80, '= 12', 'b ta', 'start'));
    let r = '';
    for (let c = 0; c < Math.round(36 * v.m); c++) r += K.r(40 + 12 * (c % 6), 118 + 12 * Math.floor(c / 6), 11, 11, 'fg', 2);
    h += r + K.f(v.m, K.t(220, 144, '(3 · (−2))²', 'tg') + K.t(220, 172, '= (−6)² = 36', 'b tg'));
    return h + K.f(v.e, K.t(170, 214, 'sin paréntesis: 3 · −2² = −12', 'tf') + K.t(170, 236, 'es el error típico', 's tf'));
  };
  // Cien boletas y 2 600 mil: se suponen todas generales y cada VIP completa 30 más.
  const concierto = (v, K) => {
    const vip = Math.round(v.n), plata = Math.round(2000 * v.d + 30 * v.n), mil = x => (x >= 1000 ? `${Math.floor(x / 1000)} ${String(x % 1000).padStart(3, '0')}` : x);
    let g = '';
    for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) g += K.r(50 + 12 * i, 28 + 12 * j, 10, 10, j === 4 && i < vip ? 'fg' : v.d > 0.5 ? 'fa' : 'fc', 2);
    let h = K.f(v.a, K.t(170, 18, '100 boletas · 2 600 mil')) + K.f(v.b, g + K.t(90, 110, 'g + v = 100', 'ta')) + K.f(v.c, K.t(250, 110, '20g + 50v = 2 600', 'tg'));
    h += K.f(v.a, VV.barra(30, 142, 280, 14, plata / 2600, 'fg', `dinero: ${mil(plata)} mil`, 'meta: 2 600'));
    h += v.d > 0.02 ? (vip >= 20 ? K.t(170, 180, '20 VIP y 80 generales ✓', 'to') : K.t(170, 180, `faltan ${mil(2600 - plata)} mil`, 'tf')) : K.f(v.c, K.t(170, 180, 'general: 20 mil · VIP: 50 mil', 's tm'));
    return h + K.f(v.e, K.pl([[44, 95], [136, 95], [136, 117], [44, 117], [44, 95]], 'la') + K.pl([[182, 95], [318, 95], [318, 117], [182, 117], [182, 95]], 'lg') +
      K.t(159, 112, '≠', 'b tf') + VV.chip(170, 214, 'una cuenta boletas, la otra pesos', 'ff'));
  };
  // Meta de 150 mil con ventas de 12 mil: 12.5 no existe, 12 no alcanza, 13 sí.
  const ventas = (v, K) => {
    let h = K.f(v.a, K.t(30, 26, `${Math.round(v.n * 10) / 10} ventas → ${Math.round(12 * v.n)} mil`, 'b', 'start') + K.l(30, 112, 318, 112, 'lm') +
      K.l(300, 60, 300, 120, 'lf gr') + K.t(300, 52, 'meta 150', 's tf'));
    for (let i = 0; i < 13; i++) {
      const f = lim(v.n - i);
      if (f > 0.02) h += K.r(30 + 21.6 * i, 76, 21.6 * f - 1, 32, f < 0.99 ? 'ff d' : i === 12 ? 'fo' : 'fa', 3) + (f > 0.99 && i < 12 ? K.t(40.3 + 21.6 * i, 97, '12', 's') : '');
    }
    h += K.f(v.g, K.r(289.2, 76, 10.8, 32, 'ff d', 1));
    return h + K.t(170, 144, v.q, v.q.includes('✓') ? 'to' : 'ta') + K.t(170, 174, v.w, 'tf');
  };

  xpAmplia('icf-ma-ecuaciones-1', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: la letra y despejar',
        xpMira('dibujo', 'Antes de plantear: una **letra** es una caja cerrada que guarda un número que todavía no sabemos.', { dib: caja, v: { n: 0, r: 0, k: 0, t: '' }, alto: 160 }, [
          ['En «De la situación a la ecuación» viste que una letra representa lo que no se sabe.', {}],
          ['Aquí la letra es una caja cerrada: adentro hay dulces que no vemos.', { t: 'x = ¿cuántos hay?' }],
          ['La caja y tres dulces sueltos pesan como once dulces.', { n: 3, r: 11, t: 'x + 3 = 11' }],
          ['Despejar es dejar sola la caja: se quitan tres dulces de cada lado.', { n: 0, r: 8, t: 'x = 11 − 3' }],
          ['En la caja hay ocho. Se comprueba: ocho más tres da once.', { k: 8, t: 'x = 8' }, '$8 + 3 = 11$'],
        ], 'Despejar es dejar la letra sola haciendo lo mismo en los dos lados.'),
        xpHaz('fichas', 'Una caja y 5 dulces pesan como 12 dulces. Pon lo que se quita de cada lado y lo que hay en la caja.', { slots: fila('se quita', 'en la caja'), fichas: ['5', '7', '12', '17', '6'], meta: ['5', '7'], alto: 96, pista: 'Para dejar la caja sola, quita lo que la acompaña, en los dos lados.' }, '$x + 5 = 12$, así que $x = 7$.')],
    ],
    despues: [
      ['Más difícil: una vez o por persona',
        xpMira('dibujo', 'El dato que más despista: lo que se paga **una vez** y lo que se paga **por persona**.', { dib: paseo, v: { a: 0, b: 0, e: 0, k: 0, n: 0, g: 0, w: 0 }, alto: 232 }, [
          ['Un paseo cobra un bus de 120 mil para todos y 45 mil por persona.', { a: 1, k: 1 }],
          ['El bus se paga una sola vez: va suelto.', { b: 1 }],
          ['Lo de cada persona se repite: va con la letra.', { e: 1, k: 4 }, '$45x + 120 = 525$'],
          ['Pagaron 525 mil: se quita el bus y se reparte. Fueron nueve.', { k: 9, n: 9, g: 1 }, '$405 \\div 45 = 9$'],
          ['Error típico: repartir 525 entre 45 sin quitar el bus.', { w: 1 }, '$525 \\div 45 \\approx 11.7$'],
        ], 'Lo que se repite va con la letra; lo que se paga una vez va suelto.'),
        xpHaz('fichas', 'Una cancha cobra 60 mil de alquiler y 8 mil por jugador. Pagaron 172 mil. Pon lo que pagaron los jugadores y cuántos eran.', { slots: fila('jugadores', 'cuántos'), fichas: ['112', '14', '21', '172', '8'], meta: ['112', '14'], alto: 96, pista: 'Primero quita lo que se paga una sola vez.' }, '$172 - 60 = 112$ y $112 \\div 8 = 14$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Lina pagó 30 mil por **un** estuche de 6 mil y varios cuadernos de 4 mil. ¿Qué ecuación da los cuadernos c?', { letras: ['A', 'B', 'C', 'D'], paras: [['4c + 6 = 30'], ['6c + 4 = 30'], ['10c = 30'], ['4c = 30 + 6']] }, [
        ['Antes de mirar opciones: qué se repite y qué se paga una vez.', {}],
        ['Esta pone el precio del estuche con la c: cambia los papeles.', { luz: [1], nota: { 1: 'papeles cambiados' } }],
        ['Esta cobra el estuche con cada cuaderno: confunde total y unidad.', { luz: [2], nota: { 2: 'estuche repetido' } }],
        ['Esta suma el estuche al total en vez de quitarlo.', { luz: [3], nota: { 3: 'signo al revés' } }],
        ['Cuatro por cada cuaderno y un estuche suelto: esta sí.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba: con seis cuadernos, 24 más 6 da 30.', { luz: [0] }, '$4 \\cdot 6 + 6 = 30$'],
      ], 'Busca la ecuación que respeta qué se repite y qué va una vez, y compruébala.'),
      xpHaz('hoja', 'Un taller cobra 15 mil por revisar la moto y 9 mil por cada repuesto. La cuenta fue de 51 mil. Subraya la ecuación de los repuestos r.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['15r + 9 = 51'], ['9r = 51 + 15'], ['9r + 15 = 51'], ['24r = 51']], pista: 'La revisión se cobra una sola vez; ¿cuál número va con la r?' }, '$9r + 15 = 51$: fueron cuatro repuestos.')],
    cierre: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto, y siempre comprobar.',
  });

  xpAmplia('icf-ma-ecuaciones-2', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: piezas, potencias y coeficientes',
        xpMira('dibujo', 'Una **expresión** es una cuenta con letras. Se puede armar con piezas, como un rompecabezas.', { dib: piezas, v: { a: 0, b: 0, c: 0, t: '' }, alto: 130 }, [
          ['En la lección anterior viste que la letra guarda un número que no sabemos.', {}],
          ['Una barra de largo x y ancho 1 vale x.', { b: 1, t: 'x' }],
          ['Un cuadrado de lado x vale x por x: se escribe x².', { a: 1, b: 0, t: 'x² = x · x' }],
          ['Cada cuadradito suelto vale uno: son los números.', { b: 1, c: 3, t: 'x² + x + 3' }],
          ['El número delante de la letra cuenta piezas iguales: es el coeficiente.', { b: 4, t: 'x² + 4x + 3' }],
        ], 'x² es x por x; el coeficiente cuenta cuántas piezas iguales hay.'),
        xpHaz('fichas', 'Hay 2 cuadrados grandes, 5 barras y 1 cuadradito. Pon el coeficiente de x² y el de x.', { slots: fila('de x²', 'de x'), fichas: ['2', '5', '1', '7', '10'], meta: ['2', '5'], alto: 96, pista: 'El coeficiente cuenta las piezas de una misma clase.' }, 'Se escribe $2x^2 + 5x + 1$.')],
    ],
    despues: [
      ['Más difícil: reemplazar con negativos',
        xpMira('dibujo', 'Al **reemplazar** un negativo, el paréntesis decide el resultado. Mira $3x^2$ con $x = -2$.', { dib: reemplaza, v: { a: 0, p: 0, n: 0, m: 0, e: 0 }, alto: 244 }, [
          ['Reemplazar es poner el número donde está la letra, entre paréntesis.', { a: 1 }],
          ['El paréntesis protege el signo: menos dos al cuadrado.', { p: 1 }],
          ['Primero la potencia y después el producto: da doce.', { n: 1 }, '$(-2)^2 = 4$'],
          ['Si el tres también está adentro del paréntesis, todo se eleva: treinta y seis.', { m: 1 }],
          ['Sin paréntesis saldría menos doce: es el error típico.', { e: 1 }],
        ], 'Reemplaza con paréntesis y haz primero la potencia.'),
        xpHaz('fichas', 'Con $x = -3$, pon el valor de $2x^2$ y el de $5 - x$.', { slots: fila('2x²', '5 − x'), fichas: ['18', '8', '−18', '2', '36'], meta: ['18', '8'], alto: 96, pista: 'Pon −3 entre paréntesis; menos por menos da más.' }, '$2 \\cdot 9 = 18$ y $5 - (-3) = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un rectángulo mide x de ancho; el largo es el doble del ancho más 4. ¿Qué expresión da su **perímetro**?', { letras: ['A', 'B', 'C', 'D'], paras: [['6x + 8'], ['3x + 4'], ['2x² + 4x'], ['4x + 8']] }, [
        ['Primero se escribe el largo con la letra: dos x más cuatro.', {}, '$2x + 4$'],
        ['Esta suma un ancho y un largo: es medio perímetro.', { luz: [1], nota: { 1: 'medio borde' } }],
        ['Esta multiplica ancho por largo: es el área, no el borde.', { luz: [2], nota: { 2: 'es el área' } }],
        ['Esta cuenta solo los dos largos y olvida los anchos.', { luz: [3], nota: { 3: 'faltan anchos' } }],
        ['Dos anchos y dos largos dan seis x más ocho: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$2x + 2(2x + 4)$'],
        ['Prueba con x = 1: lados 1 y 6, borde 14.', { luz: [0] }, '$6 + 8 = 14$'],
      ], 'Escribe cada parte con la letra y prueba con un número pequeño.'),
      xpHaz('hoja', 'Una huerta mide x de ancho y su largo es el triple del ancho menos 2. Subraya la expresión de su **área**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['8x − 4'], ['3x² − 2x'], ['4x − 2'], ['3x − 2x²']], pista: 'El área multiplica ancho por largo; el perímetro los suma.' }, '$x(3x - 2) = 3x^2 - 2x$.')],
    cierre: 'Las piezas iguales se cuentan, el paréntesis cuida el signo y cada expresión dice qué mide.',
  });

  xpAmplia('icf-ma-ecuaciones-3', {
    conecta: 'icf-ma-lineal-3',
    desde: [
      ['Desde cero: dos pistas a la vez',
        xpMira('dibujo', 'Un **sistema** son dos pistas que deben cumplirse al mismo tiempo. Cada pista es una recta.', { dib: cruce, v: { a: 0, b: 0, p: 0, t: '' }, alto: 190 }, [
          ['En «Comparar planes» viste que dos rectas se cruzan donde los planes cuestan igual.', {}],
          ['Pista uno: dos números suman diez. Hay muchas parejas.', { a: 1 }],
          ['Pista dos: el primero tiene cuatro más. También hay muchas.', { b: 1 }],
          ['Solo una pareja cumple las dos: donde se cruzan.', { p: 1, t: '(7, 3)' }],
          ['Siete más tres da diez y siete menos tres da cuatro.', {}, '$7 + 3 = 10, \\; 7 - 3 = 4$'],
        ], 'La solución de un sistema cumple todas las pistas a la vez.'),
        xpHaz('fichas', 'Dos números suman 12 y el primero es el doble del segundo. Pon la pareja que cumple las dos pistas.', { slots: fila('primero', 'segundo'), fichas: ['8', '4', '6', '10', '2'], meta: ['8', '4'], alto: 96, pista: 'Prueba parejas que sumen 12 y mira en cuál uno es el doble del otro.' }, '$8 + 4 = 12$ y 8 es el doble de 4.')],
    ],
    despues: [
      ['Más difícil: cuántas y cuánto dinero',
        xpMira('dibujo', 'En un concierto se vendieron 100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas de cada una?', { dib: concierto, v: { a: 0, b: 0, c: 0, d: 0, n: 0, e: 0 }, alto: 236 }, [
          ['El examen da dos totales: cuántas cosas y cuánto dinero.', { a: 1 }],
          ['Las boletas, sin importar el precio, suman cien.', { b: 1 }],
          ['El dinero usa el precio de cada clase.', { c: 1 }],
          ['Si todas fueran generales serían dos mil: faltan seiscientos.', { d: 1 }, '$2\\,600 - 2\\,000 = 600$'],
          ['Cada VIP suma treinta más: veinte VIP y ochenta generales.', { n: 20 }, '$20 \\cdot 50 + 80 \\cdot 20 = 2\\,600$'],
          ['Trampa: mezclar boletas con pesos en la misma ecuación.', { e: 1 }],
        ], 'Una ecuación cuenta las cosas y la otra cuenta el dinero.'),
        xpHaz('fichas', 'Una papelería vendió 40 cuadernos, unos de 8 mil y otros de 4 mil, por 248 mil. Pon cuántos de cada precio vendió.', { slots: fila('de 8 mil', 'de 4 mil'), fichas: ['22', '18', '20', '31', '9'], meta: ['22', '18'], alto: 96, pista: 'Supón que todos son de 4 mil y mira cuánto falta; cada uno de 8 suma 4 más.' }, '$40 \\cdot 4 = 160$; faltan 88 y $88 \\div 4 = 22$ de 8 mil.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. Con a el precio de la arepa y g el de la gaseosa, ¿qué sistema sirve?', { letras: ['A', 'B', 'C', 'D'], paras: [['2a + 3g = 13 y a + 2g = 8'], ['2a + 3a = 13 y g + 2g = 8'], ['5(a + g) = 13 y 3(a + g) = 8'], ['2a + 3g = 8 y a + 2g = 13']] }, [
        ['Cada compra da una ecuación: cantidad por precio, igual a su total.', {}],
        ['Esta cruza los totales: cada compra quedó con el de la otra.', { luz: [3], nota: { 3: 'totales cruzados' } }],
        ['Esta junta arepas con arepas y gaseosas con gaseosas: mezcla.', { luz: [1], nota: { 1: 'mezcla' } }],
        ['Esta suma las cantidades como si todo costara lo mismo.', { luz: [2], nota: { 2: 'un solo precio' } }],
        ['Esta respeta cada compra con su total: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba con a = 2 y g = 3: dan 13 y 8.', { luz: [0] }, '$4 + 9 = 13, \\; 2 + 6 = 8$'],
      ], 'Una ecuación por compra, cada una con su propio total.'),
      xpHaz('hoja', 'Se compraron 9 cosas entre manillas (m) de 2 mil y llaveros (l) de 1 mil, por 14 mil. Subraya el sistema que sirve.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['m + l = 14 y 2m + l = 9'], ['m + l = 9 y 2m + l = 14'], ['m + 2l = 14 y m + l = 9'], ['3(m + l) = 14 y m + l = 9']], pista: 'Una ecuación cuenta las cosas y la otra el dinero, cada una con su precio.' }, 'Con 5 manillas y 4 llaveros: $10 + 4 = 14$.')],
    cierre: 'Dos pistas a la vez: una ecuación por cada total y la pareja que cumple las dos.',
  });

  xpAmplia('icf-ma-ecuaciones-4', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: mayor y menor',
        xpMira('dibujo', 'Una **desigualdad** no iguala: compara. Dice cuál número es mayor, y eso se ve en la recta.', { dib: recta, v: { a: 3, b: 5, s: '' }, alto: 112 }, [
          ['En «Plantear ecuaciones» un solo valor equilibraba la balanza.', {}],
          ['En la recta, el número mayor siempre queda a la derecha.', { s: 'el 5 está a la derecha del 3' }],
          ['Tres es menor que cinco: el pico del signo apunta al menor.', { s: '3 < 5' }],
          ['Con negativos, menos cinco queda a la izquierda de menos tres.', { a: -5, b: -3, s: '−5 < −3' }],
          ['Por eso menos cinco es menor, aunque el cinco parezca grande.', {}],
        ], 'El mayor queda a la derecha; el pico del signo apunta al menor.'),
        xpHaz('fichas', 'Pon el signo que va entre cada pareja de números.', { slots: fila('−2 ? 1', '0.5 ? 0.25', '−7 ? −9'), fichas: ['<', '>', '>', '='], meta: ['<', '>', '>'], alto: 96, pista: 'Imagina la recta: el que queda más a la derecha es el mayor.' }, '$-2 < 1$, $0.5 > 0.25$ y $-7 > -9$.')],
    ],
    despues: [
      ['Más difícil: redondear hacia arriba',
        xpMira('dibujo', 'Con «como máximo» se redondea hacia abajo. Con «**al menos**», hacia **arriba**.', { dib: ventas, v: { a: 0, n: 0, g: 0, q: '', w: '' }, alto: 190 }, [
          ['Un vendedor gana 12 mil por venta y quiere al menos 150 mil.', { a: 1 }, '$12v \\ge 150$'],
          ['Se divide: da doce y medio.', { n: 12.5, q: '150 ÷ 12 = 12.5' }, '$150 \\div 12 = 12.5$'],
          ['Doce ventas dan 144 mil: no alcanzan.', { n: 12, g: 1, q: 'faltan 6 mil' }, '$12 \\cdot 12 = 144$'],
          ['Necesita trece ventas como mínimo.', { n: 13, g: 0, q: 'pasa de la meta ✓' }, '$12 \\cdot 13 = 156$'],
          ['Redondear a doce es la trampa más común.', { w: '12 no sirve: redondea hacia arriba' }],
        ], '«Al menos» redondea hacia arriba: con menos no alcanza.'),
        xpHaz('fichas', 'Un bus lleva 45 personas. Van 200 al paseo. Pon el resultado de la división y los buses que hacen falta como mínimo.', { slots: fila('división', 'buses'), fichas: ['4.44', '5', '4', '45', '6'], meta: ['4.44', '5'], alto: 96, pista: 'Con cuatro buses, ¿caben todos?' }, '$200 \\div 45 \\approx 4.44$: con 4 quedan 20 por fuera, hacen falta 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para subir a un juego hay que medir **al menos** 120 cm y **menos de** 190 cm. ¿Qué intervalo muestra quién puede subir?', { letras: ['A', 'B', 'C', 'D'], paras: [['120 ≤ h < 190'], ['120 < h ≤ 190'], ['120 ≤ h ≤ 190'], ['h < 120 o h ≥ 190']] }, [
        ['Se traduce cada frase a un signo, borde por borde.', {}],
        ['«Al menos 120» deja entrar al 120. «Menos de 190» no deja entrar al 190.', {}],
        ['Esta cambia los dos bordes: deja fuera a quien mide 120 justos.', { luz: [1], nota: { 1: 'bordes cambiados' } }],
        ['Esta deja subir a quien mide 190 justos.', { luz: [2], nota: { 2: 'sobra el 190' } }],
        ['Esta muestra a los que no pueden subir.', { luz: [3], nota: { 3: 'lo contrario' } }],
        ['Esta respeta los dos bordes: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Decide cada borde por separado: ¿entra o no entra?'),
      xpHaz('hoja', 'Una tarifa es para quienes tienen **más de** 12 años y **como máximo** 17. Subraya el intervalo de la edad e.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['12 ≤ e ≤ 17'], ['12 < e ≤ 17'], ['12 < e < 17'], ['e > 17']], pista: 'Lee cada borde aparte: ¿entra el 12? ¿entra el 17?' }, 'El 12 no entra y el 17 sí.')],
    cierre: 'El mayor va a la derecha, un negativo voltea el signo y cada palabra decide si el borde entra.',
  });
}
;
//#archivo js/explora-icf-ma-8.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos conjuntos, uno dentro del otro; p es un punto que se mueve.
  const dentro = (v, K) => K.c(170, 96, 76, 'fa') + K.c(150, 104, 36, 'fg') + K.t(150, 108, v.a, 's') + K.t(206, 50, v.b, 's') + K.f(v.f, K.c(v.x, v.y, 7, 'fF')) + K.t(170, 194, v.t || '', 'ta');
  // Rectángulo de base b y altura h.
  const rec = (v, K) => K.r(170 - v.b * 8, 150 - v.h * 14, v.b * 16, v.h * 14, 'fa', 0) + K.t(170, 168, Math.round(v.b), 's tm') + K.t(162 - v.b * 8, 154 - v.h * 7, Math.round(v.h), 's tm', 'end') + K.t(170, 24, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Dos conjuntos: los de 10 dentro de los pares (y, después, los cuadrados dentro de los de lados iguales).
  const bastaFalta = (v, K) => {
    const rombo = v.d > 0.5;
    let h = K.c(170, 112, 96, 'fa') + K.c(140, 128, 44, 'fg') + K.t(170, 42, rombo ? '4 lados iguales' : 'pares', 'ta') + K.t(140, 112, rombo ? 'cuadrados' : 'de 10', 's tg');
    h += K.f(v.a, (rombo ? K.r(130, 132, 20, 20, 'fG', 1) : K.c(130, 142, 6, 'fG') + K.t(130, 164, '20', 's')) + VV.flecha(62, 188, 108, 160, 'la gr', { fluye: true }) + VV.chip(36, 197, 'basta', 'fa'));
    h += K.f(v.b, (rombo ? K.p([[308, 42], [299, 57], [317, 57]], 'fk') : K.c(308, 50, 6, 'fk') + K.t(308, 72, '7', 's')) + K.t(308, 32, '✗', 'b tf') + VV.chip(290, 197, 'hace falta', 'fc'));
    h += K.f(v.c, rombo ? K.p([[216, 82], [227, 96], [216, 110], [205, 96]], 'fF') : K.c(216, 96, 6, 'fF') + K.t(229, 101, '6', 's tf', 'start'));
    return h + K.f(v.e, K.arc(216, 96, 20, 0, 360, 'lf d') + K.t(212, 68, 'contraejemplo', 's tf'));
  };
  // El 12 % de 500 en una cuadrícula de 100: cada casilla vale 5.
  const dosCaminos = (v, K) => {
    let g = K.t(90, 22, '500 en 100 casillas', 's tm');
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) g += K.r(20 + 14 * i, 36 + 14 * j, 13, 13, i === 0 && j < Math.round(v.n) ? 'fa' : i === 1 && j < Math.round(v.m) ? 'fg' : 'fc', 2);
    let h = K.f(v.g, g) + K.f(lim(v.n / 10), K.t(252, 60, '10 % = 50', 'b ta')) + K.f(lim(v.m / 2), K.t(252, 92, '2 % = 10', 'b tg'));
    h += K.f(v.s, K.pl([[19, 35], [48, 35], [48, 64], [34, 64], [34, 176], [19, 176], [19, 35]], 'la gr') + K.t(252, 128, '50 + 10 = 60', 'b to'));
    return h + K.f(v.o, VV.flecha(252, 150, 252, 136, 'lf', { fluye: true }) + K.t(252, 170, '500 · 0.12 = 60', 'b tf') + K.t(252, 194, 'dos caminos, mismo 60', 's'));
  };
  // Un «todos» que cae con el 9: los primos solo forman una fila; el 9 se arma en cuadrado.
  const nueve = (v, K) => {
    let h = K.f(v.a, K.r(46, 10, 248, 30, 'fc', 8) + K.t(170, 30, '«todos los impares son primos»')) + K.f(v.x, K.l(60, 25, 280, 25, 'lf'));
    h += K.f(v.a, K.t(30, 71, '3', 'b ta') + K.t(30, 101, '5', 'b ta') + K.t(30, v.s > 0.5 ? 145 : 135, '9', 'b ta'));
    const fila2 = (n, y) => Array.from({ length: n }, (_, i) => `<g class="xv-flota" style="--xd:${-i * 0.25}s">` + K.c(60 + 16 * i, y, 5.5, 'fa') + '</g>').join('') + K.t(300, y + 6, '✓', 'b to');
    h += K.f(v.b, fila2(3, 66)) + K.f(v.c, fila2(5, 96));
    let q = '';
    for (let i = 0; i < 9; i++) q += K.c(60 + 16 * i + (16 * (i % 3) - 16 * i) * v.s, 130 + (16 * Math.floor(i / 3) - 6) * v.s, 5.5, v.s > 0.5 ? 'ff' : 'fa');
    h += K.f(lim(v.s * 4), q) + K.f(lim(2 * v.s - 1), K.t(120, 145, '3 · 3', 'b tf', 'start') + K.t(300, 146, '✗', 'b tf'));
    return h + K.f(v.x, K.t(170, 192, 'falsa: bastó el 9', 'b tf'));
  };
  // El número pasa por dos pruebas: la condición (arriba) y la conclusión sobre su cuadrado (abajo).
  const dosPruebas = (v, K) => {
    const X = x => 40 + 65 * x, S = s => 40 + 26 * s, x = v.x, s = x * x, izq = S(s) < X(x);
    let h = K.f(v.z, K.r(170, 62, 142, 16, 'fa', 3) + K.r(170, 142, 142, 16, 'fg', 3) + K.t(170, 34, 'número: mayor que 2', 'ta') + K.t(170, 192, 'cuadrado: mayor que 5', 'tg'));
    h += K.l(30, 70, 316, 70, 'lm') + K.l(30, 150, 316, 150, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 96, i, 's tm');
    for (const i of [0, 5, 10]) h += K.l(S(i), 145, S(i), 155, 'lm') + K.t(S(i), 172, i, 's tm');
    h += K.f(v.e, K.r(170, 62, 15.3, 16, 'fF', 2)) + K.f(v.p, VV.flecha(X(x), 104, S(s), 139, 'la', { fluye: true }) + VV.punto(X(x), 70, 'fA', 6) + VV.punto(S(s), 150, 'fG', 6) +
      K.t(X(x), 56, Math.round(x * 10) / 10, 'b ta') + K.t(S(s) + (izq ? -11 : 11), 136, Math.round(s * 100) / 100, 'b tg', izq ? 'end' : 'start'));
    const dice = v.q.includes('contra') && !(x > 2) ? '' : v.q;   // aún no pasa de 2
    return h + K.t(170, 218, dice, v.q.includes('contra') ? 'b tf' : '') + K.f(v.e, K.t(170, 240, 'mira decimales, cero y negativos', 's tf'));
  };
  // Pares dibujados por parejas: con letras se juntan en 2(a + b); abajo, grupos de 3 y de 4.
  const siempre = (v, K) => {
    let h = '';
    const par = (x, tono) => K.c(x, 38, 6, tono) + K.c(x, 54, 6, tono);
    h += K.f(v.n, K.t(112, 20, '4 + 6 = 10') + par(60, 'fa') + par(76, 'fa') + [134, 150, 166].map(x => par(x - 40 * v.j, 'fg')).join(''));
    h += K.f(v.l, v.j < 0.5 ? K.t(68, 80, '2a', 'b ta') + K.t(150 - 40 * v.j, 80, '2b', 'b tg') : K.t(93, 80, '2(a + b)', 'b'));
    h += K.f(v.j, VV.chip(252, 46, 'siempre par', 'fo')) + K.l(16, 92, 324, 92, 'ls');
    let tres = K.t(42, 126, '5 · 3', 'b');
    for (let c = 0; c < 5; c++) tres += K.r(76 + 20 * c - 8, 100, 16, 47, 'fn d', 8) + [0, 1, 2].map(r => K.c(76 + 20 * c, 108 + 15.5 * r, 5, 'fa')).join('');
    h += K.f(v.t, tres + VV.chip(250, 123, 'siempre de 3', 'fo'));
    const cuatro = (y, n, rot) => {
      let s = K.t(80, y + 5, rot, '', 'end');
      for (let i = 0; i < n; i++) s += K.c(100 + 14 * i + 10 * Math.floor(i / 4), y, 5.5, i >= 8 ? 'fF' : 'fg');
      return s + K.r(92, y - 10, 58, 20, 'fn d', 10) + K.r(158, y - 10, 58, 20, 'fn d', 10);
    };
    return h + K.f(v.w, K.t(170, 161, 'impar + 3: ¿múltiplo de 4?', 's tf') + cuatro(180, 8, '5 + 3') + K.t(296, 186, '✓', 'b to') + cuatro(208, 10, '7 + 3') + K.t(296, 214, '✗', 'b tf') + VV.chip(170, 235, 'a veces', 'ff'));
  };
  // La información alcanza o no: litros de un tanque de 6 cubos; el color y el precio no cambian nada.
  const tanque = (v, K) => {
    const rojo = v.r > 0.5, caro = v.p > 0.5;
    let h = K.caja([140, 180], 40, 3, 2, 1, rojo ? 'ff' : 'fo') + K.f(v.q, K.t(170, 20, '¿cuántos litros le caben?', 'b ta'));
    h += VV.chip(282, 50, rojo ? 'color: rojo' : 'color: verde', 'fc') + VV.chip(72, 50, caro ? 'costó 1.8 millones' : 'costó 900 mil', 'fc');
    h += K.f(v.r, K.l(232, 50, 332, 50, 'lf')) + K.f(v.p, K.l(14, 50, 130, 50, 'lf'));
    h += K.f(v.m, K.t(200, 180, '3 m', 's ta', 'start') + K.t(94, 183, '2 m', 's ta', 'end') + K.t(252, 117, '1 m', 's ta', 'start') + K.t(170, 212, '6 cubos de 1 m³ = 6 000 L', 'ta'));
    return h + K.f(v.e, K.pl([[71, 148], [140, 180], [244, 132], [244, 92]], 'la gr') + VV.punto(244, 132, 'fA', 4));
  };
  // Cada dato deja candidatos; juntos queda uno solo.
  const candidatos = (v, K) => {
    const X = i => 38 + 18 * i;
    const fila2 = (y, rot, sirve, tono, on, nota, cls) => {
      let s = K.t(38, y - 8, rot, 's tm', 'start') + K.t(306, y - 8, nota, `s ${cls}`, 'end');
      for (let i = 0; i < 15; i++) s += K.r(X(i), y, 16, 20, sirve(i + 1) ? tono : 'fc', 3) + K.t(X(i) + 8, y + 14, i + 1, 's');
      return K.f(on, s);
    };
    const nota = 'no alcanza';   // cada dato, por separado
    let h = K.t(170, 20, '¿cuánto vale n?', 'b');
    h += fila2(52, 'dato 1: n menor que 8', n => n < 8, 'fa', v.a, nota, 'tf') + fila2(104, 'dato 2: n múltiplo de 5', n => n % 5 === 0, 'fg', v.b, nota, 'tf');
    h += fila2(152, 'los dos a la vez', n => n === 5, 'fo', v.c, '', 'to');
    for (const y of [52, 104, 152]) h += K.f(v.c, K.pl([[X(4) - 2, y - 2], [X(4) + 18, y - 2], [X(4) + 18, y + 22], [X(4) - 2, y + 22], [X(4) - 2, y - 2]], 'lo gr'));
    h += K.f(v.e, K.l(16, 82, 324, 82, 'lf d'));
    return h + (v.e > 0.5 ? K.t(170, 194, 'el 2 se prueba sin mirar el 1', 'tf') : K.f(v.d, K.t(170, 194, 'juntos alcanzan: n = 5 ✓', 'to')));
  };

  xpLec('icf-ma-argumenta-1', [
    ['Si… entonces',
      xpMira('dibujo', 'Empecemos por la idea: «si es de 6, es par» pone un conjunto **dentro** de otro.', { dib: dentro, v: { a: 'de 6', b: 'pares', f: 0, x: 150, y: 120, t: '' }, alto: 202 }, [
        ['Todos los múltiplos de 6 están entre los pares.', {}],
        ['El 18 está adentro: es de 6 y es par.', { f: 1, t: '18' }],
        ['El 8 es par y no es de 6: la frase no va al revés.', { x: 214, y: 110, t: '8' }],
        ['El 7 no es par: tampoco puede ser de 6.', { x: 290, y: 60, t: '7' }],
        ['Si no es par, no es de 6: eso sí vale.', {}],
      ], 'Vale de ida; y de vuelta solo si se niegan las dos.'),
      xpHaz('hoja', '«Si llueve, el piso se moja». El piso está seco. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Llovió.'], ['No llovió.'], ['No se sabe.']], pista: 'Si hubiera llovido, ¿cómo estaría el piso?' }, 'Al negar lo segundo se niega lo primero.')],
    ['Basta o hace falta',
      xpMira('dibujo', 'Segunda idea: una condición puede **bastar** o solo **hacer falta**.', { dib: bastaFalta, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
        ['Todo el que es de 10 es par: basta.', { a: 1 }],
        ['Sin ser par no se puede ser de 10.', { b: 1 }],
        ['Pero el 6 es par y no es de 10: solo hace falta.', { c: 1 }],
        ['El rombo tiene 4 lados iguales y no es cuadrado.', { d: 1 }],
        ['Busca un caso que cumpla lo primero y falle lo segundo.', { e: 1 }],
      ], 'Basta: con eso alcanza. Hace falta: sin eso no se puede.'),
      xpHaz('hoja', 'Pon al margen qué es, para que un triángulo sea **equilátero**.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['basta', 'hace falta'], meta: [1, 0], paras: [['Tener dos ángulos iguales'], ['Tener tres ángulos de 60°']], pista: 'Alguna no va ahí: ¿un isósceles siempre es equilátero?' }, 'Dos iguales no alcanzan; tres de 60°, sí.')],
    ['Paso a paso',
      xpMira('dibujo', 'Tercera idea: un procedimiento vale si **cada paso** se justifica.', { dib: dosCaminos, v: { g: 0, n: 0, m: 0, s: 0, o: 0 }, alto: 206 }, [
        ['Se quiere el 12 % de 500.', { g: 1 }],
        ['El 10 % es la décima parte: cincuenta.', { n: 10 }, '$500 \\div 10 = 50$'],
        ['El 2 % son dos veces el 1 %: diez.', { m: 2 }, '$2 \\cdot 5 = 10$'],
        ['Al juntarlos se obtiene sesenta.', { s: 1 }, '$50 + 10 = 60$'],
        ['Otro camino también vale: 500 por 0.12.', { o: 1 }, '$500 \\cdot 0.12 = 60$'],
      ], 'Dos caminos distintos valen si cada paso es cierto.'),
      xpHaz('hoja', 'Para hallar el 15 % de 80, subraya el procedimiento **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['80 por 0.15'], ['10 % más la mitad de ese 10 %'], ['80 entre 15']], pista: 'Calcula los tres: dos dan lo mismo.' }, 'Los dos primeros dan 12; el otro, 5.33.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Si un número es de 9, es de 3». Luis dice: «21 es de 3; entonces es de 9». Subraya el error.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['21 no es de 3.'], ['Usó la frase al revés.'], ['La frase es falsa.']], pista: 'Mira en qué dirección la usó.' }, 'Ser de 3 no basta para ser de 9.')],
  ], 'Dirección, condición y cada paso con su razón.');

  xpLec('icf-ma-argumenta-2', [
    ['Uno basta',
      xpMira('dibujo', 'Empecemos por la idea: un «todos» cae con **un solo** caso.', { dib: nueve, v: { a: 0, b: 0, c: 0, s: 0, x: 0 }, alto: 206 }, [
        ['La frase habla de todos los impares.', { a: 1 }],
        ['El tres la cumple.', { b: 1 }],
        ['El cinco también la cumple.', { c: 1 }],
        ['El nueve es 3 por 3: no es primo.', { s: 1 }],
        ['Con uno solo, la frase ya es falsa.', { x: 1 }],
      ], 'Mil a favor no la prueban; uno en contra la tumba.'),
      xpHaz('hoja', '«Todo múltiplo de 4 es múltiplo de 8». Subraya el que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['16'], ['20'], ['10']], pista: 'Debe ser de 4 y no ser de 8.' }, '20 es de 4 y no de 8; 10 ni siquiera es de 4.')],
    ['Cumplir y fallar',
      xpMira('dibujo', 'Segunda idea: el contraejemplo **cumple** la condición y **falla** la conclusión.', { dib: dosPruebas, v: { z: 0, p: 0, x: 3, e: 0, q: '' }, alto: 248 }, [
        ['Condición: mayor que 2. Conclusión: cuadrado mayor que 5.', { z: 1 }],
        ['El tres cumple las dos: no la tumba.', { p: 1, q: 'cumple las dos: no la tumba' }],
        ['El uno no cumple la condición: no cuenta.', { x: 1, q: 'no cumple la condición: no cuenta' }],
        ['El 2.1 cumple la condición y falla la conclusión.', { x: 2.1, q: '¡contraejemplo!' }],
        ['Los decimales, el cero y los negativos suelen tumbar.', { e: 1 }],
      ], 'Cumple la primera parte y falla la segunda.'),
      xpHaz('hoja', '«Si sumo dos números, el resultado es mayor que el primero». Subraya la pareja que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['2 y 9'], ['10 y 1'], ['4 y 0']], pista: 'Busca una suma que no pase del primero.' }, '$4 + 0 = 4$, que no es mayor que 4.')],
    ['Siempre o a veces',
      xpMira('dibujo', 'Tercera idea: para decir **siempre** hace falta una razón general.', { dib: siempre, v: { n: 0, l: 0, j: 0, t: 0, w: 0 }, alto: 250 }, [
        ['Probar con dos pares no basta.', { n: 1 }],
        ['Se escriben con letras: valen por todos.', { l: 1 }],
        ['Es dos veces algo: siempre es par.', { j: 1 }],
        ['Multiplicar por 3 siempre da de 3.', { t: 1 }],
        ['Cinco más tres es ocho; siete más tres es diez, que no es múltiplo de 4.', { w: 1 }],
      ], 'Razón general: siempre. Un caso que falla: a veces.'),
      xpHaz('hoja', 'Pon al margen si ocurre siempre o a veces, con n entero.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['a veces', 'siempre'], meta: [1, 0], paras: [['n + n es par'], ['n · n es par']], pista: 'Alguna no va ahí: prueba con 3.' }, '$2n$ siempre es par; $3 \\cdot 3 = 9$ no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Cuando el perímetro aumenta, el área aumenta». Subraya el cambio que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['De 4 por 4 a 5 por 5'], ['De 4 por 4 a 9 por 1'], ['De 2 por 3 a 2 por 6']], pista: 'Calcula perímetro y área antes y después.' }, 'El perímetro pasa de 16 a 20 y el área, de 16 a 9.')],
  ], 'Uno tumba, cumple y falla, y «siempre» pide razón.');

  xpLec('icf-ma-argumenta-3', [
    ['¿Una sola respuesta?',
      xpMira('dibujo', 'Empecemos por la idea: la información **alcanza** si solo hay una respuesta.', { dib: rec, v: { b: 6, h: 4, t: '' }, alto: 180 }, [
        ['Se sabe que el perímetro es 20. ¿Cuál es el área?', { t: 'perímetro 20' }],
        ['Puede ser 6 por 4: área 24.', { t: 'área 24' }, '$6 \\cdot 4 = 24$'],
        ['También 8 por 2: área 16.', { b: 8, h: 2, t: 'área 16' }, '$8 \\cdot 2 = 16$'],
        ['Dos respuestas: no alcanza.', { t: 'no alcanza' }],
        ['Si además es cuadrado, solo queda 5 por 5.', { b: 5, h: 5, t: 'área 25' }, '$20 \\div 4 = 5$'],
      ], 'Dos respuestas posibles: no alcanza.'),
      xpHaz('hoja', '¿Alcanza para saber el precio de un lápiz? Subraya el dato que **sí**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Dos lápices y un borrador valen 7'], ['Un lápiz vale menos que un borrador'], ['Cinco lápices valen 10']], pista: 'Busca el que deja un solo precio.' }, '$10 \\div 5 = 2$.')],
    ['Lo que sobra',
      xpMira('dibujo', 'Segunda idea: un dato **sobra** si la respuesta no cambia al cambiarlo.', { dib: tanque, v: { q: 0, m: 0, r: 0, p: 0, e: 0 }, alto: 222 }, [
        ['Lo que se pide son los litros.', { q: 1 }],
        ['Las medidas hacen falta.', { m: 1 }],
        ['Si fuera rojo le cabría lo mismo.', { r: 1 }],
        ['Y si costara el doble, también.', { p: 1 }],
        ['Primero la pregunta, después los datos.', { e: 1 }],
      ], 'Cambia el dato: si la respuesta no cambia, sobra.'),
      xpHaz('hoja', 'Se pide la edad promedio de 3 hermanos. **Tacha** lo que sobra.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sus edades suman 45'], ['Viven en Pasto'], ['Son tres']], pista: 'Cambia cada dato y mira si cambia el promedio.' }, '$45 \\div 3 = 15$, vivan donde vivan.')],
    ['Solos o juntos',
      xpMira('dibujo', 'Tercera idea: prueba cada dato **por separado** y luego **juntos**.', { dib: candidatos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
        ['Con el primero puede ser 1, 2, 3…', { a: 1 }],
        ['Con el segundo, 5, 10, 15…', { b: 1 }],
        ['Con los dos, solo el 5.', { c: 1 }],
        ['Juntos, los dos datos alcanzan.', { d: 1 }],
        ['No uses el dato 1 cuando pruebas el 2.', { e: 1 }],
      ], 'Uno, el otro y los dos: en ese orden.'),
      xpHaz('hoja', '¿Es x mayor que y? Dato 1: x + 2 = y. Dato 2: x es par. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Basta el dato 1.'], ['Basta el dato 2.'], ['Hacen falta los dos.']], pista: 'Con el primero, ¿quién es mayor?' }, 'Si $y = x + 2$, y es mayor: se responde que no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Entre Ana y Beto recogieron 30 tapas; Ana recogió más». Subraya lo que se puede afirmar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ana recogió 20.'], ['Ana recogió más de 15.'], ['Beto recogió 14.']], pista: 'Busca lo que vale en todos los casos posibles.' }, 'Con 16 y 14 o con 29 y 1, Ana siempre pasa de 15.')],
  ], 'Una respuesta, lo que sobra y cada dato por separado.');
}
;
//#archivo js/explora-icf-ma-8-pasos.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es una
// afirmación y una razón hasta los «Sí, porque…» del examen, los contraejemplos y el dato que falta.
{
  // Ocho personas; las primeras g llevan gafas; x marca a la que rompe el «todos».
  const salon = (v, K) => {
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 37;
      h += K.c(x, 80, 14, 'fc');
      if (i < Math.round(v.g)) h += K.c(x - 6, 78, 5, 'fa') + K.c(x + 6, 78, 5, 'fa') + K.l(x - 1, 78, x + 1, 78, 'lm');
      if (v.x && i === 7) h += K.arc(x, 80, 20, 0, 360, 'lo gr');
    }
    return h + K.t(170, 134, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Afirmaciones que se revisan: una se apoya con una razón y la otra cae con un caso.
  const revisa = (v, K) => {
    const bien = v.p > 0.5, mal = v.x > 0.5;
    const tarjeta2 = (y, frase, si, cls, marca, tcls) => K.r(16, y, 240, 28, 'fc', 8) + K.t(136, y + 19, frase) + K.c(292, y + 14, 14, si ? cls : 'fc') + K.t(292, y + 19, si ? marca : '¿?', si ? tcls : 'tm');
    let h = K.f(v.e, VV.chip(170, 18, 'x = 8 → 8 + 3 = 11 ✓', 'fc'));
    h += K.f(v.a, tarjeta2(38, '«15 es múltiplo de 5»', bien, 'fo', 'V', 'b to'));
    let p = K.t(170, 108, '3 grupos de 5: 15 = 5 · 3', 's ta');
    for (let g = 0; g < 3; g++) p += K.r(31 + 100 * g, 73, 78, 20, 'fn d', 10);
    for (let i = 0; i < 15; i++) p += K.f(lim(v.r * 15 - i), K.c(40 + 100 * Math.floor(i / 5) + 15 * (i % 5), 83, 5.5, 'fa'));
    h += K.f(v.r, p) + K.f(v.b, tarjeta2(118, '«todo par termina en 2»', mal, 'ff', 'F', 'b tf')) + K.f(v.x, K.l(46, 133, 226, 133, 'lf'));
    let pares = K.t(170, 205, '14 es par y termina en 4', 's tf');
    for (let i = 0; i < 7; i++) pares += K.c(41 + 43 * i, 170, 14, i === 6 ? 'ff' : 'fc') + K.t(41 + 43 * i, 175, 2 * i + 2, 's');
    h += K.f(v.x, pares + K.arc(299, 170, 19, 0, 360, 'lf gr'));
    return h + K.f(v.f, VV.chip(90, 232, 'afirmación', 'fa') + VV.flecha(144, 232, 222, 232, 'la gr', { fluye: true }) + VV.chip(256, 232, 'razón', 'fg'));
  };
  // «Subió 20 % y bajó 20 %»: las barras muestran que el segundo 20 % es más grande.
  const subeBaja = (v, K) => {
    const alto = 100 + 20 * v.c, queda = 120 - 24 * v.d;
    let h = K.f(v.a, K.t(170, 20, '«+20 % y −20 %: queda igual»')) + K.f(v.x, K.l(62, 15, 278, 15, 'lf')) + K.f(v.b, K.t(170, 44, '¿ +20 − 20 = 0 ?', 's tg'));
    h += K.l(46, 200, 300, 200, 'lm');
    h += K.f(lim(v.c * 3), K.r(60, 90, 50, 110, 'fa', 4) + K.t(85, 190, '100', 's') + K.t(85, 217, 'antes', 's tm') +
      K.r(150, 90, 50, 110, 'fa', 4) + K.r(150, 200 - 1.1 * alto, 50, 1.1 * (alto - 100), 'fg', 2) + K.t(175, 190, Math.round(alto), 's') + K.t(175, 217, 'sube 20 %', 's tm') +
      K.t(206, 83, `+${Math.round(alto - 100)}`, 's tg', 'start'));
    h += K.f(lim(v.d * 3), K.r(240, 200 - 1.1 * queda, 50, 1.1 * queda, 'fa', 4) + K.r(240, 68, 50, 1.1 * (120 - queda), 'ff d', 2) + K.t(265, 190, Math.round(queda), 's') +
      K.t(265, 217, 'baja 20 %', 's tm') + K.t(296, 80, `−${Math.round(120 - queda)}`, 's tf', 'start'));
    h += K.f(v.e, K.l(52, 90, 296, 90, 'lo d') + K.t(46, 94, '100', 's to', 'end'));
    return h + K.t(170, 240, v.q, 'tf');
  };
  // Si a > b, ¿a² > b²? Los cuadrados de lado |a| y |b| muestran quién tiene más área.
  const areas = (v, K) => {
    const X = n => 140 + 28 * n, la = Math.abs(v.a) * 18, lb = Math.abs(v.b) * 18, mayor = v.a * v.a > v.b * v.b, num = x => String(Math.round(x)).replace('-', '−');
    let h = K.f(v.c, K.t(170, 18, '«si a > b, entonces a² > b²»'.replace(/>/g, '&gt;'))) + K.f(v.k, K.l(66, 13, 274, 13, 'lf'));
    let r = K.l(22, 64, 318, 64, 'lm');
    for (let i = -4; i <= 6; i++) r += K.l(X(i), 60, X(i), 68, 'lm') + K.t(X(i), 85, num(i), 's tm');
    r += VV.punto(X(v.a), 64, 'fA', 6) + K.c(X(v.b), 64, 6, 'fG') + K.t(X(v.a), 49, 'a', 's ta') + K.t(X(v.b), 49, 'b', 's tg');
    r += K.r(50, 200 - la, la, la, 'fa', 3) + K.r(210, 200 - lb, lb, lb, 'fg', 3) + K.t(90, 219, `a² = ${Math.round(v.a * v.a)}`, 'ta') + K.t(240, 219, `b² = ${Math.round(v.b * v.b)}`, 'tg') +
      K.t(175, 165, mayor ? '&gt;' : '&lt;', mayor ? 'B to' : 'B tf');
    h += K.f(v.s, r) + K.f(v.f, K.t(170, 35, 'con a y b positivos: sí ✓', 's to'));
    return h + K.t(170, 240, v.q.replace(/>/g, '&gt;').replace(/</g, '&lt;'), v.q.includes('<') || v.q.includes('falsa') ? 'tf' : 'to');
  };
  // Una pregunta y sus datos: sin el precio no hay respuesta.
  const cuadernos = (v, K) => {
    const c = v.c > 0.5, p = v.p > 0.5;
    let h = K.f(v.e, VV.chip(86, 18, c ? 'dato: 4 cuadernos' : 'pista 1', 'fa') + VV.chip(252, 18, p ? 'dato: 3 mil cada uno' : 'pista 2', 'fg'));
    h += K.f(v.a, K.t(170, 56, '¿cuánto pagó Sara?', 'b'));
    for (let i = 0; i < 4; i++) {
      const x = 48 + 68 * i;
      h += K.f(lim(v.c * 4 - i), `<g class="xv-flota" style="--xd:${-i * 0.5}s">` + K.r(x, 74, 40, 50, 'fa', 5) + K.l(x + 8, 74, x + 8, 124, 'la') + K.l(x + 16, 88, x + 32, 88, 'lm') + K.l(x + 16, 98, x + 32, 98, 'lm') + '</g>');
      h += K.f(v.t, VV.chip(x + 20, 144, p ? '3 mil' : '?', p ? 'fg' : 'ff'));
    }
    const texto = p ? '4 · 3 = 12 mil' : v.t > 0.5 ? 'falta el precio' : '?';
    return h + K.f(v.a, K.r(70, 172, 200, 32, p ? 'fo' : 'fc', 10) + K.t(170, 193, texto, p ? 'to' : v.t > 0.5 ? 'tf' : 'tm')) + K.f(v.p, VV.flecha(170, 158, 170, 171, 'lg', { fluye: true }));
  };
  // La cuarta nota: el promedio por cuatro da el total y de ahí sale la que falta.
  const notas = (v, K) => {
    let h = K.l(24, 26, 50, 26, 'lo d') + K.t(56, 30, 'promedio 3.5', 's to', 'start'), c = '';
    [3, 4, 3].forEach((n, i) => { c += K.r(30 + 52 * i, 180 - 24 * n, 34, 24 * n, 'fa', 4) + K.t(47 + 52 * i, 171, n, 'b') + K.t(47 + 52 * i, 198, `${i + 1}ª`, 's tm'); });
    const f = v.f;
    // El hueco no va a escala: no delata la cuarta nota.
    c += K.r(186, 124 - 40 * f, 34, 56 + 40 * f, 'fn d', 4) + K.t(203, 198, '4ª', 's tm') + (f > 0.02 ? K.r(186, 180 - 96 * f, 34, 96 * f, 'fg', 4) : '') +
      (f > 0.5 ? K.t(203, 171, Math.round(4 * f), 'b tg') : K.t(203, 157, '?', 'b'));
    h = K.f(v.a, h + c + K.l(22, 96, 232, 96, 'lo d'));
    h += K.f(v.t, K.r(266, 54, 34, 126, 'fn d', 3) + K.t(283, 44, '14 puntos', 's') + K.t(283, 198, 'total', 's tm'));
    h += K.f(v.k, K.r(266, 153, 34, 27, 'fa', 2) + K.r(266, 117, 34, 36, 'fa', 2) + K.r(266, 90, 34, 27, 'fa', 2) + K.t(283, 141, '10', 'b'));
    h += K.f(v.f, K.r(266, 54, 34, 36, 'fg', 2) + K.t(283, 78, '4', 'b tg') + K.t(170, 224, '14 − 10 = 4', 'b tg'));
    return h + K.f(v.e, VV.chip(170, 240, 'antes de pedirlo, calcúlalo', 'fo'));
  };

  xpAmplia('icf-ma-argumenta-1', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: afirmación y razón',
        xpMira('dibujo', 'Antes de validar: una **afirmación** es una frase que puede ser verdadera o falsa, y una **razón** dice por qué.', { dib: revisa, v: { e: 0, a: 0, p: 0, r: 0, b: 0, x: 0, f: 0 }, alto: 248 }, [
          ['En «Plantear ecuaciones» comprobaste un valor llevándolo al enunciado.', { e: 1 }],
          ['Una afirmación se puede revisar: es verdadera o es falsa.', { a: 1 }],
          ['La razón dice por qué: cinco por tres da quince.', { r: 1, p: 1 }],
          ['Esta otra suena bien, pero hay que revisarla.', { b: 1 }],
          ['El 14 es par y termina en cuatro: la afirmación es falsa.', { x: 1 }],
          ['Razonar es mostrar la razón, no solo decir la respuesta.', { f: 1 }],
        ], 'Una afirmación se revisa con una razón o con un caso.'),
        xpHaz('hoja', 'Subraya la afirmación **verdadera**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Todo número que termina en 0 es par.'], ['Todo número de dos cifras es mayor que 50.'], ['Todo múltiplo de 3 es impar.']], pista: 'Prueba cada frase con dos o tres números.' }, 'Terminar en 0 es ser múltiplo de 10, y 10 es par.')],
    ],
    despues: [
      ['Más difícil: la razón que suena bien',
        xpMira('dibujo', 'Un razonamiento puede **sonar** lógico y tener la conclusión falsa. Camila dice:', { dib: subeBaja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, x: 0, q: '' }, alto: 248 }, [
          ['La conclusión: el precio quedó igual.', { a: 1 }],
          ['La razón parece cierta: más veinte y menos veinte se anulan.', { b: 1 }],
          ['Se prueba con un precio: cien sube a ciento veinte.', { c: 1 }, '$100 \\cdot 1.2 = 120$'],
          ['El 20 % que baja se saca de 120, no de 100.', { d: 1 }, '$120 \\cdot 0.8 = 96$'],
          ['Quedó en 96: la conclusión es falsa.', { e: 1, x: 1, q: 'falso: quedó en 96' }],
          ['Prueba con un número antes de creerle a la razón.', { q: 'primero, prueba con un número' }],
        ], 'Antes de aceptar una razón, pruébala con un número.'),
        xpHaz('hoja', 'Dani: «Si duplico el lado de un cuadrado, su área se duplica». Subraya lo que sirve para revisarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Lado 3: área 9. Lado 6: área 36.'], ['Un cuadrado tiene 4 lados iguales.'], ['El doble de 3 es 6.']], pista: 'Busca la que calcula el área antes y después.' }, 'De 9 pasa a 36: se multiplica por 4, no por 2.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda: «3 camisetas de 20 mil por solo 50 mil: ahorras más del 15 %». ¿Es cierto?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque se ahorran 10 de 60, más del 15 %.'], ['Sí, porque 50 es menos que 60.'], ['No, porque el descuento es de 10 mil, no de 15.'], ['Sí, porque 10 es el 20 % de 50.']] }, [
        ['Primero tu cuenta: sin oferta son 60 y se ahorran 10.', {}, '$10 \\div 60 \\approx 16.7\\,\\%$'],
        ['Pasa del 15 %: se descartan las que dicen «No».', { tacha: [2], nota: { 2: 'dice No' } }],
        ['Esta es cierta, pero no prueba que pase del 15 %.', { luz: [1], nota: { 1: 'no lo prueba' } }],
        ['Esta saca el porcentaje sobre 50: la base es el precio de antes.', { luz: [3], nota: { 3: 'base mala' } }],
        ['Esta compara lo ahorrado con lo que costaba: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Decide Sí o No con tu cuenta y luego elige el «porque» que lo demuestra.'),
      xpHaz('hoja', 'Andrés: «Si gano 2 de cada 5 partidos, gano más de la mitad». Subraya la respuesta correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 de 5 es el 40 %.'], ['No, porque 2 de 5 es el 40 %, menos de la mitad.'], ['No, porque 5 es impar.'], ['Sí, porque gana dos partidos.']], pista: 'Decide primero Sí o No con tu cuenta; después mira si el «porque» lo demuestra.' }, '$2 \\div 5 = 0.4$, que es menos que 0.5.')],
    cierre: 'Haz tu propia cuenta, decide Sí o No y elige la razón que de verdad lo demuestra.',
  });

  xpAmplia('icf-ma-argumenta-2', {
    conecta: 'icf-ma-argumenta-1',
    desde: [
      ['Desde cero: todos, algunos y ninguno',
        xpMira('dibujo', 'Tres palabras mandan en una afirmación: **todos**, **algunos** y **ninguno**. Mira este salón de ocho.', { dib: salon, v: { g: 0, x: 0, t: '' }, alto: 150 }, [
          ['En la lección anterior viste que una afirmación puede ser verdadera o falsa.', {}],
          ['Si los ocho usan gafas, «todos usan gafas» es verdad.', { g: 8, t: 'todos' }],
          ['Si uno no usa, ya no son todos: esa persona es el contraejemplo.', { g: 7, x: 1, t: 'uno no: ya no son todos' }],
          ['«Algunos usan gafas» se cumple con que haya uno solo.', { g: 1, x: 0, t: 'algunos' }],
          ['«Ninguno usa gafas» cae si aparece uno con gafas.', { t: 'ninguno: falso' }],
        ], 'Un «todos» cae con un solo caso en contra: el contraejemplo.'),
        xpHaz('hoja', '«Todos los meses tienen 30 días o más». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Enero'], ['Febrero'], ['Abril']], pista: 'Busca un mes que no cumpla la frase.' }, 'Febrero tiene 28 o 29 días.')],
    ],
    despues: [
      ['Más difícil: negativos, ceros y decimales',
        xpMira('dibujo', 'Los contraejemplos difíciles se esconden en los **negativos**, el **cero** y los **decimales**.', { dib: areas, v: { c: 0, s: 0, a: 5, b: 2, k: 0, f: 0, q: '' }, alto: 248 }, [
          ['La frase compara dos números y sus cuadrados.', { c: 1 }],
          ['Con cinco y dos, la frase funciona.', { s: 1, q: '5 > 2 y 25 > 4: se cumple' }],
          ['Con uno y menos tres: uno es mayor, pero su cuadrado es menor.', { a: 1, b: -3, q: '1 > −3, pero 1 < 9' }],
          ['Un solo caso así basta para decir que es falsa.', { k: 1, q: 'la frase es falsa' }],
          ['Con positivos sí es cierta: así se arregla.', { a: 4, b: 3, f: 1, q: '4 > 3 y 16 > 9' }],
        ], 'Si los positivos no la tumban, prueba con negativos, cero o decimales.'),
        xpHaz('hoja', '«Al dividir un número entre 2, el resultado es menor que el número». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10'], ['−4'], ['3']], pista: 'Prueba con un número negativo.' }, '$-4 \\div 2 = -2$, y $-2$ es mayor que $-4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Afirmación: «La suma de dos números primos siempre es par». ¿Qué pareja muestra que es **falsa**?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 y 5: suman 8'], ['2 y 7: suman 9'], ['4 y 9: suman 13'], ['7 y 7: suman 14']] }, [
        ['Un contraejemplo cumple la condición y falla la conclusión.', {}],
        ['Estos son primos y suman par: apoyan la frase, no la tumban.', { luz: [0], nota: { 0: 'cumple' } }],
        ['Esta tampoco: catorce es par.', { luz: [3], nota: { 3: 'cumple' } }],
        ['Suma impar, pero cuatro y nueve no son primos: no cuenta.', { luz: [2], nota: { 2: 'no son primos' } }],
        ['Dos y siete son primos y suman nueve: la tumba.', { luz: [1], nota: { 1: 'contraejemplo' } }],
        ['El dos, el único primo par, suele ser la clave.', { luz: [1] }],
      ], 'El contraejemplo debe cumplir la condición: si no, no cuenta.'),
      xpHaz('hoja', 'Afirmación: «Todo número que termina en 4 es múltiplo de 4». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['24'], ['44'], ['14'], ['40']], pista: 'Debe terminar en 4 y no dividirse exacto entre 4.' }, '14 termina en 4 y $14 \\div 4 = 3.5$.')],
    cierre: 'Un contraejemplo cumple la condición y falla la conclusión; búscalo en negativos, el cero y el 2.',
  });

  xpAmplia('icf-ma-argumenta-3', {
    conecta: 'icf-ma-ecuaciones-3',
    desde: [
      ['Desde cero: pregunta y datos',
        xpMira('dibujo', 'Todo problema tiene una **pregunta** (lo que se quiere saber) y unos **datos** (lo que ya se sabe).', { dib: cuadernos, v: { e: 0, a: 0, c: 0, t: 0, p: 0 }, alto: 212 }, [
          ['En «Sistemas» viste que con dos cosas desconocidas hacen falta dos pistas.', { e: 1 }],
          ['La pregunta es lo que se quiere saber.', { a: 1 }],
          ['Los datos son lo que ya se sabe.', { c: 1 }],
          ['Con cuántos cuadernos no basta: falta el precio.', { t: 1 }],
          ['Con los dos datos sale una sola respuesta: doce mil.', { p: 1 }],
        ], 'La información alcanza cuando deja una sola respuesta.'),
        xpHaz('hoja', 'Se quiere el alto de una caja cuyo volumen es 60. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El color de la caja'], ['El área de la base'], ['El peso de la caja']], pista: 'El volumen es el área de la base por el alto.' }, 'Con el área de la base: alto = 60 ÷ base.')],
    ],
    despues: [
      ['Más difícil: el dato escondido',
        xpMira('dibujo', 'A veces el dato no aparece escrito, pero **se puede sacar** de otros. ¿Cuál fue la cuarta nota de Ana?', { dib: notas, v: { a: 0, t: 0, k: 0, f: 0, e: 0 }, alto: 256 }, [
          ['Parece que falta la cuarta nota.', { a: 1 }],
          ['Pero el promedio esconde el total de puntos.', { t: 1 }, '$3.5 \\cdot 4 = 14$'],
          ['Las tres notas conocidas suman diez.', { k: 1 }, '$3 + 4 + 3 = 10$'],
          ['La que falta es cuatro: la información sí alcanza.', { f: 1 }],
          ['Antes de decir «falta un dato», mira si se puede calcular.', { e: 1 }],
        ], 'Un promedio por la cantidad de datos da el total.'),
        xpHaz('hoja', 'Un bus salió a las 7:10 y llegó a las 9:40, siempre a 60 km/h. Subraya lo que **sí** se puede saber.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La distancia recorrida'], ['El número de pasajeros'], ['El precio del pasaje']], pista: 'Del reloj sale el tiempo; con la velocidad, ¿qué más sale?' }, 'Viajó 2.5 h: $2.5 \\cdot 60 = 150$ km.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En grado 11 hay 120 estudiantes y el 30 % de **todo** el colegio usa bus. ¿Qué dato falta para saber cuántos de 11 usan bus?', { letras: ['A', 'B', 'C', 'D'], paras: [['El total de estudiantes del colegio.'], ['El porcentaje de los de 11 que usa bus.'], ['Cuántos buses tiene el colegio.'], ['Ninguno: son 36.']] }, [
        ['Primero, qué se pregunta: los de once que usan bus.', {}],
        ['El 30 % es de todo el colegio, no de once.', {}],
        ['Esta aplica ese 30 % a once: supone lo que no se sabe.', { luz: [3], nota: { 3: 'supone' } }],
        ['Con el total del colegio solo se sabe cuántos usan bus en todo.', { luz: [0], nota: { 0: 'no basta' } }],
        ['Los buses no dicen quién los usa.', { luz: [2], nota: { 2: 'sobra' } }],
        ['El porcentaje propio de once sí da una sola respuesta.', { luz: [1], nota: { 1: 'falta este' } }],
      ], 'El dato que falta es el que deja una sola respuesta a lo que se pregunta.'),
      xpHaz('hoja', 'Se quiere el área de un terreno triangular y se sabe que su base mide 40 m. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El perímetro del terreno.'], ['La altura sobre esa base.'], ['El precio del metro cuadrado.'], ['Ninguno: el área es 20 m².']], pista: 'El área de un triángulo es base por altura entre dos.' }, 'Con la altura h: área $= 40 \\cdot h \\div 2$.')],
    cierre: 'Lee la pregunta, saca lo que se puede calcular y pide solo el dato que deja una respuesta.',
  });
}
;
//#archivo js/explora-icf-ma-9.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Columnas de saldo: s es simple, c compuesto (años mostrados n).
  const cols = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 4; i++) { const a = 200 * (1 + 0.5 * i) / 12, b = 200 * 1.5 ** i / 12, x = 34 + i * 60; h += K.f(v.n - i + 1, K.r(x, 150 - a, 20, a, 'fa', 2) + K.f(v.c, K.r(x + 23, 150 - b, 20, b, 'fg', 2)) + K.t(x + 20, 166, i, 's tm')); } return h + K.t(170, 20, v.t, 'ta'); };
  // Barra de precio: q es el porcentaje que queda.
  const barra = (v, K) => K.r(50, 60, 240, 46, 'fc', 3) + K.r(50, 60, v.q * 2.4, 46, 'fa', 3) + K.t(50 + v.q * 1.2, 89, `${Math.round(v.q)} %`, 'b') + K.t(170, 30, v.t, 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Interés simple: sobre el capital (la columna va cortada) se apila cada mes el mismo bloque de 6.
  const bloques = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '200 mil al 3 % mensual') + K.l(20, 190, 322, 190, 'lm'));
    for (let m = 0; m <= 3; m++) {
      const x = 36 + 76 * m;
      let c = K.r(x, 130, 46, 60, 'fa', 3) + K.pl([[x - 3, 165], [x + 12, 157], [x + 30, 165], [x + 49, 157]], 'lm gr') + K.t(x + 23, 182, '200', 's') +
        K.t(x + 23, 207, m ? `mes ${m}` : 'hoy', 's tm') + K.t(x + 23, 123 - 22 * m, 200 + 6 * m, 'b');
      for (let k = 0; k < m; k++) c += K.r(x, 108 - 22 * k, 46, 21, 'fg', 3) + K.t(x + 23, 123 - 22 * k, '+6', 's');
      h += K.f(m ? lim(v.n - m + 1) : v.a, c);
    }
    return h + K.f(v.i, `<g class="xv-flota">${VV.chip(148, 42, 'interés de un mes: 6 mil', 'fg')}</g>`);
  };
  // La tasa y el tiempo en el mismo periodo: se cuentan casillas de un mes.
  const meses = (v, K) => {
    const X = i => 16 + 22 * i;
    const fila2 = (y, rot, n, tono, cifra, total, cls) => {
      let s = K.t(16, y - 8, rot, 's tm', 'start');
      for (let i = 0; i < 12; i++) s += K.r(X(i), y, 20, 22, 'fc', 3) + K.f(lim(n - i), K.r(X(i), y, 20, 22, tono, 3) + K.t(X(i) + 10, y + 15, cifra, 's'));
      return s + K.f(lim(n), K.t(309, y + 17, total, `b ${cls}`));
    };
    let h = K.f(lim(v.n1), fila2(28, '2 % mensual, por 6 meses', v.n1, 'fa', '2', `${2 * Math.round(v.n1)} %`, 'ta'));
    h += K.f(lim(v.n2), fila2(82, '2 % mensual, por 1 año', v.n2, 'fg', '2', `${2 * Math.round(v.n2)} %`, 'tg'));
    h += K.f(v.n3, fila2(142, '12 % anual, por 1 mes', v.n3, 'ff', '1', '1 %', 'tf') + K.r(15, 141, 264, 24, 'fn d', 4));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.c - i), K.t(X(i) + 10, 118, i + 1, 's tg'));
    return h + K.f(v.x, K.pl([[13, 79], [39, 79], [39, 107], [13, 107], [13, 79]], 'lf gr') + K.t(170, 188, '2 % · 1 para un año: ¡mal!', 'tf'));
  };
  // IVA: ir es multiplicar por 1.19; volver, dividir. Quitar el 19 % del total no regresa.
  const iva = (v, K) => {
    let h = K.f(v.a, K.r(30, 46, 240, 30, 'fa', 3) + K.t(150, 66, '300 sin IVA', 's'));
    h += K.f(v.b, K.r(270, 46, 45.6, 30, 'fg', 3) + K.t(293, 66, '57', 's'));
    h += K.f(v.c, K.l(30, 36, 315.6, 36, 'lm') + K.l(30, 31, 30, 41, 'lm') + K.l(315.6, 31, 315.6, 41, 'lm') + K.t(172, 26, 'con IVA: 357', 'b'));
    h += K.f(v.d, VV.flecha(70, 108, 270, 108, 'lg gr', { fluye: true }) + K.t(170, 100, '· 1.19', 'tg') + VV.flecha(270, 136, 70, 136, 'la gr', { fluye: true }) + K.t(170, 128, '÷ 1.19', 'ta'));
    const queda = 357 - 67.83 * v.e;
    return h + K.f(lim(v.e * 3), K.l(270, 158, 270, 194, 'lm d') + K.t(284, 156, '300', 's tm', 'start') + K.r(30, 162, 0.8 * queda, 28, 'ff', 3) +
      K.t(145, 181, '357 − 19 % = 289.17', 's') + K.t(170, 214, 'no vuelve a 300: faltan 10.83', 's tf'));
  };
  // Una deuda de 300: la cuota se parte en interés y abono; solo el abono la achica. Todo a la misma escala.
  const cuota = (v, K) => {
    const deuda = 300 - 50 * v.q;
    let h = K.t(30, 20, 'deuda', 's tm', 'start') + K.f(v.a, K.r(30, 28, 0.9 * deuda, 30, 'fa', 3) + K.t(30 + 0.45 * deuda, 48, `${Math.round(deuda)} mil`, 's'));
    h += K.f(v.q, K.r(30 + 0.9 * deuda, 28, 0.9 * (300 - deuda), 30, 'fg d', 2));
    h += K.f(v.b, K.t(30, 82, 'cuota', 's tm', 'start') + K.r(30, 90, 8.1 * v.b, 24, 'ff', 1) + K.t(30, 133, 'interés 9', 's tf', 'start'));
    h += K.f(v.c, K.r(39, 90, 45 * v.c, 24, 'fg', 2) + K.t(116, 133, 'abono 50', 's tg', 'start') + K.t(180, 108, 'cuota: 9 + 50 = 59', '', 'start'));
    h += K.f(v.q, VV.flecha(88, 88, 270, 62, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(30, 156, 'solo los intereses, ampliados', 's tm', 'start') + K.t(78, 181, 'mes 1', 's', 'end') + K.r(88, 168, 126, 18, 'ff', 3) + K.t(222, 182, '9 mil', 's tf', 'start') +
      K.t(78, 207, 'mes 2', 's', 'end') + K.r(88, 194, 105, 18, 'ff', 3) + K.t(201, 208, '7.5 mil', 's tf', 'start'));
  };

  xpLec('icf-ma-finanzas-1', [
    ['Simple: suma lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: con interés **simple** cada periodo **suma lo mismo**.', { dib: bloques, v: { a: 0, i: 0, n: 0 }, alto: 212 }, [
        ['Se prestan 200 mil al 3 % mensual simple.', { a: 1 }],
        ['El interés de un mes son seis mil.', { i: 1 }, '$0.03 \\cdot 200 = 6$'],
        ['Al primer mes se deben 206 mil.', { n: 1 }],
        ['Al segundo se suman otros seis.', { n: 2 }],
        ['Y al tercero, los mismos seis.', { n: 3 }, '$200 + 3 \\cdot 6 = 218$'],
      ], 'Capital por tasa por tiempo: siempre lo mismo.'),
      xpHaz('fichas', 'Se prestan 150 mil al 6 % mensual simple. Pon el interés de un mes y el de cinco.', { slots: fila('un mes', 'cinco meses'), fichas: ['9', '45', '6', '30', '180'], meta: ['9', '45'], alto: 96, pista: 'Saca el 6 % de 150 y repítelo.' }, '$0.06 \\cdot 150 = 9$ y $5 \\cdot 9 = 45$.')],
    ['Compuesto: multiplica',
      xpMira('dibujo', 'Segunda idea: con interés **compuesto** cada periodo **multiplica** lo que hay.', { dib: cols, v: { n: 0, c: 0, t: '200 mil al 50 %' }, alto: 176 }, [
        ['Hoy hay 200 mil en los dos ahorros.', { n: 0, c: 1 }],
        ['Al año 1 dan lo mismo: 300 mil.', { n: 1 }, '$200 \\cdot 1.5 = 300$'],
        ['Al año 2 el compuesto ya va adelante.', { n: 2 }, '$300 \\cdot 1.5 = 450$'],
        ['El simple suma cien; el otro gana sobre lo ganado.', { n: 3 }],
        ['Cada año la distancia es mayor.', { n: 4, t: 'simple y compuesto' }],
      ], 'El interés también gana interés.'),
      xpHaz('fichas', 'Se ponen 1 000 al 10 % anual compuesto. Pon el saldo de los años 1 y 2.', { slots: fila('año 1', 'año 2'), fichas: ['1 100', '1 210', '1 200', '1 010', '1 300'], meta: ['1 100', '1 210'], alto: 96, pista: 'El segundo año se saca el 10 % de lo que ya había.' }, '$1\\,000 \\cdot 1.1 \\cdot 1.1 = 1\\,210$.')],
    ['El mismo periodo',
      xpMira('dibujo', 'Tercera idea: la **tasa** y el **tiempo** deben hablar del mismo periodo.', { dib: meses, v: { n1: 0, n2: 0, n3: 0, x: 0, c: 0 }, alto: 198 }, [
        ['Mes con mes: son seis veces.', { n1: 6 }],
        ['Un año son doce meses: doce veces.', { n2: 12 }],
        ['Con interés simple, un mes es la doceava parte.', { n3: 1 }],
        ['Usar un uno cuando son meses es el error típico.', { x: 1 }],
        ['Primero se cuentan los periodos.', { c: 12 }],
      ], 'Cuenta cuántos periodos de la tasa caben en el tiempo.'),
      xpHaz('hoja', '5 % trimestral simple durante un año. Subraya el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['5 %'], ['60 %'], ['20 %']], pista: '¿Cuántos trimestres tiene un año?' }, '$4 \\cdot 5 = 20$ %.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'A: 100 mil al 12 % anual simple. B: 100 mil al 11 % anual compuesto. Subraya quién tiene más a los **2 años**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A'], ['B'], ['Igual']], pista: 'Calcula los dos saldos del año 2.' }, 'A tiene 124; B, $100 \\cdot 1.11^2 = 123.21$.')],
  ], 'Sumar lo mismo, multiplicar por lo mismo y cuidar el periodo.');

  xpLec('icf-ma-finanzas-2', [
    ['El IVA',
      xpMira('dibujo', 'Empecemos por la idea: con IVA del 19 % se multiplica por 1.19; para **volver** se **divide**.', { dib: iva, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
        ['Sin IVA cuesta 300 mil.', { a: 1 }],
        ['El IVA son 57 mil.', { b: 1 }, '$0.19 \\cdot 300 = 57$'],
        ['Con IVA se pagan 357 mil.', { c: 1 }, '$300 \\cdot 1.19 = 357$'],
        ['Para volver, se divide entre 1.19.', { d: 1 }, '$357 \\div 1.19 = 300$'],
        ['Quitar el 19 % de 357 no devuelve a 300.', { e: 1 }],
      ], 'Ir: por 1.19. Volver: entre 1.19.'),
      xpHaz('fichas', 'Con un impuesto del 10 % se pagan 550 mil. Pon el precio sin impuesto y el impuesto.', { slots: fila('sin impuesto', 'impuesto'), fichas: ['500', '50', '495', '55', '540'], meta: ['500', '50'], alto: 96, pista: 'Divide entre 1.1.' }, '$550 \\div 1.1 = 500$: el impuesto son 50.')],
    ['Descuento sobre descuento',
      xpMira('dibujo', 'Segunda idea: el segundo descuento se hace sobre **lo que quedó**.', { dib: barra, v: { q: 100, t: 'precio completo' }, alto: 130 }, [
        ['El precio completo es el 100 %.', {}],
        ['Con 50 % queda la mitad.', { q: 50, t: '50 % menos' }],
        ['Otro 20 % se saca de esa mitad.', { q: 40, t: 'y 20 % de lo que quedó' }, '$0.5 \\cdot 0.8 = 0.4$'],
        ['Queda el 40 %: un descuento del 60 %.', { t: 'descuento total: 60 %' }],
        ['No es el 70 %: los porcentajes no se suman.', {}],
      ], 'Se multiplican las partes que quedan.'),
      xpHaz('fichas', '10 % de descuento y después otro 10 %. Pon el porcentaje que queda y el descuento total.', { slots: fila('queda', 'descuento'), fichas: ['81', '19', '80', '20', '90'], meta: ['81', '19'], alto: 96, pista: 'Multiplica 0.9 por 0.9.' }, '$0.9 \\cdot 0.9 = 0.81$: descuento del 19 %.')],
    ['La cuota',
      xpMira('dibujo', 'Tercera idea: cada cuota paga **interés** y **abona** a la deuda.', { dib: cuota, v: { a: 0, b: 0, c: 0, q: 0, e: 0 }, alto: 220 }, [
        ['Se deben 300 mil al 3 % mensual.', { a: 1 }],
        ['El interés del mes son nueve mil.', { b: 1 }, '$0.03 \\cdot 300 = 9$'],
        ['Además se abonan cincuenta a la deuda.', { c: 1 }, '$9 + 50 = 59$'],
        ['Solo el abono baja la deuda.', { q: 1 }, '$300 - 50 = 250$'],
        ['El mes siguiente el interés será menor.', { e: 1 }, '$0.03 \\cdot 250 = 7.5$'],
      ], 'Interés de lo que se debe, más lo que se abona.'),
      xpHaz('hoja', 'Se deben 400 mil y se paga una cuota de 60, de los cuales 12 son interés. Subraya lo que queda debiendo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['340 mil'], ['352 mil'], ['388 mil']], pista: 'Separa el interés del abono.' }, 'Se abonan 48: $400 - 48 = 352$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una moto vale 4 000 mil. Subraya la forma de pago en que se **paga menos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 cuotas de 350'], ['5 % de descuento de contado'], ['1 000 ya y 10 cuotas de 290']], pista: 'Halla el total de cada una.' }, '4 200, 3 800 y 3 900: gana la de contado.')],
  ], 'Dividir para volver, multiplicar lo que queda y separar el interés.');
}
;
//#archivo js/explora-icf-ma-9-pasos.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es el capital,
// la tasa y un multiplicador hasta las tablas de saldo y los pasos con error que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Capital (barra larga), interés i (pedazo que se suma) y el total s.
  const plata = (v, K) => K.r(40, 60, 240, 40, 'fa', 3) + K.t(160, 86, 'capital', 'b') +
    K.f(v.i, K.r(284, 60, 24, 40, 'fg', 3) + K.t(296, 50, 'interés', 's tg')) +
    K.f(v.s, K.cota(40, 118, 308, 118, 'capital + interés')) + K.t(170, 30, v.t || '', 'ta');
  // Precio: el 100 % es la barra punteada; q es el porcentaje que se paga (más de 100 si hay impuesto).
  const precio = (v, K) => {
    const q = v.q, w = Math.min(q, 100) * 2.2;
    return K.r(30, 60, 220, 40, 'fn', 3) + K.r(30, 60, w, 40, 'fa', 3) + K.f(q > 100.5 ? 1 : 0, K.r(252, 60, (q - 100) * 2.2, 40, 'fg', 3)) +
      K.t(30 + w / 2, 86, `${Math.round(q)} %`, 'b') + K.t(170, 132, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Descuento e IVA en los dos órdenes: las barras recorren cada paso y terminan en el mismo sitio.
  const orden = (v, K) => {
    const valor = (t, medio) => (t <= 1 ? 1000 + (medio - 1000) * t : medio + (1071 - medio) * (t - 1));
    const num = x => (x >= 1000 ? `1 ${String(x - 1000).padStart(3, '0')}` : String(x));
    const fila2 = (y, rot, t, medio, tono) => {
      const x = valor(t, medio);
      return K.f(lim(t * 4), K.t(40, y - 7, rot, 's tm', 'start') + K.r(40, y, 0.2 * x, 22, tono, 3) + K.t(46 + 0.2 * x, y + 17, num(Math.round(x)), 'b', 'start'));
    };
    let h = fila2(28, v.a > 1.2 ? 'con IVA: 1 190; después, − 10 %' : 'primero IVA, después descuento', v.a, 1190, 'fa') +
      fila2(78, v.b > 1.2 ? 'con descuento: 900; después, + 19 %' : 'primero descuento, después IVA', v.b, 900, 'fg');
    h += K.f(v.k, K.l(254.2, 24, 254.2, 108, 'lo d') + K.t(254, 123, 'iguales', 's to'));
    h += K.f(v.w, K.t(40, 135, '− 10 % + 19 % = + 9 %: ¡mal!', 's tf', 'start') + K.r(40, 142, 200 + 18 * v.w, 22, 'ff', 3) + K.t(46 + 200 + 18 * v.w, 159, num(Math.round(1000 + 90 * v.w)), 'b tf', 'start'));
    return h + K.f(v.r, K.t(170, 192, 'sube 19 % y baja 10 %', 'b ta') + K.t(170, 213, 'en total, un 7.1 % más que el precio', 's'));
  };
  // Cuánto tarda en duplicarse: recta (simple) contra curva (compuesto), a escala desde ×1.
  const duplica = (v, K) => {
    const E = VV.ejes(46, 190, 262, 150, { xmax: 10, ymin: 1, ymax: 2.4, xp: 2, xl: 'años' }), P = (t, y) => [E.px(t), E.py(y)];
    const s = v.s, c = v.c, comp = t => Math.pow(1.1, t), pts = [];
    for (let t = 0; t < c; t += 0.25) pts.push(P(t, comp(t)));
    pts.push(P(c, comp(c)));
    let h = E.h + K.t(40, E.py(1) + 4, '×1', 's tm', 'end') + K.t(40, E.py(2) + 4, '×2', 's tm', 'end') + K.l(...P(0, 2), ...P(10, 2), 'lm d') + K.t(52, E.py(2) - 7, 'el doble', 's tm', 'start');
    h += K.f(lim(s * 3), K.l(...P(0, 1), ...P(s, 1 + 0.1 * s), 'la gr') + K.t(E.px(5) + 10, E.py(1.5) + 17, 'simple', 's ta', 'start'));
    h += K.f(lim(s) * (1 - lim(s - 1)), K.l(...P(1, 1), ...P(1, 1.1), 'lg gr') + K.t(E.px(1) - 2, E.py(1.1) - 9, '+0.1', 's tg', 'end'));
    h += K.f(lim(s - 9), VV.punto(...P(10, 2), 'fA', 5) + K.t(332, E.py(2) - 15, '10 años', 's ta', 'end'));
    h += K.f(lim(c), VV.curva(pts, 'lg gr') + K.t(60, 40, 'compuesto: × 1.1 cada año', 's tg', 'start'));
    if (c > 6.5) {
      const dos = c >= 7.5;
      h += VV.punto(...P(c, comp(c)), 'fG', 5) + K.t(E.px(c) - 8, E.py(comp(c)) - 12, dos ? '8 años' : `×${comp(c).toFixed(2)}`, 's tg', 'end');
    }
    return h + K.f(v.e, K.l(...P(8, 1.8), ...P(8, comp(8)), 'lf gr') + K.t(252, 173, 'interés sobre interés', 's tf', 'end'));
  };

  xpAmplia('icf-ma-finanzas-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: capital, interés y tasa',
        xpMira('dibujo', 'Antes de las fórmulas: el **interés** es lo que se paga por usar plata ajena, y es un **porcentaje** de esa plata.', { dib: plata, v: { i: 0, s: 0, t: '' }, alto: 150 }, [
          ['En «Porcentajes y cambios» viste que el 10 % es la décima parte.', {}],
          ['El capital es la plata que se presta o se ahorra.', { t: 'capital: 200 mil' }],
          ['El interés es lo que se paga por usar esa plata.', { i: 1, t: 'interés' }],
          ['La tasa dice qué porcentaje del capital es el interés.', { t: 'tasa: 10 % al año' }],
          ['El 10 % de 200 mil son 20 mil en un año.', { t: '10 % de 200 = 20' }, '$0.10 \\cdot 200 = 20$'],
          ['Al final se devuelve el capital más el interés.', { s: 1, t: '200 + 20 = 220 mil' }],
        ], 'Interés = tasa por capital; al final se paga capital más interés.'),
        xpHaz('fichas', 'Se ahorran 300 mil al 5 % anual. Pon el interés de un año y lo que hay al final de ese año.', { slots: fila('interés', 'al final'), fichas: ['15', '315', '5', '305', '350'], meta: ['15', '315'], alto: 96, pista: 'El 1 % de 300 es 3; el 5 % son cinco veces eso.' }, '$0.05 \\cdot 300 = 15$ y $300 + 15 = 315$.')],
    ],
    despues: [
      ['Más difícil: ¿cuándo se duplica?',
        xpMira('dibujo', 'Una pregunta típica: cuánto tarda la plata en **duplicarse**, con simple y con compuesto, al 10 % anual.', { dib: duplica, v: { s: 0, c: 0, e: 0 }, alto: 228 }, [
        ['Al 10 % simple, cada año suma la décima parte del inicio.', { s: 1 }],
        ['Para sumar otro capital completo hacen falta diez años.', { s: 10 }, '$10 \\cdot 10\\,\\% = 100\\,\\%$'],
        ['En compuesto, se multiplica por 1.1 año tras año.', { c: 7 }, '$1.1^7 \\approx 1.95$'],
        ['En el año ocho ya pasa del doble.', { c: 8 }, '$1.1^8 \\approx 2.14$'],
        ['El compuesto llega antes porque el interés también gana interés.', { e: 1 }],
      ], 'El compuesto se duplica antes: el interés gana interés.'),
        xpHaz('fichas', 'Al 15 % anual, pon el primer año en que el capital se duplica con interés simple y con compuesto.', { slots: fila('simple', 'compuesto'), fichas: ['7', '5', '6', '4', '15'], meta: ['7', '5'], alto: 96, pista: 'En simple cuenta cuántos 15 % hacen 100 %; en compuesto multiplica por 1.15 hasta pasar de 2.' }, 'Simple: 7 años (105 %). Compuesto: $1.15^5 \\approx 2.01$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se ahorran 100 mil al 10 % anual **compuesto**. ¿Qué tabla muestra el saldo, en miles, en los años 0, 1, 2 y 3?', { letras: ['A', 'B', 'C', 'D'], paras: [['100, 110, 121, 133.1'], ['100, 110, 120, 130'], ['110, 121, 133.1, 146.41'], ['0, 10, 21, 33.1']] }, [
        ['Mira primero el punto de partida: en el año cero hay cien.', {}],
        ['Esta empieza en 110: tiene la forma buena y el arranque malo.', { luz: [2], nota: { 2: 'arranque malo' } }],
        ['Esta muestra solo el interés ganado, no el saldo.', { luz: [3], nota: { 3: 'solo interés' } }],
        ['Esta sube siempre diez: es interés simple.', { luz: [1], nota: { 1: 'simple' } }],
        ['Esta multiplica por 1.1 desde cien: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$121 \\cdot 1.1 = 133.1$'],
      ], 'Revisa el punto de partida y si cada paso suma o multiplica.'),
      xpHaz('hoja', 'Una deuda de 50 mil crece al 20 % mensual compuesto. Subraya la tabla de los meses 0, 1, 2 y 3, en miles.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['50, 60, 70, 80'], ['60, 72, 86.4, 103.68'], ['50, 60, 72, 86.4'], ['0, 10, 22, 36.4']], pista: 'Revisa el mes 0 y si cada paso suma lo mismo o multiplica por lo mismo.' }, '$50 \\cdot 1.2 = 60$, $60 \\cdot 1.2 = 72$ y $72 \\cdot 1.2 = 86.4$.')],
    cierre: 'El interés es un porcentaje del dinero: simple suma lo mismo, compuesto multiplica; revisa siempre el arranque.',
  });

  xpAmplia('icf-ma-finanzas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: el multiplicador',
        xpMira('dibujo', 'Un descuento quita un pedazo del precio y un impuesto lo agrega. Todo se resume en un **multiplicador**.', { dib: precio, v: { q: 100, t: '' }, alto: 145 }, [
          ['En la lección anterior viste que el interés es un porcentaje que se suma.', {}],
          ['El precio completo es el cien por ciento.', { t: 'precio completo' }],
          ['Un descuento del 30 % quita un pedazo: queda el 70 %.', { q: 70, t: 'descuento del 30 %' }, '$1 - 0.30 = 0.70$'],
          ['Por eso lo que se paga es el precio por 0.7.', { t: 'se multiplica por 0.7' }],
          ['Un impuesto del 19 % agrega un pedazo: queda el 119 %.', { q: 119, t: 'impuesto del 19 %' }],
          ['Ese precio es el de antes por 1.19.', { t: 'se multiplica por 1.19' }, '$1 + 0.19 = 1.19$'],
        ], 'Descuento: 1 menos el porcentaje. Aumento: 1 más el porcentaje.'),
        xpHaz('fichas', 'Pon el multiplicador de un descuento del 15 % y el de un aumento del 8 %.', { slots: fila('descuento', 'aumento'), fichas: ['0.85', '1.08', '0.15', '1.8', '0.92'], meta: ['0.85', '1.08'], alto: 96, pista: 'Al 1 réstale o súmale el porcentaje escrito como decimal.' }, '$1 - 0.15 = 0.85$ y $1 + 0.08 = 1.08$.')],
    ],
    despues: [
      ['Más difícil: descuento e IVA juntos',
        xpMira('dibujo', 'Un televisor de 1 000 mil tiene 10 % de descuento y paga IVA del 19 %. ¿Importa el orden?', { dib: orden, v: { a: 0, b: 0, k: 0, w: 0, r: 0 }, alto: 220 }, [
          ['Con el IVA primero son 1 190; con el descuento después, 1 071.', { a: 2 }, '$1\\,000 \\cdot 1.19 \\cdot 0.9$'],
          ['Con el descuento primero son 900; con el IVA después, 1 071.', { b: 2 }, '$1\\,000 \\cdot 0.9 \\cdot 1.19$'],
          ['Da lo mismo: son multiplicaciones y el orden no importa.', { k: 1 }],
          ['Trampa: restar 10 y sumar 19 como si fuera un 9 % más.', { w: 1 }, '$1\\,000 \\cdot 1.09 = 1\\,090$'],
          ['El cambio real es por 1.071: un 7.1 % más.', { r: 1 }, '$1.19 \\cdot 0.9 = 1.071$'],
        ], 'Los porcentajes seguidos se multiplican, no se suman.'),
        xpHaz('fichas', 'Unos tenis de 200 mil tienen 25 % de descuento y luego IVA del 19 %. Pon el precio con descuento y el precio final.', { slots: fila('con descuento', 'final'), fichas: ['150', '178.5', '188', '169', '238'], meta: ['150', '178.5'], alto: 96, pista: 'Multiplica por 0.75 y después por 1.19.' }, '$200 \\cdot 0.75 = 150$ y $150 \\cdot 1.19 = 178.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un celular cuesta 595 mil **con** IVA del 19 %. Para hallar el precio sin IVA, Laura hizo estos pasos. ¿En cuál está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['Paso 1: el IVA es del 19 %.'], ['Paso 2: el 19 % de 595 es 113.05.'], ['Paso 3: 595 − 113.05 = 481.95.'], ['Paso 4: sin IVA cuesta 481.95.']] }, [
        ['Haz tu cuenta primero: sin IVA es 595 entre 1.19.', {}, '$595 \\div 1.19 = 500$'],
        ['El primer paso es cierto: el IVA es del 19 %.', { luz: [0], nota: { 0: 'bien' } }],
        ['Aquí saca el 19 % de 595, que ya trae IVA: la base está mal.', { luz: [1], nota: { 1: 'error' } }],
        ['Los pasos tres y cuatro hacen bien su cuenta, pero arrastran el error.', { luz: [2, 3], nota: { 2: 'arrastra', 3: 'arrastra' } }],
        ['El error está donde nace, no donde se nota.', { luz: [1] }],
      ], 'Busca el primer paso que falla: los siguientes solo lo arrastran.'),
      xpHaz('hoja', 'Se deben 500 mil al 2 % mensual y se paga una cuota de 80 mil. Subraya el paso **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Interés del mes: 2 % de 500 = 10.'], ['Abono a la deuda: 80 − 10 = 70.'], ['Deuda nueva: 500 − 80 = 420.'], ['El mes siguiente el interés será menor.']], pista: 'Solo el abono baja la deuda; el interés no.' }, 'La deuda nueva es $500 - 70 = 430$.')],
    cierre: 'Cada porcentaje es un multiplicador; para quitar el IVA se divide, y solo el abono baja la deuda.',
  });
}
;
//#archivo js/explora-icf-ma-10.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Parábola y = −(x − 2)(x − 10)/4 con eje e y vértice v; c enciende los ceros.
  const para = (v, K) => { const X = x => 30 + x * 23, Y = y => 140 - y * 26; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => -(x - 2) * (x - 10) / 4, X, Y, 2, 10) + K.f(v.c, K.c(X(2), 140, 5, 'fF') + K.c(X(10), 140, 5, 'fF') + K.t(X(2), 158, 2, 's') + K.t(X(10), 158, 10, 's')) + K.f(v.e, K.l(X(6), 20, X(6), 140, 'lg d') + K.t(X(6), 158, 6, 's')) + K.f(v.v, K.c(X(6), Y(4), 6, 'fg') + K.t(X(6) + 14, Y(4) - 6, '4', 's', 'start')); };
  // Barras que multiplican por k.
  const expo = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 5; i++) { const q = v.k > 1 ? 4 * v.k ** i : 128 * v.k ** i; h += K.f(v.n - i + 1, K.r(34 + i * 48, 150 - Math.min(132, q), 34, Math.min(132, q), 'fa', 2) + K.t(51 + i * 48, 166, i, 's tm')); } return h + K.t(170, 16, v.t, 'ta'); };
  // Onda con media m y amplitud a; q enciende el periodo.
  const onda = (v, K) => { const X = x => 24 + x * 24, Y = y => 140 - y * 10; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => 6 + 4 * Math.sin(x * Math.PI / 3), X, Y, 0, 12) + K.f(v.m, K.l(24, Y(6), 320, Y(6), 'lg d') + K.t(330, Y(6) + 4, 6, 's tg')) + K.f(v.a, K.l(X(1.5), Y(6), X(1.5), Y(10), 'lo gr') + K.t(X(1.5) + 8, Y(8) + 4, 4, 's', 'start')) + K.f(v.q, K.l(X(1.5), 24, X(7.5), 24, 'la') + K.t(X(4.5), 18, 'periodo 6', 's ta')) + K.t(170, 162, v.t, 's tm'); };
  // Máquina: entra x, sale y.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r, 'b') + K.l(40, 70, 112, 70, 'gr') + K.l(228, 70, 300, 70, 'gr') + K.t(70, 60, Math.round(v.x), 'b') + K.f(v.s, K.t(268, 60, Math.round(v.y), 'b')) + K.t(170, 130, v.t, 'ta');
  const c01 = x => Math.max(0, Math.min(1, x));
  // y = x² − 7x + 12: un punto baja por la curva hasta donde la altura es cero.
  const ceros = (v, K) => {
    const X = x => 40 + (x - 1) * 54, Y = y => 134 - y * 14, f = x => x * x - 7 * x + 12, x = v.x;
    let h = K.t(170, 20, 'y = x² − 7x + 12', 'b') + K.f(v.f, K.t(170, 44, '= (x − 3)(x − 4)', 'b tg'));
    h += K.l(24, 134, 316, 134, 'lm') + K.f(v.a, K.l(24, 134, 316, 134, 'lg gr') + K.t(318, 154, 'altura 0', 's tg', 'end'));
    [1, 2, 3, 4, 5].forEach(i => { h += K.t(X(i), 154, i, (i === 3 && v.p > 0.5) || (i === 4 && v.c > 0.5) ? 'b tg' : 's tm'); });
    h += curva(K, f, X, Y, 1.2, 5.8) + K.f(v.p, K.c(X(3), 134, 6, 'fF')) + K.f(v.c, K.c(X(4), 134, 6, 'fF'));
    h += K.l(X(x), 134, X(x), Y(f(x)), 'la gr') + VV.punto(X(x), Y(f(x)), 'fA', 5);
    h += K.f(c01(v.f * (1 - 2 * v.p)), K.t(170, 188, '3 · 4 = 12   y   3 + 4 = 7', 'ta'));
    const cero = q => (Math.abs(q) < 0.005 ? 'fg' : 'fc');
    h += K.f(c01(2 * v.p - 1), VV.chip(62, 182, `x − 3 = ${K.sig(x - 3)}`, cero(x - 3)) + VV.chip(174, 182, `x − 4 = ${K.sig(x - 4)}`, cero(x - 4)) + VV.chip(284, 182, `y = ${K.sig(f(x))}`, cero(f(x))));
    return h + K.f(v.s, K.t(170, 216, 'x − 3 = 0 cuando x = 3, no −3', 's tf'));
  };
  // El signo de x²: la parábola se voltea; después, el ingreso p(40 − p) con sus ceros y su máximo.
  const abre = (v, K) => {
    const a = v.a, antes = c01(1 - 2 * v.i), luego = c01(2 * v.i - 1);
    let h = '';
    h += K.f(antes, K.t(170, 22, `y = ${K.sig(Math.round(a * 10) / 10)}x²`, 'b') + K.l(34, 118, 306, 118, 'lm') +
      curva(K, x => a * x * x, x => 170 + x * 40, y => 118 - y * 9, -2, 2, a < 0 ? 'lg gr' : 'la gr') + K.c(170, 118, 6, 'fF') +
      VV.flecha(58, 118, 58, 118 - a * 30, a < 0 ? 'lg gr' : 'la gr', { fluye: true }) +
      K.f(Math.abs(a) / 1.5, VV.chip(170, a > 0 ? 144 : 92, a > 0 ? 'mínimo' : 'máximo', a > 0 ? 'fa' : 'fg')));
    const X = p => 40 + p * 6.5, Y = y => 180 - y * 0.31, I = p => p * (40 - p);
    let g = K.t(170, 22, 'p(40 − p) = 40p − p²', 'b') + K.l(28, 180, 316, 180, 'lm') + K.t(318, 198, 'p', 's tm', 'end');
    if (v.q > 0.02) g += curva(K, I, X, Y, 0, 40 * v.q, 'lg gr');
    g += K.t(X(0), 198, '0', 's tm') + K.f(v.c, K.c(X(0), 180, 6, 'fF') + K.c(X(40), 180, 6, 'fF') + K.t(X(40), 198, '40', 's') +
      K.l(X(20), Y(400), X(20), 180, 'la d') + K.t(X(20), 198, '20', 's ta') + K.t(170, 216, 'mitad de 0 y 40', 's tm'));
    g += K.f(v.m, K.l(X(v.p), 180, X(v.p), Y(I(v.p)), 'la gr') + VV.punto(X(v.p), Y(I(v.p)), 'fA', 5) + K.f(c01((v.p - 17) / 3), K.t(170, 41, 'máximo: 400', 's tg')));
    return h + K.f(luego, g);
  };
  // Escalera de potencias: el logaritmo cuenta los saltos.
  const escalones = (v, K) => {
    const B = { dos: ['1', '2', '4', '8', '16', '32'], diez: ['1', '10', '…', '1 000', '10 000'], gran: ['1', '10', '…', '…', '…', '10⁵', '10⁶'] }[v.b];
    const gap = B.length > 6 ? 46 : 56, X = i => 170 + (i - (B.length - 1) / 2) * gap, por = v.b === 'dos' ? '×2' : '×10', fin = Math.round(v.n + v.m);
    let h = K.t(170, 24, v.r, 'tm');
    B.forEach((s, i) => { h += K.r(X(i) - 21, 92, 42, 36, i === fin ? 'fg' : i < fin ? 'fa' : 'fc', 8) + K.t(X(i), 115, s, 's'); });
    for (let k = 0; k < B.length - 1; k++) {
      const f = c01(v.n + v.m - k), oro = k >= Math.round(v.n);
      h += K.f(f, `<path class="xl ${oro ? 'lg' : 'la'} gr" d="M${K.n(X(k))} 84 Q${K.n(X(k) + gap / 2)} 52 ${K.n(X(k + 1))} 84"/>` + K.t(X(k) + gap / 2, 56, por, oro ? 's tg' : 's ta'));
    }
    return h + K.f(c01(fin), K.t(170, 154, fin === 1 ? '1 salto' : `${fin} saltos`, 's tm')) + K.t(170, 188, v.t, 'b ta');
  };
  // Un punto que gira: su altura es el seno.
  const giro = (v, K) => {
    const cx = 96, cy = 112, R = 72, q = K.at(cx, cy, R, v.g), s = Math.sin(v.g * Math.PI / 180), y = cy - R * s;
    let h = K.arc(cx, cy, R, 0, 360, 'lm') + K.l(14, cy, 182, cy, 'lm') + K.l(cx, cy, q[0], q[1], 'la gr') + K.arc(cx, cy, 18, 0, v.g % 360, 'la');
    h += K.f(v.h, K.l(q[0], cy, q[0], q[1], 'lg gr') + K.l(q[0], q[1], 232, y, 'lg d')) + VV.punto(q[0], q[1], 'fA', 6) + K.t(cx, 210, `${Math.round(v.g)}°`, 'b ta');
    h += K.l(240, cy - R, 240, cy + R, 'lm') + K.t(256, cy - R + 4, '1', 's tm', 'start') + K.t(256, cy + 4, '0', 's tm', 'start') + K.t(256, cy + R + 4, '−1', 's tm', 'start');
    h += K.f(v.h, K.r(233, Math.min(cy, y), 14, Math.abs(cy - y), 'fg', 3) + K.t(292, 102, 'seno', 's tm') + K.t(292, 128, K.sig(Math.round(s * 100) / 100 || 0), 'b tg'));
    return h + K.f(v.r, K.l(190, cy - R, 250, cy - R, 'lf d') + K.l(190, cy + R, 250, cy + R, 'lf d') + K.t(292, 30, 'tope: 1', 's tf') + K.t(292, 206, 'fondo: −1', 's tf'));
  };
  // Máquina con límites: lo que puede entrar y lo que puede salir, sobre la recta.
  const entra = (v, K) => {
    const X = x => 40 + (x + 3) * 26;
    let h = K.t(170, 20, v.h, 'ta') + K.r(112, 38, 116, 56, 'fa', 10) + K.t(170, 72, v.r, 'b') + VV.chip(46, 66, v.e, v.m > 0.5 ? 'ff' : 'fc') +
      VV.flecha(88, 66, 108, 66, 'lm', { fluye: true });
    h += K.f(v.m, K.l(90, 40, 104, 54, 'lf gr') + K.l(104, 40, 90, 54, 'lf gr'));
    if (v.s) h += VV.flecha(232, 66, 262, 66, 'la', { fluye: true }) + VV.chip(290, 66, v.s, 'fg');
    h += K.l(26, 142, 332, 142, 'lm');
    for (let i = -3; i <= 8; i++) h += K.l(X(i), 138, X(i), 146, 'lm') + K.t(X(i), 166, K.sig(i), 's tm');
    h += K.f(v.l, K.l(X(v.lo), 142, 332, 142, 'la gr'));
    h += K.f(v.o, K.c(X(7), 142, 7, 'fop') + `<circle class="xl lf gr" cx="${X(7)}" cy="142" r="7"/>`) + K.f(v.c, K.c(X(v.lo), 142, 7, 'fA'));
    for (let i = 0; i <= 8; i++) h += K.f(c01(v.d * 9 - i), K.c(X(i), 142, 6, 'fA'));
    h += K.f(v.z, [0.5, -2].map(x => K.l(X(x) - 6, 120, X(x) + 6, 132, 'lf gr') + K.l(X(x) + 6, 120, X(x) - 6, 132, 'lf gr')).join(''));
    return h + K.t(170, 198, v.t, 'tg');
  };
  // y = 2x − 10 y sus dos cortes.
  const cortes = (v, K) => {
    const X = x => 70 + x * 30, Y = y => 70 - y * 10, p = v.p;
    let h = K.l(30, 70, 316, 70, 'lm') + K.l(70, 10, 70, 194, 'lm') + K.t(320, 62, 'x', 's tm') + K.t(58, 18, 'y', 's tm') + K.t(240, 150, 'y = 2x − 10', 'b ta');
    h += K.f(v.a, K.l(70, 10, 70, 194, 'lg gr') + K.c(X(0), Y(-10), 6, 'fg') + K.t(82, 178, '(0, −10)', 's tg', 'start'));
    h += K.f(v.b, K.l(30, 70, 316, 70, 'lf gr'));
    if (v.l > 0.02) h += K.l(X(0), Y(-10), X(8 * v.l), Y(16 * v.l - 10), 'la gr');
    h += K.f(v.b, VV.punto(X(p), Y(2 * p - 10), 'fF', 5)) + K.f(c01(p - 4), K.t(212, 58, '(5, 0)', 's tf', 'end'));
    return h + K.t(170, 216, v.t, 'ta');
  };

  // Trayectorias sobre la figura (spec 2026-12-03-ma-interactiva): un campo con suelo. Se arrastra el punto más alto del salto,
  // los pies de la curva y los instantes de una pelota.
  const arcoT = (K, f, X, Y, a, b, cls) => (b - a < 0.01 ? '' : K.pl(Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return [X(x), Y(f(x))]; }), cls));
  const suelo = (K, X, y, a, b, paso = 1) => { let s = K.l(16, y, 324, y, 'gr'); for (let x = a; x <= b; x += paso) s += K.l(X(x), y, X(x), y + 6, 'lm') + K.t(X(x), y + 20, String(x).replace('-', '−'), 's tm'); return s; };
  const salto = (v, K) => {
    const X = x => 30 + x * 30, Y = y => 150 - y * 24, f = x => 4 * (1 - ((x - v.x) / (v.x - 1)) ** 2), cae = 2 * v.x - 1;
    return suelo(K, X, 150, 0, 9) + K.l(X(7), 150, X(7), 124, 'lm') + K.p([[X(7), 124], [X(7) + 13, 129], [X(7), 134]], cae === 7 ? 'fo' : 'fG') + K.c(X(1), 150, 5, 'fA')
      + arcoT(K, f, X, Y, 1, v.x, 'la gr') + arcoT(K, f, X, Y, v.x, Math.min(cae, 9.6), 'la d') + K.l(X(v.x), 150, X(v.x), Y(4), 'lg d');
  };
  const pies = (v, K) => {
    const X = x => 185 + x * 22, Y = y => 56 - y * 3.4, f = x => (x - v.a) * (x - v.b);
    return suelo(K, X, 56, -7, 5) + arcoT(K, f, X, Y, v.a, v.b, 'la gr') + arcoT(K, f, X, Y, v.a - 0.8, v.a, 'la d') + arcoT(K, f, X, Y, v.b, v.b + 0.8, 'la d') + K.t(170, 22, 'y = (x − 2)(x + 5)', 'ta');
  };
  const tiempos = (v, K) => {
    const X = t => 40 + t * 34, Y = h => 156 - Math.max(0, h) * 2.4, h = t => -5 * t * t + 30 * t;
    const bola = (t, cls, et) => K.l(X(t), 156, X(t), Y(h(t)), `${cls === 'fG' ? 'lg' : 'la'} d`) + K.c(X(t), Y(h(t)), 8, cls) + K.t(X(t), Y(h(t)) - 14, et, `s ${cls === 'fG' ? 'tg' : 'ta'}`);
    return suelo(K, X, 156, 0, 8) + K.t(312, 192, 'segundos', 's tm', 'end') + bola(v.m, 'fG', 'más alto') + bola(v.c, 'fA', 'cae');
  };

  xpLec('icf-ma-curvas-1', [
    ['Simetría',
      xpMira('dibujo', 'Empecemos por la idea: la parábola es **simétrica** y su vértice está en el medio.', { dib: para, v: { c: 0, e: 0, v: 0 }, alto: 168 }, [
        ['Un chorro sube y baja dibujando esta curva.', {}],
        ['Sale en dos y cae en diez.', { c: 1 }],
        ['El eje está a mitad de camino.', { e: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['Ahí está el punto más alto.', { v: 1 }],
        ['En el eje está dónde; en la altura, cuánto.', {}],
      ], 'El eje está entre dos puntos de igual altura.'),
      xpHaz('dibujo', 'Un salto empieza en **1 m** y debe caer en la bandera, en **7 m**. Arrastra el **punto más alto** de lado: la bajada es el espejo de la subida.', { dib: salto, v: { x: 2 }, metas: { x: 4 }, alto: 180,
        manijas: [{ k: 'x', min: 2, max: 8, paso: 1, cara: 'h', en: v => [30 + v.x * 30, 54], de: x => (x - 30) / 30 }],
        lee: v => `sube en $${v.x - 1}$ m, baja en otros $${v.x - 1}$: cae en $${2 * v.x - 1}$`, dice: () => 'Busca la mitad entre 1 y 7.' }, '$\\tfrac{1 + 7}{2} = 4$: el eje está en la mitad, a 3 de la salida y a 3 de la caída.')],
    ['Los ceros',
      xpMira('dibujo', 'Segunda idea: los **ceros** salen de escribirla como **producto**.', { dib: ceros, v: { x: 1.3, a: 0, f: 0, p: 0, c: 0, s: 0 }, alto: 228 }, [
        ['Se busca dónde la altura es cero.', { a: 1, x: 2 }],
        ['Multiplicados dan doce; sumados, siete.', { f: 1, x: 2.5 }],
        ['Un producto es cero si un factor es cero.', { p: 1, x: 3 }],
        ['Por eso hay dos cortes.', { c: 1, x: 4 }],
        ['Cuidado con el signo: x − 3 es cero cuando x vale 3.', { s: 1, x: 3 }],
      ], 'Producto igual a 0: alguno de los dos es 0.'),
      xpHaz('dibujo', 'La curva es $y = (x - 2)(x + 5)$. Arrastra sus dos pies a los **ceros**: los lugares donde vale 0.', { dib: pies, v: { a: -1, b: 1 }, metas: { a: -5, b: 2 }, alto: 190,
        manijas: [{ k: 'a', min: -7, max: 5, paso: 1, cara: 'h', en: v => [185 + v.a * 22, 56], de: x => (x - 185) / 22, limita: v => v.a < v.b }, { k: 'b', min: -7, max: 5, paso: 1, cara: 'h', en: v => [185 + v.b * 22, 56], de: x => (x - 185) / 22, limita: v => v.a < v.b }],
        lee: v => `en $${v.a}$ vale $${(v.a - 2) * (v.a + 5)}$ · en $${v.b}$ vale $${(v.b - 2) * (v.b + 5)}$`, dice: () => 'Mira qué x hace 0 cada paréntesis.' }, '$x + 5 = 0$ da $-5$; $x - 2 = 0$ da 2.')],
    ['Máximo o mínimo',
      xpMira('dibujo', 'Tercera idea: el **signo** de x² dice hacia dónde **abre**.', { dib: abre, v: { a: 0.2, i: 0, q: 0, c: 0, m: 0, p: 0 }, alto: 224 }, [
        ['Positivo: abre hacia arriba, hay mínimo.', { a: 2 }],
        ['Negativo: abre hacia abajo, hay máximo.', { a: -2 }],
        ['Aquí, al multiplicar, queda menos p al cuadrado.', { i: 1, q: 1 }],
        ['Sus ceros son cero y cuarenta.', { c: 1 }, '$\\tfrac{0 + 40}{2} = 20$'],
        ['El máximo se halla reemplazando.', { m: 1, p: 20 }, '$20 \\cdot 20 = 400$'],
      ], 'Ceros, mitad y reemplazo.'),
      xpHaz('hoja', 'Subraya la que tiene **máximo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['y = x² − 9'], ['y = 9 − x²'], ['y = (x + 9)²']], pista: 'Busca el x² negativo.' }, 'Con $-x^2$ abre hacia abajo.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La altura de una pelota es $h = -5t^2 + 30t$. Arrastra un punto al instante en que está **más alto** y el otro al instante en que **cae** al suelo.', { dib: tiempos, v: { m: 1, c: 4 }, metas: { m: 3, c: 6 }, alto: 200,
        manijas: [{ k: 'm', min: 0, max: 6, paso: 1, cara: 'h', en: v => [40 + v.m * 34, 156 - Math.max(0, -5 * v.m * v.m + 30 * v.m) * 2.4], de: x => (x - 40) / 34 }, { k: 'c', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + v.c * 34, 156 - Math.max(0, -5 * v.c * v.c + 30 * v.c) * 2.4], de: x => (x - 40) / 34 }],
        lee: v => `$h(${v.m}) = ${-5 * v.m * v.m + 30 * v.m}$ · $h(${v.c}) = ${-5 * v.c * v.c + 30 * v.c}$`, dice: () => 'Vale 0 al salir y al caer; lo más alto está en medio.' }, '$-5t(t - 6) = 0$: cae en 6 y el eje es 3, donde llega a 45 m.')],
  ], 'Simetría, ceros y signo.');

  xpLec('icf-ma-curvas-2', [
    ['Por lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en una exponencial cada paso **multiplica** por lo mismo.', { dib: expo, v: { n: 0, k: 2, t: 'por 2' }, alto: 176 }, [
        ['Se empieza con cuatro.', {}],
        ['Cada paso duplica lo que hay.', { n: 2 }],
        ['Al principio parece poco.', { n: 3 }],
        ['Después se dispara hacia arriba.', { n: 5 }, '$4 \\cdot 2^5 = 128$'],
        ['Eso no lo hace una recta.', {}],
      ], 'Inicio por base a la x.'),
      xpHaz('fichas', 'y = 5 · 3ˣ. Pon el valor en x = 0 y en x = 2.', { slots: fila('x = 0', 'x = 2'), fichas: ['5', '45', '0', '30', '15'], meta: ['5', '45'], alto: 96, pista: 'Todo número no cero a la cero es 1.' }, '$5 \\cdot 1 = 5$ y $5 \\cdot 9 = 45$.')],
    ['También baja',
      xpMira('dibujo', 'Segunda idea: con base entre **0 y 1** baja, sin llegar a **0**.', { dib: expo, v: { n: 0, k: 0.5, t: 'por 0.5' }, alto: 176 }, [
        ['Hay ciento veintiocho gramos.', {}],
        ['Cada hora queda la mitad.', { n: 1 }],
        ['Y la mitad de la mitad.', { n: 2 }, '$128 \\cdot 0.5^2 = 32$'],
        ['Cada vez baja menos.', { n: 4 }],
        ['Se acerca a cero y no llega.', { n: 5 }],
      ], 'Perder 20 % es quedar con 0.8.'),
      xpHaz('fichas', 'Cada año se pierde el 25 %. Pon por cuánto se multiplica y lo que queda de 80 en un año.', { slots: fila('por', 'queda'), fichas: ['0.75', '60', '0.25', '20', '55'], meta: ['0.75', '60'], alto: 96, pista: 'Piensa en la parte que queda.' }, '$80 \\cdot 0.75 = 60$.')],
    ['El logaritmo',
      xpMira('dibujo', 'Tercera idea: el **logaritmo** pregunta por el **exponente**.', { dib: escalones, v: { n: 0, m: 0, b: 'dos', r: 'base 2: cada salto multiplica', t: '' }, alto: 204 }, [
        ['A qué exponente se eleva dos para dar ocho.', { n: 3, t: 'log₂ 8 = 3' }],
        ['En base diez cuenta los ceros.', { n: 4, b: 'diez', r: 'base 10: cada salto multiplica', t: 'log₁₀ 10 000 = 4' }],
        ['Al multiplicar, los exponentes se suman.', { n: 3, m: 2, b: 'dos', r: 'base 2: cada salto multiplica', t: '3 + 2 = 5' }],
        ['Es la misma cuenta, vista de otro modo.', { t: '8 · 4 = 32 = 2⁵' }],
        ['Por eso sirve para números enormes.', { n: 6, m: 0, b: 'gran', r: 'base 10: cada salto multiplica', t: 'log₁₀ 1 000 000 = 6' }],
      ], 'El logaritmo es el exponente que falta.'),
      xpHaz('fichas', 'Pon log₂ 64 y log₁₀ 100.', { slots: fila('log₂ 64', 'log₁₀ 100'), fichas: ['6', '2', '32', '10', '8'], meta: ['6', '2'], alto: 96, pista: 'Pregunta por el exponente.' }, '$2^6 = 64$ y $10^2 = 100$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un video tiene 100 vistas y se triplica cada día. Subraya el día en que pasa de 2 500.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Día 2'], ['Día 3'], ['Día 8']], pista: 'Multiplica por 3 día tras día.' }, '300, 900, 2 700.')],
  ], 'Multiplicar, bajar sin llegar y buscar el exponente.');

  xpLec('icf-ma-curvas-3', [
    ['Se repite',
      xpMira('dibujo', 'Empecemos por la idea: el **periodo** es lo que tarda en **repetirse**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: '' }, alto: 170 }, [
        ['Este nivel sube y baja.', {}],
        ['De una cresta a la siguiente hay un periodo.', { q: 1 }],
        ['Pasado ese tiempo hace lo mismo.', { t: 'se repite cada 6' }],
        ['De cresta a valle hay medio periodo.', {}],
        ['Con el periodo se sabe lo que pasará.', {}],
      ], 'De cresta a cresta: un periodo.'),
      xpHaz('fichas', 'Un péndulo hace 10 idas y vueltas en 40 s. Pon el periodo y el tiempo de cresta a valle.', { slots: fila('periodo', 'medio'), fichas: ['4', '2', '10', '40', '8'], meta: ['4', '2'], alto: 96, pista: 'Divide el tiempo entre las repeticiones.' }, '$40 \\div 10 = 4$ y la mitad, 2.')],
    ['Centro y amplitud',
      xpMira('dibujo', 'Segunda idea: la **amplitud** se mide desde la **línea media**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: 'de 2 a 10' }, alto: 170 }, [
        ['Va de dos a diez.', {}],
        ['La línea media está en seis.', { m: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['De ahí al máximo hay cuatro.', { a: 1 }, '$10 - 6 = 4$'],
        ['De mínimo a máximo hay dos amplitudes.', {}],
        ['Se escribe seis más cuatro por el seno.', { t: 'y = 6 + 4 sen(…)' }],
      ], 'Centro más y menos amplitud.'),
      xpHaz('fichas', 'Una onda va de 5 a 25. Pon la línea media y la amplitud.', { slots: fila('media', 'amplitud'), fichas: ['15', '10', '20', '30', '5'], meta: ['15', '10'], alto: 96, pista: 'Busca el centro primero.' }, '$\\tfrac{5 + 25}{2} = 15$ y $25 - 15 = 10$.')],
    ['El seno',
      xpMira('dibujo', 'Tercera idea: el **seno** es la **altura** de un punto que gira: de **−1 a 1**.', { dib: giro, v: { g: 0, h: 0, r: 0 }, alto: 220 }, [
        ['Empieza a la derecha, sin altura.', { h: 1 }],
        ['A los treinta grados sube la mitad.', { g: 30 }],
        ['En lo más alto vale uno.', { g: 90 }],
        ['Abajo vale menos uno.', { g: 270 }],
        ['Nunca pasa de ahí.', { g: 450, r: 1 }],
      ], 'El seno va de −1 a 1.'),
      xpHaz('hoja', 'Subraya el valor que el seno **no** puede tener.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.3'], ['−1'], ['1.2']], pista: 'Va de −1 a 1.' }, '1.2 se sale.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un resorte: y = 8 + 3 sen(…). Pon el máximo y el mínimo.', { slots: fila('máximo', 'mínimo'), fichas: ['11', '5', '8', '3', '24'], meta: ['11', '5'], alto: 96, pista: 'El seno llega a 1 y a −1.' }, '$8 + 3$ y $8 - 3$.')],
  ], 'Periodo, centro con amplitud y seno.');

  xpLec('icf-ma-curvas-4', [
    ['Una sola salida',
      xpMira('dibujo', 'Empecemos por la idea: en una **función** cada entrada tiene **una sola** salida.', { dib: maq, v: { r: '2x + 1', x: 3, y: 7, s: 0, t: '' }, alto: 146 }, [
        ['A la máquina entra un tres.', {}],
        ['Sale un siete, siempre.', { s: 1 }, '$2 \\cdot 3 + 1 = 7$'],
        ['Dos entradas pueden dar la misma salida.', { r: 'x²', x: -3, y: 9, t: '3 y −3 dan 9' }],
        ['Pero una entrada no puede dar dos.', { t: 'una entrada, una salida' }],
        ['Si da dos, no es función.', {}],
      ], 'Una entrada, una salida.'),
      xpHaz('hoja', 'Subraya la que **no** es función.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(1, 5), (2, 5)'], ['(3, 1), (3, 2)'], ['(0, 0), (4, 8)']], pista: 'Busca una entrada repetida.' }, 'El 3 tiene dos salidas.')],
    ['Dominio y rango',
      xpMira('dibujo', 'Segunda idea: **dominio**, lo que puede entrar; **rango**, lo que puede salir.', { dib: entra, v: { h: 'dominio: lo que puede entrar', r: '1 ÷ (x − 7)', e: 'x = 5', s: '', m: 0, lo: -3, l: 0, o: 0, c: 0, d: 0, z: 0, t: '' }, alto: 208 }, [
        ['No se puede dividir entre cero.', { e: 'x = 7', m: 1, l: 1, o: 1, t: 'x = 7 no entra' }],
        ['Ni sacar raíz cuadrada de un negativo.', { r: '√(x − 1)', e: 'x = 0', lo: 1, o: 0, c: 1, t: 'entran desde 1' }],
        ['Un cuadrado nunca es negativo.', { h: 'rango: lo que puede salir', r: 'x²', e: 'x = −1', s: '1', m: 0, lo: 0, t: 'salen desde 0' }],
        ['El contexto también pone límites.', { h: 'el contexto pone límites', r: 'boletas', e: '0, 1, 2…', s: '', l: 0, c: 0, d: 1, t: 'solo 0, 1, 2, 3…' }],
        ['No hay media boleta ni menos dos.', { z: 1, t: 'ni media boleta ni −2' }],
      ], 'Entra: dominio. Sale: rango.'),
      xpHaz('hoja', 'Subraya el valor que **no** puede entrar en 8 ÷ (x + 2).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['−2'], ['0'], ['2']], pista: 'Busca cuál hace 0 el denominador.' }, '$-2 + 2 = 0$.')],
    ['Cortes',
      xpMira('dibujo', 'Tercera idea: sobre un eje, la **otra** coordenada es **0**.', { dib: cortes, v: { l: 0, a: 0, b: 0, p: 0, t: '' }, alto: 226 }, [
        ['Tomemos y igual a dos x menos diez.', { l: 1 }],
        ['En el eje y, la x es cero.', { a: 1, t: 'eje y: x = 0' }, '$2 \\cdot 0 - 10 = -10$'],
        ['En el eje x, la y es cero.', { b: 1, p: 2.5, t: 'eje x: y = 0' }, '$0 = 2x - 10$'],
        ['Se despeja: x es cinco.', { p: 5 }],
        ['Son dos cuentas distintas, una por eje.', { t: 'x = 0 da un corte; y = 0, el otro' }],
      ], 'Eje y: x = 0. Eje x: y = 0.'),
      xpHaz('fichas', 'y = 3x + 12. Pon el corte con el eje y y con el eje x.', { slots: fila('eje y', 'eje x'), fichas: ['12', '−4', '4', '3', '−12'], meta: ['12', '−4'], alto: 96, pista: 'Cambia por 0 la x y después la y.' }, 'Con $x = 0$, 12; con $y = 0$, $-4$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un taxi cobra 5 + 2k (miles) por k kilómetros, hasta 30 km. Subraya el **rango**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['De 0 a 30'], ['De 0 a 65'], ['De 5 a 65']], pista: 'Halla el menor y el mayor cobro.' }, 'Con 0 km, 5; con 30, 65.')],
  ], 'Una salida, lo que entra y sale, y los cortes.');
}
;
//#archivo js/explora-icf-ma-10-pasos.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano, las
// potencias y lo que se repite hasta las gráficas, tablas y expresiones que el examen pide reconocer.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Puntos de y = x²: aparecen n de la lista; c une la curva.
  const PX = [0, 1, 2, 3, -1, -2, -3];
  const cuadrado = (v, K) => {
    const X = x => 170 + x * 40, Y = y => 170 - y * 16;
    let h = K.l(40, Y(0), 300, Y(0), 'lm') + K.l(170, 16, 170, Y(0), 'lm');
    for (let i = -3; i <= 3; i++) if (i) h += K.t(X(i), Y(0) + 16, String(i).replace('-', '−'), 's tm');
    h += K.f(v.c, curva(K, x => x * x, X, Y, -3, 3));
    PX.slice(0, Math.round(v.n)).forEach(x => { h += K.c(X(x), Y(x * x), 5, 'fF') + K.t(X(x) + (x < 0 ? -9 : 9), Y(x * x) - 6, x * x, 's', x < 0 ? 'end' : 'start'); });
    return h;
  };
  // Balón h = −t² + 8t: c los ceros, e el eje, v el vértice.
  const balon = (v, K) => {
    const X = t => 40 + t * 30, Y = h => 160 - h * 8;
    return K.l(30, 160, 300, 160, 'lm') + curva(K, t => -t * t + 8 * t, X, Y, 0, 8) +
      K.f(v.c, K.c(X(0), 160, 5, 'fF') + K.c(X(8), 160, 5, 'fF') + K.t(X(0), 178, '0 s', 's') + K.t(X(8), 178, '8 s', 's')) +
      K.f(v.e, K.l(X(4), 26, X(4), 160, 'lg d') + K.t(X(4), 178, '4 s', 's tg')) +
      K.f(v.v, K.c(X(4), Y(16), 6, 'fg') + K.t(X(4) + 12, Y(16) + 4, '16 m', 'b', 'start'));
  };
  // Cuatro gráficas pequeñas (altura contra tiempo, en 0..1); n: rótulo de cada una.
  const GR = [t => 3.6 * t * (1 - t), t => 0.3 + 2.1 * t - 2.4 * t * t, t => 0.3 - t + 1.2 * t * t, t => 0.3 - 0.3 * t];
  const graficas = (v, K) => GR.map((f, i) => {
    const ox = 14 + (i % 2) * 166, oy = 10 + Math.floor(i / 2) * 92, X = t => ox + 20 + t * 126, Y = h => oy + 72 - h * 60;
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.l(ox + 20, oy + 72, ox + 150, oy + 72, 'lm') + K.l(ox + 20, oy + 8, ox + 20, oy + 72, 'lm') +
      curva(K, f, X, Y, 0, 1) + K.t(ox + 14, oy + 24, 'ABCD'[i], 'b') + K.t(ox + 148, oy + 20, (v.n || [])[i] || '', 's tm', 'end');
  }).join('') + K.t(170, 206, v.t || '', 'ta');
  // Rueda de radio 10 m (70 px): cabina en el ángulo g; h dibuja su altura sobre el centro.
  const rueda = (v, K) => {
    const q = K.at(110, 100, 70, v.g);
    return K.arc(110, 100, 70, 0, 360, 'lm') + K.l(30, 100, 290, 100, 'lr') + K.l(110, 100, q[0], q[1], 'la gr') + K.c(q[0], q[1], 8, 'fa') +
      K.f(v.h, K.l(q[0], q[1], q[0], 100, 'lg d')) + K.l(250, 100, 250, q[1], 'lo gr') + K.c(250, q[1], 5, 'fF') + K.t(262, q[1] + 4, v.r || '', 's', 'start') +
      K.t(110, 190, v.t || '', 'ta');
  };
  // Marea y = 3 + 2 sen(2πt/12), de 0 a 12 h: m línea media, a amplitud, h medio periodo, q periodo.
  const marea = (v, K) => {
    const X = t => 30 + t * 22, Y = y => 150 - y * 22;
    return K.l(30, 150, 300, 150, 'lm') + [0, 3, 6, 9, 12].map(t => K.t(X(t), 166, `${t} h`, 's tm')).join('') + curva(K, t => 3 + 2 * Math.sin(t * Math.PI / 6), X, Y, 0, 12) +
      K.f(v.m, K.l(30, Y(3), 300, Y(3), 'lg d') + K.t(306, Y(3) + 4, '3', 's tg', 'start')) +
      K.f(v.a, K.l(X(3), Y(3), X(3), Y(5), 'lo gr') + K.t(X(3) + 8, Y(4) + 4, '2', 's', 'start')) +
      K.f(v.h, K.l(X(3), 22, X(9), 22, 'lg') + K.t(X(6), 16, 'medio periodo: 6 h', 's tg')) +
      K.f(v.q, K.l(X(0), 34, X(12), 34, 'la') + K.t(X(6), 46, 'periodo: 12 h', 's ta'));
  };
  // Máquina: entra x, sale y con la regla r.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r || '', 'b') + K.ar(40, 70, 112, 70, 'gr') + K.ar(228, 70, 300, 70, 'gr') +
    K.t(70, 60, String(Math.round(v.x)), 'b') + K.f(v.s, K.t(268, 60, String(Math.round(v.y)), 'b')) + K.t(170, 132, v.t || '', 'ta');
  // Tanque V = 500 − 25t: e el inicio, c el final, d el dominio y el rango.
  const tanque = (v, K) => {
    const X = t => 50 + t * 12, Y = q => 160 - q * 0.26;
    return K.l(50, 160, 300, 160, 'lm') + K.l(50, 20, 50, 160, 'lm') + K.l(X(0), Y(500), X(20), Y(0), 'la gr') +
      K.f(v.e, K.c(X(0), Y(500), 6, 'fF') + K.t(34, Y(500) + 4, '500 L', 's tm', 'end')) +
      K.f(v.c, K.c(X(20), Y(0), 6, 'fF') + K.t(X(20), 178, '20 min', 's tm')) +
      K.f(v.d, K.l(X(0), 188, X(20), 188, 'lo gr') + K.t(X(10), 204, 'dominio: 0 a 20 min', 's') + K.l(42, Y(0), 42, Y(500), 'lg gr') + K.t(150, 40, 'rango: 0 a 500 L', 's tg'));
  };
  // Una bacteria que se parte en dos cada hora: cada hija sale del lugar de su madre.
  const bacterias = (v, K) => {
    const X = (L, i) => 76 + (i + 0.5) * 232 / 2 ** L, Y = L => 28 + L * 48;
    let h = '';
    for (let L = 0; L <= 3; L++) {
      const f = L ? Math.max(0, Math.min(1, v.h - L + 1)) : 1;
      if (f <= 0.01) continue;
      let g = K.t(14, Y(L) + 4, `hora ${L}`, 's tm', 'start') + K.t(326, Y(L) + 5, 2 ** L, 'b ta', 'end');
      for (let i = 0; i < 2 ** L; i++) {
        const mx = L ? X(L - 1, Math.floor(i / 2)) : X(0, 0), my = L ? Y(L - 1) : Y(0), x = K.lerp(mx, X(L, i), f), y = K.lerp(my, Y(L), f);
        if (L) g += K.l(mx, my + 12, x, y - 12, 'lm');
        g += `<g class="xv-flota" style="--xd:${K.n(-((i * 7 + L) % 9) / 3)}s">${K.c(x, y, 11, L % 2 ? 'fg' : 'fa')}${K.c(x - 3, y - 2, 2.5, 'fk')}</g>`;
      }
      h += K.f(f, g);
    }
    return h + K.f(v.f, K.t(176, 218, 'y = 2', 'b ta', 'end') + K.t(179, 208, 't', 'tg', 'start'));
  };
  // Dos tablas en barras: sumar lo mismo frente a multiplicar por lo mismo; z aleja la vista hasta el paso 10.
  const crecen = (v, K) => {
    const esc = K.lerp(3.4, 0.066, v.z), base = 150;
    let h = K.t(86, 18, v.a > 0.5 ? 'A: lineal' : 'tabla A', 'ta') + K.t(244, 18, v.b > 0.5 ? 'B: exponencial' : 'tabla B', 'tg');
    [[[3, 6, 9, 12, 30], 12, 'fa', v.a, '+3', 's ta'], [[3, 6, 12, 24, 1536], 182, 'fg', v.b, '×2', 's tg']].forEach(([d, x0, tono, ver, op, cls]) => {
      h += K.l(x0 - 4, base, x0 + 142, base, 'lm');
      d.forEach((q, i) => {
        const f = i < 4 ? Math.max(0, Math.min(1, v.n - i)) : v.z, x = x0 + i * 29, alto = Math.min(q * esc * f, 102);
        h += K.f(f, K.r(x, base - alto, 22, alto, tono, Math.min(3, alto / 2)) + K.t(x + 11, base - alto - 6, q > 999 ? '1 536' : q, 's'));
        if (i < 3) h += K.f(ver * Math.max(0, Math.min(1, v.n - i - 1)), K.t(x + 25.5, 170, op, cls));
      });
      h += K.f(v.z, K.t(x0 + 127, 188, 'paso 10', 's tm'));
    });
    return h + K.t(170, 210, v.t, 'ta');
  };

  xpAmplia('icf-ma-curvas-1', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: el plano y el cuadrado',
        xpMira('dibujo', 'Antes de la parábola: cada punto del plano es una pareja (x, y), y **x²** es x por x.', { dib: cuadrado, v: { n: 0, c: 0 }, alto: 192 }, [
          ['En «Pendiente como razón de cambio» viste que en una recta y sube siempre lo mismo.', {}],
          ['Cada punto es una pareja: cuánto a la derecha y cuánto arriba.', { n: 1 }],
          ['Si y es x por x, con uno da uno y con dos da cuatro.', { n: 3 }, '$1^2 = 1, \\; 2^2 = 4$'],
          ['Los saltos crecen: uno, tres, cinco. No es una recta.', { n: 4 }, '$3^2 = 9$'],
          ['Con negativos da lo mismo: menos dos al cuadrado es cuatro.', { n: 7 }, '$(-2)^2 = 4$'],
          ['Al unir los puntos sale una parábola, simétrica, con su punto más bajo en el centro.', { n: 7, c: 1 }],
        ], 'En y = x² los saltos crecen y la curva es simétrica.'),
        xpHaz('dibujo', 'Para $y = x^2$, sube cada punto a su altura: el de $x = 4$ y el de $x = -5$.', { dib: (v, K) => { const X = x => 170 + x * 28, Y = y => 184 - y * 6; let s = K.l(16, 184, 324, 184, 'gr'); for (let x = -5; x <= 5; x++) s += K.l(X(x), 184, X(x), 190, 'lm') + K.t(X(x), 204, String(x).replace('-', '−'), 's tm'); for (let y = 5; y <= 25; y += 5) s += K.l(X(-5) - 4, Y(y), X(5) + 4, Y(y), 'lr') + K.t(X(5) + 10, Y(y) + 4, y, 's tm', 'start'); if (v.a === 16 && v.b === 25) s += K.pl(Array.from({ length: 41 }, (_, i) => { const x = -5 + i / 4; return [X(x), Y(x * x)]; }), 'lg gr'); return s + K.l(X(4), 184, X(4), Y(v.a), 'la d') + K.l(X(-5), 184, X(-5), Y(v.b), 'la d'); }, v: { a: 0, b: 0 }, metas: { a: 16, b: 25 }, alto: 214,
          manijas: [{ k: 'a', min: 0, max: 25, paso: 1, cara: 'v', en: v => [170 + 4 * 28, 184 - v.a * 6], de: (x, y) => (184 - y) / 6 }, { k: 'b', min: 0, max: 25, paso: 1, cara: 'v', en: v => [170 - 5 * 28, 184 - v.b * 6], de: (x, y) => (184 - y) / 6 }],
          lee: v => `$(4, ${v.a})$ y $(-5, ${v.b})$`, dice: () => 'Multiplica el número por sí mismo; menos por menos da más.' }, '$4 \\cdot 4 = 16$ y $(-5)(-5) = 25$.')],
    ],
    despues: [
      ['Más difícil: tiempo o altura',
        xpMira('dibujo', 'De la misma curva se preguntan **tres** cosas distintas. Un balón: $h = -t^2 + 8t$, en metros y segundos.', { dib: balon, v: { c: 0, e: 0, v: 0 }, alto: 186 }, [
          ['El balón sale del suelo y vuelve a él a los ocho segundos.', { c: 1 }, '$-t(t - 8) = 0$'],
          ['Sube durante la mitad del tiempo: cuatro segundos.', { e: 1 }],
          ['La altura máxima se halla reemplazando ese tiempo.', { v: 1 }, '$-16 + 32 = 16$'],
          ['Trampa: dar el 4 cuando piden la altura, o el 16 cuando piden el tiempo.', {}],
          ['Mira siempre qué pide y en qué unidad: metros o segundos.', {}],
        ], 'Ceros: cuándo sale y cae. Mitad: cuándo está arriba. Reemplazo: qué tan alto.'),
        xpHaz('dibujo', 'Una pelota: $h = -2t^2 + 12t$, en metros y segundos. Arrastra el **punto más alto**: su instante y su altura.', { dib: (v, K) => { const X = t => 40 + t * 40, Y = h => 170 - h * 7, f = t => v.y * (1 - ((t - v.x) / v.x) ** 2), arco = (a, b, cls) => K.pl(Array.from({ length: 31 }, (_, i) => { const t = a + (b - a) * i / 30; return [X(t), Y(f(t))]; }), cls); let s = K.l(16, 170, 324, 170, 'gr'); for (let t = 0; t <= 7; t++) s += K.l(X(t), 170, X(t), 176, 'lm') + K.t(X(t), 190, t, 's tm'); for (let h = 4; h <= 20; h += 4) s += K.l(X(0) - 4, Y(h), X(7), Y(h), 'lr') + K.t(X(0) - 8, Y(h) + 4, h, 's tm', 'end'); return s + arco(0, v.x, 'la gr') + arco(v.x, Math.min(2 * v.x, 7), 'la d') + K.c(X(0), 170, 5, 'fA'); }, v: { x: 1, y: 4 }, metas: { x: 3, y: 18 }, alto: 200,
          manijas: [{ k: ['x', 'y'], min: [1, 2], max: [6, 20], paso: [1, 2], cara: 'xy', en: v => [40 + v.x * 40, 170 - v.y * 7], de: (x, y) => [(x - 40) / 40, (170 - y) / 7] }],
          lee: v => `en $t = ${v.x}$ la fórmula da $${-2 * v.x * v.x + 12 * v.x}$ m`, dice: () => 'Busca los ceros, toma la mitad y reemplaza.' }, 'Ceros 0 y 6; en $t = 3$: $-18 + 36 = 18$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una piedra se lanza hacia arriba desde un puente de 15 m y cae al río. ¿Qué gráfica de altura contra tiempo la representa?', { dib: graficas, v: { n: ['', '', '', ''], t: '' }, alto: 214 }, [
        ['La piedra sale de 15 m: la gráfica debe empezar arriba del suelo.', { t: 'empieza en 15 m' }],
        ['Esta sube y baja, pero empieza en cero: punto de partida malo.', { n: ['partida mala', '', '', ''] }],
        ['Esta abre hacia arriba: la piedra no baja primero.', { n: ['partida mala', '', 'forma mala', ''] }],
        ['Esta es una recta: la piedra no baja siempre igual.', { n: ['partida mala', '', 'forma mala', 'es recta'] }],
        ['Esta empieza en 15, sube, frena y cae: sirve.', { n: ['partida mala', 'sirve', 'forma mala', 'es recta'] }],
      ], 'En una gráfica mira el punto de partida, la forma y el final.'),
      xpHaz('hoja', 'Un dron despega de una terraza de 10 m, sube un rato y luego baja hasta el suelo. Subraya la descripción de su gráfica.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Empieza en 0, sube y vuelve a 0.'], ['Empieza en 10, sube y termina en 0.'], ['Empieza en 10 y baja siempre.'], ['Empieza en 10, baja y luego sube.']], pista: 'Revisa dónde empieza, qué hace primero y dónde termina.' }, 'Parte de 10, sube primero y termina en el suelo.')],
    cierre: 'x² da saltos que crecen y una curva simétrica; mira partida, forma y si piden tiempo o altura.',
  });

  xpAmplia('icf-ma-curvas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: qué es una potencia',
        xpMira('dibujo', 'Una **potencia** es una multiplicación repetida: la **base** se multiplica tantas veces como dice el **exponente**.', { dib: bacterias, v: { h: 0, f: 0 }, alto: 228 }, [
          ['En «Interés simple y compuesto» viste que el compuesto multiplica cada año.', {}],
          ['Una bacteria se parte en dos cada hora: a la hora uno hay dos.', { h: 1 }],
          ['A la hora dos, cada una se parte otra vez: cuatro.', { h: 2 }, '$2 \\cdot 2 = 4$'],
          ['A la hora tres hay ocho: dos multiplicado tres veces.', { h: 3 }, '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$'],
          ['La base es el dos; el exponente, las horas. Se escribe y = 2 a la t.', { f: 1 }, '$y = 2^t$'],
        ], 'Base: lo que se multiplica. Exponente: cuántas veces.'),
        xpHaz('fichas', 'Pon el valor de $5^3$ y el de $2^6$.', { slots: fila('5³', '2⁶'), fichas: ['125', '64', '15', '12', '32'], meta: ['125', '64'], alto: 96, pista: 'Multiplica la base por sí misma tantas veces como diga el exponente.' }, '$5 \\cdot 5 \\cdot 5 = 125$ y $2^6 = 64$.')],
    ],
    despues: [
      ['Más difícil: ¿lineal o exponencial?',
        xpMira('dibujo', 'Al comienzo una tabla lineal y una exponencial se parecen. Para distinguirlas, **resta** o **divide** datos seguidos.', { dib: crecen, v: { n: 0, a: 0, b: 0, z: 0, t: '' }, alto: 218 }, [
          ['Las dos empiezan en tres y siguen en seis.', { n: 2 }],
          ['En A las diferencias son siempre tres: es lineal.', { n: 4, a: 1 }],
          ['En B cada dato entre el anterior da siempre dos: es exponencial.', { b: 1 }],
          ['En el paso diez, A va en 30 y B ya pasa de 1 500.', { z: 1 }, '$3 \\cdot 2^9 = 1\\,536$'],
          ['Diferencia constante: lineal. Cociente constante: exponencial.', { t: 'resta o divide datos seguidos' }],
        ], 'Resta: si da igual, es lineal. Divide: si da igual, es exponencial.'),
        xpHaz('hoja', 'Subraya la tabla que crece de forma **exponencial**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['5, 10, 15, 20'], ['5, 15, 45, 135'], ['5, 8, 11, 14']], pista: 'Divide cada número entre el anterior.' }, 'Cada dato es el anterior por 3.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lago tiene 400 peces y cada año pierde el 25 % de los que hay. ¿Qué expresión da los peces después de t años?', { letras: ['A', 'B', 'C', 'D'], paras: [['400 · 0.25ᵗ'], ['400 − 0.25t'], ['400 · 0.75ᵗ'], ['0.75 · 400t']] }, [
        ['Pierde un cuarto cada año: queda el 75 % de lo que había.', {}, '$1 - 0.25 = 0.75$'],
        ['Esta multiplica por lo que se pierde, no por lo que queda.', { luz: [0], nota: { 0: 'tasa, no lo que queda' } }],
        ['Esta resta siempre lo mismo: sería una recta.', { luz: [1], nota: { 1: 'lineal' } }],
        ['Esta pone la t multiplicando: crecería en vez de bajar.', { luz: [3], nota: { 3: 'crece' } }],
        ['Esta multiplica cada año por 0.75: sirve.', { luz: [2], nota: { 2: 'sirve' } }, '$400 \\cdot 0.75 = 300$'],
      ], 'En la base va lo que queda: 1 menos la pérdida.'),
      xpHaz('hoja', 'Un carro de 60 millones pierde el 15 % de su valor cada año. Subraya su valor, en millones, después de t años.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['60 · 0.15ᵗ'], ['60 − 0.15t'], ['60 · 1.15ᵗ'], ['60 · 0.85ᵗ']], pista: 'Piensa en el porcentaje que queda, no en el que se pierde.' }, 'Queda el 85 % cada año: $60 \\cdot 0.85^t$.')],
    cierre: 'Exponencial multiplica por lo mismo: divide datos seguidos y pon en la base lo que queda.',
  });

  xpAmplia('icf-ma-curvas-3', {
    conecta: 'icf-ma-forma-4',
    desde: [
      ['Desde cero: lo que se repite',
        xpMira('dibujo', 'Algo es **periódico** si se repite igual cada cierto tiempo, como un semáforo o una rueda de chicago.', { dib: rueda, v: { g: 0, h: 0, r: '', t: '' }, alto: 200 }, [
          ['En «Razones trigonométricas» viste que el seno es el cateto opuesto sobre la hipotenusa.', {}],
          ['Una cabina da vueltas en una rueda de 10 m de radio.', { g: 90, r: '10 m', t: 'arriba: 10 m sobre el centro' }],
          ['Su altura sobre el centro es el radio por el seno del ángulo.', { g: 30, h: 1, r: '5 m', t: 'a 30°: 10 · sen 30°' }, '$10 \\cdot 0.5 = 5$'],
          ['Abajo del centro, la altura es negativa.', { g: 270, h: 0, r: '−10 m', t: 'abajo: −10 m' }],
          ['Al completar la vuelta todo se repite: eso es un periodo.', { g: 360, r: '0 m', t: 'una vuelta: un periodo' }],
        ], 'Lo periódico se repite; la altura en una rueda es radio por seno.'),
        xpHaz('fichas', 'Una rueda tiene radio 8 m. Pon la altura de la cabina sobre el centro a 90° y a 30°.', { slots: fila('a 90°', 'a 30°'), fichas: ['8', '4', '−8', '0', '16'], meta: ['8', '4'], alto: 96, pista: 'A 90° está en lo más alto; el seno de 30° es la mitad.' }, '$8 \\cdot 1 = 8$ y $8 \\cdot 0.5 = 4$.')],
    ],
    despues: [
      ['Más difícil: leer una marea',
        xpMira('dibujo', 'Una tabla de mareas da la altura del agua cada tres horas: 3, 5, 3, 1 y 3 m. De ahí salen centro, amplitud y periodo.', { dib: marea, v: { m: 0, a: 0, h: 0, q: 0 }, alto: 176 }, [
          ['Va de uno a cinco metros: la línea media es tres.', { m: 1 }, '$\\tfrac{1 + 5}{2} = 3$'],
          ['La amplitud es dos, no cuatro: se mide desde el medio.', { a: 1 }, '$5 - 3 = 2$'],
          ['De la marea alta a la baja pasan seis horas: es medio periodo.', { h: 1 }],
          ['El periodo completo es de doce horas.', { q: 1 }],
          ['Trampa: dar el seis como periodo o el cuatro como amplitud.', {}],
        ], 'Amplitud desde el centro; de alto a bajo es medio periodo.'),
        xpHaz('fichas', 'Una boya sube y baja entre 2 m y 8 m y tarda 5 s de lo más alto a lo más bajo. Pon la amplitud y el periodo.', { slots: fila('amplitud', 'periodo (s)'), fichas: ['3', '10', '6', '5', '2.5'], meta: ['3', '10'], alto: 96, pista: 'El centro es 5; de arriba a abajo es medio periodo.' }, '$8 - 5 = 3$ y $2 \\cdot 5 = 10$ s.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un cuarto frío oscila entre −4 °C y 6 °C y repite su ciclo cada 8 horas. ¿Qué expresión lo describe?', { letras: ['A', 'B', 'C', 'D'], paras: [['T = 1 + 5 · sen(…), periodo 8 h'], ['T = 1 + 10 · sen(…), periodo 8 h'], ['T = 2 + 4 · sen(…), periodo 8 h'], ['T = 1 + 5 · sen(…), periodo 4 h']] }, [
        ['Primero el centro: la mitad entre menos cuatro y seis es uno.', {}, '$\\tfrac{-4 + 6}{2} = 1$'],
        ['La amplitud va del centro al máximo: cinco.', {}, '$6 - 1 = 5$'],
        ['Esta usa todo el rango como amplitud: llegaría a once.', { luz: [1], nota: { 1: 'rango, no amplitud' } }],
        ['Esta tiene el centro mal: no baja hasta menos cuatro.', { luz: [2], nota: { 2: 'centro malo' } }, '$2 - 4 = -2$'],
        ['Esta tiene centro y amplitud bien, pero el periodo a la mitad.', { luz: [3], nota: { 3: 'medio periodo' } }],
        ['Esta cumple las tres cosas: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Revisa centro, amplitud y periodo, una cosa a la vez.'),
      xpHaz('hoja', 'El brillo de una luz va de 20 a 80 y se repite cada 2 s. Subraya la expresión que lo describe.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['B = 50 + 60 · sen(…), periodo 2 s'], ['B = 50 + 30 · sen(…), periodo 1 s'], ['B = 50 + 30 · sen(…), periodo 2 s'], ['B = 30 + 50 · sen(…), periodo 2 s']], pista: 'Halla el centro y luego la distancia del centro al máximo.' }, 'Centro 50, amplitud 30 y periodo 2 s.')],
    cierre: 'Lo periódico se repite: centro a la mitad, amplitud desde el centro y periodo de cresta a cresta.',
  });

  xpAmplia('icf-ma-curvas-4', {
    conecta: 'icf-ma-curvas-1',
    desde: [
      ['Desde cero: entrada y salida',
        xpMira('dibujo', 'Una **función** es una regla, como una máquina: le entra un número y le sale otro.', { dib: maq, v: { r: 'x + 3', x: 2, y: 5, s: 0, t: '' }, alto: 146 }, [
          ['En «Cuadráticas» hallaste alturas reemplazando el tiempo en una fórmula.', {}],
          ['La regla de esta máquina es sumar tres.', { t: 'regla: sumar 3' }],
          ['Si entra dos, sale cinco.', { s: 1, t: 'entra 2, sale 5' }, '$2 + 3 = 5$'],
          ['La entrada se llama x y la salida, y.', { t: 'x entra, y sale' }],
          ['Cada pareja es un punto del plano: aquí, el (2, 5).', { t: 'punto (2, 5)' }],
        ], 'Una función toma una entrada x y da una salida y.'),
        xpHaz('fichas', 'La regla es «el doble menos uno». Pon la salida cuando entra 4 y cuando entra 0.', { slots: fila('entra 4', 'entra 0'), fichas: ['7', '−1', '8', '1', '3'], meta: ['7', '−1'], alto: 96, pista: 'Primero el doble y después quita uno.' }, '$2 \\cdot 4 - 1 = 7$ y $2 \\cdot 0 - 1 = -1$.')],
    ],
    despues: [
      ['Más difícil: el contexto pone límites',
        xpMira('dibujo', 'En un problema real, la fórmula vale **solo mientras tenga sentido**. Un tanque: $V = 500 - 25t$.', { dib: tanque, v: { e: 0, c: 0, d: 0 }, alto: 212 }, [
          ['Un tanque de 500 litros pierde 25 litros por minuto.', {}],
          ['El tiempo no puede ser negativo: empieza en cero, con 500 litros.', { e: 1 }],
          ['Se vacía cuando V es cero: a los veinte minutos.', { c: 1 }, '$500 \\div 25 = 20$'],
          ['Dominio: de 0 a 20 minutos. Rango: de 0 a 500 litros.', { d: 1 }],
          ['Trampa: dar minutos cuando piden el rango, que va en litros.', {}],
        ], 'Dominio en la unidad de lo que entra; rango en la de lo que sale.'),
        xpHaz('fichas', 'Un celular tiene 80 % de batería y gasta 4 % por hora. Pon cuántas horas dura y el mayor valor del rango.', { slots: fila('horas', 'mayor %'), fichas: ['20', '80', '100', '4', '16'], meta: ['20', '80'], alto: 96, pista: 'Divide la batería entre lo que gasta en una hora.' }, '$80 \\div 4 = 20$ h; la batería va de 0 a 80 %.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para $f(x) = (x - 1)(x - 5)$, ¿qué afirmación es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Corta el eje x en −1 y en −5.'], ['Corta el eje y en 5.'], ['Su valor mínimo es 5.'], ['Corta el eje x en 1 y en 5, y el eje y en −5.']] }, [
        ['Con y igual a cero salen los cortes con el eje x: uno y cinco.', {}, '$x - 1 = 0 \\; o \\; x - 5 = 0$'],
        ['Con x igual a cero sale el corte con el eje y.', {}, '$(-1)(-5) = 5$'],
        ['Esta cambia los signos de los ceros.', { luz: [0], nota: { 0: 'signos' } }],
        ['Esta confunde el corte con el eje y con el punto más bajo.', { luz: [2], nota: { 2: 'mínimo −4' } }, '$f(3) = 2 \\cdot (-2) = -4$'],
        ['Esta tiene los ceros bien y el corte con y mal: media verdad.', { luz: [3], nota: { 3: 'media verdad' } }],
        ['Corta el eje y en cinco: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Eje x: y = 0. Eje y: x = 0. Una opción a medias es falsa.'),
      xpHaz('hoja', '$g(x) = 2x - 8$, con x entre 0 y 10. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Corta el eje x en 8.'], ['Su rango va de −8 a 12.'], ['Su dominio va de −8 a 12.'], ['Corta el eje y en 4.']], pista: 'Calcula g en los bordes del dominio y donde vale cero.' }, '$g(0) = -8$ y $g(10) = 12$.')],
    cierre: 'Una salida por entrada; dominio lo que entra, rango lo que sale, y cada corte con su cero.',
  });
}
;
//#archivo js/explora-icf-ma-11.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U, red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const L = [[1, 1], [3, 1], [1, 3]], poli = (K, ps, c) => K.p(ps.map(([a, b]) => [X(a), Y(b)]), c);
  // Triángulo y su imagen: t traslada, e refleja en y, g gira, k amplía.
  const mov = (v, K) => { const q = v.g * Math.PI / 180, f = ([a, b]) => { let m = a * v.k + v.dx, n = b * v.k + v.dy; m *= v.e; return [m * Math.cos(q) - n * Math.sin(q), m * Math.sin(q) + n * Math.cos(q)]; }; return red(K) + poli(K, L, 'fa') + poli(K, L.map(f), 'fg') + K.t(170, 204, v.t, 'ta'); };
  // Torres vistas.
  const H = [[1, 2], [3, 1]];
  const torres = (v, K) => { let s = ''; for (let r = 1; r >= 0; r--) for (let c = 1; c >= 0; c--) for (let z = 0; z < H[r][c]; z++) s += K.caja(K.iso([96, 150], 26, c, r, z), 26, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); return s + K.f(v.f, [3, 2].map((n, c) => Array.from({ length: n }, (_, z) => K.r(232 + c * 32, 130 - z * 32, 30, 30, 'fa', 2)).join('')).join('') + K.t(263, 182, 'de frente', 's ta')) + K.t(170, 202, v.t, 'ta'); };
  // Tira de cuatro y dos tapas; d enciende las opuestas.
  const CE = [['1', 1, 1], ['2', 2, 1], ['3', 3, 1], ['4', 4, 1], ['5', 2, 0], ['6', 2, 2]], molde = (v, K) => CE.map(([t, c, f], i) => { const par = [0, 2].includes(i) ? v.a : [1, 3].includes(i) ? v.b : v.c; return K.r(40 + c * 46, 14 + f * 46, 44, 44, par > 0.5 ? (i < 2 || i === 4 || i > 0 ? ['fa', 'fg', 'fa', 'fg', 'ff', 'ff'][i] : 'fc') : 'fc', 3) + K.t(62 + c * 46, 42 + f * 46, t, 'b'); }).join('') + K.t(170, 176, v.t, 'ta');
  // Plano polar: giro g y pasos r.
  const polar = (v, K) => { const q = K.at(150, 100, v.r * 24, v.g); return [1, 2, 3].map(i => K.arc(150, 100, i * 24, 0, 360, 'lr')).join('') + K.l(70, 100, 260, 100, 'lm') + K.l(150, 20, 150, 180, 'lm') + K.arc(150, 100, 18, 0, Math.max(0.3, v.g), 'lo gr') + K.l(150, 100, ...q, 'la gr') + K.c(...q, 6, 'fF') + K.t(170, 202, v.t, 'ta'); };
  // Cuatro cuerpos y sus moldes: las piezas se abren desde la base.
  const desarrollos = (v, K) => {
    const fin = v.ok > 0.5, rot = (x, y, s, f) => K.t(x, y, s, f > 0.5 ? (fin ? 's tg' : 's ta') : 's tm');
    let h = rot(85, 112, fin ? 'prisma: 5 caras' : v.a > 0.5 ? 'prisma: 3 rectángulos' : 'prisma', v.a) +
      rot(255, 112, fin ? 'pirámide: 5 caras' : v.b > 0.5 ? 'pirámide: 4 triángulos' : 'pirámide', v.b) +
      rot(85, 232, fin ? 'cilindro: 3 piezas' : v.c > 0.5 ? 'cilindro: 2 círculos' : 'cilindro', v.c) +
      rot(255, 232, fin ? 'cono: 2 piezas' : v.d > 0.5 ? 'cono: 1 sector' : 'cono', v.d);
    const a = v.a, w = 30 * a;
    h += K.f(a, K.r(70 - w, 34, 30, 36, 'fa', 2) + K.r(70 + w, 34, 30, 36, 'fa', 2) + K.r(70, 34, 30, 36, 'fa', 2) +
      K.p([[70, 34], [100, 34], [85, 34 - 26 * a]], 'fg') + K.p([[70, 70], [100, 70], [85, 70 + 26 * a]], 'fg'));
    const b = 26 * v.b;
    h += K.f(v.b, K.p([[237, 36], [273, 36], [255, 36 - b]], 'fa') + K.p([[237, 72], [273, 72], [255, 72 + b]], 'fa') +
      K.p([[237, 36], [237, 72], [237 - b, 54]], 'fa') + K.p([[273, 36], [273, 72], [273 + b, 54]], 'fa') + K.r(237, 36, 36, 36, 'fg', 0));
    const c = v.c;
    h += K.f(c, K.c(85, 163 - 26 * c, 13, 'fg') + K.c(85, 171 + 26 * c, 13, 'fg') + K.r(44, 150, 82, 34, 'fa', 2));
    const d = v.d;
    h += K.f(d, K.sec(255, 130, 54, 270 - 60 * d, 270 + 60 * d, 'fa') + K.c(255, 166 + 36 * d, 18, 'fg'));
    return h;
  };
  // Dos puntos: se resta para hallar los lados y se promedia para el medio.
  const restas = (v, K) => {
    const X = x => 36 + x * 18, Y = y => 220 - y * 18;   // la misma escala en los dos ejes
    let h = '';
    for (let i = 1; i <= 9; i++) h += K.l(X(i), Y(0), X(i), Y(11), 'ls');
    for (let j = 1; j <= 11; j++) h += K.l(X(0), Y(j), X(9), Y(j), 'ls');
    h += K.l(X(0), Y(0), X(9) + 6, Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(11) - 6, 'lm');
    const c = v.c;
    h += K.f(c, K.l(X(1), Y(2), X(1 + 6 * c), Y(2), 'la gr') + K.l(X(7), Y(2), X(7), Y(2 + 8 * c), 'lg gr') + K.t(X(4), Y(2) + 17, '6', 'b ta') + K.t(X(7) + 8, Y(5), '8', 'b tg', 'start'));
    h += K.f(v.h, K.l(X(1), Y(2), X(1 + 6 * v.h), Y(2 + 8 * v.h), 'lf gr') + K.t(X(4) - 12, Y(6) - 8, '10', 'b tf', 'end'));
    h += K.f(v.p, VV.punto(X(1), Y(2), 'fA', 5) + VV.punto(X(7), Y(10), 'fA', 5) + K.t(X(1) - 4, Y(2) + 17, '(1, 2)', 's', 'start') + K.t(X(7), Y(10) - 12, '(7, 10)', 's'));
    h += K.f(v.m, K.c(X(1 + 3 * v.m), Y(2 + 4 * v.m), 7, 'fG') + K.t(X(4) + 11, Y(6) + 15, '(4, 6)', 's tg', 'start'));
    return h + K.f(v.r, K.t(292, 70, 'restar', 's tm') + K.t(292, 92, '6 y 8', 'b ta') + K.t(292, 140, 'promediar', 's tm') + K.t(292, 162, '(4, 6)', 'b tg'));
  };
  // Una sala en perspectiva: derecha, fondo y altura hasta el bombillo.
  const sala = (v, K) => {
    const I = (x, y, z) => K.iso([146, 200], 20, x, y, z), L = (a, b, cls) => K.l(a[0], a[1], b[0], b[1], cls), p = I(v.x, v.y, v.z);
    let h = K.p([I(0, 0, 0), I(5, 0, 0), I(5, 4, 0), I(0, 4, 0)], 'fc');
    [[5, 0], [5, 4], [0, 4]].forEach(([x, y]) => { h += L(I(x, y, 0), I(x, y, 6), 'ls'); });
    h += L(I(0, 0, 6), I(5, 0, 6), 'ls') + L(I(5, 0, 6), I(5, 4, 6), 'ls') + L(I(5, 4, 6), I(0, 4, 6), 'ls') + L(I(0, 4, 6), I(0, 0, 6), 'ls');
    h += L(I(0, 0, 0), I(5.5, 0, 0), 'lm') + L(I(0, 0, 0), I(0, 4.6, 0), 'lm') + L(I(0, 0, 0), I(0, 0, 6), 'lm') +
      K.t(I(5.5, 0, 0)[0] + 8, I(5.5, 0, 0)[1] + 4, 'x', 's tm') + K.t(I(0, 4.6, 0)[0] - 8, I(0, 4.6, 0)[1] + 4, 'y', 's tm') + K.t(I(0, 0, 6)[0] - 10, I(0, 0, 6)[1] + 4, 'z', 's tm');
    if (v.x > 0.05) h += L(I(0, 0, 0), I(v.x, 0, 0), 'la gr') + K.f(v.x / 4, K.t(I(2, 0, 0)[0] + 10, I(2, 0, 0)[1] + 18, Math.round(v.x), 'b ta'));
    if (v.y > 0.05) h += L(I(v.x, 0, 0), I(v.x, v.y, 0), 'lg gr') + K.f(v.y / 2, K.t(I(4, 1, 0)[0] + 14, I(4, 1, 0)[1] - 3, Math.round(v.y), 'b tg'));
    if (v.z > 0.05) h += L(I(v.x, v.y, 0), p, 'lf gr') + K.f(v.z / 5, K.t(I(4, 2, 2.5)[0] + 10, I(4, 2, 2.5)[1] + 4, Math.round(v.z), 'b tf', 'start'));
    h += K.f(v.d, L(I(0, 0, 0), I(4 * v.d, 2 * v.d, 5 * v.d), 'd') + K.t(I(2, 1, 2.5)[0] - 8, I(2, 1, 2.5)[1] - 2, '≈ 6.7', 's', 'end'));
    h += K.f(v.b, `<g class="xv-flota">${VV.punto(p[0], p[1], 'fG', 7)}</g>`);
    return h + K.t(292, 100, '(x, y, z)', 's tm') + K.t(292, 124, `(${Math.round(v.x)}, ${Math.round(v.y)}, ${Math.round(v.z)})`, 'b ta');
  };

  xpLec('icf-ma-espacio-1', [
    ['Trasladar y reflejar',
      xpMira('dibujo', 'Empecemos por la idea: **trasladar** mueve todo igual; **reflejar** pasa al otro lado.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Este triángulo está arriba a la derecha.', {}],
        ['Se traslada: cada punto se mueve lo mismo.', { dx: -4, dy: -3, t: '4 a la izquierda, 3 abajo' }],
        ['A cada coordenada se le suma lo suyo.', {}, '$(1, 1) \\to (-3, -2)$'],
        ['Ahora se refleja en el eje vertical.', { dx: 0, dy: 0, e: -1, t: 'reflejo en el eje y' }],
        ['Queda igual de lejos: la x cambia de signo.', {}, '$(3, 1) \\to (-3, 1)$'],
      ], 'Trasladar suma; reflejar cambia un signo.'),
      xpHaz('fichas', 'Pon la imagen de (2, −1) al trasladarlo 3 arriba, y al reflejarlo en el eje x.', { slots: fila('trasladado', 'reflejado'), fichas: ['(2, 2)', '(2, 1)', '(5, −1)', '(−2, −1)'], meta: ['(2, 2)', '(2, 1)'], alto: 96, pista: 'Arriba cambia la y; el eje x cambia su signo.' }, '$-1 + 3 = 2$ y $-1$ pasa a 1.')],
    ['Rotar',
      xpMira('dibujo', 'Segunda idea: al **rotar**, cada punto gira sin cambiar su **distancia** al centro.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['El centro está en el origen.', {}],
        ['Un cuarto de vuelta contra el reloj.', { g: 90, t: '90°' }, '$(3, 1) \\to (-1, 3)$'],
        ['Media vuelta: cambian los dos signos.', { g: 180, t: '180°' }, '$(3, 1) \\to (-3, -1)$'],
        ['Tres cuartos de vuelta.', { g: 270, t: '270°' }],
        ['Los lados y los ángulos no cambiaron.', {}],
      ], 'Gira sin cambiar de tamaño ni de forma.'),
      xpHaz('fichas', 'Pon la imagen de (0, 5) con 90° contra el reloj y con 180°.', { slots: fila('90°', '180°'), fichas: ['(−5, 0)', '(0, −5)', '(5, 0)', '(0, 5)'], meta: ['(−5, 0)', '(0, −5)'], alto: 96, pista: 'Lo de arriba pasa a la izquierda.' }, 'Un cuarto: a la izquierda; media vuelta: abajo.')],
    ['Homotecia',
      xpMira('dibujo', 'Tercera idea: la **homotecia** multiplica las distancias al **centro**.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Factor uno: queda igual.', { t: 'factor 1' }],
        ['Con la mitad, todo se encoge.', { k: 0.5, t: 'factor 0.5' }, '$(3, 1) \\to (1.5, 0.5)$'],
        ['Con 1.3, se agranda.', { k: 1.3, t: 'factor 1.3' }],
        ['Con factor negativo, pasa al otro lado.', { k: -1, t: 'factor −1' }],
        ['Los lados van por el factor; el área, por su cuadrado.', {}],
      ], 'Lados por k; área por k al cuadrado.'),
      xpHaz('fichas', 'Un cuadrado de lado 3 se amplía con factor 2. Pon el lado y el área nuevos.', { slots: fila('lado', 'área'), fichas: ['6', '36', '18', '9', '5'], meta: ['6', '36'], alto: 96, pista: 'Halla el lado y después el área.' }, '$3 \\cdot 2 = 6$ y $6 \\cdot 6 = 36$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un punto (4, 0) gira 90° contra el reloj y luego se traslada 2 a la derecha. Subraya dónde queda.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(6, 4)'], ['(2, 4)'], ['(−2, 4)']], pista: 'Haz un movimiento a la vez.' }, '$(4, 0) \\to (0, 4) \\to (2, 4)$.')],
  ], 'Sumar, cambiar signos, girar y multiplicar.');

  xpLec('icf-ma-espacio-2', [
    ['Vistas',
      xpMira('dibujo', 'Empecemos por la idea: de cada lado solo se ve la torre **más alta**.', { dib: torres, v: { f: 0, t: '' }, alto: 210 }, [
        ['Hay cuatro torres: dos adelante y dos atrás.', {}],
        ['Adelante miden uno y dos.', { t: 'adelante: 1 y 2' }],
        ['Atrás miden tres y uno.', { t: 'atrás: 3 y 1' }],
        ['De frente se ven tres y dos.', { f: 1, t: 'la más alta de cada columna' }],
        ['En total hay siete cubos.', {}, '$1 + 2 + 3 + 1 = 7$'],
      ], 'La vista muestra la más alta; el total suma todas.'),
      xpHaz('fichas', 'Una columna tiene torres de 4, 2 y 1. Pon lo que se ve de frente y los cubos que tiene.', { slots: fila('se ve', 'tiene'), fichas: ['4', '7', '2', '1', '8'], meta: ['4', '7'], alto: 96, pista: 'La más alta y la suma.' }, 'Se ve la de 4; hay $4 + 2 + 1 = 7$.')],
    ['Desarrollos',
      xpMira('dibujo', 'Segunda idea: en un molde, **salta una** cara para hallar la **opuesta**.', { dib: molde, v: { a: 0, b: 0, c: 0, t: '' }, alto: 186 }, [
        ['Cuatro caras en fila dan la vuelta.', {}],
        ['La primera y la tercera quedan opuestas.', { a: 1, t: '1 frente a 3' }],
        ['La segunda y la cuarta también.', { b: 1, t: '2 frente a 4' }],
        ['Las tapas, una frente a la otra.', { c: 1, t: '5 frente a 6' }],
        ['Dos caras opuestas nunca se tocan.', {}],
      ], 'En fila, salta una.'),
      xpHaz('hoja', 'En una tira M-N-O-P de un cubo, subraya la opuesta de **N**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['M'], ['O'], ['P']], pista: 'Salta una cara.' }, 'N, se salta O, y sigue P.')],
    ['Otros cuerpos',
      xpMira('dibujo', 'Tercera idea: cada cuerpo tiene su **molde**.', { dib: desarrollos, v: { a: 0, b: 0, c: 0, d: 0, ok: 0 }, alto: 240 }, [
        ['Un rectángulo por cada lado de la base.', { a: 1 }],
        ['Un triángulo por cada lado de la base.', { b: 1 }],
        ['El rectángulo da la vuelta al círculo.', { c: 1 }],
        ['El sector se cierra en punta.', { d: 1 }],
        ['Al doblarlo no debe sobrar ni faltar cara.', { ok: 1 }],
      ], 'Cuenta bases y caras.'),
      xpHaz('fichas', 'Prisma de base hexagonal. Pon cuántos hexágonos y cuántos rectángulos lleva su molde.', { slots: fila('hexágonos', 'rectángulos'), fichas: ['2', '6', '1', '8', '4'], meta: ['2', '6'], alto: 96, pista: 'Dos bases y una cara por lado.' }, 'Dos bases y seis caras.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De frente se ve un rectángulo y desde arriba un círculo. Subraya el cuerpo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cilindro'], ['Cono'], ['Esfera']], pista: 'Descarta por la vista de frente.' }, 'El cono se vería como triángulo y la esfera, como círculo.')],
  ], 'La más alta, salta una y cada cuerpo con su molde.');

  xpLec('icf-ma-espacio-3', [
    ['Cartesianas',
      xpMira('dibujo', 'Empecemos por la idea: con **restas** se hallan lados y con **promedios**, el medio.', { dib: restas, v: { p: 0, c: 0, h: 0, m: 0, r: 0 }, alto: 238 }, [
        ['Dos puntos en el plano.', { p: 1 }],
        ['Se restan las x y se restan las y.', { c: 1 }, '$7 - 1 = 6, \\; 10 - 2 = 8$'],
        ['Con Pitágoras sale la distancia.', { h: 1 }, '$\\sqrt{36 + 64} = 10$'],
        ['Con promedios, el punto medio.', { m: 1 }, '$\\tfrac{1 + 7}{2} = 4$'],
        ['Restar para medir, promediar para el medio.', { r: 1 }],
      ], 'Restar para medir; promediar para el medio.'),
      xpHaz('fichas', 'De (2, 1) a (5, 5). Pon la distancia y la x del punto medio.', { slots: fila('distancia', 'x del medio'), fichas: ['5', '3.5', '7', '3', '4'], meta: ['5', '3.5'], alto: 96, pista: 'Los lados miden 3 y 4.' }, '$\\sqrt{9 + 16} = 5$ y $\\tfrac{2 + 5}{2} = 3.5$.')],
    ['Polares',
      xpMira('dibujo', 'Segunda idea: en **polares** se **gira** y se **camina**.', { dib: polar, v: { g: 0, r: 2, t: '' }, alto: 210 }, [
        ['Se empieza mirando a la derecha.', { t: '2 pasos a 0°' }],
        ['Un cuarto de vuelta: arriba.', { g: 90, t: '2 pasos a 90°' }],
        ['Media vuelta: a la izquierda.', { g: 180, r: 3, t: '3 pasos a 180°' }],
        ['Se gira contra el reloj.', { g: 225, t: '3 pasos a 225°' }],
        ['Una vuelta más no cambia nada.', {}, '$225 + 360 = 585$'],
      ], 'Giro desde la derecha y pasos.'),
      xpHaz('hoja', 'Subraya el punto polar de (0, 7).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['7 pasos a 0°'], ['7 pasos a 90°'], ['90 pasos a 7°']], pista: '¿Hacia dónde está?' }, 'Está arriba: un cuarto de vuelta.')],
    ['En el espacio',
      xpMira('dibujo', 'Tercera idea: en **3D** se agrega la **altura**, z.', { dib: sala, v: { b: 0, x: 0, y: 0, z: 0, d: 0 }, alto: 218 }, [
        ['Un bombillo está en una sala.', { b: 1 }],
        ['Cuatro metros hacia la derecha.', { x: 4 }],
        ['Dos metros hacia el fondo.', { y: 2 }],
        ['Y cinco de altura.', { z: 5 }, '$(4, 2, 5)$'],
        ['La distancia suma tres cuadrados.', { d: 1 }, '$\\sqrt{16 + 4 + 25}$'],
      ], 'Derecha, fondo y altura.'),
      xpHaz('fichas', 'De (0, 0, 0) a (2, 6, 9). Pon la suma de los cuadrados y la distancia.', { slots: fila('suma', 'distancia'), fichas: ['121', '11', '17', '81', '9'], meta: ['121', '11'], alto: 96, pista: 'Suma 4, 36 y 81.' }, '$\\sqrt{121} = 11$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un barco está a 8 pasos, a 270° del faro. Subraya dónde está.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Al norte (arriba)'], ['Al oeste (izquierda)'], ['Al sur (abajo)']], pista: 'Tres cuartos de vuelta desde la derecha.' }, 'Derecha, arriba, izquierda, abajo.')],
  ], 'Restar, girar y agregar la altura.');
}
;
//#archivo js/explora-icf-ma-11-pasos.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde ubicar un
// punto, contar caras y medir con restas hasta los movimientos, vistas y distancias que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const sg = n => String(n).replace('-', '−');
  // Cuadrícula de −4 a 4 con un punto (px, py) y sus guías.
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U;
  const red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const punto = (v, K) => red(K) + K.l(X(v.px), Y(0), X(v.px), Y(v.py), 'lg d') + K.l(X(0), Y(v.py), X(v.px), Y(v.py), 'lg d') +
    K.c(X(v.px), Y(v.py), 6, 'fF') + K.t(170, 198, v.t || '', 'ta');
  // Cubo grande con una cara (c), una arista (a) y un vértice (p) resaltados.
  const cubo = (v, K) => {
    const o = [150, 160], u = 64, I = (x, y, z) => K.iso(o, u, x, y, z);
    return K.caja(o, u, 1, 1, 1, 'fa', false) + K.f(v.c, K.p([I(0, 0, 1), I(1, 0, 1), I(1, 1, 1), I(0, 1, 1)], 'fg')) +
      K.f(v.a, K.l(...I(0, 0, 0), ...I(0, 0, 1), 'lo gr')) + K.f(v.p, K.c(...I(0, 0, 1), 7, 'fF')) + K.t(170, 196, v.t || '', 'ta');
  };
  // Dos moldes de seis cuadrados: la cruz (a) y la fila (b); x tacha la fila.
  const moldes = (v, K) => {
    const q = (x, y, cls) => K.r(x, y, 22, 22, cls, 2);
    let h = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]].map(([c, f]) => q(30 + c * 24, 30 + f * 24, v.a ? 'fg' : 'fc')).join('');
    h += Array.from({ length: 6 }, (_, i) => q(182 + i * 24, 54, v.b ? 'fa' : 'fc')).join('');
    return h + K.f(v.a, K.t(78, 122, 'cierra', 's tg')) + K.f(v.b, K.t(254, 122, 'no cierra', 's ta')) +
      K.f(v.x, K.l(178, 50, 330, 80, 'lo gr') + K.l(178, 80, 330, 50, 'lo gr')) + K.t(170, 150, v.t || '', 'ta');
  };
  // Torre de cubos (columnas de 3, 1 y 1) y cuatro vistas posibles; n: rótulo de cada vista.
  const VI = [[3, 1, 1], [1, 1, 1], [1, 1, 3], [5]];
  const vistas = (v, K) => {
    let h = '';
    [[2, 0], [1, 0], [0, 0], [0, 1], [0, 2]].forEach(([c, z]) => { h += K.caja(K.iso([40, 140], 22, c, 0, z), 22, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); });
    VI.forEach((cols, i) => {
      const ox = 146 + (i % 2) * 98, oy = 8 + Math.floor(i / 2) * 92;
      h += K.r(ox, oy, 92, 86, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 86, oy + 18, (v.n || [])[i] || '', 's tm', 'end');
      cols.forEach((n, c) => { for (let z = 0; z < n; z++) h += K.r(ox + 26 + c * 14, oy + 70 - z * 11, 13, 10, 'fa', 1); });
    });
    return h + K.t(70, 178, v.t || '', 's ta');
  };
  // Cuadrícula de 0 a 8: de (1, 1) a (3, 5) en escalera (h, vv) y en línea recta (d).
  const G = x => 90 + x * 20, H = y => 180 - y * 20;
  const escalera = (v, K) => {
    let h = '';
    for (let i = 0; i <= 8; i++) h += K.l(G(i), H(0), G(i), H(8), i ? 'lr' : 'lm') + K.l(G(0), H(i), G(8), H(i), i ? 'lr' : 'lm');
    return h + K.c(G(1), H(1), 6, 'fa') + K.c(G(3), H(5), 6, 'fa') + K.t(G(1) - 8, H(1) + 16, '(1, 1)', 's', 'end') + K.t(G(3) + 10, H(5) - 6, '(3, 5)', 's', 'start') +
      K.f(v.h, K.l(G(1), H(1), G(3), H(1), 'lo gr') + K.t(G(2), H(1) + 16, '2', 'b')) +
      K.f(v.vv, K.l(G(3), H(1), G(3), H(5), 'lg gr') + K.t(G(3) + 10, H(3), '4', 'b', 'start')) +
      K.f(v.d, K.l(G(1), H(1), G(3), H(5), 'la gr') + K.t(G(1) - 6, H(3), '√20', 'b ta', 'end'));
  };
  // Polar: 10 m a g grados desde (50, 170), 12 px por metro; x e y encienden las proyecciones.
  const dron = (v, K) => {
    const q = K.at(50, 170, 120, v.g);
    return K.l(30, 170, 320, 170, 'lm') + K.l(50, 20, 50, 186, 'lm') + K.arc(50, 170, 28, 0, Math.max(0.3, v.g), 'lo gr') + K.t(88, 160, `${Math.round(v.g)}°`, 's') +
      K.l(50, 170, q[0], q[1], 'la gr') + K.c(q[0], q[1], 7, 'fF') + K.t(q[0] + 10, q[1] - 6, '10 m', 's', 'start') +
      K.f(v.y, K.l(q[0], q[1], q[0], 170, 'lg d') + K.t(q[0] + 8, (q[1] + 170) / 2, 'altura 5', 's tg', 'start')) +
      K.f(v.x, K.l(50, 178, q[0], 178, 'lo gr') + K.t((50 + q[0]) / 2, 196, 'a la derecha 8.7', 's'));
  };
  // El punto (2, 1) con dos órdenes de los mismos movimientos: una recta para cada orden.
  const ordenes = (v, K) => {
    const Q = x => 170 + x * 25;
    const recta = y => {
      let s = K.l(14, y, 326, y, 'lm') + K.l(170, y - 30, 170, y + 8, 'lm d');
      for (let i = -5; i <= 5; i++) s += K.l(Q(i), y - 3, Q(i), y + 3, 'lm') + K.t(Q(i), y + 18, K.sig(i), 's tm');
      return s + `<circle class="xl lm" cx="${Q(2)}" cy="${y - 8}" r="6"/>`;
    };
    const arco = (a, b, y, alto) => `<path class="xl lf d" d="M${Q(a)} ${y} Q${(Q(a) + Q(b)) / 2} ${y - alto} ${Q(b)} ${y}"/>` + K.l(Q(b), y, Q(b) + 9, y - 2, 'lf') + K.l(Q(b), y, Q(b) + 4, y - 9, 'lf');
    let h = K.t(14, 22, '1: reflejar, luego correr', 's ta', 'start') + recta(78) + K.t(Q(2) + 9, 64, '(2, 1)', 's tm', 'start');
    h += K.f(v.h, arco(2, -2, 66, 46) + K.c(Q(-2), 70, 6, 'fa') + VV.flecha(Q(-2) + 8, 70, Q(1) - 8, 70, 'la gr', { fluye: true }) + K.t(Q(-2) - 10, 66, '(−2, 1)', 's tm', 'end') + K.t(Q(1), 119, '(1, 1)', 'b ta'));
    h += VV.punto(Q(v.a), 70, 'fA', 6);
    h += K.t(14, 138, '2: correr, luego reflejar', 's tg', 'start') + recta(178) + K.t(Q(2) - 9, 168, '(2, 1)', 's tm', 'end');
    h += K.f(v.c, VV.flecha(Q(2) + 8, 170, Q(5) - 8, 170, 'lg gr', { fluye: true }) + K.t(Q(5), 158, '(5, 1)', 's tm'));
    h += K.f(v.r, arco(5, -5, 166, 40) + K.t(Q(-5) + 6, 222, '(−5, 1)', 'b tg')) + VV.punto(Q(v.b), 170, 'fG', 6);
    return h + K.f(v.f, K.t(214, 222, 'dos lugares distintos', 'tf'));
  };

  xpAmplia('icf-ma-espacio-1', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: ubicar un punto',
        xpMira('dibujo', 'Para mover figuras hay que saber **ubicar** puntos: cada uno tiene dos números, primero x y después y.', { dib: punto, v: { px: 0, py: 0, t: '(0, 0): el centro' }, alto: 206 }, [
          ['En «Tales y semejanza» viste figuras con la misma forma y distinto tamaño.', {}],
          ['El punto (2, 3) está dos a la derecha y tres arriba del centro.', { px: 2, py: 3, t: '(2, 3)' }],
          ['Los negativos van a la izquierda o hacia abajo.', { px: -3, py: -1, t: '(−3, −1)' }],
          ['El primer número siempre es el de los lados; el segundo, el de altura.', { px: 1, py: -2, t: '(1, −2)' }],
          ['Mover una figura es cambiar los números de sus puntos.', { px: 3, py: -2, t: '(1, −2) → (3, −2)' }],
        ], 'Primero x (lados) y después y (altura); los negativos van a la izquierda o abajo.'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(-2, 3)$.', { dib: punto, v: { px: 1, py: -1, t: '' }, alto: 206, metas: { px: -2, py: 3 },
          manijas: [{ k: ['px', 'py'], min: -4, max: 4, paso: 1, en: v => [X(v.px), Y(v.py)], de: (x, y) => [(x - 170) / U, (100 - y) / U] }],
          dice: v => `Está en (${sg(v.px)}, ${sg(v.py)}).`, pista: 'Dos a la izquierda y tres arriba.' }, '$(-2, 3)$: dos a la izquierda, tres arriba.')],
    ],
    despues: [
      ['Más difícil: el orden de los movimientos',
        xpMira('dibujo', 'Con **dos** movimientos seguidos, el **orden** puede cambiar el resultado. Punto (2, 1).', { dib: ordenes, v: { a: 2, h: 0, c: 0, b: 2, r: 0, f: 0 }, alto: 232 }, [
          ['Orden 1: reflejar en el eje y y luego correr 3 a la derecha.', { a: -2 }],
          ['Reflejar da (−2, 1); correr tres da (1, 1).', { a: 1, h: 1 }, '$-2 + 3 = 1$'],
          ['Orden 2: primero correr 3 a la derecha da (5, 1).', { b: 5, c: 1 }],
          ['Y reflejar (5, 1) da (−5, 1): otro lugar.', { b: -5, r: 1 }],
          ['Haz los movimientos uno a la vez y en el orden que dicen.', { f: 1 }],
        ], 'Un movimiento a la vez y en el orden del enunciado.'),
        xpHaz('fichas', 'El punto (3, 2) gira 180° con centro en el origen y luego baja 4. Pon el punto tras el giro y el final.', { slots: fila('tras el giro', 'final'), fichas: ['(−3, −2)', '(−3, −6)', '(3, −2)', '(−3, 2)', '(−7, −2)'], meta: ['(−3, −2)', '(−3, −6)'], alto: 96, pista: 'Media vuelta cambia los dos signos; bajar cambia la y.' }, '$(3, 2) \\to (-3, -2) \\to (-3, -6)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un triángulo con vértices (1, 1), (4, 1) y (1, 3) pasa a (−1, 1), (−4, 1) y (−1, 3). ¿Qué movimiento se hizo?', { letras: ['A', 'B', 'C', 'D'], paras: [['Traslación de 2 a la izquierda.'], ['Reflexión en el eje y.'], ['Rotación de 180°.'], ['Reflexión en el eje x.']] }, [
        ['Compara punto por punto: la x cambia de signo y la y se queda.', {}],
        ['Correr dos a la izquierda sirve para el primer punto, pero no para (4, 1).', { luz: [0], nota: { 0: 'un solo punto' } }, '$4 - 2 = 2$'],
        ['La media vuelta también cambiaría el signo de la y.', { luz: [2], nota: { 2: 'cambia y' } }],
        ['El reflejo en el eje x cambiaría la y, no la x.', { luz: [3], nota: { 3: 'cambia y' } }],
        ['Cambia solo el signo de x: es el reflejo en el eje y.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Revisa todos los vértices, no solo uno.'),
      xpHaz('hoja', 'Un cuadrado de lado 2 con un vértice en (1, 1) pasa a tener lado 6 y ese vértice en (3, 3). Subraya el movimiento.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Traslación de 2 a la derecha y 2 arriba.'], ['Homotecia de factor 3 con centro en el origen.'], ['Rotación de 90°.'], ['Homotecia de factor 2 con centro en el origen.']], pista: 'Mira qué pasó con el tamaño, no solo con un vértice.' }, 'El lado pasa de 2 a 6 y $(1, 1) \\to (3, 3)$: factor 3.')],
    cierre: 'Cada movimiento cambia los números de los puntos; hazlos en orden y revisa todos los vértices.',
  });

  xpAmplia('icf-ma-espacio-2', {
    conecta: 'icf-ma-medida-3',
    desde: [
      ['Desde cero: caras, aristas y vértices',
        xpMira('dibujo', 'Un cuerpo sólido tiene **caras** (las partes planas), **aristas** (los bordes) y **vértices** (las esquinas).', { dib: cubo, v: { c: 0, a: 0, p: 0, t: '' }, alto: 204 }, [
          ['En «Volumen y capacidad» contaste cubitos para medir lo que cabe en una caja.', {}],
          ['Las caras son los cuadrados planos: un cubo tiene seis.', { c: 1, t: '6 caras' }],
          ['Donde se juntan dos caras hay una arista: tiene doce.', { a: 1, t: '12 aristas' }],
          ['Donde se juntan tres aristas hay un vértice: tiene ocho.', { p: 1, t: '8 vértices' }],
          ['Desde un solo lado se ven, como máximo, tres caras.', { t: 'se ven 3 de 6' }],
        ], 'Caras planas, aristas en los bordes y vértices en las esquinas.'),
        xpHaz('fichas', 'Una caja de zapatos es un prisma rectangular. Pon cuántas caras y cuántas aristas tiene.', { slots: fila('caras', 'aristas'), fichas: ['6', '12', '8', '4', '24'], meta: ['6', '12'], alto: 96, pista: 'Tiene la misma forma que un cubo, aunque sus lados sean distintos.' }, 'Como el cubo: 6 caras y 12 aristas.')],
    ],
    despues: [
      ['Más difícil: el molde que no cierra',
        xpMira('dibujo', 'No toda figura de seis cuadrados se dobla en un cubo. Compara una **cruz** con una **fila**.', { dib: moldes, v: { a: 0, b: 0, x: 0, t: '' }, alto: 160 }, [
          ['La cruz sí cierra: cuatro dan la vuelta y dos tapan.', { a: 1 }],
          ['Seis en fila no: al dar la vuelta, la quinta cae sobre la primera.', { b: 1, x: 1 }],
          ['Regla útil: más de cuatro en una fila nunca cierra.', { t: 'más de 4 en fila: no' }],
          ['Y las dos tapas deben quedar a lados distintos de la tira.', { t: 'una tapa arriba, otra abajo' }],
        ], 'Cuatro en fila como máximo y una tapa a cada lado.'),
        xpHaz('hoja', 'Subraya el molde que **sí** se dobla en un cubo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fila de 4, con una tapa arriba y otra abajo del segundo cuadrado.'], ['Fila de 5, con una tapa arriba.'], ['Fila de 4, con dos tapas arriba, una junto a la otra.']], pista: 'Más de cuatro en fila no cierra, y dos tapas del mismo lado chocan.' }, 'Es la cruz: cuatro dan la vuelta y las tapas quedan opuestas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una fila de 3 cubos tiene 2 cubos más encima del de la izquierda. ¿Qué se ve **de frente**?', { dib: vistas, v: { n: ['', '', '', ''], t: '' }, alto: 196 }, [
        ['De frente se ve, en cada columna, la torre más alta.', { t: 'columnas: 3, 1 y 1' }],
        ['Esta es la vista desde arriba: tres cuadrados en fila.', { n: ['', 'arriba', '', ''] }],
        ['Esta está al revés: así se vería desde atrás.', { n: ['', 'arriba', 'atrás', ''] }],
        ['Esta apila todos los cubos: suma en vez de mirar.', { n: ['', 'arriba', 'atrás', 'suma'] }],
        ['Columna de tres a la izquierda y dos sueltos: sirve.', { n: ['sirve', 'arriba', 'atrás', 'suma'] }],
      ], 'Cada vista muestra la torre más alta de cada columna, desde su lado.'),
      xpHaz('hoja', 'Una fila de 4 cubos tiene 1 cubo más encima del **segundo** desde la izquierda. Subraya las alturas que se ven de frente, de izquierda a derecha.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['1, 2, 1, 1'], ['1, 1, 2, 1'], ['2, 1, 1, 1'], ['5']], pista: 'Cuenta columna por columna, de izquierda a derecha.' }, 'Solo la segunda columna tiene dos cubos.')],
    cierre: 'Caras, aristas y vértices; cada vista muestra la torre más alta, y no todo molde se dobla en cubo.',
  });

  xpAmplia('icf-ma-espacio-3', {
    conecta: 'icf-ma-espacio-1',
    desde: [
      ['Desde cero: medir con restas',
        xpMira('dibujo', 'Para medir entre dos puntos se camina en **escalera** y después se usa **Pitágoras**.', { dib: escalera, v: { h: 0, vv: 0, d: 0 }, alto: 196 }, [
          ['En la lección de movimientos ubicaste puntos con dos números en el plano.', {}],
          ['A la derecha se camina dos: tres menos uno.', { h: 1 }, '$3 - 1 = 2$'],
          ['Hacia arriba se camina cuatro: cinco menos uno.', { vv: 1 }, '$5 - 1 = 4$'],
          ['La línea recta es la hipotenusa de ese triángulo.', { d: 1 }, '$\\sqrt{2^2 + 4^2} = \\sqrt{20}$'],
          ['Mide un poco menos de cinco: la raíz no siempre es exacta.', {}, '$\\sqrt{20} \\approx 4.47$'],
        ], 'Restas para los lados y Pitágoras para la recta.'),
        xpHaz('fichas', 'De (1, 2) a (6, 14). Pon cuánto se camina hacia arriba y la distancia en línea recta.', { slots: fila('arriba', 'distancia'), fichas: ['12', '13', '5', '17', '169'], meta: ['12', '13'], alto: 96, pista: 'Resta las y; después usa Pitágoras con 5 y 12.' }, '$\\sqrt{25 + 144} = \\sqrt{169} = 13$.')],
    ],
    despues: [
      ['Más difícil: de polar a cartesiano',
        xpMira('dibujo', 'La cuerda de una cometa mide **10 m** y forma **30°** con el piso. ¿Qué tan alta está y cuánto se alejó?', { dib: dron, v: { g: 0, x: 0, y: 0 }, alto: 200 }, [
          ['El ángulo se mide desde la derecha, contra el reloj.', { g: 30 }],
          ['Su altura es la distancia por el seno: cinco metros.', { y: 1 }, '$10 \\cdot \\tfrac{1}{2} = 5$'],
          ['Lo que avanza a la derecha es la distancia por el coseno.', { x: 1 }, '$10 \\cdot 0.87 \\approx 8.7$'],
          ['Trampa: un rumbo de brújula se mide desde el norte, no desde la derecha.', {}],
          ['Lee siempre desde dónde y hacia dónde se mide el ángulo.', {}],
        ], 'Altura: distancia por seno. Avance: distancia por coseno.'),
        xpHaz('fichas', 'Un punto está a 6 pasos a 150°. Pon su altura y hacia qué lado queda.', { slots: [{ x: 110, y: 46, w: 84, et: 'altura' }, { x: 230, y: 46, w: 104, et: 'lado' }], fichas: ['3', 'izquierda', 'derecha', '5.2', '6'], meta: ['3', 'izquierda'], alto: 96, pista: 'El seno de 150° es igual al de 30°; pasado 90° se está a la izquierda.' }, '$6 \\cdot 0.5 = 3$, a la izquierda del centro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una bodega la esquina es (0, 0, 0). Una caja está en (3, 4, 12), en metros. ¿A qué distancia está de la esquina?', { letras: ['A', 'B', 'C', 'D'], paras: [['19 m'], ['5 m'], ['13 m'], ['169 m']] }, [
        ['En el espacio se suman tres cuadrados, uno por cada dirección.', {}, '$9 + 16 + 144 = 169$'],
        ['Esta suma las coordenadas: camina por las aristas, no en línea recta.', { luz: [0], nota: { 0: 'por las aristas' } }],
        ['Esta solo mira el piso: olvida la altura.', { luz: [1], nota: { 1: 'sin altura' } }, '$\\sqrt{9 + 16} = 5$'],
        ['Esta se quedó sin sacar la raíz.', { luz: [3], nota: { 3: 'sin raíz' } }],
        ['La raíz de 169 es trece: sirve.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Tres cuadrados, se suman y se saca la raíz.'),
      xpHaz('hoja', 'Un cable va de la esquina (0, 0, 0) de un cuarto a un gancho en (6, 2, 3), en metros. Subraya el largo del cable tenso.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['11 m'], ['7 m'], ['49 m'], ['√40 m']], pista: 'Eleva al cuadrado las tres coordenadas, suma y saca la raíz.' }, '$\\sqrt{36 + 4 + 9} = \\sqrt{49} = 7$.')],
    cierre: 'Restas para los lados y Pitágoras para la distancia; en polares, desde la derecha; en 3D, tres cuadrados.',
  });
}
;
//#archivo js/explora-icf-ma-12.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones» (Explora). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const eje = (K, y) => { const X = x => 30 + x * 28; let h = K.l(30, y, 310, y, 'lm'); for (let i = 0; i <= 10; i++) h += K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  // Tres datos alrededor del 5, a distancia s; m enciende el promedio y c los cuadrados.
  const datos = (v, K) => { const [X, h] = eje(K, 110); return h + K.f(v.c, K.r(X(5), 110 - v.s * 28, v.s * 28, v.s * 28, 'fg', 0)) + [5 - v.s, 5, 5 + v.s].map(x => K.c(X(x), 98, 7, 'fa')).join('') + K.f(v.m, K.l(X(5), 40, X(5), 110, 'lo d') + K.t(X(5) - 8, 44, 'promedio', 's tm', 'end')) + K.t(170, 152, v.t, 'ta'); };
  // Caja 1-3-5-8-10: k tramos encendidos.
  const caja = (v, K) => { const [X, h] = eje(K, 110), Q = [1, 3, 5, 8, 10]; return h + K.l(X(1), 70, X(10), 70, 'gr') + K.r(X(3), 54, X(8) - X(3), 32, 'fa', 2) + K.l(X(5), 54, X(5), 86, 'lg gr') + [0, 1, 2, 3].map(i => K.f(v.k - i, K.l(X(Q[i]), 34, X(Q[i + 1]), 34, i % 2 ? 'lo gr' : 'la gr') + K.t((X(Q[i]) + X(Q[i + 1])) / 2, 26, '25 %', 's'))).join('') + K.t(170, 152, v.t, 'ta'); };
  // Nube con pendiente s (1, −1 o 0) y línea l.
  const R = [0.4, -0.5, 0.2, -0.3, 0.5, -0.2, 0.3, -0.4], nube = (v, K) => { const X = x => 50 + x * 27, Y = y => 130 - y * 13; return K.l(40, 130, 310, 130, 'lm') + K.l(40, 10, 40, 130, 'lm') + R.map((r, i) => K.c(X(i + 1), Y(4.5 + v.s * (i - 3.5) + r * (2 + 5 * v.d)), 5, 'fa')).join('') + K.f(v.l, K.l(X(0.5), Y(4.5 - v.s * 4), X(8.5), Y(4.5 + v.s * 4), 'lg d')) + K.t(170, 156, v.t, 'ta'); };
  // Dos círculos con zonas: n solo A, centro, solo B, fuera.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(84, 28, 'A', 'b ta') + K.t(256, 28, 'B', 'b tg') + K.f(v.b, K.t(170, 78, '4', 'b')) + K.f(v.a, K.t(112, 78, '6', 'b') + K.t(228, 78, '3', 'b')) + K.f(v.u, K.t(300, 128, '7', 'b')) + K.t(170, 162, v.t, 'ta');
  // Camino que recorre la mitad de lo que falta.
  const mitad = (v, K) => { const q = 1 - 0.5 ** v.n; return K.l(30, 80, 310, 80, 'lm') + K.r(30, 70, 280 * q, 20, 'fa', 2) + K.t(30, 108, '0', 's') + K.t(310, 108, '1', 's') + K.t(170, 140, v.t, 'ta'); };
  const c01 = x => Math.max(0, Math.min(1, x));
  // Dos datos y su desviación: off corre todos, k los multiplica y c trae un grupo más parejo.
  const desviacion = (v, K) => {
    const X = x => 26 + x * 6, k = v.k, sd = Math.round(5 * k), dos = v.c > 0.5;
    let h = K.t(20, 22, dos ? 'A: desviación 5' : `varianza: ${Math.round(25 * k * k)}`, dos ? 'ta' : 'tm', 'start') +
      K.t(20, 44, dos ? 'B: desviación 2' : `desviación: ${sd}`, dos ? 'tg' : 'b ta', 'start');
    h += K.f(v.off / 100, K.t(320, 22, '+100 a cada dato', 's tg', 'end')) + K.f((k - 1) / 2, K.t(320, 44, '×3 a cada dato', 's tg', 'end'));
    h += K.l(18, 150, 322, 150, 'lm');
    for (let t = 0; t <= 40; t += 10) h += K.l(X(t), 146, X(t), 154, 'lm') + K.t(X(t), 172, t + Math.round(v.off), 's tm');
    h += K.f(v.q, K.r(X(10 * k), 150 - 30 * k, 30 * k, 30 * k, 'fg', 0)) + K.l(X(10 * k), 52, X(10 * k), 156, 'lm d');
    h += VV.punto(X(5 * k), 142, 'fA', 6) + VV.punto(X(15 * k), 142, 'fA', 6);
    h += K.l(X(10 * k), 188, X(15 * k), 188, 'la gr') + K.t(X(12.5 * k), 206, sd, 'b ta');
    h += K.f(v.c, K.l(X(30), 80, X(30), 118, 'lm d') + VV.punto(X(28), 102, 'fG', 6) + VV.punto(X(32), 102, 'fG', 6) + K.l(X(30), 124, X(32), 124, 'lg gr') + K.t(X(30), 70, 'B', 'b tg') + K.t(X(5), 118, 'A', 'b ta'));
    return h + K.f(v.f, K.t(226, 206, 'B es más parejo, no «mejor»', 's tf'));
  };
  // 200 personas en fila (cada punto, 5): las de menor puntaje que Ana.
  const percentil = (v, K) => {
    let h = K.t(170, 18, '200 personas, de menor a mayor puntaje', 's tm');
    for (let i = 0; i < Math.round(v.n); i++) {
      const x = 58 + (i % 10) * 25, y = 40 + Math.floor(i / 10) * 24;
      h += i === 30 && v.b > 29 ? VV.punto(x, y, 'fG', 8) : K.c(x, y, 8, i < Math.round(v.b) ? 'fa' : 'fc');
    }
    h += K.f(v.b - 29, K.t(44, 116, 'Ana', 's tg', 'end'));
    h += K.t(170, 135, 'cada punto: 5 personas', 's tm');
    h += K.f(v.d, VV.barra(40, 160, 260, 16, 0.75 * v.d, 'fA', '150 por debajo', v.p > 0.5 ? '75 %' : '') + K.t(170, 196, '150 ÷ 200 = 0.75', 'ta'));
    h += K.f(v.p, K.t(170, 220, 'percentil 75', 'b tg'));
    return h + K.f(v.l, K.t(170, 238, 'es su lugar, no su nota', 's tf'));
  };
  // Siete datos en orden: mediana, medio de cada mitad y la caja.
  const cuartiles = (v, K) => {
    const D = [2, 3, 5, 6, 9, 11, 14], C = i => 37 + 44 * i, X = x => 30 + x * 20;
    let h = '';
    D.forEach((d, i) => {
      const t = i === 3 && v.m > 0.5 ? 'fg' : (i === 1 && v.a > 0.5) || (i === 5 && v.b > 0.5) ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(C(i) - 19, 30, 38, 34, t, 8) + K.t(C(i), 52, d, 'b'));
    });
    h += K.f(v.m, K.t(C(3), 20, 'mediana', 's tg'));
    h += K.f(v.a, K.l(18, 75, 144, 75, 'la gr') + K.t(C(1), 20, 'Q1', 's ta'));
    h += K.f(v.b, K.l(194, 75, 322, 75, 'la gr') + K.t(C(5), 20, 'Q3', 's ta'));
    h += K.f(v.c, K.l(24, 160, 320, 160, 'lm') + K.l(X(2), 130, X(14), 130, 'gr') + K.r(X(3), 116, (X(11) - X(3)) * v.c, 28, 'fa', 3) + K.l(X(6), 116, X(6), 144, 'lg gr') +
      [2, 3, 6, 11, 14].map(x => K.l(X(x), 156, X(x), 164, 'lm') + K.t(X(x), 178, x, 's tm')).join('') + K.t(X(8.5), 104, 'caja: 11 − 3 = 8', 'tg'));
    return h;
  };
  // Paraguas y choques suben juntos: la lluvia mueve a los dos.
  const causa = (v, K) => {
    let h = VV.chip(62, 116, 'paraguas', 'fa') + VV.chip(278, 116, 'choques', 'fg');
    [0, 1, 2].forEach(i => {
      const alto = [20, 36, 52][i] * v.a, choque = K.lerp(alto, 12 * v.a, v.e);
      h += K.f(v.a, K.r(36 + i * 20, 204 - alto, 14, alto, 'fa', 3) + K.r(250 + i * 20, 204 - choque, 14, choque, 'fg', 3));
    });
    h += K.l(26, 204, 100, 204, 'lm') + K.l(240, 204, 314, 204, 'lm');
    h += K.f(v.x, VV.flecha(108, 116, 232, 116, 'lm') + K.l(160, 106, 180, 126, 'lf gr') + K.l(180, 106, 160, 126, 'lf gr'));
    h += K.f(v.l * (1 - 0.8 * v.e), K.c(146, 44, 17, 'fc') + K.c(170, 34, 22, 'fc') + K.c(196, 45, 16, 'fc') + K.r(134, 44, 74, 18, 'fc', 9) + K.t(171, 48, 'lluvia', 's ta') +
      VV.particulas(142, 66, 58, 26, 9, { tono: 'fA', r: 2.5, t: 0.5, a: 9 }) + VV.flecha(132, 62, 82, 98, 'la gr', { fluye: true }) + VV.flecha(210, 62, 260, 98, 'la gr', { fluye: true }));
    h += K.f(v.e, K.t(170, 160, 'día seco', 's tm') + K.t(170, 180, 'se reparten', 's') + K.t(170, 196, 'paraguas', 's'));
    h += K.f(v.e, K.t(170, 226, 'los choques no suben', 'tg'));
    return h + K.f(v.z, VV.chip(170, 30, 'o casualidad', 'ff'));
  };
  // Una misma cantidad escrita de varias formas, y uno que no termina ni se repite.
  const mismo = (v, K) => {
    let h = K.t(170, 22, v.t, 'b ta') + K.r(30, 34, 280, 30, 'fc', 4) + K.r(30, 34, 112, 30, 'fa', 4);
    for (let i = 1; i < 5; i++) h += K.l(30 + i * 56, 34, 30 + i * 56, 64, 'gr');
    h += K.f(v.d, [0, 1, 2, 3, 4].map(i => K.l(58 + i * 56, 34, 58 + i * 56, 64, 'lm')).join(''));
    h += K.f(v.c, Array.from({ length: 99 }, (_, i) => ((i + 1) % 10 ? K.l(32.8 + i * 2.8, 34, 32.8 + i * 2.8, 40, 'ls') : '')).join(''));
    h += K.f(v.m, K.l(30, 80, 310, 80, 'lm') + K.t(30, 98, '0', 's tm') + K.t(310, 98, '1', 's tm') + VV.punto(30 + 280 * 0.4 * v.m, 80, 'fA', 5) + K.t(142, 98, '0.4', 's ta'));
    h += K.f(v.u, K.r(30, 112, 280, 22, 'fc', 4) + K.r(30, 112, 280 / 3, 22, 'fg', 4) + K.l(30 + 280 / 3, 112, 30 + 280 / 3, 134, 'gr') + K.l(30 + 560 / 3, 112, 30 + 560 / 3, 134, 'gr') +
      K.t(170, 154, '1/3 = 0.33… racional', 's tg'));
    const X = x => 30 + (x - 1) * 280;
    return h + K.f(v.r, K.t(170, 182, '√3 = 1.<tspan>7320508…</tspan> irracional', 's tf') + K.l(30, 200, 310, 200, 'lm') +
      [1, 1.7, 1.8, 2].map(x => K.l(X(x), 196, X(x), 204, 'lm') + K.t(X(x), 220, x, 's tm')).join('') + VV.punto(X(K.lerp(1, 1.732, v.r)), 200, 'fF', 5));
  };
  // Sumar exige décimos iguales; «de» es el cruce de dos franjas.
  const partes = (v, K) => {
    let h = K.r(30, 20, 280, 28, 'fc', 3) + K.f(1 - v.s, K.r(30, 60, 280, 28, 'fc', 3)) + K.r(30, 20, 140 * v.p, 28, 'fa', 3) +
      K.r(K.lerp(30, 170, v.s), K.lerp(60, 20, v.s), 56 * v.p, 28, 'fg', 3);
    h += K.f(v.t, Array.from({ length: 9 }, (_, i) => K.l(58 + i * 28, 20, 58 + i * 28, 48, 'lm') + K.f(1 - v.s, K.l(58 + i * 28, 60, 58 + i * 28, 88, 'lm'))).join(''));
    h += K.t(170, 112, v.s > 0.5 ? '5/10 + 2/10 = 7/10' : v.t > 0.5 ? '5/10 + 2/10' : '1/2 + 1/5', 'b ta');
    let g = K.r(100, 132, 140, 90, 'fc', 0) + K.r(100, 132, 84 * v.a, 90, 'fa', 0) + K.r(100, 132, 140, 60 * v.a, 'fg', 0);
    for (let i = 1; i < 5; i++) g += K.l(100 + i * 28, 132, 100 + i * 28, 222, 'lm');
    g += K.l(100, 162, 240, 162, 'lm') + K.l(100, 192, 240, 192, 'lm') + K.t(92, 167, '2/3', 'tg', 'end') + K.t(142, 242, '3/5', 'ta');
    h += K.f(v.a, g);
    return h + K.f(v.r, K.r(100, 132, 84, 60, 'fn', 0) + K.l(100, 192, 184, 192, 'lf gr') + K.l(184, 132, 184, 192, 'lf gr') +
      K.t(252, 156, '6 de 15', 'tf', 'start') + K.t(252, 180, '= 2/5', 'b tf', 'start'));
  };
  // La coma salta lugar por lugar y el exponente lleva la cuenta.
  const cientifica = (v, K) => {
    const sup = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n], n = Math.round(7 - v.c), m = Math.round(v.d - 1);
    let h = K.t(170, 18, '7 200 000', 'ta');
    '7200000'.split('').forEach((d, i) => { h += K.f(v.h * 7 - i, K.r(46 + i * 36, 42, 32, 34, i ? 'fc' : 'fa', 6) + K.t(62 + i * 36, 65, d, 'b')); });
    for (let j = 0; j < 6; j++) { const x = 296 - j * 36; h += K.f(7 - v.c - j, `<path class="xl lg" d="M${x} 38 Q${x - 18} 22 ${x - 36} 38"/>`); }
    h += K.c(44 + v.c * 36, 80, 5, 'fF');
    const mant = String(7200000 / 10 ** n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    h += K.t(170, 108, `${n > 3 ? Number((7.2 * 10 ** (6 - n)).toFixed(1)) : mant} · 10${sup(n)}`, 'b ta');
    h += K.f(v.q, `<circle class="xl lf d" cx="80" cy="80" r="11"/>` + VV.chip(170, 132, 'adelante: entre 1 y 10', 'fg'));
    let g = '';
    '0003'.split('').forEach((d, i) => { g += K.r(100 + i * 36, 152, 32, 34, i === 3 ? 'fa' : 'fc', 6) + K.t(116 + i * 36, 175, d, 'b'); });
    g += K.c(98 + v.d * 36, 190, 5, 'fF') + K.t(170, 214, `${Number((0.003 * 10 ** m).toFixed(3))} · 10${m ? '⁻' + sup(m) : sup(0)}`, 'b tg');
    h += K.f(v.s, g);
    return h + K.f(v.m, K.t(170, 240, '10⁶ · 10² = 10⁸, porque 6 + 2 = 8', 'tf'));
  };
  // Dos conjuntos en un universo: se enciende la región de cada operación.
  const operaciones = (v, K) => {
    const T = 42.55, B = 157.45, zona = (f, cls, d) => K.f(f, `<path class="xf ${cls} sn" d="${d}"/>`);
    let h = K.r(14, 14, 312, 168, 'fn', 8) + K.t(28, 34, 'U', 'tm');
    h += zona(v.k, 'ff', 'M14 14 H326 V182 H14 Z M60 100 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0 Z').replace('class=', 'fill-rule="evenodd" class=');
    h += zona(v.a, 'fa', `M170 ${T} A70 70 0 1 0 170 ${B} A70 70 0 0 1 170 ${T} Z`) + zona(v.i, 'fg', `M170 ${T} A70 70 0 0 1 170 ${B} A70 70 0 0 1 170 ${T} Z`) +
      zona(v.b, 'fa', `M170 ${T} A70 70 0 1 1 170 ${B} A70 70 0 0 0 170 ${T} Z`);
    h += K.arc(130, 100, 70, 0, 360, 'la gr') + K.arc(210, 100, 70, 0, 360, 'lg gr') + K.t(66, 42, 'A', 'b ta') + K.t(272, 42, 'B', 'b tg');
    h += K.f(v.n, [[1, 104, 86], [2, 104, 126], [3, 170, 86], [4, 170, 126], [5, 240, 106], [6, 38, 164], [7, 304, 164]].map(([t, x, y]) => K.t(x, y, t, 'b')).join(''));
    return h + K.t(170, 206, v.t, 'ta');
  };
  // Cantan y bailan: la barra suma de más y se corre para contar una sola vez lo repetido.
  const union = (v, K) => {
    let h = K.f(v.l, `<path class="xf ff sn" d="M170 30.8 A56 56 0 0 1 170 109.2 A56 56 0 0 1 170 30.8 Z"/>`) + K.arc(130, 70, 56, 0, 360, 'la gr') + K.arc(210, 70, 56, 0, 360, 'lg gr');
    const p = (x, y, cls) => K.c(x, y, 5, cls);
    h += K.f(v.a, [[96, 52], [118, 52], [88, 74], [110, 74], [132, 74], [96, 96], [118, 96]].map(([x, y]) => p(x, y, 'fA')).join('') +
      [46, 58, 70, 82, 94].map(y => p(170, y, 'fF')).join('') + [[226, 52], [248, 64], [228, 88], [250, 90]].map(([x, y]) => p(x, y, 'fG')).join('') +
      K.t(46, 20, 'cantan: 12', 's ta') + K.t(296, 20, 'bailan: 9', 's tg'));
    h += K.f(v.l, K.t(170, 144, 'las dos: 5', 's tf'));
    const x = 190 - v.q * 65;
    h += K.f(v.d, K.r(34, 156, 156, 20, 'fa', 3) + K.r(x, 156, 117, 20, 'fg', 3) + K.r(125, 156, 65, 20, 'ff', 3) + K.r(x, 156, 65, 20, 'ff', 3) +
      K.t(170, 196, v.q > 0.5 ? `21 − 5 = 16 en alguno` : '12 + 9 = 21: sobran 5', 'ta'));
    return h + K.f(v.c, K.t(170, 220, '12 + 9 − 16 = 5 en las dos', 'tf'));
  };
  // Sucesión aritmética sobre la recta: saltos iguales de 6.
  const saltos = (v, K) => {
    const X = q => 20 + q * 5, n = Math.round(v.n);
    let h = K.t(170, 28, `saltos: ${n}`, 'b ta') + K.l(24, 100, 326, 100, 'lm');
    for (let i = 0; i <= 9; i++) {
      const x = X(4 + 6 * i), f = i ? c01(v.n - i + 1) : v.s;
      if (i) h += K.f(f, `<path class="xl lg" d="M${x - 30} 94 Q${x - 15} 62 ${x} 94"/>` + K.t(x - 15, 70, '+6', 's tg'));
      h += K.f(f, VV.punto(x, 100, 'fA', 5) + K.t(x, 122, 4 + 6 * i, 's')) + K.f(v.l * f, K.t(x, 142, i + 1, 's tm'));
    }
    h += K.f(v.l, K.t(170, 160, 'arriba el valor; abajo el lugar', 's tm'));
    return h + K.f(v.f, K.l(40, 172, 310, 172, 'lf gr') + K.l(40, 166, 40, 178, 'lf') + K.l(310, 166, 310, 178, 'lf') + K.t(170, 196, '4 + 9 · 6 = 4 + 54 = 58', 'b tf'));
  };
  // Barras de una sucesión: multiplicar por lo mismo, o ninguna de las dos.
  const razon = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.l(24, 170, 320, 170, 'lm');
    [v.a, v.b, v.c, v.d, v.e].forEach((q, i) => {
      const x = 34 + i * 60;
      const alto = Math.min(q * v.k, 126);
      if (q > 0.5) h += K.r(x, 170 - alto, 40, alto, i === 4 ? 'fg' : 'fa', Math.min(4, alto / 2)) + K.t(x + 20, 164 - alto, Math.round(q), 's');
    });
    (v.g || []).forEach((s, i) => { h += K.t(84 + i * 60, 190, s, 's tg'); });
    (v.r || []).forEach((s, i) => { h += K.t(84 + i * 60, 210, s, 's tf'); });
    return h;
  };

  xpLec('icf-ma-dispersion-1', [
    ['Regados o juntos',
      xpMira('dibujo', 'Empecemos por la idea: con el **mismo promedio**, los datos pueden estar juntos o **regados**.', { dib: datos, v: { s: 1, m: 0, c: 0, t: '' }, alto: 162 }, [
        ['Tres datos: cuatro, cinco y seis.', { m: 1 }],
        ['Ahora tres, cinco y siete: igual promedio.', { s: 2 }],
        ['Y uno, cinco y nueve: más regados.', { s: 4, t: 'mismo promedio, más dispersión' }],
        ['El rango mira solo los extremos.', {}, '$9 - 1 = 8$'],
        ['Hace falta mirar a todos los datos.', {}],
      ], 'Rango: el mayor menos el menor.'),
      xpHaz('fichas', 'Datos 2, 6, 7 y 13. Pon el promedio y el rango.', { slots: fila('promedio', 'rango'), fichas: ['7', '11', '6.5', '13', '28'], meta: ['7', '11'], alto: 96, pista: 'Suma y reparte; resta los extremos.' }, '$28 \\div 4 = 7$ y $13 - 2 = 11$.')],
    ['Varianza',
      xpMira('dibujo', 'Segunda idea: la **varianza** promedia los **cuadrados** de las desviaciones.', { dib: datos, v: { s: 2, m: 1, c: 0, t: '' }, alto: 162 }, [
        ['Las desviaciones son menos dos, cero y dos.', {}],
        ['Suman cero: por eso no sirven solas.', {}, '$-2 + 0 + 2 = 0$'],
        ['Se elevan al cuadrado.', { c: 1 }, '$4 + 0 + 4 = 8$'],
        ['Y esos cuadrados se promedian.', { t: 'varianza: 8 entre 3' }, '$8 \\div 3 \\approx 2.67$'],
        ['Más lejos, cuadrados más grandes.', { s: 3, t: 'varianza: 18 entre 3' }],
      ], 'Restar, elevar, promediar.'),
      xpHaz('fichas', 'Datos 4 y 10. Pon la suma de los cuadrados de las desviaciones y la varianza.', { slots: fila('suma', 'varianza'), fichas: ['18', '9', '6', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'El promedio es 7: se apartan 3.' }, '$9 + 9 = 18$ y $18 \\div 2 = 9$.')],
    ['Desviación estándar',
      xpMira('dibujo', 'Tercera idea: la **desviación estándar** es la **raíz** de la varianza.', { dib: desviacion, v: { q: 0, off: 0, k: 1, c: 0, f: 0 }, alto: 214 }, [
        ['Vuelve a la unidad de los datos.', { q: 1 }],
        ['Correr los datos no los separa.', { off: 100 }],
        ['Multiplicar sí los separa.', { off: 0, k: 3 }],
        ['Sirve para saber quién es más regular.', { k: 1, q: 0, c: 1 }],
        ['No dice quién es mejor, sino más parejo.', { f: 1 }],
      ], 'Raíz de la varianza.'),
      xpHaz('hoja', 'Dos máquinas llenan botellas de 500 mL en promedio. Subraya la **más confiable**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Desviación de 1 mL'], ['Desviación de 12 mL'], ['Da igual: mismo promedio']], pista: 'Busca la que varía menos.' }, 'Varía menos: casi todas quedan cerca de 500.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La varianza de unos tiempos (en s) es 36. Pon la desviación, y la desviación si todos tardan 4 s más.', { slots: fila('desviación', 'con 4 s más'), fichas: ['6', '6', '10', '18', '40'], meta: ['6', '6'], alto: 96, pista: 'Correr los datos no los separa.' }, '$\\sqrt{36} = 6$, y no cambia.')],
  ], 'Rango, cuadrados y raíz.');

  xpLec('icf-ma-dispersion-2', [
    ['Percentil',
      xpMira('dibujo', 'Empecemos por la idea: el **percentil** dice qué porcentaje queda **por debajo**.', { dib: percentil, v: { n: 0, b: 0, d: 0, p: 0, l: 0 }, alto: 246 }, [
        ['Doscientas personas hicieron una prueba.', { n: 40 }],
        ['Ciento cincuenta sacaron menos que Ana.', { b: 30 }],
        ['Se divide entre el total.', { d: 1 }],
        ['Ana está en el percentil 75.', { p: 1 }],
        ['No es su nota: es su lugar entre los demás.', { l: 1 }],
      ], 'Los de abajo entre el total.'),
      xpHaz('fichas', 'De 80 personas, 56 están por debajo. Pon el percentil y cuántas no están por debajo.', { slots: fila('percentil', 'no están'), fichas: ['70', '24', '56', '80', '30'], meta: ['70', '24'], alto: 96, pista: 'Divide 56 entre 80.' }, '$56 \\div 80 = 70\\%$ y $80 - 56 = 24$.')],
    ['La caja',
      xpMira('dibujo', 'Segunda idea: la caja parte los datos en **cuatro** grupos **iguales**.', { dib: caja, v: { k: 0, t: '' }, alto: 162 }, [
        ['Bigotes en uno y diez; caja de tres a ocho.', {}],
        ['La cuarta parte está hasta el primer corte.', { k: 1 }],
        ['La línea de adentro es la mediana.', { k: 2, t: 'mediana 5' }],
        ['La caja guarda la mitad central.', { k: 3, t: 'de 3 a 8: la mitad' }],
        ['Cada tramo tiene igual cantidad de datos.', { k: 4, t: 'tramo largo: más regados' }],
      ], 'Cuatro tramos, un cuarto en cada uno.'),
      xpHaz('fichas', 'Cuartiles 8, 11 y 20. Pon el largo de la caja y el porcentaje de datos hasta 11.', { slots: fila('caja', '%'), fichas: ['12', '50', '9', '25', '75'], meta: ['12', '50'], alto: 96, pista: '11 es la mediana.' }, '$20 - 8 = 12$ y la mitad queda hasta 11.')],
    ['Hallar los cortes',
      xpMira('dibujo', 'Tercera idea: se **ordena** y se busca el **medio** de cada mitad.', { dib: cuartiles, v: { n: 0, m: 0, a: 0, b: 0, c: 0 }, alto: 186 }, [
        ['Datos en orden: 2, 3, 5, 6, 9, 11 y 14.', { n: 7 }],
        ['El del medio es seis.', { m: 1 }],
        ['A la izquierda: 2, 3 y 5. Su medio es tres.', { a: 1 }],
        ['A la derecha: 9, 11 y 14. Su medio es once.', { b: 1 }],
        ['La caja mide ocho.', { c: 1 }, '$11 - 3 = 8$'],
      ], 'Ordenar, el medio y el medio de cada mitad.'),
      xpHaz('fichas', 'Datos: 1, 4, 4, 7, 8, 10 y 13. Pon el primer cuartil y la mediana.', { slots: fila('Q1', 'mediana'), fichas: ['4', '7', '8', '10', '1'], meta: ['4', '7'], alto: 96, pista: 'El del medio y el medio de los tres primeros.' }, 'El cuarto es 7; el medio de 1, 4 y 4 es 4.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'La caja de M va de 30 a 34; la de N, de 20 a 45. Subraya lo que se puede asegurar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['N tiene más datos'], ['La mitad central de M es más pareja'], ['M tiene mayor promedio']], pista: 'Compara el largo de las cajas.' }, 'La caja de M es más corta; lo demás no se sabe.')],
  ], 'Por debajo, cuatro tramos y el medio de cada mitad.');

  xpLec('icf-ma-dispersion-3', [
    ['La nube',
      xpMira('dibujo', 'Empecemos por la idea: en la **nube**, cada punto es un caso con **dos** datos.', { dib: nube, v: { s: 0.9, d: 0, l: 0, t: '' }, alto: 166 }, [
        ['Estos puntos suben de izquierda a derecha.', { t: 'correlación positiva' }],
        ['La línea de tendencia pasa por la mitad.', { l: 1 }],
        ['Si bajan, la correlación es negativa.', { s: -0.9, t: 'correlación negativa' }],
        ['Si no hay rumbo, casi no hay relación.', { s: 0, d: 1, l: 0, t: 'casi ninguna' }],
        ['Con la línea se puede predecir.', { s: 0.9, d: 0, l: 1, t: 'predecir' }],
      ], 'Sube, baja o no tiene rumbo.'),
      xpHaz('hoja', 'Subraya el par con correlación **negativa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Estudio y nota'], ['Velocidad y tiempo de viaje'], ['Estatura y talla de zapato']], pista: 'Una sube y la otra baja.' }, 'Más rápido, menos tiempo.')],
    ['Qué tan fuerte',
      xpMira('dibujo', 'Segunda idea: el **coeficiente** va de **−1 a 1**; cerca de los extremos es **fuerte**.', { dib: nube, v: { s: 1, d: -0.4, l: 1, t: 'r = 1' }, alto: 166 }, [
        ['Todos en línea y subiendo: uno.', {}],
        ['Algo regados: cerca de 0.9.', { d: 0.2, t: 'r ≈ 0.9' }],
        ['Muy regados: mucho más débil.', { s: 0.4, d: 0.6, t: 'r ≈ 0.3' }],
        ['En línea y bajando: menos uno.', { s: -1, d: -0.4, t: 'r = −1' }],
        ['El signo da el sentido, no la fuerza.', {}],
      ], 'Signo: sentido. Cercanía a 1 o −1: fuerza.'),
      xpHaz('hoja', 'Subraya la correlación **más fuerte**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.6'], ['0.1'], ['−0.92']], pista: 'No mires el signo: mira qué tan lejos está de 0.' }, '−0.92 está más cerca de −1.')],
    ['No es causa',
      xpMira('dibujo', 'Tercera idea: **ir juntas no es causar**.', { dib: causa, v: { a: 0, x: 0, l: 0, e: 0, z: 0 }, alto: 236 }, [
        ['Los días con más paraguas hay más choques.', { a: 1 }],
        ['Pero los paraguas no tienen la culpa.', { x: 1 }],
        ['Una tercera cosa mueve a las dos.', { l: 1 }],
        ['Un experimento cambia una sola cosa: paraguas en un día seco.', { e: 1 }],
        ['También puede ser pura casualidad.', { z: 1, e: 0, l: 0 }],
      ], 'Busca la tercera cosa.'),
      xpHaz('hoja', 'Los pueblos con más cigüeñas tienen más bebés. Subraya la mejor explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los pueblos grandes tienen más techos y más familias'], ['Las cigüeñas traen bebés'], ['Los bebés atraen cigüeñas']], pista: '¿Qué hace aumentar las dos cosas?' }, 'El tamaño del pueblo explica las dos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La tendencia es y = 2x + 15. Pon lo que predice para x = 10 y el x en que predice 25.', { slots: fila('x = 10', 'y = 25'), fichas: ['35', '5', '25', '10', '65'], meta: ['35', '5'], alto: 96, pista: 'Reemplaza y después despeja.' }, '$20 + 15 = 35$ y $(25 - 15) \\div 2 = 5$.')],
  ], 'Rumbo, fuerza y cuidado con la causa.');

  xpLec('icf-ma-numeros-1', [
    ['El mismo número',
      xpMira('dibujo', 'Empecemos por la idea: una fracción, un decimal y un porcentaje pueden ser el **mismo** número.', { dib: mismo, v: { d: 0, m: 0, c: 0, u: 0, r: 0, t: '2/5' }, alto: 228 }, [
        ['Dos quintos son cuatro décimos.', { d: 1, t: '2/5 = 4/10' }],
        ['Es decir, cero punto cuatro.', { m: 1, t: '2/5 = 4/10 = 0.4' }],
        ['O cuarenta de cada cien.', { c: 1, t: '2/5 = 0.4 = 40 %' }],
        ['Un tercio se repite: es racional.', { u: 1 }],
        ['Este ni termina ni se repite.', { r: 1 }],
      ], 'La raya de la fracción es una división.'),
      xpHaz('fichas', 'Pon 9/20 como decimal y 0.08 como porcentaje.', { slots: fila('9/20', '0.08'), fichas: ['0.45', '8 %', '0.92', '80 %', '9.20'], meta: ['0.45', '8 %'], alto: 96, pista: 'Lleva 9/20 a denominador 100.' }, '$\\tfrac{45}{100}$ y $\\tfrac{8}{100}$.')],
    ['Sumar y multiplicar',
      xpMira('dibujo', 'Segunda idea: para **sumar** hacen falta partes **iguales**; para **multiplicar**, no.', { dib: partes, v: { p: 0, t: 0, s: 0, a: 0, r: 0 }, alto: 250 }, [
        ['Medios y quintos son de distinto tamaño.', { p: 1 }],
        ['Se pasan todos a décimos.', { t: 1 }],
        ['Y se suman: siete décimos.', { s: 1 }],
        ['«De» se vuelve multiplicación.', { a: 1 }],
        ['Se multiplica arriba y abajo.', { r: 1 }],
      ], 'Sumar: igualar partes. De: multiplicar.'),
      xpHaz('fichas', 'Pon 1/4 + 1/6, y 3/4 de 2/3.', { slots: fila('suma', 'de'), fichas: ['5/12', '1/2', '2/10', '5/7', '1/12'], meta: ['5/12', '1/2'], alto: 96, pista: 'Usa doceavos en la suma.' }, '$\\tfrac{3 + 2}{12}$ y $\\tfrac{6}{12}$.')],
    ['Notación científica',
      xpMira('dibujo', 'Tercera idea: un número **entre 1 y 10** por una **potencia de 10**.', { dib: cientifica, v: { h: 0, c: 7, q: 0, d: 1, s: 0, m: 0 }, alto: 250 }, [
        ['Siete millones doscientos mil.', { h: 1 }, '$7\\,200\\,000$'],
        ['El número queda entre uno y diez.', { q: 1 }],
        ['La coma corrió seis lugares.', { c: 1 }, '$7.2 \\cdot 10^6$'],
        ['Los pequeños llevan exponente negativo.', { s: 1, d: 4 }, '$0.003 = 3 \\cdot 10^{-3}$'],
        ['Al multiplicar, los exponentes se suman.', { m: 1 }, '$10^6 \\cdot 10^2 = 10^8$'],
      ], 'Grandes: positivo. Pequeños: negativo.'),
      xpHaz('fichas', 'Pon el exponente de 950 000 y el de 0.00095, con 9.5 adelante.', { slots: fila('950 000', '0.00095'), fichas: ['5', '−4', '4', '−5', '6'], meta: ['5', '−4'], alto: 96, pista: 'Cuenta los lugares que corre la coma.' }, '$9.5 \\cdot 10^5$ y $9.5 \\cdot 10^{-4}$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un libro de 2 · 10² hojas mide 2 · 10⁻² m de grueso. Subraya el grueso de cada hoja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10⁴ m'], ['10⁻⁴ m'], ['4 · 10⁰ m']], pista: 'Divide y resta los exponentes.' }, '$\\tfrac{2}{2} = 1$ y $-2 - 2 = -4$.')],
  ], 'El mismo número, partes iguales y potencias.');

  xpLec('icf-ma-numeros-2', [
    ['Cuatro zonas',
      xpMira('dibujo', 'Empecemos por la idea: con **dos** grupos hay **cuatro** zonas.', { dib: venn, v: { a: 0, b: 0, u: 0, t: '' }, alto: 172 }, [
        ['Veinte personas; diez en A y siete en B.', { t: '20 en total' }],
        ['Cuatro están en los dos: al centro.', { b: 1 }],
        ['Quedan seis solo en A y tres solo en B.', { a: 1 }, '$10 - 4 \\; y \\; 7 - 4$'],
        ['Los demás quedan afuera.', { u: 1 }, '$20 - 13 = 7$'],
        ['Se llena del centro hacia afuera.', { t: 'del centro hacia afuera' }],
      ], 'Centro, lunas y afuera.'),
      xpHaz('fichas', 'De 30: 18 en A, 14 en B y 8 en los dos. Pon solo A y los de afuera.', { slots: fila('solo A', 'afuera'), fichas: ['10', '6', '18', '8', '2'], meta: ['10', '6'], alto: 96, pista: 'Empieza por el centro.' }, '$18 - 8 = 10$; $30 - 24 = 6$.')],
    ['Operaciones',
      xpMira('dibujo', 'Segunda idea: **unión**, **intersección**, **diferencia** y **complemento**.', { dib: operaciones, v: { n: 0, a: 0, i: 0, b: 0, k: 0, t: '' }, alto: 214 }, [
        ['Dos conjuntos con elementos comunes.', { n: 1, t: 'A y B comparten el 3 y el 4' }],
        ['En alguno de los dos, sin repetir.', { a: 1, i: 1, b: 1, t: 'unión: {1, 2, 3, 4, 5}' }],
        ['En los dos a la vez.', { a: 0, b: 0, t: 'intersección: {3, 4}' }],
        ['En A, pero no en B.', { a: 1, i: 0, t: 'A − B: {1, 2}' }],
        ['Todo lo demás del universo.', { a: 0, k: 1, t: 'complemento de A: {5, 6, 7}' }],
      ], 'Alguno, los dos, uno y no el otro, lo demás.'),
      xpHaz('hoja', 'P = {a, e, o} y Q = {e, i}. Subraya **P − Q**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['{e}'], ['{i}'], ['{a, o}']], pista: 'Quita de P lo que también está en Q.' }, 'La e está en los dos: quedan a y o.')],
    ['Contar la unión',
      xpMira('dibujo', 'Tercera idea: al sumar, los **repetidos** se cuentan **dos** veces.', { dib: union, v: { a: 0, l: 0, d: 0, q: 0, c: 0 }, alto: 228 }, [
        ['Doce cantan y nueve bailan.', { a: 1 }],
        ['Cinco hacen las dos cosas.', { l: 1 }],
        ['Al sumar se contaron dos veces.', { d: 1 }, '$12 + 9 = 21$'],
        ['Se quitan una vez.', { q: 1 }, '$21 - 5 = 16$'],
        ['Con esa cuenta también se halla el cruce.', { c: 1 }, '$12 + 9 - 16 = 5$'],
      ], 'Sumar y quitar una vez lo repetido.'),
      xpHaz('fichas', 'En alguno hay 40; A tiene 25 y B, 23. Pon los de los dos y los de solo B.', { slots: fila('los dos', 'solo B'), fichas: ['8', '15', '48', '17', '23'], meta: ['8', '15'], alto: 96, pista: 'Suma y resta lo que pasa de 40.' }, '$48 - 40 = 8$ y $23 - 8 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De 100 hogares, 70 tienen internet y 50 televisión por cable; 15 no tienen nada. Subraya cuántos tienen las dos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['20'], ['35'], ['85']], pista: 'Quita primero los 15.' }, '$70 + 50 - 85 = 35$.')],
  ], 'Zonas, operaciones y repetidos.');

  xpLec('icf-ma-numeros-3', [
    ['Sumar lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en la **aritmética** siempre se **suma** lo mismo.', { dib: saltos, v: { s: 0, n: 0, f: 0, l: 0 }, alto: 206 }, [
        ['Empieza en cuatro y suma seis.', { s: 1 }],
        ['El segundo es diez.', { n: 1 }],
        ['Al lugar diez se llega con nueve saltos.', { n: 9 }, '$9 \\cdot 6 = 54$'],
        ['Cuatro más 54 son 58.', { f: 1 }],
        ['Siempre un salto menos que el lugar.', { l: 1 }],
      ], 'Primero más (lugar − 1) saltos.'),
      xpHaz('fichas', '9, 13, 17… Pon el salto y el término del lugar 6.', { slots: fila('salto', 'lugar 6'), fichas: ['4', '29', '33', '24', '6'], meta: ['4', '29'], alto: 96, pista: 'Son cinco saltos.' }, '$9 + 5 \\cdot 4 = 29$.')],
    ['Multiplicar por lo mismo',
      xpMira('dibujo', 'Segunda idea: en la **geométrica** siempre se **multiplica** por lo mismo.', { dib: razon, v: { a: 0, b: 0, c: 0, d: 0, e: 0, k: 1.5, g: [], r: [], t: '' }, alto: 218 }, [
        ['Se divide uno entre el anterior: dos.', { a: 5, b: 10, c: 20, d: 40, g: ['× 2', '× 2', '× 2'], t: '5, 10, 20, 40' }],
        ['También puede ir bajando.', { a: 81, b: 27, c: 9, d: 3, g: ['× 1/3', '× 1/3', '× 1/3'], t: '81, 27, 9, 3' }],
        ['Cuatro pasos para el lugar cinco.', { a: 5, b: 10, c: 20, d: 40, e: 80, g: ['× 2', '× 2', '× 2', '× 2'], t: 'lugar 5: 5 · 2⁴ = 80' }],
        ['Los saltos crecen: no es ni una ni otra.', { a: 1, b: 3, c: 6, d: 10, e: 0, k: 10, g: ['+ 2', '+ 3', '+ 4'], t: '1, 3, 6, 10' }],
        ['Resta y divide para saber.', { r: ['× 3', '× 2', '× 1.67'] }],
      ], 'Primero por razón a la (lugar − 1).'),
      xpHaz('fichas', '2, 10, 50… Pon la razón y el lugar 5.', { slots: fila('razón', 'lugar 5'), fichas: ['5', '1250', '250', '8', '6250'], meta: ['5', '1250'], alto: 96, pista: 'Multiplica por 5 cuatro veces.' }, '$2 \\cdot 5^4 = 1\\,250$.')],
    ['El límite',
      xpMira('dibujo', 'Tercera idea: algunas sucesiones se **acercan** a un número sin pasarlo.', { dib: mitad, v: { n: 0, t: '' }, alto: 150 }, [
        ['Cada paso recorre la mitad de lo que falta.', {}],
        ['Primero se recorre la mitad.', { n: 1, t: '1/2' }, '$\\tfrac12$'],
        ['Luego van tres cuartos del camino.', { n: 2, t: '3/4' }],
        ['Luego van siete octavos del camino.', { n: 3, t: '7/8' }],
        ['Se acerca a uno todo lo que se quiera.', { n: 8, t: 'se acerca a 1' }],
      ], 'El límite es a donde se acerca.'),
      xpHaz('hoja', 'Subraya a qué se acerca 7 − 1/n.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['7'], ['6'], ['0']], pista: 'Piensa en un n enorme.' }, 'La fracción casi desaparece.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un remedio: 20 mg hoy y cada día la mitad. Subraya a cuánto se acerca el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['30 mg'], ['40 mg'], ['Crece sin parar']], pista: 'Siempre falta lo último que se tomó.' }, '$20 + 10 + 5 + \\ldots$ se acerca a 40.')],
  ], 'Sumar, multiplicar y acercarse.');
}
;
//#archivo js/explora-icf-ma-12-pasos.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones», paso a paso (spec
// 2026-11-28-preicfes-paso-a-paso): desde el promedio, la mediana, la fracción y el conjunto hasta lo que pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Ahorros de cuatro amigos (a, b, c, e, en miles); m enciende el promedio 5 y d las desviaciones.
  const ahorros = (v, K) => {
    const Y = q => 150 - q * 14;
    return [v.a, v.b, v.c, v.e].map((q, i) => {
      const x = 60 + i * 64;
      return K.r(x, Y(q), 36, q * 14, 'fa', 3) + K.t(x + 18, 168, String(Math.round(q)), 's tm') + K.f(v.d, K.l(x + 18, Y(q), x + 18, Y(5), 'lo gr'));
    }).join('') + K.l(40, 150, 320, 150, 'lm') + K.f(v.m, K.l(40, Y(5), 320, Y(5), 'lg d') + K.t(322, Y(5) + 4, '5', 's tg', 'start')) + K.t(170, 22, v.t || '', 'ta');
  };
  // Siete tiempos que se ordenan (o de 0 a 1); m resalta la mediana.
  const DES = [9, 3, 7, 1, 12, 5, 8], ORD = [...DES].sort((a, b) => a - b);
  const ordena = (v, K) => DES.map((n, i) => {
    const x = K.lerp(40 + i * 43, 40 + ORD.indexOf(n) * 43, v.o);
    return K.r(x - 16, 50, 32, 32, v.m && n === 7 ? 'fg' : 'fc', 4) + K.t(x, 72, n, 'b');
  }).join('') + K.f(v.m, K.t(169, 110, 'mediana: 7', 's tg')) + K.t(170, 128, v.t || '', 'ta');
  // Dos cajas sobre una recta de 0 a 12: A (2, 4, 6, 7, 10) y B (3, 5, 8, 11, 12).
  const cajas = (v, K) => {
    const X = x => 30 + x * 23, una = (q, y, cls) => K.l(X(q[0]), y + 12, X(q[4]), y + 12, 'gr') + K.r(X(q[1]), y, X(q[3]) - X(q[1]), 24, cls, 2) +
      K.f(v.m, K.l(X(q[2]), y, X(q[2]), y + 24, 'lo gr'));
    let h = K.l(30, 140, 310, 140, 'lm');
    for (let i = 0; i <= 12; i += 2) h += K.t(X(i), 158, i, 's tm');
    return h + una([2, 4, 6, 7, 10], 40, 'fa') + una([3, 5, 8, 11, 12], 90, 'fg') + K.t(16, 57, 'A', 'b ta') + K.t(16, 107, 'B', 'b tg') +
      K.f(v.q, K.l(X(8), 82, X(12), 82, 'lg gr') + K.t(X(10), 78, 'la mitad de B', 's tg')) + K.f(v.l, K.t(170, 22, 'caja más larga: más regados', 's')) + K.t(170, 176, v.t || '', 'ta');
  };
  // Horas de estudio y puntaje: aparecen n puntos; l guía de Ana; r tendencia; o un punto raro; e predicción lejana.
  const PT = [[1, 30], [2, 40], [3, 42], [4, 55], [5, 58], [6, 70]];
  const nube = (v, K) => {
    const X = x => 50 + x * 36, Y = y => 160 - y * 1.8;
    let h = K.l(40, 160, 320, 160, 'lm') + K.l(40, 20, 40, 160, 'lm') + K.t(318, 176, 'horas', 's tm', 'end') + K.t(46, 18, 'puntaje', 's tm', 'start');
    for (let i = 1; i <= 6; i++) h += K.t(X(i), 176, i, 's tm');
    h += K.f(v.r, K.l(X(0.6), Y(26.8), X(6.4), Y(73.2), 'lg d'));
    h += K.f(v.e, K.l(X(6.4), Y(73.2), X(7.4), Y(81.2), 'lo d') + K.t(X(7.4), Y(81.2) + 24, '¿?', 'b', 'end'));
    h += PT.slice(0, Math.round(v.n)).map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('');
    h += K.f(v.l, K.l(X(2), Y(40), X(2), 160, 'lg d') + K.l(40, Y(40), X(2), Y(40), 'lg d') + K.t(X(2) + 8, Y(40) - 6, 'Ana (2, 40)', 's', 'start'));
    return h + K.f(v.o, K.c(X(5.5), Y(22), 6, 'fF') + K.t(X(5.5) - 10, Y(22) + 4, 'raro', 's', 'end'));
  };
  // Barra partida en d pedazos iguales, con n pintados.
  const barra = (v, K) => {
    const d = Math.round(v.d), w = 260 / d;
    let h = '';
    for (let i = 0; i < d; i++) h += K.r(40 + i * w, 50, w - 3, 40, i < Math.round(v.n) ? 'fa' : 'fc', 3);
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Un conjunto: e pone a martes y miércoles adentro; f pone el lunes afuera.
  const conjunto = (v, K) => K.r(16, 8, 308, 140, 'fn', 6) + K.c(130, 80, 62, 'fa') + K.t(312, 28, 'días de la semana', 's tm', 'end') + K.t(130, 32, 'empiezan por m', 's ta') +
    K.f(v.e, K.t(130, 76, 'martes', 'b') + K.t(130, 100, 'miércoles', 'b')) + K.f(v.f, K.t(260, 90, 'lunes', 'b')) + K.t(170, 170, v.t || '', 'ta');
  // Venn de fútbol (F) y baloncesto (B) en un grupo de 40.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(80, 28, 'F', 'b ta') + K.t(262, 28, 'B', 'b tg') +
    K.f(v.b, K.t(170, 78, '7', 'b')) + K.f(v.a, K.t(112, 78, '11', 'b')) + K.f(v.c, K.t(228, 78, '8', 'b')) + K.f(v.u, K.t(300, 128, '14', 'b')) + K.t(170, 160, v.t || '', 'ta');
  // Cuatro diagramas de teatro (T) y canto (C); n: rótulo de cada uno.
  const DG = [[[45, 40, 22], [115, 40, 22]], [[80, 44, 16], [80, 40, 34]], [[80, 40, 34], [80, 44, 16]], [[64, 40, 26], [100, 40, 26]]];
  const diagramas = (v, K) => DG.map((cs, i) => {
    const ox = 14 + (i % 2) * 166, oy = 8 + Math.floor(i / 2) * 92;
    const [t, c] = cs, nt = i === 2 ? 'C' : 'T';
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 150, oy + 18, (v.n || [])[i] || '', 's tm', 'end') +
      (i === 1 ? K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg') + K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') : i === 2 ? K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')
        : K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')) +
      (i === 1 ? K.t(ox + 80, oy + 52, 'T', 's') + K.t(ox + 80, oy + 24, 'C', 's') : i === 2 ? K.t(ox + 80, oy + 52, 'C', 's') + K.t(ox + 80, oy + 24, 'T', 's')
        : K.t(ox + t[0] - (i === 3 ? 10 : 0), oy + 48, nt, 's') + K.t(ox + c[0] + (i === 3 ? 10 : 0), oy + 48, 'C', 's'));
  }).join('') + K.t(170, 196, v.t || '', 'ta');
  // n cuadrados hechos con palillos.
  const palillos = (v, K) => {
    const n = Math.round(v.n), x0 = 40, y0 = 40, s = 44;
    let h = '';
    for (let k = 0; k <= n; k++) h += K.l(x0 + k * s, y0, x0 + k * s, y0 + s, 'la gr');
    for (let k = 0; k < n; k++) h += K.l(x0 + k * s, y0, x0 + (k + 1) * s, y0, 'la gr') + K.l(x0 + k * s, y0 + s, x0 + (k + 1) * s, y0 + s, 'la gr');
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Dos grupos con el mismo rango: puntos apilados sobre dos rectas.
  const engano = (v, K) => {
    const X = x => 20 + x * 32, L = [[76, [[2, 0], [5, 0], [5, 1], [5, 2], [8, 0]], 'fA'], [176, [[2, 0], [2, 1], [5, 0], [8, 0], [8, 1]], 'fG']];
    let h = K.f(v.p, K.l(X(5), 24, X(5), 80, 'lm d') + K.l(X(5), 124, X(5), 180, 'lm d') + K.t(X(5), 16, 'promedio 5', 's tm'));
    L.forEach(([y, d, tono], g) => {
      h += K.l(X(1), y, X(9), y, 'lm') + K.t(20, y - 8, 'AB'[g], g ? 'b tg' : 'b ta');
      d.forEach(([x, k], i) => { h += K.f(v.d * 5 - i, K.c(X(x), y - 11 - k * 15, 6.5, tono)); });
      h += K.f(v.r, K.l(X(2), y + 12, X(8), y + 12, 'lf gr') + K.l(X(2), y + 6, X(2), y + 18, 'lf') + K.l(X(8), y + 6, X(8), y + 18, 'lf') + K.t(X(3.5), y + 30, 'rango 6', 's tf'));
    });
    h += K.f(v.a, `<ellipse class="xl la d" cx="${X(5)}" cy="50" rx="16" ry="28"/>` + K.t(322, 46, 'apretado', 's ta', 'end'));
    h += K.f(v.b, VV.flecha(X(5) - 6, 136, X(2) + 6, 136, 'lg gr', { fluye: true }) + VV.flecha(X(5) + 6, 136, X(8) - 6, 136, 'lg gr', { fluye: true }) +
      K.t(X(3.5), 129, '3', 's tg') + K.t(X(6.5), 129, '3', 's tg') + K.t(322, 130, 'regado', 's tg', 'end'));
    h += K.f(v.e, K.t(322, 106, 'desviación ≈ 1.9', 's ta', 'end') + K.t(322, 206, 'desviación ≈ 2.7', 's tg', 'end'));
    return h + K.f(v.m, K.t(170, 228, 'B está más disperso', 'tg'));
  };
  // 3/8, 0.4 y 35 %: cada uno como barra y todos sobre la misma recta.
  const comparar = (v, K) => {
    let h = K.f(v.a, VV.barra(20, 28, 300, 14, 0.375 * v.a, 'fA', '3/8 = 3 ÷ 8', '0.<tspan>375</tspan>')) +
      K.f(v.b, VV.barra(20, 70, 300, 14, 0.4 * v.b, 'fG', '0.4', '0.<tspan>400</tspan>')) + K.f(v.c, VV.barra(20, 112, 300, 14, 0.35 * v.c, 'fF', '35 % = 35 ÷ 100', '0.<tspan>350</tspan>'));
    const X = x => 40 + (x - 0.3) * 1733;
    h += K.f(v.o, K.l(24, 176, 320, 176, 'lm') + [0.3, 0.35, 0.4, 0.45].map(x => K.l(X(x), 171, X(x), 181, 'lm') + K.t(X(x), 198, x.toFixed(2), 's tm')).join('') +
      [[0.35, '35 %', 'fF', 'tf'], [0.375, '3/8', 'fA', 'ta'], [0.4, '0.4', 'fG', 'tg']].map(([x, s, f, c]) => VV.punto(X(K.lerp(0.3, x, v.o)), 176, f, 6) + K.t(X(x), 156, s, 's ' + c)).join(''));
    return h + K.f(v.t, VV.flecha(X(0.375), 226, X(0.375), 206, 'la') + VV.chip(X(0.375), 240, 'queda en medio', 'fa'));
  };
  // Diez términos en barras: el décimo solo, o todos emparejados en cinco columnas de 24.
  const parejas = (v, K) => {
    const X = i => 22 + i * 30, A = i => (3 + 2 * i) * 5, p = v.p;
    let h = K.t(170, 20, p > 0.5 ? 'cinco parejas de 24' : '3, 5, 7… cada vez 2 más', 'tm') + K.l(14, 170, 326, 170, 'lm');
    for (let i = 0; i < 10; i++) {
      const arriba = i > 4, j = arriba ? 9 - i : i, x = K.lerp(X(i), X(j), p), pie = arriba ? 170 - p * A(j) : 170;
      const tono = i === 9 && v.t > 0.5 ? 'ff' : arriba && p > 0.5 ? 'fg' : i === 9 && v.k > 0.5 ? 'fg' : v.s > 0.5 ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(x, pie - A(i), 22, A(i), tono, 3) + K.f(1 - 20 * p, K.t(x + 11, pie - A(i) - 6, 3 + 2 * i, i === 9 && v.k > 0.5 ? 'b tg' : 's')));
    }
    for (let j = 0; j < 5; j++) h += K.f(4 * p - 3, K.t(X(j) + 11, 44, '24', 's tg'));
    h += K.f(4 * p - 3, K.t(248, 108, '5 · 24', 'b ta') + K.t(248, 134, '= 120', 'b ta'));
    h += K.f(v.k * (1 - v.t), K.t(170, 196, 'término 10: 3 + 9 · 2 = 21', 'tg'));
    return h + K.f(2 * v.t - 1, K.t(170, 196, 'término 10: 21, pero la suma: 120', 'tf'));
  };

  xpAmplia('icf-ma-dispersion-1', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: qué tan lejos del promedio',
        xpMira('dibujo', 'Antes de la varianza: la **desviación** de un dato es cuánto se aleja del **promedio**.', { dib: ahorros, v: { a: 2, b: 4, c: 6, e: 8, m: 0, d: 0, t: '' }, alto: 180 }, [
          ['En «Promedio, mediana y moda» viste que el promedio reparte todo en partes iguales.', {}],
          ['Cuatro amigos ahorraron 2, 4, 6 y 8 mil.', { t: 'ahorros en miles' }],
          ['Si lo juntan y lo reparten igual, cada uno tendría cinco.', { m: 1, t: 'promedio: 5' }, '$20 \\div 4 = 5$'],
          ['La desviación de cada dato es lo que le falta o le sobra para llegar al promedio.', { d: 1 }],
          ['El de 2 queda a tres por debajo; el de 8, a tres por encima.', { t: 'se alejan 3, 1, 1 y 3' }],
          ['La dispersión dice qué tan lejos quedan, en general, del promedio.', {}],
        ], 'Desviación: distancia de un dato al promedio.'),
        xpHaz('fichas', 'Datos: 10, 12, 14 y 16. Pon el promedio y cuánto se aleja de él el 10.', { slots: fila('promedio', 'se aleja'), fichas: ['13', '3', '6', '12', '52'], meta: ['13', '3'], alto: 96, pista: 'Suma, reparte entre 4 y luego resta.' }, '$52 \\div 4 = 13$ y $13 - 10 = 3$.')],
    ],
    despues: [
      ['Más difícil: el rango engaña',
        xpMira('dibujo', 'El **rango** solo mira los dos extremos. Dos grupos pueden tener el mismo rango y estar muy distinto de regados.', { dib: engano, v: { d: 0, p: 0, r: 0, a: 0, b: 0, m: 0, e: 0 }, alto: 236 }, [
          ['Los dos grupos van de dos a ocho y su promedio es cinco.', { d: 1, p: 1, r: 1 }, '$25 \\div 5 = 5$'],
          ['En A, tres datos están justo en el promedio.', { a: 1 }],
          ['En B, cuatro datos están a tres de distancia.', { b: 1 }],
          ['B está más disperso aunque el rango sea igual.', { m: 1 }],
          ['Por eso la desviación estándar mira a todos los datos.', { e: 1 }],
        ], 'El rango mira dos datos; la desviación mira a todos.'),
        xpHaz('hoja', 'Los tres grupos tienen promedio 7. Subraya el de **mayor** desviación estándar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['7, 7, 7, 7'], ['4, 6, 8, 10'], ['1, 7, 7, 13']], pista: 'Mira qué tan lejos del 7 quedan los datos, y cuánto pesan los lejanos.' }, 'Se alejan 6, 0, 0 y 6: sus cuadrados suman 72.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos atletas tienen el mismo promedio, 12.0 s, en 100 m. La desviación de Juan es 0.2 s y la de Pedro, 0.9 s. ¿Qué conclusión es válida?', { letras: ['A', 'B', 'C', 'D'], paras: [['Juan es más rápido.'], ['Los tiempos de Juan son más parejos.'], ['Pedro corrió más carreras.'], ['Pedro siempre corre más lento.']] }, [
        ['La desviación dice qué tan parejos son, no quién gana.', {}],
        ['Con el mismo promedio, ninguno es más rápido en general.', { luz: [0], nota: { 0: 'no lo dice' } }],
        ['La desviación no cuenta cuántas carreras hubo.', { luz: [2], nota: { 2: 'no lo dice' } }],
        ['«Siempre» es un absoluto que los datos no permiten.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Menor desviación: tiempos más parecidos entre sí. Sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Menor desviación es más parejo, no mejor ni más rápido.'),
      xpHaz('hoja', 'Dos panaderías venden en promedio 50 panes al día; la desviación de A es 4 y la de B, 15. Subraya la conclusión válida.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['A vende más panes.'], ['B nunca vende 50 panes.'], ['Las ventas de A cambian menos de un día a otro.'], ['B tiene más clientes.']], pista: 'La desviación mide cuánto cambian los datos, no cuánto se vende.' }, 'Desviación 4 frente a 15: A es más estable.')],
    cierre: 'La dispersión mide qué tan lejos del promedio quedan los datos; menor desviación es más parejo, no mejor.',
  });

  xpAmplia('icf-ma-dispersion-2', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: ordenar y el del medio',
        xpMira('dibujo', 'Percentiles y cajas se construyen con una sola idea: **ordenar** los datos y buscar el **del medio**.', { dib: ordena, v: { o: 0, m: 0, t: '' }, alto: 140 }, [
          ['En «Promedio, mediana y moda» viste que la mediana es el dato del medio.', {}],
          ['Siete tiempos de llegada, en minutos, en desorden.', { t: 'en desorden' }],
          ['Primero se ordenan de menor a mayor.', { o: 1, t: 'en orden' }],
          ['El del medio deja tres a cada lado: es siete.', { m: 1, t: 'tres a cada lado' }],
          ['Con un número par de datos, se promedian los dos del centro.', { t: 'par: promedio de los dos centrales' }],
        ], 'Ordena; la mediana deja la misma cantidad de datos a cada lado.'),
        xpHaz('fichas', 'Datos: 6, 2, 9, 4, 11, 7. Pon los dos del centro y la mediana.', { slots: fila('centro 1', 'centro 2', 'mediana'), fichas: ['6', '7', '6.5', '4', '9'], meta: ['6', '7', '6.5'], alto: 96, pista: 'Ordena primero; con seis datos, el medio queda entre el tercero y el cuarto.' }, '2, 4, 6, 7, 9, 11: la mediana es $\\tfrac{6 + 7}{2} = 6.5$.')],
    ],
    despues: [
      ['Más difícil: comparar dos cajas',
        xpMira('dibujo', 'El examen pone **dos cajas** juntas y pide comparar. Cada caja tiene un cuarto de los datos en cada tramo.', { dib: cajas, v: { m: 0, q: 0, l: 0, t: '' }, alto: 184 }, [
          ['La línea de adentro es la mediana: seis en A y ocho en B.', { m: 1 }],
          ['La mediana no es el promedio: el promedio puede ser otro.', { t: 'mediana no es promedio' }],
          ['En B, la mitad de los datos pasa de ocho; en A, menos de la cuarta parte.', { q: 1 }],
          ['Una caja más larga indica datos más regados, no más datos.', { l: 1 }],
          ['Las dos pueden tener la misma cantidad de datos.', { t: 'mismo número de datos' }],
        ], 'La caja muestra dónde está cada cuarto, no cuántos datos hay.'),
        xpHaz('hoja', 'Una caja tiene mínimo 10, cuartiles 20, 25 y 30, y máximo 50. Subraya qué parte de los datos está entre 20 y 30.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['25 %'], ['50 %'], ['75 %']], pista: 'Entre el primer y el tercer cuartil está la caja.' }, 'La caja guarda la mitad central: dos cuartos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una prueba de 400 estudiantes, Sara quedó en el percentil 90. ¿Qué afirmación es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sara sacó 90 puntos.'], ['Sara respondió bien el 90 % de las preguntas.'], ['Unos 360 estudiantes sacaron menos que Sara.'], ['Solo 10 estudiantes sacaron más que Sara.']] }, [
        ['El percentil es un lugar en la fila, no una nota.', {}],
        ['Esta toma el 90 como puntaje.', { luz: [0], nota: { 0: 'no es nota' } }],
        ['Esta lo toma como el porcentaje de preguntas buenas.', { luz: [1], nota: { 1: 'no es aciertos' } }],
        ['Esta confunde el 10 % con 10 personas: serían cuarenta.', { luz: [3], nota: { 3: '10 % no es 10' } }, '$0.10 \\cdot 400 = 40$'],
        ['El 90 % de 400 son 360 por debajo: sirve.', { luz: [2], nota: { 2: 'sirve' } }, '$0.9 \\cdot 400 = 360$'],
      ], 'Percentil p: el p % de los datos queda por debajo.'),
      xpHaz('hoja', 'De 250 aspirantes, Tomás quedó en el percentil 60. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Tomás sacó 60 puntos.'], ['Unos 150 aspirantes sacaron menos que Tomás.'], ['60 aspirantes sacaron más que él.'], ['Tomás acertó el 60 % de la prueba.']], pista: 'El percentil dice qué parte de los aspirantes quedó por debajo.' }, '$0.6 \\cdot 250 = 150$ por debajo.')],
    cierre: 'Ordena y busca el medio; la caja parte en cuartos y el percentil es un lugar en la fila, no una nota.',
  });

  xpAmplia('icf-ma-dispersion-3', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: un punto por persona',
        xpMira('dibujo', 'Un **diagrama de dispersión** pone un punto por cada caso, con **dos** datos: uno en cada eje.', { dib: nube, v: { n: 0, l: 0, r: 0, o: 0, e: 0 }, alto: 184 }, [
          ['En «Pendiente como razón de cambio» viste que una recta que sube tiene pendiente positiva.', {}],
          ['Aquí cada punto es una persona: horas de estudio y puntaje.', { n: 1 }],
          ['Ana estudió dos horas y sacó 40: su punto va en (2, 40).', { n: 2, l: 1 }],
          ['Con más personas aparece una nube de puntos.', { n: 6, l: 0 }],
          ['Si la nube sube, a más horas suele haber más puntaje.', { r: 1 }],
        ], 'Cada punto es un caso con dos datos; la nube muestra cómo van juntos.'),
        xpHaz('hoja', 'Cada punto es un día: temperatura y helados vendidos. La nube sube. Subraya lo que se puede leer.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los días más calientes suelen venderse más helados.'], ['Cada grado más vende exactamente 10 helados más.'], ['El calor no tiene relación con los helados.']], pista: 'Una nube que sube dice «suele», no «exactamente».' }, 'Una nube que sube: correlación positiva.')],
    ],
    despues: [
      ['Más difícil: el punto raro y predecir lejos',
        xpMira('dibujo', 'Dos trampas: un **punto raro** que cambia la lectura y **predecir** muy lejos de los datos medidos.', { dib: nube, v: { n: 6, l: 0, r: 1, o: 0, e: 0 }, alto: 184 }, [
          ['Esta nube sube con claridad.', {}],
          ['Aparece un punto raro: mucho estudio y poco puntaje.', { o: 1 }],
          ['Debilita la correlación, pero no la vuelve negativa.', {}],
          ['Otra trampa: alargar la línea muy lejos de los datos.', { e: 1 }],
          ['Con datos de 1 a 6 horas, predecir para 20 horas no es confiable.', {}],
        ], 'Un punto raro debilita; predecir fuera de los datos no es confiable.'),
        xpHaz('hoja', 'Con niños de 2 a 10 años, la línea es estatura = 6 · edad + 80, en cm. Subraya la predicción **menos** confiable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['A los 5 años: 110 cm'], ['A los 8 años: 128 cm'], ['A los 40 años: 320 cm']], pista: 'Busca la edad que queda fuera de los datos medidos.' }, 'Los 40 años están lejos de los datos: nadie mide 3.2 m.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En 30 ciudades, donde hay más bibliotecas hay menos delitos (r = −0.7). ¿Qué conclusión se apoya en los datos?', { letras: ['A', 'B', 'C', 'D'], paras: [['Construir bibliotecas baja los delitos.'], ['Hay una relación negativa y bastante fuerte entre las dos.'], ['No hay relación porque r es negativo.'], ['Toda ciudad con muchas bibliotecas tiene pocos delitos.']] }, [
        ['Los datos muestran que van juntas, no que una cause la otra.', {}],
        ['Esta afirma una causa: haría falta un experimento.', { luz: [0], nota: { 0: 'causa' } }],
        ['Esta lee el signo como si no hubiera relación.', { luz: [2], nota: { 2: 'signo' } }],
        ['Esta generaliza a todas: una correlación admite excepciones.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Negativa y bastante fuerte, sin hablar de causa: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Correlación dice sentido y fuerza; nunca causa ni «todos».'),
      xpHaz('hoja', 'En 50 familias, las que tienen más carros gastan más en comida (r = 0.6). Subraya la conclusión que se apoya en los datos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Comprar un carro hace gastar más en comida.'], ['Las familias con más carros suelen gastar más en comida.'], ['No hay relación: 0.6 está lejos de 1.'], ['Toda familia con dos carros gasta más que una con uno.']], pista: 'Descarta las que hablan de causa, de siempre o de ninguna relación.' }, 'Positiva y moderada: «suelen», sin causa.')],
    cierre: 'Cada punto es un caso; la nube dice si van juntas y qué tan fuerte, pero ir juntas no es causar.',
  });

  xpAmplia('icf-ma-numeros-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('dibujo', 'Una **fracción** parte un entero en pedazos iguales y toma algunos.', { dib: barra, v: { d: 5, n: 0, t: '' }, alto: 136 }, [
          ['En «Porcentajes y cambios» viste que el 25 % es la cuarta parte.', {}],
          ['El de abajo, el denominador, dice en cuántos pedazos iguales se parte.', { t: 'denominador: 5 pedazos' }],
          ['El de arriba, el numerador, dice cuántos pedazos se toman.', { n: 3, t: '3/5' }],
          ['La raya es una división: tres entre cinco da 0.6.', { t: '3/5 = 0.6' }, '$3 \\div 5 = 0.6$'],
          ['Y 0.6 es lo mismo que 60 de cada 100: el 60 %.', { t: '3/5 = 0.6 = 60 %' }],
        ], 'Abajo, en cuántas partes; arriba, cuántas se toman.'),
        xpHaz('fichas', 'Una barra está partida en 8 pedazos iguales y se pintan 2. Pon la fracción simplificada y su decimal.', { slots: fila('fracción', 'decimal'), fichas: ['1/4', '0.25', '1/8', '0.28', '4/2'], meta: ['1/4', '0.25'], alto: 96, pista: 'Dos de ocho es lo mismo que una de cuatro.' }, '$\\tfrac{2}{8} = \\tfrac{1}{4} = 0.25$.')],
    ],
    despues: [
      ['Más difícil: comparar formas distintas',
        xpMira('dibujo', 'Para comparar números escritos de distinta forma, se pasan **todos a decimal**. ¿Cuál es mayor: 3/8, 0.4 o 35 %?', { dib: comparar, v: { a: 0, b: 0, c: 0, o: 0, t: 0 }, alto: 254 }, [
          ['Tres octavos es tres entre ocho.', { a: 1 }, '$3 \\div 8 = 0.375$'],
          ['Al decimal se le agregan ceros para comparar cifra por cifra.', { b: 1 }],
          ['El porcentaje se divide entre cien.', { c: 1 }],
          ['Ya en decimales, se ordenan sin problema.', { o: 1 }],
          ['Trampa: creer que 3/8 es grande porque el ocho es grande.', { t: 1 }],
        ], 'Todo a decimal, con las mismas cifras, y después se compara.'),
        xpHaz('fichas', 'Pon el **mayor** y el **menor** de: 2/3, 0.6 y 65 %.', { slots: fila('mayor', 'menor'), fichas: ['2/3', '0.6', '65 %'], meta: ['2/3', '0.6'], alto: 96, pista: 'Pasa todos a decimal: 2 entre 3 da 0.666…' }, '0.666…, 0.6 y 0.65.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una célula mide $2 \\cdot 10^{-5}$ m y un grano de arena, $5 \\cdot 10^{-4}$ m. ¿Cuántas veces más grande es el grano?', { letras: ['A', 'B', 'C', 'D'], paras: [['2.5 veces'], ['25 veces'], ['250 veces'], ['0.04 veces']] }, [
        ['Cuántas veces más grande: se divide el grande entre el pequeño.', {}, '$\\tfrac{5 \\cdot 10^{-4}}{2 \\cdot 10^{-5}}$'],
        ['Los números de adelante: cinco entre dos es 2.5.', {}],
        ['Las potencias se restan: menos cuatro menos menos cinco es uno.', {}, '$10^{-4 - (-5)} = 10^1$'],
        ['Esta olvidó la potencia de diez.', { luz: [0], nota: { 0: 'sin la potencia' } }],
        ['Esta dividió al revés: daría menos de uno.', { luz: [3], nota: { 3: 'al revés' } }],
        ['2.5 por 10 da 25: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Divide los números de adelante y resta los exponentes.'),
      xpHaz('hoja', 'Un glóbulo rojo mide $8 \\cdot 10^{-6}$ m y una hormiga, $4 \\cdot 10^{-3}$ m. Subraya cuántas veces más larga es la hormiga.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['50 veces'], ['500 veces'], ['5 000 veces'], ['0.002 veces']], pista: 'Divide los números de adelante y resta los exponentes; 4 entre 8 da 0.5.' }, '$0.5 \\cdot 10^{3} = 500$.')],
    cierre: 'Fracción, decimal y porcentaje son el mismo número; para comparar, a decimal; en potencias, resta exponentes.',
  });

  xpAmplia('icf-ma-numeros-2', {
    conecta: 'icf-ma-azar-4',
    desde: [
      ['Desde cero: qué es un conjunto',
        xpMira('dibujo', 'Un **conjunto** es una colección bien definida: se sabe con seguridad quién está y quién no.', { dib: conjunto, v: { e: 0, f: 0, t: '' }, alto: 180 }, [
          ['En «Tablas y eventos dependientes» contaste casos en una tabla de dos entradas.', {}],
          ['Ejemplo: los días de la semana que empiezan por m.', { t: 'el rectángulo es el universo' }],
          ['Martes y miércoles cumplen: son sus elementos y van adentro.', { e: 1, t: 'elementos: adentro' }],
          ['El lunes no empieza por m: queda afuera, pero en el universo.', { f: 1, t: 'el resto: afuera' }],
          ['«Los días bonitos» no sería un conjunto: depende del gusto.', { t: 'bien definido: sin gustos' }],
        ], 'Conjunto: se sabe quién está; el rectángulo es el universo.'),
        xpHaz('hoja', 'Subraya la colección que **sí** es un conjunto bien definido.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las canciones bonitas'], ['Los números pares menores que 10'], ['Las personas altas del barrio']], pista: 'Busca la que no depende del gusto de cada quien.' }, '{2, 4, 6, 8}: no hay duda de quién está.')],
    ],
    despues: [
      ['Más difícil: «juega fútbol» no es «solo fútbol»',
        xpMira('dibujo', 'De 40 estudiantes, 18 juegan fútbol, 15 baloncesto y 7 los dos. Las palabras **solo** y **ninguno** mandan.', { dib: venn, v: { a: 0, b: 0, c: 0, u: 0, t: '' }, alto: 172 }, [
          ['«Juegan fútbol» incluye a los que también juegan baloncesto.', { t: '18 incluye a los 7' }],
          ['Siete juegan los dos: van al centro.', { b: 1, t: 'centro: 7' }],
          ['Solo fútbol: dieciocho menos siete, once.', { a: 1, t: 'solo F: 11' }, '$18 - 7 = 11$'],
          ['Solo baloncesto: quince menos siete, ocho.', { c: 1, t: 'solo B: 8' }, '$15 - 7 = 8$'],
          ['Ninguno: cuarenta menos los que están adentro.', { u: 1, t: 'ninguno: 14' }, '$40 - 26 = 14$'],
          ['Trampa: restar 18 y 15 de 40 sin quitar el cruce.', {}, '$40 - 33 = 7$'],
        ], 'Llena el centro primero; «solo» resta el cruce.'),
        xpHaz('fichas', 'De 50 personas, 30 leen noticias en el celular, 25 en papel y 12 de las dos formas. Pon solo papel y ninguna.', { slots: fila('solo papel', 'ninguna'), fichas: ['13', '7', '25', '12', '5'], meta: ['13', '7'], alto: 96, pista: 'Empieza por el centro, 12, y después cuenta los de adentro.' }, '$25 - 12 = 13$; adentro hay 43 y $50 - 43 = 7$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Todos los que hacen teatro (T) también cantan (C), pero algunos que cantan no hacen teatro. ¿Qué diagrama lo representa?', { dib: diagramas, v: { n: ['', '', '', ''], t: '' }, alto: 200 }, [
        ['«Todos los de teatro cantan»: nadie de teatro queda fuera de canto.', { t: 'T no se sale de C' }],
        ['Separados diría que nadie hace las dos cosas.', { n: ['nadie ambas', '', '', ''] }],
        ['Aquí canto está dentro de teatro: está invertido.', { n: ['nadie ambas', '', 'invertido', ''] }],
        ['Al cruzarse, queda gente de teatro que no canta.', { n: ['nadie ambas', '', 'invertido', 'T sobra'] }],
        ['Teatro dentro de canto, y canto con gente de sobra: sirve.', { n: ['nadie ambas', 'sirve', 'invertido', 'T sobra'] }],
      ], '«Todos los A son B»: el círculo de A va dentro del de B.'),
      xpHaz('hoja', 'Todas las aves tienen plumas y ningún reptil tiene plumas. Subraya cómo quedan los conjuntos de reptiles (R) y aves (A).', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['R y A se cruzan.'], ['R queda dentro de A.'], ['R y A quedan separados.'], ['A queda dentro de R.']], pista: 'Si un reptil no tiene plumas, ¿puede ser ave?' }, 'Ningún reptil es ave: no se tocan.')],
    cierre: 'Un conjunto deja claro quién está; llena el diagrama del centro hacia afuera y lee bien «todos» y «solo».',
  });

  xpAmplia('icf-ma-numeros-3', {
    conecta: 'icf-ma-curvas-2',
    desde: [
      ['Desde cero: una lista con lugares',
        xpMira('dibujo', 'Una **sucesión** es una lista en orden: primero, segundo, tercero… Cada lugar tiene su número.', { dib: palillos, v: { n: 0, t: '' }, alto: 136 }, [
          ['En «Exponenciales y logarítmicas» viste cantidades que se multiplican paso a paso.', {}],
          ['Con palillos, un cuadrado usa cuatro.', { n: 1, t: 'lugar 1: 4 palillos' }],
          ['Dos cuadrados pegados usan siete: el lado del medio se comparte.', { n: 2, t: '4, 7' }],
          ['Tres usan diez: cada cuadrado nuevo suma tres.', { n: 3, t: '4, 7, 10' }],
          ['Para el lugar n: uno más tres por n.', { n: 4, t: 'lugar n: 1 + 3n' }, '$1 + 3 \\cdot 4 = 13$'],
        ], 'La regla del lugar n permite saltar a cualquier término.'),
        xpHaz('fichas', 'Con la regla 1 + 3n, pon cuántos palillos usan 10 cuadrados y cuántos cuadrados se hacen con 61 palillos.', { slots: fila('10 cuadrados', 'con 61'), fichas: ['31', '20', '30', '21', '40'], meta: ['31', '20'], alto: 96, pista: 'Reemplaza n = 10; para 61, quita uno y divide entre tres.' }, '$1 + 30 = 31$ y $(61 - 1) \\div 3 = 20$.')],
    ],
    despues: [
      ['Más difícil: término o suma',
        xpMira('dibujo', 'El examen distingue **el término** de un lugar y **la suma** de varios. Sucesión 3, 5, 7…', { dib: parejas, v: { n: 0, k: 0, s: 0, p: 0, t: 0 }, alto: 206 }, [
          ['La sucesión 3, 5, 7… suma dos cada vez.', { n: 10 }],
          ['El término diez está a nueve saltos del tres.', { k: 1 }, '$3 + 9 \\cdot 2 = 21$'],
          ['La suma de los diez primeros junta todos los términos.', { k: 0, s: 1 }],
          ['Se emparejan primero y último: cinco parejas de 24.', { p: 1 }, '$5 \\cdot 24 = 120$'],
          ['Trampa: responder 21 cuando piden la suma.', { k: 1, t: 1 }],
        ], 'Término: un lugar. Suma: todos hasta ese lugar.'),
        xpHaz('fichas', '2, 6, 10, 14… Pon el término 8 y la suma de los 8 primeros.', { slots: fila('término 8', 'suma de 8'), fichas: ['30', '128', '32', '34', '256'], meta: ['30', '128'], alto: 96, pista: 'Siete saltos de 4; luego empareja el primero con el último.' }, '$2 + 7 \\cdot 4 = 30$ y $4 \\cdot 32 = 128$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tira de papel de 2 m se dobla por la mitad una y otra vez. ¿Qué afirmación sobre su largo es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Tras el tercer doblez mide 0.5 m.'], ['Su largo se acerca a 0.'], ['Pierde 0.5 m en cada doblez.'], ['Tras 4 dobleces mide 0.']] }, [
        ['Cada doblez multiplica el largo por un medio: 1, 0.5, 0.25…', {}, '$2 \\cdot \\tfrac{1}{2} = 1$'],
        ['Esta cuenta un doblez de menos: 0.5 m es tras el segundo.', { luz: [0], nota: { 0: 'un paso menos' } }],
        ['Esta resta siempre lo mismo: sería aritmética.', { luz: [2], nota: { 2: 'resta' } }],
        ['Esta dice que llega a cero: solo se acerca.', { luz: [3], nota: { 3: 'no llega' } }],
        ['El largo se achica sin fin hacia cero: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Multiplicar por menos de 1 acerca a cero sin llegar.'),
      xpHaz('hoja', 'Un tanque pierde la mitad de su agua cada semana; hoy tiene 80 litros. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En 2 semanas tiene 40 litros.'], ['Cada semana pierde 40 litros.'], ['El agua se acerca a 0 sin llegar a 0.'], ['En 4 semanas queda vacío.']], pista: 'Escribe 80, 40, 20, 10… y mira qué hace la lista.' }, '80, 40, 20, 10, 5… cada vez la mitad.')],
    cierre: 'Una sucesión es una lista con lugares: halla la regla, separa término de suma y mira a qué se acerca.',
  });
}
