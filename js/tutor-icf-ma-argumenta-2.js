// Clase con tutor de icf-ma-argumenta-2 (contraejemplos: todos, algunos y ninguno; uno basta; cumplir la condición y fallar
// la conclusión; siempre o a veces; negativos, ceros y decimales). Antes de cada explicación, una predicción.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-argumenta-2'] = {
    saludo: 'Hoy vas a ser abogado de los números: para tumbar una frase con «todos» basta un solo caso. Yo pregunto y tú buscas el que la tumba.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En un salón de ocho, siete usan gafas y uno no. ¿«Todos usan gafas» es verdad?', [
        no('Sí, casi todos usan', 'Casi todos no es todos. ¿Qué pasa con esa persona sin gafas?'),
        si('No: basta uno sin gafas'),
        no('Depende de cuántos haya en total', 'Aquí ya sabes cuántos hay. ¿Todos cumplen o alguien falla?'),
      ], 'Mira las tres palabras.'),
      1: q('Del 1 al 24, casi todos los primos son impares. ¿Qué basta para que «todos los primos son impares» sea falsa?', [
        no('Que la mayoría sean pares', 'No hace falta tanto. ¿Cuántos casos en contra bastan para tumbar un «todos»?'),
        si('Un solo primo par'),
        no('Que haya un impar que no sea primo', 'Eso habla de los impares, no de los primos. La frase dice algo sobre los primos.'),
      ], 'Mira la criba.'),
      2: { antes: [{ solo: 'cero', di: 'Repasa los meses: la mayoría tiene 30 o 31 días. Busca el que se queda corto.' }] },
      3: q('«Todos los impares son primos.» El 3 y el 5 la cumplen. ¿Qué número la tumba?', [
        no('El 4', 'El 4 no es impar: la frase no habla de él. Busca un impar que no sea primo.'),
        si('El 9'),
        no('El 7', 'El 7 es impar y también primo: la cumple. Busca uno que se pueda partir en factores.'),
      ], 'Con uno basta. Mira.'),
      4: { pistas: ['Tiene que estar en la tabla del 3.', 'Y además tiene que ser par.'] },
      5: {
        antes: [{ elige: '«Si un número es mayor que 2, su cuadrado es mayor que 5.» ¿Cuál de estos sirve como contraejemplo?', opciones: [
          no('El 1', 'El 1 no es mayor que 2. Si no cumple la condición, la frase no habla de él.'),
          no('El 3', '3 al cuadrado es 9, que sí es mayor que 5. ¿Cumple o falla la conclusión?'),
          si('El 2.1'),
        ], bien: 'Cumple lo primero y falla lo segundo. Mira.' }],
        despues: [{ vamos: 5, otra: 'Un contraejemplo es como un cliente que cumple todos los requisitos de una promoción y aun así no recibe el regalo: ahí falla la promesa.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Sumar no siempre hace crecer. Piensa qué pasa si al 3 le sumas algo que no es positivo.' }],
        pistas: ['Prueba con números cerca del cero.', '¿Y si el segundo número es negativo?'],
      },
      7: {
        antes: [{ elige: '$6n + 5$ da primo con n de 0 a 4. ¿Qué n podría dar un número que no sea primo?', opciones: [
          no('Ninguno: si dio cinco veces, da siempre', 'Cinco casos a favor no prueban un «todos». Busca un n que comparta factor con el 5.'),
          si('n = 5'),
          no('n = 6', 'Con 6, los sumandos son 36 y 5: no comparten factor. Busca un n que se parezca al número que se suma.'),
        ], bien: 'Mira el factor común.' }],
        despues: [{ vamos: 7, otra: 'Si cada fila de sillas tiene 5 y agregas otra fila de 5, siempre puedes armar un rectángulo de ancho 5: el total no puede ser primo.' }],
      },
      8: { pistas: ['Busca un n que comparta factor con el 3.', 'Prueba con n igual al número que se suma.'] },
      9: q('Pruebas con 2 + 4 y con 6 + 8, y las dos sumas dan par. ¿Ya puedes decir que la suma de dos pares es siempre par?', [
        no('Sí, ya probé dos casos', 'Dos casos no son todos los pares. ¿Qué podrías escribir que valga para cualquiera?'),
        si('No: hace falta una razón general'),
        no('No: hay que probar con cien casos', 'Cien casos tampoco son todos. ¿Hay forma de hablar de todos los pares a la vez?'),
      ], 'Las letras valen por todos. Mira.'),
      10: { pistas: ['Prueba con un n impar y con uno par.', 'Si n es par, ¿n² es par o impar? ¿Y al sumarle 1?'] },
      11: {
        antes: [{ elige: '«Si a es mayor que b, a² es mayor que b².» Con positivos funciona. ¿Dónde buscarías un contraejemplo?', opciones: [
          no('En números muy grandes', 'Con positivos grandes la frase sigue cumpliéndose. ¿Qué otra clase de números no has probado?'),
          si('En los negativos'),
          no('No hay: es una regla de álgebra', 'No es una regla general. Prueba con 1 y con un número por debajo de cero.'),
        ], bien: 'Mira con uno y menos tres.' }],
        despues: [{ vamos: 11, otra: 'Al cuadrado le importa la distancia al cero, no el lado. Quien debe 3 está más abajo que quien tiene 1, pero más lejos del cero.' }],
      },
      12: { pistas: ['Con positivos, la mitad queda a la izquierda.', 'Prueba con el cero y con un negativo.'] },
      13: q('«La suma de dos primos siempre es par.» ¿Qué debe tener la pareja que la tumba?', [
        no('Que sume impar, sean primos o no', 'Si no son primos, la frase no habla de ellos. ¿Qué tienen que cumplir primero?'),
        no('Que sean primos y sumen par', 'Esa pareja apoya la frase. Para tumbarla, ¿qué tiene que fallar?'),
        si('Que sean primos y sumen impar'),
      ], 'Mira cómo se descartan las opciones.'),
      14: { pistas: ['Busca números que terminen en 4.', 'Divídelos entre 4: ¿alguno no da exacto?'] },
      15: { pistas: ['¿Cada cuántos minutos coinciden un 4 y un 6?', 'Busca el primer número que esté en las dos tablas.'] },
      16: q('Solo sabes que $x + y = 8$, con enteros desde 0. ¿Cuántas parejas cumplen?', [
        no('Una sola', 'Prueba: 0 y 8, 1 y 7, 2 y 6… ¿se acaba en una?'),
        si('Nueve parejas'),
        no('Infinitas', 'Con enteros desde 0 no puedes pasarte de 8. Cuenta desde x = 0 hasta x = 8.'),
      ], 'Ahí hace falta otro dato.'),
    },
    final: { elige: 'Para cerrar: «todo número multiplicado por sí mismo da más que él». ¿Cuál la tumba?', opciones: [
      no('El 3', '3 por 3 da 9, que es más que 3. La cumple.'),
      si('El 0.5'),
      no('El −3', 'Un negativo por sí mismo da positivo, más grande que él. La cumple.'),
    ], bien: 'Cumple la condición, falla la conclusión: ya cazas contraejemplos.' },
  };
})();
