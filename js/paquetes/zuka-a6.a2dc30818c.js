// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/escritorio.js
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
// Avance por tramos de un curso: por componente si los tiene; si no, los mundos. `hecha(l)`: lección hecha. Pura.
function dkTramos(c, hecha) {
  const cuenta = us => { const ls = us.flatMap(u => u.lessons); return { d: ls.filter(hecha).length, n: ls.length }; };
  if (c.blocks) return c.blocks.map(b => ({ b, name: b.name, ...cuenta(c.units.filter(u => u.block === b.id)) }));
  return [{ name: 'Mundos completos', d: c.units.filter(u => u.lessons.every(hecha)).length, n: c.units.length }];
}

// Dentro de un curso: los mundos de un componente, en su tarjeta, y de qué consta cada lección, en su fila.
// Los mundos de un componente en su tarjeta (pantalla «Elige un componente»): su lámina en un aro con el avance; se tocan.
function compMundosHTML(c, b) {
  return `<div class="comp-mundos" role="group" aria-label="Mundos de ${esc(b.name)}">${c.units.map((u, ui) => {
    if (u.block !== b.id) return '';
    const { w, wDone, all, closed } = worldInfo(c, u), n = u.lessons.length;
    return `<button type="button" class="comp-mundo${all ? ' todo' : ''}${closed ? ' cerrado' : ''}" data-cm="${ui}" style="--c:${mundoColor(c, ui)};--p:${(wDone / n).toFixed(3)}"
      aria-label="Mundo ${worldNo(c, ui)}: ${esc(w.name)}, ${wDone} de ${n} lecciones${all ? ', completo' : closed ? ', cerrado' : ''}"><span class="cm-aro" aria-hidden="true"><span class="cm-art world-art">${w.art || ''}</span></span><span class="cm-t" aria-hidden="true"><b>${esc(w.name)}</b><small>${all ? 'Completo' : `${wDone} de ${n}`}</small></span></button>`;
  }).join('')}</div>`;
}
function dkLeccionHTML(l) {
  // Las explicaciones se cargan con el curso (js/carga.js): antes de eso, la lista de paquetes dice cuáles lecciones tienen.
  const lista = typeof window !== 'undefined' && window.zukaPaquetes && window.ZUKA_PAQUETES;
  const xp = (typeof EXPLORA !== 'undefined' && EXPLORA[l.id]) || (lista && lista.explora.includes(l.id));
  return `<span class="dk cv-meta">${xp ? 'Explicación interactiva' : `Video de ${esMin(clipSecs(l))}`} · ${l.ex.length} ejercicios</span>`;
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
// Ancho de la escena: lo que deja el alto de la ventana según la proporción de su dibujo (el dibujo no se deforma).
const exploraAncho = (ratio, alto) => Math.round(Math.max(300, Math.min(760, ratio * alto * 0.33)));

function exploraRiel(root, d) {
  let el = root.querySelector('.xp-riel');
  if (!el) {
    el = document.createElement('aside');
    el.className = 'xp-riel';
    el.setAttribute('aria-label', 'Capítulos de la lección');
    el.innerHTML = `<div class="xr-top"><span class="xr-curso">${esEsc(d.course?.name || '')}</span><h2>${esEsc(d.lesson.title || '')}</h2></div><ol class="xr-caps"></ol><div class="xr-ideas"><h3>Lo que llevas construido</h3><ul></ul></div>`;
    root.prepend(el);
  }
  const caps = exploraCapitulos(d.caps, d.pasos, d.hechos, d.rango), ol = el.querySelector('.xr-caps'), ul = el.querySelector('.xr-ideas ul');
  const foco = [...ol.querySelectorAll('button')].indexOf(document.activeElement);
  ol.innerHTML = caps.map((c, k) => `<li class="${k === d.cap ? 'now' : ''}${c.hecho >= 1 ? ' done' : ''}"><button type="button" data-ir="${c.ir ?? ''}"${c.ir == null ? ' disabled' : ''}${k === d.cap ? ' aria-current="step"' : ''}>
    <i style="--p:${c.hecho}">${c.hecho >= 1 ? '✓' : k + 1}</i><span>${esEsc(c.t)}</span></button></li>`).join('');
  if (foco >= 0) ol.querySelectorAll('button')[foco]?.focus({ preventScroll: true });
  ol.onclick = e => { const b = e.target.closest('button[data-ir]'); if (b && b.dataset.ir !== '' && !b.hasAttribute('aria-current')) d.ir(+b.dataset.ir); };
  const antes = el.dataset.n == null ? d.ideas.length : +el.dataset.n;   // al retomar no se animan las viejas
  el.dataset.n = d.ideas.length;
  ul.innerHTML = d.ideas.map((t, k) => `<li${k >= antes ? ' class="nueva"' : ''}>${tex(t)}</li>`).join('') || '<li class="none">Cada idea que ganes queda aquí.</li>';
  if (d.ideas.length > antes) ul.parentElement.scrollTop = ul.parentElement.scrollHeight;
  const stage = root.querySelector('.xp-stage');
  const ajusta = () => {
    const vb = stage.querySelector('.xp-svg')?.viewBox?.baseVal;
    if (vb?.height) stage.style.setProperty('--xp-w', `${exploraAncho(vb.width / vb.height, innerHeight / zk())}px`);
  };
  ajusta();
  if (!root.dataset.ajusta) { root.dataset.ajusta = '1'; new ResizeObserver(ajusta).observe(root); }
}
;
//#archivo js/instituciones.js
// Zuka para instituciones (spec 2026-11-25-instituciones): cuentas puras que comparten la landing, /instituciones, su portal y
// el panel. Sin DOM ni red: se prueban en Node (tests/instituciones.test.js). La base repite el precio (privado.inst_estimado).

const INST_PRECIOS = { tramos: [[1, 0], [30, 10], [100, 20], [300, 30]], anio: 10 };
// Lo que el panel guardó en ajustes.inst_precios; si no se entiende, los de arriba.
function instConf(texto) {
  try {
    const c = JSON.parse(texto), tr = (c.tramos || []).map(t => [Math.round(+t[0]), +t[1]]).filter(t => t[0] >= 1 && t[1] >= 0 && t[1] <= 90).sort((a, b) => a[0] - b[0]);
    if (tr.length && +c.anio >= 0 && +c.anio <= 90) return { tramos: tr, anio: +c.anio };
  } catch (e) { /* los de siempre */ }
  return INST_PRECIOS;
}
const instDescuento = (n, conf = INST_PRECIOS) => conf.tramos.reduce((d, [desde, p]) => (n >= desde ? Math.max(d, p) : d), 0);
// Precio por estudiante y total. productos: filas { curso, meses, precio, activo } de la tienda. Un año = dos periodos de 6 meses.
function instPrecio({ n, meses, cursos }, productos, conf = INST_PRECIOS) {
  const de = c => (productos || []).find(p => p.curso === c && p.meses === 6 && p.activo)?.precio ?? null;
  // Lo que viene dentro de otro curso del contrato (Aritmética en Álgebra) y no tiene precio propio no se cotiza aparte.
  const dentro = c => typeof INCLUIDOS !== 'undefined' && cursos.includes(INCLUIDOS[c]) && de(c) == null;
  const aparte = cursos.filter(c => !dentro(c));
  const base = aparte.reduce((t, c) => t + (de(c) || 0), 0) * (meses === 12 ? 2 : 1), descuento = instDescuento(n, conf), anio = meses === 12 ? conf.anio : 0;
  const unitario = Math.round(base * (100 - descuento) * (100 - anio) / 1e6) * 100;
  return { base, descuento, anio, unitario, total: unitario * n, sinPrecio: aparte.filter(c => de(c) == null) };
}
// Cuánto falta para el siguiente descuento: [estudiantes, %] o null.
const instSiguiente = (n, conf = INST_PRECIOS) => { const d = instDescuento(n, conf); return conf.tramos.find(t => t[0] > n && t[1] > d) || null; };

// Lista pegada de Excel o de un CSV: una persona por renglón. Sin títulos: «nombre, grupo, documento». Con títulos (en cualquiera de
// las cinco primeras filas) reconoce nombre y apellidos separados (SIMAT: APELLIDO1, APELLIDO2, NOMBRE1, NOMBRE2) y el grado con el grupo.
function instLista(texto) {
  const s = String(texto || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'), out = [], malas = [], vistos = new Set();
  const sep = s.includes('\t') ? '\t' : s.includes(';') ? ';' : ',';
  // Casillas: entre comillas caben el separador y el salto de línea.
  const filas = []; let fila = [], caja = '', dentro = false, linea = 1, desde = 1;
  const casilla = () => { fila.push(caja.replace(/\s+/g, ' ').trim()); caja = ''; }, renglon = () => { casilla(); if (fila.some(Boolean)) filas.push({ c: fila, n: desde }); fila = []; desde = linea; };
  for (let k = 0; k < s.length; k++) {
    const x = s[k];
    if (x === '\n') linea++;
    if (dentro) { if (x === '"' && s[k + 1] === '"') { caja += '"'; k++; } else if (x === '"') dentro = false; else caja += x; }
    else if (x === '"' && !caja.trim()) { dentro = true; caja = ''; } else if (x === sep) casilla(); else if (x === '\n') renglon(); else caja += x;
  }
  renglon();
  const plano = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const QUE = [['id', /^(n(ro|um|o)?|numero|tipo y numero)? ?(de |del )?(documento|doc|identificacion|identidad|cedula|t i|ti|tarjeta de identidad)( de identidad| de identificacion| estudiante| del estudiante| alumno)?$|^codigo( estudiante| del estudiante)?$/], ['junto', /^(nombres? completos?|nombres? y apellidos?|apellidos? y nombres?)( del estudiante| de los estudiantes| estudiante| alumno)?$|^estudiantes?$|^alumnos?$/],
    ['ap', /^(primer |segundo )?apellidos? ?[12s]?( primero| segundo| del estudiante| estudiante)?$/], ['no', /^(primer |segundo )?nombres? ?[12s]?( primero| segundo| del estudiante| estudiante| del alumno)?$/], ['gd', /^grado( cod| codigo)?$/], ['gr', /^(grupo|curso|salon|seccion)( cod| codigo| nombre)?$/]];
  const lee = c => { const m = {}; c.forEach((x, k) => { const q = QUE.find(y => y[1].test(plano(x))); if (q) (m[q[0]] = m[q[0]] || []).push(k); }); return m; };
  let T = null, ini = 0;
  for (let k = 0; k < Math.min(5, filas.length) && !T; k++) { const m = lee(filas[k].c); if (m.junto || m.no) { T = m; ini = k + 1; } }
  const ignora = T ? filas[ini - 1].c.filter((x, k) => x && !Object.values(T).some(ks => ks.includes(k)) && !/^(n|no|nro|item|tipodoc|tipo doc|tipo de documento)$/.test(plano(x))) : [];
  const de = (c, ks) => (ks || []).map(k => c[k] || '').filter(Boolean).join(' ');
  filas.slice(ini).forEach(({ c, n }) => {
    const g = T ? de(c, T.gr) : c[1] || '', d = T ? de(c, T.gd) : '', nombre = T ? (T.ap && T.no ? `${de(c, T.no)} ${de(c, T.ap)}`.trim() : de(c, (T.junto || T.no).slice(0, T.junto ? 1 : 9))) : c[0] || '';
    const x = { nombre: nombre.slice(0, 80), grupo: (d && g && !plano(g).startsWith(plano(d)) ? `${d}-${g}` : g || d).slice(0, 40), identificador: (T ? de(c, (T.id || []).slice(0, 1)) : c[2] || '').slice(0, 40) };
    const mal = por => malas.push({ linea: n, texto: c.join(', '), por });
    if (x.nombre.length < 2 || !/\p{L}/u.test(x.nombre)) return mal('sin nombre');
    const k = x.identificador.toLowerCase() || `${x.nombre}|${x.grupo}`.toLowerCase();
    if (vistos.has(k)) return mal('repetido en la lista');
    vistos.add(k); out.push(x);
  });
  // Sin títulos, si el «grupo» casi nunca se repite y no trae números, lo más probable es que sean apellidos.
  const gs = out.map(x => x.grupo).filter(Boolean), raro = !T && gs.length >= 4 && new Set(gs).size > gs.length * .7 && gs.filter(x => /\d/.test(x)).length < gs.length / 2;
  return { lista: out, malas, raro, ignora };
}

const instDia = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
const instEntre = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
const instBogota = iso => (iso ? new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/Bogota' }) : '');
// Servicios que adquirió la institución, listos para pintar en el Inicio del gestor (spec 2026-12-01-gestor-panel-unico): cupos,
// vigencia del contrato, cursos contratados (con sus estudiantes activos y sus lecciones) y equipo activo. Pura.
function instServicios(D) {
  const i = D.institucion || {}, cupos = +i.cupos || 0, usados = +i.usados || 0;
  const total = i.desde && i.hasta ? Math.max(1, instEntre(i.desde, i.hasta)) : 1, quedan = i.hasta ? Math.max(0, instEntre(D.hoy, i.hasta)) : 0;
  const van = i.desde ? Math.max(0, Math.min(total, instEntre(i.desde, D.hoy))) : 0;
  return {
    nombre: i.nombre || '',
    cupos: { usados, total: cupos, libres: Math.max(0, cupos - usados), p: cupos ? Math.min(1, usados / cupos) : 0 },
    vigencia: { vigente: !!i.vigente, desde: i.desde || '', hasta: i.hasta || '', quedan, total, p: van / total, porVencer: !!i.vigente && quedan <= 30 },
    cursos: (D.cursos || []).map(c => ({ id: c.id, nombre: c.nombre, estudiantes: (D.estudiantes || []).filter(e => e.activo && (e.cursos || []).includes(c.id)).length, lecciones: (D.lecciones || []).filter(l => l.curso === c.id).length })),
    equipo: (D.equipo || []).filter(x => x.activo || x.entro).length,
  };
}
// La base manda el uso y lo hecho compactos (un texto por estudiante); el formato de antes también sirve.
function instAbre(D) {
  const lee = (o, f) => (Array.isArray(o) ? o : Object.entries(o || {}).flatMap(([id, t]) => t.split(';').map(x => f(+id, x.split(',')))));
  return { ...D, uso: lee(D.uso, (id, [d, s, e, a]) => [id, instDia(D.hoy, -d), +s, +e, +a]), hechas: lee(D.hechas, (id, [l, d]) => [id, l, d === '' || d == null ? null : instDia(D.hoy, -d)]) };
}
// Un día cuenta como estudio con un ejercicio respondido o cinco minutos: abrir y cerrar la app no es estudiar.
const instEstudio = u => u[3] > 0 || u[2] >= 300;
// Todo lo que muestra el portal, para unos filtros { dias, grupo, curso }. D: lo que devuelve institucion('panel').
function instCalcula(D, f) {
  const hoy = D.hoy, desde = instDia(hoy, 1 - f.dias), antes = instDia(hoy, 1 - 2 * f.dias), deCurso = new Map(D.lecciones.map(l => [l.id, l.curso]));
  const porCurso = new Map(); D.lecciones.forEach(l => porCurso.set(l.curso, [...(porCurso.get(l.curso) || []), l]));
  const contrato = new Set(D.cursos.map(c => c.id)), suyos = e => e.cursos.filter(c => contrato.has(c) && (!f.curso || c === f.curso));
  const gente = D.estudiantes.filter(e => e.activo && (!f.grupo || e.grupo === (f.grupo === '(sin grupo)' ? '' : f.grupo)) && (!f.curso || e.cursos.includes(f.curso)));
  const ids = new Set(gente.map(e => e.id)), uso = new Map(), hechas = new Map();
  D.uso.forEach(u => { if (ids.has(u[0])) uso.set(u[0], [...(uso.get(u[0]) || []), u]); });
  D.hechas.forEach(h => { if (ids.has(h[0])) { if (!hechas.has(h[0])) hechas.set(h[0], new Map()); hechas.get(h[0]).set(h[1], h[2]); } });
  const filas = gente.map(e => {
    const us = uso.get(e.id) || [], en = us.filter(u => u[1] >= desde), hs = hechas.get(e.id) || new Map(), cs = suyos(e);
    const total = cs.reduce((t, c) => t + (porCurso.get(c) || []).length, 0), n = [...hs.keys()].filter(l => cs.includes(deCurso.get(l))).length;
    const ej = en.reduce((t, u) => t + u[3], 0), ac = en.reduce((t, u) => t + u[4], 0), ult = [us.map(u => u[1]).sort().pop() || '', instBogota(e.ultima)].sort().pop();
    return { ...e, min: Math.round(en.reduce((t, u) => t + u[2], 0) / 60), ejercicios: ej, aciertos: ej >= 10 ? Math.round(100 * ac / ej) : null, hechas: n, total, avance: total ? n / total : 0,
      nuevas: [...hs].filter(([l, d]) => d && d >= desde && cs.includes(deCurso.get(l))).length, ult, sin: ult ? instEntre(ult, hoy) : null, dias: new Set(en.filter(instEstudio).map(u => u[1])).size };
  });
  const media = xs => (xs.length ? xs.reduce((t, x) => t + x, 0) / xs.length : 0), dentro = filas.filter(e => e.entro), prom = media(dentro.map(e => e.avance));
  // Se compara con su grupo (si alcanza a ser grupo): cada uno puede llevar otros cursos y otro ritmo.
  const deGrupo = new Map(); dentro.forEach(e => deGrupo.set(e.grupo, [...(deGrupo.get(e.grupo) || []), e.avance]));
  filas.forEach(e => { const g = deGrupo.get(e.grupo) || []; e.alerta = instAlerta(e, hoy, g.length >= 5 ? media(g) : prom); });
  const suma = (a, b) => [...uso.values()].flat().filter(u => u[1] >= a && u[1] <= b), activos = xs => new Set(xs.filter(instEstudio).map(u => u[0])).size, mins = xs => Math.round(xs.reduce((t, u) => t + u[2], 0) / 60);
  const ahora = suma(desde, hoy), previo = suma(antes, instDia(desde, -1)), ej = ahora.reduce((t, u) => t + u[3], 0);
  const serie = Array.from({ length: f.dias }, (_, i) => { const d = instDia(desde, i), xs = ahora.filter(u => u[1] === d); return { d, min: mins(xs), activos: activos(xs) }; });
  const grupos = [...new Set(D.estudiantes.filter(e => e.activo).map(e => e.grupo))].sort((a, b) => a.localeCompare(b, 'es', { numeric: true })).map(g => {
    const xs = filas.filter(e => e.grupo === g); return { grupo: g, n: xs.length, entraron: xs.filter(e => e.entro).length, activos: xs.filter(e => e.dias).length, avance: media(xs.map(e => e.avance)), min: Math.round(media(xs.map(e => e.min))), alerta: xs.filter(e => e.alerta).length };
  }).filter(g => g.n);
  const cursos = D.cursos.filter(c => !f.curso || c.id === f.curso).map(c => {
    const xs = gente.filter(e => e.cursos.includes(c.id)), ls = porCurso.get(c.id) || [], mapa = ls.map(l => ({ ...l, n: xs.filter(e => hechas.get(e.id)?.has(l.id)).length }));
    return { ...c, n: xs.length, total: ls.length, mapa, avance: xs.length && ls.length ? mapa.reduce((t, l) => t + l.n, 0) / (xs.length * ls.length) : 0 };
  });
  return { filas, serie, grupos, cursos, prom, entraron: dentro.length, activos: activos(ahora), activosAntes: activos(previo), min: mins(ahora), minAntes: mins(previo), aciertos: ej ? Math.round(100 * ahora.reduce((t, u) => t + u[4], 0) / ej) : null,
    nuevas: filas.reduce((t, e) => t + e.nuevas, 0), alertas: filas.filter(e => e.alerta).sort((a, b) => a.alerta.peso - b.alerta.peso), hechas };
}
// Quién necesita una mano y por qué (una sola razón, la más urgente). null: va bien.
// Los umbrales son un punto de partida: no están validados (docs/instituciones/verificacion.md dice cómo medirlos).
const INST_UMBRAL = { nunca: 3, ausente: 7, aciertos: 50, atras: .5 };
function instAlerta(e, hoy, prom, U = INST_UMBRAL) {
  if (!e.entro) return instEntre(e.alta, hoy) >= U.nunca ? { k: 'nunca', t: 'Aún no ha entrado', peso: 1 } : null;
  if (e.sin != null && e.sin >= U.ausente) return { k: 'ausente', t: `Lleva ${e.sin} días sin entrar`, peso: 2 };
  if (e.aciertos != null && e.aciertos < U.aciertos) return { k: 'aciertos', t: `Acierta el ${e.aciertos} % de los ejercicios`, peso: 3 };
  if (prom >= .08 && e.avance < prom * U.atras) return { k: 'atras', t: 'Va muy atrás de su grupo', peso: 4 };
  return null;
}
// Una meta: cuántos la cumplieron de los que la tienen. hechas: Map(id → Map(lección → día)).
function instMeta(m, estudiantes, hechas, hoy) {
  const xs = estudiantes.filter(e => e.activo && (!m.grupo || e.grupo === m.grupo) && e.cursos.includes(m.curso));
  const filas = xs.map(e => { const n = m.lecciones.filter(l => hechas.get(e.id)?.has(l)).length; return { e, n, ok: n === m.lecciones.length }; });
  return { filas, n: filas.length, ok: filas.filter(x => x.ok).length, p: filas.length ? filas.reduce((t, x) => t + x.n, 0) / (filas.length * m.lecciones.length) : 0, quedan: instEntre(hoy, m.hasta) };
}
// ¿Sus datos (nombre, grupo, documento…) los maneja su institución? Solo los cambian el gestor, en el portal, o Zuka. Quien compró un curso por su
// cuenta y lo tiene vigente maneja los suyos. La base repite la regla (privado.inst_fija).
function instFija({ perfil, accesos = [], inst }, now = Date.now()) {
  if (!perfil || perfil.rol === 'admin') return false;
  if (perfil.rol === 'gestor') return true;
  return !!(inst && inst.nombres && inst.nombres.length) && !accesos.some(a => !a.institucion && a.tipo === 'pago' && a.hasta && new Date(a.hasta) > now);
}
// ¿Su institución le maneja los cursos? Entonces la app no le ofrece compras ni asesorías. Quien además compró algo por su cuenta
// (un curso vigente u horas) conserva la tienda: es suyo.
function instManda({ perfil, accesos = [], inst, horas = 0 }, now = Date.now()) {
  if (!perfil || perfil.rol === 'admin') return false;
  if (perfil.rol === 'gestor') return true;
  return !!(inst && inst.nombres && inst.nombres.length) && !(horas > 0) && !accesos.some(a => !a.institucion && a.tipo === 'pago' && a.hasta && new Date(a.hasta) > now);
}
// Cursos de un estudiante con lo que le abre su institución: gana lo propio solo si está pago y dura más.
function instJunta(propios, deInst) {
  const out = new Map((propios || []).map(a => [a.curso, a]));
  (deInst || []).forEach(x => { const a = out.get(x.curso); if (!(a && a.tipo === 'pago' && a.hasta && new Date(a.hasta) > new Date(x.hasta))) out.set(x.curso, x); });
  return [...out.values()].sort((a, b) => a.curso.localeCompare(b.curso));
}
// ¿Aciertan las alertas? avisos y mal: Set de ids (lo que marcó el portal y lo que dijo el docente sin verlo); todos: los evaluados.
function instMide(avisos, mal, todos) {
  const vp = todos.filter(id => avisos.has(id) && mal.has(id)).length, fp = todos.filter(id => avisos.has(id) && !mal.has(id)).length, fn = todos.filter(id => !avisos.has(id) && mal.has(id)).length;
  // Intervalo de Wilson al 95 %: con pocos estudiantes un 70 % puede no significar nada.
  const w = (k, n) => { if (!n) return [0, 1]; const z = 1.96, p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), m = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [Math.max(0, (c - m) / d), Math.min(1, (c + m) / d)]; };
  return { vp, fp, fn, precision: vp + fp ? vp / (vp + fp) : null, cobertura: vp + fn ? vp / (vp + fn) : null, icPrecision: w(vp, vp + fp), icCobertura: w(vp, vp + fn) };
}

// ---------- docente responsable y simulacros (spec 2026-11-25-docente-responsable) ----------
// Puntaje estimado en la escala del examen (0 a 100): el porcentaje de aciertos. El examen real usa un modelo estadístico.
const instNota = (aciertos, n) => (n ? Math.round(100 * aciertos / n) : 0);
// Elige n preguntas repartidas entre los mundos, primero las que no se han usado; las de un mismo texto quedan seguidas.
function instElige(preguntas, mundos, n, usadas = new Set(), azar = Math.random) {
  const revuelve = xs => { const a = [...xs]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(azar() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  const cola = new Map(mundos.map(m => [m, revuelve(preguntas.filter(p => p.m === m)).sort((a, b) => usadas.has(a.k) - usadas.has(b.k))])), out = [];
  for (const nuevas of [true, false]) {
    while (out.length < n) {
      let puso = false;
      for (const m of mundos) { const q = cola.get(m), j = q.findIndex(p => !nuevas || !usadas.has(p.k)); if (j < 0 || out.length >= n) continue; out.push(q.splice(j, 1)[0]); puso = true; }
      if (!puso) break;
    }
  }
  return instOrdena(out, mundos);
}
const instOrdena = (ps, mundos) => ps.map((p, i) => ({ p, i, j: mundos.indexOf(p.m), t: p.d == null ? -1 : ps.findIndex(x => x.d === p.d) })).sort((a, b) => a.j - b.j || (a.t < 0 ? a.i : a.t) - (b.t < 0 ? b.i : b.t) || a.i - b.i).map(x => x.p);
// Todo lo que se lee de un simulacro. det: { preguntas, resultados } de docencia('simulacro'); gente: los que deben presentarlo.
function instSimulacro(det, gente) {
  const ps = det.preguntas, N = ps.length, de = new Map(det.resultados.map(r => [r.estudiante, r]));
  const filas = gente.map(e => { const r = de.get(e.id); return { e, r: r || null, estado: !r ? 'falta' : r.entregado ? 'entregado' : 'curso', nota: r && r.entregado ? instNota(r.aciertos, N) : null }; });
  const ok = filas.filter(f => f.estado === 'entregado'), media = xs => (xs.length ? Math.round(xs.reduce((t, x) => t + x, 0) / xs.length) : null);
  const preguntas = ps.map((p, i) => {
    const dist = [0, 0, 0, 0]; let blanco = 0; ok.forEach(f => { const o = f.r.respuestas[i]; if (o >= 0 && o < 4) dist[o]++; else blanco++; });
    const mal = dist.map((x, o) => [x, o]).filter(x => x[1] !== p.r).sort((a, b) => b[0] - a[0])[0];
    return { i, p, dist, blanco, acierto: ok.length ? dist[p.r] / ok.length : null, trampa: mal && mal[0] > 0 && mal[0] >= dist[p.r] ? mal[1] : null };
  });
  const por = clave => [...new Set(ps.map(clave))].map(m => { const xs = preguntas.filter(x => clave(x.p) === m); return { m, n: xs.length, acierto: ok.length ? xs.reduce((t, x) => t + x.acierto, 0) / xs.length : null, lecciones: [...new Set(xs.filter(x => x.acierto != null && x.acierto < .6).map(x => x.p.l).filter(Boolean))] }; });
  const grupos = [...new Set(gente.map(e => e.grupo))].sort((a, b) => a.localeCompare(b, 'es', { numeric: true })).map(g => { const xs = filas.filter(f => f.e.grupo === g), k = xs.filter(f => f.nota != null); return { grupo: g, n: xs.length, entregaron: k.length, nota: media(k.map(f => f.nota)) }; });
  const notas = ok.map(f => f.nota), tramos = [0, 20, 40, 60, 80].map(d => ({ d, h: d === 80 ? 100 : d + 19, n: notas.filter(x => x >= d && (d === 80 || x < d + 20)).length }));
  return { filas, n: gente.length, entregaron: ok.length, curso: filas.filter(f => f.estado === 'curso').length, nota: media(notas), min: notas.length ? Math.min(...notas) : null, max: notas.length ? Math.max(...notas) : null, preguntas, mundos: por(p => p.m).sort((a, b) => (a.acierto ?? 1) - (b.acierto ?? 1)), grupos, tramos };
}
// Por mundo, lo que acertó un estudiante en varios simulacros. dets: [{ preguntas, resultados }].
function instPorMundo(dets, id) {
  const out = new Map();
  dets.forEach(d => { const r = d.resultados.find(x => x.estudiante === id && x.entregado); if (!r) return; d.preguntas.forEach((p, i) => { const x = out.get(p.m) || { m: p.m, n: 0, ok: 0, lecciones: new Set() }; x.n++; if (r.respuestas[i] === p.r) x.ok++; else if (p.l) x.lecciones.add(p.l); out.set(p.m, x); }); });
  return [...out.values()].map(x => ({ ...x, lecciones: [...x.lecciones] })).sort((a, b) => a.ok / a.n - b.ok / b.n);
}

// «Cursos y lecciones» sin saturar (spec 2026-12-01-portal-contenido): las lecciones de un curso (mapa de instCalcula, cada una
// con n = cuántos la hicieron) agrupadas por componente y mundo (comps = B.componentes del Preicfes; los mundos extra no
// cuentan). Lo que no cae en ningún mundo va en tramos de seis. Cada mundo trae su avance p, cuántas lecciones ya hicieron
// todos y el número de su primera lección en el curso.
function instGrupos(mapa, n, comps) {
  const pos = new Map(mapa.map((l, i) => [l.id, i])), usadas = new Set();
  const mundo = (nombre, ls) => { const h = ls.reduce((t, l) => t + l.n, 0); return { nombre, ls, desde: pos.get(ls[0].id) + 1, hechas: h, p: n && ls.length ? h / (n * ls.length) : 0, todos: n ? ls.filter(l => l.n >= n).length : 0 }; };
  const grupo = (id, nombre, mundos) => { const t = mundos.reduce((a, m) => a + m.ls.length, 0), h = mundos.reduce((a, m) => a + m.hechas, 0); return { id, nombre, mundos, total: t, p: n && t ? h / (n * t) : 0 }; };
  const out = (comps || []).map(c => grupo(c.id, c.nombre, c.mundos.filter(m => !m.extra).map(m => {
    const ls = m.lecciones.filter(id => pos.has(id) && !usadas.has(id)).map(id => (usadas.add(id), mapa[pos.get(id)]));
    return ls.length ? mundo(m.nombre, ls) : null;
  }).filter(Boolean))).filter(g => g.mundos.length);
  const resto = mapa.filter(l => !usadas.has(l.id));
  if (resto.length) {
    const ms = [];
    for (let i = 0; i < resto.length; i += 6) {
      const ls = resto.slice(i, i + 6), a = pos.get(ls[0].id) + 1, b = pos.get(ls[ls.length - 1].id) + 1;
      ms.push(mundo(ls.length === 1 ? `Lección ${a}` : b === a + 1 ? `Lecciones ${a} y ${b}` : `Lecciones ${a} a ${b}`, ls));
    }
    out.push(grupo('', out.length ? 'Otras lecciones' : 'Lecciones', ms));
  }
  return out;
}

// Quién gestiona un simulacro del Preicfes (spec 2026-12-01-simulacros-por-componente): el gestor o Zuka (todo), o el docente que
// responde por ese componente en TODOS sus grupos, lo haya creado o no. Igual que la base (privado.docencia).
function instSimPuede(s, asignaciones, todo) {
  if (todo) return true;
  const gs = (s && s.grupos) || [];
  return gs.length > 0 && gs.every(g => (asignaciones || []).some(a => a.componente === s.componente && a.grupo === g));
}
;
//#archivo js/metas.js
// Metas que pone la institución del estudiante (spec 2026-11-25-instituciones): tarjeta en Inicio. Va después de inicio.js.
const metaEstado = (m, done) => { const n = m.lecciones.filter(l => done[l]).length; return { n, total: m.lecciones.length, sigue: m.lecciones.find(l => !done[l]) || null }; };
const metaPlazo = (hasta, hoy) => { const d = Math.round((Date.parse(`${hasta}T00:00:00Z`) - Date.parse(`${hoy}T00:00:00Z`)) / 86400000); return d < 0 ? 'Ya pasó la fecha' : d === 0 ? 'Es para hoy' : d === 1 ? 'Es para mañana' : `Quedan ${d} días`; };
function metasHTML() {
  const ms = (Cuenta.inst.metas || []).map(m => ({ m, x: metaEstado(m, S.done), c: COURSES.find(c => c.id === m.curso) })).filter(x => x.c && (x.x.sigue || metaPlazo(x.m.hasta, today()) !== 'Ya pasó la fecha'));
  if (!ms.length) return '';
  return `<section class="hm-metas"><h2 class="home-h2">Metas de ${esc(Cuenta.inst.nombres[0] || 'tu institución')}</h2><div class="hm-mt">${ms.map(({ m, x, c }) => `<article style="--c:${c.color}">${aroHTML(x.n / x.total, courseArt(c, 'md'))}<div><b>${esc(m.titulo)}</b><small>${esc(c.name)} · ${x.n} de ${x.total} lecciones</small><small>${x.sigue ? metaPlazo(m.hasta, today()) : '¡Meta cumplida!'}</small></div>
    ${x.sigue ? `<button class="btn ghost sm" type="button" data-meta-ir="${esc(x.sigue)}" data-meta-c="${c.id}">Seguir</button>` : ''}</article>`).join('')}</div></section>`;
}
function metasBind(root) {
  root.querySelectorAll('[data-meta-ir]').forEach(b => { b.onclick = () => { const f = findLesson(b.dataset.metaIr); if (f && isUnlocked(f.c, f.l)) startLesson(f.c, f.l); else openCourse(b.dataset.metaC); }; });
}
;
//#archivo js/gva-pruebas.js
// Simulacros de los parciales y de los quices (GVA_PRUEBAS): una sección en la pantalla del curso, debajo de los mundos. Cada uno
// se presenta con el motor de las evaluaciones (startExam) sobre una unidad hecha a la medida: sus lecciones son las del corte.
const gvaUnidad = (c, P) => ({ lessons: c.units.flatMap(u => u.lessons).filter(l => P.lessons.includes(l.id)), exam: P });
function gvaPruebasHTML(c) {
  if (c.id !== 'geo' || !GVA_PRUEBAS.length) return '';
  const llave = c.units.find(u => u.exam)?.exam.id, cerrado = typeof planMotivo === 'function' && llave && planMotivo(llave);
  const card = n => {
    const ps = GVA_PRUEBAS.filter(P => P.n === n).sort((a, b) => (a.tipo === 'quiz' ? -1 : 1) - (b.tipo === 'quiz' ? -1 : 1));
    if (!ps.length) return '';
    return `<article class="simi-card"><header><b>Corte ${n}</b><span>${GVA_CORTES[n - 1][1].length} lecciones</span></header>
      <div class="simi-pr">${ps.map(P => { const best = S.exams?.[P.id]?.best;
        return `<button type="button" data-gva-prueba="${P.id}"${cerrado ? ' data-lock="1"' : ''}><span>${esc(P.tipo === 'parcial' ? `Parcial ${n}` : `Quiz ${n}`)}</span><small>${cerrado ? ICON.lock : best != null ? `Mejor: ${best} %` : `${P.items.length} preguntas · ${P.minutes} min`}</small></button>`; }).join('')}</div></article>`;
  };
  return `<section class="simi" aria-label="Simulacros de parciales y quices"><h2 class="comp-title">Parciales y quices</h2><p class="simi-p">Simulacros con reloj de los cuatro cortes del semestre: preguntas nuevas, sin avisos hasta el final y un informe con lo que debes repasar.</p>
    ${[1, 2, 3, 4].map(card).join('')}</section>`;
}
function gvaPruebasBind(root, c) {
  root.querySelectorAll('[data-gva-prueba]').forEach(b => { b.onclick = () => {
    if (b.dataset.lock) return openBloqueo(c.units.find(u => u.exam)?.exam.id);
    const P = GVA_PRUEBAS.find(x => x.id === b.dataset.gvaPrueba);
    if (P) startExam(c, gvaUnidad(c, P));
  }; });
}
;
//#archivo js/saber11.js
// Escala vigente de Saber 11 (spec 2026-11-30-tamizaje-saber11): cada prueba de 0 a 100, global de 0 a 500, niveles de desempeño,
// promedio del país y la gráfica de perfil por competencias. La usan la app y el portal de instituciones. Sin red: se prueba en Node.
// El orden es el de la gráfica, en el sentido del reloj desde arriba.
const SABER_PRUEBAS = [['matematicas', 'Matemáticas', 'Matemáticas'], ['lectura', 'Lectura Crítica', 'Lectura'], ['ciencias', 'Ciencias Naturales', 'Ciencias'], ['sociales', 'Sociales y Ciudadanas', 'Sociales'], ['ingles', 'Inglés', 'Inglés']];
const SABER_PESO = { matematicas: 3, lectura: 3, ciencias: 3, sociales: 3, ingles: 1 };
// Puntaje desde el que empiezan el segundo, el tercer y el cuarto nivel. Inglés: cortes de fuentes no oficiales.
const SABER_CORTES = { lectura: [36, 51, 66], matematicas: [36, 51, 71], ciencias: [41, 56, 71], sociales: [41, 56, 71], ingles: [48, 58, 68] };
const SABER_INGLES = ['Pre A1', 'A1', 'A2', 'B1'];
// Colombia, calendario A de 2025. La fila «saber11_nacional» de ajustes los reemplaza.
const SABER_NACIONAL = { anio: 2025, global: 261, matematicas: 53, lectura: 55, ciencias: 52, sociales: 49, ingles: 53 };

const saberNombre = c => (SABER_PRUEBAS.find(p => p[0] === c) || [c, c])[1];
function saberNivel(c, p) {
  if (p == null || !SABER_CORTES[c]) return null;
  const i = SABER_CORTES[c].filter(x => p >= x).length;
  return { i, n: i + 1, t: c === 'ingles' ? SABER_INGLES[i] : `Nivel ${i + 1}` };
}
function saberGlobal(p) {
  if (!p || !SABER_PRUEBAS.every(([c]) => p[c] != null)) return null;
  return Math.round(5 * SABER_PRUEBAS.reduce((t, [c]) => t + SABER_PESO[c] * p[c], 0) / 13);
}
function saberNacional(texto) {
  const r = { ...SABER_NACIONAL };
  try {
    const x = JSON.parse(texto) || {};
    ['anio', 'global', ...SABER_PRUEBAS.map(p => p[0])].forEach(k => {
      const [a, b] = k === 'anio' ? [2020, 2100] : [0, k === 'global' ? 500 : 100];
      if (typeof x[k] === 'number' && x[k] >= a && x[k] <= b) r[k] = x[k];
    });
  } catch (e) { /* las de siempre */ }
  return r;
}
const saberEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Perfil por competencias. comps: áreas que se muestran; series: [{ n, v: { área: 0 a 100 o null }, tipo: 'yo' | 'colegio' | 'pais' }],
// primero la que se destaca. Con tres áreas o más es un radar; con una o dos (un docente), barras.
function saberRadar(comps, series) {
  const ejes = SABER_PRUEBAS.filter(p => comps.includes(p[0]));
  const val = (s, c) => (s.v && s.v[c] != null ? Math.round(s.v[c]) : null);
  const dice = ejes.map(([c, t]) => `${t}: ${series.map(s => `${s.n} ${val(s, c) ?? 'sin dato'}`).join(', ')}`).join('; ');
  const ley = `<ul class="sr-ley">${series.map(s => `<li class="${s.tipo}"><i></i>${saberEsc(s.n)}</li>`).join('')}</ul>`;
  if (ejes.length < 3) {
    return `<div class="sr sr-barras">${ejes.map(([c, t]) => `<div class="sr-b"><b>${t}</b>${series.map(s => `<span class="${s.tipo}"><small>${saberEsc(s.n)}</small><i role="img" aria-label="${saberEsc(s.n)}: ${val(s, c) ?? 'sin dato'}"><s style="width:${val(s, c) ?? 0}%"></s></i><em>${val(s, c) ?? '—'}</em></span>`).join('')}</div>`).join('')}</div>`;
  }
  const n = ejes.length, CX = 200, CY = 160, R = 110, P = (i, v) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [CX + R * v / 100 * Math.cos(a), CY + R * v / 100 * Math.sin(a)]; };
  const pts = f => ejes.map((e, i) => P(i, Math.max(0, Math.min(100, f(e[0], i) ?? 0))).map(x => x.toFixed(1)).join(',')).join(' ');
  const red = [25, 50, 75, 100].map(v => `<polygon class="sr-red" points="${pts(() => v)}"/>`).join('') + ejes.map((_, i) => `<path class="sr-red" d="M${CX} ${CY}L${P(i, 100).map(x => x.toFixed(1)).join(' ')}"/>`).join('');
  const rot = ejes.map(([c, , corto], i) => {
    const [x, y] = P(i, 116), a = Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n), yo = val(series[0], c);
    return `<text x="${x.toFixed(1)}" y="${(y + (i ? 2 : -8)).toFixed(1)}" text-anchor="${a > .3 ? 'start' : a < -.3 ? 'end' : 'middle'}">${corto}<tspan class="sr-v" x="${x.toFixed(1)}" dy="15">${yo ?? '—'}</tspan></text>`;
  }).join('');
  // La destacada se dibuja de última para que quede encima.
  const formas = [...series].reverse().filter(s => ejes.some(([c]) => val(s, c) != null)).map(s => `<polygon class="sr-s ${s.tipo}" points="${pts(c => val(s, c))}"><title>${saberEsc(s.n)}</title></polygon>`).join('');
  return `<div class="sr"><svg viewBox="0 0 400 318" role="img" aria-label="${saberEsc(dice)}">${red}${formas}${rot}</svg>${ley}</div>`;
}
;
//#archivo js/simulacros.js
// Simulacros y avisos que pone el docente responsable (spec 2026-11-25-docente-responsable): tarjetas en Inicio y la pantalla para
// presentarlos. Un intento, con el reloj de la base; lo marcado se guarda solo y califica la base. Va después de metas.js.
const SIM_COMP = { matematicas: 'Matemáticas', lectura: 'Lectura Crítica', sociales: 'Sociales y Ciudadanas', ciencias: 'Ciencias Naturales', ingles: 'Inglés' };
const simNivelT = (c, nota) => (typeof saberNivel === 'function' && saberNivel(c, nota) ? ` · ${saberNivel(c, nota).t}` : '');
const simHora = iso => new Date(iso).toLocaleString('es-CO', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'America/Bogota' });
// Qué decir y qué botón poner. Pura: se prueba en Node.
function simTarjeta(s, ahora = Date.now()) {
  const abre = Date.parse(s.abre), cierra = Date.parse(s.cierra), lim = s.limite ? Date.parse(s.limite) : 0;
  if (s.estado === 'curso' && lim > ahora) return { t: `Lo estás presentando: quedan ${Math.max(1, Math.ceil((lim - ahora) / 60000))} min`, b: 'Seguir', hace: 'empezar', urge: true };
  if (s.estado === 'nuevo') {
    if (ahora < abre) return { t: `Abre el ${simHora(s.abre)}`, b: '', hace: '' };
    if (ahora >= cierra) return { t: 'Cerró y no lo presentaste', b: '', hace: '', mal: true, viejo: ahora - cierra > 3 * 864e5 };
    return { t: `Hasta el ${simHora(s.cierra)}`, b: 'Empezar', hace: 'empezar', urge: cierra - ahora < 864e5 };
  }
  if (s.ver || (s.muestra === 'cerrar' && ahora >= cierra)) return { t: s.aciertos == null ? 'Ya puedes ver tus respuestas' : `Sacaste ${instNota(s.aciertos, s.n)} de 100${simNivelT(s.componente, instNota(s.aciertos, s.n))}`, b: 'Ver respuestas', hace: 'revisar', viejo: ahora - cierra > 10 * 864e5 };
  return { t: s.muestra === 'nunca' ? 'Entregado. Pregúntale la nota a tu docente' : 'Entregado. Verás tus resultados cuando cierre', b: '', hace: '', viejo: ahora - cierra > 3 * 864e5 };
}
function simulacrosHTML() {
  const av = Cuenta.inst.avisos || [], ss = (Cuenta.inst.simulacros || []).map(s => ({ s, t: simTarjeta(s) })).filter(x => !x.t.viejo).sort((a, b) => !!b.t.urge - !!a.t.urge || (b.t.hace === 'empezar') - (a.t.hace === 'empezar') || Date.parse(a.s.cierra) - Date.parse(b.s.cierra));
  if (!av.length && !ss.length) return '';
  return `${av.length ? `<section class="hm-avisos" aria-label="Avisos de tus docentes">${av.slice(0, 4).map(a => `<article><p>${esc(a.texto)}</p><small>${esc(a.autor)} · ${esc(SIM_COMP[a.componente] || '')}</small></article>`).join('')}</section>` : ''}
    ${ss.length ? `<section class="hm-metas hm-sims"><h2 class="home-h2">Simulacros</h2><div class="hm-mt">${ss.slice(0, 6).map(({ s, t }) => `<article class="${t.urge ? 'urge' : ''}" style="--c:${COURSES.find(c => c.id === 'preicfes')?.color || 'var(--brand)'}"><div><b>${esc(s.titulo)}</b><small>${esc(SIM_COMP[s.componente] || '')} · ${s.n} preguntas · ${s.minutos} min</small><small class="${t.mal ? 'mal' : ''}">${esc(t.t)}</small></div>${t.b ? `<button class="btn ${t.hace === 'empezar' ? 'main' : 'ghost'} sm" type="button" data-sim="${s.id}" data-sim-a="${t.hace}">${t.b}</button>` : ''}</article>`).join('')}</div></section>` : ''}`;
}
function simulacrosBind(root) { root.querySelectorAll('[data-sim]').forEach(b => { b.onclick = () => { const s = Cuenta.inst.simulacros.find(x => x.id === +b.dataset.sim); if (s) b.dataset.simA === 'revisar' ? simRevisar(s, b) : simAviso(s, b); }; }); }
const simApi = async (a, p) => { const { data, error } = await Cuenta.sb.rpc('simulacro', { p_accion: a, p }); if (error) throw error; return data; };
const simError = e => (/fetch|network|load failed/i.test(e?.message || '') ? 'No hay conexión. Inténtalo de nuevo.' : e?.message || 'No se pudo abrir.');
const simMate = t => tex(t).replace(/__(.+?)__/g, '<u>$1</u>');
// Vuelve a leer lo de su institución (tras entregar, su tarjeta cambia).
async function simRefresca() { try { const r = await Cuenta.sb.rpc('mi_institucion'); if (r.data) { Object.assign(Cuenta.inst, { metas: r.data.metas || [], simulacros: r.data.simulacros || [], avisos: r.data.avisos || [] }); cuentaCache(); if (tab === 'home' && !lessonClose) go('home'); } } catch (e) { /* la próxima vez que entre */ } }

function simAviso(s) {
  const sigue = s.estado === 'curso';
  openSheet(`<div class="ls exam-sheet"><p class="eyebrow">${esc(SIM_COMP[s.componente] || 'Simulacro')}</p><h3>${esc(s.titulo)}</h3><p class="ls-meta"><span>${ICON.clock} ${s.minutos} min</span><span>${ICON.target} ${s.n} preguntas</span></p>
    <ul class="exam-rules"><li>Tienes un solo intento.</li><li>El reloj sigue aunque cierres la app.</li><li>Lo que marques se guarda solo. Puedes ir y volver entre preguntas.</li><li>Tu docente ve tus respuestas y si sales de la pantalla.</li></ul>
    <button class="btn main" type="button" data-go>${sigue ? 'Seguir' : 'Empezar ahora'}</button></div>`, sh => {
    const b = sh.querySelector('[data-go]');
    b.onclick = async () => { b.disabled = true; b.textContent = 'Abriendo…'; try { const d = await simApi('empezar', { id: s.id }); closeSheet(); simPresenta(s, d); } catch (e) { b.disabled = false; b.textContent = 'Intentar de nuevo'; toast(simError(e)); simRefresca(); } };
  });
}

const SIM_L = 'ABCD', simCopia = id => `zuka-sim-${Cuenta.user?.id || ''}-${id}`;
const simTexto = (t, abierto) => `<details class="lec-doc"${abierto ? ' open' : ''}><summary><span class="lec-dk">Texto</span><span class="lec-dt">${esc(t.title)}</span></summary><div class="lec-body">${t.paras.map((p, i) => `<p class="lec-p"><span class="lec-pn" aria-hidden="true">${i + 1}</span>${simMate(p)}</p>`).join('')}</div></details>`;
function simPresenta(s, d) {
  cleanup?.(); cleanup = null;
  const n = d.preguntas.length, resp = d.respuestas.slice(); let fin = Date.now() + d.segundos * 1000, marcaB = d.marca || '', k = 0, salidas = 0, listo = false, sucio = false, guarda = 0, timer = 0, enviando = false, fallo = false;
  // Si la red falló antes de cerrar, lo último marcado quedó en este dispositivo.
  try { const c = JSON.parse(localStorage.getItem(simCopia(s.id)) || 'null'); if (c && c.n === n && c.inicio === d.inicio) { salidas = c.salidas || 0; if (c.p && (c.marca || '') === marcaB) { c.resp.forEach((o, i) => { resp[i] = o; }); sucio = true; } } } catch (e) { /* sin copia */ }
  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson exam simu"><div class="lesson-top"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="simu-t">${esc(d.titulo)}</b><span class="exam-clock" role="timer" aria-label="Tiempo restante">${ICON.clock}<b></b></span></div>
    <div class="lesson-body" tabindex="-1"></div><nav class="simu-nav" aria-label="Preguntas"></nav><div class="lesson-foot exam-foot"><button class="btn ghost skip" type="button">Anterior</button><button class="btn main" type="button">Siguiente</button></div></div>`;
  ov.classList.add('open'); document.body.classList.add('in-lesson');
  const body = $('.lesson-body', ov), nav = $('.simu-nav', ov), clock = $('.exam-clock', ov), [ant, sig] = [$('.skip', ov), $('.btn.main', ov)];
  const copia = () => { try { localStorage.setItem(simCopia(s.id), JSON.stringify({ n, inicio: d.inicio, marca: marcaB, resp, salidas, p: sucio })); } catch (e) { /* sin sitio */ } };
  const manda = async () => { if (!sucio || listo || enviando) return; sucio = false; enviando = true; try { const r = await simApi('guardar', { id: s.id, respuestas: resp, salidas }); if (listo) return; if (r.guardado === false) return yaNo(r); fin = Date.now() + r.segundos * 1000; marcaB = r.marca || ''; copia(); ov.querySelector('.simu')?.classList.remove('sinred'); } catch (e) { sucio = true; ov.querySelector('.simu')?.classList.add('sinred'); } enviando = false; };
  // Ya se entregó en otro dispositivo o el docente lo cerró antes: se dice, no se finge.
  const yaNo = r => { listo = true; clearInterval(timer); clearTimeout(guarda); dismissDialog(); limpia(); final(r, 'Este simulacro ya cerró', 'Vale lo que alcanzó a guardarse antes.'); };
  const limpia = () => { try { localStorage.removeItem(simCopia(s.id)); } catch (e) { /* nada */ } };
  function final(r, t, p) {
    nav.hidden = true; body.innerHTML = `<div class="simu-fin"><span class="lock-ico">${ICON.check}</span><h2>${t}</h2><p>${p ? `${p} ` : ''}${r.ver ? 'Ya puedes ver tus respuestas.' : s.muestra === 'nunca' ? 'Tu docente te dirá cómo te fue.' : 'Verás tus resultados en Inicio cuando cierre.'}</p></div>`;
    const nv = { ...s, estado: 'entregado', ver: r.ver }; ant.hidden = !r.ver; ant.disabled = false; ant.textContent = 'Salir'; ant.onclick = () => cierra(); sig.disabled = false; sig.textContent = r.ver ? 'Ver respuestas' : 'Continuar'; sig.onclick = () => { cierra(); if (r.ver) simRevisar(nv); }; sig.focus(); simRefresca();
  }
  const marca = (i, o) => { resp[i] = resp[i] === o ? -1 : o; sucio = true; copia(); clearTimeout(guarda); guarda = setTimeout(manda, 2500); };
  function pinta(foco) {
    const p = d.preguntas[k], ult = k === n - 1;
    body.innerHTML = `<div class="simu-c${p.d != null && d.textos[p.d] ? ' con' : ''}">${p.d != null && d.textos[p.d] ? simTexto(d.textos[p.d], k === 0 || d.preguntas[k - 1].d !== p.d || innerWidth >= 900) : ''}<div class="simu-q"><p class="ex-kind">Pregunta ${k + 1} de ${n}</p><p class="simu-e" id="simu-e">${simMate(p.q)}</p><div class="simu-ops" role="radiogroup" aria-labelledby="simu-e">${p.o.map((o, j) => `<button type="button" role="radio" aria-checked="${resp[k] === j}" tabindex="${(resp[k] < 0 ? 0 : resp[k]) === j ? 0 : -1}" data-o="${j}"><b>${SIM_L[j]}</b><span>${simMate(o)}</span></button>`).join('')}</div></div></div>`;
    body.querySelectorAll('[data-o]').forEach(b => { b.onclick = () => { marca(k, +b.dataset.o); Sfx.tap(); pintaOps(+b.dataset.o); }; });
    ant.disabled = !k; sig.textContent = ult ? 'Entregar' : 'Siguiente'; puntos(); body.scrollTop = 0; if (foco) body.focus({ preventScroll: true });
  }
  function pintaOps(f) { body.querySelectorAll('[data-o]').forEach((b, j) => { b.setAttribute('aria-checked', resp[k] === j); b.tabIndex = (resp[k] < 0 ? 0 : resp[k]) === j ? 0 : -1; if (j === f) b.focus({ preventScroll: true }); }); puntos(); }
  function puntos() { nav.innerHTML = d.preguntas.map((p, i) => `<button type="button" class="${i === k ? 'cur' : ''}${resp[i] >= 0 ? ' hecha' : ''}" data-i="${i}" aria-label="Pregunta ${i + 1}${resp[i] >= 0 ? ', respondida' : ''}"${i === k ? ' aria-current="true"' : ''}>${i + 1}</button>`).join(''); nav.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => { k = +b.dataset.i; pinta(true); }; }); nav.querySelector('.cur')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  ant.onclick = () => { if (k) { k--; pinta(true); } };
  sig.onclick = async () => {
    if (k < n - 1) { k++; return pinta(true); }
    const f = resp.filter(o => o < 0).length;
    if (await ask({ title: '¿Entregar el simulacro?', text: f ? `Te ${f === 1 ? 'falta 1 pregunta' : `faltan ${f} preguntas`} por responder. Después de entregar no puedes cambiar nada.` : 'Respondiste todas. Después de entregar no puedes cambiar nada.', ok: 'Entregar', cancel: 'Seguir' })) entrega();
  };
  const t0 = () => Math.max(0, (fin - Date.now()) / 1000);
  function tick() { const q = t0(); $('b', clock).textContent = fmtClock(q); clock.classList.toggle('low', q <= 60); if (q <= 0 && !listo) entrega(true); else if (sucio && Math.round(q) % 20 === 0) manda(); }
  async function entrega(tiempo) {
    if (listo) return; listo = true; fallo = false; clearInterval(timer); clearTimeout(guarda); dismissDialog(); sig.disabled = ant.disabled = true; nav.hidden = true;
    body.innerHTML = '<p class="simu-fin">Entregando…</p>';
    try {
      const r = await simApi('entregar', { id: s.id, respuestas: resp, salidas }); limpia();
      r.guardado === false ? final(r, tiempo ? 'Se acabó el tiempo' : 'Este simulacro ya cerró', 'Vale lo que alcanzó a guardarse antes.') : final(r, tiempo ? 'Se acabó el tiempo' : 'Entregado', '');
    } catch (e) { listo = false; fallo = true; sucio = true; copia(); body.innerHTML = `<div class="simu-fin"><h2>No se pudo entregar</h2><p>${esc(simError(e))} Lo que marcaste está en este dispositivo: inténtalo ya, porque cuando se acaba el tiempo no se recibe.</p></div>`; sig.disabled = false; sig.textContent = 'Intentar de nuevo'; sig.onclick = () => entrega(tiempo); }
  }
  function cierra() { listo = true; clearInterval(timer); clearTimeout(guarda); document.removeEventListener('keydown', tecla); document.removeEventListener('visibilitychange', sale); ov.classList.remove('open'); ov.innerHTML = ''; document.body.classList.remove('in-lesson'); lessonClose = null; go('home'); }
  lessonClose = async () => { if (listo) return cierra(); if (await ask({ title: '¿Salir del simulacro?', text: 'El reloj sigue corriendo. Puedes volver desde Inicio mientras te quede tiempo.', ok: 'Salir', cancel: 'Seguir', danger: true })) { if (listo) return; await manda(); cierra(); simRefresca(); } };
  $('[data-close]', ov).onclick = () => lessonClose();
  function sale() { if (listo || fallo) return; if (!document.hidden) { sucio = true; manda(); return; }   // al volver, se ajusta el reloj con la base
    { salidas++; sucio = true; copia(); manda(); } }
  function tecla(e) { if (listo || fallo || document.querySelector('dialog[open], .dialog')) return; const b = e.target.closest?.('[data-o]'); if (b && ['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); const j = (+b.dataset.o + (e.key === 'ArrowDown' ? 1 : 3)) % 4; resp[k] = -1; marca(k, j); pintaOps(j); } else if (/^[a-d]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) { const j = SIM_L.indexOf(e.key.toUpperCase()); resp[k] = -1; marca(k, j); pintaOps(j); } }
  document.addEventListener('keydown', tecla); document.addEventListener('visibilitychange', sale);
  timer = setInterval(tick, 500); pinta(); tick(); if (sucio) manda();
}
async function simRevisar(s, boton) {
  if (boton) boton.disabled = true;
  let d; try { d = await simApi('revisar', { id: s.id }); } catch (e) { if (boton) boton.disabled = false; return toast(simError(e)); }
  if (boton) boton.disabled = false;
  cleanup?.(); cleanup = null;
  const ov = $('#overlay'), nota = instNota(d.aciertos, d.n), les = new Map(); d.preguntas.forEach((p, i) => { if (p.l && d.respuestas[i] !== p.r) les.set(p.l, (les.get(p.l) || 0) + 1); });
  const rep = [...les].sort((a, b) => b[1] - a[1]).map(x => findLesson(x[0])).filter(Boolean).slice(0, 4);
  ov.innerHTML = `<div class="lesson exam simu"><div class="lesson-top"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="simu-t">${esc(d.titulo)}</b></div><div class="lesson-body"><div class="simu-rev"><div class="simu-nota"><b>${nota}</b><span>de 100${simNivelT(s.componente, nota).replace(/^ · (.*)$/, ' · <strong>$1</strong>')}<small>${d.aciertos} de ${d.n} preguntas</small></span></div>
    ${rep.length ? `<section class="er-sec er-rev"><h3>${ICON.bulb} Para repasar</h3>${rep.map(f => `<button class="btn ghost sm" type="button" data-les="${f.l.id}">${esc(f.l.title)} ${ICON.right}</button>`).join('')}</section>` : ''}
    ${d.preguntas.map((p, i) => { const o = d.respuestas[i], ok = o === p.r; return `<details class="er-q ${ok ? 'ok' : 'bad'}"><summary><span class="er-ic">${ok ? ICON.check : o < 0 ? '–' : ICON.x}</span><span><small>Pregunta ${i + 1} · ${ok ? 'Correcta' : o < 0 ? 'Sin responder' : 'Incorrecta'}</small>${simMate(p.q)}</span></summary><div class="er-q-body">${p.d != null && d.textos[p.d] ? simTexto(d.textos[p.d], false) : ''}<ol class="simu-op2">${p.o.map((x, j) => `<li class="${j === p.r ? 'ok' : j === o ? 'mal' : ''}"><b>${SIM_L[j]}</b><span>${simMate(x)}${j === p.r ? '<small>Correcta</small>' : j === o ? '<small>La que marcaste</small>' : ''}</span></li>`).join('')}</ol>${p.e ? `<p class="fb-exp">${simMate(p.e)}</p>` : ''}</div></details>`; }).join('')}</div></div><div class="lesson-foot"><button class="btn main" type="button">Continuar</button></div></div>`;
  ov.classList.add('open'); document.body.classList.add('in-lesson');
  const cierra = () => { ov.classList.remove('open'); ov.innerHTML = ''; document.body.classList.remove('in-lesson'); lessonClose = null; go('home'); };
  lessonClose = cierra; $('[data-close]', ov).onclick = cierra; $('.lesson-foot .btn', ov).onclick = cierra;
  ov.querySelectorAll('[data-les]').forEach(b => { b.onclick = () => { const f = findLesson(b.dataset.les); cierra(); if (f && isUnlocked(f.c, f.l)) startLesson(f.c, f.l); else openCourse('preicfes'); }; });
}
;
//#archivo js/simulacros-icf.js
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
;
//#archivo js/diagnostico-icf.js
// Preicfes · Prueba diagnóstica (spec 2026-11-30-tamizaje-saber11): ocho preguntas A–D originales por área, dos por cada escalón de
// dificultad (de la primera a la octava, cada vez más exigentes). Usa el motor de js/simulacros-icf.js, que va antes.
const PI_DIAG = (() => {
  const P = simP, T = simT;
  const textos = {
    recreo: T('El recreo también enseña', [
      'En algunos colegios, cuando un grupo se atrasa en una materia, la primera medida es quitarle el recreo. La intención parece sensata: más minutos de clase, más aprendizaje. Sin embargo, la cuenta no es tan sencilla.',
      'Durante el descanso los estudiantes comen, se mueven y conversan sin que nadie les diga de qué. Allí aprenden a pedir un turno, a resolver una pelea pequeña y a volver a concentrarse. Un grupo que pasa cuatro horas seguidas sentado no pone en la quinta la misma atención que en la primera.',
      'No digo que el horario sea intocable. Digo que, antes de recortar el descanso, el colegio debería preguntarse si lo que falta son minutos o es otra manera de enseñar.',
    ]),
    faro: T('La lámpara', [
      'Mi abuela encendía la lámpara de la ventana aunque ya había llegado todo el mundo. «Es por si acaso», decía, y se ponía a pelar las arvejas debajo de esa luz amarilla.',
      'Cuando mi hermano se fue a trabajar al puerto, ella no habló del asunto. Esa noche limpió el vidrio de la lámpara dos veces y cambió la mecha, que todavía estaba buena.',
    ]),
    ruta: T('Horario de la biblioteca del barrio', ['Consulta el horario antes de ir.'], [
      ['Día', 'Sala de lectura', 'Computadores'], ['Lunes a viernes', '8:00 a. m. a 6:00 p. m.', '10:00 a. m. a 5:00 p. m.'], ['Sábado', '9:00 a. m. a 1:00 p. m.', 'Cerrado'], ['Domingo', 'Cerrado', 'Cerrado'],
    ]),
    ventas: T('Panes vendidos en una panadería', ['La tabla muestra los panes vendidos durante cuatro días.'], [['Día', 'Panes'], ['Lunes', '120'], ['Martes', '180'], ['Miércoles', '90'], ['Jueves', '210']]),
    message: T('A message from Sofia', [
      'Hi Dan! I am sorry, I cannot go to the cinema tonight. My little brother is sick and my parents are working late, so I have to stay at home with him. Are you free on Saturday afternoon? The film is still on, and this time I will buy the popcorn. Sofia',
    ]),
    bikes: T('Bikes for everyone', [
      'Last year our town opened a free bicycle service. At first, many people thought nobody would use it, because the streets are steep and it often rains. The first months seemed to prove them right: most bikes stayed in their stations.',
      'Then the town added more stations near schools and painted safe lanes on the main roads. Today the bikes are hard to find after four o\'clock. Some neighbours still complain about the lanes, since there is less space to park, but few of them say the service is useless.',
    ]),
  };
  const lectura = [
    P('icf-lc-literal', 'Según el texto, ¿qué hacen algunos colegios cuando un grupo se atrasa en una materia?', ['Le quitan el recreo.', 'Le cambian el docente.', 'Le dan tareas para el fin de semana.', 'Le reducen las horas de clase.'], 0, 'El primer párrafo lo dice de forma directa: «la primera medida es quitarle el recreo».', 'recreo'),
    P('icf-lc-discontinuo', 'Camila solo puede ir el sábado y necesita usar un computador. Según el horario, ¿qué le pasará?', ['Podrá usarlo de 10:00 a. m. a 5:00 p. m.', 'Podrá usarlo de 9:00 a. m. a 1:00 p. m.', 'No podrá, porque los sábados la sala de computadores está cerrada.', 'No podrá, porque los sábados la biblioteca completa permanece cerrada.'], 2, 'La fila del sábado muestra la sala de lectura abierta, pero los computadores cerrados.', 'ruta'),
    P('icf-lc-estructura', 'En la expresión «la cuenta no es tan sencilla», el autor usa esa frase para', ['presentar una operación matemática que falta.', 'anunciar que va a discutir la idea que acaba de exponer.', 'aceptar que quitar el recreo es la medida que mejor funciona.', 'pedir que se sumen más minutos de clase.'], 1, 'Después de mostrar la idea de «más minutos, más aprendizaje», la frase abre la objeción que desarrolla el párrafo siguiente.', 'recreo'),
    P('icf-lc-inferir', 'Del segundo párrafo se puede deducir que, para el autor, el descanso', ['es tiempo perdido que conviene acortar.', 'solo sirve para que los estudiantes coman.', 'debería ocuparse con actividades dirigidas por algún docente.', 'ayuda a que la atención se recupere en las clases siguientes.'], 3, 'Dice que allí aprenden a «volver a concentrarse» y que sin pausas la atención de la quinta hora no es la misma.', 'recreo'),
    P('icf-lc-literario', '¿Qué revela que la abuela limpie el vidrio dos veces y cambie una mecha que estaba buena?', ['Que está preocupada por el nieto que se fue, aunque no lo diga.', 'Que la lámpara estaba dañada desde hacía tiempo.', 'Que le molesta que su nieto haya conseguido un trabajo tan lejos de casa.', 'Que quiere ahorrar para no comprar otra lámpara.'], 0, 'El relato no nombra el sentimiento: lo muestra con gestos innecesarios la misma noche de la partida, ligados a la luz que espera a los suyos.', 'faro'),
    P('icf-lc-argumento', '¿Cuál es la tesis del texto sobre el recreo?', ['El horario escolar debe quedarse como está, porque cualquier cambio en él afecta lo que se aprende.', 'Los colegios deben eliminar la quinta hora de clase.', 'Antes de recortar el descanso hay que revisar si el problema es de tiempo o de forma de enseñar.', 'Los estudiantes aprenden más en el recreo que en el salón.'], 2, 'El último párrafo reúne la posición: no declara intocable el horario, pide hacerse esa pregunta antes de recortar.', 'recreo'),
    P('icf-lc-evalua', '¿Cuál de estos hallazgos debilitaría más el argumento del autor?', ['Que en una encuesta la gran mayoría de los estudiantes dijo que el recreo es la parte del día que más le gusta.', 'Que grupos sin recreo durante un año mantuvieron igual la atención y aprendieron más que grupos parecidos con recreo.', 'Que algunos docentes prefieren clases de una hora.', 'Que en el recreo a veces ocurren peleas.'], 1, 'El argumento descansa en que sin pausa cae la atención y no se gana aprendizaje: una comparación que muestre lo contrario lo ataca en su base.', 'recreo'),
    P('icf-lc-filosofico', 'Un filósofo escribe: «Quien solo obedece una norma por miedo al castigo no ha decidido ser justo; ha decidido no ser castigado». ¿Qué distingue el autor?', ['Las normas justas de las normas injustas.', 'El castigo leve del castigo severo.', 'La obligación de obedecer de la prohibición de pensar.', 'La conducta correcta del motivo por el que se actúa.'], 3, 'Las dos personas pueden hacer lo mismo; la diferencia está en la razón: querer la justicia o evitar la sanción.'),
  ];
  const matematicas = [
    P('icf-ma-datos', '¿Cuántos panes más se vendieron el jueves que el miércoles?', ['120', '90', '210', '300'], 0, 'Jueves 210 y miércoles 90: la diferencia es 210 − 90 = 120.', 'ventas'),
    P('icf-ma-proporcion', 'Una camiseta cuesta $40 000 y tiene un descuento del 25 %. ¿Cuánto se paga?', ['$10 000', '$15 000', '$30 000', '$39 975'], 2, 'El 25 % de 40 000 es 10 000; se paga 40 000 − 10 000 = $30 000.'),
    P('icf-ma-proporcion', 'Tres cuadernos iguales cuestan $13 500. ¿Cuánto cuestan siete de esos cuadernos?', ['$27 000', '$31 500', '$40 500', '$94 500'], 1, 'Cada cuaderno cuesta 13 500 ÷ 3 = 4 500, y siete cuestan 7 × 4 500 = $31 500.'),
    P('icf-ma-azar', 'En una bolsa hay 5 fichas rojas, 3 azules y 2 verdes. Si se saca una al azar, ¿cuál es la probabilidad de que no sea roja?', ['$\\frac{1}{5}$', '$\\frac{3}{10}$', '$\\frac{5}{8}$', '$\\frac{1}{2}$'], 3, 'No rojas hay 3 + 2 = 5 de un total de 10, así que la probabilidad es 5/10 = 1/2.'),
    P('icf-ma-lineal', 'Un plan de celular cobra 15 000 pesos fijos más 200 pesos por minuto. Si la cuenta fue de 39 000 pesos, ¿cuántos minutos se usaron?', ['75', '120', '195', '270'], 1, 'Sin el cargo fijo quedan 39 000 − 15 000 = 24 000, y 24 000 ÷ 200 = 120 minutos.'),
    P('icf-ma-medida', 'Un tanque con forma de caja mide 2 m de largo, 1,5 m de ancho y 1 m de alto. Está lleno al 60 %. ¿Cuántos litros tiene? (1 m³ = 1 000 L)', ['180 L', '1 200 L', '1 800 L', '3 000 L'], 2, 'El volumen es 2 × 1,5 × 1 = 3 m³ y el 60 % son 1,8 m³, es decir, 1 800 L.'),
    P('icf-ma-dispersion', 'Las notas de Ana son 3, 3, 3 y 3; las de Bruno son 1, 5, 2 y 4. ¿Qué afirmación es verdadera?', ['Ana tiene mayor promedio que Bruno.', 'Bruno tiene mayor promedio que Ana, porque en una de sus notas sacó la más alta.', 'Los dos tienen el mismo promedio y sus notas varían igual.', 'Los dos tienen el mismo promedio, pero las notas de Bruno varían más.'], 3, 'Ambos suman 12 en cuatro notas (promedio 3); las de Ana no cambian y las de Bruno van de 1 a 5.'),
    P('icf-ma-argumenta', 'El precio de un artículo sube un 20 % y luego baja un 20 % sobre el nuevo precio. Comparado con el precio inicial, el precio final', ['es 4 % menor.', 'es igual.', 'es 4 % mayor.', 'es 40 % menor.'], 0, 'Se multiplica por 1,2 y luego por 0,8: 1,2 × 0,8 = 0,96, o sea, 96 % del precio inicial.'),
  ];
  const sociales = [
    P('icf-sc-constitucion', 'En Colombia, ¿cuál rama del poder público tiene como función principal hacer las leyes?', ['La rama legislativa, en cabeza del Congreso.', 'La rama ejecutiva, en cabeza del presidente.', 'La rama judicial, en cabeza de las altas cortes.', 'Los organismos de control, como la Procuraduría.'], 0, 'El Congreso (Senado y Cámara) integra la rama legislativa: hace las leyes y ejerce control político.'),
    P('icf-sc-ciudadania', 'A una niña le niegan la atención en salud y su vida está en riesgo. ¿Qué mecanismo está pensado para proteger de forma rápida su derecho fundamental?', ['El referendo', 'La acción de tutela', 'El cabildo abierto', 'La moción de censura'], 1, 'La tutela permite pedir a un juez la protección inmediata de derechos fundamentales amenazados o vulnerados.'),
    P('icf-sc-participacion', 'Un grupo de ciudadanos considera que su alcalde incumplió el programa de gobierno y quiere que, con el voto, deje el cargo. ¿Qué mecanismo deben promover?', ['El plebiscito', 'La consulta popular', 'La revocatoria del mandato', 'La iniciativa popular legislativa'], 2, 'La revocatoria del mandato permite a los electores terminar anticipadamente el periodo de un alcalde o un gobernador.'),
    P('icf-sc-economia', 'En un país los precios suben mucho más rápido que los salarios. ¿Cuál es la consecuencia más directa para las familias?', ['Pueden comprar más cosas con el mismo sueldo.', 'Sus deudas desaparecen.', 'Consiguen empleo con mayor facilidad que antes.', 'Con el mismo sueldo pueden comprar menos cosas.'], 3, 'Si los precios crecen más que los ingresos, cae el poder adquisitivo: cada peso alcanza para menos.'),
    P('icf-sc-fuentes', 'Una investigadora estudia una huelga ocurrida hace un siglo. ¿Cuál de estas es una fuente primaria?', ['Una novela escrita el año pasado sobre la huelga.', 'Una carta que escribió una huelguista durante esos días.', 'Un manual escolar que resume lo ocurrido.', 'Una conferencia reciente de un historiador experto en esa huelga.'], 1, 'Es primaria la fuente producida en la época por quien vivió o presenció los hechos; las demás los reconstruyen después.'),
    P('icf-sc-geografia', 'En la parte alta de una cuenca se talan los bosques para sembrar. ¿Qué efecto es más probable río abajo?', ['Un caudal que se mantiene casi igual durante todo el año.', 'Menos sedimentos en el cauce.', 'Un clima más frío en la desembocadura.', 'Crecientes más bruscas en lluvias y menos agua en sequía.'], 3, 'El bosque retiene el agua y sujeta el suelo; sin él, la lluvia escurre de golpe, arrastra tierra y queda menos reserva para la sequía.'),
    P('icf-sc-perspectivas', 'Se propone cerrar al tráfico la calle principal. Un comerciante dice que perderá clientes; una madre, que sus hijos caminarán más seguros. ¿Qué explica mejor el desacuerdo?', ['Uno de los dos no conoce la calle.', 'La norma de tránsito no permite peatones.', 'Cada uno valora la medida según cómo afecta sus intereses y necesidades.', 'El comerciante es el único de los dos que usa esa calle y por eso conoce sus problemas.'], 2, 'Ambos pueden tener datos ciertos: miran efectos distintos de la misma decisión según su posición.'),
    P('icf-sc-sistemico', 'Para reducir la congestión, una ciudad restringe los carros particulares según la placa. Al año hay más motos y más carros viejos comprados como segundo vehículo. ¿Qué muestra este caso?', ['Que una medida puede provocar respuestas de la gente que reducen el efecto buscado.', 'Que las restricciones por placa terminan siempre por eliminar la congestión de una ciudad.', 'Que la congestión depende solo del número de calles.', 'Que las motos no ocupan espacio en las vías.'], 0, 'La gente se adapta a la regla; esos efectos no previstos deben considerarse al diseñar la política.'),
  ];
  const ciencias = [
    P('icf-cn-materia', '¿Cuál es el método más sencillo para separar la arena que está mezclada con agua?', ['Filtración', 'Destilación', 'Imantación', 'Cromatografía'], 0, 'La arena no se disuelve: el filtro deja pasar el agua y retiene los granos.'),
    P('icf-cn-celula', '¿Qué estructura de la célula vegetal realiza la fotosíntesis?', ['La mitocondria', 'El núcleo', 'El cloroplasto', 'La pared celular'], 2, 'Los cloroplastos contienen clorofila, que capta la luz para producir azúcares.'),
    P('icf-cn-movimiento', 'Una ciclista recorre 36 km en 1 hora y 30 minutos. ¿Cuál es su rapidez media?', ['18 km/h', '24 km/h', '36 km/h', '54 km/h'], 1, 'El tiempo es 1,5 h; la rapidez media es 36 ÷ 1,5 = 24 km/h.'),
    P('icf-cn-ecosistemas', 'En una cadena pasto → saltamontes → rana → culebra, una enfermedad elimina casi todas las ranas. ¿Qué es lo más probable a corto plazo?', ['Que disminuyan los saltamontes.', 'Que aumenten las culebras.', 'Que el pasto crezca sin control porque nadie lo consume.', 'Que aumenten los saltamontes y disminuya el pasto.'], 3, 'Sin ranas, mueren menos saltamontes; al ser más, consumen más pasto, y las culebras pierden alimento.'),
    P('icf-cn-indaga', 'Para saber si la cantidad de luz afecta el crecimiento de una planta, ¿cuál diseño es adecuado?', ['Cambiar a la vez la luz, el agua y el tipo de suelo.', 'Usar plantas iguales con el mismo suelo y agua, y variar solo las horas de luz.', 'Observar una sola planta durante un día.', 'Usar plantas distintas y regar más las que reciben menos horas de luz, para compensar.'], 1, 'Para atribuir la diferencia a la luz hay que cambiar solo esa variable y mantener iguales las demás.'),
    P('icf-cn-herencia', 'En una planta, el color morado (A) domina sobre el blanco (a). Se cruzan dos plantas Aa. ¿Qué probabilidad hay de que un descendiente sea blanco?', ['0', '$\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{3}{4}$'], 2, 'Las combinaciones son AA, Aa, Aa y aa: solo aa es blanca, una de cuatro.'),
    P('icf-cn-gases', 'Un gas está en un recipiente cerrado de paredes rígidas. Si se calienta, ¿qué ocurre?', ['Sus partículas se mueven más rápido y la presión aumenta.', 'Sus partículas aumentan de tamaño y la presión del gas se mantiene igual.', 'Aumenta la masa del gas.', 'El volumen del gas disminuye.'], 0, 'Con volumen fijo, al subir la temperatura las partículas chocan con más energía y frecuencia contra las paredes.'),
    P('icf-cn-electrico', 'Dos bombillos iguales se conectan en serie a una pila. Después se conectan en paralelo a la misma pila. ¿Qué se observa en paralelo?', ['Cada uno brilla menos que antes y, si se quita uno, el otro se apaga.', 'Brillan igual que en serie.', 'Solo uno de los dos enciende.', 'Cada uno brilla más y, si se quita uno, el otro sigue encendido.'], 3, 'En paralelo cada bombillo recibe todo el voltaje de la pila y tiene su propio camino para la corriente.'),
  ];
  const ingles = [
    P('icf-en-base', 'Choose the word for this description: "You use it when it is raining."', ['an umbrella', 'a pillow', 'a spoon', 'a ruler'], 0, 'Un paraguas (umbrella) se usa cuando llueve.'),
    P('icf-en-avisos', 'Where can you see this notice? "Please keep quiet. People are reading."', ['At a stadium', 'In a library', 'At a bus stop', 'In a swimming pool'], 1, 'Pide silencio porque hay gente leyendo: es el aviso de una biblioteca.'),
    P('icf-en-dialogos', 'Complete the conversation. A: "I have a terrible headache." B: "___"', ['Congratulations!', 'Yes, I usually have it on the table.', 'I\'m sorry. Do you need anything?', 'It\'s next to the bank.'], 2, 'Ante un malestar se responde con interés: «Lo siento, ¿necesitas algo?».'),
    P('icf-en-verbos', 'Choose the correct option: "My sister ___ to school by bus every day."', ['go', 'going', 'gone', 'goes'], 3, 'Con he, she o it en presente simple el verbo lleva -es: «she goes».'),
    P('icf-en-corto', 'Why can\'t Sofia go to the cinema tonight?', ['She does not like the film they chose.', 'She has to look after her brother.', 'She has to work late.', 'She is sick.'], 1, 'Dice que su hermano está enfermo y que debe quedarse en casa con él.', 'message'),
    P('icf-en-gramatica', 'Choose the correct option: "If it ___ tomorrow, we will stay at home."', ['rains', 'will rain', 'rained', 'would rain'], 0, 'En el primer condicional la parte con «if» va en presente simple, y el resultado con «will».'),
    P('icf-en-largo', 'What helped people start using the bicycles?', ['The streets became less steep.', 'It stopped raining so often.', 'The town added stations near schools and safe lanes.', 'Parking near the main roads became easier for everyone.'], 2, 'El segundo párrafo cuenta que se pusieron más estaciones y carriles seguros antes de que se volvieran populares.', 'bikes'),
    P('icf-en-inferencia', 'What can we conclude from the text about the neighbours who complain?', ['They think nobody uses the bikes.', 'They want the town to close every station, because the service has not been useful to anyone.', 'They ride the bikes after four o\'clock.', 'They dislike an effect of the lanes, but most do not deny the service is useful.'], 3, 'Se quejan del espacio para parquear, pero «pocos» dicen que el servicio sea inútil.', 'bikes'),
  ];
  // Arriba van escritas en cualquier puesto: aquí la correcta pasa al que dice cada clave (dos por letra en cada área).
  const pon = (L, claves) => L.map((it, i) => { const o = it.o.filter((_, j) => j !== it.r); o.splice(claves[i], 0, it.o[it.r]); return { ...it, o, r: claves[i] }; });
  return { id: 'icf-diag', titulo: 'Prueba diagnóstica', diag: true, minutos: 12, textos, pruebas: {
    lectura: pon(lectura, [2, 0, 3, 1, 0, 3, 1, 2]), matematicas: pon(matematicas, [1, 3, 0, 2, 3, 0, 2, 1]), sociales: pon(sociales, [3, 1, 0, 2, 2, 0, 1, 3]),
    ciencias: pon(ciencias, [1, 0, 3, 2, 0, 3, 2, 1]), ingles: pon(ingles, [2, 3, 1, 0, 3, 1, 0, 2]) } };
})();
;
//#esqueleto simulacros
// Esqueleto (simulacros): lo saca tools/empaquetar.js de los datos ya armados; el contenido llega con su curso.
PI_SIMULACROS.push(...JSON.parse('[{"id":"icf-sim-1","titulo":"Simulacro 1","textos":{},"pruebas":{"lectura":[{"m":"icf-lc-literal","r":1},{"m":"icf-lc-literario","r":3},{"m":"icf-lc-literal","r":0},{"m":"icf-lc-estructura","r":2},{"m":"icf-lc-literario","r":0},{"m":"icf-lc-evalua","r":1},{"m":"icf-lc-argumento","r":2},{"m":"icf-lc-estructura","r":0},{"m":"icf-lc-argumento","r":3},{"m":"icf-lc-literal","r":1},{"m":"icf-lc-evalua","r":3},{"m":"icf-lc-estructura","r":2},{"m":"icf-lc-filosofico","r":0},{"m":"icf-lc-filosofico","r":2},{"m":"icf-lc-filosofico","r":1},{"m":"icf-lc-evalua","r":3},{"m":"icf-lc-literal","r":2},{"m":"icf-lc-estructura","r":0},{"m":"icf-lc-discontinuo","r":3},{"m":"icf-lc-discontinuo","r":1},{"m":"icf-lc-discontinuo","r":2},{"m":"icf-lc-discontinuo","r":0},{"m":"icf-lc-evalua","r":1},{"m":"icf-lc-literal","r":3}],"matematicas":[{"m":"icf-ma-datos","r":0},{"m":"icf-ma-proporcion","r":2},{"m":"icf-ma-finanzas","r":1},{"m":"icf-ma-azar","r":3},{"m":"icf-ma-azar","r":1},{"m":"icf-ma-medida","r":0},{"m":"icf-ma-medida","r":3},{"m":"icf-ma-lineal","r":2},{"m":"icf-ma-lineal","r":2},{"m":"icf-ma-forma","r":1},{"m":"icf-ma-forma","r":0},{"m":"icf-ma-ecuaciones","r":3},{"m":"icf-ma-ecuaciones","r":3},{"m":"icf-ma-argumenta","r":0},{"m":"icf-ma-finanzas","r":2},{"m":"icf-ma-curvas","r":1},{"m":"icf-ma-curvas","r":1},{"m":"icf-ma-espacio","r":3},{"m":"icf-ma-dispersion","r":0},{"m":"icf-ma-dispersion","r":2},{"m":"icf-ma-numeros","r":0},{"m":"icf-ma-numeros","r":1},{"m":"icf-ma-azar","r":3},{"m":"icf-ma-datos","r":2}],"sociales":[{"m":"icf-sc-constitucion","r":2},{"m":"icf-sc-constitucion","r":0},{"m":"icf-sc-participacion","r":3},{"m":"icf-sc-participacion","r":1},{"m":"icf-sc-perspectivas","r":1},{"m":"icf-sc-perspectivas","r":2},{"m":"icf-sc-fuentes","r":0},{"m":"icf-sc-fuentes","r":3},{"m":"icf-sc-sistemico","r":3},{"m":"icf-sc-sistemico","r":1},{"m":"icf-sc-historia","r":2},{"m":"icf-sc-historia","r":0},{"m":"icf-sc-historia","r":0},{"m":"icf-sc-mundo","r":3},{"m":"icf-sc-mundo","r":1},{"m":"icf-sc-geografia","r":2},{"m":"icf-sc-geografia","r":2},{"m":"icf-sc-economia","r":0},{"m":"icf-sc-economia","r":3},{"m":"icf-sc-economia","r":1},{"m":"icf-sc-modelos","r":1},{"m":"icf-sc-modelos","r":3},{"m":"icf-sc-constitucion","r":2},{"m":"icf-sc-participacion","r":0}],"ciencias":[{"m":"icf-cn-indaga","r":3},{"m":"icf-cn-indaga","r":1},{"m":"icf-cn-celula","r":0},{"m":"icf-cn-celula","r":2},{"m":"icf-cn-celula","r":2},{"m":"icf-cn-movimiento","r":3},{"m":"icf-cn-movimiento","r":1},{"m":"icf-cn-movimiento","r":0},{"m":"icf-cn-materia","r":0},{"m":"icf-cn-ecosistemas","r":2},{"m":"icf-cn-ecosistemas","r":3},{"m":"icf-cn-energia","r":1},{"m":"icf-cn-energia","r":1},{"m":"icf-cn-atomo","r":0},{"m":"icf-cn-atomo","r":2},{"m":"icf-cn-herencia","r":3},{"m":"icf-cn-herencia","r":3},{"m":"icf-cn-reacciones","r":1},{"m":"icf-cn-reacciones","r":0},{"m":"icf-cn-ondas","r":2},{"m":"icf-cn-gases","r":2},{"m":"icf-cn-electrico","r":0},{"m":"icf-cn-cts","r":1},{"m":"icf-cn-gases","r":3}],"ingles":[{"m":"icf-en-avisos","r":0},{"m":"icf-en-avisos","r":3},{"m":"icf-en-avisos","r":2},{"m":"icf-en-avisos","r":1},{"m":"icf-en-avisos","r":3},{"m":"icf-en-avisos","r":1},{"m":"icf-en-avisos","r":2},{"m":"icf-en-dialogos","r":0},{"m":"icf-en-dialogos","r":1},{"m":"icf-en-dialogos","r":0},{"m":"icf-en-dialogos","r":3},{"m":"icf-en-gramatica","r":2},{"m":"icf-en-gramatica","r":2},{"m":"icf-en-gramatica","r":1},{"m":"icf-en-gramatica","r":0},{"m":"icf-en-corto","r":3},{"m":"icf-en-corto","r":0},{"m":"icf-en-corto","r":2},{"m":"icf-en-corto","r":1},{"m":"icf-en-largo","r":3},{"m":"icf-en-largo","r":3},{"m":"icf-en-largo","r":2},{"m":"icf-en-inferencia","r":0},{"m":"icf-en-largo","r":1}]}},{"id":"icf-sim-2","titulo":"Simulacro 2","textos":{},"pruebas":{"lectura":[{"m":"icf-lc-literal","r":1},{"m":"icf-lc-literario","r":3},{"m":"icf-lc-literal","r":0},{"m":"icf-lc-estructura","r":2},{"m":"icf-lc-literario","r":0},{"m":"icf-lc-evalua","r":2},{"m":"icf-lc-argumento","r":3},{"m":"icf-lc-argumento","r":0},{"m":"icf-lc-estructura","r":1},{"m":"icf-lc-literal","r":2},{"m":"icf-lc-evalua","r":1},{"m":"icf-lc-comparar","r":3},{"m":"icf-lc-filosofico","r":2},{"m":"icf-lc-filosofico","r":0},{"m":"icf-lc-estructura","r":3},{"m":"icf-lc-filosofico","r":1},{"m":"icf-lc-filosofico","r":3},{"m":"icf-lc-evalua","r":2},{"m":"icf-lc-discontinuo","r":0},{"m":"icf-lc-discontinuo","r":1},{"m":"icf-lc-literal","r":3},{"m":"icf-lc-discontinuo","r":1},{"m":"icf-lc-estructura","r":0},{"m":"icf-lc-evalua","r":2}],"matematicas":[{"m":"icf-ma-datos","r":2},{"m":"icf-ma-datos","r":3},{"m":"icf-ma-proporcion","r":0},{"m":"icf-ma-proporcion","r":1},{"m":"icf-ma-azar","r":2},{"m":"icf-ma-azar","r":1},{"m":"icf-ma-azar","r":3},{"m":"icf-ma-medida","r":2},{"m":"icf-ma-medida","r":0},{"m":"icf-ma-lineal","r":3},{"m":"icf-ma-lineal","r":1},{"m":"icf-ma-forma","r":3},{"m":"icf-ma-forma","r":2},{"m":"icf-ma-ecuaciones","r":0},{"m":"icf-ma-ecuaciones","r":1},{"m":"icf-ma-argumenta","r":3},{"m":"icf-ma-argumenta","r":1},{"m":"icf-ma-finanzas","r":0},{"m":"icf-ma-finanzas","r":2},{"m":"icf-ma-curvas","r":1},{"m":"icf-ma-curvas","r":3},{"m":"icf-ma-espacio","r":0},{"m":"icf-ma-dispersion","r":2},{"m":"icf-ma-numeros","r":0}],"sociales":[{"m":"icf-sc-constitucion","r":1},{"m":"icf-sc-constitucion","r":3},{"m":"icf-sc-constitucion","r":2},{"m":"icf-sc-participacion","r":0},{"m":"icf-sc-participacion","r":3},{"m":"icf-sc-participacion","r":1},{"m":"icf-sc-perspectivas","r":3},{"m":"icf-sc-perspectivas","r":2},{"m":"icf-sc-fuentes","r":0},{"m":"icf-sc-fuentes","r":1},{"m":"icf-sc-sistemico","r":3},{"m":"icf-sc-sistemico","r":1},{"m":"icf-sc-historia","r":0},{"m":"icf-sc-historia","r":2},{"m":"icf-sc-historia","r":1},{"m":"icf-sc-mundo","r":3},{"m":"icf-sc-mundo","r":0},{"m":"icf-sc-mundo","r":2},{"m":"icf-sc-geografia","r":0},{"m":"icf-sc-geografia","r":2},{"m":"icf-sc-economia","r":3},{"m":"icf-sc-economia","r":0},{"m":"icf-sc-modelos","r":1},{"m":"icf-sc-modelos","r":2}],"ciencias":[{"m":"icf-cn-indaga","r":1},{"m":"icf-cn-indaga","r":3},{"m":"icf-cn-celula","r":2},{"m":"icf-cn-celula","r":0},{"m":"icf-cn-celula","r":1},{"m":"icf-cn-movimiento","r":3},{"m":"icf-cn-movimiento","r":1},{"m":"icf-cn-materia","r":0},{"m":"icf-cn-materia","r":2},{"m":"icf-cn-ecosistemas","r":1},{"m":"icf-cn-ecosistemas","r":3},{"m":"icf-cn-energia","r":0},{"m":"icf-cn-energia","r":2},{"m":"icf-cn-atomo","r":0},{"m":"icf-cn-atomo","r":2},{"m":"icf-cn-herencia","r":3},{"m":"icf-cn-herencia","r":0},{"m":"icf-cn-reacciones","r":1},{"m":"icf-cn-reacciones","r":2},{"m":"icf-cn-ondas","r":1},{"m":"icf-cn-ondas","r":3},{"m":"icf-cn-gases","r":2},{"m":"icf-cn-electrico","r":0},{"m":"icf-cn-cts","r":3}],"ingles":[{"m":"icf-en-avisos","r":3},{"m":"icf-en-avisos","r":1},{"m":"icf-en-avisos","r":0},{"m":"icf-en-avisos","r":2},{"m":"icf-en-vocabulario","r":1},{"m":"icf-en-vocabulario","r":3},{"m":"icf-en-vocabulario","r":0},{"m":"icf-en-dialogos","r":2},{"m":"icf-en-dialogos","r":0},{"m":"icf-en-dialogos","r":2},{"m":"icf-en-dialogos","r":3},{"m":"icf-en-gramatica","r":0},{"m":"icf-en-gramatica","r":1},{"m":"icf-en-gramatica","r":2},{"m":"icf-en-gramatica","r":1},{"m":"icf-en-corto","r":3},{"m":"icf-en-corto","r":2},{"m":"icf-en-corto","r":0},{"m":"icf-en-inferencia","r":3},{"m":"icf-en-largo","r":1},{"m":"icf-en-largo","r":3},{"m":"icf-en-largo","r":2},{"m":"icf-en-vocabulario","r":0},{"m":"icf-en-inferencia","r":1}]}},{"id":"icf-sim-3","titulo":"Simulacro 3","textos":{},"pruebas":{"lectura":[{"m":"icf-lc-literal","r":1},{"m":"icf-lc-literario","r":3},{"m":"icf-lc-literal","r":0},{"m":"icf-lc-literario","r":1},{"m":"icf-lc-estructura","r":2},{"m":"icf-lc-evalua","r":0},{"m":"icf-lc-argumento","r":3},{"m":"icf-lc-estructura","r":2},{"m":"icf-lc-argumento","r":1},{"m":"icf-lc-literal","r":0},{"m":"icf-lc-evalua","r":2},{"m":"icf-lc-comparar","r":1},{"m":"icf-lc-filosofico","r":3},{"m":"icf-lc-filosofico","r":1},{"m":"icf-lc-filosofico","r":0},{"m":"icf-lc-estructura","r":2},{"m":"icf-lc-filosofico","r":3},{"m":"icf-lc-evalua","r":0},{"m":"icf-lc-discontinuo","r":1},{"m":"icf-lc-discontinuo","r":3},{"m":"icf-lc-literal","r":2},{"m":"icf-lc-discontinuo","r":2},{"m":"icf-lc-argumento","r":0},{"m":"icf-lc-evalua","r":3}],"matematicas":[{"m":"icf-ma-datos","r":0},{"m":"icf-ma-datos","r":3},{"m":"icf-ma-proporcion","r":2},{"m":"icf-ma-proporcion","r":1},{"m":"icf-ma-proporcion","r":0},{"m":"icf-ma-azar","r":2},{"m":"icf-ma-azar","r":1},{"m":"icf-ma-numeros","r":3},{"m":"icf-ma-medida","r":1},{"m":"icf-ma-medida","r":0},{"m":"icf-ma-lineal","r":2},{"m":"icf-ma-lineal","r":3},{"m":"icf-ma-forma","r":0},{"m":"icf-ma-forma","r":1},{"m":"icf-ma-ecuaciones","r":3},{"m":"icf-ma-ecuaciones","r":2},{"m":"icf-ma-argumenta","r":2},{"m":"icf-ma-argumenta","r":0},{"m":"icf-ma-finanzas","r":3},{"m":"icf-ma-finanzas","r":1},{"m":"icf-ma-curvas","r":3},{"m":"icf-ma-curvas","r":0},{"m":"icf-ma-espacio","r":1},{"m":"icf-ma-dispersion","r":2}],"sociales":[{"m":"icf-sc-constitucion","r":2},{"m":"icf-sc-constitucion","r":1},{"m":"icf-sc-constitucion","r":3},{"m":"icf-sc-participacion","r":1},{"m":"icf-sc-participacion","r":0},{"m":"icf-sc-participacion","r":2},{"m":"icf-sc-perspectivas","r":3},{"m":"icf-sc-perspectivas","r":0},{"m":"icf-sc-fuentes","r":1},{"m":"icf-sc-fuentes","r":3},{"m":"icf-sc-sistemico","r":2},{"m":"icf-sc-sistemico","r":2},{"m":"icf-sc-historia","r":0},{"m":"icf-sc-historia","r":3},{"m":"icf-sc-historia","r":1},{"m":"icf-sc-mundo","r":3},{"m":"icf-sc-mundo","r":0},{"m":"icf-sc-mundo","r":1},{"m":"icf-sc-geografia","r":2},{"m":"icf-sc-geografia","r":0},{"m":"icf-sc-economia","r":3},{"m":"icf-sc-economia","r":2},{"m":"icf-sc-modelos","r":1},{"m":"icf-sc-modelos","r":0}],"ciencias":[{"m":"icf-cn-indaga","r":2},{"m":"icf-cn-indaga","r":3},{"m":"icf-cn-celula","r":0},{"m":"icf-cn-celula","r":1},{"m":"icf-cn-celula","r":3},{"m":"icf-cn-movimiento","r":2},{"m":"icf-cn-movimiento","r":2},{"m":"icf-cn-materia","r":0},{"m":"icf-cn-materia","r":3},{"m":"icf-cn-ecosistemas","r":1},{"m":"icf-cn-ecosistemas","r":3},{"m":"icf-cn-energia","r":0},{"m":"icf-cn-energia","r":1},{"m":"icf-cn-atomo","r":2},{"m":"icf-cn-atomo","r":0},{"m":"icf-cn-herencia","r":3},{"m":"icf-cn-herencia","r":2},{"m":"icf-cn-reacciones","r":1},{"m":"icf-cn-reacciones","r":0},{"m":"icf-cn-ondas","r":2},{"m":"icf-cn-ondas","r":1},{"m":"icf-cn-gases","r":3},{"m":"icf-cn-electrico","r":1},{"m":"icf-cn-cts","r":0}],"ingles":[{"m":"icf-en-avisos","r":2},{"m":"icf-en-avisos","r":2},{"m":"icf-en-avisos","r":0},{"m":"icf-en-avisos","r":3},{"m":"icf-en-vocabulario","r":1},{"m":"icf-en-vocabulario","r":3},{"m":"icf-en-vocabulario","r":0},{"m":"icf-en-dialogos","r":1},{"m":"icf-en-dialogos","r":2},{"m":"icf-en-dialogos","r":0},{"m":"icf-en-dialogos","r":3},{"m":"icf-en-gramatica","r":2},{"m":"icf-en-gramatica","r":1},{"m":"icf-en-gramatica","r":0},{"m":"icf-en-gramatica","r":2},{"m":"icf-en-corto","r":1},{"m":"icf-en-corto","r":3},{"m":"icf-en-corto","r":1},{"m":"icf-en-inferencia","r":0},{"m":"icf-en-largo","r":2},{"m":"icf-en-largo","r":3},{"m":"icf-en-largo","r":0},{"m":"icf-en-vocabulario","r":1},{"m":"icf-en-inferencia","r":3}]}}]'));
;
//#archivo js/portal.js
// El portal de la institución dentro de la app (spec 2026-11-25-portal-en-la-app): es una sección más del menú («Portal»). Se abre en un
// marco propio, a pantalla completa, que trae el mismo menú con sus opciones; desde él se vuelve a Inicio, Mis cursos o Tú sin recargar.
// También recorta, para un docente responsable, los componentes del Preicfes que no dirige.
const enEquipo = () => Cuenta.inst.equipo || [];
const portalPuede = () => !!Cuenta.user && ((Cuenta.perfil || {}).rol === 'gestor' || enEquipo().length > 0);
// Componentes de un docente responsable; null: no se recorta (gestor, administración, estudiante o docente sin asignar). Pura.
function portalComps(perfil, equipo) {
  if (!perfil || perfil.rol !== 'gestor' || !equipo.length || equipo.some(e => e.papel !== 'docente')) return null;
  const cs = [...new Set(equipo.flatMap(e => e.componentes || []))];
  return cs.length ? cs : null;
}
const portalMios = () => (Cuenta.user ? portalComps(Cuenta.perfil, enEquipo()) : null);
// Deja en el curso solo esos componentes (y lo devuelve entero si cambia la cuenta): así todas las pantallas lo respetan.
let portalClave = '';
function portalRecorta(cs = portalMios(), c = COURSES.find(x => x.id === 'preicfes')) {
  const clave = cs ? [...cs].sort().join() : '';
  if (!c || !c.blocks || clave === portalClave) return;
  portalClave = clave;
  if (!c.entero) c.entero = { blocks: c.blocks, units: c.units };
  c.blocks = cs ? c.entero.blocks.filter(b => cs.includes(b.id)) : c.entero.blocks;
  c.units = cs ? c.entero.units.filter(u => cs.includes(u.block)) : c.entero.units;
  if (typeof openWorld !== 'undefined') { openWorld = null; openBlock = null; }
  if (typeof gymFocus !== 'undefined') gymFocus = null;
}
function portalMarca() {
  const b = document.querySelector('#tabbar [data-tab="portal"]'); if (b) b.hidden = !portalPuede();
  // Gestor: un solo panel. El «Inicio» de la app se esconde y el del panel toma su nombre (el docente no cambia).
  const unico = typeof panelGestor === 'function' && panelGestor(), ini = document.querySelector('#tabbar [data-tab="home"]'); if (ini) ini.hidden = unico;
  document.body.classList.toggle('gestor-unico', !!unico);   // su «Inicio» (el panel) va de primero en el menú
  const rot = b && [...b.childNodes].filter(n => n.nodeType === 3).pop(); if (rot) rot.nodeValue = unico ? 'Inicio' : 'Portal';
  portalRecorta();
  const f = document.querySelector('#portal'); if (f && f.dataset.de !== (Cuenta.user || {}).id) f.remove();   // otra cuenta: nada de la anterior
}
// El marco solo tapa la app cuando el portal ya está listo: si no carga, la app y su menú siguen ahí.
const portalListo = f => !!f && f.dataset.listo === '1';
function portalVe(si) {
  const f = document.querySelector('#portal'), ve = si && portalListo(f);
  document.body.classList.toggle('en-portal', ve); $('#app').inert = ve;
  if (f) f.hidden = portalListo(f) ? !si : false;
  if (f && !si && !portalListo(f)) f.remove();   // se fue antes de que cargara
}
function portalDice(html) { view.innerHTML = `<div class="portal-espera">${html}</div>`; const b = $('[data-otra]', view); if (b) b.onclick = renderPortal; }
function portalFalla(t) { document.querySelector('#portal')?.remove(); if (tab !== 'portal') return; portalVe(false); portalDice(`<p>${esc(t)}</p><button class="btn" type="button" data-otra>Reintentar</button>`); }
function renderPortal() {
  let f = document.querySelector('#portal');
  if (f && !portalListo(f)) { f.remove(); f = null; }
  if (f) { view.innerHTML = ''; portalVe(true); f.focus(); try { f.contentWindow.portalRefresca(); } catch (e) { /* sigue con lo que tiene */ } return; }
  if (!navigator.onLine) return portalFalla('Para abrir el portal necesitas conexión.');
  portalDice('<p>Abriendo tu portal…</p>');
  f = document.createElement('iframe'); f.id = 'portal'; f.title = 'Portal de tu institución'; f.src = 'instituciones/portal/'; f.dataset.de = Cuenta.user.id;
  document.documentElement.appendChild(f);   // fuera de <body>, que en computador lleva zoom: el portal trae el suyo
  setTimeout(() => { if (f.isConnected && !portalListo(f)) portalFalla('El portal tarda en responder.'); }, 20000);
}
// Lo que el portal le pide a la app (mismo origen).
if (typeof window !== 'undefined') {
  window.zukaIr = t => { if (!['home', 'cursos', 'profile'].includes(t)) return; profileSub = null; go(t); document.querySelector(`#tabbar [data-tab="${t}"]`)?.focus({ preventScroll: true }); };
  window.zukaListo = () => { const f = document.querySelector('#portal'); if (!f) return; f.dataset.listo = '1'; if (tab === 'portal') { view.innerHTML = ''; portalVe(true); f.focus(); } else f.hidden = true; };
  window.zukaFalla = portalFalla;
  try { localStorage.setItem('zuka-portal', '1'); } catch (e) { /* el portal se queda en su página */ }   // esta app ya lo trae dentro
}
// Atrás del celular con el portal abierto: lo consume el portal si tiene algo que cerrar o una vista anterior (js/back.js).
function portalAtras() { const f = document.querySelector('#portal'); if (tab !== 'portal' || !portalListo(f)) return false; try { return f.contentWindow.portalVuelve(); } catch (e) { return false; } }
// Al entrar con su código, o al llegar de /instituciones/portal, se abre el portal.
let portalPend = typeof location !== 'undefined' && /[?&]portal\b/.test(location.search || '');
function portalAbre() {
  if (!portalPend || !portalPuede()) return;
  // Nada se tapa: ni una lección, ni una hoja, ni los datos o la contraseña que se están escribiendo.
  if (lessonClose || Clave.vista || datosAbierta || $('#auth') || $('#sheet').classList.contains('open') || document.querySelector('.dialog, .tour')) { setTimeout(portalAbre, 1500); return; }
  portalPend = false;
  try { history.replaceState(history.state, '', location.pathname); } catch (e) { /* da igual */ }
  go('portal');
}
;
//#archivo js/equipo.js
// Docentes y gestores en la app (spec 2026-11-25-roles-de-institucion): Inicio con saludo y sus cursos; «Tú» con su institución y sus datos,
// que no se editan aquí. Va después de portal.js.
// 'docente' | 'gestor' | 'equipo' (aún no se sabe cuál) | '' (estudiante, administración o sin sesión). Pura.
function rolDe(perfil, equipo) { return !perfil || perfil.rol !== 'gestor' ? '' : !(equipo || []).length ? 'equipo' : equipo.every(e => e.papel === 'docente') ? 'docente' : 'gestor'; }
const rolEquipo = () => (Cuenta.user ? rolDe(Cuenta.perfil, enEquipo()) : '');
const ROL_T = { docente: 'Docente', gestor: 'Gestor', equipo: '' };
// El gestor tiene un solo panel (spec 2026-12-01-gestor-panel-unico): su Inicio es el portal de gestión; go('home') lo lleva allí.
const panelGestor = () => rolEquipo() === 'gestor' && portalPuede();
const equipoYo = () => enEquipo()[0] || { nombre: (Cuenta.perfil || {}).nombre || '', institucion: '' };
const equipoNombre = () => (equipoYo().nombre || (Cuenta.perfil || {}).nombre || S.name || '').trim();
function renderHomeEquipo() {
  const rol = rolEquipo(), y = $('.hm', view) ? view.scrollTop : 0, cs = cursosConAcceso(), yo = equipoNombre();
  view.innerHTML = `<div class="home"><div class="hm eq-home"><section class="eq-hola"><div><p>${hmSaludo(new Date().getHours())},</p><h1>${rol === 'docente' || !yo ? `<span>${ROL_T[rol]}</span> ` : ''}${esc(yo)}</h1></div><span class="eq-arte" data-inclina aria-hidden="true">${mascotSVG('cheer', 'm-hello')}</span></section>
    ${cs.length ? `<section class="hm-cursos"><div class="hm-fila"><h2 class="home-h2">${rol === 'gestor' ? 'Cursos de tu institución' : 'Tus cursos'}</h2></div><div class="home-courses">${cs.map(c => `<button class="hc-card" data-open="${c.id}" data-inclina style="--c:${c.color}" aria-label="${esc(c.name)}">${cursoEscena(c)}
      <span class="hc-body"><b>${esc(c.name)}</b>${rol === 'docente' && c.blocks && portalMios() ? `<span class="eq-comps">${c.blocks.map(b => `<i>${esc(b.name)}</i>`).join('')}</span>` : `<span class="hc-tag">${esc(c.tagline || '')}</span>`}${cursoCifras(c, lessonsOf(c).length)}<span class="hc-go">Entrar ${ICON.right}</span></span></button>`).join('')}</div></section>` : `<p class="eq-nada">${rol === 'gestor' ? 'Tu institución no tiene cursos vigentes.' : 'Tu gestor aún no te asigna cursos.'}</p>`}</div></div>`;
  view.querySelectorAll('[data-open]').forEach(k => { k.onclick = () => openCourse(k.dataset.open); });
  inclina($('.eq-home', view)); view.scrollTop = y;
}
// ---------- Tú ----------
const eqFecha = d => new Date(`${d}T12:00:00Z`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const eqFicha = xs => `<dl class="eq-dl">${xs.filter(x => x[1]).map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
const eqCurso = id => (COURSES.find(c => c.id === id) || { name: id }).name;
function renderTuEquipo() {
  const rol = rolEquipo(), e = equipoYo(), comps = (e.componentes || []).map(x => SIM_COMP[x] || x), y = $('.eq-tu', view) ? view.scrollTop : 0, hoy = today();
  const dias = e.hasta ? Math.max(0, instEntre(hoy, e.hasta)) : 0, tot = e.hasta ? Math.max(1, instEntre(e.desde, e.hasta)) : 1;
  view.innerHTML = `<div class="profile"><div class="pf eq-tu">
    <section class="pf-c eq-yo"><span class="eq-ini" aria-hidden="true">${esc(equipoNombre().split(/\s+/).slice(0, 2).map(x => [...x][0] || '').join('').toUpperCase() || 'Z')}</span><div><p>${ROL_T[rol]}</p><h1>${esc(equipoNombre() || ROL_T[rol] || 'Tu cuenta')}</h1>${e.institucion ? `<p>${esc(e.institucion)}</p>` : ''}</div><button class="icon-btn" type="button" data-settings aria-label="Ajustes">${ICON.gear}</button></section>
    <section class="pf-c"><div class="pf-cab"><h2>${rol === 'gestor' ? 'Tus datos' : 'Tus datos de docente'}</h2></div>${eqFicha([['Nombre', equipoNombre()], ['Correo', e.correo], ['Componentes', comps.join(', ')], ['Grupos', rol === 'docente' ? (e.grupos || []).join(', ') : ''], ['Código de acceso', Cuenta.codigo ? muestraCodigo(Cuenta.codigo) : '']])}<p class="eq-nota">${rol === 'gestor' ? 'Se cambian en Portal, Equipo.' : 'Solo los puede cambiar el gestor de tu institución.'}</p>${rol === 'gestor' ? '<button class="btn ghost" type="button" data-acct="portal">Abrir el portal</button>' : ''}</section>
    <section class="pf-c"><div class="pf-cab"><h2>Tu institución</h2>${rol === 'gestor' && e.hasta ? `<p>${e.vigente ? 'Contrato vigente' : 'Contrato no vigente'}</p>` : ''}</div>${eqFicha([['Nombre', e.institucion], ['Tipo', e.tipo], ['NIT', e.nit], ['Ciudad', e.ciudad], ['Contacto', e.contacto], ['Correo', e.correo_inst], ['Teléfono', e.telefono]])}
      ${rol === 'gestor' && e.hasta ? `<div class="eq-cifras"><p>${aroHTML(e.cupos ? e.usados / e.cupos : 0, `<b>${e.usados}</b>`)}<span><b>${e.usados} de ${e.cupos}</b>cupos en uso</span></p><p>${aroHTML(dias / tot, `<b>${dias}</b>`)}<span><b>${dias === 1 ? '1 día' : `${dias} días`}</b>hasta el ${eqFecha(e.hasta)}</span></p><p>${aroHTML(1, `<b>${e.docentes}</b>`)}<span><b>${e.docentes === 1 ? '1 docente' : `${e.docentes} docentes`}</b>con acceso</span></p></div><div class="eq-comps">${(e.cursos || []).map(c => `<i>${esc(eqCurso(c))}</i>`).join('')}</div><p class="eq-nota">Los datos de la institución los cambia Zuka.</p>` : ''}</section>
    <div class="pf-cuenta"><button class="btn ghost" type="button" data-acct="salir">Cerrar sesión</button></div></div></div>`;
  cuentaBind(view); $('[data-settings]', view).onclick = () => { profileSub = 'settings'; renderProfile(); view.scrollTop = 0; $('[data-back]', view).focus({ preventScroll: true }); };
  view.scrollTop = y;
}
// En «Tú» de un estudiante de institución: lo que su colegio registró.
function tuInstHTML() {
  const p = Cuenta.user && cuentaFija() ? Cuenta.inst.persona : null;
  return p ? `<section class="pf-c eq-est"><div class="pf-cab"><h2>Tus datos</h2><p>${esc(p.institucion)}</p></div>${eqFicha([['Nombre', p.nombre], ['Grupo', p.grupo], ['Documento', p.documento]])}<p class="eq-nota">Solo los puede cambiar el gestor de tu institución.</p></section>` : '';
}
;
//#archivo js/perfil.js
// Tú (spec 2026-11-25-tu): carné que se voltea, nivel, meta que se arrastra, mapa de actividad y logros. Lo arma renderProfile
// (js/app.js); aquí, las cuentas puras (tests/perfil.test.js) y cada pieza.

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

// ---------- piezas ----------
const PF_COLORES = ['#6fd3ff', '#a3e635', '#b18cff', '#ff9d8c', '#ffd257', '#5eead4', '#f472b6', '#8fa8ff'];
const PF_POSES = [['think', 'Pensando'], ['cheer', 'Celebrando'], ['letra', 'Tu inicial']];
// Llega de la nube: solo se aceptan los colores y figuras de la lista.
const pfCarne = (k = S.carne || {}) => ({ pose: PF_POSES.some(p => p[0] === k.pose) ? k.pose : 'think', color: PF_COLORES.includes(k.color) ? k.color : PF_COLORES[0] });
// Parte del plan que queda (aro de «Mi plan»). x: acceso { desde, hasta }; a: accesoCurso.
const pfQueda = (x, a) => { if (a.dias === 0) return 0; if (!x.hasta) return 1; const t = (new Date(x.hasta) - new Date(x.desde)) / 86400000; return t > 0 ? Math.min(1, a.dias / t) : 0; };
// Antes de repintar: guarda foco, nombre a medias y desplazamientos; devuelve lo que los repone. Si no se veía Tú o cambió la cuenta, de cero.
function pfGuarda() {
  const uid = Cuenta.user?.id || '', f = document.activeElement, dentro = $('.pf', view) && view.contains(f);
  if (!$('.pm-mapa', view) || pfVer.uid !== uid) { pfVer = { atras: false, edita: false, dia: null, uid }; return () => {}; }
  const y = view.scrollTop, x = $('.pm-mapa', view).scrollLeft, nom = $('.name-input', view), en = dentro && f === nom, v = nom.value, cur = en ? [nom.selectionStart, nom.selectionEnd] : null;
  const sel = !dentro || en ? '' : ['.pm-riel', '.pm-mapa', '[data-settings]'].find(s => f.matches(s)) || [...f.attributes].filter(t => t.name.startsWith('data-') && t.value).map(t => `[${t.name}="${CSS.escape(t.value)}"]`).join('');
  const vueltos = [...view.querySelectorAll('[data-logro][aria-expanded="true"]')].map(b => b.dataset.logro);
  return () => {
    vueltos.forEach(id => $(`[data-logro="${id}"]`, view)?.setAttribute('aria-expanded', 'true'));
    $('.pm-mapa', view).scrollLeft = x; view.scrollTop = y;
    if (en) { const n = $('.name-input', view); n.value = v; n.focus({ preventScroll: true }); n.setSelectionRange(...cur); } else if (sel) $(sel, view)?.focus({ preventScroll: true });
  };
}
let pfVer = { atras: false, edita: false, dia: null, uid: null };   // lo que se mira; no se guarda
const pfCara = k => (k.pose === 'letra' ? `<span class="cn-letra">${esc(([...(S.name || 'Z')][0]).toUpperCase())}</span>` : mascotSVG(k.pose));
function pfDatos() {
  const all = cursosConAcceso().flatMap(lessonsOf), gym = Object.values(S.gym || {});
  return { total: all.length, hechas: all.filter(isDone).length, mundos: cursosConAcceso().flatMap(c => c.units).filter(u => u.lessons.length && u.lessons.every(isDone)).length, racha: Math.max(S.maxStreak || 0, streakNow()), xp: S.xp,
    retos: Object.keys(S.gym || {}).filter(id => !id.startsWith('cal-') && S.gym[id].best > 0).length, estrellas: gym.reduce((t, g) => t + (g.best || 0), 0), examenes: Object.values(S.exams || {}).filter(e => e.best >= 60).length, respondidas: S.answered, aciertos: S.correct };
}
function pfCarneHTML() {
  const k = pfCarne(), v = pfNivel(S.xp), cod = typeof Cuenta !== 'undefined' && Cuenta.codigo, desde = typeof Cuenta !== 'undefined' && Cuenta.perfil?.creado_en;
  return `<section class="cn-zona${pfVer.atras ? ' atras' : ''}${pfVer.edita ? ' edita' : ''}" style="--c:${esc(k.color)}"><div class="cn" data-inclina><div class="cn-in">
      <div class="cn-f cn-frente"><span class="cn-marca" aria-hidden="true">ZUKA</span><div class="cn-foto">${pfCara(k)}</div><div class="cn-d"><label class="cn-nom"><span class="hm-sr">Tu nombre</span><input class="name-input" value="${esc(S.name)}" placeholder="Tu nombre" maxlength="24" autocomplete="given-name"${cuentaFija() ? ' readonly title="Lo cambia tu institución"' : ''}></label>
        <p class="cn-niv"><b>Nivel ${v.n}</b> ${v.titulo}</p><span class="cn-barra" role="img" aria-label="Te faltan ${v.falta} XP para el nivel ${v.n + 1}"><i style="width:${(v.p * 100).toFixed(1)}%"></i></span><p class="cn-xp">${S.xp} XP · faltan ${v.falta}</p></div></div>
      <div class="cn-f cn-dorso"><span class="cn-marca" aria-hidden="true">ZUKA</span>${cod ? `<p>Mi código de acceso</p><button class="cn-cod" type="button" data-acct="copia" aria-label="Copiar mi código ${muestraCodigo(cod)}"><b>${muestraCodigo(cod)}</b><span>Copiar</span></button><p class="cn-nota">Con este código entras siempre y conservas tu avance.</p>` : '<p>Tu carné de Zuka</p><p class="cn-nota">Cuando tengas un código de acceso, lo verás aquí.</p>'}${desde ? `<p class="cn-nota">En Zuka desde el ${fechaCorta(desde)}</p>` : ''}</div></div></div>
    <div class="cn-acts"><button class="cn-b" type="button" data-cn="voltea">${ICON.right}<span>${pfVer.atras ? 'Ver el frente' : cod ? 'Ver mi código' : 'Voltear'}</span></button><button class="cn-b" type="button" data-cn="edita" aria-expanded="${pfVer.edita}">${ICON.star}<span>Personalizar</span></button><button class="cn-b prof-gear" type="button" data-settings aria-label="Ajustes">${ICON.gear}<span>Ajustes</span></button></div>
    ${pfVer.edita ? `<div class="cn-edita"><div class="cn-op" role="group" aria-label="Figura">${PF_POSES.map(([p, t]) => `<button type="button" data-pose="${p}" aria-pressed="${p === k.pose}" aria-label="${t}">${pfCara({ pose: p })}</button>`).join('')}</div>
      <div class="cn-op" role="group" aria-label="Color">${PF_COLORES.map((c, i) => `<button type="button" class="col" data-color="${c}" style="--k:${c}" aria-pressed="${c === k.color}" aria-label="Color ${i + 1}"></button>`).join('')}</div></div>` : ''}</section>`;
}
function pfMetaHTML() {
  const hoy = todayXP(), i = Math.max(0, PF_METAS.indexOf(S.goal)), p = PF_METAS.includes(S.goal) ? i / (PF_METAS.length - 1) : 0;
  return `<section class="pf-c pf-meta" style="--p:${p}"><div class="pf-cab"><h2>Meta diaria</h2><p>${hoy} de ${S.goal} XP hoy${hoy >= S.goal ? ' · <b>¡cumplida!</b>' : ''}</p></div>
    <div class="pm-hoy">${aroHTML(hoy / S.goal, hoy >= S.goal ? ICON.check : ICON.bolt)}<p class="pm-n"><b>${S.goal}</b> XP <span>más o menos ${Math.ceil(S.goal / 10)} ${Math.ceil(S.goal / 10) === 1 ? 'lección' : 'lecciones'} al día</span></p></div>
    <div class="pm-riel" role="slider" tabindex="0" aria-label="Meta diaria" aria-valuemin="${PF_METAS[0]}" aria-valuemax="${PF_METAS[PF_METAS.length - 1]}" aria-valuenow="${S.goal}" aria-valuetext="${S.goal} XP al día"><span class="pm-l"></span>${PF_METAS.map((g, k) => `<i style="left:${k / (PF_METAS.length - 1) * 100}%"></i>`).join('')}<span class="pm-k"></span></div>
    <div class="pm-op" aria-hidden="true">${['Suave', 'Normal', 'Firme', 'Intensa'].map((t, k) => `<button type="button" style="left:${k / 3 * 100}%" tabindex="-1" data-meta="${PF_METAS[k]}">${t}</button>`).join('')}</div></section>`;
}
function pfMapaHTML() {
  const now = new Date(), m = pfMapa(S.days, dkActive(now), now), n = streakNow(), dias = m.filter(x => x.lit).length;
  const meses = Array.from({ length: 18 }, (_, s) => { const d = m[s * 7].d, a = s ? m[(s - 1) * 7].d : null; return !a || a.getMonth() !== d.getMonth() ? d.toLocaleDateString('es', { month: 'short' }).replace('.', '') : ''; });
  return `<section class="pf-c pf-mapa"><div class="pf-cab"><h2>Actividad</h2><button class="dk-link pf-mas" type="button" data-dk="streak">Ver el mes</button></div>
    <div class="pm-cifras"><p class="fuego">${ICON.flame}<b>${n}</b> ${n === 1 ? 'día' : 'días'} de racha</p><p>${ICON.trophy}<b>${Math.max(S.maxStreak || 0, n)}</b> la más larga</p><p>${ICON.calendar}<b>${dias}</b> ${dias === 1 ? 'día' : 'días'} en 18 semanas</p></div>
    <div class="pm-mapa" tabindex="0" role="group" aria-label="Actividad por día. Usa las flechas."><div class="pm-meses" aria-hidden="true">${meses.map((t, s) => `<span style="grid-column:${s + 1}">${t}</span>`).join('')}</div><div class="pm-g">${m.map((x, i) => (x.futuro ? '<span class="no"></span>' : `<button type="button" tabindex="-1" data-dia="${i}" class="f${pfFuerza(x, S.goal)}${x.hoy ? ' hoy' : ''}" aria-label="${x.d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })}: ${x.lit ? (x.xp ? `${x.xp} XP` : 'con actividad') : 'sin actividad'}"></button>`)).join('')}</div></div>
    <p class="pm-dia" role="status">Toca un día para ver cuánto hiciste.</p></section>`;
}
function pfLogrosHTML() {
  const xs = pfLogros(pfDatos()), ok = xs.filter(x => x.ok).length;
  return `<section class="pf-c pf-logros"><div class="pf-cab"><h2>Logros</h2><p>${ok} de ${xs.length}</p></div><ul class="pf-lg">${xs.map(x => `<li><button type="button" class="lg-b${x.ok ? ' ok' : ''}" data-logro="${x.id}" aria-expanded="false"><span class="lg-in"><span class="lg-f">${aroHTML(x.v / x.meta, ICON[x.icono] || ICON.star)}<b>${x.t}</b><small>${x.ok ? 'Conseguido' : `${x.v} de ${x.meta}`}</small></span><span class="lg-a" aria-hidden="true">${x.p}${x.ok ? '' : `<i>Te ${x.meta - x.v === 1 ? 'falta' : 'faltan'} ${x.meta - x.v}</i>`}</span></span><span class="hm-sr">. ${x.p}</span></button></li>`).join('')}</ul></section>`;
}
function pfCursosHTML() {
  const mine = myCourses();
  return `<section class="pf-c pf-cursos"><div class="pf-cab"><h2>Tus cursos</h2></div>${mine.length ? `<div class="pc-l">${mine.map(c => { const ls = lessonsOf(c), d = ls.filter(isDone).length; return `<button type="button" data-dk-open="${c.id}" style="--c:${c.color}">${aroHTML(d / ls.length, courseArt(c, 'md'))}<span><b>${esc(c.name)}</b><small>${d} de ${ls.length} lecciones</small></span>${ICON.right}</button>`; }).join('')}</div>` : cuentaDeColegio() ? '<p class="pc-no">Tu institución aún no te asigna cursos.</p>' : '<p class="pc-no">Aún no has comprado ningún curso.</p><button class="btn ghost" type="button" data-dk="tienda">Ver la tienda</button>'}</section>`;
}
// ---------- vida ----------
function pfBind(root) {
  const zona = () => $('.cn-zona', root), q = s => $(s, root);
  const carne = foco => { const t = document.createElement('template'); t.innerHTML = pfCarneHTML().trim(); const f = t.content.firstElementChild; f.classList.add('quieta'); zona().replaceWith(f); ligaCarne(); if (foco) q(foco)?.focus({ preventScroll: true }); };
  const ligaCarne = () => {
    const z = zona(), nom = $('.name-input', z), dorso = () => { $('.cn-frente', z).inert = pfVer.atras; $('.cn-dorso', z).inert = !pfVer.atras; };
    dorso(); inclina(z); cuentaBind(z);
    if (!nom.readOnly) nom.oninput = () => { S.name = nom.value.trim(); save(); menuLateral(); };   // el nombre del menú lateral se actualiza al escribir
    if (!nom.readOnly) nom.onchange = () => { S.name = nom.value = nom.value.trim(); save(); menuLateral(); if (pfCarne().pose === 'letra') $('.cn-foto', z).innerHTML = pfCara(pfCarne()); };
    nom.onkeydown = e => { if (e.key === 'Enter') nom.blur(); };
    z.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.cn === 'voltea') { pfVer.atras = !pfVer.atras; z.classList.toggle('atras', pfVer.atras); $('span', b).textContent = pfVer.atras ? 'Ver el frente' : Cuenta.codigo ? 'Ver mi código' : 'Voltear'; return dorso(); }
      if (b.dataset.cn === 'edita') { pfVer.edita = !pfVer.edita; return carne('[data-cn="edita"]'); }
      if (b.dataset.pose || b.dataset.color) { S.carne = { ...pfCarne(), ...(b.dataset.pose ? { pose: b.dataset.pose } : { color: b.dataset.color }), at: Date.now() }; save(); carne(b.dataset.pose ? `[data-pose="${b.dataset.pose}"]` : `[data-color="${b.dataset.color}"]`); }
    };
    $('[data-settings]', z).onclick = () => { profileSub = 'settings'; renderProfile(); view.scrollTop = 0; $('[data-back]', view).focus({ preventScroll: true }); };
  };
  ligaCarne();
  // Meta: se arrastra, con flechas o tocando el nombre. La app entera usa S.goal.
  const pon = (g, foco) => { if (g === S.goal) return pintaMeta(); S.goal = g; save(); const t = document.createElement('template'); t.innerHTML = pfMetaHTML().trim(); q('.pf-meta').replaceWith(t.content.firstElementChild); ligaMeta(); if (foco) q('.pm-riel').focus({ preventScroll: true }); pintaMapa(); };
  const pintaMeta = () => q('.pf-meta').style.setProperty('--p', Math.max(0, PF_METAS.indexOf(S.goal)) / (PF_METAS.length - 1));
  const ligaMeta = () => {
    const r = q('.pm-riel'), cerca = e => { const b = r.getBoundingClientRect(), p = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)); return [p, PF_METAS[Math.round(p * (PF_METAS.length - 1))]]; };
    let id = null;
    r.onpointerdown = e => { if (e.button) return; id = e.pointerId; r.setPointerCapture(id); r.classList.add('mano'); r.onpointermove(e); };
    r.onpointermove = e => { if (e.pointerId !== id) return; const [p, g] = cerca(e); q('.pf-meta').style.setProperty('--p', p.toFixed(3)); q('.pm-n b').textContent = g; };
    const fin = e => { if (e.pointerId !== id) return; id = null; r.classList.remove('mano'); if (pfVer.pend) { pfVer.pend = false; setTimeout(() => { if (tab === 'profile' && !profileSub) renderProfile(); }); } if (e.type === 'pointerup') pon(cerca(e)[1], true); else { q('.pm-n b').textContent = S.goal; pintaMeta(); } };
    r.onpointerup = fin; r.onpointercancel = fin;
    r.onkeydown = e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -9, End: 9 }[e.key]; if (!k) return; e.preventDefault(); pon(PF_METAS[Math.max(0, Math.min(PF_METAS.length - 1, Math.max(0, PF_METAS.indexOf(S.goal)) + k))], true); };
    root.querySelectorAll('[data-meta]').forEach(b => { b.onclick = () => pon(+b.dataset.meta, true); });
  };
  ligaMeta();
  const m = pfMapa(S.days, dkActive(new Date()), new Date()), caja = q('.pm-mapa');
  const pintaMapa = () => caja.querySelectorAll('[data-dia]').forEach(b => { const x = m[+b.dataset.dia]; b.className = `f${pfFuerza(x, S.goal)}${x.hoy ? ' hoy' : ''}${pfVer.dia === x.key ? ' on' : ''}`; });
  const dia = i => { const x = m[i]; if (!x || x.futuro) return; pfVer.dia = x.key; pintaMapa(); $('.pm-dia', root).innerHTML = `<b>${esc(x.d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' }))}</b>: ${x.lit ? (x.xp ? `${x.xp} XP${x.xp >= S.goal ? ', meta cumplida' : ''}` : 'con actividad') : 'sin actividad'}`; caja.querySelector(`[data-dia="${i}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
  caja.onclick = e => { const b = e.target.closest('[data-dia]'); if (b) dia(+b.dataset.dia); };
  caja.onkeydown = e => { const k = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const i = m.findIndex(x => x.key === pfVer.dia); dia(i < 0 ? m.findIndex(x => x.hoy) : i + k); };
  caja.scrollLeft = caja.scrollWidth;
  const sel = m.findIndex(x => x.key === pfVer.dia); if (sel >= 0) dia(sel);
  root.querySelectorAll('[data-logro]').forEach(b => { b.onclick = () => { const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); }; });
}
;
//#archivo js/app.js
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
function renderComponents(c) {
  const ls = lessonsOf(c), doneN = ls.filter(isDone).length;
  const lastL = ls.find(l => l.id === S.lastLesson), last = lastL && blockOf(c, lastL), cur = currentLesson(c);
  view.innerHTML = `<div class="learn cv" style="--c:${c.color}">
    <div class="cv-side">${courseHeadHTML(c)}
    ${cur ? continueCardHTML(c, cur, ls.filter(l => blockOf(c, l) === blockOf(c, cur))) : ''}${accesoAvisoHTML(c)}</div>
    <div class="cv-main">${simDiagHTML(c)}<h2 class="comp-title">Elige un componente</h2>
    <div class="comp-list">${c.blocks.map((b, k) => {
      const bl = ls.filter(l => blockOf(c, l) === b.id), d = bl.filter(isDone).length, nw = c.units.filter(u => u.block === b.id).length;
      const nxt = currentLesson(c, b.id), here = b.id === last;
      return `<article class="comp-card${here ? ' here' : ''}">
        <button class="comp-open" data-block="${b.id}" type="button"
          aria-label="Componente ${k + 1}: ${esc(b.name)}. ${nw} ${nw === 1 ? 'mundo' : 'mundos'}, ${d} de ${bl.length} lecciones${here ? ', aquí ibas' : ''}">
          <span class="comp-esc" aria-hidden="true"><span class="comp-plato"><i class="pl-lado"></i><span class="pl-cara"></span></span>${blockArt(c, b) || `<span class="comp-n">${k + 1}</span>`}</span>
          <span class="comp-body"><small>Componente ${k + 1}${here ? ' · aquí ibas' : ''}</small><b>${esc(b.name)}</b><span class="comp-desc">${esc(b.desc)}</span>
            <span class="comp-stats">${nw} ${nw === 1 ? 'mundo' : 'mundos'} · ${bl.length} lecciones${soonOf(c, b).length ? ` · ${soonOf(c, b).length} en preparación` : ''}</span>
            <span class="comp-prog"><span class="mini-bar"><i style="width:${(d / bl.length) * 100}%"></i></span><small>${d}/${bl.length}</small></span></span>
          <span class="comp-go"><span class="comp-next">${nxt ? `${d ? 'Sigue' : 'Empieza'}: ${esc(nxt.title)}` : soonOf(c, b).length ? 'Al día con lo publicado' : 'Componente completado'}</span><span class="comp-entrar">Ver mundos ${ICON.right}</span></span></button>
        ${compMundosHTML(c, b)}
        ${libroBloqueHTML(b, true)}</article>`;
    }).join('')}</div>
    ${doneN === ls.length && !soonOf(c).length ? `<div class="course-done">${ICON.star}<div><b>¡Curso completado!</b><p>Repasa cualquier lección o prueba otro curso.</p></div></div>` : ''}
    ${simIcfHTML(c)}</div>
    ${gymFabHTML(c, courseLevelUi(c, null, { done: S.done, last: S.lastLesson }))}
  </div>`;
  view.querySelectorAll('[data-block]').forEach(b => b.onclick = () => {
    openBlock = { course: c.id, id: b.dataset.block }; renderLearn(); $('[data-back]', view)?.focus({ preventScroll: true });
  });
  view.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => {   // un mundo se abre de una vez
    const i = +b.dataset.cm;
    openBlock = { course: c.id, id: c.units[i].block }; openWorld = { course: c.id, i }; renderLearn(); $('[data-back]', view)?.focus({ preventScroll: true });
  });
  $('[data-continue]', view)?.addEventListener('click', () => startLesson(c, cur));
  bindCourseHead(); bindAccesoAviso(); bindGymFab(c); bindLibros(view); simIcfBind(view);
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
    ${soonHTML(c, block)}${typeof gvaPruebasHTML === 'function' ? gvaPruebasHTML(c) : ''}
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
  bindCourseHead(); bindAccesoAviso(); bindGymFab(c); bindLibros(view); if (typeof gvaPruebasBind === 'function') gvaPruebasBind(view, c);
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
    teardown(); Narrator.stop();
    document.removeEventListener('keydown', onKey);
    ov.classList.remove('open'); ov.innerHTML = '';
    document.body.classList.remove('in-lesson');
    lessonClose = null;
    go(typeof to === 'string' ? to : back);
  }
  lessonClose = close;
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
    if (fb.classList.contains('show')) return $('.btn', fb).click();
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
    review = -1;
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
      btn.textContent = 'Comprobar'; btn.disabled = true;
      handle = renderExercise(body, ex, ok => { btn.disabled = !ok; });
      const q = conExplora && typeof xpPalabras === 'function' ? body.querySelector('.ex-q') : null;
      if (q) q.innerHTML = xpPalabras(ex.q, 22);   // el enunciado entra como el de la explicación
      btn.onclick = () => check(ex, item);
    }
  }

  function check(ex, item) {
    const r = handle.check();
    handle.lock(r.ok);
    S.answered++;
    if (r.ok) { S.correct++; solved++; conExplora ? XS.idea() : Sfx.ok(); }
    else { mistakes++; loseHeart(); queue.push(item); conExplora ? XS.nope() : Sfx.bad(); }
    save(); updateBar();
    fb.className = `feedback show ${r.ok ? 'ok' : 'bad'}`;
    fb.innerHTML = `<div class="fb-in">
      <div class="fb-head" id="fb-que"><span class="fb-icon">${r.ok ? ICON.check : ICON.x}</span><h4>${r.ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Incorrecto'}</h4></div>
      ${r.ok ? '' : `<p class="fb-label">La respuesta correcta es:</p><div class="fb-sol" id="fb-sol">${tex(window.katex && typeof texify === 'function' ? texify(r.solution) : r.solution)}</div>`}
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
    finished = true;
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
      const target = fb.classList.contains('show') ? $('.btn', fb) : !btn.disabled && btn;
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
const RESET_KEEP = ['tourDone', 'carne', 'simIcf', 'tutorias', 'cuenta', 'unlockAll', 'theme', 'name', 'goal', 'voice', 'sfx', 'videoQuality', 'videoMuted', 'videoSpeed', 'hideInstall', 'guides'];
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
;
//#archivo js/viaje.js
// Viaje al mundo (pedido del 2026-11-30; rehecho el 2026-12-01, spec 2026-12-01-laminas-y-viaje): al entrar a una lección, el
// robot de Zuka vuela hacia el planeta del mundo (su lámina de js/worlds.js, en círculo, con un aro en el degradado de la
// marca) mientras pasan estrellas azules, cian, turquesa y lima; al llegar hay un destello, el planeta crece y deja ver la
// lección. Dura menos de dos segundos, un toque lo salta y con «reducir movimiento» no sale. En todos los cursos (lecNeutra,
// js/app.js). Va después de app.js: envuelve startLesson (carga.js la vuelve a envolver para pedir los paquetes).

const VIAJE = { dura: 1950, llega: 1480 };   // ms: total y momento en que la lección se arma debajo
const VIAJE_TINTAS = ['#0066ff', '#00c9ef', '#00c990', '#78e600'];   // estrellas de color: la identidad de Zuka

// Lógica pura: ¿toca viajar? Solo con una lección real del curso (las pruebas y robots abren copias sueltas).
function viajeToca(c, l, ctx = {}) {
  if (!c || !l || ctx.off || ctx.reduce || ctx.bloqueo || ctx.sinVidas) return false;
  if (!ctx.neutra) return false;
  return (c.units || []).some(u => (u.lessons || []).includes(l));
}

// Estrellas: posición en la pantalla de una estrella (ángulo a, profundidad z en 0..1) vista desde el punto de fuga (fx, fy).
function viajeEstrella(a, z, fx, fy, R) {
  const r = R * (0.04 + z * z * 1.1);
  return { x: fx + Math.cos(a) * r, y: fy + Math.sin(a) * r };
}

function viaje(c, l, sigue) {
  const u = c.units.find(x => x.lessons.includes(l)), ui = c.units.indexOf(u);
  const w = (typeof WORLDS !== 'undefined' && WORLDS[u?.world]) || {};
  const el = document.createElement('div');
  el.className = 'viaje';
  el.setAttribute('role', 'presentation');
  const n = u.lessons.indexOf(l) + 1, mundo = typeof worldNo === 'function' ? `Mundo ${worldNo(c, ui)} · ` : '';
  el.innerHTML = `<canvas class="vj-cielo"></canvas>
    <span class="vj-halo" aria-hidden="true"></span>
    <div class="vj-meta"><small>${esc(mundo + (w.name || u?.title || c.name))}</small><b>${esc(l.title)}</b><span class="vj-paso">Lección ${n} de ${u.lessons.length}</span></div>
    <div class="vj-orbita" aria-hidden="true"></div>
    <div class="vj-planeta" style="--c:${typeof mundoColor === 'function' ? mundoColor(c, c.units.indexOf(u)) : c.color}"><span class="vj-aro" aria-hidden="true"></span><span class="wnode-art">${w.art || ''}</span></div>
    <span class="vj-destello" aria-hidden="true"></span>
    <div class="vj-vuelo" aria-hidden="true"><i class="vj-estela"></i>${typeof mascotSVG === 'function' ? mascotSVG('cheer', 'vj-robot') : ''}</div>`;
  document.body.appendChild(el);

  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
  const tinta = getComputedStyle(el).getPropertyValue('--vj-estrella').trim() || '#eaf3ff';
  let W = 0, H = 0, dpr = 1;
  const mide = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  mide();
  const fx = () => W / 2, fy = () => H * 0.36;   // punto de fuga = centro del planeta
  const N = Math.round(Math.min(240, (W * H) / 3000));
  // Una de cada tres estrellas lleva un color de la marca; las demás, la tinta clara.
  const st = Array.from({ length: N }, (_, i) => ({ a: Math.random() * Math.PI * 2, z: Math.random(), s: 0.6 + Math.random() * 0.8, c: i % 3 === 0 ? VIAJE_TINTAS[(i / 3) % VIAJE_TINTAS.length | 0] : tinta }));

  const t0 = performance.now();
  let raf = 0, armado = false, fin = false, prev = t0;
  // Velocidad: arranca, va a fondo y frena al llegar.
  const vel = t => (t < 0.2 ? t / 0.2 : t < 0.7 ? 1 : Math.max(0.15, 1 - (t - 0.7) / 0.3));
  const cuadro = now => {
    const t = Math.min(1, (now - t0) / VIAJE.dura), dt = Math.min(50, now - prev) / 1000; prev = now;
    const R = Math.hypot(W, H) * 0.6, v = vel(t) * 0.95;
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (const s of st) {
      const z0 = s.z;
      s.z += dt * v * s.s * (0.35 + s.z);
      if (s.z > 1) { s.z = Math.random() * 0.15; s.a = Math.random() * Math.PI * 2; continue; }
      const p0 = viajeEstrella(s.a, z0, fx(), fy(), R), p1 = viajeEstrella(s.a, s.z, fx(), fy(), R);
      ctx.strokeStyle = s.c;
      ctx.globalAlpha = Math.min(1, 0.15 + s.z) * (1 - Math.max(0, t - 0.85) / 0.15);
      ctx.lineWidth = 0.7 + s.z * 1.9;
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x + 0.01, p1.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (!armado && now - t0 >= VIAJE.llega) { armado = true; try { sigue(); } catch (e) { console.error(e); } }
    if (t < 1 && !fin) raf = requestAnimationFrame(cuadro); else cierra();
  };

  const anima = (sel, frames, opts) => el.querySelector(sel)?.animate?.(frames, { duration: VIAJE.dura, fill: 'forwards', ...opts });
  const ease = 'cubic-bezier(.55,0,.75,.2)';
  anima('.vj-halo', [
    { transform: 'translate(-50%, -50%) scale(.3)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.5, offset: 0.4 },
    { transform: 'translate(-50%, -50%) scale(1.6)', opacity: 0.75, offset: 0.7 },
    { transform: 'translate(-50%, -50%) scale(3)', opacity: 0, offset: 1 },
  ], { easing: 'linear' });
  anima('.vj-planeta', [
    { transform: 'translate(-50%, -50%) scale(.22)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) scale(.5)', opacity: 1, offset: 0.3 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.68 },
    { transform: 'translate(-50%, -50%) scale(7)', opacity: 0, offset: 1 },
  ], { easing: 'linear' });
  anima('.vj-orbita', [
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(.22)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(1)', opacity: 0.8, offset: 0.68 },
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(5)', opacity: 0, offset: 0.9 },
  ], { easing: 'linear' });
  // Destello al llegar: un aro que se abre desde el planeta justo cuando el robot aterriza.
  anima('.vj-destello', [
    { transform: 'translate(-50%, -50%) scale(.2)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) scale(.2)', opacity: 0, offset: 0.66 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.95, offset: 0.74, easing: 'cubic-bezier(.2,.8,.2,1)' },
    { transform: 'translate(-50%, -50%) scale(4.5)', opacity: 0, offset: 0.96 },
    { transform: 'translate(-50%, -50%) scale(4.5)', opacity: 0, offset: 1 },
  ], { easing: 'linear' });   // lineal en el total: el destello espera a que el robot llegue (0.66)
  // El robot: sube desde abajo, se mece un instante y vuela al planeta haciéndose pequeño.
  anima('.vj-vuelo', [
    { transform: 'translate(-50%, 70px) rotate(-6deg) scale(.9)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, 0) rotate(3deg) scale(1)', opacity: 1, offset: 0.18 },
    { transform: 'translate(-50%, -10px) rotate(-2deg) scale(1)', opacity: 1, offset: 0.4 },
    { transform: 'translate(-50%, -4px) rotate(2deg) scale(.97)', opacity: 1, offset: 0.55 },
    { transform: 'translate(-50%, calc(-1 * var(--vj-sube))) rotate(8deg) scale(.06)', opacity: 0, offset: 0.8 },
    { transform: 'translate(-50%, calc(-1 * var(--vj-sube))) rotate(8deg) scale(.06)', opacity: 0, offset: 1 },
  ], { easing: 'cubic-bezier(.4,0,.6,1)' });
  anima('.vj-meta', [
    { opacity: 0, transform: 'translateY(10px)', offset: 0 },
    { opacity: 1, transform: 'none', offset: 0.14 },
    { opacity: 1, transform: 'none', offset: 0.62 },
    { opacity: 0, transform: 'translateY(-6px)', offset: 0.76 },
    { opacity: 0, offset: 1 },
  ]);
  el.animate?.([{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: VIAJE.dura, fill: 'forwards', easing: ease });

  function cierra() {
    if (fin && !el.isConnected) return;
    fin = true; cancelAnimationFrame(raf);
    if (!armado) { armado = true; try { sigue(); } catch (e) { console.error(e); } }
    el.remove(); window.removeEventListener('resize', mide);
  }
  el.addEventListener('pointerdown', e => { e.preventDefault(); cierra(); });
  window.addEventListener('resize', mide);
  raf = requestAnimationFrame(cuadro);
}

// La imagen del robot que vuela se pide con tiempo, para que ya esté cuando se abra la primera lección.
if (typeof Image === 'function' && typeof requestIdleCallback === 'function') requestIdleCallback(() => { new Image().src = 'brand/robot/cheer.webp'; });

if (typeof startLesson === 'function') {
  const leccionSinViaje = startLesson;
  // eslint-disable-next-line no-global-assign
  startLesson = function (c, l) {
    const ctxV = {
      neutra: typeof lecNeutra === 'function' && lecNeutra(c),
      off: typeof S !== 'undefined' && S.viaje === false || !!document.querySelector('.viaje'),
      reduce: typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
      bloqueo: typeof planMotivo === 'function' && !!planMotivo(l?.id),
      sinVidas: typeof S !== 'undefined' && S.hearts <= 0 && !S.unlockAll,
    };
    if (!viajeToca(c, l, ctxV)) return leccionSinViaje(c, l);
    viaje(c, l, () => leccionSinViaje(c, l));
  };
}
;
//#archivo js/boceto.js
// Boceto: las figuras de las lecciones de matemáticas dibujadas como a mano, con Rough.js (js/vendor/rough.min.js), y del tamaño
// que merecen. Pedido el 2026-11-30 (spec 2026-11-30-boceto-geometria): primero en Geometría y, al gustar, en todo el componente
// Razonamiento lógico del Preuniversitario y en Matemáticas y Ciencias del Preicfes. BOCETO.on = false vuelve al trazo liso; BOCETO.encuadra = false, al tamaño de antes.
// No cambia ningún juego ni escena: mira los SVG `.xd` de una lección de BOCETO.prefijos y, cada vez que se redibujan,
//  · encuadre (solo en las explicaciones que corren solas): si la figura, sumando todos sus momentos, ocupa poco del lienzo,
//    el viewBox pasa a ser el de la figura, quieto de principio a fin. Los ejercicios no: su espacio vacío es para arrastrar.
//  · trazo: pone encima de cada línea y figura su versión a mano (grupo [data-rb]); la original queda debajo, sin trazo, con su
//    relleno suave y sus toques. Manijas, puntos pequeños y textos no se tocan. La semilla va por pieza: arrastrar no tiembla.
const BOCETO = (() => {
  const B = {
    on: true,
    encuadra: true,
    // Razonamiento lógico del Preuniversitario: sus 17 mundos (la lectura no dibuja figuras).
    prefijos: ['pu-ct-', 'pu-cm-', 'pu-ge-', 'pu-nu-', 'pu-cj-', 'pu-ec-', 'pu-ar-', 'pu-op-', 'pu-lo-', 'pu-gr-', 'pu-cd-', 'pu-se-', 'pu-es-',
      'pu-co-', 'pu-pr-', 'pu-or-', 'pu-pb-',
      'icf-ma-', 'icf-cn-'],   // y Matemáticas y Ciencias del Preicfes (pedidos del 2026-11-30)
    aplica: id => typeof id === 'string' && B.prefijos.some(p => id.startsWith(p)),
    // Opciones de Rough para una pieza: poca aspereza (que no se vea infantil) y vértices exactos (las rectas se encuentran).
    // `z` es el acercamiento del lienzo: el trazo se adelgaza en la misma medida para que en pantalla mida lo de siempre.
    opciones(grosor, semilla, rayas, z = 1) {
      const fina = grosor <= 1.3;   // rejillas, ejes y cotas: apenas a mano, para que no ondulen
      return { roughness: fina ? 0.5 : 1, bowing: fina ? 0.25 : 1, strokeWidth: grosor / z, seed: semilla, preserveVertices: true,
        disableMultiStroke: grosor > 2.6, ...(rayas ? { strokeLineDash: rayas.map(x => x / z) } : {}) };
    },
    semilla(clave) {   // número estable (1 … 2³¹) para una cadena
      let h = 2166136261;
      for (let i = 0; i < clave.length; i++) { h ^= clave.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0) % 2147483646 + 1;
    },
    max: 2.2,
    // Nuevo viewBox para una explicación: la caja de su figura con un margen, centrada, sin acercar más de `max` y sin quedar
    // más alta que 1.15 veces su ancho (en celular el lienzo va a todo el ancho y crecería hacia abajo sin fin).
    marco(vb, caja, max = B.max) {
      if (!caja || !caja.w || !caja.h || !vb.w || !vb.h) return null;
      const pad = Math.max(caja.w, caja.h) * 0.06 + 6;
      let w = Math.max(caja.w + 2 * pad, vb.w / max), h = Math.max(caja.h + 2 * pad, vb.h / max);
      if (h > 1.15 * w) w = h / 1.15;
      if (w >= vb.w * 0.93 && h >= vb.h * 0.93) return null;   // ya llena su lienzo
      const cx = caja.x + caja.w / 2, cy = caja.y + caja.h / 2, r = x => Math.round(x * 10) / 10;
      return { x: r(cx - w / 2), y: r(cy - h / 2), w: r(w), h: r(h), z: Math.min(max, vb.w / w) };
    },
    une: (a, b) => {
      if (!a) return { ...b };
      const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
      return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
    },
  };
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return B;

  const PIEZAS = 'line.xl, polyline.xl, path.xl, circle.xl, path.xf, polygon.xf, rect.xf, circle.xf';
  const nada = c => !c || c === 'none' || /^(transparent|rgba\(0, 0, 0, 0\))$/.test(c) || / \/ 0\)$/.test(c);
  const num = (el, a) => +el.getAttribute(a) || 0;

  function forma(rc, el, o) {
    switch (el.tagName) {
      case 'line': return rc.line(num(el, 'x1'), num(el, 'y1'), num(el, 'x2'), num(el, 'y2'), o);
      case 'polyline': return rc.linearPath(puntos(el), o);
      case 'polygon': return rc.polygon(puntos(el), o);
      case 'rect': return rc.rectangle(num(el, 'x'), num(el, 'y'), num(el, 'width'), num(el, 'height'), o);
      case 'circle': return rc.circle(num(el, 'cx'), num(el, 'cy'), 2 * num(el, 'r'), o);
      default: return rc.path(el.getAttribute('d') || '', o);
    }
  }
  const puntos = el => (el.getAttribute('points') || '').trim().split(/\s+/).map(q => q.split(',').map(Number));

  // Explicaciones por momentos (XPD.dibujo con p.momentos; nadie las toca con el dedo): el lienzo toma la caja de TODOS sus
  // momentos, medida al montar, así la cámara queda quieta toda la explicación y la figura llena el espacio en cualquier
  // pantalla (en computador, js/escritorio.js da el ancho según la forma del viewBox). Los ejercicios y «Tu turno» no cambian.
  const acerca = new WeakMap();   // svg → cuánto se acercó (para que el trazo no engorde)
  function encuadra(svg, p, v0) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('opacity', '0'); g.setAttribute('data-rb', '');
    svg.appendChild(g);
    let v = { ...v0 }, u = null;
    for (const m of [{}, ...p.momentos]) {
      v = { ...v, ...(m.v || {}) };
      g.innerHTML = p.dib(v, XPK);
      const b = g.getBBox();
      if (b.width && b.height) u = B.une(u, { x: b.x, y: b.y, w: b.width, h: b.height });
    }
    g.remove();
    const vb = svg.viewBox.baseVal, m = B.marco({ x: vb.x, y: vb.y, w: vb.width, h: vb.height }, u);
    if (!m) return;
    svg.setAttribute('viewBox', `${m.x} ${m.y} ${m.w} ${m.h}`);
    svg.style.maxHeight = 'calc(50 * var(--dvh, 1vh))';
    // En computador el alto llega a 2/5 de la ventana (el tope que js/escritorio.js respeta; allá usa 1/3 para todas).
    svg.style.setProperty('--xp-wz', `min(760px, calc(${Math.round(m.w / m.h * 4000) / 100} * var(--dvh, 1vh)))`);   // css/escritorio.css
    svg.dataset.zoom = Math.round(m.z * 100) / 100;
    acerca.set(svg, m.z);
  }

  function pinta(svg) {
    svg.querySelectorAll('[data-rb]').forEach(n => n.remove());
    svg.querySelectorAll('[data-rb-o]').forEach(n => { n.style.stroke = ''; n.removeAttribute('data-rb-o'); });
    const s = Math.sqrt(acerca.get(svg) || 1);   // el trazo crece con la figura, pero menos
    if (!B.on) return;
    const rc = rough.svg(svg), cuenta = {};
    svg.querySelectorAll(PIEZAS).forEach(el => {
      if (el.closest('.xp-tok, [data-liso], .xlab') || el.classList.contains('xp-halo')) return;   // .xlab: ilustraciones realistas
      if (el.tagName === 'circle' && el.classList.contains('xf') && num(el, 'r') < 7) return;   // puntos: nítidos
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const trazo = nada(cs.stroke) ? null : cs.stroke, relleno = el.classList.contains('xf') && !nada(cs.fill) ? cs.fill : null;
      if (!trazo) return;   // relleno sin borde (fondos, puntos grandes): se queda liso
      const clave = `${el.tagName}.${el.getAttribute('class')}`, k = (cuenta[clave] = (cuenta[clave] || 0) + 1);
      const grosor = parseFloat(cs.strokeWidth) || 1.6, rayas = cs.strokeDasharray !== 'none' ? cs.strokeDasharray.split(/[ ,]+/).map(parseFloat) : null;
      const o = B.opciones(grosor, B.semilla(`${clave}#${k}`), rayas, s), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('data-rb', ''); g.setAttribute('aria-hidden', 'true'); g.style.pointerEvents = 'none';
      // Rayado a mano sobre las zonas teñidas (no sobre las de fondo de tarjeta), en el color del borde; casi sin temblor, para
      // que no se salga de la figura.
      if (relleno && /\/ 0?\.\d+\)$|rgba\(/.test(relleno) && el.tagName !== 'line') {
        const r = forma(rc, el, { ...o, roughness: Math.min(o.roughness, 0.5), bowing: 0.3, stroke: 'none', fill: trazo, fillStyle: 'hachure', hachureGap: 6 / s, hachureAngle: -41, fillWeight: 0.9 / s });
        r.setAttribute('opacity', '0.45'); g.appendChild(r);
      }
      g.appendChild(forma(rc, el, { ...o, stroke: trazo, fill: undefined }));
      el.setAttribute('data-rb-o', ''); el.style.stroke = 'transparent';
      el.after(g);
    });
  }

  let obs = null;
  const vivo = svg => { const l = svg.closest('.lesson[data-leccion]'); return !!l && B.aplica(l.dataset.leccion); };
  const liso = svg => typeof VIVA !== 'undefined' && VIVA.vivo(svg);   // las explicaciones vivas van de trazo plano
  const procesa = svg => { if (vivo(svg) && !liso(svg)) { try { pinta(svg); } catch (e) { /* sin boceto: queda el dibujo de siempre */ } } };
  const todos = () => { document.querySelectorAll('.lesson[data-leccion] svg.xd').forEach(procesa); obs?.takeRecords(); };
  function mira(recs) {
    const por = new Set();
    for (const r of recs) {
      const t = r.target.nodeType === 1 ? r.target : r.target.parentNode;
      if (!t || t.closest?.('[data-rb]')) continue;
      if (r.type === 'childList' && [...r.addedNodes, ...r.removedNodes].every(n => n.nodeType === 1 && n.hasAttribute?.('data-rb'))) continue;
      const svg = t.tagName === 'svg' && t.classList.contains('xd') ? t : t.closest?.('svg.xd');
      if (svg) por.add(svg); else t.querySelectorAll?.('svg.xd').forEach(s => por.add(s));
    }
    por.forEach(procesa);
    obs.takeRecords();   // lo que acaba de poner el boceto no vuelve a disparar
  }
  function arranca() {
    if (typeof rough === 'undefined' || obs) return;
    const ov = document.getElementById('overlay');
    if (!ov) return;
    obs = new MutationObserver(mira);
    obs.observe(ov, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['points', 'd', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height', 'class'] });
    new MutationObserver(todos).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    let t = 0;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(todos, 150); });
  }
  if (typeof XPD !== 'undefined' && XPD.dibujo) {
    const dib0 = XPD.dibujo;
    XPD.dibujo = (stage, p, st, api) => {
      const r = dib0(stage, p, st, api), svg = stage.querySelector?.('svg.xd');
      if (p.momentos && svg && vivo(svg)) { try { if (B.encuadra) encuadra(svg, p, st.v); obs?.takeRecords(); procesa(svg); obs?.takeRecords(); } catch (e) { /* sin encuadre */ } }
      return r;
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
  B.pinta = pinta;
  return B;
})();
;
//#archivo js/tapa.js
// Pantallas completas (auditoría 2026-11-26, hallazgo 6): la lección, la evaluación, el simulacro y el gimnasio se
// abren en #overlay, y la entrada en #auth. Mientras una está abierta, lo de atrás queda inerte (ni Tab ni el lector de
// pantalla lo alcanzan) y el foco entra a ella. Se vigila la página en vez de tocar cada sitio que abre o cierra una:
// así una pantalla nueva queda cubierta sin acordarse de nada. Las hojas, el recorrido y la presentación tapan lo suyo
// por su cuenta; aquí solo se suelta lo que aquí se tapó.
const TAPA_APP = ['#topbar', '#view', '#tabbar'];

