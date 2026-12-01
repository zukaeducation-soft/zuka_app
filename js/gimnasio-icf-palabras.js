// Gimnasio del Preicfes · Inglés · mundo «Everyday Words» (spec 2026-12-01-preicfes-en-palabras): un reto de Fuerza y uno de
// Élite, con textos cortos nuevos. Va después de gimnasio-icf.js.
{
  const { F } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const NOTA = D('nota-mateo', 'A note from the nurse', [
    'Dear Mr. Peña, Mateo is sick today. His ear hurts and he has a fever.',
    'Please buy his syrup at the drugstore. Give it to him every six hours. Start at six in the morning.',
    'For dinner he can have vegetable soup and bread, but no coffee.']);
  reto('palabras-1', ['icf-en-palabras-1', 'icf-en-palabras-2'], 2, 'La nota de la enfermera', 'Comida y horas', 'Mateo está enfermo y su papá recibe una nota. Prepara su cena y las horas del jarabe.', [
    ['La cena', 'Mira qué sí puede y qué no.', 'ew-pedido', 'Separa lo que Mateo **puede** cenar de lo que **no puede**.',
      { doc: NOTA, lugares: [['tray2', 'puede'], ['cupboard', 'no puede']], pics: [['soup'], ['bread'], ['coffee']],
        ...F(['sopa de verduras', 0, '¿La nota dice que la puede tomar?'], ['pan', 0, '¿Qué palabra en inglés es el pan y qué dice de él?'], ['café', 1, 'Mira la palabra que va antes de «coffee».']), bien: 'La sopa y el pan sí; el café, no.' },
      '«He can have vegetable soup and bread, but no coffee»: puede la sopa y el pan, no el café.', ['Busca la oración de la cena y lee hasta el final.', 'La palabra «no» antes de una comida la quita.'], 'soup, bread; no coffee'],
    ['El jarabe', '«Every» quiere decir cada.', 'ew-pastillas', 'Se da el jarabe a las **6:00** y luego **every six hours**. Marca las dos tomas que siguen.', { doc: NOTA, inicio: 6, cada: 6, meta: [12, 18] },
      '«Every six hours» es cada seis horas: a las 12:00 y a las 18:00.', ['Suma las horas de la frase a la primera toma.', 'Después vuelve a sumarlas.'], '6:00, 12:00, 18:00']],
    'Mateo cena sopa y pan, sin café, y toma el jarabe a las 6:00, 12:00 y 18:00.', 'Las palabras «no» y «every» cambian la respuesta.');

  const VIAJE = D('viaje-abuela', 'A message for Grandma', [
    'Grandma, it is rainy here. Pack your raincoat and your boots.',
    'Do not pack your sandals.',
    'Your bus leaves on Friday at half past seven. Your seat is number thirty.']);
  reto('palabras-2', ['icf-en-palabras-3', 'icf-en-palabras-4'], 3, 'El viaje de la abuela', 'Maleta y tiquete', 'La abuela va de visita. Arma su maleta y su tiquete según el mensaje.', [
    ['La maleta', 'Una frase empaca y la otra no.', 'ew-maleta', 'Arma la maleta de la abuela.',
      { doc: VIAJE, lugares: [['suitcase', 'en la maleta'], ['house', 'se queda en casa']], pics: [['raincoat'], ['boots'], ['sandals']],
        ...F(['impermeable', 0, 'Mira si «raincoat» va después de «Pack».'], ['botas', 0, 'Mira si «boots» va después de «Pack».'], ['sandalias', 1, 'Busca «sandals» y lee las primeras palabras de esa frase.']), bien: 'Van el impermeable y las botas.' },
      '«Pack your raincoat and your boots» las empaca; «Do not pack your sandals» deja las sandalias.', ['Busca la frase que empieza con «Do not».', 'Lo demás que se nombra con «Pack» sí va.'], 'raincoat y boots; sandals no'],
    ['El tiquete', 'Ojo con -teen y -ty.', 'ew-tiquete', 'Llena el tiquete de la abuela.',
      { doc: VIAJE, campos: ['Day', 'Leaves', 'Seat'],
        ...F(['Friday', 0, '«Day» es el día del viaje.'], ['7:30', 1, '«Half past» es y media.'], ['30', 2, 'Busca la palabra del puesto: termina en -ty.'], ['Sunday', null, 'El mensaje nombra otro día.'], ['13', null, '«Thirteen» sería otra palabra, que no está en el mensaje.']), bien: 'Viernes, 7:30 y puesto 30.' },
      'El bus sale el Friday a las 7:30 y el puesto es thirty, el 30.', ['Busca cada dato en la última parte del mensaje.', '«Half past seven» son las siete y media.'], 'Friday, 7:30, 30']],
    'La abuela lleva impermeable y botas y viaja el viernes a las 7:30 en el puesto 30.', 'Leer una instrucción completa evita empacar lo que no era.');
}
