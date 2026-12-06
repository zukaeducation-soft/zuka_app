// Mundo «icf-sc-modelos» (spec 2026-12-06-sociales-mapas): qué ejercicio sc- va después de cada capítulo de la explicación
// (`practica`, la usa xpRuta). La explicación misma está en explora-icf-sc-10.js y explora-icf-sc-10-pasos.js.
{
  const practica = (id, p) => { if (EXPLORA[id]) EXPLORA[id].practica = p; };
  practica('icf-sc-modelos-1', {
    'Tres que se confunden': ['sc-poder'],
    'Poder y legitimidad': ['sc-puerta'],
    'Mirar a la gente': ['sc-ubica', 'sc-red'],
    'Más difícil: legal, legítimo, los dos o ninguno': ['sc-fuente', 'sc-grafica'],
    'Ahora sí, un problema': ['sc-actores'],
  });
  practica('icf-sc-modelos-2', {
    'Un modelo': ['sc-ubica'],
    'Cuatro lógicas': ['sc-puerta', 'sc-mercado'],
    'Evaluar una decisión': ['sc-grafica', 'sc-camino'],
    'Más difícil: la misma palabra, dos propuestas': ['sc-causa'],
    'Ahora sí, un problema': ['sc-actores'],
  });
}
