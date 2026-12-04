// Resultados del Preicfes en la escala Saber 11 (spec 2026-11-30-tamizaje-saber11): perfil por competencias de cada estudiante y las
// gráficas del gestor y del docente (evolución, niveles, comparativo por curso, horarios de uso, alertas y ranking). Usa saber11.js,
// bi.js y, al pintar, los ayudantes de portal.js. Los datos vienen de la función inst_saber, que decide qué ve cada quien.
let SB = null;
const SBV = { area: '', orden: 'puntaje', q: '' };
const SB_TODAS = SABER_PRUEBAS.map(p => p[0]);
const SB_COL = ['#e5383b', '#f0a32f', '#12b5d6', '#4cc13c'];
const SB_DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

// ---------------------------------------------------------------- cuentas puras (se prueban en Node)
// resultados: filas [estudiante, área, prueba, puntaje, fecha]. Devuelve Map(estudiante → { área: { v, f, prueba } }), lo más reciente.
function sbUltimos(res) {
  const m = new Map();
  res.forEach(([id, c, prueba, v, f]) => { const u = m.get(id) || {}; if (!u[c] || f >= u[c].f) u[c] = { v, f, prueba }; m.set(id, u); });
  return m;
}
const sbValores = u => Object.fromEntries(Object.entries(u || {}).map(([c, x]) => [c, x.v]));
const sbGlobal = u => saberGlobal(sbValores(u));
const sbMedia = xs => (xs.length ? Math.round(xs.reduce((t, x) => t + x, 0) / xs.length) : null);
// El puntaje de un estudiante: su área, o (comp null) el global.
const sbPuntaje = (u, comp) => (comp ? u?.[comp]?.v ?? null : sbGlobal(u));
// Un punto por prueba (diagnóstica, simulacros), en orden de fecha. Sin área: global, solo de quienes hicieron las cinco en esa prueba.
function sbEvolucion(res, ids, comp, titulos = {}) {
  const por = new Map();
  res.forEach(([id, c, prueba, v, f]) => {
    if (!ids.has(id) || (comp && c !== comp)) return;
    const x = por.get(prueba) || { f, g: new Map() };
    if (f < x.f) x.f = f;
    x.g.set(id, { ...x.g.get(id), [c]: v }); por.set(prueba, x);
  });
  return [...por].map(([prueba, x]) => {
    const vs = [...x.g.values()].map(a => (comp ? a[comp] : saberGlobal(a))).filter(v => v != null);
    return { prueba, f: x.f, v: sbMedia(vs), n: vs.length, t: titulos[prueba] || prueba };
  }).filter(p => p.n).sort((a, b) => (a.f < b.f ? -1 : a.f > b.f ? 1 : a.prueba < b.prueba ? -1 : 1));
}
function sbNiveles(u, gente, comp) {
  const n = [0, 0, 0, 0];
  gente.forEach(e => { const x = saberNivel(comp, u.get(e.id)?.[comp]?.v); if (x) n[x.i]++; });
  return n.map((v, i) => ({ t: comp === 'ingles' ? SABER_INGLES[i] : `Nivel ${i + 1}`, n: v, c: SB_COL[i] }));
}
function sbGrupos(gente, u, comp) {
  const por = new Map();
  gente.forEach(e => { const v = sbPuntaje(u.get(e.id), comp); if (v != null) por.set(e.grupo, [...(por.get(e.grupo) || []), v]); });
  return [...por].map(([grupo, xs]) => ({ grupo, v: sbMedia(xs), n: xs.length })).sort((a, b) => a.grupo.localeCompare(b.grupo, 'es', { numeric: true }));
}
const sbPlano = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
// min: Map(estudiante → minutos de estudio). Puntaje: global con las cinco áreas; con menos, el promedio de las que se miran.
function sbRanking(gente, u, { comps, orden = 'puntaje', min = new Map(), q = '' }) {
  const filas = gente.filter(e => !q || sbPlano(e.nombre).includes(sbPlano(q))).map(e => {
    const vals = sbValores(u.get(e.id)), hay = comps.map(c => vals[c]).filter(v => v != null);
    return { e, vals, puntaje: comps.length === 5 ? saberGlobal(vals) : sbMedia(hay), min: min.get(e.id) || 0, avance: e.avance || 0 };
  });
  const k = { puntaje: x => x.puntaje ?? -1, horas: x => x.min, avance: x => x.avance }[orden];
  return filas.sort((a, b) => k(b) - k(a) || (b.puntaje ?? -1) - (a.puntaje ?? -1) || a.e.nombre.localeCompare(b.e.nombre, 'es'));
}
// Una razón por estudiante: sin entrar, una semana sin estudiar o puntaje bajo (global bajo 250; por área, debajo del tercer nivel).
function sbAlertas(gente, u, comp) {
  const piso = comp ? SABER_CORTES[comp][1] : 250;
  return gente.map(e => {
    const v = sbPuntaje(u.get(e.id), comp);
    const por = !e.entro ? 'Aún no ha entrado' : e.sin != null && e.sin >= 7 ? `Inactivo hace ${e.sin} días`
      : v != null && v < piso ? (comp ? `Por debajo de ${comp === 'ingles' ? 'A2' : 'nivel 3'}` : 'Puntaje por debajo de 250') : '';
    return por ? { e, v, por } : null;
  }).filter(Boolean).sort((a, b) => (a.v ?? 1000) - (b.v ?? 1000) || (b.e.sin || 0) - (a.e.sin || 0));
}
const sbHora = h => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;
// horas: filas [grupo, día (1 lunes a 7 domingo), hora, minutos].
function sbCalor(horas, grupos) {
  const xs = horas.filter(h => !grupos || grupos.has(h[0]));
  const lo = Math.min(8, ...xs.map(h => h[2])), hi = Math.max(19, ...xs.map(h => h[2])), hs = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const filas = SB_DIAS.map(d => ({ d, t: d.slice(0, 1).toUpperCase() + d.slice(1, 3), c: hs.map(h => ({ h, min: 0 })) }));
  xs.forEach(([, d, h, m]) => { filas[d - 1].c[h - lo].min += m; });
  let max = 0, pico = '';
  filas.forEach(f => f.c.forEach(x => { if (x.min > max) { max = x.min; pico = `Pico de uso: ${f.d} hacia las ${sbHora(x.h)}`; } }));
  return { horas: hs, filas, max, pico };
}

