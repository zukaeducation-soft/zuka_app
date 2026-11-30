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
