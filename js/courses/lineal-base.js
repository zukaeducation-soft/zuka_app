// Álgebra Lineal (spec 2026-12-07-curso-algebra-lineal). Curso universitario: vectores en ℝⁿ, sistemas, matrices, determinantes,
// espacios vectoriales, base y dimensión, transformaciones lineales, valores propios, ortogonalidad y diagonalización ortogonal.
// Temario armado con las notas de clase, los talleres y los exámenes de un curso de Álgebra Lineal y con los temas de tres textos
// universitarios; todo enunciado, número y contexto es propio. Cada lección vive en js/courses/lineal-lin-N.js y hace
// LIN.leccion(…); después de data.js, js/courses/lineal.js pone en el mapa los mundos completos (con su evaluación) y deja los
// demás en «En preparación». Va después de vectorial-base.js: los ejercicios se escriben con los ayudantes de ICF (x, sol, err,
// opc, guion).
const LIN_LEC = {};
const LIN_HECHOS = [];
// Simulacros de los tres cortes del semestre (js/courses/lineal-pruebas-N.js).
const LIN_PRUEBAS = [];
// Temario: [mundo, nombre en el mapa, [[id, título], …]], en el orden del curso. Prefijo de los juegos de cada mundo, en LIN_PREFIJO.
const LIN_TEMARIO = [
  ['lin-vectores', 'Vectores en ℝⁿ', [
    ['lin-1', 'Vectores y combinaciones lineales'], ['lin-2', 'Producto punto, norma y ángulo'], ['lin-3', 'Ortogonalidad y proyección']]],
  ['lin-sistemas', 'Sistemas Lineales', [
    ['lin-4', 'Sistemas y matriz aumentada'], ['lin-5', 'Eliminación de Gauss y Gauss-Jordan'], ['lin-6', 'Rango y tipos de solución'],
    ['lin-7', 'Sistemas homogéneos e independencia lineal'], ['lin-8', 'Redes, mezclas y balanceo'], ['lin-9', 'Programación lineal en el plano']]],
  ['lin-matrices', 'Álgebra de Matrices', [
    ['lin-10', 'Operaciones y producto de matrices'], ['lin-11', 'La matriz inversa'], ['lin-12', 'Matrices elementales y factorización LU'],
    ['lin-13', 'Grafos y cadenas de Markov']]],
  ['lin-determinantes', 'Determinantes', [
    ['lin-14', 'Determinante por cofactores'], ['lin-15', 'Propiedades del determinante'], ['lin-16', 'Adjunta, regla de Cramer y volumen']]],
  ['lin-espacios', 'Espacios Vectoriales', [
    ['lin-17', 'Espacios vectoriales'], ['lin-18', 'Subespacios'], ['lin-19', 'Espacio generado'], ['lin-20', 'Independencia lineal en un espacio']]],
  ['lin-bases', 'Base y Dimensión', [
    ['lin-21', 'Base y dimensión'], ['lin-22', 'Espacios fila, columna y nulo'], ['lin-23', 'Coordenadas y cambio de base']]],
  ['lineal', 'Transformaciones Lineales', [
    ['lin-24', 'Transformaciones lineales'], ['lin-25', 'Matriz estándar y geometría del plano'], ['lin-26', 'Núcleo e imagen'],
    ['lin-27', 'Representación matricial'], ['lin-28', 'Isomorfismos']]],
  ['lin-propios', 'Valores y Vectores Propios', [
    ['lin-29', 'Valores y vectores propios'], ['lin-30', 'Diagonalización'], ['lin-31', 'Sistemas dinámicos y estado estable']]],
  ['lin-ortogonal', 'Ortogonalidad', [
    ['lin-32', 'Complemento ortogonal y bases ortonormales'], ['lin-33', 'Proyección y Gram-Schmidt'], ['lin-34', 'Mínimos cuadrados'],
    ['lin-35', 'Espacios con producto interno']]],
  ['lin-espectral', 'Diagonalización Ortogonal', [
    ['lin-36', 'Matrices simétricas y teorema espectral'], ['lin-37', 'Formas cuadráticas y cónicas']]],
];
// Prefijo obligatorio de los juegos nuevos de cada mundo (así dos mundos nunca eligen el mismo nombre).
const LIN_PREFIJO = { 'lin-vectores': 'lv', 'lin-sistemas': 'ls', 'lin-matrices': 'lm', 'lin-determinantes': 'ld', 'lin-espacios': 'le',
  'lin-bases': 'lb', lineal: 'lt', 'lin-propios': 'lp', 'lin-ortogonal': 'lw', 'lin-espectral': 'lq' };
// Cortes del semestre: [n, lecciones del parcial, tema del quiz, lecciones del quiz].
const LIN_CORTES = [
  [1, LIN_TEMARIO.slice(0, 4).flatMap(t => t[2].map(l => l[0])), 'Sistemas lineales', ['lin-4', 'lin-5', 'lin-6', 'lin-7']],
  [2, LIN_TEMARIO.slice(4, 7).flatMap(t => t[2].map(l => l[0])), 'Transformaciones lineales', ['lin-24', 'lin-25', 'lin-26', 'lin-27', 'lin-28']],
  [3, LIN_TEMARIO.slice(7).flatMap(t => t[2].map(l => l[0])), 'Valores y vectores propios', ['lin-29', 'lin-30', 'lin-31']],
];
// El curso: lineal.js le pone los mundos completos (units) y los que faltan (soon).
const COURSE_LIN = {
  id: 'lin', level: 'Semestre 2', name: 'Álgebra Lineal', icon: 'M', color: '#5aa0ff',
  tagline: 'Vectores, matrices y espacios: el idioma de las transformaciones.',
  units: [], soon: [],
};
const LIN = (() => {
  const KIND = 'Álgebra Lineal';
  const exa = ex => ({ ...ex, kind: ex.kind || KIND, canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } });
  // scenes: escenas de respaldo (guion); ex: ejercicios; items: [[nota de repaso, ejercicio]] para la evaluación del mundo.
  const leccion = (id, scenes, ex, items) => { LIN_LEC[id] = { scenes, ex, items }; };
  // Simulacro de parcial o de quiz: items = [[lección, nota de repaso, ejercicio]]. Parcial: 1 h 50 min; quiz: 3 min por pregunta.
  const prueba = (tipo, n, items) => {
    const corte = LIN_CORTES.find(c => c[0] === n);
    LIN_PRUEBAS.push({ id: `lin-${tipo}-${n}`, tipo, n, title: tipo === 'parcial' ? `Simulacro del parcial ${n}` : `Quiz ${n} · ${corte[2]}`,
      lessons: tipo === 'parcial' ? corte[1] : corte[3], minutes: tipo === 'parcial' ? 110 : Math.max(10, items.length * 3),
      items: items.map(([lesson, review, ex]) => ({ lesson, review, ex: exa(ex) })) });
  };
  return { ...ICF, leccion, prueba, KIND, exa };
})();
