// Aprender (Inicio), la lista de cursos y la portada de un curso (spec 2026-11-19-inicio-mis-cursos, pruebas tests/inicio-mis-cursos.test.js).
// Desde el 2026-12-30 (spec 2026-12-30-interfaz-nueva, etapa 2, pruebas tests/aprender-curso.test.js): lo que sigue, tus cursos en
// filas y la semana; la pantalla de un curso (pestaña interna 'learn') está en app.js. El gimnasio está en Practicar (js/practicar.js).

if (typeof ICON !== 'undefined') ICON.book = svg('<path d="M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z"/><path d="M5 19a2 2 0 0 0 2 2h12v-4"/><path d="M9 7.5h6"/>');

// El mundo que corresponde al nivel que lleva el estudiante en el curso c (y en el componente block, si hay uno abierto):
// el mundo abierto (s.open), o el de la primera lección sin hacer, o el último si ya terminó. Con componentes y ninguno
// abierto, el componente que se estudió por última vez (s.last, id de lección), como «Sigue aquí». s = { done, open, last }.
function courseLevelUi(c, block, s) {
  if (s.open != null && c.units[s.open]) return s.open;
  if (!block && c.blocks) {
    const lastU = c.units.find(u => u.lessons.some(l => l.id === s.last));
    block = c.blocks.find(b => b.id === lastU?.block) || c.blocks[0];
  }
  const idx = c.units.map((u, i) => (!block || u.block === block.id ? i : -1)).filter(i => i >= 0);
  return idx.find(i => c.units[i].lessons.some(l => !(s.done || {})[l.id])) ?? idx[idx.length - 1] ?? 0;
}

// Inscrito: está en S.misCursos o ya tiene alguna lección hecha. En el orden del catálogo, sin cursos que no existen.
function enrolledIds(s, courses) {
  const mine = new Set(s.misCursos || []), done = s.done || {};
  return courses.filter(c => mine.has(c.id) || c.units.some(u => u.lessons.some(l => done[l.id]))).map(c => c.id);
}

const courseExercises = c => c.units.reduce((t, u) => t + u.lessons.reduce((s, l) => s + l.ex.length, 0), 0);
const cursosInscritos = () => { const ids = enrolledIds(S, cursosVisibles()); return cursosVisibles().filter(c => ids.includes(c.id)); };
// Mis cursos: los comprados. En desarrollo y para el administrador (todo abierto), los inscritos.
const myCourses = () => (SIN_CANDADOS || cuentaEsAdmin() ? cursosInscritos() : cursosVisibles().filter(c => cursoComprado(c)));

// «Tus cursos»: los comprados y los que ya está estudiando (una prueba cuenta desde que se abre). Un curso que solo miró, sin
// acceso ni lecciones hechas, sigue en «Más cursos», salvo que sea el último que abrió.
const misCursos = () => {
  const ids = new Set([...myCourses(), ...cursosInscritos().filter(c => c.id === S.course || lessonsOf(c).some(isDone) || cursosConAcceso().includes(c))].map(c => c.id));
  return cursosVisibles().filter(c => ids.has(c.id));
};

// Inscribe un curso (sin repetir). renderLearn lo llama: el curso que se ve queda siempre en Mis cursos.
function enroll(id) {
  if ((S.misCursos || []).includes(id)) return;
  S.misCursos = [...(S.misCursos || []), id]; save();
}
// Abre un curso: lo inscribe y muestra su portada (mapa de mundos o, con componentes, la elección de componente).
function openCourse(id) {
  S.course = id; enroll(id);
  openWorld = null; openBlock = null; save();
  go('learn'); view.scrollTop = 0;
}

