// Curso Preicfes Saber 11 (spec 2026-11-20-curso-preicfes): preparación para el examen de Estado de grado 11, con cinco
// componentes que se estudian por separado (como el Preuniversitario UdeA): al entrar se elige el componente y luego se ven solo
// sus mundos. Va después de data.js: arma el curso con los mundos de js/courses/preicfes-*.js y lo pone en COURSES después del
// Preuniversitario. Nace en borrador (supabase/migrations/20261120000001_curso_preicfes.sql) hasta la revisión docente.

// Formato único de lección (spec 2026-11-30-preicfes-formato-unico): la explicación va en tres tramos y entre uno y otro se
// practica; quedan siete ejercicios en la lección (dos, tres y dos). Lo que sale de la lección no se pierde: la pregunta A–D va a
// la práctica tipo examen de los simulacros (`simu`) y los demás juegos, con el de movimiento, al calentamiento del gimnasio (`gym`).
const PI_EN_LECCION = 7;
const PI_ZONA = new Set(['completa-solucion', 'caza-error']);
function piFormato(l) {
  const ex = l.ex, simu = ex.filter(e => e.game === 'opcion-examen'), zona = ex.filter(e => PI_ZONA.has(e.game));
  const tiros = ex.filter(e => e.params?.tiros && !simu.includes(e) && !zona.includes(e));
  const juegos = ex.filter(e => !simu.includes(e) && !zona.includes(e) && !tiros.includes(e));
  const k = Math.max(1, PI_EN_LECCION - zona.length), queda = [...juegos.slice(0, k), ...zona];
  const c2 = queda.length - Math.min(2, Math.max(1, queda.length - 2)), c1 = Math.max(1, Math.min(2, c2 - 1));
  return { ...l, ex: queda, gym: [...juegos.slice(k), ...tiros], simu,
    clip: { ...l.clip, xp: 0 }, more: [{ after: c1, xp: 1, scenes: [] }, { after: c2, xp: 2, scenes: [] }] };
}
// En el mapa, cada componente va en el orden de su ruta (PI_TEMARIO), no en el orden en que se cargan los archivos.
const piOrden = (b, u) => PI_TEMARIO[b].findIndex(t => t[0] === u.world);
// Práctica tipo examen por componente: las preguntas A–D que salieron de las lecciones, con el mundo para repasar.
const piPractica = units => Object.fromEntries(PI_BLOCKS.map(b => [b.id, units.filter(u => u.block === b.id).flatMap(u => u.lessons.flatMap(l =>
  (l.simu || []).map(e => ({ m: u.world, q: e.params.q, o: e.params.options, r: e.params.answer, e: e.explain, d: null }))))]));

const COURSE_PREICFES = {
  id: 'preicfes', level: 'Saber 11', name: 'Preicfes Saber 11', icon: '11', color: '#e879f9',
  tagline: 'Las cinco pruebas del examen de grado 11, una por una.',
  blocks: PI_BLOCKS,
  units: PI_BLOCKS.flatMap(b => PI_MUNDOS.filter(u => u.block === b.id).sort((x, y) => piOrden(b.id, x) - piOrden(b.id, y))
    .map(u => ({ ...u, lessons: u.lessons.map(piFormato),
      // Los laboratorios (preicfes-labs.js) se abren con el candado del primer nivel de su mundo.
      labs: (typeof PI_LABS === 'undefined' ? [] : PI_LABS).filter(l => l.world === u.world).map(l => ({ ...l, llave: l.tras || u.lessons[0].id })) }))),
  soon: piPendientes(PI_MUNDOS),
};
COURSE_PREICFES.practica = piPractica(COURSE_PREICFES.units);
// Huella de las preguntas de la práctica (va en su id, js/simulacros-icf.js). Se calcula aquí, con los enunciados: la app
// publicada abre sin ellos y tiene que reconocer igual un intento guardado.
const piHuella = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
COURSE_PREICFES.practicaHuella = piHuella(JSON.stringify(Object.entries(COURSE_PREICFES.practica).filter(([, l]) => l.length).map(([k, l]) => [k, l.map(x => [x.q, x.r])])));
COURSES.splice(COURSES.findIndex(c => c.id === 'preuda') + 1, 0, COURSE_PREICFES);
