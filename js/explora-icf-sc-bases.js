// Preicfes · Sociales y Ciudadanas · mundo base «Tiempo, Mapa y Estado» (spec 2026-11-30-preicfes-sc-bases): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con ilustraciones XLAB: una línea de tiempo en papel,
// un mapa esquemático de Colombia y la cancha del barrio. Los «Tu turno» se hacen sobre la escena (mover la marca en la línea,
// llevar el barco o el punto en el mapa, poner fichas o notas al margen); solo la práctica del examen es A–D.
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 92, et: e }));
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#3b2a12', tam = 10, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

  // ------------------------------------------------------------------------------------------------ la línea de tiempo
  // v { lo, hi, cada: años entre marcas, sig: 1 muestra los siglos, y: la marca que se mueve (o null), marcas: [[año, rótulo]],
  //     k: cuántas marcas se ven, tramo: [a, b] (llave entre dos años), t: rótulo de arriba }
  const linea = v => {
    const X0 = 24, X1 = 316, Y = 96, xa = a => X0 + (a - v.lo) / (v.hi - v.lo) * (X1 - X0);
    let s = `<rect x="10" y="44" width="320" height="96" rx="6" fill="#efe2c2" stroke="#9c7b45"/><line x1="${X0}" y1="${Y}" x2="${X1}" y2="${Y}" stroke="#6b4f22" stroke-width="2.4"/>`;
    for (let a = Math.ceil(v.lo / v.cada) * v.cada; a <= v.hi; a += v.cada) s += `<line x1="${n(xa(a))}" y1="${Y - 5}" x2="${n(xa(a))}" y2="${Y + 5}" stroke="#6b4f22"/>` + T(xa(a), Y + 18, a, '#6b4f22', 9);
    if (v.sig) for (let c = Math.floor((v.lo - 1) / 100) + 1; (c - 1) * 100 + 1 <= v.hi; c++) {
      const a = Math.max(v.lo, (c - 1) * 100 + 1), b = Math.min(v.hi, c * 100);
      if (b - a < 30) continue;
      s += `<rect x="${n(xa(a))}" y="${Y - 34}" width="${n(xa(b) - xa(a))}" height="14" rx="3" fill="${c % 2 ? '#d9c08a' : '#c9ab6a'}" opacity=".8"/>` + T((xa(a) + xa(b)) / 2, Y - 23, `siglo ${ROM[c] || c}`, '#3b2a12', 9);
    }
    (v.marcas || []).slice(0, v.k ?? 99).forEach(([a, r], i) => { s += `<circle cx="${n(xa(a))}" cy="${Y}" r="5" fill="#a3242a"/>` + T(xa(a), i % 2 ? Y + 40 : Y + 30, r, '#3b2a12', 9); });
    if (v.tramo) { const [a, b] = v.tramo; s += `<path d="M${n(xa(a))} ${Y - 10} L${n(xa(a))} ${Y - 16} L${n(xa(b))} ${Y - 16} L${n(xa(b))} ${Y - 10}" fill="none" stroke="#a3242a" stroke-width="2"/>` + T((xa(a) + xa(b)) / 2, Y - 22, v.dur || '', '#a3242a', 10); }
    if (v.y != null) s += `<path d="M${n(xa(v.y))} ${Y - 4} l-7 -14 h14 z" fill="#1f5f9e"/>` + (v.mudo ? '' : T(xa(v.y), Y - 22, Math.round(v.y), '#1f5f9e', 11));
    return X.foto(s + (v.t ? X.rot(170, 24, v.t, 'oscuro') : ''), 160, 'papel');
  };

  // ------------------------------------------------------------------------------------------------- el mapa de Colombia
  // Contorno esquemático (longitud, latitud) con la misma escala en los dos ejes; el norte arriba.
  const COL = [[-71.7, 12.45], [-71.1, 12.1], [-71.3, 11.8], [-72.2, 11.1], [-72.5, 10.0], [-73.0, 9.2], [-72.4, 8.4], [-72.4, 7.4], [-71.9, 7.0], [-70.1, 6.9], [-69.4, 6.1], [-67.8, 6.2],
    [-67.5, 5.6], [-67.8, 4.5], [-67.3, 3.5], [-67.8, 2.8], [-67.1, 1.8], [-67.1, 1.1], [-69.8, 1.7], [-69.6, 0.6], [-70.0, 0.6], [-70.0, -0.2], [-69.6, -0.5], [-69.4, -1.3], [-69.9, -4.2],
    [-70.7, -3.8], [-71.7, -2.2], [-72.9, -2.4], [-73.6, -1.3], [-74.8, -0.2], [-75.3, -0.1], [-77.4, 0.4], [-78.1, 0.9], [-78.9, 1.4], [-78.6, 2.5], [-77.6, 3.8], [-77.4, 5.4], [-77.4, 6.7],
    [-77.9, 7.2], [-77.4, 8.6], [-76.8, 8.0], [-76.3, 8.9], [-75.6, 9.5], [-75.5, 10.4], [-74.8, 11.0], [-74.2, 11.2], [-73.3, 11.3], [-72.6, 11.7]];
  const MX = lon => 110 + (lon + 79) * 11.5, MY = lat => 12 + (12.6 - lat) * 11.5;
  const CIU = [['Bogotá', -74.08, 4.6, 1], ['Medellín', -75.57, 6.25], ['Cali', -76.53, 3.45], ['Barranquilla', -74.8, 10.97], ['Leticia', -69.94, -4.15]];
  const REG = [['Caribe', -74.3, 9.4], ['Andina', -73.5, 7.4], ['Pacífica', -75.9, 5.0], ['Orinoquía', -70.2, 5.6], ['Amazonía', -71.6, 0.2]];
  const rosa = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#f6efdc" stroke="#6b4f22"/><path d="M${x} ${y - 14} L${x + 4} ${y} L${x} ${y + 14} L${x - 4} ${y} Z" fill="#a3242a"/><path d="M${x - 14} ${y} L${x} ${y - 4} L${x + 14} ${y} L${x} ${y + 4} Z" fill="#6b4f22" opacity=".7"/>` +
    T(x, y - 19, 'N', '#a3242a', 9) + T(x, y + 27, 'S', '#3b2a12', 9) + T(x + 22, y + 3, 'E', '#3b2a12', 9) + T(x - 22, y + 3, 'O', '#3b2a12', 9);
  // Un país vecino: su nombre sobre una placa color tierra, para que no se confunda con el mar.
  const pais = (t, x, y) => `<rect x="${n(x - t.length * 3 - 6)}" y="${n(y - 10)}" width="${n(t.length * 6 + 12)}" height="14" rx="7" fill="#8a7a52" stroke="#5d4a2a"/>` + T(x, y + 1, t, '#fdf6e3', 9);
  // v { rosa, mares, vecinos, ciu, reg, isla, escala, conv, barco, x, y (punto que se mueve), punto: 1 lo dibuja, t }
  const mapa = v => {
    let s = `<polygon points="${COL.map(([a, b]) => `${n(MX(a))},${n(MY(b))}`).join(' ')}" fill="#e9d9a6" stroke="#7a5b2a" stroke-width="1.4"/>`;
    if (v.mares) s += T(150, 12, 'mar Caribe', '#ffffff', 10, 'middle', 700) + T(62, 116, 'océano', '#ffffff', 10, 'middle', 700) + T(62, 128, 'Pacífico', '#ffffff', 10, 'middle', 700);
    if (v.vecinos) s += [['Panamá', 84, 66], ['Venezuela', 300, 58], ['Brasil', 292, 166], ['Perú', 168, 212], ['Ecuador', 104, 172]].map(([t, x, y]) => pais(t, x, y)).join('');
    if (v.reg) s += REG.map(([t, a, b]) => T(MX(a), MY(b), t, '#3b5d2e', 9, 'middle', 700)).join('');
    if (v.isla) s += `<rect x="14" y="16" width="64" height="40" rx="4" fill="#dcecf5" stroke="#7a9bb0"/><circle cx="34" cy="34" r="3" fill="#e9d9a6" stroke="#7a5b2a"/>` + T(46, 50, 'San Andrés', '#3b2a12', 8) + (v.reg ? T(46, 26, 'Insular', '#3b5d2e', 8, 'middle', 700) : '');
    if (v.ciu) s += CIU.map(([t, a, b, cap]) => (cap ? `<path d="M${n(MX(a))} ${n(MY(b) - 5)} l1.6 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4 z" fill="#a3242a"/>` : `<circle cx="${n(MX(a))}" cy="${n(MY(b))}" r="2.6" fill="#2b2b2b"/>`) + T(MX(a) + 5, MY(b) + 3, t, '#2b2b2b', 8, 'start')).join('');
    if (v.conv) s += `<rect x="252" y="182" width="84" height="34" rx="3" fill="#f6efdc" stroke="#9c7b45"/><circle cx="262" cy="193" r="2.6" fill="#2b2b2b"/>` + T(268, 196, 'ciudad', '#3b2a12', 8, 'start') + `<path d="M262 202 l1.6 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4 z" fill="#a3242a"/>` + T(268, 210, 'capital', '#3b2a12', 8, 'start');
    if (v.escala) s += `<line x1="16" y1="206" x2="68" y2="206" stroke="#ffffff" stroke-width="2"/><line x1="16" y1="202" x2="16" y2="210" stroke="#ffffff"/><line x1="68" y1="202" x2="68" y2="210" stroke="#ffffff"/>` + T(42, 200, '500 km', '#ffffff', 8);
    if (v.rosa) s += rosa(300, 112);
    if (v.punto && v.x != null) s += v.barco
      ? `<path d="M${n(v.x - 10)} ${n(v.y)} h20 l-4 6 h-12 z" fill="#8a5a33" stroke="#5b3a1f"/><path d="M${n(v.x)} ${n(v.y - 14)} v13 l9 -2 z" fill="#f4f6f7" stroke="#7a9bb0"/>`
      : `<circle cx="${n(v.x)}" cy="${n(v.y)}" r="6" fill="#1f5f9e" stroke="#fff" stroke-width="1.5"/>`;
    return X.foto(s + (v.t ? X.rot(170, 230, v.t, 'oscuro') : ''), 244, 'agua');
  };
  // ¿El punto (en el dibujo) cae dentro del contorno de Colombia? Y la Amazonía: dentro, al sur de 2.5° y al oriente de −75.5°.
  const lonDe = x => (x - 110) / 11.5 - 79, latDe = y => 12.6 - (y - 12) / 11.5;
  const dentro = (x, y) => { const lo = lonDe(x), la = latDe(y); let ad = false; for (let i = 0, j = COL.length - 1; i < COL.length; j = i++) { const [xi, yi] = COL[i], [xj, yj] = COL[j]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) ad = !ad; } return ad; };
  const amazonia = v => dentro(v.x, v.y) && latDe(v.y) < 2.5 && lonDe(v.x) > -75.5;
  const arrastra = [{ k: ['x', 'y'], min: [6, 6], max: [334, 236], paso: [2, 2], r: 12, en: v => [v.x, v.y], de: (a, b) => [a, b] }];

  // --------------------------------------------------------------------------------------------- la cancha del barrio
  // v { cancha, gente, cartel, lider, grito, plaza, r }
  const cancha = v => X.foto(
    (v.plaza ? X.edificio(272, 168, 112, 'capitolio') : '') +
    (v.cancha ? `<rect x="22" y="128" width="200" height="44" rx="3" fill="#6f9b55" stroke="#fff" stroke-width="1.5"/><line x1="122" y1="128" x2="122" y2="172" stroke="#fff" stroke-width="1.5"/><circle cx="122" cy="150" r="8" fill="none" stroke="#fff" stroke-width="1.5"/>` : '') +
    (v.cartel ? X.documento(236, 16, 96, 92, ['turnos de 1 hora', 'recoger basura', 'hasta las 10 p. m.'], { titulo: 'Reglas' }) : '') +
    (v.gente ? X.persona(50, 176, 0.75, '#3f6fb5') + X.persona(90, 178, 0.8, '#3f9b6a') + X.persona(140, 176, 0.78, '#b5873f') : '') +
    (v.lider ? X.persona(190, 180, 0.85, '#7a4fb5', { cartel: v.lider }) : '') +
    (v.grito ? X.persona(64, 112, 0.7, '#b5493f', { cartel: v.grito }) : '') +
    (v.r ? X.rot(170, 24, v.r, 'oscuro') : ''), 204, 'ciudad');

  // Valores de partida de cada dibujo: todo lo que un momento cambia tiene que existir desde el principio.
  const LV = o => ({ marcas: [], k: 0, t: '', sig: 0, tramo: null, dur: '', y: null, ...o });
  const MV = o => ({ rosa: 0, mares: 0, vecinos: 0, ciu: 0, reg: 0, isla: 0, escala: 0, conv: 0, barco: 0, punto: 0, x: null, y: null, t: '', ...o });
  const CV = o => ({ cancha: 0, gente: 0, cartel: 0, lider: '', grito: '', plaza: 0, r: '', ...o });

  // ----------------------------------------------------------------------------- 1 · siglos, décadas y líneas de tiempo
  xpLec('icf-sc-bases-1', [
    ['El siglo de un año',
      xpMira('dibujo', 'Para saber el **siglo** de un año de cuatro cifras: se toman sus dos primeras cifras y se les **suma uno**.', { dib: linea, v: LV({ lo: 1400, hi: 2030, cada: 100, sig: 1, marcas: [], k: 0, t: '' }), alto: 160 }, [
        ['Los siglos se cuentan desde el año 1: el primer siglo va del 1 al 100.', { t: 'siglo = 100 años' }],
        ['Por eso el siglo XV va de 1401 a 1500, y el siglo XX de 1901 a 2000.', { t: 'del 01 al 00' }],
        ['Tomemos 1492: sus dos primeras cifras son 14.', { marcas: [[1492, '1492']], k: 1, t: '14 + 1 = 15' }],
        ['14 más uno es 15: 1492 es del siglo XV.', { marcas: [[1492, '1492']], k: 1, t: 'siglo XV' }],
        ['Y 1886: 18 más uno es 19, siglo XIX.', { marcas: [[1492, '1492'], [1886, '1886']], k: 2, t: 'siglo XIX' }],
      ], 'El siglo de un año: sus dos primeras cifras más uno. 1492 es del XV y 1886, del XIX.'),
      xpHaz('fichas', 'Pon a cada año su siglo.', { slots: fila('1538', '1945', '2026'), fichas: ['XVI', 'XX', 'XXI', 'XV', 'XIX'], meta: ['XVI', 'XX', 'XXI'], alto: 96, pista: 'Toma las dos primeras cifras de cada año y súmales uno.' }, '15 + 1 = XVI, 19 + 1 = XX y 20 + 1 = XXI.')],
    ['Cuánto tiempo pasó',
      xpMira('dibujo', 'Para saber **cuánto tiempo** pasó entre dos hechos, se **resta**: el año más reciente menos el más antiguo.', { dib: linea, v: LV({ lo: 1900, hi: 2030, cada: 20, marcas: [], k: 0, t: '' }), alto: 160 }, [
        ['En un pueblo llegó la radio en 1940 y la televisión en 1975.', { marcas: [[1940, 'radio'], [1975, 'televisión']], k: 2 }],
        ['¿Cuántos años pasaron? Se resta 1975 menos 1940.', { marcas: [[1940, 'radio'], [1975, 'televisión']], k: 2, tramo: [1940, 1975], dur: '?' }],
        ['Pasaron 35 años: la llave muestra ese tramo.', { marcas: [[1940, 'radio'], [1975, 'televisión']], k: 2, tramo: [1940, 1975], dur: '35 años', t: '1975 − 1940 = 35' }],
        ['Al revés también sirve: 40 años después de 1940 es 1980.', { marcas: [[1940, 'radio']], k: 1, tramo: [1940, 1980], dur: '40 años', t: '1940 + 40 = 1980' }],
      ], 'Cuánto pasó: el año más reciente menos el más antiguo. Cuándo será: el año más los años que pasan.'),
      xpHaz('dibujo', 'La radio llegó al pueblo en 1950. Arrastra la marca al año en que cumplió **40 años**.', { dib: linea, v: LV({ lo: 1900, hi: 2030, cada: 20, marcas: [[1950, 'radio']], k: 1, y: 1900, mudo: 1, t: '' }), metas: { y: 1990 }, alto: 200,
        manijas: [{ k: 'y', min: 1900, max: 2030, paso: 10, et: 'año' }] }, '$1950 + 40 = 1990$.')],
    ['La línea de tiempo',
      xpMira('dibujo', 'Una **línea de tiempo** pone los hechos de izquierda a derecha: del más **antiguo** al más **reciente**.', { dib: linea, v: LV({ lo: 1500, hi: 2030, cada: 100, marcas: [[1538, 'Bogotá'], [1819, 'Boyacá'], [1991, 'Constitución']], k: 0, t: '' }), alto: 160 }, [
        ['Bogotá se fundó en 1538: va a la izquierda, porque es lo más antiguo.', { k: 1, t: '1538' }],
        ['La Batalla de Boyacá fue en 1819: queda en el medio.', { k: 2, t: '1819' }],
        ['La Constitución actual es de 1991: va a la derecha.', { k: 3, t: '1991' }],
        ['De un vistazo se ve qué vino antes y qué después.', { k: 3, t: 'antes → después' }],
      ], 'En una línea de tiempo los hechos van del más antiguo, a la izquierda, al más reciente, a la derecha.'),
      xpHaz('dibujo', 'En esta línea de 1800 a 2000, arrastra la marca al año de la **Constitución de 1886**.', { dib: linea, v: LV({ lo: 1800, hi: 2000, cada: 50, marcas: [], k: 0, y: 1800, mudo: 1, t: '' }), metas: { y: 1886 }, alto: 200,
        manijas: [{ k: 'y', min: 1800, max: 2000, paso: 2, et: 'año' }], lee: v => `$${v.y}$` }, '1886 queda entre 1850 y 1900, más cerca de 1900.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una abuela nació en 1948. Arrastra la marca al año en que cumplió **50 años**.', { dib: linea, v: LV({ lo: 1940, hi: 2030, cada: 10, marcas: [[1948, 'nace']], k: 1, y: 1940, mudo: 1, t: '' }), metas: { y: 1998 }, alto: 200,
        manijas: [{ k: 'y', min: 1940, max: 2030, paso: 2, et: 'año' }] }, '$1948 + 50 = 1998$.')],
  ], 'Siglo: dos primeras cifras más uno. Duración: una resta. Línea de tiempo: del más antiguo al más reciente.');

  xpAmplia('icf-sc-bases-1', {
    conecta: null,
    desde: [
      ['Desde cero: año, década y siglo',
        xpMira('dibujo', 'Para contar la historia se usan tres medidas: el **año**, la **década** (diez años) y el **siglo** (cien años).', { dib: linea, v: LV({ lo: 1900, hi: 2030, cada: 10, marcas: [], k: 0, t: '' }), alto: 160 }, [
          ['Cada rayita de esta línea es una década: diez años.', { t: 'una rayita = 10 años' }],
          ['La década de 1960 son los años de 1960 a 1969.', { tramo: [1960, 1969], dur: 'década de 1960', t: 'década de 1960' }],
          ['Diez décadas forman un siglo: cien años.', { tramo: [1901, 2000], dur: 'siglo XX', t: '100 años' }],
          ['El siglo XX va de 1901 a 2000; el XXI empezó en 2001.', { tramo: [1901, 2000], dur: 'siglo XX', marcas: [[2001, 'siglo XXI']], k: 1, t: 'el XXI empezó en 2001' }],
        ], 'Década: diez años. Siglo: cien años. El siglo XX va de 1901 a 2000.'),
        xpHaz('fichas', 'Completa: pon cuántos años tiene cada medida.', { slots: fila('una década', 'un siglo', 'medio siglo'), fichas: ['10 años', '100 años', '50 años', '1 000 años', '20 años'], meta: ['10 años', '100 años', '50 años'], alto: 96, pista: 'Una década son diez años; un siglo, diez décadas.' }, 'Una década, 10 años; un siglo, 100; medio siglo, 50.')],
    ],
    despues: [
      ['Más difícil: los años que terminan en 00',
        xpMira('dibujo', 'El truco de las dos cifras falla en los años que terminan en **00**: esos cierran un siglo, no abren otro.', { dib: linea, v: LV({ lo: 1650, hi: 1750, cada: 25, sig: 1, marcas: [], k: 0, t: '' }), alto: 160 }, [
          ['El siglo XVII va de 1601 a 1700.', { t: 'siglo XVII: 1601 – 1700' }],
          ['El año 1700 es el último del siglo XVII.', { marcas: [[1700, '1700']], k: 1, t: '1700 → siglo XVII' }],
          ['Con el truco daría 17 más uno, siglo XVIII: ¡error!', { marcas: [[1700, '1700']], k: 1, t: 'el truco falla' }],
          ['Al año siguiente, 1701, sí empieza el siglo XVIII.', { marcas: [[1700, '1700'], [1701, '1701']], k: 2, t: '1701 → siglo XVIII' }],
        ], 'Un año que termina en 00 es el último de su siglo: 1700 es del XVII y 1701 abre el XVIII.'),
        xpHaz('fichas', 'Pon a cada año su siglo. ¡Cuidado con los que terminan en 00!', { slots: fila('1800', '1801', '2000'), fichas: ['XVIII', 'XIX', 'XX', 'XXI', 'XVII'], meta: ['XVIII', 'XIX', 'XX'], alto: 96, pista: 'Un año terminado en 00 es el último de su siglo.' }, '1800 cierra el XVIII, 1801 abre el XIX y 2000 cierra el XX.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen, el tiempo se pregunta con siglos, duraciones o el orden de los hechos.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La Independencia de la Nueva Granada ocurrió entre 1810 y 1819. Eso fue en el siglo:'], ['XVIII'], ['XIX'], ['XX'], ['XVII']] }, [
        ['Los años son 1810 y 1819: sus primeras cifras son 18.', { luz: [0] }],
        ['18 más uno es 19: siglo XIX. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
        ['La A usa las dos cifras sin sumar uno: ese es el error común.', { luz: [1], nota: { 1: '18 sin sumar' } }],
        ['La C se pasa un siglo hacia adelante y la D, dos hacia atrás.', { luz: [3, 4], nota: { 3: 'muy tarde', 4: 'muy temprano' } }],
      ], 'Antes de elegir, haz la cuenta: dos primeras cifras más uno.'),
      xpHaz('hoja', 'La rebelión de los Comuneros fue en 1781. Eso fue en el siglo:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['XVII'], ['VIII'], ['XVIII'], ['XIX']], pista: 'Toma las dos primeras cifras de 1781 y súmales uno.' }, '17 más uno es 18: siglo XVIII.')],
    cierre: 'Década: diez años; siglo: cien. Siglo de un año: dos primeras cifras más uno (salvo los terminados en 00). Duración: una resta.',
  });

  // ---------------------------------------------------------------------------------------------- 2 · el mapa de Colombia
  // Sobre el mapa real (paso territorio, js/explora-territorio.js): la cámara se acerca, se encienden departamentos y vecinos.
  const REGS = {
    Caribe: ['CO-ATL', 'CO-BOL', 'CO-CES', 'CO-COR', 'CO-LAG', 'CO-MAG', 'CO-SUC'],
    Andina: ['CO-ANT', 'CO-BOY', 'CO-CAL', 'CO-CAU', 'CO-CUN', 'CO-DC', 'CO-HUI', 'CO-NAR', 'CO-NSA', 'CO-QUI', 'CO-RIS', 'CO-SAN', 'CO-TOL', 'CO-VAC'],
    Pacífica: ['CO-CHO'], Orinoquía: ['CO-ARA', 'CO-CAS', 'CO-MET', 'CO-VID'], Amazonía: ['CO-AMA', 'CO-CAQ', 'CO-GUA', 'CO-GUV', 'CO-PUT', 'CO-VAU'], Insular: ['CO-SAP'],
  }, REGK = { Caribe: 'k1', Andina: 'k2', Pacífica: 'k3', Orinoquía: 'k4', Amazonía: 'k5', Insular: 'k6' };
  const DEP = r => Object.fromEntries(REGS[r].map(id => [id, REGK[r]]));
  xpLec('icf-sc-bases-2', [
    ['Los puntos cardinales',
      terrHaz({ texto: 'La **rosa de los vientos** dice dónde queda cada punto cardinal. Casi siempre, el **norte** está arriba.',
        idea: 'Con el norte arriba: abajo el sur, a la derecha el oriente y a la izquierda el occidente.', base: 'colombia', capas: { rosa: true },
        momentos: [
          { dice: 'La rosa marca el norte con una N: arriba. Allí está Punta Gallinas, en La Guajira.', marcas: [{ lon: -71.67, lat: 12.46, t: 'norte', icono: 'estrella' }] },
          { dice: 'Abajo queda el sur: Leticia, junto al río Amazonas.', marcas: [{ en: 'Leticia', t: 'sur', icono: 'estrella' }] },
          { dice: 'A la derecha, el oriente o este; a la izquierda, el occidente u oeste, sobre el Pacífico.', marcas: [{ lon: -67.6, lat: 3.9, t: 'oriente', icono: 'estrella' }, { lon: -78.8, lat: 1.8, t: 'occidente', icono: 'estrella' }] },
          { dice: 'Entre dos puntos hay direcciones intermedias: arriba a la derecha es el nororiente.', enciende: ['CO-ARA'] },
        ] }),
      terrHaz({ texto: 'Toca el país vecino que queda al **oriente** de Colombia.', idea: 'El oriente queda a la derecha del mapa: allí está Venezuela.',
        base: 'mundo', caja: 'suramerica', enciende: ['COL'], meta: ['VEN'], pide: 'El oriente es la derecha del mapa, con el norte arriba.',
        notas: { PAN: 'Panamá queda arriba y a la izquierda: al noroccidente.', BRA: 'Brasil queda abajo y a la derecha: al suroriente.', ECU: 'Ecuador queda al suroccidente.', PER: 'Perú queda al sur.' } })],
    ['Colombia en el mapa',
      terrHaz({ texto: 'En el mapa de Suramérica se ve qué mares y qué países tiene Colombia alrededor.', idea: 'Colombia: Caribe al norte, Pacífico al occidente y cinco vecinos alrededor.',
        base: 'mundo', caja: 'suramerica',
        momentos: [
          { dice: 'Este es Colombia, en la esquina del noroccidente de Suramérica.', enciende: ['COL'] },
          { dice: 'Al norte, el mar Caribe; al occidente, el océano Pacífico: tiene costas en los dos.', caja: ['COL', 'PAN', 'VEN', 'ECU'] },
          { dice: 'Por tierra: al oriente, Venezuela; al suroriente, Brasil.', pinta: { VEN: 'k2', BRA: 'k2' }, nombres: ['VEN', 'BRA'] },
          { dice: 'Al sur, Perú; al suroccidente, Ecuador; al noroccidente, Panamá.', pinta: { PER: 'k3', ECU: 'k3', PAN: 'k3' }, nombres: ['PER', 'ECU', 'PAN'] },
        ] }),
      xpHaz('fichas', 'Pon a cada vecino donde queda.', { slots: fila('al oriente', 'al sur', 'al noroccidente'), fichas: ['Venezuela', 'Perú', 'Panamá', 'Chile', 'Bolivia'], meta: ['Venezuela', 'Perú', 'Panamá'], alto: 96, pista: 'Mira el mapa con la rosa: el oriente queda a la derecha.' }, 'Venezuela al oriente, Perú al sur y Panamá al noroccidente.')],
    ['Regiones y departamentos',
      terrHaz({ texto: 'Por su naturaleza, Colombia tiene **seis regiones**. Por su organización, **departamentos** y un Distrito Capital.',
        idea: 'Seis regiones naturales y 32 departamentos con el Distrito Capital, Bogotá.', base: 'colombia',
        momentos: [
          { dice: 'Al norte, la región Caribe, con sus llanuras y playas.', pinta: DEP('Caribe') },
          { dice: 'Por el centro, la Andina: las tres cordilleras, donde vive la mayoría de la gente.', pinta: DEP('Andina') },
          { dice: 'Junto al Pacífico, la región Pacífica: el Chocó, una de las zonas más lluviosas del mundo.', pinta: DEP('Pacífica') },
          { dice: 'Al oriente, las llanuras de la Orinoquía; al sur, la selva de la Amazonía.', pinta: { ...DEP('Orinoquía'), ...DEP('Amazonía') } },
          { dice: 'Las islas de San Andrés y Providencia forman la región Insular.', pinta: DEP('Insular'), nombres: ['CO-SAP'] },
          { dice: 'Cada pedazo con su borde es un departamento: son 32, más Bogotá, el Distrito Capital.', apaga: true, capas: { capitales: true }, enciende: ['CO-DC'] },
        ] }),
      terrHaz({ texto: 'Toca los **tres** departamentos de la Amazonía que tienen frontera con **Brasil**.', idea: 'Guainía, Vaupés y Amazonas limitan con Brasil.',
        base: 'colombia', caja: 'Amazonía', pinta: DEP('Amazonía'), meta: ['CO-GUA', 'CO-VAU', 'CO-AMA'], pide: 'Brasil queda al suroriente: busca los departamentos del borde derecho de abajo.',
        notas: { 'CO-CAQ': 'Caquetá es de la Amazonía, pero no llega a la frontera.', 'CO-PUT': 'Putumayo limita con Ecuador y Perú, no con Brasil.', 'CO-GUV': 'Guaviare queda en el interior: no toca ninguna frontera.', 'CO-VID': 'Vichada es de la Orinoquía y limita con Venezuela.' } })],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un mapa, **1 cm = 100 km**. Bogotá y Medellín están a **2.4 cm**. Pon la distancia real.', { slots: fila('distancia real'), fichas: ['240 km', '24 km', '102.4 km', '2.4 km'], meta: ['240 km'], alto: 96, pista: 'La escala se multiplica: centímetros por lo que vale cada uno.' }, '$2.4 \\cdot 100 = 240$ km, en línea recta.')],
  ], 'Norte arriba; Caribe al norte, Pacífico al occidente y cinco vecinos; seis regiones; la escala se multiplica.');

  xpAmplia('icf-sc-bases-2', {
    conecta: 'icf-sc-bases-1',
    desde: [
      ['Desde cero: qué es un mapa',
        terrHaz({ texto: 'Un **mapa** es un dibujo de un territorio visto desde arriba y hecho más pequeño. Trae ayudas para leerlo.',
          idea: 'Un mapa trae título, orientación, convenciones y escala.', base: 'colombia', capas: { rosa: false, escala: false, rios: false },
          momentos: [
            { dice: 'La línea de tiempo ordenaba hechos. El mapa ordena lugares: esto es Colombia vista desde arriba.' },
            { dice: 'El título dice qué muestra: este es un mapa de los departamentos de Colombia.', capas: { rotulos: true } },
            { dice: 'La rosa de los vientos dice dónde está el norte.', capas: { rosa: true } },
            { dice: 'Las convenciones explican los símbolos: aquí, cada punto es una capital y la línea azul, un río.', capas: { capitales: true, rios: true } },
            { dice: 'La escala dice cuánto mide de verdad cada pedazo del mapa.', capas: { escala: true } },
          ] }),
        xpHaz('fichas', 'Pon cada ayuda del mapa en lo que hace.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'dice qué muestra', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'señala el norte', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'explica símbolos', ex: -166, ey: 5 }], fichas: ['el título', 'la rosa de los vientos', 'las convenciones', 'la escala'], meta: ['el título', 'la rosa de los vientos', 'las convenciones'], alto: 168, pista: 'Una de las cuatro ayudas sobra: piensa qué hace cada una.' }, 'Título, rosa de los vientos y convenciones; la escala mide distancias.')],
    ],
    despues: [
      ['Más difícil: dónde queda una cosa respecto a otra',
        terrHaz({ texto: 'Las direcciones se dicen **respecto a un lugar**: Leticia está al suroriente de Bogotá, pero al oriente de Ecuador.',
          idea: 'Para decir dónde queda algo, primero fija desde dónde miras y luego combina norte o sur con oriente u occidente.', base: 'colombia', capas: { rosa: true },
          momentos: [
            { dice: 'Pon el dedo en Bogotá, la capital.', marcas: [{ en: 'Bogotá', t: 'Bogotá', icono: 'ciudad' }] },
            { dice: 'Leticia está abajo y a la derecha de Bogotá.', marcas: [{ en: 'Leticia', t: 'Leticia', icono: 'ciudad' }], ruta: { por: ['Bogotá', 'Leticia'], k: 2 } },
            { dice: 'Abajo es sur y a la derecha es oriente: Leticia queda al suroriente de Bogotá.', enciende: ['CO-AMA'] },
            { dice: 'Barranquilla, en cambio, está arriba: al norte de Bogotá.', marcas: [{ en: 'Barranquilla', t: 'Barranquilla', icono: 'puerto' }], ruta: { por: ['Bogotá', 'Barranquilla'], k: 1 } },
          ] }),
        xpHaz('fichas', 'Mirando desde Bogotá, pon dónde queda cada ciudad.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'Barranquilla', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'Leticia', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'Cali', ex: -166, ey: 5 }], fichas: ['al norte', 'al suroriente', 'al suroccidente', 'al nororiente'], meta: ['al norte', 'al suroriente', 'al suroccidente'], alto: 168, pista: 'Mira el mapa: arriba es norte, abajo sur, derecha oriente e izquierda occidente.' }, 'Barranquilla al norte, Leticia al suroriente y Cali al suroccidente de Bogotá.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta por direcciones, regiones o distancias con la escala.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En un mapa, 1 cm equivale a 20 km. Dos pueblos están separados por 6 cm. La distancia real es de:'], ['26 km'], ['120 km'], ['3.3 km'], ['600 km']] }, [
        ['La escala se multiplica: 6 centímetros por 20 kilómetros.', { luz: [0] }],
        ['La A suma 6 más 20: ese es el error más común.', { luz: [1], nota: { 1: 'sumó' } }],
        ['La C divide 20 entre 6 y la D usa 100 en vez de 20.', { luz: [3, 4], nota: { 3: 'dividió', 4: 'otra escala' } }],
        ['6 por 20 son 120 km. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Con la escala se multiplica: centímetros del mapa por lo que vale cada uno.'),
      xpHaz('hoja', 'Pasto queda cerca de la frontera con Ecuador. Mirando desde Bogotá, Pasto queda al:', { modo: 'toca', letras: ABCD, meta: [1], paras: [['norte'], ['suroccidente'], ['oriente'], ['nororiente']], pista: 'Ecuador está abajo y a la izquierda de Bogotá en el mapa.' }, 'Pasto queda abajo y a la izquierda de Bogotá: al suroccidente.')],
    cierre: 'Un mapa se lee con título, orientación, convenciones y escala. Colombia: dos mares, cinco vecinos, seis regiones y 32 departamentos.',
  });

  // ---------------------------------------------------------------------------------------- 3 · norma, autoridad y Estado
  xpLec('icf-sc-bases-3', [
    ['Tres clases de normas',
      xpMira('hoja', 'No todas las normas son iguales: cambia **quién** las exige y **qué pasa** si se rompen.', { paras: [['Ser sincero con los amigos.'], ['Saludar a los vecinos.'], ['Respetar el semáforo en rojo.']] }, [
        ['La primera depende de la conciencia: es una norma moral.', { luz: [0], nota: { 0: 'moral' } }],
        ['La segunda es una costumbre: quien no saluda recibe una mala mirada. Es social.', { luz: [1], nota: { 1: 'social' } }],
        ['La tercera es una ley: si no se cumple, el Estado pone una multa. Es jurídica.', { luz: [2], nota: { 2: 'jurídica' } }],
        ['La pregunta clave: ¿qué pasa si alguien la rompe?', {}],
      ], 'Moral: la conciencia. Social: la mirada del grupo. Jurídica: una sanción del Estado.'),
      xpHaz('hoja', 'Pon al margen qué clase de norma es cada una.', { modo: 'margen', rotulos: ['jurídica', 'moral', 'social'], meta: [1, 2, 0], paras: [['Decir la verdad aunque nadie se entere.'], ['Dar las gracias cuando te ayudan.'], ['Llevar el SOAT vigente del carro.']], pista: 'Esa no es la clase de esa norma. Pregúntate qué pasa si alguien no la cumple.' }, 'Decir la verdad sin testigos es moral, dar las gracias es social y llevar el SOAT es jurídica.')],
    ['La autoridad legítima',
      xpMira('dibujo', 'Una **autoridad** tiene el poder reconocido de decidir. Es **legítima** si llega por un camino aceptado y respeta las reglas.', { dib: cancha, v: CV({ cancha: 1 }), alto: 204 }, [
        ['En la cancha, alguien tiene que organizar los turnos.', { cancha: 1, gente: 1, r: '¿quién decide?' }],
        ['El que grita más fuerte no es una autoridad: solo impone.', { cancha: 1, gente: 1, grito: 'yo mando', r: 'imponer no es autoridad' }],
        ['La presidenta de la junta fue elegida por los vecinos.', { cancha: 1, gente: 1, lider: 'elegida', r: 'llegó por elección' }],
        ['Y hace cumplir las reglas que se acordaron, sin pasarse de ellas.', { cancha: 1, gente: 1, lider: 'elegida', cartel: 1, r: 'actúa dentro de las reglas' }],
      ], 'Autoridad legítima: llega por un camino aceptado, como una elección, y actúa dentro de las reglas.'),
      xpHaz('hoja', 'Pon al margen si cada autoridad es legítima o no.', { modo: 'margen', rotulos: ['no es legítima', 'es legítima'], meta: [1, 0], paras: [['Una rectora nombrada según la ley aplica el manual de convivencia.'], ['Un vecino cobra por usar el parque porque es el más fuerte.']], pista: 'Revisa cómo llegó cada uno y si actúa dentro de las reglas.' }, 'La rectora fue nombrada según la ley y aplica las reglas; el vecino solo impone por la fuerza.')],
    ['El Estado',
      xpMira('dibujo', 'Por encima de la junta está el **Estado**: un territorio, una población y un poder político organizado.', { dib: cancha, v: CV({}), alto: 204 }, [
        ['El Estado tiene un territorio: la tierra, los ríos y los mares del país.', { cancha: 1, r: 'territorio' }],
        ['Tiene una población: las personas que viven allí.', { cancha: 1, gente: 1, r: 'población' }],
        ['Y un poder político organizado, que en Colombia sigue la Constitución.', { cancha: 1, gente: 1, plaza: 1, r: 'poder político' }],
        ['Cuando un conflicto supera al barrio, se acude a una autoridad del Estado.', { cancha: 1, gente: 1, plaza: 1, lider: 'junta', r: 'se acude al Estado' }],
      ], 'Estado: territorio, población y poder político organizado según la Constitución.'),
      xpHaz('fichas', 'Pon cada cosa en el elemento del Estado al que pertenece.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'territorio', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'población', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'poder político', ex: -166, ey: 5 }], fichas: ['ríos y montañas', 'los habitantes', 'las autoridades', 'el himno', 'los equipos de fútbol'], meta: ['ríos y montañas', 'los habitantes', 'las autoridades'], alto: 168, pista: 'Piensa en la tierra, en la gente y en quien toma las decisiones.' }, 'Los ríos y montañas son territorio; los habitantes, población; el gobierno, poder político.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un vecino dañó el andén y no quiere arreglarlo. La junta no puede multarlo. Subraya a quién puede **acudir** para que cumpla.', { modo: 'toca', meta: [2], paras: [['El vecino más fuerte de la cuadra'], ['Los jugadores de la cancha'], ['La inspección de policía'], ['El dueño de la tienda']], pista: 'Solo una de estas es una autoridad que puede hacer cumplir una norma.' }, 'La inspección de policía es una autoridad del Estado: puede hacer cumplir la norma.')],
  ], 'Hay normas morales, sociales y jurídicas; la autoridad es legítima si llega bien y respeta las reglas; el Estado reúne territorio, población y poder.');

  xpAmplia('icf-sc-bases-3', {
    conecta: 'icf-sc-bases-2',
    desde: [
      ['Desde cero: para qué sirven las reglas',
        xpMira('dibujo', 'Una **norma** es una regla que dice cómo comportarse. Sirve para que muchos puedan compartir algo sin pelear.', { dib: cancha, v: CV({}), alto: 204 }, [
          ['El mapa mostraba el territorio. Ahora miramos a la gente que vive en él.', { cancha: 1, r: 'una cancha, muchos jugadores' }],
          ['Sin reglas, todos quieren la cancha a la vez y hay peleas.', { cancha: 1, gente: 1, grito: '¡es mía!', r: 'sin reglas' }],
          ['Los vecinos se reúnen y acuerdan turnos, basura y horario.', { cancha: 1, gente: 1, r: 'acuerdo' }],
          ['Escriben las reglas en un cartel: ahora todos las conocen.', { cancha: 1, gente: 1, cartel: 1, r: 'reglas claras' }],
        ], 'Una norma dice cómo comportarse y permite compartir sin pelear.'),
        xpHaz('fichas', 'Pon cada regla del cartel en el problema que resuelve.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'cancha acaparada', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'queda basura', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'ruido de noche', ex: -166, ey: 5 }], fichas: ['turnos de una hora', 'recoger la basura', 'cerrar a las diez', 'usar uniforme'], meta: ['turnos de una hora', 'recoger la basura', 'cerrar a las diez'], alto: 168, pista: 'Cada regla responde a una queja. El uniforme no responde a ninguna.' }, 'Turnos contra el acaparamiento, basura contra el desorden y horario contra el ruido.')],
    ],
    despues: [
      ['Más difícil: cuando una autoridad se pasa',
        xpMira('hoja', 'Una autoridad legítima puede **dejar de actuar bien** si hace algo que las reglas no le permiten.', { paras: [['El rector organiza los horarios del colegio.'], ['El rector cobra una multa que ninguna norma permite.']] }, [
          ['El rector es una autoridad: fue nombrado según la ley.', {}],
          ['Organizar horarios está dentro de lo que le permiten las reglas.', { luz: [0], nota: { 0: 'puede' } }],
          ['Cobrar una multa que ninguna norma permite es pasarse de sus reglas.', { luz: [1], nota: { 1: 'se pasa' } }],
          ['La legitimidad no es un cheque en blanco: hay que respetar los límites.', {}],
        ], 'Ser autoridad no permite todo: cada una actúa dentro de lo que las reglas le permiten.'),
        xpHaz('hoja', 'Pon al margen si cada autoridad actúa dentro de sus reglas o se pasa.', { modo: 'margen', rotulos: ['se pasa de sus reglas', 'actúa dentro de sus reglas'], meta: [1, 0], paras: [['La presidenta de la junta convoca una reunión.'], ['La presidenta vende la cancha sin consultar a nadie.']], pista: 'Pregúntate si alguna regla le permite hacer eso.' }, 'Convocar reuniones es su tarea; vender la cancha sin consultar es pasarse.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué hace legítima una autoridad o qué clase de norma es una regla.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En un conjunto de casas, la administradora, elegida por la asamblea, fijó un horario para la piscina. Su autoridad es legítima porque:'], ['es la vecina más antigua'], ['fue elegida y actúa según las reglas del conjunto'], ['tiene la llave de la piscina'], ['los vecinos le temen']] }, [
        ['Busca cómo llegó al cargo y si actúa dentro de las reglas.', { luz: [0] }],
        ['La A y la C hablan de antigüedad o de una llave: eso no da autoridad.', { luz: [1, 3], nota: { 1: 'antigüedad', 3: 'una llave' } }],
        ['La D habla de miedo: eso es imponer, no autoridad legítima.', { luz: [4], nota: { 4: 'miedo' } }],
        ['Fue elegida y fija un horario como le permiten las reglas: la B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'La autoridad legítima viene de un camino aceptado y de actuar dentro de las reglas, no de la fuerza ni del miedo.'),
      xpHaz('hoja', 'Una norma que obliga a todos y que el Estado hace cumplir con una multa es una norma:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['moral'], ['social'], ['jurídica'], ['de cortesía']], pista: '¿Quién la hace cumplir y con qué?' }, 'La hace cumplir el Estado con una sanción: es jurídica.')],
    cierre: 'Normas morales, sociales y jurídicas; autoridad legítima por elección y dentro de las reglas; el Estado: territorio, población y poder.',
  });
}
