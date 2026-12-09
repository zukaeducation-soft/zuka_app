// Clase con tutor de icf-ma-forma-4 (razones trigonométricas: dividir lados, seno, coseno y tangente, ángulos notables y medir
// sin llegar). Antes de cada explicación va una predicción con rampas y el farero; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-forma-4'] = {
    saludo: 'Hoy vas a medir la altura de un cerro sin subirlo, como el farero de la isla. Todo empieza dividiendo dos lados. Yo pregunto antes; tú predices.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: {
        antes: [{ elige: 'Una rampa sube 1 m por cada 4 que avanza. Otra, igual de inclinada, avanza 8. ¿Cuánto sube?', opciones: [
          no('5 m, sumando lo mismo', 'Sumar cambiaría la inclinación. Si avanza el doble, ¿qué le pasa a lo que sube?'),
          si('2 m'),
          no('1 m, como la primera', 'Con el doble de largo y la misma subida quedaría más plana. Pero son igual de inclinadas.'),
        ], bien: 'Mira qué número no cambia.' }],
        despues: [{ vamos: 0, otra: 'Piensa en una escalera de la casa: cada escalón sube y avanza lo mismo. Subas 2 o 10 escalones, la razón entre subir y avanzar es la misma.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'La sombra mide 1.5 veces la altura del poste. Si la sombra debe medir 12, reparte 12 entre 1.5.' }] },
      3: q('Desde el ángulo θ, ¿cuál es el cateto opuesto?', [
        no('El que toca al ángulo θ', 'Ese lado forma el ángulo junto con la hipotenusa: está pegado a θ. Busca el que queda enfrente.'),
        si('El que queda enfrente de θ'),
        no('El lado más largo', 'El más largo es la hipotenusa, enfrente del ángulo recto. Aquí se mira desde θ.'),
      ], 'Mira los tres nombres.'),
      4: { antes: [{ solo: 'cero', di: 'Recuerda: seno es opuesto sobre hipotenusa, y tangente es opuesto sobre adyacente.' }] },
      5: q('Un triángulo tiene opuesto 3 e hipotenusa 5. Lo agrandas al doble. ¿Qué pasa con el seno?', [
        no('Se duplica', 'Los dos lados de la división crecieron. ¿Qué le pasa a una fracción si duplicas arriba y abajo?'),
        si('No cambia'),
        no('Baja a la mitad', 'La hipotenusa creció, sí, pero el opuesto también, en la misma medida.'),
      ], 'Mira por qué basta saber el ángulo.'),
      6: { pistas: ['Busca por cuánto se multiplicó el 4 de la tangente para llegar a 20.', 'Ese mismo número multiplica al 3 y al 5.'] },
      7: {
        antes: [{ elige: 'Desde 60 m se mira la punta de un cerro; la tangente de ese ángulo es 0.7. ¿Qué altura tiene el cerro?', opciones: [
          no('Unos 86 m, dividiendo 60 entre 0.7', 'La tangente es altura entre distancia. Si despejas la altura, ¿queda dividiendo o multiplicando?'),
          si('42 m'),
          no('60.7 m', 'Sumar mezcla una distancia con una razón. La razón dice cuántas veces cabe.'),
        ], bien: 'Mira cómo se mide sin llegar.' }],
        despues: [{ vamos: 7, otra: 'Es como una receta: si por cada taza de arroz van 0.7 de agua, con 60 tazas de arroz no divides, multiplicas.' }],
      },
      8: { pistas: ['Seno 0.5 quiere decir que la rampa sube la mitad de su largo.'] },
      9: q('Partes un triángulo equilátero de lado 2 por la mitad. Frente al ángulo de 30°, ¿cuánto mide el lado?', [
        no('2, como el lado del equilátero', 'Ese es la hipotenusa del triángulo nuevo. El lado frente a 30° quedó partido.'),
        si('1'),
        no('$\\sqrt3$', 'Ese es la altura, que queda frente al ángulo de 60°. Mira el lado más corto.'),
      ], 'Mira los ángulos notables.'),
      10: { pistas: ['Frente a 30° está la mitad de la hipotenusa.'] },
      11: q('A 30 m de un árbol se ve su punta a 35°. ¿Qué razón une la altura con los 30 m?', [
        no('El seno', 'El seno necesita la hipotenusa, la línea de la mirada, y no te la dan.'),
        no('El coseno', 'El coseno une el adyacente con la hipotenusa. La altura no aparece ahí.'),
        si('La tangente'),
      ], 'Mira cómo se descartan las expresiones.'),
      12: { pistas: ['La cuerda va de la punta al suelo: es la hipotenusa.', 'La altura queda enfrente del ángulo de 60°.'] },
      13: { pistas: ['Lo que sube desde los ojos es distancia por tangente; falta la altura de los ojos.'] },
      14: { pistas: ['Busca el ángulo cuyo seno es un medio.'] },
    },
    final: { elige: 'Para cerrar: una cometa tiene 40 m de cuerda tensa y la cuerda forma 30° con el suelo. ¿A qué altura vuela?', opciones: [
      no('A 40 m', 'La cuerda va inclinada: es la hipotenusa. La altura siempre queda por debajo de ella.'),
      si('A 20 m'),
      no('A unos 80 m', 'Dividiste entre el seno. La altura es opuesto, y opuesto es hipotenusa por seno.'),
    ], bien: 'Nombra los lados desde el ángulo y escoge la razón: ya mides sin llegar.' },
    nota: 'Se supone la cuerda recta y el suelo plano. Los valores como 0.7 se redondean; una calculadora da más decimales.',
  };
})();
