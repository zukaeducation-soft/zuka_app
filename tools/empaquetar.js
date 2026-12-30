// Junta los scripts de la app en pocos archivos (js/paquetes/) para que abra rápido.
//   · ARRANQUE: el núcleo y un ESQUELETO de los cursos, del gimnasio y de los simulacros, en PARTES trozos. Es lo único
//     que la página pide al abrir.
//   · DIFERIDOS: juegos y explicaciones. Un paquete por curso y uno «comun» (lo que usan dos cursos o más); se piden al
//     abrir un curso (js/carga.js). La portada, la Tienda y el inicio no los necesitan. El reparto no se escribe a mano:
//     se cargan los cursos en Node y se mira qué juego usa cada uno.
//   · DATOS: el contenido de cada curso (enunciados, parámetros, retos, simulacros), un paquete por curso. Se pide al
//     abrir el curso.
//   · HUELLA: el nombre de cada paquete lleva la huella de su contenido (zuka-a1.3f9c2b7d10.js). Una versión nueva solo
//     baja los paquetes que cambiaron; el service worker conserva los demás.
// La lista y el orden salen de index.html (las etiquetas <script defer src="js/…"> de su <template id="fuentes">).
// En localhost la página carga los archivos sueltos (se ven los cambios sin empaquetar); publicada, los paquetes.
// Uso: node tools/empaquetar.js   (después de cambiar cualquier archivo de js/, antes de subir)
//   Escribe los paquetes, borra los viejos, y deja la lista en js/paquetes/lista.js (para la página) y en sw.js (entre
//   las marcas <paquetes>, para el service worker).
// Prueba: tests/paquetes.test.js avisa si algo quedó viejo.
// Specs: docs/superpowers/specs/2026-11-24-arranque-rapido.md, 2026-11-26-arranque-liviano.md y 2026-11-30-datos-por-curso.md
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const PARTES = 6;
const DIR = 'js/paquetes';
const LISTA = `${DIR}/lista.js`;

// Juegos y explicaciones que el arranque sí necesita: los datos de los cursos los usan al cargarse (Álgebra arma sus
// ejercicios con el kit de escenas y calcula respuestas con «arma-la-cuenta») y la app pinta con la paleta del kit.
// Si falta uno, tests/paquetes.test.js lo dice: los datos de los cursos dejarían de ser los mismos.
const EN_ARRANQUE = new Set(['js/games/kit.js', 'js/games/formula.js', 'js/games/arma-la-cuenta.js', 'js/games/explora-kit.js',
  'js/games/logica-kit.js', 'js/games/figura-kit.js', 'js/explora.js', 'js/explora-mate.js', 'js/explora-escenas.js']);
// Listas que nombran lecciones entre comillas sin usar su código (js/explora-voces.js: qué lecciones tienen voz). Si se
// contaran como dependencias, arrastrarían al común las explicaciones de esas lecciones (pasó con 30 de Ciencias, 2026-12-05).
const SIN_DEPENDENCIAS = new Set(['js/explora-voces.js']);
const esDiferido = f => (f.startsWith('js/games/') || /^js\/(explora|tutor(-|\.js$)|tres(-|\.js$)|habla\.js$)/.test(f)) && !EN_ARRANQUE.has(f);   // tutor: la clase con tutor (js/tutor.js y sus guiones), su escenario 3D (tres) y su voz (habla)

