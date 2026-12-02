// Explora · inglés en situación (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-mapa.js.
// El idioma del examen pasa en lugares: alguien pregunta en un paradero, un aviso cuelga en una piscina. Dos escenas:
//   charla    una conversación con huecos; se arrastra (o se toca) la respuesta natural a cada hueco.
//             { lugar: { en, es }, quien: [nombre, nombre], turnos: [{ de, t, es } | { de, hueco }], fichas: [{ t, es, ok | nota }] }
//             `ok`: el hueco donde va; sin `ok` es la respuesta que suena parecida y no contesta: su `nota` dice por qué.
//   letrero   avisos que se cuelgan en el lugar donde se verían.
//             { lugares: [clave de XP_LUGAR…], avisos: [{ t, es, ok, clave, nota }] }   `clave`: la palabra que delata el lugar.
// Lo que queda fuera de sitio tiembla, se explica y vuelve con el siguiente toque. Al acertar aparece el sentido en español.
const XP_LUGAR = {
  library: { en: 'library', es: 'biblioteca', d: 'M12 7v12M12 7c-2-1.5-5-2-8-2v12c3 0 6 .5 8 2 2-1.5 5-2 8-2V5c-3 0-6 .5-8 2z' },
  pool: { en: 'swimming pool', es: 'piscina', d: 'M3 16c2 0 2-1.5 4.5-1.5S10 16 12 16s2-1.5 4.5-1.5S19 16 21 16M3 20c2 0 2-1.5 4.5-1.5S10 20 12 20s2-1.5 4.5-1.5S19 20 21 20M8 12V5a2 2 0 0 1 4 0M14 12V5a2 2 0 0 1 4 0M8 9h6' },
  restaurant: { en: 'restaurant', es: 'restaurante', d: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 2-2 6 0 9v9' },
  market: { en: 'market', es: 'plaza de mercado', d: 'M4 10h16l-2 10H6zM8 10l4-6 4 6' },
  aquarium: { en: 'aquarium', es: 'acuario', d: 'M3 12c3-5 9-5 13 0-4 5-10 5-13 0zM16 12l5-4v8zM7.5 11h.01' },
  park: { en: 'park', es: 'parque', d: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 14v7M5 21h14' },
  hospital: { en: 'hospital', es: 'hospital', d: 'M5 21V5h14v16M3 21h18M12 8v6M9 11h6' },
  hotel: { en: 'hotel', es: 'hotel', d: 'M3 18v-8M3 14h18v4M21 18v-6a3 3 0 0 0-3-3h-7v5M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z' },
  shop: { en: 'clothes shop', es: 'tienda de ropa', d: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2' },
  airport: { en: 'airport', es: 'aeropuerto', d: 'M3 14l18-6-2 4-5 2-3 6-2-1 1-5-4 1-2 2z' },
};

// La situación dibujada (piezas XLAB): un letrero que nombra el lugar, lo que hay allí y las dos personas que hablan, con la
// ropa del color de sus globos. `XP_ESCENA[clave] = [fondo, texto del letrero, tipo de letrero, edificio u objeto]`.
const XP_ESCENA = {
  paradero: ['ciudad', 'BUS STOP', 'azul'], colegio: ['campo', 'SCHOOL', 'verde', 'colegio'], tienda: ['mesa', 'SHOP', 'rojo'],
  ropa: ['mesa', 'CLOTHES', 'azul'], cafe: ['mesa', 'CAFÉ', 'verde'], calle: ['ciudad', 'MAIN STREET', 'verde', 'casa'],
  medico: ['lab', 'DOCTOR', 'azul'], club: ['campo', 'SPORTS CLUB', 'rojo'], casa: ['campo', 'HOME', 'metal', 'casa'], mercado: ['ciudad', 'MARKET', 'peligro'],
};
const XP_ROPA = ['#2f6fd0', '#e0782a'];
function xpEscena(clave) {
  const E = XP_ESCENA[clave];
  if (!E || typeof XLAB === 'undefined') return '';
  const [fondo, texto, tipo, edif] = E, yM = 86, w = Math.max(74, texto.length * 8 + 26);
  return `<svg class="xp-svg xd xc-foto" viewBox="0 0 340 108" role="img" aria-label="${texto}">${XLAB.foto((edif ? XLAB.edificio(276, yM + 4, 92, edif) : '')
    + XLAB.aviso(16, 12, w, 30, [texto], tipo, { poste: yM - 38 }) + XLAB.persona(150, yM + 12, 0.82, XP_ROPA[0]) + XLAB.persona(206, yM + 12, 0.82, XP_ROPA[1]), 108, fondo, yM)}</svg>`;
}

// Lógica común: piezas (fichas o avisos) que van a un destino (hueco o lugar). Estado: d[pieza] = destino o −1.
function xpEncaja(piezas, destinos, textos) {
  const T = {
    ini: p => ({ d: piezas(p).map(() => -1) }),
    ok: (s, p) => piezas(p).every((f, k) => (f.ok == null ? s.d[k] < 0 : s.d[k] === f.ok)),
    sol: p => ({ d: piezas(p).map(f => (f.ok == null ? -1 : f.ok)) }),
    lee: () => '',
    llenos: (s, p) => new Set(s.d.filter(x => x >= 0)).size === destinos(p),
    falla: (p, k) => piezas(p)[k].nota || textos.otra,
    dice(s, p) {
      const f = destinos(p) - new Set(s.d.filter(x => x >= 0)).size;
      if (f === destinos(p)) return textos.empieza;
      if (f) return f === 1 ? textos.una : textos.varias.replace('#', f);
      return T.ok(s, p) ? textos.bien : 'Algo quedó fuera de sitio.';
    },
  };
  return T;
}
const xpTurnosHuecos = p => p.turnos.filter(x => x.hueco != null).length;
XP.charla = xpEncaja(p => p.fichas, xpTurnosHuecos, { otra: 'Esa respuesta sirve, pero para otra pregunta de la conversación.',
  empieza: 'Toca una respuesta y luego su hueco en la conversación, o arrástrala.', una: 'Falta un hueco.', varias: 'Faltan # huecos.',
  bien: 'Así suena natural. Debajo de cada frase quedó lo que quiere decir.' });
XP.letrero = xpEncaja(p => p.avisos, p => p.lugares.length, { otra: 'Ese aviso se vería en otro lugar: busca la palabra que lo delata.',
  empieza: 'Toca un aviso y luego el lugar donde lo verías, o arrástralo.', una: 'Falta un lugar.', varias: 'Faltan # lugares.',
  bien: 'Cada aviso en su lugar. La palabra resaltada es la que lo delata.' });

// La interacción común: `pieza` y `destino` son selectores; `pinta()` redibuja la piel.
function xpEncajaUI(root, tipo, p, estado, api, pinta) {
  const T = XP[tipo], P = tipo === 'charla' ? p.fichas : p.avisos;
  const U = { s: estado, sel: null, malas: [] };
  let dedo = null, arrastro = false, fallos = 0;
  const en = t => U.s.d.indexOf(t);   // la pieza que hay en el destino t
  const marca = () => { U.malas = P.map((f, k) => (U.s.d[k] >= 0 && U.s.d[k] !== f.ok ? k : -1)).filter(k => k >= 0); api.nota(++fallos > 1 && p.pista ? p.pista : T.falla(p, U.malas[0])); };   // al segundo tropiezo, la pista
  const devuelve = () => { if (!U.malas.length) return; U.s = { d: U.s.d.map((x, k) => (U.malas.includes(k) ? -1 : x)) }; U.malas = []; api.nota(''); api.set(U.s); };
  const mira = q => root.querySelector(q)?.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
  function pon(k, t) {
    devuelve();
    const d = U.s.d.map((x, j) => (j === k ? t : x === t && t >= 0 ? -1 : x));
    U.sel = null; U.s = { d }; xpTick(); XS.pop(); api.nota(''); api.set(U.s);
    if (T.llenos(U.s, p) && !T.ok(U.s, p)) { XS.nope(); marca(); root.closest('.xp-step')?.querySelector('.xp-nota')?.scrollIntoView?.({ block: 'nearest' }); }
    pinta(U);
    if (!T.llenos(U.s, p)) mira('.xc-f');
  }
  root.onclick = e => {
    if (arrastro) { arrastro = false; return; }
    const f = e.target.closest('.xc-f'), d = e.target.closest('[data-t]');
    if (U.malas.length) { devuelve(); pinta(U); if (!f) return; }
    if (f && !f.closest('[data-t]')) { const k = +f.dataset.k; U.sel = U.sel === k ? null : k; XS.tick(2); pinta(U); if (U.sel != null) mira('[data-t]:not(.llena)'); return; }
    if (!d) return;
    const t = +d.dataset.t;
    if (U.sel != null) pon(U.sel, t); else if (en(t) >= 0) pon(en(t), -1);
  };
  root.onpointerdown = e => { const b = e.target.closest('.xc-f'); if (!b || dedo || b.closest('[data-t]')) return; dedo = { id: e.pointerId, k: +b.dataset.k, b, x: e.clientX, y: e.clientY, g: null }; };
  const mueve = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    if (!dedo.g) {
      if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
      dedo.g = document.createElement('div'); dedo.g.className = 'xm-fantasma xc-fantasma'; dedo.g.textContent = P[dedo.k].t;
      document.body.appendChild(dedo.g); dedo.b.classList.add('sel');
    }
    e.preventDefault();
    dedo.g.style.left = `${e.clientX / zk()}px`; dedo.g.style.top = `${e.clientY / zk()}px`;   // píxeles de la interfaz (zoom en computador)
    const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]');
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
    const q = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]');
    if (q && root.contains(q)) pon(d.k, +q.dataset.t); else pinta(U);
  };
  window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
  pinta(U);
  // Se volvió a un paso lleno y equivocado: se explica otra vez (después de que el reproductor escriba su frase; no cuenta como otro fallo).
  if (T.llenos(U.s, p) && !T.ok(U.s, p)) setTimeout(() => { fallos--; marca(); pinta(U); }, 0);
  return () => { dedo?.g?.remove(); window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); };
}
const xpEsc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const xpFichaHTML = (f, k, U, cls = '') => `<button type="button" class="xc-f ${cls}${U.sel === k ? ' sel' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-k="${k}" aria-pressed="${U.sel === k}">${xpEsc(f.t)}</button>`;