// ---- Inicio ----
// La lección que toca y su botón: en Aprender, en la elección de componente y (en el celular) en el curso. La misma en las tres.
// donde: lo que hay que decir antes del mundo porque la pantalla no lo dice ya ('curso', 'componente' o nada).
function continueCardHTML(c, cur, donde = '') {
  const ui = c.units.findIndex(u => u.lessons.includes(cur)), u = c.units[ui], w = WORLDS[u.world] || { name: u.title };
  const de = [donde === 'curso' && c.name, donde && c.blocks?.find(b => b.id === u.block)?.name].filter(Boolean).join(', '), va = c.units.some(x => x.block === u.block && x.lessons.some(isDone));
  return `<section class="ap-sigue" aria-label="Sigue aprendiendo"><p>${de ? `${esc(de)}, mundo` : 'Mundo'} ${worldNo(c, ui)}</p>
    <h2>${esc(cur.title)}</h2><p>${esc(w.name)}</p>
    <div class="ap-ir"><button class="btn" type="button" data-continue>${va ? 'Continuar' : 'Empezar'}</button><span>Cerca de ${lessonPlan(cur).mins} min</span></div></section>`;
}

// La lección que sigue en el último curso abierto o, si ya lo terminó, en otro de los suyos.
const hmSigue = mine => {
  const c = typeof courseById === 'function' && courseById(S.course), orden = [...mine].sort((x, y) => (y === c) - (x === c));
  for (const x of orden) { const cur = currentLesson(x); if (cur) return { c: x, cur }; }   // terminado el último, sigue otro de los suyos
  return null;
};
// Arriba de Aprender: lo que sigue, con la lámina de su mundo; sin lección pendiente, el robot invita a elegir un curso.
function hmSigueHTML(mine, sg = hmSigue(mine)) {
  if (!sg) return `<section class="ap-hero ap-primer"><div class="ap-sigue"><h2>${mine.length ? '¿Qué quieres aprender ahora?' : 'Elige tu primer curso'}</h2><p>${mine.length ? 'Vas al día. Abre otro curso o repasa uno tuyo.' : 'Cada lección se aprende moviendo las cosas, desde cero.'}</p><div class="ap-ir"><button class="btn" type="button" data-hm-cursos>Ver los cursos</button></div></div><span class="ap-robot" aria-hidden="true">${mascotSVG(mine.length ? 'cheer' : 'hola')}</span></section>`;
  const u = sg.c.units.find(x => x.lessons.includes(sg.cur));
  return `<section class="ap-hero">${continueCardHTML(sg.c, sg.cur, 'curso')}<span class="ap-lam wnode-art" aria-hidden="true">${(WORLDS[u?.world] || {}).art || ''}</span></section>`;
}