// DATOS DE LOS CURSOS (spec 2026-11-30-datos-por-curso). El contenido tampoco va en el arranque. En su lugar va un
// ESQUELETO (lo que pintan el inicio, los mapas, el gimnasio, la lista de simulacros y la Tienda: títulos, ids, videos y,
// de cada ejercicio, solo su tipo y su juego), que se saca de los datos ya armados. El contenido va en un paquete por
// curso, que vuelca lo que trae sobre esos mismos objetos (ZUKA_DATOS y ZUKA_EXTRA, js/carga.js). Dos clases de archivo:
//   · de curso (DATOS): van enteros dentro de una función, arman su curso como siempre y al final se vuelca. De qué curso
//     es cada uno lo dice su nombre; uno nuevo de js/courses/ que no encaje detiene la herramienta.
//   · retos de gimnasio y simulacros (EXTRA): un archivo puede servir a varios cursos, así que no viaja su código sino el
//     resultado: cada paquete lleva, como datos, los retos (y sus conceptos) y los simulacros de sus cursos.
const DATOS = [
  ['algebra', /^js\/(courses\/(algebra|mundos-altos|aritmetica)|alg-practica|curso-aritmetica)/],
  ['trig', /^js\/courses\/trig/],
  ['calc', /^js\/courses\/calculo/],
  ['geo', /^js\/courses\/(geometria|vectorial)/],
  ['euc', /^js\/courses\/euclidiana/],
  ['int', /^js\/courses\/integral/],
  ['lin', /^js\/courses\/lineal/],
  ['preuda', /^js\/courses\/preuda/],
  ['preicfes', /^js\/(courses\/preicfes|diagnostico-icf-)/],   // con las preguntas del diagnóstico de entrada
];
// Cursos que viven en los archivos de otro y comparten su paquete de datos: Aritmética se reparte desde Álgebra
// (js/curso-aritmetica.js).
const DATOS_COMPARTIDOS = { aritmetica: 'algebra' };
const DATOS_OTROS = 'js/data.js';                       // arma COURSES y trae los cursos pequeños (grupo «otros»)
const DATOS_DE_TODOS = new Set(['js/courses/sin-escribir.js']);   // retoca el curso que encuentre: va en cada paquete
const DATOS_EN_ARRANQUE = new Set(['js/courses/preicfes-base.js']);   // ICF: ayudantes que comparten Preicfes y las geometrías
const grupoDeDato = f => {
  if (DATOS_EN_ARRANQUE.has(f) || esDiferido(f)) return null;
  if (f === DATOS_OTROS) return 'otros';
  if (DATOS_DE_TODOS.has(f)) return '*';
  const d = DATOS.find(([, re]) => re.test(f));
  if (d) return d[0];
  if (f.startsWith('js/courses/')) throw new Error(`¿De qué curso es ${f}? Añádelo a DATOS en tools/empaquetar.js`);
  return null;
};
const esDato = f => grupoDeDato(f) !== null;
const esExtra = f => /^js\/(gimnasio-|simulacro-icf-)[\w-]*\.js$/.test(f);

// Globales que en el arranque existen como esqueleto, con el archivo ante el que va cada uno (su «sitio» en el orden de
// index.html): ahí nacen o se llenan en la app completa.
const SITIOS = [
  ['cursos', f => f === DATOS_OTROS],
  ['parciales', f => f === 'js/courses/vectorial-base.js'],
  ['simulacros', f => f.startsWith('js/simulacro-icf-')],
  ['retos', f => f.startsWith('js/gimnasio-')],
];
const CON_ESQUELETO = new Set(['COURSES', 'GVA_PRUEBAS', 'GVA_CORTES']);   // se declaran en datos y también en el esqueleto

// Se corre dentro del contexto donde ya está todo armado. Un ejercicio queda en { type, game } y una escena de respaldo
// en { d } (su duración); de una pregunta A–D, su mundo y la correcta (califican una prueba vencida). Los enunciados y las
// notas de repaso salen. Todo lo demás se copia. Nada de eso puede ser una función.
const MASCARA = `(() => {
  const fn = [];
  const esEx = x => typeof x.type === 'string' && 'q' in x && ['mc', 'input', 'order', 'slider', 'play'].includes(x.type);
  const AD = l => l.map(p => ({ m: p.m, r: p.r }));
  const cadaUna = (o, f) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v)]));
  const anda = (x, ruta) => {
    if (typeof x === 'function') { fn.push(ruta); return undefined; }
    if (!x || typeof x !== 'object') return x;
    if (Array.isArray(x)) return x.map((y, i) => anda(y, ruta + '[' + i + ']'));
    if (esEx(x)) return x.type === 'play' ? { type: x.type, game: x.game } : { type: x.type };
    const o = {};
    for (const k of Object.keys(x)) {
      if (k === 'review' && x.ex && x.lesson) continue;
      o[k] = k === 'scenes' && Array.isArray(x[k]) ? x[k].map(s => ({ d: s.d }))
        : k === 'practica' ? cadaUna(x[k], AD) : anda(x[k], ruta + '.' + k);
    }
    return o;
  };
  const hay = (n, f) => { const v = eval('typeof ' + n + " === 'undefined' ? null : " + n); return v ? f(v) : null; };
  return JSON.stringify({
    cursos: COURSES.map(c => anda(c, c.id)),
    parciales: hay('GVA_PRUEBAS', l => anda(l, 'GVA_PRUEBAS')),
    cortes: hay('GVA_CORTES', l => anda(l, 'GVA_CORTES')),
    simulacros: hay('PI_SIMULACROS', l => l.map(s => ({ ...s, textos: {}, pruebas: cadaUna(s.pruebas, AD) }))),
    retos: hay('GYM_RETOS', l => l.map(r => ({ id: r.id, after: r.after, ...(r.todas && { todas: true }), level: r.level, title: r.title, strategy: r.strategy,
      steps: r.steps.map((s, i) => (s.ex ? { ex: anda(s.ex, r.id + '.' + i) } : {})) }))),
    fn,
  });
})()`;

