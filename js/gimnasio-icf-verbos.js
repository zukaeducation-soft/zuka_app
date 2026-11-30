// Gimnasio del Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): un reto de Fuerza y
// uno de Élite, con textos cortos nuevos. Va después de gimnasio-icf.js.
{
  const { F } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const COCINA = D('cocina-domingo', 'Sunday kitchen', [
    'My brother cooks every Sunday. Today he is making soup with vegetables.',
    'I am washing the potatoes and the carrots.',
    "Our parents don't cook on Sundays: they rest."]);
  reto('verbos-1', ['icf-en-verbos-1', 'icf-en-verbos-2'], 2, 'La cocina del domingo', 'Ahora y costumbre', 'Un hermano cocina y otro ayuda. Separa lo que hacen hoy de lo que hacen siempre.', [
    ['Las ayudas', 'Mira si el verbo lleva -ing o si es una costumbre.', 'llena-hueco', 'Completa **según el texto**.',
      { doc: COCINA, lineas: [['Today my brother', 'making soup.'], ['I', 'washing the potatoes.'], ['Our parents', 'cook on Sundays.']],
        ...F(['is', 0, '¿Cuál va con una persona y un verbo en -ing?'], ['am', 1, '¿Cuál va solo con «I»?'], ["don't", 2, '¿Cuál niega una costumbre de varios?'], ['are', null, '«Are» pide varias personas y un verbo en -ing.'], ["doesn't", null, '«Doesn\'t» es para una sola persona.']), bien: 'Is y am con -ing; don\'t para negar la costumbre.' },
      'Quedan «my brother is making», «I am washing» y «our parents don\'t cook».', ['Mira si el verbo lleva -ing o si es una costumbre.', 'Los padres son dos personas.'], 'is, am, don\'t'],
    ['El momento', 'Fíjate bien en la forma del verbo.', 'linea-tiempo', '¿Cuándo pasa lo que dice la oración? Arrastra la marca.', { frase: 'My brother is making soup.', meta: 'right now' },
      '«Is making» es presente continuo: pasa ahora, así que va en «right now».', ['Fíjate en «is» y en la terminación del verbo.', 'Esa forma habla del momento presente.'], 'right now']],
    'El hermano cocina cada domingo y hoy está haciendo sopa; los papás descansan.', '-ing dice ahora; el presente simple, costumbre.');

  const CORREO = D('correo-sofia', 'Message from Sofia', [
    'Yesterday I missed the bus. I walked to school and arrived late.',
    'My teacher was kind and did not get angry.',
    'Today I am leaving home early.']);
  reto('verbos-2', ['icf-en-verbos-2', 'icf-en-verbos-3'], 3, 'El correo de Sofia', 'Ayer y hoy', 'Sofia cuenta lo que le pasó. Pon cada verbo en su forma y separa ayer de hoy.', [
    ['Las formas', '«Yesterday» pide pasado; «today» con -ing habla de ahora.', 'pon-verbo', 'Mueve cada perilla hasta la forma que va.',
      { doc: CORREO, filas: [{ antes: 'Yesterday Sofia', topes: ['misses', 'missed', 'missing'], va: 1, despues: 'the bus.' }, { antes: 'Today she', topes: ['is leaving', 'left', 'leaving'], va: 0, despues: 'early.' }],
        mira: ['Es algo que ya pasó: revisa la terminación.', 'Pasa hoy: busca la forma con -ing.'], bien: 'Pasado con -ed y presente con -ing.' },
      'Quedan «Sofia missed the bus» y «she is leaving early».', ['La palabra de tiempo dice la forma.', 'Ayer: -ed. Hoy: is + -ing.'], 'missed, is leaving'],
    ['Ayer u hoy', 'Busca si la forma es de pasado o de presente.', 'genero-o-cita', '¿Pasó **ayer** o pasa **hoy**?',
      { doc: CORREO, rot: ['ayer', 'hoy'], ...F(['I walked to school.', 0, 'Mira la terminación del verbo.'], ['I am leaving early.', 1, 'Mira «am» y la terminación.'], ['My teacher was kind.', 0, '«Was» es pasado.'], ['I arrived late.', 0, 'Mira cómo termina el verbo.']), bien: 'Solo salir temprano pasa hoy.' },
      'Caminar, llegar tarde y la amabilidad de ayer son pasado; salir temprano es de hoy.', ['Busca «-ed» y «was».', 'Solo una oración usa -ing.'], 'ayer: 3, hoy: 1']],
    'Ayer Sofia perdió el bus y llegó tarde; hoy sale temprano.', 'La forma del verbo dice cuándo pasa.');
}
