// Lecciones muy detalladas del mundo «pu-or» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien casi
// no sabe nada: cada palabra se explica antes de usarse, cada capítulo termina en «tu turno» y los ejercicios van intercalados.
// Los nombres y los casos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ piezas comunes
  const fq = t => `$\\text{${t}}$`;
  // Renglones de pistas encima de unas fichas.
  const pistas = (...l) => K => l.map((t, i) => K.t(170, 15 + i * 17, t, 's')).join('');
  // Puestos en línea para fichas.
  const enFila = (n, y) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * (n > 4 ? 66 : 78), y, w: n > 4 ? 62 : 72, et: String(i + 1) }));
  // Sillas alrededor de una mesa para fichas (la primera arriba, en el sentido del reloj) y las pistas debajo.
  const sillas = (n, cy, r, w) => Array.from({ length: n }, (_, i) => { const [x, y] = XPK.at(170, cy, r, 90 - i * 360 / n); return { x: 170 + (x - 170) * 1.35, y, w, h: 38 }; });
  const conPie = (cy, y, ...l) => K => K.c(170, cy, 42, 'fc') + K.arc(170, cy, 28, 60, -60, 'lm') + K.ar(...K.at(170, cy, 28, -50), ...K.at(170, cy, 28, -62), 'lm') +
    l.map((t, i) => K.t(170, y + i * 17, t, 's')).join('');
  // Zonas en columna, con el nombre a la izquierda (para fichas largas).
  const columna = (nombres, y0, paso, n = 3) => nombres.map((et, i) => ({ x: 218, y: y0 + i * paso, w: 240, h: paso - 6, n, et, ex: -168, ey: 5 }));
  // Rejillas.
  const marcas = ['', '✓', '✗'];
  const T = (filas, cols, o = {}) => ({ f: filas.length, c: cols.length, filas, cols, estados: 3, rot: marcas, unoAUno: true, cw: 60, ch: 40, izq: 66, ...o });
  const unos = c => c.filter(x => x === 1).length;
  const emparejar = (n, meta, pista) => ({ meta, pista, dice: c => `${unos(c)} de ${n} ✓. Un toque pone ✓, otro pone ✗ y otro borra.`, lleno: c => unos(c) >= n });
  const lista = (textos, o = {}) => ({ f: textos.length, c: 1, cw: 270, ch: 36, estados: 2, unoAUno: true, celda: i => textos[i], ...o });
  const escoge = (n, meta, pista) => ({ meta, pista, dice: c => `Marcaste ${unos(c)}. Otro toque quita la marca.`, lleno: c => unos(c) >= n });
  const raya = (n, filas) => (K, g) => K.l(g.x(n), g.y(0) - 18, g.x(n), g.y(filas), 'lg');
  // Tabla de errores: a la izquierda lo que está mal y a la derecha lo correcto.
  const errores = filas => (v, K) => K.t(87, 18, 'mal', 's tf') + K.t(253, 18, 'bien', 's to') + filas.map(([m, b], i) => {
    const y = 48 + i * 44;
    return K.f(v['f' + (i + 1)], K.r(8, y - 20, 158, 34, 'ff', 8) + K.t(87, y + 1, m, 's') + K.r(174, y - 20, 158, 34, 'fo', 8) + K.t(253, y + 1, b, 's'));
  }).join('') + (v.t ? K.t(170, 34 + filas.length * 44, v.t, 's ta') : '');
  const marca = (x, y, e, K) => (e > 0.5 ? K.t(x, y, e > 1.5 ? '✗' : '✓', e > 1.5 ? 'b tf' : 'b to') : '');

  // ================================================================================================ pu-or-1 · en línea
  {
    // Cinco puestos en línea; cada quien camina desde la banca hasta su puesto.
    const P5 = [0, 1, 2, 3, 4].map(i => [38 + 66 * i, 136]);
    const cajas = (luz = []) => P5.map(([x], i) => `<rect class="xf ${luz.includes(i) ? 'fg' : 'fn d'}" x="${x - 30}" y="102" width="60" height="68" rx="10"/>`).join('');
    const numeros = K => P5.map(([x], i) => K.t(x, 188, i + 1, 's tm')).join('');

    const vPuestos = (v, K) => {
      const l = Math.round(v.luz), luz = l === 6 ? [0, 4] : l === 7 ? [1, 2, 3] : l ? [l - 1] : [];
      const nombres = ['', 'primero: puesto 1', '', 'centro: puesto 3', '', 'último: puesto 5', 'puntas: 1 y 5', 'fuera de las puntas: 2, 3, 4'];
      return K.t(170, 24, nombres[l] || '', 'ta') + cajas(luz) + K.f(v.num, numeros(K)) +
        K.f(v.a, ['Julián', 'Pilar', 'Bruno', 'Katia', 'Tulio'].map((n, i) => VV.persona(P5[i][0], 136, n, ['fa', 'fg', 'ff', 'fo', 'fa'][i])).join(''));
    };
    const vPalabras = (v, K) => {
      const J = VV.camino(1, [38, 62], P5), Q = VV.camino(v.p, [170, 62], P5);
      return K.t(170, 20, v.t, 'ta') + cajas() + numeros(K) + VV.persona(J[0], J[1], 'Julián', 'fa') +
        VV.persona(Q[0], Q[1], 'Pilar', 'fg') + K.f(v.dos, VV.persona(P5[2][0], 136, 'Pilar', 'fg', true) + K.t(104, 216, 'a un lado o al otro', 's tg'));
    };
    // Edificio de cinco pisos: cada familia sube desde la acera hasta su piso.
    const vEdificio = (v, K) => {
      const Y = i => 176 - i * 32;
      let h = K.t(170, 18, v.t, 'ta');
      for (let i = 0; i < 5; i++) h += K.r(108, Y(i) - 15, 124, 30, 'fc', 4) + K.t(98, Y(i) + 5, `piso ${i + 1}`, 's tm', 'end');
      h += K.f(v.no, K.t(246, Y(0) + 6, '✗', 'b tf'));
      [['pe', 'Peña', 'fa'], ['ni', 'Niño', 'fg'], ['ar', 'Arias', 'ff'], ['go', 'Gómez', 'ff'], ['va', 'Vargas', 'fo']].forEach(([k, nombre, tono], i) => {
        const t = Math.max(0, Math.min(1, v[k] + 1)), y = v[k] < 0 ? XPK.lerp(Y(4 - i), Y(0), t) : Y(v[k]);
        h += VV.chip(XPK.lerp(298, 170, t), y, nombre, tono);
      });
      return h;
    };
    // Nueve casillas numeradas con dos fichas.
    const X9 = i => 8 + 36 * (i - 0.5);
    const vSaltos = (v, K) => {
      let h = K.t(170, 22, v.t, 'ta') + K.t(170, 46, v.s, 's tm');
      for (let i = 1; i <= 9; i++) {
        const dentro = v.e > 0.5 && i > 4 && i < 8, fuera = dentro && v.x > 0.5 && i === 7;
        h += K.r(X9(i) - 16, 96, 32, 38, fuera ? 'ff' : dentro || (v.h > 0.5 && i === 4) ? 'fo' : 'fc', 6) + K.t(X9(i), 154, i, 's tm') + (fuera ? K.t(X9(i), 121, '✗', 'tf') : '');
      }
      const ficha = (p, l, cls) => (p > 0.5 ? K.c(X9(Math.max(1, p)), 115, 13, cls) + K.t(X9(Math.max(1, p)), 120, l) : '');
      h += ficha(v.a, v.la, 'fa') + ficha(v.b, v.lb, 'fg');
      if (v.arco > 0.5 && v.a > 0.5 && v.b > 0.5) {
        const a = X9(v.a), b = X9(v.b), m = (a + b) / 2;
        h += K.pl([[a, 92], [(a + m) / 2, 76], [m, 70], [(m + b) / 2, 76], [b, 92]], 'lg gr') + K.t(m, 182, 'dos saltos', 's tg');
      }
      return h;
    };
    // Seis puestos: parejas con dos puestos en medio.
    const X6 = i => 20 + 50 * (i - 0.5);
    const vParejas = (v, K) => {
      let h = K.t(170, 20, 'entre P y M quedan dos puestos', 'ta') + K.t(170, 40, 'P = Pilar · M = Mireya · B = Bruno', 's tm');
      for (let i = 1; i <= 6; i++) h += K.r(X6(i) - 22, 100, 44, 40, 'fc', 6) + K.t(X6(i), 158, i, 's tm');
      h += K.f(v.b, K.c(X6(4), 120, 14, 'ff') + K.t(X6(4), 125, 'B'));
      if (v.p > 0.5) h += K.c(X6(Math.max(1, v.p)), 120, 14, 'fa') + K.t(X6(Math.max(1, v.p)), 125, 'P');
      if (v.m > 0.5) { const x = X6(Math.max(1, v.m)), y = XPK.lerp(120, 76, v.mal); h += K.c(x, y, 14, 'fg') + K.t(x, y + 5, 'M'); }
      return h + K.f(v.mal, K.t(265, 80, 'ocupado', 's tf', 'start')) + K.t(170, 188, v.l, 'to');
    };
    const X5 = i => 38 + 66 * (i - 1);
    const vPuede = (v, K) => {
      let h = K.t(170, 20, '¿dónde podría ir Lucho?', 'ta') + K.t(170, 42, v.t, 's tm');
      for (let i = 1; i <= 5; i++) {
        const r = v['r' + i];
        h += K.r(X5(i) - 29, 72, 58, 54, r > 1.5 ? 'ff' : r > 0.5 ? 'fo' : 'fc', 8) + K.t(X5(i), 144, i, 's tm') + marca(X5(i), 172, r, K);
      }
      return h + K.f(v.g, VV.persona(X5(2), 96, 'Gabo', 'fa'));
    };
    const FILAS = ['A: Doris · Pilar · Gabo · Lucho', 'B: Lucho · Doris · Pilar · Gabo', 'C: Gabo · Doris · Lucho · Pilar', 'D: Gabo · Pilar · Doris · Lucho'];
    const vRevisa = (v, K) => {
      let h = K.f(v.p, K.t(170, 18, 'Gabo está antes que Lucho', 's ta') + K.t(170, 35, 'Pilar no está en una punta', 's ta') + K.t(170, 52, 'Doris y Lucho van juntos', 's ta'));
      FILAS.forEach((f, i) => { const y = 86 + i * 32, e = v['m' + i]; h += K.r(14, y - 20, 272, 28, e > 1.5 ? 'ff' : e > 0.5 ? 'fo' : 'fc', 7) + K.t(150, y - 1, f, 's') + marca(312, y + 1, e, K); });
      return h + K.t(170, 214, v.w, 's tg');
    };
    const vVagones = (v, K) => {
      const X = p => 50 + 80 * p;
      let h = K.t(170, 18, 'el azul va en el puesto 1', 's ta') + K.t(170, 36, 'el gris va justo después del rojo', 's ta');
      for (let i = 0; i < 4; i++) h += K.r(X(i) - 36, 92, 72, 44, 'fn d', 8) + K.t(X(i), 190, i + 1, 's tm');
      const arco = p => 40 * Math.sin(Math.PI * Math.max(0, Math.min(1, p / 2)));
      h += VV.chip(X(v.r), 114 - arco(v.r), 'rojo', 'ff') + VV.chip(X(1), 114, 'verde', 'fo') + VV.chip(X(v.a), 114 + arco(v.a), 'azul', 'fa') + VV.chip(X(3), 114, 'gris', 'fc');
      return h + K.t(170, 212, v.t, 's tg');
    };
    const SEIS = ['P B T', 'P T B', 'B P T', 'B T P', 'T P B', 'T B P'];
    const vSeis = (v, K) => {
      let h = K.t(170, 18, 'P = Pilar · B = Bruno · T = Tulio', 's tm') + K.t(170, 42, v.t, 's ta');
      SEIS.forEach((s, i) => { const x = 90 + (i % 2) * 160, y = 76 + Math.floor(i / 2) * 36, no = v['x' + i] > 0.5; h += K.r(x - 56, y - 18, 112, 28, no ? 'ff' : 'fc', 7) + K.t(x, y + 1, s, no ? 'tm' : '') + K.f(v['x' + i], K.l(x - 42, y - 4, x + 42, y - 4, 'lf')); });
      return h + K.t(170, 196, v.c, 'to');
    };
    const vSeguro = (v, K) => {
      let h = K.t(170, 20, v.t, 'ta') + K.t(170, 42, 'filas posibles', 's tm');
      ['Pilar · Bruno · Tulio', 'Pilar · Tulio · Bruno', 'Tulio · Pilar · Bruno'].forEach((f, i) => { const y = 78 + i * 36, e = v['s' + i]; h += K.f(v.ver, K.r(30, y - 20, 230, 30, e > 1.5 ? 'ff' : e > 0.5 ? 'fo' : 'fc', 7) + K.t(145, y, f, 's')) + marca(290, y + 2, e, K); });
      return h + K.t(170, 196, v.r, 'b tg');
    };
    const vErr1 = errores([['«antes» es pegado', '«antes»: número menor'], ['«arriba»: piso menor', '«arriba»: piso mayor'], ['a dos: dos en medio', 'a dos: uno en medio'], ['revisar una pista', 'revisarlas todas']]);

    xpDetalla('pu-or-1', {
      antes: [
        ['Desde cero: puestos en una fila',
          xpMira('dibujo', 'Un **acertijo de orden** es un juego: te dan pistas y descubres qué va en cada lugar. Empecemos desde cero, por la fila.', { dib: vPuestos, v: { a: 0, num: 0, luz: 0 }, alto: 196 }, [
            ['Una fila es un grupo puesto en línea, uno tras otro, como en la tienda.', { a: 1 }],
            ['Cada lugar es un puesto. Los numeramos desde donde empieza la fila.', { num: 1 }],
            ['El primero está en el puesto 1: lo atienden antes que a todos.', { luz: 1 }],
            ['El último está en el puesto de número más grande. Aquí, el 5.', { luz: 5 }],
            ['El centro tiene igual de gente a cada lado: dos aquí y dos allá.', { luz: 3 }],
            ['Las puntas, o extremos, son los dos puestos de las orillas: el 1 y el 5.', { luz: 6 }],
            ['Si alguien no está en una punta, solo le sirven el 2, el 3 y el 4.', { luz: 7 }],
          ], 'Primero es el puesto 1, último el de número mayor, centro el del medio y puntas las dos orillas.'),
          xpHaz('casillas', 'Ahora la fila tiene **7** puestos, numerados desde el 1. ¿Qué número tiene cada lugar?',
            { filas: [{ tex: fq('último'), r: '7' }, { tex: fq('centro'), r: '4' }], fichas: ['3', '4', '7', '1', '5'], pista: 'El centro deja la misma cantidad de puestos a cada lado.' },
            'En una fila de 7, el último es el 7 y el centro es el 4: quedan tres a cada lado.')],
        ['Desde cero: las palabras de lugar',
          xpMira('dibujo', 'Las pistas usan palabras muy precisas. Julián está quieto en el puesto 2: mira dónde queda Pilar según cada frase.', { dib: vPalabras, v: { p: -1, dos: 0, t: '' }, alto: 224 }, [
            ['Julián está en el puesto 2. Pilar todavía espera arriba.', { t: 'Julián: puesto 2' }],
            ['Pilar está antes que Julián: su número es menor, más cerca del 1.', { p: 0, t: 'Pilar antes que Julián' }],
            ['Pilar está después de Julián: número mayor. No tiene que ir pegada.', { p: 3, t: 'Pilar después de Julián' }],
            ['Justo después es la casilla siguiente, sin nadie en medio.', { p: 2, t: 'justo después de Julián' }],
            ['Justo antes es la casilla anterior, también pegada.', { p: 0, t: 'justo antes de Julián' }],
            ['Justo detrás significa justo después. Justo delante significa justo antes.', { p: 2, t: 'justo detrás de Julián' }],
            ['Al lado, o junto, es pegado sin decir por cuál lado: el 1 o el 3.', { p: 0, dos: 1, t: 'al lado de Julián' }],
          ], '«Antes» y «después» dan un lado; «justo» obliga a ir pegado; «al lado» es pegado por cualquiera de los dos.'),
          xpHaz('fichas', 'Bruno ya está en el puesto 3. Ubica a los demás con las pistas.', { slots: enFila(5, 112), fijas: { 2: 'Bruno' }, fichas: ['Doris', 'Samuel', 'Tulio', 'Katia'], meta: ['Tulio', 'Katia', 'Bruno', 'Samuel', 'Doris'], alto: 158,
            fondo: pistas('Katia está justo delante de Bruno.', 'Samuel está justo detrás de Bruno.', 'Tulio está antes que Katia.'), pista: 'Delante es hacia el puesto 1; detrás, hacia el último. «Justo» es la casilla pegada.' },
            'Katia queda en el 2 y Samuel en el 4; Tulio solo cabe en el 1 y Doris toma el 5.')],
      ],
      luego: {
        'Bloques que viajan juntos': [
          ['Paso a paso: pisos y pistas con «no»',
            xpMira('dibujo', 'Un edificio es una fila **parada**: el piso 1 queda abajo y los números crecen hacia arriba. Ubiquemos cinco familias.', { dib: vEdificio, v: { pe: -1, ni: -1, ar: -1, go: -1, va: -1, no: 0, t: '' }, alto: 200 }, [
              ['Aquí la fila va hacia arriba: más arriba significa número de piso mayor.', { t: 'abajo el 1, arriba el 5' }],
              ['Los Niño viven en el último piso, el de más arriba: el 5.', { t: 'Niño: el último piso', ni: 4 }],
              ['Una pista como «los Peña no viven en el 1» solo tacha un piso. No dice cuál es.', { t: 'Peña no vive en el 1', no: 1 }],
              ['Arias vive más abajo que Vargas, y Vargas más abajo que Gómez: es una cadena.', { t: 'cadena: Arias, Vargas, Gómez', no: 0 }],
              ['Y los Peña viven justo encima de los Gómez: van pegados, en bloque.', { t: 'bloque: Peña sobre Gómez' }],
              ['La cadena y el bloque llenan, desde abajo, los cuatro pisos libres.', { t: 'del 1 al 4', ar: 0, va: 1, go: 2, pe: 3 }],
              ['Revisa cada pista sobre el edificio armado. Todas se cumplen.', { t: 'todas las pistas cumplen' }],
            ], '«Más abajo» encadena, «justo encima» forma un bloque y una pista con «no» solo tacha un lugar.'),
            xpHaz('fichas', 'Cuatro familias, un piso cada una. Ubícalas en el edificio.', { slots: [0, 1, 2, 3].map(i => ({ x: 180, y: 188 - i * 37, w: 96, h: 32 })), fichas: ['Lara', 'Soto', 'Mejía', 'Rey'], meta: ['Soto', 'Mejía', 'Lara', 'Rey'], alto: 210,
              fondo: K => pistas('Los Lara viven justo debajo de los Rey.', 'Los Soto viven más abajo que los Lara.', 'Los Mejía no viven en el 1 ni en el 4.')(K) + [0, 1, 2, 3].map(i => K.t(122, 193 - i * 37, `piso ${i + 1}`, 's tm', 'end')).join(''),
              pista: 'Ordena primero a Soto, Lara y Rey. Después mira dónde cabe Mejía sin quedar en una orilla.' }, 'Soto, Lara y Rey van en ese orden; Mejía solo cabe en el 2, entre Soto y el bloque.')],
          ['Paso a paso: distancias en la fila',
            xpMira('dibujo', 'Algunas pistas dan una **distancia**: cuántos saltos hay de un puesto a otro. Se cuentan casilla por casilla.', { dib: vSaltos, v: { a: 0, b: 0, la: 'G', lb: 'D', arco: 0, h: 0, e: 0, x: 0, t: '', s: '' }, alto: 192 }, [
              ['Gabo está en el 3. Doris va dos puestos detrás de él.', { a: 3, t: 'Doris, dos puestos detrás', s: 'G = Gabo · D = Doris' }],
              ['Un salto al 4 y otro al 5. Detrás se suma: 3 más 2 es 5.', { b: 5, arco: 1 }, '$3 + 2 = 5$'],
              ['Entre los dos queda una casilla, la 4. A dos puestos no es ir pegados.', { h: 1 }],
              ['Mireya va dos puestos antes que Fabián, que está en el 8. Antes se resta.', { a: 8, b: 6, la: 'F', lb: 'M', h: 0, t: 'Mireya, dos puestos antes', s: 'F = Fabián · M = Mireya' }, '$8 - 2 = 6$'],
              ['En una fila de 9, el último es el 9. Justo delante de él está el 8.', { a: 9, b: 8, la: 'U', lb: 'D', arco: 0, t: 'el último y el de delante', s: 'U = el último · D = delante' }],
              ['Entre el 4 y el 8 están el 5, el 6 y el 7. Las dos orillas no cuentan.', { a: 4, b: 8, la: 'A', lb: 'B', e: 1, t: 'entre el 4 y el 8', s: '' }],
              ['Si además no puede estar al lado del 8, se tacha el 7. Quedan 5 y 6.', { x: 1, t: 'entre ellos, sin tocar al 8' }],
            ], 'Detrás o después se suma; delante o antes se resta. «Entre» no cuenta las orillas.'),
            xpMira('dibujo', '¿Y si no sabes dónde está **ninguno** de los dos? Se hace la lista de parejas posibles, empezando por el puesto 1.', { dib: vParejas, v: { b: 0, p: 0, m: 0, mal: 0, l: '' }, alto: 196 }, [
              ['Fila de 6 y Bruno en el 4. Pilar va antes que Mireya, con dos puestos entre ellas.', { b: 1 }],
              ['Pilar en 1 pide a Mireya en 4. Pero ese puesto ya es de Bruno.', { p: 1, m: 4, mal: 1 }],
              ['Pilar en 2 y Mireya en 5: los dos libres. Se anota esa pareja.', { p: 2, m: 5, mal: 0, l: 'sirve: 2 y 5' }],
              ['Pilar en 3 y Mireya en 6: también sirve. Más allá ya no caben.', { p: 3, m: 6, l: 'sirven: 2 y 5, 3 y 6' }],
              ['Si otra pista dice que Mireya es la última, queda una sola: 3 y 6.', { l: 'queda: 3 y 6' }],
            ], 'Prueba las parejas en orden y borra las que caigan sobre un puesto ocupado.'),
            xpHaz('rejilla', 'Fila de 7. Tulio está en el 2. Doris va **tres** puestos antes que Lucho. Toca todos los puestos posibles de **Doris**.',
              { f: 1, c: 7, filas: ['Doris'], cols: ['1', '2', '3', '4', '5', '6', '7'], izq: 56, cw: 38, ch: 40, estados: 2, rot: ['', 'D'], unoAUno: true, ...escoge(3, [0, 2, 3], 'Prueba cada puesto: Lucho queda tres más allá, y nadie puede caer sobre Tulio.') },
              'Doris puede ir en 1, 3 o 4, con Lucho en 4, 6 o 7. En el 2 chocaría con Tulio.')],
          ['Paso a paso: dónde puede ir alguien',
            xpMira('dibujo', 'A veces no preguntan el puesto de alguien, sino **en cuáles podría ir**. Puede haber varias respuestas.', { dib: vPuede, v: { g: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, t: '' }, alto: 186 }, [
              ['Podría quiere decir que ese puesto no rompe ninguna pista.', { t: '«podría»: no rompe nada' }],
              ['Pistas: Gabo es el segundo, y Lucho está antes que Doris.', { g: 1, t: 'Lucho antes que Doris' }],
              ['Probamos puesto por puesto. El 2 ya es de Gabo: se tacha.', { r2: 2 }],
              ['En el 1, Doris cabe más atrás: sirve. En el 3 también.', { r1: 1, r3: 1 }],
              ['En el 4, Doris va en el 5: sirve. En el 5 no queda nada detrás.', { r4: 1, r5: 2 }],
              ['Lucho podría ir en 1, 3 o 4. No se escoge uno: se dicen todos.', { t: 'podría: 1, 3 y 4' }],
              ['Si se agrega que Doris no es la última, el 4 también se cae.', { r4: 2, t: 'y Doris no es la última' }],
            ], 'Para saber dónde podría ir alguien, prueba cada puesto y guarda todos los que no chocan.'),
            xpHaz('rejilla', 'Fila de 7. Pilar es la cuarta. Bruno y Katia van juntos, en cualquier orden, y Katia no es la última. Toca los puestos de **Katia**.',
              { f: 1, c: 7, filas: ['Katia'], cols: ['1', '2', '3', '4', '5', '6', '7'], izq: 56, cw: 38, ch: 40, estados: 2, rot: ['', 'K'], unoAUno: true, ...escoge(5, [0, 1, 2, 4, 5], 'Los dos juntos caben a un lado o al otro de Pilar. Prueba cada puesto para Katia.') },
              'Juntos caben en 1-2, 2-3, 5-6 o 6-7. Sin el 7, Katia puede ir en 1, 2, 3, 5 o 6.')],
        ],
        'Probar y descartar': [
          ['Paso a paso: revisar filas ya armadas',
            xpMira('dibujo', 'Otras veces te dan **filas ya armadas** y debes decir cuáles no sirven. Se revisan pista por pista.', { dib: vRevisa, v: { p: 0, m0: 0, m1: 0, m2: 0, m3: 0, w: '' }, alto: 224 }, [
              ['Tres pistas. Y cuatro filas que alguien propuso.', { p: 1, w: 'de izquierda a derecha' }],
              ['Fila A: Doris y Lucho quedan separados. Una sola pista rota basta.', { m0: 2, w: 'A rompe la tercera' }],
              ['Fila B: Gabo quedó después de Lucho. Se tacha sin seguir mirando.', { m1: 2, w: 'B rompe la primera' }],
              ['Fila C: Pilar está en la orilla derecha, que es una punta. Fuera.', { m2: 2, w: 'C rompe la segunda' }],
              ['Fila D: cumple la primera, la segunda y la tercera.', { m3: 1, w: 'D cumple las tres' }],
              ['Se descarta con una falla, pero se acepta solo si no hay ninguna.', { w: 'solo D sirve' }],
            ], 'Una fila se descarta con una sola pista rota y se acepta solo si cumple todas.'),
            xpMira('dibujo', 'Si una fila ya armada está mal, se arregla **intercambiando** dos: cada uno toma el puesto del otro.', { dib: vVagones, v: { r: 0, a: 2, t: '' }, alto: 220 }, [
              ['Cuatro vagones de un tren, mal puestos, y dos pistas.', { t: 'así están' }],
              ['La primera pide el azul en el puesto 1. Está en el 3: falla.', { t: 'el azul está mal' }],
              ['En el puesto 1 está el rojo. Esos dos se van a intercambiar.', { t: 'azul por rojo' }],
              ['El azul pasa al 1 y el rojo al 3. Los otros no se mueven.', { r: 2, a: 0, t: 'intercambio hecho' }],
              ['Revisa todo otra vez: azul en el 1, y el gris va justo tras el rojo.', { t: 'las dos cumplen' }],
              ['Un cambio puede dañar una pista que ya servía: por eso se revisa de nuevo.', { t: 'siempre se vuelve a mirar' }],
            ], 'Mueve primero lo que tiene puesto fijo y vuelve a revisar todas las pistas.'),
            xpHaz('rejilla', 'El pan va antes que el queso y la leche no está en una punta. Toca las filas que cumplen **las dos** pistas.',
              lista(['queso · leche · pan · café', 'pan · leche · café · queso', 'leche · pan · queso · café', 'café · pan · leche · queso'], escoge(2, [1, 3], 'Revisa en cada fila primero el pan y el queso, y después las orillas.')),
              'La primera pone el queso antes que el pan y la tercera deja la leche en una punta.')],
          ['Paso a paso: cuántas filas deja una pista',
            xpMira('dibujo', 'Con tres personas se pueden escribir **todas** las filas. Así se ve cuánto sirve cada pista.', { dib: vSeis, v: { x0: 0, x1: 0, x2: 0, x3: 0, x4: 0, x5: 0, t: '', c: '' }, alto: 204 }, [
              ['Primero va uno de los tres, y los otros dos se ordenan de dos formas.', { t: 'tres veces dos: seis filas', c: '6 filas' }],
              ['Pista: Pilar no es la primera. Tacha las dos que empiezan con P.', { x0: 1, x1: 1, t: 'Pilar no es la primera', c: 'quedan 4' }],
              ['Quedan cuatro. Una sola pista casi nunca alcanza.', { t: 'todavía hay varias' }],
              ['Sumamos: Bruno va justo delante de Tulio. Solo B T P lo cumple.', { x2: 1, x4: 1, x5: 1, t: 'y Bruno justo delante de Tulio', c: 'queda 1' }],
              ['Cambiemos la segunda pista por otra: Bruno no es el último.', { x2: 0, x4: 1, x3: 0, x5: 0, t: 'y Bruno no es el último', c: 'quedan 3' }],
              ['Esa pareja deja tres filas: no basta. Hay que buscar la que deja una.', { t: 'no basta' }],
            ], 'Dos pistas bastan cuando entre las dos tachan todas las filas menos una.'),
            xpHaz('casillas', 'P, B y T hacen fila. Quedan **BPT, BTP, TPB y TBP**. ¿Cuántas de esas cuatro sobreviven con cada pista, por separado?',
              { filas: [{ tex: fq('T es primero'), r: '2' }, { tex: fq('T es último'), r: '1' }, { tex: fq('B antes que P'), r: '3' }], fichas: ['1', '2', '3', '4', '0'], pista: 'Lee las cuatro filas una por una con cada pista y cuenta las que cumplen.' },
              'Con T primero quedan TPB y TBP; con T último, BPT; con B antes que P, tres.')],
          ['Paso a paso: lo seguro y lo posible',
            xpMira('dibujo', 'Hay acertijos donde las pistas no dan una sola fila. Aun así hay cosas **seguras**. Veamos cómo reconocerlas.', { dib: vSeguro, v: { ver: 0, s0: 0, s1: 0, s2: 0, t: '', r: '' }, alto: 204 }, [
              ['Pista única: Pilar está antes que Bruno. También juega Tulio.', { t: 'Pilar antes que Bruno' }],
              ['Estas son las tres filas que la cumplen. No hay más.', { ver: 1 }],
              ['Pilar es la primera: pasa en dos filas y en una no. Podría ser.', { t: '¿Pilar es la primera?', s0: 1, s1: 1, s2: 2, r: 'podría' }],
              ['Bruno no es el primero: pasa en las tres. Eso sí es seguro.', { t: '¿Bruno no es el primero?', s0: 1, s1: 1, s2: 1, r: 'seguro' }],
              ['Bruno es el primero: no pasa en ninguna. Es imposible.', { t: '¿Bruno es el primero?', s0: 2, s1: 2, s2: 2, r: 'imposible' }],
              ['Tener certeza es que pase en todas las filas. Una que falle la descarta.', { t: 'certeza: en todas', r: '' }],
            ], 'Seguro: pasa en todas las filas posibles. Podría: en algunas. Imposible: en ninguna.'),
            xpHaz('fichas', 'G es Gabo, D Doris y L Lucho. Solo son posibles **GDL, DGL y DLG**. Lleva cada frase a su lugar.', { slots: columna(['seguro', 'podría', 'nunca'], 58, 54), fichas: ['G es 1.º', 'L es 1.º', 'L no es 1.º', 'D antes de L'], meta: [['L no es 1.º', 'D antes de L'], 'G es 1.º', 'L es 1.º'], alto: 196,
              fondo: pistas('Filas: GDL, DGL y DLG'), pista: 'Cuenta en cuántas de las tres filas se cumple cada frase.' }, 'Dos frases pasan en las tres filas, «G es 1.º» solo en una y «L es 1.º» en ninguna.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, mira los **cuatro errores** que más se repiten. Conocerlos te ahorra puntos.', { dib: vErr1, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Error 1: leer «antes» como si dijera «justo antes».', { f1: 1 }],
              ['Antes admite cualquier número menor, pegado o lejos.', { t: 'solo «justo» obliga a ir pegado' }],
              ['Error 2: en un edificio, creer que más arriba es un número menor.', { f2: 1, t: '' }],
              ['Error 3: creer que a dos puestos quedan dos en medio. Del 1, es el 3.', { f3: 1 }, '$1 + 2 = 3$'],
              ['En una carrera, llegar antes es un puesto menor: el ganador va en el 1.', { t: 'ganar la carrera: puesto 1' }],
              ['Error 4: parar al primer acierto. Lee cada pista sobre tu fila final.', { f4: 1, t: '' }],
            ], '«Antes» no es «justo antes», a dos puestos queda uno en medio y se revisan todas las pistas.'),
            xpHaz('casillas', 'Carrera de 6 sin empates: Katia llegó en el puesto 5. ¿En qué puesto llegó cada uno?',
              { filas: [{ tex: fq('Bruno, dos antes que ella'), r: '3' }, { tex: fq('Tulio, justo después'), r: '6' }], fichas: ['2', '3', '4', '6', '7'], pista: 'Antes se resta y después se suma. Cuenta los saltos desde el puesto de Katia.' },
              'Bruno: $5 - 2 = 3$. Tulio: $5 + 1 = 6$.')],
        ],
      },
      practica: {
        'Bloques que viajan juntos': ['fila-cine'],
        'Paso a paso: pisos y pistas con «no»': ['pisos-edificio'],
        'Paso a paso: distancias en la fila': ['llegada-carrera', 'corre-puesto'],
        'Paso a paso: dónde puede ir alguien': ['puestos-posibles'],
        'Paso a paso: revisar filas ya armadas': ['tacha-filas', 'un-cambio'],
        'Paso a paso: cuántas filas deja una pista': ['pistas-justas'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Puestos, palabras de lugar, bloques, distancias, probar y descartar, y distinguir lo seguro de lo posible.',
    });
  }

  // ================================================================================================ pu-or-2 · en círculo
  {
    const TONOS = ['fa', 'fg', 'ff', 'fo', 'fa', 'fg'];
    const halo = (x, y, cls = 'la gr') => `<circle class="xl ${cls}" cx="${XPK.n(x)}" cy="${XPK.n(y - 1)}" r="33"/>`;
    // Una fila que se cierra en círculo.
    const vCierra = (v, K) => {
      const N = ['Gabo', 'Doris', 'Lucho', 'Pilar', 'Bruno'];
      const P = N.map((_, i) => { const [x, y] = K.at(170, 124, 82, 90 - i * 72); return [K.lerp(40 + 65 * i, x, v.k), K.lerp(124, y, v.k)]; });
      const l = Math.round(v.luz);
      let h = K.f(v.flecha, K.arc(170, 124, 30, 60, -60, 'lm') + K.ar(...K.at(170, 124, 30, -50), ...K.at(170, 124, 30, -62), 'lm'));
      const luz = l === 1 ? [0, 4] : l === 2 ? [1, 2, 3] : l === 3 ? [0, 1] : l === 4 ? [4, 0] : [];
      for (const i of luz) h += halo(...P[i], i === 2 && l === 2 ? 'lg gr' : 'la gr');
      N.forEach((n, i) => { h += VV.persona(P[i][0], P[i][1] - 3, n, TONOS[i]); });
      return h + K.t(14, 18, v.t, 'ta', 'start');
    };
    // Mesa de n sillas: s es la silla (puede ser a medio camino).
    const silla = (K, s, n, cy = 122, R = 82) => K.at(170, cy, R, 90 - s * 360 / n);
    const base = (K, n, cy = 122, R = 82) => {
      let h = K.c(170, cy, R - 42, 'fc');
      for (let i = 0; i < n; i++) { const [x, y] = silla(K, i, n, cy, R); h += `<circle class="xf fn d" cx="${K.n(x)}" cy="${K.n(y)}" r="${R > 75 ? 30 : 27}"/>`; }
      return h;
    };
    const quien = (K, s, n, nombre, tono, fantasma, cy, R) => { const [x, y] = silla(K, s, n, cy, R); return VV.persona(x, y - 4, nombre, tono, fantasma); };
    const cruz = (K, s, n) => { const [x, y] = silla(K, s, n); return K.t(x, y + 7, '✗', 'b tf'); };

    const vVecinos = (v, K) => base(K, 6) + K.f(v.p, quien(K, 0, 6, 'Pilar', 'fa')) +
      K.f(v.dos, quien(K, 1, 6, 'Gabo', 'fg', true) + quien(K, 5, 6, 'Gabo', 'fg', true)) +
      K.f(v.no, cruz(K, 1, 6) + cruz(K, 5, 6)) + K.f(v.g, quien(K, 1, 6, 'Gabo', 'fg')) +
      K.f(v.d, quien(K, 2, 6, 'Doris', 'ff') + quien(K, 3, 6, 'Lucho', 'fo')) + K.f(v.luz, halo(...silla(K, 2, 6), 'lg gr'));
    // Dos mesas pequeñas para compararlas.
    const vIguales = (v, K) => {
      const rueda = (x, orden) => { let h = K.c(x, 112, 54, 'fn'); [...orden].forEach((l, i) => { const [a, b] = K.at(x, 112, 54, 90 - i * 90); h += K.c(a, b, 17, l === 'G' ? 'fg' : 'fc') + K.t(a, b + 5, l); }); return h; };
      return K.t(86, 22, 'modelo', 's tm') + K.t(254, 22, 'otra', 's tm') + rueda(86, 'GDLP') + rueda(254, v.o) +
        K.t(86, 204, v.a, 'ta') + K.t(254, 204, v.b, 'tg') + K.t(170, 228, v.r, v.r === 'la misma' ? 'to' : 'tf');
    };
    const vSentar = (v, K) => base(K, 6) + K.f(v.g, quien(K, 0, 6, 'Gabo', 'fa')) + K.f(v.l, quien(K, 3, 6, 'Lucho', 'fg')) +
      K.f(v.dos, quien(K, 1, 6, 'Doris', 'ff', true) + quien(K, 5, 6, 'Doris', 'ff', true)) + K.f(v.d, quien(K, v.ds, 6, 'Doris', 'ff')) +
      K.f(v.p, quien(K, 2, 6, 'Pilar', 'fo')) + K.f(v.mal, cruz(K, 0, 6) + K.t(170, 127, 'choca', 'tf')) +
      K.f(v.b, quien(K, 5, 6, 'Bruno', 'fa')) + K.f(v.k, quien(K, 4, 6, 'Katia', 'fg'));
    const vCambio = (v, K) => {
      const cy = 142, R = 72;
      const dentro = R - 34 * Math.sin(Math.PI * Math.max(0, Math.min(1, v.l - 1)));
      return K.t(170, 16, 'Doris sigue a Gabo', 's ta') + K.t(170, 33, 'Pilar está frente a Doris', 's ta') + base(K, 4, cy, R) +
        quien(K, 0, 4, 'Gabo', 'fa', false, cy, R) + quien(K, v.l, 4, 'Lucho', 'fg', false, cy, dentro) + quien(K, v.d, 4, 'Doris', 'ff', false, cy, R) +
        quien(K, 3, 4, 'Pilar', 'fo', false, cy, R) + K.t(8, 238, v.t, 's tg', 'start');
    };
    const vCollar = (v, K) => {
      const S = i => K.at(170, 120, 84, 90 - i * 60);
      let h = K.arc(170, 120, 84, 0, 360, 'lm');
      for (let i = 0; i < 6; i++) { const [x, y] = S(i); h += K.c(x, y, 29, 'fop') + K.c(x, y, 29, 'fn d'); }
      [['nac', 'nácar', 0, 'fa'], ['oro', 'oro', 5, 'fg'], ['mad', 'madera', 3, 'ff'], ['vid', 'vidrio', 4, 'fo'], ['pla', 'plata', 1, 'fa'], ['cue', 'cuero', 2, 'fg']].forEach(([k, n, s, t]) => { const [x, y] = S(s); h += K.f(v[k], K.c(x, y, 29, t) + K.t(x, y + 5, n, 's')); });
      h += K.f(v.no * (1 - v.mad) * (1 - v.pla), [1, 4].map(i => (i === 4 && v.vid > 0.5 ? '' : K.t(S(i)[0], S(i)[1] + 7, '✗', 'b tf'))).join(''));
      return h + K.t(170, 125, v.t, 's ta');
    };
    // Anillo numerado: `de` (oro), `a` (verde), `b` (naranja) y un señalador en k.
    const vAnillo = (v, K) => {
      const n = v.n, S = s => K.at(170, 118, 90, 90 - (s - 1) * 360 / n);
      const num = s => ((Math.round(s) - 1) % n + n) % n + 1;
      let h = K.c(170, 118, 90, 'fn');
      for (let i = 1; i <= n; i++) {
        const [x, y] = S(i), aqui = v.ver > 0.5 && i === num(v.k) && i !== v.de && i !== v.a && i !== v.b;
        h += K.c(x, y, 14, i === v.de ? 'fg' : i === v.a ? 'fo' : i === v.b ? 'ff' : aqui ? 'fA' : 'fc') + K.t(x, y + 5, i, aqui ? 's tc' : 's');
      }
      h += K.f(v.ver, K.ar(170, 118, ...K.at(170, 118, 66, 90 - (v.k - 1) * 360 / n), 'la gr') + K.c(170, 118, 44, 'fop'));
      return h + K.t(170, 114, v.c1, 'ta') + K.t(170, 134, v.c2, 's tm');
    };
    const vSalen = (v, K) => {
      const N = ['Gabo', 'Doris', 'Lucho', 'Pilar', 'Bruno'];
      const S = i => K.at(170, 124, 86, 90 - i * 72);
      let h = K.arc(170, 124, 16, 60, -60, 'lm') + K.ar(...K.at(170, 124, 16, -45), ...K.at(170, 124, 16, -64), 'lm');
      N.forEach((n, i) => { const [x, y] = S(i); const fuera = v['o' + i] > 0.5; h += VV.persona(x, y - 3, n, TONOS[i], fuera) + K.f(v['o' + i], K.t(x, y - 7, '✗', 'b tf')); });
      const dice = (i, t, cls) => { if (i < -0.5) return ''; const [x, y] = K.at(170, 124, 44, 90 - i * 72); return K.t(x, y + 5, t, cls); };
      return h + dice(Math.round(v.u), 'uno', 's ta') + dice(Math.round(v.w), 'dos', 's tg') + K.t(8, 18, v.t, 's tm', 'start');
    };
    const vErr2 = errores([['tras la 12, la 13', 'tras la 12, la 1'], ['frente a 3 de 10: la 7', 'es 3 + 5, la 8'], ['girar: otra mesa', 'girar: la misma'], ['a 3 sillas: una sola', 'a 3: por dos lados']]);

    xpDetalla('pu-or-2', {
      antes: [
        ['Desde cero: la mesa redonda',
          xpMira('dibujo', 'Hay acertijos con gente alrededor de una **mesa redonda**. Antes de resolverlos, veamos qué cambia cuando una fila se cierra.', { dib: vCierra, v: { k: 0, luz: 0, flecha: 0, t: '' }, alto: 228 }, [
            ['Cinco personas en fila: Gabo es el primero y Bruno, el último.', { t: 'en fila' }],
            ['La fila se cierra en círculo, como alrededor de una mesa redonda.', { k: 1, t: 'en ronda' }],
            ['Gabo y Bruno quedaron juntos. En un círculo no hay primero ni último.', { luz: 1 }],
            ['Cada persona tiene dos vecinos: los que quedan pegados a sus lados.', { luz: 2 }],
            ['El sentido del reloj es hacia donde giran las agujas: de arriba a la derecha.', { flecha: 1, luz: 0 }],
            ['Doris sigue a Gabo: es la próxima después de él al girar como el reloj.', { luz: 3 }],
            ['Y quien sigue a Bruno es Gabo otra vez: la ronda nunca se acaba.', { luz: 4 }],
          ], 'Un círculo no tiene puntas: cada uno tiene dos vecinos y «sigue» es el próximo en el sentido del reloj.'),
          xpHaz('casillas', 'En el sentido del reloj se sientan **Mireya, Tulio, Katia y Samuel**. ¿Quién sigue a cada uno?',
            { filas: [{ tex: fq('sigue a Samuel'), r: 'Mireya' }, { tex: fq('sigue a Tulio'), r: 'Katia' }], fichas: ['Tulio', 'Mireya', 'Samuel', 'Katia'], pista: 'La lista se cierra: después del último nombre vuelve el primero.' },
            'Después de Samuel, el último de la lista, vuelve Mireya; y a Tulio lo sigue Katia.')],
        ['Desde cero: vecinos y «entre»',
          xpMira('dibujo', 'Tres frases aparecen todo el tiempo en las mesas: **vecino**, **no es vecino** y **está entre**. Miremos una por una.', { dib: vVecinos, v: { p: 0, dos: 0, no: 0, g: 0, d: 0, luz: 0 }, alto: 236 }, [
            ['Seis sillas en ronda. Sentamos a Pilar en la de arriba.', { p: 1 }],
            ['Gabo es vecino de Pilar: va pegado, a un lado o al otro.', { dos: 1 }],
            ['«Gabo sigue a Pilar» ya dice el lado: es el siguiente como gira el reloj.', { dos: 0, g: 1 }],
            ['«No es vecino de Pilar» tacha las dos sillas pegadas a ella.', { g: 0, no: 1 }],
            ['Doris está entre Gabo y Lucho: es vecina de los dos a la vez.', { no: 0, g: 1, d: 1 }],
            ['Los tres forman un bloque con Doris siempre en la mitad.', { luz: 1 }],
          ], 'Vecino: pegado por cualquier lado. Estar entre dos: ser vecino de ambos, como el queso de un sánduche.'),
          xpHaz('fichas', 'Bruno ya está sentado. Sienta a los demás; «sigue» es en el sentido del reloj.', { slots: sillas(5, 108, 84, 66), fijas: { 0: 'Bruno' }, fichas: ['Mireya', 'Tulio', 'Katia', 'Samuel'], meta: ['Bruno', 'Katia', 'Samuel', 'Tulio', 'Mireya'], alto: 246,
            fondo: conPie(108, 221, 'Katia sigue a Bruno.', 'Samuel está entre Katia y Tulio.'), pista: 'Empieza por quien sigue a Bruno. «Entre» obliga a tocar a los dos.' },
            'Katia sigue a Bruno; Samuel queda tras ella, Tulio al otro lado de Samuel y Mireya donde sobra.')],
      ],
      luego: {
        'Fija a uno': [
          ['Paso a paso: ¿es la misma mesa?',
            xpMira('dibujo', 'Dos dibujos pueden verse distintos y ser **la misma mesa**. Importa quién sigue a quién, no dónde quedó dibujado.', { dib: vIguales, v: { o: 'LPGD', a: '', b: '', r: '' }, alto: 236 }, [
              ['Truco: lee cada mesa como gira el reloj, empezando por la misma persona.', {}],
              ['El modelo, empezando en G: G, D, L, P.', { a: 'G D L P' }],
              ['La otra, empezando en G: G, D, L, P. Es igual, solo está girada.', { b: 'G D L P', r: 'la misma' }],
              ['Ahora esta otra. Desde G se lee: G, P, L, D.', { o: 'GPLD', b: 'G P L D', r: '' }],
              ['Va al revés, como en un espejo: a G ya no lo sigue D. Es otra.', { r: 'otra mesa' }],
              ['Y si dos cambian de silla, como G, L, D, P, tampoco es la misma.', { o: 'GLDP', b: 'G L D P' }],
            ], 'Es la misma mesa si, leída desde la misma persona y como el reloj, sale el mismo orden.'),
            xpHaz('rejilla', 'Modelo, en el sentido del reloj: **K, S, T, M**. Toca las mesas que son la misma, solo girada.',
              lista(['T, M, K, S', 'S, K, M, T', 'M, K, S, T', 'K, T, S, M'], { cw: 200, ...escoge(2, [0, 2], 'Empieza a leer cada mesa desde K, da la vuelta y compara con el modelo.') }),
              'Leídas desde K, la primera y la tercera dan K, S, T, M. Las otras no.')],
        ],
        'Frente a frente': [
          ['Paso a paso: sentar con varias pistas',
            xpMira('dibujo', 'Con muchas pistas, el orden importa: primero las que se apoyan en alguien **ya sentado**. Veámoslo con seis.', { dib: vSentar, v: { g: 0, l: 0, dos: 0, d: 0, ds: 5, p: 0, mal: 0, b: 0, k: 0 }, alto: 236 }, [
              ['Fijamos a Gabo. Ahora buscamos una pista que hable de él.', { g: 1 }],
              ['Lucho está frente a Gabo: se cuentan tres sillas, la mitad.', { l: 1 }],
              ['Doris está entre Gabo y Pilar: va pegada a Gabo. Hay dos lados.', { dos: 1 }],
              ['Pilar sigue a Doris. Si Doris va a la izquierda, Pilar caería sobre Gabo.', { dos: 0, d: 1, mal: 1 }],
              ['Entonces Doris sigue a Gabo, y Pilar sigue a Doris.', { ds: 7, mal: 0, p: 1 }],
              ['Bruno no es vecino de Lucho: de las dos libres, solo le sirve una.', { b: 1 }],
              ['Katia, la que falta, toma la última silla.', { k: 1 }],
            ], 'Fija a uno, usa las pistas que hablan de los ya sentados y descarta el lado que choque.'),
            xpMira('dibujo', 'Otra situación: la mesa ya está llena pero **mal armada**. Se arregla cambiando de silla a dos personas.', { dib: vCambio, v: { l: 1, d: 2, t: '' }, alto: 244 }, [
              ['Dos pistas arriba. Gabo no se puede mover.', { t: 'así están' }],
              ['Revisa cada una. Doris no sigue a Gabo: ahí está Lucho.', { t: 'falla una' }],
              ['Doris necesita esa silla, así que se intercambia con Lucho.', { t: 'cambio' }],
              ['Cada uno toma la silla que tenía el otro.', { l: 2, d: 1, t: 'cambiados' }],
              ['Vuelve a revisar todo: Doris sigue a Gabo y Pilar quedó frente a ella.', { t: 'cumplen' }],
            ], 'Para arreglar una mesa, pon bien lo que depende del fijo y vuelve a revisar todas las pistas.'),
            xpHaz('fichas', 'Samuel ya está sentado. Sienta a los otros cinco.', { slots: sillas(6, 108, 84, 64), fijas: { 0: 'Samuel' }, fichas: ['Yesid', 'Tulio', 'Mireya', 'Katia', 'Fabián'], meta: ['Samuel', 'Mireya', 'Fabián', 'Katia', 'Tulio', 'Yesid'], alto: 282,
              fondo: conPie(108, 224, 'Katia está frente a Samuel.', 'Tulio sigue a Katia.', 'Mireya es vecina de Samuel.', 'Fabián está entre Mireya y Katia.'), pista: 'Sienta primero a Katia y a Tulio; después prueba a Mireya por los dos lados.' },
              'Katia enfrente y Tulio tras ella. Mireya sigue a Samuel para que Fabián quepa entre ella y Katia.')],
          ['Paso a paso: vecinos en un collar',
            xpMira('dibujo', 'Un **collar cerrado** funciona igual que una mesa: cada cuenta, o bolita, tiene dos vecinas. Armemos uno.', { dib: vCollar, v: { nac: 0, oro: 0, mad: 0, vid: 0, pla: 0, cue: 0, no: 0, t: '' }, alto: 238 }, [
              ['El nácar ya está arriba. La última cuenta del collar lo toca.', { nac: 1 }],
              ['El nácar sigue al oro: el oro va justo antes, contra el reloj.', { oro: 1, t: 'oro, luego nácar' }],
              ['La madera no toca ni al oro ni al nácar: se tachan sus vecinas libres.', { no: 1, t: 'quedan 2' }],
              ['El vidrio está entre la madera y el oro: va pegado a los dos.', { vid: 1, t: '' }],
              ['Así la madera queda justo al otro lado del vidrio.', { mad: 1 }],
              ['La plata sigue al nácar y el cuero ocupa el hueco que sobra.', { pla: 1, cue: 1, t: 'completo' }],
            ], 'En un collar cerrado la primera y la última cuenta también son vecinas.'),
            xpHaz('fichas', 'El coco ya está en el collar. Ensarta las demás cuentas.', { slots: sillas(4, 108, 74, 66), fijas: { 0: 'coco' }, fichas: ['vidrio', 'oro', 'plata'], meta: ['coco', 'oro', 'vidrio', 'plata'], alto: 236,
              fondo: conPie(108, 210, 'El coco sigue a la plata.', 'El oro está frente a la plata.'), pista: 'Si el coco sigue a la plata, la plata va justo antes del coco.' },
              'La plata queda antes del coco, el oro frente a ella y el vidrio en el último hueco.')],
        ],
        'Dar la vuelta contando': [
          ['Paso a paso: la silla de enfrente',
            xpMira('dibujo', 'Si las sillas tienen **número**, la de enfrente se calcula sin dibujar: se avanza la mitad de las sillas.', { dib: vAnillo, v: { n: 18, de: 0, a: 0, b: 0, k: 1, ver: 0, c1: '', c2: '' }, alto: 226 }, [
              ['Dieciocho sillas, numeradas como gira el reloj.', { c1: '18 sillas' }],
              ['Media mesa es la mitad de 18, o sea 9 sillas.', { c1: 'mitad', c2: '9 sillas' }, '$18 \\div 2 = 9$'],
              ['Frente a la 2: avanza 9 y llegas a la 11.', { de: 2, a: 11, c1: '2 + 9', c2: '= 11' }, '$2 + 9 = 11$'],
              ['Frente a la 15: 15 más 9 es 24, y no existe la silla 24.', { de: 15, a: 0, c1: '15 + 9', c2: '= 24' }, '$15 + 9 = 24$'],
              ['Al pasar la última se empieza otra vez: quita una vuelta de 18.', { a: 6, c1: '24 − 18', c2: '= 6' }, '$24 - 18 = 6$'],
              ['Retroceder 9 desde la 15 lleva a la misma silla, la 6.', { c1: '15 − 9', c2: '= 6' }, '$15 - 9 = 6$'],
              ['Ojo: frente a la 15 no está la 3. No se resta del total.', { b: 3, c1: 'no es la 3', c2: '' }],
            ], 'Enfrente: suma la mitad de las sillas y, si te pasas del total, resta el total.'),
            xpHaz('casillas', 'La mesa tiene **14** sillas numeradas. ¿Qué silla queda frente a cada una?',
              { filas: [{ tex: fq('frente a la 3'), r: '10' }, { tex: fq('frente a la 12'), r: '5' }], fichas: ['2', '5', '10', '11', '19'], pista: 'La mitad de 14 es 7. Si la suma pasa de 14, resta 14.' },
              '$3 + 7 = 10$. $12 + 7 = 19$ y $19 - 14 = 5$.')],
          ['Paso a paso: muchas vueltas',
            xpMira('dibujo', 'Cuando los pasos son muchos, no se cuentan uno por uno: las **vueltas completas** te dejan donde empezaste.', { dib: vAnillo, v: { n: 6, de: 2, a: 0, b: 0, k: 2, ver: 1, c1: '', c2: '' }, alto: 226 }, [
              ['Seis sillas. Estás en la 2 y vas a avanzar 20 pasos.', { c1: '20 pasos' }],
              ['Con 6 pasos das una vuelta completa y vuelves a la 2.', { k: 8, c1: '1 vuelta', c2: '6 pasos' }],
              ['¿Cuántas vueltas caben en 20? Tres son 18; la cuarta ya se pasa.', { c1: '3 vueltas', c2: '18 pasos' }, '$6 \\cdot 3 = 18$'],
              ['Sobran 2 pasos. Solo esos te cambian de silla.', { c1: 'sobran', c2: '2 pasos' }, '$20 - 18 = 2$'],
              ['Desde la 2, dos pasos más: terminas en la 4.', { k: 10, a: 4, c1: '2 + 2', c2: '= 4' }, '$2 + 2 = 4$'],
              ['Si no sobrara ningún paso, terminarías en la silla de salida.', { c1: 'sobra 0', c2: 'no te mueves' }],
            ], 'Resta vueltas completas hasta que sobre menos de una, y avanza solo lo que sobra.'),
            xpHaz('casillas', 'Hay **8** sillas. Estás en la **3** y avanzas **30** pasos.',
              { filas: [{ tex: fq('vueltas completas'), r: '3' }, { tex: fq('pasos que sobran'), r: '6' }, { tex: fq('silla final'), r: '1' }], fichas: ['1', '3', '4', '6', '9'], pista: 'Resta 8 tantas veces como se pueda. Con lo que sobre, avanza desde la 3.' },
              '$30 - 24 = 6$. Desde la 3: $3 + 6 = 9$ y $9 - 8 = 1$.')],
          ['Paso a paso: los pasos que faltan',
            xpMira('dibujo', 'Ahora al revés: te dan la salida y la llegada, y debes decir **cuántos pasos** hay como gira el reloj.', { dib: vAnillo, v: { n: 12, de: 3, a: 8, b: 0, k: 3, ver: 1, c1: '', c2: '' }, alto: 226 }, [
              ['Doce sillas. Vamos de la 3 a la 8.', { c1: 'de 3 a 8' }],
              ['Si la llegada es un número mayor, basta restar: 5 pasos.', { k: 8, c1: '8 − 3', c2: '= 5' }, '$8 - 3 = 5$'],
              ['Ahora de la 9 a la 4: hay que pasar por la 12 y seguir.', { de: 9, a: 4, k: 9, c1: 'de 9 a 4', c2: '' }],
              ['Hasta la 12 son 3 pasos, y de ahí a la 4 son 4 más.', { k: 16, c1: '3 + 4', c2: '= 7' }, '$3 + 4 = 7$'],
              ['Atajo: suma una vuelta a la llegada y luego resta la salida.', { c1: '4 + 12 − 9', c2: '= 7' }, '$4 + 12 - 9 = 7$'],
              ['Los 5 que salen de 9 menos 4 son el camino contra el reloj.', { c1: '9 − 4 = 5', c2: 'hacia atrás' }],
            ], 'Si la llegada es menor que la salida, súmale una vuelta antes de restar.'),
            xpHaz('casillas', 'Hay **7** sillas. ¿Cuántos pasos hay, en el sentido del reloj?',
              { filas: [{ tex: fq('de la 6 a la 3'), r: '4' }, { tex: fq('de la 1 a la 6'), r: '5' }], fichas: ['2', '3', '4', '5', '10'], pista: 'Si el número de llegada es menor, súmale 7 antes de restar.' },
              '$3 + 7 - 6 = 4$ y $6 - 1 = 5$.')],
          ['Paso a paso: hacia los dos lados',
            xpMira('dibujo', 'Una pista como **está a 4 sillas de Pilar** no dice hacia qué lado. Hay que mirar los dos.', { dib: vAnillo, v: { n: 10, de: 2, a: 0, b: 0, k: 2, ver: 1, c1: '', c2: '' }, alto: 226 }, [
              ['Diez sillas. Pilar está en la 2.', { c1: 'Pilar: 2', c2: 'a 4 sillas' }],
              ['Como gira el reloj: 2 más 4 es 6.', { k: 6, a: 6, c1: '2 + 4', c2: '= 6' }, '$2 + 4 = 6$'],
              ['Hacia atrás no se puede restar 4 a 2: se suma antes una vuelta.', { k: -2, c1: '2 + 10 − 4', c2: '= 8' }, '$2 + 10 - 4 = 8$'],
              ['Quedan dos sillas posibles, la 6 y la 8.', { b: 8, c1: '6 y 8', c2: 'las dos' }],
              ['Si la distancia es media mesa, 5, los dos lados llegan a la misma.', { a: 7, b: 0, k: 7, c1: 'a 5: la 7', c2: 'solo una' }, '$2 + 5 = 7$'],
            ], 'A cierta distancia hay dos sillas, una por cada lado; solo a media mesa es una sola.'),
            xpHaz('casillas', 'Hay **9** sillas. Alguien está a **2** sillas de la silla **1**.',
              { filas: [{ tex: fq('como el reloj'), r: '3' }, { tex: fq('contra el reloj'), r: '8' }], fichas: ['2', '3', '7', '8', '9'], pista: 'Hacia atrás desde la 1 se pasa a la última silla y se sigue contando.' },
              '$1 + 2 = 3$ y $1 + 9 - 2 = 8$.')],
          ['Paso a paso: contar y salir',
            xpMira('dibujo', 'Hay juegos de ronda donde se **cuenta y alguien sale**. La ronda se va quedando con menos gente.', { dib: vSalen, v: { o0: 0, o1: 0, o2: 0, o3: 0, o4: 0, u: -1, w: -1, t: '' }, alto: 238 }, [
              ['Se cuenta uno, dos, y sale quien diga dos. Empieza Gabo.', { t: 'sale el 2' }],
              ['Gabo dice uno y Doris dice dos: sale Doris.', { u: 0, w: 1, o1: 1 }],
              ['Sigue el que viene: Lucho uno, Pilar dos. Sale Pilar.', { u: 2, w: 3, o3: 1 }],
              ['Bruno uno y, como la ronda se cierra, Gabo dos. Sale Gabo.', { u: 4, w: 0, o0: 1 }],
              ['Lucho uno, Bruno dos: sale Bruno. A los que salieron se les salta.', { u: 2, w: 4, o4: 1 }],
              ['Queda Lucho. Tacha cada nombre que sale y cuenta solo a los que quedan.', { u: -1, w: -1, t: 'queda Lucho' }],
            ], 'Tras cada salida, la cuenta sigue en la persona siguiente que todavía está en la ronda.'),
            xpHaz('casillas', 'En ronda, como el reloj: **K, M, T, S**. Se cuenta «uno, dos, tres» desde K y sale quien diga tres.',
              { filas: [{ tex: fq('sale primero'), r: 'T' }, { tex: fq('sale después'), r: 'M' }, { tex: fq('queda al final'), r: 'K' }], fichas: ['S', 'K', 'T', 'M'], pista: 'Después de cada salida, la cuenta sigue en el que viene y salta a quien ya no está.' },
              'Sale T; luego S, K, M cuentan y sale M; después sale S y queda K.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, repasa los **cuatro tropiezos** más comunes en las mesas redondas.', { dib: vErr2, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Error 1: inventar una silla después de la última. La ronda vuelve a la 1.', { f1: 1 }],
              ['Por lo mismo, la primera y la última silla son vecinas.', { t: 'la ronda se cierra' }],
              ['Error 2: sacar la silla de enfrente restando del total.', { f2: 1, t: '' }, '$3 + 5 = 8$'],
              ['Error 3: creer que una mesa girada es un acomodo distinto.', { f3: 1 }],
              ['Error 4: olvidar que una distancia se puede contar por los dos lados.', { f4: 1 }],
              ['Solo la palabra sigue, o el sentido del reloj, escoge uno de los lados.', { t: '«sigue» dice el lado' }],
            ], 'La mesa se cierra, enfrente es sumar la mitad, girar no cambia nada y la distancia tiene dos lados.'),
            xpHaz('casillas', 'En una mesa de **16** sillas numeradas, completa.',
              { filas: [{ tex: fq('sigue a la 16'), r: '1' }, { tex: fq('antes de la 1'), r: '16' }, { tex: fq('frente a la 13'), r: '5' }], fichas: ['0', '1', '3', '5', '16', '17'], pista: 'La ronda se cierra, y enfrente es avanzar media mesa.' },
              'Tras la 16 viene la 1, antes de la 1 está la 16 y $13 + 8 - 16 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: ¿es la misma mesa?': ['misma-mesa'],
        'Paso a paso: sentar con varias pistas': ['mesa-amigos', 'cambia-mesa'],
        'Paso a paso: vecinos en un collar': ['collar-cerrado'],
        'Paso a paso: la silla de enfrente': ['frente-silla'],
        'Paso a paso: muchas vueltas': ['vuelta-silla'],
        'Paso a paso: los pasos que faltan': ['gira-ruleta'],
        'Paso a paso: hacia los dos lados': ['dos-lados'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Rondas sin puntas, vecinos, fijar a uno, enfrente, vueltas, pasos por los dos lados y contar para salir.',
    });
  }

  // ================================================================================================ pu-or-3 · tablas
  {
    const vTabla = (v, K) => {
      const N = ['Julián', 'Katia', 'Tulio'], M = ['perro', 'gato', 'pez'];
      let h = '';
      for (let i = 0; i < 3; i++) h += K.f(v.f, K.r(108, 56 + i * 38, 198, 36, 'fn', 5));
      for (let i = 0; i < 3; i++) h += K.f(v.c, K.r(108 + i * 66, 56, 66, 112, 'fn', 5));
      h += K.f(v.q, K.r(176, 58, 62, 32, 'fg', 6) + K.t(207, 80, '?', 'b'));
      h += K.f(v.u * (1 - v.f), [0, 1, 2].map(b => K.l(108, 74, 226, 74 + b * 38, 'lm d')).join(''));
      N.forEach((n, i) => { h += K.t(K.lerp(76, 70, v.f), 79 + i * 38, n); });
      M.forEach((m, i) => { h += K.t(K.lerp(264, 141 + i * 66, v.c), K.lerp(79 + i * 38, 44, v.c), m, 'tg'); });
      return h + K.t(170, 20, v.t, 'ta') + K.t(170, 196, v.s, 's tm');
    };
    const vToldos = (v, K) => {
      const X = i => 70 + i * 100;
      let h = K.t(170, 20, v.t, v.mal > 0.5 ? 'tf' : 'ta');
      h += K.t(8, 46, 'color', 's tm', 'start') + K.t(8, 128, 'venden', 's tm', 'start');
      for (let i = 0; i < 3; i++) {
        h += K.p([[X(i) - 46, 80], [X(i), 56], [X(i) + 46, 80]], 'fn') + K.r(X(i) - 44, 82, 88, 30, 'fc', 6) + K.r(X(i) - 44, 136, 88, 34, 'fc', 6) + K.t(X(i), 190, i + 1, 's tm');
        h += K.t(X(i), 102, v['c' + i], 'ta') + K.t(X(i), 158, v['p' + i], 'tg');
      }
      return h + K.f(v.mal, K.t(X(1), 214, 'ya vende queso', 's tf'));
    };
    const vErr3 = errores([['tachar solo la fila', 'fila y columna'], ['✓ con dos huecos', '✓ con un solo hueco'], ['repetir un dato', 'uno para cada uno'], ['olvidar la otra tabla', 'pasar las marcas']]);
    const planes = T(['Gabo', 'Doris', 'Lucho', 'Pilar'], ['fútbol', 'tenis', 'nado', 'baile'], { cw: 62 });
    const viajes = T(['Gabo', 'Doris', 'Lucho', 'Pilar'], ['tren', 'moto', 'taxi', 'bici'], { cw: 62 });
    const talleres = T(['Gabo', 'Doris', 'Lucho', 'Pilar'], ['ajedrez', 'danza', 'coro', 'pintura'], { cw: 62 });
    const musica = T(['Gabo', 'Doris', 'Lucho'], ['Cali', 'Buga', 'Honda', 'rock', 'salsa', 'pop'], { cw: 45, izq: 58, sobre: raya(3, 3) });

    xpDetalla('pu-or-3', {
      antes: [
        ['Desde cero: emparejar y hacer la tabla',
          xpMira('dibujo', 'Hay acertijos donde debes **emparejar**: decidir qué cosa le toca a cada persona. La mejor ayuda es una tabla.', { dib: vTabla, v: { u: 0, f: 0, c: 0, q: 0, t: '', s: '' }, alto: 206 }, [
            ['Tres niños y tres mascotas: cada uno tiene una, y ninguna se repite.', { t: 'emparejar' }],
            ['Emparejar es descubrir cuál va con cuál. Julián podría tener cualquiera.', { u: 1, s: 'tres opciones para Julián' }],
            ['Para no perderte, haz una fila por niño. La fila va acostada.', { f: 1, u: 0, t: 'una fila por persona', s: '' }],
            ['Y una columna por mascota. La columna va parada, de arriba abajo.', { c: 1, t: 'una columna por cosa' }],
            ['El cuadrito donde se cruzan una fila y una columna se llama casilla.', { q: 1, t: 'la casilla' }],
            ['Esta casilla pregunta si Julián tiene el gato. Se responde sí o no.', { s: '¿Julián tiene el gato?' }],
          ], 'En una tabla de doble entrada las filas son personas, las columnas cosas y cada casilla una pregunta.'),
          xpHaz('rejilla', 'Toca la casilla que pregunta: ¿**Doris** come **mango**?',
            T(['Samuel', 'Doris', 'Yesid'], ['uva', 'piña', 'mango'], { estados: 2, rot: ['', '✓'], meta: [5], lleno: c => unos(c) >= 1, pista: 'Busca la fila de Doris y avanza hasta la columna del mango.' }),
            'La casilla correcta está donde se cruzan la fila de Doris y la columna del mango.')],
        ['Desde cero: las marcas ✓ y ✗',
          xpMira('rejilla', 'En cada casilla se anota lo que se sabe. Hay dos marcas, **✓** y **✗**. Las pistas dicen cuál poner.', T(['Julián', 'Katia', 'Tulio'], ['perro', 'gato', 'pez']), [
            ['✓ quiere decir sí, ✗ quiere decir no y vacía, todavía no se sabe.', {}],
            ['Julián no tiene pez: va una ✗ donde se cruzan.', { x: [2] }],
            ['Katia tiene el gato: va un ✓ en su casilla del gato.', { on: [4] }],
            ['Si Katia tiene el gato, no tiene perro ni pez: dos ✗ en su fila.', { x: [3, 5] }],
            ['Y el gato ya tiene dueña: ✗ para Julián y para Tulio.', { x: [1, 7] }],
            ['A Julián solo le queda el perro, y a Tulio, el pez.', { on: [0, 8], x: [6] }],
          ], '✓ es sí, ✗ es no y vacío es no sé. Al final cada fila y cada columna tienen un solo ✓.'),
          xpHaz('rejilla', 'Un taller para cada uno. Pilar hace danza. Mireya no está en el coro. Marca los tres ✓.',
            T(['Mireya', 'Samuel', 'Pilar'], ['danza', 'coro', 'teatro'], emparejar(3, [2, 4, 6], 'Empieza por la pista que afirma. Luego mira qué le queda a Mireya.')),
            'Pilar tiene danza; a Mireya, sin coro, le queda teatro, y a Samuel el coro.')],
      ],
      luego: {
        'Tachar y marcar': [
          ['Paso a paso: la cruz de un ✓',
            xpMira('rejilla', 'Un solo ✓ da mucha información: **tacha** otras casillas. Veamos exactamente cuáles son.', planes, [
              ['Lucho juega tenis: ponemos el ✓ en su casilla.', { on: [9] }],
              ['Lucho juega un solo deporte: se tacha el resto de su fila.', { x: [8, 10, 11], luz: [8, 10, 11] }],
              ['El tenis ya está tomado: se tacha el resto de su columna.', { x: [1, 5, 13], luz: [1, 5, 13] }],
              ['Mira la forma: es una cruz alrededor del ✓.', { luz: [1, 5, 8, 10, 11, 13] }],
              ['Con cuatro personas son 3 en la fila y 3 en la columna: 6 tachones.', {}],
              ['Las demás casillas siguen vacías: sobre ellas este ✓ no dice nada.', { luz: [0, 2, 3, 4] }],
            ], 'Cada ✓ tacha las demás casillas de su fila y las demás de su columna, y nada más.'),
            xpHaz('rejilla', 'Katia ya tiene el verde. Pon una **✗** en cada casilla que ese ✓ tacha (dos toques).',
              T(['Katia', 'Tulio', 'Bruno'], ['rojo', 'azul', 'verde'], { dados: { 2: 1 }, meta: { 0: 2, 1: 2, 5: 2, 8: 2 }, cumple: c => c.every((x, i) => i === 2 || x === ([0, 1, 5, 8].includes(i) ? 2 : 0)),
                dice: c => `${c.filter(x => x === 2).length} ✗ puestas. Dos toques ponen ✗.`, lleno: c => c.filter(x => x === 2).length >= 4, pista: 'Mira las otras casillas de la fila de Katia y las otras de la columna verde.' }),
              'Dos casillas en la fila de Katia y dos en la columna del verde.')],
          ['Paso a paso: el hueco único',
            xpMira('rejilla', 'Un **hueco** es una casilla sin ✗. Si en una fila o columna queda un solo hueco, ahí va el ✓.', viajes, [
              ['Una tabla con varios tachones ya puestos. Busquemos huecos solitarios.', { x: [0, 8, 12, 13, 14] }],
              ['Fila de Pilar: tres ✗ y un hueco. Es seguro que va en bici.', { luz: [12, 13, 14, 15], on: [15], x: [3, 7, 11] }],
              ['Mira también las columnas. En la del tren queda solo Doris.', { luz: [0, 4, 8, 12], on: [4], x: [5, 6] }],
              ['La fila de Doris no lo mostraba: lo descubrió la columna.', { luz: [4, 5, 6, 7] }],
              ['En otras filas quedan dos huecos: ahí todavía hay duda.', { luz: [1, 2, 9, 10] }],
              ['Con un hueco se marca. Con dos o más, no se adivina.', {}],
            ], 'Revisa filas y también columnas: un hueco único es seguro, dos huecos son una duda.'),
            xpHaz('rejilla', 'Sin poner ninguna ✗ más, marca con **✓** las casillas que ya son seguras.',
              T(['Samuel', 'Mireya', 'Yesid'], ['pan', 'arepa', 'fruta'], { dados: { 1: 2, 2: 2, 4: 2 }, ...escoge(2, [0, 7], 'Mira cada fila y cada columna: ¿en cuál queda una sola casilla sin ✗?') }),
              'En la fila de Samuel solo queda pan, y en la columna de la arepa solo queda Yesid.')],
        ],
        'Un ✓ que tacha a los demás': [
          ['Paso a paso: pistas con «ni» y con «o»',
            xpMira('rejilla', 'Dos palabritas se convierten en tachones: **ni** y **o**. Aprende a traducirlas a ✗.', talleres, [
              ['Gabo hace ajedrez o danza: es una de esas dos. ✗ en las otras.', { x: [2, 3] }],
              ['Doris no hace ajedrez ni danza: son dos «no», dos ✗.', { x: [4, 5] }],
              ['Lucho hace danza: un ✓ y su cruz completa.', { on: [9], x: [8, 10, 11, 1, 13] }],
              ['Gabo tenía ajedrez o danza, y la danza ya salió: ajedrez.', { on: [0], x: [12], luz: [0] }],
              ['Pilar no hace coro: le queda un solo hueco, pintura.', { x: [14, 7], on: [15], luz: [15] }],
              ['Y Doris se queda con el coro. La tabla está completa.', { on: [6], luz: [6] }],
            ], '«A o B» tacha todo lo demás; «ni A ni B» tacha justo esas dos.'),
            xpHaz('rejilla', 'Un plato para cada uno. Katia come sopa o arroz. Tulio come arroz. Bruno no come pasta ni sopa. Marca los ✓.',
              T(['Katia', 'Tulio', 'Bruno', 'Yesid'], ['sopa', 'arroz', 'pasta', 'tamal'], { cw: 62, ...emparejar(4, [0, 5, 11, 14], 'Empieza por la pista que afirma, la de Tulio. Después vuelve a la de Katia.') }),
              'Tulio come arroz, así que Katia come sopa; a Bruno le queda tamal y a Yesid, pasta.')],
          ['Paso a paso: revisar una tabla llena',
            xpMira('rejilla', 'A veces la tabla **ya viene llena** y puede tener errores. Se compara cada ✓ con las pistas.', T(['Gabo', 'Doris', 'Lucho'], ['rojo', 'azul', 'gris']), [
              ['Alguien llenó esta tabla sin cuidado. Vamos a revisarla.', { on: [2, 3, 7] }],
              ['Gabo no tiene el gris. Pero ahí hay un ✓: esa casilla rompe la pista.', { luz: [2] }],
              ['Doris tiene rojo o gris. Tiene rojo: cumple, basta una de las dos.', { luz: [3] }],
              ['Lucho tiene el rojo. La tabla le puso azul: ese ✓ también falla.', { luz: [7] }],
              ['Además revisa que no haya dos ✓ en una fila o en una columna.', {}],
              ['Se señala solo el ✓ que contradice una pista. Los demás se dejan.', { luz: [2, 7] }],
            ], 'Lee pista por pista, busca el ✓ de esa persona y señala solo el que la contradiga.'),
            xpHaz('rejilla', 'Pilar toma té o jugo. Samuel no toma jugo. Mireya toma té. Toca los **✓** que rompen una pista.',
              T(['Pilar', 'Samuel', 'Mireya'], ['té', 'café', 'jugo'], { estados: 2, rot: undefined, celda: i => ([1, 5, 6].includes(i) ? '✓' : ''), ...escoge(2, [1, 5], 'Lee una pista y mira el ✓ de esa persona. ¿Dice lo mismo?') }),
              'Pilar no podía tener café y Samuel no podía tener jugo. El de Mireya cumple.')],
          ['Paso a paso: ¿alcanzan las pistas?',
            xpMira('rejilla', 'Otra pregunta frecuente: **¿qué pista falta** para saberlo todo? Se prueba cada candidata en la tabla.', T(['Gabo', 'Doris', 'Lucho'], ['libro', 'reloj', 'balón']), [
              ['Ya se sabe que Gabo tiene el reloj: ✓ y su cruz.', { on: [1], x: [0, 2, 4, 7] }],
              ['Doris y Lucho dudan entre libro y balón: hay dos repartos, o maneras de entregar.', { luz: [3, 5, 6, 8] }],
              ['Candidata A: Doris no tiene el reloj. Ya estaba tachado: no ayuda.', { luz: [4] }],
              ['Candidata B: Lucho no tiene el balón. Pone una ✗ nueva.', { x: [8], luz: [8] }],
              ['Ahora a Lucho le queda el libro, y a Doris, el balón.', { on: [6, 5], x: [3], luz: [5, 6] }],
              ['Una pista basta si, al usarla, cada persona termina con un solo ✓.', {}],
            ], 'Una pista sirve si agrega marcas nuevas; basta si después de ella no queda ninguna duda.'),
            xpHaz('fichas', 'Katia, Tulio y Bruno: un objeto cada uno (llaves, mapa, lupa). ¿Qué pista, sola, resuelve todo?', { slots: [{ x: 85, y: 112, w: 164, h: 92, n: 2, et: 'basta' }, { x: 255, y: 112, w: 164, h: 92, n: 2, et: 'no basta' }], fichas: ['lupa: Katia', 'llaves: Bruno', 'mapa: Tulio', 'lupa: Bruno'], meta: [['llaves: Bruno', 'lupa: Bruno'], ['lupa: Katia', 'mapa: Tulio']], alto: 180,
              fondo: pistas('Ya se sabe: el mapa no es de Katia.', '«lupa: Bruno» es: la lupa es de Bruno.'), pista: 'Haz el reparto con cada ficha: si queda una sola forma, basta.' },
              'Bastan las que dan a Bruno las llaves o la lupa: Katia, sin el mapa, queda decidida.')],
        ],
        'Dos tablas que se hablan': [
          ['Paso a paso: pistas que unen dos datos',
            xpMira('rejilla', 'Una pista puede **unir** las dos tablas sin nombrar a nadie, como «quien escucha salsa vive en Honda».', musica, [
              ['Dos tablas lado a lado: dónde vive cada uno y qué música oye.', {}],
              ['Gabo vive en Buga y Doris oye rock: dos ✓ con sus cruces.', { on: [1, 9], x: [0, 2, 7, 13, 10, 11, 3, 15] }],
              ['Nueva pista: quien escucha salsa vive en Honda. Une las dos tablas.', { luz: [2, 4] }],
              ['Gabo no vive en Honda: entonces no puede ser el de la salsa.', { x: [4], luz: [4] }],
              ['En la fila de Gabo solo queda el pop.', { on: [5], x: [17], luz: [5] }],
              ['La salsa es de Lucho, así que vive en Honda. Y Doris, en Cali.', { on: [16, 14, 6], x: [8, 12], luz: [14, 16] }],
            ], 'Una pista que une dos datos sirve en los dos sentidos: si falta uno, se tacha el otro.'),
            xpMira('rejilla', 'Antes de contestar una pregunta suelta, mira si las pistas **alcanzan**. A veces la respuesta es «no se sabe».', T(['Pilar', 'Samuel', 'Yesid'], ['mañana', 'tarde', 'noche']), [
              ['Tres personas y tres turnos de trabajo, uno para cada una.', {}],
              ['Solo se sabe que Pilar no trabaja de noche.', { x: [2] }],
              ['Le quedan dos huecos, mañana y tarde: todavía no se sabe.', { luz: [0, 1] }],
              ['Llega otra pista: Samuel trabaja de mañana.', { on: [3], x: [4, 5, 0, 6], luz: [3] }],
              ['Ahora Pilar tiene un solo hueco, la tarde. Ya se sabe.', { on: [1], x: [7], luz: [1] }],
              ['Y en la columna de la noche solo queda Yesid.', { on: [8], luz: [2, 5, 8] }],
            ], 'Responde con certeza solo cuando queda un hueco en la fila o en la columna; si no, no se sabe.'),
            xpHaz('rejilla', 'Tulio va en taxi. Katia come mango. Quien va en moto come uva. Marca los ✓ de las dos tablas.',
              T(['Katia', 'Tulio', 'Bruno'], ['bus', 'moto', 'taxi', 'mango', 'uva', 'kiwi'], { cw: 45, izq: 58, sobre: raya(3, 3), meta: [0, 3, 8, 11, 13, 16], dice: c => `${unos(c)} de 6 ✓. Tres en cada tabla.`, lleno: c => unos(c) >= 6, pista: 'Katia come mango, no uva. ¿Puede entonces ir en moto?' }),
              'Katia no va en moto: va en bus. Bruno va en moto y come uva; a Tulio le queda kiwi.')],
          ['Paso a paso: datos en casillas en fila',
            xpMira('dibujo', 'Algunos acertijos mezclan **puestos en fila** con datos: tres toldos de feria, cada uno con un color y un producto.', { dib: vToldos, v: { t: '', c0: '', c1: '', c2: '', p0: '', p1: '', p2: '', mal: 0 }, alto: 224 }, [
              ['Cada columna es un puesto: arriba su color y abajo lo que venden.', { t: 'tres puestos en fila' }],
              ['El queso no está en una punta: solo le queda el puesto 2.', { t: 'queso: no en una punta', p1: 'queso' }],
              ['La miel está justo a la derecha del verde. Probemos el verde en el 1.', { t: 'miel tras el verde', c0: 'verde' }],
              ['La miel caería en el 2, que ya vende queso. Ese intento choca.', { t: 'choca', mal: 1 }],
              ['Entonces el verde está en el 2 y la miel en el 3.', { t: 'verde 2, miel 3', c0: '', c1: 'verde', p2: 'miel', mal: 0 }],
              ['En el blanco venden mango: van en una misma columna, la 1.', { t: 'blanco con mango', c0: 'blanco', p0: 'mango' }],
              ['Queda el amarillo para el puesto 3. Todo está en su sitio.', { t: 'completo', c2: 'amarillo' }],
            ], 'Dibuja un renglón por cada dato; lo que va junto en una pista queda en la misma columna.'),
            xpHaz('fichas', 'Tres cajas en fila: pon arriba el color de cada una y abajo su objeto.', { slots: [0, 1, 2, 3, 4, 5].map(i => ({ x: 90 + (i % 3) * 90, y: 102 + Math.floor(i / 3) * 48, w: 74, h: 40 })), fichas: ['rosa', 'flauta', 'gris', 'gorro', 'lila', 'reloj'], meta: ['gris', 'lila', 'rosa', 'reloj', 'gorro', 'flauta'], alto: 176,
              fondo: K => pistas('El reloj está en la caja 1.', 'La lila va justo a la derecha del reloj.', 'La flauta está en la caja rosa.')(K) + [0, 1, 2].map(i => K.t(90 + i * 90, 74, i + 1, 's tm')).join('') + K.t(8, 106, 'color', 's tm', 'start') + K.t(8, 154, 'cosa', 's tm', 'start'),
              pista: 'Coloca el reloj y la lila. La rosa y la flauta van juntas en una columna libre.' },
              'Reloj en la 1 y lila en la 2; rosa y flauta solo caben en la 3; quedan gris y gorro.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, mira las **cuatro fallas** que más dañan una tabla.', { dib: vErr3, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Error 1: poner un ✓ y tachar solo su fila.', { f1: 1 }],
              ['La columna también se tacha: nadie más puede tener esa cosa.', { t: 'el ✓ hace una cruz' }],
              ['Error 2: marcar un ✓ cuando todavía quedan dos huecos.', { f2: 1, t: '' }],
              ['Error 3: darle a alguien algo que ya tiene dueño.', { f3: 1 }],
              ['Error 4: usar una pista en una tabla y no pasarla a la otra.', { f4: 1 }],
              ['Al terminar, cuenta: un ✓ por fila y por columna en cada tabla.', { t: 'cuenta los ✓ al final' }],
            ], 'Tacha fila y columna, marca solo huecos únicos, no repitas datos y conecta las dos tablas.'),
            xpHaz('casillas', 'Tabla de **5** personas y 5 colores, uno para cada una. Completa.',
              { filas: [{ tex: fq('tachadas por un acierto'), r: '8' }, { tex: fq('aciertos al final'), r: '5' }, { tex: fq('huecos para decidir'), r: '1' }], fichas: ['1', '4', '5', '8', '10', '25'], pista: 'Cuenta las demás casillas de la fila y de la columna. Y cada persona recibe un color.' },
              'Un ✓ pone 4 ✗ en su fila y 4 en su columna; al final hay 5 ✓; se marca con 1 hueco.')],
        ],
      },
      practica: {
        'Paso a paso: la cruz de un ✓': ['tacha-cruz'],
        'Paso a paso: el hueco único': ['hueco-unico'],
        'Paso a paso: pistas con «ni» y con «o»': ['tabla-oficios'],
        'Paso a paso: revisar una tabla llena': ['tabla-ajena'],
        'Paso a paso: ¿alcanzan las pistas?': ['pista-falta'],
        'Paso a paso: pistas que unen dos datos': ['tabla-dos-datos', 'cae-caja'],
        'Paso a paso: datos en casillas en fila': ['casas-datos'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'La tabla, ✓ y ✗, la cruz, el hueco único, pistas con «o», revisar, y dos tablas que se pasan datos.',
    });
  }

  // ================================================================================================ pu-or-4 · condiciones
  {
    const GENTE = ['Gabo', 'Doris', 'Lucho', 'Pilar', 'Bruno'];
    const vGrupo = (v, K) => {
      let h = K.t(170, 22, v.regla, 'b tg') + K.t(170, 46, v.t, 's tm');
      [['g', 'Gabo', 'fa'], ['d', 'Doris', 'fg'], ['l', 'Lucho', 'ff']].forEach(([k, n, t], i) => {
        const x = 70 + i * 100, va = v[k] > 0.5;
        h += K.r(x - 42, 66, 84, 80, va ? 'fo' : 'fn d', 12) + VV.persona(x, 102, n, t, !va) + K.t(x, 164, va ? 'va' : 'no va', va ? 's to' : 's tm');
      });
      return h + K.t(170, 192, v.r, v.r === 'rompe la regla' ? 'tf' : 'ta');
    };
    // Los cuatro casos de «si no va Gabo, tampoco va Doris».
    const vNo = (v, K) => {
      let h = K.t(170, 18, 'si no va Gabo, tampoco va Doris', 'tg');
      [[1, 1], [1, 0], [0, 1], [0, 0]].forEach(([a, b], i) => {
        const x = 46 + i * 83, ve = Math.max(0, Math.min(1, v.n - i)), ok = !(!a && b);
        h += `<rect class="xf fn d" x="${x - 39}" y="40" width="78" height="92" rx="12"/>` + VV.persona(x - 18, 84, 'Gabo', 'fa', !a) + VV.persona(x + 18, 84, 'Doris', 'fg', !b);
        h += K.f(ve, VV.chip(x, 156, ok ? 'se puede' : 'choca', ok ? 'fo' : 'ff'));
        if (!a) h += K.f(v.luz, K.r(x - 41, 38, 82, 3, 'fG sn', 1) + K.r(x - 41, 133, 82, 3, 'fG sn', 1));
      });
      return h + K.t(170, 190, v.t, 's ta');
    };
    const vMisma = (v, K) => {
      let h = K.t(170, 20, 'abre la piscina solo si hay sol', 'tg');
      ['si abre, hay sol', 'si no hay sol, no abre', 'si hay sol, abre', 'si no abre, no hay sol'].forEach((f, i) => {
        const y = 56 + i * 38, s = v['s' + i];
        h += K.f(Math.min(1, s), K.r(14, y - 19, 212, 30, s > 1.5 ? 'ff' : 'fo', 8) + K.t(120, y + 1, f, 's') + VV.chip(284, y - 4, s > 1.5 ? 'distinta' : 'igual', s > 1.5 ? 'ff' : 'fo'));
      });
      return h + K.t(170, 214, v.t, 's ta');
    };
    // Cinco personas: 0 sin decidir, 1 va, 2 no va.
    const vEquipo = (v, K) => {
      let h = K.t(170, 20, v.regla, 's tg') + K.t(170, 42, v.sub, 's tm');
      GENTE.forEach((n, i) => {
        const x = 40 + i * 65, e = v['e' + i], fuera = e > 1.5, va = e > 0.5 && !fuera;
        h += K.r(x - 30, 66, 60, 76, va ? 'fo' : fuera ? 'ff' : 'fc', 10) + VV.persona(x, 100, n, 'fa', fuera) + K.t(x, 162, va ? 'va' : fuera ? 'no va' : '?', va ? 's to' : fuera ? 's tf' : 's tm');
      });
      return h + K.t(170, 192, v.r, 'ta');
    };
    const vTarjetas = (v, K) => {
      let h = K.t(170, 18, 'G Gabo, D Doris, L Lucho, P Pilar', 's tm') + K.t(170, 46, v.t, 'tg');
      ['G-D-L', 'G-L-P', 'D-L-P'].forEach((e, i) => { const x = 62 + i * 108, s = v['s' + i]; h += K.r(x - 46, 72, 92, 54, s > 1.5 ? 'ff' : s > 0.5 ? 'fo' : 'fc', 10) + K.t(x, 104, e) + marca(x, 148, s, K); });
      return h + K.t(170, 182, v.r, 'b ta');
    };
    const vFestivo = (v, K) => {
      let h = K.t(170, 20, 'si es festivo, la tienda cierra', 'tg');
      [['es festivo. ¿Cierra?', 'tiene que', 'fo'], ['está abierta. ¿Es festivo?', 'no puede', 'ff'], ['no es festivo. ¿Cierra?', 'podría', 'fg']].forEach(([q, r, t], i) => {
        const y = 62 + i * 44;
        h += K.f(v['q' + i], K.r(8, y - 20, 224, 32, 'fc', 8) + K.t(120, y + 1, q, 's')) + K.f(v['r' + i], VV.chip(286, y - 4, r, t));
      });
      return h + K.t(170, 200, v.t, 's ta');
    };
    const vChoques = (v, K) => {
      const P = [[70, 74], [270, 74], [70, 172], [170, 122], [270, 172]], fuera = v.fp > 0.5, dos = v.dos > 0.5;
      let h = K.t(170, 20, v.t, 's ta');
      h += K.f(v.rayas * (1 - v.fp) * (1 - v.dos), K.l(96, 86, 146, 112, 'lf gr') + K.l(194, 134, 244, 160, 'lf gr'));
      GENTE.forEach((n, i) => { const [x, y] = P[i]; const no = (i === 3 && fuera) || (dos && (i === 0 || i === 4)); h += VV.persona(x, y, n, ['fa', 'fg', 'fo', 'ff', 'fa'][i], no) + (no ? K.t(x, y - 3, '✗', 'b tf') : ''); });
      return h + K.t(170, 222, v.r, 'tg');
    };
    const vErr4 = errores([['va B: entonces va A', 'va B: A podría ir'], ['«o»: solo uno', '«o»: pueden ir los dos'], ['«solo si» obliga', 'es solo un permiso'], ['un caso: ya es seguro', 'seguro: en todos']]);
    const casos = (a, b, o) => ({ f: 4, c: 1, filas: [`${a} y ${b}`, `solo ${a}`, `solo ${b}`, 'ninguno'], izq: 120, cw: 120, ch: 38, estados: 2, rot: ['', 'se puede'], unoAUno: true, ...o });

    xpDetalla('pu-or-4', {
      antes: [
        ['Desde cero: grupos, reglas y casos',
          xpMira('dibujo', 'En esta lección se escogen personas para un grupo siguiendo **reglas**. Primero, las palabras que se van a usar.', { dib: vGrupo, v: { g: 0, d: 0, l: 0, regla: '', t: '', r: '' }, alto: 202 }, [
            ['Hay tres personas y hay que decidir quiénes van a un paseo.', { t: 'nadie escogido todavía' }],
            ['El grupo, o equipo, son los que van. Aquí: Gabo y Doris.', { g: 1, d: 1, t: 'equipo: Gabo y Doris' }],
            ['Una regla dice qué se permite. Por ejemplo: Gabo tiene que ir.', { regla: 'regla: va Gabo' }],
            ['Un caso es una forma concreta de decidir. Si respeta la regla, la cumple.', { r: 'cumple la regla' }],
            ['Este otro caso deja a Gabo por fuera: rompe la regla, o choca con ella.', { g: 0, l: 1, t: 'equipo: Doris y Lucho', r: 'rompe la regla' }],
            ['Con equipos de dos hay tres casos posibles. La regla deja solo dos.', { g: 1, d: 0, t: 'equipo: Gabo y Lucho', r: 'cumple la regla' }],
          ], 'Un caso es una manera de armar el grupo; sirve cuando cumple todas las reglas y no sirve si rompe una.'),
          xpHaz('rejilla', 'La regla es «**Katia no va**». Toca los equipos que la cumplen.',
            lista(['Katia y Tulio', 'Tulio y Bruno', 'Bruno y Yesid', 'Yesid y Katia'], { cw: 200, ...escoge(2, [1, 2], 'Un equipo cumple la regla si Katia no aparece en él.') }),
            'Cumplen los dos equipos donde no está Katia.')],
        ['Desde cero: «y», «o», «no van juntos»',
          xpMira('rejilla', 'Con dos personas hay **cuatro casos**: van las dos, solo una, solo la otra o ninguna. Probemos tres frases en ellos.', T(['G y D', 'solo G', 'solo D', 'ninguno'], ['y', 'o', 'no juntos'], { cw: 76, izq: 70, ch: 38 }), [
            ['Las filas son los casos de Gabo y Doris. Las columnas, tres frases.', {}],
            ['Van Gabo y Doris: pide a los dos. Solo cumple el primer caso.', { on: [0], x: [3, 6, 9] }],
            ['Va Gabo o va Doris: basta uno, y también sirve que vayan ambos.', { on: [1, 4, 7], x: [10] }],
            ['La palabra «o» solo se rompe cuando no va ninguno de los dos.', { luz: [10] }],
            ['No van juntos: lo único prohibido es que estén los dos a la vez.', { x: [2], on: [5, 8, 11] }],
            ['Esa frase no obliga a que vaya alguien: ninguno también se puede.', { luz: [11] }],
          ], '«Y» exige a los dos, «o» pide al menos uno y «no van juntos» solo prohíbe tener a ambos.'),
          xpHaz('rejilla', 'Dos reglas: «va Katia **o** va Tulio» y «Katia y Tulio **no** van juntos». Toca los casos que cumplen las dos.',
            casos('Katia', 'Tulio', escoge(2, [1, 2], 'Revisa cada caso con una regla y después con la otra.')),
            'Juntas piden exactamente uno de los dos.')],
      ],
      luego: {
        'Leer bien un «si…»': [
          ['Paso a paso: un «si» que empieza con «no»',
            xpMira('dibujo', 'La parte que va después de «si» se llama **condición**. Puede ser negativa: «si no va Gabo, tampoco va Doris».', { dib: vNo, v: { n: 0, luz: 0, t: '' }, alto: 202 }, [
              ['Primero pregunta cuándo se activa: solo cuando Gabo no va.', { luz: 1, t: 'los dos casos sin Gabo' }],
              ['Van los dos: como Gabo va, la regla no pide nada. Se puede.', { n: 1, t: 'regla dormida' }],
              ['Solo Gabo: la regla sigue dormida. Se puede.', { n: 2 }],
              ['Solo Doris: Gabo no va, la regla despierta y prohíbe a Doris. Choca.', { n: 3, t: 'regla despierta y rota' }],
              ['Ninguno: Gabo no va y Doris tampoco. Cumple lo que se pedía.', { n: 4, t: 'regla despierta y cumplida' }],
              ['De cuatro casos, tres se pueden y uno solo choca.', { t: 'solo se prohíbe un caso' }],
            ], 'Mira si pasa la condición: si no pasa, la regla no pide nada; si pasa, hay que cumplirla.'),
            xpHaz('rejilla', 'La regla: «si **no** va Katia, tampoco va Tulio». Además, **Tulio sí va**. Toca lo único que se puede.',
              casos('Katia', 'Tulio', escoge(1, [0], 'Tacha primero los casos sin Tulio. En los que queden, revisa la regla.')),
              'Si Tulio va y Katia faltara, se rompería la regla: tienen que ir los dos.')],
        ],
        '«Solo si» y la vuelta': [
          ['Paso a paso: la misma regla de otra forma',
            xpMira('dibujo', 'Una regla se puede decir de **varias maneras**. Algunas parecidas significan otra cosa: hay que distinguirlas.', { dib: vMisma, v: { s0: 0, s1: 0, s2: 0, s3: 0, t: '' }, alto: 222 }, [
              ['La regla de partida: la piscina abre solo si hay sol.', { t: 'el sol es el permiso' }],
              ['Si abre, hay sol. Dice lo mismo: para abrir se necesita sol.', { s0: 1 }],
              ['Si no hay sol, no abre. También es igual: sin permiso no hay nada.', { s1: 1 }],
              ['Si hay sol, abre. No es igual: con sol podría cerrar por aseo.', { s2: 2, t: '' }],
              ['Si no abre, no hay sol. Tampoco: pudo cerrar por otra razón.', { s3: 2 }],
              ['Para voltear una regla hay que cambiar el orden y negar las dos partes.', { t: 'voltear y negar, las dos cosas' }],
            ], 'Igual a «A solo si B»: «si A, B» y «si no B, no A». Distintas: «si B, A» y «si no A, no B».'),
            xpHaz('rejilla', 'Regla: «**si hay clase, abren el salón**». Toca las frases que dicen exactamente lo mismo.',
              lista(['Si abren el salón, hay clase', 'Si no abren el salón, no hay clase', 'Hay clase solo si abren el salón', 'Si no hay clase, no abren el salón'], { cw: 320, ...escoge(2, [1, 2], 'De cada frase pregunta: ¿permite abrir el salón sin que haya clase? La regla sí lo permite.') }),
              'Dicen lo mismo la negación volteada y la forma con «solo si».')],
          ['Paso a paso: armar un equipo',
            xpMira('dibujo', 'Para armar un equipo se empieza por lo **seguro** y se sigue la cadena. Un **cupo** es un puesto libre del equipo.', { dib: vEquipo, v: { e0: 0, e1: 0, e2: 0, e3: 0, e4: 0, regla: '', sub: '', r: '' }, alto: 202 }, [
              ['Hay que escoger 3 de cinco y cumplir todas las reglas.', { sub: 'equipo de 3', r: '3 cupos' }],
              ['Primera: va Pilar. Entra y quedan 2 cupos.', { regla: 'va Pilar', e3: 1, r: '2 cupos' }],
              ['Si va Pilar, no va Bruno. Como Pilar va, Bruno queda fuera.', { regla: 'si va Pilar, no va Bruno', e4: 2 }],
              ['Lucho va solo si va Bruno. Sin Bruno, Lucho tampoco puede.', { regla: 'Lucho va solo si va Bruno', e2: 2 }],
              ['Quedan 2 cupos y solo 2 personas libres: entran Gabo y Doris.', { regla: '', e0: 1, e1: 1, r: '0 cupos' }],
              ['Revisa la que falta: si va Gabo, va Doris. Van los dos. Listo.', { regla: 'si va Gabo, va Doris', r: 'equipo completo' }],
            ], 'Pon lo obligatorio, saca lo que eso prohíbe y mira quién puede llenar los cupos.'),
            xpHaz('fichas', 'Arma un equipo de **3** que cumpla las cuatro reglas.', { slots: [{ x: 170, y: 118, w: 300, h: 50, n: 3, et: 'equipo' }], fichas: ['Bruno', 'Katia', 'Yesid', 'Mireya', 'Tulio'], meta: [['Katia', 'Tulio', 'Yesid']], alto: 168,
              fondo: pistas('Va Katia.', 'Si va Katia, va Tulio.', 'Bruno y Tulio no van juntos.', 'Mireya va solo si va Bruno.'), pista: 'Empieza por Katia, sigue la cadena y cuenta los cupos que quedan.' },
              'Katia trae a Tulio, que saca a Bruno y por eso a Mireya. El tercer cupo es de Yesid.')],
          ['Paso a paso: quién no puede faltar',
            xpMira('dibujo', '¿Quién **tiene que ir**, armes el equipo que armes? Truco: quita a esa persona y mira si el equipo todavía sale.', { dib: vEquipo, v: { e0: 0, e1: 0, e2: 0, e3: 0, e4: 0, regla: '', sub: '', r: '' }, alto: 202 }, [
              ['Equipo de 3. Gabo va solo si va Doris, y Lucho solo si va Gabo.', { sub: 'además, Pilar y Bruno no van juntos' }],
              ['Imaginemos que Doris no va. Entonces Gabo no puede ir.', { regla: 'prueba: sin Doris', e1: 2, e0: 2 }],
              ['Sin Gabo, tampoco puede ir Lucho: caen en cadena.', { e2: 2 }],
              ['Quedan Pilar y Bruno, que no van juntos: no se llega a tres.', { e3: 1, e4: 2, r: 'imposible: Doris tiene que ir' }],
              ['Probemos sin Gabo: cae Lucho, y con Doris solo cabe uno más.', { regla: 'prueba: sin Gabo', e0: 2, e1: 1, r: 'Gabo también tiene que ir' }],
              ['Sin Lucho sí se puede: Gabo, Doris y Pilar. Lucho no es obligatorio.', { regla: 'prueba: sin Lucho', e0: 1, e2: 2, r: 'sí sale: Lucho puede faltar' }],
            ], 'Alguien es obligatorio si al quitarlo ya no se puede armar ningún equipo que cumpla.'),
            xpHaz('fichas', 'Se escogen **3** de cuatro. Lleva a la zona a quienes **tienen que** ir.', { slots: [{ x: 170, y: 90, w: 300, h: 50, n: 4, et: 'tiene que ir' }], fichas: ['Katia', 'Tulio', 'Bruno', 'Mireya'], meta: [['Katia', 'Mireya']], alto: 142,
              fondo: pistas('Si va Tulio, no va Bruno.', 'Mireya va solo si va Katia.'), pista: 'Quita a una persona a la vez y mira si todavía salen tres sin chocar.' },
              'Los únicos equipos son Katia, Tulio, Mireya y Katia, Bruno, Mireya.')],
        ],
        'Tiene que, podría, no puede': [
          ['Paso a paso: contar en cuántos pasa',
            xpMira('dibujo', 'Si te dan **todos** los equipos posibles, solo hay que mirar en cuántos ocurre cada frase.', { dib: vTarjetas, v: { t: '', s0: 0, s1: 0, s2: 0, r: '' }, alto: 192 }, [
              ['Estos son los tres únicos equipos que cumplen unas reglas.', { t: 'tres equipos posibles' }],
              ['Va Lucho: está en los tres. Pasa siempre, así que tiene que.', { t: 'va Lucho', s0: 1, s1: 1, s2: 1, r: 'tiene que' }],
              ['Va Gabo: está en dos y falta en uno. Pasa a veces: podría.', { t: 'va Gabo', s2: 2, r: 'podría' }],
              ['Van Gabo y Pilar: juntos solo en uno. Con uno basta para decir podría.', { t: 'van Gabo y Pilar', s0: 2, s1: 1, s2: 2 }],
              ['Van Gabo, Doris y Pilar: ninguna tarjeta tiene a los tres. No puede.', { t: 'van Gabo, Doris y Pilar', s1: 2, r: 'no puede' }],
              ['Cuenta: en todos, en algunos o en ninguno. Esas son las tres respuestas.', { t: 'todos, algunos o ninguno', s0: 0, s1: 0, s2: 0, r: '' }],
            ], 'En todos los equipos: tiene que. En alguno: podría. En ninguno: no puede.'),
            xpMira('dibujo', 'Con una sola regla también salen las tres respuestas. Se piensa en qué casos quedan **permitidos**.', { dib: vFestivo, v: { q0: 0, r0: 0, q1: 0, r1: 0, q2: 0, r2: 0, t: '' }, alto: 212 }, [
              ['Se sabe que hoy es festivo. La regla se activa de una vez.', { q0: 1 }],
              ['Todo caso permitido tiene la tienda cerrada: tiene que cerrar.', { r0: 1 }],
              ['Ahora la tienda está abierta. Si fuera festivo, estaría cerrada.', { q1: 1 }],
              ['Ningún caso permitido junta festivo y abierta: no puede serlo.', { r1: 1 }],
              ['Hoy no es festivo. La regla no dice nada: puede cerrar o abrir.', { q2: 1, r2: 1 }],
              ['Si la regla dice solo si, tradúcela primero a la forma con si.', { t: '«A solo si B» es «si A, entonces B»' }],
            ], 'Si todos los casos dicen sí: tiene que. Si todos dicen no: no puede. Si hay de los dos: podría.'),
            xpHaz('fichas', 'Los únicos equipos posibles son **K-T-B, K-B-M y K-T-M**. Lleva cada frase a su zona.', { slots: columna(['tiene que', 'podría', 'no puede'], 58, 54), fichas: ['va B', 'falta K', 'va K', 'van T y M'], meta: ['va K', ['va B', 'van T y M'], 'falta K'], alto: 196,
              fondo: pistas('Equipos: K-T-B, K-B-M, K-T-M'), pista: 'Cuenta en cuántas de las tres listas se cumple cada frase.' },
              'K está en los tres; B en dos y T con M en uno; K no falta en ninguno.')],
          ['Paso a paso: romper una regla a propósito',
            xpMira('dibujo', 'A veces piden lo contrario: un equipo que **rompa** una regla. Un «si» o un «solo si» se rompen de una sola forma.', { dib: vEquipo, v: { e0: 0, e1: 0, e2: 0, e3: 0, e4: 0, regla: '', sub: '', r: '' }, alto: 202 }, [
              ['Regla que hay que romper: Lucho va solo si va Pilar.', { regla: 'romper: Lucho solo si Pilar', sub: 'equipo de 3' }],
              ['Se rompe solo si Lucho está dentro y Pilar está fuera.', { e2: 1, e3: 2, r: '2 cupos' }],
              ['Las otras reglas sí se cumplen. Una: si va Gabo, va Doris.', { regla: 'cumplir: si va Gabo, va Doris' }],
              ['La otra: Doris y Bruno no van juntos. Quedan Gabo, Doris y Bruno.', { sub: 'y Doris y Bruno no van juntos' }],
              ['Con Bruno no se completa: no admite a Doris, y Gabo la necesita.', { e4: 2 }],
              ['Entran Gabo y Doris. Rompe la primera regla y cumple las otras dos.', { e0: 1, e1: 1, r: 'Lucho, Gabo y Doris' }],
            ], '«Si A, B» y «A solo si B» se rompen igual: A está en el equipo y B no está.'),
            xpHaz('fichas', 'Equipo de **3** que **rompa** la primera regla y cumpla las otras dos.', { slots: [{ x: 170, y: 104, w: 300, h: 50, n: 3, et: 'equipo' }], fichas: ['Mireya', 'Katia', 'Bruno', 'Tulio', 'Yesid'], meta: [['Katia', 'Tulio', 'Yesid']], alto: 154,
              fondo: pistas('Romper: Katia y Tulio no van juntos.', 'Bruno va solo si va Mireya.', 'Si va Mireya, va Bruno.'), pista: 'Para romper «no van juntos» tienen que estar los dos. Luego mira quién cabe.' },
              'Van Katia y Tulio; Bruno y Mireya solo entran en pareja, así que el tercero es Yesid.')],
          ['Paso a paso: el grupo más grande',
            xpMira('dibujo', 'Otra petición: el grupo **más grande** que cumpla todo. Empieza suponiendo que van todos y saca lo menos posible.', { dib: vChoques, v: { rayas: 0, fp: 0, dos: 0, t: '', r: '' }, alto: 232 }, [
              ['Empezamos soñando con que van las cinco personas.', { t: '¿pueden ir los cinco?', r: '5 personas' }],
              ['Una raya une a quienes no pueden ir juntos: Pilar con Gabo y con Bruno.', { rayas: 1, t: 'dos choques', r: 'no se puede con 5' }],
              ['Sacar a Gabo y a Bruno arregla todo, pero se pierden dos.', { dos: 1, t: 'opción cara', r: '3 personas' }],
              ['Pilar está en las dos rayas: sacarla las borra de un golpe.', { dos: 0, fp: 1, t: 'opción barata', r: '4 personas' }],
              ['Falta revisar: si va Lucho, va Bruno. Van los dos, así que cumple.', { t: 'si va Lucho, va Bruno: cumple' }],
              ['El grupo más grande es de cuatro. Con cinco se rompe alguna regla.', { t: 'listo', r: 'máximo: 4' }],
            ], 'Para el grupo más grande, saca primero a quien aparece en más choques y revisa las demás reglas.'),
            xpHaz('fichas', 'Arma el grupo **más grande** que cumpla las tres reglas.', { slots: [{ x: 170, y: 104, w: 320, h: 50, n: 5, et: 'grupo' }], fichas: ['Yesid', 'Tulio', 'Mireya', 'Katia', 'Bruno'], meta: [['Katia', 'Bruno', 'Mireya', 'Yesid']], alto: 154,
              fondo: pistas('Tulio y Bruno no van juntos.', 'Tulio y Mireya no van juntos.', 'Yesid va solo si va Mireya.'), pista: 'Busca quién aparece en más reglas de «no van juntos» y prueba sacarlo.' },
              'Sacando solo a Tulio entran los otros cuatro.')],
          ['Paso a paso: contar los equipos',
            xpMira('rejilla', 'Para contar equipos se hace la **lista ordenada** de opciones y se tachan las que rompan algo.', { f: 6, c: 1, filas: ['D y L', 'D y P', 'D y B', 'L y P', 'L y B', 'P y B'], izq: 110, cw: 80, ch: 32, estados: 3, rot: marcas }, [
              ['Equipos de 3 y Gabo va fijo: faltan 2 entre Doris, Lucho, Pilar y Bruno.', {}],
              ['Doris con cada uno, Lucho con los que siguen y al final Pilar con Bruno.', { luz: [0, 1, 2, 3, 4, 5] }],
              ['Si va Doris, va Lucho: caen las parejas con Doris y sin Lucho.', { x: [1, 2] }],
              ['Lucho y Pilar no van juntos: cae esa pareja.', { x: [3] }],
              ['Bruno va solo si va Pilar: cae Lucho con Bruno.', { x: [4] }],
              ['Sobreviven dos parejas: hay 2 equipos posibles.', { on: [0, 5], luz: [0, 5] }],
              ['No comparten a nadie: además de Gabo, ninguno es obligatorio.', {}],
            ], 'Fija a los obligatorios, lista las parejas en orden, tacha y cuenta lo que sobrevive.'),
            xpHaz('casillas', 'Equipo de 3: **Katia** fija y dos más entre T (Tulio), B (Bruno) y M (Mireya). Regla: T y B no van juntos.',
              { filas: [{ tex: fq('parejas posibles'), r: '3' }, { tex: fq('equipos que cumplen'), r: '2' }, { tex: fq('otro fijo'), r: 'M' }], fichas: ['1', '2', '3', 'M', 'T', '6'], pista: 'Escribe las parejas entre T, B y M, tacha la prohibida y mira quién se repite.' },
              'De TB, TM y BM cae TB; quedan dos equipos y en ambos está M.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes del problema, mira las **cuatro trampas** más comunes en las reglas.', { dib: vErr4, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 216 }, [
              ['Trampa 1: leer al revés la regla «si va A, va B».', { f1: 1 }],
              ['Que vaya B no obliga a nada sobre A.', { t: 'la regla corre en un solo sentido' }],
              ['Trampa 2: creer que «o» prohíbe que vayan los dos.', { f2: 1, t: '' }],
              ['Trampa 3: pensar que quien tiene permiso está obligado a ir.', { f3: 1 }],
              ['Trampa 4: ver un caso donde algo pasa y llamarlo seguro.', { f4: 1 }],
              ['Un solo caso demuestra que podría. Para tiene que, revisa todos.', { t: 'un caso: podría' }],
            ], 'No inviertas un «si», la «o» admite a ambos, el permiso no obliga y lo seguro pasa en todos los casos.'),
            xpHaz('rejilla', 'La regla es «**si va Katia, va Tulio**», y se sabe que Katia **no** va. Toca todos los casos que se pueden.',
              casos('Katia', 'Tulio', escoge(2, [2, 3], 'Quita los casos donde va Katia y revisa la regla en los que queden.')),
              'Sin Katia la regla no pide nada: Tulio puede ir o no.')],
        ],
      },
      practica: {
        'Paso a paso: un «si» que empieza con «no»': ['casos-si'],
        'Paso a paso: la misma regla de otra forma': ['misma-regla'],
        'Paso a paso: armar un equipo': ['equipo-justo'],
        'Paso a paso: quién no puede faltar': ['quien-seguro'],
        'Paso a paso: contar en cuántos pasa': ['tres-zonas', 'cae-zona'],
        'Paso a paso: romper una regla a propósito': ['rompe-regla'],
        'Paso a paso: el grupo más grande': ['maximo-grupo'],
        'Paso a paso: contar los equipos': ['completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Reglas con «y», «o», «si» y «solo si», armar y romper equipos, contarlos y decir qué es seguro.',
    });
  }
}
