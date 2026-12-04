// Preicfes · Matemáticas · mundo icf-ma-cuentas: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: el puesto de huevos de doña Rosa (valor posicional), el taller de Mateo, que arregla una sumadora
// vieja (operar por partes), y la relojería de don Elías (múltiplos, divisores y primos). Cada una empieza con un problema del
// personaje, tiene su sorpresa a mitad de camino y vuelve al principio antes del cierre.
(() => {
  const R = Math.round, n = x => R(x);
  const mil = x => String(R(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const huevo = (K, x, y) => `<ellipse class="xf ff" cx="${K.n(x)}" cy="${K.n(y)}" rx="4.5" ry="6"/>`;
  // Cajas de cien, cubetas de diez y huevos sueltos: la pila de doña Rosa, cada cosa en su columna.
  const huevos = (K, cuantos, x, y) => {
    const c = Math.floor(cuantos / 100), d = Math.floor(cuantos / 10) % 10, u = cuantos % 10;
    let s = K.t(x + 40, y - 8, 'cajas · 100', 's tm') + K.t(x + 140, y - 8, 'cubetas · 10', 's tm') + K.t(x + 240, y - 8, 'huevos · 1', 's tm');
    for (let i = 0; i < c; i++) s += K.r(x + 10 + (i % 3) * 22, y + Math.floor(i / 3) * 22, 18, 18, 'fa', 3);
    for (let i = 0; i < d; i++) s += K.r(x + 106 + (i % 5) * 14, y + Math.floor(i / 5) * 34, 10, 30, 'fg', 2);
    for (let i = 0; i < u; i++) s += huevo(K, x + 214 + (i % 5) * 12, y + 8 + Math.floor(i / 5) * 16);
    return s;
  };
  // Perillas de cifras (millares, centenas, decenas, unidades) que suben y bajan; cada una lleva una sola cifra.
  const XS4 = [70, 135, 200, 265], Y0 = 160, PH = 11, NOMBRE = { m: 'UM', c: 'C', d: 'D', u: 'U' };
  const perillas = (K, v, ks) => ks.map((k, i) => {
    const x = XS4[i + 4 - ks.length];
    return K.l(x, Y0, x, Y0 - 9 * PH, 'lm') + K.r(x - 20, 14, 40, 34, 'fz', 6) + K.t(x, 38, n(v[k]), 'B') + K.t(x, Y0 + 26, NOMBRE[k], 's tm');
  }).join('');
  const manijasCifra = ks => ks.map((k, i) => ({ k, min: 0, max: 9, paso: 1, cara: 'v', r: 11, en: v => [XS4[i + 4 - ks.length], Y0 - v[k] * PH], de: (x, y) => (Y0 - y) / PH }));
  const valor = (v, ks) => ks.reduce((a, k) => a * 10 + n(v[k]), 0);
  const rielX = (mn, mx) => ({ en: x => 40 + (x - mn) / (mx - mn) * 260, de: px => mn + (px - 40) / 260 * (mx - mn) });
  const asaH = (k, mn, mx, y, et) => { const r = rielX(mn, mx); return { k, min: mn, max: mx, paso: 1, et, r: 11, cara: 'h', en: v => [r.en(v[k]), y], de: x => r.de(x) }; };

  // ================================================================ icf-ma-cuentas-1 · el puesto de huevos de doña Rosa
  xpCambia('icf-ma-cuentas-1', {
    'Cambia de tamaño con grupos de diez.': xpHaz('dibujo', 'Doña Rosa empaca **10 huevos** por cubeta y **10 cubetas** por caja. Lleva el contador hasta los huevos de **1 caja y 3 cubetas**.', {
      dib: (v, K) => huevos(K, n(v.h), 20, 34) + K.t(170, 150, `${n(v.h)} huevos`, 'b ta'), v: { h: 0 }, metas: { h: 130 }, alto: 200,
      manijas: [{ ...asaH('h', 0, 200, 178, 'huevos'), paso: 10 }],
      dice: v => (v.h === 130 ? 'Una caja y tres cubetas: 130 huevos.' : 'Cada cubeta son diez huevos; una caja, cien.') }, 'Diez de un tamaño hacen uno del siguiente: 1 caja y 3 cubetas son 130 huevos.'),
    'doscientos sesenta y nueve': null,
    '¿Qué número forman estos bloques?': xpHaz('dibujo', 'En el ábaco de doña Rosa hay que mostrar **6 centenas y 15 unidades**. Ninguna varilla puede tener más de 9 cuentas: sube las cuentas.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 6, d: 1, u: 5 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 615 ? 'Diez de las quince unidades hacen una decena: 615.' : 'Quince unidades no caben en una varilla: diez hacen una decena.') }, '6 centenas y 15 unidades son 6 centenas, 1 decena y 5 unidades: 615.'),
    'Escribe el número que forman.': xpHaz('dibujo', 'Doña Rosa anota **4 centenas y 7 unidades** de huevos, sin decenas. Ponlo en las perillas: la columna vacía también se escribe.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 4, d: 0, u: 7 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 407 ? 'El 0 guarda el puesto de las decenas: 407.' : 'Cada cantidad va en su columna.') }, 'Sin decenas se escribe un 0 en su lugar: 4 centenas y 7 unidades son 407.'),
    'Redondea cada número a la **decena**.': xpHaz('dibujo', 'Un paquete pesa **63 gramos** y la etiqueta lleva la **decena** más cercana. Mueve la etiqueta a esa decena.', {
      dib: (v, K) => { const X = q => 40 + (q - 40) / 50 * 260; let s = K.l(40, 100, 300, 100, 'lm'); for (let q = 40; q <= 90; q += 10) s += K.l(X(q), 94, X(q), 106, 'lm') + K.t(X(q), 124, q, 's tm'); for (let q = 41; q < 90; q++) if (q % 10) s += K.l(X(q), 97, X(q), 103, 'lm'); return s + K.c(X(63), 100, 5, 'fA') + K.t(X(63), 84, '63', 's ta'); },
      v: { r: 90 }, metas: { r: 60 }, alto: 190,
      manijas: [{ k: 'r', min: 40, max: 90, paso: 10, et: 'etiqueta', r: 11, cara: 'h', en: v => [40 + (v.r - 40) / 50 * 260, 156], de: x => 40 + (x - 40) / 260 * 50 }],
      dice: v => (v.r === 60 ? '63 está a 3 de 60 y a 7 de 70.' : 'Mira cuál decena queda más cerca del punto.') }, 'Redondear a la decena es escoger la decena más cercana: 63 queda en 60.'),
    'Cambia de a diez y escribe el número.': xpHaz('dibujo', 'Llegaron **3 cubetas** y **27 huevos** sueltos. Canjea diez sueltos por una cubeta hasta que los sueltos no pasen de 9.', {
      dib: (v, K) => {
        const k = n(v.k), d = 3 + k, u = 27 - 10 * k;
        let s = K.t(80, 24, 'cubetas', 's tm') + K.t(240, 24, 'sueltos', 's tm');
        for (let i = 0; i < d; i++) s += K.r(30 + i * 14, 40, 10, 30, 'fg', 2);
        for (let i = 0; i < u; i++) s += huevo(K, 190 + (i % 9) * 12, 46 + Math.floor(i / 9) * 16);
        return s + K.t(170, 130, `${d} cubetas y ${u} sueltos`, u > 9 ? 's tf' : 's ta');
      }, v: { k: 0 }, metas: { k: 2 }, alto: 200,
      manijas: [asaH('k', 0, 2, 172, 'canjes')],
      dice: v => (v.k === 2 ? 'Cinco cubetas y siete sueltos: 57.' : 'Todavía hay diez o más sueltos.') }, 'Canjear no cambia la cantidad: 3 cubetas y 27 sueltos son 5 cubetas y 7 sueltos, 57.'),
    'Hay 2 cajas de mil, 15 bolsas de cien y 9 sueltas.': xpHaz('dibujo', 'En la bodega hay **2 cajas de mil**, **15 bolsas de cien** y **9 sueltas**. Pon el total con las cuatro perillas: cada una lleva una sola cifra.', {
      dib: (v, K) => perillas(K, v, ['m', 'c', 'd', 'u']) + K.t(170, 208, mil(valor(v, ['m', 'c', 'd', 'u'])), 'b ta'), v: { m: 0, c: 0, d: 0, u: 0 }, metas: { m: 3, c: 5, d: 0, u: 9 }, alto: 218,
      manijas: manijasCifra(['m', 'c', 'd', 'u']),
      dice: v => (valor(v, ['m', 'c', 'd', 'u']) === 3509 ? 'Diez bolsas de cien hacen otro mil: 3 509.' : 'Quince bolsas de cien son mil quinientos.') }, '2 000 + 1 500 + 9 = 3 509: diez bolsas de cien forman otro millar.'),
    'En una colecta hay 4 billetes de mil': xpHaz('dibujo', 'En una colecta hay **4 billetes de mil**, **3 monedas de cien** y **6 de un peso**. Pon el total con las perillas.', {
      dib: (v, K) => perillas(K, v, ['m', 'c', 'd', 'u']) + K.t(170, 208, mil(valor(v, ['m', 'c', 'd', 'u'])), 'b ta'), v: { m: 0, c: 0, d: 0, u: 0 }, metas: { m: 4, c: 3, d: 0, u: 6 }, alto: 218,
      manijas: manijasCifra(['m', 'c', 'd', 'u']),
      dice: v => (valor(v, ['m', 'c', 'd', 'u']) === 4306 ? 'Sin decenas: el cero guarda el puesto.' : 'Cada clase de billete o moneda va en su columna.') }, 'Cuatro millares, tres centenas, ninguna decena y seis unidades: 4 306.'),
    '$': xpHaz('dibujo', 'Doña Rosa ya escribe bien sus cuentas. Mañana vende **2 cubetas y 7 huevos** a cada uno de **3 clientes**: para eso se opera por partes, lo que viene.', {
      dib: (v, K) => huevos(K, n(v.h), 20, 34) + K.t(170, 150, `${n(v.h)} huevos para 3 clientes`, 'b ta'), v: { h: 0 }, metas: { h: 81 }, alto: 200, prepara: 'icf-ma-cuentas-2',
      manijas: [asaH('h', 0, 120, 178, 'huevos')],
      dice: v => (v.h === 81 ? '6 cubetas y 21 huevos: 81, sumando por partes.' : 'Junta las cubetas por un lado y los huevos por otro.') }, '3 veces 27: 6 cubetas y 21 huevos, que son 8 cubetas y 1 huevo, 81.'),
  });

  // ================================================================ icf-ma-cuentas-2 · el taller de Mateo y la sumadora vieja
  const colX = [110, 170, 230], cif = (x, k) => Math.floor(x / 10 ** k) % 10;
  xpCambia('icf-ma-cuentas-2', {
    'Suma y resta juntando o quitando.': xpHaz('dibujo', 'Mateo tenía **8 tornillos** en el banco y le traen **5** más. Lleva el contador hasta los que tiene ahora.', {
      dib: (v, K) => { let s = ''; for (let i = 0; i < 8; i++) s += K.c(40 + i * 18, 50, 7, 'fA'); for (let i = 0; i < 5; i++) s += K.c(40 + (8 + i) * 18, 50, 7, 'fg'); return s + K.t(170, 100, `${n(v.t)} tornillos`, 'b ta'); },
      v: { t: 0 }, metas: { t: 13 }, alto: 190,
      manijas: [asaH('t', 0, 20, 150, 'tornillos')],
      dice: v => (v.t === 13 ? 'Juntar es sumar: 8 + 5 = 13.' : 'Cuenta los de los dos colores.') }, 'Sumar es juntar: $8 + 5 = 13$.'),
    'Alinea en tu cabeza y suma.': xpHaz('dibujo', 'La sumadora escribe $205 + 43$ si cada cifra va debajo de su lugar. Pon el total con las perillas.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `205 + 43 = ${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 2, d: 4, u: 8 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 248 ? 'Unidades con unidades y decenas con decenas: 248.' : 'El 43 no tiene centenas: su 4 va en las decenas.') }, 'Alinear es poner unidades bajo unidades: $205 + 43 = 248$.'),
    'En $596 + 238$, empieza por las unidades': xpHaz('dibujo', 'Mateo arregla una sumadora vieja. En $596 + 238$, pon cada palanca en lo que se lleva: la máquina escribe con lo que le llega.', {
      dib: (v, K) => {
        const k1 = n(v.k1), k2 = n(v.k2), u = 6 + 8, d = 9 + 3 + k1, c = 5 + 2 + k2;
        let s = '';
        [[596, 40], [238, 76]].forEach(([q, y]) => colX.forEach((x, j) => { s += K.t(x, y, cif(q, 2 - j), 'B'); }));
        s += K.t(70, 76, '+', 'B') + K.l(80, 88, 260, 88, 'la gr');
        s += K.t(colX[0], 120, c, 'b ta') + K.t(colX[1], 120, d % 10, 'b ta') + K.t(colX[2], 120, u % 10, 'b ta');
        return s + [200, 140].map(x => K.l(x, 186, x, 156, 'lm') + K.t(x, 204, 'lleva', 's tm')).join('');
      }, v: { k1: 0, k2: 0 }, metas: { k1: 1, k2: 1 }, alto: 212,
      manijas: [['k1', 200], ['k2', 140]].map(([k, x]) => ({ k, min: 0, max: 1, paso: 1, cara: 'v', r: 11, en: v => [x, 186 - v[k] * 30], de: (px, y) => (186 - y) / 30 })),
      dice: v => (v.k1 === 1 && v.k2 === 1 ? '6 + 8 = 14 lleva 1; 9 + 3 + 1 = 13 lleva 1: 834.' : 'Mira cada columna: ¿pasa de 9?') }, 'Se lleva 1 cuando una columna pasa de 9: $596 + 238 = 834$.'),
    'Resta y comprueba en tu cabeza sumando.': xpHaz('dibujo', 'Para $52 - 17$, busca el número que, sumándole 17, vuelve a dar 52. Así se comprueba una resta.', {
      dib: (v, K) => { const r = n(v.r), x = r + 17; return K.r(40, 50, r * 4, 26, 'fg', 3) + K.r(40 + r * 4, 50, 17 * 4, 26, 'fa', 3) + K.l(40 + 52 * 4, 40, 40 + 52 * 4, 86, 'la d') + K.t(40 + 52 * 4, 32, '52', 's tm') + K.t(170, 116, `${r} + 17 = ${x}`, x === 52 ? 'b to' : 'b ta'); },
      v: { r: 20 }, metas: { r: 35 }, alto: 190,
      manijas: [asaH('r', 20, 45, 156, 'resultado')],
      dice: v => (v.r === 35 ? '35 + 17 = 52: la resta está bien.' : 'Ajusta hasta que la barra llegue justo a 52.') }, 'Restar y sumar se deshacen: $52 - 17 = 35$ porque $35 + 17 = 52$.'),
    'En $95 - 49$, después de prestar': xpHaz('dibujo', 'En $95 - 49$ hay que quitar 9 cubitos y solo hay 5. Rompe barras de diez en cubitos, **las justas**, para poder quitar.', {
      dib: (v, K) => {
        const r = n(v.r), b = 9 - r, u = 5 + 10 * r;
        let s = K.t(70, 24, 'barras', 's tm') + K.t(240, 24, 'cubitos', 's tm');
        for (let i = 0; i < b; i++) s += K.r(20 + i * 12, 36, 8, 30, 'fg', 2);
        for (let i = 0; i < u; i++) s += K.r(180 + (i % 10) * 12, 40 + Math.floor(i / 10) * 12, 9, 9, 'ff', 2);
        return s + K.t(170, 128, `${b} barras y ${u} cubitos`, u >= 9 && u - 9 <= 9 ? 's ta' : 's tf');
      }, v: { r: 0 }, metas: { r: 1 }, alto: 200,
      manijas: [asaH('r', 0, 2, 172, 'barras rotas')],
      dice: v => (v.r === 1 ? 'Con una barra rota: 8 − 4 = 4 y 15 − 9 = 6. Da 46.' : v.r > 1 ? 'Rompiste de más: quedan más de 9 cubitos.' : 'Así no alcanzan los cubitos.') }, 'Prestar es romper una barra: 9 barras y 5 cubitos son 8 barras y 15 cubitos.'),
    'Cuenta grupos iguales.': xpHaz('dibujo', 'En la lección anterior armaste grupos de diez. Multiplicar también es contar grupos iguales: arma filas de **6** tornillos hasta tener **24**.', {
      dib: (v, K) => { const f = n(v.f); let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < 6; j++) s += K.c(90 + j * 26, 30 + i * 24, 8, 'fA'); return s + K.t(170, 190, `${f} filas de 6 = ${6 * f}`, 'b ta'); },
      v: { f: 1 }, metas: { f: 4 }, alto: 210, conecta: 'icf-ma-cuentas-1',
      manijas: [{ k: 'f', min: 1, max: 6, paso: 1, cara: 'v', r: 11, en: v => [270, 30 + (v.f - 1) * 24], de: (x, y) => 1 + (y - 30) / 24 }],
      dice: v => (v.f === 4 ? '4 filas de 6 son 24.' : 'Cuenta de 6 en 6.') }, 'Contar filas iguales es multiplicar: $4 \\cdot 6 = 24$.'),
    'Usa los atajos.': null,
    'Por 10, por 100 y por decenas.': null,
    'Calcula $6 \\cdot 73$ por partes.': xpHaz('dibujo', 'Ahora $6 \\cdot 73$: mueve la tijera y parte el rectángulo de 6 filas en dos pedazos que salgan de tablas fáciles.', {
      dib: (v, K) => {
        const c = n(v.c), w = 3.5, fa = q => q <= 9 || q % 10 === 0;
        return K.r(30, 40, c * w, 50, 'fg', 2) + K.r(30 + c * w + 6, 40, (73 - c) * w, 50, 'fg', 2)
          + K.t(30 + c * w / 2, 110, `6 · ${c}`, fa(c) ? 's to' : 's tf') + K.t(36 + c * w + (73 - c) * w / 2, 128, `6 · ${73 - c}`, fa(73 - c) ? 's to' : 's tf');
      }, v: { c: 36 }, cumple: v => [3, 70].includes(n(v.c)), sol: { c: 70 }, alto: 190,
      manijas: [{ k: 'c', min: 1, max: 72, paso: 1, cara: 'h', r: 11, en: v => [33 + v.c * 3.5, 24], de: x => (x - 33) / 3.5 }],
      dice: v => ([3, 70].includes(v.c) ? '6 · 70 = 420 y 6 · 3 = 18: 438.' : 'Corta en decenas justas.') }, '$6 \\cdot 73 = 6 \\cdot 70 + 6 \\cdot 3 = 438$.'),
    'Reparte 26 colores entre 3 niños': xpHaz('dibujo', 'Reparte **26 colores** entre **3 niños**, igual para todos y lo más que se pueda. Mueve lo que recibe cada uno.', {
      dib: (v, K) => {
        const c = n(v.c), quedan = 26 - 3 * c;
        let s = '';
        [70, 170, 270].forEach(x => { s += K.c(x, 30, 12, 'fc'); for (let i = 0; i < c; i++) s += K.r(x - 18 + (i % 4) * 10, 52 + Math.floor(i / 4) * 18, 6, 14, 'fA', 1); });
        return s + K.t(170, 146, quedan < 0 ? 'no alcanza' : `sobran ${quedan}`, quedan < 0 ? 's tf' : 's ta');
      }, v: { c: 0 }, metas: { c: 8 }, alto: 200,
      manijas: [asaH('c', 0, 10, 176, 'a cada uno')],
      dice: v => (v.c === 8 ? '8 a cada uno y sobran 2: el residuo.' : 3 * v.c > 26 ? 'No alcanzan los colores.' : 'Todavía alcanza para otra vuelta.') }, '$26 = 3 \\cdot 8 + 2$: a cada niño 8 y sobran 2.'),
    'Pega 59 fotos de a 8 por hoja.': xpHaz('dibujo', 'Mateo pega **59 fotos** en un álbum, **8 por hoja**. Pon las hojas que quedan **llenas**.', {
      dib: (v, K) => { const h = n(v.h), llenas = Math.min(h, 7); let s = ''; for (let i = 0; i < h; i++) { const en = Math.max(0, Math.min(8, 59 - 8 * i)); s += K.r(20 + i * 36, 40, 30, 44, en === 8 ? 'fg' : 'mal', 4) + K.t(35 + i * 36, 68, en, 's'); } return s + K.t(170, 120, h > 7 ? 'una hoja no se llena' : `${llenas} hojas llenas · quedan ${59 - 8 * llenas} fotos`, h > 7 ? 's tf' : 's ta'); },
      v: { h: 1 }, metas: { h: 7 }, alto: 190,
      manijas: [asaH('h', 1, 8, 160, 'hojas')],
      dice: v => (v.h === 7 ? '8 · 7 = 56 y quedan 3: 7 hojas llenas.' : v.h > 7 ? 'Esa hoja ya no se llena.' : 'Aún alcanza para otra hoja llena.') }, 'Empacar es recorrer la tabla sin pasarse: $8 \\cdot 7 = 56 \\le 59$.'),
    'Pon el factor que falta en cada multiplicación.': xpHaz('dibujo', 'Un piso tiene **7 filas** y **56 baldosas** en total. Corre el borde hasta las columnas que tiene: es el factor que falta.', {
      dib: (v, K) => { const c = n(v.c); let s = ''; for (let i = 0; i < 7; i++) for (let j = 0; j < c; j++) s += K.r(40 + j * 22, 20 + i * 18, 18, 14, 'fg', 2); return s + K.t(170, 180, `7 · ${c} = ${7 * c}`, 7 * c === 56 ? 'b to' : 'b ta'); },
      v: { c: 1 }, metas: { c: 8 }, alto: 196,
      manijas: [{ k: 'c', min: 1, max: 10, paso: 1, cara: 'h', r: 11, en: v => [40 + v.c * 22 + 8, 150], de: x => (x - 48) / 22 }],
      dice: v => (v.c === 8 ? '7 · 8 = 56: faltaba el 8.' : 'Cuenta las baldosas que dan las filas completas.') }, 'Buscar el factor que falta es dividir: $56 \\div 7 = 8$.'),
    'Un puesto recibe 4 cubetas de 36 huevos': xpHaz('dibujo', 'Un puesto recibe **4 cubetas de 36 huevos** y **19** llegan rotos. Lleva el contador hasta los huevos **buenos**.', {
      dib: (v, K) => { let s = ''; for (let i = 0; i < 4; i++) s += K.r(30 + i * 72, 30, 60, 50, 'fc', 6) + K.t(60 + i * 72, 60, '36', 's'); return s + K.t(170, 116, `buenos: ${n(v.b)}`, 'b ta'); },
      v: { b: 100 }, metas: { b: 125 }, alto: 200,
      manijas: [asaH('b', 100, 150, 166, 'buenos')],
      dice: v => (v.b === 125 ? '4 · 36 = 144 y 144 − 19 = 125.' : 'Primero cuenta todos; después quita los rotos.') }, 'Una cuenta a la vez: $4 \\cdot 36 = 144$ y $144 - 19 = 125$.'),
    '$': xpHaz('dibujo', 'La sumadora de Mateo ya suma, resta y reparte. Lo que viene: cuándo un reparto no deja sobrante. Mete 24 tornillos en bolsas de más de 5, sin que sobre.', {
      dib: (v, K) => { const k = n(v.k), q = Math.floor(24 / k), r = 24 % k; let s = ''; for (let i = 0; i < q; i++) s += K.r(20 + (i % 12) * 25, 30 + Math.floor(i / 12) * 40, 20, 30, 'fg', 4) + K.t(30 + (i % 12) * 25, 50 + Math.floor(i / 12) * 40, k, 's'); return s + K.t(170, 140, r ? `sobran ${r}` : 'no sobra nada', r ? 's tf' : 's to'); },
      v: { k: 5 }, cumple: v => 24 % v.k === 0 && v.k > 5, sol: { k: 6 }, alto: 200, prepara: 'icf-ma-cuentas-3',
      manijas: [asaH('k', 1, 8, 178, 'por bolsa')],
      dice: v => (24 % v.k === 0 ? (v.k > 5 ? 'Exacto: es un divisor de 24.' : 'Exacto, pero busca bolsas de más de 5.') : `Sobran ${24 % v.k}.`) }, 'Los tamaños que reparten sin sobrante son los divisores: la próxima lección.'),
  });

  // ================================================================ icf-ma-cuentas-3 · la relojería de don Elías
  const r60 = rielX(1, 60);
  const coinciden = (K, a, b, hasta, X, t) => {
    let s = '';
    [[a, 50, 'fG'], [b, 90, 'fF']].forEach(([c, y, cls]) => { s += K.l(X(0), y, X(hasta), y, 'ls') + K.t(X(0) - 8, y + 4, c, 's tm', 'end'); for (let q = c; q <= hasta; q += c) s += K.c(X(q), y, 5, cls); });
    return s + K.l(X(t), 30, X(t), 110, 'la d') + K.t(X(t), 128, n(t), 's ta');
  };
  xpCambia('icf-ma-cuentas-3', {
    '¿Cuánto sobra en cada reparto?': xpHaz('dibujo', 'En la lección anterior repartiste y a veces sobraba. Don Elías guarda **18 tornillos** en filas iguales de **más de 5**, sin que sobre ninguno.', {
      dib: (v, K) => { const w = n(v.w), r = 18 % w; let s = ''; for (let i = 0; i < 18; i++) s += K.c(40 + (i % w) * 24, 40 + Math.floor(i / w) * 24, 8, r && i >= 18 - r ? 'mal' : 'fA'); return s + K.t(170, 208, r ? `sobran ${r}` : `${18 / w} filas de ${w}`, r ? 's tf' : 's ta'); },
      v: { w: 4 }, cumple: v => 18 % v.w === 0 && v.w > 5, sol: { w: 6 }, alto: 206, conecta: 'icf-ma-cuentas-2',
      manijas: [{ k: 'w', min: 2, max: 9, paso: 1, cara: 'h', r: 11, en: v => [40 + (v.w - 1) * 24, 16], de: x => 1 + (x - 40) / 24 }],
      dice: v => (18 % v.w ? 'Queda una fila incompleta.' : v.w > 5 ? 'No sobra ninguno.' : 'Exacto, pero las filas deben ser de más de 5.') }, 'Un ancho que no deja sobrante es un divisor: 6 divide a 18.'),
    'Halla cada múltiplo con la tabla.': xpHaz('dibujo', 'El segundero de don Elías salta de **7 en 7**. ¿Cuántos saltos necesita para caer en el **56**?', {
      dib: (v, K) => {
        const k = n(v.k), X = q => 20 + q * 4.2;
        let s = K.l(20, 120, 320, 120, 'lm');
        for (let q = 0; q <= 70; q += 7) s += K.l(X(q), 116, X(q), 124, 'lm') + K.t(X(q), 140, q, 's tm');
        for (let i = 0; i < k; i++) s += `<path class="xl la" d="M${K.n(X(7 * i))} 116 Q${K.n(X(7 * i + 3.5))} 80 ${K.n(X(7 * i + 7))} 116" fill="none"/>`;
        return s + K.t(170, 40, `${k} saltos: ${7 * k}`, 'b ta');
      }, v: { k: 1 }, metas: { k: 8 }, alto: 200,
      manijas: [{ k: 'k', min: 1, max: 10, paso: 1, cara: 'h', r: 11, en: v => [20 + v.k * 29.4, 172], de: x => (x - 20) / 29.4 }],
      dice: v => (v.k === 8 ? '7 · 8 = 56: el 56 es múltiplo de 7.' : 'Cada salto suma 7.') }, 'Los múltiplos de 7 son los lugares donde cae saltando de 7 en 7.'),
    'Uno salta de 6 en 6 y otro de 9 en 9.': xpHaz('dibujo', 'Dos péndulos marcan cada **6** y cada **9** segundos y empiezan juntos. Lleva el cursor al primer segundo en que vuelven a marcar juntos.', {
      dib: (v, K) => coinciden(K, 6, 9, 40, q => 30 + q * 7, v.t), v: { t: 1 }, metas: { t: 18 }, alto: 190,
      manijas: [{ k: 't', min: 1, max: 40, paso: 1, cara: 'h', r: 11, en: v => [30 + v.t * 7, 162], de: x => (x - 30) / 7 }],
      dice: v => (v.t === 18 ? '18 está en las dos tablas: la primera coincidencia.' : v.t % 6 === 0 && v.t % 9 === 0 ? 'Coinciden, pero antes ya lo habían hecho.' : 'Busca un punto de los dos colores.') }, 'La primera coincidencia de dos tablas es el mínimo común múltiplo.'),
    'Entre 60 y 70 hay solo dos primos.': xpHaz('dibujo', 'Don Elías busca el **mayor primo** entre 60 y 70. Pasa el puntero: la criba tacha lo que tiene divisores.', {
      dib: (v, K) => { const p = n(v.p); let s = ''; for (let q = 60; q <= 70; q++) { const x = 30 + (q - 60) * 28, pr = [61, 67].includes(q), t = q <= p; s += K.r(x - 12, 50, 24, 24, t && !pr ? 'fn' : 'fc', 4) + K.t(x, 67, q, 's'); if (t && !pr) s += K.l(x - 9, 71, x + 9, 53, 'lf'); } return s; },
      v: { p: 60 }, metas: { p: 67 }, alto: 170,
      manijas: [{ k: 'p', min: 60, max: 70, paso: 1, cara: 'h', r: 11, en: v => [30 + (v.p - 60) * 28, 120], de: x => 60 + (x - 30) / 28 }],
      dice: v => (v.p === 67 ? '67 no se tacha: no tiene divisores entre 2 y 8.' : [61].includes(v.p) ? 'Ese es primo, pero hay uno mayor.' : 'Ese tiene divisores: lo tacha la criba.') }, 'Entre 60 y 70 solo 61 y 67 son primos; el mayor es 67.'),
    'Escribe 50 como producto de tres primos.': xpHaz('dibujo', 'Parte **50** con un **primo mayor que 2** que lo divida exacto. Mueve el divisor.', {
      dib: (v, K) => { const p = n(v.p), ok = 50 % p === 0; return K.t(170, 60, ok ? `50 = ${p} · ${50 / p}` : `${p} no divide a 50`, ok ? 'b ta' : 's tf') + K.t(170, 100, '50 = 2 · 5 · 5 cuando ya no se puede partir más', 's tm'); },
      v: { p: 2 }, metas: { p: 5 }, alto: 170,
      manijas: [asaH('p', 2, 10, 140, 'divisor')],
      dice: v => (v.p === 5 ? '50 = 5 · 10 = 5 · 2 · 5: tres primos.' : 50 % v.p ? 'Sobra algo.' : v.p === 2 ? 'El 2 sirve, pero se pide mayor que 2.' : 'Divide, pero no es primo.') }, 'Partir en primos: $50 = 2 \\cdot 5 \\cdot 5$.'),
    'Haz las dos listas en tu cabeza.': xpHaz('dibujo', 'Las listas de **4** y de **10** se cruzan. Lleva el cursor al primer número que está en las dos.', {
      dib: (v, K) => coinciden(K, 4, 10, 40, q => 30 + q * 7, v.t), v: { t: 1 }, metas: { t: 20 }, alto: 190,
      manijas: [{ k: 't', min: 1, max: 40, paso: 1, cara: 'h', r: 11, en: v => [30 + v.t * 7, 162], de: x => (x - 30) / 7 }],
      dice: v => (v.t === 20 ? '20 está en la lista del 4 y en la del 10.' : 'Busca un punto de los dos colores.') }, 'El primer número de las dos listas es el mínimo común múltiplo: 20.'),
    'Varillas de 20 y 30 cm': xpHaz('dibujo', 'Don Elías corta varillas de **20** y **30 cm** en trozos iguales, sin sobrante y lo más largos posible. Estira la plantilla.', {
      dib: (v, K) => {
        const L = n(v.L), u = 9;
        let s = '';
        [[20, 40], [30, 90]].forEach(([q, y]) => { s += K.r(20, y, q * u, 18, 'fg', 3); for (let k = L; k < q; k += L) s += K.l(20 + k * u, y - 3, 20 + k * u, y + 21, 'la'); if (q % L) s += K.r(20 + (q - q % L) * u, y, (q % L) * u, 18, 'mal', 2); });
        return s + K.r(20, 140, L * u, 12, 'fa', 3) + K.t(20 + L * u / 2, 176, `${L} cm`, 's ta');
      }, v: { L: 1 }, metas: { L: 10 }, alto: 200,
      manijas: [{ k: 'L', min: 1, max: 20, paso: 1, cara: 'h', r: 11, en: v => [20 + v.L * 9, 146], de: x => (x - 20) / 9 }],
      dice: v => (v.L === 10 ? '10 cabe exacto en 20 y en 30: el más largo.' : 20 % v.L || 30 % v.L ? 'Sobra un pedazo.' : 'Sin sobrante, pero puede ser más largo.') }, 'El trozo más largo que cabe en las dos es el máximo común divisor.'),
    'Con $45 = 5 \\cdot 9$, completa las dos frases.': xpHaz('dibujo', '45 está en la tabla del 9. Acomoda las **45 fichas en filas de 9**: ¿cuántas filas salen?', {
      dib: (v, K) => { const f = n(v.f); let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < 9; j++) s += K.c(40 + j * 24, 20 + i * 22, 8, i * 9 + j < 45 ? 'fA' : 'mal'); return s + K.t(170, 176, f * 9 === 45 ? '45 = 5 · 9: 9 es divisor de 45 y 45 es múltiplo de 9' : `${f} filas de 9 = ${f * 9}`, f * 9 === 45 ? 's to' : 's ta'); },
      v: { f: 1 }, metas: { f: 5 }, alto: 200,
      manijas: [{ k: 'f', min: 1, max: 6, paso: 1, cara: 'v', r: 11, en: v => [280, 20 + (v.f - 1) * 22], de: (x, y) => 1 + (y - 20) / 22 }],
      dice: v => (v.f === 5 ? 'Cinco filas exactas: múltiplo y divisor a la vez.' : 'Cuenta de 9 en 9 hasta 45.') }, 'Si $45 = 5 \\cdot 9$, 45 es múltiplo de 9 y 9 es divisor de 45.'),
    'Un faro parpadea cada 9 s y otro cada 15 s.': xpHaz('dibujo', 'Dos relojes de pared dan campanada cada **9** y cada **15** minutos y sonaron juntos. Lleva el cursor a la próxima vez que suenan juntos.', {
      dib: (v, K) => coinciden(K, 9, 15, 60, r60.en, v.t), v: { t: 1 }, metas: { t: 45 }, alto: 190,
      manijas: [asaH('t', 1, 60, 162)],
      dice: v => (v.t === 45 ? '45 es el primer múltiplo de 9 y de 15.' : 'Busca un punto de los dos colores.') }, 'La sorpresa: mcm(9, 15) = 45 y no 9 · 15, porque comparten el 3.'),
    'Con 24 rosas y 40 claveles': xpHaz('dibujo', 'Con **24 rosas** y **40 claveles** se arman los más ramos iguales posibles, sin que sobre ninguna flor. ¿Cuántos ramos?', {
      dib: (v, K) => { const r = n(v.r), mal = 24 % r || 40 % r; let s = ''; for (let i = 0; i < r; i++) s += K.c(30 + (i % 12) * 25, 40 + Math.floor(i / 12) * 30, 9, 'fc'); return s + K.t(170, 130, mal ? 'sobran flores' : `${24 / r} rosas y ${40 / r} claveles por ramo`, mal ? 's tf' : 's ta'); },
      v: { r: 1 }, metas: { r: 8 }, alto: 200,
      manijas: [asaH('r', 1, 12, 172, 'ramos')],
      dice: v => (v.r === 8 ? '8 divide a 24 y a 40: el máximo común divisor.' : 24 % v.r || 40 % v.r ? 'Así sobran flores.' : 'Sin sobrante, pero caben más ramos.') }, 'MCD(24, 40) = 8: 8 ramos de 3 rosas y 5 claveles.'),
    '$': xpHaz('dibujo', 'Lo que viene son las fracciones: con un divisor común, $\\tfrac{18}{24}$ se simplifica. Don Elías busca el mayor que divide a los dos.', {
      dib: (v, K) => { const d = n(v.d), ok = 18 % d === 0 && 24 % d === 0; return K.t(170, 60, ok ? `18 ÷ ${d} = ${18 / d}   ·   24 ÷ ${d} = ${24 / d}` : `${d} no divide a los dos`, ok ? 'b ta' : 's tf') + K.t(170, 110, 'divisor común', 's tm'); },
      v: { d: 1 }, metas: { d: 6 }, alto: 190, prepara: 'icf-ma-base-2',
      manijas: [asaH('d', 1, 12, 150, 'divisor')],
      dice: v => (v.d === 6 ? '18/24 = 3/4.' : 18 % v.d || 24 % v.d ? 'No divide a los dos.' : 'Sirve, pero hay uno mayor.') }, 'Simplificar una fracción es dividir arriba y abajo por un divisor común.'),
  });

  // Los juegos nuevos, cada uno después del capítulo que practica; la zona de examen sigue cerrando la lección.
  EXPLORA['icf-ma-cuentas-1'].practica = {
    'El lugar de cada cifra': ['abaco-cinco-cuentas'], 'Comparar números': ['tarjetas-cerca'], 'Paso a paso: redondear en la recta': ['valles-redondeo'],
    'Paso a paso: cambiar de a diez': ['maquina-canje'], 'Más difícil: miles y millones': ['cajas-de-diez'], 'Paso a paso: sumar empaques': ['completa-solucion'],
    'Errores comunes al escribir y redondear': ['caza-error'],
  };
  EXPLORA['icf-ma-cuentas-2'].practica = {
    'Sumar llevando': ['sumadora-engranes'], 'Paso a paso: prestar una decena': ['rompe-barras'], 'Paso a paso: partir un rectángulo': ['tijera-por-partes'],
    'Paso a paso: repartir billetes': ['reparte-billetes'], 'Paso a paso: el número que falta': ['mesa-banquete'], 'Paso a paso: una compra grande': ['completa-solucion'],
    'Errores comunes en las cuentas': ['caza-error'],
  };
  EXPLORA['icf-ma-cuentas-3'].practica = {
    'Paso a paso: todos los rectángulos': ['patio-rectangulos'], 'Paso a paso: saltos que coinciden': ['engranajes-coinciden'], 'Reglas para saber sin dividir': ['candado-divisible'],
    'Paso a paso: tachar la criba': ['tamiz-primos'], 'Paso a paso: el trozo más largo': ['corta-tablas'], 'Paso a paso: cuándo vuelven a coincidir': ['completa-solucion'],
    'Errores comunes con primos y divisores': ['caza-error'],
  };
})();
