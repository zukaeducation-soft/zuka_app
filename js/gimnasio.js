// Gimnasio (spec 2026-11-19-gimnasio, pruebas tests/gimnasio.test.js): retos un poco más difíciles que los de las lecciones,
// guiados por un entrenador. Cada reto es un problema de varios pasos; cada paso es un juego gráfico ya existente con una sola
// ronda armada para ese paso, una sugerencia del entrenador (qué hacer y por qué) y dos ayudas que salen al fallar. Lo que sale
// bien queda escrito en el cuaderno: al final se ve el procedimiento completo y la estrategia. Aquí no se pierden vidas.
// Reto nuevo = solo datos en GYM_RETOS; `after` son las lecciones que lo abren (basta una hecha, o todas con `todas: true`);
// `usa`, lecciones de otros mundos cuya idea hace falta (la portada las nombra).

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
// Con `todas` (Aritmética, spec 2026-12-28-gimnasio-aritmetica) hace falta haber hecho todas las lecciones que el reto usa.
const gymOpen = (r, done, unlockAll) => !!unlockAll || r.after[r.todas ? 'every' : 'some'](id => !!(done || {})[id]);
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
      coach: `Calentamiento con «${l.title}». Antes de mover nada, recuerda la idea de la lección y lee bien qué pide el enunciado.`,
      get hints() { return [ex.hint || 'Lee el enunciado otra vez: ¿qué te pide exactamente?', `La idea está en la explicación de «${l.title}»: piensa cómo se usaba allí.`]; },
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
    title: `Calentamiento · ${w.name}`, strategy: 'Recuerda la idea de la lección antes de mover nada.',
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
// «También usa»: las lecciones de otros mundos que el reto necesita.
const gymUsa = (c, r) => { const l = (r.usa || []).map(id => lessonsOf(c).find(x => x.id === id)).filter(Boolean); return l.length ? `<p class="gym-usa"><small>También usa</small>${l.map(x => `<span>${esc(x.title)}</span>`).join('')}</p>` : ''; };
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
    const open = isOpen(r), best = mine[r.id]?.best, key = !r.warm && lessonsOf(c).find(l => r.after.includes(l.id) && !(r.todas && (S.done || {})[l.id])), i = uiDe(r);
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
      <button class="world-back" data-back-pr>${ICON.back}<span>Practicar</span></button>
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
  $('[data-back-pr]', view).onclick = () => go('practicar');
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
    ${lecTop(r.title, `<ol class="gym-seg" aria-label="Pasos del reto">${r.steps.map((s, i) => `<li><span class="pz-sr-gym">Paso ${i + 1}: ${esc(s.title)}</span></li>`).join('')}</ol>`)}
    <div class="lesson-body"></div>
    <div class="lesson-foot"><button class="btn main">Empezar</button></div>
    <div class="feedback" role="status"></div>
  </div>`;
  ov.classList.add('open');
  document.body.classList.add('in-lesson');
  const root = $('.lesson', ov), body = $('.lesson-body', ov), btn = $('.btn.main', ov), fb = $('.feedback', ov), segs = [...ov.querySelectorAll('.gym-seg li')];
  const avanza = n => segs.forEach((s, i) => { s.className = i < n ? (helps[i] ? 'ok ayuda' : 'ok') : i === n ? 'now' : ''; if (i === n) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });

  lecSonido(root);
  let closeConcept = null, soltarEscena = null;
  const conceptOf = s => (s.concept && typeof CONCEPTOS !== 'undefined' && CONCEPTOS[s.concept]) || null;
  const teardown = () => { closeConcept?.(); closeConcept = null; soltarEscena?.(); soltarEscena = null; handle?.destroy?.(); handle = null; lecPieLimpia(root); };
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
      <div class="gym-cols"><div class="gym-problem">${tex(r.problem)}${gymUsa(c, r)}</div>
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
    monta(s);
    btn.onclick = check;
  }

  // Deja el juego del paso listo desde cero (al llegar al paso, o al reintentar uno que ya gastó sus intentos).
  function monta(s) {
    soltarEscena?.(); handle?.destroy?.();
    const caja = $('.gym-ex', body);
    caja.innerHTML = '';
    handle = renderExercise(caja, s.ex, ok => { btn.disabled = !ok; });
    lecPie(root);
    soltarEscena = lecAjusta($('.ex-area', caja));
  }

  function showFb(kind, html, label, then) {
    fb.className = `feedback show ${kind}`;
    fb.innerHTML = `<div class="fb-in"><div class="fb-txt">${html}</div><button class="btn">${label}</button></div>`;
    root.classList.add('fb-open');
    $('.btn', fb).focus({ preventScroll: true });
    lecAvisoSitio(body, fb, $('.lesson-foot', ov));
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
      // En Aritmética (`todas`), antes de la ayuda va lo que falla en esa respuesta: el aviso del juego.
      const dice = r.todas && typeof errorTipico === 'function' ? errorTipico(s.ex, handle.state?.()) : '';
      $('[data-concept]', body)?.classList.add('pulse');   // atascado: el concepto está a un toque
      return showFb('bad', `<div class="fb-head"><span class="fb-icon">${ICON.bulb}</span><h4>Todavía no. Te ayudo</h4></div>
        ${dice ? `<p class="fb-exp gym-dice">${tex(dice)}</p>` : ''}<p class="fb-exp">${tex(h)}</p>`, 'Intentar de nuevo', () => { btn.disabled = true; if (sinReintento(s.ex)) monta(s); coach(h,`Ayuda ${helps[pos]} de ${s.hints.length} · ${s.title}`); });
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
      <ul class="fin-lista">
        <li><span class="fin-ico oro">${ICON.star}</span><span><b>Estrellas</b><small>${prev && stars > prev ? `Antes: ${prev}` : ayudas ? `Con ${ayudas} ${ayudas === 1 ? 'ayuda' : 'ayudas'}` : 'Sin ayudas'}</small></span><em>${stars} de 3</em></li>
        <li><span class="fin-ico">${ICON.bolt}</span><span><b>Experiencia</b><small>${xp ? 'Suma a la meta de hoy' : 'Repetir un calentamiento no suma'}</small></span><em>+${xp} XP</em></li>
        ${newStreak ? `<li><span class="fin-ico racha">${ICON.flame}</span><span><b>Racha de ${S.streak} ${S.streak === 1 ? 'día' : 'días'}</b><small>${S.streak === 1 ? 'Vuelve mañana para que crezca' : 'Hoy ya cuenta'}</small></span></li>` : ''}
      </ul>
      ${r.answer ? `<div class="gym-answer"><small>Respuesta</small><p>${tex(r.answer)}</p></div>` : ''}
      ${strat()}
      <p class="gym-wrap">${tex(r.wrap)}</p>
      <section class="gym-notes"><h3>Tu procedimiento</h3><ol>${notes.map(n => `<li>${tex(n)}</li>`).join('')}</ol></section>
    </div>`;
    btn.textContent = 'Volver al gimnasio'; btn.disabled = false; btn.onclick = lecCalma(() => close(), 600);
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
