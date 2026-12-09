// Clase con tutor de icf-ma-numeros-1 (fracciones, decimales, porcentajes y notación científica).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-numeros-1'] = {
    saludo: 'Hoy vas a ver que una fracción, un decimal y un porcentaje pueden ser el mismo número, y a escribir lo enorme y lo diminuto con potencias de diez.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En $\\tfrac{3}{5}$, ¿qué dice el 5?', [
        no('Cuántos pedazos se toman', 'Ese es el trabajo del número de arriba. El de abajo habla de cómo se partió el entero.'),
        si('En cuántos pedazos iguales se parte el entero'),
        no('Cuánto mide cada pedazo en centímetros', 'La fracción no trae unidades. Dice cómo se reparte, no cuánto mide.'),
      ], 'Mira cómo se vuelve decimal.'),
      1: q('En una regla donde cada raya es diez veces la anterior, ¿cuántas rayas hay de 1 metro a 1 000 metros?', [
        no('1 000 rayas', 'Cada raya multiplica por diez, no suma uno. ¿Cuántas veces multiplicas 1 por 10 para llegar a 1 000?'),
        si('3 rayas'),
        no('100 rayas', 'Piensa en los ceros: cada raya agrega uno. ¿Cuántos ceros tiene 1 000?'),
      ], 'Mira el museo de escalas.'),
      2: { antes: [{ solo: 'cero', di: '0.625 es una parte de la barra. Prueba pintando un pedazo, mira el decimal, y sigue hasta que coincida: cada pedazo es 1 ÷ 8.' }] },
      3: {
        antes: [{ elige: '¿Qué porcentaje es lo mismo que $\\tfrac{2}{5}$?', opciones: [
          no('25 %', 'Ese juntó los dos números sin dividir. La raya de la fracción es una división: ¿cuánto da 2 entre 5?'),
          si('40 %'),
          no('2.5 %', 'Eso sale al dividir 5 entre 2 y correr mal la coma. Divide el de arriba entre el de abajo.'),
        ], bien: 'Mira las tres formas.' }],
        despues: [{ vamos: 3, otra: 'Es como decir la hora: «media hora», «0.5 horas» y «30 minutos» son lo mismo escrito de tres maneras.' }],
      },
      4: { pistas: ['Cada franja de 5 casillas es una veinteava parte.', 'Cuenta las casillas pintadas: de 100, ¿cuántas son?'] },
      5: {
        antes: [{ elige: '¿Cuánto da $\\tfrac{1}{2} + \\tfrac{1}{5}$?', opciones: [
          no('$\\tfrac{2}{7}$', 'Sumar arriba y abajo da menos que la mitad sola. ¿Puede la suma ser menor que uno de los sumandos?'),
          si('$\\tfrac{7}{10}$'),
          no('$\\tfrac{1}{10}$', 'Eso es multiplicar. Para sumar, los pedazos tienen que ser del mismo tamaño.'),
        ], bien: 'Mira cómo se igualan los pedazos.' }],
        despues: [{ vamos: 5, otra: 'Es como sumar monedas de 200 y de 500: no dices «dos monedas de 700»; las pasas a pesos y ahí sí sumas.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Busca un número de partes que sirva para las dos barras: que se pueda partir en 3 y también en 4.' }],
        pistas: ['Los cortes caen juntos cuando las dos barras tienen partes del mismo tamaño.', 'Piensa en un número que esté en la tabla del 3 y en la del 4.'] },
      7: q('¿Cuál es 7 200 000 en notación científica?', [
        no('$72 \\cdot 10^5$', 'El valor está bien, pero adelante debe ir un número entre 1 y 10. ¿72 cumple?'),
        si('$7.2 \\cdot 10^6$'),
        no('$7.2 \\cdot 10^5$', 'Cuenta los lugares que corre la coma desde el final hasta quedar después del 7.'),
      ], 'Mira cómo se corre la coma.'),
      8: { pistas: ['Adelante debe quedar un número entre 1 y 10.', 'Cuenta cuántos lugares corriste la coma: ese es el exponente.'] },
      9: q('¿Cuál es mayor: $\\tfrac{3}{8}$, 0.4 o 35 %?', [
        no('$\\tfrac{3}{8}$, porque tiene el 8', 'Un número grande abajo hace los pedazos más pequeños. Pasa todo a decimal antes de comparar.'),
        no('35 %, porque 35 es el número más grande', 'El 35 % no es 35: es 35 de cada 100. Pásalo a decimal.'),
        si('0.4'),
      ], 'Mira cómo se comparan.'),
      10: { pistas: ['Pasa todos a decimal: 65 % es 0.65.', 'Compara cifra por cifra: 0.666…, 0.6 y 0.65.'] },
      11: {
        antes: [{ elige: 'Una célula mide $2 \\cdot 10^{-5}$ m y un grano de arena $5 \\cdot 10^{-4}$ m. ¿Qué haces con los exponentes para saber cuántas veces cabe la célula?', opciones: [
          no('Sumarlos', 'Se suman al multiplicar. Aquí se divide el grande entre el pequeño.'),
          si('Restarlos'),
          no('Multiplicarlos', 'Eso no pasa con potencias de la misma base. Piensa qué hace dividir con los exponentes.'),
        ], bien: 'Mira la cuenta completa.' }],
        despues: [{ vamos: 11, otra: 'Restar exponentes es contar cuántas rayas del museo hay entre las dos piezas.' }],
      },
      12: { pistas: ['Divide el número de la hormiga entre el del glóbulo: 4 entre 8.', 'Resta los exponentes: −3 menos −6.'] },
      13: { pistas: ['El grueso de cada hoja es el grueso total entre el número de hojas.', 'Divide 2 entre 2 y resta los exponentes.'] },
      14: q('Una pelota rebota cada vez a la mitad de la altura anterior. ¿Qué pasa con las alturas?', [
        no('Llegan a cero en el segundo rebote', 'La mitad de algo nunca es cero. ¿Qué queda después de partir a la mitad?'),
        si('Se acercan a cero sin llegar'),
        no('Bajan lo mismo cada vez', 'Bajar a la mitad de 4 es bajar 2; a la mitad de 2 es bajar 1. ¿Es lo mismo?'),
      ], 'Eso viene después.'),
    },
    final: { elige: 'Para cerrar: en una tienda, una camisa tiene 3/10 de descuento y otra el 25 %. ¿Cuál descuento es mayor?', opciones: [
      no('El 25 %, porque 25 es mayor que 3', 'Comparas números que no están en la misma forma. Pasa los dos a decimal.'),
      si('El de 3/10'),
      no('Son iguales', 'Divide 3 entre 10 y compáralo con 25 entre 100.'),
    ], bien: 'Fracción, decimal y porcentaje son el mismo número: para comparar, todo a decimal.' },
  };
})();
