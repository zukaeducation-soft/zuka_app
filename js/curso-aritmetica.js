// Curso de Aritmética (spec 2026-12-01-curso-aritmetica): los mundos de números salen de Álgebra y forman su propio curso.
// Va después del último archivo que modifica Álgebra (alg-practica-3.js): todo se sigue escribiendo en los archivos de
// Álgebra y aquí solo se reparten los mundos, con los mismos objetos y sin cambiar ningún id (así se conserva el avance).
// Quién abre este curso: ver INCLUIDOS en js/acceso.js.

const COURSE_ARITMETICA = {
  id: 'aritmetica', level: 'Fundamentos', name: 'Aritmética', icon: '½', color: '#ff7a6b',
  tagline: 'Los números desde cero: conjuntos, fracciones, porcentajes, potencias y raíces.',
  units: [],
};

(() => {
  const MUNDOS = ['conjuntos', 'numeros', 'razones', 'potencias'];
  const todos = COURSE_ALGEBRA.units;
  COURSE_ARITMETICA.units = todos.filter(u => MUNDOS.includes(u.world));
  COURSE_ALGEBRA.units = todos.filter(u => !MUNDOS.includes(u.world));
  COURSE_ALGEBRA.tagline = 'El lenguaje de las matemáticas: ecuaciones, polinomios y funciones para describir el mundo.';
  COURSES.splice(COURSES.indexOf(COURSE_ALGEBRA), 0, COURSE_ARITMETICA);
})();
