// Gimnasio de Lectura Crítica del Preicfes, mundo comparar, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const PARQUE = { forma: 'resenas', titulo: 'Dos miradas al parque nuevo',
    ficha: { textos: [{ titulo: 'Por fin un lugar para todos', autor: 'Paola Restrepo', medio: 'Noticias del barrio', estrellas: 5 }, { titulo: 'Bonito, pero sin sombra', autor: 'Hernando Gil', medio: 'Blog Caminantes', estrellas: 3 }] },
    partes: [
      { lado: 0, t: 'El parque nuevo tiene cancha, gimnasio al aire libre y juegos para niños. Los fines de semana se llena de familias.' },
      { lado: 0, t: 'Las luces son excelentes: por primera vez se puede caminar de noche sin miedo.' },
      { lado: 1, t: 'La iluminación es muy buena y los juegos están bien hechos.' },
      { lado: 1, t: 'Pero sembraron palmas pequeñas y no hay un solo árbol de sombra. A mediodía nadie aguanta el sol.' },
    ] };

  reto('compara-1', ['icf-lc-comparar-1'], 2, 'El parque nuevo', 'Lo común, lo distinto y quién lo dice',
    'Dos reseñas del parque que inauguraron en tu barrio salieron el mismo día. Compáralas antes de contarle a tu familia si vale la pena ir.', [
      ['Lo que comparten', 'Lo común aparece en los dos textos, aunque con otras palabras.', 'lc-evidencia', 'Toca en las dos reseñas las frases que prueban la afirmación.',
        { doc: PARQUE, afirmacion: 'Las dos reseñas elogian la iluminación del parque.', prueban: ['Las luces son excelentes', 'La iluminación es muy buena'] },
        'Paola dice que las luces son excelentes y Hernando, que la iluminación es muy buena: coinciden aunque usen palabras distintas.',
        ['Busca una frase en cada columna.', 'Una habla de «luces» y la otra usa otra palabra para lo mismo.'], 'Las luces, en las dos.'],
      ['La comparación', 'Después de lo común, busca lo que una celebra y la otra lamenta.', 'lc-titular', 'Arma con dos fichas lo que comparten y en qué difieren.',
        { doc: PARQUE, rotulo: 'Dos reseñas, un parque', casillas: ['Lo que comparten', 'En lo que difieren'], answer: ['el parque está bien iluminado', 'si la falta de sombra pesa'], extra: ['la cancha es pequeña', 'a los dos les disgusta'] },
        'Los dos elogian la luz; Hernando se queja del sol y Paola ni lo menciona. Nadie habla del tamaño de la cancha.',
        ['Recuerda lo que encontraste en el paso anterior.', 'Busca el «Pero» de la segunda reseña.'], 'Luz en común, sombra en discusión.'],
      ['Quién lo dice', 'Cada idea tiene dueño: no le atribuyas a uno lo que dijo el otro.', 'lc-voces', 'Lleva cada idea a la reseña que la sostiene.',
        { doc: PARQUE, voces: [{ nombre: 'Paola Restrepo', rol: 'Cinco estrellas' }, { nombre: 'Hernando Gil', rol: 'Tres estrellas' }],
          citas: [{ t: 'Se llena de familias los fines de semana.', de: 0 }, { t: 'A mediodía nadie aguanta el sol.', de: 1 }, { t: 'Ahora se camina de noche sin miedo.', de: 0 }] },
        'Las familias y caminar de noche son de Paola; la queja por el sol es de Hernando.',
        ['Busca cada idea en su columna.', 'La reseña de tres estrellas es la que tiene una queja.'], 'Cada idea con su autor.'],
    ], 'Las dos elogian la luz, difieren en la sombra y cada idea tiene su autor.',
    'Comparar dos textos es encontrar lo común, ver lo que cada uno valora distinto y no confundir quién dijo qué.');

  const WIFI = { forma: 'carta-editor', titulo: 'Wifi gratis en el parque',
    ficha: { medio: 'El Diario de la Ciudad', textos: [{ titulo: 'Wifi para estudiar', firma: 'Sebastián Mora, estudiante' }, { titulo: 'Responde la redacción', firma: 'La redacción' }] },
    partes: [
      { lado: 0, t: 'Señor editor: muchos estudiantes del barrio no tenemos internet en la casa. Propongo poner wifi gratis en el parque, [[porque]] ahí podríamos hacer las tareas.' },
      { lado: 0, t: 'Es una inversión pequeña [[y]] beneficiaría a cientos de familias.' },
      { lado: 1, t: 'Consultamos a la alcaldía: instalar wifi en el parque cuesta lo mismo que dotar una sala de la biblioteca con veinte computadores.' },
      { lado: 1, t: 'La idea es buena; [[sin embargo]], en el parque no hay techo ni enchufes, [[así que]] estudiar allí cuando llueve sería difícil.' },
    ] };

  reto('compara-2', ['icf-lc-comparar-2'], 3, 'Wifi gratis en el parque', 'Cómo responde un texto al otro',
    'Un estudiante escribió al periódico pidiendo wifi gratis en el parque, y el periódico le respondió. Mira cómo se cruzan las dos posturas.', [
      ['El mapa', 'Cada párrafo hace algo: proponer, sumar, informar, conceder.', 'lc-esquema', 'Arma el mapa de la carta y la respuesta.',
        { doc: WIFI, casillas: [{ parte: 0, rotulo: 'Carta, párrafo 1' }, { parte: 1, rotulo: 'Carta, párrafo 2' }, { parte: 2, rotulo: 'Respuesta, párrafo 1' }, { parte: 3, rotulo: 'Respuesta, párrafo 2' }],
          answer: ['propone una solución con una razón', 'suma una ventaja', 'trae un dato de costo', 'concede y señala un problema'], extra: ['ataca al estudiante'] },
        'La carta propone y suma una ventaja; la respuesta trae el costo comparado con la biblioteca y concede que la idea es buena antes de señalar la lluvia.',
        ['Fíjate en «Propongo», «Es una inversión», «Consultamos» y «La idea es buena».', 'Nadie ataca al estudiante.'], 'Proponer, sumar, informar, conceder.'],
      ['Los conectores', 'Los conectores dicen cómo se relacionan las ideas.', 'lc-puente', 'Completa los textos con el conector que une cada idea. Sobran dos.',
        { doc: WIFI, extra: ['por ejemplo', 'antes'] },
        'El parque permitiría hacer las tareas (razón), la ventaja se suma, la respuesta contrasta la idea buena con el problema y la lluvia es la consecuencia.',
        ['En cada hueco pregunta qué relación hay: una razón, algo que se suma, un contraste o un resultado.', 'Ningún hueco anuncia un caso ni habla del tiempo.'], 'Razón, suma, contraste y consecuencia.'],
      ['Lo que propone la respuesta', 'A veces una respuesta no dice «no»: sugiere otro camino con un dato.', 'lc-detective', 'Marca las pistas y elige la conclusión justa sobre la respuesta.',
        { doc: WIFI, pistas: ['no tenemos internet en la casa', 'dotar una sala de la biblioteca con veinte computadores'],
          conclusiones: ['La respuesta no niega la necesidad: sugiere que quizá haya un lugar mejor para atenderla.', 'La respuesta dice que los estudiantes no necesitan internet.', 'La respuesta acusa al estudiante de no querer estudiar.'], answer: 0,
          porque: { 1: 'Empieza diciendo que la idea es buena: acepta la necesidad.', 2: 'No dice nada contra el estudiante.' } },
        'La necesidad es real y la respuesta la acepta, pero al comparar el costo con una sala de biblioteca deja ver otra opción con techo y enchufes.',
        ['Une la necesidad de la carta con el dato de costo de la respuesta.', 'Descarta lo que contradice lo que la respuesta concede.'], 'Otra salida para la misma necesidad.'],
    ], 'La carta propone y suma; la respuesta concede, informa el costo y sugiere otro lugar.',
    'Al cruzar dos posturas, mira qué concede cada una, con qué pruebas responde y qué alternativa deja ver.');
}
