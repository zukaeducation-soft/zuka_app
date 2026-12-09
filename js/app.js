// Zuka: estado persistente, navegación por pestañas, ruta de aprendizaje, feed de clips,
// lecciones con vidas/XP/racha y perfil.

const KEY = 'zuka-v1';
const HEART_MS = 20 * 60 * 1000; // una vida cada 20 minutos
const DEFAULTS = () => ({
  name: '', xp: 0, done: {}, exams: {}, watched: {}, likes: {}, saved: {}, course: 'aritmetica',
  streak: 0, maxStreak: 0, days: {}, lastDay: null, hearts: 5, heartsAt: Date.now(), today: { day: null, xp: 0 },
  goal: 30, correct: 0, answered: 0, voice: false, sfx: true, theme: 'system', hideInstall: false, videoQuality: 'auto', videoMuted: false, videoSpeed: 1,
  // Modo revisión: todas las lecciones abiertas y sin perder vidas, para revisar el contenido mientras
  // se construye. Se apaga en Perfil → Ajustes (o aquí, con false, antes de abrirla a estudiantes).
  unlockAll: true,
  tutor: true,   // clase con tutor en las lecciones que tienen guion (js/tutor.js); apagado, la explicación clásica
  tourDone: false,   // recorrido guiado de bienvenida (js/tour.js): ya visto o saltado
  guides: {}, guideAuto: true,   // guías «Cómo se juega» ya vistas, por juego o tipo de ejercicio (js/guia.js)
  tutorias: [],      // asesorías separadas en la pestaña Tutorías (js/tutorias.js)
  cuenta: null,      // última copia de la cuenta y su plan (js/cuenta.js), para abrir sin conexión
  secs: {},          // segundos vistos del video de cada lección
});

let S = (() => {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* almacenamiento no disponible */ }
  return Object.assign(DEFAULTS(), s || {});
})();
// Si el almacenamiento está lleno o cerrado (modo privado), el avance de la sesión no queda: se avisa una vez.
let saveFallo = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { if (!saveFallo) { saveFallo = true; if (typeof toast === 'function') toast('No se pudo guardar tu avance en este dispositivo. Libera espacio o sal del modo privado.'); } }
}

if (cursoMudado()) save();   // quien iba en Álgebra por un tema que ahora es de Aritmética

const $ = (s, r = document) => r.querySelector(s);
const view = $('#view');

// ---- tema claro / oscuro ----
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  // La portada abre en claro; solo va oscura si alguien eligió el tema oscuro.
  const t = S.theme === 'system' ? (darkQuery.matches && !presentacionClara() ? 'dark' : 'light') : S.theme;
  document.documentElement.dataset.theme = t;
  $('meta[name="theme-color"]').content = t === 'dark' ? '#07080f' : '#f4f6fb';
  setGameTheme(t);   // los minijuegos abiertos se repintan con la paleta del tema
}
darkQuery.addEventListener('change', () => S.theme === 'system' && applyTheme());

// ---- instalación (PWA) ----
let installEvt = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installEvt = e;
  if (tab !== 'clips') go(tab);
});
addEventListener('appinstalled', () => {
  installEvt = null;
  toast('¡Zuka quedó instalada!');
  if (tab !== 'clips') go(tab);
});
async function promptInstall() {
  if (!installEvt) return;
  installEvt.prompt();
  await installEvt.userChoice;
  installEvt = null;
  if (tab !== 'clips') go(tab);
}
function installHelp() {
  if (isIOS) return 'En Safari toca <b>Compartir</b> y luego <b>Añadir a pantalla de inicio</b>.';
  return 'Abre el menú del navegador y elige <b>Instalar app</b> o <b>Añadir a pantalla de inicio</b>.';
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js')
    .then(reg => { watchUpdates(reg, navigator.serviceWorker, showUpdateBar); checkOnReturn(reg); })
    .catch(() => {}));
}
// Barra encima del menú inferior: «Actualizar» recarga con la versión nueva; «Más tarde» la
// oculta hasta la próxima vez que se abra la app.
function showUpdateBar(apply, dismiss) {
  if ($('.update-bar')) return;
  const bar = document.createElement('div');
  bar.className = 'update-bar';
  bar.setAttribute('role', 'status');
  bar.innerHTML = `${brainTile()}<div class="ub-text"><b>Hay una versión nueva de Zuka</b><span>Actualiza para tener lo último.</span></div>
    <div class="ub-actions"><button class="btn small main" data-update type="button">Actualizar</button><button class="btn small" data-later type="button">Más tarde</button></div>`;
  $('[data-update]', bar).onclick = () => { $('[data-update]', bar).textContent = 'Actualizando…'; apply(); };
  $('[data-later]', bar).onclick = () => { bar.remove(); dismiss(); };
  document.body.appendChild(bar);
}

// ---- fechas, XP, racha y vidas ----
const dayStr = d => dayKey(d);   // 'AAAA-MM-DD' local, igual que el calendario de actividad (js/ui.js)
const today = () => dayStr(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
const streakNow = () => (S.lastDay === today() || S.lastDay === yesterday() ? S.streak : 0);
const todayXP = () => (S.today.day === today() ? S.today.xp : 0);

function addXP(n) {
  if (S.today.day !== today()) S.today = { day: today(), xp: 0 };
  S.today.xp += n; S.xp += n;
  // XP de cada día, para el calendario de actividad (hoja de racha). Se guardan los 400 días más recientes.
  const days = S.days || (S.days = {});
  days[today()] = (days[today()] || 0) + n;
  const keys = Object.keys(days);
  if (keys.length > 400) keys.sort().slice(0, keys.length - 400).forEach(k => delete days[k]);
  save();
}
function markStreak() {
  if (S.lastDay === today()) return false;
  // La mejor racha anterior se guarda antes de reiniciarla (quien ya usaba la app llega con maxStreak en 0).
  S.maxStreak = Math.max(S.maxStreak || 0, S.streak || 0);
  S.streak = S.lastDay === yesterday() ? S.streak + 1 : 1;
  S.maxStreak = Math.max(S.maxStreak || 0, S.streak);
  S.lastDay = today(); save();
  return true;
}
function syncHearts() {
  if (S.hearts >= 5) { S.heartsAt = Date.now(); return; }
  const n = Math.floor((Date.now() - S.heartsAt) / HEART_MS);
  if (n > 0) { S.hearts = Math.min(5, S.hearts + n); S.heartsAt += n * HEART_MS; save(); }
}
function loseHeart() {
  if (S.unlockAll) return;   // en modo revisión no se pierden vidas
  if (S.hearts >= 5) S.heartsAt = Date.now();
  S.hearts = Math.max(0, S.hearts - 1); save();
}
const minsToHeart = () => Math.max(1, Math.ceil((S.heartsAt + HEART_MS - Date.now()) / 60000));

// ---- cursos ----
// Solo entre los cursos que esta cuenta puede ver (js/cuenta.js): los estudiantes, los habilitados.
const courseById = id => cursosVisibles().find(c => c.id === id) || cursosVisibles()[0];
const lessonsOf = c => c.units.flatMap(u => u.lessons);
const isDone = l => !!S.done[l.id];
// Componentes (c.blocks, curso Preuniversitario UdeA): cada uno se abre por su cuenta, así que la primera lección
// de cada componente está abierta aunque el anterior no se haya terminado.
const blockStart = (c, l) => !!c.blocks && c.units.some((u, i) => u.lessons[0] === l && u.block && (i === 0 || c.units[i - 1].block !== u.block));
function isUnlocked(c, l) {
  if (S.unlockAll) return true;   // modo revisión: todo abierto
  const ls = lessonsOf(c), i = ls.indexOf(l);
  return i <= 0 || blockStart(c, l) || isDone(l) || isDone(ls[i - 1]);
}
function findLesson(id) {
  for (const c of COURSES) for (const l of lessonsOf(c)) if (l.id === id) return { c, l };
}
// clipsOf y buildQueue (orden de videos y ejercicios) viven en content.js.
const clipSecs = l => clipsOf(l).reduce((t, c) => t + (c.duration ?? c.scenes.reduce((s, x) => s + x.d, 0)), 0);

// ---- navegación ----
let tab = 'learn', cleanup = null;
// Cierra la clase abierta (pide confirmación si hay progreso); null cuando no hay clase.
let lessonClose = null;
function go(t) {
  if (['tienda', 'tutorias'].includes(t) && cuentaDeColegio()) t = 'home';   // un estudiante de colegio no compra ni separa asesorías
  if (t === 'home' && typeof panelGestor === 'function' && panelGestor()) t = 'portal';   // el Inicio del gestor es su panel de gestión
  if (t === 'portal' && !portalPuede()) t = 'home';
  if (t !== 'portal') portalVe(false);
  cleanup?.(); cleanup = null;
  tab = t;
  document.body.dataset.tab = t;
  // La vista de un curso ('learn') no tiene botón propio: se marca «Mis cursos» (spec 2026-11-19-inicio-mis-cursos).
  document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === (t === 'learn' || t === 'gym' ? 'cursos' : t)));
  renderTop();
  ({ home: renderHome, cursos: renderMyCourses, learn: renderLearn, gym: renderGym, clips: renderClips, tienda: renderTienda, portal: renderPortal, tutorias: renderTutorias, profile: renderProfile })[t]();
}

// Números largos de la barra de arriba: 12450 → «12.4 k», para que quepa el nombre del curso.
const shortNum = n => (n >= 10000 ? `${Math.floor(n / 100) / 10} k` : String(n));
function renderTop() {
  syncHearts();
  document.body.classList.toggle('de-colegio', cuentaDeColegio()); portalMarca();
  // Solo racha y experiencia, más grandes; sin la marca ni las vidas (las vidas se ven dentro de la lección).
  // Pedido del 2026-11-19: la app ocupa la pantalla de arriba abajo (spec 2026-11-19-pantalla-completa).
  $('#topbar').innerHTML = `<button class="tb-logo-d" type="button" data-home aria-label="Ir al inicio">${zukaWord()}</button>
    <div class="tb-stats">
      <button class="tb-stat streak${S.lastDay === today() ? ' lit' : ''}" data-streak aria-label="Racha: ${streakNow()} ${streakNow() === 1 ? 'día' : 'días'}. Ver tu actividad">${ICON.flame}<b>${streakNow()}</b></button>
      <span class="tb-stat xp" title="Experiencia: ${S.xp} XP">${ICON.bolt}<b>${shortNum(S.xp)}</b></span>
    </div>`;
  $('#topbar [data-streak]').onclick = openStreakSheet;
  $('#topbar [data-home]').onclick = () => { profileSub = null; go('home'); };   // logo del menú de escritorio (css/escritorio.css)
  menuLateral();
}
// Menú lateral del computador (pedido del 2026-11-30): «Administrar» es una opción más, bajo Tienda, y solo la ve el
// administrador; abajo va el perfil con el nombre y sus iniciales. La racha y los XP van arriba (dentro de un curso) y en el
// Inicio. En el celular el menú de abajo no cambia.
function menuLateral() {
  const ad = $('#tabbar [data-admin]');
  if (ad) {
    ad.hidden = !cuentaEsAdmin();
    if (!ad.querySelector('svg')) ad.insertAdjacentHTML('afterbegin', ICON.gear);
  }
  const nom = $('#tabbar .yo-nom'), ini = $('#tabbar .yo-ini');
  if (!nom || !ini) return;
  const quien = (S.name || (typeof Cuenta !== 'undefined' && Cuenta.perfil?.nombre) || '').trim();
  nom.textContent = quien || 'Tu perfil';
  const letras = inicialesDe(quien);
  if (letras) ini.textContent = letras; else ini.innerHTML = ICON.user;
}
// Iniciales de un nombre (una o dos letras). Pura.
const inicialesDe = n => (n || '').trim().split(/\s+/).slice(0, 2).map(x => [...x][0] || '').join('').toUpperCase();

