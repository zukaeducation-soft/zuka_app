// Rutas sugeridas de aprendizaje (spec 2026-12-04-rutas-aprendizaje, pruebas tests/rutas.test.js). El orden sale de los
// planes de estudio de la UdeA y la Nacional: Fundamentos (Aritmética → Álgebra → Trigonometría) y, después, el ciclo básico
// de Ingeniería o el de Ciencias exactas. Va en el Inicio del estudiante, después de «Cursos».

// Lo que pide cada curso antes (los planes reales). Un previo que aún no está en la app no cierra el paso.
const RUTA_PREVIOS = {
  aritmetica: [], algebra: ['aritmetica'], trig: ['algebra'],
  calc: ['algebra', 'trig'], geo: ['algebra', 'trig'], euc: ['algebra'],
  fis: ['calc'], int: ['calc'], lin: ['geo'],
};
// Por qué va ahí: una frase para la tarjeta.
const RUTA_POR = {
  aritmetica: 'Fracciones, signos, potencias y porcentajes sin dudar.',
  algebra: 'Ecuaciones, funciones y factorización: el idioma de todo lo que sigue.',
  trig: 'Ángulos, razones y ondas; el cálculo y los vectores los usan todo el tiempo.',
  calc: 'Límites y derivadas: cómo cambia algo y dónde es máximo.',
  geo: 'Vectores, rectas, planos y cónicas: la geometría hecha con álgebra.',
  euc: 'Demostrar con figuras: congruencia, semejanza y círculos.',
  fis: 'Movimiento, fuerzas y energía con derivadas y vectores.',
  int: 'Áreas, volúmenes y acumulación: el camino de vuelta de la derivada.',
  lin: 'Matrices, sistemas y espacios vectoriales.',
};
const RUTAS = [
  { id: 'fundamentos', name: 'Fundamentos', para: 'Para llegar firme a la universidad o repasar lo básico.',
    etapas: [{ t: 'Paso 1', cursos: ['aritmetica'] }, { t: 'Paso 2', cursos: ['algebra'] }, { t: 'Paso 3', cursos: ['trig'] }] },
  { id: 'ingenieria', name: 'Ingeniería', para: 'El ciclo básico de cualquier ingeniería, después de Fundamentos.',
    etapas: [{ t: 'Semestre 1', cursos: ['calc', 'geo'] }, { t: 'Semestre 2', cursos: ['int', 'lin', 'fis'] }] },
  { id: 'ciencias', name: 'Ciencias exactas', para: 'Matemáticas, Física y licenciaturas, después de Fundamentos.',
    etapas: [{ t: 'Semestre 1', cursos: ['euc', 'calc'] }, { t: 'Semestre 2', cursos: ['geo', 'int', 'fis'] }, { t: 'Semestre 3', cursos: ['lin'] }] },
];
const RUTA_LISTO = 0.8;   // con el 80 % de las lecciones, el curso cuenta como visto

// Estado de una ruta. o = { cursos: { id: curso publicado }, done, se: [ids marcados «Ya lo sé»] }. Pura.
// → { cursos: [{ id, etapa, estado: 'listo'|'ahora'|'luego'|'pronto', p, faltan }], toca, fin, p }
function rutaEstado(ruta, o) {
  const done = o.done || {}, se = o.se || [], cursos = o.cursos || {};
  const avance = id => { const c = cursos[id]; if (!c) return 0; const ls = c.units.flatMap(u => u.lessons); return ls.length ? ls.filter(l => done[l.id]).length / ls.length : 0; };
  const listo = id => se.includes(id) || avance(id) >= RUTA_LISTO;
  const xs = ruta.etapas.flatMap((e, etapa) => e.cursos.map(id => {
    const faltan = (RUTA_PREVIOS[id] || []).filter(p => cursos[p] && !listo(p));
    const estado = !cursos[id] ? 'pronto' : listo(id) ? 'listo' : faltan.length ? 'luego' : 'ahora';
    return { id, etapa, estado, p: avance(id), se: se.includes(id), faltan };
  }));
  const hay = xs.filter(x => x.estado !== 'pronto');
  const toca = xs.find(x => x.estado === 'ahora')?.id || null;
  return { cursos: xs, toca, fin: hay.length > 0 && hay.every(x => x.estado === 'listo'), p: hay.length ? hay.reduce((t, x) => t + (x.estado === 'listo' ? 1 : Math.min(x.p, 1)), 0) / hay.length : 0 };
}