// Pura: qué queda detrás según lo que está abierto.
function tapaDetras(leccion, entrada) {
  return [...(leccion || entrada ? TAPA_APP : []), ...(entrada ? ['#overlay'] : [])];
}

let tapaPuestos = new Set(), tapaCima = null;
function tapaSync(doc = document) {
  const ov = doc.querySelector('#overlay'), auth = doc.querySelector('#auth'), abierta = !!ov && ov.classList.contains('open');
  const quiere = tapaDetras(abierta, !!auth).map(s => doc.querySelector(s)).filter(Boolean);
  // Si al soltar hay otra capa completa encima (la presentación o la tienda, que tapan lo mismo por su cuenta), lo de
  // atrás sigue siendo suyo: solo se olvida. Caso: de la entrada se vuelve a «Conocer Zuka».
  const otra = doc.querySelector('#landing') || doc.querySelector('#tienda');
  for (const el of [...tapaPuestos]) if (!quiere.includes(el)) { if (!otra) el.inert = false; tapaPuestos.delete(el); }
  for (const el of quiere) if (!el.inert) { el.inert = true; tapaPuestos.add(el); }
  // El foco entra al abrirse, y también si una pantalla reemplazó a otra y el foco quedó en el aire (el botón que lo
  // tenía se borró). Con una hoja encima (pantalla inerte) se queda en la hoja.
  const cima = auth || (abierta ? ov : null), act = doc.activeElement;
  if (cima && !cima.inert && !cima.contains(act) && (cima !== tapaCima || !act || act === doc.body)) { cima.tabIndex = -1; cima.focus({ preventScroll: true }); }
  tapaCima = cima;
}