XPD.charla = (stage, p, s, api) => {
  stage.innerHTML = `<div class="xc-ch">${xpEscena(p.escena)}<div class="xc-lugar"><b>${xpEsc(p.lugar.en)}</b><span>${xpEsc(p.lugar.es)}</span></div><div class="xc-chat"></div><div class="xc-band"></div></div>`;
  const root = stage.firstChild, chat = root.querySelector('.xc-chat'), band = root.querySelector('.xc-band');
  return xpEncajaUI(root, 'charla', p, s, api, U => {
    const hecho = XP.charla.ok(U.s, p);
    root.classList.toggle('hecho', hecho); root.classList.toggle('lleva', U.sel != null);
    chat.innerHTML = p.turnos.map(x => {
      const quien = `<em>${xpEsc(p.quien[x.de])}</em>`;
      if (x.hueco == null) return `<div class="xc-b de${x.de}">${quien}<p>${xpEsc(x.t)}</p><small class="xc-es">${xpEsc(x.es)}</small></div>`;
      const k = U.s.d.indexOf(x.hueco), f = p.fichas[k];
      return `<div class="xc-b de${x.de} xc-hueco${f ? ' llena' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-t="${x.hueco}" role="button" tabindex="0" aria-label="${f ? xpEsc(f.t) : 'Hueco: falta la respuesta'}">${quien}<p>${f ? xpEsc(f.t) : '…'}</p>${f ? `<small class="xc-es">${xpEsc(f.es)}</small>` : ''}</div>`;
    }).join('');
    band.innerHTML = p.fichas.map((f, k) => (U.s.d[k] >= 0 ? '' : xpFichaHTML(f, k, U))).join('');
    chat.querySelectorAll('[data-t]').forEach(b => { b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; });
  });
};