// El contenido de los retos, conceptos y simulacros, como datos puros: lo que se perdería al pasarlo a JSON detiene todo.
const EXTRAS = `(() => {
  const mal = [];
  const mira = (x, ruta) => {
    if (typeof x === 'function' || (typeof x === 'number' && !Number.isFinite(x))) { mal.push(ruta); return; }
    if (!x || typeof x !== 'object') return;
    if (!Array.isArray(x) && Object.getPrototypeOf(x) !== Object.prototype && Object.getPrototypeOf(x) !== null) { mal.push(ruta); return; }
    for (const k of Object.keys(x)) mira(x[k], ruta + '.' + k);
  };
  const retos = typeof GYM_RETOS === 'undefined' ? [] : GYM_RETOS, simulacros = typeof PI_SIMULACROS === 'undefined' ? [] : PI_SIMULACROS;
  const conceptos = typeof CONCEPTOS === 'undefined' ? {} : CONCEPTOS;
  mira(retos, 'GYM_RETOS'); mira(simulacros, 'PI_SIMULACROS'); mira(conceptos, 'CONCEPTOS');
  return JSON.stringify({ retos, simulacros, conceptos, mal });
})()`;

// El JSON como literal de una cadena entre comillas simples (JSON.parse es más rápido que el literal equivalente).
const comoTexto = v => `JSON.parse('${JSON.stringify(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}')`;

