// Gimnasio del Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): un reto
// de Fuerza y uno de Élite, con escenas. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('potencias-1', ['icf-ma-potencias-1', 'icf-ma-potencias-2'], 2, 'La cancha del barrio', 'El lado y los ceros', 'Un barrio arma una cancha cuadrada y calcula cuánta arena necesita.', [
    ['El piso de la cancha', 'La raíz cuadrada es el lado del cuadrado.', 'patio-cuadrado',
      'La cancha se cubre con **324** placas de grama, sin que sobre ni falte ninguna, y es **cuadrada**. Mueve el lado hasta que quede justa.',
      { n: 324, max: 20, et: 'placas' }, '$\\sqrt{324} = 18$, porque $18 \\cdot 18 = 324$.',
      ['Termina en 4: el lado termina en 2 o en 8.', 'Prueba con 18: $18 \\cdot 18$.'], '√324 = 18'],
    ['Los granos de arena', 'Para comparar tamaños, cuenta los saltos entre los dos.', 'saltos-de-diez',
      'Un grano de arena mide **0.001** m y la cancha, $10^{1}$ m de lado. ¿Cuántos granos caben en fila de un lado al otro? Salta desde el grano.',
      { a: { t: 'lado de la cancha', e: 1, txt: '10¹ m' }, b: { t: 'grano', e: -3, txt: '0.001 m' }, lo: -4, hi: 3 }, '$10^1 \\div 10^{-3} = 10^4$: diez mil granos.',
      ['Escribe 0.001 como potencia de diez.', 'De −3 a 1 hay 4 saltos.'], '10¹ ÷ 10⁻³ = 10⁴']],
    'La cancha tiene 18 placas por lado y, en fila, le caben diez mil granos.', 'La raíz da el lado; las potencias de diez se comparan restando exponentes.');

  reto('potencias-2', ['icf-ma-potencias-2', 'icf-ma-potencias-3'], 3, 'El mapa del dron', 'Coordenadas con signo', 'Un dron hace entregas en un barrio dibujado en el plano, con cuadras de 100 m.', [
    ['La primera entrega', 'Primero de lado, después de alto.', 'ubica-punto',
      'El dron sale de la base, en el origen. La primera entrega es en $(-5, -2)$. Arrastra el punto hasta allí.',
      { P: [-5, -2], et: 'entrega', otros: [{ t: 'base', P: [0, 0] }, { t: 'parque', P: [-2, -5] }] }, '5 a la izquierda y 2 hacia abajo: $(-5, -2)$.',
      ['El primer número va de lado.', 'Los dos son negativos: izquierda y abajo.'], '(−5, −2)'],
    ['El vuelo recto', 'Con la misma y, resta las x.', 'mide-tramo',
      'De la entrega en $(-5, -2)$ vuela en línea recta a $(4, -2)$. ¿Cuántas cuadras recorre?',
      { A: [-5, -2], B: [4, -2], et: ['entrega', 'destino'], u: 'cuadras' }, '$4 - (-5) = 9$ cuadras, 900 m.',
      ['Mira qué coordenada se repite.', 'Del −5 al 0 hay 5 y del 0 al 4, 4.'], '4 − (−5) = 9']],
    'La entrega está en (−5, −2) y el vuelo recto mide 9 cuadras.', 'El orden de las coordenadas importa; una distancia que cruza el cero suma los dos tramos.');
}
