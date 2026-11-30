// Gimnasio del Preicfes · Sociales · mundo base «Derechos y Diversidad» (spec 2026-11-30-preicfes-sc-ciudadania): un reto
// de Fuerza y uno de Élite, con textos cortos nuevos. Va después de gimnasio-icf.js.
{
  const { F, T } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const BUS = D('ruta-escolar', 'La ruta escolar de la vereda', [
    'En una vereda de Boyacá, los niños caminaban dos horas para llegar al colegio. La junta escribió una petición a la alcaldía para pedir una ruta escolar.',
    'La alcaldía respondió en quince días y contrató un bus. Algunos padres llevaron gallinas al alcalde para agradecerle el favor, pero la personera les explicó que garantizar que los niños lleguen a estudiar es una obligación del municipio.',
    'Con el bus llegaron también reglas: los niños deben estar en la carretera a las seis y media y respetar al conductor. Un vecino, además, ofreció su portón para que esperen bajo techo cuando llueve.']);
  reto('ciudadania-1', ['icf-sc-ciudadania-1', 'icf-sc-ciudadania-2'], 2, 'La ruta escolar de la vereda', 'Derecho, deber, favor y nivel', 'Una vereda consigue un bus escolar. ¿Qué fue un derecho, qué un deber y qué un favor?', [
    ['Clasifica', 'Pregunta quién está obligado.', 'genero-o-cita', 'Lleva cada cosa a su lugar.',
      { doc: BUS, rot: ['derecho', 'deber', 'favor'], ...F(['Que los niños tengan cómo llegar a estudiar', 0, '¿Se puede exigir?'], ['Respetar al conductor', 1, '¿Es una obligación de los niños?'], ['El portón del vecino para esperar bajo techo', 2, '¿El vecino estaba obligado?']), luz: [[2, 'es una obligación del municipio'], [3, 'respetar al conductor'], [3, 'ofreció su portón']], bien: 'Se exige, se cumple y se agradece.' },
      'Llegar a estudiar es un derecho; respetar al conductor, un deber; el portón del vecino, un favor.', ['Pregunta quién está obligado en cada caso.', 'El vecino lo ofreció: nadie lo obligó.'], 'Derecho, deber y favor.'],
    ['El nivel', 'Lo del municipio, a la alcaldía.', 'sella-parrafo', '«Según el texto, la alcaldía hizo todo esto, **EXCEPTO**:» Ata cada opción al párrafo que la cuenta.',
      { doc: BUS, ...T(['Responder la petición', 1, 'Busca cuándo respondió.'], ['Contratar el bus', 1, 'Busca qué contrató.'], ['Ofrecer un portón para la lluvia', 2, '¿Quién ofreció el portón?']), luz: [[2, 'respondió en quince días'], [3, 'Un vecino, además, ofreció su portón']], bien: 'El portón fue del vecino.' },
      'La alcaldía respondió y contrató el bus, en el párrafo 2. El portón lo ofreció un vecino, en el párrafo 3.', ['Lleva cada opción a su párrafo.', 'Mira quién hace cada cosa.'], 'El portón fue un favor de un vecino.']],
    'El transporte para estudiar es un derecho que la alcaldía debe garantizar; respetar al conductor es un deber y el portón, un favor.', 'Primero quién está obligado; después, a qué nivel del Estado le toca.');

  const FERIA = D('feria-lenguas', 'La feria de las lenguas', [
    'En el colegio de un municipio del Cauca se hizo una feria de las lenguas. Los estudiantes nasa presentaron un cuento en nasa yuwe, y un grupo de estudiantes afrocolombianos cantó arrullos del Pacífico.',
    'Un padre preguntó si estaba permitido enseñar en nasa yuwe. La rectora le explicó que las lenguas de los grupos étnicos son oficiales en sus territorios, y que el colegio queda dentro de un resguardo.',
    'Al final, el consejo estudiantil propuso una regla: nadie se burlará del acento ni de la lengua de otro, porque eso sería discriminar.']);
  reto('ciudadania-2', ['icf-sc-ciudadania-2', 'icf-sc-ciudadania-3'], 3, 'La feria de las lenguas', 'Diversidad e igualdad', 'Un colegio del Cauca celebra sus lenguas. ¿Qué dice la Constitución?', [
    ['Lo que dice el texto', 'Señala la oración que lo dice.', 'dice-deduce', 'Lleva cada afirmación a su escalón.',
      { doc: FERIA, nums: [2, 3], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'], ...F(['Las lenguas étnicas son oficiales en sus territorios.', 0, 'Busca lo que explica la rectora.'], ['Se puede enseñar en nasa yuwe en ese colegio.', 1, 'No está escrito así: ¿dónde queda el colegio?'], ['Todos los estudiantes hablan nasa yuwe.', 2, '¿El texto lo dice?']), luz: [[2, 'son oficiales en sus territorios'], [2, 'dentro de un resguardo']], bien: 'Escrito, deducido o inventado.' },
      'Que las lenguas son oficiales en sus territorios está escrito; que se puede enseñar allí sale de que el colegio está en un resguardo; que todos lo hablen no se dice.', ['Busca primero si está escrito.', 'Si no, mira qué tendrías que juntar.'], 'Lengua oficial en su territorio.'],
    ['La regla', 'Discriminar es tratar peor a alguien por quién es.', 'comprueba-apuesta', 'Alguien dice que burlarse del acento de otro es solo un chiste. Subraya la oración del párrafo 3 que lo desmiente.',
      { doc: FERIA, nums: [3], apuesta: 'Burlarse del acento es solo un chiste.', va: ['3.0'], n: 1, mira: {}, bien: '«Eso sería discriminar».' },
      'El consejo estudiantil dice que burlarse del acento o de la lengua de otro sería discriminar.', ['Busca la regla del consejo estudiantil.', 'Lee el final de la oración.'], 'Burlarse del acento es discriminar.']],
    'Las lenguas étnicas son oficiales en sus territorios y burlarse de la lengua o el acento de otro es discriminar.', 'Diversidad con derechos y sin discriminación.');
}
