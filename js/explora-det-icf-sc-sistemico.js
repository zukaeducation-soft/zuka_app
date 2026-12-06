// Lecciones muy detalladas del mundo «icf-sc-sistemico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos sc- (spec 2026-12-06-sociales-mapas), qué ejercicio va después de cada capítulo de la explicación ampliada.
{
  const practica = {
    'icf-sc-sistemico-1': { 'Desde cero: causa y consecuencia': ['sc-mercado'], 'Detonante y fondo': ['sc-linea'], 'En cadena y en círculo': ['sc-causa', 'sc-red'],
      'Juntas no es por': ['sc-grafica'], 'Más difícil: consecuencia cercana y lejana': ['sc-ubica'], 'Así lo pregunta el examen': ['sc-ruta'] },
    'icf-sc-sistemico-2': { 'Desde cero: un problema con varias caras': ['sc-ubica'], 'Las dimensiones': ['sc-mercado', 'sc-red'], 'Chocan': ['sc-causa'],
      'Ceder en cada una': ['sc-actores'], 'Más difícil: el choque cambia con el tiempo': ['sc-grafica'], 'Así lo pregunta el examen': ['sc-tematico'] },
    'icf-sc-sistemico-3': { 'Desde cero: qué es intervenir': ['sc-linea', 'sc-mercado'], 'Lo que no se busca': ['sc-causa'], 'Para quién': ['sc-actores'],
      'Medir y corregir': ['sc-camino', 'sc-grafica'], 'Más difícil: cuando sale al revés': ['sc-red'] },
  };
  for (const [id, p] of Object.entries(practica)) if (typeof EXPLORA !== 'undefined' && EXPLORA[id]) EXPLORA[id].practica = p;
}
