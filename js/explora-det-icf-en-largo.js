// Lecciones muy detalladas del mundo «icf-en-largo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-largo-1', {
    'Desde cero: un texto largo sin miedo': ['en-parejas'],
    'Primero, de qué trata': ['en-lee', 'en-arma'],
    'La misma idea, otras palabras': ['en-hueco', 'en-arma'],
    'Detalle o idea': ['en-dialogo', 'en-lee'],
    'Más difícil: la respuesta en otro párrafo y con otras palabras': ['en-hueco', 'en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });

  practica('icf-en-largo-2', {
    'Desde cero: quién escribe y para quién': ['en-parejas', 'en-lee'],
    '¿Para qué escribe?': ['en-arma', 'en-hueco'],
    'Hecho u opinión': ['en-dialogo', 'en-arma'],
    'Aceptar y limitar': ['en-hueco', 'en-arma'],
    'Más difícil: el tono': ['en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
