// El molde único de una lección (spec 2026-12-26-molde-unico): toda explicación escrita con xpMolde tiene el mismo orden.
//   El reto → de 3 a 4 ideas (predecir y mover, nombrar, practicar) → El error común → Un problema real → para terminar.
// xpMolde(id, { reto: paso, ideas: [[título, paso con predice, explicación, ['juego', …]]…], error: paso, problema: paso, cierre })
// Los ejercicios van intercalados (`practica`, xpRuta en explora.js): los de cada idea tras ella, «caza-error» tras el error
// común y el resto (el juego en movimiento y la zona de examen) al final. Va después de explora-simula.js.
function xpMolde(id, o) {
  const caps = ['El reto', ...o.ideas.map(x => x[0]), 'El error común', 'Un problema real'], ult = caps.length - 1;
  EXPLORA[id] = {
    caps, molde: true,
    practica: { ...Object.fromEntries(o.ideas.map(([t, , , juegos]) => [t, juegos])), 'El error común': ['caza-error'] },
    pasos: [
      { ...o.reto, cap: 0 },
      ...o.ideas.flatMap(([, prueba, nombra], k) => [{ ...prueba, cap: k + 1 }, { ...nombra, cap: k + 1 }]),
      { ...o.error, cap: ult - 1 },
      { ...o.problema, cap: ult },
      { cap: ult, tipo: 'cierre', clave: id, real: '', texto: 'Esto fue lo que construiste. Falta un juego en movimiento y dos preguntas como las del examen.', idea: o.cierre },
    ],
  };
}