const lee = (f, root = ROOT) => fs.readFileSync(path.join(root, f), 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n');
const huella = txt => crypto.createHash('sha256').update(txt).digest('hex').slice(0, 10);

// Los scripts propios de index.html, en su orden.
function fuentes(root = ROOT) {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  return [...html.matchAll(/<script defer src="((?!https?:)[^"]+)"><\/script>/g)].map(m => m[1]);
}

// Un archivo de datos, de retos o de juegos que falle en Node dejaría su contenido fuera sin avisar (sus retos, por
// ejemplo, ya no corren en el navegador): la herramienta se detiene. app.js y compañía arrancan la interfaz: ahí es normal.
function revisaCarga(fallos) {
  const graves = fallos.filter(t => { const f = t.slice(0, t.indexOf(': ')); return esDiferido(f) || esDato(f) || esExtra(f); });
  if (graves.length) throw new Error(`No se pudieron cargar en Node: ${graves.slice(0, 5).join(' | ')}`);
}

// El reparto: { arranque: [archivos], grupos: { comun: [...], algebra: [...], … }, explora: [lecciones con explicación] }.
// Un archivo diferido es de un curso si solo ese curso lo usa (sus lecciones, evaluaciones y retos de gimnasio nombran un
// juego suyo, o trae la explicación de una lección suya), contando lo que usan los archivos que dependen de él. Lo que
// usan dos cursos o más, o ninguno a la vista (los kits que retocan a otros), va en «comun», que se carga primero.
let memo = null;
function plan() {
  if (memo) return memo;
  const { carga, declara } = require('./juegos-en-uso');
  const lista = fuentes(), dif = lista.filter(esDiferido);
  const enArranque = f => !esDiferido(f) && !esDato(f) && !esExtra(f);
  const { ctx, registra, aporta, fallos } = carga(lista, f => esDiferido(f) || esExtra(f));
  revisaCarga(fallos);
  const corre = js => vm.runInContext(js, ctx);
  const txt = Object.fromEntries(dif.map(f => [f, lee(f)]));
  const dueño = {};
  for (const f of lista) for (const g of registra[f] || []) dueño[g] = f;
  const de = Object.fromEntries(dif.map(f => [f, new Set()]));
  const cursos = corre('COURSES.map(c => c.id)'), leccion = {};
  const juegosDe = expr => {
    const s = new Set(), v = new Set();
    const anda = x => {
      if (!x || typeof x !== 'object' || v.has(x)) return;
      v.add(x);
      if (typeof x.game === 'string') s.add(x.game);
      for (const k of Object.keys(x)) anda(x[k]);
    };
    anda(corre(expr));
    return s;
  };
  cursos.forEach((c, i) => {
    for (const g of juegosDe(`COURSES[${i}]`)) if (de[dueño[g]]) de[dueño[g]].add(c);
    for (const id of corre(`COURSES[${i}].units.flatMap(u => u.lessons.map(l => l.id))`)) leccion[id] = c;
  });
  const explora = corre("typeof EXPLORA === 'undefined' ? [] : Object.keys(EXPLORA)").filter(id => leccion[id]);
  const pasos = corre(`${JSON.stringify(explora)}.map(id => EXPLORA[id].pasos.length)`);   // cuántos pasos tiene cada una: la duración que se muestra antes de bajar el curso
  for (const f of dif) for (const a of aporta[f] || []) { const m = a.match(/^(?:EXPLORA|TUTOR|XP_PASOS|XP_DETALLE|XP_SUMA|XP_CAMBIA)\.(.+)$/); if (m && leccion[m[1]]) de[f].add(leccion[m[1]]); }
  // xpSuma('<lección>', …) añade pasos a una lección que quizá ya tenía entrada en XP_SUMA (no aparece como clave nueva):
  // ese archivo también es del curso de la lección. Sin esto quedaba sin curso y arrastraba al común lo que nombra.
  for (const f of dif) for (const m of txt[f].matchAll(/\b(?:xp(?:Suma|Cambia|Detalla|Amplia)|inmSuma)\(\s*'([\w-]+)'/g)) if (leccion[m[1]]) de[f].add(leccion[m[1]]);
  // La maqueta 3D de un mundo (js/tres-<mundo>.js) va con el curso de las lecciones de ese mundo.
  for (const f of dif) { const m = f.match(/^js\/tres-([\w-]+)\.js$/); if (m) for (const id in leccion) if (id.replace(/-\d+$/, '') === m[1]) de[f].add(leccion[id]); }
  for (const [after, juegos] of corre("typeof GYM_RETOS === 'undefined' ? [] : GYM_RETOS.map(r => [r.after, r.steps.map(s => s.ex && s.ex.game).filter(Boolean)])")) {
    for (const id of after) for (const g of juegos) if (leccion[id] && de[dueño[g]]) de[dueño[g]].add(leccion[id]);
  }
  // f depende de g si nombra algo que g declara (un kit), algo que g añade a un objeto común (XG.figura, o el tipo de
  // escena 'figura' entre comillas) o un juego que g registra. Sobran dependencias (palabras iguales); no faltan.
  const decl = {}, apo = {};
  for (const f of dif) {
    if (f !== 'js/habla.js') for (const n of declara(txt[f])) if (n.length > 1) decl[n] = f;   // habla.js no exporta sus nombres internos (hablar, DICHO…): solo zukaHablar
    for (const a of aporta[f] || []) apo[a] = f;
  }
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const deps = Object.fromEntries(dif.map(f => [f, new Set()]));
  for (const f of dif) {
    if (SIN_DEPENDENCIAS.has(f)) continue;   // nombra lecciones entre comillas, pero no usa nada de nadie
    const t = txt[f];
    for (const n in decl) if (decl[n] !== f && new RegExp(`(^|[^\\w$.])${esc(n)}(?![\\w$])`).test(t)) deps[f].add(decl[n]);
    for (const a in apo) {
      if (apo[a] === f || a.startsWith('TUTOR.')) continue;   // un guion de la clase con tutor no lo usa nadie: va con su curso
      const k = a.slice(a.indexOf('.') + 1);
      if (t.includes(a) || (k.length >= 4 && (t.includes(`'${k}'`) || t.includes(`"${k}"`)))) deps[f].add(apo[a]);
    }
    if (!/^js\/tres-/.test(f))   // una maqueta 3D no monta juegos: sus palabras entre comillas ('balanza') no son juegos
      for (const g in dueño) if (dueño[g] !== f && de[dueño[g]] && t.includes(`'${g}'`)) deps[f].add(dueño[g]);
  }
  // Las escenas 3D de la explicación nombran lecciones y palabras corrientes entre comillas (vistas, mandos, colores) que
  // no son usos: se dice a mano quién necesita a quién. Van con las lecciones que las muestran (hoy, solo el Preicfes);
  // explora.js las usa solo si están, así que los demás cursos no las bajan.
  const escena3d = f => /^js\/(tres(-[\w-]+)?|explora-maqueta|explora-inmersa(-\w+)?|explora-celula(-3d)?|explora-icf-cn-organelos-viva)\.js$/.test(f);
  for (const f of dif) if (!escena3d(f)) for (const g of [...deps[f]]) if (escena3d(g)) deps[f].delete(g);
  for (const f of dif.filter(escena3d)) {
    deps[f] = new Set(f === 'js/tres.js' ? [] : f === 'js/explora-maqueta.js' ? ['js/tres.js'] : f === 'js/explora-inmersa.js' ? ['js/tres.js', 'js/explora-simula.js']
      : f === 'js/explora-celula.js' ? ['js/explora-celula-3d.js', 'js/explora-molde.js']
      : f === 'js/explora-icf-cn-organelos-viva.js' ? ['js/explora-celula.js', 'js/explora-historia.js', 'js/explora-inmersa-cn3.js', 'js/explora-det-icf-cn-celula.js']
      : f.startsWith('js/tres-') ? ['js/explora-maqueta.js'] : ['js/explora-inmersa.js']);
    for (const g of [...deps[f]]) if (!deps[g]) deps[f].delete(g);
  }
  const propaga = () => {
    for (let cambio = true; cambio;) {
      cambio = false;
      for (const f of dif) for (const g of deps[f]) for (const c of de[f]) if (!de[g].has(c)) { de[g].add(c); cambio = true; }
    }
  };
  // Lo que el arranque nombra (figura-kit.js lee las tablas XG.ROTULA de rotula-mueve.js al comprobar) hace falta en
  // cualquier curso: al común. Y un archivo que no registra juegos pero nombra los de otros (esas mismas tablas) sirve a
  // todos los cursos de esos juegos.
  const arranque = lista.filter(enArranque).map(f => lee(f)).join('\n');
  const paraArranque = Object.keys(apo).filter(a => /^[\w$]+\.[A-Za-z_$][\w$]*$/.test(a) && !/^(GAMES|EXPLORA|GUIDES)\./.test(a) && arranque.includes(a));
  for (const a of paraArranque) cursos.forEach(c => de[apo[a]].add(c));
  for (const f of dif) {
    if ((registra[f] || []).length || (aporta[f] || []).some(a => /^(EXPLORA|TUTOR|XP_PASOS|XP_DETALLE|XP_SUMA|XP_CAMBIA)\./.test(a))) continue;
    if (/^js\/tres-/.test(f)) continue;
    for (const g of deps[f]) if ((registra[g] || []).length) for (const c of de[g]) de[f].add(c);
  }
  propaga();
  for (const f of dif) if (!de[f].size) cursos.forEach(c => de[f].add(c));
  propaga();
  const grupos = { comun: [] };
  for (const f of dif) {
    const g = de[f].size === 1 ? [...de[f]][0] : 'comun';
    (grupos[g] = grupos[g] || []).push(f);
  }
  // ---- datos de los cursos ----
  const datosDe = {}, cursoDatos = {};   // grupo → archivos; curso → grupo
  for (const f of lista) {
    const g = grupoDeDato(f);
    if (g && g !== '*') (datosDe[g] = datosDe[g] || []).push(f);
  }
  for (const g of Object.keys(datosDe)) datosDe[g] = lista.filter(f => datosDe[g].includes(f) || grupoDeDato(f) === '*');
  for (const c of cursos) cursoDatos[c] = datosDe[c] ? c : DATOS_COMPARTIDOS[c] || 'otros';
  // Fuera de los datos nadie puede usar un nombre que declaran: dejaría de existir en el arranque. (Los de CON_ESQUELETO sí.)
  const declDatos = {};
  for (const f of lista.filter(x => esDato(x) || esExtra(x))) for (const n of declara(lee(f))) if (n.length > 2) declDatos[n] = f;
  for (const f of lista.filter(enArranque)) {
    const t = lee(f).replace(/(^|\s)\/\/[^\n]*/g, '$1');   // sin comentarios: nombrar ahí un archivo o una función no es usarla
    for (const n in declDatos) {
      if (!CON_ESQUELETO.has(n) && new RegExp(`(^|[^\\w$.'"-])${esc(n)}(?![\\w$'"-])`).test(t)) {
        throw new Error(`${f} usa ${n}, que declara ${declDatos[n]} (datos de un curso, ya no van en el arranque): pásalo a DATOS_EN_ARRANQUE o no lo uses fuera`);
      }
    }
  }
  // ---- retos y simulacros de cada paquete ----
  const x = JSON.parse(corre(EXTRAS));
  if (x.mal.length) throw new Error(`Esto de los retos o simulacros no se puede pasar a datos (${x.mal.slice(0, 5).join(', ')})`);
  const extras = {}, de1 = g => (extras[g] = extras[g] || { GYM_RETOS: [], CONCEPTOS: {}, PI_SIMULACROS: [] });
  for (const r of x.retos) {
    const grupos = new Set(r.after.filter(id => leccion[id]).map(id => cursoDatos[leccion[id]]));
    if (!grupos.size) throw new Error(`El reto ${r.id} no abre con ninguna lección que exista (after: ${r.after.join(', ')})`);
    for (const g of grupos) {
      de1(g).GYM_RETOS.push(r);
      for (const s of r.steps) if (s.concept && x.conceptos[s.concept]) de1(g).CONCEPTOS[s.concept] = x.conceptos[s.concept];
    }
  }
  // Un concepto que añaden los archivos de retos y que ningún reto nombra va con los que sí se nombran de ahí.
  const nuevos = lista.filter(esExtra).flatMap(f => aporta[f] || []).filter(a => a.startsWith('CONCEPTOS.')).map(a => a.slice('CONCEPTOS.'.length));
  const conNuevos = Object.keys(extras).filter(g => nuevos.some(k => extras[g].CONCEPTOS[k]));
  for (const k of nuevos) if (!Object.values(extras).some(e => e.CONCEPTOS[k])) for (const g of conNuevos) extras[g].CONCEPTOS[k] = x.conceptos[k];
  if (x.simulacros.length) de1(cursoDatos.preicfes).PI_SIMULACROS = x.simulacros;
  // ---- esqueletos ----
  const m = JSON.parse(corre(MASCARA));
  if (m.fn.length) throw new Error(`Hay funciones en los datos fuera de los ejercicios (${m.fn.slice(0, 5).join(', ')}): el esqueleto no las puede llevar`);
  const textos = {
    cursos: `const COURSES = ${comoTexto(m.cursos)};`,
    parciales: m.parciales && `const GVA_PRUEBAS = ${comoTexto(m.parciales)}, GVA_CORTES = ${comoTexto(m.cortes)};`,
    simulacros: m.simulacros && `PI_SIMULACROS.push(...${comoTexto(m.simulacros)});`,
    retos: m.retos && `GYM_RETOS.push(...${comoTexto(m.retos)});`,
  };
  const paraArr = lista.filter(enArranque);
  const esqueletos = SITIOS.filter(([n]) => textos[n]).map(([nombre, es]) => ({
    nombre,
    tras: lista.slice(0, lista.findIndex(es)).filter(f => paraArr.includes(f)).length,   // cuántos del arranque van antes
    txt: `// Esqueleto (${nombre}): lo saca tools/empaquetar.js de los datos ya armados; el contenido llega con su curso.\n${textos[nombre]}\n`,
  }));
  return (memo = { arranque: paraArr, esqueletos, datos: datosDe, cursoDatos, declDatos, extras, grupos, explora, pasos, cursos, paraArranque });
}

// Cada archivo va tras un «;» y un rótulo con su ruta: así un archivo sin punto y coma final no se pega al siguiente.
const trozo = f => { const t = lee(f); return `;\n//#archivo ${f}\n${t}${t.endsWith('\n') ? '' : '\n'}`; };
const CABEZA = `// Generado por tools/empaquetar.js: no editar a mano.\n`;
const junta = archivos => CABEZA + archivos.map(trozo).join('');

// El paquete de datos de un grupo: sus archivos dentro de una función (sus nombres no salen de ahí), con un COURSES
// propio que tapa al esqueleto mientras se arman, y al final el volcado. En «otros» va data.js, que nombra a todos los
// cursos: los que no están se le dan vacíos. Detrás, los retos, conceptos y simulacros de sus cursos.
function juntaDatos(grupo, archivos, p) {
  const lista = fuentes(), en = f => lista.indexOf(f), corte = en(DATOS_OTROS);
  const suyos = Object.keys(p.declDatos).filter(n => /^COURSE_/.test(n) && archivos.includes(p.declDatos[n]));
  const ajenos = Object.keys(p.declDatos).filter(n => /^COURSE_/.test(n) && !archivos.includes(p.declDatos[n]));
  let out = CABEZA + '(function () {\n';
  if (grupo === 'otros') out += `var ${ajenos.map(n => `${n} = { units: [] }`).join(', ')};\n`;
  const propio = `;\nconst COURSES = [${suyos.filter(n => en(p.declDatos[n]) < corte).join(', ')}];\n`;
  let puesto = grupo === 'otros';
  for (const f of archivos) {
    if (!puesto && en(f) > corte) { out += propio; puesto = true; }
    out += trozo(f);
  }
  if (!puesto) out += propio;
  out += ';\nZUKA_DATOS(COURSES);\n';
  if (archivos.some(f => p.declDatos.GVA_PRUEBAS === f)) out += 'ZUKA_EXTRA({ GVA_PRUEBAS });\n';
  out += '})();\n';
  if (p.extras[grupo]) out += `ZUKA_EXTRA(${comoTexto(p.extras[grupo])});\n`;
  return out;
}

// { archivos: { 'js/paquetes/zuka-a1.<huella>.js': texto, … }, lista: { arranque: [nombres], comun, cursos: { id: nombre }, explora: [ids] } }
// El arranque va en PARTES trozos seguidos de peso parecido.
const TOPE = 900 * 1024;   // ningún paquete diferido pasa de 1 MB
function empaqueta() {
  const p = plan(), archivos = {};
  const guarda = (clave, txt) => { const nombre = `${DIR}/zuka-${clave}.${huella(txt)}.js`; archivos[nombre] = txt; return nombre; };
  const pon = (clave, lista) => guarda(clave, junta(lista));
  // Cada esqueleto va en su sitio del orden de index.html, como una pieza más del arranque.
  const piezas = [];
  const esqueletos = i => p.esqueletos.filter(e => e.tras === i).forEach(e => piezas.push(`;\n//#esqueleto ${e.nombre}\n${e.txt}`));
  p.arranque.forEach((f, i) => { esqueletos(i); piezas.push(trozo(f)); });
  esqueletos(p.arranque.length);
  // Los retos y simulacros no viajan como archivos: aquí queda dicho cuáles van dentro, ya convertidos en datos.
  piezas.push(`;
${fuentes().filter(esExtra).map(f => `//#convertido ${f}
`).join('')}`);
  const total = piezas.reduce((n, t) => n + t.length, 0);
  const partes = Array.from({ length: PARTES }, () => []);
  let suma = 0;
  for (const t of piezas) {
    partes[Math.min(PARTES - 1, Math.floor(suma / (total / PARTES)))].push(t);
    suma += t.length;
  }
  // Un grupo que pasa de TOPE va en trozos seguidos (`clave`, `clave2`…): la lista lleva entonces un arreglo, en orden. Vale para
  // los cursos grandes y para el común, que crece con los juegos que comparten los cursos.
  const trocea = (clave, grupo) => {
    const trozos = [[]];
    let suma = 0;
    for (const f of grupo) {
      const w = lee(f).length + f.length + 16;
      if (suma + w > TOPE && trozos.at(-1).length) { trozos.push([]); suma = 0; }
      trozos.at(-1).push(f); suma += w;
    }
    const nombres = trozos.map((t, i) => pon(i ? `${clave}${i + 1}` : clave, t));
    return nombres.length === 1 ? nombres[0] : nombres;
  };
  const lista = { arranque: partes.map((x, i) => guarda(`a${i + 1}`, CABEZA + x.join(''))), comun: trocea('comun', p.grupos.comun), cursos: {}, datos: {}, explora: p.explora, pasos: p.pasos };
  for (const c of p.cursos) if (p.grupos[c]) lista.cursos[c] = trocea(c, p.grupos[c]);
  const deGrupo = {};
  for (const g of Object.keys(p.datos)) deGrupo[g] = guarda(`d-${g}`, juntaDatos(g, p.datos[g], p));
  for (const c of p.cursos) lista.datos[c] = deGrupo[p.cursoDatos[c]];
  return { archivos, lista };
}

// La lista para la página (un script aparte: el de index.html va en línea y su huella está en la política de vercel.json).
const textoLista = lista => `// Generado por tools/empaquetar.js: no editar a mano. Los paquetes de la app y las lecciones con explicación interactiva.\nself.ZUKA_PAQUETES = ${JSON.stringify(lista)};\n`;

// La lista para el service worker, dentro de sw.js: así el propio sw.js cambia cuando cambia un paquete.
const MARCAS = /\/\/ <paquetes>[\s\S]*?\/\/ <\/paquetes>/;
function textoSW(sw, lista) {
  const dif = [lista.comun, ...Object.values(lista.cursos)].flat();
  const datos = [...new Set(Object.values(lista.datos))];
  return sw.replace(MARCAS, `// <paquetes> Generado por tools/empaquetar.js: no editar a mano.\nconst ARRANQUE = ${JSON.stringify(lista.arranque)};\nconst DIFERIDOS = ${JSON.stringify(dif)};\nconst DATOS = ${JSON.stringify(datos)};\n// </paquetes>`);
}

if (require.main === module) {
  const { archivos, lista } = empaqueta();
  fs.mkdirSync(path.join(ROOT, DIR), { recursive: true });
  const escribe = (f, txt) => {
    const destino = path.join(ROOT, f);
    const antes = fs.existsSync(destino) ? fs.readFileSync(destino, 'utf8').replace(/\r\n?/g, '\n') : null;
    if (antes !== txt) fs.writeFileSync(destino, txt);
    return antes === txt;
  };
  for (const [f, txt] of Object.entries(archivos)) console.log(`${escribe(f, txt) ? 'igual  ' : 'escrito'} ${f}  ${(txt.length / 1024).toFixed(0)} KB`);
  for (const f of fs.readdirSync(path.join(ROOT, DIR))) {
    if (f !== 'lista.js' && !archivos[`${DIR}/${f}`]) { fs.unlinkSync(path.join(ROOT, DIR, f)); console.log(`borrado ${DIR}/${f}`); }
  }
  escribe(LISTA, textoLista(lista));
  escribe('sw.js', textoSW(lee('sw.js'), lista));
  const kb = l => (l.reduce((n, f) => n + archivos[f].length, 0) / 1024).toFixed(0);
  console.log(`arranque ${kb(lista.arranque)} KB; juegos y explicaciones ${kb([lista.comun, ...Object.values(lista.cursos)].flat())} KB; datos de los cursos ${kb([...new Set(Object.values(lista.datos))])} KB`);
}

module.exports = { fuentes, plan, empaqueta, textoLista, textoSW, esDiferido, esDato, esExtra, grupoDeDato, revisaCarga, EN_ARRANQUE, PARTES, DIR, LISTA, huella };

// El portal de instituciones no pasa por la caché de la app: carga su propia copia (si no, portal nuevo con cuentas viejas).
// Solo al correr la herramienta: importarla (las pruebas lo hacen) no escribe nada.
if (require.main === module) {
  const f = require('fs'), q = require('path'), de = f.readFileSync(q.join(__dirname, '../js/instituciones.js'), 'utf8').replace(/\r\n/g, '\n');
  f.writeFileSync(q.join(__dirname, '../instituciones/cuentas.js'), `// Copia de js/instituciones.js (tools/empaquetar.js): no editar.\n${de}`);
  f.writeFileSync(q.join(__dirname, '../instituciones/banco.json'), require('./banco').banco());   // preguntas de los simulacros
}
