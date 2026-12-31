// Tú (spec 2026-12-30-interfaz-nueva, etapa 4): encabezado, plan, actividad y logros. Lo arma renderProfile (js/app.js); aquí, las
// cuentas puras (tests/perfil.test.js, tests/etapa-4.test.js) y cada pieza.

// ---------- cuentas puras ----------
// XP para llegar al nivel n: 0, 50, 150, 300, 500…
const pfXpDe = n => 25 * n * (n - 1);
const PF_TITULOS = ['Aprendiz', 'Explorador', 'Estratega', 'Analista', 'Maestro'];   // cambia cada tres niveles
function pfNivel(xp) {
  let n = 1; while (pfXpDe(n + 1) <= xp) n++;
  const a = pfXpDe(n), b = pfXpDe(n + 1);
  return { n, titulo: PF_TITULOS[Math.min(PF_TITULOS.length - 1, Math.floor((n - 1) / 3))], p: (xp - a) / (b - a), falta: b - xp };
}
// Últimas `semanas` semanas (lunes a domingo): [{ key, xp, hoy, futuro }]. `dias`: XP por día; `activos`: días con actividad sin XP anotado.
function pfMapa(dias, activos, now, semanas = 18) {
  const lead = (now.getDay() + 6) % 7, base = lead + (semanas - 1) * 7;
  return Array.from({ length: semanas * 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - base + i), key = dayKey(d);
    return { key, d, xp: (dias || {})[key] || 0, lit: !!(dias || {})[key] || activos.has(key), hoy: i === base, futuro: i > base };
  });
}
// De 0 a 4 según la meta del día.
const pfFuerza = (x, meta) => (!x.lit ? 0 : x.xp >= meta * 2 ? 4 : x.xp >= meta ? 3 : x.xp >= meta / 2 ? 2 : 1);
const PF_METAS = [10, 20, 30, 50];
// Logros: cada uno con su avance. x: { hechas, mundos, racha, xp, retos, estrellas, examenes, respondidas, aciertos, clases }.
const PF_LOGROS = [
  ['primera', 'check', 'Primer paso', 'Termina tu primera lección', 1, x => x.hechas], ['diez', 'book', 'En marcha', 'Termina 10 lecciones', 10, x => x.hechas], ['cincuenta', 'book', 'Imparable', 'Termina 50 lecciones', 50, x => x.hechas],
  ['mundo', 'star', 'Mundo completo', 'Termina todas las lecciones de un mundo', 1, x => x.mundos], ['cinco', 'star', 'Cinco mundos', 'Completa 5 mundos', 5, x => x.mundos],
  ['racha3', 'flame', 'Tres seguidos', 'Estudia 3 días seguidos', 3, x => x.racha], ['racha7', 'flame', 'Semana entera', 'Estudia 7 días seguidos', 7, x => x.racha], ['racha30', 'flame', 'Mes de hierro', 'Estudia 30 días seguidos', 30, x => x.racha],
  ['xp500', 'bolt', '500 XP', 'Junta 500 de experiencia', 500, x => x.xp], ['xp2000', 'bolt', '2.000 XP', 'Junta 2.000 de experiencia', 2000, x => x.xp],
  ['reto', 'gym', 'Primer reto', 'Supera un reto del gimnasio', 1, x => x.retos], ['estrellas', 'gym', 'Treinta estrellas', 'Gana 30 estrellas en el gimnasio', 30, x => x.estrellas],
  ['examen', 'trophy', 'A prueba', 'Saca 60 % o más en una evaluación', 1, x => x.examenes], ['punteria', 'target', 'Puntería', 'Responde bien 100 ejercicios', 100, x => x.aciertos],
];
const pfLogros = x => PF_LOGROS.map(([id, icono, t, p, meta, f]) => { const v = Math.max(0, f(x) || 0); return { id, icono, t, p, meta, v: Math.min(meta, v), ok: v >= meta }; });

// Los tres que están más cerca de conseguirse (con algo de avance van primero). Pura.
const pfCercanos = xs => xs.filter(x => !x.ok).sort((a, b) => b.v / b.meta - a.v / a.meta).slice(0, 3);

