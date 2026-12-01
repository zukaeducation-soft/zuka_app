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
  const ORDEN = ['conjuntos', 'ari-operar', 'ari-divisibilidad', 'ari-signos', 'ari-fracciones', 'ari-decimales', 'numeros', 'razones', 'potencias', 'ari-logaritmos', 'ari-medidas'];
  const todos = COURSE_ALGEBRA.units;
  const mios = [...todos.filter(u => MUNDOS.includes(u.world)), ...(typeof ARI_MUNDOS === 'undefined' ? [] : ARI_MUNDOS)];
  COURSE_ARITMETICA.units = ORDEN.map(w => mios.find(u => u.world === w)).filter(Boolean);
  COURSE_ALGEBRA.units = todos.filter(u => !MUNDOS.includes(u.world));
  COURSE_ALGEBRA.tagline = 'El lenguaje de las matemáticas: ecuaciones, polinomios y funciones para describir el mundo.';
  COURSES.splice(COURSES.indexOf(COURSE_ALGEBRA), 0, COURSE_ARITMETICA);
})();
