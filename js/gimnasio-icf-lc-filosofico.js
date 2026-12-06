// Gimnasio de Lectura Crítica del Preicfes, mundo filosofico, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const OLVIDO = { forma: 'dialogo', titulo: '¿Es bueno olvidar?',
    ficha: { personajes: ['Mariana', 'Esteban'], lugar: 'El bus del colegio, de regreso a casa.' },
    partes: [
      { quien: 'Esteban', t: 'Ojalá existiera una pastilla para olvidar lo que me da vergüenza. La tomaría hoy mismo.' },
      { quien: 'Mariana', t: '¿Todo lo que te da vergüenza? ¿También el día que te caíste en la izada y aprendiste a reírte de ti?' },
      { quien: 'Esteban', t: 'Bueno, eso no. Solo lo que me duele.' },
      { quien: 'Mariana', t: 'Supongamos que borras lo que te duele. Entonces no sabrías por qué ya no le hablas a quien te hizo daño, y podrías volver a confiar en él.' },
      { quien: 'Esteban', t: 'Entonces olvidar no siempre es bueno.' },
      { quien: 'Mariana', t: 'Yo creo que lo que nos libera no es olvidar, sino recordar sin que duela tanto. Aunque no sé muy bien cómo se hace eso.' },
    ] };

  reto('filo-1', ['icf-lc-filosofico-1'], 2, '¿Es bueno olvidar?', 'Caso imaginado, consecuencia y tesis',
    'Mariana y Esteban discuten en el bus si sería bueno borrar los malos recuerdos. Sigue su razonamiento paso a paso.', [
      ['El experimento mental', '«Supongamos que…» anuncia un caso imaginado que pone a prueba una idea.', 'lc-evidencia', 'Toca la frase en que Mariana imagina un caso para probar la idea de Esteban.',
        { doc: OLVIDO, afirmacion: 'Mariana usa un caso imaginado para poner a prueba la idea de Esteban.', prueban: ['Supongamos que borras lo que te duele'] },
        'Con «Supongamos que borras lo que te duele» imagina qué pasaría si la pastilla existiera, y así muestra un problema.',
        ['Busca el verbo que invita a imaginar.', 'Está al comienzo de la intervención más larga de Mariana.'], 'Supongamos que…'],
      ['Lo que se sigue', 'Un caso imaginado vale por lo que deja ver: pregúntate qué se perdería con la pastilla.', 'lc-detective', 'Marca la pista y elige qué se concluye del caso de Mariana.',
        { doc: OLVIDO, pistas: ['podrías volver a confiar en él'],
          conclusiones: ['Los recuerdos que duelen también nos protegen.', 'Mariana quiere que Esteban no confíe en nadie.', 'Mariana ya probó una pastilla para olvidar.'], answer: 0,
          porque: { 1: 'Habla de no volver a confiar en quien hizo daño, no en todos.', 2: 'La pastilla es imaginaria: nadie la ha probado.' } },
        'Si olvidas quién te hizo daño, puedes volver a confiar en esa persona: el recuerdo doloroso servía para cuidarte.',
        ['Lee lo que pasaría, según Mariana, si se borrara lo que duele.', 'Descarta lo que exagera o lo que nadie dijo.'], 'Recordar también cuida.'],
      ['La tesis', 'La tesis llega después de descartar, con «yo creo».', 'lc-titular', 'Arma con dos fichas la pregunta del diálogo y la respuesta de Mariana.',
        { doc: OLVIDO, rotulo: 'Pregunta y respuesta', casillas: ['La pregunta', 'La respuesta de Mariana'], answer: ['¿es bueno olvidar lo que duele?', 'recordar sin que duela tanto'], extra: ['¿cuánto cuesta la pastilla?', 'olvidarlo todo'] },
        'El diálogo pregunta si conviene olvidar lo que duele; Mariana responde que libera más recordar sin que duela tanto, aunque no sabe cómo.',
        ['Busca la intervención que empieza con «Yo creo».', 'La pregunta no es un dato: nadie habla del precio de nada.'], 'Recordar sin tanto dolor.'],
    ], 'Mariana imagina borrar lo que duele, muestra que esos recuerdos protegen y propone recordar sin tanto dolor.',
    'Un diálogo filosófico prueba una idea con un caso imaginado, saca lo que se sigue y llega a una tesis que reconoce sus límites.');

  const AMIGO = { forma: 'podcast', titulo: '¿Qué es un amigo?',
    ficha: { programa: 'Pensar en la fila', episodio: 'Ep. 9', duracion: '12 min' },
    partes: [
      { min: '00:12', quien: 'Lina', t: 'Tengo cuatrocientos amigos en una red social. ¿Son amigos?' },
      { min: '00:25', quien: 'Noemí', t: 'Depende de qué llamemos amigo. Propongo distinguir al conocido, con quien compartimos un rato, del amigo, a quien le importa cómo estamos.' },
      { min: '01:40', quien: 'Lina', t: 'Pero hay conocidos que me ayudan cuando lo necesito.' },
      { min: '01:52', quien: 'Noemí', t: 'Buena objeción: me obliga a ajustar la idea. No basta con ayudar una vez; un amigo vuelve a preguntar cuando ya pasó la emergencia.' },
      { min: '03:05', quien: 'Lina', t: 'Entonces, ¿cuántos de mis cuatrocientos lo son?' },
      { min: '03:12', quien: 'Noemí', t: 'Haz la prueba: piensa en quién te escribiría si dejaras de publicar un mes.' },
    ] };

  reto('filo-2', ['icf-lc-filosofico-2'], 3, '¿Qué es un amigo?', 'Distinguir, objetar y precisar',
    'En un episodio de pódcast, Lina pregunta si sus cuatrocientos contactos son amigos. Sigue cómo la invitada construye el concepto.', [
      ['La palabra clave', 'Una objeción no es un ataque: es una razón que obliga a revisar la idea.', 'lc-lupa', 'Suelta en la frase lo que quiere decir «objeción».',
        { doc: AMIGO, frase: 'Buena objeción: me obliga a ajustar la idea.', palabra: 'objeción',
          opciones: ['una razón en contra de lo que se dijo', 'una pregunta para cambiar de tema', 'un elogio a la idea'], answer: 0,
          porque: { 1: 'Lina sigue hablando de los amigos, no cambia de tema.', 2: 'No elogia: muestra un caso que la definición no cubría.' } },
        'Lina trae un caso (conocidos que ayudan) que no encaja en la distinción: es una razón en contra que obliga a ajustar.',
        ['Lee lo que dijo Lina justo antes.', 'Piensa por qué Noemí tiene que ajustar su idea después de oírla.'], 'Objeción: una razón en contra.'],
      ['El mapa', 'Cada intervención hace algo con el concepto.', 'lc-esquema', 'Arma el mapa del episodio: ¿qué hace cada intervención?',
        { doc: AMIGO, casillas: [{ parte: 1, rotulo: '00:25' }, { parte: 2, rotulo: '01:40' }, { parte: 3, rotulo: '01:52' }, { parte: 5, rotulo: '03:12' }],
          answer: ['distingue dos conceptos', 'plantea una objeción con un caso', 'precisa el concepto', 'propone una prueba para aplicarlo'], extra: ['cuenta cuántos amigos tiene ella'] },
        'Noemí separa conocido y amigo, Lina objeta con los conocidos que ayudan, Noemí precisa con «vuelve a preguntar» y termina proponiendo una prueba.',
        ['Fíjate en «Propongo distinguir», «Pero», «Buena objeción» y «Haz la prueba».', 'Ninguna intervención habla de los amigos de la invitada.'], 'Distinguir, objetar, precisar, aplicar.'],
      ['Lo que se concluye', 'Une la precisión con la prueba final: ¿qué tienen en común?', 'lc-detective', 'Marca las pistas y elige la conclusión justa.',
        { doc: AMIGO, pistas: ['vuelve a preguntar cuando ya pasó la emergencia', 'quién te escribiría si dejaras de publicar un mes'],
          conclusiones: ['Un amigo se reconoce porque su interés sigue cuando no hay nada que ganar ni que ver.', 'Las redes sociales no sirven para tener amigos.', 'Cuatrocientos amigos es un número normal.'], answer: 0,
          porque: { 1: 'Noemí no dice eso: propone una prueba para distinguir, no descarta las redes.', 2: 'Nadie dice si el número es normal; la pregunta es cuántos lo son.' } },
        'El amigo vuelve después de la emergencia y escribe aunque no publiques: su interés no depende de una ocasión.',
        ['Busca lo que hace un amigo según la precisión y según la prueba.', 'Descarta lo que va más allá de lo que dice Noemí.'], 'El interés que sigue.'],
    ], 'Se distingue conocido de amigo, una objeción obliga a precisar y la prueba final aplica el concepto.',
    'Un concepto se construye distinguiendo, escuchando objeciones y ajustando la idea hasta poder aplicarla.');
}
