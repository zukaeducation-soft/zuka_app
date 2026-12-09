// Clase con tutor (spec 2026-12-09-clase-con-tutor): la explicación de una lección como conversación socrática.
// Arriba, la figura (las mismas escenas de Explora: XPD); abajo, un tutor que escribe, pregunta antes de explicar, deja
// comprobar con las manos y solo entonces nombra la idea. Se detiene solo cuando el estudiante tiene que hacer algo.
//
//   TUTOR['<id de lección>'] = {
//     saludo: 'frase con que abre la clase',
//     pasos: { <índice del paso de Explora>: { antes: [actos], despues: [actos] } },
//     salta: { repaso: [índices que no ve quien viene a repasar] },
//     final: { elige, opciones, bien },        // la pregunta que conecta todo
//     nota: 'qué está simplificado',
//   }
//   Actos:  { di: 'texto' }
//           { elige: 'pregunta', opciones: [{ t, ok: true } | { t, pista }], bien: 'lo que añade al acertar' }
//           { vamos: <índice de un paso «muestra»> }      «¿cómo vamos?»: deja verla otra vez
//   Un acto con `solo: 'cero' | 'medio' | 'repaso'` sale solo para ese nivel.
// Va después de explora.js y antes de player.js (makePlayer prueba primero tutorPlayer). Sin guion, la lección sigue con Explora.

const TUTOR = {};
const TUTOR_NIVELES = [['cero', 'Empiezo de cero'], ['medio', 'Algo recuerdo'], ['repaso', 'Vengo a repasar']];

