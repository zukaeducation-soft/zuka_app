// Gimnasio de Lectura Crítica del Preicfes, mundo literal, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const CABLE = {
    forma: 'periodico', titulo: 'El cable aéreo cumple un año en la loma',
    ficha: { medio: 'El Diario del Valle', fecha: 'Sábado 5 de abril', ciudad: 'Cali', seccion: 'Ciudad', bajada: 'Los vecinos de la ladera cuentan cómo les cambió el día.' },
    partes: [
      'Hace un año empezó a funcionar el cable aéreo que une la parte alta de la loma con el centro.',
      'Antes, subir a pie o en bus tomaba casi una hora; hoy, el viaje en cabina dura doce minutos.',
      '«Ahora llego a clase sin sudar y sin tener que salir a las cinco de la mañana», cuenta Brayan, estudiante de grado once.',
      'Según la empresa de transporte, cada día lo usan unas veinte mil personas.',
      'Algunos comerciantes de la parte baja dicen que venden menos, porque la gente ya no camina por sus calles.',
    ],
  };
  reto('texto-1', ['icf-lc-literal-1'], 2, 'El cable de la loma', 'Idea, prueba, voces y deducción',
    'Una noticia corta sobre un cable aéreo. Di de qué trata, prueba un dato, reconoce quién habla y deduce sin inventar.', [
      ['El titular justo', 'El titular dice el tema y lo que pasa con él, sin prometer de más.', 'lc-titular', 'Arma el titular de la noticia. Sobran fichas.',
        { doc: CABLE, casillas: ['Tema', 'Qué se dice'], answer: ['El cable aéreo de la loma', 'acorta el viaje de miles de vecinos'], extra: ['Los comerciantes', 'acabó con el comercio del centro'], detalles: ['Los comerciantes'] },
        'La noticia trata del cable y de cuánto tiempo ahorran quienes lo usan. Los comerciantes son una parte y «acabó con el comercio» exagera.',
        ['Busca de qué hablan casi todas las oraciones.', 'Desconfía de las fichas que agrandan lo que dice una sola oración.'], 'Un titular cubre todo sin exagerar.'],
      ['La prueba del tiempo', 'Un dato se prueba con las oraciones que lo dicen, no con las que lo suponen.', 'lc-evidencia', 'Toca las oraciones que **prueban** que el cable ahorra tiempo.',
        { doc: CABLE, afirmacion: 'El cable ahorra tiempo a quienes viven en la loma.', prueban: ['dura doce minutos', 'sin tener que salir a las cinco'] },
        'Una oración compara una hora con doce minutos y Brayan cuenta que ya no sale a las cinco. Las veinte mil personas dicen cuántos lo usan, no cuánto tardan.',
        ['Busca comparaciones de tiempo: antes y ahora.', 'Una voz también puede probar algo si cuenta un hecho.'], 'Antes una hora; hoy doce minutos.'],
      ['Las voces', 'Las comillas, «según» y «dicen que» muestran de quién es cada idea.', 'lc-voces', '¿Quién sostiene cada frase?',
        { doc: CABLE, voces: [{ nombre: 'Brayan', rol: 'estudiante' }, { nombre: 'La empresa', rol: 'transporte' }, { nombre: 'Los comerciantes', rol: 'parte baja' }, { nombre: 'El periodista', rol: 'quien escribe' }],
          citas: [{ t: 'Ahora llego a clase sin sudar.', de: 0 }, { t: 'Cada día lo usan unas veinte mil personas.', de: 1 }, { t: 'Venden menos porque la gente ya no camina por sus calles.', de: 2 }, { t: 'Hace un año empezó a funcionar el cable aéreo.', de: 3 }] },
        'Las comillas son de Brayan; «según la empresa» presenta la cifra; «dicen que» presenta la queja de los comerciantes, y lo que no tiene dueño es del periodista.',
        ['Busca la marca que acompaña cada idea: comillas, «según» o «dicen que».', 'Lo que no tiene marca lo afirma quien escribe.'], 'Cada idea tiene su dueño.'],
      ['Lo que se deduce', 'Se deduce lo que sale de juntar dos oraciones; lo que el texto no dice no se deduce.', 'lc-detective', 'Marca las pistas y elige lo que **se puede deducir**.',
        { doc: CABLE, pistas: ['venden menos, porque la gente ya no camina', 'lo usan unas veinte mil personas'],
          conclusiones: ['El cable cambió por dónde pasa la gente del barrio.', 'El cable es el transporte más barato de la ciudad.', 'Nadie usa ya el bus en la loma.'], answer: 0,
          porque: { 1: 'El texto no habla del precio.', 2: 'Exagera: nada dice que el bus se quedara vacío.' } },
        'Si veinte mil personas toman el cable y en la parte baja ya no se camina, la gente cambió su camino. El precio no aparece y «nadie» exagera.',
        ['Junta la queja de los comerciantes con la cifra de usuarios.', 'Descarta lo que el texto no menciona y lo que dice «nadie» o «todos».'], 'Deducir es juntar, no inventar.'],
    ],
    'El cable acorta el viaje de miles de vecinos; cada idea tiene su voz y se deduce solo lo que sale de juntar oraciones.', 'Primero el titular, luego la prueba, después las voces y al final la deducción.');

  const AVISO = {
    forma: 'correo', titulo: 'Mantenimiento del cable',
    ficha: { de: 'Atención al usuario · Cable de la Loma', para: 'Usuarios inscritos', asunto: 'Mantenimiento del domingo', fecha: 'Miércoles, 16:00', firma: 'Equipo de atención al usuario' },
    partes: [
      'Apreciado usuario:',
      'El domingo 13 el cable no funcionará entre las 6 y las 10 de la mañana, [[porque]] vamos a revisar los cables y las poleas. Esa revisión se hace dos veces al año.',
      'Durante esas horas habrá buses gratis (con salida cada diez minutos) desde la estación alta. [[Sin embargo]], el viaje en bus tomará más tiempo, [[así que]] le recomendamos salir temprano.',
      'Si tiene una tarjeta con saldo vencido, puede renovarla en la taquilla: allí le darán una nueva sin costo.',
      'Gracias por su paciencia.',
    ],
  };
  reto('texto-2', ['icf-lc-literal-2'], 3, 'Las palabras del cable', 'Probar y tirar el hilo',
    'El cable manda un correo a sus usuarios. Entiende cada palabra, sigue sus referencias, sus conectores y sus signos.', [
      ['Probar la palabra', 'El sentido de una palabra se prueba dentro de su oración.', 'lc-lupa', '¿Qué quiere decir «renovarla» en este correo?',
        { doc: AVISO, frase: 'Si tiene una tarjeta con saldo vencido, puede renovarla en la taquilla: allí le darán una nueva sin costo.', palabra: 'renovarla',
          opciones: ['cambiarla por una nueva', 'romperla y botarla', 'prestarla a otra persona'], answer: 0 },
        'Después de los dos puntos lo explica: en la taquilla le dan una tarjeta nueva. Renovar es cambiar la vieja por otra.',
        ['Lee lo que viene después de los dos puntos.', 'Pon cada opción en el lugar de la palabra y mira si la oración sigue teniendo sentido.'], 'Renovar = cambiar por una nueva.'],
      ['Tirar el hilo', 'Las palabras que apuntan se entienden buscando hacia atrás.', 'lc-voces', '¿A qué apunta cada palabra en negrilla?',
        { doc: AVISO, voces: [{ nombre: 'la revisión', rol: 'el trabajo' }, { nombre: 'la tarjeta', rol: 'objeto' }, { nombre: 'la taquilla', rol: 'lugar' }, { nombre: 'de 6 a 10 de la mañana', rol: 'tiempo' }],
          citas: [{ t: '«Se **hace** dos veces al año.» ¿Qué se hace?', de: 0 }, { t: '«Puede **renovarla**.» ¿Renovar qué?', de: 1 }, { t: '«**Allí** le darán una nueva.»', de: 2 }, { t: '«Durante **esas horas** habrá buses gratis.»', de: 3 }] },
        'Lo que se hace dos veces al año es la revisión; lo que se renueva es la tarjeta; «allí» es la taquilla, y «esas horas» son las del cierre, de 6 a 10.',
        ['Para cada palabra, lee la oración anterior.', '«Allí» señala un lugar; «esas horas», un tiempo ya nombrado.'], 'Cada hilo lleva a algo ya dicho.'],
      ['Las bisagras', 'El conector dice qué hace la segunda idea.', 'lc-puente', 'Lleva cada conector a su unión. Sobran dos.',
        { doc: AVISO, extra: ['por ejemplo', 'si'] },
        'La revisión es la causa del cierre («porque»); que el bus tarde más choca con que sea gratis («sin embargo»), y salir temprano resulta de eso («así que»).',
        ['Antes de elegir, di si la segunda idea explica, choca o resulta.', 'Hay una causa, un contraste y una consecuencia.'], 'Porque · Sin embargo · así que'],
      ['Los signos', 'Los paréntesis aclaran y los dos puntos anuncian una explicación.', 'lc-esquema', '¿Qué hace cada signo en el correo? Sobra una ficha.',
        { doc: AVISO, casillas: [{ parte: 2, rotulo: 'los paréntesis' }, { parte: 3, rotulo: 'los dos puntos' }], answer: ['aclaran cada cuánto salen los buses', 'anuncian qué pasa en la taquilla'], extra: ['citan a un usuario'] },
        'Los paréntesis dicen cada cuánto salen los buses; los dos puntos anuncian lo que pasará en la taquilla. Nadie más habla en el correo.',
        ['Mira qué queda dentro de los paréntesis y qué viene después de los dos puntos.', 'En un correo de la empresa, ¿alguien más habla?'], 'Paréntesis aclaran; dos puntos explican.'],
    ],
    'Renovar es cambiar por una nueva; cada palabra que apunta lleva a algo ya dicho, y conectores y signos dicen cómo se unen las ideas.', 'Prueba la palabra, tira el hilo, nombra la relación y mira el signo.');
}
