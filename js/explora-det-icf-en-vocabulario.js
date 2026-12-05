// Lecciones muy detalladas del mundo «icf-en-vocabulario» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-vocabulario-1', {
    'Desde cero: una palabra, dos sentidos': ['en-parejas'],
    'Mira alrededor': ['en-lee'],
    'Cada palabra y su compañía': ['en-arma', 'en-hueco'],
    'Verbos con partícula': ['en-arma', 'en-dialogo'],
    'Más difícil: las palabras que se disfrazan': ['en-arma', 'en-hueco'],
    'Así lo pregunta el examen': ['en-hueco', 'en-lee'],
    'Ahora sí, un problema': ['en-arma', 'en-habla'],
  });

  practica('icf-en-vocabulario-2', {
    'Desde cero: las cuatro clases de palabras': ['en-parejas'],
    'Familias': ['en-hueco', 'en-arma'],
    'Prefijos y -ed o -ing': ['en-hueco', 'en-arma'],
    'Conectores': ['en-dialogo', 'en-arma'],
    'Más difícil: el conector que suena bien y no cuadra': ['en-lee', 'en-hueco'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
