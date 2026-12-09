// Clase con tutor de icf-lc-filosofico-1 (textos filosóficos: la pregunta que no se cierra con datos, probar y objetar,
// experimento mental, contraejemplo y estrategias). Antes de cada explicación, el estudiante predice cómo se argumenta.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-filosofico-1'] = {
    saludo: 'Hoy vas a leer filosofía: preguntas que no se responden buscando en internet, como qué es un amigo o qué es justo. Yo pregunto y tú piensas en voz alta.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«¿Cuánto cuesta el pasaje del bus?» y «¿Es justo que el pasaje sea igual para todos?». ¿Cuál se responde averiguando un dato?', [
        no('Las dos', 'Para la segunda, ¿qué dato miras? Aunque sepas el precio, la discusión sigue.'),
        si('Solo la del precio'),
        no('Solo la de lo justo', 'Lo justo no está escrito en ninguna tarifa. ¿Cuál sí se cierra mirando un letrero?'),
      ], 'Esa otra pregunta es la que hace la filosofía.'),
      1: { antes: [{ solo: 'cero', di: 'La prueba: si alguien te da un dato, ¿la pregunta se acaba? Si se acaba, es de dato. Si sigue la discusión, es de pensar.' }] },
      2: q('¿Cuál de estas es una pregunta filosófica?', [
        no('«¿Quién ganó el partido?»', 'Mira el marcador y se acabó. ¿Queda algo por discutir?'),
        si('«¿Qué es ganar justamente?»'),
        no('«¿Cuánto mide la cancha?»', 'Un metro la resuelve. ¿Hace falta pensar qué significa algo?'),
      ], 'Hay una prueba para reconocerla.'),
      4: {
        antes: [{ elige: '«¿Qué es un amigo? Alguien que siempre está de acuerdo conmigo». ¿Qué problema tiene esa respuesta?', opciones: [
          no('Ninguno: así son los amigos', 'Piensa en alguien que te da la razón en todo solo para caerte bien. ¿Es tu mejor amigo?'),
          si('Un adulador sería el mejor amigo'),
          no('Que es muy corta', 'El largo no es el problema. Busca un caso que cumpla la respuesta y aun así no sea amistad.'),
        ], bien: 'Así trabaja el filósofo: prueba y busca problemas.' }],
        despues: [{ vamos: 4, otra: 'Es como probar unos zapatos: te los pones, caminas y si aprietan, buscas otros. La primera respuesta se prueba, el caso que aprieta es la objeción y la nueva talla es lo que se defiende.' }],
      },
      5: { pistas: ['Busca «sería»: así se presenta una respuesta que se va a probar.', '«Pero» trae el caso que la tumba; la última es lo que queda en pie.'] },
      6: q('«Supongamos una máquina que te da placer para siempre, pero sin amigos ni proyectos». ¿Para qué sirve imaginar eso?', [
        no('Para contar un invento real', 'No importa si la máquina existe. ¿Qué idea se pone a prueba con ella?'),
        si('Para probar si ser feliz es solo sentir placer'),
        no('Para decir que el placer es malo', 'Nadie dice que sea malo. La pregunta es si alcanza para ser feliz.'),
      ], 'Eso se llama experimento mental.'),
      7: { antes: [{ solo: 'cero', di: 'Después de «supongamos», pregúntate: ¿qué idea quedaría en duda si respondo que sí o que no?' }] },
      8: {
        antes: [{ elige: '«Se dice que lo que hace la mayoría es correcto. Pero una vez la mayoría del salón se burló de un compañero». ¿Qué hace ese caso?', opciones: [
          no('Confirma que la mayoría tiene razón', 'Burlarse de alguien, ¿es correcto? Si no, el caso no confirma: hace otra cosa.'),
          si('Muestra que la idea general falla'),
          no('Cuenta lo que defiende el autor', 'El autor expone esa idea para revisarla. ¿Él cree que burlarse está bien?'),
        ], bien: 'Ese caso se llama contraejemplo.' }],
        despues: [{ vamos: 8, otra: 'Si alguien dice «todas las aves vuelan» y tú le muestras un pingüino, ya no puede decir «todos». Un solo caso basta para tumbar un «siempre».' }],
      },
      9: { pistas: ['Busca la palabra «siempre» y el caso que no la cumple.', 'Quien estudió mucho y perdió: ¿cumple o no la idea general?'] },
      10: q('«Imagina que pudieras saber todo lo que piensan los demás. ¿Seguirías teniendo amigos?». ¿Qué estrategia usa el autor?', [
        no('Cita a un experto', 'No aparece ningún nombre ni cita. ¿Qué palabra abre el texto?'),
        si('Plantea un caso imaginado para probar una idea'),
        no('Da datos de una encuesta', 'No hay ningún número. Mira qué pide el autor que hagas.'),
        no('Cuenta una historia real', '«Imagina» no cuenta algo que pasó. ¿Qué te invita a hacer?'),
      ], 'Así se resuelve en el examen.'),
      11: { pistas: ['Mira qué hace el caso del amigo con el «siempre».', 'Ese caso no se imagina como una máquina: tumba una idea general.'] },
      12: { pistas: ['Busca lo que el autor afirma en primera persona.', 'La primera se descarta y la segunda es el caso que la tumba.'] },
    },
    final: { elige: 'Para cerrar: «Dicen que ser libre es hacer lo que uno quiera. Pero quien no puede dejar el celular hace lo que quiere y no es libre. Sostengo que ser libre es poder elegir». ¿Qué defiende el autor?', opciones: [
      no('Que ser libre es hacer lo que uno quiera', 'Esa idea se expone para tumbarla. ¿Qué viene después del «pero»?'),
      no('Que el celular es malo', 'El celular es solo el caso que tumba la primera idea. ¿Qué dice después de «sostengo»?'),
      si('Que ser libre es poder elegir'),
    ], bien: 'Pregunta, prueba, objeción y estrategia: ya lees un texto filosófico.' },
    nota: 'Las estrategias de la lección (experimento mental, contraejemplo) son algunas de muchas; un texto real las suele mezclar.',
  };
})();