// ---- hojas inferiores ----
// La hoja es un diálogo modal (spec 2026-11-18-foco-y-teclado): lleva el foco adentro, Tab da la vuelta sin salirse,
// Escape la cierra, lo de atrás queda inerte (ni Tab ni el lector de pantalla lo alcanzan) y al cerrar el foco vuelve
// a quien la abrió. sheetOpener se recuerda solo al abrir: una hoja que reemplaza a otra no lo pisa. sheetIsOpen se pone
// en el acto (la clase 'open' llega un cuadro después, para la animación). Cerrada, la hoja misma queda inerte.
let sheetOpener = null, sheetIsOpen = false, sheetInerted = [];
const SHEET_BEHIND = ['#topbar', '#view', '#tabbar', '#overlay', '#auth', '#tienda', '#lector'];
const sheetFocusables = card => [...card.querySelectorAll(FOCUSABLE)].filter(x => x.offsetParent !== null || x === document.activeElement);
function sheetKey(e) {
  const card = $('#sheet .sheet-card');
  // Un diálogo, la guía o el recorrido encima de la hoja manejan sus propias teclas.
  if (!sheetIsOpen || !card || dialogOpen() || $('.guide-card, .tour-tip')) return;
  // Ninguna tecla sigue a la lección de atrás (allá Enter comprueba y las flechas cambian de ejercicio).
  e.stopPropagation();
  if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
  if (e.key !== 'Tab') return;
  const fs = sheetFocusables(card);
  const to = trapIndex(e.shiftKey, fs.indexOf(document.activeElement), fs.length);
  if (to === -2) { e.preventDefault(); card.focus({ preventScroll: true }); }
  else if (to >= 0) { e.preventDefault(); fs[to].focus({ preventScroll: true }); }
}
function openSheet(html, bind) {
  const sh = $('#sheet');
  if (!sheetIsOpen) {
    sheetOpener = document.activeElement;
    // Solo se vuelve inerte lo que no lo estaba, y al cerrar solo eso se devuelve.
    sheetInerted = SHEET_BEHIND.map(s => $(s)).filter(el => el && !el.inert);
    sheetInerted.forEach(el => { el.inert = true; });
  }
  sheetIsOpen = true;
  sh.inert = false;
  sh.innerHTML = `<div class="sheet-bg"></div><div class="sheet-card" role="dialog" aria-modal="true" tabindex="-1"><div class="grabber"></div>${html}</div>`;
  const card = $('.sheet-card', sh), title = card.querySelector('h1, h2, h3');
  if (title) { title.id ||= 'sheet-title'; card.setAttribute('aria-labelledby', title.id); } else card.setAttribute('aria-label', 'Hoja');
  requestAnimationFrame(() => { if (sheetIsOpen) sh.classList.add('open'); });
  sh.querySelector('.sheet-bg').onclick = () => closeSheet();
  document.removeEventListener('keydown', sheetKey, true);
  document.addEventListener('keydown', sheetKey, true);
  bind?.(sh);
  // El foco entra a la hoja: a su primer botón o enlace visible, o a la tarjeta si no tiene ninguno.
  (sheetFocusables(card)[0] || card).focus({ preventScroll: true });
}
// restore = false cuando la hoja da paso a otra vista (una lección, un examen): el foco no vuelve al mapa de atrás.
function closeSheet(restore = true) {
  const sh = $('#sheet');
  if (!sheetIsOpen) return;
  sheetIsOpen = false;
  sh.classList.remove('open');
  sh.inert = true;   // cerrada no se alcanza con Tab aunque siga en la página
  sheetInerted.forEach(el => { el.inert = false; });
  sheetInerted = [];
  document.removeEventListener('keydown', sheetKey, true);
  const back = sheetOpener; sheetOpener = null;
  if (restore && back && back.isConnected && !sh.contains(back)) back.focus({ preventScroll: true });
}

function openCoursePicker() {
  openSheet(`<h3 class="sheet-title">Elige un curso</h3><div class="course-list">${cursosVisibles().map(c => {
    const ls = lessonsOf(c), d = ls.filter(isDone).length;
    return `<button class="course-row${c.id === S.course ? ' on' : ''}" data-id="${c.id}" style="--c:${c.color}">
      ${courseArt(c, 'lg')}
      <span class="cr-body"><span class="eyebrow">${cursoBorrador(c) ? 'Borrador · ' : ''}${esc(c.level)} · ${ls.length} lecciones</span><b>${esc(c.name)}</b>
      <span class="mini-bar"><i style="width:${(d / ls.length) * 100}%"></i></span></span>
      ${d === ls.length ? `<span class="cr-done">${ICON.check}</span>` : ''}</button>`;
  }).join('')}</div>`, sh => sh.querySelectorAll('.course-row').forEach(b => b.onclick = () => {
    S.course = b.dataset.id; openWorld = null; openBlock = null; save(); closeSheet(false); go('learn'); view.scrollTop = 0;
  }));
}

// Hoja de racha = actividad: el mes en una cuadrícula con los días con actividad (S.days y la racha viva),
// flechas para ver meses anteriores y tres fichas (racha, XP de hoy, racha máxima).
function openStreakSheet() {
  const n = streakNow(), lit = S.lastDay === today(), now = new Date();
  const active = new Set([...Object.keys(S.days || {}), ...streakDays(S.lastDay, n, now)]);
  let off = 0;   // meses hacia atrás: 0 es el actual, −11 el más viejo que se muestra
  const cal = () => {
    const d = new Date(now.getFullYear(), now.getMonth() + off, 1);
    return `<div class="act-nav">
        <button class="icon-btn" data-month="-1" aria-label="Mes anterior"${off > -11 ? '' : ' disabled'}>${ICON.back}</button>
        <b>${d.toLocaleDateString('es', { month: 'long', year: 'numeric' })}</b>
        <button class="icon-btn" data-month="1" aria-label="Mes siguiente"${off ? '' : ' disabled'}>${ICON.right}</button></div>
      <ol class="act-grid" aria-label="Días con actividad">${[...'LMXJVSD'].map(l => `<li class="act-dow" aria-hidden="true">${l}</li>`).join('')}${
        monthGrid(d.getFullYear(), d.getMonth(), active, now).map(c =>
          `<li class="${c.out ? 'out' : ''}${c.lit ? ' lit' : ''}${c.today ? ' today' : ''}"${c.lit ? ` aria-label="${c.d}, con actividad"` : c.today ? ` aria-label="${c.d}, hoy"` : ''}><span>${c.d}</span></li>`).join('')}</ol>`;
  };
  openSheet(`<div class="act-sheet">
    <h3 class="sheet-title">Actividad</h3>
    <p class="muted">${lit ? '¡Hoy ya sumaste! Vuelve mañana para seguir tu racha.' : n ? 'Completa una lección hoy para no perder tu racha.' : 'Completa una lección para empezar tu racha.'}</p>
    <div class="act-cal">${cal()}</div>
    <div class="act-tiles">
      <p class="fire${lit ? ' lit' : ''}">${ICON.flame}<b>${n}</b><span>${n === 1 ? 'Día de racha' : 'Días de racha'}</span></p>
      <p class="gold">${ICON.bolt}<b>${todayXP()}</b><span>XP hoy</span></p>
      <p class="brand">${ICON.trophy}<b>${Math.max(S.maxStreak || 0, n)}</b><span>Racha máxima</span></p>
    </div>
  </div>`, sh => {
    const box = $('.act-cal', sh);
    box.onclick = e => {
      const b = e.target.closest('[data-month]');
      if (!b || b.disabled) return;
      off = Math.max(-11, Math.min(0, off + +b.dataset.month));
      box.innerHTML = cal();
      ($(`[data-month="${b.dataset.month}"]:not(:disabled)`, box) || $('[data-month]:not(:disabled)', box))?.focus();   // en el tope, a la otra flecha
    };
  });
}

// Hoja de inicio de una lección (rediseño del 2026-11-30): la lámina del mundo con el plato del nivel encima, en el color del
// mundo; qué se va a hacer (entender, practicar, cuánto tarda) y el botón. Sin el color del curso.
function lessonPlan(l) {
  const xp = typeof EXPLORA !== 'undefined' && EXPLORA[l.id];
  const pasos = xp ? xp.pasos.length : 0, secs = clipSecs(l);
  const entiende = xp ? `Explicación interactiva de ${pasos} ${pasos === 1 ? 'paso' : 'pasos'}`
    : secs >= 90 ? `Video de ${Math.round(secs / 60)} min` : `Video corto de ${secs} s`;
  const mins = Math.max(3, Math.round(((xp ? pasos * 18 : secs) + l.ex.length * 50) / 60));
  return { entiende, mins };
}
function openLessonSheet(c, l) {
  if (planMotivo(l.id)) return openBloqueo(l.id);   // candado por plan (js/cuenta.js)
  const locked = !isUnlocked(c, l), done = isDone(l);
  clipsOf(l).forEach(k => k.bunny && cuentaVideoBase(k.bunny).catch(() => {}));   // adelanta el enlace del video
  const ui = c.units.findIndex(u => u.lessons.includes(l)), u = c.units[ui], li = u ? u.lessons.indexOf(l) : 0;
  const w = (u && WORLDS[u.world]) || {}, { entiende, mins } = lessonPlan(l), next = u?.lessons[li + 1];
  const st = locked ? 'locked' : done ? 'done' : 'current';
  const cara = st === 'done' ? ICON.check : st === 'locked' ? ICON.lock : `<b class="node-n">${li + 1}</b>`;
  openSheet(`<div class="ls ls-leccion" style="--c:${u ? mundoColor(c, ui) : c.color}">
    ${w.art ? `<div class="ls-banda" aria-hidden="true"><span class="world-art">${w.art}</span></div>` : ''}
    <div class="ls-cab"><span class="node ls-plato ${st}" aria-hidden="true">${plato(cara)}</span>
      <div><p class="eyebrow">${u ? `Nivel ${worldNo(c, ui)}-${li + 1} · ${esc(w.name || u.title)}` : esc(c.name)}</p>
      <h3>${esc(l.title)}</h3></div></div>
    ${done ? `<p class="ls-hecha">${ICON.check} Ya la completaste. Repasarla también suma.</p>` : ''}
    <ul class="ls-pasos">
      <li><i>${ICON.clips}</i><span><b>Primero entiendes</b><small>${entiende}</small></span></li>
      <li><i>${ICON.target}</i><span><b>Luego practicas</b><small>${l.ex.length} ejercicios, cada uno con su pista</small></span></li>
      <li><i>${ICON.clock}</i><span><b>Cerca de ${mins} min</b><small>Sin reloj: vas a tu ritmo</small></span></li>
    </ul>
    ${locked
      ? '<p class="muted">Completa la lección anterior para desbloquear esta.</p><button class="btn" disabled>Bloqueada</button>'
      : `<button class="btn" data-go>${done ? 'Repasar · +5 XP' : 'Empezar · +10 XP'}</button>`}
    ${next && !locked ? `<p class="ls-luego">Después: ${esc(next.title)}</p>` : ''}
  </div>`, sh => sh.querySelector('[data-go]')?.addEventListener('click', () => { closeSheet(false); startLesson(c, l); }));
}

