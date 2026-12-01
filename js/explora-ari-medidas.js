// Aritmética · mundo «Magnitudes y Medidas» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde cero y
// con los ejercicios intercalados (`practica`). Ejemplos propios, que no salen en los ejercicios ni en el gimnasio.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));

  // Dos columnas: lo que sale mal y cómo es. v { m1, b1, f1, … }
  const errores = (v, K) => {
    let h = K.t(89, 20, 'así no', 's tf') + K.t(251, 20, 'así sí', 's to');
    for (let i = 1; i <= 3; i++) {
      const y = 12 + i * 48;
      h += K.f(v[`f${i}`], K.r(12, y - 21, 154, 34, 'ff', 8) + K.t(89, y + 1, v[`m${i}`], 's') + K.r(174, y - 21, 154, 34, 'fo', 8) + K.t(251, y + 1, v[`b${i}`], 's'));
    }
    return h;
  };

  // ============================================================================================== 1 · longitud, masa y capacidad
  // Una mesa medida a cuartas: v.k cuartas puestas de las v.c que caben.
  const cuartas = (v, K) => {
    const c = Math.max(1, R(v.c)), w = 280 / c;
    let h = K.r(30, 100, 280, 12, 'fg', 3) + K.l(46, 112, 46, 142, 'gr') + K.l(294, 112, 294, 142, 'gr');
    for (let i = 0; i < c; i++) {
      const f = clip(v.k - i);
      h += K.f(f, K.arc(30 + (i + 0.5) * w, 98, w / 2, 0, 180, 'la gr') + K.t(30 + (i + 0.5) * w, 94, i + 1, 's'));
    }
    return h + K.t(170, 26, v.a, 'ta') + K.t(170, 168, v.b, 'b');
  };
  // Una regla de 12 cm y un objeto que va de v.a a v.b.
  const RX = cm => 26 + cm * 24;
  const regla = (v, K) => {
    let h = K.r(RX(v.a), 46, RX(v.b) - RX(v.a), 18, 'fa', 5) + K.l(RX(v.a), 64, RX(v.a), 92, 'lm d') + K.l(RX(v.b), 64, RX(v.b), 92, 'lm d');
    h += K.r(16, 92, 308, 40, 'fc', 4);
    for (let i = 0; i <= 24; i++) h += K.l(RX(i / 2), 92, RX(i / 2), i % 2 ? 100 : 108, i % 2 ? 'ls' : 'lm');
    for (let i = 0; i <= 12; i++) h += K.t(RX(i), 125, i, 's');
    return h + K.f(v.m, K.l(RX(v.a), 78, RX(v.b), 78, 'lo gr')) + K.t(170, 24, v.t, 'ta') + K.t(170, 164, v.r, 'b');
  };
  // Las tres cosas que se miden. v { a, b, c: cuánto se ve cada una, t }
  const tres = (v, K) => {
    const col = (x, f, tono, nombre, unidad, ej, icono) => K.f(f, K.r(x - 52, 40, 104, 118, tono, 10) + icono + K.t(x, 104, nombre, '') + K.t(x, 126, unidad, 'ta') + K.t(x, 147, ej, 's tm'));
    let h = col(60, v.a, 'fc', 'longitud', 'metro (m)', 'cuán largo', K.r(30, 62, 60, 16, 'fa', 3) + [40, 50, 60, 70, 80].map(x => K.l(x, 62, x, 70, 'lm')).join(''));
    h += col(170, v.b, 'fc', 'masa', 'gramo (g)', 'cuánta materia', K.p([[150, 84], [190, 84], [182, 58], [158, 58]], 'fg') + K.c(170, 54, 6, 'fn'));
    h += col(280, v.c, 'fc', 'capacidad', 'litro (L)', 'cuánto cabe', K.r(266, 58, 28, 30, 'fa', 6) + K.r(274, 48, 12, 10, 'fa', 2));
    return h + K.t(170, 22, v.t, 'ta') + K.t(170, 182, v.r, 'b');
  };
  // La escalera de unidades. v.n peldaños a la vista, v.k el iluminado, v.p dónde va la ficha (−1: no se ve).
  const UN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  const escalera = (v, K) => {
    let h = '';
    for (let i = 0; i < 7; i++) {
      const x = 6 + i * 47, y = 44 + i * 15;
      h += K.f(clip(v.n - i), K.r(x, y, 46, 28, i === R(v.k) ? 'fo' : 'fa', 5) + K.t(x + 23, y + 19, UN[i], 's'));
    }
    if (v.p >= -0.5) h += K.c(29 + v.p * 47, 34 + v.p * 15, 7, 'fF');
    return h + K.t(334, 20, v.t, 's ta', 'end') + K.t(170, 184, v.r, 'b');
  };
  // Un total partido en porciones iguales.
  const porciones = (v, K) => {
    const n = Math.max(1, R(v.n));
    let h = K.r(20, 60, 300, 42, 'fa', 6);
    for (let i = 1; i < n; i++) h += K.l(20 + i * 300 / n, 60, 20 + i * 300 / n, 102, 'gr');
    if (n <= 7 && v.c) for (let i = 0; i < n; i++) h += K.t(20 + (i + 0.5) * 300 / n, 86, v.c, 's');
    return h + K.cota(20, 118, 320, 118, v.m) + K.t(170, 32, v.t, 'ta') + K.t(170, 168, v.r, 'b');
  };
  // Dos tiras: 1.5 m y 40 cm; al juntarlas (v.j) se ve el total en centímetros.
  const juntar = (v, K) => {
    const j = v.j, bx = 20 + 225 * j, by = 74 + (38 - 74) * j;
    let h = K.r(20, 38, 225, 22, 'fa', 4) + K.t(132, 54, v.a, 's');
    h += K.r(bx, by, 60, 22, 'fg', 4) + K.t(bx + 30, by + 16, v.b, 's');
    h += K.f(v.c, K.cota(20, 116, 245, 116, '150 cm') + K.cota(245, 116, 305, 116, '40 cm'));
    return h + K.t(170, 22, v.t, 's ta') + K.t(170, 168, v.r, 'b');
  };
  // Práctica: una cinta métrica que se estira.
  const cinta = (v, K) => {
    const w = v.cm * 1.4;
    return K.t(170, 24, '1.3 m = ¿cuántos cm?', 'b ta') + K.r(30, 54, 280, 20, 'fn d', 3) + K.r(30, 54, w, 20, 'fg', 3) + K.l(170, 48, 170, 80, 'lm')
      + K.t(30, 96, '0', 's tm') + K.t(170, 96, '100 cm = 1 m', 's tm') + K.t(310, 96, '200', 's tm') + K.t(170, 120, `${R(v.cm)} cm`, 'b');
  };

  xpLec('ari-medidas-1', [
    ['Desde cero: medir es comparar',
      xpMira('dibujo', 'Empecemos desde cero. **Medir** es comparar algo con una pieza que ya conocemos y contar cuántas veces cabe.', { dib: cuartas, v: { c: 7, k: 0, a: '', b: '' }, alto: 180 }, [
        ['Quieres saber qué tan larga es una mesa y no tienes regla. Usas la mano abierta.', { a: 'la mesa y tu mano' }],
        ['Pones una cuarta, otra y otra, sin dejar huecos ni montarlas.', { k: 3, b: '1, 2, 3…' }],
        ['Al llegar a la punta contaste siete: la mesa mide 7 cuartas.', { k: 7, b: '7 cuartas' }],
        ['Un niño tiene la mano más pequeña: en la misma mesa le caben diez cuartas.', { c: 10, k: 10, a: 'con una mano más pequeña', b: '10 cuartas' }],
        ['La mesa no cambió, cambió la pieza. Esa pieza se llama unidad.', { a: 'la pieza que se repite: unidad', b: 'número + unidad' }],
        ['Para entendernos todos usamos unidades iguales en todas partes, como el metro.', { c: 7, k: 7, a: 'todos con la misma unidad', b: 'metro, gramo, litro' }],
      ], 'Una medida es un número acompañado de su unidad. El número solo no dice nada.'),
      xpHaz('casillas', 'Cada cuarta de Julián mide 20 cm. ¿Cuántos centímetros tiene cada mueble?',
        { filas: [{ tex: '$\\text{repisa: 8 cuartas}$', r: '160 cm' }, { tex: '$\\text{cama: 10 cuartas}$', r: '200 cm' }], fichas: ['28 cm', '160 cm', '30 cm', '200 cm'], pista: 'La cuarta se repite: multiplica su largo por el número de veces.' },
        '8 veces 20 cm son 160 cm; 10 veces son 200 cm.')],
    ['La regla y el metro',
      xpMira('dibujo', 'El **metro** (m) es la unidad de **longitud**. En una regla lo ves partido en **centímetros** (cm).', { dib: regla, v: { a: 0, b: 7, m: 0, t: '', r: '' }, alto: 180 }, [
        ['Un metro es más o menos la distancia del piso a la cintura de un adulto.', { t: 'un metro: 100 centímetros' }],
        ['Partido en 100 pedazos iguales, cada pedazo es un centímetro.', { r: '1 m = 100 cm' }],
        ['Para medir, pon el inicio del objeto en el cero y mira dónde termina.', { a: 0, b: 7, m: 1, t: 'empieza en 0, termina en 7', r: '7 cm' }],
        ['Si no empieza en el cero, la marca del final no es el largo.', { a: 3, b: 11, t: 'empieza en 3, termina en 11', r: '¿11 cm?' }],
        ['El largo es lo que hay entre las dos marcas: 11 menos 3.', { r: '11 − 3 = 8 cm' }],
        ['Cada centímetro tiene 10 rayitas más pequeñas: son milímetros (mm).', { a: 3, b: 11.5, t: 'media marca más: 5 mm', r: '1 cm = 10 mm' }],
      ], 'Largo = marca del final menos marca del inicio. 1 m = 100 cm y 1 cm = 10 mm.'),
      xpHaz('casillas', 'Un lápiz va de la marca 2 a la marca 14 de la regla. Un clavo mide 40 mm. ¿Cuántos centímetros mide cada uno?',
        { filas: [{ tex: '$\\text{lápiz}$', r: '12 cm' }, { tex: '$\\text{clavo}$', r: '4 cm' }], fichas: ['14 cm', '4 cm', '40 cm', '12 cm'], pista: 'Resta las marcas del lápiz. En el clavo, cada 10 mm hacen 1 cm.' },
        '$14 - 2 = 12$ cm y $40 \\div 10 = 4$ cm.')],
    ['Gramos y litros',
      xpMira('dibujo', 'No todo se mide en metros. Hay tres preguntas distintas y cada una tiene su **unidad**.', { dib: tres, v: { a: 0, b: 0, c: 0, t: '', r: '' }, alto: 192 }, [
        ['Cuán largo, alto o lejos: es la longitud y se mide en metros.', { a: 1, t: 'longitud' }],
        ['Cuánta materia tiene algo: es la masa y se mide en gramos. En la calle decimos peso.', { b: 1, t: 'masa' }],
        ['Un clip grande tiene cerca de 1 gramo. Mil gramos son 1 kilogramo (kg).', { r: '1 kg = 1 000 g' }],
        ['Cuánto líquido cabe en un recipiente: es la capacidad y se mide en litros.', { c: 1, t: 'capacidad', r: 'una botella grande: 1 L' }],
        ['Una cucharadita guarda unos 5 mililitros (mL). Mil mililitros son 1 litro.', { r: '1 L = 1 000 mL' }],
      ], 'Longitud en metros, masa en gramos, capacidad en litros. Primero di qué estás midiendo.'),
      xpHaz('casillas', 'Elige la unidad con la que se mide cada cosa.',
        { filas: [{ tex: '$\\text{masa de un gato: 4}$', r: 'kg' }, { tex: '$\\text{jugo de un vaso: 200}$', r: 'mL' }, { tex: '$\\text{largo de un bus: 12}$', r: 'm' }], fichas: ['km', 'kg', 'L', 'm', 'g', 'mL'], pista: 'Piensa qué se mide y si la cosa es grande o pequeña.' },
        'El gato en kilogramos, el vaso en mililitros y el bus en metros.')],
    ['Los prefijos',
      xpMira('dibujo', 'Delante de metro, gramo o litro se pone una palabrita, el **prefijo**, que agranda o achica la unidad.', { dib: escalera, v: { n: 0, k: 3, p: -1, t: '', r: '' }, alto: 196 }, [
        ['En medio está la unidad sola: el metro. Los demás nacen de ella.', { n: 4, k: 3, t: 'la unidad: m' }],
        ['Kilo significa mil: un kilómetro, km, son mil metros.', { k: 0, t: 'kilo = mil', r: '1 km = 1 000 m' }],
        ['Hecto significa cien y deca, diez: se usan menos.', { k: 1, t: 'hecto = 100, deca = 10', r: '1 hm = 100 m' }],
        ['Deci es la décima parte: un metro partido en diez pedazos iguales.', { n: 7, k: 4, t: 'deci = una de 10 partes', r: '1 dm = 0.1 m' }],
        ['Centi es la centésima parte: un metro partido en cien pedazos.', { k: 5, t: 'centi = una de 100 partes', r: '1 cm = 0.01 m' }],
        ['Mili es la milésima parte. Y sirve igual para gramos y litros: mg, mL.', { k: 6, t: 'mili = una de 1 000 partes', r: '1 000 mm = 1 m' }],
      ], 'Kilo, hecto y deca agrandan (1 000, 100, 10). Deci, centi y mili achican (10, 100, 1 000 partes).'),
      xpHaz('casillas', 'Lee el prefijo y di cuánto vale cada una.',
        { filas: [{ tex: '$1 \\text{ kilogramo}$', r: '1 000 g' }, { tex: '$1 \\text{ centilitro}$', r: '0.01 L' }, { tex: '$1 \\text{ hectómetro}$', r: '100 m' }], fichas: ['100 g', '1 000 g', '0.001 L', '0.01 L', '10 m', '100 m'], pista: 'Kilo es mil, hecto es cien y centi es la centésima parte.' },
        'Kilo: 1 000. Centi: una de 100 partes. Hecto: 100.')],
    ['La escalera de unidades',
      xpMira('dibujo', '¿Cómo se pasa de una unidad a otra? Imagina una **escalera**: cada escalón vale 10 veces el de abajo.', { dib: escalera, v: { n: 7, k: 3, p: 3, t: '', r: '' }, alto: 196 }, [
        ['Parte de 7 metros. En un metro caben diez decímetros.', { p: 3, k: 3, t: 'empezamos en m', r: '7 m' }],
        ['Bajas un escalón: son piezas más pequeñas, así que caben más. Por 10.', { p: 4, k: 4, t: 'un escalón abajo: × 10', r: '70 dm' }],
        ['Bajas otro escalón, a centímetros: otra vez por 10.', { p: 5, k: 5, t: 'dos escalones: × 100', r: '700 cm' }],
        ['De vuelta hacia arriba las piezas son grandes y caben menos: se divide.', { p: 3, k: 3, t: 'subir: ÷ 10 cada escalón', r: '700 cm ÷ 100 = 7 m' }],
        ['Con 5.2 metros pasa igual: dos escalones abajo es mover el punto dos lugares.', { p: 5, k: 5, t: '× 100', r: '5.2 m = 520 cm' }],
        ['Regla: cuenta escalones. Bajando multiplicas, subiendo divides.', { t: 'baja ×, sube ÷', r: 'un escalón, un 10' }],
      ], 'Bajar a una unidad pequeña multiplica por 10 en cada escalón; subir a una grande divide.'),
      xpHaz('dibujo', 'Del metro al centímetro hay dos escalones. Estira la cinta hasta los centímetros que tiene 1.3 m.',
        { dib: cinta, v: { cm: 0 }, alto: 182, manijas: [{ k: 'cm', min: 0, max: 200, paso: 10, et: 'centímetros' }], metas: { cm: 130 }, pista: 'Un metro son 100 cm: multiplica por 100.' },
        '$1.3 \\cdot 100 = 130$ cm.')],
    ['Cuántas porciones caben',
      xpMira('dibujo', 'Muchas preguntas son de **reparto**: cuántas porciones iguales salen de un total. Primero, la misma unidad.', { dib: porciones, v: { n: 1, c: '', m: '', t: '', r: '' }, alto: 180 }, [
        ['Tienes 1 kilogramo de maní y vas a hacer paquetes de 200 gramos.', { t: '1 kg en paquetes de 200 g', m: '1 kg' }],
        ['Un total en kilos y paquetes en gramos no se pueden repartir todavía.', { r: 'dos unidades distintas' }],
        ['Cambia el total a gramos: 1 kilogramo son 1 000 gramos.', { m: '1 000 g', r: '1 kg = 1 000 g' }],
        ['Ahora ve poniendo paquetes de 200 gramos hasta llenar la barra.', { n: 5, c: '200 g', r: '5 paquetes' }],
        ['Cuántas veces cabe se calcula dividiendo: 1 000 entre 200 da 5.', { r: '1 000 ÷ 200 = 5' }],
      ], 'Para saber cuántas veces cabe una porción: iguala las unidades y divide el total entre la porción.'),
      xpHaz('casillas', 'Convierte primero y después responde.',
        { filas: [{ tex: '$3600 \\text{ mL en litros}$', r: '3.6' }, { tex: '$\\text{porciones de 200 g en 1.4 kg}$', r: '7' }], fichas: ['36', '3.6', '70', '7'], pista: 'Mil mililitros son un litro. Y 1.4 kg se escribe en gramos antes de dividir.' },
        '$3\\,600 \\div 1\\,000 = 3.6$ L; $1\\,400 \\div 200 = 7$.')],
    ['Antes de sumar, la misma unidad',
      xpMira('dibujo', 'Para **sumar** o **comparar** medidas, todas deben estar en la **misma unidad**.', { dib: juntar, v: { j: 0, c: 0, a: '1.5 m', b: '40 cm', t: '', r: '' }, alto: 180 }, [
        ['Una tira mide 1.5 metros y otra 40 centímetros. Queremos pegarlas.', { t: 'dos tiras, dos unidades' }],
        ['Sumar 1.5 más 40 daría 41.5, y eso no es ni metros ni centímetros.', { r: '1.5 + 40 no sirve' }],
        ['Pasamos todo a centímetros: 1.5 por 100 son 150 centímetros.', { a: '150 cm', r: '1.5 m = 150 cm' }],
        ['Ahora sí se pegan: 150 más 40 son 190 centímetros.', { j: 1, c: 1, r: '150 + 40 = 190 cm' }],
        ['Comparar es igual: 1.5 metros es más largo que 140 centímetros, porque son 150.', { r: '150 cm > 140 cm', t: '> quiere decir «es mayor que»' }],
      ], 'Primero convierte, después suma, resta o compara. La unidad acompaña al resultado.'),
      xpHaz('casillas', 'Pasa todo a la unidad pequeña y calcula.',
        { filas: [{ tex: '$2 \\text{ m} + 35 \\text{ cm}$', r: '235 cm' }, { tex: '$1 \\text{ kg} - 300 \\text{ g}$', r: '700 g' }], fichas: ['37 cm', '235 cm', '299 g', '700 g'], pista: 'Escribe los metros en centímetros y el kilo en gramos.' },
        '$200 + 35 = 235$ cm y $1\\,000 - 300 = 700$ g.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Mira los **tres errores** más comunes con medidas, para reconocerlos a tiempo.', { dib: errores, alto: 180, v: { m1: '3 m + 20 cm = 23', b1: '300 + 20 = 320 cm', f1: 0, m2: '6 m = 0.06 cm', b2: '6 m = 600 cm', f2: 0, m3: '1 mm = 1 cm', b3: '10 mm = 1 cm', f3: 0 } }, [
        ['Primer error: sumar números que están en unidades distintas.', { f1: 1 }],
        ['Tres metros son 300 centímetros; recién ahí se les suman los 20.', {}],
        ['Segundo error: dividir cuando se baja a una unidad más pequeña.', { f2: 1 }],
        ['En 6 metros caben muchos centímetros: 600. El número debe crecer.', {}],
        ['Tercer error: confundir mili con centi. El milímetro es diez veces menor.', { f3: 1 }],
        ['Revisa siempre: unidad más pequeña, número más grande.', {}],
      ], 'Misma unidad antes de sumar; unidad pequeña, número grande; mili no es lo mismo que centi.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$4 \\text{ m} + 5 \\text{ cm}$', r: '405 cm' }, { tex: '$6 \\text{ mL en litros}$', r: '0.006 L' }], fichas: ['9 cm', '405 cm', '0.06 L', '0.006 L'], pista: 'Cuatro metros son muchos centímetros. Un litro tiene mil mililitros.' },
        '$400 + 5 = 405$ cm y $6 \\div 1\\,000 = 0.006$ L.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una fiesta hay 6 L de limonada y vasos de 200 mL. ¿Cuántos mL hay y cuántos vasos se llenan?',
        { filas: [{ tex: '$\\text{mililitros}$', r: '6 000' }, { tex: '$\\text{vasos}$', r: '30' }], fichas: ['600', '6 000', '3', '30'], pista: 'Pon la limonada en mililitros y mira cuántas veces cabe un vaso.' },
        '$6$ L $= 6\\,000$ mL y $6\\,000 \\div 200 = 30$ vasos.')],
  ], 'Medir es comparar con una unidad; los prefijos y la escalera te dejan pasar de una a otra.');
  EXPLORA['ari-medidas-1'].practica = {
    'La regla y el metro': ['regla-mide'], 'Gramos y litros': ['md-que-unidad'], 'Los prefijos': ['convierte-unidades'], 'La escalera de unidades': ['md-tabla-punto'],
    'Cuántas porciones caben': ['md-balanza-bolsas'], 'Antes de sumar, la misma unidad': ['md-jarra-mezcla', 'md-pasa-de'], 'Ahora sí, un problema': ['md-lanza-cinta'],
  };

  // ============================================================================================================ 2 · área y volumen
  // Un piso de 5 × 3 baldosas: v.n puestas, v.b ilumina el borde.
  const baldosas = (v, K) => {
    let h = K.r(85, 40, 170, 102, 'fn d', 2);
    for (let i = 0; i < 15; i++) h += K.f(clip(v.n - i), K.r(86 + (i % 5) * 34, 41 + Math.floor(i / 5) * 34, 32, 32, 'fa', 3) + K.t(102 + (i % 5) * 34, 62 + Math.floor(i / 5) * 34, i + 1, 's'));
    h += K.f(v.b, K.r(85, 40, 170, 102, 'fn', 2) + K.pl([[85, 40], [255, 40], [255, 142], [85, 142], [85, 40]], 'lg gr') + K.t(170, 158, '5', 's tg') + K.t(268, 96, '3', 's tg'));
    return h + K.t(170, 24, v.t, 'ta') + K.t(170, 184, v.r, 'b');
  };
  // Dos corrales con el mismo borde: 7 × 1 y 4 × 4.
  const dos = (v, K) => {
    let h = '';
    for (let i = 0; i < 7; i++) h += K.f(v.a, K.r(18 + i * 20, 82, 20, 20, 'fa', 2));
    for (let i = 0; i < 16; i++) h += K.f(v.b, K.r(214 + (i % 4) * 22, 50 + Math.floor(i / 4) * 22, 22, 22, 'fg', 2));
    return h + K.f(v.a, K.t(88, 160, v.x, '')) + K.f(v.b, K.t(258, 160, v.y, '')) + K.t(170, 24, v.t, 'ta') + K.t(170, 188, v.r, 'b');
  };
  // Un cuadrado partido en 10 × 10: v.g rayas a la vista, v.n cuadritos pintados.
  const cien = (v, K) => {
    let h = K.r(95, 32, 150, 150, 'fc', 2);
    for (let r = 0; r < 10; r++) { const n = Math.max(0, Math.min(10, R(v.n) - r * 10)); if (n) h += K.r(95, 32 + r * 15, n * 15, 15, 'fa', 1); }
    for (let i = 1; i < 10; i++) h += K.f(v.g, K.l(95 + i * 15, 32, 95 + i * 15, 182, 'ls') + K.l(95, 32 + i * 15, 245, 32 + i * 15, 'ls'));
    return h + K.t(170, 22, v.l, 's ta') + K.t(86, 112, v.l, 's ta', 'end') + K.t(334, 60, v.a, 's tg', 'end') + K.t(170, 204, v.r, 'b');
  };
  // Una hectárea (100 m × 100 m) al lado de una cancha de fútbol (105 m × 68 m).
  const hectarea = (v, K) => {
    let h = K.f(v.a, K.r(20, 40, 120, 120, 'fa', 3) + K.t(80, 105, v.x, 'b') + K.cota(20, 170, 140, 170, '100 m'));
    h += K.f(v.b, K.r(190, 60, 126, 81.6, 'fo', 3) + K.l(253, 60, 253, 141.6, 'lm') + K.c(253, 101, 13, 'fn') + K.cota(190, 150, 316, 150, '105 m') + K.t(253, 52, 'cancha: 68 m de ancho', 's tm'));
    return h + K.t(170, 22, v.t, 'ta') + K.t(170, 208, v.r, 'b');
  };
  // Cajas de cubitos: v.c capas de a × b.
  // Con v.g se ve el cubo de 1 dm de arista: 10 × 10 cubitos por capa.
  const capas = (v, K) => {
    const c = Math.max(0, R(v.c));
    return (v.g > 0.5 ? K.caja([170, 178], 7.5, 10, 10, c, 'fa', true) : K.caja([162, 166], 22, 4, 3, Math.min(3, c), 'fa', true)) + K.t(170, 20, v.t, 'ta') + K.t(170, 202, v.r, 'b');
  };
  // Tres cubos (no a escala): centímetro, decímetro y metro cúbicos.
  const litro = (v, K) => {
    const cubo = (x, u, f, tono, a, b) => K.f(f, K.caja([x, 122], u, 1, 1, 1, tono, false) + K.t(x, 144, a, 's') + K.t(x, 164, b, 'ta'));
    return cubo(56, 12, v.a, 'fg', '1 cm³', v.x) + cubo(165, 26, v.b, 'fa', '1 dm³', v.y) + cubo(280, 42, v.c, 'fo', '1 m³', v.z) + K.t(170, 22, v.t, 'ta') + K.t(170, 188, 'dibujos sin escala', 's tm');
  };
  // Un tanque de 3 dm × 2 dm que se llena por capas.
  const tanque = (v, K) => {
    const o = [160, 172], I = (x, y, z) => K.iso(o, 24, x, y, z), h0 = Math.max(0, v.h);
    let h = h0 > 0.05 ? K.caja(o, 24, 3, 2, h0, 'fa', false) : '';
    for (const [x, y] of [[0, 0], [3, 0], [0, 2], [3, 2]]) { const a = I(x, y, 0), b = I(x, y, 4); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    h += K.pl([I(0, 0, 4), I(3, 0, 4), I(3, 2, 4), I(0, 2, 4), I(0, 0, 4)], 'lm') + K.t(226, 174, '3 dm', 's ta') + K.t(100, 180, '2 dm', 's ta');
    return h + K.t(332, 40, v.a, 's', 'end') + K.t(332, 60, v.b, 's tg', 'end') + K.t(170, 202, v.r, 'b');
  };
  // Prácticas: el corral que se arrastra y el tanque que se sube.
  const corral = (v, K) => {
    let h = '';
    for (let i = 0; i <= 8; i++) h += K.l(50 + i * 30, 20, 50 + i * 30, 170, 'ls');
    for (let j = 0; j <= 5; j++) h += K.l(50, 170 - j * 30, 290, 170 - j * 30, 'ls');
    return h + K.r(50, 170 - v.h * 30, v.a * 30, v.h * 30, 'fa', 2) + K.t(50 + v.a * 15, 190, `${R(v.a)} de largo`, 's ta') + K.t(44, 170 - v.h * 15 + 4, `${R(v.h)}`, 's ta', 'end');
  };
  const sube = (v, K) => {
    const o = [150, 168], I = (x, y, z) => K.iso(o, 18, x, y, z);
    let h = v.h > 0.05 ? K.caja(o, 18, 4, 2, v.h, 'fa', false) : K.p([I(0, 0, 0), I(4, 0, 0), I(4, 2, 0), I(0, 2, 0)], 'fc');
    for (const [x, y] of [[0, 0], [4, 0], [0, 2], [4, 2]]) { const a = I(x, y, 0), b = I(x, y, 6); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    return h + K.t(332, 30, 'fondo: 8 dm²', 's ta', 'end') + K.t(332, 52, 'meta: 40 L', 's ta', 'end') + K.t(332, 90, `altura: ${R(v.h)} dm`, '', 'end');
  };

  xpLec('ari-medidas-2', [
    ['Desde cero: cubrir y rodear',
      xpMira('dibujo', 'Piensa en el piso de un baño. Se puede preguntar **cuántas baldosas lo cubren** o cuánto mide su **orilla**.', { dib: baldosas, v: { n: 0, b: 0, t: '', r: '' }, alto: 194 }, [
        ['Cubrimos el piso con cuadrados iguales, sin huecos ni encimar ninguno.', { n: 5, t: 'cubrir con cuadrados' }],
        ['Van tres filas de cinco baldosas. En total son quince.', { n: 15, r: '3 filas de 5 = 15' }],
        ['Esa cantidad de cuadrados que cubren se llama área.', { t: 'área: lo que se cubre', r: 'área = 5 · 3 = 15' }],
        ['La orilla es otra cosa: se recorre por el borde, lado por lado.', { b: 1, t: 'borde: la orilla', r: '5 + 3 + 5 + 3 = 16' }],
        ['Si cada baldosa mide 1 metro de lado, el área son 15 metros cuadrados, m².', { t: 'm²: cuadrados de 1 m de lado', r: 'área 15 m², borde 16 m' }],
      ], 'El área cuenta cuadrados que cubren (m²); el borde mide la orilla (m). En un rectángulo, área = largo · ancho.'),
      xpHaz('casillas', 'Un tapete rectangular mide 6 m de largo y 5 m de ancho. ¿Cuánto es su área y cuánto su borde?',
        { filas: [{ tex: '$\\text{área en m²}$', r: '30' }, { tex: '$\\text{borde en m}$', r: '22' }], fichas: ['11', '30', '60', '22'], pista: 'Para el área multiplica los dos lados; para el borde recorre los cuatro.' },
        '$6 \\cdot 5 = 30$ y $6 + 5 + 6 + 5 = 22$.')],
    ['Área o borde',
      xpMira('dibujo', '¿Dos figuras con el mismo borde tienen la misma área? Vamos a **comprobarlo** con dos corrales.', { dib: dos, v: { a: 0, b: 0, x: '', y: '', t: '', r: '' }, alto: 198 }, [
        ['Este corral mide 7 de largo y 1 de ancho. Su borde es 16.', { a: 1, x: 'borde 16', t: 'corral largo y angosto' }],
        ['Adentro solo caben 7 cuadros.', { x: 'borde 16, área 7' }],
        ['Este otro mide 4 por 4. Su borde también es 16.', { b: 1, y: 'borde 16', t: 'corral cuadrado' }],
        ['Pero adentro caben 16 cuadros, más del doble.', { y: 'borde 16, área 16' }],
        ['Mismo borde, áreas distintas. Siempre se calculan por separado.', { t: 'el borde no decide el área', r: '7 y 16 con la misma cerca' }],
      ], 'Con el mismo borde puede haber áreas muy distintas. Pregunta siempre si quieren cubrir o rodear.'),
      xpHaz('dibujo', 'Arrastra la esquina: haz un rectángulo de 12 cuadros de área y 16 de borde.',
        { dib: corral, v: { a: 2, h: 1 }, alto: 200, manijas: [{ k: ['a', 'h'], min: [1, 1], max: [8, 5], paso: [1, 1], en: v => [50 + v.a * 30, 170 - v.h * 30], de: (x, y) => [(x - 50) / 30, (170 - y) / 30] }],
          cumple: v => v.a * v.h === 12 && v.a + v.h === 8, sol: { a: 6, h: 2 }, pista: 'Los dos lados multiplican 12 y suman la mitad del borde.' },
        '$6 \\cdot 2 = 12$ y $6 + 2 + 6 + 2 = 16$.')],
    ['El salto de 100',
      xpMira('dibujo', 'Un metro tiene 10 decímetros. Pero un **metro cuadrado** no tiene 10 decímetros cuadrados. Míralo.', { dib: cien, v: { g: 0, n: 0, l: '1 m', a: '', r: '' }, alto: 214 }, [
        ['Este cuadrado mide 1 metro de lado: es un metro cuadrado, 1 m².', { r: '1 m²' }],
        ['Partimos cada lado en 10: cada cuadrito mide 1 decímetro de lado, 1 dm².', { g: 1, a: '□ = 1 dm²', r: 'cuadritos de 1 dm²' }],
        ['En una fila caben 10 cuadritos.', { n: 10, r: '1 fila = 10 dm²' }],
        ['Y hay 10 filas iguales: 10 por 10 son 100 cuadritos.', { n: 100, r: '1 m² = 100 dm²' }],
        ['Igual pasa un escalón más abajo: 1 dm² tiene 100 centímetros cuadrados.', { l: '1 dm', a: '□ = 1 cm²', r: '1 dm² = 100 cm²' }],
        ['Por eso en área cada escalón multiplica por 100, porque crecen largo y ancho.', { a: '', r: '1 m² = 10 000 cm²' }],
      ], 'En área cada escalón vale 100: 10 de largo por 10 de ancho.'),
      xpHaz('casillas', 'En área, cada escalón es por 100 o entre 100.',
        { filas: [{ tex: '$3 \\text{ m² en dm²}$', r: '300' }, { tex: '$250 \\text{ cm² en dm²}$', r: '2.5' }], fichas: ['30', '300', '25', '2.5'], pista: 'Bajar multiplica por 100; subir divide entre 100.' },
        '$3 \\cdot 100 = 300$ dm² y $250 \\div 100 = 2.5$ dm².')],
    ['La hectárea',
      xpMira('dibujo', 'En el campo los lotes son grandes y se miden en **hectáreas** (ha).', { dib: hectarea, v: { a: 0, b: 0, x: '', t: '', r: '' }, alto: 216 }, [
        ['Imagina un cuadrado de 100 metros de lado.', { a: 1, t: 'un cuadrado de 100 m' }],
        ['Su área es 100 por 100, es decir, 10 000 metros cuadrados.', { x: '1 ha', r: '100 · 100 = 10 000 m²' }],
        ['A ese tamaño se le llama una hectárea.', { t: '1 hectárea = 10 000 m²' }],
        ['Una cancha de fútbol de 105 por 68 metros tiene 7 140 m²: no llega a una hectárea.', { b: 1, r: '105 · 68 = 7 140 m²' }],
        ['Una hectárea no tiene que ser cuadrada: 200 por 50 metros también lo es.', { t: 'vale cualquier forma', r: '200 · 50 = 10 000 m²' }],
      ], '1 hectárea son 10 000 m², tenga la forma que tenga.'),
      xpHaz('casillas', 'Recuerda cuántos metros cuadrados tiene una hectárea.',
        { filas: [{ tex: '$2 \\text{ ha en m²}$', r: '20 000' }, { tex: '$\\text{ha de un lote de 500 m × 60 m}$', r: '3' }], fichas: ['200', '20 000', '30', '3'], pista: 'Halla el área del lote en m² y mira cuántas veces cabe 10 000.' },
        '$2 \\cdot 10\\,000 = 20\\,000$ m²; $500 \\cdot 60 = 30\\,000$ m², que son 3 ha.')],
    ['Volumen y el salto de 1 000',
      xpMira('dibujo', 'El **volumen** es el espacio que algo ocupa. Se cuenta con **cubos**, como dados iguales.', { dib: capas, v: { c: 0, g: 0, t: '', r: '' }, alto: 214 }, [
        ['En el fondo de la caja caben 4 cubitos de largo y 3 de ancho.', { t: 'el fondo: 4 por 3' }],
        ['Una capa llena el fondo: son 12 cubitos.', { c: 1, r: '1 capa = 12' }],
        ['Con tres capas iguales hay 12 por 3, o sea 36 cubitos.', { c: 3, r: '4 · 3 · 3 = 36' }],
        ['El volumen de una caja es largo por ancho por alto.', { t: 'largo · ancho · alto', r: 'volumen = 36 cubos' }],
        ['Si cada cubo mide 1 cm de arista, son centímetros cúbicos, cm³.', { t: 'cm³: cubos de 1 cm', r: '36 cm³' }],
        ['En un cubo de 1 dm caben 10 por 10 por 10 cubos de 1 cm: son 1 000.', { c: 10, g: 1, t: '1 dm³ tiene 10 capas de 100', r: '1 dm³ = 1 000 cm³' }],
      ], 'Volumen = largo · ancho · alto. En volumen cada escalón vale 1 000.'),
      xpHaz('casillas', 'Cuenta cubos: capas y escalones.',
        { filas: [{ tex: '$\\text{caja de 5, 2 y 2 cubitos}$', r: '20' }, { tex: '$2 \\text{ dm³ en cm³}$', r: '2 000' }], fichas: ['9', '20', '200', '2 000'], pista: 'Multiplica las tres medidas. Cada decímetro cúbico tiene mil cm³.' },
        '$5 \\cdot 2 \\cdot 2 = 20$ y $2 \\cdot 1\\,000 = 2\\,000$ cm³.')],
    ['El litro es un cubo',
      xpMira('dibujo', 'El **litro** y los cubos son la misma cosa vista de dos formas.', { dib: litro, v: { a: 0, b: 0, c: 0, x: '', y: '', z: '', t: '' }, alto: 196 }, [
        ['Toma un cubo de 1 decímetro de arista, es decir, 10 cm por cada lado.', { b: 1, t: 'el cubo de 1 dm' }],
        ['El agua que le cabe es exactamente un litro.', { y: '1 L', t: '1 dm³ = 1 L' }],
        ['El cubito de 1 cm es la milésima parte: guarda 1 mililitro.', { a: 1, x: '1 mL', t: '1 cm³ = 1 mL' }],
        ['El cubo de 1 metro es enorme: le caben 1 000 cubos de 1 dm.', { c: 1, t: '1 000 veces el de 1 dm' }],
        ['Por eso 1 metro cúbico guarda 1 000 litros.', { z: '1 000 L', t: '1 m³ = 1 000 L' }],
      ], '1 cm³ = 1 mL, 1 dm³ = 1 L, 1 m³ = 1 000 L.'),
      xpHaz('casillas', 'Cambia cada volumen a su capacidad.',
        { filas: [{ tex: '$500 \\text{ cm³}$', r: '500 mL' }, { tex: '$2 \\text{ m³}$', r: '2 000 L' }, { tex: '$7 \\text{ dm³}$', r: '7 L' }], fichas: ['5 L', '500 mL', '200 L', '2 000 L', '70 L', '7 L'], pista: 'Cada centímetro cúbico es un mililitro y cada decímetro cúbico, un litro.' },
        '$500$ mL, $2 \\cdot 1\\,000 = 2\\,000$ L y $7$ L.')],
    ['Cuánta agua cabe',
      xpMira('dibujo', 'Paso a paso: si mides un tanque en **decímetros**, el volumen sale directamente en **litros**.', { dib: tanque, v: { h: 0, a: '', b: '', r: '' }, alto: 212 }, [
        ['Este tanque tiene un fondo de 3 dm por 2 dm.', { a: 'fondo: 3 · 2' }],
        ['Una capa de 1 dm de alto guarda 6 decímetros cúbicos: 6 litros.', { h: 1, b: '1 capa: 6 L' }],
        ['Con 4 dm de agua son 4 capas: 24 litros.', { h: 4, r: '3 · 2 · 4 = 24 L' }],
        ['Al revés: para tener 12 litros, ¿cuántas capas de 6 litros hacen falta?', { h: 4, a: 'quiero 12 L', b: 'cada capa: 6 L', r: '12 ÷ 6 = ?' }],
        ['Dos capas. La altura es el volumen dividido entre el área del fondo.', { h: 2, r: '12 ÷ 6 = 2 dm' }],
      ], 'Litros = largo · ancho · alto en dm. La altura sale al dividir los litros entre el área del fondo.'),
      xpHaz('dibujo', 'El fondo mide 8 dm². Sube el agua hasta tener 40 L.',
        { dib: sube, v: { h: 0 }, alto: 232, manijas: [{ k: 'h', min: 0, max: 6, paso: 1, et: 'altura en dm' }], metas: { h: 5 }, pista: 'Cada decímetro de altura pone tantos litros como dm² tiene el fondo.' },
        '$40 \\div 8 = 5$ dm.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Tres **errores** que aparecen mucho con áreas y volúmenes.', { dib: errores, alto: 180, v: { m1: '2 m² = 20 dm²', b1: '2 m² = 200 dm²', f1: 0, m2: '1 m³ = 100 L', b2: '1 m³ = 1 000 L', f2: 0, m3: 'área = 5 + 3', b3: 'área = 5 · 3', f3: 0 } }, [
        ['Primer error: usar el salto de 10, que solo sirve para longitudes.', { f1: 1 }],
        ['En área son cien por escalón: dos metros cuadrados son 200 dm².', {}],
        ['Segundo error: usar en volumen el salto de 100 del área.', { f2: 1 }],
        ['En volumen son mil: un metro cúbico guarda mil litros.', {}],
        ['Tercer error: sumar lados cuando piden el área.', { f3: 1 }],
        ['Sumar lados mide la orilla; el área se obtiene multiplicando largo y ancho.', {}],
      ], 'Longitud salta de 10 en 10; área de 100 en 100; volumen de 1 000 en 1 000.'),
      xpHaz('casillas', 'Elige el salto que corresponde a cada una.',
        { filas: [{ tex: '$5 \\text{ m² en dm²}$', r: '500' }, { tex: '$6 \\text{ L en cm³}$', r: '6 000' }], fichas: ['50', '500', '600', '6 000'], pista: 'La primera es área. En la segunda, un litro es un decímetro cúbico.' },
        '$5 \\cdot 100 = 500$ dm² y $6 \\cdot 1\\,000 = 6\\,000$ cm³.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un lavadero mide 12 dm de largo, 10 dm de ancho y 5 dm de hondo. ¿Cuántos litros guarda y cuántos m³ son?',
        { filas: [{ tex: '$\\text{litros}$', r: '600' }, { tex: '$\\text{metros cúbicos}$', r: '0.6' }], fichas: ['27', '600', '6', '0.6'], pista: 'En decímetros sale en litros; mil litros hacen un metro cúbico.' },
        '$12 \\cdot 10 \\cdot 5 = 600$ L y $600 \\div 1\\,000 = 0.6$ m³.')],
  ], 'El área cubre y salta de 100 en 100; el volumen llena y salta de 1 000 en 1 000; un dm³ es un litro.');
  EXPLORA['ari-medidas-2'].practica = {
    'Área o borde': ['md-lote'], 'El salto de 100': ['md-pinta-dm'], 'La hectárea': ['md-hectarea'], 'Volumen y el salto de 1 000': ['md-escalera-saltos'],
    'El litro es un cubo': ['md-envases-litro', 'md-litros-cubos'], 'Cuánta agua cabe': ['md-tanque-litros'], 'Ahora sí, un problema': ['md-lanza-agua'],
  };

  // ========================================================================================================== 3 · tiempo y velocidad
  // Un reloj: v.m minutos del puntero largo, v.h horas del corto.
  const reloj = (v, K) => {
    const A = (m, r) => K.at(108, 104, r, 90 - m * 6);
    let h = K.c(108, 104, 76, 'fc') + K.sec(108, 104, 76, 90 - Math.min(59.9, v.m) * 6, 90, 'fa sn');
    for (let i = 0; i < 60; i += 5) { const a = A(i, 68), b = A(i, 76); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    for (const [i, t] of [[0, '12'], [15, '3'], [30, '6'], [45, '9']]) { const q = A(i, 56); h += K.t(q[0], q[1] + 4, t, 's'); }
    h += K.l(108, 104, ...A(v.m, 62), 'la gr') + K.l(108, 104, ...A(v.h * 5, 38), 'lg gr') + K.c(108, 104, 4, 'fk');
    return h + K.t(264, 64, v.a, '') + K.t(264, 104, v.b, 'ta') + K.t(264, 144, v.c, 'b');
  };
  // Una tira de minutos (v.n) que al partirse (v.s) deja ver una hora y lo que sobra.
  const tira = (v, K) => {
    const n = Math.max(0, v.n), w = n * 2.4, s = v.s;
    let h = K.r(20, 62, Math.min(144, w), 34, 'fa', 5);
    if (n > 60) h += K.r(164 + s * 14, 62, (n - 60) * 2.4, 34, 'fg', 5);
    h += K.f(s, K.t(92, 84, '60 min = 1 h', 's') + K.t(178 + (n - 60) * 1.2, 118, `${R(n - 60)} min`, 's tg'));
    return h + K.t(170, 30, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  // Una hora partida en v.p partes con v.k pintadas.
  const partes = (v, K) => {
    const p = Math.max(1, R(v.p));
    let h = K.r(20, 56, 300, 40, 'fc', 5) + K.r(20, 56, 300 * Math.min(p, v.k) / p, 40, 'fa', 5);
    for (let i = 1; i < p; i++) h += K.l(20 + i * 300 / p, 56, 20 + i * 300 / p, 96, 'lm');
    return h + K.t(20, 118, '0', 's tm') + K.t(320, 118, '60 min', 's tm', 'end') + K.t(170, 32, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  // Línea de tiempo de `a` a `b` (en minutos del día), con la marca en v.t y dos saltos: de v.i a v.j y de v.j a v.t.
  const hora = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  const linea = (a, b) => (v, K) => {
    const X = t => 30 + (t - a) / (b - a) * 280;
    let h = K.l(18, 112, 322, 112, 'gr');
    for (let t = a; t <= b; t += 15) h += K.l(X(t), t % 60 ? 108 : 104, X(t), t % 60 ? 116 : 120, 'lm') + (t % 60 ? '' : K.t(X(t), 136, hora(t), 's tm'));
    const salto = (x, y, tono, et) => (Math.abs(y - x) < 1 ? '' : `<path class="xl ${tono} gr" d="M${K.n(X(x))} 110 Q${K.n((X(x) + X(y)) / 2)} 60 ${K.n(X(y))} 110"/>` + K.t((X(x) + X(y)) / 2, 74, et, 's'));
    const dir = v.t >= v.i ? Math.min : Math.max;
    if (R(v.t) !== R(v.i)) h += salto(v.i, dir(v.j, v.t), 'la', v.u) + ((v.t - v.j) * (v.j - v.i) > 0 ? salto(v.j, v.t, 'lg', v.w) : '');
    return h + K.c(X(v.i), 112, 4, 'fk') + K.c(X(v.t), 112, 7, 'fF') + K.t(170, 30, v.s, 'ta') + K.t(170, 172, v.r, 'b');
  };
  // Una carretera de 240 km recorrida en tramos de 60.
  const via = (v, K) => {
    const X = km => 24 + km * 1.2;
    let h = K.l(18, 104, 322, 104, 'gr');
    for (let k = 0; k <= 240; k += 60) h += K.l(X(k), 98, X(k), 110, 'lm') + K.t(X(k), 128, k, 's tm');
    for (let i = 0; i < 4; i++) { const f = clip(v.h - i); h += K.f(f, K.r(X(i * 60), 80, 72 * f, 18, i % 2 ? 'fg' : 'fa', 3) + K.t(X(i * 60) + 36, 70, `hora ${i + 1}`, 's')); }
    const x = X(v.h * 60);
    h += K.r(x - 11, 42, 22, 12, 'ff', 4) + K.c(x - 6, 56, 3, 'fk') + K.c(x + 6, 56, 3, 'fk');
    return h + K.t(332, 148, 'kilómetros', 's tm', 'end') + K.t(170, 24, v.t, 'ta') + K.t(170, 174, v.r, 'b');
  };
  // De km/h a m/s: la distancia y el tiempo se cambian por separado.
  const cambio = (v, K) => {
    const fila = (y, a, b, f) => K.r(30, y - 20, 100, 30, 'fc', 8) + K.t(80, y, a, '') + K.f(f, K.ar(138, y - 5, 196, y - 5, 'lm') + K.r(204, y - 20, 106, 30, 'fa', 8) + K.t(257, y, b, ''));
    let h = fila(60, v.x, v.y, v.a) + fila(106, v.z, v.w, v.b);
    return h + K.f(v.c, K.l(30, 124, 310, 124, 'lg gr') + K.t(170, 148, v.q, 'tg')) + K.t(170, 24, v.t, 'ta') + K.t(170, 180, v.r, 'b');
  };
  // Práctica: 0.7 de una hora.
  const decimo = (v, K) => {
    let h = K.t(170, 24, 'pinta 0.7 horas', 'b ta') + K.r(20, 48, 300, 38, 'fc', 5) + K.r(20, 48, v.m * 5, 38, 'fa', 5);
    for (let i = 1; i < 10; i++) h += K.l(20 + i * 30, 48, 20 + i * 30, 86, 'lm');
    return h + K.t(20, 106, '0', 's tm') + K.t(320, 106, '60 min', 's tm', 'end') + K.t(170, 108, `${R(v.m)} min`, 'b');
  };

  xpLec('ari-medidas-3', [
    ['Desde cero: contar de 60 en 60',
      xpMira('dibujo', 'El tiempo no se cuenta de 10 en 10. Mira un **reloj**: se cuenta de **60 en 60**.', { dib: reloj, v: { m: 0, h: 3, a: '', b: '', c: '' }, alto: 196 }, [
        ['El puntero corto señala las horas; el largo, los minutos.', { a: 'son las', b: '3:00' }],
        ['Cada rayita pequeña es un minuto. Entre dos números hay cinco.', { m: 5, b: '3:05', c: '5 minutos' }],
        ['El puntero largo llega abajo: pasó media vuelta, 30 minutos.', { m: 30, h: 3.5, b: '3:30', c: 'media hora' }],
        ['Al completar la vuelta pasaron 60 minutos: una hora entera.', { m: 60, h: 4, a: 'una vuelta completa', b: '60 min = 1 h', c: '4:00' }],
        ['Cada minuto tiene a su vez 60 segundos. Y un día tiene 24 horas.', { a: '1 min = 60 s', b: '1 h = 60 min', c: '1 día = 24 h' }],
      ], '1 min = 60 s, 1 h = 60 min, 1 día = 24 h. En el tiempo el salto es 60, no 10.'),
      xpHaz('casillas', 'Pasa a la unidad pequeña.',
        { filas: [{ tex: '$3 \\text{ minutos, en segundos}$', r: '180' }, { tex: '$2 \\text{ horas, en minutos}$', r: '120' }, { tex: '$2 \\text{ días, en horas}$', r: '48' }], fichas: ['300', '180', '200', '120', '20', '48'], pista: 'Multiplica por 60 los minutos y las horas, y por 24 los días.' },
        '$3 \\cdot 60 = 180$, $2 \\cdot 60 = 120$ y $2 \\cdot 24 = 48$.')],
    ['Minutos que forman horas',
      xpMira('dibujo', 'Si juntas muchos minutos, cada **grupo de 60** se cambia por una hora.', { dib: tira, v: { n: 0, s: 0, t: '', r: '' }, alto: 176 }, [
        ['Un recreo largo, un almuerzo y un juego suman 95 minutos.', { n: 95, t: '95 minutos' }],
        ['Separamos un grupo completo de 60 minutos: es una hora.', { s: 1, r: '95 = 60 + 35' }],
        ['Los 35 que sobran no alcanzan para otra hora: se quedan en minutos.', { t: '35 minutos sueltos', r: '1 h 35 min' }],
        ['Eso es dividir entre 60: el cociente son las horas y lo que sobra, los minutos.', { t: '95 ÷ 60 = 1 y sobran 35', r: '1 h 35 min' }],
        ['Con segundos igual: 150 segundos son 2 minutos y sobran 30.', { t: '150 s = 60 + 60 + 30', r: '2 min 30 s' }],
      ], 'Divide entre 60: las veces que cabe son horas y lo que sobra, minutos.'),
      xpHaz('casillas', 'Saca los grupos completos de 60.',
        { filas: [{ tex: '$80 \\text{ minutos}$', r: '1 h 20 min' }, { tex: '$135 \\text{ segundos}$', r: '2 min 15 s' }], fichas: ['0 h 80 min', '1 h 20 min', '1 min 35 s', '2 min 15 s'], pista: 'Resta 60 las veces que puedas y mira lo que queda.' },
        '$80 = 60 + 20$ y $135 = 120 + 15$.')],
    ['Horas con decimales',
      xpMira('dibujo', 'A veces las horas se escriben con **decimales**: 0.5 h. El decimal es una **parte de la hora**.', { dib: partes, v: { p: 1, k: 0, t: '', r: '' }, alto: 176 }, [
        ['Esta barra es una hora completa, de 60 minutos.', { t: 'una hora' }],
        ['0.5 es la mitad. Media hora son 30 minutos, no 50.', { p: 2, k: 1, t: '0.5 h: la mitad', r: '0.5 · 60 = 30 min' }],
        ['Partida en cuatro, cada parte es 0.25 horas: 15 minutos.', { p: 4, k: 1, t: '0.25 h: un cuarto', r: '0.25 · 60 = 15 min' }],
        ['Entonces 1.25 horas es una hora entera y 15 minutos más.', { t: '1.25 h', r: '1 h 15 min' }],
        ['Partida en diez, cada parte es 0.1 horas: apenas 6 minutos.', { p: 10, k: 1, t: '0.1 h: un décimo', r: '0.1 · 60 = 6 min' }],
      ], 'Para pasar la parte decimal de una hora a minutos, multiplícala por 60.'),
      xpHaz('dibujo', 'Cada parte de la barra es 0.1 h. Estira hasta los minutos que son 0.7 horas.',
        { dib: decimo, v: { m: 0 }, alto: 172, manijas: [{ k: 'm', min: 0, max: 60, paso: 3, et: 'minutos' }], metas: { m: 42 }, pista: 'Toma siete de las diez partes de la hora.' },
        '$0.7 \\cdot 60 = 42$ minutos.')],
    ['Sumar tiempos',
      xpMira('dibujo', 'Para **sumar tiempo**, avanza sobre una línea y detente en la **hora en punto**.', { dib: linea(150, 270), v: { i: 230, j: 240, t: 230, u: '', w: '', s: '', r: '' }, alto: 188 }, [
        ['Son las 3:50 y la sopa necesita 25 minutos.', { s: '3:50 más 25 min', r: 'sale de las 3:50' }],
        ['Con 10 minutos llegas a las 4:00, la hora en punto.', { t: 240, u: '+10', r: '4:00' }],
        ['Te faltan 15 de los 25: avanzas hasta las 4:15.', { t: 255, w: '+15', r: '4:15' }],
        ['No existe el 3:75. Cada 60 minutos juntos pasan a ser una hora.', { s: '50 + 25 = 75 min = 1 h 15', r: '4:15' }],
        ['Con horas y minutos: 2:40 más 1 h 30 min. Primero la hora: 3:40.', { i: 160, j: 220, t: 220, u: '+1 h', w: '', s: '2:40 más 1 h 30 min', r: '3:40' }],
        ['Luego los 30 minutos: 20 hasta las 4:00 y 10 más. Son las 4:10.', { i: 220, j: 240, t: 250, u: '+20', w: '+10', r: '4:10' }],
      ], 'Suma las horas, luego los minutos; si pasan de 60, cambia 60 minutos por una hora.'),
      xpHaz('casillas', 'Avanza hasta la hora en punto y sigue.',
        { filas: [{ tex: '$\\text{6:35 más 40 min}$', r: '7:15' }, { tex: '$\\text{10:40 más 2 h 30 min}$', r: '13:10' }], fichas: ['6:75', '7:15', '12:70', '13:10'], pista: 'Los minutos nunca llegan a 60: al completarlos sube la hora.' },
        '$6{:}35 + 40$ min son las $7{:}15$; $10{:}40 + 2$ h 30 min son las $13{:}10$.')],
    ['Restar tiempos',
      xpMira('dibujo', 'Para saber **cuándo empezó** algo, se camina **hacia atrás** en la línea.', { dib: linea(480, 600), v: { i: 555, j: 540, t: 555, u: '', w: '', s: '', r: '' }, alto: 188 }, [
        ['La cita es a las 9:15 y el camino dura 40 minutos.', { s: 'llegar a las 9:15', r: '¿a qué hora salir?' }],
        ['Retrocede 15 minutos y quedas en las 9:00, la hora en punto.', { t: 540, u: '−15', r: '9:00' }],
        ['Llevas 15 de 40: faltan 25 por retroceder.', { s: '40 − 15 = 25 por quitar', r: '9:00' }],
        ['Veinticinco minutos antes de las 9:00 son las 8:35.', { t: 515, w: '−25', r: '8:35' }],
        ['Si lo restas en columna y no alcanzan los minutos, pides una hora: 60 minutos.', { s: '9:15 = 8 h 75 min', r: '75 − 40 = 35 → 8:35' }],
      ], 'Si no alcanzan los minutos, una hora se convierte en 60 minutos, nunca en 100.'),
      xpHaz('casillas', 'Retrocede hasta la hora en punto y sigue.',
        { filas: [{ tex: '$\\text{4:05 menos 20 min}$', r: '3:45' }, { tex: '$\\text{11:00 menos 1 h 15 min}$', r: '9:45' }], fichas: ['3:85', '3:45', '10:15', '9:45'], pista: 'Quita primero lo que te deja en una hora en punto.' },
        '$4{:}05 - 20$ min son las $3{:}45$; $11{:}00 - 1$ h 15 min son las $9{:}45$.')],
    ['Qué es la rapidez',
      xpMira('dibujo', 'La **rapidez** dice cuánto se avanza en cada unidad de tiempo. En un carro: **km/h**.', { dib: via, v: { h: 0, t: '', r: '' }, alto: 188 }, [
        ['Un bus recorre 240 kilómetros en 4 horas, siempre al mismo ritmo.', { t: '240 km en 4 horas' }],
        ['En la primera hora avanza 60 kilómetros.', { h: 1, r: '1 h: 60 km' }],
        ['Cada hora repite el mismo tramo, hasta completar los 240.', { h: 4, r: '240 ÷ 4 = 60 km/h' }],
        ['60 km/h se lee «60 kilómetros por hora»: la raya significa «en cada».', { t: 'km/h: kilómetros en cada hora', r: 'rapidez = distancia ÷ tiempo' }],
        ['Si la conoces, la distancia sale multiplicando: en 3 horas son 180 km.', { h: 3, t: '60 km/h durante 3 horas', r: '60 · 3 = 180 km' }],
        ['Y el tiempo sale dividiendo: 120 km a 60 km/h toman 2 horas.', { h: 2, t: '120 km a 60 km/h', r: '120 ÷ 60 = 2 h' }],
      ], 'Rapidez = distancia ÷ tiempo. Distancia = rapidez · tiempo. Tiempo = distancia ÷ rapidez.'),
      xpHaz('casillas', 'Decide si hay que dividir o multiplicar.',
        { filas: [{ tex: '$\\text{160 km en 2 h}$', r: '80 km/h' }, { tex: '$\\text{40 km/h durante 3 h}$', r: '120 km' }], fichas: ['320 km/h', '80 km/h', '43 km', '120 km'], pista: 'En la primera, reparte la distancia entre las horas. En la segunda, repite el tramo.' },
        '$160 \\div 2 = 80$ km/h y $40 \\cdot 3 = 120$ km.')],
    ['De km/h a m/s',
      xpMira('dibujo', 'La rapidez también se mide en **metros por segundo** (m/s). Se cambian las dos unidades.', { dib: cambio, v: { a: 0, b: 0, c: 0, x: '18 km', y: '18 000 m', z: '1 h', w: '3 600 s', q: '', t: '', r: '' }, alto: 192 }, [
        ['Una bicicleta va a 18 km/h: 18 kilómetros en 1 hora.', { t: '18 km/h' }],
        ['Los kilómetros pasan a metros: 18 por 1 000 son 18 000 metros.', { a: 1, r: '18 000 m' }],
        ['La hora pasa a segundos: 60 minutos de 60 segundos son 3 600.', { b: 1, r: '60 · 60 = 3 600 s' }],
        ['Ahora reparte los metros entre los segundos: 5 metros en cada segundo.', { c: 1, q: '18 000 ÷ 3 600 = 5', r: '5 m/s' }],
        ['Atajo: 18 entre 5 es 3.6. Dividir entre 3.6 pasa de km/h a m/s.', { q: '18 ÷ 3.6 = 5', t: 'de km/h a m/s: ÷ 3.6' }],
        ['Para volver se multiplica: 5 m/s por 3.6 son 18 km/h.', { q: '5 · 3.6 = 18', t: 'de m/s a km/h: · 3.6', r: '18 km/h' }],
      ], 'De km/h a m/s se divide entre 3.6; de m/s a km/h se multiplica por 3.6.'),
      xpHaz('casillas', 'Elige si divides o multiplicas por 3.6.',
        { filas: [{ tex: '$144 \\text{ km/h en m/s}$', r: '40' }, { tex: '$3 \\text{ m/s en km/h}$', r: '10.8' }], fichas: ['518.4', '40', '0.83', '10.8'], pista: 'En m/s el número es más pequeño que en km/h.' },
        '$144 \\div 3.6 = 40$ m/s y $3 \\cdot 3.6 = 10.8$ km/h.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Tres **errores** muy comunes con el tiempo y la rapidez.', { dib: errores, alto: 180, v: { m1: '2.30 h = 2 h 30', b1: '2.5 h = 2 h 30', f1: 0, m2: '2:50 + 20 = 2:70', b2: '2:50 + 20 = 3:10', f2: 0, m3: '10 m/s = 2.8 km/h', b3: '10 m/s = 36 km/h', f3: 0 } }, [
        ['Primer error: leer los decimales de la hora como si fueran minutos.', { f1: 1 }],
        ['2.30 horas son 2 horas y 18 minutos; 2 h 30 es 2.5 horas.', {}],
        ['Segundo error: dejar que los minutos pasen de 59.', { f2: 1 }],
        ['Cada 60 minutos se vuelven una hora: son las 3:10.', {}],
        ['Tercer error: dividir entre 3.6 cuando había que multiplicar.', { f3: 1 }],
        ['En una hora se recorre mucho más que en un segundo: de m/s a km/h el número crece.', {}],
      ], 'Decimales de hora por 60; minutos siempre menores que 60; de m/s a km/h el número crece.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$3.5 \\text{ horas}$', r: '3 h 30 min' }, { tex: '$\\text{1 h 75 min}$', r: '2 h 15 min' }], fichas: ['3 h 50 min', '3 h 30 min', '1 h 15 min', '2 h 15 min'], pista: 'Medio es la mitad de 60. De 75 minutos sale una hora entera.' },
        '$0.5 \\cdot 60 = 30$; $75 = 60 + 15$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un bus sale a las 6:40 y recorre 180 km a 60 km/h. ¿Cuántas horas viaja y a qué hora llega?',
        { filas: [{ tex: '$\\text{horas de viaje}$', r: '3' }, { tex: '$\\text{hora de llegada}$', r: '9:40' }], fichas: ['120', '3', '6:43', '9:40'], pista: 'Primero halla el tiempo con distancia y rapidez; después súmalo a la salida.' },
        '$180 \\div 60 = 3$ h y las $6{:}40$ más 3 h son las $9{:}40$.')],
  ], 'El tiempo se cuenta de 60 en 60, y la rapidez reparte la distancia entre el tiempo.');
  EXPLORA['ari-medidas-3'].practica = {
    'Minutos que forman horas': ['md-bloques-hora'], 'Horas con decimales': ['md-dial-hora'], 'Sumar tiempos': ['md-linea-llegada'], 'Restar tiempos': ['md-reloj-antes'],
    'Qué es la rapidez': ['md-rapidez-hora'], 'De km/h a m/s': ['md-puente-vel', 'md-mas-rapido'], 'Ahora sí, un problema': ['md-lanza-carro'],
  };
}