// ---- lo puro ----
const tuPlano = t => String(t ?? '').replace(/\\[a-zA-Z]+/g, ' ').replace(/[$*{}¿?¡!.,;:()«»]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const tuActo = a => ({ ...a, tipo: a.elige ? 'elige' : a.vamos != null ? 'vamos' : 'di' });

// Los actos de los pasos lo…hi para un nivel: lo que el guion pone antes y después de cada paso de Explora, y el paso mismo.
function tutorActos(def, guion, nivel, lo, hi) {
  const va = a => !a.solo || a.solo === nivel, salta = new Set(guion.salta?.[nivel] || []), out = [];
  const ultimo = def.pasos.length - 1, conFinal = hi === ultimo && guion.final;
  for (let k = lo; k <= hi; k++) {
    if (conFinal && k === ultimo) out.push({ ...tuActo(guion.final), final: true });   // la pregunta que conecta todo, antes del resumen
    if (salta.has(k)) { out.push({ tipo: 'salta', k }); continue; }
    const g = guion.pasos?.[k] || {};
    let q = 0;   // las preguntas de `antes` se numeran sin contar el nivel: la clave del diario no cambia si cambia el nivel
    (g.antes || []).forEach(a => { const c = a.elige ? tutorClave(k, q++) : null; if (va(a)) out.push(c ? { ...tuActo(a), clave: c } : tuActo(a)); });
    out.push({ tipo: 'paso', k });
    (g.despues || []).filter(va).forEach(a => out.push(tuActo(a)));
  }
  return out;
}

const tutorResponde = (acto, i) => { const o = acto.opciones[i]; return o.ok ? { ok: true } : { ok: false, pista: o.pista }; };

// El ánimo cambia: no es lo mismo acertar de una que corregirse. De vez en cuando lleva el nombre.
const TU_ANIMO = {
  primera: ['Eso es, a la primera.', 'Exacto. Lo viste rápido.', 'Así es. Buen ojo.', 'Justo eso.'],
  tras: ['Ahora sí. Y lo corregiste tú, que es lo que cuenta.', 'Eso. Equivocarse y ajustar también es aprender.', 'Ya lo tienes. Ese cambio de idea vale mucho.', 'Bien resuelto. Te costó y lo sacaste.'],
};
function tutorAnimo(aLaPrimera, n, nombre, racha = 0) {
  const l = TU_ANIMO[aLaPrimera ? 'primera' : 'tras'], t = l[n % l.length];
  const base = nombre && n % 3 === 0 ? `${nombre}, ${t[0].toLowerCase()}${t.slice(1)}` : t;
  return aLaPrimera && racha >= 3 && racha % 3 === 0 ? `${base} Llevas ${racha} seguidas a la primera.` : base;
}

// Pistas que crecen: cada vez que se pide una, sale la siguiente (un empujón algo mayor); nunca la respuesta. Son las del
// guion (`pistas` del paso). Sin ellas, la `pista` del paso de Explora, salvo si es la reacción a un error («Esa…», «Eso…»):
// en Explora sale después de una elección equivocada y, pedida antes de intentar, no tendría sentido. Se acaban: la última
// avisa que ya no hay más.
function tutorPistas(guion, def, k) {
  const g = guion.pasos?.[k]?.pistas || [], p = def.pasos[k]?.pista;
  if (g.length) return [...g];
  return p && !/^((es[aeo]s?|aquel\w*)\b|así no|no:)/i.test(p.trim()) ? [p] : [];
}
const tutorPista = (lista, n) => (n < lista.length ? lista[n] : 'Ya te di todas las pistas que tengo. Prueba en la figura: mover y mirar también es pensar.');

// Diario de errores: las preguntas del guion que se fallaron (clave «paso:orden»). Al empezar una parte posterior, hasta dos
// vuelven como calentamiento; la que se acierta a la primera sale del diario.
const tutorClave = (k, j) => `${k}:${j}`;

// Ritmo de la conversación (pedido del 2026-12-09: «las explicaciones pasan muy rápido»). El tutor escribe palabra a palabra a
// TU_PALABRA ms y después deja leer: 0.6 s más 0.15 s por palabra, hasta 4.5 s. Un toque en la conversación adelanta.
// Narración (spec 2026-12-09-clase-3d-narrada): las letras aparecen una a una, a la velocidad de la voz si está encendida.
const TU_LETRA = 34;
// La voz habla por frases cortas (algunos navegadores cortan una frase larga a los 15 s): se parte en puntos y, si hace falta,
// en comas, sin pasar de `max` letras.
function tutorFrases(txt, max = 180) {
  const out = [];
  for (const f of String(txt).replace(/\s+/g, ' ').trim().match(/[^.!?…]+[.!?…]*\s*/g) || []) {
    let resto = f.trim();
    while (resto.length > max) {
      const corte = Math.max(resto.lastIndexOf(', ', max), resto.lastIndexOf('; ', max), resto.lastIndexOf(': ', max));
      const k = corte > 40 ? corte + 1 : resto.lastIndexOf(' ', max) > 40 ? resto.lastIndexOf(' ', max) : max;
      out.push(resto.slice(0, k).trim()); resto = resto.slice(k).trim();
    }
    if (resto) out.push(resto);
  }
  return out;
}
// Voz del tutor: la del navegador (Web Speech API, la misma de los artefactos educativos de Claude). Prefiere una voz en
// español de Colombia o de América; `avance(f)` dice cuánto va dicho (0 a 1) para que las letras la sigan.
const TUVOZ = {
  hay: () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined',
  voz: null,
  elige() {
    if (!TUVOZ.hay()) return null;
    const rango = v => (/-CO$/i.test(v.lang) ? 0 : /-(419|MX|US|AR|CL|PE|VE)$/i.test(v.lang) ? 10 : /-ES$/i.test(v.lang) ? 30 : 20)
      - (/natural|online|neural|google/i.test(v.name) ? 6 : 0) - (v.localService ? 4 : 0);
    return (TUVOZ.voz = speechSynthesis.getVoices().filter(v => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => rango(a) - rango(b))[0] || null);
  },
  para() { if (TUVOZ.hay()) speechSynthesis.cancel(); },
  // Devuelve una promesa: true si habló todo, false si no pudo (sin voz, bloqueada o detenida).
  // Si el navegador no la deja arrancar o da error, la voz se apaga el resto de la visita (TUVOZ.falla) y la clase sigue escrita.
  falla: false,
  di(txt, avance = () => {}) {
    if (!TUVOZ.hay() || TUVOZ.falla) return Promise.resolve(false);
    const dicho = typeof zukaHablar === 'function' ? zukaHablar(txt) : String(txt).replace(/\$|\*\*/g, '');
    const partes = tutorFrases(dicho), total = partes.reduce((n, p) => n + p.length + 1, 0) || 1;
    if (!partes.length) return Promise.resolve(false);
    const voz = TUVOZ.voz || TUVOZ.elige();
    speechSynthesis.cancel();
    let hecho = 0, vivo = true;
    return new Promise(res => {
      const acaba = ok => { if (!vivo) return; vivo = false; res(ok); };
      const va = i => {
        if (!vivo) return;
        if (i >= partes.length) { avance(1); return acaba(true); }
        const u = new SpeechSynthesisUtterance(partes[i]);
        u.lang = voz?.lang || 'es-CO'; if (voz) u.voice = voz; u.rate = 1.03; u.pitch = 1;
        let empezo = false, listo = false, tope = 0, reloj = 0, t0 = 0, bordes = false;
        const limpia = () => { clearTimeout(tope); clearInterval(reloj); };
        const sigue = () => { if (listo) return; listo = true; limpia(); hecho += partes[i].length + 1; avance(hecho / total); va(i + 1); };
        const falla = () => { if (listo) return; listo = true; limpia(); TUVOZ.falla = true; acaba(false); };
        // Si no arranca en 1.5 s, el navegador la bloqueó: se sigue sin voz. Ya arrancada, el tope va por el largo de la frase.
        tope = setTimeout(falla, 1500);
        u.onstart = () => {
          if (empezo) return; empezo = true; clearTimeout(tope); t0 = Date.now();
          tope = setTimeout(sigue, 2500 + partes[i].length * 95);
          // Sin marcas de palabra (muchas voces de Android), las letras avanzan por tiempo: unas 14 por segundo.
          reloj = setInterval(() => { if (!bordes) avance(Math.min((hecho + partes[i].length) / total - 0.002, (hecho + (Date.now() - t0) * 0.014) / total)); }, 120);
        };
        u.onboundary = e => { if (!empezo) u.onstart(); bordes = true; avance(Math.min(0.995, (hecho + e.charIndex) / total)); };
        u.onend = sigue;
        u.onerror = e => (e.error === 'interrupted' || e.error === 'canceled' ? (limpia(), acaba(false)) : falla());
        speechSynthesis.speak(u);
      };
      va(0);
    });
  },
};
if (TUVOZ.hay() && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => TUVOZ.elige());

const TU_PALABRA = 70;
const tutorLectura = txt => Math.min(4500, 600 + 150 * String(txt).split(/\s+/).filter(Boolean).length);
function tutorRepaso(guion, errores, lo, max = 2) {
  const out = [];
  for (const c of errores || []) {
    const [k, j] = c.split(':').map(Number), a = (guion.pasos?.[k]?.antes || []).filter(x => x.elige)[j];
    if (a && k < lo && out.length < max) out.push({ ...tuActo(a), repaso: c, bien: '' });
  }
  return out;
}

// Los problemas de un guion (lista vacía = bien). Es lo que hace cumplir el enfoque: una sola correcta, una pista propia y
// distinta para cada error, ninguna pista trae la respuesta, se pregunta antes de explicar y nada es un párrafo.
function tutorRevisa(id, guion, def) {
  const mal = [], n = def.pasos.length, emoji = /\p{Extended_Pictographic}/u;
  const texto = (t, donde) => {
    if (!t || typeof t !== 'string') return mal.push(`${donde}: sin texto`);
    if (emoji.test(t)) mal.push(`${donde}: lleva emoji`);
    if (t.replace(/[$*\\]/g, '').length > 220) mal.push(`${donde}: muy largo`);
  };
  const pregunta = (a, donde) => {
    texto(a.elige, donde);
    const ops = a.opciones || [], buenas = ops.filter(o => o.ok), malas = ops.filter(o => !o.ok);
    if (buenas.length !== 1) mal.push(`${donde}: debe tener una sola correcta`);
    if (malas.length < 2) mal.push(`${donde}: al menos dos errores típicos`);
    const clave = tuPlano(buenas[0]?.t), vistas = new Set();
    for (const o of ops) {
      texto(o.t, `${donde} «${o.t}»`);
      if (o.ok) continue;
      if (!o.pista || o.pista.length < 20) { mal.push(`${donde} «${o.t}»: sin pista propia`); continue; }
      texto(o.pista, `${donde} «${o.t}»`);
      if (vistas.has(tuPlano(o.pista))) mal.push(`${donde} «${o.t}»: pista repetida`);
      vistas.add(tuPlano(o.pista));
      if (clave.length >= 3 && ` ${tuPlano(o.pista)} `.includes(` ${clave} `)) mal.push(`${donde} «${o.t}»: la pista delata la respuesta`);
    }
    if (a.bien) texto(a.bien, donde);
  };
  const acto = (a, donde) => {
    if (a.solo && !TUTOR_NIVELES.some(([v]) => v === a.solo)) mal.push(`${donde}: nivel «${a.solo}» no existe`);
    if (a.elige) return pregunta(a, donde);
    if (a.vamos != null) { if (def.pasos[a.vamos]?.tipo !== 'muestra') mal.push(`${donde}: «¿cómo vamos?» debe apuntar a una explicación`); if (a.otra) texto(a.otra, donde); else mal.push(`${donde}: «¿cómo vamos?» necesita otra forma de explicarlo (otra)`); return; }
    texto(a.di, donde);
  };
  texto(guion.saludo, 'saludo');
  for (const [k, g] of Object.entries(guion.pasos || {})) {
    if (!(+k >= 0 && +k < n)) { mal.push(`paso ${k}: no existe en la explicación`); continue; }
    (g.antes || []).forEach((a, j) => acto(a, `paso ${k}, antes ${j + 1}`));
    (g.despues || []).forEach((a, j) => acto(a, `paso ${k}, después ${j + 1}`));
    (g.pistas || []).forEach((t, j) => texto(t, `paso ${k}, pista ${j + 1}`));
    if (g.pistas && def.pasos[k].tipo === 'muestra') mal.push(`paso ${k}: las pistas son para un «tu turno»`);
  }
  for (const [nivel, l] of Object.entries(guion.salta || {})) {
    if (nivel === 'cero') mal.push('quien empieza de cero no se salta nada');
    for (const k of l) if (!def.pasos[k] || def.pasos[k].tipo === 'cierre') mal.push(`salta ${k}: no se puede saltar`);
  }
  def.pasos.forEach((p, k) => { if (p.tipo === 'muestra' && !(guion.pasos?.[k]?.antes || []).some(x => x.elige)) mal.push(`paso ${k}: explicación sin pregunta antes`); });
  const todos = Object.values(guion.pasos || {}).flatMap(g => [...(g.antes || []), ...(g.despues || [])]);
  if (!todos.some(x => x.solo === 'cero')) mal.push('nada solo para quien empieza de cero');
  if (!(guion.salta?.repaso || []).length) mal.push('quien repasa no se salta nada');
  if (todos.filter(x => x.vamos != null).length < 2) mal.push('al menos dos pausas «¿cómo vamos?»');
  if (!guion.final?.elige) mal.push('falta la pregunta final que conecta todo');
  else pregunta(guion.final, 'final');
  if (guion.nota) texto(guion.nota, 'nota');
  return mal;
}

// ---- la pantalla ----
function tutorPlayer(host, lesson, course, opts) {
  const def = EXPLORA[lesson.id], guion = TUTOR[lesson.id];
  const tramo = (opts.clip || lesson.clip).xp;
  if (!def || !guion || opts.feed || (typeof S !== 'undefined' && S.tutor === false)) return null;
  if (opts.clip && opts.clip !== lesson.clip && tramo == null) return null;
  if (def.pasos.some(p => !XP[p.tipo] || !XPD[p.tipo])) return null;
  const [lo, hi] = xpTramo(def, tramo);
  const mem = XP_MEM[lesson.id] ||= { memo: {}, estados: [], hechos: [], i: 0 };
  const { memo, estados, hechos } = mem;
  const st = typeof S !== 'undefined' ? S : {};
  const guarda = () => { if (typeof save === 'function') save(); };
  const ALTO = {};
  let run = 0, muerto = false, clean = null, i = lo, otro = null, soltar = null, animos = 0, racha = 0, timers = [], ahora = null;   // ahora: lo que se espera del estudiante (para el robot)

  const lesEl = host.closest('.lesson');
  lesEl?.classList.add('has-explora');
  const keys = e => {
    if (!['Enter', ' ', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
    if (e.target.closest?.('.tres')) return;   // el escenario 3D (girar con flechas, mandos) las recibe; se frenan al subir (abajo)
    e.stopPropagation();   // la lección no avanza con estas teclas; la escena sí las recibe
    if (e.target.closest?.('.xp-stage') && e.target.onkeydown) e.target.onkeydown(e);
  };
  document.addEventListener('keydown', keys, true);
  const suelta = () => { document.removeEventListener('keydown', keys, true); lesEl?.classList.remove('has-explora'); };

  host.innerHTML = `<div class="explora tutor">
    <header class="xp-top">
      <div class="xp-segs">${def.caps.map(() => '<i><b></b></i>').join('')}</div>
      <div class="xp-meta tu-barra"><span class="tu-av" aria-hidden="true"><img src="brand/robot/hola.webp" alt=""></span>
        <span class="tu-quien"><b>Tu tutor</b><span class="xp-cap"></span></span>
        <button type="button" class="tu-btn tu-voz" aria-pressed="true" aria-label="Voz del tutor" title="Voz del tutor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button>
        <button type="button" class="tu-btn tu-otra" aria-label="Empezar de nuevo esta parte" title="Empezar de nuevo esta parte"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg></button></div>
    </header>
    <div class="tu-cuerpo">
      <section class="tu-fig" aria-label="Figura de la clase"><div class="tu-tres"></div><div class="tu-maq"></div><div class="xp-stage"></div><div class="xp-read"></div><p class="xp-nota" role="status"></p></section>
      <section class="tu-chat" aria-label="Conversación con el tutor"><div class="tu-ajustes"><button type="button" class="tu-btn tu-nivel" hidden></button><button type="button" class="tu-btn tu-clasica">Ver la explicación clásica</button></div><div class="tu-msgs" role="log" aria-live="polite"></div></section>
    </div>
    <footer class="xp-foot"><button type="button" class="btn xp-next" hidden></button></footer>
  </div>`;
  const $x = q => host.querySelector(q);
  const root = $x('.tutor'), stage = $x('.xp-stage'), read = $x('.xp-read'), nota = $x('.xp-nota'), chat = $x('.tu-chat'), msgs = $x('.tu-msgs'), next = $x('.xp-next');
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  root.addEventListener('keydown', e => { if (e.target.closest?.('.tres')) e.stopPropagation(); });
  if (typeof TRES !== 'undefined' && TRES.puede()) TRES.cargar().catch(() => {});   // three.js empieza a bajar ya: ningún paso lo espera
  if (typeof ATM !== 'undefined') ATM.pon(root, lesson.id);

  // El robot acompaña con el gesto: piensa mientras pregunta, duda con un error y celebra un acierto.
  const gesto = pose => { const im = $x('.tu-av img'); if (im && !im.src.endsWith(`${pose}.webp`)) im.src = `brand/robot/${pose}.webp`; };
  const diario = () => ((st.tutorErr ||= {})[lesson.id] ||= []);
  const ideas = () => def.pasos.filter((p, k) => hechos[k] && p.tipo === 'muestra').map(p => p.idea);
  function chrome() {
    const p = def.pasos[i];
    host.querySelectorAll('.xp-segs i').forEach((seg, c) => {
      const mine = def.pasos.map((q, k) => (q.cap === c ? k : -1)).filter(k => k >= 0);
      seg.firstChild.style.width = mine.filter(k => hechos[k]).length / mine.length * 100 + '%';
      seg.classList.toggle('now', c === p.cap);
    });
    $x('.xp-cap').textContent = def.caps[p.cap];
    const niv = TUTOR_NIVELES.find(([v]) => v === st.tutorNivel), b = $x('.tu-nivel');
    b.hidden = !niv; if (niv) b.textContent = `Nivel: ${niv[1]} · cambiar`;
  }

  // --- conversación ---
  let leyendoArriba = false;
  chat.addEventListener('scroll', () => { leyendoArriba = chat.scrollHeight - chat.scrollTop - chat.clientHeight > 120; }, { passive: true });
  const baja = (forzar = false) => { if (leyendoArriba && !forzar) return; chat.scrollTo({ top: chat.scrollHeight, behavior: xpStill() ? 'auto' : 'smooth' }); };
  function burbuja(quien, html, cls = '') {
    const d = document.createElement('div');
    d.className = `tu-b tu-${quien}${cls ? ' ' + cls : ''}`;
    d.innerHTML = html;
    msgs.appendChild(d); baja(quien !== 't');
    return d;
  }
  const chk = r => { if (r !== run || muerto) throw ALTO; };
  // Espera que se puede adelantar con un toque en la conversación.
  const espera = (ms, r) => new Promise(res => {
    if (ms <= 0) return res();
    const fin = () => { clearTimeout(id); soltar = null; res(); }, id = setTimeout(fin, ms);
    timers.push(id); soltar = fin;
  }).then(() => chk(r));
  chat.addEventListener('click', e => { if (!e.target.closest('button, input, a')) { root.classList.add('tu-prisa'); soltar?.(); } });
  // Voz: encendida salvo que el estudiante la apague (S.tutorVoz = false). Se apaga y se prende en la barra.
  const conVoz = () => st.tutorVoz !== false && TUVOZ.hay() && !TUVOZ.falla;   // la voz no es movimiento: solo la apaga el botón
  const pintaVoz = () => { const b = $x('.tu-voz'); b.hidden = !TUVOZ.hay(); b.setAttribute('aria-pressed', String(st.tutorVoz !== false)); b.classList.toggle('apagada', st.tutorVoz === false); };
  // Las letras de una burbuja, una a una (cada fórmula entra entera).
  function letras(el) {
    const out = [];
    (function anda(n) {
      for (const c of [...n.childNodes]) {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const ch of c.textContent) { const sp = document.createElement('span'); sp.className = 'tu-l'; sp.textContent = ch; frag.appendChild(sp); out.push(sp); }
          c.replaceWith(frag);
        } else if (c.nodeType === 1) {
          if (c.classList.contains('katex') || c.classList.contains('katex-display')) { c.classList.add('tu-l'); out.push(c); } else anda(c);
        }
      }
    })(el);
    return out;
  }
  // Narra: las letras aparecen como si se fueran diciendo. Con voz, siguen a la voz; sin voz, a TU_LETRA ms por letra.
  // Un toque en la conversación la adelanta (y calla la voz).
  function narra(b, txt, r) {
    const ls = letras(b), N = ls.length;
    if (xpStill() || !N) {   // sin animación: el texto entero de una vez (y la voz, si está)
      ls.forEach(l => l.classList.add('on'));
      if (!N || !conVoz()) return Promise.resolve();
      return new Promise(res => { soltar = () => { TUVOZ.para(); soltar = null; res(); }; TUVOZ.di(txt).then(() => { soltar = null; res(); }); }).then(() => chk(r));
    }
    let vistas = 0, meta = 0, acabo = false, rafId = 0, voz = null;
    const muestra = n => { n = Math.min(N, n | 0); for (; vistas < n; vistas++) ls[vistas].classList.add('on'); if (vistas % 12 === 0) baja(); };
    return new Promise(res => {
      const t0 = performance.now();
      const fin = () => { cancelAnimationFrame(rafId); soltar = null; muestra(N); baja(); res(); };
      soltar = () => { acabo = true; TUVOZ.para(); fin(); };
      if (conVoz()) voz = TUVOZ.di(txt, f => { meta = f; }).then(ok => { acabo = true; if (!ok) voz = null; });
      const paso = t => {
        if (r !== run || muerto) { cancelAnimationFrame(rafId); return res(); }
        const porTiempo = (t - t0) / TU_LETRA;
        if (voz) muestra(acabo ? vistas + 3 : Math.max(vistas, Math.min(meta * N + 2, porTiempo * 0.55, N - 1)));
        else muestra(porTiempo);
        if (vistas >= N && (!voz || acabo)) return fin();
        rafId = requestAnimationFrame(paso);
      };
      rafId = requestAnimationFrame(paso);
    }).then(() => chk(r));
  }
  // El tutor escribe: primero los tres puntos, después el texto narrado letra a letra.
  async function di(txt, r, cls = '', lee = true) {   // lee: deja tiempo de lectura (sin él, cuando después viene «Sigue»)
    chk(r); txt = String(txt ?? '');
    const still = xpStill(), b = burbuja('t', '<span class="tu-dots" aria-label="Escribiendo"><i></i><i></i><i></i></span>', cls);
    root.classList.remove('tu-prisa');
    await espera(still ? 0 : Math.min(700, 280 + txt.length * 3), r);
    b.innerHTML = tex(txt); b.classList.add('tu-narra'); b.setAttribute('aria-hidden', 'true'); baja();
    try { await narra(b, txt, r); } finally { b.innerHTML = tex(txt); b.removeAttribute('aria-hidden'); }   // sin letras sueltas: el lector la lee entera
    if (!still && lee && !conVoz()) await espera(tutorLectura(txt) * 0.6, r);   // con voz, el tiempo de leer ya pasó al oírla
    b.classList.add('tu-ya'); baja();
    return b;
  }
  const yo = txt => burbuja('yo', tex(txt));
  // «Sigue»: el estudiante decide cuándo pasar a lo siguiente (cada momento de una explicación y después de cada idea).
  let pendiente = null;
  const sigue = (r, t = 'Sigue') => new Promise((res, rej) => {
    chk(r);
    const caja = burbuja('ops', `<button type="button" class="tu-op tu-sigue">${t}</button>`, 'tu-ayuda tu-avanza');
    const b = caja.firstChild;
    pendiente = () => { caja.remove(); pendiente = null; rej(ALTO); };
    b.onclick = () => { xpTick(); caja.remove(); pendiente = null; if (r !== run || muerto) return rej(ALTO); res(); };
    foco(caja);
  });
  // El foco sigue a lo que hay que responder (teclado y lector de pantalla); en pantallas táctiles no se abre el teclado solo.
  const foco = caja => { const fino = typeof matchMedia === 'function' && matchMedia('(hover: hover)').matches; (fino && caja.querySelector('input') || caja.querySelector('.tu-op:not(:disabled)'))?.focus({ preventScroll: true }); };
  // Pregunta con opciones: la equivocada recibe su pista y se vuelve a intentar; nunca se muestra la respuesta.
  async function elige(a, r) {
    await di(a.elige, r, a.final ? 'tu-final' : '');
    const caja = burbuja('ops', a.opciones.map((o, k) => `<button type="button" class="tu-op" data-k="${k}">${tex(o.t)}</button>`).join(''));
    caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', 'Elige una respuesta'); foco(caja);
    let fallos = 0;
    ahora = { pregunta: a }; gesto('think');
    for (;;) {
      const k = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op:not(:disabled)'); if (b) res(+b.dataset.k); }; });
      chk(r); xpTick();
      caja.onclick = null;
      const resp = tutorResponde(a, k);
      yo(a.opciones[k].t);
      if (resp.ok) {
        XS.idea(); caja.remove(); ahora = null; gesto(fallos ? 'bien' : 'cheer');
        racha = fallos ? 0 : racha + 1;
        const c = a.repaso || a.clave, d = diario(), ya = d.indexOf(c);
        if (c && fallos && ya < 0) d.push(c);                 // lo que costó vuelve después como calentamiento
        if (a.repaso && !fallos && ya >= 0) d.splice(ya, 1);  // y sale del diario cuando ya sale a la primera
        if (c) guarda();
        await di(`${tutorAnimo(!fallos, animos++, st.tutorNombre, racha)}${a.bien ? ' ' + a.bien : ''}`, r);
        return;
      }
      fallos++; XS.nope(); gesto('duda');
      const b = caja.querySelector(`[data-k="${k}"]`); b.disabled = true; b.classList.add('no');
      caja.classList.add('tu-espera');
      await di(resp.pista, r, 'tu-pista');
      caja.classList.remove('tu-espera'); msgs.appendChild(caja); baja(); foco(caja);   // las opciones quedan de últimas, para intentar otra vez
    }
  }
  // Escenario 3D (spec 2026-12-09-clase-3d-narrada): un solo escenario por clase; en una explicación con dibujo, el dibujo de
  // siempre corre oculto y la lámina 3D lo sigue. En los demás pasos el escenario se pausa y la figura 2D ocupa su lugar.
  let T3 = null, lam = null;
  const tresHost = $x('.tu-tres');
  async function con3d(r) {
    if (!TRES.puede() || !TRES.laminaEn(lesson.id)) return false;   // por ahora el dibujo de la explicación va en 2D
    if (!T3) {
      if (typeof THREE === 'undefined') return false;   // aún baja: este paso va en 2D (nunca se espera)
      try { T3 = TRES.monta(tresHost, { fijo: true, titulo: 'Dibujo de la explicación en 3D: arrastra para girarlo, toca una pieza' }); }
      catch (e) { TRES.apagado = true; return false; }
    }
    T3.pausa(false); root.classList.add('tu-3d');
    return true;
  }
  function sin3d() { lam?.destruye(); lam = null; root.classList.remove('tu-3d'); T3?.pausa(true); }
  // La maqueta del mundo (TRES.escenas): un acto antes de algunos pasos. El tutor invita a manipularla («gira», «toca»,
  // «arrastra») y, si hay meta, espera a que se cumpla; si no, a que el estudiante diga que ya la vio.
  let M3 = null, maq = null;
  const maqHost = $x('.tu-maq');
  async function acto3d(k, r) {
    if (!TRES.escena(lesson.id) || !TRES.escena(lesson.id).actos?.[lesson.id]?.[k] || !TRES.puede()) return;
    if (!M3) {
      if (!(await TRES.listo(1500))) return;   // la maqueta sí vale una espera corta, pero nunca larga
      chk(r);
      try { M3 = TRES.monta(maqHost, { titulo: TRES.escena(lesson.id).titulo || 'Maqueta en 3D' }); maq = TRES.maqueta(M3, lesson.id); }
      catch (e) { M3?.destruye(); M3 = null; maq = null; return; }
      M3.alDecir = t => { if (conVoz()) TUVOZ.di(t); };
    }
    sin3d();
    M3.pausa(false); root.classList.add('tu-maqueta');
    let a;
    try { a = maq.ve(k); } catch (e) { maq.suelta(); root.classList.remove('tu-maqueta'); M3.pausa(true); console.warn('maqueta', lesson.id, k, e); return; }
    gesto('hola');
    try {
      await di(a.invita, r, 'tu-invita');
      if (a.meta && maq.cumple(k)) { XS.idea(); gesto('cheer'); await di(a.meta.bien || 'Eso es.', r); }   // lo logró mientras el tutor hablaba
      else if (a.meta) {
        ahora = { maqueta: k, resuelve: () => a.meta.resuelve?.(maq.ctx) };
        await new Promise((res, rej) => {
          const id = setInterval(() => { if (r !== run || muerto) { clearInterval(id); rej(ALTO); } else if (maq.cumple(k)) { clearInterval(id); res(); } }, 200);
          timers.push(id);
          // Quien no lo logra no se queda atascado: puede seguir igual.
          const caja = burbuja('ops', '<button type="button" class="tu-op">Prefiero seguir</button>', 'tu-ayuda tu-salta');
          caja.hidden = true; const t = setTimeout(() => { caja.hidden = false; baja(); }, 25000); timers.push(t);
          caja.onclick = () => { clearInterval(id); clearTimeout(t); res(); };
          pendiente = () => { clearInterval(id); caja.remove(); pendiente = null; rej(ALTO); };
          fin3 = () => caja.remove();
        });
        fin3?.(); fin3 = null; pendiente = null; ahora = null; chk(r);
        if (maq.cumple(k)) { XS.idea(); gesto('cheer'); await di(a.meta.bien || 'Eso es.', r); }
      } else {
        ahora = { maqueta: k };
        await sigue(r, 'Ya lo vi');
        ahora = null;
      }
    } finally { maq?.suelta(); root.classList.remove('tu-maqueta'); M3?.pausa(true); }
  }
  let fin3 = null;

  // Un paso de Explora dentro de la conversación: la escena arriba, el tutor lo plantea y espera a que se cumpla.
  async function paso(k, r) {
    chk(r);
    const p = def.pasos[k], t = XP[p.tipo], sola = p.tipo === 'muestra';
    clean?.(); clean = null;
    i = mem.i = k; chrome();
    if (typeof ATM !== 'undefined') ATM.mueve(root, k);
    let s = estados[k] ?? t.ini(p), fallos = 0, dicho = null, hecho;
    const fin = new Promise(res => { hecho = res; });
    const leer = () => {
      read.innerHTML = tex(t.lee(s, p));
      const d = t.dice?.(s, p) || '';
      nota.classList.remove('aviso');
      if (!sola) nota.innerHTML = tex(d);   // en una explicación, cada momento lo dice el tutor (decir) y espera «Sigue»
    };
    const api = {
      memo, ideas,
      // La explicación le pide al tutor que diga cada frase; el momento siguiente no empieza hasta que el estudiante toca «Sigue».
      decir(txt, listo) {
        if (!sola || r !== run || k !== i || hechos[k]) return false;
        if (txt === p.texto) { timers.push(setTimeout(() => listo(true), 0)); return true; }   // la frase de entrada ya la dijo el tutor
        if (txt === dicho) return false;
        dicho = txt;
        (async () => { await di(txt, r, 'tu-mom', false); await sigue(r); listo(true); })().catch(x => { if (x !== ALTO) throw x; });
        return true;
      },
      nota: m => { if (r !== run || k !== i) return; if (!m) return leer(); fallos++; nota.classList.add('aviso'); nota.textContent = m; },
      set(ns, vivo) { if (r !== run || k !== i || (sola && hechos[k])) return; s = estados[k] = ns; leer(); if (!vivo && !hechos[k] && t.ok(s, p)) { hechos[k] = true; chrome(); hecho(); } },
    };
    const monta = () => {
      stage.onclick = null; stage.className = `xp-stage t-${p.tipo}`; nota.textContent = ''; read.innerHTML = '';
      root.classList.toggle('tu-mira', sola);
      clean = XPD[p.tipo](stage, p, s, api) || null;
      if (!sola) leer();
      XS.whoosh(1);
      if (en3d) {   // la lámina sigue al dibujo que corre oculto
        const svg = stage.querySelector('svg.xp-svg');
        if (svg) { try { lam = TRES.lamina(T3, svg); } catch (e) { sin3d(); } } else sin3d();
      }
    };
    await acto3d(k, r);
    sin3d();
    const en3d = sola && p.escena === 'dibujo' && await con3d(r);
    chk(r);
    if (sola) { await di(p.texto, r); monta(); }   // primero la frase, después corre la figura
    else { monta(); const b = await di(p.texto, r, p.tipo === 'cierre' ? '' : 'tu-turno'); if (p.tipo !== 'cierre') b.insertAdjacentHTML('afterbegin', '<small>Tu turno, arriba en la figura</small>'); }
    if (p.tipo === 'cierre') { hechos[k] = true; chrome(); return; }
    let ayuda = null;
    if (!hechos[k] && !sola) {
      const lista = tutorPistas(guion, def, k); let n = 0;
      if (lista.length) {
        ayuda = burbuja('ops', '<button type="button" class="tu-op tu-pide">Dame una pista</button>', 'tu-ayuda');
        ayuda.onclick = async e => {
          if (!e.target.closest('.tu-pide') || ayuda.classList.contains('tu-espera')) return;
          fallos++; ayuda.classList.add('tu-espera'); gesto('think');
          try { await di(tutorPista(lista, n++), r, 'tu-pista'); } catch (x) { if (x !== ALTO) throw x; return; }
          if (!ayuda.isConnected) return;
          if (n > lista.length) return ayuda.remove();
          ayuda.querySelector('.tu-pide').textContent = n < lista.length ? 'Otra pista, un poco más' : 'Sigo sin verlo';
          ayuda.classList.remove('tu-espera'); msgs.appendChild(ayuda); baja();
        };
      }
    }
    if (!hechos[k]) { ahora = { paso: k, sola, resuelve: () => api.set(t.sol(p)), falla: () => api.nota('…'), pista: () => ayuda?.querySelector('.tu-pide')?.click() }; gesto(sola ? 'hola' : 'think'); await fin; }
    ahora = null; ayuda?.remove(); pendiente?.(); chk(r);
    if (!sola) {
      XS.idea(); xpChispas(stage); gesto(fallos ? 'bien' : 'cheer');
      racha = fallos ? 0 : racha + 1;
      if (p.tipo !== 'apuesta') await di(tutorAnimo(!fallos, animos++, st.tutorNombre, racha), r);
    } else await espera(xpStill() ? 0 : 500, r);
    if (p.idea && p.tipo !== 'apuesta') {
      burbuja('t', `<span>Idea</span><p>${tex(p.idea)}</p>`, 'tu-idea');
      if (sola) await espera(xpStill() ? 0 : tutorLectura(p.idea), r);
      else await sigue(r);   // tras construir algo, la idea queda a la vista hasta que el estudiante quiera seguir
    }
  }
  // «¿Cómo vamos?»: una pausa para respirar. Quien no lo tiene claro ve otra vez la explicación.
  async function vamos(a, r) {
    await di('¿Cómo vamos hasta aquí?', r);
    const caja = burbuja('ops', '<button type="button" class="tu-op" data-k="1">Voy bien, sigamos</button><button type="button" class="tu-op" data-k="0">Muéstramelo otra vez</button>');
    foco(caja);
    const k = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op'); if (b) res(+b.dataset.k); }; });
    chk(r); caja.remove();
    yo(k ? 'Voy bien, sigamos' : 'Muéstramelo otra vez');
    if (k) return;
    if (a.otra) await di(`Te lo digo de otra manera. ${a.otra}`, r);   // otro ángulo, no la misma frase
    await di(a.otra ? 'Ahora míralo de nuevo en la figura, sin afán.' : 'Claro. Míralo de nuevo, sin afán.', r);
    estados[a.vamos] = undefined; hechos[a.vamos] = false;
    await paso(a.vamos, r);
  }
  // Nombre (opcional) y nivel: se preguntan una vez y quedan en el dispositivo.
  async function presenta(r) {
    await di('Hola. Voy a acompañarte en esta clase. ¿Cómo te llamo?', r);
    const f = burbuja('ops', `<form class="tu-nombre"><input type="text" maxlength="18" autocomplete="given-name" aria-label="Tu nombre" placeholder="Tu nombre"><button type="submit" class="tu-op">Listo</button><button type="button" class="tu-op" data-sin>Prefiero no decirlo</button></form>`);
    foco(f);
    const nombre = await new Promise(res => {
      f.querySelector('form').onsubmit = e => { e.preventDefault(); res(f.querySelector('input').value.trim().replace(/[<>&"']/g, '').slice(0, 18)); };
      f.querySelector('[data-sin]').onclick = () => res('');
    });
    chk(r); f.remove();
    st.tutorNombre = nombre;
    if (nombre) yo(nombre);
    await di(`${nombre ? `Mucho gusto, ${nombre}. ` : 'Listo, sin nombre. '}¿Cómo llegas a este tema?`, r);
    const caja = burbuja('ops', TUTOR_NIVELES.map(([v, l]) => `<button type="button" class="tu-op" data-v="${v}">${l}</button>`).join(''));
    foco(caja);
    const nivel = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op'); if (b) res(b.dataset.v); }; });
    chk(r); caja.remove();
    st.tutorNivel = nivel; guarda(); chrome();
    yo(TUTOR_NIVELES.find(([v]) => v === nivel)[1]);
    await di(nivel === 'cero' ? 'Perfecto, vamos desde el principio y sin afán.' : nivel === 'repaso' ? 'Bien. Entonces me salto el calentamiento y voy a lo que importa.' : 'Bien. Lo vamos armando y tú me dices si algo no cuadra.', r);
  }
  const fin = () => {
    next.textContent = hi !== def.pasos.length - 1 ? 'A practicar' : opts.clip?.fin ? 'Terminar' : 'A practicar';
    next.hidden = false;
    if (!xpStill()) next.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  async function clase(r, preguntaNivel) {
    try {
      msgs.innerHTML = ''; next.hidden = true; chrome();
      if (!stage.firstChild) { stage.className = 'xp-stage'; stage.innerHTML = `<div class="tu-portada"><img src="brand/robot/think.webp" alt=""><b>${esc(lesson.title || '')}</b><span>Aquí arriba va la figura. Abajo conversamos.</span></div>`; }
      if (preguntaNivel || !st.tutorNivel) await presenta(r);
      if (lo === 0) await di(guion.saludo, r);
      const repaso = tutorRepaso(guion, diario(), lo);
      if (repaso.length) {
        await di(repaso.length > 1 ? 'Antes de seguir, dos rápidas de lo que ya vimos. Es solo para calentar.' : 'Antes de seguir, una rápida de lo que ya vimos. Es solo para calentar.', r);
        for (const a of repaso) await elige(a, r);
      }
      const actos = tutorActos(def, guion, st.tutorNivel, lo, hi);
      let saltado = false;
      for (const a of actos) {
        chk(r);
        if (a.tipo === 'salta') { hechos[a.k] = true; if (!saltado) { saltado = true; await di('Esto ya lo conoces, así que lo paso de largo.', r); } continue; }
        saltado = false;
        if (a.tipo === 'paso') await paso(a.k, r);
        else if (a.tipo === 'elige') await elige(a, r);
        else if (a.tipo === 'vamos') await vamos(a, r);
        else await di(a.di, r);
      }
      chk(r);
      if (hi === def.pasos.length - 1 && guion.nota) burbuja('t', tex(guion.nota), 'tu-honesto');
      chrome(); fin();
      if (!lam) T3?.pausa(true);
    } catch (e) { if (e !== ALTO) throw e; }
  }
  const para = () => { run++; pendiente?.(); timers.forEach(clearTimeout); timers = []; soltar = null; clean?.(); clean = null; TUVOZ.para(); sin3d(); };
  function reinicia(preguntaNivel) {
    para();
    for (let k = lo; k <= hi; k++) { estados[k] = undefined; hechos[k] = false; }
    racha = 0;
    stage.innerHTML = ''; read.innerHTML = ''; nota.textContent = '';
    clase(run, preguntaNivel);
  }
  $x('.tu-otra').onclick = () => { XS.pop(); reinicia(false); };
  $x('.tu-voz').onclick = () => { XS.pop(); st.tutorVoz = st.tutorVoz === false; if (st.tutorVoz === false) TUVOZ.para(); pintaVoz(); guarda(); };
  pintaVoz();
  $x('.tu-nivel').onclick = () => { XS.pop(); reinicia(true); };
  next.onclick = () => opts.onEnd?.();
  // Volver a la explicación de siempre: Explora toma el mismo lugar, con la misma memoria de lo ya hecho.
  $x('.tu-clasica').onclick = () => {
    para(); suelta(); st.tutor = false; guarda();
    T3?.destruye(); T3 = null; maq?.destruye(); M3?.destruye(); M3 = null; maq = null;
    host.innerHTML = '';
    otro = exploraPlayer(host, lesson, course, opts);
    otro?.play();
    if (typeof toast === 'function') toast('Puedes volver a la clase con tutor en Ajustes.');
  };

  return {
    play() {
      if (otro) return otro.play();
      const listo = st.tutorNivel && def.pasos.slice(lo, hi + 1).every((_, k) => hechos[lo + k]);
      if (!listo) { for (let k = lo; k <= hi; k++) { estados[k] = undefined; hechos[k] = false; } return clase(run, false); }
      // Esta parte ya se hizo (se volvió desde un ejercicio): queda su última figura y se puede seguir o repasar.
      i = hi; chrome();
      const p = def.pasos[hi];
      stage.className = `xp-stage t-${p.tipo}`;
      clean = XPD[p.tipo](stage, p, estados[hi] ?? XP[p.tipo].sol(p), { memo, ideas, decir: () => false, nota() {}, set() {} }) || null;
      burbuja('t', xpPalabras('Esta parte ya la hicimos. Puedes seguir o repasarla desde el comienzo con la flecha de arriba.'), 'tu-ya');
      fin();
    },
    peek: () => ({ i, ahora, fin: !next.hidden, hechos: hechos.slice(lo, hi + 1) }),
    destroy() { muerto = true; para(); T3?.destruye(); T3 = null; maq?.destruye(); M3?.destruye(); M3 = null; suelta(); otro?.destroy(); host.innerHTML = ''; },
  };
}
