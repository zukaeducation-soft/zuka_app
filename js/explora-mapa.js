// Explora · mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.
// El texto se lee arriba, oración por oración, y abajo se arma su esqueleto: la tesis, las razones que la sostienen («porque»),
// lo que diría quien no está de acuerdo («aunque») y la respuesta («pero»). Se toca una oración y luego su casilla, o se arrastra.
//   { oraciones: [{ t, rol, nota }] }   rol: 'tesis' | 'razon' | 'objecion' | 'respuesta', o nada si no entra al mapa (el tema,
//   un ejemplo, un adorno): esas llevan `nota`, que dice por qué no sostienen nada. Al llenar el mapa con algo fuera de sitio,
//   esa casilla tiembla, se explica el error y la oración vuelve al texto.
const XP_ROL = { tesis: ['Tesis', 'lo que se quiere que aceptes'], razon: ['Razón', 'porque'], objecion: ['Contraargumento', 'aunque'], respuesta: ['Respuesta', 'pero'] };
const xpMapaNodos = p => Object.keys(XP_ROL).flatMap(r => p.oraciones.filter(o => o.rol === r).map(() => r));

XP.mapa = {
  ini: p => ({ n: xpMapaNodos(p).map(() => -1) }),
  ok(s, p) {
    const N = xpMapaNodos(p);
    return new Set(s.n).size === N.length && N.every((r, i) => s.n[i] >= 0 && p.oraciones[s.n[i]].rol === r);
  },
  sol(p) {
    const usadas = new Set();
    return { n: xpMapaNodos(p).map(r => { const k = p.oraciones.findIndex((o, i) => o.rol === r && !usadas.has(i)); usadas.add(k); return k; }) };
  },
  lee: () => '',
  dice(s, p) {
    const f = s.n.filter(x => x < 0).length;
    if (f === s.n.length) return 'Toca una oración y luego su casilla del mapa, o arrástrala hasta ella.';
    if (f) return f === 1 ? 'Falta una casilla.' : `Faltan ${f} casillas.`;
    return XP.mapa.ok(s, p) ? 'Lee el mapa de arriba abajo: así se sostiene la tesis.' : 'Algo quedó fuera de sitio.';
  },
  // Por qué la oración k no va en una casilla de rol r.
  falla(p, k, r) {
    const o = p.oraciones[k];
    if (o.nota) return o.nota;
    return { tesis: 'Esa es la tesis: lo que el texto quiere que aceptes. Va arriba.', razon: 'Esa responde «¿por qué?»: es una razón que sostiene la tesis.',
      objecion: 'Eso es lo que diría quien no está de acuerdo: un contraargumento.', respuesta: 'Esa contesta al contraargumento: va después del «pero».' }[o.rol]
      || `Esa oración no es ${XP_ROL[r][0].toLowerCase()}: no sostiene nada, solo acompaña.`;
  },
};

