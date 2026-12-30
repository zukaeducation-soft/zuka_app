// El molde único de una lección, contado como una historia (specs 2026-12-26-molde-unico y 2026-12-27-clases-narradas).
//   La historia (un caso real que deja una pregunta, y un paso con algo de otra lección) → 3 o 4 ideas (se explica dentro de la
//   historia, luego se manipula, luego se practica) → Dónde aparece → El error común → Un problema real y el final de la historia.
// xpMolde(id, { historia, recuerda, ideas: [[título, explicación, paso con predice, ['juego', …]]…], aparece, error, problema, final, cierre })
// Un paso con `conecta: '<lección>'` usa lo aprendido en ella: sale la etiqueta «Lo viste en…» (js/explora.js).
// Los pasos con `relato` cuentan la historia: su frase no entra al resumen del final, que solo guarda los conceptos.
// Los ejercicios van intercalados (`practica`, xpRuta en explora.js): los de cada idea tras ella, «caza-error» tras el error
// común y el resto (el juego en movimiento y la zona de examen) al final. Va después de explora-simula.js.
function xpMolde(id, o) {
  const caps = ['La historia', ...o.ideas.map(x => x[0]), 'Dónde aparece', 'El error común', 'Un problema real'], ult = caps.length - 1;
  EXPLORA[id] = {
    caps, molde: true,
    practica: { ...Object.fromEntries(o.ideas.map(([t, , , juegos]) => [t, juegos])), 'El error común': ['caza-error'] },
    pasos: [
      { ...o.historia, cap: 0, relato: true }, { ...o.recuerda, cap: 0 },
      ...o.ideas.flatMap(([, explica, prueba], k) => [{ ...explica, cap: k + 1 }, { ...prueba, cap: k + 1 }]),
      { ...o.aparece, cap: ult - 2, relato: true },
      { ...o.error, cap: ult - 1 },
      { ...o.problema, cap: ult }, { ...o.final, cap: ult, relato: true },
      { cap: ult, tipo: 'cierre', clave: id, real: '', texto: 'Esto fue lo que construiste. Falta un juego en movimiento y dos preguntas como las del examen.', idea: o.cierre },
    ],
  };
}
const xpLazo = (leccion, paso) => ({ ...paso, conecta: leccion });

// El mismo molde para las lecciones de Aritmética (spec 2026-12-27-aritmetica-narrada): de 3 a 6 ideas y los ocho ejercicios que ya
// tenía cada lección, sin zona de examen. xpNarra(id, { historia, recuerda, ideas: [[título, [juegos], paso, paso…]…],
//   aparece, error, errorJuegos: [juegos], problema: paso | [pasos], final, cierre })
// Cada idea abre con una explicación y sigue con lo que se mueve; el último ejercicio (el de movimiento) queda para el final.
function xpNarra(id, o) {
  const caps = ['La historia', ...o.ideas.map(x => x[0]), 'Dónde aparece', 'El error común', 'Un problema real'], ult = caps.length - 1;
  const practica = Object.fromEntries(o.ideas.filter(x => x[1].length).map(([t, juegos]) => [t, juegos]));
  if (o.errorJuegos?.length) practica['El error común'] = o.errorJuegos;
  EXPLORA[id] = {
    caps, molde: true, narra: true, practica,
    pasos: [
      { ...o.historia, cap: 0, relato: true }, { ...o.recuerda, cap: 0 },
      ...o.ideas.flatMap(([, , ...ps], k) => ps.map(p => ({ ...p, cap: k + 1 }))),
      { ...o.aparece, cap: ult - 2, relato: true },
      { ...o.error, cap: ult - 1 },
      ...[].concat(o.problema).map(p => ({ ...p, cap: ult })), { ...o.final, cap: ult, relato: true },
      { cap: ult, tipo: 'cierre', clave: id, real: '', texto: 'Esto fue lo que construiste. Te queda un último juego, en movimiento.', idea: o.cierre },
    ].map(p => (p.tipo === 'cierre' ? p : p.tipo === 'muestra' ? { ...p, recorre: true } : { ...p, revisa: true })),
  };
}
// Aritmética: primero se mueve la escena, después se responde y solo «Comprobar» califica (spec 2026-12-30-aritmetica-mover-y-comprobar).
// Lo que se dice al fallar, una fila por paso que se responde: xpAvisa(id, [[ayuda, [por qué no la opción 0, 1, 2; null la buena]]…]).
function xpAvisa(id, filas) {
  const ps = EXPLORA[id]?.pasos.filter(p => p.revisa);
  if (!ps) return;   // una prueba que carga solo parte de las explicaciones
  if (ps.length !== filas.length) throw new Error(`xpAvisa: ${id} tiene ${ps.length} pasos que se responden y llegaron ${filas.length}`);
  ps.forEach((p, k) => { [p.ayuda, p.no] = filas[k]; });
}
