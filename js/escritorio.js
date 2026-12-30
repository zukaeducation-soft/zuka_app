// Zuka en computador (spec 2026-11-20-escritorio; referencia: la versión web de Brilliant). Los estilos viven en
// css/escritorio.css (desde ESCRITORIO_MIN px de ancho); aquí, lo que necesita datos: los paneles a los lados del
// video vertical de una lección (qué lección es y el recorrido de videos y ejercicios).
const ESCRITORIO_MIN = 1000;
const esEscritorio = () => typeof matchMedia === 'function' && matchMedia(`(min-width: ${ESCRITORIO_MIN}px)`).matches;

const esEsc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const esMin = secs => (secs >= 60 ? `${Math.round(secs / 60)} min` : `${Math.round(secs)} s`);

// ---- paneles de Inicio, Mis cursos, Tutorías y Tú (spec 2026-11-24-escritorio-vistas) ----
// Llevan la clase `dk`: en el celular no se ven (css/escritorio.css). Los botones se conectan con dkBind(view).
const dkActive = now => new Set([...Object.keys(S.days || {}), ...streakDays(S.lastDay, streakNow(), now)]);

// Los siete días de esta semana (lunes a domingo), con los que tuvieron actividad encendidos. Pura.
function dkSemana(active, now) {
  const lead = (now.getDay() + 6) % 7;
  return [...'LMXJVSD'].map((l, i) => { const k = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - lead + i)); return { l, k, lit: active.has(k), today: i === lead }; });
}

// Los mundos de un componente en su tarjeta (pantalla «Elige un componente»): su lámina en un aro con el avance; se tocan.
function compMundosHTML(c, b) {
  return `<div class="comp-mundos" role="group" aria-label="Mundos de ${esc(b.name)}">${c.units.map((u, ui) => {
    if (u.block !== b.id) return '';
    const { w, wDone, all, closed } = worldInfo(c, u), n = u.lessons.length;
    return `<button type="button" class="comp-mundo${all ? ' todo' : ''}${closed ? ' cerrado' : ''}" data-cm="${ui}" style="--c:${mundoColor(c, ui)};--p:${(wDone / n).toFixed(3)}"
      aria-label="Mundo ${worldNo(c, ui)}: ${esc(w.name)}, ${wDone} de ${n} lecciones${all ? ', completo' : closed ? ', cerrado' : ''}"><span class="cm-aro" aria-hidden="true"><span class="cm-art world-art">${w.art || ''}</span></span><span class="cm-t" aria-hidden="true"><b>${esc(w.name)}</b><small>${all ? 'Completo' : `${wDone} de ${n}`}</small></span></button>`;
  }).join('')}</div>`;
}
function dkBind(root) {
  root.querySelectorAll('[data-dk]').forEach(b => b.onclick = () => (b.dataset.dk === 'streak' ? openStreakSheet() : (go(b.dataset.dk), view.scrollTop = 0)));
  root.querySelectorAll('[data-dk-open]').forEach(b => b.onclick = () => openCourse(b.dataset.dkOpen));
}

// Recorrido de la lección en tramos: cada video es uno; los ejercicios seguidos se juntan en uno. `at`: posición actual.
function leccionTramos(queue, at) {
  const out = [];
  queue.forEach((t, i) => {
    const last = out[out.length - 1];
    if (t.k === 'ex' && last && last.k === 'ex') { last.n++; last.to = i; return; }
    out.push({ k: t.k, part: t.n, n: 1, from: i, to: i });
  });
  return out.map(r => ({ ...r, state: at > r.to ? 'done' : at >= r.from ? 'now' : 'next' }));
}

