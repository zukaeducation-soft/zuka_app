// Practicar (spec 2026-12-30-interfaz-nueva, pruebas tests/interfaz-nueva.test.js): todo lo que sirve para practicar un curso en un
// solo lugar del menú. Arriba, el entrenamiento de hoy; debajo, el gimnasio, la evaluación del mundo que se estudia y, si el curso
// los tiene, el diagnóstico y los simulacros (antes estaban escondidos: el gimnasio, en una pesa flotante que tapaba textos).

let prSub = null;   // 'simulacros': la lista de pruebas del curso, dentro de esta misma pestaña

// Lo de hoy: el entrenamiento que toca; si aún no hay lecciones hechas, la primera lección; si no hay nada, nada. Pura.
const prHoy = (rec, hayLeccion) => {
  const it = rec?.item, abierto = !!it && (!it.warm || it.open);
  return abierto ? { tipo: 'reto', item: it } : { tipo: hayLeccion ? 'leccion' : 'nada' };
};
// Las formas de practicar que tiene un curso, cada una con su nombre y lo que dice debajo. Pura.
function prFilas({ retos = 0, hechos = 0, examen = null, diag = false, diagN = 0, sims = 0, simsDe = 'prueba' }) {
  return [
    retos && { id: 'gimnasio', ico: 'gym', t: 'Gimnasio', s: hechos ? `Llevas ${hechos} ${hechos === 1 ? 'reto superado' : 'retos superados'}` : 'Retos por nivel, con un entrenador que te guía' },
    examen && { id: 'examen', ico: 'trophy', t: `Evaluación de ${examen.nombre}`, s: examen.best != null ? `Tu mejor resultado: ${examen.best} %` : 'Con reloj y un informe al final' },
    diag && { id: 'diagnostico', ico: 'target', t: 'Diagnóstico de entrada', s: diagN >= 5 ? 'Mira tu informe y tu plan' : diagN ? `Llevas ${diagN} de 5 secciones` : 'Descubre tu punto de partida' },
    sims && { id: 'simulacros', ico: 'clock', t: 'Simulacros', s: `${sims} ${simsDe}${sims === 1 ? '' : 's'} con reloj` },
  ].filter(Boolean);
}

// Cursos en los que se puede practicar: los comprados, los de prueba o del colegio y los que ya se están estudiando.
const prCursos = () => { const ids = new Set([...myCourses(), ...cursosConAcceso(), ...cursosInscritos()].map(c => c.id)); return cursosVisibles().filter(c => ids.has(c.id)); };
const prCurso = (cs = prCursos()) => cs.find(x => x.id === S.course) || cs[0] || null;   // el que pinta la pantalla
const prPruebas = c => (c.id === 'preicfes' ? PI_SIMULACROS.length : c.id === 'geo' ? GVA_PRUEBAS.length : (c.pruebas || []).length);

// Lo que toca practicar hoy en un curso y cómo se dice. Lo usan esta pantalla y Aprender (js/inicio.js).
const prMundo = (c, i) => (WORLDS[c.units[i]?.world] || {}).name || c.units[i]?.title || '';
function prPlan(c) {
  const ui = courseLevelUi(c, null, { done: S.done, last: S.lastLesson }), cur = currentLesson(c);
  const hoy = prHoy(gymRecommend(c, ui, S.done, S.unlockAll, S.gym || {}), !!cur), rUi = hoy.item ? gymUi(c, hoy.item) : ui, W = i => prMundo(c, i);
  const tit = hoy.tipo === 'reto' ? (hoy.item.warm ? 'Entrenamiento de hoy' : hoy.item.title) : hoy.tipo === 'leccion' ? 'Empieza con una lección' : 'Vas al día';
  const dice = hoy.tipo === 'reto' ? (hoy.item.warm ? `${hoy.item.steps.length} ejercicios ${c.units[rUi]?.lessons.some(isDone) ? 'de lo que ya viste en' : 'para entrar en calor en'} ${esc(W(rUi))}.` : `Un reto de ${esc(W(rUi))} en ${hoy.item.steps.length} pasos, con tu entrenador.`)
    : hoy.tipo === 'leccion' ? `Aquí se practica lo que ya aprendiste. Haz «${esc(cur.title)}» y vuelve.` : 'Repasa con el gimnasio o mide lo que sabes con una evaluación.';
  return { ui, cur, hoy, rUi, tit, dice };
}

