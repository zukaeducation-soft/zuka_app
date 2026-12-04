// Lecciones muy detalladas del mundo «icf-ma-datos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el tanto por ciento, el «por», el «entre», el «menos» y la flecha salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{').replace(/→/g, '}\\to\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: [bien], paras: opciones.map(o => [o]), pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), {});
  // Barras verticales: rayas cada o.st hasta o.hi; q = ver los cuartos entre rayas, esc = ver la escala, eje y ray resaltan.
  const Y0 = 168, H = 132;
  const barras = (v, K, o) => {
    const n = o.vals.length, w = 250 / n, Y = x => Y0 - x / o.hi * H;
    let h = '';
    for (let k = 0; k <= o.hi; k += o.st) {
      h += K.l(60, Y(k), 320, Y(k), v.ray > 0.5 ? 'la' : 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
      if (k < o.hi) for (let j = 1; j < 4; j++) h += K.f(v.q || 0, K.l(60, Y(k + o.st * j / 4), 320, Y(k + o.st * j / 4), 'lm d'));
    }
    o.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === o.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, o.rot[i], 's'); });
    h += K.l(60, 30, 60, Y0, v.eje > 0.5 ? 'lg gr' : 'lm');
    h += K.f(v.esc || 0, K.l(314, Y(0), 314, Y(o.st), 'lg gr') + K.t(319, Y(o.st / 2) + 4, o.st, 's tg', 'start'));
    return h + (o.nota ? K.t(190, 20, o.nota, 'tg') : '');
  };
  const man = (k, i, n, hi, paso) => ({ k, min: 0, max: hi, paso, r: 10, en: v => [66 + (i + 0.5) * 250 / n, Y0 - v[k] / hi * H], de: (x, y) => (Y0 - y) / H * hi });

  // ============================================================================================ 1 · tablas y gráficas
  const signos = (v, K) => {
    let h = K.t(170, 24, v.t, 'ta');
    for (let k = 0; k < 3; k++) h += K.f(v.g, K.r(21 + k * 100, 53, 99, 34, 'fc', 8));
    for (let k = 0; k < 4; k++) h += K.f(v.d, K.r(21 + k * 75, 53, 74, 34, 'fc', 8));
    h += K.f(v.p, K.r(21, 53, 74, 34, 'fo', 8));
    for (let i = 0; i < 12; i++) h += K.f(i >= 8 ? 1 - 0.8 * v.s : 1, K.c(33 + i * 25, 70, i < 7 ? 11 : 7, i < 7 ? 'fg' : 'fa'));
    return h + K.t(170, 128, v.r, 'b') + K.t(170, 156, v.n, 's tm');
  };
  const huevos = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 40, st: 10, rot: ['lun', 'mar', 'mié'], on: v.on, nota: v.nota });
  const rutas = (v, K) => barras(v, K, { vals: [250, 550], hi: 600, st: 200, rot: ['ruta 1', 'ruta 2'], on: v.on, nota: v.nota });
  const mercado = (v, K) => barras(v, K, { vals: [v.p, v.a, v.c], hi: 400, st: 100, rot: ['panela', 'arroz', 'café'], on: v.on, nota: v.nota });
  const cambio = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: v.hi, st: v.st, rot: ['antes', 'ahora'], on: 1, nota: v.nota });
  const curso = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 600, st: 200, rot: ['inicio', 'después', 'al final'], on: v.on, nota: v.nota });
  // Línea de cuatro datos; on = el tramo que se está mirando.
  const linea = vals => (v, K) => {
    const X = i => 82 + i * 74, Y = x => Y0 - x / 150 * H;
    let h = K.t(190, 20, v.nota, 'tg');
    for (let k = 0; k <= 150; k += 50) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
    for (let i = 0; i < 3; i++) h += K.l(X(i), Y(vals[i]), X(i + 1), Y(vals[i + 1]), v.on === i ? 'lf gr' : 'la gr');
    vals.forEach((x, i) => { h += K.c(X(i), Y(x), 5, 'fA') + K.t(X(i), Y(x) - 11, x, 's') + K.t(X(i), Y0 + 17, `mes ${i + 1}`, 's tm'); });
    for (let i = 0; i < 3; i++) h += K.f(v.on === i ? 1 : 0, K.t((X(i) + X(i + 1)) / 2, 197, `tramo ${i + 1}`, 's tf'));
    return h;
  };
  const vuelta = (v, K) => K.c(110, 104, 76, 'fc') + K.sec(110, 104, 76, 90 - v.g, 90, 'fA') + K.c(110, 104, 3, 'fk') + K.t(266, 96, `${ent(v.g)}°`, 'B ta') + K.t(266, 130, v.n, 's tm');

  xpDetalla('icf-ma-datos-1', {
    antes: [
      ['Desde cero: datos y signos',
        mira('Empecemos desde cero. Un **dato** es una información que se anota, casi siempre un número. Con datos se usan unos pocos **signos**.',
          signos, { s: 0, g: 0, d: 0, p: 0, t: '7 mangos grandes y 5 pequeños', r: '', n: '' }, 172, [
            ['Aquí hay dos datos: 7 mangos grandes y 5 pequeños, de distinto color.', {}],
            ['El + se lee «más» y junta. El = se lee «da»: 7 + 5 = 12.', { t: 'juntar', r: '7 + 5 = 12', n: '+ se lee «más»' }, '$7 + 5 = 12$'],
            ['El signo − se lee «menos» y quita. Si se venden 4, quedan 8.', { s: 1, t: 'quitar 4', r: '12 − 4 = 8', n: '− se lee «menos»' }, '$12 - 4 = 8$'],
            ['El punto · se lee «por». Tres grupos de 4 mangos vuelven a ser 12.', { s: 0, g: 1, t: '3 grupos de 4', r: '3 · 4 = 12', n: '· se lee «por»' }, '$3 \\cdot 4 = 12$'],
            ['El signo ÷ se lee «entre» y reparte: 12 entre 4 personas, 3 para cada una.', { g: 0, d: 1, t: 'repartir entre 4', r: '12 ÷ 4 = 3', n: '÷ se lee «entre»' }, '$12 \\div 4 = 3$'],
            ['La raya de fracción habla de partes: 3/12 son 3 mangos de los 12.', { d: 0, p: 1, t: 'una parte del total', r: '3/12: 3 de 12', n: 'también significa 3 ÷ 12' }, '$\\tfrac{3}{12} = 3 \\div 12$'],
          ], 'Más junta, menos quita, por repite, entre reparte y la fracción dice qué parte es.'),
        casillas('Calcula cada cuenta.', [['15 − 6', '9'], ['4 · 7', '28'], ['24 ÷ 6', '4']], ['9', '28', '4', '21', '11', '18'],
          'Menos quita, por repite grupos y entre reparte en partes iguales.', '15 − 6 = 9, 4 · 7 = 28 y 24 ÷ 6 = 4.')],
      ['Desde cero: qué es una gráfica',
        mira('Una **gráfica** es un dibujo que muestra datos. La más común es la de **barras**. Conozcamos sus partes.',
          huevos, { a: 0, b: 0, c: 0, on: -1, eje: 0, ray: 0, esc: 0, nota: 'huevos recogidos' }, 195, [
            ['Cada día se recogieron huevos. Cada dato se convierte en una barra.', { a: 20, b: 30, c: 10 }],
            ['La línea parada a la izquierda, con números, se llama eje. Funciona como una regla.', { eje: 1, nota: 'el eje' }],
            ['Las líneas acostadas son las rayas. Cada una tiene su número en el eje.', { eje: 0, ray: 1, nota: 'las rayas' }],
            ['Lo que vale el salto de una raya a la siguiente es la escala. Aquí es 10.', { ray: 0, esc: 1, nota: 'la escala: de 10 en 10' }],
            ['Debajo de cada barra está su nombre. La del lunes llega a la raya del 20.', { esc: 0, on: 0, nota: 'lunes: 20' }],
            ['Para leer una barra, sigue su punta hacia el eje. La del martes marca 30.', { on: 1, nota: 'martes: 30' }],
          ], 'Eje, rayas, escala y nombres: con esas cuatro partes se lee cualquier gráfica de barras.'),
        xpHaz('dibujo', 'En una finca recogieron **50** huevos el sábado y **30** el domingo. Sube cada barra hasta su dato.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 60, st: 10, rot: ['sábado', 'domingo'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 50, b: 30 }, alto: 195,
            manijas: [man('a', 0, 2, 60, 10), man('b', 1, 2, 60, 10)], pista: 'Busca en el eje el número de cada dato y lleva la punta hasta esa raya.' },
          'La punta de cada barra queda frente a su número en el eje.')],
    ],
    luego: {
      'Primero, la escala': [['Paso a paso: leer entre las rayas',
        mira('Muchas barras **no** terminan en una raya. Para leerlas, parte el hueco entre dos rayas en **4 pedazos** iguales.',
          rutas, { q: 0, on: -1, nota: 'pasajeros en dos rutas' }, 195, [
            ['Primero la escala: estas rayas van de 200 en 200.', {}],
            ['Parte cada hueco en 4 pedazos. Cada pedazo vale 200 ÷ 4, o sea 50.', { q: 1, nota: 'cada pedazo vale 50' }, '$200 \\div 4 = 50$'],
            ['Un pedazo es un cuarto del hueco; dos son la mitad; tres, tres cuartos.', { nota: 'cuarto 50 · mitad 100' }],
            ['La ruta 1 pasa la raya del 200 en un pedazo: 200 + 50 = 250.', { on: 0, nota: 'ruta 1: 250' }, '$200 + 50 = 250$'],
            ['La ruta 2 pasa la raya del 400 en tres pedazos: 400 + 150 = 550.', { on: 1, nota: 'ruta 2: 550' }, '$400 + 150 = 550$'],
            ['El total es la suma de las barras ya leídas: 250 + 550 = 800.', { on: -1, nota: 'total: 800' }, '$250 + 550 = 800$'],
          ], 'Raya de abajo más los pedazos que sube la barra; el total se suma al final.'),
        xpHaz('dibujo', 'Aquí las rayas van de **12** en 12. Mueve el control hasta el valor de la barra.',
          { dib: (v, K) => barras({}, K, { vals: [33], hi: 48, st: 12, rot: ['barra'], on: 0, nota: `tu lectura: ${ent(v.x)}` }), v: { x: 0 }, metas: { x: 33 }, alto: 244,
            manijas: [{ k: 'x', min: 0, max: 48, paso: 1, et: 'tu lectura' }], pista: 'Divide 12 entre 4. Mira en qué raya empieza y cuántos pedazos sube.' },
          'La raya es 24 y sube tres cuartos de 12, que son 9: vale 33.')],
      ['Paso a paso: dibujar una tabla',
        mira('Ahora al revés: la **tabla** da los números y tú dibujas cada **barra** hasta donde le toca.',
          mercado, { p: 0, a: 0, c: 0, q: 0, on: -1, nota: 'libras: 250, 400 y 175' }, 195, [
            ['La tabla dice: panela 250, arroz 400 y café 175 libras vendidas.', {}],
            ['La escala va de 100 en 100. Un cuarto del hueco son 100 ÷ 4: 25.', { q: 1, nota: 'un cuarto vale 25' }, '$100 \\div 4 = 25$'],
            ['400 tiene raya propia: la barra del arroz llega justo hasta ella.', { a: 400, on: 1, nota: 'arroz: 400' }],
            ['250 es 200 más 50: la mitad del camino entre las rayas 200 y 300.', { p: 250, on: 0, nota: 'panela: 250' }, '$200 + 50 = 250$'],
            ['175 es 100 más 75: tres cuartos del camino entre 100 y 200.', { c: 175, on: 2, nota: 'café: 175' }, '$100 + 75 = 175$'],
            ['Al final compara cada punta con la tabla, una por una.', { on: -1, nota: 'revisa las tres' }],
          ], 'Para dibujar un dato, busca la raya anterior y sube lo que falta: cuarto, mitad o tres cuartos.'),
        xpHaz('hoja', 'Marta pasó a esta gráfica la tabla: lápices **50**, reglas **35** y borradores **80**. Una barra quedó **mal** dibujada. Tócala.',
          { modo: 'toca', figura: { alto: 195, alt: 'Gráfica de barras con rayas de 20 en 20: lápices, reglas y borradores.', dib: K => barras({}, K, { vals: [50, 30, 80], hi: 80, st: 20, rot: ['lápices', 'reglas', 'borradores'], on: -1 }) },
            letras: ['A', 'B', 'C'], meta: [1], paras: [['La barra de los lápices.'], ['La barra de las reglas.'], ['La barra de los borradores.']], pista: 'Las rayas van de 20 en 20: la mitad de un hueco son 10 y un cuarto son 5. Compara cada punta con la tabla.' },
          'Reglas quedó en 30, a la mitad del hueco; 35 va a tres cuartos entre 20 y 40.')],
      ],
      'Cambio y porcentaje': [['Paso a paso: una barra que baja',
        mira('En una biblioteca había **80** libros prestados y la cifra **baja 35 %**. ¿Hasta dónde queda la barra nueva?',
          cambio, { a: 80, b: 80, hi: 100, st: 20, nota: '80, y baja 35 %' }, 195, [
            ['Lo de antes, 80, es el total: el 100 %.', {}],
            ['El 10 % se halla dividiendo entre 10: 80 ÷ 10 son 8.', { nota: '10 % de 80 = 8' }, '$80 \\div 10 = 8$'],
            ['El 30 % son tres de esos, 24. El 5 % es la mitad de 8: 4.', { nota: '30 % = 24 · 5 % = 4' }, '$3 \\cdot 8 = 24$'],
            ['Entonces el 35 % son 24 + 4: bajan 28 libros.', { nota: '35 % = 28' }, '$24 + 4 = 28$'],
            ['La barra nueva es lo de antes menos lo que bajó: 80 − 28 = 52.', { b: 52, nota: '80 − 28 = 52' }, '$80 - 28 = 52$'],
            ['No va en 28: eso es lo que se fue. La barra muestra lo que queda.', { nota: 'quedan 52, no 28' }],
          ], 'Si baja: halla el porcentaje de lo de antes y réstalo. La barra muestra lo que queda.'),
        casillas('Un tanque tenía **150** litros y **bajó 20 %**. Completa la cuenta hasta lo que queda.',
          [['10 % de 150', '15'], ['20 % de 150', '30'], ['quedan en el tanque', '120']], ['15', '30', '120', '130', '180', '20'],
          'Saca el 10 % de 150, dóblalo y réstalo de lo que había.', 'El 20 % de 150 son 30 y 150 − 30 = 120 litros: la barra muestra lo que queda, no lo que se fue.')],
      ['Paso a paso: subir y volver',
        mira('Un curso virtual tenía **300** inscritos, pasó a **600** y volvió a **300**. Hallemos los **dos** porcentajes.',
          curso, { a: 300, b: 0, c: 0, on: -1, nota: 'dos cambios seguidos' }, 195, [
            ['Primer cambio: de 300 sube a 600. La diferencia es 300.', { b: 600, on: 1, nota: 'subió 300' }, '$600 - 300 = 300$'],
            ['El porcentaje compara esa diferencia con lo de antes de ese paso: 300.', { on: 0, nota: 'antes: 300' }],
            ['300 ÷ 300 es 1, y 1 por 100 son 100 %. Subió el 100 %.', { on: 1, nota: '+100 %' }, '$1 \\cdot 100 = 100$'],
            ['Segundo cambio: de 600 baja a 300. Ahora lo de antes es 600.', { c: 300, on: 1, nota: 'antes: 600' }],
            ['La diferencia es la misma, 300. Y 300 ÷ 600 es 0.5.', { on: 2, nota: 'bajó 300' }, '$300 \\div 600 = 0.5$'],
            ['0.5 por 100 son 50: bajó el 50 %. Igual diferencia, otro porcentaje.', { nota: '−50 %' }, '$0.5 \\cdot 100 = 50$'],
          ], 'Porcentaje de cambio: diferencia ÷ lo de antes · 100. En cada paso, lo de antes es otro.'),
        casillas('Un número pasa de **20** a **50** y después vuelve a **20**. Pon cada cambio.',
          [['20 → 50', '+150 %'], ['50 → 20', '−60 %']], ['+150 %', '−60 %', '+60 %', '−150 %', '+30 %', '−30 %'],
          'En los dos pasos la diferencia es la misma; cambia el número entre el que divides.', '30 ÷ 20 son 150 % de subida; 30 ÷ 50 son 60 % de bajada.')],
      ['Paso a paso: la línea que sube',
        mira('Una **gráfica de línea** une con rectas los datos de varios meses. Cada pedazo entre dos puntos es un **tramo**.',
          linea([50, 60, 90, 130]), { on: -1, nota: 'cuatro meses, tres tramos' }, 206, [
            ['Los puntos son los datos: 50, 60, 90 y 130 visitas.', {}],
            ['Tramo 1: de 50 a 60 sube 10. Sobre 50, eso es el 20 %.', { on: 0, nota: '10 sobre 50: 20 %' }, '$\\tfrac{10}{50} = 20\\,\\%$'],
            ['Tramo 2: de 60 a 90 sube 30. Sobre 60 es la mitad: 50 %.', { on: 1, nota: '30 sobre 60: 50 %' }, '$\\tfrac{30}{60} = 50\\,\\%$'],
            ['Tramo 3: de 90 a 130 sube 40, la subida más grande en unidades.', { on: 2, nota: 'sube 40' }],
            ['Pero 40 sobre 90 es casi 44 %: menos que el 50 % del tramo 2.', { nota: '40 sobre 90: casi 44 %' }, '$\\tfrac{40}{90} \\approx 44\\,\\%$'],
            ['En porcentaje gana el tramo 2. Divide cada subida entre su punto de partida.', { on: 1, nota: 'gana el tramo 2' }],
          ], 'El tramo más empinado en unidades no siempre es el que más creció en porcentaje.'),
        toca('Cuatro meses: **80, 120, 50 y 80** visitas. Toca el tramo que más **creció en porcentaje**.', ['De 80 a 120', 'De 120 a 50', 'De 50 a 80'], 2,
          'Solo sirven los tramos que suben. Divide cada subida entre el número donde empieza.', '40 sobre 80 es 50 %; 30 sobre 50 es 60 %: gana el último.')],
      ],
      'La torta': [['Paso a paso: de la tabla a la torta',
        mira('En una cafetería pidieron arroz **100** personas, pasta **70** y sopa **30**. ¿Qué porcentaje y qué sector le toca a la sopa?',
          tablero([['total', '100 + 70 + 30 = 200'], ['la parte', '30 ÷ 200 = 0.15'], ['porcentaje', '0.15 · 100 = 15 %', 'fg'], ['sector', '0.15 · 360 = 54°', 'fo']]),
          { f: 0, t: 'almuerzos: 100, 70 y 30', r: '' }, 232, [
            ['Primero el total: todas las personas juntas son 200.', { f: 1 }, '$100 + 70 + 30 = 200$'],
            ['La sopa es una parte: 30 de 200. Dividiendo sale 0.15.', { f: 2 }, '$\\tfrac{30}{200} = 0.15$'],
            ['Por 100 el punto pasa dos lugares: es el 15 %.', { f: 3 }, '$0.15 \\cdot 100 = 15$'],
            ['El sector es esa misma parte de la vuelta, que mide 360°.', { f: 4 }],
            ['Truco: 15 · 360 son 5 400; con dos lugares tras el punto quedan 54°.', { r: '5 400 con dos decimales: 54' }, '$0.15 \\cdot 360 = 54$'],
            ['No pongas 30°: 30 son personas y los grados salen de 360.', { r: 'personas no son grados' }],
          ], 'Total, parte ÷ total, por 100 para el porcentaje y por 360 para los grados.'),
        casillas('Votaron **54** por fútbol, **48** por baile y **18** por ajedrez. Halla el total y lo del **baile**.',
          [['total de votos', '120'], ['porcentaje del baile', '40 %'], ['sector del baile', '144°']], ['120', '40 %', '144°', '48 %', '48°', '100'],
          'Suma los tres. Después divide 48 entre ese total y saca esa parte de 360°.', '48 de 120 es 0.4: el 40 %, y 0.4 · 360 = 144°.')],
      ],
      'Más difícil: la forma y el punto de partida': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al leer tablas y gráficas. Míralos despacio.',
          errores, cuatro([['cada raya vale 1', 'mirar el eje'], ['dividir entre «después»', 'dividir entre «antes»'], ['subió 15: es 15 %', '15 de 50: es 30 %'], ['45 personas son 45°', '45 de 180 son 90°']]), 196, [
            ['Error 1: suponer que cada raya vale 1. Lee los números del eje.', { f1: 1 }],
            ['Error 2: dividir el cambio entre el valor final. Va entre el de antes.', { f2: 1 }],
            ['«Variación porcentual» es el cambio en %: de 120 a 66 es −54 ÷ 120 = −45 %.', {}, '$\\tfrac{-54}{120} = -45\\,\\%$'],
            ['Error 3: tomar unidades como porcentaje. De 50 a 65 sube 15, que es 30 %.', { f3: 1 }, '$\\tfrac{15}{50} = 30\\,\\%$'],
            ['Error 4: creer que personas son grados. 45 de 180 son un cuarto: 90°.', { f4: 1 }, '$360 \\div 4 = 90$'],
            ['Antes de marcar, pregunta: ¿cuánto había antes? ¿Cuál es el total?', {}],
          ], 'Mira el eje, divide entre lo de antes y no confundas unidades, porcentajes ni grados.'),
        casillas('Datos: **300, 240 y 270**. Aparte: **42 de 120** personas van en bus. Pon cada resultado.',
          [['cambio de 240 a 270', '+12.5 %'], ['grados de 42 en 120', '126°']], ['+12.5 %', '126°', '+30 %', '+11.1 %', '42°', '−12.5 %'],
          'El cambio se divide entre el valor de partida. Los grados son esa parte de 360.', '30 ÷ 240 es 12.5 %, y 42 ÷ 120 = 0.35, que de 360 son 126°.')],
      ],
    },
    previo: {
      'Cambio y porcentaje': [['Antes: más, menos y casi',
        mira('Un **cambio** compara dos momentos: lo de **antes** y lo de **ahora**. Se escribe con un signo delante.',
          cambio, { a: 30, b: 30, hi: 40, st: 10, nota: 'antes y ahora: 30' }, 195, [
            ['Una cuerda para saltar vale 30 mil pesos, antes y ahora.', {}],
            ['Si sube a 39, el cambio se escribe +9: nueve de más.', { b: 39, nota: '+9' }, '$39 - 30 = 9$'],
            ['Si baja a 21, se escribe −9: nueve de menos.', { b: 21, nota: '−9' }, '$21 - 30 = -9$'],
            ['En porcentaje igual: −30 % quiere decir que bajó 30 de cada 100.', { nota: '−30 %' }, '$\\tfrac{9}{30} = 30\\,\\%$'],
            ['Y +30 % quiere decir que subió esa misma parte de lo de antes.', { b: 39, nota: '+30 %' }],
            ['El signo ≈ se lee «es casi»: 100 ÷ 3 sigue sin acabar, y es ≈ 33.', { nota: '≈ se lee «es casi»' }, '$100 \\div 3 \\approx 33$'],
            ['El punto separa lo entero de las partes: 0.5 es media unidad y 0.25, un cuarto.', { nota: '0.5 es la mitad' }, '$0.5 = \\tfrac{1}{2}$'],
          ], 'El signo + indica subida, el − bajada y ≈ un valor aproximado.'),
        casillas('Escribe cada cambio con su signo.', [['de 70 a 55', '−15'], ['de 45 a 63', '+18']], ['−15', '+18', '+15', '−18', '125'],
          'Resta los dos números y decide si subió o bajó.', 'De 70 a 55 baja 15; de 45 a 63 sube 18.')],
      ],
      'La torta': [['Antes: la vuelta y los grados',
        mira('Una **gráfica circular**, o **torta**, es un círculo partido en pedazos. Cada pedazo se llama **sector**.',
          vuelta, { g: 60, n: 'un sector' }, 200, [
            ['Un sector sale del centro, como una tajada de torta.', {}],
            ['Lo abierto que está se mide en grados. Su signo es una bolita: °.', { g: 120, n: 'grados: °' }],
            ['Si el sector se abre por completo, da la vuelta entera: 360°.', { g: 360, n: 'vuelta completa' }, '$\\text{vuelta} = 360^\\circ$'],
            ['Media vuelta es 360 entre 2: son 180°.', { g: 180, n: 'media vuelta' }, '$360 \\div 2 = 180$'],
            ['Un cuarto de vuelta es 360 entre 4: son 90°.', { g: 90, n: 'un cuarto' }, '$360 \\div 4 = 90$'],
            ['El círculo entero representa el total de los datos; cada sector, una parte.', { g: 135, n: 'una parte del total' }],
          ], 'La vuelta completa mide 360° y representa todo; un sector es una parte.'),
        casillas('Calcula cuántos grados mide cada pedazo.',
          [['vuelta ÷ 3', '120°'], ['vuelta ÷ 6', '60°'], ['tres cuartos de vuelta', '270°']], ['120°', '60°', '270°', '180°', '36°', '300°'],
          'La vuelta mide 360. Para tres cuartos, halla un cuarto y tómalo tres veces.', '360 ÷ 3 = 120, 360 ÷ 6 = 60 y 3 · 90 = 270.')],
      ],
    },
    practica: {
      'Paso a paso: leer entre las rayas': ['lee-escala'],
      'Paso a paso: dibujar una tabla': ['pasa-tabla'],
      'Paso a paso: una barra que baja': ['barra-baja'],
      'Paso a paso: subir y volver': ['ida-vuelta-porciento'],
      'Paso a paso: la línea que sube': ['mayor-tramo'],
      'Paso a paso: de la tabla a la torta': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Leer la escala, dibujar barras, medir cambios sobre lo de antes y repartir los 360° de la torta.',
  });

  // ============================================================================================ 2 · promedio, mediana y moda
  const noches = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    [8, 6, 10].forEach((d, i) => { h += caja(K, 30 + i * 100, 40, 80, 46, String(d), v.on === i ? 'fg' : 'fa', 'b') + K.t(70 + i * 100, 104, `noche ${i + 1}`, 's tm'); });
    return h + K.t(170, 136, v.r, 'b') + K.t(170, 164, v.n, 's tg');
  };
  // Barras con una línea movible l: en naranja lo que sobra por encima y punteado lo que falta por debajo.
  const nivel = (vals, hi, st, cuenta) => (v, K) => {
    const w = 250 / vals.length, Y = x => Y0 - x / hi * H;
    let h = barras({}, K, { vals, hi, st, rot: vals.map(String), on: -1 }), s = 0, f = 0;
    vals.forEach((x, i) => {
      const px = 74 + i * w, ancho = w - 16;
      if (x > v.l) { s += x - v.l; h += K.r(px, Y(x), ancho, Y(v.l) - Y(x), 'ff', 3); }
      else { f += v.l - x; h += K.r(px, Y(v.l), ancho, Y(x) - Y(v.l), 'fn d', 3); }
    });
    h += K.l(60, Y(v.l), 320, Y(v.l), 'lg gr');
    return h + (cuenta ? K.t(190, 20, `línea ${ent(v.l)}: sobra ${ent(s)}, falta ${ent(f)}`, 's tg') : K.t(190, 20, 'busca el nivel parejo', 's tm'));
  };
  // Tarjetas que se ordenan (o de 0 a 1), con h = datos resaltados desde la izquierda y x = parejas de las puntas tachadas.
  const tarjetas = datos => {
    const orden = datos.map((d, i) => [d, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(z => z[1]);
    const puesto = datos.map((_, i) => orden.indexOf(i)), n = datos.length, x0 = 170 - (n - 1) * 31;
    return (v, K) => {
      let h = K.t(170, 22, v.t, 'ta');
      datos.forEach((d, i) => {
        const x = x0 + 62 * K.lerp(i, puesto[i], v.o), medio = (v.x || 0) > 1.5 && puesto[i] === (n - 1) / 2;
        const menor = (v.h || 0) > 0.5 && puesto[i] < ent(v.h);
        h += caja(K, x - 26, 48, 52, 46, String(d), medio ? 'fo' : menor ? 'fg' : 'fa', 'b');
      });
      for (let k = 0; k < 2; k++) for (const p of [k, n - 1 - k]) h += K.f(clip((v.x || 0) - k), K.l(x0 + 62 * p - 24, 92, x0 + 62 * p + 24, 50, 'lf gr'));
      return h + K.t(170, 126, v.r, 'b') + K.t(170, 154, v.s, 's tg');
    };
  };
  const decimos = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + i * 30, 40, 28, 34, 'fc', 4) + K.f(clip(v.k - i), K.r(20 + i * 30, 40, 28, 34, 'fA', 4));
    h += K.t(20, 94, '0 %', 's tm', 'start') + K.t(320, 94, '100 %', 's tm', 'end');
    return h + K.t(170, 124, v.r, 'b') + K.t(170, 152, v.s, 's tg');
  };

  xpDetalla('icf-ma-datos-2', {
    antes: [
      ['Desde cero: una lista de datos',
        mira('Empecemos desde cero. Un **dato** es un número que anota algo. Varios datos seguidos forman una **lista**.',
          noches, { on: -1, t: 'páginas leídas', r: '', n: '' }, 180, [
            ['Una niña anotó las páginas que leyó en tres noches: 8, 6 y 10.', {}],
            ['Cada número es un dato. El de la primera noche es 8.', { on: 0, r: 'un dato: 8' }],
            ['Contar no es sumar. Si contamos los datos, hay 3.', { on: -1, r: 'cuántos datos: 3' }],
            ['El signo + se lee «más» y junta: en total leyó 24 páginas.', { r: '8 + 6 + 10 = 24', n: '+ junta' }, '$8 + 6 + 10 = 24$'],
            ['El signo ÷ se lee «entre» y reparte: 24 entre 3 noches son 8.', { r: '24 ÷ 3 = 8', n: '÷ reparte' }, '$24 \\div 3 = 8$'],
            ['El punto · se lee «por» y comprueba: 3 noches de 8 son 24.', { r: '3 · 8 = 24', n: '· repite' }, '$3 \\cdot 8 = 24$'],
            ['La raya de fracción también divide: 24 sobre 3 vale lo mismo que 24 ÷ 3.', { r: '24/3 = 8', n: 'la raya también divide' }, '$\\tfrac{24}{3} = 8$'],
          ], 'Dato, lista, cuántos son y cuánto suman: con eso se calculan todos los resúmenes.'),
        casillas('En la lista **7, 5, 9 y 7**, completa.',
          [['cuántos datos hay', '4'], ['cuánto suman', '28'], ['suma ÷ cuántos son', '7']], ['4', '28', '7', '9', '5'],
          'Primero cuenta los números. Luego júntalos y al final reparte esa suma.', 'Son 4 datos, suman 28 y 28 ÷ 4 = 7.')],
    ],
    luego: {
      'Repartir parejo': [['Paso a paso: poner la línea',
        mira('El promedio se puede ver como una **línea** pareja: lo que **sobra** por encima alcanza justo para lo que **falta** abajo.',
          nivel([12, 4, 10, 6], 14, 2, true), { l: 3 }, 195, [
            ['Cuatro cestas tienen 12, 4, 10 y 6 naranjas. Busquemos la línea del promedio.', {}],
            ['En 6 sobran 10 naranjas y solo faltan 2. La línea está muy baja.', { l: 6 }],
            ['En 10 sobran 2, pero faltan 10. Ahora está muy alta.', { l: 10 }],
            ['En 8 sobran 4 y 2, y faltan 4 y 2. Quedan iguales.', { l: 8 }, '$4 + 2 = 4 + 2$'],
            ['La cuenta lo confirma: las cuatro cestas suman 32 naranjas.', {}, '$12 + 4 + 10 + 6 = 32$'],
            ['Y 32 entre 4 cestas son 8: ese es el promedio.', {}, '$32 \\div 4 = 8$'],
          ], 'La línea del promedio deja igual lo que sobra arriba y lo que falta abajo.'),
        xpHaz('hoja', 'Así puso alguien la línea del promedio de **2, 9, 4 y 13**, y lo que sobra no llena lo que falta. Toca el paso que tiene el error.',
          { modo: 'toca', figura: { alto: 195, alt: 'Barras de 2, 9, 4 y 13 con una línea en 8: arriba sobran 6 y abajo faltan 10.', dib: K => nivel([2, 9, 4, 13], 14, 2, true)({ l: 8 }, K) },
            letras: ['A', 'B', 'C'], meta: [0], paras: [['Juntas, las barras suman 2 + 9 + 4 + 13 = 32.'], ['Son 4 barras, así que la suma se reparte entre 4.'], ['El promedio es 32 ÷ 4 = 8: la línea va en 8.']], pista: 'Rehaz cada paso con tu propia cuenta y compáralo con el que está escrito.' },
          'La suma es 28, no 32. Con 28 ÷ 4 = 7, lo que sobra arriba llena justo lo que falta abajo.')],
      ['Paso a paso: el dato que falta',
        mira('Hay tres datos, **11, 8 y 14**, y falta uno. Se quiere que el **promedio** de los cuatro sea **12**.',
          tablero([['deben sumar', '4 · 12 = 48'], ['ya hay', '11 + 8 + 14 = 33'], ['falta', '48 − 33 = 15', 'fg'], ['comprobar', '48 ÷ 4 = 12', 'fo']]),
          { f: 0, t: '11, 8, 14 y uno más', r: '' }, 232, [
            ['No conocemos el cuarto dato, pero sí el promedio que debe salir.', { r: 'meta: promedio 12' }],
            ['Promedio 12 con 4 datos significa que entre todos suman 4 veces 12.', { f: 1, r: 'el truco: pensar en la suma' }, '$4 \\cdot 12 = 48$'],
            ['Los tres datos que ya están suman 33.', { f: 2, r: '' }, '$11 + 8 + 14 = 33$'],
            ['Lo que falta es la diferencia entre 48 y 33: son 15.', { f: 3 }, '$48 - 33 = 15$'],
            ['Comprueba: con el 15 la suma es 48, y 48 entre 4 da 12.', { f: 4 }, '$33 + 15 = 48$'],
            ['El dato que falta no tiene que ser igual al promedio: aquí es mayor.', { r: 'falta 15, no 12' }],
          ], 'Dato que falta = promedio deseado · cuántos datos, menos lo que ya suman los otros.'),
        casillas('Van **20, 14, 17 y 25** puntos y falta una partida. ¿Cuánto debe sacar para que el **promedio** de las cinco sea **18**? Completa.',
          [['lo que deben sumar las 5', '90'], ['lo que ya suman las 4', '76'], ['la última partida', '14']], ['90', '76', '14', '18', '72', '16'],
          'Calcula cuánto deben sumar cinco datos y réstale lo que ya suman cuatro.', '5 · 18 = 90 y ya hay 76: falta 14.')],
      ],
      'El del centro y el que más sale': [['Paso a paso: el centro de muchos',
        mira('Cinco barrios recogieron **38, 25, 41, 25 y 33** bolsas. Hallemos la **mediana** sin afán.',
          tarjetas([38, 25, 41, 25, 33]), { o: 0, x: 0, t: 'bolsas por barrio', r: '', s: '' }, 170, [
            ['Así, revueltos, el del medio todavía no dice nada.', {}],
            ['Se ordenan de menor a mayor. El 25 está dos veces y se escribe dos veces.', { o: 1, r: 'ordenados' }],
            ['Tacha uno de cada punta: el primero y el último.', { x: 1, r: 'una pareja menos' }],
            ['Tacha otra pareja de las puntas. Queda un solo dato en el medio.', { x: 2, r: 'queda el del centro' }],
            ['Ese es 33: la mediana, con dos datos a cada lado.', { r: 'mediana: 33' }, '$\\text{mediana} = 33$'],
            ['Sin ordenar, el del medio era 41, y estaría mal.', { s: 'primero ordenar' }],
            ['Con 7 datos es igual: se tachan 3 parejas y queda el cuarto.', { s: 'con 7 datos: el cuarto' }],
          ], 'Ordena sin saltarte los repetidos y toma el dato que deja la misma cantidad a cada lado.'),
        xpHaz('fichas', 'Ordena de menor a mayor **12, 7, 19, 7 y 15**, y pon abajo la **mediana**.',
          { slots: [...[0, 1, 2, 3, 4].map(i => ({ x: 36 + i * 67, y: 30, w: 60 })), { x: 170, y: 100, w: 90, et: 'mediana' }],
            fichas: ['12', '7', '19', '7', '15', '12', '19'], meta: ['7', '7', '12', '15', '19', '12'], alto: 160, pista: 'El menor se repite. La mediana es el tercero de la fila ya ordenada.' },
          'Ordenados: 7, 7, 12, 15, 19. El tercero, 12, es la mediana.')],
      ['Paso a paso: tres resúmenes',
        mira('Seis estudiantes tardan **9, 4, 12, 4, 13 y 6** minutos en llegar. Hallemos **promedio, mediana y moda**.',
          tablero([['promedio', '48 ÷ 6 = 8'], ['ordenados', '4, 4, 6, 9, 12, 13'], ['mediana', '(6 + 9) ÷ 2 = 7.5', 'fg'], ['moda', '4, sale dos veces', 'fo']]),
          { f: 0, t: '9, 4, 12, 4, 13, 6', r: '' }, 232, [
            ['Para el promedio, suma los seis: 48. Reparte entre 6 y da 8.', { f: 1 }, '$48 \\div 6 = 8$'],
            ['Para la mediana, primero se ordenan de menor a mayor.', { f: 2 }],
            ['Seis es un número par: en el centro quedan dos datos, 6 y 9.', { r: 'dos en el centro: 6 y 9' }],
            ['Los paréntesis ( ) dicen qué se hace primero: aquí, sumar 6 y 9.', { r: '6 + 9 = 15' }, '$6 + 9 = 15$'],
            ['Después se parte en dos: 15 ÷ 2 es 7.5. Esa es la mediana.', { f: 3, r: '15 ÷ 2 = 7.5' }, '$(6 + 9) \\div 2 = 7.5$'],
            ['La moda es el dato que más sale: el 4, dos veces.', { f: 4, r: 'tres respuestas distintas' }],
          ], 'Con cantidad par, la mediana está a mitad de camino entre los dos datos del centro.'),
        casillas('Datos: **10, 3, 5, 14, 3 y 7**. Completa.',
          [['promedio', '7'], ['mediana', '6'], ['moda', '3']], ['7', '6', '3', '42', '5', '14'],
          'Suma y divide; luego ordena y mira los dos del centro; al final busca el repetido.', 'Suman 42: promedio 7. Ordenados 3, 3, 5, 7, 10, 14: mediana 6 y moda 3.')],
      ],
      'El dato que jala y el que pesa': [['Paso a paso: qué cambia y qué no',
        mira('En la lista **4, 4, 4, 9, 14** el primer 4 se copió como **44**. Revisemos **uno por uno** qué resultados cambian.',
          tablero([['suma', 'era 35 y ahora 75', 'ff'], ['promedio', 'era 7 y ahora 15', 'ff'], ['mediana', 'era 4 y ahora 9', 'ff'], ['moda', 'era 4 y sigue 4', 'fo']]),
          { f: 0, t: 'un 4 se copió como 44', r: '' }, 232, [
            ['La lista nueva, ya ordenada, es 4, 4, 9, 14 y 44.', { r: 'ordenar la lista nueva' }],
            ['La suma usa todos los datos: pasa de 35 a 75. Cambia.', { f: 1, r: '' }, '$4 + 4 + 9 + 14 + 44 = 75$'],
            ['El promedio sale de la suma: de 7 pasa a 15. También cambia.', { f: 2 }, '$75 \\div 5 = 15$'],
            ['La mediana era 4. El dato saltó al otro lado del centro y ahora es 9.', { f: 3 }],
            ['La moda mira el repetido: el 4 todavía sale dos veces.', { f: 4 }],
            ['Si el dato cambiado sigue del mismo lado del centro, la mediana no se mueve.', { r: 'mira de qué lado queda' }],
          ], 'La suma y el promedio usan todos los datos; la mediana y la moda se revisan en la lista nueva.'),
        xpHaz('fichas', 'En **5, 8, 8, 11, 18** el 18 se copió como **38**. Pon el **promedio** y la **mediana** de la lista nueva.',
          { slots: [{ x: 110, y: 46, w: 90, et: 'promedio' }, { x: 230, y: 46, w: 90, et: 'mediana' }], fichas: ['14', '8', '10', '11', '70'], meta: ['14', '8'], alto: 96,
            pista: 'Suma otra vez los cinco datos. Para el centro, mira si el 38 cambió de lado.' },
          'Suman 70: promedio 14, antes era 10. La mediana sigue en 8.')],
      ],
      'Más difícil: juntar dos grupos': [['Paso a paso: escribir la solución',
        mira('Seis viajes duran **25, 40, 25, 30, 25 y 35** minutos. Escribamos la solución completa. «**Media**» es otro nombre del promedio.',
          tablero([['ordenados', '25, 25, 25, 30, 35, 40'], ['media', '180 ÷ 6 = 30'], ['mediana', '(25 + 30) ÷ 2 = 27.5', 'fg'], ['moda', '25, sale tres veces', 'fo']]),
          { f: 0, t: 'minutos de seis viajes', r: '' }, 232, [
            ['Primer renglón: la lista ordenada, de menor a mayor.', { f: 1 }],
            ['Segundo renglón: la suma es 180, y entre 6 viajes la media es 30.', { f: 2 }, '$180 \\div 6 = 30$'],
            ['El 3.º y el 4.º, o sea tercero y cuarto, están en el centro.', { r: 'centro: 25 y 30' }],
            ['La mediana es la mitad de su suma: 55 ÷ 2 = 27.5.', { f: 3, r: '' }, '$55 \\div 2 = 27.5$'],
            ['Si fueran 8 datos, los del centro serían el 4.º y el 5.º.', { r: 'con 8 datos: 4.º y 5.º' }],
            ['Último renglón: la moda es 25, porque sale tres veces.', { f: 4, r: '' }],
            ['La media, 30, quedó sobre la mediana: los viajes largos la jalan.', { r: 'media 30, mediana 27.5' }],
          ], 'Orden fijo: ordenar, hallar la media, ubicar el centro y buscar el repetido.'),
        casillas('Ya ordenados: **12, 12, 12, 14, 18, 20, 20, 28**. Completa.',
          [['suma', '136'], ['media', '17'], ['mediana', '16'], ['moda', '12']], ['136', '17', '16', '12', '14', '20'],
          'Son ocho datos: la mediana está entre el cuarto y el quinto.', '136 ÷ 8 = 17; (14 + 18) ÷ 2 = 16; el 12 sale tres veces.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con promedio, mediana y moda.',
          errores, cuatro([['mediana sin ordenar', 'ordenar primero'], ['no contar los ceros', 'el cero es un dato'], ['promediar promedios', 'sumar los totales'], ['aportes ÷ 3', 'aportes sumados']]), 196, [
            ['Error 1: tomar el del medio de una lista sin ordenar.', { f1: 1 }],
            ['Error 2: saltarse un dato que vale cero. También cuenta.', { f2: 1 }],
            ['Error 3: promediar los promedios de grupos con distinto tamaño.', { f3: 1 }],
            ['Error 4: dividir los aportes de una nota con pesos. Solo se suman.', { f4: 1 }],
            ['Notas 3.0, 4.0 y 4.4 con pesos 20, 30 y 50 %: aportan 0.6, 1.2 y 2.2.', {}, '$0.5 \\cdot 4.4 = 2.2$'],
            ['La definitiva es la suma de los aportes: 4.0.', {}, '$0.6 + 1.2 + 2.2 = 4.0$'],
            ['Dividida entre 3 daría cerca de 1.3, menor que todas las notas. Imposible.', {}],
          ], 'Con pesos que suman 100 %, la nota es la suma de los aportes y queda entre las notas.'),
        casillas('Un trabajo, **4.5**, vale el **60 %**; una exposición, **2.5**, vale el **40 %**.',
          [['aporte del trabajo', '2.7'], ['aporte de la exposición', '1.0'], ['nota definitiva', '3.7']], ['2.7', '1.0', '3.7', '3.5', '1.85', '7.0'],
          'Multiplica cada nota por su peso en decimal. Después junta los aportes.', '0.6 · 4.5 = 2.7 y 0.4 · 2.5 = 1.0: la nota es 3.7.')],
      ],
    },
    previo: {
      'El dato que jala y el que pesa': [['Antes: porcentajes y decimales',
        mira('Pronto habrá notas con **peso**. Repasemos: **%** significa «de cada cien» y se puede escribir con punto, como **decimal**.',
          decimos, { k: 0, t: 'una barra en 10 trozos', r: '', s: '' }, 170, [
            ['La barra entera es el 100 %. Cada trozo vale el 10 %.', { r: 'un trozo: 10 %' }],
            ['El 30 % son tres trozos: 30 de cada 100.', { k: 3, r: '30 %' }, '$30\\,\\% = \\tfrac{30}{100}$'],
            ['Como decimal se escribe 0.3: tres décimas, la misma parte.', { r: '30 % = 0.3' }, '$30\\,\\% = 0.3$'],
            ['El peso es cuánto vale algo en la nota. Aquí, un quiz que pesa 30 %.', { s: 'peso del quiz: 30 %' }],
            ['Si en el quiz sacas 4.0, multiplica: 3 · 40 son 120, con dos decimales 1.20.', { r: '0.3 · 4.0 = 1.2' }, '$0.3 \\cdot 4.0 = 1.2$'],
            ['Ese 1.2 es el aporte: lo que el quiz pone en la nota final.', { s: 'aporte del quiz: 1.2' }],
          ], 'El aporte de una nota es su peso, escrito como decimal, por la nota.'),
        casillas('Completa las tres cuentas.',
          [['20 % como decimal', '0.2'], ['0.2 · 4.5', '0.9'], ['0.5 · 3.0', '1.5']], ['0.2', '0.9', '1.5', '2.0', '9', '0.02'],
          'Un porcentaje se divide entre 100. Al multiplicar, cuenta los lugares tras el punto.', '20 % = 0.2; 0.2 · 4.5 = 0.9 y 0.5 · 3.0 = 1.5.')],
      ],
      'El del centro y el que más sale': [['Antes: poner en orden',
        mira('**Ordenar de menor a mayor** es poner primero el número más pequeño y de último el más grande.',
          tarjetas([14, 9, 21, 9]), { o: 0, h: 0, t: 'cuatro datos', r: '', s: '' }, 170, [
            ['Estos son los datos como llegaron: 14, 9, 21 y 9.', {}],
            ['Se busca el menor. Aquí es el 9.', { h: 1, r: 'el menor: 9' }],
            ['El 9 aparece dos veces: los dos van primero, uno al lado del otro.', { o: 1, h: 2, r: 'los dos 9 primero' }],
            ['De los que quedan va el 14, y de último el 21.', { h: 0, r: '9, 9, 14, 21' }],
            ['Cuenta al final: había 4 datos y en la fila deben quedar 4.', { s: 'ninguno se pierde' }],
          ], 'Al ordenar no se borra ni se junta ningún dato, aunque esté repetido.'),
        xpHaz('fichas', 'Ordena de menor a mayor **30, 18, 25 y 18**.',
          { slots: [0, 1, 2, 3].map(i => ({ x: 62 + i * 72, y: 34, w: 62 })), fichas: ['25', '18', '30', '18'], meta: ['18', '18', '25', '30'], alto: 70,
            pista: 'Empieza por el más pequeño. Si está repetido, van sus dos fichas.' },
          'Quedan 18, 18, 25 y 30: cuatro datos entraron y cuatro salen.')],
      ],
    },
    practica: {
      'Paso a paso: poner la línea': ['nivela-linea'],
      'Paso a paso: el dato que falta': ['dato-para-promedio'],
      'Paso a paso: el centro de muchos': ['ordena-centro'],
      'Paso a paso: tres resúmenes': ['centros-par'],
      'Paso a paso: qué cambia y qué no': ['dato-exagerado'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Repartir parejo, completar sumas, ordenar para el centro, ver qué cambia y sumar aportes con peso.',
  });

  // ============================================================================================ 3 · muestras y conclusiones
  const ventas = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 50, st: 10, rot: ['A', 'B'], on: v.on, nota: v.nota });
  // Dos barras que arrancan en el número p (el piso): lo que se dibuja de cada una es su dato menos el piso.
  const corte = (v, K) => {
    const a = v.a, b = v.b, alto = x => 100 * (x - v.p) / (b - v.p);
    let h = K.t(170, 20, v.t, 'ta') + K.l(60, 36, 60, 150, 'lm') + K.l(60, 150, 310, 150, 'lm') + K.t(52, 136, 'piso', 's tm', 'end') + K.t(52, 154, ent(v.p), 's tg', 'end');
    [[a, 90, 'A', 'fa'], [b, 210, 'B', 'fA']].forEach(([x, px, n, tono]) => {
      h += K.r(px, 150 - alto(x), 60, alto(x), tono, 3) + K.t(px + 30, 142 - alto(x), `${n}: ${x}`, 's') + K.t(px + 30, 169, `mide ${ent(x - v.p)}`, 's ta');
    });
    return h + K.t(170, 196, v.r, 'tg');
  };
  // Cuatro barras acostadas con su porcentaje y la línea de la meta.
  const meta = (v, K) => {
    let h = K.t(210, 22, 'meta: 70 %', 's tf');
    [['21 de 30', 70], ['26 de 40', 65], ['36 de 48', 75], ['17 de 25', 68]].forEach(([t, pc], i) => {
      const y = 36 + i * 36, f = clip(v.f - i);
      h += K.t(62, y + 17, t, 's', 'end') + K.r(70, y, 200, 24, 'fc', 4) + K.f(f, K.r(70, y, 2 * pc, 24, pc >= 70 ? 'fo' : 'ff', 4) + K.t(278, y + 17, `${pc} %`, 's', 'start'));
    });
    return h + K.l(210, 30, 210, 174, 'lg d') + K.t(170, 196, v.r, 'tg');
  };
  // Dos grupos de distinto tamaño con barras del mismo largo: x y y son los pintados de cada uno.
  const parte = (ta, tb, que) => (v, K) => {
    let h = '';
    [[ta, v.x, 30, 'A'], [tb, v.y, 102, 'B']].forEach(([tot, k, y, n]) => {
      h += K.t(20, y - 8, `grupo ${n}: ${tot} personas`, 's tm', 'start') + K.r(20, y, 300, 28, 'fc', 4) + K.r(20, y, 300 * k / tot, 28, n === 'A' ? 'fa' : 'fg', 4);
      h += K.t(320, y - 8, `${que}: ${ent(k)}`, 's', 'end');
    });
    return h + K.t(170, 160, v.r, 'b') + K.t(170, 186, v.s, 's tg');
  };
  const mezcla = (v, K) => {
    let h = K.t(20, 24, 'el municipio', 's tm', 'start') + K.t(20, 108, 'la muestra: 60 personas', 's tm', 'start'), x = 20;
    [[150, '50 %', 'centro', 'fa', 30], [105, '35 %', 'ladera', 'fg', 21], [45, '15 %', 'vereda', 'ff', 9]].forEach(([w, pc, n, tono, cuantos], i) => {
      h += caja(K, x, 32, w - 2, 32, pc, tono, 's') + K.t(x + w / 2, 82, n, 's');
      const g = v[`g${i + 1}`] || 0;
      h += K.r(x, 116, w - 2, 32, 'fn d', 8) + K.f(g, caja(K, x, 116, w - 2, 32, String(cuantos), tono, 'b'));
      x += w;
    });
    return h + K.t(170, 178, v.r, 'tg');
  };
  const cien = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    const n = ent(v.n);
    for (let i = 0; i < 100; i++) h += K.r(30 + (i % 10) * 13, 34 + Math.floor(i / 10) * 13, 11, 11, i < n ? 'fA' : 'fc', 2);
    return h + K.t(252, 68, v.a, 'b') + K.t(252, 106, v.b, 'b ta') + K.t(252, 144, v.c, 's tg') + K.t(170, 190, v.r, 's tm');
  };

  xpDetalla('icf-ma-datos-3', {
    antes: [
      ['Desde cero: signos para comparar',
        mira('Empecemos desde cero. **Comparar** es mirar dos cantidades y decir en qué se diferencian. Para eso hay unos signos.',
          ventas, { a: 30, b: 36, on: -1, nota: 'panes vendidos' }, 195, [
            ['El puesto A vendió 30 panes y el puesto B, 36.', {}],
            ['El signo − se lee «menos» y da la diferencia: 36 − 30 = 6.', { on: 1, nota: '36 − 30 = 6' }, '$36 - 30 = 6$'],
            ['El signo ÷ se lee «entre» y dice cuántas veces cabe uno en otro.', { nota: '36 ÷ 30 = 1.2' }, '$36 \\div 30 = 1.2$'],
            ['«El doble» es 2 veces, «el triple» 3 veces y «el cuádruple» 4 veces.', { on: -1, nota: 'veces: 2, 3, 4' }],
            ['El signo % es «de cada cien»: 6 de 30 es lo mismo que 20 de 100, el 20 %.', { on: 1, nota: '6 de 30 = 20 de 100' }, '$\\tfrac{6}{30} = \\tfrac{20}{100}$'],
            ['La raya de fracción 6/30 se lee «6 de 30» y también significa dividir.', { nota: '6/30 es 6 ÷ 30' }, '$\\tfrac{6}{30} = 6 \\div 30$'],
            ['Y el signo ≈ quiere decir «casi»: se usa cuando el número se redondea.', { nota: '≈ se lee «casi»' }],
          ], 'Menos da la diferencia, entre da las veces y el porcentaje compara sobre cien.'),
        casillas('Completa cada cuenta.',
          [['35 − 28', '7'], ['36 ÷ 12', '3'], ['el doble de 14', '28']], ['7', '3', '28', '63', '2', '42'],
          'Menos resta, entre cuenta cuántas veces cabe y el doble es dos veces.', '35 − 28 = 7, 36 ÷ 12 = 3 y 2 · 14 = 28.')],
      ['Desde cero: el eje y su piso',
        mira('En una gráfica de **barras**, la regla con números de la izquierda es el **eje**. El número donde empieza lo llamaremos **piso**.',
          ventas, { a: 0, b: 0, on: -1, eje: 0, ray: 0, nota: 'dos datos: 20 y 40' }, 195, [
            ['Cada dato es una barra: entre más alta, más cantidad.', { a: 20, b: 40 }],
            ['El eje es la línea parada. Aquí empieza en 0: ese es su piso.', { eje: 1, nota: 'piso: 0' }],
            ['Las líneas acostadas, las rayas, van de 10 en 10.', { eje: 0, ray: 1, nota: 'rayas de 10 en 10' }],
            ['Con piso 0, cada barra mide exactamente su dato: A mide 20.', { ray: 0, on: 0, nota: 'A mide 20' }],
            ['B mide 40: se ve el doble de alta, y de verdad es el doble.', { on: 1, nota: 'B es el doble de A' }, '$40 \\div 20 = 2$'],
          ], 'Con el eje desde cero, lo que se ve en las barras coincide con los números.'),
        xpHaz('dibujo', 'En una gráfica con piso 0, **A** vale **35** y **B** vale **70**. Sube las dos barras.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 80, st: 20, rot: ['A', 'B'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 35, b: 70 }, alto: 195,
            manijas: [man('a', 0, 2, 80, 5), man('b', 1, 2, 80, 5)], pista: 'Las rayas van de 20 en 20. Mira entre cuáles cae cada número.' },
          '70 queda a la mitad entre 60 y 80, y mide el doble que 35.')],
    ],
    luego: {
      'El eje que engaña': [['Paso a paso: cortar el eje',
        mira('Una cancha se usó **90** horas y otra **96**. Subamos el **piso** hasta que B **parezca 4 veces** A.',
          corte, { a: 90, b: 96, p: 0, t: 'A: 90 horas, B: 96', r: '' }, 208, [
            ['Con piso 0, las dos barras se ven casi iguales.', {}],
            ['Lo que se dibuja de cada barra es su dato menos el piso.', { r: 'alto = dato − piso' }],
            ['Con piso 80, A mide 10 y B mide 16: B ya se nota más alta.', { p: 80, r: '16 no es 4 veces 10' }, '$96 - 80 = 16$'],
            ['Con piso 86, A mide 4 y B mide 10: son 2.5 veces.', { p: 86, r: '10 son 2.5 veces 4' }, '$10 \\div 4 = 2.5$'],
            ['Con piso 88, A mide 2 y B mide 8: B parece 4 veces A.', { p: 88, r: '8 son 4 veces 2' }, '$8 \\div 2 = 4$'],
            ['Los datos nunca cambiaron: la diferencia real sigue siendo 6.', { r: 'solo cambió el dibujo' }],
          ], 'Resta el piso a cada dato y compara esas alturas; prueba pisos hasta lograr las veces pedidas.'),
        xpHaz('dibujo', 'A vale **33** y B vale **45**. Mueve el **piso** hasta que B parezca **5 veces** más alta que A.',
          { dib: (v, K) => corte({ a: 33, b: 45, p: v.p, t: 'A: 33, B: 45', r: '' }, K), v: { p: 0 }, metas: { p: 30 }, alto: 250,
            manijas: [{ k: 'p', min: 0, max: 32, paso: 2, et: 'piso del eje' }], pista: 'Mira lo que mide cada barra: la de B debe ser cinco veces la de A.' },
          'Con piso 30, A mide 3 y B mide 15, que son cinco veces 3.')],
      ['Paso a paso: la diferencia de verdad',
        mira('Este dibujo arranca en **78**. Dos tiendas vendieron **80** y **92** camisetas. ¿Cuánto **más** vendió B?',
          corte, { a: 80, b: 92, p: 78, t: 'eje que empieza en 78', r: '' }, 208, [
            ['A mide 2 y B mide 14: en el dibujo B parece 7 veces A.', { r: 'el dibujo exagera' }],
            ['Para saber cuántas más, se restan los datos: 92 − 80 = 12.', { r: '12 camisetas más' }, '$92 - 80 = 12$'],
            ['Para el porcentaje, esas 12 se comparan con A, lo que vendió A.', { r: '12 sobre 80' }],
            ['12 ÷ 80 es 0.15, y por 100 son 15 %.', { r: '0.15 · 100 = 15' }, '$12 \\div 80 = 0.15$'],
            ['Con el piso en 0 se ve la verdad: B es apenas 15 % más alta.', { p: 0, t: 'eje que empieza en 0', r: 'B: 15 % más que A' }],
            ['«Cuánto más que A» se divide entre A, no entre B ni entre alturas.', { r: 'dividir entre A' }],
          ], 'Unidades de más: resta los datos. Porcentaje más que A: esa resta ÷ A · 100.'),
        casillas('Un eje empieza en 18. El puesto A vendió **20** y el B, **27**.',
          [['unidades que B vendió de más', '7'], ['porcentaje más que A', '35 %']], ['7', '35 %', '9', '26 %', '135 %', '350 %'],
          'Resta los datos, no las alturas del dibujo. Compara esa resta con lo de A.', '27 − 20 = 7 y 7 ÷ 20 = 0.35, es decir, 35 %.')],
      ],
      'Grupos de distinto tamaño': [['Paso a paso: los que llegan a la meta',
        mira('Cuatro equipos anotan aciertos. ¿Cuáles llegan al **70 % o más**? Calculamos el porcentaje de **cada uno**.',
          meta, { f: 0, r: '' }, 208, [
            ['«70 % o más» incluye el 70 justo: tocar la línea ya cuenta.', { r: '70 % también entra' }],
            ['21 de 30: 21 ÷ 30 es 0.7, o sea 70 %. Entra.', { f: 1, r: '21 ÷ 30 = 0.7: entra' }, '$21 \\div 30 = 0.7$'],
            ['26 de 40 son 0.65: es 65 %. Se queda corto.', { f: 2, r: '65 %: no llega' }, '$26 \\div 40 = 0.65$'],
            ['36 de 48 son 0.75: es 75 %. Entra.', { f: 3, r: '75 %: entra' }, '$36 \\div 48 = 0.75$'],
            ['En 17 de 25, multiplica arriba y abajo por 4: 68 de 100.', { f: 4, r: '68 %: no llega' }, '$\\tfrac{17}{25} = \\tfrac{68}{100}$'],
            ['Con 26 aciertos se pierde frente a 21: importa de cuántos intentos son.', { r: 'entran dos equipos' }],
          ], 'Halla el porcentaje de cada grupo y compáralo con la meta; «o más» incluye la meta.'),
        xpHaz('rejilla', 'Toca **todos** los grupos donde aprobaron el **40 % o más**.',
          { f: 2, c: 2, cw: 110, ch: 44, celda: i => ['9 de 20', '14 de 40', '10 de 25', '21 de 60'][i], unoAUno: true, meta: [0, 2], pista: 'Pasa cada pareja a porcentaje y compárala con 40; el 40 justo también entra.' },
          '9 de 20 es 45 % y 10 de 25 es 40 %. Los otros dos son 35 %.')],
      ['Paso a paso: la misma proporción',
        mira('En el grupo A, **14 de 35** van en bicicleta. En el B hay **60**. ¿Cuántos deben ir en bici para la **misma proporción**?',
          parte(35, 60, 'en bici'), { x: 0, y: 0, r: '', s: '' }, 200, [
            ['«Proporción» es qué parte del grupo es: misma proporción, mismo porcentaje.', { x: 14, r: 'A: 14 de 35' }],
            ['En A: 14 ÷ 35 es 0.4, o sea 40 %.', { r: '14 ÷ 35 = 0.4', s: '40 %' }, '$14 \\div 35 = 0.4$'],
            ['En B se saca ese 40 % de 60. El 10 % de 60 son 6.', { r: '10 % de 60 = 6' }, '$60 \\div 10 = 6$'],
            ['Cuatro veces 6 son 24: esos deben ir en bicicleta.', { y: 24, r: 'B: 24 de 60' }, '$4 \\cdot 6 = 24$'],
            ['Las dos barras quedan pintadas hasta el mismo punto.', { s: 'las dos van en 40 %' }],
            ['Trampa: sumar 25 porque B tiene 25 más daría 39, que es el 65 %.', { r: '39 de 60 no es 40 %' }],
          ], 'Saca el porcentaje del primer grupo y aplícalo al tamaño del segundo.'),
        xpHaz('dibujo', 'En el grupo A, **21 de 28** reciclan. En B hay **40**. Mueve hasta tener la **misma proporción**.',
          { dib: (v, K) => parte(28, 40, 'reciclan')({ x: 21, y: v.y, r: '', s: '' }, K), v: { y: 0 }, metas: { y: 30 }, alto: 238,
            manijas: [{ k: 'y', min: 0, max: 40, paso: 1, et: 'reciclan en B' }], pista: 'Piensa qué parte de 28 son 21 y toma esa misma parte de 40.' },
          '21 de 28 son tres cuartos, 75 %; tres cuartos de 40 son 30.')],
      ],
      'La muestra': [['Paso a paso: una muestra con la misma mezcla',
        mira('Un municipio tiene **50 %** de gente en el centro, **35 %** en la ladera y **15 %** en la vereda. Armemos una muestra de **60**.',
          mezcla, { g1: 0, g2: 0, g3: 0, r: '' }, 196, [
            ['La muestra debe tener la misma mezcla que el municipio.', { r: 'mismos porcentajes' }],
            ['Centro: el 50 % es la mitad de 60, o sea 30 personas.', { g1: 1, r: '60 ÷ 2 = 30' }, '$60 \\div 2 = 30$'],
            ['Ladera: el 10 % de 60 es 6, así que el 30 % son 18.', { r: '30 % = 3 · 6 = 18' }, '$3 \\cdot 6 = 18$'],
            ['Falta un 5 %, que es 3. La ladera lleva 18 + 3 = 21.', { g2: 1, r: '18 + 3 = 21' }, '$18 + 3 = 21$'],
            ['Vereda: 15 % es un 10 % más un 5 %: 6 + 3 = 9.', { g3: 1, r: '6 + 3 = 9' }, '$6 + 3 = 9$'],
            ['Comprueba: 30 + 21 + 9 son 60. Tomar 20 de cada zona estaría mal.', { r: '30 + 21 + 9 = 60' }, '$30 + 21 + 9 = 60$'],
          ], 'Aplica cada porcentaje de la población al tamaño de la muestra y revisa que sumen.'),
        casillas('Hay **70 %** en grado 10 y 11, **25 %** en 8 y 9, y **5 %** en otros. La muestra es de **80**.',
          [['70 % de 80', '56'], ['25 % de 80', '20'], ['5 % de 80', '4']], ['56', '20', '4', '70', '25', '5'],
          'El 10 % de 80 son 8; el 25 % es la cuarta parte.', '56 + 20 + 4 = 80: la misma mezcla.')],
      ],
      'Más difícil: lo que sí se concluye': [['Paso a paso: escribir la conclusión',
        mira('¿A la gente de un municipio le gusta leer? Preguntaron en un **club de lectura**: **36 de 40** dijeron que sí.',
          tablero([['como decimal', '36 ÷ 40 = 0.9'], ['porcentaje', '0.9 · 100 = 90 %'], ['de dónde', 'solo del club', 'ff'], ['¿para todos?', 'no se puede', 'ff']]),
          { f: 0, t: '36 de 40 en un club de lectura', r: '' }, 232, [
            ['Primero la cuenta: 36 de 40 como decimal es 0.9.', { f: 1 }, '$36 \\div 40 = 0.9$'],
            ['Multiplicado por 100 queda el porcentaje: 90 % de la muestra.', { f: 2 }, '$0.9 \\cdot 100 = 90$'],
            ['Después pregunta de dónde salió la muestra: solo del club.', { f: 3 }],
            ['Quien va a ese club ya disfruta leer: la muestra está sesgada, o sea cargada.', { r: 'sesgada: cargada a un lado' }],
            ['Entonces el 90 % no sirve para hablar de todo el municipio.', { f: 4, r: '' }],
            ['La cuenta puede estar bien y la conclusión mal: se revisan las dos.', { r: 'revisa cuenta y muestra' }],
          ], 'Primero se calcula el porcentaje; después se mira a quiénes se preguntó antes de generalizar.'),
        casillas('Preguntaron a **20** hinchas en un estadio si les gusta el fútbol: **19** dijeron que sí.',
          [['19 ÷ 20', '0.95'], ['en porcentaje', '95 %'], ['¿vale para toda la ciudad?', 'no']], ['0.95', '95 %', 'no', 'sí', '19 %', '0.19'],
          'Calcula primero. Luego piensa quiénes van a un estadio.', '95 % de esos hinchas; el estadio no representa a la ciudad.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con gráficas, grupos y encuestas.',
          errores, cuatro([['creerle a la altura', 'mirar los números'], ['comparar cantidades', 'comparar porcentajes'], ['grande: sirve siempre', 'que todos puedan salir'], ['inventar la causa', 'solo lo preguntado']]), 196, [
            ['Error 1: comparar alturas sin mirar dónde está el piso del eje.', { f1: 1 }],
            ['Error 2: comparar cantidades cuando los grupos tienen distinto tamaño.', { f2: 1 }],
            ['28 de 35 es 80 % y 33 de 60 es 55 %: gana 28, aunque 33 sea mayor.', {}, '$28 \\div 35 = 0.8$'],
            ['Error 3: creer que una muestra grande sirve aunque esté cargada.', { f3: 1 }],
            ['Error 4: sacar causas, o hablar de gente a la que no se preguntó.', { f4: 1 }],
            ['Antes de marcar: ¿qué porcentaje es?, ¿de quién habla?, ¿qué se preguntó?', {}],
          ], 'Números antes que dibujos, porcentajes entre grupos y conclusiones solo sobre lo preguntado.'),
        casillas('En el taller A aprobaron **31 de 50** y en el B, **17 de 20**. Compara.',
          [['porcentaje de A', '62 %'], ['porcentaje de B', '85 %'], ['taller con mejor resultado', 'B']], ['62 %', '85 %', 'A', 'B', '31 %', '17 %'],
          'Divide los aprobados de cada taller entre su propio total.', '31 ÷ 50 = 62 % y 17 ÷ 20 = 85 %: gana B con menos aprobados.')],
      ],
    },
    previo: {
      'Grupos de distinto tamaño': [['Antes: de la parte al porcentaje',
        mira('Para comparar grupos hay que saber convertir «**tantos de tantos**» en porcentaje. Hay dos caminos.',
          cien, { n: 0, t: '9 de 25', a: '', b: '', c: '', r: '' }, 204, [
            ['Tenemos 9 de 25. La meta es saber cuántos serían de cada 100.', { a: '9 de 25' }],
            ['Camino 1: 25 cabe 4 veces en 100. Multiplica arriba y abajo por 4.', { c: 'por 4' }, '$25 \\cdot 4 = 100$'],
            ['9 por 4 son 36: es 36 de 100, o sea 36 %.', { n: 36, b: '36 %', r: '9 de 25 = 36 de 100' }, '$\\tfrac{9}{25} = \\tfrac{36}{100}$'],
            ['Camino 2, para 7 de 20: divide 7 ÷ 20, que da 0.35.', { n: 0, t: '7 de 20', a: '7 ÷ 20', b: '0.35', c: '', r: '' }, '$7 \\div 20 = 0.35$'],
            ['Y por 100 son 35: pintas 35 cuadritos de 100.', { n: 35, b: '35 %', c: 'por 100', r: '7 de 20 = 35 %' }, '$0.35 \\cdot 100 = 35$'],
          ], 'Porcentaje = parte ÷ total · 100, o llevar la fracción a un total de 100.'),
        casillas('Convierte cada pareja en porcentaje.',
          [['13 de 20', '65 %'], ['11 de 50', '22 %'], ['6 de 8', '75 %']], ['65 %', '22 %', '75 %', '13 %', '11 %', '68 %'],
          'Divide la parte entre el total y multiplica por 100.', '13 ÷ 20 = 0.65, 11 ÷ 50 = 0.22 y 6 ÷ 8 = 0.75.')],
      ],
    },
    practica: {
      'Paso a paso: cortar el eje': ['sube-piso'],
      'Paso a paso: la diferencia de verdad': ['diferencia-real'],
      'Paso a paso: los que llegan a la meta': ['pasan-porciento'],
      'Paso a paso: la misma proporción': ['misma-proporcion'],
      'Paso a paso: una muestra con la misma mezcla': ['muestra-parecida'],
      'Paso a paso: escribir la conclusión': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar el piso del eje, comparar porcentajes, armar muestras parecidas y concluir solo lo preguntado.',
  });
}