if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.body) {
  const mo = new MutationObserver(() => tapaSync());
  mo.observe(document.body, { childList: true });   // #auth entra y sale de <body>
  ['#overlay', ...TAPA_APP].forEach(s => { const el = document.querySelector(s); if (el) mo.observe(el, { attributes: true, attributeFilter: ['class', 'inert'] }); });
  tapaSync();
}
;
//#archivo js/carga.js
// Cada curso se descarga al abrirlo (auditoría 2026-11-26, hallazgo 7; specs 2026-11-26-arranque-liviano y
// 2026-11-30-datos-por-curso). La app publicada arranca con el núcleo y un esqueleto de los cursos. Los juegos y las
// explicaciones van en un paquete por curso y uno común, y el contenido (enunciados, retos, simulacros) en un paquete de
// datos por curso (los arma tools/empaquetar.js; la lista es ZUKA_PAQUETES, de js/paquetes/lista.js). Se piden aquí al
// abrir la pantalla del curso y, si aún no han llegado, al abrir una lección, evaluación, reto o simulacro.
// En localhost los archivos van sueltos y ya están todos: nada se pide y todo sigue siendo inmediato.
// Va de último en la lista de index.html: envuelve startLesson, startExam, startReto y demás, que ya existen.
const CARGA = (() => {
  // null = archivos sueltos (o pruebas en Node): no hay nada que pedir.
  const P = (typeof window !== 'undefined' && window.zukaPaquetes && window.ZUKA_PAQUETES) || null;
  const pedidos = {}, listos = new Set();
  // El contenido de un curso no se guarda al instalar la app, sino al bajarlo (sw.js). El service worker puede no haberlo
  // visto pasar (primera visita, o tomó el control mientras bajaba): se asegura aquí, para que ese curso abra sin conexión.
  const guarda = src => {
    if (!P || !Object.values(P.datos || {}).includes(src) || typeof caches === 'undefined') return;
    caches.open('zuka-paquetes-v1').then(c => c.match(src).then(hay => hay || c.add(src))).catch(() => {});
  };
  const pide = src => (pedidos[src] ??= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.async = true;   // el orden lo pone la fila (enFila): así un curso no espera a que termine la descarga de otro
    s.onload = () => { listos.add(src); guarda(src); ok(); };
    s.onerror = () => { delete pedidos[src]; s.remove(); no(new Error('no llegó ' + src)); };
    s.src = src;
    document.head.appendChild(s);
  }));
  // En ese orden: lo común (que, como un curso grande, puede venir en trozos), los juegos del curso y, de último, su
  // contenido (que al armarse usa juegos y kits).
  const de = id => (P ? [P.comun, P.cursos[id], (P.datos || {})[id]].flat().filter(Boolean) : []);
  const faltan = id => de(id).filter(s => !listos.has(s));
  // De uno en uno: si el común no llega, el del curso no se pide (sin el común se ejecutaría a medias y, ya marcado como
  // cargado, dejaría el curso roto hasta recargar).
  const enFila = lista => lista.filter(s => !listos.has(s)).reduce((antes, s) => (antes ? antes.then(() => pide(s)) : pide(s)), null) || Promise.resolve();
  const curso = id => enFila(de(id));
  const todo = () => (P ? enFila([P.comun, ...Object.values(P.cursos)].flat()) : Promise.resolve());
  // Un paquete que no llega puede ser de una versión que ya no está publicada (se publicó otra, o una pestaña aceptó la
  // actualización y el service worker soltó los paquetes viejos): si la lista publicada ya no lo nombra, lo que toca es
  // actualizar. «?red» hace que el service worker la pida a la red en vez de dar la copia de su versión (sw.js).
  const caduco = () => (typeof fetch !== 'function' ? Promise.resolve(false)
    : fetch(`js/paquetes/lista.js?red=${Date.now()}`, { cache: 'no-store' }).then(r => (r.ok ? r.text() : '')).then(t => !!t && [P.comun, ...Object.values(P.cursos), ...Object.values(P.datos || {})].flat().some(s => !t.includes(s.split('/').pop())), () => false));
  // Pasar a la versión publicada: recargar sin más volvería a la copia del service worker viejo. Se busca el nuevo, se le
  // pide que tome el control cuando termine de instalarse y entonces se recarga (una sola vez).
  const actualiza = async () => {
    let hecho = false;
    const recarga = () => { if (!hecho) { hecho = true; location.reload(); } };
    const sw = typeof navigator !== 'undefined' && navigator.serviceWorker;
    const reg = sw && sw.getRegistration ? await sw.getRegistration().catch(() => null) : null;
    if (!reg) return recarga();
    sw.addEventListener('controllerchange', recarga);
    const activa = w => {
      if (!w) return;
      const ya = () => { if (w.state === 'installed') w.postMessage('SKIP_WAITING'); };
      w.addEventListener('statechange', ya);
      ya();
    };
    reg.addEventListener('updatefound', () => activa(reg.installing));
    await Promise.resolve(reg.update()).catch(() => {});
    const nuevo = reg.waiting || reg.installing;
    if (!nuevo) return recarga();   // el nuevo ya tiene el control (lo activó otra pestaña)
    return activa(nuevo);
  };

  // ¿Está todo lo que esta lección necesita? Si el reparto por curso dejó algo fuera, se pide el resto (red de seguridad).
  const completo = n => (n.juegos || []).every(g => typeof GAMES === 'undefined' || GAMES[g]) &&
    (!n.explora || !P || !P.explora.includes(n.explora) || typeof EXPLORA === 'undefined' || !!EXPLORA[n.explora]);
  const juegosDe = lista => (lista || []).map(e => (e && e.ex ? e.ex : e)).filter(e => e && e.type === 'play').map(e => e.game);

  let abriendo = false;
  // Corre `sigue` cuando el curso tiene sus juegos: de inmediato si ya estaban; si no, al llegar.
  function abre(cursoId, necesita, sigue) {
    if (!P || (!faltan(cursoId).length && completo(necesita))) return sigue();
    if (abriendo) return undefined;   // un segundo toque mientras llega no abre dos lecciones
    abriendo = true;
    const di = m => { if (typeof toast === 'function') toast(m); };
    const aviso = setTimeout(() => { if (abriendo) di('Cargando el curso…'); }, 600);
    // Una red que se queda colgada no deja la app sin poder abrir lecciones: a los 20 s se suelta y se avisa.
    let vencido = false;
    const plazo = setTimeout(() => { if (!abriendo) return; vencido = true; abriendo = false; di('El curso está tardando en cargar. Revisa tu conexión e inténtalo otra vez.'); }, 20000);
    const fin = () => { clearTimeout(aviso); clearTimeout(plazo); const sigo = !vencido; if (sigo) abriendo = false; return sigo; };
    return curso(cursoId).then(() => (completo(necesita) ? null : todo())).then(
      () => { if (fin()) sigue(); },
      () => {
        if (!fin()) return undefined;
        return caduco().then(viejo => {
          if (!viejo) return di('No se pudo cargar el curso. Revisa tu conexión e inténtalo otra vez.');
          di('Hay una versión nueva de Zuka: se va a actualizar.');
          return setTimeout(() => { actualiza().catch(() => {}); }, 1200);
        });
      });
  }
  return { P, abre, curso, todo, faltan, completo, juegosDe, guarda, listos };
})();

