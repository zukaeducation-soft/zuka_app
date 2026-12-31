// Evaluaciones de fin de unidad (spec 2026-11-12-evaluaciones-algebra-u1-u3).
// unit.exam = { id, title, minutes, items: [{ lesson, review, ex }] }. Durante la evaluación corre un
// cronómetro, no se dice si cada respuesta es correcta, se puede saltar y la pista hace que la pregunta
// valga la mitad. Al final, examReport arma el informe: lo que se domina y lo que hay que repasar.

const EXAM_LEVELS = [
  { key: 'top', min: 90, title: '¡Dominas la unidad!', msg: 'Tus respuestas muestran que entiendes las ideas de esta unidad.' },
  { key: 'good', min: 70, title: '¡Vas muy bien!', msg: 'Entiendes casi todo. Repasa los temas marcados para afianzarlos.' },
  { key: 'mid', min: 50, title: 'Vas por buen camino', msg: 'Ya tienes una base. Repasa las lecciones marcadas y vuelve a intentarlo.' },
  { key: 'low', min: 0, title: 'Necesitas repasar', msg: 'Vuelve a las lecciones marcadas y repite la evaluación cuando estés listo.' },
];
const HINT_NOTE = 'Lo resolviste con pista: inténtalo de nuevo sin ella.';

// results[i] = { ok, hint, blank }. Correcta = 1 punto; con pista = ½; mal o en blanco = 0.
function examReport(exam, results) {
  const items = exam.items.map((it, i) => {
    const r = results[i] || {};
    const state = r.ok ? (r.hint ? 'hint' : 'ok') : r.blank ? 'blank' : 'bad';
    return { lesson: it.lesson, review: it.review, state, pts: state === 'ok' ? 1 : state === 'hint' ? 0.5 : 0 };
  });
  const n = items.length, pts = items.reduce((s, x) => s + x.pts, 0);
  const pct = n ? Math.round((100 * pts) / n) : 0;
  const lessons = [...new Set(items.map(x => x.lesson))];
  const mastered = lessons.filter(l => items.filter(x => x.lesson === l).every(x => x.state === 'ok'));
  const review = lessons.filter(l => !mastered.includes(l)).map(l => ({
    lesson: l,
    notes: [...new Set(items.filter(x => x.lesson === l && x.state !== 'ok').map(x => (x.state === 'hint' ? HINT_NOTE : x.review)))],
  }));
  return { pct, n, correct: items.filter(x => x.pts > 0).length, items, mastered, review, level: EXAM_LEVELS.find(lv => pct >= lv.min) };
}

const fmtClock = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

// Respuesta correcta de una pregunta, sin necesidad de haberla mostrado.
function examSolution(ex) {
  if (ex.type === 'play') {   // sin estado (null) los juegos con escena no evalúan y solo dan el texto; {} para los viejos de p5
    for (const st of [null, {}]) { try { const sol = GAMES[ex.game]?.grade(st, ex.params)?.solution; if (sol) return sol; } catch { /* sigue */ } }
    return '';
  }
  if (ex.type === 'input') return ex.answerText || `$${ex.answer}$${ex.suffix ? ' ' + ex.suffix : ''}`;
  if (ex.type === 'mc') return ex.options[ex.answer];
  return ex.answerText || '';
}

const examUnlocked = u => S.unlockAll || u.lessons.every(isDone);
// Color de la evaluación: el de su mundo (mundoColor, js/app.js); los simulacros, que juntan varios mundos, el acento de la app.
const examColor = (c, u) => { const ui = c.units.indexOf(u); return ui >= 0 && typeof mundoColor === 'function' ? mundoColor(c, ui) : 'var(--brand)'; };

