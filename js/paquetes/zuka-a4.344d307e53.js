// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/exercises.js
// Tipos de ejercicio: opción múltiple, respuesta numérica, deslizador interactivo y ordenar pasos.
// Cada uno devuelve { check() → { ok, solution }, lock(ok), key?(n), destroy?() }.

function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Acepta "2.5", "2,5", "-3" o fracciones "3/4".
function parseNum(s) {
  s = String(s).trim().replace(/\s/g, '').replace(',', '.');
  if (!s) return NaN;
  const fr = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
  return fr ? +fr[1] / +fr[2] : Number(s);
}

const EX_KIND = { mc: 'Elige la respuesta', input: 'Escribe la respuesta', slider: 'Experimenta', order: 'Ordena', play: 'Juega' };

const EX = {
  mc(area, ex, ready) {
    const order = shuffle(ex.options.map((_, i) => i));
    let sel = null;
    area.innerHTML = `<div class="opts">${order.map((i, k) =>
      `<button class="opt" data-i="${i}"><span class="key">${k + 1}</span><span>${tex(ex.options[i])}</span></button>`).join('')}</div>`;
    const btns = [...area.querySelectorAll('.opt')];
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.classList.toggle('sel', x === b));
      sel = +b.dataset.i;
      ready(true); Sfx.tap();
    }));
    return {
      check: () => ({ ok: sel === ex.answer, solution: ex.options[ex.answer] }),
      key: k => btns[+k - 1]?.click(),
      lock() {
        btns.forEach(b => {
          b.disabled = true;
          if (+b.dataset.i === ex.answer) b.classList.add('right');
          else if (b.classList.contains('sel')) b.classList.add('wrong');
        });
      },
    };
  },

  input(area, ex, ready) {
    area.innerHTML = `<label class="num">${ex.prefix ? `<span>${tex(ex.prefix)}</span>` : ''}
      <input inputmode="decimal" autocomplete="off" enterkeyhint="done" placeholder="Tu respuesta" aria-label="Respuesta">
      ${ex.suffix ? `<span class="unit">${esc(ex.suffix)}</span>` : ''}</label>
      <p class="hint">Puedes escribir decimales o fracciones (ej. 3/4).</p>`;
    const inp = area.querySelector('input');
    inp.addEventListener('input', () => ready(inp.value.trim() !== ''));
    setTimeout(() => { if (typeof guideOpen === 'undefined' || !guideOpen) inp.focus({ preventScroll: true }); }, 300);   // con la guía abierta, el teclado espera
    return {
      check() {
        // «400.000» con puntos de miles: si la respuesta es un entero grande, los puntos separan miles.
        const raw = inp.value.trim(), miles = Number.isInteger(ex.answer) && Math.abs(ex.answer) >= 1000 && /^-?\d{1,3}(\.\d{3})+$/.test(raw);
        const v = miles ? +raw.replace(/\./g, '') : parseNum(inp.value), tol = ex.tol ?? 0.001 * Math.max(1, Math.abs(ex.answer));
        return { ok: Math.abs(v - ex.answer) <= tol, solution: ex.answerText || `$${ex.answer}$${ex.suffix ? ' ' + ex.suffix : ''}` };
      },
      lock(ok) { inp.disabled = true; inp.parentElement.classList.add(ok ? 'right' : 'wrong'); },
    };
  },

  slider(area, ex, ready) {
    area.innerHTML = `<div class="play"><div class="game-stage">
      <div class="sim"><canvas aria-hidden="true"></canvas></div>
      <div class="sim-controls">
        <input type="range" class="range" min="${ex.min}" max="${ex.max}" step="${ex.step}" value="${ex.init}" aria-label="Valor de la simulación">
        <div class="range-ends"><span>${ex.min}</span><span>${ex.max}</span></div>
        <output class="readout"></output>
      </div></div></div>`;
    const cv = area.querySelector('canvas'), ctx = cv.getContext('2d');
    const range = area.querySelector('.range'), readout = area.querySelector('.readout');
    let val = +ex.init;
    const fill = () => range.style.setProperty('--fill', ((val - ex.min) / (ex.max - ex.min)) * 100 + '%');
    const draw = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (!r.width) return;
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = PALETTE.card; ctx.fillRect(0, 0, r.width, r.height);
      const pad = Math.max(30, r.width * 0.08);
      drawViz(ctx, ex.viz, 1, { x: pad, y: 14, w: r.width - pad - 14, h: r.height - 38 }, val, PALETTE);
    };
    const update = () => { readout.innerHTML = tex(ex.readout ? ex.readout(val) : String(val)); fill(); draw(); };
    range.addEventListener('input', () => { val = +range.value; update(); ready(true); });
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    update();
    const game = area.querySelector('.play');
    return {
      check: () => ({ ok: ex.check(val), solution: ex.answerText }),
      lock(ok) { range.disabled = true; game.classList.add(ok ? 'right' : 'wrong'); },
      guideHost: game,
      destroy() { ro.disconnect(); theme.disconnect(); },
    };
  },

  order(area, ex, ready) {
    let pool = shuffle(ex.items.map((_, i) => i));
    while (ex.items.length > 1 && pool.every((v, i) => v === i)) pool = shuffle(pool);
    const picked = [];
    let locked = false;
    const tile = (i, from) => `<button class="tile" data-i="${i}" data-from="${from}"${locked ? ' disabled' : ''}>${tex(ex.items[i])}</button>`;
    const render = () => {
      area.innerHTML = `<div class="slots">${picked.length
        ? picked.map((i, k) => `<div class="slot"><span class="slot-n">${k + 1}</span>${tile(i, 'picked')}</div>`).join('')
        : '<span class="slots-hint">Toca las fichas en el orden correcto</span>'}</div>
        <div class="bank">${pool.map(i => tile(i, 'pool')).join('')}</div>`;
      area.querySelectorAll('.tile').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.i;
        const [from, to] = b.dataset.from === 'pool' ? [pool, picked] : [picked, pool];
        from.splice(from.indexOf(i), 1); to.push(i);
        Sfx.tap(); render(); ready(pool.length === 0);
      }));
    };
    render();
    return {
      check: () => ({ ok: picked.every((v, i) => v === i), solution: ex.items.join(' → ') }),
      lock(ok) { locked = true; render(); area.querySelector('.slots').classList.add(ok ? 'right' : 'wrong'); },
    };
  },
};

// El enunciado sin TeX, para el nombre accesible del lienzo: las fracciones se leen «a sobre b».
function texLeido(q) {
  return String(q || '').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1 sobre $2').replace(/\\[,;:! ]/g, ' ').replace(/\$|\\[a-zA-Z]+|[{}]/g, ' ').replace(/\s+/g, ' ').trim();
}

// Minijuego de p5.js: adapta GAMES[ex.game] (js/games/) al contrato de los demás ejercicios.
EX.play = (area, ex, ready) => {
  const game = GAMES[ex.game];
  area.innerHTML = '<div class="play"><div class="game-stage"></div></div>';
  const box = area.querySelector('.play');
  const stage = box.firstElementChild;
  if (!game) {
    stage.innerHTML = '<p class="play-msg">Este juego no está disponible.</p>';
    return { check: () => ({ ok: false, solution: '' }), lock() {}, destroy() {} };
  }
  let inst, disposed = false;
  function launch() {
    stage.replaceChildren();
    stage.setAttribute('aria-busy', 'true');
    ready(false);
    const guideAuto = !ex.exam && (typeof S === 'undefined' || S.guideAuto !== false);
    stage.dataset.guideAuto = String(guideAuto);
    if (ex.exam || box.closest('.exam')) stage.dataset.examen = '1'; else delete stage.dataset.examen;
    // En una lección con explicación Explora, los juegos suenan como ella.
    const sfx = typeof XP_SFX !== 'undefined' && box.closest('.xp-lesson') ? XP_SFX : Sfx;
    stage.dataset.label = `Juego: ${texLeido(ex.q).slice(0, 200)}`;
    const next = inst = game.create(stage, ex.params, { ready, sfx, palette: PALETTE, tex, guideAuto });
    Promise.resolve(next.loaded).then(() => {
      if (!disposed && inst === next) stage.removeAttribute('aria-busy');
    }, () => {
      if (disposed || inst !== next) return;
      next.destroy();
      inst = null;
      stage.removeAttribute('aria-busy');
      stage.innerHTML = '<div class="play-msg"><p role="status">El juego no pudo cargar.</p><button type="button" class="hint-btn">Reintentar</button></div>';
      stage.querySelector('button').onclick = launch;
      ready(false);
    });
  }
  launch();
  return {
    check: () => game.grade(inst.getState(), ex.params),
    lock: ok => { inst.lock(ok); box.classList.add(ok ? 'right' : 'wrong'); playFx(box, ok); },
    destroy: () => { disposed = true; inst?.destroy(); },
    demo: () => inst?.demo?.(),
    guideHost: box,
    // Aprendizaje activo: el estado para diagnosticar el error, y el ensayo (la escena ejecuta la respuesta sin mostrar la buena).
    state: () => inst?.getState?.(),
    ensaya: () => !!inst?.ensaya?.(),
    sigue: () => inst?.sigue?.(),
  };
};

// ── Aprendizaje activo (spec 2026-12-04-aprendizaje-activo) ──────────────────────────────────────────────────────────
// Fase 1, en prueba en cuatro lecciones: al primer fallo no se muestra la solución; se dice por qué esa idea falla y se
// deja corregir. Las demás lecciones siguen como estaban hasta que el usuario apruebe el piloto.
const ACTIVO_PILOTO = new Set(['pu-cm-1', 'icf-ma-lineal-1', 'alg-0a', 'trig-41a']);
const activoEn = id => ACTIVO_PILOTO.has(id);

// Pura. El mensaje del error típico en que cae el estado `s`: primero los `errores` del ejercicio, luego los del juego
// ([{ si(s, p), dice | dice(s, p), ej(p) → estado de ejemplo }]) y, si no, el `aviso` de su armazón. '' si no hay.
function errorTipico(ex, s) {
  const g = ex && ex.type === 'play' ? GAMES[ex.game] : null;
  if (!g || s == null) return '';
  for (const e of [...(ex.errores || []), ...(g.errores || [])]) {
    try { if (e.si(s, ex.params)) return String(typeof e.dice === 'function' ? e.dice(s, ex.params) : e.dice || ''); } catch (er) { /* un error mal escrito no tumba la lección */ }
  }
  try { return String((g.aviso && g.aviso(s, ex.params)) || ''); } catch (er) { return ''; }
}

// Pura. Juegos que ya traen sus intentos dentro (tiros, lanzamientos): al fallar no queda nada por ajustar, se empiezan de nuevo.
function sinReintento(ex) {
  const g = ex && ex.type === 'play' ? GAMES[ex.game] : null;
  return !!(g && (g.tiros || g.tira || g.intentos));
}

// Pista: un botón bajo el enunciado que, al tocarlo, deja ver un empujón (sin regalar la respuesta).
function hintBlock(ex) {
  const guide = typeof guideButton === 'function' ? guideButton(ex) : '';
  if (!ex.hint && !guide) return '';
  return `<div class="ex-hint"><div class="ex-tools">${guide}${ex.hint ? `<button type="button" class="hint-btn hint-open">${ICON.bulb}<span>Ver pista</span></button>` : ''}</div>`
    + (ex.hint ? `<p class="hint-text" hidden>${ICON.bulb}<span>${tex(ex.hint)}</span></p>` : '') + '</div>';
}

// Bajo el enunciado van «Cómo se juega» y «Ver pista». En los juegos la ayuda comparte el área de trabajo.
function renderExercise(el, ex, ready) {
  const practice = ex.type === 'play' || ex.type === 'slider';
  const exam = ex.exam || !!el.closest('.exam');
  const kind = !practice || exam ? `<p class="ex-kind">${ex.kind || EX_KIND[ex.type]}</p>` : '';
  el.innerHTML = `<div class="ex${practice ? ' practice' : ''}"><header class="ex-head">${kind}<h2 class="ex-q">${tex(ex.q)}</h2></header>${hintBlock(ex)}<div class="ex-area"></div></div>`;
  const gb = el.querySelector('.guide-btn');
  const focusInput = () => el.querySelector('.num input:not(:disabled)')?.focus({ preventScroll: true });
  let guide = null, closePractice;
  if (!practice && typeof guideWanted === 'function' && guideWanted(ex)) guide = openGuide(ex, { auto: true, onClose: focusInput });
  const hb = el.querySelector('.hint-open');
  if (hb) hb.onclick = () => { hb.hidden = true; el.querySelector('.hint-text').hidden = false; Sfx.tap(); };
  const area = el.querySelector('.ex-area'), h = EX[ex.type](area, { ...ex, exam }, ready), destroy = h.destroy;
  if (gb && practice) {
    const replay = GAMES[ex.game]?.demo ? h.demo : undefined;
    closePractice = mountPracticeGuide(h.guideHost || area, gb, { ...ex, exam }, !exam && guideWanted(ex), replay);
  } else if (gb) {
    gb.onclick = () => { Sfx.tap(); guide = openGuide(ex); };
  }
  h.destroy = () => { closePractice?.(); if (guide && guideOpen === guide) guide.close(true); destroy?.(); };
  return h;
}
;
//#archivo js/medida.js
// Medida por ejercicio (spec 2026-12-04-aprendizaje-activo, fase 0): qué pasa en cada ejercicio de una lección. Solo cuentas
// por lección y juego (a la primera, al segundo intento, fallado, dejado, con pista): nada de quién ni de qué respondió.
// Se junta en el equipo y sube sumado a la tabla `medida_ejercicios` (la lee el administrador en /admin#aprendizaje).
const MEDIDA_LLAVE = 'zuka-medida', MEDIDA_ID = /^[a-z0-9][a-z0-9-]{0,59}$/, MEDIDA_TOPE = 60;

// Pura: la ficha de un ejercicio visto, o null si los nombres no sirven.
function medidaFicha(leccion, juego, { fallos = 0, ok = false, pista = false, dejo = false } = {}) {
  if (!MEDIDA_ID.test(String(leccion || '')) || !MEDIDA_ID.test(String(juego || ''))) return null;
  const r = dejo ? 'dejado' : !ok ? 'fallado' : fallos ? 'segunda' : 'primera';
  return { l: leccion, j: juego, r, pista: pista ? 1 : 0 };
}

// Pura: suma una ficha a la tabla { 'lección|juego': [vistos, primera, segunda, fallados, pistas, dejados] } y devuelve otra tabla.
function medidaSuma(tabla, f) {
  if (!f) return tabla;
  const k = `${f.l}|${f.j}`, v = [...(tabla[k] || [0, 0, 0, 0, 0, 0])];
  v[0]++; v[{ primera: 1, segunda: 2, fallado: 3, dejado: 5 }[f.r]]++; v[4] += f.pista ? 1 : 0;
  return { ...tabla, [k]: v };
}

// Pura: la tabla como filas para la base.
function medidaFilas(tabla) {
  return Object.entries(tabla).map(([k, v]) => {
    const [leccion, juego] = k.split('|');
    return { leccion, juego, vistos: v[0], primera: v[1], segunda: v[2], fallados: v[3], pistas: v[4], dejados: v[5] };
  });
}

const medidaLee = () => { try { return JSON.parse(localStorage.getItem(MEDIDA_LLAVE)) || {}; } catch (e) { return {}; } };
const medidaGuarda = t => { try { Object.keys(t).length ? localStorage.setItem(MEDIDA_LLAVE, JSON.stringify(t)) : localStorage.removeItem(MEDIDA_LLAVE); } catch (e) { /* sin almacenamiento no se mide */ } };

// Anota lo que pasó en un ejercicio. No sube nada: eso lo hace medidaSube al terminar o dejar la lección.
function medidaAnota(leccion, juego, que) { medidaGuarda(medidaSuma(medidaLee(), medidaFicha(leccion, juego, que))); }

// Sube lo juntado y lo borra del equipo solo si la base lo recibió. En el computador de desarrollo no manda nada.
let medidaSubiendo = false;
function medidaSube() {
  if (medidaSubiendo || typeof location === 'undefined' || /^(localhost|127\.0\.0\.1)$|\.localhost$/.test(location.hostname)) return;
  let cuenta = null;
  try { cuenta = Cuenta; } catch (e) { return; }
  if (!cuenta || !cuenta.sb || !cuenta.user || cuenta.user.offline) return;
  const tabla = medidaLee(), filas = medidaFilas(tabla).slice(0, MEDIDA_TOPE);
  if (!filas.length) return;
  medidaSubiendo = true;
  Promise.resolve(cuenta.sb.rpc('medida_guardar', { p: filas })).then(r => {
    if (r && r.error) return;
    const queda = medidaLee();          // lo anotado mientras subía se conserva
    for (const f of filas) {
      const k = `${f.leccion}|${f.juego}`, a = queda[k], b = tabla[k];
      if (!a) continue;
      const resto = a.map((x, i) => x - b[i]);
      if (resto.some(x => x > 0)) queda[k] = resto.map(x => Math.max(0, x)); else delete queda[k];
    }
    medidaGuarda(queda);
  }).catch(() => {}).finally(() => { medidaSubiendo = false; });
}
;
//#archivo js/exam.js
// Evaluaciones de fin de unidad (spec 2026-11-12-evaluaciones-algebra-u1-u3).
// unit.exam = { id, title, minutes, items: [{ lesson, review, ex }] }. Durante la evaluación corre un
// cronómetro, no se dice si cada respuesta es correcta, se puede saltar y la pista hace que la pregunta
// valga la mitad. Al final, examReport arma el informe: lo que se domina y lo que hay que repasar.

const EXAM_LEVELS = [
  { key: 'top', min: 90, title: '¡Dominas la unidad!', msg: 'Tus respuestas muestran que entiendes las ideas de esta unidad.' },
  { key: 'good', min: 70, title: '¡Vas muy bien!', msg: 'Entiendes casi todo. Repasa los temas marcados para afianzarlos.' },
  { key: 'mid', min: 50, title: 'Vas por buen camino', msg: 'Ya tienes una base. Repasa las lecciones marcadas y vuelve a intentarlo.' },
  { key: 'low', min: 0, title: 'Necesitas repasar', msg: 'Vuelve a las lecciones marcadas, mira sus videos y repite la evaluación cuando estés listo.' },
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
  ov.innerHTML = `<div class="lesson exam${neutra ? ' lx' : ''}" style="--c:${neutra ? examColor(c, u) : c.color}">
    <div class="lesson-top">
      <button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button>
      <div class="exam-dots" aria-hidden="true">${E.items.map(() => '<i></i>').join('')}</div>
      <span class="exam-clock" role="timer" aria-label="Tiempo restante">${ICON.clock}<b>${fmtClock(E.minutes * 60)}</b></span>
    </div>
    <div class="lesson-body"></div>
    <div class="lesson-foot exam-foot"><button class="btn ghost skip" type="button">Saltar</button><button class="btn main" type="button">Responder</button></div>
  </div>`;
  ov.classList.add('open');
  document.body.classList.add('in-lesson');
  const root = $('.lesson', ov), body = $('.lesson-body', ov), btn = $('.btn.main', ov), skip = $('.btn.skip', ov);
  const clock = $('.exam-clock', ov), dots = [...ov.querySelectorAll('.exam-dots i')];

  function teardown() { handle?.destroy?.(); handle = null; }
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
    $('.ex-kind', body).textContent = `Pregunta ${i + 1} de ${n} · ${it.ex.kind || EX_KIND[it.ex.type]}`;
    const hb = $('.hint-open', body);   // el de la pista, no «Cómo se juega» (también es .hint-btn)
    if (hb) {
      $('span', hb).textContent = results[i].hint ? 'Ver pista' : 'Ver pista · la pregunta vale la mitad';
      if (results[i].hint) { hb.hidden = true; $('.hint-text', body).hidden = false; }
      hb.addEventListener('click', () => { results[i].hint = true; });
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
    body.innerHTML = `<div class="exam-report lv-${rep.level.key}">
      ${rep.pct >= 70 ? '<canvas class="confetti"></canvas>' : ''}
      ${timeUp ? `<p class="er-timeup">${ICON.clock} Se acabó el tiempo: lo que faltaba cuenta como sin responder.</p>` : ''}
      ${c.units.includes(u) ? `<p class="fin-eyebrow">Evaluación · Mundo ${worldNo(c, c.units.indexOf(u))} · ${esc((WORLDS[u.world] || {}).name || u.title)}</p>` : ''}
      <div class="er-ring" role="img" aria-label="Resultado: ${rep.pct}%">
        <svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="${R}" class="er-track"/><circle cx="64" cy="64" r="${R}" class="er-val"
          stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - rep.pct / 100)}"/></svg><b>${rep.pct}%</b></div>
      <h2>${rep.level.title}</h2><p class="muted">${rep.level.msg}</p>
      <div class="fin-stats">
        <div class="fs acc"><i>${ICON.check}</i><b>${rep.correct}/${rep.n}</b><small>Correctas</small></div>
        <div class="fs time"><i>${ICON.clock}</i><b>${fmtClock(used)}</b><small>de ${E.minutes} min</small></div>
        <div class="fs xp"><i>${ICON.bolt}</i><b>+${xp}</b><small>${prev?.best != null ? `Antes: ${prev.best}%` : 'XP'}</small></div>
      </div>
      ${rep.mastered.length ? `<section class="er-sec er-good"><h3>${ICON.check} Lo que dominas</h3><ul>
        ${rep.mastered.map(id => `<li><small>${lessonNo(id)}</small>${esc(title(id))}</li>`).join('')}</ul></section>` : ''}
      ${rep.review.length ? `<section class="er-sec er-rev"><h3>${ICON.bulb} Para repasar</h3>
        ${rep.review.map(r => `<div class="er-card"><p><small>${lessonNo(r.lesson)}</small><b>${esc(title(r.lesson))}</b></p>
          <ul>${r.notes.map(t => `<li>${tex(t)}</li>`).join('')}</ul>
          <button class="btn sm ghost" type="button" data-lesson="${r.lesson}">Repasar esta lección ${ICON.right}</button></div>`).join('')}</section>` : ''}
      <section class="er-sec"><h3>${ICON.target} Pregunta por pregunta</h3>
        ${E.items.map((it, i) => { const s = rep.items[i].state; return `<details class="er-q ${s}">
          <summary><span class="er-ic">${ICONS[s]}</span><span><small>Pregunta ${i + 1} · ${LABEL[s]}</small>${esc(title(it.lesson))}</span></summary>
          <div class="er-q-body"><p>${tex(it.ex.q)}</p>
            <p class="fb-label">Respuesta correcta:</p><div class="fb-sol">${tex(window.katex && typeof texify === 'function' ? texify(examSolution(it.ex)) : examSolution(it.ex))}</div>
            ${it.ex.explain ? `<p class="fb-exp">${tex(it.ex.explain)}</p>` : ''}</div></details>`; }).join('')}
      </section>
      <button class="btn ghost er-again" type="button">Repetir evaluación</button>
    </div>`;
    skip.hidden = true;
    btn.textContent = 'Continuar'; btn.disabled = false; btn.onclick = () => close();
    body.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => {
      const found = findLesson(b.dataset.lesson); close(); if (found) startLesson(found.c, found.l);
    });
    $('.er-again', body).onclick = () => { close(); startExam(c, u); };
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
;
//#archivo js/update.js
// Aviso de versión nueva. El service worker nuevo queda en espera (sw.js ya no se salta la
// espera) y aquí se detecta: o ya estaba esperando al abrir la app (el usuario dijo «más tarde»
// la vez anterior) o acaba de instalarse mientras otra versión controla la página. En los dos
// casos se llama a show(apply, dismiss): apply le manda SKIP_WAITING al SW en espera y recarga
// la página una sola vez cuando toma el control; dismiss solo oculta el aviso hasta la próxima
// apertura. La primera instalación (sin controlador) no avisa.

function watchUpdates(reg, sw, show, reload = () => location.reload()) {
  let accepted = false, reloaded = false;
  sw.addEventListener('controllerchange', () => {
    if (!accepted || reloaded) return;
    reloaded = true;
    reload();
  });
  const offer = worker => show(() => { accepted = true; worker.postMessage('SKIP_WAITING'); }, () => {});
  if (reg.waiting) offer(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const w = reg.installing;
    if (!w) return;
    w.addEventListener('statechange', () => {
      if (w.state === 'installed' && sw.controller) offer(w);
    });
  });
}

// Una app que vive en «recientes» no vuelve a cargar la página: al volver a primer plano se busca versión nueva, a lo
// sumo una vez por hora. Si la hay, el aviso de arriba la ofrece.
function checkOnReturn(reg, doc = document, now = Date.now, cada = 3600000) {
  let ultima = now();
  doc.addEventListener('visibilitychange', () => {
    if (doc.visibilityState !== 'visible' || now() - ultima < cada) return;
    ultima = now();
    try { Promise.resolve(reg.update()).catch(() => {}); } catch (e) { /* sin red no pasa nada */ }
  });
}
;
//#archivo js/pwa.js
// Piezas de PWA que no son el service worker (spec 2026-11-13-revision-pwa; pruebas tests/pwa.test.js).
// - tabFromURL: los atajos del icono instalado (manifest.json → shortcuts) abren index.html?tab=…
// - watchConnection: avisa cuando se va o vuelve la red, en vez de fallar en silencio.
// - keepData: pide al navegador que no borre el progreso (localStorage) cuando falte espacio.

const TABS = ['home', 'cursos', 'learn', 'gym', 'clips', 'tienda', 'tutorias', 'profile'];

