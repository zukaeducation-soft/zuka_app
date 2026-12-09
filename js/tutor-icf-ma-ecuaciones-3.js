// Clase con tutor de icf-ma-ecuaciones-3 (sistemas de dos ecuaciones: dos pistas a la vez, restar recibos, suponer que todos
// son iguales, suma y diferencia, contar cosas y contar dinero). Las preguntas parten del puerto de Nidia.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-ecuaciones-3'] = {
    saludo: 'Hoy vas a resolver problemas con dos datos escondidos a la vez, sin adivinar. Yo te pregunto primero y la figura te muestra.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Dos números suman 10. ¿Cuántas parejas cumplen esa pista?', [
        no('Una sola', 'Prueba: 1 y 9, 4 y 6, 7 y 3… ¿se acaban pronto?'),
        si('Muchas'),
        no('Ninguna', 'Busca una pareja cualquiera que sume 10. ¿La encontraste?'),
      ], 'Por eso hace falta otra pista. Mira.'),
      1: q('Faro 1: x y y suman 10. Faro 2: x es 4 más que y. ¿Cuántas lanchas cumplen las dos pistas?', [
        no('Muchas, como cada faro', 'Cada faro solo alumbra muchas, pero aquí la lancha tiene que estar en las dos luces a la vez.'),
        si('Una sola'),
        no('Ninguna: las pistas chocan', 'Prueba con una pareja que se lleve 4 y mira si alguna suma 10.'),
      ], 'Mira dónde se cruzan.'),
      2: { pistas: ['Prueba parejas que sumen 12 y fíjate cuál tiene una el doble de la otra.', 'Si el segundo es y, el primero es 2y: juntos son tres veces y.'] },
      3: {
        antes: [{ elige: 'Tres cuadros y dos círculos valen 19; tres cuadros y cinco círculos, 25. ¿Qué explica los 6 de diferencia?', opciones: [
          no('Los cuadros', 'Los dos recibos tienen tres cuadros. ¿Algo que es igual en los dos puede explicar la diferencia?'),
          si('Los tres círculos de más'),
          no('No se puede saber sin probar números', 'Compara los recibos renglón por renglón: ¿qué cambió de uno al otro?'),
        ], bien: 'Lo igual desaparece. Mira.' }],
        despues: [{ vamos: 3, otra: 'Si dos amigos piden lo mismo en la tienda, pero uno agrega dos panes y paga 2 mil más, cada pan vale mil. Lo igual no cuenta.' }],
      },
      4: { antes: [{ solo: 'cero', di: 'Compara los dos recibos: lo que se repite no explica la diferencia. Lo que cambió, sí.' }] },
      5: {
        antes: [{ elige: 'Hay 12 animales entre gallinas y vacas, con 34 patas. Si supones que todos son gallinas, ¿cuántas patas habría?', opciones: [
          no('34 patas', 'Ese es el total real, con vacas incluidas. Si todos tuvieran 2 patas, ¿cuánto sumaría?'),
          no('48 patas', 'Eso sería si todos fueran vacas, de 4 patas. Aquí supones que todos son gallinas.'),
          si('24 patas'),
        ], bien: 'Y lo que falta dice cuántas vacas hay. Mira.' }],
        despues: [{ vamos: 5, otra: 'Es como cambiar monedas de 200 por monedas de 500: cada cambio sube 300. Cuentas cuántos cambios hacen falta para llegar.' }],
      },
      6: {
        antes: [{ solo: 'cero', di: 'Imagina que las 16 boletas son de 3 mil. Lo que falta para 78 lo da cambiar algunas por boletas de 8.' }],
        pistas: ['¿Cuánto suman 16 boletas de 3 mil?', 'Cada boleta que pasa de 3 a 8 suma 5 más.'],
      },
      7: q('Dos números suman 36 y se llevan 6. Si le quitas la ventaja al mayor, ¿qué queda?', [
        no('Dos números distintos que suman 36', 'Si le quitas 6 al mayor, ya no se llevan nada. ¿Qué pasa con dos números que no se llevan nada?'),
        si('Dos números iguales'),
        no('El mayor solo', 'Quitar la ventaja no borra al menor: los dos siguen ahí. ¿Cómo quedan entre sí?'),
      ], 'Ahí está el truco. Mira.'),
      8: { pistas: ['Quita primero los 8 años que se llevan.', 'Lo que queda son dos edades iguales: repártelo.'] },
      9: q('100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas ecuaciones necesitas?', [
        no('Una sola, con todo junto', 'Hay dos datos escondidos. Con una sola pista, ¿cuántas parejas la cumplen?'),
        si('Dos: una para las boletas y otra para el dinero'),
        no('Tres: una por cada precio y una por el total', 'Solo hay dos totales en el enunciado. ¿Qué cuenta cada uno?'),
      ], 'Mira cómo se arma cada una.'),
      10: { pistas: ['Supón que los 40 son de 4 mil.', 'Cada cuaderno que pasa a 8 mil suma 4 más: ¿cuántos cambios hacen falta?'] },
      11: q('Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. ¿Qué debe tener cada ecuación?', [
        no('Las dos compras sumadas', 'Si juntas las compras, pierdes cuál total era de cuál. ¿Qué compra dio 13?'),
        si('Una compra con su propio total'),
        no('Las arepas en una y las gaseosas en otra', 'Ninguna compra fue solo de arepas. Cada recibo tiene de las dos cosas.'),
      ], 'Mira cómo se descartan las opciones.'),
      12: { pistas: ['Una ecuación cuenta las cosas: manillas más llaveros.', 'La otra cuenta el dinero: cada cosa con su precio.'] },
      13: { pistas: ['¿Qué parte del total es el 20 %?', 'Si 4 L son una quinta parte, ¿cuánto es todo?'] },
      14: q('La lancha A cobra 10 fijos y 2 por hora; la B, 4 por hora sin fijo. ¿Qué significa el cruce de sus rectas?', [
        no('Que la A siempre es más barata', 'Al principio la A ya cobra 10 y la B nada. ¿Qué pasa después de muchas horas?'),
        si('Las horas en que las dos cobran lo mismo'),
        no('Que ya no se puede alquilar', 'Un cruce en la gráfica no apaga nada. ¿Qué tienen igual los dos planes en ese punto?'),
      ], 'Y a cada lado gana uno.'),
    },
    final: { elige: 'Para cerrar: en una alcancía hay 20 monedas de 500 y de 1 000 que suman 14 000. ¿Qué haces primero?', opciones: [
      no('Divido 14 000 entre 20', 'Eso da un promedio, pero las monedas no valen todas igual. ¿Qué pasa si supones que todas son de una clase?'),
      si('Supongo que todas son de 500 y miro cuánto falta'),
      no('Pruebo números hasta que salga', 'Puede funcionar, pero hay un camino seguro. ¿Qué hiciste con las gallinas y las vacas?'),
    ], bien: 'Una ecuación por cada total y la pareja que cumple las dos: ya resuelves sistemas.' },
    nota: 'Los métodos de restar y suponer son atajos de la eliminación; en el colegio se ven también la sustitución y la igualación.',
  };
})();
