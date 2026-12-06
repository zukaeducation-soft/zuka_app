// Lecciones muy detalladas del mundo «icf-sc-fuentes» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos sc- (spec 2026-12-06-sociales-mapas), qué ejercicio va después de cada capítulo de la explicación ampliada.
{
  const practica = {
    'icf-sc-fuentes-1': { 'Desde cero: qué es una fuente': ['sc-ubica'], 'Primaria o secundaria': ['sc-fuente', 'sc-linea'], 'Quién, para quién, para qué': ['sc-actores'],
      'El contexto y el silencio': ['sc-causa'], 'Más difícil: la misma fuente, dos usos': ['sc-camino'], 'Así lo pregunta el examen': ['sc-grafica'] },
    'icf-sc-fuentes-2': { 'Desde cero: qué es una prueba': ['sc-fuente'], 'Qué mide cada una': ['sc-grafica'], 'Los límites': ['sc-linea'],
      'Comparar y medir las palabras': ['sc-actores'], 'Más difícil: apoya, debilita o no pesa': ['sc-camino', 'sc-causa'], 'Así lo pregunta el examen': ['sc-tematico'] },
    'icf-sc-fuentes-3': { 'Desde cero: un dibujo que opina': ['sc-linea'], 'Leer una caricatura': ['sc-fuente', 'sc-camino'], 'La ironía': ['sc-actores'],
      'Leer un discurso': ['sc-causa', 'sc-ruta'], 'Más difícil: qué sostiene un discurso': ['sc-grafica'] },
  };
  for (const [id, p] of Object.entries(practica)) if (typeof EXPLORA !== 'undefined' && EXPLORA[id]) EXPLORA[id].practica = p;
}
