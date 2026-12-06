// Gimnasio de Lectura Crítica del Preicfes, mundo estructura, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const CANCHA = {
    forma: 'blog', titulo: 'Pintamos la cancha del barrio',
    ficha: { blog: 'Desde la esquina', autor: 'Julián Andrade', fecha: 'Lunes 21 de julio', etiquetas: ['barrio', 'deporte'], comentarios: 31, megusta: 356 },
    partes: [
      'Hace dos meses, la cancha del barrio estaba gris, con las líneas borradas y un aro sin malla. Los fines de semana casi nadie jugaba.',
      'Un grupo de amigos decidimos arreglarla. [[Primero]] recogimos plata con una rifa; [[luego]] conseguimos pintura en una ferretería que nos hizo descuento. La dueña nos contó que era la primera vez que unos muchachos le pedían pintura para algo del barrio.',
      'Don Hernando, el presidente de la junta, nos advirtió: «Si la pintan sin permiso, la alcaldía la puede borrar». [[Por eso]] pedimos una autorización antes de empezar.',
      'Nos tomó tres domingos. [[Aunque]] llovió el segundo, terminamos a tiempo para el torneo de vacaciones.',
      'Si en tu barrio hay un lugar olvidado, no esperes a que otro lo arregle: junta a tus amigos y pide permiso.',
    ],
  };
  reto('arma-1', ['icf-lc-estructura-1', 'icf-lc-estructura-2'], 2, 'La cancha que pintamos', 'Oficios, bisagras y voces',
    'Una entrada de blog sobre una cancha que unos amigos pintaron. Di qué hace cada párrafo, cómo se unen sus ideas y quién dice qué.', [
      ['El oficio de cada párrafo', 'Ponle un verbo a cada párrafo: así se ve qué hace en el texto.', 'lc-esquema', '¿Qué hace cada párrafo? Sobra una ficha.',
        { doc: CANCHA, casillas: [{ parte: 0 }, { parte: 1 }, { parte: 2 }, { parte: 3 }, { parte: 4 }],
          answer: ['describe cómo estaba la cancha', 'cuenta los primeros pasos', 'presenta un aviso y lo que hicieron', 'cuenta cómo terminó', 'invita a los lectores'], extra: ['compara con otra ciudad'] },
        'La entrada va del problema a los primeros pasos, al aviso de la junta con su consecuencia, al final del trabajo y a la invitación. No hay otra ciudad.',
        ['Lee el comienzo de cada párrafo: «Hace dos meses», «decidimos arreglarla», «nos advirtió», «Nos tomó» y «Si en tu barrio».', 'El último párrafo le habla al lector: le pide algo.'], 'Problema, pasos, aviso, final e invitación.'],
      ['Las bisagras', 'El conector dice qué hace la segunda idea: ordenar, resultar o chocar.', 'lc-puente', 'Lleva cada conector a su unión. Sobran dos.',
        { doc: CANCHA, extra: ['por ejemplo', 'a menos que'] },
        'La rifa y la pintura van en orden; pedir permiso resulta del aviso de don Hernando, y la lluvia choca con terminar a tiempo, pero no lo impide.',
        ['Antes de mover una ficha, di qué relación hay: pasos en orden, un resultado o un choque.', 'Fíjate en las mayúsculas: dos conectores abren oración.'], 'Primero · luego · Por eso · Aunque'],
      ['Las voces', 'Las comillas y «nos contó» muestran de quién es cada idea.', 'lc-voces', '¿Quién sostiene cada frase?',
        { doc: CANCHA, voces: [{ nombre: 'Julián', rol: 'autor del blog' }, { nombre: 'Don Hernando', rol: 'presidente de la junta' }, { nombre: 'La dueña de la ferretería', rol: 'comerciante' }],
          citas: [{ t: 'Si la pintan sin permiso, la alcaldía la puede borrar.', de: 1 }, { t: 'Era la primera vez que unos muchachos le pedían pintura para algo del barrio.', de: 2 }, { t: 'Junta a tus amigos y pide permiso.', de: 0 }] },
        'El aviso está entre comillas después de «nos advirtió», y es de don Hernando; «nos contó» presenta a la dueña de la ferretería; la invitación final es del autor.',
        ['Busca las comillas y los verbos «advirtió» y «contó».', 'Lo que no tiene marca lo dice quien escribe el blog.'], 'Cada idea tiene su dueño.'],
      ['Por qué pidieron permiso', 'Una causa se encuentra juntando lo que se dijo con lo que se hizo después.', 'lc-detective', 'Marca las pistas: ¿por qué pidieron una autorización?',
        { doc: CANCHA, pistas: ['la alcaldía la puede borrar', 'pedimos una autorización antes de empezar'],
          conclusiones: ['Para que su trabajo no se perdiera.', 'Porque la junta quería cobrarles.', 'Porque la ferretería se lo exigió.'], answer: 0,
          porque: { 1: 'Nadie habla de cobrar.', 2: 'La ferretería les hizo descuento; no les pidió nada.' } },
        'Don Hernando avisa que, sin permiso, la alcaldía puede borrar la cancha; por eso piden la autorización: para no perder el trabajo.',
        ['Lee la oración que va antes de «Por eso».', 'Descarta lo que el texto no menciona.'], 'Del aviso sale la decisión.'],
    ],
    'La entrada describe, cuenta los pasos, presenta un aviso, termina e invita; sus conectores ordenan, dan resultados y chocan, y cada idea tiene su voz.', 'Primero el oficio de cada párrafo, luego las bisagras, después las voces y al final la causa.');

  const SARA = {
    forma: 'entrevista', titulo: 'Sara, la voz de los partidos del recreo',
    ficha: { entrevistado: 'Sara Mejía', cargo: 'Narradora de la emisora escolar, 16 años', autor: 'el periódico escolar', bajada: 'Cada viernes narra los partidos del recreo.' },
    partes: [
      { quien: 'P', t: '¿Cómo empezó a narrar?' },
      { quien: 'R', t: 'En la emisora faltaba alguien para los partidos del recreo y nadie se animaba. Yo levanté la mano. El primer viernes me temblaba la voz como una hoja.' },
      { quien: 'P', t: '¿Qué le dicen sus compañeros?' },
      { quien: 'R', t: 'Unos me dicen que hablo muy rápido. Mi profesor de español, en cambio, dice que narrar es pintar con la voz, y que yo tengo buena mano.' },
      { quien: 'P', t: '¿Cómo se prepara?' },
      { quien: 'R', t: 'El jueves me aprendo los nombres de todos los jugadores y algún dato de cada uno. Grabo mis narraciones y las escucho en el bus para corregir lo que no me gusta.' },
      { quien: 'P', t: '¿Qué quiere ser?' },
      { quien: 'R', t: 'Periodista deportiva. Sé que pocas mujeres narran fútbol en la radio, y por eso mismo quiero hacerlo.' },
    ],
  };
  reto('arma-2', ['icf-lc-estructura-3'], 3, 'La voz del recreo', 'Quién dice, qué imagen y cómo es',
    'Una entrevista con la narradora de la emisora escolar. Reconoce cada voz, traduce una imagen, prueba un dato y deduce cómo es ella.', [
      ['Las voces', 'En una entrevista hablan quien pregunta y quien responde, y dentro de las respuestas, otros.', 'lc-voces', '¿Quién sostiene cada frase?',
        { doc: SARA, voces: [{ nombre: 'Sara', rol: 'narradora' }, { nombre: 'Unos compañeros', rol: 'oyentes' }, { nombre: 'Su profesor', rol: 'español' }, { nombre: 'El periodista', rol: 'pregunta' }],
          citas: [{ t: 'Narrar es pintar con la voz.', de: 2 }, { t: 'Hablas muy rápido.', de: 1 }, { t: 'Grabo mis narraciones y las escucho en el bus.', de: 0 }, { t: '¿Cómo se prepara?', de: 3 }] },
        '«Unos me dicen que» trae a los compañeros; «dice que narrar es pintar», al profesor; lo que hace para prepararse lo cuenta Sara, y la pregunta es del periodista.',
        ['Busca «me dicen que» y «dice que» dentro de las respuestas.', 'Las preguntas son siempre de quien entrevista.'], 'Dentro de una respuesta caben varias voces.'],
      ['La imagen', 'Una comparación se traduce preguntando qué tienen en común las dos cosas.', 'lc-lupa', '¿Qué quiere decir la imagen?',
        { doc: SARA, frase: 'El primer viernes me temblaba la voz como una hoja.', palabra: 'como una hoja',
          opciones: ['estaba muy nerviosa', 'hablaba muy duro', 'leía lo que iba a decir'], answer: 0,
          porque: { 1: 'Una hoja tiembla con el viento: no hace ruido.', 2: 'No se habla de papeles: la hoja es la de un árbol.' } },
        'Una hoja tiembla con cualquier viento; a Sara le temblaba la voz igual, por los nervios del primer día.',
        ['Piensa en cómo se mueve una hoja en un árbol.', 'Recuerda que era su primer viernes y que nadie más se animaba.'], 'Temblar como una hoja = estar muy nerviosa.'],
      ['La prueba', 'Una afirmación sobre alguien se prueba con lo que esa persona hace.', 'lc-evidencia', 'Toca las oraciones que **prueban** que Sara se prepara con cuidado.',
        { doc: SARA, afirmacion: 'Sara se prepara con cuidado para cada narración.', prueban: ['me aprendo los nombres de todos los jugadores', 'las escucho en el bus para corregir'] },
        'Se aprende los nombres y un dato de cada jugador, y escucha sus grabaciones para corregirse. Lo de la voz temblorosa habla del primer día, no de su preparación.',
        ['Ve a la respuesta sobre cómo se prepara.', 'Marca lo que hace antes y después de narrar.'], 'Estudia antes y se corrige después.'],
      ['Cómo es Sara', 'Lo que alguien hace cuando nadie se anima dice cómo es.', 'lc-detective', 'Marca las pistas y elige lo que **se puede deducir** de Sara.',
        { doc: SARA, pistas: ['Yo levanté la mano', 'por eso mismo quiero hacerlo'],
          conclusiones: ['Se atreve a hacer lo que otros no se animan a hacer.', 'Prefiere jugar fútbol antes que narrarlo.', 'Le molesta que la corrijan.'], answer: 0,
          porque: { 1: 'Nunca dice que juegue: quiere narrar.', 2: 'Ella misma se graba para corregirse.' } },
        'Cuando nadie se animaba, levantó la mano; y quiere narrar justamente porque pocas mujeres lo hacen. Nadie dice «es valiente», pero lo que hace lo muestra.',
        ['Mira qué hizo cuando nadie se animaba.', 'Fíjate en por qué quiere ser periodista deportiva.'], 'Deducir es juntar lo que hace.'],
    ],
    'En la entrevista hablan Sara, sus compañeros, su profesor y el periodista; la voz «como una hoja» es nervios, y lo que hace muestra que se prepara y se atreve.', 'Reconoce las voces, traduce la imagen, prueba con lo que hace y deduce sin inventar.');
}
