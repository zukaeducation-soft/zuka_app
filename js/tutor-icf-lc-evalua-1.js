// Clase con tutor de icf-lc-evalua-1 (supuestos, intención del autor, recursos y límites, supuesto frente a premisa).
// Antes de cada explicación, una predicción sobre lo que el texto da por hecho o busca en el lector.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-evalua-1'] = {
    saludo: 'Hoy vas a leer lo que un texto no escribe pero necesita, y para qué fue escrito. Yo pregunto antes y tú lo compruebas en el texto.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Tu mamá te dice: «Lleva sombrilla». Nadie habló del clima. ¿Qué está dando por hecho?', [
        no('Que la sombrilla es bonita', 'Si fuera por bonita, no te diría que la lleves justo hoy. ¿Para qué sirve una sombrilla?'),
        si('Que va a llover'),
        no('Nada: es solo un consejo', 'Todo consejo tiene una razón. Si hiciera un sol seco, ¿tendría sentido decirlo?'),
      ], 'Eso que no se dice tiene nombre. Mira.'),
      2: {
        antes: [{ elige: '«Hay que poner más buses para que la gente deje el carro». ¿Qué necesita ser cierto para que esa idea funcione?', opciones: [
          no('Que los buses son grandes', 'Es cierto, pero si los buses fueran pequeños, ¿la idea se caería?'),
          si('Que si hay más buses, la gente los usará'),
          no('Que la gente deja el carro por gusto', 'Si la gente lo dejara por puro gusto, no harían falta más buses. ¿Ayuda eso a la idea?'),
        ], bien: 'Mira cómo se prueba un supuesto.' }],
        despues: [{ vamos: 2, otra: 'Un supuesto es como la pata escondida de una mesa: no la ves desde arriba, pero si la quitas, todo se viene al piso.' }],
      },
      3: { pistas: ['Niega cada opción en voz alta: «los niños NO…». ¿Con cuál la propuesta ya no sirve?', 'Regalar libros solo sirve si, al tenerlos, los niños hacen algo con ellos.'] },
      4: q('Un texto dice: «Vuelva a mirar su plato antes de botarlo», da un dato de toneladas botadas y habla del abuelo que sembró. ¿Qué busca el autor en ti?', [
        no('Solo informarte cuánta comida se bota', 'El dato está, pero mira la primera frase: le habla a usted y le pide algo.'),
        no('Que sientas lástima por los campesinos', 'La emoción está en una frase. Pero ¿qué quiere que hagas después de sentirla?'),
        si('Que no desperdicies comida'),
      ], 'La intención es del texto completo. Mira.'),
      6: q('Alguien dice: «Mi vecina tomó esa agua y se curó». ¿Qué tanto prueba eso?', [
        no('Que el agua cura a todos', 'Es un solo caso. ¿Basta una vecina para hablar de todo el mundo?'),
        si('Muestra un caso, pero no prueba que funcione siempre'),
        no('Nada: las anécdotas siempre mienten', 'Una anécdota puede ser verdad. El problema no es si es cierta, sino cuánto alcanza.'),
      ], 'Cada recurso tiene su efecto. Mira.'),
      7: { pistas: ['Busca palabras de duda como «quizá», «puede que» o «no sé».', 'La frase que reconoce un límite deja abierta otra explicación.'] },
      8: {
        antes: [{ elige: '«El colegio debe tener psicóloga, porque muchos estudiantes están tristes». ¿Cuál es el supuesto, lo que no está escrito?', opciones: [
          no('Que muchos estudiantes están tristes', 'Vuelve a leer el texto: eso ya está escrito, después de «porque».'),
          si('Que una psicóloga puede ayudar a quien está triste'),
          no('Que las psicólogas ganan poco', 'Eso no hace falta para pedir una psicóloga. Si fuera falso, ¿la idea se caería?'),
        ], bien: 'Mira la diferencia entre lo escrito y lo supuesto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una receta: los ingredientes de la lista son las premisas. Que la estufa prenda nadie lo escribe, pero sin eso no hay comida: ese es el supuesto.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Dos filtros: primero tacha lo que ya está escrito en la frase. Luego niega lo que queda: el supuesto es el que tumba la propuesta.' }] },
      10: q('«Para que los jóvenes lean más, la biblioteca debe prestar libros por celular». ¿Qué da por sentado el autor?', [
        no('Que los jóvenes deben leer más', 'Esa es la meta y ya está escrita. Busca lo que no se dice.'),
        si('Que los jóvenes usan el celular y leerían en él'),
        no('Que todos los jóvenes odian los libros de papel', 'Fíjate en «todos» y «odian». ¿La propuesta necesita algo tan fuerte?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Tacha la opción que ya está en la frase y la que exagera.', 'Vender fruta solo cambia algo si alguien hace una cosa con ella. ¿Cuál?'] },
    },
    final: { elige: 'Para cerrar: «Pongamos música en el comedor y los estudiantes estarán más tranquilos». ¿Qué da por hecho quien lo dice?', opciones: [
      no('Que en el comedor hay estudiantes', 'Es cierto, pero casi está escrito y no es lo que sostiene la idea. ¿Qué tiene que hacer la música?'),
      si('Que la música calma a los estudiantes'),
      no('Que a todos les gusta la misma canción', 'Eso exagera. Niega la opción: ¿la idea necesita que a todos les guste igual?'),
    ], bien: 'Supuesto, intención y recursos: ya lees lo que el texto no dice.' },
    nota: 'Los textos son frases cortas inventadas; en un artículo real los supuestos están más escondidos y puede haber varios.',
  };
})();
