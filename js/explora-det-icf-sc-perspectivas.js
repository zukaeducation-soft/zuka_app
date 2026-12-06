// Lecciones muy detalladas del mundo «icf-sc-perspectivas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos sc- (spec 2026-12-06-sociales-mapas), qué ejercicio va después de cada capítulo de la explicación ampliada.
{
  const practica = {
    'icf-sc-perspectivas-1': { 'Desde cero: conflicto y actores': ['sc-actores'], 'Posición e interés': ['sc-fuente'], 'Muchos actores': ['sc-ubica', 'sc-ruta'],
      'Mismo lado, distinta razón': ['sc-grafica'], 'Más difícil: la tabla con un actor escondido': ['sc-causa'], 'Así lo pregunta el examen': ['sc-red'] },
    'icf-sc-perspectivas-2': { 'Desde cero: el lente de cada uno': ['sc-ubica'], 'El lente': ['sc-actores', 'sc-linea'], 'La misma acción': ['sc-fuente'],
      'Prejuicio': ['sc-grafica'], 'Más difícil: el prejuicio disfrazado de dato': ['sc-causa'], 'Así lo pregunta el examen': ['sc-tematico'] },
    'icf-sc-perspectivas-3': { 'Desde cero: qué es una salida': ['sc-actores'], '¿Se puede hacer?': ['sc-causa', 'sc-grafica'], '¿La van a cumplir?': ['sc-urna', 'sc-fuente'],
      'Más difícil: lo que no se negocia': ['sc-camino'], 'Así lo pregunta el examen': ['sc-tematico'] },
  };
  for (const [id, p] of Object.entries(practica)) if (typeof EXPLORA !== 'undefined' && EXPLORA[id]) EXPLORA[id].practica = p;
}
