// Clase con tutor de icf-ma-espacio-2 (sólidos: caras, aristas y vértices, vistas y desarrollos).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-espacio-2'] = {
    saludo: 'Hoy vas a mirar cuerpos sólidos por todos lados: contar sus partes, saber qué se ve de frente y abrir una caja en un molde. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Piensa en un dado. ¿Cuántas aristas, es decir bordes, tiene?', [
        no('6, una por cara', 'Las caras son 6, pero cada cara tiene 4 bordes y cada borde lo comparten dos caras. Cuéntalos en un dado.'),
        no('8, una por esquina', 'Las esquinas son los vértices. Un borde va de una esquina a otra: hay más bordes que esquinas.'),
        si('12'),
      ], 'Mira cómo se cuentan las tres cosas.'),
      2: { antes: [{ solo: 'cero', di: 'Una arista es donde se juntan **dos** caras. Si cuentas todos los lados de las caras, cada arista queda contada dos veces.' }] },
      3: {
        antes: [{ elige: 'Dos torres en fila, una de 1 cubo delante y otra de 3 detrás. De frente, ¿qué altura ves en esa columna?', opciones: [
          no('4: se suman las dos', 'Una torre detrás de otra no se monta encima. Piensa en dos personas en fila: ¿ves dos cabezas apiladas?'),
          si('3: la más alta'),
          no('1: la de adelante', 'La de adelante es bajita. ¿La de atrás queda completamente escondida detrás de ella?'),
        ], bien: 'Mira la pila completa.' }],
        despues: [{ vamos: 3, otra: 'Es como una foto de grupo: de cada fila solo se ve la persona más alta, pero en el grupo están todos.' }],
      },
      4: { pistas: ['Mirar de frente es mirar a lo largo de la fila, con todas las torres alineadas.', 'Desde ahí, las torres más bajas quedan detrás de la más alta.'] },
      5: q('Cuatro caras de un cubo están en fila: 1, 2, 3, 4. Al doblar, ¿cuál queda frente a la 1?', [
        no('La 2', 'La 2 está pegada a la 1: comparten un borde. Las caras opuestas nunca se tocan.'),
        si('La 3'),
        no('La 4', 'Al cerrar la vuelta, la 4 se dobla hasta tocar a la 1 por el otro lado. ¿Se tocan las opuestas?'),
      ], 'Mira la fila que da la vuelta.'),
      6: { pistas: ['Al lado de N están M y O: esas la tocan.', 'Salta la que la toca y mira la siguiente.'] },
      7: q('El molde de una pirámide de base cuadrada, ¿cuántos triángulos lleva?', [
        no('3, como todo triángulo', 'Un triángulo tiene 3 lados, pero aquí se cuentan caras. ¿Cuántos lados tiene la base?'),
        si('4, uno por lado de la base'),
        no('5, contando la base', 'La base es un cuadrado, no un triángulo. Cuenta solo las caras que suben a la punta.'),
      ], 'Mira los moldes de otros cuerpos.'),
      8: { pistas: ['Un hexágono tiene 6 lados.', 'Cada lado de la base aporta un rectángulo al costado.'] },
      9: {
        antes: [{ elige: 'Seis cuadrados pegados en una sola fila larga. ¿Se doblan en un cubo?', opciones: [
          no('Sí: son seis, como las caras', 'Tener seis caras no basta: importa dónde quedan al doblar. Da la vuelta con la fila: ¿dónde cae la quinta?'),
          si('No: al dar la vuelta, una cara cae sobre otra'),
          no('Sí, si se dobla con cuidado', 'No es asunto de cuidado. Cuatro caras ya dan la vuelta completa: ¿qué tapa los dos extremos?'),
        ], bien: 'Compáralo con la cruz.' }],
        despues: [{ vamos: 9, otra: 'Piensa en envolver un regalo: una tira da la vuelta y quedan dos huecos, uno a cada lado. Ahí van las tapas.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Dos reglas para revisar un molde: nunca más de **cuatro** en fila, y las dos tapas a **lados distintos** de la tira.' }] },
      11: q('Una fila de 3 cubos con 2 más encima del de la izquierda. De frente, ¿qué ves en la columna izquierda?', [
        no('5 cubos: todos juntos', 'De frente se mira cada columna por separado. Los de las otras columnas no se suben a esa.'),
        si('Una torre de 3'),
        no('Un solo cubo', 'Eso se vería desde arriba. De frente sí se nota lo que está apilado.'),
      ], 'Ahora mira cada opción.'),
      12: { pistas: ['Cuenta columna por columna, de izquierda a derecha.', 'Solo una columna tiene algo encima.'] },
      13: { pistas: ['Un cono de frente se ve como triángulo; una esfera, como círculo.', '¿Qué cuerpo redondo tiene los costados rectos?'] },
      14: q('Para ubicar un cubo en una pila, ¿cuántos números necesitas?', [
        no('Dos, como en el plano', 'En el plano no había altura. Aquí los cubos se apilan: ¿qué número falta?'),
        si('Tres: ancho, fondo y altura'),
        no('Uno: su número en la pila', 'Un número de lista no dice dónde queda. Dos cubos distintos pueden estar a la misma distancia de la esquina.'),
      ], 'Mira cómo se leen.'),
    },
    final: { elige: 'Para cerrar: dos torres de 2 y 4 cubos están en fila, una detrás de otra. ¿Qué es cierto?', opciones: [
      no('De frente se ve una torre de 6', 'Una detrás de otra no se suman en la vista. ¿Qué tapa a cuál?'),
      no('Hay 4 cubos en total', 'La torre baja queda escondida, pero sigue ahí. ¿Desaparecen los cubos que no ves?'),
      si('De frente se ve una torre de 4 y en total hay 6 cubos'),
    ], bien: 'La vista muestra la torre más alta y el total cuenta todas: ya lees un sólido desde cualquier lado.' },
  };
})();