// ---- Inicio ----
const rutaCursos = () => Object.fromEntries(cursosVisibles().map(c => [c.id, c]));
const rutasVisibles = () => { const cs = rutaCursos(); return RUTAS.filter(r => r.etapas.some(e => e.cursos.some(id => cs[id]))); };
const rutaNombre = id => (COURSES.find(c => c.id === id) || { name: id }).name;
// La ruta que se muestra: la elegida o, si no hay, Ingeniería cuando Fundamentos ya está hecho.
function rutaActual() {
  const rs = rutasVisibles(), r = rs.find(x => x.id === S.ruta);
  if (r) return r;
  const f = rs.find(x => x.id === 'fundamentos');
  return f && rutaEstado(f, { cursos: rutaCursos(), done: S.done, se: S.rutaSe }).fin ? rs.find(x => x.id === 'ingenieria') || rs[0] : rs[0];
}
function rutasHTML() {
  const rs = rutasVisibles(); if (!rs.length) return '';
  return `<section class="hm-rutas" aria-labelledby="hm-rutas-t"><div class="hm-fila"><h2 class="home-h2" id="hm-rutas-t">Rutas sugeridas</h2>
    <div class="hm-filtros" role="group" aria-label="Elegir ruta">${rs.map(r => `<button type="button" data-ruta="${r.id}">${esc(r.name)}</button>`).join('')}</div></div>
    <p class="hm-sr rt-aviso" role="status"></p><div class="rt-cuerpo"></div></section>`;
}
function rutaPinta(raiz, foco) {
  const r = rutaActual(), cs = rutaCursos(), e = rutaEstado(r, { cursos: cs, done: S.done, se: S.rutaSe }), cuerpo = $('.rt-cuerpo', raiz);
  raiz.querySelectorAll('[data-ruta]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ruta === r.id));
  const dice = x => (x.estado === 'listo' ? (x.se ? 'Ya lo sabes' : 'Listo') : x.estado === 'ahora' ? (x.id === e.toca ? 'Te toca' : 'Puedes empezar') : x.estado === 'luego' ? `Después de ${x.faltan.map(rutaNombre).join(' y ')}` : 'Muy pronto');
  const tarjeta = x => {
    const c = cs[x.id] || COURSES.find(y => y.id === x.id) || { id: x.id, name: x.id, color: 'var(--mute)', tagline: '' };
    return `<li class="rt-c ${x.estado}${x.id === e.toca ? ' toca' : ''}" style="--c:${c.color}">
      <button type="button" class="rt-abre"${cs[x.id] ? ` data-open="${x.id}"` : ' aria-disabled="true"'}>${courseArt(c, 'lg')}
        <span class="rt-txt"><b>${esc(c.name)}</b><small>${esc(RUTA_POR[x.id] || c.tagline || '')}</small>
        <span class="rt-est">${x.estado === 'listo' ? ICON.check : ''}${esc(dice(x))}${x.p > 0 && x.estado !== 'pronto' ? ` · ${Math.round(x.p * 100)} %` : ''}</span>
        ${x.p > 0 ? `<span class="mini-bar" aria-hidden="true"><i style="width:${Math.min(1, x.p) * 100}%"></i></span>` : ''}</span></button>
      ${x.se ? `<button type="button" class="rt-deshace" data-nose="${x.id}">Deshacer «Ya lo sé»</button>` : ''}</li>`;
  };
  const antes = !e.toca && !e.fin ? e.cursos.find(x => x.estado === 'luego') : null;
  const t = e.toca && cs[e.toca];
  cuerpo.innerHTML = `<p class="rt-para">${esc(r.para)}<span class="rt-av"> · ${Math.round(e.p * 100)} % de la ruta</span></p>
    <ol class="rt-etapas">${r.etapas.map((et, i) => `<li class="rt-etapa"><span class="rt-et">${esc(et.t)}</span><ul class="rt-cursos">${e.cursos.filter(x => x.etapa === i).map(tarjeta).join('')}</ul></li>`).join('')}</ol>
    ${t ? `<div class="rt-toca" style="--c:${t.color}"><p>Te toca: <b>${esc(t.name)}</b></p><button class="btn" type="button" data-open="${t.id}">${(e.cursos.find(x => x.id === t.id).p > 0) ? 'Seguir' : 'Empezar'} ${ICON.right}</button><button class="btn ghost" type="button" data-se="${t.id}">Ya lo sé</button></div>`
    : e.fin ? '<div class="rt-toca"><p><b>¡Ruta completa!</b> Mira la siguiente o repasa en el gimnasio.</p></div>'
    : antes ? `<div class="rt-toca"><p>Antes de esta ruta: <b>${esc(antes.faltan.map(rutaNombre).join(' y '))}</b>. Hazlos en Fundamentos o marca «Ya lo sé» allá.</p><button class="btn ghost" type="button" data-ruta="fundamentos">Ver Fundamentos</button></div>` : ''}`;
  cuerpo.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openCourse(b.dataset.open));
  const cambia = () => { save(); if (typeof estadoPronto === 'function') estadoPronto(); };
  cuerpo.querySelectorAll('[data-se]').forEach(b => b.onclick = () => { S.rutaSe = [...new Set([...(S.rutaSe || []), b.dataset.se])]; cambia(); rutaPinta(raiz, true); });
  cuerpo.querySelectorAll('[data-nose]').forEach(b => b.onclick = () => { S.rutaSe = (S.rutaSe || []).filter(id => id !== b.dataset.nose); cambia(); rutaPinta(raiz, true); });
  cuerpo.querySelectorAll('[data-ruta]').forEach(b => b.onclick = () => { S.ruta = b.dataset.ruta; cambia(); rutaPinta(raiz, 'pestaña'); });
  // Un aviso corto para el lector de pantalla y el foco en un lugar estable (el cuerpo se rehace entero).
  if (foco) {
    $('.rt-aviso', raiz).textContent = `Ruta ${r.name}. ${t ? `Te toca ${t.name}.` : e.fin ? 'Ruta completa.' : ''}`;
    (foco === 'pestaña' ? raiz.querySelector(`.hm-fila [data-ruta="${r.id}"]`) : cuerpo.querySelector('.rt-toca .btn')) ?.focus({ preventScroll: true });
  }
}
function rutasBind(view) {
  const raiz = $('.hm-rutas', view); if (!raiz) return;
  raiz.querySelectorAll('.hm-fila [data-ruta]').forEach(b => b.onclick = () => { S.ruta = b.dataset.ruta; save(); if (typeof estadoPronto === 'function') estadoPronto(); rutaPinta(raiz, 'pestaña'); });
  rutaPinta(raiz);
}
