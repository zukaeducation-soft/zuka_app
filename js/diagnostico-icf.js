// Diagnóstico de entrada del Preicfes (spec 2026-12-03-diagnostico-preicfes). Cinco secciones, una por prueba, adaptativas en dos
// etapas: 6 preguntas enrutadoras de dificultad media y, según los aciertos, 6 del módulo básico o del avanzado. Se califica con un
// modelo de Rasch (EAP) y sale el nivel de desempeño, las competencias, el ritmo, la confiabilidad, la ruta y un plan semanal. El
// resumen va a la base (diagnostico_guardar) para que lo vean el docente y el gestor. Va después de simulacros-icf.js (usa
// SIM_PRUEBAS, SIM_L, simMate, simTextoIcf, simGlobal y C_PREICFES); los bancos van en js/diagnostico-icf-<prueba>.js.
const PI_DIAG = {};
// diagP(módulo, nivel, competencia, mundo, enunciado, [correcta, …distractores], explicación, texto, [trampa de cada distractor])
const diagP = (mod, nivel, comp, m, q, o, e, d, t) => ({ mod, nivel, comp, m, q, o, e, d: d ?? null, t: t || [] });

const DIAG_COMP = {
  matematicas: { interpretacion: 'Interpretación y representación', formulacion: 'Formulación y ejecución', argumentacion: 'Argumentación' },
  lectura: { local: 'Contenidos locales', global: 'Sentido global', evaluar: 'Reflexionar y evaluar' },
  sociales: { pensamiento: 'Pensamiento social', perspectivas: 'Análisis de perspectivas', sistemico: 'Pensamiento sistémico' },
  ciencias: { uso: 'Uso del conocimiento', explicacion: 'Explicación de fenómenos', indagacion: 'Indagación' },
  ingles: { lexico: 'Léxico: avisos y vocabulario', comunicacion: 'Comunicación: diálogos y gramática', lectura: 'Lectura de textos' },
};
// Qué hace quien está en cada nivel (resumen de los niveles de desempeño del examen).
const DIAG_DESC = {
  matematicas: ['', 'Lees datos explícitos de tablas y gráficas sencillas y haces operaciones directas.', 'Comparas datos de varias fuentes y resuelves problemas de un paso con proporciones, porcentajes y promedios.', 'Resuelves problemas de varios pasos, modelas con funciones y validas procedimientos.', 'Resuelves problemas no rutinarios, generalizas y justificas o refutas con argumentos.'],
  lectura: ['', 'Encuentras información explícita y entiendes frases sueltas.', 'Relacionas partes del texto, reconoces la idea principal y las voces.', 'Infieres la intención y los supuestos y relacionas la tesis con sus argumentos.', 'Evalúas la validez de argumentos, contrastas perspectivas y lees textos filosóficos.'],
  sociales: ['', 'Reconoces derechos, deberes y funciones básicas del Estado.', 'Eliges el mecanismo adecuado y reconoces actores e intereses evidentes.', 'Analizas perspectivas y fuentes, y relacionas las dimensiones de un problema.', 'Evalúas supuestos y consecuencias no evidentes de una decisión y contrastas modelos.'],
  ciencias: ['', 'Reconoces conceptos y lees datos explícitos.', 'Relacionas variables y explicas fenómenos cotidianos con modelos básicos.', 'Sacas conclusiones de datos y usas modelos para explicar y predecir.', 'Integras conceptos, evalúas diseños y conclusiones y predices en situaciones nuevas.'],
  ingles: ['', 'Reconoces avisos y palabras muy frecuentes (Pre A1).', 'Entiendes frases y diálogos cortos de la vida diaria (A1).', 'Entiendes mensajes cortos y la gramática básica en contexto (A2).', 'Entiendes textos largos, la idea del autor y lo que no se dice (B1 o más).'],
};
const DIAG_RUTA = {
  bases: ['Bases', 'Primero los mundos de base, luego el núcleo en orden.'],
  nucleo: ['Núcleo', 'El núcleo del componente en orden, empezando por lo que fallaste.'],
  mixta: ['Núcleo y profundización', 'Lo que fallaste, el resto del núcleo y luego lo avanzado.'],
  profundiza: ['Profundización', 'Mundos avanzados, retos de Élite y simulacros.'],
};
const DIAG_RITMO = {
  agil: ['Ágil y preciso', 'Trabajas rápido y bien. Súbele la exigencia: retos de Élite y simulacros con reloj.'],
  pausado: ['Preciso pero pausado', 'Sabes, pero te tomas tiempo. Practica con reloj para llegar a todas las preguntas.'],
  impulsivo: ['Rápido pero impreciso', 'Respondes antes de terminar de leer. Subraya lo que piden y descarta opciones.'],
  bases: ['Necesita bases', 'Las preguntas te cuestan y te toman tiempo: la ruta empieza por las bases.'],
  equilibrado: ['A buen ritmo', 'Tu tiempo por pregunta está en lo esperado para el examen.'],
};
// Mundos de base y avanzados por componente (metodología del kit impreso); los demás del temario son el núcleo.
const DIAG_TIPO = (() => {
  const base = ['icf-ma-base', 'icf-lc-bases', 'icf-sc-bases', 'icf-cn-medir', 'icf-cn-particulas', 'icf-en-base'];
  const ava = ['icf-ma-dispersion', 'icf-ma-curvas', 'icf-ma-espacio', 'icf-ma-numeros', 'icf-lc-filosofico', 'icf-lc-comparar', 'icf-sc-fuentes', 'icf-sc-sistemico', 'icf-cn-ondas', 'icf-cn-electrico', 'icf-cn-cts', 'icf-en-largo', 'icf-en-inferencia'];
  return Object.assign(w => (base.includes(w) ? 'base' : ava.includes(w) ? 'avanzado' : 'nucleo'), { base, ava });
})();

