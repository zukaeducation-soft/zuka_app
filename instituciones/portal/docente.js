// Docente responsable de un componente del Preicfes (spec 2026-11-25-docente-responsable): su componente, cada estudiante, simulacros
// y avisos; y, para el gestor, quién responde por cada componente. Va antes de portal.js, que pone los ayudantes ($, esc, D, api…).
// La base (función docencia) decide qué ve cada quien; aquí solo se pinta.
let X = null, B = null, vivo = 0, DG = new Map();   // DG: diagnóstico de entrada de cada estudiante
const K = { comp: '', grupo: '', modo: 'lista', orden: 'atencion' }, det = new Map();   // det: simulacros ya abiertos
const doc = async (a, p = {}) => { if (DEMO) return (await demo)(`doc:${a}`, p); const { data, error } = await sb.rpc('docencia', { p_accion: a, p: INST ? { ...p, institucion: INST } : p }); if (error) throw error; return data; };
// Sin la migración en la base (o sin Preicfes en el contrato) el portal sigue como antes.
async function cargaDocencia() {
  if (!D.cursos.some(c => c.id === 'preicfes')) { X = null; return; }
  try { [X, B] = await Promise.all([doc('datos'), BANCO]); } catch (e) { if (!/PGRST202|42883/.test(e.code || '')) throw e; X = null; }
  DG = new Map(X ? (await diagnosticos()).map(d => [d.estudiante, d]) : []);
  if (!B) X = null;
  // El docente responsable solo ve lo suyo: el Preicfes y las lecciones de sus componentes, en todas las vistas.
  if (X && !gestor() && X.asignaciones.length) {
    const pre = compsMios().map(c => c.prefijo), es = id => pre.some(p => id.startsWith(p));
    D.cursos = D.cursos.filter(c => c.id === 'preicfes'); D.lecciones = D.lecciones.filter(l => l.curso === 'preicfes' && es(l.id)); D.metas = D.metas.filter(m => m.curso === 'preicfes' && m.lecciones.some(es)).map(m => ({ ...m, lecciones: m.lecciones.filter(es) }));
    D.estudiantes = D.estudiantes.filter(e => e.cursos.includes('preicfes')).map(e => ({ ...e, cursos: ['preicfes'] }));
  }
  det.clear();
}
async function cambiaD(a, p, dice) { const r = await doc(a, p); await carga(); marco(); ruta(false); if (dice) toast(dice); return r; }
function vistaOk(k) {
  const resp = !!X && X.asignaciones.length > 0;
  if (['equipo', 'contrato'].includes(k)) return gestor();
  if (k === 'responsables') return gestor() && !!X;
  if (k === 'resumen') return gestor() || !resp;
  if (['componente', 'alumno', 'simulacros', 'simulacro', 'nuevo', 'avisos'].includes(k)) return !!X && (gestor() || resp);
  return true;
}
const COMP_C = { matematicas: 'var(--z1)', lectura: 'var(--z2)', sociales: 'var(--z4)', ciencias: 'var(--z3)', ingles: '#5aa0ff' };
const compDe = id => B.componentes.find(c => c.id === id), cNombre = id => compDe(id)?.nombre || id;
const compsMios = () => (gestor() ? B.componentes : B.componentes.filter(c => X.asignaciones.some(a => a.componente === c.id)));
const deQuien = id => { const xs = X ? [...new Set(X.asignaciones.filter(a => a.gestor === id).map(a => cNombre(a.componente)))] : []; return xs.length ? ` · Responsable de ${esc(xs.join(', '))}` : ''; };
const conIcf = () => D.estudiantes.filter(e => e.activo && e.cursos.includes('preicfes'));
// Grupos a los que llega esta persona en un componente.
const gruposDe = comp => (gestor() ? [...new Set(conIcf().map(e => e.grupo))].filter(Boolean) : X.asignaciones.filter(a => a.componente === comp).map(a => a.grupo)).sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
const genteDe = (comp, grupo = '') => { const gs = gruposDe(comp); return conIcf().filter(e => (grupo ? e.grupo === grupo : gs.includes(e.grupo))); };
const mundoN = m => { for (const c of B.componentes) { const x = c.mundos.find(y => y.id === m); if (x) return x.nombre; } return m && !m.startsWith('propia') ? m : 'Preguntas propias'; };
// El mismo cálculo del portal, solo con su componente y sus grupos.
function calcComp(comp, grupo) { const c = compDe(comp), ids = new Set(genteDe(comp, grupo).map(e => e.id)); return instCalcula({ ...D, cursos: D.cursos.filter(x => x.id === 'preicfes'), lecciones: D.lecciones.filter(l => l.id.startsWith(c.prefijo)), estudiantes: D.estudiantes.filter(e => ids.has(e.id)) }, { dias: 28, grupo: '', curso: 'preicfes' }); }
const simEstado = s => { const t = Date.now(); return t < Date.parse(s.abre) ? 'programado' : t < Date.parse(s.cierra) ? 'abierto' : 'cerrado'; };
const SIM_T = { programado: 'Programado', abierto: 'Abierto', cerrado: 'Cerrado' };
const hora = iso => new Date(iso).toLocaleString('es-CO', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'America/Bogota' });
const local = iso => new Date(iso).toLocaleString('sv-SE', { timeZone: 'America/Bogota' }).slice(0, 16).replace(' ', 'T');
const mmss = s => `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, '0')} s`;
// A quiénes les toca un simulacro, de los que esta persona ve.
const tocaA = s => { const gs = gruposDe(s.componente), hizo = new Set(X.resultados.filter(r => r[0] === s.id).map(r => r[1])); return conIcf().filter(e => (s.grupos.includes(e.grupo) && gs.includes(e.grupo) && !(e.alta > instBogota(s.cierra))) || hizo.has(e.id)); };
const resu = s => X.resultados.filter(r => r[0] === s.id);
// Notas de un estudiante en un componente, de la más vieja a la más nueva.
const notasDe = (id, comp) => X.simulacros.filter(s => s.componente === comp).map(s => ({ s, r: resu(s).find(r => r[1] === id && r[2] === 1) })).filter(x => x.r).sort((a, b) => Date.parse(a.s.cierra) - Date.parse(b.s.cierra)).map(x => ({ ...x, nota: instNota(x.r[3], x.s.n) }));
const prom = xs => (xs.length ? Math.round(xs.reduce((t, x) => t + x, 0) / xs.length) : null);
const faltaron = (id, comp) => X.simulacros.filter(s => s.componente === comp && simEstado(s) === 'cerrado' && tocaA(s).some(e => e.id === id) && !resu(s).some(r => r[1] === id)).length;
// El color sigue los niveles de la escala Saber 11 de ese componente.
const nivel = (n, c = K.comp) => (n == null ? '' : `n${(saberNivel(c, n) || saberNivel('matematicas', n)).n}`);
const notaP = (n, c) => (n == null ? '<span class="pd-nota">—</span>' : `<span class="pd-nota ${nivel(n, c)}">${n}</span>`);
const LET = 'ABCD';
function mate(s) {
  return String(s ?? '').split(/(\$[^$]+\$)/g).map(t => { if (t.length > 2 && t[0] === '$' && t.endsWith('$')) { if (window.katex) try { return katex.renderToString(t.slice(1, -1), { throwOnError: false, macros: { '\\sen': '\\operatorname{sen}' } }); } catch (e) { /* queda escrito */ } return esc(t.slice(1, -1)); } return esc(t).replace(/__(.+?)__/g, '<u>$1</u>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }).join('');
}
const selComp = extra => `<div class="po-filtros">${compsMios().length > 1 ? `<label class="fld"><span>Componente</span><select data-kc>${extra ? '<option value="">Todos</option>' : ''}${compsMios().map(c => `<option value="${c.id}"${K.comp === c.id ? ' selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label>` : ''}${!extra && gruposDe(K.comp).length > 1 ? `<label class="fld"><span>Grupo</span><select data-kg><option value="">Todos</option>${gruposDe(K.comp).map(g => `<option${K.grupo === g ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select></label>` : ''}</div>`;
function ponComp() { const cs = compsMios(); if (!cs.some(c => c.id === K.comp)) K.comp = cs[0].id; if (K.grupo && !gruposDe(K.comp).includes(K.grupo)) K.grupo = ''; }
function ligaSel(fn) { const c = $('[data-kc]', view), g = $('[data-kg]', view); if (c) c.onchange = () => { K.comp = c.value; K.grupo = ''; fn(); $('[data-kc]', view)?.focus(); }; if (g) g.onchange = () => { K.grupo = g.value; fn(); $('[data-kg]', view)?.focus(); }; }
const vig = () => D.institucion.vigente || D.yo.papel === 'zuka';
// Cada docente gestiona solo los simulacros de su componente, en sus grupos (lo haya creado o no); el gestor, todos.
const simPuede = s => s.mio !== false && instSimPuede(s, X.asignaciones, gestor() || D.yo.papel === 'zuka');   // «mio» es lo que dice la base
async function abreSim(id) { if (!det.has(id)) det.set(id, await doc('simulacro', { id })); return det.get(id); }

// ---------- mi componente: el grupo ----------
// Quién necesita atención hoy: lo del portal, más lo que dicen los simulacros.
function atencion(c, comp) {
  return c.filas.map(e => { const ns = notasDe(e.id, comp), u = ns[ns.length - 1], f = faltaron(e.id, comp); return { e, ns, ult: u ? u.nota : null, prom: prom(ns.map(x => x.nota)), faltas: f, por: e.alerta ? e.alerta : u && u.nota < 40 ? { t: `Sacó ${u.nota} en ${u.s.titulo}`, peso: 2.5 } : ns.length > 1 && u.nota <= ns[ns.length - 2].nota - 20 ? { t: `Bajó ${ns[ns.length - 2].nota - u.nota} puntos en ${u.s.titulo}`, peso: 2.6 } : f ? { t: f === 1 ? 'Faltó a un simulacro' : `Faltó a ${f} simulacros`, peso: 3.5 } : null }; });
}
// Tablero del docente (spec 2026-11-30-tableros-bi): la actividad del grupo por día y cómo va, con el reparto por zona del salón.
function biComp(c, zs) {
  const z = k => zs.filter(x => x.z === k).length, COL = { bien: 'var(--z3)', fallan: '#c77700', lento: 'var(--z1)', apoyo: '#d0387f', sin: '#94a3b8' };
  const dona = ZONAS.filter(([k]) => z(k)).map(([k, t]) => ({ t, n: z(k), c: COL[k] }));
  const area = c.serie.map(s => ({ k: fecha(s.d), v: s.min, t: `${fecha(s.d)}|${s.min} min · ${plural(s.activos, 'estudiante', 'estudiantes')}` }));
  return `<div class="bx"><section class="bx-c s8"><header><h2>Minutos del grupo por día</h2><small>${plural(c.filas.length, 'estudiante', 'estudiantes')}</small></header>${c.serie.some(s => s.min) ? biArea(area) : '<p class="bi-vacio">Sin actividad en este periodo.</p>'}</section>
    <section class="bx-c s4"><header><h2>Cómo va el grupo</h2></header>${dona.length ? biDona(dona, `${c.filas.length}`, 'estudiantes') : '<p class="bi-vacio">Aún no hay estudiantes aquí.</p>'}</section></div>`;
}
function vComponente() {
  ponComp(); const comp = K.comp, cc = compDe(comp), c = calcComp(comp, K.grupo), xs = atencion(c, comp), al = xs.filter(x => x.por).sort((a, b) => a.por.peso - b.por.peso), ms = cc.mundos.filter(m => !m.extra);
  const sims = X.simulacros.filter(s => s.componente === comp && (!K.grupo || s.grupos.includes(K.grupo))), ids = new Set(c.filas.map(e => e.id)), hs = c.hechas;
  const simN = sims.filter(s => simEstado(s) !== 'programado').map(s => { const r = resu(s).filter(x => x[2] === 1 && ids.has(x[1])); return { s, k: r.length, n: tocaA(s).filter(e => ids.has(e.id)).length, nota: prom(r.map(x => instNota(x[3], s.n))) }; }).sort((a, b) => Date.parse(a.s.cierra) - Date.parse(b.s.cierra)), conNota = simN.filter(x => x.nota != null);
  const av = m => { const ls = D.lecciones.filter(l => m.lecciones.includes(l.id)); return c.filas.length && ls.length ? c.filas.reduce((t, e) => t + ls.filter(l => hs.get(e.id)?.has(l.id)).length, 0) / (c.filas.length * ls.length) : 0; };
  const abiertos = sims.filter(s => simEstado(s) === 'abierto');
  const saber = SB ? { gente: c.filas, todos: K.grupo ? calcComp(comp, '').filas : c.filas, comps: [comp], comp, ficha: 'alumno', grupo: K.grupo } : null;
  const zs = zonas(xs, c.prom), cual = compsMios().length > 1 ? `<label class="pd-sel-c"><select data-kc aria-label="Componente">${compsMios().map(x => `<option value="${x.id}"${x.id === comp ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}</select></label>` : '';
  const frase = !c.filas.length ? 'Aún no hay estudiantes aquí.' : `${al.length ? `<b data-num>${al.length}</b> ${al.length === 1 ? 'estudiante necesita' : 'estudiantes necesitan'} tu atención.` : 'Todos van bien.'} ${abiertos.length ? `Hay <b>${plural(abiertos.length, 'simulacro abierto', 'simulacros abiertos')}</b>.` : 'No hay simulacros abiertos.'}`;
  view.innerHTML = `${avisos()}${heroH({ comp, sobre: gestor() ? respTexto(comp) : `Hola, ${esc(D.yo.nombre.split(' ')[0])}. Eres responsable de`, t: esc(cc.nombre), frase, abajo: `${cual}${grupoTabs(gruposDe(comp), K.grupo)}<div class="pd-acciones">${vig() && c.filas.length ? '<a class="btn main" href="#nuevo">Asignar simulacro</a><button class="btn ghost" type="button" data-meta>Poner una meta</button><button class="btn ghost" type="button" data-av>Escribir un aviso</button>' : ''}${c.filas.length ? '<button class="btn ghost" type="button" data-inf>Informe</button>' : ''}</div>` })}
    ${!c.filas.length ? `<section class="po-vacio">${ico('estudiantes')}<h2>Aún no hay estudiantes con Preicfes aquí</h2><p>${gestor() ? 'Asígnales el curso Preicfes en Estudiantes.' : 'Pídele al gestor que los registre en tus grupos.'}</p></section>` : `
    ${abiertos.map(s => { const t = tocaA(s).filter(e => ids.has(e.id)).length, k = resu(s).filter(r => r[2] === 1 && ids.has(r[1])).length; return `<a class="pd-vivo" href="#simulacro/${s.id}"><span class="pd-punto" aria-hidden="true"></span><span><b>${esc(s.titulo)}</b> está abierto hasta el ${hora(s.cierra)}</span><b>${k} de ${t}</b></a>`; }).join('')}
    <div class="bi-kpis">${biKpi({ t: 'Avance del grupo', v: pc(c.prom), sub: `${c.filas.length} estudiantes · ${c.entraron} ya entraron`, ico: 'copa', col: 'var(--z4)' })}${biKpi({ t: 'Estudiaron (28 días)', v: `${c.activos}<small> de ${c.filas.length}</small>`, d: biDelta(c.activos, c.activosAntes), sub: `${Math.round(c.min / c.filas.length)} min por estudiante, en todo Zuka`, ico: 'usuarios', col: 'var(--z1)' })}${biKpi({ t: 'Promedio en simulacros', v: conNota.length ? prom(conNota.map(x => x.nota)) : '—', sub: conNota.length ? `${plural(conNota.length, 'simulacro', 'simulacros')}, sobre 100` : 'Aún no hay', ico: 'meta', col: 'var(--z2)' })}${biKpi({ t: 'Necesitan atención', v: al.length, sub: 'hoy', ico: 'alerta', col: '#f59e0b' })}</div>
    ${saber ? sbTablero(saber) : ''}${biComp(c, zs)}${salonH(zs)}${diagCompH(comp, c.filas)}
    <div class="pn-dash"><section class="pn-card"><div class="pn-head"><h2>Cómo van en los simulacros</h2></div>${conNota.length ? `<ol class="pd-col">${conNota.slice(-8).map(x => `<li><a href="#simulacro/${x.s.id}" aria-label="${esc(x.s.titulo)}: promedio ${x.nota}, ${x.k} de ${x.n} lo presentaron"><i style="--h:${x.nota}%"><b>${x.nota}</b><s class="${nivel(x.nota)}"></s></i><span>${esc(x.s.titulo)}</span><small>${x.k} de ${x.n}</small></a></li>`).join('')}</ol>` : '<p class="pn-count">Asigna el primero para saber de dónde parten.</p>'}</section>
      <section class="pn-card po-ayuda"><div class="pn-head"><h2>Atención hoy</h2><span class="pn-count">${al.length}</span></div>${al.length ? `<ul>${al.slice(0, 6).map(x => `<li>${avatar(x.e.nombre)}<span><a href="#alumno/${x.e.id}">${esc(x.e.nombre)}</a><small>${esc(x.e.grupo)} · ${esc(x.por.t)}</small></span></li>`).join('')}</ul>${al.length > 6 ? '<button class="link-btn" type="button" data-todos>Ver todos en la lista</button>' : ''}` : '<p class="pn-count">Todos van bien.</p>'}</section></div>
    <section class="pn-card"><div class="pn-head"><h2>Avance por mundo</h2><span class="pn-count">Toca uno para ver quién falta</span></div>${constelaH(ms, av)}</section>
    <section class="pn-card" id="pd-grupo"><div class="pn-head"><h2>El grupo, uno por uno</h2><div class="pd-modo" role="radiogroup" aria-label="Cómo verlo">${[['lista', 'Lista'], ['mapa', 'Mapa por mundo']].map(([v, t]) => `<label><input type="radio" name="modo" value="${v}"${K.modo === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>${K.modo === 'mapa' ? mapaGrupo(c, ms) : listaGrupo(xs)}</section>`}`;
  biWire(view); if (saber && c.filas.length) { sbLiga(saber, vComponente, false); $$('.sb-c [data-col]', view).forEach(b => { b.onclick = () => { K.grupo = K.grupo === b.dataset.col ? '' : b.dataset.col; vComponente(); }; }); } ligaSel(vComponente); ligaHero(); ligaSalon(zs, c.prom, x => fichaRapida(x, comp));
  $$('[name=kg]', view).forEach(r => { r.onchange = () => { K.grupo = r.value; vComponente(); $(`[name=kg][value="${CSS.escape(K.grupo)}"]`, view)?.focus(); }; });
  $$('[name=modo]', view).forEach(r => { r.onchange = () => { K.modo = r.value; vComponente(); $(`[name=modo][value=${K.modo}]`, view).focus(); }; });
  const o = $('[data-orden]', view); if (o) o.onchange = () => { K.orden = o.value; vComponente(); $('[data-orden]', view).focus(); };
  $$('tr[data-id]', view).forEach(r => { r.onclick = e => { if (!e.target.closest('a, button')) irA(`alumno/${r.dataset.id}`); }; });
  const on = (s, fn) => { const b = $(s, view); if (b) b.onclick = () => fn(b); };
  on('[data-meta]', () => dlgMeta({ curso: 'preicfes', prefijo: cc.prefijo, grupo: K.grupo || gruposDe(comp)[0], lecciones: [] }));
  on('[data-av]', () => dlgAviso({ comp, grupos: K.grupo ? [K.grupo] : gruposDe(comp) }));
  on('[data-todos]', () => { K.modo = 'lista'; K.orden = 'atencion'; vComponente(); $('#pd-grupo').scrollIntoView(); });
  on('[data-inf]', () => informeGrupo(comp, c, xs, ms, av, simN));
  $$('[data-m]', view).forEach(b => { b.onclick = () => dlgMundo(ms.find(m => m.id === b.dataset.m), c, comp); });
}
const respTexto = comp => { const xs = X.asignaciones.filter(a => a.componente === comp); if (!xs.length) return 'Sin docente responsable'; const por = new Map(); xs.forEach(a => por.set(a.nombre, [...(por.get(a.nombre) || []), a.grupo])); return [...por].map(([n, gs]) => `${esc(n)} (${esc(gs.join(', '))})`).join(' · '); };
function listaGrupo(xs) {
  const ord = { atencion: (a, b) => (a.por ? a.por.peso : 9) - (b.por ? b.por.peso : 9) || a.e.avance - b.e.avance, nombre: (a, b) => a.e.nombre.localeCompare(b.e.nombre, 'es'), mejor: (a, b) => (b.prom ?? -1) - (a.prom ?? -1), peor: (a, b) => (a.prom ?? 101) - (b.prom ?? 101), avance: (a, b) => b.e.avance - a.e.avance }[K.orden];
  return `<label class="fld pd-orden"><span>Ordenar por</span><select data-orden>${[['atencion', 'Primero quien necesita atención'], ['nombre', 'Nombre'], ['mejor', 'Mejor promedio'], ['peor', 'Promedio más bajo'], ['avance', 'Más avance']].map(([v, t]) => `<option value="${v}"${K.orden === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
    <div class="pn-tabla"><table class="pn-table"><thead><tr><th>Estudiante</th><th>Grupo</th><th>Última vez</th><th>Avance</th><th class="pn-num">Último simulacro</th><th class="pn-num">Promedio</th></tr></thead><tbody>${[...xs].sort(ord).map(x => `<tr data-id="${x.e.id}"><td class="pn-main"><span class="pn-per">${avatar(x.e.nombre)}<span><a href="#alumno/${x.e.id}">${esc(x.e.nombre)}</a>${x.por ? `<span class="pn-sub"><span class="po-al">${esc(x.por.t)}</span></span>` : ''}</span></span></td><td data-l="Grupo">${esc(x.e.grupo)}</td><td data-l="Última vez">${ultima(x.e)}</td><td data-l="Avance"><span class="po-av">${barra(x.e.avance)}<b>${pc(x.e.avance)}</b></span></td><td data-l="Último simulacro" class="pn-num">${notaP(x.ult)}</td><td data-l="Promedio" class="pn-num">${notaP(x.prom)}</td></tr>`).join('')}</tbody></table></div>`;
}
function mapaGrupo(c, ms) {
  const celda = (e, m) => { const ls = D.lecciones.filter(l => m.lecciones.includes(l.id)), n = ls.filter(l => c.hechas.get(e.id)?.has(l.id)).length; return `<td class="m${!n ? 0 : n === ls.length ? 2 : 1}"><span>${n}/${ls.length}</span></td>`; };
  return `<div class="pd-mapa" tabindex="0" role="region" aria-label="Lecciones hechas por cada estudiante en cada mundo"><table><thead><tr><th scope="col">Estudiante</th>${ms.map((m, i) => `<th scope="col" title="${esc(m.nombre)}"><abbr title="${esc(m.nombre)}">${i + 1}</abbr></th>`).join('')}</tr></thead><tbody>${[...c.filas].sort((a, b) => b.avance - a.avance).map(e => `<tr><th scope="row"><a href="#alumno/${e.id}">${esc(e.nombre)}</a></th>${ms.map(m => celda(e, m)).join('')}</tr>`).join('')}</tbody></table></div><ol class="pd-ley">${ms.map((m, i) => `<li><b>${i + 1}</b> ${esc(m.nombre)}</li>`).join('')}</ol>`;
}
function dlgMundo(m, c, comp) {
  const ls = D.lecciones.filter(l => m.lecciones.includes(l.id)), xs = c.filas.map(e => ({ e, n: ls.filter(l => c.hechas.get(e.id)?.has(l.id)).length })), no = xs.filter(x => x.n < ls.length).sort((a, b) => a.n - b.n);
  ventana(`<div class="pn-form1"><h2>${esc(m.nombre)}</h2><p>${xs.length - no.length} de ${xs.length} ya lo terminaron.</p>${no.length ? `<h3>Falta${no.length === 1 ? '' : 'n'}</h3><ul class="po-nuevos">${no.map(x => `<li><span>${esc(x.e.nombre)}<small>${esc(x.e.grupo)}</small></span><b>${x.n}/${ls.length}</b></li>`).join('')}</ul>` : ''}<div class="pn-pie">${no.length ? `<button class="btn ghost" type="button" data-cp>Copiar nombres</button>${vig() ? '<button class="btn main" type="button" data-mt>Ponerlo de meta</button>' : ''}` : ''}<button class="btn ghost" type="button" data-cerrar>Cerrar</button></div></div>`, d => {
    const k = $('[data-cp]', d), q = $('[data-mt]', d); if (k) k.onclick = () => copiar(no.map(x => x.e.nombre).join('\n'));
    if (q) q.onclick = () => { d.close(); dlgMeta({ titulo: m.nombre, curso: 'preicfes', prefijo: compDe(comp).prefijo, grupo: K.grupo || gruposDe(comp)[0], lecciones: ls.map(l => l.id) }); };
  });
}

// ---------- diagnóstico de entrada (spec 2026-12-03-diagnostico-preicfes) ----------
// Lo presenta el estudiante en la app al entrar al Preicfes; sin la migración en la base, el portal sigue como antes.
async function diagnosticos() {
  try { if (DEMO) return await (await demo)('doc:diagnosticos', {}); const { data, error } = await sb.rpc('diagnosticos_ver', { p: INST ? { institucion: INST } : {} }); if (error) throw error; return data || []; }
  catch (e) { if (!/PGRST202|42883/.test(e.code || '')) console.warn('diagnósticos', e.message); return []; }
}
const DG_RITMO = { agil: 'Ágil y preciso', pausado: 'Preciso pero pausado', impulsivo: 'Rápido pero impreciso', bases: 'Necesita bases', equilibrado: 'A buen ritmo' };
const DG_RUTA = { bases: 'Bases', nucleo: 'Núcleo', mixta: 'Núcleo y profundización', profundiza: 'Profundización' };
const DG_COMP = { interpretacion: 'Interpretación y representación', formulacion: 'Formulación y ejecución', argumentacion: 'Argumentación', local: 'Contenidos locales', global: 'Sentido global', evaluar: 'Reflexionar y evaluar', pensamiento: 'Pensamiento social', perspectivas: 'Análisis de perspectivas', sistemico: 'Pensamiento sistémico', uso: 'Uso del conocimiento', explicacion: 'Explicación de fenómenos', indagacion: 'Indagación', lexico: 'Léxico', comunicacion: 'Comunicación', lectura: 'Lectura de textos' };
const DG_NIV = ['', 'Nivel 1 · necesita bases', 'Nivel 2 · núcleo', 'Nivel 3 · núcleo y profundización', 'Nivel 4 · profundización'];
// Lo escribe el estudiante desde su app: aquí todo se vuelve número o texto escapado, y lo que no tiene forma se descarta.
const dgN = v => (Number.isFinite(+v) ? Math.round(+v) : null), dgT = (o, k) => (Object.hasOwn(o, k) ? o[k] : '—');
function dgLimpia(p) {
  if (!p || typeof p !== 'object') return null;
  const nivel = dgN(p.nivel); if (!(nivel >= 1 && nivel <= 4)) return null;
  const comp = Object.entries(p.comp && typeof p.comp === 'object' ? p.comp : {}).filter(([, v]) => Array.isArray(v) && v.length === 2 && v.every(x => dgN(x) != null)).map(([k, v]) => [k, dgN(v[0]), dgN(v[1])]);
  const fallos = Object.entries(p.fallos && typeof p.fallos === 'object' ? p.fallos : {}).filter(([, v]) => dgN(v) != null).map(([k, v]) => [k, dgN(v)]);
  return { nivel, puntaje: dgN(p.puntaje) ?? 0, lo: dgN(p.lo) ?? 0, hi: dgN(p.hi) ?? 0, etiqueta: String(p.etiqueta || `Nivel ${nivel}`), confiable: p.confiable !== false, ruta: dgT(DG_RUTA, p.ruta), ritmo: dgT(DG_RITMO, p.ritmo), comp, fallos, at: p.at };
}
const dgDe = (id, comp) => dgLimpia(DG.get(id)?.resumen?.pruebas?.[comp]);
// En el componente: cuántos hay en cada nivel y quiénes, para armar grupos de trabajo.
function diagCompH(comp, filas) {
  const xs = filas.map(e => ({ e, p: dgDe(e.id, comp) })), con = xs.filter(x => x.p), dudosos = con.filter(x => !x.p.confiable);
  if (!filas.length) return '';
  const fila = n => { const ys = con.filter(x => x.p.nivel === n).sort((a, b) => a.p.puntaje - b.p.puntaje); return `<li><div class="pd-dgn"><span class="pd-nota n${n}">${ys.length}</span><b>${DG_NIV[n]}</b>${barra(con.length ? ys.length / con.length : 0, `n${n}`)}</div>${ys.length ? `<p class="pd-dgq">${ys.map(x => `<a href="#alumno/${x.e.id}">${esc(x.e.nombre)}</a> <small>${x.p.etiqueta === `Nivel ${n}` ? x.p.puntaje : `${esc(x.p.etiqueta)} · ${x.p.puntaje}`}${x.p.confiable ? '' : ' · poco confiable'}</small>`).join(', ')}</p>` : ''}</li>`; };
  return `<section class="pn-card pd-dg"><div class="pn-head"><h2>Diagnóstico de entrada</h2><span class="pn-count">${con.length} de ${filas.length} lo presentaron</span></div>
    ${con.length ? `<ul class="pd-dgl">${[1, 2, 3, 4].map(fila).join('')}</ul><p class="pn-count">Úsalo para armar grupos: el nivel 1 empieza por los mundos de base; el 4 va a profundización y simulacros.${dudosos.length ? ` ${plural(dudosos.length, 'resultado sale', 'resultados salen')} poco confiable${dudosos.length === 1 ? '' : 's'} (respondió muy rápido o al azar): pídeles repetir esa sección.` : ''}</p>${con.length < filas.length ? `<p class="pn-count">Faltan: ${xs.filter(x => !x.p).map(x => esc(x.e.nombre)).join(', ')}.</p>` : ''}`
      : '<p class="pn-count">Aún nadie lo presenta. Al entrar al Preicfes en la app, cada estudiante encuentra su diagnóstico de entrada: 12 preguntas por prueba, sin reloj.</p>'}</section>`;
}
// En la ficha: su nivel, su ruta, su ritmo y sus competencias en este componente, y su perfil en las cinco pruebas.
function diagAlumnoH(id, comp) {
  const d = DG.get(id), r = d?.resumen, p = dgDe(id, comp), ent = dgLimpia(d?.entrada?.[comp]), gl = dgN(r?.global);
  if (!r) return `<section class="pn-card pd-dg"><h2>Diagnóstico de entrada</h2><p class="pn-count">Aún no lo presenta.</p></section>`;
  const otras = ['lectura', 'matematicas', 'sociales', 'ciencias', 'ingles'].map(k => [k, dgDe(id, k)]).filter(([, x]) => x), nom = k => cNombre(k), pf = r.perfil && typeof r.perfil === 'object' ? r.perfil : {};
  return `<section class="pn-card pd-dg"><div class="pn-head"><h2>Diagnóstico de entrada</h2>${gl != null ? `<span class="pn-count">Global estimado <b>${gl}</b> de 500</span>` : ''}</div>
    ${p ? `<div class="pd-dgh"><span class="pd-nota n${p.nivel}">${esc(p.etiqueta)}</span><div><p><b>${p.puntaje}</b> de 100, entre ${p.lo} y ${p.hi}${ent && ent.at !== p.at ? ` · al entrar: ${ent.puntaje}` : ''}${p.confiable ? '' : ' · <span class="po-mal">poco confiable</span>'}</p><p>Ruta: <b>${esc(p.ruta)}</b> · Ritmo: <b>${esc(p.ritmo)}</b></p></div></div>
      <ul class="pd-temas">${p.comp.map(([k, ok, n]) => `<li><span><b>${esc(dgT(DG_COMP, k))}</b><small>${ok} de ${n}</small></span>${barra(n ? ok / n : 0)}<b>${n ? pc(ok / n) : '—'}</b></li>`).join('')}</ul>
      ${p.fallos.length ? `<p class="pn-count">Para reforzar: ${[...p.fallos].sort((a, b) => b[1] - a[1]).map(([m]) => esc(mundoN(m))).join(', ')}.</p>` : ''}` : `<p class="pn-count">Aún no presenta la sección de ${esc(nom(comp))}.</p>`}
    ${otras.length ? `<p class="pn-count">En las demás: ${otras.filter(([k]) => k !== comp).map(([k, x]) => `${esc(nom(k))} ${esc(x.etiqueta)}`).join(' · ') || '—'}.</p>` : ''}
    <p class="pn-count">${pf.grado ? `Grado ${pf.grado === 'egresado' ? 'terminado' : esc(pf.grado)}` : ''}${/^\d{4}-\d{2}$/.test(pf.examen || '') ? ` · examen en ${esc(new Date(`${pf.examen}-15T12:00:00Z`).toLocaleDateString('es-CO', { month: 'long', year: 'numeric', timeZone: 'UTC' }))}` : ''}${dgN(pf.horas) ? ` · ${dgN(pf.horas)} h por semana` : ''}${dgN(pf.meta) ? ` · meta ${dgN(pf.meta)}` : ''}</p></section>`;
}

// ---------- un estudiante en el componente ----------
const OBS = { nota: 'Nota', logro: 'Logro', compromiso: 'Compromiso', llamada: 'Hablé con su familia' };
async function vAlumno(id) {
  const base = D.estudiantes.find(e => e.id === id), cs = base ? compsMios().filter(c => gestor() || gruposDe(c.id).includes(base.grupo)) : [];
  if (!base || !cs.length || !base.cursos.includes('preicfes')) { view.innerHTML = '<a class="pn-back" href="#componente">← Volver</a><p class="pn-state">No existe ese estudiante o no está en tu componente.</p>'; return; }
  if (!cs.some(c => c.id === K.comp)) K.comp = cs[0].id;
  const comp = K.comp, cc = compDe(comp), c = calcComp(comp, base.grupo), e = c.filas.find(x => x.id === id);
  if (!e) { location.replace(`#estudiante/${id}`); return; }   // retirado: su ficha general
  const g = c.filas, ns = notasDe(id, comp), hs = c.hechas.get(id) || new Map(), pr = prom(ns.map(x => x.nota)), media = s => prom(resu(s).filter(r => r[2] === 1).map(r => instNota(r[3], s.n)));
  const metas = D.metas.filter(m => (!m.grupo || m.grupo === e.grupo) && m.curso === 'preicfes' && m.lecciones.some(l => l.startsWith(cc.prefijo))).map(m => ({ m, n: m.lecciones.filter(l => hs.has(l)).length }));
  const obs = X.observaciones.filter(o => o.estudiante === id && (gestor() || o.componente === comp)), fa = faltaron(id, comp), gente = [...g].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')), k = gente.findIndex(x => x.id === id);
  view.innerHTML = `<div class="pd-mig"><a class="pn-back" href="#componente">← ${esc(cc.nombre)}</a><span>${k > 0 ? `<a href="#alumno/${gente[k - 1].id}">← ${esc(gente[k - 1].nombre.split(' ')[0])}</a>` : ''}${k < gente.length - 1 ? `<a href="#alumno/${gente[k + 1].id}">${esc(gente[k + 1].nombre.split(' ')[0])} →</a>` : ''}</span></div>
    <div class="pn-head"><div class="pn-quien">${avatar(e.nombre)}<div><h1>${esc(e.nombre)}</h1><p class="pn-count">${esc(e.grupo)} · ${ultima(e)} · <a href="#estudiante/${id}">Todos sus cursos</a></p></div></div><div class="po-filtros">${cs.length > 1 ? `<label class="fld"><span>Componente</span><select data-kc>${cs.map(x => `<option value="${x.id}"${x.id === comp ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}</select></label>` : ''}</div></div>
    <div class="pd-acciones">${vig() ? '<button class="btn main" type="button" data-ob>Escribir observación</button><button class="btn ghost" type="button" data-av>Enviarle un aviso</button>' : ''}<button class="btn ghost" type="button" data-inf>Informe para la familia</button></div>
    ${e.alerta ? `<p class="po-aviso mal">${e.alerta.t}.</p>` : ''}
    <div class="po-kpis"><section class="pn-card po-cupos">${aro(e.avance, pc(e.avance), 'de avance')}<div><p><b>${e.hechas}</b> de ${e.total} lecciones</p><p>Su grupo: <b>${pc(c.prom)}</b></p></div></section><section class="pn-card po-k"><span>Promedio en simulacros</span><b>${pr ?? '—'}</b><em>${ns.length ? plural(ns.length, 'presentado', 'presentados') : 'Aún no presenta'}${fa ? `, faltó a ${fa}` : ''}</em></section><section class="pn-card po-k"><span>Tiempo (28 días)</span><b>${e.min}<small> min</small></b><em>${plural(e.dias || 0, 'día', 'días')}, en todo Zuka</em></section><section class="pn-card po-k"><span>Aciertos en ejercicios</span><b>${e.aciertos == null ? '—' : `${e.aciertos} %`}</b><em>en todo Zuka</em></section></div>
    ${SB ? sbPerfilH(id, cs.map(x => x.id), e.nombre) : ''}${diagAlumnoH(id, comp)}
    <div class="pn-dash"><section class="pn-card"><h2>Simulacros</h2>${ns.length ? `<div class="pd-ley2"><span><i class="yo"></i>${esc(e.nombre.split(' ')[0])}</span><span><i class="gr"></i>Promedio de todos</span></div><ul class="pd-comp">${[...ns].reverse().map(x => { const m = media(x.s); return `<li><a href="#simulacro/${x.s.id}"><span><b>${esc(x.s.titulo)}</b><small>${hora(x.s.cierra)} · ${mmss(x.r[4])}${x.r[5] ? ` · salió ${plural(x.r[5], 'vez', 'veces')}` : ''}</small></span><span class="pd-par" role="img" aria-label="${x.nota} frente a ${m} en promedio"><i class="yo" style="width:${x.nota}%"></i><i class="gr" style="width:${m}%"></i></span><b>${x.nota}</b></a></li>`; }).join('')}</ul>` : '<p class="pn-count">Cuando presente uno, aquí se compara con el promedio.</p>'}<h2>Por tema</h2><div data-tema>${ns.length ? skFilas(3) : '<p class="pn-count">Sale de sus simulacros.</p>'}</div></section>
      <section class="pn-card"><h2>Observaciones</h2>${obs.length ? `<ul class="pd-obs">${obs.map(o => `<li><p><b>${OBS[o.tipo]}</b>${gestor() ? ` · ${esc(cNombre(o.componente))}` : ''}</p><p>${esc(o.texto)}</p><p class="pn-count">${esc(o.autor)} · ${hora(o.en)}${o.mia ? ` · <button class="link-btn" type="button" data-bo="${o.id}">Borrar</button>` : ''}</p></li>`).join('')}</ul>` : '<p class="pn-count">Sin observaciones. El estudiante no las ve.</p>'}<h2>Metas</h2>${metas.length ? `<ul class="po-grupos">${metas.map(({ m, n }) => `<li><div><span><b>${esc(m.titulo)}</b><small>hasta el ${fecha(m.hasta)}</small></span>${barra(n / m.lecciones.length)}<b>${n}/${m.lecciones.length}</b></div></li>`).join('')}</ul>` : '<p class="pn-count">Sin metas en este componente.</p>'}</section></div>
    <section class="pn-card"><h2>Su perfil por mundo</h2>${radarH(cc.mundos.filter(m => !m.extra).map(m => { const ls = D.lecciones.filter(l => m.lecciones.includes(l.id)), f = x => (ls.length ? ls.filter(l => c.hechas.get(x.id)?.has(l.id)).length / ls.length : 0); return { t: m.nombre, a: f(e), g: g.reduce((t, x) => t + f(x), 0) / g.length }; }), e.nombre.split(' ')[0])}</section>
    <section class="pn-card"><h2>Lecciones</h2>${cc.mundos.filter(m => !m.extra).map(m => { const ls = D.lecciones.filter(l => m.lecciones.includes(l.id)); return ls.length ? `<div class="pd-mun"><h3>${esc(m.nombre)}</h3><ol class="po-ls">${ls.map(l => `<li class="${hs.has(l.id) ? 'ok' : ''}">${esc(l.titulo)}</li>`).join('')}</ol></div>` : ''; }).join('')}</section>`;
  ligaRadar(); const s = $('[data-kc]', view); if (s) s.onchange = () => { K.comp = s.value; vAlumno(id); };
  const on = (q, fn) => { const b = $(q, view); if (b) b.onclick = () => fn(b); };
  on('[data-ob]', () => dlgObs(e, comp)); on('[data-av]', () => dlgAviso({ comp, uno: e }));
  $$('[data-bo]', view).forEach(b => { b.onclick = async () => { if (await confirma({ t: '¿Borrar la observación?', p: 'No se puede recuperar.', ok: 'Borrar', peligro: true })) ocupado(b, () => cambiaD('observacion_borrar', { id: +b.dataset.bo }, 'Borrada')); }; });
  let temas = null;
  on('[data-inf]', async () => { if (ns.length && !temas) { try { temas = instPorMundo(await Promise.all(ns.slice(-6).map(x => abreSim(x.s.id))), id); } catch (x) { return toast(errT(x), true); } } informeAlumno(e, cc, c, ns, media, temas || [], metas, pr); });
  if (!ns.length) return;
  try {
    temas = instPorMundo(await Promise.all(ns.slice(-6).map(x => abreSim(x.s.id))), id); const v = $('[data-tema]', view); if (!v || location.hash !== `#alumno/${id}`) return;
    v.innerHTML = `<ul class="pd-temas">${temas.map(t => `<li><span><b>${esc(mundoN(t.m))}</b><small>${t.ok} de ${t.n}</small></span>${barra(t.ok / t.n, nivel(Math.round(100 * t.ok / t.n)))}<b>${pc(t.ok / t.n)}</b></li>`).join('')}</ul><p class="pn-count">En sus últimos ${plural(Math.min(6, ns.length), 'simulacro', 'simulacros')}. Con pocas preguntas por tema, tómalo como una pista.</p>`;
  } catch (x) { const v = $('[data-tema]', view); if (v) v.innerHTML = '<p class="po-mal">No se pudo cargar.</p>'; }
}
function dlgObs(e, comp) {
  ventana(`<form class="pn-form1" novalidate><h2>Observación sobre ${esc(e.nombre.split(' ')[0])}</h2><p>La ven los gestores y el docente responsable. El estudiante no la ve.</p><label class="fld"><span>Tipo</span><select name="tipo">${Object.entries(OBS).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label><label class="fld"><span>Qué pasó o qué acordaron</span><textarea name="texto" rows="4" maxlength="600"></textarea></label><div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Guardar</button></div></form>`, d => {
    const f = $('form', d); f.onsubmit = ev => { ev.preventDefault(); if (f.texto.value.trim().length < 2) { toast('Escribe la observación', true); return f.texto.focus(); } ocupado($('[type=submit]', d), async () => { await cambiaD('observacion_guardar', { estudiante: e.id, componente: comp, tipo: f.tipo.value, texto: f.texto.value.trim() }, 'Guardada'); d.close(); }); };
  });
}

// ---------- simulacros ----------
function vSimulacros() {
  const cs = compsMios(); if (K.compS && !cs.some(c => c.id === K.compS)) K.compS = '';
  const xs = X.simulacros.filter(s => cs.some(c => c.id === s.componente) && (!K.compS || s.componente === K.compS)), G = [['abierto', 'Abiertos'], ['programado', 'Programados'], ['cerrado', 'Cerrados']];
  const t = s => { const gente = tocaA(s), r = resu(s).filter(x => x[2] === 1), n = prom(r.map(x => instNota(x[3], s.n))), st = simEstado(s); return `<article class="pn-card pd-sim" style="--cc:${COMP_C[s.componente]}"><div class="pd-sim-c"><span class="pd-tag">${esc(cNombre(s.componente))}</span><span class="pill ${st === 'abierto' ? 'ok' : ''}">${SIM_T[st]}</span></div><h3><a href="#simulacro/${s.id}">${esc(s.titulo)}</a></h3><p class="pn-count">${plural(s.n, 'pregunta', 'preguntas')} · ${s.minutos} min · ${esc(s.grupos.join(', '))}</p><p class="pn-count">${st === 'programado' ? `Abre el ${hora(s.abre)}` : `${st === 'abierto' ? 'Cierra' : 'Cerró'} el ${hora(s.cierra)}`}</p>${st === 'programado' ? '' : `<div class="pd-sim-r">${barra(gente.length ? r.length / gente.length : 0)}<span><b>${r.length}</b> de ${gente.length} lo presentaron</span>${n == null ? '' : `<span>Promedio <b>${n}</b></span>`}</div>`}<div class="pn-acc"><a class="btn small ${st === 'programado' ? 'ghost' : 'main'}" href="#simulacro/${s.id}">${st === 'programado' ? 'Ver preguntas' : 'Ver resultados'}</a>${simPuede(s) && vig() ? `<button class="btn small ghost" type="button" data-e="${s.id}">Editar</button>` : ''}</div></article>`; };
  view.innerHTML = `${avisos()}<div class="pn-head"><div><h1>Simulacros</h1><p class="pn-hoy">El estudiante lo ve en Aprender, con reloj y un solo intento. Se califica solo.</p></div><div class="pn-acc">${cs.length > 1 ? `<label class="fld"><span>Componente</span><select data-cs><option value="">Todos</option>${cs.map(c => `<option value="${c.id}"${K.compS === c.id ? ' selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label>` : ''}${vig() ? '<a class="btn main" href="#nuevo">Nuevo simulacro</a>' : ''}</div></div>
    ${xs.length ? G.map(([k, n]) => { const ys = xs.filter(s => simEstado(s) === k); return ys.length ? `<h2>${n}</h2><div class="pd-sims">${ys.map(t).join('')}</div>` : ''; }).join('') : `<section class="po-vacio">${ico('simulacros')}<h2>Aún no hay simulacros</h2><p>Elige los temas, cuántas preguntas y hasta cuándo. Toma un par de minutos.</p>${vig() ? '<a class="btn main" href="#nuevo">Nuevo simulacro</a>' : ''}</section>`}`;
  const c = $('[data-cs]', view); if (c) c.onchange = () => { K.compS = c.value; vSimulacros(); $('[data-cs]', view).focus(); };
  $$('[data-e]', view).forEach(b => { b.onclick = () => dlgSim(X.simulacros.find(s => s.id === +b.dataset.e)); });
}
const MUESTRA = [['cerrar', 'Cuando cierre'], ['entregar', 'Apenas entregue'], ['nunca', 'No mostrarlos']];
function dlgSim(s) {
  ventana(`<form class="pn-form1" novalidate><h2>Editar simulacro</h2><label class="fld"><span>Nombre</span><input name="titulo" maxlength="100" value="${esc(s.titulo)}"></label><div class="pn-dos"><label class="fld"><span>Abre</span><input name="abre" type="datetime-local" value="${local(s.abre)}"></label><label class="fld"><span>Cierra</span><input name="cierra" type="datetime-local" value="${local(s.cierra)}"></label></div><label class="fld"><span>El estudiante ve sus resultados</span><select name="muestra">${MUESTRA.map(([v, t]) => `<option value="${v}"${s.muestra === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label><p class="pn-count">Las preguntas no se cambian para que todos presenten lo mismo.</p><div class="pn-pie"><button class="btn ghost danger" type="button" data-bo>Borrar</button><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Guardar</button></div></form>`, d => {
    const f = $('form', d); f.onsubmit = e => { e.preventDefault(); if (!f.abre.value || !f.cierra.value || f.cierra.value <= f.abre.value) return toast('El cierre debe ser después de la apertura', true); ocupado($('[type=submit]', d), async () => { await cambiaD('simulacro_editar', { id: s.id, titulo: f.titulo.value.trim(), abre: f.abre.value, cierra: f.cierra.value, muestra: f.muestra.value }, 'Guardado'); d.close(); }); };
    $('[data-bo]', d).onclick = async ev => { const n = resu(s).length; if (await confirma({ t: '¿Borrar el simulacro?', p: n ? `Se borran también los resultados de ${plural(n, 'estudiante', 'estudiantes')}. No se puede recuperar.` : 'Desaparece para los estudiantes.', ok: 'Borrar', peligro: true })) ocupado(ev.target, async () => { irA('simulacros'); await cambiaD('simulacro_borrar', { id: s.id }, 'Simulacro borrado'); d.close(); }); };
  });
}
async function vSimulacro(id, otra) {
  const s = X.simulacros.find(x => x.id === id && compsMios().some(c => c.id === x.componente));
  if (!s || !compsMios().some(c => c.id === s.componente)) { view.innerHTML = '<a class="pn-back" href="#simulacros">← Simulacros</a><p class="pn-state">No existe ese simulacro o no es de tu componente.</p>'; return; }
  if (!otra) view.innerHTML = `<a class="pn-back" href="#simulacros">← Simulacros</a><div class="sk" aria-busy="true"><span class="pn-oculto">Cargando…</span><div class="sk-head"><i class="sk-t sk-grande"></i></div><div class="sk-ks">${'<i class="sk-k"></i>'.repeat(6)}</div><div class="sk-c sk-lista"><i class="sk-t"></i>${'<i class="sk-fila"></i>'.repeat(6)}</div></div>`;
  let d; try { d = await abreSim(id); } catch (e) { view.innerHTML = `<a class="pn-back" href="#simulacros">← Simulacros</a><p class="pn-state bad">${esc(errT(e))}</p>`; return; }
  if (location.hash !== `#simulacro/${id}`) return;
  const st = simEstado(s), todos = tocaA(s), gs = [...new Set(todos.map(e => e.grupo))]; if (K.gs && !gs.includes(K.gs)) K.gs = '';
  const r = instSimulacro(d, todos.filter(e => !K.gs || e.grupo === K.gs)), no = r.filas.filter(f => f.estado !== 'entregado'), mx = Math.max(1, ...r.tramos.map(t => t.n)), dif = [...r.preguntas].sort((a, b) => (a.acierto ?? 1) - (b.acierto ?? 1));
  const af = otra && view.contains(document.activeElement) ? document.activeElement : null, foco = af ? (af.matches('summary') && af.closest('.pd-q') ? `.pd-q[data-q="${af.closest('.pd-q').dataset.q}"] summary` : ['cp', 'av', 'ed', 'csv', 'inf', 'cua', 'rep', 'ref', 'v', 'o'].filter(x => x in af.dataset).map(x => `[data-${x}${af.dataset[x] ? `="${af.dataset[x]}"` : ''}]`)[0]) : '';
  const abiertas = new Set($$('.pd-q[open]', view).map(x => x.dataset.q)), y = scrollY;
  view.innerHTML = `${avisos()}<a class="pn-back" href="#simulacros">← Simulacros</a><div class="pn-head pd-cab" style="--cc:${COMP_C[s.componente]}"><div><h1>${esc(s.titulo)}</h1><p class="pn-hoy">${esc(cNombre(s.componente))} · ${plural(s.n, 'pregunta', 'preguntas')} · ${s.minutos} min · ${st === 'programado' ? `abre el ${hora(s.abre)}` : `${st === 'abierto' ? 'abierto hasta' : 'cerró'} el ${hora(s.cierra)}`} · ${esc(s.autor)}</p></div>${gs.length > 1 ? `<label class="fld po-fg"><span>Grupo</span><select data-gs><option value="">Todos</option>${gs.map(g => `<option${K.gs === g ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select></label>` : ''}</div>
    <div class="pd-acciones">${simPuede(s) && vig() ? '<button class="btn ghost" type="button" data-ed>Editar</button>' : ''}${r.entregaron ? '<button class="btn ghost" type="button" data-csv>Descargar Excel</button><button class="btn ghost" type="button" data-inf>Imprimir informe</button>' : ''}<button class="btn ghost" type="button" data-cua>Imprimir cuadernillo</button>${vig() ? '<button class="btn ghost" type="button" data-rep>Usar de nuevo</button>' : ''}</div>
    ${st === 'abierto' ? `<p class="pd-vivo"><span class="pd-punto" aria-hidden="true"></span><span>Se actualiza solo cada medio minuto${r.curso ? `. ${plural(r.curso, 'lo está presentando', 'lo están presentando')}` : ''}.</span><b>${r.entregaron} de ${r.n}</b></p>` : ''}
    ${st === 'programado' ? '' : `<div class="po-kpis"><section class="pn-card po-cupos">${aro(r.n ? r.entregaron / r.n : 0, r.entregaron, `de ${r.n}`)}<div><p><b>${r.n - r.entregaron}</b> faltan</p></div></section><section class="pn-card po-k"><span>Promedio</span><b>${r.nota ?? '—'}</b><em>sobre 100</em></section><section class="pn-card po-k"><span>Más alto</span><b>${r.max ?? '—'}</b></section><section class="pn-card po-k"><span>Más bajo</span><b>${r.min ?? '—'}</b></section></div>`}
    ${r.entregaron ? `<div class="pn-dash"><section class="pn-card"><h2>Por tema</h2><ul class="pd-temas">${r.mundos.map(m => `<li><span><b>${esc(mundoN(m.m))}</b><small>${plural(m.n, 'pregunta', 'preguntas')}</small></span>${barra(m.acierto, nivel(Math.round(100 * m.acierto)))}<b>${pc(m.acierto)}</b></li>`).join('')}</ul>${vig() && r.mundos.some(m => m.lecciones.length) ? `<button class="btn main pd-ref" type="button" data-ref>Poner refuerzo con lo que falló</button>` : ''}</section>
      <section class="pn-card"><h2>Cómo se reparten</h2><ol class="pd-hist">${r.tramos.map(t => `<li><b>${t.n}</b><i style="--h:${t.n / mx * 100}%"></i><span>${t.d}–${t.h}</span></li>`).join('')}</ol>${r.grupos.length > 1 ? `<h2>Grupos</h2><ul class="po-grupos">${r.grupos.map(g => `<li><div><span><b>${esc(g.grupo)}</b><small>${g.entregaron} de ${g.n}</small></span>${barra((g.nota || 0) / 100)}<b>${g.nota ?? '—'}</b></div></li>`).join('')}</ul>` : ''}</section></div>` : ''}
    <section class="pn-card"><div class="pn-head"><h2>Preguntas</h2>${r.entregaron ? '<span class="pn-count">De la más difícil a la más fácil</span>' : ''}</div><div class="pd-qs">${(r.entregaron ? dif : r.preguntas).map(q => preguntaH(q, d, r.entregaron, abiertas)).join('')}</div></section>
    ${st === 'programado' ? '' : `<section class="pn-card"><div class="pn-head"><h2>Estudiantes</h2>${no.length ? `<div class="pn-acc"><button class="btn small ghost" type="button" data-cp>Copiar quién falta</button>${vig() && st === 'abierto' ? '<button class="btn small ghost" type="button" data-av>Recordarles</button>' : ''}</div>` : ''}</div><div class="pn-tabla"><table class="pn-table"><thead><tr><th>Estudiante</th><th>Grupo</th><th class="pn-num">Nota</th><th class="pn-num">Aciertos</th><th>Tiempo</th><th>Salió de la pantalla</th><th></th></tr></thead><tbody>${[...r.filas].sort((a, b) => (b.nota ?? -1) - (a.nota ?? -1) || a.e.nombre.localeCompare(b.e.nombre, 'es')).map(f => `<tr><td class="pn-main"><span class="pn-per">${avatar(f.e.nombre)}<span><a href="#alumno/${f.e.id}">${esc(f.e.nombre)}</a></span></span></td><td data-l="Grupo">${esc(f.e.grupo)}</td><td data-l="Nota" class="pn-num">${f.nota == null ? (f.estado === 'curso' ? 'Presentando' : 'Falta') : notaP(f.nota)}</td><td data-l="Aciertos" class="pn-num">${f.nota == null ? '—' : `${f.r.aciertos}/${s.n}`}</td><td data-l="Tiempo">${f.nota == null ? '—' : mmss(f.r.segundos)}</td><td data-l="Salió">${f.nota == null ? '—' : f.r.salidas ? plural(f.r.salidas, 'vez', 'veces') : 'No'}</td><td>${f.nota == null ? '' : `<span class="pn-acc"><button class="btn small ghost" type="button" data-v="${f.e.id}">Ver respuestas</button>${simPuede(s) && vig() && st === 'abierto' ? `<button class="btn small ghost" type="button" data-o="${f.e.id}">Otro intento</button>` : ''}</span>`}</td></tr>`).join('')}</tbody></table></div><p class="pn-count">Salir de la pantalla puede ser una llamada o un aviso del celular: pregúntale antes de sacar conclusiones.</p></section>`}`;
  if (otra) { scrollTo(0, y); if (foco) $(foco, view)?.focus({ preventScroll: true }); }
  const on = (q, fn) => { const b = $(q, view); if (b) b.onclick = () => fn(b); };
  const g = $('[data-gs]', view); if (g) g.onchange = () => { K.gs = g.value; vSimulacro(id, true); };
  on('[data-ed]', () => dlgSim(s)); on('[data-cp]', () => copiar(no.map(f => f.e.nombre).join('\n')));
  on('[data-av]', () => dlgAviso({ comp: s.componente, grupos: K.gs ? [K.gs] : s.grupos.filter(x => gruposDe(s.componente).includes(x)), texto: `Recuerda presentar «${s.titulo}»: cierra el ${hora(s.cierra)}`, hasta: instBogota(s.cierra) }));
  on('[data-ref]', () => { const l = [...new Set(r.mundos.flatMap(m => m.lecciones))]; dlgMeta({ titulo: `Refuerzo de ${s.titulo}`, curso: 'preicfes', prefijo: compDe(s.componente).prefijo, grupo: K.gs || s.grupos.find(x => gruposDe(s.componente).includes(x)), lecciones: l }); });
  on('[data-csv]', () => csv('simulacro', [['Estudiante', 'Grupo', 'Nota', 'Aciertos', 'Minutos', 'Salidas', ...d.preguntas.map((p, i) => `P${i + 1} (${LET[p.r]})`)], ...r.filas.map(f => [f.e.nombre, f.e.grupo, f.nota ?? '', f.r ? f.r.aciertos : '', f.nota == null ? '' : Math.round(f.r.segundos / 60), f.r ? f.r.salidas : '', ...d.preguntas.map((p, i) => (f.r ? LET[f.r.respuestas[i]] || '' : ''))])]));
  on('[data-inf]', () => informeSim(s, r)); on('[data-cua]', () => cuadernillo(s, d));
  on('[data-rep]', () => { N = { comp: s.componente, titulo: `${s.titulo} (otra vez)`, ps: d.preguntas.map(p => ({ ...p, d: p.d == null ? null : d.textos[p.d] })) }; irA('nuevo'); });
  $$('[data-v]', view).forEach(b => { b.onclick = () => dlgResp(r.filas.find(f => f.e.id === +b.dataset.v), d); });
  $$('[data-o]', view).forEach(b => { b.onclick = async () => { const f = r.filas.find(x => x.e.id === +b.dataset.o); if (await confirma({ t: `¿Otro intento para ${esc(f.e.nombre)}?`, p: 'Se borra el resultado que tiene y puede presentarlo otra vez.', ok: 'Dar otro intento' })) ocupado(b, () => cambiaD('intento_nuevo', { id, estudiante: f.e.id }, 'Ya puede presentarlo otra vez')); }; });
  clearInterval(vivo);
  if (st === 'abierto' && !DEMO) vivo = setInterval(async () => { if (document.hidden || (MARCO && frameElement && frameElement.hidden) || document.querySelector('dialog[open]') || location.hash !== `#simulacro/${id}` || document.activeElement?.matches?.('select')) return; try { X = await doc('datos'); det.delete(id); await vSimulacro(id, true); } catch (e) { /* la próxima */ } }, 30000);
}
const textoH = t => `<details class="pd-texto"><summary>Texto: ${esc(t.title)}</summary>${t.paras.map(p => `<p>${mate(p)}</p>`).join('')}</details>`;
function preguntaH(q, d, con, abiertas) {
  const { p, i } = q, tot = q.dist.reduce((t, x) => t + x, 0) + q.blanco;
  return `<details class="pd-q" data-q="${i}"${abiertas?.has(String(i)) ? ' open' : ''}><summary><small>${i + 1}</small><span>${mate(p.q)}</span>${con ? `<b class="pd-nota ${nivel(Math.round(100 * q.acierto))}">${pc(q.acierto)}</b>` : ''}</summary><div class="pd-qc">${p.d != null && d.textos[p.d] ? textoH(d.textos[p.d]) : ''}<ol class="pd-ops">${p.o.map((o, k) => `<li class="${k === p.r ? 'ok' : q.trampa === k ? 'mal' : ''}"><b>${LET[k]}</b><span>${mate(o)}${k === p.r ? ' <em>Correcta</em>' : q.trampa === k ? ' <em>La que más confundió</em>' : ''}</span>${con ? `<i>${barra(tot ? q.dist[k] / tot : 0)}<small>${q.dist[k]}</small></i>` : ''}</li>`).join('')}</ol>${con && q.blanco ? `<p class="pn-count">${plural(q.blanco, 'la dejó', 'la dejaron')} en blanco.</p>` : ''}${p.e ? `<p class="pd-exp">${mate(p.e)}</p>` : ''}<p class="pn-count">${esc(mundoN(p.m))}</p></div></details>`;
}
function dlgResp(f, d) {
  ventana(`<div class="pn-form1"><h2>${esc(f.e.nombre)}</h2><p>${f.r.aciertos} de ${d.preguntas.length} · nota ${f.nota} · ${mmss(f.r.segundos)}</p><ol class="pd-resp">${d.preguntas.map((p, i) => { const o = f.r.respuestas[i]; return `<li class="${o === p.r ? 'ok' : 'mal'}"><b>${o === p.r ? '✓' : o < 0 ? '–' : '✗'}</b><span>${mate(p.q)}<small>${o < 0 ? 'En blanco' : `Marcó ${LET[o]}. ${mate(p.o[o])}`}${o === p.r ? '' : ` · Era ${LET[p.r]}. ${mate(p.o[p.r])}`}</small></span></li>`; }).join('')}</ol><div class="pn-pie"><button class="btn main" type="button" data-cerrar>Cerrar</button></div></div>`);
}

// ---------- nuevo simulacro ----------
let N = null;   // lo que se está armando: { comp, ps } (cada pregunta con su texto en d)
function vNuevo() {
  if (!vig()) { location.replace('#simulacros'); return; }
  ponComp(); if (!N) N = { comp: K.comp, ps: [], mundos: null }; if (!compsMios().some(c => c.id === N.comp)) N = { comp: K.comp, ps: [], mundos: null };
  const cc = compDe(N.comp), pool = B.preguntas.filter(p => p.c === N.comp), cuantas = m => pool.filter(p => p.m === m).length;
  if (!N.mundos) N.mundos = N.ps.length ? [] : cc.mundos.filter(m => !m.extra).slice(0, 4).map(m => m.id);
  const gs = gruposDe(N.comp), m = new Date(Date.now() + 3600000), hoy = local(m.toISOString()).slice(0, 13) + ':00', fin = `${instDia(D.hoy, 7)}T20:00`;
  const grupoM = (ms, t) => ms.length ? `<fieldset class="pn-checks pd-ms"><legend>${t}</legend>${ms.map(x => `<label class="check"><input type="checkbox" name="mundo" value="${x.id}"${N.mundos.includes(x.id) ? ' checked' : ''}><span>${esc(x.nombre)} <small>${cuantas(x.id)}</small></span></label>`).join('')}</fieldset>` : '';
  view.innerHTML = `<a class="pn-back" href="#simulacros">← Simulacros</a><div class="pn-head"><div><h1>Nuevo simulacro</h1></div>${compsMios().length > 1 ? `<label class="fld po-fg"><span>Componente</span><select data-nc>${compsMios().map(c => `<option value="${c.id}"${N.comp === c.id ? ' selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label>` : ''}</div>
    ${!gs.length ? '<p class="pn-state">No hay grupos con Preicfes en este componente.</p>' : `<form class="pd-nuevo" novalidate><section class="pn-card"><h2>1. Qué vas a evaluar</h2>${grupoM(cc.mundos.filter(x => !x.extra), 'Temas del Preicfes')}${cc.mundos.some(x => x.extra) ? `<details class="pd-extra"${cc.mundos.some(x => x.extra && N.mundos.includes(x.id)) ? ' open' : ''}><summary>Más temas, del Preuniversitario (preguntas que no han visto)</summary>${grupoM(cc.mundos.filter(x => x.extra), 'Preuniversitario')}</details>` : ''}
      <div class="pd-arma"><label class="fld"><span>Preguntas: <b data-nn></b></span><input name="n" type="range" min="5" max="40" step="1" value="${Math.max(5, Math.min(40, N.ps.length || 15))}"></label><button class="btn main" type="button" data-arma>${N.ps.length ? 'Elegir otras' : 'Elegir preguntas'}</button></div><p class="pn-count">Se reparten entre los temas y van primero las que no les has puesto.</p><p class="pn-count" data-visto>Estas preguntas también salen en las lecciones: quien ya las hizo conoce la respuesta. Para una nota que cuente, agrega preguntas tuyas en el paso 2.</p></section>
      <section class="pn-card"><div class="pn-head"><h2>2. Revisa las preguntas</h2><button class="btn small ghost" type="button" data-propia>Escribir una propia</button></div><div data-lista></div></section>
      <section class="pn-card"><h2>3. Para quién y cuándo</h2><label class="fld"><span>Nombre</span><input name="titulo" maxlength="100" value="${esc(N.titulo || `Simulacro ${X.simulacros.filter(s => s.componente === N.comp).length + 1}`)}"></label>${checks(K.grupo && gs.includes(K.grupo) ? [K.grupo] : gs, gs.map(g => [g, g]), 'grupos', 'Grupos')}<div class="pn-dos"><label class="fld"><span>Abre</span><input name="abre" type="datetime-local" value="${hoy}"></label><label class="fld"><span>Cierra</span><input name="cierra" type="datetime-local" value="${fin}"></label></div><div class="pn-dos"><label class="fld"><span>Minutos para presentarlo</span><input name="minutos" type="number" min="5" max="240" value="30" inputmode="numeric"></label><label class="fld"><span>El estudiante ve sus resultados</span><select name="muestra">${MUESTRA.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label></div></section>
      <div class="pd-pie"><span data-res role="status"></span><button class="btn main" type="submit">Asignar</button></div></form>`}`;
  const nc = $('[data-nc]', view); if (nc) nc.onchange = () => { K.comp = nc.value; N = { comp: nc.value, ps: [], mundos: null }; vNuevo(); $('[data-nc]', view).focus(); };
  const f = $('.pd-nuevo', view); if (!f) return;
  const usadas = () => new Set([...det.values()].flatMap(d => d.preguntas.map(p => p.k))), conTexto = p => ({ ...p, d: p.d == null ? null : B.textos[p.d] });
  let tocado = false;   // si el docente ya escribió los minutos, no se los cambiamos
  const res = () => { const g = marcados(f, 'grupos'), n = genteDe(N.comp).filter(e => g.includes(e.grupo)).length; $('[data-nn]', f).textContent = f.n.value; $('[data-res]', f).innerHTML = `<b>${plural(N.ps.length, 'pregunta', 'preguntas')}</b> para <b>${plural(n, 'estudiante', 'estudiantes')}</b>`; };
  const pinta = () => {
    $('[data-lista]', f).innerHTML = N.ps.length ? `<div class="pd-qs">${N.ps.map((p, i) => `<details class="pd-q"><summary><small>${i + 1}</small><span>${mate(p.q)}<em>${esc(mundoN(p.m))}${p.d ? ` · ${esc(p.d.title)}` : ''}</em></span></summary><div class="pd-qc">${p.d ? textoH(p.d) : ''}<ol class="pd-ops">${p.o.map((o, k) => `<li class="${k === p.r ? 'ok' : ''}"><b>${LET[k]}</b><span>${mate(o)}${k === p.r ? ' <em>Correcta</em>' : ''}</span></li>`).join('')}</ol>${p.e ? `<p class="pd-exp">${mate(p.e)}</p>` : ''}<div class="pn-acc"><button class="btn small ghost" type="button" data-cam="${i}">Cambiar por otra</button><button class="btn small ghost danger" type="button" data-qui="${i}">Quitar</button></div></div></details>`).join('')}</div>` : '<p class="pn-count">Aún no hay preguntas. Elige los temas y toca «Elegir preguntas».</p>';
    if (!tocado && N.ps.length) f.minutos.value = Math.max(10, Math.ceil(N.ps.length * 2 / 5) * 5);
    $$('[data-qui]', f).forEach(b => { b.onclick = () => { N.ps.splice(+b.dataset.qui, 1); pinta(); }; });
    $$('[data-cam]', f).forEach(b => { b.onclick = () => { const i = +b.dataset.cam, ya = new Set(N.ps.map(p => p.k)), ops = pool.filter(p => p.m === N.ps[i].m && !ya.has(p.k)), mas = ops.length ? ops : pool.filter(p => N.mundos.includes(p.m) && !ya.has(p.k)); if (!mas.length) return toast('No quedan más preguntas de ese tema', true); N.ps[i] = conTexto(mas[Math.floor(Math.random() * mas.length)]); pinta(); const d = $$('.pd-q', f)[i]; d.open = true; $('summary', d).focus(); }; });
    res();
  };
  f.oninput = e => { if (e.target.name === 'minutos') tocado = true; if (e.target.name === 'mundo') N.mundos = marcados(f, 'mundo'); if (e.target.name === 'titulo') N.titulo = f.titulo.value; res(); };
  $('[data-arma]', f).onclick = b => ocupado(b.currentTarget, async () => {
    const ms = marcados(f, 'mundo'); if (!ms.length) return toast('Elige al menos un tema', true);
    await Promise.all(X.simulacros.filter(s => s.componente === N.comp).slice(0, 6).map(s => abreSim(s.id).catch(() => null)));
    const propias = N.ps.filter(p => p.m === 'propia'), ks = instElige(pool, cc.mundos.map(m => m.id).filter(m => ms.includes(m)), +f.n.value - propias.length, usadas());
    N.ps = [...ks.map(conTexto), ...propias]; pinta(); if (ks.length + propias.length < +f.n.value) toast(`Solo hay ${ks.length} en esos temas: agrega otro`, true);
  });
  $('[data-propia]', f).onclick = () => dlgPropia(p => { N.ps.push(p); pinta(); });
  f.onsubmit = e => { e.preventDefault(); const grupos = marcados(f, 'grupos'), min = +f.minutos.value, mal = (t, x) => { toast(t, true); x?.focus(); };
    if (!N.ps.length) return mal('Elige las preguntas primero', $('[data-arma]', f)); if (f.titulo.value.trim().length < 2) return mal('Escribe el nombre', f.titulo); if (!grupos.length) return mal('Elige al menos un grupo'); if (!f.abre.value || !f.cierra.value || f.cierra.value <= f.abre.value) return mal('El cierre debe ser después de la apertura', f.cierra); if (f.cierra.value <= local(new Date().toISOString())) return mal('Esa fecha de cierre ya pasó', f.cierra); if (!(min >= 5 && min <= 240)) return mal('El tiempo va de 5 a 240 minutos', f.minutos);
    const textos = [], preguntas = N.ps.map(p => { let d = null; if (p.d) { d = textos.findIndex(t => t.title === p.d.title && t.paras[0] === p.d.paras[0]); if (d < 0) { d = textos.length; textos.push(p.d); } } return { k: p.k, m: p.m, l: p.l, q: p.q, o: p.o, r: p.r, e: p.e, d }; });
    ocupado($('[type=submit]', f), async () => { const r = await doc('simulacro_crear', { componente: N.comp, titulo: f.titulo.value.trim(), grupos, preguntas, textos, minutos: min, abre: f.abre.value, cierra: f.cierra.value, muestra: f.muestra.value }); N = null; await carga(); marco(); irA(`simulacro/${r.id}`); toast('Simulacro asignado'); }); };
  pinta();
}
function dlgPropia(pon) {
  ventana(`<form class="pn-form1" novalidate><h2>Tu pregunta</h2><label class="fld"><span>Enunciado</span><textarea name="q" rows="3" maxlength="2000"></textarea></label><fieldset class="pn-checks pd-prop"><legend>Opciones (marca la correcta)</legend>${[0, 1, 2, 3].map(k => `<div><input type="radio" name="r" value="${k}" aria-label="La ${LET[k]} es correcta"${k ? '' : ' checked'}><label class="fld"><span>${LET[k]}</span><input name="o${k}" maxlength="600"></label></div>`).join('')}</fieldset><label class="fld"><span>Explicación (opcional)</span><textarea name="e" rows="2" maxlength="1000"></textarea></label><p class="pn-count">Para fórmulas, escríbelas entre signos $: por ejemplo $\\frac{1}{2}$.</p><div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Agregar</button></div></form>`, d => {
    const f = $('form', d); f.onsubmit = e => { e.preventDefault(); const o = [0, 1, 2, 3].map(k => f[`o${k}`].value.trim()); if (f.q.value.trim().length < 3) { toast('Escribe el enunciado', true); return f.q.focus(); } if (o.some(x => !x)) return toast('Escribe las cuatro opciones', true); if (new Set(o).size < 4) return toast('Hay opciones repetidas', true); pon({ k: `propia-${Date.now()}`, m: 'propia', l: '', q: f.q.value.trim(), o, r: +f.r.value, e: f.e.value.trim(), d: null }); d.close(); };
  });
}

// ---------- avisos ----------
function vAvisos() {
  const xs = X.avisos, nom = a => (a.estudiante ? esc(D.estudiantes.find(e => e.id === a.estudiante)?.nombre || 'Un estudiante') : esc(a.grupos.join(', ')));
  const t = a => `<li class="pn-card pd-aviso" style="--cc:${COMP_C[a.componente]}"><p><span class="pd-tag">${esc(cNombre(a.componente))}</span> Para ${nom(a)}</p><p>${esc(a.texto)}</p><p class="pn-count">${esc(a.autor)} · ${a.hasta >= D.hoy ? `se ve hasta el ${fecha(a.hasta)}` : `se vio hasta el ${fecha(a.hasta)}`}${a.mio ? ` · <button class="link-btn" type="button" data-b="${a.id}">Borrar</button>` : ''}</p></li>`, v = xs.filter(a => a.hasta >= D.hoy), o = xs.filter(a => a.hasta < D.hoy);
  view.innerHTML = `${avisos()}<div class="pn-head"><div><h1>Avisos</h1><p class="pn-hoy">El estudiante los lee en Aprender.</p></div>${vig() ? '<button class="btn main" type="button" data-n>Nuevo aviso</button>' : ''}</div>${v.length ? `<ul class="pd-avisos">${v.map(t).join('')}</ul>` : `<section class="po-vacio">${ico('avisos')}<h2>No hay avisos activos</h2><p>Por ejemplo: «El viernes hacemos el simulacro en el aula de sistemas».</p></section>`}${o.length ? `<h2>Anteriores</h2><ul class="pd-avisos">${o.map(t).join('')}</ul>` : ''}`;
  $('[data-n]', view)?.addEventListener('click', () => { ponComp(); dlgAviso({ comp: K.comp, grupos: K.grupo ? [K.grupo] : gruposDe(K.comp) }); });
  $$('[data-b]', view).forEach(b => { b.onclick = async () => { if (await confirma({ t: '¿Borrar el aviso?', p: 'Deja de verse en la app.', ok: 'Borrar', peligro: true })) ocupado(b, () => cambiaD('aviso_borrar', { id: +b.dataset.b }, 'Aviso borrado')); }; });
}
function dlgAviso({ comp, grupos: sel = [], uno, texto = '', hasta }) {
  const cs = compsMios();
  ventana(`<form class="pn-form1" novalidate><h2>${uno ? `Aviso para ${esc(uno.nombre.split(' ')[0])}` : 'Nuevo aviso'}</h2>${!uno && cs.length > 1 ? `<label class="fld"><span>Componente</span><select name="comp">${cs.map(c => `<option value="${c.id}"${c.id === comp ? ' selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label>` : ''}<label class="fld"><span>Mensaje</span><textarea name="texto" rows="3" maxlength="400">${esc(texto)}</textarea></label><div data-gs></div><label class="fld"><span>Se ve hasta</span><input name="hasta" type="date" min="${D.hoy}" max="${instDia(D.hoy, 90)}" value="${hasta && hasta >= D.hoy ? hasta : instDia(D.hoy, 7)}"></label><div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Publicar</button></div></form>`, d => {
    const f = $('form', d), c = () => f.comp?.value || comp, pinta = s => { $('[data-gs]', d).innerHTML = uno ? '' : checks(s, gruposDe(c()).map(g => [g, g]), 'grupos', 'Grupos'); }; pinta(sel); if (f.comp) f.comp.onchange = () => pinta(gruposDe(c()));
    f.onsubmit = e => { e.preventDefault(); const grupos = marcados(f, 'grupos'); if (f.texto.value.trim().length < 2) { toast('Escribe el mensaje', true); return f.texto.focus(); } if (!uno && !grupos.length) return toast('Elige al menos un grupo', true); if (!f.hasta.value) return toast('Elige la fecha', true);
      ocupado($('[type=submit]', d), async () => { await cambiaD('aviso_guardar', { componente: c(), texto: f.texto.value.trim(), hasta: f.hasta.value, ...(uno ? { estudiante: uno.id } : { grupos }) }, 'Aviso publicado'); d.close(); }); };
  });
}

// ---------- gestor: responsables ----------
function vResponsables() {
  const gs = [...new Set([...conIcf().map(e => e.grupo), ...X.asignaciones.map(a => a.grupo)])].filter(Boolean).sort((a, b) => a.localeCompare(b, 'es', { numeric: true })), gente = D.equipo.filter(x => x.activo), de = (c, g) => X.asignaciones.find(a => a.componente === c && a.grupo === g), tot = B.componentes.length * gs.length, con = B.componentes.reduce((t, c) => t + gs.filter(g => de(c.id, g)).length, 0);
  const sel = (c, g, v, l) => `<label class="pd-sel"><span>${l}</span><select data-c="${c}" data-g="${esc(g)}"${puede() ? '' : ' disabled'}>${v === '*' ? '<option value="*" selected>Varios</option>' : ''}<option value="">Sin responsable</option>${gente.map(x => `<option value="${x.id}"${v === x.id ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}<option value="+">Crear docente y código…</option></select></label>`;
  view.innerHTML = `${avisos()}<div class="pn-head"><div><h1>Docentes responsables</h1><p class="pn-hoy">Quién responde por cada componente del Preicfes. El docente ve su grupo, asigna simulacros y hace seguimiento.</p></div>${puede() ? '<button class="btn main" type="button" data-n>Crear código de docente</button>' : ''}</div>
    ${!gs.length ? `<section class="po-vacio">${ico('responsables')}<h2>Primero registra estudiantes con grupo</h2><p>Con el curso Preicfes asignado. Después eliges quién responde por cada componente.</p><a class="btn main" href="#estudiantes">Ir a Estudiantes</a></section>` : `<p class="po-cupo">${barra(con / tot)}<span><b>${con}</b> de ${tot} ${con === tot ? 'con responsable: está completo.' : 'con responsable.'}</span></p>
    <div class="pd-resps">${B.componentes.map(c => { const v = gs.map(g => de(c.id, g)?.gestor ?? ''), igual = v.every(x => x === v[0]); return `<section class="pn-card pd-resp-c" style="--cc:${COMP_C[c.id]}"><div class="pd-sim-c"><h2>${esc(c.nombre)}</h2><span class="pn-count">${v.filter(Boolean).length} de ${gs.length}</span></div>${gs.length > 1 ? sel(c.id, '*', igual ? v[0] : '*', 'Todos los grupos') : ''}${gs.map((g, i) => sel(c.id, g, v[i], g)).join('')}<a href="#componente" data-ver="${c.id}">Ver este componente</a></section>`; }).join('')}</div>`}
    <section class="pn-card"><div class="pn-head"><h2>Códigos sin usar</h2>${gente.some(x => x.codigo) ? '<button class="btn small ghost" type="button" data-im>Imprimir</button>' : ''}</div>${gente.some(x => x.codigo) ? `<ul class="po-nuevos">${gente.filter(x => x.codigo).map(x => `<li><span>${esc(x.nombre)}<small>${deQuien(x.id).slice(3) || (x.papel === 'gestor' ? 'Gestor' : 'Docente')}</small></span><button class="po-cod" type="button" data-cod="${x.codigo}" aria-label="Copiar el mensaje con el código de ${esc(x.nombre)}">${muestraCodigo(x.codigo)}</button></li>`).join('')}</ul><p class="pn-count">Toca un código para copiar el mensaje listo para enviar.</p>` : '<p class="pn-count">Todo el equipo ya entró.</p>'}</section>`;
  $('[data-n]', view)?.addEventListener('click', () => dlgDocente());
  $('[data-im]', view)?.addEventListener('click', () => tarjetasEquipo(gente.filter(x => x.codigo)));
  $$('[data-cod]', view).forEach(b => { b.onclick = () => copiar(msjDocente(gente.find(x => x.codigo === b.dataset.cod))); });
  $$('[data-ver]', view).forEach(a => { a.onclick = () => { K.comp = a.dataset.ver; K.grupo = ''; }; });
  $$('[data-c]', view).forEach(s => { s.onchange = async () => {
    const grupos = s.dataset.g === '*' ? gs : [s.dataset.g]; if (s.value === '*') return;
    if (s.value === '+') { dlgDocente({ comps: [s.dataset.c], grupos }); return vResponsables(); }
    const c = s.dataset.c, g = s.dataset.g; s.disabled = true;
    try { await cambiaD('asignar', { componente: c, grupos, gestor: s.value ? +s.value : null }, s.value ? 'Responsable asignado' : 'Quedó sin responsable'); } catch (e) { toast(errT(e), true); vResponsables(); }
    $(`[data-c="${c}"][data-g="${CSS.escape(g)}"]`, view)?.focus();
  }; });
}
const msjDocente = x => `Hola ${x.nombre.split(' ')[0]}, este es tu código de Zuka${deQuien(x.id) ? ` (${deQuien(x.id).slice(3).toLowerCase()})` : ''}: *${muestraCodigo(x.codigo)}*\n\nÁbrelo en ${APP}instituciones/portal/ y escríbelo. Con ese código entras siempre.`;
// Un paso: nombre, componentes y grupos; sale el código.
function dlgDocente({ comps = [], grupos: gr = [] } = {}) {
  const gs = [...new Set(conIcf().map(e => e.grupo))].filter(Boolean).sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
  if (!gs.length) return toast('Primero registra estudiantes con grupo y Preicfes', true);
  ventana(`<form class="pn-form1" novalidate><h2>Crear código de docente</h2><label class="fld"><span>Nombre</span><input name="nombre" maxlength="80"></label><label class="fld"><span>Correo (opcional)</span><input name="correo" type="email" maxlength="120"></label>${checks(comps, B.componentes.map(c => [c.id, c.nombre]), 'comps', 'Responsable de')}${checks(gr.length ? gr : gs, gs.map(g => [g, g]), 'grupos', 'En los grupos')}<p class="pn-count" data-cam role="status"></p><div class="pn-pie"><button class="btn ghost" type="button" data-cerrar>Cancelar</button><button class="btn main" type="submit">Crear código</button></div></form>`, d => {
    const f = $('form', d), cambia1 = () => { const cs = marcados(f, 'comps'), g = marcados(f, 'grupos'), ya = [...new Set(X.asignaciones.filter(a => cs.includes(a.componente) && g.includes(a.grupo)).map(a => a.nombre))]; $('[data-cam]', d).textContent = ya.length ? `Reemplaza a ${ya.join(', ')} en lo que elegiste.` : ''; }; f.onchange = cambia1; cambia1();
    f.onsubmit = e => { e.preventDefault(); const nombre = f.nombre.value.trim(), cs = marcados(f, 'comps'), grupos = marcados(f, 'grupos'); if (nombre.length < 2) { toast('Escribe el nombre', true); return f.nombre.focus(); } if (!cs.length) return toast('Elige al menos un componente', true); if (!grupos.length) return toast('Elige al menos un grupo', true);
      ocupado($('[type=submit]', d), async () => {
        const r = await api('equipo_guardar', { nombre, correo: f.correo.value.trim(), papel: 'docente', grupos });
        let mal = ''; for (const c of cs) try { await doc('asignar', { componente: c, grupos, gestor: r.id }); } catch (x) { mal = errT(x); }   // el código ya existe: se muestra igual
        await carga(); marco(); ruta(false); d.close(); if (mal) toast(`Se creó el código, pero falta asignarlo: ${mal}`, true);
        const x = { id: r.id, nombre, codigo: r.codigo };
        ventana(`<div class="pn-form1"><h2>Código de ${esc(nombre)}</h2><p class="pn-code grande">${muestraCodigo(r.codigo)}</p><p>Responsable de ${esc(cs.map(cNombre).join(', '))} en ${esc(grupos.join(', '))}. Entra en ${esc(location.host)}/instituciones/portal.</p><div class="pn-pie"><button class="btn ghost" type="button" data-im>Imprimir</button><button class="btn ghost" type="button" data-cerrar>Cerrar</button><button class="btn main" type="button" data-cp>Copiar mensaje</button></div></div>`, w => { $('[data-cp]', w).onclick = () => copiar(msjDocente(x)); $('[data-im]', w).onclick = () => tarjetasEquipo([x]); });
      }); };
  });
}

// ---------- papel ----------
function imprime(html, cls) { const h = $('#po-hoja'); h.className = cls; h.innerHTML = html; h.hidden = false; print(); h.hidden = true; }
function tarjetasEquipo(xs) { if (!xs.length) return toast('Todos ya usaron su código', true); imprime(xs.map(x => `<article><img src="/brand/logo-light.svg" alt="" width="70" height="26"><b>${esc(x.nombre)}</b><small>${esc(D.institucion.nombre)}${deQuien(x.id)}</small><code>${muestraCodigo(x.codigo)}</code><small>Entra en ${esc(location.host)}/instituciones/portal y escribe tu código. Es personal.</small></article>`).join(''), ''); }
const hojaCab = (t, s) => `<header><img src="/brand/logo-light.svg" alt="" width="90" height="33"><div><h1>${t}</h1><p>${s}</p></div></header>`, hojaPie = () => `<footer>${esc(D.institucion.nombre)} · ${larga(D.hoy)} · ${esc(D.yo.nombre)}</footer>`;
const filasP = (cab, xs) => `<table><thead><tr>${cab.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${xs.map(f => `<tr>${f.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
function informeGrupo(comp, c, xs, ms, av, simN) {
  imprime(`${hojaCab(`${esc(cNombre(comp))} · ${esc(K.grupo || gruposDe(comp).join(', '))}`, `${c.filas.length} estudiantes · avance ${pc(c.prom)} · ${c.activos} estudiaron en 28 días`)}<h2>Avance por mundo</h2>${filasP(['Mundo', 'Avance'], ms.map(m => [esc(m.nombre), pc(av(m))]))}${simN.length ? `<h2>Simulacros</h2>${filasP(['Simulacro', 'Presentaron', 'Promedio'], simN.map(x => [esc(x.s.titulo), `${x.k} de ${x.n}`, x.nota ?? '—']))}` : ''}<h2>Estudiantes</h2>${filasP(['Nombre', 'Grupo', 'Avance', 'Último simulacro', 'Promedio', 'Por revisar'], [...xs].sort((a, b) => a.e.nombre.localeCompare(b.e.nombre, 'es')).map(x => [esc(x.e.nombre), esc(x.e.grupo), pc(x.e.avance), x.ult ?? '—', x.prom ?? '—', x.por ? esc(x.por.t) : '']))}${hojaPie()}`, 'inf');
}
function informeAlumno(e, cc, c, ns, media, temas, metas, pr) {
  const b = temas.filter(t => t.n >= 2 && t.ok / t.n >= .7).slice(-3).reverse(), m = temas.filter(t => t.ok / t.n < .6).slice(0, 3);
  imprime(`${hojaCab(esc(e.nombre), `${esc(cc.nombre)} · ${esc(e.grupo)}`)}${filasP(['Avance en lecciones', 'Promedio en simulacros', 'Tiempo en 28 días', 'Última vez'], [[`${e.hechas} de ${e.total} (${pc(e.avance)})`, pr ?? '—', `${e.min} min`, ultima(e)]])}<p class="nota">El avance de su grupo es ${pc(c.prom)}. Las notas van de 0 a 100 y son el porcentaje de aciertos: no son un puntaje del examen real.</p>${ns.length ? `<h2>Simulacros</h2>${filasP(['Simulacro', 'Fecha', 'Nota', 'Promedio'], ns.map(x => [esc(x.s.titulo), hora(x.s.cierra), x.nota, media(x.s)]))}` : ''}${b.length ? `<h2>Lo que mejor le sale</h2><p>${b.map(t => `${esc(mundoN(t.m))} (${t.ok} de ${t.n})`).join(', ')}.</p>` : ''}${m.length ? `<h2>Para reforzar</h2><p>${m.map(t => `${esc(mundoN(t.m))} (${t.ok} de ${t.n})`).join(', ')}.</p>` : ''}${metas.length ? `<h2>Metas</h2>${filasP(['Meta', 'Hasta', 'Lleva'], metas.map(({ m: x, n }) => [esc(x.titulo), fecha(x.hasta), `${n} de ${x.lecciones.length}`]))}` : ''}<h2>Compromisos</h2><p class="raya"></p><p class="raya"></p><p class="firmas"><span>Docente</span><span>Familia</span><span>Estudiante</span></p>${hojaPie()}`, 'inf');
}
function informeSim(s, r) {
  imprime(`${hojaCab(esc(s.titulo), `${esc(cNombre(s.componente))} · ${r.entregaron} de ${r.n} lo presentaron · promedio ${r.nota}`)}<h2>Por tema</h2>${filasP(['Tema', 'Preguntas', 'Aciertos'], r.mundos.map(m => [esc(mundoN(m.m)), m.n, pc(m.acierto)]))}<h2>Preguntas más difíciles</h2>${filasP(['', 'Pregunta', 'Aciertos', 'La que más confundió'], [...r.preguntas].sort((a, b) => a.acierto - b.acierto).slice(0, 6).map(q => [q.i + 1, mate(q.p.q), pc(q.acierto), q.trampa == null ? '' : `${LET[q.trampa]}. ${mate(q.p.o[q.trampa])}`]))}<h2>Estudiantes</h2>${filasP(['Nombre', 'Grupo', 'Nota'], [...r.filas].sort((a, b) => a.e.nombre.localeCompare(b.e.nombre, 'es')).map(f => [esc(f.e.nombre), esc(f.e.grupo), f.nota ?? 'Falta']))}${hojaPie()}`, 'inf');
}
function cuadernillo(s, d) {
  let ult = null;
  imprime(`${hojaCab(esc(s.titulo), `${esc(cNombre(s.componente))} · ${s.minutos} minutos`)}<p class="datos"><span>Nombre</span><span>Grupo</span><span>Fecha</span></p><ol class="cua">${d.preguntas.map(p => { const t = p.d != null && p.d !== ult ? d.textos[p.d] : null; ult = p.d; return `<li>${t ? `<section><h3>${esc(t.title)}</h3>${t.paras.map(x => `<p>${mate(x)}</p>`).join('')}</section>` : ''}<p>${mate(p.q)}</p><ol type="A">${p.o.map(o => `<li>${mate(o)}</li>`).join('')}</ol></li>`; }).join('')}</ol><section class="clave"><h2>Clave para el docente</h2><p>${d.preguntas.map((p, i) => `${i + 1}. ${LET[p.r]}`).join(' &nbsp; ')}</p></section>`, 'inf');
}