// Paneles a los lados del video (solo se ven en escritorio). `n`: parte del video que se ve.
function leccionLadosHTML(c, l, queue, at, n, clip) {
  const u = (c.units || []).find(x => (x.lessons || []).includes(l));
  const world = u ? ((typeof WORLDS !== 'undefined' && WORLDS[u.world]) || {}).name || u.title : '';
  const parts = queue.filter(t => t.k === 'clip').length;
  const dur = clip && (clip.duration ?? (clip.scenes || []).reduce((s, x) => s + (x.d || 0), 0));
  const art = typeof courseArt === 'function' ? courseArt(c, 'lg') : '';
  const tramo = r => r.k === 'clip'
    ? `Video${parts > 1 ? ` · parte ${r.part + 1}` : ''}`
    : `${r.n} ${r.n === 1 ? 'ejercicio' : 'ejercicios'}`;
  const icon = r => (r.state === 'done' ? '✓' : r.k === 'clip' ? '▶' : '◆');
  return `<aside class="ls-side ls-l" aria-label="Lección">
      <div class="ls-course">${art}<span>${esEsc(c.name)}${world ? `<small>${esEsc(world)}</small>` : ''}</span></div>
      <h2>${esEsc(l.title)}</h2>
      <p class="ls-meta">${parts > 1 ? `Parte ${n + 1} de ${parts}` : 'Video de la lección'}${dur ? ` · ${esMin(dur)}` : ''}</p>
      <p class="ls-note">Primero la idea, después la fórmula. Míralo con calma: al terminar siguen los ejercicios.</p>
      <ul class="ls-keys"><li><kbd>↓</kbd> seguir</li><li><kbd>↑</kbd> video anterior</li><li><kbd>Enter</kbd> continuar</li></ul>
    </aside>
    <aside class="ls-side ls-r" aria-label="Tu recorrido">
      <p class="ls-eyebrow">Tu recorrido</p>
      <ol class="ls-path">${leccionTramos(queue, at).map(r => `<li class="${r.state}"><i aria-hidden="true">${icon(r)}</i>${tramo(r)}</li>`).join('')}</ol>
      <button class="btn main ls-go" type="button" data-ls-skip>Seguir ↓</button>
    </aside>`;
}

// Lo pinta startLesson (js/app.js) cada vez que muestra un video; el botón hace lo mismo que «Ejercicios ↓».
function leccionLados(root, c, l, queue, at, n, clip) {
  const host = root.querySelector('.ls-sides');
  if (!host) return;
  host.innerHTML = leccionLadosHTML(c, l, queue, at, n, clip);
  const skip = root.querySelector('.clip-skip');
  host.querySelector('[data-ls-skip]').textContent = skip ? skip.textContent : 'Seguir ↓';
  host.querySelector('[data-ls-skip]').onclick = () => skip?.click();
}

// ---- explicación interactiva en computador (spec 2026-11-24-explora-escritorio) ----
// Estado de cada capítulo: fracción hecha y el paso al que se vuelve al tocarlo (null si aún no se ha llegado).
// Con `rango` [desde, hasta] (un tramo del Preicfes) solo se puede ir a los capítulos de ese tramo.
function exploraCapitulos(caps, pasos, hechos, rango) {
  return caps.map((t, c) => {
    const mios = pasos.map((p, k) => (p.cap === c ? k : -1)).filter(k => k >= 0), n = mios.filter(k => hechos[k]).length;
    const llega = mios[0] === 0 || !!hechos[mios[0] - 1];
    const falta = mios.find(k => !hechos[k]);   // a medias, se retoma donde iba
    const dentro = !rango || (mios[0] >= rango[0] && mios[0] <= rango[1]);
    return { t, hecho: n / mios.length, ir: llega && dentro ? falta ?? mios[0] : null };
  });
}
// La escena de una explicación llena el alto del lienzo sin deformarse: se busca el ancho más grande con el que todo lo del
// lienzo (escena, cuenta, frase e idea) cabe. `--xp-w` lo leen css/leccion.css y las escenas.
function exploraEscena(root) {
  const paso = root.querySelector('.xp-step'), lz = root.querySelector('.xp-lienzo'), stage = root.querySelector('.xp-stage');
  if (!paso || !lz || !stage) return;
  const pon = () => {
    const svg = stage.querySelector('.xp-svg'), vb = svg?.viewBox?.baseVal;
    if (!esEscritorio() || !vb?.height) { stage.style.removeProperty('--xp-w'); return; }
    // El alto sale del paso, no del lienzo (que crece con lo que tiene).
    const cs = getComputedStyle(lz), cp = getComputedStyle(paso), y = c => parseFloat(c.paddingTop) + parseFloat(c.paddingBottom), libre = paso.clientHeight - y(cp) - y(cs) - 2, ancho = lz.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (libre < 120 || ancho < 300) return;
    const otros = [...lz.children].filter(e => e !== stage && getComputedStyle(e).position !== 'absolute').reduce((s, e) => s + e.offsetHeight, 0) + parseFloat(cs.rowGap || 0) * 3;
    const tope = Math.min(920, ancho);
    lecBusca(w => { stage.style.setProperty('--xp-w', `${Math.round(w)}px`); return stage.offsetHeight + otros; }, libre, Math.min(320, tope), tope);
  };
  pon();
  if (!root.dataset.ajusta) { root.dataset.ajusta = '1'; new ResizeObserver(pon).observe(paso); }
}