function openExamSheet(c, u) {
  const E = u.exam, best = S.exams[E.id]?.best, open = examUnlocked(u), ui = c.units.indexOf(u);
  const w = (ui >= 0 && WORLDS[u.world]) || {}, n = E.items.length;
  const entran = [...new Set(E.items.map(it => it.lesson))].map(id => findLesson(id)?.l.title).filter(Boolean);
  openSheet(`<div class="ls ls-leccion exam-sheet" style="--c:${examColor(c, u)}">
    ${w.art ? `<div class="ls-banda" aria-hidden="true"><span class="world-art">${w.art}</span></div>` : ''}
    <div class="ls-cab"><span class="node exam ls-plato ${open ? 'current' : 'locked'}" aria-hidden="true">${plato(open ? ICON.trophy : ICON.lock)}</span>
      <div><p class="eyebrow">Evaluación${ui >= 0 ? ` · Mundo ${worldNo(c, ui)}` : ''}</p><h3>${esc(w.name || E.title)}</h3></div></div>
    ${best != null ? `<p class="ls-hecha">${ICON.trophy} Tu mejor resultado: ${best}%. Puedes mejorarlo.</p>` : ''}
    <ul class="ls-pasos">
      <li><i>${ICON.clock}</i><span><b>${E.minutes} min · ${n} preguntas</b><small>Si se acaba el tiempo, se entrega sola</small></span></li>
      <li><i>${ICON.target}</i><span><b>Sabrás cómo te fue al final</b><small>Recibes un informe pregunta por pregunta</small></span></li>
      <li><i>${ICON.right}</i><span><b>Puedes saltar</b><small>Y volver a esa pregunta después</small></span></li>
      <li><i>${ICON.bulb}</i><span><b>Hay pista</b><small>Pero si la usas, esa pregunta vale la mitad</small></span></li>
    </ul>
    ${entran.length ? `<p class="exam-entra"><b>Entra:</b> ${entran.map(esc).join(' · ')}</p>` : ''}
    ${open ? `<button class="btn" data-go>${best != null ? 'Repetir evaluación' : 'Empezar evaluación'}</button>`
      : '<p class="muted">Completa todas las lecciones del mundo para abrir la evaluación.</p><button class="btn" disabled>Bloqueada</button>'}
  </div>`, sh => sh.querySelector('[data-go]')?.addEventListener('click', () => { closeSheet(false); startExam(c, u); }));
}

