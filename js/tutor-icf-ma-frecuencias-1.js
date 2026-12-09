// Clase con tutor de icf-ma-frecuencias-1 (variables, frecuencia absoluta, relativa y acumulada, tablas de frecuencias).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-1'] = {
    saludo: 'Hoy vas a ordenar las respuestas de una encuesta: contarlas, ver qué parte del total es cada una y sumarlas hacia adelante. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Le haces la misma pregunta a 8 personas y anotas cada respuesta. ¿Cuántos datos tienes?', [
        no('1, porque es una sola pregunta', 'La pregunta es una, pero cada persona responde. ¿Qué se anota cada vez?'),
        si('8'),
        no('Depende de cuántas respuestas distintas haya', 'Aunque dos digan lo mismo, cada respuesta se anota. ¿Cuántas anotaste?'),
      ], 'Sueltos todavía no dicen mucho. Mira.'),
      1: q('En una urna hay 12 papeletas y 6 son del mismo candidato. ¿Qué parte de la urna ocupan?', [
        no('6 %', 'Seis serían de cada cien. Aquí son de cada 12: ¿qué parte de 12 es 6?'),
        si('La mitad'),
        no('Un sexto', 'Un sexto de 12 serían 2 papeletas. ¿Cuántas son?'),
      ], 'Contar y luego repartir entre el total. Ese es el tema de hoy.'),
      2: { antes: [{ solo: 'cero', di: 'Una parte se compara con su total. Pregúntate cuántas veces cabe la parte en el total y conviértelo a «de cada cien».' }] },
      3: q('Le preguntas a varias personas su color de ojos. ¿La respuesta es un número?', [
        no('Sí, porque se pueden contar', 'Contar cuántos tienen ojos cafés es otra cosa. La respuesta de una persona, ¿qué es?'),
        si('No: es una cualidad'),
        no('Depende de la persona', 'Todas responden el mismo tipo de cosa. ¿Alguien diría «ojos 3»?'),
      ], 'Esa diferencia le da nombre a la variable.'),
      5: q('El 47 de una ruta de bus, ¿es una cantidad?', [
        no('Sí, porque es un número', 'Que sea número no basta. ¿La ruta 47 tiene más de algo que la ruta 12?'),
        si('No: solo nombra la ruta'),
        no('Sí: es una medida', 'Medir sería algo como el largo o el tiempo. ¿Qué mide el 47?'),
      ], 'Una prueba fácil: ¿tiene sentido sumarlas?'),
      6: { pistas: ['Pregúntate si sumar dos respuestas da algo con sentido.', 'Contar da números enteros; medir puede dar decimales; nombrar no da cantidad.'] },
      7: q('En 17 loncheras hay bananos, uvas y guayabas. Si cuentas cada fruta, ¿cuánto deben sumar las tres cantidades?', [
        no('3, una por fruta', 'Tres son las clases de fruta. ¿Cuántas loncheras hay en total?'),
        si('17'),
        no('Depende de la fruta que más sale', 'La que más sale no cambia el total. Cada lonchera trae una fruta.'),
      ]),
      9: q('Para contar 12 respuestas sin perderte, ¿qué es lo que más ayuda?', [
        no('Contar todas las respuestas de una vez, de memoria', 'De memoria es fácil saltarse una o contarla dos veces. ¿Qué te dejaría una huella?'),
        si('Subir un cuadro por respuesta y marcar las ya usadas'),
        no('Contar solo la respuesta que más se repite', 'Así las demás quedan sin contar. Se necesitan todas.'),
      ], 'Así nunca se pierde una respuesta.'),
      11: q('Pintas 5 de 20 cuadros iguales. ¿Qué parte pintaste?', [
        no('5 %', 'Cinco sería de cada cien. ¿Cuántos serían de cada cien si son 5 de cada 20?'),
        no('La mitad', 'La mitad de 20 son 10. ¿Pintaste 10?'),
        si('La cuarta parte'),
      ], 'Eso se escribe de tres formas. Mira.'),
      12: { pistas: ['Si 40 estudiantes son el 100 %, ¿cuánto vale uno?', 'Multiplica lo que vale uno por los 14 marcados.'] },
      13: {
        antes: [{ elige: 'De 50 casas, 22 tienen perro. Para saber qué parte del total es, ¿qué haces?', opciones: [
          no('Divido 50 entre 22', 'Así sale un número mayor que 1. ¿Una parte puede ser más que el todo?'),
          si('Divido 22 entre 50'),
          no('Resto 50 menos 22', 'Eso da las casas sin perro. La pregunta es qué parte del total son las que sí tienen.'),
        ], bien: 'Esa división tiene nombre.' }],
        despues: [{ vamos: 13, otra: 'Piensa en una pizza: si te comes 3 porciones de 8, tu parte es 3 sobre 8. Una pizza más grande cambia el número de porciones, pero la parte se compara igual.' }],
      },
      15: q('A 25 personas les preguntaron su bebida: 11 agua, 5 avena y el resto leche. ¿Cuántas toman leche?', [
        no('25', 'Ese es el total de personas. A la leche le toca solo lo que queda.'),
        si('9'),
        no('16', 'Esa es la suma de agua y avena. ¿Cuánto falta para llegar a 25?'),
      ], 'En una tabla, lo que falta sale restando del total.'),
      16: { antes: [{ solo: 'cero', di: 'Para la relativa divide entre 50. Para la cantidad que falta, resta del total. Al final las dos relativas suman 100 %.' }] },
      17: q('En la barra del 100 %, salsa es 16 % y cumbia 44 %. ¿Dónde va el corte entre cumbia y lo que sigue?', [
        no('En 44', 'La cumbia no empieza en cero: empieza donde termina la salsa. ¿Dónde termina, entonces?'),
        si('En 60'),
        no('En 28', 'Restar no sirve: los pedazos van uno a continuación del otro. ¿Se juntan o se quitan?'),
      ], 'Cada corte suma lo que va antes.'),
      18: { pistas: ['Té: 3 de 20 en porcentaje. Ahí va el primer corte.', 'El segundo corte es el primero más el porcentaje del café.'] },
      19: {
        antes: [{ elige: 'Sabes que 6 personas son el 30 % de una encuesta. ¿Cuántas personas son en total?', opciones: [
          no('36', 'Sumar 30 y 6 mezcla porcentaje con personas. ¿Cuántas personas son el 10 %?'),
          no('18', 'Con 18, la tercera parte serían 6, y la tercera parte es más del 30 %. Prueba con pedazos de 10 %.'),
          si('20'),
        ], bien: 'Mira cómo se parte la barra en pedazos.' }],
        despues: [{ vamos: 19, otra: 'Es como saber que 3 cuadras de 10 te toman 6 minutos: cada cuadra son 2 minutos y las 10 cuadras, el doble de 10.' }],
      },
      21: q('Goles en 10 partidos: con 0 goles hubo 2 partidos y con 1 gol, 4. ¿Cuántos partidos tuvieron 1 gol o menos?', [
        no('4', 'Esos son solo los de 1 gol. «O menos» también incluye los de 0.'),
        si('6'),
        no('10', 'Ese es el total. Hubo partidos con 2 y 3 goles que no entran.'),
      ], 'Eso es sumar hacia adelante.'),
      22: { antes: [{ solo: 'cero', di: 'El primer escalón es solo la primera fila. Cada escalón siguiente es el anterior más su fila.' }] },
      23: q('En una escalera de acumulados, ¿puede un escalón quedar más bajo que el anterior?', [
        no('Sí, si su fila es pequeña', 'Una fila pequeña sube poco, pero nunca resta. ¿Qué se hace en cada escalón: sumar o quitar?'),
        si('No: siempre sube o se queda igual'),
        no('Sí, en el último', 'El último es el total de datos. ¿Hay algo más grande que todos los datos?'),
      ]),
      25: {
        antes: [{ elige: 'Acumulados hasta 0: 7; hasta 1: 15; total: 25. ¿Cuántos tienen «exactamente 1»?', opciones: [
          no('15', 'Ese acumulado incluye también los de 0. ¿Cómo los quitas?'),
          no('18', 'Ese es «al menos 1»: todos menos los de 0. Aquí se pide solo una columna.'),
          si('8'),
        ], bien: 'Cada frase pide un pedazo distinto. Mira las cuatro.' }],
        despues: [{ vamos: 25, otra: 'Piensa en una fila de un banco por turnos: «hasta el turno 15» son los primeros 15; «exactamente el turno de 8 a 15» se saca quitando los primeros 7.' }],
      },
      26: { pistas: ['Para cada frase, marca primero qué columnas entran.', '«Exactamente» es una sola columna: resta dos acumulados seguidos.'] },
      27: q('En un torneo de 60 jugadores, el equipo rojo es 0.3 del total. ¿Cuántos jugadores tiene?', [
        no('30', 'Eso trata el 0.3 como si fuera 30 jugadores. ¿Qué es tres décimas de 60?'),
        si('18'),
        no('0.3', 'Ese es la frecuencia relativa. Se piden jugadores: multiplica por el total.'),
      ], 'Con dos datos se halla el tercero.'),
      28: { pistas: ['El 45 % de 40: saca primero el 10 %.', 'Las verdes son lo que falta: 40 menos rojas menos azules.'] },
      29: q('De 30 estudiantes, 9 van en bus, 15 a pie y el resto en bici. ¿Qué calculas primero para el porcentaje en bici?', [
        no('Divido 9 entre 30', 'Eso da la parte del bus. Antes necesitas cuántos van en bici.'),
        si('Cuántos van en bici, restando del total'),
        no('Paso 15 a porcentaje', 'Eso es a pie. Pregúntate qué dato de la bici no tienes todavía.'),
      ], 'Cada renglón usa lo que halló el anterior.'),
      31: q('En una encuesta de colores favoritos, ¿tiene sentido la frecuencia acumulada?', [
        no('Sí, siempre se puede acumular', 'Acumular es sumar «hasta» un valor. ¿Qué color va antes que otro?'),
        si('No: los colores no tienen orden'),
        no('Sí, si hay muchos colores', 'La cantidad de colores no les da un orden. ¿Azul va «antes» que rojo?'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      32: { pistas: ['Los días sin lluvia son los que faltan para llegar al total.', 'La parte con lluvia va arriba; el total de días, abajo.'] },
      33: {
        antes: [{ elige: 'De 50 personas, 16 prefieren el cine. ¿Cuál es la frecuencia relativa de «cine»?', opciones: [
          no('16', 'Esa es la cantidad, la frecuencia absoluta. La relativa compara con el total.'),
          si('0.32'),
          no('32', 'Una parte del total nunca pasa de 1 como decimal. ¿Qué forma tiene 32 %?'),
        ], bien: 'Mira cómo cae cada opción falsa.' }],
        despues: [{ vamos: 33, otra: 'Pregúntate siempre qué te piden: ¿cuántos? (cuenta), ¿qué parte? (divide entre el total) o ¿hasta dónde? (acumula).' }],
      },
      34: { pistas: ['«16 o menos» junta dos edades: súmalas.', 'Compara esa suma con todo el equipo.'] },
    },
    final: { elige: 'Para cerrar: en 40 hogares, 10 no tienen televisor, 20 tienen uno y 10 tienen dos. ¿Qué porcentaje tiene uno o menos?', opciones: [
      no('50 %', 'Ese es solo el de un televisor. «O menos» también incluye a los que no tienen.'),
      si('75 %'),
      no('30 %', 'Contaste hogares, no porcentaje. ¿Qué parte de 40 son esos hogares?'),
    ], bien: 'Contar, repartir entre el total y acumular: ya lees cualquier tabla de frecuencias.' },
    nota: 'Las encuestas de la lección son pequeñas y redondas para que las cuentas salgan exactas.',
  };
})();