// El contenido de un curso llegó (paquete zuka-d-…): se vuelca sobre el esqueleto con el que arrancó la app
// (tools/empaquetar.js). Cada curso, unidad, lección, ejercicio, reto y simulacro sigue siendo el mismo objeto, así que
// quien lo tenga guardado ve aparecer el contenido; solo se le añade lo que faltaba: enunciados, parámetros, pistas.
function zukaUne() {
  // Objeto corriente o lista (no una clase, un Map ni un nodo): su prototipo es el de Object, sea de la página que sea.
  const raiz = x => { const p = Object.getPrototypeOf(x); return p === null || Object.getPrototypeOf(p) === null; };
  const plano = x => !!x && typeof x === 'object' && (Array.isArray(x) || raiz(x));
  const vistos = new Map();
  const une = (a, b) => {
    if (!plano(b)) return b;
    if (vistos.has(b)) return vistos.get(b);
    if (!plano(a) || Array.isArray(a) !== Array.isArray(b)) { vistos.set(b, b); return b; }
    vistos.set(b, a);
    if (Array.isArray(b)) { for (let i = 0; i < b.length; i++) a[i] = une(a[i], b[i]); a.length = b.length; return a; }
    for (const k of Object.keys(b)) a[k] = une(a[k], b[k]);
    return a;
  };
  return une;
}
function ZUKA_DATOS(cursos) {
  const une = zukaUne();
  for (const lleno of cursos || []) {
    const mio = lleno && lleno.id && COURSES.find(c => c.id === lleno.id);
    if (!mio || mio === lleno) continue;
    // El portal docente recorta el curso a sus componentes (portalRecorta, js/portal.js: c.units y c.blocks filtrados, el
    // curso entero en c.entero). El contenido se vuelca sobre el entero, posición por posición, y la vista recortada se
    // deja como estaba: sus unidades son los mismos objetos.
    const vista = mio.entero && { units: mio.units, blocks: mio.blocks };
    if (vista) { mio.units = mio.entero.units; mio.blocks = mio.entero.blocks; }
    une(mio, lleno);
    if (vista) { mio.units = vista.units; mio.blocks = vista.blocks; }
  }
}
// Lo mismo para las listas que no son cursos (retos del gimnasio, simulacros, parciales), por su id. Los conceptos que
// traen los retos se suman a CONCEPTOS.
function ZUKA_EXTRA(extra) {
  const listas = {
    GYM_RETOS: typeof GYM_RETOS === 'undefined' ? null : GYM_RETOS,
    PI_SIMULACROS: typeof PI_SIMULACROS === 'undefined' ? null : PI_SIMULACROS,
    GVA_PRUEBAS: typeof GVA_PRUEBAS === 'undefined' ? null : GVA_PRUEBAS,
  };
  const une = zukaUne();
  for (const [nombre, mias] of Object.entries(listas)) {
    for (const lleno of (mias && extra[nombre]) || []) {
      const mio = mias.find(x => x.id === lleno.id);
      if (mio && mio !== lleno) une(mio, lleno);
    }
  }
  if (typeof CONCEPTOS !== 'undefined') for (const [k, v] of Object.entries(extra.CONCEPTOS || {})) CONCEPTOS[k] = CONCEPTOS[k] || v;
}

