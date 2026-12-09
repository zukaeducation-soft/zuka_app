// Robot de la clase con tutor (spec 2026-12-09-clase-con-tutor). En la página: eval de este archivo y
//   await __tutor.run('icf-ma-lineal-1', { falla: true, nivel: 'cero', ancho: 375 })
// Monta la clase entera en un panel propio, la recorre (con `falla`, elige antes todas las equivocadas y pide ver otra vez la
// explicación) y devuelve lo que encontró: errores, desbordes y cuántas preguntas, pistas e ideas pasaron.
window.__tutor = {
  async run(id, o = {}) {
    const curso = COURSES.find(c => c.units.some(u => u.lessons.some(l => l.id === id)));
    const errores = [], oye = e => errores.push(String(e.message || e.reason || e));
    addEventListener('error', oye); addEventListener('unhandledrejection', oye);
    document.querySelector('#robot-tutor')?.remove();
    const caja = document.createElement('div');
    caja.id = 'robot-tutor'; caja.className = 'lesson lx clip-mode'; caja.dataset.leccion = id;
    caja.style.cssText = `position:fixed;left:0;top:0;z-index:9999;width:${o.ancho || 375}px;height:${o.alto || 700}px;background:var(--bg);overflow:hidden`;
    caja.innerHTML = '<div class="lesson-body is-clip" style="height:100%;padding:0"></div>';
    document.body.appendChild(caja);
    if (o.nivel) { S.tutorNivel = o.nivel; S.tutorNombre = o.nombre ?? 'Ana'; } else { delete S.tutorNivel; delete S.tutorNombre; }
    S.tutor = true; delete XP_MEM[id];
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
    const t0 = Date.now();
    while (Date.now() - t0 < (o.plazo || 60000)) {
      await new Promise(r => setTimeout(r, 40));
      const k = p.peek(); mira();
      if (k.fin || o.para?.(k, caja)) break;   // `para`: detenerse en un punto para mirarlo (con `deja: true`)
      caja.querySelector('.tu-chat').click();   // adelanta lo que se está escribiendo
      const ops = caja.querySelector('.tu-ops:not(.tu-espera)');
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
      if (k.ahora?.resuelve) { if (o.falla) k.ahora.falla(); cuenta.pasos++; k.ahora.resuelve(); }
    }
    const k = p.peek();
    const out = { termina: k.fin, hechos: k.hechos.filter(Boolean).length + ' de ' + k.hechos.length, ...cuenta,
      burbujas: caja.querySelectorAll('.tu-b').length, ideas: caja.querySelectorAll('.tu-idea').length,
      texCrudo: [...caja.querySelectorAll('.tu-b')].filter(b => /\$|\*\*/.test(b.textContent)).length,
      desbordes: [...desbordes], errores };
    removeEventListener('error', oye); removeEventListener('unhandledrejection', oye);
    if (!o.deja) { p.destroy(); caja.remove(); }
    return out;
  },
};
