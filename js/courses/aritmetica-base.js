// Curso de Aritmética, mundos propios (spec 2026-12-01-aritmetica-mundos): operaciones, divisibilidad, signos, fracciones,
// decimales, logaritmos y medidas. Cada mundo vive en js/courses/aritmetica-<mundo>.js y hace ARI_MUNDOS.push(ARI.mundo(…));
// js/curso-aritmetica.js los pone en el curso junto a los cuatro que salieron de Álgebra. Va después de preicfes-base.js:
// los ejercicios se escriben con los mismos ayudantes (x, guion, leccion). ARI_HECHOS lista los mundos terminados.
const ARI_MUNDOS = [];
const ARI_HECHOS = [];
// Temario de los mundos propios: [mundo, título, [lecciones]]. Los ids de lección son <mundo>-1, -2…
const ARI_TEMARIO = [
  ['ari-operar', 'Operaciones con Naturales', ['El sistema decimal y el redondeo', 'Sumar y restar', 'Multiplicar', 'Dividir: cociente y residuo', 'El orden de las operaciones']],
  ['ari-divisibilidad', 'Divisibilidad y Primos', ['Múltiplos y divisores', 'Criterios de divisibilidad', 'Números primos y factorización', 'Máximo común divisor', 'Mínimo común múltiplo']],
  ['ari-signos', 'Números con Signo', ['Negativos, orden y valor absoluto', 'Sumar y restar con signos', 'Multiplicar y dividir con signos']],
  ['ari-fracciones', 'Fracciones', ['Qué es una fracción', 'Equivalentes, simplificar y comparar', 'Sumar y restar fracciones', 'Multiplicar y dividir fracciones', 'Problemas con fracciones']],
  ['ari-decimales', 'Decimales', ['Décimas, centésimas y milésimas', 'Sumar y restar decimales', 'Multiplicar y dividir decimales', 'Fracciones, decimales y notación científica']],
  ['ari-logaritmos', 'Logaritmos desde Cero', ['Qué es un logaritmo', 'Leyes de los logaritmos', 'Potencias, raíces y logaritmos juntos']],
  ['ari-medidas', 'Magnitudes y Medidas', ['Longitud, masa y capacidad', 'Área y volumen', 'Tiempo y velocidad']],
  ['ari-problemas', 'Problemas del Día a Día', ['El promedio', 'Repartos proporcionales', 'Interés simple', 'Problemas de varios pasos']],
];
// Mundos que vinieron de Álgebra y se rehicieron al estándar de los propios (spec 2026-12-03-aritmetica-revision):
// [{ world, lessons: [{ id, clip: { scenes }, ex }], items }]. js/curso-aritmetica.js cambia sus ejercicios, sus escenas
// de respaldo y las preguntas de su evaluación; conservan id, título, video y el id de la evaluación.
const ARI_REHECHOS = [];
// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): { idLección: [ejercicios] }, con los juegos de la lección y
// números más amables. js/curso-aritmetica.js los pone en `lesson.gym`.
const ARI_CALIENTA = {};
const ARI = (() => {
  const KIND = 'Aritmética';
  // Mundo con su evaluación: items = [[lección, nota de repaso, ejercicio]]; 1.5 minutos por pregunta.
  const mundo = (world, lessons, items) => {
    const fila = ARI_TEMARIO.find(t => t[0] === world), order = lessons.map(l => l.id);
    const exam = { id: `exam-${world}`, title: `Evaluación · ${fila[1]}`, minutes: 0, items: items.map(([lesson, review, ex]) => ({ lesson, review,
      ex: { ...ex, kind: ex.kind || KIND, canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } })) };
    exam.items.sort((a, b) => order.indexOf(a.lesson) - order.indexOf(b.lesson));
    exam.minutes = Math.max(8, Math.ceil(exam.items.length * 1.5));
    ARI_HECHOS.push(world);
    return { world, title: fila[1], lessons, exam };
  };
  // Rehacer un mundo heredado: mismas lecciones (por id), ejercicios y evaluación nuevos.
  const rehace = (world, lessons, items) => { ARI_REHECHOS.push({ world, lessons, items }); return world; };
  const calienta = (id, ex) => { ARI_CALIENTA[id] = ex; };
  return { ...ICF, mundo, rehace, calienta, KIND };
})();
