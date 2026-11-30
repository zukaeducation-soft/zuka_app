// Simulacros del Preicfes que el estudiante presenta por su cuenta (spec 2026-11-26-simulacros-preicfes). Cada simulacro tiene las
// cinco pruebas, de 24 preguntas A–D nuevas; cada prueba se presenta aparte, con reloj, y se revisa con explicaciones. Con las cinco
// presentadas sale el puntaje global de 0 a 500 (Lectura, Matemáticas, Sociales y Ciencias pesan 3; Inglés, 1). Los datos van en
// js/simulacro-icf-N.js (PI_SIMULACROS.push(…)); este archivo va después de simulacros.js (usa simTexto, simMate y SIM_L) y de
// saber11.js (escala, niveles y perfil). La prueba diagnóstica (js/diagnostico-icf.js, spec 2026-11-30-tamizaje-saber11) usa este
// mismo motor: un solo intento por área y su propia tarjeta arriba del curso.
const PI_SIMULACROS = [];
const SIM_PRUEBAS = [['lectura', 'Lectura Crítica'], ['matematicas', 'Matemáticas'], ['sociales', 'Sociales y Ciudadanas'], ['ciencias', 'Ciencias Naturales'], ['ingles', 'Inglés']];
const SIM_MIN = 48;   // minutos por prueba: dos por pregunta