// Jefe final de un mundo (unit.boss): una batalla que usa todo lo del mundo. Se abre al terminar sus lecciones.
const bossUnlocked = u => S.unlockAll || u.lessons.every(isDone);
function openBossSheet(c, u) {
  if (planMotivo(u.boss.id)) return openBloqueo(u.boss.id);
  const b = u.boss, open = bossUnlocked(u);
  openSheet(`<div class="ls" style="--c:${mundoColor(c, c.units.indexOf(u))}">
    <p class="eyebrow">Jefe final · ${esc((WORLDS[u.world] || {}).name || u.title)}</p><h3>${esc(b.title)}</h3>
    <p class="ls-meta"><span>${ICON.crown} Batalla por turnos</span><span>${ICON.clock} Sin reloj: se gana pensando</span></p>
    ${open
      ? `<button class="btn" data-go>${isDone(b) ? 'Volver a pelear · +5 XP' : 'Pelear · +10 XP'}</button>`
      : '<p class="muted">Completa las lecciones de este mundo para enfrentar al jefe.</p><button class="btn" disabled>Bloqueado</button>'}
  </div>`, sh => sh.querySelector('[data-go]')?.addEventListener('click', () => { closeSheet(false); startLesson(c, b); }));
}

// ---- pestaña Aprender ----
const OFFSETS = [0, 52, 78, 52, 0, -52, -78, -52];
const PATH_STEP = 196;   // alto de cada fila de nivel (igual a .node-wrap en styles.css)
const W_OFFSETS = [0, 62, 0, -62];   // zigzag del camino de mundos
const WORLD_STEP = 236;  // alto de cada fila de mundo (igual a .wnode-wrap; el botón mide 128 px)
let openWorld = null;    // { course, i }: mundo abierto en la pestaña Aprender (null = mapa de mundos)
// Cursos con componentes (c.blocks, Preuniversitario UdeA): al entrar se elige primero el componente y luego se ven solo
// sus mundos. openBlock = { course, id } es el componente abierto; null = la pantalla para elegirlo.
let openBlock = null;
// Número del mundo para mostrar: dentro de su componente (el primer mundo de Lectura es el 1); sin componentes, el de siempre.
const worldNo = (c, ui) => (c.blocks ? c.units.slice(0, ui + 1).filter(u => u.block === c.units[ui].block).length : ui + 1);
function worldInfo(c, u) {
  const wDone = u.lessons.filter(isDone).length;
  return { w: WORLDS[u.world] || { name: u.title, art: '' }, wDone, all: wDone === u.lessons.length,
    closed: u.lessons.every(l => !isUnlocked(c, l) || !!planMotivo(l.id)) };
}
// Lección que toca: la primera sin terminar. En un curso con componentes, la del componente que se estudió por
// última vez (S.lastLesson), para que quien va por Lectura no vea «Sigue aquí» en Razonamiento.
const blockOf = (c, l) => c.units.find(u => u.lessons.includes(l))?.block;
function currentLesson(c, block) {
  const ls = lessonsOf(c);
  if (block) return ls.find(l => !isDone(l) && blockOf(c, l) === block);   // la que toca dentro de un componente
  if (c.blocks) {
    const last = ls.find(l => l.id === S.lastLesson), b = last && blockOf(c, last);
    const inBlock = b && ls.find(l => !isDone(l) && blockOf(c, l) === b);
    if (inBlock) return inBlock;
  }
  return ls.find(l => !isDone(l));
}
// Pantalla de entrada de un curso con componentes: la portada del curso y una tarjeta por componente, con sus mundos,
// sus lecciones, el avance y la lección que sigue. Tocar una tarjeta abre los mundos de ese componente.
// Mundos de un curso que aún no están escritos (c.soon): salen debajo del mapa de su componente con sus lecciones, sin abrirse.
const soonOf = (c, block) => (c.soon || []).filter(u => !block || u.block === block.id);
function soonHTML(c, block) {
  const l = soonOf(c, block), n0 = c.units.filter(u => !block || u.block === block.id).length;
  return !l.length ? '' : `<section class="soon"><h2>En preparación</h2><p>Los mundos que siguen en este componente.</p><ol>${l.map((u, i) =>
    `<li><small>${u.antes ? `Base, antes de ${esc(u.antes)}` : `Mundo ${n0 + l.slice(0, i + 1).filter(x => !x.antes).length}`} · ${esc(u.area)}</small><b>${esc(u.title)}</b><span>${u.lessons.map(esc).join(' · ')}</span></li>`).join('')}</ol></section>`;
}
// Cada componente es una fila compacta (figura, nombre, avance) que se despliega al tocarla: adentro, lo que sigue,
// «Ver mundos» y sus mundos. Solo hay una abierta; al entrar, la del componente donde se iba (compAbre la recuerda).
let compAbre = null;
function renderComponents(c) {
  const ls = lessonsOf(c), doneN = ls.filter(isDone).length;
  const lastL = ls.find(l => l.id === S.lastLesson), last = lastL && blockOf(c, lastL), cur = currentLesson(c);
  if (compAbre?.course !== c.id) compAbre = { course: c.id, id: last || (cur && blockOf(c, cur)) || c.blocks[0].id };
  view.innerHTML = `<div class="learn cv" style="--c:${c.color}">
    <div class="cv-side">${courseHeadHTML(c)}
    ${cur ? continueCardHTML(c, cur, ls.filter(l => blockOf(c, l) === blockOf(c, cur))) : ''}${accesoAvisoHTML(c)}</div>
    <div class="cv-main">${diagIcfHTML(c)}<h2 class="comp-title">Elige un componente</h2>
    <div class="comp-list">${c.blocks.map((b, k) => {
      const bl = ls.filter(l => blockOf(c, l) === b.id), d = bl.filter(isDone).length, nw = c.units.filter(u => u.block === b.id).length;
      const nxt = currentLesson(c, b.id), here = b.id === last, abre = b.id === compAbre.id, pronto = soonOf(c, b).length;
      return `<article class="comp-card${here ? ' here' : ''}${abre ? ' abre' : ''}" style="--c:${blockTinta(c, b)}">
        <button class="comp-open" data-comp="${b.id}" type="button" aria-expanded="${abre}" aria-controls="comp-p-${b.id}"
          aria-label="Componente ${k + 1}: ${esc(b.name)}. ${nw} ${nw === 1 ? 'mundo' : 'mundos'}, ${d} de ${bl.length} lecciones${here ? ', aquí ibas' : ''}">
          <span class="comp-esc" aria-hidden="true"><span class="comp-plato"><i class="pl-lado"></i><span class="pl-cara"></span></span>${blockArt(c, b) || `<span class="comp-n">${k + 1}</span>`}</span>
          <span class="comp-body"><b>${esc(b.name)}</b><span class="comp-desc">${esc(b.desc)}</span>
            <span class="comp-prog"><span class="mini-bar"><i style="width:${(d / bl.length) * 100}%"></i></span><small>${d}/${bl.length}</small></span></span>
          <span class="comp-flecha" aria-hidden="true">${ICON.down}</span></button>
        <div class="comp-panel" id="comp-p-${b.id}"><div class="comp-in">
          <div class="comp-go"><span class="comp-next"><small>${nw} ${nw === 1 ? 'mundo' : 'mundos'} · ${bl.length} lecciones${pronto ? ` · ${pronto} en preparación` : ''}${here ? ' · aquí ibas' : ''}</small>${nxt ? `${d ? 'Sigue' : 'Empieza'}: ${esc(nxt.title)}` : pronto ? 'Al día con lo publicado' : 'Componente completado'}</span>
            <button class="comp-entrar" data-block="${b.id}" type="button">Ver mundos ${ICON.right}</button></div>
          ${compMundosHTML(c, b)}
          ${libroBloqueHTML(b, true)}</div></div></article>`;
    }).join('')}</div>
    ${doneN === ls.length && !soonOf(c).length ? `<div class="course-done">${ICON.star}<div><b>¡Curso completado!</b><p>Repasa cualquier lección o prueba otro curso.</p></div></div>` : ''}
    ${simIcfHTML(c)}</div>
    ${gymFabHTML(c, courseLevelUi(c, null, { done: S.done, last: S.lastLesson }))}
  </div>`;
  view.querySelectorAll('[data-comp]').forEach(b => b.onclick = () => {   // se despliega aquí mismo; tocar la abierta la cierra
    compAbre = { course: c.id, id: compAbre.id === b.dataset.comp ? '' : b.dataset.comp };
    view.querySelectorAll('.comp-card').forEach(card => {
      const h = $('.comp-open', card), on = h.dataset.comp === compAbre.id;
      card.classList.toggle('abre', on); h.setAttribute('aria-expanded', on);
    });
  });
  view.querySelectorAll('[data-block]').forEach(b => b.onclick = () => {
    openBlock = { course: c.id, id: b.dataset.block }; renderLearn(); $('[data-back]', view)?.focus({ preventScroll: true });
  });
  view.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => {   // un mundo se abre de una vez
    const i = +b.dataset.cm;
    openBlock = { course: c.id, id: c.units[i].block }; openWorld = { course: c.id, i }; renderLearn(); $('[data-back]', view)?.focus({ preventScroll: true });
  });
  $('[data-continue]', view)?.addEventListener('click', () => startLesson(c, cur));
  bindCourseHead(); bindAccesoAviso(); bindGymFab(c); bindLibros(view); simIcfBind(view); diagIcfBind(view);
  view.scrollTop = 0;
}
function renderLearn() {
  const c = courseById(S.course);
  enroll(c.id);   // el curso que se ve queda en Mis cursos (recorrido, canje, ?tab=learn…)
  if (openWorld?.course === c.id && c.units[openWorld.i]) return renderWorld(c, openWorld.i);
  openWorld = null;
  if (c.blocks && openBlock?.course !== c.id) return renderComponents(c);
  // Con componentes, todo lo de esta vista (avance, «Sigue aquí», mapa) es solo del componente abierto.
  const block = c.blocks ? c.blocks.find(b => b.id === openBlock.id) || c.blocks[0] : null, bn = block ? c.blocks.indexOf(block) + 1 : 0;
  const ls = block ? lessonsOf(c).filter(l => blockOf(c, l) === block.id) : lessonsOf(c), doneN = ls.filter(isDone).length;
  const idx = c.units.map((u, i) => (!block || u.block === block.id ? i : -1)).filter(i => i >= 0);
  const cur = block ? currentLesson(c, block.id) : currentLesson(c);
  view.innerHTML = `<div class="learn cv" style="--c:${c.color}">
    <div class="cv-side">${block ? `<button class="world-back" data-back>${ICON.back}<span>Componentes</span></button>` : ''}
    ${courseHeadHTML(c, block)}
    ${cur ? continueCardHTML(c, cur, ls) : ''}${accesoAvisoHTML(c)}</div>
    <div class="cv-main">
    ${installEvt && !S.hideInstall ? `<section class="install-banner">
      <img src="icons/zuka-color-192.png" alt="" width="44" height="44">
      <div><b>Instala Zuka</b><p>Ábrela como app, incluso sin conexión.</p></div>
      <button class="btn brand sm" data-install>Instalar</button>
      <button class="icon-btn" data-hide-install aria-label="Ocultar">${ICON.x}</button>
    </section>` : ''}
    ${typeof libroBloqueHTML === 'function' ? libroBloqueHTML(block) : ''}
    <h2 class="dk cv-title">${block ? 'Mundos del componente' : 'Mundos del curso'}</h2>
    <div class="world-map" role="list">
      <svg class="trail" width="1" height="1" overflow="visible" aria-hidden="true"><path d="${worldTrail(idx.map((_, k) => W_OFFSETS[k % W_OFFSETS.length]), WORLD_STEP, 64)}"/></svg>
      ${idx.map((ui, k) => {
        const u = c.units[ui], { w, wDone, all, closed } = worldInfo(c, u), here = !!cur && u.lessons.includes(cur);
        return `<div class="wnode-wrap${closed ? ' closed' : ''}${all ? ' complete' : ''}" role="listitem" style="--x:${W_OFFSETS[k % W_OFFSETS.length]}px;--c:${mundoColor(c, ui)}">
          ${here ? '<span class="start-bubble" aria-hidden="true">AQUÍ VAS</span>' : ''}
          <button class="wnode${here ? ' current' : ''}" data-world="${ui}" style="--p:${wDone / u.lessons.length}"
            aria-label="Mundo ${worldNo(c, ui)}: ${esc(w.name)}, ${wDone} de ${u.lessons.length} niveles${here ? ', aquí vas' : ''}">
            <span class="wnode-art">${w.art}</span>
            ${all ? `<span class="wnode-badge">${ICON.star}</span>` : closed ? `<span class="wnode-badge">${ICON.lock}</span>` : ''}
          </button>
          <span class="wnode-label" aria-hidden="true"><small>Mundo ${worldNo(c, ui)} · ${wDone}/${u.lessons.length}</small>${esc(w.name)}</span>
          <span class="dk mini-bar" aria-hidden="true"><i style="width:${(wDone / u.lessons.length) * 100}%"></i></span></div>`;
      }).join('')}
    </div>
    ${soonHTML(c, block)}${typeof gvaPruebasHTML === 'function' ? gvaPruebasHTML(c) : ''}${typeof cursoPruebasHTML === 'function' ? cursoPruebasHTML(c) : ''}
    ${cur ? '' : block ? `<div class="course-done">${ICON.star}<div><b>${soonOf(c, block).length ? 'Vas al día: terminaste los mundos publicados' : '¡Componente completado!'}</b><p>Repasa cualquier lección o vuelve a los componentes.</p></div></div>`
      : `<div class="course-done">${ICON.star}<div><b>¡Curso completado!</b><p>Repasa cualquier lección o prueba otro curso.</p></div></div>`}</div>
    ${gymFabHTML(c, courseLevelUi(c, block, { done: S.done, last: S.lastLesson }))}
  </div>`;
  view.querySelectorAll('.wnode').forEach(b => b.onclick = () => {
    openWorld = { course: c.id, i: +b.dataset.world }; renderLearn(); $('[data-back]', view).focus({ preventScroll: true });
  });
  $('[data-continue]', view)?.addEventListener('click', () => startLesson(c, cur));
  $('[data-back]', view)?.addEventListener('click', () => {
    openBlock = null; renderLearn();
    const card = view.querySelector(`[data-block="${block.id}"]`);
    card?.scrollIntoView({ block: 'center' }); card?.focus({ preventScroll: true });
  });
  $('[data-install]', view)?.addEventListener('click', promptInstall);
  $('[data-hide-install]', view)?.addEventListener('click', () => { S.hideInstall = true; save(); renderLearn(); });
  bindCourseHead(); bindAccesoAviso(); bindGymFab(c); bindLibros(view); if (typeof gvaPruebasBind === 'function') gvaPruebasBind(view, c); if (typeof cursoPruebasBind === 'function') cursoPruebasBind(view, c);
  view.scrollTop = 0;   // arriba queda «Sigue aquí»; el mapa de mundos está debajo
}

