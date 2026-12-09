// Robot del escenario 3D (spec 2026-12-09-clase-3d-narrada). En la página (fetch + eval):
//   await __tres.lamina('icf-ma-lineal-1', 5, { ancho: 375, alto: 480 })  → monta el dibujo del paso 5 (todos sus momentos) en 3D
//   await __tres.maqueta('icf-cn-electrico-1', 3)                          → monta la maqueta del mundo en el estado de ese paso
//   __tres.pasos('icf-ma-lineal-1')                                       → índices de las explicaciones con dibujo
//   __tres.cierra()
window.__tres = {
  caja(o = {}) {
    document.getElementById('robot-tres')?.remove();
    const c = document.createElement('div');
    c.id = 'robot-tres'; c.className = 'explora tutor tu-3d';
    c.style.cssText = `position:fixed;left:0;top:0;z-index:9999;width:${o.ancho || 375}px;height:${o.alto || 480}px;background:var(--bg)`;
    c.innerHTML = '<div class="tu-fig" style="position:absolute;inset:0"><div class="tu-tres"></div><div class="xp-stage"></div></div>';
    document.body.appendChild(c);
    return c;
  },
  pasos: id => EXPLORA[id].pasos.map((p, k) => (p.tipo === 'muestra' && p.escena === 'dibujo' ? k : -1)).filter(k => k >= 0),
  async lamina(id, k, o = {}) {
    this.cierra();
    const c = this.caja(o), p = EXPLORA[id].pasos[k];
    await TRES.listo();
    const T = this.T = TRES.monta(c.querySelector('.tu-tres'), { fijo: true });
    const v = Object.assign({}, p.en?.v, ...p.momentos.slice(0, (o.momento ?? p.momentos.length - 1) + 1).map(m => m.v || {}));
    const en = { ...p.en, momentos: p.momentos };
    const st = c.querySelector('.xp-stage');
    this.lim = XPD[p.escena](st, en, { v }, { set() {}, nota() {}, memo: {} });
    await new Promise(r => setTimeout(r, 120));
    this.lam = TRES.lamina(T, st.querySelector('svg.xp-svg'));
    return { piezas: st.querySelectorAll('svg *').length };
  },
  async maqueta(id, k, o = {}) {
    this.cierra();
    const c = this.caja(o);
    await TRES.listo();
    const T = this.T = TRES.monta(c.querySelector('.tu-tres'), { titulo: 'maqueta' });
    this.maq = TRES.maqueta(T, id);
    this.maq?.ve(k, EXPLORA[id].pasos[k]);
    return !!this.maq;
  },
  // Recorre todos los actos de todas las maquetas con three.js de verdad: pon, unos cuadros, resuelve y la meta cumplida.
  // Devuelve la lista de problemas (vacía = bien). `await __tres.todas('icf-ma-')`.
  async todas(prefijo = 'icf-', o = {}) {
    const malos = [], err = [];
    const oye = e => err.push(String(e.message || e.reason || e));
    addEventListener('error', oye); addEventListener('unhandledrejection', oye);
    const espera = ms => new Promise(r => setTimeout(r, ms));
    for (const mundo of Object.keys(TRES.escenas).filter(m => m.startsWith(prefijo))) {
      for (const [id, actos] of Object.entries(TRES.escenas[mundo].actos || {})) {
        for (const k of Object.keys(actos)) {
          err.length = 0;
          try {
            await this.maqueta(id, +k, o);
            await espera(o.ms ?? 160);
            const m = this.maq, a = m.acto(+k);
            if (a.meta) {
              if (m.cumple(+k)) malos.push(`${id}#${k}: meta cumplida sin hacer nada`);
              a.meta.resuelve(m.ctx); await espera(60);
              if (!m.cumple(+k)) malos.push(`${id}#${k}: resuelve no cumple la meta`);
            }
            const raiz = document.querySelector('#robot-tres .tres');
            for (const e of raiz.querySelectorAll('.tres-etq')) if (/NaN|undefined|\[object/.test(e.textContent)) malos.push(`${id}#${k}: etiqueta «${e.textContent}»`);
            const vis = [...raiz.querySelectorAll('.tres-etq')].filter(e => e.style.display !== 'none').length;
            if (vis > (o.maxEtq ?? 9)) malos.push(`${id}#${k}: ${vis} etiquetas a la vez`);
          } catch (e) { malos.push(`${id}#${k}: ${e.message}`); }
          for (const e of err) malos.push(`${id}#${k}: ${e}`);
          this.cierra();
        }
      }
    }
    removeEventListener('error', oye); removeEventListener('unhandledrejection', oye);
    return malos;
  },
  // Hoja de contactos: cada acto (de las vistas pedidas) en miniatura, con su vista y sus etiquetas.
  // `await __tres.galeria('icf-ma-', { vistas: ['frente', 'arriba'] })`; después `__tres.hoja(n)` muestra la página n.
  async galeria(prefijo = 'icf-', o = {}) {
    const fotos = this.fotos = [];
    for (const mundo of Object.keys(TRES.escenas).filter(m => m.startsWith(prefijo))) {
      for (const [id, actos] of Object.entries(TRES.escenas[mundo].actos || {})) {
        for (const k of Object.keys(actos)) {
          if (o.solo && !o.solo.includes(`${id}#${k}`)) continue;
          if (o.vistas && !o.vistas.includes(TRES.vistaDe(id, +k)) && !(o.vistas.includes('plano') && TRES.vistaDe(id, +k) !== '3d')) continue;
          try {
            await this.maqueta(id, +k, { ancho: o.ancho || 375, alto: o.alto || 470 });
            await new Promise(r => setTimeout(r, o.ms ?? 700));
            fotos.push({ id, k, v: this.T.vistaActual(), src: this.T.foto(0.6) });
          } catch (e) { fotos.push({ id, k, v: 'error ' + e.message, src: '' }); }
          this.cierra();
        }
      }
    }
    return fotos.length;
  },
  hoja(n = 0, por = 24) {
    document.getElementById('robot-hoja')?.remove();
    const d = document.createElement('div');
    d.id = 'robot-hoja';
    d.style.cssText = 'position:fixed;inset:0;z-index:10000;background:#fff;display:grid;grid-template-columns:repeat(8,1fr);gap:4px;padding:4px;overflow:auto';
    d.innerHTML = this.fotos.slice(n * por, (n + 1) * por).map(f => `<figure style="margin:0;font:10px sans-serif;color:#000"><img src="${f.src}" style="width:100%;border:1px solid #ccc"><figcaption>${f.id.replace('icf-', '')} ${f.k} · ${f.v}</figcaption></figure>`).join('');
    document.body.appendChild(d);
    return Math.ceil(this.fotos.length / por);
  },
  cierra() { this.lam?.destruye(); this.lim?.(); this.maq?.destruye?.(); this.T?.destruye(); this.T = this.lam = this.lim = this.maq = null; document.getElementById('robot-tres')?.remove(); },
};