// ---------------------------------------------------------------- datos
// Con p.meta es un cambio: si falla, se lanza el error y el tablero queda como estaba.
async function cargaSaber(p = {}) {
  const cambia = 'meta' in p;
  if (!cambia) SB = null;
  if (!D.cursos.some(c => c.id === 'preicfes')) return;
  try {
    let r;
    if (DEMO) r = await (await demo)('saber', p);
    else { const x = await sb.rpc('inst_saber', { p: INST ? { ...p, institucion: INST } : p }); if (x.error) throw x.error; r = x.data; }
    if (r) SB = { ...r, nacional: saberNacional(r.nacional), u: sbUltimos(r.resultados || []) };
  } catch (e) { if (cambia) throw e; if (!/PGRST202|42883/.test(e.code || '')) console.error(e); }   // sin la migración (o si falla), el portal sigue como antes
}
const sbTitulo = prueba => SB.titulos?.[prueba] || (prueba === 'icf-diag' ? 'Diagnóstico de entrada' : prueba.replace(/^icf-sim-(\d+)$/, 'Simulacro $1'));

// Promedio por área de lo más reciente de estos estudiantes.
const sbPromedios = gente => Object.fromEntries(SB_TODAS.map(c => [c, sbMedia(gente.map(e => SB.u.get(e.id)?.[c]?.v).filter(v => v != null))]));

