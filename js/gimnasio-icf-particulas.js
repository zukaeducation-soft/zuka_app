// Gimnasio del Preicfes · Ciencias · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): un reto de
// Fuerza y uno de Élite, con escenas y datos nuevos. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

}