XPD.letrero = (stage, p, s, api) => {
  stage.innerHTML = '<div class="xc-le"><div class="xc-lugares"></div><div class="xc-band"></div></div>';
  const root = stage.firstChild, lug = root.children[0], band = root.children[1];
  const resalta = a => { const i = a.t.toLowerCase().indexOf(a.clave.toLowerCase()); return i < 0 ? xpEsc(a.t) : `${xpEsc(a.t.slice(0, i))}<mark>${xpEsc(a.t.slice(i, i + a.clave.length))}</mark>${xpEsc(a.t.slice(i + a.clave.length))}`; };
  return xpEncajaUI(root, 'letrero', p, s, api, U => {
    const hecho = XP.letrero.ok(U.s, p);
    root.classList.toggle('hecho', hecho); root.classList.toggle('lleva', U.sel != null);
    lug.innerHTML = p.lugares.map((g, t) => {
      const L = XP_LUGAR[g], k = U.s.d.indexOf(t), a = p.avisos[k];
      return `<div class="xc-lug${a ? ' llena' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-t="${t}" role="button" tabindex="0" aria-label="${L.en}: ${a ? xpEsc(a.t) : 'sin aviso'}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${L.d}"/></svg><b>${L.en}</b><span>${L.es}</span>
        <div class="xc-colg">${a ? `<p class="xc-aviso">${hecho ? resalta(a) : xpEsc(a.t)}</p><small class="xc-es">${xpEsc(a.es)}</small>` : ''}</div></div>`;
    }).join('');
    band.innerHTML = p.avisos.map((a, k) => (U.s.d[k] >= 0 ? '' : xpFichaHTML(a, k, U, 'xc-aviso'))).join('');
    lug.querySelectorAll('[data-t]').forEach(b => { b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; });
  });
};
