// Gimnasio de Sociales del Preicfes, mundo constitucion, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-lc-comparar.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  // ----------------------------------------------------------------------------- estado-1 · el pozo de Las Brisas
  reto('estado-1', ['icf-sc-constitucion-2'], 2, 'El pozo de Las Brisas', 'De quién es el derecho',
    'En la vereda Las Brisas, el único pozo de agua se contamina y aparecen varios reclamos. Cada uno pide su herramienta.', [
      ['¿Qué pasó?', 'Antes de reclamar, entiende la cadena: qué causó qué.', 'sc-causa',
        'Arma la cadena del pozo: cada eslabón provoca el siguiente. Sobra una ficha.', { modo: 'cadena', fija: [0],
          cadena: ['Una curtiembre empieza a botar químicos cerca del pozo', 'El agua del pozo se contamina', 'Varias familias se enferman', 'La comunidad decide reclamar ante las autoridades'],
          trampas: ['Ese año la vereda estrenó la cancha de fútbol'] },
        'La curtiembre contamina el pozo, el agua contaminada enferma a las familias y eso las lleva a reclamar. La cancha nueva no tiene que ver con el agua.',
        ['Empieza por lo que llegó a la vereda y cambió el agua.', 'Pregúntate si la cancha pudo enfermar a alguien.'],
        'Ordenar los hechos ayuda a saber qué se reclama y contra quién.'],
      ['Cada reclamo, su herramienta', 'La pregunta clave: ¿el derecho es de una persona o de todos?', 'sc-puerta',
        'Lleva cada reclamo de Las Brisas a la herramienta que le sirve.', {
          puertas: [{ t: 'Derecho de petición', sub: 'pedir y recibir respuesta' }, { t: 'Acción de tutela', sub: 'derecho fundamental de alguien' }, { t: 'Acción popular', sub: 'derecho de todos' }, { t: 'Acción de cumplimiento', sub: 'que se cumpla una norma' }],
          casos: [{ nombre: 'La junta', t: 'Quiere saber si la curtiembre tiene licencia ambiental.', p: 0, persona: { pelo: 'corto', ropa: 't' } },
            { nombre: 'Toda la vereda', t: 'Pide que se descontamine el pozo, que es de todos.', p: 2, persona: { pelo: 'canas', ropa: 'p' } },
            { nombre: 'Don Ramiro', t: 'Su hija está grave y el puesto de salud se niega a atenderla.', p: 1, persona: { pelo: 'corto', ropa: 'c', cara: 'triste', piel: 1 } },
            { nombre: 'La maestra', t: 'Un decreto ordena llevar carrotanques a las escuelas sin agua y nadie lo cumple.', p: 3, persona: { pelo: 'largo', ropa: 'l', piel: 2 } }] },
        'La información sobre la licencia es un derecho de petición; el pozo es de todos, acción popular; la salud de la niña, tutela; y un decreto que nadie cumple, acción de cumplimiento.',
        ['Separa los reclamos de toda la vereda de los de una sola persona.', 'Si ya existe una norma que nadie cumple, la herramienta es otra.'],
        'La misma situación puede producir varios reclamos, y cada uno tiene su herramienta.'],
      ['La tutela de la niña', 'Ahora sigue un solo caso hasta el final.', 'sc-camino',
        'Ordena lo que pasa con la tutela de la hija de don Ramiro. Sobra una estación.', {
          titulo: 'La tutela de don Ramiro', pasos: ['El puesto de salud se niega a atender a la niña', 'Don Ramiro presenta una tutela sin abogado', 'El juez decide en un máximo de diez días', 'El juez ordena atenderla de inmediato'],
          extra: ['Don Ramiro espera un año a que el concejo vote'] },
        'Primero la negativa, luego la tutela sin abogado, el juez decide en diez días y ordena la atención. La tutela es rápida: no espera votaciones del concejo.',
        ['Empieza por el derecho vulnerado.', 'Recuerda cuánto tiempo tiene el juez para fallar una tutela.'],
        'La tutela existe para proteger rápido un derecho fundamental: por eso tiene un plazo tan corto.'],
    ], 'La curtiembre contaminó el pozo: petición para la licencia, acción popular para el pozo, tutela para la niña y cumplimiento para el decreto.',
    'Antes de escoger la herramienta, pregunta de quién es el derecho y qué se quiere: información, protección o que se cumpla una norma.');

  // ----------------------------------------------------------------------------- estado-2 · quién hace qué
  reto('estado-2', ['icf-sc-constitucion-1'], 3, 'Quién hace qué', 'El verbo dice la rama',
    'En el caso del pozo aparecen muchas autoridades. Ubícalas, escucha lo que dicen y descubre a qué parte del Estado pertenece cada una.', [
      ['¿Dónde despachan?', 'Cada autoridad ejecutiva manda en un territorio: la Nación, un departamento o un municipio.', 'sc-ubica',
        'Las Brisas queda en Cundinamarca. Suelta cada autoridad donde despacha. Una no es de Colombia.', { base: 'colombia', caja: ['CO-CUN', 'CO-BOY', 'CO-TOL', 'CO-MET'],
          fichas: [{ t: 'Gobernador de Cundinamarca', a: 'CO-CUN' }, { t: 'Presidente de la República', a: 'CO-DC' }, { t: 'Gobernadora del Tolima', a: 'CO-TOL' }],
          extra: [{ t: 'Presidente de Venezuela' }], capas: { capitales: true } },
        'El gobernador despacha en Cundinamarca, el presidente en Bogotá, el Distrito Capital, y la gobernadora en el Tolima, que es el vecino del occidente. El presidente de Venezuela no gobierna en Colombia.',
        ['Bogotá es un distrito aparte, rodeado por Cundinamarca.', 'El Tolima queda al occidente de Cundinamarca, al otro lado del río Magdalena.'],
        'La rama ejecutiva tiene un jefe en cada nivel: presidente, gobernadores y alcaldes.'],
      ['¿Quién habla?', 'Escucha el verbo: pedir, ejecutar, aprobar, juzgar o vigilar.', 'sc-actores',
        'Cuatro autoridades hablan del pozo. ¿Quién dijo cada frase?', { modo: 'intereses', lugar: 'oficina',
          actores: [{ nombre: 'Alcalde', rol: 'rama ejecutiva', persona: { ropa: 'a', pelo: 'corto' } }, { nombre: 'Jueza', rol: 'rama judicial', persona: { ropa: 'a', pelo: 'largo', piel: 1 } },
            { nombre: 'Procurador', rol: 'órgano de control', persona: { ropa: 'a', pelo: 'canas', gafas: true } }, { nombre: 'Concejal', rol: 'corporación del municipio', persona: { ropa: 'l', pelo: 'corto', piel: 2 } }],
          frases: [{ t: 'Mañana llegan los carrotanques que contraté para la vereda.', de: 0 }, { t: 'Ordeno a la curtiembre suspender los vertimientos mientras decido.', de: 1 },
            { t: 'Investigaré si algún funcionario dio el permiso sin revisar.', de: 2 }, { t: 'Votaré el acuerdo que protege la zona del pozo.', de: 3 }] },
        'El alcalde ejecuta (contrata), la jueza decide sobre derechos, el procurador investiga a los funcionarios y el concejal vota las normas del municipio.',
        ['Contratar y repartir es gobernar.', 'Investigar a un funcionario no es lo mismo que juzgar un conflicto entre vecinos y empresas.'],
        'En un caso real aparecen todas las ramas y los órganos de control, cada uno con su verbo.'],
      ['El mapa del poder', 'Ahora ordena todo el Estado que apareció en el caso.', 'sc-poder',
        'Lleva cada entidad del caso a su rama o a su órgano.', { modo: 'ramas', fichas: [
          { t: 'Congreso, que hizo la ley ambiental', sala: 0 }, { t: 'Ministerio de Ambiente', sala: 1 }, { t: 'Gobernación de Cundinamarca', sala: 1 },
          { t: 'Juzgado que falló la acción popular', sala: 2 }, { t: 'Procuraduría', sala: 3 }, { t: 'Contraloría', sala: 3 }] },
        'La ley la hizo el Congreso; el ministerio y la gobernación ejecutan; el juzgado juzga; Procuraduría y Contraloría vigilan a los funcionarios y el gasto.',
        ['Fíjate en el verbo de cada entidad, no en su tamaño.', 'Hay dos que no hacen ni juzgan: vigilan a los demás.'],
        'Legislar, ejecutar y juzgar están separados; los órganos de control vigilan a todos.'],
    ], 'Autoridades en la Nación, Cundinamarca y el Tolima; el alcalde ejecuta, la jueza juzga, el procurador vigila y el concejal vota.',
    'Para saber a qué parte del Estado pertenece una autoridad, mira lo que hace: el verbo dice la rama.');
}
