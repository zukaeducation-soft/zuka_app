// Curso de Aritmética (specs 2026-12-01-curso-aritmetica y 2026-12-01-aritmetica-mundos): los mundos de números que salen
// de Álgebra y los mundos propios.
// Va después del último archivo que modifica Álgebra (alg-practica-3.js): todo se sigue escribiendo en los archivos de
// Álgebra y aquí solo se reparten los mundos, con los mismos objetos y sin cambiar ningún id (así se conserva el avance).
// Quién abre este curso: ver INCLUIDOS en js/acceso.js.

const COURSE_ARITMETICA = {
  id: 'aritmetica', level: 'Fundamentos', name: 'Aritmética', icon: '½', color: '#00b4d8',
  tagline: 'Los números desde cero: operaciones, fracciones, decimales, porcentajes y medidas.',
  units: [],
};

(() => {
  const MUNDOS = ['conjuntos', 'numeros', 'razones', 'potencias'];
  // El camino del curso: los mundos que vinieron de Álgebra y los propios (js/courses/aritmetica-*.js).
  const ORDEN = ['conjuntos', 'ari-operar', 'ari-divisibilidad', 'ari-signos', 'ari-fracciones', 'ari-decimales', 'numeros', 'razones', 'potencias', 'ari-logaritmos', 'ari-medidas', 'ari-problemas'];
  const todos = COURSE_ALGEBRA.units;
  const mios = [...todos.filter(u => MUNDOS.includes(u.world)), ...(typeof ARI_MUNDOS === 'undefined' ? [] : ARI_MUNDOS)];
  COURSE_ARITMETICA.units = ORDEN.map(w => mios.find(u => u.world === w)).filter(Boolean);
  // Mundos heredados rehechos (spec 2026-12-03-aritmetica-revision): ejercicios, respaldo y evaluación nuevos.
  for (const r of (typeof ARI_REHECHOS === 'undefined' ? [] : ARI_REHECHOS)) {
    const u = COURSE_ARITMETICA.units.find(x => x.world === r.world);
    if (!u) continue;
    for (const n of r.lessons) {
      const l = u.lessons.find(x => x.id === n.id);
      if (!l) continue;
      l.ex = n.ex;
      if (n.clip && n.clip.scenes && n.clip.scenes.length) l.clip = { ...l.clip, scenes: n.clip.scenes };
    }
    if (u.exam && r.items && r.items.length) {
      const order = u.lessons.map(l => l.id);
      u.exam.items = r.items.map(([lesson, review, ex]) => ({ lesson, review,
        ex: { ...ex, kind: ex.kind || 'Aritmética', canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } }))
        .sort((a, b) => order.indexOf(a.lesson) - order.indexOf(b.lesson));
      u.exam.minutes = Math.max(8, Math.ceil(u.exam.items.length * 1.5));
    }
  }
  // Calentamiento propio del gimnasio, por lección.
  if (typeof ARI_CALIENTA !== 'undefined') for (const u of COURSE_ARITMETICA.units) for (const l of u.lessons) if (ARI_CALIENTA[l.id]) l.gym = ARI_CALIENTA[l.id];
  COURSE_ALGEBRA.units = todos.filter(u => !MUNDOS.includes(u.world));
  COURSE_ALGEBRA.tagline = 'El lenguaje de las matemáticas: ecuaciones, polinomios y funciones para describir el mundo.';
  COURSES.splice(COURSES.indexOf(COURSE_ALGEBRA), 0, COURSE_ARITMETICA);
})();