XPD.mapa = (stage, p, s, api) => {
  const N = xpMapaNodos(p), esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let sel = null, malas = [], timer = 0, dedo = null, arrastro = false;
  stage.innerHTML = `<div class="xm"><p class="xm-texto">${p.oraciones.map((o, k) => `<button type="button" class="xm-o" data-o="${k}"><b>${k + 1}</b>${esc(o.t)}</button>`).join(' ')}</p>
    <div class="xm-mapa">${N.map((r, i) => `<div class="xm-rama r-${r}">${r === 'tesis' ? '' : `<i>${XP_ROL[r][1]}</i>`}<button type="button" class="xm-nodo" data-n="${i}"><span class="xm-rol">${XP_ROL[r][0]}</span><span class="xm-en"></span></button></div>`).join('')}</div></div>`;
  const root = stage.firstChild;
  // En el celular el mapa puede quedar más abajo que la pantalla: lo que sigue se trae a la vista.
  const mira = q => root.querySelector(q)?.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
  function pinta() {
    root.querySelectorAll('.xm-o').forEach(b => { const k = +b.dataset.o; b.classList.toggle('usada', s.n.includes(k)); b.classList.toggle('sel', sel === k); b.setAttribute('aria-pressed', sel === k); });
    root.querySelectorAll('.xm-nodo').forEach(b => {
      const i = +b.dataset.n, k = s.n[i];
      b.classList.toggle('llena', k >= 0); b.classList.toggle('mal', malas.includes(i));
      b.lastElementChild.innerHTML = k >= 0 ? `<b>${k + 1}</b>${esc(p.oraciones[k].t)}` : '';
      b.setAttribute('aria-label', `${XP_ROL[N[i]][0]}: ${k >= 0 ? p.oraciones[k].t : 'vacía'}`);
    });
    root.classList.toggle('lleva', sel != null);
  }
  // Lo que quedó fuera de sitio sigue a la vista, con su explicación, hasta el siguiente toque; entonces vuelve al texto.
  const marca = () => { malas = N.map((r, j) => (s.n[j] >= 0 && p.oraciones[s.n[j]].rol === r ? -1 : j)).filter(j => j >= 0); api.nota(XP.mapa.falla(p, s.n[malas[0]], N[malas[0]])); };
  const devuelve = () => { if (!malas.length) return; s = { n: s.n.map((x, j) => (malas.includes(j) ? -1 : x)) }; malas = []; api.nota(''); api.set(s); };
  function pon(k, i) {
    devuelve();
    const n = s.n.map(x => (x === k ? -1 : x));
    if (i >= 0) n[i] = k;
    sel = null; s = { n }; xpTick(); XS.pop(); api.nota(''); api.set(s); pinta();
    if (n.includes(-1)) mira('.xm-o:not(.usada)');
    if (!n.includes(-1) && !XP.mapa.ok(s, p)) {
      XS.nope(); marca(); pinta();
      root.closest('.xp-step')?.querySelector('.xp-nota')?.scrollIntoView?.({ block: 'nearest' });   // la explicación del error, a la vista
    }
  }
  root.onclick = e => {
    if (arrastro) { arrastro = false; return; }
    const o = e.target.closest('.xm-o'), nodo = e.target.closest('.xm-nodo');
    if (o) { const k = +o.dataset.o; if (malas.length) { devuelve(); pinta(); } if (s.n.includes(k)) return pon(k, -1); sel = sel === k ? null : k; XS.tick(2); pinta(); if (sel != null) mira('.xm-nodo:not(.llena)'); return; }
    if (!nodo) return;
    const i = +nodo.dataset.n;
    if (sel != null) pon(sel, i); else if (malas.length) { devuelve(); pinta(); } else if (s.n[i] >= 0) pon(s.n[i], -1);
  };
  // Arrastrar una oración hasta su casilla.
  root.onpointerdown = e => { const b = e.target.closest('.xm-o'); if (!b || dedo || s.n.includes(+b.dataset.o)) return; dedo = { id: e.pointerId, k: +b.dataset.o, b, x: e.clientX, y: e.clientY, g: null }; };
  const mueve = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    if (!dedo.g) {
      if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
      dedo.g = document.createElement('div'); dedo.g.className = 'xm-fantasma'; dedo.g.textContent = `${dedo.k + 1} · ${p.oraciones[dedo.k].t}`;
      document.body.appendChild(dedo.g); dedo.b.classList.add('sel');
    }
    e.preventDefault();
    dedo.g.style.left = `${e.clientX / zk()}px`; dedo.g.style.top = `${e.clientY / zk()}px`;   // píxeles de la interfaz (zoom en computador)
    const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    root.querySelectorAll('.sobre').forEach(x => x !== q && x.classList.remove('sobre'));
    if (q && root.contains(q)) q.classList.add('sobre');
    const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
    if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
  };
  const deja = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const d = dedo; dedo = null;
    root.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
    if (!d.g) return;
    d.g.remove(); arrastro = true; setTimeout(() => { arrastro = false; }, 60);
    const q = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    if (q && root.contains(q)) pon(d.k, +q.dataset.n); else pinta();
  };
  window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
  pinta();
  if (!s.n.includes(-1) && !XP.mapa.ok(s, p)) setTimeout(() => { marca(); pinta(); }, 0);   // se volvió a un mapa lleno y equivocado: se explica otra vez
  return () => { clearTimeout(timer); dedo?.g?.remove(); window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); };
};
