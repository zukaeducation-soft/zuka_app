// Clase con tutor de icf-sc-fuentes-2 (qué prueba una fuente, sus límites, comparar, apoyar o debilitar una tesis).
// Antes de cada explicación va una predicción con datos cotidianos (encuestas, quejas, multas, una ciclorruta).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-2'] = {
    saludo: 'Hoy vas a medir cuánto prueba un dato: ni más ni menos de lo que midió. Es lo que hace un buen juez. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un titular dice «Toda la ciudad quiere ciclorrutas», y la encuesta se hizo en un solo barrio. ¿Qué prueba esa encuesta?', [
        no('Lo mismo que dice el titular', 'El titular habla de toda la ciudad. ¿A cuántos barrios les preguntaron?'),
        si('Solo lo que piensa la gente de ese barrio'),
        no('Nada: las encuestas no sirven', 'La encuesta sí dice algo. La pregunta es hasta dónde llega lo que dice.'),
      ], 'Mira dónde se pasa el titular.'),
      2: q('En la alcaldía hay 40 quejas por ruido. ¿Qué queda probado?', [
        no('Que el barrio es muy ruidoso', 'Se contaron quejas, no decibeles. ¿Qué aparato mide de verdad el ruido?'),
        si('Que 40 veces alguien se quejó'),
        no('Que solo a 40 personas les molesta', 'Quizá otros no se quejan porque es difícil o no sirve. ¿Qué se contó exactamente?'),
      ], 'Cada fuente cuenta una cosa distinta. Mira.'),
      4: q('Una encuesta por internet pregunta si la gente usa internet. Sale 100 % que sí. ¿Qué piensas?', [
        no('Que toda la ciudad tiene internet', 'Mira cómo se hizo la encuesta: ¿quién pudo responderla?'),
        si('Que quien no tiene internet no pudo responder'),
        no('Que la encuesta está mal sumada', 'La suma puede ser exacta. El problema está en a quién llegó.'),
      ], 'El dato es exacto; la conclusión, no. Mira.'),
      5: { antes: [{ solo: 'cero', di: 'El límite de una muestra es a quién no le llega. Piensa quién pasa por ese lugar y quién no pasa nunca.' }] },
      6: {
        antes: [{ elige: 'Una fuente dice que bajaron las multas de tránsito; otra, que subieron los choques. ¿Qué conclusión es prudente?', opciones: [
          no('La gente maneja mejor', 'Esa solo mira la primera fuente. ¿Qué dice la segunda?'),
          si('Bajaron las multas y subieron los choques; falta saber por qué'),
          no('Una de las dos fuentes miente', 'No tienen que mentir para no cuadrar. ¿Pueden bajar las multas por otra razón?'),
        ], bien: 'Mira cómo se comparan.' }],
        despues: [{ vamos: 6, otra: 'Es como un amigo que dice «estudié mucho» y una nota que dice 2.0. No eliges a uno: dices lo que muestran los dos y buscas qué pasó en medio.' }],
      },
      8: {
        antes: [{ elige: 'Tesis: «la ciclorruta bajó los accidentes de la avenida». Ese mismo año pusieron cámaras de velocidad allí. ¿Qué hace ese dato con la tesis?', opciones: [
          no('La apoya: hubo menos accidentes', 'El dato no habla de la ciclorruta. Si las cámaras también frenan a los carros, ¿a quién le das el crédito?'),
          si('La debilita: ofrece otra explicación'),
          no('No pesa: habla de otra cosa', 'Las cámaras sí tienen que ver con chocar o no chocar. ¿Podrían ellas haber bajado los accidentes?'),
        ], bien: 'Mira los demás datos uno por uno.' }],
        despues: [{ vamos: 8, otra: 'Es como sanarte de una gripa: tomaste jarabe, pero también descansaste tres días. ¿Fue el jarabe? Otra causa posible siempre le quita fuerza a la explicación.' }],
      },
      9: { pistas: ['Busca algo que haya cambiado al mismo tiempo que el comedor.', 'Si los niños llegan más fácil al colegio, ¿eso también subiría la asistencia?'] },
      10: q('Las denuncias por robo bajaron 30 % y la alcaldía concluye que hay menos robos. ¿Qué haría falta para sostenerlo?', [
        no('Que el alcalde lo repita en televisión', 'Repetir algo no lo vuelve cierto. ¿Qué otra cosa pudo bajar las denuncias?'),
        no('Nada: 30 % es una cifra grande', 'El tamaño del número no separa las explicaciones. ¿Denunciar y ser robado son lo mismo?'),
        si('Saber si la gente dejó de denunciar'),
      ], 'Mira por qué las otras opciones son trampa.'),
    },
    final: { elige: 'Para cerrar: un gimnasio dice: «El 90 % de nuestros clientes bajó de peso». Solo preguntó a quienes siguen inscritos. ¿Qué falla?', opciones: [
      no('Nada: 90 % es mucho', 'El tamaño no importa si la muestra está torcida. ¿A quién no le preguntaron?'),
      no('Que los números de un gimnasio nunca se creen', '«Nunca» dice de más. El dato puede ser exacto; el problema está en otra parte.'),
      si('Deja por fuera a quienes se fueron, quizá porque no bajaron'),
    ], bien: 'Qué midió, a quién dejó por fuera y qué otra causa cabe: así se pesa una prueba.' },
    nota: 'Los datos de los ejemplos son inventados para practicar. Un estudio serio usa grupos de comparación y muestras al azar.',
  };
})();