// Color de cada mundo (pedido del 2026-11-30): el del curso sirve para reconocer el curso; cada mundo lleva el suyo, que tiñe
// su lámina, su tarjeta y los platos de sus lecciones. Se turnan por el número del mundo en su componente, así dos vecinos
// nunca se parecen.
const MUNDO_TINTAS = ['#00c9ef', '#78e600', '#2079ff', '#00c990', '#5aa0ff', '#3fd46a', '#00d2c0', '#2b8cff'];   // la gama de la identidad de Zuka
const mundoColor = (c, ui) => MUNDO_TINTAS[(Math.max(1, worldNo(c, ui)) - 1) % MUNDO_TINTAS.length];
// Plato en 3D de un nivel: canto (debajo) y cara con el ícono.
const plato = x => `<i class="pl-lado" aria-hidden="true"></i><span class="pl-cara">${x}</span>`;

// Vista de un mundo: su tarjeta y el camino de sus niveles (lecciones).
// Los PDF de resumen no van a GitHub y pueden no estar publicados todavía (QA de lanzamiento 2026-12-01): si el servidor
// responde que no está, el enlace se cambia por un aviso en vez de llevar a una página de error. Sin conexión no se juzga.
async function resumenRevisa(a) {
  let r;
  try { r = await fetch(a.href, { method: 'HEAD', cache: 'no-store' }); } catch (e) { return; }
  if (r.ok || !a.isConnected) return;
  a.removeAttribute('href'); a.removeAttribute('download'); a.setAttribute('aria-disabled', 'true'); a.classList.add('locked');
  const small = a.querySelector('small');
  if (small) small.textContent = 'PDF con la teoría, gráficas y un taller de 10 ejercicios · en preparación';
}
function renderWorld(c, ui) {
  const u = c.units[ui], cur = currentLesson(c, u.block);   // la que toca en el componente de este mundo
  const { w, wDone, all, closed } = worldInfo(c, u);
  // El jefe final y la evaluación del mundo (si tiene) son nodos más al final del camino; no cuentan como lecciones.
  const xs = [...u.lessons, ...(u.boss ? [u.boss] : []), ...(u.exam ? [u.exam] : [])].map((_, i) => OFFSETS[i % OFFSETS.length]);
  view.innerHTML = `<div class="learn cv-world" style="--c:${mundoColor(c, ui)}">
    <button class="world-back" data-back>${ICON.back}<span>Mundos</span></button>
    <section class="world${closed ? ' closed' : ''}${all ? ' complete' : ''}">
      <header class="world-card">
        <div class="world-art">${w.art}
          <span class="world-tag">Mundo ${worldNo(c, ui)}</span>
          <span class="world-prog" aria-label="${wDone} de ${u.lessons.length} completadas">${all ? ICON.star : closed ? ICON.lock : ''}${wDone}/${u.lessons.length}</span></div>
        <div class="world-body"><h2>${esc(w.name)}</h2><p>${esc(u.title)}</p>
          <p class="world-stats"><span>${ICON.clips} ${u.lessons.length} lecciones</span><span>${ICON.target} ${u.lessons.reduce((t, l) => t + l.ex.length, 0)} ejercicios</span></p></div>
      </header>
      <div class="path">
        <svg class="trail" width="1" height="1" overflow="visible" aria-hidden="true"><path d="${worldTrail(xs, PATH_STEP)}"/></svg>
        ${u.lessons.map((l, li) => {
        // 'open': desbloqueada pero no es la siguiente (en modo revisión, todas las demás).
        const st = planMotivo(l.id) ? 'locked plan' : isDone(l) ? 'done' : l === cur ? 'current' : isUnlocked(c, l) ? 'open' : 'locked';
        const icon = st === 'done' ? ICON.check : st.startsWith('locked') ? ICON.lock : `<b class="node-n">${li + 1}</b>`;
        return `<div class="node-wrap" style="--x:${xs[li]}px">
          ${st === 'current' ? '<span class="start-bubble">EMPIEZA</span>' : ''}
          <button class="node ${st}" data-id="${l.id}" aria-label="Nivel ${worldNo(c, ui)}-${li + 1}: ${esc(l.title)}">${plato(icon)}</button>
          <span class="node-label"><small>Nivel ${worldNo(c, ui)}-${li + 1}</small>${esc(l.title)}${dkLeccionHTML(l)}</span></div>`;
      }).join('')}
        ${u.boss ? (() => {
          const st = planMotivo(u.boss.id) ? 'locked' : isDone(u.boss) ? 'done' : bossUnlocked(u) ? 'open' : 'locked';
          return `<div class="node-wrap" style="--x:${xs[u.lessons.length]}px">
          ${st === 'open' && u.lessons.every(isDone) ? '<span class="start-bubble">JEFE FINAL</span>' : ''}
          <button class="node boss ${st}" data-boss aria-label="Jefe final del mundo ${worldNo(c, ui)}: ${esc(u.boss.title)}">${plato(st === 'locked' ? ICON.lock : ICON.crown)}</button>
          <span class="node-label"><small>Jefe final</small>${esc(u.boss.title)}</span></div>`;
        })() : ''}
        ${u.exam ? (() => {
          const best = S.exams[u.exam.id]?.best, st = planMotivo(u.exam.id) ? 'locked' : best != null ? 'done' : examUnlocked(u) ? 'open' : 'locked';
          return `<div class="node-wrap" style="--x:${xs[xs.length - 1]}px">
          ${st === 'open' && u.lessons.every(isDone) ? '<span class="start-bubble">EVALÚATE</span>' : ''}
          <button class="node exam ${st}" data-exam aria-label="Evaluación del mundo ${worldNo(c, ui)}${best != null ? `, mejor resultado ${best}%` : ''}">${plato(st === 'locked' ? ICON.lock : ICON.trophy)}</button>
          <span class="node-label"><small>Evaluación · ${u.exam.minutes} min</small>${best != null ? `Mejor resultado: ${best}%` : 'Pon a prueba el mundo'}</span></div>`;
        })() : ''}</div></section>
    ${(u.labs || []).map(l => { const pago = !!planMotivo(l.llave), lejos = !isUnlocked(c, u.lessons.find(x => x.id === l.llave) || u.lessons[0]); return `<button class="world-summary world-lab${pago || lejos ? ' locked' : ''}" data-lab="${l.id}" type="button">
      <span class="ws-icon">${pago || lejos ? ICON.lock : ICON.flask}</span><span class="ws-text"><b>Laboratorio: ${esc(l.title)}</b><small>${esc(l.resumen)}${pago ? ' · con el curso completo' : lejos ? ' · se abre al llegar a su nivel' : isDone(l) ? ' · ya lo hiciste' : ''}</small></span>${ICON.right}</button>`; }).join('')}
    ${summaryOf(u) && planMotivo(`resumen-${u.world}`) ? `<button class="world-summary locked" data-summary-lock type="button">
      <span class="ws-icon">${ICON.lock}</span><span class="ws-text"><b>Resumen del mundo</b><small>PDF con la teoría, gráficas y un taller de 10 ejercicios · con el curso completo</small></span></button>`
    : summaryOf(u) ? `<a class="world-summary" href="${summaryOf(u)}" download="Zuka - ${esc(w.name)} (resumen).pdf" target="_blank" rel="noopener">
      <span class="ws-icon">${ICON.doc}</span><span class="ws-text"><b>Resumen del mundo</b><small>PDF con la teoría, gráficas y un taller de 10 ejercicios · se descarga con conexión</small></span>${ICON.download}</a>` : ''}
    ${ui + 1 < c.units.length && c.units[ui + 1].block === u.block ? `<button class="world-next" data-next>Siguiente: Mundo ${worldNo(c, ui + 1)} · ${esc((WORLDS[c.units[ui + 1].world] || c.units[ui + 1]).name || c.units[ui + 1].title)} ${ICON.right}</button>` : ''}
    ${gymFabHTML(c, ui)}
  </div>`;
  bindGymFab(c);
  view.querySelectorAll('.node[data-id]').forEach(b => b.onclick = () => openLessonSheet(c, findLesson(b.dataset.id).l));
  $('[data-exam]', view)?.addEventListener('click', () => (planMotivo(u.exam.id) ? openBloqueo(u.exam.id) : openExamSheet(c, u)));
  $('[data-summary-lock]', view)?.addEventListener('click', () => openBloqueo(`resumen-${u.world}`));
  const resumenA = $('a.world-summary', view); if (resumenA) resumenRevisa(resumenA);
  $('[data-boss]', view)?.addEventListener('click', () => openBossSheet(c, u));
  view.querySelectorAll('[data-lab]').forEach(b => { b.onclick = () => {
    const l = u.labs.find(x => x.id === b.dataset.lab);
    // Como las lecciones: primero el candado del plan (lo dice startLesson) y luego el camino.
    if (!planMotivo(l.llave) && !isUnlocked(c, u.lessons.find(x => x.id === l.llave) || u.lessons[0])) return toast('Se abre cuando llegues a su nivel.');
    startLesson(c, l);
  }; });
  // Toda la tarjeta (o la etiqueta, en el celular) abre el nivel, como su plato.
  view.querySelectorAll('.path .node-wrap').forEach(w => w.addEventListener('click', e => { if (!e.target.closest('.node')) w.querySelector('.node')?.click(); }));
  $('[data-back]', view).onclick = () => {
    openWorld = null; renderLearn();
    const wb = view.querySelector(`.wnode[data-world="${ui}"]`);
    wb?.scrollIntoView({ block: 'center' }); wb?.focus({ preventScroll: true });
  };
  $('[data-next]', view)?.addEventListener('click', () => {
    openWorld = { course: c.id, i: ui + 1 }; renderLearn(); $('[data-back]', view).focus({ preventScroll: true });
  });
  view.scrollTop = 0;   // el mundo empieza arriba, o centrado en su nivel actual
  // Solo se baja hasta el nivel actual si queda fuera de la pantalla: así la tarjeta del mundo no se corta arriba.
  const curNode = view.querySelector('.node.current');
  if (curNode && curNode.getBoundingClientRect().bottom > view.getBoundingClientRect().bottom - 48) curNode.scrollIntoView({ block: 'center' });
}

