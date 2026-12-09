// Clase con tutor de icf-ma-frecuencias-3 (escoger la gráfica, ejes honestos, barras apiladas, circular, partes o personas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-frecuencias-3'] = {
    saludo: 'Hoy vas a escoger la gráfica que responde cada pregunta y a pillar las que exageran. También vas a separar «qué parte» de «cuántas personas». Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En una cafetería, de 24 pedidos, 12 fueron arepa. En una gráfica circular, ¿cuánto del círculo le toca a la arepa?', [
        no('12 % del círculo', 'Doce son pedidos, no porcentaje. ¿Qué parte de 24 son 12?'),
        si('La mitad'),
        no('Una cuarta parte', 'Una cuarta parte de 24 serían 6 pedidos. ¿Cuántos fueron?'),
      ], 'Cada figura deja ver una cosa distinta.'),
      1: q('Un titular dice que Norte triplica a Sur: 210 contra 150. ¿Es cierto?', [
        no('Sí, la gráfica lo muestra', 'Una gráfica puede mentir si el eje no empieza en cero. Mira los números: ¿210 es tres veces 150?'),
        si('No: 210 es poco más que 150'),
        no('Sí, porque Norte es mayor', 'Ser mayor no es ser el triple. Tres veces 150 serían 450.'),
      ], 'Mira dónde empieza el eje.'),
      3: q('Quieres mostrar cómo creció una planta semana a semana. ¿Qué gráfica usas?', [
        no('Circular', 'La circular reparte un total en partes. ¿La altura de la planta es una parte de algo?'),
        si('De líneas'),
        no('Histograma', 'El histograma cuenta medidas por tramos. Aquí se sigue una sola planta en el tiempo.'),
      ], 'Cada pregunta tiene su gráfica.'),
      4: { antes: [{ solo: 'cero', di: 'Si la pregunta habla de cambio en el tiempo, piensa en líneas. Si compara cantidades de varias cosas, piensa en barras.' }] },
      5: q('Una familia muestra en qué gasta su sueldo: arriendo, comida, transporte y ahorro. ¿Qué figura se lee mejor?', [
        no('Líneas', 'Las líneas siguen algo en el tiempo. Aquí no hay fechas, hay pedazos de un todo.'),
        no('Histograma', 'El histograma agrupa medidas en tramos. Arriendo y comida no son tramos de un número.'),
        si('Circular'),
      ], 'Cuatro preguntas ayudan a escoger.'),
      7: {
        antes: [{ elige: 'Vereda Alta: 12 de 40 familias tienen huerta. Vereda Baja: 9 de 15. ¿Dónde es mayor la parte con huerta?', opciones: [
          no('En la Alta, porque 12 es más que 9', 'La Alta también tiene muchas más familias. ¿Qué parte de cada vereda tiene huerta?'),
          si('En la Baja'),
          no('Son iguales', 'Calcula: 12 de 40 y 9 de 15. ¿Dan lo mismo?'),
        ], bien: 'Cada vereda se mide con su propio total.' }],
        despues: [{ vamos: 7, otra: 'Piensa en dos salones: en uno de 40 hay 12 con gafas, en uno de 15 hay 9. En el salón pequeño, si miras alrededor, ves gafas por todas partes.' }],
      },
      9: q('En el curso rojo, 28 de 80 traen botella; en el azul, 18 de 25. ¿Qué haces antes de comparar?', [
        no('Resto 28 menos 18', 'Esa resta compara cantidades, pero los cursos son de distinto tamaño. ¿Con qué regla común se miden?'),
        si('Paso cada uno a porcentaje de su propio total'),
        no('Divido 28 entre 18', 'Así comparas un curso con el otro, pero no sabes qué parte de cada curso trae botella.'),
      ], 'Así las dos barras miden lo mismo.'),
      10: { pistas: ['17 de 50: multiplica arriba y abajo por 2.', '21 de 25: multiplica arriba y abajo por 4.'] },
      11: q('Un grupo llega a 35 % y otro a 72 %. ¿Cómo se dice la diferencia?', [
        no('El segundo tiene 37 % más', '«Por ciento más» sería comparar contra el 35, que es otra cuenta. ¿Qué nombre tiene una resta de porcentajes?'),
        si('37 puntos porcentuales'),
        no('El segundo tiene el doble', 'El doble de 35 sería 70. Se acerca, pero la pregunta es cómo se nombra la resta.'),
      ], 'Por eso se dice «puntos».'),
      12: { pistas: ['Primero saca cada porcentaje con su propio total.', 'Después resta los dos porcentajes.'] },
      13: q('En un eje, las rayas están igual de separadas y dicen 0, 50, 100, 200. ¿Qué está mal?', [
        no('Nada, los números suben', 'Subir no basta. Mira cuánto avanza cada salto: ¿siempre lo mismo?'),
        si('El último salto vale el doble que los otros'),
        no('Que no empieza en 1', 'Empezar en cero está bien para barras. El problema está más arriba.'),
      ], 'Con saltos distintos, las alturas engañan.'),
      14: { antes: [{ solo: 'cero', di: 'Entre 0 y 40 hay dos saltos iguales. Si los dos suman 40, cada uno vale la mitad.' }] },
      15: {
        antes: [{ elige: 'Un eje dice 0, hueco, 80, hueco, 160. ¿Cuánto vale cada salto?', opciones: [
          no('80', 'Entre el 0 y el 80 hay una raya sin número: son dos saltos, no uno.'),
          si('40'),
          no('20', 'Con saltos de 20, del 0 al 80 harían falta cuatro saltos. ¿Cuántos hay?'),
        ], bien: 'Mira cómo se llenan los huecos.' }],
        despues: [{ vamos: 15, otra: 'Como las escaleras de un edificio: si del piso 0 al 80 hay dos tramos iguales, cada tramo sube la mitad.' }],
      },
      16: { pistas: ['Cuenta cuántos saltos hay del 0 a la tercera raya.', 'Reparte 36 entre esos saltos; la raya siguiente suma un salto más.'] },
      17: q('Una tienda tiene 40 ventas y otra 80. Si cada una se dibuja como barra del 100 %, ¿cómo quedan las barras?', [
        no('La segunda el doble de larga', 'Si fuera así, no serían barras del 100 %. ¿Cuánto vale cada barra completa?'),
        si('Del mismo largo'),
        no('La primera más larga', 'Menos ventas no hace más larga la barra. Cada una representa su total entero.'),
      ], 'Así se comparan partes de grupos distintos.'),
      19: q('De 20 estudiantes, 4 leen, 10 juegan y 6 dibujan. ¿Dónde va el segundo corte de la barra?', [
        no('En 50', 'El 50 % es lo que ocupan los que juegan. Pero ese pedazo empieza donde terminan los que leen.'),
        si('En 70'),
        no('En 10', 'Diez son estudiantes, no porcentaje. Y además el corte suma lo que va antes.'),
      ], 'Los pedazos van uno tras otro.'),
      20: { pistas: ['Cada persona es el 10 % de la barra.', 'El segundo corte suma playa y campo.'] },
      21: {
        antes: [{ elige: 'Un gasto es la mitad del total. ¿Qué ángulo le toca en la gráfica circular?', opciones: [
          no('50 grados', 'El 50 es un porcentaje. La vuelta entera mide 360 grados: ¿cuánto es la mitad de la vuelta?'),
          si('180 grados'),
          no('90 grados', 'Noventa grados es un cuarto de vuelta, como una esquina. ¿Es eso la mitad?'),
        ], bien: 'Cada parte toma de la vuelta lo mismo que del total.' }],
        despues: [{ vamos: 21, otra: 'Piensa en el reloj: un cuarto de hora es un cuarto de vuelta de la aguja. La circular hace lo mismo con cualquier parte.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Reparte los 360 grados entre las 40 personas: así sabes cuánto vale una. Luego multiplícalo por las que van en bus.' }], pistas: ['360 entre 40: ¿cuántos grados vale una persona?', 'Multiplica eso por 14.'] },
      23: q('Una tabla dice 5, 15 y 30. En la circular, ¿qué parte le toca al 5?', [
        no('5 %', 'Cinco es la cantidad, no el porcentaje. ¿Cuál es el total de la tabla?'),
        si('10 %'),
        no('Un tercio, porque son tres datos', 'Los tres datos no son iguales. El 5 es mucho menor que el 30.'),
      ], 'Barras, apilada y circular cuentan lo mismo.'),
      24: { pistas: ['Suma las tres cantidades para hallar el total.', 'Divide cada cantidad entre ese total.'] },
      25: {
        antes: [{ elige: 'En el colegio A el 50 % de 30 usa bus; en el B, el 20 % de 200. ¿Dónde hay más personas en bus?', opciones: [
          no('En A, porque su porcentaje es mayor', 'Un porcentaje mayor habla de la parte. Para contar personas, ¿no importa el tamaño del colegio?'),
          si('En B'),
          no('No se puede saber', 'Sí se puede: tienes el porcentaje y el total de cada uno.'),
        ], bien: 'Partes y personas no siempre van juntas.' }],
        despues: [{ vamos: 25, otra: 'Una taza llena de café es el 100 % de una taza, pero una olla a la cuarta parte tiene más café. La parte no dice la cantidad sin saber el tamaño.' }],
      },
      26: { pistas: ['A: el 40 % de 50.', 'B: el 10 % de 300. Compara las dos cantidades de personas.'] },
      27: q('Taller A: 25 % de 40 llega en bici. Taller B: 15 % de 120. ¿Qué frase es falsa?', [
        no('La parte en bici es mayor en A', 'Compara solo los porcentajes: 25 y 15. ¿Cuál es mayor?'),
        si('Hay más ciclistas en A'),
        no('B tiene más estudiantes', 'Mira los totales: 40 y 120. Esa frase se puede comprobar directo.'),
      ], 'Revisemos cada frase.'),
      29: q('Jornada C: 14 de 40 puestos venden flores. Jornada D: 15 de 25. ¿Por cuántos puntos gana D?', [
        no('Por 1 punto', 'Restaste cantidades: 15 menos 14. Pásalas primero a porcentaje.'),
        si('Por 25 puntos'),
        no('Por 60 puntos', 'Ese es el porcentaje de D. Falta restarle el de C.'),
      ], 'Dos divisiones, una comparación y una resta.'),
      31: q('Una gráfica de barras empieza su eje en 100. ¿Qué efecto tiene?', [
        no('Ninguno, solo ahorra espacio', 'Ahorra espacio, pero corta un pedazo de cada barra. ¿Cómo se ven las diferencias así?'),
        si('Exagera las diferencias'),
        no('Achica las diferencias', 'Al cortar la base, lo que sobresale se compara con menos. ¿Se ven más chicas o más grandes?'),
      ], 'Ese es uno de los cuatro errores.'),
      33: {
        antes: [{ elige: 'Jornada A: 45 de 90 van a un taller. Jornada B: 36 de 48. ¿Qué es cierto?', opciones: [
          no('A tiene mayor parte, porque 45 es más', 'Compara partes, no cantidades: A tiene casi el doble de estudiantes.'),
          si('B tiene mayor parte'),
          no('No se pueden comparar', 'Con porcentajes sí se puede. Divide cada uno entre su total.'),
        ], bien: 'Mira cómo caen las opciones falsas.' }],
        despues: [{ vamos: 33, otra: 'Primero las dos divisiones, después la comparación. Si no dividiste, cualquier opción con «más» te puede atrapar.' }],
      },
    },
    final: { elige: 'Para cerrar: un barrio grande tiene 20 % de jóvenes y uno pequeño 50 %. Alguien dice «hay más jóvenes en el pequeño». ¿Qué necesitas para saberlo?', opciones: [
      no('Nada: 50 % es más que 20 %', 'Eso compara partes. Para contar jóvenes hay que saber cuántas personas tiene cada barrio.'),
      si('Cuántos habitantes tiene cada barrio'),
      no('Una gráfica circular de cada barrio', 'La circular también muestra partes. Lo que falta es otro dato.'),
    ], bien: 'La pregunta escoge la gráfica, el eje debe ser parejo y el total convierte partes en personas.' },
    nota: 'Las cuentas de la lección salen exactas. En datos reales muchos porcentajes se redondean y los sectores pueden sumar 99 % o 101 %.',
  };
})();
