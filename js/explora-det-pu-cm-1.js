// Preuniversitario · pu-cm-1 «Enteros, signos y jerarquía», versión muy detallada (spec 2026-12-01-lecciones-detalladas): para
// quien casi no sabe nada. Antes de cada idea se explica la palabra que la nombra, cada capítulo termina en «tu turno» y los
// ejercicios van intercalados (`practica`). Modelo para las demás lecciones detalladas.
{
  // Edificio con sótanos: el ascensor va al piso v.p (0 es la calle).
  const ascensor = (v, K) => {
    const Y = p => 112 - p * 24;
    let h = K.r(60, Y(3) - 16, 96, 168, 'fn', 6);
    for (let p = -3; p <= 3; p++) h += K.l(60, Y(p) + 8, 156, Y(p) + 8, p === 0 ? 'lg gr' : 'lm') + K.t(48, Y(p) + 5, K.sig(p), p === 0 ? 's tg' : 's tm', 'end');
    h += K.r(86, Y(v.p) - 15, 44, 21, 'fa', 5) + K.t(108, Y(v.p) + 1, K.sig(Math.round(v.p)), 'b');
    return h + K.t(248, 56, v.a || '', 'ta') + K.t(248, 84, v.b || '', 'tg') + K.t(248, Y(0) + 5, 'calle', 's tm') + K.l(170, Y(0) + 8, 320, Y(0) + 8, 'lg gr');
  };
  // Monedas a favor (+1) y vales de deuda (−1): una moneda y un vale juntos se cancelan.
  const monedas = (v, K) => {
    let h = '';
    const a = Math.round(v.a), d = Math.round(v.d), par = Math.min(a, d, Math.round(v.par));
    for (let i = 0; i < a; i++) h += K.f(i < par ? 0.25 : 1, K.c(40 + i * 40, 56, 16, 'fg') + K.t(40 + i * 40, 61, '+1', 's'));
    for (let i = 0; i < d; i++) h += K.f(i < par ? 0.25 : 1, K.r(24 + i * 40, 96, 32, 32, 'ff', 6) + K.t(40 + i * 40, 117, '−1', 's'));
    for (let i = 0; i < par; i++) h += K.l(40 + i * 40, 74, 40 + i * 40, 94, 'la gr');
    return h + K.t(170, 24, v.t || '', 'ta') + K.t(170, 164, v.r || '', 'b');
  };
  // Grupos iguales: v.g filas de v.n bolitas cada una.
  const grupos = (v, K) => {
    let h = '';
    const g = Math.round(v.g), n = Math.round(v.n);
    for (let i = 0; i < g; i++) {
      h += K.r(34, 20 + i * 34, n * 30 + 12, 28, 'fn', 8);
      for (let j = 0; j < n; j++) h += K.c(55 + j * 30, 34 + i * 34, 9, v.neg ? 'ff' : 'fa');
      h += K.t(22, 39 + i * 34, `${i + 1}`, 's tm', 'end');
    }
    return h + K.t(330, 40, v.t || '', 'ta', 'end') + K.t(170, 208, v.r || '', 'b');
  };
  // Potencia como fichas repetidas: v.e copias de v.b (con paréntesis si v.par).
  const copias = (v, K) => {
    const e = Math.round(v.e), W = 62, x0 = 170 - (e * W) / 2;
    let h = K.t(170, 34, v.t || '', 'b ta');
    if (v.fuera) h += K.t(x0 - 8, 101, '−', 'b tf', 'end');
    for (let i = 0; i < e; i++) {
      h += K.r(x0 + i * W + 4, 72, W - 12, 44, v.par ? 'ff' : 'fa', 8) + K.t(x0 + i * W + W / 2 - 2, 101, v.par ? '−2' : '2', 'b');
      if (i) h += K.t(x0 + i * W - 2, 99, '·', 'b');
    }
    return h + K.t(170, 160, v.r || '', 'b tg') + K.t(170, 186, v.n || '', 's tm');
  };

  xpDetalla('pu-cm-1', {
    antes: [
      ['Desde cero: números con signo',
        xpMira('dibujo', 'Empecemos desde cero. ¿Para qué sirve un número con **signo menos**? Mira un edificio.', { dib: ascensor, v: { p: 0, a: '', b: '' }, alto: 200 }, [
          ['Un número sirve para contar: 1 piso, 2 pisos, 3 pisos.', { p: 0, a: 'contar: 1, 2, 3' }],
          ['La calle es el punto de partida. La llamamos piso 0.', { b: 'la calle es el 0' }],
          ['Si el ascensor sube 3 pisos desde la calle, llega al piso 3.', { p: 3, a: 'sube 3', b: 'piso 3' }],
          ['Pero este edificio tiene sótanos. Bajando 2 desde la calle, ¿qué piso es?', { p: -2, a: 'baja 2', b: '¿qué piso?' }],
          ['Se llama piso menos 2, y se escribe −2. El signo dice: está debajo del 0.', { b: 'piso −2' }],
          ['Entonces +3 y −3 miden lo mismo, 3 pisos, pero en sentidos contrarios.', { p: -3, a: '+3 arriba', b: '−3 abajo' }],
        ], 'El signo dice de qué lado del 0 está el número: sin signo o con +, arriba; con −, debajo.'),
        xpHaz('casillas', 'Un buzo baja 4 metros bajo el mar y una cometa sube 4 metros sobre él. El mar es el 0. ¿Qué número le toca a cada uno?',
          { filas: [{ tex: '$\\text{buzo}$', r: '−4' }, { tex: '$\\text{cometa}$', r: '4' }], fichas: ['4', '0', '−4'], pista: 'Debajo del 0 el número lleva signo menos.' },
          'Debajo del punto de partida: negativo. Encima: positivo.')],
      ['Desde cero: ganar y deber',
        xpMira('dibujo', 'Segunda forma de verlo: con **dinero**. Cada moneda vale +1 y cada vale de deuda, −1.', { dib: monedas, v: { a: 0, d: 0, par: 0, t: '', r: '' }, alto: 180 }, [
          ['Tienes 5 monedas. En números: +5, o simplemente 5.', { a: 5, t: 'lo que tienes', r: '+5' }],
          ['Además debes 3. Cada deuda es un vale con −1.', { d: 3, t: 'lo que tienes y lo que debes', r: '+5 y −3' }],
          ['Una moneda paga un vale: juntos valen 0. Se cancelan.', { par: 1, t: 'una moneda paga un vale', r: '+1 y −1 dan 0' }],
          ['Pagamos las tres deudas, una por una.', { par: 3, t: 'tres parejas se cancelan' }],
          ['Sobran 2 monedas. Por eso 5 más −3 da 2.', { r: '5 + (−3) = 2' }],
          ['Si debieras más de lo que tienes, sobrarían vales: el resultado sería negativo.', { a: 2, d: 5, par: 2, t: 'ahora sobran deudas', r: '2 + (−5) = −3' }],
        ], 'Juntar un +1 con un −1 da 0. Lo que sobra, monedas o deudas, es el resultado.'),
        xpHaz('casillas', 'Ana tiene 4 monedas y debe 6. Juan tiene 7 monedas y debe 2. ¿Cuánto le queda a cada uno?',
          { filas: [{ tex: '$4 + (-6)$', r: '−2' }, { tex: '$7 + (-2)$', r: '5' }], fichas: ['−2', '2', '5', '−5', '9'], pista: 'Empareja monedas con deudas y mira qué sobra.' },
          'Si sobra deuda, el saldo es negativo; si sobran monedas, positivo.')],
    ],
    previo: {
      'El menos da la vuelta': [['Desde cero: multiplicar es repetir',
        xpMira('dibujo', 'Antes de seguir: ¿qué es **multiplicar**? Es contar grupos iguales sin contar de uno en uno.', { dib: grupos, v: { g: 1, n: 4, neg: 0, t: '', r: '' }, alto: 220 }, [
          ['Un grupo de 4 bolitas. Son 4.', { g: 1, r: '4', t: '1 grupo' }],
          ['Dos grupos iguales: 4 y 4. Son 8.', { g: 2, r: '4 + 4 = 8', t: '2 grupos' }],
          ['Tres grupos: 4 y 4 y 4. Son 12. Eso se escribe 3 · 4.', { g: 3, r: '3 · 4 = 12', t: '3 grupos' }],
          ['El punto · significa «por», igual que el signo ×.', { t: '· es «por»' }],
          ['Cinco grupos de 4 son 20: sumar cinco veces el 4.', { g: 5, r: '5 · 4 = 20', t: '5 grupos' }],
          ['El signo ÷ es repartir: 12 ÷ 3 = 4, porque 3 grupos de 4 son 12.', { g: 3, r: '12 ÷ 3 = 4', t: '÷ es repartir' }],
          ['Si cada bolita es una deuda, 3 grupos de −4 son −12: tres deudas de 4.', { g: 3, neg: 1, r: '3 · (−4) = −12', t: 'grupos de deudas' }],
        ], 'Multiplicar es sumar el mismo número varias veces: $3 \\cdot 4 = 4 + 4 + 4 = 12$.'),
        xpHaz('casillas', 'Cada cuenta dice cuántos grupos y de cuánto. Pon el resultado.',
          { filas: [{ tex: '$4 \\cdot 6$', r: '24' }, { tex: '$5 \\cdot (-3)$', r: '−15' }], fichas: ['24', '10', '−15', '15', '−8'], pista: 'La segunda son cinco deudas de 3.' },
          'Grupos de números positivos dan positivo; grupos de deudas dan deuda.')]],
      'Las capas': [['Paso a paso: potencias y el menos',
        xpMira('dibujo', '¿Qué es ese numerito de arriba, como en $2^3$? Se llama **potencia**: cuántas veces se multiplica un número.', { dib: copias, v: { e: 2, par: 0, fuera: 0, t: '2²', r: '', n: '' }, alto: 196 }, [
          ['El número grande es el que se repite. El pequeño dice cuántas veces.', { e: 2, t: '2²', n: 'se repite el 2, dos veces' }],
          ['Dos al cuadrado es 2 por 2: da 4.', { r: '2 · 2 = 4' }],
          ['Dos al cubo son tres copias: 2 por 2 por 2 da 8. No es 2 por 3.', { e: 3, t: '2³', r: '2 · 2 · 2 = 8', n: 'tres copias, no «2 por 3»' }],
          ['Con paréntesis, todo lo de adentro se repite, también el menos.', { par: 1, e: 2, t: '(−2)²', r: '(−2) · (−2) = 4', n: 'dos menos: positivo' }],
          ['Tres copias de −2: tres signos menos, así que el resultado es negativo.', { e: 3, t: '(−2)³', r: '(−2)(−2)(−2) = −8', n: 'tres menos: negativo' }],
          ['Sin paréntesis, el menos espera afuera: solo se repite el 2.', { par: 0, fuera: 1, e: 2, t: '−2²', r: '−(2 · 2) = −4', n: 'el menos no se repite' }],
        ], 'La potencia dice cuántas copias se multiplican. El menos solo se repite si está dentro del paréntesis.'),
        xpHaz('casillas', 'Calcula cada potencia mirando bien dónde está el menos.',
          { filas: [{ tex: '$(-4)^2$', r: '16' }, { tex: '$-5^2$', r: '−25' }, { tex: '$(-1)^3$', r: '−1' }], fichas: ['16', '−16', '25', '−25', '−1', '1', '−3'], pista: 'Escribe las copias que se multiplican y cuenta los signos menos.' },
          'Número par de menos adentro: positivo. Menos afuera: el resultado queda negativo.')]],
    },
    luego: {
      'La recta': [['Paso a paso: comparar y medir',
        xpMira('recta', 'Vamos despacio con dos preguntas distintas: **cuál es menor** y **cuánto los separa**.', { modo: 'distancia', min: -8, max: 8, ancla: -7, desde: -7 }, [
          ['Pregunta 1: entre −7 y −1, ¿cuál es menor? Búscalos en la recta.', { de: -7, a: -7, marcas: [-7, -1] }],
          ['−7 está más a la izquierda, así que es el menor, aunque el 7 parezca grande.', { de: -7, a: -7, marcas: [-7] }, '$-7 < -1$'],
          ['Con deudas se entiende: deber 7 es estar peor que deber 1.', { de: -7, a: -7 }, '$-7 < -1$'],
          ['Pregunta 2: ¿cuánto los separa? Se cuentan los pasos de uno al otro.', { de: -7, a: -1, ms: 2600 }, '$|{-1} - (-7)| = 6$'],
          ['Contamos 6 pasos. La distancia es 6, sin signo: es una cantidad de pasos.', { de: -1, a: -1, marcas: [-7, -1] }, '$|{-1} - (-7)| = 6$'],
          ['Si seguimos hasta el 4, son 7 pasos hasta el 0 y 4 más: 11 en total.', { de: -1, a: 4, ms: 2200 }, '$|4 - (-7)| = 11$'],
        ], 'Menor: el que está más a la izquierda. Distancia: pasos entre los dos, siempre positiva.'),
        xpMira('recta', 'Con **un solo número**, las barras cuentan sus pasos hasta el 0.', { modo: 'distancia', min: -8, max: 8, ancla: 0, desde: 0 }, [
          ['Entre las barras puede ir un solo número, como |−6|.', { de: 0, a: 0, marcas: [0] }],
          ['Se cuentan los pasos desde el 0 hasta −6: son 6.', { de: 0, a: -6, ms: 2200 }, '$|{-6}| = 6$'],
          ['Hasta el 2 son 2 pasos: |2| es 2.', { de: -6, a: 2, ms: 2200 }, '$|2| = 2$'],
          ['Si hay un menos afuera, primero se cuenta y después se pone: −|7| es −7.', { de: 2, a: 7, ms: 1600 }, '$-|7| = -7$'],
        ], 'Las barras con un solo número cuentan los pasos hasta el 0; un menos de afuera se pone después.'),
        xpHaz('casillas', 'Pon el número **menor** de cada pareja.',
          { filas: [{ tex: '$-4 \\;\\text{o}\\; -6$', r: '−6' }, { tex: '$-8 \\;\\text{o}\\; 2$', r: '−8' }], fichas: ['−4', '−6', '−8', '2'], pista: 'Imagina la recta: el que esté más a la izquierda.' },
          'Entre dos negativos, es menor el que está más lejos del 0.'),
        xpHaz('recta', 'Arrastra la ficha desde $-6$ hasta el punto que está **9 pasos** a su derecha.',
          { modo: 'salto', min: -8, max: 8, desde: -6, suma: 9, meta: 3 }, 'De $-6$ a $3$ hay 9 pasos: 6 hasta el 0 y 3 más.')]],
      'Sumar y restar': [['Paso a paso: varios movimientos seguidos',
        xpMira('recta', 'Ahora una cuenta con **tres movimientos**. Se hacen uno por uno, de izquierda a derecha.', { modo: 'salto', min: -8, max: 8, desde: 2 }, [
          ['Esta es la cuenta. No hay que hacerla de golpe: empezamos en 2.', { de: 2, a: 2 }, '$2 - 7 + 4 - 1$'],
          ['Primer movimiento, restar 7: caminamos 7 pasos a la izquierda y caemos en −5.', { de: 2, a: -5, ms: 2200 }, '$2 - 7 = -5$'],
          ['Segundo, sumar 4: desde −5 son 4 pasos a la derecha. Llegamos a −1.', { de: -5, a: -1, ms: 1600 }, '$-5 + 4 = -1$'],
          ['Tercero, restar 1: un paso a la izquierda. Terminamos en −2.', { de: -1, a: -2, ms: 1000 }, '$-1 - 1 = -2$'],
          ['Resultado: −2. Cada signo dijo el sentido y cada número, cuántos pasos.', { de: -2, a: -2, marcas: [-2] }, '$2 - 7 + 4 - 1 = -2$'],
          ['Atajo: junta lo que avanza, 6, y lo que retrocede, 8. Sobran 2 hacia atrás.', { de: -2, a: -2 }, '$(2 + 4) - (7 + 1) = -2$'],
        ], 'Una cuenta larga de sumas y restas se camina paso a paso, de izquierda a derecha.'),
        xpHaz('casillas', 'Haz cada cuenta paso a paso.',
          { filas: [{ tex: '$-3 + 8 - 6$', r: '−1' }, { tex: '$4 - 9 + 2$', r: '−3' }], fichas: ['−1', '−3', '1', '3', '−5'], pista: 'Camina: empieza en el primer número y haz un movimiento cada vez.' },
          '$-3 + 8 = 5$ y $5 - 6 = -1$. $4 - 9 = -5$ y $-5 + 2 = -3$.')]],
      'Las capas': [
      ['Paso a paso: una cuenta completa',
        xpMira('capas', 'Juntemos todo en **una sola cuenta**, sin saltarnos nada: paréntesis, potencia, por y al final restar.', { expr: '20 - 2 * ( 7 - 4 ) ^ 2 + 5' }, [
          ['Paso 1. Busca paréntesis. Adentro hay 7 menos 4, que da 3.', {}, '$7 - 4 = 3$'],
          ['Paso 2. Busca potencias. 3 al cuadrado es 3 por 3, que da 9.', {}, '$3^2 = 9$'],
          ['Paso 3. Busca multiplicaciones y divisiones. 2 por 9 da 18.', {}, '$2 \\cdot 9 = 18$'],
          ['Paso 4. Quedan sumas y restas: de izquierda a derecha, primero 20 menos 18.', {}, '$20 - 18 = 2$'],
          ['Y por último 2 más 5: el resultado es 7.', {}, '$2 + 5 = 7$'],
        ], 'Cuatro preguntas en orden: ¿paréntesis?, ¿potencias?, ¿por o entre?, ¿sumas y restas?'),
        xpHaz('capas', 'Ahora tú, en el mismo orden. Toca cada operación cuando le toque.', { expr: '3 + 4 * ( 5 - 7 ) ^ 2 - 9' },
          'Paréntesis $-2$, potencia $4$, producto $16$, y $3 + 16 - 9 = 10$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer en ellos.', {
          dib: (v, K) => {
            const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal, '') + K.l(30, y - 5, 148, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien, ''));
            return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
          },
          v: { m1: '2 + 3 · 4 = 20', b1: '2 + 12 = 14', f1: 0, m2: '−6² = 36', b2: '−6² = −36', f2: 0, m3: '5 − (−2) = 3', b3: '5 + 2 = 7', f3: 0 }, alto: 190,
        }, [
          ['Error 1: sumar antes de multiplicar. La multiplicación va primero.', { f1: 1 }],
          ['Por eso 2 más 3 por 4 es 14, no 20.', {}],
          ['Error 2: creer que el menos de afuera también se eleva al cuadrado.', { f2: 1 }],
          ['Sin paréntesis, se eleva el 6 y el menos se pone después: −36.', {}],
          ['Error 3: restar un negativo como si fuera restar normal.', { f3: 1 }],
          ['Quitar una deuda hace subir: 5 menos −2 es 5 más 2, que da 7.', {}],
        ], 'Multiplica antes de sumar, cuida el menos de las potencias y restar un negativo es sumar.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$10 - 2 \\cdot 3$', r: '4' }, { tex: '$6 - (-4)$', r: '10' }, { tex: '$-2^2 + 1$', r: '−3' }], fichas: ['4', '24', '10', '2', '−3', '5'], pista: 'En la primera, el producto va antes. En la última, el menos está afuera.' },
          'Primero el producto; restar un negativo suma; $-2^2$ vale $-4$.')]],
    },
    practica: {
      'Paso a paso: comparar y medir': ['recta-muda', 'dos-radares'],
      'Paso a paso: varios movimientos seguidos': ['arma-viaje'],
      'El menos da la vuelta': ['taller-saltos', 'signos-condiciones'],
      'Paso a paso: potencias y el menos': ['potencia-signo'],
      'Paso a paso: una cuenta completa': ['parentesis-justo', 'lanza-ficha'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Signos, recta, distancia, sumar y restar, multiplicar, potencias y el orden de las operaciones.',
  });
}