// ---- pestaña Clips (feed vertical de curiosidades; ver js/curiosidades.js) ----
let feedFilter = 'all', feedStart = null;   // feedStart: id del clip en el que debe abrirse el feed
function likeCount(l) {
  const base = [...l.id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % 4800 + 200;
  const n = base + (S.likes[l.id] ? 1 : 0);
  return n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + ' k' : String(n);
}

function renderClips() {
  const topics = curioTopics();
  if (!topics.some(t => t.id === feedFilter)) feedFilter = 'all';
  const items = curioFeed(feedFilter);
  // Con un solo tema no hay nada que filtrar: sin chips.
  const chips = topics.length > 1 ? `<div class="chips">${[{ id: 'all', name: 'Para ti' }, ...topics].map(c =>
    `<button class="chip${feedFilter === c.id ? ' on' : ''}" data-f="${c.id}">${esc(c.name)}</button>`).join('')}</div>` : '';
  view.innerHTML = `<div class="feed-wrap">${chips}
    <div class="feed">${items.map(({ c, l }) => `<section class="feed-item" data-id="${l.id}">
      <div class="clip-host"></div>
      <div class="feed-cap"><small style="--c:${c.color}">${esc(c.name)}</small><b>${esc(l.title)}</b><span>${esc(l.fact)}</span></div>
      <aside class="rail" style="--c:${c.color}">
        <button class="rail-btn like${S.likes[l.id] ? ' on' : ''}" data-act="like" aria-label="Me gusta">${ICON.heart}<small>${likeCount(l)}</small></button>
        <button class="rail-btn save${S.saved[l.id] ? ' on' : ''}" data-act="save" aria-label="Guardar">${ICON.bookmark}<small>Guardar</small></button>
      </aside></section>`).join('')}</div></div>`;

  const feed = $('.feed', view), players = new Map();
  if (feedStart) { feed.querySelector(`.feed-item[data-id="${feedStart}"]`)?.scrollIntoView(); feedStart = null; }
  const onScreen = new Set();
  // Si el video de un clip no carga (sin conexión, archivo ausente), se cambia por sus escenas animadas.
  function mountClip(host, c, l, clip = l.clip) {
    const p = makePlayer(host, { ...l, clip }, c, { loop: true, feed: true, onEnd: () => watched(l),
      onFail: () => {
        if (!clip.scenes?.length || !(clip.video || clip.bunny) || players.get(l.id) !== p) return;
        p.destroy();
        const q = mountClip(host, c, l, { scenes: clip.scenes }); players.set(l.id, q);
        if (onScreen.has(l.id)) q.play();
      } });
    return p;
  }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const id = e.target.dataset.id;
    if (e.isIntersecting) {
      onScreen.add(id);
      if (!players.has(id)) { const { c, l } = findCurio(id); players.set(id, mountClip(e.target.querySelector('.clip-host'), c, l)); }
      players.get(id).play();
    } else { onScreen.delete(id); players.get(id)?.pause(); }
  }), { root: feed, threshold: 0.65 });
  feed.querySelectorAll('.feed-item').forEach(el => io.observe(el));

  view.querySelectorAll('.chip').forEach(b => b.onclick = () => { feedFilter = b.dataset.f; go('clips'); });
  feed.addEventListener('click', e => {
    const b = e.target.closest('.rail-btn');
    if (!b) return;
    const id = b.closest('.feed-item').dataset.id, { l } = findCurio(id);
    const act = b.dataset.act;
    if (act === 'like') {
      S.likes[id] = !S.likes[id]; b.classList.toggle('on', S.likes[id]);
      b.querySelector('small').textContent = likeCount(l); Sfx.tap();
    } else if (act === 'save') {
      S.saved[id] = !S.saved[id]; b.classList.toggle('on', S.saved[id]);
      toast(S.saved[id] ? 'Guardado en «Tú»' : 'Eliminado de guardados');
    }
    save();
  });

  cleanup = () => { io.disconnect(); players.forEach(p => p.destroy()); Narrator.stop(); };
}

function watched(l) {
  if (S.watched[l.id]) return;
  S.watched[l.id] = 1; addXP(1);
  toast(`${ICON.bolt} +1 XP por ver el clip`);
}

// ---- lección: clip + ejercicios ----
const PRAISE = ['¡Correcto!', '¡Excelente!', '¡Muy bien!', '¡Así se hace!', '¡Perfecto!'];

// Cursos cuya lección no lleva el color del curso (pedido del 2026-11-30): ese color sirve para reconocer el curso en el mapa y
// en el inicio; dentro de la lección, la evaluación y el gimnasio manda la paleta de lección (clase .lx, css/explora.css): el
// acento de la app y colores de apoyo para explicar. Se empezó por el Preicfes.
const lecNeutra = c => !!c?.id;   // todos los cursos (antes solo el Preicfes)
const lecVars = c => (lecNeutra(c) ? '--c:var(--brand)' : `--c:${c.color}`);
const lecCls = c => (lecNeutra(c) ? ' lx' : '');