// ---------------------------------------------------------------- perfil de un estudiante
function sbPerfilH(id, comps, nombre) {
  const u = SB.u.get(id) || {}, suyos = comps.filter(c => u[c]), nal = SB.nacional, col = SB.colegio || {};
  const quien = nombre.split(' ')[0], todas = comps.length === 5, gl = todas ? sbGlobal(u) : null;
  const colGl = todas ? saberGlobal(col) : null;
  const radar = saberRadar(comps, [{ n: quien, v: sbValores(u), tipo: 'yo' }, { n: 'Promedio del colegio', v: col, tipo: 'colegio' }, { n: 'Promedio nacional', v: nal, tipo: 'pais' }]);
  const dif = (a, b) => (a == null || b == null ? '' : `<small class="${a >= b ? 'up' : 'dn'}">${a >= b ? '+' : '−'}${Math.abs(Math.round(a - b))}</small>`);
  return `<section class="pn-card sb-perfil"><div class="pn-head"><div><h2>Perfil por competencias</h2><p class="pn-count">${esc(quien)} frente al promedio del colegio y al nacional (${nal.anio}). Escala de 0 a 100.</p></div></div>
    ${suyos.length ? '' : `<p class="po-aviso">${esc(quien)} aún no presenta la prueba diagnóstica ni un simulacro${todas ? '' : ' de tu componente'}.</p>`}
    <div class="sb-dos">${radar}<div>${gl != null ? `<p class="sb-gl"><b>${gl}</b><span>de 500 · puntaje global estimado<small>Colegio ${colGl ?? '—'} ${dif(gl, colGl)} · Nacional ${nal.global} ${dif(gl, nal.global)}</small></span></p>` : todas && suyos.length ? `<p class="pn-count">El global sale cuando tenga las cinco áreas: lleva ${suyos.length}.</p>` : ''}
    <div class="pn-tabla"><table class="pn-table sb-tabla"><thead><tr><th>Área</th><th class="pn-num">${esc(quien)}</th><th>Nivel</th><th class="pn-num">Colegio</th><th class="pn-num">Nacional</th></tr></thead><tbody>${SABER_PRUEBAS.filter(p => comps.includes(p[0])).map(([c, t]) => { const v = u[c]?.v ?? null, n = saberNivel(c, v); return `<tr><td class="pn-main">${t}${u[c] ? `<span class="pn-sub">${esc(sbTitulo(u[c].prueba))} · ${fecha(u[c].f)}</span>` : ''}</td><td data-l="${esc(quien)}" class="pn-num"><b>${v ?? '—'}</b></td><td data-l="Nivel">${n ? `<span class="pd-nota n${n.n}">${n.t}</span>` : '—'}</td><td data-l="Colegio" class="pn-num">${col[c] != null ? Math.round(col[c]) : '—'} ${dif(v, col[c])}</td><td data-l="Nacional" class="pn-num">${nal[c]} ${dif(v, nal[c])}</td></tr>`; }).join('')}</tbody></table></div></div></div></section>`;
}

