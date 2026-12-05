// Gimnasio del Preicfes, onceavos mundos y Electricidad (spec 2026-11-25-preicfes-estructura): Fuerza y Élite por mundo. Va después de gimnasio-icf-10.js.
{
  const { F } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  reto('espa-1', ['icf-ma-espacio-1', 'icf-ma-espacio-2'], 2, 'El logo y la pila', 'Un movimiento a la vez', 'Un logo se mueve en el plano y una pila de cajas se mira de frente.', [
    ['El giro', 'Igual distancia al centro.', 'rota-punto', 'El logo gira **180°** alrededor del origen. Arrastra el punto a donde queda **A**.', { A: [3, -2], otros: [[5, -2], [3, 2]], g: 180 }, 'En media vuelta cambian los dos signos: $(-3, 2)$.', ['La imagen queda al lado opuesto del centro.', 'Cambia el signo de las dos coordenadas.'], '(−3, 2)'],
    ['La pila', 'La más alta de cada columna.', 'vista-frente', 'Plano desde arriba con la altura de cada torre. Toca lo que se ve **de frente**.', { h: [[1, 3, 1], [2, 1, 1], [1, 2, 4]], alto: 4 }, 'Se ven 2, 3 y 4.', ['Mira columna por columna.', 'De cada columna se ve la torre más alta.'], '2, 3, 4']],
    'A queda en (−3, 2) y de frente se ven 2, 3 y 4.', 'Signos para el giro; la más alta para la vista.');
  reto('espa-2', ['icf-ma-espacio-3'], 3, 'El terreno', 'Restar y promediar', 'Un terreno con forma de paralelogramo y un pozo en su centro.', [
    ['La esquina', 'Los lados opuestos van igual.', 'cuarto-vertice', 'A, B y C son esquinas **seguidas** del terreno. Arrastra **D**.', { A: [-5, 1], B: [-1, 4], C: [5, 3] }, 'De B a A: 4 a la izquierda y 3 abajo; desde C: $(1, 0)$.', ['D está junto a A y a C.', 'Repite desde C lo que se camina de B a A.'], '(1, 0)'],
    ['El pozo', 'El centro es el medio de una diagonal.', 'punto-medio', 'El pozo está en el medio de la diagonal que sale de **A**; su otro extremo, la esquina opuesta, aquí se llama **B**.', { A: [-5, 1], B: [5, 3] }, '$\\tfrac{-5 + 5}{2} = 0$ y $\\tfrac{1 + 3}{2} = 2$.', ['Promedia las dos coordenadas de lado.', 'Promedia también las dos alturas.'], '(0, 2)']],
    'D queda en (1, 0) y el pozo en (0, 2).', 'Restar para copiar un lado, promediar para el medio.');

}