// ¿La lección tiene explicación interactiva? Antes de cargar las explicaciones lo dice la lista de paquetes.
const hayExplora = id => !!((typeof EXPLORA !== 'undefined' && EXPLORA[id]) || (CARGA.P && CARGA.P.explora.includes(id)));

if (typeof startLesson === 'function') {
  const abreLeccion = startLesson;
  startLesson = function (c, l) {
    if (typeof planMotivo === 'function' && planMotivo(l.llave || l.id)) return abreLeccion.apply(this, arguments);   // con candado no se pide nada (un laboratorio usa la llave de su mundo)
    return CARGA.abre(c.id, { juegos: CARGA.juegosDe(l.ex), explora: l.id }, () => abreLeccion.apply(this, arguments));
  };
}
if (typeof startExam === 'function') {
  const abreExamen = startExam;
  startExam = function (c, u) {
    return CARGA.abre(c.id, { juegos: CARGA.juegosDe(u && u.exam && u.exam.items) }, () => abreExamen.apply(this, arguments));
  };
}
if (typeof startReto === 'function') {
  const abreReto = startReto;
  startReto = function (c, r) {
    return CARGA.abre(c.id, { juegos: CARGA.juegosDe(r && r.steps) }, () => abreReto.apply(this, arguments));
  };
}
if (typeof simIcfAbre === 'function') {   // los simulacros del Preicfes: sus preguntas van con el contenido del curso
  const abreSimulacro = simIcfAbre;
  simIcfAbre = function () { return CARGA.abre('preicfes', {}, () => abreSimulacro.apply(this, arguments)); };
}
// Al abrir un curso se baja lo suyo con la pantalla ya pintada: sus lecciones abren en el acto y quedan para usarlas sin
// conexión. Sin avisos: si falla, lo dirá la lección al abrirla.
if (typeof renderLearn === 'function') {
  const pintaCurso = renderLearn;
  renderLearn = function () {
    const r = pintaCurso.apply(this, arguments);
    if (CARGA.P && typeof S !== 'undefined' && S.course) {
      const id = S.course;
      setTimeout(() => { CARGA.curso(id).catch(() => {}); }, 300);
    }
    return r;
  };
}

