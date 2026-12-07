// Cálculo Integral (spec 2026-12-07-curso-calculo-integral). Curso universitario de segundo semestre: integral definida, teorema
// fundamental, técnicas, impropias, aplicaciones geométricas y físicas, paramétricas y polares, sucesiones, series y Taylor.
// Temario armado con las notas de clase del curso (28 clases) y con los temas de un texto universitario de cálculo integral y
// series; todo enunciado, número y contexto es propio. Cada lección vive en js/courses/integral-int-N.js y hace INT.leccion(…);
// después de data.js, js/courses/integral.js pone en el mapa los mundos completos (con su evaluación) y deja los demás en
// «En preparación». Va después de vectorial-base.js: los ejercicios se escriben con los ayudantes de ICF (x, sol, err, opc, guion).
const INT_LEC = {};
const INT_HECHOS = [];
// Temario: [mundo, nombre en el mapa, [[id, título], …]], en el orden del curso.
const INT_TEMARIO = [
  ['integral', 'Acumulación y Área', [
    ['int-1', 'Notación sigma y sumas'], ['int-2', 'El área con rectángulos'], ['int-3', 'La integral definida'],
    ['int-4', 'Propiedades y valor medio']]],
  ['int-tfc', 'El Teorema Fundamental', [
    ['int-5', 'Antiderivadas'], ['int-6', 'Condiciones iniciales y movimiento'], ['int-7', 'La función área'],
    ['int-8', 'Evaluar con primitivas y cambio neto'], ['int-9', 'Sustitución y simetría']]],
  ['int-tecnicas', 'Técnicas de Integración', [
    ['int-10', 'Integración por partes'], ['int-11', 'Potencias trigonométricas'], ['int-12', 'Sustitución trigonométrica'],
    ['int-13', 'Fracciones parciales'], ['int-14', 'Trapecio y Simpson']]],
  ['int-impropias', 'Integrales Impropias', [
    ['int-15', 'Intervalos infinitos'], ['int-16', 'Discontinuidades y comparación']]],
  ['int-volumen', 'Áreas y Sólidos', [
    ['int-17', 'Área entre curvas'], ['int-18', 'Secciones transversales y discos'], ['int-19', 'Arandelas'],
    ['int-20', 'Cascarones cilíndricos']]],
  ['int-curvas', 'Paramétricas y Polares', [
    ['int-21', 'Curvas paramétricas'], ['int-22', 'Longitud de arco y superficie'], ['int-23', 'Coordenadas polares'],
    ['int-24', 'Área y longitud en polares']]],
  ['int-fisica', 'Trabajo, Presión y Masa', [
    ['int-25', 'Trabajo y resortes'], ['int-26', 'Bombear líquidos'], ['int-27', 'Presión de líquidos'],
    ['int-28', 'Centro de masa y Pappus']]],
  ['int-sucesiones', 'Sucesiones', [
    ['int-29', 'Sucesiones y su límite'], ['int-30', 'Monotonía y recurrencias']]],
  ['int-series', 'Series y Convergencia', [
    ['int-31', 'Series geométricas y telescópicas'], ['int-32', 'Divergencia y prueba de la integral'], ['int-33', 'Pruebas de comparación'],
    ['int-34', 'Series alternantes'], ['int-35', 'Razón y raíz']]],
  ['int-taylor', 'Series de Taylor', [
    ['int-36', 'Radio e intervalo de convergencia'], ['int-37', 'Funciones como series'], ['int-38', 'Taylor y Maclaurin'],
    ['int-39', 'Aproximar con polinomios']]],
];
// El curso: integral.js le pone los mundos completos (units) y los que faltan (soon).
const COURSE_INT = {
  id: 'int', level: 'Semestre 2', name: 'Cálculo Integral', icon: '∫', color: '#00b386',
  tagline: 'Sumar lo infinitamente pequeño: áreas, volúmenes, trabajo y series.',
  units: [], soon: [],
};
const INT = (() => {
  const KIND = 'Cálculo Integral';
  // scenes: escenas de respaldo (guion); ex: ejercicios; items: [[nota de repaso, ejercicio]] para la evaluación del mundo.
  const leccion = (id, scenes, ex, items) => { INT_LEC[id] = { scenes, ex, items }; };
  return { ...ICF, leccion, KIND };
})();
