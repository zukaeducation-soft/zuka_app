// Cálculo Integral (spec 2026-12-07-curso-calculo-integral): arma COURSE_INT desde el temario. Un mundo entra al mapa cuando
// todas sus lecciones están escritas (INT_LEC, de js/courses/integral-int-N.js), con su evaluación (tres preguntas por lección);
// los demás salen en «En preparación». Va después de data.js y antes de sin-escribir.js: pone el curso en COURSES (antes de Álgebra
// Lineal) para que data.js no dependa de este archivo. El curso sigue en borrador.
(() => {
  const iLin = COURSES.findIndex(c => c.id === 'lin');
  COURSES.splice(iLin < 0 ? COURSES.length : iLin, 0, COURSE_INT);
  COURSE_INT.units = [];
  COURSE_INT.soon = [];
  for (const [world, nombre, lecs] of INT_TEMARIO) {
    if (!lecs.every(([id]) => INT_LEC[id])) {
      COURSE_INT.soon.push({ world, title: nombre, area: 'Cálculo Integral', lessons: lecs.map(([, t]) => t) });
      continue;
    }
    const lessons = lecs.map(([id, title]) => ({ id, title, clip: { scenes: INT_LEC[id].scenes }, ex: INT_LEC[id].ex }));
    const items = lecs.flatMap(([id]) => INT_LEC[id].items.map(([review, ex]) => ({ lesson: id, review,
      ex: { ...ex, kind: ex.kind || INT.KIND, canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } })));
    COURSE_INT.units.push({ world, title: nombre, lessons,
      exam: { id: `exam-int-${world}`, title: `Evaluación · ${nombre}`, minutes: Math.max(8, Math.ceil(items.length * 1.5)), items } });
    INT_HECHOS.push(world);
  }
})();
