// Álgebra Lineal (spec 2026-12-07-curso-algebra-lineal): arma COURSE_LIN desde el temario. Un mundo entra al mapa cuando todas sus
// lecciones están escritas (LIN_LEC, de js/courses/lineal-lin-N.js), con su evaluación (tres preguntas por lección); los demás
// salen en «En preparación». Va después de data.js y antes de sin-escribir.js: pone el curso al final de COURSES. Sigue en borrador.
(() => {
  if (!COURSES.includes(COURSE_LIN)) COURSES.push(COURSE_LIN);
  COURSE_LIN.units = [];
  COURSE_LIN.soon = [];
  for (const [world, nombre, lecs] of LIN_TEMARIO) {
    if (!lecs.every(([id]) => LIN_LEC[id])) {
      COURSE_LIN.soon.push({ world, title: nombre, area: 'Álgebra Lineal', lessons: lecs.map(([, t]) => t) });
      continue;
    }
    const lessons = lecs.map(([id, title]) => ({ id, title, clip: { scenes: LIN_LEC[id].scenes }, ex: LIN_LEC[id].ex }));
    const items = lecs.flatMap(([id]) => LIN_LEC[id].items.map(([review, ex]) => ({ lesson: id, review, ex: LIN.exa(ex) })));
    COURSE_LIN.units.push({ world, title: nombre, lessons,
      exam: { id: `exam-lin-${world}`, title: `Evaluación · ${nombre}`, minutes: Math.max(8, Math.ceil(items.length * 1.5)), items } });
    LIN_HECHOS.push(world);
  }
  // Simulacros de los cortes: van en el curso (así el esqueleto los conoce y el paquete del curso trae su contenido). Un corte
  // sale cuando todos sus mundos están en el mapa.
  const enMapa = new Set(COURSE_LIN.units.flatMap(u => u.lessons.map(l => l.id)));
  COURSE_LIN.cortes = LIN_CORTES.filter(([, ls]) => ls.every(id => enMapa.has(id))).map(([n, ls, tema]) => ({ n, lecciones: ls.length, tema }));
  COURSE_LIN.pruebas = LIN_PRUEBAS.filter(P => COURSE_LIN.cortes.some(c => c.n === P.n));
})();
