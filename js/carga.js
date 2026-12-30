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
// El diagnóstico de entrada: sus preguntas (js/diagnostico-icf-*.js) van con el contenido del Preicfes.
for (const n of ['diagAbre', 'diagResultado']) {
  if (typeof globalThis[n] !== 'function') continue;
  const f = globalThis[n];
  globalThis[n] = function () { return CARGA.abre('preicfes', {}, () => f.apply(this, arguments)); };
}
// Al abrir un curso se baja lo suyo con la pantalla ya pintada: sus lecciones abren en el acto y quedan para usarlas sin
// conexión. Sin avisos: si falla, lo dirá la lección al abrirla.
// Practicar hace lo mismo con el curso que muestra (js/practicar.js).
for (const [n, cual] of [['renderLearn', () => S.course], ['renderPracticar', () => prCurso()?.id]]) {
  if (typeof globalThis[n] !== 'function') continue;
  const pinta = globalThis[n];
  globalThis[n] = function () {
    const r = pinta.apply(this, arguments), id = CARGA.P && typeof S !== 'undefined' && cual();
    if (id) setTimeout(() => { CARGA.curso(id).catch(() => {}); }, 300);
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