// Con la app ya pintada y quieta:
if (CARGA.P && typeof S !== 'undefined') {
  const quieta = fn => setTimeout(() => (typeof requestIdleCallback === 'function' ? requestIdleCallback(fn, { timeout: 4000 }) : fn()), 1500);
  // · quien ya estudia un curso lo tiene listo antes de tocar «Continuar». Quien solo mira la portada o la Tienda no pide nada.
  if (S.lastLesson && S.course) {
    const suyo = typeof findLesson === 'function' && findLesson(S.lastLesson);   // el curso de la última lección, no el que se mira
    quieta(() => CARGA.curso(suyo ? suyo.c.id : S.course).catch(() => {}));
  }
  // · el contenido de los cursos donde ya tiene avance se asegura en el celular (sin cargarlo en la página): así siguen
  //   abriendo sin conexión, también justo después de pasar de una versión que lo traía todo.
  quieta(() => {
    for (const c of typeof COURSES === 'undefined' ? [] : COURSES) {
      const suyas = ((c.entero || c).units || []).some(u => u.lessons.some(l => (S.done || {})[l.id]));
      if (suyas) CARGA.guarda((CARGA.P.datos || {})[c.id]);
    }
  });
}
;
//#convertido js/gimnasio-retos.js
//#convertido js/gimnasio-razonamiento.js
//#convertido js/gimnasio-escenas.js
//#convertido js/gimnasio-lectura.js
//#convertido js/gimnasio-mate.js
//#convertido js/gimnasio-ari-operar.js
//#convertido js/gimnasio-ari-divisibilidad.js
//#convertido js/gimnasio-ari-signos.js
//#convertido js/gimnasio-ari-fracciones.js
//#convertido js/gimnasio-ari-decimales.js
//#convertido js/gimnasio-ari-logaritmos.js
//#convertido js/gimnasio-ari-medidas.js
//#convertido js/gimnasio-icf.js
//#convertido js/gimnasio-icf-cuentas.js
//#convertido js/gimnasio-icf-frecuencias.js
//#convertido js/gimnasio-icf-base.js
//#convertido js/gimnasio-icf-potencias.js
//#convertido js/gimnasio-icf-leer.js
//#convertido js/gimnasio-icf-inferir.js
//#convertido js/gimnasio-icf-tiempo.js
//#convertido js/gimnasio-icf-ciudadania.js
//#convertido js/gimnasio-icf-medir.js
//#convertido js/gimnasio-icf-particulas.js
//#convertido js/gimnasio-icf-organelos.js
//#convertido js/gimnasio-icf-primeros.js
//#convertido js/gimnasio-icf-palabras.js
//#convertido js/gimnasio-icf-verbos.js
//#convertido js/gimnasio-icf-modales.js
//#convertido js/gimnasio-icf-2.js
//#convertido js/gimnasio-icf-3.js
//#convertido js/gimnasio-icf-4.js
//#convertido js/gimnasio-icf-5.js
//#convertido js/gimnasio-icf-6.js
//#convertido js/gimnasio-icf-7.js
//#convertido js/gimnasio-icf-8.js
//#convertido js/gimnasio-icf-9.js
//#convertido js/gimnasio-icf-10.js
//#convertido js/gimnasio-icf-11.js
//#convertido js/gimnasio-icf-12.js
//#convertido js/gimnasio-gva-1.js
//#convertido js/gimnasio-gva-2.js
//#convertido js/gimnasio-gva-3.js
//#convertido js/gimnasio-gva-4.js
//#convertido js/gimnasio-gva-5.js
//#convertido js/gimnasio-gva-6.js
//#convertido js/simulacro-icf-1.js
//#convertido js/simulacro-icf-2.js
//#convertido js/simulacro-icf-3.js