// ---------------------------------------------------------------- lógica pura (se prueba en Node)
const diagEtapa2 = aciertos => (aciertos >= 4 ? 'a' : 'b');
const DIAG_B = [0, -1.5, -0.5, 0.5, 1.5], DIAG_A = 1.4;   // dificultad por nivel y discriminación común
// Habilidad con estimación EAP (previa normal estándar) sobre una rejilla: rs = [{ nivel, ok }].
function diagTheta(rs) {
  let s0 = 0, s1 = 0, s2 = 0;
  for (let k = 0; k <= 160; k++) {
    const t = -4 + k * 0.05;
    let l = Math.exp(-t * t / 2);
    for (const r of rs) { const p = 1 / (1 + Math.exp(-DIAG_A * (t - DIAG_B[r.nivel]))); l *= r.ok ? p : 1 - p; }
    s0 += l; s1 += l * t; s2 += l * t * t;
  }
  const theta = s1 / s0;
  return { theta, se: Math.sqrt(Math.max(0, s2 / s0 - theta * theta)) };
}
const diagPuntaje = th => Math.max(0, Math.min(100, Math.round(50 + 16 * th)));
// Niveles: la escala de Saber 11 que comparten la app y el portal (js/saber11.js; en Inglés, Pre A1, A1, A2 y B1).
function diagNivel(pr, p) { const s = saberNivel(pr, p); return { n: s.n, t: s.t }; }
const diagGlobal = p => simGlobal(p);
// Muy rápida: menos de 6 s (12 con texto) en una pregunta respondida. Con 4 o más, o la misma letra 8 veces, no es confiable.
function diagConfiable(items, resp, tiempos) {
  const rapidas = items.filter((it, i) => resp[i] >= 0 && resp[i] < 4 && tiempos[i] < (it.d ? 12 : 6)).length;
  const letras = [0, 1, 2, 3].map(j => resp.filter(o => o === j).length), misma = Math.max(...letras);
  const ok = rapidas < 4 && misma < 8;
  return { ok, rapidas, misma, motivo: ok ? '' : rapidas >= 4 ? `${rapidas} respuestas en muy pocos segundos` : `la misma letra en ${misma} preguntas` };
}
const diagMediana = l => { const s = [...l].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Ritmo: tiempo mediano frente al esperado (90 s; 150 con texto) y precisión (puntaje de 51 o más).
function diagRitmo(items, tiempos, puntaje) {
  const esp = diagMediana(items.map(it => (it.d ? 150 : 90))), r = diagMediana(tiempos) / esp, preciso = puntaje >= 51;
  const id = preciso ? (r < 0.6 ? 'agil' : r > 1.3 ? 'pausado' : 'equilibrado') : r < 0.6 ? 'impulsivo' : r > 1.3 ? 'bases' : 'equilibrado';
  return { id, t: DIAG_RITMO[id][0], consejo: DIAG_RITMO[id][1], razon: r };
}
// Ruta de una prueba: orden de los mundos según el nivel y lo fallado (fallos: { mundo: errores }), solo mundos del curso y sin
// las lecciones hechas.
function diagRuta(pr, nivel, fallos, units, done) {
  // Los mundos del curso ya van en el orden del temario (preicfes.js los ordena con PI_TEMARIO).
  const orden = [...new Set(units.filter(u => u.block === pr || u.block == null).map(u => u.world))];
  const de = t => orden.filter(w => DIAG_TIPO(w) === t), fall = w => fallos[w] || 0;
  const primeroFallos = l => [...l].sort((a, b) => fall(b) - fall(a) || orden.indexOf(a) - orden.indexOf(b));
  const conFallo = l => l.filter(w => fall(w)), sinFallo = l => l.filter(w => !fall(w));
  let tipo, mundos;
  if (nivel <= 1) { tipo = 'bases'; mundos = [...de('base'), ...de('nucleo'), ...de('avanzado')]; }
  else if (nivel === 2) { tipo = 'nucleo'; mundos = [...conFallo(de('base')), ...primeroFallos(de('nucleo')), ...de('avanzado')]; }
  else if (nivel === 3) { tipo = 'mixta'; mundos = [...primeroFallos(conFallo([...de('nucleo'), ...de('avanzado')])), ...sinFallo(de('nucleo')), ...sinFallo(de('avanzado'))]; }
  else { tipo = 'profundiza'; mundos = [...primeroFallos(conFallo(de('avanzado'))), ...sinFallo(de('avanzado')), ...primeroFallos(conFallo(de('nucleo'))), ...sinFallo(de('nucleo'))]; }
  const lecciones = mundos.flatMap(w => units.find(u => u.world === w).lessons.filter(l => !done[l.id]).map(l => ({ id: l.id, title: l.title, pr, world: w })));
  return { tipo, mundos, lecciones };
}
// Semanas hasta el examen (día 10 del mes elegido); las dos últimas son de repaso y simulacros si hay 6 o más.
function diagSemanas(mes, hoy = new Date()) {
  const total = mes ? Math.max(2, Math.floor((Date.parse(`${mes}-10T12:00:00Z`) - hoy.getTime()) / (7 * 864e5))) : 24;
  const repaso = total >= 6 ? 2 : 0;
  return { total, estudio: Math.max(2, total - repaso), repaso };
}
const DIAG_HORAS = [2, 4, 6, 8];
// Plan semanal: reparto ponderado (cada prueba avanza en su orden según su peso) hasta llenar la capacidad.
function diagPlan(rutas, { horas, semanas }) {
  const porSemana = 2 * horas, cap = porSemana * semanas, cola = Object.entries(rutas).map(([pr, r]) => ({ pr, peso: r.peso, l: [...r.lecciones], c: 0 }));
  const total = cola.reduce((t, x) => t + x.l.length, 0), orden = [];
  while (orden.length < Math.min(cap, total)) {
    const vivas = cola.filter(x => x.l.length), suma = vivas.reduce((t, x) => t + x.peso, 0);
    vivas.forEach(x => { x.c += x.peso; });
    const x = vivas.reduce((a, b) => (b.c > a.c ? b : a));
    x.c -= suma; orden.push(x.l.shift());
  }
  const sem = [];
  for (let i = 0; i < orden.length; i += porSemana) sem.push({ n: sem.length + 1, lecciones: orden.slice(i, i + porSemana) });
  return { porSemana, semanas: sem, fuera: total - orden.length, total };
}
// Peso de una prueba en el plan: su peso en el examen (3 o 1) por la distancia a la meta (60 por prueba, o la de su meta global).
const diagPeso = (pr, puntaje, meta) => (pr === 'ingles' ? 1 : 3) * Math.max(0.5, ((meta ? Math.min(95, meta / 5) : 60) - puntaje) / 10 + 1);
// Barajar sin azar: la correcta cae en la letra del patrón; cada trampa viaja con su opción (tr[j] es la de la opción j).
const DIAG_PATRON = { e: [2, 0, 3, 1, 1, 3], b: [0, 2, 3, 1, 2, 0], a: [3, 1, 0, 2, 0, 1] };
const DIAG_ORDEN = [[1, 2, 3], [2, 3, 1], [3, 1, 2]];
function diagPrep(pr) {
  const B = PI_DIAG[pr], out = { textos: B.textos };
  for (const mod of ['e', 'b', 'a']) out[mod] = B.items.filter(x => x.mod === mod).map((it, i) => {
    const r = DIAG_PATRON[mod][i], dis = DIAG_ORDEN[i % 3].map(k => k), o = [], tr = [];
    let k = 0;
    for (let j = 0; j < 4; j++) { if (j === r) { o.push(it.o[0]); tr.push(null); } else { const d = dis[k++]; o.push(it.o[d]); tr.push(it.t[d - 1]); } }
    return { ...it, o, r, tr };
  });
  return out;
}
// Calificación de una sección: items y respuestas en el orden en que salieron (4 = «No lo sé»).
function diagCalifica(pr, items, resp, tiempos) {
  const rs = items.map((it, i) => ({ nivel: it.nivel, ok: resp[i] === it.r })), { theta, se } = diagTheta(rs);
  const puntaje = diagPuntaje(theta), nv = diagNivel(pr, puntaje), comp = {}, fallos = {};
  items.forEach((it, i) => { (comp[it.comp] ||= [0, 0])[1]++; if (rs[i].ok) comp[it.comp][0]++; else fallos[it.m] = (fallos[it.m] || 0) + 1; });
  const cf = diagConfiable(items, resp, tiempos), rt = diagRitmo(items, tiempos, puntaje);
  return { puntaje, lo: diagPuntaje(theta - se), hi: diagPuntaje(theta + se), theta: +theta.toFixed(3), se: +se.toFixed(3), nivel: nv.n, etiqueta: nv.t, aciertos: rs.filter(r => r.ok).length, nosabe: resp.filter(o => o === 4).length, comp, fallos, confiable: cf.ok, motivo: cf.motivo, ritmo: rt.id, mod: items[6]?.mod || 'e' };
}
// Resumen que ve el docente (sin respuestas).
function diagResumen(D) {
  const pruebas = {};
  for (const [pr] of SIM_PRUEBAS) { const x = D.pruebas?.[pr]; if (x?.estado !== 'hecha') continue; const r = x.res; pruebas[pr] = { puntaje: r.puntaje, lo: r.lo, hi: r.hi, nivel: r.nivel, etiqueta: r.etiqueta, ritmo: r.ritmo, confiable: r.confiable, comp: r.comp, fallos: Object.keys(r.fallos || {}).length ? r.fallos : r.fallos, ruta: r.ruta, mod: r.mod, at: x.at }; }
  const nt = Object.fromEntries(SIM_PRUEBAS.map(([k]) => [k, pruebas[k]?.puntaje ?? null]));
  return { v: 1, perfil: D.perfil || {}, pruebas, global: diagGlobal(nt) };
}

// ---------------------------------------------------------------- estado y pantallas
const diagD = () => (S.diagIcf ||= { pruebas: {} });
// Huella del banco de una prueba: si cambian sus preguntas, un intento a medias empieza de nuevo y la revisión vieja no se mezcla.
const diagHash = t => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const diagHuella = pr => diagHash(JSON.stringify(PI_DIAG[pr].items.map(x => [x.mod, x.q, x.o])));
const diagNom = pr => SIM_PRUEBAS.find(x => x[0] === pr)[1];
const diagHechas = () => SIM_PRUEBAS.filter(([k]) => diagD().pruebas[k]?.estado === 'hecha').map(([k]) => k);
const diagUnits = pr => C_PREICFES().units.filter(u => u.block === pr);
const DIAG_REPITE = 30 * 864e5;
function diagRutas() {
  const D = diagD(), meta = D.perfil?.meta || 0, out = {};
  for (const pr of diagHechas()) {
    const r = D.pruebas[pr].res, ru = diagRuta(pr, r.nivel, r.fallos, diagUnits(pr), S.done || {});
    out[pr] = { ...ru, peso: diagPeso(pr, r.puntaje, meta) };
  }
  return out;
}
function diagPlanActual() {
  const D = diagD(), s = diagSemanas(D.perfil?.examen || '');
  return { ...diagPlan(diagRutas(), { horas: D.perfil?.horas || 4, semanas: s.estudio }), sem: s };
}
const diagSigue = () => diagPlanActual().semanas[0]?.lecciones[0] || null;
// Las gráficas del portal (inst_saber: radar, evolución, niveles) leen S.simIcf['icf-diag'] con el formato de los simulacros:
// el primer intento queda como punto de partida, el último y el mejor se actualizan.
const DIAG_PANEL = 'icf-diag';
function diagAlPanel(pr, pct) {
  const r = ((S.simIcf ||= {})[DIAG_PANEL] ||= {}), at = Date.now(), antes = r[pr]?.first || r[pr]?.last;
  r[pr] = { best: Math.max(r[pr]?.best ?? 0, pct), first: antes ? { pct: antes.pct, at: antes.at } : { pct, at }, last: { pct, at } };
}
// Guarda el resumen en la base para el portal (si el estudiante tiene cuenta). No bloquea.
// Si no se pudo (sin red, o antes de entrar con el código del colegio), queda pendiente y se intenta al volver al curso.
function diagSube() {
  if (typeof Cuenta === 'undefined' || !Cuenta.user || !Cuenta.sb) return;
  const D = diagD(), p = diagResumen(D), h = `${Cuenta.user.id}:${diagHash(JSON.stringify(p))}`;
  if (D.subido === h || !Object.keys(p.pruebas).length) return;
  // n = instituciones donde quedó: con 0 (aún no entra con el código del colegio) sigue pendiente y se reintenta.
  Cuenta.sb.rpc('diagnostico_guardar', { p }).then(({ data, error }) => { if (error) return console.warn('diagnóstico', error.message); if (data?.n > 0) { D.subido = h; save(); } }, () => {});
}

function diagIcfHTML(c) {
  if (c.id !== 'preicfes') return '';
  const D = diagD(), h = diagHechas(), cur = SIM_PRUEBAS.find(([k]) => D.curso?.[k]);
  const chips = SIM_PRUEBAS.map(([k, nom]) => { const x = D.pruebas[k], c = D.curso?.[k]; return `<button type="button" class="dg-chip${c ? ' cur' : x?.estado === 'hecha' ? ' ok' : ''}" data-diag="${k}"><span>${esc(nom)}</span><small>${c ? 'Seguir' : x?.estado === 'hecha' ? esc(x.res.etiqueta) : '12 preguntas'}</small></button>`; }).join('');
  if (h.length === 5) {
    const R = diagResumen(D), sig = diagSigue();
    return `<section class="dg-card listo" aria-label="Diagnóstico de entrada"><header><div><p class="eyebrow">Diagnóstico de entrada</p><h2>Tu punto de partida</h2></div><b class="dg-gl">${R.global}<small>de 500, estimado</small></b></header>
      <div class="dg-niv">${SIM_PRUEBAS.map(([k, nom]) => { const p = R.pruebas[k]; return `<button type="button" data-diag="${k}"><span>${esc(nom)}</span><i class="dg-bar n${p.nivel}"><s style="width:${p.puntaje}%"></s></i><b>${esc(p.etiqueta)}</b></button>`; }).join('')}</div>
      <div class="dg-acc">${sig ? `<button class="btn main" type="button" data-diag-sigue>Seguir mi ruta: ${esc(sig.title)}</button>` : ''}<button class="btn ghost" type="button" data-diag-inf>Ver informe y plan</button></div></section>`;
  }
  return `<section class="dg-card" aria-label="Diagnóstico de entrada"><header><div><p class="eyebrow">Diagnóstico de entrada</p><h2>${h.length ? `Llevas ${h.length} de 5 secciones` : 'Empieza por saber dónde estás'}</h2></div></header>
    <p class="dg-p">Cinco secciones de 12 preguntas, sin reloj. Las preguntas se ajustan a cómo vas respondiendo. Al final sabrás tu nivel en cada prueba y tendrás una ruta y un plan semanal hechos para ti${typeof Cuenta !== 'undefined' && Cuenta.inst?.nombres?.length ? '; tu docente también los verá' : ''}.</p>
    <div class="dg-chips">${chips}</div>
    <div class="dg-acc"><button class="btn main" type="button" data-diag-go>${cur ? `Seguir con ${esc(cur[1])}` : h.length ? 'Siguiente sección' : 'Empezar el diagnóstico'}</button>${h.length ? '<button class="btn ghost" type="button" data-diag-inf>Ver lo que llevo</button>' : ''}</div></section>`;
}
// Mientras falte alguna sección, también se ofrece en Inicio a quien tiene el curso (el botón abre el curso: simIcfBind).
function diagIcfInicioHTML() {
  if (!C_PREICFES() || !(typeof Cuenta !== 'undefined' && (Cuenta.accesos || []).some(a => a.curso === 'preicfes'))) return '';
  const n = diagHechas().length;
  if (n === SIM_PRUEBAS.length) return '';
  return `<section class="diag diag-aviso"><div><b>Diagnóstico de entrada del Preicfes</b><small>${n ? `Llevas ${n} de 5 secciones` : 'Conoce tu nivel real y recibe tu ruta'}</small></div><button class="btn main sm" type="button" data-diag-abre>${n ? 'Seguir' : 'Empezar'}</button></section>`;
}
function diagIcfBind(root) {
  if (!root.querySelector('.dg-card')) return;
  const D = diagD();
  root.querySelectorAll('[data-diag]').forEach(b => { b.onclick = () => diagAbre(b.dataset.diag); });
  const go = root.querySelector('[data-diag-go]');
  if (go) go.onclick = () => { const cur = SIM_PRUEBAS.find(([k]) => D.curso?.[k]), sig = SIM_PRUEBAS.find(([k]) => D.pruebas[k]?.estado !== 'hecha'); diagAbre((cur || sig)[0]); };
  const inf = root.querySelector('[data-diag-inf]'); if (inf) inf.onclick = () => diagInforme();
  const sg = root.querySelector('[data-diag-sigue]'); if (sg) sg.onclick = () => { const l = diagSigue(), f = l && findLesson(l.id); if (f) startLesson(f.c, f.l); };
  diagSube(); diagIcfInvita();
}
// La primera vez que entra al Preicfes sin haber hecho nada, se le invita al diagnóstico.
function diagIcfInvita() {
  const D = diagD(), c = C_PREICFES();
  if (D.invitado || diagHechas().length || Object.keys(D.curso || {}).length || !c || c.units.some(u => u.lessons.some(l => S.done?.[l.id]))) return;
  D.invitado = true; save();
  openSheet(`<div class="ls exam-sheet"><p class="eyebrow">Bienvenido al Preicfes</p><h3>Primero, tu diagnóstico</h3><p>No todos llegan con la misma base. Con 60 preguntas (12 por prueba) sabremos tu nivel real en Lectura, Matemáticas, Sociales, Ciencias e Inglés, y armaremos tu ruta y tu plan de estudio.</p>
    <ul class="exam-rules"><li>Sin reloj ni nota: es para conocerte.</li><li>Cada sección se presenta aparte, cuando quieras, y se puede dejar a medias.</li><li>Si no sabes una, marca «No lo sé todavía»: adivinar daña el diagnóstico.</li></ul>
    <button class="btn main" type="button" data-go>Empezar ahora</button><button class="btn ghost" type="button" data-luego>Más tarde</button></div>`, sh => {
    sh.querySelector('[data-go]').onclick = () => { closeSheet(false); diagAbre(SIM_PRUEBAS[0][0]); };
    sh.querySelector('[data-luego]').onclick = () => closeSheet();
  });
}

// Antes de la primera sección: cuatro datos para el plan.
function diagMeses(hoy = new Date()) {
  const M = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() + 1 + i, 1)); return [`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`, `${M[d.getUTCMonth()]} de ${d.getUTCFullYear()}`]; });
}
function diagPerfil(sigue) {
  const D = diagD(), p = { grado: '11', examen: '', horas: 4, meta: 0, ...(D.perfil || {}) };
  const fila = (k, l) => `<div class="dg-op" role="radiogroup" aria-labelledby="dg-l-${k}" data-k="${k}">${l.map(([v, t]) => `<button type="button" role="radio" aria-checked="${String(p[k]) === String(v)}" data-v="${v}">${esc(t)}</button>`).join('')}</div>`;
  openSheet(`<div class="ls exam-sheet dg-perfil"><p class="eyebrow">Diagnóstico de entrada</p><h3>Cuatro datos para tu plan</h3>
    <p class="dg-l" id="dg-l-grado">¿En qué grado estás?</p>${fila('grado', [['10', '10.º'], ['11', '11.º'], ['egresado', 'Ya terminé']])}
    <p class="dg-l" id="dg-l-examen">¿Cuándo presentas el examen?</p><select class="dg-sel" data-k="examen" aria-labelledby="dg-l-examen"><option value="">Aún no sé</option>${p.examen && !diagMeses().some(m => m[0] === p.examen) ? `<option value="${esc(p.examen)}" selected>${esc(p.examen)} (ya pasó)</option>` : ''}${diagMeses().map(([v, t]) => `<option value="${v}"${p.examen === v ? ' selected' : ''}>${t}</option>`).join('')}</select>
    <p class="dg-l" id="dg-l-horas">¿Cuántas horas por semana puedes estudiar?</p>${fila('horas', DIAG_HORAS.map(h => [h, h === 8 ? '8 o más' : `${h} horas`]))}
    <p class="dg-l" id="dg-l-meta">¿Qué puntaje global quieres? <small>(opcional)</small></p>${fila('meta', [[0, 'No sé'], [250, '250'], [300, '300'], [350, '350'], [400, '400 o más']])}
    <button class="btn main" type="button" data-go>Seguir</button></div>`, sh => {
    sh.querySelectorAll('.dg-op').forEach(g => g.querySelectorAll('[data-v]').forEach(b => { b.onclick = () => { g.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-checked', x === b)); const v = b.dataset.v; p[g.dataset.k] = /^\d+$/.test(v) && g.dataset.k !== 'grado' ? +v : v; }; }));
    sh.querySelector('[data-go]').onclick = () => { p.examen = sh.querySelector('[data-k="examen"]').value; D.perfil = p; save(); closeSheet(false); diagSube(); sigue?.(); };
  });
}

function diagAbre(pr, repite) {
  const D = diagD(), x = D.pruebas[pr], cur = D.curso?.[pr];
  if (!D.perfil) return diagPerfil(() => diagAbre(pr, repite));
  if (x?.estado === 'hecha' && !repite && !cur) return diagResultado(pr, false);
  const nom = diagNom(pr);
  openSheet(`<div class="ls exam-sheet"><p class="eyebrow">Diagnóstico de entrada</p><h3>${esc(nom)}</h3><p class="ls-meta"><span>${ICON.target} 12 preguntas</span><span>${ICON.clock} unos 25 min, sin reloj</span></p>
    <ul class="exam-rules"><li>Las primeras 6 son para todos; las otras 6 se eligen según cómo te fue.</li><li>Se avanza de una en una, sin volver atrás.</li><li>Si no sabes, marca «No lo sé todavía». Adivinar o responder a la carrera hace que el resultado no sirva.</li><li>Lo que marcas se guarda: puedes salir y seguir después.</li></ul>
    ${x?.estado === 'hecha' ? '<p class="dg-nota">Tu resultado anterior se conserva hasta que termines este intento.</p>' : ''}<button class="btn main" type="button" data-go>${cur ? 'Seguir' : 'Empezar'}</button></div>`, sh => {
    sh.querySelector('[data-go]').onclick = () => { closeSheet(false); diagPresenta(pr); };
  });
}

function diagPresenta(pr) {
  if (typeof cleanup === 'function') { cleanup(); cleanup = null; }
  const D = diagD(), P = diagPrep(pr), nom = diagNom(pr);
  const hu = diagHuella(pr), viejo = D.curso?.[pr];
  const x = viejo && viejo.h === hu ? viejo : ((D.curso ||= {})[pr] = { h: hu, mod2: null, resp: [], tiempos: [], k: 0 });
  const items = () => [...P.e, ...(x.mod2 ? P[x.mod2] : [])];
  let elegida = x.resp[x.k] ?? -1, desde = Date.now(), listo = false;
  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson exam simu dg"><div class="lesson-top"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="simu-t">${esc(nom)} · Diagnóstico</b><span class="dg-n"></span></div>
    <div class="dg-prog" aria-hidden="true"><i></i></div><div class="lesson-body" tabindex="-1"></div><div class="lesson-foot exam-foot"><button class="btn main" type="button" disabled>Siguiente</button></div></div>`;
  ov.classList.add('open'); document.body.classList.add('in-lesson');
  const body = $('.lesson-body', ov), sig = $('.lesson-foot .btn', ov);
  const pasa = () => { x.tiempos[x.k] = Math.round(((x.tiempos[x.k] || 0) * 1000 + Date.now() - desde) / 1000); desde = Date.now(); };
  function pinta() {
    const L = items(), p = L[x.k], t = p.d != null ? P.textos[p.d] : null;
    $('.dg-n', ov).textContent = `${x.k + 1} de 12`; $('.dg-prog i', ov).style.width = `${(100 * x.k) / 12}%`;
    body.innerHTML = `<div class="simu-c${t ? ' con' : ''}">${t ? simTextoIcf(t, true) : ''}<div class="simu-q"><p class="ex-kind">Pregunta ${x.k + 1} de 12</p><p class="simu-e" id="dg-e">${simMate(p.q)}</p>
      <div class="simu-ops" role="radiogroup" aria-labelledby="dg-e">${p.o.map((o, j) => `<button type="button" role="radio" aria-checked="${elegida === j}" data-o="${j}"><b>${SIM_L[j]}</b><span>${simMate(o)}</span></button>`).join('')}
      <button type="button" class="dg-nose" role="radio" aria-checked="${elegida === 4}" data-o="4">No lo sé todavía</button></div></div></div>`;
    body.querySelectorAll('[data-o]').forEach(b => { b.onclick = () => { elegida = +b.dataset.o; Sfx.tap(); body.querySelectorAll('[data-o]').forEach(y => y.setAttribute('aria-checked', +y.dataset.o === elegida)); sig.disabled = false; }; });
    sig.disabled = elegida < 0; sig.textContent = x.k === 11 ? 'Terminar' : 'Siguiente'; body.scrollTop = 0; body.focus({ preventScroll: true });
  }
  sig.onclick = () => {
    if (elegida < 0 || listo) return;
    pasa(); x.resp[x.k] = elegida;
    if (x.k === 5) x.mod2 = diagEtapa2(P.e.filter((it, i) => x.resp[i] === it.r).length);
    if (x.k === 11) return termina();
    x.k++; elegida = -1; save(); pinta();
  };
  function termina() {
    listo = true; const L = items(), res = diagCalifica(pr, L, x.resp, x.tiempos);
    res.ruta = diagRuta(pr, res.nivel, res.fallos, diagUnits(pr), S.done || {}).tipo;
    D.pruebas[pr] = { estado: 'hecha', h: x.h, mod2: x.mod2, resp: x.resp, tiempos: x.tiempos, res, at: Date.now() }; delete D.curso[pr];
    (D.entrada ||= {})[pr] ||= { puntaje: res.puntaje, nivel: res.nivel, at: Date.now() };
    diagAlPanel(pr, res.puntaje); save(); diagSube(); if (typeof estadoPronto === 'function') estadoPronto(); cierra(); diagResultado(pr, true);
  }
  function cierra() { ov.classList.remove('open'); ov.innerHTML = ''; document.body.classList.remove('in-lesson'); lessonClose = null; }
  lessonClose = async () => { if (listo) return cierra(); pasa(); save(); if (await ask({ title: '¿Salir del diagnóstico?', text: 'Lo que llevas queda guardado. Sigues desde esta pregunta cuando vuelvas.', ok: 'Salir', cancel: 'Seguir' })) { cierra(); go(tab === 'practicar' ? 'practicar' : 'learn'); } else desde = Date.now(); };
  $('[data-close]', ov).onclick = () => lessonClose();
  save(); pinta();
}

function diagBarras(pr, comp) {
  return `<ul class="dg-comp">${Object.entries(DIAG_COMP[pr]).map(([k, nom]) => { const [ok, n] = comp[k] || [0, 0]; return `<li><span>${esc(nom)}</span><i class="dg-bar"><s style="width:${n ? (100 * ok) / n : 0}%"></s></i><b>${ok} de ${n}</b></li>`; }).join('')}</ul>`;
}
function diagResultado(pr, recien) {
  const D = diagD(), x = D.pruebas[pr], r = x.res, P = diagPrep(pr), L = [...P.e, ...P[x.mod2]], nom = diagNom(pr), rt = DIAG_RITMO[r.ritmo], ru = DIAG_RUTA[r.ruta];
  const faltan = SIM_PRUEBAS.filter(([k]) => D.pruebas[k]?.estado !== 'hecha'), puede = !r.confiable || Date.now() - x.at > DIAG_REPITE, igual = !x.h || x.h === diagHuella(pr);
  const mundo = w => C_PREICFES().units.find(u => u.world === w)?.title || w;
  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson exam simu dg"><div class="lesson-top"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="simu-t">${esc(nom)} · Diagnóstico</b></div><div class="lesson-body"><div class="simu-rev dg-rev">
    ${r.confiable ? '' : `<p class="dg-alerta">Este resultado es poco confiable: ${esc(r.motivo)}. Vuelve a presentar la sección con calma: tu docente verá el nuevo resultado.</p>`}
    <div class="dg-head"><div class="dg-nivel n${r.nivel}"><small>Tu nivel</small><b>${esc(r.etiqueta)}</b></div><div><p class="dg-pt"><b>${r.puntaje}</b> de 100 <small>estimado, entre ${r.lo} y ${r.hi}</small></p><p>${esc(DIAG_DESC[pr][r.nivel])}</p>${r.nivel < 4 ? `<p class="dg-sig"><b>Lo que sigue:</b> ${esc(DIAG_DESC[pr][r.nivel + 1])}</p>` : ''}</div></div>
    <section class="er-sec"><h3>Por competencia</h3>${diagBarras(pr, r.comp)}<p class="dg-nota">Son 4 preguntas por competencia: tómalo como una pista.</p></section>
    <section class="er-sec dg-dos"><div><h3>Tu ritmo</h3><p><b>${esc(rt[0])}</b>. ${esc(rt[1])}</p></div><div><h3>Tu ruta: ${esc(ru[0])}</h3><p>${esc(ru[1])}</p>${Object.keys(r.fallos).length ? `<p class="dg-nota">Para reforzar: ${Object.entries(r.fallos).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([w]) => esc(mundo(w))).join(', ')}.</p>` : ''}</div></section>
    ${igual ? '' : '<p class="dg-nota">Las preguntas de esta sección se actualizaron después de que la presentaste; tu resultado se conserva.</p>'}<section class="er-sec"${igual ? '' : ' hidden'}><h3>Tus respuestas</h3>${L.map((p, i) => { const o = x.resp[i], bien = o === p.r; return `<details class="er-q ${bien ? 'ok' : 'bad'}"><summary><span class="er-ic">${bien ? ICON.check : o === 4 ? '–' : ICON.x}</span><span><small>Pregunta ${i + 1} · ${bien ? 'Correcta' : o === 4 ? 'No lo sabías' : 'Incorrecta'}</small>${simMate(p.q)}</span></summary><div class="er-q-body">${p.d != null ? simTextoIcf(P.textos[p.d], false) : ''}<ol class="simu-op2">${p.o.map((y, j) => `<li class="${j === p.r ? 'ok' : j === o ? 'mal' : ''}"><b>${SIM_L[j]}</b><span>${simMate(y)}${j === p.r ? '<small>Correcta</small>' : j === o ? `<small>La que marcaste: ${simMate(p.tr[j])}</small>` : ''}</span></li>`).join('')}</ol><p class="fb-exp">${simMate(p.e)}</p></div></details>`; }).join('')}</section>
    </div></div><div class="lesson-foot dg-pie">${puede ? '<button class="btn ghost" type="button" data-rep>Repetir sección</button>' : ''}<button class="btn main" type="button" data-sig>${faltan.length ? `Seguir con ${esc(faltan[0][1])}` : 'Ver mi informe y mi plan'}</button></div></div>`;
  ov.classList.add('open'); document.body.classList.add('in-lesson');
  const cierra = () => { ov.classList.remove('open'); ov.innerHTML = ''; document.body.classList.remove('in-lesson'); lessonClose = null; };
  lessonClose = () => { cierra(); go(tab === 'practicar' ? 'practicar' : 'learn'); }; $('[data-close]', ov).onclick = lessonClose;
  $('[data-sig]', ov).onclick = () => { cierra(); faltan.length ? diagAbre(faltan[0][0]) : diagInforme(); };
  const rep = $('[data-rep]', ov); if (rep) rep.onclick = () => { cierra(); diagAbre(pr, true); };
  if (recien) Sfx.win?.();
}

function diagInforme() {
  const D = diagD(), R = diagResumen(D), h = diagHechas(), pl = diagPlanActual(), rutas = diagRutas();
  const nombre = (pr, w) => C_PREICFES().units.find(u => u.world === w)?.title || w;
  const fuertes = h.filter(k => R.pruebas[k].nivel >= 3), debiles = h.filter(k => R.pruebas[k].nivel <= 2).sort((a, b) => R.pruebas[a].puntaje - R.pruebas[b].puntaje);
  const ov = $('#overlay');
  ov.innerHTML = `<div class="lesson exam simu dg"><div class="lesson-top"><button class="icon-btn" data-close aria-label="Salir">${ICON.x}</button><b class="simu-t">Diagnóstico de entrada · Informe</b></div><div class="lesson-body"><div class="simu-rev dg-rev">
    <div class="dg-head"><div class="dg-nivel"><small>Global estimado</small><b>${R.global ?? '—'}</b></div><div><p class="dg-pt">${R.global != null ? 'de 500 puntos, con los pesos del examen' : `Llevas ${h.length} de 5 secciones; con las cinco sale tu global.`}</p>${fuertes.length ? `<p><b>Fortalezas:</b> ${fuertes.map(k => esc(diagNom(k))).join(', ')}.</p>` : ''}${debiles.length ? `<p><b>Prioridad:</b> ${debiles.map(k => esc(diagNom(k))).join(', ')}.</p>` : ''}</div></div>
    ${R.global != null ? `<section class="er-sec"><h3>Frente al país</h3>${saberRadar(SIM_PRUEBAS.map(x => x[0]), [{ n: 'Tú', v: Object.fromEntries(h.map(k => [k, R.pruebas[k].puntaje])), tipo: 'yo' }, { n: 'Promedio nacional', v: SABER_NACIONAL, tipo: 'pais' }])}<p class="dg-nota">Promedio del país en ${SABER_NACIONAL.anio}: ${SABER_NACIONAL.global} de 500.</p></section>` : ''}
    <section class="er-sec"><h3>Por prueba</h3><div class="dg-tw"><table class="dg-tabla"><thead><tr><th>Prueba</th><th>Nivel</th><th>Puntaje</th><th>Ritmo</th><th>Ruta</th></tr></thead><tbody>${SIM_PRUEBAS.map(([k, nom]) => { const p = R.pruebas[k]; return p ? `<tr><th><button type="button" class="link-btn" data-ver="${k}">${esc(nom)}</button></th><td><span class="dg-pill n${p.nivel}">${esc(p.etiqueta)}</span>${p.confiable ? '' : ' <small class="dg-mal">poco confiable</small>'}</td><td>${p.puntaje} <small>(${p.lo}–${p.hi})</small></td><td>${esc(DIAG_RITMO[p.ritmo][0])}</td><td>${esc(DIAG_RUTA[p.ruta][0])}</td></tr>` : `<tr><th>${esc(nom)}</th><td colspan="4"><button type="button" class="link-btn" data-ir="${k}">Presentar</button></td></tr>`; }).join('')}</tbody></table></div></section>
    ${h.length ? `<section class="er-sec"><h3>Tu plan</h3><p>${pl.sem.total} semanas hasta el examen${D.perfil?.examen ? '' : ' (supuestas: no elegiste fecha)'}: ${pl.sem.estudio} de estudio${pl.sem.repaso ? ` y ${pl.sem.repaso} de repaso y simulacros` : ''}. Con ${D.perfil?.horas || 4} horas por semana son unas <b>${pl.porSemana} lecciones por semana</b>.</p>
      ${pl.fuera ? `<p class="dg-alerta">No alcanzas a ver todo: quedan fuera ${pl.fuera} de ${pl.total} lecciones (las últimas de cada ruta, sobre todo de tus pruebas más fuertes). Si puedes estudiar más horas, el plan las incluye.</p>` : `<p class="dg-nota">Tu ruta cabe: terminas en ${pl.semanas.length} ${pl.semanas.length === 1 ? 'semana' : 'semanas'}.</p>`}
      <ul class="dg-rutas">${h.map(k => `<li><b>${esc(diagNom(k))}</b> · ${esc(DIAG_RUTA[rutas[k].tipo][0])}: ${rutas[k].mundos.slice(0, 4).map(w => esc(nombre(k, w))).join(' → ')}${rutas[k].mundos.length > 4 ? ' → …' : ''}</li>`).join('')}</ul>
      <ol class="dg-sem">${pl.semanas.map((s, i) => `<li><details${i < 2 ? ' open' : ''}><summary>Semana ${s.n} <small>${s.lecciones.length} lecciones</small></summary><ul>${s.lecciones.map(l => `<li><button type="button" class="link-btn" data-l="${l.id}">${esc(l.title)}</button> <small>${esc(diagNom(l.pr))}</small></li>`).join('')}</ul></details></li>`).join('')}</ol></section>` : ''}
    </div></div><div class="lesson-foot dg-pie"><button class="btn ghost" type="button" data-perfil>Cambiar mis datos</button>${pl.semanas[0] ? '<button class="btn main" type="button" data-empieza>Empezar mi ruta</button>' : ''}</div></div>`;
  ov.classList.add('open'); document.body.classList.add('in-lesson');
  const cierra = () => { ov.classList.remove('open'); ov.innerHTML = ''; document.body.classList.remove('in-lesson'); lessonClose = null; };
  const abre = id => { const f = findLesson(id); if (f) { cierra(); startLesson(f.c, f.l); } };
  lessonClose = () => { cierra(); go(tab === 'practicar' ? 'practicar' : 'learn'); }; $('[data-close]', ov).onclick = lessonClose;
  ov.querySelectorAll('[data-l]').forEach(b => { b.onclick = () => abre(b.dataset.l); });
  ov.querySelectorAll('[data-ver]').forEach(b => { b.onclick = () => { cierra(); diagResultado(b.dataset.ver, false); }; });
  ov.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => { cierra(); diagAbre(b.dataset.ir); }; });
  const em = $('[data-empieza]', ov); if (em) em.onclick = () => abre(pl.semanas[0].lecciones[0].id);
  $('[data-perfil]', ov).onclick = () => diagPerfil(() => { cierra(); diagInforme(); });
}
