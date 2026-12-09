// Clase con tutor de icf-ma-curvas-2 (exponenciales y logaritmos: potencias, multiplicar por lo mismo, decaimiento, el
// logaritmo como exponente y distinguir lineal de exponencial). Las preguntas usan bacterias, medicamentos y videos virales.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-2'] = {
    saludo: 'Hoy vas a entender lo que crece multiplicando: bacterias, videos virales, deudas. Al principio parece poco y luego se dispara. Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una bacteria se parte en dos cada hora. ¿Cuántas hay a la hora 3?', [
        no('6', 'Eso sería sumar 2 cada hora. Pero cada bacteria se parte: ¿se suma o se multiplica?'),
        si('8'),
        no('3', 'A la hora 1 ya hay 2. ¿Cuántas habrá cuando cada una se vuelva a partir?'),
      ], 'Eso es una potencia. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Multiplica 3 por 3, y otra vez por 3, contando cuántas veces lo haces hasta llegar a 243.' }] },
      3: {
        antes: [{ elige: 'Empiezas con 4 y cada paso duplica. Al principio va 4, 8, 16… ¿Cómo sigue la gráfica?', opciones: [
          no('Como una recta que sube parejo', 'Una recta suma lo mismo cada paso. Aquí, ¿cuánto suma en cada paso?'),
          si('Cada vez sube más rápido'),
          no('Sube y luego se aplana', 'Duplicar algo grande da un salto aún más grande. ¿Por qué se frenaría?'),
        ], bien: 'Mira cómo se dispara.' }],
        despues: [{ vamos: 3, otra: 'Un rumor: tú se lo cuentas a dos, cada uno a otros dos, y así. Al principio lo saben pocos; en pocas rondas lo sabe todo el colegio.' }],
      },
      4: { pistas: ['Cualquier número elevado a 0 da 1.', 'Para x = 2, multiplica 5 por 3 dos veces.'] },
      5: q('Hay 128 gramos y cada hora queda la mitad. ¿Llega a cero algún día?', [
        no('Sí, a las 128 horas', 'Eso sería quitar un gramo por hora. Aquí, ¿se quita lo mismo o la mitad de lo que hay?'),
        si('No: se acerca a cero sin llegar'),
        no('Sí, a las 2 horas', 'A las 2 horas queda la mitad de la mitad. ¿Eso es cero?'),
      ], 'Mira cómo baja.'),
      6: {
        antes: [{ solo: 'cero', di: 'Cada hora queda el 75 % de lo que había: siempre se pierde una cuarta parte de lo que hay ahora, no de los 60 mg.' }],
        pistas: ['Fíjate cuánto baja en la primera hora y cuánto en la última.', 'Cada hora se pierde un cuarto de lo que queda: ¿llega a cero?'],
      },
      7: {
        antes: [{ elige: '¿A qué exponente hay que elevar 2 para que dé 8?', opciones: [
          no('4', 'Ocho entre dos es cuatro, pero aquí no se divide. Multiplica 2 por sí mismo y cuenta las veces.'),
          si('3'),
          no('6', 'Dos por tres es seis, pero el exponente no multiplica a la base: cuenta cuántas veces se repite.'),
        ], bien: 'Esa pregunta es el logaritmo. Mira.' }],
        despues: [{ vamos: 7, otra: 'El logaritmo es como preguntar «¿cuántas veces doblé esta hoja?» mirando cuántas capas tiene. Cuenta los dobleces, no las capas.' }],
      },
      8: { pistas: ['Cada salto multiplica por 10: 10, 100, 1 000…', 'Cuenta los ceros de 100 000.'] },
      9: q('Dos tablas empiezan en 3 y siguen en 6. ¿Cómo sabes cuál es exponencial?', [
        no('Miro cuál tiene números más grandes', 'Al principio son iguales. Necesitas una prueba que funcione desde el comienzo.'),
        si('Divido cada dato entre el anterior'),
        no('Resto los datos seguidos', 'Restar sirve para reconocer la lineal. Para la que multiplica, ¿qué operación usarías?'),
      ], 'Mira las dos pruebas.'),
      10: { pistas: ['Divide cada número entre el anterior.', 'La exponencial da siempre el mismo cociente.'] },
      11: q('Un lago tiene 400 peces y pierde el 25 % cada año. ¿Qué número va en la base?', [
        no('0.25', 'El 0.25 es lo que se pierde. La base multiplica lo que hay: ¿qué parte queda?'),
        si('0.75'),
        no('1.25', 'Más de 1 haría crecer la población. ¿Los peces aumentan o disminuyen?'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Pierde el 15 %: ¿qué porcentaje queda?', 'Ese porcentaje, como decimal, va en la base.'] },
      13: { pistas: ['Multiplica por 3 cada día: 300, …', 'Detente en el primer día que pase de 2 500.'] },
      14: q('Un cultivo se duplica cada día y otro suma lo mismo cada día. Empiezan parecido. ¿Qué pasa con el tiempo?', [
        no('El que suma siempre va adelante', 'Al principio puede ir adelante, pero duplicar algo grande da saltos enormes. ¿Qué pasa después?'),
        si('El que se duplica termina pasándolo'),
        no('Van iguales para siempre', 'Uno sube en escalones iguales y el otro en escalones que crecen. ¿Pueden ir siempre juntos?'),
      ], 'Así se reconoce en los datos.'),
    },
    final: { elige: 'Para cerrar: un celular de 2 millones pierde el 30 % de su valor cada año. ¿Qué expresión da su valor tras t años?', opciones: [
      no('$2 \\cdot 0.3^t$', 'El 0.3 es lo que pierde. Multiplica por lo que conserva cada año.'),
      si('$2 \\cdot 0.7^t$'),
      no('$2 - 0.3t$', 'Restar lo mismo cada año sería una recta. Aquí pierde un porcentaje de lo que vale ahora.'),
    ], bien: 'Multiplicar por lo mismo, poner en la base lo que queda: ya reconoces una exponencial.' },
    nota: 'Las bacterias no se duplican para siempre: se les acaba el espacio o la comida. El modelo exponencial sirve solo por un tiempo.',
  };
})();
