// Clase con tutor de icf-ma-curvas-3 (funciones periódicas: periodo, línea media, amplitud y seno).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-curvas-3'] = {
    saludo: 'Hoy vas a entender las cosas que se repiten: una noria, una marea, una luz que titila. Con tres números las describes todas. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una cabina gira en una noria de 10 m de radio. Cuando el radio forma 30° con la horizontal, ¿a qué altura está sobre el centro?', [
        no('A 10 m', 'Esa sería la altura en lo más alto, con el radio de pie. A 30° el radio va bastante inclinado.'),
        si('A 5 m: el radio por el seno de 30°'),
        no('A 30 m', 'Los grados no son metros. Y la cabina nunca se aleja del centro más que el radio, ¿cierto?'),
      ], 'Mira cómo la altura sale del seno.'),
      2: { antes: [{ solo: 'cero', di: 'Primero ubica el centro a 7 m. Estar a 1 m del suelo es estar 6 m **por debajo** del centro: justo un radio.' }],
        pistas: ['¿Cuánto hay que bajar desde 7 m para llegar a 1 m?', 'Si bajas un radio entero desde el centro, la cabina queda en el punto más bajo.'] },
      3: q('Una luz sube y baja de brillo una y otra vez. ¿Cómo medirías cuánto tarda en repetirse?', [
        no('De una cresta al valle siguiente', 'Del alto al bajo la luz todavía no ha vuelto a empezar. ¿Ya hizo el ciclo completo?'),
        si('De una cresta a la cresta siguiente'),
        no('Desde el cero hasta la primera cresta', 'Ese tramo es apenas un pedazo del ciclo. Falta que baje y vuelva a subir.'),
      ], 'Eso es el periodo. Mira.'),
      5: {
        antes: [{ elige: 'Un nivel de agua va de 2 a 10. ¿Cuánto mide su amplitud?', opciones: [
          no('8: de 2 a 10', 'Esa es la distancia del mínimo al máximo. La amplitud se mide desde el centro, no desde el fondo.'),
          si('4: de la línea media al máximo'),
          no('6: donde está el centro', 'Ese número dice dónde queda la línea media, no cuánto se aleja de ella. Mide desde ahí hasta arriba.'),
        ], bien: 'Mira de dónde sale.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un columpio: la amplitud es cuánto se aleja del punto donde cuelga quieto, no todo el arco de un lado al otro.' }],
      },
      6: { antes: [{ solo: 'cero', di: 'Primero la línea media: la mitad entre el mínimo y el máximo. Luego cuenta cuánto falta desde ahí hasta la cresta.' }],
        pistas: ['Suma 4 y 20 y parte entre dos para el centro.', 'Del centro a 20, ¿cuánto hay? Esa distancia cabe dos veces en el recorrido total.'] },
      7: q('Un punto gira en un círculo de radio 1. Su altura es el seno. ¿Hasta dónde puede llegar esa altura?', [
        no('Hasta 360', 'Eso son los grados de la vuelta, no la altura. ¿Puede subir más alto que el borde del círculo?'),
        si('Entre −1 y 1'),
        no('De 0 a 1, nunca negativa', 'Cuando el punto pasa por debajo del centro, ¿su altura sigue siendo positiva?'),
      ], 'Mira cómo sube y baja.'),
      9: {
        antes: [{ elige: 'La marea marca 3, 5, 3, 1 y 3 m, cada tres horas. ¿Cuál es su periodo?', opciones: [
          no('6 horas', 'En 6 horas va de lo alto a lo bajo, pero aún no ha vuelto a lo alto. ¿Ya se repitió?'),
          si('12 horas'),
          no('3 horas', 'Ese es el tiempo entre dos lecturas de la tabla, no lo que tarda el agua en repetirse.'),
        ], bien: 'Mira cómo salen las tres cosas.' }],
        despues: [{ vamos: 9, otra: 'Es como un reloj de péndulo: ir de un lado al otro es media oscilación; ida y vuelta es el periodo.' }],
      },
      10: { pistas: ['La cresta queda una amplitud arriba del centro: halla el centro entre 3 y 9.', 'Sale del centro subiendo: llega arriba a un cuarto del periodo. ¿Cuánto es un cuarto de 12 s?'] },
      11: q('Un cuarto frío va de −4 °C a 6 °C. ¿Dónde queda su línea media?', [
        no('En 5 °C', 'Esa es la mitad del recorrido, no el punto del medio. Ubica la mitad entre las dos temperaturas.'),
        no('En 10 °C', 'Ese es el recorrido total, y queda por encima del máximo. La línea media va entre el mínimo y el máximo.'),
        si('En 1 °C'),
      ], 'Ahora revisa cada opción con eso.'),
      12: { pistas: ['La mitad entre 20 y 80 es el centro.', 'Busca la expresión con ese centro, la distancia al 80 como amplitud y que se repita cada 2 s.'] },
      14: q('Una onda va de 4 a 14 una y otra vez. ¿Qué alturas toma?', [
        no('Solo 4 y 14', 'Para ir de abajo a arriba pasa por todas las alturas del camino, ¿o salta?'),
        si('Todas las alturas de 4 a 14'),
        no('Todas desde 0 hasta 14', 'Nunca baja de 4. ¿Por qué incluirías alturas donde no llega?'),
      ], 'Eso se llama rango. Mira.'),
    },
    final: { elige: 'Para cerrar: una rueda de chicago lleva tu cabina entre 2 m y 42 m del suelo y da una vuelta cada 10 minutos. ¿Qué describe mejor su altura?', opciones: [
      no('Centro 22, amplitud 40, periodo 10', 'El 40 es todo el recorrido de abajo a arriba. ¿Desde dónde se mide la amplitud?'),
      no('Centro 20, amplitud 20, periodo 5', 'Revisa el centro: la mitad entre 2 y 42. Y en 5 minutos va solo media vuelta.'),
      si('Centro 22, amplitud 20, periodo 10'),
    ], bien: 'Centro a la mitad, amplitud desde el centro y periodo de cresta a cresta: ya lees cualquier vaivén.' },
    nota: 'Las mareas reales no son ondas perfectas: el modelo con seno es una aproximación útil.',
  };
})();