// ---------- piezas ----------
const pfMiles = n => n.toLocaleString('es-CO');
const PF_COLORES = ['#0066ff', '#00c9ef', '#00c990', '#78e600', '#082344'];   // la gama de Zuka
const PF_COL_T = ['Azul', 'Cian', 'Turquesa', 'Lima', 'Azul profundo'];
const PF_POSES = [['letra', 'Tu inicial'], ['think', 'Robot pensando'], ['cheer', 'Robot celebrando']];
// Llega de la nube: solo se aceptan los colores y figuras de la lista (un color de la paleta vieja pasa al primero).
const pfCarne = (k = S.carne || {}) => ({ pose: PF_POSES.some(p => p[0] === k.pose) ? k.pose : 'letra', color: PF_COLORES.includes(k.color) ? k.color : PF_COLORES[0] });
// Antes de repintar: guarda foco, nombre a medias y desplazamientos; devuelve lo que los repone. Si no se veía Tú o cambió la cuenta, de cero.
function pfGuarda() {
  const uid = Cuenta.user?.id || '', f = document.activeElement, dentro = $('.pf', view) && view.contains(f);
  if (!$('.pm-mapa', view) || pfVer.uid !== uid) { pfVer = { edita: false, dia: null, uid }; return () => {}; }
  const y = view.scrollTop, x = $('.pm-mapa', view).scrollLeft, nom = $('.name-input', view), en = dentro && f === nom, v = nom.value, cur = en ? [nom.selectionStart, nom.selectionEnd] : null, todos = $('.lg-mas', view)?.open;
  const sel = !dentro || en ? '' : ['.pm-mapa', '.lg-mas > summary', '[data-settings]', '[data-ajustes]'].find(s => f.matches(s)) || [...f.attributes].filter(t => t.name.startsWith('data-') && t.value).map(t => `[${t.name}="${CSS.escape(t.value)}"]`).join('');
  return () => {
    if (todos != null && $('.lg-mas', view)) $('.lg-mas', view).open = todos;
    $('.pm-mapa', view).scrollLeft = x; view.scrollTop = y;
    if (en) { const n = $('.name-input', view); n.value = v; n.focus({ preventScroll: true }); n.setSelectionRange(...cur); } else if (sel) $(sel, view)?.focus({ preventScroll: true });
  };
}
let pfVer = { edita: false, dia: null, uid: null };   // lo que se mira; no se guarda
const pfCara = k => (k.pose === 'letra' ? `<span class="py-letra">${esc(([...(S.name || 'Z')][0]).toUpperCase())}</span>` : mascotSVG(k.pose));
function pfDatos() {
  const all = cursosConAcceso().flatMap(lessonsOf), gym = Object.values(S.gym || {});
  return { total: all.length, hechas: all.filter(isDone).length, mundos: cursosConAcceso().flatMap(c => c.units).filter(u => u.lessons.length && u.lessons.every(isDone)).length, racha: Math.max(S.maxStreak || 0, streakNow()), xp: S.xp,
    retos: Object.keys(S.gym || {}).filter(id => !id.startsWith('cal-') && S.gym[id].best > 0).length, estrellas: gym.reduce((t, g) => t + (g.best || 0), 0), examenes: Object.values(S.exams || {}).filter(e => e.best >= 60).length, respondidas: S.answered, aciertos: S.correct };
}
const pfFigHTML = k => `<span class="py-fig${['#0066ff', '#082344'].includes(k.color) ? ' claro' : ''}" style="--k:${esc(k.color)}">${pfCara(k)}</span>`;
function pfCabHTML() {
  const k = pfCarne(), v = pfNivel(S.xp), fija = cuentaFija();
  return `<section class="pf-yo"><button type="button" class="py-cambia" data-cn="edita" aria-expanded="${pfVer.edita}" aria-label="Cambiar mi figura">${pfFigHTML(k)}<i aria-hidden="true">${ICON.edit}</i></button>
    <div class="py-d"><h1 class="hm-sr">Tú</h1><label class="py-nom"><span class="hm-sr">Tu nombre</span><input class="name-input" value="${esc(S.name)}" placeholder="Escribe tu nombre" maxlength="24" autocomplete="given-name"${fija ? ' readonly title="Lo cambia tu institución"' : ''}></label>
      <p class="py-niv"><b>Nivel ${v.n}</b> · ${v.titulo} · ${pfMiles(S.xp)} XP</p><span class="py-barra" role="img" aria-label="Te faltan ${v.falta} XP para el nivel ${v.n + 1}"><i style="width:${(v.p * 100).toFixed(1)}%"></i></span><p class="py-xp">Te faltan ${pfMiles(v.falta)} XP para el nivel ${v.n + 1}</p></div>
    <button class="py-aj" type="button" data-settings aria-label="Ajustes">${ICON.gear}<span>Ajustes</span></button>
    ${pfVer.edita ? `<div class="py-edita"><p>Figura</p><div class="py-op" role="group" aria-label="Figura">${PF_POSES.map(([p, t]) => `<button type="button" data-pose="${p}" aria-pressed="${p === k.pose}" aria-label="${t}">${pfFigHTML({ pose: p, color: k.color })}</button>`).join('')}</div>
      <p>Color</p><div class="py-op" role="group" aria-label="Color">${PF_COLORES.map((c, i) => `<button type="button" class="col" data-color="${c}" style="--k:${c}" aria-pressed="${c === k.color}" aria-label="${PF_COL_T[i]}"></button>`).join('')}</div></div>` : ''}</section>`;
}
// La meta de hoy, la racha y el mapa de las últimas semanas. La meta se cambia en Ajustes.
function pfActividadHTML() {
  const hoy = todayXP(), ya = hoy >= S.goal, now = new Date(), m = pfMapa(S.days, dkActive(now), now), n = streakNow(), dias = m.filter(x => x.lit).length;
  const meses = Array.from({ length: 18 }, (_, s) => { const d = m[s * 7].d, a = s ? m[(s - 1) * 7].d : null; return !a || a.getMonth() !== d.getMonth() ? d.toLocaleDateString('es', { month: 'short' }).replace('.', '') : ''; });
  return `<section class="pf-c pf-act"><div class="pf-cab"><h2>Tu actividad</h2><button class="pf-mas" type="button" data-dk="streak">Ver el mes</button></div>
    <div class="pm-hoy"><p><b>${ya ? 'Meta de hoy cumplida' : 'Meta de hoy'}</b><span>${hoy} de ${S.goal} XP</span></p><span class="py-barra" role="img" aria-label="${hoy} de ${S.goal} XP hoy"><i style="width:${Math.min(100, hoy / S.goal * 100).toFixed(1)}%"></i></span><button class="pf-mas" type="button" data-ajustes>Cambiar meta</button></div>
    <dl class="pm-cifras"><div class="fuego"><dt>Racha</dt><dd>${n} ${n === 1 ? 'día' : 'días'}</dd></div><div><dt>La más larga</dt><dd>${Math.max(S.maxStreak || 0, n)} ${Math.max(S.maxStreak || 0, n) === 1 ? 'día' : 'días'}</dd></div><div><dt>En 18 semanas</dt><dd>${dias} ${dias === 1 ? 'día' : 'días'}</dd></div></dl>
    <div class="pm-mapa" tabindex="0" role="group" aria-label="Actividad por día. Usa las flechas."><div class="pm-meses" aria-hidden="true">${meses.map((t, s) => `<span style="grid-column:${s + 1}">${t}</span>`).join('')}</div><div class="pm-g">${m.map((x, i) => (x.futuro ? '<span class="no"></span>' : `<button type="button" tabindex="-1" data-dia="${i}" class="f${pfFuerza(x, S.goal)}${x.hoy ? ' hoy' : ''}" aria-label="${x.d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })}: ${x.lit ? (x.xp ? `${x.xp} XP` : 'con actividad') : 'sin actividad'}"></button>`)).join('')}</div></div>
    <p class="pm-dia" role="status">Toca un día para ver cuánto hiciste.</p></section>`;
}
function pfLogrosHTML() {
  const xs = pfLogros(pfDatos()), ok = xs.filter(x => x.ok), cerca = pfCercanos(xs), resto = [...ok, ...xs.filter(x => !x.ok && !cerca.includes(x))];
  const fila = x => `<li class="${x.ok ? 'ok' : ''}"><span class="lg-i" aria-hidden="true">${x.ok ? ICON.check : ICON[x.icono] || ICON.star}</span><span class="lg-t"><b>${x.t}</b><small>${x.p}</small></span>
    ${x.ok ? '<span class="lg-n">Conseguido</span>' : `<span class="lg-n">${pfMiles(x.v)} de ${pfMiles(x.meta)}</span><span class="py-barra" aria-hidden="true"><i style="width:${(x.v / x.meta * 100).toFixed(1)}%"></i></span>`}</li>`;
  return `<section class="pf-c pf-logros"><div class="pf-cab"><h2>Logros</h2><p>${ok.length} de ${xs.length}</p></div>${cerca.length ? `<ul class="pf-lg">${cerca.map(fila).join('')}</ul>` : ''}
    ${resto.length ? `<details class="lg-mas"${cerca.length ? '' : ' open'}><summary>${ok.length ? 'Ver todos los logros' : 'Ver los que siguen'}</summary><ul class="pf-lg">${resto.map(fila).join('')}</ul></details>` : ''}</section>`;
}
// ---------- vida ----------
function pfBind(root) {
  const q = s => $(s, root), aAjustes = () => { profileSub = 'settings'; renderProfile(); view.scrollTop = 0; $('[data-back]', view).focus({ preventScroll: true }); };
  const repinta = foco => { const t = document.createElement('template'); t.innerHTML = pfCabHTML().trim(); q('.pf-yo').replaceWith(t.content.firstElementChild); liga(); if (foco) q(foco)?.focus({ preventScroll: true }); };
  const liga = () => {
    const z = q('.pf-yo'), nom = $('.name-input', z);
    if (!nom.readOnly) nom.oninput = () => { S.name = nom.value.trim(); save(); menuLateral(); const l = $('.py-cambia .py-letra', z); if (l) l.outerHTML = pfCara({ pose: 'letra' }); };   // el menú lateral y la inicial siguen lo que se escribe
    if (!nom.readOnly) nom.onchange = () => { S.name = nom.value = nom.value.trim(); save(); menuLateral(); };
    nom.onkeydown = e => { if (e.key === 'Enter') nom.blur(); };
    z.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.cn === 'edita') { pfVer.edita = !pfVer.edita; return repinta('[data-cn="edita"]'); }
      if (b.dataset.pose || b.dataset.color) { S.carne = { ...pfCarne(), ...(b.dataset.pose ? { pose: b.dataset.pose } : { color: b.dataset.color }), at: Date.now() }; save(); repinta(b.dataset.pose ? `[data-pose="${b.dataset.pose}"]` : `[data-color="${b.dataset.color}"]`); }
    };
    $('[data-settings]', z).onclick = aAjustes;
  };
  liga(); q('[data-ajustes]').onclick = aAjustes;
  const m = pfMapa(S.days, dkActive(new Date()), new Date()), caja = q('.pm-mapa');
  const pintaMapa = () => caja.querySelectorAll('[data-dia]').forEach(b => { const x = m[+b.dataset.dia]; b.className = `f${pfFuerza(x, S.goal)}${x.hoy ? ' hoy' : ''}${pfVer.dia === x.key ? ' on' : ''}`; });
  const dia = i => { const x = m[i]; if (!x || x.futuro) return; pfVer.dia = x.key; pintaMapa(); $('.pm-dia', root).innerHTML = `<b>${esc(x.d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' }))}</b>: ${x.lit ? (x.xp ? `${x.xp} XP${x.xp >= S.goal ? ', meta cumplida' : ''}` : 'con actividad') : 'sin actividad'}`; caja.querySelector(`[data-dia="${i}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
  caja.onclick = e => { const b = e.target.closest('[data-dia]'); if (b) dia(+b.dataset.dia); };
  caja.onkeydown = e => { const k = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const i = m.findIndex(x => x.key === pfVer.dia); dia(i < 0 ? m.findIndex(x => x.hoy) : i + k); };
  caja.scrollLeft = caja.scrollWidth;
  const sel = m.findIndex(x => x.key === pfVer.dia); if (sel >= 0) dia(sel);
}
