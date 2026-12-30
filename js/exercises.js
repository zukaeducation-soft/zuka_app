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
const activoEn = id => ACTIVO_PILOTO.has(id) || !!(typeof EXPLORA !== 'undefined' && id && EXPLORA[id]?.molde);   // y toda lección con el molde único (js/explora-molde.js)

// Pura. El mensaje del error típico en que cae el estado `s`: primero los `errores` del ejercicio, luego los del juego
// ([{ si(s, p), dice | dice(s, p), ej(p) → estado de ejemplo }]) y, si no, el `aviso` de su armazón. '' si no hay.
function errorTipico(ex, s) {
  const g = ex && ex.type === 'play' ? GAMES[ex.game] : null;
  if (!g || s == null) return '';
  for (const e of [...(ex.errores || []), ...(g.errores || [])]) {
    try { if (e.si(s, ex.params)) return String(typeof e.dice === 'function' ? e.dice(s, ex.params) : e.dice || ''); } catch (er) { /* un error mal escrito no tumba la lección */ }
  }
  try { return String((g.aviso && g.aviso(g.ensayo && s.v ? s.v : s, ex.params)) || ''); } catch (er) { return ''; }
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
  return `<div class="ex-hint"><div class="ex-tools">${guide}${ex.hint ? `<button type="button" class="hint-btn hint-open" aria-expanded="false">${ICON.bulb}<span>Ver pista</span></button>` : ''}</div>`
    + (ex.hint ? `<p class="hint-text" hidden>${ICON.bulb}<span>${tex(ex.hint)}</span></p>` : '') + '</div>';
}

// Bajo el enunciado van «Cómo se juega» y «Ver pista». En los juegos la ayuda comparte el área de trabajo.
function renderExercise(el, ex, ready) {
  const practice = ex.type === 'play' || ex.type === 'slider';
  const exam = ex.exam || !!el.closest('.exam');
  const kind = !practice || exam ? `<p class="ex-kind">${ex.kind || EX_KIND[ex.type]}</p>` : '';
  el.innerHTML = `<div class="ex${practice ? ' practice' : ''}"><header class="ex-head">${kind}<h2 class="ex-q${String(ex.q).length > 130 ? ' largo' : ''}">${tex(ex.q)}</h2></header>${hintBlock(ex)}<div class="ex-area"></div></div>`;
  const gb = el.querySelector('.guide-btn');
  const focusInput = () => el.querySelector('.num input:not(:disabled)')?.focus({ preventScroll: true });
  let guide = null, closePractice;
  if (!practice && typeof guideWanted === 'function' && guideWanted(ex)) guide = openGuide(ex, { auto: true, onClose: focusInput });
  const hb = el.querySelector('.hint-open');
  if (hb) {   // el mismo botón abre y cierra la pista
    const ht = el.querySelector('.hint-text');
    hb.onclick = () => { ht.hidden = !ht.hidden; hb.setAttribute('aria-expanded', String(!ht.hidden)); hb.classList.remove('hint-late'); Sfx.tap(); if (!ht.hidden) ht.scrollIntoView?.({ block: 'nearest' }); };
  }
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