// ---------------------------------------------------------------- tablero
const sbCaja = (cls, tit, sub, cuerpo, der = '') => `<section class="bx-c sb-c ${cls}"><header><div><h2>${tit}</h2>${sub ? `<small>${sub}</small>` : ''}</div>${der}</header>${cuerpo}</section>`;
const sbMin = () => { const m = new Map(); D.uso.forEach(u => m.set(u[0], (m.get(u[0]) || 0) + u[2] / 60)); return m; };
const sbHoras = m => (m < 60 ? `${Math.round(m)} min` : `${Math.round(m / 60)} h`);
function sbRankingH(a) {
  const todas = a.comps.length === 5, area = a.comp || a.comps[0], filas = sbRanking(a.gente, SB.u, { comps: todas ? a.comps : [area], orden: SBV.orden, min: sbMin(), q: SBV.q }), top = filas.slice(0, 10);
  if (!top.length) return '<p class="bi-vacio">No hay estudiantes con ese nombre.</p>';
  return `<div class="bi-tabla"><table class="bi-rk sb-rk"><thead><tr><th>#</th><th>Estudiante</th><th>Curso</th>${SABER_PRUEBAS.filter(p => a.comps.includes(p[0])).map(p => `<th class="bi-num" title="${p[1]}">${todas ? `<abbr title="${p[1]}">${p[2].slice(0, 5)}.</abbr>` : p[2]}</th>`).join('')}${todas ? '<th class="bi-num">Global</th>' : '<th>Nivel</th>'}<th>Progreso</th><th class="bi-num">Horas</th></tr></thead><tbody>${top.map((x, k) => { const n = todas ? null : saberNivel(area, x.vals[area]); return `<tr><td>${k + 1}</td><td><span class="gs-per">${avatar(x.e.nombre)}<a href="#${a.ficha}/${x.e.id}">${esc(x.e.nombre)}</a></span></td><td><span class="bi-chip">${esc(gNom(x.e.grupo))}</span></td>${SABER_PRUEBAS.filter(p => a.comps.includes(p[0])).map(p => `<td class="bi-num">${x.vals[p[0]] ?? '—'}</td>`).join('')}${todas ? `<td class="bi-num"><span class="bi-chip sb-g">${x.puntaje ?? '—'}</span></td>` : `<td>${n ? `<span class="pd-nota n${n.n}">${n.t}</span>` : '—'}</td>`}<td><span class="bi-av">${bxBar(x.avance)}<small>${pc(x.avance)}</small></span></td><td class="bi-num">${sbHoras(x.min)}</td></tr>`; }).join('')}</tbody></table></div>`;
}
// a: { gente (filas de instCalcula), comps (áreas que ve esta persona), comp (null: puntaje global), ficha ('estudiante' | 'alumno'),
//      grupo (el filtrado, o ''), dentro (va dentro de otra rejilla .bx), sufijo (para los títulos) }
function sbTablero(a) {
  const ids = new Set(a.gente.map(e => e.id)), comp = a.comp, nal = SB.nacional;
  if (!a.comps.includes(SBV.area)) SBV.area = a.comps.includes('matematicas') ? 'matematicas' : a.comps[0];
  const ev = sbEvolucion(SB.resultados, ids, comp, SB.titulos).slice(-8), con = a.gente.filter(e => sbPuntaje(SB.u.get(e.id), comp) != null);
  const meta = SB.meta ? (comp ? Math.round(SB.meta / 5) : SB.meta) : null, refs = [{ v: comp ? nal[comp] : nal.global, t: 'Nacional' }, ...(meta ? [{ v: meta, t: `Meta ${meta}`, cls: 'meta' }] : [])];
  const nombre = comp ? saberNombre(comp) : 'Puntaje global';
  const linea = ev.length ? `${biLinea(ev.map((p, i) => ({ k: p.prueba === 'icf-diag' ? 'Diag.' : `S${i + (ev[0].prueba === 'icf-diag' ? 0 : 1)}`, v: p.v, t: `${sbTitulo(p.prueba)}|Promedio ${p.v} · ${plural(p.n, 'estudiante', 'estudiantes')}` })), { ref: refs, tope: comp ? 100 : 500 })}` : '<p class="bi-vacio">Cuando presenten la prueba diagnóstica, aquí empieza la curva.</p>';
  const niv = sbNiveles(SB.u, a.gente, SBV.area), tot = niv.reduce((t, x) => t + x.n, 0), alto = niv[2].n + niv[3].n;
  const sel = a.comps.length > 1 ? `<label class="gs-sel"><span class="pn-oculto">Área</span><select data-sb-area>${SABER_PRUEBAS.filter(p => a.comps.includes(p[0])).map(([c, t]) => `<option value="${c}"${c === SBV.area ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` : '';
  const grupos = sbGrupos(a.todos || a.gente, SB.u, comp);
  const cal = sbCalor(SB.horas || [], new Set(a.gente.map(e => e.grupo)));
  const al = sbAlertas(a.gente, SB.u, comp);
  const cajas = `
    ${sbCaja('s4', 'Evolución en simulacros', `${nombre} promedio por prueba`, linea, !comp && gestor() && puede() ? `<button class="link-btn" type="button" data-sb-meta>${meta ? 'Cambiar meta' : 'Poner meta'}</button>` : '')}
    ${sbCaja('s4', 'Niveles de desempeño', 'Distribución de estudiantes por nivel', tot ? `${biNiveles(niv)}<p class="bi-frase"><b>${Math.round(100 * alto / tot)} %</b> alcanza ${SBV.area === 'ingles' ? 'A2' : 'nivel 3'} o superior en ${saberNombre(SBV.area)}. ${plural(tot, 'estudiante', 'estudiantes')} con resultado.</p>` : `<p class="bi-vacio">Aún nadie tiene resultado en ${saberNombre(SBV.area)}.</p>`, sel)}
    ${sbCaja('s4', 'Comparativo por curso', `${nombre} promedio · toca uno para filtrar`, grupos.length ? biColumnas(grupos.map(g => ({ t: gNom(g.grupo), v: g.v, id: g.grupo || SIN, on: a.grupo === (g.grupo || SIN) || a.grupo === g.grupo }))) : '<p class="bi-vacio">Aún no hay resultados.</p>')}
    ${sbCaja('s8', 'Horarios de mayor uso', 'Intensidad de conexión por día y hora, últimos 90 días', cal.max ? `<div style="--cols:${cal.horas.length}">${biCalor(cal.horas.map(h => `${h}h`), cal.filas.map(f => ({ t: f.t, c: f.c.map(x => ({ v: x.min / cal.max, t: `${f.t} ${x.h}:00|${x.min} min de estudio` })) })))}</div><p class="pn-count">${cal.pico}</p>` : '<p class="bi-vacio">Los horarios se empiezan a registrar con el uso de la app.</p>')}
    ${sbCaja('s4', 'Alertas tempranas', 'Estudiantes que requieren acompañamiento', al.length ? `<ul class="bi-alertas">${al.slice(0, 6).map(x => `<li>${avatar(x.e.nombre)}<span><a href="#${a.ficha}/${x.e.id}">${esc(x.e.nombre)}</a><small>${esc(gNom(x.e.grupo))} · ${esc(x.por)}</small></span>${x.v != null ? `<span class="bi-chip mal">${x.v}</span>` : ''}</li>`).join('')}</ul>${al.length > 6 ? `<p class="pn-count">Y ${al.length - 6} más.</p>` : ''}` : '<p class="bi-vacio">Todos van bien.</p>')}
    ${sbCaja('s12', 'Ranking de estudiantes', `Los diez primeros según lo que elijas · ${con.length} de ${a.gente.length} con puntaje`, `<div data-sb-rk>${sbRankingH(a)}</div>`, `<div class="sb-filtro"><label><span class="pn-oculto">Buscar estudiante</span><input type="search" data-sb-q placeholder="Buscar estudiante…" value="${esc(SBV.q)}"></label><label class="gs-sel"><span class="pn-oculto">Ordenar por</span><select data-sb-orden>${[['puntaje', comp ? 'Puntaje' : 'Puntaje global'], ['horas', 'Horas de estudio'], ['avance', 'Progreso']].map(([v, t]) => `<option value="${v}"${SBV.orden === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>`)}`;
  const todas = a.sufijo ? cajas.replace(/<\/h2>/g, `${a.sufijo}</h2>`) : cajas;   // junto a las generales, se dice que son del Preicfes
  return a.dentro ? todas : `<div class="bx sb-tablero">${todas}</div>`;   // dentro de otro tablero, las cajas van sueltas en su rejilla
}
// repinta: vuelve a dibujar la vista. El comparativo por curso lo liga cada vista (cambia su filtro de grupo).
// cablea: false si la vista ya puso los globos en todo (para no ponerlos dos veces).
function sbLiga(a, repinta, cablea = true) {
  const raiz = view; if (!$('.sb-c', view)) return;
  const otra = (q, k) => { const s = $(q, raiz); if (s) s.onchange = () => { SBV[k] = s.value; const y = scrollY; repinta(); scrollTo(0, y); $(q, view)?.focus({ preventScroll: true }); }; };
  otra('[data-sb-area]', 'area');
  const o = $('[data-sb-orden]', raiz), q = $('[data-sb-q]', raiz), rk = $('[data-sb-rk]', raiz);
  if (o) o.onchange = () => { SBV.orden = o.value; rk.innerHTML = sbRankingH(a); };
  if (q) q.oninput = () => { SBV.q = q.value; rk.innerHTML = sbRankingH(a); };
  const m = $('[data-sb-meta]', raiz);
  if (m) m.onclick = () => ventana(`<form class="pn-form1" novalidate><h2>Meta de puntaje global</h2><p>Se dibuja en la evolución de los simulacros. Déjala vacía para quitarla.</p><label class="fld"><span>Puntaje de 100 a 500</span><input name="meta" type="number" min="100" max="500" inputmode="numeric" value="${SB.meta || ''}"></label><div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Guardar</button></div></form>`, d => {
    const f = $('form', d); f.onsubmit = ev => { ev.preventDefault(); const t = f.meta.value.trim(), v = t ? Math.round(+t) : null; if (t && !(v >= 100 && v <= 500)) return toast('Escribe un puntaje entre 100 y 500', true); ocupado($('[type=submit]', d), async () => { await cargaSaber({ meta: v }); d.close(); repinta(); toast('Meta guardada'); }); };
  });
  if (cablea) $$('.sb-c', raiz).filter(x => x.querySelector('[data-tip]')).forEach(x => biWire(x));
}
