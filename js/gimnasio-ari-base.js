// Gimnasio de Aritmética (spec 2026-12-28-gimnasio-aritmetica, pruebas tests/gimnasio-aritmetica.test.js): cada mundo tiene dos
// retos de Fuerza (tres pasos, el entrenador guía) y dos de Élite (cuatro pasos, el entrenador pregunta), y su calentamiento va
// en ARI.calienta (js/courses/aritmetica-<mundo>.js). Un reto se abre cuando se hicieron todas las lecciones que usa.
const ariReto = r => GYM_RETOS.push({ id: `gym-a-${r.id}`, after: r.after, todas: true, ...(r.usa && { usa: r.usa }), level: r.level, title: r.title,
  strategy: r.strategy, problem: r.problem, answer: r.answer, wrap: r.wrap,
  steps: r.steps.map(s => ({ title: s.t, coach: s.coach, ...(s.concept && { concept: s.concept }), ex: play(s.game, s.q, s.p, s.explain, { hint: s.hints[0] }), hints: s.hints, note: s.note })) });
