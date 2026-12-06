// Mundo «icf-sc-participacion» (spec 2026-12-06-sociales-mapas): qué ejercicio sc- va después de cada capítulo de la explicación
// (`practica`, la usa xpRuta). La explicación misma está en explora-icf-sc-2.js y explora-icf-sc-2-pasos.js.
{
  const practica = (id, p) => { if (EXPLORA[id]) EXPLORA[id].practica = p; };
  practica('icf-sc-participacion-1', {
    'Desde cero: qué es participar': ['sc-linea'],
    'Elegir y decidir': ['sc-grafica'],
    'Cada mecanismo, su uso': ['sc-puerta', 'sc-ubica'],
    'Retirar del cargo': ['sc-camino'],
    'Más difícil: ganar no siempre basta': ['sc-urna'],
    'Ahora sí, un problema': ['sc-actores'],
  });
  practica('icf-sc-participacion-2', {
    'Dinero, conducta, delito': ['sc-puerta', 'sc-actores'],
    '¿Dónde están?': ['sc-poder'],
    'Los ojos de la gente': ['sc-camino'],
    'Más difícil: una falta, tres sanciones': ['sc-fuente', 'sc-causa'],
    'Ahora sí, un problema': ['sc-red'],
  });
  practica('icf-sc-participacion-3', {
    'La regla mayor': ['sc-linea'],
    'Tres caminos': ['sc-puerta', 'sc-poder'],
    '¿Por qué tan difícil?': ['sc-causa'],
    'Más difícil: los pasos y el límite': ['sc-camino', 'sc-urna'],
    'Ahora sí, un problema': ['sc-fuente'],
  });
}
