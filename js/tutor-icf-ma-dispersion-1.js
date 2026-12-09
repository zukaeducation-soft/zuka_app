// Clase con tutor de icf-ma-dispersion-1 (dispersión: desviación, rango, varianza y desviación estándar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-dispersion-1'] = {
    saludo: 'Hoy vas a medir qué tan regados están unos datos. Dos grupos pueden tener el mismo promedio y ser muy distintos. Yo pregunto y tú pruebas con las flechas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Cuatro amigos ahorraron 2, 4, 6 y 8 mil. Si juntan todo y lo reparten igual, ¿cuánto le toca a cada uno?', [
        no('6 mil', 'Ese es uno de los datos, no el reparto. Suma todo y parte entre cuatro.'),
        si('5 mil'),
        no('20 mil', 'Eso es lo que juntan entre todos. Falta repartirlo entre los cuatro.'),
      ], 'Ahora mira qué tan lejos queda cada uno.'),
      2: { antes: [{ solo: 'cero', di: 'El rango es el dato mayor menos el menor. Para que sea 8, las flechas de los extremos tienen que quedar a 8 de distancia, sin mover el promedio.' }] },
      3: q('Los grupos 4, 5, 6 y 1, 5, 9 tienen el mismo promedio. ¿Son iguales?', [
        no('Sí: si el promedio es igual, son iguales', 'Dos cursos con promedio 3.5 pueden tener uno todos en 3.5 y otro mitad en 1 y mitad en 6. ¿Se parecen?'),
        si('No: el segundo está más regado'),
        no('No: el segundo tiene mayor promedio', 'Saca los dos promedios: 15 entre 3 en cada caso. Lo distinto no es el centro.'),
      ], 'Mira cómo se separan.'),
      4: { pistas: ['La línea va en el promedio: suma los cuatro datos y parte entre cuatro.', 'Las distancias de la izquierda y las de la derecha deben compensarse.'] },
      5: {
        antes: [{ elige: 'Datos 4, 6 y 8, con promedio 6. Si sumas sus desviaciones, −2, 0 y 2, ¿qué sale?', opciones: [
          no('4', 'Sumaste solo las distancias, sin signo. Con signo, las de abajo restan.'),
          si('Cero'),
          no('6, el promedio', 'El promedio es el centro, no la suma de las desviaciones. Suma −2, 0 y 2.'),
        ], bien: 'Por eso hace falta otro truco. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como sumar deudas y ahorros: se cancelan. Si elevas al cuadrado, una deuda también cuenta como distancia, y ya no se borran.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Con dos flechas a la misma distancia del 6, las dos desviaciones al cuadrado valen lo mismo. Busca una distancia cuyo cuadrado sea 9.' }],
        pistas: ['Si las dos están a d del 6, la varianza es d al cuadrado.', '¿Qué número al cuadrado da 9?'] },
      7: q('Todos los tiempos de una carrera suben 4 segundos. ¿Qué le pasa a la desviación estándar?', [
        no('Sube 4', 'Si todos se corren juntos, como una fila que avanza un paso, ¿se separan entre sí?'),
        si('No cambia'),
        no('Se multiplica por 4', 'Sumar no es multiplicar. Al sumar, todos avanzan lo mismo y las distancias entre ellos se quedan.'),
      ], 'Mira qué la cambia y qué no.'),
      8: { pistas: ['Las dos máquinas tienen el mismo promedio: eso no decide.', '¿Cuál deja las botellas más parecidas entre sí?'] },
      9: {
        antes: [{ elige: 'Dos grupos van de 2 a 8, con promedio 5. En A, tres datos están en 5; en B, cuatro están a 3 de distancia. ¿Cuál está más disperso?', opciones: [
          no('Ninguno: tienen el mismo rango', 'El rango solo mira el más bajo y el más alto. ¿Qué pasa con los datos de adentro?'),
          no('El grupo A', 'En A casi todos están justo en el promedio. ¿Eso es estar regado?'),
          si('El grupo B'),
        ], bien: 'Mira por qué el rango engaña.' }],
        despues: [{ vamos: 9, otra: 'Es como medir un barrio solo por su casa más alta y la más baja: no sabes si las demás son todas iguales o muy distintas.' }],
      },
      10: { pistas: ['Los tres tienen promedio 7: compara qué tan lejos quedan los datos.', 'Dos datos muy lejos pesan mucho al elevar al cuadrado.'] },
      11: q('Juan y Pedro tienen el mismo promedio en 100 m. Juan tiene menor desviación. ¿Qué dice eso?', [
        no('Que Juan es más rápido', 'Con el mismo promedio, ninguno corre más rápido en general. ¿Qué mide la desviación?'),
        si('Que los tiempos de Juan son más parejos'),
        no('Que Juan corrió más carreras', 'La desviación no cuenta carreras: mide qué tan distintos son los tiempos entre sí.'),
      ], 'Ahora revisa cada opción.'),
      12: { pistas: ['Las dos venden lo mismo en promedio.', 'La desviación dice cuánto cambian las ventas de un día a otro.'] },
      13: { pistas: ['La desviación es la raíz de la varianza.', 'Sumar 4 a todos los corre juntos: ¿se separan?'] },
      14: q('Seis tiros caen cerca de 5 y uno muy lejos, en 20. ¿Cuál medida se mueve menos?', [
        no('El promedio', 'El promedio usa el valor de todos: un 20 lo jala hacia arriba. ¿Cuál solo mira la posición?'),
        si('La mediana'),
        no('Las dos se mueven igual', 'Una usa el tamaño de los datos y otra solo su orden. ¿Cuál le importa qué tan lejos está el raro?'),
      ], 'Mira por qué.'),
    },
    final: { elige: 'Para cerrar: dos termómetros marcan en promedio 20 °C; uno tiene desviación 0.5 y el otro 3. ¿Cuál es más confiable para un laboratorio?', opciones: [
      no('El de desviación 3: mide más temperaturas', 'Variar más no es medir más. Si la temperatura no cambia, ¿quieres que el aparato salte mucho?'),
      si('El de desviación 0.5'),
      no('Da igual: tienen el mismo promedio', 'El promedio coincide, pero uno da lecturas más parecidas entre sí. Eso es lo que importa aquí.'),
    ], bien: 'La dispersión mide qué tan lejos del promedio quedan los datos: menor desviación es más parejo.' },
  };
})();
