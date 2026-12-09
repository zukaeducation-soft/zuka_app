// Clase con tutor de icf-ma-azar-3 (probabilidad: favorables entre posibles, escala de 0 a 1, lo contrario, dos dados y
// comparar urnas). Antes de cada explicación va una predicción con ruletas, bolsas y dados; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-azar-3'] = {
    saludo: 'Hoy vas a aprender a medir qué tan fácil es que algo pase cuando no sabes qué va a salir. Yo pregunto, tú predices y la figura te dice si tenías razón.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una barra se corta en 4 partes iguales y pintas 3. ¿Qué parte del total pintaste?', [
        no('3 partes, y ya', '¿Tres de cuántas? Tres de cuatro no es lo mismo que tres de cien. Falta decir el total.'),
        si('Tres de cuatro, o sea $\\tfrac34$'),
        no('$\\tfrac43$', 'Arriba van las partes que pintaste y abajo todas. ¿Pintaste más de lo que había?'),
      ], 'Esa misma parte se puede escribir de tres formas. Mira.'),
      1: q('Una ruleta tiene 8 casillas iguales y 3 son de oro. De cada 8 giros, ¿cuántas veces esperas oro, más o menos?', [
        no('Una de cada 3', 'Las casillas que no son de oro también cuentan: la aguja puede caer en cualquiera de las 8.'),
        no('La mitad de las veces', 'Para ser la mitad, el oro tendría que ocupar 4 de las 8. ¿Cuántas ocupa?'),
        si('Unas 3 de cada 8'),
      ], 'Eso se puede decir antes de girar. Mira.'),
      3: q('Una bolsa tiene 10 bolas y 3 son rojas. Sacas una sin mirar. ¿Qué número mide qué tan fácil es roja?', [
        no('$\\tfrac37$, rojas entre las que no son rojas', 'Las bolas rojas también pueden salir. ¿Entre cuántas bolas en total estás escogiendo?'),
        si('$\\tfrac{3}{10}$'),
        no('3, porque hay tres rojas', 'Tres rojas en una bolsa de 10 no es lo mismo que tres en una bolsa de 1000. Algo falta.'),
      ], 'Contar es todo el secreto. Mira.'),
      4: { antes: [{ solo: 'cero', di: 'Un dado tiene 6 caras. Si te piden «mayor que» un número, cuenta solo las caras que quedan por encima de él, sin incluirlo.' }] },
      5: {
        antes: [{ elige: 'Bolsa A: 2 doradas de 8 bolas. Bolsa B: 4 doradas de 16. ¿En cuál es más fácil sacar dorada?', opciones: [
          no('En B, porque tiene más doradas', 'B también tiene muchas más bolas. ¿Qué parte de cada bolsa es dorada?'),
          si('Igual en las dos'),
          no('En A, porque es más pequeña', 'Ser pequeña no ayuda por sí solo. Mira qué fracción de cada bolsa es dorada.'),
        ], bien: 'Mira cómo se compara la parte y no la cantidad.' }],
        despues: [{ vamos: 5, otra: 'Piensa en dos pizzas: 2 porciones de una pizza de 8 son tanta pizza como 4 de una de 16 partes más delgadas.' }],
      },
      6: { pistas: ['Piensa cuántas casillas hay en cada quinta parte de la ruleta.', 'Una quinta parte de 15 son 3 casillas. ¿Cuántas quintas partes te piden?'] },
      7: q('Una caja tiene 20 fichas y 7 son doradas. En una recta de 0 a 1, ¿dónde queda la probabilidad de dorada?', [
        no('Pasando la mitad', 'Para pasar la mitad, tendrían que ser doradas más de 10 de las 20. ¿Cuántas son?'),
        si('Entre 0.3 y 0.4'),
        no('En el 7', 'La recta solo llega hasta 1. Hay que convertir «7 de 20» en un decimal.'),
      ], 'Mira cómo se ubica.'),
      9: {
        antes: [{ elige: 'La urna A tiene 4 naranjas de 16 bolas. La B tiene 6 naranjas. ¿Cuántas bolas en total debe tener B para ser igual de probable?', opciones: [
          no('18 bolas', 'Ese número son solo las que no son naranjas. ¿Las naranjas no cuentan en el total?'),
          no('16 bolas, como A', 'Con 6 naranjas de 16 ya no sería un cuarto. B tiene más naranjas, así que necesita más bolas.'),
          si('24 bolas'),
        ], bien: 'Ahora mira el paso a paso.' }],
        despues: [{ vamos: 9, otra: 'Es como una receta: si A usa 1 taza de naranja por cada 4, B con 6 tazas de naranja debe llegar a 4 veces eso en total.' }],
      },
      10: { pistas: ['Compara las naranjas de B con las de A: ¿cuántas veces más tiene?', 'Si B tiene el doble de naranjas, su total debe ser el doble del total de A.'] },
      11: q('Con un dado de seis caras, ¿qué probabilidad tiene que salga un 7?', [
        no('$\\tfrac17$', 'El 7 no está en ninguna cara. ¿Cuántas caras sirven?'),
        si('0, es imposible'),
        no('$\\tfrac16$, como cualquier número', 'Cada cara tiene $\\tfrac16$, sí, pero el 7 no es una cara. ¿Cuántos casos favorables hay?'),
      ], 'Hay un piso y un techo. Mira.'),
      12: { antes: [{ solo: 'cero', di: '**Seguro** quiere decir que sirven todas las tarjetas. Prueba cada frase con el 1, el 2, el 3… hasta el 6.' }] },
      13: q('Tarjetas del 1 al 12. ¿Cuántas son múltiplos de 4?', [
        no('4 tarjetas', 'Cuenta de 4 en 4 sin pasarte de 12. ¿Cuántos saltos das?'),
        si('3: el 4, el 8 y el 12'),
        no('2 tarjetas', 'No olvides la última tarjeta del mazo. ¿Es múltiplo de 4?'),
      ], 'Mira cómo se cuentan y qué pasa con «mayor que».'),
      15: q('Si la probabilidad de lluvia es 30 %, ¿cuál es la de que no llueva?', [
        no('30 % también', 'Si fueran iguales, entre las dos no completarían todo. ¿Cuánto falta para llegar a 100 %?'),
        si('70 %'),
        no('No se puede saber', 'O llueve o no llueve: no hay otra opción. Entre las dos suman todo.'),
      ], 'Y con dos dados la historia tiene su truco. Mira.'),
      16: { pistas: ['Primero cuenta en cuántas parejas sale la suma; lo contrario es lo que falta para 36.', 'Para no salir con $\\tfrac{31}{36}$, la suma debe salir en 5 parejas.'] },
      17: {
        antes: [{ elige: 'Lanzas dos dados. ¿En cuántas parejas suman 6?', opciones: [
          no('3: (1, 5), (2, 4) y (3, 3)', 'El primer dado y el segundo son distintos. Sacar 1 y 5 no es lo mismo que sacar 5 y 1.'),
          si('5 parejas'),
          no('6 parejas', 'La pareja (3, 3) volteada es ella misma. ¿Cuenta dos veces?'),
        ], bien: 'Mira la tabla.' }],
        despues: [{ vamos: 17, otra: 'Imagina un dado rojo y uno azul: rojo 2 y azul 4 es otra jugada que rojo 4 y azul 2, aunque sumen lo mismo.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Ve fila por fila: si el primer dado es 2, al segundo le falta 6; si es 3, le falta 5… Si lo que falta pasa de 6, esa fila no tiene casilla.' }] },
      19: q('Lo contrario de «todos los buses llegan a tiempo» es…', [
        no('«Ningún bus llega a tiempo»', 'Si uno solo se retrasa, ya no llegaron todos. ¿Hace falta que fallen todos?'),
        si('«Al menos un bus no llega a tiempo»'),
        no('«Todos llegan tarde»', 'Con que falle uno basta para romper el «todos». Piensa en la lista del salón: falta uno y ya no vino «todo el curso».'),
      ], 'Lo que pasa y lo que no completan el todo. Mira.'),
      21: q('Una caja tiene 9 canicas azules, 4 naranjas y 2 doradas. ¿Probabilidad de naranja o dorada?', [
        no('$\\tfrac{6}{9}$', 'Abajo va el total de canicas, no solo las azules. ¿Cuántas hay en la caja?'),
        no('$\\tfrac{4}{15}$', 'Así solo cuentas las naranjas. Con «o» también te sirven las doradas.'),
        si('$\\tfrac{6}{15}$, que es $\\tfrac25$'),
      ], 'Tres renglones. Mira.'),
      22: { pistas: ['Las de coco y las de limón sirven las dos; arriba va su suma.', 'Si la probabilidad es $\\tfrac23$, por cada 3 galletas 2 sirven: las de avena son la tercera parte del total.'] },
      23: {
        antes: [{ elige: 'Lanzas dos monedas. ¿Qué probabilidad tiene salir una cara y un sello?', opciones: [
          no('$\\tfrac13$: hay tres resultados', 'Esos tres resultados no son igual de fáciles. ¿De cuántas maneras sale «una de cada una»?'),
          si('$\\tfrac12$'),
          no('$\\tfrac14$', 'Hay cuatro casos, sí, pero el mixto aparece en más de uno de ellos.'),
        ], bien: 'Mira la trampa.' }],
        despues: [{ vamos: 23, otra: 'Piensa en una moneda de 100 y una de 500: cara en la de 100 y sello en la de 500 es otra jugada que al revés.' }],
      },
      24: { antes: [{ solo: 'cero', di: 'Con 1 moneda hay 2 casos; cada moneda nueva duplica los casos. Y «exactamente una cara» sale tantas veces como monedas haya: la cara puede estar en cualquiera.' }] },
      25: q('Urna A: 3 doradas de 5. Urna B: 13 doradas de 20. ¿En cuál es más fácil sacar dorada?', [
        no('En A: es más fácil con pocas bolas', 'El tamaño solo no decide. Pon las dos sobre el mismo total y compara.'),
        si('En B, por poco'),
        no('En B, porque tiene 13 doradas', 'Esa urna sí gana, pero no por tener más doradas: también tiene más bolas. ¿Qué parte es dorada en cada una?'),
      ], 'Mira cómo se comparan.'),
      27: q('Una bolsa tiene 3 fichas doradas y 7 azules. ¿Probabilidad de dorada?', [
        no('$\\tfrac37$', 'El 7 son solo las azules. Las doradas también pueden salir: ¿cuántas fichas hay en total?'),
        si('$\\tfrac{3}{10}$'),
        no('$\\tfrac{10}{3}$', 'Una probabilidad nunca pasa de 1. ¿Cuál número va arriba y cuál abajo?'),
      ], 'Ese es uno de los cuatro errores que quitan puntos. Mira los demás.'),
      29: q('Ruleta de 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál es más probable?', [
        no('Todos los colores igual: son tres colores', 'Los colores ocupan distinto número de casillas. ¿Cae la aguja en colores o en casillas?'),
        si('Rojo'),
        no('Verde, porque «ya le toca»', 'La ruleta no recuerda los giros anteriores. Cada giro empieza igual.'),
      ], 'Mira cómo se descarta cada opción.'),
      30: { pistas: ['Suma todos los lápices antes de dividir.', 'Revisa cada frase: ¿divide entre todos los lápices o solo entre algunos?'] },
      32: q('De 21 galletas sacas una de limón y no la devuelves. ¿Cuántas quedan para el segundo saque?', [
        no('21, la bolsa es la misma', 'Esa galleta te la comiste: ya no está en la bolsa. ¿Cambia el total?'),
        si('20'),
        no('14', 'Ese era el número de las que servían. Aquí te preguntan por todas las que quedan.'),
      ], 'Eso cambia la segunda probabilidad. Mira.'),
    },
    final: { elige: 'Para cerrar: en una rifa hay 50 boletas y compras 5. Tu amigo, en otra rifa de 20 boletas, compra 3. ¿Quién tiene más probabilidad de ganar?', opciones: [
      no('Tú, porque compraste más boletas', 'Tu rifa también es más grande. ¿Qué parte de cada rifa tiene cada uno?'),
      si('Tu amigo'),
      no('Los dos igual', 'Pásalas a decimal: 5 entre 50 y 3 entre 20. ¿Dan lo mismo?'),
    ], bien: 'Favorables entre posibles, y se compara la parte: ya sabes medir el azar.' },
    nota: 'Todo supone casos igual de probables: dados y monedas justos y ruletas con casillas iguales. En la vida real eso casi nunca es perfecto.',
  };
})();
