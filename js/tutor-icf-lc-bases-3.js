// Clase con tutor de icf-lc-bases-3 (conectores: causa y consecuencia, sumar y oponer, las cuatro familias, llenar el hueco,
// ejemplo y orden, línea del tiempo, «aunque» y qué hace cada párrafo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-3'] = {
    saludo: 'Hoy vas a mirar las palabritas que unen ideas: un «pero» o un «por eso» cambian todo lo que se entiende. Yo pregunto primero y tú lo pruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Sonó la alarma. Todos salieron.» Así, sueltas, ¿qué sabes de cómo se relacionan?', [
        no('Que salir causó la alarma', 'Nada en esas dos oraciones lo dice. ¿Hay alguna palabra entre ellas que diga cuál vino por cuál?'),
        si('Nada seguro: falta algo que las una'),
        no('Que no tienen nada que ver', 'Pueden tener mucho que ver. El problema es que, sueltas, nadie te lo dice.'),
      ], 'Mira qué pasa cuando se les pone un puente.'),
      2: q('«Llovió; **por eso** se suspendió el partido.» ¿Qué te dice «por eso»?', [
        no('Que las dos cosas pasaron por casualidad', 'Si fuera casualidad, no haría falta unirlas así. ¿Qué tiene que ver la lluvia con suspender?'),
        si('Que se suspendió a causa de la lluvia'),
        no('Que el partido hizo llover', 'Lee el orden: primero la lluvia, luego la suspensión. ¿Qué vino primero?'),
      ], 'Esa bisagra tiene nombre. Mira.'),
      4: q('«El puente se cayó **porque** el río creció.» Lo que sigue a «porque», ¿qué es?', [
        no('Lo que resultó', 'Pregúntale a la oración: ¿por qué se cayó el puente? ¿Qué te contesta lo que sigue a «porque»?'),
        si('La razón: la causa'),
        no('Un ejemplo', 'Un ejemplo sería un caso de otra cosa. ¿El río crecido es un caso o la razón?'),
      ], 'La misma historia se puede contar de dos maneras. Mira.'),
      6: {
        antes: [{ elige: '«Los cuadernos se mojaron porque dejaron la ventana abierta.» ¿Cuál es la causa?', opciones: [
          no('Los cuadernos mojados', 'Eso es lo que pasó al final. Pregunta: ¿por qué se mojaron?'),
          si('La ventana abierta'),
          no('La palabra «porque»', '«Porque» es el puente que anuncia algo. ¿Qué viene después de él?'),
        ], bien: 'Mira cómo se distinguen sin enredos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en dominós: la ficha que empuja es la causa; la que cae, la consecuencia. Puedes contarlo empezando por cualquiera, pero la que empuja es siempre la misma.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Truco: pregunta «¿por qué pasó esto?». Lo que conteste esa pregunta es la causa.' }] },
      8: q('«Ana estudia mucho; **sin embargo**, perdió el examen.» ¿Qué hace «sin embargo»?', [
        no('Suma otra cosa buena de Ana', 'Sumar sería «además». ¿Perder el examen va en la misma dirección que estudiar mucho?'),
        si('Opone: pasó algo que no se esperaba'),
        no('Da la causa de perder', 'Estudiar mucho no es razón para perder. ¿Esperabas que perdiera?'),
      ], 'Unos suman y otros oponen. Mira.'),
      10: q('«Allá hace frío; **en cambio**, aquí hace calor.» ¿En qué familia guardas «en cambio»?', [
        no('En la que suma', 'Frío y calor, ¿van en la misma dirección o son distintos?'),
        si('En la que opone'),
        no('En la que da la consecuencia', '¿El calor de aquí resulta del frío de allá? Mira qué hace con los dos lugares.'),
      ], 'Cuatro familias, cuatro trabajos. Mira.'),
      12: {
        antes: [{ elige: '«Entrenó poco; ___, ganó la carrera.» ¿Qué conector va en el hueco?', opciones: [
          no('por eso', 'Con «por eso» diría que ganó gracias a entrenar poco. ¿Eso tiene lógica?'),
          no('además', '«Además» suma algo del mismo lado. Aquí hay una sorpresa: ¿qué se esperaba?'),
          si('sin embargo'),
        ], bien: 'Mira los cuatro pasos para no adivinar.' }],
        despues: [{ vamos: 12, otra: 'Es como armar un rompecabezas: primero miras la forma del hueco (la relación) y solo después buscas la ficha (el conector) que encaja.' }],
      },
      13: { pistas: ['Para cada oración, di primero si las ideas chocan, si una resulta de la otra o si una explica por qué.', 'Tener sed lleva a tomar agua; la llave seca choca con querer agua. Busca el conector de cada relación.'] },
      14: q('«Pintaron la casa **ya que** estaba muy vieja.» ¿Qué marca «ya que»?', [
        no('Consecuencia', 'Pregunta: ¿por qué la pintaron? ¿Qué te contesta lo que sigue a «ya que»?'),
        si('Causa'),
        no('Contraste', 'Un contraste pone dos cosas que chocan. ¿Pintar y estar vieja chocan?'),
      ], 'Ahora al revés: la oración ya está completa. Mira.'),
      16: q('«Hay deportes de equipo, **por ejemplo**, el fútbol.» ¿Qué trae «por ejemplo»?', [
        no('Un orden de pasos', 'Ordenar sería «primero, luego, al final». ¿El fútbol es un paso?'),
        si('Un caso de lo que se acaba de decir'),
        no('Una consecuencia', '¿El fútbol resulta de que existan deportes de equipo? ¿O es uno de ellos?'),
      ], 'Unos traen casos y otros ordenan. Mira.'),
      18: q('Un texto empieza con «hoy la calle está pavimentada» y luego dice «hace veinte años era de barro». ¿Qué pasó primero?', [
        no('El pavimento, porque se cuenta primero', 'El orden en que se cuenta no siempre es el orden en que pasó. ¿Qué dice «hace veinte años»?'),
        si('El barro'),
        no('No se puede saber', 'Las palabras de tiempo te lo dicen. Busca «hoy» y «hace veinte años».'),
      ], 'Las palabras de tiempo arman la línea. Mira.'),
      20: q('Un texto revuelto trae: «En segundo lugar…», «En resumen…», «En primer lugar…». ¿Cuál va de último?', [
        no('«En segundo lugar»', 'Después de una segunda razón todavía puede venir algo que recoja todo. ¿Cuál lo recoge?'),
        si('«En resumen»'),
        no('«En primer lugar»', '«Primer lugar» abre la lista de razones. ¿Abrir va al final?'),
      ], 'Hay un orden muy común. Mira.'),
      21: { antes: [{ solo: 'cero', di: 'La presentación no suele traer conector: solo dice de qué se va a hablar. Ubícala primero y el resto se ordena con sus señales.' }] },
      22: q('«**Aunque** el camino era largo, llegamos a tiempo.» ¿Qué es lo que de verdad quiere decir quien escribe?', [
        no('Que el camino era largo', 'Eso lo reconoce, sí. Pero ¿es lo que más le importa contar?'),
        si('Que llegaron a tiempo'),
        no('Que el camino era corto', 'El texto dice que era largo. Nadie lo niega: ¿qué pesa más en la oración?'),
      ], 'Con «aunque», lo importante está en la otra parte. Mira.'),
      24: q('Frase falsa: «**Nadie** se molesta con la feria». ¿Qué basta para tumbarla?', [
        no('Que a muchos les guste la feria', 'Que a muchos les guste no dice nada de los que se molestan. ¿Qué tendrías que encontrar?'),
        si('Encontrar a una sola persona que sí se moleste'),
        no('Que el texto diga que la feria es grande', 'El tamaño no tiene que ver con molestarse. Busca algo que hable de quejas.'),
      ], '«Nadie» y «solo» caen con un caso en contra. Mira.'),
      26: q('Un párrafo empieza con «**Sin embargo**, el ruido de la feria…». ¿Qué crees que hace ese párrafo?', [
        no('Presenta el tema', 'Para presentar no hace falta oponerse a nada. ¿Qué anuncia «sin embargo»?'),
        no('Suma un beneficio', 'Sumar sería «además». ¿El ruido suena a beneficio?'),
        si('Muestra el lado malo'),
      ], 'El conector de cada párrafo dice su oficio. Mira.'),
      28: q('«Estudió toda la noche, ___ se durmió en clase.» Si pones «pero» o «por eso», ¿cambia lo que se entiende?', [
        no('No: los dos dicen casi lo mismo', 'Con «pero», dormirse choca con el esfuerzo. Con «por eso», es su resultado. ¿Es lo mismo?'),
        si('Sí: uno opone y el otro da el resultado'),
        no('Solo cambia el sonido', 'El conector no es adorno: decide cómo se relacionan las ideas.'),
      ], 'Mira los errores más comunes.'),
      30: q('En el examen: «El bus es popular; ___, de noche casi nadie lo toma». Antes de ver las opciones, ¿qué haces?', [
        no('Elijo el conector que más suene', 'Elegir por el sonido es uno de los errores. ¿Qué te conviene decir antes de mirar?'),
        si('Digo si la segunda idea suma, opone o resulta'),
        no('Busco el conector más largo', 'El largo no dice nada. La relación entre las ideas es la que decide.'),
      ], 'Mira cómo caen las opciones.'),
    },
    final: { elige: 'Para cerrar: «El río creció ___ evacuaron el barrio. Aunque fue difícil, nadie salió herido». ¿Qué es lo correcto?', opciones: [
      no('En el hueco va «porque» y lo importante es que fue difícil', 'Evacuar no es la causa de que el río crezca. Y con «aunque», ¿qué parte pesa más?'),
      si('En el hueco va «así que» y lo importante es que nadie salió herido'),
      no('En el hueco va «sin embargo» y lo importante es el río', 'Evacuar por una creciente no es una sorpresa. ¿Choca o resulta?'),
    ], bien: 'Causa, consecuencia, oposición y lo que pesa tras «aunque»: ya sigues los puentes de un texto.' },
    nota: 'Las familias de conectores son una guía. Algunos conectores cambian de trabajo según la oración, por eso siempre se prueban dentro de ella.',
  };
})();
