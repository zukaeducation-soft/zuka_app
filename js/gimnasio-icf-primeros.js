// Gimnasio del Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): un reto de Fuerza y uno de
// Élite, con textos cortos nuevos. Va después de gimnasio-icf.js.
{
  const { F, T } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const POSTAL = D('postal-isla', 'A postcard from the island', [
    'Hi, Dad! I am on a small island with my class. We are very happy.',
    'There are two beaches and there is an old lighthouse. There aren\'t any cars here.',
    'Our boat leaves at quarter past four on Sunday. See you at home!',
    'Love, Camila']);
  reto('primeros-1', ['icf-en-base-1', 'icf-en-base-2'], 2, 'La postal de Camila', 'Quién, qué hay y a qué hora', 'Camila le escribe a su papá desde una isla. Completa sus frases y marca la hora del regreso.', [
    ['Las formas', 'Mira si habla de una persona o de varias.', 'llena-hueco', 'Completa lo que cuenta Camila.',
      { doc: POSTAL, lineas: [['I', 'on a small island.'], ['We', 'very happy.'], ['There', 'an old lighthouse.']],
        ...F(['am', 0, '¿Cuál va solo con «I»?'], ['are', 1, '¿Cuál va con «we», que son varios?'], ['is', 2, '¿Cuál va con una sola cosa?'], ['be', null, '«Be» es el nombre del verbo y no va así.'], ["aren't", null, 'Camila cuenta que sí está feliz y que sí hay un faro.']), bien: 'Se usa «am» con «I», «are» con «we» e «is» con una cosa.' },
      'Quedan así: «I am on a small island», «We are very happy» y «There is an old lighthouse».', ['Recuerda que «I» tiene su propia forma de «to be».', 'Con varios va «are» y con uno, «is».'], 'am, are, is'],
    ['La hora', '«Quarter past» es un cuarto de hora después.', 'reloj-ingles', 'El bote sale a las **quarter past four**. Marca la hora.', { h: 4, m: 15 },
      'La expresión «quarter past four» quiere decir las 4:15.', ['Un cuarto de hora son quince minutos después de la hora nombrada.', 'La hora es la que se nombra después de «past».'], '4:15']],
    'Camila está en la isla con su curso y vuelve en el bote de las 4:15 del domingo.', 'El sujeto dice qué forma de «to be» usar; «past» cuenta minutos después de la hora.');

  const MUSEO = D('museo-juguetes', 'Toy Museum: visitor rules', [
    'Welcome to the Toy Museum. There are seventy old toys in two rooms.',
    "You can take photos, but you mustn't touch the glass.",
    'Please leave your bag at the door. Children must come with an adult.']);
  reto('primeros-2', ['icf-en-base-3', 'icf-en-base-4'], 3, 'El museo de juguetes', 'Reglas y números', 'En la entrada de un museo hay reglas. Distingue lo permitido de lo prohibido.', [
    ['Las reglas', 'Mira las palabras que mandan: can, mustn\'t, please, must.', 'pinta-tipos', 'Pinta cada regla según lo que hace.',
      { doc: MUSEO, plumas: ['permiso', 'prohibición', 'petición', 'obligación'], lineas: ['You can take photos.', "You mustn't touch the glass.", 'Please leave your bag at the door.', 'Children must come with an adult.'], va: [0, 1, 2, 3],
        mira: ['¿Qué hace la palabra «can»?', '¿Qué cambia la terminación «n\'t»?', '¿Qué tono tiene «please»?', '¿Qué hace «must» sin «n\'t»?'], bien: 'Cada palabra manda de forma distinta.' },
      '«Can» permite, «mustn\'t» prohíbe, «please» pide y «must» obliga.', ['Subraya la palabra que manda en cada regla.', 'La que lleva «n\'t» prohíbe.'], 'permiso, prohibición, petición, obligación'],
    ['El número', 'Las decenas terminan en -ty.', 'numero-ingles', 'El museo tiene **seventy** juguetes. Arma ese número.', { n: 70 },
      '«Seventy» son siete decenas: 70. «Seventeen» sería 17.', ['Mira bien la terminación de la palabra: -teen o -ty.', '-ty habla de decenas.'], 'seventy = 70']],
    'En el museo se pueden tomar fotos, no se toca el vidrio y hay setenta juguetes.', 'En un aviso, la palabra que manda decide la respuesta.');
}