function tabFromURL(search) {
  const m = /[?&]tab=([^&#]*)/.exec(search || '');
  return m && TABS.includes(m[1]) ? m[1] : 'home';
}

function watchConnection(win, body, say) {
  const update = announce => {
    const off = win.navigator.onLine === false;
    body.classList.toggle('offline', off);
    if (!announce) return;
    say(off
      ? 'Sin conexión: las lecciones y los juegos siguen funcionando; los videos esperan la red.'
      : 'Volvió la conexión.');
  };
  win.addEventListener('offline', () => update(true));
  win.addEventListener('online', () => update(true));
  update(win.navigator.onLine === false);
}

async function keepData(nav) {
  const st = nav && nav.storage;
  if (!st || !st.persist) return false;
  try {
    if (st.persisted && await st.persisted()) return true;
    return await st.persist();
  } catch (e) { return false; }
}
;
//#archivo js/back.js
// Botón «atrás» del celular (y del navegador). La app deja dos entradas en el historial: la base y,
// encima, una «tapa». Cada atrás saca la tapa; aquí se decide qué cerrar y se vuelve a poner la tapa.
// En la pantalla principal (Aprender, mapa de mundos) el primer atrás deja la app en la base y pregunta
// si quieres salir; el segundo atrás ya lo atiende el sistema: cierra la app instalada (o, en el
// navegador, vuelve a la página anterior). «Quedarme» vuelve a poner la tapa.

// Qué hace un atrás según lo que está abierto, de lo más encima a lo más abajo.
function backStep(s) {
  if (s.exitAsk) return 'exit';        // se estaba preguntando si salir: segundo atrás
  if (s.dialog) return 'dialog';       // diálogo abierto: se cancela
  if (s.tour) return 'tour';           // recorrido guiado (js/tour.js): se salta
  if (s.guide) return 'guide';         // guía «Cómo se juega» (js/guia.js): se cierra
  if (s.sheet) return 'sheet';         // hoja inferior: se cierra
  if (s.lesson) return 'lesson';       // lección o evaluación: se sale (pregunta si hay progreso)
  if (s.world) return 'world';         // dentro de un mundo: vuelve al mapa
  if (s.tab !== 'home') return 'tab';  // un curso vuelve a Mis cursos; otra pestaña, a Inicio (spec 2026-11-19-inicio-mis-cursos)
  return 'ask-exit';
}

// Instalada (pantalla completa) la app no puede cerrarse sola: ahí la pregunta solo invita a
// presionar atrás otra vez. En el navegador «Salir» vuelve a la página anterior.
const isInstalledApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function setupBack() {
  if (!history.pushState) return;
  let exitAsk = false;
  const cover = () => history.pushState({ zuka: 'top' }, '');
  // Al recargar (o al actualizar la versión) la tapa ya existe: no se apilan bases nuevas.
  if (history.state?.zuka !== 'top') { history.replaceState({ zuka: 'base' }, ''); cover(); }

  addEventListener('popstate', e => {
    // Al entrar por un enlace del correo, Supabase limpia el «#…» y eso también avisa aquí, con una entrada sin
    // marca: no es un «atrás». Se vuelve la tapa y no se pregunta nada.
    if (!e.state) { history.replaceState({ zuka: 'top' }, '', location.pathname + location.search); return; }
    if (typeof presentacionAtras === 'function' && presentacionAtras()) { cover(); return; }   // js/presentacion.js
    if (typeof tiendaAtras === 'function' && tiendaAtras()) { cover(); return; }   // js/tienda.js y js/lector.js
    if (typeof portalAtras === 'function' && portalAtras()) { cover(); return; }   // js/portal.js
    const step = backStep({
      exitAsk, tab, dialog: dialogOpen(), tour: tourOpen(), guide: typeof guideOpen !== 'undefined' && !!guideOpen, sheet: sheetIsOpen,
      lesson: !!lessonClose, world: (tab === 'learn' && (!!openWorld || !!openBlock)) || (tab === 'profile' && !!profileSub),   // Ajustes vuelve al Perfil por su [data-back]
    });
    if (step === 'exit') { exitAsk = false; dismissDialog(); history.back(); return; }
    if (step === 'ask-exit') {
      // Sin volver a poner la tapa: el próximo atrás sale de la app.
      exitAsk = true;
      const installed = isInstalledApp();
      ask({ title: '¿Quieres salir de Zuka?',
        text: installed ? 'Tu progreso queda guardado. Presiona atrás otra vez para salir.' : 'Tu progreso queda guardado.',
        ok: installed ? null : 'Salir', cancel: 'Quedarme' })
        .then(yes => {
          if (!exitAsk) return;
          exitAsk = false;
          if (yes) history.back(); else cover();
        });
      return;
    }
    cover();
    if (step === 'dialog') dismissDialog();
    else if (step === 'tour') endTour();
    else if (step === 'guide') closeGuide();
    else if (step === 'sheet') closeSheet();
    else if (step === 'lesson') lessonClose();
    else if (step === 'world') { const b = $('[data-back]', view); if (b) b.click(); else if (tab === 'profile') { profileSub = null; renderProfile(); } else { openWorld = null; openBlock = null; renderLearn(); } }   // como «Mundos» o «Componentes»: un paso atrás
    else go(tab === 'learn' ? 'cursos' : tab === 'gym' ? 'learn' : 'home');
  });
}
;
//#archivo js/tour.js
// Recorrido guiado de bienvenida: la primera vez que se abre la app, una capa oscurece la pantalla,
// deja un hueco iluminado sobre el elemento real del que se habla y lo explica en una tarjeta.
// Diseño: docs/superpowers/specs/2026-11-12-recorrido-guiado.md.

// `target`: selectores que se prueban en orden (el primero que exista); sin target, la tarjeta va centrada
// con su arte (`mascot`, `video` o `ex`). `review`: texto para el modo revisión (`S.unlockAll`). `view`: lo que debe verse detrás (mapa de mundos o un mundo).
const TOUR_STEPS = [
  { id: 'hola', view: 'map', art: 'mascot', title: 'Te damos la bienvenida',
    text: 'En un minuto verás cómo se usa Zuka: elegir tu curso, ver los videos y resolver los ejercicios.' },
  { id: 'curso', view: 'map', target: ['.course-head'], title: 'Tu curso',
    text: 'Esta es la portada de tu curso. Para cambiar de curso o inscribirte en otro, ve a Inicio o a Mis cursos: tu avance se guarda aparte en cada uno.' },
  { id: 'mundos', view: 'map', target: ['.wnode.current', '.wnode'], title: 'El camino de mundos',
    text: 'Cada curso es un camino y cada mundo, un tema. Toca un mundo para entrar y ver sus niveles.' },
  { id: 'niveles', view: 'world', target: ['.path .node.current', '.path .node'], title: 'Cada nivel es una lección',
    text: 'Toca un nivel y luego «Empezar». Cada lección trae un video corto y después ejercicios para practicar lo que viste.' },
  { id: 'video', view: 'world', art: 'video', title: 'Primero, el video',
    text: 'Toca la pantalla para pausar y arrastra la barra de abajo para repetir una parte. Para pasar a los ejercicios, desliza hacia arriba.' },
  { id: 'ejercicios', view: 'world', art: 'ex', title: 'Después, los ejercicios',
    text: 'Casi todos son juegos: arrastra, toca o escribe tu respuesta y pulsa «Comprobar». Si te trabas, busca «Ver pista»: te orienta sin darte la respuesta.' },
  { id: 'progreso', view: 'world', target: ['.tb-stats'], title: 'Racha y experiencia',
    text: 'La llama cuenta tus días seguidos y el rayo tu experiencia (XP). Dentro de cada lección verás tus vidas: cada error cuesta una y vuelven solas con el tiempo.',
    review: 'La llama cuenta tus días seguidos y el rayo tu experiencia (XP). Tus vidas están dentro de cada lección; en modo revisión, como ahora, no las pierdes al fallar.' },
  { id: 'gimnasio', view: 'world', target: ['.gym-fab'], title: 'Gimnasio: entrena con guía',
    text: 'En cada curso flota este botón: retos un poco más difíciles sobre lo que ya viste, con un entrenador que te sugiere el procedimiento paso a paso.' },
  { id: 'tutorias', view: 'world', target: ['#tabbar [data-tab="tutorias"]'], title: 'Tutorías: ayuda en vivo',
    text: '¿Te trabaste? Separa una asesoría virtual: eliges la materia, los temas que quieres reforzar, el día y la hora.' },
  { id: 'perfil', view: 'world', target: ['#tabbar [data-tab="profile"]'], title: 'Tú',
    text: 'Aquí ves tu racha y tu experiencia y pones tu nombre. En el piñón de arriba están los ajustes: meta diaria, tema claro u oscuro y repetir este recorrido.' },
  { id: 'fin', view: 'world', target: ['.path .node.current', '.path .node'], art: 'mascot', title: '¡Todo listo!',
    text: 'Toca este nivel para empezar la lección y avanza a tu ritmo. ¡Mucho éxito!' },
];

// Solo para quien abre la app por primera vez: sin recorrido hecho y sin ningún progreso.
function tourShouldStart(s) {
  return !s.tourDone && !s.xp && !Object.keys(s.done || {}).length;
}

// Hueco iluminado alrededor del elemento (con margen), sin salirse de la pantalla. Sin elemento se
// cierra en el centro: la sombra del hueco oscurece todo.
function tourHole(rect, vw, vh, pad = 6, edge = 4) {
  if (!rect) return { left: vw / 2, top: vh / 2, width: 0, height: 0 };
  const cl = (v, max) => Math.max(edge, Math.min(max - edge, v));
  const l = cl(rect.left - pad, vw), t = cl(rect.top - pad, vh);
  const r = cl(rect.left + rect.width + pad, vw), b = cl(rect.top + rect.height + pad, vh);
  return { left: l, top: t, width: Math.max(0, r - l), height: Math.max(0, b - t) };
}

// Dónde va la tarjeta: debajo del hueco si cabe, si no arriba, y si no donde haya más espacio.
// `bounds` son los bordes izquierdo y derecho de la columna de la app. `arrow`: posición horizontal
// de la flecha dentro de la tarjeta, apuntando al centro del hueco.
function tourTipPos(hole, tipW, tipH, vw, vh, bounds, gap = 14, edge = 8) {
  const bw = bounds.right - bounds.left;
  const clampX = x => (tipW > bw - 2 * edge ? bounds.left + (bw - tipW) / 2
    : Math.max(bounds.left + edge, Math.min(bounds.right - tipW - edge, x)));
  const clampY = y => Math.max(edge, Math.min(vh - tipH - edge, y));
  if (!hole.width && !hole.height) {
    return { side: 'center', left: clampX(bounds.left + (bw - tipW) / 2), top: Math.max(edge, (vh - tipH) / 2), arrow: tipW / 2 };
  }
  const cx = hole.left + hole.width / 2, below = hole.top + hole.height + gap, above = hole.top - gap - tipH;
  let side, top;
  if (below + tipH <= vh - edge) { side = 'below'; top = clampY(below); }
  else if (above >= edge) { side = 'above'; top = clampY(above); }
  else if (vh - (hole.top + hole.height) >= hole.top) { side = 'below'; top = clampY(below); }
  else { side = 'above'; top = clampY(above); }
  const left = clampX(cx - tipW / 2);
  return { side, left, top, arrow: Math.max(18, Math.min(tipW - 18, cx - left)) };
}

const TOUR_ART = {
  mascot: () => mascotSVG('hola', 'tour-mascot'),   // el personaje (js/mascota.js)
  // Los videos siempre son oscuros: la ilustración usa colores fijos, como el reproductor.
  video: () => `<div class="tour-video" aria-hidden="true"><span class="tv-skip">Ejercicios →</span>
    <span class="tv-play">${ICON.play}</span><span class="tv-seek"><b></b></span></div>`,
  ex: () => `<div class="tour-ex" aria-hidden="true">
    <div class="te-row"><span class="te-chip">3</span><span class="te-chip drag">5</span><span class="te-slot"></span></div>
    <div class="te-row"><span class="te-hint">${ICON.bulb}Ver pista</span><span class="te-check">Comprobar</span></div></div>`,
};

let tourEnd = null;
const tourOpen = () => !!tourEnd;
function endTour() { tourEnd?.(); }

// Deja detrás la vista que el paso necesita: el mapa de mundos o el mundo donde va el estudiante.
function tourView(v) {
  if (sheetIsOpen) closeSheet();
  const c = courseById(S.course), cur = currentLesson(c);
  // Con componentes (c.blocks) el mapa vive dentro de un componente: se abre el de la lección que toca.
  const needBlock = !!c.blocks && openBlock?.course !== c.id;
  if (needBlock) openBlock = { course: c.id, id: (cur && blockOf(c, cur)) || c.blocks[0].id };
  if (v === 'map') {
    if (tab !== 'learn' || openWorld || needBlock) { openWorld = null; go('learn'); }
    return;
  }
  if (tab === 'learn' && openWorld?.course === c.id) return;
  openWorld = { course: c.id, i: Math.max(0, c.units.findIndex(u => u.lessons.includes(cur))) };
  go('learn');
}

function startTour() {
  if (tourEnd || typeof lessonClose === 'function') return;
  const PASOS = TOUR_STEPS.filter(p => p.id !== 'tutorias' || !cuentaDeColegio()), n = PASOS.length;   // sin asesorías si las maneja su institución
  const layer = document.createElement('div');
  layer.className = 'tour';
  layer.innerHTML = `<div class="tour-hole"></div>
    <div class="tour-tip" role="dialog" aria-modal="true" aria-labelledby="tour-title" aria-describedby="tour-text">
      <button class="icon-btn tour-x" type="button" aria-label="Saltar el recorrido">${ICON.x}</button>
      <div class="tour-art"></div>
      <p class="eyebrow tour-count"></p>
      <h3 id="tour-title"></h3><p id="tour-text"></p>
      <div class="tour-dots" aria-hidden="true">${PASOS.map(() => '<i></i>').join('')}</div>
      <div class="tour-actions"><button class="btn ghost" type="button" data-prev></button><button class="btn" type="button" data-next></button></div>
      <i class="tour-arrow" aria-hidden="true"></i>
    </div>`;
  const hole = $('.tour-hole', layer), tip = $('.tour-tip', layer);
  const prevBtn = $('[data-prev]', layer), nextBtn = $('[data-next]', layer);
  const inert = ['#app', '#overlay', '#sheet'].map(q => $(q)).filter(el => el && !el.inert);
  const before = document.activeElement;
  let i = 0, timer = null;

  const targetOf = step => (step.target || []).map(q => document.querySelector(q)).find(Boolean) || null;

  // Coloca el hueco y la tarjeta según dónde está el elemento ahora (la app puede volver a pintarse
  // o cambiar de tamaño mientras el recorrido está abierto).
  function place() {
    const el = targetOf(PASOS[i]);
    let r = el?.getBoundingClientRect();
    // Si la app se volvió a pintar o la pantalla giró y el elemento quedó fuera de la vista, se trae de vuelta.
    if (r && r.width && (r.bottom < 0 || r.top > innerHeight)) { el.scrollIntoView({ block: 'center', inline: 'nearest' }); r = el.getBoundingClientRect(); }
    const h = tourHole(r && r.width ? r : null, innerWidth, innerHeight);
    const centered = !h.width && !h.height;
    layer.classList.toggle('center', centered);
    let radius = '50%';
    if (!centered) {
      const br = getComputedStyle(el).borderTopLeftRadius;
      radius = br.endsWith('%') ? br : `${Math.max(14, (parseFloat(br) || 0) + 6)}px`;
    }
    Object.assign(hole.style, { transform: `translate(${h.left}px, ${h.top}px)`, width: `${h.width}px`, height: `${h.height}px`, borderRadius: radius });
    const app = $('#app').getBoundingClientRect();
    const p = tourTipPos(h, tip.offsetWidth, tip.offsetHeight, innerWidth, innerHeight, { left: app.left, right: app.right });
    tip.dataset.side = p.side;
    Object.assign(tip.style, { transform: `translate(${p.left}px, ${p.top}px)` });
    tip.style.setProperty('--arrow', `${p.arrow}px`);
    // ¿La tarjeta quedó sin tapar el hueco?
    return centered || (p.side === 'below' ? p.top >= h.top + h.height : p.top + tip.offsetHeight <= h.top);
  }

  function show(k) {
    i = Math.max(0, Math.min(n - 1, k));
    const step = PASOS[i];
    tourView(step.view);
    $('.tour-art', layer).innerHTML = step.art ? TOUR_ART[step.art]() : '';
    $('.tour-count', layer).textContent = `Paso ${i + 1} de ${n}`;
    $('#tour-title', layer).textContent = step.title;
    $('#tour-text', layer).textContent = S.unlockAll && step.review ? step.review : step.text;
    layer.querySelectorAll('.tour-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
    prevBtn.textContent = i === 0 ? 'Saltar' : 'Atrás';
    nextBtn.textContent = i === 0 ? 'Empezar' : i === n - 1 ? '¡A aprender!' : 'Siguiente';
    // El elemento va al centro; si en una pantalla baja la tarjeta lo taparía, se lleva al fondo
    // para dejarle sitio arriba.
    targetOf(step)?.scrollIntoView({ block: 'center', inline: 'nearest' });
    if (!place()) { targetOf(step).scrollIntoView({ block: 'end', inline: 'nearest' }); place(); }
    nextBtn.focus({ preventScroll: true });
  }

  const next = () => (i === n - 1 ? finish() : show(i + 1));
  const prev = () => (i === 0 ? finish() : show(i - 1));

  // Ninguna tecla llega a la app de atrás: flechas y Enter recorren los pasos, Esc lo salta.
  function key(e) {
    if (dialogOpen()) return;
    e.stopPropagation();
    const onButton = document.activeElement?.tagName === 'BUTTON';
    if (e.key === 'Escape') { e.preventDefault(); finish(); }
    else if (e.key === 'ArrowRight' || (e.key === 'Enter' && !onButton)) { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); prev(); }
    else if (e.key === 'Tab') {
      const bs = [...tip.querySelectorAll('button')], at = bs.indexOf(document.activeElement);
      e.preventDefault(); bs[(at + (e.shiftKey ? bs.length - 1 : 1)) % bs.length].focus();
    }
  }

  function finish() {
    if (tourEnd !== finish) return;
    tourEnd = null;
    S.tourDone = true; save();
    clearInterval(timer);
    document.removeEventListener('keydown', key, true);
    removeEventListener('resize', place);
    inert.forEach(el => { el.inert = false; });
    layer.classList.remove('open');
    setTimeout(() => layer.remove(), 250);
    (document.querySelector('.path .node.current') || (before?.isConnected ? before : null))?.focus?.({ preventScroll: true });
  }

  // Los toques se quedan en la capa (la app de atrás no se mueve); tocar el hueco avanza.
  ['mousedown', 'mouseup', 'touchstart', 'touchend', 'pointerdown', 'pointerup']
    .forEach(t => layer.addEventListener(t, e => e.stopPropagation()));
  // En el último paso el hueco está sobre el primer nivel: tocarlo cierra el recorrido y abre ese nivel.
  hole.onclick = () => {
    const el = i === n - 1 && targetOf(PASOS[i]);
    next();
    if (el) el.click();
  };
  nextBtn.onclick = next;
  prevBtn.onclick = prev;
  $('.tour-x', layer).onclick = finish;

  tourEnd = finish;
  inert.forEach(el => { el.inert = true; });
  document.addEventListener('keydown', key, true);
  addEventListener('resize', place);
  document.body.appendChild(layer);
  show(0);
  timer = setInterval(place, 400);
  requestAnimationFrame(() => layer.classList.add('open'));
}
;
//#archivo js/tutorias.js
// Pestaña Tutorías: el estudiante separa una asesoría virtual eligiendo la materia, los temas que quiere
// reforzar (las lecciones de esa materia en la app), el día y la hora. No hay nombres de tutores.
// Diseño: docs/superpowers/specs/2026-11-12-tutorias.md.
//
// La app no tiene servidor: la reserva se guarda en el celular (S.tutorias). Con `whatsapp` puesto, la
// confirmación ofrece avisar a coordinación con el mensaje ya escrito.
const TUTORIAS = {
  whatsapp: '',    // WhatsApp de coordinación, solo dígitos con indicativo (p. ej. '573001234567'); vacío = sin aviso
  mins: 60,        // duración de una asesoría
  leadMin: 60,     // anticipación mínima para separar, en minutos
  days: 7,         // cuántos días hacia adelante se ofrecen
  max: 3,          // asesorías pendientes a la vez
  maxTopics: 4,    // temas por asesoría
  // Horario de atención: día de la semana (0 = domingo … 6 = sábado) → horas de inicio, hora local del celular.
  hours: {
    1: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
    2: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
    3: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
    4: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
    5: ['14:00', '15:00', '16:00', '17:00', '18:00'],
    6: ['09:00', '10:00', '11:00'],
  },
};

// ---- lógica pura (se prueba en Node; `now` es un número de milisegundos) ----
const TU_DOW = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const TU_MON = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const tuPad = n => String(n).padStart(2, '0');
const tuKey = d => `${d.getFullYear()}-${tuPad(d.getMonth() + 1)}-${tuPad(d.getDate())}`;
function tuDate(date, time = '00:00') {
  const [y, m, d] = date.split('-').map(Number), [h, mi] = time.split(':').map(Number);
  return new Date(y, m - 1, d, h, mi);
}
// Los cupos son en hora de Colombia (UTC−5, sin horario de verano), esté donde esté el estudiante.
const tuStart = b => { const [y, m, d] = b.date.split('-').map(Number), [h, mi] = b.time.split(':').map(Number); return Date.UTC(y, m - 1, d, h + 5, mi); };
const tuHoy = now => { const d = new Date(now - 5 * 3600000); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };   // el día de hoy en Colombia
const tuEnd = b => tuStart(b) + (b.mins || TUTORIAS.mins) * 60000;
// Lo que venga dañado del almacenamiento (o del formato viejo, sin temas) se descarta en vez de romper la pestaña.
const tuValid = b => !!b && typeof b === 'object' && /^\d{4}-\d\d-\d\d$/.test(b.date) && /^\d\d:\d\d$/.test(b.time)
  && typeof b.course === 'string' && Array.isArray(b.topics) && typeof b.id === 'string'
  && (b.mins == null || (Number.isFinite(b.mins) && b.mins > 0 && b.mins <= 240));
const tuList = mine => (Array.isArray(mine) ? mine.filter(tuValid) : []);

// Asesorías que no han terminado, de la más cercana a la más lejana.
function activeTutorias(mine, now) {
  return tuList(mine).filter(b => tuEnd(b) > now).sort((a, b) => tuStart(a) - tuStart(b));
}

// Los próximos días: [{ date, slots: [{ time, free }] }]. Solo cupos que aún se pueden separar; `free` es
// false si choca con otra asesoría del estudiante.
function tutoriaDays(now, mine, hours = TUTORIAS.hours) {
  const busy = activeTutorias(mine, now), first = tuHoy(now), out = [];
  for (let i = 0; i < TUTORIAS.days; i++) {
    const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i), date = tuKey(d);
    const slots = (hours[d.getDay()] || []).map(time => {
      const s = { date, time, mins: TUTORIAS.mins };
      return { time, start: tuStart(s), free: !busy.some(b => tuStart(b) < tuEnd(s) && tuStart(s) < tuEnd(b)) };
    }).filter(s => s.start - now >= TUTORIAS.leadMin * 60000).map(({ time, free }) => ({ time, free }));
    out.push({ date, slots });
  }
  return out;
}

function nextFree(now, mine, hours = TUTORIAS.hours) {
  for (const d of tutoriaDays(now, mine, hours)) {
    const s = d.slots.find(x => x.free);
    if (s) return { date: d.date, time: s.time };
  }
  return null;
}

// Qué temas (ids de lección) tiene cada materia: { algebra: ['alg-0a', …], … }.
function tutoriaCatalog(courses) {
  return Object.fromEntries(courses.map(c => [c.id, c.units.flatMap(u => u.lessons.map(l => l.id))]));
}

// Marca o desmarca un tema; el que pasaría del máximo no entra.
function toggleTopic(topics, id) {
  if (topics.includes(id)) return topics.filter(t => t !== id);
  return topics.length >= TUTORIAS.maxTopics ? topics : [...topics, id];
}

// Separa una asesoría. `req`: { course, topics: [ids de lección], date, time, note }.
// Errores: 'course', 'topics', 'slot' (no existe o ya no se alcanza), 'max', 'busy'.
function bookTutoria(mine, req, now, catalog, hours = TUTORIAS.hours) {
  const list = tuList(mine), lessons = catalog[req.course];
  if (!lessons) return { ok: false, error: 'course' };
  const topics = [...new Set(Array.isArray(req.topics) ? req.topics : [])];
  if (!topics.length || topics.length > TUTORIAS.maxTopics || !topics.every(t => lessons.includes(t))) return { ok: false, error: 'topics' };
  const slot = tutoriaDays(now, list, hours).find(d => d.date === req.date)?.slots.find(s => s.time === req.time);
  if (!slot) return { ok: false, error: 'slot' };
  if (activeTutorias(list, now).length >= TUTORIAS.max) return { ok: false, error: 'max' };
  if (!slot.free) return { ok: false, error: 'busy' };
  const booking = {
    id: `tu-${now.toString(36)}-${list.length}`, course: req.course, topics, date: req.date, time: req.time, mins: TUTORIAS.mins,
    note: String(req.note ?? '').trim().slice(0, 140), made: now,
  };
  return { ok: true, booking, list: [...list, booking] };
}

const cancelTutoria = (mine, id) => (Array.isArray(mine) ? mine : []).filter(b => b && b.id !== id);

// «Hoy», «Mañana» o «lun 16 nov».
function dayLabel(date, now) {
  const d = tuDate(date), diff = Math.round((d - tuHoy(now)) / 86400000);
  return diff === 0 ? 'Hoy' : diff === 1 ? 'Mañana' : `${TU_DOW[d.getDay()]} ${d.getDate()} ${TU_MON[d.getMonth()]}`;
}
// '16:00' → «4:00 p. m.»
function hourLabel(time) {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${tuPad(m)} ${h < 12 ? 'a. m.' : 'p. m.'}`;
}

// Mensaje para coordinación y su enlace de WhatsApp ('' si no hay número).
function tutoriaText(b, name, courseName, topicTitles, now) {
  return `Hola, soy ${name || 'estudiante de Zuka'}. Quiero una asesoría virtual de ${courseName}: `
    + `${dayLabel(b.date, now)} (${b.date}) a las ${hourLabel(b.time)}, ${b.mins} min. Temas: ${topicTitles.join('; ')}.`
    + (b.note ? ` Nota: ${b.note}.` : '');
}
function tutoriaLink(text, phone = TUTORIAS.whatsapp) {
  const n = String(phone || '').replace(/\D/g, '');
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : '';
}

// ---- interfaz (usa S, view, save, openSheet, ask, toast, esc, ICON, COURSES, courseArt y findLesson de la app) ----
const tuCourse = id => COURSES.find(c => c.id === id);
const tuTitles = b => b.topics.map(id => findLesson(id)?.l.title).filter(Boolean);
const TU_ERRORS = {
  slot: 'Ese cupo ya no está disponible. Elige otra hora.',
  busy: 'Ya tienes una asesoría a esa hora.',
  max: `Puedes tener hasta ${TUTORIAS.max} asesorías pendientes. Cancela una para separar otra.`,
  topics: 'Elige al menos un tema para reforzar.',
  saldo: 'No te quedan horas para esta materia.',
  curso: 'Las asesorías son de los cursos que tienes comprados y vigentes.',
};

// Con cuenta, las asesorías están en la base y gastan horas (spec 2026-11-24-tienda-libros); sin candados (desarrollo) y en la
// cuenta administradora siguen guardadas en el dispositivo, para probar.
const tuServidor = () => typeof Cuenta !== 'undefined' && !!Cuenta.sb && !!Cuenta.user && !Cuenta.user.offline && !SIN_CANDADOS && !cuentaEsAdmin();
const tuTipo = id => (['calc', 'fis', 'int', 'lin'].includes(id) ? 'universidad' : 'general');   // igual que privado.tipo_asesoria
const tuSaldo = id => (typeof Tienda === 'undefined' ? 0 : Tienda.saldo[tuTipo(id)] || 0);
// Fila de la base → asesoría de la app (hora de Colombia).
function tuDeFila(r) {
  const d = new Date(new Date(r.inicio).getTime() - 5 * 3600000).toISOString();
  return { id: `srv-${r.id}`, course: r.curso, topics: r.temas, date: d.slice(0, 10), time: d.slice(11, 16), mins: r.minutos, note: r.nota, enlace: r.enlace, ok: r.estado === 'confirmada' };
}
async function asesoriasCarga() {
  if (!tuServidor()) return false;
  const uid = Cuenta.user.id, { data, error } = await Cuenta.sb.from('asesorias').select('*').eq('usuario', uid);
  if (error || !Cuenta.user || Cuenta.user.id !== uid) return false;
  S.tutorias = data.filter(r => ['pendiente', 'confirmada'].includes(r.estado)).map(tuDeFila); save();
  return true;
}

// ---- arma tu clase (spec 2026-11-25-tutorias-agenda): materia, hora y temas en la misma página, y un boleto que se llena ----
// Lo que falta para una asesoría: { d, h, m } o null si ya empezó. Pura.
function tuFalta(ms) {
  if (ms <= 0) return null;
  const m = Math.ceil(ms / 60000);
  return { d: Math.floor(m / 1440), h: Math.floor(m % 1440 / 60), m: m % 60 };
}
// La semana en rejilla: horas (filas) y días con atención (columnas). Cada casilla: 'libre', 'tuya' o '' (no hay o ya pasó). Pura.
function tuRejilla(days, hours = TUTORIAS.hours) {
  const dias = days.filter(d => (hours[tuDate(d.date).getDay()] || []).length), filas = [...new Set(dias.flatMap(d => hours[tuDate(d.date).getDay()]))].sort();
  return { dias, filas, celda: (d, t) => { const x = d.slots.find(y => y.time === t); return x ? (x.free ? 'libre' : 'tuya') : ''; } };
}
// Enlace para guardarla en Google Calendar (horas en UTC). Pura.
function tuCalendario(b, titulo, detalle) {
  const f = t => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, '');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(titulo)}&dates=${f(tuStart(b))}/${f(tuEnd(b))}&details=${encodeURIComponent(detalle)}`;
}
// Borrador: se conserva al cambiar de pestaña. `hecha`: la que se acaba de separar.
const tuNuevo = () => ({ c: '', unit: 0, topics: [], date: null, time: null, note: '', hecha: null });
let tuB = tuNuevo(), tuDe = null, tuOcupado = false;   // tuDe: de qué cuenta es el borrador
const tuUid = () => (typeof Cuenta !== 'undefined' && Cuenta.user?.id) || '';
const tuDeInst = c => !!accesoCursoFila(c.id)?.institucion;   // el contrato de una institución no trae asesorías
const tuCursos = () => cursosVisibles().filter(c => cursoComprado(c, true) && !tuDeInst(c)).sort((a, b) => (b.id === S.course) - (a.id === S.course));
function tuElige(c) {
  tuB = { ...tuB, c: c.id, topics: [], hecha: null, unit: Math.max(0, c.units.findIndex(u => u.lessons.some(l => !S.done[l.id]))) };
}
const tuHuso = () => (new Date().getTimezoneOffset() === 300 ? '' : ' · hora de Colombia');

// La próxima, en grande y con cuenta regresiva; las demás, debajo.
function tuProximaHTML(mine, now) {
  if (!mine.length) return '';
  const una = (b, grande) => {
    const c = tuCourse(b.course), titles = tuTitles(b), n = c?.name || 'Asesoría';
    return `<article class="tu-prox${grande ? ' grande' : ''}" style="--c:${c?.color || 'var(--brand)'}">
      ${c ? courseArt(c, grande ? 'xl' : 'lg') : ''}<div class="tp-txt">${grande ? '<p class="tp-eyebrow">Tu próxima clase</p>' : ''}<h2>${esc(n)}</h2><p class="tp-cuando"><b>${esc(dayLabel(b.date, now))}, ${hourLabel(b.time)}</b>${tuHuso()}${b.ok ? '<span class="tu-ok">Confirmada</span>' : ''}</p>
        ${titles.length || b.note ? `<p class="tp-temas">${esc(titles.join(' · '))}${b.note ? `${titles.length ? ' · ' : ''}«${esc(b.note)}»` : ''}</p>` : ''}
        <div class="tp-acts">${/^https:/.test(b.enlace || '') ? `<a class="btn brand" href="${esc(b.enlace)}" target="_blank" rel="noopener">Entrar a la reunión</a>` : ''}<a class="tu-link" href="${esc(tuCalendario(b, `Asesoría Zuka: ${n}`, titles.join('; ')))}" target="_blank" rel="noopener">Guardar en mi calendario</a><button class="tu-link mal" type="button" data-cancel="${esc(b.id)}" aria-label="Cancelar la asesoría de ${esc(n)}">Cancelar</button></div></div>
      ${grande ? `<div class="tp-reloj" data-inicio="${tuStart(b)}" role="timer" aria-label="Lo que falta"></div>` : ''}</article>`;
  };
  return `<section class="tu-mias" aria-label="Tus asesorías">${una(mine[0], true)}${mine.length > 1 ? `<div class="tu-otras">${mine.slice(1).map(b => una(b, false)).join('')}</div>` : ''}</section>`;
}
function tuRelojPinta(el) {
  const f = tuFalta(+el.dataset.inicio - Date.now());
  el.innerHTML = f ? [[f.d, f.d === 1 ? 'día' : 'días'], [f.h, f.h === 1 ? 'hora' : 'horas'], [f.m, 'min']].filter((x, i) => i || x[0]).map(([n, t]) => `<span><b>${n}</b><small>${t}</small></span>`).join('') : '<span class="ya"><b>¡Ya empezó!</b></span>';
}
let tuReloj = 0;

function renderTutorias() {
  const now = Date.now(), mine = activeTutorias(S.tutorias, now);
  if (!Array.isArray(S.tutorias) || mine.length !== S.tutorias.length) { S.tutorias = mine; save(); }   // las que ya pasaron se van
  if (tuDe !== tuUid()) { tuB = tuNuevo(); tuDe = tuUid(); }
  // Un repintado desde afuera (vuelve a la app, llega el pago) no mueve la página ni quita el foco de la nota.
  const nota = $('#tu-nota', view), sel = nota && document.activeElement === nota ? [nota.selectionStart, nota.selectionEnd] : null, y = $('.tu', view) ? view.scrollTop : 0;
  const courses = tuCursos(), srv = tuServidor();
  if (!courses.some(c => c.id === tuB.c)) { if (courses[0]) tuElige(courses[0]); else tuB.c = ''; }
  const fichas = (n, t) => `<span class="tu-saldo"><span aria-hidden="true">${Array.from({ length: Math.min(8, n) }, () => ICON.clock).join('')}</span><b>${n}</b> ${t}</span>`;
  view.innerHTML = `<div class="tutorias"><div class="tu">
    <header class="tu-head"><div><h1>Tutorías</h1><p class="muted">Una hora con un profe, en vivo, sobre lo que más te cuesta.</p></div>
      ${srv && (courses.length || Tienda.saldo.general + Tienda.saldo.universidad) ? `<div class="tu-horas">${fichas(Tienda.saldo.general, Tienda.saldo.general === 1 ? 'hora general' : 'horas generales')}${Tienda.saldo.universidad ? fichas(Tienda.saldo.universidad, 'de universidad') : ''}<button class="btn sm ghost" type="button" data-horas>Comprar horas</button></div>` : ''}</header>
    ${tuProximaHTML(mine, now)}
    ${courses.length ? `<section class="tu-arma" aria-label="Arma tu clase"><h2 class="tu-t">${mine.length ? 'Arma otra clase' : 'Arma tu clase'}</h2><div class="tu-cols"><div class="tu-pasos"></div><aside class="tu-boleto" aria-label="Tu boleto"></aside></div></section>`
    : `<div class="m-empty tu-vacio">${mascotSVG('duda')}<p>Las asesorías son de los cursos que tienes comprados. Compra uno y sepáralas aquí.</p><button class="btn brand" type="button" data-cursos>Ver los cursos</button></div>`}
    ${srv || tutoriaLink('x') ? '' : '<p class="tu-note">Por ahora la asesoría se guarda solo en este dispositivo.</p>'}
  </div></div>`;
  $('[data-cursos]', view)?.addEventListener('click', () => openTienda('cursos'));
  $('[data-horas]', view)?.addEventListener('click', () => openTienda('asesorias'));
  clearInterval(tuReloj);
  const reloj = $('.tp-reloj', view);
  if (reloj) { tuRelojPinta(reloj); tuReloj = setInterval(() => (reloj.isConnected ? tuRelojPinta(reloj) : clearInterval(tuReloj)), 15000); }
  view.querySelectorAll('[data-cancel]').forEach(b => b.onclick = () => tuCancela(b.dataset.cancel));
  if (courses.length) tuPinta(courses);
  view.scrollTop = y;
  if (sel && $('#tu-nota', view)) { $('#tu-nota', view).focus({ preventScroll: true }); $('#tu-nota', view).setSelectionRange(...sel); }
}
function tuCancela(id) {
  const bk = S.tutorias.find(x => x.id === id);
  if (!bk) return renderTutorias();
  if (tuServidor() && !bk.id.startsWith('srv-')) return asesoriasCarga().catch(() => false).then(ok => { if (tab === 'tutorias') renderTutorias(); toast(ok ? 'Listo: ya puedes cancelarla.' : 'No se pudo cargar. Revisa tu conexión.'); });
  if (bk.id.startsWith('srv-') && !tuServidor()) return toast('Necesitas conexión para cancelarla.');
  ask({ title: '¿Cancelar esta asesoría?', text: `${tuCourse(bk.course)?.name || 'Asesoría'}: ${dayLabel(bk.date, Date.now())}, ${hourLabel(bk.time)}. ${!tuServidor() ? 'Puedes separar otra cuando quieras.' : tuStart(bk) - Date.now() >= 12 * 3600000 ? 'La hora vuelve a tu saldo.' : 'Faltan menos de 12 horas: la hora no vuelve a tu saldo.'}`, ok: 'Sí, cancelar', cancel: 'Conservarla', danger: true })
    .then(async yes => {
      if (!yes) return;
      if (tuB.hecha?.id === bk.id || tuB.hecha?.date === bk.date && tuB.hecha?.time === bk.time) tuB.hecha = null;
      if (tuServidor()) {
        const r = await Cuenta.sb.rpc('cancelar_asesoria', { p_id: Number(bk.id.slice(4)) }).then(x => x, x => ({ error: x }));
        if (r.error) return toast('No se pudo cancelar. Revisa tu conexión.');
        await Promise.all([asesoriasCarga(), tiendaMios()]); if (tab === 'tutorias') renderTutorias();
        return toast(r.data && r.data.vuelve ? 'Cancelada: la hora volvió a tu saldo.' : 'Asesoría cancelada.');
      }
      S.tutorias = cancelTutoria(S.tutorias, bk.id); save(); if (tab === 'tutorias') renderTutorias(); toast('Asesoría cancelada.');
    });
}
// Los tres pasos y el boleto. Cambiar algo redibuja solo lo suyo.
function tuPinta(courses) {
  const pasos = $('.tu-pasos', view), boleto = $('.tu-boleto', view), now = Date.now(), days = tutoriaDays(now, S.tutorias), R = tuRejilla(days);
  const lleno = activeTutorias(S.tutorias, now).length >= TUTORIAS.max, c = () => tuCourse(tuB.c);
  const dia = () => days.find(d => d.date === tuB.date), sigue = () => dia()?.slots.some(s => s.time === tuB.time && s.free);
  if (!tuB.hecha && tuB.time && !sigue()) { tuB.date = tuB.time = null; }
  const hayCupo = R.dias.some(d => d.slots.some(s => s.free));
  pasos.innerHTML = `<section class="tu-paso"><h3><i>1</i>La materia</h3><div class="tu-materias" role="radiogroup" aria-label="Materia">${courses.map(x => `<button type="button" class="tu-mat" role="radio" data-mat="${x.id}" style="--c:${x.color}">${courseArt(x, 'lg')}<b>${esc(x.name)}</b></button>`).join('')}</div></section>
    <section class="tu-paso"><h3><i>2</i>El día y la hora<small>${tuHuso().slice(3)}</small></h3>${lleno ? `<p class="tu-aviso">Ya tienes ${TUTORIAS.max} asesorías pendientes. Cancela una para separar otra.</p>` : !hayCupo ? '<p class="tu-aviso">No quedan cupos esta semana.</p>' : `<div class="tu-ficha-fila"><span class="tu-ficha" aria-hidden="true"></span><p>Toca una casilla, o arrastra la ficha hasta la hora que te sirva.</p></div>
      <div class="tu-semana" role="group" aria-label="Horas de la semana" style="--n:${R.dias.length}"><span></span>${R.dias.map(d => { const x = tuDate(d.date), l = dayLabel(d.date, now); return `<span class="ts-dia${l === 'Hoy' ? ' hoy' : ''}"><small>${l === 'Hoy' ? 'hoy' : TU_DOW[x.getDay()]}</small><b>${x.getDate()}</b></span>`; }).join('')}
      ${R.filas.map(t => `<span class="ts-hora">${hourLabel(t).replace(':00', '').replace('a. m.', 'am').replace('p. m.', 'pm')}</span>${R.dias.map(d => { const e = R.celda(d, t); return e === 'libre' ? `<button type="button" class="ts-c" data-d="${d.date}" data-t="${t}" aria-label="${esc(dayLabel(d.date, now))}, ${hourLabel(t)}"></button>` : `<span class="ts-c ${e}"${e ? ` title="Ya tienes una asesoría a esa hora"` : ''}></span>`; }).join('')}`).join('')}</div>`}</section>
    <section class="tu-paso"><h3><i>3</i>Los temas<small class="tu-cuenta"></small></h3><div class="tu-unis" role="group" aria-label="Mundo"></div><div class="tu-lecs" role="group" aria-label="Temas"></div>
      <label class="tu-nota" for="tu-nota">¿Algo más que deba saber el profe? (opcional)</label><textarea id="tu-nota" class="ag-topic" rows="2" maxlength="140" placeholder="Ej.: tengo parcial el viernes y me enredo con los signos">${esc(tuB.note)}</textarea></section>`;
  const q = s => $(s, pasos), qa = s => [...pasos.querySelectorAll(s)];
  const pintaMat = () => { qa('[data-mat]').forEach(b => { const on = b.dataset.mat === tuB.c; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }); $('.tu-arma', view).style.setProperty('--c', c().color); const f = q('.tu-ficha'); if (f) f.innerHTML = courseArt(c(), 'md'); };
  const pintaHora = () => qa('button.ts-c').forEach(b => { const on = !tuB.hecha && b.dataset.d === tuB.date && b.dataset.t === tuB.time; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.innerHTML = on ? courseArt(c(), 'md') : ''; });
  const pintaTemas = () => {
    const us = c().units, x = q('.tu-unis').scrollLeft, lleno4 = tuB.topics.length >= TUTORIAS.maxTopics;
    q('.tu-unis').innerHTML = us.map((u, i) => { const w = WORLDS[u.world] || { name: u.title }, n = u.lessons.filter(l => tuB.topics.includes(l.id)).length; return `<button type="button" class="tu-uni" data-uni="${i}" aria-pressed="${i === tuB.unit}" style="--c:${c().color}"><span class="world-art" aria-hidden="true">${w.art || ''}</span><span>${esc(w.name)}</span>${n ? `<b>${n}<span class="tu-sr"> elegidos</span></b>` : ''}</button>`; }).join('');
    q('.tu-unis').scrollLeft = x;
    q('.tu-lecs').innerHTML = us[tuB.unit].lessons.map(l => { const on = tuB.topics.includes(l.id); return `<button type="button" class="tu-lec" data-lec="${l.id}" aria-pressed="${on}"${!on && lleno4 ? ' disabled' : ''}><i>${on ? ICON.check : ''}</i><span>${esc(l.title)}</span></button>`; }).join('');
    q('.tu-cuenta').textContent = `${tuB.topics.length} de ${TUTORIAS.maxTopics}`;
  };
  const pintaBoleto = (nuevo = '') => {
    if (tuOcupado) { if (!boleto.firstChild) boleto.innerHTML = '<p role="status">Separando tu asesoría…</p>'; return; }   // el boleto no cambia
    const h = tuB.hecha, b = h || tuB, x = h ? tuCourse(h.course) : c(), sin = tuServidor() && !h && tuSaldo(x.id) < 1, ts = h ? tuTitles(h) : tuB.topics.map(id => findLesson(id)?.l.title || '');
    const fecha = b.date && b.time, falta = lleno ? 'Ya tienes el máximo de asesorías.' : sin ? 'No te quedan horas para esta materia.' : !fecha ? 'Elige el día y la hora.' : !tuB.topics.length ? 'Elige al menos un tema.' : '';
    boleto.style.setProperty('--c', x.color); boleto.classList.toggle('listo', !h && !falta); boleto.classList.toggle('hecha', !!h);
    boleto.innerHTML = `<div class="tb-cab">${courseArt(x, 'lg')}<div><small>Asesoría virtual · ${b.mins || TUTORIAS.mins} min</small><b>${esc(x.name)}</b></div></div>
      <div class="tb-corte" aria-hidden="true"></div>
      <dl><div class="${nuevo === 'hora' ? 'pop' : ''}"><dt>Cuándo</dt><dd>${fecha ? `<b>${esc(dayLabel(b.date, now))}</b>, ${hourLabel(b.time)}` : '<i>Por elegir</i>'}</dd></div></dl>
      <ul class="tb-temas" aria-label="Temas">${Array.from({ length: h ? ts.length : TUTORIAS.maxTopics }, (_, i) => (ts[i] ? `<li class="${nuevo === 'tema' && i === ts.length - 1 ? 'pop' : ''}"><span>${esc(ts[i])}</span>${h ? '' : `<button type="button" data-quita="${esc(tuB.topics[i])}" aria-label="Quitar ${esc(ts[i])}">${ICON.x}</button>`}</li>` : `<li class="hueco"><span>${i ? '' : 'Tu primer tema'}</span></li>`)).join('')}</ul>
      ${h ? `<span class="tb-sello" aria-hidden="true">Separada</span><div class="tb-pie" role="status"><p><b class="tu-fin" tabindex="-1">¡Asesoría separada!</b> ${h.wa ? 'Avísale a coordinación por WhatsApp para confirmar tu cupo y recibir el enlace.' : h.srv ? 'Te confirmamos y te enviamos el enlace. Lo verás arriba.' : 'Quedó guardada en este dispositivo. Todavía no le avisa a ningún tutor.'}</p>
        ${h.wa ? `<a class="btn brand" href="${esc(h.wa)}" target="_blank" rel="noopener">Avisar por WhatsApp</a>` : ''}<button class="btn ghost" type="button" data-otra>Armar otra</button></div>`
        : `<div class="tb-pie"><p role="status">${falta || 'Todo listo.'}</p>${sin ? '<button class="btn brand" type="button" data-horas2>Comprar horas</button>' : `<button class="btn brand" type="button" data-ok${falta ? ' disabled' : ''}>Separar asesoría</button>`}</div>`}`;
    const z = s => $(s, boleto);
    boleto.querySelectorAll('[data-quita]').forEach(k => { k.onclick = () => { if (tuOcupado) return; tuB.topics = toggleTopic(tuB.topics, k.dataset.quita); pintaTemas(); pintaBoleto(); (z('[data-quita]') || q('.tu-lec:not(:disabled)'))?.focus({ preventScroll: true }); }; });
    if (z('[data-ok]')) z('[data-ok]').onclick = () => tuSepara();
    if (z('[data-horas2]')) z('[data-horas2]').onclick = () => openTienda('asesorias');
    if (z('[data-otra]')) z('[data-otra]').onclick = () => { tuB = { ...tuB, hecha: null, topics: [], date: null, time: null, note: '' }; renderTutorias(); $('.tu-mat[aria-checked="true"]', view)?.focus({ preventScroll: true }); };
  };
  const limpia = () => { if (tuB.hecha) tuB.hecha = null; };
  const mat = id => { if (tuOcupado) return; tuElige(tuCourse(id)); pintaMat(); pintaHora(); pintaTemas(); pintaBoleto(); q('.tu-unis').scrollLeft = Math.max(0, (q('.tu-uni[aria-pressed="true"]')?.offsetLeft || 0) - q('.tu-unis').offsetLeft - 16); };
  const hora = (d, t) => { if (tuOcupado) return; limpia(); tuB.date = d; tuB.time = t; pintaHora(); pintaBoleto('hora'); };
  pasos.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled || tuOcupado) return;
    const d = b.dataset;
    if (d.mat) return mat(d.mat);
    if (d.t) return hora(d.d, d.t);
    if (d.uni) { tuB.unit = +d.uni; pintaTemas(); return q(`[data-uni="${d.uni}"]`).focus({ preventScroll: true }); }
    if (d.lec) { limpia(); const n = tuB.topics.length; tuB.topics = toggleTopic(tuB.topics, d.lec); pintaTemas(); pintaBoleto(tuB.topics.length > n ? 'tema' : ''); q(`[data-lec="${d.lec}"]`)?.focus({ preventScroll: true }); }
  };
  q('.tu-materias').onkeydown = e => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const i = (courses.findIndex(x => x.id === tuB.c) + k + courses.length) % courses.length; mat(courses[i].id); q(`[data-mat="${courses[i].id}"]`).focus({ preventScroll: true }); };
  // La semana con flechas: se salta a la casilla libre más cercana en esa dirección.
  const sem = q('.tu-semana');
  if (sem) sem.onkeydown = e => {
    const k = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key], b = e.target.closest('button.ts-c'); if (!k || !b) return;
    e.preventDefault(); let x = R.dias.findIndex(d => d.date === b.dataset.d), y = R.filas.indexOf(b.dataset.t);
    for (let n = 0; n < 12; n++) { x += k[0]; y += k[1]; if (x < 0 || y < 0 || x >= R.dias.length || y >= R.filas.length) return; const o = q(`button.ts-c[data-d="${R.dias[x].date}"][data-t="${R.filas[y]}"]`); if (o) return o.focus(); }
  };
  $('#tu-nota', pasos).oninput = e => { tuB.note = e.target.value; };
  // La ficha se arrastra a una casilla.
  const f = q('.tu-ficha');
  if (f) {
    let id = null, cop = null, sobre = null;
    const marca = o => { if (sobre === o) return; sobre?.classList.remove('sobre'); sobre = o; sobre?.classList.add('sobre'); };
    const fin = e => { if (e.pointerId !== id) return; id = null; cop?.remove(); cop = null; f.classList.remove('fuera'); sem.classList.remove('espera'); const o = e.type === 'pointerup' ? sobre : null; marca(null); if (o) hora(o.dataset.d, o.dataset.t); };
    f.onpointerdown = e => { if (e.button) return; id = e.pointerId; f.setPointerCapture(id); cop = f.cloneNode(true); cop.classList.add('vuela'); document.body.append(cop); f.classList.add('fuera'); sem.classList.add('espera'); f.onpointermove(e); };
    f.onpointermove = e => { if (e.pointerId !== id || !cop) return; if (!f.isConnected) { cop.remove(); cop = null; id = null; return; } cop.style.left = `${e.clientX / zk()}px`; cop.style.top = `${e.clientY / zk()}px`; marca(document.elementFromPoint(e.clientX, e.clientY)?.closest('button.ts-c') || null); };
    f.onpointerup = fin; f.onpointercancel = fin; f.onlostpointercapture = fin;
    f.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  }
  document.querySelectorAll('body > .tu-ficha').forEach(x => x.remove());
  pintaMat(); pintaHora(); pintaTemas(); pintaBoleto();
  q('.tu-unis').scrollLeft = Math.max(0, (q('.tu-uni[aria-pressed="true"]')?.offsetLeft || 0) - q('.tu-unis').offsetLeft - 16);
}
async function tuSepara() {
  const c = tuCourse(tuB.c), ok = $('.tu-boleto [data-ok]', view), n = Date.now();
  if (!c || !ok || ok.disabled || tuOcupado) return;
  if (!cursoComprado(c, true) || tuDeInst(c)) return toast(TU_ERRORS.curso);
  if (typeof planMotivo === 'function' && planMotivo('tutorias')) return openBloqueo('tutorias');   // tutorías: con horas en el saldo
  const req = { course: c.id, topics: tuB.topics, date: tuB.date, time: tuB.time, note: tuB.note }, r = bookTutoria(S.tutorias, req, n, tutoriaCatalog(COURSES));
  if (!r.ok) { toast(TU_ERRORS[r.error] || TU_ERRORS.slot); if (r.error === 'slot' || r.error === 'busy') { tuB.date = tuB.time = null; } return renderTutorias(); }
  const srv = tuServidor(), uid = tuUid();
  if (srv) {
    tuOcupado = true; ok.disabled = true; ok.textContent = 'Un momento…';
    const x = await Cuenta.sb.rpc('separar_asesoria', { p: { curso: accesoCursoFila(req.course)?.incluido || req.course, temas: req.topics, fecha: req.date, hora: req.time, nota: req.note } }).then(y => y, y => ({ error: y }));
    const [cargo] = await Promise.all([asesoriasCarga().catch(() => false), tiendaMios().catch(() => {})]);
    tuOcupado = false;
    if (uid !== tuUid()) { if (tab === 'tutorias') renderTutorias(); return; }   // cambió de cuenta mientras tanto
    // Se separó pero no se pudo recargar: queda a la vista hasta la próxima carga.
    if (!x.error && cargo !== true) { S.tutorias = r.list; save(); }
    if (x.error) { toast(TU_ERRORS[x.error.message] || 'No se pudo separar. Revisa tu conexión.'); if (tab === 'tutorias') renderTutorias(); return; }
  } else { S.tutorias = r.list; save(); }
  const b = r.booking, wa = tutoriaLink(tutoriaText(b, S.name, c.name, tuTitles(b), n), (typeof Cuenta !== 'undefined' && Cuenta.ajustes.whatsapp) || TUTORIAS.whatsapp);
  tuB = { ...tuB, hecha: { ...b, wa, srv }, topics: [], date: null, time: null, note: '' };
  if (tab !== 'tutorias') return;
  const y = view.scrollTop; renderTutorias(); view.scrollTop = y;
  $('.tu-fin', view)?.focus(); $('.tu-boleto', view)?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
;
//#archivo js/conceptos.js
// Conceptos animados del gimnasio (spec 2026-11-20-preuda-razonamiento-diez). Cuando el estudiante se atasca en un paso de
// un reto, «Recordar el concepto» abre una tarjeta con una animación corta: un dibujo que se arma por tiempos, cada uno con su
// rótulo. Un concepto es solo datos: CONCEPTOS[id] = { title, scene, beats: [texto con $TeX$ por tiempo] }.
// La escena es SVG (320 × 170). Cada pieza lleva `b`: el tiempo en que aparece (0 = desde el inicio). Tipos de escena:
//   barra   { bars: [{ label, b, segs: [{ w (0–1), t, c, b }] }] }             partes de un todo, lo que queda, porcentajes
//   recta   { min, max, ticks: [n], hops: [{ from, to, t, c, b }], dots: [{ v, t, c, b }] }       saltos en la recta
//   venn    { a, b, regs: { a: {t, b}, ab: {t, b}, b: {t, b}, out: {t, b} } }                      dos conjuntos
//   arbol   { levels: [{ n, labels, b }], foot: { t, b } }                      ramas que se multiplican
//   tabla   { cols, rows, cells: [[texto]], hl: [{ r, c, col, b }] }            tabla con casillas que se encienden
//   ciclo   { items: [texto], marks: [{ i, b, c }], center: { t, b } }          rueda de un patrón que se repite
//   figura  { shapes: [{ k: 'poly' | 'line' | 'circle' | 'rect' | 'text', … , c, fill, b }] }     dibujo libre
//   pasos   { lines: [texto] }                                                  un renglón por tiempo
// Colores `c`: 'a' (el del curso), 'g' (dorado), 'f' (naranja), 'ok', 'bad', 'ink', 'mute'.
const CONCEPTOS = {};

const CON = (() => {
  const W = 320, H = 170;
  const COL = { a: 'var(--c-ink, var(--brand))', g: 'var(--gold)', f: 'var(--fire)', ok: 'var(--ok)', bad: 'var(--bad)', ink: 'var(--ink)', mute: 'var(--mute)' };
  const col = c => COL[c] || COL.a;
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const at = (b, fx = 'pop') => ` data-b="${b || 0}" data-fx="${fx}"`;
  const txt = (t, x, y, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 12}" font-weight="${o.w || 500}" text-anchor="${o.a || 'middle'}" style="fill:${col(o.c || 'ink')}"${at(o.b)}>${e(t)}</text>`;
  const fill = (c, k = 26) => `color-mix(in srgb, ${col(c)} ${k}%, transparent)`;

  const build = {
    barra(s) {
      const n = s.bars.length, h = n > 2 ? 26 : 32, gap = (H - 24 - n * h) / (n + 1), x0 = 22, w = W - 44;
      return s.bars.map((bar, i) => {
        const y = 12 + gap * (i + 1) + h * i + (bar.label ? 8 : 0);
        let x = x0 + (bar.x || 0) * w;
        const segs = bar.segs.map(g => {
          const sw = g.w * w, r = `<g${at(g.b ?? bar.b)}><rect x="${x + 1}" y="${y}" width="${Math.max(0, sw - 2)}" height="${h}" rx="5" style="fill:${fill(g.c, g.dim ? 8 : 30)};stroke:${col(g.c)}" stroke-width="1.2"${g.dim ? ' stroke-dasharray="3 3"' : ''}/>${g.t ? `<text x="${x + sw / 2}" y="${y + h / 2 + 4}" font-size="${sw < 46 ? 10 : 11.5}" font-weight="600" text-anchor="middle" style="fill:var(--ink)">${e(g.t)}</text>` : ''}</g>`;
          x += sw; return r;
        }).join('');
        return `${bar.label ? txt(bar.label, x0, y - 6, { a: 'start', s: 10.5, c: 'mute', b: bar.b }) : ''}${segs}`;
      }).join('');
    },
    recta(s) {
      const x0 = 26, w = W - 52, y = 112, px = v => x0 + (v - s.min) / (s.max - s.min) * w;
      const ticks = (s.ticks || []).map(v => `<line x1="${px(v)}" y1="${y - 5}" x2="${px(v)}" y2="${y + 5}" style="stroke:var(--mute)" stroke-width="1.2"/>${txt(v, px(v), y + 20, { s: 11, c: 'mute' })}`).join('');
      const hops = (s.hops || []).map(h => {
        const a = px(h.from), b = px(h.to), top = y - Math.min(58, 16 + Math.abs(b - a) * .42), up = h.down ? 2 * y - top : top;
        return `<path d="M${a} ${y} Q${(a + b) / 2} ${up} ${b} ${y}" fill="none" style="stroke:${col(h.c)}" stroke-width="2.2" stroke-linecap="round"${at(h.b, 'draw')}/>${h.t ? txt(h.t, (a + b) / 2, h.down ? (y + up) / 2 + 20 : (y + up) / 2 - 7, { s: 11.5, w: 600, c: h.c, b: h.b }) : ''}`;
      }).join('');
      const dots = (s.dots || []).map(d => `<g${at(d.b)}><circle cx="${px(d.v)}" cy="${y}" r="5.5" style="fill:${col(d.c)}"/>${d.t ? `<text x="${px(d.v)}" y="${y + 36}" font-size="11.5" font-weight="600" text-anchor="middle" style="fill:${col(d.c)}">${e(d.t)}</text>` : ''}</g>`).join('');
      return `<line x1="${x0 - 8}" y1="${y}" x2="${x0 + w + 8}" y2="${y}" style="stroke:var(--mute)" stroke-width="1.5" stroke-linecap="round"/>${ticks}${hops}${dots}`;
    },
    venn(s) {
      const R = s.regs, cy = 88, r = 54, ax = 124, bx = 196;
      const reg = (k, x, y, c) => (R[k] ? txt(R[k].t, x, y, { s: 15, w: 600, c: R[k].c || c, b: R[k].b }) : '');
      return `<rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="12" fill="none" style="stroke:var(--line)" stroke-width="1.2"/>
        <circle cx="${ax}" cy="${cy}" r="${r}" style="fill:${fill('a', 14)};stroke:${col('a')}" stroke-width="1.6"/><circle cx="${bx}" cy="${cy}" r="${r}" style="fill:${fill('g', 14)};stroke:${col('g')}" stroke-width="1.6"/>
        ${txt(s.a, ax - 30, 30, { s: 11, c: 'a', w: 600 })}${txt(s.b, bx + 30, 30, { s: 11, c: 'g', w: 600 })}
        ${reg('a', ax - 24, cy + 5, 'ink')}${reg('ab', (ax + bx) / 2, cy + 5, 'ink')}${reg('b', bx + 24, cy + 5, 'ink')}${reg('out', W - 40, H - 24, 'mute')}`;
    },
    arbol(s) {
      const L = s.levels, x0 = 30, dx = (W - 76) / L.length;
      const yc = s.foot ? 94 : 82;
      let nodes = [[x0, yc]], out = `<circle cx="${x0}" cy="${yc}" r="4" style="fill:var(--ink)"/>`, span = s.foot ? 112 : 132;
      L.forEach((lv, li) => {
        const next = [], each = span / nodes.length;
        nodes.forEach(([x, y]) => {
          for (let k = 0; k < lv.n; k++) {
            const yy = y + (k - (lv.n - 1) / 2) * (each / lv.n), xx = x + dx, c = lv.c?.[k] || (k % 2 ? 'g' : 'a');
            out += `<path d="M${x + 5} ${y} L${xx - 8} ${yy}" fill="none" style="stroke:${col(c)}" stroke-width="1.6" stroke-linecap="round" opacity=".75"${at(lv.b, 'draw')}/><circle cx="${xx}" cy="${yy}" r="${nodes.length * lv.n > 8 ? 3 : 4.5}" style="fill:${col(c)}"${at(lv.b)}/>`;
            if (lv.labels && nodes.length * lv.n <= 8) out += txt(lv.labels[k], xx, yy - 8, { s: 10.5, w: 600, c, b: lv.b });
            next.push([xx, yy]);
          }
        });
        if (lv.name) out += txt(lv.name, x0 + dx * (li + 1), 162, { s: 10, c: 'mute', b: lv.b });
        nodes = next;
      });
      return out + (s.foot ? txt(s.foot.t, W - 14, 19, { a: 'end', s: 12.5, w: 600, c: s.foot.c || 'ok', b: s.foot.b }) : '');
    },
    tabla(s) {
      const nc = s.cols.length, nr = s.rows.length, hw = s.hw ?? 46, cw = Math.min(46, (W - 28 - hw) / nc), ch = Math.min(26, (H - 44) / nr), x0 = (W - hw - cw * nc) / 2 + hw, y0 = Math.max(32, (H - (s.foot ? 20 : 0) - nr * ch) / 2 + 8);
      let out = s.cols.map((c, j) => txt(c, x0 + cw * (j + .5), y0 - 8, { s: 10.5, c: 'a', w: 600 })).join('') + s.rows.map((r, i) => txt(r, x0 - 8, y0 + ch * (i + .5) + 4, { s: 10.5, c: 'g', w: 600, a: 'end' })).join('');
      (s.hl || []).forEach(h => { out += `<rect x="${x0 + cw * h.c + 1.5}" y="${y0 + ch * h.r + 1.5}" width="${cw * (h.cs || 1) - 3}" height="${ch * (h.rs || 1) - 3}" rx="5" style="fill:${fill(h.col || 'ok', 34)};stroke:${col(h.col || 'ok')}" stroke-width="1.4"${at(h.b)}/>`; });
      for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) {
        out += `<rect x="${x0 + cw * j}" y="${y0 + ch * i}" width="${cw}" height="${ch}" fill="none" style="stroke:var(--line)" stroke-width="1"/>`;
        const v = s.cells?.[i]?.[j]; if (v != null && v !== '') out += txt(v.t ?? v, x0 + cw * (j + .5), y0 + ch * (i + .5) + 4, { s: 11, b: v.b });
      }
      return out + (s.foot ? txt(s.foot.t, W / 2, H - 6, { s: 12, w: 600, c: s.foot.c || 'ok', b: s.foot.b }) : '');
    },
    ciclo(s) {
      const n = s.items.length, cx = W / 2, cy = 86, R = 56, P = i => [cx + R * Math.sin(2 * Math.PI * i / n), cy - R * Math.cos(2 * Math.PI * i / n)];
      let out = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" style="stroke:var(--line)" stroke-width="1.5" stroke-dasharray="2 5"/>`;
      (s.marks || []).forEach(m => { const [x, y] = P(m.i); out += `<circle cx="${x}" cy="${y}" r="17" style="fill:${fill(m.c || 'ok', 36)};stroke:${col(m.c || 'ok')}" stroke-width="1.8"${at(m.b)}/>`; });
      s.items.forEach((t, i) => { const [x, y] = P(i); out += `<circle cx="${x}" cy="${y}" r="13" style="fill:var(--card);stroke:${col('a')}" stroke-width="1.3"${at(s.b?.[i])}/>${txt(t, x, y + 4.5, { s: 12.5, w: 600, b: s.b?.[i] })}`; });
      return out + (s.center ? txt(s.center.t, cx, cy + 5, { s: 13, w: 600, c: s.center.c || 'a', b: s.center.b }) : '') + (s.foot ? txt(s.foot.t, cx, H - 5, { s: 12, w: 600, c: s.foot.c || 'ok', b: s.foot.b }) : '');
    },
    figura(s) {
      return s.shapes.map(h => {
        const st = `fill:${h.fill ? fill(h.fill, h.k2 || 26) : 'none'};stroke:${col(h.c)}`, sw = ` stroke-width="${h.sw || 1.8}" stroke-linejoin="round" stroke-linecap="round"${h.dash ? ' stroke-dasharray="4 4"' : ''}`;
        if (h.k === 'poly') return `<path d="M${h.pts.map(p => p.join(' ')).join(' L')}${h.open ? '' : ' Z'}" style="${st}"${sw}${at(h.b, h.fill ? 'pop' : 'draw')}/>`;
        if (h.k === 'line') return `<path d="M${h.pts[0].join(' ')} L${h.pts[1].join(' ')}" style="${st}"${sw}${at(h.b, 'draw')}/>`;
        if (h.k === 'circle') return `<circle cx="${h.at[0]}" cy="${h.at[1]}" r="${h.r}" style="${st}"${sw}${at(h.b)}/>`;
        if (h.k === 'rect') return `<rect x="${h.at[0]}" y="${h.at[1]}" width="${h.w}" height="${h.h}" rx="${h.rx ?? 4}" style="${st}"${sw}${at(h.b)}/>`;
        return txt(h.t, h.at[0], h.at[1], { s: h.s || 12, w: h.w || 600, c: h.c || 'ink', a: h.a, b: h.b });
      }).join('');
    },
    pasos(s) {
      const n = s.lines.length, dy = Math.min(34, (H - 30) / n), y0 = (H - dy * (n - 1)) / 2 + 5;
      return s.lines.map((l, i) => txt(l.t ?? l, W / 2, y0 + dy * i, { s: l.s || (i === n - 1 ? 17 : 15), w: 600, c: l.c || (i === n - 1 ? 'ok' : 'ink'), b: l.b ?? i })).join('');
    },
  };

  const svg = id => { const c = CONCEPTOS[id]; return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(c.title)}">${build[c.scene.type](c.scene)}</svg>`; };
  // Tiempos que usa el dibujo (para la prueba: ninguno debe pasar del último rótulo).
  const maxBeat = id => Math.max(0, ...[...svg(id).matchAll(/data-b="(\d+)"/g)].map(m => +m[1]));

  // Abre la tarjeta sobre `root` (la pantalla del reto). Devuelve la función que la cierra.
  function open(root, id) {
    const c = CONCEPTOS[id];
    if (!c) return () => {};
    const still = !window.anime || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const veil = document.createElement('div');
    veil.className = 'con-veil';
    veil.innerHTML = `<div class="con-card" role="dialog" aria-modal="true" aria-label="${e(c.title)}">
      <div class="con-top"><div><small>Recuerda el concepto</small><h3>${e(c.title)}</h3></div></div>
      <div class="con-stage">${svg(id)}</div>
      <p class="con-cap" aria-live="polite"></p>
      <div class="con-dots">${c.beats.map(() => '<i></i>').join('')}</div>
      <div class="con-row"><button type="button" class="btn ghost" data-again>Repetir</button><button type="button" class="btn main" data-ok>Entendido</button></div>
    </div>`;
    root.appendChild(veil);
    const cap = veil.querySelector('.con-cap'), dots = [...veil.querySelectorAll('.con-dots i')], parts = [...veil.querySelectorAll('[data-b]')];
    const T = s => { s = s.replace(/(\d) %/g, '$1 %'); return typeof tex === 'function' ? tex(s) : s; };
    let timer = 0, alive = true;
    const hide = el => { el.style.opacity = 0; if (el.dataset.fx === 'draw') { const n = el.getTotalLength?.() || 200; el.style.strokeDasharray = n; el.style.strokeDashoffset = n; el.style.opacity = 1; } };
    function beat(k) {
      if (!alive) return;
      cap.innerHTML = T(c.beats[k]);
      dots.forEach((d, i) => d.classList.toggle('on', i <= k));
      const now = parts.filter(p => +p.dataset.b === k);
      if (still) now.forEach(p => { p.style.opacity = 1; p.style.strokeDashoffset = 0; });
      else {
        anime({ targets: cap, opacity: [0, 1], translateY: [6, 0], duration: 320, easing: 'easeOutQuad' });
        anime({ targets: now.filter(p => p.dataset.fx === 'draw'), strokeDashoffset: 0, duration: 700, delay: anime.stagger(90), easing: 'easeInOutSine' });
        anime({ targets: now.filter(p => p.dataset.fx !== 'draw'), opacity: [0, 1], translateY: [7, 0], duration: 460, delay: anime.stagger(70, { start: 120 }), easing: 'easeOutCubic' });
      }
      if (k + 1 < c.beats.length) timer = setTimeout(() => beat(k + 1), still ? 0 : 1500 + c.beats[k].replace(/\$[^$]*\$/g, 'xxxx').length * 42);
    }
    const play = () => { clearTimeout(timer); if (!still) { window.anime.remove(parts); parts.forEach(hide); } beat(0); };
    const close = () => { if (!alive) return; alive = false; clearTimeout(timer); window.anime?.remove(parts); veil.classList.remove('open'); setTimeout(() => veil.remove(), 220); };
    veil.addEventListener('click', ev => { if (ev.target === veil || ev.target.closest('[data-ok]')) close(); else if (ev.target.closest('[data-again]')) play(); });
    requestAnimationFrame(() => { veil.classList.add('open'); play(); veil.querySelector('[data-ok]').focus({ preventScroll: true }); });
    return close;
  }
  return { svg, maxBeat, open, types: Object.keys(build) };
})();
;
//#archivo js/gimnasio.js
// Gimnasio (spec 2026-11-19-gimnasio, pruebas tests/gimnasio.test.js): retos un poco más difíciles que los de las lecciones,
// guiados por un entrenador. Cada reto es un problema de varios pasos; cada paso es un juego gráfico ya existente con una sola
// ronda armada para ese paso, una sugerencia del entrenador (qué hacer y por qué) y dos ayudas que salen al fallar. Lo que sale
// bien queda escrito en el cuaderno: al final se ve el procedimiento completo y la estrategia. Aquí no se pierden vidas.
// Reto nuevo = solo datos en GYM_RETOS; `after` son las lecciones que lo abren (basta una hecha).

