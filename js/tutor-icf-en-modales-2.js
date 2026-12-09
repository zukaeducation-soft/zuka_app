// Clase con tutor de icf-en-modales-2 (if con will, won't y might en un paseo al lago).
// Los errores son los de un hispanohablante: «if it will rain», «she will goes», confundir «won't» con «want».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-2'] = {
    saludo: 'Hoy vas a planear un paseo al lago en inglés: **qué pasa si** llueve, si hay sol o si alguien llega tarde. Antes de cada explicación, tú adivinas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«The bus will leave at seven.» ¿Qué hace el bus a las siete?', [
        no('Llega', 'Llegar es otra palabra del paseo. «Leave» es lo contrario: el bus se va.'),
        si('Sale'),
        no('Espera', 'Esperar es «wait». «Leave» es cuando el bus arranca del colegio.'),
      ], 'Las palabras del viaje.'),
      1: q('«The turtle is shy.» ¿Cómo es la tortuga?', [
        no('Brillante', '«Shy» suena a «shine», pero no lo es. Piensa en un animal que esconde la cabeza.'),
        si('Tímida'),
        no('Rápida', 'Una tortuga no es famosa por eso. Y mira qué hace cuando alguien se acerca.'),
      ], 'El clima y la naturaleza del paseo.'),
      3: q('A mediodía todos comen. ¿Cómo se dice mediodía?', [
        no('Night', '«Night» es la noche. Busca la hora del almuerzo.'),
        si('Noon'),
        no('Now', '«Now» es ahora, a cualquier hora. Mediodía es una hora fija.'),
      ], 'Comer, contar historias y volver.'),
      4: q('«I am hungry, I will eat later.» ¿Cuándo va a comer?', [
        no('Ya mismo', 'Fíjate en «later»: ¿suena a ahora o a dentro de un rato?'),
        si('Más tarde'),
        no('Ayer', 'Con «will» se habla de lo que viene, no de lo que pasó.'),
      ], 'Lo que le pasa a la gente.'),
      6: q('«Suena la alarma y te despiertas.» ¿Cuál es la causa?', [
        no('Que te despiertas', 'Eso pasa después, por culpa de algo. ¿Qué lo provocó?'),
        si('Que suena la alarma'),
        no('Las dos son causas', 'Una trae a la otra. ¿Cuál pasa primero?'),
      ], 'Causa y efecto, en inglés.'),
      8: q('¿Qué crees que quiere decir «if» en «If it is hot, we will open the windows»?', [
        no('Y', 'Si fuera «y», abrirías las ventanas pase lo que pase. ¿Las abres siempre?'),
        si('Si (la condición)'),
        no('Porque', '«Porque» da una razón que ya pasó. Aquí todavía no se sabe si hará calor.'),
      ], 'La condición va primero.'),
      10: q('¿Cómo dirías «si olvidas la planta, no crecerá»?', [
        no('If you forget it, it want grow', 'Ojo: «want» es querer. La planta no está queriendo. Buscas la negación del futuro.'),
        si('If you forget it, it won\'t grow'),
        no('If you will forget it, it won\'t grow', 'En español decimos «si olvidas», en presente. En inglés también: junto al «if» no va el futuro.'),
      ], 'Mira el resultado con will y won\'t.'),
      12: q('El cielo está gris y nadie sabe si va a llover. ¿Qué dirías?', [
        no('It will rain', 'Con «will» suenas seguro. ¿Lo estás?'),
        no('It won\'t rain', 'Eso dice que seguro no lloverá. Pero el cielo está gris...'),
        si('It might rain'),
      ], 'Tres grados de seguridad.'),
      14: q('Regla: «If it is dark, the light will turn on». Quieres que se prenda la luz. ¿Qué tiene que pasar?', [
        no('Que haga frío', 'El frío trae otro resultado. Mira qué condición va pegada a la luz.'),
        si('Que esté oscuro'),
        no('Nada: la luz se prende sola siempre', 'Si fuera siempre, no haría falta el «if». ¿Qué pide la condición?'),
      ], 'Busca la causa que trae el resultado.'),
      16: q('Una oración con «if» tiene dos mitades. ¿Dónde va la coma cuando el «if» va primero?', [
        no('Antes del «if»', 'El «if» abre la oración: no hay nada antes que separar.'),
        si('Al final de la condición'),
        no('No lleva coma', 'Cuando la condición va primero, algo separa las dos mitades. ¿Dónde termina la primera?'),
      ], 'Las dos mitades encajan.'),
      18: q('«If he ___ hard, he will win.» ¿Qué va?', [
        no('will work', 'En español: «si él trabaja duro», en presente. El futuro ya está en la otra mitad.'),
        no('work', 'Casi. Pero «he» es una sola persona: ¿qué le falta al verbo en presente?'),
        si('works'),
      ], 'Revisa cada pedazo.'),
      19: q('«If you hurry, you won\'t be late.» ¿Qué quiere decir «hurry»?', [
        no('Herir', '«Hurry» se parece a «hurt», que es doler. Aquí hablan de no llegar tarde. ¿Qué haces cuando vas tarde?'),
        si('Apurarse'),
        no('Esperar', 'Si esperas, llegas más tarde. Busca lo contrario.'),
      ], 'Palabras para oraciones con if.'),
      21: {
        antes: [{ elige: 'El horario dice que el bus sale a las siete. ¿Qué palabra usas?', opciones: [
          no('Might', 'Might deja la duda. ¿Un horario fijo deja dudas?'),
          si('Will'),
          no('Won\'t', 'Eso dice que no saldrá. Pero el horario dice lo contrario.'),
        ], bien: 'Las pistas dicen cuánto de seguro es algo.' }],
        despues: [{ vamos: 21, otra: 'Piensa en el pronóstico del clima: «seguro hay sol», «quizá llueva» o «imposible que nieve en la costa». Cada uno es una de las tres palabras.' }],
      },
      23: {
        antes: [{ elige: 'Primera: «If I plant a seed, a tree will grow.» ¿Con qué empieza la que sigue en la cadena?', opciones: [
          no('If I plant a seed', 'Eso es repetir la primera. La siguiente arranca donde la anterior terminó.'),
          si('If the tree grows'),
          no('If the birds sing', 'Las aves vienen más adelante. ¿Qué fue lo último que pasó en la primera?'),
        ], bien: 'Mira cómo se encadenan.' }],
        despues: [{ vamos: 23, otra: 'Es como fichas de dominó: el número del final de una ficha tiene que ser el del comienzo de la siguiente.' }],
      },
      24: q('«If I miss the bus, I will walk.» ¿Qué quiere decir «miss the bus»?', [
        no('Extrañar el bus', '«Miss» sí puede ser extrañar, pero con un bus... ¿qué te pasa si llegas tarde al paradero?'),
        si('Perder el bus'),
        no('Subirse al bus', 'Si te subes, no tendrías que caminar. ¿Por qué caminas?'),
      ], 'Palabras de la mañana.'),
      26: q('«I will go if she calls.» ¿Cuál es la condición?', [
        no('I will go', 'Eso es lo que pasará. La condición es lo que tiene que pasar antes.'),
        si('If she calls'),
        no('No tiene condición porque el if no va primero', 'El «if» puede ir en la mitad. Lo que va pegado a él sigue siendo la condición.'),
      ], 'El if puede ir al comienzo o en la mitad.'),
      28: q('«If the bell ___, we will go out.» El hueco está junto al «if». ¿Qué va?', [
        no('will ring', 'La mitad con «if» no lleva futuro. ¿Cómo lo dirías en español? «Si el timbre...»'),
        si('rings'),
        no('ring', 'El timbre es una sola cosa. ¿Qué le falta al verbo?'),
      ], 'Primero mira en qué mitad está el hueco.'),
      29: q('«If you practise, you will play better.» ¿Qué gana quien practica?', [
        no('Jugar peor', 'Practicar no empeora. Mira la palabra «better».'),
        si('Jugar mejor'),
        no('Jugar más tiempo', 'No dice cuánto tiempo. «Better» habla de qué tan bien.'),
      ], 'Más palabras para las oraciones.'),
      31: q('¿Cuál está bien escrita?', [
        no('She might goes', 'Después de «might» el verbo va sin cambios, aunque sea «she».'),
        no('If it will rain, we will stay', 'Esa mitad con «if» tiene un futuro de más.'),
        si('We won\'t forget'),
      ], 'Errores que se repiten con if.'),
      33: q('«If you arrive late, the film will start without you.» ¿Qué se deduce?', [
        no('Que la película es de miedo', 'No hay ni una pista sobre el tipo de película.'),
        si('Que conviene llegar a tiempo'),
        no('Que no te dejan entrar', 'El texto dice que la película empieza, no que te cierren la puerta.'),
      ], 'Una condición puede esconder un consejo.'),
      34: { antes: [{ solo: 'cero', di: 'Para deducir, pregúntate **por qué** se haría así. Si cambian el partido a un sitio cuando llueve, ¿qué tiene ese sitio?' }] },
      35: q('Aviso: «If you lose your ticket, you will pay again». ¿Qué frase dice lo mismo?', [
        no('You won\'t pay if you lose your ticket', 'Cambió el resultado. ¿El aviso dice que no pagas?'),
        no('You will get a free ticket', 'Nada en el aviso regala tiquetes. Compara condición y resultado.'),
        si('If your ticket is lost, you have to pay again'),
      ], 'Compara la condición y el resultado.'),
      36: { pistas: ['El hueco está en la mitad sin «if».', 'Volver mañana es algo que pasará: ¿qué palabra anuncia el futuro?'] },
    },
    final: { elige: 'Para cerrar: «If it ___ sunny tomorrow, we ___ swim in the lake.» ¿Qué va?', opciones: [
      no('will be / swim', 'Los tiempos quedaron al revés: el futuro va en el resultado, no junto al «if».'),
      si('is / will'),
      no('is / might swims', 'La primera mitad está bien, pero después de «might» el verbo no lleva -s.'),
    ], bien: 'Condición, resultado y qué tan seguro: ya planeas cualquier paseo.' },
    nota: 'Solo se trabaja el «if» de lo posible (primer condicional). Hay otros usos de «if» que no entran en esta lección.',
  };
})();
