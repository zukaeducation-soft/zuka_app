// La carcasa de la lección (spec 2026-12-30-interfaz-nueva, «Etapa 3»): una sola cabecera con el avance por segmentos, el
// lienzo con la escena y un pie que no se mueve. La usan la explicación (js/explora.js), los ejercicios (js/app.js), la
// evaluación (js/exam.js) y el gimnasio (js/gimnasio.js). Estilos: css/leccion.css. Pruebas: tests/leccion-nueva.test.js.

// ---- avance ----
// Pura. Los segmentos de una cola (buildQueue): [{ t, cap, ancho, pasos: [k], ex: [i], clips: [n] }].
// Con explicación (`def`), uno por capítulo: sus pasos y los ejercicios que lo practican (def.cortes, js/explora.js). Si los
// ejercicios van todos al final, uno más ancho, «Práctica». Sin explicación, uno por video y uno por ejercicio.
function lecTramos(queue, def) {
  const nuevo = (t, cap = null) => ({ t, cap, ancho: 1, pasos: [], ex: [], clips: [] });
  if (!def) return queue.map(q => (q.k === 'clip' ? { ...nuevo('Video'), clips: [q.n] } : { ...nuevo('Ejercicio'), ex: [q.i] }));
  const caps = def.caps.map((t, k) => ({ ...nuevo(t, k), pasos: def.pasos.map((p, i) => (p.cap === k ? i : -1)).filter(i => i >= 0) }));
  if (!def.cortes) {
    const ex = queue.filter(q => q.k === 'ex').map(q => q.i);
    return ex.length ? [...caps, { ...nuevo('Práctica'), ex, ancho: Math.min(3, Math.max(1.5, ex.length / 3)) }] : caps;
  }
  // Los ejercicios que siguen a la parte n son del último capítulo de esa parte.
  const bordes = [...def.cortes, def.caps.length];
  let cap = 0;
  for (const q of queue) { if (q.k === 'clip') cap = Math.max(0, (bordes[q.n] ?? def.caps.length) - 1); else caps[cap].ex.push(q.i); }
  return caps;
}

// Pura. Cuánto lleva cada segmento (p, de 0 a 1) y cuál es el de ahora. `ahora`: la tarea de la cola que se ve; `paso`, el
// paso de la explicación si se está viendo.
function lecAvance(tramos, { hechos = [], ex, clips, ahora = null, paso = null }) {
  const es = t => (!ahora ? false : ahora.k === 'ex' ? t.ex.includes(ahora.i) : t.pasos.length ? t.pasos.includes(paso) : t.clips.includes(ahora.n));
  return tramos.map(t => {
    const todo = t.pasos.length + t.ex.length + t.clips.length;
    const va = t.pasos.filter(k => hechos[k]).length + t.ex.filter(i => ex.has(i)).length + t.clips.filter(n => clips.has(n)).length;
    return { p: todo ? va / todo : 0, now: es(t) };
  });
}

const lecSegs = tramos => `<div class="lec-segs" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="100">${tramos.map(t => `<i style="flex-grow:${t.ancho || 1}"><b></b></i>`).join('')}</div>`;
function lecPinta(root, avance, tramos) {
  const caja = root.querySelector('.lec-segs');
  if (!caja) return;
  let suma = 0, total = 0;
  avance.forEach((a, k) => {
    const el = caja.children[k], w = tramos?.[k]?.ancho || 1;
    if (!el) return;
    el.className = `${a.p >= 1 ? 'hecho' : ''}${a.now ? ' now' : ''}`;
    el.style.setProperty('--p', a.now ? Math.max(0.12, a.p) : a.p);
    suma += a.p * w; total += w;
  });
  caja.setAttribute('aria-valuenow', Math.round(total ? (suma / total) * 100 : 0));
}