function renderPracticar() {
  const cs = prCursos(), c = prCurso(cs);
  if (!c) {
    prSub = null;
    const cole = cuentaDeColegio();
    view.innerHTML = `<div class="pr"><header class="pr-cab"><h1>Practicar</h1></header>
      <section class="pr-vacio">${mascotSVG('think')}<div><h2>${cole ? 'Aún no tienes cursos' : 'Primero elige un curso'}</h2><p>${cole ? 'Cuando tu institución te asigne uno, aquí podrás practicar lo que aprendas.' : 'Cuando hagas tu primera lección, aquí tendrás entrenamientos y retos con lo que ya viste.'}</p>
      ${cole ? '' : '<button class="btn" type="button" data-pr-ir>Ver los cursos</button>'}</div></section></div>`;
    const ir = $('[data-pr-ir]', view); if (ir) ir.onclick = () => go(menuActivo('cursos', panelGestor()));
    return;
  }
  if (prSub === 'simulacros' && prPruebas(c)) return prSimulacros(c);
  prSub = null;
  const mine = S.gym || {}, { ui, cur, hoy, rUi, tit, dice } = prPlan(c), u = c.units[ui];
  const retos = gymRetos(c).flatMap(g => g.retos);
  const filas = prFilas({ retos: retos.length, hechos: retos.filter(r => mine[r.id]).length, examen: u?.exam ? { nombre: prMundo(c, ui), best: S.exams[u.exam.id]?.best ?? null } : null,
    diag: c.id === 'preicfes', diagN: c.id === 'preicfes' ? diagHechas().length : 0, sims: prPruebas(c), simsDe: c.id === 'preicfes' ? 'simulacro' : 'prueba' });
  if (cuentaDeColegio()) filas.push({ id: 'clips', ico: 'clips', t: 'Curiosidades', s: 'Videos cortos sobre matemáticas y ciencia' });   // su menú no tiene Explorar
  view.innerHTML = `<div class="pr">
    <header class="pr-cab"><h1>Practicar</h1>${cs.length > 1 ? `<div class="pr-cursos" role="group" aria-label="Curso">${cs.map(x => `<button type="button" data-pr-c="${x.id}" aria-pressed="${x === c}">${esc(x.name)}</button>`).join('')}</div>` : `<p>${esc(c.name)}</p>`}</header>
    <section class="pr-hoy"><span class="pr-lam wnode-art" aria-hidden="true">${(WORLDS[c.units[rUi]?.world] || {}).art || ''}</span>
      <div><h2>${esc(tit)}</h2><p>${dice}</p>${hoy.tipo === 'nada' ? '' : `<button class="btn" type="button" data-pr-hoy>${hoy.tipo === 'reto' ? 'Entrenar' : 'Ir a la lección'}</button>`}</div></section>
    ${filas.length ? `<ul class="pr-lista">${filas.map(f => `<li><button type="button" data-pr="${f.id}"><i class="pr-i" aria-hidden="true">${ICON[f.ico] || ICON.target}</i><span><b>${esc(f.t)}</b><small>${esc(f.s)}</small></span>${ICON.right}</button></li>`).join('')}</ul>` : ''}
  </div>`;
  $('.pr-cursos [aria-pressed="true"]', view)?.scrollIntoView({ inline: 'center', block: 'nearest' });   // con muchos cursos, el elegido siempre a la vista
  view.querySelectorAll('[data-pr-c]').forEach(b => { b.onclick = () => { S.course = b.dataset.prC; save(); renderPracticar(); $(`[data-pr-c="${S.course}"]`, view)?.focus({ preventScroll: true }); }; });
  const h = $('[data-pr-hoy]', view); if (h) h.onclick = () => { S.course = c.id; save(); if (hoy.tipo === 'reto') startReto(c, hoy.item); else startLesson(c, cur); };
  const A = {
    clips: () => { feedFilter = 'all'; go('clips'); },
    gimnasio: () => { S.course = c.id; save(); gymFocus = { course: c.id, ui }; go('gym'); view.scrollTop = 0; },
    examen: () => (planMotivo(u.exam.id) ? openBloqueo(u.exam.id) : openExamSheet(c, u)),
    diagnostico: () => { const D = diagD(), sig = SIM_PRUEBAS.find(([k]) => D.curso?.[k]) || SIM_PRUEBAS.find(([k]) => D.pruebas[k]?.estado !== 'hecha'); if (sig) diagAbre(sig[0]); else diagInforme(); },
    simulacros: () => { S.course = c.id; save(); prSub = 'simulacros'; renderPracticar(); view.scrollTop = 0; $('[data-back]', view).focus({ preventScroll: true }); },
  };
  view.querySelectorAll('[data-pr]').forEach(b => { b.onclick = A[b.dataset.pr]; });
}
// Los simulacros del curso: la misma sección que tenía su pantalla (Preicfes, Geometría Vectorial y Álgebra Lineal).
function prSimulacros(c) {
  view.innerHTML = `<div class="pr"><button class="world-back" type="button" data-back>${ICON.back}<span>Practicar</span></button><header class="pr-cab"><h1>${esc(c.name)}</h1></header>
    ${c.id === 'preicfes' ? simIcfHTML(c) : c.id === 'geo' ? gvaPruebasHTML(c) : cursoPruebasHTML(c)}</div>`;
  $('[data-back]', view).onclick = () => { prSub = null; renderPracticar(); $('[data-pr="simulacros"]', view)?.focus({ preventScroll: true }); };
  simIcfBind(view); gvaPruebasBind(view, c); cursoPruebasBind(view, c);
}