// ---------------------------------------------------------------- lógica pura (se prueba en Node)
const simPuntaje = (aciertos, n) => Math.round(100 * aciertos / n);
const simGlobal = p => saberGlobal(p);
// El intento que cuenta para el colegio: el primero (repetir viendo las respuestas infla). Lo guardado antes solo tiene el último.
const simPrimero = r => r?.first || r?.last || null;
// Mundos para repasar: los que más errores tuvieron, en orden.
function simRepaso(items, resp) {
  const n = new Map();
  items.forEach((it, i) => { if (resp[i] !== it.r) n.set(it.m, (n.get(it.m) || 0) + 1); });
  return [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
// Ayudantes para escribir los datos: P(mundo, enunciado, opciones, índice correcto, explicación, texto?) y T(título, párrafos, tabla?).
const simP = (m, q, o, r, e, d) => ({ m, q, o, r, e, d: d ?? null });
const simT = (title, paras, tabla) => ({ title, paras, tabla });

// ---------------------------------------------------------------- pantalla
const simRes = id => (S.simIcf ||= {})[id] ||= {};
const simNotas = s => Object.fromEntries(SIM_PRUEBAS.map(([k]) => [k, simRes(s.id)[k]?.best ?? null]));
const simLlave = () => C_PREICFES()?.units.find(u => u.exam)?.exam.id;
const C_PREICFES = () => COURSES.find(c => c.id === 'preicfes');
// Práctica tipo examen (spec 2026-11-30-preicfes-formato-unico): las preguntas A–D que salieron de las lecciones, por componente,
// como una prueba más (sin puntaje global y con dos minutos por pregunta). Su id lleva la huella de las preguntas: si una versión
// nueva cambia el banco, un intento viejo no se califica contra otras preguntas (queda como de otra práctica).
const SIM_PRACTICA = 'pi-practica';
function simIcfPractica() {
  const p = C_PREICFES()?.practica || {}, pruebas = Object.fromEntries(Object.entries(p).filter(([, l]) => l.length));
  if (!Object.keys(pruebas).length) return null;
  return { id: `${SIM_PRACTICA}-${C_PREICFES().practicaHuella}`, titulo: 'Práctica de las lecciones', practica: true, textos: {}, pruebas };
}
const simDiag = () => (typeof PI_DIAG === 'undefined' ? null : PI_DIAG);
const simIcfDe = id => (simDiag() && id === simDiag().id ? simDiag() : id?.startsWith(SIM_PRACTICA) ? (s => (s?.id === id ? s : null))(simIcfPractica()) : PI_SIMULACROS.find(x => x.id === id));
const simMin = (s, pr) => s.minutos || (s.practica ? 2 * s.pruebas[pr].length : SIM_MIN);
// Califica y guarda una prueba (al entregar, o si el tiempo se acabó con el estudiante fuera).
function simIcfCalifica(s, pr, resp) {
  const L = s.pruebas[pr], pct = simPuntaje(resp.filter((o, i) => o === L[i].r).length, L.length), r = simRes(s.id);
  if (s.diag && r[pr]?.last) { delete S.simIcfCurso; save(); return r[pr].last.pct; }   // un solo intento
  const at = Date.now(), antes = simPrimero(r[pr]);
  r[pr] = { best: Math.max(r[pr]?.best ?? 0, pct), first: antes ? { pct: antes.pct, at: antes.at } : { pct, at }, last: { pct, resp: resp.slice(), at } };
  delete S.simIcfCurso; save();
  if (typeof estadoPronto === 'function') estadoPronto();   // el colegio lo ve en cuanto suba
  return pct;
}
// Una prueba que se venció mientras el estudiante estaba fuera queda calificada con lo que alcanzó a marcar.
function simIcfVence() {
  const c = S.simIcfCurso, s = c && simIcfDe(c.id);
  if (!c || c.fin > Date.now()) return null;
  if (!s) { delete S.simIcfCurso; save(); return null; }
  return { s, pr: c.pr, resp: c.resp, pct: simIcfCalifica(s, c.pr, c.resp) };
}
function simTextoIcf(t, abierto) {
  const tabla = t.tabla ? `<table class="simi-tabla">${t.tabla.map((f, i) => `<tr>${f.map(c => (i ? `<td>${simMate(c)}</td>` : `<th>${simMate(c)}</th>`)).join('')}</tr>`).join('')}</table>` : '';
  return simTexto(t, abierto).replace('</div></details>', `${tabla}</div></details>`);
}

function simIcfHTML(c) {
  if (c.id !== 'preicfes' || !PI_SIMULACROS.length) return '';
  simIcfVence();
  const llave = simLlave(), cerrado = typeof planMotivo === 'function' && llave && planMotivo(llave);
  return `<section class="simi" aria-label="Simulacros"><h2 class="comp-title">Simulacros</h2><p class="simi-p">Las cinco pruebas, con preguntas nuevas y reloj: ${SIM_MIN} minutos por prueba. Presenta cada una cuando quieras; con las cinco sale tu puntaje global.</p>
    ${PI_SIMULACROS.map(s => { const nt = simNotas(s), gl = simGlobal(nt), hechas = SIM_PRUEBAS.filter(([k]) => nt[k] != null).length;
      return `<article class="simi-card"><header><b>${esc(s.titulo)}</b><span>${gl != null ? `<strong>${gl}</strong> de 500` : `${hechas} de 5 pruebas`}</span></header>
      <div class="simi-pr">${SIM_PRUEBAS.map(([k, nom]) => `<button type="button" data-simi="${s.id}" data-pr="${k}"${cerrado ? ' data-lock="1"' : ''}><span>${esc(nom)}</span><small>${cerrado ? ICON.lock : S.simIcfCurso?.id === s.id && S.simIcfCurso.pr === k ? 'En curso: sigue' : nt[k] != null ? `${nt[k]} de 100 · ${saberNivel(k, nt[k]).t}` : 'Presentar'}</small></button>`).join('')}</div></article>`; }).join('')}${simIcfPracticaHTML(cerrado)}</section>`;
}
// ---------------------------------------------------------------- prueba diagnóstica
const simDiagHechas = () => SIM_PRUEBAS.filter(([k]) => simRes(simDiag().id)[k]?.last).length;
// Por dónde empezar: el área que quedó más lejos (hacia abajo) del promedio del país.
const simDiagFlojo = nt => SIM_PRUEBAS.filter(([k]) => nt[k] != null).sort((a, b) => (nt[a[0]] - SABER_NACIONAL[a[0]]) - (nt[b[0]] - SABER_NACIONAL[b[0]]))[0];
function simDiagPerfilHTML(nt) {
  const f = simDiagFlojo(nt);
  return `<p class="diag-gl"><b>${simGlobal(nt)}</b><span>de 500 · puntaje global estimado<small>Promedio del país en ${SABER_NACIONAL.anio}: ${SABER_NACIONAL.global}</small></span></p>
    ${saberRadar(SIM_PRUEBAS.map(p => p[0]), [{ n: 'Tú', v: nt, tipo: 'yo' }, { n: 'Promedio nacional', v: SABER_NACIONAL, tipo: 'pais' }])}
    <ul class="diag-niv">${SABER_PRUEBAS.map(([k, nom]) => `<li><span>${nom}</span><b>${nt[k]}</b><em class="n${saberNivel(k, nt[k]).n}">${saberNivel(k, nt[k]).t}</em></li>`).join('')}</ul>
    <button class="btn main" type="button" data-diag-ir="${f[0]}">Empieza por ${esc(f[1])}</button>`;
}
function simDiagHTML(c) {
  if (c.id !== 'preicfes' || !simDiag()) return '';
  simIcfVence();
  const s = simDiag(), nt = simNotas(s), hechas = simDiagHechas(), todo = hechas === SIM_PRUEBAS.length;
  const botones = `<div class="simi-pr">${SIM_PRUEBAS.map(([k, nom]) => `<button type="button" data-simi="${s.id}" data-pr="${k}"><span>${esc(nom)}</span><small>${S.simIcfCurso?.id === s.id && S.simIcfCurso.pr === k ? 'En curso: sigue' : nt[k] != null ? `${nt[k]} de 100 · ${saberNivel(k, nt[k]).t}` : `${s.pruebas[k].length} preguntas · ${s.minutos} min`}</small></button>`).join('')}</div>`;
  return `<section class="diag" aria-label="${s.titulo}"><header><h2 class="comp-title">${s.titulo}</h2><span>${todo ? 'Completa' : `${hechas} de 5 áreas`}</span></header>
    ${todo ? `${simDiagPerfilHTML(nt)}<details class="diag-mas"><summary>Ver mis respuestas</summary>${botones}</details>`
      : `<p class="simi-p">Descubre en qué nivel estás: ${s.pruebas.lectura.length} preguntas por área, ${s.minutos} minutos cada una y un solo intento. Puedes hacerla por partes.</p>${botones}`}</section>`;
}
// Mientras falte, también se ofrece en Inicio a quien tiene el curso.
function simDiagInicioHTML() {
  if (!simDiag() || !C_PREICFES() || !(typeof Cuenta !== 'undefined' && (Cuenta.accesos || []).some(a => a.curso === 'preicfes'))) return '';
  const n = simDiagHechas();
  if (n === SIM_PRUEBAS.length) return '';
  return `<section class="diag diag-aviso"><div><b>${simDiag().titulo} del Preicfes</b><small>${n ? `Llevas ${n} de 5 áreas` : 'Conoce tu nivel antes de empezar'}</small></div><button class="btn main sm" type="button" data-diag-abre>${n ? 'Seguir' : 'Empezar'}</button></section>`;
}

function simIcfPracticaHTML(cerrado) {
  const s = simIcfPractica(); if (!s) return '';
  const nt = simNotas(s);
  return `<article class="simi-card simi-practica"><header><b>${esc(s.titulo)}</b><span>Tipo examen · sin puntaje global</span></header>
      <div class="simi-pr">${SIM_PRUEBAS.filter(([k]) => s.pruebas[k]).map(([k, nom]) => `<button type="button" data-simi="${s.id}" data-pr="${k}"${cerrado ? ' data-lock="1"' : ''}><span>${esc(nom)}</span><small>${cerrado ? ICON.lock : S.simIcfCurso?.id === s.id && S.simIcfCurso.pr === k ? 'En curso: sigue' : nt[k] != null ? `${nt[k]} de 100` : `${s.pruebas[k].length} preguntas`}</small></button>`).join('')}</div></article>`;
}
function simIcfBind(root) {
  root.querySelectorAll('[data-simi]').forEach(b => { b.onclick = () => {
    if (b.dataset.lock) return openBloqueo(simLlave());
    const s = simIcfDe(b.dataset.simi); if (s) simIcfAbre(s, b.dataset.pr);
  }; });
  root.querySelectorAll('[data-diag-ir]').forEach(b => { b.onclick = () => { openBlock = { course: 'preicfes', id: b.dataset.diagIr }; openWorld = null; renderLearn(); }; });
  root.querySelectorAll('[data-diag-abre]').forEach(b => { b.onclick = () => openCourse('preicfes'); });
}

function simIcfAbre(s, pr) {
  const v = simIcfVence();
  if (v && v.s.id === s.id && v.pr === pr) return simIcfRevisa(s, pr, v.resp, v.pct, true);
  if (S.simIcfCurso && !simIcfDe(S.simIcfCurso.id)) { delete S.simIcfCurso; save(); }   // su prueba ya no existe
  const otra = S.simIcfCurso;
  if (otra && !(otra.id === s.id && otra.pr === pr)) {
    const os = simIcfDe(otra.id), on = SIM_PRUEBAS.find(x => x[0] === otra.pr)[1];
    return openSheet(`<div class="ls exam-sheet"><p class="eyebrow">Prueba en curso</p><h3>Termina primero ${esc(on)}</h3><p>Tienes ${esc(on)} de ${esc(os.titulo)} en curso y su reloj sigue corriendo. Termínala antes de empezar otra prueba.</p><button class="btn main" type="button" data-go>Seguir con ${esc(on)}</button></div>`, sh => {
      sh.querySelector('[data-go]').onclick = () => { closeSheet(false); simIcfPresenta(os, otra.pr, otra); };
    });
  }
  const nom = SIM_PRUEBAS.find(x => x[0] === pr)[1], r = simRes(s.id)[pr], cur = S.simIcfCurso;
  const sigue = cur && cur.id === s.id && cur.pr === pr && cur.fin > Date.now();
  if (s.diag && r?.last) return simIcfRevisa(s, pr, r.last.resp || [], r.last.pct);   // ya la presentó: solo se revisa
  openSheet(`<div class="ls exam-sheet"><p class="eyebrow">${esc(s.titulo)}</p><h3>${esc(nom)}</h3><p class="ls-meta"><span>${ICON.clock} ${simMin(s, pr)} min</span><span>${ICON.target} ${s.pruebas[pr].length} preguntas</span></p>
    <ul class="exam-rules"><li>Preguntas de selección múltiple con una sola respuesta: A, B, C o D.</li><li>El reloj no se detiene si sales; puedes volver mientras quede tiempo.</li><li>Puedes ir y volver entre preguntas. Al entregar verás cada respuesta explicada.</li>${s.diag ? '<li>Un solo intento: marca lo que de verdad sabes, para que tu punto de partida sea cierto.</li>' : ''}${r ? `<li>Tu mejor resultado: ${r.best} de 100. Puedes volver a presentarla.</li>` : ''}</ul>
    <button class="btn main" type="button" data-go>${sigue ? 'Seguir' : 'Empezar'}</button>${r?.last ? '<button class="btn ghost" type="button" data-rev>Ver mis respuestas</button>' : ''}</div>`, sh => {
    sh.querySelector('[data-go]').onclick = () => { closeSheet(false); simIcfPresenta(s, pr, sigue ? cur : null); };
    const rv = sh.querySelector('[data-rev]'); if (rv) rv.onclick = () => { closeSheet(false); simIcfRevisa(s, pr, r.last.resp, r.last.pct); };
  });
}

function simIcfPresenta(s, pr, cur) {
  if (typeof cleanup === 'function') { cleanup(); cleanup = null; }
  const L = s.pruebas[pr], n = L.length, nom = SIM_PRUEBAS.find(x => x[0] === pr)[1];
  const resp = cur ? cur.resp.slice() : L.map(() => -1), fin = cur ? cur.fin : Date.now() + simMin(s, pr) * 60000;
  let k = 0, listo = false, timer = 0;
  const guarda = () => { S.simIcfCurso = { id: s.id, pr, resp, fin }; save(); };
  guarda();
  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson exam simu"><div class="lesson-top"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="simu-t">${esc(nom)} · ${esc(s.titulo)}</b><span class="exam-clock" role="timer" aria-label="Tiempo restante">${ICON.clock}<b></b></span></div>
    <div class="lesson-body" tabindex="-1"></div><nav class="simu-nav" aria-label="Preguntas"></nav><div class="lesson-foot exam-foot"><button class="btn ghost skip" type="button">Anterior</button><button class="btn main" type="button">Siguiente</button></div></div>`;
  ov.classList.add('open'); document.body.classList.add('in-lesson');
  const body = $('.lesson-body', ov), nav = $('.simu-nav', ov), clock = $('.exam-clock', ov), ant = $('.skip', ov), sig = $('.btn.main', ov);
  const marca = j => { resp[k] = resp[k] === j ? -1 : j; guarda(); };
  function pinta(foco) {
    const p = L[k], t = p.d != null ? s.textos[p.d] : null;
    body.innerHTML = `<div class="simu-c${t ? ' con' : ''}">${t ? simTextoIcf(t, k === 0 || L[k - 1].d !== p.d || innerWidth >= 900) : ''}<div class="simu-q"><p class="ex-kind">Pregunta ${k + 1} de ${n}</p><p class="simu-e" id="simu-e">${simMate(p.q)}</p><div class="simu-ops" role="radiogroup" aria-labelledby="simu-e">${p.o.map((o, j) => `<button type="button" role="radio" aria-checked="${resp[k] === j}" tabindex="${(resp[k] < 0 ? 0 : resp[k]) === j ? 0 : -1}" data-o="${j}"><b>${SIM_L[j]}</b><span>${simMate(o)}</span></button>`).join('')}</div></div></div>`;
    body.querySelectorAll('[data-o]').forEach(b => { b.onclick = () => { marca(+b.dataset.o); Sfx.tap(); ops(+b.dataset.o); }; });
    ant.disabled = !k; sig.textContent = k === n - 1 ? 'Entregar' : 'Siguiente'; puntos(); body.scrollTop = 0; if (foco) body.focus({ preventScroll: true });
  }
  function ops(f) { body.querySelectorAll('[data-o]').forEach((b, j) => { b.setAttribute('aria-checked', resp[k] === j); b.tabIndex = (resp[k] < 0 ? 0 : resp[k]) === j ? 0 : -1; if (j === f) b.focus({ preventScroll: true }); }); puntos(); }
  function puntos() { nav.innerHTML = L.map((p, i) => `<button type="button" class="${i === k ? 'cur' : ''}${resp[i] >= 0 ? ' hecha' : ''}" data-i="${i}" aria-label="Pregunta ${i + 1}${resp[i] >= 0 ? ', respondida' : ''}"${i === k ? ' aria-current="true"' : ''}>${i + 1}</button>`).join(''); nav.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => { k = +b.dataset.i; pinta(true); }; }); nav.querySelector('.cur')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  ant.onclick = () => { if (k) { k--; pinta(true); } };
  sig.onclick = async () => {
    if (k < n - 1) { k++; return pinta(true); }
    const f = resp.filter(o => o < 0).length;
    if (await ask({ title: '¿Entregar la prueba?', text: f ? `Te ${f === 1 ? 'falta 1 pregunta' : `faltan ${f} preguntas`} por responder.` : 'Respondiste todas.', ok: 'Entregar', cancel: 'Seguir' })) entrega();
  };
  const tick = () => { const q = Math.max(0, (fin - Date.now()) / 1000); $('b', clock).textContent = fmtClock(q); clock.classList.toggle('low', q <= 60); if (q <= 0 && !listo) entrega(); };
  function entrega() {
    if (listo) return; listo = true; quita(); if (typeof dismissDialog === 'function') dismissDialog();
    const pct = simIcfCalifica(s, pr, resp);
    cierra(); simIcfRevisa(s, pr, resp, pct, true);
  }
  function tecla(e) { if (listo || document.querySelector('dialog[open], .dialog')) return; const b = e.target.closest?.('[data-o]'); if (b && ['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); const j = (+b.dataset.o + (e.key === 'ArrowDown' ? 1 : 3)) % 4; resp[k] = -1; marca(j); ops(j); } else if (/^[a-d]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) { const j = SIM_L.indexOf(e.key.toUpperCase()); resp[k] = -1; marca(j); ops(j); } }
  const quita = () => { clearInterval(timer); document.removeEventListener('keydown', tecla); };
  function cierra() { quita(); ov.classList.remove('open'); ov.innerHTML = ''; document.body.classList.remove('in-lesson'); lessonClose = null; }
  lessonClose = async () => { if (listo) return cierra(); if (await ask({ title: '¿Salir de la prueba?', text: 'El reloj sigue corriendo. Puedes volver desde el curso mientras te quede tiempo.', ok: 'Salir', cancel: 'Seguir', danger: true })) { if (listo) return; cierra(); go('learn'); } };
  $('[data-close]', ov).onclick = () => lessonClose();
  document.addEventListener('keydown', tecla);
  timer = setInterval(tick, 500); pinta(); tick();
}

function simIcfRevisa(s, pr, resp, pct, recien) {
  const L = s.pruebas[pr], nom = SIM_PRUEBAS.find(x => x[0] === pr)[1], ok = resp.filter((o, i) => o === L[i].r).length;
  const nt = simNotas(s), gl = simGlobal(nt), rep = simRepaso(L, resp).slice(0, 4).map(w => ({ w, u: C_PREICFES().units.find(u => u.world === w) })).filter(x => x.u);
  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson exam simu"><div class="lesson-top"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="simu-t">${esc(nom)} · ${esc(s.titulo)}</b></div><div class="lesson-body"><div class="simu-rev">
    <div class="simu-nota"><b>${pct}</b><span>de 100 · <strong>${saberNivel(pr, pct).t}</strong><small>${ok} de ${L.length} preguntas${recien || s.diag ? '' : ' · último intento'}</small></span></div>
    ${s.diag ? (gl != null ? simDiagPerfilHTML(nt) : `<p class="simi-gl">${5 - simDiagHechas() === 1 ? 'Te falta 1 área' : `Te faltan ${5 - simDiagHechas()} áreas`} para ver tu perfil completo y tu puntaje global.</p>`) : s.practica ? '<p class="simi-gl">Práctica con las preguntas tipo examen de tus lecciones: no cuenta para el puntaje global.</p>' : gl != null ? `<p class="simi-gl">Con las cinco pruebas, tu puntaje global en este simulacro es <b>${gl}</b> de 500.</p>` : `<p class="simi-gl">Te ${5 - SIM_PRUEBAS.filter(([k]) => nt[k] != null).length === 1 ? 'falta 1 prueba' : `faltan ${5 - SIM_PRUEBAS.filter(([k]) => nt[k] != null).length} pruebas`} para tener el puntaje global.</p>`}
    ${rep.length ? `<section class="er-sec er-rev"><h3>${ICON.bulb} Para repasar</h3>${rep.map(x => `<button class="btn ghost sm" type="button" data-w="${x.w}">${esc(x.u.title)} ${ICON.right}</button>`).join('')}</section>` : ''}
    ${L.map((p, i) => { const o = resp[i], bien = o === p.r; return `<details class="er-q ${bien ? 'ok' : 'bad'}"><summary><span class="er-ic">${bien ? ICON.check : o < 0 ? '–' : ICON.x}</span><span><small>Pregunta ${i + 1} · ${bien ? 'Correcta' : o < 0 ? 'Sin responder' : 'Incorrecta'}</small>${simMate(p.q)}</span></summary><div class="er-q-body">${p.d != null ? simTextoIcf(s.textos[p.d], false) : ''}<ol class="simu-op2">${p.o.map((x, j) => `<li class="${j === p.r ? 'ok' : j === o ? 'mal' : ''}"><b>${SIM_L[j]}</b><span>${simMate(x)}${j === p.r ? '<small>Correcta</small>' : j === o ? '<small>La que marcaste</small>' : ''}</span></li>`).join('')}</ol><p class="fb-exp">${simMate(p.e)}</p></div></details>`; }).join('')}
    </div></div><div class="lesson-foot"><button class="btn main" type="button">Continuar</button></div></div>`;
  ov.classList.add('open'); document.body.classList.add('in-lesson');
  const cierra = () => { ov.classList.remove('open'); ov.innerHTML = ''; document.body.classList.remove('in-lesson'); lessonClose = null; go('learn'); };
  lessonClose = cierra; $('[data-close]', ov).onclick = cierra; $('.lesson-foot .btn', ov).onclick = cierra;
  ov.querySelectorAll('[data-diag-ir]').forEach(b => { b.onclick = () => { cierra(); S.course = 'preicfes'; openBlock = { course: 'preicfes', id: b.dataset.diagIr }; openWorld = null; save(); go('learn'); }; });
  ov.querySelectorAll('[data-w]').forEach(b => { b.onclick = () => {
    const c = C_PREICFES(), i = c.units.findIndex(u => u.world === b.dataset.w); cierra();
    S.course = c.id; openBlock = { course: c.id, id: c.units[i].block }; openWorld = { course: c.id, i }; save(); go('learn');
  }; });
}
