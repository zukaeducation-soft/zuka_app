// Lecciones muy detalladas del mundo «icf-en-inferencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-inferencia-1', {
    'Desde cero: qué es inferir': ['en-parejas'],
    'Unir dos datos': ['en-lee', 'en-arma'],
    'Los gestos': ['en-dialogo', 'en-arma'],
    "Must, might, can't": ['en-hueco', 'en-arma'],
    'Más difícil: la inferencia que se pasa': ['en-lee', 'en-hueco'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });

  practica('icf-en-inferencia-2', {
    'Desde cero: qué es opinar': ['en-parejas', 'en-dialogo'],
    'Fact or opinion': ['en-arma', 'en-hueco'],
    'Opinion + reason': ['en-arma', 'en-lee'],
    'Agree, disagree, change': ['en-hueco', 'en-arma'],
    'Más difícil: de quién es la opinión': ['en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