// ---- cabecera ----
// Salir, nombre (en computador), avance y, a la derecha, lo que ponga cada pantalla. `sonido`: con el botón de sonido.
const lecTop = (titulo, medio, der = '', sonido = true) => `<div class="lesson-top">
      <div class="lt-izq"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="lt-nom">${esc(titulo)}</b></div>
      ${medio}
      <div class="lt-der">${der}${sonido ? `<button class="icon-btn lt-snd" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M17 9l5 6M22 9l-5 6"/></svg></button>` : ''}</div>
    </div>`;
// El mismo interruptor de Ajustes (S.sfx). `cambia(on)`: la explicación calla su voz.
function lecSonido(root, cambia) {
  const b = root.querySelector('.lt-snd');
  if (!b) return;
  const pinta = () => {
    const on = S.sfx !== false;
    b.classList.toggle('mute', !on); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', 'Sonido');
  };
  b.onclick = () => { S.sfx = S.sfx === false; save(); pinta(); cambia?.(S.sfx !== false); if (S.sfx !== false) Sfx.tap(); };
  pinta();
}

// ---- pie ----
// La ayuda del ejercicio («Cómo se juega» y «Ver pista») baja al pie, junto a «Comprobar». Se llama después de renderExercise.
function lecPie(root) {
  const foot = root.querySelector('.lesson-foot'), body = root.querySelector('.lesson-body');
  foot.querySelector('.ex-tools')?.remove();
  const t = body.querySelector('.ex-tools');
  if (t) foot.prepend(t);
  root.querySelector('.lesson-foot').classList.toggle('con-ayuda', !!t);
}
const lecPieLimpia = root => { root.querySelector('.lesson-foot .ex-tools')?.remove(); root.querySelector('.lesson-foot').classList.remove('con-ayuda'); };

// Un botón que aparece donde estaba otro («Continuar» sobre «Comprobar», «Repetir» sobre «Saltar») no hace caso al segundo toque
// de un doble toque: espera `ms` desde que se puso.
const lecCalma = (fn, ms = 350) => { const t = Date.now(); return () => { if (Date.now() - t >= ms) fn(); }; };

// Sitio para el aviso de acierto o error: en celular tapa la parte de abajo, así que el ejercicio se puede deslizar para verlo;
// en computador va en la columna del enunciado, que se acorta lo que mide (--fb).
let lecAviso = null;
const lecAvisoSitio = (body, fb, foot) => {
  lecAviso = { body, fb, foot };
  if (esEscritorio()) { body.style.paddingBottom = ''; body.style.setProperty('--fb', `${(fb.querySelector('.fb-txt') || fb).offsetHeight}px`); }
  else body.style.paddingBottom = `${Math.max(0, fb.offsetHeight - foot.offsetHeight) + 24}px`;
};
// Si con el aviso abierto se gira la tableta o cambia la ventana, su sitio se vuelve a medir.
if (typeof addEventListener === 'function') addEventListener('resize', () => { if (lecAviso?.fb.isConnected && lecAviso.fb.classList.contains('show')) lecAvisoSitio(lecAviso.body, lecAviso.fb, lecAviso.foot); });

// ---- la escena llena el lienzo (computador) ----
// Busca el ancho más grande con el que el contenido cabe en el alto libre. `mide(w)` pone el ancho y dice cuánto mide.
// Pura salvo por `mide`.
function lecBusca(mide, libre, min, max) {
  if (mide(max) <= libre) return max;
  let a = min, b = max;
  for (let k = 0; k < 7; k++) { const m = (a + b) / 2; if (mide(m) <= libre) a = m; else b = m; }
  return Math.floor(a);
}
// Escenas de los ejercicios (XG, en SVG): crecen hasta el alto del lienzo. Los juegos de p5 lo hacen en mountSketch (kit.js).
function lecAjusta(area) {
  if (!area || typeof ResizeObserver === 'undefined') return () => {};
  const pon = () => {
    const xg = area.querySelector('.xg');
    if (!xg) return;
    if (!esEscritorio()) { xg.style.removeProperty('--xg-w'); return; }
    const cs = getComputedStyle(area), libre = area.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 14;
    const tope = Math.min(900, area.clientWidth - 48);
    if (libre < 100 || tope < 300) return;
    lecBusca(w => { xg.style.setProperty('--xg-w', `${Math.round(w)}px`); return xg.offsetHeight; }, libre, Math.min(440, tope), tope);
  };
  const ro = new ResizeObserver(pon);
  ro.observe(area);
  pon();
  return () => ro.disconnect();
}

// ---- pantalla final ----
// Pura. Qué se logró: «Ya sabes sumar y restar» si el título es una acción; si no, la lección por su nombre.
const LEC_NO_ACCION = /^(Azar|Lugar|Par|Mar|Taller|Poder|Placer|Mujer|Hogar|Militar|César|Solar|Polar|Lunar|Bipolar|Circular|Molecular|Celular)$/;
function lecLogro(titulo) {
  const corto = String(titulo).split(':')[0].trim(), una = corto.split(' ')[0];
  if (!/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]*(ar|er|ir|ír|arse|erse|irse)$/.test(una) || LEC_NO_ACCION.test(una)) return { h: 'Lección completada', p: titulo };
  const h = `Ya sabes ${corto[0].toLowerCase()}${corto.slice(1)}`;
  return { h, p: corto === titulo ? '' : titulo };
}
// Pura. Qué repasar: los segmentos con más ejercicios fallados (`mal`: posiciones), dos como mucho. `cap` null: no es un capítulo.
function lecRepaso(tramos, mal) {
  const n = t => t.ex.filter(i => mal.has(i)).length;
  if (!mal.size) return [];
  if (!tramos.some(t => t.cap != null && t.ex.length)) return [{ t: null, cap: null, n: mal.size }];
  return tramos.map(t => ({ t: t.t, cap: t.cap, n: n(t) })).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 2);
}
// Lo que sigue al terminar: la lección siguiente del mundo, la evaluación si falta o la que toca en el curso.
function lecSigue(c, l) {
  const u = c.units.find(x => x.lessons.some(y => y.id === l.id));
  if (!u) return null;
  const li = u.lessons.findIndex(x => x.id === l.id), otra = u.lessons.slice(li + 1).find(x => !isDone(x)) || u.lessons.find(x => !isDone(x));
  if (otra) return { l: otra, t: otra.title };
  if (u.exam && S.exams[u.exam.id] == null) return { u, t: 'evaluación del mundo' };
  const toca = currentLesson(c, u.block);
  return toca ? { l: toca, t: toca.title } : null;
}
