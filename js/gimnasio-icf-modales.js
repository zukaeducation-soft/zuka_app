// Gimnasio del Preicfes · Inglés · mundo «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): un reto de Fuerza y uno
// de Élite, con textos cortos nuevos escritos con las palabras de las lecciones. Va después de gimnasio-icf.js.
{
  const { F } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const NOCHE = D('noche-museo', 'A night at the museum', [
    "At the museum you have to sleep in the big room. You mustn't eat near the old things. You don't have to bring plates.",
    "If it is sunny in the morning, we will have breakfast in the garden. We might hear birds, but nobody knows. After nine, phones stay in the bag, so we won't use them."]);
  reto('modales-1', ['icf-en-modales-1', 'icf-en-modales-2'], 2, 'La noche del museo', 'Reglas y planes', 'La clase pasa una noche en el museo. Decide quién cumple las reglas y qué tan seguro es cada plan.', [
    ['La entrada', 'Separa lo obligatorio, lo prohibido y lo que no hace falta.', 'md-puertas', '¿Quién cumple las reglas? **Abierta** si las cumple; **cerrada** si no.',
      { doc: NOCHE, casos: ['Lina wants to eat near the old things.', 'Pablo will sleep in the big room. He has no plates.', 'Marta wants to sleep in the garden.'], va: [0, 1, 0],
        mira: ['Busca en el texto la regla sobre comer.', 'Revisa si los platos son obligatorios y dónde hay que dormir.', 'Busca dónde hay que dormir en el museo.'], bien: 'Solo Pablo cumple las reglas.' },
      'Cumple Pablo: duerme en el salón grande y los platos no hacen falta. Lina comería junto a las cosas antiguas y Marta dormiría en el jardín.', ['Revisa una regla a la vez.', 'Lo que «no hace falta» no cierra la puerta.'], 'cerrada, abierta, cerrada'],
    ['La mañana', 'Busca en el texto la palabra que asegura, duda o descarta.', 'md-seguridad', '¿Qué tan seguro es cada plan? Mueve los medidores.',
      { doc: NOCHE, oraciones: ['We ___ hear birds.', 'We ___ use our phones after nine.', 'If it is sunny, we ___ eat outside.'], meta: [2, 1, 3],
        mira: ['Busca la frase de las aves: ¿están seguros?', 'Mira qué pasa con los teléfonos después de las nueve.', 'Busca qué harán si hace sol en la mañana.'], bien: 'Quizá, no y sí.' },
      'Las aves son posibles (might), los teléfonos quedan guardados (won\'t) y, con sol, el desayuno en el jardín está anunciado (will).', ['«Might» deja la duda.', 'Un teléfono guardado en la maleta no se usa.'], "might, won't, will"]],
    'Pablo cumple las reglas; quizá oigan aves, no usarán teléfonos y, si hace sol, comerán afuera.', 'Cada palabra pequeña cambia lo que se puede o lo que va a pasar.');

  const PAN = D('pan-temprano', 'Open day at the bread shop', [
    'The bread is made early. First, water and sugar are mixed in a big pot. Then milk is added. Next, everything is left on a table. Finally, the bread is baked in the oven.',
    'If you come early, you will see the oven. If you come late, all the bread will be sold out.']);
  reto('modales-2', ['icf-en-modales-2', 'icf-en-modales-3'], 3, 'Visita a la panadería', 'Proceso y condición', 'Una panadería abre sus puertas. Pon en orden su proceso y arma el aviso para no perdértelo.', [
    ['El proceso', 'Sigue las palabras First, Then, Next y Finally.', 'md-fabrica', 'Pon cada paso del pan en su **máquina**, en orden.',
      { doc: PAN, estaciones: 4, ...F(['Water and sugar are mixed.', 0, 'Es lo que abre el proceso: busca «First».'], ['Milk is added.', 1, 'Busca qué pasa después de «Then».'], ['Everything is left on a table.', 2, 'Busca qué pasa después de «Next».'], ['The bread is baked in the oven.', 3, 'Busca qué pasa al final.']), bien: 'Mezclar, agregar, dejar y hornear.' },
      'Se mezclan agua y azúcar, se agrega la leche, todo se deja sobre una mesa y al final se hornea.', ['El texto marca el orden con cuatro palabras.', '«Finally» señala el último paso.'], 'mixed, added, left, baked'],
    ['El aviso', 'Junto al «if» va el presente; en el resultado, «will».', 'md-camino', 'Escoge las ramas **bien dichas** para contar lo que pasa.',
      { doc: PAN, cruces: [{ antes: 'If you', ramas: ['will come late,', 'come late,'], va: 1 }, { antes: 'all the bread', ramas: ['will be sold out.', 'will sold out.'], va: 0 }],
        mira: ['Junto al «if», en estas oraciones, el verbo va sin «will».', 'En la pasiva futura hace falta «be» antes del participio.'], bien: 'Quedó: «If you come late, all the bread will be sold out».' },
      'Queda «If you come late, all the bread will be sold out»: presente junto al «if» y «will be sold out», se agotará, en el resultado.', ['Revisa qué verbo va junto al «if».', 'La pasiva en futuro lleva «will be».'], 'come late, will be sold out']],
    'El pan se mezcla, recibe la leche, reposa y va al horno; si llegas tarde, ya estará vendido.', 'La pasiva cuenta el proceso y «if» avisa lo que pasará.');
}
