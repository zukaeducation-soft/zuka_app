// Robot de la clase con tutor (spec 2026-12-09-clase-con-tutor). En la página: eval de este archivo y
//   await __tutor.run('icf-ma-lineal-1', { falla: true, nivel: 'cero', ancho: 375 })
// Monta la clase entera en un panel propio, la recorre (con `falla`, elige antes todas las equivocadas y pide ver otra vez la
// explicación) y devuelve lo que encontró: errores, desbordes y cuántas preguntas, pistas e ideas pasaron.
// `__tutor.todas(prefijo, o)` recorre en modo rápido todas las lecciones con guion que empiezan así y devuelve las que fallan.
window.__tutor = {
  async run(id, o = {}) {
    const curso = COURSES.find(c => c.units.some(u => u.lessons.some(l => l.id === id)));
    const errores = [], oye = e => errores.push(String(e.message || e.reason || e));
    addEventListener('error', oye); addEventListener('unhandledrejection', oye);
    const nombre = o.caja || 'robot-tutor';   // `caja`: otro id, para correr varias a la vez
    document.getElementById(nombre)?.remove();
    const caja = document.createElement('div');
    caja.id = nombre; caja.className = 'lesson lx clip-mode'; caja.dataset.leccion = id;
    caja.style.cssText = `position:fixed;left:0;top:0;z-index:9999;width:${o.ancho || 375}px;height:${o.alto || 700}px;background:var(--bg);overflow:hidden`;
    caja.innerHTML = '<div class="lesson-body is-clip" style="height:100%;padding:0"></div>';
    document.body.appendChild(caja);
    if (o.nivel) { S.tutorNivel = o.nivel; S.tutorNombre = o.nombre ?? 'Ana'; } else { delete S.tutorNivel; delete S.tutorNombre; }
    S.tutor = true; delete XP_MEM[id];
    const quieto = window.matchMedia;   // `rapido`: como con «reducir movimiento» (sin animaciones ni esperas), para recorrer muchas lecciones
    const parcha = o.rapido && !window.matchMedia.robot;
    if (parcha) window.matchMedia = Object.assign(q => (/reduced-motion: reduce/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {} } : quieto.call(window, q)), { robot: true });
    let fin = false;
    const p = tutorPlayer(caja.firstChild, { id, clip: {} }, curso, { onEnd: () => { fin = true; } });
    if (!p) return { error: 'sin clase con tutor' };
    p.play();
    const cuenta = { preguntas: 0, pistas: 0, pasos: 0, repetidas: 0 }, desbordes = new Set(), vistos = new Set();
    const mira = () => {
      const r = caja.getBoundingClientRect();
      if (caja.querySelector('.tutor').scrollWidth > caja.clientWidth + 1) desbordes.add('la clase es más ancha que la pantalla');
      caja.querySelectorAll('.tu-b, .tu-op, .xp-stage > *, .tu-btn').forEach(e => {
        const b = e.getBoundingClientRect();
        if (b.width && (b.right > r.right + 1 || b.left < r.left - 1)) desbordes.add(`${e.className}: se sale por un lado`);
      });
      const fig = caja.querySelector('.tu-fig').getBoundingClientRect(), chat = caja.querySelector('.tu-chat').getBoundingClientRect();
      if (chat.height < 150) desbordes.add(`conversación de ${Math.round(chat.height)} px de alto`);
      if (fig.height > r.height * 0.62 && r.width < 900) desbordes.add(`figura de ${Math.round(fig.height)} px`);
    };
    const t0 = Date.now(); let vueltas = 0;
    while (Date.now() - t0 < (o.plazo || 60000)) {
      await new Promise(r => setTimeout(r, o.rapido ? 8 : 40));
      const k = p.peek(); if (!o.rapido || ++vueltas % 6 === 0) mira();
      if (k.fin || o.para?.(k, caja)) break;   // `para`: detenerse en un punto para mirarlo (con `deja: true`)
      caja.querySelector('.tu-chat').click();   // adelanta lo que se está escribiendo
      const sig = caja.querySelector('.tu-sigue');
      if (sig) { cuenta.sigue = (cuenta.sigue || 0) + 1; sig.click(); continue; }
      const ops = caja.querySelector('.tu-ops:not(.tu-espera):not(.tu-ayuda)');
      if (ops) {
        const form = ops.querySelector('form');
        if (form) { form.querySelector('input').value = o.nombre ?? 'Ana'; form.requestSubmit(); continue; }
        const nivel = ops.querySelector('[data-v]');
        if (nivel) { ops.querySelector(`[data-v="${o.pide || 'cero'}"]`).click(); continue; }
        if (k.ahora?.pregunta) {
          const a = k.ahora.pregunta, mala = a.opciones.findIndex((x, j) => !x.ok && !ops.querySelector(`[data-k="${j}"]`).disabled);
          const j = o.falla && mala >= 0 ? mala : a.opciones.findIndex(x => x.ok);
          if (j === mala && o.falla) cuenta.pistas++; else cuenta.preguntas++;
          ops.querySelector(`[data-k="${j}"]`).click(); continue;
        }
        const otra = o.falla && !vistos.has(k.i);   // «¿cómo vamos?»: una vez pide verla otra vez
        vistos.add(k.i); if (otra) cuenta.repetidas++;
        ops.querySelector(`[data-k="${otra ? 0 : 1}"]`).click(); continue;
      }
      if (k.ahora?.resuelve && !k.ahora.sola) {
        const pide = caja.querySelector('.tu-ayuda:not(.tu-espera) .tu-pide');   // con `falla`, antes pide todas las pistas
        if (o.falla && pide) { cuenta.ayudas = (cuenta.ayudas || 0) + 1; pide.click(); continue; }
        if (o.falla && caja.querySelector('.tu-ayuda.tu-espera')) continue;
        if (o.falla) k.ahora.falla(); cuenta.pasos++; k.ahora.resuelve();
      }
    }
    const k = p.peek();
    const out = { termina: k.fin, hechos: k.hechos.filter(Boolean).length + ' de ' + k.hechos.length, ...cuenta,
      burbujas: caja.querySelectorAll('.tu-b').length, ideas: caja.querySelectorAll('.tu-idea').length,
      texCrudo: [...caja.querySelectorAll('.tu-b')].filter(b => /\$|\*\*/.test(b.textContent)).length,
      desbordes: [...desbordes], errores };
    removeEventListener('error', oye); removeEventListener('unhandledrejection', oye);
    if (parcha) window.matchMedia = quieto;
    if (!o.deja) { p.destroy(); caja.remove(); }
    return out;
  },
  async todas(prefijo = 'icf-', o = {}) {
    const malas = this.malas = {}, ids = o.ids || Object.keys(TUTOR).filter(id => id.startsWith(prefijo) && !(o.desde && o.desde.includes(id))), cola = [...ids];
    this.hechas = 0;
    const real = window.matchMedia;   // un solo parche para todas: si cada lección lo quitara al terminar, las demás volverían a animar
    window.matchMedia = Object.assign(q => (/reduced-motion: reduce/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {} } : real.call(window, q)), { robot: true });
    const obrero = async w => {
      for (let id; (id = cola.shift());) {
        let r; try { r = await this.run(id, { rapido: true, falla: true, nivel: 'cero', ancho: 360, alto: 680, plazo: 300000, ...o, caja: `robot-tutor-${w}` }); } catch (e) { r = { error: String(e.message || e) }; }
        if (r.error || !r.termina || r.errores?.length || r.desbordes?.length || r.texCrudo) malas[id] = r;
        this.hechas++;
      }
    };
    try { await Promise.all(Array.from({ length: o.obreros || 6 }, (_, w) => obrero(w))); } finally { window.matchMedia = real; }
    return { revisadas: ids.length, malas };
  },
};
