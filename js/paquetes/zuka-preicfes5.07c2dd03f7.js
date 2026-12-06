// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-cn-movimiento.js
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
;
//#archivo js/explora-det-icf-cn-ondas.js
// Lecciones muy detalladas del mundo «icf-cn-ondas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ondas, Luz y Sonido», para quien no sabe nada de física: cada palabra (cresta, λ, hercio, normal, foco…) se
// dibuja antes de usarse, cada cuenta se resuelve despacio antes del ejercicio que la pide y los errores típicos se ven como
// situaciones. Tres simulaciones propias: el sonido que se ve, el eco que se lanza y la lente que enfoca. Ejemplos propios.
{
  const R = Math.round, PI2 = 2 * Math.PI;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const num = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Aire visto de lado como rayitas: quedan juntas donde está apretado y separadas donde está suelto. `lam`: de un apretón al
  // siguiente (px); `mod` (0 a 0.9): qué tanto se aprieta; `g`: fase en vueltas (la onda avanza al crecer); `hasta`: el frente.
  const aire = (K, x0, x1, y0, y1, lam, mod, g = 0, hasta = x1, cls = 'la') => {
    const a = mod * lam / PI2;
    let h = '';
    for (let x = x0; x <= x1 + 0.01; x += 6.5) {
      const q = x + a * Math.cos(PI2 * ((x - x0) / lam - g)) * Math.max(0, Math.min(1, (hasta - x) / 24));
      h += K.l(Math.max(x0, Math.min(x1, q)), y0, Math.max(x0, Math.min(x1, q)), y1, cls);
    }
    return h;
  };
  const parlante = K => K.r(14, 54, 12, 28, 'fz', 2) + `<g class="xv-vibra">${K.p([[26, 54], [46, 36], [46, 100], [26, 82]], 'fg')}</g>`;
  // Lo que se cree frente a lo que pasa: cada fila es una situación dibujada dos veces. La de la izquierda aparece con
  // v.f1, v.f2…; la de la derecha, con v.g1, v.g2… filas: [dibujo(K, x, y), rótulo, dibujo(K, x, y), rótulo].
  const frente = filas => (v, K) => {
    let h = K.t(87, 16, 'lo que se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([izq, ti, der, td], i) => {
      const y = 24 + i * 66;
      h += K.r(8, y, 158, 60, 'fc d', 8) + K.r(174, y, 158, 60, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], izq(K, 8, y) + K.t(87, y + 53, ti, 's tf'));
      h += K.f(v[`g${i + 1}`], K.r(174, y, 158, 60, 'fo', 8) + der(K, 174, y) + K.t(253, y + 53, td, 's'));
    });
    return h;
  };
  const F0 = { f1: 0, f2: 0, f3: 0, g1: 0, g2: 0, g3: 0 };

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // El sonido que se ve: un parlante aprieta y suelta el aire. En el aire todo sonido va a 340 m/s, así que de un apretón al
  // siguiente hay λ = 340 ÷ f. El volumen cambia cuánto se aprieta el aire (la amplitud), no esa distancia.
  SIM.modelos['ondas-sonido'] = {
    alto: 160, v: { f: 340, A: 2 },
    mandos: { f: { min: 170, max: 680, paso: 170, et: 'Frecuencia del parlante (Hz)' }, A: { min: 1, max: 4, paso: 1, et: 'Volumen (amplitud)' } },
    calc: v => ({ lam: 340 / v.f, tono: v.f < 255 ? 'grave' : v.f < 425 ? 'medio' : v.f < 595 ? 'agudo' : 'muy agudo', vol: ['suave', 'suave', 'medio', 'fuerte', 'muy fuerte'][R(v.A)] }),
    dib(v, K, c) {
      const L = c.lam * 65, a = 60 + L / 4;
      let h = parlante(K) + K.r(56, 32, 268, 72, 'fc', 6) + aire(K, 60, 320, 40, 96, L, 0.2 * v.A);
      h += K.l(a, 114, a + L, 114, 'lm') + K.l(a, 109, a, 119, 'lm') + K.l(a + L, 109, a + L, 119, 'lm');
      h += K.t(14, 20, `${R(v.f)} Hz: ${c.tono}`, 's', 'start') + K.t(326, 20, `volumen: ${c.vol}`, 's', 'end');
      return h + K.t(190, 134, `de un apretón al siguiente: ${num(c.lam)} m`, 's ta') + K.t(190, 154, 'en el aire: 340 m/s', 's tm');
    },
    lee: (v, c) => `$\\lambda = \\dfrac{340}{${v.f}} = ${num(c.lam)}\\ \\text{m}$`,
    dice: (v, c) => `A ${v.f} Hz suena ${c.tono}. El volumen aprieta más el aire, pero no cambia la distancia.`,
  };
  // El eco que se lanza: el sonido va hasta la pared y vuelve. Recorre 2 · d y tarda 2 · d ÷ 340. `p` (0 a 1) es por dónde
  // va el viaje, para la explicación que corre sola.
  SIM.modelos['ondas-eco'] = {
    alto: 170, v: { d: 170, p: 1 },
    mandos: { d: { min: 85, max: 680, paso: 85, et: 'Distancia a la pared (m)' } },
    calc: v => ({ rec: 2 * v.d, t: 2 * v.d / 340 }),
    dib(v, K, c) {
      const xw = 60 + v.d / 680 * 250, ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = VV.suelo(120) + VV.persona(36, 110) + K.r(xw, 34, 12, 86, 'fz', 2);
      h += VV.flecha(54, 66, 54 + (xw - 58) * ida, 66, 'la') + VV.flecha(xw - 4, 88, xw - 4 - (xw - 58) * vue, 88, 'lg');
      if (xw > 150) h += K.f(ida, K.t((54 + xw) / 2, 58, 'ida', 's ta')) + K.f(vue, K.t((54 + xw) / 2, 106, 'vuelta', 's tg'));
      h += K.cota(36, 132, xw, 132, `${R(v.d)} m`);
      return h + K.f(vue, K.t(14, 24, `recorre ${mil(c.rec)} m`, 's', 'start') + VV.num(300, 26, num(c.t), 's', 'ta', 'end'));
    },
    lee: (v, c) => `$2 \\cdot ${v.d} = ${c.rec}\\ \\text{m}$ · $\\dfrac{${c.rec}}{340} = ${num(c.t)}\\ \\text{s}$`,
    dice: (v, c) => `El sonido va y vuelve: recorre ${mil(c.rec)} m y el eco tarda ${num(c.t)} s.`,
  };
  // La lente que enfoca: una lente delgada de vidrio (índice 1.5) con dos caras de radio R tiene el foco a f = R
  // (1/f = (n − 1) · 2/R). La pantalla está a 6 cm: solo se ve nítido cuando el foco cae en ella.
  SIM.modelos['ondas-lente'] = {
    alto: 170, v: { R: 12 },
    mandos: { R: { min: 4, max: 12, paso: 2, et: 'Radio de las caras (cm): menos, más curva' } },
    calc: v => ({ f: v.R, en: Math.abs(v.R - 6) < 0.05 }),
    dib(v, K, c) {
      const Rp = K.n(18 * v.R), F = 100 + 18 * c.f, man = 30 * Math.abs(1 - 6 / c.f);
      let h = K.l(14, 85, 326, 85, 'lm d') + `<path class="xf fa" d="M100 33 A${Rp} ${Rp} 0 0 1 100 137 A${Rp} ${Rp} 0 0 1 100 33 Z"/>`;
      for (const d of [-30, -15, 15, 30]) {
        const ye = 85 + d * (1 - 6 / c.f);
        h += VV.flecha(14, 85 + d, 60, 85 + d, 'lg') + K.l(60, 85 + d, 100, 85 + d, 'lg') + K.l(100, 85 + d, 208, ye, 'lg');
        if (c.f > 6.05) h += K.l(208, ye, F, 85, 'lm d');
      }
      h += K.l(208, 30, 208, 140, 'gr') + K.t(208, 22, 'pantalla a 6 cm', 's tm');
      h += c.en ? VV.punto(208, 85, 'fG') : K.l(208, 85 - man, 208, 85 + man, 'lf gr') + K.c(F, 85, 4, 'fG');
      return h + K.t(14, 160, `foco a ${num(c.f)} cm de la lente`, 's', 'start') + K.t(326, 160, c.en ? 'imagen nítida' : 'imagen borrosa', `s ${c.en ? 'to' : 'tf'}`, 'end');
    },
    lee: (v, c) => `Foco a $${num(c.f)}$ cm de la lente · pantalla a $6$ cm`,
    dice: (v, c) => (c.en ? 'Los rayos se juntan justo en la pantalla: la imagen queda nítida.'
      : c.f > 6 ? 'Lente poco curva: dobla poco la luz y los rayos aún no se juntan al llegar a la pantalla.'
        : 'Lente muy curva: los rayos se cruzan antes de la pantalla y llegan otra vez abiertos.'),
  };

  // =============================================================================== 1 · frecuencia y longitud de onda
  {
    // Una cuerda (vibra atravesada) y un resorte (vibra hacia adelante y atrás).
    const lados = (v, K) => {
      const g = v.g, ym = 52 - 18 * Math.sin(PI2 * (130 / 90 - g)), xr = 170 + 9 * Math.cos(PI2 * (130 / 60 - g));
      let h = K.f(v.a, K.c(24, 52, 8, 'fz') + VV.onda(40, 52, 264, 18, 90, g, 'la gr') + K.l(308, 26, 308, 78, 'gr') + K.c(170, ym, 6, 'fF'));
      h += K.f(v.c, K.ar(196, 66, 196, 34, 'lf') + K.ar(196, 38, 196, 70, 'lf') + K.ar(226, 16, 286, 16, 'lm') + K.t(170, 100, 'transversal: vibra atravesada', 's tf'));
      h += K.f(v.b, K.c(24, 150, 8, 'fz') + aire(K, 40, 300, 132, 168, 60, 0.75, g, 300, 'la') + K.l(308, 124, 308, 176, 'gr') + K.l(xr, 128, xr, 172, 'lf gr'));
      h += K.f(v.d, K.ar(186, 120, 154, 120, 'lf') + K.ar(158, 120, 190, 120, 'lf') + K.ar(226, 120, 286, 120, 'lm'));
      return h + K.f(v.e, K.t(170, 196, 'longitudinal: va y viene al avanzar', 's tf'));
    };
    // Las partes de una onda congelada.
    const partes = (v, K) => {
      const y = x => 96 - 34 * Math.sin(PI2 * (x - 30) / 160);
      let h = K.pl(Array.from({ length: 146 }, (_, i) => [30 + 2 * i, y(30 + 2 * i)]), 'la gr');
      h += K.f(v.a, K.l(30, 96, 320, 96, 'lm d') + K.t(150, 88, 'equilibrio', 's tm'));
      h += K.f(v.b, K.c(70, 62, 5, 'fG') + K.c(230, 62, 5, 'fG') + K.t(230, 50, 'cresta', 's tg') + K.c(150, 130, 5, 'fF') + K.t(150, 152, 'valle', 's tf'));
      h += K.f(v.c, K.l(70, 96, 70, 62, 'lo gr') + K.t(70, 114, 'amplitud', 's to'));
      h += K.f(v.d, K.l(70, 32, 230, 32, 'lg') + K.l(70, 26, 70, 38, 'lg') + K.l(230, 26, 230, 38, 'lg') + K.t(150, 24, 'longitud de onda', 's tg'));
      return h + K.f(v.e, K.t(170, 182, 'longitud de onda: letra λ («lambda»)', 's ta') + K.t(170, 202, 'se mide en metros', 's tm'));
    };
    // Medir una longitud de onda con dos marcas sobre una regla en metros.
    const marca = (v, K) => {
      const X = m => 30 + m * 35, y = m => 70 - 30 * Math.cos(PI2 * (m - 1) / 3);
      let h = K.pl(Array.from({ length: 161 }, (_, i) => [X(i / 20), y(i / 20)]), 'la gr') + K.l(X(0), 134, X(8), 134, 'lm');
      for (let m = 0; m <= 8; m++) h += K.l(X(m), 130, X(m), 138, 'lm') + K.t(X(m), 154, m, 's tm');
      h += K.l(X(1), 30, X(1), 134, 'lg d') + K.l(X(v.d), 30, X(v.d), 134, 'lf d') + K.c(X(1), y(1), 5, 'fG') + K.c(X(v.d), y(v.d), 5, 'fF');
      return h + K.l(X(1), 116, X(v.d), 116, 'lf') + K.t(X(8), 20, `entre las marcas: ${num(v.d - 1)} m`, 's tf', 'end') + K.t(X(0), 20, 'regla en metros', 's tm', 'start');
    };
    // Un corcho sube y baja: contar vibraciones y mirar el reloj.
    const cuenta = (v, K) => {
      const n = v.n, fin = 40 + 32.5 * n;
      let h = K.l(40, 64, 304, 64, 'lm d') + K.l(40, 100, 304, 100, 'lm');
      [0, 1, 2].forEach(s => { h += K.l(40 + 130 * s, 96, 40 + 130 * s, 104, 'lm') + K.t(40 + 130 * s, 120, `${s} s`, 's tm'); });
      h += K.pl(Array.from({ length: Math.max(2, R((fin - 40) / 1.3) + 1) }, (_, i) => { const x = Math.min(fin, 40 + 1.3 * i); return [x, 64 - 22 * Math.sin(PI2 * (x - 40) / 32.5)]; }), 'la gr');
      h += K.c(fin, 64 - 22 * Math.sin(PI2 * (fin - 40) / 32.5), 6, 'fF');
      for (let k = 1; k <= 8; k++) h += K.f(v.a * (n >= k - 0.5 ? 1 : 0), K.t(40 + 32.5 * (k - 0.75), 32, k, 's tg'));
      h += K.f(v.a, K.t(170, 144, '8 vibraciones en 2 s', 's'));
      h += K.f(v.b, K.t(170, 164, 'frecuencia: 8 ÷ 2 = 4 Hz', 'tg'));
      h += K.f(v.e, K.t(170, 184, 'Hz, hercio: vibraciones cada segundo', 's tm'));
      h += K.f(v.c, K.t(170, 206, 'periodo: 1 ÷ 4 = 0.25 s', 'to'));
      return h + K.f(v.d, K.t(170, 226, 'más frecuencia, menos periodo', 's ta'));
    };
    // Ondas en fila: en un segundo salen f ondas de largo λ.
    const fila = (v, K) => {
      const fr = 40 + 88 * v.n;
      let h = `<g class="xv-vibra">${K.c(24, 60, 9, 'ff')}</g>` + K.l(40, 60, 310, 60, 'lm d');
      h += K.pl(Array.from({ length: Math.max(2, R(88 * v.n / 2) + 1) }, (_, i) => { const x = Math.min(fr, 40 + 2 * i); return [x, 60 - 20 * Math.sin(PI2 * (fr - x) / 88)]; }), 'la gr');
      [0, 1, 2].forEach(k => { h += K.f(v.a * (v.n >= k + 0.9 ? 1 : 0), K.cota(40 + 88 * k, 92, 128 + 88 * k, 92, '4 m', 'tg')); });
      h += K.f(v.b, K.t(170, 140, 'en 1 s salen 3 ondas: 3 Hz', 's'));
      h += K.f(v.c, K.t(170, 162, '3 × 4 m = 12 m en un segundo', 'tg'));
      h += K.f(v.d, K.t(170, 186, 'rapidez = λ × f = 12 m/s', 'ta'));
      return h + K.f(v.e, K.t(170, 210, 'longitud: λ = rapidez ÷ frecuencia', 's to'));
    };
    // Un parlante aprieta y suelta el aire.
    const sonido = (v, K) => {
      const fr = 56 + 228 * v.fr, a = 0.7 * 76 / PI2, xm = 170 + a * Math.cos(PI2 * (114 / 76 - v.g)) * Math.max(0, Math.min(1, (fr - 170) / 24));
      let h = parlante(K) + K.r(52, 30, 240, 76, 'fc', 6) + aire(K, 56, 284, 38, 98, 76, 0.7, v.g, fr) + VV.persona(314, 76);
      h += K.f(v.a, K.t(170, 18, 'juntas: apretado · separadas: suelto', 's tm'));
      h += K.f(v.c, K.l(xm, 34, xm, 102, 'lf gr') + K.t(170, 128, 'cada parte del aire solo va y viene', 's tf'));
      h += K.f(v.d, K.t(170, 150, 'avanza unos 340 m en cada segundo', 's ta'));
      return h + K.f(v.e, K.t(170, 172, 'sin aire (vacío): no hay sonido', 's tg'));
    };
    // Tono y volumen, cada uno con su par de tiras de aire.
    const tono = (v, K) => {
      const tira = (x, y, lam, mod, rot, f) => K.r(x - 4, y - 4, 148, 42, 'fc d', 6) + K.f(f, K.r(x - 4, y - 4, 148, 42, 'fc', 6) + aire(K, x, x + 140, y, y + 34, lam, mod) + K.t(x + 70, y + 54, rot, 's'));
      let h = K.t(170, 16, 'el tono es la frecuencia', 's tg') + K.t(170, 104, 'el volumen es la amplitud', 's to');
      h += tira(20, 28, 78, 0.6, 'grave: 110 Hz', v.a) + tira(180, 28, 26, 0.6, 'agudo: 880 Hz', v.b);
      h += tira(20, 116, 39, 0.2, 'suave: poca amplitud', v.c) + tira(180, 116, 39, 0.85, 'fuerte: mucha amplitud', v.d);
      return h + K.f(v.e, K.t(170, 196, 'en el mismo aire, todos: 340 m/s', 's ta')) + K.f(v.h, K.t(170, 216, 'oímos de 20 a 20 000 Hz', 's tm'));
    };
    // Un timbre y un bombillo en un frasco al que se le saca el aire. v.aire va de 100 a 0.
    const medios = (v, K) => {
      const q = v.aire / 100;
      let h = K.l(92, 152, 248, 152, 'gr') + K.r(112, 28, 116, 124, 'fc', 34) + VV.particulas(122, 40, 96, 104, R(26 * q), { r: 3, a: 10 });
      h += K.c(150, 104, 15, 'fg') + K.l(150, 119, 150, 150, 'lm') + `<g class="xv-vibra">${K.c(169, 96, 4, 'fz')}</g>`;
      h += K.c(196, 92, 11, 'fG') + K.r(191, 102, 10, 9, 'fz', 2) + K.l(196, 111, 196, 150, 'lm');
      h += K.f(v.s * q, [16, 28, 40].map(r => K.arc(104, 100, r, 150, 210, 'la')).join(''));
      h += VV.persona(40, 100, q > 0.05 ? 'lo oye' : 'silencio') + K.f(v.l, VV.flecha(232, 94, 274, 98, 'lg')) + VV.persona(300, 100, 've la luz');
      h += K.f(v.c, K.t(170, 18, 'luz, radio, microondas, rayos X', 's tg'));
      h += K.f(v.a, K.t(170, 178, 'mecánica: necesita un medio', 's ta'));
      h += K.f(v.b, K.t(170, 198, 'electromagnética: cruza el vacío', 's tg'));
      return h + K.f(v.d, K.t(170, 218, 'en el vacío: 300 000 km por segundo', 's tm'));
    };
    // El rayo y el trueno.
    const nube = (K, x) => K.c(x - 14, 36, 12, 'fz') + K.c(x + 2, 28, 13, 'fz') + K.c(x + 16, 38, 12, 'fz') + K.pl([[x + 4, 48], [x - 6, 76], [x + 8, 76], [x - 2, 110]], 'lg gr');
    const trueno = (v, K) => {
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, 280);
      h += K.f(v.l, VV.flecha(258, 60, 60, 80, 'lg') + K.t(14, 22, 'la luz llega casi al instante', 's tg', 'start'));
      for (let r = 30; r <= 230 * v.s + 0.01; r += 28) h += K.arc(280, 92, r, 172, 184, 'la');
      h += K.f(v.s, K.t(170, 136, `trueno: ${R(v.t)} s después`, 'ta'));
      h += K.f(v.a, K.t(170, 158, 'cada segundo avanza 340 m', 's'));
      h += K.f(v.b, K.t(170, 180, '340 × 4 = 1 360 m', 'tg'));
      return h + K.f(v.c, K.t(170, 202, 'casi 1.4 km', 's to'));
    };
    const tormenta = (v, K) => {
      const X = m => 40 + m * 280 / 3400, xr = X(2040), rec = 340 * v.t, xf = Math.max(14, xr - rec * 280 / 3400);
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, xr) + VV.flecha(xr - 8, 84, xf, 84, 'la gr');
      h += K.cota(40, 124, xr, 124, '2 040 m') + K.t(326, 141, `340 × ${R(v.t)} = ${mil(rec)} m`, 's ta', 'end');
      return h + K.t(14, 20, rec < 2040 ? 'el trueno aún no llega' : rec > 2040 ? 'ya pasó de largo' : 'llega justo ahora', 's', 'start');
    };
    // Tres ideas equivocadas, cada una frente a lo que pasa.
    const errores = frente([
      [(K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 21.5, y + 14, 5, 'fn d') + VV.flecha(x + 32, y + 10, x + 102, y + 10, 'lf') + K.c(x + 113.5, y + 14, 5, 'fF'), 'el corcho viaja',
        (K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 67.5, y + 14, 5, 'fG') + K.ar(x + 88, y + 30, x + 88, y + 6, 'lo') + K.ar(x + 88, y + 10, x + 88, y + 34, 'lo'), 'sube, baja y se queda'],
      [(K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lf') + VV.onda(x + 20, y + 32, 70, 5, 35, 0, 'lm'), 'el agudo llega antes',
        (K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lo') + VV.onda(x + 20, y + 32, 118, 5, 35, 0, 'lo'), 'llegan a la vez'],
      [(K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + [20, 38, 56, 74, 92].map(r => K.arc(x + 22, y + 22, r, -20, 20, 'lf')).join('') + K.c(x + 136, y + 22, 6, 'fz'), 'se oye en el espacio',
        (K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + VV.flecha(x + 36, y + 22, x + 124, y + 22, 'lg') + K.c(x + 136, y + 22, 6, 'fz'), 'solo llega la luz'],
    ]);

    xpDetalla('icf-cn-ondas-1', {
      luego: {
        'Viaja la energía': [['Paso a paso: atravesada o hacia adelante',
          xpMira('dibujo', 'El medio puede vibrar de **dos maneras** mientras la onda avanza. Compara una **cuerda** con un **resorte**.', { dib: lados, v: { g: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Toda onda avanza, pero las partes del medio pueden moverse de dos maneras.', {}],
            ['En una cuerda, la onda avanza hacia el poste y cada trozo sube y baja.', { a: 1, g: 0.5 }],
            ['El trozo vibra atravesado al avance: es una onda transversal.', { c: 1, g: 1 }],
            ['En un resorte largo, empujas y jalas una punta: viajan zonas apretadas.', { b: 1, g: 1.5 }],
            ['Cada vuelta va y viene en la misma dirección en que avanza la onda.', { d: 1, g: 2 }],
            ['Esa es una onda longitudinal. El sonido es de esta clase.', { e: 1, g: 2.5 }],
          ], 'Transversal: el medio vibra atravesado al avance. Longitudinal: vibra en la misma dirección del avance.'),
          xpHaz('hoja', 'Pon al margen cómo vibra el medio en cada onda.', { modo: 'margen', rotulos: ['transversal', 'longitudinal'], meta: [0, 1, 0, 1], paras: [['La cuerda de una guitarra que tiembla de lado a lado'], ['Un resorte de juguete al que le empujan una punta'], ['«La ola» del estadio: la gente se para y se sienta'], ['El sonido de un tambor que viaja por el aire']], pista: 'Compara hacia dónde se mueve cada parte con la dirección en que avanza la onda.' }, 'De lado frente al avance: transversal. En la misma dirección del avance: longitudinal.')],
        ['Paso a paso: cresta, valle y la letra λ',
          xpMira('dibujo', 'Para medir una onda primero hay que **nombrar sus partes**. Aquí aparece una letra nueva: **λ**.', { dib: partes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
            ['Congela una onda, como en una foto, para ponerle nombre a sus partes.', {}],
            ['La línea del medio es donde estaría la cuerda quieta: el equilibrio.', { a: 1 }],
            ['El punto más alto es la cresta y el más bajo, el valle.', { b: 1 }],
            ['La amplitud va del equilibrio a la cresta. No es de valle a cresta.', { c: 1 }],
            ['La longitud de onda es la distancia entre dos crestas seguidas.', { d: 1 }],
            ['Se escribe con la letra griega lambda, λ, y se mide en metros.', { e: 1 }],
          ], 'Amplitud: del equilibrio a la cresta. Longitud de onda, λ: de una cresta a la siguiente.'),
          xpHaz('dibujo', 'Una marca está en una cresta. Arrastra la **otra marca** hasta que entre las dos haya **una longitud de onda**.', { dib: marca, v: { d: 2.5 }, metas: { d: 4 }, alto: 226,
            manijas: [{ k: 'd', min: 1.5, max: 8, paso: 0.5, et: 'marca de la derecha (m)' }], pista: 'Busca el siguiente punto que esté igual de alto que el primero.' }, 'De la cresta en 1 m a la cresta siguiente, en 4 m: $\\lambda = 3$ m.')]],
        'Medir una onda': [['Paso a paso: contar vibraciones',
          xpMira('dibujo', '**Frecuencia** y **periodo** salen de contar vibraciones y mirar el reloj. Mira un corcho en el agua.', { dib: cuenta, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 236 }, [
            ['Una vibración completa es subir, bajar y volver al punto de partida.', { n: 1 }],
            ['Este corcho hizo 8 vibraciones completas mientras pasaban 2 segundos.', { n: 8, a: 1 }],
            ['La frecuencia reparte: cuántas vibraciones tocan en cada segundo.', { b: 1 }, '$8 \\div 2 = 4$'],
            ['Su unidad es el hercio, Hz: 4 Hz son 4 vibraciones cada segundo.', { e: 1 }],
            ['El periodo es al revés: cuánto tiempo tarda una sola vibración.', { c: 1 }, '$1 \\div 4 = 0.25$'],
            ['Son inversos: si la frecuencia sube, el periodo baja.', { d: 1 }],
          ], 'Frecuencia = vibraciones ÷ segundos, en hercios (Hz). Periodo = 1 ÷ frecuencia, en segundos.'),
          xpHaz('casillas', 'Un colibrí bate las alas **200 veces** en **4 s**.', { filas: [{ tex: 'frecuencia del aleteo', r: '50 Hz' }, { tex: 'periodo: lo que tarda un aleteo', r: '0.02 s' }], fichas: ['50 Hz', '0.02 s', '800 Hz', '0.5 s', '4 Hz'], pista: 'Reparte los aleteos entre los segundos; el periodo es 1 entre ese resultado.' }, '$200 \\div 4 = 50$ Hz y $1 \\div 50 = 0.02$ s.')],
        ['Paso a paso: la cuenta de la rapidez',
          xpMira('dibujo', 'La fórmula **v = λ · f** no se memoriza a ciegas: sale de **poner ondas en fila**.', { dib: fila, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 220 }, [
            ['Cada vez que la mano vibra una vez, sale una onda completa.', { n: 1 }],
            ['Esa onda mide una longitud de onda: aquí λ vale 4 metros.', { a: 1 }],
            ['La mano vibra 3 veces por segundo: en un segundo salen 3 ondas.', { n: 3, b: 1 }],
            ['Puestas en fila, la primera ya va en 12 metros: 3 veces 4.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Recorrió 12 metros en un segundo: su rapidez es 12 m/s.', { d: 1 }, '$v = \\lambda \\cdot f$'],
            ['Al revés: la longitud es la rapidez dividida entre la frecuencia.', { e: 1 }, '$\\lambda = v \\div f$'],
          ], 'En un segundo salen f ondas de largo λ: rapidez = λ × f. Para la longitud, rapidez ÷ frecuencia.'),
          simHaz('onda', 'Esta onda viaja a 8 m/s. Mueve la **frecuencia** hasta que cada onda mida **1 m**.', { v: { f: 2, A: 2 }, mueve: ['f'], hasta: c => c.lam === 1, sol: { f: 8 } }, 'Para que $\\lambda \\cdot f$ dé 8 con $\\lambda = 1$ m, hacen falta 8 ondas por segundo.')]],
        'La rapidez': [['El sonido: aire que se aprieta',
          xpMira('dibujo', 'El **sonido** también es una onda, pero no se ve. Mira qué le hace un parlante al **aire**.', { dib: sonido, v: { fr: 0, g: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
            ['Un parlante vibra: su cono empuja el aire de adelante y luego lo suelta.', { fr: 0.2, g: 0.25 }],
            ['El aire empujado queda apretado y empuja al aire que sigue.', { fr: 0.55, g: 1, a: 1 }],
            ['Así viajan zonas apretadas y zonas sueltas: eso es el sonido.', { fr: 1, g: 2 }],
            ['El aire no viaja hasta tu oído: cada parte solo va y viene.', { g: 2.5, c: 1 }],
            ['En el aire avanza unos 340 metros cada segundo: más de tres canchas de fútbol.', { g: 3, d: 1 }],
            ['Sin aire no hay qué apretar: en el vacío el sonido no viaja.', { g: 3.5, e: 1 }],
          ], 'El sonido: zonas de aire apretado y suelto que viajan a unos 340 m/s. Sin un medio no hay sonido.'),
          simHaz('ondas-sonido', 'Sube la **frecuencia** del parlante hasta que de un apretón al siguiente haya **0.5 m**.', { v: { f: 170, A: 2 }, mueve: ['f'], hasta: c => c.lam === 0.5, sol: { f: 680 },
            predice: { q: 'Si el parlante vibra más veces por segundo, los apretones de aire quedan…', ops: ['más juntos', 'más separados', 'igual'], bien: 0, porque: 'El aire lleva todos los sonidos a 340 m/s: más apretones por segundo van más juntos.' } }, 'En el mismo aire, más frecuencia da menos longitud de onda: $340 \\div 680 = 0.5$ m.')],
        ['Agudo o fuerte: tono y volumen',
          xpMira('dibujo', 'Subir el **volumen** y cantar más **agudo** no son lo mismo. Cada uno cambia una medida distinta de la onda.', { dib: tono, v: { a: 0, b: 0, c: 0, d: 0, e: 0, h: 0 }, alto: 226 }, [
            ['Dos cosas distintas cambian en un sonido: el tono y el volumen.', {}],
            ['Un bajo vibra pocas veces por segundo: suena grave.', { a: 1 }],
            ['Un pito vibra muchas veces por segundo: suena agudo. El tono es la frecuencia.', { b: 1 }],
            ['Si tocas suave, el aire se aprieta poco: la amplitud es pequeña.', { c: 1 }],
            ['Si tocas fuerte, se aprieta mucho. El volumen es la amplitud.', { d: 1 }],
            ['Grave o agudo, suave o fuerte: en el mismo aire todos viajan igual de rápido.', { e: 1 }],
            ['El oído humano capta de unos 20 a 20 000 Hz; más arriba es ultrasonido.', { h: 1 }],
          ], 'Tono (grave o agudo): frecuencia. Volumen (suave o fuerte): amplitud. La rapidez no depende de ellos.'),
          simHaz('ondas-sonido', 'Este pito suena agudo y suave. Déjalo lo **más grave** y lo **más fuerte** que permitan los mandos.', { v: { f: 680, A: 1 }, hasta: (c, v) => v.f === 170 && v.A === 4, sol: { f: 170, A: 4 } }, 'Grave: menos frecuencia. Fuerte: más amplitud. Son dos mandos que no dependen uno del otro.')],
        ['Con medio o sin medio',
          xpMira('dibujo', 'Hay ondas que **necesitan un medio** y ondas que **no**. Un timbre y un bombillo en un frasco lo muestran.', { dib: medios, v: { aire: 100, s: 0, l: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 228 }, [
            ['Dentro de un frasco con aire hay un timbre que suena y un bombillo encendido.', { s: 1, l: 1 }],
            ['El sonido necesita un medio que vibre: aire, agua, una pared. Es una onda mecánica.', { a: 1 }],
            ['Una bomba saca el aire del frasco: poco a poco el timbre deja de oírse.', { aire: 40 }],
            ['Sin aire, adentro queda vacío: el timbre sigue golpeando, pero no se oye.', { aire: 0 }],
            ['El bombillo se sigue viendo: la luz no necesita ningún medio.', { b: 1 }],
            ['La luz es una onda electromagnética, como la radio y los rayos X.', { c: 1 }],
            ['En el vacío, toda la luz va a unos 300 000 km cada segundo, sea del color que sea.', { d: 1 }],
          ], 'Mecánicas (sonido, olas, temblores): necesitan medio. Electromagnéticas (luz, radio): cruzan el vacío.'),
          xpHaz('dibujo', 'Saca el **aire** del frasco hasta que el timbre **ya no se oiga**. Fíjate en qué pasa con la luz.', { dib: medios, v: { aire: 100, s: 1, l: 1, a: 0, b: 0, c: 0, d: 0 }, metas: { aire: 0 }, alto: 226,
            manijas: [{ k: 'aire', min: 0, max: 100, paso: 25, et: 'aire que queda en el frasco (%)' }], pista: 'El sonido necesita algo que vibre entre el timbre y tu oído.' }, 'Sin aire el sonido no pasa, pero la luz del bombillo sigue llegando: no necesita medio.')]],
        'Más difícil: cuando la onda cambia de medio': [['Paso a paso: del trueno a la distancia',
          xpMira('dibujo', 'Se ve el **rayo** y un rato después suena el **trueno**. Con ese tiempo se saca **a qué distancia** cayó.', { dib: trueno, v: { l: 0, s: 0, t: 0, a: 0, b: 0, c: 0 }, alto: 212 }, [
            ['En una tormenta, el rayo produce luz y sonido en el mismo instante.', {}],
            ['La luz viaja tan rápido que te llega casi de inmediato: ves el destello.', { l: 1 }],
            ['El sonido va mucho más lento: el trueno viene en camino mientras cuentas.', { s: 0.5, t: 2 }],
            ['Llega a los 4 segundos. Cada segundo, el sonido avanzó 340 metros.', { s: 1, t: 4, a: 1 }],
            ['Multiplica la rapidez por el tiempo: 340 por 4 son 1 360 metros.', { b: 1 }, '$340 \\times 4 = 1\\,360$'],
            ['Mil metros hacen un kilómetro: el rayo cayó a casi 1.4 km.', { c: 1 }, '$1\\,360 \\div 1\\,000 = 1.36$'],
          ], 'Distancia del rayo = 340 m/s × los segundos que tarda el trueno. Entre 1 000 para pasar a km.'),
          xpHaz('dibujo', 'Otro rayo cayó a **2 040 m**. Pon cuántos **segundos** tarda en llegarte su trueno.', { dib: tormenta, v: { t: 2 }, metas: { t: 6 }, alto: 200,
            manijas: [{ k: 't', min: 1, max: 10, paso: 1, et: 'segundos entre el rayo y el trueno' }], pista: 'Busca cuántas veces caben 340 m en esa distancia.' }, '$2\\,040 \\div 340 = 6$ s.')],
        ['Errores sobre las ondas',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes, cada una frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una creencia y, al lado, lo que ocurre en realidad.', {}],
            ['Se cree que la ola arrastra al corcho hasta la orilla, como una banda que lo lleva.', { f1: 1 }],
            ['En realidad el corcho sube, baja y se queda. Lo que viaja es la energía.', { g1: 1 }],
            ['Se cree que un sonido agudo viaja más rápido que uno grave.', { f2: 1 }],
            ['En el mismo aire todos van a 340 m/s: la rapidez la pone el medio.', { g2: 1 }],
            ['En las películas, las naves explotan con estruendo en el espacio.', { f3: 1 }],
            ['En el vacío no hay medio que vibre: se vería la luz, pero no se oiría nada.', { g3: 1 }],
          ], 'Viaja la energía, no la materia; la rapidez la pone el medio; sin medio no hay sonido, pero sí luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En una cuerda, la cinta amarrada en la mitad viaja hasta el poste con la onda'], ['Un trueno grave y un pito agudo recorren 340 m de aire en el mismo tiempo'], ['Si gritas más fuerte, tu voz llega antes al otro lado de la cancha'], ['Un astronauta ve la explosión de un cohete lejano, pero no la oye']], pista: 'Revisa en cada una qué es lo que viaja y quién decide la rapidez.' }, 'La rapidez la pone el aire, no el tono ni el volumen; y sin medio no hay sonido, pero sí luz.')]],
      },
      practica: {
        'Medir una onda': ['ondas-mide-cuerda'],
        'Paso a paso: contar vibraciones': ['ondas-destello-corcho'],
        'Paso a paso: la cuenta de la rapidez': ['ondas-cresta-orilla'],
        'Agudo o fuerte: tono y volumen': ['ondas-pito-pantalla'],
        'Más difícil: cuando la onda cambia de medio': ['ondas-dos-cuerdas'],
        'Paso a paso: del trueno a la distancia': ['completa-solucion'],
        'Errores sobre las ondas': ['caza-error'],
      },
      cierre: 'Una onda lleva energía, no materia. El medio pone la rapidez, $v = \\lambda f$; el tono es frecuencia y el volumen, amplitud.',
    });
  }

  // ====================================================================================== 2 · reflexión y refracción
  {
    // El rayo y el ángulo con la mesa. Con v.q se marca lo que falta para la perpendicular; con v.m no se rotula el rayo.
    const rayos = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 180 - v.g);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'mesa', 's tm', 'end');
      h += K.f(v.p, K.l(170, 150, 170, 30, 'lm d') + K.t(178, 24, 'perpendicular: 90°', 's tm', 'start'));
      h += K.f(v.q, K.ang(O, P, [170, 30], 60, '?', 'fa', 'ta'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 38, `${R(v.g)}°`, 'fg', 'tg'));
      h += K.f(v.r, VV.flecha(P[0], P[1], 170, 150, 'la gr') + (v.m ? '' : K.c(P[0], P[1], 7, 'fG') + K.t(P[0] - 12, P[1] - 12, 'rayo', 's', 'end')));
      return h + K.f(v.e, K.t(170, 190, 'de la mesa a la perpendicular: 90°', 's ta'));
    };
    // Tres destinos de la luz: pasar, rebotar o quedarse.
    const destinos = (v, K) => {
      const llega = cx => VV.flecha(cx - 34, 40, cx - 3, 93, 'la gr');
      let h = K.f(v.d, K.t(170, 20, 'absorber: quedarse con la energía', 's tf'));
      h += K.f(v.a, llega(60) + K.r(20, 96, 80, 10, 'fa', 2) + VV.flecha(63, 109, 86, 150, 'la gr') + VV.flecha(63, 93, 94, 40, v.a > 1.5 ? 'lg gr' : 'lm') + K.t(60, 172, 'vidrio', '') + K.t(60, 190, 'casi toda pasa', 's tm'));
      h += K.f(v.b, llega(170) + K.r(130, 96, 80, 10, 'fz', 2) + VV.flecha(173, 93, 204, 40, 'la gr') + K.t(170, 172, 'espejo', '') + K.t(170, 190, 'casi toda rebota', 's tm'));
      h += K.f(v.c, llega(280) + K.c(280, 101, 17, 'ff sn') + K.r(240, 96, 80, 10, 'fk', 2) + K.t(280, 172, 'tela negra', '') + K.t(280, 190, 'se absorbe', 's tm'));
      return h + K.f(v.e, K.t(170, 212, 'casi siempre: un poco de cada una', 's ta'));
    };
    // Del ángulo con el espejo al ángulo con la normal.
    const normal = (v, K) => {
      const O = [170, 150], e = v.e, P = K.at(170, 150, 105, 180 - e), Q = K.at(170, 150, 105, e), N = [170, 36];
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end');
      h += K.f(v.n, K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 40, `${R(e)}°`, 'fg', 'tg'));
      h += K.f(v.b, K.ang(O, P, N, 56, `${R(90 - e)}°`, 'fa', 'ta'));
      h += K.f(v.s, K.ang(O, Q, N, 56, `${R(90 - e)}°`, 'fo', 'to') + VV.flecha(170, 150, Q[0], Q[1], 'lo gr'));
      h += VV.flecha(P[0], P[1], 170, 150, 'la gr');
      return h + K.f(v.t, K.t(170, 190, 'con el espejo + con la normal = 90°', 's ta'));
    };
    // Un brazo que se abre desde la normal hasta quedar encima del rayo.
    const brazo = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 160), B = K.at(170, 150, 96, 90 + v.n);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end') + K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm');
      h += K.ang(O, P, [30, 150], 62, '20°', 'fg', 'tg') + K.sec(170, 150, 40, 90, 90 + v.n, 'fa') + K.l(170, 150, B[0], B[1], 'lf');
      return h + VV.flecha(P[0], P[1], 170, 150, 'la gr') + K.t(326, 96, `desde la normal: ${R(v.n)}°`, 's ta', 'end');
    };
    // Ruedas que pasan del pavimento a la arena: la que entra primero se frena y el eje gira.
    const frena = (v, K) => {
      const g1 = 45 * Math.PI / 180, g2 = 28 * Math.PI / 180, s = v.s;
      const A = [150 - 100 * Math.sin(g1), 100 - 100 * Math.cos(g1)], B = [150 + 100 * Math.sin(g2), 100 + 100 * Math.cos(g2)];
      const C = s <= 1 ? [K.lerp(A[0], 150, s), K.lerp(A[1], 100, s)] : [K.lerp(150, B[0], s - 1), K.lerp(100, B[1], s - 1)];
      const th = g1 + (g2 - g1) * Math.max(0, Math.min(1, (s - 0.85) / 0.3)), ex = 17 * Math.cos(th), ey = -17 * Math.sin(th);
      let h = K.r(14, 100, 312, 100, 'fa sn', 0) + K.l(14, 100, 326, 100) + K.t(326, 22, 'pavimento: rápido', 's tm', 'end') + K.t(326, 192, 'arena: lento', 's tm', 'end');
      h += K.f(v.n, K.l(150, 16, 150, 196, 'lm d') + K.t(156, 44, 'normal', 's tm', 'start'));
      h += K.f(v.r, K.pl([A, [150, 100], B], 'lg gr'));
      h += K.f(s > 0.01 ? 1 : 0, K.l(C[0] - ex, C[1] - ey, C[0] + ex, C[1] + ey, 'gr') + K.c(C[0] - ex, C[1] - ey, 6, 'fz') + K.c(C[0] + ex, C[1] + ey, 6, 'fz'));
      h += K.f(v.a, K.t(326, 90, 'aire: 300 000 km/s', 's ta', 'end') + K.t(326, 118, 'agua: 225 000 km/s', 's ta', 'end'));
      return h + K.f(v.e, K.t(14, 192, 'de frente: no se quiebra', 's tg', 'start'));
    };
    // La moneda en la taza. La línea de mirada roza el borde (50° con la vertical) y, con agua hasta h, se quiebra en la
    // superficie (ley de Snell con 1.33): xb es el punto del fondo que el ojo alcanza a ver. La moneda va de 128 a 148.
    const T50 = Math.tan(50 * Math.PI / 180), TW = Math.tan(Math.asin(Math.sin(50 * Math.PI / 180) / 1.33));
    const xb = h => 230 - (100 - h) * T50 - h * TW;
    const moneda = (v, K) => {
      const a = v.h, ys = 170 - a, xs = 230 - (100 - a) * T50, b = xb(a);
      let h = K.r(110, ys, 120, a, 'fa sn', 0) + K.pl([[110, 62], [110, 170], [230, 170], [230, 70]], 'gr') + K.r(128, 164, 20, 6, 'fG', 2);
      h += K.c(288, 22, 7, 'fz') + K.c(285.5, 24, 2.5, 'fk') + K.t(326, 46, 'ojo', 's tm', 'end');
      h += K.f(v.r, K.pl([[283, 26], [230, 70], [xs, ys], [b, 170]], 'la'));
      h += K.f(v.b, K.l(140, 164, 230, 78, 'lf') + K.t(14, 22, 'recta: choca con la pared', 's tf', 'start'));
      h += K.f(v.n, K.l(xs, ys - 28, xs, ys + 34, 'lm d') + K.t(xs - 6, ys - 18, 'normal', 's tm', 'end'));
      h += K.f(v.g, K.l(xs, ys, 138, ys + (xs - 138) / T50, 'lm d') + K.r(128, ys + (xs - 138) / T50 - 3, 20, 6, 'fn d', 2));
      h += K.f(v.m, K.t(100, 150, 'se ve aquí', 's tg', 'end') + K.t(100, 174, 'está aquí', 's tm', 'end'));
      h += K.f(v.k, K.t(14, 22, b >= 148 ? 'ya la ve entera' : b >= 128 ? 'ya ve un pedazo' : 'el borde la tapa', 's', 'start'));
      return h + K.f(v.e, K.t(170, 200, 'parece menos honda de lo que es', 's ta'));
    };
    // Un prisma separa la luz blanca.
    const prisma = (v, K) => {
      let h = K.p([[150, 40], [100, 140], [200, 140]], 'fc') + K.f(v.w, K.l(20, 112, 125, 90, 'gr'));
      h += K.f(v.p, K.l(125, 90, 175, 90, 'lm'));
      [['lf', 96, 'rojo', 'tf'], ['lo', 116, 'verde', 'to'], ['la', 136, 'azul', 'ta']].forEach(([l, y, s, t]) => { h += K.f(v.c, K.l(175, 90, 288, K.lerp(104, y, Math.min(1, v.c)), `${l} gr`) + K.t(294, y + 4, s, `s ${t}`, 'start')); });
      h += K.f(v.o, K.t(170, 22, 'rojo: se dobla menos · azul: más', 's tm'));
      h += K.f(v.a, K.t(170, 180, 'cada color se dobla distinto', 's ta'));
      h += K.f(v.b, K.c(52, 158, 9, 'fa') + K.t(170, 200, 'una gota de lluvia: prisma diminuto', 's tg'));
      return h + K.f(v.g, K.arc(52, 168, 40, 20, 160, 'lf') + K.arc(52, 168, 34, 20, 160, 'lo') + K.arc(52, 168, 28, 20, 160, 'la'));
    };
    // Un barco mide el fondo con un eco.
    const sonar = (v, K) => {
      const ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = K.r(14, 44, 312, 110, 'fa sn', 0) + K.p([[56, 30], [132, 30], [120, 44], [66, 44]], 'fz') + K.l(94, 30, 94, 12, 'lm') + K.pl(Array.from({ length: 40 }, (_, i) => [14 + i * 8, 154 + (i % 2) * 5]), 'lm');
      h += VV.flecha(84, 48, 84, 48 + 100 * ida, 'la') + VV.flecha(104, 148, 104, 148 - 100 * vue, 'lg');
      h += K.f(v.a, K.t(232, 72, 'recorrido: 1 500 × 1.2', 's')) + K.f(v.b, K.t(232, 92, '= 1 800 m, ida y vuelta', 's tg'));
      h += K.f(v.c, K.t(232, 116, 'profundidad: 1 800 ÷ 2', 's')) + K.f(v.d, K.t(232, 138, '= 900 m', 'to'));
      h += K.f(v.e, K.t(170, 182, 'en el agua: 1 500 m/s, no 340', 's ta'));
      return h + K.f(v.f, K.t(170, 204, 'así trabajan el sonar y la ecografía', 's tm'));
    };
    // Tres errores, cada uno frente a lo que pasa.
    const espejito = (K, x, y, g, cls) => K.l(x + 20, y + 40, x + 138, y + 40, 'gr') + K.l(x + 79, y + 40, x + 79, y + 4, 'lm d') + K.l(...K.at(x + 79, y + 40, 36, 150), x + 79, y + 40, 'la') + K.ar(x + 79, y + 40, ...K.at(x + 79, y + 40, 36, g), cls);
    const pared = (K, x, y) => K.c(x + 18, y + 24, 6, 'fz') + K.r(x + 134, y + 6, 8, 36, 'fz', 2);
    const vaso = (K, x, y) => K.r(x + 56, y + 20, 46, 22, 'fa sn', 0) + K.pl([[x + 56, y + 6], [x + 56, y + 42], [x + 102, y + 42], [x + 102, y + 6]], '');
    const errores = frente([
      [(K, x, y) => espejito(K, x, y, 60, 'lf'), '«sale a 30°»', (K, x, y) => espejito(K, x, y, 30, 'lo'), 'sale a 60° de la normal'],
      [(K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 24, x + 130, y + 24, 'lf'), '340 × 4 = 1 360 m',
        (K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 16, x + 130, y + 16, 'lo') + VV.flecha(x + 130, y + 32, x + 28, y + 32, 'lo'), 'la mitad: 680 m'],
      [(K, x, y) => vaso(K, x, y) + K.pl([[x + 98, y + 2], [x + 86, y + 20], [x + 64, y + 40]], 'lf gr'), 'el pitillo se dobla',
        (K, x, y) => vaso(K, x, y) + K.l(x + 92, y + 2, x + 66, y + 40, 'lo gr') + K.pl([[x + 68, y + 38], [x + 96, y + 20], [x + 140, y + 8]], 'lg') + K.c(x + 146, y + 7, 4, 'fz'), 'se dobla la luz'],
    ]);

    xpDetalla('icf-cn-ondas-2', {
      antes: [
        ['Desde cero: rayos y ángulos',
          xpMira('dibujo', 'Para seguir a la luz hacen falta dos ideas de dibujo: el **rayo** y el **ángulo**, que se mide en **grados**.', { dib: rayos, v: { g: 30, r: 0, a: 0, p: 0, e: 0, q: 0, m: 0 }, alto: 200 }, [
            ['En la lección pasada viste que la luz es una onda que cruza hasta el vacío.', {}],
            ['Su camino se dibuja con una línea recta con flecha, llamada rayo.', { r: 1 }],
            ['Un ángulo mide la abertura entre dos líneas. Se cuenta en grados.', { a: 1 }],
            ['Si el rayo se levanta, el ángulo con la mesa crece: de 30° a 60°.', { g: 60 }],
            ['A 90° el rayo cae derecho, como la esquina de una hoja: es perpendicular.', { g: 90, p: 1 }],
            ['De la mesa a la perpendicular siempre hay 90°: recuérdalo para lo que viene.', { e: 1 }],
          ], 'Rayo: el camino recto de la luz. Ángulo: abertura en grados. Perpendicular: forma 90°.'),
          xpHaz('dibujo', 'Arrastra la punta del **rayo** hasta que le falten **20°** para quedar perpendicular a la mesa.', { dib: (v, K) => rayos({ g: v.g, r: 1, a: 1, p: 1, e: 0, q: 1, m: 1 }, K), v: { g: 30 }, metas: { g: 70 }, alto: 200,
            manijas: [{ k: 'g', min: 10, max: 90, paso: 10, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 112, 180 - v.g), de: (x, y) => Math.atan2(150 - y, 170 - x) * 180 / Math.PI }], pista: 'Perpendicular es 90°. Réstale lo que le falta.' }, '$90 - 20 = 70°$ con la mesa.')],
      ],
      luego: {
        'Desde cero: la luz cambia de camino': [['Tres destinos: rebotar, pasar o quedarse',
          xpMira('dibujo', 'Antes de los ángulos: al llegar a un material, una onda puede **rebotar**, **pasar** o ser **absorbida**.', { dib: destinos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Cuando la luz, o el sonido, llega a una superficie puede tener tres destinos.', {}],
            ['En un vidrio limpio casi toda pasa al otro lado; una parte pequeña rebota.', { a: 1 }],
            ['Por eso de noche te ves en la ventana: es esa parte pequeña que rebota.', { a: 2 }],
            ['En un espejo casi toda rebota: eso es reflejar.', { b: 1 }],
            ['Una tela negra se queda con casi toda la luz: la absorbe y se calienta.', { c: 1 }],
            ['Absorber es quedarse con la energía de la onda. Las cortinas absorben el sonido.', { d: 1 }],
            ['Casi siempre pasan las tres cosas a la vez, en distinta cantidad.', { e: 1 }],
          ], 'Reflejar: rebota. Transmitir: pasa. Absorber: se queda y calienta. Suelen ocurrir las tres a la vez.'),
          xpHaz('hoja', 'Pon al margen a dónde va a parar **casi toda** la onda en cada caso.', { modo: 'margen', rotulos: ['rebota', 'pasa', 'se absorbe'], meta: [0, 2, 1, 2], paras: [['Te miras en una cuchara brillante'], ['Una camiseta oscura se calienta mucho al sol'], ['Ves la calle a través de la ventana del bus'], ['En un cuarto con alfombra y cojines casi no retumba la voz']], pista: 'Pregunta si la onda vuelve, sigue al otro lado o se queda en el material.' }, 'Cuchara: rebota. Ventana: pasa. Camiseta y alfombra: absorben.')],
        ['Paso a paso: del espejo a la normal',
          xpMira('dibujo', 'En los problemas, el ángulo a veces se da **con el espejo** y a veces **con la normal**. Aprende a pasar de uno a otro.', { dib: normal, v: { e: 40, a: 0, n: 0, b: 0, s: 0, t: 0 }, alto: 200 }, [
            ['Un rayo llega a un espejo. Hay dos maneras de medir qué tan inclinado viene.', {}],
            ['Una es el ángulo con el espejo: aquí, 40°.', { a: 1 }],
            ['La normal es una línea imaginaria perpendicular al espejo: forma 90° con él.', { n: 1 }],
            ['El otro ángulo va del rayo a la normal. Entre los dos completan esos 90°.', { b: 1 }, '$90 - 40 = 50$'],
            ['La ley de la reflexión usa siempre el de la normal: sale a 50° de ella.', { s: 1 }],
            ['Si te dan el ángulo con el espejo, primero réstalo de 90°.', { t: 1 }],
            ['Más acostado sobre el espejo: menos con el espejo y más con la normal.', { e: 30 }],
          ], 'Ángulo con la normal = 90° − ángulo con el espejo. La reflexión se mide desde la normal.'),
          xpHaz('dibujo', 'El rayo forma **20° con el espejo**. Abre el **brazo** desde la normal hasta dejarlo encima del rayo.', { dib: brazo, v: { n: 25 }, metas: { n: 70 }, alto: 200,
            manijas: [{ k: 'n', min: 0, max: 90, paso: 5, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 96, 90 + v.n), de: (x, y) => Math.atan2(170 - x, 150 - y) * 180 / Math.PI }], pista: 'Entre el espejo y la normal hay 90°: quítale lo que ya ocupa el rayo.' }, '$90 - 20 = 70°$ con la normal.')]],
        'El eco': [['Paso a paso: lanzar un eco',
          simMira('ondas-eco', 'Ahora **lanza tú el eco**. El sonido hace dos viajes: uno de **ida** y otro de **vuelta**.', { d: 425, p: 0 }, [
            ['Lanzas un grito frente a un cerro que está a 425 metros.', {}],
            ['El sonido viaja hasta el cerro: es la ida, 425 metros.', { p: 0.5 }],
            ['Rebota y regresa: es la vuelta, otros 425. Lo que oyes es el eco.', { p: 1 }],
            ['En total recorrió 850 metros. A 340 m/s tarda 2.5 segundos.', {}, '$850 \\div 340 = 2.5$'],
            ['Si el cerro estuviera más cerca, el eco volvería más pronto.', { d: 170 }],
            ['Al revés: con el tiempo sacas el recorrido, y la distancia es la mitad.', { d: 425 }],
          ], 'Tiempo del eco = (2 × distancia) ÷ rapidez. Distancia = (rapidez × tiempo) ÷ 2.'),
          simHaz('ondas-eco', 'Mueve la **pared** hasta que el eco tarde **3.5 s** en volver.', { v: { d: 170 }, mueve: ['d'], hasta: c => Math.abs(c.t - 3.5) < 1e-9, sol: { d: 595 },
            predice: { q: 'Si alejas la pared al doble de distancia, el eco tarda…', ops: ['lo mismo', 'el doble', 'la mitad'], bien: 1, porque: 'Doble distancia es doble ida y doble vuelta: el sonido recorre el doble.' } }, '$340 \\cdot 3.5 = 1\\,190$ m de ida y vuelta: la pared está a 595 m.')],
        ['Paso a paso: por qué se quiebra el pitillo',
          xpMira('dibujo', 'El pitillo se ve quebrado porque la luz **cambia de rapidez** al cambiar de material. Mira por qué eso la hace **girar**.', { dib: frena, v: { s: 0, r: 0, n: 0, a: 0, e: 0 }, alto: 204 }, [
            ['La luz cambia de rapidez según el material: en el agua va más lento que en el aire.', {}],
            ['Imagina dos ruedas unidas por un eje que pasan del pavimento a la arena.', { s: 0.8 }],
            ['Entran inclinadas: una rueda toca la arena primero y se frena antes que la otra.', { s: 1 }],
            ['Mientras la otra sigue rápido, el eje gira. Ya adentro, avanza en otra dirección.', { s: 1.6 }],
            ['Con la luz pasa igual: al frenarse, su camino se quiebra hacia la normal.', { r: 1, n: 1 }],
            ['En el aire va a unos 300 000 km/s; en el agua, a 225 000; en el vidrio, a 200 000.', { a: 1 }],
            ['Si entran de frente, las dos ruedas frenan a la vez: no hay giro.', { e: 1 }],
          ], 'Al entrar inclinada a un medio más lento, la luz gira hacia la normal; de frente, no se desvía.'),
          simHaz('rayo', 'Abajo hay vidrio. Mueve el **ángulo de llegada** hasta que el rayo de adentro quede a **13°** de la normal.', { v: { i: 60, n: 1.5 }, mueve: ['i'], hasta: c => Math.round(c.refr) === 13, sol: { i: 20 } }, 'Menos inclinado llega, menos inclinado entra; y en el vidrio siempre queda más cerca de la normal.')]],
        Doblarse: [['La moneda que aparece',
          xpMira('dibujo', 'La refracción **engaña al ojo**: una moneda escondida aparece cuando se echa agua. Sigue el camino de la luz.', { dib: moneda, v: { h: 0, r: 0, b: 0, n: 0, g: 0, m: 0, k: 0, e: 0 }, alto: 212 }, [
            ['Una moneda en el fondo de una taza. Desde donde miras, el borde la tapa.', { r: 1 }],
            ['La luz de la moneda viaja recta y choca contra la pared: no llega al ojo.', { b: 1 }],
            ['Alguien echa agua. Al salir del agua al aire, la luz va más rápido y se quiebra.', { h: 80, b: 0 }],
            ['Ese quiebre la aleja de la normal y la hace pasar por encima del borde.', { n: 1 }],
            ['El ojo supone que la luz vino en línea recta, y ve la moneda más arriba.', { g: 1, m: 1 }],
            ['Por eso una piscina parece menos honda y un pitillo parece partido.', { e: 1 }],
          ], 'Al salir del agua la luz se aleja de la normal; el ojo la cree recta y ve los objetos más arriba.'),
          xpHaz('dibujo', 'Echa **agua** en la taza hasta que el ojo alcance a ver la moneda **entera**.', { dib: moneda, v: { h: 0, r: 1, b: 0, n: 0, g: 0, m: 0, k: 1, e: 0 }, cumple: v => xb(v.h) >= 148, sol: { h: 80 }, alto: 236,
            manijas: [{ k: 'h', min: 0, max: 100, paso: 10, et: 'agua en la taza (%)' }], pista: 'Con más agua, la luz se quiebra más arriba y alcanza a pasar sobre el borde.' }, 'Con agua suficiente, la luz de la moneda se quiebra en la superficie y libra el borde.')],
        ['Lentes: la lupa y las gafas',
          simMira('ondas-lente', 'Una **lente** usa la refracción a propósito. Así funcionan la **lupa**, las **gafas** y tu propio ojo.', { R: 12 }, [
            ['Una lente es un vidrio de caras curvas. La luz se refracta al entrar y al salir.', {}],
            ['Si es más gruesa en el centro, dobla los rayos hacia adentro y los junta.', { R: 8 }],
            ['El punto donde se juntan se llama foco. Con una lupa al sol, ahí se quema el papel.', { R: 6 }],
            ['Más curva la lente, más dobla la luz: el foco queda más cerca.', { R: 4 }],
            ['Tu ojo tiene una lente propia; la pantalla del fondo es la retina.', { R: 6 }],
            ['Si tu ojo enfoca antes o después de la retina, ves borroso.', { R: 10 }],
            ['Las gafas son otra lente que corrige el camino para que el foco caiga en la retina.', { R: 6 }],
          ], 'Una lente curva refracta los rayos y los junta en el foco; más curva, foco más cerca. Las gafas lo ajustan.'),
          simHaz('ondas-lente', 'Cambia la **curvatura** de la lente hasta que los rayos se junten justo en la **pantalla**.', { v: { R: 12 }, hasta: c => c.en, sol: { R: 6 },
            predice: { q: 'Para acercar el foco a la lente, sus caras deben ser…', ops: ['más planas', 'más curvas', 'más anchas'], bien: 1, porque: 'Una cara más curva desvía más cada rayo, y se cruzan más cerca de la lente.' } }, 'Con caras de 6 cm de radio, esta lente de vidrio tiene el foco a 6 cm: justo en la pantalla.')],
        ['El prisma y el arcoíris',
          xpMira('dibujo', 'Un **prisma** de vidrio separa la luz blanca en colores. La misma idea explica el **arcoíris**.', { dib: prisma, v: { w: 0, p: 0, c: 0, o: 0, a: 0, b: 0, g: 0 }, alto: 212 }, [
            ['La luz blanca del Sol parece de un solo color, pero es una mezcla de todos.', { w: 1 }],
            ['Al entrar a un prisma de vidrio se refracta, como ya viste.', { p: 1 }],
            ['Cada color se frena un poco distinto en el vidrio, y por eso se dobla distinto.', { c: 1, a: 1 }],
            ['El rojo es el que menos se desvía; el azul y el violeta, los que más.', { o: 1 }],
            ['Una gota de lluvia hace lo mismo: refracta la luz y separa sus colores.', { b: 1 }],
            ['Millones de gotas, con el Sol a tu espalda, dibujan el arcoíris.', { g: 1 }],
          ], 'La luz blanca mezcla todos los colores; cada uno se refracta distinto, y un prisma o una gota los separa.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La luz blanca está hecha de muchos colores mezclados'], ['El prisma pinta la luz: le añade colores que no tenía'], ['El arcoíris aparece porque las gotas refractan la luz del Sol y separan sus colores'], ['Todos los colores se desvían exactamente lo mismo al cruzar un vidrio inclinado']], pista: 'Pregunta de dónde salen los colores y por qué quedan en lugares distintos.' }, 'Los colores ya venían en la luz blanca; el vidrio y las gotas solo los separan.')]],
        'Más difícil: la luz atrapada': [['Paso a paso: el eco bajo el agua',
          xpMira('dibujo', 'El eco también sirve **bajo el agua**. La cuenta es la misma, pero cambia la **rapidez** del sonido.', { dib: sonar, v: { p: 0, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 214 }, [
            ['Un barco quiere saber qué tan hondo está el fondo. Envía un sonido hacia abajo.', { p: 0.5 }],
            ['El sonido rebota en el fondo y vuelve al barco 1.2 segundos después.', { p: 1 }],
            ['Ojo con el medio: en el agua el sonido va a 1 500 m/s, no a 340.', { e: 1 }],
            ['Paso 1: rapidez por tiempo da todo lo que recorrió: 1 800 metros.', { a: 1, b: 1 }, '$1\\,500 \\times 1.2 = 1\\,800$'],
            ['Paso 2: eso fue ida y vuelta. El fondo está a la mitad: 900 metros.', { c: 1, d: 1 }, '$1\\,800 \\div 2 = 900$'],
            ['Con ecos de ultrasonido trabajan el sonar, los murciélagos y la ecografía.', { f: 1 }],
          ], 'Recorrido = rapidez del medio × tiempo; como fue ida y vuelta, la distancia es la mitad.'),
          xpHaz('casillas', 'Un pesquero recibe el eco de un banco de peces **0.8 s** después. En el agua el sonido va a **1 500 m/s**.', { filas: [{ tex: 'recorrido total del sonido', r: '1 200 m' }, { tex: 'distancia a los peces', r: '600 m' }], fichas: ['1 200 m', '600 m', '272 m', '2 400 m', '1 875 m'], pista: 'Multiplica la rapidez del agua por el tiempo y recuerda que el sonido hizo dos viajes.' }, '$1\\,500 \\cdot 0.8 = 1\\,200$ m en total; la mitad, 600 m.')],
        ['Errores sobre la luz y el eco',
          xpMira('dibujo', 'Antes del final, **tres errores** típicos de este tema, cada uno frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una respuesta equivocada y, al lado, la situación bien resuelta.', {}],
            ['Te dan 30° con el espejo y respondes que sale a 30°. Falta pasar a la normal.', { f1: 1 }],
            ['Con la normal son 60°, y el rayo sale a 60° de ella, al otro lado.', { g1: 1 }, '$90 - 30 = 60$'],
            ['El eco vuelve en 4 s y se toma todo el recorrido como distancia.', { f2: 1 }],
            ['Esos 1 360 m son ida y vuelta: la pared está a la mitad, 680 m.', { g2: 1 }, '$1\\,360 \\div 2 = 680$'],
            ['Se dice que el agua dobla el pitillo. El pitillo sigue recto: se dobla la luz.', { f3: 1, g3: 1 }],
            ['Revisa siempre: ¿desde dónde se mide?, ¿fue ida y vuelta?, ¿qué es lo que cambia?', {}],
          ], 'Mide desde la normal, parte en dos el recorrido del eco y recuerda que lo que se dobla es la luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un rayo que llega a 10° del espejo sale a 80° de la normal'], ['Si el eco tarda 6 s en el aire, la pared está a 2 040 m'], ['Una cuchara metida en un vaso con agua parece partida, pero sigue entera'], ['La luz entra al agua y se aleja de la normal porque allí va más rápido']], pista: 'En cada una revisa desde dónde se mide, si el sonido fue y volvió y qué le pasa a la luz.' }, 'A 10° del espejo son 80° de la normal, y la cuchara solo se ve partida por la refracción.')]],
      },
      practica: {
        Rebotar: ['ondas-laser-espejo'],
        'Paso a paso: lanzar un eco': ['ondas-eco-canon'],
        Doblarse: ['ondas-tres-rayos'],
        'La moneda que aparece': ['ondas-arpon-pez'],
        'El prisma y el arcoíris': ['ondas-prisma-pantalla'],
        'Paso a paso: el eco bajo el agua': ['completa-solucion'],
        'Errores sobre la luz y el eco': ['caza-error'],
      },
      cierre: 'Mide desde la normal: la luz rebota con el mismo ángulo y se dobla si cambia de rapidez. El eco es ida y vuelta.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-ondas-1', 'icf-cn-ondas-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
;
//#archivo js/explora-det-icf-cn-particulas.js
// Lecciones muy detalladas del mundo «icf-cn-particulas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «De Qué Está Hecho Todo», para quien casi no sabe nada: cada palabra y cada símbolo se explica antes de usarse,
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
  // Un átomo: bolita con su símbolo (cada clase, un tono).
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', S: 'fg', Cl: 'fo', Ne: 'fv', He: 'fg', Fe: 'fz' };
  const at = (K, x, y, s, r = 14) => K.c(x, y, r, TONO[s] || 'fa') + K.t(x, y + 4, s, 's');
  // Moléculas planas, centradas en (x, y).
  const dos = (K, x, y, a, b, r = 12) => at(K, x - r * 0.85, y, a, r) + at(K, x + r * 0.85, y, b, r);
  const angulo = (K, x, y, centro, otro, r = 13) => at(K, x - r * 1.45, y + r * 0.9, otro, r) + at(K, x + r * 1.45, y + r * 0.9, otro, r) + at(K, x, y, centro, r);
  const metano = (K, x, y, r = 11) => [[-1.7, 0], [1.7, 0], [0, -1.7], [0, 1.7]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'C', r + 1);
  const amoniaco = (K, x, y, r = 11) => [[-1.7, 0.3], [1.7, 0.3], [0, 1.75]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'N', r + 1);
  const frasco = (K, x, y, w, h) => K.r(x + w * 0.22, y - 12, w * 0.56, 14, 'fa', 4) + K.r(x, y, w, h, 'fc', 14);

  // =============================================================================================== 1 · átomo y molécula
  {
    // Un papel de aluminio que se parte hasta llegar al átomo.
    const partir = (v, K) => {
      const k = R(v.k), n = [1, 2, 4][k] || 1, hueco = k ? 6 : 0, lado = (110 - hueco * (n - 1)) / n;
      let h = '';
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.r(24 + i * (lado + hueco), 30 + j * (lado + hueco), lado, lado, 'fz', 3);
      h += K.t(80, 166, 'papel de aluminio', 's');
      let lupa = K.c(256, 86, 62, 'fc');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) lupa += K.c(224 + i * 16, 54 + j * 16, 7, 'fa');
      h += K.f(v.z, K.ar(142, 86, 188, 86, 'la') + lupa + K.t(256, 166, 'átomos de aluminio', 's ta'));
      h += K.f(v.o, K.c(240, 54, 12, 'ff') + K.c(272, 118, 12, 'fg'));
      return h + K.t(170, 196, v.n || '', 's tg');
    };
    // Fichas de símbolos con su nombre.
    const simbolos = (v, K) => {
      let h = '';
      const ficha = (x, y, s, n, f) => K.r(x, y, 74, 52, 'fc d', 8) + K.f(f, K.r(x, y, 74, 52, 'fa', 8) + K.t(x + 37, y + 24, s, 'b') + K.t(x + 37, y + 43, n, 's'));
      [['P', 'fósforo'], ['I', 'yodo'], ['B', 'boro'], ['K', 'potasio']].forEach(([s, n], i) => { h += ficha(10 + i * 82, 10, s, n, v.a); });
      h += ficha(10, 74, 'He', 'helio', v.b) + ficha(92, 74, 'Ca', 'calcio', v.c) + ficha(174, 74, 'Cl', 'cloro', v.c) + ficha(256, 74, 'S', 'azufre', v.d);
      h += ficha(92, 138, 'Na', 'sodio', v.d) + ficha(174, 138, 'Fe', 'hierro', v.d);
      return h + K.t(170, 210, v.r || '', 's tg');
    };
    // Armar SO₂ y N₂O.
    const armar = (v, K) => {
      let h = K.t(170, 32, v.f, 'B ta');
      if (v.f === 'SO₂') h += K.f(v.s, at(K, 170, 90, 'S', 24)) + K.f(v.o, at(K, 128, 122, 'O', 24) + at(K, 212, 122, 'O', 24));
      else h += at(K, 126, 104, 'N', 24) + at(K, 170, 104, 'N', 24) + at(K, 214, 104, 'O', 24);
      return h + K.t(170, 176, v.t || '', 'tg');
    };
    // Contar todos los átomos de una molécula.
    const total = (v, K) => {
      let h = K.t(170, 28, v.f, 'B ta');
      [['C', v.a, 'carbono'], ['H', v.b, 'hidrógeno'], ['O', v.c, 'oxígeno']].forEach(([s, n, nom], i) => {
        const x = 70 + i * 100;
        h += K.r(x - 38, 44, 76, 76, TONO[s], 10) + K.t(x, 66, s, 'b') + K.t(x, 84, nom, 's') + K.f(v.k - i, K.t(x, 110, R(n), 'b tg'));
      });
      return h + K.t(170, 148, v.s || '', 'b to');
    };
    // Cuatro moléculas de SO₂.
    const cuatro = (v, K) => {
      let h = '';
      for (let i = 0; i < R(v.n); i++) h += angulo(K, 46 + i * 83, 42, 'S', 'O', 13);
      h += K.t(170, 94, `${R(v.n)} SO₂`, 'ta');
      h += K.f(v.s, K.t(170, 118, 'azufre: 4 × 1 = 4', 'tg'));
      h += K.f(v.o, K.t(170, 142, 'oxígeno: 4 × 2 = 8', 'tf'));
      return h + K.t(170, 170, v.r || '', 's to');
    };
    // Juzgar frases: átomo, molécula, varias moléculas y quién está hecho de quién.
    const juzgar = (v, K) => {
      let h = K.r(8, 8, 90, 102, 'fc d', 10) + K.r(108, 8, 110, 102, 'fc d', 10) + K.r(228, 8, 104, 102, 'fc d', 10);
      h += K.f(v.a, at(K, 53, 52, 'Ne', 20) + K.t(53, 98, 'Ne: átomo', 's'));
      h += K.f(v.b, dos(K, 163, 52, 'Cl', 'Cl', 20) + K.t(163, 98, 'Cl₂: molécula', 's'));
      let cinco = '';
      [[255, 28], [305, 28], [255, 53], [305, 53], [280, 76]].forEach(([x, y]) => { cinco += K.c(x - 7, y, 9, 'fo') + K.c(x + 7, y, 9, 'fo'); });
      h += K.f(v.c, cinco + K.t(280, 102, '5 Cl₂', 's'));
      h += K.f(v.d, K.r(60, 122, 220, 56, 'fa', 28) + dos(K, 110, 150, 'Cl', 'Cl', 18) + K.t(205, 146, 'molécula, hecha', 's') + K.t(205, 163, 'de átomos', 's'));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Propano en dos pasos.
    const propano = (v, K) => {
      let h = '';
      [120, 170, 220].forEach(x => { h += at(K, x, 38, 'H', 12) + at(K, x, 106, 'H', 12); });
      h += at(K, 88, 72, 'H', 12) + at(K, 252, 72, 'H', 12);
      [120, 170, 220].forEach(x => { h += at(K, x, 72, 'C', 21); });
      for (let i = 0; i < R(v.n); i++) h += K.r(14 + i * 82, 126, 66, 28, 'fg', 8) + K.t(47 + i * 82, 145, 'C₃H₈', 's');
      return h + K.t(170, 176, v.r || '', 'ta') + K.t(170, 200, v.s || '', 'tg');
    };

    xpDetalla('icf-cn-particulas-1', {
      antes: [
        ['Desde cero: partir hasta lo más pequeño',
          xpMira('dibujo', 'Todo lo que ocupa espacio y tiene masa es **materia**. ¿Qué pasa si la partes en pedazos **cada vez más pequeños**?', { dib: partir, v: { k: 0, z: 0, o: 0, n: '' }, alto: 206 }, [
            ['Toma un cuadro de papel de aluminio: es materia, se ve y se toca.', {}],
            ['Lo cortas en cuatro: cada pedazo sigue siendo aluminio.', { k: 1 }],
            ['Cortas otra vez y quedan trocitos. Todavía son aluminio.', { k: 2 }],
            ['Si siguieras muchísimo más, llegarías a la pieza más pequeña que aún es aluminio: un átomo.', { z: 1, n: 'átomo: aún es aluminio' }],
            ['Son diminutos: en el ancho de un cabello caben cientos de miles en fila.', { n: 'invisibles a simple vista' }],
            ['Hay distintas clases: un átomo de oxígeno no es igual a uno de aluminio.', { o: 1, n: 'cada clase es distinta' }],
          ], 'La materia está hecha de átomos: piezas diminutas, de distintas clases, que no se ven.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre los átomos.', { modo: 'toca', meta: [1, 3], paras: [['Con buena luz, un átomo se ve a simple vista'], ['El aire de una llanta está hecho de átomos'], ['Todos los átomos son de la misma clase'], ['Una moneda tiene muchísimos átomos']], pista: 'Piensa en su tamaño, en cuántas clases hay y en que el aire también es materia.' }, 'El aire y la moneda están hechos de átomos, que son diminutos y de varias clases.')],
      ],
      luego: {
        'Desde cero: todo está hecho de átomos': [['Paso a paso: símbolos y nombres',
          xpMira('dibujo', 'Cada clase de átomo tiene un **nombre** y un **símbolo**: una o dos letras. Hay una regla para leerlos.', { dib: simbolos, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 218 }, [
            ['Un símbolo es la forma corta de escribir una clase de átomo.', {}],
            ['Unos tienen una sola mayúscula: P fósforo, I yodo, B boro y K potasio.', { a: 1 }],
            ['Otros tienen dos: la primera grande y la segunda pequeña. He es helio.', { b: 1, r: 'He es un solo átomo' }],
            ['Ca es calcio, el de los huesos, y Cl es cloro. Empiezan por C, pero no son C.', { c: 1, r: 'Ca y Cl no son carbono' }],
            ['Na es sodio y Fe es hierro: sus letras vienen del latín. S es azufre.', { d: 1, r: '' }],
            ['Una minúscula nunca va sola: pertenece a la mayúscula de antes.', { r: 'cada mayúscula abre un símbolo' }],
          ], 'Un símbolo empieza con mayúscula y puede seguir con una minúscula: He es un solo átomo.'),
          xpHaz('casillas', 'Cada mayúscula abre un símbolo. ¿Cuántas **clases** de átomo hay en cada escritura?', { filas: [{ tex: 'Ne', r: '1' }, { tex: 'HCl', r: '2' }, { tex: 'NaOH', r: '3' }], fichas: ['1', '2', '3', '4'], pista: 'Cuenta solo las letras mayúsculas; las minúsculas acompañan a la de antes.' }, 'Ne tiene un símbolo; HCl, dos: H y Cl; NaOH, tres: Na, O y H.')]],
        'El numerito de la fórmula': [['Paso a paso: armar una molécula',
          xpMira('dibujo', '**Armar** una molécula es juntar exactamente los átomos que pide su **fórmula**. Vamos con dos nuevas.', { dib: armar, v: { f: 'SO₂', s: 0, o: 0, t: '' }, alto: 188 }, [
            ['Esta fórmula es SO₂, un gas que sale de los volcanes.', {}],
            ['La S es azufre y no lleva numerito: va un solo átomo de azufre.', { s: 1, t: '1 azufre' }],
            ['La O lleva un 2 pequeño abajo: van dos oxígenos.', { o: 1, t: '2 oxígenos' }],
            ['En total, 1 más 2: tres bolitas unidas.', { t: '1 + 2 = 3 átomos' }],
            ['En N₂O el 2 está junto a la N: dos nitrógenos y un oxígeno.', { f: 'N₂O', t: '2 de N y 1 de O' }],
            ['El numerito vale solo para el símbolo que tiene justo antes.', { t: 'el numerito mira hacia atrás' }],
          ], 'El numerito cuenta los átomos del símbolo que está antes; sin numerito, hay uno.'),
          xpHaz('dibujo', 'Arma una molécula de **N₂O₄**: arrastra cuántos átomos de cada clase lleva.', { dib: (v, K) => { let h = K.t(170, 26, 'N₂O₄', 'B ta'); for (let i = 0; i < R(v.n); i++) h += at(K, 170 + (i - (R(v.n) - 1) / 2) * 38, 62, 'N', 16); for (let i = 0; i < R(v.o); i++) h += at(K, 170 + (i - (R(v.o) - 1) / 2) * 38, 108, 'O', 16); return h; }, v: { n: 0, o: 0 }, metas: { n: 2, o: 4 }, pista: 'Mira qué numerito va justo después de cada letra.', alto: 240,
            manijas: [{ k: 'n', min: 0, max: 5, paso: 1, et: 'átomos de N' }, { k: 'o', min: 0, max: 6, paso: 1, et: 'átomos de O' }] }, 'El 2 va con la N y el 4 con la O: dos nitrógenos y cuatro oxígenos.')],
        ['Paso a paso: contar todos los átomos',
          xpMira('dibujo', 'El **total** de átomos de una molécula se halla **sumando** los de cada símbolo.', { dib: total, v: { f: 'C₂H₆O', a: 2, b: 6, c: 1, k: 0, s: '' }, alto: 162 }, [
            ['El alcohol antiséptico tiene esta fórmula: C₂H₆O.', {}],
            ['Primero el carbono: su numerito es 2.', { k: 1, s: '2' }],
            ['Luego el hidrógeno, con un 6. Van 2 más 6, que son 8.', { k: 2, s: '2 + 6 = 8' }],
            ['El oxígeno no tiene numerito: vale 1. Total: 8 más 1 son 9 átomos.', { k: 3, s: '8 + 1 = 9 átomos' }],
            ['La glucosa, un azúcar de la sangre, es C₆H₁₂O₆. El 12 se lee entero.', { f: 'C₆H₁₂O₆', a: 6, b: 12, c: 6, s: '6, 12 y 6' }],
            ['Se suman: 6 más 12 más 6 son 24 átomos.', { s: '6 + 12 + 6 = 24' }],
          ], 'Total de átomos: suma los numeritos de todos los símbolos y cuenta 1 donde no haya.'),
          xpHaz('casillas', 'Pon cuántos átomos **en total** tiene cada molécula.', { filas: [{ tex: 'HCl', r: '2' }, { tex: 'HNO₃', r: '5' }, { tex: 'C₄H₁₀', r: '14' }], fichas: ['2', '5', '14', '3', '4', '11'], pista: 'Anota cuántos hay de cada símbolo, sin olvidar los que valen 1, y súmalos.' }, '$1 + 1 = 2$; $1 + 1 + 3 = 5$ y $4 + 10 = 14$.')]],
        'Varias moléculas': [['Paso a paso: multiplicar los átomos',
          xpMira('dibujo', 'Con varias moléculas iguales no hace falta contar bolita por bolita: se **multiplica**.', { dib: cuatro, v: { n: 1, s: 0, o: 0, r: '' }, alto: 182 }, [
            ['Una molécula de SO₂ trae 1 azufre y 2 oxígenos.', {}],
            ['El número grande de 4 SO₂ pide cuatro moléculas separadas.', { n: 4 }],
            ['Multiplicar es sumar lo mismo varias veces: 4 × 2 es 2 + 2 + 2 + 2.', { r: '4 × 2 = 2 + 2 + 2 + 2' }],
            ['Azufre: 4 moléculas con 1 cada una. 4 por 1 son 4.', { s: 1, r: '' }],
            ['Oxígeno: 4 moléculas con 2 cada una. 4 por 2 son 8.', { o: 1 }],
            ['El número grande vale para toda la molécula; el pequeño, para su símbolo.', { r: 'grande: toda. pequeño: su símbolo' }],
          ], 'Átomos de una clase = número de moléculas × átomos de esa clase en cada una.'),
          xpHaz('casillas', 'Hay **5 moléculas de NO₂**. ¿Cuántos átomos de cada clase hay?', { filas: [{ tex: 'átomos de N', r: '5' }, { tex: 'átomos de O', r: '10' }], fichas: ['5', '10', '7', '2', '15'], pista: 'Mira cuántos de cada clase trae una molécula y repítelo cinco veces.' }, '$5 \\times 1 = 5$ de nitrógeno y $5 \\times 2 = 10$ de oxígeno.')]],
        'Átomo o molécula': [['Paso a paso: juzgar una frase',
          xpMira('dibujo', 'Para saber si una frase de química es **cierta**, revísala con cuatro preguntas.', { dib: juzgar, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 210 }, [
            ['Vamos a usar neón, que se escribe Ne, y cloro, que se escribe Cl.', {}],
            ['Uno: ¿cuántas bolitas van unidas? El neón anda solo: es un átomo.', { a: 1 }],
            ['Dos: Cl₂ une dos átomos. Es una sola molécula, no dos.', { b: 1 }],
            ['Tres: el número grande cuenta moléculas. 5 Cl₂ son cinco.', { c: 1 }],
            ['Cuatro: ¿qué está dentro de qué? Los átomos son las piezas de las moléculas.', { d: 1 }],
            ['Nunca al revés: la pared se hace de ladrillos, no el ladrillo de paredes.', { r: 'la pieza pequeña es el átomo' }],
          ], 'Una molécula está hecha de átomos unidos; el número grande dice cuántas moléculas hay.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En 2 NH₃ hay una sola molécula'], ['En 6 N₂ hay seis moléculas'], ['En CO hay dos moléculas'], ['Una molécula de HCl tiene dos átomos']], pista: 'Separa el número grande, el pequeño y las dos letras de un mismo símbolo.' }, '2 NH₃ son dos moléculas y CO es una sola; las otras dos son ciertas.')]],
        'Más difícil: lo que se acaba primero': [['Paso a paso: contar en dos pasos',
          xpMira('dibujo', 'A veces piden **todos** los átomos de muchas moléculas. Se resuelve en **dos pasos**.', { dib: propano, v: { n: 0, r: '', s: '' }, alto: 210 }, [
            ['El gas de las pipetas de cocina trae propano, C₃H₈.', {}],
            ['Queremos todos los átomos que hay en 4 moléculas.', { n: 4 }],
            ['Paso 1, una sola molécula: 3 de carbono y 8 de hidrógeno.', { r: 'una: 3 de C y 8 de H' }],
            ['Sumados: 3 más 8 son 11 átomos en cada molécula.', { r: 'una: 3 + 8 = 11' }],
            ['Paso 2: son 4 moléculas, así que 4 por 11 son 44 átomos.', { s: 'cuatro: 4 × 11 = 44' }],
            ['Comprueba por clases: 12 de carbono y 32 de hidrógeno suman 44.', { r: 'C: 12 y H: 32', s: '12 + 32 = 44' }],
          ], 'Primero los átomos de una molécula; después multiplica por el número de moléculas.'),
          xpHaz('casillas', 'Hay **3 moléculas de C₂H₆**.', { filas: [{ tex: 'átomos en una molécula', r: '8' }, { tex: 'átomos en las tres', r: '24' }], fichas: ['8', '24', '11', '6', '18'], pista: 'Suma los dos numeritos y repite ese resultado tres veces.' }, '$2 + 6 = 8$ y $3 \\times 8 = 24$.')],
        ['Errores al contar átomos',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes al leer fórmulas.', { dib: malBien([['6 NH₃: H = 6 + 3', 'H = 6 × 3 = 18'], ['N₂O: dos oxígenos', 'dos nitrógenos'], ['CO₂: cero carbonos', 'un carbono'], ['Co: dos átomos', 'Co: un átomo']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: sumar el número grande en vez de multiplicar por él.', { f1: 1 }],
            ['Son 6 moléculas con 3 hidrógenos cada una: 18 hidrógenos.', {}],
            ['Error 2: pasarle el numerito a la letra equivocada.', { f2: 1 }],
            ['Error 3: contar cero cuando un símbolo no tiene numerito. Vale 1.', { f3: 1 }],
            ['Error 4: confundir Co, un átomo de cobalto, con CO, que une C y O.', { f4: 1 }],
          ], 'Multiplica por el número grande, mira de quién es el numerito y cuenta 1 si no hay.'),
          xpHaz('hoja', 'Toca las **dos** cuentas correctas.', { modo: 'toca', meta: [1, 3], paras: [['4 NO₂ tienen 4 + 2 = 6 oxígenos'], ['4 NO₂ tienen 4 × 2 = 8 oxígenos'], ['Una molécula de SO₃ tiene 3 azufres'], ['4 NO₂ tienen 4 nitrógenos']], pista: 'Cada molécula repite sus átomos: revisa qué número acompaña a cada letra.' }, '$4 \\times 2 = 8$ oxígenos y $4 \\times 1 = 4$ nitrógenos.')]],
      },
      practica: {
        'Paso a paso: multiplicar los átomos': ['particulas-escribe-caja', 'particulas-rompe-moleculas'],
        'Paso a paso: juzgar una frase': ['particulas-mas-no-es-mas'],
        'Más difícil: lo que se acaba primero': ['particulas-gasta-todo'],
        'Paso a paso: contar en dos pasos': ['particulas-iguala-atomos', 'completa-solucion'],
        'Errores al contar átomos': ['caza-error'],
      },
      cierre: 'Los átomos forman moléculas. El numerito cuenta átomos de un símbolo y el número grande, moléculas: se multiplican.',
    });
  }

  // ====================================================================================== 2 · elemento, compuesto y mezcla
  {
    // Dos frascos, dos sustancias: hierro y cloro.
    const sustancias = (v, K) => {
      let h = frasco(K, 24, 34, 130, 110) + frasco(K, 186, 34, 130, 110);
      let fe = '';
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) fe += at(K, 41 + i * 24, 84 + j * 24, 'Fe', 12);
      h += K.f(v.a, fe + K.t(89, 166, 'hierro', ''));
      h += K.f(v.b, dos(K, 220, 62, 'Cl', 'Cl') + dos(K, 280, 78, 'Cl', 'Cl') + dos(K, 228, 114, 'Cl', 'Cl') + dos(K, 282, 124, 'Cl', 'Cl') + K.t(251, 166, 'cloro', ''));
      h += K.f(v.c, K.t(89, 184, 'gris y sólido', 's tm') + K.t(251, 184, 'gas verdoso', 's tm'));
      return h + K.t(170, 210, v.r || '', 's ta');
    };
    // Dos revisiones para saber si un frasco guarda un solo elemento.
    const revisar = (v, K) => {
      const m = R(v.m);
      let h = frasco(K, 90, 26, 160, 112);
      if (m < 2) h += dos(K, 130, 52, 'H', 'H') + dos(K, 206, 62, 'H', 'H') + dos(K, 142, 110, 'H', 'H') + (m === 0 ? at(K, 214, 108, 'Ne', 15) + at(K, 166, 80, 'Ne', 15) : dos(K, 214, 108, 'H', 'H'));
      else h += amoniaco(K, 130, 52) + amoniaco(K, 206, 58) + amoniaco(K, 170, 100);
      return h + K.t(170, 164, v.u || '', 's ta') + K.t(170, 188, v.w || '', 's to');
    };
    // Elemento o no, solo con la fórmula.
    const formulas = (v, K) => {
      let h = K.t(170, 20, 'cuenta las mayúsculas distintas', 's tm');
      [['Cl₂', '1 símbolo', 'elemento', 'fo'], ['CH₄', '2 símbolos', 'no lo es', 'ff'], ['Fe', '1 símbolo', 'elemento', 'fo']].forEach(([f, n, r, cls], i) => {
        const x = 12 + i * 110;
        h += K.r(x, 32, 96, 92, 'fc d', 10) + K.f(v.k - i, K.r(x, 32, 96, 92, cls, 10) + K.t(x + 48, 62, f, 'B') + K.t(x + 48, 90, n, 's') + K.t(x + 48, 114, r, ''));
      });
      return h + K.t(170, 148, v.r || '', 's tg');
    };
    // Hierro y azufre: revueltos o unidos.
    const polvos = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.l(50, 156, 290, 156, 'lm');
      const sitios = [[70, 144], [108, 138], [146, 146], [184, 136], [222, 145], [260, 139]];
      if (v.u < 0.5) {
        sitios.forEach(([x, y], i) => {
          if (i % 2) h += at(K, x, y, 'S', 12);
          else h += at(K, x + (90 + i * 22 - x) * v.i, y + (84 - y) * v.i, 'Fe', 12);
        });
      } else sitios.slice(0, 5).forEach(([x, y]) => { h += dos(K, x + 8, y, 'Fe', 'S', 11); });
      h += K.f(Math.max(v.i, v.g), K.r(74, 42, 156, 22, 'ff', 6) + K.t(152, 58, 'imán', 's'));
      return h + K.t(170, 180, v.s || '', 's to');
    };
    // Árbol de decisión.
    const arbol = (v, K) => {
      let h = K.r(76, 6, 188, 30, 'fa', 8) + K.t(170, 26, '¿varias sustancias?', 's');
      h += K.f(v.a, K.l(110, 36, 68, 68, 'lm') + K.t(66, 52, 'sí', 's to') + K.r(14, 70, 108, 32, 'fg', 8) + K.t(68, 91, 'mezcla', ''));
      h += K.f(v.b, K.t(68, 122, 'vinagre', 's tm'));
      h += K.f(v.c, K.l(224, 36, 240, 68, 'lm') + K.t(256, 52, 'no', 's tf') + K.r(142, 70, 190, 32, 'fa', 8) + K.t(237, 91, '¿varias clases de átomo?', 's'));
      h += K.f(v.d, K.l(204, 102, 186, 132, 'lm') + K.t(176, 120, 'no', 's tf') + K.r(138, 134, 90, 32, 'fg', 8) + K.t(183, 155, 'elemento', 's') + K.t(183, 186, 'cobre', 's tm'));
      return h + K.f(v.e, K.l(278, 102, 286, 132, 'lm') + K.t(306, 120, 'sí', 's to') + K.r(238, 134, 96, 32, 'fg', 8) + K.t(286, 155, 'compuesto', 's') + K.t(286, 186, 'sal pura', 's tm'));
    };
    // Contar clases de partícula y de átomo en una caja.
    const caja = (v, K) => {
      let h = K.r(14, 8, 312, 124, 'fc', 12);
      [[46, 36], [292, 36], [56, 102], [266, 104]].forEach(([x, y]) => { h += at(K, x, y, 'He', 12); });
      h += dos(K, 120, 40, 'C', 'O', 11) + dos(K, 188, 106, 'C', 'O', 11) + metano(K, 214, 42, 9) + metano(K, 118, 98, 9);
      return h + K.t(170, 154, v.r || '', 's ta') + K.t(170, 178, v.s || '', 's tg');
    };
    // Cuatro formas de separar.
    const separar = (v, K) => {
      let h = '';
      const panel = (x, y, f, rot, dib) => K.r(x, y, 158, 94, 'fc d', 10) + K.f(f, K.r(x, y, 158, 94, 'fc', 10) + dib + K.t(x + 79, y + 84, rot, 's'));
      h += panel(8, 8, v.k, 'colar: arroz y agua', K.p([[42, 28], [132, 28], [108, 60], [66, 60]], 'fa') + K.c(72, 36, 5, 'fg') + K.c(90, 40, 5, 'fg') + K.c(108, 35, 5, 'fg') + K.l(76, 62, 76, 70, 'la d') + K.l(98, 62, 98, 70, 'la d'));
      h += panel(174, 8, v.k - 1, 'filtrar: café molido', K.p([[210, 24], [296, 24], [262, 62], [244, 62]], 'fc') + K.c(240, 34, 4, 'fF') + K.c(253, 40, 4, 'fF') + K.c(268, 33, 4, 'fF') + K.l(253, 64, 253, 72, 'lg d'));
      h += panel(8, 110, v.k - 2, 'evaporar: panela', K.r(52, 148, 70, 28, 'fa', 6) + K.r(58, 168, 58, 6, 'fG', 2) + `<path class="xl lm d" d="M68 142 Q 60 132 68 122 M88 142 Q 80 132 88 122 M108 142 Q 100 132 108 122"/>`);
      h += panel(174, 110, v.k - 3, 'imán: clavos y aserrín', K.r(228, 120, 50, 18, 'ff', 5) + K.l(240, 140, 240, 154, 'gr') + K.l(254, 140, 254, 158, 'gr') + K.l(268, 140, 268, 152, 'gr') + K.c(212, 170, 4, 'fg') + K.c(232, 174, 4, 'fg') + K.c(280, 171, 4, 'fg') + K.c(298, 175, 4, 'fg'));
      return h + K.t(170, 224, v.r || '', 's ta');
    };
    // Un filtro: lo disuelto pasa y la arena se queda.
    const filtro = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.p([[104, 38], [236, 38], [184, 110], [156, 110]], 'fc') + K.r(128, 128, 84, 54, 'fa', 6) + K.l(170, 110, 170, 128, 'lm d');
      [[134, 52], [156, 66], [178, 50], [200, 64], [170, 82]].forEach(([x, y], i) => { h += K.c(x + (142 + i * 14 - x) * v.p, y + (150 + (i % 2) * 16 - y) * v.p, 5, 'fF'); });
      h += K.f(v.e, `<path class="xl lm d" d="M138 124 Q 126 114 138 102 M206 124 Q 194 114 206 102"/>` + K.t(272, 122, 'vapor', 's tm'));
      h += K.f(v.a, K.c(152, 60, 7, 'fG') + K.c(188, 76, 7, 'fG') + K.c(170, 96, 7, 'fG') + K.t(280, 66, 'arena', 's tg'));
      return h + K.t(170, 204, v.s || '', 's to');
    };

    xpDetalla('icf-cn-particulas-2', {
      antes: [
        ['Desde cero: partículas y sustancias',
          xpMira('dibujo', 'Una **partícula** es cada pedacito diminuto que forma una cosa: puede ser un **átomo** o una **molécula**.', { dib: sustancias, v: { a: 0, b: 0, c: 0, r: '' }, alto: 218 }, [
            ['Imagina dos frascos y una lupa capaz de ver sus partículas.', {}],
            ['En el hierro, las partículas son átomos de hierro, Fe, muy juntos.', { a: 1 }],
            ['En el gas cloro, las partículas son moléculas Cl₂, de a dos átomos.', { b: 1 }],
            ['Una sustancia es una clase de materia con partículas y propiedades propias.', { r: 'sustancia: una clase de materia' }],
            ['El hierro y el cloro son sustancias distintas: se ven y actúan distinto.', { c: 1 }],
            ['La pregunta de hoy: ¿hay una sola sustancia o varias revueltas?', { r: '¿una sustancia o varias?' }],
          ], 'Cada sustancia tiene su clase de partícula: átomos sueltos o moléculas.'),
          xpHaz('casillas', 'Según la fórmula, ¿cómo son las partículas de cada gas?', { filas: [{ tex: 'gas neón, Ne', r: 'átomos sueltos' }, { tex: 'gas hidrógeno, H₂', r: 'moléculas de 2' }, { tex: 'gas metano, CH₄', r: 'moléculas de 5' }], fichas: ['átomos sueltos', 'moléculas de 2', 'moléculas de 5', 'moléculas de 4'], pista: 'Cuenta todos los átomos que escribe cada fórmula.' }, 'Ne anda suelto, H₂ une 2 átomos y CH₄ une 5: un carbono y cuatro hidrógenos.')],
      ],
      luego: {
        'Elemento': [['Paso a paso: armar un solo elemento',
          xpMira('dibujo', 'Un frasco guarda **un solo elemento** si pasa **dos revisiones**. Vamos a hacerlas.', { dib: revisar, v: { m: 0, u: '', w: '' }, alto: 200 }, [
            ['Este frasco tiene moléculas de hidrógeno, H₂, y átomos de neón, Ne.', {}],
            ['Revisión 1: ¿todas las partículas son iguales? Aquí no: hay dos clases.', { u: '1. ¿todas iguales? no' }],
            ['Sacamos el neón y quedan solo moléculas H₂. Ahora sí son iguales.', { m: 1, u: '1. ¿todas iguales? sí' }],
            ['Revisión 2: ¿cada partícula tiene una sola clase de átomo? H y H: sí.', { w: '2. ¿una clase de átomo? sí' }],
            ['Probemos puro amoniaco, NH₃: las partículas son todas iguales.', { m: 2, u: '1. ¿todas iguales? sí', w: '' }],
            ['Pero cada una une N con H. Es una sustancia, pero no es un elemento.', { w: '2. ¿una clase de átomo? no' }],
          ], 'Un solo elemento: partículas iguales y, dentro de ellas, una sola clase de átomo.'),
          xpHaz('dibujo', 'Deja en el frasco **4** moléculas de un **elemento** y nada más.', { dib: (v, K) => { let h = frasco(K, 58, 18, 268, 118); [['Cl₂', v.a, 42], ['HCl', v.b, 76], ['CH₄', v.c, 114]].forEach(([n, q, y]) => { h += K.t(8, y + 4, n, 's', 'start'); for (let i = 0; i < R(q); i++) { const x = 88 + i * 52; h += y < 50 ? dos(K, x, y - 4, 'Cl', 'Cl', 11) : y < 100 ? dos(K, x, y - 4, 'H', 'Cl', 11) : metano(K, x, y - 4, 9); } }); return h; }, v: { a: 1, b: 2, c: 2 }, metas: { a: 4, b: 0, c: 0 }, alto: 290,
            manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'moléculas Cl₂' }, { k: 'b', min: 0, max: 5, paso: 1, et: 'moléculas HCl' }, { k: 'c', min: 0, max: 5, paso: 1, et: 'moléculas CH₄' }], pista: 'Cuenta las clases de átomo de cada molécula: solo sirve la que tiene una.' }, 'Solo Cl₂ tiene una única clase de átomo: HCl y CH₄ unen dos clases.')],
        ['Paso a paso: leer la fórmula',
          xpMira('dibujo', 'Sin ver las bolitas, la **fórmula** basta para saber si algo es un **elemento**.', { dib: formulas, v: { k: 0, r: '' }, alto: 158 }, [
            ['Cada mayúscula abre un símbolo, o sea una clase de átomo.', {}],
            ['Cl₂ tiene un solo símbolo, Cl: es un elemento, aunque lleve un 2.', { k: 1 }],
            ['CH₄ tiene dos símbolos, C y H: no es un elemento.', { k: 2 }],
            ['Fe es un símbolo de dos letras: una clase de átomo. Elemento.', { k: 3 }],
            ['El numerito dice cuántos átomos hay, no cuántas clases.', { r: 'numerito: cuántos, no qué clases' }],
          ], 'Un solo símbolo: elemento, tenga uno o varios átomos. Dos o más símbolos: no es elemento.'),
          xpHaz('hoja', 'Toca las **dos** sustancias que son **elementos**.', { modo: 'toca', meta: [1, 3], paras: [['Dióxido de azufre: SO₂'], ['Cobre: Cu'], ['Monóxido de carbono: CO'], ['Gas hidrógeno: H₂']], pista: 'Cuenta las mayúsculas de cada fórmula: solo puede haber una.' }, 'Cu y H₂ tienen un símbolo; SO₂ y CO tienen dos.')]],
        'Compuesto': [['Paso a paso: unidos o solo revueltos',
          xpMira('dibujo', 'Los mismos dos materiales pueden estar **revueltos** o **unidos**, y no es lo mismo. Mira hierro y azufre.', { dib: polvos, v: { i: 0, u: 0, g: 0, r: '', s: '' }, alto: 190 }, [
            ['Dos polvos: granitos grises de hierro y granitos amarillos de azufre.', { r: 'hierro (Fe) y azufre (S)' }],
            ['Revueltos son una mezcla: el imán levanta el hierro y deja el azufre.', { i: 1, s: 'el imán los separa' }],
            ['Si se calientan con fuerza, los átomos de hierro y azufre se unen.', { i: 0, u: 1, r: 'se unen: FeS', s: '' }],
            ['Nace el sulfuro de hierro, FeS: un compuesto, una sustancia nueva.', { s: 'una sustancia nueva' }],
            ['Ahora el imán no saca el hierro solo: habría que romper la unión.', { g: 1, s: 'el imán ya no los separa' }],
            ['Unidos, forman un compuesto; solo juntos, forman una mezcla.', { s: 'unidos o juntos: no es igual' }],
          ], 'En un compuesto los átomos quedan unidos y la sustancia es otra; en una mezcla cada una sigue igual.'),
          xpHaz('hoja', 'Pon al margen qué es cada muestra.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [0, 2, 1], paras: [['Granos de carbón y gas oxígeno, sin unirse'], ['Un alambre con solo átomos de cobre'], ['Carbono y oxígeno unidos en moléculas CO₂']], pista: 'Pregunta si hay una o varias clases de átomo y, si hay varias, si están unidas.' }, 'Sin unirse: mezcla. Una sola clase de átomo: elemento. Unidos: compuesto.')]],
        'Mezcla': [['Paso a paso: tres cajas para clasificar',
          xpMira('dibujo', 'Toda muestra cabe en una de tres cajas: **elemento**, **compuesto** o **mezcla**. Se decide con dos preguntas.', { dib: arbol, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 198 }, [
            ['Primera pregunta: ¿la muestra tiene varias sustancias?', {}],
            ['Si las tiene, es una mezcla, y ahí termina el trabajo.', { a: 1 }],
            ['El vinagre lleva agua y ácido acético, dos sustancias: mezcla.', { b: 1 }],
            ['Si hay una sola, segunda pregunta: ¿tiene varias clases de átomo?', { c: 1 }],
            ['El cobre solo tiene átomos de cobre: es un elemento.', { d: 1 }],
            ['La sal pura une sodio y cloro, siempre uno por uno: es un compuesto.', { e: 1 }],
          ], 'Primero cuenta sustancias; si es una sola, cuenta sus clases de átomo.'),
          xpHaz('hoja', 'Pon cada muestra en su caja.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [2, 1, 0], paras: [['Aluminio puro: Al'], ['Amoniaco puro: NH₃'], ['Una limonada']], pista: 'Di primero cuántas sustancias lleva cada una.' }, 'El aluminio es elemento, el amoniaco compuesto y la limonada mezcla.')],
        ['Paso a paso: contar clases en una caja',
          xpMira('dibujo', 'En una caja se pueden contar **dos cosas distintas**: clases de **partícula** y clases de **átomo**.', { dib: caja, v: { r: '', s: '' }, alto: 188 }, [
            ['La caja tiene helio, monóxido de carbono, CO, y metano, CH₄.', {}],
            ['Clases de partícula: grupos distintos. He, CO y CH₄ son 3.', { r: 'partículas: He, CO y CH₄, son 3' }],
            ['No importa cuántas haya de cada una: cuatro helios son una sola clase.', { r: 'repetidas cuentan una vez' }],
            ['Clases de átomo: símbolos distintos dentro de todas. He, C, O y H.', { s: 'átomos: He, C, O y H' }],
            ['El C está en dos clases de molécula, pero se cuenta una sola vez: son 4.', { s: 'clases de átomo: 4' }],
            ['Como hay varias sustancias juntas, esta caja es una mezcla.', { r: '3 de partícula y 4 de átomo' }],
          ], 'Clases de partícula: formas distintas. Clases de átomo: símbolos distintos. Nada se cuenta dos veces.'),
          xpHaz('casillas', 'Otra caja tiene **5 H₂**, **3 N₂** y **2 NH₃**.', { filas: [{ tex: 'clases de partícula', r: '3' }, { tex: 'clases de átomo', r: '2' }], fichas: ['3', '2', '10', '5', '4'], pista: 'Para lo primero, mira las fórmulas distintas; para lo segundo, las letras distintas.' }, 'Hay tres fórmulas distintas, pero solo dos símbolos: H y N.')],
        ['Paso a paso: separar sin romper',
          xpMira('dibujo', '**Separar** una mezcla es dejar cada sustancia aparte **sin romper** sus partículas. Hay varias herramientas.', { dib: separar, v: { k: 0, r: '' }, alto: 232 }, [
            ['Cada método aprovecha una diferencia entre las sustancias.', {}],
            ['Colar: el colador deja pasar el agua y retiene el arroz, que es grande.', { k: 1 }],
            ['Filtrar: un papel de huecos muy finos retiene el café molido.', { k: 2 }],
            ['Evaporar: el agua se vuelve vapor y la panela disuelta se queda.', { k: 3 }],
            ['Imán: atrae los clavitos de hierro y deja quieto el aserrín.', { k: 4 }],
            ['Para elegir, mira si difieren en tamaño, si algo se disolvió o si es de hierro.', { r: 'busca la diferencia' }],
          ], 'Tamaños distintos: colar o filtrar. Algo disuelto: evaporar. Hierro: imán.'),
          xpHaz('hoja', 'Pon el método más sencillo para cada mezcla.', { modo: 'margen', rotulos: ['colar', 'evaporar', 'imán'], meta: [1, 2, 0], paras: [['Azúcar disuelta en agua: quieres el azúcar'], ['Puntillas de hierro entre bolitas de plástico'], ['Lentejas remojando en agua']], pista: 'Pregunta si algo está disuelto, si es de hierro o si los pedazos son grandes.' }, 'El azúcar sale al evaporar, el hierro con imán y las lentejas colando.')]],
        'Más difícil: parecen iguales': [['Paso a paso: lo disuelto pasa el filtro',
          xpMira('dibujo', '**Disolver** es repartir una sustancia en partículas tan pequeñas que **ya no se ven**. ¿Un filtro la detiene?', { dib: filtro, v: { p: 0, e: 0, a: 0, r: '', s: '' }, alto: 212 }, [
            ['Echamos en agua un polvo de color para hacer un refresco.', { r: 'polvo de color en agua' }],
            ['Se disuelve: sus partículas se reparten entre las del agua.', { r: 'ya no se ven granitos' }],
            ['No nace una sustancia nueva: el agua sigue siendo agua.', { s: 'siguen siendo las mismas' }],
            ['Si la pasas por papel de filtro, el color atraviesa junto con el agua.', { p: 1, r: 'el color pasa el filtro', s: '' }],
            ['Para recuperar el polvo hay que dejar ir el agua, calentando hasta evaporar.', { e: 1, s: 'se va el agua, queda el color' }],
            ['La arena, en cambio, no se disuelve: esa sí se queda en el papel.', { a: 1, e: 0, s: 'la arena no pasa' }],
          ], 'Lo disuelto sigue en la mezcla y cruza el filtro; evaporando el agua vuelve a aparecer.'),
          xpHaz('hoja', 'Toca las **dos** cosas que un papel de filtro **sí** detiene en el agua.', { modo: 'toca', meta: [0, 2], paras: [['La tierra que enturbia el agua'], ['El azúcar ya disuelta'], ['El aserrín que cayó en el agua'], ['La sal ya disuelta']], pista: 'El papel solo detiene pedazos que no se han disuelto.' }, 'La tierra y el aserrín son pedazos; el azúcar y la sal disueltas pasan.')],
        ['Errores al clasificar',
          xpMira('dibujo', 'Antes del examen, **tres errores** muy comunes al clasificar sustancias.', { dib: malBien([['O₃: es compuesto', 'O₃: es elemento'], ['parejo: es puro', 'mirar partículas'], ['CH₄: C y H revueltos', 'C y H unidos']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: creer que el ozono es compuesto porque tiene tres átomos.', { f1: 1 }],
            ['Se cuentan clases, no átomos: solo hay oxígeno. Es un elemento.', {}],
            ['Error 2: creer que lo transparente y parejo es una sola sustancia.', { f2: 1 }],
            ['Error 3: llamar «revueltos» a átomos que van unidos en una molécula.', { f3: 1 }],
            ['Unidos dentro de una partícula es una cosa; partículas vecinas, otra.', {}],
          ], 'Cuenta clases de átomo, no átomos, y distingue lo unido de lo que solo está al lado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['El gas HCl puro es una mezcla de hidrógeno y cloro'], ['El fósforo blanco, P₄, es un elemento'], ['El agua de panela es un compuesto'], ['El aire es una mezcla de gases']], pista: 'En cada frase pregunta: ¿cuántas sustancias hay y cuántas clases de átomo?' }, 'P₄ tiene una sola clase de átomo y el aire varias sustancias; el HCl es un compuesto.')]],
      },
      practica: {
        'Mezcla': ['particulas-dos-cajas'],
        'Paso a paso: tres cajas para clasificar': ['particulas-caja-rara'],
        'Paso a paso: contar clases en una caja': ['particulas-mapa-cajas'],
        'Paso a paso: separar sin romper': ['particulas-balanza-salmuera'],
        'Paso a paso: lo disuelto pasa el filtro': ['particulas-cadena-separa', 'completa-solucion'],
        'Errores al clasificar': ['caza-error'],
      },
      cierre: 'Una clase de átomo: elemento. Átomos distintos unidos: compuesto. Varias sustancias juntas sin unirse: mezcla.',
    });
  }

  // ======================================================================== 3 · calor y temperatura en las partículas
  {
    // Un termómetro grande y una bola que se mueve.
    const termo = (v, K) => {
      const Y = t => 158 - t * 1.26;
      let h = K.r(60, 22, 20, 146, 'fc', 10) + K.r(65, Y(v.t), 10, 170 - Y(v.t), 'fF', 4) + K.c(70, 176, 17, 'fF');
      h += K.f(v.m, K.l(80, Y(0), 92, Y(0), 'lm') + K.t(96, Y(0) + 4, '0 °C: el hielo se derrite', 's', 'start') + K.l(80, Y(100), 92, Y(100), 'lm') + K.t(96, Y(100) + 4, '100 °C: hierve junto al mar', 's', 'start'));
      h += K.f(v.p, K.l(80, Y(37), 92, Y(37), 'lg') + K.t(96, Y(37) + 4, '37 °C: tu cuerpo', 's tg', 'start'));
      if (v.e > 0.5) { h += K.c(296, 86, 14, 'fa'); for (let i = 0; i < R(v.e) * 2; i++) h += K.l(272 - i * 12, 76 + (i % 2) * 18, 262 - i * 12, 76 + (i % 2) * 18, 'la'); }
      return h + K.t(204, 202, v.r || '', 's ta');
    };
    // Un vaso con partículas que se agitan según su temperatura.
    const vaso = (K, x, y, w, alto, t, sem) => K.r(x - w / 2, y, w, alto, 'fa', 8) +
      VV.particulas(x - w / 2 + 4, y + 6, w - 8, alto - 12, 9, { t: Math.max(0.35, 2.6 - t * 0.027), a: 4 + t * 0.22, r: 4, semilla: sem, tono: 'fA' });
    const tres = (v, K) => {
      let h = K.t(170, 20, v.f || '', 'ta');
      h += vaso(K, 62, 40, 84, 90, 10, 1) + K.t(62, 152, '10 °C', '') + vaso(K, 278, 40, 84, 90, 80, 3) + K.t(278, 152, '80 °C', '');
      h += v.s > 0.5 ? vaso(K, 170, 40, 84, 90, R(v.m), 2) + K.t(170, 152, `${R(v.m)} °C`, 'tg') : K.r(128, 40, 84, 90, 'fc d', 8) + K.t(170, 92, '?', 'B tg');
      return h + K.t(170, 174, v.u || '', 's to');
    };
    // Tres bebidas para ordenar.
    const bebidas = (v, K) => {
      let h = '';
      [[60, 'leche', 8, 1], [170, 'chocolate', 68, 2], [280, 'avena', 35, 3]].forEach(([x, n, t, s]) => {
        const g = n === 'leche' ? v.g : 0;
        h += v.k > 0.5 ? vaso(K, x, 38 - g * 18, 76 + g * 14, 66 + g * 18, t, s) : K.r(x - 38, 38, 76, 66, 'fc d', 8);
        h += K.t(x, 124, n, 's') + K.f(v.k, K.t(x, 142, `${t} °C`, 'ta'));
      });
      ['1. chocolate: se agita más', '2. avena: queda en medio', '3. leche: se agita menos'].forEach((s, i) => { h += K.f(v.o - i, K.t(170, 164 + i * 20, s, 's tg')); });
      return h + K.t(170, 14, v.r || '', 's to');
    };
    // Calor entre dos cuerpos.
    const hacia = (v, K) => {
      const s = R(v.s);
      const [a, ta, b, tb] = s ? ['bolsa tibia', '45 °C', 'espalda', '33 °C'] : ['bolsa de hielo', '0 °C', 'rodilla', '32 °C'];
      let h = K.r(14, 40, 110, 80, s ? 'ff' : 'fa', 14) + K.r(216, 40, 110, 80, s ? 'fa' : 'ff', 26);
      h += K.t(69, 26, a, 's') + K.t(271, 26, b, 's') + K.f(v.a, K.t(69, 86, ta, 'b') + K.t(271, 86, tb, 'b'));
      if (v.d > 0.5) h += s ? VV.flecha(132, 80, 208, 80, 'lf gr', { fluye: true }) : VV.flecha(208, 80, 132, 80, 'lf gr', { fluye: true });
      return h + K.f(v.d, K.t(170, 66, 'calor', 's tf')) + K.t(170, 152, v.r || '', 's ta') + K.t(170, 174, v.u || '', 's to');
    };
    // Dos vasos iguales que se juntan: la mitad del camino.
    const mitad = (v, K) => {
      const X = t => 40 + (t - 12) / 36 * 260;
      let h = vaso(K, 76, 14, 76, 54, 12, 4) + vaso(K, 264, 14, 76, 54, 48, 5) + K.t(76, 86, '12 °C', 'ta') + K.t(264, 86, '48 °C', 'tf');
      h += K.l(40, 120, 300, 120, 'lm') + [12, 48].map(t => K.l(X(t), 113, X(t), 127, 'lm') + K.t(X(t), 142, t, 's tm')).join('');
      const m = 30 + v.g * 8;
      h += K.f(v.s, K.c(X(m), 120, 8, 'fG') + K.t(X(m), 108, v.h > 0.5 && v.g < 0.5 ? `${R(m)} °C` : '?', 'tg'));
      h += K.f(v.q, K.ar(X(12), 154, X(29), 154, 'la') + K.ar(X(48), 154, X(31), 154, 'lf') + K.t(104, 170, 'sube 18', 's ta') + K.t(236, 170, 'baja 18', 's tf'));
      return h + K.t(170, 192, v.r || '', 's to');
    };
    // Una casa tibia en una noche fría.
    const casa = (v, K) => {
      let h = K.p([[20, 70], [100, 18], [180, 70]], 'fz') + K.r(30, 70, 140, 90, 'ff', 4) + K.c(306, 34, 15, 'fG') + K.c(298, 28, 13, 'fop');
      h += VV.particulas(36, 100, 128, 54, 10, { t: 0.8 + v.c * 1.6, a: 18 - v.c * 10, r: 4, semilla: 6, tono: 'fF' });
      h += K.t(100, 92, 'adentro: 20 °C', 's') + K.t(266, 74, 'afuera: 8 °C', 's ta');
      h += K.f(v.a, VV.flecha(174, 112, 252, 112, 'lf gr', { fluye: true }) + K.t(214, 100, 'calor', 's tf'));
      h += K.f(v.e, K.r(212, 128, 44, 34, 'fa', 6) + K.r(268, 128, 44, 34, 'fa', 6) + K.t(234, 150, '15°', 's') + K.t(290, 150, '15°', 's'));
      return h + K.t(170, 184, v.r || '', 's to');
    };
    // Un huevo caliente en una taza de agua.
    const huevo = (v, K) => {
      const caliente = v.h > v.a + 2;
      let h = K.r(100, 56, 140, 112, 'fa', 14) + `<ellipse class="xf ${caliente ? 'ff' : 'fg'}" cx="170" cy="118" rx="27" ry="35"/>`;
      h += K.t(58, 24, 'huevo', 's tm') + K.t(58, 44, `${R(v.h)} °C`, 'b tf') + K.t(282, 24, 'agua', 's tm') + K.t(282, 44, `${R(v.a)} °C`, 'b ta');
      h += K.f(v.k, VV.flecha(198, 108, 234, 90, 'lf gr', { fluye: true }) + VV.flecha(142, 108, 106, 90, 'lf gr', { fluye: true }));
      return h + K.t(170, 192, v.r || '', 's to');
    };

    xpDetalla('icf-cn-particulas-3', {
      antes: [
        ['Desde cero: grados y energía',
          xpMira('dibujo', 'Dos palabras para empezar: los **grados**, con los que se escribe qué tan caliente está algo, y la **energía**.', { dib: termo, v: { t: 20, m: 0, p: 0, e: 0, r: '' }, alto: 212 }, [
            ['Un termómetro sirve para medir qué tan caliente está algo.', {}],
            ['El número se da en grados Celsius, que se escriben °C.', { r: '°C: grados Celsius' }],
            ['El hielo se derrite a 0 °C y, junto al mar, el agua hierve a 100 °C.', { m: 1, t: 100, r: '' }],
            ['Por dentro, tu cuerpo está cerca de 37 °C.', { p: 1, t: 37 }],
            ['Energía es lo que permite producir cambios. Lo que se mueve la tiene.', { e: 1, r: 'lo que se mueve tiene energía' }],
            ['Entre más rápido se mueve algo, más energía de movimiento tiene.', { e: 3, r: 'más rápido, más energía' }],
          ], 'La temperatura se escribe en grados Celsius y todo lo que se mueve tiene energía.'),
          xpHaz('dibujo', 'Un amanecer en la montaña está a **14 °C**. Pon el termómetro en esa temperatura.', { dib: (v, K) => { const Y = t => 138 - t * 2.9; let h = K.r(150, 14, 20, 138, 'fc', 10) + K.r(155, Y(v.t), 10, 150 - Y(v.t), 'fF', 4) + K.c(160, 156, 16, 'fF'); [0, 10, 20, 30, 40].forEach(t => { h += K.l(170, Y(t), 180, Y(t), 'lm') + K.t(186, Y(t) + 4, t, 's tm', 'start'); }); return h + K.t(250, 90, `${R(v.t)} °C`, 'B ta'); }, v: { t: 30 }, metas: { t: 14 }, alto: 240,
            manijas: [{ k: 't', min: 0, max: 40, paso: 2, et: 'temperatura (°C)' }], pista: 'Busca las marcas de 10 y de 20 y sube de 2 en 2 desde el 10.' }, '14 °C está entre las marcas de 10 y de 20.')],
      ],
      luego: {
        'Desde cero: partículas inquietas': [['Paso a paso: entre dos temperaturas',
          xpMira('dibujo', 'A veces se pide una temperatura que dé una agitación **intermedia**: entre la de otros dos vasos.', { dib: tres, v: { s: 0, m: 45, f: '', u: '' }, alto: 184 }, [
            ['Hay dos vasos de agua: uno a 10 °C y otro a 80 °C.', {}],
            ['A más temperatura, las partículas se agitan más rápido.', { f: 'más grados, más agitación' }],
            ['Queremos un vaso del medio: más agitado que uno y menos que el otro.', { s: 1, f: 'el del medio' }],
            ['Con 5 °C no sirve: sería el menos agitado de los tres.', { m: 5, u: '5 °C: queda por debajo' }],
            ['Con 90 °C tampoco: se agitaría más que el de la derecha.', { m: 90, u: '90 °C: queda por encima' }],
            ['Sirve cualquier valor entre 10 y 80, como 45. Hay muchas respuestas.', { m: 45, u: 'entre 10 y 80: sí sirve' }],
          ], 'Una agitación intermedia necesita una temperatura intermedia: por encima de la menor y por debajo de la mayor.'),
          xpHaz('dibujo', 'El vaso del medio debe agitarse más que a **40 °C** y menos que a **50 °C**.', { dib: (v, K) => vaso(K, 62, 20, 84, 90, 40, 1) + K.t(62, 132, '40 °C', '') + vaso(K, 170, 20, 84, 90, R(v.m), 2) + K.t(170, 132, `${R(v.m)} °C`, 'tg') + vaso(K, 278, 20, 84, 90, 50, 3) + K.t(278, 132, '50 °C', ''), v: { m: 30 }, cumple: v => v.m > 40 && v.m < 50, sol: { m: 45 }, alto: 220,
            manijas: [{ k: 'm', min: 30, max: 60, paso: 1, et: 'temperatura del vaso del medio' }], pista: 'La del medio debe quedar por encima de una y por debajo de la otra.' }, 'Cualquier valor mayor que 40 y menor que 50 sirve.')]],
        'Desde cero: qué marca el termómetro': [['Paso a paso: ordenar por agitación',
          xpMira('dibujo', 'Para **ordenar** muestras según cuánto se agitan sus partículas, basta ordenar sus **temperaturas**.', { dib: bebidas, v: { k: 0, o: 0, g: 0, r: '' }, alto: 216 }, [
            ['Tres bebidas sobre la mesa: leche, chocolate y avena.', {}],
            ['La leche está a 8 °C, el chocolate a 68 y la avena a 35.', { k: 1 }],
            ['Primero el número más grande: en el chocolate se agitan más.', { o: 1 }],
            ['Después el que sigue, 35: la avena queda en el medio.', { o: 2 }],
            ['El número más pequeño es 8: en la leche se agitan menos.', { o: 3 }],
            ['Aunque haya más leche, su agitación no sube: manda la temperatura.', { g: 1, r: 'más cantidad, igual temperatura' }],
          ], 'Mayor temperatura, mayor agitación, sin importar cuánta cantidad haya.'),
          xpHaz('hoja', 'Pon al margen cómo se agitan sus partículas, comparando las tres.', { modo: 'margen', rotulos: ['las que más', 'las del medio', 'las que menos'], meta: [1, 2, 0], paras: [['El aire de la sala: 24 °C'], ['Agua muy fría, casi helada: 1 °C'], ['El aceite de una sartén: 150 °C']], pista: 'Ordena primero los tres números de mayor a menor.' }, '150 °C es la mayor, 24 °C la del medio y 1 °C la menor.')]],
        'El calor viaja': [['Paso a paso: hacia dónde pasa',
          xpMira('dibujo', 'Para saber **hacia dónde** va el calor, compara las dos temperaturas: sale de la **más alta**.', { dib: hacia, v: { s: 0, a: 0, d: 0, r: '', u: '' }, alto: 184 }, [
            ['Sobre una rodilla golpeada se pone una bolsa de hielo.', {}],
            ['La bolsa está a 0 °C y la piel de la rodilla, cerca de 32 °C.', { a: 1 }],
            ['La rodilla está más caliente: el calor sale de ella y entra al hielo.', { d: 1, r: 'de la rodilla al hielo' }],
            ['Sientes frío porque tu piel está entregando energía.', { u: 'sentir frío: tu piel entrega calor' }],
            ['Otro caso: una bolsa de agua a 45 °C sobre la espalda a 33 °C.', { s: 1, d: 0, r: '', u: '' }],
            ['Ahora la bolsa está más caliente: el calor entra a la espalda.', { d: 1, r: 'de la bolsa a la espalda', u: 'sentir tibio: tu piel recibe calor' }],
          ], 'El calor pasa de lo que tiene más temperatura a lo que tiene menos.'),
          xpHaz('dibujo', 'Tus pies, a **31 °C**, pisan una baldosa a **17 °C**. Arrastra el sentido del calor.', { dib: (v, K) => K.r(14, 30, 110, 74, 'ff', 22) + K.t(69, 62, 'pies', '') + K.t(69, 88, '31 °C', 'b') + K.r(216, 30, 110, 74, 'fa', 6) + K.t(271, 62, 'baldosa', '') + K.t(271, 88, '17 °C', 'b') + (R(v.d) > 0 ? K.ar(134, 68, 206, 68, 'lf gr') : R(v.d) < 0 ? K.ar(206, 68, 134, 68, 'lf gr') : K.t(170, 74, '?', 'B tg')) + K.t(170, 128, R(v.d) > 0 ? 'de los pies a la baldosa' : R(v.d) < 0 ? 'de la baldosa a los pies' : 'sin paso de calor', 's ta'), v: { d: 0 }, metas: { d: 1 }, alto: 200,
            manijas: [{ k: 'd', min: -1, max: 1, paso: 1, et: 'sentido de la flecha', rot: v => (v.d > 0 ? '→' : v.d < 0 ? '←' : '0') }], pista: 'Compara las dos temperaturas: el calor sale de la más alta.' }, 'Los pies están más calientes: el calor sale de ellos hacia la baldosa.')]],
        'Hasta empatar': [['Paso a paso: la mitad del camino',
          xpMira('dibujo', 'Si juntas **cantidades iguales** de agua y no escapa calor, quedan justo en la **mitad** de las dos temperaturas.', { dib: mitad, v: { s: 0, h: 0, q: 0, g: 0, r: '' }, alto: 200 }, [
            ['Dos vasos iguales de agua, a 12 y 48 °C, se vierten en una jarra.', {}],
            ['Como hay la misma cantidad de cada uno, el final queda en la mitad.', { s: 1 }],
            ['Para hallarla, primero se suman: 12 más 48 son 60.', { r: '12 + 48 = 60' }],
            ['Después se reparte entre 2: 60 entre 2 son 30 °C.', { h: 1, r: '60 ÷ 2 = 30 °C' }],
            ['Comprueba: el frío sube 18 grados y el caliente baja 18.', { q: 1 }],
            ['Con más agua del vaso caliente, el final quedaría más cerca de 48.', { g: 1, q: 0, r: 'cantidades distintas: no es la mitad' }],
          ], 'Con cantidades iguales de agua: suma las dos temperaturas y divide entre 2.'),
          xpHaz('casillas', 'Mezclas dos vasos iguales de agua, a **16 °C** y **58 °C**, sin que escape calor.', { filas: [{ tex: 'las dos sumadas', r: '74' }, { tex: 'temperatura final', r: '37 °C' }], fichas: ['74', '37 °C', '42', '21 °C', '58 °C'], pista: 'Primero junta las dos temperaturas y después saca la mitad.' }, '$16 + 58 = 74$ y $74 \\div 2 = 37$ °C.')]],
        'Temperatura no es calor': [['Paso a paso: el frío no viaja',
          xpMira('dibujo', 'Decimos «cierra, que se entra el frío». En ciencias pasa otra cosa: lo que se mueve es el **calor**.', { dib: casa, v: { a: 0, c: 0, e: 0, r: '' }, alto: 192 }, [
            ['En una noche fría, la casa está a 20 °C y afuera hay 8.', {}],
            ['No existe una cosa llamada frío que camine. Frío es poca temperatura.', { r: 'frío: poca temperatura' }],
            ['Lo que ocurre es que sale calor de la casa hacia afuera.', { a: 1, r: 'sale calor' }],
            ['Si nada la calienta, sus partículas pierden energía y se agitan menos.', { c: 1, r: 'adentro se agitan menos' }],
            ['Dos bloques a igual temperatura, 15 y 15, no se pasan calor.', { e: 1, r: 'iguales: no pasa calor' }],
            ['Por sí solo, el calor nunca pasa de lo frío a lo caliente.', { r: 'solo de caliente a frío' }],
          ], 'No viaja el frío: viaja el calor, desde lo caliente, y solo si hay diferencia de temperatura.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['El frío del metal se sube por tu mano'], ['Tu mano le entrega calor a una baranda fría'], ['Entre dos bloques a 30 °C no pasa calor'], ['Un hielo le pasa calor a tu mano']], pista: 'Mira qué viaja, desde cuál sale y si hay diferencia de temperatura.' }, 'Sale calor de lo caliente, y con temperaturas iguales no pasa.')]],
        'Más difícil: igual temperatura, distinta energía': [['Paso a paso: contar el encuentro',
          xpMira('dibujo', 'Contar un paso de calor es responder tres cosas: **de dónde a dónde**, **qué le pasa** a cada uno y **hasta cuándo**.', { dib: huevo, v: { h: 85, a: 18, k: 0, r: '' }, alto: 202 }, [
            ['Un huevo recién cocido, a 85 °C, se mete en una taza de agua a 18.', {}],
            ['De dónde a dónde: del huevo, más caliente, hacia el agua.', { k: 1, r: 'del huevo al agua' }],
            ['Qué le pasa a cada uno: el huevo baja de temperatura y el agua sube.', { h: 58, a: 28, r: 'uno baja, el otro sube' }],
            ['Hasta cuándo: hasta que los dos marquen la misma temperatura.', { h: 36, a: 36, r: 'hasta quedar iguales' }],
            ['Ahí deja de pasar calor del uno al otro.', { k: 0, r: 'iguales: se detiene' }],
            ['No son cantidades iguales de lo mismo: el final no tiene que ser la mitad.', { r: '36 no es la mitad de camino' }],
          ], 'El calor va de lo caliente a lo frío, uno baja, el otro sube y se detiene cuando se igualan.'),
          xpHaz('casillas', 'Metes en un río a **16 °C** una botella de jugo a **28 °C** y la dejas un buen rato.', { filas: [{ tex: 'quién entrega calor', r: 'el jugo' }, { tex: 'su temperatura', r: 'baja' }, { tex: 'queda cerca de', r: '16 °C' }], fichas: ['el jugo', 'el río', 'baja', 'sube', '16 °C', '22 °C'], pista: 'Compara las temperaturas y piensa cuál de los dos es muchísimo más grande.' }, 'El jugo entrega calor y baja; el río es tan grande que casi no cambia: quedan cerca de 16 °C.')],
        ['Errores al hablar del calor',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes sobre calor y temperatura.', { dib: malBien([['el frío se mete', 'el calor sale'], ['manda el más grande', 'manda la temperatura'], ['calor = grados', 'calor: lo que pasa'], ['siempre la mitad', 'solo si son iguales']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: decir que el frío se mete en las cosas calientes.', { f1: 1 }],
            ['Error 2: creer que lo grande siempre le da calor a lo pequeño.', { f2: 1 }],
            ['Una chispa muy caliente le entrega calor a un balde tibio, no al revés.', {}],
            ['Error 3: confundir los grados de algo con la energía que pasa.', { f3: 1 }],
            ['Error 4: sacar la mitad cuando las cantidades de agua no son iguales.', { f4: 1 }],
          ], 'El calor sale de lo de mayor temperatura; no es lo mismo que los grados ni viaja ningún frío.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['Una vela le entrega calor al aire de la sala'], ['La nevera le manda frío a la comida'], ['Una piscina a 24 °C le pasa calor a una taza a 70 °C'], ['Una taza a 70 °C le pasa calor a una piscina a 24 °C']], pista: 'En cada frase mira quién tiene más temperatura y qué es lo que viaja.' }, 'El calor sale de la vela y de la taza, que son las más calientes.')]],
      },
      practica: {
        'Paso a paso: ordenar por agitación': ['particulas-lee-agitacion'],
        'Hasta empatar': ['particulas-predice-contacto'],
        'Paso a paso: la mitad del camino': ['particulas-calienta-olla'],
        'Más difícil: igual temperatura, distinta energía': ['particulas-misma-temperatura'],
        'Paso a paso: contar el encuentro': ['particulas-curvas-rio', 'completa-solucion'],
        'Errores al hablar del calor': ['caza-error'],
      },
      cierre: 'A más temperatura, más agitación. El calor va de lo caliente a lo frío hasta igualar; con vasos iguales, quedan en la mitad.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-reacciones.js
// Lecciones muy detalladas del mundo «icf-cn-reacciones» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Reacciones y Cantidades», para quien no sabe nada de química: cada palabra (fórmula, subíndice, coeficiente, mol,
// ion…) se explica antes de usarse, hay un ejemplo resuelto despacio antes de cada cuenta y los ejercicios van entre un
// concepto y otro (`practica`). Trae tres familias de simulaciones propias (balanza de átomos, reactivo límite e indicador).
{
  const R = Math.round;
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = f => f.replace(/\d/g, d => SUB[d]);                                                    // Fe2O3 → Fe₂O₃
  const texF = f => f.replace(/([A-Z][a-z]?)(\d*)/g, (_, e, n) => `\\text{${e}}${n ? `_${n}` : ''}`);   // Fe2O3 → TeX

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', Cl: 'fo' };   // los metales, dorados
  const bola = (K, x, y, el, r = 10) => K.c(x, y, r, TONO[el] || 'fg') + K.t(x, y + 4, el, 's');
  const mol = (K, x, y, els, r = 10) => els.map((e, i) => bola(K, x + (i - (els.length - 1) / 2) * r * 1.75, y, e, r)).join('');
  const ion = (K, x, y, s, t, r = 15) => K.c(x, y, r, t) + K.t(x, y + 4, s, /^f[A-Z]$/.test(t) ? 's tc' : 's');
  const llama = (K, x, y) => K.p([[x - 8, y + 10], [x + 8, y + 10], [x + 5, y - 2], [x, y - 12], [x - 5, y - 2]], 'fF') + K.p([[x - 4, y + 10], [x + 4, y + 10], [x, y - 1]], 'fG');
  // Un vaso con líquido; `dentro(x, y, w, h)` dibuja lo que lleva.
  const vasito = (K, x, y, w, h, tono = 'fa') => K.r(x + 2, y + h * 0.3, w - 4, h * 0.7 - 2, `${tono} sn`, 0) + K.pl([[x, y], [x, y + h], [x + w, y + h], [x + w, y]]);
  // La tira del pH, de 0 a 14, con su número en cada casilla.
  const tira = (K, y) => { let h = ''; for (let k = 0; k <= 14; k++) h += K.r(20 + k * 20, y, 19, 18, k < 7 ? 'ff' : k > 7 ? 'fa' : 'fo', 3) + K.t(29.5 + k * 20, y + 13, k, 's'); return h; };
  // Lo que se cree frente a lo que pasa: tres situaciones dibujadas, cada una en dos tarjetas que aparecen con v.aN y v.bN.
  // filas: [dibujo de lo que se cree (K, cx, cy), su rótulo, dibujo de lo que pasa, su rótulo].
  const creePasa = filas => (v, K) => {
    let h = K.t(87, 16, 'se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([d1, s1, d2, s2], i) => {
      const y = 24 + i * 64;
      h += K.r(8, y, 158, 58, 'fc d', 10) + K.r(174, y, 158, 58, 'fc d', 10);
      h += K.f(v[`a${i + 1}`], K.r(8, y, 158, 58, 'ff', 10) + d1(K, 87, y + 22) + K.t(87, y + 50, s1, 's'));
      h += K.f(v[`b${i + 1}`], K.r(174, y, 158, 58, 'fo', 10) + d2(K, 253, y + 22) + K.t(253, y + 50, s2, 's'));
    });
    return h;
  };
  const CREE = { a1: 0, b1: 0, a2: 0, b2: 0, a3: 0, b3: 0 };

  // ------------------------------------------------------------------------------------------- simulaciones del mundo
  // Balanza de átomos: se mueven los coeficientes y se ve, átomo por átomo, cuántos hay antes y después de la flecha.
  const NOMBRE = { H: 'hidrógeno', O: 'oxígeno', C: 'carbono', N: 'nitrógeno', Cl: 'cloro', Fe: 'hierro', Al: 'aluminio' };
  const cuenta = (lado, co) => { const t = {}; lado.forEach(([, at], i) => { for (const e in at) t[e] = (t[e] || 0) + at[e] * co[i]; }); return t; };
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const balanza = (izq, der) => {
    const todas = [...izq, ...der], ks = ['a', 'b', 'c', 'd'].slice(0, todas.length), els = Object.keys(cuenta(izq, izq.map(() => 1)));
    const xs = { 2: [96, 244], 3: [60, 170, 280], 4: [46, 128, 212, 294] }[todas.length];
    return {
      alto: 84 + els.length * 28, v: Object.fromEntries(ks.map(k => [k, 1])),
      mandos: Object.fromEntries(ks.map((k, i) => [k, { min: 1, max: 6, paso: 1, et: `Coeficiente de ${sub(todas[i][0])}` }])),
      calc(v) {
        const co = ks.map(k => R(v[k])), L = cuenta(izq, co), D = cuenta(der, co.slice(izq.length)), mal = els.filter(e => L[e] !== D[e]);
        return { co, L, D, mal, ok: !mal.length, min: co.reduce(mcd) === 1 };
      },
      dib(v, K, c) {
        let h = '';
        todas.forEach(([f], i) => {
          const x = xs[i];
          h += K.t(x, 26, `${c.co[i]} ${sub(f)}`, 'b');
          for (let j = 0; j < c.co[i]; j++) h += K.r(x - c.co[i] * 5 + j * 10 + 1, 34, 8, 8, i < izq.length ? 'fa' : 'fg', 2);
          if (i) h += K.t((xs[i - 1] + x) / 2, 26, i === izq.length ? '→' : '+', 'tm');
        });
        const tope = Math.max(1, ...els.map(e => Math.max(c.L[e], c.D[e])));
        els.forEach((e, i) => {
          const y = 60 + i * 28, igual = c.L[e] === c.D[e];
          h += K.r(150 - c.L[e] / tope * 96, y, c.L[e] / tope * 96, 16, igual ? 'fo' : 'fa', 4) + K.r(190, y, c.D[e] / tope * 96, 16, igual ? 'fo' : 'fg', 4);
          h += K.t(170, y + 13, e, '') + K.t(46, y + 13, c.L[e], igual ? 'to' : 'ta', 'end') + K.t(294, y + 13, c.D[e], igual ? 'to' : 'tg', 'start');
        });
        return h + K.t(170, 74 + els.length * 28, c.ok ? (c.min ? 'balanceada' : 'cuadra, pero se puede reducir') : 'antes · todavía no cuadra · después', c.ok ? 's to' : 's tm');
      },
      lee: (v, c) => `$${todas.map(([f], i) => `${i === izq.length ? '\\to ' : i ? '+ ' : ''}${c.co[i]}\\,${texF(f)}`).join(' ')}$`,
      dice(v, c) {
        if (c.ok) return c.min ? 'Los mismos átomos antes y después: está balanceada con los números más pequeños.' : 'Cuadra, pero todos los números se dejan dividir entre lo mismo: busca los más pequeños.';
        const e = c.mal[0];
        return `De ${NOMBRE[e]} hay ${c.L[e]} antes y ${c.D[e]} después: todavía no cuadra.`;
      },
    };
  };
  SIM.modelos['reacciones-balanza-fe'] = balanza([['Fe', { Fe: 1 }], ['Cl2', { Cl: 2 }]], [['FeCl3', { Fe: 1, Cl: 3 }]]);
  SIM.modelos['reacciones-balanza-al'] = balanza([['Al', { Al: 1 }], ['O2', { O: 2 }]], [['Al2O3', { Al: 2, O: 3 }]]);
  SIM.modelos['reacciones-balanza-propano'] = balanza([['C3H8', { C: 3, H: 8 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-eteno'] = balanza([['C2H4', { C: 2, H: 4 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-nh3'] = balanza([['NH3', { N: 1, H: 3 }]], [['N2', { N: 2 }], ['H2', { H: 2 }]]);
  SIM.modelos['reacciones-balanza-alumina'] = balanza([['Al2O3', { Al: 2, O: 3 }]], [['Al', { Al: 1 }], ['O2', { O: 2 }]]);

  // Reactivo límite: a de A con b de B dan c de C. Se mueve cuánto hay de cada uno; se ve cuántas recetas salen y qué sobra.
  const limite = (A, a, B, b, C, c) => ({
    alto: 164, v: { nA: 4, nB: 4 },
    mandos: { nA: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(A)}` }, nB: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(B)}` } },
    calc(v) {
      const x = R(v.nA), y = R(v.nB), rec = Math.min(Math.floor(x / a), Math.floor(y / b));
      return { rec, prod: rec * c, sobA: x - rec * a, sobB: y - rec * b, lim: x / a < y / b ? A : y / b < x / a ? B : '' };
    },
    dib(v, K, k) {
      const fila = (y, f, n, usados, tono) => { let h = K.t(8, y + 4, sub(f), 's', 'start'); for (let i = 0; i < n; i++) h += K.c(64 + i * 22, y, 8, i < usados ? 'fn d' : tono); return h; };
      const n = x => (x > 1 ? `${x} ` : '');
      let h = K.t(170, 16, `receta: ${n(a)}${sub(A)} + ${n(b)}${sub(B)} → ${n(c)}${sub(C)}`, 's tm');
      h += fila(38, A, R(v.nA), k.rec * a, 'fa') + fila(64, B, R(v.nB), k.rec * b, 'fg');
      h += K.ar(170, 78, 170, 94, 'lm') + K.t(184, 91, `${k.rec} ${k.rec === 1 ? 'receta' : 'recetas'}`, 's tm', 'start') + fila(112, C, k.prod, 0, 'fo');
      return h + K.t(170, 148, k.sobA || k.sobB ? `sobran: ${k.sobA} de ${sub(A)} y ${k.sobB} de ${sub(B)}` : k.rec ? 'no sobra nada' : 'todavía no hay recetas', 's');
    },
    lee: (v, k) => `$${k.rec}\\ \\text{recetas} \\to ${k.prod}\\,${texF(C)}$`,
    dice(v, k) {
      if (!k.rec) return 'Con tan poco de alguno de los dos no se completa ni una receta.';
      if (!k.sobA && !k.sobB) return 'Los dos se acaban a la vez: no sobra nada.';
      return k.lim ? `El ${sub(k.lim)} limita: no alcanza para otra receta. Del otro queda exceso.` : 'Alcanzan para las mismas recetas, pero queda un resto que no completa otra.';
    },
  });
  SIM.modelos['reacciones-limite-co'] = limite('CO', 2, 'O2', 1, 'CO2', 2);
  SIM.modelos['reacciones-limite-al'] = limite('Al', 2, 'Cl2', 3, 'AlCl3', 2);

  // Indicador: se escoge una sustancia de la casa y un indicador; el color delata si es ácida, neutra o básica.
  const SUST = [['jugo de limón', 2], ['vinagre', 3], ['jugo de tomate', 4], ['agua pura', 7], ['clara de huevo', 9], ['agua con jabón', 10], ['limpiador con amoníaco', 11], ['destapacañerías', 14]];
  const tornasol = pH => (pH < 7 ? ['rojo', 'fF'] : pH > 7 ? ['azul', 'fA'] : ['no cambia', 'fv']);
  const repollo = pH => (pH <= 2 ? ['rojo', 'fF'] : pH < 7 ? ['rosado', 'ff'] : pH === 7 ? ['morado', 'fv'] : pH <= 9 ? ['azul', 'fA'] : pH <= 12 ? ['verde', 'fo'] : ['amarillo', 'fG']);
  SIM.modelos['reacciones-indicador'] = {
    alto: 156, v: { s: 3, ind: 0 },
    mandos: { s: { min: 0, max: 7, paso: 1, et: 'Sustancia: de más ácida a más básica', rot: () => '' }, ind: { min: 0, max: 1, paso: 1, et: 'Indicador: T tornasol · R repollo morado', rot: v => (R(v.ind) ? 'R' : 'T') } },
    calc(v) {
      const [nombre, pH] = SUST[R(v.s)], rep = R(v.ind) === 1, [color, tono] = (rep ? repollo : tornasol)(pH);
      return { nombre, pH, rep, color, tono, lado: pH < 7 ? 'ácida' : pH > 7 ? 'básica' : 'neutra' };
    },
    dib(v, K, c) {
      let h = c.rep ? K.r(52, 60, 86, 74, `${c.tono} sn`, 0) : K.r(52, 60, 86, 74, 'fc sn', 0) + K.r(86, 20, 18, 80, 'fc', 2) + K.r(86, 62, 18, 38, c.tono, 2);
      h += K.pl([[50, 28], [50, 136], [140, 136], [140, 28]]);
      h += K.t(240, 34, c.nombre, '') + K.t(240, 54, `pH cerca de ${c.pH}`, 's tm') + K.t(240, 84, c.rep ? 'con jugo de repollo morado' : 'con papel tornasol', 's tm');
      return h + K.t(240, 114, c.color, 'b') + K.t(240, 136, c.lado, 's');
    },
    lee: (v, c) => `$\\text{pH} \\approx ${c.pH}$`,
    dice: (v, c) => (c.lado === 'neutra' ? `${c.rep ? 'El repollo sigue morado' : 'El tornasol no cambia'}: la sustancia es neutra.`
      : `${c.rep ? 'El repollo morado' : 'El tornasol'} queda ${c.color}: la sustancia es ${c.lado}.`),
  };

  // ============================================================================== 1 · reacciones y conservación
  {
    // Átomo, molécula y fórmula; el subíndice.
    const formula = (v, K) => {
      let h = K.f(v.a, bola(K, 50, 36, 'O', 14) + K.t(50, 70, 'un átomo', 's'));
      h += K.f(v.b, mol(K, 170, 36, ['H', 'O', 'H'], 13) + K.t(170, 70, 'una molécula', 's'));
      h += K.f(v.c, K.t(285, 46, 'H₂O', 'B ta') + K.t(285, 70, 'su fórmula', 's'));
      h += K.r(20, 84, 300, 30, 'fc d', 8) + K.f(v.d, K.r(20, 84, 300, 30, 'fg', 8) + K.t(170, 104, 'el 2 pequeño: dos átomos de H', 's'));
      h += K.r(20, 120, 300, 30, 'fc d', 8) + K.f(v.e, K.r(20, 120, 300, 30, 'fa', 8) + K.t(170, 140, 'sin número: un solo átomo de O', 's'));
      return h + K.f(v.g, mol(K, 80, 178, ['O', 'C', 'O'], 12) + K.t(220, 174, 'CO₂', 'b') + K.t(220, 194, '1 carbono y 2 oxígenos', 's'));
    };
    // Se arma una molécula con átomos de carbono y de hidrógeno.
    const arma = (v, K) => {
      const c = R(v.c), n = R(v.h), f = (c ? `C${c > 1 ? SUB[c] : ''}` : '') + (n ? `H${n > 1 ? SUB[n] : ''}` : '');
      let h = K.t(170, 26, f || 'vacío', 'b ta') + K.t(170, 46, 'la fórmula de lo que armaste', 's tm');
      for (let i = 0; i < c; i++) h += bola(K, 170 + (i - (c - 1) / 2) * 30, 76, 'C', 13);
      for (let i = 0; i < n; i++) h += bola(K, 170 + (i - (n - 1) / 2) * 24, 108, 'H', 10);
      return h;
    };
    // Cuatro señales de una reacción.
    const senales = (v, K) => {
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 78, 'fc d', 10) + K.f(f, K.r(x, y, 158, 78, 'fc', 10) + dib + K.t(x + 79, y + 70, rot, 's'));
      let gas = vasito(K, 62, 16, 50, 40);
      [[76, 40, 4], [90, 30, 5], [98, 44, 3], [82, 18, 5], [96, 10, 4]].forEach(([x, y, r]) => { gas += K.c(x, y, r, 'fc'); });
      let h = caja(8, 8, v.a, 'sale un gas', gas);
      h += caja(174, 8, v.b, 'cambia el color', K.c(222, 36, 16, 'fc') + K.ar(244, 36, 262, 36, 'lm') + K.c(284, 36, 16, 'fz'));
      let sol = vasito(K, 62, 102, 50, 40);
      for (let i = 0; i < 5; i++) sol += K.r(67 + i * 8, 134, 6, 6, 'fG', 1);
      h += caja(8, 94, v.c, 'aparece un sólido', sol);
      h += caja(174, 94, v.d, 'sale calor o luz', llama(K, 253, 124) + K.l(228, 110, 236, 116, 'lg') + K.l(278, 110, 270, 116, 'lg') + K.l(253, 100, 253, 106, 'lg'));
      return h + K.f(v.e, K.t(170, 192, 'hervir burbujea y es cambio físico', 's tg'));
    };
    // Coeficiente (cuántas moléculas) y subíndice (cuántos átomos en cada una).
    const coefSub = (v, K) => {
      let h = K.f(v.a, K.t(170, 34, '3 H₂O₂', 'B'));
      h += K.f(v.b, K.t(62, 22, 'coeficiente', 's tg') + K.ar(98, 24, 126, 28, 'lg'));
      h += K.f(v.c, [70, 170, 270].map(x => mol(K, x, 66, ['H', 'O', 'O', 'H'], 8)).join('') + K.t(170, 94, 'tres moléculas iguales', 's tm'));
      h += K.f(v.d, K.t(282, 22, 'subíndices', 's ta') + K.ar(250, 24, 214, 36, 'la'));
      h += K.f(v.e, K.r(20, 104, 146, 30, 'fg', 8) + K.t(93, 124, 'H: 3 × 2 = 6', 's') + K.r(174, 104, 146, 30, 'fg', 8) + K.t(247, 124, 'O: 3 × 2 = 6', 's'));
      return h + K.f(v.g, K.t(70, 170, '2 KNO₃', 'b') + K.r(126, 146, 194, 38, 'fa', 8) + K.t(223, 162, 'K: 2 · N: 2', 's') + K.t(223, 178, 'O: 2 × 3 = 6', 's'));
    };
    // n moléculas de amoníaco y la cuenta de sus átomos.
    const amoniacos = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 30, `${n} NH₃`, 'B');
      for (let i = 0; i < n; i++) {
        const x = 170 + (i - (n - 1) / 2) * 52;
        h += K.c(x - 14, 82, 6, 'fc') + K.c(x, 88, 6, 'fc') + K.c(x + 14, 82, 6, 'fc') + bola(K, x, 68, 'N', 11);
      }
      return h + K.t(170, 122, `nitrógenos: ${n} · hidrógenos: ${3 * n}`, 's');
    };
    // Tres clases de reacción y dos palabras sobre el calor.
    const clases = (v, K) => {
      const fila = (y, f, dib, s) => K.r(8, y, 324, 38, 'fc d', 8) + K.f(f, K.r(8, y, 324, 38, 'fc', 8) + dib + K.t(224, y + 23, s, 's'));
      let h = fila(8, v.a, K.c(28, 27, 9, 'fa') + K.t(45, 31, '+', 's tm') + K.c(62, 27, 9, 'fg') + K.ar(76, 27, 92, 27, 'lm') + K.c(104, 27, 9, 'fa') + K.c(120, 27, 9, 'fg'), 'síntesis: varias forman una');
      h += fila(52, v.b, K.c(26, 71, 9, 'fa') + K.c(42, 71, 9, 'fg') + K.ar(56, 71, 72, 71, 'lm') + K.c(86, 71, 9, 'fa') + K.t(103, 75, '+', 's tm') + K.c(120, 71, 9, 'fg'), 'descomposición: una da varias');
      h += fila(96, v.c, K.c(26, 115, 9, 'fz') + K.t(43, 119, '+', 's tm') + K.t(62, 119, 'O₂', 's') + K.ar(76, 115, 92, 115, 'lm') + llama(K, 108, 115), 'combustión: con O₂, calor y luz');
      h += K.r(8, 144, 158, 50, 'fc d', 10) + K.f(v.d, K.r(8, 144, 158, 50, 'ff', 10) + K.t(87, 165, 'exotérmica', '') + K.t(87, 184, 'suelta calor', 's'));
      return h + K.r(174, 144, 158, 50, 'fc d', 10) + K.f(v.e, K.r(174, 144, 158, 50, 'fa', 10) + K.t(253, 165, 'endotérmica', '') + K.t(253, 184, 'absorbe calor', 's'));
    };
    // Tres ideas equivocadas, como situaciones.
    const olla = (K, x, y) => K.pl([[x - 22, y - 8], [x - 22, y + 14], [x + 22, y + 14], [x + 22, y - 8]]) + K.c(x - 10, y + 4, 4, 'fc') + K.c(x + 4, y - 2, 5, 'fc') + K.c(x + 12, y + 7, 3, 'fc');
    const errores = creePasa([
      [(K, x, y) => K.t(x, y + 6, 'H₂O → H₂O₂', 'b'), 'cambiar el número pequeño', (K, x, y) => mol(K, x, y, ['H', 'O', 'O', 'H'], 9), 'eso es agua oxigenada'],
      [(K, x, y) => K.r(x - 34, y - 12, 20, 26, 'fc', 2) + K.ar(x - 6, y + 2, x + 12, y + 2, 'lm') + K.c(x + 24, y + 10, 3, 'fz') + K.c(x + 31, y + 11, 3, 'fz') + K.c(x + 28, y + 6, 3, 'fz'), 'la masa se destruye',
        (K, x, y) => K.c(x - 4, y + 11, 3, 'fz') + K.c(x + 4, y + 11, 3, 'fz') + [[-22, 2], [-8, -8], [6, 0], [20, -10], [30, 4]].map(([a, b]) => K.c(x + a, y + b, 5, 'fa')).join(''), 'se fue al aire como gases'],
      [(K, x, y) => olla(K, x, y), 'burbujas: hubo reacción', (K, x, y) => olla(K, x - 16, y) + K.t(x + 34, y + 8, 'H₂O', 'ta'), 'hervir: sigue siendo agua'],
    ]);

    xpDetalla('icf-cn-reacciones-1', {
      antes: [
        ['Desde cero: leer una fórmula',
          xpMira('dibujo', 'Antes de las reacciones hay que saber leer una **fórmula**: el nombre corto de una sustancia, escrito con letras y números.', { dib: formula, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 204 }, [
            ['En Átomo y Enlaces viste que los átomos se unen entre sí por medio de enlaces.', { a: 1 }],
            ['Varios átomos unidos forman una molécula. Esta es la molécula del agua.', { b: 1 }],
            ['La fórmula la resume: cada letra mayúscula es un elemento, una clase de átomo.', { c: 1 }],
            ['El número pequeño de abajo se llama subíndice: cuenta los átomos de la letra anterior.', { d: 1 }],
            ['Si una letra no lleva número, hay un solo átomo de ese elemento.', { e: 1 }],
            ['Lee esta: CO₂ tiene un carbono y dos oxígenos. Es el dióxido de carbono.', { g: 1 }],
          ], 'Fórmula: las letras dicen qué átomos hay; el subíndice, cuántos de cada uno.'),
          xpHaz('dibujo', 'El metano, el gas de la estufa, es **CH₄**. Arma su molécula: pon cuántos átomos de cada clase lleva.', { dib: arma, v: { c: 3, h: 1 }, metas: { c: 1, h: 4 }, alto: 232,
            manijas: [{ k: 'c', min: 0, max: 4, paso: 1, et: 'átomos de carbono, C' }, { k: 'h', min: 0, max: 6, paso: 1, et: 'átomos de hidrógeno, H' }], pista: 'Lee la fórmula letra por letra: mira cuál lleva número pequeño y cuál no.' }, 'CH₄: un carbono, porque no lleva número, y cuatro hidrógenos, por el subíndice 4.')],
      ],
      luego: {
        'Físico o químico': [['Paso a paso: las señales de una reacción',
          xpMira('dibujo', 'Una reacción no se ve átomo por átomo, pero deja **señales**. Aprende a reconocer las cuatro más comunes.', { dib: senales, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Hay cuatro señales que hacen sospechar que ocurrió una reacción química.', {}],
            ['Uno: sale un gas que antes no estaba, como al echar limón sobre una cáscara de huevo.', { a: 1 }],
            ['Dos: cambia el color, como la manzana partida que se oscurece.', { b: 1 }],
            ['Tres: aparece un sólido dentro de un líquido. Ese sólido se llama precipitado.', { c: 1 }],
            ['Cuatro: sale calor o luz sin que nadie caliente, como en una fogata.', { d: 1 }],
            ['Son pistas, no pruebas: el agua que hierve burbujea y sigue siendo agua.', { e: 1 }],
          ], 'Gas, color, sólido nuevo, calor o luz: señales. La prueba es que haya una sustancia nueva.'),
          xpHaz('hoja', 'Toca las **dos** situaciones donde la señal sí viene de una **reacción**.', { modo: 'toca', meta: [0, 2], paras: [['Una reja a la intemperie se cubre de un polvo rojizo'], ['Una gaseosa recién destapada suelta burbujas'], ['Al mezclar dos líquidos transparentes aparece un polvo blanco'], ['Un charco se seca al sol']], pista: 'Pregunta en cada caso si al final hay una sustancia que antes no estaba.' }, 'El óxido y el polvo blanco son sustancias nuevas; el gas de la gaseosa ya estaba disuelto.')]],
        'Los átomos se reacomodan': [
          ['Paso a paso: coeficiente y subíndice',
            xpMira('dibujo', 'En una ecuación hay números grandes y números pequeños. El grande se llama **coeficiente** y el pequeño, **subíndice**.', { dib: coefSub, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 194 }, [
              ['En una ecuación aparecen dos clases de números. No hacen lo mismo.', { a: 1 }],
              ['El número grande de adelante es el coeficiente: dice cuántas moléculas hay.', { b: 1 }],
              ['Aquí hay tres moléculas de agua oxigenada, H₂O₂, completas e iguales.', { c: 1 }],
              ['El subíndice vive dentro de la fórmula: cuenta los átomos de cada molécula.', { d: 1 }],
              ['Para contar átomos se multiplican: tres moléculas por dos hidrógenos son seis.', { e: 1 }, '$3 \\times 2 = 6$'],
              ['En 2KNO₃ hay dos potasios, dos nitrógenos y seis oxígenos.', { g: 1 }, '$2 \\times 3 = 6$'],
            ], 'Coeficiente: cuántas moléculas. Subíndice: cuántos átomos en cada una. Para contar, se multiplican.'),
            xpHaz('dibujo', 'El amoníaco es **NH₃**. Mueve el **coeficiente** hasta que haya **12 átomos de hidrógeno** en total.', { dib: amoniacos, v: { n: 1 }, metas: { n: 4 }, alto: 196,
              manijas: [{ k: 'n', min: 1, max: 6, paso: 1, et: 'coeficiente' }], pista: 'Cada molécula trae los hidrógenos que dice su subíndice: mira cuántas moléculas hacen falta.' }, '$4 \\times 3 = 12$: cuatro moléculas con tres hidrógenos cada una. El subíndice no se tocó.')],
          ['Paso a paso: balancear contando átomos',
            simMira('reacciones-balanza-fe', '**Balancear** una ecuación es buscar los coeficientes que dejan los mismos átomos antes y después. Mira cómo se hace.', {}, [
              ['Balancear es poner coeficientes hasta tener los mismos átomos a los dos lados.', {}],
              ['Cuenta primero. Hierro: uno y uno. Cloro: dos antes y tres después. No cuadra.', {}],
              ['Dos y tres caben ambos en seis. Con tres Cl₂ hay seis cloros antes.', { b: 3 }],
              ['Con dos FeCl₃ también hay seis cloros después. El cloro ya cuadra.', { c: 2 }],
              ['Pero ahora hay dos hierros después y uno solo antes. Falta ajustar el hierro.', {}],
              ['Con dos Fe todo queda igual: dos hierros y seis cloros en cada lado.', { a: 2 }],
              ['Solo se cambian coeficientes. Tocar un subíndice cambiaría la sustancia.', {}],
            ], 'Cuenta cada átomo a los dos lados, ajusta un coeficiente a la vez y vuelve a contar.'),
            simHaz('reacciones-balanza-al', 'El aluminio se une al oxígeno: Al + O₂ → Al₂O₃. Mueve los **coeficientes** hasta balancearla con los números más pequeños.',
              { hasta: c => c.ok && c.min, sol: { a: 4, b: 3, c: 2 } }, 'Seis oxígenos a cada lado piden 3 O₂ y 2 Al₂O₃; eso deja cuatro aluminios: 4 Al.')],
        ],
        'Más difícil: abierto o cerrado': [
          ['Paso a paso: las clases de reacción',
            xpMira('dibujo', 'Las reacciones se clasifican. Aquí están las tres **clases** más preguntadas y las dos palabras sobre el **calor**.', { dib: clases, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Las reacciones se agrupan en familias según lo que entra y lo que sale.', {}],
              ['Síntesis: varias sustancias se juntan en una sola. Hierro y azufre dan sulfuro de hierro.', { a: 1 }],
              ['Descomposición: una sola se separa en varias. La electricidad separa el agua en dos gases.', { b: 1 }],
              ['Combustión: algo se une con oxígeno muy rápido y suelta calor y luz, como una fogata.', { c: 1 }],
              ['Exotérmica es la reacción que suelta calor: el recipiente se calienta solo.', { d: 1 }],
              ['Endotérmica es la que absorbe calor: toma energía de afuera para ocurrir.', { e: 1 }],
              ['Toda combustión es exotérmica. Hornear un pan, en cambio, pide calor todo el tiempo.', {}],
            ], 'Síntesis: varias dan una. Descomposición: una da varias. Combustión: con oxígeno. Exo suelta calor; endo lo absorbe.'),
            xpHaz('hoja', 'Pon al margen la clase de cada reacción.', { modo: 'margen', rotulos: ['síntesis', 'descomposición', 'combustión'], meta: [2, 0, 1], paras: [['El gas propano arde en un asador y da llama azul'], ['El magnesio y el cloro se unen y forman un solo compuesto'], ['Al calentar piedra caliza sale un gas y queda cal']], pista: 'Cuenta cuántas sustancias entran y cuántas salen, y mira si algo arde con oxígeno.' }, 'Arder con oxígeno es combustión; dos que dan una, síntesis; una que da dos, descomposición.')],
          ['Paso a paso: cuatro sustancias, el oxígeno al final',
            simMira('reacciones-balanza-propano', 'Cuando algo se quema hay **cuatro sustancias** y el oxígeno sale repartido. El orden que ayuda: carbono, hidrógeno y, al final, oxígeno.', {}, [
              ['El propano de la pipeta arde: C₃H₈ más O₂ da CO₂ y agua. Hay tres clases de átomos.', {}],
              ['Truco: deja de último el oxígeno, porque aparece en dos productos a la vez.', {}],
              ['Carbono: hay tres antes. Se ponen tres CO₂ para tener tres después.', { c: 3 }],
              ['Hidrógeno: hay ocho antes. Cuatro moléculas de agua traen ocho.', { d: 4 }],
              ['Ahora el oxígeno: seis en los CO₂ y cuatro en las aguas. Son diez.', {}, '$3 \\times 2 + 4 = 10$'],
              ['Diez oxígenos antes son cinco moléculas de O₂. Todo queda igual a los dos lados.', { b: 5 }],
            ], 'En una combustión: primero el carbono, luego el hidrógeno y de último el oxígeno, que está en dos productos.'),
            simHaz('reacciones-balanza-eteno', 'El eteno, el gas que madura las frutas, arde: C₂H₄ + O₂ → CO₂ + H₂O. Mueve los **coeficientes** hasta balancearla.',
              { mueve: ['b', 'c', 'd'], hasta: c => c.ok && c.min, sol: { b: 3, c: 2, d: 2 } }, 'Dos carbonos: 2 CO₂. Cuatro hidrógenos: 2 H₂O. Oxígenos: $4 + 2 = 6$, o sea 3 O₂.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre las reacciones. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: para cuadrar los átomos, cambiar el número pequeño de la fórmula.', { a1: 1 }],
              ['No se puede: H₂O con otro oxígeno es H₂O₂, agua oxigenada, otra sustancia.', { b1: 1 }],
              ['Segunda: creer que al quemar un papel su masa se destruye, porque queda poca ceniza.', { a2: 1 }],
              ['La masa no se pierde: se fue al aire como gases. Encerrados, la balanza no cambia.', { b2: 1 }],
              ['Tercera: creer que toda burbuja o todo cambio de color es una reacción.', { a3: 1 }],
              ['El agua que hierve burbujea y sigue siendo agua. La prueba es una sustancia nueva.', { b3: 1 }],
            ], 'Se cambian coeficientes, nunca subíndices; la masa no se destruye, se va como gas; una señal no es prueba.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Para balancear se ajusta el número que va delante de cada fórmula'], ['Si a CO se le cambia el subíndice y queda CO₂, sigue siendo la misma sustancia'], ['Al quemar una hoja en un frasco sellado, el frasco pesa lo mismo al final'], ['Si un líquido burbujea, con seguridad hubo una reacción']], pista: 'Revisa qué número se puede tocar y si en cada caso algo entra o sale del recipiente.' }, 'Los coeficientes se ajustan y, con todo encerrado, la masa se conserva. CO y CO₂ son sustancias distintas.')],
        ],
      },
      practica: {
        'Paso a paso: las señales de una reacción': ['reacciones-misma-o-nueva'],
        'Paso a paso: coeficiente y subíndice': ['reacciones-cuenta-atomos'],
        'Paso a paso: balancear contando átomos': ['reacciones-balanza-atomos'],
        'Más difícil: abierto o cerrado': ['reacciones-humo-pesa'],
        'Paso a paso: cuatro sustancias, el oxígeno al final': ['reacciones-quemador-propano', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Sustancias nuevas con los mismos átomos: se cuentan con coeficiente y subíndice, se balancea y la masa se conserva.',
    });
  }

  // ================================================================================================ 2 · estequiometría
  {
    // Las masas de la tabla periódica y la suma de una fórmula.
    const masaMolar = (v, K) => {
      let h = '', hu = '', sa = '';
      [['H', 1], ['C', 12], ['N', 14], ['O', 16]].forEach(([e, m], i) => { h += K.f(v.a, K.r(24 + i * 78, 8, 58, 44, 'fc', 8) + K.t(53 + i * 78, 28, e, 'b') + K.t(53 + i * 78, 45, m, 's tg')); });
      for (let i = 0; i < 12; i++) { hu += K.c(36 + (i % 6) * 12, 70 + Math.floor(i / 6) * 12, 4, 'fc'); sa += K.c(196 + (i % 6) * 17, 68 + Math.floor(i / 6) * 17, 7.5, 'fo'); }
      h += K.f(v.b, hu + K.t(66, 108, 'doce huevos', 's tm') + sa + K.t(238, 108, 'doce sandías', 's tm'));
      h += K.f(v.c, K.c(26, 148, 6, 'fc') + K.c(40, 154, 6, 'fc') + K.c(54, 148, 6, 'fc') + bola(K, 40, 136, 'N', 11) + K.t(190, 140, 'NH₃: 14 + 3 × 1 = 17', ''));
      h += K.f(v.d, K.t(190, 160, 'un mol de amoníaco: 17 g', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'CaCO₃: 40 + 12 + 3 × 16 = 100', '') + K.t(170, 208, 'un mol de caliza: 100 g', 's tg'));
    };
    // Una molécula de O₂ sobre una balanza.
    const pesaO2 = (v, K) => bola(K, 152, 44, 'O', 18) + bola(K, 188, 44, 'O', 18) + K.t(152, 82, '16', 's tm') + K.t(188, 82, '16', 's tm') + K.r(90, 90, 160, 8, 'fz', 3) + K.r(120, 100, 100, 30, 'fc', 6) + K.t(170, 121, `${R(v.g)} g`, 'b tg');
    // De gramos a moles (repartir en paquetes) y de moles a gramos (juntar paquetes).
    const gramosMoles = (v, K) => {
      let h = K.f(v.a, K.r(14, 14, 96, 60, 'fa', 10) + K.t(62, 40, 'agua', 's') + K.t(62, 62, '90 g', 'b'));
      h += K.f(v.b, K.t(62, 92, 'cada mol: 18 g', 's tg'));
      let p = '', q = '';
      for (let i = 0; i < 5; i++) p += K.r(126 + i * 42, 24, 36, 36, 'fg', 6) + K.t(144 + i * 42, 47, '18', 's');
      for (let i = 0; i < 3; i++) q += K.r(20 + i * 42, 118, 36, 36, 'fo', 6) + K.t(38 + i * 42, 141, '40', 's');
      h += K.f(v.c, p) + K.f(v.d, K.t(228, 92, '90 ÷ 18 = 5 moles', ''));
      h += K.f(v.e, q + K.t(80, 174, 'NaOH: 3 moles', 's tm'));
      return h + K.f(v.g, K.t(238, 142, '3 × 40 = 120 g', 'b to'));
    };
    const paquetes = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, 'meta: 132 g', 's tm');
      for (let i = 0; i < n; i++) h += K.r(37 + i * 46, 32, 40, 40, 'fg', 6) + K.t(57 + i * 46, 57, '44 g', 's');
      return h + K.t(170, 104, `${n} × 44 = ${n * 44} g`, 'b');
    };
    // Una fábrica de bicicletas: dos ruedas y un marco por bicicleta.
    const bicis = (v, K) => {
      const k = R(v.k);
      let h = K.f(v.a, K.t(170, 20, 'receta: 2 ruedas + 1 marco → 1 bici', 's tm')), b = '';
      for (let i = 0; i < 10; i++) b += K.c(35 + i * 30, 46, 9, i < 2 * k ? 'fn d' : 'fz');
      for (let i = 0; i < 7; i++) b += K.p([[26 + i * 30, 86], [44 + i * 30, 86], [35 + i * 30, 68]], i < k ? 'fn d' : 'fa');
      h += K.f(v.b, b);
      for (let i = 0; i < k; i++) { const x = 50 + i * 60; h += K.c(x - 13, 122, 9, 'fz') + K.c(x + 13, 122, 9, 'fz') + K.p([[x - 13, 122], [x + 13, 122], [x, 104]], 'fa'); }
      h += K.f(v.d, K.r(14, 142, 312, 24, 'ff', 8) + K.t(170, 159, 'ruedas: se acabaron · reactivo límite', 's'));
      return h + K.f(v.e, K.r(14, 172, 312, 24, 'fo', 8) + K.t(170, 189, 'marcos: sobran 2 · están en exceso', 's'));
    };
    // Gramos → moles → receta → gramos, con el magnesio.
    const cadena = (v, K) => {
      const caja = (x, f, a, b, t) => K.r(x, 38, 66, 52, 'fc d', 8) + K.f(f, K.r(x, 38, 66, 52, t, 8) + K.t(x + 33, 60, a, '') + K.t(x + 33, 79, b, 's'));
      let h = K.t(170, 22, '2 Mg + O₂ → 2 MgO', 'b');
      h += caja(8, v.a, '48 g', 'de Mg', 'fg') + caja(94, v.b, '2 mol', 'de Mg', 'fa') + caja(180, v.c, '2 mol', 'de MgO', 'fa') + caja(266, v.d, '80 g', 'de MgO', 'fo');
      h += K.f(v.b, K.ar(76, 64, 92, 64, 'lg') + K.t(84, 110, '÷ 24', 's tg')) + K.f(v.c, K.ar(162, 64, 178, 64, 'la') + K.t(170, 110, 'receta 2 : 2', 's ta')) + K.f(v.d, K.ar(248, 64, 264, 64, 'lo') + K.t(256, 110, '× 40', 's to'));
      h += K.t(170, 134, 'Mg: 24 · O: 16 · MgO: 40', 's tm');
      return h + K.f(v.e, K.r(30, 146, 280, 28, 'fo', 8) + K.t(170, 165, '48 g de Mg + 32 g de O₂ = 80 g', 's'));
    };
    // Lo esperado y lo obtenido.
    const rinde = (v, K) => {
      let h = K.f(v.a, K.t(30, 28, 'esperado: 50 g', 's tm', 'start') + K.r(30, 36, 250, 24, 'fc', 6));
      h += K.f(v.b, K.t(30, 86, 'obtenido: 40 g', 's to', 'start') + K.r(30, 94, 200 * Math.min(1, v.b), 24, 'fo', 6));
      h += K.f(v.c, K.t(170, 146, '40 ÷ 50 = 0.8', 'b tg')) + K.f(v.d, K.t(170, 172, '0.8 × 100 = 80 %', 'b to'));
      return h + K.f(v.e, K.t(170, 196, 'algo se pega, se riega o no reacciona', 's tm'));
    };
    const obtenido = (v, K) => {
      const o = R(v.o);
      return K.t(30, 24, 'esperado: 20 g', 's tm', 'start') + K.r(30, 32, 260, 22, 'fc', 6) + K.t(30, 78, `obtenido: ${o} g`, 's to', 'start') + K.r(30, 86, 13 * o, 22, 'fo', 6) + K.t(170, 132, `rendimiento: ${o * 5} %`, 'b');
    };
    // Tres ideas equivocadas, como situaciones.
    const errores = creePasa([
      [(K, x, y) => K.r(x - 44, y - 12, 32, 26, 'fz', 4) + K.t(x, y + 6, '=', 'b') + K.r(x + 12, y - 12, 32, 26, 'fz', 4), 'todo mol pesa lo mismo',
        (K, x, y) => K.r(x - 48, y - 6, 36, 20, 'fz', 4) + K.t(x - 30, y + 8, '12 g', 's') + K.r(x + 4, y - 14, 46, 28, 'fg', 4) + K.t(x + 27, y + 5, '56 g', 's'), 'pesan 12 g y 56 g'],
      [(K, x, y) => K.t(x, y + 6, '2 g + 1 g', 'b'), 'los coeficientes: gramos', (K, x, y) => K.t(x, y + 6, '2 mol + 1 mol', 'b'), 'son moles, no gramos'],
      [(K, x, y) => [0, 1, 2, 3, 4, 5].map(i => K.c(x - 35 + i * 14, y - 6, 5, 'fa')).join('') + [0, 1, 2, 3].map(i => K.c(x - 21 + i * 14, y + 9, 5, 'fg')).join(''), 'limita: menos moles',
        (K, x, y) => K.t(x, y + 6, '6 ÷ 3 = 2 · 4 ÷ 1 = 4', ''), 'limita: menos recetas'],
    ]);

    xpDetalla('icf-cn-reacciones-2', {
      luego: {
        'Desde cero: contar por paquetes': [
          ['Paso a paso: la masa molar, sumando átomos',
            xpMira('dibujo', 'Un mol de cada sustancia pesa distinto. Ese peso se llama **masa molar** y se calcula sumando los átomos de la fórmula.', { dib: masaMolar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Una docena de huevos y una de sandías tienen doce cosas, pero no pesan igual.', { b: 1 }],
              ['Con los moles pasa lo mismo: igual número de partículas, distinta masa.', {}],
              ['La tabla periódica trae la masa de cada átomo: hidrógeno 1, carbono 12, nitrógeno 14, oxígeno 16.', { a: 1 }],
              ['Ese número, puesto en gramos, es lo que pesa un mol de esos átomos.', {}],
              ['Para una molécula se suman sus átomos. Amoníaco, NH₃: catorce más tres por uno.', { c: 1 }, '$14 + 3 \\times 1 = 17$'],
              ['Un mol de amoníaco pesa 17 gramos. Eso se llama su masa molar.', { d: 1 }],
              ['La piedra caliza, CaCO₃, con calcio de 40: su masa molar es 100 gramos.', { e: 1 }, '$40 + 12 + 3 \\times 16 = 100$'],
            ], 'Masa molar: suma las masas de los átomos de la fórmula; cada subíndice multiplica la de su átomo.'),
            xpHaz('dibujo', 'El gas oxígeno es **O₂** y cada átomo de O vale 16. Pon en la balanza los **gramos** que pesa un mol de O₂.', { dib: pesaO2, v: { g: 10 }, metas: { g: 32 }, alto: 200,
              manijas: [{ k: 'g', min: 0, max: 60, paso: 2, et: 'masa de un mol de O₂ (g)' }], pista: 'Mira cuántos átomos trae la molécula y cuánto vale cada uno.' }, '$2 \\times 16 = 32$ g: el subíndice 2 dice que la molécula lleva dos átomos de oxígeno.')],
          ['Paso a paso: de gramos a moles y de vuelta',
            xpMira('dibujo', 'Las balanzas dan **gramos**, pero las recetas de la química van en **moles**. Hay que saber pasar de unos a otros.', { dib: gramosMoles, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 188 }, [
              ['Pasar de gramos a moles es preguntar cuántos paquetes caben.', { a: 1 }],
              ['Hay 90 gramos de agua, y cada mol de agua pesa 18 gramos.', { b: 1 }],
              ['Se reparten los 90 gramos en paquetes de 18: caben cinco.', { c: 1 }],
              ['Gramos entre masa molar: 90 entre 18 son 5 moles.', { d: 1 }, '$90 \\div 18 = 5$'],
              ['Al revés se multiplica. Tres moles de soda cáustica, NaOH, de 40 gramos cada uno.', { e: 1 }],
              ['Moles por masa molar: 3 por 40 son 120 gramos.', { g: 1 }, '$3 \\times 40 = 120$'],
            ], 'De gramos a moles se divide entre la masa molar; de moles a gramos se multiplica por ella.'),
            xpHaz('dibujo', 'Hay **132 g** de dióxido de carbono, y cada mol de CO₂ pesa **44 g**. Pon cuántos **moles** son.', { dib: paquetes, v: { n: 1 }, metas: { n: 3 }, alto: 190,
              manijas: [{ k: 'n', min: 0, max: 6, paso: 1, et: 'moles de CO₂' }], pista: 'Ve agregando paquetes de un mol hasta juntar la masa que hay.' }, '$132 \\div 44 = 3$ moles: caben tres paquetes de 44 g.')],
        ],
        'La receta': [['Paso a paso: balancear antes de usar la receta',
          simMira('reacciones-balanza-nh3', 'Los coeficientes son la receta, pero solo valen si la ecuación está **balanceada**. Mira un caso donde un lado trae 3 y el otro 2.', {}, [
            ['Una receta solo sirve con la ecuación balanceada. Primero se balancea; después se calcula.', {}],
            ['El amoníaco se separa en nitrógeno e hidrógeno. Hay tres hidrógenos antes y dos después.', {}],
            ['Tres y dos caben ambos en seis: se ponen dos NH₃, que traen seis hidrógenos.', { a: 2 }],
            ['Y tres H₂, que también traen seis. El hidrógeno ya cuadra.', { c: 3 }],
            ['Nitrógeno: dos antes y dos después. No hay que tocar nada más.', {}],
            ['La receta quedó lista: dos de amoníaco dan una de nitrógeno y tres de hidrógeno.', {}],
          ], 'Si un átomo aparece de a 3 y de a 2, llévalos ambos a 6. Con la ecuación balanceada ya hay receta.'),
          simHaz('reacciones-balanza-alumina', 'El aluminio de las latas se saca separando su óxido con electricidad: Al₂O₃ → Al + O₂. Mueve los **coeficientes** hasta balancearla.',
            { hasta: c => c.ok && c.min, sol: { a: 2, b: 4, c: 3 } }, 'Seis oxígenos a cada lado: 2 Al₂O₃ y 3 O₂. Dos Al₂O₃ traen cuatro aluminios: 4 Al.')]],
        'El que limita': [['Paso a paso: el reactivo límite y el exceso',
          xpMira('dibujo', 'El reactivo que se acaba primero se llama **reactivo límite**; el que sobra está en **exceso**. Míralo en una fábrica de bicicletas.', { dib: bicis, v: { a: 0, b: 0, k: 0, d: 0, e: 0 }, alto: 204 }, [
            ['Una fábrica arma bicicletas: cada una lleva dos ruedas y un marco.', { a: 1 }],
            ['En la bodega hay diez ruedas y siete marcos. ¿Cuántas bicicletas salen?', { b: 1 }],
            ['Se arman una por una. Cada bicicleta gasta dos ruedas y un marco.', { k: 2 }],
            ['Con la quinta se acaban las ruedas. Ya no se puede armar otra.', { k: 5 }],
            ['Lo que se acaba primero es el reactivo límite: decide cuánto producto sale.', { d: 1 }],
            ['Lo que queda sin usar está en exceso: aquí sobran dos marcos.', { e: 1 }],
            ['Ojo: había más ruedas que marcos y, aun así, las ruedas limitaron.', {}],
          ], 'Reactivo límite: el que se acaba primero y fija el producto. El otro queda en exceso.'),
          simHaz('reacciones-limite-co', 'Receta: 2CO + O₂ → 2CO₂. Hay **4** moléculas de O₂. Mueve el **CO** hasta que no sobre nada de ninguno.',
            { v: { nA: 2, nB: 4 }, mueve: ['nA'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nA: 8 },
              predice: { q: 'Hay 4 de O₂. Para que no sobre nada, de CO hacen falta…', ops: ['2', '4', '8'], bien: 2, porque: 'Cada O₂ gasta dos CO: para 4 de O₂ van 8 de CO.' } },
            'Para gastar 4 de O₂ hacen falta 8 de CO: salen 4 recetas y 8 moléculas de CO₂.')]],
        'Más difícil: de gramos a gramos': [
          ['Paso a paso: gramos, moles, receta y gramos',
            xpMira('dibujo', 'De gramos de un reactivo a gramos de producto hay **tres pasos**. Míralos despacio con el magnesio, que arde con luz blanca.', { dib: cadena, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
              ['El magnesio arde y forma óxido de magnesio. Hay 48 gramos de magnesio.', { a: 1 }],
              ['Paso uno, a moles: cada mol de magnesio pesa 24 gramos. Son 2 moles.', { b: 1 }, '$48 \\div 24 = 2$'],
              ['Paso dos, la receta: dos de magnesio dan dos de óxido. Salen 2 moles.', { c: 1 }],
              ['Paso tres, a gramos: cada mol de óxido pesa 40. Son 80 gramos.', { d: 1 }, '$2 \\times 40 = 80$'],
              ['Compruébalo con la masa: 48 de magnesio más 32 de oxígeno dan 80.', { e: 1 }, '$48 + 32 = 80$'],
              ['Nunca se pasa directo de gramos a gramos: en la mitad siempre van los moles.', {}],
            ], 'Tres pasos: gramos a moles (dividir), receta en moles, y moles a gramos (multiplicar).'),
            xpHaz('casillas', 'La piedra caliza se descompone: CaCO₃ → CaO + CO₂. Hay **200 g** de CaCO₃ (100 g por mol); el CO₂ pesa 44 g por mol.', { filas: [{ tex: 'moles de $CaCO_3$', r: '2' }, { tex: 'gramos de $CO_2$ que salen', r: '88 g' }, { tex: 'gramos de $CaO$ que quedan', r: '112 g' }], fichas: ['2', '88 g', '112 g', '200 g', '44 g', '4.5'], pista: 'Divide los gramos entre la masa molar; la receta es uno a uno; al final multiplica y resta.' }, '$200 \\div 100 = 2$ moles; $2 \\times 44 = 88$ g de CO₂ y quedan $200 - 88 = 112$ g de CaO.')],
          ['Paso a paso: el rendimiento',
            xpMira('dibujo', 'El **rendimiento** dice qué parte de lo que se esperaba se obtuvo de verdad. Se da en porcentaje.', { dib: rinde, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
              ['La cuenta con la receta dice cuánto producto debería salir: lo esperado.', { a: 1 }],
              ['En el laboratorio casi siempre sale menos: eso es lo obtenido.', { b: 1 }],
              ['El rendimiento compara los dos: lo obtenido entre lo esperado.', { c: 1 }, '$40 \\div 50 = 0.8$'],
              ['Por cien, queda en porcentaje: el rendimiento fue del 80 %.', { d: 1 }, '$0.8 \\times 100 = 80$'],
              ['Sale menos porque algo se queda pegado, se riega o no alcanza a reaccionar.', { e: 1 }],
              ['Nunca pasa de 100 %: no puede salir más de lo que permite la receta.', {}],
            ], 'Rendimiento: lo obtenido entre lo esperado, por cien. Nunca supera el 100 %.'),
            xpHaz('dibujo', 'La receta prometía **20 g** de jabón. Pon cuántos gramos se **obtuvieron** si el rendimiento fue del **90 %**.', { dib: obtenido, v: { o: 8 }, metas: { o: 18 }, alto: 200,
              manijas: [{ k: 'o', min: 0, max: 20, paso: 1, et: 'gramos obtenidos' }], lee: v => `$${R(v.o)} \\div 20 = ${XPK.sig(R(v.o) / 20)}$`, pista: 'Busca primero cuánto es el 10 % de lo esperado.' }, '$18 \\div 20 = 0.9$, o sea 90 %: de cada 10 g esperados salieron 9.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre los moles. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un mol de cualquier sustancia pesa lo mismo.', { a1: 1 }],
              ['Un mol tiene igual número de partículas, pero el de hierro pesa más que el de carbono.', { b1: 1 }],
              ['Segunda: leer los coeficientes como gramos. Dos gramos con un gramo, y listo.', { a2: 1 }],
              ['Los coeficientes cuentan moles. Para usar gramos, primero se pasa a moles.', { b2: 1 }],
              ['Tercera: creer que limita el reactivo que tiene menos cantidad.', { a3: 1 }],
              ['Limita el que da menos recetas: seis entre tres son dos; cuatro entre uno, cuatro.', { b3: 1 }],
            ], 'Un mol no pesa igual en todo; los coeficientes son moles; limita el que da menos recetas.'),
            simHaz('reacciones-limite-al', 'Receta: 2Al + 3Cl₂ → 2AlCl₃. Hay 6 de cada uno. Sube el **cloro** hasta que no sobre **nada**.',
              { v: { nA: 6, nB: 6 }, mueve: ['nB'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nB: 9 },
                predice: { q: 'Receta: 2Al + 3Cl₂. Hay 6 de cada uno. ¿Cuál se acaba primero?', ops: ['el Al', 'el Cl₂', 'ninguno'], bien: 1, porque: 'Cada receta gasta 3 de Cl₂ y solo 2 de Al: el cloro se va más rápido.' } },
              'Con 6 de Al salen 3 recetas, y 3 recetas gastan $3 \\times 3 = 9$ de Cl₂.')],
        ],
      },
      practica: {
        'Paso a paso: la masa molar, sumando átomos': ['reacciones-masa-molar'],
        'Paso a paso: de gramos a moles y de vuelta': ['reacciones-gramos-moles'],
        'Paso a paso: balancear antes de usar la receta': ['reacciones-receta-oxido'],
        'Paso a paso: el reactivo límite y el exceso': ['reacciones-limite-tanques'],
        'Paso a paso: gramos, moles, receta y gramos': ['reacciones-electrolisis-gramos'],
        'Paso a paso: el rendimiento': ['completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Masa molar, de gramos a moles, la receta balanceada, el reactivo límite y el rendimiento: siempre pasando por moles.',
    });
  }

  // ============================================================================================ 3 · ácidos, bases y pH
  {
    // Los dos iones, el vaso de un ácido y el de una base.
    const iones = (v, K) => {
      const vaso = (x, s, t) => { let q = vasito(K, x, 78, 100, 72, 'fc'); [[22, 114], [56, 108], [80, 126], [38, 136], [68, 138]].forEach(([a, b]) => { q += ion(K, x + a, b, s, t, 11); }); return q; };
      let h = K.f(v.a, ion(K, 60, 30, 'H⁺', 'fF') + K.t(60, 62, 'ion hidrógeno', 's'));
      h += K.f(v.b, ion(K, 170, 30, 'OH⁻', 'fA') + K.t(170, 62, 'ion hidróxido', 's'));
      h += K.f(v.c, K.c(280, 30, 17, 'fo') + K.t(280, 34, 'H₂O', 's') + K.t(280, 62, 'agua', 's'));
      h += K.f(v.d, vaso(30, 'H⁺', 'fF') + K.t(80, 168, 'ácido: suelta H⁺', 's tf'));
      h += K.f(v.e, vaso(210, 'OH⁻', 'fA') + K.t(260, 168, 'base: suelta OH⁻', 's ta'));
      return h + K.f(v.g, K.t(170, 196, 'H⁺ + OH⁻ → H₂O', 'b'));
    };
    // Ácidos y bases de la casa, suaves y fuertes.
    const casa = (v, K) => {
      let h = K.t(87, 18, 'ácidos', 'tf') + K.t(253, 18, 'bases', 'ta') + K.l(170, 8, 170, 130, 'ls');
      h += K.f(v.a, VV.chip(48, 42, 'limón') + VV.chip(122, 42, 'vinagre') + VV.chip(87, 74, 'jugo de naranja'));
      h += K.f(v.b, VV.chip(87, 112, 'ácido de batería', 'ff'));
      h += K.f(v.c, VV.chip(204, 42, 'jabón') + VV.chip(282, 42, 'bicarbonato') + VV.chip(253, 74, 'leche de magnesia'));
      h += K.f(v.d, VV.chip(253, 112, 'destapacañerías', 'fa'));
      h += K.f(v.e, VV.chip(170, 152, 'agua pura: neutra', 'fo'));
      return h + K.f(v.g, K.t(170, 186, 'los fuertes queman: ni tocar ni probar', 's tm'));
    };
    // Contar los pasos entre dos pH: un diez por cada paso.
    const salto = (K, a, b, y, cls, tcls) => { const x1 = 29.5 + a * 20, x2 = 29.5 + b * 20; return `<path class="xl ${cls}" d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - 22} ${x2} ${y}"/>` + K.t((x1 + x2) / 2, y - 20, '×10', `s ${tcls}`); };
    const dieces = (v, K) => {
      const k = R(v.k), m = R(v.m);
      let h = K.f(v.a, tira(K, 50));
      for (let i = 0; i < k; i++) h += salto(K, 5 - i, 4 - i, 46, 'lf', 'tf');
      for (let i = 0; i < m; i++) h += salto(K, 9 + i, 10 + i, 46, 'la', 'ta');
      h += K.f(k, K.t(100, 92, `${k} ${k === 1 ? 'paso' : 'pasos'} hacia abajo`, 's tf'));
      h += K.f(v.c, K.r(20, 104, 300, 30, 'ff', 8) + K.t(170, 124, '10 × 10 × 10 = 1 000 veces más H⁺', 's'));
      h += K.f(m, K.t(250, 92, `${m} ${m === 1 ? 'paso' : 'pasos'} hacia arriba`, 's ta'));
      return h + K.f(v.e, K.r(20, 142, 300, 30, 'fa', 8) + K.t(170, 162, '10 × 10 = 100 veces menos H⁺', 's'));
    };
    // Un ácido y una base: el H⁺ y el OH⁻ hacen agua; los otros dos iones, una sal.
    const sal = (v, K) => {
      let h = K.f(v.a, K.t(75, 16, 'ácido: HCl', 's tf') + ion(K, 50, 40, 'Cl⁻', 'fo') + ion(K, 100, 40, 'H⁺', 'fF'));
      h += K.f(v.b, K.t(265, 16, 'base: NaOH', 's ta') + ion(K, 240, 40, 'OH⁻', 'fA') + ion(K, 290, 40, 'Na⁺', 'fg'));
      h += K.f(v.c, K.ar(108, 54, 153, 98, 'lm') + K.ar(232, 54, 187, 98, 'lm') + K.c(170, 112, 19, 'fa') + K.t(170, 116, 'H₂O', 's') + K.t(170, 146, 'agua', 's'));
      h += K.f(v.d, K.ar(46, 58, 138, 170, 'lm') + K.ar(294, 58, 202, 170, 'lm') + ion(K, 156, 180, 'Cl⁻', 'fo', 14) + ion(K, 184, 180, 'Na⁺', 'fg', 14) + K.t(170, 212, 'sal: NaCl, la de cocina', 's'));
      return h + K.f(v.e, K.t(170, 234, 'ácido + base → sal + agua', ''));
    };
    // Corregir un pH: una base lo sube, un ácido lo baja y el agua sola lo acerca a 7.
    const corrige = (v, K) => {
      const x1 = 29.5 + v.p1 * 20, x2 = 29.5 + v.p2 * 20;
      let h = K.f(v.a, tira(K, 78) + K.p([[x1 - 7, 62], [x1 + 7, 62], [x1, 75]], 'fF') + K.t(x1, 54, 'lago', 's tf'));
      h += K.f(v.b, K.t(170, 20, 'lago ácido: se le agrega cal, una base', 's') + K.ar(126, 34, 160, 34, 'lf'));
      h += K.f(v.c, K.p([[x2 - 7, 112], [x2 + 7, 112], [x2, 99]], 'fA') + K.t(x2, 126, 'piscina', 's ta'));
      h += K.f(v.d, K.ar(206, 138, 172, 138, 'la') + K.t(170, 156, 'piscina básica: se le agrega un ácido', 's'));
      return h + K.f(v.e, K.r(20, 168, 300, 30, 'fo', 8) + K.t(170, 188, 'solo agua: se acerca a 7, no lo cruza', 's'));
    };
    // Tres ideas equivocadas, como situaciones. La tira pequeña lleva una marca en un pH y, si hace falta, una flecha a otro.
    const mini = (p, q) => (K, cx, cy) => {
      const x = k => cx - 66 + k * 9;
      let h = '';
      for (let k = 0; k <= 14; k++) h += K.r(x(k), cy - 8, 8, 10, k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo', 2);
      h += K.p([[x(p), cy - 18], [x(p) + 8, cy - 18], [x(p) + 4, cy - 10]], 'fk');
      return h + (q == null ? '' : K.ar(x(p) + 4, cy + 9, x(q) + 4, cy + 9, 'la'));
    };
    const errores = creePasa([
      [mini(12), 'pH 12: «muy ácido»', mini(2), 'ácido es pH bajo: 2'],
      [(K, x, y) => K.t(x, y + 6, 'pH 6 → pH 3: × 2', 'b'), 'apenas el doble de ácido', (K, x, y) => K.t(x, y + 6, '10 × 10 × 10', 'b'), 'mil veces más ácido'],
      [mini(3, 10), 'con agua pasa a ser base', mini(3, 6), 'se acerca a 7 y ahí queda'],
    ]);

    // Esta lección ya lleva dos simulaciones puestas con xpSuma (js/explora-sim-icf-cn.js), que cuenta en XP_SUMA cuántos pasos
    // `simula` tiene. Las cuatro de aquí se anotan en la misma cuenta.
    XP_SUMA['icf-cn-reacciones-3'] = (XP_SUMA['icf-cn-reacciones-3'] || 0) + 4;

    xpDetalla('icf-cn-reacciones-3', {
      luego: {
        'Desde cero: ácido, básico y neutro': [
          ['Paso a paso: los iones H⁺ y OH⁻',
            xpMira('dibujo', 'Detrás de lo agrio y lo resbaloso hay dos **iones**: el H⁺ y el OH⁻. Con ellos se explica todo lo que sigue.', { dib: iones, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 206 }, [
              ['En Átomo y Enlaces viste que un ion es un átomo, o un grupo, con carga eléctrica.', { a: 1 }],
              ['El H⁺ es un hidrógeno que perdió su electrón: quedó con carga positiva.', {}],
              ['El OH⁻ es un oxígeno con un hidrógeno y un electrón de más: carga negativa.', { b: 1 }],
              ['Un ácido es una sustancia que, puesta en agua, suelta iones H⁺.', { d: 1 }],
              ['Una base es la que suelta iones OH⁻, o atrapa los H⁺ que encuentra.', { e: 1 }],
              ['Cuando un H⁺ y un OH⁻ se encuentran, se unen y forman agua.', { c: 1, g: 1 }],
            ], 'Ácido: suelta H⁺ en agua. Base: suelta OH⁻. Un H⁺ con un OH⁻ forman agua.'),
            simHaz('neutraliza', 'En el vaso hay 3 gotas de ácido: 3 H⁺. Agrega **base** hasta que sobren **2 OH⁻**.',
              { v: { ac: 3, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === -2, sol: { ba: 5 } }, 'Tres OH⁻ se unen con los tres H⁺ y forman agua; los otros dos sobran: queda básica.')],
          ['Paso a paso: ácidos y bases de la casa',
            xpMira('dibujo', 'Los ácidos y las bases no son cosa de laboratorio: están en la **cocina** y en el **baño**. Unos son suaves y otros, peligrosos.', { dib: casa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 196 }, [
              ['En la cocina hay ácidos suaves: el limón, el vinagre y el jugo de naranja.', { a: 1 }],
              ['También hay ácidos fuertes, como el de las baterías de carro. Esos queman la piel.', { b: 1 }],
              ['Bases suaves: el jabón, el bicarbonato y la leche de magnesia para la acidez.', { c: 1 }],
              ['Y bases fuertes, como la soda cáustica del destapacañerías. También queman.', { d: 1 }],
              ['El agua pura no es ácida ni básica: es neutra.', { e: 1 }],
              ['Ácido no significa peligroso, ni base significa seguro: depende de qué tan fuerte sea.', { g: 1 }],
            ], 'Ácidos: limón, vinagre. Bases: jabón, bicarbonato. Neutra: agua pura. Los fuertes de ambos lados queman.'),
            xpHaz('hoja', 'Pon al margen qué es cada cosa de la casa.', { modo: 'margen', rotulos: ['ácido', 'base', 'neutra'], meta: [1, 2, 0], paras: [['Leche de magnesia para la acidez del estómago'], ['Agua destilada, sin nada disuelto'], ['Salsa de tomate con vinagre']], pista: 'Piensa si sabe agrio, si se usa para calmar un ácido o si no tiene nada disuelto.' }, 'La leche de magnesia es base, el agua destilada es neutra y el vinagre de la salsa es ácido.')],
          ['Paso a paso: los indicadores',
            simMira('reacciones-indicador', 'Nunca se prueba una sustancia con la lengua. Para saber si es ácida o básica se usa un **indicador**, que avisa con su color.', { s: 3, ind: 0 }, [
              ['Un indicador es una sustancia que cambia de color según sea ácido o base lo que toca.', {}],
              ['El papel tornasol se pone rojo con un ácido, como el jugo de limón.', { s: 0 }],
              ['Y se pone azul con una base, como el agua con jabón.', { s: 5 }],
              ['El jugo de repollo morado es otro indicador: con el limón queda rojo.', { ind: 1, s: 0 }],
              ['Con agua pura sigue morado, su color natural. Así se ve lo neutro.', { s: 3 }],
              ['Con una base, como el agua con jabón, el repollo se vuelve verde.', { s: 5 }],
              ['Y con una base muy fuerte, como el destapacañerías, llega hasta amarillo.', { s: 7 }],
            ], 'Tornasol: rojo con ácido, azul con base. Repollo morado: rojo, morado si es neutro, verde con base.'),
            simHaz('reacciones-indicador', 'Cambia a jugo de **repollo morado** y busca una sustancia que lo ponga **verde**.',
              { v: { s: 1, ind: 0 }, hasta: c => c.rep && c.color === 'verde', sol: { s: 5, ind: 1 } }, 'El repollo morado se pone verde con las bases, como el agua con jabón o el limpiador.')],
        ],
        'Por diez': [['Paso a paso: contar los dieces',
          xpMira('dibujo', 'Cada paso de pH es **por diez**. Para comparar dos sustancias se cuentan los pasos y se multiplica un diez por cada uno.', { dib: dieces, v: { a: 0, k: 0, c: 0, m: 0, e: 0 }, alto: 182 }, [
            ['Para comparar dos pH se cuentan los pasos que hay entre ellos.', { a: 1 }],
            ['De pH 5 a pH 4 hay un paso: diez veces más H⁺.', { k: 1 }],
            ['Hasta pH 2 son tres pasos. Por cada paso, otro diez.', { k: 3 }],
            ['Se multiplican: diez por diez por diez. Mil veces más H⁺, mil veces más ácida.', { c: 1 }, '$10 \\times 10 \\times 10 = 1\\,000$'],
            ['Hacia arriba es al revés: de pH 9 a pH 11 hay dos pasos.', { m: 2 }],
            ['Cien veces más básica, que es lo mismo que cien veces menos H⁺.', { e: 1 }, '$10 \\times 10 = 100$'],
          ], 'Cuenta los pasos y multiplica un 10 por cada uno. Al bajar el pH hay más H⁺; al subir, menos.'),
          simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **100 veces más básica**.',
            { v: { pH: 7 }, hasta: (c, v) => v.pH === 9, sol: { pH: 9 },
              predice: { q: 'Cien veces más básica que el agua pura es pH…', ops: ['5', '9', '107'], bien: 1, porque: 'Cien es 10 · 10: dos pasos hacia el lado básico, de 7 a 9.' } },
            'Dos pasos por encima de 7: pH 9. Hacia arriba, más básica; hacia abajo, más ácida.')]],
        'Neutralizar y diluir': [['Paso a paso: ácido más base da sal y agua',
          xpMira('dibujo', 'Cuando un ácido se encuentra con una base ocurre una **neutralización**. Siempre salen dos cosas: **agua** y una **sal**.', { dib: sal, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 242 }, [
            ['El ácido clorhídrico, HCl, en agua se separa en H⁺ y un ion cloruro, Cl⁻.', { a: 1 }],
            ['La soda cáustica, NaOH, se separa en OH⁻ y un ion sodio, Na⁺.', { b: 1 }],
            ['El H⁺ y el OH⁻ se unen y forman agua: eso es neutralizar.', { c: 1 }],
            ['Los dos iones que quedan, sodio y cloruro, forman una sal: NaCl, la de cocina.', { d: 1 }],
            ['En química, sal es todo compuesto que queda al unir un ácido con una base.', { e: 1 }],
            ['Por eso un antiácido calma la acidez: es una base que gasta el ácido del estómago.', {}],
          ], 'Ácido + base → sal + agua. El H⁺ y el OH⁻ hacen el agua; los otros dos iones, la sal.'),
          simHaz('neutraliza', 'En el vaso hay **8 gotas de base**. Mueve el **ácido** hasta que todo quede convertido en agua y sal.',
            { v: { ac: 3, ba: 8 }, mueve: ['ac'], hasta: c => c.sobra === 0, sol: { ac: 8 } }, 'Ocho H⁺ para ocho OH⁻: se forman ocho aguas y no sobra ninguno. Queda neutra.')]],
        'Más difícil: la curva de una neutralización': [
          ['Paso a paso: subir o bajar el pH',
            xpMira('dibujo', 'Muchas veces hay que **corregir** un pH. Para subirlo, una base; para bajarlo, un ácido; y con agua sola, apenas se acerca a 7.', { dib: corrige, v: { a: 0, b: 0, c: 0, d: 0, e: 0, p1: 5, p2: 9 }, alto: 206 }, [
              ['Muchas cosas necesitan un pH justo: un cultivo, una piscina, el agua de un lago.', { a: 1 }],
              ['La lluvia ácida dejó un lago en pH 5. Para subirlo se le agrega cal, que es una base.', { b: 1, p1: 6.5 }],
              ['El agua de una piscina con pH 9 está básica. Para bajarlo se agrega un ácido.', { c: 1 }],
              ['Con el ácido baja hacia 7. Siempre se usa lo contrario de lo que sobra.', { d: 1, p2: 7 }],
              ['Agregar solo agua diluye: acerca el pH a 7, pero nunca lo pasa al otro lado.', { e: 1 }],
              ['Y siempre de a poco y midiendo, porque cerca de 7 unas gotas lo cambian mucho.', {}],
            ], 'pH muy bajo: agrega una base. pH muy alto: agrega un ácido. El agua sola acerca a 7 sin cruzarlo.'),
            xpHaz('hoja', 'Pon al margen qué conviene agregar en cada caso.', { modo: 'margen', rotulos: ['una base suave', 'un ácido suave', 'nada: ya está bien'], meta: [1, 2, 0], paras: [['Un jabón líquido salió con pH 11 y debe quedar cerca de 7'], ['Un estanque de peces está en pH 7, justo lo que necesitan'], ['Un jugo quedó con pH 2 y se quiere menos agrio']], pista: 'Mira de qué lado del 7 está cada uno y hacia dónde debe moverse.' }, 'El jabón está muy básico: ácido. El jugo, muy ácido: base. El estanque ya está en su punto.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre el pH. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un pH más alto significa más ácido.', { a1: 1 }],
              ['Es al revés: los ácidos están por debajo de 7. Entre más bajo, más ácido.', { b1: 1 }],
              ['Segunda: creer que pH 3 es apenas el doble de ácido que pH 6.', { a2: 1 }],
              ['Son tres pasos, y cada paso es por diez: mil veces más ácido.', { b2: 1 }],
              ['Tercera: creer que, con mucha agua, un ácido termina convertido en base.', { a3: 1 }],
              ['El agua solo lo diluye: el pH se acerca a 7 y ahí se queda.', { b3: 1 }],
            ], 'pH bajo es ácido; cada paso vale por diez; diluir acerca a 7 pero no cambia de lado.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una sustancia de pH 2 es más ácida que una de pH 5'], ['Entre pH 8 y pH 10 hay el doble de H⁺'], ['Un vinagre muy aguado sigue por debajo de pH 7'], ['Todo lo que tiene pH mayor que 7 es seguro para la piel']], pista: 'Recuerda de qué lado están los ácidos, cuánto vale cada paso y qué hace el agua.' }, 'Menor pH, más ácido; y un ácido diluido se acerca a 7 sin pasar. Las bases fuertes también queman.')],
        ],
      },
      practica: {
        'Paso a paso: los indicadores': ['reacciones-repollo-tubos'],
        'Paso a paso: contar los dieces': ['reacciones-dieces-escala'],
        'Neutralizar y diluir': ['reacciones-diluye-limon'],
        'Paso a paso: ácido más base da sal y agua': ['reacciones-antiacido-justo'],
        'Paso a paso: subir o bajar el pH': ['reacciones-acuario-ajusta', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Ácido suelta H⁺ y base OH⁻; el indicador los delata; cada paso de pH es por diez; ácido más base da sal y agua.',
    });
  }
}
;
//#archivo js/explora-det-icf-en-avisos.js
// Lecciones muy detalladas del mundo «icf-en-avisos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés (solo lo del mundo «Primeros Pasos»): la explicación va en español, cada palabra en inglés está a la
// vista cuando se nombra, los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea, quietos) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista, ...(quietos ? { quietos } : {}) }, idea);

  // ====================================================================================================== 1 · Signs and notices
  xpDetalla('icf-en-avisos-1', {
    antes: [
      ['Desde cero: cómo se lee un letrero',
        mira('Empecemos desde cero. Casi todo letrero tiene un **título** grande y, debajo, el **mensaje**. Mira cómo se llaman en inglés.', [['sign', 'notice'], ['title', 'message'], 'CAR PARK', 'Visitors only'], [
          ['«Sign» es letrero o señal y «notice», aviso. Suenan «sáin» y «nóutis».', [0, 1]],
          ['«Title» es el título: la línea grande que va arriba.', [2]],
          ['«Message» es el mensaje: lo que el aviso quiere decirte.', [3]],
          ['«Car park» es parqueadero. Es el título: dice de qué lugar se habla.', [4], { 2: 'título' }],
          ['«Only» quiere decir solamente: aquí solo parquean los visitantes.', [5], { 3: 'mensaje' }],
          ['Primero se lee el título y después el mensaje, sin afán.', [4, 5]],
        ], 'El título dice el lugar o el asunto; el mensaje, lo que hay que hacer o saber.'),
        mira('Los avisos usan **muy pocas palabras**: se saltan las pequeñas, como en un mensaje corto de celular.', ['STAFF ONLY', 'This door is for staff only.', 'OUT OF ORDER', 'The machine does not work.'], [
          ['«Staff», que suena «staf», es el personal: quienes trabajan en ese lugar.', [0]],
          ['«Staff only» quiere decir solo personal. Es la versión corta.', [0]],
          ['La frase completa dice: esta puerta es solo para el personal.', [1]],
          ['«Out of order» quiere decir dañado: no está funcionando.', [2]],
          ['«The machine does not work» lo explica: la máquina no sirve.', [3]],
          ['«Members» son los socios y «kitchen», la cocina.', []],
          ['Un aviso corto se entiende mejor si lo completas en tu cabeza.', [0, 2]],
        ], 'Los avisos cortos se entienden completándolos en la cabeza.'),
        margen('Pon al margen lo que quiere decir cada aviso.', ['está dañado', 'solo para socios', 'solo para quien trabaja ahí'], [1, 2, 0],
          ['MEMBERS ONLY', 'KITCHEN: STAFF ONLY', 'PHONE OUT OF ORDER'], 'Busca primero la palabra que dice quién puede o cómo está la cosa.',
          '«Members» son los socios, «staff» quienes trabajan ahí y «out of order», dañado.')],
      ['Desde cero: los lugares con avisos',
        mira('Cada aviso vive en un **lugar**. Aprende cómo se llaman en inglés los lugares que más salen.', [['library', 'museum', 'park'], ['bus station', 'airport', 'planes'], ['hospital', 'restaurant', 'classroom'], ['gym', 'office', 'theatre', 'swimming pool']], [
          ['«Library» es biblioteca y «museum», museo. Este suena «miusíam».', [0, 1]],
          ['«Park» es parque: un lugar al aire libre.', [2]],
          ['«Bus station» es la terminal de buses.', [3]],
          ['«Airport» es el aeropuerto, de donde salen los «planes», los aviones.', [4, 5]],
          ['«Hospital» es hospital, «restaurant», restaurante, y «classroom», salón de clase.', [6, 7, 8]],
          ['«Gym», que suena «yim», es gimnasio, y «office», oficina.', [9, 10]],
          ['«Theatre», que suena «zíater», es teatro, y «swimming pool», piscina: allí se nada, «swim».', [11, 12]],
        ], 'Muchos lugares se parecen al español, como hospital o restaurant; otros hay que aprenderlos.'),
        margen('Pon al margen en qué lugar pasa cada cosa.', ['airport', 'museum', 'classroom'], [1, 2, 0],
          ['Aquí se miran cuadros antiguos.', 'Aquí la profesora explica la lección.', 'Aquí aterrizan los aviones.'],
          'Piensa dónde pondrías cada escena y busca su nombre en inglés.', 'Cuadros: museum. Lección: classroom. Aviones: airport.')],
    ],
    luego: {
      '¿Dónde está el aviso?': [
        ['Paso a paso: la palabra que delata el lugar',
          mira('Cuando el aviso no dice dónde está, busca la **palabra delatora**: la que solo cabe en un lugar.', ['Do not feed the monkeys.', 'zoo', 'Collect your medicine here.', 'Fasten your life jacket.', 'boat'], [
            ['«Do not feed the monkeys» quiere decir: no les des comida a los micos.', [0]],
            ['La palabra delatora es «monkeys», micos: eso pasa en un «zoo», un zoológico.', [0, 1], { 0: 'zoo' }],
            ['«Collect» es recoger y «medicine», remedios: eso pasa en una droguería.', [2], { 2: 'droguería' }],
            ['«Fasten your life jacket»: abróchate el chaleco salvavidas.', [3]],
            ['Un chaleco salvavidas se usa en un «boat», un bote.', [3, 4], { 3: 'boat' }],
            ['«Jacket» sola es chaqueta: hay que leer las dos palabras juntas.', [3]],
          ], 'Busca la palabra que solo cabe en un lugar: monkeys, zoo; medicine, droguería; life jacket, bote.'),
          mira('Estas palabras de **personas y cosas** también delatan lugares. Aprende cada una antes de usarla.', [['patient', 'doctor'], ['waiter', 'menu'], ['board', 'lesson'], ['shower', 'get in the water'], ['turn off', 'near'], ['clean', 'after'], ['nurse', 'soup', 'lifeguard']], [
            ['«Patient», que suena «péishent», es paciente: la persona que atiende el «doctor».', [0, 1]],
            ['«Waiter» es mesero y «menu», la carta con los platos.', [2, 3]],
            ['«Board» es el tablero y «lesson», la clase o lección.', [4, 5]],
            ['«Shower» es ducharse y «get in the water», meterse al agua.', [6, 7]],
            ['«Turn off» es apagar y «near», cerca de.', [8, 9]],
            ['«Clean» es limpiar y «after», después de.', [10, 11]],
            ['«Nurse» es enfermera, «soup», sopa, y «lifeguard», salvavidas: cuida a quien nada.', [12, 13, 14]],
          ], 'patient paciente, waiter mesero, board tablero, shower ducharse, turn off apagar, clean limpiar.'),
          margen('Pon al margen dónde verías cada aviso.', ['in a restaurant', 'in a swimming pool', 'in a hospital'], [2, 0, 1],
            ['The nurse will call your name.', 'Soup of the day: chicken.', 'Swim only when the lifeguard is here.'],
            'En cada línea hay una persona o una cosa que solo cabe en un sitio.', 'Nurse: hospital. Soup: restaurante. Lifeguard: piscina.')],
        ['Paso a paso: una pregunta, un aviso',
          mira('Te hacen una pregunta y tienes varios avisos. Primero entiende la **pregunta**; luego busca el título que sirva.', [['Where', 'When', 'What'], ['go in', 'ride a bike', 'leave'], ['ZOO', 'SWIMMING POOL', 'THEATRE'], 'When does the show start?'], [
            ['«Where» pregunta dónde, «When» cuándo y «What» qué.', [0, 1, 2]],
            ['«Go in» es entrar y «ride a bike», montar en bicicleta.', [3, 4]],
            ['«Leave» es irse o salir: así se dice que un bus sale.', [5]],
            ['Lee la pregunta de abajo: «show» es función. Preguntan cuándo empieza.', [9]],
            ['En un «zoo» o en una «swimming pool» no suele haber funciones: fuera.', [6, 7], undefined, [6, 7]],
            ['Una función se ve en el «theatre»: en ese aviso buscarías la respuesta.', [8], { 2: 'aquí se busca' }],
          ], 'Entiende qué preguntan (where, when, what), halla su palabra clave y escoge el título que sirva.'),
          margen('Solo ves los títulos. Pon cada pregunta junto al aviso donde la buscarías.', ['Can I swim at night?', 'Where are the monkeys?', 'When does the plane leave?'], [1, 2, 0],
            ['ZOO', 'AIRPORT', 'SWIMMING POOL'], 'En cada pregunta hay una palabra que solo cabe en uno de los tres títulos.',
            '«Monkeys»: zoo. «Plane»: airport. «Swim»: swimming pool.')],
      ],
      '¿Ordena o informa?': [
        ['Paso a paso: rule o information',
          mira('Un aviso puede traer una **rule**, una regla que debes cumplir, o solo **information**, un dato.', [['rule', 'information'], 'Wear your helmet.', 'The office is on the second floor.', 'Lifts are closed today.'], [
            ['«Rule», que suena «rul», es regla: algo que te piden cumplir.', [0]],
            ['«Information» es información: un dato que solo te cuentan.', [1]],
            ['«Wear your helmet» empieza con un verbo: ponte el casco. Es regla.', [2], { 1: 'rule' }],
            ['«The office is on the second floor» dice que la oficina está en el segundo piso.', [3], { 2: 'information' }],
            ['«Lifts are closed today»: hoy los ascensores están cerrados. Solo informa.', [4], { 3: 'information' }],
          ], 'Rule: te pide hacer o no hacer algo. Information: te cuenta un dato, como un lugar o una hora.'),
          mira('Cada grupo tiene sus **señales**: unas palabras mandan y otras solo cuentan.', [['must', 'No + -ing', 'Please'], 'No talking in the lab.', ['opens', 'is closed', 'is cancelled'], 'The match is cancelled.'], [
            ['«Must» obliga, «No» con un verbo en «-ing» prohíbe y «Please» pide.', [0, 1, 2]],
            ['«No talking in the lab»: no hablar en el laboratorio. Es regla.', [3], { 1: 'rule' }],
            ['«Opens» es abre e «is closed», está cerrado: cuentan cómo está algo.', [4, 5]],
            ['«Is cancelled» quiere decir se canceló: ya no se va a hacer.', [6]],
            ['«The match is cancelled»: se canceló el partido. Solo informa.', [7], { 3: 'information' }],
            ['Pregúntate siempre: ¿me piden hacer algo o me cuentan algo?', [0, 4]],
          ], 'must, no + -ing y please mandan o piden; opens, is closed e is cancelled solo informan.'),
          toca('Toca las **reglas**: las que te piden hacer o no hacer algo.', [0, 2], ['Please close the door.', 'The shop is closed on Mondays.', 'No eating in the lab.', 'The first train leaves at five.'],
            'Mira cómo empieza cada una y si te pide algo a ti.', '«Please close» y «No eating» piden; las otras dos solo dan datos.')],
        ['Paso a paso: biblioteca y parque',
          mira('Los avisos largos usan palabras de **plazos**: cuándo se devuelve algo y qué pasa si te demoras.', [['borrow', 'return'], ['late', 'on time'], 'by Monday', 'If you are late, you pay a fine.', ['need', 'more', 'date']], [
            ['«Borrow» es pedir prestado y «return», devolver lo prestado.', [0, 1]],
            ['«Late» es tarde o con retraso; «on time», a tiempo.', [2, 3]],
            ['«By Monday» quiere decir a más tardar el lunes: antes también vale.', [4]],
            ['«If you are late, you pay a fine»: si te atrasas, pagas una multa.', [5]],
            ['«If» es si, la condición, y «fine», en esta frase, es multa.', [5], { 3: 'if: si' }],
            ['«Need» es necesitar, «more», más, y «date», la fecha.', [6, 7, 8]],
          ], 'borrow pedir prestado, return devolver, late tarde, by a más tardar, if si, need necesitar.'),
          mira('En un **parque** salen estas palabras sobre bicicletas, caminos y mascotas.', [['cycling', 'ride a bike'], ['grass', 'path'], ['on a lead', 'stay'], 'at all times', 'from May to July'], [
            ['«Cycling» es montar en bicicleta: dice lo mismo que «ride a bike».', [0, 1]],
            ['«Grass» es el pasto y «path», que suena «paz», el sendero.', [2, 3]],
            ['«Lead», que suena «lid», es correa: «on a lead» es con correa.', [4]],
            ['«Stay» es quedarse: así se pide no salirse de un sitio.', [5]],
            ['«At all times» quiere decir en todo momento, sin excepción.', [6]],
            ['«From May to July» es desde mayo hasta julio.', [7]],
          ], 'cycling montar en bici, grass pasto, path sendero, on a lead con correa, stay quedarse.'),
          margen('Lee estos avisos nuevos y pon qué quiere decir cada uno.', ['Devuelve la llave a más tardar a las seis.', 'No te salgas del sendero.', 'Las mascotas van con correa.'], [1, 0, 2],
            ['Please stay on the path.', 'Return the key by six.', 'Pets must be on a lead.'], '«Pets» son mascotas y «key», llave: busca de qué habla cada aviso.',
            '«Stay on the path», «return by six» y «on a lead»: tres reglas distintas.')],
        ['Paso a paso: museo, piso mojado y objetos',
          mira('Más palabras de avisos: las de un **museo** y las de un **piso mojado**.', [['free entry', 'enter', 'show your card'], ['ticket office', 'book a visit'], ['group', 'more than six people'], ['DANGER', 'wet floor'], ['stairs', 'until', 'dry'], ['the old ticket', 'more expensive']], [
            ['«Free entry» es entrada gratis, «enter», entrar, y «show your card», muestra tu carné.', [0, 1, 2]],
            ['«Ticket office» es la taquilla y «book a visit», reservar una visita.', [3, 4]],
            ['«Group» es grupo y «more than six people», más de seis personas.', [5, 6]],
            ['«Danger» es peligro y «wet floor», piso mojado.', [7, 8]],
            ['«Stairs» son las escaleras, «until», hasta que, y «dry», seco.', [9, 10, 11]],
            ['«The old ticket» es el tiquete anterior y «more expensive», más caro.', [12, 13]],
          ], 'free entry gratis, show mostrar, book reservar, danger peligro, until hasta que, dry seco.'),
          mira('La oficina de **objetos perdidos** tiene sus propias palabras.', ['LOST AND FOUND', ['lose', 'find'], ['describe', 'collect'], ['get it back', 'nobody'], 'give to charity', ['after one week', 'for ever']], [
            ['«Lost and found» es objetos perdidos: lo que se perdió y se halló.', [0]],
            ['«Lose», que suena «luz», es perder, y «find», encontrar.', [1, 2]],
            ['«Describe» es decir cómo es algo y «collect», recogerlo.', [3, 4]],
            ['«Get it back» es recuperarlo y «nobody», nadie.', [5, 6]],
            ['«Give to charity» es donarlo a quien lo necesita.', [7]],
            ['«After one week» es después de una semana y «for ever», para siempre.', [8, 9]],
          ], 'lose perder, find encontrar, collect recoger, nobody nadie, give to charity donar, for ever siempre.'),
          toca('Perdiste un paraguas. Toca el aviso que dice que **no** lo guardan para siempre.', [0], ['After two weeks, we give things to charity.', 'You can collect your things at the office.', 'Please describe your umbrella.'],
            'Busca el que habla de un plazo y de lo que pasa después.', 'Pasadas dos semanas se dona: no se guarda para siempre.')],
      ],
      'Decirlo con otras palabras': [
        ['Paso a paso: cambiar una palabra',
          mira('Dos palabras distintas pueden decir **lo mismo**. Se llaman sinónimos.', [['start', 'begin'], ['big', 'large'], ['talk', 'speak'], ['finish', 'end']], [
            ['«Start» y «begin» quieren decir lo mismo: empezar.', [0, 1]],
            ['«Big» y «large» son grande.', [2, 3]],
            ['«Talk» y «speak» son hablar.', [4, 5]],
            ['«Finish» y «end» son terminar.', [6, 7]],
            ['Para probar un sinónimo, ponlo en la oración y vuelve a leerla.', [0, 1]],
          ], 'Sinónimos: start y begin, big y large, talk y speak, finish y end.'),
          mira('Hay verbos de **dos palabras**: la palabrita de atrás cambia el sentido del verbo.', [['give', 'give back'], 'pick up', 'shut', ['turn on', 'pay for'], 'Please pick up your litter.'], [
            ['«Give» es dar y «give back», dar de vuelta: entregar lo que es de otro.', [0, 1]],
            ['«Pick up» es recoger algo, como lo que está en el piso.', [2]],
            ['«Shut», que suena «shat», es cerrar una puerta o una tienda.', [3]],
            ['«Turn on» es encender y «pay for», pagar algo.', [4, 5]],
            ['«Please pick up your litter»: recoge tu basura. «Litter» es basura botada.', [6]],
          ], 'give back entregar de vuelta, pick up recoger, shut cerrar, turn on encender, pay for pagar.'),
          margen('Pon junto a cada oración la palabra que sirve **en lugar** de la que va entre comillas.', ['large', 'begins', 'speak'], [1, 2, 0],
            ['The class «starts» at seven.', 'Do not «talk» loudly.', 'We need a «big» box.'], 'Prueba cada palabra en el sitio de la que está entre comillas.',
            '«Starts» es «begins», «talk» es «speak» y «big» es «large».')],
        ['Paso a paso: todas menos una',
          mira('**EXCEPT** quiere decir «excepto». Todas las frases salen en los avisos, **menos una**.', ['EXCEPT', 'A: The lift is broken. Go another way: use the stairs.', 'B: Call this number if you lose your card.', 'Take the stairs because the lift is broken.', 'Phone us about a lost card.', 'Buy a new card online.'], [
            ['«EXCEPT», que suena «iksépt», pide la frase que no está en ningún aviso.', [0]],
            ['«Because» es porque. La frase de las escaleras repite el aviso A.', [3, 1], { 3: 'está en A' }],
            ['«Broken» es dañado y «another way», otro camino: por eso las escaleras.', [1]],
            ['«Phone» como verbo es llamar: dice lo mismo que el aviso B.', [4, 2], { 4: 'está en B' }],
            ['«Buy a new card online» es comprar otra por internet: ningún aviso lo dice.', [5], { 5: 'no está' }],
            ['Gana la frase que no tiene aviso, aunque suene muy lógica.', [5]],
          ], 'EXCEPT: busca el aviso de cada frase; la que ningún aviso dice es la respuesta.'),
          toca('Aviso: «Painting class in room 4. Wear old clothes and bring a towel.» Toca la frase que **no** sale de él.', [2], ['Come in old clothes.', 'Take a towel with you.', 'Pay at the door.', 'Go to room 4.'],
            'Busca cada frase dentro del aviso, una por una.', 'La ropa vieja, la toalla y el salón 4 están; de pagar no se dice nada.')],
        ['Paso a paso: lo dice, se deduce o no está',
          mira('Con avisos vale la idea que ya conoces: algo **está escrito**, **se deduce** o **no aparece**.', ['BANK: Closed on Monday for repairs. Use the cash machine outside.', ['it says so', 'you can deduce it', 'it does not say'], 'The cash machine is outside.', 'You cannot go into the bank on Monday.', 'The bank is very old.', 'This card is good for one visit.'], [
            ['El banco está cerrado por «repairs», arreglos. «Cash machine» es cajero.', [0]],
            ['«It says so» es lo dice. Está escrito: el cajero queda «outside», afuera.', [1, 4], { 2: 'it says so' }],
            ['«You can deduce it»: se deduce. Eso pasa cuando sale de pensar con las pistas.', [2]],
            ['No poder entrar el lunes no está escrito, pero un banco cerrado lo deja ver.', [0, 5], { 3: 'you can deduce it' }],
            ['De la edad del banco nadie habla: «it does not say», no aparece.', [3, 6], { 4: 'it does not say' }],
            ['Ojo: «good for» es sirve para. «Good for one visit»: sirve para una visita.', [7]],
          ], 'it says so: está escrito; you can deduce it: sale de las pistas; it does not say: no hay pista.'),
          margen('Aviso: «Dogs can go into the garden, but not into the café.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['If you come with your dog, you must stay in the garden.', 'The café sells dog food.', 'Dogs cannot go into the café.'],
            'Una repite el aviso casi igual, otra hay que pensarla y de otra no hay pista.',
            'Lo del café está escrito; quedarse en el jardín con el perro se deduce; de la comida no se dice nada.')],
        ['Paso a paso: probar que es falso',
          mira('Si una frase es **falsa**, en los avisos hay una oración que la **desmiente**. Búscala por su palabra clave.', [['Wear safety glasses.', 'Food is not allowed.', 'We close at five.'], 'You can eat in the lab.', 'The lab is open all night.', ['true', 'false']], [
            ['«True» es verdad y «false», falso. «Safety glasses» son gafas de protección.', [5, 6, 0]],
            ['La primera frase dice que puedes comer. La palabra clave es «eat».', [3]],
            ['«Food is not allowed»: no se permite comida. Esa la desmiente.', [1, 3], { 1: 'false' }, [3]],
            ['La segunda dice que abre toda la noche. Busca la hora de cierre.', [4]],
            ['«We close at five»: cerramos a las cinco. Esa la desmiente.', [2, 4], { 2: 'false' }, [4]],
            ['Basta una sola oración: la que dice lo contrario, casi siempre con otras palabras.', [1, 2]],
          ], 'Saca la palabra clave de la frase falsa, búscala y halla la oración que dice lo contrario.'),
          toca('Es falso que «You can use your phone in room 2». Toca la oración que lo demuestra.', [1], ['Room 2 is next to the stairs.', 'No phones in room 2.', 'The toilets are on the left.'],
            'Saca la palabra clave de la frase falsa y búscala.', '«No phones in room 2» prohíbe el celular allí.')],
        ['Errores que quitan puntos',
          mira('Antes de seguir, mira los **errores** más comunes con los avisos. Se tacha lo malo y queda lo bueno.', [['exit = éxito', 'exit = salida'], ['push = halar', 'push = empujar; pull = halar'], ['book = solo libro', 'book = libro y reservar'], ['No running = no hay carreras', 'No running = no corras']], [
            ['«Exit» no es éxito: es la salida.', [1], undefined, [0]],
            ['«Push» no es halar: es empujar. Halar es «pull».', [3], undefined, [2]],
            ['«Book» no siempre es libro: como verbo es reservar.', [5], undefined, [4]],
            ['«No running» no habla de un torneo: te prohíbe correr.', [7], undefined, [6]],
            ['Y no escojas una opción solo porque repite palabras del aviso.', [1, 3, 5, 7]],
          ], 'Exit es salida, push es empujar, book también es reservar y No con -ing prohíbe.'),
          toca('Toca las explicaciones **correctas**.', [1, 3], ['«Entrance» es la salida.', '«Please wait» pide esperar.', '«Free» nunca quiere decir gratis.', '«No touching» prohíbe tocar.'],
            'Revisa una por una: una confunde dos puertas y otra niega de más.', '«Please wait» pide esperar y «No touching» prohíbe tocar.')],
      ],
    },
    practica: {
      'Desde cero: cómo se lee un letrero': ['en-parejas'],
      'Desde cero: los lugares con avisos': ['en-parejas'],
      'Paso a paso: la palabra que delata el lugar': ['en-lee'],
      'Paso a paso: una pregunta, un aviso': ['en-lee'],
      'Paso a paso: rule o information': ['en-arma'],
      'Paso a paso: biblioteca y parque': ['en-hueco'],
      'Paso a paso: museo, piso mojado y objetos': ['en-hueco'],
      'Paso a paso: cambiar una palabra': ['en-arma'],
      'Paso a paso: todas menos una': ['en-arma'],
      'Paso a paso: lo dice, se deduce o no está': ['en-dialogo'],
      'Paso a paso: probar que es falso': ['en-lee'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Títulos, lugares, reglas y datos, sinónimos, plazos y cómo probar si una frase sale del aviso.',
  });

  // ====================================================================================================== 2 · Words and meanings
  xpDetalla('icf-en-avisos-2', {
    antes: [
      ['Desde cero: un texto y sus bordes',
        mira('Empecemos desde cero. Un texto son varias oraciones juntas y alrededor lleva datos: sus **bordes**.', [['title', 'author'], ['source', 'date'], 'Our new library', ['Mrs. Ortiz', 'school website', 'March']], [
          ['«Title» es el título: dice de qué se va a hablar.', [0]],
          ['«Author», que suena «ózor», es quien escribe.', [1]],
          ['«Source» es la fuente, de dónde sale el texto, y «date», la fecha.', [2, 3]],
          ['«Our new library» quiere decir nuestra biblioteca nueva: ese es un título.', [4], { 2: 'title' }],
          ['La autora es «Mrs. Ortiz» y la fuente, el «school website», la página del colegio.', [5, 6], { 3: 'bordes' }],
          ['La fecha es «March», marzo.', [7]],
        ], 'Antes de leer mira title, author, source y date: ya te dicen mucho del texto.'),
        mira('Según la fuente cambia la **clase de texto** y su **para qué**.', [['magazine article', 'poem', 'advertisement'], ['to describe', 'to sell', 'to invite'], ['topic', 'about'], ['a place', 'a person', 'a sport']], [
          ['«Magazine» es revista y «article», artículo: un texto que informa.', [0]],
          ['«Poem» es un poema y «advertisement», un anuncio de publicidad.', [1, 2]],
          ['«To describe» es para describir y «to sell», para vender.', [3, 4]],
          ['«To invite» es para invitar a alguien a algo.', [5]],
          ['«Topic» es el tema y «about» quiere decir sobre: de qué trata.', [6, 7]],
          ['«A place» es un lugar, «a person», una persona, y «a sport», un deporte.', [8, 9, 10]],
        ], 'topic tema, about sobre, article artículo, advertisement anuncio, describe describir, sell vender.'),
        margen('Lee cada caso y pon qué clase de texto es.', ['advertisement', 'poem', 'magazine article'], [0, 2, 1],
          ['Una tienda quiere que compres sus zapatos.', 'Una revista de ciencia explica un tema.', 'Alguien escribe versos sobre la luna.'],
          'Pregúntate quién escribe y qué quiere lograr.', 'Vender: advertisement. Revista: magazine article. Versos: poem.')],
      ['Desde cero: las palabras de un mercado',
        mira('Imagina una **plaza de mercado** un sábado. Así se llama en inglés lo que ves.', [['market', 'square', 'stall'], ['farm', 'farmer', 'mountains'], ['truck', 'basket', 'table'], ['potatoes', 'oranges', 'cheese', 'fresh flowers']], [
          ['«Market» es mercado, «square», plaza, y «stall», un puesto de venta.', [0, 1, 2]],
          ['«Farm» es finca y «farmer», campesino: quien cultiva la tierra.', [3, 4]],
          ['«Mountains», que suena «máuntens», son las montañas.', [5]],
          ['«Truck» es camión, «basket», canasta, y «table», mesa.', [6, 7, 8]],
          ['«Potatoes» son papas, «oranges», naranjas, y «cheese», queso.', [9, 10, 11]],
          ['«Fresh flowers» son flores frescas, recién cortadas.', [12]],
        ], 'market mercado, square plaza, stall puesto, farmer campesino, truck camión, basket canasta.'),
        mira('Y algunas cosas más: lo que se **come**, el **pueblo** y el **clima**.', [['bread', 'corn', 'coffee'], ['vegetables', 'fruit', 'baker'], ['town', 'city', 'town council'], ['road', 'rain'], ['smell', 'voices', 'band']], [
          ['«Bread» es pan, «corn», maíz, y «coffee», café.', [0, 1, 2]],
          ['«Vegetables» son verduras, «fruit», fruta, y «baker», panadero.', [3, 4, 5]],
          ['«Town» es pueblo, «city», ciudad, y «town council», el concejo del pueblo.', [6, 7, 8]],
          ['«Road» es carretera y «rain», lluvia o llover.', [9, 10]],
          ['«Smell» es olor y «voices», voces: lo que se huele y se oye.', [11, 12]],
          ['«Band» es una banda de músicos.', [13]],
        ], 'bread pan, corn maíz, baker panadero, town pueblo, road carretera, rain lluvia, smell olor.'),
        margen('Pon al margen la palabra que va con cada cosa.', ['truck', 'stall', 'road', 'farm'], [3, 2, 0, 1],
          ['Allí vive quien siembra la tierra.', 'Por ella pasan los carros.', 'Lleva muchas cajas pesadas.', 'Es la mesa donde alguien vende.'],
          'Piensa qué es cada cosa en español y busca su nombre.', 'Finca: farm. Carretera: road. Camión: truck. Puesto: stall.')],
      ['Desde cero: comprar, vender y pagar',
        mira('En un mercado se mueve **plata**. Mira cómo se dice comprar, vender y pagar.', [['buy', 'sell', 'pay'], ['customer', 'price'], ['cash', 'coins', 'notes'], ['phone', 'take payments'], ['cheap', 'expensive', 'free']], [
          ['«Buy» es comprar, «sell», vender, y «pay», pagar.', [0, 1, 2]],
          ['«Customer», que suena «cástomer», es cliente, y «price», precio.', [3, 4]],
          ['«Cash» es efectivo: la plata que se puede tocar.', [5]],
          ['«Coins» son las monedas y «notes», aquí, los billetes.', [6, 7]],
          ['«Take payments» es recibir pagos, por ejemplo con un «phone», un celular.', [9, 8]],
          ['«Cheap» es barato, «expensive», caro, y «free», gratis.', [10, 11, 12]],
        ], 'buy comprar, sell vender, pay pagar, customer cliente, cash efectivo, cheap barato.'),
        toca('Toca las oraciones donde alguien **vende**.', [0, 2], ['She sells eggs on Fridays.', 'I buy fruit for my family.', 'He sells cheese in the square.', 'They pay with coins.'],
          'Busca el verbo de cada una y recuerda su sentido.', '«Sells» es vende; «buy» es comprar y «pay», pagar.')],
    ],
    luego: {
      'Desde cero: describir sin decir la palabra': [
        ['Paso a paso: leer los bordes',
          mira('Te tapan el texto y solo ves los **bordes**. Con ellos apuesta de qué trata.', ['Title: Rivers in danger', 'Author: a group of scientists', 'Source: a nature magazine', 'It is about …, to …. It is ….', ['a river problem', 'warn people', 'a magazine article']], [
            ['«Rivers in danger» es ríos en peligro: el título te da el tema.', [0], { 0: 'topic' }],
            ['Escriben unos «scientists», científicos, en una revista de naturaleza.', [1, 2]],
            ['El esquema dice: trata de…, para…, y es… Se llena en orden.', [3]],
            ['«About» pregunta el tema: aquí, un problema de los ríos.', [4]],
            ['«Warn people» es alertar a la gente de un peligro: ese es el para qué.', [5]],
            ['La fuente es una revista: el texto es un artículo, «a magazine article».', [6, 2]],
          ], 'El título da el tema, quien escribe sugiere el para qué y la fuente dice la clase de texto.'),
          margen('Título: «Come to our book fair». Fuente: un afiche del colegio. Pon a qué pregunta responde cada ficha.', ['what topic?', 'what for?', 'what kind of text?'], [2, 0, 1],
            ['an invitation', 'a book fair', 'to invite families'], '«Topic» pregunta el tema; «what for», el para qué; «kind», la clase.',
            'Tema: la feria del libro. Para qué: invitar. Clase: una invitación.')],
      ],
      '¿Persona, lugar o cosa?': [
        ['Paso a paso: los verbos del mercado',
          mira('Los **verbos** cuentan lo que hace la gente. Primero conoce su sentido.', [['arrive', 'grow', 'carry'], ['help', 'use', 'know'], ['bake', 'meet'], ['need', 'have to'], ['get together', 'begin', 'began']], [
            ['«Arrive» es llegar, «grow», cultivar o crecer, y «carry», llevar cargado.', [0, 1, 2]],
            ['«Help» es ayudar, «use», usar, y «know», saber o conocer.', [3, 4, 5]],
            ['«Bake» es hornear y «meet», verse o reunirse con alguien.', [6, 7]],
            ['«Need» es necesitar y «have to», tener que: algo obligatorio.', [8, 9]],
            ['«Get together» es juntarse varias personas.', [10]],
            ['«Begin» es empezar, y su pasado es «began», empezó.', [11, 12]],
          ], 'Cada verbo dice lo que hace alguien en el mercado; se aprenden de a uno.'),
          margen('Pon al margen qué hace cada uno.', ['hornea', 'cultiva', 'llega', 'se juntan'], [1, 3, 2, 0],
            ['The farmers grow potatoes.', 'My cousins get together on Sundays.', 'The truck arrives at five.', 'Mr. Peña bakes cakes.'],
            'El verbo va justo después de quien hace la acción.', '«Grow» cultiva, «get together» se juntan, «arrives» llega y «bakes» hornea.')],
        ['Paso a paso: unir descripción y palabra',
          mira('Una descripción dice **qué clase** de cosa es y para qué sirve. Resuélvela despacio.', ['This person fixes cars.', ['mechanic', 'garage', 'wheel'], ['a person', 'a place', 'a thing'], 'A thing that you ride to school.', ['You carry … in it', 'an open place', 'in the middle']], [
            ['«This person» avisa que buscas una persona, «a person».', [0, 4], { 0: 'persona' }],
            ['«Fixes cars» es arregla carros: eso hace el «mechanic», el mecánico.', [1, 0]],
            ['«Garage» es un lugar y «wheel», una llanta: ninguna es persona.', [2, 3], undefined, [2, 3]],
            ['«A thing that you ride to school» es una cosa que montas: una bicicleta.', [7], { 3: 'bicycle' }],
            ['«You carry … in it» es llevas algo adentro: se busca una cosa.', [8, 6]],
            ['«An open place» es un lugar abierto: se busca un lugar.', [9, 5]],
            ['«In the middle» quiere decir en el centro de algo.', [10]],
          ], 'This person: persona. A place: lugar. You carry … in it: cosa. Luego mira el detalle.'),
          margen('Pon al margen la palabra de cada descripción.', ['truck', 'baker', 'stall', 'city'], [1, 3, 0, 2],
            ['A person who makes bread.', 'A big place with many streets.', 'A thing that takes boxes along the road.', 'A small shop in the market.'],
            'Mira primero si es persona, lugar o cosa, y después el detalle.', 'Pan: baker. Calles: city. Cajas: truck. Puesto del mercado: stall.')],
        ['Paso a paso: la palabra que dice lo mismo',
          mira('Para cambiar una palabra sin cambiar la idea, **léela en su oración** y prueba la nueva.', [['She', 'starts', 'work at seven.'], ['begins', 'finishes'], ['The children', 'enjoy', 'the music.'], ['like', 'sell'], 'He finished in May.'], [
            ['La oración dice que ella empieza a trabajar a las siete. Cambiemos «starts».', [1]],
            ['«Finishes» es termina: voltea la idea, así que se descarta.', [4], undefined, [4]],
            ['«Begins» es empieza: la oración sigue diciendo lo mismo.', [3, 1], { 1: 'begins' }],
            ['«Enjoy» es disfrutar. Entre vender y gustar, sirve «like».', [6, 8], { 3: 'like' }, [9]],
            ['Ojo con el tiempo: «finished» ya pasó y pide un pasado.', [10]],
            ['Para ese sirve «ended», terminó, y no «end».', [10], { 4: 'ended' }],
          ], 'Prueba la palabra en la oración: debe decir lo mismo y en el mismo tiempo.'),
          toca('Piensa en «The class finishes at one.» Toca la oración que dice **lo mismo**.', [1], ['The class begins at one.', 'The class ends at one.', 'The class meets at one.'],
            'Recuerda las parejas de palabras que dicen lo mismo.', '«Ends» quiere decir termina, igual que «finishes».')],
      ],
      'Las pistas del verbo': [
        ['Paso a paso: antes, ahora y después',
          mira('Todo hecho cae en un momento: **before** (antes), **now** (ahora) o **the future** (el futuro).', [['before', 'now', 'the future'], 'Mateo had a small shop.', 'Now he has two shops.', 'He will open a third shop.'], [
            ['«Before» es antes, «now», ahora, y «the future», el futuro.', [0, 1, 2]],
            ['«Had» es tenía o tuvo: es el pasado de tener. Va en antes.', [3], { 1: 'before' }],
            ['«Now he has two shops»: ahora tiene dos. «Has» es tiene.', [4], { 2: 'now' }],
            ['«Will open» es abrirá: «will» anuncia el futuro.', [5], { 3: 'the future' }],
            ['«Third» es tercera: es la tienda que todavía no existe.', [5]],
          ], 'had y -ed: antes. Presente y now: ahora. will + verbo: el futuro.'),
          mira('Hay **palabras de tiempo** que soplan el momento, además del verbo.', [['two years ago', 'last year'], ['now', 'every week', 'usually'], ['tomorrow', 'next year'], 'She worked there two years ago.', 'He usually walks to the farm.', ['everything', 'disappear']], [
            ['«Ago» es hace tiempo y «last year», el año pasado: son de antes.', [0, 1]],
            ['«Now», «every week», cada semana, y «usually» hablan de lo de ahora.', [2, 3, 4]],
            ['«Tomorrow» es mañana y «next year», el año que viene: futuro.', [5, 6]],
            ['«She worked there two years ago»: trabajó allí hace dos años.', [7], { 3: 'before' }],
            ['«He usually walks to the farm» es una costumbre de ahora.', [8], { 4: 'now' }],
            ['«Everything» es todo y «disappear», desaparecer.', [9, 10]],
          ], 'ago y last: antes. now, every y usually: ahora. tomorrow, next y will: futuro.'),
          margen('Pon cada hecho en su momento.', ['now', 'the future', 'before'], [2, 1, 0],
            ['They moved to Neiva ten years ago.', 'The team will play on Sunday.', 'She sells eggs every day.'],
            'Busca en cada oración la palabra de tiempo o el verbo que la delata.', '«Ago»: before. «Will»: the future. «Every day»: now.')],
      ],
      'Palabras que apuntan': [
        ['Paso a paso: seguir la flecha',
          mira('Para saber a qué apunta un pronombre, **devuélvete** y prueba el nombre en su lugar.', ['Next to the truck, a florist sells roses.', ['She', 'wraps', 'them', 'in paper.'], ['he', 'she', 'it', 'they', 'them']], [
            ['La «florist», la florista, vende «roses», rosas, junto al camión.', [0]],
            ['Sigue «She». ¿Quién es? La única mujer nombrada: la florista.', [1, 0], { 0: 'she' }],
            ['Prueba el nombre: la florista envuelve. «Wraps» es envuelve.', [2]],
            ['«Them» son varias cosas: las rosas. Las envuelve en papel.', [3, 4], { 1: 'them: roses' }],
            ['«He» es él, «she», ella, e «it», una cosa o un animal.', [5, 6, 7]],
            ['«They» va antes del verbo y «them», después: ellos y a ellos.', [8, 9]],
          ], 'Pon el nombre donde está el pronombre y relee: debe cuadrar en número y en sentido.'),
          mira('Cuando hay varios nombres, mira cuál **tiene sentido** con el verbo.', ['Sara has a cake and a knife.', 'She cuts it.', 'She cuts the knife.', 'She cuts the cake.'], [
            ['Sara tiene una torta, «cake», y un cuchillo, «knife».', [0]],
            ['«She cuts it»: ella lo corta. ¿Qué es «it»?', [1]],
            ['Prueba el cuchillo: con él se corta, nadie lo corta. No cuadra.', [2], undefined, [2]],
            ['Prueba la torta: Sara corta la torta. Tiene sentido.', [3], { 3: 'it: cake' }],
            ['Gana el nombre que puede recibir la acción del verbo.', [1, 3]],
          ], 'Entre dos nombres posibles, gana el que puede recibir la acción del verbo.'),
          margen('«Sara and Iván found a box. They opened it.» Pon a qué apunta cada palabra.', ['la caja', 'Sara e Iván'], [1, 0], ['They', 'it'],
            'Una apunta a varios y la otra a una sola cosa.', '«They» son Sara e Iván; «it» es la caja.')],
        ['Paso a paso: palabras que unen ideas',
          mira('Algunas palabras **anuncian** lo que viene: un contraste, una razón o algo más.', [['However', 'but'], ['because', 'that is why'], ['not only', 'also'], ['special', 'most important'], ['problem', 'solution', 'help']], [
            ['«However», que suena «jauéver», es sin embargo, parecido a «but», pero.', [0, 1]],
            ['«Because» es porque y «that is why», por eso.', [2, 3]],
            ['«Not only» es no solo: avisa que todavía hay algo más.', [4]],
            ['«Also» es también y «special», especial.', [5, 6]],
            ['«Most important» es lo más importante de todo.', [7]],
            ['«Problem» es problema, «solution», solución, y «help», ayuda.', [8, 9, 10]],
          ], 'however marca contraste, because una razón, that is why una consecuencia y not only algo más.'),
          margen('Pon qué anuncia la palabra de unión de cada oración.', ['una razón', 'un contraste', 'algo más'], [1, 2, 0],
            ['It is cold. However, we swim.', 'She sings and she also dances.', 'He is happy because it is Friday.'],
            'Busca en cada una la palabra que une las dos ideas.', '«However» contrasta, «also» agrega y «because» da la razón.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo tiene un **trabajo**. Dilo con una nota corta al margen.', ['At four, the lights of the fish market are on.', 'Don Héctor is a fisherman. He sells here.', 'On Sundays it is special: children paint here.', 'However, the old roof is broken.', ['shows how the day begins', 'presents a fisherman', 'says why it is special', 'explains a problem', 'tells a joke']], [
            ['«Shows how the day begins»: una hora temprana muestra cómo empieza el día.', [0, 4], { 0: 'begins' }],
            ['«Presents» es presenta: aparece Héctor, un «fisherman» o pescador.', [1, 5], { 1: 'presents' }],
            ['«Says why» es dice por qué: aquí cuenta lo que lo hace especial.', [2, 6], { 2: 'special' }],
            ['«However» abre un problema: el «roof», el techo, está dañado.', [3, 7], { 3: 'problem' }],
            ['«Tells a joke» sería contar un chiste: ningún párrafo lo hace.', [8]],
          ], 'Hora temprana: el comienzo. Nombre y oficio: presenta. However: un problema.'),
          margen('Pon qué hace cada párrafo.', ['explains a problem', 'presents a person', 'shows how the day begins'], [1, 0, 2],
            ['Mrs. Lina sells cheese. She is very friendly.', 'However, there is no water in the square.', 'At five in the morning, the first truck arrives.'],
            'Mira cómo empieza cada párrafo: un nombre, un contraste o una hora.', 'Lina: presenta. «However»: problema. La madrugada: comienzo.')],
        ['Paso a paso: hora, opinión o problema',
          mira('Una oración puede dar **una hora**, **una opinión**, **un problema** o **una solución**.', [['a time', 'an opinion', 'a problem', 'a solution'], 'By noon, the bread is gone.', 'I think it is the best café.', 'The water is dirty.', 'Now the city cleans the river.'], [
            ['«Time» es hora o momento, «opinion», opinión, y «solution», solución.', [0, 1, 3]],
            ['«By noon» es para el mediodía: antes de las doce ya no hay pan.', [4], { 1: 'a time' }],
            ['«I think» es yo creo y «best», el mejor: es una opinión.', [5], { 2: 'an opinion' }],
            ['«Dirty» es sucio: el agua sucia es un «problem».', [6, 2], { 3: 'a problem' }],
            ['«Cleans the river»: limpiar el río arregla algo. Es una solución.', [7], { 4: 'a solution' }],
            ['Las opiniones usan palabras de gusto, como «best».', [5]],
          ], 'Hora: a time. Gusto de alguien: an opinion. Lo que complica: a problem. La ayuda: a solution.'),
          margen('Pon qué da cada oración.', ['a time', 'an opinion', 'a problem', 'a solution'], [3, 1, 0, 2],
            ['The school now gives free lunch to hungry children.', 'Many people think the park is beautiful.', 'The bank opens at ten.', 'The road is broken.'],
            'Pregunta: ¿dice una hora, un gusto, algo malo o una ayuda?', 'El almuerzo gratis ayuda; «think» opina; «at ten» es hora; la vía rota es problema.')],
        ['Errores que quitan puntos',
          mira('Unas palabras **se parecen** al español y engañan. Se tacha lo malo y queda lo bueno.', [['arm = arma', 'arm = brazo'], ['carpet = carpeta', 'carpet = tapete'], ['square = solo cuadrado', 'square = también plaza'], ['sell = comprar', 'sell = vender; buy = comprar'], ['library = librería', 'library = biblioteca']], [
            ['«Arm» no es arma: es brazo.', [1], undefined, [0]],
            ['«Carpet» no es carpeta: es tapete o alfombra.', [3], undefined, [2]],
            ['«Square» es cuadrado, pero en un pueblo también es la plaza.', [5], undefined, [4]],
            ['«Sell» es vender; comprar es «buy». No los cruces.', [7], undefined, [6]],
            ['«Library» no es librería: allí prestan libros, es biblioteca.', [9], undefined, [8]],
          ], 'Ojo: arm brazo, carpet tapete, square plaza, sell vender y library biblioteca.'),
          toca('Toca las explicaciones **correctas**.', [1, 2], ['«Cash» quiere decir cajón.', '«Town» quiere decir pueblo.', 'En el mercado, «notes» son billetes.', '«Cheap» quiere decir caro.'],
            'Dos son trampas: una por parecido y otra por decir lo contrario.', '«Town» es pueblo y «notes», billetes; «cash» es efectivo y «cheap», barato.')],
      ],
    },
    practica: {
      'Desde cero: las palabras de un mercado': ['en-parejas'],
      'Desde cero: comprar, vender y pagar': ['en-arma'],
      '¿Persona, lugar o cosa?': ['en-lee'],
      'Paso a paso: los verbos del mercado': ['en-arma'],
      'Paso a paso: unir descripción y palabra': ['en-lee'],
      'Paso a paso: antes, ahora y después': ['en-arma'],
      'Paso a paso: seguir la flecha': ['en-hueco'],
      'Paso a paso: palabras que unen ideas': ['en-hueco', 'en-arma'],
      'Paso a paso: hora, opinión o problema': ['en-lee'],
      'Errores que quitan puntos': ['en-dialogo'],
      'Paso a paso: qué hace cada párrafo': ['en-habla'],
    },
    cierre: 'Bordes, descripciones, sinónimos, tiempos del verbo, pronombres y el trabajo de cada párrafo.',
  });
}
;
//#archivo js/explora-det-icf-en-base.js
// Lecciones muy detalladas del mundo «icf-en-base» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// no sabe nada de inglés: la explicación va en español, cada palabra en inglés se presenta con su significado (y cómo suena),
// los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // Bolitas para contar: v.n bolitas y la palabra v.w.
  const bolitas = (v, K) => {
    let h = '';
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(60 + (i % 6) * 44, 34 + Math.floor(i / 6) * 42, 14, 'fa');
    return h + K.t(170, 124, Math.round(v.n), 'b ta') + K.t(170, 150, v.w || '', 'b tg');
  };
  // Un número en barras de diez (v.d) y cuadritos de uno (v.u).
  const bloques = (v, K) => {
    const d = Math.round(v.d), u = Math.round(v.u);
    let h = K.t(86, 18, 'decenas', 's tm') + K.t(214, 18, 'unidades', 's tm');
    for (let i = 0; i < d; i++) {
      const x = 14 + i * 15;
      h += K.r(x, 28, 11, 100, 'fa', 2);
      for (let k = 1; k < 10; k++) h += K.l(x, 28 + k * 10, x + 11, 28 + k * 10, 'lm');
    }
    for (let j = 0; j < u; j++) h += K.r(188 + (j % 3) * 20, 114 - Math.floor(j / 3) * 20, 14, 14, 'fg', 2);
    return h + K.t(298, 86, d * 10 + u, 'b ta') + K.t(170, 154, v.w || '', 'b tg');
  };
  // El reloj: v { h, m, r }.
  const reloj = (v, K) => {
    let h = K.c(170, 80, 68, 'fc');
    for (let i = 1; i <= 12; i++) { const [x, y] = K.at(170, 80, 54, 90 - i * 30); h += K.t(x, y + 4, i, 's tm'); }
    h += K.l(170, 80, ...K.at(170, 80, 32, 90 - ((v.h % 12) + v.m / 60) * 30), 'la gr') + K.l(170, 80, ...K.at(170, 80, 52, 90 - v.m * 6), 'lg gr');
    return h + K.c(170, 80, 4, 'fa') + K.t(170, 170, v.r || '', 'b tg');
  };
  // El sol recorre el día: v.p 0 mañana, 1 tarde, 2 final de la tarde, 3 noche.
  const SOL = [[60, 96], [190, 52], [282, 108], [170, 52]];
  const DIA = ['in the morning', 'in the afternoon', 'in the evening', 'at night'];
  const dia = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SOL[a][0], SOL[b][0], f), y = K.lerp(SOL[a][1], SOL[b][1], f), noche = p > 2.5;
    let h = K.l(16, 130, 324, 130, 'lm') + K.c(x, y, 18, noche ? 'fn' : 'fg');
    if (noche) h += K.c(60, 50, 3, 'fa') + K.c(100, 90, 3, 'fa') + K.c(260, 70, 3, 'fa') + K.c(290, 36, 3, 'fa');
    return h + K.t(170, 20, v.r || '', 's ta') + K.t(170, 162, DIA[Math.round(p)], 'b tg');
  };
  // La casa por dentro: v.c es el cuarto encendido.
  const CUARTOS = [['bedroom', 80, 42, 88], ['bathroom', 172, 42, 88], ['living room', 80, 106, 88], ['kitchen', 172, 106, 88], ['garden', 268, 106, 66], ['garage', 6, 106, 68]];
  const casa = (v, K) => {
    const c = Math.round(v.c);
    let h = K.p([[74, 38], [170, 8], [266, 38]], 'fn');
    CUARTOS.forEach(([t, x, y, w], i) => { h += K.r(x, y, w, 58, i === c ? 'fa' : 'fn', 6) + K.t(x + w / 2, y + 34, t, i === c ? 's' : 's tm'); });
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Carro, caja y balón: v.p 0 encima, 1 debajo, 2 al lado, 3 dentro de la caja.
  const SITIO = [[160, 44], [160, 154], [262, 154], [56, 130]];
  const balon = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SITIO[a][0], SITIO[b][0], f), y = K.lerp(SITIO[a][1], SITIO[b][1], f);
    let h = K.l(10, 168, 330, 168, 'lm') + K.r(130, 58, 60, 30, 'fa', 8) + K.r(98, 86, 124, 40, 'fa', 10) + K.c(112, 148, 19, 'fn') + K.c(208, 148, 19, 'fn');
    h += K.c(x, y, 13, 'fg') + K.r(24, 134, 64, 34, 'fc', 4) + K.t(56, 186, 'box', 's tm') + K.t(160, 186, 'car', 's tm');
    return h + K.t(170, 18, v.r || '', 'b tg');
  };
  // Letrero en un poste: muestra el texto número v.i de la lista.
  const cartel = lista => (v, K) => K.r(160, 112, 20, 52, 'fn', 2) + K.r(24, 26, 292, 92, 'ff', 12) + K.r(34, 36, 272, 72, 'fc', 8)
    + K.t(170, 78, lista[Math.round(v.i)], 'b') + K.t(170, 188, v.r || '', 'b tg');

  const mDib = (dib, texto, v, momentos, idea, alto = 180) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const hDib = (dib, texto, v, metas, manijas, alto, pista, idea, lee) => xpHaz('dibujo', texto, { dib, v, metas, manijas, alto, pista, ...(lee ? { lee } : {}) }, idea);
  const hora = v => `${Math.round(v.h)}:${String(Math.round(v.m)).padStart(2, '0')}`;
  const AGUJAS = [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora (aguja corta)' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos (aguja larga)' }];

  // ====================================================================================================== 1 · I am, you are
  xpDetalla('icf-en-base-1', {
    antes: [
      ['Desde cero: palabras y oraciones',
        mira('Empecemos desde cero. El inglés se escribe con **oraciones**, como el español. Mira un saludo.', ['Hello!', ['I', 'am', 'Diego.']], [
          ['«Hello» quiere decir hola. Suena «jelóu», con una jota muy suave.', [0]],
          ['«I» quiere decir yo y suena «ai». Siempre se escribe con mayúscula.', [1], { 1: 'yo' }],
          ['«Am» es soy. La oración completa dice: yo soy Diego.', [2]],
          ['«Diego» es un nombre propio, y los nombres no se traducen.', [3]],
          ['En español basta decir «soy Diego». En inglés, el «I» no se puede quitar.', [1, 2]],
        ], '«Hello» es hola e «I am» es yo soy. En inglés siempre se dice quién.'),
        mira('Casi toda oración tiene dos piezas: el **sujeto**, de quién se habla, y el **verbo**, que dice qué es o qué pasa.', [['Diego', 'is', 'happy.'], ['Laura', 'is', 'here.']], [
          ['El sujeto dice de quién se habla. En la primera oración es Diego.', [0], { 0: 'sujeto' }],
          ['«Is», que suena «iz», es el verbo: une a Diego con lo que se cuenta.', [1]],
          ['«Happy», que suena «jápi», quiere decir feliz. Diego está feliz.', [2]],
          ['En la segunda, el sujeto es Laura. «Here» quiere decir aquí.', [3, 5], { 1: 'sujeto' }],
          ['Para entender una oración, busca primero el sujeto y después el verbo.', [0, 1, 3, 4]],
        ], 'Sujeto: de quién se habla. Verbo: qué es, cómo está o qué hace. En inglés van en ese orden.'),
        toca('Toca el **sujeto** de cada oración: la palabra que dice de quién se habla.', [0, 3], [['Rosa', 'is', 'here.'], ['Andrés', 'is', 'happy.']],
          'Pregúntate de quién se cuenta algo en cada línea.', 'Rosa y Andrés son los sujetos: de ellos se habla.')],
      ['Desde cero: las personas',
        mira('Para hablar de alguien hace falta su **palabra**. Empecemos por las de la gente.', [['man', 'woman'], ['boy', 'girl'], ['friend', 'teacher', 'student']], [
          ['«Man» es hombre y «woman», mujer. Suenan «man» y «wúman».', [0, 1]],
          ['«Boy» es niño o muchacho y «girl», niña o muchacha: «bói» y «guerl».', [2, 3]],
          ['«Friend», que suena «frend», es amigo o amiga: la palabra no cambia.', [4]],
          ['«Teacher», que suena «tícher», es profesor. «English teacher» es profesor de inglés.', [5]],
          ['«Student» es estudiante. Suena «stiúdent», sin una «e» al comienzo.', [6]],
          ['Para hablar de varios se añade una «s»: «two boys» son dos muchachos.', [2], { 1: '+ s: varios' }],
        ], 'man hombre, woman mujer, boy y girl muchacho y muchacha, friend amigo, teacher profesor.'),
        mira('Ahora la **familia** y algunos oficios. Ojo: «parents» no quiere decir parientes.', [['mother', 'father', 'parents'], ['brother', 'sister', 'cousin', 'aunt'], ['driver', 'doctor', 'nurse', 'baker']], [
          ['«Mother» es mamá y «father», papá. Suenan «máder» y «fáder».', [0, 1]],
          ['«Parents» son los papás, o sea, la mamá y el papá juntos.', [2]],
          ['«Brother» es hermano y «sister», hermana. «Brothers», con «s», son hermanos.', [3, 4]],
          ['«Cousin» es primo o prima, y «aunt», que suena «ant», es tía.', [5, 6]],
          ['«Driver» es conductor y «doctor», médico o médica.', [7, 8]],
          ['«Nurse» es enfermero o enfermera, y «baker», panadero o panadera.', [9, 10]],
        ], 'mother, father, parents (los papás), brother, sister, cousin, aunt; driver, doctor, nurse, baker.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['hermana', 'profesor', 'papás'], [2, 0, 1], ['parents', 'sister', 'teacher'],
          'Una habla de dos personas, otra de la familia y otra del colegio.', '«Parents» son los papás, «sister» la hermana y «teacher» el profesor.'),
        toca('Toca las palabras que hablan de **varias** personas.', [1, 3], ['girl', 'brothers', 'man', 'friends'],
          'Mira cómo termina cada palabra.', 'La «s» del final dice que son varios: brothers y friends.')],
    ],
    luego: {
      'Desde cero: quién es quién': [
        ['Paso a paso: de nombre a pronombre',
          mira('Vamos a cambiar un nombre por su pronombre con **dos preguntas**: ¿cuántos son? y ¿quién es?', ['Diego', 'Mrs. Gómez', 'Laura and Rosa', 'Pablo and I'], [
            ['Primera pregunta: ¿es una persona o varias? Diego es una sola.', [0]],
            ['Segunda pregunta: es un muchacho. Un solo hombre es «he», que suena «ji».', [0], { 0: 'he' }],
            ['«Mrs.» quiere decir señora. Una sola mujer es «she», que suena «shi».', [1], { 1: 'she' }],
            ['«And» quiere decir y. Laura y Rosa son dos: les toca «they».', [2], { 2: 'they' }],
            ['«Pablo and I» es Pablo y yo. Si yo estoy en el grupo, es «we».', [3], { 3: 'we' }],
            ['Si hay varios y yo no estoy, siempre es «they», hombres o mujeres.', [2]],
          ], 'Varios: they (we si estoy yo). Uno solo: he si es hombre y she si es mujer.'),
          mira('¿Y las **cosas** y los animales? Una sola es «it»; varias son «they».', ['the book', 'the books', 'my dog', 'Mr. Rojas'], [
            ['«The book» es el libro. «The» sirve para decir el, la, los y las.', [0]],
            ['Es una sola cosa, así que su pronombre es «it».', [0], { 0: 'it' }],
            ['«The books», con «s», son los libros: varias cosas, «they».', [1], { 1: 'they' }],
            ['«My dog» es mi perro: «my» es mi. Un animal suele ser «it».', [2], { 2: 'it' }],
            ['«Mr.» suena «míster» y quiere decir señor.', [3]],
            ['El señor Rojas es un hombre: su pronombre es «he».', [3], { 3: 'he' }],
          ], 'Una cosa o un animal: it. Varias cosas o personas: they. Mr. es señor y Mrs., señora.'),
          margen('Cambia cada nombre por su pronombre.', ['it', 'she', 'they', 'he'], [3, 0, 1, 2], ['Andrés', 'the pencil (lápiz)', 'Rosa', 'my parents'],
            'Cuenta primero; después mira si es hombre, mujer o cosa.', 'Andrés he, el lápiz it, Rosa she y mis papás they.')],
        ['Desde cero: ser o estar',
          mira('En español hay **ser** y **estar**. El inglés usa **un solo verbo** para los dos: «to be».', [['I am', 'Rosa.'], ['I am', 'at home.'], ['I am', 'from Tunja.'], ['I am', 'eleven years old.']], [
            ['«I am Rosa» es: yo soy Rosa. Aquí «am» quiere decir soy.', [0, 1], { 0: 'soy' }],
            ['«At home» es en casa. Entonces «I am at home» es: estoy en casa.', [2, 3], { 1: 'estoy' }],
            ['«From» es de, para decir el origen: soy de Tunja.', [4, 5], { 2: 'soy de' }],
            ['La edad también usa este verbo. «Years old» son años de edad.', [7]],
            ['«I am eleven years old» es: tengo once años. «Eleven» es once.', [6, 7], { 3: 'mi edad' }],
            ['Para la edad no se usa «have», que quiere decir tener.', [6]],
            ['«Be» es solo el nombre del verbo: en la oración cambia de forma.', [0, 2, 4, 6]],
          ], '«To be» es ser o estar, y en inglés también se usa para decir la edad.'),
          mira('Estas frases de **lugar** y de **tiempo** salen en todas partes.', [['at home', 'at school', 'at work'], ['at the park', 'here'], ['today', 'new']], [
            ['«At home» es en casa y «at school», en el colegio.', [0, 1]],
            ['«At work» es en el trabajo. «Work» suena «uerk».', [2]],
            ['«At the park» es en el parque y «here» es aquí.', [3, 4]],
            ['«Today» quiere decir hoy y suena «tudéi».', [5]],
            ['«New», que suena «niu», es nuevo o nueva.', [6]],
            ['«A new friend» es un amigo nuevo: «a» quiere decir un o una.', [6]],
          ], 'at home en casa, at school en el colegio, at work en el trabajo, today hoy, new nuevo.'),
          margen('Pon al margen qué quiere decir cada oración.', ['soy de aquí', 'estoy en el trabajo', 'tengo nueve años'], [2, 0, 1],
            ['I am nine (9) years old.', 'I am from here.', 'I am at work.'], 'Fíjate en «years old», «from» y «at».', '«Years old» es la edad, «from» el origen y «at work» el lugar.')],
      ],
      'To be: soy y estoy': [
        ['Paso a paso: elegir am, is o are',
          mira('Para llenar un hueco: **primero** busca el sujeto, **después** cuéntalo y **al final** elige la forma.', [['I', '___', 'a student.'], ['My book', '___', 'red.'], ['Andrés and Julia', '___', 'at home.']], [
            ['Primera: el sujeto es «I», yo. Con «I» solo puede ir «am».', [0, 1], { 0: 'am' }],
            ['Queda «I am a student»: soy estudiante. Se pone «a» antes de «student».', [0, 1, 2]],
            ['Segunda: el sujeto es «my book», mi libro. Es una sola cosa.', [3]],
            ['Una sola cosa pide «is»: mi libro es rojo. «Red» es rojo.', [4, 5], { 1: 'is' }],
            ['Tercera: Andrés y Julia son dos personas. Entonces va «are».', [6, 7], { 2: 'are' }],
            ['«Are» también va con «you» y «we», aunque «you» sea una persona.', [7]],
          ], 'Sujeto I: am. Una persona o cosa: is. Varios, you y we: are.'),
          mira('El sujeto puede ser **largo**. Mira si en total es uno o son varios.', [['My new teacher', 'is', 'at school.'], ['The new students', 'are', 'here.'], ['My mother and I', 'are', 'ready.']], [
            ['«My new teacher» son tres palabras, pero una sola persona: «is».', [0, 1]],
            ['«The new students» termina en «s»: varios estudiantes, así que «are».', [3, 4]],
            ['«My mother and I» es mi mamá y yo, o sea nosotros: «are».', [6, 7]],
            ['«Ready», que suena «rédi», quiere decir listo o lista.', [8]],
            ['Truco: cambia el sujeto largo por un pronombre.', [0, 3, 6], { 0: 'he / she', 1: 'they', 2: 'we' }],
            ['Con el pronombre puesto, la forma de «to be» sale sola.', [1, 4, 7]],
          ], 'Cambia el sujeto largo por he, she, it, we o they y elige la forma de to be.'),
          margen('Escoge la forma de «to be» que le falta a cada oración.', ['am', 'are', 'is'], [1, 0, 2],
            ['Pablo and Elena ___ at school.', 'I ___ from Ibagué.', 'The park ___ new.'], 'Cuenta el sujeto de cada línea.', 'Dos personas: are. Yo: am. Un parque: is.')],
        ['Paso a paso: cómo es y cómo está',
          mira('Las palabras que **describen** dicen cómo es o cómo está alguien. Van después de «to be».', [['happy', 'sad', 'tired'], ['hungry', 'ready', 'nervous'], ['tall', 'short', 'big']], [
            ['«Happy» es feliz, «sad» es triste y «tired», que suena «táierd», cansado.', [0, 1, 2]],
            ['«Hungry» es con hambre. «I am hungry» quiere decir tengo hambre.', [3]],
            ['«Ready» es listo y «nervous», nervioso.', [4, 5]],
            ['«Tall» es alto, «short» es bajito y «big», grande.', [6, 7, 8]],
            ['No cambian: la misma palabra sirve para hombre, mujer o varios.', [0], { 0: 'sin «s»' }],
            ['«Very» es muy y «a little» es un poco: «very tall», muy alto.', [6]],
          ], 'happy, sad, tired, hungry, ready, nervous, tall, short, big: no cambian en femenino ni en plural.'),
          mira('Estas dicen cómo es una persona **con los demás**. Salen en muchas presentaciones.', [['friendly', 'quiet', 'talkative'], ['together', 'different'], ['good at', 'great at'], ['and', 'but', 'too']], [
            ['«Friendly» es amable. Viene de «friend», que es amigo.', [0]],
            ['«Quiet», que suena «cuáiet», es callado o tranquilo.', [1]],
            ['«Talkative» es lo contrario: conversador, alguien que habla mucho.', [2]],
            ['«Together» es juntos y «different», diferente.', [3, 4]],
            ['«Good at» es bueno en algo y «great at», muy bueno en algo.', [5, 6]],
            ['«And» es y, «but» es pero, y «too» es también.', [7, 8, 9]],
          ], 'friendly es amable, quiet callado, talkative conversador, together juntos y good at bueno en.'),
          margen('Pon al margen qué quiere decir cada oración.', ['Él es callado.', 'Ella es conversadora.', 'Tengo hambre.', 'Estamos cansados.'], [3, 1, 0, 2],
            ['We are tired.', 'She is talkative.', 'He is quiet.', 'I am hungry.'], 'Mira primero el sujeto y luego la palabra que describe.', 'We es nosotros, she ella, he él e I yo.')],
        ['Paso a paso: a quién señala el pronombre',
          mira('En un texto, el pronombre **señala hacia atrás**: a alguien que ya se nombró.', [['Julia is a nurse.', 'She is at work.'], ['Pablo is my cousin.', 'He is tall.'], ['The books are new.', 'They are here.']], [
            ['La primera oración dice que Julia es enfermera. Hay una mujer nombrada.', [0]],
            ['Después dice «She». ¿Quién es? Julia, la mujer de la que se hablaba.', [1], { 0: 'she: Julia' }],
            ['Pablo es mi primo. Luego dice «He»: ese «he» es Pablo.', [2, 3], { 1: 'he: Pablo' }],
            ['Aquí «they» no son personas: son los libros, que son varios.', [4, 5], { 2: 'they: books' }],
            ['Mira si el pronombre pide un hombre, una mujer, una cosa o varios.', [1, 3, 5]],
          ], 'El pronombre reemplaza a alguien nombrado antes: búscalo por número y por hombre o mujer.'),
          mira('Con **varias personas** en el texto, el pronombre te ayuda a descartar.', ['Mr. Rojas is a driver.', 'Marta and Elena are doctors.', 'My sister is at home.', ['He is tired,', 'they are at work', 'and she is happy.']], [
            ['Hay un hombre, dos mujeres juntas y mi hermana: tres grupos.', [0, 1, 2]],
            ['«He» pide un hombre solo. El único es el señor Rojas.', [3, 0], { 0: 'he' }],
            ['«They» pide varios. Solo Marta y Elena van de a dos.', [4, 1], { 1: 'they' }],
            ['«She» pide una sola mujer: mi hermana.', [5, 2], { 2: 'she' }],
            ['Para comprobar, pon el nombre donde está el pronombre y relee.', [3, 4, 5]],
          ], 'He: un hombre. She: una mujer. They: varios. Comprueba poniendo el nombre en su lugar.'),
          margen('«Rosa and Tomás are cousins. Mrs. Gómez is a teacher. Andrés is sad.» ¿Quién es cada pronombre?', ['Andrés', 'Mrs. Gómez', 'Rosa and Tomás'], [2, 0, 1],
            ['they', 'he', 'she'], 'Uno pide varios, otro un hombre y otro una mujer.', 'They son Rosa y Tomás, he es Andrés y she, la señora Gómez.')],
        ['Paso a paso: de quién es',
          mira('Para decir **de quién** es algo, el inglés pone una palabra antes de la cosa.', [['my book', 'your book'], ['his book', 'her book'], ['our book', 'their book']], [
            ['«My book» es mi libro y «your book», tu libro. «My» suena «mai».', [0, 1]],
            ['«His book» es el libro de él: se usa cuando el dueño es hombre.', [2], { 1: 'él / ella' }],
            ['«Her book» es el libro de ella: el dueño es una mujer.', [3]],
            ['«Our book» es nuestro libro. «Our» suena «áuer».', [4]],
            ['«Their book» es el libro de ellos o de ellas. Suena «der».', [5]],
            ['Para escoger «his» o «her» se mira al dueño, no a la cosa.', [2, 3]],
          ], 'my mi, your tu, his de él, her de ella, our nuestro, their de ellos. Manda el dueño.'),
          mira('Dos formas más: un **nombre** seguido de «\'s» y la frase «His name is».', ["Laura's bag", "the doctor's car", 'His name is Tomás.', 'Their father is a baker.'], [
            ['«Laura\'s bag» es la maleta de Laura. «Bag» es maleta o bolso.', [0]],
            ['El apóstrofo con «s» marca al dueño, que en español va al final.', [0]],
            ['«The doctor\'s car» es el carro del médico. «Car» es carro.', [1]],
            ['«Name» es nombre. La frase dice: el nombre de él es Tomás.', [2]],
            ['«Their father» es el papá de ellos: es panadero.', [3]],
          ], 'El nombre con apóstrofo y s marca al dueño; «His name is…» dice cómo se llama él.'),
          margen('¿De quién es? Pon el sentido de cada grupo.', ['la mamá de ellos', 'la amiga de ella', 'nuestro profesor', 'el colegio de él'], [3, 2, 0, 1],
            ['his school', 'our teacher', 'their mother', 'her friend'], 'La primera palabra dice quién es el dueño.', 'His de él, our nuestro, their de ellos y her de ella.')],
      ],
      'Decir que no': [
        ['Paso a paso: en el salón de clase',
          mira('Un texto sobre un colegio nombra estas **cosas**. Apréndelas antes de leer.', [['room', 'desk', 'table', 'window'], ['bag', 'book', 'dog'], ['maths', 'art', 'football']], [
            ['«Room» es salón o cuarto, «desk» es pupitre y «table», mesa.', [0, 1, 2]],
            ['«Window» es ventana y suena «uíndou».', [3]],
            ['«Bag» es maleta, «book» es libro y «dog», perro.', [4, 5, 6]],
            ['«Maths» son las matemáticas y «art», la materia de arte.', [7, 8]],
            ['«Football» es fútbol: casi igual, pero con dos «o».', [9]],
          ], 'room salón, desk pupitre, table mesa, window ventana, bag maleta, maths matemáticas, art arte.'),
          mira('Estas palabras **presentan** gente y dicen **dónde** está.', [['This is', 'my coach.'], ['The girl', 'next to me'], ['Those two', 'girls'], ['under', 'near', 'every']], [
            ['«This is» quiere decir este es o esta es. «Coach» es entrenador.', [0, 1]],
            ['«Next to me» es al lado mío: la muchacha que está junto a mí.', [2, 3]],
            ['«Those two girls» son esas dos muchachas, que están un poco lejos.', [4, 5]],
            ['«Under» es debajo de y «near» es cerca de.', [6, 7]],
            ['«Every» es cada: «every day» quiere decir todos los días.', [8]],
          ], 'This is presenta a alguien; next to al lado, under debajo, near cerca y every cada.'),
          mira('Unas palabras más de las **presentaciones** de colegio.', [['singer', 'team', 'subject'], ['favourite', 'first day', 'school nurse'], ['also', 'who', 'welcome']], [
            ['«Singer» es cantante, «team» es equipo y «subject», materia.', [0, 1, 2]],
            ['«Favourite» es favorito: «my favourite subject», mi materia favorita.', [3, 2]],
            ['«First day» es el primer día; «day» quiere decir día.', [4]],
            ['«School nurse» es la enfermera o el enfermero del colegio.', [5]],
            ['«Also» es también, «who» es quién y «welcome», bienvenido.', [6, 7, 8]],
          ], 'singer cantante, team equipo, subject materia, favourite favorito, who quién, welcome bienvenido.'),
          mira('Y las palabras **pequeñas** que completan casi todas esas oraciones.', [['in', 'of', 'class'], ['good', 'always'], ['blue', 'full of'], ['yes', 'no']], [
            ['«In» es en y «of» es de.', [0, 1]],
            ['«Class» es clase: «in class» quiere decir en clase.', [2, 0]],
            ['«Good» es bueno y «always», siempre.', [3, 4]],
            ['«Blue» es azul y «full of», lleno de.', [5, 6]],
            ['«Yes» es sí. «No» se escribe igual que en español y suena «nóu».', [7, 8]],
          ], 'in es en, of es de, class clase, good bueno, always siempre, blue azul y yes es sí.'),
          margen('Pon al margen qué quiere decir cada grupo de palabras.', ['cerca de la mesa', 'debajo del pupitre', 'esta es mi materia'], [0, 2, 1],
            ['near the table', 'This is my subject.', 'under the desk'], 'Mira la primera palabra de cada grupo.', '«Near» es cerca, «This is» presenta y «under» es debajo.')],
      ],
      'Preguntar y contestar': [
        ['Paso a paso: pregunta y respuesta corta',
          mira('Vamos a volver **pregunta** una afirmación y a contestarla, una cosa a la vez.', [['Diego', 'is', 'tall.'], ['Is', 'Diego', 'tall?'], 'Yes, he is.', "No, he isn't."], [
            ['Empezamos con la afirmación: Diego es alto.', [0, 1, 2]],
            ['Para preguntar, «is» pasa adelante: «Is Diego tall?», ¿Diego es alto?', [3, 4]],
            ['Lo demás se queda igual. En inglés solo va el signo del final.', [5]],
            ['La respuesta corta cambia el nombre por «he»: «Yes, he is».', [6]],
            ['Si no es verdad: «No, he isn\'t», que es «is not» junto.', [7]],
            ['No repitas «Diego» ni «tall»: bastan el pronombre y el verbo.', [6, 7]],
          ], 'Pregunta: verbo, sujeto y lo demás. Respuesta corta: yes o no, el pronombre y el verbo.'),
          mira('Con **varias** personas la pregunta empieza con «Are», y la respuesta también cambia.', ['Are Rosa and Elena sisters?', "No, they aren't.", 'Is Marta a baker?', "No, she isn't."], [
            ['Rosa y Elena son dos, así que la pregunta empieza con «Are».', [0]],
            ['La respuesta cambia los dos nombres por «they».', [1]],
            ['«Aren\'t» es «are not» pegado y suena «arnt».', [1]],
            ['Para una sola mujer: «Is Marta a baker?», ¿Marta es panadera?', [2]],
            ['Su respuesta usa «she»: no, ella no lo es.', [3]],
            ['Cuenta las personas para escoger «Is» o «Are» y el pronombre.', [0, 2]],
          ], 'Una persona: se pregunta con Is y se niega con isn\'t. Varias: con Are y aren\'t.'),
          margen('Todas las respuestas dicen que no. Pon la que va con cada pregunta.', ["No, they aren't.", "No, I'm not.", "No, he isn't."], [2, 1, 0],
            ['Is Tomás sad?', 'Are you a doctor?', 'Are your friends at home?'], 'Mira de quién se pregunta: un hombre, tú o varios.', 'Tomás es he; si te preguntan a ti, respondes con I; tus amigos son they.'),
          toca('Elena está lista y quieres preguntarlo. Toca la pregunta **bien hecha**.', [1], ['Elena is ready?', 'Is Elena ready?', 'Are Elena ready?'],
            'El verbo va primero y debe servir para una sola persona.', 'Elena es una sola: la pregunta empieza con «Is».')],
      ],
      'Más difícil: las formas cortas': [
        ['Paso a paso: encontrar una oración',
          mira('A veces te piden **hallar** la oración que dice algo. Hagámoslo despacio.', ['Look at the photo.', 'This is Mr. Rojas.', 'Is he a doctor?', "No, he isn't.", 'He is a baker.'], [
            ['«Look at the photo» quiere decir mira la foto.', [0]],
            ['«This is Mr. Rojas»: este es el señor Rojas. Presenta a alguien.', [1]],
            ['«Is he a doctor?» solo pregunta si es médico: todavía no responde.', [2]],
            ['«No, he isn\'t» responde que no: esta dice que no es médico.', [3], { 3: 'dice que no' }],
            ['«He is a baker» cuenta que es panadero. No niega nada.', [4]],
            ['Si te piden el «no», busca la oración que niega, no la que pregunta.', [2, 3]],
          ], 'Una respuesta corta se entiende junto con la pregunta de antes: lee las dos.'),
          toca('Subraya la oración que dice que Julia **no** está en casa.', [2], ['Julia is at the park.', 'Is she at home?', "No, she isn't.", 'Her brother is at home.'],
            'Busca una respuesta y mira qué pregunta tiene justo antes.', '«No, she isn\'t» responde a «Is she at home?».')],
        ['Paso a paso: leer una presentación',
          mira('Una presentación suele hablar de **alguien distinto en cada párrafo**. El comienzo dice de quién.', [['Hi! I am Daniela.', 'I am from Montería.'], ['This is my coach.', 'Her name is Elena.'], ['Pablo is my cousin.', 'He is very friendly.'], ['Those two girls are sisters.', 'They are great at football.']], [
            ['«Hi» es otra forma de decir hola. «I am»: habla quien escribe, Daniela.', [0], { 0: 'Daniela' }],
            ['«This is my coach»: ahora presenta a su entrenadora.', [2], { 1: 'entrenadora' }],
            ['«Pablo is my cousin»: este habla de su primo, que es amable.', [4, 5], { 2: 'primo' }],
            ['«Those two girls are sisters»: este párrafo habla de dos hermanas.', [6], { 3: 'hermanas' }],
            ['No hace falta traducir todo: busca el nombre o la palabra de persona.', [0, 2, 4, 6]],
          ], 'Para saber de quién habla un párrafo, mira su comienzo: ahí suele estar la persona.'),
          margen('Pon de quién habla cada párrafo.', ['la mamá', 'el perro', 'dos primos'], [2, 0, 1],
            ['Pablo and Andrés are cousins. They are quiet.', 'This is my mother. She is a baker.', 'My dog is Max. He is very big.'],
            'En cada párrafo busca la palabra de persona o de animal.', '«Cousins» son primos, «mother» es mamá y «dog», perro.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Hay frases que el texto **dice**, otras que **se deducen** y otras que **no aparecen**.', [['Mr. Rojas is a driver.', 'Today he is at home.'], 'He is a driver.', 'He is not at work today.', 'He is tall.'], [
            ['Primero lee el texto: Rojas es conductor y hoy está en casa.', [0, 1], { 0: 'texto' }],
            ['«He is a driver» está escrito casi igual: el texto lo dice.', [2], { 1: 'lo dice' }],
            ['«He is not at work today»: hoy no está trabajando. Eso no está escrito.', [3]],
            ['Pero si hoy está en casa, no está en el trabajo: se deduce.', [1, 3], { 2: 'se deduce' }],
            ['«He is tall», él es alto: nada habla de su estatura. No aparece.', [4], { 3: 'no aparece' }],
            ['Que algo sea posible no basta: tiene que salir del texto.', [4]],
          ], 'Lo dice: está escrito. Se deduce: sale de pensar con las pistas. No aparece: no se habla de eso.'),
          mira('Palabras que sirven para estas frases: **hijos**, **gemelos** y **tiene**.', [['son', 'daughter', 'child'], ['twins', 'married'], ['has', 'not']], [
            ['«Son», que suena «san», es hijo, y «daughter», hija.', [0, 1]],
            ['«Sons» son hijos varones. «Child» es niño o niña.', [0, 2]],
            ['«Twins» son gemelos o mellizos: hermanos que nacen en el mismo parto.', [3]],
            ['«Has» es tiene: «Elena has a dog», Elena tiene un perro.', [5]],
            ['«Not» niega: «not married» quiere decir que no está casado.', [4, 6]],
          ], 'son hijo, daughter hija, child niño, twins gemelos, married casado, has tiene, not niega.'),
          margen('«Julia is my sister. She is five (5) years old.» Pon qué pasa con cada frase.', ['lo dice', 'no aparece', 'se deduce'], [2, 1, 0],
            ['Julia is a child.', 'Julia is quiet.', 'Julia is my sister.'], 'Busca cada idea en el texto; si no está, piensa qué se sabe por la edad.',
            'Con cinco años es una niña; de si es callada no se dice nada; que es mi hermana está escrito.')],
        ['Errores que quitan puntos',
          mira('Antes del examen, mira los **errores** más comunes. Se tacha lo malo y queda lo bueno.', [['I is ready.', 'I am ready.'], ['Is happy.', 'He is happy.'], ['I have nine years.', 'I am nine years old.'], ['They are talls.', 'They are tall.']], [
            ['Con «I» nunca va «is»: se dice «I am ready».', [1], null, [0]],
            ['No quites el sujeto: para decir él es feliz hace falta «He».', [3], null, [2]],
            ['La edad no usa «have», que es tener: usa «to be».', [5], null, [4]],
            ['«Tall» no lleva «s», aunque sean varias personas.', [7], null, [6]],
            ['Revisa siempre tres cosas: sujeto, forma del verbo y palabra que describe.', [1, 3, 5, 7]],
          ], 'I va con am, el sujeto no se quita, la edad va con to be y las descripciones no llevan s.'),
          mira('Tres errores al **negar**, **preguntar** y **contestar**.', [['He not is here.', 'He is not here.'], ['Tomás is sad?', 'Is Tomás sad?'], ["Yes, he's.", 'Yes, he is.']], [
            ['«Not» va después de «is», nunca antes.', [1], null, [0]],
            ['En la pregunta, «Is» va primero: «Is Tomás sad?».', [3], null, [2]],
            ['La respuesta corta con «yes» no se junta: va completa.', [5], null, [4]],
            ['La respuesta con «no» sí se puede juntar: «No, he isn\'t».', [5]],
          ], 'El «not» va después del verbo, la pregunta empieza con él y «Yes, he is» va completo.'),
          toca('Toca las oraciones que están **bien escritas**.', [1, 3], ['We is cousins.', 'She is not ready.', 'I have ten (10) years.', 'Are they at work?'],
            'Revisa el verbo de cada una con su sujeto, y la edad.', 'Con we va are, y la edad se dice con to be, no con have.')],
      ],
    },
    practica: {
      'Desde cero: las personas': ['en-parejas'],
      'Paso a paso: de nombre a pronombre': ['en-hueco'],
      'Paso a paso: elegir am, is o are': ['en-hueco', 'en-arma'],
      'Paso a paso: cómo es y cómo está': ['en-imagen', 'en-arma'],
      'Paso a paso: de quién es': ['en-arma'],
      'Decir que no': ['en-arma'],
      'Paso a paso: pregunta y respuesta corta': ['en-dialogo'],
      'Paso a paso: encontrar una oración': ['en-lee'],
      'Paso a paso: leer una presentación': ['en-arma'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Personas y pronombres, am, is y are, descripciones, posesivos, negar, preguntar y leer presentaciones.',
  });

  // ================================================================================================ 2 · Numbers, time and days
  xpDetalla('icf-en-base-2', {
    antes: [
      ['Desde cero: contar del 0 al 12',
        mDib(bolitas, 'Empecemos desde cero: **contar**. Cada número tiene su palabra en inglés.', { n: 0, w: '' }, [
          ['«Zero» quiere decir cero. Suena «zírou», con la «z» zumbada.', { n: 0, w: 'zero' }],
          ['«One, two, three» son uno, dos y tres: «uán», «tu», «zri».', { n: 3, w: 'one, two, three' }],
          ['«Four, five, six» son cuatro, cinco y seis: «for», «fáiv», «siks».', { n: 6, w: 'four, five, six' }],
          ['«Seven, eight, nine» son siete, ocho y nueve: «séven», «éit», «náin».', { n: 9, w: 'seven, eight, nine' }],
          ['«Ten» es diez, «eleven» es once y «twelve», doce.', { n: 12, w: 'ten, eleven, twelve' }],
        ], 'Del 0 al 12 cada número tiene palabra propia: hay que aprenderlas una por una.'),
        hDib(bolitas, 'Mueve el control hasta que haya **eight** bolitas.', { n: 0, w: '' }, { n: 8 },
          [{ k: 'n', min: 0, max: 12, paso: 1, et: 'cantidad' }], 200, 'Cuenta en inglés desde «one» hasta la palabra pedida.', '«Eight» es ocho.'),
        margen('Pon al margen la cifra de cada palabra.', ['4', '11', '2', '9'], [2, 3, 0, 1], ['two', 'nine', 'four', 'eleven'],
          'Recita en orden desde «one» y cuenta con los dedos.', 'Two 2, nine 9, four 4 y eleven 11.')],
    ],
    previo: {
      'Días y meses': [
        ['Desde cero: la semana',
          mira('«Day» es **día** y «week», **semana**. Una semana tiene siete días.', [['Monday', 'Tuesday'], ['Wednesday', 'Thursday', 'Friday'], ['Saturday', 'Sunday'], ['today', 'tomorrow']], [
            ['«Monday» es lunes y suena «mándei». «Tuesday» es martes: «tiúsdei».', [0, 1], { 0: 'inicio' }],
            ['«Wednesday» es miércoles: suena «uénsdei», sin la primera «d».', [2]],
            ['«Thursday» es jueves, «zérsdei», y «Friday» es viernes, «fráidei».', [3, 4]],
            ['«Saturday» es sábado y «Sunday», domingo.', [5, 6], { 2: 'descanso' }],
            ['Sábado y domingo forman el fin de semana.', [5, 6]],
            ['«Today» es hoy y «tomorrow», mañana, o sea el día siguiente.', [7, 8]],
          ], 'La semana va de Monday a Sunday; today es hoy y tomorrow es mañana.'),
          toca('Toca los días del **fin de semana**.', [0, 2], ['Sunday', 'Friday', 'Saturday', 'Monday'],
            'Son los dos días en que casi no hay colegio.', 'Saturday es sábado y Sunday, domingo.')],
      ],
      'Desde cero: los números': [
        ['Paso a paso: del 13 al 19',
          mDib(bloques, 'Una **barra** vale diez y un **cuadrito**, uno. Así se ven los números del 13 al 19.', { d: 1, u: 0, w: 'ten' }, [
            ['Del 13 al 19 las palabras terminan en «teen», que suena «tin» largo.', { u: 3, w: 'thirteen' }],
            ['«Thirteen» es trece: viene de «three», tres, más «teen».', { u: 3, w: 'thirteen' }],
            ['«Fourteen» es catorce y «fifteen», quince: cinco es «five», pero aquí «fif».', { u: 5, w: 'fifteen' }],
            ['«Sixteen» es dieciséis y «seventeen», diecisiete.', { u: 7, w: 'seventeen' }],
            ['«Eighteen» es dieciocho y «nineteen», diecinueve.', { u: 9, w: 'nineteen' }],
            ['Siempre es una barra de diez y algo más: eso dice «teen».', { u: 4, w: 'fourteen' }],
          ], 'Del 13 al 19: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen y nineteen.'),
          margen('Pon al margen la cifra de cada palabra.', ['13', '18', '15', '17'], [1, 2, 3, 0], ['eighteen', 'fifteen', 'seventeen', 'thirteen'],
            'Quita «teen» y reconoce el número que queda.', 'Eighteen 18, fifteen 15, seventeen 17 y thirteen 13.')],
        ['Paso a paso: las decenas',
          mDib(bloques, 'Las **decenas** son grupos de diez: aquí son solo barras.', { d: 1, u: 0, w: 'ten' }, [
            ['Las decenas casi siempre terminan en «ty», que suena «ti» corto.', { d: 2, w: 'twenty' }],
            ['«Twenty» es veinte y «thirty», treinta: «tuénti» y «zérti».', { d: 3, w: 'thirty' }],
            ['«Forty» es cuarenta, sin la «u» de «four». «Fifty» es cincuenta.', { d: 5, w: 'fifty' }],
            ['«Sixty» es sesenta y «seventy», setenta.', { d: 7, w: 'seventy' }],
            ['«Eighty» es ochenta y «ninety», noventa.', { d: 9, w: 'ninety' }],
            ['Diez barras son «one hundred», que quiere decir cien.', { d: 10, w: 'one hundred' }],
          ], 'Las decenas son twenty, thirty, forty, fifty, sixty, seventy, eighty y ninety; cien es one hundred.'),
          hDib(bloques, 'Mueve las barras hasta formar **forty**.', { d: 0, u: 0, w: '' }, { d: 4 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }], 210, '«Forty» se parece a «four».', '«Forty» es cuarenta: son cuatro decenas.')],
      ],
      'La hora': [
        ['Desde cero: leer el reloj',
          mDib(reloj, 'Antes de decir la hora en inglés, miremos bien un **reloj**.', { h: 1, m: 0, r: '' }, [
            ['El reloj tiene dos agujas: la corta marca la hora.', { h: 2, r: 'hour = hora' }],
            ['La larga marca los minutos. «It\'s two» quiere decir son las dos.', { h: 2, r: "It's two" }],
            ['«O\'clock» es en punto: la aguja larga está arriba, en el 12.', { h: 5, r: "five o'clock" }],
            ['Una vuelta completa de la aguja larga son sesenta minutos.', { h: 6, r: '60 minutos' }],
            ['«Half» es la mitad: media vuelta, treinta minutos, aguja en el 6.', { m: 30, r: 'half = 30 minutos' }],
            ['«Quarter» es un cuarto: quince minutos, con la aguja en el 3.', { m: 15, r: 'quarter = 15 minutos' }],
          ], "O'clock es en punto, half son 30 minutos y quarter son 15.", 184),
          hDib(reloj, "Marca en el reloj **eleven o'clock**.", { h: 3, m: 30, r: '' }, { h: 11, m: 0 }, AGUJAS, 262,
            "«O'clock» dice dónde va la aguja larga.", "«Eleven o'clock» son las 11 en punto.", hora)],
      ],
      'In, on, at': [
        ['Paso a paso: las palabras de un horario',
          mira('Un **horario** es el aviso que dice cuándo se puede ir. Usa estas palabras.', [['open', 'closed'], ['starts', 'finishes'], ['class', 'office', 'holidays'], ['visit', 'call', 'bring']], [
            ['«Open» es abierto o abrir, y «closed», cerrado.', [0, 1]],
            ['«Starts» quiere decir empieza y «finishes», termina.', [2, 3]],
            ['«Class» es clase, «office» es oficina y «holidays», vacaciones.', [4, 5, 6]],
            ['«Visit» es visitar, «call» es llamar y «bring», traer.', [7, 8, 9]],
            ['«You can» es puedes: «You can visit» quiere decir puedes visitar.', [7]],
          ], 'open es abierto, closed cerrado, starts empieza, finishes termina y holidays son vacaciones.'),
          mira('Un **club** donde se hace deporte usa además estas.', [['door', 'café', 'shop'], ['swimming', 'football', 'dance'], ['coach', 'players', 'members', 'visitors'], ['water', 'towel', 'cap'], ['ticket', 'costs']], [
            ['«Door» es puerta, «café» es cafetería y «shop», tienda.', [0, 1, 2]],
            ['«Swimming» es natación, «football» es fútbol y «dance», baile.', [3, 4, 5]],
            ['«Coach» es entrenador o entrenadora y «players», jugadores.', [6, 7]],
            ['«Members» son los socios y «visitors», los visitantes.', [8, 9]],
            ['«Water» es agua, «towel» es toalla y «cap», gorro o gorra.', [10, 11, 12]],
            ['«Ticket» es boleta y «costs», cuesta: sirven para hablar de precios.', [13, 14]],
          ], 'swimming natación, dance baile, coach entrenador, players jugadores, visitors visitantes.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['cerrado', 'vacaciones', 'empieza', 'toalla'], [2, 3, 0, 1], ['starts', 'towel', 'closed', 'holidays'],
            'Una habla de la hora de inicio, otra de un descanso largo.', 'Starts empieza, towel toalla, closed cerrado y holidays vacaciones.')],
      ],
    },
    luego: {
      'Desde cero: los números': [
        ['Paso a paso: armar un número de dos cifras',
          mDib(bloques, 'Juntemos decenas y unidades para decir **cualquier número** hasta 99.', { d: 2, u: 0, w: 'twenty' }, [
            ['Para el 23 se dice primero la decena, «twenty», y luego «three».', { u: 3, w: 'twenty-three' }],
            ['Entre las dos palabras va un guion, que las une en un solo número.', { u: 4, w: 'twenty-four' }],
            ['En el 58, la decena es «fifty» y la unidad, «eight».', { d: 5, u: 8, w: 'fifty-eight' }],
            ['En el 36, se junta «thirty» con «six».', { d: 3, u: 6, w: 'thirty-six' }],
            ['Al revés: «ninety-four» son nueve barras y cuatro cuadritos, 94.', { d: 9, u: 4, w: 'ninety-four' }],
            ['Del 13 al 19 no hay guion: son una sola palabra.', { d: 1, u: 6, w: 'sixteen' }],
          ], 'Primero la decena terminada en -ty y luego la unidad, unidas con un guion.'),
          hDib(bloques, 'Arma con barras y cuadritos el número **sixty-two**.', { d: 0, u: 0, w: '' }, { d: 6, u: 2 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }], 262,
            'La primera palabra manda las barras y la segunda, los cuadritos.', '«Sixty-two» son 6 decenas y 2 unidades: 62.'),
          margen('Pon al margen cada número en cifras.', ['27', '72', '51'], [1, 2, 0], ['seventy-two', 'fifty-one', 'twenty-seven'],
            'La palabra antes del guion son las decenas.', 'Seventy-two 72, fifty-one 51 y twenty-seven 27.')],
      ],
      'La hora': [
        ['Paso a paso: past y to',
          mDib(reloj, 'Cuando no es en punto, se usan **past** (pasadas) y **to** (para).', { h: 6, m: 0, r: "six o'clock" }, [
            ['«Past» es pasadas: «half past six» son las seis y media.', { m: 30, r: 'half past six' }],
            ['El orden es al revés: primero los minutos y después la hora.', { m: 30, r: 'minutos + past + hora' }],
            ['«Quarter past eleven»: pasó un cuarto de hora de las once, 11:15.', { h: 11, m: 15, r: 'quarter past eleven' }],
            ['Con otros minutos igual: «five past two» son las 2:05.', { h: 2, m: 5, r: 'five past two' }],
            ['«To» es para: «quarter to five» es un cuarto para las cinco, 4:45.', { h: 4, m: 45, r: 'quarter to five' }],
            ['Con «to», la aguja corta todavía no llega a la hora nombrada.', { h: 4, m: 45, r: 'aún no son las 5' }],
          ], 'Past cuenta minutos después de la hora nombrada; to, los minutos que faltan para ella.', 184),
          hDib(reloj, 'Marca en el reloj **half past ten**.', { h: 12, m: 0, r: '' }, { h: 10, m: 30 }, AGUJAS, 262,
            'La palabra antes de «past» da los minutos; la de después, la hora.', '«Half past ten» son las 10:30.', hora),
          hDib(reloj, 'Ahora con «to»: marca **quarter to eight**.', { h: 12, m: 0, r: '' }, { h: 7, m: 45 }, AGUJAS, 262,
            'Todavía no son las ocho: faltan quince minutos.', '«Quarter to eight» son las 7:45.', hora)],
      ],
      'Días y meses': [
        ['Paso a paso: los doce meses',
          mira('«Month» es **mes** y «year», **año**. Un año tiene doce meses.', [['January', 'February', 'March'], ['April', 'May', 'June'], ['July', 'August', 'September'], ['October', 'November', 'December']], [
            ['Enero, febrero y marzo: «January», «February» y «March».', [0, 1, 2]],
            ['«January» suena «yánueri» y «February», «fébrueri».', [0, 1]],
            ['Abril, mayo y junio: «April», «May» y «June», que suena «yun».', [3, 4, 5]],
            ['Julio es «July», que suena «yulái», y agosto, «August».', [6, 7]],
            ['Septiembre y octubre son «September» y «October».', [8, 9]],
            ['Noviembre y diciembre son «November» y «December».', [10, 11]],
            ['Todos se escriben con mayúscula, aunque vayan en medio de la oración.', [0, 3, 6, 9]],
          ], 'Los meses se parecen a los nuestros, de January a December, y llevan mayúscula.'),
          margen('Pon al margen qué mes es.', ['junio', 'enero', 'agosto', 'marzo'], [2, 3, 0, 1], ['August', 'March', 'June', 'January'],
            'Compara las primeras letras con el nombre en español.', 'August agosto, March marzo, June junio y January enero.')],
        ['Paso a paso: ¿día, mes u hora?',
          mira('Con una **pista** en la palabra sabes si es un día, un mes o una hora.', ['Thursday', 'April', 'half past nine', "two o'clock", 'June'], [
            ['Primera pista: si termina en «day», es un día de la semana.', [0], { 0: 'día' }],
            ['Segunda: si es uno de los doce nombres, como «April», es un mes.', [1], { 1: 'mes' }],
            ['Tercera: si dice «half» o «past», habla del reloj: es una hora.', [2], { 2: 'hora' }],
            ['Cuarta: «o\'clock» es en punto, así que también es una hora.', [3], { 3: 'hora' }],
            ['Quinta: «June» no termina en «day» ni habla del reloj: es mes.', [4], { 4: 'mes' }],
          ], 'Termina en -day: día. Nombre del calendario: mes. Past, half u o\'clock: hora.'),
          margen('¿Qué es cada una?', ['mes', 'hora', 'día'], [2, 1, 0], ['Saturday', 'quarter past one', 'November'],
            'Busca «day», o las palabras del reloj.', 'Saturday es un día, quarter past one una hora y November un mes.')],
      ],
      'In, on, at': [
        ['Paso a paso: elegir on, at, in y from',
          mira('Para llenar el hueco, mira **lo que viene después**: un día, una hora, un mes o una pareja.', [['The party is', 'on', 'Thursday.'], ['The film starts', 'at', "two o'clock."], ['My birthday is', 'in', 'June.'], ['I study', 'from', 'Monday to Wednesday.']], [
            ['«Party» es fiesta. Después viene un día: va «on».', [1, 2]],
            ['«Film» es película. Después viene una hora: va «at».', [4, 5]],
            ['«Birthday» es cumpleaños. Después viene un mes: va «in».', [7, 8]],
            ['«I study» es yo estudio. Si más adelante hay «to», va «from».', [10, 11]],
            ['«From … to …» quiere decir desde … y hasta.', [10, 11]],
            ['«Of» quiere decir de, y no sirve para decir cuándo.', [2, 5, 8]],
          ], 'Día: on. Hora: at. Mes: in. Desde y hasta: from … to.'),
          xpHaz('fichas', 'Completa: ___ April, ___ half past one y ___ Wednesday to Friday.', { slots: [{ x: 60, y: 46, w: 90, et: 'April' }, { x: 170, y: 46, w: 100, et: 'half past one' }, { x: 280, y: 46, w: 100, et: '… to Friday' }], fichas: ['on', 'at', 'from', 'in'], meta: ['in', 'at', 'from'], alto: 96, pista: 'Mira si es un mes, una hora o una pareja con «to».' },
            'Mes con in, hora con at y la pareja con from … to.')],
        ['Paso a paso: la parte del día',
          mDib(dia, 'El día se parte en **momentos**. Sigue al sol.', { p: 0, r: '' }, [
            ['«Morning» es la mañana, hasta el mediodía: «in the morning».', { p: 0, r: 'la mañana' }],
            ['«Afternoon» es la tarde, después del mediodía.', { p: 1, r: 'la tarde' }],
            ['«Evening» es el final de la tarde y el comienzo de la noche.', { p: 2, r: 'al anochecer' }],
            ['«Night» es la noche. Aquí no se usa «in»: «at night».', { p: 3, r: 'la noche' }],
            ['«A.m.» marca las horas de antes del mediodía.', { p: 0, r: 'a.m.: antes del mediodía' }],
            ['«P.m.» marca las de después: «2 p.m.» son las dos de la tarde.', { p: 1, r: 'p.m.: después del mediodía' }],
          ], 'In the morning, in the afternoon, in the evening y at night.'),
          mira('Para saber **cuándo** pasa algo, halla la actividad y su palabra de tiempo.', ['The shop opens at nine in the morning.', 'The chess class is in the afternoon.', 'On Wednesday evening there is a film.'], [
            ['«The shop opens» es la tienda abre: a las nueve de la mañana.', [0], { 0: 'mañana' }],
            ['«Chess» es ajedrez: la clase de ajedrez es por la tarde.', [1], { 1: 'tarde' }],
            ['«Wednesday evening» es el miércoles al anochecer.', [2], { 2: 'anochecer' }],
            ['«There is» quiere decir hay: ese miércoles hay una película.', [2]],
            ['Primero encuentra la actividad y después «morning», «afternoon» o «evening».', [0, 1, 2]],
          ], 'Busca la actividad y lee la palabra de tiempo que la acompaña.'),
          margen('¿En qué parte del día cae cada hora?', ['in the evening', 'in the morning', 'in the afternoon'], [1, 0, 2], ['8 a.m.', '7 p.m.', '3 p.m.'],
            'Mira primero si es a.m. o p.m. y después el número.', '8 a.m. es de mañana, 7 p.m. al anochecer y 3 p.m. de tarde.')],
      ],
      'Más difícil: -teen o -ty': [
        ['Paso a paso: cuánto cuesta',
          mira('Para leer un **precio** hay que saber quién paga y cuánto.', ['A ticket costs twenty thousand pesos.', 'Children pay twelve thousand.', 'The museum is free on Sunday.', 'Students pay ten thousand a month.', 'The first visit is free.'], [
            ['«Ticket» es boleta y «costs», cuesta: veinte mil pesos.', [0]],
            ['«Pay» es pagar. «Children» son los niños: pagan doce mil.', [1]],
            ['«Free» es gratis: el museo es gratis el domingo.', [2]],
            ['«Students» son estudiantes y «month», mes: pagan diez mil al mes.', [3]],
            ['«First» quiere decir primero o primera: la primera visita es gratis.', [4]],
            ['Para saber cuánto paga un grupo, busca su nombre y el verbo «pay».', [1]],
          ], 'costs cuesta, pay pagar, free gratis, thousand mil. Busca primero quién paga.'),
          toca('Subraya la oración que dice cuánto pagan los **jugadores**.', [2], ['A uniform costs eighteen thousand.', 'Adults pay fifteen thousand.', 'Players pay nine thousand.', 'The water is free.'],
            'Busca la palabra que significa jugadores.', '«Players» son los jugadores: pagan nueve mil.')],
        ['Paso a paso: ¿dónde está la respuesta?',
          mira('Cada pregunta se responde en **un párrafo**, o en ninguno.', ['The library opens on Monday.', 'Readers are between eight and twelve years old.', 'Guests pay five thousand pesos.'], [
            ['«Library» es biblioteca. Si preguntan cuándo abre, mira días y horas.', [0], { 0: 'cuándo' }],
            ['«Readers» son lectores y «between», entre: aquí está la edad.', [1], { 1: 'edad' }],
            ['«Guests» son invitados. Si preguntan cuánto se paga, busca «pay».', [2], { 2: 'cuánto' }],
            ['Si preguntan dónde queda, busca un lugar. Ningún párrafo lo dice.', [0, 1, 2]],
            ['Entonces la respuesta es que no está: no se inventa.', []],
          ], 'Escoge la palabra clave de la pregunta y búscala; si ningún párrafo responde, no está.'),
          margen('Pon qué pregunta responde cada párrafo.', ['¿cuánto vale?', '¿qué edad?', '¿cuándo es?'], [2, 0, 1],
            ['The painting (pintura) class is on Tuesday.', 'It costs ten thousand pesos.', 'It is for (para) children between six and nine.'],
            'Busca un día, un precio o unas edades.', 'El día responde cuándo, los pesos cuánto y «between» la edad.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes con números, horas y fechas.', [['in Friday', 'on Friday'], ['at March', 'in March'], ['half past nine = 8:30', 'half past nine = 9:30'], ['thirteen = 30', 'thirteen = 13'], ['monday', 'Monday']], [
            ['Con un día va «on», no «in»: «on Friday».', [1], null, [0]],
            ['Con un mes va «in», no «at»: «in March».', [3], null, [2]],
            ['«Half past nine» ya pasó las nueve: son las 9:30.', [5], null, [4]],
            ['«Thirteen» es 13; para treinta se dice «thirty».', [7], null, [6]],
            ['Los días van siempre con mayúscula: «Monday».', [9], null, [8]],
          ], 'On con días, in con meses, past es después, -teen no es -ty y los días llevan mayúscula.'),
          toca('Toca lo que está **bien escrito**.', [1, 3], ['on August', "at five o'clock", 'in Saturday', 'in September'],
            'Mira en cada uno si es un mes, una hora o un día.', 'La hora va con at y el mes con in; un día pide on.')],
      ],
    },
    practica: {
      'Paso a paso: las decenas': ['en-parejas'],
      'Paso a paso: armar un número de dos cifras': ['en-arma'],
      'Desde cero: leer el reloj': ['en-imagen'],
      'Paso a paso: past y to': ['en-hueco', 'en-arma'],
      'Desde cero: la semana': ['en-arma'],
      'Paso a paso: ¿día, mes u hora?': ['en-arma'],
      'Paso a paso: elegir on, at, in y from': ['en-hueco'],
      'Paso a paso: la parte del día': ['en-arma'],
      'Paso a paso: cuánto cuesta': ['en-dialogo'],
      'Paso a paso: ¿dónde está la respuesta?': ['en-lee'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Números, reloj, días, meses, on, at e in, partes del día, precios y cómo buscar una respuesta.',
  });

  // ============================================================================================================== 3 · My world
  xpDetalla('icf-en-base-3', {
    antes: [
      ['Desde cero: las cosas que te rodean',
        mira('Empecemos desde cero, con los **nombres** de las cosas que ves cada día.', [['table', 'chair', 'bed'], ['door', 'window', 'wall'], ['clock', 'lamp', 'piano'], ['book', 'ball', 'box']], [
          ['«Table» es mesa, «chair» es silla y «bed», cama.', [0, 1, 2]],
          ['«Door» es puerta, «window» es ventana y «wall», pared.', [3, 4, 5]],
          ['«Clock» es reloj de pared, «lamp» es lámpara y «piano», piano.', [6, 7, 8]],
          ['«Book» es libro, «ball» es balón y «box», caja.', [9, 10, 11]],
          ['«This is a chair» quiere decir esto es una silla.', [1]],
          ['«The» es el o la: «the door» es la puerta.', [3]],
        ], 'table es mesa, chair silla, bed cama, door puerta, window ventana, wall pared y box caja.'),
        mira('Ahora cosas que **llevas** o tienes en casa.', [['bag', 'keys', 'shoes'], ['egg', 'apple', 'umbrella'], ['cat', 'plants', 'desk']], [
          ['«Bag» es bolso o maleta, «keys» son llaves y «shoes», zapatos.', [0, 1, 2]],
          ['«Egg» es huevo y «apple», manzana.', [3, 4]],
          ['«Umbrella», que suena «ambréla», es paraguas o sombrilla.', [5]],
          ['«Cat» es gato y «plants» son plantas.', [6, 7]],
          ['«Desk» es escritorio o pupitre: una mesa para estudiar.', [8]],
        ], 'bag es bolso, keys llaves, shoes zapatos, egg huevo, umbrella paraguas y desk escritorio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['cama', 'pared', 'silla', 'ventana'], [3, 0, 1, 2], ['window', 'bed', 'wall', 'chair'],
          'Dos son para descansar el cuerpo y dos son partes de un cuarto.', 'Window ventana, bed cama, wall pared y chair silla.')],
      ['Desde cero: la familia',
        mira('«Family» es **familia**. Cada persona tiene su palabra.', [['mother', 'father', 'parents'], ['sister', 'brother', 'little'], ['grandmother', 'grandfather', 'uncle'], ['live', 'with', 'people']], [
          ['«Mother» es mamá, «father» es papá y «parents», los dos juntos.', [0, 1, 2]],
          ['«Sister» es hermana y «brother», hermano.', [3, 4]],
          ['«Little» es pequeño: «my little brother», mi hermanito.', [5, 4]],
          ['«Grandmother» es abuela y «grandfather», abuelo.', [6, 7]],
          ['«Uncle», que suena «ánkol», es tío. La tía es «aunt».', [8]],
          ['«I live with my uncle» es: vivo con mi tío.', [9, 10, 8]],
          ['«People» quiere decir personas: en una casa viven varias.', [11]],
        ], 'mother, father, parents, sister, brother, grandmother, grandfather, uncle; live vivir y with con.'),
        toca('Toca las palabras que nombran a una **mujer**.', [1, 3], ['grandfather', 'sister', 'uncle', 'grandmother'],
          'Piensa quién es cada persona en una familia.', 'Sister es hermana y grandmother, abuela.')],
    ],
    luego: {
      'Desde cero: tu gente y tu casa': [
        ['Paso a paso: dentro de la casa',
          mDib(casa, '«House» es **casa**. Cada cuarto, o «room», tiene su nombre.', { c: -1, r: '' }, [
            ['«Bedroom» es la habitación: el cuarto donde está la cama.', { c: 0, r: 'habitación' }],
            ['«Bathroom» es el baño, donde te bañas.', { c: 1, r: 'baño' }],
            ['«Living room» es la sala, donde la familia se sienta a charlar.', { c: 2, r: 'sala' }],
            ['«Kitchen» es la cocina. Ahí se prepara la «food», la comida.', { c: 3, r: 'cocina' }],
            ['«Garden» es el jardín, con «flowers», flores, y un «tree», árbol.', { c: 4, r: 'jardín' }],
            ['«Garage» es el garaje, donde se guarda el carro.', { c: 5, r: 'garaje' }],
          ], 'bedroom habitación, bathroom baño, living room sala, kitchen cocina, garden jardín.', 196),
          hDib(casa, 'Mueve la luz hasta el cuarto donde se **cocina**.', { c: 0, r: '' }, { c: 3 },
            [{ k: 'c', min: 0, max: 5, paso: 1, et: 'cuarto' }], 240, 'Recuerda el nombre del cuarto de la comida.', 'La comida se prepara en la «kitchen».'),
          margen('Pon al margen qué parte de la casa es.', ['sala', 'jardín', 'habitación'], [2, 0, 1], ['bedroom', 'living room', 'garden'],
            'Una tiene cama, otra sillones y otra flores.', 'Bedroom habitación, living room sala y garden jardín.')],
        ['Paso a paso: en la calle',
          mira('Fuera de la casa está la «street», la **calle**, con sus lugares.', [['street', 'near', 'opposite'], ['bakery', 'drugstore'], ['park', 'school', 'hospital'], ['bank', 'market', 'cinema', 'library']], [
            ['«Bakery» es panadería: allí venden «bread», que es pan.', [3]],
            ['«Drugstore» es droguería: allí venden «medicine», o sea remedios.', [4]],
            ['«Park» es parque, «school» es colegio y «hospital», hospital.', [5, 6, 7]],
            ['«Bank» es banco, «market» es mercado y «cinema», cine.', [8, 9, 10]],
            ['«Library» es biblioteca. No es una librería.', [11]],
            ['«Near» es cerca y «opposite», enfrente: «opposite the bank».', [1, 2]],
            ['En una tienda uno compra, que en inglés es «buy»: «buy bread».', [3]],
          ], 'bakery panadería, drugstore droguería, library biblioteca, near cerca y opposite enfrente.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['biblioteca', 'panadería', 'enfrente', 'droguería'], [3, 2, 0, 1], ['drugstore', 'opposite', 'library', 'bakery'],
            'Dos son tiendas, una es un lugar de libros y otra dice dónde.', 'Drugstore droguería, opposite enfrente, library biblioteca y bakery panadería.')],
        ['Paso a paso: ¿familia, casa o calle?',
          mira('Para ordenar una palabra, hazte **tres preguntas** en este orden.', ['grandfather', 'living room', 'bank', 'brother', 'garage', 'cinema'], [
            ['¿Es una persona de tu hogar? Abuelo: va en familia.', [0], { 0: 'familia' }],
            ['¿Es una parte de la casa? La sala: va en casa.', [1], { 1: 'casa' }],
            ['¿Es un lugar de afuera? El banco: va en calle.', [2], { 2: 'calle' }],
            ['«Brother» es hermano: una persona, así que es familia.', [3], { 3: 'familia' }],
            ['«Garage» es el garaje: un espacio de la casa.', [4], { 4: 'casa' }],
            ['«Cinema» es el cine: un lugar de la calle.', [5], { 5: 'calle' }],
          ], 'Persona: familia. Cuarto o espacio del hogar: casa. Tienda o lugar de afuera: calle.'),
          margen('¿A qué grupo va cada palabra?', ['calle', 'casa', 'familia'], [0, 2, 1], ['market', 'uncle', 'garden'],
            'Primero piensa qué quiere decir cada una.', 'Market es de la calle, uncle de la familia y garden de la casa.')],
        ['Paso a paso: él, ella y ellos',
          mira('Un **pronombre** reemplaza a algo ya nombrado: «he» él, «she» ella, «they» ellos.', [['My uncle is a driver.', 'He is in his car.'], ['My aunt is a nurse.', 'She is very happy.'], ['The keys are old.', 'They are in my bag.'], ['cook', 'restaurant', 'ill', 'go', 'when']], [
            ['Mi tío es conductor. «He» es él: señala a mi tío.', [0, 1], { 0: 'he: uncle' }],
            ['«Nurse» es enfermera. «She» señala a mi tía, la única mujer.', [2, 3], { 1: 'she: aunt' }],
            ['«The keys» son las llaves, varias cosas: por eso «they».', [4, 5], { 2: 'they: keys' }],
            ['«Cook» es cocinero. Como verbo, «to cook» es cocinar.', [6]],
            ['«Restaurant» es restaurante y «ill», que suena «il», enfermo.', [7, 8]],
            ['«Go» quiere decir ir y «when», cuando.', [9, 10]],
          ], 'He señala a un hombre, she a una mujer y they a varias personas o cosas.'),
          margen('«My grandfather is at home. The books are new. My sister is little.» ¿A quién señala cada pronombre?', ['sister', 'grandfather', 'books'], [2, 1, 0], ['they', 'he', 'she'],
            'Uno pide varios, otro un hombre y otro una mujer.', 'They son los libros, he es el abuelo y she, la hermana.')],
      ],
      'A, an y el plural': [
        ['Paso a paso: uno o varios',
          mira('«Singular» es **uno** y «plural», **varios**. En inglés se nota en la palabra.', [['a bank', 'an egg'], ['a nurse', 'an engineer'], ['two beds', 'three boxes'], ['one child', 'two children'], ['any']], [
            ['«A» y «an» quieren decir un o una: van solo con uno.', [0, 1]],
            ['Antes de un sonido de vocal va «an»; antes de consonante, «a».', [1, 0]],
            ['Con oficios igual: «a nurse» y «an engineer», un ingeniero.', [2, 3]],
            ['Si son varios se añade «s» y se quita la «a».', [4]],
            ['«Box» termina en «x» y recibe «es»: «three boxes».', [5]],
            ['Unas pocas cambian: «child», niño, en plural es «children».', [6, 7]],
            ['«Any» quiere decir ningún cuando se niega: pronto lo verás.', [8]],
          ], 'A y an solo para uno; an antes de sonido de vocal; plural con -s o -es.'),
          xpHaz('fichas', 'Pon cada palabra en su lugar. «Orange» quiere decir naranja.', { slots: [{ x: 60, y: 46, w: 100, et: 'a …' }, { x: 170, y: 46, w: 100, et: 'an …' }, { x: 280, y: 46, w: 100, et: 'two …' }], fichas: ['shoes', 'cinema', 'orange'], meta: ['cinema', 'orange', 'shoes'], alto: 96, pista: 'Mira cuál está en plural y cuál empieza con vocal.' },
            '«A cinema», «an orange» y «two shoes».')],
      ],
      'There is, there are': [
        ['Paso a paso: contar lo que hay',
          mira('Para decir que **hay** algo, primero cuenta: ¿es uno o son varios?', [['There is', 'a ball.'], ['There are', 'four chairs.'], ['There is', 'an apple.'], ["There aren't", 'any shoes.'], ["There isn't", 'a clock.']], [
            ['Un balón es uno solo: «There is a ball», hay un balón.', [0, 1]],
            ['Cuatro sillas son varias: se dice «There are four chairs».', [2, 3]],
            ['Una manzana es una: «There is», y «an» porque suena a vocal.', [4, 5]],
            ['«There aren\'t any shoes» quiere decir no hay ningún zapato.', [6, 7]],
            ['«Any» acompaña a lo que está en plural cuando se niega.', [7]],
            ['«There isn\'t a clock» es: no hay reloj.', [8, 9]],
          ], 'Uno: there is. Varios: there are. No hay: there isn\'t, o there aren\'t any.'),
          margen('Completa cada oración. La última dice que no hay.', ["There isn't", 'There are', 'There is'], [1, 2, 0],
            ['___ two cats.', '___ a bed.', '___ a television. (no hay televisor)'], 'Cuenta las cosas y mira si se niega.', 'Dos gatos: there are; una cama: there is; sin televisor: there isn\'t.')],
      ],
      'Dónde está': [
        ['Paso a paso: dónde queda cada cosa',
          mDib(balon, '«Where is the ball?» pregunta **dónde está** el balón. Responde una palabra de lugar.', { p: 0, r: '' }, [
            ['«On» es encima y tocando: el balón está sobre el «car», el carro.', { p: 0, r: 'on the car' }],
            ['«Under» es debajo: ahora está bajo el carro.', { p: 1, r: 'under the car' }],
            ['«Next to» son dos palabras y quieren decir al lado de.', { p: 2, r: 'next to the car' }],
            ['«In» es dentro: el balón está en la caja.', { p: 3, r: 'in the box' }],
            ['«Where» es dónde. Mira siempre la palabra que va antes del lugar.', { p: 0, r: 'Where is the ball?' }],
          ], 'On encima, under debajo, next to al lado e in dentro.', 196),
          margen('Pon al margen dónde está cada cosa.', ['debajo de la silla', 'encima de la cama', 'dentro de la maleta', 'al lado de la puerta'], [2, 3, 0, 1],
            ['in the bag', 'next to the door', 'under the chair', 'on the bed'], 'Mira la primera palabra o las dos primeras de cada línea.', 'In dentro, next to al lado, under debajo y on encima.')],
        ['Paso a paso: completar oraciones de una casa',
          mira('Para llenar un hueco, mira **lo que viene** antes y después.', ['___ three beds.', '___ a big window.', 'My aunt is ___ doctor.', 'The keys are ___ the table.', ['small', 'sleeps']], [
            ['Después dice tres camas. Son varias: va «There are».', [0], { 0: 'There are' }],
            ['Aquí hay una sola ventana: va «There is».', [1], { 1: 'There is' }],
            ['«Big» quiere decir grande y «small», pequeño.', [1, 4]],
            ['Antes de un oficio, cuando es una persona, va «a».', [2], { 2: 'a' }],
            ['Las llaves están encima de la mesa: va «on».', [3], { 3: 'on' }],
            ['«Sleeps» es duerme: «The cat sleeps», el gato duerme.', [5]],
          ], 'Varias: there are. Una: there is. Antes del oficio: a. Encima: on.'),
          margen('Escoge lo que le falta a cada oración.', ['under', 'There is', 'There are'], [2, 1, 0],
            ['___ five plants in the garden.', '___ a lamp on my desk.', 'The bag is ___ the desk. (debajo)'],
            'Cuenta las cosas; en la última te dicen el lugar.', 'Cinco plantas: there are; una lámpara: there is; debajo: under.')],
        ['Paso a paso: comprobar dónde está',
          mira('Para saber si una frase es **falsa**, busca el mismo objeto en el texto y compara.', ['In the living room there is a sofa (sofá).', 'The cat is on the sofa.', 'The ball is under the piano.', 'The keys are next to the lamp.'], [
            ['Alguien dice «The ball is on the piano». Busca «ball».', [2]],
            ['El texto dice «under», debajo: la frase es falsa.', [2], { 2: 'no es «on»' }],
            ['Otra frase: «The cat is under the sofa». El texto dice «on».', [1], { 1: 'es «on»' }],
            ['Otra: «The keys are in the lamp». Están al lado, no dentro.', [3], { 3: 'es «next to»' }],
            ['Método: halla el objeto y compara solo la palabra de lugar.', [1, 2, 3]],
          ], 'Busca el mismo objeto y compara la palabra de lugar: si cambia, la frase es falsa.'),
          toca('Es falso que «The book is under the chair». Toca la oración que lo demuestra.', [1], ['The chair is new.', 'The book is on the chair.', 'The bag is under the chair.'],
            'Busca la oración que habla del libro.', 'El libro está encima de la silla, no debajo.')],
      ],
      'Más difícil: oficios y lugares': [
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Una idea puede estar **escrita**, salir de **pensar** con las pistas o **no aparecer**.', [['My aunt is a teacher.', 'She works at a school near our house.'], 'The school is near our house.', 'My aunt works with students.', 'The school is big.', ['sell', 'cake']], [
            ['«Works» es trabaja: mi tía es profesora en un colegio cercano.', [0, 1], { 0: 'texto' }],
            ['El colegio está cerca de la casa: está escrito. Lo dice.', [2], { 1: 'lo dice' }],
            ['¿Trabaja con estudiantes? El texto no lo escribe así.', [3]],
            ['Pero es profesora en un colegio: se deduce que trabaja con estudiantes.', [0, 3], { 2: 'se deduce' }],
            ['Del tamaño del colegio nadie habla: no aparece.', [4], { 3: 'no aparece' }],
            ['Dos palabras que sirven aquí: «sell» es vender y «cake», torta.', [5, 6]],
          ], 'Lo dice: está escrito. Se deduce: sale de las pistas. No aparece: no se habla de eso.'),
          margen('«There is a bakery opposite our house.» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ['Our house is near a bakery.', 'The bread is cheap. (barato)', 'The bakery is opposite our house.'],
            'Una repite el texto, otra sale de pensarlo y de otra no se habla.', 'Si está enfrente, está cerca; del precio no se dice nada; lo otro está escrito.')],
        ['Paso a paso: mirar solo el comienzo',
          mira('La primera oración de un párrafo suele **anunciar** de qué trata.', ['My name is Rosa.', 'In my house there are two floors.', 'My uncle has a job: he is a driver.', 'Our neighbourhood is quiet.', ['what', 'nice']], [
            ['«Name» es nombre: el primer párrafo presenta a quien escribe.', [0], { 0: 'quién' }],
            ['«Floors» son pisos: el segundo habla de la casa por dentro.', [1], { 1: 'la casa' }],
            ['«Job» es oficio: la pregunta por el trabajo del tío va al tercero.', [2], { 2: 'un oficio' }],
            ['«Neighbourhood» es barrio: allí estarían las tiendas y la calle.', [3], { 3: 'el barrio' }],
            ['«What» es qué o cuál, y «nice», agradable o bonito.', [4, 5]],
            ['«Is there…?» pregunta si hay algo: piensa en qué párrafo cabría.', [1, 3]],
          ], 'Mira la palabra principal de la pregunta y busca el comienzo que promete ese tema.'),
          margen('¿Qué pregunta buscarías en cada comienzo?', ['Is there a market?', 'What is your name?', 'Is there a bathroom?'], [2, 0, 1],
            ['In our house there are four rooms.', 'Near us there are many shops. (cerca hay muchas tiendas)', 'Hi! I am a new student.'],
            'Un comienzo habla de la casa, otro de afuera y otro de quien escribe.', 'El baño es de la casa, el mercado está afuera y el nombre, en la presentación.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes: se tacha lo malo y queda lo bueno.', [['a apple', 'an apple'], ['two chair', 'two chairs'], ['There is two beds.', 'There are two beds.'], ['on the box (dentro)', 'in the box'], ['a keys', 'keys']], [
            ['Antes de un sonido de vocal va «an»: «an apple».', [1], null, [0]],
            ['Si son dos, la palabra lleva «s»: «two chairs».', [3], null, [2]],
            ['Con dos camas se usa «There are», no «There is».', [5], null, [4]],
            ['Para decir dentro se usa «in»; «on» sería encima.', [7], null, [6]],
            ['«A» nunca acompaña a un plural: «keys», sin «a».', [9], null, [8]],
          ], 'An antes de vocal, -s en plural, there are para varios, in para dentro y sin a en plural.'),
          toca('Toca las que están **bien escritas**.', [0, 2], ['an umbrella', 'a eggs', 'There are three cats.', 'two table'],
            'Revisa si es uno o son varios, y la primera letra.', '«An umbrella» y «There are three cats» están bien.')],
      ],
    },
    practica: {
      'Paso a paso: dentro de la casa': ['en-parejas'],
      'Paso a paso: en la calle': ['en-parejas'],
      'Paso a paso: uno o varios': ['en-arma'],
      'Paso a paso: contar lo que hay': ['en-hueco', 'en-arma'],
      'Paso a paso: dónde queda cada cosa': ['en-hueco', 'en-arma'],
      'Paso a paso: completar oraciones de una casa': ['en-arma'],
      'Paso a paso: comprobar dónde está': ['en-dialogo'],
      'Paso a paso: lo dice, se deduce o no aparece': ['en-lee'],
      'Paso a paso: mirar solo el comienzo': ['en-arma'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Cosas, familia, casa y calle; a, an y plural; there is y there are; el lugar y cómo leer sobre tu mundo.',
  });

  // ================================================================================================== 4 · Do it, don't do it
  const PROHIBIDOS = cartel(['NO SMOKING', 'NO JUMPING', 'NO SWIMMING', 'NO EATING']);
  const COMPLETOS = cartel(['WASH YOUR HANDS', 'YOU CAN SIT HERE', 'PLAYERS MUST COME EARLY', 'NO EATING']);
  xpDetalla('icf-en-base-4', {
    antes: [
      ['Desde cero: las primeras acciones',
        mira('«Sign» es **letrero** o señal. Casi siempre pide hacer o no hacer una acción.', [['sit', 'stand'], ['open', 'close'], ['read', 'listen'], ['wait', 'stop']], [
          ['Las acciones son verbos. «Sit down» es sentarse y «stand up», pararse.', [0, 1]],
          ['«Open» es abrir y «close», cerrar.', [2, 3]],
          ['«Read», que suena «rid», es leer, y «listen», escuchar.', [4, 5]],
          ['«Wait» es esperar y «stop», detenerse.', [6, 7]],
          ['Se usan con cosas: «door» puerta, «window» ventana y «box» caja.', [2, 3]],
        ], 'sit es sentarse, open abrir, close cerrar, read leer, listen escuchar y wait esperar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['cerrar', 'esperar', 'leer', 'abrir'], [3, 2, 0, 1], ['open', 'read', 'close', 'wait'],
          'Dos son contrarios entre sí: los de una puerta.', 'Open abrir, read leer, close cerrar y wait esperar.')],
      ['Desde cero: moverse y cuidarse',
        mira('Más **verbos** que aparecen en las reglas de un lugar.', [['run', 'walk', 'jump'], ['push', 'touch', 'shout'], ['wash', 'eat', 'talk'], ['swim', 'pay', 'smoke']], [
          ['«Run» es correr, «walk» es caminar y «jump», saltar.', [0, 1, 2]],
          ['«Push» es empujar, «touch» es tocar y «shout», gritar.', [3, 4, 5]],
          ['«Wash» es lavar, «eat» es comer y «talk», hablar.', [6, 7, 8]],
          ['«Swim» es nadar, «pay» es pagar y «smoke», fumar.', [9, 10, 11]],
          ['«Hands» son las manos: «wash your hands», lava tus manos.', [6]],
          ['«Slowly» es despacio: «walk slowly», camina despacio.', [1]],
        ], 'run es correr, walk caminar, jump saltar, push empujar, shout gritar, swim nadar y smoke fumar.'),
        toca('Toca las acciones que te llevan **de un lado a otro con los pies**.', [0, 2], ['walk', 'talk', 'run', 'wash'],
          'Piensa en cuáles se hacen para desplazarse.', 'Walk es caminar y run, correr.')],
      ['Desde cero: traer, usar y dejar',
        mira('Estos **verbos** hablan de lo que llevas contigo y de cómo comportarte.', [['take', 'bring', 'leave'], ['wear', 'ask', 'come'], ['park', 'turn off', 'return'], ['shoes', 'map', 'phone']], [
          ['«Take» es tomar o llevar, «bring» es traer y «leave», dejar.', [0, 1, 2]],
          ['«Wear» es usar puesto: «wear a uniform», usa uniforme.', [3]],
          ['«Ask» es preguntar o pedir y «come», venir.', [4, 5]],
          ['Como verbo, «park» es parquear, y «turn off», apagar.', [6, 7]],
          ['«Return» es devolver: lo prestado vuelve a su dueño.', [8]],
          ['«Shoes» son zapatos, «map» es mapa y «phone», celular.', [9, 10, 11]],
        ], 'take es llevar, bring traer, leave dejar, wear usar puesto, ask preguntar y turn off apagar.'),
        mira('Unas palabras más que aparecen en **reglas** y letreros.', [['play', 'dance'], ['helmet', 'photo'], ['on time', 'now'], ['bus stop', 'stadium']], [
          ['«Play» es jugar y también tocar un instrumento; «dance», bailar.', [0, 1]],
          ['«Helmet» es casco y «photo», foto.', [2, 3]],
          ['«On time» quiere decir a tiempo y «now», ahora.', [4, 5]],
          ['«Bus stop» es paradero de bus y «stadium», estadio.', [6, 7]],
        ], 'play es jugar o tocar, helmet casco, on time a tiempo y bus stop paradero.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['apagar', 'dejar', 'traer', 'usar puesto'], [2, 3, 0, 1], ['bring', 'wear', 'turn off', 'leave'],
          'Uno se hace con la ropa y otro con un aparato.', 'Bring traer, wear usar puesto, turn off apagar y leave dejar.')],
    ],
    luego: {
      'Desde cero: poder y deber': [
        ['Paso a paso: las cosas de una piscina',
          mira('Una **piscina** tiene sus propias reglas. Primero, sus palabras.', [['pool', 'shower', 'floor'], ['towel', 'cap', 'hair'], ['bottle', 'glass', 'plastic bag'], ['pets', 'food', 'lifeguard'], ['children', 'adult', 'wet']], [
            ['«Swimming pool», o «pool», es piscina; «shower», ducha; «floor», piso.', [0, 1, 2]],
            ['«Towel» es toalla, «cap» es gorro y «hair», cabello.', [3, 4, 5]],
            ['«Bottle» es botella, «glass» es vidrio y «plastic bag», bolsa plástica.', [6, 7, 8]],
            ['«Pets» son mascotas, «food» es comida y «lifeguard», salvavidas.', [9, 10, 11]],
            ['«Children» son niños, «adult» es adulto y «wet», mojado.', [12, 13, 14]],
            ['En inglés la ducha se «toma»: se usa el verbo «take».', [1]],
            ['«Tied back» es recogido: así se dice del cabello amarrado atrás.', [5]],
          ], 'pool es piscina, shower ducha, towel toalla, cap gorro, pets mascotas y lifeguard salvavidas.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['salvavidas', 'mascotas', 'toalla', 'vidrio'], [3, 2, 0, 1], ['glass', 'towel', 'lifeguard', 'pets'],
            'Una es una persona, otra un material, otra animales y otra sirve para secarse.', 'Glass vidrio, towel toalla, lifeguard salvavidas y pets mascotas.')],
      ],
      "Don't: prohibido": [
        ['Paso a paso: ¿hazlo o no lo hagas?',
          mira('Para decidirlo basta mirar **cómo empieza** el aviso.', ['Close your eyes.', "Don't close your eyes.", 'Please sit here.', "Don't sit here.", 'Bring your bag.'], [
            ['«Close your eyes», cierra los ojos: empieza con el verbo, hazlo.', [0], { 0: 'hazlo' }],
            ['Con «Don\'t» delante, la misma frase pide no hacerlo.', [1], { 1: 'no' }],
            ['«Don\'t» es «do not» junto y suena «dóunt».', [1]],
            ['«Please» es por favor: «Please sit here» sigue pidiendo hacerlo.', [2], { 2: 'hazlo' }],
            ['«Don\'t sit here» prohíbe sentarse en ese sitio.', [3], { 3: 'no' }],
            ['«Bring your bag», trae tu maleta: sin «Don\'t», es hazlo.', [4], { 4: 'hazlo' }],
          ], 'Si empieza con el verbo, hazlo. Si empieza con Don\'t, no lo hagas.'),
          toca('Toca los avisos que piden **hacer** algo.', [1, 3], ["Don't eat here.", 'Walk, please.', "Don't touch the box.", 'Read the rules. (reglas)'],
            'Mira la primera palabra de cada aviso.', 'Los que empiezan con el verbo piden hacerlo: walk y read.')],
      ],
      "Must y mustn't": [
        ['Paso a paso: cuatro clases de frase',
          mira('Cada frase hace una cosa: **manda**, **prohíbe**, **permite** o **informa**.', ['Dry your hands.', "You can't eat here.", 'You can sit on the grass.', 'The door is open.'], [
            ['Orden: empieza con el verbo. «Dry your hands», sécate las manos.', [0], { 0: 'orden' }],
            ['Prohibición: dice que no, con «can\'t», «mustn\'t» o «Don\'t».', [1], { 1: 'prohibición' }],
            ['Permiso: lleva «can» sin «not». «Grass» es el pasto.', [2], { 2: 'permiso' }],
            ['Información: cuenta cómo está algo y no pide nada.', [3], { 3: 'información' }],
            ['Pregúntate: ¿me manda, me frena, me deja o solo me cuenta?', [0, 1, 2, 3]],
          ], 'Verbo: orden. Can\'t: prohibición. Can: permiso. Solo describe: información.'),
          margen('¿Qué hace cada frase?', ['permiso', 'información', 'orden', 'prohibición'], [3, 2, 1, 0],
            ["You can't swim today.", 'Pay here.', 'The shop is closed.', 'You can use this chair. (usar)'],
            'Busca «can», «can\'t» o un verbo al comienzo.', 'No poder prohíbe, el verbo manda, describir informa y can permite.')],
      ],
      'Más difícil: letreros sin verbo': [
        ['Paso a paso: No y una acción',
          mDib(PROHIBIDOS, 'Muchos letreros juntan **No** con un verbo que termina en **-ing**.', { i: 0, r: '' }, [
            ['«No smoking» prohíbe fumar. Suena «nóu smóukin».', { i: 0, r: 'no fumar' }],
            ['«Smoke» pierde su «e» final y recibe «ing».', { i: 0, r: 'smoke: smoking' }],
            ['«No jumping» es no saltar: «jump» más «ing».', { i: 1, r: 'no saltar' }],
            ['«No swimming» es no nadar: la «m» se repite antes de «ing».', { i: 2, r: 'no nadar' }],
            ['«No eating» es no comer. La acción es la misma, ahora prohibida.', { i: 3, r: 'no comer' }],
          ], '«No» seguido de un verbo con -ing prohíbe esa acción.', 196),
          margen('Pon al margen qué prohíbe cada letrero.', ['no tocar', 'no hablar', 'no gritar'], [2, 0, 1], ['NO SHOUTING', 'NO TOUCHING', 'NO TALKING'],
            'Quita «ing» y reconoce el verbo.', 'Shouting es gritar, touching tocar y talking hablar.')],
        ['Paso a paso: leer un letrero completo',
          mDib(COMPLETOS, 'En un letrero, busca primero la **palabra que manda** y después el resto.', { i: 0, r: '' }, [
            ['«Wash your hands» empieza con un verbo: lávate las manos.', { i: 0, r: 'una orden' }],
            ['«You can sit here»: «can» permite, puedes sentarte aquí.', { i: 1, r: 'un permiso' }],
            ['«Players» son los jugadores y «early» es temprano.', { i: 2, r: 'quién y cuándo' }],
            ['«Must» obliga: los jugadores deben llegar temprano.', { i: 2, r: 'una obligación' }],
            ['«No eating»: el «No» prohíbe comer.', { i: 3, r: 'una prohibición' }],
            ['Palabras que mandan: un verbo, «can», «must», «No» o «Don\'t».', { i: 3, r: 'mira quién manda' }],
          ], 'Halla la palabra que manda (verbo, can, must, No) y luego traduce quién y qué.', 196),
          margen('Pon en cada letrero lo que quiere decir.', ['Puedes traer comida', 'Los visitantes deben esperar', 'Cierra la puerta', 'No empujes'], [3, 2, 0, 1],
            ['NO PUSHING', 'CLOSE THE DOOR', 'YOU CAN BRING FOOD', 'VISITORS MUST WAIT'], 'Empieza por la palabra que manda en cada uno.',
            'No prohíbe, el verbo ordena, can permite y must obliga.')],
        ['Paso a paso: completar una regla',
          mira('Para llenar el hueco, decide primero si la regla **permite**, **prohíbe** u **obliga**.', ['You ___ use this table. (se permite)', 'You ___ smoke here. (no se permite)', 'The door ___ be closed. (obligatorio)', '___ shout. (se prohíbe)'], [
            ['Si se permite, va «can»: puedes usar esta mesa.', [0], { 0: 'can' }],
            ['Si no se permite, va «can\'t»: aquí no puedes fumar.', [1], { 1: "can't" }],
            ['Si es obligatorio, va «must»: la puerta debe estar cerrada.', [2], { 2: 'must' }],
            ['Después de «must», «be» va así, sin cambiar: significa ser o estar.', [2]],
            ['Si se prohíbe y falta el comienzo, va «Don\'t»: no grites.', [3], { 3: "Don't" }],
          ], 'Permite: can. No permite: can\'t. Obliga: must. Prohibición al comienzo: Don\'t.'),
          margen('Escoge la palabra que le falta a cada regla.', ['can', "Don't", 'must', "can't"], [1, 2, 3, 0],
            ['___ push the chair. (se prohíbe)', 'Players ___ wear a uniform. (obligatorio)', 'You ___ eat in the library. (no se permite)', 'You ___ take this book. (se permite)'],
            'Lee primero lo que va entre paréntesis.', "Prohibir al comienzo: Don't; obligar: must; no poder: can't; permitir: can.")],
        ['Paso a paso: encontrar el permiso',
          mira('Si piden lo que **sí** se puede, busca «can» sin «not» ni «n\'t».', ['There are rules at the library.', "You can't eat at the tables.", 'You can use the computers.', 'Visitors must speak quietly.'], [
            ['«Rules» son reglas: la primera solo anuncia que las hay.', [0]],
            ['«Can\'t eat» es no puedes comer: no es un permiso.', [1], { 1: 'no' }],
            ['«Can use» es puedes usar los «computers», computadores: es un permiso.', [2], { 2: 'sí' }],
            ['«Speak quietly» es hablar en voz baja; con «must», es obligación.', [3], { 3: 'deber' }],
            ['«Can» y «can\'t» se parecen mucho: mira bien el final.', [1, 2]],
          ], 'El permiso lleva can sin n\'t; con n\'t es prohibición y con must, obligación.'),
          toca('Subraya lo que **sí** puedes hacer en este cine.', [2], ["You can't talk now.", 'You must turn off your phone.', 'You can eat popcorn. (crispetas)'],
            'Descarta la que niega y la que obliga.', 'La frase «You can eat popcorn» da permiso.')],
        ['Paso a paso: ¿en qué parte está la regla?',
          mira('En un texto largo, cada regla vive en **un párrafo**. Búscala por su palabra clave.', ['First, wash your hands before you eat.', "Don't touch the animals or other people's food.", "Children under six need an adult: hold hands.", 'The farm closes at five.'], [
            ['«Before» es antes de: lávate las manos antes de comer.', [0]],
            ['También verás «first», que quiere decir primero.', [0]],
            ['No toques los animales. «Other» quiere decir otro: «other people».', [1]],
            ['«Under six» son menores de seis, «need» es necesitar y «hold», tomar.', [2]],
            ['«Farm» es finca y «closes», cierra: cierra a las cinco.', [3]],
            ['Si ninguna oración habla de una regla, esa regla no está en el texto.', [0, 1, 2, 3]],
          ], 'Busca la palabra clave de la regla en cada párrafo; si no aparece, no está en el texto.'),
          margen('¿De qué habla cada párrafo?', ['la comida', 'el mapa', 'los zapatos'], [1, 2, 0],
            ['Read the map before you walk.', 'Leave your shoes at the door.', "Don't give (dar) food to the animals."],
            'Busca en cada oración una cosa que conozcas.', '«Map» es mapa, «shoes» zapatos y «food», comida.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Separa lo que está **escrito**, lo que **se deduce** y lo que **no aparece**.', [['The bakery is closed on Sunday.', 'It opens on Monday.'], 'The bakery is closed on Sunday.', "You can't buy bread there on Sunday.", 'The bread is very good.', ['there', 'dangerous', 'cold', 'red']], [
            ['Lee el texto: la panadería cierra el domingo y abre el lunes.', [0, 1], { 0: 'texto' }],
            ['Si la frase repite lo escrito, el texto la dice.', [2], { 1: 'lo dice' }],
            ['«No puedes comprar pan allí el domingo»: eso no está escrito.', [3]],
            ['Pero sale de que está cerrada: entonces se deduce.', [0, 3], { 2: 'se deduce' }],
            ['Nadie habla de si el pan es bueno: no aparece.', [4], { 3: 'no aparece' }],
            ['«There» es allí, «dangerous» peligroso, «cold» frío y «red», rojo.', [5, 6, 7, 8]],
          ], 'Escrito: lo dice. Sale de una pista: se deduce. Nadie habla de eso: no aparece.'),
          margen('«The park is closed today because (porque) there is a storm (tormenta).» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ["You can't play there today.", 'The park has a lake. (lago)', 'The park is closed today.'],
            'Una repite el texto y otra sale de pensar qué pasa si está cerrado.', 'Cerrado significa que no se puede jugar; del lago no se habla; lo otro está escrito.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes en las reglas.', [["Don't to run.", "Don't run."], ['You can to sit.', 'You can sit.'], ['No smoke.', 'No smoking.'], ['can: no puedes', "can't: no puedes"], ['You must to pay.', 'You must pay.']], [
            ['Después de «Don\'t» el verbo va solo, sin «to».', [1], null, [0]],
            ['Lo mismo después de «can»: «You can sit».', [3], null, [2]],
            ['En un letrero con «No», el verbo lleva «ing».', [5], null, [4]],
            ['«Can» es puedes; para no puedes se dice «can\'t».', [7], null, [6]],
            ['«Must» tampoco lleva «to»: se dice «You must pay».', [9], null, [8]],
          ], "Don't, can y must van con el verbo solo; con No, el verbo lleva -ing."),
          toca('Toca las reglas que están **bien escritas**.', [0, 2], ["You mustn't shout.", "Don't to eat.", 'No parking.', 'You can to wait.'],
            'Fíjate si sobra la palabra «to».', "«You mustn't shout» y «No parking» están bien.")],
      ],
    },
    practica: {
      'Desde cero: traer, usar y dejar': ['en-parejas'],
      'Desde cero: el verbo manda': ['en-arma'],
      "Don't: prohibido": ['en-arma'],
      'Paso a paso: ¿hazlo o no lo hagas?': ['en-arma'],
      "Can y can't": ['en-hueco'],
      "Must y mustn't": ['en-arma'],
      'Paso a paso: cuatro clases de frase': ['en-hueco'],
      'Más difícil: letreros sin verbo': ['en-parejas'],
      'Paso a paso: leer un letrero completo': ['en-lee'],
      'Paso a paso: completar una regla': ['en-arma'],
      'Paso a paso: encontrar el permiso': ['en-dialogo'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: "Verbos, órdenes, don't, can, must, letreros con No y cómo leer las reglas de un lugar.",
  });
}
;
//#archivo js/explora-det-icf-en-corto.js
// Lecciones muy detalladas del mundo «icf-en-corto» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Este mundo aún no tiene versión detallada; mientras tanto, sus ejercicios de idioma (spec 2026-12-05-ingles-idiomas) se
// intercalan entre los capítulos de la explicación ampliada (`practica`, como en xpDetalla).
{
  const practica = {
    'icf-en-corto-1': {
      'Desde cero: qué es un mensaje corto': ['en-parejas', 'en-arma'],
      '¿Quién le escribe a quién?': ['en-lee', 'en-arma'],
      '¿Para qué?': ['en-lee', 'en-hueco'],
      'Los datos y lo que se entiende': ['en-dialogo', 'en-arma'],
      'Más difícil: el dato que cambia': ['en-lee', 'en-hueco'],
      'Así lo pregunta el examen': ['en-lee', 'en-habla'],
    },
    'icf-en-corto-2': {
      'Desde cero: tema, idea y detalle': ['en-parejas', 'en-arma'],
      'La idea de todo el texto': ['en-lee', 'en-arma'],
      'Correct, wrong, doesn\'t say': ['en-lee', 'en-dialogo'],
      'La palabra por el contexto': ['en-hueco', 'en-arma'],
      'Más difícil: lo cierto que el texto no dice': ['en-lee', 'en-hueco'],
      'Así lo pregunta el examen': ['en-lee', 'en-habla'],
    },
  };
  for (const [id, p] of Object.entries(practica)) {
    const L = EXPLORA[id];
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`${id}: practica en un capítulo que no existe: «${t}»`);
    L.practica = p;
  }
}
;
//#archivo js/explora-det-icf-en-dialogos.js
// Lecciones muy detalladas del mundo «icf-en-dialogos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cómo se contesta en cada situación, en español y con
// la frase inglesa a la vista; los ejercicios van intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Everyday replies
  xpDetalla('icf-en-dialogos-1', {
    antes: [
      ['Desde cero: saludar y pedir paso',
        mira('Empecemos desde cero. Una **conversación** es un ir y venir: alguien dice algo y otro **contesta**.', [['Hello!', 'Good morning!'], ['How are you?'], ['Fine, thanks.', 'Not very well.'], ['Excuse me.', 'Don’t worry.'], ['Of course.', 'Thank you.'], ['Finally,']], [
          ['«Hello» es hola y «good morning», buenos días.', [0, 1]],
          ['«How are you?» quiere decir: ¿cómo estás?', [2]],
          ['«Fine, thanks» es bien, gracias; «not very well», no muy bien.', [3, 4]],
          ['«Excuse me», disculpe, se dice antes de preguntarle algo a alguien.', [5]],
          ['«Don’t worry» es no te preocupes.', [6]],
          ['«Of course» es claro que sí, y «thank you», gracias.', [7, 8]],
          ['«Finally» quiere decir finalmente: el último paso de una historia.', [9]],
        ], 'hello hola, how are you cómo estás, excuse me disculpe, don’t worry no te preocupes.'),
        toca('Un amigo dañó sin querer tu lápiz y te pide perdón. Toca cómo lo **tranquilizas**.', [1], ['Excuse me.', 'Don’t worry.', 'Good morning!', 'How are you?'],
          'Busca la que le quita la preocupación.', 'Con «don’t worry» le dices que no se preocupe.')],
      ['Desde cero: el paradero y el colegio',
        mira('Estas son las **cosas** de la historia de esta lección. Léelas despacio.', [['bus stop', 'umbrella', 'rain'], ['shoes', 'wet', 'dry'], ['test', 'subject', 'teacher'], ['notebook', 'key', 'student'], ['week', 'class', 'room'], ['full', 'late', 'early'], ['new', 'nervous', 'across the street']], [
          ['«Bus stop» es paradero, «umbrella», sombrilla, y «rain», lluvia o llover.', [0, 1, 2]],
          ['«Shoes» son zapatos, «wet», mojado, y «dry», seco.', [3, 4, 5]],
          ['«Test» es una prueba, «subject», la materia, y «teacher», quien enseña.', [6, 7, 8]],
          ['«Notebook» es cuaderno, «key», llave, y «student», estudiante.', [9, 10, 11]],
          ['«Week» es semana, «class», clase, y «room», salón o espacio libre.', [12, 13, 14]],
          ['«Full» es lleno, «late», tarde o retrasado, y «early», temprano.', [15, 16, 17]],
          ['«New» es nuevo, «nervous», nervioso, y «across the street», al otro lado de la calle.', [18, 19, 20]],
        ], 'umbrella sombrilla, wet mojado, subject materia, full lleno, late tarde, early temprano.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['mojado', 'materia', 'llave', 'sombrilla'], [2, 3, 0, 1],
          ['key', 'umbrella', 'wet', 'subject'], 'Piensa cuáles son objetos y cuál dice cómo quedó algo con la lluvia.',
          'key llave, umbrella sombrilla, wet mojado y subject materia.')],
      ['Desde cero: las acciones de la mañana',
        mira('Y estos son los **verbos**, o sea lo que hacen las personas de la historia.', [['forget', 'forgot'], ['remember', 'study', 'start'], ['wait', 'arrive', 'need'], ['run', 'come', 'take'], ['sit', 'stand', 'get off'], ['open', 'laugh', 'stop'], ['help', 'thank', 'leave']], [
          ['«Forget» es olvidar y su pasado es «forgot», olvidó.', [0, 1]],
          ['«Remember» es recordar, «study», estudiar, y «start», empezar.', [2, 3, 4]],
          ['«Wait» es esperar, «arrive», llegar, y «need», necesitar.', [5, 6, 7]],
          ['«Run» es correr, «come», venir, y «take», tomar o demorarse.', [8, 9, 10]],
          ['«Sit» es sentarse, «stand», estar de pie, y «get off», bajarse del bus.', [11, 12, 13]],
          ['«Open» es abrir, «laugh», reírse, y «stop», parar.', [14, 15, 16]],
          ['«Help» es ayudar, «thank», dar las gracias, y «leave», salir de un lugar.', [17, 18, 19]],
        ], 'forget olvidar, wait esperar, stand estar de pie, get off bajarse, take demorarse.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['olvidar', 'estar de pie', 'bajarse', 'empezar'], [2, 0, 3, 1],
          ['get off', 'forget', 'start', 'stand'], 'Imagina cada acción en el bus o antes de la prueba.',
          'get off bajarse, forget olvidar, start empezar y stand estar de pie.')],
      ['Desde cero: decir la hora',
        mira('En los diálogos preguntan mucho por la **hora**. Se dice distinto que en español.', [['five o’clock'], ['half past two'], ['ten to nine'], ['at noon', 'at night'], ['minutes', 'hours', 'about'], ['at last', 'on time'], ['What time is it?']], [
          ['«O’clock» marca la hora en punto: «five o’clock», las cinco.', [0]],
          ['«Half past two» es media hora pasadas las dos: las 2:30.', [1]],
          ['«Ten to nine» es diez para las nueve, o sea las 8:50.', [2]],
          ['«At» es a: «at noon», al mediodía, y «at night», de noche.', [3, 4]],
          ['«Minutes» son minutos, «hours», horas, y «about», más o menos.', [5, 6, 7]],
          ['«At last» es por fin, y «on time», a la hora justa.', [8, 9]],
          ['«What time is it?» pregunta: ¿qué hora es?', [10]],
        ], 'O’clock: en punto. Half past: y media. Ten to: diez para. About: más o menos.'),
        margen('Pon al margen la hora que dice cada frase.', ['3:30', '3:50', '9:00'], [2, 0, 1],
          ['nine o’clock', 'half past three', 'ten to four'], 'Mira si la frase dice en punto, media o minutos que faltan.',
          'Las 9:00, las 3:30 y diez para las cuatro, que son las 3:50.')],
    ],
    luego: {
      'El auxiliar se repite': [
        ['Paso a paso: qué clase de dato piden',
          mira('Las **primeras palabras** de la pregunta dicen qué dato debe traer la respuesta.', [['What time is lunch?', 'At half past twelve.'], ['How long is the trip?', 'Three days.'], ['Which bag is yours?', 'The blue one.'], ['Does the shop sell milk?', 'Yes, it does.']], [
            ['«What time» pide una hora: la respuesta suena a reloj.', [0, 1], { 0: 'hora' }],
            ['«How long» pide duración: cuánto tiempo toma algo.', [2, 3], { 1: 'duración' }],
            ['«Which» es cuál: pide escoger una cosa entre varias.', [4], { 2: 'escoger' }],
            ['«The blue one» es la azul: «one» evita repetir «bag».', [5, 4]],
            ['«Yours» quiere decir la tuya o el tuyo.', [4]],
            ['Si empieza con «Does», se responde sí o no, repitiendo «does».', [6, 7], { 3: 'sí o no' }],
            ['Antes de responder, di en español qué dato te están pidiendo.', [0, 2, 4, 6]],
          ], 'What time: hora. How long: duración. Which: cuál. Does: sí o no, con does.'),
          margen('Pon al margen la respuesta de cada pregunta.', ['At six.', 'Two weeks.', 'The small one.', 'No, he doesn’t.'], [1, 3, 0, 2],
            ['How long is the course?', 'Does Pedro drive?', 'What time is dinner?', 'Which house is yours?'], 'Nombra en cada pregunta el dato: tiempo que dura, sí o no, hora o elección.',
            'La duración son dos semanas, «does» pide sí o no, la hora es a las seis y la casa, la pequeña.')],
        ['Paso a paso: invitar o pedir un favor',
          mira('Algunas preguntas **invitan** a hacer algo; otras **piden ayuda**.', [['Why don’t you stay?'], ['Let’s play cards.'], ['Would you like to dance?'], ['Can you carry this?'], ['Could you speak slowly?']], [
            ['«Why don’t you stay?», ¿por qué no te quedas?, es una invitación.', [0], { 0: 'invitation' }],
            ['«Let’s», que junta «let us», propone: juguemos cartas.', [1], { 1: 'invitation' }],
            ['«Would you like to dance?», ¿te gustaría bailar?, también invita.', [2], { 2: 'invitation' }],
            ['«Can you carry this?», ¿puedes cargar esto?, pide ayuda.', [3], { 3: 'request' }],
            ['«Could you speak slowly?» pide con más suavidad que hables despacio.', [4], { 4: 'request' }],
            ['«Invitation» es invitación y «request for help», pedido de ayuda.', [0, 3]],
            ['Pregunta clave: ¿ofrece un plan o necesita que le hagan algo?', [2, 4]],
          ], 'Why don’t you, let’s y would you like invitan; can you y could you piden un favor.'),
          margen('Pon al margen qué hace cada frase.', ['invitation', 'request for help'], [1, 0],
            ['Could you lend (prestar) me a ruler?', 'Why don’t you join (unirte a) our team?'], 'Mira cómo empieza cada una y quién gana con lo que se pide.',
            'Prestar una regla es un favor; unirse al equipo es una invitación.')],
        ['Paso a paso: quién está hablando',
          mira('En una historia, las **comillas** encierran lo que se dice. Falta saber **quién** lo dice.', [['“I’m hungry,” says Rosa.'], ['“Me too,” answers Juan.'], ['“Do you have bread?” asks Rosa.'], ['Juan smiles. “Here you are.”']], [
            ['Las comillas muestran las palabras exactas que alguien pronuncia.', [0]],
            ['Detrás va el verbo de decir y el nombre: «says Rosa», dice Rosa.', [0], { 0: 'Rosa' }],
            ['«Answers» es contesta: ahora habla Juan.', [1], { 1: 'Juan' }],
            ['«Asks» es pregunta: vuelve a hablar Rosa.', [2], { 2: 'Rosa' }],
            ['Sin verbo de decir, mira quién actúa justo antes de las comillas.', [3], { 3: 'Juan' }],
            ['«Me too» es yo también y «here you are», aquí tienes.', [1, 3]],
          ], 'Busca says, asks o answers junto a las comillas: el nombre de al lado es quien habla.'),
          margen('«“Stop!” says Clara. “Sure,” answers the driver (conductor). Mario waves: “Bye!”» ¿Quién la dice?', ['Mario', 'Clara', 'the driver'], [2, 0, 1],
            ['“Sure.”', '“Bye!”', '“Stop!”'], 'Vuelve al texto y busca el nombre pegado a cada frase.',
            'Clara pide parar, el conductor acepta y Mario se despide.')],
      ],
      'La trampa de la palabra repetida': [
        ['Paso a paso: él, ella y la cosa',
          mira('**He**, **she** e **it** reemplazan nombres. Hay que saber **a quién** o **a qué**.', [['Camilo', 'has', 'a kite.'], ['Rita', 'has', 'a ball.'], ['He', 'flies', 'it.'], ['She', 'kicks', 'it.']], [
            ['«He» es un hombre o un niño: aquí, Camilo.', [6, 0]],
            ['«Flies» es hace volar. ¿Qué vuela? La cometa, «kite».', [7, 2]],
            ['Entonces «it», en esa línea, es la cometa.', [8, 2]],
            ['«She» es Rita, y «kicks» quiere decir patea.', [9, 10, 3]],
            ['Lo que se patea es el balón: ahí «it» es «a ball».', [11, 5]],
            ['La acción te dice cuál de las cosas puede ser «it».', [7, 10]],
          ], 'He y she son personas; it es una cosa: escoge la que encaja con la acción.'),
          toca('«Hugo has a chair and a guitar. He plays it.» Toca lo que es **it**.', [2], ['Hugo', 'a chair', 'a guitar'],
            'Mira con cuál cosa tiene sentido la acción.', 'Lo que se toca como música es la guitarra.')],
        ['Paso a paso: buscar por el comienzo',
          mira('Para saber **en qué párrafo** buscar, lee solo el **comienzo** de cada uno.', [['Marta is at the market.'], ['She talks with a seller about prices.'], ['The street is very noisy.'], ['At noon she goes home.']], [
            ['«Where is Marta?», ¿dónde está?: «at the market», en el mercado.', [0], { 0: 'lugar' }],
            ['«What do they talk about?», ¿de qué hablan?: de «prices», precios.', [1], { 1: 'tema' }],
            ['«Why» es por qué: pide un motivo.', [2]],
            ['«Why can’t she hear?», ¿por qué no oye?: «noisy», ruidoso, en el tercero.', [2], { 2: 'ruido' }],
            ['«When does she leave?», ¿cuándo se va?: el cuarto, que trae la hora.', [3], { 3: 'hora' }],
            ['Si dudas, busca una palabra del mismo tema, aunque no sea la idéntica.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y une su tema con el comienzo de un párrafo.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['What game do they play?', 'Who arrives late?', 'Where is Julián?'], [2, 0, 1],
            ['Julián is in the park.', 'His friends start a basketball match.', 'His cousin comes after the others.'], 'Piensa qué pide cada pregunta: un juego, una persona o un lugar.',
            'El lugar está en el uno, el juego en el dos y quién llega tarde en el tres.')],
        ['Paso a paso: otra forma de decirlo',
          mira('Para reemplazar una palabra, **prueba cada opción** dentro de la oración.', [['I am', 'glad', 'to see you.'], ['happy', 'angry'], ['Please', 'shut', 'the window.'], ['close', 'paint'], ['huge', '=', 'enormous']], [
            ['La pregunta es: ¿la opción cuenta la misma escena?', [1, 6]],
            ['«Glad» es contento, como «happy»; «huge» y «enormous», enorme.', [1, 3, 10, 12]],
            ['«Angry», bravo, voltea la idea: se tacha.', [], undefined, [4]],
            ['«Shut» es cerrar, y «close», como acción, también.', [6, 8]],
            ['«Paint» es pintar: es otra acción y no sirve.', [], undefined, [9]],
            ['El reemplazo puede tener varias palabras, no solamente una.', [1]],
            ['Y debe contar el mismo tiempo que la palabra que cambia.', [3, 8]],
          ], 'Sirve la opción que deja la oración con la misma idea, aunque use más palabras.'),
          toca('«Marta has a huge bag.» Toca lo que dice **lo mismo** que «huge».', [1], ['very small', 'very big', 'very old'],
            '«Huge» habla del tamaño: decide hacia qué lado.', '«Huge» es enorme, o sea muy grande.')],
        ['Paso a paso: lo contrario',
          mira('Muchas frases **falsas** dicen justo lo **contrario** de lo que cuenta el texto.', [['The café is closed today.'], ['The soup was cold.'], ['“The café is open.”'], ['“The soup was hot.”']], [
            ['Las frases entre comillas son las falsas: busca la prueba.', [2, 3]],
            ['La primera dice que el café está abierto, «open».', [2]],
            ['El texto dice «closed», cerrado: esa es la prueba.', [0], { 0: 'prueba' }, [2]],
            ['La segunda dice que la sopa estaba caliente, «hot».', [3]],
            ['El texto dice «cold», fría: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['Parejas contrarias: «open» y «closed», «hot» y «cold», «near» y «far».', [0, 1]],
          ], 'Busca la oración del mismo tema y mira si trae la palabra contraria.'),
          toca('Es falso que «Pablo is sad (triste)». Toca la oración que lo **desmiente**.', [1], ['Pablo has a dog.', 'Pablo is smiling (sonriendo) and happy.', 'Pablo lives near me.'],
            'Busca la que habla de cómo se siente.', 'Si sonríe y está feliz, no está triste.')],
        ['Errores que quitan puntos al contestar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['How long is it? — At five.', '— About an hour.'], ['Does she cook? — Yes, she is.', '— Yes, she does.'], ['Are you ready? — Yes, I do.', '— Yes, I am.'], ['Where is it? — On Monday.', '— On the table.'], ['What time is it? — It is a clock.', '— It is two o’clock.']], [
            ['«How long» pide duración: una hora de reloj no responde.', [1], undefined, [0]],
            ['La pregunta usa «does»: la respuesta también.', [3], undefined, [2]],
            ['«Are you…?» se contesta con «am», no con «do».', [5], undefined, [4]],
            ['«Where» pide un lugar, no un día.', [7], undefined, [6]],
            ['«What time» pide la hora; «clock», reloj, solo repite la idea.', [9], undefined, [8]],
            ['Mira la primera palabra y el auxiliar antes de escoger.', [1, 3, 5, 7, 9]],
          ], 'Responde el dato que se pide y usa el mismo auxiliar de la pregunta.'),
          toca('Toca los **dos** diálogos bien contestados.', [1, 2], ['Can you swim? — Yes, I do.', 'Can you swim? — Yes, I can.', 'Is he here? — No, he isn’t.', 'Is he here? — No, he doesn’t.'],
            'Compara el primer verbo de la pregunta con el de la respuesta.', '«Can» se contesta con «can» e «is» con «isn’t».')],
      ],
    },
    practica: {
      'Desde cero: el paradero y el colegio': ['en-parejas'],
      'Desde cero: decir la hora': ['en-arma'],
      'La palabra que pregunta': ['en-hueco'],
      'El auxiliar se repite': ['en-dialogo'],
      'Paso a paso: qué clase de dato piden': ['en-arma'],
      'Paso a paso: invitar o pedir un favor': ['en-dialogo', 'en-arma'],
      'La trampa de la palabra repetida': ['en-dialogo'],
      'Paso a paso: él, ella y la cosa': ['en-hueco'],
      'Paso a paso: buscar por el comienzo': ['en-lee'],
      'Paso a paso: lo contrario': ['en-lee'],
      'Errores que quitan puntos al contestar': ['en-habla'],
    },
    cierre: 'Mira cómo empieza la pregunta, qué dato pide y qué auxiliar usa; luego contesta como una persona.',
  });

  // ============================================================================================================ 2 · Polite answers
  xpDetalla('icf-en-dialogos-2', {
    antes: [
      ['Desde cero: la tienda de ropa',
        mira('Empecemos desde cero con las **cosas** y la **gente** de una tienda de ropa.', [['shop', 'boss', 'rule'], ['customer', 'tourist', 'boy'], ['shirt', 'boots', 'jacket'], ['hole', 'pair', 'photo'], ['money', 'price', 'dollars'], ['Saturday', 'afternoon', 'exam']], [
          ['«Shop» es tienda, «boss», jefe, y «rule», regla o norma.', [0, 1, 2]],
          ['«Customer» es cliente, «tourist», turista, y «boy», muchacho.', [3, 4, 5]],
          ['«Shirt» es camisa, «boots», botas, y «jacket», chaqueta.', [6, 7, 8]],
          ['«Hole» es hueco o roto, «pair», par, y «photo», foto.', [9, 10, 11]],
          ['«Money» es plata, «price», precio, y «dollars», dólares.', [12, 13, 14]],
          ['«Saturday» es sábado, «afternoon», tarde, y «exam», examen.', [15, 16, 17]],
        ], 'shop tienda, boss jefe, rule regla, customer cliente, hole hueco, price precio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['jefe', 'cliente', 'regla', 'hueco'], [2, 3, 0, 1],
          ['rule', 'hole', 'boss', 'customer'], 'Separa primero las que son personas.',
          'rule regla, hole hueco, boss jefe y customer cliente.')],
      ['Desde cero: lo que pasa en la tienda',
        mira('Ahora los **verbos**: lo que hacen quien vende y quien compra.', [['work', 'cost', 'forget'], ['remember', 'speak', 'expect'], ['show', 'buy', 'smile'], ['arrive', 'close', 'think'], ['follow', 'take a photo', 'get'], ['go home', 'come in', 'answer']], [
          ['«Work» es trabajar, «cost», costar, y «forget», olvidar.', [0, 1, 2]],
          ['«Remember» es recordar, «speak», hablar, y «expect», contar con que algo pase.', [3, 4, 5]],
          ['«Show» es mostrar, «buy», comprar, y «smile», sonreír.', [6, 7, 8]],
          ['«Arrive» es llegar, «close», cerrar, y «think», pensar.', [9, 10, 11]],
          ['«Follow» es seguir o cumplir, «take a photo», tomar una foto, y «get», conseguir.', [12, 13, 14]],
          ['«Go home» es irse a casa, «come in», entrar, y «answer», contestar.', [15, 16, 17]],
        ], 'expect contar con que pase, show mostrar, follow cumplir, get conseguir.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['mostrar', 'contar con que pase', 'cumplir'], [1, 2, 0],
          ['expect', 'follow', 'show'], 'Piensa en una regla, en una sorpresa y en una vitrina.',
          'expect contar con que pase, follow cumplir y show mostrar.')],
      ['Desde cero: cómo se siente o cómo es',
        mira('Estas palabras dicen **cómo está** alguien o **cómo es** algo.', [['angry', 'soft', 'softer'], ['expensive', 'cheap', 'a bit'], ['tiring', 'nice', 'strange'], ['kind', 'polite', 'broken'], ['foreign', 'robbery', 'hungry'], ['annoyed', 'high', 'exhausting']], [
          ['«Angry» es bravo; «soft», suave, y «softer», más suave.', [0, 1, 2]],
          ['«Expensive» es caro, «cheap», barato, y «a bit», un poco.', [3, 4, 5]],
          ['«Tiring» es cansón, que cansa; «nice», agradable, y «strange», raro.', [6, 7, 8]],
          ['«Kind» es amable, «polite», cortés, y «broken», roto o dañado.', [9, 10, 11]],
          ['«Foreign» es extranjero, «robbery», robo, y «hungry», con hambre.', [12, 13, 14]],
          ['«Annoyed» es molesto, «high», alto, y «exhausting», que deja sin fuerzas.', [15, 16, 17]],
        ], 'angry bravo, hungry con hambre, expensive caro, strange raro, kind amable.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['amable', 'raro', 'suave', 'extranjero'], [1, 2, 3, 0],
          ['strange', 'soft', 'foreign', 'kind'], 'Piensa en cómo trata alguien, en una voz y en un visitante.',
          'strange raro, soft suave, foreign extranjero y kind amable.')],
    ],
    luego: {
      'Do you mind?': [
        ['Paso a paso: ofrecer, pedir permiso o rechazar',
          mira('Pregunta **quién** va a hacer la acción y **qué busca** la frase.', [['Would you like a chair?'], ['Can I get you a taxi?'], ['May I sit down?'], ['Do you mind if I turn on the fan?'], ['I’d love to, but I’m busy.']], [
            ['«Would you like a chair?» ofrece algo: ¿quieres una silla?', [0], { 0: 'offers' }],
            ['«Can I get you…?» también ofrece: ¿te consigo un taxi?', [1], { 1: 'offers' }],
            ['«May I sit down?» pide permiso para algo que voy a hacer yo.', [2], { 2: 'permission' }],
            ['«Do you mind if I…?» pide permiso: ¿te molesta si prendo el ventilador?', [3], { 3: 'permission' }],
            ['«I’d love to, but…» rechaza con cariño: me encantaría, pero estoy ocupado.', [4], { 4: 'refuses' }],
            ['«Offers» es ofrece, «asks permission», pide permiso, y «refuses», rechaza.', [0, 2, 4]],
            ['Ojo: «Can I get you» da algo al otro; «Can I sit» pide para mí.', [1, 2]],
          ], 'Ofrecer es dar algo al otro; pedir permiso es querer hacer algo yo; rechazar es decir que no.'),
          margen('Pon al margen qué hace cada frase.', ['offers', 'asks permission', 'refuses'], [1, 2, 0],
            ['May I try these on (medírmelos)?', 'Sorry, I can’t. I’m working.', 'Would you like some help?'], 'En cada una pregunta quién haría algo y si lo acepta.',
            'Probarse algo pide permiso, «I can’t» rechaza y «would you like» ofrece.')],
        ['Paso a paso: la respuesta dice sí o no',
          mira('Una respuesta cortés rara vez dice solo **sí** o **no**. Hay que leerla completa.', [['May I borrow a chair?', 'Sure.'], ['Do you mind if I sing?', 'No, of course not.'], ['Is there a free table?', 'I’m afraid we’re full.'], ['Can you come?', 'I wish I could, but I’m ill.']], [
            ['«Borrow» es pedir prestado; «Sure» es claro: la respuesta es sí.', [0, 1], { 0: 'sí' }],
            ['Con «Do you mind», decir «no» significa: no me molesta, hazlo.', [2, 3], { 1: 'sí' }],
            ['«I’m afraid» aquí no habla de miedo: suaviza una mala noticia.', [5]],
            ['«We’re full», estamos llenos: no hay mesa, es un no.', [4, 5], { 2: 'no' }],
            ['«I wish I could» es ojalá pudiera, «ill», enfermo; tras «but» va el motivo.', [6, 7], { 3: 'no' }],
            ['«Says yes» es dice que sí; «says no», dice que no.', [1, 5]],
          ], 'Sure y of course not aceptan; I’m afraid y but suelen anunciar un no.'),
          margen('Pon al margen si la respuesta dice sí o no.', ['says yes', 'says no'], [1, 0],
            ['Can I pay later? — I’m sorry, you can’t.', 'May I wait inside? — Please do (adelante).'], 'Lee la respuesta entera y mira si deja o no deja.',
            '«You can’t» niega; «please do» invita a hacerlo.')],
      ],
      'Quejas, gracias y disculpas': [
        ['Paso a paso: la situación y su respuesta',
          mira('Antes de contestar, **nombra la situación**: gracias, un reto, una queja o un permiso.', [['Thanks for the ride!', 'My pleasure.'], ['I’m going to sing on stage tonight.', 'Good luck!'], ['This soup has a fly!', 'I’m very sorry.'], ['May I open the window?', 'Sure.']], [
            ['Agradece que lo llevaron, «ride»: «My pleasure» es con mucho gusto.', [0, 1], { 0: 'gracias' }],
            ['Va a cantar en un escenario, «stage»: «Good luck» es buena suerte.', [2, 3], { 1: 'reto' }],
            ['Una mosca, «fly», en la sopa es una queja: se pide disculpa.', [4, 5], { 2: 'queja' }],
            ['Pide abrir la ventana: «Sure» le da permiso.', [6, 7], { 3: 'permiso' }],
            ['«Thank you for…» agradece; «You’re welcome», de nada, lo responde.', [0]],
            ['«Good luck» se dice antes de algo difícil, no después.', [3]],
          ], 'Gracias: my pleasure. Reto: good luck. Queja: sorry. Permiso: sure.'),
          margen('Pon al margen la respuesta de cada frase.', ['Good luck!', 'I’m sorry about that.', 'My pleasure.'], [2, 0, 1],
            ['Thanks for the cake!', 'Tomorrow I play the final.', 'My food is cold!'], 'Di en español qué hace la persona: agradece, avisa o se queja.',
            'Las gracias, «my pleasure»; la final, «good luck»; la queja, una disculpa.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo de una historia **hace un trabajo**: presentar, contar un caso o cerrar.', [['Our library asks everyone to speak softly.'], ['A little girl cried because she lost a book.'], ['Then an old man wanted a newspaper.'], ['Mrs. Lara said bye and went home.']], [
            ['El primero presenta cómo portarse en la biblioteca, «library».', [0], { 0: 'presenta' }],
            ['El segundo cuenta un caso: «a sad child», una niña triste.', [1], { 1: 'caso' }],
            ['El tercero trae a otra persona: «an old reader», un lector mayor.', [2], { 2: 'caso' }],
            ['El último es la despedida, «the goodbye»: ahí se cierra.', [3], { 3: 'cierre' }],
            ['«Presents» es presenta, y «a question about…», una pregunta sobre algo.', [0]],
            ['Una etiqueta sobre algo que no pasa en ningún párrafo, sobra.', [0, 1, 2, 3]],
          ], 'Resume cada párrafo con pocas palabras y busca la etiqueta que diga lo mismo.'),
          margen('Pon al margen qué hace cada parte del viaje.', ['the arrival (la llegada)', 'the start (el comienzo)', 'a problem', 'a wedding (boda)'], [1, 2, 0],
            ['We left Cali early.', 'Then the bus broke down (se varó).', 'At night we reached (llegamos a) Pasto.'], 'Pregunta qué momento del viaje cuenta cada línea.',
            'Salir es el comienzo, vararse es un problema y llegar es la llegada.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de una pista o **no aparecer**.', [['Mr. Gil has a small bakery.'], ['This morning he sang and whistled while he worked.'], ['“He has a bakery.”', '“He is in a good mood.”', '“He is forty years old.”']], [
            ['«Bakery» es panadería. Lee primero lo que está escrito.', [0]],
            ['La primera frase está en el texto: «it says so», así lo dice.', [2, 0], { 0: 'escrito' }],
            ['Cantó y silbó, «whistled», mientras trabajaba.', [1]],
            ['Que está de buen ánimo, «in a good mood», se deduce: «you can deduce it».', [3, 1], { 1: 'pista' }],
            ['Nadie cuenta su edad: «it does not say», no lo dice.', [4]],
            ['Las acciones y el tono de voz son pistas de cómo se siente alguien.', [1]],
          ], 'Escrito: it says so. Sale de una pista: you can deduce it. Sin pistas: it does not say.'),
          margen('«Nina yawns (bosteza) and closes her eyes in class.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Nina is sleepy (tiene sueño).', 'Nina has a brother.', 'Nina closes her eyes.'], 'Compara cada frase con lo escrito y con las pistas.',
            'Cerrar los ojos está escrito; el sueño se deduce; del hermano no se habla.')],
        ['Paso a paso: otra palabra, misma idea',
          mira('Cambiar una palabra está bien si la oración **sigue contando lo mismo**.', [['The puppy is', 'tiny.'], ['very small', 'very strong'], ['The room is', 'quiet.'], ['quite', 'calm']], [
            ['«Tiny» es diminuto: busca una opción que diga lo mismo.', [1]],
            ['«Very small», muy pequeño, cuenta lo mismo.', [2, 1]],
            ['«Very strong» es muy fuerte: es otra idea.', [], undefined, [3]],
            ['«Quiet», tranquilo, se parece en la forma a «quite», bastante.', [5, 6]],
            ['No te guíes por la forma: sirve «calm», tranquilo.', [7, 5], undefined, [6]],
            ['Prueba la opción en la oración completa antes de decidir.', [4, 7]],
          ], 'Escoge por el sentido, no porque las palabras se parezcan.'),
          toca('«The test was easy.» Toca la que dice **lo mismo**.', [0], ['It was not difficult.', 'It was not easy.', 'It was very expensive.'],
            'Piensa en contrarios: qué no fue la prueba.', 'Si fue fácil, no fue difícil.')],
        ['Paso a paso: la prueba que desmiente',
          mira('La frase falsa **cambia un detalle**: la cosa, el lugar, la cantidad o el deseo.', [['Eva wants to visit the museum.'], ['She pays with her card.'], ['“Eva wants to visit the zoo.”'], ['“She pays in cash.”']], [
            ['La primera falsa cambió el lugar: habla del zoológico, «zoo».', [2]],
            ['El texto dice «the museum»: queda desmentida.', [0], { 0: 'prueba' }, [2]],
            ['«Cash» es efectivo: billetes y monedas.', [3]],
            ['Ella paga con tarjeta, «card»: la otra frase también es falsa.', [1], { 1: 'prueba' }, [3]],
            ['La prueba es una sola oración: la que habla del mismo detalle.', [0, 1]],
          ], 'Halla el detalle cambiado y la oración del texto que dice lo correcto.'),
          toca('Es falso que «Tom works in the morning». Toca la oración que lo **desmiente**.', [1], ['Tom works at a bakery.', 'He starts at nine at night.', 'He likes warm bread.'],
            'Busca la que habla de a qué hora trabaja.', 'Si empieza a las nueve de la noche, no trabaja de mañana.')],
        ['Errores que quitan puntos al ser cortés',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“Do you mind?” — “Yes, go ahead.”', '— “No, go ahead.”'], ['“Some tea?” — “Yes, I like.”', '— “Yes, please.”'], ['“Thank you!” — “Please.”', '— “You’re welcome.”'], ['“I’m so sorry!” — “You’re welcome.”', '— “That’s OK.”'], ['You step on someone’s foot: “Thank you.”', '“Sorry!”']], [
            ['«Yes, go ahead» se contradice: «yes» dice que sí molesta.', [1], undefined, [0]],
            ['A «Some tea?» se contesta «Yes, please», no «Yes, I like».', [3], undefined, [2]],
            ['«Please» sirve para pedir; a las gracias, «You’re welcome».', [5], undefined, [4]],
            ['A una disculpa se tranquiliza: «That’s OK», está bien.', [7], undefined, [6]],
            ['Si pisas a alguien, «step on», lo que va es «Sorry».', [9], undefined, [8]],
            ['«No problem», sin problema, sirve ante unas gracias o una disculpa.', [5, 7]],
          ], 'Cada situación tiene su fórmula: no cruces la de las gracias con la de la disculpa.'),
          toca('Toca los **dos** intercambios bien contestados.', [0, 2], ['“Thanks!” — “My pleasure.”', '“Thanks!” — “Yes, please.”', '“Some bread?” — “No, thanks.”', '“Some bread?” — “You’re welcome.”'],
            'Di qué pasa en cada uno: unas gracias o un ofrecimiento.', 'A las gracias, «my pleasure»; a un ofrecimiento, «no, thanks».')],
      ],
    },
    practica: {
      'Desde cero: la tienda de ropa': ['en-parejas'],
      'Desde cero: ser amable en inglés': ['en-arma'],
      'Pedir y ofrecer': ['en-dialogo'],
      'Do you mind?': ['en-hueco'],
      'Paso a paso: ofrecer, pedir permiso o rechazar': ['en-arma'],
      'Paso a paso: la respuesta dice sí o no': ['en-dialogo'],
      'Quejas, gracias y disculpas': ['en-hueco'],
      'Paso a paso: la situación y su respuesta': ['en-arma'],
      'Paso a paso: qué hace cada párrafo': ['en-lee'],
      'Paso a paso: dicho, deducido o ausente': ['en-dialogo'],
      'Paso a paso: la prueba que desmiente': ['en-lee'],
      'Errores que quitan puntos al ser cortés': ['en-habla'],
    },
    cierre: 'Nombra la situación, mira quién hace la acción y escoge la fórmula amable que le toca.',
  });

  // ============================================================================================================ 3 · Feelings and plans
  xpDetalla('icf-en-dialogos-3', {
    antes: [
      ['Desde cero: un viaje del curso',
        mira('Empecemos desde cero con las **cosas** de un paseo que organiza un curso.', [['class', 'trip', 'desert'], ['meeting', 'plane', 'bus'], ['money', 'family', 'fair'], ['food', 'juice', 'ticket'], ['speaker', 'pillow', 'museum'], ['floor', 'silence', 'month']], [
          ['«Class» es el curso o la clase, «trip», viaje, y «desert», desierto.', [0, 1, 2]],
          ['«Meeting» es reunión, «plane», avión, y «bus», bus.', [3, 4, 5]],
          ['«Money» es plata, «family», familia, y «fair», feria.', [6, 7, 8]],
          ['«Food» es comida, «juice», jugo, y «ticket», pasaje o boleta.', [9, 10, 11]],
          ['«Speaker» es parlante, «pillow», almohada, y «museum», museo.', [12, 13, 14]],
          ['«Floor» es piso, «silence», silencio, y «month», mes.', [15, 16, 17]],
        ], 'trip viaje, meeting reunión, plane avión, fair feria, pillow almohada.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['reunión', 'feria', 'almohada', 'avión'], [3, 2, 0, 1],
          ['plane', 'pillow', 'meeting', 'fair'], 'Piensa cuál vuela y cuál se usa para dormir.',
          'plane avión, pillow almohada, meeting reunión y fair feria.')],
      ['Desde cero: las acciones del plan',
        mira('Los **verbos** para hacer planes. Al final, tres pasados que cambian mucho.', [['dream', 'decide', 'listen'], ['agree', 'answer', 'suggest'], ['fly', 'pay', 'sell'], ['count', 'sing', 'laugh'], ['leave', 'bring', 'visit'], ['say → said', 'sell → sold', 'think → thought']], [
          ['«Dream» es soñar, «decide», decidir, y «listen», escuchar.', [0, 1, 2]],
          ['«Agree» es estar de acuerdo, «answer», contestar, y «suggest», proponer.', [3, 4, 5]],
          ['«Fly» es volar o ir en avión, «pay», pagar, y «sell», vender.', [6, 7, 8]],
          ['«Count» es contar números, «sing», cantar, y «laugh», reírse.', [9, 10, 11]],
          ['«Leave» es salir, «bring», llevar o traer, y «visit», visitar.', [12, 13, 14]],
          ['En pasado: «said», dijo; «sold», vendió; «thought», pensó.', [15, 16, 17]],
        ], 'suggest proponer, fly ir en avión, sell vender, leave salir, bring llevar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['proponer', 'vender', 'salir'], [1, 2, 0],
          ['sell', 'leave', 'suggest'], 'Imagina cada uno en la reunión, en la feria o el día del viaje.',
          'sell vender, leave salir y suggest proponer.')],
      ['Desde cero: más palabras de ánimo',
        mira('Para entender a la gente hacen falta más palabras de **sentimiento**.', [['proud', 'excited', 'disappointed'], ['exhausted', 'worried'], ['calm', 'comfortable', 'ready'], ['brilliant', 'enough', 'almost'], ['quietly', 'at the beginning'], ['for the first time'], ['everybody', 'nobody', 'ill']], [
          ['«Proud» es orgulloso, «excited», emocionado, y «disappointed», decepcionado.', [0, 1, 2]],
          ['«Exhausted» es agotado y «worried», preocupado.', [3, 4]],
          ['«Calm» es tranquilo, «comfortable», cómodo, y «ready», listo.', [5, 6, 7]],
          ['«Brilliant» es brillante, «enough», suficiente, y «almost», casi.', [8, 9, 10]],
          ['«Quietly» es en voz baja, y «at the beginning», al comienzo.', [11, 12]],
          ['«For the first time» quiere decir por primera vez.', [13]],
          ['«Everybody» es todos, «nobody», nadie, e «ill», enfermo.', [14, 15, 16]],
        ], 'proud orgulloso, disappointed decepcionado, worried preocupado, calm tranquilo.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['orgulloso', 'decepcionado', 'cómodo', 'suficiente'], [2, 3, 0, 1],
          ['comfortable', 'enough', 'proud', 'disappointed'], 'Piensa en una silla, en una cuenta de plata y en dos maneras de sentirse.',
          'comfortable cómodo, enough suficiente, proud orgulloso y disappointed decepcionado.')],
    ],
    luego: {
      'Cómo se siente': [
        ['Paso a paso: la noticia y su reacción',
          mira('Primero nombra la noticia: ¿es **triste**, **buena**, un **problema** o una **despedida**?', [['I lost my wallet.', 'What a pity!'], ['I got the job!', 'That’s great news! Congratulations!'], ['My suitcase is too heavy.', 'Let me help you, I’ll do it.'], ['We’re leaving. Bye!', 'Enjoy your day!']], [
            ['Perder la billetera es triste: «What a pity», qué lástima.', [0, 1], { 0: 'triste' }],
            ['«I got the job», conseguí el empleo: «great news», gran noticia.', [2, 3], { 1: 'logro' }],
            ['A un logro también se dice «Congratulations!», felicitaciones.', [3]],
            ['Una maleta muy pesada es un problema: «Let me help you», te ayudo.', [4, 5], { 2: 'problema' }],
            ['Quien se va recibe un buen deseo: «Enjoy your day», disfruta tu día.', [6, 7], { 3: 'despedida' }],
            ['«Have a nice…» desea algo bueno: «Have a nice weekend».', [7]],
            ['«I’ll» junta «I will»: «I’ll call you» es yo te llamo.', [5]],
          ], 'Triste: lamenta. Logro: celebra. Problema: ofrece ayuda. Despedida: desea algo bueno.'),
          margen('Pon al margen la reacción de cada noticia.', ['What a pity!', 'Let me help you.', 'That’s great news!', 'Enjoy the party!'], [2, 3, 1, 0],
            ['I passed the exam!', 'I’m going to a party now.', 'My bike has a flat tyre (pinchada).', 'My team lost again.'], 'Di en cada línea si es logro, salida, problema o mala noticia.',
            'Pasar se celebra, la fiesta se disfruta, la llanta pide ayuda y perder da lástima.')],
        ['Paso a paso: cuando el ánimo cambia',
          mira('Para ver un **cambio** de ánimo, mira cómo estaba alguien **antes** y cómo **después**.', [['Hugo was nervous before the play.'], ['His friends told him a joke.'], ['After that, he felt calm.'], ['The play started at seven.']], [
            ['«Nervous before the play»: antes de la obra estaba nervioso.', [0], { 0: 'antes' }],
            ['Contarle un chiste, «joke», es un hecho: aún no dice cómo se siente.', [1]],
            ['«He felt calm», se sintió tranquilo: ahí aparece el cambio.', [2], { 2: 'cambio' }],
            ['La hora de la obra no dice nada sobre Hugo.', [3]],
            ['«After that», después de eso, y «felt», se sintió, suelen anunciarlo.', [2]],
            ['La apuesta es una idea; la prueba es la oración que la demuestra.', [2]],
          ], 'La prueba de un cambio es la oración con el sentimiento nuevo.'),
          toca('Toca la oración que muestra que Lía **cambió** de ánimo.', [2], ['Lía was bored (aburrida) at home.', 'Her cousin (prima) brought a game.', 'Soon (pronto) she was very excited.', 'The game had dice (dados).'],
            'Primero mira cómo estaba al comienzo y busca un sentimiento distinto.', 'De aburrida pasó a estar muy emocionada.')],
      ],
      'Planes y promesas': [
        ['Paso a paso: ubicar cada hecho',
          mira('Cada hecho tiene su **momento**. Mira el **verbo** y las palabras de tiempo.', [['On Monday we chose a song.'], ['On Wednesday we practised.'], ['On Friday we will sing.']], [
            ['«Chose», escogimos, es pasado: ocurrió el lunes.', [0], { 0: 'primero' }],
            ['«Practised», ensayamos: también es pasado, el miércoles.', [1], { 1: 'después' }],
            ['«Will sing», cantaremos, todavía no pasa.', [2], { 2: 'falta' }],
            ['«On» con un día lo ubica: el viernes es «on Friday».', [2]],
            ['Un texto puede nombrar el momento: una reunión, una feria o un viaje.', [0, 1, 2]],
            ['Lo que lleva «will» va en el momento que aún no llega.', [2]],
          ], 'Los pasados se ordenan con las palabras de tiempo; will queda para lo que viene.'),
          margen('Pon al margen cuándo pasa cada cosa.', ['primero', 'después', 'en el futuro'], [2, 0, 1],
            ['Tomorrow we will paint the wall.', 'Last Sunday we bought the paint.', 'Yesterday we cleaned the wall.'], 'Compara las palabras de tiempo: cuál queda más lejos de hoy.',
            'El domingo pasado fue antes que ayer, y mañana todavía no llega.')],
      ],
      '¿De acuerdo?': [
        ['Paso a paso: de acuerdo o no',
          mira('Alguien **propone** algo. La respuesta lo **apoya** o prefiere **otra cosa**.', [['Let’s eat pizza.'], ['I agree.'], ['That’s true.'], ['I don’t agree.'], ['I’d prefer soup.']], [
            ['La propuesta: comamos pizza. Mira qué contesta cada uno.', [0]],
            ['«I agree» es estoy de acuerdo.', [1], { 1: 'agrees' }],
            ['«That’s true», eso es cierto, también apoya.', [2], { 2: 'agrees' }],
            ['«I don’t agree» es no estoy de acuerdo: el «don’t» lo voltea.', [3], { 3: 'disagrees' }],
            ['«I’d prefer», preferiría, propone otra cosa.', [4], { 4: 'disagrees' }],
            ['«Agrees» es está de acuerdo; «disagrees», no lo está.', [1, 3]],
            ['Pregunta si quien habla seguiría con la misma idea.', [0]],
          ], 'Apoyar es seguir la misma idea; preferir otra o negarla es no estar de acuerdo.'),
          margen('Pon al margen si cada respuesta apoya o no.', ['agrees', 'disagrees'], [1, 0],
            ['I’m not sure that’s a good plan.', 'Yes, I think the same.'], 'Mira si la persona se une a la idea o la pone en duda.',
            'Dudar del plan es no apoyar; pensar igual es estar de acuerdo.')],
        ['Paso a paso: quién dijo qué',
          mira('Cada intervención trae **las palabras**, un **verbo de decir** y un **nombre**.', [['“Let’s paint it yellow,” suggested Iris.'], ['“No way,” replied Beto.'], ['“Why not white?” asked Gina quietly.']], [
            ['«Suggested», propuso: la idea del amarillo es de Iris.', [0], { 0: 'Iris' }],
            ['«Replied» es respondió, y «No way», de ninguna manera: habla Beto.', [1], { 1: 'Beto' }],
            ['«Asked», preguntó: Gina lo dijo en voz baja, «quietly».', [2], { 2: 'Gina' }],
            ['«Why not…?», ¿por qué no…?, propone otra opción.', [2]],
            ['También verás «said», dijo, y «answered», contestó.', [0, 1]],
            ['Una idea contada con otras palabras sigue siendo de quien la dijo.', [0]],
          ], 'Busca el nombre pegado al verbo de decir: said, asked, answered o suggested.'),
          margen('«“I’m cold,” said Sami. “Take my coat,” answered Lola. “Let’s go in,” suggested Ramiro.» ¿Quién?', ['Sami', 'Lola', 'Ramiro'], [1, 2, 0],
            ['offers a coat (abrigo)', 'wants to go inside', 'feels cold'], 'Vuelve al texto: une cada idea con las palabras y su nombre.',
            'Lola ofrece el abrigo, Ramiro propone entrar y Sami siente frío.')],
        ['Paso a paso: el sentimiento con otras palabras',
          mira('Antes de cambiar una palabra de ánimo, piensa **qué pasó** para sentirse así.', [['I am', 'glad', 'today.'], ['happy', 'sad'], ['The child is', 'scared.'], ['afraid', 'proud']], [
            ['«Glad» es contento, y «happy» dice lo mismo.', [1, 3]],
            ['«Sad», triste, es lo contrario: no sirve.', [], undefined, [4]],
            ['«Scared» es asustado; «afraid» cuenta lo mismo.', [6, 7]],
            ['«Proud», orgulloso, es otro sentimiento: se descarta.', [], undefined, [8]],
            ['Una opción puede ser «not» con un adjetivo: dice lo que alguien no está.', [1]],
            ['Prueba la opción en la oración y mira si la historia sigue igual.', [5, 7]],
          ], 'Sirve la opción que cuenta el mismo sentimiento, a veces con dos palabras.'),
          toca('«Leo is not well.» Toca la que dice **lo mismo**.', [0], ['Leo is ill.', 'Leo is proud.', 'Leo is ready.'],
            '«Not well» habla de la salud.', 'No estar bien de salud es estar «ill», enfermo.')],
        ['Paso a paso: la oración que desmiente',
          mira('Cada frase **falsa** cambia un detalle: el día, la hora, el transporte o el plan.', [['The team travels on Sunday.'], ['They will go by train.'], ['“The team travels on Friday.”'], ['“They will go by boat.”']], [
            ['La primera falsa habla del día: ¿viernes o domingo?', [2]],
            ['El texto dice «on Sunday»: esa oración la desmiente.', [0], { 0: 'prueba' }, [2]],
            ['La segunda habla de cómo viajan: en barco, «boat».', [3]],
            ['«By train», en tren: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['La prueba habla del mismo tema, aunque use otras palabras.', [0, 1]],
          ], 'Mira qué detalle cambió la frase falsa y busca la oración que lo dice bien.'),
          toca('Es falso que «The concert is free (gratis)». Toca la oración que lo **desmiente**.', [1], ['The concert is in the park.', 'Each ticket costs ten dollars.', 'Many people will go.'],
            'Busca la que habla de pagar.', 'Si la boleta cuesta, el concierto no es gratis.')],
        ['Errores que quitan puntos al reaccionar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“I lost my keys.” — “Congratulations!”', '— “Oh, I’m so sorry.”'], ['I am agree.', 'I agree.'], ['The class is long. I’m boring.', 'I’m bored.'], ['I will to help you.', 'I will help you.'], ['I’d rather to walk.', 'I’d rather walk.']], [
            ['A una mala noticia no se felicita: se lamenta.', [1], undefined, [0]],
            ['«Agree» ya es verbo: va sin «am».', [3], undefined, [2]],
            ['«Boring» es que aburre a otros; si tú lo sientes, «bored».', [5], undefined, [4]],
            ['Después de «will» el verbo va solo, sin «to».', [7], undefined, [6]],
            ['Después de «I’d rather» tampoco va «to».', [9], undefined, [8]],
            ['Revisa el sentimiento primero y luego cómo está armada la frase.', [1, 3, 5, 7, 9]],
          ], 'I agree sin am; bored para lo que sientes; will y I’d rather sin to.'),
          toca('Toca las **dos** frases bien escritas.', [1, 2], ['He will to come.', 'He will come.', 'She’d rather stay.', 'She’d rather to stay.'],
            'Fíjate en si sobra una palabra antes del verbo.', '«Will come» y «she’d rather stay» van sin «to».')],
      ],
    },
    practica: {
      'Desde cero: palabras para sentir': ['en-parejas'],
      'Cómo se siente': ['en-arma'],
      'Paso a paso: la noticia y su reacción': ['en-dialogo'],
      'Paso a paso: cuando el ánimo cambia': ['en-arma'],
      'Planes y promesas': ['en-hueco', 'en-dialogo'],
      'Paso a paso: ubicar cada hecho': ['en-arma'],
      '¿De acuerdo?': ['en-hueco'],
      'Paso a paso: de acuerdo o no': ['en-dialogo'],
      'Paso a paso: quién dijo qué': ['en-lee'],
      'Paso a paso: la oración que desmiente': ['en-lee'],
      'Errores que quitan puntos al reaccionar': ['en-habla'],
    },
    cierre: 'Nombra la emoción, mira el plan y el auxiliar, y contesta como lo haría alguien que escucha.',
  });
}
;
//#archivo js/explora-det-icf-en-gramatica.js
// Lecciones muy detalladas del mundo «icf-en-gramatica» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cada idea de gramática en español con la palabra
// inglesa a la vista, y los ejercicios intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Verbs and tenses
  xpDetalla('icf-en-gramatica-1', {
    antes: [
      ['Desde cero: cuándo pasa algo',
        mira('Empecemos desde cero. Un **verbo** dice la acción, y su **forma** cuenta **cuándo** pasa.', [['yesterday', 'now', 'tomorrow'], ['I cooked.', 'I cook.', 'I will cook.'], ['the past', 'the present', 'the future'], ['last', 'ago', 'next', 'tonight', 'this afternoon']], [
          ['«Yesterday» es ayer, «now», ahora, y «tomorrow», mañana.', [0, 1, 2]],
          ['«The past» es el pasado, «the present», el presente, y «the future», lo que viene.', [6, 7, 8]],
          ['«I cooked» es cociné: la terminación «-ed» manda la acción al pasado.', [3, 0]],
          ['«I cook» es yo cocino: el verbo sin nada habla del presente.', [4, 1]],
          ['«I will cook» es cocinaré: la palabra «will» anuncia el futuro.', [5, 2]],
          ['«Last» es pasado o último, como «last year», el año pasado; «ago», hace: «a week ago».', [9, 10]],
          ['«Next» es próximo, «tonight», esta noche, y «this afternoon», esta tarde.', [11, 12, 13]],
        ], 'El verbo cambia de forma según cuándo pasa; las palabras de tiempo ayudan a saberlo.'),
        toca('Toca las frases que hablan de algo que **ya pasó**.', [0, 2], ['last Monday', 'next week', 'two days ago', 'tomorrow night'],
          'Dos miran hacia atrás y dos hacia adelante.', '«Last Monday», el lunes pasado, y «two days ago», hace dos días.')],
      ['Desde cero: la gente y las cosas',
        mira('Las historias de esta lección usan estas **palabras**. Léelas en voz alta, sin afán.', [['grandfather', 'grandmother', 'uncle'], ['factory', 'river', 'garage'], ['blanket', 'box', 'spider'], ['wheel', 'chain', 'brake'], ['pedal', 'spoke', 'bicycle'], ['knee', 'hand', 'stomach']], [
          ['«Grandfather» es abuelo, «grandmother», abuela, y «uncle», tío.', [0, 1, 2]],
          ['«Factory» es fábrica, «river», río, y «garage», el cuarto del carro.', [3, 4, 5]],
          ['«Blanket» es cobija, «box», caja, y «spider», araña.', [6, 7, 8]],
          ['«Wheel» es rueda, «chain», cadena, y «brake», freno.', [9, 10, 11]],
          ['«Pedal» es pedal, «spoke», el radio de una rueda, y «bicycle», bicicleta.', [12, 13, 14]],
          ['«Knee» es rodilla, «hand», mano, y «stomach», estómago.', [15, 16, 17]],
        ], 'grandfather abuelo, factory fábrica, blanket cobija, wheel rueda, knee rodilla.'),
        mira('Y las palabras que dicen **cómo** es algo, o cómo y cuándo pasa.', [['weak', 'difficult', 'empty'], ['old', 'young', 'sad', 'afraid'], ['piece', 'sandwich', 'car'], ['together', 'slowly', 'too'], ['first time', 'one day', 'someone'], ['because of', 'still'], ['stay', 'must', 'how much']], [
          ['«Weak» es débil, «difficult», difícil, y «empty», vacío.', [0, 1, 2]],
          ['«Old» es viejo, «young», joven, «sad», triste, y «afraid», asustado.', [3, 4, 5, 6]],
          ['«Piece» es pieza, «sandwich», sánduche, y «car», carro.', [7, 8, 9]],
          ['«Together» es juntos, «slowly», despacio, y «too», también.', [10, 11, 12]],
          ['«First time» es primera vez, «one day», algún día, y «someone», alguien.', [13, 14, 15]],
          ['«Because of» es por o a causa de una cosa, y «still», todavía.', [16, 17]],
          ['«Stay» es quedarse, «must», tener que, y «how much», cuánto.', [18, 19, 20]],
        ], 'weak débil, together juntos, too también, still todavía, stay quedarse.'),
        margen('Pon al margen qué quiere decir cada grupo de palabras.', ['una caja vacía', 'una cobija vieja', 'manos débiles'], [2, 0, 1],
          ['weak hands', 'an empty box', 'an old blanket'], 'En cada grupo, la última palabra dice de qué cosa se habla.',
          '«Weak hands», manos débiles; «empty box», caja vacía; «old blanket», cobija vieja.')],
      ['Desde cero: las acciones y su pasado',
        mira('Algunos verbos **cambian** en el pasado: son irregulares y se aprenden en parejas.', [['buy', 'bought'], ['take', 'took'], ['ride', 'rode'], ['cost', 'cost'], ['find', 'found'], ['choose', 'chose'], ['tell', 'told']], [
          ['«Buy» es comprar y su pasado es «bought», compró.', [0, 1]],
          ['«Take» es llevar; en pasado es «took», llevó.', [2, 3]],
          ['«Ride» es montar en bicicleta y su pasado es «rode».', [4, 5]],
          ['«Cost», costar, no cambia: el pasado también se escribe «cost».', [6, 7]],
          ['«Find» es encontrar y pasa a «found», encontró.', [8, 9]],
          ['«Choose» es escoger y pasa a «chose», escogió.', [10, 11]],
          ['«Tell» es contar o decirle algo a alguien: en pasado, «told».', [12, 13]],
        ], 'bought, took, rode, cost, found, chose y told son pasados que no siguen la regla de -ed.'),
        mira('Y los demás **verbos** de las historias.', [['repair', 'ask', 'watch'], ['smile', 'stop', 'learn'], ['finish', 'paint', 'look for'], ['turn on', 'turn off', 'hurt'], ['know', 'bring', 'come'], ['give', 'break', 'run away'], 'look sad'], [
          ['«Repair» es arreglar, «ask», preguntar o pedir, y «watch», mirar.', [0, 1, 2]],
          ['«Smile» es sonreír, «stop», parar o dejar de, y «learn», aprender.', [3, 4, 5]],
          ['«Finish» es terminar, «paint», pintar, y «look for», buscar.', [6, 7, 8]],
          ['«Turn on» es prender, «turn off», apagar, y «hurt», doler.', [9, 10, 11]],
          ['«Know» es saber o conocer, «bring», traer, y «come», venir.', [12, 13, 14]],
          ['«Give» es dar, «break», dañarse o romper, y «run away», escaparse.', [15, 16, 17]],
          ['Cuando alguien «looks sad», se ve triste: «look» con un adjetivo es verse.', [18]],
        ], 'repair arreglar, turn off apagar, hurt doler, know saber, bring traer.'),
        margen('Vuelve a los irregulares: pon al margen qué quiere decir cada pasado.', ['compró', 'encontró', 'contó', 'montó'], [3, 2, 1, 0],
          ['rode', 'told', 'found', 'bought'], 'Recuerda primero de qué verbo en presente sale cada forma.',
          'rode montó, told contó, found encontró y bought compró.')],
    ],
    luego: {
      'Desde cero: el verbo cambia con el tiempo': [
        ['Paso a paso: ¿antes, hoy o después?',
          mira('Para saber **cuándo** pasa, mira primero **solo el verbo**.', [['My aunt', 'sold', 'her car.'], ['My aunt', 'sells', 'cars.'], ['My aunt', 'will sell', 'her car.'], ['The ticket', 'cost', 'a lot.'], ['The ticket', 'costs', 'a lot.']], [
            ['«Sold» es el pasado de «sell», vender: eso fue antes, «before».', [1], { 0: 'before' }],
            ['«Sells», con -s, habla de hoy, «now»: ella vende carros.', [4], { 1: 'now' }],
            ['«Will sell» es venderá: todavía no pasa, está en «the future».', [7], { 2: 'the future' }],
            ['Un solo tiquete y «cost» sin -s: es pasado, costó.', [9, 10], { 3: 'before' }],
            ['Para decir cuesta, hoy, haría falta la -s: «costs».', [12, 13], { 4: 'now' }],
            ['Cada frase tiene su pista dentro del verbo, aunque no diga la fecha.', [1, 4, 7, 10, 13]],
          ], 'Antes: -ed o irregular. Hoy: forma normal o con -s. Futuro: will.'),
          margen('Pon al margen el momento de cada oración.', ['before', 'now', 'the future'], [2, 0, 1],
            ['She will call me.', 'He drank (tomó) his juice (jugo).', 'Juan speaks French (francés).'], 'Mira cada verbo: ¿lleva un ayudante, una -s o cambió su forma?',
            '«Will call» es futuro, «drank» ya pasó y «speaks» es de hoy.')],
      ],
      '¿Terminó o llega hasta hoy?': [
        ['Paso a paso: have, has y el participio',
          mira('Para unir el pasado con hoy se usan **have** o **has** y una tercera forma del verbo.', [['I, you, we, they', 'have'], ['he, she, it', 'has'], ['work → worked', 'live → lived'], ['be → been', 'see → seen', 'eat → eaten'], ['Everybody', 'has', 'left.']], [
            ['Con «I», «you», «we» y «they» va «have».', [0, 1]],
            ['Con «he», «she», «it» y una sola persona o cosa va «has».', [2, 3]],
            ['La tercera forma se llama participio: en los regulares termina en -ed.', [4, 5]],
            ['Hay irregulares: «been», estado; «seen», visto; «eaten», comido.', [6, 7, 8]],
            ['Juntos cuentan algo que llega hasta hoy: «I have eaten», he comido.', [1, 8]],
            ['«Everybody», todos, también cuenta como uno: «Everybody has left».', [9, 10, 11]],
          ], 'Have o has + participio. El participio regular lleva -ed; los irregulares se aprenden.'),
          toca('Toca las oraciones **bien armadas**.', [1, 2], ['My cousins has arrived.', 'Marta has danced.', 'We have eaten.', 'The dog have slept.'],
            'En cada una cuenta el sujeto: ¿uno solo o varios?', '«Marta has» porque es una; «we have» porque somos varios.')],
        ['Paso a paso: ¿terminó o sigue?',
          mira('Ahora decide: la acción **terminó** (finished) o **llega hasta hoy** (until now).', [['We', 'moved', 'in 2008.'], ['Last Friday', 'I', 'danced.'], ['They', 'have sold', 'fruit', 'since May.'], ['Rosa', 'has studied', 'English', 'for two months.'], ['since then']], [
            ['«We moved in 2008», nos mudamos en 2008: un año cerrado, terminó.', [1, 2], { 0: 'finished' }],
            ['«Last Friday», el viernes pasado, también cierra el momento.', [3, 5], { 1: 'finished' }],
            ['«Since May», desde mayo: todavía venden fruta, llega hasta hoy.', [7, 9], { 2: 'until now' }],
            ['«For two months», dos meses ya, con «has»: Rosa sigue estudiando.', [11, 13], { 3: 'until now' }],
            ['«Since then» quiere decir desde entonces: también llega hasta ahora.', [14], { 4: 'until now' }],
            ['Cuidado: no mires solo «for»; mira si la oración lleva «have» o «has».', [11, 13]],
          ], 'Año cerrado, yesterday o last: terminó. Have o has con since o for: llega hasta hoy.'),
          margen('Pon al margen si cada oración terminó o llega hasta hoy.', ['finished', 'until now'], [1, 0],
            ['I have worked here since June.', 'My uncle sang at a party last night.'], 'Busca en cada línea las palabras de tiempo y el verbo.',
            '«Have worked… since» sigue hasta hoy; «sang… last night» ya terminó.')],
      ],
      'Mañana': [
        ['Paso a paso: will, won’t y los planes',
          mira('El futuro también se **niega**, y a veces se anuncia con un verbo en **-ing**.', [['will', 'go'], ['will not', '=', 'won’t'], ['I', 'won’t', 'be', 'late.'], ['She', 'is coming', 'today.'], ['He', 'is bringing', 'bread.']], [
            ['«Will» va antes del verbo para hablar de lo que viene: «will go», irá.', [0, 1]],
            ['«Won’t» junta «will not» y suena «uóunt».', [2, 3, 4]],
            ['«I won’t be late» quiere decir: no llegaré tarde.', [5, 6, 7, 8]],
            ['Con «is» y -ing se anuncia un plan cercano: «She is coming today».', [9, 10, 11]],
            ['«He is bringing bread»: él va a traer pan.', [12, 13, 14]],
            ['La palabra de tiempo y el sentido dicen si es ahora o más tarde.', [11]],
          ], 'Will y won’t hablan del futuro; am, is o are con -ing pueden anunciar un plan.'),
          toca('Toca las oraciones que hablan del **futuro**.', [0, 2], ['We won’t leave early.', 'I lost (perdí) my keys (llaves).', 'She will travel (viajar) soon.', 'He cooks every day.'],
            'Busca la palabra que anuncia lo que todavía no pasa.', '«Won’t leave» y «will travel» miran hacia adelante.')],
        ['Paso a paso: reconocer cada tiempo',
          mira('Cuatro formas del mismo verbo. El **ayudante** que va antes te dice cuál es.', [['She', 'sang', 'a song.'], ['She', 'was singing', 'at noon.'], ['She', 'has sung', 'many songs.'], ['She', 'won’t sing', 'tomorrow.']], [
            ['«Sang», cantó, es una acción terminada: en inglés, «a finished action».', [1], { 0: 'terminada' }],
            ['«Was singing», estaba cantando: «an action in progress», en curso.', [4], { 1: 'en curso' }],
            ['La señal de lo que estaba en curso es «was» o «were» con -ing.', [4]],
            ['«Has sung» es «something until now»: algo que llega hasta hoy.', [7], { 2: 'hasta hoy' }],
            ['«Won’t sing», no cantará, es «something about the future».', [10], { 3: 'futuro' }],
            ['«In the past» es en el pasado: así se completan esas etiquetas.', [1, 4]],
          ], 'Pasado simple: terminado. Was -ing: en curso. Has: hasta hoy. Will o won’t: futuro.'),
          margen('Pon al margen qué cuenta cada oración.', ['a finished action', 'in progress in the past', 'something until now', 'about the future'], [1, 3, 0, 2],
            ['We were eating rice.', 'It will be cold.', 'My dad repaired the door.', 'I have found my pen.'], 'En cada línea busca el ayudante; si no hay, mira la forma del verbo.',
            '«Were eating» en curso, «will be» futuro, «repaired» terminado, «have found» hasta hoy.')],
        ['Paso a paso: he, him y it',
          mira('Los **pronombres** son palabras cortas que evitan repetir un nombre.', [['Iván', 'has', 'an apple.'], ['He', 'washes it.'], ['Lucía', 'sees', 'Iván.'], ['She', 'talks to him.']], [
            ['«He» reemplaza a un hombre: en la segunda línea, a Iván.', [3, 0]],
            ['«It» reemplaza a una cosa o a un animal: aquí, a la manzana.', [4, 2]],
            ['«Washes it» es la lava: ¿qué se lava aquí? La manzana.', [4, 2]],
            ['«She» es Lucía, la mujer que habla en la última línea.', [8, 5]],
            ['«Him» también es él, cuando recibe la acción: habla con él.', [9, 7]],
            ['Prueba: pon el nombre en lugar del pronombre y mira si tiene sentido.', [3, 9]],
            ['Entre dos cosas, escoge la que sí puede recibir esa acción.', [4]],
          ], 'He y him: un hombre; she: una mujer; it: una cosa. Prueba cuál encaja con la acción.'),
          toca('«Sofía has a pencil and a book. She reads it.» Toca lo que reemplaza **it**.', [2], ['Sofía', 'a pencil', 'a book'],
            'Mira la acción y pregunta con cuál cosa tiene sentido.', 'Lo que se lee es el libro: ahí «it» es «a book».')],
        ['Paso a paso: decir lo mismo con otras palabras',
          mira('Dos expresiones pueden contar **casi lo mismo**. Primero hay que saber qué dice cada una.', [['big', '=', 'large'], ['begin', '=', 'start'], ['quick', '=', 'fast'], ['I do not live there any more.'], ['He stopped smoking.'], ['discover', 'complete', 'lose'], ['little', '=', 'small'], ['end', '=', 'finish'], ['glad', '=', 'happy']], [
            ['«Big» y «large» quieren decir grande: son sinónimos.', [0, 2]],
            ['«Begin» y «start» son empezar; «quick» y «fast», rápido.', [3, 5, 6, 8]],
            ['«Not any more» es ya no: ya no vivo allá.', [9]],
            ['«Stopped smoking» es dejó de fumar: «stop» con -ing es dejar de.', [10]],
            ['«Discover» es descubrir, «complete», completar, y «lose», perder: «lost».', [11, 12, 13]],
            ['«Little» y «small» son pequeño; «end» y «finish», terminar; «glad» y «happy», contento.', [14, 16, 17, 19, 20, 22]],
            ['El reemplazo va en el mismo tiempo: si una está en pasado, la otra también.', [3, 5]],
          ], 'Sinónimo: otra forma de decir la misma idea, en el mismo tiempo.'),
          margen('Pon al margen la palabra que puede reemplazar a una de cada oración.', ['small', 'finish', 'happy'], [2, 0, 1],
            ['She is glad today.', 'It is a little dog.', 'We end at two.'], 'En cada línea hay una palabra que tiene un sinónimo.',
            '«Glad» equivale a «happy», «little» a «small» y «end» a «finish».')],
        ['Paso a paso: ordenar una historia',
          mira('Para ordenar lo que pasó, busca **edades, años** y palabras de tiempo.', [['As a child,', 'Rosa planted a tree.'], ['Later,', 'her family moved away.'], ['Ten years later,', 'she saw the tree again.'], ['Yesterday,', 'she cleaned the garden.'], ['Tomorrow', 'she will pick the fruit.']], [
            ['«As a child», de niña, es lo más antiguo: sembró un árbol.', [0, 1], { 0: '1' }],
            ['«Later», más tarde, su familia se fue a otro lugar.', [2, 3], { 1: '2' }],
            ['«Ten years later», diez años después, volvió a ver el árbol.', [4, 5], { 2: '3' }],
            ['«Yesterday», ayer, ya está muy cerca de hoy.', [6, 7], { 3: '4' }],
            ['«Tomorrow», con «will», va de último: todavía no pasa.', [8, 9], { 4: '5' }],
            ['Orden: lo antiguo, lo que vino después, lo reciente y al final los planes.', [0, 2, 4, 6, 8]],
          ], 'Las palabras de tiempo ordenan la historia; lo que lleva will queda al final.'),
          margen('Pon el orden en que pasa: 1, 2 o 3.', ['1', '2', '3'], [2, 0, 1],
            ['Tonight Leo will play.', 'As a boy (de niño), he learned the guitar.', 'Last week he practised a lot.'], 'Compara las palabras de tiempo y fíjate cuál lleva «will».',
            'Primero la infancia, luego la semana pasada y al final esta noche.')],
        ['Paso a paso: la oración que desmiente',
          mira('Una frase **falsa** se desmiente con la oración del texto que cuenta **otra cosa**.', [['The shop opens at nine.'], ['Mrs. Díaz sells flowers.'], ['She never works on Mondays.'], ['“The shop opens at seven.”'], ['“She sells bread.”']], [
            ['Las comillas de abajo son frases falsas. Hay que cazar la prueba.', [3, 4]],
            ['La primera falsa habla de una hora: busca la hora en el texto.', [3]],
            ['«At nine», a las nueve: esa oración desmiente lo de las siete.', [0], { 0: 'prueba' }, [3]],
            ['La otra falsa habla de lo que se vende: pan, «bread».', [4]],
            ['«Sells flowers», vende flores: esa es la prueba.', [1], { 1: 'prueba' }, [4]],
            ['Ojo con «not», «never» y los números: pueden voltear la idea.', [2]],
          ], 'Mira de qué habla la frase falsa y busca la oración del texto sobre ese mismo tema.'),
          toca('Es falso que «Lalo walks to school». Toca la oración que lo **desmiente**.', [1], ['Lalo gets up early.', 'He takes the bus to school.', 'His school is big.'],
            'Busca la oración que cuenta cómo llega.', 'Si toma el bus, no va caminando.')],
        ['Errores que quitan puntos con los tiempos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['I have seen him yesterday.', 'I saw him yesterday.'], ['She has went home.', 'She has gone home.'], ['If it will rain, we stay.', 'If it rains, we will stay.'], ['They was playing.', 'They were playing.'], ['He didn’t came.', 'He didn’t come.']], [
            ['«Yesterday» cierra el momento: va pasado simple, «I saw him».', [1], undefined, [0]],
            ['«Has» pide participio: «gone», ido. «Went» no sirve ahí.', [3], undefined, [2]],
            ['Tras «if» va el presente; «will» pasa a la otra parte.', [5], undefined, [4]],
            ['«They» son varios: van con «were».', [7], undefined, [6]],
            ['Después de «didn’t», el verbo vuelve a su forma normal: «come».', [9], undefined, [8]],
            ['Antes de escoger, mira la palabra de tiempo y el ayudante.', [1, 3, 5, 7, 9]],
          ], 'Yesterday sin have; has + participio; if sin will; they were; didn’t + forma normal.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['We have visit the museum.', 'We have visited the museum.', 'Last year we have gone there.', 'Last year we went there.'],
            'Revisa qué va después de «have» y qué pide «last year».', '«Have visited» usa participio y «last year» pide pasado simple.')],
      ],
    },
    practica: {
      'Desde cero: la gente y las cosas': ['en-parejas'],
      'Desde cero: las acciones y su pasado': ['en-arma'],
      'Paso a paso: ¿antes, hoy o después?': ['en-arma'],
      'Paso a paso: have, has y el participio': ['en-hueco'],
      'Paso a paso: ¿terminó o sigue?': ['en-lee'],
      'Lo que estaba pasando': ['en-hueco'],
      'Mañana': ['en-dialogo'],
      'Paso a paso: will, won’t y los planes': ['en-dialogo'],
      'Paso a paso: reconocer cada tiempo': ['en-arma'],
      'Paso a paso: he, him y it': ['en-hueco'],
      'Paso a paso: la oración que desmiente': ['en-lee'],
      'Errores que quitan puntos con los tiempos': ['en-habla'],
    },
    cierre: 'Mira el verbo y la palabra de tiempo: así sabes si terminó, estaba pasando, llega hasta hoy o viene.',
  });

  // ============================================================================================================ 2 · Small words that matter
  xpDetalla('icf-en-gramatica-2', {
    antes: [
      ['Desde cero: la finca de café',
        mira('Empecemos desde cero con las **cosas** de una finca de café.', [['coffee', 'farm', 'farmer'], ['mountain', 'plant', 'tree'], ['banana', 'sun', 'shade'], ['fruit', 'bean', 'harvest'], ['basket', 'bag', 'cup'], ['red', 'green', 'white']], [
          ['«Coffee» es café, «farm», finca, y «farmer», quien la trabaja.', [0, 1, 2]],
          ['«Mountain» es montaña, «plant», mata o planta, y «tree», árbol.', [3, 4, 5]],
          ['«Banana» es banano, «sun», sol, y «shade», sombra.', [6, 7, 8]],
          ['«Fruit» es fruto, «bean», grano, y «harvest», cosecha.', [9, 10, 11]],
          ['«Basket» es canasto, «bag», bolsa o costal, y «cup», taza.', [12, 13, 14]],
          ['«Red» es rojo, «green», verde, y «white», blanco.', [15, 16, 17]],
        ], 'farm finca, shade sombra, bean grano, harvest cosecha, basket canasto.'),
        mira('Y las palabras de las **personas** que visitan la finca.', [['visitor', 'family', 'tour'], ['house', 'space', 'money'], ['shoes', 'hat', 'lunch'], ['photo', 'postcard', 'machine'], ['metre', 'above', 'sea level'], ['region', 'city']], [
          ['«Visitor» es visitante, «family», familia, y «tour», recorrido guiado.', [0, 1, 2]],
          ['«House» es casa, «space», espacio, y «money», plata.', [3, 4, 5]],
          ['«Shoes» son zapatos, «hat», sombrero, y «lunch», almuerzo.', [6, 7, 8]],
          ['«Photo» es foto, «postcard», tarjeta postal, y «machine», máquina.', [9, 10, 11]],
          ['«Above sea level» es sobre el nivel del mar, y se mide en «metres».', [12, 13, 14]],
          ['«Region» es región, la zona de la que se habla, y «city», ciudad.', [15, 16]],
        ], 'visitor visitante, space espacio, money plata, machine máquina, region región.'),
        margen('Vuelve a las cosas de la finca: pon al margen cada significado.', ['sombra', 'cosecha', 'canasto', 'taza'], [3, 0, 1, 2],
          ['cup', 'shade', 'harvest', 'basket'], 'Piensa en el camino del café: la mata, la recogida y la bebida.',
          'cup taza, shade sombra, harvest cosecha y basket canasto.')],
      ['Desde cero: lo que se hace en la finca',
        mira('Ahora los **verbos**: las acciones que verás en el texto del café.', [['grow', 'need', 'pick'], ['fill', 'wash', 'dry'], ['move', 'cover', 'sell'], ['pay', 'get', 'choose'], ['learn', 'walk', 'drink'], ['book', 'bring', 'wear'], ['ask', 'include', 'taste']], [
          ['«Grow» es crecer, «need», necesitar, y «pick», recoger frutos.', [0, 1, 2]],
          ['«Fill» es llenar, «wash», lavar, y «dry», secar.', [3, 4, 5]],
          ['«Move» es mover, «cover», tapar, y «sell», vender; su pasado es «sold».', [6, 7, 8]],
          ['«Pay» es pagar, «get», recibir, y «choose», escoger.', [9, 10, 11]],
          ['«Learn» es aprender, «walk», caminar, y «drink», tomar.', [12, 13, 14]],
          ['«Book» como verbo es reservar; «bring», traer, y «wear», llevar puesto.', [15, 16, 17]],
          ['«Ask» es preguntar o pedir, «include», incluir, y «taste», saber a algo.', [18, 19, 20]],
        ], 'pick recoger, dry secar, cover tapar, book reservar, wear llevar puesto, taste saber a.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['tapar la mesa', 'llenar un costal', 'reservar un cuarto', 'vender el café'], [3, 2, 1, 0],
          ['sell the coffee', 'book a room', 'fill a bag', 'cover the table'], 'Empieza por el primer verbo de cada grupo.',
          'sell vender, book reservar, fill llenar y cover tapar.')],
      ['Desde cero: cómo, cuándo y cuánto',
        mira('Estas palabras pequeñas dicen **cómo** es algo, **cuándo** pasa o **cuánto** hay.', [['ready', 'bitter', 'sweet'], ['easy', 'difficult', 'hard'], ['every few hours', 'finally', 'at once'], ['too much', 'a lot of', 'only'], ['less than', 'even', 'half'], ['should', 'must', 'by hand']], [
          ['«Ready» es listo, «bitter», amargo, y «sweet», dulce.', [0, 1, 2]],
          ['«Easy» es fácil y «difficult», difícil: son contrarios.', [3, 4]],
          ['«Hard» es duro; si hablas de un oficio, es pesado, de mucho esfuerzo.', [5]],
          ['«Every few hours» es cada pocas horas, «finally», por último, y «at once», ya mismo.', [6, 7, 8]],
          ['«Too much» es demasiado, «a lot of», mucho, y «only», solamente.', [9, 10, 11]],
          ['«Less than» es menos de, «half», la mitad, y «even», incluso; con «not», ni siquiera.', [12, 13, 14]],
          ['«Should» es conviene, «must», hay que, y «by hand», a mano.', [15, 16, 17]],
        ], 'ready listo, bitter amargo, at once ya mismo, half la mitad, should conviene.'),
        mira('Unas pocas más y quedas listo para leer.', [['select', 'throw away'], ['immediately'], ['among', 'between'], ['about five', 'most people'], ['before']], [
          ['«Select» es seleccionar y «throw away», botar a la basura.', [0, 1]],
          ['«Immediately» es enseguida, sin esperar nada.', [2]],
          ['«Among» es en medio de muchos; «between», entre dos límites o por en medio de un camino.', [3, 4]],
          ['«About five» es más o menos cinco.', [5]],
          ['«Most people» es la mayoría de la gente.', [6]],
          ['«Before» quiere decir antes de, o antes de que.', [7]],
        ], 'select seleccionar, throw away botar, among entre, most la mayoría.'),
        margen('Vuelve a la primera tanda: pon el significado de cada palabra.', ['solamente', 'la mitad', 'amargo', 'listo'], [2, 3, 0, 1],
          ['bitter', 'ready', 'only', 'half'], 'Piensa en un café sin azúcar y en las cantidades.',
          'bitter amargo, ready listo, only solamente y half la mitad.')],
    ],
    luego: {
      'In, on, at': [
        ['Paso a paso: from, for, during y before',
          mira('Cuatro palabras de **tiempo**. La clave está en lo que viene **después**.', [['from', 'Monday', 'to', 'Friday'], ['for', 'two', 'weeks'], ['during', 'the match'], ['Wash your hands', 'before', 'you eat.']], [
            ['«From… to» marca dónde empieza y dónde acaba: de lunes a viernes.', [0, 1, 2, 3]],
            ['«For» mide cuánto dura algo: por dos semanas.', [4, 5, 6]],
            ['Detrás de «for» suele venir un número con horas, días o semanas.', [5, 6]],
            ['«During» va con algo que ocurre: durante el partido, «the match».', [7, 8]],
            ['«Before» pone una cosa antes de otra: lávate las manos antes de comer.', [9, 10, 11]],
            ['Detrás de «before» puede venir una acción completa: «you eat».', [10, 11]],
          ], 'From… to: de un punto a otro. For: cuánto dura. During: un evento. Before: antes de algo.'),
          toca('«She stayed with us ___ six days.» Toca la palabra que completa.', [2], ['from', 'during', 'for', 'to'],
            'Fíjate en lo que sigue al hueco: hay un número.', 'Con una cantidad de días se usa «for».'),
          margen('Pon al margen la palabra de cada hueco.', ['from… to', 'during', 'before'], [1, 2, 0],
            ['We heard thunder (truenos) ___ the storm.', 'Close the door ___ you leave.', 'We study ___ eight ___ ten.'], 'Mira qué viene después: un evento, una acción o dos horas.',
            '«During the storm», «before you leave» y «from eight to ten».')],
      ],
      '¿Se puede contar?': [
        ['Paso a paso: contar o medir',
          mira('La prueba es sencilla: ¿se puede poner un **número** delante de la palabra?', [['one chair', 'two chairs'], ['rice', 'bread', 'milk'], ['a kilo of rice', 'two glasses of milk'], ['many chairs', 'a few chairs'], ['much rice', 'a little rice']], [
            ['«One chair», «two chairs», una silla, dos sillas: se cuentan.', [0, 1]],
            ['«Rice», «bread» y «milk» son arroz, pan y leche: no se dice «two rices».', [2, 3, 4]],
            ['Se miden con kilos o vasos, pero la palabra sola no se cuenta.', [5, 6]],
            ['Para lo que se cuenta: «many», muchas, o «a few», unas pocas.', [7, 8]],
            ['Para lo que no se cuenta: «much», mucho, o «a little», un poco.', [9, 10]],
            ['Lo que se cuenta tiene plural; lo que se mide, casi nunca.', [1, 2]],
          ], 'Si admite número y plural: many o a few. Si se mide: much o a little.'),
          margen('Pon al margen qué palabras le sirven a cada una.', ['many / a few', 'much / a little'], [1, 0],
            ['sugar (azúcar)', 'pencils (lápices)'], 'Intenta poner «two» delante de cada palabra en inglés.',
            '«Sugar» se mide; «pencils» se cuentan.')],
      ],
      'Unir ideas': [
        ['Paso a paso: resultado, causa o sorpresa',
          mira('Lee **las dos ideas** por separado y pregunta qué hace la segunda con la primera.', [['The road was closed,', 'so', 'we walked.'], ['We stayed inside', 'because', 'it was cold.'], ['She ran fast,', 'although', 'her leg hurt.'], ['Call me', 'before', 'you leave.'], ['Tea', 'or', 'coffee?']], [
            ['El camino estaba cerrado y por eso caminamos: «so» trae el resultado.', [0, 1, 2], { 0: 'resultado' }],
            ['Nos quedamos adentro; el frío lo explica: «because» trae la causa.', [3, 4, 5], { 1: 'causa' }],
            ['Corrió rápido aunque le dolía la pierna: nadie lo esperaba, «although».', [6, 7, 8], { 2: 'sorpresa' }],
            ['«Before» habla de orden en el tiempo: llámame antes de irte.', [9, 10, 11], { 3: 'tiempo' }],
            ['«Or» es o: sirve para escoger entre dos cosas.', [12, 13, 14], { 4: 'escoger' }],
            ['Si cambias una palabra por otra, la oración puede quedar sin sentido.', [1, 4, 7]],
          ], 'So: resultado. Because: causa. Although: lo que no se esperaba. Before: antes. Or: escoger.'),
          margen('Pon la palabra que une cada pareja de ideas.', ['so', 'because', 'although'], [0, 2, 1],
            ['I was thirsty (con sed), ___ I drank water.', 'He passed, ___ he did not study.', 'They are happy ___ they won.'], 'Pregunta si la segunda idea es lo que pasó después, el motivo o algo raro.',
            'Tener sed lleva a tomar agua; pasar sin estudiar sorprende; ganar explica la alegría.')],
        ['Paso a paso: they, them e it',
          mira('Para no repetir, el inglés usa **pronombres**. Primero cuenta: ¿uno o varios?', [['The cats', 'are hungry.'], ['Feed', 'them.'], ['The lamp', 'is new.'], ['Do not break', 'it.']], [
            ['«Them» reemplaza a varios que reciben la acción.', [3]],
            ['«Feed them» es aliméntalos. ¿A quiénes? A los gatos.', [2, 3, 0]],
            ['«It» reemplaza a una sola cosa o a un animal.', [7]],
            ['«Do not break it»: no la rompas. Se habla de la lámpara.', [6, 7, 4]],
            ['«They» también son varios, pero ellos hacen la acción: «They are hungry».', [0, 1]],
            ['Comprueba con el verbo: ¿qué cosa puede recibir esa acción?', [2, 6]],
          ], 'They y them: varios. It: uno. Comprueba que la acción tenga sentido.'),
          toca('«I have a window and two chairs. I carry them.» Toca lo que reemplaza **them**.', [2], ['I', 'a window', 'two chairs'],
            'Esa palabra solo sirve cuando son varios.', '«Them» son las dos sillas.')],
        ['Paso a paso: encontrar el párrafo',
          mira('No hace falta releer todo: el **comienzo** de cada párrafo anuncia su tema.', [['My town is high in the mountains.'], ['Every Sunday there is a market.'], ['In the evening, bands play in the square.'], ['The old church needs new windows.']], [
            ['Pregunta «Where is the town?», ¿dónde queda?: es un lugar, párrafo uno.', [0], { 0: 'lugar' }],
            ['«What can you buy?», ¿qué se puede comprar?: el mercado, párrafo dos.', [1], { 1: 'compras' }],
            ['«Who plays at night?», ¿quién toca de noche?: las bandas, párrafo tres.', [2], { 2: 'música' }],
            ['«What does the church need?», ¿qué necesita la iglesia?: el cuatro.', [3], { 3: 'iglesia' }],
            ['«When» es cuándo: pide un momento o una hora.', [3]],
            ['«What happens?» es ¿qué pasa?: busca el comienzo que cuenta ese hecho.', [0, 1, 2, 3]],
            ['Une una palabra de la pregunta con la misma idea del comienzo.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y busca el comienzo que habla de ese tema.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['When does it close?', 'Where is the school?', 'What do children learn?'], [1, 2, 0],
            ['Our school is next to the river.', 'There, children learn to swim.', 'The doors close at two.'], 'Fíjate en la palabra con que empieza cada pregunta.',
            'El lugar está en el uno, lo que aprenden en el dos y la hora en el tres.')],
        ['Paso a paso: cambiar sin cambiar la idea',
          mira('Para reemplazar una palabra, **pon cada opción** en el hueco y lee la oración entera.', [['The coffee is', 'bitter.'], ['not sweet', 'sweet'], ['Come', 'at once.'], ['immediately', 'tomorrow']], [
            ['Hay que cambiar «bitter», amargo, sin cambiar lo que se cuenta.', [1]],
            ['«Not sweet», no dulce, deja la idea igual.', [2, 1]],
            ['«Sweet», dulce, es lo contrario: se tacha.', [], undefined, [3]],
            ['«At once» es ya mismo, y «immediately» dice lo mismo.', [5, 6]],
            ['«Tomorrow», mañana, cuenta otra cosa: no sirve.', [], undefined, [7]],
            ['La trampa: el contrario cabe en la gramática, pero cambia la idea.', [1, 2]],
          ], 'Prueba cada opción: debe contar lo mismo, no lo contrario.'),
          toca('«The homework is ready.» Toca lo que dice **lo mismo** que «ready».', [0], ['finished', 'empty (vacía)', 'not ready'],
            'Descarta la contraria y la que habla de otra cosa.', '«Ready», listo, aquí cuenta lo mismo que «finished», terminado.')],
        ['Paso a paso: la prueba que desmiente',
          mira('Ante una frase **falsa**, busca en el texto su **tema** y compara los detalles.', [['The museum opens only on weekends.'], ['Children enter for free.'], ['The guides speak slowly.'], ['“It opens every day.”'], ['“Children buy a ticket.”']], [
            ['La primera frase falsa habla de los días en que abre.', [3]],
            ['El texto dice «only on weekends», solo los fines de semana.', [0], { 0: 'prueba' }],
            ['«Only», solamente, desmiente «every day», todos los días.', [0], undefined, [3]],
            ['La otra habla de niños y de boleta, «ticket»: busca «children».', [4, 1]],
            ['«For free» es gratis: entonces no compran boleta.', [1], { 1: 'prueba' }, [4]],
            ['Mira bien palabras como «only», «not», «never» y «free».', [0, 1]],
          ], 'Busca el mismo tema en el texto y mira la palabra que voltea la idea.'),
          toca('Es falso que «The park is empty at night». Toca la oración que lo **desmiente**.', [1], ['The park is next to the church.', 'Many people walk there at night.', 'It has tall trees.'],
            'Busca la oración que habla de la misma hora del día.', 'Si mucha gente camina allí de noche, no está vacío.')],
        ['Errores que quitan puntos con las palabras cortas',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['in Monday', 'on Monday'], ['many rice', 'a lot of rice'], ['because of it rained', 'because it rained'], ['for Monday to Friday', 'from Monday to Friday'], ['Although it rained, but we went.', 'Although it rained, we went.']], [
            ['Los días van con «on»: «on Monday».', [1], undefined, [0]],
            ['El arroz no se cuenta: nada de «many»; sirve «a lot of».', [3], undefined, [2]],
            ['Antes de una oración con verbo va «because», sin «of».', [5], undefined, [4]],
            ['La pareja es «from… to», no «for… to».', [7], undefined, [6]],
            ['Con «although» no se pone además «but»: sobra uno.', [9], undefined, [8]],
            ['Revisa la palabra corta y lo que viene justo después.', [1, 3, 5, 7, 9]],
          ], 'On con días, much o a lot of con lo que se mide, from… to, y nunca although con but.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['I have much books.', 'I have many books.', 'The class is in nine.', 'The class is at nine.'],
            'Revisa si la cosa se cuenta y qué palabra va con una hora.', 'Los libros llevan «many» y las horas llevan «at».')],
      ],
    },
    practica: {
      'Desde cero: la finca de café': ['en-parejas'],
      'Desde cero: lo que se hace en la finca': ['en-arma'],
      'In, on, at': ['en-hueco'],
      'Paso a paso: from, for, during y before': ['en-lee'],
      '¿Se puede contar?': ['en-arma'],
      'Paso a paso: contar o medir': ['en-hueco'],
      'Unir ideas': ['en-hueco'],
      'Paso a paso: resultado, causa o sorpresa': ['en-dialogo'],
      'Paso a paso: they, them e it': ['en-arma'],
      'Paso a paso: encontrar el párrafo': ['en-lee'],
      'Paso a paso: la prueba que desmiente': ['en-dialogo'],
      'Errores que quitan puntos con las palabras cortas': ['en-habla'],
    },
    cierre: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.',
  });

  // ============================================================================================================ 3 · Comparing things
  xpDetalla('icf-en-gramatica-3', {
    antes: [
      ['Desde cero: dos hermanas, dos ciudades',
        mira('Empecemos desde cero con las **cosas** que se comparan en esta lección.', [['sister', 'mother', 'father'], ['city', 'town', 'capital'], ['museum', 'concert', 'traffic'], ['sea', 'fish', 'food'], ['trip', 'month', 'weekend'], ['jacket', 'internet', 'service']], [
          ['«Sister» es hermana, «mother», mamá, y «father», papá.', [0, 1, 2]],
          ['«City» es ciudad, «town», pueblo, y «capital», la ciudad principal del país.', [3, 4, 5]],
          ['«Museum» es museo, «concert», concierto, y «traffic», tráfico.', [6, 7, 8]],
          ['«Sea» es mar, «fish», pescado, y «food», comida.', [9, 10, 11]],
          ['«Trip» es viaje o trayecto, «month», mes, y «weekend», fin de semana.', [12, 13, 14]],
          ['«Jacket» es chaqueta, «internet» es internet, y «service», servicio.', [15, 16, 17]],
        ], 'city ciudad, town pueblo, sea mar, trip trayecto, jacket chaqueta.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['pueblo', 'comida', 'trayecto', 'mar'], [2, 0, 3, 1],
          ['trip', 'town', 'sea', 'food'], 'Piensa cuáles son lugares y cuáles no.',
          'trip trayecto, town pueblo, sea mar y food comida.')],
      ['Desde cero: cómo es cada cosa',
        mira('Los **adjetivos** dicen cómo es algo. Estos son los que vas a comparar.', [['big', 'small', 'tiny'], ['hot', 'cold', 'high'], ['cheap', 'expensive'], ['near', 'far'], ['quiet', 'loud', 'relaxed'], ['lazy', 'tired', 'stubborn'], ['bored', 'exciting', 'terrible']], [
          ['«Big» es grande, «small», pequeño, y «tiny», diminuto.', [0, 1, 2]],
          ['«Hot» es caliente o caluroso, «cold», frío, y «high», alto.', [3, 4, 5]],
          ['«Cheap» es barato y «expensive», caro.', [6, 7]],
          ['«Near» es cerca y «far», lejos.', [8, 9]],
          ['«Quiet» es callado o tranquilo, «loud», ruidoso, y «relaxed», relajado.', [10, 11, 12]],
          ['«Lazy» es perezoso, «tired», cansado, y «stubborn», terco.', [13, 14, 15]],
          ['«Bored» es aburrido, así se siente alguien; «exciting», emocionante; «terrible», espantoso.', [16, 17, 18]],
        ], 'tiny diminuto, high alto, quiet tranquilo, loud ruidoso, stubborn terco.'),
        margen('Pon al margen qué quiere decir cada adjetivo.', ['terco', 'diminuto', 'ruidoso', 'perezoso'], [2, 0, 1, 3],
          ['loud', 'stubborn', 'tiny', 'lazy'], 'Piensa primero cuál habla de tamaño y cuál de sonido.',
          'loud ruidoso, stubborn terco, tiny diminuto y lazy perezoso.')],
      ['Desde cero: lo que hacen y dicen',
        mira('Y los **verbos** y expresiones de la historia de las dos hermanas.', [['grow up', 'visit', 'wear'], ['laugh at', 'leave', 'arrive'], ['argue', 'say', 'think'], ['listen', 'wait', 'spend'], ['on foot', 'close', 'everything'], ['never', 'however', 'on the other hand'], ['I can’t wait', 'earn', 'whole']], [
          ['«Grow up» es criarse, «visit», visitar, y «wear», llevar puesto.', [0, 1, 2]],
          ['«Laugh at» es reírse de, «leave», salir, y «arrive», llegar.', [3, 4, 5]],
          ['«Argue» es discutir, «say», decir (pasado «said»), y «think», creer.', [6, 7, 8]],
          ['«Listen» es escuchar, «wait», esperar, y «spend», pasar un tiempo.', [9, 10, 11]],
          ['«On foot» es a pie, «close», cercano, y «everything», todo.', [12, 13, 14]],
          ['«Never» es nunca; «however», sin embargo; «on the other hand», por otro lado.', [15, 16, 17]],
          ['«I can’t wait» es no veo la hora, «earn», ganar plata, y «whole», entero.', [18, 19, 20]],
        ], 'argue discutir, spend pasar tiempo, on foot a pie, never nunca, however sin embargo.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['discutir', 'salir', 'pasar un tiempo'], [2, 0, 1],
          ['spend', 'argue', 'leave'], 'Recuerda en qué grupo salió cada uno: pelear, irse o quedarse un rato.',
          'spend pasar un tiempo, argue discutir y leave salir.')],
    ],
    luego: {
      'Igual o menos': [
        ['Paso a paso: la misma idea con otras palabras',
          mira('Una comparación se puede decir de **otra forma**. Primero mira quién tiene **más**.', [['My bag is not as heavy as yours.'], ['Your bag is heavier.'], ['My bag is heavier.'], ['huge', '=', 'very big'], ['great', '=', 'very good']], [
            ['Mi bolso no es tan pesado, «heavy», como el tuyo.', [0]],
            ['Entonces el tuyo pesa más: «heavier» cuenta lo mismo.', [1], { 1: 'sirve' }],
            ['La que dice que el mío pesa más lo voltea: se tacha.', [], undefined, [2]],
            ['Una palabra puede valer por dos: «huge» es muy grande.', [3, 4, 5]],
            ['Lo mismo pasa con «great», que es muy bueno.', [6, 7, 8]],
            ['Antes de escoger, di en español quién tiene más y quién menos.', [0, 1]],
          ], 'Dos frases dicen lo mismo si dejan arriba y abajo a las mismas cosas.'),
          toca('Toca la que dice **lo mismo** que «Pablo is not as old as Rita».', [1], ['Pablo is older than Rita.', 'Rita is older than Pablo.', 'They are the same age.'],
            'Primero decide quién tiene menos años.', 'Si Pablo no llega a la edad de Rita, ella es mayor.')],
      ],
      'El más de todos': [
        ['Paso a paso: ¿dos o el primero de todos?',
          mira('Hay dos tareas distintas: **comparar dos** o **escoger el primero** de un grupo.', [['Lima is', 'warmer than', 'Tunja.'], ['This is', 'the cheapest', 'shop.'], ['Eva is', 'as clever as', 'her aunt.'], ['It was', 'the most boring', 'day of my life.']], [
            ['«Than», que, avisa que se comparan dos: Lima es más cálida que Tunja.', [1, 0, 2], { 0: 'dos' }],
            ['«The cheapest», la más barata: se escoge una entre todas las tiendas.', [4, 5], { 1: 'el primero' }],
            ['«As… as», tan como, compara dos: Eva es tan lista, «clever», como su tía.', [7, 8], { 2: 'dos' }],
            ['«The most boring», el más aburrido: es el primero de todos los días.', [10], { 3: 'el primero' }],
            ['«Of my life», de mi vida, confirma que se escoge entre muchos.', [11]],
            ['En inglés: «comparing two» es comparar dos y «the top one», el primero.', [1, 4]],
          ], 'Than y as… as comparan dos; the con -est o the most escoge el primero de un grupo.'),
          margen('Pon al margen qué hace cada frase.', ['comparing two', 'the top one'], [1, 0],
            ['the oldest house in town', 'taller than my dad'], 'Mira las palabras que rodean al adjetivo: ¿cuántos entran en juego?',
            'La casa gana entre todas las del pueblo; la estatura se compara solo con papá.')],
        ['Paso a paso: voltear la comparación',
          mira('Si cambias **quién va primero**, la palabra que compara tiene que **voltearse**.', [['The tower is taller than the church.'], ['The church is shorter than the tower.'], ['My town has fewer parks than Cali.'], ['In my town the number of parks is lower.'], ['This road is better.', 'The other road is worse.']], [
            ['La torre es más alta, «taller», que la iglesia.', [0]],
            ['Visto desde la iglesia, ella es más baja, «shorter».', [1], { 1: 'volteada' }],
            ['«Fewer parks» es menos parques: se cuentan cosas.', [2]],
            ['«The number is lower» dice que la cantidad es menor; «higher», que es mayor.', [3]],
            ['«Better», mejor, y «worse», peor, también son una pareja de contrarios.', [4, 5]],
            ['Si ninguno tiene ventaja se dice «the same», lo mismo.', [0, 1]],
          ], 'Al cambiar el sujeto se usa la palabra contraria; con cantidades, higher o lower.'),
          toca('«A plane (avión) is faster than a boat.» Toca cómo es el **barco** frente al avión.', [1], ['faster', 'slower', 'as fast'],
            'Si el avión gana en velocidad, piensa qué le queda al barco.', 'El barco es «slower», más lento.'),
          margen('En la finca A hay diez perros y en la B, dos. En A hay un gato y en B, nueve. Compara la B.', ['higher', 'lower'], [1, 0],
            ['In B, the number of dogs is ___.', 'In B, the number of cats is ___.'], 'Compara en cada línea la cantidad de B con la de A.',
            'En B hay menos perros, «lower», y más gatos, «higher».')],
        ['Paso a paso: ¿de cuál de las dos habla?',
          mira('Cuando un texto habla de **dos lugares**, cada dato es de uno, del otro o de **both**, los dos.', [['My cousin lives in Tunja and I live in Neiva.'], ['Tunja is higher than my city.'], ['In Neiva, people drink more juice.'], ['Each city has a big park.']], [
            ['Primero mira quién vive dónde: yo, «I», en Neiva; mi primo en Tunja.', [0]],
            ['Para saber cuál es más alta, busca «higher»: habla de Tunja.', [1], { 1: 'Tunja' }],
            ['«My city», mi ciudad, es la de quien escribe: Neiva.', [1, 0]],
            ['Lo de tomar más jugo, «juice», está junto a Neiva.', [2], { 2: 'Neiva' }],
            ['«Each city» es cada ciudad: ese dato vale para las dos, «both».', [3], { 3: 'both' }],
          ], 'Busca la oración del dato y mira a qué lugar pertenece; si vale para ambos, es both.'),
          margen('«Cali is warm (cálida). Pasto is cool (fresca). People in both love music.» ¿De cuál habla?', ['Cali', 'Pasto', 'both'], [1, 2, 0],
            ['It is cooler.', 'People love music.', 'It is warmer.'], 'Vuelve a las tres oraciones y busca cada idea.',
            'Pasto es más fresca, Cali más cálida y la música es de las dos.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de lo escrito o **no aparecer**.', [['Mía never eats meat.'], ['Today her aunt cooked chicken and rice.'], ['Mía had only rice.'], ['“Mía ate rice.”', '“Mía did not eat the chicken.”', '“Mía likes dogs.”']], [
            ['«It says so» es el texto lo dice: que comió arroz está escrito.', [2, 3]],
            ['«You can deduce it» es se deduce: no está igual, pero sale de las pistas.', [4]],
            ['Pistas: nunca come carne, «meat», y el pollo, «chicken», es carne.', [0, 1]],
            ['Además solo comió arroz: entonces no comió pollo.', [2, 4]],
            ['De los perros nadie habla: «it does not say», no lo dice.', [5]],
            ['No inventes: sin una pista en el texto, un dato no vale.', [0, 1, 2]],
          ], 'Escrito: it says so. Sale de pistas: you can deduce it. Sin pistas: it does not say.'),
          margen('«The pool (piscina) opens in June. It is May now.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['The pool is closed now.', 'The water is warm.', 'The pool opens in June.'], 'Compara cada frase con las dos oraciones y piensa en los meses.',
            'Abrir en junio está escrito; estar cerrada en mayo se deduce; del agua no se habla.')],
        ['Paso a paso: quién lo dijo',
          mira('Para saber de quién es una idea, busca el **verbo de decir** y su sujeto.', [['My friend Sol says that I talk a lot.'], ['I think that Sol is very funny.'], ['Our teacher said, “Sit down, please.”'], ['“You talk a lot.”']], [
            ['«Sol says», Sol dice: la idea que sigue es de Sol.', [0], { 0: 'Sol' }],
            ['Dice que yo hablo mucho: en el texto, «I» es quien escribe.', [0]],
            ['Dicho por Sol en voz alta sonaría «You talk a lot», tú hablas mucho.', [3, 0]],
            ['«I think», yo creo: esa idea es de quien escribe.', [1], { 1: 'writer' }],
            ['«Said», dijo, y las comillas muestran las palabras de la profesora.', [2], { 2: 'teacher' }],
            ['En «Sol says that I…», el «you» de Sol se vuelve «I» al contarlo.', [0, 3]],
          ], 'El sujeto de say, said o think es el dueño de la idea; fíjate cómo cambian I y you.'),
          margen('«Rafa says I sing badly (mal). I think Rafa dances well. Dad said, “Eat!”» ¿Quién lo diría?', ['Rafa', 'the writer', 'Dad'], [0, 2, 1],
            ['You sing badly.', 'Eat your food!', 'Rafa dances well.'], 'Busca en el texto el verbo de decir que acompaña cada idea.',
            'La crítica al canto es de Rafa, la orden es de papá y el elogio, de quien escribe.')],
        ['Paso a paso: la oración que dice que no',
          mira('Para mostrar que una frase es **falsa**, halla la oración que habla de lo mismo.', [['The library is the quietest place in town.'], ['My brother goes there twice a week.'], ['“The library is very loud.”'], ['“He goes there once a month.”']], [
            ['La primera falsa dice que la biblioteca es muy ruidosa, «loud».', [2]],
            ['El texto dice que es el lugar más tranquilo, «the quietest».', [0], { 0: 'prueba' }, [2]],
            ['La segunda falsa habla de cada cuánto va: «once a month».', [3]],
            ['«Once» es una vez y «twice», dos veces.', [1, 3]],
            ['«Twice a week», dos veces por semana, la desmiente.', [1], { 1: 'prueba' }, [3]],
            ['Compara adjetivos, números y palabras como «never» o «always», siempre.', [0, 1]],
          ], 'La prueba habla del mismo tema y trae un dato que no puede ser cierto a la vez.'),
          toca('Es falso que «Nora is the youngest in her class». Toca lo que lo **desmiente**.', [1], ['Nora likes her class.', 'Many classmates (compañeros) are younger than Nora.', 'Her class has thirty students.'],
            'Busca la oración que habla de edades.', 'Si muchos son menores que ella, no es la más joven.')],
        ['Errores que quitan puntos al comparar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['more big', 'bigger'], ['the most cheap', 'the cheapest'], ['as taller as', 'as tall as'], ['more good than', 'better than'], ['smaller that mine', 'smaller than mine']], [
            ['«Big» es corta: lleva -er, no «more».', [1], undefined, [0]],
            ['«Cheap» es corta: «the cheapest», sin «most».', [3], undefined, [2]],
            ['Entre «as» y «as» el adjetivo va sin -er.', [5], undefined, [4]],
            ['«Good» cambia entero: «better than».', [7], undefined, [6]],
            ['Después de la comparación va «than», no «that».', [9], undefined, [8]],
            ['Revisa el largo del adjetivo y la palabra que lo acompaña.', [1, 3, 5, 7, 9]],
          ], 'Corta: -er o -est. Nunca dos marcas a la vez. Than, con a: no that.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 2], ['She is more fast than me.', 'She is faster than me.', 'It is the most expensive car.', 'It is the expensivest car.'],
            'Cuenta si cada adjetivo es corto o largo.', '«Fast» es corto y lleva -er; «expensive» es largo y lleva «most».')],
      ],
    },
    practica: {
      'Desde cero: cómo es cada cosa': ['en-parejas'],
      'Más que': ['en-arma', 'en-arma'],
      'Igual o menos': ['en-hueco'],
      'Paso a paso: la misma idea con otras palabras': ['en-lee'],
      'El más de todos': ['en-hueco'],
      'Paso a paso: ¿dos o el primero de todos?': ['en-dialogo'],
      'Paso a paso: voltear la comparación': ['en-arma'],
      'Paso a paso: ¿de cuál de las dos habla?': ['en-lee'],
      'Paso a paso: quién lo dijo': ['en-dialogo'],
      'Paso a paso: la oración que dice que no': ['en-habla'],
      'Errores que quitan puntos al comparar': ['en-hueco'],
    },
    cierre: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.',
  });
}
;
//#archivo js/explora-det-icf-en-inferencia.js
// Lecciones muy detalladas del mundo «icf-en-inferencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-inferencia-1', {
    'Desde cero: qué es inferir': ['en-parejas'],
    'Unir dos datos': ['en-lee', 'en-arma'],
    'Los gestos': ['en-dialogo', 'en-arma'],
    "Must, might, can't": ['en-hueco', 'en-arma'],
    'Más difícil: la inferencia que se pasa': ['en-lee', 'en-hueco'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });

  practica('icf-en-inferencia-2', {
    'Desde cero: qué es opinar': ['en-parejas', 'en-dialogo'],
    'Fact or opinion': ['en-arma', 'en-hueco'],
    'Opinion + reason': ['en-arma', 'en-lee'],
    'Agree, disagree, change': ['en-hueco', 'en-arma'],
    'Más difícil: de quién es la opinión': ['en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
;
//#archivo js/explora-det-icf-en-largo.js
// Lecciones muy detalladas del mundo «icf-en-largo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-largo-1', {
    'Desde cero: un texto largo sin miedo': ['en-parejas'],
    'Primero, de qué trata': ['en-lee', 'en-arma'],
    'La misma idea, otras palabras': ['en-hueco', 'en-arma'],
    'Detalle o idea': ['en-dialogo', 'en-lee'],
    'Más difícil: la respuesta en otro párrafo y con otras palabras': ['en-hueco', 'en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });

  practica('icf-en-largo-2', {
    'Desde cero: quién escribe y para quién': ['en-parejas', 'en-lee'],
    '¿Para qué escribe?': ['en-arma', 'en-hueco'],
    'Hecho u opinión': ['en-dialogo', 'en-arma'],
    'Aceptar y limitar': ['en-hueco', 'en-arma'],
    'Más difícil: el tono': ['en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
;
//#archivo js/explora-det-icf-en-verbos.js
// Lecciones muy detalladas del mundo «icf-en-verbos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: cada forma del verbo se construye desde cero, en español, con la palabra inglesa a la vista; los
// ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios, el gimnasio y la evaluación.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea, quietos) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista, ...(quietos ? { quietos } : {}) }, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // Una semana con v.n días marcados y la palabra v.w.
  const ORDEN = [0, 3, 5, 1, 4, 2, 6];
  const semana = (v, K) => {
    const n = Math.round(v.n), marcados = ORDEN.slice(0, n);
    let h = K.t(170, 20, 'Lina eats fruit …', 's ta');
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => {
      const x = 14 + i * 45, si = marcados.includes(i);
      h += K.r(x, 32, 40, 52, si ? 'fa' : 'fc', 8) + K.t(x + 20, 52, d, 's tm') + (si ? K.t(x + 20, 74, '✓', 'b') : '');
    });
    return h + K.t(170, 112, v.w || '', 'b tg') + K.t(170, 136, `${n} de 7 días`, 's tm');
  };
  // La línea del tiempo: la oración número v.i y la marca en v.p (−1 sin poner, 0 pasado, 1 costumbre, 2 ahora).
  const CUANDO = ['in the past', 'usually', 'right now'], EN = [62, 170, 278];
  const linea = frases => (v, K) => {
    const p = Math.max(-1, Math.min(2, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const donde = i => (i < 0 ? [170, 66] : [EN[i], 100]), x = K.lerp(donde(a)[0], donde(b)[0], f), y = K.lerp(donde(a)[1], donde(b)[1], f);
    let h = K.r(10, 8, 320, 30, 'fc', 8) + K.t(170, 28, frases[Math.round(v.i)], 's ta') + K.l(30, 100, 310, 100, 'lm');
    EN.forEach((q, i) => { h += K.c(q, 100, 7, 'fa') + K.t(q, 134, CUANDO[i], 's'); });
    return h + K.c(x, y, 12, 'fg');
  };
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const marca = (dib, texto, v, p, alto, pista, idea) => xpHaz('dibujo', texto,
    { dib, v, metas: { p }, manijas: [{ k: 'p', min: 0, max: 2, paso: 1, et: 'momento' }], alto, pista }, idea);

  // ============================================================================================================ 1 · Every day
  const L2 = linea(['She cooked yesterday.', 'She cooks on Mondays.', 'She is cooking now.', 'He plays every afternoon.', 'They are resting at the moment.', 'Lina washes her bike on Fridays.']);
  const L3 = linea(['We rode horses last Sunday.', 'We ride horses on Sundays.', 'We are riding horses now.', 'He gave me a mango.', 'He often gives me mangoes.', 'The cat drank my milk.']);

  xpDetalla('icf-en-verbos-1', {
    antes: [
      ['Desde cero: qué es un verbo',
        mira('Empecemos desde cero. Un **verbo** es la palabra de la **acción**: lo que alguien hace.', [['wake up', 'eat', 'drink'], ['walk', 'drive', 'work'], ['talk', 'laugh', 'sleep'], ['Samuel', 'swims.']], [
          ['«Wake up», que suena «uéik ap», es despertarse.', [0]],
          ['«Eat» es comer y «drink», beber o tomar.', [1, 2]],
          ['«Walk» es caminar, «drive», manejar, y «work», trabajar.', [3, 4, 5]],
          ['«Talk» es hablar, «laugh», que suena «laf», reírse, y «sleep», dormir.', [6, 7, 8]],
          ['En «Samuel swims», Samuel hace la acción: «swims» es el verbo, nada.', [9, 10]],
        ], 'El verbo dice la acción: wake up despertarse, eat comer, drive manejar, laugh reírse, sleep dormir.'),
        mira('Quien hace la acción es el **sujeto**. En inglés va **antes** del verbo y no se puede quitar.', [['Valentina', 'dances.'], ['My cousins', 'laugh.'], ['It', 'rains.'], 'sleeps.'], [
          ['«Valentina dances»: primero quien baila y después la acción.', [0, 1]],
          ['«My cousins laugh»: mis primos se ríen. El sujeto tiene dos palabras.', [2, 3]],
          ['Hasta la lluvia necesita sujeto: «It rains» quiere decir llueve.', [4, 5]],
          ['Decir solo «sleeps» no sirve: falta saber quién duerme.', [6], undefined, [6]],
          ['Antes de mirar el verbo, pregunta siempre: ¿quién?', [0, 2, 4]],
        ], 'En inglés va primero el sujeto (quién) y luego el verbo (qué hace). El sujeto no se quita.'),
        toca('Toca el **verbo** de cada oración: la palabra de la acción.', [1, 4], [['Iván', 'drinks', 'water.'], ['The babies', 'sleep.']],
          'Busca en cada línea la palabra que dice qué se hace.', '«Drinks» es toma y «sleep», duermen: son las acciones.')],
      ['Desde cero: uno o varios',
        mira('Para el presente importa **quién** hace la acción. Hay dos grupos de sujetos.', [['I', 'you', 'we', 'they'], ['he', 'she', 'it'], ['Mr. Silva', '= he'], ['Mrs. Castro', '= she'], ['the dog', '= it'], ['my parents', '= they']], [
          ['Primer grupo: «I», «you», «we» y «they», o sea yo, tú, nosotros y ellos.', [0, 1, 2, 3]],
          ['Segundo grupo: «he», «she» e «it»: él, ella y una cosa o animal.', [4, 5, 6]],
          ['«Mr. Silva», el señor Silva, es un solo hombre: vale por «he».', [7, 8]],
          ['«Mrs. Castro», la señora Castro, vale por «she», y «the dog», el perro, por «it».', [9, 10, 11, 12]],
          ['«My parents», mis papás, son dos: valen por «they».', [13, 14]],
          ['Cambia el nombre por su pronombre y sabrás de qué grupo es.', [7, 13]],
        ], 'Un grupo: I, you, we y they. El otro: he, she, it y lo que se pueda cambiar por uno de esos tres.'),
        margen('Pon al margen el pronombre que reemplaza a cada sujeto.', ['he', 'she', 'it', 'they'], [1, 3, 2, 0],
          ['My sister Paola', 'The two boys', 'Our bus', 'Mateo'], 'Cuenta primero; después mira si es hombre, mujer o cosa.',
          'Paola es «she», los dos niños «they», el bus «it» y Mateo «he».')],
      ['Desde cero: las acciones de un día',
        mira('Un **día normal** tiene acciones que se repiten. Estas son de las que más salen.', [['get up', 'have breakfast', 'go to work'], ['have lunch', 'visit', 'read'], ['cook', 'watch', 'go to bed'], ['say hello', 'turn off the light', 'stop']], [
          ['«Get up» es levantarse y «have breakfast», desayunar.', [0, 1]],
          ['«Go to work» es ir al trabajo y «have lunch», almorzar.', [2, 3]],
          ['«Visit» es visitar y «read», leer.', [4, 5]],
          ['«Cook» es cocinar, «watch», ver, y «go to bed», acostarse.', [6, 7, 8]],
          ['«Say hello» es saludar y «turn off the light», apagar la luz.', [9, 10]],
          ['«Stop» es parar, como un bus que se detiene un rato.', [11]],
        ], 'get up es levantarse, have lunch almorzar, go to bed acostarse, say hello saludar, stop parar.'),
        mira('Y la **gente y las cosas** de un día de trabajo.', [['wife', 'son', 'neighbour'], ['bus driver', 'job', 'village'], ['a cup of coffee', 'fast food', 'fish soup'], ['the news', 'film', 'phone'], ['first', 'then', 'at noon', 'on the way']], [
          ['«Wife» es esposa, «son», hijo, y «neighbour», vecino.', [0, 1, 2]],
          ['«Bus driver» es conductor de bus, «job», empleo, y «village», pueblito.', [3, 4, 5]],
          ['«A cup of coffee» es un pocillo de café y «fast food», comida rápida.', [6, 7]],
          ['«Fish soup» es sopa de pescado y «the news», las noticias.', [8, 9]],
          ['«Film» es película y «phone», celular.', [10, 11]],
          ['«First» es primero, «then», luego, y «at noon», al mediodía.', [12, 13, 14]],
          ['«On the way» quiere decir por el camino, mientras vas.', [15]],
        ], 'wife esposa, son hijo, neighbour vecino, village pueblito, first primero, then luego.'),
        margen('Pon al margen qué quiere decir cada oración.', ['saluda a un vecino', 'leo las noticias', 'mi hijo almuerza'], [1, 0, 2],
          ['Then I read the news.', 'She says hello to her neighbour.', 'My son has lunch at school.'], 'En cada línea busca la acción y la persona.',
          '«Read the news», «says hello» y «has lunch»: leer, saludar y almorzar.')],
    ],
    luego: {
      'Desde cero: lo que se hace siempre': [
        ['Paso a paso: contar un día en orden',
          mira('Para contar una rutina, pon las acciones **en orden** y di a qué hora pasa cada una.', ['I get up at six.', 'First, I take a shower.', 'Then I have breakfast.', 'I work from eight to four.', 'At night I call my friend.', 'every day'], [
            ['«I get up at six»: me levanto a las seis. «At» marca la hora.', [0]],
            ['«First» ordena: primero me baño. «Take a shower» es ducharse.', [1]],
            ['«Then» sigue la cadena: luego desayuno. «Finally» cerraría: por último.', [2]],
            ['«From eight to four»: trabajo desde las ocho hasta las cuatro.', [3]],
            ['«At night» es por la noche: llamo a mi amigo.', [4]],
            ['«Every day» es todos los días: todo esto es costumbre.', [5]],
          ], 'First y then ordenan; at marca la hora; from… to dice desde y hasta; every day es costumbre.'),
          margen('Pon en orden la mañana de Sara.', ['primero', 'segundo', 'tercero'], [1, 2, 0],
            ['Then she drinks hot chocolate.', 'Finally, she goes to school.', 'First, she gets up.'], 'Busca las palabras que ordenan: una dice primero y otra al final.',
            '«First» abre, «then» sigue y «finally», al final, cierra.')],
      ],
      'La -s de he y she': [
        ['Paso a paso: cómo se escribe la -s',
          mira('La -s del presente se pega al verbo con **pequeñas reglas**, según cómo termine.', [['work', 'works'], ['wash', 'washes'], ['go', 'goes'], ['try', 'tries'], ['play', 'plays'], ['have', 'has']], [
            ['La mayoría solo suma -s: «work» se vuelve «works».', [0, 1]],
            ['Tras «sh», «ch», «s» o «x» se suma «es»: «washes», lava.', [2, 3]],
            ['«Go» también recibe «es»: «goes», que suena «gous».', [4, 5]],
            ['Consonante y «y»: se quita la «y» y va «ies»: «tries», intenta.', [6, 7]],
            ['Pero vocal y «y» solo suma -s: «plays».', [8, 9]],
            ['«Have», tener, es especial: con he o she es «has».', [10, 11]],
          ], 'works, washes, goes, tries, plays y has: la terminación depende de cómo acaba el verbo.'),
          margen('Pon al margen la forma que va con «she».', ['teaches', 'carries', 'buys'], [0, 2, 1],
            ['teach (enseñar)', 'buy (comprar)', 'carry (cargar)'], 'Mira cómo termina cada verbo y aplica su regla.',
            '«Teaches» suma es, «buys» solo s y «carries» cambia la y.')],
        ['Paso a paso: ¿con -s o sin -s?',
          mira('Dos pasos: mira **cómo termina** la forma y escoge el grupo de sujetos que la acompaña.', [['I, you, we, they'], ['he, she, it'], ['clean', 'cleans', 'teach', 'teaches', 'study', 'studies']], [
            ['Hay dos cajas: la de «I, you, we, they» y la de «he, she, it».', [0, 1]],
            ['«Clean», limpiar, sin -s: va en la primera caja.', [2, 0]],
            ['«Cleans», con -s, va con «he», «she» o «it».', [3, 1]],
            ['«Teach» no tiene -s: primera caja. «Teaches» va en la segunda.', [4, 5]],
            ['«Study» va solo y «studies», con «ies», es la forma de él o ella.', [6, 7]],
          ], 'Sin -s: I, you, we, they. Con -s, -es o -ies: he, she, it.'),
          toca('Toca las formas que van con **he** o **she**.', [0, 2], ['sings', 'dance', 'flies', 'write'],
            'Mira solo la terminación de cada forma.', '«Sings» y «flies» llevan la marca de él o ella.')],
        ['Paso a paso: poner el verbo',
          mira('En una oración, primero **cuenta el sujeto** y luego escoge la forma del verbo.', [['Every morning my aunt', '___', 'the bus.'], ['take', 'takes', 'taking'], ['Her students', '___', 'in the yard.'], ['runs', 'running', 'run']], [
            ['«My aunt» es mi tía: una sola mujer, así que es como decir ella.', [0]],
            ['Para el hueco hay tres formas: «take», «takes» y «taking».', [3, 4, 5]],
            ['Con una persona y una costumbre va «takes»: toma el bus.', [4, 1], { 0: 'takes' }],
            ['«Taking», con -ing, no va solo: lo verás en otra lección.', [5], undefined, [5]],
            ['«Her students», sus estudiantes, son varios: va sin -s.', [6]],
            ['Así queda «run»: corren en el «yard», el patio.', [11, 7, 8], { 2: 'run' }],
          ], 'Una persona: verbo con -s; varias: sin -s. La forma en -ing no va sola.'),
          toca('Toca la forma que falta en cada línea.', [2, 5], [['My neighbour', 'grow', 'grows', 'tomatoes.'], ['The girls', 'dance', 'dances', 'well.']],
            'Cuenta quién hace la acción en cada línea.', '«My neighbour grows» y «The girls dance».', [0, 3, 4, 7])],
      ],
      'Do y does': [
        ['Paso a paso: preguntar con do y does',
          mira('Para preguntar, una palabra **de ayuda** va al comienzo: **do** o **does**.', [['Do', 'your friends', 'play', 'chess?'], ['Does', 'Mr. Silva', 'play', 'chess?'], ['When', 'does', 'she', 'study?']], [
            ['«Do» y «does» no se traducen: avisan que viene una pregunta.', [0, 4]],
            ['«Friends» son varios: «Do your friends play chess?», ¿juegan ajedrez?', [0, 1, 2, 3]],
            ['El señor Silva es uno solo: se usa «Does».', [4, 5]],
            ['Con «does», el verbo se queda sin -s: «play».', [6]],
            ['Si hay «when», cuándo, esa palabra va antes de «does».', [8, 9]],
          ], 'Do para I, you y varios; does para uno. El verbo principal queda sin -s.'),
          toca('Toca las preguntas **bien hechas**.', [0, 3], ['Does your cat sleep a lot?', 'Do your father cook?', 'Does you swim?', 'Do they live here?'],
            'Mira el sujeto de cada una y decide cuál palabra le toca.', 'El gato es uno: «Does». «They» son varios: «Do».')],
        ['Paso a paso: negar con don\'t y doesn\'t',
          mira('Para negar se pone **don\'t** o **doesn\'t** antes del verbo, que queda sin cambios.', [['do not', '=', "don't"], ['does not', '=', "doesn't"], ['I', "don't", 'drive.'], ['Lina', "doesn't", 'cook.'], "Lina isn't cook."], [
            ['«Don\'t» es «do not» pegado y suena «dóunt».', [2, 0]],
            ['«Doesn\'t» es «does not» junto y suena «dásent».', [5, 3]],
            ['«I don\'t drive»: yo no manejo. Con «I» va «don\'t».', [6, 7, 8]],
            ['«Lina doesn\'t cook»: Lina no cocina. Es una persona: «doesn\'t».', [9, 10, 11]],
            ["Aquí no sirve «isn't»: «Lina isn't cook» está mal dicho.", [12], undefined, [12]],
            ['Después de «don\'t» y «doesn\'t», el verbo nunca lleva -s.', [8, 11]],
          ], "Don't con I, you, we y they; doesn't con he, she, it; el verbo queda sin -s."),
          margen('Completa cada oración: pon al margen lo que falta.', ['Do', 'Does', "don't", "doesn't"], [1, 2, 0, 3],
            ['___ your teacher walk to school?', 'We ___ like noise (ruido).', '___ the shops open early?', 'The cat ___ eat bread.'],
            'Dos preguntan y dos niegan. En cada una cuenta el sujeto.', "El maestro pide «Does»; «we», «don't»; las tiendas, «Do», y el gato, «doesn't».")],
        ['Paso a paso: pregunta y respuesta corta',
          mira('Convirtamos una **afirmación** en **pregunta** y contestemos en corto.', [['Paola', 'sells', 'cheese.'], ['Does', 'Paola', 'sell', 'cheese?'], ['Yes,', 'she', 'does.'], ['No,', 'she', "doesn't."], ['Yes,', 'they', 'do.']], [
            ['«Paola sells cheese», Paola vende queso, es una afirmación: cuenta algo.', [0, 1, 2]],
            ['Para preguntar, «Does» va adelante y «sells» pierde la -s.', [3, 5]],
            ['«Does Paola sell cheese?» quiere decir: ¿Paola vende queso?', [3, 4, 5, 6]],
            ['Respuesta corta con sí: «Yes, she does», sin repetir «sell».', [7, 8, 9]],
            ['Respuesta corta con no: «No, she doesn\'t».', [10, 11, 12]],
            ['Para varios se usa «do»: «Yes, they do».', [13, 14, 15]],
          ], "Pregunta: Does + sujeto + verbo sin -s. Respuesta: Yes, she does / No, she doesn't."),
          toca('Toca la respuesta corta de «Does your brother cook?», si él **no** cocina.', [2], ["No, he isn't.", "No, he don't.", "No, he doesn't.", 'No, he does.'],
            'La respuesta repite la palabra que ayuda en la pregunta.', "«Does» se contesta con «doesn't» cuando la respuesta es no.")],
      ],
      'Siempre, a veces, nunca': [
        ['Paso a paso: contar los días',
          mDib(semana, 'Para elegir la palabra de **frecuencia**, cuenta cuántos días de la semana pasa algo.', { n: 0, w: '' }, [
            ['Los días van de «Mon», lunes, a «Sun», domingo; Lina come fruta los siete: «always».', { n: 7, w: 'always' }],
            ['Cinco de siete días es casi siempre: «usually».', { n: 5, w: 'usually' }],
            ['Un solo día es a veces: «sometimes».', { n: 1, w: 'sometimes' }],
            ['Ningún día marcado es «never», nunca.', { n: 0, w: 'never' }],
            ['Tres días no es casi siempre: sigue siendo «sometimes».', { n: 3, w: 'sometimes' }],
            ['Seis de siete son casi todos: otra vez «usually».', { n: 6, w: 'usually' }],
          ], 'Todos los días: always; casi todos: usually; unos pocos: sometimes; ninguno: never.', 150),
          xpHaz('dibujo', 'Mueve el control hasta que la semana muestre **sometimes**.', { dib: semana, v: { n: 0, w: '' }, cumple: v => v.n >= 1 && v.n <= 3, sol: { n: 3 },
            manijas: [{ k: 'n', min: 0, max: 7, paso: 1, et: 'días con fruta' }], alto: 206, pista: 'Esa palabra habla de unas pocas veces: ni ninguna ni casi todas.' },
            '«Sometimes» es a veces: unos pocos días de la semana.')],
        ['Paso a paso: never ya niega',
          mira('**Never** ya quiere decir «nunca»: la oración niega sin usar **don\'t** ni **doesn\'t**.', ['Iván lives far from school.', 'He never walks there.', 'He goes by bike.', "He doesn't never walk.", ['by car', 'by bike', 'on foot']], [
            ['«Far from» es lejos de: Iván vive lejos del colegio.', [0]],
            ['«He never walks there»: nunca va caminando. «There» es allá.', [1]],
            ['«By bike» es en bicicleta: así sí va.', [2, 5]],
            ['«By car» es en carro y «on foot», a pie.', [4, 6]],
            ['No juntes dos negaciones: «doesn\'t never» está mal.', [3], undefined, [3]],
            ['Si preguntan cómo no va, busca «never» junto al transporte.', [1]],
          ], 'Never niega por sí solo. By car en carro, by bike en bicicleta, on foot a pie.'),
          toca('Toca la oración que dice que Sara **no** va en bus.', [1], ['Her brother goes by bus.', 'Sara never takes the bus.', 'The bus stop is near.'],
            'Busca la que habla de Sara y niega.', '«Never takes the bus» dice que nunca toma el bus.')],
      ],
      'Más difícil: preguntas con wh': [
        ['Paso a paso: deducir con horarios',
          mira('Juntando **horas** puedes saber cosas que nadie escribió. Eso es deducir.', [['Mrs. Ruiz is a nurse.', 'She works from 10 p.m. to 6 a.m.', 'She sleeps in the morning.'], 'Mrs. Ruiz sleeps in the morning.', 'She is at work at midnight.', 'She loves her job.'], [
            ['El texto: es enfermera, trabaja de 10 de la noche a 6 y duerme de mañana.', [0, 1, 2]],
            ['La primera frase está escrita casi igual: el texto lo dice.', [3, 2], { 1: 'it says so' }],
            ['«At midnight», a medianoche, trabaja: eso no está escrito así.', [4]],
            ['Pero la medianoche cae entre las 10 y las 6: se deduce.', [4, 1], { 2: 'you can deduce it' }],
            ['«She loves her job», le encanta su trabajo: nadie lo cuenta.', [5], { 3: 'it does not say' }],
            ['Ser enfermera no dice si le gusta: no aparece.', [0, 5]],
          ], 'Con las horas se deduce dónde está alguien; de gustos que nadie cuenta no se sabe nada.'),
          margen('«Felipe has classes from 7 to 12. Then he helps in his parents\' shop.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [2, 1, 0],
            ['The shop sells shoes.', 'Felipe is in class at nine.', 'He helps in the shop.'], 'Compara cada frase con el texto y con sus horas.',
            'Ayudar en la tienda está escrito; estar en clase a las nueve se deduce; de zapatos no se habla.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes del presente. Se tacha lo malo y queda lo bueno.', [['He walk home.', 'He walks home.'], ['Does she walks?', 'Does she walk?'], ["She don't know.", "She doesn't know."], ['I go never.', 'I never go.'], ['Do he swim?', 'Does he swim?']], [
            ['Con «he» no olvides la -s: «He walks home».', [1], undefined, [0]],
            ['Tras «Does», el verbo va sin -s: «Does she walk?».', [3], undefined, [2]],
            ['Con «she» se niega con «doesn\'t», no con «don\'t».', [5], undefined, [4]],
            ['«Never» va antes del verbo: «I never go».', [7], undefined, [6]],
            ['Un solo hombre pregunta con «Does», no con «Do».', [9], undefined, [8]],
          ], 'He y she piden -s o does; después de does no hay -s; never va antes del verbo.'),
          toca('Toca las oraciones **bien escritas**.', [1, 2], ['My cat sleep all day.', 'My cat sleeps all day.', "They don't smoke.", "He don't smoke."],
            'En cada una mira el sujeto y la forma que lo sigue.', 'Un gato lleva -s y «they» se niega con «don\'t».')],
      ],
    },
    practica: {
      'Desde cero: las acciones de un día': ['en-imagen'],
      'Paso a paso: contar un día en orden': ['en-arma'],
      'Paso a paso: ¿con -s o sin -s?': ['en-arma'],
      'Paso a paso: poner el verbo': ['en-hueco'],
      'Paso a paso: preguntar con do y does': ['en-arma'],
      "Paso a paso: negar con don't y doesn't": ['en-arma'],
      'Paso a paso: pregunta y respuesta corta': ['en-hueco'],
      'Paso a paso: contar los días': ['en-parejas'],
      'Paso a paso: never ya niega': ['en-arma'],
      'Más difícil: preguntas con wh': ['en-dialogo'],
      'Paso a paso: deducir con horarios': ['en-lee'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Sujeto y verbo, la -s, do y does para preguntar y negar, la frecuencia y cómo deducir con horas.',
  });

  // ============================================================================================================ 2 · Right now
  xpDetalla('icf-en-verbos-2', {
    antes: [
      ['Desde cero: siempre o en este momento',
        mira('Empecemos desde cero. Hay cosas que haces **siempre** y cosas que pasan **en este momento**.', [['every day', 'on Sundays', 'usually'], ['now', 'right now', 'today'], 'I drink coffee every day.', 'I am drinking coffee now.'], [
          ['«Every day» es todos los días y «on Sundays», los domingos.', [0, 1]],
          ['«Usually» es casi siempre: habla de lo que se repite.', [2]],
          ['«Now» es ahora, «right now», ahora mismo, y «today», hoy.', [3, 4, 5]],
          ['«I drink coffee every day»: tomo café todos los días. Es costumbre.', [6]],
          ['«I am drinking coffee now»: estoy tomando café. Pasa ya.', [7]],
          ['En español también cambia: «tomo» no es lo mismo que «estoy tomando».', [6, 7]],
        ], 'Costumbre: I drink. En este momento: I am drinking. Las palabras de tiempo avisan cuál es.'),
        margen('Pon si cada oración habla de **costumbre** o de **ahora**.', ['costumbre', 'ahora'], [1, 0],
          ['I am washing my hands.', 'We play on Fridays.'], 'Busca la forma del verbo y la palabra de tiempo.',
          '«Am washing» pasa ahora; «on Fridays» es costumbre.')],
      ['Desde cero: am, is y are otra vez',
        mira('Para lo de ahora se usa primero el verbo **to be**, que ya conoces: am, is, are.', [['I', 'am'], ['he, she, it', 'is'], ['you, we, they', 'are'], ['My brother and I', '= we', 'are'], ['not', "isn't", "aren't"]], [
          ['«I» solo puede ir con «am».', [0, 1]],
          ['«He», «she» e «it», y cualquier persona sola, van con «is».', [2, 3]],
          ['«You», «we», «they» y todos los plurales van con «are».', [4, 5]],
          ['«My brother and I» es mi hermano y yo, nosotros: lleva «are».', [6, 7, 8]],
          ['Para negar se suma «not»: las formas cortas son «isn\'t» y «aren\'t».', [9, 10, 11]],
        ], "I am; he, she, it is; you, we, they are. Con not: I am not, isn't y aren't."),
        toca('Toca las oraciones con la forma de **to be** bien puesta.', [0, 2], ['The babies are tired.', 'My sister are here.', 'I am in the kitchen.', 'We is late.'],
          'Cuenta el sujeto de cada una antes de decidir.', 'Varios bebés: «are». «I»: «am».')],
      ['Desde cero: las acciones de la casa',
        mira('Estas son **acciones** de un día en casa. Te harán falta para entender los textos.', [['paint', 'wear', 'sing'], ['fix', 'give', 'whistle'], ['cut', 'look for', 'watch'], ['write', 'take care of', 'send'], ['help', 'finish', 'shine']], [
          ['«Paint» es pintar, «wear», llevar puesto, y «sing», cantar.', [0, 1, 2]],
          ['«Fix» es arreglar, «give», dar, y «whistle», silbar.', [3, 4, 5]],
          ['«Cut» es cortar, «look for», buscar, y «watch», mirar.', [6, 7, 8]],
          ['«Write» es escribir y «take care of», cuidar.', [9, 10]],
          ['«Send» es enviar y «help», ayudar.', [11, 12]],
          ['«Finish» es terminar y «shine», brillar, como el sol.', [13, 14]],
        ], 'paint es pintar, fix arreglar, cut cortar, look for buscar, take care of cuidar, send enviar.'),
        mira('Y las **cosas** de un sábado en casa.', [['kitchen', 'bicycle', 'tools'], ['neighbour', 'lemon', 'lemonade'], ['sugar', 'cartoons', 'floor'], ['busy', 'hot', 'sticky'], ['asleep', 'outside', 'before lunch']], [
          ['«Kitchen» es cocina, «bicycle», bicicleta, y «tools», herramientas.', [0, 1, 2]],
          ['«Neighbour» es vecino, «lemon», limón, y «lemonade», limonada.', [3, 4, 5]],
          ['«Sugar» es azúcar, «cartoons», dibujos animados, y «floor», piso.', [6, 7, 8]],
          ['«Busy» es ocupado, «hot», caliente o con calor, y «sticky», pegajoso.', [9, 10, 11]],
          ['«Asleep» es dormido y «outside», afuera.', [12, 13]],
          ['«Before lunch» es antes del almuerzo.', [14]],
        ], 'tools herramientas, sugar azúcar, cartoons dibujos, busy ocupado, asleep dormido, outside afuera.'),
        margen('Pon al margen qué quiere decir cada oración.', ['Busco mis llaves.', 'Cuido a mi gato.', 'Pintan la puerta.'], [0, 2, 1],
          ['I look for my keys.', 'They paint the door.', 'I take care of my cat.'], 'Busca el verbo de cada oración y recuerda su sentido.',
          '«Look for» es buscar, «paint» pintar y «take care of» cuidar.')],
    ],
    luego: {
      'Desde cero: lo que pasa ahora': [
        ['Paso a paso: elegir am, is o are',
          mira('Para llenar el hueco antes de un verbo en **-ing**: halla el sujeto y cuéntalo.', [['I', '___', 'opening the window.'], ['The baby', '___', 'crying.'], ['Felipe and Nico', '___', 'dancing.'], ['do', 'be']], [
            ['«I am opening the window»: estoy abriendo la ventana. Con «I», «am».', [0, 1, 2], { 0: 'am' }],
            ['«The baby», el bebé, es uno: está llorando, «crying», y lleva «is».', [3, 4, 5], { 1: 'is' }],
            ['«Felipe and Nico» son dos y están bailando, «dancing»: va «are».', [6, 7, 8], { 2: 'are' }],
            ['«Do» no sirve aquí: ayuda en las costumbres, no con -ing.', [9], undefined, [9]],
            ['«Be» es solo el nombre del verbo: tampoco va así en la oración.', [10], undefined, [10]],
          ], 'I va con am; una persona o cosa, con is; varias, con are. Después, el verbo con -ing.'),
          margen('Pon la forma que va en cada línea.', ['am', 'is', 'are'], [2, 1, 0],
            ['My grandparents ___ resting.', 'The radio ___ playing.', 'I ___ studying.'], 'Cuenta cuántos son en cada línea.',
            'Los abuelos van con «are», la radio con «is» e «I» con «am».')],
      ],
      'La terminación -ing': [
        ['Paso a paso: armar el verbo con -ing',
          mira('Después de **am**, **is** o **are**, el verbo se pone con **-ing**: ni solo ni con -s.', [['Mónica is', 'read', 'reads', 'reading', 'a letter.'], ['open', 'opening'], ['run', 'running'], ['drive', 'driving']], [
            ['«Mónica is…»: después de «is» hay que escoger entre tres formas.', [0, 1, 2, 3]],
            ['«Read» solo no cabe: «is read» no dice que está leyendo.', [1], undefined, [1]],
            ['«Reads», con -s, es de costumbre: tampoco cabe tras «is».', [2], undefined, [2]],
            ['«Reading» sí: Mónica está leyendo una carta, «a letter».', [3, 4]],
            ['Lo normal es sumar -ing: «opening», abriendo.', [5, 6]],
            ['«Run» dobla la «n»: «running». «Drive» pierde la «e»: «driving».', [7, 8, 9, 10]],
          ], 'Am, is, are + verbo con -ing; a veces se dobla la última letra o se quita la e.'),
          toca('Toca la forma que falta en cada línea.', [2, 5], [['Dad is', 'wash', 'washing', 'the car.'], ['We are', 'swimming', 'swims', 'now.']],
            'Mira lo que está antes del hueco: is o are.', '«Dad is washing» y «We are swimming».', [0, 3, 4, 7])],
      ],
      'Negar y preguntar': [
        ['Paso a paso: negar lo de ahora',
          mira('Para decir que algo **no** está pasando se pone **not** después de am, is o are.', [['She', 'is', 'not', 'studying.'], ['She', "isn't", 'studying.'], ['They', "aren't", 'resting.'], ['I am not', 'joking.']], [
            ['«She is not studying»: ella no está estudiando.', [0, 1, 2, 3]],
            ['La forma corta es «isn\'t», que junta «is not».', [5]],
            ['Para varios es «aren\'t», que suena «arnt»: no están descansando.', [7, 8, 9]],
            ['Con «I» se dice «I am not joking»: no estoy bromeando.', [10, 11]],
            ['El verbo sigue con -ing: el «not» no lo cambia.', [3, 6, 9]],
          ], "Is not o isn't, are not o aren't, y am not; el verbo sigue con -ing."),
          margen('Pon cómo se niega cada una.', ["isn't", "aren't", 'am not'], [1, 2, 0],
            ['The girls ___ shouting.', 'I ___ crying.', 'The phone ___ ringing.'], 'Cuenta el sujeto de cada línea.',
            'Las niñas: «aren\'t». «I»: «am not». El celular: «isn\'t».')],
        ['Paso a paso: preguntar y contestar',
          mira('En la pregunta, **am, is o are** pasa al comienzo. La respuesta corta repite esa palabra.', [['Sara', 'is', 'baking.'], ['Is', 'Sara', 'baking?'], ['Yes,', 'she is.'], ['No,', "she isn't."], ['Are they studying?', "No, they aren't."], ['does', "doesn't"]], [
            ['«Sara is baking» quiere decir: Sara está horneando.', [0, 1, 2]],
            ['«Is» pasa al comienzo: «Is Sara baking?», ¿Sara está horneando?', [3, 4, 5]],
            ['Si es verdad: «Yes, she is», completa, sin juntar.', [6, 7]],
            ['Si no: «No, she isn\'t». Se usa la misma palabra de la pregunta.', [8, 9]],
            ['Con varios: «Are they studying?», «No, they aren\'t».', [10, 11]],
            ['A una pregunta con «is» no se responde con «does» ni «doesn\'t».', [12, 13], undefined, [12, 13]],
          ], "Pregunta: Is o Are + sujeto + verbo en -ing. Respuesta: Yes, she is / No, she isn't."),
          toca('Toca la respuesta correcta a «Are your cousins dancing?», si **sí** están bailando.', [1], ['Yes, they do.', 'Yes, they are.', 'Yes, they is.', "No, they aren't."],
            'Mira con qué palabra empieza la pregunta.', 'Se pregunta con «Are» y se contesta «Yes, they are».')],
      ],
      'Ahora o siempre': [
        ['Paso a paso: la línea del tiempo',
          mDib(L2, 'Toda oración cabe en un punto de esta línea. Mira la **forma del verbo**.', { i: 0, p: -1 }, [
            ['La línea tiene tres puntos: «in the past», «usually» y «right now».', { i: 0, p: -1 }],
            ['«In the past» es en el pasado: «cooked», cocinó, ya pasó.', { i: 0, p: 0 }],
            ['«Usually» es lo de siempre: «cooks on Mondays» es costumbre.', { i: 1, p: 1 }],
            ['«Right now» es ahora mismo: «is cooking» tiene «is» y -ing.', { i: 2, p: 2 }],
            ['«Every afternoon», todas las tardes, se repite: es costumbre.', { i: 3, p: 1 }],
            ['«At the moment» es en este momento: va en «right now».', { i: 4, p: 2 }],
          ], 'Verbo en -ed: pasado. Presente simple: usually. Am, is o are con -ing: right now.', 160),
          marca(L2, 'Lleva la marca al momento de la oración.', { i: 5, p: 2 }, 1, 224, 'Mira si el verbo tiene -ing, -ed o solo una -s, y la palabra de tiempo.',
            '«Washes … on Fridays» es costumbre: va en «usually».')],
        ['Paso a paso: ¿ahora o costumbre?',
          mira('Para separarlas, mira **la forma** del verbo antes que la palabra de tiempo.', [['ahora mismo', 'costumbre'], 'Nico is skating.', 'Nico skates.', 'I am resting.', 'We rest on Sundays.'], [
            ['Hay dos cajas: la de «ahora mismo» y la de la costumbre.', [0, 1]],
            ['«Is skating» tiene «is» y -ing: está patinando ahora.', [2], { 1: 'ahora' }],
            ['«Skates», solo con -s, cuenta lo que hace en general.', [3], { 2: 'costumbre' }],
            ['«I am resting»: estoy descansando. Es de ahora.', [4], { 3: 'ahora' }],
            ['«We rest on Sundays»: descansamos los domingos. Es costumbre.', [5], { 4: 'costumbre' }],
            ['La -s sola no significa ahora: sin «is» delante, es costumbre.', [3]],
          ], 'Am, is o are con -ing: ahora. Verbo solo o con -s: costumbre.'),
          toca('Toca lo que pasa **ahora mismo**.', [0, 2], ['Lina is brushing her hair.', 'Lina brushes her teeth.', 'The dogs are barking.', 'The dogs bark at night.'],
            'Busca la pareja de to be con un verbo terminado en -ing.', '«Is brushing» y «are barking» pasan ahora.')],
        ['Paso a paso: de quién habla cada párrafo',
          mira('En un mensaje, cada párrafo suele hablar de **alguien**. Su comienzo dice de quién.', ['Hello, Nico! Today is our school party.', 'My teacher is hanging balloons.', 'My friend Iván is playing the drums.', 'And me? I am taking photos.', ['greeting', 'plan', 'me']], [
            ['«Hello» es hola: el párrafo trae el saludo, «greeting», y el «plan».', [0, 4, 5], { 0: 'saludo y plan' }],
            ['«My teacher» es mi profesor, que cuelga globos, «balloons».', [1], { 1: 'profesor' }],
            ['Aquí manda «my friend Iván»: toca la batería, «the drums».', [2], { 2: 'Iván' }],
            ['«And me?» es ¿y yo?: el párrafo es de quien escribe.', [3, 6], { 3: 'quien escribe' }],
            ['No inventes: si nadie habla de deportes, ningún párrafo trata de eso.', [0, 1, 2, 3]],
          ], 'Busca en cada párrafo la persona. El primero suele saludar y «And me?» habla de quien escribe.'),
          margen('Pon de qué habla cada párrafo.', ['lo que hace el abuelo', 'el saludo y el plan', 'lo que hace quien escribe'], [2, 0, 1],
            ['And I am cleaning my room.', 'My grandfather is watering the plants.', 'Hi, Sara! We are very busy today.'], 'Mira cómo empieza cada uno: yo, otra persona o un saludo.',
            '«I»: quien escribe. «Grandfather»: el abuelo. «Hi»: saludo y plan.')],
        ['Paso a paso: desmentir una frase',
          mira('Una frase falsa cambia **quién**, **qué** o **cuándo**. Busca la oración que dice la verdad.', [['Valentina is sweeping.', 'Her brother is drying the plates.', 'They usually listen to music.'], 'Her brother is sweeping.', 'They never listen to music.'], [
            ['El texto: Valentina barre, su hermano seca platos y suelen oír música.', [0, 1, 2]],
            ['Primera frase falsa: dice que su hermano barre, «sweeping».', [3]],
            ['Cambió el quién: la que barre es Valentina. Esa oración la desmiente.', [0, 3], undefined, [3]],
            ['«Drying the plates», secar los platos: eso es lo que hace el hermano.', [1]],
            ['Segunda frase falsa: dice que nunca oyen música, «never».', [4]],
            ['«Usually listen» es que casi siempre oyen: lo contrario de «never».', [2, 4], undefined, [4]],
          ], 'Compara quién, qué y cuándo: la oración que dice otra cosa es la que desmiente.'),
          toca('Es falso que «Mateo is making the bed». Toca la oración que lo desmiente.', [0], ['Mateo is washing the windows.', 'His mum is happy.', 'The bed is new.'],
            'Busca la que dice qué está haciendo Mateo.', 'Está lavando ventanas, así que no está tendiendo la cama.')],
      ],
      'Más difícil: verbos que cambian': [
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['She singing.', 'She is singing.'], ['I am work.', 'I am working.'], ['They is eating.', 'They are eating.'], ['Do you coming?', 'Are you coming?'], ['I am like it.', 'I like it.']], [
            ['Falta «is»: sin él, «singing» no arma la oración.', [1], undefined, [0]],
            ['Con «am», el verbo lleva -ing: «I am working».', [3], undefined, [2]],
            ['Varios van con «are»: «They are eating».', [5], undefined, [4]],
            ['La pregunta con -ing empieza con «Are», no con «Do».', [7], undefined, [6]],
            ['«Like», gustar, no lleva «am»: se dice «I like it».', [9], undefined, [8]],
          ], 'Lo de ahora lleva am, is o are con -ing; gustar se dice en presente simple.'),
          toca('Toca las oraciones **bien escritas**.', [0, 2], ['He is playing.', 'We are play.', "She isn't sleeping.", 'Is they running?'],
            'Revisa que estén las dos piezas y que to be concuerde.', "«He is playing» y «She isn't sleeping» tienen todo.")],
      ],
    },
    practica: {
      'Desde cero: las acciones de la casa': ['en-imagen'],
      'Paso a paso: elegir am, is o are': ['en-hueco'],
      'Paso a paso: armar el verbo con -ing': ['en-parejas', 'en-arma'],
      'Paso a paso: negar lo de ahora': ['en-arma', 'en-arma'],
      'Paso a paso: preguntar y contestar': ['en-hueco'],
      'Paso a paso: ¿ahora o costumbre?': ['en-arma'],
      'Paso a paso: de quién habla cada párrafo': ['en-lee'],
      'Paso a paso: desmentir una frase': ['en-dialogo'],
      'Errores que quitan puntos': ['en-arma'],
      'Paso a paso: la línea del tiempo': ['en-habla'],
    },
    cierre: 'Am, is, are con -ing; negar, preguntar, distinguir ahora de costumbre y comprobar en un texto.',
  });

  // ============================================================================================================ 3 · Yesterday
  xpDetalla('icf-en-verbos-3', {
    antes: [
      ['Desde cero: ayer, hoy y mañana',
        mira('Empecemos desde cero: el **pasado** es lo que ya terminó. Hay palabras que lo anuncian.', [['yesterday', 'today', 'tomorrow'], ['last night', 'last week', 'last weekend'], ['two days ago', 'a year ago'], ['on Friday night', 'in the evening']], [
          ['«Yesterday» es ayer, «today», hoy, y «tomorrow», mañana.', [0, 1, 2]],
          ['«Last night» es anoche y «last week», la semana pasada.', [3, 4]],
          ['«Weekend» es fin de semana: «last weekend», el fin de semana pasado.', [5]],
          ['«Ago» quiere decir hace: «two days ago», hace dos días.', [6]],
          ['«A year ago» es hace un año.', [7]],
          ['«On Friday night» es el viernes en la noche; «in the evening», al anochecer.', [8, 9]],
        ], 'yesterday ayer, last pasado, ago hace: con ellas la oración habla de algo que ya terminó.'),
        toca('Toca las frases que hablan del **pasado**.', [1, 3], ['next Monday', 'three weeks ago', 'at this moment', 'last month'],
          'Una apunta a lo que viene y otra a este instante: descártalas.', '«Ago» y «last» miran hacia atrás.')],
      ['Desde cero: un paseo al campo',
        mira('Un viaje al **campo** usa estas palabras. Con ellas entenderás las historias.', [['farm', 'grandparents', 'cousins'], ['cow', 'milk', 'river'], ['tree', 'mango', 'banana', 'cheese'], ['weather', 'sunny', 'fresh'], ['warm', 'cold'], ['story', 'funny', 'scary', 'boring']], [
          ['«Farm» es finca, «grandparents», abuelos, y «cousins», primos.', [0, 1, 2]],
          ['«Cow» es vaca, «milk», leche u ordeñar, y «river», río.', [3, 4, 5]],
          ['«Tree» es árbol; «mango», «banana» y «cheese» son cosas de comer.', [6, 7, 8, 9]],
          ['«Weather» es el clima: «sunny», soleado, y «fresh», fresco.', [10, 11, 12]],
          ['«Warm» es tibio y «cold», frío.', [13, 14]],
          ['«Story» es cuento; «funny», divertido; «scary», que asusta; «boring», aburrido.', [15, 16, 17, 18]],
        ], 'farm finca, cow vaca, river río, weather clima, warm tibio, scary que asusta, boring aburrido.'),
        mira('Y los **verbos** del paseo, primero en su forma normal.', [['arrive', 'show', 'walk'], ['swim', 'drink', 'eat'], ['lose', 'find', 'look for'], ['cook', 'tell', 'give'], ['laugh', 'leave', 'think']], [
          ['«Arrive» es llegar, «show», mostrar, y «walk», caminar.', [0, 1, 2]],
          ['«Swim» es nadar, «drink», beber, y «eat», comer.', [3, 4, 5]],
          ['«Lose» es perder, «find», encontrar, y «look for», buscar.', [6, 7, 8]],
          ['«Cook» es cocinar, «tell», contar, y «give», dar.', [9, 10, 11]],
          ['«Laugh» es reírse, «leave», irse, y «think», pensar.', [12, 13, 14]],
        ], 'Primero los verbos en su forma normal; en el pasado algunos cambiarán.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['contar un cuento', 'perder las llaves', 'mostrar la finca'], [2, 0, 1],
          ['show the farm', 'tell a story', 'lose the keys'], 'Empieza por el verbo de cada grupo.', '«Show» es mostrar, «tell» contar y «lose» perder.')],
    ],
    luego: {
      'Desde cero: ayer': [
        ['Paso a paso: was y were',
          mira('Para decir **cómo estaba** algo en el pasado se usa **was** o **were**. Cuenta el sujeto.', [['I', 'was', 'at the river.'], ['The soup', 'was', 'hot.'], ['The boys', 'were', 'tired.'], ['You', 'were', 'late.'], ['am, is → was', 'are → were']], [
            ['«I was at the river» quiere decir: yo estaba en el río.', [0, 1, 2]],
            ['La sopa es una sola: «The soup was hot», estaba caliente.', [3, 4, 5]],
            ['Los niños son varios: «The boys were tired», estaban cansados.', [6, 7, 8]],
            ['«You» siempre va con «were», aunque sea una sola persona.', [9, 10, 11]],
            ['Truco: si hoy dirías «am» o «is», en el pasado es «was».', [12]],
            ['Y si hoy dirías «are», en el pasado es «were».', [13]],
          ], 'Was con I, he, she, it y una cosa; were con you, we, they y los plurales.'),
          margen('Pon «was» o «were» según va cada oración.', ['was', 'were'], [1, 0],
            ['The streets ___ wet.', 'My grandfather ___ happy.'], 'Cuenta cuántos hay en cada línea.', 'Las calles son varias: «were». El abuelo es uno: «was».')],
        ["Paso a paso: wasn't y weren't",
          mira('Para negar el pasado de **to be** se le pega **not**: wasn\'t y weren\'t.', [['was not', "wasn't"], ['were not', "weren't"], ['The coffee', "wasn't", 'sweet.'], ['The dogs', "weren't", 'inside.'], 'is'], [
            ['«Wasn\'t» junta «was not» y suena «uósent».', [1, 0]],
            ['«Weren\'t» junta «were not» y suena «uernt».', [3, 2]],
            ['«The coffee wasn\'t sweet»: el café no estaba dulce.', [4, 5, 6]],
            ['«The dogs weren\'t inside»: los perros no estaban adentro.', [7, 8, 9]],
            ['«Is» es de hoy: en una historia del pasado no sirve.', [10], undefined, [10]],
            ['Mira primero si la frase dice que sí o que no, y luego cuenta.', [1, 3]],
          ], "Sí y uno: was. Sí y varios: were. No y uno: wasn't. No y varios: weren't."),
          margen('Completa cada oración. Entre paréntesis dice si es sí o no.', ['was', 'were', "wasn't", "weren't"], [2, 1, 3, 0],
            ['The film ___ short. (no)', 'My parents ___ at home. (sí)', 'The cakes ___ cheap. (no)', 'The room ___ clean. (sí)'],
            'Primero mira el sí o el no; después cuenta el sujeto.', "Película: «wasn't». Papás: «were». Tortas: «weren't». Cuarto: «was».")],
      ],
      'El pasado con -ed': [
        ['Paso a paso: escribir y oír -ed',
          mira('La **-ed** sigue pequeñas reglas al escribirse, y casi siempre suena como una «t» o una «d».', [['help', 'helped'], ['live', 'lived'], ['try', 'tried'], ['stop', 'stopped'], ['want', 'wanted']], [
            ['Lo normal: «help» se vuelve «helped», ayudó. Suena «jelpt».', [0, 1]],
            ['Si termina en «e», solo se agrega una «d»: «lived», vivió.', [2, 3]],
            ['Consonante y «y»: queda «ied», como en «tried», intentó.', [4, 5]],
            ['Consonante, vocal y consonante: se dobla: «stopped», paró.', [6, 7]],
            ['Tras «t» o «d» suena una sílaba más: «wanted» es «uónted».', [8, 9]],
          ], 'helped, lived, tried, stopped, wanted: la escritura cambia según el final del verbo.'),
          margen('Pon al margen el pasado de cada verbo.', ['carried', 'smiled', 'planned', 'needed'], [2, 3, 0, 1],
            ['plan (planear)', 'need (necesitar)', 'carry (cargar)', 'smile (sonreír)'], 'Mira cómo termina cada verbo y aplica su regla.',
            '«Planned» dobla, «needed» suma ed, «carried» cambia la y y «smiled» suma d.')],
        ['Paso a paso: poner el pasado',
          mira('Si la frase habla de **ayer**, el verbo va en pasado: ni solo, ni con -s, ni con -ing.', [['Yesterday', 'Mateo', 'play', 'plays', 'played', 'tennis.'], ['Last night', 'we', 'watched', 'a film.']], [
            ['«Yesterday» manda: lo que viene ya pasó.', [0]],
            ['«Play» es la forma normal: no dice que ya pasó. Se descarta.', [2], undefined, [2]],
            ['«Plays», con -s, es de costumbre: tampoco sirve.', [3], undefined, [3]],
            ['«Played», con -ed, es jugó: esa es.', [4, 5]],
            ['«Last night» es anoche: «we watched a film», vimos una película.', [6, 7, 8, 9]],
            ['El pasado no cambia: Mateo, yo o ellos usan la misma forma.', [4, 8]],
          ], 'Con yesterday o last, el verbo va en pasado, igual para todas las personas.'),
          toca('Toca la forma que falta en cada línea.', [2, 6], [['Last Monday I', 'clean', 'cleaned', 'my room.'], ['Two days ago Sara', 'opens', 'opened', 'a shop.']],
            'Las dos frases ya pasaron: mira la terminación.', '«I cleaned» y «Sara opened».', [0, 3, 4, 7])],
      ],
      'Los irregulares': [
        ['Paso a paso: más irregulares',
          mira('Los **irregulares** no suman -ed: cambian. Aprende estas parejas de presente y pasado.', [['get up', 'got up'], ['drink', 'drank'], ['swim', 'swam'], ['lose', 'lost'], ['tell', 'told'], ['give', 'gave'], ['find', 'found']], [
            ['El pasado de «get up», levantarse, es «got up».', [0, 1]],
            ['El pasado de «drink», beber, es «drank», y el de «swim», nadar, «swam».', [2, 3, 4, 5]],
            ['«Lose», perder, pasa a «lost»; «tell», contar, a «told».', [6, 7, 8, 9]],
            ['«Give», dar, pasa a «gave»; «find», encontrar, a «found».', [10, 11, 12, 13]],
            ['Fíjate: ninguno de estos pasados termina en -ed.', [1, 3, 5, 7, 9, 11, 13]],
            ['Se aprenden de memoria, de a pocos y en voz alta.', [0, 1]],
          ], 'got up, drank, swam, lost, told, gave y found: pasados propios, sin -ed.'),
          margen('Cada oración ya pasó. Pon la palabra que la completa.', ['drank', 'told', 'found', 'gave'], [2, 1, 3, 0],
            ['I ___ my keys under the bed.', 'Last night Dad ___ us a story.', 'She ___ me a present (regalo) on Monday.', 'We ___ cold water after the match.'],
            'Piensa qué se hace con las llaves, un cuento, un regalo y el agua.', 'Las llaves piden «found»; el cuento, «told»; el regalo, «gave», y el agua, «drank».')],
        ['Paso a paso: ¿regular o irregular?',
          mira('Para clasificar un pasado, mira **cómo termina** y compáralo con su forma normal.', [['regular', 'irregular'], 'open → opened', 'see → saw', 'jump → jumped', 'buy → bought'], [
            ['«Regular» sigue la regla y suma -ed. «Irregular» cambia a su manera.', [0, 1]],
            ['«Opened» es «open» más -ed: es regular.', [2], { 1: 'regular' }],
            ['«Saw», vio, no suma -ed a «see»: es irregular.', [3], { 2: 'irregular' }],
            ['«Jumped» es saltó: «jump» más -ed, regular.', [4], { 3: 'regular' }],
            ['«Bought», compró, cambia mucho frente a «buy»: es irregular.', [5], { 4: 'irregular' }],
            ['Si termina en -ed, es regular: «lived» y «tried» también lo son.', [2, 4]],
          ], 'Regular: verbo con -ed, -d o -ied. Irregular: cambia de otra forma.'),
          toca('Toca los pasados **irregulares**.', [1, 3], ['called', 'came', 'closed', 'made'],
            'Mira si cada forma termina en -ed: si no, es irregular.', '«Came» (de come) y «made» (de make) no suman -ed.')],
        ['Paso a paso: la línea del tiempo',
          mDib(L3, 'Volvamos a la línea del tiempo, ahora con el **pasado** incluido.', { i: 0, p: -1 }, [
            ['«Rode», montamos, es pasado, y «last Sunday» lo confirma.', { i: 0, p: 0 }],
            ['«We ride horses on Sundays» es lo de cada domingo: «usually».', { i: 1, p: 1 }],
            ['«We are riding» es estamos montando: «right now».', { i: 2, p: 2 }],
            ['Sin palabra de tiempo manda el verbo: «gave», dio, es pasado.', { i: 3, p: 0 }],
            ['«Gives» con «often», a menudo, vuelve a ser costumbre.', { i: 4, p: 1 }],
          ], 'Pasado, con -ed o irregular: in the past. Presente: usually. Am, is o are con -ing: right now.', 160),
          marca(L3, 'Lleva la marca al momento de la oración.', { i: 5, p: 2 }, 0, 224, 'No hay palabra de tiempo: fíjate en la forma del verbo.',
            '«Drank» es el pasado de «drink»: va en «in the past».')],
      ],
      'Did: preguntar y negar': [
        ['Paso a paso: did en una historia',
          mira('En una historia en pasado, **did** pregunta y **didn\'t** niega. El verbo vuelve a su forma normal.', [['Did', 'you', 'swim?'], ['Yes,', 'I did.'], ['No,', "I didn't."], ['We', "didn't", 'find', 'the ball.'], "We didn't found it."], [
            ['«Did you swim?» quiere decir ¿nadaste? «Did» abre la pregunta.', [0, 1, 2]],
            ['La respuesta corta es «Yes, I did» o «No, I didn\'t».', [3, 4, 5, 6]],
            ['«We didn\'t find the ball» es: no encontramos el balón.', [7, 8, 9, 10]],
            ['«Didn\'t» ya marca el pasado: por eso «find» va normal.', [8, 9]],
            ['Poner dos pasados está mal: «didn\'t found» no se dice.', [11], undefined, [11]],
          ], "Did + sujeto + verbo normal para preguntar; didn't + verbo normal para negar."),
          toca('Toca las oraciones **bien escritas**.', [0, 2], ['Did they arrive early?', "I didn't ate the cake.", "She didn't call me.", 'Did you saw it?'],
            'Tras did y tras su negación, mira la forma del verbo.', "«Did they arrive» y «She didn't call» dejan el verbo normal.")],
      ],
      'Más difícil: una historia en pasado': [
        ['Paso a paso: ordenar lo que pasó',
          mira('Para ordenar una historia, busca las **palabras de tiempo**: dicen qué fue antes y qué después.', ['In the morning we packed our bags.', 'After breakfast we took the bus.', 'At noon we arrived at the beach.', 'In the evening we ate fish.', 'The next day we came back.'], [
            ['«In the morning»: por la mañana empacamos, «packed».', [0], { 0: '1' }],
            ['«After breakfast», después del desayuno, tomamos el bus.', [1], { 1: '2' }],
            ['«At noon», al mediodía, llegamos a la playa, «the beach».', [2], { 2: '3' }],
            ['«In the evening», al anochecer, comimos pescado.', [3], { 3: '4' }],
            ['«The next day», al día siguiente, regresamos: «came back».', [4], { 4: '5' }],
          ], 'Morning, after breakfast, noon, evening y the next day ordenan la historia.'),
          margen('Pon el orden en que pasó: 1, 2 o 3.', ['1', '2', '3'], [2, 1, 0],
            ['At night they slept.', 'In the afternoon they played.', 'In the morning they got up.'], '«Afternoon» es la tarde y «slept», durmieron: primero la mañana.',
            'Mañana, tarde y noche: 1, 2 y 3.')],
        ['Paso a paso: lo dice o se deduce',
          mira('En una historia hay cosas **escritas**, cosas que **se deducen** y cosas que **no aparecen**.', [['Mateo forgot his lunch at home.', 'A friend gave him half a sandwich.'], 'Mateo forgot his lunch.', 'His friend was kind to him.', 'The sandwich had cheese.'], [
            ['«Forgot» es olvidó y «half», la mitad: así va la historia.', [0, 1]],
            ['Que olvidó su almuerzo está escrito casi igual: «it says so».', [2, 0], { 1: 'it says so' }],
            ['«Kind» es amable. Esa palabra no está en la historia.', [3]],
            ['Pero compartir su comida muestra que fue amable: se deduce.', [1, 3], { 2: 'you can deduce it' }],
            ['Sobre el queso no hay ni una pista: no aparece.', [4], { 3: 'it does not say' }],
          ], 'Escrito: it says so. Mostrado por los hechos: you can deduce it. Sin pista: it does not say.'),
          margen('«Sara got up at four and took the first bus to Tunja.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Sara got up very early.', 'Sara lives near a bakery.', 'She took a bus.'], 'Una está escrita, otra sale de la hora y de otra no hay pista.',
            'Las cuatro de la mañana es muy temprano; de la panadería no se habla; lo del bus está escrito.')],
        ['Paso a paso: todas menos una',
          mira('Cuando dicen **EXCEPT**, busca cada frase en su párrafo. La que no está en ninguno es la respuesta.', ['In the morning we planted corn.', 'Later, a dog followed us.', 'At night we made a fire.', 'There was a dog.', 'Someone planted something.', 'They flew a kite.'], [
            ['Tres párrafos: sembraron maíz, un perro los siguió y hubo fogata.', [0, 1, 2]],
            ['«There was a dog» quiere decir hubo un perro: está en el segundo.', [3, 1], { 3: 'párrafo 2' }],
            ['«Someone planted something», alguien sembró algo: es el primero.', [4, 0], { 4: 'párrafo 1' }],
            ['«They flew a kite» es elevaron una cometa. ¿Algún párrafo habla de eso?', [5]],
            ['Ninguno: esa es la excepción, la que no está.', [5], { 5: 'no está' }],
          ], 'EXCEPT: ata cada frase a su párrafo; la que no tiene dónde ir es la respuesta.'),
          toca('«I rode a bike. Then I drank juice.» Toca lo que **no** pasó.', [2], ['I had something to drink.', 'I rode a bike.', 'I cooked dinner.'],
            'Busca cada frase en la historia.', 'De cocinar la cena no se cuenta nada.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes del pasado. Se tacha lo malo y queda lo bueno.', [['I goed home.', 'I went home.'], ['They was late.', 'They were late.'], ['Did she came?', 'Did she come?'], ['He no played.', "He didn't play."], ['Yesterday I walk.', 'Yesterday I walked.']], [
            ['«Go» es irregular: su pasado es «went», no «goed».', [1], undefined, [0]],
            ['Los plurales van con «were»: «They were late».', [3], undefined, [2]],
            ['Tras «Did» va el verbo normal: «Did she come?».', [5], undefined, [4]],
            ['Negar pide «didn\'t», no un «no» delante del verbo.', [7], undefined, [6]],
            ['Con «yesterday», el verbo va en pasado: «walked».', [9], undefined, [8]],
          ], "Irregulares sin -ed, were para varios, did con verbo normal y didn't para negar."),
          toca('Toca las oraciones **bien escritas**.', [1, 2], ['She buyed bread.', 'We were hungry.', 'Did you eat?', 'I no saw it.'],
            'Revisa el pasado de cada verbo y cómo se niega.', '«We were hungry» y «Did you eat?» siguen las reglas.')],
      ],
    },
    practica: {
      'Desde cero: un paseo al campo': ['en-imagen'],
      'Paso a paso: was y were': ['en-hueco'],
      "Paso a paso: wasn't y weren't": ['en-arma'],
      'Paso a paso: poner el pasado': ['en-arma'],
      'Paso a paso: más irregulares': ['en-parejas'],
      'Paso a paso: ¿regular o irregular?': ['en-arma'],
      'Did: preguntar y negar': ['en-arma'],
      'Paso a paso: did en una historia': ['en-hueco'],
      'Paso a paso: ordenar lo que pasó': ['en-arma'],
      'Paso a paso: lo dice o se deduce': ['en-lee'],
      'Errores que quitan puntos': ['en-dialogo'],
      'Paso a paso: todas menos una': ['en-habla'],
    },
    cierre: 'Was y were, -ed e irregulares, did y didn\'t, y cómo ordenar y comprobar una historia.',
  });
}
;
//#archivo js/explora-det-icf-en-vocabulario.js
// Lecciones muy detalladas del mundo «icf-en-vocabulario» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-vocabulario-1', {
    'Desde cero: una palabra, dos sentidos': ['en-parejas'],
    'Mira alrededor': ['en-lee'],
    'Cada palabra y su compañía': ['en-arma', 'en-hueco'],
    'Verbos con partícula': ['en-arma', 'en-dialogo'],
    'Más difícil: las palabras que se disfrazan': ['en-arma', 'en-hueco'],
    'Así lo pregunta el examen': ['en-hueco', 'en-lee'],
    'Ahora sí, un problema': ['en-arma', 'en-habla'],
  });

  practica('icf-en-vocabulario-2', {
    'Desde cero: las cuatro clases de palabras': ['en-parejas'],
    'Familias': ['en-hueco', 'en-arma'],
    'Prefijos y -ed o -ing': ['en-hueco', 'en-arma'],
    'Conectores': ['en-dialogo', 'en-arma'],
    'Más difícil: el conector que suena bien y no cuadra': ['en-lee', 'en-hueco'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
;
//#archivo js/explora-det-icf-lc-bases.js
// Lecciones muy detalladas del mundo «icf-lc-bases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra se explica antes de usarse, antes de cada ejercicio hay un ejemplo resuelto despacio y los
// «tu turno» se hacen sobre textos cortos propios, distintos de los de los ejercicios.
{
  // «Tu turno» sobre el texto: subrayar (toca), tachar o poner rótulos al margen.
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  xpDetalla('icf-lc-bases-1', {
    antes: [
      ['Desde cero: texto, oración y párrafo',
        mira('Antes de buscar ideas, tres palabras que vamos a usar todo el tiempo: **texto**, **oración** y **párrafo**.',
          { cab: ['El pan de la esquina', 'Rosa Pérez', 'Cartelera del barrio', 'Marzo'], paras: [['Don Evaristo abre su panadería a las cinco.', 'A esa hora ya huele a pan caliente.'], ['Los niños pasan por allí antes de ir al colegio.', 'Compran un pan y siguen su camino.']] }, [
            ['Un texto es un grupo de palabras escritas que juntas cuentan o explican algo.', { luz: [0, 1, 2, 3] }],
            ['Arriba está el título: el nombre que le ponen al texto.', { luz: ['t'] }],
            ['Una oración dice una idea completa. Empieza con mayúscula y termina en punto.', { luz: [0] }],
            ['Esta es otra oración, la segunda del mismo bloque.', { luz: [1] }],
            ['Un párrafo es un bloque de oraciones. Este es el párrafo 1.', { luz: [0, 1], nota: { 0: 'párrafo 1' } }],
            ['Debajo empieza otro bloque: el párrafo 2. Se cuentan de arriba abajo.', { luz: [2, 3], nota: { 1: 'párrafo 2' } }],
            ['Leer por partes es esto: un párrafo, una oración, sin afán.', {}],
          ], 'Texto: palabras que dicen algo. Oración: una idea que termina en punto. Párrafo: un bloque de oraciones.'),
        toca('Subraya **todas las oraciones del párrafo 1**.', [['Mi abuela cultiva flores.', 'Las vende los sábados.'], ['Yo la ayudo a cargar los baldes.']], [0, 1],
          'Un párrafo es un bloque. Mira el número 1 y toca cada oración de ese bloque.', 'El párrafo 1 tiene dos oraciones: cada una termina en su propio punto.'),
        toca('Ahora subraya el **título** de este texto.', [['En agosto el viento sopla fuerte.', 'El potrero se llena de cometas.']], ['t'],
          'Eso es una oración del texto o un dato. El título es el nombre, arriba y en letra grande.', 'El título es el nombre del texto: aparece arriba, antes de los párrafos.',
          { cab: ['Una tarde de cometas', 'Luis Cano', 'Revista del colegio', 'Agosto'] })],
      // Leer rápido sin mecanizar (spec 2026-12-05-lectura-creativa, sección 2): lo practica «Lee a tu ritmo».
      ['Leer rápido sin perderte',
        mira('Leer rápido no es saltarse palabras: es leer por **grupos de palabras** y frenar donde el texto se pone difícil.',
          { cab: ['Las tortugas vuelven a la playa', 'Ana Gómez', 'Revista Órbita', 'Mayo'], paras: [['Cada año, unas mil tortugas llegan de noche a una playa de La Guajira.', 'Allí ponen sus huevos en la arena.'], ['Los vecinos cuidan los nidos durante sesenta días, hasta que nacen las crías.']] }, [
            ['Antes de leer todo, mira el título: ya dice de qué va a hablar.', { luz: ['t'] }],
            ['Luego, la primera oración: casi siempre presenta el tema.', { luz: [0] }],
            ['Lee por grupos: «Cada año» · «unas mil tortugas» · «llegan de noche» · «a una playa de La Guajira».', { luz: [0], nota: { 0: 'por grupos' } }],
            ['No vuelvas atrás sin motivo: si entendiste el grupo, sigue con el siguiente.', { luz: [1] }],
            ['Frena donde hay cifras o palabras nuevas: «sesenta días» pide ir más despacio.', { luz: [2], nota: { 1: 'más despacio' } }],
            ['Al final, pregúntate de qué habló todo: tortugas que vuelven y vecinos que las cuidan.', { luz: [0, 1, 2] }],
          ], 'Título y primera oración primero; luego grupos de palabras, sin volver atrás sin motivo, y más despacio donde se pone difícil.'),
        toca('Vas a leer rápido. ¿Qué miras **primero**? Toca el **título** y la **primera oración**.',
          [['En Bogotá, un grupo de jóvenes limpia los muros llenos de rayones.', 'Después los convierte en murales de colores.'], ['Los vecinos eligen qué se pinta.']], ['t', 0],
          'Eso no es lo primero que se mira. Arriba está el título, y la primera oración abre el párrafo 1.', 'El título y la primera oración anuncian el tema antes de leer el resto.',
          { cab: ['Muros que cambian de cara', 'Pablo Ruiz', 'Revista Órbita', 'Mayo'] }),
        margen('Pon al margen a qué ritmo leerías cada frase.',
          suelto(['El 38 % de los encuestados prefiere leer en papel.', 'Juan sale de su casa y camina al colegio.', 'La fotosíntesis transforma la luz en energía química.']),
          ['a buen ritmo', 'más despacio: una cifra', 'más despacio: una palabra nueva'], [1, 0, 2],
          'Esa frase pide otro ritmo. ¿Trae un número, una palabra técnica o se sigue fácil?', 'La cifra y la palabra técnica piden frenar; la frase sencilla se lee de corrido.')],
    ],
    luego: {
      'Desde cero: de qué habla un texto': [
        ['Paso a paso: el tema en pocas palabras',
          mira('El tema se dice en **pocas palabras**. Hay que darle la medida: ni demasiado grande ni demasiado pequeño.', { paras: [['La tortuga marina sale a la playa de noche.'], ['Cava un hueco en la arena.'], ['Allí deja sus huevos y los tapa.']] }, [
            ['Primero lee las tres oraciones, una por una.', { luz: [0, 1, 2] }],
            ['Pregunta: ¿qué se repite? Todas cuentan lo que hace la tortuga para poner huevos.', { luz: [0, 1, 2] }],
            ['«Los animales» es demasiado amplio: ahí caben perros, vacas y mil más.', { nota: { 0: '«los animales»: muy amplio' } }],
            ['«La arena» es demasiado pequeño: solo aparece en una parte.', { luz: [1], nota: { 1: '«la arena»: muy pequeño' } }],
            ['«Los huevos de la tortuga marina» cabe justo: cubre las tres.', { luz: [0, 1, 2], nota: { 2: 'tema justo' } }],
          ], 'El tema se nombra en pocas palabras: ni tan amplio que quepa de todo ni tan pequeño que sea una sola parte.'),
          margen('«Los bomberos apagan incendios, rescatan gatos y enseñan a evitar accidentes.» Pon al margen cómo nombra el tema cada frase.',
            suelto(['Las profesiones', 'El rescate de gatos', 'El trabajo de los bomberos']), ['justo', 'muy amplio', 'muy pequeño'], [1, 2, 0],
            'Una de las frases no tiene esa medida. Mira cuál abarca las tres acciones.', '«Las profesiones» abarca de más, el rescate de gatos es una sola cosa y el trabajo de los bomberos es justo.')],
        ['Paso a paso: apostar antes de leer',
          mira('Antes de leer se puede **apostar**: adivinar con pistas de qué va a hablar el texto. Las pistas son el título y la ficha.',
            { cab: ['Del silencio al aplauso: el coro del pueblo', 'Marta Ruiz', 'Boletín del pueblo', 'Octubre'], paras: [['Hace un año, cinco niños empezaron a cantar en la caseta.'], ['Hoy son treinta y cantan en las fiestas del pueblo.']], tapa: true }, [
              ['El texto está tapado. Solo vemos el título y la ficha.', { luz: ['t', 'a', 'f', 'd'] }],
              ['La ficha dice el autor (quién escribe), la fuente (dónde salió) y la fecha.', { luz: ['a', 'f', 'd'] }],
              ['El título nombra el tema: un coro de un pueblo.', { luz: ['t'] }],
              ['«Del silencio al aplauso» anuncia un cambio: cómo era y cómo quedó.', { luz: ['t'] }],
              ['Apuesta: habla de un coro y cuenta cómo creció hasta ser aplaudido.', {}],
              ['Ahora se destapa y se comprueba: la apuesta se cumplió.', { tapa: false, luz: [0, 1] }],
            ], 'Con el título y la ficha se apuesta de qué habla el texto y qué va a contar; al leer, se comprueba.'),
          toca('El texto aún no se lee. Toca la apuesta que **sí tiene apoyo** en el título.', suelto(['Una receta para hacer arepas en casa', 'La historia de un puesto de arepas que lleva muchos años', 'La vida de las gallinas en una granja']), [1],
            'Esa apuesta nombra algo que el título no anuncia. Lee otra vez el título palabra por palabra.', '«Cincuenta años» y «el puesto» anuncian la historia de un puesto antiguo.',
            { cab: ['Cincuenta años de arepas: el puesto de la plaza', 'Jairo Soto', 'Periódico local', 'Junio'], quietos: ['t', 'a', 'f', 'd'] })],
      ],
      'Tema e idea principal': [
        ['Paso a paso: un título que diga la idea',
          mira('Un buen título puede decir la **idea principal** en pocas palabras. Para armarlo se responden tres preguntas.', { paras: [['Una banda de vientos toca en la plaza cada domingo.'], ['Sus músicos mayores enseñan a los niños del pueblo.'], ['Gracias a eso, la música de siempre se sigue oyendo.']] }, [
            ['Primera pregunta: ¿quién? De quién se habla en todo el texto.', { luz: [0, 1, 2] }],
            ['Respuesta: una banda de vientos del pueblo.', { luz: [0], nota: { 0: '¿quién?' } }],
            ['Segunda: ¿qué hace? Toca y enseña a los niños.', { luz: [1], nota: { 1: '¿qué hace?' } }],
            ['Tercera: ¿con qué efecto? La música del pueblo se mantiene viva.', { luz: [2], nota: { 2: '¿efecto?' } }],
            ['Título: «Una banda de vientos mantiene viva la música del pueblo».', { luz: [0, 1, 2] }],
            ['«Los domingos» no sirve de título: es solo un detalle.', {}],
          ], 'Un título con la idea principal responde: ¿quién?, ¿qué hace? y ¿con qué efecto?'),
          margen('Idea: una bibliotecaria lleva libros en mula y ahora más niños leen. Pon al margen qué responde cada pieza.',
            suelto(['y ahora más niños leen', 'Una bibliotecaria', 'lleva libros en mula']), ['¿quién?', '¿qué hace?', '¿con qué efecto?'], [2, 0, 1],
            'Esa pieza responde otra pregunta. ¿Nombra a alguien, cuenta lo que hace o dice lo que se logra?', 'La bibliotecaria es el quién, llevar libros es lo que hace y que lean más es el efecto.'),
          toca('«No había puente sobre el río. Los vecinos se turnan una canoa y nadie se queda sin cruzar. Un día la pintaron.» Toca el mejor título.',
            suelto(['El día en que pintaron una canoa', 'Un pueblo sin puente aprendió a cruzar el río en equipo', 'Los puentes de todo el país se están cayendo']), [1],
            'Ese título cuenta un detalle o algo que el texto no dice. Busca el que vale para todo.', 'El título del medio recoge el problema, lo que hicieron y el resultado.')],
      ],
      'Dónde se esconde la idea': [
        ['Paso a paso: la oración que recoge todo',
          mira('Para hallar la oración de la idea principal, pregúntale a cada una: **¿sirves para todo el texto?**', { paras: [['Mariana no sabía nadar y le daba miedo el agua.', 'Se inscribió en la escuela de natación del municipio.'], ['Las primeras semanas tragó mucha agua.', 'Luego aprendió a flotar.', 'Su historia muestra que un miedo se vence con paciencia.']] }, [
            ['El texto empieza contando un miedo. Guarda ese dato.', { luz: [0, 1] }],
            ['«Tragó mucha agua» cuenta un momento difícil: es un detalle.', { luz: [2], sello: { 2: 'detalle' } }],
            ['«Aprendió a flotar» es un avance, pero es un solo paso.', { luz: [3], sello: { 3: 'un paso' } }],
            ['La última habla del miedo del comienzo y de cómo se venció.', { luz: [4] }],
            ['Sirve para el párrafo 1 y para el 2: es la idea principal.', { luz: [0, 4], sello: { 4: 'la idea' } }],
            ['Suelen anunciarla palabras como «por eso» o frases como «esto muestra que».', { luz: [4] }],
          ], 'La oración de la idea principal sirve para el primer y el último párrafo; las que cuentan un solo hecho son detalles.'),
          toca('En el párrafo 2, subraya la oración que dice la idea de **todo** el texto.',
            [['En el cerro la tierra se resbalaba con las lluvias.', 'Los vecinos sembraron árboles en las partes peladas.'], ['El primer verano muchos se secaron.', 'Entonces volvieron a sembrar.', 'El cerro enseña que cuidar la tierra pide tiempo y trabajo de todos.']], [4],
            'Esa cuenta un solo momento. Busca la que sirve también para el primer párrafo.', 'La última recoge el problema, la siembra y la insistencia: cuidar la tierra pide tiempo y trabajo de todos.', { quietos: [0, 1] })],
      ],
      'Ni detalle ni exageración': [
        ['Paso a paso: medir la talla de un resumen',
          mira('Un **resumen** dice con pocas palabras lo de un párrafo. Su talla puede quedar corta, justa o demasiado grande.', { letras: ['·', '1', '2', '3'], paras: [['El coro ensaya tres tardes por semana.', 'Allí aprenden a respirar, a escuchar y a leer notas.', 'Julián, de séptimo, ya canta solo.'], ['Julián canta solo.'], ['En el coro se aprenden varias cosas de música.'], ['El coro enseña todo lo que se puede saber de música.']] }, [
            ['Primero di de qué habla todo el párrafo: lo que se aprende en el coro.', { luz: [0, 1, 2] }],
            ['Resumen 1: Julián canta solo. Es cierto, pero es una sola persona.', { luz: [3], nota: { 1: 'detalle' } }],
            ['Resumen 3: «todo lo que se puede saber». El párrafo nombra pocas cosas.', { luz: [5], nota: { 3: 'dice de más' } }],
            ['Resumen 2: «varias cosas de música». Cubre el párrafo y no agrega nada.', { luz: [4], nota: { 2: 'justa' } }],
            ['Prueba final: ¿el justo sirve para casi todas las oraciones? Sí.', { luz: [0, 1, 4] }],
          ], 'Para la talla: primero di de qué trata el párrafo entero y luego compara cada resumen con eso.'),
          margen('«En la finca sacan leche, hacen queso y venden en la plaza. El domingo gustó mucho.» Pon al margen la talla de cada resumen.',
            suelto(['La finca alimenta a todo el país.', 'El domingo el queso gustó mucho.', 'En la finca producen y venden alimentos de leche.']), ['justa', 'dice de más', 'se queda en un detalle'], [1, 2, 0],
            'Ese resumen tiene otra talla. Compara cuánto del texto cubre cada uno.', '«Todo el país» agranda, el domingo es un solo momento y producir y vender cubre todo.')],
        ['Paso a paso: columnas y adornos',
          mira('Imagina una casa: el **techo** es la idea principal. Unas oraciones la **sostienen** como columnas; otras solo **adornan**.', { letras: ['·', 'a', 'b', 'c', 'd'], paras: [['El nuevo comedor ayudó a los niños de la escuela.'], ['Ahora todos los inscritos almuerzan antes de las clases de la tarde.'], ['Las sillas del comedor son azules.'], ['Las faltas a clase bajaron.'], ['La cocinera se llama Nidia.']] }, [
            ['Arriba está el techo: el comedor ayudó a los niños.', { luz: [0], nota: { 0: 'techo' } }],
            ['La oración a muestra una ayuda concreta: sostiene el techo.', { luz: [1], nota: { 1: 'columna' } }],
            ['La b: si las sillas fueran verdes, la idea quedaría igual. Adorna.', { luz: [2], nota: { 2: 'adorno' } }],
            ['La c muestra otra ayuda: los niños faltan menos. Columna.', { luz: [3], nota: { 3: 'columna' } }],
            ['La d no prueba que el comedor ayude: el nombre es un adorno.', { luz: [4], nota: { 4: 'adorno' } }],
            ['Sostener es dar una prueba de que la idea es cierta.', { luz: [1, 3] }],
          ], 'Sostiene lo que demuestra la idea; adorna lo que se puede cambiar sin que la idea cambie.'),
          toca('Idea: «El andén nuevo hizo más seguro ir a la escuela». Subraya las **dos columnas** que la sostienen.',
            suelto(['Ya nadie camina entre los carros.', 'El andén es de color gris.', 'Una baranda separa a los niños de la calle.', 'Lo construyó una empresa de otra ciudad.']), [0, 2],
            'Esa oración se puede cambiar sin tocar la idea. Busca las que prueban que hay más seguridad.', 'No caminar entre carros y tener baranda prueban la seguridad; el color y la empresa adornan.')],
        ['Paso a paso: ¿escrito o solo suena cierto?',
          mira('Una frase puede **sonar cierta** y no estar en el texto. Regla: está solo si puedes **señalar** dónde lo dice.', { letras: ['·', 'a', 'b', 'c', 'd'], paras: [['En el barrio La Loma pusieron canecas de colores.', 'Desde entonces las calles están más limpias.', 'Los niños aprendieron a separar el vidrio.'], ['Las calles mejoraron su limpieza.'], ['Las canecas ahorran mucho dinero.'], ['Todos los barrios deberían hacer lo mismo.'], ['Los niños saben separar el vidrio.']] }, [
            ['Arriba el texto y abajo cuatro frases que suenan bien.', { luz: [0, 1, 2] }],
            ['La a es «están más limpias» dicho con otras palabras. Sí está.', { luz: [1, 3], nota: { 1: 'sí está' } }],
            ['La b habla de dinero. En ninguna oración aparece el dinero.', { luz: [4], nota: { 2: 'no está' } }],
            ['La c dice «deberían»: es un consejo que el texto no da.', { luz: [5], nota: { 3: 'no está' } }],
            ['La d: puedo señalar «aprendieron a separar el vidrio». Sí está.', { luz: [2, 6], nota: { 4: 'sí está' } }],
            ['Si solo lo apoya lo que tú piensas, no lo dice el texto.', {}],
          ], 'Está en el texto lo que puedes señalar, aunque cambien las palabras. Lo demás solo suena bien.'),
          toca('«El museo del pueblo abre los sábados. Presta audífonos con la historia de cada sala.» Toca las **dos** frases que el texto dice.',
            suelto(['El museo presta audífonos.', 'Es el mejor museo del país.', 'El museo abre los sábados.', 'Todos deberían visitarlo.']), [0, 2],
            'Una de tus frases no se puede señalar en el texto. Vuelve a las dos oraciones.', 'Los audífonos y los sábados están escritos; «el mejor» y «deberían» son opiniones que no aparecen.')],
        ['Paso a paso: un resumen sin sobras',
          mira('Resumir un texto es contarlo corto. Se guarda **lo que no puede faltar** y se quita lo que sobra.', { paras: [['Unas niñas del colegio armaron un equipo de microfútbol.'], ['Sus camisetas son moradas.'], ['Al comienzo no tenían cancha.'], ['Con ayuda de las familias la consiguieron.'], ['La arquera tiene un perro.'], ['Hoy juegan el torneo municipal.']] }, [
            ['No puede faltar: qué pasó, el problema, la solución y en qué quedó.', {}],
            ['La primera cuenta qué pasó: armaron un equipo. Se queda.', { luz: [0] }],
            ['Quita las camisetas moradas: se entiende igual. Se tacha.', { tacha: [1] }],
            ['La falta de cancha es el problema y las familias traen la solución.', { luz: [2, 3] }],
            ['El perro de la arquera no cambia la historia. Se tacha.', { tacha: [4] }],
            ['Quedan cuatro oraciones: una historia completa y corta.', { luz: [0, 2, 3, 5] }],
          ], 'Un resumen guarda qué pasó, el problema, la solución y el resultado; lo que se quita sin perder nada, sobra.'),
          tacha('Este resumen salió largo. **Tacha** las dos oraciones que no hacen falta.',
            suelto(['Un pueblo se quedó sin médico.', 'El puesto de salud tiene la puerta azul.', 'Los vecinos pidieron ayuda a la alcaldía.', 'El alcalde viaja en camioneta.', 'Hoy atiende una doctora tres días por semana.']), [1, 3],
            'Esa oración cuenta una parte necesaria. Busca las que se pueden quitar sin perder la historia.', 'El problema, el pedido y la doctora hacen falta; la puerta y la camioneta son detalles.')],
      ],
    },
    previo: {
      'Más difícil: la idea que no está escrita': [['Paso a paso: juntar lo que se repite',
        mira('Cuando varias oraciones cuentan cosas distintas, busca lo que tienen **en común**: aquello que comparten.', { paras: [['Rosa aprendió a arreglar celulares.'], ['Pedro aprendió a cortar pelo.'], ['Luz aprendió a hacer tortas.']] }, [
          ['Tres personas y tres cosas distintas.', { luz: [0, 1, 2] }],
          ['«Arreglar celulares» solo está en la primera: no es lo común.', { luz: [0], nota: { 0: 'solo Rosa' } }],
          ['¿Qué se repite en las tres? La palabra «aprendió».', { luz: [0, 1, 2] }],
          ['Y las tres cosas aprendidas son oficios: trabajos que alguien sabe hacer.', { luz: [0, 1, 2] }],
          ['Idea armada: varias personas aprendieron un oficio.', {}],
          ['No agregues que ya ganan dinero: ninguna oración lo dice.', {}],
        ], 'La idea armada junta lo que comparten todas las oraciones, sin agregar nada que ninguna diga.'),
        toca('«Ana recogió papeles. Beto barrió el andén. Carla lavó las paredes.» Toca la idea que **junta las tres**.',
          suelto(['Carla lavó unas paredes sucias.', 'Tres personas ayudaron a limpiar.', 'La ciudad es la más limpia de todas.']), [1],
          'Esa frase se queda en una persona o inventa algo. Busca lo que comparten las tres.', 'Recoger, barrer y lavar son formas de limpiar: las tres personas ayudaron a limpiar.')]],
      'Así lo pregunta el examen': [['Errores comunes con la idea principal',
        mira('Antes de ver las preguntas, mira las **trampas** en las que cae mucha gente.', { letras: ['·', '1', '2', '3', '4'], paras: [['En la plaza instalaron bancas con sombra.', 'Ahora los abuelos pasan allí la mañana y los jóvenes estudian por la tarde.'], ['Las bancas tienen sombra.'], ['La plaza es el mejor lugar del mundo.'], ['Con las mejoras, más gente usa la plaza.'], ['Los jóvenes deberían estudiar más.']] }, [
          ['Arriba el texto; abajo, cuatro frases que quieren ser la idea principal.', { luz: [0, 1] }],
          ['Trampa 1: elegir un detalle solo porque está escrito igual.', { luz: [2], nota: { 1: 'detalle' } }],
          ['Trampa 2: elegir la frase más grande y bonita, aunque exagere.', { luz: [3], nota: { 2: 'exagera' } }],
          ['Trampa 3: meter una opinión. El texto no aconseja estudiar más.', { luz: [5], nota: { 4: 'opinión' } }],
          ['La 3 no copia las palabras, pero dice lo que muestran las dos oraciones.', { luz: [0, 1, 4], nota: { 3: 'la justa' } }],
          ['Trampa 4: creer que la correcta tiene que repetir el texto.', {}],
        ], 'No elijas por copiar palabras ni por sonar grande: elige la frase que cubre todo y no agrega nada.'),
        margen('«El vivero regala árboles y enseña a sembrarlos. Ya hay sombra en tres calles.» Pon al margen qué es cada frase.',
          suelto(['Todo el país tiene sombra gracias al vivero.', 'Hay sombra en tres calles.', 'Cada persona debe sembrar un árbol.', 'El vivero ayuda a llenar de árboles las calles.']), ['justa', 'detalle', 'exagera', 'consejo que no está'], [2, 1, 3, 0],
          'Esa frase es otra cosa. ¿Cubre todo, es una parte, agranda o aconseja?', 'La justa cubre el regalo, la enseñanza y la sombra; las otras agrandan, recortan o aconsejan.')]],
    },
    practica: {
      'Leer rápido sin perderte': ['lc-ritmo'],
      'Paso a paso: un título que diga la idea': ['lc-titular'],
      'Paso a paso: la oración que recoge todo': ['lc-esquema'],
      'Paso a paso: medir la talla de un resumen': ['lc-vineta'],
      'Paso a paso: columnas y adornos': ['lc-evidencia'],
      'Paso a paso: un resumen sin sobras': ['lc-tijera'],
      'Paso a paso: juntar lo que se repite': ['lc-detective'],
    },
    cierre: 'Tema: de qué se habla. Idea principal: qué se dice de él, con la talla justa y apoyada en lo que se puede señalar.',
  });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  xpDetalla('icf-lc-bases-2', {
    antes: [
      ['Desde cero: qué quiere decir una palabra',
        mira('Cada palabra nombra o dice algo: eso es su **significado**. Cuando no lo sabes, las palabras de alrededor ayudan.', { paras: [['Mi vecina compró una', 'totuma', 'en la plaza.'], ['La usa para', 'echarle agua', 'a su bebé cuando lo baña.']] }, [
          ['El significado de una palabra es lo que quiere decir.', { luz: [1] }],
          ['Si no conoces «totuma», no sabes todavía qué compró la vecina.', { luz: [0, 1, 2] }],
          ['El contexto son las palabras que la rodean, antes y después.', { luz: [0, 2, 3, 4, 5] }],
          ['El contexto cuenta que sirve para echar agua al bañar a un bebé.', { luz: [3, 4, 5] }],
          ['Entonces es un recipiente: una cosa donde se pone o con la que se echa un líquido.', { luz: [1], sello: { 1: 'recipiente' } }],
          ['No hace falta saberlo todo: basta lo que el texto necesita.', {}],
        ], 'El significado es lo que una palabra quiere decir; el contexto, las palabras de alrededor, ayuda a descubrirlo.'),
        toca('Subraya el trozo que dice **qué clase de cosa** es un zarzo.', [['En la finca guardan el maíz en el', 'zarzo,', 'un cuartico bajo, justo debajo del techo,', 'donde no entra la lluvia.']], [2],
          'Ese trozo no dice qué cosa es. Busca el que podrías poner en lugar de la palabra «zarzo».', 'Un zarzo es un cuartico bajo el techo: lo dice el trozo que sigue a la palabra.')],
    ],
    luego: {
      'Desde cero: no te detengas': [['Paso a paso: la oración que explica',
        mira('En un párrafo, ¿**cuál oración** explica la palabra rara? Se busca en dos pasos.', { paras: [['El humedal de la ciudad guarda sorpresas.', 'En sus orillas crecen plantas altas y delgadas.', 'Algunas forman juncales, es decir, grupos apretados de juncos.', 'Los patos hacen allí sus nidos.']] }, [
          ['Pregunta: ¿qué es un juncal? Paso 1: busca dónde aparece la palabra.', { luz: [2] }],
          ['Paso 2: mira lo que viene justo después. Dice «es decir».', { luz: [2] }],
          ['«Es decir» significa: ahora te lo digo con otras palabras.', { luz: [2] }],
          ['Un juncal es un grupo apretado de juncos, unas plantas largas y delgadas.', { luz: [2] }],
          ['La oración de las plantas altas da una idea, pero no nombra el juncal.', { luz: [1] }],
          ['La de los patos cuenta otra cosa: no explica la palabra.', { luz: [3] }],
        ], 'Busca la oración donde aparece la palabra: la explicación suele venir justo después, a veces tras «es decir».'),
        toca('No sabes qué es un **telar**. Subraya la oración que lo explica.', [['Las mujeres del pueblo tejen en las tardes.', 'Usan un telar, es decir, un marco de madera donde cruzan los hilos.', 'Los turistas compran sus mantas.', 'El de doña Rufina es muy viejo.']], [1],
          'Esa oración no dice qué cosa es un telar. Busca la que trae «es decir».', 'Tras «es decir» viene la explicación: un marco de madera donde se cruzan los hilos.')]],
      'Las pistas alrededor': [
        ['Paso a paso: cuatro pistas, una por una',
          mira('Vamos despacio con **cuatro pistas**: explicar, comparar, contrastar y dar un ejemplo.', { paras: [['La papa es un tubérculo, es decir, un tallo grueso que crece bajo tierra.'], ['El zancudo zumba como un motor diminuto.'], ['El caracol, en apariencia torpe, sube paredes sin caerse.'], ['El armadillo es precavido. Antes de salir, olfatea la entrada varios minutos.']] }, [
            ['Pista 1, explica: «es decir» cuenta con otras palabras qué es un tubérculo.', { luz: [0], nota: { 0: 'explica' } }],
            ['Pista 2, compara: «como» pone al lado una cosa de otra clase, un motor.', { luz: [1], nota: { 1: 'compara' } }],
            ['Pista 3: «en apariencia» quiere decir que parece algo, pero no es del todo así.', { luz: [2], nota: { 2: 'contrasta' } }],
            ['Contrastar es oponer dos cosas: parece torpe y, sin embargo, hace algo difícil.', { luz: [2] }],
            ['Pista 4, ejemplo: un caso concreto muestra qué es ser precavido.', { luz: [3], nota: { 3: 'ejemplo' } }],
            ['Precavido es el que se cuida antes de que pase algo malo.', { luz: [3] }],
          ], 'Explica («es decir»), compara («como»), contrasta («en apariencia») o muestra un caso: así se reconoce cada pista.'),
          margen('Pon al margen qué tipo de pista trae cada oración.',
            suelto(['El viento cortaba como un cuchillo.', 'El cactus, en apariencia seco, guarda agua por dentro.', 'Es un ave granívora, es decir, que come granos.', 'Mi gato es dormilón. Ayer durmió casi veinte horas.']), ['explica', 'compara', 'contrasta', 'da un ejemplo'], [1, 2, 0, 3],
            'Esa pista es de otro tipo. Busca «es decir», «como», «en apariencia» o un caso concreto.', 'El cuchillo compara, «en apariencia» contrasta, «es decir» explica y las horas de sueño son un ejemplo.')],
        ['Paso a paso: los signos que explican',
          mira('Los **signos de puntuación** también ayudan a entender. Mira el paréntesis, los dos puntos y las comillas.', { paras: [['El chigüiro', '(el roedor más grande del mundo)', 'vive cerca del agua.'], ['La abuela tiene un secreto:', 'tuesta el comino antes de molerlo.'], ['En mi casa, el gallo', '«prende»', 'el día.']] }, [
            ['El paréntesis ( ) encierra una aclaración: un dato que explica algo.', { luz: [1], sello: { 1: 'aclara' } }],
            ['Sin lo del paréntesis, la oración sigue completa.', { luz: [0, 2] }],
            ['Los dos puntos : anuncian que ahora se dirá qué es lo anterior.', { luz: [3] }],
            ['¿Cuál es el secreto? Lo que va después de los dos puntos.', { luz: [3, 4], sello: { 4: 'el secreto' } }],
            ['Las comillas « » avisan que la palabra va en un sentido especial.', { luz: [6] }],
            ['El gallo no prende nada: canta cuando empieza el día.', { luz: [5, 6, 7] }],
          ], 'El paréntesis aclara, los dos puntos anuncian una explicación y las comillas avisan un sentido especial.'),
          toca('Subraya la parte que **aclara** qué es el chócolo.', [['Mi tía vende arepas de chócolo', '(maíz tierno)', 'en la esquina del parque.']], [1],
            'Esa parte cuenta quién vende o dónde. Busca la aclaración encerrada.', 'El paréntesis encierra la aclaración: chócolo es maíz tierno.'),
          toca('Subraya lo que los **dos puntos** anuncian.', [['El profesor puso una sola regla:', 'escuchar antes de hablar.', 'Todos la aceptaron.']], [1],
            'Ese trozo no responde cuál es la regla. Mira lo que viene justo después del signo.', 'Los dos puntos anuncian la regla: escuchar antes de hablar.')],
      ],
      'Palabras que apuntan': [['Paso a paso: seguir el hilo hacia atrás',
        mira('Vamos a seguir el hilo de dos palabras que apuntan, **con calma** y comprobando al final.', { paras: [['Las hormigas', 'encontraron', 'un terrón de azúcar.'], ['Ellas', 'lo', 'llevaron al nido.']] }, [
          ['¿Quiénes son «ellas»? Femenino y plural: hay que buscar varias.', { luz: [3] }],
          ['Atrás están «las hormigas»: femenino y plural. Coinciden.', { luz: [0, 3], sello: { 3: 'las hormigas' } }],
          ['¿Qué es «lo»? Masculino y singular: una sola cosa.', { luz: [4] }],
          ['Atrás está «un terrón de azúcar»: es masculino y es uno.', { luz: [2, 4], sello: { 4: 'el terrón' } }],
          ['Comprueba: las hormigas llevaron el terrón al nido. Tiene sentido.', { luz: [0, 2, 5] }],
        ], 'Mira el género y el número de la palabra, busca atrás lo que coincida y prueba la oración completa.'),
        margen('«Camila lavó los platos con su hermano. Ella los secó y él barrió.» Pon al margen a qué apunta cada palabra.',
          suelto(['«los», en «los secó»', '«Ella»', '«él»']), ['Camila', 'el hermano', 'los platos'], [2, 0, 1],
          'Ahí no coinciden el género o el número. Cambia la palabra y lee la oración.', '«Los» son los platos, «ella» es Camila y «él» es el hermano.')]],
      'Probar el significado': [['Paso a paso: la palabra que encaja',
        mira('Dos palabras nuevas: **sinónimo** dice casi lo mismo que otra; **antónimo** dice lo contrario.', { letras: ['·', '1', '2', '3'], paras: [['En la reunión, la junta aprobó la idea de sembrar árboles.'], ['rechazó'], ['aceptó'], ['pasó la materia']] }, [
          ['Queremos otra palabra para «aprobó». Probamos las tres, una por una.', { luz: [0] }],
          ['«La junta rechazó la idea» dice lo contrario: es un antónimo.', { luz: [1], nota: { 1: 'lo contrario' } }],
          ['«Pasó la materia» es otro sentido de aprobar, el del colegio.', { luz: [3], nota: { 3: 'otro sentido' } }],
          ['«La junta aceptó la idea» mantiene lo que se quería decir.', { luz: [2], nota: { 2: 'encaja' } }],
          ['«Aceptó» es sinónimo aquí: se puede cambiar sin dañar la oración.', { luz: [0, 2] }],
          ['Siempre lee la oración entera con la palabra nueva adentro.', {}],
        ], 'Pon cada opción en lugar de la palabra y lee todo: sirve la que no cambia el sentido.'),
        margen('La palabra «cargó» cambia de sentido. Pon al margen cuál puede reemplazarla en cada oración.',
          suelto(['El niño cargó el balde hasta la casa.', 'El celular cargó toda la noche.', 'El hombre cargó su camión de arroz.']), ['recibió energía', 'llevó con las manos', 'llenó'], [1, 0, 2],
          'Pon esa palabra en lugar de «cargó» y lee la oración: algo no tiene sentido.', 'El niño llevó el balde, el celular recibió energía y el hombre llenó el camión.')]],
      'Más difícil: palabras que no se dicen en serio': [
        ['Paso a paso: la frase que explica el texto',
          mira('Para saber qué quiere decir una frase rara, usa **lo que el mismo texto explica**, no lo que significa en otra parte.', { letras: ['·', 'a', 'b', 'c'], paras: [['El mangle «respira» por sus raíces:', 'algunas salen del barro', 'y toman aire.'], ['hace ruido al soplar'], ['toma aire por raíces que asoman'], ['tiene pulmones bajo el barro']] }, [
            ['«Respira por sus raíces» suena raro. No adivines: sigue leyendo.', { luz: [0] }],
            ['Los dos puntos anuncian la explicación: salen del barro y toman aire.', { luz: [1, 2] }],
            ['La a piensa en el ruido de una persona al respirar. El texto no habla de ruido.', { luz: [3], nota: { 1: 'otra cosa' } }],
            ['La c lo toma al pie de la letra, palabra por palabra: un árbol con pulmones.', { luz: [5], nota: { 3: 'al pie de la letra' } }],
            ['La b dice justo lo que explica el texto. Esa se queda.', { luz: [1, 2, 4], nota: { 2: 'la del texto' } }],
          ], 'El significado correcto es el que el mismo texto explica cerca de la frase.'),
          margen('«La plaza era un hormiguero: había tanta gente que no se podía caminar.» Pon al margen qué clase de lectura es cada una.',
            suelto(['En la plaza había muchas hormigas.', 'La plaza cerraba temprano.', 'La plaza estaba repleta de personas.']), ['la que explica el texto', 'al pie de la letra', 'inventada'], [1, 2, 0],
            'Mira lo que viene después de los dos puntos y compara con esa frase.', '«Hormiguero» quiere decir aquí un lugar lleno de gente; no habla de insectos ni de horarios.')],
        ['Paso a paso: comprobar lo que entendiste',
          mira('Cuando crees saber una palabra, **compruébalo**: busca en el texto algo que te dé la razón o te la quite.', { paras: [['El ciclista salió ileso de la caída.', 'Se levantó enseguida.', 'No tenía ni un raspón.', 'La bicicleta quedó con un golpe.']] }, [
            ['Alguien apuesta: «ileso» quiere decir que quedó muy herido.', { luz: [0] }],
            ['Desmentir es mostrar con el texto que una idea es falsa.', {}],
            ['«Se levantó enseguida» hace dudar, pero no habla de heridas.', { luz: [1] }],
            ['«La bicicleta quedó con un golpe» habla de la bicicleta, no de él.', { luz: [3] }],
            ['«No tenía ni un raspón» choca de frente con la apuesta.', { luz: [2], sello: { 2: 'desmiente' } }],
            ['Se corrige: ileso quiere decir sin heridas.', { luz: [0, 2] }],
          ], 'Busca la oración que choca de frente con tu apuesta; si existe, cambia el significado.'),
          toca('Alguien cree que **escasa** quiere decir «que sobra». Subraya la oración que lo **desmiente**.', [['En verano el agua es escasa en el pueblo.', 'La gente usa tanques.', 'Muchos días no alcanza ni para lavar la ropa.', 'Los tanques son de plástico.']], [2],
            'Esa oración no muestra si el agua sobra o falta. Busca la que lo dice sin duda.', 'Si el agua no alcanza ni para lavar, no sobra: escasa quiere decir que hay muy poca.', { quietos: [0] })],
      ],
    },
    previo: {
      'Palabras que apuntan': [['Antes de apuntar: género y número',
        mira('Para saber a qué apunta una palabra hay que conocer dos datos: el **género** y el **número**.', { paras: [['el perro', 'la gata'], ['el niño', 'los niños'], ['la flor', 'las flores']] }, [
          ['Género: masculino, como «el perro», o femenino, como «la gata».', { luz: [0, 1], nota: { 0: 'género' } }],
          ['Número: singular es uno solo, como «el niño».', { luz: [2], nota: { 1: 'número' } }],
          ['Plural es más de uno, como «los niños».', { luz: [3] }],
          ['«La flor» es femenino y singular.', { luz: [4] }],
          ['«Las flores» es femenino y plural.', { luz: [5] }],
          ['Palabras como «él», «ella», «ellos» o «estas» también tienen género y número.', {}],
        ], 'Género: masculino o femenino. Número: singular (uno) o plural (varios).'),
        toca('Subraya **todo** lo que sea **femenino y plural**.', [['los árboles', 'las nubes', 'la piedra', 'unas sillas', 'un camino']], [1, 3],
          'Revisa cada marca: ¿es femenino?, ¿son varias? Tiene que cumplir las dos cosas.', '«Las nubes» y «unas sillas» son femeninas y son varias.')]],
      'Así lo pregunta el examen': [['Errores comunes con las palabras',
        mira('Tres **errores** que hacen elegir mal el significado. Míralos con un ejemplo.', { letras: ['·', '1', '2', '3'], paras: [['El enfermo seguía estable: su temperatura no subía ni bajaba.'], ['Estaba en un establo.'], ['Estaba a punto de morir.'], ['Seguía sin cambios.']] }, [
          ['La palabra es «estable». Mira tres maneras de leerla.', { luz: [0] }],
          ['Error 1: guiarse por el sonido y pensar en un establo.', { luz: [1], nota: { 1: 'por el sonido' } }],
          ['Error 2: suponer que, si está enfermo, está muy grave.', { luz: [2], nota: { 2: 'suposición' } }],
          ['Error 3: dejar de leer antes de los dos puntos.', { luz: [0] }],
          ['La pista dice «no subía ni bajaba»: estable es sin cambios.', { luz: [0, 3], nota: { 3: 'correcta' } }],
        ], 'No te guíes por el sonido ni por lo que supones: lee la pista completa y prueba la opción en la oración.'),
        tacha('«El pan estaba **añejo**: tenía varios días y estaba duro.» **Tacha** los dos significados que no salen del texto.',
          suelto(['Recién salido del horno.', 'Viejo, de varios días.', 'Con sabor a anís.']), [0, 2],
          'Uno de los que tachaste sí encaja con la pista. Lee lo que sigue a los dos puntos.', 'Añejo es viejo: lo explica «tenía varios días»; ni recién hecho ni con anís.')]],
    },
    practica: {
      'Desde cero: no te detengas': ['lc-ritmo'],
      'Paso a paso: la oración que explica': ['lc-evidencia'],
      'Paso a paso: cuatro pistas, una por una': ['lc-esquema'],
      'Paso a paso: seguir el hilo hacia atrás': ['lc-voces'],
      'Paso a paso: la palabra que encaja': ['lc-lupa'],
      'Más difícil: palabras que no se dicen en serio': ['lc-vineta'],
      'Paso a paso: la frase que explica el texto': ['lc-detective'],
    },
    cierre: 'Sigue leyendo, busca la pista y los signos, tira el hilo hacia atrás, prueba la palabra y comprueba con el texto.',
  });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  xpDetalla('icf-lc-bases-3', {
    antes: [
      ['Desde cero: dos ideas y un puente',
        mira('Una **idea** es algo que se dice. Un texto está lleno de ideas, y entre ellas hay **puentes**.', { paras: [['Sonó la alarma.', 'Todos salieron al patio.'], ['Sonó la alarma,', 'así que', 'todos salieron al patio.']] }, [
          ['Aquí hay dos ideas: sonó la alarma y todos salieron.', { luz: [0, 1] }],
          ['Sueltas, no se dice qué tiene que ver una con la otra.', { luz: [0, 1] }],
          ['Abajo van unidas por un puente: «así que».', { luz: [3] }],
          ['El puente dice que salir fue el resultado de la alarma.', { luz: [2, 3, 4], nota: { 1: 'resultado' } }],
          ['Eso es una relación: la manera en que una idea se une con otra.', {}],
          ['Hay varias relaciones. Las vamos a ver una por una.', {}],
        ], 'Un texto une ideas; entre dos ideas puede haber una palabra puente que dice qué tienen que ver.'),
        toca('Subraya las **dos ideas**, sin la palabra que las une.', [['El bus no pasó,', 'entonces', 'caminamos hasta el colegio.']], [0, 2],
          'Una de tus marcas es el puente. Busca los dos trozos que cuentan algo que pasó.', 'Las ideas son «el bus no pasó» y «caminamos»; «entonces» es el puente.')],
    ],
    luego: {
      'Por qué y entonces: causa y consecuencia': [['Paso a paso: cuál es la causa',
        mira('**Causa** es lo que hace que algo pase. **Consecuencia** es lo que pasa por eso. Vamos a distinguirlas sin enredos.', { paras: [['Se mojaron los cuadernos', 'porque', 'dejaron la ventana abierta.'], ['Dejaron la ventana abierta;', 'por lo tanto,', 'se mojaron los cuadernos.']] }, [
          ['Pregunta: ¿qué pasó primero? Dejaron la ventana abierta.', { luz: [2, 3] }],
          ['Eso es la causa: responde a «¿por qué se mojaron?».', { luz: [2], sello: { 2: 'causa' } }],
          ['Los cuadernos mojados son la consecuencia: el resultado.', { luz: [0], sello: { 0: 'resultado' } }],
          ['«Porque», «pues» y «ya que» van justo antes de la causa.', { luz: [1, 2] }],
          ['«Por lo tanto», «así que» y «por eso» van justo antes del resultado.', { luz: [4, 5] }],
          ['El orden en la oración puede cambiar; la causa sigue siendo la misma.', { luz: [2, 3] }],
        ], 'La causa responde «¿por qué?» y la consecuencia «¿y entonces qué pasó?»; el conector anuncia cuál de las dos viene.'),
        toca('Subraya la **causa**: lo que hizo que pasara lo otro.', [['La vía se llenó de barro,', 'así que', 'el camión no pudo subir.']], [0],
          'Eso no es lo que provocó el problema. Pregunta: ¿por qué no pudo subir?', 'El barro es la causa; que el camión no subiera es la consecuencia.')]],
      'Sumar y oponer': [
        ['Paso a paso: las cuatro familias',
          mira('Los conectores se pueden guardar en **cuatro familias**, según el trabajo que hacen.', { paras: [['y, además, también'], ['pero, sin embargo, en cambio'], ['porque, pues, ya que'], ['por eso, así que, por lo tanto']] }, [
            ['Guarda estas cuatro familias. Cada una hace un trabajo distinto.', {}],
            ['La primera suma: agrega una idea que va en la misma dirección.', { luz: [0], nota: { 0: 'suman' } }],
            ['La segunda opone: lo que sigue choca o es distinto de lo anterior.', { luz: [1], nota: { 1: 'oponen' } }],
            ['La tercera da la causa: trae la razón y responde «¿por qué?».', { luz: [2], nota: { 2: 'dan la causa' } }],
            ['La cuarta saca la consecuencia: trae lo que resultó.', { luz: [3], nota: { 3: 'dan el resultado' } }],
            ['«En cambio» compara dos cosas distintas: va en la familia que opone.', { luz: [1] }],
          ], 'Cuatro trabajos: sumar, oponer, dar la causa y sacar la consecuencia.'),
          margen('Pon al margen el trabajo del conector de cada oración.',
            suelto(['No fui, pues estaba enfermo.', 'El mango estaba dulce y también jugoso.', 'Mi hermano madruga; en cambio, yo no.', 'Llovió, así que no regamos.']), ['suma', 'opone', 'da la causa', 'saca la consecuencia'], [2, 0, 1, 3],
            'Ese conector hace otro trabajo. Mira qué le pasa a la segunda idea frente a la primera.', '«Pues» da la causa, «también» suma, «en cambio» opone y «así que» saca la consecuencia.')],
        ['Paso a paso: llenar el hueco',
          mira('A veces falta el conector y hay que ponerlo. Se halla en **cuatro pasos**, sin adivinar.', { letras: ['·', '1', '2', '3'], paras: [['El equipo entrenó muy poco; ___, ganó el torneo.'], ['por eso'], ['además'], ['sin embargo']] }, [
            ['Paso 1: la raya ___ es el hueco. Lee las dos ideas sin él: entrenó poco; ganó.', { luz: [0] }],
            ['Paso 2: ¿qué se esperaba? Que perdiera. Pasó otra cosa: chocan.', { luz: [0] }],
            ['«Por eso» diría que ganó gracias a entrenar poco. No sirve.', { luz: [1], nota: { 1: 'no resulta' } }],
            ['«Además» solo suma, y aquí hay una sorpresa. No sirve.', { luz: [2], nota: { 2: 'no suma' } }],
            ['Paso 3: «sin embargo» marca la sorpresa. Sirve.', { luz: [3], nota: { 3: 'sirve' } }],
            ['Paso 4: lee la oración completa con él y comprueba que tenga lógica.', { luz: [0, 3] }],
            ['Otros dos: «por ejemplo» trae un caso y «primero» ordena pasos. Aquí no sirven.', {}],
          ], 'Di primero qué relación hay entre las dos ideas y solo después escoge el conector.'),
          margen('Pon al margen el conector que va en el hueco de cada oración. Sobra uno.',
            suelto(['Tenía sed; ___, tomé agua.', 'Tomé agua ___ tenía sed.', 'Abrí la llave, ___ no salió ni una gota.']), ['porque', 'pero', 'por eso', 'por ejemplo'], [2, 0, 1],
            'Lee la oración con ese conector adentro: la relación entre las ideas no tiene sentido.', 'Tomar agua resulta de la sed (por eso), la sed es la causa (porque) y la llave seca choca (pero).')],
        ['Paso a paso: causa, consecuencia o contraste',
          mira('Ahora al revés: la oración ya está completa y hay que decir **qué marca** su conector.', { paras: [['El vecino pintó su casa ya que tenía la pintura caída.'], ['Subió el pasaje del bus; por eso muchos caminan.'], ['En la costa hace calor; en cambio, en Pasto hace frío.']] }, [
            ['En cada oración, primero se busca el conector.', {}],
            ['«Ya que» trae la razón de pintar la casa: marca causa.', { luz: [0], nota: { 0: 'causa' } }],
            ['«Por eso» trae lo que resultó de la subida: consecuencia.', { luz: [1], nota: { 1: 'consecuencia' } }],
            ['«En cambio» pone lado a lado dos lugares distintos: contraste.', { luz: [2], nota: { 2: 'contraste' } }],
            ['Contraste es una diferencia o un choque. «Pero» también lo marca.', { luz: [2] }],
            ['Para saberlo, pregunta: ¿por qué?, ¿y entonces?, ¿en qué se diferencian?', {}],
          ], 'Causa: responde por qué. Consecuencia: lo que resultó. Contraste: dos ideas que chocan o se diferencian.'),
          margen('Pon al margen qué marca el conector de cada oración.',
            suelto(['Me puse un saco, pero seguí con frío.', 'Cerraron la escuela, así que no hubo clase.', 'La planta murió, pues nadie la regaba.']), ['causa', 'consecuencia', 'contraste'], [2, 1, 0],
            'Haz las preguntas: ¿esa parte dice por qué, qué resultó o algo que choca?', '«Pero» marca contraste, «así que» consecuencia y «pues» causa.')],
      ],
      'Ejemplo y orden': [
        ['Paso a paso: la línea del tiempo',
          mira('Unas palabras ponen los hechos en una **línea del tiempo**: qué fue antes, qué siguió y cómo está hoy.', { paras: [['Hace veinte años, el barrio tenía una sola calle pavimentada.'], ['Luego, los vecinos pidieron más obras.'], ['Hoy casi todas las calles tienen pavimento.']] }, [
            ['Pavimento es la capa dura que cubre una calle para que no haya barro.', {}],
            ['«Hace veinte años» o «al principio» marcan el comienzo.', { luz: [0], nota: { 0: 'al principio' } }],
            ['«Luego», «después» y «más tarde» marcan el paso siguiente.', { luz: [1], nota: { 1: 'luego' } }],
            ['«Finalmente» y «hoy» marcan el final de la historia.', { luz: [2], nota: { 2: 'al final y hoy' } }],
            ['Si un texto cuenta primero lo de hoy, estas palabras muestran el orden real.', {}],
          ], 'Las palabras de tiempo dicen qué pasó al principio, qué siguió y cómo terminó.'),
          margen('Pon al margen cuándo pasó cada cosa.',
            suelto(['Hoy el equipo juega en el estadio.', 'Al principio entrenaban en un potrero.', 'Después les prestaron una cancha.']), ['al principio', 'luego', 'al final y hoy'], [2, 0, 1],
            'Mira la primera palabra de esa oración: ¿marca el comienzo, la mitad o el final?', '«Al principio» abre, «después» sigue y «hoy» cierra la historia.')],
        ['Paso a paso: ordenar un texto',
          mira('Los conectores de **orden** arman el camino de un texto: presentar, dar razones, mostrar una crítica y cerrar.', { paras: [['En el barrio abrieron un club de ajedrez.'], ['En primer lugar, ayuda a concentrarse.'], ['En segundo lugar, junta a niños y adultos.'], ['Aunque algunos lo ven aburrido, el club sigue creciendo.'], ['En resumen, un tablero puede unir a un barrio.']] }, [
            ['Primero va la presentación: nombra de qué se va a hablar.', { luz: [0], nota: { 0: 'presenta' } }],
            ['«En primer lugar» abre una lista de razones.', { luz: [1], nota: { 1: 'razón 1' } }],
            ['«En segundo lugar» solo puede ir después de la primera.', { luz: [2], nota: { 2: 'razón 2' } }],
            ['Una crítica es lo que algunos ven mal. Aquí llega con «aunque».', { luz: [3], nota: { 3: 'crítica' } }],
            ['«En resumen» o «finalmente» recogen todo: van al final.', { luz: [4], nota: { 4: 'cierre' } }],
            ['Ojo: un cierre puede repasar toda la historia con «primero… finalmente».', {}],
          ], 'Presentación, «en primer lugar», «en segundo lugar», las críticas y el cierre: ese es un orden muy común.'),
          margen('Este texto está revuelto. Pon al margen el puesto de cada oración.',
            suelto(['En segundo lugar, es gratis.', 'En resumen, vale la pena ir.', 'El gimnasio del parque abre todo el día.', 'En primer lugar, queda cerca.']), ['va 1.º', 'va 2.º', 'va 3.º', 'va 4.º'], [2, 3, 0, 1],
            'Fíjate en las señales: la presentación no trae conector y el resumen cierra.', 'Presentación, primera razón, segunda razón y resumen.')],
      ],
      'Más difícil: «aunque» y lo que de verdad importa': [
        ['Paso a paso: «aunque» ayuda a descartar',
          mira('**Descartar** es sacar una opción porque es falsa. Se hace mostrando la oración que la **desmiente**.', { letras: ['·', '1', '2'], paras: [['Aunque a muchos les gusta la feria, a otros les molesta el ruido.', 'La mayoría de los vendedores dice que vende más.', 'Algunos vecinos también se quejan de la basura.'], ['Nadie se molesta con la feria.'], ['Los vecinos solo se quejan del ruido.']] }, [
            ['Abajo hay dos frases falsas. Vamos a probar que lo son.', { luz: [3, 4] }],
            ['«Nadie se molesta»: busca a alguien que sí se moleste.', { luz: [3] }],
            ['«Aunque» abre dos caras: a muchos les gusta y a otros les molesta.', { luz: [0, 3], nota: { 1: 'desmentida' } }],
            ['«Solo se quejan del ruido»: busca otra queja distinta.', { luz: [4] }],
            ['La basura es otra queja, y la palabra «también» lo muestra.', { luz: [2, 4], nota: { 2: 'desmentida' } }],
            ['«Nadie» y «solo» caen con un solo caso en contra.', {}],
          ], 'Una frase con «nadie», «todos» o «solo» se desmiente con una oración que muestre un caso distinto.'),
          margen('Pon al margen la frase falsa que cada oración desmiente.',
            suelto(['Aunque el cine es barato, queda lejos.', 'A las funciones también van adultos.']), ['«Solo van niños»', '«El cine queda cerca»'], [1, 0],
            'Esa oración no contradice esa frase. Mira de qué habla cada una: de la distancia o del público.', 'Que quede lejos desmiente que esté cerca; que vayan adultos, que solo vayan niños.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Aquí cada oración es un párrafo corto. Al **margen** se anota qué hace, y su conector ayuda mucho.', { paras: [['Cada noviembre, el pueblo celebra su feria del maíz.'], ['La feria nació porque un año la cosecha fue enorme.'], ['Además, hoy da trabajo a cocineras y artesanos.'], ['Sin embargo, la basura que deja es un problema.'], ['Por eso, la junta quiere poner canecas en cada puesto.']] }, [
            ['El primero presenta el asunto: la feria.', { luz: [0], nota: { 0: 'presenta' } }],
            ['El segundo, con «porque», explica cómo nació.', { luz: [1], nota: { 1: 'explica el origen' } }],
            ['El tercero, con «además», suma un beneficio: algo bueno.', { luz: [2], nota: { 2: 'suma un beneficio' } }],
            ['El cuarto, con «sin embargo», muestra el lado malo.', { luz: [3], nota: { 3: 'muestra un problema' } }],
            ['El quinto, con «por eso», trae lo que resulta: una propuesta.', { luz: [4], nota: { 4: 'propone' } }],
            ['La nota dice qué hace el párrafo; no lo copia.', {}],
          ], 'Mira el conector de cada párrafo: ayuda a saber si explica, suma, muestra un problema o saca un resultado.'),
          margen('Estos párrafos son de otro texto. Pon al margen qué hace cada uno.',
            suelto(['Por eso, la escuela planea abrir otra sala.', 'La escuela abrió una sala de música.', 'Sin embargo, faltan instrumentos.', 'Además, allí hay clases de baile.']), ['presenta', 'suma algo', 'muestra un problema', 'saca un resultado'], [3, 0, 2, 1],
            'Mira el conector con que empieza ese párrafo y di cuál es su trabajo.', '«Por eso» saca un resultado, «sin embargo» muestra un problema, «además» suma y el que no lleva conector presenta.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con los conectores',
        mira('Cambiar un conector **cambia lo que se entiende**. Mira los errores más comunes.', { paras: [['Estudió toda la noche, pero se durmió en clase.'], ['Estudió toda la noche, por eso se durmió en clase.']] }, [
          ['Las dos oraciones tienen las mismas ideas y distinto puente.', { luz: [0, 1] }],
          ['Con «pero», dormirse choca con el esfuerzo de estudiar.', { luz: [0], nota: { 0: 'choque' } }],
          ['Con «por eso», el sueño es resultado de pasar la noche estudiando.', { luz: [1], nota: { 1: 'resultado' } }],
          ['Error 1: leer todos los conectores como si dijeran «y».', {}],
          ['Error 2: cambiar la causa por la consecuencia. Pregunta «¿por qué?».', {}],
          ['Error 3: quedarse con lo que sigue a «aunque» y no leer lo demás.', {}],
        ], 'El conector decide la relación: léelo con cuidado y no lo cambies por otro.'),
        tacha('«Hacía mucho sol; ___, llevamos sombrero.» **Tacha** los dos conectores que no sirven.',
          suelto(['sin embargo', 'por eso', 'porque']), [0, 2],
          'Pon cada uno en el hueco: llevar sombrero, ¿choca con el sol, resulta de él o lo causa?', 'Llevar sombrero resulta del sol: solo sirve «por eso». Con «porque» el sombrero causaría el sol.')]],
    },
    practica: {
      'Desde cero: dos ideas y un puente': ['lc-ritmo'],
      'Paso a paso: las cuatro familias': ['lc-lupa'],
      'Paso a paso: llenar el hueco': ['lc-puente'],
      'Paso a paso: cuál es la causa': ['lc-evidencia'],
      'Paso a paso: la línea del tiempo': ['lc-vineta'],
      'Paso a paso: ordenar un texto': ['lc-ordena'],
      'Paso a paso: «aunque» ayuda a descartar': ['lc-detective'],
    },
    cierre: 'Cada conector tiene un trabajo: sumar, oponer, explicar, concluir, dar un ejemplo u ordenar. Con él se siguen las ideas.',
  });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  xpDetalla('icf-lc-bases-4', {
    antes: [
      ['Desde cero: texto largo y preguntas',
        mira('Un texto largo tiene **varios párrafos**, y después vienen **preguntas** sobre él. Veamos cómo van juntos.', { paras: [['La abeja angelita es pequeña y no tiene aguijón.'], ['Suele hacer su nido en huecos de troncos y paredes.'], ['Según el párrafo 2, ¿dónde suele hacer su nido?']] }, [
          ['Los párrafos se cuentan de arriba abajo: primero el 1, luego el 2.', { luz: [0, 1], nota: { 0: 'párrafo 1', 1: 'párrafo 2' } }],
          ['Debajo hay una pregunta: pide algo que está en el texto.', { luz: [2], nota: { 2: 'pregunta' } }],
          ['«Según» quiere decir: de acuerdo con lo que dice esa parte.', { luz: [2] }],
          ['La pregunta pide el párrafo 2: se va derecho a él.', { luz: [1] }],
          ['La respuesta: en huecos de troncos y paredes.', { luz: [1] }],
          ['No hubo que releer todo. Eso vamos a aprender a hacer.', {}],
        ], 'Una pregunta de lectura pide algo del texto; muchas veces dice en qué párrafo buscar.'),
        toca('Pregunta: ¿qué comen los titís? Toca el párrafo que lo **responde**.', suelto(['Los titís son monos muy pequeños.', 'Se alimentan de frutas, insectos y savia de árboles.', 'Viven en grupos y se cuidan entre ellos.']), [1],
          'Ese párrafo habla de otra cosa. Busca el que nombra alimentos.', 'Comer es alimentarse: la respuesta está en el párrafo 2.')],
    ],
    luego: {
      'Desde cero: un párrafo a la vez': [['Paso a paso: armar el mapa',
        mira('El **mapa** de un texto es una etiqueta corta al lado de cada párrafo. Armemos uno completo.', { paras: [['Abrir la llave toma un segundo, pero el agua hace un largo viaje.'], ['Primero, el agua se toma de un río o de una represa.'], ['Luego, en una planta, le quitan la tierra y los microbios.'], ['Más tarde viaja por tubos hasta las casas.'], ['La próxima vez que llenes un vaso, piensa en ese camino.']] }, [
          ['El 1 presenta el tema: el viaje del agua.', { luz: [0], nota: { 0: 'presenta' } }],
          ['El 2 cuenta de dónde se toma. Una represa guarda mucha agua de un río.', { luz: [1], nota: { 1: 'la toma' } }],
          ['El 3 explica la limpieza. Los microbios son seres diminutos.', { luz: [2], nota: { 2: 'la limpieza' } }],
          ['El 4 cuenta cómo llega a las casas.', { luz: [3], nota: { 3: 'el reparto' } }],
          ['El 5 cierra: invita a pensar en el camino.', { luz: [4], nota: { 4: 'el cierre' } }],
          ['Cinco etiquetas cortas: ese es el mapa del texto.', { luz: [0, 1, 2, 3, 4] }],
        ], 'Una etiqueta dice en pocas palabras qué hace el párrafo: presenta, cuenta, explica o cierra.'),
        margen('Pon al margen qué hace cada párrafo de este texto revuelto.',
          suelto(['Visita una chocolatería de tu pueblo y pruébalo con calma.', 'Detrás de cada barra de chocolate hay un largo camino.', 'Las semillas de cacao se secan al sol y se tuestan.']), ['presenta el tema', 'explica unos pasos', 'cierra invitando'], [2, 0, 1],
          'Esa etiqueta no va ahí. ¿El párrafo anuncia el asunto, cuenta cómo se hace o invita a algo?', 'La barra y su camino presentan; secar y tostar son pasos; la visita es la invitación del final.')]],
      'Primero la pregunta': [['Paso a paso: las tres partes de la orden',
        mira('La **orden** es lo que pide la pregunta. Muchas veces trae tres partes: **dónde**, **de qué** y **cuál**.', { paras: [['De acuerdo con', 'la lectura,', 'en', 'el párrafo 4', 'se nombran', 'los animales de la finca.', 'Están todos,', 'EXCEPTO:']] }, [
          ['Dónde: «el párrafo 4». Decir «la lectura» no ayuda: es todo.', { luz: [3], sello: { 3: 'dónde' } }],
          ['De qué: «los animales de la finca». Es lo que hay que buscar.', { luz: [5], sello: { 5: 'de qué' } }],
          ['«EXCEPTO» quiere decir «menos»: se pide el que no está.', { luz: [7], sello: { 7: 'cuál' } }],
          ['«Están todos» anuncia una lista, pero lo que se pide lo dice EXCEPTO.', { luz: [6, 7] }],
          ['En palabras sencillas: en el párrafo 4, ¿qué animal no se nombra?', { luz: [3, 5, 7] }],
          ['Las palabras en mayúsculas cambian la pregunta: no las saltes.', { luz: [7] }],
        ], 'Antes de las opciones, halla dónde buscar, de qué se habla y cuál opción se pide.'),
        toca('Subraya las **tres** partes: dónde buscar, de qué y cuál se pide.', [['De', 'todo el escrito,', 'mira solo', 'el párrafo 5:', 'entre', 'los gastos del paseo,', '¿cuál NO', 'se nombra?']], [3, 5, 6],
          'Una marca no dice un lugar preciso, un tema ni qué opción se pide. Revisa las tres.', 'Dónde: el párrafo 5. De qué: los gastos del paseo. Cuál: el que NO se nombra.')]],
      'Resumir cada parte': [
        ['Paso a paso: la talla de un resumen',
          mira('Resumir un párrafo es decir en una frase **de qué trata entero**. Hay resúmenes cortos, justos y exagerados.', { letras: ['·', '1', '2', '3'], paras: [['Mover el banano exige cuidado.', 'Se corta verde para que aguante.', 'Luego viaja en cajas y en cuartos fríos.'], ['Hay cuartos fríos para el banano.'], ['El banano se cuida mucho durante el viaje.'], ['Ningún banano se daña en el camino.']] }, [
            ['Primero el párrafo entero: habla del cuidado al transportar el banano.', { luz: [0, 1, 2] }],
            ['La primera oración suele anunciarlo: «exige cuidado».', { luz: [0] }],
            ['El 1 habla solo de los cuartos fríos, una parte: detalle.', { luz: [3], nota: { 1: 'detalle' } }],
            ['El 3 dice «ningún banano»: el párrafo no promete eso. Exagera.', { luz: [5], nota: { 3: 'dice de más' } }],
            ['El 2 sirve para las tres oraciones sin agregar nada: justo.', { luz: [4], nota: { 2: 'justa' } }],
          ], 'El resumen justo sirve para la primera y la última oración y no promete nada que no esté.'),
          margen('«El pescador remienda su red, sale de madrugada y vende en el muelle.» Pon al margen la talla de cada resumen.',
            suelto(['El pescador es quien más trabaja en el país.', 'El pescador remienda su red.', 'El pescador prepara, pesca y vende.']), ['justa', 'dice de más', 'se queda en un detalle'], [1, 2, 0],
            'Compara ese resumen con las tres acciones: ¿cubre una, las tres o promete más?', '«El que más trabaja» exagera, la red es una sola acción y preparar, pescar y vender cubre todo.')],
        ['Paso a paso: resumir el texto entero',
          mira('Para resumir **todo** un texto se junta **una idea por cada parte** del mapa. Lo demás se tacha.', { paras: [['La sal hace un camino hasta la cocina.'], ['En La Guajira, el agua del mar entra a grandes charcas.'], ['Un trabajador usa botas negras.'], ['El sol evapora el agua y queda la sal.'], ['Los camiones tienen llantas grandes.'], ['Después la sal se empaca y se vende.']] }, [
            ['El mapa tiene partes: presenta, entra el agua, se seca y se vende.', { luz: [0, 1, 3, 5] }],
            ['Las botas negras no son un paso del viaje: se tachan.', { tacha: [2] }],
            ['Evaporar es que el agua se vuelve vapor y se va al aire.', { luz: [3] }],
            ['Por eso queda la sal: ese paso no puede faltar.', { luz: [3] }],
            ['Las llantas tampoco cambian la historia: se tachan.', { tacha: [4] }],
            ['Quedan cuatro líneas: el viaje completo y corto.', { luz: [0, 1, 3, 5] }],
          ], 'Un resumen del texto guarda una idea por cada parte, en orden; los detalles se tachan.'),
          tacha('**Tacha** las dos oraciones que sobran en este resumen.',
            suelto(['La lana va de la oveja a la ruana.', 'Primero se corta la lana de la oveja.', 'La tienda queda frente a la iglesia.', 'Luego se lava y se hila.', 'El perro del pastor se llama Rayo.', 'Con el hilo se teje la ruana.']), [2, 4],
            'Una de esas es un paso del camino de la lana. Busca las que no cambian nada si se quitan.', 'La tienda y el perro son detalles; las otras cuatro cuentan el camino de la lana.')],
      ],
      'El mapa lleva a la respuesta': [
        ['Paso a paso: la palabra clave',
          mira('La **palabra clave** es la más importante de la pregunta. Con ella se busca el comienzo que promete la respuesta.', { paras: [['El tren llegó al pueblo hace cien años…'], ['Para arreglar los vagones viejos, los vecinos…'], ['Hoy el mayor problema del museo del tren es…'], ['Los sábados, unos jóvenes guían a quienes…']] }, [
            ['Solo vemos cómo empieza cada párrafo. Eso orienta.', { luz: [0, 1, 2, 3] }],
            ['Pregunta: «¿Qué dificultad tiene el museo?». Clave: dificultad.', {}],
            ['Ningún comienzo dice «dificultad», pero «problema» significa casi lo mismo.', { luz: [2] }],
            ['La respuesta se busca en el párrafo 3.', { luz: [2], nota: { 2: 'dificultad' } }],
            ['Otra: «¿Quiénes muestran el museo?». Clave: muestran, o sea, guían.', {}],
            ['Los jóvenes que guían aparecen en el comienzo del párrafo 4.', { luz: [3], nota: { 3: 'quiénes guían' } }],
          ], 'Halla la palabra clave y busca el comienzo que dice lo mismo, aunque use otra palabra.'),
          margen('Solo ves cómo empieza cada párrafo. Pon al margen la pregunta que se busca en cada uno.',
            suelto(['La fiesta del pueblo nació cuando…', 'El dinero para la fiesta sale de…', 'Este año habrá una novedad:…']), ['¿Quién la paga?', '¿Qué cambia ahora?', '¿Cómo empezó?'], [2, 0, 1],
            'Esa pregunta busca otra cosa. Compara su palabra clave con el comienzo.', 'Nacer es empezar, el dinero responde quién paga y la novedad es lo que cambia.')],
        ['Paso a paso: ordenar un proceso',
          mira('Un **proceso** es una serie de pasos, en orden, para lograr algo. Los conectores de tiempo lo ordenan.', { paras: [['Para hacer queso, primero se calienta un poco la leche.'], ['Luego se le echa cuajo, que la espesa.'], ['Después se saca el suero, el líquido que sobra.'], ['Finalmente, la parte espesa se pone en un molde.']] }, [
            ['«Primero» abre el proceso: se calienta la leche.', { luz: [0], nota: { 0: 'paso 1' } }],
            ['«Luego»: se le echa cuajo y la leche se vuelve espesa.', { luz: [1], nota: { 1: 'paso 2' } }],
            ['«Después»: se saca el líquido que quedó, llamado suero.', { luz: [2], nota: { 2: 'paso 3' } }],
            ['«Finalmente» cierra: la parte espesa va al molde.', { luz: [3], nota: { 3: 'paso 4' } }],
            ['«Luego» y «después» significan lo mismo: entre ellos manda la lógica.', { luz: [1, 2] }],
            ['La lógica ayuda: no se puede llenar el molde antes de que la leche espese.', { luz: [1, 3] }],
          ], 'Ordena un proceso con «primero», «luego», «después» y «finalmente», y comprueba que tenga lógica.'),
          margen('La receta está revuelta. Pon al margen el número de cada paso.',
            suelto(['Finalmente, se sirve con limón.', 'Primero, se lava el pescado.', 'Ya salado, se fríe en aceite.', 'Luego, se le pone sal y ajo.']), ['paso 1', 'paso 2', 'paso 3', 'paso 4'], [3, 0, 2, 1],
            'Mira la palabra de tiempo con que empieza ese paso y piensa qué se hace antes de qué.', 'Primero se lava, luego se le pone sal y ajo, ya salado se fríe y finalmente se sirve.')],
      ],
      'Más difícil: las preguntas EXCEPTO': [['Paso a paso: sellar cada opción',
        mira('**Sellar** una opción es ponerle al lado el número del párrafo que la dice. La que queda sin párrafo es la respuesta.', { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: [['El taller del barrio presta herramientas.'], ['Los sábados enseña a arreglar frenos.'], ['Desde este año también repara patines.'], ['Prestar herramientas'], ['Vender bicicletas nuevas'], ['Enseñar sobre frenos']] }, [
          ['La pregunta: el taller hace todo esto, EXCEPTO. Se sella cada opción.', { luz: [3, 4, 5] }],
          ['«Prestar herramientas» está en el párrafo 1.', { luz: [0, 3], sello: { 3: '1' } }],
          ['«Vender bicicletas nuevas»: búscalo en el 1, en el 2 y en el 3.', { luz: [0, 1, 2, 4] }],
          ['No aparece en ninguno. Que un taller pudiera venderlas no basta.', { luz: [4], sello: { 4: 'ninguno' } }],
          ['«Enseñar sobre frenos» está en el 2.', { luz: [1, 5], sello: { 5: '2' } }],
          ['La que quedó sin párrafo es la respuesta de la pregunta EXCEPTO.', { luz: [4] }],
        ], 'En un EXCEPTO, sella cada opción con su párrafo: la que no tiene dónde ir es la respuesta.'),
        margen('Texto: «(1) La feria vende frutas. (2) Tiene música en vivo. (3) Cierra a las dos.» Pon al margen dónde está cada opción.',
          suelto(['Se oye música en vivo', 'Hay juegos mecánicos', 'Se venden frutas', 'Termina temprano en la tarde']), ['párrafo 1', 'párrafo 2', 'párrafo 3', 'ninguno'], [1, 3, 0, 2],
          'Vuelve al texto y busca esa opción en los tres números.', 'La música está en el 2, las frutas en el 1 y el cierre en el 3; los juegos no aparecen.')]],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes en textos largos',
        mira('En un texto largo se falla mucho por **afán**. Mira cuatro errores y cómo evitarlos.', { paras: [['El festival de cometas empezó con cinco familias en un potrero.'], ['Hoy llegan visitantes de todo el departamento.']] }, [
          ['Error 1: leer las opciones sin saber qué pide la orden.', {}],
          ['Error 2: contestar con lo que uno cree, sin volver al párrafo.', { luz: [0] }],
          ['Error 3: si piden el 1, responder con un dato del 2.', { luz: [1], nota: { 1: 'otro párrafo' } }],
          ['Error 4: saltarse un NO o un EXCEPTO y marcar algo que sí está.', {}],
          ['Remedio: halla dónde, de qué y cuál, y vuelve a ese párrafo.', { luz: [0], nota: { 0: 'volver aquí' } }],
        ], 'Lee la orden completa, vuelve al párrafo que pide y no respondas de memoria.'),
        tacha('**Tacha** los **dos** malos hábitos al leer un texto largo.',
          suelto(['Poner una etiqueta a cada párrafo.', 'Responder de memoria sin volver al texto.', 'Fijarse en qué párrafo pide la orden.', 'Pasar por alto la palabra EXCEPTO.']), [1, 3],
          'Una de las que tachaste sí ayuda a responder bien. Busca las que hacen fallar.', 'Responder de memoria y saltarse EXCEPTO llevan al error; las otras dos ayudan.')]],
    },
    practica: {
      'Desde cero: texto largo y preguntas': ['lc-ritmo'],
      'Paso a paso: armar el mapa': ['lc-esquema'],
      'Paso a paso: la talla de un resumen': ['lc-titular'],
      'Paso a paso: resumir el texto entero': ['lc-tijera'],
      'Paso a paso: la palabra clave': ['lc-evidencia'],
      'Paso a paso: ordenar un proceso': ['lc-ordena'],
      'Paso a paso: sellar cada opción': ['lc-detective'],
    },
    cierre: 'Halla dónde, de qué y cuál; arma el mapa párrafo a párrafo, resume, sigue los pasos y sella cada opción en su lugar.',
  });
}
;
//#archivo js/explora-det-icf-lc-estructura.js
// Lecciones muy detalladas del mundo «icf-lc-estructura» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Va
// encima de «icf-lc-bases» y «icf-lc-literal»: aquí cada parte del texto se mira por el trabajo que hace, por cómo se une con
// las demás y por quién la dice, con un ejemplo resuelto despacio antes de cada ejercicio.
{
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------ 1 · función de cada párrafo
  xpDetalla('icf-lc-estructura-1', {
    antes: [
      ['Desde cero: tema y función',
        mira('Dos preguntas distintas: **de qué habla** una parte y **para qué está** ahí. La segunda es su función.',
          { paras: suelto(['Una llave sirve para abrir.', 'Anoche cayó un árbol sobre la vía.', 'La causa fue un viento muy fuerte.']) }, [
            ['Función es el trabajo que hace algo: para qué está.', {}],
            ['Una llave abre puertas: esa es su función.', { luz: [0] }],
            ['En un texto, cada parte también cumple un trabajo.', {}],
            ['«Cayó un árbol» cuenta un hecho.', { luz: [1], nota: { 1: 'cuenta' } }],
            ['La oración siguiente dice por qué pasó: da la causa.', { luz: [2], nota: { 2: 'da la causa' } }],
            ['Las dos tratan del mismo tema, pero hacen trabajos distintos.', { luz: [1, 2] }],
          ], 'Tema: de qué habla. Función: qué trabajo hace esa parte dentro del texto.'),
        margen('Pon al margen la función de cada oración.',
          suelto(['El parque estuvo cerrado todo el sábado.', 'La razón fue una tubería rota.', 'Ojalá no vuelva a ocurrir.']), ['expresa un deseo', 'cuenta un hecho', 'da la causa'], [1, 2, 0],
          'Una función no corresponde. ¿Narra algo, explica por qué o pide que algo pase o no pase?', 'El cierre es un hecho, la tubería rota es la causa y «ojalá» expresa un deseo.')],
    ],
    luego: {
      'El oficio de un párrafo': [
        ['Desde cero: los oficios más usados',
          mira('Hay oficios que aparecen **muy seguido**. Míralos uno por uno, cada uno con un ejemplo suelto.',
            { paras: suelto(['Propongo sembrar una huerta detrás del colegio.', 'Hay otra razón que no se ve: la pared está húmeda por dentro.', 'Antes se lavaba en el río; hoy casi todas las casas tienen lavadero.', 'Hay quien pide multas, pero sin vigilancia nadie las cobra.', 'El tapabocas sirve para frenar las gotas que salen al toser.', 'La razón más visible de la gotera es la teja rota.']) }, [
              ['Proponer es decir qué se debería hacer.', { luz: [0], nota: { 0: 'propone' } }],
              ['Una causa puede estar escondida: actúa sin que nadie la note.', { luz: [1], nota: { 1: 'causa escondida' } }],
              ['Contrastar es poner juntas dos situaciones para ver la diferencia.', { luz: [2], nota: { 2: 'contrasta' } }],
              ['Responder a otra solución es nombrarla y decir por qué no basta.', { luz: [3], nota: { 3: 'responde' } }],
              ['Explicar para qué sirve algo es decir su utilidad.', { luz: [4], nota: { 4: 'explica para qué' } }],
              ['Otras causas, en cambio, se ven a simple vista.', { luz: [5], nota: { 5: 'causa visible' } }],
              ['Un texto escoge los oficios que necesita y los pone en el orden que quiera.', {}],
            ], 'Proponer, dar causas, contrastar, responder a otro o explicar para qué: oficios muy usados.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Mi plan es abrir la biblioteca hasta las nueve.', 'En mi niñez llegaban cartas; hoy llegan mensajes.', 'El casco protege la cabeza en una caída.', 'Dicen que basta prohibir, pero prohibir no enseña.']),
            ['contrasta', 'explica para qué sirve', 'responde a otra idea', 'propone'], [3, 0, 1, 2],
            'Una oración hace otro trabajo. ¿Compara tiempos, dice una utilidad, contesta o plantea qué hacer?', 'El plan propone, cartas y mensajes contrastan, el casco tiene utilidad y la última responde.')],
        ['Paso a paso: un texto, párrafo por párrafo',
          mira('Ahora un texto entero sobre las cartas. En cada párrafo pregunta: **¿qué hace** frente al anterior?',
            { paras: suelto(['¿Por qué ya casi nadie escribe cartas?', 'Una carta es un mensaje en papel que viaja hasta alguien.', 'Mi tío guarda en una caja las cartas de su novia.', 'El celular entrega mensajes en segundos, y eso pesó mucho.', 'Con todo, una carta escrita a mano sigue siendo un regalo.']) }, [
              ['El primero abre con una pregunta: pone el asunto sobre la mesa.', { luz: [0], nota: { 0: 'pregunta' } }],
              ['El segundo define qué es una carta.', { luz: [1], nota: { 1: 'define' } }],
              ['El tercero muestra un caso: el tío y su caja. Da un ejemplo.', { luz: [2], nota: { 2: 'da un ejemplo' } }],
              ['El cuarto da una razón del cambio por el que preguntó el primero.', { luz: [3], nota: { 3: 'da una razón' } }],
              ['«Con todo» quiere decir «a pesar de lo anterior».', { luz: [4] }],
              ['El quinto recoge el asunto y cierra con una idea.', { luz: [4], nota: { 4: 'concluye' } }],
              ['Las primeras palabras suelen delatar el oficio.', { luz: [0, 4] }],
            ], 'Un párrafo puede preguntar, definir, dar un ejemplo, dar una razón o concluir: míralo frente al anterior.'),
          margen('Pon al margen qué hace cada párrafo sobre los murciélagos.',
            suelto(['Conviene no espantar a los murciélagos.', 'Muchos de ellos comen insectos, como zancudos.', 'Así, una noche con murciélagos puede dejar menos picaduras.']), ['da una razón', 'muestra un resultado', 'aconseja'], [2, 0, 1],
            'Mira las primeras palabras: «conviene», «así»… ¿Cuál recomienda y cuál explica por qué?', 'Primero aconseja, después da la razón y «así» muestra lo que resulta.')],
      ],
      'Las primeras palabras': [
        ['Paso a paso: ordenar con las palabras que enlazan',
          mira('Cuatro comienzos **desordenados**. Algunas palabras apuntan a algo ya dicho y por eso no pueden ir primero.',
            { letras: ['a', 'b', 'c', 'd'], paras: suelto(['Luego, la botella se lleva a un punto de recolección.', 'En muchas casas, el aceite usado se bota por el lavaplatos.', 'Para evitarlo, basta guardarlo en una botella.', 'Ese hábito termina tapando las tuberías.']) }, [
              ['«Ese hábito» apunta a algo ya contado: la d no puede abrir.', { luz: [3] }],
              ['La b no apunta a nada anterior: puede ir primero.', { luz: [1], sello: { 1: '1.º' } }],
              ['Después va la d: el hábito es botar el aceite.', { luz: [1, 3], sello: { 3: '2.º' } }],
              ['«Para evitarlo» pide un problema ya contado: tapar tuberías. La c es tercera.', { luz: [2, 3], sello: { 2: '3.º' } }],
              ['«Luego, la botella» necesita que antes se hable de una botella: va de último.', { luz: [0, 2], sello: { 0: '4.º' } }],
              ['También ordenan palabras como «primero», «segundo» y «al final».', {}],
            ], 'Lo que dice «ese», «para evitarlo» o «luego» va después de aquello a lo que apunta.'),
          toca('¿Cuál de estos comienzos **puede abrir** un texto? Los otros apuntan a algo anterior.', suelto(['Por esa razón, cerraron la vía.', 'En el pueblo de mi madre hay un puente colgante.', 'Sin embargo, nadie lo repara.']), [1],
            'Esa oración necesita algo antes: mira sus primeras palabras.', '«Por esa razón» y «sin embargo» piden algo anterior; el puente se puede presentar de una.')],
        ['Paso a paso: evocar, definir, comparar y recomendar',
          mira('También cada **oración** tiene su oficio. Cuatro muy usados: evocar, definir, comparar y recomendar.',
            { paras: suelto(['Todavía recuerdo las calles llenas de timbres de bicicleta.', 'Un timbre es una campanita que avisa que alguien llega.', 'Un timbre oxidado suena igual que una rana ronca.', 'Antes de salir, hay que probar que suene.']) }, [
              ['Evocar es traer un recuerdo: «todavía recuerdo».', { luz: [0], nota: { 0: 'evoca' } }],
              ['Definir es decir qué es algo: «es un…», «es una…».', { luz: [1], nota: { 1: 'define' } }],
              ['Comparar pone una cosa al lado de otra: «igual que», «como».', { luz: [2], nota: { 2: 'compara' } }],
              ['Recomendar dice qué conviene hacer: «hay que», «es mejor».', { luz: [3], nota: { 3: 'recomienda' } }],
              ['Para evocar sirven mucho los verbos en pasado, como «sonaba» o «jugábamos».', { luz: [0] }],
              ['La pista suele estar en una o dos palabras de la oración.', {}],
            ], 'Evocar: recordar. Definir: decir qué es. Comparar: poner al lado. Recomendar: qué conviene.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Un bastón es un palo que ayuda a caminar.', 'Es mejor llevar capa si el cielo se oscurece.', 'Cuando yo era niña, la lluvia olía a tierra recién regada.', 'Esa nube pesa en el cielo como una cobija mojada.']),
            ['evoca', 'define', 'compara', 'recomienda'], [1, 3, 0, 2],
            'Busca «es un», «es mejor», un recuerdo y la palabra «como».', 'El bastón se define, la capa se recomienda, la niñez se evoca y la nube se compara.')],
      ],
      'Sostener o adornar': [
        ['Paso a paso: pruebas, explicaciones y adornos',
          mira('Una idea se **sostiene** con pruebas y explicaciones. Lo que solo pinta la escena **adorna**.',
            { letras: ['·', 'a', 'b', 'c', 'd'], paras: suelto(['Leer en voz alta ayuda a los niños pequeños a aprender palabras.', 'En un salón donde leían a diario, usaban más palabras nuevas.', 'Al oír cuentos escuchan palabras que en casa casi no se dicen.', 'El libro preferido tenía la tapa roja.', 'La maestra leía sentada en un cojín.']) }, [
              ['Arriba, la idea; debajo, cuatro oraciones que la acompañan.', { luz: [0] }],
              ['La a es una prueba: un caso que muestra que la idea se cumple.', { luz: [1], nota: { 1: 'sostiene' } }],
              ['La b explica por qué leer ayuda: también sostiene.', { luz: [2], nota: { 2: 'sostiene' } }],
              ['La c: si el libro fuera azul, la idea seguiría igual. Adorna.', { luz: [3], nota: { 3: 'adorna' } }],
              ['La d cuenta dónde se sentaba: ambienta, pero no prueba nada.', { luz: [4], nota: { 4: 'adorna' } }],
              ['Ambientar es pintar la escena: colores, objetos o lugares.', { luz: [3, 4] }],
              ['Otra palabra útil: una larva es la cría de un insecto antes de ser adulta.', {}],
            ], 'Sostiene la prueba o la explicación; adorna el color, el objeto o el dato que solo ambienta.'),
          tacha('Idea: «La olla a presión ahorra gas». **Tacha** las dos oraciones que solo adornan.',
            suelto(['Esa olla cocina los fríjoles en menos tiempo.', 'La olla es de mi tía Nelly.', 'Con menos tiempo en el fogón se gasta menos gas.', 'La estufa es de color blanco.']), [1, 3],
            'Una de las que tachaste sí ayuda a probar el ahorro. Quítala y mira si la idea queda igual.', 'Cocinar rápido y gastar menos gas sostienen; la dueña y el color adornan.')],
        ['Paso a paso: la idea y su prueba',
          mira('Un párrafo suele traer una **idea** y una **prueba**. La prueba apoya, pero sola no es la idea.',
            { letras: ['·', 'a', 'b', 'c'], paras: [['El ruido que no para dificulta el estudio.', 'En un salón junto a una obra terminaron menos ejercicios que en uno callado.'], ['Un salón quedaba al lado de una obra.'], ['Con ruido es imposible aprender cualquier cosa.'], ['El ruido continuo le quita fuerza al estudio.']] }, [
              ['La primera oración afirma algo; la segunda cuenta un caso que lo demuestra.', { luz: [0, 1] }],
              ['Pregunta: ¿para qué se cuenta lo de la obra? Para probar la idea.', { luz: [1] }],
              ['La a es cierta, pero solo cuenta la escena de la prueba: detalle.', { luz: [2], nota: { 1: 'detalle' } }],
              ['La b dice «imposible» y «cualquier cosa»: promete mucho más.', { luz: [3], nota: { 2: 'dice de más' } }],
              ['La c recoge la idea que la prueba apoya, sin pasarse: es justa.', { luz: [0, 4], nota: { 3: 'justa' } }],
              ['Compara siempre cada resumen con las dos oraciones.', { luz: [0, 1] }],
            ], 'La prueba sola es un detalle; la idea justa es la que esa prueba demuestra, sin agrandarla.'),
          margen('«Las plantas necesitan luz. Una mata guardada en un clóset se puso amarilla». Pon la talla.',
            suelto(['Cualquier planta muere en un solo día sin luz.', 'La falta de luz hace daño a las plantas.', 'Una mata estuvo metida en un clóset.']), ['justa', 'se queda en un detalle', 'dice de más'], [2, 0, 1],
            'Compara cada resumen con las dos oraciones: ¿se pasa, cubre lo dicho o cuenta solo la escena?', 'El primero exagera, el segundo cubre idea y prueba y el tercero solo cuenta la escena.')],
      ],
      'Más difícil: función no es tema': [
        ['Paso a paso: la idea de otro y su respuesta',
          mira('Muchos textos presentan lo que **otros piensan** y luego le **contestan**. Hay que distinguir los movimientos.',
            { paras: suelto(['Hay quien pide cerrar de noche la cancha del barrio.', 'No obstante, cerrarla solo mudaría los partidos a la calle.', 'Mejor sería apagar los reflectores a las diez.']) }, [
              ['«Hay quien pide» presenta una idea ajena: no es la del autor.', { luz: [0], nota: { 0: 'idea de otros' } }],
              ['«No obstante» quiere decir «pero»: abre la respuesta.', { luz: [1] }],
              ['La respuesta muestra por qué esa idea no sirve.', { luz: [1], nota: { 1: 'respuesta' } }],
              ['La tercera propone qué hacer en su lugar: es la salida.', { luz: [2], nota: { 2: 'salida' } }],
              ['La respuesta contradice; la salida propone. No son lo mismo.', { luz: [1, 2] }],
              ['Si piden la respuesta, busca la oración que choca con la idea ajena.', { luz: [0, 1] }],
            ], 'Idea ajena, respuesta y salida: la respuesta contradice y suele abrirse con «pero» o «no obstante».'),
          toca('Subraya la oración que **responde** a quienes quieren talar el samán, un árbol enorme.',
            suelto(['Unos vecinos quieren talar el samán de la plaza.', 'Dicen que sus ramas tocan los cables.', 'Olvidan que ese árbol da la única sombra del mercado.', 'Bastaría podar esas ramas.']), [2],
            'Esa oración presenta el pedido, su motivo o la salida. Busca la que les contradice.', '«Olvidan que» contesta el pedido: el árbol hace falta. La poda es la salida.')],
        ['Paso a paso: escrito, deducido o inventado',
          mira('Ya conoces los **tres escalones**. Ahora con una palabra que ayuda a deducir: **«solo»**.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: suelto(['Solo los socios reciben libros prestados.', 'Ayer a Yenny le prestaron una novela.', 'Para recibir un préstamo hay que ser socio.', 'Yenny es socia.', 'A Yenny le encantó la novela.']) }, [
              ['«Solo los socios» cierra la puerta a los demás.', { luz: [0] }],
              ['La a repite la oración 1 con otras palabras: lo dice.', { luz: [0, 2], sello: { 2: 'lo dice' } }],
              ['La b junta las dos: si le prestaron un libro, tiene que ser socia.', { luz: [0, 1, 3], sello: { 3: 'se deduce' } }],
              ['La c habla de gustos: ninguna oración cuenta qué sintió.', { luz: [4], sello: { 4: 'inventada' } }],
              ['Pregunta: si lo escrito es cierto, ¿esto tiene que serlo?', {}],
            ], 'Lo dice: está escrito. Se deduce: lo escrito obliga a aceptarlo. Lo demás se inventa.'),
          margen('«Todos los buses de la ruta 3 son verdes. El de las seis es de la ruta 3». Pon el escalón.',
            suelto(['El bus de las seis lleva mucha gente.', 'El bus de las seis es verde.', 'Los buses de la ruta 3 son verdes.']), ['lo dice', 'se deduce', 'inventada'], [2, 1, 0],
            'Una frase está en otro escalón. ¿Se puede señalar, sale de juntar las dos o nada la apoya?', 'Lo de la gente no aparece, el color del de las seis se deduce y el de la ruta está escrito.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con las funciones',
        mira('Tres **errores**: decir el tema en vez de la función, fiarse de una palabra o guiarse solo por el puesto.',
          { paras: suelto(['Como llovió, el partido se aplazó.', 'El campo quedó como una laguna.', 'La entrada cuesta dos mil pesos.']) }, [
            ['Error 1: contestar de qué habla («el partido») en lugar de qué hace.', { luz: [0] }],
            ['Error 2: fiarse de una palabra. Aquí «como» da la causa.', { luz: [0], nota: { 0: 'causa' } }],
            ['Aquí la misma palabra compara el campo con una laguna.', { luz: [1], nota: { 1: 'compara' } }],
            ['Error 3: creer que la última siempre concluye. Esta solo da un dato.', { luz: [2], nota: { 2: 'dato' } }],
            ['Mira qué hace cada oración frente a las otras.', { luz: [0, 1, 2] }],
          ], 'No confundas función con tema, ni te guíes por una sola palabra o por el puesto de la oración.'),
        toca('Subraya la oración en la que «como» **compara**. Un turpial es un pájaro cantor.',
          suelto(['Como no había bus, fuimos a pie.', 'La abuela canta como un turpial.', 'Como es festivo, no hay clase.']), [1],
          'En esa, «como» se puede cambiar por «porque». Busca la que pone dos cosas lado a lado.', 'La abuela y el turpial se ponen lado a lado; en las otras «como» da la causa.')]],
    },
    practica: {
      'Desde cero: tema y función': ['lc-ritmo'],
      'Paso a paso: un texto, párrafo por párrafo': ['lc-esquema'],
      'Paso a paso: ordenar con las palabras que enlazan': ['lc-ordena'],
      'Paso a paso: pruebas, explicaciones y adornos': ['lc-tijera'],
      'Paso a paso: la idea y su prueba': ['lc-evidencia'],
      'Más difícil: función no es tema': ['lc-detective'],
      'Paso a paso: la idea de otro y su respuesta': ['lc-voces'],
    },
    cierre: 'Pregunta qué hace cada parte: si presenta, explica, prueba, adorna, responde o propone, y mira sus primeras palabras.',
  });

  // ------------------------------------------------------------------------------------------ 2 · conectores y relaciones
  xpDetalla('icf-lc-estructura-2', {
    antes: [
      ['Desde cero: dos ideas y su relación',
        mira('Una **relación** es la forma en que se juntan dos ideas. La palabra que las junta se llama **conector**.',
          { paras: [['Compré pan', 'y', 'compré leche.'], ['No compré huevos', 'porque', 'no había.'], ['Había arepas,', 'así que', 'desayuné bien.'], ['Quería café,', 'pero', 'se acabó.']] }, [
            ['«Y» suma: hubo una compra y también otra.', { luz: [0, 1, 2], nota: { 0: 'suma' } }],
            ['«Porque» trae la causa: la razón de no comprar.', { luz: [3, 4, 5], nota: { 1: 'causa' } }],
            ['«Así que» trae el resultado de que hubiera arepas.', { luz: [6, 7, 8], nota: { 2: 'resultado' } }],
            ['«Pero» opone: lo que quería no se pudo.', { luz: [9, 10, 11], nota: { 3: 'oposición' } }],
            ['«Pues» y «ya que» hacen el mismo trabajo que «porque».', { luz: [4] }],
            ['Si cambias el conector, cambias la relación entre las ideas.', {}],
          ], 'Dos ideas pueden sumarse, oponerse o ser causa y resultado; el conector muestra cuál es.'),
        margen('Pon al margen la relación que hay en cada oración.',
          suelto(['Quiso nadar, pero el agua estaba helada.', 'Barrió la sala y regó las matas.', 'Madrugó, pues tenía cita.', 'Olvidó la llave; por eso esperó afuera.']), ['suma', 'causa', 'resultado', 'oposición'], [3, 0, 1, 2],
          'Busca el conector de cada una y piensa qué parte explica, resulta, se agrega o choca.', '«Pero» opone, «y» suma, «pues» da la causa y «por eso» trae el resultado.')],
    ],
    luego: {
      'Oponer y limitar': [
        ['Paso a paso: chocar no es borrar',
          mira('No toda oposición **borra** lo anterior. A veces solo le pone un **límite**: sí, pero hasta cierto punto.',
            { paras: suelto(['La nueva ruta es más rápida.', 'Ahora bien, solo pasa dos veces al día.', 'No obstante, muchos la prefieren.', 'Aunque queda lejos, vamos a pie.']) }, [
              ['Primera idea: la ruta nueva es rápida.', { luz: [0] }],
              ['«Ahora bien» lo acepta y agrega un tope: pasa poco.', { luz: [1], nota: { 1: 'limita' } }],
              ['«No obstante» quiere decir «pero»: a pesar del tope, la prefieren.', { luz: [2], nota: { 2: 'opone' } }],
              ['«Aunque» trae un obstáculo que no alcanza a detener la acción.', { luz: [3], nota: { 3: 'obstáculo' } }],
              ['La distancia estorba, pero igual van caminando.', { luz: [3] }],
              ['Limitar no es negar: la ruta sigue siendo rápida.', { luz: [0, 1] }],
            ], '«Ahora bien» limita; «no obstante» y «pero» oponen; «aunque» trae un obstáculo que no detiene.'),
          toca('Subraya la opción que **acepta** lo primero y le pone un **límite**.',
            suelto(['La aplicación es gratis. Por eso muchos la usan.', 'La aplicación es gratis. Ahora bien, gasta muchos datos.', 'La aplicación es gratis. Además, es fácil.']), [1],
            'Ese conector trae un resultado o suma una ventaja. Busca el que pone un «pero» suave.', '«Ahora bien» acepta que es gratis y pone un tope: gasta datos.')],
      ],
      'Causa y consecuencia': [
        ['Paso a paso: primero la relación, luego la ficha',
          mira('Para llenar un hueco, primero **nombra la relación** y solo después busca el conector que la haga.',
            { letras: ['1', '2', '3'], paras: [['Llevaba paraguas;', '___', 'llegó empapado.'], ['No fue a la fiesta,', '___', 'tenía fiebre.'], ['Se acabó el arroz,', '___', 'hicimos pasta.']] }, [
              ['Llevar paraguas y llegar empapado chocan: va «aun así», que opone.', { luz: [0, 2], sello: { 1: 'aun así' } }],
              ['La fiebre explica por qué no fue: va «pues», que da la razón.', { luz: [3, 5], sello: { 4: 'pues' } }],
              ['Sin arroz, el resultado fue pasta: va «así que».', { luz: [6, 8], sello: { 7: 'así que' } }],
              ['«Es decir» solo sirve si lo segundo repite lo primero con otras palabras.', {}],
              ['«Por ejemplo» solo sirve si lo segundo es un caso de lo primero.', {}],
              ['Lee la oración completa con el conector puesto y mira si tiene lógica.', { luz: [0, 1, 2] }],
              ['Palabra para lo que viene: el trueque es cambiar unas cosas por otras, sin dinero.', {}],
            ], 'Nombra la relación (choque, razón o resultado) y solo después busca el conector de esa familia.'),
          margen('Pon al margen el conector que completa cada oración.',
            suelto(['La olla estaba rota; ___, compramos otra.', 'No salimos, ___ el sol quemaba demasiado.', 'Tenía sueño; ___, siguió leyendo.']), ['aun así', 'por lo tanto', 'ya que'], [1, 2, 0],
            'Tapa los conectores y di qué pasa entre las dos partes: choque, razón o resultado.', 'Comprar otra resulta de la rotura, el sol es la razón y seguir leyendo choca con el sueño.')],
      ],
      'Sumar, ejemplificar, recoger': [
        ['Paso a paso: las familias, con más palabras',
          mira('Tres **familias**: los que **oponen o limitan**, los que **suman** y los de **causa o resultado**.',
            { paras: suelto(['Asimismo, abrieron un comedor.', 'Debido a la lluvia, se aplazó el desfile.', 'En cambio, mi hermana prefiere el té.', 'De modo que todos volvieron temprano.', 'Aunque era caro, lo compró.']) }, [
              ['«Asimismo» quiere decir «también»: suma.', { luz: [0], nota: { 0: 'suma' } }],
              ['«Debido a» presenta la causa: la lluvia.', { luz: [1], nota: { 1: 'causa' } }],
              ['«En cambio» marca una diferencia: opone.', { luz: [2], nota: { 2: 'opone' } }],
              ['«De modo que» trae un resultado.', { luz: [3], nota: { 3: 'resultado' } }],
              ['«Aunque» pone un tope que no impidió la compra.', { luz: [4], nota: { 4: 'limita' } }],
              ['Causa y resultado van en la misma familia: son las dos caras de un hecho.', { luz: [1, 3] }],
              ['Prueba: cambia el conector por otro de su familia; si todo sigue igual, acertaste.', {}],
            ], 'Opone o limita: pero, aunque, en cambio. Suma: además, asimismo. Causa o resultado: porque, así que.'),
          margen('Pon al margen la familia del conector de cada oración.',
            suelto(['Aunque llovía, nadie se fue.', 'Además, trajeron música.', 'Debido a eso, la fiesta duró más.']), ['suma', 'opone o limita', 'causa o resultado'], [1, 0, 2],
            'Busca el conector de cada una y recuerda a qué familia pertenece.', '«Aunque» limita, «además» suma y «debido a eso» une causa y resultado.')],
        ['Paso a paso: la cadena de causas',
          mira('En una **cadena de causas** cada hecho empuja al siguiente. Pregunta: ¿qué tuvo que pasar antes?',
            { letras: ['a', 'b', 'c', 'd'], paras: suelto(['La tienda no tuvo queso fresco.', 'La nevera dejó de enfriar.', 'Se fue la luz en la vereda.', 'La leche se dañó.']) }, [
              ['Cuatro hechos en desorden. Se arma la cadena preguntando por el antes.', { luz: [0, 1, 2, 3] }],
              ['Que se fuera la luz no resulta de otro hecho de la lista: va primero.', { luz: [2], sello: { 2: '1.º' } }],
              ['Sin luz, la nevera no enfría: segundo.', { luz: [1], sello: { 1: '2.º' } }],
              ['Sin frío, la leche se daña: tercero.', { luz: [3], sello: { 3: '3.º' } }],
              ['Sin leche buena, no hay queso fresco: cuarto.', { luz: [0], sello: { 0: '4.º' } }],
              ['Que algo pase antes no basta: tiene que haber provocado lo que sigue.', {}],
            ], 'Pregunta a cada hecho qué lo provocó: la causa va siempre antes de su resultado.'),
          margen('Pon el puesto de cada hecho en la cadena.',
            suelto(['El río creció mucho.', 'Los niños no pudieron ir a la escuela.', 'Llovió toda la noche en la montaña.', 'El agua tapó el puente.']), ['1.º', '2.º', '3.º', '4.º'], [1, 3, 0, 2],
            'Busca el hecho que no necesita a ningún otro y sigue desde ahí.', 'Lluvia, río crecido, puente tapado y niños sin escuela: cada uno empuja al siguiente.')],
        ['Paso a paso: seguir a las palabras cortas',
          mira('Un **pronombre** es una palabra corta que reemplaza un nombre: **lo, la, las, les**. Hay que saber a quién apunta.',
            { paras: [['Los pescadores', 'remiendan', 'las redes', 'y después las cuelgan.', 'Un turista', 'les compra', 'un sombrero', 'y lo guarda.']] }, [
              ['«Las cuelgan»: femenino y plural. Se cuelgan las redes.', { luz: [2, 3], sello: { 3: 'las redes' } }],
              ['«Les compra»: ¿a quiénes? A los pescadores.', { luz: [0, 5], sello: { 5: 'pescadores' } }],
              ['«Lo guarda»: masculino y uno solo. ¿Qué cosa? El sombrero.', { luz: [6, 7], sello: { 7: 'el sombrero' } }],
              ['«Lo» no es el turista: él es quien guarda.', { luz: [4, 7] }],
              ['Prueba: «el turista guarda el sombrero». Tiene sentido.', { luz: [4, 6] }],
              ['Mira género, número y sentido, en ese orden.', {}],
            ], 'Para hallar a qué apunta lo, la, las o les: género, número y probar el nombre en su lugar.'),
          toca('«Mi tía sembró cilantro junto a las flores. Ella lo riega cada tarde». Subraya a qué apunta **«lo»**.',
            [['Mi tía', 'sembró', 'cilantro', 'junto a las flores.', 'Ella lo riega', 'cada tarde.']], [2],
            '«Lo» es masculino y uno solo. Mira cuál de los nombres es así.', '«Lo» es masculino y singular: apunta al cilantro, no a las flores.', { quietos: [1, 4, 5] })],
      ],
      'Más difícil: mismas palabras, otra relación': [
        ['Paso a paso: los signos que ordenan ideas',
          mira('Los signos también **relacionan**: el punto y coma, los dos puntos, la coma y el punto.',
            { paras: suelto(['En la mañana cocina mi papá; en la noche cocina mi mamá.', 'El bolso lleva tres cosas: llaves, agua y un libro.']) }, [
              ['El punto y coma ; separa dos ideas completas y emparentadas.', { luz: [0] }],
              ['Aquí van lado a lado: quién cocina en la mañana y quién en la noche.', { luz: [0], nota: { 0: 'ideas paralelas' } }],
              ['Ideas paralelas: dos partes que se parecen en su forma.', { luz: [0] }],
              ['Los dos puntos : anuncian lo que viene.', { luz: [1], nota: { 1: 'anuncia' } }],
              ['«Tres cosas» promete algo y, tras los dos puntos, aparece.', { luz: [1] }],
              ['La coma separa cada cosa de la lista y el punto cierra.', { luz: [1] }],
            ], 'Punto y coma: separa ideas paralelas. Dos puntos: anuncian. Coma: separa elementos. Punto: cierra.'),
          margen('Pon al margen qué hace el signo principal de cada oración.',
            suelto(['Traigan una sola cosa: pegante.', 'Compré arroz, panela y sal.', 'Ana estudia música; Beto practica danza.']), ['separa ideas paralelas', 'anuncia algo', 'separa una lista'], [1, 2, 0],
            'Mira cuál signo tiene cada una: dos puntos, comas o punto y coma.', 'Los dos puntos anuncian, las comas separan la lista y el punto y coma separa dos ideas.')],
        ['Paso a paso: EXCEPTO cuando el texto lo niega',
          mira('En una pregunta **EXCEPTO**, a veces la palabra sí aparece, pero el texto dice que **eso no pasa**.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['El nuevo salón sirve para entrenar después de clase.', 'Allí también se reúne el grupo de danza.', 'Antes prestaban bicicletas, pero ese servicio se suspendió.', 'Hacer ejercicio al salir de clase', 'Juntar a los bailarines', 'Pedir una bicicleta prestada']) }, [
              ['El salón sirve hoy para todo esto, excepto una cosa.', { luz: [3, 4, 5] }],
              ['La a está en el 1 con otras palabras: se ata.', { luz: [0, 3], sello: { 3: '1' } }],
              ['La b está en el 2: bailarines es el grupo de danza.', { luz: [1, 4], sello: { 4: '2' } }],
              ['Las bicicletas aparecen en el 3, pero el servicio se suspendió.', { luz: [2, 5] }],
              ['Suspender es dejar de hacer: hoy ya no las prestan.', { luz: [2] }],
              ['La c es la respuesta: se nombra, pero el texto la niega.', { luz: [5], sello: { 5: 'respuesta' } }],
            ], 'Que la palabra aparezca no basta: revisa si el texto la afirma, la niega o dice que ya no pasa.'),
          toca('«El puesto de salud vacuna y atiende urgencias leves. Ya no hace exámenes de sangre». Hoy hace todo, **EXCEPTO**…',
            suelto(['Vacunar', 'Hacer exámenes de sangre', 'Atender urgencias leves']), [1],
            'Esa sí la hace hoy. Busca la que el texto da por terminada.', '«Ya no hace exámenes»: aparece en el texto, pero negada.')],
        ['Paso a paso: ni más ni menos',
          mira('El **alcance** es hasta dónde llega una afirmación. Hay que ajustarlo a lo que el texto dice.',
            { paras: suelto(['El comité cambia las reglas del torneo cada año.', 'El torneo comenzó hace sesenta años.', 'Las inscripciones ayudan con los gastos, pero no los cubren todos.']) }, [
              ['«Cambia cada año» no es «nunca cambia» ni «cambia cada día».', { luz: [0] }],
              ['«Hace sesenta años» es viejo, pero no milenario, o sea, de miles de años.', { luz: [1] }],
              ['Reciente es de hace poco; la Colonia fue hace siglos, cuando mandaba España.', { luz: [1] }],
              ['«Ayudan, pero no cubren todos» no es «pagan todo» ni «no sirven».', { luz: [2] }],
              ['Reemplazar es quitar algo y poner otra cosa en su lugar.', {}],
              ['Complementar es sumar lo que falta, sin quitar lo que había.', {}],
              ['Compara siempre el verbo y las palabras de medida con las del texto.', { luz: [0, 1, 2] }],
            ], 'Ajusta fuerza, tiempo y medida a lo que dice el texto: ni lo agrandes ni lo achiques.'),
          toca('«Casi todos los puestos abren el domingo». Subraya la frase que dice **lo mismo**.',
            suelto(['Todos los puestos abren el domingo, sin excepción.', 'Solo uno que otro puesto deja de abrir el domingo.', 'Ningún puesto abre el domingo.', 'Muy pocos puestos abren el domingo.']), [1],
            'Esa frase agranda o achica lo dicho. «Casi todos» deja algunos por fuera.', '«Casi todos» quiere decir que apenas unos pocos no abren.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con los conectores',
        mira('Tres **tropiezos**: elegir por parecido, voltear la causa con el resultado y no leer la oración completa.',
          { paras: suelto(['Perdió el bus; por el contrario, llegó tarde.', 'Perdió el bus; por lo tanto, llegó tarde.', 'Las calles se mojaron porque llovió.', 'Llovió porque las calles se mojaron.']) }, [
            ['«Por el contrario» y «por lo tanto» se parecen, pero hacen otra cosa.', { luz: [0, 1] }],
            ['La primera está mal: llegar tarde no es lo contrario de perder el bus.', { luz: [0], nota: { 0: 'mal' } }],
            ['La segunda sí sirve: llegar tarde resulta de perderlo.', { luz: [1], nota: { 1: 'bien' } }],
            ['Después de «porque» va la causa: la lluvia moja las calles.', { luz: [2], nota: { 2: 'bien' } }],
            ['Al voltearlo, diría que las calles hicieron llover: absurdo.', { luz: [3], nota: { 3: 'volteada' } }],
            ['Di en voz baja qué provocó qué antes de elegir.', {}],
          ], 'No elijas por parecido: nombra la relación y comprueba cuál hecho causó cuál.'),
        tacha('**Tacha** las dos oraciones que usan mal el conector.',
          suelto(['Hacía calor; por lo tanto, abrimos las ventanas.', 'Abrimos las ventanas; por eso hacía calor.', 'Hacía calor, pues el sol pegaba fuerte.', 'Hacía calor; es decir, nos fuimos a dormir.']), [1, 3],
          'Una de las que tachaste tiene sentido. Pregunta en cada una qué causó qué.', 'Abrir ventanas no calienta, y acostarse no repite que hacía calor.')]],
    },
    practica: {
      'Desde cero: qué es un conector': ['lc-ritmo'],
      'Oponer y limitar': ['lc-lupa'],
      'Paso a paso: chocar no es borrar': ['lc-evidencia'],
      'Causa y consecuencia': ['lc-vineta'],
      'Paso a paso: primero la relación, luego la ficha': ['lc-puente'],
      'Paso a paso: la cadena de causas': ['lc-ordena'],
      'Paso a paso: EXCEPTO cuando el texto lo niega': ['lc-detective'],
    },
    cierre: 'Nombra la relación, ordena causa y resultado, sigue cada pronombre y no dejes que una frase crezca ni se encoja.',
  });

  // ----------------------------------------------------------------------------------------------------- 3 · voces del texto
  xpDetalla('icf-lc-estructura-3', {
    antes: [
      ['Desde cero: quién cuenta y quién habla',
        mira('Una **crónica** es el relato de hechos reales contado por alguien que suele haberlos visto: el **cronista**.',
          { paras: suelto(['Llegué a la feria cuando apenas abrían.', '«Hoy vendemos desde temprano», dijo un artesano.', 'Los turistas aparecieron hacia las once.']) }, [
            ['La voz que va contando el relato se llama narrador.', { luz: [0, 2] }],
            ['«Llegué» está en primera persona: quien cuenta habla de sí.', { luz: [0], nota: { 0: 'primera persona' } }],
            ['Palabras como yo, me, mi o llegué son marcas de primera persona.', { luz: [0] }],
            ['Entre comillas suena otra voz: la del artesano.', { luz: [1], nota: { 1: 'otra voz' } }],
            ['«Los turistas aparecieron» habla de otros, pero lo cuenta el narrador.', { luz: [2], nota: { 2: 'narrador' } }],
            ['Una emisora es una estación de radio, y el locutor es quien habla al aire.', {}],
          ], 'El cronista cuenta; la primera persona lo delata; las comillas dejan oír a otros.'),
        toca('Subraya la oración escrita en **primera persona**.', suelto(['El mercado abre a las seis.', 'Caminé entre los puestos con hambre.', 'Un niño vendía limones.']), [1],
          'En esa oración quien cuenta no habla de sí. Busca un verbo hecho por «yo».', '«Caminé» es algo que hace quien cuenta: primera persona.')],
    ],
    luego: {
      '¿Quién habla?': [
        ['Paso a paso: pintar cada voz',
          mira('Para saber de quién es una idea, busca su **marca**: comillas, «según», un verbo de decir o la primera persona.',
            { paras: suelto(['Volví al pueblo en plena fiesta.', '«Aquí bailamos hasta el amanecer», cuenta Yesid.', 'Algunos visitantes la llaman un ruido sin fin.', 'Según la policía, no hubo peleas.', 'Creo que la gente se acuesta feliz.']) }, [
              ['«Volví» es primera persona: habla quien cuenta.', { luz: [0], nota: { 0: 'cronista' } }],
              ['Las comillas y «cuenta Yesid» le dan la frase a Yesid.', { luz: [1], nota: { 1: 'Yesid' } }],
              ['«Algunos visitantes la llaman»: esa opinión es de ellos.', { luz: [2], nota: { 2: 'visitantes' } }],
              ['«Según la policía» le entrega la idea a la policía.', { luz: [3], nota: { 3: 'policía' } }],
              ['«Creo que» devuelve la voz a quien escribe.', { luz: [4], nota: { 4: 'cronista' } }],
              ['Una pregunta puede repetir la idea con otras palabras.', {}],
              ['Entonces busca la oración original y mira qué marca tiene.', {}],
            ], 'Comillas, «según», «llaman», «cuenta» o «creo» dicen quién sostiene cada idea.'),
          margen('Pon al margen quién sostiene cada idea.',
            suelto(['Los comerciantes consideran la fiesta una bendición.', '«Yo toco el tambor desde niña», dice Mayra.', 'Salí antes de que acabara el baile.']), ['quien escribe', 'Mayra', 'los comerciantes'], [2, 1, 0],
            'Busca quiénes «consideran», quién habla entre comillas y quién usa la primera persona.', 'La bendición es de los comerciantes, el tambor lo dice Mayra y «salí» es de quien escribe.')],
      ],
      'Directa o indirecta': [
        ['Paso a paso: comillas o palabras contadas',
          mira('**Citar** es traer lo que otro dijo. Se puede copiar **tal cual** o **contarlo** con palabras propias.',
            { paras: suelto(['El portero avisó: «Cerramos a las nueve».', 'El portero avisó que cerraban a las nueve.', 'Según el portero, ya no hay boletas.', '«No queda ni una», repitió.']) }, [
              ['Primera: sus palabras exactas, entre comillas. Cita directa.', { luz: [0], nota: { 0: 'directa' } }],
              ['Segunda: lo cuenta quien escribe, con «que». Indirecta.', { luz: [1], nota: { 1: 'indirecta' } }],
              ['Fíjate: «cerramos» se volvió «cerraban».', { luz: [0, 1] }],
              ['Tercera: «según» también cuenta sin copiar. Indirecta.', { luz: [2], nota: { 2: 'indirecta' } }],
              ['Cuarta: hay comillas y palabras tal cual. Directa.', { luz: [3], nota: { 3: 'directa' } }],
              ['No mires quién habla: mira si copian sus palabras.', {}],
            ], 'Directa: comillas y palabras exactas. Indirecta: «que» o «según», contado sin copiar.'),
          toca('Subraya **las dos** citas directas.',
            suelto(['La vendedora aseguró que el queso era del día.', '«Llévelo, está fresco», insistió.', 'Según un cliente, el precio subió.', '«Mañana traigo más», prometió ella.']), [1, 3],
            'Una de las marcadas cuenta lo dicho sin copiarlo. Busca las comillas.', 'Solo las que van entre comillas copian las palabras exactas.')],
      ],
      'Voces que no coinciden': [
        ['Paso a paso: traducir una imagen',
          mira('A veces una voz opina con una **imagen**. Hay que traducirla a una frase sencilla.',
            { paras: suelto(['Los tenderos llaman al parque nuevo un imán de clientes.', 'Una vecina dice que es el pulmón del barrio.', 'El constructor asegura que fue su obra más difícil.', 'Un niño dice que ese parque es su segunda casa.']) }, [
              ['Cuatro personas miran el mismo parque y escogen palabras distintas.', { luz: [0, 1, 2, 3] }],
              ['Un imán atrae: los tenderos creen que traerá gente a comprar.', { luz: [0], nota: { 0: 'atrae gente' } }],
              ['Con el pulmón se respira: para la vecina, el parque da aire limpio.', { luz: [1], nota: { 1: 'da aire' } }],
              ['El constructor habla de su esfuerzo.', { luz: [2], nota: { 2: 'costó mucho' } }],
              ['El niño habla de cariño: allí se siente a gusto y vuelve mucho.', { luz: [3], nota: { 3: 'le tiene cariño' } }],
              ['Para atar una frase, busca quién usó palabras que digan lo mismo.', {}],
            ], 'Traduce cada imagen a una frase sencilla y busca en el texto quién la usó.'),
          margen('Tres voces hablan del puente nuevo. Pon al margen qué quiere decir cada una.',
            suelto(['El alcalde lo llama la puerta del progreso.', 'Un lanchero dice que le quitó el pan.', 'Una maestra dice que acortó las distancias.']), ['perdió su trabajo', 'ahora se llega antes', 'traerá mejoras'], [2, 0, 1],
            'Traduce cada imagen: ¿qué se abre con una puerta?, ¿qué es quedarse sin pan?', 'La puerta anuncia mejoras, quitar el pan es dejar sin trabajo y acortar es llegar antes.')],
        ['Paso a paso: buscar en una crónica',
          mira('Para saber **dónde buscar**, une la palabra clave de la pregunta con un comienzo que diga **lo mismo**.',
            { paras: suelto(['Llegué al taller de tambores antes de que abriera…', 'Eusebio aprendió el oficio de su abuelo…', 'El cuero se pone al sol durante varios días…', 'Le pregunto por las fábricas de la ciudad y frunce el ceño…']) }, [
              ['Son comienzos de una crónica sobre un hombre que hace tambores.', { luz: [0, 1, 2, 3] }],
              ['¿Quién le enseñó? «Aprendió de su abuelo» lo promete.', { luz: [1], sello: { 1: '¿quién enseñó?' } }],
              ['¿Cómo se prepara el material? El material es el cuero.', { luz: [2], sello: { 2: '¿cómo?' } }],
              ['¿Qué piensa de la competencia? Competencia son otros que venden lo mismo.', { luz: [3] }],
              ['Aquí la competencia son las fábricas: el cuarto lo promete.', { luz: [3], sello: { 3: '¿qué piensa?' } }],
              ['Fruncir el ceño es arrugar la frente: una señal de molestia.', { luz: [3] }],
            ], 'La pregunta y el comienzo pueden usar palabras distintas: busca la pareja que significa lo mismo.'),
          toca('¿Dónde buscarías **cuánto cuesta** un tambor?', suelto(['El primer tambor lo hizo a los doce…', 'Los precios dependen del tamaño…', 'Su hija toca en una banda…']), [1],
            'Ese comienzo promete otra cosa. Busca el que habla de dinero.', '«Los precios» es lo que cuesta: ahí está la respuesta.')],
      ],
      'Más difícil: para qué se cita a alguien': [
        ['Paso a paso: a quién apunta cada palabra',
          mira('En una crónica, **él, ella, lo** y **la** evitan repetir nombres. Hay que seguirlos con cuidado.',
            { paras: [['Un periodista', 'entrevistó', 'a las cocineras.', 'Ellas', 'le mostraron', 'el fogón.', 'Entonces', 'él', 'lo fotografió.']] }, [
              ['«Ellas» es femenino y plural: las cocineras.', { luz: [2, 3], sello: { 3: 'cocineras' } }],
              ['«Él» es masculino y uno solo. Candidatos: el periodista y el fogón.', { luz: [0, 5, 7] }],
              ['Un fogón no toma fotos: «él» es el periodista.', { luz: [0, 7], sello: { 7: 'periodista' } }],
              ['«Lo fotografió»: ¿qué cosa? El fogón que acaban de mostrarle.', { luz: [5, 8], sello: { 8: 'el fogón' } }],
              ['Lee con los nombres puestos: el periodista fotografió el fogón.', { luz: [0, 5] }],
              ['Si dos nombres coinciden, manda el sentido.', {}],
            ], 'Si dos nombres coinciden en género y número, decide el sentido: ¿quién puede hacer eso?'),
          toca('«La alcaldesa visitó el vivero con su perro. Este olfateó cada maceta». Subraya a quién apunta **«Este»**.',
            [['La alcaldesa', 'visitó', 'el vivero', 'con su perro.', 'Este olfateó', 'cada maceta.']], [3],
            'Piensa cuál de los nombres masculinos puede olfatear.', 'El vivero no huele nada: quien olfatea es el perro.', { quietos: [1, 4, 5] })],
        ['Paso a paso: deducir cómo es alguien',
          mira('A veces el texto no dice **cómo es** una persona, pero lo **muestra** con lo que hace.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: suelto(['Hernán, el frutero, devuelve el cambio completo aunque nadie lo cuente.', 'Una vez corrió dos cuadras para entregar una billetera olvidada.', 'Hernán entregó una billetera.', 'Hernán es honrado.', 'Hernán tiene mucho dinero.']) }, [
              ['Dos oraciones cuentan acciones; ninguna lo califica.', { luz: [0, 1] }],
              ['La a repite una acción escrita: lo dice.', { luz: [1, 2], sello: { 2: 'lo dice' } }],
              ['Honrado es quien no se queda con lo ajeno.', { luz: [3] }],
              ['Sus dos acciones muestran eso: la b se deduce.', { luz: [0, 1, 3], sello: { 3: 'se deduce' } }],
              ['La c habla de su dinero: ninguna acción lo muestra.', { luz: [4], sello: { 4: 'inventada' } }],
              ['Presumir es darse aires: contar lo propio para lucirse.', {}],
            ], 'Una actitud se deduce de lo que la persona hace o dice; sin acciones que la apoyen, se inventa.'),
          margen('«Leo casi nunca habla en clase. Si le preguntan, se pone rojo». Pon a cada frase su escalón.',
            suelto(['Leo tiene un perro.', 'Leo casi no habla en clase.', 'A Leo le da pena hablar.']), ['lo dice', 'se deduce', 'inventada'], [2, 0, 1],
            'Una frase está en otro escalón. ¿Está escrita, la muestran sus gestos o nada la apoya?', 'El silencio está escrito, la pena se deduce del rubor y el perro no aparece.')],
        ['Paso a paso: la línea del tiempo de una crónica',
          mira('Una crónica avanza en el tiempo. Las **marcas de hora y de momento** dicen cuándo ocurre cada cosa.',
            { paras: suelto(['Entré al colegio cuando aún barrían el patio.', 'Un profesor me saludó mientras abría su salón.', 'A las diez sonó el timbre del recreo.', 'Me fui cuando ya apagaban las luces.']) }, [
              ['«Cuando aún barrían» es al comienzo, apenas llega.', { luz: [0], sello: { 0: 'antes' } }],
              ['El saludo pasa al abrir el salón: todavía es temprano.', { luz: [1], sello: { 1: 'antes' } }],
              ['«A las diez» es una hora exacta: el momento del recreo.', { luz: [2], sello: { 2: 'recreo' } }],
              ['«Me fui» y las luces apagadas marcan el final.', { luz: [3], sello: { 3: 'salida' } }],
              ['Si un hecho no tiene hora, mira entre cuáles aparece contado.', { luz: [1] }],
              ['Palabras útiles: antes, mientras, luego, al salir.', {}],
            ], 'Las horas, la luz y palabras como antes, mientras o al salir ubican cada hecho.'),
          margen('Pon al margen en qué momento de la tarde ocurre cada hecho.',
            suelto(['Al despedirme, ya había oscurecido.', 'Apenas llegué, el entrenador me saludó.', 'En punto de las tres comenzó el partido.']), ['al llegar', 'a las tres', 'al irse'], [2, 0, 1],
            'Busca las marcas: «apenas llegué», una hora o «al despedirme».', 'Despedirse es al irse, el saludo es al llegar y el partido empieza a las tres.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con las voces',
        mira('Tres **errores**: darle al autor la idea de otro, creer que citar es apoyar y tomar un «según» como verdad probada.',
          { paras: suelto(['«Los jóvenes ya no leen», se queja un librero.', 'Sin embargo, esta semana vi fila para el club de lectura.', 'Según una encuesta del colegio, la mitad pide más libros.']) }, [
            ['Error 1: creer que la queja es del autor. Es del librero.', { luz: [0], nota: { 0: 'librero' } }],
            ['Error 2: pensar que citar es estar de acuerdo.', { luz: [0] }],
            ['«Sin embargo» muestra que el autor le contesta con lo que vio.', { luz: [1], nota: { 1: 'autor' } }],
            ['Error 3: tomar «según» como verdad probada: es lo que dice esa encuesta.', { luz: [2], nota: { 2: 'encuesta' } }],
            ['Pregunta dos cosas: ¿quién lo dice? y ¿qué piensa de eso el autor?', { luz: [0, 1, 2] }],
          ], 'Citar no es apoyar: separa lo que dice cada voz de lo que piensa quien escribe.'),
        toca('Subraya **las dos** ideas que sostiene quien escribe.',
          suelto(['Según el conductor, el bus nunca se atrasa.', 'Yo esperé cuarenta minutos.', '«Fue un caso raro», responde él.', 'Me parece que deben revisar el horario.']), [1, 3],
          'Una de las marcadas es del conductor. Busca la primera persona: «yo», «me».', 'La espera y el parecer están en primera persona; las otras dos son del conductor.')]],
    },
    practica: {
      'Desde cero: qué es una voz': ['lc-ritmo'],
      'Paso a paso: pintar cada voz': ['lc-voces'],
      'Paso a paso: comillas o palabras contadas': ['lc-vineta'],
      'Paso a paso: traducir una imagen': ['lc-lupa'],
      'Paso a paso: buscar en una crónica': ['lc-evidencia'],
      'Paso a paso: deducir cómo es alguien': ['lc-detective'],
      'Paso a paso: la línea del tiempo de una crónica': ['lc-ordena'],
    },
    cierre: 'Cada idea tiene dueño: mira sus marcas, traduce sus imágenes y no le des al autor lo que dijo otro.',
  });
}
;
//#archivo js/explora-det-icf-lc-literal.js
// Lecciones muy detalladas del mundo «icf-lc-literal» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Va
// encima de «icf-lc-bases» (texto, ficha, tema, talla, conectores y referentes ya se vieron allí): aquí se va un paso más allá,
// con un ejemplo resuelto despacio antes de cada ejercicio y textos propios, distintos de los de los ejercicios.
{
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------- 1 · datos e ideas del texto
  xpDetalla('icf-lc-literal-1', {
    antes: [
      ['Desde cero: para qué se escribe un texto',
        mira('Antes de buscar datos, algo muy simple: todo texto se escribe **para algo**. Saberlo ayuda a leerlo.',
          { paras: suelto(['Mezcle la harina con agua y amase diez minutos.', 'Había una vez un loro que no quería hablar.', 'Desde el lunes, el colegio abre media hora más tarde.', 'Creo que todos deberíamos caminar más.']) }, [
            ['Para qué se escribe algo se llama propósito.', {}],
            ['Esta frase enseña a hacer algo paso a paso: es de una receta.', { luz: [0], nota: { 0: 'enseña' } }],
            ['Esta cuenta una historia inventada: es de un cuento.', { luz: [1], nota: { 1: 'cuenta' } }],
            ['Esta informa: hace saber algo que pasa o va a pasar.', { luz: [2], nota: { 2: 'informa' } }],
            ['Esta quiere que pienses como quien escribe: busca convencer. Es una opinión.', { luz: [3], nota: { 3: 'convence' } }],
            ['La clase de texto se llama género: receta, cuento, noticia u opinión.', {}],
            ['Un artículo es un escrito de periódico o revista sobre un tema.', {}],
          ], 'Propósito: para qué se escribe (enseñar, contar, informar o convencer). Género: la clase de texto.'),
        margen('Pon al margen para qué está escrita cada frase.',
          suelto(['Corte la cartulina en cuatro partes iguales.', 'Una noche, la luna bajó a beber al río.', 'El museo cerrará el primer lunes de cada mes.', 'A mi parecer, el parque necesita más árboles.']),
          ['informa', 'enseña a hacer', 'quiere convencer', 'cuenta un cuento'], [1, 3, 0, 2],
          'Una frase tiene otro propósito. ¿Dice cómo hacer algo, avisa, opina o inventa?', 'Cortar es una instrucción, la luna que bebe es cuento, el cierre informa y «a mi parecer» opina.')],
    ],
    luego: {
      'Desde cero: oración y párrafo': [
        ['Paso a paso: apostar con el título y la ficha',
          mira('Con el texto tapado, tres preguntas: **¿de qué tema?**, **¿para qué?** y **¿qué clase de texto?**',
            { cab: ['Cilantro en el balcón, sin complicaciones', 'Marta, del vivero La Mata', 'Folleto del vivero', 'Julio'], paras: [['Primero llene la matera con tierra suelta.'], ['Luego riegue poco, cada mañana.']], tapa: true }, [
              ['El texto no se ve. Solo están el título, el autor, la fuente y la fecha.', { luz: ['t', 'a', 'f', 'd'] }],
              ['El tema lo da el título: sembrar cilantro en un balcón.', { luz: ['t'] }],
              ['El propósito lo sugieren autor y fuente: un vivero suele enseñar a cuidar plantas.', { luz: ['a', 'f'] }],
              ['La clase de texto sale de las pistas: un folleto con instrucciones.', { luz: ['f'] }],
              ['Cada respuesta tiene su pista; ninguna se saca del aire.', { luz: ['t', 'a', 'f'] }],
              ['Se destapa y se comprueba: hay pasos, uno detrás de otro.', { tapa: false, luz: [0, 1] }],
            ], 'El título responde el tema; el autor y la fuente, para qué; juntos dicen qué clase de texto esperar.'),
          toca('El texto está tapado. Toca la apuesta que **sí tiene apoyo** en sus bordes.', suelto(['Un cuento sobre un gallo que un día no pudo cantar', 'Un manual para criar gallinas ponedoras', 'Una noticia sobre el precio del huevo']), [0],
            'Mira la fuente y el título: ¿dónde salió esto y qué le pasó al gallo?', '«Quedó mudo» y «libro de cuentos» apoyan una historia sobre un gallo sin canto.',
            { cab: ['La tarde en que el gallo quedó mudo', 'Rosalba Mina', 'Libro de cuentos del Pacífico', 'Abril'], quietos: ['t', 'a', 'f', 'd'] })],
      ],
      'Qué hace cada párrafo': [
        ['Desde cero: las palabras del margen',
          mira('Para decir qué hace un párrafo hacen falta unas palabras. Míralas una por una, cada una con su ejemplo.',
            { paras: suelto(['La junta mandó pintar un paso peatonal frente a la escuela.', 'Los carros corren porque la calle es larga y recta.', 'En fin, una obra pequeña puede cuidar muchas vidas.', 'Por esa esquina pasan trescientos carros cada hora.', 'Para muchos abuelos, esa calle los separa de sus amigos.', 'Desde entonces no ha habido ningún accidente.']) }, [
              ['Medida: algo que alguien hace para arreglar un problema, algo que está mal.', { luz: [0], nota: { 0: 'medida' } }],
              ['Causa: la razón por la que algo pasa.', { luz: [1], nota: { 1: 'causa' } }],
              ['Concluir: cerrar con una idea que recoge lo dicho.', { luz: [2], nota: { 2: 'conclusión' } }],
              ['Dato: algo preciso, muchas veces con un número.', { luz: [3], nota: { 3: 'dato' } }],
              ['Lado social: cómo toca el asunto la vida de las personas.', { luz: [4], nota: { 4: 'lado social' } }],
              ['Resultado: lo que pasó después de la medida.', { luz: [5], nota: { 5: 'resultado' } }],
            ], 'Dato: algo preciso. Medida: lo que se hace. Resultado: lo que pasó. Lado social: cómo toca a la gente.'),
          margen('Pon al margen la palabra que le toca a cada oración.',
            suelto(['La orilla ya no se derrumba.', 'Para los pescadores, esa orilla es su lugar de trabajo.', 'La comunidad sembró árboles junto al agua.', 'El río se desborda porque en abril llueve mucho.']),
            ['medida', 'causa', 'resultado', 'lado social'], [2, 3, 0, 1],
            'Esa oración hace otra cosa. ¿Alguien actúa, algo explica, algo cambió o toca a la gente?', 'Dejar de derrumbarse es resultado, los pescadores son el lado social, sembrar es medida y llover, causa.')],
        ['Paso a paso: ponerle verbo al párrafo',
          mira('Para el margen no preguntes de qué habla, sino **qué hace**. La respuesta empieza con un **verbo**.',
            { paras: suelto(['De niña me despertaba el olor del trapiche de mi abuela.', 'Un trapiche es un molino que exprime caña de azúcar.', 'Adentro giran tres rodillos y el jugo cae a una olla.', 'El molino aprieta la caña como unas manos un trapo mojado.', '¿Y lo que sobra? Se seca y alimenta el fogón.', 'Si pasa por una vereda panelera, deténgase a mirar.']) }, [
              ['El primero nombra un olor, pero lo que hace es contar un recuerdo.', { luz: [0], nota: { 0: 'cuenta' } }],
              ['El segundo define: dice qué cosa es un trapiche.', { luz: [1], nota: { 1: 'define' } }],
              ['El tercero describe: cuenta cómo es y cómo funciona por dentro.', { luz: [2], nota: { 2: 'describe' } }],
              ['El cuarto compara: pone el molino al lado de unas manos.', { luz: [3], nota: { 3: 'compara' } }],
              ['El quinto hace una pregunta sobre lo que sobra y la contesta.', { luz: [4], nota: { 4: 'responde' } }],
              ['El sexto le pide algo al lector: lo invita.', { luz: [5], nota: { 5: 'invita' } }],
              ['Todos hablan del trapiche; lo que cambia es el trabajo de cada uno.', {}],
            ], 'Al margen va lo que hace el párrafo: contar, definir, describir, comparar, responder o invitar.'),
          margen('Pon al margen qué hace cada párrafo sobre la plaza de mercado.',
            suelto(['Venga un sábado y pregunte por las frutas raras.', 'Una plaza de mercado es un lugar con muchos vendedores de comida.', 'La primera vez que fui, casi me pierdo entre los bultos.']),
            ['define', 'invita', 'cuenta lo que le pasó'], [1, 0, 2],
            'Uno de los verbos no corresponde. ¿Pide algo, dice qué es o narra un momento vivido?', 'Pedir que venga es invitar, decir qué es la plaza es definir y el casi perderse es contar.')],
        ['Paso a paso: adivinar dónde está la respuesta',
          mira('Si solo ves **cómo empieza** cada párrafo, igual puedes saber dónde buscar. Los puntos «…» dicen que sigue.',
            { paras: suelto(['Guardar semillas es una costumbre muy antigua…', 'El cuidado comienza al secarlas a la sombra…', 'Las encargadas son tres vecinas de la loma…', 'El costo de sostener el banco no es poco…']) }, [
              ['Son los comienzos de un texto sobre un banco de semillas, un lugar donde se guardan.', { luz: [0, 1, 2, 3] }],
              ['Pregunta: ¿cuánto vale mantenerlo? La palabra clave es «vale».', {}],
              ['«El costo» es lo que algo vale: el cuarto comienzo lo promete.', { luz: [3], sello: { 3: '¿cuánto vale?' } }],
              ['¿Quiénes lo atienden? Hay que buscar personas: el tercero anuncia tres vecinas.', { luz: [2], sello: { 2: '¿quiénes?' } }],
              ['¿Cómo se preparan las semillas? El segundo habla de secarlas.', { luz: [1], sello: { 1: '¿cómo?' } }],
              ['La pista puede venir con otra palabra que dice casi lo mismo.', { luz: [3] }],
            ], 'Toma la palabra clave de la pregunta y busca el comienzo que la promete, aunque use otra parecida.'),
          toca('¿**Cuándo** se celebra la feria? Toca el comienzo donde lo buscarías.', suelto(['La feria nació por idea de una maestra…', 'Cada octubre la plaza se llena de toldos…', 'Para participar basta anotarse en la casa comunal…']), [1],
            'Ese comienzo anuncia otra cosa. La pregunta pide un momento del año.', '«Cada octubre» responde cuándo: ahí buscarías la fecha.')],
      ],
      'Dice, se deduce o no está': [
        ['Paso a paso: los tres escalones',
          mira('Una afirmación está en uno de **tres escalones**: el texto la dice, se deduce, o no pasa ninguna de las dos.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['Don Rubén abre su taller a las siete.', 'Los lunes el taller permanece cerrado.', 'Hoy es lunes.', 'El taller abre a las siete.', 'Hoy no atienden en el taller.', 'Don Rubén descansa viendo fútbol.']) }, [
              ['Arriba, lo que cuenta el texto; abajo, tres afirmaciones para ubicar.', { luz: [0, 1, 2] }],
              ['Deducir es sacar algo que obligatoriamente resulta de juntar lo escrito.', {}],
              ['La a repite la oración 1 casi con las mismas palabras: lo dice.', { luz: [0, 3], sello: { 3: 'lo dice' } }],
              ['La b no está escrita, pero sale de juntar la 2 y la 3: se deduce.', { luz: [1, 2, 4], sello: { 4: 'se deduce' } }],
              ['La c habla de fútbol y ninguna oración da pista alguna: es inventada.', { luz: [5], sello: { 5: 'inventada' } }],
              ['Si algo pudiera ser falso aunque lo escrito sea cierto, no se deduce.', {}],
              ['Ojo con palabras nuevas: «racionar», por ejemplo, es repartir poco a poco lo que escasea.', {}],
            ], 'Lo dice: puedes señalarlo. Se deduce: sale obligatoriamente de unir frases. Lo demás se inventa.'),
          margen('«Toda la familia de Lucho es de Tumaco. Rita es hermana de Lucho». Pon a cada frase su escalón.',
            suelto(['Rita es de Tumaco.', 'Rita es hermana de Lucho.', 'Rita vende pescado.']), ['lo dice', 'se deduce', 'inventada'], [1, 0, 2],
            'Una frase está en otro escalón. ¿La puedes señalar, sale de juntar las dos o nada la apoya?', 'La hermandad está escrita, que sea de Tumaco sale de las dos y la venta de pescado no aparece.')],
      ],
      'Más difícil: cierto, pero no está': [
        ['Paso a paso: la talla sin promesas de más',
          mira('Un resumen se mide por su **talla**. Ojo con palabras que **prometen de más**, como «garantiza» o «ningún».',
            { letras: ['·', 'a', 'b', 'c'], paras: [['Desde que cierran la avenida los domingos, salen más familias en bicicleta.', 'Allí los niños practican lejos de los carros.', 'En una esquina, un señor alquila triciclos.'], ['En una esquina de la avenida alquilan triciclos.'], ['La avenida cerrada garantiza que ningún niño volverá a caerse.'], ['Sin carros los domingos, la avenida sirve de pista a las familias.']] }, [
              ['Primero resume tú: el cierre del domingo pone a montar a familias y niños.', { luz: [0, 1] }],
              ['La a solo mira la última oración: es cierta, pero se queda en un detalle.', { luz: [2, 3], nota: { 1: 'detalle' } }],
              ['«Garantiza» es asegurar sin falta. El párrafo no asegura nada así.', { luz: [4], nota: { 2: 'dice de más' } }],
              ['Además, la b habla de caídas: agrega algo que nadie escribió.', { luz: [4] }],
              ['La c cubre las dos primeras oraciones sin agregar nada: es la justa.', { luz: [0, 1, 5], nota: { 3: 'justa' } }],
              ['Siempre, nunca, todo o ningún piden una prueba igual de grande en el texto.', {}],
            ], 'Detalle: una sola parte. De más: promete lo que no está. Justa: cubre el párrafo sin agregar.'),
          margen('«El comedor del barrio sirve almuerzos baratos. Muchos abuelos comen allí acompañados». Pon la talla.',
            suelto(['Gracias al comedor, nadie en la ciudad está solo.', 'Al comedor se va a comer barato y a estar acompañado.', 'Hay abuelos que van al comedor.']), ['justa', 'se queda en un detalle', 'dice de más'], [2, 0, 1],
            'Compara cada resumen con las dos oraciones: uno se pasa y otro se queda corto.', '«Nadie en la ciudad» exagera; comida y compañía cubre todo; los abuelos son solo una parte.')],
        ['Paso a paso: EXCEPTO y la palabra trampa',
          mira('**EXCEPTO** significa «menos». Buscas la opción que el texto **no** prueba. Se ata cada una a su párrafo.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['La biblioteca lleva libros a las casas.', 'Los jueves hay cuentos en voz alta para niños.', 'Junto a la biblioteca venden helados.', 'Llevar libros a domicilio', 'Leer a los pequeños', 'Vender helados']) }, [
              ['La pregunta: la biblioteca hace todo esto, excepto una cosa.', { luz: [3, 4, 5] }],
              ['«Llevar libros» está probado en el párrafo 1: se ata.', { luz: [0, 3], sello: { 3: '1' } }],
              ['«Leer a los pequeños» está en el 2 con otras palabras: se ata.', { luz: [1, 4], sello: { 4: '2' } }],
              ['Los helados aparecen en el 3, pero se venden junto a la biblioteca.', { luz: [2, 5] }],
              ['Se nombra la palabra, pero no es algo que haga la biblioteca.', { luz: [2, 5] }],
              ['La opción sin párrafo que la pruebe es la respuesta.', { luz: [5], sello: { 5: 'respuesta' } }],
            ], 'Ata cada opción a su prueba; la que solo comparte una palabra, y no el hecho, es la respuesta.'),
          toca('«El polideportivo abre temprano y presta balones. Afuera, un vecino repara bicicletas». Hace todo, **EXCEPTO**…', suelto(['Abrir temprano', 'Reparar bicicletas', 'Prestar balones']), [1],
            'Esa sí la hace el polideportivo. Busca la que hace otra persona.', 'Las bicicletas las repara un vecino afuera: no es cosa del polideportivo.')],
        ['Paso a paso: quién sostiene cada frase',
          mira('Cada frase tiene un **dueño**: quien la afirma. Unas son del **autor** y otras de personas que él cita.',
            { paras: suelto(['El puesto de salud vacunó hoy a cuarenta niños.', '«El pinchazo dura un segundo y cuida por años», explica la enfermera Luz.', 'Los padres piden que la jornada se repita en junio.', 'Fue una mañana larga.']) }, [
              ['Sin comillas ni nombre: la afirma quien escribe, o sea, el autor.', { luz: [0], nota: { 0: 'el autor' } }],
              ['Las comillas y «explica la enfermera» muestran que habla Luz.', { luz: [1], nota: { 1: 'la enfermera' } }],
              ['«Los padres piden»: esa petición es de ellos, no del autor.', { luz: [2], nota: { 2: 'los padres' } }],
              ['«Fue una mañana larga» no tiene otro dueño: es del autor.', { luz: [3], nota: { 3: 'el autor' } }],
              ['Verbos como explica, cuenta, pide o concluye presentan una voz.', { luz: [1, 2] }],
              ['Si la idea llega con otras palabras, sigue siendo de la misma persona.', {}],
            ], 'Las comillas y los verbos de decir muestran quién habla; sin esas marcas, habla el autor.'),
          margen('Pon al margen quién sostiene cada frase.',
            suelto(['El parque cumple veinte años este mes.', 'Los niños aseguran que allí está el mejor columpio.', '«Yo sembré ese árbol grande», recuerda don Efraín.']), ['el autor', 'don Efraín', 'los niños'], [0, 2, 1],
            'Busca las comillas y los verbos como «recuerda» o «aseguran».', 'Sin marcas habla el autor; «aseguran» es de los niños y «recuerda», de don Efraín.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes al buscar datos',
        mira('Antes de ver la pregunta, mira las **trampas** en las que cae mucha gente al buscar un dato.',
          { letras: ['1', '2', 'a', 'b', 'c', 'd'], paras: suelto(['La piscina del barrio abre de martes a domingo.', 'Los menores de ocho años solo entran con un adulto.', 'La piscina abre todos los días.', 'Nadar es un buen ejercicio.', 'Los menores de ocho años entran solos.', 'Un niño de seis años debe ir acompañado.']) }, [
            ['Dos oraciones del texto y cuatro opciones que quieren engañar.', { luz: [0, 1] }],
            ['Trampa 1: leer rápido. «De martes a domingo» deja por fuera el lunes.', { luz: [0, 2], nota: { 2: 'olvida un dato' } }],
            ['Trampa 2: es verdad en la vida, pero el texto no habla de ejercicio.', { luz: [3], nota: { 3: 'no está' } }],
            ['Trampa 3: usa las mismas palabras y dice justo lo contrario.', { luz: [1, 4], nota: { 4: 'al revés' } }],
            ['La d: seis es menos de ocho, así que necesita un adulto. Esa se queda.', { luz: [1, 5], nota: { 5: 'correcta' } }],
            ['Antes de elegir, señala con el dedo la oración que la respalda.', {}],
          ], 'Vuelve al texto: cuidado con leer a medias, con lo cierto que no está y con las frases al revés.'),
        tacha('«La ruta escolar pasa a las seis. Quien llegue después debe ir a pie». **Tacha** las dos sin respaldo.',
          suelto(['La ruta pasa a las seis.', 'Caminar es más sano que ir en la ruta.', 'Quien llega después espera otra ruta.']), [1, 2],
          'Una de las que tachaste sí está escrita. Compara cada frase con las dos oraciones.', 'La hora está escrita; la salud no aparece y el texto dice que se va a pie, no que se espera.')]],
    },
    practica: {
      'Paso a paso: apostar con el título y la ficha': ['lc-ritmo'],
      'Paso a paso: ponerle verbo al párrafo': ['lc-esquema'],
      'Paso a paso: adivinar dónde está la respuesta': ['lc-evidencia'],
      'Paso a paso: los tres escalones': ['lc-detective'],
      'Paso a paso: la talla sin promesas de más': ['lc-titular'],
      'Paso a paso: EXCEPTO y la palabra trampa': ['lc-tijera'],
      'Paso a paso: quién sostiene cada frase': ['lc-voces'],
    },
    cierre: 'Apuesta, haz el mapa y busca la prueba: lo que no puedas señalar ni deducir, el texto no lo dice.',
  });

  // -------------------------------------------------------------------------------------------- 2 · palabras y referencias
  xpDetalla('icf-lc-literal-2', {
    antes: [
      ['Desde cero: palabras que nombran, apuntan y unen',
        mira('En una oración hay palabras con **trabajos distintos**: unas nombran, otras apuntan y otras unen ideas.',
          { paras: [['El panadero', 'madruga.'], ['Él', 'amasa', 'temprano.'], ['Trabaja mucho,', 'pero', 'canta.']] }, [
            ['«El panadero» y «madruga» nombran una persona y lo que hace.', { luz: [0, 1] }],
            ['«Él» no nombra a nadie nuevo: apunta al panadero.', { luz: [0, 2], sello: { 2: 'apunta' } }],
            ['Aquello a lo que apunta una palabra se llama referente.', { luz: [0, 2] }],
            ['«Pero» une dos ideas y avisa que la segunda choca con la primera.', { luz: [5, 6, 7], sello: { 6: 'une' } }],
            ['A las palabras que unen se les llama conectores.', { luz: [6] }],
            ['El sentido de cada palabra se mira dentro de su oración.', {}],
          ], 'Unas palabras nombran, otras apuntan a su referente y los conectores unen ideas.'),
        margen('Pon al margen qué trabajo hace lo escrito en cada renglón.',
          [['sin embargo'], ['ventana'], ['ella']], ['apunta', 'une ideas', 'nombra una cosa'], [1, 2, 0],
          'Piensa: ¿dice qué cosa es, señala a alguien ya dicho o enlaza dos ideas?', '«Sin embargo» une ideas, «ventana» nombra una cosa y «ella» apunta a alguien.')],
    ],
    luego: {
      'La palabra en su lugar': [
        ['Paso a paso: cambiar sin romper',
          mira('Para **reemplazar** una palabra, pon la opción en su sitio y lee la oración entera. A veces es una frase.',
            { letras: ['·', 'a', 'b', 'c'], paras: suelto(['Nuestro equipo encabeza la tabla del torneo.', 'dibuja', 'va de primero en', 'tapa']) }, [
              ['Piden otra forma de decir «encabeza» sin cambiar lo que se cuenta.', { luz: [0] }],
              ['La respuesta puede ser una sola palabra o un grupo de palabras.', { luz: [1, 2, 3] }],
              ['«Dibuja la tabla» se puede decir, pero cuenta algo distinto.', { luz: [0, 1], nota: { 1: 'otra idea' } }],
              ['«Tapar» la tabla es cubrirla: cambia por completo la idea.', { luz: [0, 3], nota: { 3: 'otra idea' } }],
              ['«Va de primero en la tabla» dice justo lo que se quería decir.', { luz: [0, 2], nota: { 2: 'encaja' } }],
              ['Tacha la palabra, pon la opción y lee la oración en voz baja.', {}],
            ], 'La buena puede ser una frase: se prueba dentro de la oración y no cambia lo que cuenta.'),
          margen('El verbo «sacar» cambia de sentido. Pon al margen qué significa en cada oración.',
            suelto(['Mi hermano saca la basura en la noche.', 'La turista sacó una foto del río.', 'Daniel sacó buena nota en música.']), ['obtuvo', 'lleva afuera', 'tomó'], [1, 2, 0],
            'Prueba cada opción en la oración y léela completa: alguna no tiene sentido ahí.', 'La basura se lleva afuera, la foto se toma y la nota se obtiene.')],
      ],
      'Hilos hacia atrás': [
        ['Paso a paso: descartar candidatos',
          mira('Cuando hay **varios candidatos**, primero se descarta por género y número y después se prueba el sentido.',
            { paras: [['Los pescadores', 'dejaron', 'las redes', 'junto', 'al bote.'], ['Estas', 'estaban rotas.', 'Ellos', 'las remendaron.']] }, [
              ['Hay tres candidatos: los pescadores, las redes y el bote.', { luz: [0, 2, 4] }],
              ['«Estas» es femenino y plural. Solo «las redes» coincide.', { luz: [2, 5], sello: { 5: 'las redes' } }],
              ['«Ellos» es masculino y plural: son los pescadores.', { luz: [0, 7], sello: { 7: 'pescadores' } }],
              ['El bote es masculino, pero es uno solo: queda descartado.', { luz: [4] }],
              ['Prueba: «las redes estaban rotas». La oración tiene sentido.', { luz: [2, 6] }],
              ['Si dos candidatos coinciden, decide el sentido: ¿quién puede hacer eso?', {}],
            ], 'Descarta por género y número; si quedan dos, pregunta cuál puede hacer lo que se dice.'),
          toca('«Julián le mostró el dibujo a su bebé. Este, que apenas gatea, quiso comérselo». Subraya a quién apunta **«Este»**.',
            [['Julián', 'le mostró', 'el dibujo', 'a su bebé.', 'Este, que apenas gatea,', 'quiso comérselo.']], [3],
            'Ese candidato no encaja. Piensa en quién apenas gatea.', 'Quien apenas gatea es el bebé: «Este» apunta a él.', { quietos: [1, 4, 5] })],
      ],
      'Bisagras y signos': [
        ['Paso a paso: qué hace la segunda idea',
          mira('Antes de buscar el conector, di qué hace la **segunda idea**: ¿choca, resulta o se suma a la primera?',
            { letras: ['1', '2', '3'], paras: [['Entrenó todo el mes;', '___', 'llegó de último.'], ['Llovió toda la noche,', '___', 'la cancha amaneció encharcada.'], ['Para dormir bien, apague el radio.', '___', 'cene temprano.']] }, [
              ['Entrenar mucho y llegar de último chocan: va una palabra que opone.', { luz: [0, 2], sello: { 1: 'pero' } }],
              ['La cancha mojada resulta de la lluvia: va «así que», que trae el resultado.', { luz: [3, 5], sello: { 4: 'así que' } }],
              ['Cenar temprano es otro consejo del mismo lado: va «además».', { luz: [6, 8], sello: { 7: 'además' } }],
              ['Cuidado: «porque» trae la causa y «así que», el resultado.', { luz: [3, 5] }],
              ['«La cancha se encharcó porque llovió»: ahora la causa va detrás.', { luz: [3, 5] }],
              ['«Por ejemplo» solo sirve si lo segundo es un caso de lo primero.', {}],
            ], 'Choca: pero, sin embargo. Resulta: así que, por eso. Suma: además. La causa va tras «porque».'),
          margen('Pon al margen el conector que une las dos ideas de cada renglón.',
            suelto(['Hubo trancón; ___, llegamos tarde.', 'Compre arroz; ___, traiga sal.', 'Hacía mucho frío; ___, salió sin saco.']), ['sin embargo', 'por eso', 'además'], [1, 2, 0],
            'Di primero si las dos ideas chocan, si una resulta de la otra o si se suman.', 'Llegar tarde resulta del trancón, la sal se suma y salir sin saco choca con el frío.')],
        ['Paso a paso: signos con oficio',
          mira('Cada **signo** hace un trabajo. Por ejemplo, el paréntesis agrega un dato y las comillas marcan palabras.',
            { paras: suelto(['La junta (elegida en enero) pidió más luz.', 'La empresa llamó «mejora» a subir el precio.', '«Volveré en diciembre», prometió Ana.']) }, [
              ['Los signos son marcas que organizan lo escrito.', {}],
              ['El paréntesis encierra una aclaración: un dato extra sobre la junta.', { luz: [0], nota: { 0: 'aclara' } }],
              ['Sin el paréntesis, la oración sigue completa.', { luz: [0] }],
              ['En «mejora», el autor repite la palabra de otro y duda de ella.', { luz: [1], nota: { 1: 'toma distancia' } }],
              ['Aquí las comillas citan: son las palabras exactas de Ana.', { luz: [2], nota: { 2: 'cita' } }],
              ['Ante unas comillas pregunta: ¿diría eso el autor con su propia voz?', { luz: [1, 2] }],
              ['Además, el punto cierra la idea y la coma marca una pausa corta.', {}],
            ], 'El paréntesis aclara; las comillas citan o toman distancia; el punto cierra la idea.'),
          margen('Pon al margen qué hacen el paréntesis o las comillas de cada oración.',
            suelto(['Don Beto vendió su «tesoro»: una olla abollada.', 'El pozo (que antes daba agua) está seco.', '«Nos vemos el lunes», dijo el profesor.']), ['aclara', 'toma distancia', 'cita palabras'], [1, 0, 2],
            'Mira si el signo agrega un dato, copia lo que alguien dijo o marca una palabra dudosa.', 'Una olla abollada es un dudoso tesoro; el paréntesis aclara y la tercera cita.')],
      ],
      'Más difícil: el sinónimo que no encaja': [
        ['Paso a paso: para qué está cada oración',
          mira('Ahora cada oración se mira por su **oficio**: ¿presenta un caso, dice para qué sirve algo, compara o aconseja?',
            { paras: suelto(['Rosalba, la tendera de la esquina, vende hielo.', 'Un termómetro sirve para saber si hay fiebre.', 'Desde que arreglaron la nevera, el queso no se daña.', 'Es mejor cerrar bien la puerta de la nevera.']) }, [
              ['Una persona precisa, con nombre y lugar: es un caso concreto.', { luz: [0], nota: { 0: 'un caso' } }],
              ['Concreto significa preciso: se puede señalar quién, dónde o cuándo.', { luz: [0] }],
              ['«Sirve para» dice la utilidad de una cosa.', { luz: [1], nota: { 1: 'para qué sirve' } }],
              ['«Desde que arreglaron» marca antes y ahora: es el resultado de un cambio.', { luz: [2], nota: { 2: 'resultado' } }],
              ['«Es mejor» recomienda qué hacer: es un consejo.', { luz: [3], nota: { 3: 'consejo' } }],
              ['Los verbos y las primeras palabras delatan el trabajo de cada oración.', {}],
            ], 'Caso: alguien preciso. Utilidad: para qué sirve. Resultado: antes y ahora. Consejo: qué hacer.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Lo recomendable es lavarse las manos antes de cocinar.', 'En la tienda de Joel, el lunes se agotó el hielo.', 'La brújula ayuda a encontrar el norte.', 'Tras la poda del árbol, entra más luz al salón.']),
            ['un caso preciso', 'para qué sirve', 'resultado de un cambio', 'un consejo'], [3, 0, 1, 2],
            'Una oración tiene otro oficio. Busca quién y cuándo, la utilidad, el antes y después o la recomendación.', 'Lavarse es consejo, la tienda es caso, la brújula tiene utilidad y la poda trae un resultado.')],
        ['Paso a paso: poner a prueba una apuesta',
          mira('Una **apuesta** es una idea que alguien supone. Se busca en el texto la oración que la **desmiente**.',
            { paras: suelto(['El municipio instaló un semáforo en la esquina.', 'El primer día algunos choferes se quejaron.', 'Un mes después, la fila de carros era más corta que antes.', 'Los peatones cruzan con más calma.']) }, [
              ['Alguien apuesta: «Con el semáforo, las filas serán más largas».', {}],
              ['Desmentir es mostrar con el texto que una idea es falsa.', {}],
              ['La queja de los choferes no mide las filas: no desmiente nada.', { luz: [1] }],
              ['La calma de los peatones es otro asunto: no habla de filas.', { luz: [3] }],
              ['La tercera habla de la fila misma y dice lo contrario: desmiente.', { luz: [2], sello: { 2: 'desmiente' } }],
              ['Busca la oración que trata exactamente de lo mismo que la apuesta.', { luz: [2] }],
            ], 'Desmiente la oración que habla justo de lo que la apuesta supone y afirma lo contrario.'),
          toca('Apuesta: «Sin tareas los viernes, los niños leerán menos». Subraya la oración que la **desmiente**.',
            suelto(['Los maestros dejaron de poner tareas los viernes.', 'Al principio, algunas familias dudaban.', 'Ahora los niños dedican más rato a leer que antes.', 'El viernes se celebra el día del deporte.']), [2],
            'Esa oración no dice cuánto leen. Busca la que habla de lectura.', 'La apuesta decía que leerían menos y el texto cuenta que ahora leen más.')],
        ['Paso a paso: tumbar opciones falsas',
          mira('Una opción falsa se tumba con **la oración que la desmiente**. Las trampas cambian un dato, un dueño o la fuerza.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['La banda del colegio ensaya los sábados.', 'La junta de padres compró los tambores nuevos.', 'A veces la banda toca en el parque.', 'La banda ensaya los domingos.', 'La rectora compró los tambores.', 'La banda siempre toca en el parque.']) }, [
              ['Toma la palabra clave de la opción y busca qué dice el texto sobre ella.', { luz: [3, 4, 5] }],
              ['La a cambia un dato: el texto dice sábados, no domingos.', { luz: [0, 3], nota: { 3: 'cambia el dato' } }],
              ['La b cambia de dueño: compró la junta, no la rectora.', { luz: [1, 4], nota: { 4: 'cambia quién' } }],
              ['La c cambia «a veces» por «siempre»: agranda lo dicho.', { luz: [2, 5], nota: { 5: 'agranda' } }],
              ['Cada opción cayó con una oración distinta del texto.', { luz: [0, 1, 2] }],
              ['Cuando haya cuatro, la que quede en pie es la que el texto sostiene.', {}],
            ], 'Cada opción falsa cae con una oración: mira si cambió el dato, el dueño o la fuerza.'),
          margen('«El parque tiene dos canchas. El alcalde prometió arreglar una en julio». Pon a cada opción su trampa.',
            suelto(['El alcalde prometió arreglar todas las canchas.', 'El parque tiene cinco canchas.', 'La junta prometió el arreglo.']), ['cambia el dato', 'cambia quién', 'agranda'], [2, 0, 1],
            'Compara cada opción con las dos oraciones: ¿cambió un número, una persona o la medida?', '«Todas» agranda, «cinco» cambia el dato y «la junta» cambia quién prometió.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con palabras y referencias',
        mira('Tres **errores** que se repiten: el nombre más cercano, el sentido más conocido y adivinar por el sonido.',
          { paras: [['Las tías trajeron un pastel con velas.', 'Todos lo probaron.'], ['El juez falló a favor de la vecina.'], ['Quiso ir; sin embargo, no pudo.']] }, [
            ['Error 1: tomar el nombre más cercano. «Lo» no son las velas: es el pastel.', { luz: [0, 1] }],
            ['Velas es femenino y plural; «lo» es masculino y singular.', { luz: [0, 1] }],
            ['Error 2: usar el sentido más conocido. Aquí «falló» es decidió, no se equivocó.', { luz: [2] }],
            ['Error 3: adivinar un conector por cómo suena.', { luz: [3] }],
            ['«Sin embargo» no habla de embargar o quitar bienes: significa «pero».', { luz: [3] }],
            ['El remedio es el mismo: probar la palabra dentro de su oración.', {}],
          ], 'No elijas por cercanía, por costumbre ni por sonido: prueba cada palabra en su oración.'),
        toca('«Los alumnos pusieron las sillas junto a los pupitres y después las barnizaron». Subraya a qué apunta **«las»**.',
          [['Los alumnos', 'pusieron', 'las sillas', 'junto a los pupitres', 'y después las barnizaron.']], [2],
          'No tomes lo más cercano: mira género y número.', '«Las» es femenino y plural: apunta a las sillas, no a los pupitres.', { quietos: [1, 4] })]],
    },
    practica: {
      'Desde cero: contexto y referente': ['lc-ritmo'],
      'Paso a paso: cambiar sin romper': ['lc-lupa'],
      'Paso a paso: descartar candidatos': ['lc-voces'],
      'Paso a paso: qué hace la segunda idea': ['lc-puente'],
      'Paso a paso: signos con oficio': ['lc-esquema'],
      'Errores comunes con palabras y referencias': ['lc-vineta'],
      'Paso a paso: poner a prueba una apuesta': ['lc-detective'],
    },
    cierre: 'La palabra se prueba en su oración, el referente por género, número y sentido, y toda opción falsa cae con el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-bases.js
// Lecciones muy detalladas del mundo «icf-sc-bases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para quien
// casi no sabe nada. Antes de cada ejercicio hay un ejemplo despacio con otros datos, cada capítulo termina en «tu turno» y los
// ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 30, c, 7) + K.t(78, y + 20, a, 's') + K.r(150, y, 182, 30, 'fn', 7) + K.t(241, y + 20, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });

  // ------------------------------------------------------------------------------------------------ lección 1: el tiempo
  // Raya del tiempo: v.m marcas [año, rótulo, 1 si va arriba]; v.k cuántas se ven; llave del año v.a al v.b con su rótulo v.d.
  const raya = (v, K) => {
    const X = a => 28 + (a - v.lo) / (v.hi - v.lo) * 284, Y = 112;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(16, Y, 324, Y, 'lm');
    for (let a = Math.ceil(v.lo / v.cada) * v.cada; a <= v.hi; a += v.cada) h += K.l(X(a), Y - 5, X(a), Y + 5, 'lm') + K.t(X(a), Y + 22, a, 's tm');
    if (v.d) h += K.l(X(v.a), 58, X(v.b), 58, 'lg') + K.l(X(v.a), 58, X(v.a), 68, 'lg') + K.l(X(v.b), 58, X(v.b), 68, 'lg') + K.t((X(v.a) + X(v.b)) / 2, 48, v.d, 's tg');
    v.m.slice(0, Math.round(v.k)).forEach(([a, r, arriba]) => { h += K.c(X(a), Y, 6, 'ff') + K.t(X(a), arriba ? Y - 20 : Y + 46, r, 's'); });
    return h;
  };
  const RA = o => ({ dib: raya, v: { t: '', m: [], k: 0, a: o.lo, b: o.lo, d: '', ...o }, alto: 176 });
  // Letras romanas en baldosas: v.l [letra, valor, clase].
  const romano = (v, K) => {
    const w = 60, x0 = 170 - v.l.length * w / 2;
    let h = K.t(170, 24, v.t || '', 'ta');
    v.l.forEach(([letra, val, cls], i) => { const x = x0 + i * w; h += K.f(Math.min(1, v.k - i), K.r(x + 4, 42, w - 8, 50, cls || 'fa', 8) + K.t(x + w / 2, 76, letra, 'B') + K.t(x + w / 2, 114, val, 's')); });
    return h + K.t(170, 150, v.r || '', 'b tg');
  };

  xpDetalla('icf-sc-bases-1', {
    antes: [
      ['Desde cero: hechos y fechas',
        xpMira('dibujo', 'Empecemos desde cero. La historia cuenta **hechos**, cosas que pasaron, y para ordenarlos mira su **fecha**.', TA([['hecho', 'algo que ya pasó'], ['año', 'doce meses seguidos'], ['fecha', 'cuándo pasó algo'], ['Constitución', 'ley principal de un país']]), [
          ['Un hecho es algo que ya pasó: tu nacimiento, una fiesta del barrio o una batalla.', { k: 1, on: 1 }],
          ['Un año son doce meses, de enero a diciembre. Cuando acaba, empieza otro.', { k: 2, on: 2 }],
          ['La fecha de un hecho dice cuándo ocurrió. En historia, muchas veces basta el año.', { k: 3, on: 3 }],
          ['Los años se numeran en fila a partir del año 1. En esta cuenta no hay año 0.', { on: 0, r: 'año 1, 2, 3… hasta hoy' }],
          ['Un hecho importante puede ser estrenar una Constitución: la ley principal de un país.', { k: 4, on: 4, r: '' }],
          ['Con las fechas podemos decir qué pasó primero y qué pasó después.', { on: 0, r: 'primero y después' }],
        ], 'Un hecho es algo que pasó y su fecha dice cuándo. Los años se cuentan en fila desde el año 1.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['se estrenó un puente', '«fue en 1944»', 'manda sobre las leyes'], ['un hecho', 'la fecha', 'la Constitución'], ['la fecha', 'la Constitución', 'un mapa', 'un hecho'], 'Una cosa es lo que ocurrió y otra, el momento en que ocurrió.'),
          'Hecho: lo que pasó. Fecha: cuándo. Constitución: la ley principal.')],
      ['Desde cero: antiguo y reciente',
        xpMira('dibujo', 'Dos palabras clave: algo **antiguo** pasó hace mucho; algo **reciente** pasó hace poco. El número del año lo delata.', RA({ lo: 1900, hi: 2000, cada: 20, m: [[1912, 'tienda', 1], [1968, 'colegio', 1]] }), [
          ['Esta raya representa el paso del tiempo: avanza de izquierda a derecha.', { t: 'el tiempo avanza' }],
          ['En 1912 abrió la primera tienda de un pueblo.', { k: 1, t: 'tienda: 1912' }],
          ['En 1968 abrió el colegio. El número 1968 es más grande que 1912.', { k: 2, t: 'colegio: 1968' }],
          ['Lo más antiguo es lo que tiene el número de año más pequeño.', { t: 'antiguo: número menor' }],
          ['Lo más reciente es lo que tiene el número de año más grande.', { t: 'reciente: número mayor' }],
          ['Entonces la tienda es más antigua y el colegio, más reciente.', { t: 'tienda antes que colegio' }],
        ], 'Año menor: más antiguo, a la izquierda. Año mayor: más reciente, a la derecha.'),
        xpHaz('fichas', 'Tres casas se construyeron en años distintos. Pon cada año donde va.', ficha(['la más antigua', 'la del medio', 'la más reciente'], ['1790', '1874', '1952'], ['1874', '1952', '1790'], 'Compara los números: el menor es el más antiguo.'),
          '1790 es el número menor y 1952, el mayor.')],
      ['Desde cero: leer números romanos',
        xpMira('dibujo', 'Los siglos se escriben con **números romanos**: letras que valen cantidades. Aquí bastan tres: **I**, **V** y **X**.', { dib: romano, v: { t: '', l: [['I', '1'], ['V', '5'], ['X', '10']], k: 0, r: '' }, alto: 170 }, [
          ['La I vale uno, la V vale cinco y la X vale diez.', { k: 3, t: 'tres letras' }],
          ['Si la letra menor va después, se suma: VII es 5 y 1 y 1.', { l: [['V', '5'], ['I', '1'], ['I', '1']], r: 'VII = 7', t: 'sumar' }],
          ['Si la I va antes de la V, se resta: IV es 5 menos 1.', { l: [['I', '−1', 'ff'], ['V', '5']], r: 'IV = 4', t: 'restar' }],
          ['Lo mismo con la X: IX es 10 menos 1, o sea 9.', { l: [['I', '−1', 'ff'], ['X', '10']], r: 'IX = 9' }],
          ['Para el 13 se pone una X y después tres I.', { l: [['X', '10'], ['I', '1'], ['I', '1'], ['I', '1']], k: 4, r: 'XIII = 13', t: 'sumar' }],
          ['Y XIX es una X seguida de IX: 10 más 9, o sea 19.', { l: [['X', '10'], ['I', '−1', 'ff'], ['X', '10']], k: 3, r: 'XIX = 19', t: 'sumar y restar' }],
        ], 'I es 1, V es 5 y X es 10. Una letra menor detrás suma; una I delante de V o X resta.'),
        xpHaz('fichas', 'Pon a cada número romano su valor.', ficha(['XIV', 'XVI', 'XII'], ['14', '16', '12'], ['16', '15', '12', '14', '17'], 'Mira dónde está la I: delante de la V resta; detrás, suma.'),
          'XIV es 10 más 4; XVI, 10 más 6; XII, 10 más 2.')],
    ],
    previo: {
      'El siglo de un año': [['Paso a paso: por qué se suma uno',
        xpMira('dibujo', 'Antes del truco, entendamos **de dónde sale**. Contemos los siglos desde el primero, de cien en cien.', TA([['años 1 a 100', 'siglo I'], ['101 a 200', 'siglo II'], ['201 a 300', 'siglo III'], ['301 a 400', 'siglo IV']]), [
          ['Los primeros cien años, del 1 al 100, forman el siglo I.', { k: 1, on: 1 }],
          ['En el año 150 ya pasó un siglo completo y vas en el segundo, el II.', { k: 2, on: 2, r: '150: pasó 1, vas en el 2' }],
          ['En el año 250 pasaron dos siglos completos: vas en el III.', { k: 3, on: 3, r: '250: pasaron 2, vas en el 3' }],
          ['En el año 350 pasaron tres completos: vas en el IV. Siempre uno más.', { k: 4, on: 4, r: '350: pasaron 3, vas en el 4' }],
          ['Es como la edad: con 15 años cumplidos estás viviendo tu año número 16.', { on: 0, r: 'completos + 1' }],
          ['En un año de tres cifras, la primera dice los siglos completos: 850 es del IX.', { r: '850: 8 + 1 = 9, siglo IX' }],
        ], 'Las primeras cifras cuentan los siglos completos y tú vas en el siguiente: por eso se suma uno.'),
        xpHaz('fichas', 'Pon a cada año de tres cifras su siglo.', ficha(['año 450', 'año 720', 'año 130'], ['V', 'VIII', 'II'], ['VIII', 'IV', 'II', 'V', 'VII', 'I'], 'La primera cifra son los siglos que ya pasaron. ¿En cuál vas?'),
          '4 + 1 = V, 7 + 1 = VIII y 1 + 1 = II.')]],
    },
    luego: {
      'Desde cero: año, década y siglo': [['Paso a paso: dónde empieza y dónde termina',
        xpMira('dibujo', 'Un siglo y una década son tramos con **primer año** y **último año**, y no empiezan igual. Veamos despacio.', RA({ lo: 1200, hi: 1300, cada: 20, m: [[1201, 'empieza', 1], [1300, 'termina', 1]] }), [
          ['El siglo I empezó en el año 1 y terminó en el 100.', { t: 'siglo I: del 1 al 100' }],
          ['El siglo XIII empieza en 1201: un año que termina en 01.', { k: 1, t: 'siglo XIII' }],
          ['Y termina cien años después, en 1300: un año que termina en 00.', { k: 2, a: 1201, b: 1300, d: 'cien años' }],
          ['La década va distinto: la de 1240 empieza en 1240 y termina en 1249.', { a: 1240, b: 1249, d: 'década de 1240', t: 'década de 1240' }],
          ['Cuenta con los dedos desde 1240 hasta 1249: son diez años justos.', { t: '1240 a 1249: diez años' }],
          ['El año 1250 ya abre la década siguiente.', { a: 1250, b: 1259, d: 'década de 1250', t: 'la siguiente' }],
        ], 'Siglo: del año terminado en 01 al terminado en 00. Década: del terminado en 0 al terminado en 9.'),
        xpHaz('fichas', 'Completa cada tramo de tiempo.', ficha(['el siglo XII', 'la década de 1780', 'duración de un siglo'], ['1101 a 1200', '1780 a 1789', '100 años'], ['1780 a 1789', '1100 a 1199', '100 años', '1101 a 1200', '1780 a 1790'], 'El siglo empieza en 01; la década empieza en 0 y acaba en 9.'),
          'Siglo XII: 1101 a 1200. Década de 1780: 1780 a 1789.')]],
      'El siglo de un año': [['Paso a paso: tres años, tres siglos',
        xpMira('dibujo', 'Hagamos el truco con **tres años**, sin prisa: tapa las dos últimas cifras, suma uno y escribe en romanos.', TA([['1273', '?'], ['1645', '?'], ['1688', '?']], { k: 3 }), [
          ['Año 1273. Primero tapa las dos últimas cifras: queda 12.', { on: 1, f: [['1273', 'queda 12'], ['1645', '?'], ['1688', '?']] }],
          ['A 12 se le suma 1 y da 13. En romanos: siglo XIII.', { f: [['1273', '12 + 1: siglo XIII'], ['1645', '?'], ['1688', '?']] }],
          ['Año 1645: quedan 16; más 1 son 17. Es del siglo XVII.', { on: 2, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '?']] }],
          ['Año 1688: también quedan 16. Cae en el mismo siglo que 1645.', { on: 3, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '16 + 1: siglo XVII']] }],
          ['Dos años distintos pueden compartir siglo: cada siglo guarda cien años.', { on: 0, r: 'varios años, un mismo siglo' }],
        ], 'Dos primeras cifras, más uno, en romanos. Años distintos pueden caer en el mismo siglo.'),
        xpHaz('fichas', 'Pon a cada año su siglo.', ficha(['año 1362', 'año 1534', 'año 1127'], ['XIV', 'XVI', 'XII'], ['XVI', 'XI', 'XII', 'XIII', 'XIV', 'XV'], 'Tapa las dos últimas cifras y suma uno a lo que queda.'),
          '13 + 1 = XIV, 15 + 1 = XVI y 11 + 1 = XII.')]],
      'Cuánto tiempo pasó': [['Paso a paso: restar años sin enredarse',
        xpMira('dibujo', 'Restar es hallar **cuánto falta** para ir de un número a otro. Con años se puede hacer por **saltos**.', RA({ lo: 1860, hi: 1940, cada: 20, m: [[1876, 'puente', 0], [1913, 'tren', 0]] }), [
          ['Un puente se hizo en 1876 y el tren llegó en 1913.', { k: 2, t: '¿cuántos años pasaron?' }],
          ['Primer salto: de 1876 hasta 1900. Son 24 años.', { a: 1876, b: 1900, d: '24 años', t: 'primer salto' }],
          ['Segundo salto: de 1900 hasta 1913. Son 13 años.', { a: 1900, b: 1913, d: '13 años', t: 'segundo salto' }],
          ['Sumamos los dos saltos: 24 más 13 son 37 años.', { a: 1876, b: 1913, d: '37 años', t: '24 + 13 = 37' }],
          ['Es lo mismo que restar 1913 menos 1876: el año reciente va primero.', { t: '1913 − 1876 = 37' }],
          ['Si solo te dan una década, la de 1910, el resultado es aproximado: unos 40 años.', { b: 1915, d: 'unos 40 años', t: 'con una década: aproximado' }],
        ], 'Resta el año antiguo al reciente. Si te enredas, salta hasta el año redondo y suma los saltos.'),
        xpHaz('fichas', 'Haz los saltos y pon cuántos años pasaron.', ficha(['de 1887 a 1904', 'de 1790 a 1806', 'de 1668 a 1700'], ['17 años', '16 años', '32 años'], ['16 años', '27 años', '32 años', '17 años', '42 años'], 'Salta primero hasta el año terminado en 00 y luego lo que falte.'),
          '13 + 4 = 17, 10 + 6 = 16 y de 1668 a 1700 hay 32.')]],
      'La línea de tiempo': [['Paso a paso: ordenar años y décadas',
        xpMira('dibujo', 'Un texto no siempre cuenta los hechos en orden. Para armar la línea, busca la **fecha** de cada uno y ubícalo.', RA({ lo: 1800, hi: 1900, cada: 20, m: [[1847, 'imprenta', 1], [1825, 'escuela', 0], [1862, 'molino', 0], [1884, 'puerto', 1]] }), [
          ['La imprenta llegó en 1847. La marcamos en la raya.', { k: 1, t: 'imprenta: 1847' }],
          ['La escuela es «de la década de 1820»: va entre 1820 y 1829.', { k: 2, a: 1820, b: 1829, d: 'años 20', t: 'va antes de la imprenta' }],
          ['«Los años 20» es otra forma de nombrar la década, aquí la de 1820.', { t: 'años 20 = década de 1820' }],
          ['El molino es de 1862: queda después de la imprenta.', { k: 3, d: '', t: 'molino: 1862' }],
          ['El puerto es de la década de 1880: queda de último.', { k: 4, a: 1880, b: 1889, d: 'años 80', t: 'puerto: década de 1880' }],
          ['Orden final, de izquierda a derecha: escuela, imprenta, molino y puerto.', { d: '', t: 'del más antiguo al más reciente' }],
        ], 'Anota la fecha de cada hecho; una década ocupa su tramo. Luego ordena de menor a mayor.'),
        xpHaz('fichas', 'Ordena: la fuente es de 1858, el estadio de la década de 1870 y el hospital de 1834.', ficha(['primero', 'segundo', 'tercero'], ['el hospital', 'la fuente', 'el estadio'], ['la fuente', 'el estadio', 'el hospital'], 'Ubica cada fecha: el número menor va primero.'),
          '1834, luego 1858 y al final la década de 1870.')],
      ['Las épocas de la historia de Colombia',
        xpMira('dibujo', 'Los historiadores parten el tiempo en **épocas** o **periodos**: tramos largos que tienen algo en común y un nombre.', TA([['antes de 1500', 'pueblos originarios'], ['hacia 1500 a 1550', 'la Conquista'], ['hacia 1550 a 1810', 'la Colonia'], ['1810 a 1819', 'la Independencia'], ['después de 1819', 'la República']], { al: 34 }), [
          ['Antes de 1500 aquí vivían pueblos originarios, como los muiscas y los taironas.', { k: 1, on: 1 }],
          ['Al llegar los españoles vino la Conquista: se tomaron estas tierras por la fuerza.', { k: 2, on: 2 }],
          ['Después vino la Colonia: España gobernó estas tierras hasta comienzos del siglo XIX.', { k: 3, on: 3 }],
          ['La Independencia fue la lucha para dejar de depender de España.', { k: 4, on: 4 }],
          ['Luego el país empezó a gobernarse por sí mismo: la República, que llega hasta hoy.', { k: 5, on: 5 }],
          ['«Hacia» avisa que el año es aproximado: las épocas no cambian en un solo día.', { on: 0, r: 'hacia = más o menos' }],
          ['Un hecho también se ubica por su siglo: algo de 1946 es del siglo XX.', { r: '1946: siglo XX' }],
        ], 'Conquista, Colonia, Independencia y República. El año de un hecho dice en qué época cae.'),
        xpHaz('fichas', '¿De qué periodo es cada hecho? Un virreinato era una gran región que España gobernaba por medio de un virrey.', ficha(['virreinato, 1717', 'Pantano de Vargas, 1819', 'voto femenino, 1957'], ['la Colonia', 'la Independencia', 'el siglo XX'], ['el siglo XX', 'la Colonia', 'la Conquista', 'la Independencia'], 'Busca en qué tramo de años cae cada fecha.'),
          '1717 es de la Colonia, la batalla de 1819 de la Independencia y 1957 del siglo XX.')]],
      'Más difícil: los años que terminan en 00': [['Paso a paso: desmentir una fecha',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba que una afirmación es falsa. La prueba es una oración que choca con ella.', { paras: [['«El siglo XX empezó en 1900».'], ['El año 1900 fue el último del siglo XIX.', 'Una escuela del pueblo abrió ese año.', 'El calendario siguió su marcha.']] }, [
          ['Alguien apuesta esto. Primero entiende bien qué está afirmando.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Asegura que 1900 fue el primer año del siglo XX.', { luz: [0] }],
          ['La primera oración de abajo dice que 1900 fue el último año del siglo XIX.', { luz: [1] }],
          ['Un año no puede cerrar el XIX y abrir el XX a la vez: esa es la prueba.', { luz: [1], nota: { 1: 'la prueba' } }],
          ['La de la escuela habla de 1900, pero no dice cuándo empieza el siglo.', { luz: [2] }],
          ['Repetir el mismo año no basta: la prueba tiene que contradecir la apuesta.', { luz: [1] }],
        ], 'Para desmentir, busca la oración que no puede ser cierta al mismo tiempo que la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «la década de 1850 terminó en 1860». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['La década de 1850 trajo un camino nuevo.'], ['Esa década va de 1850 a 1859.'], ['En 1860 se abrió una droguería.']], pista: 'Busca la oración que dice cuál fue el último año de la década.' },
          'Si la década va hasta 1859, no pudo terminar en 1860.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Sobre un texto, una frase puede estar **escrita**, **deducirse** de lo escrito o no tener de dónde salir.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El teatro del pueblo abrió en 1904.'], ['El mercado cubierto abrió en 1932.'], ['El teatro abrió en 1904.'], ['El teatro es más antiguo que el mercado.'], ['El teatro es más bonito que el mercado.']] }, [
          ['Arriba está el texto, marcado con T. Abajo hay tres frases para revisar.', { luz: [0, 1] }],
          ['La a repite lo que está escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de comparar 1904 con 1932.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['Deducir es sacar algo seguro a partir de lo escrito: comparando o restando.', { luz: [3] }],
          ['La c habla de belleza y el texto no dice nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['Restar también es deducir: entre las dos aperturas pasaron 28 años.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de comparar o restar. No está: no hay de dónde sacarlo.'),
        xpHaz('hoja', 'Texto: «El faro se encendió en 1866 y el muelle se terminó en 1890». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['El faro es más antiguo que el muelle.'], ['El faro era el más alto de la costa.'], ['El muelle se terminó en 1890.']], pista: 'Primero busca la frase que está escrita tal cual; luego, la que sale de comparar.' },
          'Comparar los años permite deducir; la altura no aparece; lo del muelle está escrito.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». La pregunta trae varias opciones que cumplen y una sola que **no**: esa se elige.', { letras: ['?', 'a', 'b', 'c', 'd'], paras: [['En el siglo XIX pasó todo esto, EXCEPTO:'], ['La Constitución de Cúcuta, en 1821.'], ['La ley que acabó con la esclavitud, en 1851.'], ['La fundación de Santa Marta, en 1525.'], ['El ferrocarril de Panamá, en 1855.']] }, [
          ['Lee la pregunta: pide lo que NO ocurrió en el siglo XIX.', { luz: [0] }],
          ['La a es de 1821: 18 más 1, siglo XIX. Esta sí cumple.', { luz: [1], nota: { 1: 'sí' } }],
          ['La b es de 1851 y la d de 1855: también son del XIX.', { luz: [2, 4], nota: { 2: 'sí', 4: 'sí' } }],
          ['La c es de 1525: 15 más 1, siglo XVI. No es del XIX.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que no cumple, la c. La llamamos la intrusa.', { luz: [3] }],
          ['Antes de marcar, relee: ¿piden la que cumple o la que no?', { luz: [0] }],
        ], 'Con EXCEPTO, revisa cada opción con su año y elige la única que no cumple.'),
        xpHaz('hoja', 'En la década de 1840 pasó todo esto, **excepto** una cosa. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Abrió una droguería en 1842.'], ['Se pintó el puente en 1847.'], ['Nació la banda de música en 1852.'], ['Se sembró una ceiba en 1840.']], pista: 'La década va de un año terminado en 0 a uno terminado en 9.' },
          '1852 ya es de la década de 1850.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira los **cuatro errores** más comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['1750: siglo XVII', '1750: siglo XVIII', 'ff'], ['1800: siglo XIX', '1800: siglo XVIII', 'ff'], ['década 1870 a 1880', 'década 1870 a 1879', 'ff'], ['1840 − 1905', '1905 − 1840 = 65', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: quedarse con las dos primeras cifras. A 17 le falta sumar uno.', { k: 1 }],
          ['Error dos: sumar uno a un año terminado en 00. El 1800 cierra el XVIII.', { k: 2 }],
          ['Error tres: alargar la década. La de 1870 acaba en 1879.', { k: 3 }],
          ['Error cuatro: restar al revés. El año reciente va primero.', { k: 4 }],
          ['Antes de marcar, revisa las cifras, el 00, la década y la resta.', { r: 'revisa antes de marcar' }],
        ], 'Suma uno, cuida los años en 00, cierra la década en 9 y resta el antiguo al reciente.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['1620 es del siglo XVI.'], ['La década de 1710 llega hasta 1720.'], ['1600 es del siglo XVI.'], ['De 1855 a 1870 pasaron 25 años.']], pista: 'Revisa una por una: la suma, la década, el año en 00 y la resta.' },
          '1600 termina en 00: es el último año del siglo XVI.')]],
    },
    practica: {
      'Paso a paso: dónde empieza y dónde termina': ['ajusta-alcance'],
      'Paso a paso: tres años, tres siglos': ['genero-o-cita'],
      'Paso a paso: ordenar años y décadas': ['pasos-del-proceso'],
      'Las épocas de la historia de Colombia': ['linea-vida'],
      'Paso a paso: desmentir una fecha': ['comprueba-apuesta'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
    },
    cierre: 'Fechas, números romanos, décadas, siglos, restas, líneas de tiempo, épocas de Colombia y cómo comprobarlo en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el mapa
  // El salón visto desde arriba (v.c = 0) o una costa (v.c = 1).
  const salon = (v, K) => {
    let h = '';
    const k = Math.round(v.k);
    if (v.c < 0.5) {
      if (k >= 1) h += K.r(60, 14, 220, 150, 'fn', 4) + K.r(272, 106, 10, 34, 'ff', 2) + K.t(310, 128, 'puerta', 's');
      if (k >= 2) h += K.r(110, 22, 120, 9, 'fa', 2) + K.t(170, 50, 'tablero', 's');
      if (k >= 3) { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) h += K.r(92 + i * 62, 66 + j * 34, 32, 20, 'fg', 4); h += K.t(170, 146, 'pupitres', 's'); }
    } else h = K.r(30, 14, 140, 140, 'fa', 4) + K.r(170, 14, 140, 140, 'fo', 4) + K.l(170, 14, 170, 154, 'lg gr') + K.t(100, 88, 'mar') + K.t(240, 88, 'tierra') + K.t(170, 172, 'la costa', 'tg');
    return h + K.t(170, 194, v.r || '', 'ta');
  };
  // Plano de un pueblo: v.p cuántos lugares se ven; v.on lugar resaltado.
  const LUGARES = [[150, 100, 'plaza'], [150, 36, 'escuela'], [252, 100, 'mercado'], [56, 100, 'parque'], [150, 156, 'hospital'], [252, 40, 'biblioteca']];
  const plano = (v, K) => {
    let h = K.r(8, 6, 324, 190, 'fn', 10);
    LUGARES.forEach(([x, y, t], i) => { h += K.f(Math.min(1, v.p - i), K.c(x, y, 9, Math.round(v.on) === i + 1 ? 'fo' : 'fa') + K.t(x, y + 25, t, 's')); });
    return h + K.l(300, 142, 300, 170, 'lg') + K.l(286, 156, 314, 156, 'lg') + K.t(300, 138, 'N', 's tg') + K.t(300, 186, 'S', 's tm') + K.t(321, 161, 'E', 's tm') + K.t(278, 161, 'O', 's tm');
  };
  // Cuadro de convenciones: v.k cuántas filas; v.on la resaltada.
  const leyenda = (v, K) => {
    let h = K.t(170, 22, 'Convenciones', 'ta');
    ['ciudad', 'capital', 'río', 'carretera', 'frontera'].forEach((t, i) => {
      const y = 46 + i * 32;
      const s = [K.c(80, y, 7, 'fg'),
        K.p([[80, y - 11], [83, y - 3], [91, y - 3], [85, y + 2], [87, y + 10], [80, y + 5], [73, y + 10], [75, y + 2], [69, y - 3], [77, y - 3]], 'ff'),
        K.pl([[56, y + 3], [68, y - 5], [82, y + 4], [94, y - 4], [106, y + 2]], 'la gr'),
        K.l(56, y, 106, y, 'lf gr'),
        K.l(56, y, 70, y, 'lg gr') + K.l(76, y, 90, y, 'lg gr') + K.l(96, y, 106, y, 'lg gr')][i];
      h += K.f(Math.min(1, v.k - i), K.r(40, y - 14, 260, 28, Math.round(v.on) === i + 1 ? 'fo' : 'fn', 7) + s + K.t(140, y + 5, t, '', 'start'));
    });
    return h + K.t(170, 212, v.r || '', 'tg');
  };
  // Regla sobre el mapa: v.cm centímetros medidos con la escala 1 cm = 40 km.
  const medida = (v, K) => {
    const X = i => 26 + i * 36, cm = Math.round(v.cm);
    let h = K.t(170, 20, v.t || '', 'ta') + K.c(X(0), 54, 7, 'ff') + K.t(X(0), 40, 'A', 's');
    if (v.cm > 0.05) h += K.l(X(0), 54, X(v.cm), 54, 'la gr') + K.c(X(v.cm), 54, 7, 'ff') + K.t(X(v.cm), 40, 'B', 's');
    h += K.r(18, 70, 304, 28, 'fg', 4);
    for (let i = 0; i <= 8; i++) h += K.l(X(i), 70, X(i), 78, 'lm') + K.t(X(i), 93, i, 's');
    for (let i = 1; i <= cm; i++) h += K.t(X(i), 118, i * 40, 's ta');
    return h + K.t(170, 138, 'arriba: cm · abajo: km', 's tm') + K.t(170, 166, v.r || '', 'b tg');
  };
  // Esquema de vecinos de Colombia, sin escala: v.m muestra los mares; v.k cuántos países.
  const vecinos = (v, K) => {
    const caja = (x, y, w, t, c) => K.r(x - w / 2, y - 13, w, 26, c, 8) + K.t(x, y + 5, t, 's');
    let h = caja(170, 104, 104, 'Colombia', 'fo');
    h += K.f(v.m, caja(172, 28, 104, 'mar Caribe', 'fa') + caja(52, 104, 90, 'o. Pacífico', 'fa'));
    [[56, 52, 76, 'Panamá'], [284, 76, 88, 'Venezuela'], [280, 146, 72, 'Brasil'], [172, 176, 64, 'Perú'], [62, 156, 78, 'Ecuador']].forEach(([x, y, w, t], i) => { h += K.f(Math.min(1, v.k - i), caja(x, y, w, t, 'fg')); });
    return h + K.t(170, 212, v.r || '', 'ta');
  };

  xpDetalla('icf-sc-bases-2', {
    antes: [
      ['Desde cero: mirar desde arriba',
        xpMira('dibujo', 'Empecemos desde cero. Para entender un mapa, primero aprende a **mirar un lugar desde arriba**.', { dib: salon, v: { k: 0, c: 0, r: '' }, alto: 204 }, [
          ['Imagina tu salón visto desde el techo, como lo vería una mosca.', { k: 1, r: 'visto desde arriba' }],
          ['El tablero se ve como una raya delgada junto a una pared.', { k: 2 }],
          ['Cada pupitre se ve como un cuadrito. El orden de las cosas se conserva.', { k: 3, r: 'pequeño, pero en orden' }],
          ['Un territorio es una porción de tierra con sus aguas: un barrio o un país.', { r: 'territorio' }],
          ['La costa es la orilla donde la tierra se encuentra con el mar.', { c: 1, r: '' }],
          ['Dibujar un territorio desde arriba y en pequeño es hacer un mapa.', { r: 'eso es un mapa' }],
        ], 'Un mapa es un territorio visto desde arriba y dibujado más pequeño, sin perder el orden de las cosas.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['el suelo de tu barrio', 'donde llegan las olas', 'tu barrio en un papel'], ['territorio', 'costa', 'mapa'], ['costa', 'mapa', 'tablero', 'territorio'], 'Una palabra es el lugar real, otra su orilla y otra el dibujo.'),
          'Territorio: la tierra real. Costa: su orilla con el mar. Mapa: el dibujo.')],
    ],
    luego: {
      'Desde cero: qué es un mapa': [['Paso a paso: el título del mapa',
        xpMira('dibujo', 'El **título** es la frase que dice de qué trata el mapa. El mismo país puede tener muchos mapas distintos.', TA([['Ríos', 'por dónde corre el agua'], ['Vías', 'carreteras para viajar'], ['Población', 'dónde vive la gente'], ['Relieve', 'montañas y llanuras']], { t: 'título y para qué sirve' }), [
          ['Un mapa de ríos muestra por dónde corre el agua.', { k: 1, on: 1 }],
          ['Un mapa de vías muestra las carreteras: sirve para planear un viaje.', { k: 2, on: 2 }],
          ['Un mapa de población muestra dónde vive mucha gente y dónde poca.', { k: 3, on: 3 }],
          ['Un mapa de relieve muestra la forma del suelo: montañas y llanuras.', { k: 4, on: 4 }],
          ['Si buscas carreteras en un mapa de ríos, no las vas a encontrar.', { on: 0, r: 'cada mapa escoge qué mostrar' }],
          ['Por eso el título se lee antes que cualquier otra cosa.', { r: 'primero, el título' }],
        ], 'El título avisa qué muestra el mapa: así sabes si te sirve para tu pregunta.'),
        xpHaz('fichas', 'Pon el mapa que escogerías para cada pregunta.', ficha(['quieres ir a pescar', 'vas a viajar en bus', 'cuentas habitantes'], ['Ríos', 'Vías', 'Población'], ['Vías', 'Relieve', 'Población', 'Ríos'], 'Piensa qué dibuja cada mapa. Uno de los cuatro no se usa.'),
          'Para pescar, ríos; para el bus, vías; para los habitantes, población.')]],
      'Los puntos cardinales': [['Paso a paso: orientarse en un pueblo',
        xpMira('dibujo', 'Probemos la rosa en un **plano**, el mapa de un lugar pequeño. Hay que decir **desde dónde** se mira: aquí, desde la plaza.', { dib: plano, v: { p: 0, on: 0 }, alto: 200 }, [
          ['La plaza está en el centro. La rosa dice que el norte está arriba.', { p: 1, on: 1 }],
          ['La escuela está arriba de la plaza: queda al norte.', { p: 2, on: 2 }],
          ['El mercado está a la derecha: al oriente, el lado por donde sale el Sol.', { p: 3, on: 3 }],
          ['El parque está a la izquierda: al occidente, por donde el Sol se oculta.', { p: 4, on: 4 }],
          ['El hospital está abajo de la plaza: queda al sur.', { p: 5, on: 5 }],
          ['La biblioteca está arriba y a la derecha: queda al nororiente.', { p: 6, on: 6 }],
        ], 'Fija desde dónde miras: arriba norte, abajo sur, derecha oriente e izquierda occidente.'),
        xpHaz('dibujo', 'Mirando desde la plaza, arrastra el punto a un lugar que quede al **suroccidente**.', { dib: plano, v: { p: 6, on: 0, x: 200, y: 72 }, alto: 200,
          cumple: v => v.x <= 120 && v.y >= 128, sol: { x: 80, y: 160 },
          manijas: [{ k: ['x', 'y'], min: [20, 18], max: [320, 184], paso: [2, 2], r: 12, en: v => [v.x, v.y], de: (a, b) => [a, b] }],
          dice: v => (v.x <= 120 && v.y >= 128 ? 'Está al suroccidente.' : 'Sur y occidente a la vez: combina las dos direcciones.'), pista: 'El sur está abajo y el occidente, a la izquierda.' },
          'Suroccidente es abajo y a la izquierda de la plaza.')]],
      'Colombia en el mapa': [['Paso a paso: costas y fronteras',
        xpMira('dibujo', 'Un país **limita** con lo que lo toca: con el mar tiene **costa** y con otro país, **frontera**. Veamos uno por uno.', { dib: vecinos, v: { m: 0, k: 0, r: '' }, alto: 222 }, [
          ['Este esquema no tiene escala: solo muestra qué hay a cada lado.', { r: 'esquema sin escala' }],
          ['Al norte está el mar Caribe y al occidente, el océano Pacífico.', { m: 1, r: 'dos mares' }],
          ['Fronteras de tierra: Panamá al noroccidente y Venezuela al oriente.', { k: 2, r: 'dos vecinos' }],
          ['Siguen Brasil al suroriente y Perú al sur.', { k: 4, r: 'cuatro vecinos' }],
          ['Y Ecuador al suroccidente. Por tierra son cinco vecinos en total.', { k: 5, r: 'cinco vecinos por tierra' }],
          ['Los mares no se cuentan como países: allí el país tiene costas.', { r: 'costas y fronteras' }],
          ['Una pregunta con EXCEPTO pide la intrusa: el país que no está en la lista.', { r: 'EXCEPTO: el que no está' }],
        ], 'Dos mares dan las costas; Panamá, Venezuela, Brasil, Perú y Ecuador, las fronteras de tierra.'),
        xpHaz('hoja', 'Todos estos limitan por tierra con Colombia, **excepto** uno. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Perú'], ['Ecuador'], ['Argentina'], ['Venezuela']], pista: 'Repasa los cinco vecinos, empezando por el noroccidente.' },
          'Argentina está lejos, en el sur del continente.')]],
      'Regiones y departamentos': [['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre lugares, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La Loma queda a la orilla de un río.'], ['Por ese río pasan lanchas todo el año.'], ['A La Loma se puede llegar en lancha.'], ['La Loma está junto a un río.'], ['La Loma es un pueblo muy grande.']] }, [
          ['Leemos el texto, marcado con T, y luego revisamos tres frases.', { luz: [0, 1] }],
          ['La b está escrita casi igual: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
          ['La a no está escrita, pero sale de juntar dos datos: río y lanchas.', { luz: [0, 1, 2], nota: { 2: 'se deduce' } }],
          ['Deducir es llegar a algo seguro uniendo lo escrito, sin inventar datos.', { luz: [2] }],
          ['La c habla del tamaño y nadie lo menciona: no está.', { luz: [4], nota: { 4: 'no está' } }],
          ['Que algo pueda ser verdad en la vida real no significa que el texto lo diga.', { luz: [4] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir datos del texto. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «Sol Alto está en la montaña, a 2 900 metros de altura, y allí hace frío». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 0, 1], paras: [['Sol Alto tiene mil habitantes.'], ['En Sol Alto hace frío.'], ['Para ir de la playa a Sol Alto hay que subir.']], pista: 'Busca primero la frase escrita; luego, la que sale de pensar en la altura.' },
          'El frío está escrito, la subida se deduce de la altura y de los habitantes no se dice nada.')],
      ['Casi siempre no es siempre',
        xpMira('hoja', 'Una frase puede sonar igual al texto y decir **otra cosa**. Vigila palabras como «todos», «siempre», «casi» y «algunos».', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la costa casi siempre hace calor.'], ['Algunas ciudades del país tienen puerto.'], ['En la costa siempre hace calor.'], ['Todas las ciudades del país tienen puerto.'], ['Hay ciudades del país con puerto.']] }, [
          ['«Siempre» no deja excepciones; «casi siempre» sí deja algunas.', { luz: [0] }],
          ['La a borró el «casi»: dice más de lo que dice el texto.', { luz: [0, 2], nota: { 2: 'no lo dice' } }],
          ['«Algunas» es una parte. La b la cambió por «todas»: exagera.', { luz: [1, 3], nota: { 3: 'exagera' } }],
          ['La c usa otras palabras, pero dice lo mismo que el texto.', { luz: [1, 4], nota: { 4: 'lo dice' } }],
          ['Hay frases que suenan ciertas y el texto ni las menciona: tampoco cuentan.', { luz: [] }],
          ['La prueba es señalar con el dedo la oración del texto que respalda la frase.', { luz: [1] }],
        ], 'Compara palabra por palabra: «todos» y «siempre» dicen más que «algunos» y «casi siempre».'),
        xpHaz('hoja', 'El texto dice: «Muchos pueblos del Llano crían ganado». Toca la frase que **sí** dice lo mismo.', { modo: 'toca', meta: [1], paras: [['Todos los pueblos del Llano crían ganado.'], ['Bastantes pueblos llaneros crían ganado.'], ['Solo en el Llano se cría ganado.'], ['El mejor ganado es el del Llano.']], pista: '«Muchos» no es «todos» ni «solo», y tampoco compara calidades.' },
          '«Bastantes» conserva la idea de «muchos».')]],
      'Más difícil: dónde queda una cosa respecto a otra': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['sumar la escala', 'se multiplica', 'ff'], ['derecha: occidente', 'derecha: oriente', 'ff'], ['región = depto.', 'son divisiones distintas', 'ff'], ['adivinar símbolos', 'leer las convenciones', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: sumar centímetros y kilómetros. Con la escala se multiplica.', { k: 1 }],
          ['Error dos: cruzar los lados. Con el norte arriba, la derecha es oriente.', { k: 2 }],
          ['Error tres: confundir región natural con departamento, que se abrevia «depto.».', { k: 3 }],
          ['Error cuatro: adivinar un símbolo sin mirar las convenciones.', { k: 4 }],
          ['Y recuerda mirar desde qué lugar te preguntan la dirección.', { r: '¿desde dónde miras?' }],
        ], 'Multiplica con la escala, cuida oriente y occidente, distingue las divisiones y lee las convenciones.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['Con 1 cm = 60 km, 2 cm son 62 km.'], ['Con el norte arriba, la izquierda es el oriente.'], ['El Meta es una región natural, no un departamento.'], ['Con el norte arriba, abajo queda el sur.']], pista: 'Revisa la escala, los lados y las dos clases de división.' },
          'Abajo es el sur. Las otras suman la escala, cruzan los lados o confunden las divisiones.')]],
    },
    previo: {
      'Colombia en el mapa': [['Las convenciones, el idioma del mapa',
        xpMira('dibujo', 'Un **símbolo** es un dibujito que representa algo. Las **convenciones** son el cuadro que dice qué es cada símbolo.', { dib: leyenda, v: { k: 0, on: 0, r: '' }, alto: 222 }, [
          ['En este mapa, un punto representa una ciudad.', { k: 1, on: 1 }],
          ['Una estrella marca la capital, la ciudad donde está el gobierno.', { k: 2, on: 2 }],
          ['Una línea azul que serpentea es un río.', { k: 3, on: 3 }],
          ['Una línea naranja es una carretera.', { k: 4, on: 4 }],
          ['La raya cortada es una frontera: donde termina un país y empieza otro.', { k: 5, on: 5 }],
          ['Cada mapa escoge sus símbolos: por eso se lee su cuadro antes de adivinar.', { on: 0, r: 'lee el cuadro de ese mapa' }],
        ], 'Las convenciones explican los símbolos de ese mapa. Léelas antes de interpretar un dibujo.'),
        xpHaz('fichas', 'Otro mapa usa: ▲ montaña, ✚ hospital, ■ colegio y ● pueblo. Pon el símbolo que buscarías.', ficha(['necesitas un médico', 'vas a clase', 'quieres escalar'], ['✚', '■', '▲'], ['■', '▲', '●', '✚'], 'Relee la lista de símbolos que usa este mapa.'),
          'Hospital ✚, colegio ■ y montaña ▲.')],
      ['Paso a paso: medir con la escala',
        xpMira('dibujo', 'La **escala** dice cuánto mide de verdad cada **centímetro** (cm) del mapa. La distancia real se da en **kilómetros** (km).', { dib: medida, v: { cm: 0, t: '', r: '' }, alto: 178 }, [
          ['Un kilómetro son mil metros. En este mapa, un centímetro vale 40.', { t: 'escala: 1 cm = 40 km' }],
          ['De A hasta B hay un centímetro: 40 kilómetros reales. El punto · se lee «por».', { cm: 1, r: '1 · 40 = 40 km' }],
          ['Con dos centímetros hay dos tramos de 40: 80 kilómetros.', { cm: 2, r: '2 · 40 = 80 km' }],
          ['Con siete centímetros hay siete tramos de 40: 280 kilómetros.', { cm: 7, r: '7 · 40 = 280 km' }],
          ['Multiplicar es eso: repetir el 40 tantas veces como centímetros midas.', { t: 'centímetros · kilómetros' }],
          ['Sumar no sirve: 7 más 40 da 47, y esa no es la distancia.', { r: 'no es 7 + 40' }],
          ['La escala mide en línea recta; por carretera el camino suele ser más largo.', { r: '280 km en línea recta' }],
        ], 'Distancia real = centímetros del mapa por los kilómetros que vale cada uno. Se multiplica.'),
        xpHaz('fichas', 'Ahora la escala es **1 cm = 30 km**. Pon la distancia real de cada medida.', ficha(['2 cm en el mapa', '7 cm en el mapa', '9 cm en el mapa'], ['60 km', '210 km', '270 km'], ['39 km', '210 km', '270 km', '32 km', '60 km'], 'Repite el 30 tantas veces como centímetros haya.'),
          '2 · 30 = 60, 7 · 30 = 210 y 9 · 30 = 270.')],
      ['Cuatro pasos para leer un mapa',
        xpMira('dibujo', 'Ya conoces las cuatro ayudas. Úsalas **en este orden** antes de responder cualquier pregunta sobre un mapa.', TA([['1. título: ¿qué muestra?'], ['2. orientación: ¿dónde está el norte?'], ['3. convenciones: ¿qué es cada símbolo?'], ['4. escala: ¿cuánto mide de verdad?']], { fl: 1 }), [
          ['Primero el título: así sabes si este mapa trata de lo que te preguntan.', { k: 1, on: 1 }],
          ['Segundo, ubica el norte: sin él no sabes hacia dónde queda nada.', { k: 2, on: 2 }],
          ['Tercero, las convenciones: así entiendes cada dibujito.', { k: 3, on: 3 }],
          ['Cuarto, la escala: con ella calculas distancias reales.', { k: 4, on: 4 }],
          ['Cada pregunta se responde con una ayuda: «¿qué tan lejos?» pide la escala.', { on: 4, r: '¿qué tan lejos? escala' }],
          ['Y «¿qué es esta marca?» pide las convenciones.', { on: 3, r: '¿qué marca? convenciones' }],
        ], 'Título, norte, convenciones y escala: en ese orden, y cada pregunta tiene su ayuda.'),
        xpHaz('fichas', 'Pon la ayuda del mapa que resuelve cada duda.', ficha(['¿es de ríos o de vías?', 'ves un cuadrito raro', 'vas a medir un viaje', 'buscas el occidente'], ['el título', 'las convenciones', 'la escala', 'la orientación'], ['la escala', 'la orientación', 'el título', 'las convenciones'], 'Piensa: ¿la duda es sobre el tema, un símbolo, una distancia o una dirección?'),
          'Tema: título. Símbolo: convenciones. Distancia: escala. Dirección: orientación.')]],
      'Regiones y departamentos': [['Paso a paso: dos maneras de dividir',
        xpMira('dibujo', 'Un país grande se parte en trozos para entenderlo y para gobernarlo. Son **dos maneras distintas** de partirlo.', TA([['región natural', 'paisaje y clima parecidos'], ['departamento', 'tiene gobernador'], ['ejemplo: Meta', 'capital: Villavicencio'], ['Distrito Capital', 'Bogotá, aparte']]), [
          ['Una región natural agrupa lugares con paisajes y climas parecidos.', { k: 1, on: 1 }],
          ['La selva forma una región y las montañas, otra: las marca la naturaleza.', { r: 'la marca la naturaleza' }],
          ['Un departamento es una división para gobernar: tiene gobernador y capital.', { k: 2, on: 2, r: '' }],
          ['El Meta es un departamento de los Llanos; su capital es Villavicencio.', { k: 3, on: 3 }],
          ['Bogotá es el Distrito Capital: se organiza aparte y allí está el gobierno nacional.', { k: 4, on: 4 }],
          ['Una misma región natural puede abarcar varios departamentos.', { on: 0, r: 'dos divisiones, un mismo país' }],
        ], 'Regiones: las marca la naturaleza. Departamentos y Distrito Capital: organizan el gobierno.'),
        xpHaz('hoja', 'Toca la única frase que describe una **región natural**.', { modo: 'toca', meta: [1], paras: [['Nariño, con su gobernador y su capital, Pasto.'], ['La Amazonía, tierras de selva y mucha lluvia.'], ['Boyacá, que se gobierna desde Tunja.'], ['El Distrito Capital, sede del gobierno nacional.']], pista: 'Una región natural se reconoce por su paisaje y su clima, no por quién la gobierna.' },
          'La Amazonía se describe por su paisaje y su clima; las demás, por su gobierno.')]],
    },
    practica: {
      'Paso a paso: medir con la escala': ['ajusta-alcance', 'pinta-tipos'],
      'Cuatro pasos para leer un mapa': ['pasos-del-proceso', 'genero-o-cita'],
      'Paso a paso: costas y fronteras': ['sella-parrafo'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'Casi siempre no es siempre': ['todo-o-parte'],
    },
    cierre: 'Título, norte, convenciones y escala; dos mares, cinco vecinos, regiones y departamentos, y leer sin inventar.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: norma y Estado
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 46 + i * 138; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 110, 58, 'fo', 4) + K.t(x + 55, 104, a, 's') + K.t(x + 55, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 24 + i * 152; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 140, 28, 'ff', 7) + K.t(x + 70, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 'tg');
  };
  // Los tres elementos del Estado: v.k cuántos se ven.
  const estado = (v, K) => {
    const caja = (i, cuerpo, t) => { const x = 60 + i * 110; return K.f(Math.min(1, v.k - i), K.r(x - 50, 32, 100, 104, 'fn', 8) + cuerpo(x) + K.t(x, 156, t, 's')); };
    return K.t(170, 20, 'el Estado', 'ta') +
      caja(0, x => K.p([[x - 36, 100], [x - 12, 54], [x + 12, 100]], 'fo') + K.p([[x - 4, 100], [x + 18, 66], [x + 38, 100]], 'fo') + K.pl([[x - 38, 120], [x - 14, 110], [x + 10, 122], [x + 38, 112]], 'la gr'), 'territorio') +
      caja(1, x => [-28, 0, 28].map(d => K.c(x + d, 66, 10, 'fg') + K.r(x + d - 11, 80, 22, 36, 'fg', 8)).join(''), 'población') +
      caja(2, x => K.p([[x - 38, 66], [x, 44], [x + 38, 66]], 'ff') + [-28, -6, 16].map(d => K.r(x + d, 72, 12, 40, 'ff', 2)).join('') + K.r(x - 38, 114, 76, 9, 'ff', 2), 'poder político') +
      K.t(170, 184, v.r || '', 'tg');
  };

  xpDetalla('icf-sc-bases-3', {
    antes: [
      ['Desde cero: vivir con otros',
        xpMira('dibujo', 'Empecemos desde cero. Antes de hablar de leyes, pensemos en algo diario: **vivir con otras personas**.', TA([['convivir', 'compartir con otros'], ['conflicto', 'deseos que chocan'], ['acordar', 'decidir juntos'], ['regla', 'dice qué se puede hacer']]), [
          ['Vives con otros en tu casa, en el salón y en el barrio: eso es convivir.', { k: 1, on: 1 }],
          ['A veces dos quieren cosas que chocan: ambos piden el único computador.', { k: 2, on: 2, r: 'los dos lo quieren ya' }],
          ['Ese choque se llama conflicto. Es normal; importa cómo se resuelve.', { r: 'conflicto no es golpearse' }],
          ['Se puede acordar: hablar hasta decidir algo que ambos acepten.', { k: 3, on: 3, r: '' }],
          ['Y dejar una regla, «media hora cada uno», para no discutir cada día.', { k: 4, on: 4, r: 'media hora cada uno' }],
        ], 'Convivir trae conflictos. Un acuerdo convertido en regla evita discutir cada día.'),
        xpHaz('fichas', 'Dos hermanos y un solo televisor. Pon el nombre de cada momento.', ficha(['se arrebatan el control', 'conversan y deciden', '«turnos por noche»'], ['un conflicto', 'un acuerdo', 'una regla'], ['una regla', 'un conflicto', 'un castigo', 'un acuerdo'], 'Primero chocan, luego conversan y al final queda algo que dice qué hacer.'),
          'El choque es el conflicto, la conversación lleva al acuerdo y de él queda la regla.')],
    ],
    previo: {
      'Tres clases de normas': [['Tres palabras antes de seguir',
        xpMira('dibujo', 'Para distinguir las normas necesitas tres palabras: **conciencia**, **costumbre** y **sanción**. Vamos despacio.', TA([['conciencia', 'tu idea del bien y el mal'], ['costumbre', 'lo que el grupo suele hacer'], ['sanción', 'castigo por no cumplir'], ['multa', 'sanción que se paga']]), [
          ['La conciencia es esa voz interior que te dice si algo está bien o mal.', { k: 1, on: 1 }],
          ['Una costumbre es lo que un grupo suele hacer y espera que tú hagas.', { k: 2, on: 2 }],
          ['Una sanción es el castigo que recibe quien no cumple una norma.', { k: 3, on: 3 }],
          ['Una multa es una clase de sanción: se paga con dinero.', { k: 4, on: 4 }],
          ['Cumplir es hacer lo que la norma pide; incumplir es no hacerlo.', { on: 0, r: 'cumplir o incumplir' }],
        ], 'Conciencia: tu voz interior. Costumbre: lo que el grupo espera. Sanción: el castigo por incumplir.'),
        xpHaz('fichas', 'Pon la palabra que corresponde a cada situación.', ficha(['algo te pesa por dentro', 'pagas por parquear mal', 'todos suelen hacer fila'], ['conciencia', 'multa', 'costumbre'], ['costumbre', 'conciencia', 'territorio', 'multa'], 'Pregunta si ocurre dentro de ti, si se paga o si es algo que el grupo suele hacer.'),
          'Lo de adentro es la conciencia, lo que se paga es multa y la fila es costumbre.')]],
      'La autoridad legítima': [['Fuerza y autoridad',
        xpMira('dibujo', 'Para que una regla se cumpla, alguien debe decidir en los casos concretos. Pero **mandar a la fuerza** no es tener autoridad.', TA([['fuerza', 'obliga por miedo'], ['autoridad', 'su cargo se reconoce'], ['legítima', 'aceptada según las reglas']]), [
          ['Si alguien obliga a otros por ser más fuerte, usa la fuerza.', { k: 1, on: 1 }],
          ['Quien obedece a la fuerza lo hace por miedo, no porque le parezca justo.', { r: 'miedo no es respeto' }],
          ['Una autoridad decide porque ocupa un cargo reconocido: le toca hacerlo.', { k: 2, on: 2, r: '' }],
          ['Un cargo es un puesto con tareas, como árbitro o monitor del curso.', { r: 'cargo: puesto con tareas' }],
          ['Legítima quiere decir aceptada y justificada según las reglas.', { k: 3, on: 3, r: '' }],
          ['El árbitro pita porque lo nombraron para eso, no por ser el más grande.', { on: 0, r: 'el árbitro tiene un cargo' }],
        ], 'La fuerza obliga por miedo; la autoridad decide porque ocupa un cargo reconocido.'),
        xpHaz('hoja', 'Toca el caso en el que alguien actúa como **autoridad** y no por la fuerza.', { modo: 'toca', meta: [1], paras: [['Un muchacho se queda el balón porque es el más grande.'], ['La tesorera, escogida por el curso, recoge los aportes.'], ['Alguien amenaza para entrar primero.']], pista: 'Busca quién tiene un cargo que el grupo reconoce.' },
          'La tesorera fue escogida por el curso y cumple una tarea de su cargo.')]],
    },
    luego: {
      'Desde cero: para qué sirven las reglas': [['Paso a paso: del problema al acuerdo',
        xpMira('dibujo', 'Veamos **cómo se hace algo en orden**, paso a paso: elegir representante del curso.', TA([['1. candidatos: quién se postula'], ['2. campaña: qué proponen'], ['3. votación: cada uno elige'], ['4. conteo: se suman los votos'], ['5. posesión: asume el cargo']], { fl: 1, al: 34 }), [
          ['Primero se inscriben los candidatos: quienes quieren representar al curso.', { k: 1, on: 1 }],
          ['Segundo, la campaña: cada candidato cuenta qué propone.', { k: 2, on: 2 }],
          ['Tercero, la votación: cada estudiante marca su elección en secreto.', { k: 3, on: 3 }],
          ['Cuarto, el conteo: se suman los votos delante de todos.', { k: 4, on: 4 }],
          ['Quinto, quien ganó asume el cargo: eso se llama posesión.', { k: 5, on: 5 }],
          ['El orden importa: no se puede contar lo que aún no se ha votado.', { on: 0, r: 'primero se vota, luego se cuenta' }],
        ], 'En un proceso cada paso necesita el anterior: se ordena preguntando qué debe pasar primero.'),
        xpHaz('fichas', 'En la rifa del curso hubo estos pasos. Ponlos en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['las boletas', 'la venta', 'el sorteo', 'la entrega'], ['la entrega', 'la venta', 'las boletas', 'el sorteo'], 'Piensa qué tiene que existir antes de que se pueda hacer lo siguiente.'),
          'Sin boletas no hay venta; sin venta, no hay sorteo; sin sorteo, no hay a quién entregar.')]],
      'Tres clases de normas': [['Paso a paso: quién hace cada norma',
        xpMira('dibujo', 'Las **normas jurídicas** tienen autor oficial: una autoridad del Estado, que es la organización de todo el país.', TA([['Constitución', 'la ley principal'], ['ley', 'la hace el Congreso'], ['decreto', 'lo firma quien gobierna'], ['acuerdo', 'lo aprueba el concejo']]), [
          ['La Constitución es la ley principal: ninguna otra norma puede ir en su contra.', { k: 1, on: 1 }],
          ['Las leyes las hace el Congreso, formado por personas elegidas con votos.', { k: 2, on: 2 }],
          ['Un decreto lo firma quien gobierna: el presidente, un gobernador o un alcalde.', { k: 3, on: 3, r: 'alcalde: gobierna un municipio' }],
          ['El concejo municipal, elegido con votos, aprueba normas llamadas acuerdos.', { k: 4, on: 4, r: 'concejo: del municipio' }],
          ['Un acuerdo del concejo obliga en el municipio; uno entre amigos no es ley.', { r: 'ojo: dos clases de «acuerdo»' }],
          ['Las normas morales y sociales no tienen autor oficial: salen de la conciencia o la costumbre.', { on: 0, r: 'sin autor oficial' }],
        ], 'Ley, decreto y acuerdo del concejo son normas jurídicas: las dicta una autoridad y obligan.'),
        xpHaz('hoja', 'Pon al margen qué clase de norma es cada una.', { modo: 'margen', rotulos: ['norma moral', 'norma social', 'norma jurídica'], meta: [1, 2, 0], paras: [['No interrumpir a quien está hablando.'], ['Usar casco al manejar moto.'], ['Cumplir lo que le prometiste en secreto a un amigo.']], pista: '¿Qué pasa si alguien la rompe: mala cara, sanción del Estado o le pesa la conciencia?' },
          'Interrumpir trae mala cara, el casco lo exige la ley y la promesa depende de tu conciencia.')],
      ['Paso a paso: desmentir una afirmación',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba del texto que una afirmación es falsa. Busca la oración que choca con ella.', { paras: [['«Andar en moto sin casco solo trae una mala mirada».'], ['Una norma de tránsito exige el casco.', 'Hay cascos de muchos colores.', 'Quien no lo usa puede recibir una multa.']] }, [
          ['Alguien afirma esto. Primero entiende bien qué asegura.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Dice que lo único que puede pasar es que te miren mal.', { luz: [0] }],
          ['La primera oración de abajo habla de la norma, pero no dice qué pasa si se rompe.', { luz: [1] }],
          ['La de los colores no tiene nada que ver con el castigo.', { luz: [2] }],
          ['La última choca de frente: puede haber multa. Esa es la prueba.', { luz: [3], nota: { 1: 'la prueba' } }],
          ['La mejor prueba habla justo de lo afirmado y dice lo contrario.', { luz: [0, 3] }],
        ], 'Para desmentir, busca la oración sobre lo mismo que no puede ser cierta junto con la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «a quien mastica con la boca abierta lo pueden meter preso». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Comer con la boca cerrada es una costumbre.'], ['Quien no lo hace cae mal, pero ninguna autoridad lo castiga.'], ['Los niños lo aprenden en casa.']], pista: 'Busca la oración que habla del castigo.' },
          'Si ninguna autoridad lo castiga, no lo pueden meter preso.')]],
      'La autoridad legítima': [['Paso a paso: razones que sostienen una idea',
        xpMira('dibujo', 'Una idea es como un **techo**: necesita **razones** que la sostengan. Lo que no la apoya se queda en el patio.', { dib: pilar, v: { i: 'La capitana es autoridad legítima', c: [['la eligió', 'el equipo'], ['sigue el', 'reglamento']], q: ['es la más alta', 'buen celular'], k: 0, p: 0, r: '' }, alto: 224 }, [
          ['La idea: la capitana de un equipo tiene autoridad legítima.', { r: '¿qué la sostiene?' }],
          ['Primera columna: la eligió el equipo. Llegó por un camino aceptado.', { k: 1, r: 'cómo llegó' }],
          ['Segunda columna: sigue el reglamento. Actúa dentro de sus límites.', { k: 2, r: 'cómo actúa' }],
          ['«Es la más alta» no sostiene nada: la estatura no da autoridad.', { p: 1, r: '' }],
          ['«Tiene buen celular» tampoco: no dice cómo llegó ni cómo actúa.', { p: 2 }],
          ['Pregunta siempre: ¿esto dice cómo llegó o si respeta las reglas?', { r: '¿cómo llegó? ¿respeta límites?' }],
        ], 'Sostienen la legitimidad las razones sobre cómo llegó al cargo y si respeta sus límites.'),
        xpHaz('fichas', 'El monitor de la biblioteca es autoridad legítima. Pon las **dos** razones que sostienen esa idea.', { slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et: 'razones que sostienen la idea' }], meta: [['lo nombró el colegio', 'respeta sus límites']], fichas: ['es muy popular', 'respeta sus límites', 'estrena zapatos', 'lo nombró el colegio'], alto: 122, pista: 'Una razón dice cómo llegó al cargo y la otra, cómo actúa.' },
          'Lo nombró el colegio y respeta sus límites. La fama y los zapatos no dan autoridad.')]],
      'El Estado': [['Paso a paso: los tres elementos del Estado',
        xpMira('dibujo', 'El **Estado** es la organización de todo un país. Tiene **tres elementos**. Veamos cada uno con calma.', { dib: estado, v: { k: 0, r: '' }, alto: 196 }, [
          ['Territorio: suelo y subsuelo, mares y cielo del país, hasta sus fronteras.', { k: 1, r: 'el lugar' }],
          ['Población: toda la gente que vive allí, desde un bebé hasta un anciano.', { k: 2, r: 'las personas' }],
          ['Poder político: quienes deciden para todos, como el Congreso, el presidente o los jueces.', { k: 3, r: 'quienes deciden' }],
          ['Truco: pregunta si te hablan de un lugar, de personas o de quien decide.', { r: '¿lugar, gente o decisión?' }],
          ['Una laguna es lugar; una familia, personas; un alcalde, alguien que decide.', { r: 'laguna, familia, alcalde' }],
        ], 'Territorio es el lugar, población es la gente y poder político son las autoridades que deciden.'),
        xpHaz('hoja', 'Pon al margen a qué elemento del Estado pertenece cada cosa.', { modo: 'margen', rotulos: ['territorio', 'población', 'poder político'], meta: [2, 0, 1], paras: [['Las gobernadoras y los gobernadores.'], ['Las islas, los ríos y las llanuras de Colombia.'], ['Los pescadores que viven en la costa.']], pista: 'Separa lo que es lugar, lo que son habitantes y lo que decide para todos.' },
          'Quienes gobiernan son poder político; islas y ríos, territorio; los pescadores, población.')],
      ['Estado, gobierno y Constitución',
        xpMira('dibujo', 'Tres cosas que se confunden: **Estado**, **gobierno** y **Constitución**. Y una organización que no es del Estado.', TA([['Estado', 'la organización entera'], ['gobierno', 'dirige por un tiempo'], ['Constitución', 'reglas y límites al poder'], ['junta comunal', 'vecinos, no es el Estado']]), [
          ['El Estado es el conjunto completo: territorio, población y poder. Permanece.', { k: 1, on: 1 }],
          ['El gobierno lo forman quienes dirigen un tiempo, como el presidente y sus ministros.', { k: 2, on: 2 }],
          ['Hay elecciones y cambia el gobierno, pero el Estado sigue siendo el mismo.', { r: 'cambia uno, sigue el otro' }],
          ['La Constitución dice cómo se ejerce el poder en Colombia y hasta dónde llega.', { k: 3, on: 3, r: '' }],
          ['La junta de acción comunal organiza vecinos, pero no impone multas como el Estado.', { k: 4, on: 4 }],
          ['Cuando un conflicto la supera, se acude a una autoridad, como la inspección de policía.', { on: 0, r: 'se acude al Estado' }],
        ], 'El Estado permanece, los gobiernos cambian y la Constitución pone reglas y límites al poder.'),
        xpHaz('hoja', 'Pon al margen de qué habla cada oración.', { modo: 'margen', rotulos: ['la Constitución', 'el Estado', 'el gobierno'], meta: [1, 2, 0], paras: [['Colombia, con su tierra, su gente y su poder, sigue ahí tras cada elección.'], ['Una gobernadora nueva y su equipo empiezan a dirigir.'], ['Un texto manda que ninguna autoridad se salga de sus funciones.']], pista: 'Una cosa permanece, otra cambia con los votos y otra pone los límites.' },
          'Lo que permanece es el Estado, quien empieza a dirigir es gobierno y el texto es la Constitución.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre reglas, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la biblioteca, quien entrega tarde un libro no puede sacar otro en una semana.'], ['Julián entregó tarde el suyo este lunes.'], ['Julián entregó tarde un libro.'], ['El martes Julián no puede sacar otro libro.'], ['Julián pidió disculpas.']] }, [
          ['El texto, marcado con T, trae una regla y un hecho.', { luz: [0, 1] }],
          ['La a ya está escrita: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de aplicar la regla al caso de Julián.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['El martes cae dentro de la semana de espera: la conclusión es segura.', { luz: [3] }],
          ['La c puede haber pasado, pero el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['No completes la historia con tu imaginación: usa solo lo escrito.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «A la piscina honda solo entran mayores de 15 años. Nico tiene 12». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Nico no puede entrar a la piscina honda.'], ['Nico quiere ser nadador.'], ['Nico tiene 12 años.']], pista: 'Una está escrita, otra junta la regla con la edad y otra habla de algo que no aparece.' },
          'La edad está escrita, la prohibición se deduce y sus sueños no aparecen.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». Varias opciones sí están en el texto y **una no**: esa es la respuesta.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['Reglas: guardar silencio, devolver en ocho días y no comer junto a los libros.'], ['Guardar silencio.'], ['Devolver en ocho días.'], ['Pagar por entrar.'], ['No comer junto a los libros.']] }, [
          ['La pregunta sería: las reglas incluyen todo esto, EXCEPTO una cosa.', { luz: [0] }],
          ['La a está en el texto: guardar silencio.', { luz: [0, 1], nota: { 1: 'está' } }],
          ['La b y la d también aparecen entre las reglas.', { luz: [2, 4], nota: { 2: 'está', 4: 'está' } }],
          ['La c no aparece por ningún lado: el texto no habla de pagos.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que falta en el texto, aunque suene posible.', { luz: [3] }],
        ], 'Con EXCEPTO, busca cada opción en el texto y elige la única que no está.'),
        xpHaz('hoja', 'El aviso dice: «respetar turnos, apagar el motor y no botar basura». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Respetar los turnos'], ['Apagar el motor'], ['Lavar los carros'], ['No botar basura']], pista: 'Compara cada opción con las palabras del aviso.' },
          'El aviso no habla de lavar carros.')]],
      'Más difícil: cuando una autoridad se pasa': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['gana el fuerte', 'falta un camino aceptado', 'ff'], ['toda falta: multa', 'la social no trae multa', 'ff'], ['Estado = gobierno', 'el gobierno es una parte', 'ff'], ['elegido: todo vale', 'también tiene límites', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: creer que el más fuerte ya es autoridad.', { k: 1 }],
          ['Error dos: creer que romper cualquier norma trae multa.', { k: 2 }],
          ['Error tres: decir que Estado y gobierno son lo mismo.', { k: 3 }],
          ['Error cuatro: pensar que quien fue elegido puede hacer lo que quiera.', { k: 4 }],
          ['La Constitución impide que una autoridad ejerza funciones que las normas no le dan.', { r: 'toda autoridad tiene límites' }],
          ['Y una misma conducta puede ser de dos clases: no robar es moral y es ley.', { r: 'no robar: moral y jurídica' }],
        ], 'La fuerza no da autoridad, no todo trae multa, el gobierno es parte del Estado y todos tienen límites.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Quien gana a gritos ya es autoridad.'], ['Una persona elegida puede decidir lo que quiera.'], ['Llegar sin peinarse llama la atención, pero no trae multa.'], ['Romper una costumbre siempre trae multa.']], pista: 'Descarta las que se equivocan sobre la fuerza, los límites o las multas.' },
          'Peinarse es una costumbre: quien no lo hace recibe comentarios, no una multa.')]],
    },
    practica: {
      'Paso a paso: del problema al acuerdo': ['pasos-del-proceso'],
      'Paso a paso: quién hace cada norma': ['genero-o-cita'],
      'Paso a paso: desmentir una afirmación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: los tres elementos del Estado': ['pinta-tipos'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
    },
    cierre: 'Reglas para convivir, tres clases de normas, autoridad con límites y un Estado con territorio, población y poder político.',
  });
}
;
//#archivo js/explora-det-icf-sc-ciudadania.js
// Lecciones muy detalladas del mundo «icf-sc-ciudadania» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en los mundos anteriores (derechos, mecanismos, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`); los «tu turno» van sobre la
// escena, sin opciones con letras.
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });
  // Un techo (la idea) con tres columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 8 + i * 110; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 104, 58, 'fo', 4) + K.t(x + 52, 104, a, 's') + K.t(x + 52, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };
  const PI = (i, c, q) => ({ dib: pilar, v: { i, c, q, k: 0, p: 0, r: '' }, alto: 224 });
  // Dos preguntas en árbol: v.k cuántas partes se ven; v.on resalta 1 favor, 2 derecho, 3 deber.
  const arbol = (v, K) => {
    const on = Math.round(v.on), hoja = (n, x, y, w, a, b, c) => K.r(x, y, w, 40, on === n ? 'fo' : c, 8) + K.t(x + w / 2, y + 17, a, 's') + K.t(x + w / 2, y + 33, b, 's tm');
    return K.f(Math.min(1, v.k), K.r(60, 8, 220, 30, 'fa', 8) + K.t(170, 28, '¿alguien está obligado?', 's')) +
      K.f(Math.min(1, v.k - 1), K.ar(110, 38, 62, 78, 'lg') + K.t(66, 56, 'no', 's tg') + hoja(1, 10, 80, 104, 'favor', 'se agradece', 'fg')) +
      K.f(Math.min(1, v.k - 2), K.ar(230, 38, 240, 78, 'la') + K.t(256, 60, 'sí', 's ta') + K.r(150, 80, 180, 40, 'fa', 8) + K.t(240, 105, '¿a quién le toca?', 's')) +
      K.f(Math.min(1, v.k - 3), K.ar(200, 120, 160, 146, 'la') + hoja(2, 100, 148, 108, 'derecho', 'me lo deben', 'fn')) +
      K.f(Math.min(1, v.k - 4), K.ar(280, 120, 280, 146, 'la') + hoja(3, 224, 148, 108, 'deber', 'me toca a mí', 'fn')) +
      K.t(170, 214, v.r || '', 's tg');
  };
  // Cajas una dentro de otra: país, departamento, municipio y barrio. v.k cuántas se ven.
  const cajas = (v, K) => {
    const c = [[10, 8, 320, 188, 'fn', 'Colombia: el país'], [34, 38, 272, 150, 'fa', 'un departamento'], [62, 68, 216, 112, 'fg', 'un municipio'], [96, 104, 148, 66, 'fo', 'barrio o vereda']];
    return c.map(([x, y, w, h, cls, t], i) => K.f(Math.min(1, v.k - i), K.r(x, y, w, h, cls, 10) + K.t(170, i < 3 ? y + 20 : y + 38, t, 's'))).join('') + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: derecho, deber o favor
  xpDetalla('icf-sc-ciudadania-1', {
    antes: [
      ['Desde cero: obligado o porque quiere',
        xpMira('dibujo', 'Empecemos desde cero. Todo en esta lección depende de saber si alguien **está obligado** o lo hace porque quiere.', TA([['norma', 'regla: se puede o no'], ['obligado', 'no puede negarse'], ['voluntario', 'lo hace si quiere'], ['exigir', 'pedir lo que te deben']]), [
          ['Una norma es una regla que dice qué se puede, qué se debe o qué no se puede hacer.', { k: 1, on: 1 }],
          ['Estar obligado es no poder negarse: hay una razón que manda hacerlo.', { k: 2, on: 2 }],
          ['Algo voluntario se hace porque uno quiere: nadie puede forzarlo.', { k: 3, on: 3 }],
          ['Exigir es pedir algo con razón, porque alguien tiene que cumplirlo.', { k: 4, on: 4 }],
          ['No puedes exigirle un regalo a tu tía. Sí puedes exigir que en la tienda te den el vuelto.', { on: 0, r: 'regalo no, vuelto sí' }],
        ], 'La pregunta de fondo: ¿alguien está obligado a hacerlo o lo hace porque quiere?'),
        xpHaz('hoja', 'Pon al margen si cada persona está obligada o lo hace por voluntad.', { modo: 'margen', rotulos: ['por voluntad', 'obligado'], meta: [1, 0], paras: [['Don Iván paga el salario a quien trabaja en su tienda.'], ['Doña Rosa reparte mangos de su patio entre los vecinos.']], pista: 'Pregunta si alguien podría reclamarle en caso de que no lo hiciera.' },
          'El salario se le debe al trabajador; los mangos son un gesto.')],
    ],
    luego: {
      'Derecho, deber o favor': [
        ['Paso a paso: las dos preguntas',
          xpMira('dibujo', 'Con **dos preguntas** puedes ordenar cualquier caso. Sigue las flechas del dibujo.', { dib: arbol, v: { k: 0, on: 0, r: '' }, alto: 224 }, [
            ['La primera pregunta es: ¿alguien está obligado a hacer esto?', { k: 1 }],
            ['Si nadie lo está, es un favor y se agradece.', { k: 2, on: 1 }],
            ['Si alguien sí lo está, viene la segunda: ¿a quién le toca?', { k: 3, on: 0 }],
            ['Si otro te lo debe a ti, es tu derecho: puedes exigirlo.', { k: 4, on: 2 }],
            ['Si te toca a ti hacerlo, es tu deber.', { k: 5, on: 3 }],
            ['Tu primo te enseña a cocinar porque quiere: nadie lo obliga. Favor.', { on: 1, r: 'primo que enseña: favor' }],
            ['Tú pagas el pasaje del bus: te toca a ti. Deber.', { on: 3, r: 'pagar el pasaje: deber' }],
          ], '¿Nadie está obligado? Favor. ¿Te lo deben? Derecho. ¿Te toca a ti? Deber.'),
          xpHaz('fichas', 'Eres tú quien vive cada caso. Pon la palabra que le toca.', ficha(['vacuna del plan público', 'no rayar los pupitres', 'te cargan la maleta'], ['derecho', 'deber', 'favor'], ['favor', 'derecho', 'impuesto', 'deber'], 'Haz las dos preguntas: primero si alguien está obligado y luego a quién le toca.'),
            'La vacuna del plan público se te debe, cuidar el pupitre te toca y cargar la maleta es un gesto.')],
        ['Algunos derechos escritos',
          xpMira('dibujo', 'La **Constitución**, la ley principal, escribe muchos derechos. Conoce algunos, uno por uno.', TA([['vida', 'nadie puede quitarla'], ['igualdad', 'sin discriminación'], ['educación', 'poder estudiar'], ['expresión', 'decir lo que piensas'], ['petición', 'pedir y que respondan']], { al: 34 }), [
            ['La vida: nadie puede quitártela. En Colombia no hay pena de muerte.', { k: 1, on: 1 }],
            ['La igualdad: todos reciben la misma protección de la ley, sin discriminación.', { k: 2, on: 2 }],
            ['La educación: poder estudiar y aprender.', { k: 3, on: 3 }],
            ['La libertad de expresión: decir y difundir lo que piensas.', { k: 4, on: 4 }],
            ['La petición: hacer solicitudes respetuosas a las autoridades, que deben responder.', { k: 5, on: 5 }],
            ['Un derecho escrito no depende del ánimo de quien te atiende.', { on: 0, r: 'no depende del ánimo' }],
          ], 'Vida, igualdad, educación, expresión y petición están escritos en la Constitución.'),
          xpHaz('hoja', 'Pon al margen qué derecho se está usando en cada caso.', { modo: 'margen', rotulos: ['igualdad', 'expresión', 'educación'], meta: [1, 2, 0], paras: [['Una joven escribe en un blog lo que opina de las canchas.'], ['Un niño consigue un puesto en la escuela para aprender a leer.'], ['En una oficina atienden por turno, sin preferir a nadie por su apellido.']], pista: 'Pregunta si el caso habla de opinar, de aprender o de recibir el mismo trato.' },
            'Opinar es expresión, aprender a leer es educación y el mismo trato es igualdad.')],
        ['Los deberes de todos',
          xpMira('dibujo', 'La Constitución dice que tener derechos trae **responsabilidades**. Estos son algunos deberes.', TA([['respetar', 'derechos de los demás'], ['participar', 'en la vida del país'], ['proteger', 'la naturaleza'], ['contribuir', 'pagar impuestos'], ['paz', 'ayudar a lograrla']], { al: 34 }), [
            ['Respetar los derechos de los demás y no abusar de los propios.', { k: 1, on: 1 }],
            ['Participar en la vida política y comunitaria, como ir a la reunión del barrio.', { k: 2, on: 2 }],
            ['Proteger los recursos naturales y culturales: ríos, bosques, monumentos.', { k: 3, on: 3 }],
            ['Contribuir es aportar a los gastos del Estado, por ejemplo con impuestos.', { k: 4, on: 4 }],
            ['Y colaborar para lograr y mantener la paz.', { k: 5, on: 5 }],
            ['Un deber no depende de las ganas: se cumple.', { on: 0, r: 'un deber se cumple' }],
          ], 'Tener derechos trae responsabilidades con los demás, con el país y con la naturaleza.'),
          xpHaz('hoja', 'Toca los **dos** deberes.', { modo: 'toca', meta: [1, 3], paras: [['Recibir atención en una urgencia.'], ['No usar tu libertad para molestar al vecino.'], ['Que un compañero te regale un lápiz.'], ['Aportar dinero para los gastos del país.']], pista: 'Busca lo que te toca hacer a ti, no lo que otro te debe ni los gestos.' },
            'No abusar de la libertad y aportar a los gastos te tocan a ti.')],
      ],
      'Un derecho se exige': [
        ['Paso a paso: contar una historia en orden',
          xpMira('dibujo', 'Para ordenar una historia, pregunta **qué tenía que pasar primero** para que lo demás ocurriera.', TA([['1. se pincha la rueda de Leo'], ['2. un vecino ofrece ayudarle'], ['3. entre los dos la arreglan'], ['4. Leo le da las gracias']], { fl: 1 }), [
            ['Primero aparece la necesidad: a Leo se le pincha la rueda.', { k: 1, on: 1 }],
            ['Después alguien responde: un vecino ofrece su ayuda.', { k: 2, on: 2 }],
            ['Luego se hace lo que se ofreció: la arreglan entre los dos.', { k: 3, on: 3 }],
            ['Las gracias van al final: se agradece lo que ya se hizo.', { k: 4, on: 4 }],
            ['Y como el vecino no estaba obligado, fue un favor.', { on: 2, r: 'nadie lo obligaba: favor' }],
          ], 'Cada paso necesita el anterior: primero la necesidad y al final lo que cierra la historia.'),
          xpHaz('fichas', 'Hubo votación para escoger monitor. Pon cada momento en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['abren la votación', 'Mara marca su voto', 'cuentan los votos', 'dicen quién ganó'], ['cuentan los votos', 'dicen quién ganó', 'abren la votación', 'Mara marca su voto'], 'No se puede contar lo que aún no se ha votado.'),
            'Se abre, se vota, se cuenta y al final se anuncia.')],
        ['Paso a paso: desmentir una obligación',
          xpMira('hoja', '**Desmentir** es mostrar con el texto que algo es falso. Aquí alguien confunde un gesto con una obligación.', { letras: ['?', '1', '2', '3'], paras: [['«Andrés está obligado a prestar sus apuntes».'], ['Andrés suele sacar buenas notas.'], ['Él decide si presta o no su cuaderno.'], ['El cuaderno es de pasta verde.']] }, [
            ['La apuesta dice que prestar es obligatorio. Hay que buscar lo que choca con eso.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de Andrés, pero no dice si debe prestar algo.', { luz: [1] }],
            ['La 2 dice que él decide. Quien puede decir que no, no está obligado.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 es un detalle del cuaderno: no prueba nada.', { luz: [3] }],
            ['Desmentir una obligación es mostrar que hay libertad de negarse.', { luz: [0, 2] }],
            ['La prueba habla de lo mismo que la apuesta y no puede ser cierta junto con ella.', { luz: [0, 2] }],
          ], 'Busca la oración sobre lo mismo que muestre si hay o no hay obligación.'),
          xpHaz('hoja', 'Alguien dice: «los vecinos pueden exigirle sal a Nubia». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Nubia vive en la casa de la esquina.'], ['Ella comparte su sal cuando quiere: nadie puede forzarla.'], ['Su cocina es muy grande.']], pista: 'Busca la oración que habla de si ella tiene que dar la sal.' },
            'Si nadie puede forzarla, nadie puede exigírsela.')],
      ],
      'Derechos y deberes van juntos': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea es como un **techo**: la sostienen razones. Mira cómo se sostiene que algo es un **deber**.', PI('Pagar impuestos es deber de Lucía', [['lo manda la', 'Constitución'], ['si no paga', 'hay sanción'], ['sirve a los', 'gastos comunes']], ['paga en el banco', 'le gusta madrugar']), [
            ['El techo es la idea: pagar impuestos es un deber de Lucía.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución lo pone entre los deberes.', { k: 1, r: 'hay una norma' }],
            ['Segunda: si no cumple, le pueden poner una sanción, un castigo.', { k: 2, r: 'incumplir tiene costo' }],
            ['Tercera: con esa plata se pagan gastos de todos.', { k: 3, r: 'para qué sirve' }],
            ['Que pague en un banco es un detalle: pagando en otra parte seguiría siendo deber.', { p: 1, r: '' }],
            ['Que le guste madrugar tampoco sostiene nada.', { p: 2 }],
          ], 'Sostiene lo que muestra por qué algo es derecho, deber o favor; los detalles de la historia no.'),
          xpHaz('fichas', 'Cuidar el gato de una vecina fue un **favor**. Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['nadie lo obligaba', 'ella no podía exigirlo'], ['el gato es negro', 'ella no podía exigirlo', 'fue un martes', 'nadie lo obligaba'], 'Busca lo que habla de obligación y de reclamo; lo demás describe la escena.'),
            'La falta de obligación y de reclamo sostienen; el color y el día adornan.')],
      ],
      'Más difícil: los derechos tienen límites': [
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['Nadie puede usar su libertad para dañar lo que es de otros.'], ['Pedro pintó un letrero en la pared del vecino, sin permiso.'], ['Pedro pintó en una pared ajena sin que lo autorizaran.'], ['Pedro abusó de su libertad.'], ['A Pedro le encanta dibujar paisajes.']] }, [
            ['Arriba, con T, hay una regla y un hecho. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a está escrita casi igual: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero sale de unir la regla con lo que hizo Pedro.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c habla de sus gustos y el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir es juntar piezas del texto; inventar es agregar piezas que no están.', { luz: [] }],
          ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El conductor debe parar en los paraderos. Hoy pasó de largo frente a uno». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Hoy el conductor no cumplió con lo que le tocaba.'], ['El conductor estaba de mal genio.'], ['El conductor tiene que parar en los paraderos.']], pista: 'Una repite la regla, otra la junta con el hecho y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, el incumplimiento se deduce y el mal genio no aparece.')],
        ['Paso a paso: la intrusa de una lista',
          xpMira('hoja', 'En un **EXCEPTO** con dos listas, la intrusa puede estar en el texto, pero en **la otra lista**.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Derechos del aviso: estudiar, opinar y hacer peticiones.'], ['Deberes del aviso: cuidar el agua y respetar turnos.'], ['Estudiar'], ['Opinar'], ['Cuidar el agua'], ['Hacer peticiones']] }, [
            ['La pregunta: según el aviso, son derechos todos estos, EXCEPTO uno.', { luz: [0] }],
            ['Primero ubica la lista que preguntan: la de derechos es la primera.', { luz: [0] }],
            ['La a, la b y la d están en esa lista.', { luz: [0, 2, 3, 5], nota: { 2: 'derecho', 3: 'derecho', 5: 'derecho' } }],
            ['La c también aparece en el texto, pero en la lista de deberes.', { luz: [1, 4], nota: { 4: 'intrusa' } }],
            ['No basta con que esté en el texto: debe estar en el grupo que preguntan.', { luz: [0, 1] }],
          ], 'Con EXCEPTO, revisa en qué grupo pone el texto cada opción.'),
          xpHaz('hoja', 'Texto: «Favores: regar las matas de un vecino o regalar un dulce. Deber: hacer la fila». Todo es favor, **excepto**:', { modo: 'toca', meta: [1], paras: [['Regar las matas del vecino'], ['Hacer la fila'], ['Regalar un dulce']], pista: 'Mira en cuál grupo puso el texto cada una.' },
            'Hacer la fila aparece como deber.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['favor obligado', 'un favor es voluntario', 'ff'], ['derecho sin deber', 'alguien debe cumplirlo', 'ff'], ['libertad sin límite', 'respeta a los demás', 'ff'], ['rogar un derecho', 'se reclama', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que un favor es una obligación. Quien lo hace podía negarse.', { k: 1, on: 1 }],
            ['Error dos: pensar en un derecho sin nadie que deba cumplirlo.', { k: 2, on: 2 }],
            ['Error tres: creer que tener un derecho permite molestar a los demás.', { k: 3, on: 3 }],
            ['Error cuatro: pedir como limosna lo que se puede reclamar.', { k: 4, on: 4 }],
            ['Y mira el caso desde cada lado: lo que uno recibe, a otro le toca hacerlo.', { on: 0, r: 'mira los dos lados' }],
          ], 'Un favor es libre, cada derecho obliga a alguien y toda libertad respeta a los demás.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Un favor se puede reclamar ante un juez.'], ['Tener un derecho permite pisar los de otros.'], ['Cuando una oficina debe contestarte, no te está regalando nada.'], ['Un deber se cumple solo cuando provoca.']], pista: 'Revisa cada una: quién está obligado y hasta dónde llega la libertad.' },
            'Lo que alguien debe hacer no es un regalo; las otras confunden favor, límite y deber.')],
      ],
    },
    practica: {
      
      'Los deberes de todos': ['genero-o-cita', 'pinta-tipos'],
      'Paso a paso: contar una historia en orden': ['pasos-del-proceso'],
      'Paso a paso: desmentir una obligación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa de una lista': ['sella-parrafo'],
    },
    cierre: 'Dos preguntas separan derecho, deber y favor; derechos y deberes van juntos, y cada libertad respeta la de los demás.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el Estado completo
  xpDetalla('icf-sc-ciudadania-2', {
    antes: [
      ['Desde cero: del país a tu calle',
        xpMira('dibujo', 'Empecemos desde cero. El país se divide en partes, **una dentro de otra**, como cajas.', { dib: cajas, v: { k: 0, r: '' }, alto: 224 }, [
          ['Colombia es el país entero: lo que vale para todos se llama nacional.', { k: 1, r: 'nivel nacional' }],
          ['Se divide en 32 departamentos, como Boyacá o Nariño, y además está Bogotá, Distrito Capital.', { k: 2, r: 'nivel departamental' }],
          ['Cada departamento se divide en municipios: Ipiales es un municipio de Nariño.', { k: 3, r: 'nivel municipal' }],
          ['Dentro de un municipio hay barrios en la zona urbana y veredas en el campo.', { k: 4, r: 'barrios y veredas' }],
          ['Los barrios y las veredas pertenecen a su municipio y a sus autoridades.', { r: 'país, departamento, municipio' }],
        ], 'País, departamento y municipio: cada uno está dentro del anterior.'),
        xpHaz('fichas', 'Pon a cada nombre qué parte del territorio es.', ficha(['Cauca', 'Sogamoso, en Boyacá', 'Colombia'], ['departamento', 'municipio', 'país'], ['país', 'vereda', 'departamento', 'municipio'], 'Piensa cuál caja es la más grande y cuál está dentro de un departamento.'),
          'Cauca es departamento, Sogamoso es municipio y Colombia, el país.')],
      ['Desde cero: gobernar, decidir y votar',
        xpMira('dibujo', 'Cuatro palabras que vas a necesitar. Ninguna es difícil si se mira con un ejemplo.', TA([['gobernar', 'dirigir y hacer cumplir'], ['corporación', 'grupo que decide'], ['voto popular', 'la gente escoge'], ['periodo', 'tiempo en el cargo']]), [
          ['Gobernar es dirigir un territorio y poner en marcha lo que se decidió.', { k: 1, on: 1 }],
          ['Una corporación es un grupo de personas que discuten y deciden juntas.', { k: 2, on: 2 }],
          ['Voto popular: los ciudadanos escogen con su voto quién ocupa un cargo.', { k: 3, on: 3 }],
          ['Periodo es el tiempo que alguien dura en un cargo antes de una nueva elección.', { k: 4, on: 4 }],
          ['En cada nivel hay una persona que gobierna y un grupo que decide normas.', { on: 0, r: 'una gobierna, un grupo decide' }],
        ], 'Quien gobierna dirige, la corporación decide en grupo y el voto escoge por un periodo.'),
        xpHaz('hoja', 'Pon al margen la palabra que se ve en cada situación.', { modo: 'margen', rotulos: ['periodo', 'corporación', 'voto popular'], meta: [2, 1, 0], paras: [['Los ciudadanos marcan en secreto a quién prefieren.'], ['Once personas debaten y deciden juntas.'], ['En diciembre se acaba el tiempo de la alcaldesa y llega otro.']], pista: 'Pregunta si se habla de escoger, de un grupo o de un tiempo.' },
          'Marcar es votar, el grupo es corporación y el tiempo en el cargo es el periodo.')],
    ],
    previo: {
      'Las altas cortes': [['Desde cero: jueces, cortes y temas',
        xpMira('dibujo', 'Antes de las cortes, las palabras de la **justicia**: quién decide y qué clases de casos hay.', TA([['juez', 'decide un caso'], ['alta corte', 'lo más alto'], ['penal', 'delitos'], ['civil', 'bienes y contratos'], ['laboral', 'asuntos de trabajo']], { al: 34 }), [
          ['Un juez escucha un caso y decide según la ley. Un tribunal reúne a varios jueces.', { k: 1, on: 1 }],
          ['Las altas cortes están por encima: son lo más alto de la justicia en su tema.', { k: 2, on: 2 }],
          ['Un asunto penal trata de delitos, como un robo.', { k: 3, on: 3 }],
          ['Un asunto civil es un pleito entre personas por bienes, deudas o contratos.', { k: 4, on: 4 }],
          ['Un asunto laboral es un pleito entre quien trabaja y quien lo contrató.', { k: 5, on: 5 }],
        ], 'Penal: delitos. Civil: bienes y contratos. Laboral: trabajo. Las altas cortes están arriba.'),
        xpHaz('hoja', 'Pon al margen qué clase de asunto es cada caso.', { modo: 'margen', rotulos: ['civil', 'laboral', 'penal'], meta: [2, 1, 0], paras: [['Un asalto a una tienda.'], ['Una empleada pide que le paguen sus horas extra.'], ['Dos hermanos discuten por una casa que heredaron.']], pista: 'Pregunta si hay un delito, un trabajo o un pleito por bienes.' },
          'El asalto es penal, las horas extra son laborales y la herencia es civil.')]],
    },
    luego: {
      'Quién manda en cada nivel': [
        ['Paso a paso: ¿de qué nivel es?',
          xpMira('dibujo', 'El truco para el nivel: pregunta **qué territorio** le toca a esa autoridad.', TA([['alcaldesa de Tunja', 'municipal'], ['gobernador del Meta', 'departamental'], ['ministra de Salud', 'nacional'], ['concejo de Ipiales', 'municipal'], ['asamblea del Huila', 'departamental']], { al: 34 }), [
            ['La alcaldesa de Tunja dirige un solo municipio: nivel municipal.', { k: 1, on: 1 }],
            ['El gobernador del Meta dirige todo un departamento: nivel departamental.', { k: 2, on: 2 }],
            ['Una ministra ayuda al presidente con un tema de todo el país: nivel nacional.', { k: 3, on: 3 }],
            ['El concejo de Ipiales decide para ese municipio: nivel municipal.', { k: 4, on: 4 }],
            ['La asamblea del Huila decide para su departamento: nivel departamental.', { k: 5, on: 5 }],
            ['Estar en una ciudad no basta: importa sobre cuánto territorio manda.', { on: 0, r: '¿sobre qué territorio manda?' }],
          ], 'El nivel lo da el territorio: todo el país, un departamento o un municipio.'),
          xpHaz('hoja', 'Toca las **dos** autoridades del nivel departamental.', { modo: 'toca', meta: [1, 3], paras: [['El concejo de Girón'], ['La gobernadora del Valle del Cauca'], ['La ministra de Educación'], ['La asamblea del Tolima']], pista: 'Busca quienes mandan sobre un departamento entero.' },
            'La gobernadora y la asamblea actúan en un departamento.')],
        ['Paso a paso: qué norma y por cuánto tiempo',
          xpMira('dibujo', 'Cada decisión tiene **su nombre**. Aprende las parejas y cuánto duran los cargos.', TA([['Congreso', 'leyes'], ['asamblea', 'ordenanzas'], ['concejo', 'acuerdos'], ['juez', 'sentencias'], ['cargos elegidos', 'periodo de cuatro años']], { al: 34 }), [
            ['Un congresista es miembro del Congreso, que hace leyes para todo el país.', { k: 1, on: 1 }],
            ['Un diputado es miembro de una asamblea, que aprueba ordenanzas para su departamento.', { k: 2, on: 2 }],
            ['Un concejal es miembro de un concejo, que aprueba acuerdos para su municipio.', { k: 3, on: 3 }],
            ['Un juez no aprueba normas para todos: dicta sentencias, que resuelven un caso.', { k: 4, on: 4 }],
            ['Presidente, gobernadores y alcaldes se eligen por voto popular para cuatro años.', { k: 5, on: 5 }],
            ['Congresistas, diputados y concejales también se eligen para cuatro años.', { on: 5 }],
          ], 'Cada corporación tiene su norma, un juez dicta sentencias y los cargos elegidos duran cuatro años.'),
          xpHaz('fichas', 'Pon el nombre que tendría cada decisión.', ficha(['regla para Girón', 'regla para el Huila', 'regla para el país'], ['acuerdo', 'ordenanza', 'ley'], ['sentencia', 'ordenanza', 'ley', 'acuerdo'], 'Mira el territorio de cada regla y recuerda qué corporación decide allí.'),
            'Municipio: acuerdo. Departamento: ordenanza. Todo el país: ley.')],
      ],
      'Las altas cortes': [
        ['Paso a paso: elegir la corte',
          xpMira('hoja', 'Para escoger la corte, pregunta **de qué trata el caso** y contra quién va. Vamos con cuatro.', { paras: [['Alguien cree que una ley de pensiones choca con la Constitución.'], ['Un obrero pelea su indemnización hasta lo más alto.'], ['Una empresa demanda una multa que le puso un ministerio.'], ['Se revisa un fallo de tutela sobre salud.']] }, [
            ['Una ley contra la Constitución: la decide la Corte Constitucional.', { luz: [0], nota: { 0: 'Constitucional' } }],
            ['La indemnización, un pago por un daño en el trabajo, es asunto laboral: Corte Suprema.', { luz: [1], nota: { 1: 'Suprema' } }],
            ['La multa la puso una autoridad y se demanda: Consejo de Estado.', { luz: [2], nota: { 2: 'Consejo de Estado' } }],
            ['Revisar fallos de tutela también es de la Corte Constitucional.', { luz: [3], nota: { 3: 'Constitucional' } }],
            ['Tres preguntas: ¿toca la Constitución?, ¿es penal, civil o laboral?, ¿va contra una autoridad?', { luz: [] }],
          ], 'Constitución y tutelas: Constitucional. Penal, civil y laboral: Suprema. Contra autoridades: Consejo de Estado.'),
          xpHaz('hoja', 'Pon al margen a qué corte puede llegar cada caso.', { modo: 'margen', rotulos: ['Corte Suprema', 'Consejo de Estado', 'Corte Constitucional'], meta: [0, 2, 1], paras: [['Un condenado por fraude pide revisar su sentencia penal.'], ['Alguien dice que una ley rompe la igualdad que ordena la Constitución.'], ['Una familia demanda al Estado porque un carro oficial le dañó la casa.']], pista: 'Busca el delito, la ley frente a la Constitución y el reclamo contra el Estado.' },
            'El delito va a la Suprema, la ley a la Constitucional y el reclamo contra el Estado al Consejo de Estado.')],
      ],
      'Las elecciones y los documentos': [
        ['Paso a paso: las dos entidades electorales',
          xpMira('hoja', 'Dos entidades cuidan las elecciones. Veamos cómo **desmentir** algo que se diga de una de ellas.', { letras: ['?', '1', '2', '3'], paras: [['«La Registraduría solo trabaja el día de las elecciones».'], ['Muchas personas votan en un colegio.'], ['También entrega documentos de identidad durante todo el año.'], ['Las campañas ponen avisos en las calles.']] }, [
            ['La apuesta usa «solo»: asegura que no hace nada más.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de dónde se vota, no del trabajo de la entidad.', { luz: [1] }],
            ['La 2 muestra un trabajo de todo el año: choca con «solo». La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de las campañas: no toca el tema.', { luz: [3] }],
            ['El Consejo Nacional Electoral es otra entidad: revisa, por ejemplo, las cuentas de las campañas.', { luz: [] }],
            ['Ninguna depende del gobierno de turno, para que nadie arregle las elecciones a su favor.', { luz: [] }],
          ], 'Para desmentir, busca la oración sobre la misma entidad que no pueda ser cierta junto con la apuesta.'),
          xpHaz('hoja', 'Alguien dice: «un adulto puede votar con el carné del gimnasio». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Muchas personas tienen carné de un gimnasio.'], ['Para votar, un adulto presenta su cédula de ciudadanía.'], ['Las mesas de votación abren temprano.']], pista: 'Busca la oración que dice qué documento se necesita.' },
            'Si se vota con la cédula, el carné del gimnasio no sirve.')],
      ],
      'Más difícil: cada nivel en su asunto': [
        ['Paso a paso: buscar por los comienzos',
          xpMira('hoja', 'Si solo ves el **comienzo** de cada párrafo, úsalo como un letrero para saber dónde buscar.', { paras: [['En un colegio hay varias personas a cargo…'], ['En cuanto a las clases, cada profesor…'], ['Cuando dos estudiantes pelean, un comité…'], ['Para escoger personero, cada salón…']] }, [
            ['El primer comienzo solo presenta el tema: habrá varias personas a cargo.', { luz: [0], nota: { 0: 'presenta' } }],
            ['«En cuanto a las clases» anuncia que allí se habla de enseñar.', { luz: [1], nota: { 1: 'clases' } }],
            ['¿Quién atiende una pelea? Se busca donde se nombra el comité.', { luz: [2], nota: { 2: 'peleas' } }],
            ['¿Cómo se vota por personero? En el que habla de escogerlo.', { luz: [3], nota: { 3: 'elección' } }],
            ['La pregunta puede decir «votar» y el comienzo «escoger»: es la misma idea.', { luz: [3] }],
          ], 'Une cada pregunta con el tema que anuncia el comienzo, aunque use otras palabras.'),
          xpHaz('hoja', 'Toca el comienzo donde buscarías **quién tapa los huecos de las calles**.', { modo: 'toca', meta: [1], paras: [['Sobre las escuelas, cada municipio…'], ['En materia de vías, las del barrio…'], ['Para votar, cada persona…']], pista: 'Huecos y calles: ¿qué comienzo habla de ese tema?' },
            'Las calles son vías.')],
        ['Paso a paso: deducir una consecuencia',
          xpMira('hoja', 'Deducir también es sacar **lo que se sigue** de una tarea: si alguien revisa algo, puede mirar un caso.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El Consejo Nacional Electoral vigila las cuentas de las campañas.'], ['Una candidata hizo campaña para una alcaldía.'], ['Esa entidad vigila las cuentas de campaña.'], ['Esa entidad puede revisar lo que gastó la candidata.'], ['La candidata ganó las elecciones.']] }, [
            ['Arriba, con T, está el texto. Abajo hay tres frases.', { luz: [0, 1] }],
            ['La a repite lo escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero si vigila las cuentas, puede revisar las de ella.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c cuenta un resultado que el texto nunca menciona.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir lleva a algo seguro. «Seguro ganó» es adivinar.', { luz: [3, 4] }],
          ], 'Se deduce lo que se sigue sin falta de lo escrito; lo que habría que adivinar, no está.'),
          xpHaz('hoja', 'Texto: «Las asambleas aprueban ordenanzas. La del Cauca aprobó hoy una norma». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['La norma aprobada hoy es una ordenanza.'], ['Las asambleas aprueban ordenanzas.'], ['Todos los diputados votaron a favor.']], pista: 'Una está escrita, otra junta las dos oraciones y otra no aparece.' },
            'La regla está escrita, el nombre de la norma se deduce y el resultado de la votación no aparece.')],
        ['Paso a paso: el que no está en el grupo',
          xpMira('hoja', 'En un **EXCEPTO**, una opción puede tener un verbo parecido y no ser del grupo. Mira.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Aprueban normas el Congreso, las asambleas y los concejos.'], ['La Registraduría expide documentos y organiza votaciones.'], ['El Congreso'], ['Una asamblea'], ['La Registraduría'], ['Un concejo']] }, [
            ['La pregunta: según el texto, todos estos aprueban normas, EXCEPTO uno.', { luz: [0] }],
            ['La a, la b y la d están en la primera oración.', { luz: [0, 2, 3, 5], nota: { 2: 'sí', 3: 'sí', 5: 'sí' } }],
            ['La Registraduría aparece, pero en otra oración y con otra tarea.', { luz: [1, 4] }],
            ['«Expide documentos» no es aprobar normas: es la intrusa.', { luz: [4], nota: { 4: 'intrusa' } }],
            ['Lleva cada opción a su oración y mira qué se dice de ella.', { luz: [0, 1] }],
          ], 'Cada opción se prueba en su oración: que se nombre no significa que cumpla.'),
          xpHaz('hoja', 'Texto: «Lo electoral: Registraduría y Consejo Nacional Electoral. Lo municipal: concejo». Toca lo que **no** es electoral.', { modo: 'toca', meta: [2], paras: [['La Registraduría'], ['El Consejo Nacional Electoral'], ['El concejo']], pista: 'Mira en qué grupo pone el texto cada una.' },
            'El concejo es del municipio.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = consejo', 'no son lo mismo', 'ff'], ['asamblea: acuerdos', 'aprueba ordenanzas', 'ff'], ['una sola gran corte', 'cada una, su tema', 'ff'], ['alcaldía: cédulas', 'las da la Registraduría', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: confundir concejo, con c, que es del municipio, con un Consejo nacional.', { k: 1, on: 1 }],
            ['Error dos: cruzar las normas. La asamblea hace ordenanzas; el concejo, acuerdos.', { k: 2, on: 2 }],
            ['Error tres: creer que una sola corte decide todo.', { k: 3, on: 3 }],
            ['Error cuatro: pedir la cédula en la alcaldía.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta el territorio, el tema y la tarea.', { on: 0, r: 'territorio, tema y tarea' }],
          ], 'Lee bien cada nombre y une cada institución con su territorio y su tarea.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal aprueba ordenanzas.'], ['La asamblea departamental gobierna un municipio.'], ['El Consejo de Estado expide cédulas.'], ['La norma sobre un parque de Girón se discute en su concejo.']], pista: 'Revisa la norma, el territorio y la tarea de cada una.' },
            'Un asunto de un municipio lo discute su concejo.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de qué nivel es?': ['genero-o-cita'],
      'Paso a paso: qué norma y por cuánto tiempo': ['ajusta-alcance'],
      'Paso a paso: elegir la corte': ['pinta-tipos'],
      'Paso a paso: las dos entidades electorales': ['comprueba-apuesta'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: deducir una consecuencia': ['dice-deduce'],
      'Paso a paso: el que no está en el grupo': ['sella-parrafo'],
    },
    cierre: 'Tres niveles con sus autoridades y normas, tres altas cortes, dos entidades electorales y cada afirmación probada en el texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: un país diverso
  xpDetalla('icf-sc-ciudadania-3', {
    antes: [
      ['Desde cero: pueblo, lengua y costumbre',
        xpMira('dibujo', 'Empecemos desde cero con cinco palabras que sirven para hablar de **lo distinta** que es la gente.', TA([['pueblo', 'gente con historia común'], ['lengua', 'idioma que se habla'], ['costumbre', 'lo que se suele hacer'], ['creencia', 'lo que se cree'], ['cultura', 'todo eso junto']], { al: 34 }), [
          ['Un pueblo es un grupo que comparte una historia y se siente parte de ella.', { k: 1, on: 1 }],
          ['Una lengua es un idioma, como el castellano en el que estás leyendo.', { k: 2, on: 2 }],
          ['Una costumbre es lo que un grupo suele hacer, como sus fiestas o sus comidas.', { k: 3, on: 3 }],
          ['Una creencia es lo que alguien tiene por cierto sobre el mundo o sobre lo sagrado.', { k: 4, on: 4 }],
          ['La cultura junta lengua, costumbres, creencias y saberes de un grupo.', { k: 5, on: 5 }],
          ['Dos personas del mismo país pueden tener culturas distintas.', { on: 0, r: 'un país, varias culturas' }],
        ], 'Lengua, costumbres y creencias forman la cultura de un pueblo.'),
        xpHaz('hoja', 'Pon al margen de qué se habla en cada oración.', { modo: 'margen', rotulos: ['una costumbre', 'una lengua', 'una creencia'], meta: [1, 0, 2], paras: [['Las abuelas conversan en un idioma propio.'], ['Cada diciembre la familia prepara natilla.'], ['Muchos tienen por sagrada esa montaña.']], pista: 'Pregunta si se habla de un idioma, de algo que se hace o de algo que se cree.' },
          'El idioma es una lengua, la natilla de diciembre una costumbre y lo sagrado una creencia.')],
    ],
    previo: {
      'Derechos de los grupos étnicos': [['Desde cero: tierra de uno y de todos',
        xpMira('dibujo', 'Antes de los derechos sobre la tierra, mira la diferencia entre lo **de una persona** y lo **de una comunidad**.', TA([['propiedad privada', 'de una persona'], ['propiedad colectiva', 'de toda la comunidad'], ['título', 'papel que lo prueba'], ['consultar', 'preguntar y escuchar']]), [
          ['Propiedad privada: una cosa tiene dueño propio, como un lote a nombre de alguien.', { k: 1, on: 1 }],
          ['Propiedad colectiva: la tierra es de todo el grupo junto, no de uno solo.', { k: 2, on: 2 }],
          ['Un título es el documento oficial que prueba de quién es una tierra.', { k: 3, on: 3 }],
          ['Consultar es preguntar la opinión y escuchar antes de decidir.', { k: 4, on: 4 }],
          ['Proteger la tierra común ayuda a que un pueblo conserve su forma de vivir.', { on: 0, r: 'tierra y forma de vivir' }],
        ], 'La propiedad colectiva es del grupo; el título la prueba y consultar es escuchar antes.'),
        xpHaz('hoja', 'Pon al margen de quién es cada tierra.', { modo: 'margen', rotulos: ['de una persona', 'de la comunidad'], meta: [1, 0], paras: [['Un bosque que poseen y cuidan juntas todas las familias.'], ['Un lote que don Jairo compró a su nombre.']], pista: 'Pregunta cuántos son los dueños.' },
          'El bosque es de todas las familias; el lote, de don Jairo.')]],
    },
    luego: {
      'Los grupos étnicos': [
        ['Paso a paso: conocer cada grupo',
          xpMira('dibujo', 'Un **grupo étnico** es un pueblo con historia y rasgos propios dentro del país. Conoce cada uno.', TA([['indígenas', 'pueblos originarios'], ['afrocolombianos', 'raíces africanas'], ['raizales', 'San Andrés y Providencia'], ['palenqueros', 'San Basilio, Bolívar'], ['Rrom', 'pueblo gitano']], { al: 34 }), [
            ['Los pueblos indígenas ya vivían aquí antes de la llegada de los europeos, como el arhuaco.', { k: 1, on: 1 }],
            ['Las comunidades negras descienden de africanos; muchas viven en el Pacífico y el Caribe.', { k: 2, on: 2 }],
            ['Los raizales son el pueblo nativo del archipiélago de San Andrés, Providencia y Santa Catalina.', { k: 3, on: 3 }],
            ['Los palenqueros descienden de africanos esclavizados que huyeron y fundaron pueblos libres.', { k: 4, on: 4 }],
            ['San Basilio de Palenque, en Bolívar, conserva esa historia y su propia lengua.', { on: 4, r: 'palenque: pueblo de los que huyeron' }],
            ['El pueblo Rrom, o gitano, tiene tradiciones propias y su lengua es el romaní.', { k: 5, on: 5, r: '' }],
          ], 'Indígenas, comunidades negras, raizales, palenqueros y pueblo Rrom: cada uno con su historia.'),
          xpHaz('hoja', 'Pon al margen qué grupo es cada uno.', { modo: 'margen', rotulos: ['palenquero', 'indígena', 'raizal'], meta: [2, 0, 1], paras: [['Una familia isleña con antiguas raíces en Providencia.'], ['Unos tamboreros cuyo pueblo fundaron africanos que escaparon.'], ['El pueblo ticuna, que habita la Amazonía desde antes de la Colonia.']], pista: 'Fíjate en el lugar y en la historia que cuenta cada oración.' },
            'La isla es raizal, la huida a la libertad es palenquera y los ticuna son indígenas.')],
        ['Paso a paso: partir las palabras grandes',
          xpMira('dibujo', 'Una palabra larga se entiende si la **partes en pedazos**. Hagámoslo con las dos de esta lección.', TA([['pluri', 'varios'], ['étnico', 'de pueblos'], ['multi', 'muchos'], ['cultural', 'de formas de vivir']]), [
            ['«Pluri» quiere decir varios, como en «plural».', { k: 1, on: 1 }],
            ['«Étnico» habla de pueblos con identidad propia.', { k: 2, on: 2 }],
            ['Juntas: pluriétnico es que en un mismo país conviven distintos pueblos.', { on: 0, r: 'pluri + étnico' }],
            ['«Multi» quiere decir muchos.', { k: 3, on: 3, r: '' }],
            ['«Cultural» habla de formas de vivir: idiomas, creencias y costumbres.', { k: 4, on: 4 }],
            ['Ninguna de las dos cuenta cuánta gente hay: hablan de lo distinta que es.', { on: 0, r: 'multi + cultural' }],
            ['Y un archipiélago es un grupo de islas cercanas, como el de San Andrés.', { r: 'archipiélago: grupo de islas' }],
          ], 'Pluri y multi hablan de varios o muchos; étnico, de pueblos; cultural, de formas de vivir.'),
          xpHaz('hoja', 'Con esos pedazos, pon al margen la palabra que describe cada cosa.', { modo: 'margen', rotulos: ['multicolor', 'plurilingüe'], meta: [1, 0], paras: [['Un salón donde se usan varios idiomas.'], ['Una mochila tejida con muchos tonos.']], pista: 'Busca en cada palabra el pedazo que dice cuántos y el que dice de qué cosa se habla.' },
            'Varios idiomas: plurilingüe. Muchos tonos: multicolor.')],
      ],
      'Las lenguas': [
        ['Paso a paso: más lenguas y su territorio',
          xpMira('dibujo', 'Cada lengua étnica se une a **un pueblo** y a **un lugar**, donde es oficial. Mira más ejemplos.', TA([['ikun', 'pueblo arhuaco'], ['namtrik', 'pueblo misak'], ['creole', 'pueblo raizal'], ['palenquera', 'San Basilio'], ['castellano', 'todo el país']], { al: 34 }), [
            ['El ikun lo habla el pueblo arhuaco, en la Sierra Nevada de Santa Marta.', { k: 1, on: 1 }],
            ['El namtrik lo habla el pueblo misak, en el Cauca.', { k: 2, on: 2 }],
            ['El creole del archipiélago tiene base en el inglés.', { k: 3, on: 3 }],
            ['La lengua palenquera toma palabras del castellano y guarda raíces africanas.', { k: 4, on: 4 }],
            ['El castellano es oficial en todo el país; en sus territorios lo acompañan las otras.', { k: 5, on: 5 }],
            ['Oficial quiere decir que el Estado la reconoce: sirve ante las autoridades y en la escuela.', { on: 0, r: 'oficial: la reconoce el Estado' }],
          ], 'Una lengua étnica es oficial en el territorio de su pueblo, junto con el castellano.'),
          xpHaz('fichas', 'Pon la lengua que escucharías en cada lugar.', ficha(['en la Sierra Nevada', 'en Providencia', 'en un palenque de Bolívar'], ['ikun', 'creole', 'palenquera'], ['creole', 'palenquera', 'portugués', 'ikun'], 'Piensa qué pueblo vive en cada lugar y qué lengua habla. Una ficha sobra.'),
            'Sierra Nevada: ikun; Providencia: creole; palenque: lengua palenquera.')],
      ],
      'Derechos de los grupos étnicos': [
        ['Paso a paso: tres derechos, tres pistas',
          xpMira('hoja', 'Cada derecho deja una **pista**: quién es el dueño de la tierra o en qué momento se pregunta.', { paras: [['El pueblo misak siembra en tierras que son de todos sus miembros.'], ['Familias negras del Atrato comparten un título sobre sus tierras.'], ['Antes de hacer un puerto, se escucha al pueblo raizal.']] }, [
            ['Pueblo indígena y tierra de toda la comunidad: es un resguardo.', { luz: [0], nota: { 0: 'resguardo' } }],
            ['Comunidad negra y un solo título para sus familias: título colectivo.', { luz: [1], nota: { 1: 'título colectivo' } }],
            ['«Antes de» un proyecto se escucha al grupo: consulta previa.', { luz: [2], nota: { 2: 'consulta previa' } }],
            ['«Previa» quiere decir que va antes: avisar cuando ya está hecho no sirve.', { luz: [2] }],
            ['Las dos clases de tierra tienen algo en común: son de la comunidad, no de una persona.', { luz: [0, 1] }],
          ], 'Resguardo: tierra indígena común. Título colectivo: tierra común de comunidades negras. Consulta: antes.'),
          xpHaz('hoja', 'Pon al margen el derecho de cada caso.', { modo: 'margen', rotulos: ['consulta previa', 'resguardo', 'título colectivo'], meta: [0, 2, 1], paras: [['Los wayuu piden que los oigan antes de instalar molinos de viento en su tierra.'], ['En el Pacífico, cuarenta familias negras figuran juntas como dueñas de un terreno.'], ['Las tierras de los nasa en el Cauca son de toda la comunidad, no de cada familia.']], pista: 'Busca el «antes», y luego mira de qué pueblo es cada tierra.' },
            'Escuchar antes es consulta; la tierra negra común es título colectivo; la emberá, resguardo.')],
        ['Paso a paso: desmentir sobre la consulta',
          xpMira('hoja', 'Para **desmentir**, busca la oración que habla de lo mismo y no puede ser cierta junto a la apuesta.', { letras: ['?', '1', '2', '3'], paras: [['«La consulta previa se hace cuando la obra ya terminó».'], ['La obra del puerto duraría varios años.'], ['Al grupo se le pregunta antes de decidir el proyecto.'], ['Muchas comunidades viven cerca del mar.']] }, [
            ['La apuesta pone la pregunta al final de la obra.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de cuánto duraría, no de cuándo se pregunta.', { luz: [1] }],
            ['La 2 dice que se pregunta antes de decidir: choca de frente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de dónde viven: no toca el momento de preguntar.', { luz: [3] }],
            ['La prueba trata del mismo asunto y dice algo que no cabe con la apuesta.', { luz: [0, 2] }],
          ], 'Contra una apuesta sobre el momento, busca la oración que dice cuándo ocurre de verdad.'),
          xpHaz('hoja', 'Alguien dice: «solo el castellano puede ser oficial». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['En el país se habla mucho castellano.'], ['En sus territorios, las lenguas étnicas también son oficiales.'], ['Muchos jóvenes estudian inglés.']], pista: 'Busca la oración que nombra otra lengua con carácter oficial.' },
            'Si otras lenguas son oficiales en sus territorios, el castellano no es el único.')],
        ['Paso a paso: pistas para saber el grupo',
          xpMira('dibujo', 'Para saber de qué grupo habla un dato, busca la **pista**: una lengua, un lugar o un derecho.', TA([['el namtrik', 'indígenas misak'], ['Santa Catalina', 'raizales'], ['río Atrato', 'comunidades negras'], ['título colectivo', 'comunidades negras'], ['justicia propia', 'pueblos indígenas']], { al: 34 }), [
            ['Pista de lengua: el namtrik señala a los misak, un pueblo indígena.', { k: 1, on: 1 }],
            ['Pista de lugar: Santa Catalina es una isla del archipiélago, tierra de los raizales.', { k: 2, on: 2 }],
            ['A orillas del Atrato, en el Chocó, hay muchas comunidades negras.', { k: 3, on: 3 }],
            ['Pista de derecho: el título colectivo de la tierra se asocia a comunidades negras.', { k: 4, on: 4 }],
            ['Las autoridades indígenas pueden juzgar en su territorio con sus normas, respetando la Constitución.', { k: 5, on: 5 }],
            ['Usa también lo ya visto: el nombre del pueblo, su lugar y su idioma.', { on: 0, r: 'lengua, lugar o derecho' }],
          ], 'Una lengua, un lugar o un derecho te dicen de qué grupo habla cada dato.'),
          xpHaz('hoja', 'Pon al margen de qué grupo habla cada pista.', { modo: 'margen', rotulos: ['palenqueros', 'pueblo Rrom', 'raizales'], meta: [2, 0, 1], paras: [['Rezan y cantan en creole.'], ['Enseñan a los niños la lengua nacida en su palenque.'], ['Familias que se reconocen como gitanas.']], pista: 'Una pista es el creole, otra una lengua de palenque y otra el nombre del pueblo.' },
            'El creole señala a los raizales, el palenque a los palenqueros y «gitanas» al pueblo Rrom.')],
      ],
      'Más difícil: igualdad sin discriminación': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea se sostiene con **razones**. Los adornos de la historia, aunque ciertos, van al patio.', PI('Nadie vale menos por su religión', [['todos somos', 'iguales'], ['la fe no quita', 'derechos'], ['se puede pedir', 'protección']], ['el templo es azul', 'cantan el domingo']), [
            ['El techo es la idea: nadie vale menos por su religión.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución dice que todos nacen libres e iguales.', { k: 1, r: 'una norma' }],
            ['Segunda: prohíbe discriminar por la religión, así que la fe no quita derechos.', { k: 2, r: 'una prohibición' }],
            ['Tercera: quien es discriminado puede pedir protección, por ejemplo con una tutela.', { k: 3, r: 'un camino para reclamar' }],
            ['El color del templo no dice nada sobre el trato que merecen las personas.', { p: 1, r: '' }],
            ['Tampoco el día en que cantan: es parte de la escena.', { p: 2 }],
          ], 'Sostienen las normas, derechos y protecciones; los detalles de la escena solo adornan.'),
          xpHaz('fichas', '«El colegio respeta las creencias». Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['no obliga a nadie a rezar', 'nadie pierde cupo por su fe'], ['tiene un patio grande', 'nadie pierde cupo por su fe', 'las paredes son verdes', 'no obliga a nadie a rezar'], 'Busca lo que tiene que ver con creer o no creer; el edificio no cuenta.'),
            'No obligar a rezar y no negar cupos sostienen; el patio y las paredes adornan.')],
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto sobre derechos, revisa: ¿está **escrito**, se **deduce** o habría que inventarlo?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La consulta previa se hace antes de un proyecto que afecte a un grupo étnico.'], ['Una mina cambiaría la vida en el territorio de un pueblo indígena.'], ['La consulta va antes del proyecto.'], ['Antes de abrir la mina hay que consultar a ese pueblo.'], ['La mina daría muchos empleos.']] }, [
            ['Arriba, con T, hay una regla y un caso. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a repite la regla con otras palabras: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b sale de aplicar la regla al caso de la mina: se deduce.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c puede discutirse en la vida real, pero el texto no habla de empleos.', { luz: [4], nota: { 4: 'no está' } }],
            ['Una frase con «todos» o «siempre» pide aún más cuidado: ¿el texto llega tan lejos?', { luz: [] }],
          ], 'Escrito: lo señalas. Deducido: unes regla y caso. Inventado: no tiene dónde apoyarse.'),
          xpHaz('hoja', 'Texto: «En ese resguardo las escuelas usan la lengua propia. Irene estudia en una de ellas». Marca cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['En la escuela de Irene se usa la lengua propia.'], ['Las escuelas de ese resguardo usan la lengua propia.'], ['Irene es la mejor alumna de su curso.']], pista: 'Una repite el texto, otra junta las dos oraciones y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, lo de Irene se deduce y sus notas no aparecen.')],
        ['Paso a paso: la intrusa que no está',
          xpMira('hoja', 'En un **EXCEPTO**, busca cada opción en el texto. La que **ningún renglón** respalda es la intrusa.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['La ley protege tierras colectivas, la consulta previa y las lenguas propias.'], ['Tierras colectivas'], ['Consulta previa'], ['Viajar gratis en avión'], ['Lenguas propias']] }, [
            ['La pregunta: según el texto, la ley protege todo esto, EXCEPTO:', { luz: [0] }],
            ['La a y la b están nombradas tal cual en el texto.', { luz: [0, 1, 2], nota: { 1: 'está', 2: 'está' } }],
            ['La d también aparece, al final de la oración.', { luz: [0, 4], nota: { 4: 'está' } }],
            ['La c no sale por ningún lado: el texto no habla de aviones.', { luz: [3], nota: { 3: 'intrusa' } }],
            ['No uses lo que supones: usa solo lo que el texto respalda.', { luz: [0] }],
          ], 'La intrusa es la opción que no encuentra ningún apoyo en el texto.'),
          xpHaz('hoja', 'Texto: «En la fiesta del puerto se canta, se baila y se pesca». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Cantar'], ['Bailar'], ['Esquiar'], ['Pescar']], pista: 'Compara cada opción con las palabras del texto.' },
            'El texto no habla de esquiar.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['diversidad: estorbo', 'es riqueza protegida', 'ff'], ['una sola oficial', 'hay lenguas en su zona', 'ff'], ['avisar después', 'consultar antes', 'ff'], ['tierra común: mía', 'es de la comunidad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: ver la diversidad como un estorbo. La Constitución la reconoce y la protege.', { k: 1, on: 1 }],
            ['Error dos: olvidar que las lenguas étnicas son oficiales en sus territorios.', { k: 2, on: 2 }],
            ['Error tres: creer que basta con avisar cuando la obra ya está hecha.', { k: 3, on: 3 }],
            ['Error cuatro: pensar que una persona puede vender sola la tierra de todos.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta de qué grupo se habla y qué derecho está en juego.', { on: 0, r: '¿qué grupo? ¿qué derecho?' }],
          ], 'La diversidad se protege: lenguas, tierras comunes, consulta antes y el mismo valor para todos.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [0], paras: [['Un indígena tiene los derechos de todo colombiano y otros de su pueblo.'], ['Basta contarle el proyecto a la comunidad cuando termine.'], ['Un solo habitante puede vender el resguardo.'], ['Hablar con otro acento permite pagar menos salario.']], pista: 'Descarta las que se equivocan sobre la consulta, la tierra o la igualdad.' },
            'Los derechos de los grupos étnicos se suman a los de todos.')],
      ],
    },
    practica: {
      'Paso a paso: partir las palabras grandes': ['ajusta-alcance'],
      'Paso a paso: tres derechos, tres pistas': ['pinta-tipos'],
      'Paso a paso: desmentir sobre la consulta': ['comprueba-apuesta'],
      'Paso a paso: pistas para saber el grupo': ['genero-o-cita'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa que no está': ['sella-parrafo'],
    },
    cierre: 'Un país de varios pueblos y lenguas, con tierras comunes, consulta previa e igualdad, y cada afirmación probada en el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-constitucion.js
// Lecciones muy detalladas del mundo «icf-sc-constitucion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en lo que ya enseña el mundo base (normas, Estado, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });

  // Las tres ramas en columnas: v.k cuántas partes se ven (1 legislativa, 2 y 3 ejecutiva, 4 judicial, 5 concejo, 6 colaboran).
  const ramas = (v, K) => {
    const col = (i, t, filas, c) => {
      const x = 8 + i * 110;
      return K.r(x, 24, 104, 28, c, 7) + K.t(x + 52, 43, t, 's') + filas.map(([f, desde], j) => K.f(Math.min(1, v.k - desde + 1), K.r(x, 58 + j * 26, 104, 22, 'fn', 6) + K.t(x + 52, 73 + j * 26, f, 's'))).join('');
    };
    return K.t(170, 15, 'tres ramas', 's ta') +
      K.f(Math.min(1, v.k), col(0, 'legislativa', [['Congreso', 1], ['Senado', 1], ['Cámara', 1]], 'fa')) +
      K.f(Math.min(1, v.k - 1), col(1, 'ejecutiva', [['presidente', 2], ['ministros', 2], ['gobernadores', 3], ['alcaldes', 3]], 'fg')) +
      K.f(Math.min(1, v.k - 3), col(2, 'judicial', [['jueces', 4], ['tribunales', 4], ['altas cortes', 4]], 'ff')) +
      K.f(Math.min(1, v.k - 4), K.r(40, 170, 260, 26, 'fo', 7) + K.t(170, 188, 'concejo: normas del municipio', 's')) +
      K.f(Math.min(1, v.k - 5), K.t(170, 216, 'separadas, pero colaboran', 's tg'));
  };
  // Balanza de una tesis: v.a datos que apoyan, v.d que debilitan, v.n que no pesan; v.g inclinación (positiva: gana «apoya»).
  const balanza = (v, K) => {
    const g = v.g, carta = (x, y, s, c) => K.r(x, y, 150, 24, c, 6) + K.t(x + 75, y + 16, s, 's');
    let h = K.t(170, 18, v.t1, 's ta') + K.t(170, 35, v.t2, 's ta') + K.p([[158, 164], [182, 164], [170, 64]], 'fn') + K.l(85, 62 + g, 255, 62 - g, 'lg gr') +
      K.l(85, 62 + g, 85, 78 + g, 'lm') + K.l(255, 62 - g, 255, 78 - g, 'lm') + K.l(10, 78 + g, 160, 78 + g, 'la') + K.l(180, 78 - g, 330, 78 - g, 'lf');
    v.si.forEach((s, i) => { h += K.f(Math.min(1, v.a - i), carta(10, 82 + g + i * 28, s, 'fa')); });
    v.no.forEach((s, i) => { h += K.f(Math.min(1, v.d - i), carta(180, 82 - g + i * 28, s, 'ff')); });
    return h + K.t(78, 178, 'apoya', 'ta') + K.t(262, 178, 'debilita', 'tf') + K.f(v.n, K.r(60, 188, 220, 26, 'fn', 7) + K.t(170, 206, v.nada, 's tm')) + K.t(170, 232, v.r || '', 's tg');
  };
  const BAL = o => ({ dib: balanza, v: { a: 0, d: 0, n: 0, g: 0, r: '', ...o }, alto: 240 });
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    const n = v.c.length, w = n > 2 ? 104 : 130, x0 = 170 - (n * w + (n - 1) * 6) / 2;
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = x0 + i * (w + 6); h += K.f(Math.min(1, v.k - i), K.r(x, 80, w, 58, 'fo', 4) + K.t(x + w / 2, 104, a, 's') + K.t(x + w / 2, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: Estado y ramas
  xpDetalla('icf-sc-constitucion-1', {
    antes: [
      ['Desde cero: poder, autoridad y dinero público',
        xpMira('dibujo', 'Empecemos desde cero. Esta lección habla del **poder** del Estado. Primero, cuatro palabras que vas a oír mucho.', TA([['poder', 'decidir por otros'], ['autoridad', 'decide por su cargo'], ['funcionario', 'trabaja para el Estado'], ['dinero público', 'es de todos']]), [
          ['Tener poder es poder decidir cosas que afectan a otras personas.', { k: 1, on: 1 }],
          ['Una autoridad decide porque ocupa un cargo reconocido, como una alcaldesa o un juez.', { k: 2, on: 2 }],
          ['Un funcionario es una persona que trabaja para el Estado y cumple tareas oficiales.', { k: 3, on: 3 }],
          ['El dinero público es la plata que se reúne para cosas de todos. No es de quien gobierna.', { k: 4, on: 4 }],
          ['Cuando alguien decide por muchos, conviene preguntar quién lo puede frenar.', { on: 0, r: '¿quién lo frena?' }],
        ], 'Quien decide por muchos necesita reglas, límites y alguien que mire lo que hace.'),
        xpHaz('fichas', 'Pon a cada caso la palabra que le corresponde.', ficha(['empleada de un juzgado', 'la caja del municipio', 'ordenar cerrar calles'], ['funcionaria', 'dinero público', 'poder'], ['poder', 'dinero público', 'contrato', 'funcionaria'], 'Pregunta si es una persona que trabaja, una plata o la capacidad de decidir.'),
          'La empleada es funcionaria, la caja guarda dinero público y ordenar es usar el poder.')],
      ['Desde cero: impuesto, presupuesto y contrato',
        xpMira('dibujo', 'Para seguir el camino de una obra necesitas las palabras de la **plata pública**. Vamos una por una.', TA([['impuesto', 'pago para todos'], ['presupuesto', 'plan del gasto'], ['proyecto', 'propuesta sin aprobar'], ['contrato', 'acuerdo que obliga'], ['obra pública', 'se hace para la gente']], { al: 34 }), [
          ['Un impuesto es un pago obligatorio que sirve para los gastos de todos.', { k: 1, on: 1 }],
          ['El presupuesto dice cuánto dinero habrá en el año y en qué se va a gastar.', { k: 2, on: 2 }],
          ['Un proyecto es una propuesta: todavía no vale hasta que quien decide la apruebe.', { k: 3, on: 3 }],
          ['Un contrato es un acuerdo escrito: una empresa hace un trabajo y le pagan por él.', { k: 4, on: 4 }],
          ['Una obra pública es una construcción para la gente, como un acueducto o una calle.', { k: 5, on: 5 }],
          ['Aprobar es decir oficialmente que sí. Sin ese sí, el proyecto se queda en papel.', { on: 0, r: 'aprobar = dar el sí oficial' }],
        ], 'Cada palabra nombra una pieza distinta del manejo del dinero público: no las mezcles.'),
        xpHaz('fichas', 'Pon el nombre que le toca a cada papel o pago.', ficha(['pago por tener casa', 'cuánto irá a salud', 'firman pintor y colegio'], ['un impuesto', 'el presupuesto', 'un contrato'], ['un contrato', 'una ley', 'un impuesto', 'el presupuesto'], 'Uno se paga por obligación, otro reparte la plata del año y otro lo firman dos partes.'),
          'Lo que se paga es impuesto, el reparto del gasto es presupuesto y lo firmado, contrato.')],
    ],
    luego: {
      'Estado social de derecho': [['Paso a paso: las otras palabras del artículo 1',
        xpMira('dibujo', 'El artículo 1 dice más: Colombia es una **República** y tiene otras características. Vamos palabra por palabra.', TA([['República', 'gobernantes sin rey'], ['descentralizada', 'lo local decide'], ['participativa', 'la gente interviene'], ['pluralista', 'caben ideas distintas'], ['dignidad humana', 'nadie es una cosa']], { al: 34 }), [
          ['República: no hay rey; quienes gobiernan ocupan su cargo por un tiempo.', { k: 1, on: 1 }],
          ['Descentralizada: no todo se decide en la capital; departamentos y municipios deciden lo suyo.', { k: 2, on: 2 }],
          ['Democrática y participativa: la gente elige a quien gobierna y puede intervenir en decisiones.', { k: 3, on: 3 }],
          ['Pluralista: caben personas con ideas, creencias y formas de vivir distintas.', { k: 4, on: 4 }],
          ['Respeta la dignidad humana: cada persona vale por sí misma y merece buen trato.', { k: 5, on: 5 }],
          ['Y pone por delante el interés general: lo que conviene a todos pesa más que un capricho.', { on: 0, r: 'primero, el interés general' }],
        ], 'Además de social y de derecho: República descentralizada, participativa y pluralista.'),
        xpHaz('hoja', 'Pon al margen qué palabra del artículo 1 se ve en cada caso.', { modo: 'margen', rotulos: ['pluralista', 'descentralizada', 'participativa'], meta: [2, 0, 1], paras: [['Los vecinos votan en qué gastar una parte del dinero.'], ['En la misma plaza se reúnen iglesias distintas sin prohibirse.'], ['Un municipio fija el horario de su plaza de mercado.']], pista: 'Pregunta si la gente interviene, si caben creencias distintas o si decide lo local.' },
          'Votar el gasto es participar, las iglesias son pluralismo y el horario local, descentralización.')]],
      'Tres ramas': [['Paso a paso: quién es quién en cada rama',
        xpMira('dibujo', 'Cada rama tiene **sus propias personas**. Pongamos nombres en cada una, sin afán.', { dib: ramas, v: { k: 0 }, alto: 224 }, [
          ['La rama legislativa es el Congreso, con dos grupos elegidos por voto: Senado y Cámara.', { k: 1 }],
          ['En la ejecutiva están el presidente y sus ministros, que le ayudan a gobernar cada tema.', { k: 2 }],
          ['También son de la ejecutiva los gobernadores de departamento y los alcaldes de municipio.', { k: 3 }],
          ['En la judicial están los jueces, los tribunales de varios jueces y las altas cortes.', { k: 4 }],
          ['El concejo aprueba normas de un municipio, pero no es el Congreso: es otra corporación.', { k: 5 }],
          ['Las ramas tienen tareas separadas, pero deben colaborar para cumplir los fines del Estado.', { k: 6 }],
        ], 'Cada rama tiene sus integrantes y su tarea: están separadas, pero colaboran.'),
        xpHaz('fichas', 'Pon quién cumple cada papel.', ficha(['parte del Congreso', 'dirige la salud del país', 'resuelve en un juzgado'], ['la Cámara', 'un ministro', 'un juez'], ['un juez', 'la Cámara', 'un concejal', 'un ministro'], 'Recuerda las columnas: una es de leyes, otra de gobierno y otra de pleitos.'),
          'La Cámara es del Congreso, el ministro ayuda a gobernar y el juez resuelve pleitos.')],
      ['Paso a paso: la rama se reconoce por el verbo',
        xpMira('hoja', 'Para saber la rama, mira **qué se está haciendo**: el verbo. Practiquemos con casos nuevos.', { paras: [['La Cámara aprueba una ley de turismo.'], ['Un alcalde organiza la recolección de basuras.'], ['Un juez decide a quién le toca una herencia.'], ['Una ministra pone en marcha un plan de vacunas.']] }, [
          ['«Aprueba una ley»: crea una regla para todos. Eso es legislar.', { luz: [0], nota: { 0: 'legislativa' } }],
          ['«Organiza las basuras»: pone a funcionar un servicio. Eso es gobernar.', { luz: [1], nota: { 1: 'ejecutiva' } }],
          ['«Decide a quién le toca»: hay un pleito y alguien lo resuelve según la ley. Es juzgar.', { luz: [2], nota: { 2: 'judicial' } }],
          ['«Pone en marcha un plan»: hace que algo se cumpla. También es gobernar.', { luz: [3], nota: { 3: 'ejecutiva' } }],
          ['Tres preguntas: ¿crea la regla, la pone en marcha o resuelve un pleito?', { luz: [0, 1, 2] }],
        ], 'Crear la ley es legislativa; ponerla en marcha, ejecutiva; resolver un pleito con la ley, judicial.'),
        xpHaz('hoja', 'Pon al margen la rama que actúa en cada oración.', { modo: 'margen', rotulos: ['judicial', 'ejecutiva', 'legislativa'], meta: [2, 0, 1], paras: [['El Congreso cambia las reglas sobre arriendos.'], ['Un tribunal resuelve un pleito entre dos vecinos.'], ['Una alcaldesa pone a funcionar comedores escolares.']], pista: 'Fíjate en el verbo: cambia reglas, resuelve un pleito o pone a funcionar.' },
          'Cambiar reglas es legislar, resolver el pleito es juzgar y abrir comedores es gobernar.')]],
      'Los que vigilan': [['Paso a paso: ¿hace el trabajo o lo vigila?',
        xpMira('dibujo', 'Hay entidades que **hacen** y otras que **vigilan**. Una sola pregunta las separa.', TA([['gobernación', 'rama: gobierna'], ['juzgado', 'rama: juzga'], ['personería', 'control: acompaña'], ['Defensoría', 'control: derechos']]), [
          ['La pregunta es esta: ¿hace el trabajo del Estado o revisa a quienes lo hacen?', { r: '¿hace o vigila?' }],
          ['Una gobernación dirige un departamento: hace el trabajo. Es parte de una rama.', { k: 1, on: 1, r: '' }],
          ['Un juzgado es la oficina de un juez: resuelve pleitos. También es parte de una rama.', { k: 2, on: 2 }],
          ['La personería, en cada municipio, ayuda a la gente y mira que se respeten sus derechos.', { k: 3, on: 3 }],
          ['La Defensoría del Pueblo defiende los derechos en todo el país: es órgano de control.', { k: 4, on: 4 }],
          ['Las cortes juzgan: aunque revisen normas, son parte de la rama judicial.', { on: 0, r: 'quien juzga está en una rama' }],
        ], 'Gobernar, legislar y juzgar son tareas de las ramas; vigilar y pedir cuentas, de los órganos de control.'),
        xpHaz('hoja', 'Toca las **dos** tareas que son de **control**.', { modo: 'toca', meta: [1, 3], paras: [['Repartir los mercados de un programa.'], ['Averiguar si un funcionario maltrató a un usuario.'], ['Dictar la decisión en un pleito de familia.'], ['Revisar en qué se gastó la plata de un comedor.']], pista: 'Controlar es mirar lo que otro hizo y pedirle cuentas.' },
          'Averiguar la conducta y revisar el gasto es vigilar; repartir y decidir pleitos es hacer.')],
      ['Paso a paso: buscar por los comienzos',
        xpMira('hoja', 'A veces solo ves el **comienzo** de cada párrafo. Igual puedes saber dónde buscar cada respuesta.', { paras: [['La biblioteca del pueblo abrió en una casa vieja…'], ['Para prestar un libro se pide un carné…'], ['Cuando un libro se pierde, quien lo tenía…'], ['Los sábados, además, hay talleres de lectura…']] }, [
          ['Cada comienzo anuncia un tema, como el letrero de una caja guardada.', { luz: [] }],
          ['¿Dónde busco qué pasa si pierdo un libro? En el que habla de un libro perdido.', { luz: [2], nota: { 2: 'si se pierde' } }],
          ['¿Y qué necesito para llevarme uno? En el que habla de prestar.', { luz: [1], nota: { 1: 'prestar' } }],
          ['La pregunta puede usar otras palabras: «llevarme uno» quiere decir «prestar».', { luz: [1] }],
          ['No hace falta saber la respuesta: solo en cuál párrafo va a estar.', { luz: [] }],
          ['«Además» avisa que el párrafo suma algo nuevo a lo que ya se contó.', { luz: [3] }],
        ], 'El comienzo dice el tema del párrafo: une cada pregunta con la idea, no solo con una palabra copiada.'),
        xpHaz('hoja', 'Toca el comienzo donde buscarías **cuánto cuesta tener un puesto**.', { modo: 'toca', meta: [1], paras: [['La plaza de mercado se construyó hace muchos años…'], ['Cada mes, los comerciantes pagan por su local…'], ['Para mantenerla limpia, cada mañana…'], ['En diciembre los pasillos se llenan…']], pista: 'La pregunta habla de plata: ¿qué comienzo habla de pagar?' },
          'El párrafo que habla de pagar por el local es el que responde cuánto cuesta.')]],
      'Más difícil: ramas y control en un mismo caso': [
        ['Paso a paso: el camino de una decisión',
          xpMira('dibujo', 'Muchas decisiones del Estado van **en cadena**: cada paso necesita el anterior. Mira el camino de una ley.', TA([['1. el Congreso la aprueba'], ['2. el presidente la firma'], ['3. un ciudadano la demanda'], ['4. la Corte Constitucional decide']], { fl: 1 }), [
            ['Primero, el Congreso discute el proyecto de ley y lo aprueba.', { k: 1, on: 1 }],
            ['Después, el presidente la sanciona: la firma, y la ley se publica para que se conozca.', { k: 2, on: 2 }],
            ['Luego, alguien que la cree contraria a la Constitución puede demandarla.', { k: 3, on: 3 }],
            ['Para una ley, esa demanda la estudia y la decide la Corte Constitucional.', { k: 4, on: 4 }],
            ['Palabras como «primero», «antes» y «solo entonces» muestran el orden.', { on: 0, r: 'palabras que dan el orden' }],
            ['Pregunta siempre: ¿qué tuvo que pasar antes para que esto fuera posible?', { r: '¿qué tuvo que pasar antes?' }],
          ], 'Ordena preguntando qué necesita cada paso para poder ocurrir.'),
          xpHaz('fichas', 'Un **pleito** (desacuerdo) llega a un juez, cuya decisión se llama **sentencia**. Ordena.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['llega la demanda', 'oye a las partes', 'dicta sentencia', 'se cumple'], ['dicta sentencia', 'se cumple', 'llega la demanda', 'oye a las partes'], 'El juez no puede decidir sobre algo que no ha llegado ni sin haber escuchado.'),
            'Primero llega el pedido, luego se escucha, después se decide y al final se cumple.')],
        ['Paso a paso: escrito, deducido o inventado',
          xpMira('hoja', 'Con un caso del Estado, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'T', 'a', 'b', 'c'], paras: [['La personería atiende quejas solo los lunes y los jueves.'], ['Rosa únicamente puede ir un jueves.'], ['El personero pidió a un funcionario explicar una demora.'], ['Esa oficina recibe quejas dos días por semana.'], ['Si Rosa va a poner su queja, será un jueves.'], ['El funcionario es nuevo en el cargo.']] }, [
            ['Las oraciones con T son el texto. Abajo hay tres frases para revisar.', { luz: [0, 1, 2] }],
            ['La a dice con otras palabras la primera oración: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
            ['La b no está escrita, pero sale de juntar los días de atención con los de Rosa.', { luz: [0, 1, 4], nota: { 4: 'se deduce' } }],
            ['La c puede ser cierta o falsa: nada en el texto lo cuenta. No está.', { luz: [5], nota: { 5: 'no está' } }],
            ['Ojo: pedir explicaciones es preguntar. Con eso solo no se sabe si alguien obró mal.', { luz: [2] }],
            ['«Solo» y «únicamente» cierran posibilidades: con ellas se puede deducir.', { luz: [0, 1] }],
          ], 'Dice: está escrito. Se deduce: se sigue de lo escrito. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El inspector no puede multar sin oír antes al dueño de la tienda». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 1, 0], paras: [['El dueño de la tienda dijo mentiras.'], ['Si lo multó sin oírlo, el inspector se saltó una regla.'], ['Antes de multar, el inspector tiene que oír al dueño.']], pista: 'Una repite el texto, otra aplica la regla a un caso y otra cuenta algo que nadie dijo.' },
            'La última repite la regla, la del medio la aplica y las mentiras no aparecen.')],
        ['Paso a paso: una tesis en la balanza',
          xpMira('dibujo', 'Una **tesis** es una idea que alguien defiende. Cada dato puede **apoyarla**, **debilitarla** o no pesar.', BAL({ t1: 'Tesis: el mercado campesino ocupa', t2: 'la plaza, pero abarata la comida', si: ['no se puede jugar'], no: ['la comida subió', 'la plaza sigue libre'], nada: 'la plaza es redonda' }), [
            ['Esta tesis tiene dos partes: ocupa la plaza y abarata la comida.', { r: 'dos partes' }],
            ['Los sábados no se puede jugar allí: eso apoya que el mercado ocupa la plaza.', { a: 1, g: 8, r: 'apoya: ocupa la plaza' }],
            ['Si la comida subió desde que hay mercado, choca con «abarata»: la debilita.', { d: 1, g: 0, r: 'choca con «abarata»' }],
            ['Si la plaza sigue libre los sábados, choca con «ocupa»: también la debilita.', { d: 2, g: -8, r: 'choca con «ocupa»' }],
            ['La plaza es redonda: aunque sea cierto, no cambia nada. No pesa.', { n: 1, r: 'no toca la idea' }],
            ['Pregunta: si este dato es cierto, ¿creo más, creo menos o me da igual?', { r: '¿creo más, menos o igual?' }],
          ], 'Apoya lo que hace creíble alguna parte; debilita lo que choca con ella; lo ajeno no pesa.'),
          xpHaz('hoja', '**Tesis:** reunir al barrio toma tiempo, pero calma las peleas. Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El salón comunal está pintado de amarillo.'], ['Después de reunirse, hubo menos quejas entre vecinos.'], ['Se reunieron muchas veces y las peleas aumentaron.']], pista: 'Imagina que cada dato es cierto: ¿crees más en la tesis, menos o te da igual?' },
            'Menos quejas apoya, más peleas debilita y el color del salón no pesa.')],
        ['Paso a paso: la opción que cambia de actor',
          xpMira('hoja', 'En un **EXCEPTO**, la intrusa a veces usa palabras del texto pero cambia **quién** hizo la acción.', { letras: ['T', 'T', 'T', 'a', 'b', 'c', 'd'], paras: [['La personería recibió las quejas de las familias.'], ['La alcaldesa mandó reparar el acueducto.'], ['Un juez ordenó entregar agua mientras tanto.'], ['Las quejas llegaron a la personería.'], ['La alcaldesa dio la orden de reparar.'], ['Un juez decidió algo sobre el agua.'], ['La personería ordenó entregar agua.']] }, [
            ['La pregunta sería: según el texto, todo esto pasó, EXCEPTO una cosa.', { luz: [0, 1, 2] }],
            ['La a se prueba con la primera oración.', { luz: [0, 3], nota: { 3: 'está' } }],
            ['La b se prueba con la segunda, y la c, con la tercera.', { luz: [1, 2, 4, 5], nota: { 4: 'está', 5: 'está' } }],
            ['La d suena bien: habla de la personería y de entregar agua.', { luz: [6] }],
            ['Pero quien ordenó entregar agua fue un juez: cambió el actor. Es la intrusa.', { luz: [2, 6], nota: { 6: 'intrusa' } }],
            ['Revisa siempre dos cosas: qué se hizo y quién lo hizo.', { luz: [] }],
          ], 'Una opción puede usar palabras del texto y ser falsa: comprueba quién hace cada acción.'),
          xpHaz('hoja', 'Texto: «El Senado aprobó la ley y la alcaldía la aplicó». Todo es cierto, **excepto** una frase. Tócala.', { modo: 'toca', meta: [2], paras: [['El Senado le dio el sí a una norma.'], ['La alcaldía puso en marcha la ley.'], ['La alcaldía fue la que aprobó la ley.'], ['Hubo una ley.']], pista: 'Para cada frase, pregunta quién hizo esa acción según el texto.' },
            'La alcaldía aplicó la ley; quien la aprobó fue el Senado.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = Congreso', 'son corporaciones distintas', 'ff'], ['Contraloría condena', 'condena un juez', 'ff'], ['ramas sin trato', 'colaboran entre sí', 'ff'], ['social = fiesta', 'vida digna para todos', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que el concejo del municipio es el Congreso.', { k: 1, on: 1 }],
            ['Error dos: creer que la Contraloría mete presos. Ella cuida la plata; los delitos los juzga un juez.', { k: 2, on: 2 }],
            ['Error tres: pensar que separar el poder es que las ramas no se hablen.', { k: 3, on: 3 }],
            ['Error cuatro: leer «social» como reunión o fiesta. Habla de garantizar una vida digna.', { k: 4, on: 4 }],
            ['Y recuerda: abrir una investigación no es lo mismo que condenar.', { on: 0, r: 'investigar no es condenar' }],
          ], 'Cada autoridad tiene su tarea: no mezcles al concejo con el Congreso ni a quien vigila con quien condena.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal es una parte del Senado.'], ['La Contraloría manda a la cárcel a quien roba.'], ['Las tres ramas tienen prohibido colaborar.'], ['En un pueblo sin agua, un Estado social tiene una tarea pendiente.']], pista: 'Descarta las que mezclan cargos o exageran lo que significa separar.' },
            'La última es la correcta: «social» obliga a atender necesidades básicas.')],
      ],
    },
    practica: {
      'Paso a paso: la rama se reconoce por el verbo': ['pinta-tipos'],
      'Paso a paso: ¿hace el trabajo o lo vigila?': ['genero-o-cita'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: el camino de una decisión': ['pasos-del-proceso'],
      'Paso a paso: escrito, deducido o inventado': ['dice-deduce'],
      'Paso a paso: una tesis en la balanza': ['balanza-tesis'],
      'Paso a paso: la opción que cambia de actor': ['sella-parrafo'],
    },
    cierre: 'Poder con límites, Estado social de derecho, tres ramas, órganos de control y cómo comprobar cada cosa en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: mecanismos
  xpDetalla('icf-sc-constitucion-2', {
    antes: [
      ['Desde cero: reclamar ante alguien',
        xpMira('dibujo', 'Empecemos desde cero. Antes de las herramientas, entiende **a quién** se le puede reclamar y quién decide.', TA([['reclamar', 'pedir lo que te deben'], ['autoridad', 'tiene cargo del Estado'], ['particular', 'no es autoridad'], ['juez', 'decide según la ley'], ['fallo', 'decisión del juez']], { al: 34 }), [
          ['Reclamar es pedir, con razones, algo que te deben o que te están quitando.', { k: 1, on: 1 }],
          ['A veces se reclama a una autoridad: una oficina o una persona con un cargo del Estado.', { k: 2, on: 2 }],
          ['Un particular es quien no es autoridad: una empresa, un vecino o un colegio privado.', { k: 3, on: 3 }],
          ['Un juez escucha el caso y decide según la ley.', { k: 4, on: 4 }],
          ['Su decisión se llama fallo, y cumplirlo es obligatorio.', { k: 5, on: 5 }],
        ], 'Se reclama a autoridades o a particulares; si hace falta, un juez decide con un fallo.'),
        xpHaz('hoja', 'Toca los **dos** que son particulares.', { modo: 'toca', meta: [0, 2], paras: [['Una tienda de celulares'], ['Una secretaría de gobierno'], ['El dueño de un edificio de apartamentos'], ['Una gobernación']], pista: 'Descarta las oficinas que son parte del Estado.' },
          'La tienda y el dueño del edificio no son autoridades.')],
      ['Desde cero: lo básico de cada persona',
        xpMira('dibujo', 'Hay derechos tan básicos que se llaman **fundamentales**: son de cada persona. Mira algunos.', TA([['vida', 'seguir viviendo'], ['igualdad', 'sin discriminación'], ['libertad', 'moverte y opinar'], ['salud', 'recibir atención'], ['educación', 'sobre todo de niños']], { al: 34 }), [
          ['La vida es el primero: sin ella no se puede disfrutar ningún otro.', { k: 1, on: 1 }],
          ['La igualdad: nadie puede ser tratado peor por quién es.', { k: 2, on: 2 }],
          ['La libertad: moverte, pensar y decir lo que opinas.', { k: 3, on: 3 }],
          ['La salud y la educación, en especial la de niñas y niños, también se protegen así.', { k: 5, on: 0 }],
          ['Un derecho se vulnera cuando ya se está dañando.', { r: 'vulnerar: ya hay daño' }],
          ['Se amenaza cuando está en peligro de dañarse. En ambos casos se puede reclamar.', { r: 'amenazar: viene el daño' }],
        ], 'Fundamentales: vida, igualdad, libertad, salud y educación. Vulnerar es dañar; amenazar, poner en peligro.'),
        xpHaz('hoja', 'Pon al margen si el derecho ya está vulnerado o solo amenazado.', { modo: 'margen', rotulos: ['ya vulnerado', 'amenazado'], meta: [1, 0], paras: [['Un joven recibe mensajes que anuncian que lo van a golpear.'], ['A una niña ya la sacaron del colegio sin razón.']], pista: 'Pregunta si el daño ya ocurrió o todavía puede ocurrir.' },
          'Los mensajes anuncian un daño; la salida del colegio ya es un daño.')],
    ],
    luego: {
      'Las herramientas': [
        ['Paso a paso: ¿de una persona o de todos?',
          xpMira('hoja', 'Entre **tutela** y **acción popular** decide una pregunta: ¿de quién es el derecho que se afecta?', { paras: [['A Nora le publican sus fotos privadas sin permiso.'], ['Se está malgastando la plata de toda la alcaldía.'], ['A un joven lo echan del trabajo por su religión.'], ['Un teatro público no tiene salidas de emergencia.']] }, [
            ['Publicar sus fotos daña la intimidad de Nora, un derecho fundamental: tutela.', { luz: [0], nota: { 0: 'tutela' } }],
            ['La plata de la alcaldía es de todos: cuidarla es colectivo. Camino: acción popular.', { luz: [1], nota: { 1: 'popular' } }],
            ['Echar a alguien por su religión daña la igualdad de esa persona: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Las salidas protegen a cualquiera que entre: seguridad de todos. Acción popular.', { luz: [3], nota: { 3: 'popular' } }],
            ['Que sean varios no basta: tres alumnos golpeados tienen cada uno su propio derecho.', { luz: [] }],
            ['Pregunta: ¿el daño cae sobre alguien con nombre o sobre un bien que todos comparten?', { luz: [] }],
          ], 'Derecho fundamental de alguien: tutela. Bien que comparten todos: acción popular.'),
          xpHaz('hoja', 'Toca los **dos** casos que afectan un derecho **fundamental** de alguien.', { modo: 'toca', meta: [1, 3], paras: [['Un puente público sin barandas pone en riesgo a cualquiera.'], ['A Leo le leen sus cartas privadas sin permiso.'], ['El humo de una ladrillera ensucia el aire de todo el pueblo.'], ['A dos hermanas las encierran contra su voluntad.']], pista: 'Busca los casos donde el daño cae sobre personas concretas y no sobre un bien de todos.' },
            'Leo y las hermanas sufren un daño propio; el puente y el aire son asunto de todos.')],
        ['Paso a paso: la petición por dentro',
          xpMira('dibujo', 'El **derecho de petición** es la herramienta más usada. Veamos sus piezas, una por una.', TA([['quién', 'cualquier persona'], ['cómo', 'escrita o de palabra'], ['tono', 'con respeto'], ['respuesta', 'de fondo'], ['plazo general', '15 días hábiles']], { al: 34 }), [
            ['Cualquier persona puede presentar una petición, y no necesita abogado.', { k: 1, on: 1 }],
            ['Se puede hacer por escrito o de palabra.', { k: 2, on: 2 }],
            ['Tiene que ser respetuosa: se pide sin insultar a nadie.', { k: 3, on: 3 }],
            ['La respuesta debe ser de fondo: contestar justo lo que se preguntó.', { k: 4, on: 4 }],
            ['Por regla general hay quince días hábiles: no cuentan fines de semana ni festivos.', { k: 5, on: 5 }],
            ['De fondo no significa decir que sí: pueden negar, pero explicando por qué.', { on: 4, r: 'pueden negar, con razones' }],
          ], 'Petición: respetuosa, escrita o de palabra, con respuesta de fondo y dentro del plazo.'),
          xpHaz('hoja', 'Pon al margen si cada respuesta contesta de fondo.', { modo: 'margen', rotulos: ['sí es de fondo', 'no es de fondo'], meta: [1, 0], paras: [['Preguntan cuándo arreglan un techo y responden: «Gracias por escribirnos».'], ['Piden un cupo y responden: «No es posible: todos los grupos están llenos».']], pista: 'Pregunta si, después de leer, la persona ya sabe lo que preguntó.' },
            'El agradecimiento no contesta; la negativa explicada sí resuelve lo pedido.')],
        ['Paso a paso: las otras tres herramientas',
          xpMira('dibujo', 'Quedan tres herramientas que van ante un **juez**. Mira para qué sirve cada una.', TA([['acción popular', 'bienes de todos'], ['de cumplimiento', 'norma ignorada'], ['habeas corpus', 'libertad personal'], ['plazo del habeas', '36 horas']]), [
            ['La acción popular defiende lo de todos: ambiente, espacio público, salud de todos y plata pública.', { k: 1, on: 1 }],
            ['La de cumplimiento sirve cuando una ley o una decisión oficial existe y no se obedece.', { k: 2, on: 2 }],
            ['El habeas corpus protege a quien está privado de su libertad de manera ilegal.', { k: 3, on: 3 }],
            ['Es muy urgente: un juez debe resolverlo en treinta y seis horas como máximo.', { k: 4, on: 4 }],
            ['Otra persona puede pedirlo en nombre de quien está encerrado.', { on: 3, r: 'lo puede pedir un familiar' }],
          ], 'Popular: lo de todos. Cumplimiento: norma ignorada. Habeas corpus: libertad, en 36 horas.'),
          xpHaz('hoja', 'Toca el caso que pide una **acción de cumplimiento**.', { modo: 'toca', meta: [1], paras: [['Un señor quiere saber a qué hora atiende la alcaldía.'], ['Una ordenanza, norma del departamento, manda atender primero a los mayores y no la obedecen.'], ['Un joven sigue encerrado sin ninguna razón legal.']], pista: 'Busca el caso donde ya hay una norma y alguien no la obedece.' },
            'La ordenanza existe y la ignoran: se exige que se cumpla.')],
        ['Paso a paso: atar cada caso a su herramienta',
          xpMira('hoja', 'Ahora todo junto. En cada caso, pregunta **qué está pasando de verdad** antes de escoger.', { paras: [['Una vecina quiere que le den una constancia en la alcaldía.'], ['Una resolución manda abrir los sábados y la oficina no lo hace.'], ['A un estudiante le prohíben publicar su opinión.'], ['Un preso cumplió su pena y no lo dejan salir.']] }, [
            ['Solo necesita que le entreguen un papel: derecho de petición.', { luz: [0], nota: { 0: 'petición' } }],
            ['Ya hay una resolución, que es una decisión escrita, y la ignoran: cumplimiento.', { luz: [1], nota: { 1: 'cumplimiento' } }],
            ['Le quitan la libertad de expresarse, un derecho fundamental suyo: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Está encerrado sin razón legal: habeas corpus.', { luz: [3], nota: { 3: 'habeas corpus' } }],
            ['Cuatro pistas: pedir algo, una norma ignorada, un derecho fundamental o estar encerrado.', { luz: [] }],
          ], 'Pedir: petición. Norma ignorada: cumplimiento. Derecho fundamental: tutela. Encierro ilegal: habeas corpus.'),
          xpHaz('hoja', 'Pon al margen la herramienta de cada caso.', { modo: 'margen', rotulos: ['petición', 'tutela', 'cumplimiento'], meta: [2, 0, 1], paras: [['Un acuerdo, norma que aprueba el concejo, fija horas sin ruido y nadie lo hace cumplir.'], ['Un egresado pide a la universidad pública copia de sus notas.'], ['A una trabajadora la maltratan por venir de otra región.']], pista: 'Identifica primero el que ya tiene una norma; luego, el que solo pide algo.' },
            'Norma ignorada: cumplimiento; una copia: petición; igualdad atacada: tutela.')],
      ],
      'La tutela y su condición': [
        ['Paso a paso: la tutela de principio a fin',
          xpMira('dibujo', 'Sigamos una **tutela** desde que se presenta hasta que se revisa. Un paso a la vez.', TA([['1. se presenta ante un juez'], ['2. el juez decide: máximo 10 días'], ['3. quien no acepta, impugna'], ['4. la Corte puede revisarla']], { fl: 1 }), [
            ['La presenta la persona afectada, o alguien en su nombre, ante un juez.', { k: 1, on: 1 }],
            ['No hace falta abogado ni palabras difíciles: basta contar lo que pasa.', { on: 1, r: 'sin abogado' }],
            ['El juez tiene máximo diez días para decidir. Ese plazo es el de la tutela.', { k: 2, on: 2, r: '' }],
            ['Impugnar es pedir que un juez superior revise el fallo.', { k: 3, on: 3 }],
            ['La Corte Constitucional puede escoger algunos fallos de tutela para revisarlos.', { k: 4, on: 4 }],
            ['La orden del juez se cumple de inmediato, aunque alguien la impugne.', { on: 2, r: 'se cumple de una vez' }],
            ['No confundas plazos: la petición, la tutela y las órdenes tienen tiempos distintos.', { on: 0, r: 'cada cosa, su plazo' }],
          ], 'Ante un juez y sin abogado; se decide en diez días como máximo y la orden se cumple de una vez.'),
          xpHaz('hoja', 'Pon al margen en qué momento de la tutela ocurre cada cosa.', { modo: 'margen', rotulos: ['antes del fallo', 'es el fallo', 'después del fallo'], meta: [2, 0, 1], paras: [['La entidad pide a otro juez que estudie lo decidido.'], ['Una madre cuenta al juez lo que le pasa a su hijo.'], ['El juez ordena proteger el derecho del niño.']], pista: 'Primero se cuenta el problema, luego se ordena algo y solo entonces se puede discutir.' },
            'Contar el caso va antes, la orden es el fallo y pedir revisión viene después.')],
        ['Paso a paso: palabras que ponen límites',
          xpMira('hoja', 'Algunas palabras **ponen un límite**. Sirven para desmentir a quien dice que algo vale «siempre».', { letras: ['?', '1', '2', '3'], paras: [['«Se puede pedir copia de cualquier documento».'], ['Toda persona puede pedir copias de documentos públicos.'], ['Pero la ley mantiene en reserva algunos de ellos.'], ['La respuesta llega dentro de un plazo.']] }, [
            ['Alguien apuesta esto. «Cualquier» no deja ninguna excepción.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La oración 1 parece darle la razón: habla de pedir documentos.', { luz: [1] }],
            ['La 2 empieza con «Pero»: la ley guarda en secreto algunos de ellos.', { luz: [2] }],
            ['Si algunos documentos son secretos, no se pueden pedir todos. La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla del plazo, no de cuáles documentos: no sirve.', { luz: [3] }],
            ['«Solo», «salvo», «excepto» y «sin embargo» también ponen límites.', { luz: [] }],
          ], 'Contra un «siempre» o un «cualquiera», busca la oración que pone el límite.'),
          xpHaz('hoja', 'Alguien dice: «el parque abre a toda hora». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['El parque es de todos los vecinos.'], ['Tiene una cancha y juegos infantiles.'], ['Pero cierra sus puertas a las nueve de la noche.']], pista: 'Busca la oración que pone un límite al horario.' },
            'Si cierra a las nueve, no abre a toda hora.')],
      ],
      'Más difícil: una herramienta lleva a otra': [
        ['Paso a paso: ordenar un caso hasta el fallo',
          xpMira('dibujo', 'Ordenar un caso es preguntar **qué tuvo que pasar antes**. Mira un caso de habeas corpus.', TA([['1. detienen a alguien sin razón'], ['2. su familia pide habeas corpus'], ['3. un juez revisa en pocas horas'], ['4. el juez ordena soltarlo']], { fl: 1 }), [
            ['Primero está el problema: sin problema, nadie reclama nada.', { k: 1, on: 1 }],
            ['Luego alguien pide ayuda: aquí, la familia pide un habeas corpus.', { k: 2, on: 2 }],
            ['Después el juez estudia el pedido: no puede estudiar lo que nadie le llevó.', { k: 3, on: 3 }],
            ['Al final decide: la orden llega después de revisar.', { k: 4, on: 4 }],
            ['«Entonces», «después» y «al final» son pistas del orden.', { on: 0, r: 'palabras que dan el orden' }],
          ], 'Problema, pedido, estudio y decisión: cada paso se apoya en el anterior.'),
          xpHaz('fichas', 'Un caso de acción de cumplimiento. Pon cada hecho en su puesto.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['sale la norma', 'la piden y nada', 'se acude al juez', 'el juez ordena'], ['se acude al juez', 'sale la norma', 'el juez ordena', 'la piden y nada'], 'No se puede ir al juez sin haberle pedido antes a la autoridad que cumpla.'),
            'Primero la norma, luego el reclamo sin respuesta, después el juez y al final la orden.')],
        ['Paso a paso: las razones de un fallo',
          xpMira('dibujo', 'Un fallo es como un **techo**: se sostiene con razones. Los detalles del cuento se quedan en el patio.', { dib: pilar, v: { i: 'El juez ordena limpiar la quebrada', c: [['el ambiente', 'es de todos'], ['hay pruebas', 'del daño'], ['la empresa', 'lo causó']], q: ['cruza una finca', 'fue un martes'], k: 0, p: 0, r: '' }, alto: 224 }, [
            ['El techo es la decisión: el juez ordena a una empresa limpiar una quebrada.', { r: '¿qué la sostiene?' }],
            ['Primera columna: el ambiente sano es de todos. Por eso cabe la acción popular.', { k: 1, r: 'el derecho' }],
            ['Segunda: hay pruebas de que el agua está dañada.', { k: 2, r: 'el daño probado' }],
            ['Tercera: fue esa empresa la que causó el daño, así que le toca repararlo.', { k: 3, r: 'quién responde' }],
            ['Que la quebrada cruce una finca es parte del cuento: no sostiene nada.', { p: 1, r: '' }],
            ['Prueba: si cambias el día de la queja, ¿cambia la decisión? No. Va al patio.', { p: 2, r: 'cambiarlo no cambia nada' }],
          ], 'Sostiene lo que, si faltara, tumbaría la decisión; los detalles de la historia no.'),
          xpHaz('fichas', 'Un juez ordena soltar a un detenido. Pon las **dos** razones que sostienen el fallo.', zona('razones que sostienen la decisión', ['no había orden legal', 'la libertad es un derecho'], ['tenía puesta una gorra', 'la libertad es un derecho', 'ocurrió de noche', 'no había orden legal'], 'Quita cada dato: ¿sin cuáles el juez ya no podría ordenar lo mismo?'),
            'La falta de orden y el derecho a la libertad sostienen; la gorra y la hora son detalles.')],
        ['Paso a paso: a qué apunta cada palabra',
          xpMira('hoja', 'Hay palabras que no repiten un nombre, sino que **apuntan** a él: «este», «aquel». Veamos cómo.', { paras: [['El abogado llamó al alcalde.'], ['Este contestó enseguida.'], ['Aquel quedó con dudas.'], ['La rectora llamó a la enfermera: esta llegó pronto.']] }, [
            ['Primero se nombra al abogado y, después, al alcalde.', { luz: [0] }],
            ['«Este» señala lo nombrado más cerca: el último, el alcalde.', { luz: [0, 1], nota: { 1: 'el alcalde' } }],
            ['«Aquel» señala lo más lejano: el primero que apareció, el abogado.', { luz: [0, 2], nota: { 2: 'el abogado' } }],
            ['Comprueba poniendo el nombre: «el alcalde contestó» tiene sentido.', { luz: [1] }],
            ['En femenino pasa igual: «esta» es la última nombrada, la enfermera.', { luz: [3], nota: { 3: 'la enfermera' } }],
            ['Y «aquella» sería la primera nombrada, la rectora.', { luz: [3] }],
          ], '«Este» y «esta» apuntan a lo nombrado más cerca; «aquel» y «aquella», a lo más lejano.'),
          xpHaz('hoja', 'Texto: «Julián le escribió al personero. Aquel esperó; este respondió». Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 3], paras: [['Quien esperó fue Julián.'], ['Quien esperó fue el personero.'], ['Quien respondió fue Julián.'], ['Quien respondió fue el personero.']], pista: 'Mira cuál nombre quedó más cerca y cuál más lejos de las dos palabras.' },
            '«Aquel» es Julián, el más lejano; «este», el personero, el más cercano.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['tutela para todo', 'derechos fundamentales', 'ff'], ['pedir es obligar', 'la petición pide respuesta', 'ff'], ['popular: solo mía', 'protege a todos', 'ff'], ['habeas: papeles', 'cuida la libertad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: usar la tutela para cualquier cosa, como cobrar una deuda.', { k: 1, on: 1 }],
            ['Error dos: creer que una petición obliga a decir que sí. Obliga a responder.', { k: 2, on: 2 }],
            ['Error tres: pensar que la acción popular defiende solo a quien la pone.', { k: 3, on: 3 }],
            ['Error cuatro: usar el habeas corpus para pedir documentos. Es para la libertad.', { k: 4, on: 4 }],
            ['Antes de escoger, pregunta de quién es el derecho y si hay otro camino.', { on: 0, r: '¿de quién? ¿hay otro camino?' }],
          ], 'Cada herramienta tiene su problema: no uses una para lo que resuelve otra.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['La tutela sirve para cobrar cualquier deuda.'], ['El habeas corpus sirve para pedir copias.'], ['La acción popular protege solo a quien la presenta.'], ['Un «no» bien explicado sí contesta una petición.']], pista: 'Revisa para qué sirve cada herramienta.' },
            'La petición exige respuesta de fondo, no un sí; las demás usan mal una herramienta.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de una persona o de todos?': ['genero-o-cita'],
      'Paso a paso: atar cada caso a su herramienta': ['voz-de-la-fuente'],
      'Paso a paso: la tutela de principio a fin': ['ajusta-alcance'],
      'Paso a paso: palabras que ponen límites': ['comprueba-apuesta'],
      'Paso a paso: ordenar un caso hasta el fallo': ['pasos-del-proceso'],
      'Paso a paso: las razones de un fallo': ['pilares'],
      'Paso a paso: a qué apunta cada palabra': ['tira-referente'],
    },
    cierre: 'Mira de quién es el derecho, escoge la herramienta, respeta sus plazos y comprueba cada afirmación en el texto.',
  });
}
;
//#archivo js/explora-det-icf-cn-organelos.js
// Lecciones muy detalladas del mundo «icf-cn-organelos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Dentro de la Célula», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const { celula, vegetal, bacteria, pasos, malBien, mito, cloro, nucleo, el, aro, via } = OGX;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Dos columnas «parte → oficio» que van apareciendo: v.k cuántos renglones.
  const oficios = (filas, t1, t2) => (v, K) => K.t(86, 18, t1, 's tm') + K.t(254, 18, t2, 's tm') + filas.map(([a, b, tono], i) => {
    const y = 44 + i * 38;
    return K.f((v.k || 0) - i, K.r(12, y - 15, 148, 30, tono || 'fa', 9) + K.t(86, y + 5, a, 's') + K.ar(164, y, 176, y, 'lm') + K.r(180, y - 15, 148, 30, 'fc', 9) + K.t(254, y + 5, b, 's'));
  }).join('') + (v.t ? K.t(170, 44 + filas.length * 38, v.t, 's ta') : '');
  // Escala de tamaños: barras cada vez más cortas, con su medida en micrómetros.
  const escala = (v, K) => [['célula de hoja', '50 µm', 176, 'fo'], ['glóbulo rojo', '7 µm', 80, 'ff'], ['bacteria', '2 µm', 38, 'fg'], ['virus de gripa', '0.1 µm', 8, 'fv']].map(([n, m, w, c], i) => {
    const y = 36 + i * 36;
    return K.f((v.k || 0) - i, K.t(98, y + 5, n, 's', 'end') + K.r(106, y - 9, w, 18, c, 6) + K.t(112 + w, y + 5, m, 's tm', 'start'));
  }).join('') + (v.t ? K.t(170, 184, v.t, 's ta') : '');
  // Cuántos caben en fila: v.n trozos dentro de una barra de 240 que representa `grande` micrómetros.
  const enFila = (grande, chico) => (v, K) => {
    const W = 240, u = W * chico / grande;
    let h = K.r(50, 44, W, 40, 'fa', 20) + K.t(170, 30, `célula grande: ${grande} µm`, 's ta') + K.l(50, 96, 290, 96, 'lm') + K.l(50, 90, 50, 102, 'lm') + K.l(290, 90, 290, 102, 'lm');
    for (let i = 0; i < Math.round(v.n || 0); i++) h += K.r(50 + i * u + 1, 54, u - 2, 20, 'fg', 8) + K.t(50 + i * u + u / 2, 69, i + 1, 's');
    return h + K.t(170, 122, `cada bacteria: ${chico} µm`, 's tg') + (v.t ? K.t(170, 154, v.t, 'ta') : '');
  };
  // Una mitocondria pequeña por célula, para comparar cuántas tiene cada una.
  const cuantas = (v, K) => [['músculo', 12, 'ff', 62], ['piel', 4, 'fg', 170], ['glóbulo rojo', 0, 'fc', 278]].map(([n, k, c, x], i) => {
    let h = K.r(x - 48, 28, 96, 112, 'fn', 22) + K.t(x, 160, n, 's');
    for (let j = 0; j < k; j++) h += mito(K, x - 24 + (j % 2) * 48, 40 + Math.floor(j / 2) * 18, 0.7);
    return K.f((v.k || 0) - i, h + K.t(x, 178, k > 8 ? 'muchas' : k ? 'algunas' : 'ninguna', 's ta'));
  }).join('') + (v.t ? K.t(170, 196, v.t, 's tm') : '');
  // Barras del oxígeno gastado en cada actividad.
  const gasto = (v, K) => [['quieto', 2], ['barrer', 4], ['bailar', 8]].map(([n, q], i) => {
    const x = 70 + i * 100, h = q * 14;
    return K.f((v.k || 0) - i, K.r(x - 26, 136 - h, 52, h, ['fa', 'fg', 'ff'][i], 6) + K.t(x, 128 - h, `${q} por min`, 's') + K.t(x, 156, n, 's'));
  }).join('') + K.l(20, 138, 320, 138, 'lm') + (v.t ? K.t(170, 182, v.t, 's ta') : '');
  // Una planta con luz y burbujas dibujada en plano: tres vasos con distinta cantidad.
  const vasos = (v, K) => [['A', 22, 'cerca'], ['B', 11, 'media'], ['C', 4, 'lejos']].map(([n, q, d], i) => {
    const x = 60 + i * 110;
    let h = K.r(x - 36, 52, 72, 84, 'fa', 9) + K.pl([[x, 134], [x - 6, 110], [x + 6, 90], [x, 70]], 'lo gr');
    for (let j = 0; j < q; j++) h += K.c(x - 26 + (j * 19) % 52, 60 + (j * 13) % 66, 2.8, 'fc');
    return K.f((v.k || 0) - i, h + K.t(x, 28, `vaso ${n}`, 's tm') + K.t(x, 156, `${q} burbujas`, 's') + K.f(v.d, K.t(x, 176, `lámpara ${d}`, 's tg')));
  }).join('') + (v.t ? K.t(170, 200, v.t, 's ta') : '');
  // La hoja con las flechas de los dos gases, de día o de noche.
  const gases = (v, K) => {
    const noche = v.noche > 0.5;
    let h = noche ? K.c(170, 22, 13, 'fc') + K.t(212, 27, 'noche', 's tm') : K.c(170, 22, 12, 'fG') + K.t(212, 27, 'sol', 's tg');
    h += via('M90 98 C130 56 210 56 250 98 C210 140 130 140 90 98 Z', 'xf fo') + K.l(96, 98, 244, 98, 'lo');
    h += K.f(v.o, (noche ? K.ar(30, 78, 88, 92, 'la gr') : K.ar(88, 92, 30, 78, 'la gr')) + K.t(44, 66, 'oxígeno', 's ta') + K.t(44, 120, noche ? 'entra' : 'sale', 's'));
    h += K.f(v.c, (noche ? K.ar(252, 92, 310, 78, 'lg gr') : K.ar(310, 78, 252, 92, 'lg gr')) + K.t(296, 66, 'CO₂', 's tg') + K.t(296, 120, noche ? 'sale' : 'entra', 's'));
    return h + (v.t ? K.t(170, 158, v.t, 's ta') : '');
  };
  // Tijeras sobre un collar de piezas: v.c cortes.
  const collar = (v, K) => {
    let h = K.t(170, 24, 'cadena de 8 piezas', 's tm');
    const c = Math.round(v.c || 0), cortes = [3, 1, 5, 0, 2, 4, 6].slice(0, c);
    for (let i = 0; i < 7; i++) if (!cortes.includes(i)) h += K.l(40 + i * 37 + 12, 66, 40 + (i + 1) * 37 - 12, 66, 'gr');
    for (let i = 0; i < 8; i++) h += K.c(40 + i * 37, 66, 12, 'fg');
    for (const i of cortes) h += K.l(40 + i * 37 + 18.5, 44, 40 + i * 37 + 18.5, 88, 'lf d');
    return h + (v.t ? K.t(170, 124, v.t, 'ta') : '');
  };

  // ================================================================================================== 1 · las partes
  xpDetalla('icf-cn-organelos-1', {
    antes: [
      ['Desde cero: ¿de qué está hecho un ser vivo?',
        xpMira('dibujo', 'Empecemos muy abajo. Un ser vivo grande, como tú, está armado de piezas **cada vez más pequeñas**.', { dib: pasos([
          [170, 24, 200, 'una persona', 'fa', 1], [170, 68, 200, 'un órgano: el corazón', 'fa', 2], [170, 112, 200, 'un tejido: el músculo', 'fa', 3], [170, 156, 200, 'una célula', 'fo', 4]],
          [[170, 40, 170, 52, 'lm', 2], [170, 84, 170, 96, 'lm', 3], [170, 128, 170, 140, 'lm', 4]]), v: { k: 0, t: '', ty: 192 }, alto: 204 }, [
          ['Tu cuerpo tiene partes con trabajos distintos.', { k: 1 }],
          ['Un órgano es una de esas partes, como el corazón, que bombea la sangre.', { k: 2 }],
          ['El órgano está hecho de tejidos: grupos de células que trabajan juntas.', { k: 3 }],
          ['Y cada tejido está hecho de células, tan pequeñas que no se ven a simple vista.', { k: 4 }],
          ['Una bacteria es distinta: todo su cuerpo es una sola célula.', { t: 'hay seres de una sola célula' }],
        ], 'Los seres vivos están hechos de células: algunos de una, otros de muchísimas.'),
        xpHaz('fichas', 'Pon de menor a mayor: célula, órgano y tejido.', { slots: fila('menor', 'en medio', 'mayor'), fichas: ['célula', 'tejido', 'órgano', 'planeta'], meta: ['célula', 'tejido', 'órgano'], alto: 96, pista: 'El órgano reúne tejidos y el tejido reúne células.' }, 'Célula, tejido y órgano: cada nivel junta varios del anterior.')],
    ],
    luego: {
      'Organelos con oficio': [['Paso a paso: ponerle nombre a cada parte',
        xpMira('dibujo', 'Para nombrar una célula dibujada, **mira la forma y el lugar** de cada parte.', { dib: celula, v: { cit: 1, mem: 1, nuc: 1, mit: 1, rib: 1, l: '', t: '' }, alto: 210 }, [
          ['Primero el borde: esa línea que encierra todo es la membrana.', { l: 'mem' }],
          ['La esfera grande de adentro suele ser el núcleo.', { l: 'mem nuc' }],
          ['Las formas alargadas con pliegues por dentro son mitocondrias.', { l: 'mem nuc mit' }],
          ['Los puntitos negros representan los ribosomas, mucho más pequeños.', { l: 'mem nuc mit rib' }],
          ['Y todo el relleno donde está lo demás es el citoplasma.', { l: 'mem nuc mit rib cit' }],
        ], 'Borde: membrana. Esfera: núcleo. Pliegues: mitocondria. Relleno: citoplasma.'),
        xpHaz('hoja', 'Pon el nombre según la **forma** que se describe.', { modo: 'margen', rotulos: ['mitocondria', 'membrana', 'ribosoma'], meta: [1, 2, 0], paras: [['Línea que encierra toda la célula'], ['Puntito diminuto que arma proteínas'], ['Cápsula con pliegues por dentro']], pista: 'Una es el borde, otra un punto y otra tiene pliegues.' }, 'El borde es la membrana, el punto un ribosoma y la cápsula plegada una mitocondria.')],
        ['Paso a paso: cada tarea con su parte',
        xpMira('dibujo', 'Piensa en la célula como un **taller**: cada tarea tiene su encargado.', { dib: oficios([['membrana', 'portería', 'fa'], ['núcleo', 'archivo de planos', 'fv'], ['mitocondria', 'planta de energía', 'ff'], ['ribosoma', 'armador', 'fg']], 'parte', 'en el taller'), v: { k: 0, t: '' }, alto: 202 }, [
          ['La membrana decide qué entra y qué sale, como una portería.', { k: 1 }],
          ['El núcleo guarda casi todo el ADN, como un archivo de planos.', { k: 2 }],
          ['La mitocondria saca energía utilizable del alimento.', { k: 3 }],
          ['El ribosoma arma proteínas, uniendo aminoácidos en fila.', { k: 4 }],
          ['Ojo: la mitocondria también tiene un poquito de ADN propio. Casi todo está en el núcleo.', { t: 'casi todo el ADN: en el núcleo' }],
        ], 'Membrana controla, núcleo guarda, mitocondria da energía y ribosoma arma proteínas.'),
        xpHaz('hoja', 'Una célula necesita **dejar entrar** agua. Toca la parte que se encarga.', { modo: 'toca', meta: [2], paras: [['El núcleo'], ['El ribosoma'], ['La membrana'], ['La mitocondria']], pista: 'El agua tiene que atravesar lo que rodea la célula.' }, 'El paso de sustancias lo controla la membrana.')]],
      'Animal y vegetal': [['Paso a paso: de animal a vegetal',
        xpMira('dibujo', 'Vamos a **construir** una célula de hoja agregando piezas a lo que ya conoces.', { dib: vegetal, v: { cit: 1, mem: 1, nuc: 1, mit: 1, rib: 1, par: 0, vac: 0, clo: 0, l: '', t: '' }, alto: 212 }, [
          ['Empieza con lo común: membrana, citoplasma, núcleo y mitocondrias.', { l: 'mem nuc mit', t: 'lo que comparten' }],
          ['Agrega por fuera una pared hecha de celulosa, una fibra firme.', { par: 1, l: 'par mem', t: 'pared' }],
          ['Agrega una vacuola grande: guarda agua y empuja hacia la pared.', { vac: 1, l: 'par vac', t: 'vacuola' }],
          ['Agrega cloroplastos, porque esta célula está en una hoja y recibe luz.', { clo: 1, l: 'par vac clo', t: 'cloroplastos' }],
          ['No le pongas flagelo, que es una cola para nadar, ni otro núcleo: no los necesita.', { t: 'solo lo que le sirve' }],
        ], 'Una célula de hoja = lo común + pared + vacuola grande + cloroplastos.'),
        xpHaz('fichas', 'La vacuola está llena de agua. ¿Qué pasa si la mata se seca?', { slots: fila('vacuola', 'la mata'), fichas: ['pierde agua', 'se marchita', 'crece', 'brilla'], meta: ['pierde agua', 'se marchita'], alto: 96, pista: 'Si la bolsa de agua se vacía, deja de empujar la pared.' }, 'Sin agua la vacuola no empuja la pared y la planta se marchita.')]],
      'La bacteria: sin núcleo': [['Paso a paso: qué tan pequeño es',
        xpMira('dibujo', 'Las células se miden en **micrómetros**, µm: en 1 milímetro caben **1 000**.', { dib: escala, v: { k: 0, t: '' }, alto: 196 }, [
          ['Una célula de hoja mide unas 50 micrómetros de ancho.', { k: 1 }],
          ['Un glóbulo rojo mide unas 7.', { k: 2 }],
          ['Una bacteria típica mide unas 2.', { k: 3 }],
          ['Un virus de la gripa mide cerca de 0.1: veinte veces menos que la bacteria.', { k: 4 }],
          ['Ningún virus es una célula, y para verlos hace falta un microscopio electrónico.', { t: 'virus: no es célula' }],
        ], 'Célula vegetal > glóbulo rojo > bacteria > virus.'),
        xpMira('dibujo', '¿Cuántas cosas pequeñas caben en fila a lo ancho de una grande? Se **divide**.', { dib: enFila(30, 5), v: { n: 0, t: '' }, alto: 170 }, [
          ['Una célula grande mide 30 micrómetros y una bacteria grande, 5.', {}],
          ['Se ponen bacterias una al lado de la otra.', { n: 3 }],
          ['Con tres van 15 micrómetros: falta la mitad.', { n: 3, t: '3 × 5 = 15' }],
          ['Con seis se llena justo el ancho.', { n: 6, t: '30 ÷ 5 = 6' }],
        ], 'Cuántos caben: el ancho grande entre el ancho pequeño, en la misma unidad.'),
        xpHaz('casillas', 'Divide el ancho grande entre el pequeño.', { filas: [{ tex: '$40 \\div 8$', r: '5' }, { tex: '$45 \\div 3$', r: '15' }], fichas: ['5', '15', '32', '48', '8'], pista: 'Piensa cuántas veces cabe el segundo número en el primero.' }, '$40 \\div 8 = 5$ y $45 \\div 3 = 15$.')],
      ['Paso a paso: si una parte falla',
        xpMira('dibujo', 'Si una parte **deja de funcionar**, se detiene justo su tarea. Así se descubre quién hace qué.', { dib: oficios([['sin cloroplastos', 'no hay azúcar de luz', 'fo'], ['sin mitocondrias', 'casi sin energía', 'ff'], ['sin ribosomas', 'no hay proteínas', 'fg'], ['sin vacuola', 'se ablanda', 'fa']], 'falla', 'efecto'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Si fallan los cloroplastos, la célula ya no fabrica azúcar con la luz.', { k: 1 }],
          ['Si fallan las mitocondrias, se queda con muy poca energía utilizable.', { k: 2 }],
          ['Sin ribosomas no se arman proteínas nuevas.', { k: 3 }],
          ['Sin vacuola, la célula de una planta guarda mal el agua y pierde firmeza.', { k: 4 }],
          ['Pregunta siempre: ¿cuál es el efecto? Luego busca quién hacía esa tarea.', { t: 'del efecto a la parte' }],
        ], 'Del efecto que se observa se deduce qué parte dejó de funcionar.'),
        xpHaz('fichas', 'Una célula ya **no controla** lo que entra y otra no fabrica **proteínas**. ¿Qué falló en cada una?', { slots: fila('no controla', 'sin proteínas'), fichas: ['membrana', 'ribosomas', 'vacuola', 'pared'], meta: ['membrana', 'ribosomas'], alto: 96, pista: 'Una es la portería y la otra el armador.' }, 'Falló la membrana en la primera y los ribosomas en la segunda.')]],
      'Más difícil: células que se salen de la regla': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los **cuatro errores** más comunes sobre la célula.', { dib: malBien([['solo plantas: ADN', 'casi todas: ADN'], ['bacteria con núcleo', 'bacteria sin núcleo'], ['plantas sin mitocondrias', 'plantas con ambas'], ['un virus es célula', 'no es una célula']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: pensar que solo las plantas tienen ADN.', { f1: 1 }],
          ['Error 2: ponerle núcleo a una bacteria. Su ADN está suelto en el citoplasma.', { f2: 1 }],
          ['Error 3: creer que las plantas no tienen mitocondrias. Tienen cloroplastos y mitocondrias.', { f3: 1 }],
          ['Error 4: llamar célula a un virus: no tiene ribosomas ni se multiplica solo.', { f4: 1 }],
          ['Revisa cada afirmación contra las partes de cada clase de célula.', {}],
        ], 'Bacteria: sin núcleo. Planta: mitocondrias y cloroplastos. Virus: no es célula.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['La bacteria guarda su ADN en el núcleo'], ['Las plantas tienen mitocondrias'], ['La bacteria tiene ribosomas'], ['Los animales tienen pared']], pista: 'Recuerda qué falta en la bacteria y en la célula animal.' }, 'Las plantas tienen mitocondrias y las bacterias, ribosomas.')]],
    },
    practica: {
      'Paso a paso: ponerle nombre a cada parte': ['organelos-rotulos-cruzados'],
      'Paso a paso: cada tarea con su parte': ['organelos-ruta-proteina'],
      'Paso a paso: de animal a vegetal': ['organelos-arma-vegetal'],
      'Paso a paso: qué tan pequeño es': ['organelos-escala-micras'],
      'Paso a paso: si una parte falla': ['organelos-apagon'],
      'Más difícil: células que se salen de la regla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ============================================================================================= 2 · respiración celular
  xpDetalla('icf-cn-organelos-2', {
    antes: [
      ['Desde cero: ¿por qué comemos y respiramos?',
        xpMira('dibujo', '**Energía** es lo que permite hacer cosas. Tus células la gastan **todo el tiempo**.', { dib: pasos([
          [90, 34, 140, 'moverte', 'fa', 1], [250, 34, 140, 'pensar', 'fa', 2], [90, 82, 140, 'crecer y sanar', 'fa', 3], [250, 82, 140, 'darte calor', 'fa', 3], [170, 140, 200, 'comida + aire', 'fg', 4]],
          [[170, 124, 120, 102, 'lg gr', 5], [170, 124, 220, 102, 'lg gr', 5]]), v: { k: 0, t: '', ty: 180 }, alto: 192 }, [
          ['Cuando caminas, tus músculos gastan energía.', { k: 1 }],
          ['Cuando piensas, tu cerebro también la gasta.', { k: 2 }],
          ['Crecer, curar una herida y mantener el calor cuesta energía.', { k: 3 }],
          ['Esa energía sale de la comida, y para sacarla casi siempre se usa aire.', { k: 4 }],
          ['El proceso que une las dos cosas dentro de cada célula es lo que vas a aprender.', { k: 5 }],
        ], 'Las células gastan energía y la sacan del alimento, casi siempre con oxígeno.'),
        xpHaz('hoja', 'Toca lo que **gasta energía** en el cuerpo.', { modo: 'toca', meta: [0, 1, 3], paras: [['Latir el corazón'], ['Reparar una herida'], ['Una uña ya cortada'], ['Soñar mientras duermes']], pista: 'Piensa en lo que está vivo y trabajando.' }, 'El corazón, la reparación y el cerebro que sueña gastan energía.')],
    ],
    luego: {
      'La respiración celular': [['Paso a paso: armar la reacción',
        xpMira('dibujo', 'Una **reacción** se escribe con lo que **entra** a un lado y lo que **sale** al otro.', { dib: pasos([
          [60, 40, 96, 'glucosa', 'fg', 1], [180, 40, 96, 'oxígeno', 'fa', 2], [60, 128, 96, 'CO₂', 'fc', 3], [180, 128, 96, 'agua', 'fv', 4], [290, 128, 84, 'energía', 'fo', 5]],
          [[120, 66, 120, 100, 'la gr', 3]]), v: { k: 0, t: '', ty: 176 }, alto: 188 }, [
          ['Arriba, lo que la célula gasta. Primero, su azúcar: la glucosa.', { k: 1 }],
          ['Junto a ella, el oxígeno que llega con la sangre.', { k: 2 }],
          ['La flecha quiere decir «se convierte en». Abajo sale dióxido de carbono.', { k: 3 }],
          ['De la misma reacción sale también agua.', { k: 4 }],
          ['Y queda libre energía. Ojo: la luz no participa en la respiración.', { k: 5, t: 'la luz no participa' }],
        ], 'Entra: glucosa y oxígeno. Sale: CO₂, agua y energía.'),
        xpHaz('hoja', 'Toca los **productos** de la respiración.', { modo: 'toca', meta: [1, 3], paras: [['Glucosa'], ['Dióxido de carbono'], ['Oxígeno'], ['Agua']], pista: 'Los productos son lo que queda al final, no lo que se gasta.' }, 'Los productos son CO₂ y agua, además de la energía.')]],
      'La mitocondria y el ATP': [['Paso a paso: la moneda de energía',
        xpMira('dibujo', 'El **ATP** es una molécula pequeña que **entrega energía** cuando la célula la usa y después se vuelve a cargar.', { dib: pasos([
          [80, 44, 130, 'ATP cargado', 'fo', 1, 'tres fosfatos'], [260, 44, 130, 'un trabajo', 'fg', 2, 'moverse, armar'], [170, 134, 150, 'ATP gastado', 'fc', 3, 'quedan dos']],
          [[148, 44, 192, 44, 'lg gr', 2], [250, 70, 214, 110, 'lm', 3], [126, 110, 90, 70, 'la gr', 4]]), v: { k: 0, t: '', ty: 180 }, alto: 192 }, [
          ['Su nombre completo es adenosín trifosfato: lleva tres grupos llamados fosfatos.', { k: 1 }],
          ['Cuando suelta el último fosfato, entrega energía para un trabajo.', { k: 2 }],
          ['Queda una molécula gastada, con dos fosfatos.', { k: 3 }],
          ['La respiración vuelve a pegarle el fosfato usando la energía de la glucosa.', { k: 4, t: 'se recarga una y otra vez' }],
          ['Funciona como una pila recargable que la célula carga y gasta sin parar.', { k: 4, t: 'como una pila recargable' }],
        ], 'ATP: se gasta para trabajar y se recarga con la energía de la respiración.'),
        xpHaz('fichas', 'Pon cómo está la molécula en cada momento.', { slots: fila('antes del trabajo', 'después'), fichas: ['cargada', 'gastada', 'hecha luz'], meta: ['cargada', 'gastada'], alto: 96, pista: 'Antes de trabajar guarda energía; después ya la entregó.' }, 'Antes está cargada; después queda gastada y se vuelve a cargar.')],
      ['Paso a paso: el viaje del oxígeno',
        xpMira('dibujo', 'El oxígeno hace un **viaje** desde el aire hasta el organelo que lo usa.', { dib: pasos([
          [80, 36, 120, 'nariz y boca', 'fa', 1], [260, 36, 120, 'pulmones', 'fa', 2, 'bolsitas de aire'], [260, 112, 120, 'sangre', 'ff', 3, 'glóbulos rojos'], [80, 112, 120, 'célula', 'fo', 4, 'y su mitocondria']],
          [[142, 36, 198, 36, 'la gr', 2], [260, 62, 260, 86, 'la gr', 3], [198, 112, 142, 112, 'lf gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['El aire entra por la nariz o la boca.', { k: 1 }],
          ['En los pulmones el oxígeno pasa a la sangre a través de bolsitas muy delgadas.', { k: 2 }],
          ['Los glóbulos rojos lo llevan por todo el cuerpo.', { k: 3 }],
          ['El oxígeno atraviesa la membrana y entra a la célula.', { k: 4 }],
          ['Dentro, la mitocondria lo usa. El CO₂ hace el camino de vuelta.', { t: 'el CO₂ regresa y se exhala' }],
        ], 'Aire, pulmones, sangre, célula y mitocondria; el CO₂ vuelve al revés.'),
        xpHaz('fichas', 'Pon el viaje de **regreso** del CO₂.', { slots: fila('sale de', 'viaja por', 'se exhala por'), fichas: ['célula', 'sangre', 'pulmones', 'estómago'], meta: ['célula', 'sangre', 'pulmones'], alto: 96, pista: 'Es el camino del oxígeno recorrido al contrario.' }, 'Sale de la célula, viaja por la sangre y sale por los pulmones.')],
      ['Paso a paso: quién necesita más',
        xpMira('dibujo', 'Las células que **trabajan más** tienen **más mitocondrias**.', { dib: cuantas, v: { k: 0, t: '' }, alto: 212 }, [
          ['Una célula del músculo se contrae muchas veces: tiene muchas mitocondrias.', { k: 1 }],
          ['Una célula de la piel gasta menos y tiene menos.', { k: 2 }],
          ['El glóbulo rojo maduro no tiene ninguna: ni siquiera gasta el oxígeno que carga.', { k: 3 }],
          ['Antes de decidir, pregunta: ¿cuánto trabaja esta célula y cada cuánto descansa?', { t: 'mide el trabajo' }],
          ['Una que se mueve sin parar necesita muchas; una que casi solo guarda cosas, pocas.', { t: 'guardar gasta poco' }],
        ], 'Más trabajo, más mitocondrias; el glóbulo rojo maduro no tiene.'),
        xpHaz('fichas', 'Un ala de colibrí bate muy rápido. Pon cuántas mitocondrias tienen sus músculos y cuántas una célula de uña muerta.', { slots: fila('ala de colibrí', 'uña muerta'), fichas: ['muchísimas', 'ninguna', 'dos'], meta: ['muchísimas', 'ninguna'], alto: 96, pista: 'Compara el trabajo: lo muerto no gasta nada.' }, 'El músculo del ala, muchísimas; la uña muerta no respira.')]],
      'Más esfuerzo, más respiración': [['Paso a paso: leer el gasto de un corredor',
        xpMira('dibujo', 'Si sabes cuánto se gasta **en un minuto**, puedes saber **qué se estaba haciendo**.', { dib: gasto, v: { k: 0, t: '' }, alto: 194 }, [
          ['Una tabla dice cuánto oxígeno se gasta cada minuto: quieto, 2 porciones.', { k: 1 }],
          ['Barriendo, 4 porciones por minuto.', { k: 2 }],
          ['Bailando, 8 porciones por minuto.', { k: 3 }],
          ['Una persona gastó 40 en 10 minutos: primero se reparte entre los minutos.', { t: '40 ÷ 10 = 4 por minuto' }],
          ['Cuatro por minuto es lo de barrer.', { t: '4 por minuto: barría' }],
        ], 'Divide lo gastado entre los minutos y busca ese valor en la tabla.'),
        xpHaz('fichas', 'Con la misma tabla, alguien gastó **48** en **6** minutos. Pon lo de un minuto y la actividad.', { slots: fila('por minuto', 'actividad'), fichas: ['8', 'bailaba', '42', 'barría', 'estaba quieto'], meta: ['8', 'bailaba'], alto: 96, pista: 'Reparte las porciones entre los minutos.' }, '$48 \\div 6 = 8$: bailaba.')]],
      'Más difícil: contar moléculas': [['Plantas, hongos y sin oxígeno',
        xpMira('dibujo', 'No solo respiran los animales. Y cuando **falta oxígeno**, algunas células **fermentan**.', { dib: pasos([
          [70, 34, 112, 'plantas', 'fo', 1, 'día y noche'], [200, 34, 112, 'hongos', 'fg', 2, 'como la levadura'], [70, 110, 112, 'músculo', 'ff', 4, 'ácido láctico'], [200, 110, 112, 'levadura', 'fg', 5, 'alcohol y CO₂']], []),
          v: { k: 0, t: '', ty: 164 }, alto: 176 }, [
          ['Las plantas respiran todo el día y toda la noche: sus células también gastan energía.', { k: 1 }],
          ['Los hongos, como la levadura, también respiran.', { k: 2 }],
          ['Fermentar es sacar un poco de energía de la glucosa sin usar oxígeno.', { k: 3 }],
          ['En un esfuerzo fuerte, el músculo suma fermentación y produce ácido láctico.', { k: 4 }],
          ['La levadura sin oxígeno produce alcohol y CO₂: el gas infla la masa del pan.', { k: 5 }],
          ['Fermentar rinde mucho menos energía que respirar con oxígeno.', { t: 'con oxígeno rinde mucho más' }],
        ], 'Plantas, animales y hongos respiran; sin oxígeno suficiente, algunas células fermentan.'),
        xpHaz('hoja', 'Pon al margen qué proceso ocurre.', { modo: 'margen', rotulos: ['fermentación', 'respiración con oxígeno'], meta: [1, 0], paras: [['Una mata de cacao por la noche, con aire'], ['Granos de cacao amontonados y sin aire, con levaduras']], pista: 'Mira en cuál de los dos hay oxígeno disponible.' }, 'Con aire respira; sin aire las levaduras fermentan.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre **respirar**.', { dib: malBien([['respirar = inhalar', 'pasa en las células'], ['planta: solo de noche', 'planta: siempre'], ['sale oxígeno', 'sale CO₂'], ['crea energía', 'la transforma']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: confundir inhalar aire con la respiración celular.', { f1: 1 }],
          ['Inhalar trae el oxígeno; la reacción ocurre dentro de cada célula.', {}],
          ['Error 2: creer que las plantas respiran solo de noche.', { f2: 1 }],
          ['Error 3: decir que respirando se produce oxígeno: se gasta, y sale CO₂.', { f3: 1 }],
          ['Error 4: la energía no se crea; estaba guardada en la glucosa y se pasa al ATP.', { f4: 1 }],
        ], 'Respiración celular: en la célula, siempre, gasta oxígeno y suelta CO₂.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['La energía venía guardada en la glucosa'], ['La respiración celular ocurre en los pulmones solamente'], ['Al respirar la célula suelta oxígeno'], ['Una mata respira también al mediodía']], pista: 'Recuerda dónde pasa, cuándo pasa y qué se suelta.' }, 'La energía venía en la glucosa y la planta respira a toda hora.')]],
    },
    practica: {
      'Paso a paso: armar la reacción': ['organelos-entra-sale'],
      'Paso a paso: el viaje del oxígeno': ['organelos-gases-viaje'],
      'Paso a paso: quién necesita más': ['organelos-cuantas-mitos'],
      'Paso a paso: leer el gasto de un corredor': ['organelos-pista-oxigeno'],
      'Más difícil: contar moléculas': ['organelos-regla-seis'],
      'Plantas, hongos y sin oxígeno': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ===================================================================================================== 3 · fotosíntesis
  xpDetalla('icf-cn-organelos-3', {
    antes: [
      ['Desde cero: ¿qué come una planta?',
        xpMira('dibujo', 'Una planta crece sin comer arroz ni carne. ¿De **dónde** saca lo que la hace crecer?', { dib: pasos([
          [90, 40, 150, 'árbol joven', 'fo', 1, 'pesaba 2 kg'], [250, 40, 150, '5 años después', 'fo', 2, 'pesaba 76 kg'], [90, 120, 150, 'la tierra', 'fg', 3, 'casi igual'], [250, 120, 150, 'se le dio', 'fa', 4, 'solo agua']],
          [[168, 40, 172, 40, 'lm', 2]]), v: { k: 0, t: '', ty: 174 }, alto: 186 }, [
          ['Un científico sembró un arbolito de sauce que pesaba unos 2 kilos.', { k: 1 }],
          ['Después de cinco años pesaba más de 70 kilos.', { k: 2 }],
          ['La tierra de la matera casi no había perdido peso.', { k: 3 }],
          ['Él solo la había regado. Pensó que todo venía del agua.', { k: 4 }],
          ['Hoy sabemos que casi toda la materia viene del agua y de un gas del aire.', { t: 'del agua y del aire' }],
        ], 'La planta no come tierra: fabrica su materia con agua y con gas del aire.'),
        xpHaz('hoja', 'Toca de dónde sale **casi toda** la materia de un árbol.', { modo: 'toca', meta: [1, 2], paras: [['De la tierra que se come'], ['Del dióxido de carbono del aire'], ['Del agua que absorbe'], ['De la luz, que es materia']], pista: 'La luz aporta energía, no peso. Piensa en los dos ingredientes materiales.' }, 'La materia viene sobre todo del CO₂ y del agua.')],
    ],
    luego: {
      'La receta de la fotosíntesis': [['Paso a paso: cada entrada por su puerta',
        xpMira('dibujo', 'Cada cosa que la planta toma tiene **su puerta**.', { dib: oficios([['agua', 'por la raíz', 'fa'], ['sales minerales', 'por la raíz', 'fg'], ['CO₂', 'por la hoja', 'fc'], ['luz', 'la capta la hoja', 'fg']], 'qué', 'por dónde'), v: { k: 0, t: '' }, alto: 202 }, [
          ['El agua del suelo entra por los pelitos de la raíz.', { k: 1 }],
          ['Con ella llegan sales minerales: no van en la receta; sirven para hacer proteínas.', { k: 2 }],
          ['El CO₂ del aire entra por los estomas de las hojas.', { k: 3 }],
          ['La luz no es materia: la hoja la capta para usar su energía.', { k: 4 }],
          ['La glucosa no entra: la fabrica la planta. El oxígeno no entra por este proceso: sale.', { t: 'glucosa y oxígeno: salidas' }],
        ], 'Raíz: agua y sales. Hoja: CO₂ y luz.'),
        xpHaz('fichas', 'Si se tapan los estomas de una hoja, pon qué **deja de entrar** por ella y qué **entra por la raíz**.', { slots: fila('ya no entra', 'entra por la raíz'), fichas: ['CO₂', 'agua', 'glucosa'], meta: ['CO₂', 'agua'], alto: 96, pista: 'Los estomas son poros del aire; la raíz sigue en el suelo.' }, 'Sin estomas abiertos no entra CO₂. El agua entra por la raíz, aunque sube más despacio.')]],
      'El cloroplasto y la clorofila': [['Paso a paso: qué células son verdes',
        xpMira('dibujo', 'No todas las células de una planta hacen fotosíntesis: solo las que tienen **cloroplastos**.', { dib: oficios([['hoja', 'sí, muchísimos', 'fo'], ['tallo verde', 'sí', 'fo'], ['raíz', 'no: sin luz', 'fg'], ['semilla seca', 'no está activa', 'fg']], 'parte', '¿fotosíntesis?'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Las hojas son las campeonas: sus células tienen muchos cloroplastos.', { k: 1 }],
          ['Un tallo verde también los tiene.', { k: 2 }],
          ['La raíz crece a oscuras y no es verde: no hace fotosíntesis.', { k: 3 }],
          ['Una semilla guardada vive de sus reservas, sin hacer fotosíntesis.', { k: 4 }],
          ['La pista: si es verde y recibe luz, casi seguro tiene cloroplastos.', { t: 'verde y con luz' }],
        ], 'Fotosíntesis: en las partes verdes que reciben luz.'),
        xpHaz('hoja', 'Toca las partes de un cactus y un nabo que hacen fotosíntesis.', { modo: 'toca', meta: [0, 2], paras: [['El tallo verde del cactus'], ['La raíz blanca del nabo'], ['La hoja verde del nabo'], ['Una raíz del cactus']], pista: 'Busca lo verde que está al sol.' }, 'El tallo del cactus y la hoja del nabo.')]],
      'La luz marca el ritmo': [['Paso a paso: contar burbujas',
        xpMira('dibujo', 'Contar **burbujas** de oxígeno es una forma de medir qué tan rápido va la fotosíntesis.', { dib: vasos, v: { k: 0, d: 0, t: '' }, alto: 212 }, [
          ['En el vaso A se cuentan 22 burbujas por minuto.', { k: 1 }],
          ['En el B, 11.', { k: 2 }],
          ['En el C, apenas 4.', { k: 3 }],
          ['Los vasos son iguales; solo cambió la distancia de la lámpara.', { t: 'una sola variable' }],
          ['Más burbujas: más luz, o sea, la lámpara más cerca.', { d: 1, t: 'más burbujas: más cerca' }],
        ], 'Cuando solo cambia la luz, el vaso con más burbujas es el más iluminado.'),
        xpHaz('fichas', 'Tres vasos dieron 5, 19 y 12 burbujas. Pon la distancia de cada lámpara.', { slots: fila('el de 5', 'el de 19', 'el de 12'), fichas: ['lejos', 'cerca', 'media', 'apagada'], meta: ['lejos', 'cerca', 'media'], alto: 96, pista: 'Ordena las cuentas: la mayor va con la lámpara más cercana.' }, '19 cerca, 12 media y 5 lejos.')]],
      'De día y de noche': [['Paso a paso: las flechas de los gases',
        xpMira('dibujo', 'Dibuja la hoja y apunta los **gases**: depende de si hay **luz**.', { dib: gases, v: { noche: 0, o: 0, c: 0, t: '' }, alto: 176 }, [
          ['Con mucho sol, la fotosíntesis gasta CO₂ más rápido que la respiración lo produce.', { c: 1, t: 'de día: entra CO₂' }],
          ['Por eso, en total, entra CO₂ y sale oxígeno.', { o: 1, t: 'de día: sale oxígeno' }],
          ['Ahora es de noche: la fotosíntesis se apaga.', { noche: 1, o: 0, c: 0, t: 'de noche' }],
          ['Solo queda la respiración, que toma oxígeno.', { noche: 1, o: 1, t: 'entra oxígeno' }],
          ['Y suelta dióxido de carbono.', { noche: 1, o: 1, c: 1, t: 'sale CO₂' }],
        ], 'De día con sol: entra CO₂ y sale O₂. De noche: al revés.'),
        xpHaz('hoja', 'Una planta se mete a un armario cerrado. Toca lo que pasa **en el aire** del armario.', { modo: 'toca', meta: [1, 2], paras: [['Sube el oxígeno'], ['Sube el CO₂'], ['Baja el oxígeno'], ['Nada cambia']], pista: 'A oscuras solo respira: piensa qué gas gasta y cuál suelta.' }, 'A oscuras gasta oxígeno y suelta CO₂.')]],
      'Más difícil: un ciclo con la respiración': [['Qué hace la planta con el azúcar',
        xpMira('dibujo', 'La **glucosa** fabricada no se queda quieta: la planta la usa de **varias formas**.', { dib: pasos([
          [170, 28, 120, 'glucosa', 'fg', 1], [62, 112, 112, 'respiración', 'ff', 2, 'energía'], [170, 112, 100, 'almidón', 'fa', 3, 'reserva'], [282, 112, 108, 'celulosa', 'fo', 4, 'paredes']],
          [[140, 46, 72, 86, 'lg gr', 2], [170, 46, 170, 86, 'lg gr', 3], [200, 46, 272, 86, 'lg gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['Primero, la hoja tiene glucosa recién hecha.', { k: 1 }],
          ['Una parte la gasta en respiración para tener energía.', { k: 2 }],
          ['Otra la une en almidón y la guarda, como en la papa o la yuca.', { k: 3 }],
          ['Otra forma celulosa, con la que se construyen las paredes: la madera tiene mucha.', { k: 4 }],
          ['Para fabricar proteínas usa además las sales minerales del suelo.', { t: 'las sales ayudan a construir' }],
        ], 'La glucosa sirve para energía, reserva (almidón) y construcción (celulosa).'),
        xpHaz('fichas', 'Una yuca **guarda** alimento y un tronco **crece** firme. Pon qué molécula forma cada cosa.', { slots: fila('reserva', 'pared'), fichas: ['almidón', 'celulosa', 'oxígeno'], meta: ['almidón', 'celulosa'], alto: 96, pista: 'Una es alimento guardado; la otra, material de construcción.' }, 'La reserva es almidón y las paredes son de celulosa.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre la **fotosíntesis**.', { dib: malBien([['come tierra', 'fabrica su alimento'], ['no respira', 'respira siempre'], ['la raíz hace azúcar', 'lo hace lo verde'], ['libera CO₂ al sol', 'libera oxígeno']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: decir que la planta come tierra.', { f1: 1 }],
          ['Error 2: pensar que una planta que hace fotosíntesis ya no respira.', { f2: 1 }],
          ['Error 3: poner la fotosíntesis en una raíz enterrada.', { f3: 1 }],
          ['Error 4: cambiar los gases: la fotosíntesis gasta CO₂ y libera oxígeno.', { f4: 1 }],
          ['Escribe la receta antes de responder: así no confundes entradas y salidas.', {}],
        ], 'Escribe la receta: CO₂ + agua + luz → glucosa + oxígeno.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La glucosa se fabrica a partir de CO₂ y agua'], ['La planta saca azúcar del suelo'], ['De noche una mata sigue respirando'], ['La luz sale como producto']], pista: 'Revisa qué entra, qué sale y qué pasa de noche.' }, 'La glucosa se hace con CO₂ y agua, y de noche respira.')]],
    },
    practica: {
      'Paso a paso: cada entrada por su puerta': ['organelos-puertas'],
      'Paso a paso: qué células son verdes': ['organelos-donde-azucar'],
      'Paso a paso: contar burbujas': ['organelos-comparacion-justa'],
      'Paso a paso: las flechas de los gases': ['organelos-oxigeno-dia'],
      'Más difícil: un ciclo con la respiración': ['organelos-frasco-equilibrio'],
      'Qué hace la planta con el azúcar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ================================================================================================== 4 · alimento y enzimas
  xpDetalla('icf-cn-organelos-4', {
    antes: [
      ['Desde cero: ¿qué trae un plato?',
        xpMira('dibujo', 'Un **nutriente** es una sustancia de la comida que el cuerpo **usa**. Mira un almuerzo.', { dib: oficios([['arroz y papa', 'carbohidratos', 'fg'], ['fríjol y pollo', 'proteínas', 'ff'], ['aguacate', 'grasas', 'fa'], ['ensalada', 'vitaminas y fibra', 'fo']], 'alimento', 'aporta sobre todo'), v: { k: 0, t: '' }, alto: 202 }, [
          ['El arroz y la papa aportan sobre todo carbohidratos.', { k: 1 }],
          ['El fríjol y el pollo, mucha proteína.', { k: 2 }],
          ['El aguacate, sobre todo grasas.', { k: 3 }],
          ['La ensalada trae vitaminas, minerales y fibra, que ayuda al intestino.', { k: 4 }],
          ['Casi todo alimento mezcla varios nutrientes, y el agua también cuenta.', { t: 'y no olvides el agua' }],
        ], 'Cada alimento mezcla nutrientes, pero uno suele destacar.'),
        xpHaz('hoja', 'Pon al margen el nutriente que **más** aporta cada uno.', { modo: 'margen', rotulos: ['grasas', 'carbohidratos', 'proteínas'], meta: [1, 2, 0], paras: [['Pan'], ['Garbanzos con atún'], ['Aceite de oliva']], pista: 'Piensa cuál es harina, cuál construye y cuál es aceitoso.' }, 'Pan: carbohidratos. Garbanzos con atún: proteínas. Aceite: grasas.')],
    ],
    luego: {
      'Tres grupos de alimentos': [['Paso a paso: armar las cadenas',
        xpMira('dibujo', 'Cada nutriente grande se arma con **sus propias piezas**.', { dib: oficios([['almidón', 'glucosas', 'fg'], ['proteína', 'aminoácidos', 'ff'], ['grasa', 'glicerol y ácidos', 'fa']], 'molécula grande', 'piezas'), v: { k: 0, t: '' }, alto: 164 }, [
          ['El almidón es una cadena muy larga de glucosas.', { k: 1 }],
          ['Una proteína es una cadena de aminoácidos en un orden preciso.', { k: 2 }],
          ['Una grasa une glicerol, una molécula pequeña de base, con tres ácidos grasos.', { k: 3 }],
          ['Las piezas no se mezclan: en el almidón no hay aminoácidos.', { t: 'cada cadena, su pieza' }],
        ], 'Almidón: glucosas. Proteína: aminoácidos. Grasa: glicerol y ácidos grasos.'),
        xpHaz('fichas', 'Al cortar del todo cada molécula, pon qué piezas aparecen.', { slots: fila('del almidón', 'de la grasa'), fichas: ['glucosas', 'ácidos grasos', 'aminoácidos'], meta: ['glucosas', 'ácidos grasos'], alto: 96, pista: 'Los aminoácidos solo salen de una clase de molécula que aquí no está.' }, 'Del almidón salen glucosas; de la grasa, ácidos grasos y glicerol.')],
      ['Paso a paso: servir un plato',
        xpMira('dibujo', 'Para armar un plato, **suma** lo que aporta cada porción.', { dib: pasos([
          [62, 36, 112, '2 de yuca', 'fg', 1, 'C: 2 × 5 = 10'], [200, 36, 112, '1 de atún', 'ff', 2, 'P: 6'], [62, 110, 112, '1 de maní', 'fa', 3, 'C 1 · P 2 · G 4'], [226, 110, 130, 'total', 'fo', 4, 'C 11 · P 8 · G 4']], []),
          v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['En este juego, una porción de yuca da 5 de carbohidratos: dos dan 10.', { k: 1 }],
          ['Una de atún da 6 de proteína.', { k: 2 }],
          ['Una de maní da 1 de carbohidratos, 2 de proteína y 4 de grasa.', { k: 3 }],
          ['Se suma cada columna por separado: 11, 8 y 4.', { k: 4 }],
          ['Si te piden un total, empieza por el nutriente que solo viene de un alimento.', { t: 'empieza por el más fácil' }],
        ], 'Suma cada nutriente por separado; empieza por el que viene de un solo alimento.'),
        xpHaz('casillas', 'Con esas porciones, calcula los totales de **3 de atún** y **2 de maní**.', { filas: [{ tex: 'Proteína', r: '22' }, { tex: 'Grasa', r: '8' }], fichas: ['22', '8', '18', '12', '4'], pista: 'Atún: 6 de proteína y 0 de grasa. Maní: 2 de proteína y 4 de grasa.' }, '$3 \\cdot 6 + 2 \\cdot 2 = 22$ y $2 \\cdot 4 = 8$.')]],
      'Cortar para absorber': [['Paso a paso: el viaje de una proteína',
        xpMira('dibujo', 'Sigamos una proteína de la carne desde el plato hasta **tu músculo**.', { dib: pasos([
          [62, 36, 112, 'en la boca', 'fa', 1, 'se mastica'], [188, 36, 112, 'estómago', 'ff', 2, 'pepsina corta'], [188, 110, 112, 'intestino', 'fg', 3, 'aminoácidos'], [62, 110, 112, 'sangre', 'ff', 4, 'los lleva'], [292, 110, 80, 'célula', 'fo', 5, 'arma']],
          [[120, 36, 130, 36, 'la gr', 2], [188, 62, 188, 84, 'la gr', 3], [130, 110, 120, 110, 'lf gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['En la boca solo se tritura: la proteína sigue entera.', { k: 1 }],
          ['En el estómago, que es ácido, una sustancia llamada pepsina empieza a cortarla.', { k: 2 }],
          ['En el intestino delgado quedan aminoácidos sueltos.', { k: 3 }],
          ['Los aminoácidos atraviesan la pared y viajan por la sangre.', { k: 4 }],
          ['En la célula, los ribosomas los unen en proteínas tuyas.', { k: 5 }],
        ], 'Cortar en el estómago e intestino, absorber y volver a armar en la célula.'),
        xpMira('dibujo', 'Para cortar una cadena se necesitan **tantos cortes como trozos, menos uno**.', { dib: collar, v: { c: 0, t: '' }, alto: 140 }, [
          ['Esta cadena de ocho piezas es un solo trozo.', {}],
          ['Un corte la deja en dos trozos.', { c: 1, t: '1 corte: 2 trozos' }],
          ['Tres cortes bien puestos dan cuatro parejas.', { c: 3, t: '3 cortes: 4 trozos' }],
          ['Siete cortes dejan las ocho piezas sueltas.', { c: 7, t: '7 cortes: 8 piezas' }],
        ], 'Cortes = trozos que quieres − 1.'),
        xpHaz('casillas', 'Calcula los cortes de una cadena.', { filas: [{ tex: 'Cadena de 10 en piezas sueltas', r: '9' }, { tex: 'Cadena de 20 en trozos de 4', r: '4' }], fichas: ['9', '4', '10', '5', '16'], pista: 'Primero cuenta cuántos trozos quedan y luego resta uno.' }, '10 trozos piden 9 cortes; 5 trozos piden 4.')]],
      'Las enzimas y su forma': [['Paso a paso: cada enzima, su molécula',
        xpMira('dibujo', 'Muchas enzimas se llaman por la molécula que cortan y terminan en **-asa**.', { dib: oficios([['amilasa', 'almidón', 'fg'], ['pepsina', 'proteínas', 'ff'], ['lipasa', 'grasas', 'fa'], ['lactasa', 'lactosa', 'fo']], 'enzima', 'corta'), v: { k: 0, t: '' }, alto: 202 }, [
          ['La amilasa, en la saliva, corta almidón. Amilo quiere decir almidón.', { k: 1 }],
          ['La pepsina, del estómago, corta proteínas. Su nombre es una excepción.', { k: 2 }],
          ['La lipasa corta grasas, que son un tipo de lípidos.', { k: 3 }],
          ['La lactasa corta lactosa, el azúcar de la leche.', { k: 4 }],
          ['Cada una encaja solo con su molécula, por la forma de su hueco.', { t: 'forma contra forma' }],
        ], 'Amilasa: almidón. Pepsina: proteína. Lipasa: grasa. Lactasa: lactosa.'),
        xpHaz('fichas', 'Una enzima llamada **sacarasa** y otra **proteasa**. ¿Qué cortará cada una?', { slots: fila('sacarasa', 'proteasa'), fichas: ['sacarosa', 'proteínas', 'grasas', 'agua'], meta: ['sacarosa', 'proteínas'], alto: 96, pista: 'El comienzo del nombre se parece al de la molécula.' }, 'La sacarasa corta sacarosa y la proteasa, proteínas.')]],
      'El calor y la acidez': [['Paso a paso: frío, calor y hervor',
        xpMira('dibujo', 'El frío **frena** una enzima; el calor fuerte la **daña**. No es lo mismo.', { dib: oficios([['en la nevera', 'lenta', 'fa'], ['vuelve a 37 °C', 'normal', 'fo'], ['se hierve', 'pierde la forma', 'ff'], ['se enfría después', 'sigue dañada', 'ff']], 'historia', 'actividad'), v: { k: 0, t: '' }, alto: 202 }, [
          ['En la nevera, las moléculas se mueven poco: la enzima trabaja despacio.', { k: 1 }],
          ['Si vuelve a 37 grados, recupera su ritmo: su forma no cambió.', { k: 2 }],
          ['Al hervir, la proteína se desenrolla y pierde su hueco.', { k: 3 }],
          ['Enfriarla ya no la arregla, como la clara cocida no vuelve a ser líquida.', { k: 4 }],
          ['Por eso la fiebre muy alta es peligrosa: puede afectar tus proteínas.', { t: 'calor fuerte: peligro' }],
        ], 'Frío: se recupera. Hervor: casi nunca se recupera.'),
        xpHaz('hoja', 'Pon al margen cómo queda la enzima al volver a 37 °C.', { modo: 'margen', rotulos: ['trabaja', 'ya no trabaja'], meta: [1, 0], paras: [['Pasó diez minutos en agua hirviendo'], ['Pasó la noche en el congelador']], pista: 'Una de las dos historias daña la forma.' }, 'Hervida no trabaja; la congelada vuelve a trabajar.')],
      ['Paso a paso: la acidez también manda',
        xpMira('dibujo', 'Un medio puede ser **ácido**, **neutro** o **básico**. Se mide con un número llamado **pH**.', { dib: oficios([['pH menor que 7', 'ácido', 'ff'], ['pH igual a 7', 'neutro', 'fc'], ['pH mayor que 7', 'básico', 'fa'], ['estómago: pH 2', 'muy ácido', 'ff']], 'número', 'medio'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Un pH menor que 7 quiere decir ácido, como el jugo de limón.', { k: 1 }],
          ['El 7 es neutro, como el agua pura.', { k: 2 }],
          ['Mayor que 7 es básico, como el agua con bicarbonato.', { k: 3 }],
          ['El estómago es muy ácido, y allí trabaja la pepsina.', { k: 4 }],
          ['La amilasa de la saliva prefiere un medio casi neutro y el ácido la frena.', { t: 'cada enzima, su pH' }],
        ], 'Cada enzima trabaja mejor a cierta temperatura y cierto pH.'),
        xpHaz('fichas', 'La saliva con amilasa llega al estómago. Pon el pH de allí y qué le pasa a la enzima.', { slots: fila('pH', 'amilasa'), fichas: ['muy ácido', 'se frena', 'neutro', 'mejora'], meta: ['muy ácido', 'se frena'], alto: 96, pista: 'Recuerda en qué medio prefiere trabajar la amilasa.' }, 'En el medio muy ácido del estómago la amilasa se frena.')]],
      'Más difícil: leer un experimento': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre **enzimas**.', { dib: malBien([['se gasta al usarse', 'queda igual'], ['corta cualquier cosa', 'corta la suya'], ['hervida: se recupera', 'casi nunca vuelve'], ['grasa de aminoácidos', 'proteína de ellos']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: pensar que la enzima se gasta en la reacción.', { f1: 1 }],
          ['Error 2: creer que cualquier enzima corta cualquier molécula.', { f2: 1 }],
          ['Error 3: suponer que una enzima hervida se arregla al enfriar.', { f3: 1 }],
          ['Error 4: confundir las piezas de grasas y proteínas.', { f4: 1 }],
          ['Ante un experimento, mira qué cambió y qué se midió.', {}],
        ], 'La enzima no se gasta, es específica y el calor fuerte la daña.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['La lipasa corta almidón'], ['Una enzima puede actuar muchas veces'], ['Las enzimas se hacen más rápidas al hervir'], ['La proteína se arma con aminoácidos']], pista: 'Revisa la molécula de cada enzima y lo que le hace el calor.' }, 'La enzima actúa muchas veces y las proteínas son de aminoácidos.')]],
    },
    practica: {
      'Paso a paso: armar las cadenas': ['organelos-piezas-cadena'],
      'Paso a paso: servir un plato': ['organelos-sirve-plato'],
      'Paso a paso: el viaje de una proteína': ['organelos-viaje-digestion'],
      'Paso a paso: cada enzima, su molécula': ['organelos-enzima-encaja'],
      'Paso a paso: frío, calor y hervor': ['organelos-tubos-yodo'],
      'Más difícil: leer un experimento': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });
}