if (typeof ICON !== 'undefined') ICON.gym = svg('<path d="M6.5 6v12M17.5 6v12M3.5 9v6M20.5 9v6M6.5 12h11"/>');

// Los retos van en js/gimnasio-*.js (GYM_RETOS.push). La app publicada los lleva con el contenido de su curso: al abrir solo
// trae lo que pintan las listas (tools/empaquetar.js).
const GYM_RETOS = [];

// Mundos del curso con retos: [{ unit, ui, retos }] en el orden del curso. Un reto va en el primer mundo del curso que tiene
// alguna de sus lecciones `after`.
function gymRetos(c) {
  const out = [], seen = new Set();
  c.units.forEach((u, ui) => {
    const ids = new Set(u.lessons.map(l => l.id));
    const retos = GYM_RETOS.filter(r => !seen.has(r.id) && r.after.some(id => ids.has(id)));
    retos.forEach(r => seen.add(r.id));
    if (retos.length) out.push({ unit: u, ui, retos });
  });
  return out;
}
const gymOpen = (r, done, unlockAll) => !!unlockAll || r.after.some(id => !!(done || {})[id]);
// helps: ayudas usadas en cada paso (3 = se mostró la solución del paso).
const gymStars = helps => (helps.some(h => h >= 3) ? 1 : helps.some(h => h > 0) ? 2 : 3);
const gymStarsHTML = n => `<span class="gym-stars" aria-label="${n} de 3 estrellas">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;

// ---- Gimnasio cerebral por niveles (spec 2026-11-19-gimnasio-niveles) ----
const GYM_LEVELS = [
  { n: 1, name: 'Calentamiento', desc: 'Juegos de tus lecciones para entrar en calor. Cambian cada vez que repites.' },
  { n: 2, name: 'Fuerza', desc: 'Retos guiados un poco más difíciles que las lecciones. El entrenador te sugiere cada paso.' },
  { n: 3, name: 'Élite', desc: 'Los retos más exigentes: varios pasos y una estrategia completa.' },
];
// Barra con n discos por lado (más discos, más peso). Colores con --lc (el del nivel).
function gymPlates(n) {
  const p = [];
  for (let i = 0; i < n; i++) {
    const h = 20 - i * 5, y = 12 - h / 2;
    p.push(`<rect class="gp-plate" x="${15 - i * 5}" y="${y}" width="3.6" height="${h}" rx="1.4"/>`, `<rect class="gp-plate" x="${29.4 + i * 5}" y="${y}" width="3.6" height="${h}" rx="1.4"/>`);
  }
  return `<svg class="gym-plates" viewBox="0 0 48 24" aria-hidden="true"><rect class="gp-bar" x="2" y="10.6" width="44" height="2.8" rx="1.4"/>${p.join('')}</svg>`;
}
// Juegos que no van en el calentamiento: los de evaluación y, si hay otros, los «aburridos» (CLAUDE.md).
const GYM_NO_WARM = new Set(['pregunta-examen', 'laberinto-valor', 'domino-equivalencias', 'piramide-numerica', 'detective-pasos']);
const GYM_DULL = new Set(['arma-la-cuenta', 'escala-solucion', 'une-parejas', 'clasifica-cartas', 'ordena-terminos']);
// Calentamiento del mundo ui: tres juegos de las lecciones hechas (todas en modo revisión), intercalados por lección; n = veces
// superado, así al repetirlo salen otros.
function gymWarmup(c, ui, done, unlockAll, n = 0) {
  const u = c.units[ui], w = (typeof WORLDS !== 'undefined' && WORLDS[u.world]) || { name: u.title };
  const ls = u.lessons.filter(l => unlockAll || (done || {})[l.id]);
  // Primero lo que salió de la lección para el gimnasio (`gym`, Preicfes): son ejercicios que el estudiante aún no ha hecho.
  const pick = ok => ls.map(l => [...(l.gym || []), ...l.ex].filter(e => e.type === 'play' && !GYM_NO_WARM.has(e.game) && ok(e)).map(ex => ({ l, ex })));
  let pools = pick(e => !GYM_DULL.has(e.game));
  if (!pools.some(p => p.length)) pools = pick(() => true);
  const flat = [];
  for (let k = 0; pools.some(p => p[k]); k++) pools.forEach(p => p[k] && flat.push(p[k]));
  // tres juegos distintos; al repetir, otros (o, si no hay más de tres, en otro orden)
  const start = flat.length > 3 ? n * 3 : n, steps = [], games = new Set(), seen = {};
  for (let i = 0; i < flat.length && steps.length < 3; i++) {
    const { l, ex } = flat[(start + i) % flat.length];
    if (games.has(ex.game)) continue;
    games.add(ex.game);
    seen[l.id] = (seen[l.id] || 0) + 1;
    // La pista y la nota se leen del ejercicio al usarlas, no al armar el calentamiento: la lista del gimnasio se pinta
    // con el esqueleto del curso y el contenido (pista, explicación) llega al abrir el reto (js/carga.js).
    steps.push({
      title: seen[l.id] > 1 ? `${l.title} (${seen[l.id]})` : l.title,
      coach: `Calentamiento con «${l.title}». Antes de mover nada, recuerda la idea del video y lee bien qué pide el enunciado.`,
      get hints() { return [ex.hint || 'Lee el enunciado otra vez: ¿qué te pide exactamente?', `La idea está en el video de «${l.title}»: piensa cómo la usaba allí.`]; },
      get note() {
        let first = String(ex.explain || '').split(/\.\s/)[0];
        if ((first.match(/\$/g) || []).length % 2) first = '';   // no cortar dentro de una fórmula
        return first && first.length <= 180 ? `«${l.title}»: ${first.replace(/\.$/, '')}.` : `Repasaste «${l.title}».`;
      },
      ex,
    });
  }
  return {
    id: gymCal(c, ui), level: 1, warm: true, ui, after: u.lessons.map(l => l.id), open: steps.length > 0,
    title: `Calentamiento · ${w.name}`, strategy: 'Recuerda la idea del video antes de mover nada.',
    problem: 'Tres juegos de las lecciones que ya hiciste en este mundo, para entrar en calor antes de los retos.',
    answer: '', wrap: 'Ya calentaste. Cuando quieras, sube a Fuerza: retos más largos con el entrenador a tu lado.', steps,
  };
}
// El número del mundo en el curso entero: un docente ve el curso recortado (js/portal.js) y la marca debe ser la misma.
function gymCal(c, ui) { return `cal-${c.id}-${c.entero ? c.entero.units.indexOf(c.units[ui]) : ui}`; }
// Un reto guiado o un calentamiento por su id.
function gymFind(c, id, done, unlockAll, mine) {
  if (done === undefined && typeof S !== 'undefined') ({ done, unlockAll, gym: mine } = S);
  mine ||= {};
  const m = /^cal-.+-(\d+)$/.exec(id);
  if (m) { const ui = c.units.indexOf((c.entero || c).units[+m[1]]); return ui >= 0 ? gymWarmup(c, ui, done, unlockAll, mine[id]?.n || 0) : undefined; }
  return GYM_RETOS.find(r => r.id === id);
}
// Mundos del componente de ui hasta ui o hasta el último donde ya hizo alguna lección (si se adelantó), en orden.
function gymUpTo(c, ui, done = {}) {
  const same = c.units.map((u, i) => i).filter(i => c.units[i].block === c.units[ui]?.block);
  const top = Math.max(ui, ...same.filter(i => c.units[i].lessons.some(l => done[l.id])));
  return same.filter(i => i <= top);
}
// Tu nivel: calentar el mundo, luego el primer reto de Fuerza sin superar, luego Élite; todo superado: calentar.
function gymRecommend(c, ui, done, unlockAll, mine = {}) {
  const near = gymUpTo(c, ui, done || {}).reverse();
  const warmOf = i => gymWarmup(c, i, done, unlockAll, mine[gymCal(c, i)]?.n || 0);
  const mineW = warmOf(ui);
  // si su mundo aún no tiene lecciones hechas, el calentamiento abierto más cercano
  const warm = mineW.open ? mineW : near.map(warmOf).find(w => w.open) || mineW;
  if (warm.open && !mine[warm.id]) return { level: 1, item: warm };
  const groups = gymRetos(c).filter(g => near.includes(g.ui)).sort((a, b) => b.ui - a.ui);
  for (const lv of [2, 3]) {
    const r = groups.flatMap(g => g.retos).find(x => x.level === lv && gymOpen(x, done, unlockAll) && !mine[x.id]);
    if (r) return { level: lv, item: r };
  }
  return { level: 1, item: warm };
}

// Primer ejercicio de una lista: abierto y sin superar; si todos lo están, el que tiene menos estrellas. Pura.
function gymSiguiente(items, mine = {}, isOpen = () => true) {
  const ab = items.filter(isOpen);
  return ab.find(r => !mine[r.id]) || ab.slice().sort((a, b) => (mine[a.id]?.best || 0) - (mine[b.id]?.best || 0))[0] || null;
}
// Pasa el filtro «Por hacer» o «Superados». Pura.
const gymFiltra = (items, f, mine = {}) => items.filter(r => (f === 'hacer' ? !mine[r.id] : f === 'hechos' ? !!mine[r.id] : true));
// La barra que sube el personaje: hasta tres discos por lado; los que no van con el nivel esperan afuera.
const GYM_BARRA = `<svg class="gb-svg" viewBox="0 0 340 100" aria-hidden="true"><rect class="gb-rod" x="6" y="46" width="328" height="8" rx="4"/>${[0, 1, 2].map(i => {
  const h = 88 - i * 20, w = 17, y = 50 - h / 2, xi = 74 - i * 20;
  return [[xi, 'izq'], [340 - xi - w, 'der']].map(([x, l]) => `<g class="gb-p p${i + 1} ${l}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><rect class="br" x="${x + 3}" y="${y + 7}" width="3.500" height="${h - 14}" rx="1.700"/></g>`).join('');
}).join('')}<rect class="gb-tope" x="93" y="40" width="7" height="20" rx="2.500"/><rect class="gb-tope" x="240" y="40" width="7" height="20" rx="2.500"/></svg>`;
const GYM_DADO = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9v.01M15 9v.01M12 12v.01M9 15v.01M15 15v.01"/></svg>';
const gymDisco = n => `<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="gd-a" cx="32" cy="32" r="29"/><circle class="gd-b" cx="32" cy="32" r="20"/><circle class="gd-c" cx="32" cy="32" r="11"/><text x="32" y="37">${n}</text></svg>`;

// Mundo de un reto (el calentamiento sabe el suyo; un reto guiado va en el primer mundo con una de sus lecciones) y su color
// (mundoColor, js/app.js): las tarjetas, la portada y el final de un reto llevan el color de su mundo, como el mapa.
const gymUi = (c, r) => (r.warm ? r.ui : gymRetos(c).find(g => g.retos.includes(r))?.ui ?? -1);
const gymTinta = (c, ui) => (ui >= 0 && typeof mundoColor === 'function' ? mundoColor(c, ui) : 'var(--brand)');
// Cabecera de un reto: «Mundo N · nombre» del mundo donde va.
const gymDonde = (c, ui) => (ui >= 0 ? `Mundo ${worldNo(c, ui)} · ${esc((WORLDS[c.units[ui].world] || {}).name || c.units[ui].title)}` : '');

// gymFocus: curso, mundo del nivel del estudiante, nivel elegido y filtro; lo pone el botón de las pesas.
let gymFocus = null;

// Colores del gimnasio: los del curso, salvo en los cursos con paleta de lección (js/app.js): niveles en hielo, oro y naranja.
const gymLx = c => typeof lecNeutra === 'function' && lecNeutra(c);
const gymColors = c => (gymLx(c) ? '--c:var(--brand);--g1:var(--brand);--g2:var(--gold);--g3:var(--fire);--g4:var(--card2)'
  : typeof gymFabColors === 'function' ? gymFabColors(c) : `--c:${c.color}`);

function renderGym() {
  const c = courseById(S.course), mine = S.gym || {};
  const ui = gymFocus?.course === c.id && c.units[gymFocus.ui] ? gymFocus.ui : courseLevelUi(c, null, { done: S.done, last: S.lastLesson });
  const rec = gymRecommend(c, ui, S.done, S.unlockAll, mine);
  gymFocus = { course: c.id, ui, lvl: gymFocus?.course === c.id && gymFocus.lvl ? gymFocus.lvl : rec.level, ver: (gymFocus?.course === c.id && gymFocus.ver) || 'todos' };
  const u = c.units[ui], blockName = c.blocks?.find(b => b.id === u.block)?.name;
  const worlds = gymUpTo(c, ui, S.done || {}), block = c.units.map((x, i) => i).filter(i => c.units[i].block === u.block);
  const warms = worlds.map(i => gymWarmup(c, i, S.done, S.unlockAll, mine[gymCal(c, i)]?.n || 0)).filter(w => w.open || w.ui === ui);
  const groups = gymRetos(c).filter(g => block.includes(g.ui));
  const byLevel = lv => (lv === 1 ? warms.slice().reverse() : groups.flatMap(g => g.retos).filter(r => r.level === lv));
  const isOpen = r => (r.warm ? r.open : gymOpen(r, S.done, S.unlockAll));
  const all = [1, 2, 3].flatMap(byLevel), passed = all.filter(r => mine[r.id]).length;
  const stars = all.reduce((t, r) => t + (mine[r.id]?.best || 0), 0);
  const uiDe = r => (r.warm ? r.ui : groups.find(g => g.retos.includes(r))?.ui ?? ui);
  const W = i => WORLDS[c.units[i].world] || { name: c.units[i].title };
  const wName = i => W(i).name;
  // Lo que toca en un nivel: en el recomendado, lo de hoy; en los otros, lo primero abierto y sin superar (de tu mundo hacia atrás).
  const toca = lv => (lv === rec.level && isOpen(rec.item) ? rec.item : gymSiguiente(lv === 1 ? byLevel(1) : byLevel(lv).slice().sort((a, b) => (uiDe(a) > ui) - (uiDe(b) > ui) || Math.abs(uiDe(a) - ui) - Math.abs(uiDe(b) - ui)), mine, isOpen));

  // Tarjeta de un reto: la lámina de su mundo en el color del mundo, el disco del nivel y lo que pide.
  const item = r => {
    const open = isOpen(r), best = mine[r.id]?.best, key = !r.warm && lessonsOf(c).find(l => r.after.includes(l.id)), i = uiDe(r);
    const de = r.warm ? [...new Set(r.steps.map(x => x.title.replace(/ \(\d+\)$/, '')))].join(' · ') : r.strategy;
    const sub = open ? esc(de) : r.warm ? 'Haz una lección de este mundo para abrirlo' : `Termina «${esc(key?.title || 'la lección')}» para abrirlo`;
    return `<button class="gym-item lv${r.level}${open ? '' : ' locked'}${best ? ' done' : ''}" data-reto="${r.id}"${open ? '' : ' aria-disabled="true"'} style="--c:${gymTinta(c, i)}">
      <span class="gi-art world-art" aria-hidden="true">${W(i).art || ''}<span class="gi-lv">${open ? gymPlates(r.level) : ICON.lock}</span>${best ? `<span class="gi-ok">${ICON.check}</span>` : ''}</span>
      <span class="gi-body"><small class="gi-mundo">Mundo ${worldNo(c, i)}${i === ui ? '<span class="gw-here">Tu mundo</span>' : ''}</small><b>${esc(r.warm ? wName(r.ui) : r.title)}</b><small>${sub}</small>
      <span class="gi-end">${gymStarsHTML(best || 0)}<span>${r.steps.length} ${r.warm ? 'juegos' : 'pasos'}</span></span></span></button>`;
  };
  const lista = lv => {
    const ver = gymFocus.ver, its = gymFiltra(byLevel(lv), ver, mine);
    if (!byLevel(lv).length) return `<div class="gym-soon lv${lv}">${mascotSVG('think', 'm-soon')}<p><b>Pronto llegan retos de este nivel</b> a ${esc(blockName || c.name)}. Mientras tanto, calienta con los juegos de tus lecciones.</p>
      <button class="btn ghost" data-lv="1">Ir al calentamiento</button></div>`;
    if (!its.length) return `<p class="gym-nada">${ver === 'hechos' ? 'Aún no has superado ninguno de este nivel.' : '¡Los superaste todos! Puedes repetirlos para ganar más estrellas.'}</p>`;
    // Una sola rejilla en el orden de los mundos (antes, una sección por mundo con una tarjeta: mucho vacío).
    return `<div class="gym-list">${(lv === 1 ? its : groups.flatMap(g => g.retos.filter(r => its.includes(r)))).map(item).join('')}</div>`;
  };

  view.innerHTML = `<div class="gym${gymLx(c) ? ' lx' : ''}" style="${gymColors(c)}">
    <header class="gym-top">
      <button class="world-back" data-back-course>${ICON.back}<span>Volver al curso</span></button>
      <div class="gym-tit"><span class="gh-art">${GYM_3D}</span><div><h1>Gimnasio cerebral</h1><p>${esc(c.name)}${blockName ? ` · ${esc(blockName)}` : ''}</p></div></div>
      <div class="gh-stats"><span><b>${passed}<small>/${all.length}</small></b>superados</span><span><b><i class="gh-star">★</i>${stars}</b>estrellas</span></div>
    </header>
    <section class="gym-hero" aria-label="Elige el peso y entrena">
      <div class="gb-escena"><span class="gb-luz"></span><div class="gb-lev"><div class="gb-barra">${GYM_BARRA}</div><div class="gb-mono">${mascotSVG('cheer')}</div></div><span class="gb-piso"></span></div>
      <div class="gym-today"><p class="gt-eyebrow"></p><h2></h2><p class="gt-sub"></p>
        <div class="gt-acts"><button class="btn" type="button" data-ir></button><button class="gt-dado" type="button" data-dado aria-label="Sorpréndeme: un reto al azar">${GYM_DADO}</button></div>
        <p class="gt-pista">También puedes levantar la barra con el dedo.</p></div>
      <div class="gym-levels" role="group" aria-label="Niveles del gimnasio">${GYM_LEVELS.map(x => {
        const its = byLevel(x.n), d = its.filter(r => mine[r.id]).length;
        return `<button class="gym-lv lv${x.n}" type="button" data-lv="${x.n}" aria-pressed="false" style="--p:${its.length ? d / its.length : 0}">
          <span class="gd">${gymDisco(x.n)}</span><b>${x.name}</b><small>${its.length ? `${d} de ${its.length}` : 'Pronto'}</small>${x.n === rec.level ? '<span class="glv-tag">Tu nivel</span>' : ''}</button>`;
      }).join('')}</div>
    </section>
    <div class="gym-barra2"><h2 class="gym-h"></h2><span class="gym-cuenta"></span><div class="gym-ver" role="group" aria-label="Qué retos ver">${[['todos', 'Todos'], ['hacer', 'Por hacer'], ['hechos', 'Superados']].map(([k, t]) => `<button type="button" data-ver="${k}">${t}</button>`).join('')}</div></div>
    <div class="gym-lista"></div>
  </div>`;
  const G = $('.gym', view), q = s => $(s, G), hero = q('.gym-hero'), lev = q('.gb-lev'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let actual = null;
  const abre = (id, quien) => {
    const r = id && gymFind(c, id);
    if (!r || !isOpen(r)) {
      if (quien) { quien.classList.remove('no'); void quien.offsetWidth; quien.classList.add('no'); }
      return toast(r?.warm ? 'Haz una lección de este mundo para calentar aquí.' : r ? 'Termina la lección de este tema para abrir el reto.' : 'Haz una lección de este mundo y vuelve a calentar.');
    }
    startReto(c, r);
  };
  const pintaLista = () => {
    q('.gym-lista').innerHTML = lista(gymFocus.lvl);
    G.querySelectorAll('[data-ver]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ver === gymFocus.ver));
    q('.gym-lista').querySelectorAll('[data-reto]').forEach(b => { b.onclick = () => abre(b.dataset.reto, b); });
    const lv = $('[data-lv]', q('.gym-lista')); if (lv) lv.onclick = () => { pon(1, true); q('.gym-lv.lv1').focus({ preventScroll: true }); };
  };
  const pon = (lv, anima) => {
    gymFocus.lvl = lv;
    const L = GYM_LEVELS[lv - 1]; actual = toca(lv);
    hero.className = `gym-hero lv${lv}`;
    G.querySelectorAll('.gym-lv').forEach(b => { const on = +b.dataset.lv === lv; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    q('.gt-eyebrow').textContent = lv === rec.level ? `Tu entrenamiento de hoy · ${L.name}` : `Nivel ${lv} · ${L.name}`;
    q('.gym-today h2').textContent = actual ? actual.title : byLevel(lv).length ? 'Aún está cerrado' : 'Pronto llegan retos de este nivel';
    q('.gt-sub').textContent = actual ? (actual.warm ? `${actual.steps.length} juegos de las lecciones que ya hiciste.` : `${actual.steps.length} pasos con tu entrenador. Estrategia: ${actual.strategy}`) : byLevel(lv).length ? 'Haz las lecciones de este mundo para abrir este nivel.' : 'Mientras tanto, calienta con los juegos de tus lecciones.';
    const b = q('[data-ir]'); b.innerHTML = `Entrenar ${ICON.right}`; b.disabled = !actual;
    q('[data-dado]').disabled = byLevel(lv).filter(isOpen).length < 2;
    q('.gt-pista').hidden = !actual; hero.classList.toggle('cerrado', !actual);
    q('.gym-h').textContent = lv === 1 ? 'Calienta por mundos' : `Retos de ${L.name}`;
    const its = byLevel(lv); q('.gym-cuenta').textContent = its.length ? `${its.filter(r => mine[r.id]).length} de ${its.length} superados` : '';
    pintaLista();
    if (anima && !quieto) { lev.classList.remove('sube'); void lev.offsetWidth; lev.classList.add('sube'); }
  };
  $('[data-back-course]', view).onclick = () => go('learn');
  q('[data-ir]').onclick = () => actual && abre(actual.id);
  q('[data-dado]').onclick = () => { const ab = byLevel(gymFocus.lvl).filter(r => isOpen(r) && r.id !== actual?.id); if (ab.length) abre(ab[Math.floor(Math.random() * ab.length)].id); };
  G.querySelectorAll('[data-ver]').forEach(b => { b.onclick = () => { gymFocus.ver = b.dataset.ver; pintaLista(); }; });
  // Los discos: se tocan o se arrastran hasta la barra.
  G.querySelectorAll('.gym-lv').forEach(b => {
    let id = null, x0 = 0, y0 = 0, cop = null, movio = false;
    const quita = () => { cop?.remove(); cop = null; hero.classList.remove('espera'); };
    b.onpointerdown = e => { if (e.button) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; movio = false; };
    b.onpointermove = e => {
      if (e.pointerId !== id) return;
      if (!cop && Math.hypot(e.clientX - x0, e.clientY - y0) > 9) {
        movio = true; b.setPointerCapture(id); hero.classList.add('espera');
        cop = b.querySelector('.gd').cloneNode(true); cop.className = `gd gd-vuela lv${b.dataset.lv}`; G.append(cop);
      }
      if (cop) { cop.style.left = `${e.clientX / zk()}px`; cop.style.top = `${e.clientY / zk()}px`; }
    };
    b.onpointerup = e => {
      if (e.pointerId !== id) return;
      id = null; if (!cop) return;
      const r = q('.gb-escena').getBoundingClientRect(), dentro = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom + 30;
      quita(); if (dentro) pon(+b.dataset.lv, true);
    };
    b.onpointercancel = () => { id = null; movio = false; quita(); };
    b.onclick = () => { if (movio) { movio = false; return; } pon(+b.dataset.lv, true); };
  });
  // La barra se levanta con el dedo: arriba del todo, empieza el entrenamiento.
  const barra = q('.gb-barra'); let bid = null, by = 0, sube = 0;
  barra.onpointerdown = e => { if (e.button || !actual) return; bid = e.pointerId; by = e.clientY; sube = 0; barra.setPointerCapture(bid); lev.classList.remove('sube'); lev.classList.add('mano'); };
  barra.onpointermove = e => { if (e.pointerId !== bid) return; sube = Math.max(0, Math.min(1, (by - e.clientY) / 70)); lev.style.setProperty('--sube', sube.toFixed(3)); hero.classList.toggle('arriba', sube >= 1); };
  const suelta = e => { if (e.pointerId !== bid) return; bid = null; const ya = e.type === 'pointerup' && sube >= 1; lev.classList.remove('mano'); lev.style.setProperty('--sube', 0); hero.classList.remove('arriba'); if (ya) abre(actual.id); };
  barra.onpointerup = suelta; barra.onpointercancel = suelta;
  barra.addEventListener('touchstart', e => e.preventDefault(), { passive: false });   // subir la barra no desplaza la página
  pon(gymFocus.lvl, true);
}

// ---- un reto guiado ----
function startReto(c, r) {
  if (typeof planMotivo === 'function' && r.after.length && r.after.every(id => planMotivo(id))) return openBloqueo(r.after[0]);   // su lección no está en el plan
  setGameCourse(c.id);
  const back = tab;
  cleanup?.(); cleanup = null;
  const helps = r.steps.map(() => 0), notes = [];
  let pos = -1, handle = null, finished = false;

  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson gym-run${gymLx(c) ? ' lx' : ''}" style="${gymColors(c)}">
    <div class="lesson-top">
      <button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button>
      <ol class="gym-seg" aria-label="Pasos del reto">${r.steps.map((s, i) => `<li><span class="pz-sr-gym">Paso ${i + 1}: ${esc(s.title)}</span></li>`).join('')}</ol>
      <span class="tb-stat gym-badge" title="Gimnasio">${ICON.gym}</span>
    </div>
    <div class="lesson-body"></div>
    <div class="lesson-foot"><button class="btn main">Empezar</button></div>
    <div class="feedback" role="status"></div>
  </div>`;
  ov.classList.add('open');
  document.body.classList.add('in-lesson');
  const root = $('.lesson', ov), body = $('.lesson-body', ov), btn = $('.btn.main', ov), fb = $('.feedback', ov), segs = [...ov.querySelectorAll('.gym-seg li')];
  const avanza = n => segs.forEach((s, i) => { s.className = i < n ? (helps[i] ? 'ok ayuda' : 'ok') : i === n ? 'now' : ''; if (i === n) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });

  let closeConcept = null;
  const conceptOf = s => (s.concept && typeof CONCEPTOS !== 'undefined' && CONCEPTOS[s.concept]) || null;
  const teardown = () => { closeConcept?.(); closeConcept = null; handle?.destroy?.(); handle = null; };
  function close(to) {
    if (!finished && pos >= 0) {
      return ask({ title: '¿Salir del reto?', text: 'Lo que llevas de este reto no se guarda.', ok: 'Salir', cancel: 'Seguir entrenando', danger: true })
        .then(yes => { if (yes && lessonClose === close) { finished = true; close(to); } });
    }
    teardown();
    document.removeEventListener('keydown', onKey);
    ov.classList.remove('open'); ov.innerHTML = '';
    document.body.classList.remove('in-lesson');
    lessonClose = null;
    go(typeof to === 'string' ? to : back);
  }
  lessonClose = close;
  ov.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => close(); });

  const plan = cur => `<ol class="gym-plan">${r.steps.map((s, i) => `<li class="${i < cur ? 'ok' : i === cur ? 'now' : ''}"><span>${i < cur ? ICON.check : i + 1}</span>${esc(s.title)}</li>`).join('')}</ol>`;
  const notebook = () => (notes.length ? `<section class="gym-notes"><h3>Tu cuaderno</h3><ol>${notes.map(n => `<li>${tex(n)}</li>`).join('')}</ol></section>` : '');
  const strat = () => `<div class="gym-strat"><small>Estrategia</small><b>${esc(r.strategy)}</b></div>`;

  // Portada del reto (rediseño del 2026-11-30): la lámina de su mundo con el disco del nivel, el problema, la estrategia y el
  // plan en una tarjeta, todo en el color del mundo.
  const rUi = gymUi(c, r), rW = (rUi >= 0 && WORLDS[c.units[rUi].world]) || {};
  function intro() {
    body.className = 'lesson-body';
    body.innerHTML = `<div class="gym-intro" style="--c:${gymTinta(c, rUi)}">
      ${rW.art ? `<div class="gym-banda lv${r.level}" aria-hidden="true"><span class="world-art">${rW.art}</span><span class="gb-disco">${gymDisco(r.level)}</span></div>` : ''}
      <p class="gym-eyebrow lv${r.level}">${r.warm ? 'Calentamiento' : `Nivel ${r.level} · ${GYM_LEVELS[r.level - 1].name}`}${rUi >= 0 ? ` · ${gymDonde(c, rUi)}` : ''}</p>
      <h2>${esc(r.title)}</h2>
      <div class="gym-cols"><div class="gym-problem">${tex(r.problem)}</div>
      <div class="gym-ruta">${strat()}<h3>El plan · ${r.steps.length} ${r.warm ? 'juegos' : 'pasos'}</h3>${plan(-1)}</div></div>
      <p class="gym-calma"><span>${mascotSVG('think')}</span>Voy contigo en cada paso. Si te equivocas no pierdes vidas: te doy una ayuda y lo intentas otra vez.</p>
    </div>`;
    btn.textContent = 'Empezar'; btn.disabled = false;
    btn.onclick = () => { pos = 0; step(); };
  }

  function coach(text, label) {
    $('.coach p', body).innerHTML = tex(text);
    $('.coach small', body).textContent = label;
    const k = $('.coach', body); k.classList.remove('nudge'); void k.offsetWidth; k.classList.add('nudge');
  }

  function step() {
    teardown();
    root.classList.remove('fb-open');
    fb.className = 'feedback';
    body.className = 'lesson-body';
    body.style.paddingBottom = '';
    body.scrollTop = 0;
    avanza(pos);
    if (pos >= r.steps.length) return finish();
    const s = r.steps[pos];
    // Un solo contenedor: mountSketch (kit.js) mide el primer hijo de .lesson-body para achicar el juego si no cabe.
    body.innerHTML = `<div class="gym-step"><div class="gym-lado"><details class="gym-reto"${esEscritorio() && innerHeight / zk() > 760 ? ' open' : ''}><summary><span>El reto</span><span class="gr-n">Paso ${pos + 1} de ${r.steps.length}</span></summary><div>${tex(r.problem)}</div></details>
      <div class="coach" role="note"><span class="coach-av">${mascotSVG('think')}</span><div><small>Paso ${pos + 1} · ${esc(s.title)}</small><p></p>${conceptOf(s) ? `<button type="button" class="con-btn" data-concept>${ICON.bulb}Recordar el concepto</button>` : ''}</div></div>
      ${notebook()}</div><div class="gym-ex"></div></div>`;
    const cb = $('[data-concept]', body);
    if (cb) cb.onclick = () => { cb.classList.remove('pulse'); closeConcept?.(); closeConcept = CON.open(root, s.concept); };
    coach(s.coach, `Paso ${pos + 1} · ${s.title}`);
    btn.textContent = 'Comprobar'; btn.disabled = true;
    handle = renderExercise($('.gym-ex', body), s.ex, ok => { btn.disabled = !ok; });
    btn.onclick = check;
  }

  function showFb(kind, html, label, then) {
    fb.className = `feedback show ${kind}`;
    fb.innerHTML = `<div class="fb-in">${html}<button class="btn">${label}</button></div>`;
    root.classList.add('fb-open');
    $('.btn', fb).focus({ preventScroll: true });
    body.style.paddingBottom = `${Math.max(0, fb.offsetHeight - $('.lesson-foot', ov).offsetHeight) + 24}px`;
    const t0 = Date.now();   // un doble toque en «Comprobar» no cierra la ayuda sin leerla
    $('.btn', fb).onclick = () => { if (Date.now() - t0 < 350) return; fb.classList.remove('show'); root.classList.remove('fb-open'); body.style.paddingBottom = ''; then(); };
  }

  function check() {
    const s = r.steps[pos], res = handle.check();
    if (res.ok) {
      handle.lock(true); Sfx.ok();
      notes.push(s.note);
      return showFb('ok', `<div class="fb-head"><span class="fb-icon">${ICON.check}</span><h4>¡Paso logrado!</h4></div>
        ${s.ex.explain ? `<p class="fb-exp">${tex(s.ex.explain)}</p>` : ''}
        <p class="gym-noted"><small>Al cuaderno</small>${tex(s.note)}</p>`, pos + 1 < r.steps.length ? 'Siguiente paso' : 'Ver el resultado', () => { pos++; step(); });
    }
    Sfx.bad();
    helps[pos]++;
    if (helps[pos] <= s.hints.length) {
      const h = s.hints[helps[pos] - 1];
      $('[data-concept]', body)?.classList.add('pulse');   // atascado: el concepto está a un toque
      return showFb('bad', `<div class="fb-head"><span class="fb-icon">${ICON.bulb}</span><h4>Todavía no. Te ayudo</h4></div>
        <p class="fb-exp">${tex(h)}</p>`, 'Intentar de nuevo', () => { btn.disabled = true; coach(h,`Ayuda ${helps[pos]} de ${s.hints.length} · ${s.title}`); });
    }
    handle.lock(false);
    notes.push(s.note);
    showFb('bad', `<div class="fb-head"><span class="fb-icon">${ICON.bulb}</span><h4>Así se resuelve este paso</h4></div>
      <div class="fb-sol">${tex(typeof texify === 'function' ? texify(res.solution) : res.solution)}</div>
      ${s.ex.explain ? `<p class="fb-exp">${tex(s.ex.explain)}</p>` : ''}
      <p class="gym-noted"><small>Al cuaderno</small>${tex(s.note)}</p>`, pos + 1 < r.steps.length ? 'Siguiente paso' : 'Ver el resultado', () => { pos++; step(); });
  }

  function finish() {
    finished = true;
    S.gym ||= {};
    // XP completa la primera vez o al mejorar las estrellas; repetir el mismo resultado da 5.
    // Un calentamiento repetido no da XP (son juegos de lecciones ya hechas): así no se llena la meta repitiéndolo.
    const stars = gymStars(helps), prev = S.gym[r.id]?.best || 0;
    const xp = stars > prev ? (r.warm ? 5 : stars === 3 ? 15 : 10) : r.warm ? 0 : 5;
    S.gym[r.id] = { best: Math.max(prev, stars), at: Date.now(), n: (S.gym[r.id]?.n || 0) + 1 };
    let newStreak = false;
    if (xp) { addXP(xp); newStreak = markStreak(); }
    save();
    avanza(r.steps.length);
    const ayudas = helps.reduce((t, h) => t + Math.min(h, 3), 0);
    body.innerHTML = `<div class="gym-done" style="--c:${gymTinta(c, rUi)}"><canvas class="confetti"></canvas>
      <div class="gb-lev gb-win lv${r.level} sube"><div class="gb-barra">${GYM_BARRA}</div><div class="gb-mono">${mascotSVG('cheer')}</div></div>
      ${rUi >= 0 ? `<p class="fin-eyebrow">${r.warm ? 'Calentamiento' : GYM_LEVELS[r.level - 1].name} · ${gymDonde(c, rUi)}</p>` : ''}
      <h2>${stars === 3 ? '¡Reto superado sin ayudas!' : '¡Reto superado!'}</h2>
      <p class="muted">${esc(r.title)}</p>
      <div class="fin-stats">
        <div class="fs star"><i>${ICON.star}</i><b>${stars}<small>/3</small></b><small>${prev && stars > prev ? `Antes: ${prev}` : 'Estrellas'}</small></div>
        <div class="fs ayu"><i>${ICON.bulb}</i><b>${ayudas}</b><small>${ayudas === 1 ? 'Ayuda' : 'Ayudas'}</small></div>
        <div class="fs xp"><i>${ICON.bolt}</i><b>+${xp}</b><small>XP</small></div>
      </div>
      ${r.answer ? `<div class="gym-answer"><small>Respuesta</small><p>${tex(r.answer)}</p></div>` : ''}
      ${strat()}
      <p class="gym-wrap">${tex(r.wrap)}</p>
      <section class="gym-notes"><h3>Tu procedimiento</h3><ol>${notes.map(n => `<li>${tex(n)}</li>`).join('')}</ol></section>
      ${newStreak ? `<p class="streak-up">${ICON.flame} ¡Racha de ${S.streak} ${S.streak === 1 ? 'día' : 'días'}!</p>` : ''}
    </div>`;
    btn.textContent = 'Volver al gimnasio'; btn.disabled = false; btn.onclick = () => close();
    Sfx.win();
    requestAnimationFrame(() => confetti($('.confetti', body)));
  }

  function onKey(e) {
    if (e.key !== 'Enter' || e.target.closest?.('input, textarea')) return;
    const target = fb.classList.contains('show') ? $('.btn', fb) : !btn.disabled && btn;
    // Enter sobre otro control (la X, «El reto», «Ver pista»…) hace lo suyo, no comprueba.
    if (e.target !== target && e.target.closest?.('button, summary, a, details')) return;
    if (target) { e.preventDefault(); target.click(); }
  }
  document.addEventListener('keydown', onKey);
  intro();
}
;
//#esqueleto retos
// Esqueleto (retos): lo saca tools/empaquetar.js de los datos ya armados; el contenido llega con su curso.
GYM_RETOS.push(...JSON.parse('[{"id":"gym-concreto","after":["alg-12","alg-12e"],"level":2,"title":"Concreto para la losa","strategy":"Partes iguales y después el factor","steps":[{"ex":{"type":"play","game":"reparto"}},{"ex":{"type":"play","game":"estira-barra"}},{"ex":{"type":"play","game":"reparto"}}]},{"id":"gym-obra","after":["alg-12f"],"level":3,"title":"La obra que se adelanta","strategy":"Contar el trabajo en obreros·día","steps":[{"ex":{"type":"play","game":"barra-razon"}},{"ex":{"type":"play","game":"la-obra"}}]},{"id":"gym-bus","after":["alg-12f"],"level":2,"title":"Alcanzar al bus","strategy":"Ventaja ÷ diferencia de velocidades","steps":[{"ex":{"type":"play","game":"duplica-magnitud"}},{"ex":{"type":"play","game":"persecucion"}},{"ex":{"type":"play","game":"duplica-magnitud"}}]},{"id":"gym-muro","after":["alg-12f"],"level":3,"title":"Pintar a dos manos","strategy":"Sumar rapideces, no tiempos","steps":[{"ex":{"type":"play","game":"trabajo-conjunto"}},{"ex":{"type":"play","game":"barra-razon"}},{"ex":{"type":"play","game":"duplica-magnitud"}}]},{"id":"gym-tele","after":["alg-13c","alg-13d"],"level":2,"title":"Sube y luego rebaja","strategy":"Encadenar factores","steps":[{"ex":{"type":"play","game":"estira-barra"}},{"ex":{"type":"play","game":"cascada"}},{"ex":{"type":"play","game":"precio-original"}}]},{"id":"gym-chaqueta","after":["alg-13c"],"level":3,"title":"La chaqueta con impuesto y rebaja","strategy":"Deshacer los cambios en reversa","steps":[{"ex":{"type":"play","game":"precio-original"}},{"ex":{"type":"play","game":"precio-original"}}]},{"id":"gym-hermanas","after":["alg-1"],"level":2,"title":"Las tres hermanas","strategy":"Una sola incógnita para todo","steps":[{"ex":{"type":"play","game":"cinta-ecuacion"}},{"ex":{"type":"play","game":"despeja-x"}}]},{"id":"gym-madre","after":["alg-1"],"level":3,"title":"La madre y el hijo","strategy":"El tiempo pasa igual para todos","steps":[{"ex":{"type":"play","game":"edades-barras"}},{"ex":{"type":"play","game":"despeja-x"}}]},{"id":"gym-recibos","after":["alg-101"],"level":2,"title":"Los dos recibos","strategy":"Comparar para eliminar","steps":[{"ex":{"type":"play","game":"elimina-variable"}},{"ex":{"type":"play","game":"dos-compras"}},{"ex":{"type":"play","game":"dos-rectas"}}]},{"id":"gym-z-ct-caja","after":["pu-ct-1","pu-ct-2"],"level":2,"title":"La caja y el pedido","strategy":"Rompe lo justo y parte en bloques","steps":[{"ex":{"type":"play","game":"ct-rompe-diez"}},{"ex":{"type":"play","game":"ct-bloques-producto"}}]},{"id":"gym-z-ct-cambio","after":["pu-ct-3","pu-ct-4"],"level":3,"title":"Canastas y devuelta","strategy":"Reparte por puestos y empieza por lo grande","steps":[{"ex":{"type":"play","game":"ct-division-larga"}},{"ex":{"type":"play","game":"ct-devuelta-monedas"}}]},{"id":"gym-z-curso","after":["pu-cm-2","pu-cm-3"],"level":2,"title":"Cómo llega el curso","strategy":"Cada porcentaje, con su todo","steps":[{"ex":{"type":"play","game":"rejilla-otra"}},{"ex":{"type":"play","game":"que-porcentaje"}}]},{"id":"gym-z-cadena","after":["pu-cm-3","pu-cm-4"],"level":3,"title":"Sube, baja y se multiplica","strategy":"Los cambios se multiplican","steps":[{"ex":{"type":"play","game":"factor-final"}},{"ex":{"type":"play","game":"crece-factor"}}]},{"id":"gym-z-marco","after":["pu-ge-4","pu-ge-5"],"level":2,"title":"El marco y su hueco","strategy":"Área grande menos hueco","steps":[{"ex":{"type":"play","game":"marco-hueco"}},{"ex":{"type":"play","game":"anden-ancho"}}]},{"id":"gym-z-cables","after":["pu-ge-2","pu-ge-3"],"level":3,"title":"Los cables y la sombra","strategy":"Busca el triángulo escondido","steps":[{"ex":{"type":"play","game":"cateto-falta"}},{"ex":{"type":"play","game":"sombra-poste"}}]},{"id":"gym-z-fila","after":["pu-or-1","pu-or-2"],"level":2,"title":"La fila y la mesa","strategy":"Empieza por la pista que fija un puesto","steps":[{"ex":{"type":"play","game":"fila-cine"}},{"ex":{"type":"play","game":"vuelta-silla"}}]},{"id":"gym-z-equipo","after":["pu-or-4"],"level":3,"title":"Quién tiene que ir","strategy":"Sigue las reglas en cadena","steps":[{"ex":{"type":"play","game":"casos-si"}},{"ex":{"type":"play","game":"quien-seguro"}}]},{"id":"gym-z-reparto","after":["pu-pr-1","pu-pr-2"],"level":2,"title":"El pago del trabajo","strategy":"Cuánto vale una parte","steps":[{"ex":{"type":"play","game":"corta-reparto"}},{"ex":{"type":"play","game":"rectangulo-trabajo"}}]},{"id":"gym-z-viaje","after":["pu-pr-3","pu-pr-5"],"level":3,"title":"Alcanzar y volver al precio","strategy":"Compara con lo que se acerca","steps":[{"ex":{"type":"play","game":"reloj-caza"}},{"ex":{"type":"play","game":"vuelta-atras"}}]},{"id":"gym-z-claves","after":["pu-co-1","pu-co-4"],"level":2,"title":"Las claves del taller","strategy":"Una casilla por decisión","steps":[{"ex":{"type":"play","game":"placa-casillas"}},{"ex":{"type":"play","game":"todos-ninguno"}}]},{"id":"gym-z-comite","after":["pu-co-2","pu-co-3"],"level":3,"title":"Fotos y comités","strategy":"¿Importa el orden?","steps":[{"ex":{"type":"play","game":"repetidas-divide"}},{"ex":{"type":"play","game":"divide-ordenes"}},{"ex":{"type":"play","game":"paquete-juntos"}}]},{"id":"gym-z-cubos","after":["pu-es-1","pu-es-2"],"level":2,"title":"Cuadras y cubitos","strategy":"Cuenta por partes","steps":[{"ex":{"type":"play","game":"pintura-lugar"}},{"ex":{"type":"play","game":"regresa-ya"}}]},{"id":"gym-z-dado","after":["pu-es-3","pu-es-4"],"level":3,"title":"El dado y el papel","strategy":"Lo que no cambia","steps":[{"ex":{"type":"play","game":"dado-escondidas"}},{"ex":{"type":"play","game":"dobla-y-cuenta"}}]},{"id":"gym-z-salto","after":["pu-se-1","pu-se-2"],"level":2,"title":"El término lejano","strategy":"Primero más los saltos","steps":[{"ex":{"type":"play","game":"termino-lejano"}},{"ex":{"type":"play","game":"fijo-y-crece"}}]},{"id":"gym-z-ciclo","after":["pu-se-3"],"level":3,"title":"La última cifra y la letra lejana","strategy":"El residuo dice el lugar","steps":[{"ex":{"type":"play","game":"ultima-ciclo"}},{"ex":{"type":"play","game":"vueltas-sobran"}}]},{"id":"gym-z-mensaje","after":["pu-cd-1"],"level":2,"title":"El mensaje corrido","strategy":"Descifrar es devolver","steps":[{"ex":{"type":"play","game":"descifra-mensaje"}},{"ex":{"type":"play","game":"suma-letras"}}]},{"id":"gym-z-maquina","after":["pu-cd-2"],"level":3,"title":"La máquina escondida","strategy":"Una regla que sirva siempre","steps":[{"ex":{"type":"play","game":"maquina-dos-pasos"}},{"ex":{"type":"play","game":"puestos-cambian"}}]},{"id":"gym-z-anuncio","after":["pu-gr-1","pu-gr-3"],"level":2,"title":"El anuncio con truco","strategy":"Compara los números, no el dibujo","steps":[{"ex":{"type":"play","game":"diferencia-real"}},{"ex":{"type":"play","game":"ida-vuelta-porciento"}}]},{"id":"gym-z-datos","after":["pu-gr-2"],"level":3,"title":"El centro de los datos","strategy":"El promedio reparte, la mediana parte","steps":[{"ex":{"type":"play","game":"centros-par"}},{"ex":{"type":"play","game":"meses-mas"}}]},{"id":"gym-z-negar","after":["pu-lo-1","pu-lo-2"],"level":2,"title":"Negar sin equivocarse","strategy":"Basta que falle una parte","steps":[{"ex":{"type":"play","game":"niega-y"}},{"ex":{"type":"play","game":"frase-larga"}}]},{"id":"gym-z-si","after":["pu-lo-3","pu-lo-4"],"level":3,"title":"Lo que se concluye y lo que no","strategy":"Solo dos caminos seguros","steps":[{"ex":{"type":"play","game":"deduce-seguro"}},{"ex":{"type":"play","game":"cadena-todos"}}]},{"id":"gym-z-receta","after":["pu-op-1"],"level":2,"title":"La receta del operador","strategy":"Cada número en su lugar","steps":[{"ex":{"type":"play","game":"arma-receta"}},{"ex":{"type":"play","game":"entran-negativos"}}]},{"id":"gym-z-anidado","after":["pu-op-2"],"level":3,"title":"Operadores dentro de operadores","strategy":"De adentro hacia afuera","steps":[{"ex":{"type":"play","game":"dos-parentesis"}},{"ex":{"type":"play","game":"deshace-operador"}}]},{"id":"gym-z-resto","after":["pu-ar-1","pu-ar-2"],"level":2,"title":"Gastar de lo que queda","strategy":"Cada gasto estrena un todo","steps":[{"ex":{"type":"play","game":"queda-producto"}},{"ex":{"type":"play","game":"cambia-uno"}}]},{"id":"gym-z-peor","after":["pu-ar-3","pu-ar-4"],"level":3,"title":"La peor suerte","strategy":"Supón lo peor y suma uno","steps":[{"ex":{"type":"play","game":"peor-suerte"}},{"ex":{"type":"play","game":"bloques-volteo"}}]},{"id":"gym-z-edades","after":["pu-ec-1","pu-ec-2"],"level":2,"title":"Todo con una x","strategy":"Escribe lo demás con la misma letra","steps":[{"ex":{"type":"play","game":"cinco-seguidos"}},{"ex":{"type":"play","game":"hace-cuantos"}}]},{"id":"gym-z-recibos","after":["pu-ec-2","pu-ec-3"],"level":3,"title":"Recibos y mezclas","strategy":"Compara y resta","steps":[{"ex":{"type":"play","game":"resta-recibos"}},{"ex":{"type":"play","game":"todos-iguales"}}]},{"id":"gym-z-encuesta","after":["pu-cj-1","pu-cj-2"],"level":2,"title":"La encuesta del barrio","strategy":"Empieza por los dos","steps":[{"ex":{"type":"play","game":"llena-encuesta"}},{"ex":{"type":"play","game":"desde-los-totales"}}]},{"id":"gym-z-tres","after":["pu-cj-2"],"level":3,"title":"Nadan y trotan","strategy":"Lo que sobra se solapa","steps":[{"ex":{"type":"play","game":"corre-solape"}},{"ex":{"type":"play","game":"porciento-comun"}}]},{"id":"gym-z-coinciden","after":["pu-nu-1","pu-nu-2"],"level":2,"title":"Juntos otra vez","strategy":"Coincidir es mínimo común múltiplo","steps":[{"ex":{"type":"play","game":"saltos-cada-una"}},{"ex":{"type":"play","game":"paquetes-iguales"}}]},{"id":"gym-z-residuos","after":["pu-nu-1","pu-nu-3"],"level":3,"title":"Residuos y divisores","strategy":"Los residuos también se operan","steps":[{"ex":{"type":"play","game":"opera-residuos"}},{"ex":{"type":"play","game":"opciones-divisor"}}]},{"id":"gym-z-dados","after":["pu-pb-1"],"level":2,"title":"Dados y personas","strategy":"Casos que sirven sobre todos","steps":[{"ex":{"type":"play","game":"cuantas-parejas"}},{"ex":{"type":"play","game":"grupo-gafas"}}]},{"id":"gym-z-urna","after":["pu-pb-2"],"level":3,"title":"La urna y las alarmas","strategy":"Alguna es 1 menos ninguna","steps":[{"ex":{"type":"play","game":"arbol-bolsa"}},{"ex":{"type":"play","game":"fallan-todos"}}]},{"id":"gym-l-paradero-1","after":["pu-os-1","pu-os-2"],"level":2,"title":"Quién va en el bus","strategy":"Quién actúa y qué sobra","steps":[{"ex":{"type":"play","game":"voltea-escena"}},{"ex":{"type":"play","game":"pliega-incisos"}}]},{"id":"gym-l-paradero-2","after":["pu-os-2","pu-os-3"],"level":3,"title":"Negaciones en el salón","strategy":"Apagar de dos en dos","steps":[{"ex":{"type":"play","game":"apaga-negaciones"}},{"ex":{"type":"play","game":"caso-regla"}}]},{"id":"gym-l-lluvia-1","after":["pu-el-1","pu-el-3"],"level":2,"title":"Antes de leer","strategy":"Bordes, comienzos y dato","steps":[{"ex":{"type":"play","game":"antes-de-leer"}},{"ex":{"type":"play","game":"donde-mirar"}}]},{"id":"gym-l-lluvia-2","after":["pu-el-2","pu-el-3"],"level":3,"title":"El mapa y la intrusa","strategy":"Qué hace cada párrafo","steps":[{"ex":{"type":"play","game":"mapa-margen"}},{"ex":{"type":"play","game":"sella-parrafo"}}]},{"id":"gym-l-campana-1","after":["pu-tt-1","pu-tt-2"],"level":2,"title":"Cinco maneras en una crónica","strategy":"La pista de cada tipología","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"signo-oficio"}}]},{"id":"gym-l-campana-2","after":["pu-tt-1","pu-tt-3"],"level":3,"title":"Lo que manda en la crónica","strategy":"De todo el texto o de una parte","steps":[{"ex":{"type":"play","game":"todo-o-parte"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-semillas-1","after":["pu-ie-1","pu-ie-4"],"level":2,"title":"Datos de la casa de semillas","strategy":"Palabra clave y dueño","steps":[{"ex":{"type":"play","game":"donde-mirar"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-semillas-2","after":["pu-ie-2","pu-ie-3"],"level":3,"title":"Ni más ni menos","strategy":"Cuida lo que mide","steps":[{"ex":{"type":"play","game":"ajusta-alcance"}},{"ex":{"type":"play","game":"todo-o-parte"}}]},{"id":"gym-l-taller-1","after":["pu-in-1","pu-in-4"],"level":2,"title":"Lo que muestra don Nacho","strategy":"Del gesto al sentimiento","steps":[{"ex":{"type":"play","game":"pista-tipo"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-taller-2","after":["pu-in-2","pu-in-3"],"level":3,"title":"Lo que se da por hecho","strategy":"Antes, ahora y por qué","steps":[{"ex":{"type":"play","game":"dice-deduce"}},{"ex":{"type":"play","game":"pinta-voces"}}]},{"id":"gym-l-feria-1","after":["pu-vo-1","pu-vo-2"],"level":2,"title":"Palabras de feria","strategy":"La palabra en su oración","steps":[{"ex":{"type":"play","game":"cambia-palabra"}},{"ex":{"type":"play","game":"pista-tipo"}}]},{"id":"gym-l-feria-2","after":["pu-vo-3","pu-vo-4"],"level":3,"title":"Dichos y piezas","strategy":"Al pie de la letra o no","steps":[{"ex":{"type":"play","game":"genero-o-cita"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-hormigas-1","after":["pu-ap-1"],"level":2,"title":"La idea de las hormigas","strategy":"Saca el principio y pruébalo","steps":[{"ex":{"type":"play","game":"talla-idea"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-hormigas-2","after":["pu-ap-2"],"level":3,"title":"La huella y el rastro","strategy":"La relación con un verbo","steps":[{"ex":{"type":"play","game":"cambia-tipo"}},{"ex":{"type":"play","game":"comprueba-apuesta"}}]},{"id":"gym-l-perros-1","after":["pu-fu-1"],"level":2,"title":"Las voces del bus","strategy":"Quién y cómo lo dice","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-perros-2","after":["pu-fu-2"],"level":3,"title":"Posturas y citas de afuera","strategy":"Frente a la tesis","steps":[{"ex":{"type":"play","game":"linea-vida"}},{"ex":{"type":"play","game":"balanza-tesis"}}]},{"id":"gym-l-bici-1","after":["pu-cn-1"],"level":2,"title":"Lo que anuncian los conectores","strategy":"El conector dice qué viene","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-bici-2","after":["pu-cn-2"],"level":3,"title":"Qué hace cada parte","strategy":"Nombra la función","steps":[{"ex":{"type":"play","game":"mapa-margen"}},{"ex":{"type":"play","game":"signo-oficio"}}]},{"id":"gym-l-siesta-1","after":["pu-ag-1","pu-ag-3"],"level":2,"title":"Razones y hechos","strategy":"¿Con qué lo defiende?","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"pinta-voces"}}]},{"id":"gym-l-siesta-2","after":["pu-ag-1","pu-ag-2"],"level":3,"title":"La objeción y el tono","strategy":"Conceder sin perder","steps":[{"ex":{"type":"play","game":"pieza-argumento"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-libros-1","after":["pu-dt-1"],"level":2,"title":"Papel y pantalla","strategy":"En los dos o en uno","steps":[{"ex":{"type":"play","game":"linea-vida"}},{"ex":{"type":"play","game":"pista-tipo"}}]},{"id":"gym-l-libros-2","after":["pu-dt-2"],"level":3,"title":"¿Qué diría el otro?","strategy":"Su tesis como lente","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"genero-o-cita"}}]},{"id":"gym-l-puente-1","after":["pu-rf-1"],"level":2,"title":"A quién apunta","strategy":"Atrás, reemplaza y lee","steps":[{"ex":{"type":"play","game":"tira-referente"}},{"ex":{"type":"play","game":"tira-referente"}}]},{"id":"gym-l-puente-2","after":["pu-rf-2"],"level":3,"title":"Otros nombres y silencios","strategy":"Lo que se sustituye y lo que se calla","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"cambia-tipo"}}]},{"id":"gym-l-sequia-1","after":["pu-lf-1"],"level":2,"title":"Las imágenes de la quebrada","strategy":"Nombra y traduce","steps":[{"ex":{"type":"play","game":"pinta-tipos"}},{"ex":{"type":"play","game":"talla-idea"}}]},{"id":"gym-l-sequia-2","after":["pu-lf-2"],"level":3,"title":"La ironía del acueducto","strategy":"Compara con los hechos","steps":[{"ex":{"type":"play","game":"pinta-voces"}},{"ex":{"type":"play","game":"pista-tipo"}}]},{"id":"gym-m-conjuntos-1","after":["alg-0b","alg-0c"],"level":2,"title":"Pasaportes y maletas","strategy":"Empieza por lo común","steps":[{"ex":{"type":"play","game":"fichas-venn"}},{"ex":{"type":"play","game":"fichas-venn"}}]},{"id":"gym-m-conjuntos-2","after":["alg-0b","alg-0c"],"level":3,"title":"El solape y los subconjuntos","strategy":"Mueve hasta que cuadre","steps":[{"ex":{"type":"play","game":"solapa-conjuntos"}},{"ex":{"type":"play","game":"fichas-torre"}}]},{"id":"gym-m-recta-1","after":["alg-11","alg-12c"],"level":2,"title":"El ascensor del hotel","strategy":"Un movimiento a la vez","steps":[{"ex":{"type":"play","game":"fichas-recta"}},{"ex":{"type":"play","game":"fichas-recta"}}]},{"id":"gym-m-recta-2","after":["alg-12d"],"level":3,"title":"Tolerancias","strategy":"Centro y distancia","steps":[{"ex":{"type":"play","game":"tramo-recta"}},{"ex":{"type":"play","game":"fichas-recta"}}]},{"id":"gym-m-escalas-1","after":["alg-12","alg-12e"],"level":2,"title":"La receta para la fiesta","strategy":"Cuánto vale una parte","steps":[{"ex":{"type":"play","game":"fichas-barra"}},{"ex":{"type":"play","game":"fichas-barra"}}]},{"id":"gym-m-escalas-2","after":["alg-13c","alg-13d"],"level":3,"title":"El precio de vuelta","strategy":"Factor y división","steps":[{"ex":{"type":"play","game":"fichas-barra"}},{"ex":{"type":"play","game":"barra-factor"}}]},{"id":"gym-m-potencias-1","after":["alg-21a","alg-21b"],"level":2,"title":"Cajas dentro de cajas","strategy":"Cuenta factores","steps":[{"ex":{"type":"play","game":"fichas-torre"}},{"ex":{"type":"play","game":"fichas-torre"}}]},{"id":"gym-m-potencias-2","after":["alg-22a","alg-22b"],"level":3,"title":"El lote y los radicales","strategy":"Saca parejas","steps":[{"ex":{"type":"play","game":"lado-area"}},{"ex":{"type":"play","game":"fichas-torre"}}]},{"id":"gym-m-sucesiones-1","after":["alg-14","alg-14b"],"level":2,"title":"Las graderías","strategy":"Un salto menos","steps":[{"ex":{"type":"play","game":"fichas-escalera"}},{"ex":{"type":"play","game":"fichas-escalera"}}]},{"id":"gym-m-sucesiones-2","after":["alg-14c","alg-14d","alg-15"],"level":3,"title":"La pelota que rebota","strategy":"La razón manda","steps":[{"ex":{"type":"play","game":"escalera-salto"}},{"ex":{"type":"play","game":"fichas-escalera"}}]},{"id":"gym-m-polinomios-1","after":["alg-23a","alg-3"],"level":2,"title":"El mural","strategy":"Llena el rectángulo","steps":[{"ex":{"type":"play","game":"fichas-area"}},{"ex":{"type":"play","game":"fichas-area"}}]},{"id":"gym-m-polinomios-2","after":["alg-24b","alg-24c"],"level":3,"title":"De vuelta a los lados","strategy":"Suma y producto","steps":[{"ex":{"type":"play","game":"rectangulo-barras"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-parabolas-1","after":["alg-4a","alg-1"],"level":2,"title":"El arco del puente","strategy":"Vértice primero","steps":[{"ex":{"type":"play","game":"vertice-mueve"}},{"ex":{"type":"play","game":"fichas-parabola"}}]},{"id":"gym-m-parabolas-2","after":["alg-4","alg-23c"],"level":3,"title":"Raíces que se ven y que no","strategy":"El discriminante decide","steps":[{"ex":{"type":"play","game":"fichas-parabola"}},{"ex":{"type":"play","game":"fichas-parabola"}}]},{"id":"gym-m-raices-1","after":["alg-92","alg-23b"],"level":2,"title":"El residuo sin dividir","strategy":"Evalúa","steps":[{"ex":{"type":"play","game":"toca-raiz"}},{"ex":{"type":"play","game":"fichas-cubica"}}]},{"id":"gym-m-raices-2","after":["alg-93"],"level":3,"title":"Armar el polinomio","strategy":"Raíces y multiplicidad","steps":[{"ex":{"type":"play","game":"fichas-cubica"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-fracciones-1","after":["alg-25a","alg-25b"],"level":2,"title":"Cancelar y sumar","strategy":"Factoriza primero","steps":[{"ex":{"type":"play","game":"fichas-fraccion"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-fracciones-2","after":["alg-101","alg-102"],"level":3,"title":"El cruce","strategy":"Cumplir las dos","steps":[{"ex":{"type":"play","game":"cruce-rectas"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-expo-1","after":["alg-71","alg-13b"],"level":2,"title":"La laguna y el ahorro","strategy":"Multiplica cada paso","steps":[{"ex":{"type":"play","game":"curva-crece"}},{"ex":{"type":"play","game":"fichas-crece"}}]},{"id":"gym-m-expo-2","after":["alg-72","alg-73"],"level":3,"title":"La pregunta del exponente","strategy":"Misma base o logaritmo","steps":[{"ex":{"type":"play","game":"fichas-crece"}},{"ex":{"type":"play","game":"fichas-fraccion"}}]},{"id":"gym-m-ondas-1","after":["trig-41a","trig-41b"],"level":2,"title":"La rueda del molino","strategy":"Radianes para todo","steps":[{"ex":{"type":"play","game":"coterminal-rueda"}},{"ex":{"type":"play","game":"arco-cuenta"}}]},{"id":"gym-m-ondas-2","after":["trig-3","trig-43b"],"level":3,"title":"Espejos de la rueda","strategy":"Referencia y signo","steps":[{"ex":{"type":"play","game":"gemelos-seno"}},{"ex":{"type":"play","game":"signo-valor"}}]},{"id":"gym-m-ondas-3","after":["trig-44a","trig-44b"],"level":3,"title":"La marea","strategy":"Centro, amplitud y periodo","steps":[{"ex":{"type":"play","game":"ola-centro"}},{"ex":{"type":"play","game":"lee-periodo"}}]},{"id":"gym-m-ident-1","after":["trig-4","trig-47b"],"level":2,"title":"Pitágoras disfrazado","strategy":"Todo a seno y coseno","steps":[{"ex":{"type":"play","game":"pitagoras-uno"}},{"ex":{"type":"play","game":"simplifica-senos"}}]},{"id":"gym-m-ident-2","after":["trig-48a","trig-48b","trig-49"],"level":3,"title":"Doblar y resolver","strategy":"Fórmula y factor","steps":[{"ex":{"type":"play","game":"doble-cuenta"}},{"ex":{"type":"play","game":"pareja-ecuacion"}}]},{"id":"gym-m-ident-3","after":["trig-46a","trig-46b"],"level":3,"title":"El terreno sin ángulo recto","strategy":"¿Hay pareja?","steps":[{"ex":{"type":"play","game":"cosenos-ley"}},{"ex":{"type":"play","game":"area-senos"}}]},{"id":"gym-m-polar-1","after":["trig-151","trig-152"],"level":2,"title":"El mapa polar","strategy":"Cuánto y hacia dónde","steps":[{"ex":{"type":"play","game":"polar-flecha"}},{"ex":{"type":"play","game":"producto-polar"}}]},{"id":"gym-m-polar-2","after":["trig-152","trig-153"],"level":3,"title":"Potencias y pétalos","strategy":"Repite o reparte","steps":[{"ex":{"type":"play","game":"potencia-polar"}},{"ex":{"type":"play","game":"petalos"}}]},{"id":"gym-a-operar-1","after":["ari-operar-1","ari-operar-2"],"level":2,"title":"La salida a la laguna","strategy":"Redondear y contar lo que falta","steps":[{"ex":{"type":"play","game":"op-estima-compra"}},{"ex":{"type":"play","game":"op-saltos-completar"}}]},{"id":"gym-a-operar-2","after":["ari-operar-3","ari-operar-4"],"level":2,"title":"Las sillas del grado","strategy":"Partir en pedazos","steps":[{"ex":{"type":"play","game":"op-cuadros-cuatro"}},{"ex":{"type":"play","game":"op-division-larga"}}]},{"id":"gym-a-operar-3","after":["ari-operar-2","ari-operar-3","ari-operar-4"],"level":3,"title":"La panadería del barrio","strategy":"Multiplicar, restar y repartir","steps":[{"ex":{"type":"play","game":"op-columna-producto"}},{"ex":{"type":"play","game":"op-columna-resta"}},{"ex":{"type":"play","game":"op-que-sobra"}}]},{"id":"gym-a-operar-4","after":["ari-operar-3","ari-operar-4","ari-operar-5"],"level":3,"title":"El torneo del barrio","strategy":"Orden y reparto","steps":[{"ex":{"type":"play","game":"op-signos-recibo"}},{"ex":{"type":"play","game":"op-llena-cajas"}},{"ex":{"type":"play","game":"op-tiro-orden"}}]},{"id":"gym-a-divisibilidad-1","after":["ari-divisibilidad-1","ari-divisibilidad-2"],"level":2,"title":"El candado doble","strategy":"Un criterio a la vez","steps":[{"ex":{"type":"play","game":"dv-cifra-hueco"}},{"ex":{"type":"play","game":"dv-odometro"}}]},{"id":"gym-a-divisibilidad-2","after":["ari-divisibilidad-3","ari-divisibilidad-4"],"level":2,"title":"Las cintas de la fiesta","strategy":"Primos y después reparto","steps":[{"ex":{"type":"play","game":"dv-venn-primos"}},{"ex":{"type":"play","game":"dv-reparte-trozos"}}]},{"id":"gym-a-divisibilidad-3","after":["ari-divisibilidad-4","ari-divisibilidad-5"],"level":3,"title":"La feria del colegio","strategy":"Partir y luego juntar","steps":[{"ex":{"type":"play","game":"dv-bolsas"}},{"ex":{"type":"play","game":"dv-engranajes"}},{"ex":{"type":"play","game":"dv-balanza-mcm"}}]},{"id":"gym-a-divisibilidad-4","after":["ari-divisibilidad-1","ari-divisibilidad-3","ari-divisibilidad-5"],"level":3,"title":"Las filas del coro","strategy":"De las pistas al número","steps":[{"ex":{"type":"play","game":"dv-multiplos-comunes"}},{"ex":{"type":"play","game":"dv-numero-secreto"}},{"ex":{"type":"play","game":"dv-rectangulos"}}]},{"id":"gym-a-signos-1","after":["ari-signos-1","ari-signos-2"],"level":2,"title":"La libreta del fiado","strategy":"Primero el cambio total","steps":[{"ex":{"type":"play","game":"arma-viaje"}},{"ex":{"type":"play","game":"sg-salto-falta"}}]},{"id":"gym-a-signos-2","after":["ari-signos-1","ari-signos-2"],"level":2,"title":"Desde el muelle","strategy":"Ubica antes de medir","steps":[{"ex":{"type":"play","game":"sg-altura"}},{"ex":{"type":"play","game":"sg-pasos-entre"}}]},{"id":"gym-a-signos-3","after":["ari-signos-2","ari-signos-3"],"level":3,"title":"El robot de la bodega","strategy":"Antes y después","steps":[{"ex":{"type":"play","game":"sg-pelicula"}},{"ex":{"type":"play","game":"sg-reparte"}}]},{"id":"gym-a-signos-4","after":["ari-signos-2","ari-signos-3"],"level":3,"title":"El concurso","strategy":"Cada parte por separado","steps":[{"ex":{"type":"play","game":"sg-orden-pasos"}},{"ex":{"type":"play","game":"sg-reparte"}},{"ex":{"type":"play","game":"sg-salto-falta"}}]},{"id":"gym-a-recta-3","after":["alg-11b","alg-11c"],"level":2,"title":"Los cortes del carpintero","strategy":"Una sola forma para comparar","steps":[{"ex":{"type":"play","game":"cuelga-decimales"}},{"ex":{"type":"play","game":"entre-fracciones"}}]},{"id":"gym-a-recta-4","after":["alg-12b","alg-12c","alg-12d"],"level":3,"title":"Distancias, signos y paréntesis","strategy":"Una condición a la vez","steps":[{"ex":{"type":"play","game":"dos-radares"}},{"ex":{"type":"play","game":"signos-condiciones"}},{"ex":{"type":"play","game":"parentesis-justo"}}]},{"id":"gym-a-fracciones-1","after":["ari-fracciones-1","ari-fracciones-2"],"level":2,"title":"La torta de la panadería","strategy":"Armar enteros y simplificar","steps":[{"ex":{"type":"play","game":"fr-mixto"}},{"ex":{"type":"play","game":"fr-simplifica"}}]},{"id":"gym-a-fracciones-2","after":["ari-fracciones-2","ari-fracciones-3"],"level":2,"title":"La receta del arequipe","strategy":"Igualar el tamaño y juntar","steps":[{"ex":{"type":"play","game":"fr-comun"}},{"ex":{"type":"play","game":"fr-suma-arma"}}]},{"id":"gym-a-fracciones-3","after":["ari-fracciones-3","ari-fracciones-4"],"level":3,"title":"El jugo de la fiesta","strategy":"Repetir, quitar y ver cuántas veces cabe","steps":[{"ex":{"type":"play","game":"fr-veces"}},{"ex":{"type":"play","game":"fr-cabe"}}]},{"id":"gym-a-fracciones-4","after":["ari-fracciones-4","ari-fracciones-5"],"level":3,"title":"El primer sueldo","strategy":"Parte del todo, parte de lo que queda y total","steps":[{"ex":{"type":"play","game":"fr-reparto"}},{"ex":{"type":"play","game":"fr-de-cantidad"}},{"ex":{"type":"play","game":"total-escondido"}}]},{"id":"gym-a-decimales-1","after":["ari-decimales-1","ari-decimales-2"],"level":2,"title":"La compra en la plaza","strategy":"Primero el peso, después la plata","steps":[{"ex":{"type":"play","game":"de-balanza-bolsas"}},{"ex":{"type":"play","game":"de-tiquete-tienda"}}]},{"id":"gym-a-decimales-2","after":["ari-decimales-2","ari-decimales-3"],"level":2,"title":"El jugo de la fiesta","strategy":"Repartir y después cobrar","steps":[{"ex":{"type":"play","game":"de-cuantas-caben"}},{"ex":{"type":"play","game":"de-vuelta-saltos"}}]},{"id":"gym-a-decimales-3","after":["ari-decimales-1","ari-decimales-3"],"level":3,"title":"La huerta del colegio","strategy":"Del área a la cuenta y de la cuenta al redondeo","steps":[{"ex":{"type":"play","game":"de-area-decimal"}},{"ex":{"type":"play","game":"de-corre-los-dos"}},{"ex":{"type":"play","game":"de-redondea-marca"}}]},{"id":"gym-a-decimales-4","after":["ari-decimales-3","ari-decimales-4"],"level":3,"title":"El laboratorio escolar","strategy":"Cambiar de forma sin cambiar de valor","steps":[{"ex":{"type":"play","game":"de-exponente-diez"}},{"ex":{"type":"play","game":"de-cuentas-iguales"}},{"ex":{"type":"play","game":"de-amplifica-cien"}}]},{"id":"gym-a-logaritmos-1","after":["ari-logaritmos-1"],"level":2,"title":"La colonia del frasco","strategy":"Contar duplicaciones","steps":[{"ex":{"type":"play","game":"crece-factor"}},{"ex":{"type":"play","game":"lg-entre-dos"}}]},{"id":"gym-a-logaritmos-2","after":["ari-logaritmos-1","ari-logaritmos-2"],"level":2,"title":"Las vistas del video","strategy":"Potencias de diez","steps":[{"ex":{"type":"play","game":"lg-entre-dos"}},{"ex":{"type":"play","game":"lg-tacha-factores"}}]},{"id":"gym-a-logaritmos-3","after":["ari-logaritmos-2"],"level":3,"title":"Todo con un solo dato","strategy":"Separar en factores","steps":[{"ex":{"type":"play","game":"lg-expande"}},{"ex":{"type":"play","game":"lg-regla-dato"}}]},{"id":"gym-a-logaritmos-4","after":["ari-logaritmos-2","ari-logaritmos-3"],"level":3,"title":"El candado de tres números","strategy":"Una capa a la vez","steps":[{"ex":{"type":"play","game":"lg-dentro-primero"}},{"ex":{"type":"play","game":"lg-hueco-justo"}},{"ex":{"type":"play","game":"lg-capas"}}]},{"id":"gym-a-potencias-3","after":["alg-21a","alg-21b"],"level":2,"title":"La bodega de tornillos","strategy":"Mismas piezas, otro empaque","steps":[{"ex":{"type":"play","game":"misma-potencia"}},{"ex":{"type":"play","game":"exponentes-justos"}}]},{"id":"gym-a-potencias-4","after":["alg-22a","alg-22b"],"level":3,"title":"La terraza cuadrada","strategy":"Del área al lado","steps":[{"ex":{"type":"play","game":"patio-cuadrado"}},{"ex":{"type":"play","game":"cuadrado-justo"}},{"ex":{"type":"play","game":"raiz-bandera"}}]},{"id":"gym-a-medidas-1","after":["ari-medidas-1","ari-medidas-2"],"level":2,"title":"La pecera del salón","strategy":"Un litro, un decímetro cúbico y un kilo","steps":[{"ex":{"type":"play","game":"md-tanque-litros"}},{"ex":{"type":"play","game":"md-balanza-bolsas"}}]},{"id":"gym-a-medidas-2","after":["ari-medidas-1","ari-medidas-3"],"level":2,"title":"La caminata al mirador","strategy":"Convierte, reparte y suma","steps":[{"ex":{"type":"play","game":"md-tabla-punto"}},{"ex":{"type":"play","game":"md-rapidez-hora"}},{"ex":{"type":"play","game":"md-linea-llegada"}}]},{"id":"gym-a-medidas-3","after":["ari-medidas-2","ari-medidas-1"],"level":3,"title":"La huerta de la vereda","strategy":"Del terreno al agua","steps":[{"ex":{"type":"play","game":"md-hectarea"}},{"ex":{"type":"play","game":"convierte-unidades"}}]},{"id":"gym-a-medidas-4","after":["ari-medidas-3","ari-medidas-1"],"level":3,"title":"El domicilio en moto","strategy":"Una sola unidad para todo","steps":[{"ex":{"type":"play","game":"md-puente-vel"}},{"ex":{"type":"play","game":"md-lanza-carro"}}]},{"id":"gym-a-conjuntos-3","after":["alg-0a","alg-0c"],"level":2,"title":"Las balotas de la rifa","strategy":"Dos preguntas por elemento","steps":[{"ex":{"type":"play","game":"ubica-cada"}},{"ex":{"type":"play","game":"pinta-operacion"}}]},{"id":"gym-a-conjuntos-4","after":["alg-0b","alg-0c"],"level":3,"title":"Los tres talleres","strategy":"Del centro hacia afuera","steps":[{"ex":{"type":"play","game":"tres-circulos"}},{"ex":{"type":"play","game":"sube-union"}}]},{"id":"gym-a-problemas-1","after":["ari-problemas-1","ari-problemas-2"],"level":2,"title":"La cosecha del sábado","strategy":"Nivelar y repartir por horas","steps":[{"ex":{"type":"play","game":"pb-nivela"}},{"ex":{"type":"play","game":"pb-horas-cosecha"}}]},{"id":"gym-a-problemas-2","after":["ari-problemas-2","ari-problemas-3"],"level":2,"title":"El negocio de las arepas","strategy":"Del pedazo al total y el préstamo","steps":[{"ex":{"type":"play","game":"pb-total-desde-parte"}},{"ex":{"type":"play","game":"pb-escalera-interes"}}]},{"id":"gym-a-problemas-3","after":["ari-problemas-1","ari-problemas-4"],"level":3,"title":"Notas y ahorros","strategy":"Pesar cada nota y dibujar con barras","steps":[{"ex":{"type":"play","game":"pb-ponderado"}},{"ex":{"type":"play","game":"pb-barras-mas"}}]},{"id":"gym-a-problemas-4","after":["ari-problemas-3","ari-problemas-4"],"level":3,"title":"Préstamo para la tienda","strategy":"Tasa en meses y un plan por pasos","steps":[{"ex":{"type":"play","game":"pb-ano-en-meses"}},{"ex":{"type":"play","game":"pb-plan-tienda"}}]},{"id":"gym-i-datos-1","after":["icf-ma-datos-1","icf-ma-datos-2"],"level":2,"title":"El torneo de lectura","strategy":"De la gráfica al promedio","steps":[{"ex":{"type":"play","game":"pasa-tabla"}},{"ex":{"type":"play","game":"dato-para-promedio"}}]},{"id":"gym-i-datos-2","after":["icf-ma-datos-3"],"level":3,"title":"La noticia del barrio","strategy":"Desconfía del dibujo y de la muestra","steps":[{"ex":{"type":"play","game":"sube-piso"}},{"ex":{"type":"play","game":"se-concluye"}}]},{"id":"gym-i-texto-1","after":["icf-lc-literal-1"],"level":2,"title":"El cable de la loma","strategy":"Idea, prueba, voces y deducción","steps":[{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-texto-2","after":["icf-lc-literal-2"],"level":3,"title":"Las palabras del cable","strategy":"Probar y tirar el hilo","steps":[{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-esquema"}}]},{"id":"gym-i-estado-1","after":["icf-sc-constitucion-2"],"level":2,"title":"El pozo de Las Brisas","strategy":"De quién es el derecho","steps":[{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-estado-2","after":["icf-sc-constitucion-1"],"level":3,"title":"Quién hace qué","strategy":"El verbo dice la rama","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-poder"}}]},{"id":"gym-i-notice-1","after":["icf-en-avisos-1"],"level":2,"title":"Saturday at the sports centre","strategy":"Cada aviso dice a quién va y cuándo vale","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-notice-2","after":["icf-en-avisos-2"],"level":3,"title":"The food festival","strategy":"Juntar dos datos y leer la palabra que cambia el sentido","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-mc-1","after":["icf-ma-cuentas-1","icf-ma-cuentas-2"],"level":2,"title":"La rifa del barrio","strategy":"Cada cifra en su lugar","steps":[{"ex":{"type":"play","game":"mc-ruedas"}},{"ex":{"type":"play","game":"mc-billetes"}}]},{"id":"gym-i-mc-2","after":["icf-ma-cuentas-2","icf-ma-cuentas-3"],"level":3,"title":"La bodega de la plaza","strategy":"Tablas que ordenan","steps":[{"ex":{"type":"play","game":"mc-empaca"}},{"ex":{"type":"play","game":"mc-cintas"}}]},{"id":"gym-i-fr-1","after":["icf-ma-frecuencias-1","icf-ma-frecuencias-2"],"level":2,"title":"El cine del barrio","strategy":"Contar y después acumular","steps":[{"ex":{"type":"play","game":"fr-apila"}},{"ex":{"type":"play","game":"fr-peldanos"}}]},{"id":"gym-i-fr-2","after":["icf-ma-frecuencias-2","icf-ma-frecuencias-3"],"level":3,"title":"La piscina de las dos sedes","strategy":"Leer la figura y comparar partes","steps":[{"ex":{"type":"play","game":"fr-lee-histo"}},{"ex":{"type":"play","game":"fr-porcientos"}}]},{"id":"gym-i-base-1","after":["icf-ma-base-1","icf-ma-base-2"],"level":2,"title":"El paseo al páramo","strategy":"Un cambio a la vez","steps":[{"ex":{"type":"play","game":"termometro-cambio"}},{"ex":{"type":"play","game":"parte-de-parte"}}]},{"id":"gym-i-base-2","after":["icf-ma-base-3","icf-ma-base-4"],"level":3,"title":"La tienda del barrio","strategy":"Factores y pasos al revés","steps":[{"ex":{"type":"play","game":"factor-final"}},{"ex":{"type":"play","game":"maquina-formula"}}]},{"id":"gym-i-potencias-1","after":["icf-ma-potencias-1","icf-ma-potencias-2"],"level":2,"title":"La cancha del barrio","strategy":"El lado y los ceros","steps":[{"ex":{"type":"play","game":"patio-cuadrado"}},{"ex":{"type":"play","game":"saltos-de-diez"}}]},{"id":"gym-i-potencias-2","after":["icf-ma-potencias-2","icf-ma-potencias-3"],"level":3,"title":"El mapa del dron","strategy":"Coordenadas con signo","steps":[{"ex":{"type":"play","game":"ubica-punto"}},{"ex":{"type":"play","game":"mide-tramo"}}]},{"id":"gym-i-leer-1","after":["icf-lc-bases-1","icf-lc-bases-2"],"level":2,"title":"El cuaderno del fiado","strategy":"Tema, idea y palabra","steps":[{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-evidencia"}}]},{"id":"gym-i-leer-2","after":["icf-lc-bases-3","icf-lc-bases-4"],"level":3,"title":"La quebrada que volvió","strategy":"Conectores y mapa","steps":[{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-inferir-1","after":["icf-lc-inferir-1","icf-lc-inferir-2"],"level":2,"title":"La nota en la nevera","strategy":"Pistas y propósito","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-inferir-2","after":["icf-lc-inferir-2","icf-lc-inferir-3"],"level":3,"title":"La reseña del almuerzo","strategy":"Hechos, opiniones y propósito","steps":[{"ex":{"type":"play","game":"lc-tijera"}},{"ex":{"type":"play","game":"lc-balanza"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-tiempo-1","after":["icf-sc-bases-1","icf-sc-bases-2"],"level":2,"title":"La estación que volvió a abrir","strategy":"Siglos, orden y lugar","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-ubica"}}]},{"id":"gym-i-tiempo-2","after":["icf-sc-bases-2","icf-sc-bases-3"],"level":3,"title":"El acueducto de la vereda","strategy":"Norma, autoridad y Estado","steps":[{"ex":{"type":"play","game":"sc-camino"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-poder"}}]},{"id":"gym-i-ciudadania-1","after":["icf-sc-ciudadania-1","icf-sc-ciudadania-2"],"level":2,"title":"La ruta escolar de la vereda","strategy":"Derecho, deber, favor y nivel","steps":[{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-poder"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-ciudadania-2","after":["icf-sc-ciudadania-2","icf-sc-ciudadania-3"],"level":3,"title":"La feria de las lenguas","strategy":"Diversidad e igualdad","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-causa"}}]},{"id":"gym-i-primeros-1","after":["icf-en-base-1","icf-en-base-2"],"level":2,"title":"El campamento de Santa Marta","strategy":"Quién es quién y a qué hora","steps":[{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-primeros-2","after":["icf-en-base-3","icf-en-base-4"],"level":3,"title":"La casa de huéspedes","strategy":"Dónde está cada cosa y qué se puede hacer","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-palabras-1","after":["icf-en-palabras-1","icf-en-palabras-2"],"level":2,"title":"El almuerzo de la salida","strategy":"Precios, pedidos y lo que duele","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-palabras-2","after":["icf-en-palabras-3","icf-en-palabras-4"],"level":3,"title":"De Barranquilla a Ipiales","strategy":"Clima, maleta y camino","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-arma"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-verbos-1","after":["icf-en-verbos-1","icf-en-verbos-2"],"level":2,"title":"La panadería de Tunja","strategy":"Costumbre o ahora mismo","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-verbos-2","after":["icf-en-verbos-2","icf-en-verbos-3"],"level":3,"title":"El correo de Sergio","strategy":"Lo que pasó y lo que pasa ahora","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-modales-1","after":["icf-en-modales-1","icf-en-modales-2"],"level":2,"title":"El campamento en el parque","strategy":"Regla, consejo o condición","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-modales-2","after":["icf-en-modales-2","icf-en-modales-3"],"level":3,"title":"La finca cafetera","strategy":"Proceso, planes y reglas","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-prop-1","after":["icf-ma-proporcion-1","icf-ma-proporcion-3"],"level":2,"title":"La cooperativa","strategy":"Partes iguales y trabajo fijo","steps":[{"ex":{"type":"play","game":"corta-reparto"}},{"ex":{"type":"play","game":"rectangulo-trabajo"}}]},{"id":"gym-i-prop-2","after":["icf-ma-proporcion-2","icf-ma-proporcion-4"],"level":3,"title":"Precios y carreteras","strategy":"Factores y diferencias","steps":[{"ex":{"type":"play","game":"dos-cambios"}},{"ex":{"type":"play","game":"reloj-caza"}}]},{"id":"gym-i-arma-1","after":["icf-lc-estructura-1","icf-lc-estructura-2"],"level":2,"title":"La cancha que pintamos","strategy":"Oficios, bisagras y voces","steps":[{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-arma-2","after":["icf-lc-estructura-3"],"level":3,"title":"La voz del recreo","strategy":"Quién dice, qué imagen y cómo es","steps":[{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-voz-1","after":["icf-sc-participacion-1"],"level":2,"title":"La mina de La Esperanza","strategy":"Mecanismo según el propósito","steps":[{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-urna"}},{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-grafica"}}]},{"id":"gym-i-voz-2","after":["icf-sc-participacion-2","icf-sc-participacion-3"],"level":3,"title":"El puente que nunca terminaron","strategy":"Cada entidad, su pregunta","steps":[{"ex":{"type":"play","game":"sc-poder"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-puerta"}}]},{"id":"gym-i-chat-1","after":["icf-en-dialogos-1"],"level":2,"title":"First trip alone","strategy":"La palabra que pregunta dice qué dato se responde","steps":[{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-chat-2","after":["icf-en-dialogos-2","icf-en-dialogos-3"],"level":3,"title":"At the hostel desk","strategy":"Cortesía, sentimiento y la fórmula que encaja","steps":[{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-azar-1","after":["icf-ma-azar-1","icf-ma-azar-2"],"level":2,"title":"Uniformes y cargos","strategy":"Y multiplica; el orden decide","steps":[{"ex":{"type":"play","game":"arbol-ramas"}},{"ex":{"type":"play","game":"cuantos-candidatos"}}]},{"id":"gym-i-azar-2","after":["icf-ma-azar-3","icf-ma-azar-4"],"level":3,"title":"La bolsa y los sensores","strategy":"Entre quiénes y todo menos ninguno","steps":[{"ex":{"type":"play","game":"iguala-urnas"}},{"ex":{"type":"play","game":"falla-cuadrado"}}]},{"id":"gym-i-tesis-1","after":["icf-lc-argumento-1"],"level":2,"title":"Adiós a los pitillos","strategy":"Tesis, razón y respuesta","steps":[{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-esquema"}}]},{"id":"gym-i-tesis-2","after":["icf-lc-argumento-2"],"level":3,"title":"El peso de los datos","strategy":"Creer más o creer menos","steps":[{"ex":{"type":"play","game":"lc-balanza"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-evidencia"}}]},{"id":"gym-i-actor-1","after":["icf-sc-perspectivas-1"],"level":2,"title":"La cancha de las seis","strategy":"Posición, interés y actor","steps":[{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-causa"}}]},{"id":"gym-i-actor-2","after":["icf-sc-perspectivas-2","icf-sc-perspectivas-3"],"level":3,"title":"Turnos y prejuicios","strategy":"Hecho contra etiqueta","steps":[{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-gram-1","after":["icf-en-gramatica-1"],"level":2,"title":"Grandma\'s sewing machine","strategy":"La palabra de tiempo decide el verbo","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-gram-2","after":["icf-en-gramatica-2","icf-en-gramatica-3"],"level":3,"title":"Choosing a farm for the trip","strategy":"Comparar con cuidado y leer el conector","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-medida-1","after":["icf-ma-medida-1","icf-ma-medida-2"],"level":2,"title":"La placa y la plazoleta","strategy":"Completar y quitar","steps":[{"ex":{"type":"play","game":"marco-hueco"}},{"ex":{"type":"play","game":"anillo-justo"}}]},{"id":"gym-i-medida-2","after":["icf-ma-medida-3"],"level":3,"title":"El tanque y el embudo","strategy":"Capas, tercios y litros","steps":[{"ex":{"type":"play","game":"litros-nivel"}},{"ex":{"type":"play","game":"piramide-altura"}}]},{"id":"gym-i-lit-1","after":["icf-lc-literario-1"],"level":2,"title":"El paraguas rojo","strategy":"Voces, imágenes y lo que no se dice","steps":[{"ex":{"type":"play","game":"lc-voces"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-lit-2","after":["icf-lc-literario-2","icf-lc-literario-3"],"level":3,"title":"Una flor terca","strategy":"Repetición, imagen, tema y tono","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-fuentes-1","after":["icf-sc-fuentes-1"],"level":2,"title":"El puente de Agua Clara","strategy":"Tipo y propósito","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-fuentes-2","after":["icf-sc-fuentes-2","icf-sc-fuentes-3"],"level":3,"title":"Lo que prueba y lo que calla","strategy":"Límites y conclusiones","steps":[{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-corto-1","after":["icf-en-corto-1"],"level":2,"title":"The trip to the Botanical Garden","strategy":"Quién escribe, para qué y qué hay que hacer","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-corto-2","after":["icf-en-corto-2"],"level":3,"title":"The bicycle library","strategy":"Idea principal, sentido figurado y razones","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-hueco"}}]},{"id":"gym-i-lineal-1","after":["icf-ma-lineal-1","icf-ma-lineal-2"],"level":2,"title":"La bicicleta alquilada","strategy":"Fijo y por cada uno","steps":[{"ex":{"type":"play","game":"tarifa-recta"}},{"ex":{"type":"play","game":"llega-presupuesto"}}]},{"id":"gym-i-lineal-2","after":["icf-ma-lineal-3"],"level":3,"title":"Dos planes de internet","strategy":"El cruce decide","steps":[{"ex":{"type":"play","game":"cruce-planes"}},{"ex":{"type":"play","game":"zona-conviene"}}]},{"id":"gym-i-filo-1","after":["icf-lc-filosofico-1"],"level":2,"title":"¿Es bueno olvidar?","strategy":"Caso imaginado, consecuencia y tesis","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-filo-2","after":["icf-lc-filosofico-2"],"level":3,"title":"¿Qué es un amigo?","strategy":"Distinguir, objetar y precisar","steps":[{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-sist-1","after":["icf-sc-sistemico-1"],"level":2,"title":"Menos peces en Puerto Lindo","strategy":"Detonante, fondo y cadena","steps":[{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-red"}}]},{"id":"gym-i-sist-2","after":["icf-sc-sistemico-2","icf-sc-sistemico-3"],"level":3,"title":"Motores y manglares","strategy":"Efectos y dimensiones","steps":[{"ex":{"type":"play","game":"sc-actores"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-camino"}}]},{"id":"gym-i-largo-1","after":["icf-en-largo-1"],"level":2,"title":"Reading at seventy","strategy":"Primero la idea general, después los detalles","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-largo-2","after":["icf-en-largo-2"],"level":3,"title":"The cafeteria letter","strategy":"Para qué escribe, con qué razones y qué pide","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-forma-1","after":["icf-ma-forma-1","icf-ma-forma-2"],"level":2,"title":"La carpa y el mástil","strategy":"Ángulos, cierre y cuadrados","steps":[{"ex":{"type":"play","game":"tercer-lado"}},{"ex":{"type":"play","game":"cateto-falta"}}]},{"id":"gym-i-forma-2","after":["icf-ma-forma-3","icf-ma-forma-4"],"level":3,"title":"Sombras y razones","strategy":"El mismo factor","steps":[{"ex":{"type":"play","game":"sombra-poste"}},{"ex":{"type":"play","game":"razones-tres"}}]},{"id":"gym-i-disco-1","after":["icf-lc-discontinuo-1"],"level":2,"title":"La etiqueta","strategy":"Leer cifras, comparar y mirar la letra pequeña","steps":[{"ex":{"type":"play","game":"lc-lupa"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-balanza"}}]},{"id":"gym-i-disco-2","after":["icf-lc-discontinuo-2","icf-lc-discontinuo-3"],"level":3,"title":"La reunión","strategy":"Globos, gestos y crítica","steps":[{"ex":{"type":"play","game":"lc-vineta"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-hist-1","after":["icf-sc-historia-1","icf-sc-historia-2"],"level":2,"title":"La familia de Charalá","strategy":"Fechas, rutas y causas","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-ruta"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-fuente"}}]},{"id":"gym-i-hist-2","after":["icf-sc-historia-3"],"level":3,"title":"El pacto","strategy":"Del pacto cerrado a la Constitución abierta","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-vocab-1","after":["icf-en-vocabulario-1"],"level":2,"title":"A weekend job at the bakery","strategy":"Cada verbo con su compañía","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-vocab-2","after":["icf-en-vocabulario-2"],"level":3,"title":"The blog about the Gold Museum","strategy":"La forma de la palabra y el conector dicen el sentido","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}},{"ex":{"type":"play","game":"en-arma"}}]},{"id":"gym-i-ecua-1","after":["icf-ma-ecuaciones-1","icf-ma-ecuaciones-2"],"level":2,"title":"El marco y el cuadrado","strategy":"Plantear y completar","steps":[{"ex":{"type":"play","game":"ancho-del-marco"}},{"ex":{"type":"play","game":"cuadrado-falta"}}]},{"id":"gym-i-ecua-2","after":["icf-ma-ecuaciones-3","icf-ma-ecuaciones-4"],"level":3,"title":"Recibos y bordes","strategy":"Restar y decidir el borde","steps":[{"ex":{"type":"play","game":"resta-recibos"}},{"ex":{"type":"play","game":"pinta-intervalo"}}]},{"id":"gym-i-evalua-1","after":["icf-lc-evalua-1"],"level":2,"title":"La canasta de los celulares","strategy":"Supuesto, límite e intención","steps":[{"ex":{"type":"play","game":"lc-detective"}},{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-titular"}}]},{"id":"gym-i-evalua-2","after":["icf-lc-evalua-2","icf-lc-evalua-3"],"level":3,"title":"Crema Juventud Total","strategy":"Medir, comparar y mirar quién habla","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-balanza"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-mundo-1","after":["icf-sc-mundo-1","icf-sc-mundo-2"],"level":2,"title":"La sala del museo","strategy":"Periodos, lugares, causas y cifras","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-grafica"}}]},{"id":"gym-i-mundo-2","after":["icf-sc-mundo-3"],"level":3,"title":"El banco del parque","strategy":"Apartheid: fechas, formas, salida y mapa","steps":[{"ex":{"type":"play","game":"sc-linea"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-causa"}},{"ex":{"type":"play","game":"sc-tematico"}}]},{"id":"gym-i-infer-1","after":["icf-en-inferencia-1"],"level":2,"title":"The new girl","strategy":"Los gestos dicen lo que nadie dice","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-infer-2","after":["icf-en-inferencia-2"],"level":3,"title":"The trip or the computers?","strategy":"Hechos, opiniones, razones y un cambio de idea","steps":[{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-lee"}},{"ex":{"type":"play","game":"en-hueco"}},{"ex":{"type":"play","game":"en-dialogo"}}]},{"id":"gym-i-argu-1","after":["icf-ma-argumenta-1","icf-ma-argumenta-2"],"level":2,"title":"El club de los múltiplos","strategy":"Dirección y contraejemplo","steps":[{"ex":{"type":"play","game":"deduce-seguro"}},{"ex":{"type":"play","game":"tumba-todos"}}]},{"id":"gym-i-argu-2","after":["icf-ma-argumenta-3"],"level":3,"title":"¿Se puede saber?","strategy":"Una sola respuesta","steps":[{"ex":{"type":"play","game":"alcanza-o-no"}},{"ex":{"type":"play","game":"datos-que-sobran"}}]},{"id":"gym-i-compara-1","after":["icf-lc-comparar-1"],"level":2,"title":"El parque nuevo","strategy":"Lo común, lo distinto y quién lo dice","steps":[{"ex":{"type":"play","game":"lc-evidencia"}},{"ex":{"type":"play","game":"lc-titular"}},{"ex":{"type":"play","game":"lc-voces"}}]},{"id":"gym-i-compara-2","after":["icf-lc-comparar-2"],"level":3,"title":"Wifi gratis en el parque","strategy":"Cómo responde un texto al otro","steps":[{"ex":{"type":"play","game":"lc-esquema"}},{"ex":{"type":"play","game":"lc-puente"}},{"ex":{"type":"play","game":"lc-detective"}}]},{"id":"gym-i-geo-1","after":["icf-sc-geografia-1"],"level":2,"title":"El viaje de Valentina","strategy":"Mapas, altura y población","steps":[{"ex":{"type":"play","game":"sc-ruta"}},{"ex":{"type":"play","game":"sc-pinta"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-causa"}}]},{"id":"gym-i-geo-2","after":["icf-sc-geografia-2"],"level":3,"title":"La represa del río","strategy":"Tres patas y una mesa","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-red"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-plata-1","after":["icf-ma-finanzas-1"],"level":2,"title":"El ahorro de la moto","strategy":"Sumar lo mismo","steps":[{"ex":{"type":"play","game":"plazo-simple"}},{"ex":{"type":"play","game":"plazo-compuesto"}}]},{"id":"gym-i-plata-2","after":["icf-ma-finanzas-2"],"level":3,"title":"La bicicleta a plazos","strategy":"Volver y completar","steps":[{"ex":{"type":"play","game":"antes-del-iva"}},{"ex":{"type":"play","game":"cuotas-justas"}}]},{"id":"gym-i-econo-1","after":["icf-sc-economia-1"],"level":2,"title":"La feria del mango","strategy":"Curvas, poder e impuestos","steps":[{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-econo-2","after":["icf-sc-economia-2","icf-sc-economia-3"],"level":3,"title":"La fábrica que llegó","strategy":"Cadena global, empleo y efectos","steps":[{"ex":{"type":"play","game":"sc-ubica"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-red"}}]},{"id":"gym-i-curva-1","after":["icf-ma-curvas-1","icf-ma-curvas-2"],"level":2,"title":"El puente y el cultivo","strategy":"Simetría y factores","steps":[{"ex":{"type":"play","game":"vertice-parabola"}},{"ex":{"type":"play","game":"veces-factor"}}]},{"id":"gym-i-curva-2","after":["icf-ma-curvas-3","icf-ma-curvas-4"],"level":3,"title":"La marea y la recta","strategy":"Centro y cortes","steps":[{"ex":{"type":"play","game":"amplitud-onda"}},{"ex":{"type":"play","game":"corte-ejes"}}]},{"id":"gym-i-modelo-1","after":["icf-sc-modelos-1"],"level":2,"title":"La carretera del resguardo","strategy":"Conceptos en un caso","steps":[{"ex":{"type":"play","game":"sc-poder"}},{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-fuente"}},{"ex":{"type":"play","game":"sc-actores"}}]},{"id":"gym-i-modelo-2","after":["icf-sc-modelos-2"],"level":3,"title":"Los buses de Santa Fe","strategy":"Lógicas y consecuencias","steps":[{"ex":{"type":"play","game":"sc-puerta"}},{"ex":{"type":"play","game":"sc-mercado"}},{"ex":{"type":"play","game":"sc-grafica"}},{"ex":{"type":"play","game":"sc-urna"}}]},{"id":"gym-i-espa-1","after":["icf-ma-espacio-1","icf-ma-espacio-2"],"level":2,"title":"El logo y la pila","strategy":"Un movimiento a la vez","steps":[{"ex":{"type":"play","game":"rota-punto"}},{"ex":{"type":"play","game":"vista-frente"}}]},{"id":"gym-i-espa-2","after":["icf-ma-espacio-3"],"level":3,"title":"El terreno","strategy":"Restar y promediar","steps":[{"ex":{"type":"play","game":"cuarto-vertice"}},{"ex":{"type":"play","game":"punto-medio"}}]},{"id":"gym-i-disp-1","after":["icf-ma-dispersion-1","icf-ma-dispersion-2"],"level":2,"title":"Los tiros al aro","strategy":"Equilibrio y caja","steps":[{"ex":{"type":"play","game":"desvios-cero"}},{"ex":{"type":"play","game":"arma-caja"}}]},{"id":"gym-i-disp-2","after":["icf-ma-dispersion-3"],"level":3,"title":"El café y las horas","strategy":"Tendencia y causa","steps":[{"ex":{"type":"play","game":"predice-nube"}},{"ex":{"type":"play","game":"causa-o-no"}}]},{"id":"gym-i-nume-1","after":["icf-ma-numeros-1","icf-ma-numeros-2"],"level":2,"title":"La célula y el coro","strategy":"Coma y cruce","steps":[{"ex":{"type":"play","game":"coma-cientifica"}},{"ex":{"type":"play","game":"cruce-grupos"}}]},{"id":"gym-i-nume-2","after":["icf-ma-numeros-3"],"level":3,"title":"La escalera y la hormiga","strategy":"Saltos y mitades","steps":[{"ex":{"type":"play","game":"que-termino"}},{"ex":{"type":"play","game":"mitades-faltan"}}]},{"id":"gym-i-medir-1","after":["icf-cn-medir-1","icf-cn-medir-2"],"level":2,"title":"La limonada de la feria","strategy":"Pasar a la misma unidad antes de medir","steps":[{"ex":{"type":"play","game":"medir-balanza-pesas"}},{"ex":{"type":"play","game":"medir-dos-probetas"}},{"ex":{"type":"play","game":"medir-cajitas-jarra"}}]},{"id":"gym-i-medir-2","after":["icf-cn-medir-3","icf-cn-medir-4"],"level":3,"title":"Aguacero en la vereda","strategy":"Leer el ritmo de un cambio y lo que se conserva","steps":[{"ex":{"type":"play","game":"medir-tanque-historia"}},{"ex":{"type":"play","game":"medir-llaves-piscina"}},{"ex":{"type":"play","game":"medir-rio-alarma"}}]},{"id":"gym-i-moho-1","after":["icf-cn-indaga-1"],"level":2,"title":"La albahaca del huerto","strategy":"Grupos parejos, condiciones iguales","steps":[{"ex":{"type":"play","game":"indaga-reparte-grupos"}},{"ex":{"type":"play","game":"indaga-macetas-justas"}}]},{"id":"gym-i-moho-2","after":["icf-cn-indaga-2"],"level":3,"title":"La olla de la feria","strategy":"Relación, promedio y predicción con tope","steps":[{"ex":{"type":"play","game":"indaga-barras-dicen"}},{"ex":{"type":"play","game":"indaga-apoyo-promedio"}},{"ex":{"type":"play","game":"indaga-probeta-gotea"}}]},{"id":"gym-i-particulas-1","after":["icf-cn-particulas-1","icf-cn-particulas-2"],"level":2,"title":"El frasco de agua del kit","strategy":"Armar, etiquetar y revisar","steps":[{"ex":{"type":"play","game":"particulas-maquina-moleculas"}},{"ex":{"type":"play","game":"particulas-escribe-caja"}},{"ex":{"type":"play","game":"particulas-repara-frasco"}}]},{"id":"gym-i-particulas-2","after":["icf-cn-particulas-2","icf-cn-particulas-3"],"level":3,"title":"La fogata del campamento","strategy":"Sustancias y calor en una fogata","steps":[{"ex":{"type":"play","game":"particulas-dos-cajas"}},{"ex":{"type":"play","game":"particulas-predice-contacto"}},{"ex":{"type":"play","game":"particulas-curvas-rio"}}]},{"id":"gym-i-materia-1","after":["icf-cn-materia-1","icf-cn-materia-2"],"level":2,"title":"La sal que va y vuelve","strategy":"La sal disuelta sigue ahí","steps":[{"ex":{"type":"play","game":"materia-lupa-mezcla"}},{"ex":{"type":"play","game":"materia-huevo-sal"}},{"ex":{"type":"play","game":"materia-salina-sol"}}]},{"id":"gym-i-materia-2","after":["icf-cn-materia-3"],"level":3,"title":"Cristales de cloruro de potasio","strategy":"De la curva a los cristales","steps":[{"ex":{"type":"play","game":"materia-curva-solub"}},{"ex":{"type":"play","game":"materia-enfria-cristal"}},{"ex":{"type":"play","game":"materia-vaso-saturado"}}]},{"id":"gym-i-mov-1","after":["icf-cn-movimiento-2"],"level":2,"title":"La caja de la mudanza","strategy":"Neta cero no es quieto","steps":[{"ex":{"type":"play","game":"movimiento-equilibra-flecha"}},{"ex":{"type":"play","game":"movimiento-contra-neta"}}]},{"id":"gym-i-mov-2","after":["icf-cn-movimiento-1","icf-cn-movimiento-3"],"level":3,"title":"De la rampa a la torre","strategy":"Ganar lo mismo cada segundo","steps":[{"ex":{"type":"play","game":"movimiento-estrobo"}},{"ex":{"type":"play","game":"movimiento-suelta-reloj"}},{"ex":{"type":"play","game":"movimiento-saco-globo"}}]},{"id":"gym-i-atomo-1","after":["icf-cn-atomo-1"],"level":2,"title":"El litio de la batería","strategy":"Del promedio al ion","steps":[{"ex":{"type":"play","game":"atomo-mezcla-isotopos"}},{"ex":{"type":"play","game":"atomo-octeto-suelta"}}]},{"id":"gym-i-atomo-2","after":["icf-cn-atomo-2"],"level":3,"title":"Tres frascos sin etiqueta","strategy":"Del comportamiento al enlace","steps":[{"ex":{"type":"play","game":"atomo-estufa-molecular"}},{"ex":{"type":"play","game":"atomo-pareja-tabla"}},{"ex":{"type":"play","game":"atomo-comparte-hidrogenos"}}]},{"id":"gym-i-energia-1","after":["icf-cn-energia-1"],"level":2,"title":"La montaña rusa de la feria","strategy":"Todo en julios","steps":[{"ex":{"type":"play","game":"energia-suelta-carro"}},{"ex":{"type":"play","game":"energia-lomo"}}]},{"id":"gym-i-energia-2","after":["icf-cn-energia-2"],"level":3,"title":"El paseo de olla","strategy":"Lo que uno cede, el otro lo gana","steps":[{"ex":{"type":"play","game":"energia-mezcla-tina"}},{"ex":{"type":"play","game":"energia-suelta-equilibrio"}},{"ex":{"type":"play","game":"energia-termo"}}]},{"id":"gym-i-cel-1","after":["icf-cn-celula-1"],"level":2,"title":"El suero del laboratorio","strategy":"Primero la concentración, después hacia dónde va el agua","steps":[{"ex":{"type":"play","game":"celula-suero-globulo"}},{"ex":{"type":"play","game":"celula-pepino-vasos"}},{"ex":{"type":"play","game":"celula-gota-pared"}}]},{"id":"gym-i-cel-2","after":["icf-cn-celula-2","icf-cn-celula-3"],"level":3,"title":"Una letra de menos en la insulina","strategy":"Del gen a la proteína y de la proteína al cuerpo","steps":[{"ex":{"type":"play","game":"celula-transcribe-arn"}},{"ex":{"type":"play","game":"celula-corre-marco"}},{"ex":{"type":"play","game":"celula-insulina-dosis"}}]},{"id":"gym-i-og-1","after":["icf-cn-organelos-1","icf-cn-organelos-2"],"level":2,"title":"El músculo de la ciclista","strategy":"Reconocer, comparar y hacer la cuenta","steps":[{"ex":{"type":"play","game":"organelos-rotulos-cruzados"}},{"ex":{"type":"play","game":"organelos-cuantas-mitos"}},{"ex":{"type":"play","game":"organelos-regla-seis"}}]},{"id":"gym-i-og-2","after":["icf-cn-organelos-3","icf-cn-organelos-4"],"level":3,"title":"De la mata de papa al almuerzo","strategy":"Seguir la materia de la hoja a la célula","steps":[{"ex":{"type":"play","game":"organelos-puertas"}},{"ex":{"type":"play","game":"organelos-piezas-cadena"}},{"ex":{"type":"play","game":"organelos-enzima-cortes"}}]},{"id":"gym-i-reac-1","after":["icf-cn-reacciones-1","icf-cn-reacciones-2"],"level":2,"title":"La estufa de gas natural","strategy":"Receta, límite y rendimiento","steps":[{"ex":{"type":"play","game":"reacciones-quemador-propano"}},{"ex":{"type":"play","game":"reacciones-limite-tanques"}},{"ex":{"type":"play","game":"reacciones-rendimiento-medidor"}}]},{"id":"gym-i-reac-2","after":["icf-cn-reacciones-3"],"level":3,"title":"El estanque de los peces","strategy":"Contar dieces y emparejar","steps":[{"ex":{"type":"play","game":"reacciones-dieces-escala"}},{"ex":{"type":"play","game":"reacciones-acuario-ajusta"}},{"ex":{"type":"play","game":"reacciones-antiacido-justo"}}]},{"id":"gym-i-eco-1","after":["icf-cn-ecosistemas-1","icf-cn-ecosistemas-2"],"level":2,"title":"La laguna de la vereda","strategy":"Quién come a quién y adónde va la materia","steps":[{"ex":{"type":"play","game":"ecosistemas-pisos"}},{"ex":{"type":"play","game":"ecosistemas-laguna-verde"}},{"ex":{"type":"play","game":"ecosistemas-pila"}}]},{"id":"gym-i-eco-2","after":["icf-cn-ecosistemas-3"],"level":3,"title":"La sabana inundable","strategy":"Signos, lazos y capacidad de carga","steps":[{"ex":{"type":"play","game":"ecosistemas-signos"}},{"ex":{"type":"play","game":"ecosistemas-vecinos"}},{"ex":{"type":"play","game":"ecosistemas-cupo"}}]},{"id":"gym-i-gas-1","after":["icf-cn-gases-1"],"level":2,"title":"El baño María","strategy":"Qué paredes se mueven","steps":[{"ex":{"type":"play","game":"gases-lata-y-globo"}},{"ex":{"type":"play","game":"gases-globo-congelador"}}]},{"id":"gym-i-gas-2","after":["icf-cn-gases-2"],"level":3,"title":"La soda para el jabón","strategy":"Seguir el soluto","steps":[{"ex":{"type":"play","game":"gases-soda-matraz"}},{"ex":{"type":"play","game":"gases-diluye-jarra"}},{"ex":{"type":"play","game":"gases-mezcla-jarras"}}]},{"id":"gym-i-here-1","after":["icf-cn-herencia-1","icf-cn-herencia-2"],"level":2,"title":"El maíz de la vereda","strategy":"Del polen a la cosecha","steps":[{"ex":{"type":"play","game":"herencia-fabrica-gametos"}},{"ex":{"type":"play","game":"herencia-cosecha-esperada"}}]},{"id":"gym-i-here-2","after":["icf-cn-herencia-3"],"level":3,"title":"La infección que volvió","strategy":"Las que quedan se multiplican","steps":[{"ex":{"type":"play","game":"herencia-antibiotico-dias"}},{"ex":{"type":"play","game":"herencia-reloj-bacterias"}},{"ex":{"type":"play","game":"herencia-censo-despues"}}]},{"id":"gym-i-onda-1","after":["icf-cn-ondas-1"],"level":2,"title":"Las olas del lago","strategy":"Medir la onda y después su viaje","steps":[{"ex":{"type":"play","game":"ondas-mide-cuerda"}},{"ex":{"type":"play","game":"ondas-cresta-orilla"}}]},{"id":"gym-i-onda-2","after":["icf-cn-ondas-2"],"level":3,"title":"Pesca en la represa","strategy":"Ecos para medir, luz que se quiebra","steps":[{"ex":{"type":"play","game":"ondas-sonda-fondo"}},{"ex":{"type":"play","game":"ondas-tres-rayos"}},{"ex":{"type":"play","game":"ondas-arpon-pez"}}]},{"id":"gym-i-elec-1","after":["icf-cn-electrico-1"],"level":2,"title":"La incubadora del club","strategy":"Ohm para el voltaje, serie para repartirlo","steps":[{"ex":{"type":"play","game":"electrico-pilas-ohm"}},{"ex":{"type":"play","game":"electrico-serie-reparto"}}]},{"id":"gym-i-elec-2","after":["icf-cn-electrico-2"],"level":3,"title":"La grúa de la chatarrería","strategy":"Del electroimán al tablero","steps":[{"ex":{"type":"play","game":"electrico-grua-clips"}},{"ex":{"type":"play","game":"electrico-taco-salta"}},{"ex":{"type":"play","game":"electrico-alambre-justo"}}]},{"id":"gym-i-cts-1","after":["icf-cn-cts-1","icf-cn-cts-2"],"level":2,"title":"La nevera de las vacunas","strategy":"Energía para proteger a tiempo","steps":[{"ex":{"type":"play","game":"cts-contador-kwh"}},{"ex":{"type":"play","game":"cts-panel-se-paga"}},{"ex":{"type":"play","game":"cts-vacuna-a-tiempo"}}]},{"id":"gym-i-cts-2","after":["icf-cn-cts-3"],"level":3,"title":"La vitamina contra el resfriado","strategy":"Pesar la prueba, medir el efecto, repetir","steps":[{"ex":{"type":"play","game":"cts-escalera-prueba"}},{"ex":{"type":"play","game":"cts-puntos-diferencia"}},{"ex":{"type":"play","game":"cts-repite-estudio"}}]},{"id":"gym-gva-sistemas-1","after":["geo-1"],"level":2,"title":"Los dos fertilizantes","strategy":"Dibuja y luego elimina","steps":[{"ex":{"type":"play","game":"cruce-de-rectas"}},{"ex":{"type":"play","game":"multiplo-elimina"}}]},{"id":"gym-gva-matrices-1","after":["geo-2"],"level":2,"title":"El pedido de la carpintería","strategy":"Primero las tallas, después las casillas","steps":[{"ex":{"type":"play","game":"domino-dimensiones"}},{"ex":{"type":"play","game":"columnas-del-pedido"}},{"ex":{"type":"play","game":"fila-por-columna"}}]},{"id":"gym-gva-sistemas-2","after":["geo-1","geo-3"],"level":3,"title":"El tráfico del centro","strategy":"Escalona, mira qué queda libre y acota","steps":[{"ex":{"type":"play","game":"pivote-o-libre"}},{"ex":{"type":"play","game":"red-de-flujo"}}]},{"id":"gym-gva-inversa-1","after":["geo-2","geo-4"],"level":3,"title":"La clave del mensaje","strategy":"Clave invertible, inversa y descifrado","steps":[{"ex":{"type":"play","game":"aplasta-paralelogramo"}},{"ex":{"type":"play","game":"formula-inversa"}},{"ex":{"type":"play","game":"descifra-pares"}}]},{"id":"gym-gva-inversa-2","after":["geo-5"],"level":2,"title":"La planta de concentrados","strategy":"Clave válida, inversa comprobada y pedidos","steps":[{"ex":{"type":"play","game":"gj-fila-de-ceros"}},{"ex":{"type":"play","game":"gj-comprueba-identidad"}},{"ex":{"type":"play","game":"gj-dosifica-mezclas"}}]},{"id":"gym-gva-area-2","after":["geo-6"],"level":2,"title":"El terreno en el plano","strategy":"Área por coordenadas y factor |det|","steps":[{"ex":{"type":"play","game":"lote-por-coordenadas"}},{"ex":{"type":"play","game":"area-signo-columnas"}},{"ex":{"type":"play","game":"sello-escala-area"}}]},{"id":"gym-gva-det-2","after":["geo-6","geo-7"],"level":3,"title":"La cadena de operaciones","strategy":"Triangula, sigue el factor y multiplica","steps":[{"ex":{"type":"play","game":"diagonal-y-factor"}},{"ex":{"type":"play","game":"rastro-determinante"}},{"ex":{"type":"play","game":"escala-todo-volumen"}},{"ex":{"type":"play","game":"maquinas-en-serie"}}]},{"id":"gym-gva-cramer-2","after":["geo-8"],"level":3,"title":"La fundición","strategy":"Determinante distinto de cero, luego Cramer","steps":[{"ex":{"type":"play","game":"rectas-paralelas-k"}},{"ex":{"type":"play","game":"cramer-lanza-incognita"}},{"ex":{"type":"play","game":"caja-aplastada-k"}},{"ex":{"type":"play","game":"cramer-tres-incognitas"}}]},{"id":"gym-gva-viento-3","after":["geo-9","geo-11"],"level":2,"title":"La avioneta fumigadora","strategy":"Resta el viento, mide con el coseno y ubica el cuadrante","steps":[{"ex":{"type":"play","game":"corrige-el-viento"}},{"ex":{"type":"play","game":"diagonal-por-coseno"}},{"ex":{"type":"play","game":"brujula-del-cuadrante"}}]},{"id":"gym-gva-ruta-3","after":["geo-12"],"level":2,"title":"El dron de la costa","strategy":"De dos instantes a la recta, sus formas y su perpendicular","steps":[{"ex":{"type":"play","game":"dron-por-dos-instantes"}},{"ex":{"type":"play","game":"convierte-forma-recta"}},{"ex":{"type":"play","game":"muelle-perpendicular"}},{"ex":{"type":"play","game":"instante-del-cruce"}}]},{"id":"gym-gva-vitrina-3","after":["geo-10","geo-11"],"level":3,"title":"La vitrina inclinada","strategy":"Cierra el paralelogramo, pruébalo y escribe sus puntos con los lados","steps":[{"ex":{"type":"play","game":"cuarto-vertice-marco"}},{"ex":{"type":"play","game":"diagonales-se-bisecan"}},{"ex":{"type":"play","game":"combina-dos-lados"}},{"ex":{"type":"play","game":"coordenadas-en-otra-base"}}]},{"id":"gym-gva-pueblos-3","after":["geo-13"],"level":3,"title":"El pozo de los tres pueblos","strategy":"Dos mediatrices se cortan en el punto que equidista de los tres","steps":[{"ex":{"type":"play","game":"mediatriz-en-fichas"}},{"ex":{"type":"play","game":"pozo-equidistante"}},{"ex":{"type":"play","game":"onda-de-antena"}}]},{"id":"gym-gva-rampa-4","after":["geo-14","geo-15"],"level":2,"title":"La rampa de carga","strategy":"Mide el ángulo con el coseno, parte el peso con la proyección y suma trabajos con el signo","steps":[{"ex":{"type":"play","game":"punto-transportador-3d"}},{"ex":{"type":"play","game":"peso-que-aprieta-rampa"}},{"ex":{"type":"play","game":"punto-trineo-trabajo"}}]},{"id":"gym-gva-carretera-4","after":["geo-16"],"level":2,"title":"La casa junto a la carretera","strategy":"De dos mojones a la normal; de la normal a la distancia y al ángulo","steps":[{"ex":{"type":"play","game":"normal-de-la-carretera"}},{"ex":{"type":"play","game":"casa-a-la-carretera"}},{"ex":{"type":"play","game":"angulo-entre-avenidas"}}]},{"id":"gym-gva-techo-4","after":["geo-16","geo-18"],"level":3,"title":"El techo de la bodega","strategy":"Tres puntos dan la normal; la normal da ángulos y distancias","steps":[{"ex":{"type":"play","game":"normal-de-tres-postes"}},{"ex":{"type":"play","game":"antena-sobre-el-techo"}},{"ex":{"type":"play","game":"baja-por-la-normal"}}]},{"id":"gym-gva-vitrina-4","after":["geo-17","geo-18"],"level":3,"title":"La vitrina inclinada","strategy":"El triple producto mide volúmenes; si vale cero, los puntos están en un plano","steps":[{"ex":{"type":"play","game":"pvec-tapa-columnas"}},{"ex":{"type":"play","game":"pvec-llena-oblicua"}},{"ex":{"type":"play","game":"cuarta-pata-de-la-tarima"}}]},{"id":"gym-gva-andamio-5","after":["geo-19","geo-21"],"level":2,"title":"La carga del andamio","strategy":"Equilibrio en el nudo, trabajo con signo y la sombra de la fuerza","steps":[{"ex":{"type":"play","game":"semaforo-dos-cables"}},{"ex":{"type":"play","game":"trabajo-total-resultante"}},{"ex":{"type":"play","game":"trabajo-componente-del-riel"}}]},{"id":"gym-gva-rio-5","after":["geo-19","geo-20"],"level":2,"title":"El bote del río","strategy":"Suma con la corriente, cierra el polígono de fuerzas y mira desde el otro móvil","steps":[{"ex":{"type":"play","game":"apunta-proa-corriente"}},{"ex":{"type":"play","game":"nudo-equilibrante"}},{"ex":{"type":"play","game":"acercamiento-mas-cercano"}}]},{"id":"gym-gva-giros-5","after":["geo-21"],"level":3,"title":"El taller de los giros","strategy":"Fuerza por brazo, signo de r₁F₂ − r₂F₁ y momentos que se cancelan","steps":[{"ex":{"type":"play","game":"momento-angulo-del-empuje"}},{"ex":{"type":"play","game":"momento-sentido-de-giro"}},{"ex":{"type":"play","game":"momento-balancin-equilibrio"}},{"ex":{"type":"play","game":"momento-suelta-la-tuerca"}}]},{"id":"gym-gva-feria-5","after":["geo-20","geo-21"],"level":3,"title":"La feria de los empujes","strategy":"Signo del trabajo, la parte de la fuerza que trabaja y el vuelo como suma de flechas","steps":[{"ex":{"type":"play","game":"trabajo-signo-de-cada-fuerza"}},{"ex":{"type":"play","game":"trabajo-empuje-carrito"}},{"ex":{"type":"play","game":"tiro-tres-flechas"}}]},{"id":"gym-gva-antena-6","after":["geo-22"],"level":2,"title":"La antena del mirador","strategy":"Foco y directriz, completar el cuadrado y leer p en la figura","steps":[{"ex":{"type":"play","game":"equidista-foco-directriz"}},{"ex":{"type":"play","game":"foco-de-la-ecuacion"}},{"ex":{"type":"play","game":"receptor-de-la-antena"}},{"ex":{"type":"play","game":"camion-bajo-el-arco"}}]},{"id":"gym-gva-parque-6","after":["geo-22"],"level":2,"title":"El parque de las curvas","strategy":"Tres puntos dan un sistema, el radio tangente es una distancia y el cuadrado se completa","steps":[{"ex":{"type":"play","game":"circulo-tres-postes-def"}},{"ex":{"type":"play","game":"aspersor-tangente-cerca"}},{"ex":{"type":"play","game":"parabola-completa-cuadrado"}}]},{"id":"gym-gva-sala-6","after":["geo-23"],"level":3,"title":"La sala ovalada","strategy":"Suma constante, cuadrados completos, c² = a² − b² y los focos que se escuchan","steps":[{"ex":{"type":"play","game":"cuerda-del-jardinero"}},{"ex":{"type":"play","game":"elipse-centro-y-semiejes"}},{"ex":{"type":"play","game":"ficha-de-la-elipse"}},{"ex":{"type":"play","game":"galeria-de-susurros"}}]},{"id":"gym-gva-trueno-6","after":["geo-23"],"level":3,"title":"El trueno y el barco","strategy":"Signos de A y C, rectángulo auxiliar, c² = a² + b² y la diferencia de distancias","steps":[{"ex":{"type":"play","game":"conica-por-signos"}},{"ex":{"type":"play","game":"rectangulo-auxiliar-hiperbola"}},{"ex":{"type":"play","game":"focos-de-la-hiperbola"}},{"ex":{"type":"play","game":"radar-de-dos-estaciones"}}]},{"id":"gym-lin-vectores-1","after":["lin-1"],"level":2,"title":"El gancho de la bodega","strategy":"Primero la combinación, después el recorrido","steps":[{"ex":{"type":"play","game":"lv-rejilla-oblicua"}},{"ex":{"type":"play","game":"lv-punta-cola"}}]},{"id":"gym-lin-vectores-2","after":["lin-2"],"level":2,"title":"La antena y el globo","strategy":"La distancia es la norma de la diferencia","steps":[{"ex":{"type":"play","game":"lv-equidista"}},{"ex":{"type":"play","game":"lv-dron-altura"}}]},{"id":"gym-lin-vectores-3","after":["lin-3"],"level":3,"title":"El techo inclinado del galpón","strategy":"Todo sale de la normal","steps":[{"ex":{"type":"play","game":"lv-poste-techo"}},{"ex":{"type":"play","game":"lv-distancia-plano"}},{"ex":{"type":"play","game":"lv-cruz-componentes"}}]},{"id":"gym-lin-vectores-4","after":["lin-3"],"level":3,"title":"La vela y el viento","strategy":"Partir un vector en dos piezas perpendiculares","steps":[{"ex":{"type":"play","game":"lv-componente-ortogonal"}},{"ex":{"type":"play","game":"lv-sombra-proyeccion"}},{"ex":{"type":"play","game":"lv-angulo-panel"}}]},{"id":"gym-lin-sistemas-1","after":["lin-4"],"level":2,"title":"El puesto de jugos","strategy":"Tres datos, un solo punto; después, un sistema equivalente","steps":[{"ex":{"type":"play","game":"ls-tres-rectas"}},{"ex":{"type":"play","game":"ls-equivalente"}}]},{"id":"gym-lin-sistemas-2","after":["lin-5"],"level":2,"title":"La fábrica de muebles","strategy":"Ceros bajo el pivote y luego de abajo hacia arriba","steps":[{"ex":{"type":"play","game":"ls-multiplicador-fila"}},{"ex":{"type":"play","game":"ls-sustitucion-atras"}}]},{"id":"gym-lin-sistemas-3","after":["lin-6"],"level":3,"title":"La mezcla con un ajuste k","strategy":"Primero el valor de k, después las libres y la solución","steps":[{"ex":{"type":"play","game":"ls-parametro-k"}},{"ex":{"type":"play","game":"ls-columnas-libres"}},{"ex":{"type":"play","game":"ls-arma-parametrica"}}]},{"id":"gym-lin-sistemas-4","after":["lin-6"],"level":3,"title":"Los dos senderos del parque","strategy":"Los valores especiales de k y la geometría de cada caso","steps":[{"ex":{"type":"play","game":"ls-recta-de-k"}},{"ex":{"type":"play","game":"ls-gira-paralela"}},{"ex":{"type":"play","game":"ls-rango-geometria"}}]},{"id":"gym-lin-matrices-1","after":["lin-10"],"level":2,"title":"La cocina del comedor","strategy":"Primero las tallas, después la mezcla","steps":[{"ex":{"type":"play","game":"lm-tallas-encajan"}},{"ex":{"type":"play","game":"lm-recetas-columnas"}}]},{"id":"gym-lin-matrices-2","after":["lin-11"],"level":2,"title":"La clave del candado","strategy":"Arma la inversa y deshaz","steps":[{"ex":{"type":"play","game":"lm-formula-dos"}},{"ex":{"type":"play","game":"lm-vuelve-origen"}}]},{"id":"gym-lin-matrices-3","after":["lin-12"],"level":3,"title":"La misma fábrica, otro pedido","strategy":"Factoriza una vez, sustituye dos","steps":[{"ex":{"type":"play","game":"lm-multiplicadores-l"}},{"ex":{"type":"play","game":"lm-cascada-l"}},{"ex":{"type":"play","game":"lm-atras-u"}}]},{"id":"gym-lin-matrices-4","after":["lin-13"],"level":3,"title":"La audiencia de tres medios","strategy":"Arma la transición, predice y cuenta caminos","steps":[{"ex":{"type":"play","game":"lm-columna-completa"}},{"ex":{"type":"play","game":"lm-flujo-ciudades"}},{"ex":{"type":"play","game":"lm-cuenta-caminos"}}]},{"id":"gym-lin-det-1","after":["lin-14"],"level":2,"title":"La placa y el filtro","strategy":"Del área al desarrollo","steps":[{"ex":{"type":"play","game":"ld-area-signo"}},{"ex":{"type":"play","game":"ld-sarrus"}}]},{"id":"gym-lin-det-2","after":["lin-15"],"level":2,"title":"Sin ver las matrices","strategy":"Factores de escala","steps":[{"ex":{"type":"play","game":"ld-propiedades-fichas"}},{"ex":{"type":"play","game":"ld-cadena-det"}}]},{"id":"gym-lin-det-3","after":["lin-14","lin-15"],"level":3,"title":"La pieza que debe caber","strategy":"Cofactores y luego escala","steps":[{"ex":{"type":"play","game":"ld-k-del-det"}},{"ex":{"type":"play","game":"ld-caja-escala"}}]},{"id":"gym-lin-det-4","after":["lin-16"],"level":3,"title":"La dieta del zoológico","strategy":"Cramer y la adjunta","steps":[{"ex":{"type":"play","game":"ld-cramer-fichas"}},{"ex":{"type":"play","game":"ld-adjunta-fichas"}}]},{"id":"gym-lin-esp-1","after":["lin-18"],"level":2,"title":"El dron y su corredor","strategy":"De las reglas a las tres pruebas","steps":[{"ex":{"type":"play","game":"le-distribuye"}},{"ex":{"type":"play","game":"le-recta-por-cero"}}]},{"id":"gym-lin-esp-2","after":["lin-19"],"level":2,"title":"Curvas y alturas","strategy":"Igualar coeficiente a coeficiente","steps":[{"ex":{"type":"play","game":"le-combina-curvas"}},{"ex":{"type":"play","game":"le-altura-en-plano"}}]},{"id":"gym-lin-esp-3","after":["lin-20"],"level":3,"title":"Tres curvas y un polígono","strategy":"Generar, depender y cerrar","steps":[{"ex":{"type":"play","game":"le-coef-faltante"}},{"ex":{"type":"play","game":"le-k-dependiente"}},{"ex":{"type":"play","game":"le-cierra-poligono"}}]},{"id":"gym-lin-esp-4","after":["lin-20"],"level":3,"title":"Lo que sobra","strategy":"Quitar lo repetido sin perder nada","steps":[{"ex":{"type":"play","game":"le-aplana-tercero"}},{"ex":{"type":"play","game":"le-sobra-uno"}},{"ex":{"type":"play","game":"le-multiplo-funcion"}}]},{"id":"gym-lin-bases-1","after":["lin-21"],"level":2,"title":"Los comandos del brazo pintor","strategy":"Primero se recorta lo que sobra, después se completa lo que falta","steps":[{"ex":{"type":"play","game":"lb-recorta-base"}},{"ex":{"type":"play","game":"lb-completa-base"}}]},{"id":"gym-lin-bases-2","after":["lin-22"],"level":2,"title":"La consola de mezcla","strategy":"El rango cuenta lo independiente; el nulo, lo que se cancela","steps":[{"ex":{"type":"play","game":"lb-rango-barra"}},{"ex":{"type":"play","game":"lb-nulo-flecha"}}]},{"id":"gym-lin-bases-3","after":["lin-21","lin-22"],"level":3,"title":"El informe de la planta","strategy":"La escalonada responde todo de una vez","steps":[{"ex":{"type":"play","game":"lb-rango-con-k"}},{"ex":{"type":"play","game":"lb-bases-de-a"}},{"ex":{"type":"play","game":"lb-relacion-columnas"}}]},{"id":"gym-lin-bases-4","after":["lin-23"],"level":3,"title":"Dos mapas del mismo almacén","strategy":"Traducir coordenadas con una matriz de cambio","steps":[{"ex":{"type":"play","game":"lb-matriz-cambio"}},{"ex":{"type":"play","game":"lb-aplica-cambio"}},{"ex":{"type":"play","game":"lb-dos-rejillas"}}]},{"id":"gym-lin-transformaciones-1","after":["lin-27"],"level":2,"title":"La gráfica que se corre","strategy":"Primero las columnas, después repetir","steps":[{"ex":{"type":"play","game":"lt-columnas-polinomio"}},{"ex":{"type":"play","game":"lt-aplica-veces"}}]},{"id":"gym-lin-isomorfismos-1","after":["lin-28"],"level":2,"title":"El mensaje cifrado","strategy":"La inversa deshace","steps":[{"ex":{"type":"play","game":"lt-deshace"}},{"ex":{"type":"play","game":"lt-descifra"}}]},{"id":"gym-lin-transformaciones-2","after":["lin-27"],"level":3,"title":"La base que simplifica","strategy":"Cambia de base y mira la diagonal","steps":[{"ex":{"type":"play","game":"lt-base-buena"}},{"ex":{"type":"play","game":"lt-imagen-base-b"}},{"ex":{"type":"play","game":"lt-orden-cambio"}}]},{"id":"gym-lin-isomorfismos-2","after":["lin-28"],"level":3,"title":"Guardar polinomios en una tabla","strategy":"Cuenta la dimensión","steps":[{"ex":{"type":"play","game":"lt-rejilla-coeficientes"}},{"ex":{"type":"play","game":"lt-polinomio-punto"}},{"ex":{"type":"play","game":"lt-deshaz-pasos"}}]},{"id":"gym-lin-propios-1","after":["lin-29"],"level":2,"title":"La lámina elástica","strategy":"Primero los valores propios, después la dirección","steps":[{"ex":{"type":"play","game":"lp-anula-determinante"}},{"ex":{"type":"play","game":"lp-alinea-propio"}}]},{"id":"gym-lin-propios-2","after":["lin-31"],"level":2,"title":"Bicicletas en la ciudad","strategy":"Lo que sale es lo que entra","steps":[{"ex":{"type":"play","game":"lp-reparto-que-no-cambia"}},{"ex":{"type":"play","game":"lp-cadena-tres"}}]},{"id":"gym-lin-propios-3","after":["lin-30"],"level":3,"title":"La tercera copia","strategy":"Diagonalizar y elevar la diagonal","steps":[{"ex":{"type":"play","game":"lp-arma-p-y-d"}},{"ex":{"type":"play","game":"lp-potencia-diagonal"}}]},{"id":"gym-lin-propios-4","after":["lin-31"],"level":3,"title":"El rastro de dos especies","strategy":"Fórmula cerrada, dirección dominante y tiempo continuo","steps":[{"ex":{"type":"play","game":"lp-formula-cerrada"}},{"ex":{"type":"play","game":"lp-hacia-donde-tiende"}},{"ex":{"type":"play","game":"lp-silla-de-montar"}}]},{"id":"gym-lin-ortogonal-1","after":["lin-32"],"level":2,"title":"El riel y el brazo","strategy":"Primero la dirección a 90°, después la longitud 1","steps":[{"ex":{"type":"play","game":"lw-recta-perpendicular"}},{"ex":{"type":"play","game":"lw-normaliza"}}]},{"id":"gym-lin-ortogonal-2","after":["lin-33"],"level":2,"title":"Dos antenas sin interferencia","strategy":"Quitar la sombra y guardar lo que se quitó","steps":[{"ex":{"type":"play","game":"lw-quita-sombra"}},{"ex":{"type":"play","game":"lw-arma-qr"}}]},{"id":"gym-lin-ortogonal-3","after":["lin-34"],"level":3,"title":"El termómetro que se calienta","strategy":"Las sumas primero, la recta después","steps":[{"ex":{"type":"play","game":"lw-arma-normales"}},{"ex":{"type":"play","game":"lw-recta-residuos"}}]},{"id":"gym-lin-ortogonal-4","after":["lin-35"],"level":3,"title":"El mapa con escalas","strategy":"Otro producto interno, la misma idea de sombra","steps":[{"ex":{"type":"play","game":"lw-ponderado"}},{"ex":{"type":"play","game":"lw-mejor-constante"}}]},{"id":"gym-lin-espectral-1","after":["lin-36"],"level":2,"title":"La membrana del tambor","strategy":"Primero los ejes, después las piezas","steps":[{"ex":{"type":"play","game":"lq-eje-elipse"}},{"ex":{"type":"play","game":"lq-suma-espectral"}}]},{"id":"gym-lin-formas-1","after":["lin-37"],"level":2,"title":"La placa caliente","strategy":"De la fórmula a la matriz, de la matriz a los ejes","steps":[{"ex":{"type":"play","game":"lq-forma-matriz"}},{"ex":{"type":"play","game":"lq-ecuacion-principal"}}]},{"id":"gym-lin-espectral-2","after":["lin-36"],"level":3,"title":"Los tres ejes del cristal","strategy":"Completa la base y luego deja que cada eje trabaje solo","steps":[{"ex":{"type":"play","game":"lq-tercer-eje"}},{"ex":{"type":"play","game":"lq-estira-componentes"}},{"ex":{"type":"play","game":"lq-potencia-espectral"}}]},{"id":"gym-lin-formas-2","after":["lin-37"],"level":3,"title":"El plato de la antena","strategy":"Gira a los ejes, ubica los extremos y busca los máximos","steps":[{"ex":{"type":"play","game":"lq-gira-conica"}},{"ex":{"type":"play","game":"lq-vertice-rotado"}},{"ex":{"type":"play","game":"lq-maximo-circulo"}}]}]'));