function startExam(c, u) {
  const E = u.exam, n = E.items.length, back = tab;
  setGameCourse(c.id);   // paleta del curso en los juegos de la evaluación
  cleanup?.(); cleanup = null;
  const results = E.items.map(() => ({ ok: false, hint: false, blank: true }));
  const queue = E.items.map((_, i) => i), skipped = new Set();
  const t0 = Date.now(), deadline = t0 + E.minutes * 60000;
  let handle = null, finished = false, timer = null;

  const ov = $('#overlay');
  const neutra = typeof lecNeutra === 'function' && lecNeutra(c);   // paleta de lección (js/app.js)
  ov.innerHTML = `<div class="lesson exam${neutra ? ' lx' : ''}" style="--c:${neutra ? 'var(--brand)' : c.color}">
    ${lecTop(E.title || 'Evaluación del mundo', `<div class="exam-dots" aria-hidden="true">${E.items.map(() => '<i></i>').join('')}</div>`,
      `<span class="exam-clock" role="timer" aria-label="Tiempo restante">${ICON.clock}<b>${fmtClock(E.minutes * 60)}</b></span>`, false)}
    <div class="lesson-body"></div>
    <div class="lesson-foot exam-foot"><button class="btn ghost skip" type="button">Saltar</button><button class="btn main" type="button">Responder</button></div>
  </div>`;
  ov.classList.add('open');
  document.body.classList.add('in-lesson');
  const root = $('.lesson', ov), body = $('.lesson-body', ov), btn = $('.btn.main', ov), skip = $('.btn.skip', ov);
  const clock = $('.exam-clock', ov), dots = [...ov.querySelectorAll('.exam-dots i')];

  let soltarEscena = null;
  function teardown() { soltarEscena?.(); soltarEscena = null; handle?.destroy?.(); handle = null; }
  function close(to) {
    if (!finished) {
      return ask({ title: '¿Salir de la evaluación?', text: 'No se guardará tu resultado.', ok: 'Salir', cancel: 'Seguir', danger: true })
        .then(yes => { if (yes && lessonClose === close) { finished = true; close(to); } });
    }
    finished = true; clearInterval(timer); teardown();
    document.removeEventListener('keydown', onKey);
    ov.classList.remove('open'); ov.innerHTML = '';
    document.body.classList.remove('in-lesson');
    lessonClose = null;
    go(typeof to === 'string' ? to : back);
  }
  lessonClose = close;
  ov.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => close(); });

  function paintDots() {
    dots.forEach((d, i) => {
      d.className = i === queue[0] && !finished ? 'cur' : !results[i].blank ? 'done' : skipped.has(i) && queue.includes(i) ? 'skip' : queue.includes(i) ? '' : 'blank';
    });
  }

  function tick() {
    const left = (deadline - Date.now()) / 1000;
    clock.querySelector('b').textContent = fmtClock(left);
    clock.classList.toggle('low', left <= 60);
    if (left <= 0) finish(true);
  }

  function step() {
    teardown();
    body.scrollTop = 0;
    if (!queue.length) return finish(false);
    const i = queue[0], it = E.items[i];
    handle = renderExercise(body, it.ex, ok => { btn.disabled = !ok; });
    soltarEscena = lecAjusta($('.ex-area', body));
    $('.ex-kind', body).textContent = `Pregunta ${i + 1} de ${n} · ${it.ex.kind || EX_KIND[it.ex.type]}`;
    const hb = $('.hint-open', body);   // el de la pista, no «Cómo se juega» (también es .hint-btn)
    if (hb) {
      $('span', hb).textContent = results[i].hint ? 'Ver pista' : 'Ver pista · vale la mitad';
      if (results[i].hint) { hb.setAttribute('aria-expanded', 'true'); $('.hint-text', body).hidden = false; }
      hb.addEventListener('click', () => { results[i].hint = true; $('span', hb).textContent = 'Ver pista'; });
    }
    btn.textContent = 'Responder'; btn.disabled = true;
    skip.textContent = skipped.has(i) || queue.length === 1 ? 'Dejar en blanco' : 'Saltar';
    paintDots();
  }

  btn.onclick = () => {
    if (finished || btn.disabled) return;
    const i = queue.shift(), r = handle.check();
    results[i] = { ok: r.ok, hint: results[i].hint, blank: false };
    Sfx.tap(); step();
  };
  skip.onclick = () => {
    if (finished) return;
    const i = queue.shift();
    if (skipped.has(i) || !queue.length) results[i].blank = true;
    else { skipped.add(i); queue.push(i); }
    Sfx.tap(); step();
  };

  function finish(timeUp) {
    if (finished) return;
    finished = true; clearInterval(timer); teardown();
    dismissDialog();   // si se acabó el tiempo con «¿Salir?» abierto: el resultado ya se guarda y se muestra
    const used = Math.min(E.minutes * 60, Math.round((Date.now() - t0) / 1000));
    const rep = examReport(E, results), prev = S.exams[E.id];
    // Primera vez: hasta 25 XP según el resultado. Al repetir, solo lo que se mejore (y 2 XP por practicar).
    const xp = prev ? 2 + Math.max(0, Math.round((rep.pct - (prev.best ?? 0)) / 5)) : (rep.pct > 0 ? 5 : 0) + Math.round(rep.pct / 5);
    S.exams[E.id] = { best: Math.max(prev?.best ?? 0, rep.pct), last: rep.pct, at: Date.now() };
    addXP(xp); markStreak(); save();
    const title = id => findLesson(id)?.l.title || id;
    const lessonNo = id => { const uu = c.units.find(x => x.lessons.some(l => l.id === id)) || u, k = uu.lessons.findIndex(l => l.id === id); return k >= 0 ? `Nivel ${worldNo(c, c.units.indexOf(uu))}-${k + 1}` : ''; };   // en los simulacros, u junta lecciones de varios mundos
    const ICONS = { ok: ICON.check, hint: '½', bad: ICON.x, blank: '–' };
    const LABEL = { ok: 'Correcta', hint: 'Correcta con pista', bad: 'Incorrecta', blank: 'Sin responder' };
    const R = 54, L = 2 * Math.PI * R;
    root.classList.add('exam-done');
    clock.classList.remove('low');
    dots.forEach((d, i) => { d.className = rep.items[i].state; });
    // Informe (spec 2026-12-30-interfaz-nueva, «Etapa 3»): el resultado y, al lado en computador, qué repasar, qué se domina y cada pregunta.
    body.innerHTML = `<div class="exam-report er-cols lv-${rep.level.key}">
      <div class="er-res">
        ${rep.pct >= 90 ? '<canvas class="confetti"></canvas>' : ''}
        <div class="er-ring" role="img" aria-label="Resultado: ${rep.pct}%">
          <svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="${R}" class="er-track"/><circle cx="64" cy="64" r="${R}" class="er-val"
            stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - rep.pct / 100)}"/></svg><b>${rep.pct}%</b></div>
        <h2>${rep.level.title}</h2><p class="muted">${rep.level.msg}</p>
        <dl class="er-datos"><div><dt>Correctas</dt><dd>${rep.correct} de ${rep.n}</dd></div><div><dt>Tiempo</dt><dd>${fmtClock(used)} de ${E.minutes} min</dd></div>
          ${prev?.best != null ? `<div><dt>Tu mejor resultado antes</dt><dd>${prev.best} %</dd></div>` : ''}<div><dt>Experiencia</dt><dd>+${xp} XP</dd></div></dl>
        ${timeUp ? `<p class="er-timeup">${ICON.clock} Se acabó el tiempo: lo que faltaba cuenta como sin responder.</p>` : ''}
      </div>
      <div class="er-det">
      ${rep.review.length ? `<section class="er-sec er-rev"><h3>Para repasar</h3><ul class="er-lista">
        ${rep.review.map(r => `<li><button type="button" data-lesson="${r.lesson}"><span class="fin-ico">${ICON.bulb}</span><span><b>${esc(title(r.lesson))}</b>${r.notes.map(t => `<small>${tex(t)}</small>`).join('')}</span>${ICON.right}</button></li>`).join('')}</ul></section>` : ''}
      ${rep.mastered.length ? `<section class="er-sec er-good"><h3>Lo que dominas</h3><ul class="er-lista">
        ${rep.mastered.map(id => `<li><span class="fin-ico hecho">${ICON.check}</span><span><b>${esc(title(id))}</b></span></li>`).join('')}</ul></section>` : ''}
      <section class="er-sec"><h3>Pregunta por pregunta</h3><div class="er-lista">
        ${E.items.map((it, i) => { const s = rep.items[i].state; return `<details class="er-q ${s}">
          <summary><span class="er-ic">${ICONS[s]}</span><span><b>Pregunta ${i + 1}</b><small>${LABEL[s]} · ${esc(title(it.lesson))}</small></span></summary>
          <div class="er-q-body"><p>${tex(it.ex.q)}</p>
            <p class="fb-label">Respuesta correcta:</p><div class="fb-sol">${tex(window.katex && typeof texify === 'function' ? texify(examSolution(it.ex)) : examSolution(it.ex))}</div>
            ${it.ex.explain ? `<p class="fb-exp">${tex(it.ex.explain)}</p>` : ''}</div></details>`; }).join('')}
      </div></section></div>
    </div>`;
    skip.textContent = 'Repetir'; skip.classList.add('er-again'); skip.onclick = lecCalma(() => { close(); startExam(c, u); }, 600);
    btn.textContent = 'Continuar'; btn.disabled = false; btn.onclick = lecCalma(() => close(), 600);
    body.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => {
      const found = findLesson(b.dataset.lesson); close(); if (found) startLesson(found.c, found.l);
    });
    rep.pct >= 70 ? Sfx.win() : Sfx.tap();
    const cv = $('.confetti', body);
    if (cv) requestAnimationFrame(() => confetti(cv));
  }

  function onKey(e) {
    // En el informe Enter no cierra (sirve para abrir cada pregunta); tampoco cuando el foco está en otro botón.
    if (e.key === 'Enter' && !finished && !btn.disabled && !e.target.closest?.('button, summary, a, details')) { e.preventDefault(); btn.click(); }
  }
  document.addEventListener('keydown', onKey);
  timer = setInterval(tick, 500);
  step();
}
