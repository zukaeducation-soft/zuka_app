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
    (g.antes || []).filter(va).forEach(a => out.push(tuActo(a)));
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
function tutorAnimo(aLaPrimera, n, nombre) {
  const l = TU_ANIMO[aLaPrimera ? 'primera' : 'tras'], t = l[n % l.length];
  return nombre && n % 3 === 0 ? `${nombre}, ${t[0].toLowerCase()}${t.slice(1)}` : t;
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
    if (a.vamos != null) { if (def.pasos[a.vamos]?.tipo !== 'muestra') mal.push(`${donde}: «¿cómo vamos?» debe apuntar a una explicación`); return; }
    texto(a.di, donde);
  };
  texto(guion.saludo, 'saludo');
  for (const [k, g] of Object.entries(guion.pasos || {})) {
    if (!(+k >= 0 && +k < n)) { mal.push(`paso ${k}: no existe en la explicación`); continue; }
    (g.antes || []).forEach((a, j) => acto(a, `paso ${k}, antes ${j + 1}`));
    (g.despues || []).forEach((a, j) => acto(a, `paso ${k}, después ${j + 1}`));
  }
  for (const [nivel, l] of Object.entries(guion.salta || {})) {
    if (nivel === 'cero') mal.push('quien empieza de cero no se salta nada');
    for (const k of l) if (!def.pasos[k] || def.pasos[k].tipo === 'cierre') mal.push(`salta ${k}: no se puede saltar`);
  }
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
  let run = 0, muerto = false, clean = null, i = lo, otro = null, soltar = null, animos = 0, timers = [], ahora = null;   // ahora: lo que se espera del estudiante (para el robot)

  const lesEl = host.closest('.lesson');
  lesEl?.classList.add('has-explora');
  const keys = e => {
    if (!['Enter', ' ', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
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
        <button type="button" class="tu-btn tu-otra" aria-label="Empezar de nuevo esta parte" title="Empezar de nuevo esta parte"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg></button></div>
    </header>
    <div class="tu-cuerpo">
      <section class="tu-fig" aria-label="Figura de la clase"><div class="xp-stage"></div><div class="xp-read"></div><p class="xp-nota" role="status"></p></section>
      <section class="tu-chat" aria-label="Conversación con el tutor"><div class="tu-ajustes"><button type="button" class="tu-btn tu-nivel" hidden></button><button type="button" class="tu-btn tu-clasica">Ver la explicación clásica</button></div><div class="tu-msgs" role="log" aria-live="polite"></div></section>
    </div>
    <footer class="xp-foot"><button type="button" class="btn xp-next" hidden></button></footer>
  </div>`;
  const $x = q => host.querySelector(q);
  const root = $x('.tutor'), stage = $x('.xp-stage'), read = $x('.xp-read'), nota = $x('.xp-nota'), chat = $x('.tu-chat'), msgs = $x('.tu-msgs'), next = $x('.xp-next');
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  if (typeof ATM !== 'undefined') ATM.pon(root, lesson.id);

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
  const baja = () => { chat.scrollTo({ top: chat.scrollHeight, behavior: xpStill() ? 'auto' : 'smooth' }); };
  function burbuja(quien, html, cls = '') {
    const d = document.createElement('div');
    d.className = `tu-b tu-${quien}${cls ? ' ' + cls : ''}`;
    d.innerHTML = html;
    msgs.appendChild(d); baja();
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
  // El tutor escribe: primero los tres puntos, después el texto palabra a palabra.
  async function di(txt, r, cls = '') {
    chk(r);
    const still = xpStill(), b = burbuja('t', '<span class="tu-dots" aria-label="Escribiendo"><i></i><i></i><i></i></span>', cls);
    root.classList.remove('tu-prisa');
    await espera(still ? 0 : Math.min(900, 240 + txt.length * 5), r);
    b.innerHTML = xpPalabras(txt, 26); baja();
    await espera(still ? 0 : b.querySelectorAll('.xp-w').length * 26 + 320, r);
    b.classList.add('tu-ya'); baja();
    return b;
  }
  const yo = txt => burbuja('yo', tex(txt));
  // El foco sigue a lo que hay que responder (teclado y lector de pantalla); en pantallas táctiles no se abre el teclado solo.
  const foco = caja => { const fino = typeof matchMedia === 'function' && matchMedia('(hover: hover)').matches; (fino && caja.querySelector('input') || caja.querySelector('.tu-op:not(:disabled)'))?.focus({ preventScroll: true }); };
  // Pregunta con opciones: la equivocada recibe su pista y se vuelve a intentar; nunca se muestra la respuesta.
  async function elige(a, r) {
    await di(a.elige, r, a.final ? 'tu-final' : '');
    const caja = burbuja('ops', a.opciones.map((o, k) => `<button type="button" class="tu-op" data-k="${k}">${tex(o.t)}</button>`).join(''));
    caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', 'Elige una respuesta'); foco(caja);
    let fallos = 0;
    ahora = { pregunta: a };
    for (;;) {
      const k = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op:not(:disabled)'); if (b) res(+b.dataset.k); }; });
      chk(r); xpTick();
      caja.onclick = null;
      const resp = tutorResponde(a, k);
      yo(a.opciones[k].t);
      if (resp.ok) {
        XS.idea(); caja.remove(); ahora = null;
        await di(`${tutorAnimo(!fallos, animos++, st.tutorNombre)}${a.bien ? ' ' + a.bien : ''}`, r);
        return;
      }
      fallos++; XS.nope();
      const b = caja.querySelector(`[data-k="${k}"]`); b.disabled = true; b.classList.add('no');
      caja.classList.add('tu-espera');
      await di(resp.pista, r, 'tu-pista');
      caja.classList.remove('tu-espera'); msgs.appendChild(caja); baja(); foco(caja);   // las opciones quedan de últimas, para intentar otra vez
    }
  }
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
      if (!sola) { nota.innerHTML = tex(d); return; }
      if (s.n > 0 && d && d !== dicho) { dicho = d; burbuja('t', xpPalabras(d, 30), 'tu-mom'); }   // cada momento de la explicación, un mensaje
    };
    const api = {
      memo, ideas, decir: () => false,
      nota: m => { if (r !== run || k !== i) return; if (!m) return leer(); fallos++; nota.classList.add('aviso'); nota.textContent = m; },
      set(ns, vivo) { if (r !== run || k !== i || (sola && hechos[k])) return; s = estados[k] = ns; leer(); if (!vivo && !hechos[k] && t.ok(s, p)) { hechos[k] = true; chrome(); hecho(); } },
    };
    const monta = () => {
      stage.onclick = null; stage.className = `xp-stage t-${p.tipo}`; nota.textContent = ''; read.innerHTML = '';
      root.classList.toggle('tu-mira', sola);
      clean = XPD[p.tipo](stage, p, s, api) || null;
      if (!sola) leer();
      XS.whoosh(1);
    };
    if (sola) { await di(p.texto, r); monta(); }   // primero la frase, después corre la figura
    else { monta(); const b = await di(p.texto, r, p.tipo === 'cierre' ? '' : 'tu-turno'); if (p.tipo !== 'cierre') b.insertAdjacentHTML('afterbegin', '<small>Tu turno, arriba en la figura</small>'); }
    if (p.tipo === 'cierre') { hechos[k] = true; chrome(); return; }
    if (!hechos[k]) { ahora = { paso: k, resuelve: () => api.set(t.sol(p)), falla: () => api.nota('…') }; await fin; }
    ahora = null; chk(r);
    if (!sola) {
      XS.idea(); xpChispas(stage);
      if (p.tipo !== 'apuesta') await di(tutorAnimo(!fallos, animos++, st.tutorNombre), r);
    } else await espera(xpStill() ? 0 : 500, r);
    if (p.idea && p.tipo !== 'apuesta') { burbuja('t', `<span>Idea</span><p>${tex(p.idea)}</p>`, 'tu-idea'); await espera(xpStill() ? 0 : 700, r); }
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
    await di('Claro. Míralo de nuevo, sin afán.', r);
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
    } catch (e) { if (e !== ALTO) throw e; }
  }
  const para = () => { run++; timers.forEach(clearTimeout); timers = []; soltar = null; clean?.(); clean = null; };
  function reinicia(preguntaNivel) {
    para();
    for (let k = lo; k <= hi; k++) { estados[k] = undefined; hechos[k] = false; }
    stage.innerHTML = ''; read.innerHTML = ''; nota.textContent = '';
    clase(run, preguntaNivel);
  }
  $x('.tu-otra').onclick = () => { XS.pop(); reinicia(false); };
  $x('.tu-nivel').onclick = () => { XS.pop(); reinicia(true); };
  next.onclick = () => opts.onEnd?.();
  // Volver a la explicación de siempre: Explora toma el mismo lugar, con la misma memoria de lo ya hecho.
  $x('.tu-clasica').onclick = () => {
    para(); suelta(); st.tutor = false; guarda();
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
    destroy() { muerto = true; para(); suelta(); otro?.destroy(); host.innerHTML = ''; },
  };
}