function startLesson(c, l) {
  const llave = l.llave || l.id;   // un laboratorio se abre con el candado de su nivel
  if (planMotivo(llave)) return openBloqueo(llave);   // candado por plan: también si se llega por otro camino
  // Los juegos toman la paleta del curso (COURSE_PALETTES, js/games/kit.js); si la lección tiene explicación interactiva
  // (js/explora.js), sus ejercicios se ven, suenan y se leen como ella (clase xp-lesson, css/explora.css).
  const conExplora = !!l.lab || (typeof EXPLORA !== 'undefined' && !!EXPLORA[l.id]);
  setGameCourse(c.id, { explora: conExplora });
  if (!l.lab) { S.lastLesson = l.id; save(); }   // el componente que se estudia (currentLesson); un laboratorio no es una lección
  syncHearts();
  if (S.hearts <= 0 && !S.unlockAll) return toast(`Sin vidas. Recuperas una en ${minsToHeart()} min.`);
  const back = tab;
  cleanup?.(); cleanup = null;

  // En el Preicfes y el Preuniversitario la explicación y los ejercicios van intercalados (xpRuta, js/explora.js). `l` sigue
  // siendo la lección del curso; `ruta` es cómo se recorre hoy.
  const ruta = typeof xpRuta === 'function' ? xpRuta(l) : l;
  const clips = clipsOf(ruta);
  const queue = buildQueue(ruta);
  const total = queue.length, t0 = Date.now();
  let pos = 0, solved = 0, mistakes = 0, handle = null, player = null, finished = false, clipTimer = null;
  // Aprendizaje activo (spec 2026-12-04, piloto): el primer fallo no muestra la solución; dice por qué esa idea falla y deja
  // intentar otra vez. `intento` = fallos en el ejercicio que está en pantalla; `enCurso`, ese ejercicio mientras no se cierra.
  const activo = activoEn(l.id);
  let intento = 0, pista = false, enCurso = null, listo = false, espera = false, previo = '';
  const foto = () => { try { return JSON.stringify(handle?.state?.() ?? null); } catch (e) { return ''; } };
  // Tras «Intentar otra vez», «Comprobar» espera a que la respuesta cambie de verdad: la misma no se califica dos veces.
  const igual = () => espera && !!handle && foto() === previo;
  const suelta = () => { if (espera && handle) btn.disabled = !listo || igual(); };
  const mide = (ex, que) => { if (typeof medidaAnota === 'function') medidaAnota(l.id, ex.type === 'play' ? ex.game : ex.type, que); };

  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson${conExplora ? ' xp-lesson' : ''}${lecCls(c)}" style="${lecVars(c)}">
    <div class="lesson-top">
      <button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button>
      <div class="pbar"><i></i></div>
      ${S.unlockAll ? `<div class="rev-nav" title="Modo revisión: saltar entre ejercicios">
        <button type="button" data-jump="-1" aria-label="Ejercicio anterior">‹</button><b class="rev-pos"></b><button type="button" data-jump="1" aria-label="Ejercicio siguiente">›</button></div>` : ''}
      <span class="tb-stat hearts">${ICON.heart}<b>${S.hearts}</b></span>
    </div>
    <div class="lesson-body"></div>
    <div class="lesson-foot"><button class="btn main">Comprobar</button></div>
    <div class="feedback" role="status"></div>
    <button class="icon-btn clip-close" data-close aria-label="Salir">${ICON.x}</button>
    <button class="clip-skip" type="button">Ejercicios ↓</button>
    <span class="clip-part"></span>
    <div class="ls-sides"></div>
  </div>`;
  ov.classList.add('open');
  document.body.classList.add('in-lesson');   // sin menú inferior: la lección ocupa toda la pantalla
  const root = $('.lesson', ov), body = $('.lesson-body', ov), btn = $('.btn.main', ov), fb = $('.feedback', ov);
  root.dataset.leccion = l.id;   // la lección dice cuál es (js/boceto.js la reconoce)
  const bar = $('.pbar i', ov), hearts = $('.lesson-top .hearts b', ov);

  const revPos = $('.rev-pos', ov);
  const updateBar = () => {
    bar.style.setProperty('--p', (solved / total) * 100); hearts.textContent = S.hearts;
    if (revPos) revPos.textContent = `${Math.min(pos + 1, queue.length)}/${queue.length}`;
  };
  const teardown = () => { clearTimeout(clipTimer); clipTimer = null; player?.destroy(); player = null; handle?.destroy?.(); handle = null; };

  // `to`: pestaña a la que ir al salir (al tocar el menú inferior); si no, la de origen.
  function close(to) {
    if (!finished && pos > 0) {
      return ask({ title: '¿Salir de la lección?', text: 'Perderás el progreso de esta lección.', ok: 'Salir', cancel: 'Seguir aprendiendo', danger: true })
        .then(yes => { if (yes && lessonClose === close) { finished = true; close(to); } });
    }
    if (enCurso && !S.unlockAll) mide(enCurso, { dejo: true, fallos: intento, pista });   // se fue con un ejercicio a medias
    enCurso = null;
    if (typeof medidaSube === 'function') medidaSube();
    teardown(); Narrator.stop();
    document.removeEventListener('keydown', onKey);
    ov.classList.remove('open'); ov.innerHTML = '';
    document.body.classList.remove('in-lesson');
    lessonClose = null;
    go(typeof to === 'string' ? to : back);
  }
  lessonClose = close;
  for (const t of ['pointerup', 'keyup', 'click']) body.addEventListener(t, () => setTimeout(suelta, 0));   // por si un juego no avisa su cambio
  ov.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => close(); });

  // `pos` es la tarea actual. `review` es el video que se vuelve a ver al deslizar hacia
  // atrás (−1 si no se está repasando) y `reviewPos` su lugar en la cola; repasar no cambia el progreso.
  let review = -1, reviewPos = -1;
  let enterDir = 1;   // por dónde entra lo siguiente: 1 desde abajo (avanzar), −1 desde arriba (volver)

  function reset() {
    teardown(); updateBar();
    root.classList.remove('fb-open', 'clip-mode', 'clip-ended', 'clip-fresh');
    body.className = 'lesson-body';
    void body.offsetWidth; body.classList.add(enterDir < 0 ? 'enter-down' : 'enter-up'); enterDir = 1;
    body.scrollTop = 0;
    body.style.paddingBottom = '';
  }

  // El clip se ve a pantalla completa, como en Clips; la barra y los corazones vuelven en los ejercicios.
  function showClip(n, forward) {
    root.classList.add('clip-mode');
    body.classList.add('is-clip');
    body.innerHTML = '';
    // El botón de saltar se ve los primeros segundos y mientras el video está en pausa (CSS);
    // al terminar, la lección sigue sola a lo que venga.
    const advance = () => { btn.classList.remove('pulse'); forward(); };
    root.classList.add('clip-fresh');
    clipTimer = setTimeout(() => root.classList.remove('clip-fresh'), 2500);
    const onEnd = () => {
      root.classList.add('clip-ended'); btn.classList.add('pulse');
      clearTimeout(clipTimer); clipTimer = setTimeout(advance, 600);
    };
    // Si el video no carga (Bunny caído, sin red), la lección sigue con sus escenas de respaldo (QA 2026-12-01).
    const conVideo = clips[n];
    const conVideoPlayer = makePlayer(body, l, c, { clip: conVideo, onEnd, onFail: () => {
      // Solo si sigue en pantalla (el estudiante pudo pasar a otra parte) y hay escenas a las que cambiar.
      if (player !== conVideoPlayer || !conVideo.scenes?.length || !(conVideo.bunny || conVideo.video)) return;
      conVideoPlayer.destroy();
      player = makePlayer(body, l, c, { clip: { scenes: conVideo.scenes, duration: conVideo.duration }, onEnd });
      player.play();
    } });
    player = conVideoPlayer;
    // El botón anuncia lo que sigue: otro video (en repaso, el siguiente video ya visto) o los ejercicios.
    const clipAt = i => (queue[i]?.k === 'clip' ? queue[i] : null);
    const after = review >= 0 ? queue.find((t, i) => i > reviewPos && i < pos && t.k === 'clip') ?? clipAt(pos) : clipAt(pos + 1);
    $('.clip-skip', root).textContent = after ? `Parte ${after.n + 1} ↓` : review >= 0 && queue[pos]?.k === 'ex' ? 'Al ejercicio ↓' : 'Ejercicios ↓';
    $('.clip-part', root).textContent = clips.length > 1 ? `Parte ${n + 1} de ${clips.length}` : '';
    leccionLados(root, c, l, queue, review >= 0 ? reviewPos : pos, n, clips[n]);   // paneles a los lados en escritorio (js/escritorio.js)
    player.play();
    btn.textContent = 'Continuar'; btn.disabled = false;
    btn.onclick = advance;
    $('.clip-skip', root).onclick = advance;
  }

  function showReview(n) {
    review = n;
    reviewPos = queue.findIndex(t => t.k === 'clip' && t.n === n);
    reset();
    showClip(n, next);
  }

  // Siguiente: entre videos repasados, o de vuelta a la tarea actual; en la tarea actual,
  // avanza el video o continúa tras responder. Un ejercicio sin responder no se salta.
  function next() {
    if (finished) return;
    if (review >= 0) {
      const q = queue.findIndex((t, i) => i > reviewPos && i < pos && t.k === 'clip');
      return q >= 0 ? showReview(queue[q].n) : step();
    }
    if (queue[pos].k === 'clip') return $('.clip-skip', root).click();
    if (fb.classList.contains('show')) return fb.classList.contains('casi') ? undefined : $('.btn', fb).click();
    toast('Responde el ejercicio para continuar');
    body.classList.remove('nudge'); void body.offsetWidth; body.classList.add('nudge');
  }

  // Anterior: vuelve a ver el último video que hay en la cola antes de la posición actual.
  function prev() {
    if (finished || fb.classList.contains('show')) return;
    for (let i = (review >= 0 ? reviewPos : pos) - 1; i >= 0; i--) {
      if (queue[i].k === 'clip') { enterDir = -1; return showReview(queue[i].n); }
    }
  }

  // Modo revisión: ‹ › saltan al ejercicio (o video) anterior o siguiente sin responder, para revisar
  // el contenido. No cuenta como resuelto ni quita vidas.
  function jump(d) {
    if (finished) return;
    fb.classList.remove('show');
    review = -1; enCurso = null;
    pos = Math.max(0, Math.min(queue.length - 1, pos + d));
    step();
  }
  ov.querySelectorAll('[data-jump]').forEach(b => { b.onclick = () => jump(+b.dataset.jump); });

  // Deslizar con el dedo en vertical, como al hacer scroll: el dedo sube y viene lo que sigue; baja y vuelve
  // el video anterior (lessonSwipe, en content.js). Con eventos de toque: el desplazamiento del navegador
  // no los cancela, así que en un ejercicio se sabe si el contenido ya estaba arriba o al final.
  let touch = null;
  const edges = () => ({ atTop: body.scrollTop <= 0, atBottom: body.scrollHeight - body.clientHeight - body.scrollTop <= 2 });
  root.addEventListener('touchstart', e => {
    if (e.touches.length !== 1 || e.target.closest('.seek, .v-q-menu, input, textarea, .sim, .play, .feedback')) { touch = null; return; }
    touch = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now(), ...edges() };
  }, { passive: true });
  root.addEventListener('touchend', e => {
    if (!touch) return;
    const p = e.changedTouches[0], now = edges(), t0 = touch;
    touch = null;
    const act = lessonSwipe({ dx: p.clientX - t0.x, dy: p.clientY - t0.y, ms: Date.now() - t0.t, clip: root.classList.contains('clip-mode'),
      atTop: t0.atTop && now.atTop, atBottom: t0.atBottom && now.atBottom, answered: fb.classList.contains('show') });
    if (act === 'next') next(); else if (act === 'prev') prev();
  }, { passive: true });
  root.addEventListener('touchcancel', () => { touch = null; }, { passive: true });

  function step() {
    review = -1;
    reset();
    if (pos >= queue.length) return finish();
    const item = queue[pos];
    if (item.k === 'clip') {
      showClip(item.n, () => { solved++; pos++; step(); });
    } else {
      const ex = ruta.ex[item.i];
      intento = 0; pista = false; enCurso = ex;
      monta(ex, item);
    }
  }

  // Pone el ejercicio en pantalla (también al «Empezar de nuevo», sin tocar la cuenta de intentos).
  function monta(ex, item) {
    handle?.destroy?.(); handle = null;
    listo = false; espera = false;
    btn.textContent = 'Comprobar'; btn.disabled = true;
    handle = renderExercise(body, ex, ok => { listo = !!ok; btn.disabled = !ok || igual(); });
    const q = conExplora && typeof xpPalabras === 'function' ? body.querySelector('.ex-q') : null;
    if (q) q.innerHTML = xpPalabras(ex.q, 22);   // el enunciado entra como el de la explicación
    body.querySelector('.hint-open')?.addEventListener('click', () => { pista = true; });
    btn.onclick = () => check(ex, item);
  }

  const cierraAviso = () => {
    fb.classList.remove('show'); root.classList.remove('fb-open'); body.style.paddingBottom = '';
    ov.tabIndex = -1; ov.focus({ preventScroll: true });
  };

  // Primer fallo en una lección del piloto: la escena ensaya lo que respondió el estudiante, el aviso dice por qué esa idea
  // falla y se puede intentar otra vez. Ni se muestra la buena, ni se pierde vida, ni se repite el ejercicio al final.
  function casi(ex, item) {
    intento = 1; mistakes++;   // cuenta para la precisión y la «lección perfecta», aunque no quite vida
    const fijo = sinReintento(ex);   // los de tiros ya gastaron sus intentos: solo se empiezan de nuevo
    const dice = errorTipico(ex, handle.state?.()) || 'Algo no cuadra todavía. Vuelve al enunciado y mira qué hace tu respuesta en la escena.';
    if (!fijo) handle.ensaya?.();
    conExplora ? XS.nope() : Sfx.bad();
    fb.className = 'feedback show casi';
    fb.innerHTML = `<div class="fb-in">
      <div class="fb-head" id="fb-que"><span class="fb-icon">${ICON.bulb}</span><h4>Todavía no</h4></div>
      <p class="fb-exp" id="fb-sol">${conExplora ? xpPalabras(dice, 14) : tex(dice)}</p>
      <div class="fb-dos">${fijo ? '' : '<button class="btn" data-otra aria-describedby="fb-que fb-sol">Intentar otra vez</button>'}<button class="btn${fijo ? '' : ' ghost'}" data-nuevo>Empezar de nuevo</button></div></div>`;
    root.classList.add('fb-open');
    $('.btn', fb).focus({ preventScroll: true });
    body.style.paddingBottom = `${Math.max(0, fb.offsetHeight - $('.lesson-foot', ov).offsetHeight) + 24}px`;
    const pulsa = () => body.querySelector('.hint-open:not([hidden])')?.classList.add('hint-late');
    const otra = $('[data-otra]', fb);
    if (otra) otra.onclick = () => {
      cierraAviso();
      // «Comprobar» espera a que se cambie algo: la misma respuesta no se comprueba dos veces.
      previo = foto(); espera = previo !== 'null' && previo !== '';   // sin estado que comparar no se puede esperar
      btn.disabled = espera || !listo;
      handle.sigue?.();
      pulsa();
    };
    $('[data-nuevo]', fb).onclick = () => { cierraAviso(); monta(ex, item); pulsa(); };
  }

  function check(ex, item) {
    const r = handle.check();
    if (!r.ok && activo && !intento) return casi(ex, item);
    const porque = activo && !r.ok ? errorTipico(ex, handle.state?.()) : '';
    handle.lock(r.ok);
    if (!S.unlockAll) mide(ex, { fallos: intento + (r.ok ? 0 : 1), ok: r.ok, pista });
    enCurso = null;
    S.answered++;
    if (r.ok) { S.correct++; solved++; conExplora ? XS.idea() : Sfx.ok(); }
    else { mistakes++; loseHeart(); queue.push(item); conExplora ? XS.nope() : Sfx.bad(); }
    save(); updateBar();
    fb.className = `feedback show ${r.ok ? 'ok' : 'bad'}`;
    fb.innerHTML = `<div class="fb-in">
      <div class="fb-head" id="fb-que"><span class="fb-icon">${r.ok ? ICON.check : ICON.x}</span><h4>${r.ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Incorrecto'}</h4></div>
      ${r.ok ? '' : `<p class="fb-label">La respuesta correcta es:</p><div class="fb-sol" id="fb-sol">${tex(window.katex && typeof texify === 'function' ? texify(r.solution) : r.solution)}</div>`}
      ${porque ? `<p class="fb-exp fb-por">${conExplora ? xpPalabras(porque, 14) : tex(porque)}</p>` : ''}
      ${activo && r.ok && ex.explain ? '<p class="fb-label">Por qué funciona</p>' : ''}
      ${ex.explain ? `<p class="fb-exp">${conExplora ? xpPalabras(ex.explain, 14) : tex(ex.explain)}</p>` : ''}
      <button class="btn" aria-describedby="fb-que fb-sol">${r.ok ? 'Continuar' : 'Entendido'}</button></div>`;
    root.classList.add('fb-open');
    $('.btn', fb).focus({ preventScroll: true });   // con teclado o lector, lo que sigue es «Continuar», no el «Comprobar» que quedó tapado
    // La retroalimentación tapa la parte de abajo: se deja ese espacio para poder desplazar el
    // ejercicio y verlo completo (en un juego largo, lo que quedó mal puede estar abajo).
    body.style.paddingBottom = `${Math.max(0, fb.offsetHeight - $('.lesson-foot', ov).offsetHeight) + 24}px`;
    $('.btn', fb).onclick = () => {
      fb.classList.remove('show');
      ov.tabIndex = -1; ov.focus({ preventScroll: true });   // el botón se esconde: el foco vuelve a la lección, no al aire
      if (S.hearts <= 0 && !S.unlockAll) return outOfHearts();
      pos++; step();
    };
  }

  function finish() {
    finished = true; enCurso = null;
    if (typeof medidaSube === 'function') medidaSube();
    const first = !isDone(l), perfect = mistakes === 0;
    const xp = (first ? 10 : 5) + (perfect ? 5 : 0);
    S.done[l.id] = true; addXP(xp);
    cuentaProgreso(l.id, { completada: true });   // avance en la nube (js/cuenta.js)
    const newStreak = markStreak();
    const exN = l.ex.length, acc = exN ? Math.round((100 * exN) / (exN + mistakes)) : 100;
    const secs = Math.round((Date.now() - t0) / 1000);
    bar.style.setProperty('--p', 100);
    body.className = 'lesson-body';
    // Resultados (rediseño del 2026-11-30): en el color del mundo, con lo ganado y el avance del mundo en platos; el que se
    // acaba de ganar entra con un salto. «Ver la siguiente» abre la hoja de la lección que sigue.
    const ui = c.units.findIndex(u => u.lessons.some(x => x.id === l.id)), u = c.units[ui];
    const w = (u && WORLDS[u.world]) || {}, li = u ? u.lessons.findIndex(x => x.id === l.id) : -1;
    const hechas = u ? u.lessons.filter(isDone).length : 0, next = u?.lessons.slice(li + 1).find(x => !isDone(x)) || null;
    const platos = u ? u.lessons.map((x, k) => {
      const st = x.id === l.id ? 'done nueva' : isDone(x) ? 'done' : 'open';
      return `<span class="node fin-plato ${st}" title="${esc(x.title)}">${plato(isDone(x) ? ICON.check : `<b>${k + 1}</b>`)}</span>`;
    }).join('') : '';
    body.innerHTML = `<div class="done-screen fin" style="--c:${u ? mundoColor(c, ui) : 'var(--brand)'}"><canvas class="confetti"></canvas>
      ${mascotSVG('gana', 'm-win')}
      ${u ? `<p class="fin-eyebrow">Nivel ${worldNo(c, ui)}-${li + 1} · ${esc(w.name || u.title)}</p>` : ''}
      <h2>${l.lab ? (perfect ? '¡Laboratorio perfecto!' : '¡Laboratorio completado!') : perfect ? '¡Lección perfecta!' : '¡Lección completada!'}</h2>
      <p class="muted">${esc(l.title)}</p>
      <div class="fin-stats">
        <div class="fs xp"><i>${ICON.bolt}</i><b>+${xp}</b><small>XP${perfect ? ' · con bono' : ''}</small></div>
        <div class="fs acc"><i>${ICON.target}</i><b>${acc}%</b><small>${perfect ? 'Sin errores' : `${mistakes} ${mistakes === 1 ? 'error' : 'errores'}`}</small></div>
        <div class="fs time"><i>${ICON.clock}</i><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><small>Tiempo</small></div>
      </div>
      ${u ? `<section class="fin-mundo" aria-label="Avance del mundo">
        <p><b>${esc(w.name || u.title)}</b><span>${hechas} de ${u.lessons.length}</span></p>
        <div class="fin-platos" aria-hidden="true">${platos}</div>
        ${next ? `<button class="btn ghost sm" type="button" data-siguiente>Ver la siguiente: ${esc(next.title)}</button>`
          : hechas === u.lessons.length ? `<small class="fin-listo">${ICON.star} Terminaste las lecciones de este mundo${u.exam ? ': ya puedes hacer su evaluación' : ''}</small>` : ''}
      </section>` : ''}
      ${newStreak ? `<p class="streak-up">${ICON.flame} ¡Racha de ${S.streak} ${S.streak === 1 ? 'día' : 'días'}!</p>` : ''}
    </div>`;
    $('[data-siguiente]', body)?.addEventListener('click', () => { close(); openLessonSheet(c, next); });
    btn.textContent = 'Continuar'; btn.disabled = false; btn.onclick = close;
    Sfx.win();
    requestAnimationFrame(() => confetti($('.confetti', body)));
  }

  function outOfHearts() {
    finished = true;
    body.className = 'lesson-body';
    body.innerHTML = `<div class="done-screen">
      ${mascotSVG('sad', 'm-win')}
      <h2>Te quedaste sin vidas</h2>
      <p class="muted">Recuperas una vida cada 20 minutos. Mientras tanto, entrena con el botón del gimnasio de tu curso: allí no se pierden vidas.</p>
      <button class="btn ghost" type="button" data-gym>Ir al gimnasio</button></div>`;
    root.classList.remove('fb-open');
    $('[data-gym]', body).onclick = () => close('gym');
    btn.textContent = 'Salir'; btn.disabled = false; btn.onclick = close;
  }

  function onKey(e) {
    if (e.key === 'Enter') {
      const target = fb.classList.contains('show') ? (fb.contains(document.activeElement) && document.activeElement.closest('.btn')) || $('.btn', fb) : !btn.disabled && btn;
      if (target) { e.preventDefault(); target.click(); }
    } else if (/^[1-9]$/.test(e.key) && e.target.tagName !== 'INPUT' && !fb.classList.contains('show')) {
      handle?.key?.(e.key);
    } else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.tagName !== 'INPUT') {
      // En computador, las flechas hacen lo mismo que deslizar.
      e.key === 'ArrowRight' ? next() : prev();
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && root.classList.contains('clip-mode')) {
      // Sobre el video, abajo y arriba también: como al hacer scroll.
      e.preventDefault();
      e.key === 'ArrowDown' ? next() : prev();
    }
  }
  document.addEventListener('keydown', onKey);
  step();
}

// ---- pestaña Perfil ----
// Lo que «Reiniciar progreso» no toca.
const RESET_KEEP = ['tourDone', 'carne', 'simIcf', 'diagIcf', 'tutorias', 'cuenta', 'unlockAll', 'theme', 'name', 'goal', 'voice', 'sfx', 'videoQuality', 'videoMuted', 'videoSpeed', 'hideInstall', 'guides', 'ruta'];
let profileSub = null;   // 'settings': pantalla de Ajustes dentro de la pestaña Perfil (null = el perfil)
function renderProfile() {
  if (profileSub === 'settings') return renderSettings();
  if (rolEquipo()) return renderTuEquipo();   // js/equipo.js
  const saved = Object.keys(S.saved).filter(id => S.saved[id]).map(id => findCurio(id) || findLesson(id)).filter(x => x && (x.l.fact || cursoVisible(x.c)));   // nada guardado de un curso oculto
  if ($('.pm-riel.mano', view)) { pfVer.pend = true; return; }   // se está arrastrando la meta: se repinta al soltar
  const sigue = pfGuarda();   // un repintado desde afuera no mueve la página, ni el foco, ni borra el nombre a medias
  view.innerHTML = `<div class="profile"><div class="pf">
    ${pfCarneHTML()}${tuInstHTML()}${pfMetaHTML()}${pfMapaHTML()}${pfLogrosHTML()}${pfCursosHTML()}
    <div class="pf-cuenta">${cuentaCard()}</div>${librosHTML()}
    ${saved.length ? `<section class="pf-c pf-saved"><div class="pf-cab"><h2>Clips guardados</h2></div>${saved.map(({ c, l }) =>
      `<button class="saved-row" data-${l.fact ? 'curio' : 'lesson'}="${l.id}" style="--c:${c.color}">${ICON.bookmark}<span><b>${esc(l.title)}</b><small>${esc(c.name)}</small></span></button>`).join('')}</section>` : ''}
  </div></div>`;
  cuentaBind(view); dkBind(view); bindLibros(view); pfBind(view);   // el piñón (aria-label="Ajustes", data-settings) pone profileSub = 'settings'
  sigue();
  view.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => {
    const { c, l } = findLesson(b.dataset.lesson);
    if (isUnlocked(c, l)) startLesson(c, l); else toast(`Primero completa las lecciones anteriores de ${esc(c.name)}.`);
  });
  view.querySelectorAll('[data-curio]').forEach(b => b.onclick = () => { feedFilter = 'all'; feedStart = b.dataset.curio; go('clips'); });
}

// Ajustes: pantalla propia dentro de Perfil (se entra por el piñón). Filas con icono, en grupos.
function renderSettings() {
  const installed = isStandalone();
  const themes = [['system', 'Según el sistema', 'auto'], ['light', 'Claro', 'sun'], ['dark', 'Oscuro', 'moon']];
  const row = (icon, title, sub, end = '') => `<span class="set-ico">${ICON[icon]}</span><span class="set-body"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${end}`;
  const toggle = k => `<span class="toggle${S[k] ? ' on' : ''}"></span>`;
  const conCuenta = typeof Cuenta !== 'undefined' && !!Cuenta.user;   // con sesión, las lecciones hechas viven en la nube y vuelven
  view.innerHTML = `<div class="settings">
    <header class="set-head"><button class="icon-btn" data-back aria-label="Volver a Tú">${ICON.back}</button><h2>Ajustes</h2></header>
    <section class="set-group">
      <h3 class="eyebrow">Aprendizaje</h3>
      <div class="set-row">${row('target', 'Meta diaria', `${todayXP()} de ${S.goal} XP hoy`)}</div>
      <div class="seg" role="group" aria-label="Meta diaria">${[10, 20, 30, 50].map(g => `<button data-goal="${g}" class="${S.goal === g ? 'on' : ''}" aria-pressed="${S.goal === g}">${g} XP</button>`).join('')}</div>
    </section>
    <section class="set-group">
      <h3 class="eyebrow">Explicaciones</h3>
      <button class="set-row" data-set="tutor" role="switch" aria-checked="${!!S.tutor}">${row('play', 'Clase con tutor', 'Un tutor te pregunta y te guía paso a paso, donde esté disponible', toggle('tutor'))}</button>
    </section>
    <section class="set-group">
      <h3 class="eyebrow">Sonido</h3>
      <button class="set-row" data-set="voice" role="switch" aria-checked="${!!S.voice}">${row('voice', 'Narración por voz', 'En las lecciones sin video', toggle('voice'))}</button>
      <button class="set-row" data-set="sfx" role="switch" aria-checked="${!!S.sfx}">${row('sound', 'Efectos de sonido', '', toggle('sfx'))}</button>
    </section>
    <section class="set-group">
      <h3 class="eyebrow">Apariencia</h3>
      <div class="theme-cards" role="group" aria-label="Tema">${themes.map(([v, l, ic]) => `<button type="button" class="tc ${v}" data-theme-opt="${v}" aria-pressed="${S.theme === v}"><span class="tc-v" aria-hidden="true"><i></i><i></i><i></i></span><span class="tc-t">${ICON[ic]}${l}</span></button>`).join('')}</div>
    </section>
    ${SIN_CANDADOS ? `<section class="set-group">
      <h3 class="eyebrow">Administración</h3>
      <button class="set-row" data-set="unlockAll" role="switch" aria-checked="${!!S.unlockAll}">${row('lock', 'Modo revisión', 'Todas las lecciones abiertas y sin perder vidas', toggle('unlockAll'))}</button>
    </section>` : cuentaEsAdmin() ? `<section class="set-group">
      <h3 class="eyebrow">Administración</h3>
      <div class="set-row">${row('lock', 'Acceso total', 'Cuenta administradora: todos los cursos, mundos y lecciones abiertos, sin perder vidas')}</div>
    </section>` : ''}
    <section class="set-group">
      <h3 class="eyebrow">App</h3>
      ${!installed && installEvt
        ? `<button class="set-row" data-install>${row('download', 'Instalar Zuka', 'En tu celular o computador, como una app más', ICON.right)}</button>`
        : `<div class="set-row">${row('download', installed ? 'Zuka está instalada' : 'Instalar Zuka', installed ? 'Ya la estás usando como app.' : installHelp())}</div>`}
      <button class="set-row" data-tour>${row('play', 'Ver el recorrido otra vez', 'Un paseo corto por la app', ICON.right)}</button>
    </section>
    <section class="set-group">
      <button class="set-row danger" data-reset>${row('trash', 'Reiniciar progreso', conCuenta ? 'Borra tu XP y tu racha en este celular. Las lecciones guardadas en tu cuenta se conservan' : 'Borra tu XP, tu racha y las lecciones completadas')}</button>
    </section>
  </div>`;
  // Tras un cambio se repinta: se conservan el desplazamiento y el foco (mismo control, por su atributo data-).
  const repaint = b => {
    const y = view.scrollTop, k = ['goal', 'themeOpt', 'set'].find(n => n in b.dataset);
    const sel = `[data-${k === 'themeOpt' ? 'theme-opt' : k}="${b.dataset[k]}"]`;
    renderSettings(); view.scrollTop = y; $(sel, view)?.focus({ preventScroll: true });
  };
  $('[data-back]', view).onclick = () => { profileSub = null; renderProfile(); view.scrollTop = 0; $('[data-settings]', view).focus({ preventScroll: true }); };
  view.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { S.goal = +b.dataset.goal; save(); repaint(b); });
  view.querySelectorAll('[data-theme-opt]').forEach(b => b.onclick = () => { S.theme = b.dataset.themeOpt; save(); applyTheme(); repaint(b); });
  view.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { S[b.dataset.set] = !S[b.dataset.set]; save(); repaint(b); });
  $('[data-install]', view)?.addEventListener('click', promptInstall);
  $('[data-tour]', view).onclick = () => { profileSub = null; startTour(); };
  $('[data-reset]', view).onclick = () => {
    ask({ title: '¿Borrar todo tu progreso?', text: `${conCuenta ? 'Se borran tu XP, tu racha, tus evaluaciones y tu gimnasio; las lecciones guardadas en tu cuenta se conservan.' : 'Se borran tu XP, tu racha y las lecciones completadas.'} Tus ajustes y tus asesorías separadas se conservan. No se puede deshacer.`, ok: 'Borrar todo', cancel: 'Cancelar', danger: true })
      .then(yes => {
        if (!yes) return;
        // Se conserva lo que no es progreso: cuenta, asesorías y preferencias (tema, nombre, meta, sonido, video, guías vistas).
        const keep = Object.fromEntries(RESET_KEEP.filter(k => k in S).map(k => [k, S[k]]));
        S = Object.assign(DEFAULTS(), keep); S.reinicio = Date.now(); estadoPronto(); openWorld = null; openBlock = null; profileSub = null; save(); applyTheme(); go('home');
      });
  };
}

// ---- arranque ----
document.querySelectorAll('#tabbar button').forEach(b => {
  b.insertAdjacentHTML('afterbegin', ICON[{ home: 'learn', cursos: 'book', gym: 'gym', clips: 'clips', tienda: 'bag', tutorias: 'calendar', portal: 'school' }[b.dataset.tab] || 'user']);
  b.onclick = () => {
    if (lessonClose) return lessonClose(b.dataset.tab);
    if (tab === 'learn' && b.dataset.tab === 'learn') { if (openWorld) openWorld = null; else openBlock = null; }   // tocar Aprender otra vez: un paso arriba (mundo → mapa → componentes)
    profileSub = null;   // el menú siempre lleva al Perfil, no a Ajustes
    go(b.dataset.tab);
  };
});
// Altura del menú inferior para lo que se acomoda encima de él. Durante una lección el menú se
// esconde (body.in-lesson pone --tabbar-h en 0): no se guarda esa altura 0.
const setTabbarHeight = () => { const h = $('#tabbar').offsetHeight; if (h) document.documentElement.style.setProperty('--tabbar-h', `${h}px`); };
setTabbarHeight();
addEventListener('resize', setTabbarHeight);
document.addEventListener('visibilitychange', () => { if (document.hidden) Narrator.stop(); });
// Quita la portada (#boot de index.html) cuando la app ya está pintada y con su fuente, para que
// aparezca completa de una vez; si la fuente tarda (o no hay conexión), no espera más de 300 ms (abrir rápido pesa más que la fuente).
// La espera se arma antes de pintar: si el arranque fallara, la portada igual se va.
function hideBoot() {
  const b = $('#boot');
  if (!b || b.classList.contains('out')) return;
  b.classList.add('out');
  setTimeout(() => b.remove(), 400);
}
const fontsReady = document.fonts?.load
  ? Promise.all(['400', '600', '700'].map(w => document.fonts.load(`${w} 1em "Plus Jakarta Sans"`))).catch(() => {})
  : null;
Promise.race([fontsReady, new Promise(r => setTimeout(r, 300))])
  .then(() => requestAnimationFrame(() => requestAnimationFrame(hideBoot)));
applyTheme();
cuentaInit();   // cuenta guardada y modo revisión solo para el administrador (js/cuenta.js), antes de pintar
go(tabFromURL(location.search));   // los atajos del icono instalado abren ?tab=clips, etc. (js/pwa.js)
watchConnection(window, document.body, toast);
if (isStandalone()) keepData(navigator);   // instalada: que el navegador no borre el progreso
setupBack();   // botón «atrás» del celular (js/back.js)
// Primera vez en la app: recorrido guiado (js/tour.js).
// En la web sin instalar y sin sesión sale primero la presentación (js/presentacion.js); si no, sin sesión, la pantalla
// de entrada. El recorrido empieza al cerrarlas.
if (!presentacionPide() && !cuentaPideEntrar() && tourShouldStart(S)) startTour();
