// Lecciones muy detalladas del mundo «icf-cn-movimiento» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Movimiento y Fuerzas», para quien casi no sabe nada: cada palabra, unidad y cuenta se explica antes de usarse,
// hay un ejemplo resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro. Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 38, alto = paso - 6;
    let h = '';
    filas.forEach(([k, s, f], i) => {
      const y = 8 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8) + K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + K.t(170, y + alto / 2 + 4, s, 's'));
    });
    return h;
  };

  // ======================================================================= 1 · posición, velocidad y aceleración
  {
    // Las tres cuentas.
    const cuentas = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 184, 'm: metro · s: segundo', 's ta'));
      h += K.f(v.b, K.t(58, 36, 'restar', 's tm') + K.t(200, 36, '19 m − 7 m = 12 m', 'tg'));
      h += K.f(v.c, K.t(58, 90, 'multiplicar', 's tm') + K.t(200, 90, '3 veces 4 m = 12 m', 'ta'));
      h += K.f(v.d, K.t(58, 144, 'dividir', 's tm') + K.t(200, 144, '32 m ÷ 8 = 4 m', 'to'));
      return h + K.f(v.e, K.t(170, 206, 'cambiar, juntar y repartir', 's tg'));
    };
    // Velocidad y aceleración en un bus.
    const velAc = (v, K) => {
      let h = K.t(170, 20, 'velocidad: metros cada segundo, m/s', 's ta');
      h += K.f(v.a, K.t(170, 40, 'también km/h: kilómetros cada hora', 's tg'));
      h += K.f(v.b, K.r(20, 50, 300, 28, 'ff', 8) + K.t(170, 69, 'aceleración: cambio de velocidad', 's'));
      [[62, 'antes', '4 m/s', 'c'], [170, '1 s después', '6 m/s', 'c'], [278, 'al frenar', '3 m/s', 'd']].forEach(([x, r, s, k], i) => {
        h += K.f(k === 'c' ? v.c - i : v.d, VV.carro(x, 130, { w: 54, tono: i === 2 ? 'ff' : 'fa' }) + K.t(x, 150, r, 's tm') + K.t(x, 170, s, ''));
      });
      h += K.l(14, 130, 326, 130, 'lm');
      return h + K.f(v.e, K.t(170, 196, '¿avanza, o cambia su rapidez?', 's to'));
    };
    // Dos patinadoras.
    const patines = (v, K) => {
      let h = '';
      [0, 1, 2, 3].forEach(i => { h += K.t(100 + i * 68, 18, `${i} s`, 's tm'); });
      const fila = (y, nom, datos, saltos, f, g, tono) => {
        let s = K.t(34, y + 19, nom, 's');
        datos.forEach((d, i) => { s += K.r(72 + i * 68, y, 56, 28, 'fc d', 6) + K.f(f, K.r(72 + i * 68, y, 56, 28, tono, 6) + K.t(100 + i * 68, y + 19, `${d} m`, 's')); });
        saltos.forEach((d, i) => { s += K.f(g, K.t(134 + i * 68, y + 46, `+${d}`, 's tg')); });
        return s;
      };
      h += fila(28, 'Pili', [0, 12, 20, 24], [12, 8, 4], v.a, v.a, 'fa');
      h += fila(90, 'Queta', [0, 5, 10, 15], [5, 5, 5], v.b, v.b, 'fg');
      h += K.f(v.c, K.t(170, 160, 'Pili: cada salto baja 4 m', 's tg'));
      h += K.f(v.d, K.t(170, 182, 'media: Pili 8 m/s · Queta 5 m/s', 's ta'));
      return h + K.f(v.e, K.t(170, 206, 'mira la media y cada segundo', 's to'));
    };
    // Distancia, velocidad y tiempo.
    const dvt = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'distancia = velocidad × tiempo', 's tm') + K.t(170, 47, '4 m/s × 7 s = 28 m', 'ta'));
      h += K.f(v.c, K.t(170, 81, 'tiempo = distancia ÷ velocidad', 's tm') + K.t(170, 101, '45 m ÷ 9 m/s = 5 s', 'tg'));
      h += K.f(v.d, K.t(170, 135, 'velocidad = distancia ÷ tiempo', 's tm') + K.t(170, 155, '84 km ÷ 1.5 h = 56 km/h', 'to'));
      h += K.f(v.b * (1 - v.c), K.t(170, 92, '¿cuántas veces cabe?', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'km con horas: km/h; m con s: m/s', 's ta'));
    };
    // Un robot sobre una regla.
    const robot = (v, K) => {
      const X = c => 30 + c * 18;
      let h = K.l(X(0), 100, X(15.6), 100, 'lm') + [0, 3, 6, 9, 12, 15].map(c => K.l(X(c), 95, X(c), 105, 'lm') + K.t(X(c), 124, c, 's tm')).join('') + K.t(316, 142, 'cm', 's tm');
      [0, 3, 6, 9].forEach((c, i) => { h += K.f(v.a, K.c(X(c), 100, 8, 'fa') + K.t(X(c), 78, `${i} s`, 's')); });
      h += K.f(v.b, K.c(X(6), 100, 10, 'fG') + K.t(X(6), 56, '6 cm', 's tg'));
      h += K.f(v.c, K.c(X(12), 100, 8, 'fo') + K.t(X(12), 78, '4 s', 's to') + K.ar(X(9), 40, X(12), 40, 'lo') + K.t(X(12), 28, 'si sigue igual: +3', 's to'));
      h += K.f(v.d, K.t(170, 164, '«si sigue igual»: una condición', 's ta'));
      return h + K.f(v.e, K.t(170, 188, '¿de qué color es? no se puede saber', 's tf'));
    };
    // Tres gráficas de posición, una a la vez.
    const grafica = (v, K) => {
      const g = VV.ejes(56, 160, 200, 118, { xmax: 3, ymax: 30, xp: 1, yp: 10, xl: 'segundos', yl: 'posición (m)' });
      const P = (a, b) => [g.px(a), g.py(b)], op = k => Math.max(0, 1 - Math.abs(v.p - k));
      let h = g.h;
      h += K.f(op(1), K.pl([P(0, 0), P(3, 30)], 'la gr') + K.pl([P(0, 14), P(3, 23)], 'lg gr') + K.c(...P(2, 20), 6, 'fo') + K.t(264, g.py(30) + 4, 'Lola', 's ta', 'start') + K.t(264, g.py(23) + 4, 'Beto', 's tg', 'start'));
      h += K.f(op(1) * v.n, K.t(298, 110, 'Lola: más', 's ta') + K.t(298, 126, 'inclinada', 's ta'));
      h += K.f(op(2), K.pl([P(0, 15), P(3, 15)], 'lg gr') + K.t(298, g.py(15) + 4, 'quieto', 's tg'));
      h += K.f(op(3), K.pl([P(0, 25), P(3, 4)], 'lf gr') + K.t(298, 118, 'regresa', 's tf'));
      return h + K.f(v.e, K.t(170, 218, 'signo: sentido; número: rapidez', 's to'));
    };
    // Una aceleración en dos pasos.
    const acelera = (v, K) => {
      let h = '';
      [6, 12, 18, 24, 30].forEach((s, i) => {
        const x = 14 + i * 64, punta = i === 0 || i === 4, f = punta ? v.a : v.e;
        h += K.t(x + 28, 20, `${i} s`, 's tm') + K.r(x, 30, 56, 36, 'fc d', 8) + K.f(f, K.r(x, 30, 56, 36, punta ? 'fa' : 'fo', 8) + K.t(x + 28, 53, s, ''));
      });
      h += K.t(170, 86, 'velocidad en m/s', 's tm');
      h += K.f(v.b, K.t(170, 116, 'cambio: 30 − 6 = 24 m/s', 'tg'));
      h += K.f(v.c, K.t(170, 144, 'en 4 s: 24 ÷ 4 = 6', 'ta'));
      h += K.f(v.d, K.t(170, 176, '6 m/s²: gana 6 m/s cada segundo', 's to'));
      return h + K.f(v.e, K.t(170, 200, 'comprobado: sube de 6 en 6', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-1', {
      antes: [
        ['Desde cero: restar, multiplicar y repartir',
          xpMira('dibujo', 'Para describir un viaje bastan **metros**, **segundos** y tres cuentas: **restar**, **multiplicar** y **dividir**.', { dib: cuentas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
            ['Metro, m: más o menos un paso largo. Segundo, s: lo que dura un latido.', { a: 1 }],
            ['Restar dice cuánto cambió algo: de 7 m a 19 m se avanzaron 12 m.', { b: 1 }, '$19 - 7 = 12$'],
            ['Multiplicar junta partes iguales: tres tramos de 4 m son 12 m.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Dividir reparte en partes iguales: 32 m en 8 tramos dan 4 m cada uno.', { d: 1 }, '$32 \\div 8 = 4$'],
            ['Con esas tres cuentas se resuelve todo lo que sigue.', { e: 1 }],
          ], 'Restar: cuánto cambió. Multiplicar: juntar partes iguales. Dividir: repartir.'),
          xpHaz('casillas', 'Pon el resultado de cada cuenta.', { filas: [{ tex: 'de $5$ m a $26$ m', r: '21 m' }, { tex: '$6$ tramos de $7$ m', r: '42 m' }, { tex: '$40$ m en $5$ partes', r: '8 m' }], fichas: ['21 m', '42 m', '8 m', '31 m', '13 m', '35 m'], pista: 'Decide en cada fila si hay que ver un cambio, juntar o repartir.' }, '$26 - 5 = 21$, $6 \\times 7 = 42$ y $40 \\div 5 = 8$.')],
      ],
      luego: {
        'Más rápido o más lento': [['Paso a paso: velocidad o aceleración',
          xpMira('dibujo', '**Velocidad** y **aceleración** suenan parecido y no son lo mismo. Mira un bus segundo a segundo.', { dib: velAc, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Velocidad: cuánto cambia la posición en cada segundo. Se mide en m/s.', {}],
            ['El velocímetro usa km/h, kilómetros cada hora: también es velocidad.', { a: 1 }],
            ['Aceleración: cuánto cambia la velocidad en cada segundo.', { b: 1 }],
            ['Un bus va a 4 m/s y un segundo después a 6: ganó 2 m/s.', { c: 2 }],
            ['Frenar también es acelerar: si baja a 3 m/s, su velocidad cambió.', { d: 1 }],
            ['Pregunta: ¿hablan de avanzar, o de ganar o perder rapidez?', { e: 1 }],
          ], 'Velocidad: qué tan rápido va. Aceleración: cómo va cambiando esa rapidez.'),
          xpHaz('dibujo', 'Un tren va a **8 m/s** y gana **3 m/s** cada segundo. Pon su velocidad a los **4 s**.', { dib: (v, K) => { let h = K.l(20, 84, 320, 84, 'lm') + VV.carro(170, 84, { w: 70 }) + K.t(170, 24, 'al comienzo: 8 m/s', 's tm') + K.t(170, 44, 'cada segundo: 3 m/s más', 's tg'); return h + K.t(170, 118, `a los 4 s: ${R(v.v)} m/s`, 'b ta'); }, v: { v: 8 }, metas: { v: 20 }, alto: 190,
            manijas: [{ k: 'v', min: 0, max: 32, paso: 1, et: 'velocidad a los 4 s (m/s)' }], pista: 'Suma la ganancia una vez por cada segundo que pasa.' }, '$8 + 4 \\times 3 = 20$ m/s.')]],
        'Media y signo': [
          ['Paso a paso: comparar dos movimientos',
            xpMira('dibujo', 'Dos patinadoras anotan **dónde van** cada segundo. Para compararlas se **resta** cada posición con la anterior.', { dib: patines, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Arriba de cada columna está el segundo en que se miró.', {}],
              ['Pili: 0, 12, 20 y 24 m. Avanza 12, luego 8 y luego 4.', { a: 1 }],
              ['Queta: 0, 5, 10 y 15 m. Avanza 5 en cada segundo: velocidad constante.', { b: 1 }],
              ['Pili avanza cada segundo 4 m menos que en el anterior: va frenando.', { c: 1 }],
              ['La media es todo entre todo: Pili, 24 entre 3; Queta, 15 entre 3.', { d: 1 }, '$24 \\div 3 = 8$ y $15 \\div 3 = 5$'],
              ['Compara las dos cosas: la media y lo que pasa en cada segundo.', { e: 1 }],
            ], 'Resta posiciones seguidas: saltos iguales, velocidad constante; saltos que cambian, hay aceleración.'),
            xpHaz('casillas', 'Una ciclista va en **0, 5, 15 y 30 m** en los segundos 0, 1, 2 y 3.', { filas: [{ tex: 'cuánto crece cada salto', r: '5 m' }, { tex: 'avance del último segundo', r: '15 m' }, { tex: 'velocidad media', r: '10 m/s' }], fichas: ['5 m', '15 m', '10 m/s', '30 m', '7.5 m', '15 m/s'], pista: 'Primero resta las posiciones vecinas; para la media usa todo el recorrido y todo el tiempo.' }, 'Saltos de 5, 10 y 15 m; media $30 \\div 3 = 10$ m/s.')],
          ['Paso a paso: distancia, tiempo o velocidad',
            xpMira('dibujo', 'En un viaje a velocidad constante van juntos tres datos. Con **dos** de ellos se calcula el **tercero**.', { dib: dvt, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Los tres datos son distancia, velocidad y tiempo.', {}],
              ['Distancia: velocidad por tiempo. A 4 m/s durante 7 s son 28 m.', { a: 1 }, '$4 \\times 7 = 28$'],
              ['Si falta el tiempo, pregunta cuántas veces cabe la velocidad en la distancia.', { b: 1 }],
              ['45 m a 9 m/s: 45 entre 9 son 5 segundos.', { c: 1 }, '$45 \\div 9 = 5$'],
              ['Si falta la velocidad, reparte: 84 km en 1.5 h son 56 km/h.', { d: 1 }, '$84 \\div 1.5 = 56$'],
              ['Las unidades se acompañan: kilómetros con horas, metros con segundos.', { e: 1 }],
            ], 'Distancia = velocidad × tiempo. Para el tiempo o la velocidad, divide la distancia.'),
            xpHaz('casillas', 'Completa el dato que falta en cada viaje.', { filas: [{ tex: '$6$ m/s por $11$ s: distancia', r: '66 m' }, { tex: '$54$ m a $6$ m/s: tiempo', r: '9 s' }, { tex: '$130$ km en $2$ h: velocidad', r: '65 km/h' }], fichas: ['66 m', '9 s', '65 km/h', '17 m', '324 s', '260 km/h'], pista: 'La distancia se halla multiplicando; las otras dos, repartiendo la distancia.' }, '$6 \\times 11 = 66$, $54 \\div 6 = 9$ y $130 \\div 2 = 65$.')],
          ['Paso a paso: sacar un dato de una serie',
            xpMira('dibujo', 'Una **serie** de posiciones tiene datos escritos y otros que se pueden **deducir**, si se cuentan bien los segundos.', { dib: robot, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['La primera posición es la de salida: corresponde al segundo 0.', {}],
              ['Un robot va en 0, 3, 6 y 9 cm en los segundos 0, 1, 2 y 3.', { a: 1 }],
              ['A los 2 s estaba en 6 cm: sale de emparejar cada dato con su segundo.', { b: 1 }],
              ['Suma 3 cada segundo: a los 4 s estaría en 12 cm.', { c: 1 }, '$9 + 3 = 12$'],
              ['Eso vale «si sigue igual»: es una deducción con una condición.', { d: 1 }],
              ['El color del robot no está escrito ni sale de esos números.', { e: 1 }],
            ], 'Empieza a contar en el segundo 0; deducir es calcular con los datos, no imaginar.'),
            xpHaz('dibujo', 'Una tortuga de juguete va en **0, 4, 8 y 12 cm** (segundos 0 a 3). Si sigue igual, ¿dónde está a los **6 s**?', { dib: (v, K) => { const X = c => 30 + c * 7; let h = K.l(X(0), 78, X(40), 78, 'lm') + [0, 10, 20, 30, 40].map(c => K.l(X(c), 73, X(c), 83, 'lm') + K.t(X(c), 102, c, 's tm')).join(''); [0, 4, 8, 12].forEach((c, i) => { h += K.c(X(c), 78, 6, 'fa') + K.t(X(c), 60, i, 's'); }); return h + K.c(X(v.d), 78, 8, 'fG') + K.t(170, 26, `a los 6 s: ${R(v.d)} cm`, 'b tg') + K.t(170, 124, 'puntos: segundos 0 a 3 · regla en cm', 's tm'); }, v: { d: 12 }, metas: { d: 24 }, alto: 196,
              manijas: [{ k: 'd', min: 12, max: 40, paso: 2, et: 'posición a los 6 s (cm)' }], pista: 'Halla cuánto suma cada segundo y cuenta cuántos segundos faltan desde el 3.' }, '$12 + 3 \\times 4 = 24$ cm.')],
        ],
        'Más difícil: la gráfica de velocidad': [
          ['Paso a paso: leer sin engañarse',
            xpMira('dibujo', 'Una gráfica de **posición** no es un dibujo del camino. Practica con tres situaciones que suelen confundir.', { dib: grafica, v: { p: 0, n: 0, e: 0 }, alto: 226 }, [
              ['En posición contra tiempo, cada punto dice dónde estaba en ese instante.', {}],
              ['Las líneas de Lola y Beto se cruzan a los 2 s: mismo lugar, 20 m.', { p: 1 }],
              ['La de Lola está más inclinada: iba más rápido, aunque estuvieran juntos.', { n: 1 }],
              ['Una línea horizontal dice que la posición no cambia. No muestra la forma del piso.', { p: 2 }],
              ['Una línea que baja es un regreso: la velocidad lleva signo menos.', { p: 3 }],
              ['El signo dice el sentido; qué tan rápido va lo dice el número.', { e: 1 }],
            ], 'Cruce: mismo lugar. Inclinación: rapidez. Horizontal: quieto. Signo menos: sentido de regreso.'),
            xpHaz('hoja', 'En una gráfica de posición, una línea recta baja de 30 m a 10 m en 4 s. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 2], paras: [['Se devuelve, acercándose al punto cero'], ['Baja por una loma'], ['Cada segundo se acerca 5 m al cero'], ['Va frenando, porque la línea baja']], pista: 'Resta las dos posiciones y fíjate en que la línea es recta.' }, '$30 - 10 = 20$ m en 4 s: 5 m cada segundo, de regreso.')],
          ['Paso a paso: calcular una aceleración',
            xpMira('dibujo', 'La **aceleración** se halla en dos pasos: cuánto **cambió** la velocidad y en cuántos **segundos**.', { dib: acelera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Solo se necesitan la velocidad del comienzo, la del final y el tiempo.', {}],
              ['Una moto pasa de 6 m/s a 30 m/s en 4 segundos.', { a: 1 }],
              ['Paso 1, restar: de 6 a 30 la velocidad cambió 24 m/s.', { b: 1 }, '$30 - 6 = 24$'],
              ['Paso 2, repartir ese cambio en los 4 segundos: 6 en cada uno.', { c: 1 }, '$24 \\div 4 = 6$'],
              ['Se escribe 6 m/s², que se lee metros por segundo al cuadrado.', { d: 1 }],
              ['Comprueba sumando de 6 en 6: 6, 12, 18, 24 y 30.', { e: 1 }],
            ], 'Aceleración = (velocidad final − inicial) ÷ tiempo; m/s² quiere decir m/s en cada segundo.'),
            xpHaz('casillas', 'Un bus pasa de **4 m/s** a **18 m/s** en **7 s**.', { filas: [{ tex: 'cambio de velocidad', r: '14 m/s' }, { tex: 'aceleración', r: '2 m/s²' }], fichas: ['14 m/s', '2 m/s²', '22 m/s', '7 m/s²', '98 m/s²'], pista: 'Primero resta las dos velocidades; después reparte en los segundos.' }, '$18 - 4 = 14$ y $14 \\div 7 = 2$.')],
          ['Errores al describir un movimiento',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes al describir un viaje.', { dib: malBien([['rápido es acelerar', 'acelerar es cambiar'], ['metro 30: va rápido', '30 m es un lugar'], ['tiempo ÷ distancia', 'distancia ÷ tiempo'], ['signo menos: lento', 'menos: el sentido']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que ir rápido es acelerar. Rápido y parejo: aceleración cero.', { f1: 1 }],
              ['Error 2: confundir posición con velocidad. «En 30 m» no dice qué tan rápido va.', { f2: 1 }],
              ['Error 3: calcular la velocidad dividiendo el tiempo entre la distancia.', { f3: 1 }],
              ['Error 4: creer que una velocidad con signo menos es lenta.', { f4: 1 }],
              ['Antes de responder, di qué mide cada número y mira su unidad.', {}],
            ], 'Distingue lugar, velocidad y cambio de velocidad; el signo menos solo señala el sentido.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un ciclista que pasa de 3 m/s a 9 m/s está acelerando'], ['Quien está en el metro 90 va más rápido que quien está en el 10'], ['40 m en 8 s son 5 m cada segundo'], ['A −7 m/s se va más lento que a 2 m/s']], pista: 'Separa lugar, rapidez y sentido en cada frase.' }, 'Cambiar de velocidad es acelerar, y $40 \\div 8 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: velocidad o aceleración': ['movimiento-viaje-grafica'],
        'Paso a paso: comparar dos movimientos': ['movimiento-estrobo'],
        'Paso a paso: distancia, tiempo o velocidad': ['movimiento-encuentro'],
        'Paso a paso: sacar un dato de una serie': ['movimiento-media-ciclista'],
        'Paso a paso: leer sin engañarse': ['movimiento-cruce-no-es'],
        'Paso a paso: calcular una aceleración': ['completa-solucion'],
        'Errores al describir un movimiento': ['caza-error'],
      },
      cierre: 'Posición es lugar; velocidad, cuánto cambia el lugar; aceleración, cuánto cambia la velocidad. Lee siempre los ejes.',
    });
  }

  // ====================================================================================== 2 · fuerzas y equilibrio
  {
    // Flechas, newtons, kilogramos y roce.
    const palabrasF = (v, K) => {
      let h = '';
      [[8, 8], [174, 8], [8, 100], [174, 100]].forEach(([x, y]) => { h += K.r(x, y, 158, 84, 'fc d', 10); });
      h += K.f(v.a, K.ar(30, 32, 80, 32, 'la gr') + K.ar(30, 56, 140, 56, 'lg gr') + K.t(87, 80, 'más larga, más fuerza', 's'));
      h += K.f(v.b, K.c(253, 40, 15, 'ff') + K.l(253, 25, 258, 16, 'lo gr') + K.t(253, 80, 'manzana: cerca de 1 N', 's'));
      h += K.f(v.c, K.p([[66, 118], [108, 118], [120, 154], [54, 154]], 'fg') + K.t(87, 142, '2 kg', 's') + K.t(87, 172, 'masa: kilogramos', 's'));
      h += K.f(v.d, K.l(190, 146, 316, 146, 'lm') + K.r(242, 120, 42, 26, 'fa', 4) + K.ar(242, 133, 194, 133, 'lf gr') + K.t(263, 112, 'resbala →', 's tm') + K.t(253, 172, 'roce: va en contra', 's tf'));
      return h + K.f(v.e, K.t(170, 208, 'm/s²: m/s que cambian cada segundo', 's ta'));
    };
    // ¿Cambia el movimiento?
    const cambia = renglones([['a', 'sigue quieto: fuerza neta cero', 'fo'], ['b', 'recto y siempre igual: neta cero', 'fo'], ['c', 'arranca o frena: neta distinta de cero', 'ff'], ['d', 'toma una curva: neta distinta de cero', 'ff'], ['e', 'pregunta: ¿cambia su movimiento?', 'fa']]);
    // Un caso y una regla.
    const regla = (v, K) => {
      let h = '';
      [['a', 'b', '«Sara arrastró un cajón de 15 kg.»', 'caso', 'fz'], ['a', 'c', '«Su cajón apenas avanzó.»', 'caso', 'fz'], ['a', 'd', '«Un piso rugoso frena más.»', 'regla', 'fo']].forEach(([k, k2, s, r, f], i) => {
        const y = 10 + i * 50;
        h += K.r(8, y, 250, 40, 'fc d', 8) + K.f(v[k], K.t(133, y + 25, s, 's')) + K.f(v[k2], K.r(266, y + 6, 68, 28, f, 8) + K.t(300, y + 25, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 182, 'regla: vale para cualquiera', 's to'));
    };
    // Una canica en dos pisos.
    const canica = (v, K) => {
      let h = K.f(v.a, K.r(30, 8, 280, 28, 'fg', 8) + K.t(170, 27, '«el piso rugoso frena más»', 's'));
      h += K.t(44, 66, 'baldosa', 's tm') + K.l(84, 72, 320, 72, 'lm gr') + K.t(44, 110, 'tapete', 's tm') + K.pl(Array.from({ length: 48 }, (_, i) => [84 + i * 5, 116 + (i % 2) * 5]), 'lm');
      h += K.c(96 + 190 * v.b, 64, 7, 'fA') + K.c(96 + 70 * v.b + 120 * v.c, 108, 7, 'fA');
      h += K.f(v.b * (1 - v.c), K.t(170, 144, 'más lejos en baldosa: apoya', 's to'));
      h += K.f(v.c, K.t(170, 144, 'igual en los dos: debilita', 's tf'));
      h += K.f(v.d, K.t(170, 166, 'la canica era azul: no pesa', 's tm'));
      return h + K.f(v.e, K.ar(250, 188, 196, 188, 'lf gr') + K.t(100, 192, 'roce, en contra', 's tf'));
    };
    // Restar, triplicar, pesar.
    const pesar = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'empujón 90 N, roce 25 N en contra', 's') + K.t(170, 47, 'neta: 90 − 25 = 65 N', 'ta'));
      h += K.f(v.b, K.t(170, 81, 'la neta pasa de 20 N a 60 N', 's') + K.t(170, 101, 'aceleración: 3 veces', 'tg'));
      h += K.f(v.c, K.t(90, 135, 'Tierra: 1 kg', 's') + K.t(90, 155, 'pesa 10 N', 'to'));
      h += K.f(v.d, K.t(250, 135, 'Luna: 1 kg', 's') + K.t(250, 155, 'cerca de 1.6 N', 'tf'));
      return h + K.f(v.e, K.t(170, 188, 'la masa sigue siendo 1 kg', 's ta'));
    };
    // Cuatro ideas con su caso.
    const ideas = renglones([['a', 'masa y aceleración: morral lleno', 'fa'], ['b', 'pares: tú y la patineta se empujan', 'fg'], ['c', 'roce: la alfombra frena la ficha', 'ff'], ['d', 'peso y masa: en la Luna pesa menos', 'fo'], ['e', '¿rapidez, par, piso o lugar?', 'fc']]);
    // De dos fuerzas a la aceleración.
    const carrito = (v, K) => {
      let h = K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '50 kg', 's');
      h += K.f(v.a, K.ar(200, 74, 304, 74, 'lg gr') + K.t(262, 52, '260 N', 's tg') + K.ar(140, 74, 90, 74, 'lf gr') + K.t(106, 52, '60 N', 's tf'));
      h += K.f(v.b, K.t(170, 122, 'neta: 260 − 60 = 200 N', 'tg'));
      h += K.f(v.c, K.t(170, 150, '200 ÷ 50 = 4', 'ta'));
      h += K.f(v.d, K.t(170, 178, 'acelera 4 m/s²', 'to'));
      return h + K.f(v.e, K.t(170, 202, 'primero se juntan las fuerzas', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-2', {
      antes: [
        ['Desde cero: flechas, kilos y newtons',
          xpMira('dibujo', 'Para hablar de fuerzas usarás **flechas**, la unidad **newton**, la **masa** en kilogramos y la palabra **roce**.', { dib: palabrasF, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
            ['Una fuerza se dibuja con una flecha: la punta dice hacia dónde.', {}],
            ['Una flecha más larga representa una fuerza más grande.', { a: 1 }],
            ['Se mide en newtons, N. Sostener una manzana pide cerca de 1 N.', { b: 1 }],
            ['La masa es cuánta materia tiene algo y se mide en kilogramos, kg.', { c: 1 }],
            ['El roce es una fuerza que se opone a que una cosa resbale sobre otra.', { d: 1 }],
            ['Acelerar es cambiar la velocidad. La aceleración se mide en m/s².', { e: 1 }],
          ], 'Flecha: dirección y tamaño. Newtons para la fuerza, kilogramos para la masa.'),
          xpHaz('dibujo', 'Dibuja sobre la caja una fuerza de **30 N hacia la izquierda**. Cada marca vale 10 N.', { dib: (v, K) => { let h = K.l(20, 96, 320, 96, 'ls'); for (let k = 1; k <= 6; k++) h += K.l(200 + k * 20, 90, 200 + k * 20, 102, 'lm') + K.l(140 - k * 20, 90, 140 - k * 20, 102, 'lm'); h += K.r(140, 52, 60, 44, 'fa', 6); if (v.f > 0) h += K.ar(200, 74, 200 + v.f * 2, 74, 'lg gr'); if (v.f < 0) h += K.ar(140, 74, 140 + v.f * 2, 74, 'lg gr'); return h + K.t(170, 28, 'la flecha es la fuerza', 's tm') + K.t(170, 124, 'cada marca: 10 N', 's tm'); }, v: { f: 20 }, metas: { f: -30 }, alto: 190,
            manijas: [{ k: 'f', min: -60, max: 60, paso: 10, et: 'arrastra: punta de la flecha', rot: () => '' }], pista: 'Primero decide hacia qué lado apunta y después cuenta las marcas desde la caja.' }, 'La flecha sale hacia la izquierda y llega a la tercera marca: 30 N.')],
      ],
      luego: {
        'Juntar las fuerzas': [
          ['Paso a paso: ¿cambia el movimiento?',
            xpMira('dibujo', 'La **fuerza neta** es cero justo cuando el movimiento **no cambia**: ni su rapidez ni su dirección.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Un movimiento cambia si cambia la rapidez o cambia la dirección.', {}],
              ['Una maleta que sigue quieta no cambia: fuerza neta cero.', { a: 1 }],
              ['Si algo va recto y siempre igual de rápido, tampoco cambia: neta cero.', { b: 1 }],
              ['Si arranca o frena, cambia la rapidez: la neta no es cero.', { c: 1 }],
              ['En una curva a igual rapidez cambia la dirección: tampoco es cero.', { d: 1 }],
              ['No preguntes si se mueve: pregunta si su movimiento está cambiando.', { e: 1 }],
            ], 'Quieto o recto y parejo: neta cero. Arrancar, frenar o girar: neta distinta de cero.'),
            xpHaz('hoja', 'Toca los **dos** casos en que la fuerza neta **no** es cero.', { modo: 'toca', meta: [0, 2], paras: [['Una silla de la rueda de la feria da vueltas siempre igual de rápido'], ['Un cuadro cuelga quieto de una puntilla'], ['Una pelota lanzada hacia arriba sube cada vez más lento'], ['Un avión vuela recto y siempre igual de rápido']], pista: 'Busca dónde cambia la rapidez o la dirección.' }, 'La silla cambia de dirección todo el tiempo y la pelota cambia de rapidez.')],
          ['Paso a paso: la regla y el caso',
            xpMira('dibujo', 'En un texto, una oración puede contar un **caso** o dar una **regla** que sirve para cualquiera.', { dib: regla, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 192 }, [
              ['Un caso cuenta lo que le pasó a una persona o a un objeto.', {}],
              ['Mira tres oraciones sobre una tarde de trasteo.', { a: 1 }],
              ['«Sara arrastró un cajón de 15 kg» nombra a Sara y a su cajón: caso.', { b: 1 }],
              ['«Su cajón apenas avanzó» sigue hablando de ese cajón: caso.', { c: 1 }],
              ['«Un piso rugoso frena más» vale en general, no solo para Sara: regla.', { d: 1 }],
              ['La regla no usa nombres ni medidas del cuento: habla de cualquiera.', { e: 1 }],
            ], 'Caso: lo que pasó aquí. Regla: lo que vale para cualquier objeto en esa situación.'),
            xpHaz('hoja', 'Toca la oración que es una **regla**.', { modo: 'toca', meta: [2], paras: [['La bicicleta de Juan tiene las llantas bajas'], ['Juan tardó 20 minutos en llegar al colegio'], ['Cuanta más masa tiene un objeto, más fuerza cuesta arrancarlo igual de rápido']], pista: 'Busca la que no habla de una persona ni de un día en particular.' }, 'Habla de cualquier objeto: es una regla.')],
          ['Paso a paso: el roce frena',
            xpMira('dibujo', 'Sin fuerzas en contra, lo que se mueve **sigue**. En la vida diaria casi siempre hay **roce**, y por eso algo se frena.', { dib: canica, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Vamos a poner a prueba una idea con una canica en dos pisos.', {}],
              ['Idea: «el piso rugoso frena más». La canica sale con igual empujón.', { a: 1 }],
              ['Si llega más lejos en la baldosa que en el tapete, la idea gana apoyo.', { b: 1 }],
              ['Si llegara igual de lejos en los dos, la idea quedaría debilitada.', { c: 1 }],
              ['Que la canica sea azul no dice nada sobre el freno: no pesa.', { d: 1 }],
              ['Lo que la frena es el roce, una fuerza que va contra su movimiento.', { e: 1 }],
            ], 'Un dato apoya, debilita o no pesa; el roce es la fuerza que frena lo que resbala o rueda.'),
            xpHaz('hoja', 'Idea: «con más empujón neto, la misma caja acelera más». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['La caja era de cartón café'], ['Con el doble de empujón neto aceleró más'], ['Con empujones netos distintos aceleró siempre igual']], pista: 'Supón cierto cada dato y mira si la idea sale ganando.' }, 'El color no pesa, acelerar más la apoya y acelerar igual la debilita.')],
        ],
        'Fuerza, masa y aceleración': [['Paso a paso: restar, triplicar y pesar',
          xpMira('dibujo', 'Tres cuentas frecuentes: **restar** fuerzas contrarias, ver qué pasa si la fuerza **crece** y no confundir **peso** con **masa**.', { dib: pesar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Cada tarjeta muestra una de las tres ideas.', {}],
            ['Con 90 N de empujón y 25 N de roce en contra, la neta es 65 N.', { a: 1 }, '$90 - 25 = 65$'],
            ['Misma masa y neta tres veces mayor: la aceleración también se triplica.', { b: 1 }, '$60 \\div 20 = 3$'],
            ['El peso es la fuerza con que la Tierra atrae algo: unos 10 N por kilogramo.', { c: 1 }],
            ['En la Luna ese jalón es unas seis veces menor: el peso baja.', { d: 1 }],
            ['La masa, la materia que tiene, no cambia al viajar.', { e: 1 }],
          ], 'La aceleración crece como la fuerza neta; el peso depende del lugar y la masa no.'),
          xpHaz('casillas', 'A una caja de **18 kg** la empujan con **75 N** y el roce es de **30 N**.', { filas: [{ tex: 'fuerza neta', r: '45 N' }, { tex: 'su peso en la Tierra', r: '180 N' }, { tex: 'su masa en la Luna', r: '18 kg' }], fichas: ['45 N', '180 N', '18 kg', '105 N', '3 kg', '30 N'], pista: 'Resta las fuerzas contrarias, usa 10 N por kilogramo y piensa qué no cambia al viajar.' }, '$75 - 30 = 45$, $18 \\times 10 = 180$ y la masa sigue en 18 kg.')]],
        'Fuerzas por pares': [['Paso a paso: cada idea con su caso',
          xpMira('dibujo', 'Cuatro ideas explican casi todos los casos de fuerzas. Aprende a **reconocer** cada una en una situación.', { dib: ideas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Lee la situación y busca qué es lo que cambia o quién actúa.', {}],
            ['Un morral lleno cuesta más arrancarlo que vacío: masa y aceleración.', { a: 1 }],
            ['Al saltar de una patineta la empujas y ella te empuja: fuerzas en pares.', { b: 1 }],
            ['Una ficha desliza menos en alfombra que en vidrio: es el roce.', { c: 1 }],
            ['La misma piedra marca menos en un resorte en la Luna: peso, no masa.', { d: 1 }],
            ['Fíjate si hablan de rapidez, de dos cuerpos, del piso o del lugar.', { e: 1 }],
          ], 'Rapidez con distinta masa, dos cuerpos que se empujan, un piso que frena o un peso que cambia.'),
          xpHaz('hoja', 'Pon al margen la idea que explica cada caso.', { modo: 'margen', rotulos: ['pares de fuerzas', 'roce', 'masa y aceleración'], meta: [2, 0, 1], paras: [['Un carrito lleno de mercado arranca más despacio con el mismo empujón'], ['Una nadadora empuja la pared y sale impulsada'], ['Los frenos aprietan el aro y la bicicleta se detiene']], pista: 'Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.' }, 'Carga: masa y aceleración. Pared: par de fuerzas. Frenos: roce.')]],
        'Más difícil: equilibrio no es acción y reacción': [
          ['Paso a paso: de las fuerzas a la aceleración',
            xpMira('dibujo', 'Para hallar una **aceleración** con dos fuerzas: primero la **neta** y después se **divide** entre la masa.', { dib: carrito, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['La cuenta final es la fuerza neta dividida entre la masa.', {}],
              ['Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás.', { a: 1 }],
              ['Van en sentidos contrarios, así que se restan: quedan 200 N.', { b: 1 }, '$260 - 60 = 200$'],
              ['Esa neta se reparte en la masa: 200 entre 50 son 4.', { c: 1 }, '$200 \\div 50 = 4$'],
              ['Acelera 4 m/s²: cada segundo gana 4 m/s.', { d: 1 }],
              ['No dividas una sola fuerza: antes junta todas las que actúan.', { e: 1 }],
            ], 'Aceleración = fuerza neta ÷ masa; las fuerzas contrarias se restan primero.'),
            xpHaz('dibujo', 'Un carro de **40 kg** recibe **150 N** hacia adelante. Pon el **roce** que lo deja acelerando a **2 m/s²**.', { dib: (v, K) => K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '40 kg', 's') + K.ar(200, 74, 290, 74, 'lg gr') + K.t(262, 52, '150 N', 's tg') + K.ar(140, 74, 140 - v.r * 0.6, 74, 'lf gr') + K.t(84, 52, `roce: ${R(v.r)} N`, 's tf') + K.t(170, 124, 'aceleración que se busca: 2 m/s²', 's tm'), v: { r: 20 }, metas: { r: 70 }, alto: 200,
              manijas: [{ k: 'r', min: 0, max: 100, paso: 10, et: 'roce (N)' }], pista: 'Halla primero qué fuerza neta necesita esa aceleración y luego cuánto hay que restarle a la de adelante.' }, '$40 \\times 2 = 80$ N de neta, y $150 - 80 = 70$ N de roce.')],
          ['Errores sobre las fuerzas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre las fuerzas.', { dib: malBien([['neta cero: quieto', 'quieto o parejo'], ['contrarias se suman', 'se restan'], ['masa ÷ fuerza', 'fuerza ÷ masa'], ['peso en kilogramos', 'peso en newtons']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que neta cero es estar quieto. También puede ir parejo.', { f1: 1 }],
              ['Error 2: sumar fuerzas contrarias. Las que van al revés se restan.', { f2: 1 }],
              ['Error 3: dividir la masa entre la fuerza. Es la fuerza entre la masa.', { f3: 1 }],
              ['Error 4: dar el peso en kilogramos. Es una fuerza y va en newtons.', { f4: 1 }],
              ['Antes de calcular, dibuja las flechas y di sobre qué objeto actúa cada una.', {}],
            ], 'Dibuja las flechas, di sobre quién actúa cada una y usa la unidad correcta.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Sobre un barco que avanza recto y parejo, la fuerza neta es de 0 N'], ['50 N a la derecha y 20 N a la izquierda dan una neta de 70 N'], ['Si 6 kg reciben una neta de 30 N, aceleran 5 m/s²'], ['Un paquete de arroz tiene un peso de 5 kg']], pista: 'Revisa el sentido de las fuerzas, el orden de la división y las unidades.' }, 'Recto y parejo es neta cero, y $30 \\div 6 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: ¿cambia el movimiento?': ['movimiento-contra-neta'],
        'Fuerza, masa y aceleración': ['movimiento-doble-masa'],
        'Paso a paso: restar, triplicar y pesar': ['movimiento-ascensor'],
        'Fuerzas por pares': ['movimiento-pares'],
        'Paso a paso: cada idea con su caso': ['movimiento-roce-oculto'],
        'Paso a paso: de las fuerzas a la aceleración': ['completa-solucion'],
        'Errores sobre las fuerzas': ['caza-error'],
      },
      cierre: 'Junta las fuerzas: neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares actúan en cuerpos distintos.',
    });
  }

  // ================================================================================================= 3 · gravedad
  {
    // Cinco palabras.
    const palabrasG = renglones([['a', 'masa: la materia de algo, en kg', 'fa'], ['b', 'fuerza: empujón o jalón, en N', 'fg'], ['c', 'velocidad: metros cada segundo, m/s', 'fo'], ['d', 'vacío: un lugar sin aire', 'fz'], ['e', 'el aire frena lo que pasa por él', 'ff']]);
    // De qué depende la atracción.
    const depende = (v, K) => {
      let h = '';
      const par = (y, r, d, grosor, rot, tono) => K.c(60, y, r, tono) + K.c(60 + d, y, 7, 'fa') + K.ar(60 + d - 10, y, 60 + r + 5, y, grosor) + K.t(284, y + 4, rot, 's');
      h += K.f(v.a, par(34, 24, 110, 'lg gr', 'más masa: más', 'fg'));
      h += K.f(v.a, par(80, 11, 110, 'lm', 'menos masa', 'fg'));
      h += K.f(v.b, par(122, 11, 170, 'ls', 'más lejos', 'fg'));
      h += K.f(v.c, K.r(8, 142, 324, 34, 'fc', 8) + K.t(170, 163, '«Medimos cuánto tarda en caer…»', 's'));
      h += K.f(v.d, K.t(170, 196, '¿quién midió? mira ese comienzo', 's tg'));
      return h + K.f(v.e, K.t(170, 216, '«medimos» y «midió»: lo mismo', 's ta'));
    };
    // Una piedra en dos lugares: datos para una tesis.
    const luna = renglones([['a', 'tesis: en la Luna se tarda más en caer', 'fg'], ['b', 'tardó más en la Luna: apoya', 'fo'], ['c', 'tardó igual en los dos: debilita', 'ff'], ['d', 'la piedra era gris: no pesa', 'fz'], ['e', 'supón el dato y mira la balanza', 'fa']]);
    // Un bulto en un resorte.
    const bulto = (v, K) => {
      const col = (x, lugar, peso, largo, f, g) => K.l(x - 30, 14, x + 30, 14, 'gr') + K.pl([[x, 14], [x - 8, 14 + largo * 0.25], [x + 8, 14 + largo * 0.5], [x - 8, 14 + largo * 0.75], [x, 14 + largo]], 'lm') +
        K.f(f, K.r(x - 34, 14 + largo, 68, 38, 'fg', 8) + K.t(x, 14 + largo + 24, '25 kg', 's')) + K.f(g, K.t(x, 144, peso, 'b ta')) + K.t(x, 166, lugar, 's tm');
      let h = col(90, 'Tierra', '250 N', 58, v.a, v.b) + col(250, 'Luna', 'cerca de 42 N', 22, v.c, v.d);
      return h + K.f(v.e, K.t(170, 196, 'ciencias: 25 kg es la masa', 's to'));
    };
    // Tres chorros de una manguera sostenida de lado.
    const manguera = (v, K) => {
      let h = K.r(14, 44, 46, 12, 'fz', 4) + K.l(36, 56, 36, 170, 'lm') + K.l(10, 170, 326, 170, 'lm');
      const chorro = (largo, cls, f) => {
        const n = Math.max(0.001, Math.min(1, f)), pts = [];
        for (let i = 0; i <= 20; i++) { const q = n * i / 20; pts.push([62 + largo * q, 50 + 115 * q * q]); }
        return K.f(f * 4, K.pl(pts, cls) + K.c(pts[20][0], pts[20][1], 5, 'fA'));
      };
      h += chorro(60, 'lm gr', v.a) + chorro(130, 'lg gr', v.b) + chorro(225, 'la gr', v.c);
      h += K.f(v.a, K.t(122, 190, '2 m/s', 's tm')) + K.f(v.b, K.t(192, 190, '4 m/s', 's tg')) + K.f(v.c, K.t(287, 190, '7 m/s', 's ta'));
      h += K.f(v.d, K.t(230, 30, 'la gravedad baja los tres', 's tf'));
      return h + K.f(v.e, K.t(170, 212, 'más velocidad de lado: más lejos', 's to'));
    };
    // Una frase, un hecho.
    const frase = renglones([['a', '«solo hay gravedad sobre lo que cae»', 'fg'], ['b', 'un libro quieto en la mesa pesa', 'fa'], ['c', 'peso es gravedad: la frase es falsa', 'fo'], ['d', '«el libro es de papel»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']]);
    // La velocidad crece parejo.
    const caida = (v, K) => {
      let h = K.l(34, 150, 320, 150, 'lm') + K.t(40, 16, 'velocidad (m/s)', 's tm', 'start');
      for (let i = 0; i <= 6; i++) {
        const x = 50 + i * 42, alto = i * 17;
        h += K.t(x, 168, `${i} s`, 's tm');
        h += K.f(v.a, K.r(x - 13, 150 - alto * v.a, 26, alto * v.a, 'fa', 3));
        if (i === 0 || i === 6) h += K.f(v.b, K.t(x, 142 - alto, i * 10, 's tg'));
      }
      h += K.f(v.d, K.l(34, 99, 320, 99, 'lg d') + K.t(100, 90, 'media: 30', 's tg'));
      h += K.f(v.c, K.t(170, 190, '(0 + 60) ÷ 2', 'ta'));
      return h + K.f(v.e, K.t(170, 212, 'sin contar el freno del aire', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-3', {
      antes: [
        ['Desde cero: las palabras de la caída',
          xpMira('dibujo', 'Para entender por qué caen las cosas se necesitan unas pocas palabras: **masa**, **fuerza**, **velocidad**, **vacío** y **aire**.', { dib: palabrasG, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Estas cinco palabras te van a acompañar en toda la lección.', {}],
            ['Masa es la materia que tiene algo. Se mide en kilogramos, kg.', { a: 1 }],
            ['Fuerza es un empujón o un jalón. Se mide en newtons, N.', { b: 1 }],
            ['Velocidad es cuántos metros avanza algo en cada segundo: m/s.', { c: 1 }],
            ['Vacío es un lugar sin aire, como un tubo al que una bomba se lo sacó.', { d: 1 }],
            ['El aire estorba: empuja contra las cosas que lo atraviesan.', { e: 1 }],
          ], 'Masa en kg, fuerza en N, velocidad en m/s; vacío es sin aire.'),
          xpHaz('hoja', 'Pon al margen qué se está diciendo en cada frase.', { modo: 'margen', rotulos: ['velocidad', 'masa', 'fuerza'], meta: [1, 0, 2], paras: [['Un bulto de cemento tiene 50 kg'], ['Una piedra baja 15 metros cada segundo'], ['Halas una cuerda con 80 N']], pista: 'Mira la unidad de cada número.' }, 'Kilogramos: masa. Metros cada segundo: velocidad. Newtons: fuerza.')],
      ],
      luego: {
        'Desde cero: qué es la gravedad': [['Paso a paso: de qué depende',
          xpMira('dibujo', 'La gravedad es más fuerte o más débil según **dos cosas**. Y en un texto, esas ideas se buscan por los **comienzos**.', { dib: depende, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['La atracción entre dos cuerpos depende de sus masas y de la distancia.', {}],
            ['Con más masa, la atracción es mayor: la Tierra jala más que un cerro.', { a: 1 }],
            ['Si los cuerpos se alejan, la atracción se debilita.', { b: 1 }],
            ['En un texto, las primeras palabras de un párrafo anuncian su tema.', { c: 1 }],
            ['Si preguntan quién midió, busca el comienzo que habla de medir.', { d: 1 }],
            ['No tiene que ser la palabra exacta: basta que hable de lo mismo.', { e: 1 }],
          ], 'Más masa, más atracción; más distancia, menos. En un texto, empieza por los comienzos.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre la gravedad.', { modo: 'toca', meta: [0, 2], paras: [['Entre dos libros hay atracción, aunque no se note'], ['Cuanto más lejos están dos cuerpos, más fuerte se atraen'], ['A igual distancia, un planeta con más masa que la Tierra atraería más'], ['Solo la Tierra puede atraer cosas']], pista: 'Piensa en las dos cosas de las que depende y en quiénes se atraen.' }, 'Todo lo que tiene masa atrae, y más cuanta más masa tiene.')]],
        'Caer igual': [['Paso a paso: pruebas a favor y en contra',
          xpMira('dibujo', 'Una **tesis** es una idea que se defiende. Cada dato puede **apoyarla**, **debilitarla** o **no pesar**.', { dib: luna, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Imagina que se suelta una piedra en la Luna y otra igual en la Tierra.', {}],
            ['Tesis: desde la misma altura, en la Luna se tarda más en caer.', { a: 1 }],
            ['Dato: la piedra tardó más en la Luna que en la Tierra. Apoya.', { b: 1 }],
            ['Dato: tardó lo mismo en los dos lugares. Eso la debilita.', { c: 1 }],
            ['Dato: la piedra era gris. No dice nada de la caída: no pesa.', { d: 1 }],
            ['Para decidir, supón que el dato es cierto y mira a qué lado empuja.', { e: 1 }],
          ], 'Apoya si confirma lo que la tesis anuncia; debilita si muestra lo contrario.'),
          xpHaz('hoja', 'Tesis: «el aire frena a las hojas que caen». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [1, 2, 0], paras: [['La hoja tardó igual con aire que sin aire'], ['La hoja era de un árbol de mango'], ['En un tubo sin aire, la hoja cayó más rápido']], pista: 'Si el aire frena, piensa qué debería pasar al quitarlo.' }, 'Igual con aire y sin aire la debilita, el mango no pesa y caer más rápido sin aire la apoya.')]],
        'Masa y peso': [['Paso a paso: ¿masa o peso?',
          xpMira('dibujo', 'Para separar **masa** y **peso** haz dos preguntas: ¿en qué **unidad** va? y ¿**cambia** con el lugar?', { dib: bulto, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Vamos a colgar un bulto de arroz de un resorte.', {}],
            ['El bulto tiene 25 kg. Kilogramos: es su masa.', { a: 1 }],
            ['En la Tierra el resorte marca 250 N. Newtons: es su peso.', { b: 1 }, '$25 \\times 10 = 250$'],
            ['En la Luna el bulto sigue teniendo 25 kg.', { c: 1 }],
            ['Pero el resorte marcaría cerca de 42 N, la sexta parte.', { d: 1 }, '$250 \\div 6 \\approx 42$'],
            ['En casa se dice «pesa 25 kilos», pero en ciencias esa es su masa.', { e: 1 }],
          ], 'Masa: kilogramos, igual en todas partes. Peso: newtons, cambia con la gravedad.'),
          xpHaz('casillas', 'Una mochila tiene **8 kg**. En la Luna, escoge el número entero más cercano.', { filas: [{ tex: 'su peso en la Tierra', r: '80 N' }, { tex: 'su masa en la Luna', r: '8 kg' }, { tex: 'su peso en la Luna', r: '13 N' }], fichas: ['80 N', '8 kg', '13 N', '48 kg', '480 N', '1.3 kg'], pista: 'Usa 10 N por kilogramo en la Tierra y recuerda cuántas veces menor es el jalón en la Luna.' }, '$8 \\times 10 = 80$ N y $80 \\div 6$ es cerca de 13 N; la masa no cambia.')]],
        'Orbitar es caer': [['Paso a paso: ordenar lanzamientos',
          xpMira('dibujo', 'Lo que sale **de lado** desde cierta altura también cae. Su velocidad de salida decide **qué tan lejos** llega.', { dib: manguera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Se sostiene una manguera de lado, siempre a la misma altura.', {}],
            ['Con el agua saliendo a 2 m/s, el chorro toca el piso cerca.', { a: 1 }],
            ['Si sale a 4 m/s, alcanza más distancia antes de tocar el piso.', { b: 1 }],
            ['A 7 m/s llega todavía más lejos.', { c: 1 }],
            ['La gravedad baja los tres chorros; cambia cuánto avanzan de lado.', { d: 1 }],
            ['Para ordenar, pregunta qué salió con más velocidad de lado.', { e: 1 }],
          ], 'A más velocidad de lado, cae más lejos; ninguno deja de caer.'),
          xpHaz('hoja', 'Tres piedras se lanzan de lado desde la misma roca. Pon dónde cae cada una.', { modo: 'margen', rotulos: ['la más cerca', 'en el medio', 'la más lejos'], meta: [2, 0, 1], paras: [['Sale a 12 m/s'], ['Sale a 3 m/s'], ['Sale a 8 m/s']], pista: 'Ordena primero las tres velocidades.' }, 'La de 3 cae más cerca, la de 8 en medio y la de 12 más lejos.')]],
        'Más difícil: con aire, la forma importa': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar un hecho que choca de frente con una frase. Así se descubre que es falsa.', { dib: frase, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Toma la frase y fíjate en su palabra más fuerte.', {}],
              ['Frase: «la gravedad solo actúa sobre lo que va cayendo».', { a: 1 }],
              ['Hecho: un libro quieto sobre la mesa tiene peso.', { b: 1 }],
              ['El peso es gravedad, y el libro no cae: la frase es falsa.', { c: 1 }],
              ['«El libro es de papel» es verdad, pero no toca lo que dice la frase.', { d: 1 }],
              ['Una buena prueba habla del mismo asunto y dice lo contrario.', { e: 1 }],
            ], 'Busca un hecho sobre el mismo asunto que no pueda ser cierto junto con la frase.'),
            xpHaz('hoja', 'Frase falsa: «lo que cae lleva siempre la misma velocidad». Toca el hecho que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['La piedra que soltaron era gris'], ['Una piedra soltada baja cada vez más rápido'], ['La piedra cayó en el patio']], pista: 'Pregunta cuál de los hechos no deja que la frase sea cierta.' }, 'Si baja cada vez más rápido, su velocidad no es siempre la misma.')],
          ['Paso a paso: velocidad final y media',
            xpMira('dibujo', 'Si algo **se suelta** y el aire no cuenta, parte de **0** y gana unos **10 m/s** cada segundo.', { dib: caida, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['Una roca se suelta desde un acantilado y cae durante 6 segundos.', {}],
              ['Cada barra es su velocidad: sube de 10 en 10.', { a: 1 }],
              ['Empieza en 0 y llega a 6 veces 10: 60 m/s.', { b: 1 }, '$6 \\times 10 = 60$'],
              ['Si crece parejo, la velocidad media está justo entre la primera y la última.', { c: 1 }],
              ['Se suman las dos y se divide entre 2: la media es 30 m/s.', { d: 1 }, '$(0 + 60) \\div 2 = 30$'],
              ['Esto no cuenta el aire, que en caídas largas sí frena.', { e: 1 }],
            ], 'Velocidad final: 10 por los segundos. Media, si crece parejo: (inicial + final) ÷ 2.'),
            xpHaz('casillas', 'En un tubo muy alto y sin aire, una moneda se suelta y cae **7 segundos**.', { filas: [{ tex: 'velocidad al soltarla', r: '0 m/s' }, { tex: 'velocidad al final', r: '70 m/s' }, { tex: 'velocidad media', r: '35 m/s' }], fichas: ['0 m/s', '70 m/s', '35 m/s', '7 m/s', '17 m/s', '10 m/s'], pista: 'Piensa cómo empieza, cuánto gana por segundo y qué número queda a mitad de camino.' }, 'Parte de 0, llega a $7 \\times 10 = 70$ y la media es $70 \\div 2 = 35$.')],
          ['Errores sobre la gravedad',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre la gravedad.', { dib: malBien([['en órbita no hay', 'hay, y se orbita'], ['lo pesado gana', 'en vacío, empatan'], ['peso en kilogramos', 'peso en newtons'], ['sale ya con rapidez', 'soltado, parte de 0']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que arriba, en órbita, no hay gravedad. Sin ella no habría órbita.', { f1: 1 }],
              ['Error 2: creer que en el vacío gana lo más pesado. Llegan al tiempo.', { f2: 1 }],
              ['Error 3: escribir el peso en kilogramos. Es una fuerza: newtons.', { f3: 1 }],
              ['Error 4: creer que algo soltado sale ya con velocidad. Empieza en cero.', { f4: 1 }],
              ['Y distingue siempre la caída sin aire de la caída con aire.', {}],
            ], 'Hay gravedad en órbita; sin aire todo cae igual; el peso va en newtons.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una llave soltada, sin contar el aire, va a cerca de 10 m/s al cumplir 1 s'], ['Un satélite ya no siente la gravedad de la Tierra'], ['En un tubo sin aire, una tuerca y un corcho soltados juntos llegan a la par'], ['El peso de un perro es de 12 kg']], pista: 'Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.' }, 'Parte de cero y gana 10 m/s por segundo; sin aire la masa no cambia la caída.')],
        ],
      },
      practica: {
        'Paso a paso: ¿masa o peso?': ['movimiento-bascula-luna'],
        'Orbitar es caer': ['movimiento-cabina-cae'],
        'Paso a paso: ordenar lanzamientos': ['movimiento-canon-orbita'],
        'Más difícil: con aire, la forma importa': ['movimiento-pluma-moneda'],
        'Paso a paso: velocidad final y media': ['movimiento-pozo', 'completa-solucion'],
        'Errores sobre la gravedad': ['caza-error'],
      },
      cierre: 'La gravedad atrae según masa y distancia; sin aire todo cae igual; la masa no cambia, el peso sí; orbitar es caer.',
    });
  }
}