// Saludo según la hora. Pura.
const hmSaludo = h => (h < 5 ? 'Buenas noches' : h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches');
// La meta de hoy, dicha en lecciones (10 XP cada una). Pura.
const hmMeta = (hoy, meta) => {
  const n = Math.ceil((meta - hoy) / 10), son = n === 1 ? 'una lección' : `${n} lecciones`;
  return hoy >= meta ? `Cumpliste la meta de hoy: <b>${hoy} XP</b>.` : hoy ? `Hoy llevas <b>${hoy} de ${meta} XP</b>. Con ${son} cumples la meta.` : `Tu meta de hoy son <b>${meta} XP</b>: más o menos ${son}.`;
};
// Filtros del Inicio: para qué sirve cada curso. Pura.
const HM_FILTROS = [['todos', 'Todos'], ['entrar', 'Entrar a la U', ['preuda', 'preicfes']], ['carrera', 'Para la carrera', ['aritmetica', 'algebra', 'trig', 'calc', 'geo', 'euc', 'int', 'lin', 'fis']]];
const hmPasa = (c, f) => { const x = HM_FILTROS.find(y => y[0] === f); return !x || !x[2] || x[2].includes(c.id); };
let hmFiltro = 'todos';
// Tarjeta de un curso: su figura sobre un disco. La usan «Más cursos» y el Inicio de docentes y gestores (js/equipo.js).
const cursoEscena = c => `<span class="hc-esc"><span class="hc-plato" aria-hidden="true"><i class="pl-lado"></i><span class="pl-cara"></span></span><span class="hc-art">${courseArt(c, 'xl')}</span></span>`;
const cursoCifras = (c, n) => `<span class="hc-stats">${ICON.book}${n} lecciones<span class="hc-ex"><span aria-hidden="true">· </span>${courseExercises(c)} ejercicios</span></span>`;
// Un curso suyo, en una fila: qué sigue y cuánto lleva. En Aprender y en la lista de cursos.
function cursoFilaHTML(c) {
  const ls = lessonsOf(c), d = ls.filter(isDone).length, cur = currentLesson(c), a = accesoCurso(Cuenta.accesos, c.id);
  const libre = SIN_CANDADOS || cuentaEsAdmin() || !Cuenta.user;
  const pronto = libre ? '' : { vencido: 'Tu acceso venció', prueba_vencida: 'Tu prueba terminó', ninguno: 'No está en tu plan' }[a.estado] || (a.estado === 'pago' && a.dias != null && a.dias <= 7 ? `Tu acceso vence en ${diasTexto(a.dias)}` : '');
  return `<li><button class="ap-curso" type="button" data-open="${c.id}">${courseArt(c, 'lg')}<span class="ap-ct"><b>${esc(c.name)}</b><small>${cur ? `${d ? 'Sigue' : 'Empieza'}: ${esc(cur.title)}` : 'Curso completado'}</small>${pronto ? `<small class="ap-vence">${pronto}</small>` : ''}</span>
    <span class="ap-av"><span class="mini-bar" aria-hidden="true"><i style="width:${(d / ls.length) * 100}%"></i></span><small>${d} de ${ls.length} lecciones</small></span>${ICON.right}</button></li>`;
}
// Un día de la semana: hecho (chulo), hoy (aro azul) o vacío, con los XP para el lector de pantalla. Pura salvo el icono.
const hmDia = (x, xp) => `<li class="${x.lit ? 'lit' : ''}${x.today ? ' today' : ''}"${x.today ? ' aria-current="date"' : ''}><span class="ap-d" aria-hidden="true">${x.lit ? ICON.check : ''}</span><small>${x.l}</small><span class="hm-sr">${x.lit ? `con actividad${xp ? `, ${xp} XP` : ''}` : 'sin actividad'}</span></li>`;

// Aro de avance alrededor de una figura.
const aroHTML = (p, dentro, cls = '') => `<span class="aro ${cls}" style="--p:${Math.max(0, Math.min(1, p)).toFixed(3)}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" pathLength="1"/><circle class="v" cx="50" cy="50" r="45" pathLength="1"/></svg><span class="aro-in">${dentro}</span></span>`;

function renderHome() {
  if (rolEquipo()) return renderHomeEquipo();   // js/equipo.js: docentes y gestores
  const mine = misCursos(), sg = hmSigue(mine), now = new Date(), hoy = todayXP(), name = (S.name || '').trim().split(/\s+/)[0], racha = streakNow();
  const y = $('.hm', view) ? view.scrollTop : 0, sem = dkSemana(dkActive(now), now).map(x => (x.today && hoy ? { ...x, lit: true } : x)), b = activeTutorias(S.tutorias, +now)[0], nx = b ? null : nextFree(+now, []);
  const otros = cursosVisibles().filter(c => !mine.includes(c)), plan = sg && prPlan(sg.c), reto = plan?.hoy.tipo === 'reto' && lessonsOf(sg.c).some(isDone) ? plan : null;
  view.innerHTML = `<div class="home"><div class="hm ap">
    <h1>${hmSaludo(now.getHours())}${name ? `, ${esc(name)}` : ''}</h1>
    ${hmSigueHTML(mine, sg)}
    ${diagIcfInicioHTML()}${simulacrosHTML()}${metasHTML()}
    <div class="ap-cols">
      <section class="ap-sem" aria-label="Tu semana"><h2>Tu semana</h2><ol>${sem.map(x => hmDia(x, x.today ? hoy : (S.days || {})[x.k])).join('')}</ol><p>${hmMeta(hoy, S.goal)}</p>
        <div class="ap-cifras"><button class="hm-racha" type="button" data-dk="streak">${ICON.flame}<span>${racha ? `<b>${racha} ${racha === 1 ? 'día' : 'días'}</b> de racha` : 'Empieza tu racha hoy'}</span>${ICON.right}</button><span class="hm-total">${shortNum(S.xp)} XP en total</span></div></section>
      ${mine.length ? `<section class="ap-tus"><h2>Tus cursos</h2><ul class="ap-lista">${mine.map(cursoFilaHTML).join('')}</ul></section>` : ''}
      ${reto ? `<section class="ap-hoy"><h2>Para practicar hoy</h2><ul class="pr-lista"><li><button type="button" data-ap-reto><i class="pr-i" aria-hidden="true">${ICON.gym || ICON.bolt}</i><span><b>${esc(reto.tit)}</b><small>${reto.dice}</small></span>${ICON.right}</button></li>
        <li><button type="button" data-dk="practicar"><i class="pr-i" aria-hidden="true">${ICON.target}</i><span><b>Más formas de practicar</b><small>Gimnasio, evaluaciones y simulacros</small></span>${ICON.right}</button></li></ul></section>` : ''}
    </div>
    ${otros.length ? `<section class="hm-cursos"><div class="hm-fila"><h2 class="home-h2">${mine.length ? 'Más cursos' : 'Cursos'}</h2><div class="hm-filtros" role="group" aria-label="Filtrar cursos">${HM_FILTROS.filter(f => otros.some(c => hmPasa(c, f[0]))).map(f => `<button type="button" data-hm="${f[0]}" aria-pressed="${f[0] === hmFiltro}">${f[1]}</button>`).join('')}</div></div>
      <div class="home-courses"></div></section>` : ''}
    ${rutasHTML()}
    <section class="hm-ase"><span class="hm-cal" aria-hidden="true">${(() => { const d = b ? tuDate(b.date) : nx ? tuDate(nx.date) : now; return `<small>${TU_MON[d.getMonth()]}</small><b>${d.getDate()}</b>`; })()}</span><div><h2>${b ? 'Tu próxima asesoría' : '¿Te enredas con un tema?'}</h2>
        <p>${b ? `<b>${esc(dayLabel(b.date, +now))}, ${hourLabel(b.time)}</b> · ${esc(tuCourse(b.course)?.name || 'Asesoría')}` : nx ? `Hay cupo con un profe: <b>${esc(dayLabel(nx.date, +now))}, ${hourLabel(nx.time)}</b>` : 'No quedan cupos esta semana.'}</p>
        <button class="btn ghost" type="button" data-dk="tutorias">${b ? 'Ver mi asesoría' : 'Separar asesoría'}</button></div></section>
    ${installEvt && !S.hideInstall ? `<section class="install-banner">
      <img src="icons/zuka-color-192.png" alt="" width="44" height="44">
      <div><b>Instala Zuka</b><p>Ábrela como app, incluso sin conexión.</p></div>
      <button class="btn brand sm" data-install>Instalar</button>
      <button class="icon-btn" data-hide-install aria-label="Ocultar">${ICON.x}</button>
    </section>` : ''}
  </div></div>`;
  metasBind(view); simulacrosBind(view); simIcfBind(view);
  $('.ap-hero [data-continue]', view)?.addEventListener('click', () => startLesson(sg.c, sg.cur));
  $('[data-hm-cursos]', view)?.addEventListener('click', () => ($('.hm-cursos', view) || $('.ap-tus', view))?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  $('[data-ap-reto]', view)?.addEventListener('click', () => { S.course = sg.c.id; save(); startReto(sg.c, reto.hoy.item); });
  $('.ap-tus', view)?.querySelectorAll('[data-open]').forEach(k => { k.onclick = () => openCourse(k.dataset.open); });
  const pintaCursos = () => {
    if (!otros.some(c => hmPasa(c, hmFiltro))) hmFiltro = 'todos';
    const caja = $('.home-courses', view);
    caja.innerHTML = otros.filter(c => hmPasa(c, hmFiltro)).map(c => `<button class="hc-card" data-open="${c.id}" data-inclina style="--c:${c.color}" aria-label="${esc(c.name)}">${cursoEscena(c)}
        <span class="hc-body"><b>${esc(c.name)}</b><span class="hc-tag">${esc(c.tagline || '')}</span>${cursoCifras(c, lessonsOf(c).length)}<span class="hc-go">Empezar ${ICON.right}</span></span></button>`).join('');
    view.querySelectorAll('[data-hm]').forEach(k => k.setAttribute('aria-pressed', k.dataset.hm === hmFiltro));
    caja.querySelectorAll('[data-open]').forEach(k => { k.onclick = () => openCourse(k.dataset.open); });
    inclina(caja);
  };
  view.querySelectorAll('[data-hm]').forEach(k => k.onclick = () => { hmFiltro = k.dataset.hm; pintaCursos(); });
  if (otros.length) pintaCursos();
  rutasBind(view); dkBind(view);
  $('[data-install]', view)?.addEventListener('click', promptInstall);
  $('[data-hide-install]', view)?.addEventListener('click', () => { S.hideInstall = true; save(); renderHome(); });
  view.scrollTop = y;
}
// Lo que se inclina hacia el puntero (solo ratón; nada con «reducir movimiento»).
function inclina(raiz) {
  if (!raiz || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  raiz.querySelectorAll('[data-inclina]').forEach(e => {
    e.onpointermove = ev => { const r = e.getBoundingClientRect(); e.style.setProperty('--ry', `${((ev.clientX - r.left) / r.width - .5) * 12}deg`); e.style.setProperty('--rx', `${(.5 - (ev.clientY - r.top) / r.height) * 10}deg`); };
    e.onpointerleave = () => { e.style.setProperty('--rx', '0deg'); e.style.setProperty('--ry', '0deg'); };
  });
}

// ---- la lista de cursos (?tab=cursos y el «Cursos» del gestor): las mismas filas de Aprender ----
function renderMyCourses() {
  const mine = misCursos(), cole = cuentaDeColegio();
  view.innerHTML = `<div class="mycourses"><div class="ap">
    <header class="ap-cab"><h1>Tus cursos</h1><button class="btn ${mine.length ? 'ghost' : 'brand'} sm mc-more" type="button" data-home${mine.length ? ' aria-label="Comprar más cursos"' : ''}>${mine.length ? 'Más cursos' : 'Explorar cursos'}</button></header>
    ${mine.length ? `<section class="ap-tus"><ul class="ap-lista">${mine.map(cursoFilaHTML).join('')}</ul></section>`
    : `<div class="m-empty">${mascotSVG('duda')}<p>${cole ? 'Cuando tu institución te asigne un curso, aparecerá aquí.' : cursosConAcceso().length ? 'Tu prueba está en Aprender. Cuando abras un curso, aparecerá aquí.' : 'Cuando empieces o compres un curso, aparecerá aquí.'}</p></div>`}
  </div></div>`;
  $('[data-home]', view).onclick = () => openTienda('cursos');
  view.querySelectorAll('[data-open]').forEach(k => { k.onclick = () => openCourse(k.dataset.open); });
  view.scrollTop = 0;
}

// Cabecera de un curso o de un componente: figura, nombre y avance.
function courseHeadHTML(c, block) {
  const ls = block ? lessonsOf(c).filter(l => blockOf(c, l) === block.id) : lessonsOf(c), d = ls.filter(isDone).length;
  const cuenta = d ? `${d} de ${ls.length} lecciones` : `${ls.length} lecciones`, dice = block ? block.desc : c.tagline;
  return `<header class="cu-cab">${(block && blockArt(c, block)) || courseArt(c, 'lg')}<div><h1>${esc(block ? block.name : c.name)}</h1>
      <p>${block ? `${esc(c.name)}. ` : ''}${cuenta}</p>${!d && dice ? `<p class="cu-dice">${esc(dice)}</p>` : ''}</div>
    <span class="mini-bar" aria-hidden="true"><i style="width:${(d / ls.length) * 100}%"></i></span></header>`;
}

// ---- la pesa del gimnasio ----
// Mancuerna en relieve sobre una base (pedido del 2026-11-19): discos con costado y cara, en los colores del curso
// (--g1..--g4, de ART_PAL; ver gymFabColors); la base toma los tonos del tema (--gb*, --gd*, en css/styles.css).
// Se dibuja con el eje horizontal y luego se inclina; la cara visible de los discos mira a la izquierda.
const GYM_3D = (() => {
  const plate = (x0, x1, face) => `<rect x="${Math.min(x0, x1)}" y="-13" width="${Math.abs(x1 - x0)}" height="26" fill="url(#gf-g)"/>
    <rect x="${Math.min(x0, x1)}" y="-13" width="${Math.abs(x1 - x0)}" height="26" fill="url(#gf-s)"/>
    <ellipse cx="${x1}" cy="0" rx="4.6" ry="13" fill="url(#gf-g)"/><ellipse cx="${x1}" cy="0" rx="4.6" ry="13" fill="url(#gf-s)"/>
    <ellipse cx="${x0}" cy="0" rx="4.6" ry="13" fill="url(#gf-g)"/><ellipse cx="${x0}" cy="0" rx="4.6" ry="13" fill="#fff" opacity=".38"/>
    ${face ? `<ellipse cx="${x0 - .3}" cy="0" rx="1.6" ry="3.8" style="fill:var(--g4)" opacity=".5"/>` : ''}`;
  return `<svg class="gf-art" viewBox="0 0 64 64" aria-hidden="true">
  <defs>
    <linearGradient id="gf-g" gradientUnits="userSpaceOnUse" x1="-20" y1="0" x2="20" y2="0">
      <stop offset="0" style="stop-color:var(--g1)"/><stop offset=".5" style="stop-color:var(--g2)"/><stop offset="1" style="stop-color:var(--g3)"/></linearGradient>
    <linearGradient id="gf-s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" style="stop-color:var(--g4)" stop-opacity=".35"/></linearGradient>
    <radialGradient id="gf-b" cx=".5" cy=".35" r=".7">
      <stop offset="0" style="stop-color:var(--gb1)"/><stop offset="1" style="stop-color:var(--gb2)"/></radialGradient>
    <radialGradient id="gf-d" cx=".5" cy=".3" r=".75">
      <stop offset="0" style="stop-color:var(--gd1)"/><stop offset="1" style="stop-color:var(--gd2)"/></radialGradient>
    <radialGradient id="gf-h" cx=".5" cy=".5" r=".5">
      <stop offset="0" style="stop-color:var(--g2)" stop-opacity=".55"/><stop offset=".6" style="stop-color:var(--g3)" stop-opacity=".2"/><stop offset="1" style="stop-color:var(--g3)" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="32" cy="52" rx="30" ry="11" fill="url(#gf-h)"/>
  <ellipse cx="32" cy="48" rx="25" ry="10.5" fill="url(#gf-b)"/>
  <ellipse cx="32" cy="47.2" rx="25" ry="10.5" fill="none" style="stroke:var(--grim)" stroke-width=".8"/>
  <ellipse cx="32" cy="47.5" rx="19" ry="7.4" fill="url(#gf-d)"/>
  <ellipse cx="33" cy="47" rx="12" ry="3.6" style="fill:var(--g4)" opacity=".3"/>
  <g class="gf-db"><g transform="translate(32 28) rotate(-36)">
    ${plate(10, 19, false)}
    <rect x="-10" y="-3.6" width="20" height="7.2" rx="1" fill="url(#gf-g)"/><rect x="-10" y="-3.6" width="20" height="7.2" rx="1" fill="url(#gf-s)"/>
    ${plate(-19, -10, true)}
  </g></g>
</svg>`;
})();

// Degradado de la pesa: tono claro → color del curso → su acento; --g4 es la sombra.
function gymFabColors(c) {
  const p = (typeof ART_PAL !== 'undefined' && ART_PAL[c.id]) || {};
  return `--c:${c.color};--g1:${p.soft || c.color};--g2:${p.blue || c.color};--g3:${p.sun || c.color};--g4:${p.deep || c.color}`;
}
