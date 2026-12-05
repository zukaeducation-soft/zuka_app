// Lecciones muy detalladas del mundo «icf-en-corto» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Este mundo aún no tiene versión detallada; mientras tanto, sus ejercicios de idioma (spec 2026-12-05-ingles-idiomas) se
// intercalan entre los capítulos de la explicación ampliada (`practica`, como en xpDetalla).
{
  const practica = {
    'icf-en-corto-1': {
      'Desde cero: qué es un mensaje corto': ['en-parejas', 'en-arma'],
      '¿Quién le escribe a quién?': ['en-lee', 'en-arma'],
      '¿Para qué?': ['en-lee', 'en-hueco'],
      'Los datos y lo que se entiende': ['en-dialogo', 'en-arma'],
      'Más difícil: el dato que cambia': ['en-lee', 'en-hueco'],
      'Así lo pregunta el examen': ['en-lee', 'en-habla'],
    },
    'icf-en-corto-2': {
      'Desde cero: tema, idea y detalle': ['en-parejas', 'en-arma'],
      'La idea de todo el texto': ['en-lee', 'en-arma'],
      'Correct, wrong, doesn\'t say': ['en-lee', 'en-dialogo'],
      'La palabra por el contexto': ['en-hueco', 'en-arma'],
      'Más difícil: lo cierto que el texto no dice': ['en-lee', 'en-hueco'],
      'Así lo pregunta el examen': ['en-lee', 'en-habla'],
    },
  };
  for (const [id, p] of Object.entries(practica)) {
    const L = EXPLORA[id];
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`${id}: practica en un capítulo que no existe: «${t}»`);
    L.practica = p;
  }
}
