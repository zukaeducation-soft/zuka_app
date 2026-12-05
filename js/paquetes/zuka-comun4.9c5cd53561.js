// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-charla.js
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
;
//#archivo js/explora-icf-ma-cuentas.js
// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): explicación de cada lección, desde el
// valor de cada cifra hasta los primos, paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-cuentas.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-cuentas.js.
{
  const R = Math.round, clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);

  // Figuras de «Así lo pregunta el examen»: los datos del enunciado dibujados, sin la respuesta (n = momento de la muestra).
  // 1 · Cuatro columnas con lo que se nombra en cada una. n 1: la columna vacía se enciende; n 2: las cifras debajo.
  const figColumnas = (cant, vacia) => (K, n) => {
    const xs = [52, 128, 204, 280], rot = ['millares', 'centenas', 'decenas', 'unidades'];
    return cant.map((q, i) => {
      const x = xs[i], luz = n === 1 && i === vacia;
      let s = K.t(x, 16, rot[i], luz ? 's tg' : 's tm') + K.r(x - 34, 24, 68, 82, luz ? 'fg' : 'fc', 8);
      for (let j = 0; j < q; j++) {
        if (i === 0) s += K.r(x - 28 + (j % 3) * 20, 32 + Math.floor(j / 3) * 22, 16, 16, 'fA', 2);
        else if (i === 1) s += K.r(x - 27 + (j % 3) * 20, 34 + Math.floor(j / 3) * 22, 14, 14, 'fa', 2);
        else if (i === 2) s += K.r(x - 21 + (j % 5) * 9, 32 + Math.floor(j / 5) * 36, 6, 30, 'fg', 1);
        else s += K.r(x - 23 + (j % 3) * 18, 36 + Math.floor(j / 3) * 20, 10, 10, 'ff', 2);
      }
      s += q ? K.t(x, 124, `× ${q}`, 's') : K.t(x, 124, luz ? 'vacía' : '', 's tg');
      return s + (n >= 2 ? K.t(x, 148, q, 'b ta') : '');
    }).join('');
  };
  // 2 · Siete salones de 32 y los 15 que faltaron. n 1: los salones juntos (7 · 32); n 2: los ausentes; n 3: se quitan.
  const figSalones = (K, n) => {
    let s = K.t(170, 14, 'cada salón: 32 niños', 's tm');
    for (let i = 0; i < 7; i++) s += K.r(16 + i * 44, 22, 38, 38, n === 1 || n === 3 ? 'fg' : 'fc', 6) + K.t(35 + i * 44, 47, '32', 's');
    if (n === 1 || n === 3) s += K.l(16, 68, 318, 68, 'la') + K.t(170, 84, '7 salones', 's tg');
    for (let i = 0; i < 15; i++) {
      const x = 72 + i * 14;
      s += K.c(x, 102, 5, n >= 2 ? 'ff' : 'fc');
      if (n === 3) s += K.l(x - 5, 107, x + 5, 97, 'lf');
    }
    return s + K.t(170, 128, n === 3 ? 'faltaron 15: se quitan' : 'faltaron 15', n >= 2 ? 's tf' : 's tm');
  };
  // Seis viajes de 45 puestos y los 28 puestos vacíos del día.
  const figBuses = K => {
    let s = K.t(170, 14, '6 viajes · 45 puestos en cada uno', 's tm');
    for (let i = 0; i < 6; i++) { const x = 16 + i * 52; s += K.r(x, 24, 46, 30, 'fc', 6) + K.c(x + 11, 56, 4, 'fk') + K.c(x + 35, 56, 4, 'fk') + K.t(x + 23, 44, '45', 's'); }
    for (let i = 0; i < 28; i++) s += K.r(76 + (i % 14) * 14, 76 + Math.floor(i / 14) * 14, 9, 9, 'fz', 2);
    return s + K.t(170, 124, '28 puestos vacíos en total', 's tm');
  };
  // 3 · Dos buses salen juntos a las 6:00. n 1: todas sus pasadas; n 2: la primera vez que vuelven a coincidir.
  const figBuses812 = (K, n) => {
    const X = t => 40 + t * 5.5;
    let s = '';
    [[8, 44, 'fG', 'bus 1 · cada 8 min'], [12, 84, 'fF', 'bus 2 · cada 12 min']].forEach(([c, y, cls, et]) => {
      s += K.t(40, y - 14, et, 's tm', 'start') + K.l(X(0), y, X(48), y, 'ls');
      for (let t = 0; t <= (n ? 48 : 0); t += c) s += K.c(X(t), y, 5, cls);
    });
    s += K.l(X(0), 114, X(48), 114, 'lm');
    for (let t = 0; t <= 48; t += 4) s += K.l(X(t), 110, X(t), 118, 'lm');
    s += K.t(X(0), 134, '6:00', 's tm') + K.t(X(48), 134, '6:48', 's tm');
    return s + (n >= 2 ? K.l(X(24), 30, X(24), 114, 'la d') + K.t(X(24), 134, '6:24', 's ta') : '');
  };
  // Los 36 lápices y los 54 borradores, en filas de 30.
  const figEstuches = K => {
    let s = K.t(20, 14, '36 lápices', 's tm', 'start');
    for (let i = 0; i < 36; i++) s += K.r(20 + (i % 30) * 9.4, 22 + Math.floor(i / 30) * 28, 4, 22, 'fa', 1);
    s += K.t(20, 92, '54 borradores', 's tm', 'start');
    for (let i = 0; i < 54; i++) s += K.r(20 + (i % 30) * 9.4, 100 + Math.floor(i / 30) * 16, 7, 10, 'fg', 2);
    return s;
  };

  // =================================================================================================== 1 · valor posicional
  // Casillas de la tabla de posiciones, centradas: rótulos arriba, cifra dentro. luz: la columna encendida.
  const posiciones = (K, rot, cifras, y, luz = -1, paso = 70) => rot.map((t, i) => {
    const x = 170 + (i - (rot.length - 1) / 2) * paso, w = paso - 8;
    return K.t(x, y - 8, t, i === luz ? 's tg' : 's tm') + K.r(x - w / 2, y, w, 46, i === luz ? 'fg' : 'fc', 8) + K.t(x, y + 32, cifras[i] ?? '', 'B');
  }).join('');
  const lugar = (v, K) => {
    const f = R(v.f);
    const pie = ['', '3 centenas: 300', '5 decenas: 50', '2 unidades: 2'][f] || '';
    return posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['3', '5', '2'] : [], 36, f - 1) +
      K.t(170, 118, pie, 'tg') + K.f(v.s, K.t(170, 160, '300 + 50 + 2 = 352', 'b ta'));
  };
  const cero = (v, K) => posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['4', v.z > 0.5 ? '0' : '', '8'] : [], 36, v.f > 0.5 ? 0 : v.z > 0.5 ? 1 : -1) +
    K.f(v.q, K.r(96, 104, 148, 30, 'ff', 8) + K.t(170, 124, 'sin la columna: 48', '')) + K.f(v.z, K.t(170, 154, 'el número es 408', 'b ta')) +
    K.f(v.g, K.r(96, 166, 148, 30, 'fc', 8) + K.t(170, 186, '480 es otro número', 'tg'));
  const compara = (v, K) => {
    const X = i => 110 + i * 40, f = R(v.f), A = '2847', B = '2874';
    let h = ['UM', 'C', 'D', 'U'].map((t, i) => K.t(X(i), 20, t, 's tm')).join('');
    if (f) h += K.r(X(f - 1) - 17, 32, 34, 76, f === 3 ? 'fg' : 'fa', 6);
    h += K.f(v.a, [0, 1, 2, 3].map(i => K.t(X(i), 58, A[i], 'b') + K.t(X(i), 96, B[i], 'b')).join(''));
    return h + K.f(v.r, K.t(170, 136, '2 874 > 2 847', 'b to')) + K.f(v.m, K.r(98, 150, 144, 30, 'fc', 8) + K.t(170, 170, '1 000 > 999', 'ta'));
  };
  // Recta entre dos marcas grandes para redondear. d: distancias; r: resultado; t: el segundo caso.
  const redondeaEn = (n, lo, hi, res, extra) => (v, K) => {
    const X = m => 40 + (m - lo) / (hi - lo) * 260, y = 100, mitad = (lo + hi) / 2;
    let h = K.l(30, y, 310, y, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i * (hi - lo) / 10), y - 4, X(lo + i * (hi - lo) / 10), y + 4, 'lm');
    h += K.f(v.b, K.l(X(lo), y - 9, X(lo), y + 9, 'la gr') + K.l(X(hi), y - 9, X(hi), y + 9, 'la gr') + K.t(X(lo), 128, mil(lo), 'ta') + K.t(X(hi), 128, mil(hi), 'ta'));
    h += K.f(v.a, K.c(X(n), y, 6, 'fG') + K.t(X(n), 70, mil(n), 'b tg'));
    h += K.f(v.m, K.l(X(mitad), y - 9, X(mitad), y + 9, 'lf gr') + K.t(X(mitad), 148, `mitad ${mil(mitad)}`, 's tf'));
    h += K.f(v.d, K.l(X(lo), 84, X(n) - 4, 84, 'lf') + K.l(X(n) + 4, 84, X(hi), 84, 'la') + K.t((X(lo) + X(n)) / 2, 52, `a ${mil(n - lo)}`, 's tf') + K.t((X(n) + X(hi)) / 2, 52, `a ${mil(hi - n)}`, 's ta'));
    return h + K.f(v.r, K.t(170, 174, `${mil(n)} ≈ ${mil(res)}`, 'b to')) + K.f(v.t, K.t(170, 24, extra, 's tg'));
  };

  // Diez en uno: unidades, barra, placa y millar.
  const agrupa = (v, K) => {
    let h = '';
    for (let i = 0; i < 10; i++) h += K.f(clip(v.u - i), K.r(20 + i * 16, 16, 12, 12, 'ff', 2));
    h += K.t(190, 27, 'unidades', 's tm', 'start');
    let barra = K.r(20, 46, 156, 14, 'fg', 2);
    for (let i = 1; i < 10; i++) barra += K.l(20 + i * 15.6, 46, 20 + i * 15.6, 60, 'lr');
    h += K.f(v.b, barra + K.t(190, 58, '1 decena: 10', 's tg', 'start'));
    let placa = K.r(20, 74, 84, 84, 'fa', 3);
    for (let i = 1; i < 10; i++) placa += K.l(20 + i * 8.4, 74, 20 + i * 8.4, 158, 'lr') + K.l(20, 74 + i * 8.4, 104, 74 + i * 8.4, 'lr');
    h += K.f(v.p, placa + K.t(120, 102, '1 centena: 100', 'ta', 'start'));
    h += K.f(v.m, Array.from({ length: 10 }, (_, i) => K.r(20 + i * 15, 174, 12, 18, 'fa', 2)).join('') + K.t(190, 188, '1 millar: 1 000', 's ta', 'start'));
    return h + K.f(v.r, K.t(120, 140, 'siempre diez en uno', 's tg', 'start'));
  };
  // Siete columnas, hasta los millones, y los grupos de tres.
  const grandes = (v, K) => {
    const X = i => 38 + i * 44, D = '4206053', f = R(v.f);
    let h = ['Mill', 'CM', 'DM', 'UM', 'C', 'D', 'U'].map((t, i) => K.f(i > 3 ? 1 : i === 0 ? v.m : v.a, K.t(X(i), 38, t, 's tm'))).join('');
    D.split('').forEach((c, i) => {
      const g = i === 0 ? 1 : i < 4 ? 2 : 3;
      h += K.r(X(i) - 19, 50, 38, 42, f === g ? 'fg' : 'fc', 6) + K.f(v.g, K.t(X(i), 79, c, 'b'));
    });
    h += K.f(v.g, [[0, 0], [1, 3], [4, 6]].map(([a, b]) => K.l(X(a) - 17, 104, X(b) + 17, 104, 'la gr')).join(''));
    return h + K.t(170, 140, ['', 'cuatro millones', 'doscientos seis mil', 'cincuenta y tres'][f] || '', 'b ta');
  };

  xpLec('icf-ma-cuentas-1', [
    ['El lugar de cada cifra',
      xpMira('dibujo', 'En un número, cada cifra **vale según el lugar** que ocupa. Miremos el 352.', { dib: lugar, v: { a: 0, f: 0, s: 0 }, alto: 178 }, [
        ['Este número es 352. Tiene tres cifras, cada una en su casilla.', { a: 1 }, '$352$'],
        ['El 2 está a la derecha: son 2 unidades, dos cosas sueltas.', { f: 3 }, '$2 \\cdot 1 = 2$'],
        ['El 5 está en las decenas: son 5 grupos de diez, o sea 50.', { f: 2 }, '$5 \\cdot 10 = 50$'],
        ['El 3 está en las centenas: son 3 grupos de cien, o sea 300.', { f: 1 }, '$3 \\cdot 100 = 300$'],
        ['Juntos son 300 más 50 más 2. Eso es descomponer un número.', { f: 0, s: 1 }, '$352 = 300 + 50 + 2$'],
      ], 'Cada cifra vale según su lugar: unidades, decenas (grupos de diez) y centenas (grupos de cien).'),
      xpHaz('casillas', '¿Cuánto vale cada cifra de $847$?', { filas: [{ tex: '$\\text{el 8}$', r: '800' }, { tex: '$\\text{el 4}$', r: '40' }, { tex: '$\\text{el 7}$', r: '7' }], fichas: ['800', '40', '7', '8', '4', '70'], pista: 'Mira en qué columna está cada cifra: centenas, decenas o unidades.' },
        '$847 = 800 + 40 + 7$.'),
      xpHaz('fichas', 'Escribe «doscientos sesenta y nueve»: una cifra en cada columna.', { slots: fila('centenas', 'decenas', 'unidades'), fichas: ['2', '6', '9', '0', '200', '60'], meta: ['2', '6', '9'], alto: 96, pista: 'En cada columna cabe una sola cifra, no el valor completo.' },
        'Doscientos sesenta y nueve se escribe 269.')],
    ['El cero guarda el puesto',
      xpMira('dibujo', 'Cuando una columna queda **vacía**, se escribe un **0**. Sin él el número cambia.', { dib: cero, v: { a: 0, q: 0, z: 0, f: 0, g: 0 }, alto: 204 }, [
        ['Queremos 4 centenas y 8 unidades, sin ninguna decena.', { a: 1 }],
        ['Si se borra la columna vacía, queda 48: un número muy distinto.', { q: 1 }, '$48$'],
        ['El 0 se escribe para decir: aquí no hay decenas.', { q: 0, z: 1 }, '$408$'],
        ['Así el 4 se queda en las centenas y vale 400.', { f: 1 }, '$408 = 400 + 8$'],
        ['Cuidado: 480 es otro. Ahí el 8 está en las decenas.', { g: 1 }, '$480 \\ne 408$'],
      ], 'El 0 marca una columna vacía y mantiene a las demás cifras en su lugar.'),
      xpHaz('casillas', 'Escribe el número que forman.', { filas: [{ tex: '$\\text{7 centenas y 1 unidad}$', r: '701' }, { tex: '$\\text{7 centenas y 1 decena}$', r: '710' }], fichas: ['701', '710', '71', '7 001', '17'], pista: 'Hay tres columnas. La que no se nombra lleva 0.' },
        '701 tiene cero decenas y 710 tiene cero unidades.')],
    ['Comparar números',
      xpMira('dibujo', 'Para saber cuál es **mayor** se comparan las cifras **de izquierda a derecha**.', { dib: compara, v: { a: 0, f: 0, r: 0, m: 0 }, alto: 188 }, [
        ['¿Cuál es mayor, 2 847 o 2 874? Los dos tienen cuatro cifras.', { a: 1 }],
        ['Se empieza por la izquierda: miles contra miles. Empate en 2.', { f: 1 }],
        ['Centenas: 8 contra 8. Siguen empatados.', { f: 2 }],
        ['Decenas: 4 contra 7. Aquí se decide: gana el 7.', { f: 3 }, '$4 < 7$'],
        ['Entonces 2 874 es mayor. El signo > se lee «es mayor que».', { r: 1 }, '$2\\,874 > 2\\,847$'],
        ['Y si uno tiene más cifras, es mayor: 1 000 le gana a 999.', { m: 1 }, '$1\\,000 > 999$'],
      ], 'Gana el que tiene más cifras; con las mismas, la primera columna distinta, de izquierda a derecha.'),
      xpHaz('fichas', 'Ordena de menor a mayor: $5\\,900$, $599$ y $5\\,090$.', { slots: fila('menor', 'medio', 'mayor'), fichas: ['5 900', '599', '5 090', '509'], meta: ['599', '5 090', '5 900'], alto: 96, pista: 'Primero cuenta las cifras. Entre los de cuatro cifras, compara las centenas.' },
        '$599 < 5\\,090 < 5\\,900$.')],
    ['Redondear',
      xpMira('dibujo', '**Redondear** es cambiar un número por una marca cercana y sencilla, como una centena.', { dib: redondeaEn(368, 300, 400, 400, '350 ≈ 400: en la mitad se sube'), v: { a: 0, b: 0, m: 0, d: 0, r: 0, t: 0 }, alto: 186 }, [
        ['Tenemos 368 y queremos decir más o menos cuántos son.', { a: 1 }, '$368$'],
        ['Está entre 300 y 400: son las dos centenas que lo encierran.', { b: 1 }],
        ['La mitad del camino entre ellas es 350.', { m: 1 }, '$350$'],
        ['368 queda a 68 de 300 y a 32 de 400: está más cerca de 400.', { d: 1 }],
        ['Redondeado a la centena es 400. El signo ≈ se lee «aproximadamente».', { r: 1 }, '$368 \\approx 400$'],
        ['Si cae justo en la mitad, como 350, por acuerdo se sube.', { t: 1 }, '$350 \\approx 400$'],
      ], 'Busca las dos marcas que encierran el número y escoge la más cercana; en la mitad exacta, se sube.'),
      xpHaz('casillas', 'Redondea cada número a la **decena**.', { filas: [{ tex: '$84$', r: '80' }, { tex: '$126$', r: '130' }, { tex: '$355$', r: '360' }], fichas: ['80', '90', '130', '120', '360', '350'], pista: 'Las decenas vecinas terminan en 0. Mira si el número pasó la mitad, que termina en 5.' },
        '$84 \\approx 80$, $126 \\approx 130$ y $355 \\approx 360$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una colecta hay 4 billetes de mil, 3 monedas de cien y 6 de un peso. Pon el total.', { slots: fila('total'), fichas: ['4 306', '436', '4 360', '4 036'], meta: ['4 306'], alto: 96, pista: 'Mil, cien y uno son columnas distintas. Falta una columna: ¿cuál lleva 0?' },
        '$4\\,000 + 300 + 6 = 4\\,306$ pesos.')],
  ], 'Cada cifra vale por su lugar; el cero guarda el puesto; se compara desde la izquierda y se redondea a la marca más cercana.');

  xpAmplia('icf-ma-cuentas-1', {
    conecta: null,
    desde: [
      ['Desde cero: contar de a diez',
        xpMira('dibujo', 'Para contar muchas cosas se hacen **grupos de diez**. Diez grupos forman uno más grande.', { dib: agrupa, v: { u: 0, b: 0, p: 0, m: 0, r: 0 }, alto: 200 }, [
          ['Contar piedritas de una en una cansa. Cada una es una unidad.', { u: 10 }, '$10 \\text{ unidades}$'],
          ['Diez sueltas se amarran en un grupo: eso es una decena.', { b: 1 }, '$10 \\text{ unidades} = 1 \\text{ decena}$'],
          ['Diez decenas juntas forman una placa: una centena, cien.', { p: 1 }, '$10 \\cdot 10 = 100$'],
          ['Y diez centenas juntas forman un millar: mil.', { m: 1 }, '$10 \\cdot 100 = 1\\,000$'],
          ['Siempre es igual: diez de un tamaño hacen uno del siguiente.', { r: 1 }],
        ], 'Diez unidades son una decena, diez decenas una centena y diez centenas un millar.'),
        xpHaz('casillas', 'Cambia de tamaño con grupos de diez.', { filas: [{ tex: '$\\text{30 unidades, en decenas}$', r: '3' }, { tex: '$\\text{5 centenas, en unidades}$', r: '500' }, { tex: '$\\text{2 millares, en centenas}$', r: '20' }], fichas: ['3', '500', '20', '300', '50', '200'], pista: 'Cada vez que pasas a un tamaño mayor, diez se vuelven uno; al revés, uno se vuelve diez.' },
          '30 unidades son 3 decenas; 5 centenas son 500; 2 millares son 20 centenas.')],
    ],
    despues: [
      ['Más difícil: miles y millones',
        xpMira('dibujo', 'Los lugares siguen creciendo. Para leer un número grande se parte en **grupos de tres**.', { dib: grandes, v: { a: 0, m: 0, g: 0, f: 0 }, alto: 164 }, [
          ['Después del millar vienen las decenas y las centenas de mil.', { a: 1 }],
          ['Y mil millares forman un millón.', { m: 1 }, '$1\\,000 \\cdot 1\\,000 = 1\\,000\\,000$'],
          ['Para leer, se agrupan las cifras de tres en tres desde la derecha.', { g: 1 }, '$4\\,206\\,053$'],
          ['El primer grupo es 4: se dice «cuatro millones».', { f: 1 }],
          ['El segundo es 206: «doscientos seis mil».', { f: 2 }],
          ['El último es 053: «cincuenta y tres». El número se lee todo seguido.', { f: 3 }],
        ], 'Se agrupa de a tres desde la derecha: millones, miles y unidades. El cero sigue guardando su puesto.'),
        xpHaz('casillas', 'Escribe con cifras.', { filas: [{ tex: '$\\text{dos millones ochenta mil}$', r: '2 080 000' }, { tex: '$\\text{novecientos mil quince}$', r: '900 015' }], fichas: ['2 080 000', '2 000 080', '900 015', '900 150', '2 800 000'], pista: 'Cada grupo después del primero tiene tres cifras. Rellena con ceros lo que no se nombra.' },
          '$2\\,080\\,000$ y $900\\,015$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una bodega guarda tornillos: 7 millares, 5 decenas y 2 unidades. ¿Cuántos tornillos son?', { letras: ABCD, paras: [['752'], ['7 520'], ['7 052'], ['70 052']], figura: { alto: 158, alt: 'Cuatro columnas: 7 cajas de mil, ninguna de cien, 5 de diez y 2 sueltos', dib: figColumnas([7, 0, 5, 2], 1) } }, [
        ['No se nombran centenas: esa columna va con 0.', { fig: 1 }, '$7\\,000 + 50 + 2$'],
        ['La A saltó el cero: 752 no tiene millares.', { luz: [0], nota: { 0: 'sin millares' } }],
        ['La B corre las cifras: pone el 5 en las centenas.', { luz: [1], nota: { 1: 'corrido' } }],
        ['La D agrega una columna que nadie pidió.', { luz: [3], nota: { 3: 'un cero de más' } }],
        ['La C acierta: 7 052.', { luz: [2], nota: { 2: 'correcta' }, fig: 2 }, '$7\\,052$'],
      ], 'Ubica cada cantidad en su columna y rellena con 0 las que no se nombran.'),
      xpHaz('hoja', 'Un vivero tiene 9 millares, 3 centenas y 4 unidades de plantas. Toca cuántas son.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['934'], ['9 304'], ['9 340'], ['93 004']], figura: { alto: 132, alt: 'Cuatro columnas: 9 cajas de mil, 3 de cien, ninguna de diez y 4 sueltas', dib: figColumnas([9, 3, 0, 4], 2) }, pista: 'Son cuatro columnas: millares, centenas, decenas y unidades. Una está vacía.' }, '$9\\,000 + 300 + 4 = 9\\,304$.')],
    cierre: 'El lugar manda: cada columna vale diez veces la de su derecha, y el cero guarda las que están vacías.',
  });

  // =================================================================================================== 2 · operar por partes
  const XC = [150, 192, 234];
  // Suma en columnas 357 + 285. s: 1 unidades, 2 decenas, 3 centenas, 4 resultado.
  const suma = (v, K) => {
    const s = R(v.s), col = s >= 1 && s <= 3 ? 3 - s : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, 'fa', 6);
    h += K.f(v.a, '357'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '285'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '+', 'b') + K.l(96, 112, 258, 112));
    h += (s >= 1 ? K.t(XC[1], 40, '1', 'tg') : '') + (s >= 2 ? K.t(XC[0], 40, '1', 'tg') : '');
    h += (s >= 1 ? K.t(XC[2], 138, '2', 'b ta') : '') + (s >= 2 ? K.t(XC[1], 138, '4', 'b ta') : '') + (s >= 3 ? K.t(XC[0], 138, '6', 'b ta') : '');
    return h + K.t(64, 40, s >= 1 ? 'llevo' : '', 's tm') + (s >= 4 ? K.t(170, 172, '357 + 285 = 642', 'b to') : '');
  };
  // Resta en columnas 524 − 268, prestando dos veces.
  const resta = (v, K) => {
    const s = R(v.s), col = s === 1 ? 2 : s === 2 || s === 3 ? 1 : s === 4 ? 0 : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, s === 2 ? 'ff' : 'fa', 6);
    h += K.f(v.a, '524'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '268'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '−', 'b') + K.l(96, 112, 258, 112));
    if (s >= 1) h += K.l(XC[1] - 8, 72, XC[1] + 8, 58, 'lf') + K.t(XC[2], 40, '14', 'tg') + K.t(XC[1], 40, s >= 3 ? '11' : '1', 'tg') + K.t(XC[2], 138, '6', 'b ta');
    if (s >= 3) h += K.l(XC[0] - 8, 72, XC[0] + 8, 58, 'lf') + K.t(XC[0], 40, '4', 'tg') + K.t(XC[1], 138, '5', 'b ta');
    if (s >= 4) h += K.t(XC[0], 138, '2', 'b ta');
    return h + (s >= 5 ? K.t(170, 174, '256 + 268 = 524', 'b to') : '');
  };
  // El rectángulo filas × columnas partido en decenas y unidades.
  const partes = (f, d, u) => (v, K) => {
    const w = 270, wd = Math.max(160, Math.min(226, w * d / (d + u))), x0 = 46;
    let h = K.f(v.a, K.r(x0, 40, w, 84, 'fc', 3) + K.t(28, 87, f, 'b') + K.t(x0 + w / 2, 146, `${f} filas de ${d + u}`, 's tm'));
    h += K.f(v.c, K.r(x0, 40, wd - 2, 84, 'fa', 3) + K.r(x0 + wd + 2, 40, w - wd - 2, 84, 'fg', 3) + K.t(x0 + wd / 2, 30, d, 'ta') + K.t(x0 + wd + (w - wd) / 2, 30, u, 'tg'));
    h += K.f(v.g, K.t(x0 + wd / 2, 90, f * d, 'B')) + K.f(v.h, K.t(x0 + wd + (w - wd) / 2 + 1, 88, f * u, 'b'));
    return h + K.f(v.t, K.t(170, 174, `${f * d} + ${f * u} = ${f * (d + u)}`, 'b to'));
  };
  // Repartir 23 dulces en 4 bolsas, ronda por ronda.
  const reparte = (v, K) => {
    const r = R(v.r), quedan = 23 - 4 * r;
    let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
    for (let i = 0; i < quedan; i++) h += K.c(20 + i * 13.4, 30, 5, v.s > 0.5 ? 'fF' : 'fg');
    for (let j = 0; j < 4; j++) {
      const x = 20 + j * 78;
      h += K.r(x, 52, 66, 100, 'fc', 12) + K.t(x + 33, 170, `bolsa ${j + 1}`, 's tm');
      for (let i = 0; i < r; i++) h += K.c(x + 22 + (i % 2) * 22, 72 + Math.floor(i / 2) * 26, 8, 'fa');
    }
    return h + K.f(v.t, K.t(170, 194, '23 = 4 · 5 + 3', 'b to'));
  };
  // Alinear dos números por la derecha; m: mal alineados.
  const alinea = (v, K) => {
    const X = i => 150 + i * 40, corre = -40 * (v.m || 0);
    let h = ['C', 'D', 'U'].map((t, i) => K.t(X(i), 18, t, v.f > 0.5 ? 's ta' : 's tm')).join('');
    h += K.f(v.f, [0, 1, 2].map(i => K.r(X(i) - 17, 26, 34, 96, 'fn d', 6)).join(''));
    h += K.f(v.a, '305'.split('').map((c, i) => K.t(X(i), 56, c, 'b')).join(''));
    h += K.f(v.b, K.t(X(1) + corre, 96, '4', 'b tg') + K.t(X(2) + corre, 96, '2', 'b tg') + K.t(98, 96, '+', 'b') + K.l(86, 128, 258, 128));
    h += K.f(v.m, K.t(170, 164, 'mal puestos: se mezclan lugares', 's tf'));
    return h + K.f(v.t, '347'.split('').map((c, i) => K.t(X(i), 154, c, 'b to')).join(''));
  };
  const compra = (v, K) => {
    let h = [0, 1, 2].map(i => K.f(v.a, caja(K, 16 + i * 62, 14, 54, 34, '12', 'fa'))).join('') + K.f(v.a, caja(K, 214, 14, 108, 34, 'balón 25', 'fg'));
    h += K.f(v.b, caja(K, 30, 62, 150, 30, '3 · 12 = 36', 'fc', 'ta'));
    h += K.f(v.c, caja(K, 190, 62, 132, 30, '36 + 25 = 61', 'fc', 'tg'));
    h += K.f(v.d, caja(K, 90, 108, 160, 34, '100 − 61 = 39', 'fo', 'b'));
    return h + K.f(v.e, K.ar(105, 94, 130, 106, 'lm') + K.ar(255, 94, 220, 106, 'lm') + K.t(170, 170, 'un paso alimenta al siguiente', 's tm'));
  };

  xpLec('icf-ma-cuentas-2', [
    ['Sumar llevando',
      xpMira('dibujo', 'Para **sumar** en columnas se empieza por las unidades. Lo que pasa de 9 se **lleva** a la izquierda.', { dib: suma, v: { a: 0, s: 0 }, alto: 182 }, [
        ['Para sumar 357 y 285 se pone un número debajo del otro.', { a: 1 }, '$357 + 285$'],
        ['Unidades: 7 + 5 son 12. Escribo 2 y llevo 1 a las decenas.', { s: 1 }, '$7 + 5 = 12$'],
        ['Decenas: 5 + 8 y la que llevé son 14. Escribo 4 y llevo 1.', { s: 2 }, '$5 + 8 + 1 = 14$'],
        ['Centenas: 3 + 2 y la que llevé son 6.', { s: 3 }, '$3 + 2 + 1 = 6$'],
        ['El resultado es 642. Llevar es cambiar diez de un lugar por uno del siguiente.', { s: 4 }, '$642$'],
      ], 'Se suma de derecha a izquierda; si una columna llega a 10 o más, se lleva uno a la siguiente.'),
      xpHaz('casillas', 'Suma por columnas.', { filas: [{ tex: '$48 + 37$', r: '85' }, { tex: '$264 + 178$', r: '442' }], fichas: ['85', '442', '75', '332', '452', '715'], pista: 'Empieza por las unidades y no olvides sumar la que llevas.' },
        '$48 + 37 = 85$ y $264 + 178 = 442$.'),
      xpHaz('fichas', 'En $596 + 238$, empieza por las unidades: pon la cifra que se escribe y lo que se lleva.', { slots: fila('se escribe', 'se lleva'), fichas: ['4', '1', '14', '8'], meta: ['4', '1'], alto: 96, pista: 'Suma 6 y 8. De ese resultado, la última cifra se escribe y la otra se lleva.' },
        '$6 + 8 = 14$: se escribe 4 y se lleva 1.')],
    ['Restar prestando',
      xpMira('dibujo', 'Para **restar**, si arriba no alcanza, se **presta** uno de la columna de la izquierda: vale diez.', { dib: resta, v: { a: 0, s: 0 }, alto: 184 }, [
        ['Ahora 524 − 268. Se resta columna por columna, desde las unidades.', { a: 1 }, '$524 - 268$'],
        ['A 4 no se le quitan 8. Pido 1 decena: quedan 14 unidades.', { s: 1 }, '$14 - 8 = 6$'],
        ['Arriba queda 1 decena, y no alcanza para quitar 6.', { s: 2 }],
        ['Pido 1 centena, que son 10 decenas. Ahora 11 − 6 = 5.', { s: 3 }, '$11 - 6 = 5$'],
        ['Quedan 4 centenas: 4 − 2 = 2. El resultado es 256.', { s: 4 }, '$256$'],
        ['Se comprueba sumando: 256 + 268 vuelve a dar 524.', { s: 5 }, '$256 + 268 = 524$'],
      ], 'Si arriba no alcanza, presta uno de la izquierda: son diez de esta columna. Comprueba sumando.'),
      xpHaz('casillas', 'Resta y comprueba en tu cabeza sumando.', { filas: [{ tex: '$63 - 28$', r: '35' }, { tex: '$402 - 175$', r: '227' }], fichas: ['35', '227', '45', '373', '237', '335'], pista: 'Cuando prestas, la columna de la izquierda queda con uno menos.' },
        '$63 - 28 = 35$ y $402 - 175 = 227$.')],
    ['Multiplicar por partes',
      xpMira('dibujo', 'Un producto grande se calcula **por partes**: se separan las decenas de las unidades.', { dib: partes(6, 20, 4), v: { a: 0, c: 0, g: 0, h: 0, t: 0 }, alto: 186 }, [
        ['Son 6 filas de 24 cuadritos. ¿Cuántos hay en total?', { a: 1 }, '$6 \\cdot 24$'],
        ['Parto el 24 en 20 y 4: el rectángulo queda en dos pedazos.', { c: 1 }, '$24 = 20 + 4$'],
        ['El pedazo grande: 6 por 20 son 120.', { g: 1 }, '$6 \\cdot 20 = 120$'],
        ['El pedazo pequeño: 6 por 4 son 24.', { h: 1 }, '$6 \\cdot 4 = 24$'],
        ['Juntos, 120 + 24 = 144. Así se multiplica por partes.', { t: 1 }, '$6 \\cdot 24 = 144$'],
      ], 'Parte el número en decenas y unidades, multiplica cada parte y suma.'),
      xpHaz('fichas', 'Calcula $4 \\cdot 38$ por partes.', { slots: fila('4 · 30', '4 · 8', 'total'), fichas: ['120', '32', '152', '12', '1 232', '124'], meta: ['120', '32', '152'], alto: 96, pista: 'Multiplica 4 por 30 y 4 por 8, y después suma los dos resultados.' },
        '$120 + 32 = 152$.'),
      xpHaz('casillas', 'Por 10, por 100 y por decenas.', { filas: [{ tex: '$23 \\cdot 10$', r: '230' }, { tex: '$14 \\cdot 100$', r: '1 400' }, { tex: '$7 \\cdot 30$', r: '210' }], fichas: ['230', '1 400', '210', '2 300', '140', '73'], pista: 'Por 10 se agrega un cero. 7 · 30 es 7 · 3 con un cero.' },
        '$230$, $1\\,400$ y $210$.')],
    ['Dividir es repartir',
      xpMira('dibujo', '**Dividir** es repartir en partes iguales. Lo que no alcanza para otra ronda es el **residuo**.', { dib: reparte, v: { r: 0, s: 0, t: 0 }, alto: 204 }, [
        ['Dividir 23 entre 4 es repartir 23 dulces en 4 bolsas iguales.', {}, '$23 \\div 4$'],
        ['Doy uno a cada bolsa: en esta primera ronda salen 4 dulces.', { r: 1 }, '$4 \\cdot 1 = 4$'],
        ['Sigo hasta la quinta ronda: 20 repartidos, 5 en cada bolsa.', { r: 5 }, '$4 \\cdot 5 = 20$'],
        ['Quedan 3 y no alcanza otra ronda: ese es el residuo.', { s: 1 }, '$23 - 20 = 3$'],
        ['Se escribe 23 = 4 · 5 + 3. El 5 se llama cociente.', { t: 1 }, '$23 = 4 \\cdot 5 + 3$'],
      ], 'El cociente es lo que toca a cada parte; el residuo es lo que sobra y es menor que el divisor.'),
      xpHaz('fichas', 'Reparte 26 colores entre 3 niños, en partes iguales.', { slots: fila('a cada uno', 'sobran'), fichas: ['8', '2', '9', '1', '23'], meta: ['8', '2'], alto: 96, pista: 'Busca en la tabla del 3 el resultado más cercano a 26 sin pasarte.' },
        '$26 = 3 \\cdot 8 + 2$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un puesto recibe 4 cubetas de 36 huevos y 19 llegan rotos. Calcula los huevos que llegaron y los buenos.', { filas: [{ tex: '$4 \\cdot 36$', r: '144' }, { tex: '$144 - 19$', r: '125' }], fichas: ['144', '125', '124', '163', '135'], pista: 'Primero todos los huevos, por partes; después quita los rotos.' },
        'Llegaron 144 huevos y 125 están buenos.')],
  ], 'Se suma llevando, se resta prestando, se multiplica por partes y dividir es repartir mirando lo que sobra.');

  xpAmplia('icf-ma-cuentas-2', {
    conecta: 'icf-ma-cuentas-1',
    desde: [
      ['Desde cero: las columnas',
        xpMira('dibujo', 'Antes de operar, los números se **alinean**: cada lugar debajo del mismo lugar.', { dib: alinea, v: { a: 0, b: 0, f: 0, m: 0, t: 0 }, alto: 178 }, [
          ['Ya sabes que cada cifra vale según su lugar: 305 tiene 3 centenas.', { a: 1 }],
          ['Para sumarle 42, se escribe debajo, alineado por la derecha.', { b: 1 }],
          ['Unidades con unidades, decenas con decenas, centenas con centenas.', { f: 1 }],
          ['Si se corre a la izquierda, se suman decenas con centenas.', { m: 1 }],
          ['Bien puestos, columna por columna, 305 + 42 da 347.', { m: 0, t: 1 }, '$305 + 42 = 347$'],
        ], 'Antes de operar, alinea por la derecha: unidades con unidades y decenas con decenas.'),
        xpHaz('casillas', 'Alinea en tu cabeza y suma.', { filas: [{ tex: '$520 + 7$', r: '527' }, { tex: '$41 + 308$', r: '349' }], fichas: ['527', '349', '590', '718', '357'], pista: 'El número corto va debajo de las últimas cifras del largo.' },
          '$520 + 7 = 527$ y $41 + 308 = 349$.')],
    ],
    despues: [
      ['Más difícil: varias cuentas seguidas',
        xpMira('dibujo', 'Un problema puede pedir **varias operaciones**: se hace una a la vez, en orden.', { dib: compra, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 180 }, [
          ['Se compran 3 bolsas de 12 mil y un balón de 25 mil, con 100 mil.', { a: 1 }],
          ['Primero lo repetido: 3 por 12 son 36.', { b: 1 }, '$3 \\cdot 12 = 36$'],
          ['Luego se junta el balón: 36 + 25 = 61.', { c: 1 }, '$36 + 25 = 61$'],
          ['La devuelta es lo que se entrega menos el costo.', { d: 1 }, '$100 - 61 = 39$'],
          ['Cada paso usa el resultado del paso anterior.', { e: 1 }],
        ], 'Decide qué se repite, qué se junta y qué se quita; haz una operación a la vez.'),
        xpHaz('fichas', '5 cuadernos de 7 mil y un morral de 48 mil, con 100 mil. Pon los cuadernos, el costo y la devuelta.', { slots: fila('cuadernos', 'costo', 'devuelta'), fichas: ['35', '83', '17', '27', '55'], meta: ['35', '83', '17'], alto: 96, pista: 'Multiplica primero; suma el morral; resta el costo de 100.' },
          '$5 \\cdot 7 = 35$, $35 + 48 = 83$ y $100 - 83 = 17$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una escuela hay 7 salones de 32 niños. Si hoy faltaron 15, ¿cuántos asistieron?', { letras: ABCD, paras: [['209'], ['224'], ['239'], ['54']], figura: { alto: 136, alt: 'Siete salones de 32 niños y quince niños que faltaron', dib: figSalones } }, [
        ['Primero cuántos son en total: 7 salones de 32 niños.', { fig: 1 }, '$7 \\cdot 32 = 224$'],
        ['La B se queda ahí: olvidó a los que faltaron.', { luz: [1], nota: { 1: 'a medias' }, fig: 2 }],
        ['La C suma los ausentes en vez de quitarlos.', { luz: [2], nota: { 2: 'sumó' } }],
        ['La D suma los tres números: no cuenta grupos iguales.', { luz: [3], nota: { 3: '7 + 32 + 15' } }],
        ['224 − 15 = 209. La A es la correcta.', { luz: [0], nota: { 0: 'correcta' }, fig: 3 }, '$224 - 15 = 209$'],
      ], 'Lee qué se repite y qué se quita; las opciones suelen ser pasos a medias.'),
      xpHaz('hoja', 'Un bus hace 6 viajes de 45 puestos y en total quedaron 28 puestos vacíos. Toca cuántas personas viajaron.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['270'], ['298'], ['242'], ['79']], figura: { alto: 132, alt: 'Seis viajes de bus de 45 puestos y 28 puestos vacíos en total', dib: figBuses }, pista: 'Primero todos los puestos de los 6 viajes; después quita los vacíos.' }, '$6 \\cdot 45 = 270$ y $270 - 28 = 242$.')],
    cierre: 'Alinea, opera por columnas o por partes, reparte mirando el residuo y comprueba con la operación contraria.',
  });

  // =================================================================================================== 3 · múltiplos, divisores y primos
  // Saltos de 5 sobre la recta de 0 a 35.
  const saltos5 = (v, K) => {
    const X = n => 20 + n * 300 / 35, y = 110;
    let h = K.l(12, y, 328, y, 'lm');
    for (let n = 0; n <= 35; n++) h += K.l(X(n), y - (n % 5 ? 3 : 6), X(n), y + (n % 5 ? 3 : 6), 'lm') + (n % 5 ? '' : K.t(X(n), y + 24, n, 's'));
    const k = v.k;
    for (let i = 0; i < k - 0.02 && i < 7; i++) h += K.arc((X(i * 5) + X(i * 5 + 5)) / 2, y, (X(5) - X(0)) / 2, 180, 180 - 180 * clip(k - i), 'la gr');
    h += K.c(X(Math.min(35, 5 * k)), y, 6, 'fA');
    h += K.f(v.n, K.t(170, 34, '5 · 4 = 20', 'b ta'));
    return h + K.f(v.m, K.c(X(23), y, 5, 'fF') + K.t(X(23), 62, 'el 23 no', 's tf') + K.l(X(23), 68, X(23), y - 8, 'lf d')) + K.t(170, 164, 'saltos de 5 en 5', 's tm');
  };
  // n puntos en filas de a w. Escribe qué sobra.
  const enFilas = (K, n, w, y0 = 18, paso = 22) => {
    const x0 = 170 - (Math.min(w, n) - 1) * paso / 2, llenas = Math.floor(n / w) * w;
    let h = '';
    for (let i = 0; i < n; i++) h += K.c(x0 + (i % w) * paso, y0 + Math.floor(i / w) * paso, 8, i < llenas ? 'fa' : 'fF');
    return h;
  };
  const doce = (v, K) => {
    const w = Math.max(1, R(v.w)), r = 12 % w;
    return enFilas(K, 12, w) + K.t(170, 142, r ? `de a ${w}: sobran ${r}` : `de a ${w}: filas completas`, r ? 'tf' : 'ta') + K.f(v.t, K.t(170, 168, 'divisores de 12: 1 2 3 4 6 12', 's tg'));
  };
  const primoDib = (v, K) => {
    const n = Math.max(1, R(v.n)), w = Math.max(1, Math.min(n, R(v.w)));
    return enFilas(K, n, w, 22) + K.t(170, 100, `${n} puntos de a ${w}`, 's tm') + K.f(v.t, K.t(170, 126, 'divisores de 7: 1 y 7', 'ta')) +
      K.f(v.p, K.r(100, 140, 140, 30, 'fg', 8) + K.t(170, 160, 'primo', 'b')) + K.f(v.u, K.t(170, 160, 'el 1: un solo divisor', 'tf'));
  };
  // Múltiplos de 4 y de 6; divisores de 12 y de 18.
  const comunes = (v, K) => {
    const fil = (y, rot, ns, cual, tono) => K.t(58, y + 5, rot, 's tm', 'end') + ns.map((n, i) => K.r(66 + i * 44, y - 13, 38, 26, n === cual ? tono : 'fc', 8) + K.t(85 + i * 44, y + 5, n, 's')).join('');
    let h = K.f(v.a, fil(24, 'de 4', [4, 8, 12, 16, 20, 24], v.m > 0.5 ? 12 : 0, 'fg')) + K.f(v.b, fil(56, 'de 6', [6, 12, 18, 24, 30, 36], v.m > 0.5 ? 12 : 0, 'fg'));
    h += K.f(v.m, K.t(170, 90, 'mcm: 12', 'tg'));
    h += K.f(v.d, fil(120, 'de 12', [1, 2, 3, 4, 6, 12], v.g > 0.5 ? 6 : 0, 'fa') + fil(152, 'de 18', [1, 2, 3, 6, 9, 18], v.g > 0.5 ? 6 : 0, 'fa'));
    return h + K.f(v.g, K.t(170, 186, 'mcd: 6', 'ta'));
  };
  // 20 o 22 repartidos en 5 grupos.
  const exacta = (v, K) => {
    const n = R(v.n), c = Math.floor(n / 5), r = n - 5 * c;
    let h = '';
    for (let j = 0; j < 5; j++) {
      const x = 14 + j * 64;
      h += K.r(x, 14, 56, 76, 'fc', 10);
      for (let i = 0; i < c; i++) h += K.c(x + 17 + (i % 2) * 22, 32 + Math.floor(i / 2) * 22, 7, 'fa');
    }
    h += K.t(14, 116, r ? 'sobran' : 'no sobra nada', r ? 's tf' : 's to', 'start');
    for (let i = 0; i < r; i++) h += K.c(86 + i * 22, 112, 7, 'fF');
    return h + K.f(v.e, K.t(170, 146, 'división exacta', 'b to')) + K.f(v.r, K.t(170, 170, 'residuo: lo que sobra', 's tg'));
  };
  const relacion = (v, K) => {
    let h = K.f(v.a, K.r(100, 12, 140, 42, 'fa', 10) + K.t(170, 40, '28 = 4 · 7', 'b'));
    h += K.f(v.m, caja(K, 20, 68, 300, 30, '28 es múltiplo de 4 y de 7', 'fc', 'ta'));
    h += K.f(v.d, caja(K, 20, 104, 300, 30, '4 y 7 son divisores de 28', 'fc', 'tg'));
    h += K.f(v.i, K.t(170, 160, 'múltiplos de 7: 7, 14, 21, 28, 35…', 's ta'));
    return h + K.f(v.f, K.t(170, 186, 'divisores de 28: 1, 2, 4, 7, 14, 28', 's tg'));
  };

  xpLec('icf-ma-cuentas-3', [
    ['Múltiplos: las tablas sin fin',
      xpMira('dibujo', 'Los **múltiplos** de un número son los lugares donde caes saltando de ese tamaño.', { dib: saltos5, v: { k: 0, n: 0, m: 0 }, alto: 178 }, [
        ['Salta de 5 en 5 desde el 0 sobre la recta.', { k: 1 }, '$5$'],
        ['Caes en 5, 10, 15 y 20: son múltiplos de 5.', { k: 4 }, '$5, 10, 15, 20$'],
        ['Son los resultados de la tabla del 5.', { n: 1 }, '$5 \\cdot 4 = 20$'],
        ['Y no se acaban: siguen 25, 30, 35 sin fin.', { k: 7 }],
        ['El 23 no es múltiplo de 5: ningún salto cae ahí.', { m: 1 }],
      ], 'Los múltiplos de un número son los resultados de su tabla; hay infinitos.'),
      xpHaz('casillas', 'Halla cada múltiplo con la tabla.', { filas: [{ tex: '$\\text{2.º múltiplo de 7}$', r: '14' }, { tex: '$\\text{5.º múltiplo de 9}$', r: '45' }, { tex: '$\\text{3.º múltiplo de 12}$', r: '36' }], fichas: ['14', '45', '36', '21', '54', '15'], pista: 'El 5.º múltiplo de un número es ese número por 5.' },
        '$7 \\cdot 2 = 14$, $9 \\cdot 5 = 45$ y $12 \\cdot 3 = 36$.')],
    ['Divisores: partir sin resto',
      xpMira('dibujo', 'Un **divisor** de un número es un tamaño de fila que lo acomoda **sin que sobre nada**.', { dib: doce, v: { w: 12, t: 0 }, alto: 180 }, [
        ['Con 12 puntos, una sola fila de 12 no deja nada suelto.', {}],
        ['De a 6 quedan dos filas completas.', { w: 6 }, '$12 = 6 \\cdot 2$'],
        ['De a 4 son tres filas completas.', { w: 4 }, '$12 = 4 \\cdot 3$'],
        ['De a 5 sobran 2: el 5 no es divisor de 12.', { w: 5 }, '$12 = 5 \\cdot 2 + 2$'],
        ['Los que sirven son 1, 2, 3, 4, 6 y 12.', { w: 3, t: 1 }, '$12 = 3 \\cdot 4$'],
      ], 'a es divisor de n si n dividido entre a no deja resto.'),
      xpHaz('fichas', 'Pon en la caja las **dos** fichas que son divisores de 15.', { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'divisores de 15' }], fichas: ['5', '4', '3', '6', '10'], meta: [['3', '5']], alto: 96, pista: 'Un divisor de 15 aparece en una multiplicación que da 15.' },
        '$15 = 3 \\cdot 5$.')],
    ['Números primos',
      xpMira('dibujo', 'Un número **primo** solo se acomoda en una fila: tiene exactamente **dos divisores**.', { dib: primoDib, v: { n: 7, w: 1, t: 0, p: 0, u: 0 }, alto: 178 }, [
        ['Con 7 puntos solo salen una fila de 7 o 7 filas de 1.', { w: 7 }],
        ['Sus únicos divisores son el 1 y el 7.', { t: 1 }, '$7 = 1 \\cdot 7$'],
        ['Un número así se llama primo: tiene exactamente dos divisores.', { p: 1 }],
        ['El 8 se parte en 2 filas de 4: tiene más divisores. Es compuesto.', { n: 8, w: 4, t: 0, p: 0 }, '$8 = 2 \\cdot 4$'],
        ['El 1 tiene un solo divisor: no es primo ni compuesto.', { n: 1, w: 1, u: 1 }],
      ], 'Primo: exactamente dos divisores, 1 y él mismo. Compuesto: más de dos. El 1 no es ninguno.'),
      xpHaz('fichas', 'Separa los primos de los compuestos.', { slots: [{ x: 87, y: 44, w: 160, h: 56, n: 3, et: 'primos' }, { x: 253, y: 44, w: 160, h: 56, n: 3, et: 'compuestos' }], fichas: ['11', '15', '13', '21', '2', '27'], meta: [['11', '13', '2'], ['15', '21', '27']], alto: 100, pista: 'Si aparece en alguna tabla además de la del 1 y la suya, es compuesto.' },
        '2, 11 y 13 son primos; 15, 21 y 27 se parten.')],
    ['Lo que comparten dos números',
      xpMira('dibujo', 'Dos números pueden compartir múltiplos y divisores. Se buscan en sus **listas**.', { dib: comunes, v: { a: 0, b: 0, m: 0, d: 0, g: 0 }, alto: 196 }, [
        ['Escribo los múltiplos de 4: 4, 8, 12, 16, 20, 24.', { a: 1 }],
        ['Y los de 6: 6, 12, 18, 24, 30, 36.', { b: 1 }],
        ['El primero que comparten es 12: es el mínimo común múltiplo, mcm.', { m: 1 }, '$\\text{mcm}(4, 6) = 12$'],
        ['Ahora los divisores de 12 y los de 18.', { d: 1 }],
        ['El más grande que comparten es 6: máximo común divisor, mcd.', { g: 1 }, '$\\text{mcd}(12, 18) = 6$'],
      ], 'mcm: el primer múltiplo que comparten. mcd: el divisor más grande que comparten.'),
      xpHaz('casillas', 'Haz las dos listas en tu cabeza.', { filas: [{ tex: '$\\text{mcm}(3, 5)$', r: '15' }, { tex: '$\\text{mcd}(16, 24)$', r: '8' }], fichas: ['15', '8', '30', '4', '48'], pista: 'Para el mcm recorre múltiplos; para el mcd, divisores, empezando por el más grande.' },
        '$\\text{mcm}(3, 5) = 15$ y $\\text{mcd}(16, 24) = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Con 24 rosas y 40 claveles se arman los más ramos iguales posibles, sin que sobre. Completa.', { filas: [{ tex: '$\\text{ramos}$', r: '8' }, { tex: '$\\text{rosas en cada uno}$', r: '3' }, { tex: '$\\text{claveles en cada uno}$', r: '5' }], fichas: ['8', '3', '5', '4', '6', '10'], pista: 'La cantidad de ramos debe dividir a 24 y a 40: busca la mayor.' },
        'mcd(24, 40) = 8 ramos, con 3 rosas y 5 claveles.')],
  ], 'Los múltiplos salen de las tablas, los divisores parten exacto, los primos solo se parten en una fila.');

  xpAmplia('icf-ma-cuentas-3', {
    conecta: 'icf-ma-cuentas-2',
    desde: [
      ['Desde cero: exacta o con resto',
        xpMira('dibujo', 'En la lección anterior repartiste. A veces **no sobra nada** y a veces sí.', { dib: exacta, v: { n: 0, e: 0, r: 0 }, alto: 180 }, [
          ['Reparte 20 entre 5 grupos: a cada uno le tocan 4.', { n: 20 }, '$20 \\div 5 = 4$'],
          ['No sobra nada: la división es exacta.', { e: 1 }, '$20 = 5 \\cdot 4 + 0$'],
          ['Con 22 sobran 2: ahora la división no es exacta.', { n: 22, e: 0 }, '$22 = 5 \\cdot 4 + 2$'],
          ['Lo que sobra es el residuo. Si es 0, el reparto es justo.', { r: 1 }],
        ], 'Una división es exacta cuando el residuo es 0.'),
        xpHaz('casillas', '¿Cuánto sobra en cada reparto?', { filas: [{ tex: '$\\text{resto de } 31 \\div 4$', r: '3' }, { tex: '$\\text{resto de } 45 \\div 9$', r: '0' }], fichas: ['3', '0', '1', '7', '5'], pista: 'Busca el múltiplo más cercano sin pasarte y resta.' },
          '$31 = 4 \\cdot 7 + 3$ y $45 = 9 \\cdot 5 + 0$.')],
    ],
    despues: [
      ['Más difícil: ¿múltiplo o divisor?',
        xpMira('dibujo', '**Múltiplo** y **divisor** son las dos caras de la misma multiplicación.', { dib: relacion, v: { a: 0, m: 0, d: 0, i: 0, f: 0 }, alto: 196 }, [
          ['Mira la cuenta 28 = 4 · 7. De ahí salen dos frases.', { a: 1 }],
          ['28 es múltiplo de 4 y de 7: está en sus tablas.', { m: 1 }],
          ['4 y 7 son divisores de 28: lo parten exacto.', { d: 1 }],
          ['Los múltiplos de un número son iguales o mayores y nunca se acaban.', { i: 1 }],
          ['Los divisores son pocos y nunca pasan del número.', { f: 1 }],
        ], 'Si a = b · c, entonces a es múltiplo de b y de c, y b y c son divisores de a.'),
        xpHaz('fichas', 'Con $45 = 5 \\cdot 9$, completa las dos frases.', { slots: [{ x: 90, y: 40, w: 112, et: '45 es … de 5' }, { x: 250, y: 40, w: 112, et: '9 es … de 45' }], fichas: ['múltiplo', 'divisor', 'resto'], meta: ['múltiplo', 'divisor'], alto: 96, pista: 'El grande es el que está en la tabla; el pequeño es el que lo parte.' },
          '45 es múltiplo de 5 y 9 es divisor de 45.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un bus pasa cada 8 minutos y otro cada 12. Si pasan juntos a las 6:00, ¿cuándo coinciden de nuevo?', { letras: ABCD, paras: [['6:20'], ['6:24'], ['6:04'], ['7:36']], figura: { alto: 146, alt: 'Dos buses salen juntos a las 6:00; uno pasa cada 8 minutos y el otro cada 12', dib: figBuses812 } }, [
        ['Se busca el primer múltiplo que comparten 8 y 12.', { fig: 1 }, '$8, 16, 24$'],
        ['La A suma 8 y 12: sumar no encuentra coincidencias.', { luz: [0], nota: { 0: '8 + 12' } }],
        ['La C usa el divisor común, 4: ahí no pasa ningún bus.', { luz: [2], nota: { 2: 'es el mcd' } }],
        ['La D usa 8 · 12 = 96 minutos: coinciden, pero ya lo habían hecho.', { luz: [3], nota: { 3: 'no es la primera' } }],
        ['El primero común es 24: la B.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$\\text{mcm}(8, 12) = 24$'],
      ], '«Cuándo vuelven a coincidir» pide un múltiplo común; «los grupos más grandes», un divisor común.'),
      xpHaz('hoja', 'Con 36 lápices y 54 borradores se arman estuches iguales sin que sobre. Toca el mayor número de estuches.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['6'], ['18'], ['108'], ['90']], figura: { alto: 132, alt: 'Treinta y seis lápices y cincuenta y cuatro borradores', dib: figEstuches }, pista: 'El número de estuches debe partir exacto a 36 y a 54. Busca el más grande.' }, 'mcd(36, 54) = 18 estuches.')],
    cierre: 'Múltiplos para coincidir, divisores para repartir sin sobras y primos como ladrillos de todos los números.',
  });
}
;
//#archivo js/explora-icf-ma-base.js
// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): explicación de cada lección, desde
// cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (recta, saltos, signos,
// barras, cuadrícula de 100, capas, fichas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no
// salen en los ejercicios de la lección (js/courses/preicfes-ma-base.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];

  // El número n con el punto corrido k lugares (k > 0 a la derecha): las cifras quietas en sus casillas y el punto que se mueve.
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -4; i <= 5; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');   // el resultado lo dice la cuenta de abajo
  };
  // Antes y ahora, en porcentaje del precio de antes. v { b: porcentaje de ahora, t: rótulo }
  const factor = (v, K) => {
    const s = 1.4, b = Math.max(0, v.b);
    return K.r(70, 30, 100 * s, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(76 + 100 * s, 50, '100 %', 's', 'start') +
      K.r(70, 76, b * s, 30, b >= 100 ? 'fA' : 'fg', 4) + K.t(64, 96, 'ahora', 's tm', 'end') + K.t(76 + b * s, 96, `${Math.round(b)} %`, 's', 'start') +
      K.l(70 + 100 * s, 22, 70 + 100 * s, 114, 'lm d') + K.t(170, 132, v.t || '', 'ta');
  };
  // La máquina de un parqueadero: entran horas, sale 3 + 2 · horas (en miles). v { x, s: 0 oculta | 1 muestra la salida, t }
  const maquina = (v, K) => {
    const y = 64, x = Math.round(v.x), sale = 3 + 2 * x;
    return K.t(170, 18, v.t || '', 's ta') + K.c(34, y, 20, 'fc') + K.t(34, y + 6, `${x}`, 'b ta') + K.t(34, y + 38, 'horas', 's tm') +
      K.l(54, y, 84, y, 'lm') + K.r(84, y - 22, 66, 44, 'fa', 10) + K.t(117, y + 6, '× 2', 'b') +
      K.l(150, y, 180, y, 'lm') + K.r(180, y - 22, 66, 44, 'fg', 10) + K.t(213, y + 6, '+ 3', 'b') +
      K.l(246, y, 280, y, 'lm') + K.c(302, y, 22, 'fc') + K.t(302, y + 6, v.s >= 0.5 ? `${sale}` : '?', `b ${v.s >= 0.5 ? 'ta' : 'tm'}`) + K.t(302, y + 40, 'mil', 's tm');
  };
  // Balanza: lo de cada plato y, si se quita de un solo lado, se inclina. v { L, R, tilt: 0 derecha | 1 inclinada }
  const balanza = (v, K) => {
    const g = (v.tilt || 0) * 12, yl = 74 + g, yr = 74 - g;
    return K.p([[160, 128], [180, 128], [170, 84]], 'fa') + K.l(70, yl, 270, yr, 'la gr') +
      K.l(70, yl, 70, yl + 10, 'lm') + K.r(28, yl + 10, 84, 30, 'fc', 8) + K.t(70, yl + 30, v.L || '', 'b') +
      K.l(270, yr, 270, yr + 10, 'lm') + K.r(228, yr + 10, 84, 30, 'fc', 8) + K.t(270, yr + 30, v.R || '', 'b') +
      K.t(170, 24, (v.tilt || 0) > 0.5 ? 'se inclinó' : 'derecha', `s ${(v.tilt || 0) > 0.5 ? 'tg' : 'tm'}`);
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const sg = x => String(Math.round(x) || 0).replace('-', '−');
  // La recta de los enteros a la altura y; X pasa un número a píxeles.
  const NX = t => 170 + t * 18.5;
  const regla = (K, y, lo = -8, hi = 8, X = NX) => {
    let h = K.l(X(lo) - 8, y, X(hi) + 8, y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, sg(t), t ? 's tm' : 's');
    return h;
  };
  // Saltos de uno en uno desde `de` hasta x (a medio camino, el último arco va a medias).
  const brincos = (K, de, x, y, cls, X = NX) => {
    const d = x >= de ? 1 : -1, n = Math.abs(x - de); let h = '';
    for (let i = 0; i < n - 0.02 && i < 18; i++) {
      const a = X(de + d * i), b = X(de + d * (i + 1)), f = clip(n - i), r = Math.abs(b - a) / 2;
      h += K.arc((a + b) / 2, y, r, d > 0 ? 180 : 0, d > 0 ? 180 - 180 * f : 180 * f, cls);
    }
    return h;
  };
  // A cada lado del cero: pilas de fichas de lo que se tiene o se debe.
  const lados = (v, K) => {
    const y = 140, x = v.x, n = Math.abs(x);
    const pila = (en, k, tono) => { let s = ''; for (let i = 0; i < 8; i++) s += K.f(clip(k - i), K.r(NX(en) - 8, 116 - i * 11, 16, 9, tono, 3)); return s; };
    const rot = (en, k) => K.f(clip(Math.abs(k)), VV.chip(NX(en), 116 - 11 * Math.max(0, Math.abs(k) - 1) - 17, `${k < 0 ? 'debe' : 'tiene'} ${Math.abs(Math.round(k))}`, k < 0 ? 'ff' : 'fa'));
    let h = K.f(v.e, K.l(NX(0), 34, NX(0), y - 10, 'lm d') + K.t(NX(0), 24, 'frontera', 's tm')) + regla(K, y);
    h += pila(x, n, x > 0 ? 'fa' : 'ff') + rot(x, x) + K.f(v.c, pila(-2, 2 * clip(v.c), 'ff') + rot(-2, -2));
    h += VV.punto(NX(x), y, x < -0.05 ? 'fF' : 'fA') + K.f(v.c, VV.punto(NX(-2), y, 'fF', 5));
    h += K.f(v.t, K.t(270, 184, 'tener', 'ta')) + K.f(v.d, K.t(70, 184, 'deber', 'tf'));
    return h + K.f(v.r, VV.flecha(292, 196, 48, 196, 'lg gr', { fluye: true }) + K.t(170, 216, 'más a la izquierda: menor', 's tg'));
  };
  // Un termómetro y la recta: sumar es caminar; al final, la misma cuenta con dinero.
  const camina = (v, K) => {
    const y = 176, x = v.x, ty = t => 106 - (t + 8) / 16 * 84, n = Math.abs(x - v.de);
    const nivel = ty(mez(-8, x, v.t));
    let s = K.r(36, 16, 14, 100, 'fc', 7) + K.r(39, nivel, 8, 114 - nivel, x < 0 ? 'fF' : 'fA', 4) + K.c(43, 118, 13, x < 0 ? 'fF' : 'fA') +
      K.l(52, ty(0), 60, ty(0), 'lm') + K.t(66, ty(0) + 4, '0', 's tm', 'start') + VV.num(190, 62, `${sg(x)} °C`) + K.t(190, 88, 'temperatura', 's tm');
    let h = K.f(1 - 2 * v.m, s);
    let d = K.t(66, 22, 'tienes 2', 's ta') + K.c(52, 46, 12, 'fa') + K.c(82, 46, 12, 'fa') + K.t(66, 80, 'gastas 7', 's tf');
    for (let i = 0; i < 7; i++) d += K.r(18 + (i % 4) * 25, 88 + Math.floor(i / 4) * 17, 20, 12, i < 2 ? 'fa' : 'ff', 3);
    h += K.f(2 * v.m - 1, d + VV.num(228, 62, `${sg(x)} mil`, '', 'tf') + K.t(228, 88, 'tu saldo: debes', 's tm'));
    h += regla(K, y) + brincos(K, v.de, x, y, x < v.de ? 'lf gr' : 'la gr') + K.c(NX(v.de), y, 5, 'fg');
    h += K.f(clip(n), K.t(NX((x + v.de) / 2), y - 22, `${x >= v.de ? '+' : ''}${sg(x - v.de)}`, x >= v.de ? 'ta' : 'tf'));
    return h + VV.punto(NX(x), y);
  };
  // Sumar s iría por la flecha punteada; restar s camina al revés. La recta va de −6 a 10.
  const reves = (v, K) => {
    const y = 140, X = t => 170 + (t - 2) * 18.5, x = v.x, s = Math.round(v.s), a = X(4);
    let h = regla(K, y, -6, 10, X) + K.l(a, 90, a, y - 9, 'lm d');
    h += K.f(v.g * clip(Math.abs(v.s)), VV.flecha(a, 96, X(4 + v.s), 96, 'lg d gr') + K.t(X(4 + v.s / 2), 86, `sumar ${sg(s)}`, 's tg'));
    h += VV.flecha(a, 120, X(x), 120, 'la gr', { fluye: true }) + K.f(clip((Math.abs(x - 4) - 1) / 2), K.t(X((4 + x) / 2), 188, `restar ${sg(s)}: al revés`, 's ta'));
    let p = '';
    for (let i = 0; i < 3; i++) p += K.r(112 + i * 42, 14, 32, 24, 'ff', 5) + K.t(128 + i * 42, 31, '−1', 's tf') + K.l(110 + i * 42, 40, 110 + i * 42 + 36 * clip(v.p * 3 - i), 40 - 28 * clip(v.p * 3 - i), 'lm');
    h += K.f(v.p, p + K.t(170, 60, 'deuda perdonada: +3', 's to'));
    return h + K.c(a, y, 5, 'fg') + VV.punto(X(x), y);
  };
  // La cadena de saltos de −2; con veces negativas (g) toda la cadena da la vuelta en el cero.
  const cadena = (v, K) => {
    const y = 142, s = 1 - 2 * clip(v.g), n = v.n, tot = -2 * n * s, veces = Math.round(n) * (v.g > 0.5 ? -1 : 1);
    let h = regla(K, y);
    for (let i = 0; i < 3; i++) h += K.f(clip(n - i), K.c(110 + i * 60, 24, 13, 'fc') + K.c(105 + i * 60, 21, 1.8, 'fk') + K.c(115 + i * 60, 21, 1.8, 'fk') + K.arc(110 + i * 60, 24, 6, 215, 325, '') +
      VV.chip(110 + i * 60, 56, '−2', v.g > 0.5 ? 'fc' : 'ff'));
    for (let i = 0; i < n - 0.02 && i < 4; i++) {
      const a = NX(-2 * i * s), b = NX(-2 * (i + clip(n - i)) * s);
      h += `<path class="xl ${s < 0 ? 'la' : 'lf'} gr" d="M${K.n(a)} ${y} Q${K.n((a + b) / 2)} ${K.n(y - 44 * Math.abs(s) - 4)} ${K.n(b)} ${y}"/>`;
    }
    h += K.c(NX(0), y, 5, 'fg') + VV.punto(NX(tot), y, tot > 0.05 ? 'fA' : 'fF') + K.t(170, 94, `veces: ${sg(veces)}`, v.g > 0.5 ? 'ta' : 'tm');
    h += K.f(v.d, VV.num(170, 202, sg(tot), 'mil', tot > 0 ? 'ta' : 'tf'));
    return h + K.f(v.w, VV.chip(276, 192, 'ganancia', 'fa'));
  };
  // Tres factores: cada signo menos le da una vuelta al producto.
  const vueltas = (v, K) => {
    const val = [1, 2, 5], en = [v.a, v.b, v.c], prod = en.reduce((p, a) => p * (1 - 2 * clip(a)), 1), menos = en.filter(a => a > 0.5).length;
    let h = '';
    val.forEach((n, i) => { const x = 80 + i * 90, neg = en[i] > 0.5; h += K.r(x - 30, 14, 60, 48, neg ? 'ff' : 'fa', 10) + K.t(x, 47, `${neg ? '−' : ''}${n}`, `B ${neg ? 'tf' : 'ta'}`) + (i < 2 ? K.t(x + 45, 45, '·', 'b') : ''); });
    h += VV.chip(170, 86, `signos menos: ${menos}`, menos % 2 ? 'ff' : 'fc');
    h += K.l(34, 134, 306, 134, 'lm') + [-10, 0, 10].map(t => K.l(170 + t * 12, 128, 170 + t * 12, 140, 'lm') + K.t(170 + t * 12, 158, sg(t), 's tm')).join('') +
      K.t(40, 118, 'negativo', 's tf', 'start') + K.t(300, 118, 'positivo', 's ta', 'end');
    h += K.f(v.m, VV.punto(170 + 120 * prod, 134, prod < 0 ? 'fF' : 'fA', 8));
    return h + K.f(v.r, K.t(170, 186, 'menos en número par: positivo', 's ta') + K.t(170, 206, 'menos en número impar: negativo', 's tf'));
  };
  // Cuánto separa −5 de 2: una cinta que se estira y se parte en el cero.
  const separa = (v, K) => {
    const y = 120, x = v.x, n = x + 5, fin = Math.min(0, x);
    let h = regla(K, y) + brincos(K, -5, x, y, 'la');
    for (let i = 0; i < 7; i++) h += K.f(clip((n - i - 0.5) * 2), K.t(NX(-4.5 + i), y - 16, `${i + 1}`, 's ta'));
    const bandera = (t, rot, tono) => K.l(NX(t), 60, NX(t), y - 9, 'lm') + VV.chip(NX(t), 50, rot, tono);
    h += K.f(v.p, bandera(-5, 'madrugada', 'fa') + bandera(2, 'mediodía', 'fg'));
    h += K.r(NX(-5), 152, NX(fin) - NX(-5), 11, v.t > 0.5 ? 'fg' : 'fa', 3) + (x > 0 ? K.r(NX(0), 152, NX(x) - NX(0), 11, 'fa', 3) : '');
    h += K.f(v.t, K.t(NX(-2.5), 180, '5', 'tg') + K.t(NX(1), 180, '2', 'ta'));
    h += K.f(v.u, K.cota(NX(-5), 190, NX(2), 190, '7 grados', 'ta'));
    h += K.f(v.w, `<rect class="xl lf d" x="${K.n(NX(-5) - 4)}" y="148" width="${K.n(NX(0) - NX(-5) + 4)}" height="19" rx="6"/>` + K.t(272, 207, 'no lo olvides', 's tf'));
    return h + K.c(NX(-5), y, 5, 'fg') + VV.punto(NX(x), y);
  };
  // Una barra que se parte en cinco partes iguales (o, con e, en partes desiguales).
  const tableta = (v, K) => {
    const raro = [0, 30, 128, 164, 242, 280], corte = i => 30 + mez(i * 56, raro[i], v.e), gap = 4 * clip(v.c), n = Math.round(v.n);
    let h = K.f(1 - v.c, K.r(30, 34, 280, 52, 'fa', 6)) + K.f(v.t, K.t(170, 22, 'un entero', 'tm'));
    for (let i = 0; i < 5; i++) { const x = corte(i) + gap / 2, w = corte(i + 1) - corte(i) - gap; h += K.f(v.c, K.r(x, 34, w, 52, 'fc', 5) + K.f(clip(v.n - i), K.r(x, 34, w, 52, 'fA', 5))); }
    h += K.f(v.b * (1 - 2 * v.e), K.l(146, 150, 194, 150, 'gr') + K.t(170, 180, '5', 'B') + K.t(136, 174, 'partes iguales', 's tm', 'end') + VV.flecha(140, 170, 156, 170, 'lm'));
    h += K.f(v.a * (1 - 2 * v.e), K.t(170, 139, `${n}`, 'B ta') + K.t(136, 132, 'las que tomas', 's ta', 'end') + VV.flecha(140, 128, 156, 128, 'la'));
    h += K.f(2 * v.q - 1, VV.chip(266, 150, 'tres quintos', 'fa'));
    return h + K.f(2 * v.e - 1, K.t(170, 110, 'las partes no son iguales', 'tf') + K.t(170, 150, '¿qué fracción es?', 'b tf'));
  };
  // Dos tercios arriba; abajo la misma barra cortada más fino. Las flechas multiplican o dividen.
  const equivale = (v, K) => {
    const x0 = 24, W = 240, k = v.k > 3 ? 4 : v.k > 1.5 ? 2 : 1, corta = (y, i, f) => K.f(f, K.l(x0 + W * i, y, x0 + W * i, y + 28, ''));
    let h = K.r(x0, 28, W, 28, 'fc', 3) + K.r(x0, 28, W * 2 / 3 * clip(v.a), 28, 'fa', 3) + corta(28, 1 / 3, 1) + corta(28, 2 / 3, 1) + K.t(300, 49, '2/3', 'b ta');
    let b = K.r(x0, 70, W, 28, 'fc', 3) + K.r(x0, 70, W * 2 / 3, 28, 'fg', 3);
    for (let i = 1; i < 12; i++) b += corta(70, i / 12, i % 4 === 0 ? 1 : i % 2 === 0 ? clip(v.k - 1) : clip((v.k - 2) / 2));
    h += K.f(v.b, b + K.t(300, 91, `${2 * k}/${3 * k}`, 'b tg') + K.l(x0 + W * 2 / 3, 18, x0 + W * 2 / 3, 110, 'la d'));
    const frac = (x, a, d, cls) => K.t(x, 145, a, `b ${cls}`) + K.l(x - 16, 154, x + 16, 154, '') + K.t(x, 178, d, `b ${cls}`);
    const paso = (izq, rot, cls) => [139, 172].map(y => VV.flecha(izq ? 210 : 130, y, izq ? 130 : 210, y, cls, { fluye: true })).join('') + K.t(170, 130, rot, 's') + K.t(170, 192, rot, 's');
    h += K.f(Math.max(v.m, v.s), frac(100, '2', '3', 'ta') + frac(240, '8', '12', 'tg'));
    return h + K.f(2 * v.m - 1, paso(false, '× 4', 'la')) + K.f(2 * v.s - 1, paso(true, '÷ 4', 'lg'));
  };
  // Dos barras que se cortan en doceavos; al sumar, los pedazos bajan a una sola.
  const doceavos = (v, K) => {
    const x0 = 22, u = 22, W = 264, suma = v.s > 0.5, A = mez(9, 2, v.s) * u * clip(v.e), B = mez(8, 3, v.s) * u * clip(v.e);
    const barra = (y, f, tono, n, rot, cuenta) => {
      let s = K.r(x0, y, W, 28, 'fc', 3) + K.r(x0, y, f, 28, tono, 3);
      for (let i = 1; i < n; i++) s += K.f((1 - v.d) * (1 - v.s), K.l(x0 + i * W / n, y, x0 + i * W / n, y + 28, ''));
      for (let i = 1; i < 12; i++) s += K.f(Math.max(v.d, v.s), K.l(x0 + i * u, y, x0 + i * u, y + 28, 'lm'));
      return s + K.t(x0, y - 7, rot, 's tm', 'start') + K.f(v.e, K.t(312, y + 20, cuenta, `b ${tono === 'fa' ? 'ta' : 'tg'}`));
    };
    let h = barra(26, A, 'fa', 4, suma ? 'un sexto' : 'tres cuartos', suma ? '2/12' : v.d > 0.5 ? '9/12' : '3/4') +
      barra(84, B, 'fg', 3, suma ? 'un cuarto' : 'dos tercios', suma ? '3/12' : v.d > 0.5 ? '8/12' : '2/3');
    h += K.f(v.c * (1 - v.s), `<rect class="xl lf gr" x="${x0 + 8 * u}" y="26" width="${u}" height="28" rx="3"/>` + K.t(x0 + 8.5 * u, 70, 'un pedazo más', 's tf'));
    let j = K.r(x0, 156, W, 28, 'fc', 3);
    for (let i = 1; i < 12; i++) j += K.l(x0 + i * u, 156, x0 + i * u, 184, 'lm');
    h += K.f(v.j, j + K.t(x0, 149, 'juntas', 's tm', 'start') + K.f(clip(v.j * 3 - 2), K.t(312, 176, '5/12', 'b to')));
    return h + K.f(clip(v.j * 4), K.r(x0, mez(26, 156, v.j), 2 * u, 28, 'fa', 3) + K.r(mez(x0, x0 + 2 * u, v.j), mez(84, 156, v.j), 3 * u, 28, 'fg', 3));
  };
  // Treinta láminas que se reparten en grupos; después, la mitad de dos tercios.
  const laminas = (v, K) => {
    const n = Math.round(v.n);
    let s = '';
    for (let k = 0; k < 5; k++) s += K.f(v.g, K.r(18 + k * 62, 24, 52, 88, k < v.n - 0.5 ? 'fg' : 'fc', 10));
    for (let i = 0; i < 30; i++) {
      const k = Math.floor(i / 6), c = Math.floor((i % 6) / 3), x = mez(62 + Math.floor(i / 3) * 24, 33 + k * 62 + c * 22, v.g), y = 44 + (i % 3) * 24;
      s += K.c(x, y, 8, k < v.n - 0.5 ? 'fG' : 'fA');
    }
    s += K.t(170, 136, n ? `${n} grupos: ${n * 6} láminas` : v.g > 0.5 ? '5 grupos de 6' : '30 láminas', n ? 'b tg' : 'b ta');
    s += K.f(v.r, VV.chip(92, 166, '30 ÷ 5 = 6', 'fa') + VV.chip(248, 166, `${n || 2} · 6 = ${(n || 2) * 6}`, 'fg'));
    let h = K.f(v.i * (1 - v.f), s);
    let b = K.r(30, 50, 280, 48, 'fc', 3) + K.r(30, 50, 280 * 2 / 3, 48, 'fa', 3) + K.l(30 + 280 / 3, 50, 30 + 280 / 3, 98, '') + K.l(30 + 560 / 3, 50, 30 + 560 / 3, 98, '');
    for (const i of [1, 3, 5]) b += K.f(v.h, K.l(30 + 280 * i / 6, 50, 30 + 280 * i / 6, 50 + 48 * clip(v.h), 'lm'));
    b += K.f(v.h, K.r(30, 50, 280 / 3, 48, 'fg', 3) + K.l(30 + 280 / 6, 50, 30 + 280 / 6, 98, 'lm'));
    b += K.t(30 + 280 / 3, 36, 'lo pintado: 2/3', 'ta') + K.f(v.h, K.t(30 + 280 / 6, 122, 'su mitad', 's tg') + K.t(170, 160, '2/6 = 1/3', 'B tg'));
    return h + K.f(v.f, b);
  };
  // 40 mil en una barra: lo gastado cae y la segunda fracción se saca de lo que quedó.
  const quedo = (v, K) => {
    const X = m => 30 + 7 * m, queda = v.b > 0.5 ? 20 : v.a > 0.5 ? 30 : 40;
    let h = K.t(mez(mez(170, 205, v.a), 240, v.b), 28, queda === 40 ? '40 mil' : `quedan ${queda} mil`, 'b ta');
    [[0, v.a, 'almuerzo'], [10, v.b, 'un tercio'], [20, 0, ''], [30, 0, '']].forEach(([m, cae, rot]) => {
      const y = mez(44, 126, cae);
      h += K.r(X(m) + 1.5 * clip(v.c), y, 70 - 3 * clip(v.c), 40, cae > 0.05 ? 'fg' : 'fa', 5) + K.f(v.c, K.t(X(m) + 35, y + 26, '10', 'b'));
      if (rot) h += K.f(clip(cae * 3 - 2), K.t(X(m) + 35, 186, rot, 's tg'));
    });
    h += [0, 1, 2].map(i => K.f(v.r * (i ? 1 : 1 - 2 * v.b), K.t(X(15 + i * 10), 104, '1/3', 's tm'))).join('');
    h += K.f(v.w, `<rect class="xl lf gr d" x="${X(10)}" y="40" width="93" height="48" rx="6"/>` + K.t(250, 146, '1/3 de 40: no', 'tf') + K.t(250, 168, 'ya cambió', 's tf'));
    return h + K.f(v.t * (1 - v.c), K.t(170, 70, 'el dinero', 's'));
  };
  // La cuadrícula de 100: filas, casillas y el círculo que muestra qué parte es.
  const grilla = (K, k) => { let h = ''; for (let i = 0; i < 100; i++) h += K.r(18 + (i % 10) * 15.5, 16 + Math.floor(i / 10) * 15.5, 13.5, 13.5, i < Math.round(k) ? 'fA' : 'fc', 2); return h; };
  const centesimas = (v, K) => {
    const k = Math.round(v.k), rot = { 1: 'una casilla', 10: 'una fila', 25: 'dos filas y cinco', 50: 'la mitad' }[k] || (k ? `${k} casillas` : '100 casillas');
    let h = grilla(K, v.k) + K.f(v.e, `<rect class="xl lg gr" x="13" y="11" width="163" height="163" rx="7"/>`) + K.t(95, 194, rot, 's tm');
    h += K.t(258, 50, k ? `${k / 100}` : '1 entero', k ? 'B ta' : 'b tg') + K.f(clip(v.k), K.t(258, 76, `${k} de 100`, 's tm'));
    h += K.f(v.q, K.c(258, 126, 34, 'fc') + K.sec(258, 126, 34, 90 - 3.6 * v.k, 90, 'fa') + K.t(258, 178, v.k > 37 ? 'medio' : 'un cuarto', 's ta'));
    return h + K.f(v.z, K.t(258, 196, '0.5 = 0.50', 's tg'));
  };
  const porciento = (v, K) => {
    const k = Math.round(v.k), val = Math.round(v.k * 1.5);
    let h = grilla(K, v.k) + K.f(v.e, `<rect class="xl lg gr" x="13" y="11" width="163" height="163" rx="7"/>`) + K.t(95, 194, k ? `${k} de cada 100` : 'las 100 casillas', 's tm');
    h += K.t(226, 52, k ? `${k} %` : '100 %', 'B ta');
    h += K.f(v.d, VV.flecha(226, 66, 226, 90, 'lg', { fluye: true }) + K.t(226, 116, (k / 100).toFixed(2), 'B tg') + K.t(226, 140, 'dos lugares', 's tm'));
    return h + K.f(v.t, K.t(298, 20, '150', 's') + K.r(284, 28, 28, 140, 'fc', 6) + K.r(284, 168 - 1.4 * v.k, 28, 1.4 * v.k, 'fg', 6) + K.t(298, 190, `${val}`, 'b tg'));
  };
  // Las capas de una cuenta: a la izquierda la capa que toca; a la derecha, cómo va quedando.
  const pastel = (v, K) => {
    const p = v.p, paso = Math.round(p);
    let h = '';
    ['paréntesis', 'potencias', '× y ÷', '+ y −'].forEach((c, i) => { h += VV.chip(56, 54 + i * 40, c, paso - 1 === i ? 'fg' : 'fc', paso - 1 === i ? '' : 'tm'); });
    const R = [[['4', 140], ['+', 166], ['2', 192], ['·', 215], ['(7 − 3)²', 266]], [['4', 140], ['+', 166], ['2', 192], ['·', 215], ['4²', 266]],
      [['4', 140], ['+', 166], ['2', 192], ['·', 215], ['16', 266]], [['4', 170], ['+', 208], ['32', 252]], [['36', 214]]];
    const MARCA = [[230, 74], [248, 36], [180, 108], [150, 128]];
    R.forEach((fila, k) => {
      const y = 36 + k * 40;
      if (k < 4) h += K.f(paso === k + 1 ? clip(1 - 2 * Math.abs(p - k - 1)) : 0, K.r(MARCA[k][0], y - 20, MARCA[k][1], 28, 'fa', 7));   // lo que se resuelve en este momento
      h += K.f(k ? clip(p - k + 1) : 1, fila.map(([t, x]) => K.t(x, y, t, k === 4 ? 'B to' : paso > k ? 'b tm' : 'b')).join(''));
    });
    return h;
  };
  // El número escondido como una caja: el doble, más 6, da 30; para hallarlo se quita y se reparte.
  const escondido = (v, K) => {
    const hallado = v.d > 0.5, rot = hallado ? '12' : 'x', W = mez(280, 224, v.d);
    let h = K.f(v.t, K.r(30, 18, W, 30, 'fa', 6) + K.t(30 + W / 2, 38, hallado ? '30 − 6 = 24' : 'en total: 30', 'b ta'));
    h += K.f(v.a, K.r(31, 64, 110, 36, 'fa', 6) + K.t(86, 88, rot, 'b ta')) + K.f(v.b, K.r(143, 64, 110, 36, 'fa', 6) + K.t(198, 88, rot, 'b ta'));
    h += K.f(v.c * (1 - 0.35 * clip(v.d)), K.r(255, mez(64, 108, v.d), 54, 36, 'fg', 6) + K.t(282, mez(88, 132, v.d), '+ 6', 'b tg'));
    h += K.f(v.d, K.t(142, 128, '24 ÷ 2 = 12', 'b ta'));
    let e = '';
    for (const x of [30, 176]) e += K.r(x, 156, 88, 30, 'fa', 6) + K.t(x + 44, 176, 'x', 'b ta') + K.r(x + 90, 156, 45, 30, 'fg', 6) + K.t(x + 112, 176, '6', 'b tg') + `<rect class="xl lf d" x="${x - 3}" y="152" width="141" height="38" rx="8"/>`;
    return h + K.f(v.e, e + K.t(170, 208, '2(x + 6): dos veces todo', 's tf'));
  };

  // ------------------------------------------------- la figura del problema en «Así lo pregunta el examen» (escena hoja)
  // Un pozo o el mar: la superficie es el 0. ver[n] = cuántos movimientos dibuja la figura n (con 0 solo se listan).
  const pozo = o => (K, n) => {
    const Y = q => 22 + (o.techo - q) * o.u, ver = (o.ver || [0])[n] || 0;
    let h = K.r(70, Y(0), 252, Y(o.lo) - Y(0) + 8, o.fondo || 'fz', 0) + K.l(62, Y(0), 322, Y(0), 'gr') + K.t(320, Y(0) - 6, o.arriba, 's tm', 'end');
    for (let q = 0; q >= o.lo; q -= o.cada) h += K.l(64, Y(q), 72, Y(q), 'lm') + K.t(58, Y(q) + 4, sg(q), `s ${q ? 'tm' : 'ta'}`, 'end');
    let en = o.desde, x = 130;
    h += K.c(x, Y(en), 7, 'fG') + K.t(x - 12, Y(en) + 4, o.quien, 's ta', 'end');
    if (!ver) return h + o.movs.map((m, i) => VV.chip(268, Y(o.desde) - 30 + i * 30 - (o.movs.length - 2) * 15, `${m > 0 ? 'sube' : 'baja'} ${Math.abs(m)} m`, 'fc')).join('');
    o.movs.slice(0, ver).forEach(m => {
      const x2 = x + 40;
      h += K.l(x, Y(en), x2, Y(en), 'lm d') + VV.flecha(x2, Y(en), x2, Y(en + m), m > 0 ? 'la gr' : 'lf gr') +
        K.t(x2 + 7, (Y(en) + Y(en + m)) / 2 + 4, `${m > 0 ? '+' : '−'}${Math.abs(m)}`, `s ${m > 0 ? 'ta' : 'tf'}`, 'start');
      en += m; x = x2;
    });
    return h + K.c(x, Y(en), 5, 'fA') + K.t(x + 30, Y(en) + 4, `${sg(en)} m`, 's', 'start');
  };
  // El dinero de Pedro en una barra (miles): 0 los datos, 1 el libro, 2 el tercio del total (trampa), 3 el tercio de lo que quedó.
  const pedro = (K, n) => {
    const X = m => 30 + m * 280 / 36, y = 40, H = 32;
    let h = K.t(170, 24, '36 000 pesos', 's ta') + K.r(X(0), y, X(36) - X(0), H, 'fc', 4);
    if (n === 2) {
      for (const m of [12, 24]) h += K.l(X(m), y - 4, X(m), y + H + 4, 'lf d');
      h += K.r(X(0), y, X(12) - X(0), H, 'ff', 4) + K.t(X(6), y + 21, '12 000', 's') + K.t(170, y + H + 24, 'un tercio de los 36 000: no', 's tf');
      return h;
    }
    for (const m of [9, 18, 27]) h += K.l(X(m), y, X(m), y + H, n === 3 && m > 9 ? 'ls' : 'lm');
    if (!n) return h + K.t(170, y + H + 24, 'libro: 1/4 · comida: 1/3 de lo que queda', 's tm');
    h += K.r(X(0), y, X(9) - X(0), H, 'fg', 4) + K.t(X(4.5), y + 21, 'libro', 's');
    if (n === 1) return h + K.cota(X(9), y + H + 14, X(36), y + H + 14, 'quedan 27 000', 'ta');
    for (const m of [18, 27]) h += K.l(X(m), y - 4, X(m), y + H + 4, 'la d');
    return h + K.r(X(9), y, X(18) - X(9), H, 'fa', 4) + K.t(X(13.5), y + 21, 'comida', 's') + K.cota(X(18), y + H + 14, X(36), y + H + 14, 'quedan 18 000', 'to');
  };
  // La huerta de 48 m² (una casilla es 1 m²): la mitad con maíz; lo que queda, sin marcar.
  const huerta = K => {
    let h = K.t(122, 20, 'maíz: la mitad', 's tg') + K.t(218, 20, 'lo que queda', 's tm');
    for (let i = 0; i < 48; i++) { const c = i % 8, f = Math.floor(i / 8); h += K.r(74 + c * 24 + 1, 28 + f * 16 + 1, 22, 14, c < 4 ? 'fg' : 'fc', 2); }
    return h + K.t(170, 146, '48 m² · fríjol: 1/3 de lo que queda', 's tm');
  };
  // El precio del televisor: 0 los datos; después, la barra de `factor` con lo que hace cada opción.
  const tele = (K, n) => {
    if (n) return factor([{}, { b: 75, t: 'se queda el 75 %' }, { b: 25, t: '× 0.25: solo el descuento' }, { b: 125, t: '× 1.25: así sube' }, { b: 75, t: '1 200 000 · 0.75 = 900 000' }][n], K);
    let h = K.r(70, 30, 140, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(216, 50, '1 200 000', 's', 'start');
    for (let k = 1; k < 4; k++) h += K.l(70 + 35 * k, 30, 70 + 35 * k, 60, 'lm');
    return h + K.t(170, 96, 'baja 25 %', 'b tg') + K.t(170, 122, 'cada rayita: 25 %', 's tm');
  };
  // El sueldo de antes y el de ahora, con el pedazo que se le suma (sin decir cuánto da).
  const sueldo = K => K.r(70, 30, 140, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(216, 50, '2 000 000', 's', 'start') +
    K.r(70, 80, 140, 30, 'fc', 4) + K.r(210, 80, 8.4, 30, 'fg', 2) + K.t(64, 100, 'ahora', 's tm', 'end') + K.t(226, 100, '¿?', 'b tg', 'start') +
    K.t(214, 130, '+6 % del de antes', 's tg');
  // Lo fijo y lo repetido hasta lo que se pagó. ver[n]: 0 los datos, 1 repartir sin quitar lo fijo, 2 la cuenta buena.
  const pedido = o => (K, n) => {
    const X = m => 24 + m * 290 / o.max, y = 40, H = 26, modo = (o.ver || [0])[n] || 0, bloque = (a, cls, et) => K.r(X(a) + 1, y, X(o.cada) - X(0) - 2, H, cls, 3) + (et ? K.t(X(a + o.cada / 2), y - 6, et, 's ta') : ''), corto = o.corto || o.rot;
    let h = K.l(X(o.total), y - 10, X(o.total), y + H + 6, 'lg d') + K.t(X(o.total) + 4, y - 16, `pagó ${o.rot(o.total)}`, 's tg', 'end');
    h += K.t(24, y + H + 24, `${o.etF}: ${o.rot(o.fijo)}, una vez`, 's tm', 'start') + K.t(24, y + H + 42, `${o.etC}: ${o.rot(o.cada)} cada uno`, 's tm', 'start');
    if (modo === 1) {
      const k = o.total / o.cada;
      for (let i = 0; i < Math.floor(k); i++) h += bloque(i * o.cada, 'ff');
      return h + K.r(X(Math.floor(k) * o.cada) + 1, y, X(o.total) - X(Math.floor(k) * o.cada) - 1, H, 'ff d', 3) + K.t(170, y + H + 64, `${o.rot(o.total)} ÷ ${o.rot(o.cada)} = ${String(Math.round(k * 100) / 100)}: sin quitar lo fijo`, 's tf');
    }
    h += K.r(X(0), y, X(o.fijo) - X(0), H, 'fz', 3) + K.t(X(o.fijo / 2), y + 17, corto(o.fijo), 's');
    if (!modo) return h + bloque(o.fijo, 'fa', corto(o.cada)) + K.t(X(o.fijo + o.cada) + 16, y + 18, '…', 'b tm');
    const k = (o.total - o.fijo) / o.cada;
    for (let i = 0; i < k; i++) h += bloque(o.fijo + i * o.cada, 'fa', i ? '' : corto(o.cada));
    return h + K.t(170, y + H + 64, `${o.rot(o.fijo)} + ${k} · ${o.rot(o.cada)} = ${o.rot(o.total)}`, 's to');
  };
  const pesos = m => String(Math.round(m * 1000)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // ------------------------------------------------------------------------------------------- 1 · enteros: deber y tener
  xpLec('icf-ma-base-1', [
    ['Subir y bajar',
      xpMira('dibujo', 'Sumar es **moverse** por la recta: un positivo lleva a la derecha y un negativo, a la izquierda.', { dib: camina, v: { de: 2, x: 2, m: 0, t: 0 }, alto: 208 }, [
        ['Salimos de 2, como un termómetro que marca 2 grados.', { t: 1 }, '$2$'],
        ['Si la temperatura sube 4, damos 4 pasos a la derecha: llegamos a 6.', { x: 6 }, '$2 + 4 = 6$'],
        ['Volvamos al 2. Ahora la temperatura baja 7 grados.', { x: 2 }, '$2$'],
        ['Son 7 pasos a la izquierda: pasamos por el cero y quedamos en −5.', { x: -5 }, '$2 + (-7) = -5$'],
        ['Con dinero es igual: tener 2 mil y gastar 7 mil deja una deuda de 5 mil.', { m: 1 }, '$2 - 7 = -5$'],
      ], 'Sumar un positivo mueve a la derecha; sumar un negativo, a la izquierda. Al pasar el cero se sigue contando.'),
      xpHaz('recta', 'Sales de $-3$: arrastra la ficha para sumar $8$.', { modo: 'salto', min: -8, max: 8, desde: -3, suma: 8, meta: 5 }, 'Ocho pasos a la derecha: $-3 + 8 = 5$.'),
      xpHaz('recta', 'Ahora sales de $1$ y sumas $-6$.', { modo: 'salto', min: -8, max: 8, desde: 1, suma: -6, meta: -5 }, 'Seis pasos a la izquierda: $1 + (-6) = -5$.')],
    ['Restar es al revés',
      xpMira('dibujo', '**Restar** es caminar al revés de sumar. Por eso restar un negativo hace **subir**.', { dib: reves, v: { x: 4, s: 0, g: 0, p: 0 }, alto: 200 }, [
        ['Salimos de 4. Sumar 6 nos llevaría 6 pasos a la derecha.', { s: 6, g: 1 }, '$4$'],
        ['Restar 6 es ir al revés: 6 pasos a la izquierda. Llegamos a −2.', { x: -2 }, '$4 - 6 = -2$'],
        ['Volvamos al 4. ¿Qué será restar −3?', { x: 4, s: -3 }, '$4$'],
        ['Sumar −3 iría a la izquierda; restarlo va a la derecha. Llegamos a 7.', { x: 7 }, '$4 - (-3) = 7$'],
        ['Es como si te perdonaran una deuda de 3 mil: tu saldo sube 3.', { p: 1 }, '$4 - (-3) = 4 + 3$'],
      ], 'Restar es sumar el opuesto: restar un negativo sube. Quitar una deuda es ganar.'),
      xpHaz('recta', 'Haz $5 - 9$ con la ficha.', { modo: 'salto', min: -8, max: 8, desde: 5, resta: 9, meta: -4 }, 'Nueve pasos a la izquierda: $5 - 9 = -4$.'),
      xpHaz('recta', 'Y ahora $-6 - (-4)$: camina al revés de sumar $-4$.', { modo: 'salto', min: -8, max: 8, desde: -6, resta: -4, meta: -2 }, 'Quitar cuatro deudas sube cuatro: $-6 - (-4) = -6 + 4 = -2$.')],
    ['Repetir deudas',
      xpMira('dibujo', '**Multiplicar** es repetir el mismo salto. Una deuda repetida crece hacia los negativos.', { dib: cadena, v: { n: 0, g: 0, d: 0, w: 0 }, alto: 212 }, [
        ['Este salto mide −2: es deberle 2 mil a un amigo.', { n: 1 }, '$(-2) \\cdot 1 = -2$'],
        ['Si le debes 2 mil a cada uno de 3 amigos, el salto se repite 3 veces.', { n: 3 }, '$(-2) \\cdot 3 = -6$'],
        ['En total debes 6 mil: una deuda repetida sigue siendo deuda.', { d: 1 }, '$(-2) \\cdot 3 = -6$'],
        ['Si las veces son negativas, toda la cadena da la vuelta en el cero.', { g: 1 }, '$(-2) \\cdot (-3) = 6$'],
        ['Darle la vuelta a una deuda la vuelve ganancia: menos por menos da más.', { w: 1 }, '$(-2)(-3) = 6$'],
      ], 'Multiplicar es repetir saltos. Si las veces son negativas, la cadena da la vuelta: menos por menos da más.'),
      xpHaz('saltos', 'Cada salto mide $-3$. Lleva la punta hasta el aro.', { a: -3, min: -15, max: 15, meta: -9 }, 'Tres saltos de $-3$: $(-3) \\cdot 3 = -9$.'),
      xpMira('dibujo', 'Con varios factores no hay que pensar mucho: se **cuentan los signos menos**.', { dib: vueltas, v: { a: 0, b: 0, c: 0, m: 0, r: 0 }, alto: 214 }, [
        ['Multiplicamos 1 · 2 · 5. Sin signos menos, el producto es positivo: 10.', { m: 1 }],
        ['Con un signo menos, el producto da una vuelta y queda negativo.', { a: 1 }],
        ['Con dos, dos vueltas: una deshace la otra y vuelve a ser positivo.', { b: 1 }],
        ['Con tres, otra vuelta más: negativo otra vez.', { c: 1 }],
        ['No importa cuál es negativo, sino cuántos: par da más, impar da menos.', { r: 1 }],
      ], 'Número par de signos menos: el producto es positivo. Número impar: negativo.'),
      xpHaz('signos', 'Toca los factores para volverlos negativos y deja **dos** signos menos.', { factores: [3, 1, 2, 4], menos: 2 }, 'Dos signos menos, par: el producto es positivo.')],
    ['Ahora sí, un problema',
      xpHaz('recta', 'Un equipo empezó con $-4$ puntos de sanción y terminó con $3$ puntos. ¿Cuántos subió? Lleva la ficha de $-4$ a $3$ y cuenta.', { modo: 'distancia', min: -8, max: 8, ancla: -4, desde: -4, meta: 3 }, 'De $-4$ a $3$ hay $3 - (-4) = 7$: subió 7 puntos.')],
  ], 'Sumar mueve, restar va al revés, multiplicar repite y los signos menos se cuentan.');

  xpAmplia('icf-ma-base-1', {
    conecta: 'icf-ma-cuentas-2',
    desde: [
      ['Desde cero: deber y tener',
        xpMira('dibujo', 'Los números con signo dicen **de qué lado del cero** está algo: tener o deber, arriba o abajo.', { dib: lados, v: { e: 0, x: 0, t: 0, d: 0, c: 0, r: 0 }, alto: 224 }, [
          ['Ya sumas y restas. ¿Y si hay que quitar más de lo que se tiene?', {}],
          ['El cero es la frontera: ni tienes ni debes.', { e: 1 }],
          ['A la derecha están los positivos: tener 1, 2, 3 o 4 mil pesos.', { x: 4, t: 1 }, '$+4$'],
          ['A la izquierda, los negativos: −3 es deber 3 mil, o estar 3 grados bajo cero.', { x: -3, d: 1 }, '$-3$'],
          ['¿Qué es menos, −6 o −2? Deber 6 es peor que deber 2: −6 es menor.', { x: -6, c: 1 }, '$-6 < -2$'],
          ['La regla: en la recta es menor el que está más a la izquierda.', { r: 1 }, '$-6 < -2 < 0 < 4$'],
        ], 'El signo dice el lado: a la derecha del cero, tener; a la izquierda, deber. Es menor el que está más a la izquierda.'),
        xpHaz('recta', 'Arrastra la ficha hasta $-4$: deber 4 mil.', { modo: 'llegar', min: -8, max: 8, desde: 2, meta: -4 }, '$-4$ está cuatro pasos a la izquierda del cero.'),
        xpHaz('fichas', 'En tres pueblos hace $3$ °C, $-1$ °C y $-7$ °C. Ordénalos de la más fría a la más caliente.', { slots: fila('la más fría', 'la del medio', 'la más caliente'), fichas: ['3', '−1', '−7', '7'], meta: ['−7', '−1', '3'], alto: 96, pista: 'La más fría es la que está más a la izquierda del cero en la recta.' }, '$-7 < -1 < 3$: el más frío es el que está más lejos del cero hacia la izquierda.')],
    ],
    despues: [
      ['Más difícil: la distancia entre dos números',
        xpMira('dibujo', 'A veces no importa el lado sino **cuánto separa** dos números: cuánto subió una temperatura.', { dib: separa, v: { p: 0, x: -5, t: 0, u: 0, w: 0 }, alto: 216 }, [
          ['De madrugada hacía −5 grados y al mediodía, 2. ¿Cuánto subió?', { p: 1 }],
          ['Caminemos de −5 a 2 y contemos los pasos.', { x: 2 }, '$2 - (-5) = 7$'],
          ['Son 5 pasos hasta el cero y 2 más: 7 grados en total.', { t: 1 }, '$5 + 2 = 7$'],
          ['La cuenta es el mayor menos el menor: 2 − (−5) = 2 + 5 = 7.', { u: 1 }, '$2 - (-5) = 7$'],
          ['Quien hace 5 − 2 = 3 olvida el tramo que va bajo el cero.', { w: 1 }, '$5 - 2 = 3 \\text{ no}$'],
        ], 'La diferencia es el mayor menos el menor; si cruza el cero, se suman los dos tramos.'),
        xpHaz('recta', 'Una cava estaba a $-6$ °C y una ventana abierta la dejó en $3$ °C. Lleva la ficha y mide cuánto subió.', { modo: 'distancia', min: -8, max: 8, ancla: -6, desde: -6, meta: 3 }, 'De $-6$ a $3$ hay $3 - (-6) = 9$ grados.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un minero está a 50 m bajo tierra. Sube 20 m y luego baja dos veces 15 m cada vez. Con respecto a la superficie, queda en:', { letras: ABCD, paras: [['−80 m'], ['−45 m'], ['−60 m'], ['60 m']],
        figura: { alto: 170, alt: 'Un pozo de mina con la superficie en 0 y el minero a −50 m; sube 20 m y baja dos veces 15 m.', dib: pozo({ techo: 6, lo: -70, cada: 10, u: 1.8, arriba: 'superficie', desde: -50, quien: 'minero', movs: [20, -15, -15], ver: [0, 1, 2, 3] }) } }, [
        ['Escribe todo con signo: bajo tierra es −50; subir suma y bajar resta.', { fig: 1 }, '$-50 + 20 = -30$'],
        ['La A olvidó la subida: −50 − 30 = −80.', { luz: [0], nota: { 0: 'sin la subida' } }],
        ['Bajar dos veces 15 es bajar 30. La B baja una sola vez.', { luz: [1], nota: { 1: 'una sola bajada' }, fig: 2 }],
        ['La D olvidó el signo: 60 m sería por encima del suelo.', { luz: [3], nota: { 3: 'sin signo' } }],
        ['−30 − 30 = −60. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 3 }, '$-50 + 20 - 2 \\cdot 15 = -60$'],
      ], 'Escribe cada movimiento con su signo y haz uno a la vez; las bajadas repetidas se multiplican.'),
      xpHaz('hoja', 'Un pez está en $-12$ m. Sube 5 m y luego baja 9 m. Toca dónde queda.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['−26 m'], ['2 m'], ['−8 m'], ['−16 m']], pista: 'Subir acerca al cero y bajar aleja. Haz un movimiento a la vez.',
        figura: { alto: 170, alt: 'El mar con la superficie en 0 y un pez a −12 m; sube 5 m y luego baja 9 m.', dib: pozo({ techo: 3, lo: -16, cada: 4, u: 7, arriba: 'superficie', desde: -12, quien: 'pez', movs: [5, -9] }) } }, '$-12 + 5 = -7$ y $-7 - 9 = -16$ m.')],
    cierre: 'El signo dice el lado; sumar mueve, restar va al revés, multiplicar repite y una diferencia cuenta los dos tramos.',
  });

  // ------------------------------------------------------------------------------------------- 2 · fracciones con barras
  xpLec('icf-ma-base-2', [
    ['La misma cantidad',
      xpMira('dibujo', 'Dos fracciones pueden verse distintas y valer **lo mismo**. Mira las barras.', { dib: equivale, v: { a: 0, b: 0, k: 1, m: 0, s: 0 }, alto: 200 }, [
        ['Una barra partida en 3, con 2 partes tomadas: dos tercios.', { a: 1 }, '$\\tfrac23$'],
        ['Partimos cada tercio en 2: ahora hay 6 partes y tomamos 4.', { b: 1, k: 2 }, '$\\tfrac23 = \\tfrac46$'],
        ['Partiendo cada tercio en 4 quedan 8 de 12. Lo pintado no cambió.', { k: 4 }, '$\\tfrac23 = \\tfrac{8}{12}$'],
        ['Multiplicar arriba y abajo por el mismo número no cambia la cantidad.', { m: 1 }, '$\\tfrac{2 \\cdot 4}{3 \\cdot 4} = \\tfrac{8}{12}$'],
        ['Al revés se simplifica: 8/12 dividido arriba y abajo entre 4 es 2/3.', { m: 0, s: 1 }, '$\\tfrac{8 \\div 4}{12 \\div 4} = \\tfrac23$'],
      ], 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción equivalente.'),
      xpHaz('barras', 'Muestra $\\tfrac34$ en una barra de **8** pedazos: córtala con la regla de abajo y llénala.', { meta: [3, 4], d: 4, cortar: true, dpide: 8 }, 'Tres cuartos son seis octavos: $\\tfrac34 = \\tfrac68$.')],
    ['Pedazos del mismo tamaño',
      xpMira('dibujo', 'Para **comparar o sumar** fracciones hay que usar pedazos del mismo tamaño.', { dib: doceavos, v: { e: 0, d: 0, c: 0, s: 0, j: 0 }, alto: 196 }, [
        ['¿Qué es más, 3/4 o 2/3? Los pedazos no miden igual y cuesta decidir.', { e: 1 }],
        ['Las cortamos en doceavos: 3/4 son 9 pedazos y 2/3 son 8.', { d: 1 }, '$\\tfrac{9}{12} > \\tfrac{8}{12}$'],
        ['Con pedazos iguales se compara contando: 3/4 es mayor.', { c: 1 }, '$\\tfrac34 > \\tfrac23$'],
        ['Para sumar 1/6 y 1/4 también se pasan a doceavos: 2 y 3 pedazos.', { s: 1, c: 0 }, '$\\tfrac{2}{12} + \\tfrac{3}{12}$'],
        ['Se juntan los pedazos: 5 doceavos. El tamaño del pedazo no cambia.', { j: 1 }, '$\\tfrac16 + \\tfrac14 = \\tfrac{5}{12}$'],
      ], 'Con pedazos del mismo tamaño se compara contando y se suman los de arriba; el de abajo no cambia.'),
      xpHaz('barras', 'Suma $\\tfrac12$ y $\\tfrac13$: busca un corte donde quepan los dos y llena el resultado.', { meta: [5, 6], d: 2, cortar: true }, 'En sextos: $\\tfrac12 + \\tfrac13 = \\tfrac36 + \\tfrac26 = \\tfrac56$.')],
    ['La fracción de una cantidad',
      xpMira('dibujo', 'Una fracción también sirve para tomar **una parte de una cantidad**.', { dib: laminas, v: { i: 0, g: 0, n: 0, r: 0, f: 0, h: 0 }, alto: 196 }, [
        ['Hay 30 láminas y quieres dos quintos. ¿Cuántas son?', { i: 1 }],
        ['Se reparten en 5 grupos iguales: 6 en cada uno.', { g: 1 }, '$30 \\div 5 = 6$'],
        ['Dos quintos son dos de esos grupos: 12 láminas.', { n: 2 }, '$2 \\cdot 6 = 12$'],
        ['La regla: divide entre el de abajo y multiplica por el de arriba.', { r: 1 }, '$\\tfrac25 \\text{ de } 30 = 12$'],
        ['Si fueran tres quintos, serían tres grupos: 18 láminas.', { n: 3 }, '$\\tfrac35 \\text{ de } 30 = 18$'],
        ['También se saca una fracción de otra fracción: ¿cuánto es la mitad de dos tercios?', { f: 1 }, '$\\tfrac12 \\text{ de } \\tfrac23$'],
        ['Partimos cada tercio en 2: lo pintado son 4 sextos, y su mitad son 2 sextos, un tercio.', { h: 1 }, '$\\tfrac12 \\cdot \\tfrac23 = \\tfrac26 = \\tfrac13$'],
      ], 'Fracción de una cantidad: divide entre el de abajo y multiplica por el de arriba. De una fracción: se multiplica.'),
      xpHaz('barras', 'De un viaje de 28 km ya recorriste tres cuartos. Marca esa parte y descubre cuántos kilómetros llevas.', { meta: [3, 4], d: 4, total: 28 }, 'Cada cuarto son 7 km: $\\tfrac34 \\text{ de } 28 = 21$.')],
    ['Ahora sí, un problema',
      xpHaz('barras', 'Una cuerda de 36 m se reparte y Juan se lleva cinco sextos. Corta la cuerda y toma su parte.', { meta: [5, 6], d: 1, cortar: true, total: 36 }, 'Cada sexto son 6 m: $\\tfrac56 \\text{ de } 36 = 30$ m.')],
  ], 'Fracciones iguales, pedazos del mismo tamaño y la fracción de una cantidad.');

  xpAmplia('icf-ma-base-2', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('dibujo', 'Una **fracción** sale de partir algo en partes **iguales** y tomar algunas.', { dib: tableta, v: { t: 0, c: 0, b: 0, n: 0, a: 0, q: 0, e: 0 }, alto: 200 }, [
          ['Con los enteros contaste pasos completos. Ahora vamos a partir el entero.', { t: 1 }],
          ['Partimos la barra en 5 partes iguales. Ese 5 va abajo: es el denominador.', { c: 1, b: 1, t: 0 }, '$\\tfrac{\\ }{5}$'],
          ['Tomamos 3 de esas partes. Ese 3 va arriba: es el numerador.', { n: 3, a: 1 }, '$\\tfrac35$'],
          ['Se lee «tres quintos»: tres partes de cinco iguales.', { q: 1 }, '$\\tfrac35$'],
          ['Si las partes no fueran iguales, no sería una fracción: solo un pedazo.', { q: 0, e: 1 }],
        ], 'Abajo va en cuántas partes iguales se parte; arriba, cuántas se toman.'),
        xpHaz('barras', 'Esta barra viene cortada en novenos. Arrastra sobre ella hasta tomar **cuatro**.', { meta: [4, 9], d: 9 }, 'Cuatro de nueve partes iguales: $\\tfrac49$.')],
    ],
    despues: [
      ['Más difícil: la parte de lo que quedó',
        xpMira('dibujo', 'Cuidado con «**de lo que queda**»: la segunda fracción no se saca del total.', { dib: quedo, v: { t: 0, c: 0, a: 0, r: 0, b: 0, w: 0 }, alto: 196 }, [
          ['Hay 40 mil pesos y se gasta un cuarto en un almuerzo.', { t: 1, c: 1 }, '$40 \\div 4 = 10$'],
          ['Un cuarto son 10 mil: quedan 30 mil.', { a: 1 }, '$40 - 10 = 30$'],
          ['Ahora se gasta un tercio de lo que queda: de los 30 mil.', { r: 1 }, '$30 \\div 3 = 10$'],
          ['Un tercio de 30 son 10: quedan 20 mil.', { b: 1 }, '$30 - 10 = 20$'],
          ['Sacar el tercio de 40 sería un error: la barra ya había cambiado.', { w: 1 }],
        ], '«De lo que queda» se saca de lo que quedó, no del total del principio.'),
        xpHaz('barras', 'Quedaron 24 naranjas y se regalan dos tercios de ellas. Marca lo regalado.', { meta: [2, 3], d: 3, total: 24 }, 'Cada tercio son 8: se regalan $\\tfrac23 \\text{ de } 24 = 16$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pedro tiene 36 000 pesos. Gasta un cuarto en un libro y luego un tercio de lo que le queda en comida. ¿Cuánto le queda?', { letras: ABCD, paras: [['9 000'], ['15 000'], ['18 000'], ['27 000']],
        figura: { alto: 120, alt: 'Una barra de 36 000 pesos partida en cuartos: un cuarto para el libro y un tercio de lo que queda para la comida.', dib: pedro } }, [
        ['Un cuarto de 36 000 son 9 000: después del libro quedan 27 000.', { fig: 1 }, '$36\\,000 - 9\\,000 = 27\\,000$'],
        ['La D se queda ahí: olvidó la comida.', { luz: [3], nota: { 3: 'falta un gasto' } }],
        ['La B saca el tercio de los 36 000, no de lo que quedaba.', { luz: [1], nota: { 1: 'tercio del total' }, fig: 2 }],
        ['La A es lo que costó la comida, no lo que le queda.', { luz: [0], nota: { 0: 'lo gastado' }, fig: 3 }],
        ['Un tercio de 27 000 son 9 000: quedan 18 000. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$27\\,000 - 9\\,000 = 18\\,000$'],
      ], 'Haz un gasto a la vez y fíjate de qué cantidad se saca cada fracción.'),
      xpHaz('hoja', 'Una huerta de 48 m² siembra la mitad con maíz y un tercio de lo que queda con fríjol. Toca cuántos m² tienen fríjol.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['16 m²'], ['8 m²'], ['24 m²'], ['4 m²']], pista: 'El tercio se saca de lo que quedó sin maíz, no de los 48.',
        figura: { alto: 156, alt: 'Una huerta de 48 casillas de 1 m²: la mitad sembrada con maíz y la otra mitad sin sembrar.', dib: huerta } }, 'Sin maíz quedan 24 m² y un tercio de 24 son 8 m².')],
    cierre: 'Una fracción parte en iguales; con pedazos del mismo tamaño se compara y se suma, y «de lo que queda» se saca de lo que quedó.',
  });

  // ------------------------------------------------------------------------------------------- 3 · decimales y el porcentaje como factor
  xpLec('icf-ma-base-3', [
    ['Correr el punto',
      xpMira('dibujo', 'Multiplicar por **10, 100 o 1 000** corre el punto a la derecha; por **0.1 o 0.01**, a la izquierda.', { dib: coma, v: { k: 0, n: '2.45', t: '2.45' }, alto: 130 }, [
        ['El número 2.45: dos enteros, cuatro décimas y cinco centésimas.', {}, '$2.45$'],
        ['Por 10, el punto corre un lugar a la derecha: 24.5.', { k: 1, t: '× 10' }, '$2.45 \\times 10 = 24.5$'],
        ['Por 100, dos lugares: 245. Corre tantos lugares como ceros hay.', { k: 2, t: '× 100' }, '$2.45 \\times 100 = 245$'],
        ['Por 0.1 el número se achica: el punto va un lugar a la izquierda.', { k: -1, t: '× 0.1' }, '$2.45 \\times 0.1 = 0.245$'],
        ['Dividir entre 10 es lo mismo que multiplicar por 0.1.', { k: -1, t: '÷ 10' }, '$2.45 \\div 10 = 0.245$'],
      ], 'Por 10, 100 o 1 000 el punto corre a la derecha tantos lugares como ceros; por 0.1 o 0.01, a la izquierda.'),
      xpHaz('dibujo', 'Un lápiz cuesta 1.8 mil. Corre el punto para hallar cuánto cuestan **100** lápices.', { dib: coma, v: { k: 0, n: '1.8', t: '1.8 × 100' }, metas: { k: 2 }, alto: 196,
        manijas: [{ k: 'k', min: -3, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('1.8', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$1.8 \\times 100 = 180$ mil: el punto corre dos lugares y se agrega un cero.')],
    ['De cada cien',
      xpMira('dibujo', 'Un **porcentaje** es una cantidad de cada 100, y también se escribe como decimal.', { dib: porciento, v: { k: 0, e: 0, d: 0, t: 0 }, alto: 204 }, [
        ['La cuadrícula entera es el 100 %: las 100 casillas.', { e: 1 }],
        ['Pintamos 40 casillas: es el 40 %, 40 de cada 100.', { k: 40, e: 0 }, '$40\\,\\% = \\tfrac{40}{100}$'],
        ['Como decimal son 40 centésimas, 0.40: el punto corre dos lugares a la izquierda.', { d: 1 }, '$40\\,\\% = 0.4$'],
        ['Para sacar el 40 % de 150 se multiplica por 0.4: da 60.', { t: 1 }, '$0.4 \\cdot 150 = 60$'],
        ['Ojo: el 8 % es 0.08, no 0.8. Con una sola cifra se pone un cero.', { k: 8, t: 0 }, '$8\\,\\% = 0.08$'],
      ], 'Un porcentaje es de cada 100: el 40 % es 0.4 y el 8 % es 0.08. Para sacarlo de algo, se multiplica.'),
      xpHaz('cien', 'Una caja trae 80 huevos y el 15 % salió roto. Pinta el 15 % y mira cuántos son.', { meta: 15, total: 80 }, '$0.15 \\cdot 80 = 12$ huevos rotos.')],
    ['El porcentaje como factor',
      xpMira('dibujo', 'Subir o bajar un porcentaje es **multiplicar por un factor**: el 100 % más o menos el cambio.', { dib: factor, v: { b: 100, t: '' }, alto: 150 }, [
        ['Un arriendo de 600 mil: es el 100 % del precio.', { t: '600 mil' }],
        ['Sube 15 %: ahora es el 115 % del precio de antes.', { b: 115, t: '100 % + 15 %' }, '$115\\,\\% = 1.15$'],
        ['El precio nuevo es 600 por 1.15: 690 mil, en un solo paso.', { b: 115, t: '690 mil' }, '$600 \\cdot 1.15 = 690$'],
        ['Si en cambio baja 30 %, queda el 70 %: se multiplica por 0.7.', { b: 70, t: '100 % − 30 %' }, '$600 \\cdot 0.7 = 420$'],
        ['El factor es 1 más el cambio si sube, y 1 menos el cambio si baja.', { b: 70, t: '420 mil' }],
      ], 'Subir un porcentaje es multiplicar por 1 más el cambio; bajarlo, por 1 menos el cambio.'),
      xpHaz('dibujo', 'Mueve la barra de ahora hasta el **factor** que baja un precio 25 %.', { dib: factor, v: { b: 100, t: 'baja 25 %' }, metas: { b: 75 }, alto: 190,
        manijas: [{ k: 'b', min: 50, max: 150, paso: 5, et: 'ahora, en % de antes' }], lee: v => `$\\times ${v.b / 100}$`, dice: v => (v.b > 100 ? 'Así el precio sube.' : v.b < 100 ? 'Así el precio baja.' : 'Así el precio no cambia.') }, 'Bajar 25 % deja el 75 %: el factor es 0.75.')],
    ['Ahora sí, un problema',
      xpHaz('cien', 'En un colegio de 300 estudiantes, el 12 % usa gafas. Pinta ese porcentaje y mira cuántos son.', { meta: 12, total: 300 }, '$0.12 \\cdot 300 = 36$ estudiantes.')],
  ], 'Correr el punto, el porcentaje como decimal y el porcentaje como factor.');

  xpAmplia('icf-ma-base-3', {
    conecta: 'icf-ma-base-2',
    desde: [
      ['Desde cero: décimas y centésimas',
        xpMira('dibujo', 'Un **decimal** cuenta partes de 10 y de 100. La cuadrícula de 100 lo muestra.', { dib: centesimas, v: { k: 0, e: 0, q: 0, z: 0 }, alto: 204 }, [
          ['En las fracciones partiste barras. Esta cuadrícula es un entero partido en 100.', { e: 1 }],
          ['Una fila es una décima: 10 de 100. Se escribe 0.1.', { k: 10, e: 0 }, '$\\tfrac{10}{100} = 0.1$'],
          ['Una casilla sola es una centésima: 0.01.', { k: 1 }, '$\\tfrac{1}{100} = 0.01$'],
          ['Dos filas y cinco casillas: 25 centésimas, 0.25. Es un cuarto del entero.', { k: 25, q: 1 }, '$0.25 = \\tfrac{25}{100} = \\tfrac14$'],
          ['0.5 y 0.50 son lo mismo: 50 casillas. Los ceros al final no cambian nada.', { k: 50, z: 1 }, '$0.5 = 0.50$'],
        ], 'Una décima es una fila de 10; una centésima, una casilla. 0.25 son 25 de 100.'),
        xpHaz('cien', 'Pinta **0.37** del entero.', { meta: 37 }, '$0.37$ son 37 centésimas: tres filas y siete casillas.')],
    ],
    despues: [
      ['Más difícil: volver al precio de antes',
        xpMira('dibujo', 'Si ya se aplicó un porcentaje, para **volver atrás** se **divide** entre el factor.', { dib: factor, v: { b: 80, t: '' }, alto: 150 }, [
          ['Con un descuento del 20 %, un abrigo quedó en 160 mil.', { t: 'ahora: 160 mil' }],
          ['160 no es el 100 %: es el 80 % del precio de antes.', { t: '160 = 80 % de antes' }, '$160 = 0.8 \\cdot \\text{antes}$'],
          ['Antes por 0.8 dio 160. Para deshacerlo se divide 160 entre 0.8.', { t: '160 ÷ 0.8' }, '$160 \\div 0.8 = 200$'],
          ['El precio de antes era 200 mil. Comprobación: 200 por 0.8 da 160.', { t: 'antes: 200 mil' }, '$200 \\cdot 0.8 = 160$'],
          ['Sumarle el 20 % a 160 da 192: no sirve, porque el 20 % era de 200.', { t: '192 no' }],
        ], 'Para volver al precio de antes se divide entre el factor; sumar el mismo porcentaje no sirve.'),
        xpHaz('fichas', 'Tras subir 25 %, un pasaje quedó en 5 000. Pon el factor y el precio de antes.', { slots: fila('factor', 'antes'), fichas: ['1.25', '4 000', '0.75', '3 750', '1.025'], meta: ['1.25', '4 000'], alto: 96, pista: 'Subir 25 % es multiplicar por 1.25. Para volver, divide entre ese factor.' }, '$5\\,000 \\div 1.25 = 4\\,000$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un televisor costaba 1 200 000 pesos y bajó 25 %. ¿Cuál cuenta da el precio nuevo?', { letras: ABCD, paras: [['1 200 000 · 0.25'], ['1 200 000 − 25'], ['1 200 000 · 0.75'], ['1 200 000 · 1.25']],
        figura: { alto: 140, alt: 'La barra del precio de antes, 1 200 000, partida en cuartos de 25 %; el precio baja 25 %.', dib: tele } }, [
        ['Bajar 25 % es quedarse con el 75 % del precio.', { fig: 1 }, '$100\\,\\% - 25\\,\\% = 75\\,\\%$'],
        ['La A calcula solo el descuento: 300 000.', { luz: [0], nota: { 0: 'solo el descuento' }, fig: 2 }],
        ['La B resta 25 pesos: un porcentaje no se resta como número suelto.', { luz: [1], nota: { 1: 'resta 25' } }],
        ['La D sube el precio en vez de bajarlo.', { luz: [3], nota: { 3: 'sube' }, fig: 3 }],
        ['La C multiplica por 0.75: 900 000. Es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 4 }, '$1\\,200\\,000 \\cdot 0.75 = 900\\,000$'],
      ], 'Bajar un porcentaje es multiplicar por lo que queda; subirlo, por 1 más el cambio.'),
      xpHaz('hoja', 'Un sueldo de 2 000 000 sube 6 %. Toca el sueldo nuevo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['2 120 000'], ['2 006 000'], ['120 000'], ['2 600 000']], pista: 'Subir 6 % es multiplicar por 1.06. Ojo: 6 % es 0.06, no 0.6.',
        figura: { alto: 140, alt: 'La barra del sueldo de antes, 2 000 000, y la de ahora, con un pedacito más del 6 % del de antes.', dib: sueldo } }, '$2\\,000\\,000 \\cdot 1.06 = 2\\,120\\,000$.')],
    cierre: 'Correr el punto multiplica o divide por 10; un porcentaje es un decimal y subir o bajar es multiplicar por un factor.',
  });

  // ------------------------------------------------------------------------------------------- 4 · orden de operaciones y despeje
  xpLec('icf-ma-base-4', [
    ['La cuenta por capas',
      xpMira('dibujo', 'En una cuenta larga **el orden importa**: se resuelve por capas.', { dib: pastel, v: { p: 0 }, alto: 210 }, [
        ['Primero lo que está entre paréntesis: 7 − 3 = 4.', { p: 1 }, '$7 - 3 = 4$'],
        ['Luego la potencia: 4 al cuadrado es 16.', { p: 2 }, '$4^2 = 16$'],
        ['Después multiplicaciones y divisiones: 2 por 16 es 32.', { p: 3 }, '$2 \\cdot 16 = 32$'],
        ['Al final sumas y restas: 4 + 32 = 36. Sumar 4 + 2 primero daría otra cosa.', { p: 4 }, '$4 + 32 = 36$'],
      ], 'Primero paréntesis, luego potencias, después × y ÷, y al final + y −.'),
      xpHaz('capas', 'Toca la operación que va primero; sigue hasta que quede un número.', { expr: '10 - 3 * ( 5 - 2 )' }, 'Capa por capa: $10 - 3 \\cdot 3 = 10 - 9 = 1$.'),
      xpHaz('capas', '× y ÷ van en la misma capa: entre ellas va primero la de la izquierda.', { expr: '24 / 4 * 2 + 1' }, '$24 \\div 4 = 6$, $6 \\cdot 2 = 12$ y $12 + 1 = 13$.')],
    ['La máquina al revés',
      xpMira('dibujo', 'Si se sabe lo que **salió**, se halla lo que **entró** deshaciendo los pasos **al revés**.', { dib: maquina, v: { x: 0, s: 0, t: 'salió 17 mil' }, alto: 130 }, [
        ['El parqueadero cobró 17 mil. ¿Cuántas horas fueron?', {}],
        ['La máquina primero multiplicó por 2 y después sumó 3.', { t: 'primero × 2, después + 3' }],
        ['Al revés, lo último se deshace primero: 17 − 3 = 14.', { t: '17 − 3 = 14' }, '$17 - 3 = 14$'],
        ['Después se deshace la multiplicación: 14 ÷ 2 = 7 horas.', { t: '14 ÷ 2 = 7' }, '$14 \\div 2 = 7$'],
        ['Comprobación: con 7 horas sale 3 + 2 · 7 = 17. Eran 7.', { x: 7, s: 1, t: 'comprobación' }, '$3 + 2 \\cdot 7 = 17$'],
      ], 'Para hallar lo que entró se deshacen los pasos en orden inverso: primero se quita lo sumado y luego se divide.'),
      xpHaz('dibujo', 'El parqueadero cobró **21** mil. Mueve las horas hasta que salga eso.', { dib: maquina, v: { x: 0, s: 1, t: 'debe salir 21' }, metas: { x: 9 }, alto: 170,
        manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'horas' }], lee: v => `$3 + 2 \\cdot ${v.x} = ${3 + 2 * v.x}$`, dice: v => (3 + 2 * v.x > 21 ? 'Sale más de 21.' : 3 + 2 * v.x < 21 ? 'Sale menos de 21.' : 'Sale justo 21.') }, 'Al revés: $21 - 3 = 18$ y $18 \\div 2 = 9$ horas.')],
    ['La balanza',
      xpMira('dibujo', 'Una **ecuación** es una balanza derecha: lo que se haga a un lado se hace al otro.', { dib: balanza, v: { L: '5x + 2', R: '2x + 17', tilt: 0 }, alto: 140 }, [
        ['La balanza está derecha: 5x + 2 pesa lo mismo que 2x + 17. Hay x en los dos platos.', {}, '$5x + 2 = 2x + 17$'],
        ['Se quitan 2x de cada plato: las x quedan de un solo lado y sigue derecha.', { L: '3x + 2', R: '17' }, '$3x + 2 = 17$'],
        ['Se quitan 2 de cada lado para dejar solas las x.', { L: '3x', R: '15' }, '$3x = 15$'],
        ['Se parte cada lado en 3: una x pesa 5.', { L: 'x', R: '5' }, '$x = 5$'],
        ['Si se quita de un solo lado, la balanza se inclina: ya no es una igualdad.', { L: '3x', R: '17', tilt: 1 }],
        ['La regla: lo mismo a los dos lados. Así se despeja.', { L: 'x', R: '5', tilt: 0 }],
      ], 'Lo que se haga a un lado de la ecuación se hace al otro: así sigue siendo cierta.'),
      xpHaz('fichas', 'Resuelve $4x + 3 = x + 18$ con la balanza: pon cada renglón.', { slots: fila('sin la x', 'sin el 3', 'repartir'), fichas: ['3x + 3 = 18', '3x = 15', 'x = 5', '5x + 3 = 18', '3x = 21', 'x = 15'], meta: ['3x + 3 = 18', '3x = 15', 'x = 5'], alto: 96, pista: 'Primero quita una x de cada lado; después el 3 y al final reparte entre 3.' }, '$3x + 3 = 18$, $3x = 15$ y $x = 5$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un gimnasio cobra 20 mil de matrícula y 30 mil por mes. Alguien pagó 170 mil. Pon la ecuación y los meses.', { slots: fila('ecuación', 'meses'), fichas: ['20 + 30m = 170', '30 + 20m = 170', '50m = 170', '5', '6'], meta: ['20 + 30m = 170', '5'], alto: 96, pista: 'La matrícula se paga una vez; lo del mes se multiplica.' }, '$170 - 20 = 150$ y $150 \\div 30 = 5$ meses.')],
  ], 'Capas en orden, la máquina al revés y la balanza: lo mismo a los dos lados.');

  xpAmplia('icf-ma-base-4', {
    conecta: 'icf-ma-base-3',
    desde: [
      ['Desde cero: una letra es un número',
        xpMira('dibujo', 'Una **letra** en una fórmula es un número que todavía no se conoce. **Reemplazar** es ponerle un valor.', { dib: maquina, v: { x: 0, s: 0, t: 'C = 3 + 2h' }, alto: 130 }, [
          ['Con los porcentajes multiplicaste por un factor. Una fórmula también es una cuenta: C = 3 + 2h.', {}],
          ['Un parqueadero cobra 3 mil por entrar y 2 mil por hora. La h son las horas.', { t: 'h = horas' }],
          ['Si son 4 horas, se reemplaza la h por 4.', { x: 4, t: 'C = 3 + 2 · 4' }, '$C = 3 + 2 \\cdot 4$'],
          ['Primero la multiplicación, 2 por 4 son 8; después la suma: 11 mil.', { x: 4, s: 1, t: '3 + 8 = 11' }, '$3 + 8 = 11$'],
          ['La fórmula es como una máquina: entra un número y sale otro.', { x: 6, s: 1, t: 'con 6 horas: 15' }, '$3 + 2 \\cdot 6 = 15$'],
        ], 'Reemplazar es poner el número en lugar de la letra y hacer la cuenta en orden.'),
        xpHaz('fichas', 'Reemplaza en $C = 3 + 2h$: pon lo que se paga con 2 y con 10 horas.', { slots: fila('2 horas', '10 horas'), fichas: ['7', '23', '10', '25', '13'], meta: ['7', '23'], alto: 96, pista: 'Multiplica las horas por 2 y después suma 3.' }, '$3 + 2 \\cdot 2 = 7$ y $3 + 2 \\cdot 10 = 23$ mil.')],
    ],
    despues: [
      ['Más difícil: del español a la ecuación',
        xpMira('dibujo', 'Muchos problemas vienen **en palabras**: se traducen a una ecuación antes de deshacer.', { dib: escondido, v: { a: 0, b: 0, c: 0, t: 0, d: 0, e: 0 }, alto: 214 }, [
          ['«El doble de un número, más 6, da 30». El número que falta es x.', { a: 1 }],
          ['«El doble de un número» se escribe 2x.', { b: 1 }],
          ['«Más 6» va después: 2x + 6. Y eso da 30.', { c: 1, t: 1 }, '$2x + 6 = 30$'],
          ['Ahora se deshace al revés: 30 − 6 = 24 y 24 ÷ 2 = 12.', { d: 1 }, '$x = 12$'],
          ['«El doble de la suma de un número y 6» sería distinto: 2(x + 6).', { e: 1 }, '$2(x + 6) \\ne 2x + 6$'],
        ], 'Primero se traduce la frase a una ecuación; después se deshace en orden inverso.'),
        xpHaz('fichas', '«El triple de un número, menos 4, da 26.» Pon la ecuación y el número.', { slots: fila('ecuación', 'número'), fichas: ['3x − 4 = 26', '3(x − 4) = 26', '10', '12', '22'], meta: ['3x − 4 = 26', '10'], alto: 96, pista: 'Primero el triple y después se quitan 4. Para deshacer: suma 4 y reparte entre 3.' }, '$3x - 4 = 26$, $3x = 30$ y $x = 10$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda cobra 4 000 pesos de domicilio y 2 500 por cada libra de arroz. Un pedido costó 19 000. ¿Cuántas libras se pidieron?', { letras: ABCD, paras: [['7.6'], ['6'], ['9.2'], ['15 000']],
        figura: { alto: 140, alt: 'Una barra hasta los 19 000 pagados: el domicilio de 4 000 y libras de 2 500 una tras otra.', dib: pedido({ fijo: 4, cada: 2.5, total: 19, max: 20, rot: pesos, etF: 'domicilio', etC: 'libras', ver: [0, 1, 2] }) } }, [
        ['La cuenta es 4 000 + 2 500 L = 19 000: el domicilio se paga una sola vez.', {}, '$4\\,000 + 2\\,500L = 19\\,000$'],
        ['La A divide 19 000 entre 2 500 sin quitar el domicilio.', { luz: [0], nota: { 0: 'sin quitar' }, fig: 1 }],
        ['La C suma el domicilio en vez de quitarlo.', { luz: [2], nota: { 2: 'suma' }, fig: 0 }],
        ['La D quitó el domicilio, pero olvidó repartir entre 2 500.', { luz: [3], nota: { 3: 'sin dividir' } }],
        ['19 000 − 4 000 = 15 000 y 15 000 ÷ 2 500 = 6. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$L = 6$'],
      ], 'Escribe la ecuación con lo fijo y lo que se repite; después quita lo fijo y reparte.'),
      xpHaz('hoja', 'Una academia cobra 50 mil de inscripción y 80 mil por mes. Alguien pagó 370 mil. Toca cuántos meses.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['5'], ['4.6'], ['4'], ['320']], pista: 'Quita primero la inscripción, que se paga una vez; después reparte entre lo de cada mes.',
        figura: { alto: 140, alt: 'Una barra hasta los 370 mil pagados: la inscripción de 50 mil y un primer mes de 80 mil; los demás meses no se ven.', dib: pedido({ fijo: 50, cada: 80, total: 370, max: 400, rot: m => `${m} mil`, corto: m => `${m}`, etF: 'inscripción', etC: 'meses' }) } }, '$370 - 50 = 320$ y $320 \\div 80 = 4$ meses.')],
    cierre: 'Una letra es un número que falta; la cuenta va por capas y para despejar se deshace al revés, igual a los dos lados.',
  });
}
;
//#archivo js/explora-icf-ma-potencias.js
// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (cuadrados
// que crecen, exponentes, el punto que se corre, la escalera de × 10, el plano con su punto); solo la práctica del examen es A–D.
// Ejemplos propios, que no salen en los ejercicios de la lección (js/courses/preicfes-ma-potencias.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];
  const M = n => String(Math.round(n)).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // El número n con el punto corrido k lugares (k > 0 a la derecha).
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const conEsp = s => { const [e, d] = s.split('.'); return mil(e) + (d ? `.${d}` : ''); };
  // Cifras quietas en sus casillas y el punto que se mueve. v { n, k, t }
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -6; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      if (x < 6 || x > 334) continue;
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');
  };
  // (−4)² frente a −4²: dos tarjetas; a y b revelan cada resultado. v { a, b }
  const signo = (v, K) => {
    const card = (x, tit, paso, res, on, cls) => K.r(x, 14, 150, 106, 'fc', 10) + K.t(x + 75, 44, tit, 'b ta') + K.t(x + 75, 74, paso, 's') + (on ? K.t(x + 75, 104, res, `b ${cls}`) : '');
    return card(10, '(−4)²', '(−4) · (−4)', '= 16', v.a >= 0.5, 'ta') + card(180, '−4²', '−(4 · 4)', '= −16', v.b >= 0.5, 'tg');
  };
  // Una recta de números con el cuadrado de cada entero encima; la bandera en x. v { x, lo, hi }
  const encierra = (v, K) => {
    const lo = v.lo ?? 2, hi = v.hi ?? 7, X = t => 34 + (t - lo) / (hi - lo) * 272, y = 84;
    let h = K.l(X(lo), y, X(hi), y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - 6, X(t), y + 6, 'lm') + K.t(X(t), y + 24, t, 's') + K.t(X(t), y - 20, `${t * t}`, 's tm');
    h += K.t(34, 40, 'cuadrados:', 's tm', 'start');
    if (v.x != null) h += K.l(X(v.x), y - 52, X(v.x), y, 'la') + K.p([[X(v.x), y - 52], [X(v.x) + 20, y - 45], [X(v.x), y - 38]], 'fA');
    return h + K.t(170, 136, v.t || '', 'ta');
  };
  // La escalera de potencias de diez: b marcado y la ficha k saltos más arriba. v { k, b, tb, lo, hi, t }
  const escalera = (v, K) => {
    const lo = v.lo, hi = v.hi, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = Math.round(v.k);
    let h = K.l(X(lo), y, X(hi), y, 'lm') + K.t(170, 22, v.t || '', 'ta');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(v.b + i), b = X(v.b + i + 1); h += K.arc((a + b) / 2, y, (b - a) / 2, 0, 180, 'la gr') + K.t((a + b) / 2, y - (b - a) / 2 - 6, '×10', 's ta'); }
    return h + K.c(X(v.b), y, 6, 'fg') + K.t(X(v.b), y + 44, v.tb || '', 's tg') + K.c(X(v.b + v.k), y, 7, 'fA');
  };
  // Un número grande y su forma m · 10^k. v { n, m, k }
  const cient = (v, K) => {
    const k = Math.round(v.k);
    return K.t(170, 34, conEsp(v.n), 'B') + K.t(170, 80, `${v.m} · 10${SUP(k)}`, 'B ta') + K.t(170, 110, `= ${conEsp(corre(v.m, k))}`, 's tm');
  };
  // Renglones que aparecen uno a uno. v { n, l: [...] }
  const pasos = (v, K) => v.l.slice(0, Math.round(v.n)).map((s, i) => K.t(170, 30 + i * 32, s, i === v.l.length - 1 ? 'b ta' : 's')).join('');

  // El plano de −5 a 5. v { x, y, pts: [[x, y, rótulo]], cam: [x0, y0] desde donde se camina, ref: 'x' | 'y', oculto, et }
  const PU = 16, PX = x => 170 + x * PU, PY = y => 96 - y * PU;
  const plano = (v, K) => {
    let h = '';
    for (let i = -5; i <= 5; i++) h += K.l(PX(i), PY(-5), PX(i), PY(5), i ? 'lr' : 'lm') + K.l(PX(-5), PY(i), PX(5), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    h += K.t(PX(5) + 4, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(5) + 9, 'y', 's tm', 'start');
    if (v.ref) h += v.ref === 'x' ? K.l(PX(-5), PY(0), PX(5), PY(0), 'lg gr') : K.l(PX(0), PY(-5), PX(0), PY(5), 'lg gr');
    for (const [x, y, t] of v.pts || []) h += K.c(PX(x), PY(y), 4.5, 'fa') + (t ? K.t(PX(x) + (izq(x) ? -8 : 8), PY(y) + (bajo(y) ? 18 : -7), t, 's ta', izq(x) ? 'end' : 'start') : '');
    if (v.cam) { const [a, b] = v.cam; h += K.l(PX(a), PY(b), PX(v.x), PY(b), 'la gr') + K.l(PX(v.x), PY(b), PX(v.x), PY(v.y), 'la gr'); }
    if (v.cinta) { const [a, b] = v.cinta; h += K.l(PX(a), PY(b), PX(a + (v.d || 0)), PY(b), 'la gr'); }
    // El rótulo va debajo del punto, salvo cuando caería sobre los números del eje x.
    if (!v.oculto && v.x != null) h += K.c(PX(v.x), PY(v.y), 6, 'fA') + (v.et ? K.t(PX(v.x) + (v.x < 0 ? -9 : 9), PY(v.y) + (v.y > -0.5 && v.y < 1.6 ? -10 : 16), v.et, 's ta', v.x < 0 ? 'end' : 'start') : '');
    return h;
  };
  // Un punto pegado por debajo al eje x lleva su rótulo abajo (y a la izquierda si x es negativa), lejos de los números.
  const bajo = y => y < 0 && y >= -2.5, izq = x => x > 2 || x < 0;
  const pv = o => ({ x: 0, y: 0, cam: null, ref: null, et: '', oculto: 0, d: 0, ...o });
  const libre = (x, y) => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / PU, (96 - b) / PU] }];

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Un cuadrado de cuadritos que crece fila a fila: lado por lado.
  const cuadritos = (v, K) => {
    const u = 28, s = v.s, n = Math.round(s);
    let h = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(s - i) * clip(s - j), K.r(26 + i * u, 176 - (j + 1) * u, u - 3, u - 3, 'fa', 4));
    h += K.f(clip(s), K.t(n === 1 ? 22 : 26 + n * u / 2, 195, n === 1 ? 'una fila de 1' : `${n} filas de ${n}`, 's tm', n === 1 ? 'start' : 'middle'));
    h += K.f(clip(s), VV.num(258, 66, `${n} · ${n} = ${n * n}`)) + K.f(v.e, K.t(258, 108, `${n}² = ${n * n}`, 'B tg'));
    return h + K.f(v.no, `<rect class="xl lf gr" x="22" y="${176 - 2 * u - 2}" width="${5 * u + 5}" height="${2 * u + 3}" rx="7"/>` + K.t(258, 148, '5 · 2 = 10', 'b tf') + K.t(258, 170, 'son solo dos filas', 's tf'));
  };
  // 49 cuadritos sueltos que se acomodan en un cuadrado: la raíz es el lado cuando no sobra ninguno.
  const tapete = (v, K) => {
    const u = 20, s = v.s, n = Math.round(s), sueltos = Math.max(0, 49 - n * n);
    let h = K.f(clip(s), `<rect class="xl lm d" x="14" y="${K.n(176 - s * u - 2)}" width="${K.n(s * u + 2)}" height="${K.n(s * u + 2)}" rx="4"/>`), t = '';
    for (let i = 0; i < 49; i++) {
      const a = Math.floor(Math.sqrt(i)), k = i - a * a, col = k <= a ? a : k - a - 1, fil = k <= a ? k : a, f = clip(s - a), lado = mez(9, 17, f);
      t += K.r(mez(188 + 12 * (i % 5), 16 + col * u, f), mez(150 - 12 * Math.floor(i / 5), 176 - (fil + 1) * u, f), lado, lado, f > 0.99 ? 'fa' : 'fg', 3);
    }
    h += K.f(v.q, t + K.t(86, 196, n ? `lado: ${n}` : 'lado: ?', 'b ta') + K.f(clip(sueltos), K.t(217, 22, `sueltos: ${sueltos}`, 's tg')));
    h += K.f(v.r, VV.num(284, 66, '√49') + K.t(284, 102, '= 7', 'B ta') + K.t(284, 123, 'el lado', 's tm'));
    return h + K.f(v.d, K.t(284, 150, '7² = 49', 'b tg') + VV.flecha(250, 160, 318, 160, 'lg', { fluye: true }) + VV.flecha(318, 172, 250, 172, 'la', { fluye: true }) + K.t(284, 192, '√49 = 7', 'b ta'));
  };
  // El cuadrado de lado 3 repetido: al doble caben 4 y al triple, 9.
  const crece = (v, K) => {
    const u = 17, s = v.s, n = Math.round(s), m = Math.round(s / 3);
    let h = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const ver = i + j ? clip((s - 3 * Math.max(i, j)) / 3) : 1, x = 24 + i * 3 * u, y = 176 - (j + 1) * 3 * u;
      let b = '';
      for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) b += K.r(x + p * u, y + q * u, u - 2, u - 2, (i + j) % 2 ? 'fg' : 'fa', 3);
      h += K.f(ver, b + K.f(v.c, `<rect class="xl gr" x="${x - 1}" y="${y - 1}" width="${3 * u}" height="${3 * u}" rx="5"/>`));
    }
    h += K.f(v.c, Array.from({ length: m >= 2 ? m * m : 0 }, (_, k) => K.t(24 + (k % m) * 3 * u + 1.5 * u - 1, 176 - (Math.floor(k / m) * 3 + 1.5) * u + 6, k + 1, 'B')).join(''));
    h += K.f(clip(s - 2), VV.num(262, 52, `lado ${n}`) + K.t(262, 82, `área ${n * n}`, 'b'));
    return h + K.f(clip((s - 4) / 2), VV.chip(262, 118, `lado × ${m}`, 'fa') + VV.chip(262, 150, `área × ${m * m}`, 'fg'));
  };
  // Los dos números cuyo cuadrado es 49, uno a cada lado del cero.
  const gemelos = (v, K) => {
    const X = t => 170 + t * 18.5, y = 134, x2 = mez(7, -7, v.y);
    let h = K.l(14, y, 326, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, M(t), t ? 's tm' : 's');
    h += K.f(v.q, K.r(138, 14, 64, 64, 'fg', 6) + K.t(170, 55, '49', 'B tg') + K.t(170, 96, '? · ?', 'b') + K.t(128, 52, '?', 'b tm') + K.t(212, 52, '?', 'b tm'));
    h += K.f(v.x, VV.punto(X(7 * clip(v.x)), y) + K.t(330, 112, '7 · 7 = 49', 's ta', 'end'));
    h += K.f(v.y, VV.punto(X(x2), y, 'fF') + K.t(10, 112, '(−7)(−7) = 49', 's tf', 'start'));
    h += K.f(v.d, K.cota(X(-7), 174, X(0) - 2, 174, '7 pasos', 'tf') + K.cota(X(0) + 2, 174, X(7), 174, '7 pasos', 'ta'));
    return h + K.f(v.r, `<circle class="xl lo gr xv-late" cx="${X(7)}" cy="${y}" r="15"/>` + K.t(170, 218, '√49 = 7: la positiva', 'b to'));
  };
  // Un uno al que le salen tantos ceros como dice el exponente.
  const ceros = (v, K) => {
    const e = v.e, n = Math.round(e), x0 = 170 - (40 * (1 + e) - 4) / 2;
    const nombre = ['uno', 'diez', 'cien', 'mil', 'diez mil', 'cien mil', 'un millón'][n] || '';
    let h = VV.num(170, 34, `10${SUP(n)}`);
    for (let i = 0; i < 6; i++) h += K.f(clip(i ? e - i : 2 * e - 1), VV.chip(170 + (i - (e - 1) / 2) * 46, 70, '10', 'fa'));
    h += K.f(1 - 2 * e, K.t(170, 75, 'ningún factor', 'tm'));
    h += K.r(x0, 102, 36, 50, 'fa', 7) + K.t(x0 + 18, 137, '1', 'B ta');
    for (let i = 1; i <= 6; i++) h += K.f(clip(e - i + 1), K.r(x0 + 40 * i, 102, 36, 50, 'fg', 7) + K.t(x0 + 40 * i + 18, 137, '0', 'B tg'));
    return h + K.t(170, 182, nombre, 'b') + K.t(170, 204, `ceros: ${n}`, 's tm');
  };
  // Dos trenes de factores 10 que se enganchan; con m, los números de adelante se multiplican aparte.
  const vagones = (v, K) => {
    const a = v.a, b = v.b, sitio = Math.ceil(a - 0.001), hueco = mez(44, 4, v.j), extra = 80 * clip(v.m), total = extra + 38 * (sitio + b) - 8 + hueco;
    const x0 = 170 - total / 2, xa = x0 + extra, xb = xa + 38 * sitio - 4 + hueco, na = Math.round(a), nb = Math.round(b);
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(a - i), K.r(xa + 38 * i, 42, 34, 40, 'fa', 6) + K.t(xa + 38 * i + 17, 68, '10', 'b ta'));
    for (let i = 0; i < 3; i++) h += K.f(clip(b - i), K.r(xb + 38 * i, 42, 34, 40, 'fg', 6) + K.t(xb + 38 * i + 17, 68, '10', 'b tg'));
    h += K.f(2 * v.m - 1, K.r(x0, 42, 70, 40, 'ff', 6) + K.t(x0 + 35, 68, '3 · 2', 'b tf'));
    h += K.f(1 - 2 * v.j, K.t(xa + (38 * a - 4) / 2, 106, `10${SUP(na)}`, 'b ta') + K.t(xb + (38 * b - 4) / 2, 106, `10${SUP(nb)}`, 'b tg'));
    h += K.f(2 * v.j - 1, K.cota(xa, 96, xb + 38 * b - 4, 96, '') + K.t(xa + (38 * (a + b) - 8 + hueco) / 2, 130, `10${SUP(na + nb)}`, 'B to'));
    h += K.f(v.n, K.t(170, 164, v.m > 0.5 ? '3 000 · 20 = 60 000' : '100 · 1 000 = 100 000', 'b'));
    return K.f(v.g, h) + K.f(v.est, VV.chip(170, 192, '2 800 · 19 ≈ 3 000 · 20', 'fc', 'tg'));
  };

  // ------------------------------------------------------------- figuras de «Así lo pregunta el examen» (escena hoja)
  // Un terreno cuadrado con su área y la cerca punteada alrededor. n = 0 solo los datos; 1 el lado; 2 un solo lado; 3 los cuatro.
  const lote = (area, lado, u) => (K, n) => {
    const x0 = 120, y0 = 28, L = 100, x1 = x0 + L, y1 = y0 + L, f = 8;
    let h = K.r(x0, y0, L, L, 'fg', 4) + K.t(x0 + L / 2, y0 + L / 2 + 6, area, 'b tg');
    h += K.l(x0 - f, y0 - f, x1 + f, y0 - f, 'lm d') + K.l(x1 + f, y0 - f, x1 + f, y1 + f, 'lm d') + K.l(x1 + f, y1 + f, x0 - f, y1 + f, 'lm d') + K.l(x0 - f, y1 + f, x0 - f, y0 - f, 'lm d');
    const s = `${lado} ${u}`;
    if (!n) return h + K.t(170, 162, 'lado: ?', 's tm');
    if (n === 2) return h + K.l(x0, y1, x1, y1, 'la gr') + K.t(170, 154, s, 'b ta') + K.t(170, 178, 'un solo lado', 's tf');
    if (n === 1) return h + K.t(170, 154, s, 'b ta') + K.t(x0 - 14, y0 + L / 2 + 5, s, 'b ta', 'end');
    h += K.l(x0, y0, x1, y0, 'lg gr') + K.l(x1, y0, x1, y1, 'lg gr') + K.l(x1, y1, x0, y1, 'lg gr') + K.l(x0, y1, x0, y0, 'lg gr');
    return h + K.t(x0 - 14, y0 + L / 2 + 5, lado, 'b tg', 'end') + K.t(x1 + 14, y0 + L / 2 + 5, lado, 'b tg', 'start') + K.t(170, y0 - 12, lado, 's tg') + K.t(170, 154, lado, 's tg') + K.t(170, 178, `4 · ${lado} = ${4 * lado} ${u}`, 'b to');
  };
  // Las cifras de un número en casillas, con el punto donde está escrito (pt = cifras antes del punto).
  const casillasNum = (K, dig, pt, y, W = 28) => {
    const x0 = 170 - dig.length * W / 2;
    let h = '';
    [...dig].forEach((c, i) => { h += K.r(x0 + i * W + 2, y, W - 4, 30, c === '0' ? 'fc' : 'fa', 5) + K.t(x0 + i * W + W / 2, y + 21, c, 'b'); });
    return { h: h + K.c(x0 + pt * W, y + 34, 4.5, 'fA'), x0 };
  };
  // La Tierra y Marte con la distancia, y sus cifras. n = 1 el punto corre 7 lugares (3, con el resultado); n = 2 solo seis ceros.
  const marte = (K, n) => {
    let h = K.c(34, 36, 16, 'fa') + K.t(34, 70, 'Tierra', 's tm') + K.c(306, 36, 11, 'ff') + K.t(306, 70, 'Marte', 's tm');
    h += K.l(58, 36, 290, 36, 'lm d') + K.t(174, 26, '55 000 000 km', 's ta');
    const W = 28, { h: c, x0 } = casillasNum(K, '55000000', n % 2 ? 1 : 8, 86, W);
    h += c;
    if (n % 2) { for (let j = 0; j < 7; j++) h += K.arc(x0 + (7.5 - j) * W, 120, 12, 180, 360, 'lg'); h += K.t(170, 154, n === 3 ? '7 lugares: 5.5 · 10⁷' : '7 lugares', 'b tg'); }
    if (n === 2) h += `<rect class="xl lf gr" x="${x0 + 2 * W}" y="82" width="${6 * W}" height="38" rx="6"/>` + K.t(170, 154, 'seis ceros, pero el punto corre 7', 's tf');
    return h;
  };
  // Una franja del plano, de x = −7 a 3, con dos puntos a la misma altura.
  const franja = (K, A, B) => {
    const X = x => 30 + (x + 7) * 28, Y = y => 96 - y * 28;
    let h = '';
    for (let x = -7; x <= 3; x++) h += K.l(X(x), Y(-0.2), X(x), Y(2.5), x ? 'lr' : 'lm');
    for (let y = 0; y <= 2; y++) h += K.l(X(-7) - 6, Y(y), X(3) + 6, Y(y), y ? 'lr' : 'lm');
    for (const x of [-6, -4, -2, 2]) h += K.t(X(x), Y(0) + 17, M(x), 's tm');
    h += K.t(X(0) - 5, Y(1) + 4, '1', 's tm', 'end') + K.t(X(0) - 5, Y(2) + 4, '2', 's tm', 'end');
    h += K.t(X(3) + 10, Y(0) + 4, 'x', 's tm', 'start') + K.t(X(0) + 8, Y(2.5) + 4, 'y', 's tm', 'start');
    for (const [x, y] of [A, B]) h += K.c(X(x), Y(y), 5, 'fa') + K.t(X(x), Y(y) - 10, `(${M(x)}, ${M(y)})`, 's ta');
    return h;
  };

  // ------------------------------------------------------------------------------------- 1 · cuadrado y raíz cuadrada
  xpLec('icf-ma-potencias-1', [
    ['La raíz es el lado',
      xpMira('dibujo', 'La **raíz cuadrada** hace lo contrario del cuadrado: da el área y pregunta por el lado.', { dib: tapete, v: { q: 0, s: 0, r: 0, d: 0 }, alto: 204 }, [
        ['Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', { q: 1 }],
        ['Probemos lados: con 5 hay 25 cuadritos, muy pocos.', { s: 5 }, '$5^2 = 25$'],
        ['Con 7 hay justo 49: el lado es 7.', { s: 7 }, '$7^2 = 49$'],
        ['Eso se escribe con el signo de raíz: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ['La raíz deshace el cuadrado: elevar 7 da 49 y sacar raíz vuelve a 7.', { d: 1 }, '$\\sqrt{7^2} = 7$'],
      ], 'La raíz cuadrada es el lado del cuadrado que tiene esa área: $\\sqrt{49} = 7$ porque $7 \\cdot 7 = 49$.'),
      xpHaz('potencia', 'Un tapete cuadrado tiene **81** cuadritos. Arrastra el lado hasta que el cuadrado tenga 81.', { modo: 'lado', meta: 9, max: 12 }, '$\\sqrt{81} = 9$, porque $9 \\cdot 9 = 81$.')],
    ['El signo y la potencia',
      xpMira('dibujo', 'Con números negativos hay que mirar **qué toma el cuadrado**: el número con su signo o solo el número.', { dib: signo, v: { a: 0, b: 0 }, alto: 130 }, [
        ['A la izquierda, el menos está dentro del paréntesis: se multiplica dos veces.', {}],
        ['Menos por menos da más: el resultado es 16.', { a: 1 }, '$(-4)^2 = 16$'],
        ['A la derecha no hay paréntesis: el cuadrado solo toma el 4.', { a: 1 }],
        ['Primero 4 por 4, que es 16, y después el menos: queda −16.', { a: 1, b: 1 }, '$-4^2 = -16$'],
        ['Primero la potencia y después el signo de afuera.', { a: 1, b: 1 }],
      ], 'Con paréntesis, el cuadrado toma el signo: $(-4)^2 = 16$. Sin paréntesis, solo el número: $-4^2 = -16$.'),
      xpHaz('fichas', 'Pon el valor de cada potencia.', { slots: fila('(−7)²', '−7²'), fichas: ['49', '−49', '14', '−14'], meta: ['49', '−49'], alto: 96, pista: 'Mira si el menos está dentro del paréntesis.' }, '$(-7)^2 = 49$ y $-7^2 = -49$.')],
    ['Raíces que no son exactas',
      xpMira('dibujo', 'Casi ninguna raíz es exacta. Para estimarla se **encierra** entre dos cuadrados conocidos.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, alto: 150 }, [
        ['¿Cuánto es la raíz de 20? Ningún entero por sí mismo da 20.', { x: 2 }],
        ['4 por 4 son 16, que se queda corto.', { x: 4 }, '$4^2 = 16$'],
        ['5 por 5 son 25, que se pasa.', { x: 5 }, '$5^2 = 25$'],
        ['Como 20 está entre 16 y 25, su raíz está entre 4 y 5.', { x: 4.5 }, '$4 < \\sqrt{20} < 5$'],
        ['Y está más cerca de 4.5: 4.5 por 4.5 da 20.25.', { x: 4.5 }, '$4.5^2 = 20.25$'],
      ], 'Una raíz no exacta se encierra entre los dos cuadrados conocidos más cercanos.'),
      xpHaz('dibujo', 'Arrastra la bandera hasta $\\sqrt{12}$, en décimas: el cuadrado de tu número debe quedar lo más cerca posible de 12.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, metas: { x: 3.5 }, alto: 196,
        manijas: [{ k: 'x', min: 2, max: 7, paso: 0.1, et: 'tu número' }], lee: v => `$${v.x}^2 = ${Math.round(v.x * v.x * 100) / 100}$`, dice: v => (v.x * v.x > 12.25 ? 'Su cuadrado se pasa de 12.' : v.x * v.x < 12.25 ? 'Su cuadrado se queda corto.' : 'Muy cerca de 12.') }, '$9 < 12 < 16$: está entre 3 y 4. Y $3.5^2 = 12.25$ es lo más cerca de 12.')],
    ['Si el lado crece',
      xpMira('dibujo', 'Cuando el lado de un cuadrado se multiplica, el área crece **mucho más**: por el número al cuadrado.', { dib: crece, v: { s: 0, c: 0 }, alto: 190 }, [
        ['Un cuadrado de lado 3 tiene 9 cuadritos.', { s: 3 }, '$3^2 = 9$'],
        ['Si el lado se duplica, a 6, el área no se duplica: son 36 cuadritos.', { s: 6 }, '$6^2 = 36$'],
        ['36 son 4 veces 9: lado por 2, área por 4.', { c: 1 }, '$2^2 = 4$'],
        ['Si el lado se triplica, a 9, hay 81 cuadritos: 9 veces los de antes.', { s: 9 }, '$3^2 = 9$'],
      ], 'Si el lado se multiplica por un número, el área se multiplica por ese número al cuadrado.'),
      xpHaz('potencia', 'Un cuadrado de lado 2 tiene 4 cuadritos. Arrastra el lado hasta uno con **16 veces** esos cuadritos.', { modo: 'lado', meta: 8, max: 10 }, '16 veces 4 son 64: lado 8. El lado creció 4 veces, porque $4^2 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Una huerta cuadrada tiene **169** matas, una en cada cuadrito. Arrastra el lado hasta que la huerta tenga 169.', { modo: 'lado', meta: 13, max: 15 }, '$\\sqrt{169} = 13$: 13 matas por lado.')],
  ], 'El cuadrado es un área y la raíz es su lado; el signo depende del paréntesis y las raíces no exactas se encierran.');

  xpAmplia('icf-ma-potencias-1', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: el cuadrado es un área',
        xpMira('dibujo', '**Elevar al cuadrado** es multiplicar un número por sí mismo. Se ve como los cuadritos de un cuadrado.', { dib: cuadritos, v: { s: 0, e: 0, no: 0 }, alto: 204 }, [
          ['En la lección de enteros multiplicar era repetir. Aquí repetimos el mismo número.', { s: 1 }],
          ['Un cuadrado de lado 3: 3 filas de 3 cuadritos.', { s: 3 }, '$3 \\cdot 3 = 9$'],
          ['Eso se escribe con un 2 pequeño arriba: 3 al cuadrado.', { e: 1 }, '$3^2 = 9$'],
          ['Con lado 5 son 5 filas de 5: 25 cuadritos.', { s: 5 }, '$5^2 = 25$'],
          ['Ojo: 5 al cuadrado no es 5 por 2. Es 5 por 5.', { no: 1 }, '$5^2 \\neq 10$'],
        ], 'Elevar al cuadrado es multiplicar un número por sí mismo: $5^2 = 5 \\cdot 5 = 25$, los cuadritos de un cuadrado de lado 5.'),
        xpHaz('potencia', 'Arrastra el lado hasta un cuadrado de **36** cuadritos.', { modo: 'lado', meta: 6, max: 10 }, '$6^2 = 36$: lado 6.'),
        xpHaz('fichas', 'Pon el valor de cada cuadrado.', { slots: fila('8²', '10²', '1²'), fichas: ['64', '100', '1', '16', '20', '2'], meta: ['64', '100', '1'], alto: 96, pista: 'Multiplica cada número por sí mismo, no por 2.' }, '$8^2 = 64$, $10^2 = 100$ y $1^2 = 1$.')],
    ],
    despues: [
      ['Más difícil: dos números con el mismo cuadrado',
        xpMira('dibujo', 'Si un número al cuadrado da 49, **hay dos respuestas**: una positiva y una negativa.', { dib: gemelos, v: { q: 0, x: 0, y: 0, d: 0, r: 0 }, alto: 226 }, [
          ['¿Qué número multiplicado por sí mismo da 49?', { q: 1 }],
          ['El 7, porque 7 por 7 es 49.', { x: 1 }, '$7 \\cdot 7 = 49$'],
          ['Pero también el −7: menos por menos da más.', { y: 1 }, '$(-7)(-7) = 49$'],
          ['Los dos están a 7 pasos del cero, uno a cada lado.', { d: 1 }, '$x^2 = 49 \\Rightarrow x = 7 \\text{ o } x = -7$'],
          ['El signo de raíz da solo el positivo: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ], 'Si $x^2 = 49$, x puede ser 7 o −7. El signo de raíz, $\\sqrt{49}$, da solo el 7.'),
        xpHaz('fichas', 'Pon los **dos** números que al cuadrado dan **100**.', { slots: fila('el positivo', 'el negativo'), fichas: ['10', '−10', '50', '−50'], meta: ['10', '−10'], alto: 96, pista: 'Piensa qué número por sí mismo da 100 y no olvides el negativo.' }, '$10^2 = 100$ y $(-10)^2 = 100$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un jardín cuadrado tiene un área de 144 m². Para ponerle una cerca alrededor se necesitan:', { letras: ABCD, paras: [['12 m'], ['36 m'], ['48 m'], ['72 m']],
        figura: { alto: 188, alt: 'Un jardín cuadrado de 144 m² con una cerca punteada alrededor; el lado no se conoce.', dib: lote('144 m²', 12, 'm') } }, [
        ['Primero el lado: qué número por sí mismo da 144.', { fig: 1 }, '$\\sqrt{144} = 12$'],
        ['La A se queda con un solo lado: la cerca rodea los cuatro.', { luz: [0], nota: { 0: 'un solo lado' }, fig: 2 }],
        ['La B parte el área entre 4: eso no da ningún lado.', { luz: [1], nota: { 1: '144 ÷ 4' }, fig: 1 }],
        ['La D parte el área entre 2: tampoco.', { luz: [3], nota: { 3: '144 ÷ 2' } }],
        ['Cuatro lados de 12 son 48 m. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 3 }, '$4 \\cdot 12 = 48$'],
      ], 'El área da el lado con la raíz; la cerca suma los cuatro lados.'),
      xpHaz('hoja', 'Una baldosa cuadrada tiene 81 cm² de área. Toca su perímetro.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['9 cm'], ['36 cm'], ['20.25 cm'], ['18 cm']],
        figura: { alto: 188, alt: 'Una baldosa cuadrada de 81 cm² con su borde punteado; el lado no se conoce.', dib: lote('81 cm²', 9, 'cm') }, pista: 'Saca primero el lado con la raíz y luego suma los cuatro lados.' }, '$\\sqrt{81} = 9$ y $4 \\cdot 9 = 36$ cm.')],
    cierre: 'El cuadrado es un área y la raíz, su lado; el signo depende del paréntesis; si el lado se multiplica, el área crece al cuadrado.',
  });

  // ----------------------------------------------------------------------------------------- 2 · potencias de diez
  xpLec('icf-ma-potencias-2', [
    ['Multiplicar potencias de diez',
      xpMira('dibujo', 'Multiplicar potencias de diez es **juntar los ceros**: los exponentes se suman.', { dib: vagones, v: { a: 2, b: 3, g: 0, j: 0, n: 0, m: 0, est: 0 }, alto: 208 }, [
        ['100 por 1 000: el primero tiene dos dieces y el segundo, tres.', { g: 1 }],
        ['Juntos son cinco dieces multiplicados: cinco ceros.', { j: 1 }, '$10^2 \\cdot 10^3 = 10^5$'],
        ['Por eso 100 por 1 000 da 100 000: los ceros se juntan.', { n: 1 }, '$100 \\cdot 1\\,000 = 100\\,000$'],
        ['Con números distintos de 10 se multiplican aparte: 3 000 por 20 son 6 con cuatro ceros.', { a: 3, b: 1, m: 1 }, '$3 \\cdot 2 \\cdot 10^{3+1} = 60\\,000$'],
        ['Para estimar, cada número se redondea a una cifra con ceros: 2 800 es casi 3 000.', { est: 1 }, '$2\\,800 \\cdot 19 \\approx 3\\,000 \\cdot 20$'],
      ], 'Al multiplicar potencias de diez se suman los exponentes: $10^2 \\cdot 10^3 = 10^5$.'),
      xpHaz('fichas', 'Junta los ceros: pon el resultado de cada producto.', { slots: fila('10² · 10⁴', '10⁵ · 10³'), fichas: ['10⁶', '10⁸', '10¹⁵', '10⁹'], meta: ['10⁶', '10⁸'], alto: 96, pista: 'Los exponentes se suman: 2 + 4 y 5 + 3.' }, '$10^{2+4} = 10^6$ y $10^{5+3} = 10^8$.')],
    ['Hacia lo pequeño',
      xpMira('dibujo', 'Con **exponente negativo** el número es menor que 1: el punto corre a la izquierda.', { dib: coma, v: { k: 0, n: '1', t: '1' }, alto: 130 }, [
        ['Empecemos en 1. Dividir entre 10 corre el punto un lugar a la izquierda.', { k: -1, t: '10⁻¹' }, '$10^{-1} = 0.1$'],
        ['Otra vez: una centésima.', { k: -2, t: '10⁻²' }, '$10^{-2} = 0.01$'],
        ['Y otra: una milésima. El exponente dice cuántos lugares.', { k: -3, t: '10⁻³' }, '$10^{-3} = 0.001$'],
        ['Por eso un milímetro es una milésima de metro.', { k: -3, t: '1 mm' }, '$1 \\text{ mm} = 10^{-3} \\text{ m}$'],
      ], 'Un exponente negativo achica: $10^{-3} = 0.001$, el punto corre tres lugares a la izquierda.'),
      xpHaz('dibujo', 'Corre el punto para multiplicar **45** por $10^{-2}$.', { dib: coma, v: { k: 0, n: '45', t: '45 × 10⁻²' }, metas: { k: -2 }, alto: 196,
        manijas: [{ k: 'k', min: -4, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('45', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$45 \\times 10^{-2} = 0.45$: dos lugares a la izquierda.')],
    ['Notación científica',
      xpMira('dibujo', 'La **notación científica** escribe un número muy grande o muy pequeño como un número entre 1 y 10 por una potencia de diez.', { dib: coma, v: { k: 0, n: '52000', t: '52 000' }, alto: 130 }, [
        ['52 000 tiene muchos ceros. Corramos el punto hasta dejar un solo número antes.', { k: 0 }],
        ['Cuatro lugares a la izquierda: queda 5.2.', { k: -4, t: '5.2' }, '$5.2$'],
        ['Para no cambiar el número, se multiplica por diez a la cuatro.', { k: -4, t: '5.2 · 10⁴' }, '$52\\,000 = 5.2 \\cdot 10^4$'],
        ['Con un número pequeño, como 0.0009, el exponente sale negativo.', { n: '9', k: -4, t: '9 · 10⁻⁴' }, '$0.0009 = 9 \\cdot 10^{-4}$'],
      ], 'Notación científica: un número entre 1 y 10 por una potencia de diez. Si el número es menor que 1, el exponente es negativo.'),
      xpHaz('dibujo', 'Escribe **6 300 000** en notación científica: mueve el exponente.', { dib: cient, v: { n: '6300000', m: '6.3', k: 0 }, metas: { k: 6 }, alto: 190,
        manijas: [{ k: 'k', min: -4, max: 8, paso: 1, et: 'exponente' }], dice: v => (v.k === 6 ? 'Es el mismo número.' : 'No es el mismo número.') }, '$6\\,300\\,000 = 6.3 \\cdot 10^6$.')],
    ['Cuántas veces más',
      xpMira('dibujo', 'Para saber **cuántas veces más grande** es algo, se cuentan los saltos de × 10 entre los dos.', { dib: escalera, v: { k: 0, b: 0, lo: -2, hi: 4, tb: 'persona', t: 'una persona: 10⁰ = 1 m' }, alto: 150 }, [
        ['Una persona mide más o menos 1 m: diez a la cero.', {}],
        ['Un edificio mide 100 m. Saltemos de 10 en 10.', { k: 2, t: 'un edificio: 10² = 100 m' }, '$10^0 \\cdot 10^2 = 10^2$'],
        ['Dos saltos de × 10: el edificio es 100 veces más alto.', { k: 2, t: 'dos saltos: 100 veces' }, '$10^2 \\div 10^0 = 10^2 = 100$'],
        ['La cuenta es restar los exponentes: 2 menos 0.', { k: 2, t: 'exponentes: 2 − 0 = 2' }, '$2 - 0 = 2$'],
      ], 'Para comparar potencias de diez se restan los exponentes: cada salto de × 10 es diez veces más.'),
      xpHaz('dibujo', 'Una pulga mide $10^{-3}$ m y un perro, 1 m. Salta desde la pulga hasta el perro.', { dib: escalera, v: { k: 0, b: -3, lo: -4, hi: 2, tb: 'pulga', t: 'un perro: 1 m' }, metas: { k: 3 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'saltos de × 10' }], lee: v => `$10^{-3} \\cdot 10^{${v.k}} = 10^{${v.k - 3}}$` }, 'Tres saltos: el perro es $10^3 = 1\\,000$ veces más largo.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Un gigabyte son **mil millones** de bytes. Arrastra el exponente de 10 hasta mil millones.', { base: 10, meta: 9, max: 10 }, '$10^9 = 1\\,000\\,000\\,000$: un uno con nueve ceros.')],
  ], 'El exponente cuenta los ceros; al multiplicar se suman, al dividir se restan, y un exponente negativo achica.');

  xpAmplia('icf-ma-potencias-2', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: un uno con ceros',
        xpMira('dibujo', 'Una **potencia** repite un factor. Con el 10, el exponente cuenta los ceros.', { dib: ceros, v: { e: 0 }, alto: 212 }, [
          ['Antes elevamos al cuadrado: dos factores iguales. Puede haber más.', { e: 1 }, '$10^1 = 10$'],
          ['Dos factores de 10: un uno con dos ceros.', { e: 2 }, '$10^2 = 100$'],
          ['Tres factores: un uno con tres ceros, mil.', { e: 3 }, '$10^3 = 1\\,000$'],
          ['Seis factores: un millón. No hace falta contar, basta mirar el exponente.', { e: 6 }, '$10^6 = 1\\,000\\,000$'],
          ['Y sin ningún factor, diez a la cero vale 1.', { e: 0 }, '$10^0 = 1$'],
        ], 'En una potencia de diez el exponente cuenta los ceros: $10^4 = 10\\,000$, y $10^0 = 1$.'),
        xpHaz('potencia', 'Arrastra el exponente hasta **diez millones**.', { base: 10, meta: 7, max: 8 }, '$10^7 = 10\\,000\\,000$: siete ceros.')],
    ],
    despues: [
      ['Más difícil: operar en notación científica',
        xpMira('dibujo', 'Para multiplicar en notación científica, se multiplican **aparte** los números y las potencias.', { dib: pasos, v: { n: 0, l: ['(4 · 10³) · (3 · 10⁵)', '4 · 3 = 12', '10³ · 10⁵ = 10⁸', '12 · 10⁸ = 1.2 · 10⁹'] }, alto: 150 }, [
          ['Queremos multiplicar 4 por diez a la 3, por 3 por diez a la 5.', { n: 1 }],
          ['Primero los números: 4 por 3 son 12.', { n: 2 }, '$4 \\cdot 3 = 12$'],
          ['Después las potencias: los exponentes se suman, 3 más 5.', { n: 3 }, '$10^3 \\cdot 10^5 = 10^8$'],
          ['12 no está entre 1 y 10: se corre el punto y sube un exponente.', { n: 4 }, '$12 \\cdot 10^8 = 1.2 \\cdot 10^9$'],
        ], 'Números con números y potencias con potencias; al final se deja un número entre 1 y 10.'),
        xpHaz('fichas', 'Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: pon cada parte.', { slots: fila('números', 'potencias', 'resultado'), fichas: ['8', '10¹⁰', '8 · 10¹⁰', '6', '10²⁴', '8 · 10²⁴'], meta: ['8', '10¹⁰', '8 · 10¹⁰'], alto: 96, pista: 'Multiplica 2 por 4 y suma los exponentes 4 y 6.' }, '$2 \\cdot 4 = 8$ y $10^{4+6} = 10^{10}$: $8 \\cdot 10^{10}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'La distancia de la Tierra a Marte, en su punto más cercano, es de unos 55 000 000 km. En notación científica es:', { letras: ABCD, paras: [['55 · 10⁶ km'], ['5.5 · 10⁷ km'], ['5.5 · 10⁶ km'], ['5.5 · 10⁻⁷ km']],
        figura: { alto: 166, alt: 'La Tierra y Marte separados por 55 000 000 km, y las cifras de ese número en casillas.', dib: marte } }, [
        ['Corremos el punto hasta dejar un solo número antes: 5.5.', { fig: 1 }, '$5.5$'],
        ['La A vale lo mismo, pero 55 no está entre 1 y 10.', { luz: [0], nota: { 0: 'no es científica' } }],
        ['La C contó solo los seis ceros: el punto corrió siete lugares.', { luz: [2], nota: { 2: 'un lugar menos' }, fig: 2 }],
        ['La D tiene el exponente negativo: sería un número pequeñísimo.', { luz: [3], nota: { 3: 'signo' } }],
        ['Siete lugares: 5.5 por diez a la 7. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }, '$55\\,000\\,000 = 5.5 \\cdot 10^7$'],
      ], 'Corre el punto hasta dejar un solo número antes y cuenta los lugares; si el número es pequeño, el exponente es negativo.'),
      xpHaz('hoja', 'Toca cómo se escribe $0.00008$ en notación científica.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['8 · 10⁵'], ['8 · 10⁻⁴'], ['8 · 10⁻⁵'], ['0.8 · 10⁻⁴']],
        figura: { alto: 110, alt: 'Las cifras de 0.00008 en casillas, con el punto después del primer cero.', dib: K => K.t(170, 30, '0.00008', 'b ta') + casillasNum(K, '000008', 1, 54).h }, pista: 'Cuenta los lugares que corre el punto hasta quedar después del 8.' }, 'El punto corre 5 lugares: $8 \\cdot 10^{-5}$.')],
    cierre: 'El exponente cuenta los ceros o los lugares del punto; para comparar, se restan los exponentes.',
  });

  // ------------------------------------------------------------------------------------------ 3 · el plano cartesiano
  xpLec('icf-ma-potencias-3', [
    ['Moverse en el plano',
      xpMira('dibujo', 'Moverse de lado **cambia la x**; moverse de alto **cambia la y**.', { dib: plano, v: pv({ x: -2, y: 4, et: '(−2, 4)' }), alto: 196 }, [
        ['Una ficha está en (−2, 4).', {}],
        ['Va 5 a la derecha: a la x se le suman 5.', { x: 3, cam: [-2, 4], et: '(3, 4)' }, '$-2 + 5 = 3$'],
        ['Luego baja 3: a la y se le restan 3.', { y: 1, cam: [-2, 4], et: '(3, 1)' }, '$4 - 3 = 1$'],
        ['Llegó a (3, 1). Derecha y arriba suman; izquierda y abajo restan.', { cam: [-2, 4] }, '$(-2 + 5, 4 - 3) = (3, 1)$'],
      ], 'A la derecha se suma a la x y a la izquierda se resta; arriba se suma a la y y abajo se resta.'),
      xpHaz('dibujo', 'Sales de $(1, -2)$. Muévete **3 a la izquierda** y **4 hacia arriba**: arrastra el punto.', { dib: plano, v: pv({ x: 1, y: -2, oculto: 1, pts: [[1, -2, 'salida']] }), metas: { x: -2, y: 2 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(1 - 3, -2 + 4) = (-2, 2)$.')],
    ['Signos y reflejos',
      xpMira('dibujo', 'Los ejes parten el plano en **cuatro** partes. Los signos dicen en cuál está un punto.', { dib: plano, v: pv({ x: 3, y: 2, et: '(3, 2)' }), alto: 196 }, [
        ['(3, 2): los dos positivos, arriba a la derecha.', {}],
        ['Si la x es negativa, el punto pasa a la izquierda: (−3, 2).', { x: -3, et: '(−3, 2)', ref: 'y' }, '$(3, 2) \\to (-3, 2)$'],
        ['Es su reflejo en el eje y, como en un espejo: igual de lejos, del otro lado.', { ref: 'y' }],
        ['En el eje x el reflejo cambia la y: (3, 2) pasa a (3, −2).', { x: 3, y: -2, et: '(3, −2)', ref: 'x' }, '$(3, 2) \\to (3, -2)$'],
      ], 'x negativa, a la izquierda; y negativa, abajo. Reflejar en el eje y cambia el signo de x; en el eje x, el de y.'),
      xpHaz('dibujo', 'Arrastra el punto al reflejo de $(2, 4)$ en el **eje y**, la línea resaltada.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, ref: 'y', pts: [[2, 4, '(2, 4)']] }), metas: { x: -2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'En el eje y solo cambia el signo de x: $(-2, 4)$.')],
    ['Las esquinas de un rectángulo',
      xpMira('dibujo', 'En un **rectángulo**, los lados opuestos se caminan igual. Así se halla una esquina que falta.', { dib: plano, v: pv({ x: 2, y: -2, oculto: 1, pts: [[-3, 1, 'A'], [-3, -2, 'B'], [2, -2, 'C']] }), alto: 196 }, [
        ['A, B y C son tres esquinas seguidas. Falta la cuarta, D.', {}],
        ['De B a A se suben 3: la x no cambia.', {}, '$(-3, -2) \\to (-3, 1)$'],
        ['De C a D también se suben 3: D tiene la x de C.', { x: 2, y: 1, oculto: 0, et: 'D', cam: [2, -2] }, '$(2, -2 + 3)$'],
        ['D queda en (2, 1): la x de C y la y de A.', { x: 2, y: 1, oculto: 0, et: 'D (2, 1)' }, '$D = (2, 1)$'],
      ], 'En un rectángulo, la esquina que falta toma la x de una vecina y la y de la otra.'),
      xpHaz('dibujo', 'A, B y C son tres esquinas seguidas de un rectángulo. Arrastra el punto a la cuarta esquina.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[1, 4, 'A'], [1, -1, 'B'], [-3, -1, 'C']] }), metas: { x: -3, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'La x de C y la y de A: $(-3, 4)$.')],
    ['Distancia en una misma línea',
      xpMira('dibujo', 'Si dos puntos están **a la misma altura**, la distancia es la resta de sus x.', { dib: plano, v: pv({ x: -3, y: -1, oculto: 1, cinta: [-3, -1], d: 0, pts: [[-3, -1, '(−3, −1)'], [4, -1, '(4, −1)']] }), alto: 196 }, [
        ['Dos puntos con la misma y: −1. ¿Qué tan lejos están?', {}],
        ['De −3 al cero hay 3 pasos.', { d: 3 }, '$3$'],
        ['Y del cero al 4, 4 más: 7 en total.', { d: 7 }, '$3 + 4 = 7$'],
        ['La cuenta es la x mayor menos la menor: 4 − (−3) = 7.', { d: 7 }, '$4 - (-3) = 7$'],
        ['Quien hace 4 − 3 = 1 olvida el tramo del otro lado del cero.', { d: 7 }, '$4 - 3 = 1 \\text{ no}$'],
      ], 'Con la misma y, la distancia es la x mayor menos la menor; si cruza el cero, se suman los dos tramos.'),
      xpHaz('dibujo', 'Mide la distancia de $(-5, 3)$ a $(2, 3)$: arrastra la cinta desde el primero.', { dib: plano, v: pv({ oculto: 1, cinta: [-5, 3], d: 0, pts: [[-5, 3, '(−5, 3)'], [2, 3, '(2, 3)']] }), metas: { d: 7 }, alto: 236,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, et: 'largo de la cinta' }] }, '$2 - (-5) = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La casa de Ana está en $(-3, -2)$. La de Beto queda **5 a la derecha** y **6 arriba** de la de Ana. Arrastra el punto a la casa de Beto.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, -2, 'Ana']] }), metas: { x: 2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(-3 + 5, -2 + 6) = (2, 4)$.')],
  ], 'Primero x, de lado, y después y, de alto; moverse suma o resta, reflejar cambia un signo y las distancias rectas restan.');

  xpAmplia('icf-ma-potencias-3', {
    conecta: 'icf-ma-potencias-2',
    desde: [
      ['Desde cero: dos números para un lugar',
        xpMira('dibujo', 'El **plano cartesiano** ubica un lugar con dos números: cuánto ir de lado y cuánto de alto.', { dib: plano, v: pv({ x: 0, y: 0, et: '(0, 0)' }), alto: 196 }, [
          ['Antes la recta tenía un solo número. Ahora hay dos rectas que se cruzan.', {}],
          ['El eje x va de lado y el eje y, de alto. Se cruzan en el origen.', {}, '$(0, 0)$'],
          ['Para ir a (3, 2), primero 3 a la derecha…', { x: 3, cam: [0, 0] }, '$x = 3$'],
          ['…y después 2 hacia arriba.', { y: 2, cam: [0, 0], et: '(3, 2)' }, '$(3, 2)$'],
          ['El orden importa: (2, 3) es otro lugar.', { x: 2, y: 3, et: '(2, 3)' }, '$(2, 3) \\neq (3, 2)$'],
        ], 'En un par (x, y) el primer número va de lado y el segundo, de alto, siempre desde el origen (0, 0).'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(4, 1)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: 4, y: 1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '4 a la derecha y 1 hacia arriba.'),
        xpHaz('dibujo', 'Ahora hasta $(-3, -4)$: los negativos van a la izquierda y hacia abajo.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: -3, y: -4 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '3 a la izquierda y 4 hacia abajo.')],
    ],
    despues: [
      ['Más difícil: por las calles y a mitad de camino',
        xpMira('dibujo', 'Entre dos puntos que no están en la misma línea, se puede ir **por las calles** o buscar el **punto medio**.', { dib: plano, v: pv({ x: -2, y: -1, oculto: 1, pts: [[-2, -1, '(−2, −1)'], [2, 3, '(2, 3)']] }), alto: 196 }, [
          ['De (−2, −1) a (2, 3). Por las calles se camina de lado y de alto.', {}],
          ['De lado, de −2 a 2: 4 cuadras.', { x: 2, oculto: 0, cam: [-2, -1] }, '$2 - (-2) = 4$'],
          ['De alto, de −1 a 3: 4 más. Por las calles son 8.', { y: 3, oculto: 0, cam: [-2, -1] }, '$4 + 4 = 8$'],
          ['A mitad de camino está el promedio de las x y el de las y.', { x: 0, y: 1, cam: null, et: '(0, 1)' }, '$\\left(\\tfrac{-2 + 2}{2}, \\tfrac{-1 + 3}{2}\\right) = (0, 1)$'],
        ], 'Por las calles se suman el tramo de lado y el de alto; el punto medio promedia las x y las y.'),
        xpHaz('dibujo', 'Arrastra el punto al **medio** entre $(-3, 2)$ y $(5, -4)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, 2, ''], [5, -4, '']] }), metas: { x: 1, y: -1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$\\tfrac{-3 + 5}{2} = 1$ y $\\tfrac{2 - 4}{2} = -1$: $(1, -1)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un plano, el punto A = (−2, 3) se traslada 4 unidades a la derecha y 5 hacia abajo. Queda en:', { letras: ABCD, paras: [['(−6, 8)'], ['(2, 8)'], ['(2, −2)'], ['(3, −1)']],
        figura: { alto: 190, alt: 'El plano cartesiano con el punto A en (−2, 3).', dib: (K, n) => plano(pv([
          { oculto: 1, pts: [[-2, 3, 'A']] },
          { x: 2, y: 3, cam: [-2, 3], oculto: 1, pts: [[-2, 3, 'A']] },
          { x: 2, y: -2, cam: [-2, 3], et: '(2, −2)', pts: [[-2, 3, 'A']] },
          { x: 3, y: -1, cam: [-2, 3], et: '(3, −1)', pts: [[-2, 3, 'A']] }][n] || {}), K) } }, [
        ['A la derecha se suma a la x: −2 + 4 = 2.', { fig: 1 }, '$-2 + 4 = 2$'],
        ['La A movió todo al revés: restó a la x y sumó a la y.', { luz: [0], nota: { 0: 'al revés' } }],
        ['La B bajó sumando: hacia abajo se resta.', { luz: [1], nota: { 1: 'abajo suma' } }],
        ['La D mezcló los movimientos: sumó 5 a la x y restó 4 a la y.', { luz: [3], nota: { 3: 'mezcló' }, fig: 3 }],
        ['3 − 5 = −2: queda en (2, −2). La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 2 }, '$(2, -2)$'],
      ], 'Derecha suma a la x, abajo resta a la y: un movimiento para cada coordenada.'),
      xpHaz('hoja', 'Toca la distancia entre $(-6, 1)$ y $(2, 1)$.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['4'], ['8'], ['−8'], ['6']],
        figura: { alto: 124, alt: 'Una franja del plano con los puntos (−6, 1) y (2, 1) a la misma altura.', dib: K => franja(K, [-6, 1], [2, 1]) }, pista: 'Tienen la misma y: resta las x con su signo.' }, '$2 - (-6) = 8$.')],
    cierre: 'Primero x, de lado; luego y, de alto. Moverse suma o resta, reflejar cambia un signo y una distancia que cruza el cero suma dos tramos.',
  });
}
;
//#archivo js/explora-icf-ma.js
// Preicfes · Matemáticas, mundo 1 «Datos y Gráficas» (Explora, escenas «dibujo», «fichas» y «hoja»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 10) / 10), Y0 = 168, H = 136;
  // Barras con eje desde `lo` hasta `hi`, rayas cada `st`; `lin` dibuja una línea a esa altura.
  const barras = (v, K) => {
    const n = v.vals.length, w = 250 / n, Y = x => Y0 - (Math.max(v.lo || 0, x) - (v.lo || 0)) / (v.hi - (v.lo || 0)) * H; let h = '';
    for (let k = v.lo || 0; k <= v.hi + 1e-6; k += v.st) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, N(k), 's tm', 'end');
    v.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === v.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, v.rot[i], 's'); });
    return h + (v.lin > 0 ? K.l(60, Y(v.lin), 320, Y(v.lin), 'lg d') : '') + (v.nota ? K.t(190, 20, v.nota, 'tg') : '');
  };
  const manija = (k, i, n, hi, paso, en = 0) => ({ k, min: en, max: hi, paso, r: 10, en: v => [66 + (i + 0.5) * 250 / n, Y0 - v[k] / hi * H], de: (x, y) => (Y0 - y) / H * hi });
  const torta = (v, K) => { const m = K.at(150, 100, 52, 90 - v.g / 2); return K.sec(150, 100, 80, 90 - 360, 90 - v.g, 'fn') + K.sec(150, 100, 80, 90 - v.g, 90, 'fA') + K.t(m[0], m[1] + 5, v.r || '', 's') + K.t(252, 40, `${N(v.g)}°`, 'tm', 'start'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Cinco datos como barras que se ordenan solas; se marca el centro y el que se repite (con p llega un sexto dato).
  const fila5 = (v, K) => {
    const datos = [9, 3, 7, 3, 4], puesto = [4, 0, 3, 1, 2], x0 = mez(70, 45, v.p), Y = 156, par = v.p > 0.5;
    let h = K.l(18, Y, 322, Y, 'lm');
    datos.forEach((d, i) => {
      const x = x0 + 50 * (mez(i, puesto[i], v.o) + clip(v.p)), alto = d * 12 * clip(v.a);
      const tono = par ? (i === 3 || i === 4 ? 'ff' : 'fa') : v.m > 0.5 && d === 4 ? 'ff' : v.mo > 0.5 && d === 3 ? 'fg' : 'fa';
      h += K.r(x - 15, Y - alto, 30, alto, tono, 5) + K.f(v.a, K.t(x, Y - alto - 7, d, 'b'));
    });
    h += K.f(v.p, K.r(30, Y - 12 * clip(v.p), 30, 12 * clip(v.p), 'fa', 5) + K.t(45, Y - 12 * clip(v.p) - 7, '1', 'b'));
    h += K.f(v.m * (1 - 2 * v.p), K.cota(55, 166, 135, 166, '2 datos') + K.cota(205, 166, 285, 166, '2 datos') + VV.chip(104, 204, 'mediana: 4', 'ff'));
    h += K.f(v.mo * (1 - 2 * v.p), VV.chip(236, 204, 'moda: 3', 'fg'));
    h += K.f(2 * v.p - 1, VV.chip(170, 180, 'dos en el centro', 'ff') + K.t(170, 210, 'mediana: su promedio', 'tf'));
    return h + K.f(1 - v.o, K.f(v.a, K.t(170, 20, 'revueltos', 's tm'))) + K.f(2 * v.o - 1, K.t(170, 20, 'de menor a mayor', 's ta'));
  };
  // El pueblo (cuatro barrios, 60 personas, en oro quienes hacen deporte) y tres maneras de tomar la muestra.
  const barrios = (v, K) => {
    const B = [[14, 16], [174, 16], [14, 84], [174, 84]], deporte = [[0, 1, 2, 3, 5, 6, 7, 8, 10], [3, 11], [6, 14], [1, 9]];
    const gim = [[0, 1, 2, 3, 5, 6, 7, 8], [], [], []], sorteo = [[2, 4], [0, 12], [3, 8], [9, 13]], llaman = [[1, 7], [3, 6], [6, 12], [1, 9]];
    const donde = (b, i) => [B[b][0] + 24 + 26 * (i % 5), B[b][1] + 24 + 14 * Math.floor(i / 5)];
    let h = '';
    B.forEach(([x, y]) => { h += K.r(x, y, 152, 62, 'fc', 10); });
    h += K.t(90, 29, 'gimnasio', 's tm');
    B.forEach((_, b) => { for (let i = 0; i < 15; i++) { const [x, y] = donde(b, i); h += K.c(x, y, 4.5, deporte[b].includes(i) ? 'fG' : 'fA'); } });
    for (const [que, f, cls] of [[gim, v.g, 'lf'], [sorteo, v.s, 'la'], [llaman, v.q, 'lf']]) {
      let s = '';
      que.forEach((l, b) => l.forEach(i => { const [x, y] = donde(b, i); s += `<circle class="xl ${cls}" cx="${x}" cy="${y}" r="7.5"/>`; }));
      h += K.f(f, s);
    }
    h += K.f(v.g, `<rect class="xl lf gr" x="12" y="14" width="156" height="66" rx="12"/>`) + K.f(v.w, `<rect class="xl lg d gr" x="6" y="8" width="328" height="144" rx="14"/>`);
    const suma = v.g + v.s + v.q, parte = suma > 0.01 ? (v.g * 100 + v.s * 25 + v.q * 75) / suma : 0;
    h += K.f(v.p, K.t(76, 172, 'pueblo', 's tm', 'end') + K.r(84, 162, 180, 12, 'fc', 6) + K.r(84, 162, 45, 12, 'fG', 6) + K.t(272, 172, '25 %', 's tg', 'start'));
    h += K.f(clip(suma), K.t(76, 192, 'muestra', 's tm', 'end') + K.r(84, 182, 180, 12, 'fc', 6) + K.r(84, 182, 1.8 * parte, 12, v.s > 0.5 ? 'fA' : 'fF', 6) + K.t(272, 192, `${Math.round(parte)} %`, 's', 'start'));
    const dice = v.w > 0.5 ? ['vale para este pueblo', 'tg'] : v.s > 0.5 ? ['se parece al pueblo', 'ta'] : v.g > 0.5 ? ['solo deportistas', 'tf'] : v.q > 0.5 ? ['solo interesados', 'tf'] : ['la población: todos', 'tm'];
    return h + K.f(v.p, K.t(170, 216, dice[0], dice[1]));
  };

  xpLec('icf-ma-datos-1', [
    ['Primero, la escala',
      xpMira('dibujo', '¿Cómo se lee bien una gráfica? Mirando primero su **escala**, no a ojo.', { dib: barras, v: { vals: [50, 75, 25], hi: 100, st: 50, rot: ['lun', 'mar', 'mié'], on: -1, nota: '' }, alto: 195 }, [
        ['Estas barras muestran la lluvia de tres días. Fíjate en las rayas: van de 50 en 50.', {}],
        ['La barra del lunes llega justo a la primera raya, así que vale 50.', { on: 0, nota: '50' }],
        ['Con el martes hay que pensar un poco más: queda en la mitad entre 50 y 100. Son 75.', { on: 1, nota: '75' }, '$50 + 25 = 75$'],
        ['Y el miércoles está en la mitad entre 0 y 50. Entonces vale 25.', { on: 2, nota: '25' }],
        ['Si hubiéramos pensado que las rayas iban de 10 en 10, todo saldría mal.', { on: -1, nota: '' }],
      ], 'Mira cuánto vale una raya y qué parte de ella alcanza la barra.'),
      xpHaz('dibujo', 'Ahora pasa esta tabla a la gráfica: A vale 30, B vale 60 y C vale 90. Arrastra cada barra.', { dib: (v, K) => barras({ vals: [v.a, v.b, v.c], hi: 120, st: 60, rot: ['A', 'B', 'C'], on: -1 }, K), v: { a: 15, b: 15, c: 15 }, metas: { a: 30, b: 60, c: 90 }, alto: 195, manijas: ['a', 'b', 'c'].map((k, i) => manija(k, i, 3, 120, 15)),
        lee: v => `$${v.a}, \\; ${v.b}, \\; ${v.c}$`, dice: () => 'Las rayas van de 60 en 60: la mitad de una raya son 30.' }, 'El 30 y el 90 caen a mitad de raya.')],
    ['Cambio y porcentaje',
      xpMira('dibujo', 'Cuando algo cambia, el porcentaje se calcula sobre lo que había **antes**.', { dib: barras, v: { vals: [8, 8], hi: 16, st: 4, rot: ['antes', 'ahora'], on: 1, nota: '' }, alto: 195 }, [
        ['Imagina un coro que empezó con 8 estudiantes.', {}],
        ['Hoy son 12, porque entraron 4 más.', { vals: [8, 12], nota: '+4' }, '$12 - 8 = 4$'],
        ['Para saber cuánto creció, comparamos esos 4 con los 8 del comienzo: es la mitad, el 50 %.', { nota: '+50 %' }, '$\\tfrac{4}{8} = 50\\,\\%$'],
        ['¿Y si después pasa de 12 a 8? Pierde 4 de 12, una tercera parte: cerca del 33 %.', { vals: [12, 8], nota: '−33 %' }, '$\\tfrac{4}{12} \\approx 33\\,\\%$'],
        ['Fueron 4 estudiantes las dos veces, pero el porcentaje cambió, porque el punto de partida era otro.', {}],
      ], 'Cambio porcentual = lo que cambió ÷ lo que había antes.'),
      xpHaz('dibujo', 'Antes había 40. Arrastra la barra de ahora hasta que el aumento sea del 25 %.', { dib: (v, K) => barras({ vals: [40, v.b], hi: 80, st: 20, rot: ['antes', 'ahora'], on: 1 }, K), v: { b: 70 }, metas: { b: 50 }, alto: 195, manijas: [manija('b', 1, 2, 80, 5, 10)],
        lee: v => `$\\tfrac{${v.b} - 40}{40} = ${N((v.b - 40) / 40 * 100)}\\,\\%$`, dice: v => (v.b >= 40 ? `Subió ${v.b - 40} sobre 40.` : `Bajó ${40 - v.b} sobre 40.`) }, 'El 25 % de 40 son 10: $40 + 10 = 50$.')],
    ['La torta',
      xpMira('dibujo', 'Otra gráfica muy común es la torta. En ella, el total es la **vuelta completa**.', { dib: torta, v: { g: 360, r: '100 %' }, alto: 200 }, [
        ['Todo el círculo es el 100 %, y una vuelta mide 360°.', {}, '$100\\,\\% = 360^\\circ$'],
        ['Por eso la mitad del total, el 50 %, ocupa media vuelta: 180°.', { g: 180, r: '50 %' }, '$50\\,\\% = 180^\\circ$'],
        ['Para el 10 % dividimos la vuelta entre 10, y quedan 36°.', { g: 36, r: '10 %' }, '$360^\\circ \\div 10 = 36^\\circ$'],
        ['Con ese dato es fácil: el 30 % es tres veces 36°, o sea, 108°.', { g: 108, r: '30 %' }, '$3 \\cdot 36^\\circ = 108^\\circ$'],
        ['También podemos ir al revés: un ángulo de 90°, dividido entre 360, es el 25 %.', { g: 90, r: '25 %' }, '$\\tfrac{90}{360} = 25\\,\\%$'],
      ], 'El sector es la misma fracción de 360° que la parte es del total.'),
      xpHaz('dibujo', 'De 50 personas, 10 prefieren el té. Arrastra el borde hasta abrir su sector.', { dib: (v, K) => torta({ g: v.g, r: 'té' }, K), v: { g: 144 }, metas: { g: 72 }, alto: 200, manijas: [{ k: 'g', min: 18, max: 342, paso: 18, r: 10, en: v => XPK.at(150, 100, 80, 90 - v.g), de: (x, y, v) => { const g = ((90 - Math.atan2(100 - y, x - 150) * 180 / Math.PI) % 360 + 360) % 360; return Math.abs(g - v.g) > 180 ? (v.g > 180 ? 342 : 18) : g; } }],
        lee: v => `$${N(v.g / 3.6)}\\,\\% \\text{ de } 50 = ${N(v.g / 360 * 50)}$`, dice: v => `${v.g}° son el ${N(v.g / 3.6)} % de la vuelta.` }, '10 de 50 son el 20 %: $2 \\cdot 36^\\circ = 72^\\circ$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una tienda vendió 10 cajas en enero, 20 en febrero y 15 en marzo. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Siempre aumentaron.'], ['De enero a febrero subieron el 50 %.'], ['De enero a febrero se duplicaron.'], ['En marzo fueron las menores.']], pista: 'Esa no cuadra con los tres números. Revísala uno por uno.' }, 'De 10 a 20 es el doble: un aumento del 100 %.')],
  ], 'Escala primero, lo de antes para el porcentaje y 360° para la torta.');

  xpLec('icf-ma-datos-2', [
    ['Repartir parejo',
      xpMira('dibujo', '¿Qué es el **promedio**? Es lo que le tocaría a cada uno si repartiéramos todo por igual.', { dib: barras, v: { vals: [2, 11, 5], hi: 12, st: 3, rot: ['Ana', 'Bea', 'Ciro'], on: -1, nota: '', lin: 0 }, alto: 195 }, [
        ['Tres amigos coleccionan láminas: Ana tiene 2, Bea tiene 11 y Ciro tiene 5.', {}],
        ['Si las juntan todas, reúnen 18.', { nota: '18' }, '$2 + 11 + 5 = 18$'],
        ['Al repartir esas 18 entre los tres, a cada uno le tocan 6.', { lin: 6 }, '$18 \\div 3 = 6$'],
        ['Mira lo que pasa: Bea le pasa a los otros lo que le sobra, y todos quedan iguales.', { vals: [6, 6, 6], nota: 'promedio 6' }],
        ['Lo que sobra arriba de la línea llena justo lo que falta abajo. Ese nivel es el promedio.', {}],
      ], 'Promedio: suma todo y reparte entre cuántos son.'),
      xpHaz('dibujo', 'Hay tres datos: 4, 9 y uno que falta. Muévelo hasta que el promedio sea 8.', { dib: (v, K) => barras({ vals: [4, 9, v.c], hi: 15, st: 5, rot: ['4', '9', '?'], on: 2, lin: (13 + v.c) / 3 }, K), v: { c: 5 }, metas: { c: 11 }, alto: 195, manijas: [manija('c', 2, 3, 15, 1)],
        lee: v => `$\\tfrac{4 + 9 + ${v.c}}{3} = ${N((13 + v.c) / 3)}$`, dice: () => 'Tres datos con promedio 8 deben sumar 24.' }, 'Deben sumar 24 y ya hay 13: faltan 11.')],
    ['El del centro y el que más sale',
      xpMira('dibujo', 'Hay otra forma de resumir datos: la **mediana**, que es el dato del centro cuando están **en orden**.', { dib: fila5, v: { a: 0, o: 0, m: 0, mo: 0, p: 0 }, alto: 220 }, [
        ['Aquí tenemos cinco datos, todos revueltos.', { a: 1 }],
        ['Lo primero es ordenarlos de menor a mayor.', { o: 1 }],
        ['El del centro es el 4, con dos datos a cada lado. Esa es la mediana.', { m: 1 }, '$\\text{mediana} = 4$'],
        ['Y la moda es el dato que más se repite. Aquí es el 3, que aparece dos veces.', { mo: 1 }, '$\\text{moda} = 3$'],
        ['Cuando la cantidad de datos es par, quedan dos en el centro, y la mediana es el promedio de esos dos.', { p: 1 }],
      ], 'Mediana: ordena y busca el centro. Moda: el que más se repite.'),
      xpHaz('fichas', 'Con estos datos, 8, 2, 6, 2, 10 y 5, pon la mediana y la moda.', { slots: [{ x: 110, y: 46, w: 90, et: 'mediana' }, { x: 230, y: 46, w: 90, et: 'moda' }], fichas: ['5.5', '2', '6', '4', '10'], meta: ['5.5', '2'], alto: 96, pista: 'Ordena: 2, 2, 5, 6, 8, 10. Con seis datos hay dos en el centro.' }, 'Los del centro son 5 y 6: $\\tfrac{5 + 6}{2} = 5.5$. El 2 se repite.')],
    ['El dato que jala y el que pesa',
      xpMira('dibujo', 'Ojo con algo: un dato muy grande **jala** el promedio, pero a la mediana casi no la mueve.', { dib: barras, v: { vals: [1, 2, 2, 3, 2], hi: 24, st: 6, rot: ['1', '2', '2', '3', '2'], on: -1, nota: '', lin: 0 }, alto: 195 }, [
        ['Piensa en cinco sueldos parecidos, en millones. Aquí el promedio y la mediana valen 2.', { lin: 2 }],
        ['De pronto, uno de ellos sube a 22.', { vals: [1, 2, 2, 3, 22], rot: ['1', '2', '2', '3', '22'], on: 4 }],
        ['El promedio salta a 6, aunque nadie en el grupo gana eso.', { lin: 6, nota: 'promedio 6' }, '$30 \\div 5 = 6$'],
        ['La mediana, en cambio, sigue en 2. Por eso describe mejor a este grupo.', { lin: 2, nota: 'mediana 2' }],
        ['Algo parecido pasa con las notas que tienen peso: cada una cuenta según su porcentaje.', { nota: '' }, '$0.4 \\cdot 5 + 0.6 \\cdot 3 = 3.8$'],
      ], 'Un dato extremo mueve el promedio y casi nunca la mediana.'),
      xpHaz('fichas', 'En el taller, que vale el 30 %, sacaste 5; en el examen, que vale el 70 %, sacaste 3. Pon los aportes y la nota final.', { slots: [{ x: 66, y: 46, w: 80, et: 'taller' }, { x: 170, y: 46, w: 80, et: 'examen' }, { x: 274, y: 46, w: 80, et: 'nota' }], fichas: ['1.5', '2.1', '3.6', '4.0', '3.0'], meta: ['1.5', '2.1', '3.6'], alto: 96, pista: 'Multiplica cada nota por su peso y después suma los aportes.' }, '$0.3 \\cdot 5 = 1.5$, $0.7 \\cdot 3 = 2.1$ y $1.5 + 2.1 = 3.6$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Cuatro amigos tienen en promedio 10 años. Llega uno más, y ahora el promedio es 11. Mueve su edad.', { dib: (v, K) => barras({ vals: [10, 10, 10, 10, v.e], hi: 20, st: 5, rot: ['10', '10', '10', '10', '?'], on: 4, lin: (40 + v.e) / 5 }, K), v: { e: 12 }, metas: { e: 15 }, alto: 195, manijas: [manija('e', 4, 5, 20, 1)],
        lee: v => `$\\tfrac{40 + ${v.e}}{5} = ${N((40 + v.e) / 5)}$`, dice: () => 'Cinco personas con promedio 11 suman 55.' }, 'Antes sumaban 40; ahora deben sumar 55: tiene 15.')],
  ], 'Promedio reparte, mediana parte en dos, moda repite; y los extremos jalan.');

  xpLec('icf-ma-datos-3', [
    ['El eje que engaña',
      xpMira('dibujo', 'Una gráfica también puede engañar: si el eje **no empieza en cero**, la diferencia se ve mucho más grande de lo que es.', { dib: barras, v: { vals: [52, 54], lo: 50, hi: 55, st: 1, rot: ['A: 52', 'B: 54'], on: 1, nota: '' }, alto: 195 }, [
        ['Mira estas dos barras: la segunda parece el doble de la primera.', {}],
        ['Pero fíjate dónde arranca el eje: en 50, no en cero.', { nota: 'desde 50' }],
        ['Si lo dibujamos desde cero, las dos barras casi miden lo mismo.', { lo: 0, hi: 60, st: 20, nota: 'desde 0' }],
        ['Con los números se ve claro: B tiene apenas 2 más que 52, cerca de un 4 %.', { nota: '+4 %' }, '$\\tfrac{2}{52} \\approx 4\\,\\%$'],
        ['Así que no te dejes llevar por las alturas: fíjate en los números.', { nota: '' }],
      ], 'Antes de comparar barras, mira dónde empieza el eje.'),
      xpHaz('dibujo', 'La tienda A vendió 30 y la B, 36. Baja el piso del eje hasta que el dibujo deje de engañar.', { dib: (v, K) => barras({ vals: [30, 36], lo: v.p, hi: 40, st: (40 - v.p) / 4, rot: ['A: 30', 'B: 36'], on: 1 }, K), v: { p: 24 }, metas: { p: 0 }, alto: 240, manijas: [{ k: 'p', min: 0, max: 24, paso: 4, et: 'piso del eje' }],
        lee: v => `$\\text{B parece } ${N((36 - v.p) / (30 - v.p))} \\text{ veces A}$`, dice: v => (v.p ? 'Todavía se corta la parte de abajo de las barras.' : 'Ahora se ven completas.') }, 'Desde 0, B es 1.2 veces A: un 20 % más.')],
    ['Grupos de distinto tamaño',
      xpMira('dibujo', 'Cuando los grupos tienen distinto tamaño, contar no basta: hay que comparar **porcentajes**.', { dib: barras, v: { vals: [30, 40], hi: 100, st: 25, rot: ['A: 30', 'B: 40'], on: -1, nota: '' }, alto: 195 }, [
        ['En el curso A aprobaron 30 y en el B, 40. A primera vista, parece que gana el segundo.', {}],
        ['Pero el curso A tiene 50 estudiantes, y el B tiene 80.', { vals: [50, 80], rot: ['A: 50', 'B: 80'] }],
        ['De los 50 de A aprobaron 30, o sea, el 60 %.', { vals: [60, 80], rot: ['A: 60 %', 'B: 80 estudiantes'], on: 0 }, '$\\tfrac{30}{50} = 60\\,\\%$'],
        ['En el otro curso aprobaron 40 de 80, que es el 50 %. Al final gana el curso más pequeño.', { vals: [60, 50], rot: ['A: 60 %', 'B: 50 %'], on: 1 }, '$\\tfrac{40}{80} = 50\\,\\%$'],
        ['Tener más personas no significa tener una mayor proporción.', { on: -1 }],
      ], 'Cada cantidad se divide entre el total de su propio grupo.'),
      xpHaz('fichas', 'El equipo rojo ganó 12 de sus 20 partidos y el azul, 15 de 30. Pon el porcentaje de cada uno.', { slots: [{ x: 110, y: 46, w: 90, et: 'rojo' }, { x: 230, y: 46, w: 90, et: 'azul' }], fichas: ['60 %', '50 %', '12 %', '15 %', '24 %'], meta: ['60 %', '50 %'], alto: 96, pista: 'Divide 12 entre 20 y 15 entre 30.' }, 'El rojo tiene menos triunfos, pero mayor proporción.')],
    ['La muestra',
      xpMira('dibujo', 'Casi nunca se le pregunta a todo el mundo: se toma una **muestra**, y esa muestra sirve si se parece a todos.', { dib: barrios, v: { p: 0, g: 0, s: 0, q: 0, w: 0 }, alto: 224 }, [
        ['Aquí la población, es decir, todos los que nos interesan, es el pueblo entero.', { p: 1 }],
        ['Si preguntamos en el gimnasio, todos hacen deporte. La respuesta sale cargada.', { g: 1 }],
        ['Con un sorteo en todos los barrios, cualquiera del pueblo puede salir. Esa sí sirve.', { g: 0, s: 1 }],
        ['Y cuando responde solo quien quiere llamar, llaman los interesados, y otra vez se carga.', { s: 0, q: 1 }],
        ['Y recuerda: lo que concluyas solo vale para el grupo del que salió la muestra.', { q: 0, s: 1, w: 1 }],
      ], 'Sirve si cualquiera de la población podía salir.'),
      xpHaz('hoja', 'Un colegio quiere saber qué música prefieren sus estudiantes. Subraya la muestra que sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los de la banda de rock.'], ['Cinco de cada curso, por sorteo.'], ['Los que fueron al concierto.']], pista: 'En esa algunos estudiantes nunca podrían salir.' }, 'Con sorteo en cada curso, todos pueden salir.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una panadería encuestó a 100 de sus clientes, y 70 dijeron que comen pan a diario. **Tacha** las dos conclusiones que no valen.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['El 70 % del país come pan a diario.'], ['30 de los encuestados no comen pan a diario.'], ['Comen pan porque es barato.']], pista: 'Alguna de las tachadas sale directo de los números.' }, 'Los clientes no son el país, y nadie preguntó por qué.')],
  ], 'Eje desde cero, porcentajes para comparar y muestras donde cualquiera pueda salir.');
}
;
//#archivo js/explora-icf-ma-pasos.js
// Preicfes · Matemáticas, mundo 1 «Datos y Gráficas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (tabla de doble entrada, qué es un porcentaje, sumar y repartir, población y muestra), sube hasta lo más
// difícil y termina mostrando cómo lo pregunta el examen, con sus trampas. Ejemplos propios, distintos de los ejercicios.
{
  // Cuadrícula de 100: las primeras k casillas pintadas.
  const cien = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(96 + (i % 10) * 14, 8 + Math.floor(i / 10) * 14, 12, 12, i < Math.round(v.k) ? 'fA' : 'fc', 2);
    return h + K.t(252, 74, `${Math.round(v.k)} %`, 'b ta', 'start') + K.t(252, 96, v.t || '', 's tm', 'start');
  };
  // Línea de tres meses, de 0 a 40.
  const LX = i => 100 + i * 90, LY = y => 170 - y / 40 * 136;
  const linea = (v, K) => {
    let h = '';
    for (let k = 0; k <= 40; k += 10) h += K.l(60, LY(k), 320, LY(k), 'ls') + K.t(52, LY(k) + 4, k, 's tm', 'end');
    const P = [v.a, v.b, v.c].map((y, i) => [LX(i), LY(y)]);
    h += K.pl(P, 'la gr') + P.map((q, i) => K.c(q[0], q[1], i ? 5 : 7, i ? 'fA' : 'fG')).join('');
    return h + ['ene', 'feb', 'mar'].map((m, i) => K.t(LX(i), 190, m, 's tm')).join('') + (v.nota ? K.t(190, 20, v.nota, 'tg') : '');
  };
  // Panes de cada amigo, en pilas; `lin` marca el nivel parejo.
  const pilas = (v, K) => {
    let h = '';
    v.vals.forEach((n, i) => {
      const x = 100 + i * 70;
      for (let j = 0; j < n; j++) h += K.c(x, 150 - j * 22, 9, 'fA');
      h += K.t(x, 176, v.rot[i], 's tm');
    });
    return h + (v.lin ? K.l(70, 150 - (v.lin - 0.5) * 22, 270, 150 - (v.lin - 0.5) * 22, 'lg d') : '') + K.t(170, 22, v.t || '', 'ta');
  };
  // La olla (población) y la cucharada (muestra): m = 1 revuelta, m = 2 solo el fondo.
  const MUESTRA = { 1: [2, 9, 15, 21, 27, 34, 38], 2: [30, 31, 32, 33, 34, 35, 36] };
  const olla = (v, K) => {
    let h = K.r(36, 34, 268, 112, 'fc', 14);
    for (let i = 0; i < 40; i++) {
      const x = 56 + (i % 10) * 25.5, y = 54 + Math.floor(i / 10) * 25;
      h += K.c(x, y, 7, i >= 30 || i % 3 === 0 ? 'fG' : 'fA');
      if ((MUESTRA[v.m] || []).includes(i)) h += K.c(x, y, 11, 'fn');
    }
    return h + K.t(170, 24, v.t || 'la olla entera', 's tm') + K.t(170, 168, v.lab || '', 'ta');
  };

  // La figura de cada problema de «Así lo pregunta el examen» (escena hoja, lienzo de 340 × 150): los datos del enunciado.
  // Barras con su eje y su dato encima; `on` resalta barras y `lin` traza niveles ([valor, clase]) de los que habla un momento.
  const FB = 126, FH = 100;
  const figBarras = (K, o) => {
    const n = o.vals.length, w = 240 / n, Y = x => FB - x / o.hi * FH;
    let h = '';
    for (let k = 0; k <= o.hi; k += o.st) h += K.l(70, Y(k), 320, Y(k), k ? 'ls' : 'lm') + K.t(62, Y(k) + 4, k, 's tm', 'end');
    o.vals.forEach((x, i) => {
      const cx = 80 + (i + 0.5) * w;
      h += K.r(cx - w / 2 + 12, Math.min(Y(x), FB - 2), w - 24, Math.max(2, FB - Y(x)), (o.on || []).includes(i) ? 'fA' : 'fa', 3);
      // Con niveles trazados, el dato va dentro de su barra (si cabe) para que la línea no lo tache.
      h += K.t(cx, FB + 16, o.rot[i], 's') + K.t(cx, o.lin && FB - Y(x) >= 20 ? Y(x) + 15 : Math.min(Y(x), FB - 2) - 6, x, 's tm');
    });
    (o.lin || []).forEach(([y, c]) => { h += K.l(70, Y(y), 320, Y(y), `${c} d`) + K.t(324, Y(y) + 4, y, `s t${c.slice(1)}`, 'start'); });
    return h + (o.nota ? K.t(195, 14, o.nota, 's tg') : '');
  };
  const helados = (K, n) => figBarras(K, { vals: [30, 45, 36], rot: ['abril', 'mayo', 'junio'], hi: 50, st: 10,
    ...([{}, { on: [0, 1], nota: 'subieron 15 helados' }, { on: [1, 2], nota: 'lo de antes: 45' }, { on: [1], nota: 'la más alta: mayo' }, { on: [0, 1], nota: '15 sobre 30' }][n] || {}) });
  const goles = (K, n) => figBarras(K, { vals: [2, 0, 3, 0, 5], rot: ['1.º', '2.º', '3.º', '4.º', '5.º'], hi: 6, st: 2,
    ...([{ nota: 'goles en cada partido' }, { lin: [[2, 'lg']], nota: '10 ÷ 5 = 2 por partido' }, { lin: [[2, 'lg'], [3, 'lo']], nota: 'Luis dice más de 3; el promedio es 2' }, { on: [0, 2, 4], nota: 'A reparte solo entre 3 partidos' }, { on: [1, 3], nota: 'el 0 es la moda, otra medida' }][n] || {}) });
  // El municipio y la tienda de bicicletas: quién podía salir en la muestra. n = 1 la tienda, 2 un sorteo en todo el
  // municipio, 3 solo los que no usan bicicleta.
  const SORTEO = [2, 9, 15, 20, 27, 31, 38, 44, 49, 56];
  const pueblo = (K, n) => {
    let h = K.r(10, 22, 214, 118, 'fc', 10) + K.t(117, 15, n === 2 ? 'sorteo en todo el municipio' : 'el municipio', `s ${n === 2 ? 'tg' : 'tm'}`);
    for (let i = 0; i < 60; i++) {
      const x = 26 + (i % 12) * 16.5, y = 38 + Math.floor(i / 12) * 22, bici = (i * 5) % 9 < 2;
      h += K.c(x, y, 5, bici ? 'fG' : 'fc') + ((n === 2 && SORTEO.includes(i)) || (n === 3 && !bici && i % 3 === 0) ? K.c(x, y, 8.5, 'fn') : '');
    }
    h += K.r(240, 22, 90, 118, 'fc', 10) + K.t(285, 15, 'la tienda', `s ${n === 1 ? 'tg' : 'tm'}`);
    for (let j = 0; j < 16; j++) h += K.c(256 + (j % 4) * 19, 44 + Math.floor(j / 4) * 24, 5, j === 9 ? 'fc' : 'fG');
    if (n === 1) h += [[236, 18, 334, 18], [334, 18, 334, 144], [334, 144, 236, 144], [236, 144, 236, 18]].map(([a, b, c, d]) => K.l(a, b, c, d, 'lg d')).join('');
    return h + K.c(20, 158, 5, 'fG') + K.t(30, 162, 'usa bicicleta', 's', 'start') + K.c(132, 158, 5, 'fc') + K.t(142, 162, 'no usa', 's', 'start') + K.t(285, 162, '120 encuestados', 's tm');
  };
  // La ciudad y sus trabajadores, por lugar de trabajo; los encuestados salen de un solo lugar.
  const ciudad = K => ['banco', 'fábrica', 'comercio', 'campo'].map((et, b) => {
    let h = K.r(10 + b * 82, 24, 76, 100, 'fc', 8) + K.t(48 + b * 82, 16, et, 's tm');
    for (let i = 0; i < 12; i++) h += K.c(25 + b * 82 + (i % 3) * 23, 42 + Math.floor(i / 3) * 22, 5, 'fa') + (b === 0 ? K.c(25 + (i % 3) * 23, 42 + Math.floor(i / 3) * 22, 8.5, 'fn') : '');
    return h;
  }).join('') + K.t(48, 142, 'encuestados', 's tg') + K.t(212, 142, 'trabajadores de la ciudad', 's tm');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Una tabla de ventas: una banda recorre la fila y otra la columna; donde se cruzan está el dato.
  const ventas = (v, K) => {
    const X = c => 130 + 70 * c, Y = f => 66 + 42 * f, datos = [[12, 8, 5], [9, 14, 6]];
    let h = '';
    ['mango', 'piña', 'uva'].forEach((n, c) => { h += K.c(X(c), 14, 7, ['fG', 'fa', 'ff'][c]) + K.t(X(c), 38, n, 's'); });
    ['lunes', 'martes'].forEach((n, f) => { h += K.t(20, Y(f) + 4, n, 's', 'start'); [0, 1, 2].forEach(c => { h += K.f(v.t, K.r(X(c) - 32, Y(f) - 18, 64, 36, 'fc', 7)); }); });
    h += K.f(v.fh, K.r(14, Y(v.fr) - 19, 320, 38, 'fg', 9)) + K.f(v.ch, K.r(X(v.cc) - 33, 28, 66, 94 + 28 * clip(v.s), 'fa', 9));
    datos.forEach((l, f) => l.forEach((d, c) => { h += K.f(v.n, K.t(X(c), Y(f) + 6, d, 'b')); }));
    h += K.f(2 * v.k - 1, `<rect class="xl lo gr xv-late" x="${X(1) - 27}" y="${Y(1) - 15}" width="54" height="30" rx="7"/>` + K.t(170, 160, 'martes + piña: 14', 'to'));
    h += K.f(2 * v.s - 1, VV.flecha(X(0), 128, X(0), 150, 'la', { fluye: true }) + K.t(X(0), 174, '21', 'B ta') + K.t(236, 170, '12 + 9 = 21', 'b ta'));
    return h + K.f(v.fh * (1 - v.ch), K.t(170, 160, 'una fila: un día', 'tg')) + K.f(v.ch * (1 - v.fh) * (1 - 2 * v.s), K.t(200, 160, 'una columna: una fruta', 'ta'));
  };
  // Dos cursos de distinto tamaño sobre una balanza: el punto de apoyo que la nivela es el promedio de todos.
  const balancin = (v, K) => {
    const X = m => 60 + (m - 3) * 220, ap = X(v.fx), caida = v.f * (v.fx - 3.25) * 0.5, Y = x => 150 + caida * (ap - x);
    let h = K.l(60, Y(60), 280, Y(280), 'gr') + K.f(v.f, K.p([[ap, 151], [ap - 12, 172], [ap + 12, 172]], 'fg') + K.t(ap, 190, v.fx > 3.375 ? '3.5' : '3.25', 'tg'));
    let b = '', a = '';
    for (let i = 0; i < 30; i++) b += K.c(60 + (i % 6 - 2.5) * 11, Y(60) - 9 - Math.floor(i / 6) * 11, 4.5, 'fG');
    for (let i = 0; i < 10; i++) a += K.c(280 + (i % 5 - 2) * 11, Y(280) - 9 - Math.floor(i / 5) * 11, 4.5, 'fA');
    h += K.f(v.g, a + b + K.t(280, 84, '10 de 4.0', 's ta') + K.t(60, 76, '30 de 3.0', 's tg'));
    h += K.f(1 - v.f, K.t(60, 190, '3.0', 's tm') + K.t(280, 190, '4.0', 's tm'));
    h += K.f(v.a, VV.chip(278, 54, '40 puntos', 'fa')) + K.f(v.b, VV.chip(62, 46, '90 puntos', 'fg') + K.t(170, 24, '40 + 90 = 130', 'b'));
    h += K.f(v.f * clip((v.fx - 3.4) * 12), K.t(ap, 214, 'con 3.5 se inclina', 'tf'));
    h += K.f(clip((3.35 - v.fx) * 10), K.t(170, 214, '130 ÷ 40 = 3.25: nivelada', 'to'));
    return h + K.f(v.w, `<ellipse class="xl lg d gr" cx="60" cy="${K.n(Y(60) - 31)}" rx="46" ry="38"/>` + K.t(150, 104, 'pesa más', 's tg'));
  };
  // La muestra de 50 hogares y el pueblo de 2 000 (cada casita son 50): el porcentaje pasa de una al otro.
  const perros = (v, K) => {
    let h = '';
    for (let i = 0; i < 50; i++) h += K.c(24 + 13 * (i % 10), 44 + 13 * Math.floor(i / 10), 5, (i * 7) % 50 < Math.round(v.k) ? 'fG' : 'fc');
    h = K.f(v.s, h + K.t(82, 26, 'muestra: 50 hogares', 's') + K.t(82, 130, `${Math.round(v.k)} con perro`, 's tg'));
    let p = '';
    for (let i = 0; i < 40; i++) { const x = 192 + 17 * (i % 8), y = 42 + 15 * Math.floor(i / 8); p += K.p([[x, y + 5], [x + 6, y], [x + 12, y + 5], [x + 12, y + 12], [x, y + 12]], (i * 7) % 40 < Math.round(v.pop * 40) ? 'fG' : 'fc'); }
    h += K.f(v.s, p + K.t(259, 26, 'pueblo: 2 000', 's') + K.t(259, 130, 'cada casita: 50', 's tm'));
    h += K.f(v.fl, VV.flecha(155, 70, 184, 70, 'lg gr', { fluye: true }));
    h += K.f(v.pc, VV.num(82, 164, '30 %', '', 'tg')) + K.f(v.e, VV.num(259, 164, `${v.ap > 0.5 ? '≈ ' : ''}600`, '', 'ta') + K.t(259, 184, 'hogares', 's tm'));
    h += K.f(v.fl * (1 - v.e), K.t(170, 164, '→', 'b tg'));
    return h + K.f(v.n, K.t(170, 208, '¿por qué tienen perro? nadie preguntó', 's tf'));
  };

  xpAmplia('icf-ma-datos-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: leer una tabla',
        xpMira('dibujo', 'Antes de las gráficas, la **tabla**. Una tabla de doble entrada guarda cada dato donde se cruzan una **fila** y una **columna**.', { dib: ventas, v: { t: 0, n: 0, fr: 0, fh: 0, cc: 0, ch: 0, k: 0, s: 0 }, alto: 186 }, [
          ['En «Porcentajes y cambios» comparaste cantidades. Ahora vienen ordenadas en una tabla.', { t: 1 }],
          ['Una tabla es como un casillero: cada dato vive en su fila y en su columna.', { n: 1 }],
          ['Las filas van de lado a lado. Aquí cada fila es un día de ventas.', { fh: 1 }],
          ['Las columnas van de arriba abajo. Aquí cada columna es una fruta.', { fh: 0, ch: 1, cc: 1 }],
          ['¿Cuánta piña se vendió el martes? Se cruza la fila martes con la columna piña: 14.', { fh: 1, fr: 1, k: 1 }],
          ['Para el total de mango se suma toda su columna.', { fh: 0, k: 0, cc: 0, s: 1 }, '$12 + 9 = 21$'],
        ], 'Un dato de la tabla está donde se cruzan su fila y su columna.'),
        xpHaz('rejilla', 'Esta tabla dice qué deporte prefiere cada grado. Toca la casilla de los estudiantes de **7.°** que prefieren **voleibol**.', { f: 2, c: 3, filas: ['6.°', '7.°'], cols: ['fútbol', 'básquet', 'voleibol'], celda: i => String([15, 9, 6, 11, 7, 12][i]), unoAUno: true, meta: [5] }, 'Fila 7.°, columna voleibol: son 12.')],
      ['Desde cero: qué es un porcentaje',
        xpMira('dibujo', '«Por ciento» quiere decir **de cada cien**. Piensa en una cuadrícula de 100 casillas: el porcentaje dice cuántas están pintadas.', { dib: cien, v: { k: 0, t: '' }, alto: 160 }, [
          ['Aquí hay 100 casillas, y ninguna está pintada todavía: el 0 %.', {}],
          ['Si pintas 25 de las 100, pintaste el 25 %.', { k: 25 }],
          ['La mitad de la cuadrícula son 50 casillas: el 50 %.', { k: 50 }],
          ['Todo pintado es el 100 %: el total completo, sin que falte nada.', { k: 100, t: 'el total' }],
          ['Si el total no es 100, se compara igual: 10 de 20 también es la mitad.', { k: 50, t: '10 de 20' }, '$\\tfrac{10}{20} = \\tfrac{50}{100} = 50\\,\\%$'],
        ], 'Un porcentaje dice cuántos hay de cada 100.'),
        xpHaz('dibujo', 'En un salón de **20** estudiantes, **6** usan gafas. Pinta en la cuadrícula el porcentaje que representan.', { dib: cien, v: { k: 0 }, metas: { k: 30 }, alto: 210, manijas: [{ k: 'k', min: 0, max: 100, paso: 5, et: 'casillas pintadas' }],
          lee: v => `$${v.k}\\,\\%$`, dice: () => '20 estudiantes son el total: ¿cuántos serían de cada 100?' }, '6 de 20 es lo mismo que 30 de 100: el 30 %.')],
    ],
    despues: [
      ['Más difícil: la forma y el punto de partida',
        xpMira('dibujo', 'En el examen te dan una tabla y varias gráficas. Varias tienen la **forma** correcta; solo una **arranca** donde debe.', { dib: linea, v: { a: 20, b: 35, c: 30, nota: '' }, alto: 200 }, [
          ['La tabla dice: 20 en enero, 35 en febrero y 30 en marzo.', { nota: '20, 35, 30' }],
          ['Esta otra gráfica también sube y luego baja, como la tabla. Pero empieza en 30.', { a: 30, nota: 'empieza en 30' }],
          ['La forma engaña: siempre se revisa el primer punto contra la tabla.', {}],
          ['Luego se mira el tipo de cambio: sube 15 y después baja 5.', { a: 20, nota: '+15 y −5' }],
          ['Y al final, el valor de llegada: 30 en marzo. Ahora sí coincide todo.', { nota: 'coincide' }],
        ], 'Revisa punto de partida, tipo de cambio y valor final.'),
        xpHaz('dibujo', 'La tabla dice **15**, **30** y **25**. La gráfica ya tiene la forma, pero el punto de enero está mal. Arrástralo.', { dib: linea, v: { a: 25, b: 30, c: 25 }, metas: { a: 15 }, alto: 200,
          manijas: [{ k: 'a', min: 0, max: 40, paso: 5, r: 10, en: v => [LX(0), LY(v.a)], de: (x, y) => (170 - y) / 136 * 40 }],
          lee: v => `$\\text{enero} = ${v.a}$`, dice: v => (v.a === 15 ? 'Ahora arranca donde dice la tabla.' : `Enero está en ${v.a}; mira la tabla.`) }, 'Enero en 15: sube 15 y baja 5, como la tabla.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se vendieron 30 helados en abril, 45 en mayo y 36 en junio. ¿Cuál afirmación es **correcta**?', { figura: { alto: 150, alt: 'Barras de helados vendidos: abril 30, mayo 45 y junio 36.', dib: helados }, letras: ['A', 'B', 'C', 'D'], paras: [['De abril a mayo las ventas subieron el 15 %.'], ['De abril a mayo las ventas subieron el 50 %.'], ['De mayo a junio bajaron el 25 %, porque 9 es la cuarta parte de 36.'], ['Junio fue el mes de más ventas.']] }, [
        ['Primero se lee qué pide: un cambio en porcentaje, comparado con lo de antes.', {}],
        ['A confunde unidades con porcentaje: subieron 15 helados, no el 15 %.', { luz: [0], nota: { 0: 'unidades' }, fig: 1 }],
        ['C divide entre 36, lo de después. Lo de antes era 45: bajó el 20 %.', { luz: [2], nota: { 2: 'base mala' }, fig: 2 }],
        ['D no cuadra con la tabla: mayo, con 45, vendió más que junio.', { luz: [3], nota: { 3: 'mal leída' }, fig: 3 }],
        ['B: subieron 15 sobre 30, la mitad. Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 4 }, '$\\tfrac{15}{30} = 50\\,\\%$'],
      ], 'Haz tu propia cuenta y compara cada opción con ella.'),
      xpHaz('hoja', 'Un parque recibió 80 visitantes el sábado y 60 el domingo. Subraya la afirmación **correcta**.', { modo: 'toca', figura: { alto: 150, alt: 'Barras de visitantes del parque: sábado 80 y domingo 60.', dib: K => figBarras(K, { vals: [80, 60], rot: ['sábado', 'domingo'], hi: 100, st: 20 }) }, letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El domingo llegaron un 20 % menos.'], ['Bajaron un 33 %, porque 20 es la tercera parte de 60.'], ['Bajaron un 25 %.'], ['El domingo llegaron más visitantes.']], pista: 'Compara lo que bajó con lo que había antes del cambio, no con lo de después.' }, 'Bajaron 20 sobre 80: el 25 %.')],
    cierre: 'Fila y columna para leer, escala para medir y el cambio siempre sobre lo de antes.',
  });

  xpAmplia('icf-ma-datos-2', {
    conecta: 'icf-ma-datos-1',
    desde: [
      ['Desde cero: juntar y repartir',
        xpMira('dibujo', 'Para el promedio solo hacen falta dos acciones de todos los días: **juntar** (sumar) y **repartir parejo** (dividir).', { dib: pilas, v: { vals: [5, 1, 3], rot: ['Ana', 'Bo', 'Cata'], lin: 0, t: '' }, alto: 190 }, [
          ['En la lección de tablas y gráficas viste que cada barra guarda un número.', {}],
          ['Cada número de una lista se llama dato. Aquí hay tres: 5, 1 y 3 panes.', { t: '5, 1 y 3' }],
          ['Juntar es sumar: entre los tres tienen 9 panes.', { t: '9 panes' }, '$5 + 1 + 3 = 9$'],
          ['Repartir parejo es dividir entre cuántos son: 9 entre 3 da 3.', { lin: 3 }, '$9 \\div 3 = 3$'],
          ['Ana le pasa dos panes a Bo, y los tres quedan con 3.', { vals: [3, 3, 3], lin: 3, t: 'promedio: 3' }],
        ], 'El promedio es lo que tendría cada uno si todo se repartiera parejo.'),
        xpHaz('fichas', 'Cuatro hermanos tienen 2, 6, 3 y 5 dulces. Pon cuánto **suman** y lo que le toca a **cada uno** si se reparten parejo.', { slots: [{ x: 110, y: 46, w: 90, et: 'suman' }, { x: 230, y: 46, w: 90, et: 'a cada uno' }], fichas: ['16', '4', '12', '3', '8'], meta: ['16', '4'], alto: 96, pista: 'Primero junta todo; después divide entre los cuatro hermanos.' }, '$2 + 6 + 3 + 5 = 16$ y $16 \\div 4 = 4$.')],
    ],
    despues: [
      ['Más difícil: juntar dos grupos',
        xpMira('dibujo', 'Cuando se juntan dos grupos de distinto tamaño, el promedio de los dos **no** es el punto medio de sus promedios.', { dib: balancin, v: { g: 0, f: 0, fx: 3.5, a: 0, b: 0, w: 0 }, alto: 226 }, [
          ['Un curso de 10 estudiantes promedia 4.0 y otro de 30 promedia 3.0.', { g: 1 }],
          ['La tentación es promediar 4.0 y 3.0 y decir 3.5. Es una trampa.', { f: 1 }],
          ['Primero los puntos de cada curso: 10 por 4.0 son 40.', { a: 1 }, '$10 \\cdot 4.0 = 40$'],
          ['Y 30 por 3.0 son 90. Entre los dos cursos suman 130.', { b: 1 }, '$40 + 90 = 130$'],
          ['Ahora se reparte entre los 40 estudiantes: 3.25.', { fx: 3.25 }, '$130 \\div 40 = 3.25$'],
          ['El curso grande pesa más; por eso el promedio queda cerca de su 3.0.', { w: 1 }],
        ], 'Para juntar grupos, suma los totales y divide entre todas las personas.'),
        xpHaz('fichas', 'Un grupo de 20 personas promedia 60 kg y otro de 5 promedia 80 kg. Pon el total de kilos y el promedio de las 25.', { slots: [{ x: 110, y: 46, w: 90, et: 'total (kg)' }, { x: 230, y: 46, w: 90, et: 'promedio' }], fichas: ['1600', '64', '70', '140', '320'], meta: ['1600', '64'], alto: 96, pista: 'No promedies 60 y 80: los grupos tienen distinta cantidad de personas.' }, '$1\\,200 + 400 = 1\\,600$ y $1\\,600 \\div 25 = 64$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un equipo hizo 2, 0, 3, 0 y 5 goles en cinco partidos. Luis afirma que su promedio es **más de 3** goles por partido. ¿Tiene razón?', { figura: { alto: 150, alt: 'Barras de goles en cinco partidos: 2, 0, 3, 0 y 5.', dib: goles }, letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 2 + 3 + 5 = 10, y 10 entre los 3 partidos con gol da más de 3.'], ['Sí, porque el dato mayor es 5 y el promedio se acerca al mayor.'], ['No, porque los 10 goles se reparten entre los 5 partidos: 2 por partido.'], ['No, porque la moda es 0, y ese es el promedio.']] }, [
        ['Antes de leer los porqués, haz tu cuenta: 10 goles entre 5 partidos.', { fig: 1 }, '$10 \\div 5 = 2$'],
        ['Con 2 ya sabes que Luis no tiene razón: las dos del Sí caen.', { luz: [0, 1], nota: { 0: 'es No', 1: 'es No' }, fig: 2 }],
        ['A divide entre 3, pero los partidos en cero también cuentan. Promedio mal dividido.', { luz: [0], nota: { 0: 'mal dividido' }, fig: 3 }],
        ['D dice No, pero con otra medida: la moda es el dato que más se repite.', { luz: [3], nota: { 3: 'otra medida' }, fig: 4 }],
        ['C dice No y además hace la cuenta completa. Es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 1 }],
      ], 'Decide el Sí o el No con tu cuenta y luego revisa los porqués.'),
      xpHaz('hoja', 'Cuatro primos tienen 8, 9, 9 y 30 años. Ana dice que la mediana los describe mejor que el promedio. ¿Tiene razón? Subraya la respuesta.', { modo: 'toca', figura: { alto: 150, alt: 'Barras de las edades de los cuatro primos: 8, 9, 9 y 30 años.', dib: K => figBarras(K, { vals: [8, 9, 9, 30], rot: ['1.º', '2.º', '3.º', '4.º'], hi: 40, st: 10, nota: 'edad de cada primo' }) }, letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['No, porque el promedio siempre es la mejor medida.'], ['Sí: la mediana es 9 y casi todos están cerca de 9; el 30 jala el promedio a 14.'], ['Sí, porque la mediana es 14.'], ['No, porque el promedio es 9.']], pista: 'Calcula las dos medidas y mira cuál queda cerca de la mayoría de los primos.' }, 'Mediana 9, promedio $56 \\div 4 = 14$: el 30 jala el promedio.')],
    cierre: 'Promedio: todo entre cuántos son, contando los ceros. Mediana: el centro. Grupos: se juntan los totales.',
  });

  xpAmplia('icf-ma-datos-3', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: población y muestra',
        xpMira('dibujo', 'Para saber algo de muchos no hace falta preguntarles a todos. Piensa en cómo pruebas una **sopa**.', { dib: olla, v: { m: 0, lab: '' }, alto: 180 }, [
          ['En la lección de promedios viste que un dato extremo puede jalar el resultado.', {}],
          ['Para probar una sopa no te la tomas toda: pruebas una cucharada.', {}],
          ['La olla entera es la población: todos aquellos sobre los que quieres saber algo.', { lab: 'población: la olla' }],
          ['La cucharada es la muestra: los pocos que sí se miran.', { m: 1, lab: 'muestra: la cucharada' }],
          ['Si la sopa está revuelta, la cucharada sabe como toda la olla.', { m: 1, lab: 'revuelta: representa' }],
          ['Si solo pruebas el fondo, donde quedó la sal, la cucharada engaña: muestra sesgada.', { m: 2, lab: 'solo el fondo: sesgada' }],
        ], 'Población: todos. Muestra: los que se miran. Sirve si se parece a todos.'),
        xpHaz('hoja', 'Se quiere saber cuántas horas duermen los estudiantes de un colegio, y se encuesta a 30. Subraya cuál es la **población**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los 30 estudiantes encuestados.'], ['Todos los estudiantes del colegio.'], ['Las horas que duerme cada uno.']], pista: 'Los encuestados son la cucharada. ¿Cuál es la olla entera?' }, 'La población es todo el colegio; los 30 son la muestra.')],
    ],
    despues: [
      ['Más difícil: lo que sí se concluye',
        xpMira('dibujo', 'De una buena muestra se puede **estimar** cuántos hay en toda la población, pasando el porcentaje.', { dib: perros, v: { s: 0, k: 0, pc: 0, fl: 0, pop: 0, e: 0, ap: 0, n: 0 }, alto: 218 }, [
          ['Un pueblo tiene 2 000 hogares. Por sorteo se visitan 50, y 15 tienen perro.', { s: 1, k: 15 }],
          ['En la muestra, 15 de 50 son el 30 %.', { pc: 1 }, '$\\tfrac{15}{50} = 30\\,\\%$'],
          ['Como la muestra fue por sorteo, se espera algo parecido en todo el pueblo.', { fl: 1 }],
          ['El 30 % de 2 000 son unos 600 hogares con perro.', { pop: 0.3, e: 1 }, '$0.3 \\cdot 2\\,000 = 600$'],
          ['Es una estimación: dice cerca de 600, no exactamente 600.', { ap: 1 }],
          ['Y no dice por qué tienen perro: eso nadie lo preguntó.', { n: 1 }],
        ], 'De una buena muestra se pasa el porcentaje a la población, como estimación.'),
        xpHaz('fichas', 'Una ciudad tiene 30 000 jóvenes. Se sortean 200 y 50 montan bicicleta a diario. Pon el porcentaje y cuántos jóvenes se estiman.', { slots: [{ x: 110, y: 46, w: 90, et: 'porcentaje' }, { x: 230, y: 46, w: 90, et: 'en la ciudad' }], fichas: ['25 %', '7 500', '50 %', '15 000', '250'], meta: ['25 %', '7 500'], alto: 96, pista: 'Halla qué parte de los 200 son los 50 y saca esa misma parte de 30 000.' }, '$\\tfrac{50}{200} = 25\\,\\%$ y el 25 % de 30 000 es 7 500.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', '¿La gente de un municipio quiere una ciclovía? Se preguntó a 120 personas en una tienda de bicicletas. ¿Por qué eso no sirve para todo el municipio?', { figura: { alto: 172, alt: 'El municipio, con pocos que usan bicicleta, y la tienda, donde casi todos la usan.', dib: pueblo }, letras: ['A', 'B', 'C', 'D'], paras: [['Porque 120 personas son muy pocas para cualquier encuesta.'], ['Porque en esa tienda casi todos usan bicicleta y es de esperar que quieran la ciclovía.'], ['Porque debieron preguntar solo a quienes no tienen bicicleta.'], ['Porque una ciclovía cuesta mucho dinero.']] }, [
        ['La pregunta no es si la ciclovía es buena: es por qué falla la muestra.', {}],
        ['D puede ser cierto, pero no habla de la muestra. Queda fuera de la pregunta.', { luz: [3], nota: { 3: 'fuera' } }],
        ['A culpa al tamaño. Pocas personas bien sorteadas sí pueden servir.', { luz: [0], nota: { 0: 'tamaño' }, fig: 2 }],
        ['C propone otro grupo cargado: cambia un sesgo por otro.', { luz: [2], nota: { 2: 'otro sesgo' }, fig: 3 }],
        ['B señala quiénes quedaron dentro: gente que ya usa bicicleta. Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 1 }],
      ], 'Una muestra falla cuando solo deja entrar a un tipo de personas.'),
      xpHaz('hoja', 'Para saber cuánto gastan en almuerzo los trabajadores de una ciudad, se preguntó a 300 empleados de un banco. ¿Por qué no representa? Subraya.', { modo: 'toca', figura: { alto: 150, alt: 'Trabajadores de la ciudad en cuatro lugares; los encuestados son todos del banco.', dib: ciudad }, letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Porque se debió preguntar a 3 000 personas.'], ['Porque los empleados de un banco no se parecen a todos los trabajadores en lo que ganan y gastan.'], ['Porque el almuerzo cambia de precio cada día.'], ['Porque solo se debía preguntar a quienes almuerzan en casa.']], pista: 'Pregúntate quiénes podían salir en esa muestra y quiénes nunca.' }, 'Solo entraron empleados de un banco: la muestra está cargada.')],
    cierre: 'La muestra sirve si todos podían salir; de ella se estima un porcentaje, nunca una causa.',
  });
}
;
//#archivo js/explora-icf-ma-frecuencias.js
// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): explicación de cada lección, desde qué
// es una encuesta hasta comparar gráficas de dos grupos (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-frecuencias.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-frecuencias.js,
// que usa las mismas piezas de dibujo (FRX).
const FRX = {
  ABCD: ['A', 'B', 'C', 'D'],
  N: x => String(Math.round(x * 100) / 100).replace('-', '−'),
  clip: x => Math.max(0, Math.min(1, x)),
  fila: (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 92, et: e })),
  caja: (K, x, y, w, h, s, tono = 'fc', cls = 's') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls),
  // Fichas de texto en filas centradas; luz(i): la clase de cada una.
  chips: (K, l, y0, por, w, luz = () => 'fc') => l.map((t, i) => {
    const f = Math.floor(i / por), n = Math.min(por, l.length - f * por), x = 170 + (i % por - (n - 1) / 2) * (w + 4), y = y0 + f * 26;
    return K.r(x - w / 2, y, w, 22, luz(i), 6) + K.t(x, y + 15, t, 's');
  }).join(''),
  // Tabla: filas de textos centrados en las columnas xs; la primera es el encabezado. luz(r, c): casilla encendida.
  tabla: (K, xs, y0, filas, h = 28, luz = () => '') => filas.map((q, r) => (r === 1 ? K.l(10, y0 + h - 19, 330, y0 + h - 19, 'lm') : '') + q.map((t, c) => {
    const cl = luz(r, c);
    return (cl ? K.r(xs[c] - 34, y0 + r * h - 17, 68, 24, cl, 6) : '') + K.t(xs[c], y0 + r * h, t, r ? 's' : 's tm');
  }).join('')).join(''),
  rayas(K, x0, x1, base, u, max, cada) { let h = ''; for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end'); return h; },
  // Barras separadas desde x0, una cada `paso`, con su nombre debajo y, si se quiere, su número arriba.
  barras: (K, vals, { base = 150, u = 4, x0 = 80, paso = 90, w = 50, nombres = [], cls = () => 'fa', num = () => null }) => vals.map((n, i) => {
    const x = x0 + i * paso, a = Math.max(0, n) * u, t = num(i);
    return K.r(x - w / 2, base - a, w, a, cls(i), 0) + (nombres[i] != null ? K.t(x, base + 17, nombres[i], 's') : '') + (t != null ? K.t(x, base - a - 6, t, 's') : '');
  }).join(''),
  // Barras pegadas de un histograma, con los bordes escritos debajo.
  histo: (K, h, { x0 = 48, w = 64, base = 150, u = 10, desde = 0, ancho = 10, cls = () => 'fa', num = () => null, bordes = true }) => h.map((n, i) => {
    const a = Math.max(0, n) * u, t = num(i);
    return K.r(x0 + i * w, base - a, w, a, cls(i), 0) + (t != null ? K.t(x0 + (i + 0.5) * w, base - a - 6, t, 's') : '');
  }).join('') + (bordes ? Array.from({ length: h.length + 1 }, (_, i) => K.l(x0 + i * w, base, x0 + i * w, base + 6, 'lm') + K.t(x0 + i * w, base + 21, desde + i * ancho, 's')).join('') : ''),
  // La barra del 100 %: pedazos seguidos con su color y su rótulo.
  cien(K, y, pc, { x0 = 20, w = 300, h = 30, cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0;
    return pc.map((n, i) => { const x = x0 + a * w / 100, an = n * w / 100; a += n; return K.r(x, y, an, h, cls[i % cls.length], 3) + (an >= 24 && rot(i) !== '' ? K.t(x + an / 2, y + h / 2 + 5, rot(i), 's') : ''); }).join('');
  },
  // Sectores seguidos, en porcentaje, desde arriba y como el reloj.
  torta(K, cx, cy, r, pc, { cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0, h = '';
    pc.forEach((n, i) => { const g = 90 - a * 3.6, m = K.at(cx, cy, r * 0.62, g - n * 1.8); a += n; h += K.sec(cx, cy, r, g - n * 3.6, g, cls[i % cls.length]); if (rot(i) !== '' && n >= 8) h += K.t(m[0], m[1] + 4, rot(i), 's'); });
    return h;
  },
  // Línea que une los datos: X(i), Y(valor).
  linea: (K, vals, X, Y, { cls = 'la gr', num = true, hasta = vals.length } = {}) => {
    const l = vals.slice(0, Math.max(0, Math.round(hasta)));
    return K.pl(l.map((n, i) => [X(i), Y(n)]), cls) + l.map((n, i) => K.c(X(i), Y(n), 3.5, 'fA') + (num ? K.t(X(i), Y(n) - 9, n, 's') : '')).join('');
  },
};
{
  const { ABCD, N, clip, fila, caja, chips, tabla, rayas, barras, histo, cien, torta, linea } = FRX, R = Math.round;

  // Figuras de «Así lo pregunta el examen»: los datos del enunciado dibujados (n: lo que resalta cada momento).
  const figCine = {
    alto: 150, alt: 'Cincuenta personas en dos filas; dieciséis están marcadas porque prefieren el cine.',
    dib: (K, n) => {
      let h = K.t(170, 18, '50 personas · marcadas: prefieren cine', 's tm');
      for (let i = 0; i < 50; i++) h += K.c(38 + (i % 25) * 11, 36 + Math.floor(i / 25) * 16, 4.2, i < 16 ? (n === 1 ? 'fg' : 'fa') : 'fc');
      if (n >= 1) h += K.t(170, 84, '16 marcadas: la cantidad, no la parte', n === 1 ? 's tg' : 's tm');
      if (n >= 2) h += K.r(20, 96, 300, 26, 'fc', 3) + cien(K, 96, [32], { h: 26, rot: () => '16 de 50' }) + K.t(20, 140, '0', 's tm', 'start') + K.t(320, 140, 'todo el grupo: 50', 's tm', 'end');
      return h;
    },
  };
  const figEdades = {
    alto: 146, alt: 'Barras de un equipo por edad: 6 jugadores de 15 años, 10 de 16 y 4 de 17.',
    dib: K => K.t(14, 16, 'jugadores por edad', 's tm', 'start') + K.l(60, 120, 280, 120, 'lm') + barras(K, [6, 10, 4], { base: 120, u: 9, x0: 100, paso: 70, w: 46, nombres: ['15 años', '16 años', '17 años'], num: i => [6, 10, 4][i] }),
  };
  // Histograma de edades: 1 marca el 20; 2, 3 y 4 encienden lo que suma cada trampa; 5, lo que pide la frase.
  const figHistoEdades = {
    alto: 148, alt: 'Histograma de edades: 9 personas de 10 a menos de 20 años, 15 de 20 a menos de 30 y 6 de 30 a menos de 40.',
    dib: (K, n) => {
      const enc = { 2: [1], 3: [0, 1], 4: [0], 5: [1, 2] }[n] || [];
      let h = K.t(14, 16, 'personas por edad', 's tm', 'start');
      h += histo(K, [9, 15, 6], { x0: 70, w: 66, base: 118, u: 6, desde: 10, ancho: 10, cls: i => (enc.includes(i) ? (n === 5 ? 'fg' : 'ff') : 'fa'), num: i => [9, 15, 6][i] });
      if (n >= 1) h += K.l(136, 30, 136, 124, 'lf d') + K.t(330, 16, 'desde el 20 →', n === 1 ? 's tf' : 's tm', 'end');
      return h;
    },
  };
  const figTiempos = {
    alto: 148, alt: 'Histograma de tiempos: 8 personas de 30 a menos de 40 minutos, 12 de 40 a menos de 50 y 5 de 50 a menos de 60.',
    dib: K => K.t(14, 16, 'tiempos, en minutos', 's tm', 'start') + histo(K, [8, 12, 5], { x0: 70, w: 66, base: 118, u: 6.5, desde: 30, ancho: 10, num: i => [8, 12, 5][i] }),
  };
  // Dos jornadas: 0 y 1, las cantidades (1 resalta la trampa de compararlas); 2, cada una contra su total.
  const figJornadas = {
    alto: 150, alt: 'Dos barras: en la jornada A van 45 de 90 estudiantes y en la B, 36 de 48.',
    dib: (K, n) => {
      if (n >= 2) return K.t(20, 24, 'A: 45 de 90', 's', 'start') + K.r(20, 32, 300, 22, 'fc', 3) + cien(K, 32, [50], { h: 22, rot: () => '50 %' }) +
        K.t(20, 80, 'B: 36 de 48', 's', 'start') + K.r(20, 88, 300, 22, 'fc', 3) + cien(K, 88, [75], { h: 22, cls: ['fg'], rot: () => '75 %' }) + K.t(170, 138, 'cada barra estirada a su propio total', 's tm');
      const fl = n === 1 ? 'ff' : 'fa';
      return K.t(20, 24, 'A: 45 de 90', 's', 'start') + K.r(20, 32, 270, 22, 'fc', 3) + K.r(20, 32, 135, 22, fl, 3) +
        K.t(20, 80, 'B: 36 de 48', 's', 'start') + K.r(20, 88, 144, 22, 'fc', 3) + K.r(20, 88, 108, 22, fl, 3) +
        (n === 1 ? K.t(320, 138, 'solo cantidades: 45 es más que 36', 's tf', 'end') : '');
    },
  };

  // =================================================================================================== 1 · variables y frecuencias
  const variable = (v, K) => {
    let h = K.f(v.a, K.c(60, 44, 18, 'fa') + K.t(60, 84, 'Lola', 's') + K.c(170, 44, 18, 'fg') + K.t(170, 84, 'Teo', 's') + K.c(280, 44, 18, 'ff') + K.t(280, 84, 'Nina', 's'));
    h += K.f(v.c, caja(K, 16, 98, 90, 26, 'cafés') + caja(K, 126, 98, 90, 26, 'negros') + caja(K, 234, 98, 90, 26, 'verdes') + K.t(170, 142, 'color de ojos: una cualidad', 's ta'));
    h += K.f(v.n, caja(K, 16, 152, 90, 26, '3 primos', 'fg') + caja(K, 126, 152, 90, 26, '8 primos', 'fg') + caja(K, 234, 152, 90, 26, '0 primos', 'fg') + K.t(170, 196, 'cantidad de primos: un número', 's tg'));
    return h;
  };
  const FRUTAS = ['banano', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'banano', 'uva', 'guayaba', 'banano', 'guayaba', 'banano'];
  const absoluta = (v, K) => {
    const cats = ['banano', 'uva', 'guayaba'], foco = Math.round(v.f);
    let h = chips(K, FRUTAS, 6, 5, 62, i => (foco && FRUTAS[i] === cats[foco - 1] ? 'fg' : 'fc'));
    cats.forEach((c, k) => { const n = FRUTAS.filter(x => x === c).length; h += K.t(70 + k * 100, 134, c, 's tm') + K.r(42 + k * 100, 142, 56, 34, 'fc', 8) + K.f(v[`n${k}`], K.t(70 + k * 100, 166, n, 'b ta')); });
    return h + K.f(v.t, K.t(170, 196, '8 + 3 + 6 = 17 loncheras', 'b to'));
  };
  const relativa = (v, K) => {
    const pc = [44, 26, 30], nom = ['perro', 'gato', 'ninguna'], abs = [22, 13, 15];
    let h = K.t(170, 18, 'mascota en 50 casas', 's tm') + nom.map((n, i) => K.t(72 + i * 98, 42, n, 's') + K.t(72 + i * 98, 64, abs[i], 'b')).join('');
    h += K.f(v.d, nom.map((n, i) => K.t(72 + i * 98, 88, `${abs[i]} ÷ 50`, 's tg') + K.t(72 + i * 98, 108, N(abs[i] / 50), 's tg')).join(''));
    h += K.f(v.b, cien(K, 124, pc, { rot: i => `${pc[i]} %` }));
    return h + K.f(v.s, K.t(170, 180, '44 % + 26 % + 30 % = 100 %', 'to'));
  };
  const goles = (v, K) => {
    const f = [2, 4, 3, 1], ac = [2, 6, 9, 10];
    let h = tabla(K, [60, 130, 190, 250, 308], 20, [['goles', 0, 1, 2, 3], ['partidos', ...f]], 26);
    h += K.l(36, 176, 330, 176, 'lm') + K.t(34, 66, 'acumulado', 's tm', 'start');
    ac.forEach((n, i) => { h += K.f(clip(v.k - i), K.r(106 + i * 60, 176 - n * 9, 48, n * 9, 'fa', 0) + K.t(130 + i * 60, 170 - n * 9, n, 'ta') + K.t(130 + i * 60, 192, `hasta ${i}`, 's tm')); });
    return h + K.f(v.s, K.t(60, 120, 'cada escalón', 's tg') + K.t(60, 138, 'suma el suyo', 's tg'));
  };

  xpLec('icf-ma-frecuencias-1', [
    ['Qué es una variable',
      xpMira('dibujo', 'Una **variable** es lo que se pregunta o se mide a cada persona y puede **cambiar** de una a otra.', { dib: variable, v: { a: 0, c: 0, n: 0 }, alto: 204 }, [
        ['Tenemos tres personas y a cada una le hacemos la misma pregunta.', { a: 1 }],
        ['El color de ojos cambia de una a otra: es una variable.', { c: 1 }],
        ['Su respuesta describe una cualidad: se llama variable cualitativa.', {}],
        ['La cantidad de primos también cambia, pero su respuesta es un número.', { n: 1 }],
        ['Cuando la respuesta es una cantidad, la variable es cuantitativa.', { c: 0.35 }],
      ], 'Cualitativa: la respuesta es una cualidad. Cuantitativa: la respuesta es una cantidad.'),
      xpHaz('fichas', 'Reparte cada variable según el tipo de respuesta que da.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'cualitativa' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'cuantitativa' }],
        fichas: ['color de pelo', 'hermanos', 'masa', 'deporte'], meta: [['color de pelo', 'deporte'], ['hermanos', 'masa']], alto: 112, pista: 'Pregúntate si la respuesta es una palabra que describe o un número que dice cuánto.' },
        'El color y el deporte son cualidades; los hermanos y la masa son cantidades.')],
    ['Contar: frecuencia absoluta',
      xpMira('dibujo', 'La **frecuencia absoluta** de una respuesta es **cuántas veces** aparece. Contemos las frutas de 17 loncheras.', { dib: absoluta, v: { f: 0, n0: 0, n1: 0, n2: 0, t: 0 }, alto: 204 }, [
        ['Cada ficha es la respuesta de una lonchera. Así sueltas cuesta verlas.', {}],
        ['Primero cuento solo los bananos: son 8.', { f: 1, n0: 1 }],
        ['Después solo las uvas: aparecen 3 veces.', { f: 2, n1: 1 }],
        ['Por último las guayabas: son 6.', { f: 3, n2: 1 }],
        ['Las tres frecuencias suman 17, el total de loncheras.', { f: 0, t: 1 }, '$8 + 3 + 6 = 17$'],
      ], 'Frecuencia absoluta: cuántas veces sale cada respuesta. Todas juntas suman el total.'),
      xpHaz('fichas', 'El clima de 7 días: sol, nube, sol, lluvia, sol, lluvia, sol. Pon cada frecuencia.', { slots: fila('sol', 'lluvia', 'nube'), fichas: ['4', '2', '1', '3', '7'], meta: ['4', '2', '1'], alto: 96, pista: 'Cuenta una palabra a la vez. Las tres cantidades deben sumar 7.' },
        'Sol 4, lluvia 2 y nube 1: suman 7 días.')],
    ['La parte del total: frecuencia relativa',
      xpMira('dibujo', 'La **frecuencia relativa** dice qué **parte del total** es cada respuesta: su cantidad dividida entre el total.', { dib: relativa, v: { d: 0, b: 0, s: 0 }, alto: 192 }, [
        ['En 50 casas: 22 tienen perro, 13 gato y 15 ninguna mascota.', {}],
        ['Divido cada cantidad entre 50, que es el total de casas.', { d: 1 }, '$22 \\div 50 = 0.44$'],
        ['0.44 es 44 de cada 100: se escribe 44 %.', { b: 1 }, '$0.44 = 44\\,\\%$'],
        ['Los pedazos llenan toda la barra, sin sobrar ni faltar.', { s: 1 }, '$44 + 26 + 30 = 100$'],
        ['Así se comparan partes aunque cambie la cantidad de casas.', { d: 0.4 }],
      ], 'Relativa = absoluta ÷ total. Juntas, las relativas suman 1, o sea 100 %.'),
      xpHaz('fichas', 'De 20 sillas de un bus, 17 van ocupadas. Pon esa frecuencia relativa de dos formas.', { slots: fila('decimal', 'porcentaje'), fichas: ['0.85', '85 %', '0.17', '17 %', '8.5'], meta: ['0.85', '85 %'], alto: 96, pista: 'Divide las ocupadas entre el total de sillas; luego piensa cuántas serían de cada 100.' },
        '$17 \\div 20 = 0.85$, que es el 85 %.')],
    ['Sumar hacia adelante: frecuencia acumulada',
      xpMira('dibujo', 'Cuando las respuestas tienen **orden**, la **frecuencia acumulada** suma todo lo que va hasta un valor.', { dib: goles, v: { k: 0, s: 0 }, alto: 200 }, [
        ['En 10 partidos se anotó cuántos goles marcó un equipo.', {}],
        ['Hasta 0 goles hay 2 partidos: es el primer acumulado.', { k: 1 }, '$2$'],
        ['Hasta 1 gol: los 2 anteriores y 4 más. Van 6.', { k: 2 }, '$2 + 4 = 6$'],
        ['Hasta 2 goles se suman otros 3, y hasta 3 se suma el último.', { k: 4 }, '$6 + 3 = 9, \\; 9 + 1 = 10$'],
        ['El último acumulado siempre es el total de datos.', { s: 1 }],
      ], 'Acumulada: la frecuencia de un valor más las de todos los anteriores.'),
      xpHaz('casillas', 'Faltas a clase: 0 faltas, 5 personas; 1 falta, 3; 2 faltas, 4. Acumula.', { filas: [{ tex: '$\\text{hasta 0 faltas}$', r: '5' }, { tex: '$\\text{hasta 1 falta}$', r: '8' }, { tex: '$\\text{hasta 2 faltas}$', r: '12' }], fichas: ['5', '8', '12', '3', '4', '9'], pista: 'Cada fila suma la suya a todo lo que ya llevabas.' },
        '$5$, luego $5 + 3 = 8$ y $8 + 4 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En 40 casas hay: ninguna bicicleta en 18, una en 14 y dos en 8. Completa.', { filas: [{ tex: '$\\text{hasta una bicicleta}$', r: '32' }, { tex: '$\\text{relativa de «dos»}$', r: '20 %' }, { tex: '$\\text{más de ninguna}$', r: '22' }], fichas: ['32', '20 %', '22', '14', '8 %', '40'], pista: 'Para la primera suma dos filas; para la segunda divide entre 40.' },
        '$18 + 14 = 32$; $8 \\div 40 = 20\\,\\%$; y $40 - 18 = 22$.')],
  ], 'Cuenta para la absoluta, divide entre el total para la relativa y ve sumando para la acumulada.');

  const encuesta = (v, K) => {
    let h = K.f(v.p, caja(K, 70, 6, 200, 28, '¿a qué hora cenas?', 'fa'));
    const R = ['7', '8', '7', '6', '8', '7', '9', '7'];
    for (let i = 0; i < 8; i++) h += K.f(clip(v.g - i), K.c(30 + i * 40, 62, 13, 'fc') + K.t(30 + i * 40, 67, 'ABCDEFGH'[i], 's'));
    for (let i = 0; i < 8; i++) h += K.f(clip(v.r - i), K.r(15 + i * 40, 90, 30, 28, 'fg', 6) + K.t(30 + i * 40, 109, R[i], 's'));
    h += K.f(v.d, K.t(170, 142, 'cada respuesta es un dato', 'tg'));
    h += K.f(v.n, K.t(170, 164, '8 personas: 8 datos', 'ta'));
    return h + K.f(v.t, K.t(170, 188, 'la tabla los ordenará', 's tm'));
  };
  const falta = (v, K) => {
    let h = tabla(K, [60, 170, 275], 22, [['equipo', 'cuántos', 'relativa'], ['rojo', v.a > 0.5 ? '18' : '?', '0.3'], ['azul', '15', v.b > 0.5 ? '0.25' : '?'], ['verde', v.c > 0.5 ? '27' : '?', v.d > 0.5 ? '0.45' : '?'], ['total', '60', '1']], 28,
      (r, c) => (r === 1 && c === 1 && v.a > 0.5 ? 'fg' : r === 2 && c === 2 && v.b > 0.5 ? 'fg' : r === 3 && ((c === 1 && v.c > 0.5) || (c === 2 && v.d > 0.5)) ? 'fo' : ''));
    return h + K.t(170, 176, v.a > 0.5 && v.b < 0.5 ? '0.3 · 60 = 18' : v.b > 0.5 && v.c < 0.5 ? '15 ÷ 60 = 0.25' : v.c > 0.5 && v.d < 0.5 ? '60 − 18 − 15 = 27' : v.d > 0.5 ? '27 ÷ 60 = 0.45' : 'faltan cuatro casillas', 'ta');
  };

  xpAmplia('icf-ma-frecuencias-1', {
    conecta: 'icf-ma-datos-3',
    desde: [
      ['Desde cero: preguntar y anotar',
        xpMira('dibujo', 'Para saber algo de un grupo se hace una **encuesta**: la misma pregunta a varias personas.', { dib: encuesta, v: { p: 0, g: 0, r: 0, d: 0, n: 0, t: 0 }, alto: 200 }, [
          ['Antes viste muestras. Ahora aprenderás a ordenar lo que responden.', { p: 1 }],
          ['La pregunta se hace igual a cada persona del grupo.', { g: 8 }],
          ['Cada respuesta que se anota se llama dato.', { r: 8, d: 1 }],
          ['Aquí preguntamos a 8 personas, así que tenemos 8 datos.', { n: 1 }],
          ['Sueltos no dicen mucho: hay que contarlos y ordenarlos.', { t: 1 }],
        ], 'Encuesta: la misma pregunta a varias personas. Cada respuesta anotada es un dato.'),
        xpHaz('casillas', 'Respuestas anotadas: pizza, sopa, sopa, arroz, sopa, pizza, sopa. Completa.', { filas: [{ tex: '$\\text{datos anotados}$', r: '7' }, { tex: '$\\text{comidas distintas}$', r: '3' }, { tex: '$\\text{veces que sale sopa}$', r: '4' }], fichas: ['7', '3', '4', '2', '1', '8'], pista: 'Cada palabra de la lista es un dato; las que se repiten cuentan una sola vez como comida.' },
          'Hay 7 datos, 3 comidas distintas y la sopa aparece 4 veces.')],
    ],
    despues: [
      ['Más difícil: completar lo que falta',
        xpMira('dibujo', 'En una tabla, **absoluta, relativa y total** se ayudan: con dos de ellas se halla la tercera.', { dib: falta, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 190 }, [
          ['En un torneo hay 60 jugadores de tres equipos y faltan datos.', {}],
          ['Rojo es 0.3 del total: multiplico 0.3 por 60.', { a: 1 }, '$0.3 \\cdot 60 = 18$'],
          ['De azul sé la cantidad: la divido entre el total.', { b: 1 }, '$15 \\div 60 = 0.25$'],
          ['Verde es lo que falta para completar los 60.', { c: 1 }, '$60 - 18 - 15 = 27$'],
          ['Y su relativa sale dividiendo otra vez entre 60.', { d: 1 }, '$27 \\div 60 = 0.45$'],
        ], 'Cantidad = relativa · total. Relativa = cantidad ÷ total. Y las cantidades suman el total.'),
        xpHaz('casillas', 'Son 40 boletas de tres colores. Completa.', { filas: [{ tex: '$\\text{amarillas: relativa 0.35}$', r: '14' }, { tex: '$\\text{18 blancas: relativa}$', r: '0.45' }, { tex: '$\\text{las demás, grises}$', r: '8' }], fichas: ['14', '0.45', '8', '35', '0.18', '22'], pista: 'Multiplica la relativa por 40, divide la cantidad entre 40 y resta del total.' },
          '$0.35 \\cdot 40 = 14$, $18 \\div 40 = 0.45$ y $40 - 14 - 18 = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un grupo de 50 personas, 16 prefieren el cine. ¿Cuál es la frecuencia relativa de «cine»?', { letras: ABCD, paras: [['16'], ['0.32'], ['0.16'], ['32']], figura: figCine }, [
        ['Piden la parte del total: 16 de 50 personas.', {}, '$16 \\div 50$'],
        ['La A es la frecuencia absoluta: solo cuenta.', { luz: [0], nota: { 0: 'absoluta' }, fig: 1 }],
        ['La C trata el 16 como si fuera de cada cien.', { luz: [2], nota: { 2: 'sin dividir' } }],
        ['La D confunde 0.32 con 32: una parte no pasa de 1.', { luz: [3], nota: { 3: 'es 32 %' } }],
        ['16 entre 50 da 0.32. La correcta es la B.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$16 \\div 50 = 0.32$'],
      ], 'Lee si piden cantidad, parte del total o suma hasta un valor.'),
      xpHaz('hoja', 'Edades de un equipo: 6 tienen 15 años, 10 tienen 16 y 4 tienen 17. ¿Qué porcentaje tiene 16 años o menos?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['50 %'], ['80 %'], ['16 %'], ['20 %']], figura: figEdades, pista: '«16 o menos» junta dos edades. Después compara con todo el equipo.' }, '$6 + 10 = 16$ de $20$: el 80 %.')],
    cierre: 'Variable, dato, frecuencia absoluta, relativa y acumulada: con esas cinco palabras se arma cualquier tabla.',
  });

  // =================================================================================================== 2 · histogramas y líneas
  const intervalos = (v, K) => {
    const X = n => 30 + (n - 150) * 1.4, y = 96;
    let h = K.l(20, y, 320, y, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(150 + i * 50), y - 6, X(150 + i * 50), y + 6, 'lm') + K.t(X(150 + i * 50), y + 24, 150 + i * 50, 's');
    h += [182, 215, 247, 228, 306, 262].map(n => K.f(v.d, K.c(X(n), y - 12, 4, 'fG'))).join('');
    for (let i = 0; i < 4; i++) h += K.f(clip(v.t - i), K.r(X(150 + i * 50) + 2, 56, 66, 16, i === 1 ? 'fg' : 'fa', 4));
    h += K.f(v.u, K.t(X(225), 42, '[200, 250)', 'tg'));
    h += K.f(v.a, K.c(X(200), y, 6, 'fo') + K.t(X(200), 150, '200 entra', 's to'));
    h += K.f(v.b, K.c(X(250), y, 6, 'fF') + K.t(X(250), 172, '250 no entra', 's tf'));
    return h + K.t(170, 20, 'masa de aguacates, en gramos', 's tm');
  };
  const aguacates = (v, K) => {
    const alt = [4, 9, 5, 2];
    let h = rayas(K, 40, 310, 160, 12, 10, 2) + histo(K, alt.map((n, i) => n * clip(v.k - i)), { x0: 48, w: 62, base: 160, u: 12, desde: 150, ancho: 50, cls: i => (Math.round(v.f) === i + 1 ? 'fg' : 'fa') });
    h += K.t(179, 198, 'gramos', 's tm') + K.f(v.n, K.t(200, 20, 'altura: cuántos aguacates', 's ta'));
    return h + K.f(v.p, K.t(200, 40, 'barras pegadas', 's tg'));
  };
  const EDADES = [9, 11, 12, 14, 15, 15, 16, 18, 21, 23, 24, 29];
  const anchos = (v, K) => {
    const diez = v.w > 0.5, w = diez ? 10 : 5, desde = diez ? 0 : 5, n = diez ? 3 : 5;
    const alt = Array.from({ length: n }, (_, i) => EDADES.filter(d => d >= desde + i * w && d < desde + (i + 1) * w).length);
    return chips(K, EDADES.map(String), 4, 12, 22) + K.f(v.b, rayas(K, 40, 312, 164, 14, 7, 1) + histo(K, alt, { x0: 46, w: 260 / n, base: 164, u: 14, desde, ancho: w, num: i => alt[i] })) +
      K.t(170, 205, diez ? 'ancho 10: pocas barras, altas' : v.b > 0.5 ? 'ancho 5: más barras, bajas' : 'edades de una clase de danza', 's ta');
  };
  const salon = (v, K) => {
    const T = [18, 21, 24, 27, 25, 22], X = i => 52 + i * 52, Y = n => 168 - (n - 15) * 10;
    let h = K.t(170, 14, 'temperatura del salón (°C)', 's tm') + K.l(30, 168, 330, 168, 'lm') + T.map((_, i) => K.t(X(i), 186, `${8 + 2 * i} h`, 's tm')).join('');
    h += linea(K, T, X, Y, { hasta: v.k, num: true });
    h += K.f(v.s, K.l(X(0), 192, X(3), 192, 'lo gr') + K.t(130, 207, 'sube', 's to'));
    return h + K.f(v.b, K.l(X(3), 192, X(5), 192, 'lf gr') + K.t(260, 207, 'baja', 's tf'));
  };

  xpLec('icf-ma-frecuencias-2', [
    ['Intervalos: agrupar medidas',
      xpMira('dibujo', 'Un **intervalo** es un tramo de números. Sirve para agrupar medidas que casi nunca se repiten.', { dib: intervalos, v: { d: 0, t: 0, u: 0, a: 0, b: 0 }, alto: 184 }, [
        ['Se midió la masa de varios aguacates y casi todas salen distintas.', { d: 1 }],
        ['Partimos la recta en tramos iguales, de 50 gramos cada uno.', { t: 4 }],
        ['El tramo de 200 a menos de 250 se escribe con dos signos distintos.', { u: 1 }, '$[200, 250)$'],
        ['El corchete dice que el 200 sí pertenece a ese tramo.', { a: 1 }],
        ['El paréntesis dice que el 250 no: ese abre el tramo siguiente.', { b: 1 }],
      ], '[200, 250) incluye el 200 y llega hasta antes del 250. Así cada dato cae en un solo tramo.'),
      xpHaz('casillas', '¿En cuál intervalo se anota cada masa?', { filas: [{ tex: '$275$', r: '[250, 300)' }, { tex: '$199$', r: '[150, 200)' }, { tex: '$300$', r: '[300, 350)' }], fichas: ['[150, 200)', '[250, 300)', '[300, 350)', '[200, 250)'], pista: 'Si el número es un borde, pertenece al intervalo donde aparece junto al corchete.' },
        '275 va en [250, 300), 199 cabe en [150, 200) y 300 abre [300, 350).')],
    ['El histograma',
      xpMira('dibujo', 'Un **histograma** dibuja una barra por intervalo. Con tramos iguales, la **altura** dice cuántos datos cayeron ahí.', { dib: aguacates, v: { k: 0, f: 0, n: 0, p: 0 }, alto: 206 }, [
        ['Contamos 20 aguacates por intervalo. El primero reúne 4.', { k: 1 }, '$4$'],
        ['El segundo intervalo es el más lleno, con 9.', { k: 2, f: 2 }, '$9$'],
        ['Los otros dos tienen 5 y 2 aguacates.', { k: 4, f: 0 }, '$5, \\; 2$'],
        ['La altura de cada barra se lee en el eje de la izquierda.', { n: 1 }, '$4 + 9 + 5 + 2 = 20$'],
        ['Van pegadas porque donde termina un tramo empieza el otro.', { p: 1 }],
      ], 'Histograma: intervalos seguidos, barras pegadas y la altura dice la frecuencia.'),
      xpHaz('dibujo', 'En [0, 3) hay 5 datos, en [3, 6) hay 8 y en [6, 9) hay 3. Sube las barras.', { dib: (v, K) => rayas(K, 40, 310, 160, 14, 9, 1) + histo(K, [v.a, v.b, v.c], { x0: 48, w: 86, base: 160, u: 14, ancho: 3 }), v: { a: 1, b: 1, c: 1 }, metas: { a: 5, b: 8, c: 3 }, alto: 200,
        manijas: ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 9, paso: 1, r: 11, en: v => [91 + i * 86, 160 - v[k] * 14], de: (x, y) => (160 - y) / 14 })), pista: 'Cada barra sube hasta la raya con el número de datos de su intervalo.' },
        'Las tres barras miden 5, 8 y 3.')],
    ['Cambiar el ancho',
      xpMira('dibujo', 'El **ancho** de un intervalo es su final menos su comienzo. Al cambiarlo cambia la **forma**.', { dib: anchos, v: { b: 0, w: 0 }, alto: 212 }, [
        ['Estas son las edades de 12 personas de una clase de danza.', {}],
        ['Con intervalos de 5 años salen cinco barras.', { b: 1 }, '$10 - 5 = 5$'],
        ['La barra más alta es la de 15 a menos de 20.', {}],
        ['Con ancho 10 quedan tres barras, y la del centro crece.', { w: 1 }],
        ['Son las mismas 12 personas: solo cambió cómo se agruparon.', { b: 0.99 }],
      ], 'Más ancho: menos barras y, por lo general, más llenas. Los datos y su total no cambian.'),
      xpHaz('casillas', 'Con los datos 2, 4, 11, 13, 14, 19, 27 y 28, cuenta cuántos caen en cada tramo.', { filas: [{ tex: '$[0, 10)$', r: '2' }, { tex: '$[10, 20)$', r: '4' }, { tex: '$[0, 20)$', r: '6' }], fichas: ['2', '4', '6', '3', '8', '5'], pista: 'El último tramo junta los dos primeros.' },
        'Hay 2 datos, luego 4, y juntos son 6.')],
    ['La gráfica de líneas',
      xpMira('dibujo', 'Una **gráfica de líneas** muestra cómo **cambia** una cantidad con el paso del tiempo.', { dib: salon, v: { k: 0, s: 0, b: 0 }, alto: 214 }, [
        ['Cada punto es una medida: a las 8 el salón marca 18 grados.', { k: 1 }],
        ['Cada dos horas se anota otra y se unen en orden.', { k: 4 }],
        ['Mientras la línea va hacia arriba, la temperatura sube.', { s: 1 }],
        ['Después de las 14 horas la línea desciende.', { k: 6, b: 1 }],
        ['La raya entre dos puntos orienta: ahí no se midió.', { s: 0.35, b: 0.35 }],
      ], 'Hacia la derecha pasa el tiempo; si la línea sube, la cantidad crece; si baja, disminuye.'),
      xpHaz('casillas', 'Una cantidad vale 12, 15, 15 y 11 en cuatro días. Di qué hace en cada paso.', { filas: [{ tex: '$\\text{del día 1 al 2}$', r: 'sube' }, { tex: '$\\text{del día 2 al 3}$', r: 'igual' }, { tex: '$\\text{del día 3 al 4}$', r: 'baja' }], fichas: ['sube', 'igual', 'baja', 'salta'], pista: 'Compara el número del comienzo de cada paso con el del final.' },
        'De 12 a 15 sube, de 15 a 15 se mantiene y de 15 a 11 baja.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un histograma muestra 7 encomiendas en [0, 4) kg, 11 en [4, 8) y 2 en [8, 12). Completa.', { filas: [{ tex: '$\\text{encomiendas en total}$', r: '20' }, { tex: '$\\text{de menos de 8 kg}$', r: '18' }, { tex: '$\\text{ancho de cada tramo}$', r: '4' }], fichas: ['20', '18', '4', '12', '8', '13'], pista: 'Suma alturas para contar. El ancho es la resta de dos bordes vecinos.' },
        '$7 + 11 + 2 = 20$, $7 + 11 = 18$ y $4 - 0 = 4$.')],
  ], 'Intervalos sin huecos ni repeticiones, barras pegadas para contar y líneas para seguir un cambio.');

  const medir = (v, K) => {
    let h = chips(K, ['182', '215', '247', '228', '306', '262'], 8, 6, 48);
    h += K.f(v.r, K.t(170, 54, 'seis medidas, ninguna repetida', 'ta'));
    const ord = ['182', '215', '228', '247', '262', '306'];
    h += K.f(v.o, chips(K, ord, 68, 6, 48, () => 'fa') + K.t(170, 108, 'ordenadas de menor a mayor', 's tm'));
    h += K.f(v.g, K.r(18, 124, 100, 34, 'fg', 8) + K.t(68, 146, '1 liviano', 's') + K.r(122, 124, 112, 34, 'fa', 8) + K.t(178, 146, '3 medianos', 's') + K.r(238, 124, 84, 34, 'ff', 8) + K.t(280, 146, '2 grandes', 's'));
    return h + K.f(v.t, K.t(170, 184, 'agrupar: contar por tramos', 'tg'));
  };
  const calla = (v, K) => {
    let h = rayas(K, 40, 300, 140, 14, 8, 2) + histo(K, [4, 6], { x0: 70, w: 100, base: 140, u: 14, num: i => [4, 6][i], cls: i => (v.s > 0.5 ? 'fo' : i === 1 && v.q > 0.5 ? 'ff' : 'fa') });
    h += K.f(v.s, K.t(170, 22, 'menos de 20: 4 + 6 = 10', 'to'));
    h += K.f(v.q, K.t(170, 186, '¿cuántos valen 15? no se sabe', 's tf'));
    return h + K.f(v.m, K.l(120, 140, 220, 140, 'lg gr') + K.t(170, 205, '¿de 5 a 15? tampoco', 's tg'));
  };

  xpAmplia('icf-ma-frecuencias-2', {
    conecta: 'icf-ma-frecuencias-1',
    desde: [
      ['Desde cero: medir y agrupar',
        xpMira('dibujo', 'Contaste respuestas repetidas. Al **medir**, casi todos los datos salen distintos.', { dib: medir, v: { r: 0, o: 0, g: 0, t: 0 }, alto: 196 }, [
          ['Pesamos seis aguacates en una balanza, en gramos.', {}],
          ['Ninguna medida se repite: contar cada una no ayuda.', { r: 1 }],
          ['Primero conviene ordenarlas de la menor a la mayor.', { o: 1 }],
          ['Luego se forman grupos de medidas parecidas.', { g: 1 }],
          ['Contar cuántas quedan en cada grupo sí muestra algo.', { t: 1 }],
        ], 'Cuando los datos son medidas variadas, se ordenan y se cuentan por grupos.'),
        xpHaz('casillas', 'Ordena en tu cabeza 41, 18, 33, 27 y 12, y completa.', { filas: [{ tex: '$\\text{el menor}$', r: '12' }, { tex: '$\\text{el mayor}$', r: '41' }, { tex: '$\\text{cuántos pasan de 20}$', r: '3' }], fichas: ['12', '41', '3', '18', '2', '33'], pista: 'Recorre la lista buscando primero el número más pequeño.' },
          'El menor es 12, el mayor 41, y pasan de 20 tres datos: 27, 33 y 41.')],
    ],
    despues: [
      ['Más difícil: lo que el histograma calla',
        xpMira('dibujo', 'Un histograma dice **cuántos** datos hay en cada tramo, pero no **cuánto vale** cada uno.', { dib: calla, v: { s: 0, q: 0, m: 0 }, alto: 214 }, [
          ['Hay 4 datos de 0 a menos de 10, y 6 de 10 a menos de 20.', {}],
          ['Sí se puede saber cuántos son menores que 20.', { s: 1 }, '$4 + 6 = 10$'],
          ['No se sabe cuántos valen exactamente 15.', { s: 0, q: 1 }],
          ['Tampoco cuántos hay de 5 a 15: esos números parten las barras.', { q: 0.4, m: 1 }],
          ['Solo se responde con certeza cuando se cortan en los bordes.', { s: 1 }],
        ], 'Con un histograma se suman tramos completos. Lo que pasa dentro de un tramo no se ve.'),
        xpHaz('fichas', 'Un histograma usa los tramos [0, 5) y [5, 10). Reparte las preguntas.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'se puede saber' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'no se sabe' }],
          fichas: ['menos de 5', 'justo 7', 'en total', 'más de 8'], meta: [['menos de 5', 'en total'], ['justo 7', 'más de 8']], alto: 112, pista: 'Mira si la pregunta usa un borde de los tramos o un número de la mitad.' },
          'Se sabe lo que usa tramos completos; el 7 y el 8 quedan dentro de un tramo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un histograma de edades muestra 9 personas en [10, 20), 15 en [20, 30) y 6 en [30, 40). ¿Cuántas tienen 20 o más?', { letras: ABCD, paras: [['15'], ['24'], ['21'], ['9']], figura: figHistoEdades }, [
        ['«20 o más» toma los tramos que empiezan en 20 o después.', { fig: 1 }],
        ['La A mira solo un tramo y olvida el último.', { luz: [0], nota: { 0: 'a medias' }, fig: 2 }],
        ['La B suma los dos primeros tramos.', { luz: [1], nota: { 1: '9 + 15' }, fig: 3 }],
        ['La D cuenta a quienes tienen menos de 20.', { luz: [3], nota: { 3: 'al revés' }, fig: 4 }],
        ['15 más 6 son 21. La correcta es la C.', { luz: [2], nota: { 2: 'correcta' }, fig: 5 }, '$15 + 6 = 21$'],
      ], 'Decide qué tramos cumplen la frase antes de sumar.'),
      xpHaz('hoja', 'Tiempos de carrera: 8 personas en [30, 40) min, 12 en [40, 50) y 5 en [50, 60). Toca cuántas tardan menos de 50.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['12'], ['17'], ['20'], ['25']], figura: figTiempos, pista: 'Junta todos los tramos que terminan en 50 o antes.' }, '$8 + 12 = 20$ personas.')],
    cierre: 'Corchete incluye, paréntesis no; el histograma cuenta por tramos y la línea muestra el cambio.',
  });

  // =================================================================================================== 3 · escoger y comparar gráficas
  const preguntas = (v, K) => {
    const q = Math.round(v.q);
    let h = '';
    if (q === 1) h = K.t(170, 20, '¿cómo creció la planta?', 'ta') + K.l(60, 160, 290, 160, 'lm') + linea(K, [4, 7, 12, 18, 21], i => 80 + i * 48, n => 160 - n * 5.4, {}) + K.t(170, 190, 'líneas: sigue un cambio', 'tg');
    if (q === 2) h = K.t(170, 20, '¿qué ruta lleva más gente?', 'ta') + K.l(50, 160, 300, 160, 'lm') + barras(K, [40, 65, 30], { base: 160, u: 1.8, nombres: ['ruta 1', 'ruta 2', 'ruta 3'], num: i => [40, 65, 30][i] }) + K.t(170, 197, 'barras: compara cantidades', 'tg');
    if (q === 3) h = K.t(170, 20, '¿qué parte del gasto va al aseo?', 'ta') + torta(K, 170, 96, 64, [20, 55, 25], { cls: ['fg', 'fa', 'ff'], rot: i => ['aseo', 'comida', 'otros'][i] }) + K.t(170, 190, 'circular: partes de un total', 'tg');
    if (q === 4) h = K.t(170, 20, '¿cómo se reparten los tiempos?', 'ta') + histo(K, [3, 8, 6, 2], { x0: 60, w: 55, base: 150, u: 13, desde: 20, ancho: 5 }) + K.t(170, 197, 'histograma: medidas por tramos', 'tg');
    return h || K.t(170, 100, 'primero, la pregunta', 'b ta') + K.r(70, 120, 200, 4, 'fa', 2);
  };
  const veredas = (v, K) => {
    let h = K.t(90, 20, 'vereda Alta', 's ta') + K.t(250, 20, 'vereda Baja', 's tg') + K.t(90, 40, '12 de 40 con huerta', 's') + K.t(250, 40, '9 de 15 con huerta', 's');
    h += K.l(30, 164, 310, 164, 'lm');
    const pc = v.p > 0.5;
    h += barras(K, [12 + 18 * clip(v.p), 9 + 51 * clip(v.p)], { base: 164, u: 1.6, x0: 90, paso: 160, w: 60, cls: i => (i ? 'fg' : 'fa'), num: i => (v.b > 0.5 ? (pc ? [`${12 + R(18 * v.p)} %`, `${9 + R(51 * v.p)} %`][i] : [12, 9][i]) : null) });
    return h + K.t(170, 186, pc ? 'en porcentaje: gana la Baja' : v.b > 0.5 ? 'en familias: gana la Alta' : 'dos veredas, distinto tamaño', 's ta');
  };
  const justo = (v, K) => {
    const mal = v.m > 0.5, et = mal ? [0, 50, 100, 200, 250] : [0, 50, 100, 150, 200];
    let h = K.l(80, 20, 80, 160);
    for (let k = 0; k < 5; k++) { const y = 160 - k * 34; h += K.l(76, y, 300, y, k ? 'ls' : 'lm') + K.f(v.e, K.t(60, y + 4, et[k], mal && k === 3 ? 'tf' : '')); }
    h += K.f(v.b, K.r(130, 160 - 68, 46, 68, 'fa', 0) + K.r(220, 160 - (mal ? 102 : 136), 46, mal ? 102 : 136, 'fg', 0) + K.t(153, 178, '100', 's') + K.t(243, 178, '200', 's'));
    return h + K.t(180, 198, mal ? 'un salto es más grande: engaña' : v.b > 0.5 ? 'doble dato, doble altura' : 'de raya a raya, siempre igual', mal ? 's tf' : 's ta');
  };
  const tiendas = (v, K) => {
    let h = K.t(20, 20, 'tienda 1: 40 ventas', 's', 'start') + K.f(v.a, cien(K, 28, [50, 30, 20], { rot: i => `${[50, 30, 20][i]} %` }));
    h += K.t(20, 90, 'tienda 2: 80 ventas', 's', 'start') + K.f(v.b, cien(K, 98, [20, 30, 50], { rot: i => `${[20, 30, 50][i]} %` }));
    h += K.f(v.l, ['efectivo', 'tarjeta', 'celular'].map((t, i) => K.r(30 + i * 104, 142, 12, 12, ['fa', 'fg', 'ff'][i], 3) + K.t(48 + i * 104, 152, t, 's', 'start')).join(''));
    return h + K.f(v.r, K.t(170, 182, 'celular: la mitad en la tienda 2', 's tf'));
  };

  xpLec('icf-ma-frecuencias-3', [
    ['Una pregunta, una gráfica',
      xpMira('dibujo', 'Antes de dibujar, mira **qué pregunta** se quiere responder. Cada gráfica sirve para algo.', { dib: preguntas, v: { q: 0 }, alto: 204 }, [
        ['No hay una gráfica mejor para todo: depende de la pregunta.', {}],
        ['Para ver cómo cambia algo en el tiempo, van las líneas.', { q: 1 }],
        ['Para comparar cantidades de varias categorías, las barras.', { q: 2 }],
        ['Para ver las partes de un total, la gráfica circular.', { q: 3 }],
        ['Para ver cómo se reparten medidas en tramos, el histograma.', { q: 4 }],
      ], 'Cambio: líneas. Comparación: barras. Partes de un todo: circular. Medidas por tramos: histograma.'),
      xpHaz('fichas', 'Pon la gráfica que responde mejor a cada pregunta.', { slots: [{ x: 90, y: 46, w: 120, et: 'bebé, mes a mes' }, { x: 250, y: 46, w: 120, et: 'estatura de 6 jugadores' }],
        fichas: ['líneas', 'barras', 'circular'], meta: ['líneas', 'barras'], alto: 96, pista: 'Una pregunta sigue un cambio y la otra compara cantidades.' },
        'El crecimiento va en líneas y la comparación de jugadores en barras.')],
    ['Grupos de distinto tamaño',
      xpMira('dibujo', 'Si dos grupos **no miden lo mismo**, las cantidades solas pueden confundir.', { dib: veredas, v: { b: 0, p: 0 }, alto: 194 }, [
        ['Comparamos cuántas familias tienen huerta en dos veredas.', {}],
        ['Contando familias, la Alta tiene más: 12 contra 9.', { b: 1 }],
        ['Pero en la Alta viven 40 familias y en la Baja solo 15.', {}],
        ['En porcentaje, la Alta llega a 30 % y la Baja a 60 %.', { p: 1 }, '$12 \\div 40 = 30\\,\\%, \\; 9 \\div 15 = 60\\,\\%$'],
        ['La parte con huerta es el doble en la vereda pequeña.', { b: 0.99 }],
      ], 'Para comparar la parte de cada grupo, divide cada cantidad entre su propio total.'),
      xpHaz('fichas', 'El equipo rojo ganó 7 de 10 juegos y el azul, 12 de 30. Pon cada porcentaje.', { slots: fila('rojo', 'azul'), fichas: ['70 %', '40 %', '7 %', '12 %', '58 %'], meta: ['70 %', '40 %'], alto: 96, pista: 'Cada equipo se divide entre los juegos que él mismo jugó.' },
        '$7 \\div 10 = 70\\,\\%$ y $12 \\div 30 = 40\\,\\%$.')],
    ['El eje debe ser justo',
      xpMira('dibujo', 'En el **eje**, de una raya a la siguiente se debe avanzar **siempre lo mismo**.', { dib: justo, v: { e: 0, b: 0, m: 0 }, alto: 206 }, [
        ['Las rayas están separadas por la misma distancia.', {}],
        ['Entonces sus números deben crecer con saltos iguales.', { e: 1 }, '$0, 50, 100, 150, 200$'],
        ['Así, un dato el doble de grande tiene una barra el doble de alta.', { b: 1 }],
        ['Si un salto vale más que los otros, las alturas engañan.', { m: 1 }, '$100 \\to 200$'],
        ['Con barras, además, el eje arranca en cero.', { m: 0 }],
      ], 'Rayas igual de separadas, saltos iguales; y en barras, el cero en la base.'),
      xpHaz('casillas', 'El eje dice 0, ?, 40, ? y 80, con rayas igual de separadas.', { filas: [{ tex: '$\\text{primer hueco}$', r: '20' }, { tex: '$\\text{segundo hueco}$', r: '60' }], fichas: ['20', '60', '10', '50', '30'], pista: 'De 0 a 40 hay dos saltos iguales.' },
        'Cada salto vale 20: 0, 20, 40, 60, 80.')],
    ['Barras apiladas',
      xpMira('dibujo', 'Una **barra del 100 %** por grupo apila sus partes y deja **comparar** grupos distintos.', { dib: tiendas, v: { a: 0, b: 0, l: 0, r: 0 }, alto: 192 }, [
        ['Dos tiendas anotaron cómo les pagan sus clientes.', {}],
        ['La primera barra reparte sus 40 ventas en tres pedazos.', { a: 1, l: 1 }],
        ['La segunda hace lo mismo con sus 80 ventas.', { b: 1 }],
        ['Las barras miden igual porque cada una es el 100 %.', {}],
        ['Se ve enseguida dónde pesa más el pago con celular.', { r: 1 }],
      ], 'En barras apiladas al 100 % se comparan partes; las cantidades se hallan con el total de cada grupo.'),
      xpHaz('dibujo', 'En una tienda, 30 % paga en efectivo y el resto con tarjeta. Mueve el corte.', { dib: (v, K) => K.t(170, 28, 'corte de la barra', 's tm') + cien(K, 60, [v.c, 100 - v.c], { rot: () => '' }) + K.t(20, 112, '0 %', 's tm', 'start') + K.t(170, 112, '50 %', 's tm') + K.t(320, 112, '100 %', 's tm', 'end'), v: { c: 70 }, metas: { c: 30 }, alto: 180,
        manijas: [{ k: 'c', min: 5, max: 95, paso: 5, et: 'efectivo (%)' }], pista: 'El primer pedazo de la barra es el de efectivo.' },
        'El corte queda en el 30 % y a la derecha queda el 70 % de tarjeta.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En el club A, 18 de 60 socios nadan; en el B, 12 de 25. Completa.', { filas: [{ tex: '$\\text{nadan en A}$', r: '30 %' }, { tex: '$\\text{nadan en B}$', r: '48 %' }, { tex: '$\\text{mayor parte}$', r: 'club B' }], fichas: ['30 %', '48 %', 'club B', 'club A', '18 %', '12 %'], pista: 'Divide cada cantidad entre los socios de su club.' },
        'A: $18 \\div 60 = 30\\,\\%$. B: $12 \\div 25 = 48\\,\\%$.')],
  ], 'Escoge según la pregunta, compara con porcentajes y no aceptes un eje con saltos desiguales.');

  const trio = (v, K) => {
    const d = [12, 6, 6], nom = ['arepa', 'jugo', 'café'], C = ['fa', 'fg', 'ff'];
    let h = K.t(170, 16, 'pedidos: arepa 12, jugo 6, café 6', 's');
    h += K.f(v.b, K.l(18, 150, 118, 150, 'lm') + barras(K, d, { base: 150, u: 7, x0: 36, paso: 32, w: 24, cls: i => C[i], num: i => d[i] }) + K.t(68, 172, 'barras', 's tm'));
    h += K.f(v.c, torta(K, 176, 104, 44, [50, 25, 25], {}) + K.t(176, 172, 'circular', 's tm'));
    h += K.f(v.l, K.l(236, 150, 326, 150, 'lm') + linea(K, [8, 11, 14], i => 248 + i * 33, n => 150 - n * 6, { num: false }) + K.t(281, 172, 'líneas: clientes', 's tm'));
    return h + K.f(v.n, nom.map((t, i) => K.r(60 + i * 86, 188, 12, 12, C[i], 3) + K.t(78 + i * 86, 198, t, 's', 'start')).join(''));
  };
  const sostiene = (v, K) => {
    let h = K.t(20, 18, 'colegio A: 30 personas', 's', 'start') + cien(K, 26, [50, 50], { cls: ['fa', 'fc'], rot: i => (i ? '' : '50 % usa bus') });
    h += K.t(20, 84, 'colegio B: 200 personas', 's', 'start') + cien(K, 92, [20, 80], { cls: ['fg', 'fc'], rot: i => (i ? '' : '20 %') });
    h += K.f(v.p, K.t(170, 144, 'la parte es mayor en A', 'ta'));
    h += K.f(v.n, K.t(94, 168, 'A: 15 personas', 's ta') + K.t(250, 168, 'B: 40 personas', 's tg'));
    return h + K.f(v.m, K.t(170, 192, 'pero las personas son más en B', 'tf'));
  };

  xpAmplia('icf-ma-frecuencias-3', {
    conecta: 'icf-ma-frecuencias-2',
    desde: [
      ['Desde cero: tres figuras',
        xpMira('dibujo', 'Hay **varias formas** de dibujar datos. Recordemos tres figuras.', { dib: trio, v: { b: 0, c: 0, l: 0, n: 0 }, alto: 206 }, [
          ['En una cafetería se anotaron los pedidos de una mañana.', {}],
          ['Las barras muestran cada cantidad con una altura.', { b: 1, n: 1 }],
          ['La circular reparte un círculo: la mitad es arepa.', { c: 1 }, '$12 \\div 24 = 50\\,\\%$'],
          ['Las líneas siguen otro dato: clientes a las 7, 8 y 9.', { l: 1 }],
          ['Cada figura deja ver con facilidad una cosa distinta.', { n: 0.99, l: 0.5 }],
        ], 'Barras: alturas. Circular: partes de un total. Líneas: medidas seguidas en el tiempo.'),
        xpHaz('casillas', '¿Qué figura es?', { filas: [{ tex: '$\\text{un círculo en sectores}$', r: 'circular' }, { tex: '$\\text{rectángulos separados}$', r: 'barras' }, { tex: '$\\text{puntos unidos en orden}$', r: 'líneas' }], fichas: ['circular', 'barras', 'líneas', 'tabla'], pista: 'Piensa en la forma que tiene cada dibujo.' },
          'Sectores: circular. Rectángulos: barras. Puntos unidos: líneas.')],
    ],
    despues: [
      ['Más difícil: qué sostiene la figura',
        xpMira('dibujo', 'Una figura en porcentajes habla de **partes**. Para hablar de **personas** hace falta cada total.', { dib: sostiene, v: { p: 0, n: 0, m: 0 }, alto: 202 }, [
          ['Dos colegios de distinto tamaño dicen qué parte usa bus.', {}],
          ['Con los porcentajes se ve que la parte es mayor en A.', { p: 1 }],
          ['Para contar personas se aplica el porcentaje a cada total.', { n: 1 }, '$0.5 \\cdot 30 = 15, \\; 0.2 \\cdot 200 = 40$'],
          ['En B hay más personas en bus, aunque su parte sea menor.', { m: 1 }],
          ['Antes de afirmar algo, pregúntate si habla de partes o de personas.', { p: 0.4 }],
        ], 'Un porcentaje mayor no significa más personas: depende del tamaño de cada grupo.'),
        xpHaz('casillas', 'En A, 40 % de 50 personas leen; en B, 10 % de 300.', { filas: [{ tex: '$\\text{leen en A}$', r: '20' }, { tex: '$\\text{leen en B}$', r: '30' }, { tex: '$\\text{mayor parte}$', r: 'A' }], fichas: ['20', '30', 'A', 'B', '40', '10'], pista: 'Saca cada porcentaje del total de su grupo.' },
          'A tiene 20 lectores y B tiene 30, pero la parte es mayor en A.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En la jornada A, 45 de 90 estudiantes van a un taller; en la B, 36 de 48. ¿Qué es cierto?', { letras: ABCD, paras: [['La parte es mayor en A'], ['La parte es mayor en B'], ['Las dos partes son iguales'], ['No se puede comparar']], figura: figJornadas }, [
        ['Antes de mirar las opciones, calculo las dos partes.', {}, '$45 \\div 90 = 50\\,\\%, \\; 36 \\div 48 = 75\\,\\%$'],
        ['La A se deja llevar porque 45 es más que 36.', { luz: [0], nota: { 0: 'miró cantidades' }, fig: 1 }],
        ['La C no hizo las divisiones.', { luz: [2], nota: { 2: '50 ≠ 75' }, fig: 2 }],
        ['La D olvida que con porcentajes sí se compara.', { luz: [3], nota: { 3: 'sí se puede' } }],
        ['75 % es mayor que 50 %: la correcta es la B.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula cada parte con su total y solo entonces compara.'),
      xpHaz('hoja', 'Se quiere mostrar qué parte del presupuesto de una fiesta va a cada gasto. Toca la figura más adecuada.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['Líneas'], ['Histograma'], ['Circular'], ['Un solo número']], pista: 'Los gastos son pedazos que juntos forman todo el presupuesto.' }, 'La circular muestra las partes de un total.')],
    cierre: 'La pregunta escoge la figura, el porcentaje permite comparar y el total convierte partes en personas.',
  });
}
;
//#archivo js/explora-icf-ma-2.js
// Preicfes · Matemáticas, mundo 2 «Proporciones y Porcentajes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Dos barras de puntos: a de un color y b de otro.
  const puntos = (v, K) => { const f = (n, y, cls) => Array.from({ length: Math.round(n) }, (_, i) => K.c(40 + (i % 10) * 28, y + Math.floor(i / 10) * 26, 10, cls)).join(''); return f(v.a, 44, 'fA') + f(v.b, 118, 'fG') + K.t(24, 22, `${Math.round(v.a)} ${v.ea || 'de jugo'}`, 's ta', 'start') + K.t(24, 96, `${Math.round(v.b)} ${v.eb || 'de agua'}`, 's tg', 'start'); };
  // Barra de total T partida en n partes; las primeras k en un color. `m` marca un valor.
  const barra = (v, K) => { const w = 300 / v.n; return Array.from({ length: v.n }, (_, i) => K.r(20 + i * w + 1, 60, w - 2, 42, i < v.k ? 'fA' : 'fa', 3)).join('') + K.f(v.u ?? 0, Array.from({ length: v.n }, (_, i) => K.t(20 + (i + 0.5) * w, 86, N(v.T / v.n), 's')).join('')) + K.t(170, 38, v.tit || '', 'tm') + K.t(170, 134, v.pie || '', 'ta'); };
  // Barra de precio: antes y ahora, a escala.
  const precio = (v, K) => [[v.a, 50, 'fa', 'antes'], [v.b, 110, 'fA', 'ahora']].map(([q, y, c, t]) => K.r(60, y, q * v.s, 36, c, 4) + K.t(54, y + 23, t, 's tm', 'end') + K.t(66 + q * v.s, y + 23, N(q), '', 'start')).join('') + K.t(170, 34, v.tit || '', 'ta');
  // Rectángulo a × b: el producto es el trabajo.
  const rect = (v, K) => { const u = 14; let h = K.r(60, 178 - v.b * u, v.a * u, v.b * u, 'fa', 2); for (let i = 1; i < v.a; i++) h += K.l(60 + i * u, 178 - v.b * u, 60 + i * u, 178, 'lr'); for (let j = 1; j < v.b; j++) h += K.l(60, 178 - j * u, 60 + v.a * u, 178 - j * u, 'lr'); return h + K.t(60 + v.a * u / 2, 196, `${N(v.a)} ${v.ea}`, 's') + K.t(52, 178 - v.b * u / 2 + 4, N(v.b), 's', 'end') + K.t(250, 30, v.tit || '', 'ta'); };
  // Camino con dos móviles.
  const via = (v, K) => K.l(30, 100, 310, 100, 'lm') + K.c(30 + v.x * 280, 100, 10, 'fA') + K.c(30 + v.y * 280, 100, 10, 'fG') + K.t(30, 130, v.i || '', 's tm', 'start') + K.t(310, 130, v.d || '', 's tm', 'end') + K.t(170, 50, v.tit || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Cada casilla es una máquina trabajando una hora: las filas son máquinas y las columnas, horas.
  const maquinas = (v, K) => {
    const X = j => 90 + 62 * j, Y = i => 34 + 36 * i, m = v.m, h = v.h, p = Math.round(v.p);
    let s = '';
    for (let i = 0; i < 4; i++) s += K.f(clip(m - i), K.t(82, Y(i) + 20, `máquina ${i + 1}`, 's tm', 'end'));
    for (let j = 0; j < 3; j++) s += K.f(clip(h - j), K.t(X(j) + 28, 24, `hora ${j + 1}`, 's tm'));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      let c = K.r(X(j), Y(i), 56, 30, v.c > 0.5 ? 'fa' : 'fc', 6);
      for (let k = 0; k < p; k++) c += K.c(X(j) + 12 + 8 * (k % 5), Y(i) + 10 + 10 * Math.floor(k / 5), 3, 'fG');
      s += K.f(clip(m - i) * clip(h - j), c);
    }
    s += K.f(v.p / 10, K.t(308, 58, '10', 'B tg') + K.t(308, 78, 'cada una', 's tm'));
    const dice = v.r > 0.5 ? ['8 · 10 = 80 piezas', 'to'] : m > 3 ? ['4 · 2 = 8 horas de máquina', 'ta'] : v.p > 5 ? ['60 ÷ 6 = 10 por casilla', 'tg'] : v.c > 0.5 ? ['2 · 3 = 6 horas de máquina', 'ta'] : ['entre todas: 60 piezas', ''];
    return K.f(v.t, s + K.t(170, 204, dice[0], `b ${dice[1]}`));
  };
  // Dos paquetes y lo que cuesta un solo gramo de cada uno.
  const paquetes = (v, K) => {
    const bolsa = (x, w, y, g) => `<path class="xf fa" d="M${x - w / 2} ${y + 10} L${x - w / 2 + 8} ${y} L${x + w / 2 - 8} ${y} L${x + w / 2} ${y + 10} L${x + w / 2} 94 L${x - w / 2} 94 Z"/>` + K.l(x - w / 2 + 8, y + 10, x + w / 2 - 8, y + 10, 'lm') + K.t(x, (y + 100) / 2 + 4, g, 'b ta');
    let h = K.f(v.s, bolsa(90, 92, 18, '500 g') + bolsa(250, 64, 44, '250 g') + VV.chip(90, 112, '$10 000', 'fc') + VV.chip(250, 112, '$6 000', 'fc'));
    h += K.f(v.q * (1 - clip(v.a / 5)), K.t(170, 70, '¿?', 'B tg') + K.t(170, 160, '¿cuál sale mejor?', 'tg'));
    const col = (x, val, tono, cls) => K.f(clip(val / 5), K.r(x - 24, 208 - val * 2.4, 48, val * 2.4, tono, 5) + K.t(x, 201 - val * 2.4, `$${Math.round(val)}`, `b ${cls}`));
    h += K.f(clip(v.a / 5), K.l(40, 208, 300, 208, 'lm') + K.t(170, 190, '1 gramo', 's tm')) + col(90, v.a, 'fa', 'ta') + col(250, v.b, 'fg', 'tg');
    return h + K.f(v.w, `<rect class="xl lo gr" x="38" y="12" width="104" height="204" rx="14"/>` + VV.chip(90, 232, 'más barato', 'fo'));
  };

  xpLec('icf-ma-proporcion-1', [
    ['Comparar dividiendo',
      xpMira('dibujo', 'Empecemos por la idea: una **razón** compara cuántas veces, no cuánto más.', { dib: puntos, v: { a: 2, b: 3 }, alto: 170 }, [
        ['Dos de jugo por tres de agua.', {}, '$2 : 3$'],
        ['Si duplico las dos, sabe igual.', { a: 4, b: 6 }, '$4 : 6 = 2 : 3$'],
        ['Si triplico, también: cada 2 sigue teniendo sus 3.', { a: 6, b: 9 }, '$6 : 9 = 2 : 3$'],
        ['Pero si a 2 y 3 les sumo uno a cada lado…', { a: 3, b: 4 }, '$3 : 4 \\ne 2 : 3$'],
        ['…ya no sabe igual: la razón se conserva multiplicando.', {}],
      ], 'Una razón se conserva al multiplicar o dividir las dos cantidades.'),
      xpHaz('dibujo', 'Mueve el jugo hasta que sepa igual que $3 : 2$, con 8 de agua.', { dib: puntos, v: { a: 4, b: 8 }, metas: { a: 12 }, alto: 236, manijas: [{ k: 'a', min: 1, max: 20, paso: 1, et: 'de jugo' }], lee: v => `$${v.a} : 8$`, dice: v => `Por cada 2 de agua hay ${N(v.a / 4)} de jugo.` }, 'El agua es 4 veces 2; el jugo, 4 veces 3: 12.')],
    ['Partes iguales',
      xpMira('dibujo', 'Segunda idea: para repartir se cuentan **partes iguales**.', { dib: barra, v: { n: 8, k: 3, T: 56, u: 0, tit: 'repartir 56 en razón 3 : 5', pie: '' }, alto: 150 }, [
        ['Cincuenta y seis en razón 3 a 5.', {}],
        ['Son 8 partes iguales: 3 de uno y 5 del otro.', { pie: '3 + 5 = 8 partes' }],
        ['Cada parte vale 7.', { u: 1, pie: '56 ÷ 8 = 7' }, '$56 \\div 8 = 7$'],
        ['Tres partes son 21.', { pie: '3 · 7 = 21' }, '$3 \\cdot 7 = 21$'],
        ['Cinco partes son 35; juntas dan 56.', { pie: '5 · 7 = 35' }, '$21 + 35 = 56$'],
      ], 'Suma la razón, divide el total y multiplica por cada número.'),
      xpHaz('fichas', 'Reparte 60 en razón 1 : 4. Pon lo que vale una parte y las dos cantidades.', { slots: [{ x: 66, y: 46, w: 80, et: 'una parte' }, { x: 170, y: 46, w: 80, et: 'la menor' }, { x: 274, y: 46, w: 80, et: 'la mayor' }], fichas: ['12', '12', '48', '15', '45', '30'], meta: ['12', '12', '48'], alto: 96, pista: 'Son 5 partes iguales, no 4.' }, '$60 \\div 5 = 12$; una parte es 12 y cuatro, 48.')],
    ['La escala',
      xpMira('dibujo', 'Tercera idea: una **escala** dice cuánto agranda el mapa.', { dib: barra, v: { n: 4, k: 4, T: 4, u: 0, tit: 'escala 1 : 30 000', pie: '4 cm en el mapa' }, alto: 150 }, [
        ['Cada centímetro del mapa vale 30 000 de verdad.', {}],
        ['Treinta mil centímetros son 300 metros.', { pie: '1 cm → 300 m' }, '$30\\,000 \\div 100 = 300$'],
        ['Cuatro centímetros son 1 200 metros.', { pie: '4 cm → 1 200 m' }, '$4 \\cdot 300 = 1\\,200$'],
        ['Es decir, 1.2 kilómetros.', { pie: '1.2 km' }, '$1\\,200 \\div 1\\,000 = 1.2$'],
        ['Al revés, de la realidad al mapa, se divide.', { pie: '' }],
      ], 'Del mapa a la realidad se multiplica; de la realidad al mapa, se divide.'),
      xpHaz('fichas', 'Plano 1 : 50. Pon cuánto mide de verdad una mesa de 3 cm.', { slots: [{ x: 110, y: 46, w: 90, et: 'en cm' }, { x: 230, y: 46, w: 90, et: 'en m' }], fichas: ['150', '1.5', '53', '15', '0.15'], meta: ['150', '1.5'], alto: 96, pista: 'Multiplica por 50 y después divide entre 100.' }, '$3 \\cdot 50 = 150$ cm, que son 1.5 m.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Verde y blanco van en razón 2 : 7. Hay 21 de blanco. Pon el verde y el total.', { slots: [{ x: 110, y: 46, w: 90, et: 'verde' }, { x: 230, y: 46, w: 90, et: 'total' }], fichas: ['6', '27', '16', '37', '9'], meta: ['6', '27'], alto: 96, pista: '21 son 7 partes: halla cuánto vale una.' }, 'Cada parte vale 3: verde 6, total $9 \\cdot 3 = 27$.')],
  ], 'Razón: multiplica. Reparto: partes iguales. Escala: cuánto vale un centímetro.');

  xpLec('icf-ma-proporcion-2', [
    ['De cada cien',
      xpMira('dibujo', 'Empecemos por la idea: un **porcentaje** se arma con decenas.', { dib: barra, v: { n: 10, k: 0, T: 60, u: 0, tit: 'el 35 % de 60', pie: '' }, alto: 150 }, [
        ['La barra entera son 60, el 100 %.', {}],
        ['Partida en diez, cada parte es el 10 %: 6.', { u: 1, pie: '10 % = 6' }, '$60 \\div 10 = 6$'],
        ['Tres partes son el 30 %: 18.', { k: 3, pie: '30 % = 18' }, '$3 \\cdot 6 = 18$'],
        ['El 5 % es media parte: 3.', { pie: '5 % = 3' }, '$6 \\div 2 = 3$'],
        ['Juntas, el 35 % es 21.', { pie: '35 % = 21' }, '$18 + 3 = 21$'],
      ], 'Halla el 10 % y arma con él cualquier porcentaje.'),
      xpHaz('dibujo', 'Pinta las partes que forman el 70 % de 90.', { dib: (v, K) => barra({ n: 10, k: v.k, T: 90, u: 1, tit: '', pie: `${v.k * 9}` }, K), v: { k: 2 }, metas: { k: 7 }, alto: 200, manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'partes' }], lee: v => `$${v.k * 10}\\,\\% = ${v.k * 9}$`, dice: () => 'Cada parte es el 10 %.' }, 'Siete partes de 9 son 63.')],
    ['Del pedazo al total',
      xpMira('dibujo', 'Segunda idea: si conoces la **parte**, puedes hallar el todo.', { dib: barra, v: { n: 5, k: 1, T: 70, u: 0, tit: '14 son el 20 %', pie: '' }, alto: 150 }, [
        ['Catorce personas son el 20 % de un grupo.', {}],
        ['El 20 % es una de cinco partes iguales.', { pie: '20 % = una de cinco' }],
        ['Si una vale 14, las cinco valen 70.', { u: 1, k: 5, pie: '5 · 14 = 70' }, '$5 \\cdot 14 = 70$'],
        ['También: 14 dividido entre 0.20.', {}, '$14 \\div 0.2 = 70$'],
        ['Sacarle el 20 % a 14 sería ir al revés.', { k: 1 }],
      ], 'Parte ÷ porcentaje (en decimal) = total.'),
      xpHaz('fichas', 'Nueve son el 30 %. Pon cuánto es el 10 % y el total.', { slots: [{ x: 110, y: 46, w: 90, et: 'el 10 %' }, { x: 230, y: 46, w: 90, et: 'el total' }], fichas: ['3', '30', '2.7', '27', '39'], meta: ['3', '30'], alto: 96, pista: 'El 30 % son tres veces el 10 %.' }, 'El 10 % es 3 y el total, 30.')],
    ['Los cambios multiplican',
      xpMira('dibujo', 'Tercera idea: cada cambio es un **factor** y los factores se multiplican.', { dib: precio, v: { a: 100, b: 100, s: 1.5, tit: '' }, alto: 160 }, [
        ['Empecemos con algo que vale 100.', {}],
        ['Sube 20 %: se multiplica por 1.20.', { b: 120, tit: '× 1.20' }, '$100 \\cdot 1.2 = 120$'],
        ['Ahora baja 20 %: se multiplica por 0.80.', { a: 120, b: 96, tit: '× 0.80' }, '$120 \\cdot 0.8 = 96$'],
        ['No volvió a 100: el segundo 20 % es de 120.', { a: 100, b: 96, tit: '−4 %' }],
        ['Para deshacer un cambio se divide entre su factor.', { tit: '' }, '$120 \\div 1.2 = 100$'],
      ], 'Subir p %: por 1 + p. Bajar p %: por 1 − p. Para volver, divide.'),
      xpHaz('dibujo', 'Un precio de 80 **baja 25 %**. Lleva la barra de ahora.', { dib: (v, K) => precio({ a: 80, b: v.b, s: 2.4 }, K), v: { b: 80 }, metas: { b: 60 }, alto: 200, manijas: [{ k: 'b', min: 20, max: 100, paso: 5, et: 'ahora' }], lee: v => `$${v.b} \\div 80 = ${N(v.b / 80)}$`, dice: v => (v.b < 80 ? `Bajó ${80 - v.b} de 80.` : 'Todavía no baja.') }, '$80 \\cdot 0.75 = 60$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un artículo de 200 sube 10 % y luego baja 50 %. Pon los dos valores.', { slots: [{ x: 110, y: 46, w: 90, et: 'después de subir' }, { x: 230, y: 46, w: 90, et: 'al final' }], fichas: ['220', '110', '120', '210', '100'], meta: ['220', '110'], alto: 96, pista: 'El 50 % se quita del precio ya subido.' }, '$200 \\cdot 1.1 = 220$ y $220 \\cdot 0.5 = 110$.')],
  ], 'Decenas para armar, división para volver y factores para los cambios.');

  xpLec('icf-ma-proporcion-3', [
    ['Crecen juntas',
      xpMira('dibujo', 'Empecemos por la idea: en una **directa** lo que vale uno no cambia.', { dib: puntos, v: { a: 2, b: 6, ea: 'kilos', eb: 'mil pesos' }, alto: 190 }, [
        ['Dos kilos cuestan 6 mil.', {}],
        ['Un kilo vale 3 mil.', { a: 1, b: 3 }, '$6 \\div 2 = 3$'],
        ['Cuatro kilos: cuatro veces 3.', { a: 4, b: 12 }, '$4 \\cdot 3 = 12$'],
        ['Se duplicaron los kilos y se duplicó el precio.', { a: 5, b: 15 }],
        ['El cociente siempre es 3: directa.', {}, '$15 \\div 5 = 3$'],
      ], 'Directa: el cociente no cambia. Halla lo que vale uno.'),
      xpHaz('fichas', '3 boletas cuestan 24 mil. Pon lo que vale una y lo que valen 7.', { slots: [{ x: 110, y: 46, w: 90, et: 'una' }, { x: 230, y: 46, w: 90, et: 'siete' }], fichas: ['8', '56', '28', '21', '72'], meta: ['8', '56'], alto: 96, pista: 'Divide para hallar una y multiplica por 7.' }, '$24 \\div 3 = 8$ y $7 \\cdot 8 = 56$.')],
    ['Una sube y la otra baja',
      xpMira('dibujo', 'Segunda idea: en una **inversa** el producto no cambia.', { dib: rect, v: { a: 4, b: 6, ea: 'obreros', tit: '24 cuadros' }, alto: 205 }, [
        ['Cuatro obreros tardan seis días.', {}, '$4 \\cdot 6 = 24$'],
        ['Cada cuadro es el trabajo de uno en un día: 24.', {}],
        ['Con ocho obreros, el mismo trabajo queda más bajo.', { a: 8, b: 3 }, '$24 \\div 8 = 3$'],
        ['Con tres, más alto: ocho días.', { a: 3, b: 8 }, '$24 \\div 3 = 8$'],
        ['El área es la misma; por eso se multiplica y se divide.', {}],
      ], 'Inversa: el producto no cambia. Más obreros, menos días.'),
      xpHaz('dibujo', '6 obreros tardan 4 días. Mueve los días hasta que **3** obreros hagan el mismo trabajo.', { dib: (v, K) => rect({ a: 3, b: v.b, ea: 'obreros', tit: `${3 * v.b} cuadros` }, K), v: { b: 3 }, metas: { b: 8 }, alto: 260, manijas: [{ k: 'b', min: 1, max: 11, paso: 1, et: 'días' }], lee: v => `$3 \\cdot ${v.b} = ${3 * v.b}$`, dice: () => 'Deben quedar 24 cuadros.' }, '$24 \\div 3 = 8$ días.')],
    ['Lo que hace uno en una hora',
      xpMira('dibujo', 'Tercera idea: con tres cantidades, baja a **una máquina en una hora**.', { dib: maquinas, v: { t: 0, c: 0, p: 0, m: 2, h: 3, r: 0 }, alto: 216 }, [
        ['Dos máquinas en tres horas hacen 60 piezas.', { t: 1 }],
        ['Son 2 por 3: seis horas de máquina.', { c: 1 }, '$2 \\cdot 3 = 6$'],
        ['Cada hora de máquina da 10 piezas.', { p: 10 }, '$60 \\div 6 = 10$'],
        ['Cuatro máquinas en dos horas: ocho horas de máquina.', { m: 4, h: 2 }, '$4 \\cdot 2 = 8$'],
        ['A diez por hora, hacen 80 piezas.', { r: 1 }, '$8 \\cdot 10 = 80$'],
      ], 'Halla lo que hace una en una hora y multiplica por lo que tengas.'),
      xpHaz('fichas', '5 vacas en 2 días dan 100 litros. Pon lo de una vaca en un día y lo de 3 vacas en 4 días.', { slots: [{ x: 110, y: 46, w: 90, et: 'una, un día' }, { x: 230, y: 46, w: 90, et: '3 vacas, 4 días' }], fichas: ['10', '120', '20', '60', '40'], meta: ['10', '120'], alto: 96, pista: '100 litros entre 10 vacas·día.' }, '$100 \\div 10 = 10$ y $3 \\cdot 4 \\cdot 10 = 120$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '10 personas tienen agua para 9 días. Si son 15, pon las raciones y los días.', { slots: [{ x: 110, y: 46, w: 90, et: 'raciones' }, { x: 230, y: 46, w: 90, et: 'días' }], fichas: ['90', '6', '13.5', '150', '4'], meta: ['90', '6'], alto: 96, pista: 'Con más personas debe durar menos.' }, '$10 \\cdot 9 = 90$ y $90 \\div 15 = 6$.')],
  ], 'Directa: lo que vale uno. Inversa: el total que no cambia.');

  xpLec('icf-ma-proporcion-4', [
    ['Algo por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: una **tasa** es tanto por cada unidad.', { dib: paquetes, v: { s: 0, q: 0, a: 0, b: 0, w: 0 }, alto: 246 }, [
        ['500 gramos cuestan 10 000 y 250 cuestan 6 000.', { s: 1 }],
        ['El pequeño es más barato… ¿o no?', { q: 1 }],
        ['El grande sale a 20 pesos por gramo.', { a: 20 }, '$10\\,000 \\div 500 = 20$'],
        ['El pequeño, a 24.', { b: 24 }, '$6\\,000 \\div 250 = 24$'],
        ['Se compara lo que vale una unidad.', { w: 1 }],
      ], 'Para comparar, halla cuánto corresponde a una sola unidad.'),
      xpHaz('fichas', '40 dólares son 160 000 pesos. Pon cuánto vale un dólar y cuántos pesos son 15.', { slots: [{ x: 110, y: 46, w: 90, et: 'un dólar' }, { x: 230, y: 46, w: 90, et: '15 dólares' }], fichas: ['4 000', '60 000', '400', '6 000', '160 015'], meta: ['4 000', '60 000'], alto: 96, pista: 'Divide 160 000 entre 40.' }, '$160\\,000 \\div 40 = 4\\,000$ y $15 \\cdot 4\\,000 = 60\\,000$.')],
    ['Distancia, velocidad y tiempo',
      xpMira('dibujo', 'Segunda idea: la **velocidad** es kilómetros por cada hora.', { dib: via, v: { x: 0, y: 0, i: 'salida', d: '120 km', tit: '' }, alto: 150 }, [
        ['Un carro va a 60 kilómetros por hora.', { tit: '60 km/h' }],
        ['En una hora avanza 60: la mitad del camino.', { x: 0.5, tit: '1 h → 60 km' }],
        ['En dos horas, 120.', { x: 1, tit: '2 h → 120 km' }, '$60 \\cdot 2 = 120$'],
        ['Media hora es 0.5 de hora, no 0.30.', { x: 0.25, tit: '0.5 h → 30 km' }, '$60 \\cdot 0.5 = 30$'],
        ['Para el tiempo se divide: distancia entre velocidad.', {}, '$90 \\div 60 = 1.5$'],
      ], 'd = v · t; los minutos se pasan a fracción de hora.'),
      xpHaz('fichas', 'Un bus recorre 100 km a 80 km/h. Pon el tiempo en horas y los minutos de más.', { slots: [{ x: 110, y: 46, w: 90, et: 'horas' }, { x: 230, y: 46, w: 90, et: 'minutos de más' }], fichas: ['1.25', '15', '25', '0.8', '20'], meta: ['1.25', '15'], alto: 96, pista: 'La cuarta parte de una hora no son 25 minutos.' }, '$100 \\div 80 = 1.25$: una hora y 15 minutos.')],
    ['Juntos o detrás',
      xpMira('dibujo', 'Tercera idea: de frente las velocidades **se suman**; detrás, **se restan**.', { dib: via, v: { x: 0, y: 1, i: '50 km/h', d: '30 km/h', tit: '160 km los separan' }, alto: 150 }, [
        ['Dos carros salen uno hacia el otro.', {}],
        ['En una hora se acercan 80 kilómetros.', { x: 0.3125, y: 0.8125, tit: 'quedan 80 km' }, '$50 + 30 = 80$'],
        ['En dos horas se encuentran.', { x: 0.625, y: 0.625, tit: '160 ÷ 80 = 2 h' }, '$160 \\div 80 = 2$'],
        ['Si uno persigue al otro, solo cuenta la diferencia.', { x: 0, y: 0.25, i: '50 km/h', d: 'el otro va a 30 km/h', tit: '40 km de ventaja' }],
        ['Cada hora descuenta 20: lo alcanza en dos.', { x: 0.625, y: 0.625, tit: '40 ÷ 20 = 2 h' }, '$40 \\div 20 = 2$'],
      ], 'De frente: distancia ÷ suma. Detrás: ventaja ÷ diferencia.'),
      xpHaz('fichas', 'Uno va a 40 y otro lo sigue a 65; la ventaja es 75 km. Pon cuánto descuenta por hora y en cuántas lo alcanza.', { slots: [{ x: 110, y: 46, w: 90, et: 'por hora' }, { x: 230, y: 46, w: 90, et: 'horas' }], fichas: ['25', '3', '105', '2', '5'], meta: ['25', '3'], alto: 96, pista: 'Van en el mismo sentido: resta las velocidades.' }, '$65 - 40 = 25$ y $75 \\div 25 = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Ida: 60 km a 20 km/h. Vuelta: 60 km a 60 km/h. Pon las horas en total y la velocidad media.', { slots: [{ x: 110, y: 46, w: 90, et: 'horas' }, { x: 230, y: 46, w: 90, et: 'media (km/h)' }], fichas: ['4', '30', '40', '3', '80'], meta: ['4', '30'], alto: 96, pista: 'Son 120 km; no promedies 20 y 60.' }, '$3 + 1 = 4$ horas y $120 \\div 4 = 30$ km/h.')],
  ], 'Una unidad para comparar, d = v · t y suma o resta según el sentido.');
}
;
//#archivo js/explora-icf-ma-2-pasos.js
// Preicfes · Matemáticas, mundo 2 «Proporciones y Porcentajes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde
// comparar restando o dividiendo, las unidades de medida, el porcentaje como razón con 100, lo que vale uno y las horas en
// decimales, hasta las trampas que más salen (parte frente a total, porcentaje de un porcentaje, directa o inversa, unidades).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos filas de puntos: a de un color, b de otro.
  const filas = (v, K) => {
    const f = (n, y, cls) => Array.from({ length: Math.round(n) }, (_, i) => K.c(40 + (i % 12) * 23, y + Math.floor(i / 12) * 22, 9, cls)).join('');
    return f(v.a, 46, 'fA') + f(v.b, 118, 'fG') + K.t(24, 24, `${Math.round(v.a)} ${v.ea}`, 's ta', 'start') + K.t(24, 96, `${Math.round(v.b)} ${v.eb}`, 's tg', 'start') + K.t(316, 24, v.t || '', 's tm', 'end');
  };
  // Cuadrícula de 100.
  const cien = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(96 + (i % 10) * 14, 8 + Math.floor(i / 10) * 14, 12, 12, i < Math.round(v.k) ? 'fA' : 'fc', 2);
    return h + K.t(252, 74, `${Math.round(v.k)} %`, 'b ta', 'start') + K.t(252, 96, v.t || '', 's tm', 'start');
  };
  // Reloj: el minutero en m minutos y la parte de la hora pintada.
  const reloj = (v, K) => {
    const g = 90 - v.m * 6, [x, y] = K.at(150, 92, 64, g);
    let h = K.c(150, 92, 74, 'fc') + (v.m >= 60 ? K.c(150, 92, 70, 'fa') : K.sec(150, 92, 70, g, 90, 'fa'));
    for (let k = 0; k < 12; k++) { const [a, b] = K.at(150, 92, 66, 90 - k * 30), [c, d] = K.at(150, 92, 74, 90 - k * 30); h += K.l(a, b, c, d, 'lm'); }
    return h + K.l(150, 92, x, y, 'la gr') + K.c(150, 92, 4, 'fk') + K.t(246, 80, `${Math.round(v.m)} min`, 'b', 'start') + K.t(246, 104, `${String(Math.round(v.m / 60 * 100) / 100)} h`, 'ta', 'start');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // La escalera de las unidades: un metro en centímetros, un kilómetro en metros y el kilómetro en centímetros.
  const unidades = (v, K) => {
    let regla = K.r(30, 30, 280, 18, 'fc', 4), via = K.r(30, 90, 280, 16, 'fc', 4) + K.l(34, 98, 306, 98, 'lg d');
    for (let i = 1; i < 100; i++) regla += K.l(30 + 2.8 * i, 48, 30 + 2.8 * i, i % 10 ? 43 : 36, 'lm');
    for (let i = 1; i < 10; i++) via += K.l(30 + 28 * i, 90, 30 + 28 * i, 106, 'lm');
    let h = K.f(v.i, K.t(30, 22, '1 m', 'ta', 'start') + K.r(30, 30, 280, 18, 'fa', 4) + K.t(30, 80, '1 km', 'tg', 'start') + K.r(30, 90, 280, 16, 'fg', 4));
    h += K.f(v.a, regla + K.t(310, 22, '100 cm', 'b ta', 'end'));
    h += K.f(v.b, via + K.t(310, 80, '1 000 m', 'b tg', 'end') + VV.carro(mez(44, 236, v.b), 90, { w: 26, tono: 'ff', rueda: v.b * 720 }));
    h += K.f(v.c, K.t(170, 131, '1 km = 1 000 · 100 cm', 'tm') + K.t(170, 164, '100 000 cm', 'B ta'));
    return h + K.f(v.d, VV.chip(52, 198, 'km', 'fg') + VV.chip(170, 198, 'm', 'fa') + VV.chip(288, 198, 'cm', 'fa') + VV.flecha(80, 198, 144, 198, 'lg', { fluye: true }) + VV.flecha(196, 198, 260, 198, 'lg', { fluye: true }) +
      K.t(112, 188, '× 1 000', 's tg') + K.t(228, 188, '× 100', 's tg') + K.t(170, 232, 'de regreso se divide', 's tm'));
  };
  // 200 personas: la mitad usa transporte público y, de esa mitad, 30 van en metro.
  const metro30 = (v, K) => {
    let h = '';
    for (let c = 0; c < 20; c++) for (let f = 0; f < 10; f++) {
      const pub = c < 10 && c < v.p * 10, met = c < 10 && f < v.m * 3;
      h += K.c(44 + 13 * c + (c > 9 ? 8 : 0), 20 + 13 * f, 4.5, met ? 'fG' : pub ? 'fA' : 'fc');
    }
    h += K.f(v.p, K.l(171, 12, 171, 144, 'lm d') + K.t(104, 166, 'público: 100', 'ta')) + K.f(v.m, K.t(104, 186, 'metro: 30', 'tg'));
    h += K.f(v.t, `<rect class="xl lg d gr" x="34" y="10" width="274" height="137" rx="10"/>`) + K.f(v.t * (1 - 2 * v.at), K.t(170, 208, '30 de 200 = 15 %', 'b tg'));
    h += K.f(2 * v.at - 1, K.t(170, 208, '0.5 · 0.3 = 0.15', 'b tg'));
    return K.f(v.g, h) + K.f(v.x, K.t(170, 230, '50 % + 30 % no sirve', 'tf') + K.l(104, 226, 188, 226, 'lf'));
  };
  // Panes en fila: con lo que vale uno sale cualquier cantidad.
  const panes = (v, K) => {
    const n = v.n, N = Math.round(n), plata = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 30 + 40 * i;
      h += K.f(clip(n - i), `<ellipse class="xf fg" cx="${x}" cy="52" rx="17" ry="13"/>` + K.l(x - 8, 46, x - 3, 56, 'lg') + K.l(x + 2, 46, x + 7, 56, 'lg') + K.f(v.u, K.t(x, 86, '400', 's ta')));
    }
    h += K.f(clip(n), K.pl([[14, 96], [14, 104], [30 + 40 * Math.max(0, n - 1) + 16, 104], [30 + 40 * Math.max(0, n - 1) + 16, 96]], 'lm') + K.f(v.t, K.t(170, 128, `${N} panes: ${plata(N * 400)} pesos`, 'b')));
    h += K.f(v.u * (1 - 2 * v.c) * (1 - 2 * v.e), K.t(170, 160, 'uno solo: 400', 'ta'));
    h += K.f(2 * v.c - 1, K.t(170, 160, 'comprobación: 5 · 400 = 2 000', 'to'));
    return h + K.f(2 * v.e - 1, `<ellipse class="xl lf gr" cx="30" cy="82" rx="19" ry="12"/>` + K.t(170, 160, 'ojo: 400 es solo un pan', 'tf') + K.t(170, 184, 'falta multiplicar por 8', 's tf'));
  };
  // Cuatro situaciones: se duplica la primera barra y se mira qué hace la segunda.
  const dobles = (v, K) => {
    const casos = [['tela', 'precio', 2, v.a, 'directa', 'fa'], ['grifos abiertos', 'tiempo', 0.5, v.b, 'inversa', 'ff'], ['velocidad', 'tiempo', 0.5, v.c, 'inversa', 'ff'], ['edad', 'estatura', 1.2, v.d, 'ninguna', 'fc']];
    let h = '';
    casos.forEach(([a, b, f, k, dice, tono], i) => {
      const y = 22 + 54 * i;
      h += K.t(16, y, a, 's ta', 'start') + K.t(150, y, b, 's tg', 'start') + K.r(16, y + 7, 50 * (1 + clip(k)), 14, 'fa', 4) + K.r(150, y + 7, 50 * (1 + clip(k) * (f - 1)), 14, 'fg', 4);
      h += K.f(2 * k - 1, K.t(134, y + 19, '× 2', 's ta') + VV.chip(297, y + 13, dice, tono));
      h += i < 3 ? K.f(v.u, `<rect class="xl lo" x="8" y="${y - 15}" width="328" height="42" rx="9"/>`) : K.f(v.u, `<rect class="xl lf d" x="8" y="${y - 15}" width="328" height="42" rx="9"/>`);
    });
    return K.f(v.i, h);
  };
  // Tres tasas: cada total se parte en tantas partes como dice lo que va después del «por».
  const porcada = (v, K) => {
    const filas = [['150 km en 3 horas', '150 km', '50', '50 km por hora', 3, v.a, 'fa'], ['4 kilos por 18 000', '18 000', '4 500', '4 500 por kilo', 4, v.b, 'fg'], ['60 litros en 5 min', '60 L', '12', '12 L por minuto', 5, v.c, 'ff']];
    let h = K.f(v.q, K.t(170, 18, 'tasa: cuánto por cada unidad', 'ta'));
    filas.forEach(([cap, total, parte, tasa, n, k, tono], i) => {
      const y = 50 + 56 * i, hueco = 6 * clip(k), w = (292 - hueco * (n - 1)) / n;
      h += K.t(24, y - 7, cap, 's tm', 'start') + K.f(2 * k - 1, K.t(316, y - 7, tasa, v.p > 0.5 ? 's tg' : 's', 'end'));
      h += K.f(1 - 2 * k, K.r(24, y, 292, 24, tono, 5));
      for (let j = 0; j < n; j++) h += K.f(k, K.r(24 + j * (w + hueco), y, w, 24, tono, 5) + K.f(2 * k - 1, K.t(24 + j * (w + hueco) + w / 2, y + 17, parte, 's')));
      h += K.f(1 - 2 * k, K.t(170, y + 17, total, 's'));
      h += K.f(v.p, `<rect class="xl lg gr" x="22" y="${y - 2}" width="${K.n(w + 4)}" height="28" rx="7"/>`);
    });
    return K.f(v.i, h);
  };
  // Un tren que cruza en una hora: para pasar a metros por minuto cambian las dos unidades.
  const tren = (v, K) => {
    let h = K.t(120, 38, v.a > 0.5 ? '90 000 m' : '90 km', 'B ta') + K.l(66, 52, 174, 52, 'gr') + K.t(120, 80, v.b > 0.5 ? '60 min' : '1 hora', 'B tg');
    h += K.f(v.u, `<rect class="xl la d gr" x="56" y="10" width="128" height="36" rx="9"/><rect class="xl lg d gr" x="56" y="58" width="128" height="32" rx="9"/>` + K.t(262, 34, 'cambia', 's ta') + K.t(262, 80, 'cambia', 's tg'));
    h += K.f(v.r, VV.chip(170, 116, '1 500 m por minuto', 'fo'));
    let t = '';
    for (let i = 0; i <= 60; i++) t += K.l(24 + 4.8 * i, 176, 24 + 4.8 * i, 183, 'lm');
    h += K.l(20, 174, 318, 174, 'gr') + K.f(v.b, t) + K.f(1 - 2 * v.r, K.t(24, 200, 'salida', 's tm', 'start')) + K.t(312, 200, v.b > 0.5 ? '60 min' : '1 hora', 's tm', 'end');
    const x = 24 + clip(v.x) * 252;
    // La lupa: el primer minuto de la vía, agrandado.
    h += K.f(v.r, K.l(24, 174, 28.8, 174, 'lf gr') + K.l(24, 186, 24, 208, 'lf d') + K.l(29, 186, 170, 208, 'lf d') + K.l(24, 210, 170, 210, 'lf gr') + K.t(24, 228, 'un minuto: 1 500 m', 's tf', 'start'));
    h += K.r(x, 150, 22, 19, 'fa', 4) + K.r(x + 25, 156, 14, 13, 'fa', 3) + K.c(x + 6, 170, 4, 'fk') + K.c(x + 17, 170, 4, 'fk') + K.c(x + 32, 170, 4, 'fk');
    return h + K.f(v.w, K.t(170, 250, 'cambiar solo arriba no sirve', 'tf'));
  };

  xpAmplia('icf-ma-proporcion-1', {
    conecta: 'icf-ma-base-2',
    desde: [
      ['Desde cero: comparar restando o dividiendo',
        xpMira('dibujo', 'Hay dos maneras de comparar dos cantidades: **restando** (cuánto más) y **dividiendo** (cuántas veces).', { dib: filas, v: { a: 6, b: 2, ea: 'canicas de Juan', eb: 'canicas de Leo', t: '' }, alto: 150 }, [
          ['Con las fracciones partiste en partes iguales. Ahora vas a comparar dos cantidades: hay dos formas.', {}],
          ['Juan tiene 6 canicas y Leo tiene 2. Restando, Juan tiene 4 más.', { t: '6 − 2 = 4' }, '$6 - 2 = 4$'],
          ['Dividiendo, Juan tiene 3 veces las de Leo. Esa comparación es una razón.', { t: '6 ÷ 2 = 3' }, '$6 \\div 2 = 3$'],
          ['Se escribe 6 : 2 y se lee «6 a 2». Vale lo mismo que 3 : 1.', { t: '6 : 2 = 3 : 1' }, '$6 : 2 = 3 : 1$'],
          ['El orden importa: Leo frente a Juan es 2 : 6, o sea 1 : 3.', { t: '2 : 6 = 1 : 3' }],
        ], 'Una razón compara dividiendo: cuántas veces cabe una cantidad en la otra.'),
        xpHaz('fichas', 'En un salón hay 12 niñas y 8 niños. Pon cuántas niñas **más** hay y la **razón** de niñas a niños, simplificada.', { slots: fila('cuántas más', 'razón'), fichas: ['4', '3 : 2', '2 : 3', '12 : 20', '20'], meta: ['4', '3 : 2'], alto: 96, pista: 'La primera se resta. La segunda se divide y se simplifica, con las niñas primero.' }, '$12 - 8 = 4$ y $12 : 8 = 3 : 2$.')],
      ['Desde cero: unidades de medida',
        xpMira('dibujo', 'Las escalas mezclan **centímetros**, **metros** y **kilómetros**. Antes de usarlas hay que saber pasar de una a otra.', { dib: unidades, v: { i: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 238 }, [
          ['Para usar un mapa hay que pasar de una unidad de medida a otra.', { i: 1 }],
          ['Un metro, más o menos un paso largo, tiene 100 centímetros.', { a: 1 }],
          ['Un kilómetro, unas diez cuadras, tiene 1 000 metros.', { b: 1 }],
          ['Entonces un kilómetro tiene 1 000 veces 100 centímetros.', { c: 1 }, '$1\\,000 \\cdot 100 = 100\\,000$'],
          ['De una unidad grande a una pequeña se multiplica; de pequeña a grande, se divide.', { d: 1 }],
        ], '1 m = 100 cm y 1 km = 1 000 m: de grande a pequeña se multiplica.'),
        xpHaz('fichas', 'Pasa **3.5 m** a centímetros y **2 500 m** a kilómetros.', { slots: fila('3.5 m en cm', '2 500 m en km'), fichas: ['350', '2.5', '35', '25', '0.35'], meta: ['350', '2.5'], alto: 96, pista: 'Metros a centímetros: la unidad se achica. Metros a kilómetros: la unidad crece.' }, '$3.5 \\cdot 100 = 350$ y $2\\,500 \\div 1\\,000 = 2.5$.')],
    ],
    despues: [
      ['Más difícil: la parte y el total',
        xpMira('dibujo', 'Una razón 2 : 3 compara **parte con parte**. Para saber qué fracción del **total** es cada una, hay que sumar.', { dib: filas, v: { a: 2, b: 3, ea: 'de azul', eb: 'de blanco', t: '' }, alto: 150 }, [
          ['Una pintura lleva azul y blanco en razón 2 : 3: dos de azul por cada tres de blanco.', {}],
          ['Un grupo completo tiene 2 más 3: cinco tarros.', { t: 'grupo de 5' }, '$2 + 3 = 5$'],
          ['El azul es 2 de cada 5, no 2 de cada 3.', { t: 'azul: 2 de 5' }, '$\\tfrac{2}{5} = 40\\,\\%$'],
          ['Con 20 tarros hay 4 grupos: 8 de azul y 12 de blanco.', { a: 8, b: 12, t: '4 grupos' }, '$4 \\cdot 2 = 8 \\quad 4 \\cdot 3 = 12$'],
          ['Parte a parte es 2 : 3; parte al total es 2 de 5. No las cruces.', {}],
        ], 'Para la parte del total, suma los números de la razón.'),
        xpHaz('hoja', 'En un barrio, los perros y los gatos están en razón **3 : 1**. Subraya qué parte de **todas** las mascotas son gatos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un tercio.'], ['Un cuarto.'], ['Tres cuartos.']], pista: 'Un grupo completo tiene los perros y los gatos juntos. ¿Cuántas mascotas son?' }, 'Cada grupo tiene 4 mascotas y 1 es gato: un cuarto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un mapa está a escala 1 : 20 000 y dos parques quedan a 6 cm en el mapa. ¿Cuál procedimiento da bien la distancia real?', { letras: ['A', 'B', 'C', 'D'], paras: [['6 · 20 000 = 120 000 cm, que son 12 km.'], ['6 · 20 000 = 120 000 cm, que son 1.2 km.'], ['20 000 ÷ 6 ≈ 3 333 cm.'], ['6 + 20 000 = 20 006 cm.']] }, [
        ['La escala dice: 1 cm del mapa son 20 000 cm de verdad.', {}],
        ['Del mapa a la realidad se multiplica. C divide: va al revés.', { luz: [2], nota: { 2: 'al revés' } }],
        ['D suma. Una escala nunca se suma: es una razón.', { luz: [3], nota: { 3: 'suma' } }],
        ['A multiplica bien, pero se equivoca al pasar a kilómetros. Unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['120 000 cm son 1 200 m, o sea 1.2 km. B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$120\\,000 \\div 100\\,000 = 1.2$'],
      ], 'Multiplica por la escala y revisa con cuidado el cambio de unidad.'),
      xpHaz('hoja', 'En un plano a escala 1 : 200, una pared mide 4.5 cm. Subraya cuánto mide de verdad.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['900 m'], ['9 m'], ['44.4 cm'], ['204.5 cm']], pista: 'Multiplica por la escala y fíjate en qué unidad queda el resultado antes de pasarlo.' }, '$4.5 \\cdot 200 = 900$ cm, que son 9 m.')],
    cierre: 'Una razón compara dividiendo; la escala multiplica, y al final se revisa la unidad.',
  });

  xpAmplia('icf-ma-proporcion-2', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: el porcentaje es una razón',
        xpMira('dibujo', 'Un **porcentaje** es una razón contra 100. Por eso se puede escribir como fracción o como decimal.', { dib: cien, v: { k: 0, t: '' }, alto: 160 }, [
          ['En la lección de razones viste que una razón compara dividiendo.', {}],
          ['Un porcentaje es una razón contra 100: el 25 % es 25 de cada 100.', { k: 25 }, '$25\\,\\% = \\tfrac{25}{100}$'],
          ['Como decimal, el punto se corre dos lugares: el 25 % es 0.25.', { t: '0.25' }, '$\\tfrac{25}{100} = 0.25$'],
          ['25 de 100 es la cuarta parte de la cuadrícula: un cuarto.', { t: 'un cuarto' }, '$\\tfrac{25}{100} = \\tfrac14$'],
          ['El 10 % es una fila de diez: la décima parte del total.', { k: 10, t: 'un décimo' }],
          ['Por eso sacar el 10 % de algo es dividirlo entre 10.', {}, '$10\\,\\% \\text{ de } 350 = 35$'],
        ], 'El p % es p de cada 100: sirve como fracción o como decimal.'),
        xpHaz('fichas', 'Escribe el **40 %** como decimal y como fracción simplificada.', { slots: fila('decimal', 'fracción'), fichas: ['0.4', '2/5', '4.0', '40/10', '0.04'], meta: ['0.4', '2/5'], alto: 96, pista: 'El 40 % es 40 de cada 100. Corre el punto y simplifica la fracción.' }, '$\\tfrac{40}{100} = 0.4 = \\tfrac25$.')],
    ],
    despues: [
      ['Más difícil: el porcentaje de un porcentaje',
        xpMira('dibujo', 'Cuando un porcentaje se saca de **otro grupo**, ya no es del total: los porcentajes se **multiplican**.', { dib: metro30, v: { g: 0, p: 0, m: 0, t: 0, at: 0, x: 0 }, alto: 238 }, [
          ['De 200 personas, el 50 % usa transporte público, y de esas, el 30 % va en metro.', { g: 1 }],
          ['El primer porcentaje es de todos: el 50 % de 200 son 100.', { p: 1 }],
          ['El segundo es de esos 100, no de los 200: el 30 % de 100 son 30.', { m: 1 }],
          ['Del total, 30 de 200 son el 15 %.', { t: 1 }, '$\\tfrac{30}{200} = 15\\,\\%$'],
          ['Atajo: se multiplican los porcentajes como decimales.', { at: 1 }, '$0.5 \\cdot 0.3 = 0.15$'],
          ['Sumar el 50 % y el 30 % sería mezclar totales distintos.', { x: 1 }],
        ], 'Un porcentaje de otro porcentaje se multiplica, no se suma.'),
        xpHaz('fichas', 'En un colegio de 400, el 25 % juega fútbol y, de esos, el 40 % es de once. Pon cuántos juegan fútbol y cuántos de ellos son de once.', { slots: fila('fútbol', 'de once'), fichas: ['100', '40', '160', '65', '260'], meta: ['100', '40'], alto: 96, pista: 'El 40 % se saca de los que juegan fútbol, no de todo el colegio.' }, 'El 25 % de 400 es 100, y el 40 % de 100 es 40.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda rebaja un 30 % y luego otro 20 % sobre el precio rebajado. Pedro dice que en total rebajaron el 50 %. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 30 % + 20 % = 50 %.'], ['No, porque el 20 % se saca del precio ya rebajado: la rebaja total es del 44 %.'], ['Sí, porque las dos rebajas se hacen sobre el mismo precio.'], ['No, porque la rebaja total es del 10 %.']] }, [
        ['Haz tu cuenta con un precio fácil: 100 000 pesos.', {}],
        ['Baja 30 %: quedan 70 000. Luego baja 20 % de 70 000: quedan 56 000.', {}, '$100\\,000 \\cdot 0.7 \\cdot 0.8 = 56\\,000$'],
        ['Rebajaron 44 000 de 100 000: el 44 %. Pedro no tiene razón.', {}],
        ['A y C suman los porcentajes como si fueran del mismo precio. Trampa.', { luz: [0, 2], nota: { 0: 'suma', 2: 'premisa falsa' } }],
        ['D resta los porcentajes: no sale de ninguna cuenta del problema.', { luz: [3], nota: { 3: 'resta' } }],
        ['B dice No y da la cuenta correcta. Esa es.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Prueba con 100 y aplica los cambios uno después del otro.'),
      xpHaz('hoja', 'Un salario sube el 10 % un año y el 10 % el siguiente. Juan dice que en total subió el 21 %. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['No, subió el 20 %, porque 10 + 10 = 20.'], ['Sí, porque el segundo 10 % se saca del salario ya subido: 1.1 · 1.1 = 1.21.'], ['No, subió el 11 %.'], ['Sí, porque al subir dos veces siempre se suma un 1 % de más.']], pista: 'Prueba con un salario de 100 y aplica las dos subidas, una después de la otra.' }, '$100 \\to 110 \\to 121$: subió el 21 %.')],
    cierre: 'El porcentaje es una razón con 100; un porcentaje de otro y los cambios seguidos se multiplican.',
  });

  xpAmplia('icf-ma-proporcion-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: lo que vale uno',
        xpMira('dibujo', 'Casi todas las cuentas de proporción se resuelven con una pregunta: **¿cuánto vale uno solo?** A eso se le llama valor unitario.', { dib: panes, v: { n: 0, t: 0, u: 0, c: 0, e: 0 }, alto: 194 }, [
          ['En la lección de razones viste que una razón se conserva al multiplicar las dos cantidades.', { n: 5 }],
          ['Si 5 panes cuestan 2 000 pesos, ¿cuánto cuestan 8? Primero, uno solo.', { t: 1 }],
          ['Un pan vale 2 000 entre 5: 400 pesos. Ese es el valor unitario.', { u: 1 }, '$2\\,000 \\div 5 = 400$'],
          ['Con el unitario, cualquier cantidad sale multiplicando: 8 panes son 3 200.', { n: 8 }, '$8 \\cdot 400 = 3\\,200$'],
          ['Y se comprueba: 5 panes por 400 dan los 2 000 del comienzo.', { n: 5, c: 1 }],
          ['El error típico es hallar el unitario y olvidar multiplicar.', { n: 8, c: 0, e: 1 }],
        ], 'Halla lo que vale uno y multiplica por lo que pides.'),
        xpHaz('fichas', '6 cuadernos cuestan 21 000 pesos. Pon lo que vale **uno** y lo que valen **10**.', { slots: fila('uno', 'diez'), fichas: ['3 500', '35 000', '2 100', '210 000', '3 000'], meta: ['3 500', '35 000'], alto: 96, pista: 'Reparte el precio entre los 6 cuadernos y después multiplica.' }, '$21\\,000 \\div 6 = 3\\,500$ y $10 \\cdot 3\\,500 = 35\\,000$.')],
    ],
    despues: [
      ['Más difícil: ¿directa o inversa?',
        xpMira('dibujo', 'Antes de hacer una regla de tres hay que saber de qué tipo es. Una prueba sencilla: **duplica** una cantidad y mira la otra.', { dib: dobles, v: { i: 0, a: 0, b: 0, c: 0, d: 0, u: 0 }, alto: 214 }, [
          ['Pregunta clave: si una cantidad se duplica, ¿qué le pasa a la otra?', { i: 1 }],
          ['El doble de tela cuesta el doble: directa.', { a: 1 }],
          ['El doble de grifos llena el tanque en la mitad del tiempo: inversa.', { b: 1 }],
          ['Al doble de velocidad se tarda la mitad: inversa.', { c: 1 }],
          ['A los 20 años no se mide el doble que a los 10: no es proporcional.', { d: 1 }],
          ['Usa la regla de tres solo si la relación es proporcional de verdad.', { u: 1 }],
        ], 'Duplica una: si la otra se duplica es directa; si queda a la mitad, inversa.'),
        xpHaz('hoja', 'Subraya la situación de proporción **inversa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Galones de gasolina y kilómetros recorridos.'], ['Pintores y días para pintar una casa.'], ['Horas trabajadas y pago, a 8 000 la hora.']], pista: 'Duplica la primera cantidad de cada una y mira si la otra crece o se achica.' }, 'El doble de pintores tarda la mitad de días.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', '4 pintores pintan un muro en 6 horas. Sofía calcula para 8 así: 1) es directa; 2) 4/8 = 6/x; 3) x = 12 horas. ¿Dónde está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: más pintores tardan menos, es inversa.'], ['En el paso 2: debió escribir 4/6 = 8/x.'], ['En el paso 3: de 4/8 = 6/x sale x = 3.'], ['No hay error: tardan 12 horas.']] }, [
        ['Antes de mirar los pasos piensa: con más pintores, ¿tardan más o menos?', {}],
        ['Tardan menos. Así que 12 horas, el doble, no puede ser.', { luz: [3], nota: { 3: 'no cuadra' } }],
        ['El paso 3 está bien hecho para su ecuación: de 4x = 48 sale x = 12.', { luz: [2], nota: { 2: 'cuenta bien' } }],
        ['B cambia la ecuación, pero sigue tratándola como directa.', { luz: [1], nota: { 1: 'sigue directa' } }],
        ['El error nace en el paso 1: es inversa. El trabajo es 24, y entre 8 da 3 horas.', { luz: [0], nota: { 0: 'correcta' } }, '$4 \\cdot 6 = 24 \\quad 24 \\div 8 = 3$'],
      ], 'Antes de seguir los pasos, decide tú si es directa o inversa.'),
      xpHaz('hoja', 'Un carro a 60 km/h tarda 3 h. Leo calcula a 90 km/h: 1) más velocidad, menos tiempo; 2) 60 · 3 = 180 km; 3) 180 · 90 = 16 200 h. ¿Dónde falla?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En el paso 1.'], ['En el paso 2.'], ['En el paso 3: debió dividir, 180 ÷ 90 = 2 horas.'], ['En ninguno.']], pista: 'Revisa si el resultado final cuadra con lo que el mismo Leo dijo en el paso 1.' }, 'El camino mide 180 km: a 90 km/h tarda 2 horas.')],
    cierre: 'Unitario y multiplicar en la directa; producto fijo en la inversa; y antes, decide cuál es.',
  });

  xpAmplia('icf-ma-proporcion-4', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: qué es una tasa',
        xpMira('dibujo', 'Una **tasa** es un valor unitario con nombre propio: cuánto de algo hay **por cada** unidad de otra cosa.', { dib: porcada, v: { i: 0, q: 0, a: 0, b: 0, c: 0, p: 0 }, alto: 192 }, [
          ['En la lección de regla de tres viste que todo empieza por lo que vale uno.', { i: 1 }],
          ['Una tasa dice cuánto de algo hay por cada unidad de otra cosa.', { q: 1 }],
          ['Una moto recorre 150 km en 3 horas: 50 km por cada hora.', { a: 1 }, '$150 \\div 3 = 50$'],
          ['Un bulto de 4 kilos cuesta 18 000: 4 500 pesos por kilo.', { b: 1 }, '$18\\,000 \\div 4 = 4\\,500$'],
          ['Una llave echa 60 litros en 5 minutos: 12 litros por minuto.', { c: 1 }, '$60 \\div 5 = 12$'],
          ['La palabra «por» te dice qué va abajo al dividir.', { p: 1 }],
        ], 'Tasa: lo de arriba dividido entre lo que va después del «por».'),
        xpHaz('fichas', 'Un ciclista hace 36 km en 2 horas y una bomba saca 90 litros en 6 minutos. Pon las dos tasas.', { slots: fila('km por hora', 'litros por minuto'), fichas: ['18', '15', '72', '540', '34'], meta: ['18', '15'], alto: 96, pista: 'Divide lo que se recorre o se saca entre el tiempo que tarda.' }, '$36 \\div 2 = 18$ y $90 \\div 6 = 15$.')],
      ['Desde cero: horas y minutos',
        xpMira('dibujo', 'Las velocidades van en horas, pero los relojes cuentan minutos. Un minuto es la **sexagésima** parte de una hora.', { dib: reloj, v: { m: 60 }, alto: 190 }, [
          ['Una hora tiene 60 minutos: es la vuelta completa del minutero.', {}],
          ['Media hora son 30 minutos: la mitad de la vuelta, 0.5 horas.', { m: 30 }, '$\\tfrac{30}{60} = 0.5$'],
          ['Un cuarto de hora son 15 minutos: 0.25 horas.', { m: 15 }, '$\\tfrac{15}{60} = 0.25$'],
          ['45 minutos son tres cuartos de hora: 0.75 horas, no 0.45.', { m: 45 }, '$\\tfrac{45}{60} = 0.75$'],
          ['Para pasar minutos a horas siempre se divide entre 60.', { m: 20 }, '$\\tfrac{20}{60} = \\tfrac13$'],
        ], 'Minutos a horas: divide entre 60. Media hora es 0.5, no 0.30.'),
        xpHaz('dibujo', 'Mueve el minutero hasta marcar **0.75** horas.', { dib: reloj, v: { m: 10 }, metas: { m: 45 }, alto: 240, manijas: [{ k: 'm', min: 0, max: 60, paso: 5, et: 'minutos' }],
          lee: v => `$\\tfrac{${v.m}}{60} = ${Math.round(v.m / 60 * 100) / 100} \\text{ h}$`, dice: () => 'Cada hora tiene 60 minutos.' }, '0.75 de 60 minutos son 45 minutos.')],
    ],
    despues: [
      ['Más difícil: cambiar las dos unidades',
        xpMira('dibujo', 'En una tasa hay **dos** unidades. Si te la piden en otras, hay que cambiar **las dos**: la de arriba y la de abajo.', { dib: tren, v: { x: 0, u: 0, a: 0, b: 0, r: 0, w: 0 }, alto: 256 }, [
          ['Un tren va a 90 km/h. ¿Cuántos metros avanza en un minuto?', { x: 1 }],
          ['Cambian las dos unidades: kilómetros a metros y horas a minutos.', { u: 1 }],
          ['Primero arriba: 90 km son 90 000 metros en una hora.', { a: 1 }, '$90 \\cdot 1\\,000 = 90\\,000$'],
          ['Después abajo: una hora tiene 60 minutos, así que se divide entre 60.', { b: 1 }],
          ['Son 1 500 metros por cada minuto.', { r: 1, x: 0.0167 }, '$90\\,000 \\div 60 = 1\\,500$'],
          ['Si solo cambias una unidad, el resultado queda mezclado y falla.', { w: 1 }],
        ], 'Para cambiar una tasa, cambia la unidad de arriba y la de abajo.'),
        xpHaz('fichas', 'Una llave echa 12 litros por minuto. Pon cuántos litros echa en **una hora** y en **media hora**.', { slots: fila('una hora', 'media hora'), fichas: ['720', '360', '72', '12', '6'], meta: ['720', '360'], alto: 96, pista: 'Una hora son 60 minutos y media hora, 30.' }, '$12 \\cdot 60 = 720$ y $12 \\cdot 30 = 360$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se quiere saber cuánto tarda un bus de A a B. Se sabe que sale a las 6:00 y que va a 60 km/h. ¿Qué dato **falta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['La hora de llegada de otro bus.'], ['La distancia entre A y B.'], ['El precio del pasaje.'], ['Ninguno: con la velocidad basta.']] }, [
        ['Para el tiempo se usa distancia entre velocidad. Revisa cuál de las dos tienes.', {}, '$t = d \\div v$'],
        ['La velocidad está: 60 km/h. Falta la distancia.', {}],
        ['D dice que basta la velocidad: sin distancia no hay qué dividir.', { luz: [3], nota: { 3: 'no basta' } }],
        ['C es un dato real de un viaje, pero no entra en la cuenta.', { luz: [2], nota: { 2: 'no sirve' } }],
        ['A habla de otro bus: no dice nada de este viaje.', { luz: [0], nota: { 0: 'otro viaje' } }],
        ['B es lo que falta: con ella, el tiempo es la distancia entre 60.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Escribe la cuenta que harías y mira qué número te falta para hacerla.'),
      xpHaz('hoja', 'Se quiere saber cuántos dólares se reciben por 500 000 pesos. Subraya el dato que hace falta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Cuántos pesos vale un dólar ese día.'], ['Cuánto costaba el dólar hace un año.'], ['El precio de lo que se va a comprar.'], ['Ninguno: un dólar siempre vale lo mismo.']], pista: 'Piensa en la tasa que une los pesos con los dólares y en qué momento se usa.' }, 'Con la tasa del día: dólares = pesos ÷ pesos por dólar.')],
    cierre: 'Tasa es tanto por cada uno; los minutos se pasan a horas y se cambian las dos unidades a la vez.',
  });
}
;
//#archivo js/explora-icf-ma-3.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  // Árbol de a ramas y, en cada una, b: se ve la primera o las dos partes.
  const arbol = (v, K) => {
    let h = ''; const a = Math.round(v.a), b = Math.round(v.b), n = a * b, Y = k => 24 + (k + 0.5) * 160 / n;
    for (let i = 0; i < a; i++) { const y = Y(i * b + (b - 1) / 2); h += K.l(40, 104, 140, y, 'lg gr') + K.c(140, y, 6, 'fA'); for (let j = 0; j < b; j++) h += K.f(v.f, K.l(140, y, 260, Y(i * b + j), 'lm') + K.c(260, Y(i * b + j), 5, 'fG')); }
    return h + K.c(40, 104, 7, 'fF') + K.f(v.f, K.t(300, 108, n, 'b tg')) + K.t(170, 204, v.t || '', 's ta');
  };
  // Dos círculos que se cruzan: solo a, los dos, solo b.
  const venn = (v, K) => K.c(140, 100, 70, 'fa') + K.c(210, 100, 70, 'fg') + K.t(105, 106, v.a, 'b') + K.t(245, 106, v.b, 'b') + K.f(v.f, K.t(175, 106, v.m, 'b tf')) + K.t(170, 196, v.t || '', 's ta');
  // Bolsa: k de un color entre n; las primeras se marcan.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 60 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fG')).join('') + K.t(170, 160, v.t || '', 'ta');
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 80, et: e }));

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Buses y trenes: con «y» cada bus se une con cada tren; con «o» se escoge uno solo entre todos.
  const eleccion = (v, K) => {
    const YB = i => 48 + 34 * i, YT = j => 30 + 27 * j;
    let h = '', l = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) l += K.f(clip(v.y * 24 - (i * 6 + j)), K.l(80, YB(i) + 11, 260, YT(j) + 11, 'lm'));
    h += K.f(clip(v.y * 2), l);
    let m = K.t(55, 20, 'buses', 'ta') + K.t(285, 20, 'trenes', 'tg');
    for (let i = 0; i < 4; i++) m += K.r(30, YB(i), 50, 22, 'fa', 6) + K.t(55, YB(i) + 16, `B${i + 1}`, 's') + K.c(40, YB(i) + 23, 3, 'fk') + K.c(70, YB(i) + 23, 3, 'fk');
    for (let j = 0; j < 6; j++) m += K.r(260, YT(j), 50, 22, 'fg', 6) + K.t(285, YT(j) + 16, `T${j + 1}`, 's');
    h += K.f(v.a, m);
    h += K.f(2 * v.y - 1, K.r(122, 76, 96, 32, 'fc', 10) + K.t(170, 98, '24 viajes', 'b ta'));
    h += K.f(v.o, `<rect class="xl lg d gr" x="20" y="28" width="70" height="154" rx="12"/><rect class="xl lg d gr" x="250" y="24" width="70" height="170" rx="12"/>` + K.t(170, 86, '10 opciones', 'b tg') + K.t(170, 110, 'eliges una', 's tm') +
      VV.flecha(150, 124, 92, YB(1) + 11, 'lg gr', { fluye: true }) + VV.punto(82, YB(1) + 11, 'fG', 5));
    h += K.f(v.q, VV.chip(88, 209, 'y: 4 · 6 = 24', 'fa') + VV.chip(252, 209, 'o: 4 + 6 = 10', 'fg'));
    return h + K.f(v.r, K.t(170, 236, '«y» multiplica · «o» suma', 'b'));
  };
  // Cuatro situaciones en las que dos cosas cambian de lugar: ¿resulta otra cosa o la misma?
  const cambia = (v, K) => {
    const P = [[6, 4], [176, 4], [6, 116], [176, 116]], keys = [v.a, v.b, v.c, v.d];
    const nom = ['oro y plata', 'dos sabores', 'clave de 3', 'equipo de 4'], importa = [true, false, true, false];
    let h = '';
    P.forEach(([x, y], i) => {
      const cx = x + 79, cy = y + 46, t = clip(keys[i]), sube = Math.sin(Math.PI * t);
      h += K.r(x, y, 158, 106, 'fc', 12) + K.t(cx, y + 16, nom[i], 's');
      if (i === 0) {
        h += K.r(cx - 42, cy + 4, 36, 22, 'fg', 4) + K.r(cx + 6, cy + 10, 36, 16, 'fz', 3) + K.t(cx - 24, cy + 20, '1.º', 's') + K.t(cx + 24, cy + 22, '2.º', 's');
        h += VV.bola(cx - 24 + 48 * t, cy - 6 - 8 * sube, 9, 'fa', 'A') + VV.bola(cx + 24 - 48 * t, cy - 6 + 12 * sube, 9, 'ff', 'B');
      } else if (i === 1) {
        h += K.p([[cx - 20, cy + 4], [cx + 20, cy + 4], [cx + 13, cy + 28], [cx - 13, cy + 28]], 'fa') +
          K.c(cx + 20 * sube, cy - 3 - 15 * t, 9, 'fG') + K.c(cx - 20 * sube, cy - 18 + 15 * t, 9, 'fF');
      } else if (i === 2) {
        [['1', -34 + 68 * t, -22 * sube], ['2', 0, 0], ['3', 34 - 68 * t, 22 * sube]].forEach(([d, dx, dy]) => { h += K.r(cx + dx - 12, cy - 4 + dy, 24, 20, 'fa', 5) + K.t(cx + dx, cy + 12 + dy, d, 'b'); });
      } else {
        ['A', 'B', 'C', 'D'].forEach((n, k) => { const [px, py] = K.at(cx, cy + 2, 17, 90 * k + 180 * t); h += VV.bola(px, py, 9, 'fg', n); });
      }
      const dice = v.e > 0.5 ? (importa[i] ? 'permutación' : 'combinación') : importa[i] ? 'importa' : 'no importa';
      h += K.f(2 * t - 1, VV.chip(cx, y + 89, dice, importa[i] ? 'ff' : 'fa'));
    });
    return h;
  };
  // Siete corredoras y tres puestos: cada puesto que se llena deja una opción menos.
  const podio = (v, K) => {
    const X = i => 41 + 43 * i, sube = { 3: [170, 118, v.a], 1: [90, 134, v.b], 5: [250, 144, v.c] };
    let h = K.r(60, 150, 60, 42, 'fc', 5) + K.r(140, 134, 60, 58, 'fg', 5) + K.r(220, 160, 60, 32, 'ff', 5) + K.t(90, 208, 'plata', 's tm') + K.t(170, 208, 'oro', 's tm') + K.t(250, 208, 'bronce', 's tm');
    h += K.f(2 * v.a - 1, K.t(170, 172, '7', 'B')) + K.f(2 * v.b - 1, K.t(90, 180, '6', 'B')) + K.f(2 * v.c - 1, K.t(250, 184, '5', 'B'));
    const quedan = 7 - [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 7; i++) { const s = sube[i], t = s ? clip(s[2]) : 0; h += K.f(v.r, VV.bola(mez(X(i), s ? s[0] : 0, t), mez(52, s ? s[1] : 0, t), 13, t > 0.5 ? 'fa' : 'fc', i + 1)); }
    h += K.f(v.r * (1 - 2 * v.t), K.t(14, 94, `quedan ${quedan}`, 's tm', 'start'));
    return h + K.f(v.t, K.t(170, 22, '7 · 6 · 5 = 210', 'b to'));
  };
  // Tres personas en seis órdenes son un solo grupo; por eso se divide.
  const seisUno = (v, K) => {
    const ORD = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'];
    let h = K.f(v.g, ['A', 'B', 'C'].map((n, i) => VV.bola(136 + 34 * i, 22, 13, ['fa', 'fg', 'ff'][i], n)).join(''));
    ORD.forEach((s, i) => { const x = 70 + 100 * (i % 3), y = 50 + 36 * Math.floor(i / 3); h += K.f(clip(v.o * 6 - i), K.r(x - 34, y, 68, 28, v.s > 0.5 ? 'fa' : 'fc', 7) + K.t(x, y + 20, s, 'b')); });
    h += K.f(v.s, `<rect class="xl lg d gr" x="24" y="42" width="292" height="80" rx="22"/>` + K.t(170, 140, 'un solo grupo: 6 órdenes', 'tg'));
    let b = '';
    for (let i = 0; i < 35; i++) b += K.f(clip(v.n * 35 - i), K.r(31 + 8 * i, 152, 6, 18, 'fa', 2));
    h += K.f(v.n, b + K.t(170, 190, '210 ÷ 6 = 35 grupos', 'ta'));
    let d = '';
    for (let i = 0; i < 7; i++) d += K.c(74 + 32 * i, 214, 9, i < 5 ? 'fA' : 'fG');
    return h + K.f(v.m, d + `<rect class="xl la" x="60" y="201" width="156" height="26" rx="13"/>` + K.t(170, 246, 'escoger 5 es dejar 2: 21', 'tg'));
  };
  // Las caras del dado que sirven se encienden y la marca se mueve entre 0 y 1.
  const dado = (v, K) => {
    const PIP = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    let h = '';
    PIP.forEach((l, i) => {
      const x = 45 + 50 * i, f = Math.max(i === 2 ? v.tres : 0, i % 2 ? v.par : 0, v.all);
      h += K.f(v.d, K.r(x - 20, 24, 40, 40, 'fc', 9) + K.f(f, K.r(x - 20, 24, 40, 40, 'fa', 9)) + l.map(([a, b]) => K.c(x + 10 * a, 44 + 10 * b, 3.4, 'fk')).join(''));
    });
    h += K.l(40, 142, 300, 142, 'gr') + [0, 1 / 6, 1 / 3, 0.5, 2 / 3, 5 / 6, 1].map(t => K.l(40 + 260 * t, 136, 40 + 260 * t, 148, 'lm')).join('');
    h += K.t(40, 168, '0', 'b') + K.t(300, 168, '1', 'b') + K.t(14, 188, 'imposible', 's tm', 'start') + K.t(326, 188, 'seguro', 's tm', 'end');
    const dice = v.all > 0.5 ? 'menos de 7: 1' : v.par > 0.5 ? 'par: 1/2' : v.tres > 0.5 ? 'un 3: 1/6' : 'un 7: 0';
    const x = 40 + 260 * v.m;
    return h + K.f(v.q, VV.flecha(Math.max(70, Math.min(270, x)), 112, x, 132, 'la') + VV.chip(Math.max(70, Math.min(270, x)), 98, dice, 'fa') + VV.punto(x, 142));
  };
  // Lo contrario completa el 100 %; con dos dados se cuentan las parejas de cada suma.
  const parejas = (v, K) => {
    let h = K.f(v.a, K.r(20, 14, 90, 24, 'fa', 6) + K.r(110, 14, 210, 24, 'fg', 6) + K.t(65, 31, 'llueve 30 %', 's') + K.t(215, 31, 'no llueve 70 %', 's'));
    let g = '';
    for (let a = 1; a <= 6; a++) {
      g += K.t(40 + 23 * a - 12, 56, a, 's ta') + K.t(30, 61 + 23 * a - 7, a, 's tg');
      for (let b = 1; b <= 6; b++) {
        const x = 40 + 23 * (a - 1), y = 62 + 23 * (b - 1), s = a + b;
        g += K.r(x, y, 21, 21, 'fc', 4) + (s === 3 ? K.f(v.s3, K.r(x, y, 21, 21, 'fA', 4)) : '') + (s === 2 ? K.f(v.s2, K.r(x, y, 21, 21, 'fG', 4)) : '') + (s === 7 ? K.f(v.c, K.r(x, y, 21, 21, 'ff', 4)) : '');
      }
    }
    h += K.f(v.g, g + K.t(194, 76, '36 parejas', 'b', 'start'));
    h += K.f(v.s3, K.t(194, 102, 'suma 3: 2 de 36', 's ta', 'start')) + K.f(v.s2, K.t(194, 124, 'suma 2: 1 de 36', 's tg', 'start'));
    let b = K.l(196, 192, 320, 192, 'lm');
    [[2, 1, 'fG'], [3, 2, 'fA'], [7, 6, 'ff']].forEach(([s, n, t], i) => { const x = 214 + 42 * i; b += K.r(x - 12, 192 - 8 * n * clip(v.c), 24, 8 * n * clip(v.c), t, 3) + K.t(x, 210, `${s}`, 's tm'); });
    b += K.t(298, 138, '6 de 36', 's tf');
    return h + K.f(v.c, b);
  };
  // Veinte personas; el lazo encierra a quienes cuentan como total y se pintan las que sirven.
  const entre = (v, K) => {
    const X = i => 82 + 24 * i, borde = n => 70 + 24 * n, rt = borde(v.rt), rb = borde(v.rb), medio = 76, bajo = 76 + 50 * clip(v.bt), f = Math.round(v.f);
    let h = '';
    for (let fil = 0; fil < 2; fil++) {
      h += K.t(8, 56 + 50 * fil, fil ? 'hombres' : 'mujeres', 's tm', 'start');
      for (let i = 0; i < 10; i++) {
        const gafas = i < (fil ? 2 : 4), dentro = fil ? v.bt > 0.5 && i + 0.5 < v.rb : i + 0.5 < v.rt, sirve = f === 0 ? !fil : f === 1 ? gafas : !fil && gafas;
        let p = K.c(X(i), 52 + 50 * fil, 9, sirve && dentro ? (f === 1 ? 'fG' : 'fA') : 'fc');
        if (gafas) p += `<circle class="xl" cx="${X(i) - 4}" cy="${49 + 50 * fil}" r="3.4"/><circle class="xl" cx="${X(i) + 4}" cy="${49 + 50 * fil}" r="3.4"/>`;
        h += K.f(v.g * (dentro ? 1 : 0.3), p);
      }
    }
    h += K.f(v.g, K.pl([[70, 30], [rt, 30], [rt, medio], [rb, medio], [rb, bajo], [70, bajo], [70, 30]], 'lf gr'));
    const [frac, dice] = v.s > 0.5 ? ['4/10  y  4/6', 'el mismo 4, otro total'] : f === 0 ? ['10/20', 'entre todos: mujer'] : f === 1 ? ['6/20', 'entre todos: con gafas'] : v.rt > 7 ? ['4/10', 'entre las mujeres: gafas'] : ['4/6', 'entre los de gafas: mujer'];
    return h + K.f(v.g, K.t(170, 164, frac, 'B ta') + K.t(170, 192, dice, v.s > 0.5 ? 'tg' : 'tm'));
  };
  // Un cuadrado de área 1: las columnas son lo que hace A y las franjas, lo que hace B.
  const cuadro = (v, K) => {
    let h = K.f(v.i, K.r(96, 34, 160, 152, 'fc', 4));
    h += K.f(v.d, K.r(96, 34, 80, 152, 'fa', 3) + K.r(176, 34, 80, 38, 'fa', 3) + K.t(88, 100, 'alguno:', 's ta', 'end') + K.t(300, 70, '5/8', 'B ta'));
    h += K.f(v.c, K.r(176, 72, 80, 114, 'ff', 3) + K.t(300, 134, '3/8', 'B tf') + K.t(300, 156, 'ninguno', 's tf'));
    h += K.f(v.e, K.r(96, 34, 80, 38, 'fG', 3) + K.t(170, 214, 'aquí aciertan los dos: se contaría doble', 's tg'));
    let l = K.l(176, 34, 176, 186, '');
    for (let k = 1; k < 4; k++) l += K.l(96, 34 + 38 * k, 256, 34 + 38 * k, k === 1 ? '' : 'lm');
    return h + K.f(v.i, l) + K.f(v.a, K.t(136, 24, 'A acierta', 's') + K.t(216, 24, 'A falla', 's') + K.t(88, 57, 'B acierta', 's', 'end') + K.t(88, 133, 'B falla', 's', 'end'));
  };

  xpLec('icf-ma-azar-1', [
    ['Y multiplica',
      xpMira('dibujo', 'Empecemos por la idea: si haces una cosa **y además** otra, los casos se multiplican.', { dib: arbol, v: { a: 2, b: 3, f: 0, t: '' }, alto: 212 }, [
        ['Dos camisas: dos ramas.', {}],
        ['Con cada camisa van tres pantalones.', { f: 1 }],
        ['Son seis pintas: cada rama se abre en tres.', { t: '2 · 3 = 6' }, '$2 \\cdot 3 = 6$'],
        ['Con tres camisas habría nueve.', { a: 3, t: '3 · 3 = 9' }, '$3 \\cdot 3 = 9$'],
        ['No se suma: cada una va con cada una.', {}],
      ], 'Una cosa y además otra: se multiplica.'),
      xpHaz('dibujo', 'Hay 3 sopas. Mueve los jugos hasta que haya **15** almuerzos de sopa y jugo.', { dib: (v, K) => arbol({ a: 3, b: v.b, f: 1 }, K), v: { b: 2 }, metas: { b: 5 }, alto: 260, manijas: [{ k: 'b', min: 1, max: 7, paso: 1, et: 'jugos' }], lee: v => `$3 \\cdot ${v.b} = ${3 * v.b}$`, dice: () => 'Cada sopa va con cada jugo.' }, '$3 \\cdot 5 = 15$.')],
    ['O suma',
      xpMira('dibujo', 'Segunda idea: si escoges **una sola** cosa, los casos se suman.', { dib: eleccion, v: { a: 0, y: 0, o: 0, q: 0, r: 0 }, alto: 244 }, [
        ['Hay 4 buses y 6 trenes.', { a: 1 }],
        ['Ir en bus y volver en tren: dos decisiones.', { y: 1 }, '$4 \\cdot 6 = 24$'],
        ['Ir en bus o en tren: una sola decisión.', { y: 0, o: 1 }, '$4 + 6 = 10$'],
        ['Pregúntate si al final tienes una cosa o dos.', { q: 1 }],
        ['Y multiplica; o, escogiendo una sola, suma.', { r: 1 }],
      ], 'Dos decisiones se multiplican; una sola elección entre grupos se suma.'),
      xpHaz('fichas', '6 libros y 3 revistas. Pon cuántas maneras hay de llevar un libro **y** una revista, y de llevar **una sola** cosa.', { slots: fila('libro y revista', 'una sola'), fichas: ['18', '9', '63', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'La primera son dos decisiones; la segunda, una.' }, '$6 \\cdot 3 = 18$ y $6 + 3 = 9$.')],
    ['Lo que se cuenta dos veces',
      xpMira('dibujo', 'Tercera idea: lo que está en **los dos** grupos se cuenta una sola vez.', { dib: venn, v: { a: 12, b: 8, m: 4, f: 0, t: '' }, alto: 204 }, [
        ['A nadar van 16 y a correr 12.', { t: '16 nadan · 12 corren' }],
        ['Pero 4 hacen las dos cosas: están en el centro.', { f: 1 }],
        ['Solo nadan 12 y solo corren 8.', {}, '$16 - 4 = 12 \\quad 12 - 4 = 8$'],
        ['Si sumas 16 y 12, los 4 entran dos veces.', { t: '16 + 12 = 28' }, '$16 + 12 = 28$'],
        ['Por eso se quitan una vez: son 24.', { t: '28 − 4 = 24' }, '$28 - 4 = 24$'],
      ], 'Alguno = suma de los dos grupos − los que están en ambos.'),
      xpHaz('fichas', '10 cantan, 7 bailan y 3 hacen las dos. Pon cuántos solo cantan y cuántos hacen alguna.', { slots: fila('solo cantan', 'alguna'), fichas: ['7', '14', '17', '13', '20'], meta: ['7', '14'], alto: 96, pista: 'Quita los 3 a los que cantan; y a la suma, una sola vez.' }, '$10 - 3 = 7$ y $10 + 7 - 3 = 14$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una clave lleva una vocal y luego dos dígitos que pueden repetirse. Pon las opciones de cada casilla y el total.', { slots: fila('vocal', 'dígito', 'dígito', 'total').map(s => ({ ...s, w: 62 })), fichas: ['5', '10', '10', '500', '9', '450', '25'], meta: ['5', '10', '10', '500'], alto: 96, pista: 'Los dígitos se pueden repetir: no se pierde ninguno.' }, '$5 \\cdot 10 \\cdot 10 = 500$.')],
  ], 'Y multiplica, o suma, y lo repetido se quita una vez.');

  xpLec('icf-ma-azar-2', [
    ['¿Importa el orden?',
      xpMira('dibujo', 'Empecemos por la idea: cambia dos de lugar y mira si el resultado **es otro**.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Si cambias oro y plata, gana otro: importa.', { a: 1 }],
        ['Mango y mora o mora y mango: el mismo vaso.', { b: 1 }],
        ['123 no abre lo que abre 321.', { c: 1 }],
        ['El equipo es el mismo aunque los nombres estén al revés.', { d: 1 }],
        ['Con orden es permutación; sin orden, combinación.', { e: 1 }],
      ], 'Cambia el orden: si sale otra cosa, importa.'),
      xpHaz('hoja', 'Subraya los **dos** casos en que el orden **no** importa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Escoger tres cartas para quedarse'], ['Presidenta y secretaria'], ['Dos amigos para ir al cine'], ['Las letras de una placa']], pista: 'En alguno, cambiar de lugar cambia el resultado.' }, 'Las cartas y los amigos son los mismos.')],
    ['Con orden',
      xpMira('dibujo', 'Segunda idea: con orden, cada puesto **gasta** una opción.', { dib: podio, v: { r: 0, a: 0, b: 0, c: 0, t: 0 }, alto: 214 }, [
        ['Siete corredoras y tres medallas.', { r: 1 }],
        ['Para el oro hay siete.', { a: 1 }],
        ['Para la plata quedan seis.', { b: 1 }],
        ['Para el bronce, cinco.', { c: 1 }],
        ['Se multiplican: 210 podios.', { t: 1 }, '$7 \\cdot 6 \\cdot 5 = 210$'],
      ], 'Con orden: n por (n − 1) por… tantas veces como puestos.'),
      xpHaz('fichas', '9 personas, capitán y portero. Pon las opciones de cada puesto y el total.', { slots: fila('capitán', 'portero', 'total'), fichas: ['9', '8', '72', '81', '36', '17'], meta: ['9', '8', '72'], alto: 96, pista: 'Quien es capitán ya no puede ser portero.' }, '$9 \\cdot 8 = 72$.')],
    ['Sin orden se divide',
      xpMira('dibujo', 'Tercera idea: sin orden, cada grupo se contó **varias veces**.', { dib: seisUno, v: { g: 0, o: 0, s: 0, n: 0, m: 0 }, alto: 252 }, [
        ['Escoge a Ana, Beto y Caro.', { g: 1 }],
        ['Contando con orden aparecen seis veces.', { o: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
        ['Pero es el mismo grupo.', { s: 1 }],
        ['Con 7 personas: 210 con orden, entre 6.', { n: 1 }, '$210 \\div 6 = 35$'],
        ['Y escoger 5 de 7 es lo mismo que dejar 2.', { m: 1 }, '$\\tfrac{7 \\cdot 6}{2} = 21$'],
      ], 'Sin orden: cuenta con orden y divide entre los órdenes del grupo.'),
      xpHaz('fichas', 'De 6 personas se escogen 2 sin orden. Pon las parejas con orden y sin orden.', { slots: fila('con orden', 'sin orden'), fichas: ['30', '15', '12', '36', '60'], meta: ['30', '15'], alto: 96, pista: 'Cada pareja salió dos veces.' }, '$6 \\cdot 5 = 30$ y $30 \\div 2 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '4 médicas y 3 enfermeros; se escogen 2 médicas y 1 enfermero. Pon cada elección y el total.', { slots: fila('médicas', 'enfermero', 'total'), fichas: ['6', '3', '18', '12', '9', '35'], meta: ['6', '3', '18'], alto: 96, pista: 'Las médicas van sin orden: 4 por 3 entre 2.' }, '$6 \\cdot 3 = 18$.')],
  ], 'Orden, puestos y división: esas tres preguntas bastan.');

  xpLec('icf-ma-azar-3', [
    ['Favorables entre posibles',
      xpMira('dibujo', 'Empecemos por la idea: la probabilidad es **qué parte** de los casos sirve.', { dib: bolsa, v: { n: 8, k: 2, t: '' }, alto: 176 }, [
        ['Ocho bolas; dos de un color.', {}],
        ['Sirven dos de ocho: un cuarto.', { t: '2 de 8' }, '$\\tfrac28 = \\tfrac14$'],
        ['Con cuatro de ocho, la mitad.', { k: 4, t: '4 de 8' }, '$\\tfrac48 = \\tfrac12$'],
        ['Cuatro de dieciséis: otra vez un cuarto.', { n: 16, t: '4 de 16' }, '$\\tfrac{4}{16} = \\tfrac14$'],
        ['Más favorables no es más probable: mira el total.', {}],
      ], 'Favorables entre posibles; y se compara la parte, no la cantidad.'),
      xpHaz('dibujo', 'Hay 12 bolas. Mueve las del color hasta que su probabilidad sea $\\tfrac13$.', { dib: (v, K) => bolsa({ n: 12, k: v.k }, K), v: { k: 1 }, metas: { k: 4 }, alto: 220, manijas: [{ k: 'k', min: 0, max: 12, paso: 1, et: 'del color' }], lee: v => `$\\tfrac{${v.k}}{12}$`, dice: () => 'Un tercio de doce.' }, '$\\tfrac{4}{12} = \\tfrac13$.')],
    ['De 0 a 1',
      xpMira('dibujo', 'Segunda idea: va de **0** (imposible) a **1** (seguro).', { dib: dado, v: { d: 0, q: 0, m: 0, tres: 0, par: 0, all: 0 }, alto: 196 }, [
        ['Un dado de seis caras.', { d: 1 }],
        ['Que salga 7 es imposible.', { q: 1 }],
        ['Que salga 3: una de seis.', { m: 0.1667, tres: 1 }],
        ['Que salga par: tres de seis.', { m: 0.5, tres: 0, par: 1 }],
        ['Menor que 7: siempre.', { m: 1, par: 0, all: 1 }],
      ], 'Nunca es negativa ni pasa de 1.'),
      xpHaz('fichas', 'Una tarjeta del 1 al 5. Pon la probabilidad de que sea mayor que 3 y de que sea mayor que 5.', { slots: fila('mayor que 3', 'mayor que 5'), fichas: ['2/5', '0', '3/5', '1', '5/2'], meta: ['2/5', '0'], alto: 96, pista: 'Cuenta las que sirven: el 3 no es mayor que 3.' }, 'Sirven el 4 y el 5; mayor que 5 no hay.')],
    ['Lo contrario y dos dados',
      xpMira('dibujo', 'Tercera idea: lo que pasa y lo que no **completan 1**; con dos dados se cuentan **parejas**.', { dib: parejas, v: { a: 0, g: 0, s3: 0, s2: 0, c: 0 }, alto: 216 }, [
        ['Si llueve con 30 %, no llueve con 70 %.', { a: 1 }],
        ['Dos dados: 36 parejas ordenadas.', { g: 1 }, '$6 \\cdot 6 = 36$'],
        ['La suma 3 sale de dos parejas.', { s3: 1 }],
        ['La suma 2, de una sola.', { s2: 1 }],
        ['Por eso no todas las sumas son igual de fáciles.', { c: 1 }],
      ], 'Contrario: 1 menos. Dos dados: 36 parejas ordenadas.'),
      xpHaz('fichas', 'Pon en cuántas parejas la suma es 4 y la probabilidad de que **no** sea 4.', { slots: fila('parejas', 'no es 4'), fichas: ['3', '33/36', '2', '3/36', '1/11'], meta: ['3', '33/36'], alto: 96, pista: 'Busca las parejas ordenadas, como (1, 3), y réstalas de 36.' }, 'Tres parejas; las otras 33 no.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Urna A: 3 rojas de 6. Urna B: 4 rojas de 10. Pon la probabilidad de roja en cada una.', { slots: fila('urna A', 'urna B'), fichas: ['1/2', '2/5', '3/4', '1/3', '4/6'], meta: ['1/2', '2/5'], alto: 96, pista: 'Divide entre todas las bolas de su urna.' }, 'B tiene más rojas, pero A es más probable.')],
  ], 'Parte del total, entre 0 y 1, y lo contrario completa.');

  xpLec('icf-ma-azar-4', [
    ['¿Sobre quiénes?',
      xpMira('dibujo', 'Empecemos por la idea: la pregunta dice **entre quiénes** se escoge.', { dib: entre, v: { g: 0, rt: 10, rb: 10, bt: 1, f: 0, s: 0 }, alto: 200 }, [
        ['Entre todos, la probabilidad de una mujer es 10 de 20.', { g: 1 }, '$\\tfrac{10}{20}$'],
        ['Entre todos, con gafas: 6 de 20.', { f: 1 }, '$\\tfrac{6}{20}$'],
        ['Entre las mujeres, con gafas: 4 de 10.', { f: 2, bt: 0 }, '$\\tfrac{4}{10}$'],
        ['Entre los de gafas, mujer: 4 de 6.', { rt: 4, rb: 2, bt: 1 }, '$\\tfrac46$'],
        ['El mismo 4, sobre totales distintos.', { s: 1 }],
      ], 'Primero di entre quiénes se escoge: ese es el total.'),
      xpHaz('fichas', 'De 30 trabajan 12 de noche; de esos, 3 en moto. Pon la de moto **entre los de la noche** y la de noche **entre todos**.', { slots: fila('moto | noche', 'noche'), fichas: ['1/4', '2/5', '1/10', '3/30', '12/3'], meta: ['1/4', '2/5'], alto: 96, pista: 'La primera se divide entre 12.' }, '$\\tfrac{3}{12} = \\tfrac14$ y $\\tfrac{12}{30} = \\tfrac25$.')],
    ['Con o sin devolver',
      xpMira('dibujo', 'Segunda idea: si no se devuelve, la **segunda vez** cambia.', { dib: bolsa, v: { n: 5, k: 3, t: '' }, alto: 176 }, [
        ['Tres naranjas de cinco.', { t: '3/5' }],
        ['Saco una y la devuelvo: sigue igual.', { t: 'otra vez 3/5' }, '$\\tfrac35 \\cdot \\tfrac35$'],
        ['Saco una naranja y la guardo.', { n: 4, k: 2, t: 'quedan 2 de 4' }],
        ['Ahora la segunda es 2 de 4.', {}, '$\\tfrac35 \\cdot \\tfrac24$'],
        ['Cambian los dos números: las que sirven y el total.', {}],
      ], 'Sin devolver hay una menos en el total, y quizá una menos que sirve.'),
      xpHaz('fichas', '4 rojas y 4 blancas. Sale una roja y **no** se devuelve. Pon la probabilidad de otra roja y de blanca.', { slots: fila('otra roja', 'blanca'), fichas: ['3/7', '4/7', '4/8', '3/8', '1/2'], meta: ['3/7', '4/7'], alto: 96, pista: 'Quedan 7 bolas.' }, 'Quedan 3 rojas y 4 blancas de 7.')],
    ['Al menos uno',
      xpMira('dibujo', 'Tercera idea: «al menos uno» es **todo menos ninguno**.', { dib: cuadro, v: { i: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Uno acierta con un medio y otro con un cuarto.', { i: 1 }],
        ['Fallan con un medio y tres cuartos.', { a: 1 }],
        ['Que fallen los dos: se multiplica.', { c: 1 }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
        ['Lo demás es que acierte alguno.', { d: 1 }, '$1 - \\tfrac38 = \\tfrac58$'],
        ['Sumar los aciertos contaría dos veces cuando aciertan ambos.', { e: 1 }],
      ], 'Alguno = 1 − ninguno.'),
      xpHaz('fichas', 'Dos focos fallan con 1/3 cada uno, sin afectarse. Pon la de que fallen ambos y la de que alguno sirva.', { slots: fila('fallan ambos', 'alguno sirve'), fichas: ['1/9', '8/9', '2/3', '4/9', '1/6'], meta: ['1/9', '8/9'], alto: 96, pista: 'Multiplica los fallos y réstalo de 1.' }, '$\\tfrac13 \\cdot \\tfrac13 = \\tfrac19$ y $1 - \\tfrac19$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '2 verdes y 4 azules; se sacan dos **sin devolver**. Pon la de azul primero y la de dos azules.', { slots: fila('1.ª azul', 'dos azules'), fichas: ['2/3', '2/5', '4/9', '3/5', '7/6'], meta: ['2/3', '2/5'], alto: 96, pista: 'Después de una azul quedan cinco bolas: ¿cuántas son azules?' }, '$\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
  ], 'Entre quiénes, qué queda y todo menos ninguno.');
}
;
//#archivo js/explora-icf-ma-3-pasos.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde contar
// parejas en una tabla, ordenar en fila, qué es la probabilidad y cómo se lee una tabla con totales, hasta las trampas que más
// salen (sumar en vez de multiplicar, contar con orden lo que no lo tiene, casos que no son igual de probables, el total equivocado).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Bolsa: k rojas (de color) entre n bolas.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 50 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fc')).join('') + K.t(170, 150, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const camisa = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${[[-14, -9], [-6, -13], [0, -8], [6, -13], [14, -9], [10, -2], [7, -3], [7, 13], [-7, 13], [-7, -3], [-10, -2]].map(([a, b]) => `${XPK.n(x + a * e)} ${XPK.n(y + b * e)}`).join(' L')} Z"/>`;
  const gorra = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Q${XPK.n(x - 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x)} ${XPK.n(y - 11 * e)} Q${XPK.n(x + 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x + 12 * e)} ${XPK.n(y + 5 * e)} L${XPK.n(x + 19 * e)} ${XPK.n(y + 8 * e)} L${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Z"/>`;
  // Camisas en las filas y gorras en las columnas: cada casilla es una pinta.
  const combos = (v, K) => {
    const CX = c => 180 + 84 * c, FY = f => 96 + 44 * f, ropa = ['ff', 'fa', 'fg'], cubre = ['fk', 'fM'];
    let h = '';
    h += K.f(v.h, K.r(10, FY(0) - 21, 306, 42, 'fg', 10) + K.r(CX(0) - 40, 16, 80, 204, 'fa', 10));
    for (let f = 0; f < 3; f++) for (let c = 0; c < 2; c++) {
      const k = f * 2 + c;
      h += K.f(v.g, K.r(CX(c) - 37, FY(f) - 19, 74, 38, 'fc', 8)) + K.f(clip(v.n - k), camisa(CX(c) - 15, FY(f), ropa[f]) + gorra(CX(c) + 14, FY(f), cubre[c], 0.9));
    }
    h += K.f(v.i, ['gorra 1', 'gorra 2'].map((n, c) => gorra(CX(c) - 3, 40, cubre[c]) + K.t(CX(c), 66, n, 's')).join('') +
      ['naranja', 'azul', 'dorada'].map((n, f) => K.t(18, FY(f) + 4, n, 's', 'start') + camisa(96, FY(f), ropa[f])).join(''));
    h += K.f(v.g * (1 - 2 * v.i), K.t(170, 40, 'filas por columnas', 'tm'));
    h += K.f(v.n, K.t(60, 44, `pintas: ${Math.round(v.n)}`, 'b ta'));
    return h + K.f(v.x, K.t(170, 238, '3 · 2 = 6', 'b to'));
  };
  // Una clave de tres dígitos: al quitar el 7 de cada rueda quedan las que no tienen ninguno.
  const clave7 = (v, K) => {
    const sin = v.x > 0.5;
    let h = '';
    [66, 170, 274].forEach(cx => {
      let s = K.r(cx - 46, 14, 92, 62, 'fc', 10);
      s += K.f(1 - 2 * v.t, K.t(cx, 55, '?', 'B tm'));
      let d = '';
      for (let k = 0; k < 10; k++) { const x = cx - 32 + 16 * (k % 5), y = 40 + 24 * Math.floor(k / 5); d += (k === 7 ? K.f(v.x, K.r(x - 8, y - 14, 16, 19, 'ff', 4)) : '') + K.t(x, y, k, 's') + (k === 7 ? K.f(v.x, K.l(x - 8, y + 5, x + 8, y - 14, 'lf gr')) : ''); }
      h += K.f(v.s, s + K.f(2 * v.t - 1, d + K.t(cx, 94, `${sin ? 9 : 10} opciones`, `s ${sin ? 'tf' : 'ta'}`)));
    });
    h += K.f(v.e * (1 - 2 * v.t), VV.chip(70, 118, '7 2 5', 'fa') + VV.chip(170, 118, '4 7 7', 'fg') + VV.chip(270, 118, '7 7 7', 'ff') + K.t(170, 154, 'un 7, dos o tres: muchos casos', 's tm'));
    h += K.f(2 * v.t - 1, K.t(170, 122, sin ? 'sin 7: 9 · 9 · 9 = 729' : 'todas: 10 · 10 · 10 = 1 000', `b ${sin ? 'tf' : 'ta'}`));
    h += K.f(v.d, K.r(30, 146, 280, 24, 'fc', 6) + K.r(234, 146, 76, 24, 'fF', 6) + K.t(132, 188, '729 sin ningún 7', 's tm') + K.t(272, 188, '271 con 7', 's tf'));
    return h + K.f(v.a, `<rect class="xl lg gr" x="231" y="142" width="82" height="32" rx="8"/>` + K.t(170, 216, '1 000 − 729 = 271', 'b to'));
  };
  // Tres libros pasan a tres puestos: cada vez queda una opción menos.
  const estante = (v, K) => {
    const X = i => 90 + 80 * i, sube = [v.a, v.b, v.c], puestos = sube.filter(x => x > 0.5).length;
    let h = K.f(v.s, [0, 1, 2].map(i => `<rect class="xl lm d" x="${X(i) - 18}" y="38" width="36" height="66" rx="5"/>`).join('') + K.l(52, 108, 288, 108, 'gr'));
    h += K.f(v.a, K.t(X(0), 28, '3', 'b ta')) + K.f(v.b, K.t(X(1), 28, '2', 'b tg')) + K.f(v.c, K.t(X(2), 28, '1', 'b tf'));
    h += K.f(v.l * (1 - 2 * v.g), K.l(52, 200, 288, 200, 'lm'));
    [0, 1, 2].forEach(i => { const y = mez(142, 42, sube[i]); h += K.f(v.l, K.r(X(i) - 14, y, 28, 56, ['fa', 'fg', 'ff'][i], 5) + K.t(X(i), y + 34, 'ABC'[i], 'b')); });
    h += K.f(v.l * (1 - 2 * v.c), K.t(34, 130, `quedan ${3 - puestos}`, 's tm', 'start'));
    h += K.f(2 * v.c - 1, K.t(170, 134, v.g > 0.5 ? '3! = 3 · 2 · 1 = 6' : '3 · 2 · 1 = 6', 'b to'));
    let o = '';
    ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'].forEach((s, k) => {
      const x = 70 + 100 * (k % 3), y = 148 + 28 * Math.floor(k / 3);
      let m = '';
      [...s].forEach((n, i) => { m += K.r(x - 33 + 23 * i, y, 20, 22, ['fa', 'fg', 'ff']['ABC'.indexOf(n)], 4) + K.t(x - 23 + 23 * i, y + 16, n, 's'); });
      o += K.f(clip(v.g * 6 - k), m);
    });
    return h + o;
  };
  // Cinco amigos en fila: primero uno fijo; después dos amarrados como un bloque.
  const amarrados = (v, K) => {
    const X = s => 50 + 60 * s, t = clip(v.sw), arco = 17 * Math.sin(Math.PI * t), Y = 84;
    let h = K.f(v.l, `<rect class="xl lg gr" x="${X(0) - 22}" y="${Y - 24}" width="44" height="48" rx="8"/>` + K.t(X(0), 132, 'fija', 's tg') + K.l(92, 116, 308, 116, 'la') + K.t(200, 136, '4! = 24', 'b ta'));
    h += K.f(v.j, `<rect class="xf fg" x="22" y="${Y - 34}" width="116" height="68" rx="30"/>` + K.t(80, 40, 'bloque', 's tg'));
    h += K.f(v.n, VV.bola(X(1) - 60 * t, Y - arco, 16, 'fa', 'A') + VV.bola(X(0) + 60 * t, Y + arco, 16, 'ff', 'B') + ['C', 'D', 'E'].map((n, i) => VV.bola(X(i + 2), Y, 16, 'fc', n)).join(''));
    h += K.f(v.k, [80, 170, 230, 290].map((x, i) => K.t(x, 140, `pieza ${i + 1}`, 's tm')).join('') + K.t(170, 164, '4 piezas: 4! = 24', 'b ta'));
    h += K.f(v.j * (1 - v.sw), K.t(80, 20, 'dentro: 2 maneras', 's tg'));
    return h + K.f(v.t, K.t(170, 202, '24 · 2 = 48', 'B to'));
  };
  // Dos monedas distintas: cuatro casos igual de fáciles.
  const monedas = (v, K) => {
    const moneda = (x, y, r, cara, tono) => K.c(x, y, r, tono) + K.c(x, y, r * 0.72, 'fn') + K.t(x, y + (r > 18 ? 6 : 4), cara, r > 18 ? 'b' : 's');
    let h = K.f(v.c, `<g class="xv-flota">${moneda(130, 42, 24, 'C', v.d > 0.5 ? 'fa' : 'fc')}</g><g class="xv-flota" style="--xd:-1.4s">${moneda(210, 42, 24, 'S', v.d > 0.5 ? 'fg' : 'fc')}</g>`);
    h += K.f(v.d, K.t(130, 86, '1.ª', 's ta') + K.t(210, 86, '2.ª', 's tg'));
    h += K.f(v.t, VV.chip(64, 122, '2 caras', 'fc') + VV.chip(170, 122, 'una y una', 'fc') + VV.chip(276, 122, '2 sellos', 'fc') + K.t(170, 168, '¿1/3 cada uno? es trampa', 'tf'));
    ['CC', 'CS', 'SC', 'SS'].forEach((s, i) => { const x = 50 + 80 * i; h += K.f(clip(v.f * 4 - i), K.r(x - 33, 108, 66, 40, 'fc', 9) + moneda(x - 15, 128, 12, s[0], 'fa') + moneda(x + 15, 128, 12, s[1], 'fg')); });
    h += K.f(v.m, `<rect class="xl lf gr" x="93" y="100" width="154" height="56" rx="14"/>` + K.t(170, 176, 'una y una: 2 casos', 'tf'));
    return h + K.f(v.r, K.t(170, 206, '2 de 4 = 1/2', 'b to'));
  };
  // Tablas de doble entrada: tres filas por tres columnas.
  const TX = c => 130 + 74 * c, TY = f => 62 + 40 * f;
  const tabla = (K, filas, cols, celdas, ver) => {
    let h = cols.map((n, c) => K.t(TX(c), 30, n, c === 2 ? 's tg' : 's')).join('');
    filas.forEach((n, f) => { h += K.t(10, TY(f) + 5, n, f === 2 ? 's tg' : 's', 'start'); cols.forEach((_, c) => { h += K.r(TX(c) - 34, TY(f) - 17, 68, 34, 'fc', 7); }); });
    return { fondo: h, cifras: () => celdas.map((d, i) => K.f(ver(i), K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, d, 'b'))).join('') };
  };
  const celda = (K, f, c, tono) => K.r(TX(c) - 34, TY(f) - 17, 68, 34, tono, 7);
  const jornadas = (v, K) => {
    const T = tabla(K, ['usa bus', 'no usa', 'total'], ['mañana', 'tarde', 'total'], T4, () => v.n);
    let h = T.fondo + K.f(v.a, celda(K, 0, 0, 'fa'));
    h += K.f(v.s, celda(K, 0, 0, 'fa') + celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    h += K.f(v.c, celda(K, 0, 0, 'fa') + celda(K, 1, 0, 'fa') + celda(K, 2, 0, 'fg'));
    h += K.f(v.u, celda(K, 2, 2, 'fg') + `<rect class="xl lo gr xv-late" x="${TX(2) - 28}" y="${TY(2) - 13}" width="56" height="26" rx="6"/>`);
    h += T.cifras();
    const dice = v.u > 0.5 ? ['en total: 60 estudiantes', 'ta'] : v.c > 0.5 ? ['columna: 12 + 18 = 30', 'tg'] : v.s > 0.5 ? ['fila: 12 + 8 = 20', 'tg'] : v.a > 0.5 ? ['mañana y usa bus: 12', 'ta'] : ['bus según la jornada', 'tm'];
    return K.f(v.t, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };
  const huecos = (v, K) => {
    const val = ['9', '6', '15', '11', '14', '25', '20', '20', '40'], llave = { 1: v.k1, 3: v.k3, 4: v.k4, 5: v.k5 };
    const T = tabla(K, ['con gafas', 'sin gafas', 'total'], ['niñas', 'niños', 'total'], val, i => (i in llave ? 2 * llave[i] - 1 : 1));
    let h = T.fondo + K.f(v.hh, `<rect class="xf fg" x="${K.n(TX(v.hx) - 34)}" y="${K.n(TY(v.hy) - 17)}" width="68" height="34" rx="7"/>`);
    h += K.f(v.p, celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    for (const i of [1, 3, 4, 5]) h += K.f(1 - 2 * llave[i], K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, '?', 'b tm'));
    h += T.cifras();
    const dice = v.p > 0.5 ? ['niño, entre los de gafas: 6/15', 'to'] : v.k5 > 0.5 ? ['11 + 14 = 25', 'tg'] : v.k4 > 0.5 ? ['20 − 6 = 14', 'tg'] : v.k3 > 0.5 ? ['20 − 9 = 11', 'tg'] : v.k1 > 0.5 ? ['15 − 9 = 6', 'tg'] : ['faltan datos: usa los totales', 'tm'];
    return K.f(v.n, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };

  xpAmplia('icf-ma-azar-1', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: contar parejas en una tabla',
        xpMira('dibujo', 'Contar combinaciones es contar **casillas**: cada fila es una opción de una cosa y cada columna, una opción de la otra.', { dib: combos, v: { g: 0, i: 0, h: 0, n: 0, x: 0 }, alto: 244 }, [
          ['En «Regla de tres directa e inversa» viste que un rectángulo de 4 por 6 tiene 24 cuadros.', { g: 1 }],
          ['Contar combinaciones es lo mismo. Tienes 3 camisas y 2 gorras.', { i: 1 }],
          ['Cada fila es una camisa y cada columna, una gorra.', { h: 1 }],
          ['Cada casilla es una pinta: camisa naranja con la gorra 1, por ejemplo.', { n: 1 }],
          ['Se cuentan las casillas: 3 filas por 2 columnas, 6 pintas.', { n: 6, h: 0 }, '$3 \\cdot 2 = 6$'],
          ['Contar una por una sirve con pocas; multiplicar sirve siempre.', { x: 1 }],
        ], 'Cada pareja posible es una casilla: filas por columnas.'),
        xpHaz('rejilla', 'Hay 4 jugos y 3 empanadas. Marca **todas** las combinaciones de un jugo con una empanada.', { f: 4, c: 3, filas: ['mora', 'lulo', 'mango', 'piña'], cols: ['carne', 'pollo', 'queso'], meta: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 4 \\cdot 3$`, dice: c => `${c.filter(x => x === 1).length} combinaciones marcadas.` }, '$4 \\cdot 3 = 12$ combinaciones.')],
    ],
    despues: [
      ['Más difícil: al menos uno',
        xpMira('dibujo', 'Cuando piden «**al menos uno**», casi siempre es más fácil contar **todo** y quitar lo que **no** sirve.', { dib: clave7, v: { s: 0, e: 0, t: 0, x: 0, d: 0, a: 0 }, alto: 224 }, [
          ['Una clave tiene 3 dígitos del 0 al 9. ¿Cuántas tienen al menos un 7?', { s: 1 }],
          ['Contarlas directo es enredado: un 7, dos 7 o tres 7, en distintos puestos.', { e: 1 }],
          ['Mejor contar todas: 10 opciones en cada puesto, 1 000 claves.', { t: 1 }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
          ['Ahora las que no tienen ningún 7: quedan 9 opciones en cada puesto.', { x: 1 }, '$9 \\cdot 9 \\cdot 9 = 729$'],
          ['Las que tienen algún 7 son el resto.', { d: 1 }, '$1\\,000 - 729 = 271$'],
          ['Al menos uno: todas menos las que no tienen ninguno.', { a: 1 }],
        ], 'Al menos uno = todos los casos − los que no tienen ninguno.'),
        xpHaz('fichas', 'Una placa lleva 2 letras de entre A, B, C, D y E, que se pueden repetir. Pon cuántas hay en total y cuántas tienen **al menos una A**.', { slots: fila('total', 'con alguna A'), fichas: ['25', '9', '16', '10', '5'], meta: ['25', '9'], alto: 96, pista: 'Cuenta todas y quita las que no tienen ninguna A: sin A quedan 4 letras por puesto.' }, '$5 \\cdot 5 = 25$, sin A $4 \\cdot 4 = 16$, y $25 - 16 = 9$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un restaurante ofrece 3 sopas, 5 platos fuertes y 2 postres. Un almuerzo lleva sopa, plato y postre. ¿Cuántos almuerzos distintos hay?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 + 5 + 2 = 10'], ['3 · 5 · 2 = 30'], ['3 · 5 = 15, porque el postre no cambia el almuerzo.'], ['5 · 2 = 10, porque la sopa siempre se sirve.']] }, [
        ['Un almuerzo lleva tres decisiones: una sopa, y un plato, y un postre.', {}],
        ['A suma: eso contaría escoger una sola cosa de todo el menú.', { luz: [0], nota: { 0: 'suma' } }],
        ['C y D dejan por fuera una decisión, y cada una cambia el almuerzo.', { luz: [2, 3], nota: { 2: 'falta una', 3: 'falta una' } }],
        ['Cada sopa va con cada plato, y cada pareja con cada postre: se multiplica.', {}],
        ['B: 3 por 5 por 2 son 30 almuerzos. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$3 \\cdot 5 \\cdot 2 = 30$'],
      ], 'Cuenta las decisiones: si son varias seguidas, multiplica todas.'),
      xpHaz('hoja', 'Para ir al colegio, Ana puede ir a pie por 3 caminos o en bus por 2 rutas. Subraya de cuántas maneras puede ir.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['6, porque 3 · 2 = 6.'], ['5, porque escoge una sola manera: a pie o en bus.'], ['3, porque a pie es lo más común.'], ['2, porque son dos medios de transporte.']], pista: 'Pregúntate si Ana toma una decisión o dos para hacer el viaje.' }, 'Una sola elección entre los dos grupos: $3 + 2 = 5$.')],
    cierre: 'Varias decisiones se multiplican, una sola elección suma, y al menos uno es todo menos ninguno.',
  });

  xpAmplia('icf-ma-azar-2', {
    conecta: 'icf-ma-azar-1',
    desde: [
      ['Desde cero: ordenar en fila',
        xpMira('dibujo', 'Ordenar cosas en fila es tomar **decisiones seguidas**, y en cada puesto queda **una opción menos**.', { dib: estante, v: { l: 0, s: 0, a: 0, b: 0, c: 0, g: 0 }, alto: 204 }, [
          ['En la lección anterior viste que una decisión y otra se multiplican.', { l: 1 }],
          ['Ordenar tres libros en un estante son tres decisiones seguidas.', { s: 1 }],
          ['Para el primer puesto hay 3 libros.', { a: 1 }],
          ['Para el segundo quedan 2, porque uno ya se usó.', { b: 1 }],
          ['Para el último queda 1. En total hay 6 órdenes.', { c: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
          ['A 3 · 2 · 1 se le llama 3 factorial, y se escribe 3!.', { g: 1 }, '$3! = 6$'],
        ], 'n cosas en fila: n · (n − 1) · … · 1, que se escribe n!.'),
        xpHaz('fichas', 'Cinco fotos van en una fila de 5 marcos. Pon las opciones del **primer** marco y el **total** de órdenes.', { slots: fila('primer marco', 'total'), fichas: ['5', '120', '25', '60', '15'], meta: ['5', '120'], alto: 96, pista: 'En cada marco queda una foto menos. Multiplica hasta llegar a 1.' }, '$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.')],
    ],
    despues: [
      ['Más difícil: filas con condiciones',
        xpMira('dibujo', 'Si alguien tiene un puesto **obligado**, se fija primero. Si dos deben ir **juntos**, se amarran como un bloque.', { dib: amarrados, v: { n: 0, sw: 0, l: 0, j: 0, k: 0, t: 0 }, alto: 214 }, [
          ['Cinco amigos se toman una foto en fila. ¿Y si Ana debe ir primera?', { n: 1 }],
          ['Su puesto ya está decidido: los otros 4 se ordenan libres.', { sw: 1, l: 1 }, '$4! = 24$'],
          ['Ahora Ana y Beto deben quedar juntos. Se amarran como un solo bloque.', { l: 0, j: 1 }],
          ['Quedan 4 piezas, el bloque y 3 amigos, que se ordenan de 24 maneras.', { k: 1 }],
          ['Dentro del bloque puede ir Ana y Beto, o Beto y Ana: 2 maneras.', { sw: 0 }],
          ['En total, 24 por 2: 48 fotos con los dos juntos.', { t: 1 }, '$24 \\cdot 2 = 48$'],
        ], 'Fija lo obligado, amarra lo que va junto y cuenta lo demás.'),
        xpHaz('fichas', 'Cuatro libros van en un estante. Pon cuántos órdenes hay si el de arte va **al final**, y cuántos si en cambio dos libros deben ir **juntos**.', { slots: fila('arte al final', 'dos juntos'), fichas: ['6', '12', '24', '4', '8'], meta: ['6', '12'], alto: 96, pista: 'Con el de arte fijo se ordenan 3. Con el bloque hay 3 piezas, y el bloque se voltea.' }, '$3! = 6$ y $3! \\cdot 2 = 12$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'De 8 estudiantes se escogen 2 para representar al curso, con los mismos deberes. Camilo dice que hay 56 maneras. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque hay 8 para el primero y 7 para el segundo.'], ['No, porque cada pareja se contó dos veces: son 28.'], ['No, porque son 8 + 7 = 15.'], ['Sí, porque 8 · 7 = 56 siempre da las parejas.']] }, [
        ['Pregunta primero si importa el orden. Los dos tienen los mismos deberes.', {}],
        ['No importa: Ana y Beto es la misma pareja que Beto y Ana.', {}],
        ['A da una razón cierta, 8 por 7, pero concluye mal: contó con orden.', { luz: [0], nota: { 0: 'contó con orden' } }],
        ['D generaliza: 8 · 7 cuenta parejas con orden, no grupos.', { luz: [3], nota: { 3: 'siempre' } }],
        ['C suma, y con dos decisiones seguidas nunca se suma.', { luz: [2], nota: { 2: 'suma' } }],
        ['B divide entre los 2 órdenes de cada pareja. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$56 \\div 2 = 28$'],
      ], 'Decide si importa el orden antes de leer las razones de cada opción.'),
      xpHaz('hoja', 'De 6 canciones, una emisora escoge 3 para un concurso, sin orden. Rita dice que hay 120 maneras. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Sí, porque 6 · 5 · 4 = 120.'], ['No: son 120 entre 2, o sea 60.'], ['No: cada grupo de 3 se contó 6 veces, así que son 20.'], ['Sí, porque el orden de las canciones siempre importa.']], pista: 'Si el orden no importa, ¿de cuántas maneras se puede ordenar un mismo grupo de 3?' }, 'Un grupo de 3 se ordena de $3! = 6$ maneras: $120 \\div 6 = 20$.')],
    cierre: 'En fila, n factorial; con condiciones, fija y amarra; sin orden, divide entre los órdenes del grupo.',
  });

  xpAmplia('icf-ma-azar-3', {
    conecta: 'icf-ma-azar-2',
    desde: [
      ['Desde cero: qué es la probabilidad',
        xpMira('dibujo', 'La **probabilidad** mide qué tan fácil es que algo pase cuando no sabes qué va a salir. Se calcula **contando**.', { dib: bolsa, v: { n: 10, k: 0, t: '' }, alto: 170 }, [
          ['En la lección de permutaciones aprendiste a contar todos los casos posibles.', {}],
          ['Algo es aleatorio cuando no sabes qué va a salir, como sacar una bola sin mirar.', {}],
          ['Los casos posibles son todo lo que puede salir: aquí, 10 bolas.', { t: '10 posibles' }],
          ['Los favorables son los que te sirven. Si quieres roja, hay 3 rojas.', { k: 3, t: '3 favorables' }],
          ['La probabilidad es favorables entre posibles: 3 de 10.', { t: '3 de 10' }, '$\\tfrac{3}{10} = 0.3 = 30\\,\\%$'],
          ['Fracción, decimal o porcentaje: es el mismo número dicho de tres formas.', {}],
        ], 'Probabilidad = casos favorables ÷ casos posibles.'),
        xpHaz('fichas', 'Se lanza un dado normal. Pon los casos posibles, los favorables a «sale un número mayor que 4» y la probabilidad.', { slots: fila('posibles', 'favorables', 'probabilidad'), fichas: ['6', '2', '1/3', '4', '1/2'], meta: ['6', '2', '1/3'], alto: 96, pista: 'Mayores que 4 son los que pasan del 4: el 4 no cuenta.' }, 'Sirven el 5 y el 6: $\\tfrac26 = \\tfrac13$.')],
    ],
    despues: [
      ['Más difícil: casos igual de probables',
        xpMira('dibujo', 'Para dividir favorables entre posibles, los casos tienen que ser **igual de probables**. Si no, la cuenta engaña.', { dib: monedas, v: { c: 0, t: 0, d: 0, f: 0, m: 0, r: 0 }, alto: 216 }, [
          ['Se lanzan dos monedas. ¿Qué tan probable es que salga una cara y un sello?', { c: 1 }],
          ['Tentación: hay tres resultados, dos caras, mixto y dos sellos. Entonces 1/3. Trampa.', { t: 1 }],
          ['Piensa las monedas como distintas: la primera y la segunda.', { t: 0, d: 1 }],
          ['Salen cuatro casos, todos igual de fáciles.', { f: 1 }],
          ['El mixto sale de dos maneras: cara y sello, o sello y cara.', { m: 1 }],
          ['Entonces es 2 de 4, la mitad, no un tercio.', { r: 1 }, '$\\tfrac24 = \\tfrac12$'],
        ], 'Los casos deben ser igual de probables: separa la primera de la segunda.'),
        xpHaz('fichas', 'Se lanzan tres monedas. Pon cuántos casos hay en total y la probabilidad de que salgan **exactamente dos caras**.', { slots: fila('casos', 'dos caras'), fichas: ['8', '3/8', '6', '1/3', '3/6'], meta: ['8', '3/8'], alto: 96, pista: 'Cada moneda tiene 2 caras. El sello puede quedar en la primera, la segunda o la tercera.' }, '$2 \\cdot 2 \\cdot 2 = 8$ casos, y 3 tienen dos caras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una ruleta tiene 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál afirmación es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Rojo es más probable que azul: 4 de 8 frente a 3 de 8.'], ['La probabilidad de verde es 1/3, porque hay tres colores.'], ['La de azul es 3/5, porque hay 3 azules y 5 que no.'], ['Si salió rojo tres veces, ahora es más probable azul.']] }, [
        ['Primero los casos posibles: 8 casillas iguales. Ese es el total.', {}],
        ['B cuenta colores, no casillas, y los colores no son igual de probables.', { luz: [1], nota: { 1: 'cuenta colores' } }],
        ['C divide entre las que no sirven. Siempre se divide entre el total.', { luz: [2], nota: { 2: 'mal total' } }],
        ['D cree que la ruleta recuerda. Cada giro empieza igual que el primero.', { luz: [3], nota: { 3: 'sin memoria' } }],
        ['A compara 4 de 8 con 3 de 8, sobre el mismo total. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Divide siempre entre el total de casos igual de probables.'),
      xpHaz('hoja', 'Una caja tiene 5 lápices negros, 3 rojos y 2 azules. Se saca uno sin mirar. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La de rojo es 3/7, porque hay 3 rojos y 7 que no.'], ['La de azul es 1/3, porque hay tres colores.'], ['La de negro es 1/2, porque son 5 de 10.'], ['Si salen dos negros y se devuelven, el siguiente será rojo seguro.']], pista: 'Cuenta todos los lápices de la caja: ese es el total de casos posibles.' }, 'Hay 10 lápices y 5 son negros: $\\tfrac{5}{10} = \\tfrac12$.')],
    cierre: 'Favorables entre posibles, con casos igual de probables; y el azar no tiene memoria.',
  });

  const T4 = ['12', '8', '20', '18', '22', '40', '30', '30', '60'];
  xpAmplia('icf-ma-azar-4', {
    conecta: 'icf-ma-azar-3',
    desde: [
      ['Desde cero: una tabla con totales',
        xpMira('dibujo', 'Las preguntas de este tema casi siempre traen una **tabla de doble entrada con totales**. Antes de calcular, hay que saber leerla.', { dib: jornadas, v: { t: 0, n: 0, a: 0, s: 0, c: 0, u: 0 }, alto: 200 }, [
          ['En la lección anterior viste que la probabilidad es favorables entre posibles.', { t: 1 }],
          ['Esta tabla cuenta 60 estudiantes según su jornada y si usan bus.', { n: 1 }],
          ['Cada casilla de adentro cruza dos cosas: 12 son de la mañana y usan bus.', { a: 1 }],
          ['La última columna suma cada fila: 20 usan bus en total.', { a: 0, s: 1 }, '$12 + 8 = 20$'],
          ['La última fila suma cada columna: 30 son de la mañana.', { s: 0, c: 1 }, '$12 + 18 = 30$'],
          ['Y la esquina es el total de todos: 60 estudiantes.', { c: 0, u: 1 }],
        ], 'Adentro, los cruces; en los bordes, los totales; en la esquina, todos.'),
        xpHaz('rejilla', 'Toca la casilla que dice cuántos estudiantes de la **tarde** **no** usan bus.', { f: 3, c: 3, filas: ['usa bus', 'no usa', 'total'], cols: ['mañana', 'tarde', 'total'], izq: 70, celda: i => T4[i], unoAUno: true, meta: [4] }, 'Fila «no usa», columna «tarde»: son 22.')],
    ],
    despues: [
      ['Más difícil: completar la tabla',
        xpMira('dibujo', 'A veces la tabla llega **incompleta**. Con los totales se llenan los huecos restando, y después se calcula.', { dib: huecos, v: { n: 0, k1: 0, k3: 0, k4: 0, k5: 0, p: 0, hx: 1, hy: 0, hh: 0 }, alto: 200 }, [
          ['A veces la tabla llega incompleta. Los totales ayudan a llenarla.', { n: 1 }],
          ['Con gafas hay 15 y 9 son niñas: los niños con gafas son 6.', { k1: 1, hh: 1 }, '$15 - 9 = 6$'],
          ['Las niñas son 20 y 9 tienen gafas: 11 niñas sin gafas.', { k3: 1, hx: 0, hy: 1 }, '$20 - 9 = 11$'],
          ['Los niños son 20 y 6 tienen gafas: 14 niños sin gafas.', { k4: 1, hx: 1 }, '$20 - 6 = 14$'],
          ['Sin gafas en total hay 11 más 14: 25. Y cuadra, porque 15 + 25 = 40.', { k5: 1, hx: 2 }],
          ['Entre los de gafas, la probabilidad de niño es 6 de 15.', { p: 1, hh: 0 }, '$\\tfrac{6}{15} = \\tfrac25$'],
        ], 'Llena los huecos restando de los totales y revisa que todo cuadre.'),
        xpHaz('fichas', 'De 50 clientes, 30 pagan con tarjeta. Compraron ropa 25, y 18 de ellos con tarjeta. Pon los de ropa en efectivo y la de tarjeta **entre** los de ropa.', { slots: fila('ropa, efectivo', 'tarjeta | ropa'), fichas: ['7', '18/25', '18/30', '12', '25/50'], meta: ['7', '18/25'], alto: 96, pista: 'Los de ropa son 25: ese es el total de la segunda pregunta.' }, '$25 - 18 = 7$ y $\\tfrac{18}{25}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se encuestó a 80 personas: 30 viven en el campo, y de ellas 12 tienen moto. Si se escoge al azar una persona **del campo**, ¿qué probabilidad hay de que tenga moto?', { letras: ['A', 'B', 'C', 'D'], paras: [['12/80'], ['12/30'], ['30/80'], ['12/50, porque 50 no viven en el campo.']] }, [
        ['La frase clave es «una persona del campo»: el total ya no son las 80.', {}],
        ['A divide entre todos: sería la de campo y moto entre los 80.', { luz: [0], nota: { 0: 'total de todos' } }],
        ['C es la probabilidad de vivir en el campo: responde otra pregunta.', { luz: [2], nota: { 2: 'otra pregunta' } }],
        ['D divide entre los que no son del campo: el grupo equivocado.', { luz: [3], nota: { 3: 'otro grupo' } }],
        ['B toma las 12 con moto entre las 30 del campo. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$\\tfrac{12}{30} = \\tfrac25$'],
      ], 'Busca la frase que dice entre quiénes se escoge: ese es el total.'),
      xpHaz('hoja', 'En una caja hay 4 jugos de mora y 2 de lulo. Se sacan dos **sin devolver**. Subraya la probabilidad de que los dos sean de mora.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['4/6 · 4/6 = 4/9'], ['4/6 · 3/5 = 2/5'], ['4/6 + 3/5'], ['2/6 · 1/5']], pista: 'Después de sacar el primero, ¿cuántos jugos quedan en la caja y cuántos son de mora?' }, 'Quedan 5 jugos y 3 de mora: $\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
    cierre: 'Lee entre quiénes se escoge, llena la tabla con los totales y, sin devolver, cambia el total.',
  });
}
;
//#archivo js/explora-icf-ma-4.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de b × h en cuadros de 20, con su triángulo (f) y la punta en x.
  const rect = (v, K) => { const u = 18, x0 = 60, y0 = 160, b = v.b * u, h = v.h * u; let s = K.r(x0, y0 - h, b, h, 'fn', 2);
    for (let i = 1; i < v.b - 0.01; i++) s += K.l(x0 + i * u, y0 - h, x0 + i * u, y0, 'ls'); for (let j = 1; j < v.h - 0.01; j++) s += K.l(x0, y0 - j * u, x0 + b, y0 - j * u, 'ls');
    return s + K.f(v.f, K.p([[x0, y0], [x0 + b, y0], [x0 + v.x * u, y0 - h]], 'fa')) + K.t(x0 + b / 2, 182, Math.round(v.b), 's tm') + K.t(x0 - 14, y0 - h / 2, Math.round(v.h), 's tm') + K.t(190, 16, v.t || '', 'ta'); };
  // Trapecio de bases B y b y el rectángulo del promedio (f).
  const trap = (v, K) => { const u = 16, c = 170, B = v.B * u / 2, b = v.k * u / 2, m = (v.B + v.k) * u / 4; return K.p([[c - B, 150], [c + B, 150], [c + b, 70], [c - b, 70]], 'fa') + K.f(v.f, K.r(c - m, 70, 2 * m, 80, 'fg', 0)) + K.t(c, 168, Math.round(v.B), 's tm') + K.t(c, 60, Math.round(v.k), 's tm') + K.t(c, 24, v.t || '', 'ta'); };
  // Círculo de radio r (u = 12) con sector a grados.
  const circ = (v, K) => K.c(170, 92, v.r * 12, 'fn') + K.sec(170, 92, v.r * 12, 0, v.a, 'fa') + K.c(170, 92, v.q * 12, 'fF') + K.l(170, 92, 170 + v.r * 12, 92, 'lg') + K.t(170 + v.r * 6, 84, `r = ${Math.round(v.r)}`, 's') + K.t(170, 186, v.t || '', 'ta');
  // Figura compuesta: casa.
  const casa = (v, K) => K.r(110, 90, 120, 70, 'fa', 0) + K.p([[110, 90], [230, 90], [170, 90 - v.t0]], 'fg') + K.f(v.f, K.r(110, 30, 120, 130, '', 0) + K.p([[110, 30], [170, 30], [110, 90]], 'fF') + K.p([[230, 30], [170, 30], [230, 90]], 'fF')) + K.t(170, 182, v.t || '', 'ta');
  const pila = (v, K) => K.caja([170, 170], 20, 4, 3, v.c, 'fa') + K.t(60, 40, v.t || '', 'ta', 'start');
  // Cilindro y cono de igual base; n: tercios llenos.
  const cono = (v, K) => K.p([[60, 40], [140, 40], [100, 160]], 'fg') + K.r(200, 40, 80, 120, 'fn', 4) + K.r(200, 160 - v.n * 40, 80, v.n * 40, 'fa', 2) + K.t(100, 180, 'cono', 's tm') + K.t(240, 180, 'cilindro', 's tm') + K.t(170, 20, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un cubo de 2 m: sus seis caras desarmadas suman la piel y por dentro caben ocho metros cúbicos de mil litros.
  const piel = (v, K) => {
    const u = 24, I = (x, y, z) => K.iso([80, 108], u, x, y, z);
    let h = K.caja([80, 108], u, 2, 2, 2, 'fa') + K.f(v.f * (1 - v.v), K.p([I(0, 0, 0), I(2, 0, 0), I(2, 0, 2), I(0, 0, 2)], 'fG')) + K.t(80, 128, 'lado: 2 m', 's tm');
    h += K.f(v.f * (1 - 5 * v.n), K.t(244, 64, 'una cara', 's tm') + K.t(244, 94, '2 · 2 = 4', 'b tg'));
    const caras = [[190, 52], [222, 52], [254, 52], [286, 52], [222, 20], [222, 84]];
    caras.forEach(([x, y], i) => { h += K.f(clip(v.n * 6 - i), K.r(x, y, 30, 30, 'fg', 3) + K.t(x + 15, y + 20, '4', 's')); });
    h += K.f(clip(v.n * 6 - 5), K.t(254, 140, 'piel: 6 · 4 = 24 m²', 'tg'));
    h += K.f(v.v, K.t(80, 148, 'dentro: 8 m³', 'ta'));
    let l = '';
    for (let i = 0; i < 8; i++) l += K.f(clip(v.l * 8 - i), K.r(46 + 32 * i, 158, 24, 22, 'fa', 3) + K.t(58 + 32 * i, 193, '1 m³', 's tm'));
    h += l + K.f(v.l, K.t(170, 214, '8 · 1 000 = 8 000 litros', 'b ta'));
    return h + K.f(v.c, K.t(170, 234, '1 litro = 1 000 cm³', 's tm'));
  };

  xpLec('icf-ma-medida-1', [
    ['Borde y superficie',
      xpMira('dibujo', 'Empecemos por la idea: **rodear** no es lo mismo que **cubrir**.', { dib: rect, v: { b: 8, h: 5, f: 0, x: 4, t: '' }, alto: 196 }, [
        ['Cubrir: ocho cuadros por fila, cinco filas.', { t: 'área: 40' }, '$8 \\cdot 5 = 40$'],
        ['Rodear: se suman los cuatro lados.', { t: 'perímetro: 26' }, '$2 \\cdot (8 + 5) = 26$'],
        ['Con el mismo borde, otro rectángulo: 10 por 3.', { b: 10, h: 3, t: 'perímetro: 26' }],
        ['Y su área es otra, aunque el borde no cambió.', { t: 'área: 30' }, '$10 \\cdot 3 = 30$'],
        ['El borde no decide la superficie.', {}],
      ], 'Perímetro: se rodea, en metros. Área: se cubre, en metros cuadrados.'),
      xpHaz('fichas', 'Una cancha mide 12 m por 7 m. Pon su borde y su superficie.', { slots: fila('borde (m)', 'superficie (m²)'), fichas: ['38', '84', '19', '48', '24'], meta: ['38', '84'], alto: 96, pista: 'El borde suma los cuatro lados; la superficie multiplica.' }, '$2 \\cdot 19 = 38$ y $12 \\cdot 7 = 84$.')],
    ['Medio rectángulo',
      xpMira('dibujo', 'Segunda idea: el triángulo es **la mitad** de su rectángulo.', { dib: rect, v: { b: 8, h: 6, f: 0, x: 3, t: '' }, alto: 196 }, [
        ['El rectángulo tiene 48 cuadros.', { t: '48' }],
        ['El triángulo ocupa la mitad: 24.', { f: 1, t: '24' }, '$\\tfrac{8 \\cdot 6}{2} = 24$'],
        ['Si la punta se corre a un lado, sigue valiendo 24.', { x: 7 }],
        ['Solo importan la base y la altura.', { x: 1 }],
        ['La altura va derecha, nunca por el lado inclinado.', {}],
      ], 'Triángulo: base por altura entre 2.'),
      xpHaz('dibujo', 'La base mide 10. Mueve la altura hasta que el triángulo tenga área **25**.', { dib: (v, K) => rect({ b: 10, h: v.h, f: 1, x: 4 }, K), v: { h: 2 }, metas: { h: 5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 7, paso: 1, et: 'altura' }], lee: v => `$10 \\cdot ${v.h} \\div 2 = ${5 * v.h}$`, dice: () => 'Es la mitad del rectángulo.' }, '$10 \\cdot 5 \\div 2 = 25$.')],
    ['El promedio de las bases',
      xpMira('dibujo', 'Tercera idea: un trapecio vale lo mismo que un rectángulo con el **promedio** de sus bases.', { dib: trap, v: { B: 14, k: 6, f: 0, t: '' }, alto: 180 }, [
        ['Una base mide 14 y la otra, 6.', {}],
        ['A mitad de camino está el 10.', { t: 'promedio: 10' }, '$(14 + 6) \\div 2 = 10$'],
        ['Las puntas que sobran llenan los huecos.', { f: 1 }],
        ['Con altura 5, el área es 50.', { t: 'área: 50' }, '$10 \\cdot 5 = 50$'],
        ['Y un rombo: la mitad del rectángulo de sus diagonales.', {}],
      ], 'Trapecio: promedio de bases por altura. Rombo: diagonales entre 2.'),
      xpHaz('fichas', 'Un trapecio tiene bases 11 y 5 y altura 4. Pon el promedio de las bases y el área.', { slots: fila('promedio', 'área'), fichas: ['8', '32', '16', '64', '220'], meta: ['8', '32'], alto: 96, pista: 'Suma las bases, parte en dos y multiplica por la altura.' }, '$(11 + 5) \\div 2 = 8$ y $8 \\cdot 4 = 32$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A un cuadrado de lado 3 se le triplican los lados. Pon por cuánto se multiplican su borde y su área.', { slots: fila('borde', 'área'), fichas: ['3', '9', '6', '27', '12'], meta: ['3', '9'], alto: 96, pista: 'Calcula el borde y el área antes y después.' }, 'Borde: 12 a 36, por 3. Área: 9 a 81, por 9.')],
  ], 'Rodear suma lados; cubrir cuenta cuadros; y si los lados crecen, el área crece más.');

  xpLec('icf-ma-medida-2', [
    ['El círculo',
      xpMira('dibujo', 'Empecemos por la idea: el borde mide $2\\pi r$ y la superficie, $\\pi r^2$.', { dib: circ, v: { r: 3, a: 0, q: 0, t: '' }, alto: 200 }, [
        ['Radio 3: el borde mide seis veces π.', { t: 'borde: 6π' }, '$2 \\cdot 3 = 6$'],
        ['La superficie mide nueve veces π.', { a: 360, t: 'área: 9π' }, '$3 \\cdot 3 = 9$'],
        ['Con radio 6, el borde se duplica.', { r: 6, t: 'borde: 12π' }, '$2 \\cdot 6 = 12$'],
        ['Pero la superficie se hace cuatro veces mayor.', { t: 'área: 36π' }, '$6 \\cdot 6 = 36$'],
        ['Una rueda que da una vuelta avanza su borde.', { t: '1 vuelta = 12π' }],
      ], 'Borde 2πr, superficie πr². Una vuelta avanza el borde.'),
      xpHaz('fichas', 'Un disco tiene **diámetro** 10. Pon su borde y su superficie, contados en π.', { slots: fila('borde', 'superficie'), fichas: ['10', '25', '20', '100', '5'], meta: ['10', '25'], alto: 96, pista: 'El radio es la mitad del diámetro.' }, 'Radio 5: borde $10\\pi$ y superficie $25\\pi$.')],
    ['Partes y anillos',
      xpMira('dibujo', 'Segunda idea: un sector es **una fracción**; un anillo, **una resta**.', { dib: circ, v: { r: 6, a: 90, q: 0, t: '' }, alto: 200 }, [
        ['Noventa grados son un cuarto de la vuelta.', { t: '90 de 360 = un cuarto' }, '$90 \\div 360 = \\tfrac14$'],
        ['Un cuarto de 36π son 9π.', { t: '9π' }, '$36 \\div 4 = 9$'],
        ['Con 180 grados es la mitad: 18π.', { a: 180, t: '18π' }],
        ['Ahora un anillo: se quita un círculo de radio 3.', { a: 360, q: 3, t: '36π − 9π' }, '$36 - 9 = 27$'],
        ['Se restan las superficies, nunca los radios.', { t: '27π' }],
      ], 'Sector: fracción del círculo. Anillo: afuera menos adentro.'),
      xpHaz('dibujo', 'El círculo mide $36\\pi$. Abre el sector hasta que mida **15π**.', { dib: (v, K) => circ({ r: 6, a: v.a, q: 0 }, K), v: { a: 60 }, metas: { a: 150 }, alto: 260, manijas: [{ k: 'a', min: 30, max: 330, paso: 30, et: 'grados' }], lee: v => `$36 \\cdot ${v.a} \\div 360 = ${v.a / 10}$`, dice: () => '¿Qué fracción del círculo es?' }, '15 de 36 son cinco de cada doce partes: 150°.')],
    ['Sumar piezas o quitar sobras',
      xpMira('dibujo', 'Tercera idea: una figura rara se **corta** en piezas o se **completa**.', { dib: casa, v: { t0: 60, f: 0, t: '' }, alto: 200 }, [
        ['La pared mide 12 por 7: son 84.', { t: 'pared: 84' }, '$12 \\cdot 7 = 84$'],
        ['El techo es un triángulo de base 12 y altura 6.', { t: 'techo: 36' }, '$\\tfrac{12 \\cdot 6}{2} = 36$'],
        ['Sumando las dos piezas: 120.', { t: '84 + 36 = 120' }],
        ['También: la caja completa mide 12 por 13.', { f: 1, t: 'caja: 156' }, '$12 \\cdot 13 = 156$'],
        ['Y sobran dos esquinas de 18: quedan 120.', { t: '156 − 36 = 120' }],
      ], 'Suma las piezas o quita lo que sobra: da igual.'),
      xpHaz('fichas', 'A una placa de 9 por 6 se le quita un cuadrado de lado 3 en una esquina. Pon lo que se quita y lo que queda.', { slots: fila('se quita', 'queda'), fichas: ['9', '45', '12', '42', '54'], meta: ['9', '45'], alto: 96, pista: 'El cuadrado mide lado por lado.' }, '$3 \\cdot 3 = 9$ y $54 - 9 = 45$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un jardín redondo de radio 4 m lleva alrededor un camino de 1 m de ancho. Pon, en π, el área del jardín y la del camino.', { slots: fila('jardín', 'camino'), fichas: ['16', '9', '25', '1', '8'], meta: ['16', '9'], alto: 96, pista: 'El borde de afuera del camino tiene radio 5.' }, '$16\\pi$ y $25\\pi - 16\\pi = 9\\pi$.')],
  ], 'Borde, superficie, fracción de la vuelta y afuera menos adentro.');

  xpLec('icf-ma-medida-3', [
    ['Por capas',
      xpMira('dibujo', 'Empecemos por la idea: el volumen es **una capa repetida**.', { dib: pila, v: { c: 1, t: '' }, alto: 190 }, [
        ['Una capa de 4 por 3 tiene doce cubos.', { t: '12' }, '$4 \\cdot 3 = 12$'],
        ['Con tres capas ya hay treinta y seis.', { c: 3, t: '36' }, '$12 \\cdot 3 = 36$'],
        ['Con cinco capas hay sesenta cubos.', { c: 5, t: '60' }, '$12 \\cdot 5 = 60$'],
        ['Con un cilindro es igual: base redonda por altura.', {}, '$\\pi r^2 \\cdot h$'],
        ['Radio 2 y altura 5: veinte veces π.', {}, '$4 \\cdot 5 = 20$'],
      ], 'Prisma o cilindro: área de la base por altura.'),
      xpHaz('dibujo', 'Cada capa es de 4 por 3. Apila hasta tener **48** cubos.', { dib: pila, v: { c: 1 }, metas: { c: 4 }, alto: 250, manijas: [{ k: 'c', min: 1, max: 6, paso: 1, et: 'capas' }], lee: v => `$12 \\cdot ${v.c} = ${12 * v.c}$`, dice: () => 'Cada capa tiene doce.' }, '$48 \\div 12 = 4$.')],
    ['La tercera parte',
      xpMira('dibujo', 'Segunda idea: un cono llena **un tercio** del cilindro de igual base y altura.', { dib: cono, v: { n: 0, t: '' }, alto: 192 }, [
        ['Tienen la misma base y la misma altura.', {}],
        ['Se vacía un cono: un tercio del cilindro.', { n: 1, t: 'un tercio' }],
        ['Se vacía otro cono: ya van dos tercios.', { n: 2, t: 'dos tercios' }],
        ['Con el tercero el cilindro queda lleno.', { n: 3, t: 'lleno' }],
        ['Igual pasa con la pirámide y su prisma.', {}, '$\\tfrac13 \\cdot base \\cdot h$'],
        ['Y una esfera justa llena dos tercios de su cilindro.', { n: 2, t: 'esfera: dos tercios' }],
      ], 'Cono y pirámide: un tercio. Esfera: dos tercios de su cilindro.'),
      xpHaz('fichas', 'Un cilindro mide $30\\pi$. Pon, en π, el cono y la esfera justa de igual base y altura.', { slots: fila('cono', 'esfera'), fichas: ['10', '20', '15', '30', '60'], meta: ['10', '20'], alto: 96, pista: 'Un tercio y dos tercios.' }, '$30 \\div 3 = 10$ y el doble, 20.')],
    ['Piel y litros',
      xpMira('dibujo', 'Tercera idea: la **piel** suma caras y la **capacidad** se pasa a litros.', { dib: piel, v: { f: 0, n: 0, v: 0, l: 0, c: 0 }, alto: 244 }, [
        ['Un cubo de 2 metros: cada cara mide 4.', { f: 1 }, '$2 \\cdot 2 = 4$'],
        ['Tiene seis caras: su piel mide 24.', { n: 1 }, '$6 \\cdot 4 = 24$'],
        ['Su volumen es de ocho metros cúbicos.', { v: 1 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
        ['Cada metro cúbico tiene mil litros.', { l: 1 }, '$8 \\cdot 1\\,000 = 8\\,000$'],
        ['Y un litro son mil centímetros cúbicos.', { c: 1 }],
      ], 'Piel: suma de caras. 1 m³ = 1 000 L; 1 L = 1 000 cm³.'),
      xpHaz('fichas', 'Una caja mide 3 por 2 de base y 4 de alto, en metros. Pon su piel y los litros que caben.', { slots: fila('piel (m²)', 'litros'), fichas: ['52', '24000', '26', '2400', '24'], meta: ['52', '24000'], alto: 96, pista: 'Las caras son 6, 12 y 8, cada una dos veces.' }, '$2 \\cdot 26 = 52$ y $24 \\cdot 1\\,000 = 24\\,000$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A una caja de 2 por 3 por 5 se le duplican las tres medidas. Pon el volumen de antes y por cuánto se multiplica.', { slots: fila('antes', 'se multiplica por'), fichas: ['30', '8', '2', '6', '4'], meta: ['30', '8'], alto: 96, pista: 'Se duplica tres veces: largo, ancho y alto.' }, '$2 \\cdot 3 \\cdot 5 = 30$ y $2 \\cdot 2 \\cdot 2 = 8$.')],
  ], 'Capas, tercios, caras y litros: con eso se mide cualquier recipiente.');
}
;
//#archivo js/explora-icf-ma-4-pasos.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es medir
// (palito y cuadrito), radio, diámetro y π, y qué es el volumen, hasta las trampas que más salen (perímetro frente a área, m² a
// cm², radio frente a diámetro, m³ a litros) y el formato del examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de 5 por 3 en cuadros de 28: `lado` resalta el borde de abajo; k cuadros pintados.
  const malla = (v, K) => {
    const u = 28, x0 = 100, y0 = 140; let h = '';
    for (let i = 0; i < 15; i++) h += K.r(x0 + (i % 5) * u, y0 - (Math.floor(i / 5) + 1) * u, u, u, i < Math.round(v.k) ? 'fa' : 'fc', 0);
    if (v.lado) { h += K.l(x0, y0, x0 + 5 * u, y0, 'lg gr'); for (let i = 0; i <= 5; i++) h += K.l(x0 + i * u, y0 - 5, x0 + i * u, y0 + 5, 'lg'); }
    if (v.uno) h += K.r(x0, y0 - u, u, u, 'fA', 0);
    return h + K.t(x0 + 2.5 * u, y0 + 22, '5 m', 's tm') + K.t(x0 - 10, y0 - 1.5 * u + 4, '3 m', 's tm', 'end') + K.t(170, 22, v.t || '', 'ta');
  };
  // Un metro cuadrado partido en 10 × 10; las primeras f filas pintadas.
  const metro = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(110 + (i % 10) * 12, 24 + Math.floor(i / 10) * 12, 12, 12, Math.floor(i / 10) < Math.round(v.f) ? 'fa' : 'fc', 0);
    return h + K.t(170, 162, '100 cm', 's tm') + K.t(102, 88, '100 cm', 's tm', 'end') + K.t(240, 80, v.t || '', 'ta', 'start');
  };
  // Círculo de radio 3 (u = 12): radio, diámetro y el borde estirado, medido en diámetros.
  const circulo = (v, K) => {
    const c = [170, 66], r = 36; let h = K.c(c[0], c[1], r, 'fc') + K.c(c[0], c[1], 3, 'fk');
    if (v.r) h += K.l(c[0], c[1], c[0] + r, c[1], 'lg gr') + K.t(c[0] + r / 2, c[1] - 6, v.rr || 'r = 3', 's tg');
    if (v.d) h += K.l(c[0] - r, c[1] + 0.1, c[0] + r, c[1] + 0.1, 'lf gr') + K.t(c[0], c[1] + 18, v.dd || 'd = 6', 's tf');
    if (v.e) {
      const L = Math.PI * 2 * r, x0 = 170 - L / 2;
      h += K.l(x0, 140, x0 + L, 140, 'la gr');
      for (let k = 0; k <= 3; k++) h += K.l(x0 + k * 2 * r, 134, x0 + k * 2 * r, 146, 'lf') + (k < 3 ? K.t(x0 + (k + 0.5) * 2 * r, 160, 'd', 's tf') : '');
      h += K.t(x0 + L + 5, 145, '+0.14', 's tm', 'start');
    }
    return h + K.t(170, 186, v.t || '', 'ta');
  };
  // Caja de a × b × c cubitos.
  const caja = (v, K) => K.caja([150, 150], 22, v.a, v.b, v.c, 'fa') + K.t(270, 40, v.t || '', 'ta', 'middle');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un metro cúbico: cien centímetros en cada dirección, así que el cambio de unidad va al cubo.
  const alcubo = (v, K) => {
    let h = K.f(v.q, K.caja([90, 128], 40, 1, 1, 1, 'fa', false) + K.t(90, 38, '1 m³', 'b ta'));
    h += K.f(v.a, K.t(46, 142, '100 cm', 's tg') + K.t(136, 142, '100 cm', 's tg') + K.t(132, 90, '100 cm', 's tg', 'start') + K.t(252, 46, '100 · 100 · 100', 'b tg'));
    h += K.f(v.b, K.t(252, 80, '1 000 000 cm³', 'b ta')) + K.f(v.l, K.t(252, 116, '= 1 000 litros', 'b to'));
    let r = K.l(24, 196, 84, 196, 'la gr') + K.t(54, 230, 'largo: 100', 's') + K.r(140, 164, 44, 44, 'fa', 3) + K.t(162, 230, 'área: 100²', 's') +
      K.caja([268, 210], 26, 1, 1, 1, 'fa', false) + K.t(268, 230, 'volumen: 100³', 's');
    return h + K.f(v.r, r);
  };

  // ---------------------------------------------- figuras de «Así lo pregunta el examen» (escena hoja: dib(K, n), 340 de ancho)
  // Rectángulo de w por h metros a escala u, con sus medidas. n: 1 cubre (área), 2 resalta dos lados, 3 rodea los cuatro.
  const lote = (w, h, u, cuenta) => (K, n) => {
    const W = w * u, H = h * u, x = 170 - W / 2, y = 22;
    let s = K.r(x, y, W, H, n === 1 ? 'fa' : 'fc', 0) + K.pl([[x, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y]], 'lm');
    if (n === 2) s += K.pl([[x, y + H], [x + W, y + H], [x + W, y]], 'lf gr');
    if (n === 3) s += K.pl([[x, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y]], 'lg gr');
    if (n && cuenta) s += K.t(170, y + H / 2 + 5, cuenta[n - 1], 's ta');
    return s + K.t(170, y + H + 18, `${w} m`, 's tg') + K.t(x - 8, y + H / 2 + 4, `${h} m`, 's tg', 'end');
  };
  // Cuadrado de lado `lado` con un círculo de diámetro d en el centro. n: 1 radio y diámetro, 2 lo que sobra.
  const placa = (lado, d, u, unidad, cl = ['fc', 'fn']) => (K, n) => {
    const S = lado * u, x = 170 - S / 2, y = 10, R = d * u / 2, cy = y + S / 2;
    let s = K.r(x, y, S, S, n === 2 ? 'fa' : cl[0], 0) + K.c(170, cy, R, n === 2 ? 'fc' : cl[1]) + K.c(170, cy, R, 'fn lm') + K.pl([[x, y], [x + S, y], [x + S, y + S], [x, y + S], [x, y]], 'lm');
    if (n === 1) s += K.l(170 - R, cy, 170 + R, cy, 'lf gr') + K.l(170, cy, 170, cy - R, 'lg gr') + K.t(174, cy - R / 2 + 4, `r = ${d / 2}`, 's tg', 'start') + K.t(170, cy + 18, `d = ${d}`, 's tf');
    else if (n === 2) s += K.t(x - 8, y + 16, 'sobra', 's ta', 'end');
    else s += K.l(170 - R, cy, 170 + R, cy, 'lm d') + K.t(170, R < 30 ? cy - R - 6 : cy - 6, `${d} ${unidad}`, 's tg');
    return s + K.t(170, y + S + 18, `${lado} ${unidad}`, 's tg');
  };
  // Tanque cilíndrico de radio 1 m y alto 2 m. n: 1 el 2 es la altura, 2 un cono adentro, 3 la base por la altura.
  const tanque = (K, n) => {
    const cx = 170, yb = 132, rx = 44, ry = 12, H = 92, yt = yb - H;
    const el = (y, cls) => `<ellipse class="xf ${cls}" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    let s = el(yb, n === 3 ? 'fa' : 'fc') + K.r(cx - rx, yt, 2 * rx, H, 'fc', 0) + el(yt, 'fc') + K.l(cx - rx, yt, cx - rx, yb, 'lm') + K.l(cx + rx, yt, cx + rx, yb, 'lm');
    s += `<ellipse class="xl lm" cx="${cx}" cy="${yb}" rx="${rx}" ry="${ry}"/>`;
    if (n === 2) s += K.pl([[cx - rx, yt], [cx, yb], [cx + rx, yt]], 'lf d') + K.t(cx, yt + 34, 'cono', 's tf');
    s += K.l(cx, yb, cx + rx, yb, 'lg gr') + K.t(cx + rx / 2, yb + ry + 16, '1 m', 's tg');
    s += K.l(cx + rx + 16, yt, cx + rx + 16, yb, n === 1 ? 'lf gr' : 'lm') + K.t(cx + rx + 22, (yt + yb) / 2 + 4, n === 1 ? '2 m de alto' : '2 m', n === 1 ? 's tf' : 's tg', 'start');
    if (n === 3) s += K.t(cx - rx - 10, yb + 4, 'base', 's ta', 'end');
    return s;
  };
  // Piscina de 5 por 3 por 1.2 m en isométrica.
  const piscina = K => {
    const o = [168, 132], u = 22, I = (x, y, z) => K.iso(o, u, x, y, z);
    const mid = (P, Q, dx, dy) => [(P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy];
    const a = mid(I(0, 0, 0), I(5, 0, 0), 8, 16), b = mid(I(0, 0, 0), I(0, 3, 0), -10, 16), c = mid(I(0, 3, 0), I(0, 3, 1.2), -8, 4);
    return K.caja(o, u, 5, 3, 1.2, 'ag2', false) + K.t(a[0], a[1], '5 m', 's tg') + K.t(b[0], b[1], '3 m', 's tg') + K.t(c[0], c[1], '1.2 m', 's tg', 'end');
  };

  xpAmplia('icf-ma-medida-1', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: medir con palitos y cuadritos',
        xpMira('dibujo', '**Medir** es contar cuántas veces cabe una unidad. Para un borde la unidad es un palito; para una superficie, un cuadrito.', { dib: malla, v: { k: 0, lado: 0, uno: 0, t: '' }, alto: 180 }, [
          ['En la lección de cuadrados viste que filas por columnas cuentan los cuadritos.', {}],
          ['Medir es contar cuántas veces cabe una unidad. Para un borde, un palito de 1 m.', { lado: 1 }],
          ['El lado de abajo mide 5 palitos: 5 metros.', { lado: 1, t: 'borde: metros' }],
          ['Para una superficie, la unidad es un cuadrito de 1 m por 1 m: un metro cuadrado.', { uno: 1, lado: 0, t: '1 m²' }],
          ['Aquí caben 5 por 3 cuadritos: 15 metros cuadrados.', { k: 15, uno: 0, t: '15 m²' }, '$5 \\cdot 3 = 15$'],
          ['Metros para bordes, metros cuadrados para superficies: nunca se mezclan.', { k: 15, lado: 1 }],
        ], 'Borde en metros (m), superficie en metros cuadrados (m²).'),
        xpHaz('hoja', 'Se va a comprar **guardaescoba**, la tira que va pegada a lo largo del borde del piso. Subraya qué hay que medir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El área del piso, en m².'], ['El perímetro del piso, en m.'], ['El volumen del cuarto, en m³.']], pista: 'La tira no cubre el piso: va pegada al borde, alrededor.' }, 'La tira rodea el cuarto: se mide el perímetro, en metros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de área',
        xpMira('dibujo', 'Un metro tiene 100 cm, pero un **metro cuadrado** no tiene 100 cm². Mira por qué.', { dib: metro, v: { f: 0, t: '' }, alto: 176 }, [
          ['Un metro tiene 100 centímetros. ¿Cuántos centímetros cuadrados tiene un metro cuadrado?', {}],
          ['Tentación: decir 100. Pero un metro cuadrado es un cuadrado de 100 por 100.', {}],
          ['Cada fila del dibujo son 100 cuadritos de 1 cm², y hay 100 filas.', { f: 1, t: '100' }],
          ['En total, 100 por 100: 10 000 centímetros cuadrados.', { f: 10, t: '10 000' }, '$100 \\cdot 100 = 10\\,000$'],
          ['Al pasar áreas, el cambio de unidad se eleva al cuadrado.', {}, '$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$'],
        ], '1 m² = 100 · 100 = 10 000 cm²: en área el cambio va al cuadrado.'),
        xpHaz('fichas', 'Una baldosa mide 50 cm por 50 cm. Pon su área en cm² y cuántas baldosas cubren **1 m²**.', { slots: fila('área (cm²)', 'en 1 m²'), fichas: ['2 500', '4', '100', '2', '250'], meta: ['2 500', '4'], alto: 96, pista: 'Un metro cuadrado tiene 10 000 cm². ¿Cuántas veces cabe la baldosa?' }, '$50 \\cdot 50 = 2\\,500$ y $10\\,000 \\div 2\\,500 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lote rectangular mide 20 m por 10 m. Para cercarlo con una vuelta de alambre, Lucía compra 200 m. ¿Hizo bien la cuenta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 20 · 10 = 200.'], ['No, porque la cerca rodea el lote: 2 · (20 + 10) = 60 m.'], ['No, porque bastan 30 m: 20 + 10.'], ['Sí, porque un lote grande necesita mucho alambre.']], figura: { alto: 140, alt: 'Un lote rectangular de 20 m por 10 m.', dib: lote(20, 10, 9, ['20 · 10: cubre', '20 + 10: dos lados', '20 + 10 + 20 + 10']) } }, [
        ['Antes de leer las opciones: cercar es rodear, así que se pide el perímetro.', {}],
        ['Se suman los cuatro lados: 60 m. Entonces la respuesta es No.', {}, '$20 + 10 + 20 + 10 = 60$'],
        ['A multiplica: eso es el área, la superficie, en metros cuadrados.', { luz: [0], nota: { 0: 'es el área' }, fig: 1 }],
        ['C suma solo dos lados: le falta la otra mitad del borde.', { luz: [2], nota: { 2: 'dos lados' }, fig: 2 }],
        ['D da una razón que suena bien, pero no sale de ninguna cuenta.', { luz: [3], nota: { 3: 'sin cuenta' }, fig: 0 }],
        ['B rodea los cuatro lados. Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }],
      ], 'Decide primero si la situación pide rodear o cubrir.'),
      xpHaz('hoja', 'Un salón de 8 m por 5 m se cubrirá con baldosas de 1 m². Diego dice que necesita 26 baldosas. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 · (8 + 5) = 26.'], ['No, necesita 40, porque cubrir es contar cuadros: 8 · 5.'], ['No, necesita 13: 8 + 5.'], ['Sí, porque las baldosas se ponen por el borde.']], figura: { alto: 140, alt: 'Un salón rectangular de 8 m por 5 m.', dib: lote(8, 5, 18) }, pista: 'Las baldosas cubren todo el piso. ¿Eso es rodear o cubrir?' }, 'Cubrir es área: $8 \\cdot 5 = 40$ baldosas.')],
    cierre: 'Rodear suma lados en metros; cubrir cuenta cuadros en m²; y 1 m² son 10 000 cm².',
  });

  xpAmplia('icf-ma-medida-2', {
    conecta: 'icf-ma-medida-1',
    desde: [
      ['Desde cero: radio, diámetro y π',
        xpMira('dibujo', 'El círculo no tiene lados. Para medirlo se usan su **radio**, su **diámetro** y un número especial: **π**.', { dib: circulo, v: { r: 0, d: 0, e: 0, t: '' }, alto: 196 }, [
          ['En la lección de perímetro y área viste que rodear suma lados y cubrir cuenta cuadros.', {}],
          ['El círculo no tiene lados. Su centro es el punto del medio.', { t: 'centro' }],
          ['El radio va del centro hasta el borde. Aquí mide 3.', { r: 1, t: 'radio' }],
          ['El diámetro cruza de borde a borde por el centro: son dos radios, 6.', { r: 1, d: 1, t: 'diámetro = 2 radios' }],
          ['Si estiras el borde, mide un poco más de 3 diámetros: unas 3.14 veces.', { d: 1, e: 1, t: 'borde ≈ 3.14 diámetros' }],
          ['Ese número, 3.14…, se llama π. Por eso el borde es π por el diámetro.', { d: 1, e: 1, t: 'borde = π · d' }, '$\\pi \\cdot 6 = 2\\pi \\cdot 3$'],
        ], 'Diámetro = 2 radios; el borde del círculo mide π por el diámetro.'),
        xpHaz('fichas', 'Una rueda tiene **radio** 20 cm. Pon su diámetro y lo que avanza en una vuelta, con $\\pi \\approx 3.14$.', { slots: fila('diámetro', 'una vuelta (cm)'), fichas: ['40', '125.6', '62.8', '10', '1256'], meta: ['40', '125.6'], alto: 96, pista: 'El diámetro son dos radios. En una vuelta, la rueda avanza su borde.' }, '$d = 40$ y $3.14 \\cdot 40 = 125.6$ cm.')],
    ],
    despues: [
      ['Más difícil: radio frente a diámetro',
        xpMira('dibujo', 'La trampa más común con círculos: el problema da el **diámetro** y la fórmula del área pide el **radio**.', { dib: circulo, v: { r: 0, d: 1, e: 0, dd: 'd = 30 cm', t: '' }, alto: 196 }, [
          ['Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', {}],
          ['La fórmula del área usa el radio, no el diámetro: primero se parte en dos.', { r: 1, rr: 'r = 15', t: 'radio 15' }],
          ['El área es π por 15 al cuadrado: 225π cm².', { r: 1, rr: 'r = 15', t: '225π' }, '$\\pi \\cdot 15^2 = 225\\pi$'],
          ['Quien usa el 30 obtiene 900π: cuatro veces más. Trampa.', { t: '900π: trampa' }, '$30^2 = 900$'],
          ['Dos pizzas de 20 cm de diámetro, con radio 10, dan 200π entre las dos.', { t: '2 · 100π' }, '$2 \\cdot \\pi \\cdot 10^2 = 200\\pi$'],
          ['Una sola de 30 cm, con 225π, trae más que las dos de 20.', { t: '225π > 200π' }],
        ], 'Si te dan el diámetro, pártelo en dos antes de usar πr².'),
        xpHaz('fichas', 'Un tapete redondo mide **4 m de diámetro**. Pon su radio y su área, contada en π.', { slots: fila('radio (m)', 'área (en π)'), fichas: ['2', '4', '16', '8', '1'], meta: ['2', '4'], alto: 96, pista: 'Parte el diámetro en dos y eleva ese número al cuadrado.' }, 'Radio 2: $\\pi \\cdot 2^2 = 4\\pi$ m².')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A una lámina cuadrada de 10 cm de lado se le recorta el círculo más grande posible. ¿Cuál expresión da el área que **sobra**, en cm²?', { letras: ['A', 'B', 'C', 'D'], paras: [['100 − 25π'], ['100 − 100π'], ['40 − 10π'], ['100 − 10π']], figura: { alto: 158, alt: 'Una lámina cuadrada de 10 cm de lado con el círculo más grande que cabe adentro.', dib: placa(10, 10, 12, 'cm') } }, [
        ['Sobra el cuadrado menos el círculo: hay que hallar las dos áreas.', {}],
        ['El cuadrado de lado 10 tiene 100 cm².', {}, '$10 \\cdot 10 = 100$'],
        ['El círculo más grande toca los cuatro lados: su diámetro es 10 y su radio, 5.', { fig: 1 }],
        ['B usa 10 como radio: confunde el radio con el diámetro.', { luz: [1], nota: { 1: 'diámetro' } }],
        ['C resta bordes y D usa π por el diámetro, la fórmula del borde. No son áreas.', { luz: [2, 3], nota: { 2: 'bordes', 3: 'borde' } }],
        ['A resta π por 5 al cuadrado. Es la correcta.', { luz: [0], nota: { 0: 'correcta' }, fig: 2 }, '$100 - 25\\pi \\approx 21.5$'],
      ], 'En una figura compuesta, halla cada pieza con su fórmula y luego suma o resta.'),
      xpHaz('hoja', 'Un parque cuadrado de 20 m de lado tiene en el centro una fuente redonda de **6 m de diámetro**. Subraya el área de prado que queda, en m².', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['400 − 36π'], ['400 − 9π'], ['80 − 6π'], ['400 − 6π']], figura: { alto: 158, alt: 'Un parque cuadrado de 20 m de lado con una fuente redonda de 6 m de diámetro en el centro.', dib: placa(20, 6, 6, 'm', ['su', 'ag']) }, pista: 'La fuente da el diámetro. ¿Qué número va al cuadrado en el área del círculo?' }, 'Radio 3: $400 - 9\\pi$ m² de prado.')],
    cierre: 'El radio es la mitad del diámetro; el área usa el radio al cuadrado, y lo compuesto se suma o se resta.',
  });

  xpAmplia('icf-ma-medida-3', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es el volumen',
        xpMira('dibujo', 'El **volumen** es cuánto espacio ocupa algo. Se mide con **cubitos**, como el área se medía con cuadritos.', { dib: caja, v: { a: 1, b: 1, c: 1, t: '' }, alto: 176 }, [
          ['En la lección de círculos viste que el área del círculo es π por el radio al cuadrado.', {}],
          ['El volumen es cuánto espacio ocupa algo. Se mide con cubitos.', {}],
          ['Un cubito de 1 cm de largo, ancho y alto es un centímetro cúbico: 1 cm³.', { t: '1 cm³' }],
          ['Una caja de 3 por 2 por 2 se llena con 12 cubitos: 12 cm³.', { a: 3, b: 2, c: 2, t: '12 cm³' }, '$3 \\cdot 2 \\cdot 2 = 12$'],
          ['La capacidad es cuánto líquido cabe adentro de un recipiente.', { t: 'capacidad' }],
          ['Un cubo de 10 cm de lado guarda justo 1 litro: 1 000 cm³.', { t: '1 L = 1 000 cm³' }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
        ], 'Volumen en cubitos (cm³, m³); capacidad en litros: 1 L = 1 000 cm³.'),
        xpHaz('fichas', 'Un cartón de leche mide 10 cm por 10 cm de base y 20 cm de alto. Pon su volumen en cm³ y en litros.', { slots: fila('cm³', 'litros'), fichas: ['2 000', '2', '200', '20', '0.2'], meta: ['2 000', '2'], alto: 96, pista: 'Multiplica las tres medidas. Cada 1 000 cm³ es un litro.' }, '$10 \\cdot 10 \\cdot 20 = 2\\,000$ cm³: 2 litros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de volumen',
        xpMira('dibujo', 'Así como 1 m² son 10 000 cm², un **metro cúbico** guarda muchísimos centímetros cúbicos: el cambio va **al cubo**.', { dib: alcubo, v: { q: 0, a: 0, b: 0, l: 0, r: 0 }, alto: 238 }, [
          ['Un metro tiene 100 cm. ¿Cuántos cm³ tiene un metro cúbico?', { q: 1 }],
          ['Un metro cúbico es un cubo de 100 por 100 por 100 centímetros.', { a: 1 }],
          ['Son 100 por 100 por 100: un millón de centímetros cúbicos.', { b: 1 }, '$100^3 = 1\\,000\\,000$'],
          ['Cada litro son 1 000 cm³, así que en 1 m³ caben 1 000 litros.', { l: 1 }, '$1\\,000\\,000 \\div 1\\,000 = 1\\,000$'],
          ['Largo: por 100. Área: por 100 al cuadrado. Volumen: por 100 al cubo.', { r: 1 }],
        ], '1 m³ = 1 000 000 cm³ = 1 000 litros.'),
        xpHaz('fichas', 'Un tanque de **2 m³** se llena con baldes de 10 litros. Pon los litros del tanque y cuántos baldes hacen falta.', { slots: fila('litros', 'baldes'), fichas: ['2 000', '200', '20', '2 000 000', '20 000'], meta: ['2 000', '200'], alto: 96, pista: 'Cada metro cúbico son 1 000 litros. Después reparte en baldes de 10.' }, '$2 \\cdot 1\\,000 = 2\\,000$ L y $2\\,000 \\div 10 = 200$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque cilíndrico tiene 1 m de radio y 2 m de alto. ¿Cuántos litros le caben? Usa $\\pi \\approx 3.14$.', { letras: ['A', 'B', 'C', 'D'], paras: [['6.28 litros'], ['6 280 litros'], ['25 120 litros'], ['2 093 litros']], figura: { alto: 166, alt: 'Un tanque cilíndrico de 1 m de radio y 2 m de alto.', dib: tanque } }, [
        ['Cilindro: área de la base por la altura. La base es un círculo de radio 1.', {}],
        ['Base: π por 1 al cuadrado, 3.14 m². Por 2 de alto: 6.28 m³.', {}, '$3.14 \\cdot 1^2 \\cdot 2 = 6.28$'],
        ['A deja metros cúbicos y los llama litros: unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['C usa 2 como radio: confunde el radio con el diámetro.', { luz: [2], nota: { 2: 'diámetro' }, fig: 1 }],
        ['D toma un tercio, como si fuera un cono. Pero es un cilindro.', { luz: [3], nota: { 3: 'es un cono' }, fig: 2 }],
        ['Cada metro cúbico son 1 000 litros: 6 280 litros. B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }],
      ], 'Calcula el volumen en m³ y conviértelo a litros al final.'),
      xpHaz('hoja', 'Una piscina mide 5 m de largo, 3 m de ancho y 1.2 m de hondo. Subraya cuántos litros le caben.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['18 litros'], ['18 000 litros'], ['9.2 litros'], ['1 800 litros']], figura: { alto: 150, alt: 'Una piscina de 5 m de largo, 3 m de ancho y 1.2 m de hondo.', dib: piscina }, pista: 'Multiplica las tres medidas en metros y fíjate en la unidad del resultado.' }, '$5 \\cdot 3 \\cdot 1.2 = 18$ m³, que son 18 000 litros.')],
    cierre: 'Volumen es base por altura en cubitos; 1 L = 1 000 cm³ y 1 m³ = 1 000 L.',
  });
}
;
//#archivo js/explora-icf-ma-5.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a 24 (o v.h): recta y = b + m x, con el escalón entre p y q.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const ejes = (K, h) => { let s = ''; for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm'); for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : ''); return s; };
  const plano = (v, K) => { const h = 24, f = x => v.b + v.m * x, seg = (b, m, cls) => K.pl([[X(0), Y(b, h)], [X(8), Y(b + m * 8, h)]], cls); return ejes(K, h) + seg(v.b, v.m, 'la gr') + K.f(v.e, K.pl([[X(v.p), Y(f(v.p), h)], [X(v.q), Y(f(v.p), h)], [X(v.q), Y(f(v.q), h)]], 'lg gr') + K.c(X(v.p), Y(f(v.p), h), 5, 'fG') + K.c(X(v.q), Y(f(v.q), h), 5, 'fG')) + K.f(v.s, seg(v.b2, v.m2, 'lf gr')) + K.t(180, 20, v.t || '', 'ta'); };
  const D = { b: 4, m: 2, p: 1, q: 3, e: 0, s: 0, b2: 12, m2: 1, t: '' };
  // Barra de fijo más n pedazos.
  const barra = (v, K) => { const u = 7; return K.r(30, 60, v.b * u, 34, 'fg', 0) + Array.from({ length: Math.round(v.n) }, (_, i) => K.r(30 + (v.b + i * v.m) * u, 60, v.m * u, 34, 'fa', 0)).join('') + K.t(30, 48, 'fijo', 's tm', 'start') + K.t(170, 128, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres tasas: la carretera partida en horas, el precio partido en kilos y el hongo que crece cada día.
  const unidades = (v, K) => {
    const uni = (y, num, que, cada, cls, on) => K.f(on, K.t(294, y, num, `b ${cls}`)) + K.f(v.n, K.t(294, y + 18, que, `s ${cls}`)) + K.f(v.p, K.t(294, y + 34, cada, 's'));
    let h = K.t(20, 18, '180 km en 3 h', 's tm', 'start') + K.l(20, 54, 236, 54, 'lm');
    for (let i = 0; i < 4; i++) h += K.l(20 + 72 * i, 49, 20 + 72 * i, 59, 'lm');
    for (let i = 0; i < 3; i++) h += K.f(lim(v.a * 3 - i), K.l(20 + 72 * i, 54, 20 + 72 * (i + lim(v.a * 3 - i)), 54, 'la gr') + K.t(56 + 72 * i, 74, '60 km', 's ta'));
    h += VV.carro(20 + 216 * v.a, 51, { w: 30, rueda: v.a * 720 }) + uni(40, '60', 'km', 'por hora', 'ta', lim(v.a * 4 - 3));
    let kg = K.t(20, 98, 'de 2 a 6 kg: sube $12', 's tm', 'start');
    for (let i = 0; i < 4; i++) kg += K.r(20 + 55 * i, 106, 50, 26, 'fc', 5) + K.f(lim(v.b * 4 - i), K.r(20 + 55 * i, 106, 50, 26, 'fg', 5) + K.t(45 + 55 * i, 123, '$3', 's'));
    h += K.f(lim(v.b * 5), kg) + uni(112, '3', '$', 'por kilo', 'tg', lim(v.b * 4 - 3));
    let mm = K.t(20, 158, '20 mm en 5 días', 's tm', 'start') + K.l(14, 212, 240, 212, 'lm');
    for (let i = 0; i < 5; i++) mm += K.r(26 + 44 * i, 212 - 8 * (i + 1) * lim(v.c * 5 - i), 28, 8 * (i + 1) * lim(v.c * 5 - i), 'ff', 4) + K.t(40 + 44 * i, 228, i + 1, 's tm');
    return h + K.f(lim(v.c * 5), mm) + uni(180, '4', 'mm', 'por día', 'tf', lim(v.c * 5 - 4));
  };
  // El total de 50: el fijo se aparta, el resto se parte en horas de 7 y al final se vuelve a armar.
  const quitaFijo = (v, K) => {
    const dy = 58 * v.q * (1 - v.c);
    let h = K.t(170, 28, 'total: 50', 'b') + K.r(30, 46, 280, 34, 'fn d', 4);
    let b = '';
    if (v.r < 0.5) b = K.r(114, 46, 196, 34, 'fa', 4) + K.t(212, 68, v.q > 0.5 ? '50 − 15 = 35' : '7 por cada hora', 's');
    else for (let i = 0; i < 5; i++) b += K.r(114 + 39.2 * i + 2 * v.r, 46, 39.2 - 4 * v.r, 34, 'fa', 4) + K.t(133.6 + 39.2 * i, 68, '7', 's');
    h += K.f(v.a, b + K.r(30, 46 + dy, 82, 34, 'fg', 4) + K.t(71, 68 + dy, 'fijo 15', 's'));
    h += K.f(v.r, K.cota(116, 94, 308, 94, '5 horas', 'ta')) + K.f(v.c, K.t(212, 136, '15 + 35 = 50 ✓', 'to'));
    let mal = '';
    for (let i = 0; i < 7; i++) mal += K.r(30 + 40 * i, 160, 37, 24, 'ff d', 3);
    return h + K.f(v.e, mal + K.l(152, 154, 188, 190, 'lf gr') + K.l(188, 154, 152, 190, 'lf gr') + K.t(170, 208, '50 ÷ 7 reparte también el fijo', 's tf'));
  };
  // Cuánto cuesta cada plan: el fijo (color lleno) y lo que crece con los viajes.
  const planes = (v, K) => {
    const fila2 = (y, letra, fijo, por, n, tono, lleno, cls) => K.t(30, y - 8, n > 0.5 ? `${letra}: ${fijo} + ${por === 1 ? '' : `${por} · `}${Math.round(n)}` : `${letra}: ${fijo} fijos + ${por} por viaje`, 's tm', 'start') +
      K.r(30, y, fijo * 6, 28, lleno, 4) + K.r(30 + fijo * 6, y, por * n * 6, 28, tono, 4) + K.f(lim(n), K.t(38 + (fijo + por * n) * 6, y + 20, Math.round(fijo + por * n), `b ${cls}`, 'start'));
    return K.f(v.f, fila2(40, 'A', 4, 3, v.na, 'fa', 'fA', 'ta') + fila2(110, 'B', 16, 1, v.nb, 'fg', 'fG', 'tg')) + (v.q ? VV.chip(170, 176, v.q, 'fo') : '');
  };

  // Pasos que se tocan sobre la figura (spec 2026-12-03-ma-interactiva): la escalera de escalones iguales, los puntos que faltan
  // de una recta y el camión que avanza por la carretera.
  const escalera = (v, K) => {
    const st = [[2, 3]];
    for (let i = 1; i <= 6; i++) st.push([2 + i, 3 + (i - 1) * v.h], [2 + i, 3 + i * v.h]);
    return ejes(K, 24) + K.pl(st.map(([x, y]) => [X(x), Y(y, 24)]), 'la gr') + K.c(X(2), Y(3, 24), 5, 'fG') + K.c(X(8), Y(21, 24), 5, 'fG')
      + K.t(X(2), Y(3, 24) + 17, '(2, 3)', 's tg') + K.t(X(8) - 8, Y(21, 24) - 9, '(8, 21)', 's tg', 'end') + K.t(180, 20, v.h === 3 ? '3 cm por semana' : '', 'ta');
  };
  const faltan = (v, K) => ejes(K, 24) + (v.a === 22 && v.e === 6 ? K.pl([[X(0), Y(22, 24)], [X(8), Y(6, 24)]], 'la gr') : '') + [[1, 20], [4, 14]].map(([x, y]) => K.c(X(x), Y(y, 24), 5, 'fG') + K.t(X(x) + 9, Y(y, 24) - 7, y, 's tg', 'start')).join('')
    + K.t(X(0) + 20, Y(v.a, 24) + 4, v.a, 'ta', 'start') + K.t(X(8) - 20, Y(v.e, 24) + 4, v.e, 'ta', 'end');
  const ruta = (v, K) => {
    const C = k => 30 + k * 280 / 120; let s = K.l(30, 112, 310, 112, 'gr') + K.t(30, 34, 'con 45 galones: 360 km', 's tm', 'start') + K.t(310, 34, 'ahora: 10 galones', 's tg', 'end');
    for (let k = 0; k <= 120; k += 10) s += K.l(C(k), 112, C(k), k % 20 ? 117 : 121, 'lm') + (k % 20 ? '' : K.t(C(k), 136, k, 's tm'));
    return s + K.l(30, 112, C(v.k), 112, 'la gr') + VV.carro(C(v.k) - 15, 96, { w: 30, rueda: v.k * 9 }) + K.t(310, 152, 'km', 's tm', 'end');
  };

  xpLec('icf-ma-lineal-1', [
    ['Por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: la **pendiente** es lo que sube entre lo que avanza.', { dib: plano, v: { ...D }, alto: 204 }, [
        ['Un tanque empieza con cuatro litros y se va llenando.', {}],
        ['Del minuto 1 al 3 avanza dos minutos.', { e: 1 }, '$3 - 1 = 2$'],
        ['Y sube de 6 a 10: cuatro litros.', {}, '$10 - 6 = 4$'],
        ['Cuatro litros en dos minutos: dos por minuto.', { t: '2 litros por minuto' }, '$4 \\div 2 = 2$'],
        ['En otro tramo, del 2 al 7, también da dos.', { p: 2, q: 7 }, '$10 \\div 5 = 2$'],
      ], 'Pendiente: lo que sube entre lo que avanza, igual en toda la recta.'),
      xpHaz('dibujo', 'De la semana **2** a la **8** una planta pasa de **3** a **21** cm. Arrastra el primer escalón: los demás lo copian. Haz que la escalera llegue al segundo punto.', { dib: escalera, v: { h: 0 }, metas: { h: 3 }, alto: 204,
        manijas: [{ k: 'h', min: 0, max: 3.5, paso: 0.5, cara: 'v', en: v => [X(3), Y(3 + v.h, 24)], de: (x, y) => (176 - y) / 144 * 24 - 3 }],
        lee: v => `$6$ escalones de $${v.h}$ suben $${6 * v.h}$`, dice: () => 'Entre los seis escalones tienen que subir de 3 a 21.' }, '$18 \\div 6 = 3$ cm por semana: eso sube cada escalón.')],
    ['Sube, baja o nada',
      xpMira('dibujo', 'Segunda idea: el **signo** dice si crece o baja.', { dib: plano, v: { ...D, b: 4, m: 2 }, alto: 204 }, [
        ['Si sube hacia la derecha, es positiva.', { t: 'pendiente 2' }],
        ['Más empinada: cambia más rápido.', { b: 0, m: 3, t: 'pendiente 3' }],
        ['Horizontal: no cambia, la pendiente es cero.', { b: 12, m: 0, t: 'pendiente 0' }],
        ['Si baja hacia la derecha, es negativa.', { b: 20, m: -2, t: 'pendiente −2' }],
        ['Una batería que se gasta baja; un ahorro sube.', {}],
      ], 'Positiva sube, negativa baja, cero no cambia.'),
      xpHaz('dibujo', 'La recta empieza en **20** y baja **2 por cada 1**. Arrastra su final hasta donde llega en **8**.', { dib: (v, K) => plano({ ...D, b: 20, m: (v.e - 20) / 8 }, K), v: { e: 20 }, metas: { e: 4 }, alto: 204,
        manijas: [{ k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        lee: v => `$(${v.e} - 20) \\div 8 = ${Math.round((v.e - 20) / 8 * 100) / 100}$`, dice: () => 'Son ocho pasos y en cada uno baja 2.' }, 'Baja 16 en 8 pasos: pendiente −2.')],
    ['Con unidades',
      xpMira('dibujo', 'Tercera idea: la pendiente lleva **dos unidades**.', { dib: unidades, v: { a: 0, b: 0, c: 0, n: 0, p: 0 }, alto: 236 }, [
        ['180 kilómetros en 3 horas: se reparten.', { a: 1 }, '$180 \\div 3 = 60$'],
        ['De 2 a 6 kilos el precio sube 12.', { b: 1 }, '$12 \\div 4 = 3$'],
        ['Un hongo crece 20 milímetros en 5 días.', { c: 1 }, '$20 \\div 5 = 4$'],
        ['Primero se nombra lo que cambia.', { n: 1 }],
        ['Después, por cada cuánto: kilómetros por hora.', { p: 1 }],
      ], 'Lo que cambia por cada unidad de lo que avanza.'),
      xpHaz('dibujo', 'Un camión recorre **360 km** con **45 galones**. Arrastra el camión hasta donde llega con **10 galones**.', { dib: ruta, v: { k: 0 }, metas: { k: 80 }, alto: 160,
        manijas: [{ k: 'k', min: 0, max: 120, paso: 10, cara: 'h', en: v => [30 + v.k * 280 / 120, 112], de: x => (x - 30) * 120 / 280 }],
        lee: v => (v.k ? `$${v.k} \\div 10 = ${v.k / 10}$ km por galón` : ''), dice: () => 'Halla primero cuántos kilómetros hace con un solo galón.' }, '$360 \\div 45 = 8$ km por galón: con 10 galones, 80 km.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una vela mide **20 cm** a la hora 1 y **14 cm** a la hora 4, y baja parejo. Arrastra los puntos de la hora **0** y de la hora **8**.', { dib: faltan, v: { a: 12, e: 12 }, metas: { a: 22, e: 6 }, alto: 204,
        manijas: [{ k: 'a', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(0), Y(v.a, 24)], de: (x, y) => (176 - y) / 144 * 24 }, { k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        dice: () => 'Baja 6 en 3 horas: mira cuánto es en una sola.' }, '$6 \\div 3 = 2$ por hora: empezó en 22 y a la hora 8 le quedan 6.')],
  ], 'Sube entre avanza, con su signo y sus dos unidades.');

  xpLec('icf-ma-lineal-2', [
    ['Fijo más por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: muchos cobros son **un fijo más algo por cada unidad**.', { dib: barra, v: { b: 10, m: 4, n: 0, t: '' }, alto: 148 }, [
        ['Entrar vale diez mil: se paga una sola vez.', { t: '10' }],
        ['Cada juego vale cuatro mil: uno.', { n: 1, t: '10 + 4 = 14' }],
        ['Con tres juegos se suman tres veces cuatro.', { n: 3, t: '10 + 4 · 3 = 22' }, '$10 + 4 \\cdot 3 = 22$'],
        ['Con x juegos: diez más cuatro equis.', { t: '10 + 4x' }, '$y = 10 + 4x$'],
        ['El fijo no se multiplica: se paga una vez.', {}],
      ], 'Total = fijo + cambio · cantidad.'),
      xpHaz('fichas', 'Una pizzería cobra 18 por la base y 3 por ingrediente. Pon lo fijo, el cambio y el precio con 4 ingredientes.', { slots: fila('fijo', 'cambio', 'con 4'), fichas: ['18', '3', '30', '21', '84', '12'], meta: ['18', '3', '30'], alto: 96, pista: 'La base se paga una vez; cada ingrediente suma.' }, '$18 + 3 \\cdot 4 = 30$.')],
    ['En el plano',
      xpMira('dibujo', 'Segunda idea: lo fijo es **donde empieza** la recta; el cambio, **su inclinación**.', { dib: plano, v: { ...D, b: 0, m: 2 }, alto: 204 }, [
        ['Sin fijo, la recta empieza en cero.', { t: 'y = 2x' }],
        ['Con un fijo de seis, empieza más arriba.', { b: 6, t: 'y = 6 + 2x' }],
        ['Si cada unidad vale menos, se inclina menos.', { m: 1, t: 'y = 6 + x' }],
        ['Si se gasta, baja: se resta.', { b: 20, m: -2, t: 'y = 20 − 2x' }],
        ['Leerla al revés: empieza en 20 y pierde 2 cada vez.', {}],
      ], 'Corta el eje en lo fijo y se inclina según el cambio.'),
      xpHaz('dibujo', 'Arma la recta de **8 fijos y 1.5 por cada uno**.', { dib: (v, K) => plano({ ...D, b: v.b, m: v.m }, K), v: { b: 0, m: 0 }, metas: { b: 8, m: 1.5 }, alto: 290, manijas: [{ k: 'b', min: 0, max: 12, paso: 2, et: 'fijo' }, { k: 'm', min: 0, max: 1.5, paso: 0.5, et: 'por cada uno' }], lee: v => `$y = ${v.b} + ${v.m}x$`, dice: () => 'Mira dónde empieza y cuánto sube por paso.' }, 'Empieza en 8 y sube 1.5 por paso.')],
    ['Devolverse',
      xpMira('dibujo', 'Tercera idea: si se conoce el total, **se quita lo fijo y se reparte**.', { dib: quitaFijo, v: { a: 0, q: 0, r: 0, c: 0, e: 0 }, alto: 218 }, [
        ['Pagué 50: quince fijos y siete por hora.', { a: 1 }, '$15 + 7x = 50$'],
        ['Lo fijo se quita de los dos lados.', { q: 1 }, '$50 - 15 = 35$'],
        ['Lo que queda se reparte entre siete.', { r: 1 }, '$35 \\div 7 = 5$'],
        ['Se comprueba: quince más siete por cinco.', { c: 1 }, '$15 + 35 = 50$'],
        ['Dividir antes de quitar el fijo es el error típico.', { e: 1 }],
      ], 'Quita lo fijo, reparte y comprueba.'),
      xpHaz('fichas', 'Un celular tiene 96 fotos y toma 12 por día. Pon cuántas faltan para 180 y en cuántos días se llega.', { slots: fila('faltan', 'días'), fichas: ['84', '7', '15', '276', '8'], meta: ['84', '7'], alto: 96, pista: 'Quita las que ya tiene.' }, '$180 - 96 = 84$ y $84 \\div 12 = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Por 3 clases se pagan 44 y por 8 clases, 84, con matrícula incluida. Pon lo de cada clase, la matrícula y lo de 10 clases.', { slots: fila('por clase', 'matrícula', '10 clases'), fichas: ['8', '20', '100', '10', '24', '80'], meta: ['8', '20', '100'], alto: 96, pista: 'De 3 a 8 clases sube 40 en cinco clases.' }, '$40 \\div 5 = 8$; $44 - 24 = 20$; $20 + 80 = 100$.')],
  ], 'Fijo más cambio por cantidad; y para devolverse, quita y reparte.');

  xpLec('icf-ma-lineal-3', [
    ['El cruce',
      xpMira('dibujo', 'Empecemos por la idea: dos planes empatan **en el cruce**.', { dib: plano, v: { ...D, b: 4, m: 2, s: 0, b2: 12, m2: 1 }, alto: 204 }, [
        ['El plan A empieza en 4 y sube 2 por cada uno.', { t: 'A: 4 + 2x' }],
        ['El plan B empieza en 12 y sube solo 1.', { s: 1, t: 'B: 12 + x' }],
        ['Al comienzo se llevan ocho.', {}, '$12 - 4 = 8$'],
        ['Con cada unidad A se acerca uno.', {}, '$2 - 1 = 1$'],
        ['Se alcanzan en ocho: los dos valen veinte.', { t: 'x = 8, los dos 20' }, '$8 \\div 1 = 8$'],
      ], 'Empate: lo que se llevan entre lo que se acercan.'),
      xpHaz('fichas', 'A: 3 fijos y 5 por día. B: 15 fijos y 2 por día. Pon cuánto se llevan al comienzo, cuánto se acercan por día y el día del empate.', { slots: fila('se llevan', 'se acercan', 'empate'), fichas: ['12', '3', '4', '18', '7', '6'], meta: ['12', '3', '4'], alto: 96, pista: 'Resta los fijos, resta los cambios y reparte.' }, '$12 \\div 3 = 4$ días: los dos valen 23.')],
    ['De cada lado',
      xpMira('dibujo', 'Segunda idea: **antes** del cruce gana el de menor fijo; **después**, el que sube menos.', { dib: plano, v: { ...D, b: 2, m: 2, s: 1, b2: 10, m2: 0 }, alto: 204 }, [
        ['B cobra diez fijos y ya no sube.', { t: 'empatan en 4' }],
        ['A empieza en dos y sube dos por cada uno.', {}],
        ['Con dos unidades A va en seis: gana A.', { t: 'antes: gana A' }, '$2 + 2 \\cdot 2 = 6$'],
        ['Con siete, A va en dieciséis: gana B.', { t: 'después: gana B' }, '$2 + 2 \\cdot 7 = 16$'],
        ['Prueba siempre un número de cada lado.', {}],
      ], 'Antes del cruce, menor fijo; después, menor pendiente.'),
      xpHaz('fichas', 'A: 6 por clase. B: 30 fijos y 1 por clase. Empatan en 6. Pon lo que cuesta cada uno con 10 clases.', { slots: fila('A', 'B'), fichas: ['60', '40', '36', '310', '31'], meta: ['60', '40'], alto: 96, pista: 'Usa diez clases en cada plan.' }, 'A 60 y B 40: después del empate gana B.')],
    ['Decidir',
      xpMira('dibujo', 'Tercera idea: se decide con **lo que vas a usar**.', { dib: planes, v: { f: 0, na: 0, nb: 0, q: '' }, alto: 196 }, [
        ['A: cuatro fijos y tres por viaje. B: dieciséis y uno.', { f: 1 }],
        ['Con tres viajes, A cuesta trece.', { na: 3 }, '$4 + 9 = 13$'],
        ['Y B cuesta diecinueve: conviene A.', { nb: 3, q: '3 viajes: conviene A' }, '$16 + 3 = 19$'],
        ['Con doce viajes, A cuesta cuarenta.', { na: 12, q: '' }, '$4 + 36 = 40$'],
        ['Y B, veintiocho: ahora conviene B.', { nb: 12, q: '12 viajes: conviene B' }, '$16 + 12 = 28$'],
      ], 'No hay plan mejor: hay plan mejor para tu cantidad.'),
      xpHaz('fichas', 'A: 25 fijos y 2 por GB. B: 5 por GB. Usas 10 GB. Pon lo que cuesta cada uno.', { slots: fila('A', 'B'), fichas: ['45', '50', '27', '70', '15'], meta: ['45', '50'], alto: 96, pista: 'Calcula los dos con diez.' }, 'A 45 y B 50: para 10 GB conviene A.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Comprar una impresora cuesta 240 y cada hoja sale a 1. En la tienda cada hoja vale 4 y no hay fijo. Pon cuánto se ahorra por hoja y con cuántas hojas se recupera.', { slots: fila('ahorro', 'hojas'), fichas: ['3', '80', '60', '5', '240'], meta: ['3', '80'], alto: 96, pista: 'Resta lo de cada hoja y reparte lo fijo.' }, '$4 - 1 = 3$ y $240 \\div 3 = 80$.')],
  ], 'Halla el cruce, prueba cada lado y decide con tu cantidad.');
}
;
//#archivo js/explora-icf-ma-5-pasos.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano
// cartesiano, la letra que guarda un número y la tabla para comparar, hasta las trampas que más salen (lo empinado que depende de la
// escala, el fijo cambiado por la pendiente, el empate que no es entero, el «siempre» que no se cumple).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a h. Punto (px, py) con sus guías; recta de (0, b) con pendiente m si `lin`.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const plano = (v, K) => {
    const h = v.h || 24; let s = '';
    for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm');
    for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : '');
    if (v.ex) s += K.t(308, 170, v.ex, 's tg', 'end');
    if (v.ey) s += K.t(58, 26, v.ey, 's ta', 'start');
    if (v.lin) s += K.pl([[X(0), Y(v.b, h)], [X(8), Y(v.b + v.m * 8, h)]], 'la gr');
    if (v.pt) s += K.l(X(v.px), 176, X(v.px), Y(v.py, h), 'lg d') + K.l(52, Y(v.py, h), X(v.px), Y(v.py, h), 'lg d') + K.c(X(v.px), Y(v.py, h), 6, 'fG');
    return s + K.t(190, 20, v.t || '', 'ta');
  };
  const P0 = { h: 24, b: 0, m: 0, lin: 0, pt: 0, px: 0, py: 0, ex: '', ey: '', t: '' };

  const lim = x => Math.max(0, Math.min(1, x));
  // La letra como caja: arriba la caja x, abajo lo que cada frase le hace; al final todas se llenan con 4.
  const cajaLetra = (v, K) => {
    const llena = v.f > 0.5, caja = (x, y) => K.r(x, y, 32, 32, 'fa', 6) + K.t(x + 16, y + 22, llena ? '4' : 'x', llena ? 'b tg' : 'b');
    const fila2 = (y, on, expr, dice, cuerpo, res) => K.f(on, K.t(16, y + 14, expr, 'b ta', 'start') + K.t(16, y + 31, dice, 's tm', 'start') + cuerpo + K.f(v.f, K.t(304, y + 22, `= ${res}`, 'b tg')));
    let h = K.f(v.s, K.pl([[20, 56], [40, 56], [40, 44], [60, 44], [60, 32], [80, 32], [80, 20]], 'lm gr') + VV.punto(80, 20, 'fG', 4) + K.t(54, 72, 'por unidad', 's tm'));
    h += K.f(v.k, `<g class="xv-flota">${caja(150, 20)}</g>` + K.t(196, 41, llena ? 'x vale 4' : '¿qué número?', llena ? 'tg' : 's tm', 'start'));
    let unos = '';
    for (let i = 0; i < 5; i++) unos += K.r(172 + 17 * i, 143, 14, 14, 'fg', 3);
    h += fila2(84, v.a, '2x', 'el doble', caja(130, 84) + caja(168, 84), 8);
    h += fila2(134, v.b, 'x + 5', 'aumentado en 5', caja(130, 134) + unos, 9);
    return h + fila2(184, v.c, '3x − 1', 'triple menos 1', caja(130, 184) + caja(168, 184) + caja(206, 184) + K.t(248, 206, '−', 'b tf') + K.r(258, 193, 14, 14, 'ff d', 3), 11);
  };
  // C = 50 + 20m en columnas mes a mes; con signo negativo, cada mes resta.
  const mensual = (v, K) => {
    const baja = v.d > 0.5;
    let h = K.f(v.e, K.t(114, 26, 'C =', 'b', 'end') + K.t(140, 26, baja ? '150' : '50', 'b tg') + K.t(172, 26, baja ? '−' : '+', 'b') + K.t(206, 26, '20m', 'b ta') +
      K.l(24, 196, 328, 196, 'lm') + [0, 1, 2, 3, 4, 5].map(i => K.t(55 + 50 * i, 212, i, 's tm')).join('') + K.t(180, 228, 'meses (m)', 's tm'));
    h += K.f(v.f, K.t(138, 46, 'fijo', 's tg')) + K.f(v.g, K.t(216, 46, baja ? 'resta cada mes' : 'por cada mes', 's ta'));
    for (let i = 0; i < 6; i++) {
      const x = 40 + 50 * i, sube = 50 + 20 * i, total = sube + (150 - 20 * i - sube) * v.d, alto = total * 0.85;
      const col = baja ? K.r(x, 68.5, 30, 127.5, 'fn d', 3) + K.r(x, 196 - alto, 30, alto, 'fa', 3)
        : K.r(x, 196 - Math.min(50, total) * 0.85, 30, Math.min(50, total) * 0.85, 'fg', 3) + (total > 50.5 ? K.r(x, 196 - alto, 30, alto - 42.5, 'fa', 3) : '');
      h += K.f(i ? lim(v.n - i + 1) : v.f, col + K.t(x + 15, 190 - alto, Math.round(total), 's'));
    }
    return h + K.f(v.h, K.pl([[284, 48], [326, 48], [326, 199], [284, 199], [284, 48]], 'lf gr'));
  };
  // La tabla de los dos planes, con sus columnas dibujadas debajo.
  const comparaTabla = (v, K) => {
    const X = i => 62 + 45 * i, C = i => X(i) + 20.5;
    let g = K.t(30, 18, 'usos', 's tm') + K.t(30, 43, 'A', 'ta') + K.t(30, 69, 'B', 'tg') + K.l(50, 212, 330, 212, 'lm');
    for (let i = 0; i < 6; i++) g += K.t(C(i), 18, i + 1, 's tm') + K.r(X(i), 27, 41, 22, 'fc', 5) + K.r(X(i), 53, 41, 22, 'fc', 5);
    let ejemplo = K.r(78, 104, 76, 34, 'fg', 6) + K.t(116, 126, 'fijo', 's');
    for (let i = 0; i < 3; i++) ejemplo += K.r(158 + 38 * i, 104, 34, 34, 'fa', 6) + K.t(175 + 38 * i, 126, 'uso', 's');
    let h = K.f(v.e * (1 - lim(v.t * 3)), ejemplo) + K.f(v.t, g) + K.f(lim(v.h), K.r(X(Math.max(1, v.h) - 1) - 2, 25, 45, 52, Math.round(v.h) === 5 ? 'fo' : 'fa', 7));
    for (let i = 0; i < 6; i++) {
      const on = lim(v.n - i), a = 12 + 2 * i, b = 4 * (i + 1);
      h += K.f(on, K.t(C(i), 43, a, 's ta') + K.t(C(i), 69, b, 's tg') + K.r(C(i) - 16, 212 - 4 * a * on, 15, 4 * a * on, 'fa', 2) + K.r(C(i) + 1, 212 - 4 * b * on, 15, 4 * b * on, 'fg', 2));
    }
    h += K.f(lim((v.h - 4.5) * 2), v.h > 5.5 ? VV.chip(284, 101, 'B más caro', 'fg') : VV.chip(C(4), 101, 'empate', 'fo'));
    return h + (v.f > 0.5 ? K.f(lim(2 * v.f - 1), K.t(112, 234, 'A: 10 + 2x', 'ta') + K.t(244, 234, 'B: 4x', 'tg')) : K.f(v.e, K.t(170, 234, 'cobro = fijo + por uso · usos', 's tm')));
  };
  // Las rectas de las copias: la distancia se acorta, el cruce cae en 3.5 y se prueban 3 y 4.
  const copias = (v, K) => {
    const E = VV.ejes(46, 186, 260, 150, { xmax: 5, ymax: 16, xp: 1, yp: 4, xl: 'copias', yl: 'miles' }), P = (x, y) => [E.px(x), E.py(y)];
    let h = E.h + K.f(lim(v.a * 3), K.pl([P(0, 0), P(5 * v.a, 15 * v.a)], 'la gr') + K.pl([P(0, 7), P(5 * v.a, 7 + 5 * v.a)], 'lg gr')) +
      K.f(v.a, K.t(318, E.py(15) + 4, 'A', 'ta') + K.t(318, E.py(12) + 4, 'B', 'tg'));
    h += K.f(v.g, K.l(...P(0, 0), ...P(0, 7), 'lf gr') + K.t(52, E.py(7) - 10, '7 mil', 's tf', 'start'));
    for (let x = 1; x <= 3; x++) h += K.f(lim(v.k * 3 - x + 1), K.l(...P(x, 3 * x), ...P(x, 7 + x), 'lf gr') + K.t(E.px(x), E.py(7 + x) - 10, 7 - 2 * x, 's tf'));
    h += K.f(v.c, K.l(...P(3.5, 0), ...P(3.5, 10.5), 'lf d') + K.c(...P(3.5, 10.5), 5, 'fF') + K.t(E.px(3.5), 204, '3.5', 's tf'));
    h += K.f(v.d, VV.punto(...P(4, 12), 'fA', 5) + VV.punto(...P(4, 11), 'fG', 5) + K.t(E.px(4) - 8, E.py(12) - 7, '12', 's ta', 'end') + K.t(E.px(4) + 10, E.py(11) + 19, '11', 's tg', 'start'));
    h += K.f(v.e, K.l(...P(3, 0), ...P(3, 9), 'lm d') + K.l(...P(4, 0), ...P(4, 11), 'lm d') + K.c(...P(3, 9), 5, 'fA') + K.c(...P(3, 10), 5, 'fG'));
    return h + (v.q ? VV.chip(142, 48, v.q, v.c > 0.5 && v.d < 0.5 ? 'ff' : 'fc') : '');
  };

  xpAmplia('icf-ma-lineal-1', {
    conecta: 'icf-ma-proporcion-4',
    desde: [
      ['Desde cero: el plano cartesiano',
        xpMira('dibujo', 'Una gráfica se dibuja en un **plano**: dos reglas que se cruzan. Cada punto guarda **dos** números a la vez.', { dib: plano, v: { ...P0 }, alto: 200 }, [
          ['En la lección de tasas viste que una tasa dice cuánto cambia algo por cada unidad.', {}],
          ['Un plano tiene dos reglas. La horizontal es para lo que avanza, como el tiempo.', { ex: 'minutos →' }],
          ['La vertical es para lo que se mide, como los litros de un tanque.', { ey: '↑ litros' }],
          ['Un punto junta las dos: (2, 10) es «a los 2 minutos hay 10 litros».', { pt: 1, px: 2, py: 10, t: '(2, 10)' }],
          ['Primero se camina a la derecha y después se sube: el orden importa.', { pt: 1, px: 2, py: 10, t: '(x, y)' }],
          ['Si unes los puntos de una misma situación, sale su gráfica.', { lin: 1, b: 6, m: 2, t: 'la gráfica' }],
        ], 'Un punto (x, y): primero lo que avanza, después lo que se mide.'),
        xpHaz('dibujo', 'Ubica el punto **(5, 16)**: a los 5 minutos hay 16 litros.', { dib: plano, v: { ...P0, ex: 'minutos →', ey: '↑ litros', pt: 1, px: 1, py: 4 }, metas: { px: 5, py: 16 }, alto: 200,
          manijas: [{ k: ['px', 'py'], min: [0, 0], max: [8, 24], paso: [1, 2], r: 10, en: v => [X(v.px), Y(v.py, 24)], de: (x, y) => [(x - 52) / 32, (176 - y) / 144 * 24] }],
          lee: v => `$(${v.px}, ${v.py})$`, dice: () => 'Primero a la derecha, después hacia arriba.' }, 'Cinco a la derecha y dieciséis hacia arriba.')],
    ],
    despues: [
      ['Más difícil: lo empinado engaña',
        xpMira('dibujo', 'Dos gráficas pueden **verse** igual de empinadas y tener pendientes muy distintas. Manda la **escala** del eje.', { dib: plano, v: { ...P0, lin: 1, b: 0, m: 3, h: 24 }, alto: 200 }, [
          ['Dos gráficas pueden verse igual de empinadas y tener pendientes distintas.', {}],
          ['En esta, el eje vertical llega a 24: de 0 a 8 sube 24. La pendiente es 3.', { t: '24 ÷ 8 = 3' }, '$24 \\div 8 = 3$'],
          ['Ahora el eje llega a 240, y la recta se ve idéntica.', { h: 240, m: 30, t: '' }],
          ['Pero sube 240 en 8: la pendiente es 30, diez veces más.', { t: '240 ÷ 8 = 30' }, '$240 \\div 8 = 30$'],
          ['Lo empinado depende de la escala; la pendiente sale de los números.', {}],
        ], 'No compares pendientes a ojo: lee los números de los ejes.'),
        xpHaz('dibujo', 'Una gráfica pasa por **(2, 150)** y sube **50 por cada 1**. Arrastra el punto hasta donde está la gráfica en **x = 6**.', { dib: (v, K) => plano({ ...P0, h: 400, pt: 1, px: 2, py: 150 }, K) + K.pl([[X(2), Y(150, 400)], [X(6), Y(v.e, 400)]], 'la gr'), v: { e: 150 }, metas: { e: 350 }, alto: 200,
          manijas: [{ k: 'e', min: 0, max: 400, paso: 50, cara: 'v', en: v => [X(6), Y(v.e, 400)], de: (x, y) => (176 - y) / 144 * 400 }],
          lee: v => `$(${v.e} - 150) \\div 4 = ${(v.e - 150) / 4}$`, dice: () => 'De 2 a 6 hay cuatro pasos, y cada uno sube 50.' }, 'Cuatro pasos de 50 suben 200: $150 + 200 = 350$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque tiene 50 litros y pierde 5 litros por minuto. ¿Cuál tabla representa la situación en los minutos 0, 1 y 2?', { letras: ['A', 'B', 'C', 'D'], paras: [['50, 45, 40'], ['50, 55, 60'], ['45, 40, 35'], ['50, 45, 35']] }, [
        ['Revisa tres cosas: dónde empieza, si sube o baja y cuánto cambia cada vez.', {}],
        ['B sube 5 cada minuto, pero el tanque pierde agua: signo equivocado.', { luz: [1], nota: { 1: 'signo' } }],
        ['C baja bien, pero empieza en 45: el punto de partida es 50.', { luz: [2], nota: { 2: 'partida' } }],
        ['D empieza bien, pero baja 5 y luego 10: el cambio no es parejo.', { luz: [3], nota: { 3: 'no es parejo' } }],
        ['A empieza en 50 y baja 5 cada minuto. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Revisa punto de partida, signo del cambio y que el cambio sea parejo.'),
      xpHaz('hoja', 'Un celular tiene 90 % de batería y pierde 4 % por hora. Subraya la tabla que lo representa en las horas 0, 1 y 2.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['90, 94, 98'], ['86, 82, 78'], ['90, 86, 82'], ['90, 86, 78']], pista: 'Mira el primer número, si sube o baja y si cambia siempre lo mismo.' }, 'Empieza en 90 y baja 4 cada hora.')],
    cierre: 'Lee los ejes, calcula sube entre avanza con números y revisa partida, signo y cambio parejo.',
  });

  xpAmplia('icf-ma-lineal-2', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: la letra que guarda un número',
        xpMira('dibujo', 'En álgebra, una **letra** es una caja donde va un número que todavía no sabemos. Las palabras dicen qué se le hace.', { dib: cajaLetra, v: { s: 0, k: 0, a: 0, b: 0, c: 0, f: 0 }, alto: 226 }, [
          ['En la lección de pendiente viste lo que cambia por cada unidad.', { s: 1 }],
          ['Una letra, como x, es una caja con un número que todavía no conocemos.', { k: 1 }],
          ['«El doble de un número» se escribe 2x: dos veces lo que haya en la caja.', { a: 1 }],
          ['«Un número aumentado en 5» es x + 5.', { b: 1 }],
          ['«El triple de un número, menos 1» es 3x − 1: primero el triple, luego se resta.', { c: 1 }],
          ['Si x vale 4, la caja se llena: 2x es 8, x + 5 es 9 y 3x − 1 es 11.', { f: 1 }],
        ], 'Una letra guarda un número; las palabras dicen qué operaciones se le hacen.'),
        xpHaz('fichas', 'Traduce: «la **mitad** de un número» y «un número **disminuido en 7**».', { slots: fila('la mitad', 'disminuido en 7'), fichas: ['x/2', 'x − 7', '2x', '7 − x', 'x + 7'], meta: ['x/2', 'x − 7'], alto: 96, pista: 'Disminuir es quitarle al número, así que él va primero.' }, 'La mitad es $\\tfrac{x}{2}$ y disminuido en 7 es $x - 7$.')],
    ],
    despues: [
      ['Más difícil: leer la expresión',
        xpMira('dibujo', 'El examen también va al revés: te da la expresión y pregunta qué **significa** cada número.', { dib: mensual, v: { e: 0, f: 0, g: 0, n: 0, h: 0, d: 0 }, alto: 232 }, [
          ['Un gimnasio cobra C = 50 + 20m, en miles, donde m son los meses.', { e: 1 }, '$C = 50 + 20m$'],
          ['El número solo, 50, no depende de m: se paga una vez. Es el fijo.', { f: 1 }],
          ['El 20 va pegado a m: se paga 20 por cada mes. Es la pendiente.', { g: 1, n: 5 }],
          ['Con 5 meses: 50 más 20 por 5, son 150 mil.', { h: 1 }, '$50 + 20 \\cdot 5 = 150$'],
          ['Si el número pegado a la letra es negativo, cada unidad resta en vez de sumar.', { h: 0, d: 1 }],
        ], 'Número solo: fijo. Número pegado a la letra: lo que cambia por cada unidad.'),
        xpHaz('hoja', 'Una tarjeta de bus tiene un saldo S = 40 000 − 2 500v, con v los viajes. Subraya qué significa el **2 500**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo que había en la tarjeta al comienzo.'], ['Lo que se descuenta en cada viaje.'], ['Los viajes que se pueden hacer.']], pista: 'Mira a qué está pegado ese número y si suma o resta.' }, 'Va pegado a v con signo menos: se resta en cada viaje.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lavandería cobra 6 000 por el servicio y 2 500 por cada kilo de ropa. ¿Cuál expresión da el cobro C por k kilos?', { letras: ['A', 'B', 'C', 'D'], paras: [['C = 6 000k + 2 500'], ['C = 6 000 + 2 500k'], ['C = 8 500k'], ['C = 6 000 + 2 500']] }, [
        ['Separa lo que se paga una vez de lo que se paga por cada kilo.', {}],
        ['El 6 000 se paga una vez: va solo. El 2 500 va pegado a k.', {}],
        ['A los cambia: cobraría 6 000 por cada kilo.', { luz: [0], nota: { 0: 'cambiados' } }],
        ['C multiplica todo por k: el fijo terminaría cobrándose por kilo.', { luz: [2], nota: { 2: 'fijo por kilo' } }],
        ['D no tiene letra: daría lo mismo con 1 kilo que con 10.', { luz: [3], nota: { 3: 'sin letra' } }],
        ['B es fijo más 2 500 por kilo. Con 2 kilos da 11 000.', { luz: [1], nota: { 1: 'correcta' } }, '$6\\,000 + 2\\,500 \\cdot 2 = 11\\,000$'],
      ], 'Lo fijo va solo y lo que se cobra por cada uno va pegado a la letra.'),
      xpHaz('hoja', 'Un tanque tiene 800 litros y se le sacan 25 por día. Subraya la expresión de los litros L que quedan después de d días.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['L = 800d − 25'], ['L = 25d − 800'], ['L = 800 − 25d'], ['L = 800 + 25d']], pista: 'Pruébala con d = 0 y con d = 1: ¿cuánta agua debería haber?' }, 'Empieza en 800 y cada día resta 25.')],
    cierre: 'Lo fijo va solo, lo que cambia va pegado a la letra, y la expresión se prueba con un número.',
  });

  const TA = i => String(i < 5 ? 10 + 2 * (i + 1) : 4 * (i - 4));
  const TB = i => String(i < 5 ? 6 + 3 * (i + 1) : 5 * (i - 4));
  xpAmplia('icf-ma-lineal-3', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: comparar con una tabla',
        xpMira('dibujo', 'Para comparar dos planes no hace falta nada raro: una **tabla** con los dos, lado a lado, uso por uso.', { dib: comparaTabla, v: { e: 0, t: 0, n: 0, h: 0, f: 0 }, alto: 242 }, [
          ['En la lección anterior escribiste cobros como fijo más algo por cada unidad.', { e: 1 }],
          ['Para comparar dos planes, lo más sencillo es hacer una tabla.', { t: 1 }],
          ['A cobra 10 fijos y 2 por cada uso. B no tiene fijo y cobra 4 por uso.', { n: 1, f: 1 }],
          ['Con pocos usos, B es más barato: con 2 usos, 8 contra 14.', { n: 2, h: 2 }],
          ['Con 5 usos cuestan lo mismo: 20 cada uno. Ahí empatan.', { n: 5, h: 5 }],
          ['Después del empate, el que sube más rápido, B, se vuelve el más caro.', { n: 6, h: 6 }],
        ], 'Con los dos planes lado a lado se ve cuál conviene y dónde empatan.'),
        xpHaz('rejilla', 'Plan A: 6 fijos y 3 por uso. Plan B: 5 por uso. Toca las **dos** casillas donde cuestan **lo mismo**.', { f: 2, c: 5, filas: ['plan A', 'plan B'], cols: ['1', '2', '3', '4', '5'], izq: 64, celda: TB, unoAUno: true, meta: [2, 7] }, 'Con 3 usos los dos cobran 15.')],
    ],
    despues: [
      ['Más difícil: el empate que no es entero',
        xpMira('dibujo', 'A veces el empate cae en un número que **no existe** en la vida real, como 3.5 copias. Entonces se prueban los enteros.', { dib: copias, v: { a: 0, g: 0, k: 0, c: 0, d: 0, e: 0, q: '' }, alto: 226 }, [
          ['A cobra 3 000 por copia. B cobra 7 000 fijos y 1 000 por copia.', { a: 1 }],
          ['Al comienzo, B va 7 000 más caro.', { g: 1 }],
          ['Pero en cada copia B se acerca 2 000.', { k: 1 }, '$3\\,000 - 1\\,000 = 2\\,000$'],
          ['Empatarían en 3.5 copias, que no existen.', { c: 1, q: '3.5 copias no existen' }, '$7\\,000 \\div 2\\,000 = 3.5$'],
          ['Con 4 copias, A cobra 12 000 y B, 11 000: conviene B desde 4.', { d: 1, q: 'desde 4: conviene B' }, '$4 \\cdot 3\\,000 = 12\\,000 \\quad 7\\,000 + 4\\,000 = 11\\,000$'],
          ['Si el empate no es entero, prueba los enteros de cada lado.', { e: 1, q: 'prueba 3 y 4 copias' }],
        ], 'Si el empate no es entero, prueba el entero de antes y el de después.'),
        xpHaz('fichas', 'Un plan cobra 2 500 por hora. Otro cobra 7 000 fijos más 1 000 por hora. Pon el empate, redondeado, y desde qué hora entera conviene el de fijo.', { slots: fila('empate (≈ h)', 'conviene desde'), fichas: ['4.7', '5', '4', '2.8', '7'], meta: ['4.7', '5'], alto: 96, pista: 'Divide la diferencia de fijos entre lo que se acerca por hora, y prueba los enteros vecinos.' }, '$7\\,000 \\div 1\\,500 \\approx 4.7$: desde la hora 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto, sin fijo. Ana habla 30 minutos y dice que le conviene B. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['No, porque A cobra menos por minuto.'], ['Sí, porque con 30 minutos B cuesta 30 000 y A, 35 000.'], ['Sí, porque B no tiene fijo y siempre es más barato.'], ['No, porque los planes empatan en 40 minutos.']] }, [
        ['Haz tu cuenta con los 30 minutos de Ana antes de leer los porqués.', {}],
        ['A cuesta 20 000 más 500 por 30: 35 000. B cuesta 30 000.', {}, '$20\\,000 + 15\\,000 = 35\\,000$'],
        ['B sale más barato: la respuesta es Sí, y las del No caen.', { luz: [0, 3], nota: { 0: 'es Sí', 3: 'es Sí' } }],
        ['A y D dicen datos ciertos, pero no deciden para 30 minutos.', { luz: [0, 3] }],
        ['C dice «siempre», y después de 40 minutos B sale más caro.', { luz: [2], nota: { 2: 'siempre' } }],
        ['B da la cuenta para la cantidad de Ana. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula con la cantidad que se usa y desconfía del «siempre».'),
      xpHaz('hoja', 'Taller X: 30 000 fijos y 10 000 por hora. Taller Y: 18 000 por hora. Luis necesita 5 horas y dice que le conviene Y. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque Y no cobra fijo.'], ['No: con 5 horas X cobra 80 000 y Y, 90 000.'], ['Sí, porque Y siempre es más barato.'], ['No, porque X cobra más por hora.']], pista: 'Calcula lo que cobra cada taller por 5 horas antes de leer los porqués.' }, 'X: $30\\,000 + 50\\,000 = 80\\,000$; Y: $90\\,000$.')],
    cierre: 'Tabla o cruce para ver el empate; a cada lado gana uno distinto; decide con tu cantidad.',
  });
}
;
//#archivo js/explora-icf-ma-6.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Recta con un rayo a g grados.
  const rayo = (v, K) => { const [x, y] = K.at(170, 150, 120, v.g); return K.l(30, 150, 310, 150, 'lm gr') + K.sec(170, 150, 50, 0, v.g, 'fa') + K.f(v.f, K.sec(170, 150, 40, v.g, 180, 'fg')) + K.l(170, 150, x, y, 'la gr') + K.t(170, 182, v.t || '', 'ta'); };
  // Triángulo con ángulos a y b en la base.
  const tri = (v, K) => { const L = 220, ta = Math.tan(v.a * Math.PI / 180), tb = Math.tan(v.b * Math.PI / 180), h = L / (1 / ta + 1 / tb), x = h / ta, A = [60, 160], B = [280, 160], C = [60 + x, 160 - h]; return K.p([A, B, C], 'fn') + K.ang(A, B, C, 26, `${Math.round(v.a)}°`, 'fa') + K.ang(B, A, C, 26, `${Math.round(v.b)}°`, 'fg') + K.f(v.f, K.ang(C, A, B, 22, `${Math.round(180 - v.a - v.b)}°`, 'ff')) + K.t(170, 192, v.t || '', 'ta'); };
  // Tres varillas.
  const vara = (v, K) => [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'ff']].map(([n, c], i) => K.r(50, 30 + i * 40, n * 18, 24, c, 2) + K.t(42, 47 + i * 40, Math.round(n), 's tm', 'end')).join('') + K.t(170, 170, v.t || '', 'ta');
  // Cuadrados sobre los lados: 3, 4 y 5.
  const pit = (v, K) => { const u = v.u, x = 130, y = 130; return K.p([[x, y], [x + 4 * u, y], [x, y - 3 * u]], 'fn') + K.f(v.p, K.r(x - 3 * u, y - 3 * u, 3 * u, 3 * u, 'fa', 0) + K.t(x - 1.5 * u, y - 1.5 * u + 5, '9')) + K.f(v.q, K.r(x, y, 4 * u, 4 * u, 'fg', 0) + K.t(x + 2 * u, y + 2 * u + 5, '16')) + K.f(v.r, K.p([[x, y - 3 * u], [x + 4 * u, y], [x + 7 * u, y - 4 * u], [x + 3 * u, y - 7 * u]], 'ff') + K.t(x + 3.5 * u, y - 3.5 * u + 5, '25')) + K.t(170, 216, v.t || '', 'ta'); };
  // Dos triángulos semejantes: palo y árbol.
  const som = (v, K) => K.l(20, 160, 320, 160, 'lm') + K.p([[50, 160], [50 + 2 * 9, 160], [50, 160 - 9 * 5]], 'fa') + K.t(40, 144, '5', 's tm', 'end') + K.t(60, 178, '2', 's tm') + K.p([[150, 160], [150 + 2 * 9 * v.k, 160], [150, 160 - 9 * 5 * v.k]], 'fg') + K.t(150 + 9 * v.k, 178, Math.round(2 * v.k), 's tm') + K.f(v.f, K.t(144, 160 - 22 * v.k, Math.round(5 * v.k), 's tg', 'end')) + K.t(250, 24, v.t || '', 'ta');
  // Cuadrado k × k.
  const cuad = (v, K) => { const n = Math.round(v.k), u = 24; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(170 + (i - n / 2) * u, 24 + j * u, u - 1, u - 1, 'fa', 1); return s + K.t(170, 186, v.t || '', 'ta'); };
  // Triángulo rectángulo con θ a la izquierda.
  const rec = (v, K) => { const x = 70, y = 150, b = 40 * v.e, h = 30 * v.e; return K.p([[x, y], [x + b, y], [x + b, y - h]], 'fn') + K.l(x, y, x + b, y, 'lg gr') + K.l(x + b, y, x + b, y - h, 'lf gr') + K.l(x, y, x + b, y - h, 'la gr') + K.t(x + 24, y - 6, 'θ', 's') + K.f(v.f, K.t(x + b / 2, y + 18, `ady ${4 * Math.round(v.e)}`, 's tg') + K.t(x + b + 8, y - h / 2, `op ${3 * Math.round(v.e)}`, 's tf', 'start') + K.t(x + b / 2 - 14, y - h / 2 - 8, `hip ${5 * Math.round(v.e)}`, 's ta', 'end')) + K.t(170, 190, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // El cuadrado de 20 menos el de 12: lo que queda se acomoda en un cuadrado de 16 por 16.
  const restaCuadrados = (v, K) => {
    let h = K.p([[30, 150], [78, 150], [30, 86]], 'fn') + K.r(30, 141, 9, 9, 'fn', 0) +
      K.f(v.e, K.l(30, 86, 78, 150, 'la gr') + K.l(30, 150, 78, 150, 'lg gr') + K.t(54, 169, '12', 's tg') + K.t(60, 112, '20', 's ta', 'start')) +
      K.f(v.d, K.l(30, 86, 30, 150, 'lf gr')) + K.t(22, 123, v.d > 0.5 ? '16' : '?', v.d > 0.5 ? 'b tf' : 'b', 'end');
    h += K.f(v.a * (1 - lim(v.d * 2)), K.r(170, 30, 140, 140, 'fa', 3));
    const L = [[170, 30], [310, 30], [310, 86], [226, 86], [226, 170], [170, 170]], S = [[184, 44], [296, 44], [296, 156], [240, 156], [240, 156], [184, 156]];
    h += K.f(v.c, K.p(L.map((q, i) => [K.lerp(q[0], S[i][0], v.d), K.lerp(q[1], S[i][1], v.d)]), 'ff'));
    h += K.f(v.b * (1 - lim(v.d * 2)), K.r(226, 86, 84, 84, 'fg', 0) + K.t(268, 134, '144', 'b'));
    let rejilla = '';
    for (let k = 1; k < 16; k++) rejilla += K.l(184 + 7 * k, 44, 184 + 7 * k, 156, 'lr') + K.l(184, 44 + 7 * k, 296, 44 + 7 * k, 'lr');
    h += K.f(lim(v.d * 5 - 4), rejilla) + (v.d > 0.8 ? K.r(216, K.lerp(64, 106, v.d) - 18, 48, 25, 'fc', 6) : '') + K.f(v.c, K.t(240, K.lerp(64, 106, v.d), '256', 'b'));
    return h + K.t(240, 20, v.t, 'ta') + K.f(lim(v.d * 2 - 1), K.t(240, 188, 'lado 16', 'tf'));
  };
  // El triángulo 3, 4, 5 que crece diez veces: primero un lado (se deforma) y luego los otros.
  const familia = (v, K) => {
    const u = 3.4, x = 40, y = 160, alto = 3 * v.a * u, ancho = 4 * v.b * u, igual = Math.abs(v.a - v.b) < 0.01;
    let h = K.p([[x, y], [x + ancho, y], [x, y - alto]], igual ? 'fa' : 'fn d') + K.l(x, y, x, y - alto, 'la gr') + K.l(x, y, x + ancho, y, 'lg gr');
    h += K.f(v.e, K.t(x - 8, y - alto / 2 + 3, Math.round(3 * v.a), 'ta', 'end') + K.t(x + ancho / 2, y + 19, Math.round(4 * v.b), 'tg') +
      (igual ? K.t(x + ancho / 2 + 10, y - alto / 2 - 5, Math.round(5 * v.a), '', 'start') : ''));
    h += K.f(v.q, K.r(x, y - 9, 9, 9, 'fn', 0) + K.t(262, 34, '900 + 1 600', 'ta') + K.t(262, 56, '= 2 500 ✓', 'to'));
    return h + K.f(v.f, VV.chip(262, 104, '5, 12, 13', 'fg') + K.p([[244, 142], [280, 142], [280, 127]], 'fg') + VV.chip(262, 164, '8, 15, 17', 'ff') + K.p([[240, 204], [285, 204], [285, 180]], 'ff'));
  };
  // Tales: tres paralelas parten dos rectas; los trozos están a escala (4 y 6, 10 y 15).
  const tales = (v, K) => {
    let h = '';
    for (const y of [44, 76, 124]) h += K.l(16, y, 322, y, v.f > 0.5 ? 'la gr' : 'lm') + K.f(v.f, K.pl([[300, y - 5], [308, y], [300, y + 5]], 'la gr'));
    h += K.l(48.3, 34.4, 65.7, 133.6, 'lm') + K.l(87, 38.4, 300, 129.6, 'lm');
    h += K.f(v.a, K.l(50, 44, 55.6, 76, 'la gr') + K.l(55.6, 76, 64, 124, 'lg gr') + K.t(42, 65, '4', 'ta', 'end') + K.t(48, 105, '6', 'tg', 'end'));
    h += K.f(v.b, VV.chip(70, 162, '6 = 4 × 1.5', 'fc'));
    h += K.f(v.c, K.l(100, 44, 174.8, 76, 'la gr') + K.t(147, 57, '10', 'ta', 'start') + K.t(242, 96, v.d > 0.5 ? '15' : '?', 'tg', 'start'));
    h += K.f(v.d, K.l(174.8, 76, 287, 124, 'lg gr') + VV.chip(250, 162, '15 = 10 × 1.5', 'fc'));
    return h + K.f(v.f, VV.chip(220, 20, 'teorema de Tales', 'fa'));
  };
  // Mirar la punta de un cerro desde 60 m: con la tangente sale la altura, sin subir.
  const cerro = (v, K) => {
    let h = VV.suelo(170, 14, 328) + K.p([[150, 170], [256, 19], [322, 170]], 'fc') + K.c(32, 150, 6, 'fa') + K.l(32, 156, 32, 164, 'la') + K.l(32, 164, 27, 170, 'la') + K.l(32, 164, 37, 170, 'la');
    h += K.f(v.a, K.l(40, 170, 40 + 216 * v.a, 170 - 151 * v.a, v.e > 0.5 ? 'lf gr' : 'la gr') + K.cota(40, 186, 256, 186, '60 m', 'tg'));
    h += K.f(v.b, K.sec(40, 170, 34, 0, 35, 'fa') + K.t(86, 160, 'θ', 's') + VV.chip(88, 50, 'tan θ = 0.7', 'fa'));
    h += K.f(v.c, K.l(256, 170, 256, 19, 'lm d') + K.r(246, 160, 10, 10, 'fn', 0) + K.f(v.d, K.l(256, 170, 256, 170 - 151 * v.d, 'lg gr')) +
      K.t(248, 138, v.d > 0.02 ? `h = ${Math.round(42 * v.d)} m` : 'h = ?', 'tg', 'end'));
    return h + (v.q ? VV.chip(88, 84, v.q, 'fg') : '') + K.f(v.e, K.t(124, 22, 'con la hipotenusa: seno', 'tf'));
  };

  xpLec('icf-ma-forma-1', [
    ['Media vuelta',
      xpMira('dibujo', 'Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.', { dib: rayo, v: { g: 60, f: 0, t: '' }, alto: 194 }, [
        ['Un rayo sobre la recta abre sesenta grados.', { t: '60°' }],
        ['El que falta completa la media vuelta.', { f: 1, t: '60° + 120°' }, '$180 - 60 = 120$'],
        ['Si el rayo se abre, el vecino se cierra.', { g: 110, t: '110° + 70°' }, '$180 - 110 = 70$'],
        ['En la mitad, los dos miden noventa.', { g: 90, t: '90° + 90°' }],
        ['Al cruzarse dos rectas, los de enfrente son iguales.', {}],
      ], 'Vecinos: suman 180°. Opuestos: iguales.'),
      xpHaz('dibujo', 'Gira el rayo hasta que el vecino mida **45°**.', { dib: (v, K) => rayo({ g: v.g, f: 1 }, K), v: { g: 60 }, metas: { g: 135 }, alto: 250, manijas: [{ k: 'g', min: 15, max: 165, paso: 15, et: 'ángulo' }], lee: v => `$180 - ${v.g} = ${180 - v.g}$`, dice: () => 'Los dos llenan media vuelta.' }, '$180 - 45 = 135$.')],
    ['Tres ángulos',
      xpMira('dibujo', 'Segunda idea: los tres ángulos de un triángulo suman **180°**.', { dib: tri, v: { a: 60, b: 50, f: 0, t: '' }, alto: 200 }, [
        ['Uno mide sesenta y otro, cincuenta.', {}],
        ['El tercero completa media vuelta.', { f: 1, t: '60 + 50 + 70' }, '$180 - 110 = 70$'],
        ['Si cambia uno, los otros se acomodan.', { a: 40, t: '40 + 50 + 90' }, '$180 - 90 = 90$'],
        ['Nunca se pasa ni falta.', { a: 50, b: 50, t: '50 + 50 + 80' }],
        ['El exterior de una punta suma los otros dos.', {}],
      ], 'Interiores: 180°. Exterior: la suma de los dos lejanos.'),
      xpHaz('fichas', 'En un triángulo, dos ángulos miden 35° y 85°. Pon el tercero y el exterior que está junto a él.', { slots: fila('tercero', 'su exterior'), fichas: ['60', '120', '50', '95', '145'], meta: ['60', '120'], alto: 96, pista: 'El exterior es vecino del tercero, o la suma de los otros dos.' }, '$180 - 120 = 60$ y $35 + 85 = 120$.')],
    ['¿Cierra?',
      xpMira('dibujo', 'Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.', { dib: vara, v: { a: 5, b: 4, c: 6, t: '' }, alto: 182 }, [
        ['Cinco y cuatro juntas hacen nueve.', { t: '5 + 4 = 9' }],
        ['La de seis es menor que nueve: cierra.', { t: '6 < 9: cierra' }],
        ['Con diez, las otras no la alcanzan.', { c: 10, t: '10 > 9: no cierra' }],
        ['Con nueve queda una línea, sin triángulo.', { c: 9, t: '9 = 9: no cierra' }],
        ['Y con una muy corta la de cinco y la de cuatro no se juntan.', { c: 1, t: '4 + 1 = 5: no cierra' }],
      ], 'El tercer lado va entre la resta y la suma de los otros.'),
      xpHaz('fichas', 'Dos lados miden 8 y 3. Pon el entero más corto y el más largo que sirven.', { slots: fila('más corto', 'más largo'), fichas: ['6', '10', '5', '11', '3'], meta: ['6', '10'], alto: 96, pista: 'Más que la resta y menos que la suma.' }, 'Entre 5 y 11, sin tocarlos: de 6 a 10.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un triángulo isósceles tiene dos lados de 4 y 9. Pon el lado que se repite y el perímetro.', { slots: fila('se repite', 'perímetro'), fichas: ['9', '22', '4', '17', '13'], meta: ['9', '22'], alto: 96, pista: 'Prueba si 4, 4 y 9 cierra.' }, '4, 4 y 9 no cierra: es 9, 9 y 4, que suma 22.')],
  ], 'Media vuelta, tres ángulos y el largo que cierra.');

  // Pitágoras sobre la figura (spec 2026-12-03-ma-interactiva): el plano de un constructor. Se estira un cuadrado, se sube un
  // poste, se tiende una cinta y se busca dónde cae la punta de un árbol.
  const cuadr = (K, x, y, n, u, cls) => { let s = K.r(x, y - n * u, n * u, n * u, cls, 0); for (let i = 1; i < n; i++) s += K.l(x + i * u, y - n * u, x + i * u, y, 'lr') + K.l(x, y - i * u, x + n * u, y - i * u, 'lr'); return s; };
  const esc = (K, x, y, sx = 1) => K.pl([[x + sx * 9, y], [x + sx * 9, y - 9], [x, y - 9]], 'lm');
  const junta = (v, K) => cuadr(K, 14, 176, 6, 10, 'fg') + K.t(44, 150, '36', 'b') + cuadr(K, 84, 176, 8, 10, 'fg') + K.t(124, 142, '64', 'b') + K.t(79, 192, '+', 'b tm')
    + cuadr(K, 186, 176, v.x, 10, v.x === 10 ? 'fo' : 'fa') + K.t(186 + v.x * 5, 192, `${v.x} × ${v.x} = ${v.x * v.x}`, 's ta') + K.t(175, 192, '=', 'b tm');
  const poste = (v, K) => {
    const x = 70, y = 178, u = 13, T = [x, y - v.h * u], E = [x + 9 * u, y], c = Math.hypot(9, v.h), da = v.h === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl la" x1="${x}" y1="${y}" x2="${x}" y2="${K.n(T[1])}" style="stroke-width:6"/>` + K.l(T[0], T[1], E[0], E[1], da ? 'lo gr' : 'lg d') + esc(K, x, y)
      + K.p([[E[0] - 5, y], [E[0] + 5, y], [E[0], y - 10]], 'fz') + K.cota(x, y + 9, E[0], y + 9, '9 m') + K.t((T[0] + E[0]) / 2 + 12, (T[1] + E[1]) / 2 - 6, `${c.toFixed(1)} m`, da ? 'to' : 'tg', 'start') + K.t(300, 26, 'cable: 15 m', 's tm', 'end');
  };
  const parque = (v, K) => {
    const x = 44, y = 178, u = 17, d = [12 / 15, 9 / 15], P = [x + v.l * u * d[0], y - v.l * u * d[1]];
    let s = K.r(x, y - 9 * u, 12 * u, 9 * u, 'fo', 4);
    for (let i = 1; i < 12; i++) s += K.l(x + i * u, y - 9 * u, x + i * u, y, 'lr');
    for (let j = 1; j < 9; j++) s += K.l(x, y - j * u, x + 12 * u, y - j * u, 'lr');
    return s + K.t(x + 6 * u, y + 17, '12 m', 's tm') + K.t(x - 8, y - 4.5 * u, '9 m', 's tm', 'end') + K.l(x, y, P[0], P[1], 'la gr') + K.c(x, y, 5, 'fG') + K.c(x + 12 * u, y - 9 * u, 5, 'fG');
  };
  const arbol = (v, K) => {
    const x = 60, y = 150, u = 14, Q = [x, y - 5 * u], h = Math.hypot(5, v.x), T = [x + v.x * 13 / h * u, y - 5 * u + 5 * 13 / h * u], da = v.x === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl lg" x1="${x}" y1="${y}" x2="${x}" y2="${Q[1]}" style="stroke-width:7"/>` + `<line class="xl ${da ? 'lo' : 'lg'}" x1="${x}" y1="${Q[1]}" x2="${K.n(T[0])}" y2="${K.n(T[1])}" style="stroke-width:5"/>`
      + K.c(T[0], T[1], 9, 'fo') + esc(K, x, y) + K.t(x - 10, y - 2.5 * u + 4, '5 m', 's tm', 'end') + K.t((x + T[0]) / 2 + 10, (Q[1] + T[1]) / 2 - 8, '13 m', 's tg', 'start') + K.l(x, y + 12, x + v.x * u, y + 12, 'la') + K.t(x + v.x * u / 2, y + 28, `${v.x} m`, 's ta');
  };

  xpLec('icf-ma-forma-2', [
    ['Cuadrados sobre los lados',
      xpMira('dibujo', 'Empecemos por la idea: en un triángulo **rectángulo**, dos cuadrados llenan el tercero.', { dib: pit, v: { u: 15, p: 0, q: 0, r: 0, t: '' }, alto: 224 }, [
        ['Los catetos miden tres y cuatro.', {}],
        ['El cuadrado sobre el de tres tiene nueve.', { p: 1 }, '$3^2 = 9$'],
        ['El cuadrado sobre el de cuatro, dieciséis.', { q: 1 }, '$4^2 = 16$'],
        ['Juntos llenan el de la hipotenusa: veinticinco.', { r: 1 }, '$9 + 16 = 25$'],
        ['Entonces la hipotenusa mide cinco.', { t: '3, 4 y 5' }, '$5^2 = 25$'],
      ], 'Hipotenusa al cuadrado = suma de los catetos al cuadrado.'),
      xpHaz('dibujo', 'Los catetos miden **6** y **8**: sus cuadrados tienen 36 y 64 casillas. Estira el cuadrado de la **hipotenusa** hasta que tenga tantas como los dos juntos.', { dib: junta, v: { x: 3 }, metas: { x: 10 }, alto: 200,
        manijas: [{ k: 'x', min: 2, max: 14, paso: 1, cara: 'xy', en: v => [186 + v.x * 10, 176 - v.x * 10], de: (x, y) => ((x - 186) + (176 - y)) / 20 }],
        lee: v => `$36 + 64 = 100$ y tu cuadrado tiene $${v.x * v.x}$`, dice: () => 'Busca el número que multiplicado por sí mismo da 100.' }, '$36 + 64 = 100 = 10^2$: la hipotenusa mide 10.')],
    ['Falta un cateto',
      xpMira('dibujo', 'Segunda idea: para un **cateto** se resta.', { dib: restaCuadrados, v: { e: 0, a: 0, b: 0, c: 0, d: 0, t: '' }, alto: 196 }, [
        ['La hipotenusa mide veinte y un cateto, doce.', { e: 1 }],
        ['El cuadrado grande tiene cuatrocientos.', { a: 1, t: '400' }, '$20^2 = 400$'],
        ['El del cateto, ciento cuarenta y cuatro.', { b: 1, t: '400 y 144' }, '$12^2 = 144$'],
        ['Lo que falta para llenar el grande.', { c: 1, t: '400 − 144 = 256' }, '$400 - 144 = 256$'],
        ['Y el cateto mide dieciséis.', { d: 1, t: '256 = 16 · 16' }, '$16^2 = 256$'],
      ], 'Hipotenusa: suma. Cateto: resta.'),
      xpHaz('dibujo', 'Un cable de **15 m** baja de la punta de un poste hasta una estaca que está a **9 m** del pie. Sube la punta del poste hasta que el cable quede justo.', { dib: poste, v: { h: 4 }, metas: { h: 12 }, alto: 204,
        manijas: [{ k: 'h', min: 2, max: 12.5, paso: 0.5, cara: 'v', en: v => [70, 178 - v.h * 13], de: (x, y) => (178 - y) / 13 }],
        lee: v => `$9^2 + ${v.h}^2 = ${Math.round((81 + v.h * v.h) * 100) / 100}$ y $15^2 = 225$`, dice: () => 'Al cuadrado del cable quítale el del cateto que conoces.' }, '$225 - 81 = 144 = 12^2$: el poste mide 12 m.')],
    ['Familias y atajos',
      xpMira('dibujo', 'Tercera idea: los múltiplos de una **familia** también sirven.', { dib: familia, v: { a: 1, b: 1, e: 0, q: 0, f: 0 }, alto: 210 }, [
        ['Toma tres, cuatro y cinco.', { e: 1 }],
        ['Multiplica por diez el primero.', { a: 10 }],
        ['Y los otros dos también.', { b: 10 }],
        ['Sigue siendo rectángulo: se agrandó parejo.', { q: 1 }, '$900 + 1\\,600 = 2\\,500$'],
        ['Otras familias: 5, 12, 13 y 8, 15, 17.', { f: 1 }],
      ], 'Reconoce 3-4-5, 5-12-13, 8-15-17 y sus múltiplos.'),
      xpHaz('dibujo', 'Un parque mide **12 m** por **9 m**. Tiende la cinta desde una esquina hasta la opuesta y mira cuánto mide.', { dib: parque, v: { l: 2 }, metas: { l: 15 }, alto: 204,
        manijas: [{ k: 'l', min: 1, max: 15, paso: 1, cara: 'xy', en: v => [44 + v.l * 17 * 0.8, 178 - v.l * 17 * 0.6], de: (x, y) => ((x - 44) * 0.8 + (178 - y) * 0.6) / 17 }],
        lee: v => `cinta: $${v.l}$ m · por las orillas: $12 + 9 = 21$ m`, dice: () => 'Llévala hasta la esquina de enfrente.' }, 'Es la familia 3-4-5 por tres: la diagonal mide 15 y ahorra $21 - 15 = 6$ m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un árbol se quiebra a **5 m** del suelo y la parte caída mide **13 m**. Arrastra por el suelo hasta que la punta toque justo ahí.', { dib: arbol, v: { x: 4 }, metas: { x: 12 }, alto: 190,
        manijas: [{ k: 'x', min: 2, max: 16, paso: 1, cara: 'h', en: v => [60 + v.x * 14, 162], de: x => (x - 60) / 14 }],
        lee: v => `$5^2 + ${v.x}^2 = ${25 + v.x * v.x}$ y $13^2 = 169$`, dice: () => 'La parte caída es la hipotenusa: aquí se resta.' }, '$169 - 25 = 144 = 12^2$: la punta cae a 12 m del pie. El árbol medía $5 + 13 = 18$ m.')],
  ], 'Dos cuadrados llenan el tercero: suma o resta.');

  xpLec('icf-ma-forma-3', [
    ['Misma forma',
      xpMira('dibujo', 'Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.', { dib: som, v: { k: 1, f: 0, t: '' }, alto: 190 }, [
        ['Un palo de 5 da una sombra de 2.', {}],
        ['Un poste da una sombra de 6: el triple.', { k: 3, t: 'sombra × 3' }, '$6 \\div 2 = 3$'],
        ['El Sol llega igual: los ángulos no cambian.', {}],
        ['Entonces la altura también es el triple.', { f: 1, t: 'altura × 3' }, '$5 \\cdot 3 = 15$'],
        ['No se suma: se multiplica.', {}],
      ], 'Halla por cuánto creció un lado y úsalo en los demás.'),
      xpHaz('fichas', 'Dos triángulos son semejantes: 5, 7 y 9; y 20, ?, ?. Pon los otros dos.', { slots: fila('el de 7', 'el de 9'), fichas: ['28', '36', '22', '24', '35'], meta: ['28', '36'], alto: 96, pista: 'Mira por cuánto se multiplicó el 5.' }, 'Por 4: $7 \\cdot 4 = 28$ y $9 \\cdot 4 = 36$.')],
    ['Paralelas',
      xpMira('dibujo', 'Segunda idea: las **paralelas** parten dos rectas en la misma razón.', { dib: tales, v: { a: 0, b: 0, c: 0, d: 0, f: 0 }, alto: 184 }, [
        ['En una recta los trozos miden 4 y 6.', { a: 1 }],
        ['El segundo es uno y medio veces el primero.', { b: 1 }, '$6 \\div 4 = 1.5$'],
        ['En la otra recta, el primero mide 10.', { c: 1 }],
        ['El segundo guarda la razón.', { d: 1 }, '$10 \\cdot 1.5 = 15$'],
        ['A eso se le llama teorema de Tales.', { f: 1 }],
      ], 'Tales: la razón entre los trozos es la misma.'),
      xpHaz('fichas', 'Los trozos de una recta miden 3 y 12; en la otra, el primero mide 5. Pon la razón y el segundo trozo.', { slots: fila('razón', 'segundo'), fichas: ['4', '20', '14', '9', '15'], meta: ['4', '20'], alto: 96, pista: 'Divide el segundo entre el primero.' }, '$12 \\div 3 = 4$ y $5 \\cdot 4 = 20$.')],
    ['Al escalar',
      xpMira('dibujo', 'Tercera idea: si los lados crecen por k, el **área** crece por k².', { dib: cuad, v: { k: 1, t: '' }, alto: 196 }, [
        ['Un cuadrado de lado uno: una baldosa.', { t: 'lado 1: 1' }],
        ['Con el lado doble, cuatro baldosas.', { k: 2, t: 'lado 2: 4' }, '$2^2 = 4$'],
        ['Con el triple, nueve.', { k: 3, t: 'lado 3: 9' }, '$3^2 = 9$'],
        ['Un cubo crece con el factor al cubo.', {}, '$3^3 = 27$'],
        ['El perímetro crece igual que el lado.', {}],
      ], 'Largo: k. Área: k². Volumen: k³.'),
      xpHaz('fichas', 'Una maqueta crece por 5. Pon por cuánto se multiplican su pintura y su volumen.', { slots: fila('pintura', 'volumen'), fichas: ['25', '125', '5', '10', '15'], meta: ['25', '125'], alto: 96, pista: 'La pintura cubre superficie.' }, '$5^2 = 25$ y $5^3 = 125$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un plano 1 : 50 una sala mide 8 cm por 6 cm. Pon su largo real en metros y su área real en m².', { slots: fila('largo (m)', 'área (m²)'), fichas: ['4', '12', '24', '3', '48'], meta: ['4', '12'], alto: 96, pista: 'Cada centímetro son 50 cm: medio metro.' }, '8 cm son 4 m y 6 cm son 3 m: $4 \\cdot 3 = 12$.')],
  ], 'Un mismo factor para los lados; su cuadrado para el área.');

  xpLec('icf-ma-forma-4', [
    ['Tres nombres',
      xpMira('dibujo', 'Empecemos por la idea: los lados se nombran **desde θ**.', { dib: rec, v: { e: 3, f: 0, t: '' }, alto: 198 }, [
        ['Este es el ángulo desde el que miramos.', {}],
        ['El cateto de enfrente es el opuesto; el que lo toca, el adyacente.', { f: 1 }],
        ['La hipotenusa está frente al ángulo recto.', {}],
        ['Seno: opuesto sobre hipotenusa.', { t: 'sen θ = 9/15' }, '$\\tfrac{9}{15} = 0.6$'],
        ['Coseno: adyacente sobre hipotenusa.', { t: 'cos θ = 12/15' }, '$\\tfrac{12}{15} = 0.8$'],
        ['Tangente: opuesto sobre adyacente.', { t: 'tan θ = 9/12' }, '$\\tfrac{9}{12} = 0.75$'],
      ], 'Seno op/hip, coseno ady/hip, tangente op/ady.'),
      xpHaz('fichas', 'Opuesto 8, adyacente 6, hipotenusa 10. Pon el seno y la tangente.', { slots: fila('sen', 'tan'), fichas: ['8/10', '8/6', '6/10', '6/8', '10/8'], meta: ['8/10', '8/6'], alto: 96, pista: 'El seno lleva abajo la hipotenusa; la tangente, el adyacente.' }, 'sen = 8/10 y tan = 8/6.')],
    ['Solo importa el ángulo',
      xpMira('dibujo', 'Segunda idea: al agrandar el triángulo la **razón** no cambia.', { dib: rec, v: { e: 1, f: 0, t: '' }, alto: 198 }, [
        ['Uno pequeño: opuesto 3 e hipotenusa 5.', { f: 1, t: '3/5 = 0.6' }],
        ['Al doble: seis y diez.', { e: 2, t: '6/10 = 0.6' }],
        ['Al triple: nueve y quince.', { e: 3, t: '9/15 = 0.6' }],
        ['Los lados cambian; el seno, no.', {}],
        ['Por eso basta saber el ángulo para saber la razón.', {}],
      ], 'Cada ángulo tiene su seno, su coseno y su tangente.'),
      xpHaz('fichas', 'La tangente de un ángulo es 3/4. Si el adyacente mide 20, pon el opuesto y la hipotenusa.', { slots: fila('opuesto', 'hipotenusa'), fichas: ['15', '25', '19', '35', '12'], meta: ['15', '25'], alto: 96, pista: 'Todo creció por cinco.' }, 'Por 5: 15, 20 y 25.')],
    ['Medir sin llegar',
      xpMira('dibujo', 'Tercera idea: con un **ángulo** y un lado se halla otro.', { dib: cerro, v: { a: 0, b: 0, c: 0, d: 0, e: 0, q: '' }, alto: 208 }, [
        ['Desde sesenta metros se mira la punta de un cerro.', { a: 1 }],
        ['La tangente de ese ángulo es 0.7.', { b: 1 }],
        ['Altura sobre distancia es la tangente.', { c: 1, q: 'h ÷ 60 = 0.7' }, '$\\tfrac{h}{60} = 0.7$'],
        ['Entonces la altura es distancia por tangente.', { d: 1, q: 'h = 60 · 0.7' }, '$60 \\cdot 0.7 = 42$'],
        ['Si tienes la hipotenusa, usa el seno.', { e: 1 }],
      ], 'Escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('fichas', 'Una rampa de 12 m forma 30° con el piso (seno 0.5). Pon la altura que sube y la de una de 20 m igual de inclinada.', { slots: fila('de 12 m', 'de 20 m'), fichas: ['6', '10', '24', '12', '15'], meta: ['6', '10'], alto: 96, pista: 'La rampa es la hipotenusa.' }, '$12 \\cdot 0.5 = 6$ y $20 \\cdot 0.5 = 10$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A 40 m de un edificio se ve el techo a 45° (tangente 1), con los ojos a 1.5 m del piso. Pon lo que sube desde los ojos y la altura total.', { slots: fila('desde los ojos', 'total'), fichas: ['40', '41.5', '38.5', '45', '60'], meta: ['40', '41.5'], alto: 96, pista: 'Falta sumar la altura de los ojos.' }, '$40 \\cdot 1 = 40$ y $40 + 1.5 = 41.5$.')],
  ], 'Nombra los lados desde θ y escoge la razón.');
}
;
//#archivo js/explora-icf-ma-6-pasos.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es un
// ángulo, el cuadrado y la raíz, los nombres del triángulo rectángulo, la misma forma con otro tamaño y dividir dos lados, hasta las
// trampas que más salen (paralelas, Pitágoras escondido, el trozo en lugar del lado, k frente a k², la razón mal escogida).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const nombre = g => (g < 89.5 ? 'agudo' : g < 90.5 ? 'recto' : g < 179.5 ? 'obtuso' : 'llano');
  // Ángulo de g grados con vértice en (170, 150).
  const angulo = (v, K) => {
    const [x, y] = K.at(170, 150, 120, v.g);
    return K.l(170, 150, 300, 150, 'lm gr') + K.sec(170, 150, 40, 0, v.g, 'fa') + K.l(170, 150, x, y, 'la gr') + K.c(170, 150, 4, 'fk') +
      K.t(310, 40, `${Math.round(v.g)}°`, 'b', 'end') + K.t(310, 62, v.n ? nombre(v.g) : '', 'ta', 'end') + K.t(170, 182, v.t || '', 's tm');
  };
  // Dos paralelas cortadas por una recta a 65°: k = 1 un ángulo, 2 su copia abajo, 3 los opuestos, 4 los vecinos.
  const PA = [150, 60], PB = [150 - 70 / Math.tan(65 * Math.PI / 180), 130];
  const paralelas = (v, K) => {
    const [x1, y1] = K.at(PA[0], PA[1], 50, 65), [x2, y2] = K.at(PB[0], PB[1], 50, 245);
    let h = K.l(30, 60, 310, 60, 'lm gr') + K.l(30, 130, 310, 130, 'lm gr') + K.l(x1, y1, x2, y2, 'la gr');
    for (const [P, on] of [[PA, v.k >= 1], [PB, v.k >= 2]]) {
      if (on) h += K.sec(P[0], P[1], 20, 0, 65, 'fg');
      if (v.k >= 3 && P === PA) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 3 && P === PB) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 4) h += K.sec(P[0], P[1], 20, 65, 180, 'ff') + K.sec(P[0], P[1], 20, 245, 360, 'ff');
    }
    return h + K.t(170, 178, v.t || '', 'ta') + (v.k >= 1 ? K.t(310, 24, '65°', 's tg', 'end') : '') + (v.k >= 4 ? K.t(310, 44, '115°', 's tf', 'end') : '');
  };
  // Cuadrado de k × k baldosas.
  const cuadro = (v, K) => {
    const n = Math.round(v.k), u = 22; let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(120 - n * u / 2 + i * u, 20 + j * u, u - 2, u - 2, 'fa', 2);
    return s + K.t(250, 80, v.t || '', 'ta', 'start');
  };
  // Triángulo rectángulo: catetos 160 × 90, ángulo recto abajo a la derecha.
  const rectangulo = (v, K) => {
    const A = [70, 150], B = [230, 150], C = [230, 60];
    return K.p([A, B, C], 'fn') + K.r(218, 138, 12, 12, 'fn', 0) +
      (v.c ? K.l(A[0], A[1], B[0], B[1], 'lg gr') + K.l(B[0], B[1], C[0], C[1], 'lg gr') + K.t(150, 170, 'cateto', 's tg') + K.t(240, 110, 'cateto', 's tg', 'start') : '') +
      (v.h ? K.l(A[0], A[1], C[0], C[1], 'lf gr') + K.t(134, 92, 'hipotenusa', 's tf', 'end') : '') + K.t(170, 28, v.t || '', 'ta');
  };
  // Techo isósceles de lados 10 y base 12 (u = 12), con la altura.
  const techo = (v, K) => {
    const u = 12, A = [170 - 6 * u, 160], B = [170 + 6 * u, 160], C = [170, 160 - 8 * u];
    return K.p([A, B, C], 'fa') + K.t(130, 104, '10', 's', 'end') + K.t(210, 104, '10', 's', 'start') +
      (v.a ? K.l(170, 160, 170, C[1], 'lg gr') + K.r(170, 148, 12, 12, 'fn', 0) + K.t(134, 178, '6', 's tm') + K.t(206, 178, '6', 's tm') : K.t(170, 178, '12', 's tm')) +
      (v.hh ? K.t(178, 120, v.hh, 's tg', 'start') : '') + K.t(296, 40, v.t || '', 'ta', 'end');
  };
  // Dos fotos: la de 2 × 3 y otra de w × h (u = 20), con una cara adentro.
  const foto = (v, K) => {
    const u = 20, cara = (x, y, w, h) => `<ellipse class="xf fg" cx="${K.n(x + w / 2)}" cy="${K.n(y + h * 0.45)}" rx="${K.n(w * 0.28)}" ry="${K.n(h * 0.28)}"/>`;
    const fw = v.w * u, fh = v.h * u;
    return K.r(30, 190 - 3 * u, 2 * u, 3 * u, 'fc', 2) + cara(30, 190 - 3 * u, 2 * u, 3 * u) + K.t(50, 204, '2 × 3', 's tm') +
      K.r(120, 190 - fh, fw, fh, 'fc', 2) + cara(120, 190 - fh, fw, fh) + K.t(120 + fw / 2, 204, `${String(Math.round(v.w * 10) / 10)} × ${String(Math.round(v.h * 10) / 10)}`, 's tm') + K.t(320, 24, v.t || '', 'ta', 'end');
  };
  // Triángulo con una paralela a la base que corta un tercio desde la punta.
  const encaje = (v, K) => {
    const A = [170, 20], B = [50, 170], C = [290, 170], D = [A[0] + (B[0] - A[0]) / 3, A[1] + 50], E = [A[0] + (C[0] - A[0]) / 3, A[1] + 50];
    return K.p([A, B, C], 'fn') + K.f(v.p, K.p([A, D, E], 'fa')) + K.l(D[0], D[1], E[0], E[1], 'lg gr') +
      (v.l ? K.t(D[0] - 10, (A[1] + D[1]) / 2 + 6, '4', 's tg', 'end') + K.t((D[0] + B[0]) / 2 - 10, (D[1] + B[1]) / 2, v.l > 1 ? '8' : '', 's tf', 'end') + K.t(72, 110, v.l > 1 ? '' : '12', 's tm', 'end') : '') +
      K.t(170, 188, '15', 's tm') + (v.b ? K.t(170, D[1] - 6, v.b, 's tg') : '') + K.t(330, 30, v.t || '', 'ta', 'end');
  };
  // Rampa: sube e y avanza 4e (u = 28).
  const rampa = (v, K) => {
    const u = 28, x0 = 50, y0 = 160, b = 4 * v.e * u, h = v.e * u;
    return K.p([[x0, y0], [x0 + b, y0], [x0 + b, y0 - h]], 'fa') + K.r(x0 + b - 10, y0 - 10, 10, 10, 'fn', 0) + K.ang([x0, y0], [x0 + b, y0], [x0 + b, y0 - h], 34, '', 'fg') +
      K.t(x0 + b / 2, y0 + 18, `avanza ${Math.round(4 * v.e)}`, 's tm') + K.t(x0 + b + 6, y0 - h / 2 + 4, `sube ${Math.round(v.e)}`, 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
  };
  // Notables: m = 0 equilátero de lado 2, 1 partido en dos (30°-60°-90°), 2 cuadrado con su diagonal (45°).
  const notables = (v, K) => {
    const m = Math.round(v.m);
    if (m === 2) return K.r(120, 50, 100, 100, 'fn', 0) + K.l(120, 150, 220, 50, 'la gr') + K.ang([120, 150], [220, 150], [220, 50], 30, '45°', 'fg') + K.t(170, 168, '1', 's tm') + K.t(230, 104, '1', 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
    const A = [110, 170], B = [230, 170], C = [170, 170 - 103.92];
    let h = K.p([A, B, C], m ? "fn" : "fa") + K.t(132, 112, '2', 's', 'end') + K.t(208, 112, '2', 's', 'start');
    if (m === 1) h += K.p([C, [170, 170], B], 'fa') + K.l(170, 170, C[0], C[1], 'lg gr') + K.t(200, 186, '1', 's tg') + K.t(164, 128, '√3', 's tg', 'end') + K.ang(C, [170, 170], B, 22, '30°', 'fg');
    else h += K.t(170, 186, '2', 's tm');
    return h + K.t(170, 30, v.t || '', 'ta');
  };

  // ── Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado, no la respuesta. n la cambia por momentos.
  const vara = (K, x1, y1, x2, y2, cls, w = 6) => `<line class="xl ${cls}" x1="${K.n(x1)}" y1="${K.n(y1)}" x2="${K.n(x2)}" y2="${K.n(y2)}" style="stroke-width:${w}"/>`;
  // Palitos de 4, 6 y 11 cm (24 px por cm). n = 1: el 4 y el 6 en fila bajo el 11; n = 2: el 6 al final del 11 y el 4 frente a lo que queda.
  const palitos = (K, n) => {
    const x0 = 40, u = 24, X = c => x0 + c * u;
    let s = vara(K, X(0), 30, X(11), 30, 'la') + K.t(X(5.5), 20, '11 cm', 's ta');
    if (n === 1) {
      return s + vara(K, X(0), 74, X(4), 74, 'lm') + vara(K, X(4), 74, X(10), 74, 'lg') + K.t(X(2), 64, '4', 's tm') + K.t(X(7), 64, '6', 's tg')
        + K.l(X(10), 74, X(11), 74, 'lf d') + K.t(X(10.5), 96, 'falta 1', 's tf') + K.t(X(5), 96, '4 + 6 = 10', 's tm');
    }
    if (n === 2) {
      return s + vara(K, X(5), 66, X(11), 66, 'lg') + K.t(X(8), 56, '6', 's tg') + K.l(X(0), 66, X(5), 66, 'lm d') + K.t(X(2.5), 56, 'quedan 5', 's tm')
        + vara(K, X(0), 102, X(4), 102, 'lm') + K.t(X(2), 92, '4', 's tm') + K.t(X(7), 106, '4 es menor que 5', 's tf');
    }
    return s + vara(K, X(0), 66, X(6), 66, 'lg') + K.t(X(3), 56, '6 cm', 's tg') + vara(K, X(0), 102, X(4), 102, 'lm') + K.t(X(2), 92, '4 cm', 's tm');
  };
  // Triángulo con 50° y 75° en la base: los lados se dibujan solo un trecho; el tercer ángulo queda arriba, sin dibujar.
  const dosAngulos = K => {
    const A = [60, 124], B = [280, 124], P = K.at(A[0], A[1], 74, 50), Q = K.at(B[0], B[1], 74, 105), P2 = K.at(A[0], A[1], 104, 50), Q2 = K.at(B[0], B[1], 104, 105);
    return K.l(30, A[1], 310, A[1], 'lm') + vara(K, A[0], A[1], B[0], B[1], 'la', 4) + vara(K, A[0], A[1], P[0], P[1], 'la', 4) + vara(K, B[0], B[1], Q[0], Q[1], 'la', 4)
      + K.l(P[0], P[1], P2[0], P2[1], 'lm d') + K.l(Q[0], Q[1], Q2[0], Q2[1], 'lm d') + K.ang(A, B, P, 22, '50°', 'fg', 's tg') + K.ang(B, A, Q, 22, '75°', 'fg', 's tg')
      + K.c(A[0], A[1], 3.5, 'fk') + K.c(B[0], B[1], 3.5, 'fk') + K.t(170, 148, 'el tercer ángulo queda arriba: ?', 's tm');
  };
  // Tabla de 25 dm contra un muro, con el pie a 7 dm (5 px por dm). n = 1: la altura de 26 que no cabe; n = 2: el ángulo recto y la altura de 24.
  const tabla = (K, n) => {
    const y = 140, mx = 250, u = 5, pie = mx - 7 * u, top = y - 24 * u;
    let s = K.r(mx, 10, 12, y - 10, 'fz', 0) + K.l(20, y, 310, y, 'la gr') + vara(K, pie, y, mx, top, 'la', 5) + K.c(mx, top, 3.5, 'fk');
    s += K.t(226, 78, '25 dm', 's ta', 'end') + K.cota(pie, y + 8, mx, y + 8, '7 dm');
    if (n === 1) s += K.l(mx - 6, y, mx - 6, y - 26 * u, 'lf d') + K.t(mx - 12, y - 26 * u + 4, '¿26?', 's tf', 'end');
    if (n === 2) s += K.pl([[mx - 9, y], [mx - 9, y - 9], [mx, y - 9]], 'lm');
    return s + K.t(mx + 18, 80, n === 2 ? 'altura 24' : 'altura ?', n === 2 ? 's tg' : 's tm', 'start');
  };
  // Pantalla de 24 por 10 (10 px por unidad) con su diagonal por medir.
  const pantalla = K => K.r(50, 20, 240, 100, 'fn', 4) + K.l(50, 120, 290, 20, 'la d') + K.t(160, 58, '?', 'ta')
    + K.cota(50, 130, 290, 130, '24') + K.cota(300, 20, 300, 120, '10');
  // Dos terrenos de la misma forma, el grande con el lado triple. n = 1: el grande hecho de 9 pequeños; n = 2: solo 3 de ellos, en fila.
  const terrenos = (K, n) => {
    const w = 48, h = 30, gx = 160, gy = 30;
    let s = K.r(40, 90, w, h, 'fg', 2) + K.t(64, 109, '40 m²', 's') + K.cota(40, 128, 88, 128, 'lado');
    s += K.r(gx, gy, 3 * w, 3 * h, 'fa', 2) + K.cota(gx, 128, gx + 3 * w, 128, 'el triple');
    if (!n) return s + K.t(gx + 1.5 * w, gy + 1.5 * h + 6, '?', 'b');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      if (n === 2 && j !== 2) continue;
      s += K.r(gx + i * w + 2, gy + j * h + 2, w - 4, h - 4, 'fg', 2) + K.t(gx + i * w + w / 2, gy + j * h + h / 2 + 5, '40', 's');
    }
    return s + (n === 2 ? K.t(gx + 1.5 * w, 20, 'tres copias: solo una fila', 's tf') : '');
  };
  // Dos tanques de la misma forma: el grande, del doble de alto.
  const tanques = K => K.l(20, 140, 320, 140, 'lm') + K.caja([70, 140], 24, 1, 1, 1, 'fg', false) + K.caja([200, 140], 48, 1, 1, 1, 'fa', false)
    + K.t(70, 160, '50 litros', 's tg') + K.t(200, 160, '¿cuántos litros?', 's ta') + K.t(98, 124, 'alto', 's tm', 'start') + K.t(248, 104, 'doble de alto', 's tm', 'start');
  // El árbol visto a 30 m con 35° (5 px por m). n = 1: el adyacente; n = 2: también el opuesto; n = 3: la hipotenusa, que no se conoce.
  const arbol = (K, n) => {
    const y = 136, O = [40, y], T = [190, y], top = [190, 31];
    let s = K.l(14, y, 326, y, 'la gr') + K.r(186, 64, 8, y - 64, 'fz', 1) + K.c(190, 51, 20, 'fg') + K.l(O[0], O[1], top[0], top[1], n === 3 ? 'lf' : 'lm d');
    s += K.ang(O, T, top, 28, '35°', 'fg', 's tg') + K.c(O[0], O[1], 4, 'fk') + K.cota(O[0], y + 8, T[0], y + 8, '30 m');
    if (n >= 1) s += vara(K, O[0], y, T[0], y, 'lg', 4) + K.t(130, y - 6, 'adyacente', 's tg');
    if (n >= 2) s += vara(K, 218, y, 218, top[1], 'la', 3);
    if (n === 3) s += K.t(86, 60, 'hipotenusa: ?', 's tf');
    return s + K.t(226, 96, n >= 2 ? 'h, opuesto' : 'h', n >= 2 ? 's ta' : 'ta', 'start');
  };
  // La antena con su cuerda de 50 m a 60° del suelo.
  const antena = K => {
    const y = 140, B = [230, y], top = [230, 19], P = [160, y];
    return K.l(14, y, 326, y, 'la gr') + vara(K, B[0], B[1], top[0], top[1], 'la', 4) + K.c(top[0], top[1], 4, 'fk') + K.l(P[0], P[1], top[0], top[1], 'lg')
      + K.pl([[B[0] - 9, y], [B[0] - 9, y - 9], [B[0], y - 9]], 'lm') + K.ang(P, B, top, 26, '60°', 'fg', 's tg') + K.c(P[0], P[1], 3.5, 'fk')
      + K.t(186, 76, '50 m', 's tg', 'end') + K.t(240, 84, 'h', 'ta', 'start');
  };

  xpAmplia('icf-ma-forma-1', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es un ángulo',
        xpMira('dibujo', 'Un **ángulo** es cuánto se abre un rayo respecto a otro. Se mide en **grados**, y la vuelta completa tiene 360.', { dib: angulo, v: { g: 0, n: 0, t: '' }, alto: 196 }, [
          ['En la lección de círculos viste que un sector es una fracción de la vuelta de 360°.', {}],
          ['Un ángulo es la abertura entre dos rayos que salen del mismo punto: el vértice.', { g: 50, t: 'vértice' }],
          ['Media vuelta forma una recta y mide 180°.', { g: 180, n: 1, t: '' }],
          ['Un cuarto de vuelta mide 90°: el ángulo recto, como la esquina de un cuaderno.', { g: 90, n: 1 }],
          ['Un ángulo de menos de 90° se llama agudo.', { g: 40, n: 1 }],
          ['Uno de más de 90° y menos de 180° se llama obtuso.', { g: 130, n: 1 }],
        ], 'Vuelta 360°, recta 180°, recto 90°; menos de 90° agudo, más, obtuso.'),
        xpHaz('dibujo', 'Abre el ángulo hasta **135°**: un recto y medio recto más.', { dib: angulo, v: { g: 30, n: 1 }, metas: { g: 135 }, alto: 240, manijas: [{ k: 'g', min: 0, max: 180, paso: 15, et: 'grados' }],
          lee: v => `$${v.g}^\\circ$`, dice: () => 'Medio recto son 45°.' }, '$90^\\circ + 45^\\circ = 135^\\circ$: un ángulo obtuso.')],
    ],
    despues: [
      ['Más difícil: ángulos entre paralelas',
        xpMira('dibujo', 'Cuando una recta corta dos **paralelas** aparecen ocho ángulos. Parecen muchos, pero solo hay **dos** medidas.', { dib: paralelas, v: { k: 0, t: '' }, alto: 190 }, [
          ['Dos rectas paralelas nunca se cruzan, como los rieles de un tren.', {}],
          ['Una tercera recta las corta y forma cuatro ángulos en cada cruce: ocho en total.', { t: 'ocho ángulos' }],
          ['Este ángulo mide 65°.', { k: 1, t: '65°' }],
          ['Los dos cruces son copias: abajo, en la misma posición, también mide 65°.', { k: 2, t: 'copia' }],
          ['El de enfrente, opuesto por el vértice, es igual: otro 65° en cada cruce.', { k: 3, t: 'opuestos' }],
          ['Los vecinos sobre una recta suman 180°: los que faltan miden 115°.', { k: 4, t: '65° y 115°' }, '$180 - 65 = 115$'],
        ], 'Entre paralelas solo hay dos medidas, y entre las dos suman 180°.'),
        xpHaz('fichas', 'Una recta corta dos paralelas y uno de los ángulos mide 70°. Pon las dos medidas que aparecen en los ocho ángulos.', { slots: fila('iguales a él', 'los otros'), fichas: ['70°', '110°', '20°', '90°', '140°'], meta: ['70°', '110°'], alto: 96, pista: 'Los vecinos sobre una recta completan media vuelta.' }, 'Cuatro miden 70° y cuatro, $180 - 70 = 110^\\circ$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pablo tiene palitos de 4 cm, 6 cm y 11 cm y dice que con ellos arma un triángulo. ¿Tiene razón?', { figura: { alto: 120, alt: 'Tres palitos de 11, 6 y 4 cm', dib: palitos }, letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 4 + 6 + 11 = 21, que es un número grande.'], ['Sí, porque 11 − 6 = 5 y 4 es menor que 5.'], ['No, porque 4 + 6 = 10, que no alcanza a 11.'], ['No, porque los tres lados deben ser iguales.']] }, [
        ['Prueba clave: los dos lados cortos juntos deben pasar al largo.', {}],
        ['4 + 6 = 10, menos que 11: los cortos no alcanzan. Es No.', { fig: 1 }, '$4 + 6 = 10 < 11$'],
        ['A suma los tres: ese número no decide nada.', { luz: [0], nota: { 0: 'no decide' }, fig: 0 }],
        ['B hace una resta cierta, pero que 4 sea menor que 5 dice justo que no cierra.', { luz: [1], nota: { 1: 'concluye mal' }, fig: 2 }],
        ['D exige lados iguales: eso es solo el triángulo equilátero.', { luz: [3], nota: { 3: 'falso' }, fig: 0 }],
        ['C compara los cortos con el largo. Es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 1 }],
      ], 'Haz la prueba con los dos lados cortos antes de leer los porqués.'),
      xpHaz('hoja', 'Un triángulo tiene ángulos de 50° y 75°. Marta dice que el tercero es obtuso. ¿Tiene razón? Subraya.', { figura: { alto: 156, alt: 'Un triángulo con 50° y 75° en la base; el tercer ángulo queda arriba', dib: dosAngulos }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 50 + 75 = 125, que pasa de 90.'], ['No, porque el tercero mide 55°, menos de 90.'], ['Sí, porque todo triángulo tiene un ángulo obtuso.'], ['No, porque el tercero mide 125°.']], pista: 'Halla primero el tercer ángulo: los tres suman 180°.' }, '$180 - 125 = 55^\\circ$: es agudo.')],
    cierre: 'Vuelta 360°, recta 180°; entre paralelas, dos medidas; y los lados cortos deben pasar al largo.',
  });

  xpAmplia('icf-ma-forma-2', {
    conecta: 'icf-ma-forma-1',
    desde: [
      ['Desde cero: el cuadrado y la raíz',
        xpMira('dibujo', 'Para Pitágoras hacen falta dos operaciones: **elevar al cuadrado** y su contraria, **sacar la raíz cuadrada**.', { dib: cuadro, v: { k: 1, t: '' }, alto: 170 }, [
          ['En la lección de ángulos viste que un ángulo recto mide 90°, como una esquina.', {}],
          ['Elevar al cuadrado es multiplicar un número por sí mismo: 3² es 3 por 3.', { k: 3, t: '3² = 3 · 3' }],
          ['Se llama así porque es el área de un cuadrado de ese lado: 9 baldosas.', { t: '3² = 9' }],
          ['Un cuadrado de lado 5 tiene 25 baldosas: 5² = 25.', { k: 5, t: '5² = 25' }],
          ['La raíz cuadrada va al revés: un cuadrado de 25 baldosas tiene lado 5.', { t: '√25 = 5' }],
          ['Con números grandes es igual: la raíz de 144 es 12, porque 12 por 12 da 144.', {}, '$\\sqrt{144} = 12$'],
        ], 'Cuadrado: el número por sí mismo. Raíz: el lado del cuadrado que da ese número.'),
        xpHaz('fichas', 'Pon el valor de $7^2$ y de $\\sqrt{81}$.', { slots: fila('7²', '√81'), fichas: ['49', '9', '14', '40.5', '3'], meta: ['49', '9'], alto: 96, pista: 'Al cuadrado no es por 2. La raíz busca el número que, por sí mismo, da 81.' }, '$7 \\cdot 7 = 49$ y $9 \\cdot 9 = 81$.')],
      ['Desde cero: los nombres del triángulo rectángulo',
        xpMira('dibujo', 'Pitágoras solo vale en el **triángulo rectángulo**, y usa los nombres de sus lados.', { dib: rectangulo, v: { c: 0, h: 0, t: '' }, alto: 186 }, [
          ['Un triángulo rectángulo tiene un ángulo recto, marcado con un cuadradito.', { t: 'ángulo recto' }],
          ['Los dos lados que forman el ángulo recto se llaman catetos.', { c: 1, t: 'catetos' }],
          ['El lado de enfrente del ángulo recto se llama hipotenusa.', { h: 1, t: 'hipotenusa' }],
          ['La hipotenusa es siempre el lado más largo.', { t: 'la más larga' }],
          ['Si el triángulo no tiene ángulo recto, Pitágoras no sirve.', { t: '' }],
        ], 'Catetos: los del ángulo recto. Hipotenusa: la de enfrente, la más larga.'),
        xpHaz('hoja', 'Un triángulo rectángulo tiene lados de 9, 12 y 15. Subraya la **hipotenusa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['9'], ['12'], ['15']], pista: 'La hipotenusa está enfrente del ángulo recto. ¿Cómo es comparada con los otros?' }, 'La hipotenusa es la más larga: 15.')],
    ],
    despues: [
      ['Más difícil: Pitágoras escondido',
        xpMira('dibujo', 'Muchas veces el triángulo rectángulo **no está a la vista**: hay que trazarlo, por ejemplo con una altura.', { dib: techo, v: { a: 0, hh: '', t: '' }, alto: 196 }, [
          ['Un techo es un triángulo con dos lados de 10 m y una base de 12 m. ¿Qué tan alto es?', {}],
          ['La altura baja derecho desde la punta y parte la base en dos: 6 y 6.', { a: 1 }],
          ['Aparecen dos triángulos rectángulos, cada uno con hipotenusa 10 y cateto 6.', { a: 1, t: '10 y 6' }],
          ['La altura es el otro cateto: 100 menos 36 da 64, y la raíz es 8.', { a: 1, hh: '8', t: 'altura 8' }, '$\\sqrt{100 - 36} = 8$'],
          ['Con la altura sale el área del techo: 12 por 8 entre 2, son 48 m².', { a: 1, hh: '8', t: 'área 48' }, '$\\tfrac{12 \\cdot 8}{2} = 48$'],
        ], 'Traza la altura o la diagonal: ahí aparece el triángulo rectángulo.'),
        xpHaz('dibujo', 'Un techo tiene **16 m** de base y dos lados iguales de **17 m**. Sube la punta hasta que los lados midan justo eso.', { dib: (v, K) => { const y = 186, u = 10, P = [170, y - v.h * u], l = Math.hypot(8, v.h), da = v.h === 15; return K.p([[90, y], [250, y], P], da ? 'fo' : 'fa') + K.l(170, y, 170, P[1], 'lg d') + K.pl([[179, y], [179, y - 9], [170, y - 9]], 'lm') + K.cota(90, y + 8, 170, y + 8, '8') + K.cota(170, y + 8, 250, y + 8, '8') + K.t(116, y - v.h * u / 2 - 2, `${l.toFixed(1)}`, da ? 'to' : 'tg', 'end') + K.t(178, y - v.h * u / 2 + 4, v.h, 'ta', 'start'); }, v: { h: 6 }, metas: { h: 15 }, alto: 214,
          manijas: [{ k: 'h', min: 3, max: 16, paso: 1, cara: 'v', en: v => [170, 186 - v.h * 10], de: (x, y) => (186 - y) / 10 }],
          lee: v => `$8^2 + ${v.h}^2 = ${64 + v.h * v.h}$ y $17^2 = 289$`, dice: () => 'La altura parte la base en dos de 8: mira uno solo de los dos triángulos.' }, '$\\sqrt{289 - 64} = \\sqrt{225} = 15$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tabla de 25 dm se apoya en un muro, con el pie a 7 dm. Juan halla la altura: 1) 25² + 7² = 674; 2) √674 ≈ 26; 3) llega a 26 dm. ¿Dónde está el error?', { figura: { alto: 172, alt: 'Una tabla de 25 dm apoyada en un muro, con el pie a 7 dm', dib: tabla }, letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: la tabla es la hipotenusa, así que se resta: 625 − 49 = 576.'], ['En el paso 2: la raíz de 674 no se acerca a 26.'], ['En el paso 3: debió dar la respuesta en metros.'], ['No hay error.']] }, [
        ['Antes de los pasos: ¿puede la altura ser mayor que la tabla misma?', {}],
        ['No: la tabla es la hipotenusa, el lado más largo. 26 dm no puede ser.', { luz: [3], nota: { 3: 'no cuadra' }, fig: 1 }],
        ['B revisa la raíz, pero la de 674 sí es casi 26: esa cuenta está bien.', { luz: [1], nota: { 1: 'cuenta bien' }, fig: 0 }],
        ['C cambia la unidad, y eso no arregla el error.', { luz: [2], nota: { 2: 'no arregla' } }],
        ['El error está en el paso 1: para un cateto se resta. Da 24 dm.', { luz: [0], nota: { 0: 'correcta' }, fig: 2 }, '$\\sqrt{625 - 49} = \\sqrt{576} = 24$'],
      ], 'Antes de seguir los pasos, revisa que la hipotenusa quede como el lado más largo.'),
      xpHaz('hoja', 'Una pantalla mide 24 de ancho y 10 de alto. Ana halla la diagonal: 1) 24 + 10 = 34; 2) 34² = 1 156; 3) la diagonal es 34. ¿Dónde está el error?', { figura: { alto: 156, alt: 'Una pantalla de 24 de ancho y 10 de alto con su diagonal', dib: pantalla }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['En el paso 1: se suman los cuadrados, 576 + 100 = 676, y la diagonal es 26.'], ['En el paso 2: 34² no es 1 156.'], ['En el paso 3: la diagonal es 1 156.'], ['No hay error.']], pista: 'Recuerda qué se suma en Pitágoras: ¿los lados o sus cuadrados?' }, '$\\sqrt{576 + 100} = \\sqrt{676} = 26$.')],
    cierre: 'Busca el ángulo recto: hipotenusa al cuadrado es la suma; un cateto, la resta.',
  });

  xpAmplia('icf-ma-forma-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: misma forma, otro tamaño',
        xpMira('dibujo', 'Dos figuras son **semejantes** si tienen la misma forma, aunque una sea más grande. Piensa en ampliar una foto.', { dib: foto, v: { w: 2, h: 3, t: '' }, alto: 214 }, [
          ['En la lección de escalas viste que una escala multiplica todas las medidas por el mismo número.', {}],
          ['Dos figuras son semejantes si tienen la misma forma, aunque cambie el tamaño.', { t: 'copia igual' }],
          ['Esta foto mide 2 por 3. Ampliada al doble mide 4 por 6: misma forma.', { w: 4, h: 6, t: 'por 2' }],
          ['Si solo estiras el ancho, 4 por 3, la cara se deforma: no es semejante.', { w: 4, h: 3, t: 'deformada' }],
          ['El número por el que se multiplica se llama factor, o razón de semejanza.', { w: 4, h: 6, t: 'factor 2' }],
          ['En las semejantes los ángulos no cambian, y todos los lados crecen por el mismo factor.', {}],
        ], 'Semejantes: misma forma, mismos ángulos, todos los lados por el mismo factor.'),
        xpHaz('dibujo', 'Amplía la foto de 2 por 3 sin deformarla: el ancho ya es **5**. Lleva el alto hasta donde le toca.', { dib: foto, v: { w: 5, h: 4 }, metas: { h: 7.5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, et: 'alto' }],
          lee: v => `$5 \\div 2 = 2.5 \\quad ${v.h} \\div 3 = ${Math.round(v.h / 3 * 100) / 100}$`, dice: () => 'Los dos lados deben crecer por el mismo factor.' }, 'Factor 2.5: el alto es $3 \\cdot 2.5 = 7.5$.')],
    ],
    despues: [
      ['Más difícil: el triángulo dentro del triángulo',
        xpMira('dibujo', 'Una paralela a la base corta un triángulo y deja otro pequeño arriba. Son semejantes, pero hay una **trampa**.', { dib: encaje, v: { p: 0, l: 0, b: '', t: '' }, alto: 200 }, [
          ['Una recta paralela a la base corta el triángulo y deja otro pequeño arriba.', {}],
          ['El pequeño y el grande son semejantes: tienen los mismos ángulos.', { p: 1 }],
          ['El lado del grande mide 12 y el del pequeño, 4: el factor es un tercio.', { p: 1, l: 1, t: '4 de 12' }],
          ['La base grande mide 15, así que la pequeña mide 15 entre 3: 5.', { p: 1, l: 1, b: '5', t: 'base 5' }, '$15 \\cdot \\tfrac{4}{12} = 5$'],
          ['Trampa: comparar con el trozo de abajo, que mide 8. Eso da 7.5 y está mal.', { p: 1, l: 2, b: '¿7.5?', t: 'trampa' }],
          ['Se compara lado completo con lado completo, siempre desde el vértice.', { p: 1, l: 1, b: '5', t: '' }],
        ], 'Compara el lado completo del pequeño con el lado completo del grande.'),
        xpHaz('fichas', 'Un lado de un triángulo mide 20 y una paralela a la base lo corta a 5 de la punta. La base mide 16. Pon el factor y la base del triángulo pequeño.', { slots: fila('factor', 'base pequeña'), fichas: ['1/4', '4', '1/3', '5.3', '12'], meta: ['1/4', '4'], alto: 96, pista: 'Compara 5 con el lado completo, no con el trozo que queda abajo.' }, '$\\tfrac{5}{20} = \\tfrac14$ y $16 \\cdot \\tfrac14 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos terrenos tienen la misma forma y el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', { figura: { alto: 152, alt: 'Un terreno de 40 m² y otro de la misma forma con el lado triple', dib: terrenos }, letras: ['A', 'B', 'C', 'D'], paras: [['120 m², porque el lado es el triple.'], ['360 m², porque el área crece por 3².'], ['43 m², porque 40 + 3.'], ['1 080 m², porque 40 · 27.']] }, [
        ['Piden un área: el factor de los lados no sirve tal cual.', {}],
        ['Si los lados se triplican, el área crece por 3 por 3: nueve veces.', { fig: 1 }, '$3^2 = 9$'],
        ['A usa el factor de los lados: multiplica solo una vez.', { luz: [0], nota: { 0: 'k, no k²' }, fig: 2 }],
        ['C suma el factor, y en semejanza se multiplica.', { luz: [2], nota: { 2: 'suma' }, fig: 0 }],
        ['D usa 3 al cubo: eso sería un volumen, no un área.', { luz: [3], nota: { 3: 'volumen' } }],
        ['B: 40 por 9, 360 m². Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 1 }, '$40 \\cdot 9 = 360$'],
      ], 'Largo por k, área por k², volumen por k³.'),
      xpHaz('hoja', 'Dos tanques tienen la misma forma y el grande mide el doble de alto. El pequeño guarda 50 litros. Subraya lo que guarda el grande.', { figura: { alto: 170, alt: 'Dos tanques de la misma forma; el grande, del doble de alto', dib: tanques }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['100 litros'], ['200 litros'], ['400 litros'], ['52 litros']], pista: 'Litros son volumen. ¿Cuántas veces se multiplica el factor 2 en un volumen?' }, 'El volumen crece por $2^3 = 8$: $50 \\cdot 8 = 400$.')],
    cierre: 'Misma forma, mismo factor: lados por k, área por k², volumen por k³, lado completo con lado completo.',
  });

  xpAmplia('icf-ma-forma-4', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: dividir dos lados',
        xpMira('dibujo', 'La trigonometría empieza con algo sencillo: **dividir** dos lados de un triángulo rectángulo. Piensa en una **rampa**.', { dib: rampa, v: { e: 1, t: '' }, alto: 186 }, [
          ['En la lección de semejanza viste que al agrandar un triángulo, todos sus lados crecen igual.', {}],
          ['Piensa en una rampa que sube 1 metro por cada 4 que avanza.', { t: '1 de 4' }],
          ['Una rampa más larga pero igual de inclinada sube 2 por cada 8.', { e: 2, t: '2 de 8' }],
          ['Al dividir lo que sube entre lo que avanza, da lo mismo en las dos: 0.25.', { t: '0.25' }, '$\\tfrac14 = \\tfrac28 = 0.25$'],
          ['Esa división no depende del tamaño: depende solo de la inclinación, del ángulo.', {}],
          ['Dividir lados de un triángulo rectángulo es justo lo que hace la trigonometría.', {}],
        ], 'Si el ángulo no cambia, la división entre dos lados tampoco cambia.'),
        xpHaz('fichas', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m. Pon la división de la primera y lo que sube la segunda.', { slots: fila('sube ÷ avanza', 'sube la otra'), fichas: ['0.25', '5', '4', '0.15', '8'], meta: ['0.25', '5'], alto: 96, pista: 'Igual de inclinada quiere decir la misma división.' }, '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$.')],
    ],
    despues: [
      ['Más difícil: los ángulos notables',
        xpMira('dibujo', 'Los ángulos de **30°**, **45°** y **60°** salen tanto que conviene saber sus razones. Se sacan de figuras conocidas.', { dib: notables, v: { m: 0, t: '' }, alto: 196 }, [
          ['Hay ángulos que salen tanto que conviene saber sus razones de memoria.', { t: 'equilátero de lado 2' }],
          ['Parte el triángulo equilátero por la mitad: queda uno de 30°, 60° y 90°.', { m: 1, t: '30°, 60° y 90°' }],
          ['El lado frente a 30° mide 1, la mitad de la hipotenusa: sen 30° = 1/2.', { m: 1, t: 'sen 30° = 1/2' }],
          ['La altura mide raíz de 3, por Pitágoras: 4 menos 1 es 3.', { m: 1, t: 'altura √3' }, '$\\sqrt{2^2 - 1^2} = \\sqrt3$'],
          ['Ahora parte un cuadrado por su diagonal: quedan dos ángulos de 45°.', { m: 2, t: 'medio cuadrado' }],
          ['Los dos catetos son iguales, así que tan 45° = 1.', { m: 2, t: 'tan 45° = 1' }],
        ], 'Medio equilátero: sen 30° = 1/2. Medio cuadrado: tan 45° = 1.'),
        xpHaz('fichas', 'Un triángulo de 30°, 60° y 90° tiene hipotenusa 10. Pon el cateto opuesto a 30° y el seno de 30° en decimal.', { slots: fila('opuesto a 30°', 'sen 30°'), fichas: ['5', '0.5', '10', '0.3', '8.66'], meta: ['5', '0.5'], alto: 96, pista: 'Frente a 30° está la mitad de la hipotenusa.' }, 'La mitad de 10 es 5, y $\\tfrac{5}{10} = 0.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A 30 m de un árbol, su punta se ve con un ángulo de 35° sobre el suelo. ¿Cuál expresión da la altura h del árbol?', { figura: { alto: 168, alt: 'Un árbol de altura h visto a 30 m con un ángulo de 35°', dib: arbol }, letras: ['A', 'B', 'C', 'D'], paras: [['h = 30 · tan 35°'], ['h = 30 · sen 35°'], ['h = 30 ÷ tan 35°'], ['h = tan 35° ÷ 30']] }, [
        ['Ubica lo que tienes desde el ángulo: los 30 m son el cateto adyacente.', { fig: 1 }],
        ['Lo que buscas, la altura, está enfrente del ángulo: es el opuesto.', { fig: 2 }],
        ['La razón que une opuesto y adyacente es la tangente.', {}, '$\\tan 35^\\circ = \\tfrac{h}{30}$'],
        ['B usa el seno, que necesita la hipotenusa, y no la tienes.', { luz: [1], nota: { 1: 'sin hipotenusa' }, fig: 3 }],
        ['C y D despejan mal: si h entre 30 da la tangente, h queda multiplicando.', { luz: [2, 3], nota: { 2: 'despeje', 3: 'despeje' }, fig: 2 }],
        ['A multiplica 30 por la tangente. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Nombra los lados desde el ángulo y escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('hoja', 'Una cuerda de 50 m va de la punta de una antena al suelo y forma 60° con el suelo. Subraya la expresión de la altura h de la antena.', { figura: { alto: 156, alt: 'Una antena de altura h con una cuerda de 50 m a 60° del suelo', dib: antena }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['h = 50 · tan 60°'], ['h = 50 · cos 60°'], ['h = 50 · sen 60°'], ['h = 50 ÷ sen 60°']], pista: 'La cuerda es la hipotenusa. ¿La altura está enfrente del ángulo o junto a él?' }, 'Opuesto entre hipotenusa es el seno: $h = 50 \\cdot \\operatorname{sen} 60^\\circ$.')],
    cierre: 'Dividir lados da razones que solo dependen del ángulo; nombra desde θ y escoge la que une lo que tienes.',
  });
}
;
//#archivo js/explora-icf-ma-7.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza: a y c cajas x, b y d pesas a cada lado.
  const bal = (v, K) => { const cajas = (x, n, m) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + (i % 4) * 26, 92 - Math.floor(i / 4) * 26, 24, 24, 'fa', 3) + K.t(x + 12 + (i % 4) * 26, 108 - Math.floor(i / 4) * 26, 'x', 's')).join('') + (m > 0.5 ? K.t(x + 50, 136, `+ ${Math.round(m)}`, 'b tg') : ''); return K.l(30, 118, 310, 118, 'gr') + K.l(170, 118, 170, 160, 'lm') + K.l(140, 162, 200, 162, 'lm') + cajas(36, v.a, v.b) + cajas(196, v.c, v.d) + K.t(170, 30, v.t || '', 'ta'); };
  // Rectángulo (x + a)(x + b).
  const rec = (v, K) => { const x = 90, y = 30, u = 80; return K.r(x, y, u, u, 'fa', 0) + K.f(v.p, K.r(x + u, y, 60, u, 'fg', 0) + K.r(x, y + u, u, 40, 'fg', 0)) + K.f(v.q, K.r(x + u, y + u, 60, 40, 'ff', 0)) + K.t(x + u / 2, y - 8, 'x', 's tm') + K.t(x + u + 30, y - 8, '5', 's tm') + K.t(x - 8, y + u / 2, 'x', 's tm', 'end') + K.t(x - 8, y + u + 24, '2', 's tm', 'end') + K.t(x + u / 2, y + u / 2 + 5, 'x²', 'b') + K.f(v.p, K.t(x + u + 30, y + u / 2 + 5, '5x') + K.t(x + u / 2, y + u + 25, '2x')) + K.f(v.q, K.t(x + u + 30, y + u + 25, '10')) + K.t(170, 178, v.t || '', 'ta'); };
  // Recta numérica con un rayo desde b hacia d; lleno si e.
  const ray = (v, K) => { const X = n => 170 + n * 24; let s = K.l(20, 70, 320, 70, 'lm'); for (let i = -6; i <= 6; i++) s += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, i, 's tm'); return s + (v.d > 0 ? K.r(X(v.b), 62, 320 - X(v.b), 16, 'fa', 0) : K.r(20, 62, X(v.b) - 20, 16, 'fa', 0)) + K.c(X(v.b), 70, 8, v.e > 0.5 ? 'fG' : 'fn') + K.t(170, 34, v.t || '', 'ta'); };
  // Recibos: filas de cuadros y círculos con total.
  const rbo = (v, K) => [[3, v.p, v.s], [3, v.q, v.r]].map(([a, b, t], k) => { const y = 34 + k * 56; return Array.from({ length: a }, (_, i) => K.r(30 + i * 32, y, 26, 26, 'fa', 3)).join('') + Array.from({ length: Math.round(b) }, (_, i) => K.c(142 + i * 30, y + 13, 12, 'fg')).join('') + K.t(316, y + 18, Math.round(t), 'b', 'end'); }).join('') + K.t(170, 168, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres edades como barras a escala (x = 10): al juntarlas sale 4x + 12 = 52.
  const tresEdades = (v, K) => {
    const x = v.r > 0.5 ? '10' : 'x';
    const caja = (px, y) => K.r(px, y, 42, 28, 'fa', 4) + K.t(px + 21, y + 20, x, 'b'), cuatro = (px, y) => K.r(px, y, 16, 28, 'fg', 3) + K.t(px + 8, y + 19, '4', 's');
    let h = K.f(v.a, K.t(60, 37, 'Ana', 's tm', 'end') + caja(70, 18) + K.t(214, 38, 'x', 'ta', 'start'));
    h += K.f(v.b, K.t(60, 75, 'Beto', 's tm', 'end') + caja(70, 56) + cuatro(114, 56) + K.t(214, 76, 'x + 4', 'ta', 'start'));
    h += K.f(v.c, K.t(60, 113, 'Caro', 's tm', 'end') + caja(70, 94) + cuatro(114, 94) + caja(132, 94) + cuatro(176, 94) + K.t(214, 114, '2(x + 4)', 'ta', 'start'));
    let junto = K.t(185, 150, '4x + 12 = 52', 'b');
    for (let i = 0; i < 4; i++) junto += caja(70 + 44 * i, 160);
    for (let i = 0; i < 3; i++) junto += cuatro(247 + 18 * i, 160);
    return h + K.f(v.g, junto) + K.f(v.r, K.cota(70, 196, 244, 196, '40 ÷ 4 = 10', 'ta') + K.cota(247, 196, 299, 196, '12', 'tg'));
  };
  // El menor y el mayor como barras: se aparta el 9, se reparte, se devuelve y se comprueba.
  const comprueba = (v, K) => {
    const aparte = 60 * v.q * (1 - v.r), menor = v.q > 0.5 ? '14' : 'x';
    let h = K.t(170, 22, 'x + x + 9 = 37', v.t > 0.5 ? 'b tf' : 'b');
    h += K.f(v.a, K.t(52, 59, 'menor', 's tm', 'end') + K.t(52, 95, 'mayor', 's tm', 'end') + K.r(60, 40, 84, 28, 'fa', 4) + K.t(102, 59, menor) +
      K.r(60, 76, 84, 28, 'fa', 4) + K.t(102, 95, menor) + K.r(144 + aparte, 76, 54, 28, 'fg', 4) + K.t(171 + aparte, 95, '9'));
    h += K.f(v.q * (1 - v.r), K.t(264, 59, '28 ÷ 2 = 14', 's ta')) + K.f(v.r, K.cota(60, 112, 198, 112, '23', 'tg'));
    h += K.f(v.s, K.r(60, 146, 84, 28, 'fa', 4) + K.t(102, 165, '14') + K.r(144, 146, 138, 28, 'fg', 4) + K.t(213, 165, '23') + K.t(290, 165, '37 ✓', 'to', 'start'));
    return h + K.f(v.t, VV.flecha(308, 142, 244, 22, 'lf', { fluye: true }) + K.t(170, 200, 'si no cuadra, revisa la ecuación', 's tf'));
  };
  // Juntar lo semejante con fichas de álgebra: lo que se resta se empareja con una ficha igual y se apaga.
  const semejantes = (v, K) => {
    const anillo = (x, y, w, h) => K.f(v.c, K.r(x, y, w, h, 'fn d', 8)), apaga = (on, s) => K.f(1 - 0.8 * on, s);
    let h = K.t(170, 22, '3x² + 5x + 7 − 3x − 3', 'b'), f = '';
    for (let i = 0; i < 3; i++) f += K.r(20 + 36 * i, 42, 30, 30, 'fa', 3) + K.t(35 + 36 * i, 62, 'x²', 's');
    for (let i = 0; i < 5; i++) f += i < 3 ? apaga(v.c, K.r(148 + 16 * i, 42, 9, 30, 'fg', 2) + K.r(148 + 16 * i, 84, 9, 30, 'ff', 2)) : K.r(148 + 16 * i, 42, 9, 30, 'fg', 2);
    for (let i = 0; i < 4; i++) f += K.r(256 + 17 * i, 42, 12, 12, 'fg', 2);
    for (let j = 0; j < 3; j++) f += apaga(v.d, K.r(256 + 17 * j, 60, 12, 12, 'fg', 2) + K.r(256 + 17 * j, 92, 12, 12, 'ff', 2));
    h = K.f(v.a, h + f + K.t(172, 134, '−3x', 's tf') + K.t(279, 134, '−3', 's tf'));
    for (let i = 0; i < 3; i++) h += anillo(144.5 + 16 * i, 38, 16, 80);
    for (let j = 0; j < 3; j++) h += K.f(v.d, K.r(253.5 + 17 * j, 56, 17, 52, 'fn d', 8));
    h += K.f(v.b * (1 - v.c), K.pl([[14, 36], [128, 36], [128, 78], [14, 78], [14, 36]], 'la gr'));
    h += K.f(v.b, K.t(71, 164, '3x²', 'b ta')) + K.f(v.c, K.t(180, 164, '2x', 'b tg')) + K.f(v.d, K.t(279, 164, '4', 'b tf'));
    return h + K.f(v.e, K.t(135, 62, '≠', 'b tf') + K.t(170, 196, '3x² + 2x + 4', 'b'));
  };
  // Factor común: 10 barras y 15 unidades se acomodan en 5 filas iguales.
  const factorComun = (v, K) => {
    let f = '';
    for (let r = 0; r < 5; r++) {
      const y = 48 + 20 * r;
      for (let j = 0; j < 2; j++) f += K.r(20 + 54 * j + 50 * v.k, y, 50, 16, 'fa', 3) + K.t(45 + 54 * j + 50 * v.k, y + 12, 'x', 's');
      for (let j = 0; j < 3; j++) f += K.r(232 + 18 * j - 50 * v.k, y, 14, 16, 'fg', 2) + K.t(239 + 18 * j - 50 * v.k, y + 12, '1', 's');
    }
    let h = K.f(v.a, f + K.t(72 + 50 * v.k, 168, '10x', 'ta') + K.t(257 - 50 * v.k, 168, '15', 'tg'));
    h += K.f(lim(v.k * 5 - 4), K.l(62, 48, 62, 144, 'lf gr') + K.t(52, 102, '5', 'b tf', 'end'));
    h += K.f(v.c, K.l(72, 39, 172, 39, 'la gr') + K.t(122, 29, '2x', 'b ta')) + K.f(v.d, K.l(183, 39, 231, 39, 'lg gr') + K.t(207, 29, '3', 'b tg'));
    return h + K.f(v.f, K.pl([[66, 44], [236, 44], [236, 148], [66, 148], [66, 44]], 'lf') + K.t(170, 198, '= 5(2x + 3)', 'b'));
  };
  // Doce animales: primero todos gallinas; cada cambio por una vaca suma dos patas.
  const granja = (v, K) => {
    const vacas = Math.round(v.c), patas = Math.round(24 * v.g + 2 * v.c);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = 45 + 50 * (i % 6), y = 38 + 62 * Math.floor(i / 6), vaca = v.c > i + 0.5;
      let a = vaca ? `<ellipse class="xf fg" cx="${x}" cy="${y}" rx="18" ry="12"/>` + K.l(x + 10, y - 10, x + 7, y - 18, 'lg') + K.l(x + 16, y - 7, x + 20, y - 15, 'lg')
        : v.g > 0.5 ? K.c(x - 2, y, 11, 'fa') + K.c(x + 9, y - 10, 5, 'fa') + K.l(x + 14, y - 10, x + 19, y - 8, 'la')
          : K.c(x, y, 12, 'fc') + K.t(x, y + 5, '?', 'tm');
      a += K.f(v.g, (vaca ? [-12, -5, 5, 12] : [-6, 3]).map(o => K.l(x + o, y + 12, x + o, y + 23, vaca ? 'lg' : 'la')).join(''));
      h += K.f(v.a, a);
    }
    h += K.f(v.a, VV.barra(34, 158, 272, 14, patas / 34, 'fa', `patas contadas: ${patas}`, 'meta: 34'));
    return h + K.f(v.f, patas < 34 ? K.t(266, 193, `faltan ${34 - patas}`, 'tf') : K.t(170, 193, `${vacas} vacas y ${12 - vacas} gallinas ✓`, 'to'));
  };
  // Suma 36 y diferencia 6: se quita la ventaja, se reparte, se devuelve; en el plano es un cruce.
  const sumaDif = (v, K) => {
    const aparte = 40 * v.q * (1 - v.m), t = v.r > 0.5 ? '15' : '?';
    let h = K.f(v.a, K.t(62, 40, 'menor', 's tm', 'end') + K.t(62, 74, 'mayor', 's tm', 'end') + K.r(70, 22, 120, 26, 'fa', 4) + K.t(130, 40, t) +
      K.r(70, 56, 120, 26, 'fa', 4) + K.t(130, 74, t) + K.f(1 - 0.55 * v.q * (1 - v.m), K.r(190 + aparte, 56, 48, 26, 'fg', 4) + K.t(214 + aparte, 74, '6')) +
      K.t(298, 40, v.m > 0.5 ? 'suman 36' : v.q > 0.5 ? 'quedan 30' : 'suman 36', 's'));
    h += K.f(v.m, K.cota(70, 92, 238, 92, '21', 'tg'));
    const E = VV.ejes(70, 232, 200, 100, { xmax: 36, ymax: 36, xp: 12, yp: 12 }), P = (x, y) => [E.px(x), E.py(y)];
    return h + K.f(v.p, E.h + K.l(...P(0, 36), ...P(36, 0), 'lg gr') + K.l(...P(0, 6), ...P(30, 36), 'lf gr') + K.t(212, 195, 'suman 36', 's tg', 'start') +
      K.t(244, 143, 'se llevan 6', 's tf', 'start') + VV.punto(...P(15, 21), 'fA', 5) + K.t(136, 178, '(15, 21)', 's ta', 'end') + K.t(278, 236, 'menor', 's tm', 'start') + K.t(76, 128, 'mayor', 's tm', 'start'));
  };
  // Los puntos 3 y 5 en la recta: sumar y doblar conservan el orden; por −1 lo voltean.
  const volteo = (v, K) => {
    const X = n => 170 + 15 * n, num = n => String(Math.round(n)).replace('-', '−');
    let h = K.l(14, 92, 326, 92, 'lm');
    for (let i = -10; i <= 10; i++) h += K.l(X(i), i % 2 ? 89 : 86, X(i), i % 2 ? 95 : 98, 'lm') + (i % 2 ? '' : K.t(X(i), 116, num(i), 's tm'));
    h += K.f(v.q ? 1 : v.g, K.c(X(3), 92, 5, 'fc') + K.c(X(5), 92, 5, 'fc'));   // de dónde parte cada operación: 3 y 5
    h += K.c(X(v.a), 92, 7, 'fa') + K.c(X(v.b), 92, 7, 'fg') + K.t(X(v.b), 54, num(v.b), 'b tg') + K.t(X(v.a), 76, num(v.a), 'b ta');
    return h + (v.q ? VV.chip(170, 20, v.q, 'fc') : '') + K.t(170, 152, v.t.replace('<', '&lt;').replace('>', '&gt;'), 'B') + K.f(v.e, VV.punto(X(v.b), 92, 'fG', 6) + K.t(170, 180, 'el mayor quedó como el menor', 's tf'));
  };
  // La frase, el signo y la recta: hacia dónde se pinta y si el 10 entra.
  const palabras = (v, K) => {
    const X = n => 170 + 34 * (n - 10), fin = X(10 + 4 * v.d * v.r);
    let h = K.t(170, 28, v.t, 'b') + K.t(170, 62, v.s.replace('<', '&lt;').replace('>', '&gt;'), 'B ta') + K.l(18, 94, 322, 94, 'lm');
    for (let i = 6; i <= 14; i++) h += K.l(X(i), 89, X(i), 99, 'lm') + K.t(X(i), 120, i, 's tm');
    h += K.f(1 - 0.75 * v.n, K.r(Math.min(170, fin), 88, Math.abs(fin - 170), 12, 'fa', 2) + VV.flecha(170, 94, fin, 94, 'la gr', { fluye: true }));
    h += K.f(v.r, (v.e > 0.5 ? K.c(170, 94, 9, 'fG') : K.c(170, 94, 9, 'fc') + K.arc(170, 94, 9, 0, 360, 'lg gr')) + K.t(170, 148, v.e > 0.5 ? 'el 10 entra' : 'el 10 no entra', 'tg'));
    return h + K.f(v.n, [11, 12, 13, 14].map(i => K.c(X(i), 94, 7, 'fF')).join('') + K.t(170, 178, 'personas: 11, 12, 13, 14, …', 's tf'));
  };

  xpLec('icf-ma-ecuaciones-1', [
    ['La balanza',
      xpMira('dibujo', 'Empecemos por la idea: una ecuación es una **balanza derecha**.', { dib: bal, v: { a: 4, b: 3, c: 2, d: 13, t: '4x + 3 = 2x + 13' }, alto: 176 }, [
        ['Cuatro cajas y 3 pesan lo mismo que dos cajas y 13.', {}],
        ['Se quitan dos cajas de cada lado.', { a: 2, c: 0, t: '2x + 3 = 13' }],
        ['Se quitan tres de cada lado.', { b: 0, d: 10, t: '2x = 10' }],
        ['Y se reparte en dos: cada caja pesa cinco.', { a: 1, d: 5, t: 'x = 5' }],
        ['Siempre lo mismo en los dos lados.', {}],
      ], 'Lo que haces en un lado lo haces en el otro.'),
      xpHaz('fichas', '$6x + 2 = 4x + 14$. Pon lo que queda al quitar $4x$ y 2, y el valor de x.', { slots: fila('2x =', 'x ='), fichas: ['12', '6', '16', '8', '10'], meta: ['12', '6'], alto: 96, pista: 'Quita lo mismo de los dos lados.' }, '$2x = 12$ y $x = 6$.')],
    ['De la frase a la letra',
      xpMira('dibujo', 'Segunda idea: se le pone **x** a lo que no se sabe y lo demás se escribe con ella.', { dib: tresEdades, v: { a: 0, b: 0, c: 0, g: 0, r: 0 }, alto: 218 }, [
        ['No sabemos cuánto tiene Ana: le decimos equis.', { a: 1 }],
        ['Beto tiene cuatro más que Ana.', { b: 1 }],
        ['Caro tiene el doble de Beto, con los cuatro incluidos.', { c: 1 }],
        ['Si juntos tienen 52, se suman las tres.', { g: 1 }, '$4x + 12 = 52$'],
        ['Cuarenta en cuatro partes: Ana tiene diez.', { r: 1 }, '$x = 10$'],
      ], 'Una sola letra, y todo escrito con ella.'),
      xpHaz('fichas', 'Iris tiene x años; su tío, el triple menos 5. Pon la edad del tío y la suma de las dos.', { slots: fila('tío', 'suma'), fichas: ['3x − 5', '4x − 5', '5 − 3x', '3x − 4', '4x + 5'], meta: ['3x − 5', '4x − 5'], alto: 96, pista: 'Al triple se le quitan 5; después suma x.' }, '$x + 3x - 5 = 4x - 5$.')],
    ['Comprobar',
      xpMira('dibujo', 'Tercera idea: el valor se **lleva al enunciado**.', { dib: comprueba, v: { a: 0, q: 0, r: 0, s: 0, t: 0 }, alto: 210 }, [
        ['Dos números suman 37 y uno tiene 9 más.', { a: 1 }, '$x + x + 9 = 37$'],
        ['Sin los nueve quedan 28: el menor es catorce.', { q: 1 }, '$28 \\div 2 = 14$'],
        ['El mayor tiene nueve más.', { r: 1 }],
        ['Se comprueba: suman lo que dice el enunciado.', { s: 1 }, '$14 + 23 = 37$'],
        ['Si no cuadra, se revisa la ecuación, no el enunciado.', { t: 1 }],
      ], 'Responde lo que preguntan y comprueba.'),
      xpHaz('fichas', 'Tres números seguidos suman 63. Pon el menor y el mayor.', { slots: fila('menor', 'mayor'), fichas: ['20', '22', '21', '19', '23'], meta: ['20', '22'], alto: 96, pista: 'El del medio es el promedio.' }, '$63 \\div 3 = 21$: 20, 21 y 22.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un terreno es 8 m más largo que ancho y su cerca mide 76 m. Pon el ancho y el largo.', { slots: fila('ancho', 'largo'), fichas: ['15', '23', '30', '38', '19'], meta: ['15', '23'], alto: 96, pista: 'Medio borde es un ancho y un largo: 38.' }, '$2a + 8 = 38$: 15 y 23.')],
  ], 'Nombra, plantea, equilibra y comprueba.');

  xpLec('icf-ma-ecuaciones-2', [
    ['Lo semejante se junta',
      xpMira('dibujo', 'Empecemos por la idea: se juntan los de la **misma clase**.', { dib: semejantes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
        ['Tenemos $3x^2 + 5x + 7 - 3x - 3$.', { a: 1 }],
        ['De equis cuadrado solo hay uno.', { b: 1 }],
        ['Cinco equis menos tres equis.', { c: 1 }, '$5x - 3x = 2x$'],
        ['Y de números, siete menos tres.', { d: 1 }, '$7 - 3 = 4$'],
        ['Equis y equis cuadrado no se juntan.', { e: 1 }],
      ], 'x con x, x² con x², números con números.'),
      xpHaz('fichas', 'Junta $9x + 4 - 6x + 2$.', { slots: fila('de x', 'números'), fichas: ['3x', '6', '15x', '2', '9x'], meta: ['3x', '6'], alto: 96, pista: 'El signo va con su término.' }, '$3x + 6$.')],
    ['Un producto es un rectángulo',
      xpMira('dibujo', 'Segunda idea: $(x + 5)(x + 2)$ es un **rectángulo** con cuatro pedazos.', { dib: rec, v: { p: 0, q: 0, t: '' }, alto: 186 }, [
        ['El cuadrado grande mide equis por equis.', {}],
        ['Una franja mide cinco por equis y otra, dos por equis.', { p: 1 }],
        ['La esquina mide cinco por dos.', { q: 1 }, '$5 \\cdot 2 = 10$'],
        ['Las franjas se juntan: siete equis.', { t: 'x² + 7x + 10' }, '$5x + 2x = 7x$'],
        ['Al revés: de la suma se vuelve al rectángulo.', {}],
      ], 'Cuatro pedazos; las dos franjas se juntan.'),
      xpHaz('fichas', '$(x + 3)(x + 8)$: pon las franjas juntas y la esquina.', { slots: fila('franjas', 'esquina'), fichas: ['11x', '24', '24x', '11', '5x'], meta: ['11x', '24'], alto: 96, pista: 'Las franjas se suman; la esquina se multiplica.' }, '$x^2 + 11x + 24$.')],
    ['Sacar lo común',
      xpMira('dibujo', 'Tercera idea: el **factor común** es el alto que comparten.', { dib: factorComun, v: { a: 0, k: 0, c: 0, d: 0, f: 0 }, alto: 210 }, [
        ['Tenemos diez equis más quince.', { a: 1 }, '$10x + 15$'],
        ['Cinco divide a los dos: es el alto.', { k: 1 }],
        ['Diez equis entre cinco.', { c: 1 }, '$10x \\div 5 = 2x$'],
        ['Y quince repartido entre cinco.', { d: 1 }, '$15 \\div 5 = 3$'],
        ['Queda cinco por todo el paréntesis.', { f: 1 }, '$5(2x + 3)$'],
      ], 'Saca lo que divide a todos y déjalo afuera.'),
      xpHaz('fichas', '$14x + 35$. Pon el factor común y lo que queda adentro.', { slots: fila('factor', 'adentro'), fichas: ['7', '2x + 5', '14', '2x + 35', '5x + 2'], meta: ['7', '2x + 5'], alto: 96, pista: 'Busca el número más grande que divide a los dos.' }, '$7(2x + 5)$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Si $a + b = 12$, pon el valor de $5a + 5b$ y el de $5a + 5b - 8$.', { slots: fila('5a + 5b', 'menos 8'), fichas: ['60', '52', '17', '9', '68'], meta: ['60', '52'], alto: 96, pista: 'Saca el 5 y usa la suma.' }, '$5 \\cdot 12 = 60$ y $60 - 8 = 52$.')],
  ], 'Junta, arma el rectángulo y saca lo común.');

  xpLec('icf-ma-ecuaciones-3', [
    ['Comparar recibos',
      xpMira('dibujo', 'Empecemos por la idea: al **restar**, lo igual desaparece.', { dib: rbo, v: { p: 2, q: 5, s: 19, r: 25, t: '' }, alto: 178 }, [
        ['Tres cuadros y dos círculos valen 19.', {}],
        ['Tres cuadros y cinco círculos, 25.', {}],
        ['Los cuadros son iguales: no cuentan en la diferencia.', { t: '5 − 2 = 3 círculos más' }],
        ['Tres círculos más valen seis más: dos cada uno.', { t: '25 − 19 = 6' }, '$6 \\div 3 = 2$'],
        ['Sin los círculos, tres cuadros valen quince.', { t: '19 − 4 = 15' }, '$15 \\div 3 = 5$'],
      ], 'Resta los recibos: solo queda lo distinto.'),
      xpHaz('fichas', 'Dos tintos y un pan valen 11; dos tintos y cuatro panes, 20. Pon un pan y un tinto.', { slots: fila('pan', 'tinto'), fichas: ['3', '4', '9', '5', '8'], meta: ['3', '4'], alto: 96, pista: 'Tres panes más valen 9 más.' }, '$9 \\div 3 = 3$ y $(11 - 3) \\div 2 = 4$.')],
    ['Suponer que todos son iguales',
      xpMira('dibujo', 'Segunda idea: **supón** que todos son de una clase y corrige.', { dib: granja, v: { a: 0, g: 0, f: 0, c: 0 }, alto: 202 }, [
        ['Doce animales, entre gallinas y vacas, con 34 patas.', { a: 1 }],
        ['Si todas fueran gallinas habría 24 patas.', { g: 1 }, '$12 \\cdot 2 = 24$'],
        ['Faltan diez patas para completar.', { f: 1 }, '$34 - 24 = 10$'],
        ['Cambiar una gallina por una vaca suma dos.', { c: 1 }, '$4 - 2 = 2$'],
        ['Hay cinco vacas y siete gallinas.', { c: 5 }, '$10 \\div 2 = 5$'],
      ], 'Supón, mira lo que falta y reparte entre lo que sube cada cambio.'),
      xpHaz('fichas', 'Hay 16 boletas de 3 y de 8 que suman 78. Pon lo que sumarían todas de 3 y cuántas son de 8.', { slots: fila('todas de 3', 'de 8'), fichas: ['48', '6', '10', '30', '128'], meta: ['48', '6'], alto: 96, pista: 'Faltan 30 y cada cambio sube 5.' }, '$16 \\cdot 3 = 48$; $30 \\div 5 = 6$.')],
    ['Suma y diferencia',
      xpMira('dibujo', 'Tercera idea: con la **suma** y la **diferencia** se hallan los dos.', { dib: sumaDif, v: { a: 0, q: 0, r: 0, m: 0, p: 0 }, alto: 256 }, [
        ['Dos números suman 36 y se llevan 6.', { a: 1 }],
        ['Se quita la ventaja.', { q: 1 }, '$36 - 6 = 30$'],
        ['Quedan dos iguales: el menor.', { r: 1 }, '$30 \\div 2 = 15$'],
        ['El mayor tiene seis más.', { m: 1 }, '$15 + 6 = 21$'],
        ['En el plano es el punto donde se cruzan dos rectas.', { p: 1 }],
      ], 'Quita la ventaja, reparte y devuélvela.'),
      xpHaz('fichas', 'Dos hermanos tienen juntos 52 años y se llevan 8. Pon la edad de cada uno.', { slots: fila('menor', 'mayor'), fichas: ['22', '30', '44', '26', '34'], meta: ['22', '30'], alto: 96, pista: 'Quita los 8 y parte en dos.' }, '$44 \\div 2 = 22$ y $22 + 8 = 30$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se mezclan 4 L de jugo puro con agua hasta que el jugo sea el 20 % de todo. Pon el total de litros y el agua agregada.', { slots: fila('total', 'agua'), fichas: ['20', '16', '8', '24', '5'], meta: ['20', '16'], alto: 96, pista: '4 L son la quinta parte del total.' }, '$4 \\cdot 5 = 20$ y $20 - 4 = 16$.')],
  ], 'Compara, supón o usa suma y diferencia.');

  xpLec('icf-ma-ecuaciones-4', [
    ['Muchas respuestas',
      xpMira('dibujo', 'Empecemos por la idea: una desigualdad la cumplen **muchos** números.', { dib: ray, v: { b: 2, d: 1, e: 0, t: 'x > 2' }, alto: 110 }, [
        ['Los mayores que dos se pintan hacia la derecha.', {}],
        ['El dos no entra: el círculo queda vacío.', {}],
        ['Con mayor o igual, sí entra: se llena.', { e: 1, t: 'x ≥ 2' }],
        ['Menores que tres: hacia la izquierda.', { b: 3, d: -1, e: 0, t: 'x < 3' }],
        ['Prueba un número pintado para comprobar.', { t: '1 < 3' }],
      ], 'Pinta hacia donde se cumple y decide si el borde entra.'),
      xpHaz('dibujo', 'Pinta $x \\le -1$: mueve el borde, el lado y si entra.', { dib: ray, v: { b: 0, d: 1, e: 0 }, metas: { b: -1, d: -1, e: 1 }, alto: 270, manijas: [{ k: 'b', min: -5, max: 5, paso: 1, et: 'borde' }, { k: 'd', min: -1, max: 1, paso: 2, et: 'lado' }, { k: 'e', min: 0, max: 1, paso: 1, et: 'entra' }], lee: v => `$x ${v.d > 0 ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${v.b}$`, dice: () => 'Menor o igual: hacia la izquierda y con el borde.' }, 'El borde −1 entra y se pinta a la izquierda.')],
    ['El signo que se voltea',
      xpMira('dibujo', 'Segunda idea: multiplicar o dividir por un **negativo** voltea el signo.', { dib: volteo, v: { a: 3, b: 5, g: 0, e: 0, q: '', t: '' }, alto: 190 }, [
        ['Tres es menor que cinco.', { t: '3 < 5' }],
        ['Si a los dos se les suma cuatro, sigue igual.', { a: 7, b: 9, q: '3 y 5, + 4', t: '7 < 9' }],
        ['Si los dos se doblan, también.', { a: 6, b: 10, q: '3 y 5, · 2', t: '6 < 10' }],
        ['Con menos uno quedan al otro lado del cero.', { a: -3, b: -5, g: 1, q: '3 y 5, · (−1)', t: '−3 > −5' }],
        ['El más grande pasó a ser el más pequeño.', { e: 1 }],
      ], 'Solo un negativo que multiplica o divide lo voltea.'),
      xpHaz('fichas', 'Resuelve $-3x < 12$ y $2x - 1 \\ge 9$.', { slots: fila('primera', 'segunda'), fichas: ['x > −4', 'x ≥ 5', 'x < −4', 'x ≥ 4', 'x ≤ 5'], meta: ['x > −4', 'x ≥ 5'], alto: 96, pista: 'En la primera se divide entre un negativo.' }, '$x > -4$ y $2x \\ge 10$.')],
    ['Como máximo, al menos',
      xpMira('dibujo', 'Tercera idea: las palabras dicen **qué signo** va.', { dib: palabras, v: { r: 0, d: -1, e: 1, n: 0, t: '', s: '' }, alto: 190 }, [
        ['«Como máximo 10» permite diez o menos.', { r: 1, t: '«como máximo 10»', s: 'x ≤ 10' }],
        ['«Al menos 10» permite diez o más.', { d: 1, t: '«al menos 10»', s: 'x ≥ 10' }],
        ['«Menos de 10» no deja entrar al diez.', { d: -1, e: 0, t: '«menos de 10»', s: 'x < 10' }],
        ['Y «más de 10» tampoco.', { d: 1, t: '«más de 10»', s: 'x > 10' }],
        ['Si son personas o cajas, la respuesta es entera.', { n: 1 }],
      ], 'Máximo ≤, al menos ≥; con «de» el borde no entra.'),
      xpHaz('fichas', 'Con 100 mil se pagan 28 de entrada y 9 por juego. Pon lo que queda para juegos y cuántos como máximo.', { slots: fila('queda', 'máximo'), fichas: ['72', '8', '11', '128', '9'], meta: ['72', '8'], alto: 96, pista: 'Quita la entrada y reparte.' }, '$100 - 28 = 72$ y $72 \\div 9 = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ascensor aguanta 500 kg. Suben 2 personas de 70 y cajas de 25. Pon los kilos libres y las cajas como máximo.', { slots: fila('libres', 'cajas'), fichas: ['360', '14', '15', '430', '20'], meta: ['360', '14'], alto: 96, pista: 'Las cajas no se parten.' }, '$500 - 140 = 360$; $360 \\div 25 = 14.4$: 14.')],
  ], 'Pinta, cuida el signo y lee bien las palabras.');
}
;
//#archivo js/explora-icf-ma-7-pasos.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (qué es una letra, despejar, el plano), sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza de dulces: una caja (x o su valor) con n dulces sueltos a la izquierda y r dulces a la derecha.
  const caja = (v, K) => {
    let h = K.l(20, 118, 320, 118, 'lm') + K.r(24, 62, 52, 52, 'fa', 6) + K.t(50, 96, v.k ? String(Math.round(v.k)) : 'x', 'b') + K.t(170, 98, '=', 'b');
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(96 + i * 22, 102, 9, 'fg');
    for (let i = 0; i < Math.round(v.r); i++) h += K.c(196 + (i % 6) * 22, 102 - Math.floor(i / 6) * 22, 9, 'fg');
    return h + K.t(170, 150, v.t || '', 'ta');
  };
  // Piezas de álgebra: a cuadrados grandes (x²), b barras (x) y c cuadraditos (1).
  const piezas = (v, K) => {
    let h = '', x = 20;
    for (let i = 0; i < Math.round(v.a); i++) { h += K.r(x, 30, 48, 48, 'fa', 3); x += 54; }
    for (let i = 0; i < Math.round(v.b); i++) { h += K.r(x, 30, 14, 48, 'fg', 2); x += 20; }
    for (let i = 0; i < Math.round(v.c); i++) h += K.r(x + (i % 2) * 18, 30 + Math.floor(i / 2) * 18, 14, 14, 'ff', 2);
    return h + K.t(170, 118, v.t || '', 'ta');
  };
  // Plano de 0 a 10: la recta x + y = 10 (a), la recta y = x − 4 (b) y su cruce (p).
  const cruce = (v, K) => {
    const X = x => 40 + x * 24, Y = y => 170 - y * 15;
    let h = K.l(X(0), Y(0), X(10.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(10.5), 'lm');
    for (let i = 2; i <= 10; i += 2) h += K.t(X(i), Y(0) + 15, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end');
    h += K.f(v.a, K.l(X(0), Y(10), X(10), Y(0), 'la gr') + K.t(X(1.2), Y(9.6), 'suman 10', 's ta', 'start'));
    h += K.f(v.b, K.l(X(4), Y(0), X(10), Y(6), 'lg gr') + K.t(X(9.6), Y(6.4), 'uno 4 más', 's tg', 'end'));
    return h + K.f(v.p, K.l(X(7), Y(3), X(7), Y(0), 'lg d') + K.l(X(0), Y(3), X(7), Y(3), 'lg d') + K.c(X(7), Y(3), 7, 'fF') + K.t(318, 40, v.t || '', 'b', 'end'));
  };
  // Recta de −6 a 6 con dos puntos a y b y el letrero s arriba.
  const recta = (v, K) => {
    const X = n => 170 + n * 24;
    let h = K.l(20, 70, 320, 70, 'lm');
    for (let i = -6; i <= 6; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, String(i).replace('-', '−'), 's tm');
    return h + K.c(X(v.a), 70, 7, 'fa') + K.c(X(v.b), 70, 7, 'fg') + K.t(170, 34, v.s || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // El paseo: el bus se paga una vez y cada persona suma 45; la barra de 525 está a escala.
  const paseo = (v, K) => {
    let bus = K.r(20, 18, 92, 38, 'fg', 8) + K.c(38, 58, 7, 'fk') + K.c(94, 58, 7, 'fk') + K.t(66, 51, '120 mil', 's');
    for (let i = 0; i < 4; i++) bus += K.r(28 + 20 * i, 23, 16, 13, 'fc', 3);
    let h = K.f(v.a, bus + K.t(228, 80, '45 mil por persona', 's ta')) + K.f(v.b, K.t(66, 82, 'una sola vez', 's tg'));
    for (let i = 0; i < 9; i++) {
      const x = 142 + 20 * i;
      h += K.f(lim(v.k - i), `<g class="xv-flota" style="--xd:${-i * 0.35}s">` + K.c(x, 26, 6, 'fa') + K.l(x, 32, x, 48, 'la') + K.l(x - 6, 39, x + 6, 39, 'la') + K.l(x, 48, x - 5, 59, 'la') + K.l(x, 48, x + 5, 59, 'la') + '</g>');
    }
    if (v.e > 0.5 && v.k < 5 && v.n < 0.5) h += K.t(280, 46, '…', 'b ta');
    h += K.f(v.e, K.t(170, 104, '45x + 120 = 525', 'b')) + K.f(v.g, K.t(298, 104, 'x = 9', 'b ta'));
    h += K.f(v.b, K.r(20, 116, 68.6, 28, 'fg', 3) + K.t(54, 135, '120', 's'));
    h += K.f(v.e * (1 - lim(v.n * 4)), K.r(88.6, 116, 231.4, 28, 'fa d', 3) + K.t(204, 135, '45x', 's'));
    for (let i = 0; i < 9; i++) h += K.f(lim(v.n - i), K.r(88.6 + 25.7 * i, 116, 24.7, 28, 'fa', 2) + K.t(101 + 25.7 * i, 135, '45', 's'));
    h += K.f(v.g, K.cota(20, 154, 320, 154, '525 mil'));
    let mal = '';
    for (let i = 0; i < 11; i++) mal += K.r(20 + 25.7 * i, 184, 24.7, 22, 'ff d', 2);
    return h + K.f(v.w, mal + K.r(302.7, 184, 17.2, 22, 'ff', 2) + K.t(170, 226, '525 ÷ 45 ≈ 11.7 personas: mal', 's tf'));
  };
  // Reemplazar x = −2: el paréntesis entra a la fórmula y los cuadritos cuentan cada resultado.
  const reemplaza = (v, K) => {
    let h = K.t(136, 34, '3 ·', 'B', 'end') + K.t(156, 34, '(', v.p > 0.5 ? 'B tf' : 'B') + K.t(224, 34, ')²', v.p > 0.5 ? 'B tf' : 'B') + (v.a < 0.35 ? K.t(188, 34, 'x', 'B ta') : '');
    h += VV.chip(188, 78 - 53 * v.a, v.a > 0.35 ? '−2' : 'x = −2', 'fg');
    for (let g = 0; g < 3; g++) {
      let q = '';
      for (let c = 0; c < 4; c++) q += K.r(92 + 52 * g + 15 * (c % 2), 58 + 15 * Math.floor(c / 2), 14, 14, 'fa', 2);
      h += K.f(lim(v.n * 3 - g), q + K.t(106.5 + 52 * g, 104, '4', 's ta'));
    }
    h += K.f(v.n, K.t(262, 80, '= 12', 'b ta', 'start'));
    let r = '';
    for (let c = 0; c < Math.round(36 * v.m); c++) r += K.r(40 + 12 * (c % 6), 118 + 12 * Math.floor(c / 6), 11, 11, 'fg', 2);
    h += r + K.f(v.m, K.t(220, 144, '(3 · (−2))²', 'tg') + K.t(220, 172, '= (−6)² = 36', 'b tg'));
    return h + K.f(v.e, K.t(170, 214, 'sin paréntesis: 3 · −2² = −12', 'tf') + K.t(170, 236, 'es el error típico', 's tf'));
  };
  // Cien boletas y 2 600 mil: se suponen todas generales y cada VIP completa 30 más.
  const concierto = (v, K) => {
    const vip = Math.round(v.n), plata = Math.round(2000 * v.d + 30 * v.n), mil = x => (x >= 1000 ? `${Math.floor(x / 1000)} ${String(x % 1000).padStart(3, '0')}` : x);
    let g = '';
    for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) g += K.r(50 + 12 * i, 28 + 12 * j, 10, 10, j === 4 && i < vip ? 'fg' : v.d > 0.5 ? 'fa' : 'fc', 2);
    let h = K.f(v.a, K.t(170, 18, '100 boletas · 2 600 mil')) + K.f(v.b, g + K.t(90, 110, 'g + v = 100', 'ta')) + K.f(v.c, K.t(250, 110, '20g + 50v = 2 600', 'tg'));
    h += K.f(v.a, VV.barra(30, 142, 280, 14, plata / 2600, 'fg', `dinero: ${mil(plata)} mil`, 'meta: 2 600'));
    h += v.d > 0.02 ? (vip >= 20 ? K.t(170, 180, '20 VIP y 80 generales ✓', 'to') : K.t(170, 180, `faltan ${mil(2600 - plata)} mil`, 'tf')) : K.f(v.c, K.t(170, 180, 'general: 20 mil · VIP: 50 mil', 's tm'));
    return h + K.f(v.e, K.pl([[44, 95], [136, 95], [136, 117], [44, 117], [44, 95]], 'la') + K.pl([[182, 95], [318, 95], [318, 117], [182, 117], [182, 95]], 'lg') +
      K.t(159, 112, '≠', 'b tf') + VV.chip(170, 214, 'una cuenta boletas, la otra pesos', 'ff'));
  };
  // Meta de 150 mil con ventas de 12 mil: 12.5 no existe, 12 no alcanza, 13 sí.
  const ventas = (v, K) => {
    let h = K.f(v.a, K.t(30, 26, `${Math.round(v.n * 10) / 10} ventas → ${Math.round(12 * v.n)} mil`, 'b', 'start') + K.l(30, 112, 318, 112, 'lm') +
      K.l(300, 60, 300, 120, 'lf gr') + K.t(300, 52, 'meta 150', 's tf'));
    for (let i = 0; i < 13; i++) {
      const f = lim(v.n - i);
      if (f > 0.02) h += K.r(30 + 21.6 * i, 76, 21.6 * f - 1, 32, f < 0.99 ? 'ff d' : i === 12 ? 'fo' : 'fa', 3) + (f > 0.99 && i < 12 ? K.t(40.3 + 21.6 * i, 97, '12', 's') : '');
    }
    h += K.f(v.g, K.r(289.2, 76, 10.8, 32, 'ff d', 1));
    return h + K.t(170, 144, v.q, v.q.includes('✓') ? 'to' : 'ta') + K.t(170, 174, v.w, 'tf');
  };

  xpAmplia('icf-ma-ecuaciones-1', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: la letra y despejar',
        xpMira('dibujo', 'Antes de plantear: una **letra** es una caja cerrada que guarda un número que todavía no sabemos.', { dib: caja, v: { n: 0, r: 0, k: 0, t: '' }, alto: 160 }, [
          ['En matemáticas, una letra representa lo que todavía no se sabe.', {}],
          ['Aquí la letra es una caja cerrada: adentro hay dulces que no vemos.', { t: 'x = ¿cuántos hay?' }],
          ['La caja y tres dulces sueltos pesan como once dulces.', { n: 3, r: 11, t: 'x + 3 = 11' }],
          ['Despejar es dejar sola la caja: se quitan tres dulces de cada lado.', { n: 0, r: 8, t: 'x = 11 − 3' }],
          ['En la caja hay ocho. Se comprueba: ocho más tres da once.', { k: 8, t: 'x = 8' }, '$8 + 3 = 11$'],
        ], 'Despejar es dejar la letra sola haciendo lo mismo en los dos lados.'),
        xpHaz('fichas', 'Una caja y 5 dulces pesan como 12 dulces. Pon lo que se quita de cada lado y lo que hay en la caja.', { slots: fila('se quita', 'en la caja'), fichas: ['5', '7', '12', '17', '6'], meta: ['5', '7'], alto: 96, pista: 'Para dejar la caja sola, quita lo que la acompaña, en los dos lados.' }, '$x + 5 = 12$, así que $x = 7$.')],
    ],
    despues: [
      ['Más difícil: una vez o por persona',
        xpMira('dibujo', 'El dato que más despista: lo que se paga **una vez** y lo que se paga **por persona**.', { dib: paseo, v: { a: 0, b: 0, e: 0, k: 0, n: 0, g: 0, w: 0 }, alto: 232 }, [
          ['Un paseo cobra un bus de 120 mil para todos y 45 mil por persona.', { a: 1, k: 1 }],
          ['El bus se paga una sola vez: va suelto.', { b: 1 }],
          ['Lo de cada persona se repite: va con la letra.', { e: 1, k: 4 }, '$45x + 120 = 525$'],
          ['Pagaron 525 mil: se quita el bus y se reparte. Fueron nueve.', { k: 9, n: 9, g: 1 }, '$405 \\div 45 = 9$'],
          ['Error típico: repartir 525 entre 45 sin quitar el bus.', { w: 1 }, '$525 \\div 45 \\approx 11.7$'],
        ], 'Lo que se repite va con la letra; lo que se paga una vez va suelto.'),
        xpHaz('fichas', 'Una cancha cobra 60 mil de alquiler y 8 mil por jugador. Pagaron 172 mil. Pon lo que pagaron los jugadores y cuántos eran.', { slots: fila('jugadores', 'cuántos'), fichas: ['112', '14', '21', '172', '8'], meta: ['112', '14'], alto: 96, pista: 'Primero quita lo que se paga una sola vez.' }, '$172 - 60 = 112$ y $112 \\div 8 = 14$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Lina pagó 30 mil por **un** estuche de 6 mil y varios cuadernos de 4 mil. ¿Qué ecuación da los cuadernos c?', { letras: ['A', 'B', 'C', 'D'], paras: [['4c + 6 = 30'], ['6c + 4 = 30'], ['10c = 30'], ['4c = 30 + 6']] }, [
        ['Antes de mirar opciones: qué se repite y qué se paga una vez.', {}],
        ['Esta pone el precio del estuche con la c: cambia los papeles.', { luz: [1], nota: { 1: 'papeles cambiados' } }],
        ['Esta cobra el estuche con cada cuaderno: confunde total y unidad.', { luz: [2], nota: { 2: 'estuche repetido' } }],
        ['Esta suma el estuche al total en vez de quitarlo.', { luz: [3], nota: { 3: 'signo al revés' } }],
        ['Cuatro por cada cuaderno y un estuche suelto: esta sí.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba: con seis cuadernos, 24 más 6 da 30.', { luz: [0] }, '$4 \\cdot 6 + 6 = 30$'],
      ], 'Busca la ecuación que respeta qué se repite y qué va una vez, y compruébala.'),
      xpHaz('hoja', 'Un taller cobra 15 mil por revisar la moto y 9 mil por cada repuesto. La cuenta fue de 51 mil. Subraya la ecuación de los repuestos r.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['15r + 9 = 51'], ['9r = 51 + 15'], ['9r + 15 = 51'], ['24r = 51']], pista: 'La revisión se cobra una sola vez; ¿cuál número va con la r?' }, '$9r + 15 = 51$: fueron cuatro repuestos.')],
    cierre: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto, y siempre comprobar.',
  });

  xpAmplia('icf-ma-ecuaciones-2', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: piezas, potencias y coeficientes',
        xpMira('dibujo', 'Una **expresión** es una cuenta con letras. Se puede armar con piezas, como un rompecabezas.', { dib: piezas, v: { a: 0, b: 0, c: 0, t: '' }, alto: 130 }, [
          ['En la lección anterior viste que la letra guarda un número que no sabemos.', {}],
          ['Una barra de largo x y ancho 1 vale x.', { b: 1, t: 'x' }],
          ['Un cuadrado de lado x vale x por x: se escribe x².', { a: 1, b: 0, t: 'x² = x · x' }],
          ['Cada cuadradito suelto vale uno: son los números.', { b: 1, c: 3, t: 'x² + x + 3' }],
          ['El número delante de la letra cuenta piezas iguales: es el coeficiente.', { b: 4, t: 'x² + 4x + 3' }],
        ], 'x² es x por x; el coeficiente cuenta cuántas piezas iguales hay.'),
        xpHaz('fichas', 'Hay 2 cuadrados grandes, 5 barras y 1 cuadradito. Pon el coeficiente de x² y el de x.', { slots: fila('de x²', 'de x'), fichas: ['2', '5', '1', '7', '10'], meta: ['2', '5'], alto: 96, pista: 'El coeficiente cuenta las piezas de una misma clase.' }, 'Se escribe $2x^2 + 5x + 1$.')],
    ],
    despues: [
      ['Más difícil: reemplazar con negativos',
        xpMira('dibujo', 'Al **reemplazar** un negativo, el paréntesis decide el resultado. Mira $3x^2$ con $x = -2$.', { dib: reemplaza, v: { a: 0, p: 0, n: 0, m: 0, e: 0 }, alto: 244 }, [
          ['Reemplazar es poner el número donde está la letra, entre paréntesis.', { a: 1 }],
          ['El paréntesis protege el signo: menos dos al cuadrado.', { p: 1 }],
          ['Primero la potencia y después el producto: da doce.', { n: 1 }, '$(-2)^2 = 4$'],
          ['Si el tres también está adentro del paréntesis, todo se eleva: treinta y seis.', { m: 1 }],
          ['Sin paréntesis saldría menos doce: es el error típico.', { e: 1 }],
        ], 'Reemplaza con paréntesis y haz primero la potencia.'),
        xpHaz('fichas', 'Con $x = -3$, pon el valor de $2x^2$ y el de $5 - x$.', { slots: fila('2x²', '5 − x'), fichas: ['18', '8', '−18', '2', '36'], meta: ['18', '8'], alto: 96, pista: 'Pon −3 entre paréntesis; menos por menos da más.' }, '$2 \\cdot 9 = 18$ y $5 - (-3) = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un rectángulo mide x de ancho; el largo es el doble del ancho más 4. ¿Qué expresión da su **perímetro**?', { letras: ['A', 'B', 'C', 'D'], paras: [['6x + 8'], ['3x + 4'], ['2x² + 4x'], ['4x + 8']] }, [
        ['Primero se escribe el largo con la letra: dos x más cuatro.', {}, '$2x + 4$'],
        ['Esta suma un ancho y un largo: es medio perímetro.', { luz: [1], nota: { 1: 'medio borde' } }],
        ['Esta multiplica ancho por largo: es el área, no el borde.', { luz: [2], nota: { 2: 'es el área' } }],
        ['Esta cuenta solo los dos largos y olvida los anchos.', { luz: [3], nota: { 3: 'faltan anchos' } }],
        ['Dos anchos y dos largos dan seis x más ocho: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$2x + 2(2x + 4)$'],
        ['Prueba con x = 1: lados 1 y 6, borde 14.', { luz: [0] }, '$6 + 8 = 14$'],
      ], 'Escribe cada parte con la letra y prueba con un número pequeño.'),
      xpHaz('hoja', 'Una huerta mide x de ancho y su largo es el triple del ancho menos 2. Subraya la expresión de su **área**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['8x − 4'], ['3x² − 2x'], ['4x − 2'], ['3x − 2x²']], pista: 'El área multiplica ancho por largo; el perímetro los suma.' }, '$x(3x - 2) = 3x^2 - 2x$.')],
    cierre: 'Las piezas iguales se cuentan, el paréntesis cuida el signo y cada expresión dice qué mide.',
  });

  xpAmplia('icf-ma-ecuaciones-3', {
    conecta: 'icf-ma-lineal-3',
    desde: [
      ['Desde cero: dos pistas a la vez',
        xpMira('dibujo', 'Un **sistema** son dos pistas que deben cumplirse al mismo tiempo. Cada pista es una recta.', { dib: cruce, v: { a: 0, b: 0, p: 0, t: '' }, alto: 190 }, [
          ['Cada pista se puede dibujar como una recta en el plano.', {}],
          ['Pista uno: dos números suman diez. Hay muchas parejas.', { a: 1 }],
          ['Pista dos: el primero tiene cuatro más. También hay muchas.', { b: 1 }],
          ['Solo una pareja cumple las dos: donde se cruzan.', { p: 1, t: '(7, 3)' }],
          ['Siete más tres da diez y siete menos tres da cuatro.', {}, '$7 + 3 = 10, \\; 7 - 3 = 4$'],
        ], 'La solución de un sistema cumple todas las pistas a la vez.'),
        xpHaz('fichas', 'Dos números suman 12 y el primero es el doble del segundo. Pon la pareja que cumple las dos pistas.', { slots: fila('primero', 'segundo'), fichas: ['8', '4', '6', '10', '2'], meta: ['8', '4'], alto: 96, pista: 'Prueba parejas que sumen 12 y mira en cuál uno es el doble del otro.' }, '$8 + 4 = 12$ y 8 es el doble de 4.')],
    ],
    despues: [
      ['Más difícil: cuántas y cuánto dinero',
        xpMira('dibujo', 'En un concierto se vendieron 100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas de cada una?', { dib: concierto, v: { a: 0, b: 0, c: 0, d: 0, n: 0, e: 0 }, alto: 236 }, [
          ['El examen da dos totales: cuántas cosas y cuánto dinero.', { a: 1 }],
          ['Las boletas, sin importar el precio, suman cien.', { b: 1 }],
          ['El dinero usa el precio de cada clase.', { c: 1 }],
          ['Si todas fueran generales serían dos mil: faltan seiscientos.', { d: 1 }, '$2\\,600 - 2\\,000 = 600$'],
          ['Cada VIP suma treinta más: veinte VIP y ochenta generales.', { n: 20 }, '$20 \\cdot 50 + 80 \\cdot 20 = 2\\,600$'],
          ['Trampa: mezclar boletas con pesos en la misma ecuación.', { e: 1 }],
        ], 'Una ecuación cuenta las cosas y la otra cuenta el dinero.'),
        xpHaz('fichas', 'Una papelería vendió 40 cuadernos, unos de 8 mil y otros de 4 mil, por 248 mil. Pon cuántos de cada precio vendió.', { slots: fila('de 8 mil', 'de 4 mil'), fichas: ['22', '18', '20', '31', '9'], meta: ['22', '18'], alto: 96, pista: 'Supón que todos son de 4 mil y mira cuánto falta; cada uno de 8 suma 4 más.' }, '$40 \\cdot 4 = 160$; faltan 88 y $88 \\div 4 = 22$ de 8 mil.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. Con a el precio de la arepa y g el de la gaseosa, ¿qué sistema sirve?', { letras: ['A', 'B', 'C', 'D'], paras: [['2a + 3g = 13 y a + 2g = 8'], ['2a + 3a = 13 y g + 2g = 8'], ['5(a + g) = 13 y 3(a + g) = 8'], ['2a + 3g = 8 y a + 2g = 13']] }, [
        ['Cada compra da una ecuación: cantidad por precio, igual a su total.', {}],
        ['Esta cruza los totales: cada compra quedó con el de la otra.', { luz: [3], nota: { 3: 'totales cruzados' } }],
        ['Esta junta arepas con arepas y gaseosas con gaseosas: mezcla.', { luz: [1], nota: { 1: 'mezcla' } }],
        ['Esta suma las cantidades como si todo costara lo mismo.', { luz: [2], nota: { 2: 'un solo precio' } }],
        ['Esta respeta cada compra con su total: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba con a = 2 y g = 3: dan 13 y 8.', { luz: [0] }, '$4 + 9 = 13, \\; 2 + 6 = 8$'],
      ], 'Una ecuación por compra, cada una con su propio total.'),
      xpHaz('hoja', 'Se compraron 9 cosas entre manillas (m) de 2 mil y llaveros (l) de 1 mil, por 14 mil. Subraya el sistema que sirve.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['m + l = 14 y 2m + l = 9'], ['m + l = 9 y 2m + l = 14'], ['m + 2l = 14 y m + l = 9'], ['3(m + l) = 14 y m + l = 9']], pista: 'Una ecuación cuenta las cosas y la otra el dinero, cada una con su precio.' }, 'Con 5 manillas y 4 llaveros: $10 + 4 = 14$.')],
    cierre: 'Dos pistas a la vez: una ecuación por cada total y la pareja que cumple las dos.',
  });

  xpAmplia('icf-ma-ecuaciones-4', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: mayor y menor',
        xpMira('dibujo', 'Una **desigualdad** no iguala: compara. Dice cuál número es mayor, y eso se ve en la recta.', { dib: recta, v: { a: 3, b: 5, s: '' }, alto: 112 }, [
          ['En «Plantear ecuaciones» un solo valor equilibraba la balanza.', {}],
          ['En la recta, el número mayor siempre queda a la derecha.', { s: 'el 5 está a la derecha del 3' }],
          ['Tres es menor que cinco: el pico del signo apunta al menor.', { s: '3 < 5' }],
          ['Con negativos, menos cinco queda a la izquierda de menos tres.', { a: -5, b: -3, s: '−5 < −3' }],
          ['Por eso menos cinco es menor, aunque el cinco parezca grande.', {}],
        ], 'El mayor queda a la derecha; el pico del signo apunta al menor.'),
        xpHaz('fichas', 'Pon el signo que va entre cada pareja de números.', { slots: fila('−2 ? 1', '0.5 ? 0.25', '−7 ? −9'), fichas: ['<', '>', '>', '='], meta: ['<', '>', '>'], alto: 96, pista: 'Imagina la recta: el que queda más a la derecha es el mayor.' }, '$-2 < 1$, $0.5 > 0.25$ y $-7 > -9$.')],
    ],
    despues: [
      ['Más difícil: redondear hacia arriba',
        xpMira('dibujo', 'Con «como máximo» se redondea hacia abajo. Con «**al menos**», hacia **arriba**.', { dib: ventas, v: { a: 0, n: 0, g: 0, q: '', w: '' }, alto: 190 }, [
          ['Un vendedor gana 12 mil por venta y quiere al menos 150 mil.', { a: 1 }, '$12v \\ge 150$'],
          ['Se divide: da doce y medio.', { n: 12.5, q: '150 ÷ 12 = 12.5' }, '$150 \\div 12 = 12.5$'],
          ['Doce ventas dan 144 mil: no alcanzan.', { n: 12, g: 1, q: 'faltan 6 mil' }, '$12 \\cdot 12 = 144$'],
          ['Necesita trece ventas como mínimo.', { n: 13, g: 0, q: 'pasa de la meta ✓' }, '$12 \\cdot 13 = 156$'],
          ['Redondear a doce es la trampa más común.', { w: '12 no sirve: redondea hacia arriba' }],
        ], '«Al menos» redondea hacia arriba: con menos no alcanza.'),
        xpHaz('fichas', 'Un bus lleva 45 personas. Van 200 al paseo. Pon el resultado de la división y los buses que hacen falta como mínimo.', { slots: fila('división', 'buses'), fichas: ['4.44', '5', '4', '45', '6'], meta: ['4.44', '5'], alto: 96, pista: 'Con cuatro buses, ¿caben todos?' }, '$200 \\div 45 \\approx 4.44$: con 4 quedan 20 por fuera, hacen falta 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para subir a un juego hay que medir **al menos** 120 cm y **menos de** 190 cm. ¿Qué intervalo muestra quién puede subir?', { letras: ['A', 'B', 'C', 'D'], paras: [['120 ≤ h < 190'], ['120 < h ≤ 190'], ['120 ≤ h ≤ 190'], ['h < 120 o h ≥ 190']] }, [
        ['Se traduce cada frase a un signo, borde por borde.', {}],
        ['«Al menos 120» deja entrar al 120. «Menos de 190» no deja entrar al 190.', {}],
        ['Esta cambia los dos bordes: deja fuera a quien mide 120 justos.', { luz: [1], nota: { 1: 'bordes cambiados' } }],
        ['Esta deja subir a quien mide 190 justos.', { luz: [2], nota: { 2: 'sobra el 190' } }],
        ['Esta muestra a los que no pueden subir.', { luz: [3], nota: { 3: 'lo contrario' } }],
        ['Esta respeta los dos bordes: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Decide cada borde por separado: ¿entra o no entra?'),
      xpHaz('hoja', 'Una tarifa es para quienes tienen **más de** 12 años y **como máximo** 17. Subraya el intervalo de la edad e.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['12 ≤ e ≤ 17'], ['12 < e ≤ 17'], ['12 < e < 17'], ['e > 17']], pista: 'Lee cada borde aparte: ¿entra el 12? ¿entra el 17?' }, 'El 12 no entra y el 17 sí.')],
    cierre: 'El mayor va a la derecha, un negativo voltea el signo y cada palabra decide si el borde entra.',
  });
}
;
//#archivo js/explora-icf-ma-8.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos conjuntos, uno dentro del otro; p es un punto que se mueve.
  const dentro = (v, K) => K.c(170, 96, 76, 'fa') + K.c(150, 104, 36, 'fg') + K.t(150, 108, v.a, 's') + K.t(206, 50, v.b, 's') + K.f(v.f, K.c(v.x, v.y, 7, 'fF')) + K.t(170, 194, v.t || '', 'ta');
  // Rectángulo de base b y altura h.
  const rec = (v, K) => K.r(170 - v.b * 8, 150 - v.h * 14, v.b * 16, v.h * 14, 'fa', 0) + K.t(170, 168, Math.round(v.b), 's tm') + K.t(162 - v.b * 8, 154 - v.h * 7, Math.round(v.h), 's tm', 'end') + K.t(170, 24, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Dos conjuntos: los de 10 dentro de los pares (y, después, los cuadrados dentro de los de lados iguales).
  const bastaFalta = (v, K) => {
    const rombo = v.d > 0.5;
    let h = K.c(170, 112, 96, 'fa') + K.c(140, 128, 44, 'fg') + K.t(170, 42, rombo ? '4 lados iguales' : 'pares', 'ta') + K.t(140, 112, rombo ? 'cuadrados' : 'de 10', 's tg');
    h += K.f(v.a, (rombo ? K.r(130, 132, 20, 20, 'fG', 1) : K.c(130, 142, 6, 'fG') + K.t(130, 164, '20', 's')) + VV.flecha(62, 188, 108, 160, 'la gr', { fluye: true }) + VV.chip(36, 197, 'basta', 'fa'));
    h += K.f(v.b, (rombo ? K.p([[308, 42], [299, 57], [317, 57]], 'fk') : K.c(308, 50, 6, 'fk') + K.t(308, 72, '7', 's')) + K.t(308, 32, '✗', 'b tf') + VV.chip(290, 197, 'hace falta', 'fc'));
    h += K.f(v.c, rombo ? K.p([[216, 82], [227, 96], [216, 110], [205, 96]], 'fF') : K.c(216, 96, 6, 'fF') + K.t(229, 101, '6', 's tf', 'start'));
    return h + K.f(v.e, K.arc(216, 96, 20, 0, 360, 'lf d') + K.t(212, 68, 'contraejemplo', 's tf'));
  };
  // El 12 % de 500 en una cuadrícula de 100: cada casilla vale 5.
  const dosCaminos = (v, K) => {
    let g = K.t(90, 22, '500 en 100 casillas', 's tm');
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) g += K.r(20 + 14 * i, 36 + 14 * j, 13, 13, i === 0 && j < Math.round(v.n) ? 'fa' : i === 1 && j < Math.round(v.m) ? 'fg' : 'fc', 2);
    let h = K.f(v.g, g) + K.f(lim(v.n / 10), K.t(252, 60, '10 % = 50', 'b ta')) + K.f(lim(v.m / 2), K.t(252, 92, '2 % = 10', 'b tg'));
    h += K.f(v.s, K.pl([[19, 35], [48, 35], [48, 64], [34, 64], [34, 176], [19, 176], [19, 35]], 'la gr') + K.t(252, 128, '50 + 10 = 60', 'b to'));
    return h + K.f(v.o, VV.flecha(252, 150, 252, 136, 'lf', { fluye: true }) + K.t(252, 170, '500 · 0.12 = 60', 'b tf') + K.t(252, 194, 'dos caminos, mismo 60', 's'));
  };
  // Un «todos» que cae con el 9: los primos solo forman una fila; el 9 se arma en cuadrado.
  const nueve = (v, K) => {
    let h = K.f(v.a, K.r(46, 10, 248, 30, 'fc', 8) + K.t(170, 30, '«todos los impares son primos»')) + K.f(v.x, K.l(60, 25, 280, 25, 'lf'));
    h += K.f(v.a, K.t(30, 71, '3', 'b ta') + K.t(30, 101, '5', 'b ta') + K.t(30, v.s > 0.5 ? 145 : 135, '9', 'b ta'));
    const fila2 = (n, y) => Array.from({ length: n }, (_, i) => `<g class="xv-flota" style="--xd:${-i * 0.25}s">` + K.c(60 + 16 * i, y, 5.5, 'fa') + '</g>').join('') + K.t(300, y + 6, '✓', 'b to');
    h += K.f(v.b, fila2(3, 66)) + K.f(v.c, fila2(5, 96));
    let q = '';
    for (let i = 0; i < 9; i++) q += K.c(60 + 16 * i + (16 * (i % 3) - 16 * i) * v.s, 130 + (16 * Math.floor(i / 3) - 6) * v.s, 5.5, v.s > 0.5 ? 'ff' : 'fa');
    h += K.f(lim(v.s * 4), q) + K.f(lim(2 * v.s - 1), K.t(120, 145, '3 · 3', 'b tf', 'start') + K.t(300, 146, '✗', 'b tf'));
    return h + K.f(v.x, K.t(170, 192, 'falsa: bastó el 9', 'b tf'));
  };
  // El número pasa por dos pruebas: la condición (arriba) y la conclusión sobre su cuadrado (abajo).
  const dosPruebas = (v, K) => {
    const X = x => 40 + 65 * x, S = s => 40 + 26 * s, x = v.x, s = x * x, izq = S(s) < X(x);
    let h = K.f(v.z, K.r(170, 62, 142, 16, 'fa', 3) + K.r(170, 142, 142, 16, 'fg', 3) + K.t(170, 34, 'número: mayor que 2', 'ta') + K.t(170, 192, 'cuadrado: mayor que 5', 'tg'));
    h += K.l(30, 70, 316, 70, 'lm') + K.l(30, 150, 316, 150, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 96, i, 's tm');
    for (const i of [0, 5, 10]) h += K.l(S(i), 145, S(i), 155, 'lm') + K.t(S(i), 172, i, 's tm');
    h += K.f(v.e, K.r(170, 62, 15.3, 16, 'fF', 2)) + K.f(v.p, VV.flecha(X(x), 104, S(s), 139, 'la', { fluye: true }) + VV.punto(X(x), 70, 'fA', 6) + VV.punto(S(s), 150, 'fG', 6) +
      K.t(X(x), 56, Math.round(x * 10) / 10, 'b ta') + K.t(S(s) + (izq ? -11 : 11), 136, Math.round(s * 100) / 100, 'b tg', izq ? 'end' : 'start'));
    const dice = v.q.includes('contra') && !(x > 2) ? '' : v.q;   // aún no pasa de 2
    return h + K.t(170, 218, dice, v.q.includes('contra') ? 'b tf' : '') + K.f(v.e, K.t(170, 240, 'mira decimales, cero y negativos', 's tf'));
  };
  // Pares dibujados por parejas: con letras se juntan en 2(a + b); abajo, grupos de 3 y de 4.
  const siempre = (v, K) => {
    let h = '';
    const par = (x, tono) => K.c(x, 38, 6, tono) + K.c(x, 54, 6, tono);
    h += K.f(v.n, K.t(112, 20, '4 + 6 = 10') + par(60, 'fa') + par(76, 'fa') + [134, 150, 166].map(x => par(x - 40 * v.j, 'fg')).join(''));
    h += K.f(v.l, v.j < 0.5 ? K.t(68, 80, '2a', 'b ta') + K.t(150 - 40 * v.j, 80, '2b', 'b tg') : K.t(93, 80, '2(a + b)', 'b'));
    h += K.f(v.j, VV.chip(252, 46, 'siempre par', 'fo')) + K.l(16, 92, 324, 92, 'ls');
    let tres = K.t(42, 126, '5 · 3', 'b');
    for (let c = 0; c < 5; c++) tres += K.r(76 + 20 * c - 8, 100, 16, 47, 'fn d', 8) + [0, 1, 2].map(r => K.c(76 + 20 * c, 108 + 15.5 * r, 5, 'fa')).join('');
    h += K.f(v.t, tres + VV.chip(250, 123, 'siempre de 3', 'fo'));
    const cuatro = (y, n, rot) => {
      let s = K.t(80, y + 5, rot, '', 'end');
      for (let i = 0; i < n; i++) s += K.c(100 + 14 * i + 10 * Math.floor(i / 4), y, 5.5, i >= 8 ? 'fF' : 'fg');
      return s + K.r(92, y - 10, 58, 20, 'fn d', 10) + K.r(158, y - 10, 58, 20, 'fn d', 10);
    };
    return h + K.f(v.w, K.t(170, 161, 'impar + 3: ¿múltiplo de 4?', 's tf') + cuatro(180, 8, '5 + 3') + K.t(296, 186, '✓', 'b to') + cuatro(208, 10, '7 + 3') + K.t(296, 214, '✗', 'b tf') + VV.chip(170, 235, 'a veces', 'ff'));
  };
  // La información alcanza o no: litros de un tanque de 6 cubos; el color y el precio no cambian nada.
  const tanque = (v, K) => {
    const rojo = v.r > 0.5, caro = v.p > 0.5;
    let h = K.caja([140, 180], 40, 3, 2, 1, rojo ? 'ff' : 'fo') + K.f(v.q, K.t(170, 20, '¿cuántos litros le caben?', 'b ta'));
    h += VV.chip(282, 50, rojo ? 'color: rojo' : 'color: verde', 'fc') + VV.chip(72, 50, caro ? 'costó 1.8 millones' : 'costó 900 mil', 'fc');
    h += K.f(v.r, K.l(232, 50, 332, 50, 'lf')) + K.f(v.p, K.l(14, 50, 130, 50, 'lf'));
    h += K.f(v.m, K.t(200, 180, '3 m', 's ta', 'start') + K.t(94, 183, '2 m', 's ta', 'end') + K.t(252, 117, '1 m', 's ta', 'start') + K.t(170, 212, '6 cubos de 1 m³ = 6 000 L', 'ta'));
    return h + K.f(v.e, K.pl([[71, 148], [140, 180], [244, 132], [244, 92]], 'la gr') + VV.punto(244, 132, 'fA', 4));
  };
  // Cada dato deja candidatos; juntos queda uno solo.
  const candidatos = (v, K) => {
    const X = i => 38 + 18 * i;
    const fila2 = (y, rot, sirve, tono, on, nota, cls) => {
      let s = K.t(38, y - 8, rot, 's tm', 'start') + K.t(306, y - 8, nota, `s ${cls}`, 'end');
      for (let i = 0; i < 15; i++) s += K.r(X(i), y, 16, 20, sirve(i + 1) ? tono : 'fc', 3) + K.t(X(i) + 8, y + 14, i + 1, 's');
      return K.f(on, s);
    };
    const nota = 'no alcanza';   // cada dato, por separado
    let h = K.t(170, 20, '¿cuánto vale n?', 'b');
    h += fila2(52, 'dato 1: n menor que 8', n => n < 8, 'fa', v.a, nota, 'tf') + fila2(104, 'dato 2: n múltiplo de 5', n => n % 5 === 0, 'fg', v.b, nota, 'tf');
    h += fila2(152, 'los dos a la vez', n => n === 5, 'fo', v.c, '', 'to');
    for (const y of [52, 104, 152]) h += K.f(v.c, K.pl([[X(4) - 2, y - 2], [X(4) + 18, y - 2], [X(4) + 18, y + 22], [X(4) - 2, y + 22], [X(4) - 2, y - 2]], 'lo gr'));
    h += K.f(v.e, K.l(16, 82, 324, 82, 'lf d'));
    return h + (v.e > 0.5 ? K.t(170, 194, 'el 2 se prueba sin mirar el 1', 'tf') : K.f(v.d, K.t(170, 194, 'juntos alcanzan: n = 5 ✓', 'to')));
  };

  xpLec('icf-ma-argumenta-1', [
    ['Si… entonces',
      xpMira('dibujo', 'Empecemos por la idea: «si es de 6, es par» pone un conjunto **dentro** de otro.', { dib: dentro, v: { a: 'de 6', b: 'pares', f: 0, x: 150, y: 120, t: '' }, alto: 202 }, [
        ['Todos los múltiplos de 6 están entre los pares.', {}],
        ['El 18 está adentro: es de 6 y es par.', { f: 1, t: '18' }],
        ['El 8 es par y no es de 6: la frase no va al revés.', { x: 214, y: 110, t: '8' }],
        ['El 7 no es par: tampoco puede ser de 6.', { x: 290, y: 60, t: '7' }],
        ['Si no es par, no es de 6: eso sí vale.', {}],
      ], 'Vale de ida; y de vuelta solo si se niegan las dos.'),
      xpHaz('hoja', '«Si llueve, el piso se moja». El piso está seco. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Llovió.'], ['No llovió.'], ['No se sabe.']], pista: 'Si hubiera llovido, ¿cómo estaría el piso?' }, 'Al negar lo segundo se niega lo primero.')],
    ['Basta o hace falta',
      xpMira('dibujo', 'Segunda idea: una condición puede **bastar** o solo **hacer falta**.', { dib: bastaFalta, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
        ['Todo el que es de 10 es par: basta.', { a: 1 }],
        ['Sin ser par no se puede ser de 10.', { b: 1 }],
        ['Pero el 6 es par y no es de 10: solo hace falta.', { c: 1 }],
        ['El rombo tiene 4 lados iguales y no es cuadrado.', { d: 1 }],
        ['Busca un caso que cumpla lo primero y falle lo segundo.', { e: 1 }],
      ], 'Basta: con eso alcanza. Hace falta: sin eso no se puede.'),
      xpHaz('hoja', 'Pon al margen qué es, para que un triángulo sea **equilátero**.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['basta', 'hace falta'], meta: [1, 0], paras: [['Tener dos ángulos iguales'], ['Tener tres ángulos de 60°']], pista: 'Alguna no va ahí: ¿un isósceles siempre es equilátero?' }, 'Dos iguales no alcanzan; tres de 60°, sí.')],
    ['Paso a paso',
      xpMira('dibujo', 'Tercera idea: un procedimiento vale si **cada paso** se justifica.', { dib: dosCaminos, v: { g: 0, n: 0, m: 0, s: 0, o: 0 }, alto: 206 }, [
        ['Se quiere el 12 % de 500.', { g: 1 }],
        ['El 10 % es la décima parte: cincuenta.', { n: 10 }, '$500 \\div 10 = 50$'],
        ['El 2 % son dos veces el 1 %: diez.', { m: 2 }, '$2 \\cdot 5 = 10$'],
        ['Al juntarlos se obtiene sesenta.', { s: 1 }, '$50 + 10 = 60$'],
        ['Otro camino también vale: 500 por 0.12.', { o: 1 }, '$500 \\cdot 0.12 = 60$'],
      ], 'Dos caminos distintos valen si cada paso es cierto.'),
      xpHaz('hoja', 'Para hallar el 15 % de 80, subraya el procedimiento **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['80 por 0.15'], ['10 % más la mitad de ese 10 %'], ['80 entre 15']], pista: 'Calcula los tres: dos dan lo mismo.' }, 'Los dos primeros dan 12; el otro, 5.33.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Si un número es de 9, es de 3». Luis dice: «21 es de 3; entonces es de 9». Subraya el error.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['21 no es de 3.'], ['Usó la frase al revés.'], ['La frase es falsa.']], pista: 'Mira en qué dirección la usó.' }, 'Ser de 3 no basta para ser de 9.')],
  ], 'Dirección, condición y cada paso con su razón.');

  xpLec('icf-ma-argumenta-2', [
    ['Uno basta',
      xpMira('dibujo', 'Empecemos por la idea: un «todos» cae con **un solo** caso.', { dib: nueve, v: { a: 0, b: 0, c: 0, s: 0, x: 0 }, alto: 206 }, [
        ['La frase habla de todos los impares.', { a: 1 }],
        ['El tres la cumple.', { b: 1 }],
        ['El cinco también la cumple.', { c: 1 }],
        ['El nueve es 3 por 3: no es primo.', { s: 1 }],
        ['Con uno solo, la frase ya es falsa.', { x: 1 }],
      ], 'Mil a favor no la prueban; uno en contra la tumba.'),
      xpHaz('hoja', '«Todo múltiplo de 4 es múltiplo de 8». Subraya el que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['16'], ['20'], ['10']], pista: 'Debe ser de 4 y no ser de 8.' }, '20 es de 4 y no de 8; 10 ni siquiera es de 4.')],
    ['Cumplir y fallar',
      xpMira('dibujo', 'Segunda idea: el contraejemplo **cumple** la condición y **falla** la conclusión.', { dib: dosPruebas, v: { z: 0, p: 0, x: 3, e: 0, q: '' }, alto: 248 }, [
        ['Condición: mayor que 2. Conclusión: cuadrado mayor que 5.', { z: 1 }],
        ['El tres cumple las dos: no la tumba.', { p: 1, q: 'cumple las dos: no la tumba' }],
        ['El uno no cumple la condición: no cuenta.', { x: 1, q: 'no cumple la condición: no cuenta' }],
        ['El 2.1 cumple la condición y falla la conclusión.', { x: 2.1, q: '¡contraejemplo!' }],
        ['Los decimales, el cero y los negativos suelen tumbar.', { e: 1 }],
      ], 'Cumple la primera parte y falla la segunda.'),
      xpHaz('hoja', '«Si sumo dos números, el resultado es mayor que el primero». Subraya la pareja que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['2 y 9'], ['10 y 1'], ['4 y 0']], pista: 'Busca una suma que no pase del primero.' }, '$4 + 0 = 4$, que no es mayor que 4.')],
    ['Siempre o a veces',
      xpMira('dibujo', 'Tercera idea: para decir **siempre** hace falta una razón general.', { dib: siempre, v: { n: 0, l: 0, j: 0, t: 0, w: 0 }, alto: 250 }, [
        ['Probar con dos pares no basta.', { n: 1 }],
        ['Se escriben con letras: valen por todos.', { l: 1 }],
        ['Es dos veces algo: siempre es par.', { j: 1 }],
        ['Multiplicar por 3 siempre da de 3.', { t: 1 }],
        ['Cinco más tres es ocho; siete más tres es diez, que no es múltiplo de 4.', { w: 1 }],
      ], 'Razón general: siempre. Un caso que falla: a veces.'),
      xpHaz('hoja', 'Pon al margen si ocurre siempre o a veces, con n entero.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['a veces', 'siempre'], meta: [1, 0], paras: [['n + n es par'], ['n · n es par']], pista: 'Alguna no va ahí: prueba con 3.' }, '$2n$ siempre es par; $3 \\cdot 3 = 9$ no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Cuando el perímetro aumenta, el área aumenta». Subraya el cambio que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['De 4 por 4 a 5 por 5'], ['De 4 por 4 a 9 por 1'], ['De 2 por 3 a 2 por 6']], pista: 'Calcula perímetro y área antes y después.' }, 'El perímetro pasa de 16 a 20 y el área, de 16 a 9.')],
  ], 'Uno tumba, cumple y falla, y «siempre» pide razón.');

  xpLec('icf-ma-argumenta-3', [
    ['¿Una sola respuesta?',
      xpMira('dibujo', 'Empecemos por la idea: la información **alcanza** si solo hay una respuesta.', { dib: rec, v: { b: 6, h: 4, t: '' }, alto: 180 }, [
        ['Se sabe que el perímetro es 20. ¿Cuál es el área?', { t: 'perímetro 20' }],
        ['Puede ser 6 por 4: área 24.', { t: 'área 24' }, '$6 \\cdot 4 = 24$'],
        ['También 8 por 2: área 16.', { b: 8, h: 2, t: 'área 16' }, '$8 \\cdot 2 = 16$'],
        ['Dos respuestas: no alcanza.', { t: 'no alcanza' }],
        ['Si además es cuadrado, solo queda 5 por 5.', { b: 5, h: 5, t: 'área 25' }, '$20 \\div 4 = 5$'],
      ], 'Dos respuestas posibles: no alcanza.'),
      xpHaz('hoja', '¿Alcanza para saber el precio de un lápiz? Subraya el dato que **sí**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Dos lápices y un borrador valen 7'], ['Un lápiz vale menos que un borrador'], ['Cinco lápices valen 10']], pista: 'Busca el que deja un solo precio.' }, '$10 \\div 5 = 2$.')],
    ['Lo que sobra',
      xpMira('dibujo', 'Segunda idea: un dato **sobra** si la respuesta no cambia al cambiarlo.', { dib: tanque, v: { q: 0, m: 0, r: 0, p: 0, e: 0 }, alto: 222 }, [
        ['Lo que se pide son los litros.', { q: 1 }],
        ['Las medidas hacen falta.', { m: 1 }],
        ['Si fuera rojo le cabría lo mismo.', { r: 1 }],
        ['Y si costara el doble, también.', { p: 1 }],
        ['Primero la pregunta, después los datos.', { e: 1 }],
      ], 'Cambia el dato: si la respuesta no cambia, sobra.'),
      xpHaz('hoja', 'Se pide la edad promedio de 3 hermanos. **Tacha** lo que sobra.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sus edades suman 45'], ['Viven en Pasto'], ['Son tres']], pista: 'Cambia cada dato y mira si cambia el promedio.' }, '$45 \\div 3 = 15$, vivan donde vivan.')],
    ['Solos o juntos',
      xpMira('dibujo', 'Tercera idea: prueba cada dato **por separado** y luego **juntos**.', { dib: candidatos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
        ['Con el primero puede ser 1, 2, 3…', { a: 1 }],
        ['Con el segundo, 5, 10, 15…', { b: 1 }],
        ['Con los dos, solo el 5.', { c: 1 }],
        ['Juntos, los dos datos alcanzan.', { d: 1 }],
        ['No uses el dato 1 cuando pruebas el 2.', { e: 1 }],
      ], 'Uno, el otro y los dos: en ese orden.'),
      xpHaz('hoja', '¿Es x mayor que y? Dato 1: x + 2 = y. Dato 2: x es par. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Basta el dato 1.'], ['Basta el dato 2.'], ['Hacen falta los dos.']], pista: 'Con el primero, ¿quién es mayor?' }, 'Si $y = x + 2$, y es mayor: se responde que no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Entre Ana y Beto recogieron 30 tapas; Ana recogió más». Subraya lo que se puede afirmar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ana recogió 20.'], ['Ana recogió más de 15.'], ['Beto recogió 14.']], pista: 'Busca lo que vale en todos los casos posibles.' }, 'Con 16 y 14 o con 29 y 1, Ana siempre pasa de 15.')],
  ], 'Una respuesta, lo que sobra y cada dato por separado.');
}
;
//#archivo js/explora-icf-ma-8-pasos.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es una
// afirmación y una razón hasta los «Sí, porque…» del examen, los contraejemplos y el dato que falta.
{
  // Ocho personas; las primeras g llevan gafas; x marca a la que rompe el «todos».
  const salon = (v, K) => {
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 37;
      h += K.c(x, 80, 14, 'fc');
      if (i < Math.round(v.g)) h += K.c(x - 6, 78, 5, 'fa') + K.c(x + 6, 78, 5, 'fa') + K.l(x - 1, 78, x + 1, 78, 'lm');
      if (v.x && i === 7) h += K.arc(x, 80, 20, 0, 360, 'lo gr');
    }
    return h + K.t(170, 134, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Afirmaciones que se revisan: una se apoya con una razón y la otra cae con un caso.
  const revisa = (v, K) => {
    const bien = v.p > 0.5, mal = v.x > 0.5;
    const tarjeta2 = (y, frase, si, cls, marca, tcls) => K.r(16, y, 240, 28, 'fc', 8) + K.t(136, y + 19, frase) + K.c(292, y + 14, 14, si ? cls : 'fc') + K.t(292, y + 19, si ? marca : '¿?', si ? tcls : 'tm');
    let h = K.f(v.e, VV.chip(170, 18, 'x = 8 → 8 + 3 = 11 ✓', 'fc'));
    h += K.f(v.a, tarjeta2(38, '«15 es múltiplo de 5»', bien, 'fo', 'V', 'b to'));
    let p = K.t(170, 108, '3 grupos de 5: 15 = 5 · 3', 's ta');
    for (let g = 0; g < 3; g++) p += K.r(31 + 100 * g, 73, 78, 20, 'fn d', 10);
    for (let i = 0; i < 15; i++) p += K.f(lim(v.r * 15 - i), K.c(40 + 100 * Math.floor(i / 5) + 15 * (i % 5), 83, 5.5, 'fa'));
    h += K.f(v.r, p) + K.f(v.b, tarjeta2(118, '«todo par termina en 2»', mal, 'ff', 'F', 'b tf')) + K.f(v.x, K.l(46, 133, 226, 133, 'lf'));
    let pares = K.t(170, 205, '14 es par y termina en 4', 's tf');
    for (let i = 0; i < 7; i++) pares += K.c(41 + 43 * i, 170, 14, i === 6 ? 'ff' : 'fc') + K.t(41 + 43 * i, 175, 2 * i + 2, 's');
    h += K.f(v.x, pares + K.arc(299, 170, 19, 0, 360, 'lf gr'));
    return h + K.f(v.f, VV.chip(90, 232, 'afirmación', 'fa') + VV.flecha(144, 232, 222, 232, 'la gr', { fluye: true }) + VV.chip(256, 232, 'razón', 'fg'));
  };
  // «Subió 20 % y bajó 20 %»: las barras muestran que el segundo 20 % es más grande.
  const subeBaja = (v, K) => {
    const alto = 100 + 20 * v.c, queda = 120 - 24 * v.d;
    let h = K.f(v.a, K.t(170, 20, '«+20 % y −20 %: queda igual»')) + K.f(v.x, K.l(62, 15, 278, 15, 'lf')) + K.f(v.b, K.t(170, 44, '¿ +20 − 20 = 0 ?', 's tg'));
    h += K.l(46, 200, 300, 200, 'lm');
    h += K.f(lim(v.c * 3), K.r(60, 90, 50, 110, 'fa', 4) + K.t(85, 190, '100', 's') + K.t(85, 217, 'antes', 's tm') +
      K.r(150, 90, 50, 110, 'fa', 4) + K.r(150, 200 - 1.1 * alto, 50, 1.1 * (alto - 100), 'fg', 2) + K.t(175, 190, Math.round(alto), 's') + K.t(175, 217, 'sube 20 %', 's tm') +
      K.t(206, 83, `+${Math.round(alto - 100)}`, 's tg', 'start'));
    h += K.f(lim(v.d * 3), K.r(240, 200 - 1.1 * queda, 50, 1.1 * queda, 'fa', 4) + K.r(240, 68, 50, 1.1 * (120 - queda), 'ff d', 2) + K.t(265, 190, Math.round(queda), 's') +
      K.t(265, 217, 'baja 20 %', 's tm') + K.t(296, 80, `−${Math.round(120 - queda)}`, 's tf', 'start'));
    h += K.f(v.e, K.l(52, 90, 296, 90, 'lo d') + K.t(46, 94, '100', 's to', 'end'));
    return h + K.t(170, 240, v.q, 'tf');
  };
  // Si a > b, ¿a² > b²? Los cuadrados de lado |a| y |b| muestran quién tiene más área.
  const areas = (v, K) => {
    const X = n => 140 + 28 * n, la = Math.abs(v.a) * 18, lb = Math.abs(v.b) * 18, mayor = v.a * v.a > v.b * v.b, num = x => String(Math.round(x)).replace('-', '−');
    let h = K.f(v.c, K.t(170, 18, '«si a > b, entonces a² > b²»'.replace(/>/g, '&gt;'))) + K.f(v.k, K.l(66, 13, 274, 13, 'lf'));
    let r = K.l(22, 64, 318, 64, 'lm');
    for (let i = -4; i <= 6; i++) r += K.l(X(i), 60, X(i), 68, 'lm') + K.t(X(i), 85, num(i), 's tm');
    r += VV.punto(X(v.a), 64, 'fA', 6) + K.c(X(v.b), 64, 6, 'fG') + K.t(X(v.a), 49, 'a', 's ta') + K.t(X(v.b), 49, 'b', 's tg');
    r += K.r(50, 200 - la, la, la, 'fa', 3) + K.r(210, 200 - lb, lb, lb, 'fg', 3) + K.t(90, 219, `a² = ${Math.round(v.a * v.a)}`, 'ta') + K.t(240, 219, `b² = ${Math.round(v.b * v.b)}`, 'tg') +
      K.t(175, 165, mayor ? '&gt;' : '&lt;', mayor ? 'B to' : 'B tf');
    h += K.f(v.s, r) + K.f(v.f, K.t(170, 35, 'con a y b positivos: sí ✓', 's to'));
    return h + K.t(170, 240, v.q.replace(/>/g, '&gt;').replace(/</g, '&lt;'), v.q.includes('<') || v.q.includes('falsa') ? 'tf' : 'to');
  };
  // Una pregunta y sus datos: sin el precio no hay respuesta.
  const cuadernos = (v, K) => {
    const c = v.c > 0.5, p = v.p > 0.5;
    let h = K.f(v.e, VV.chip(86, 18, c ? 'dato: 4 cuadernos' : 'pista 1', 'fa') + VV.chip(252, 18, p ? 'dato: 3 mil cada uno' : 'pista 2', 'fg'));
    h += K.f(v.a, K.t(170, 56, '¿cuánto pagó Sara?', 'b'));
    for (let i = 0; i < 4; i++) {
      const x = 48 + 68 * i;
      h += K.f(lim(v.c * 4 - i), `<g class="xv-flota" style="--xd:${-i * 0.5}s">` + K.r(x, 74, 40, 50, 'fa', 5) + K.l(x + 8, 74, x + 8, 124, 'la') + K.l(x + 16, 88, x + 32, 88, 'lm') + K.l(x + 16, 98, x + 32, 98, 'lm') + '</g>');
      h += K.f(v.t, VV.chip(x + 20, 144, p ? '3 mil' : '?', p ? 'fg' : 'ff'));
    }
    const texto = p ? '4 · 3 = 12 mil' : v.t > 0.5 ? 'falta el precio' : '?';
    return h + K.f(v.a, K.r(70, 172, 200, 32, p ? 'fo' : 'fc', 10) + K.t(170, 193, texto, p ? 'to' : v.t > 0.5 ? 'tf' : 'tm')) + K.f(v.p, VV.flecha(170, 158, 170, 171, 'lg', { fluye: true }));
  };
  // La cuarta nota: el promedio por cuatro da el total y de ahí sale la que falta.
  const notas = (v, K) => {
    let h = K.l(24, 26, 50, 26, 'lo d') + K.t(56, 30, 'promedio 3.5', 's to', 'start'), c = '';
    [3, 4, 3].forEach((n, i) => { c += K.r(30 + 52 * i, 180 - 24 * n, 34, 24 * n, 'fa', 4) + K.t(47 + 52 * i, 171, n, 'b') + K.t(47 + 52 * i, 198, `${i + 1}ª`, 's tm'); });
    const f = v.f;
    // El hueco no va a escala: no delata la cuarta nota.
    c += K.r(186, 124 - 40 * f, 34, 56 + 40 * f, 'fn d', 4) + K.t(203, 198, '4ª', 's tm') + (f > 0.02 ? K.r(186, 180 - 96 * f, 34, 96 * f, 'fg', 4) : '') +
      (f > 0.5 ? K.t(203, 171, Math.round(4 * f), 'b tg') : K.t(203, 157, '?', 'b'));
    h = K.f(v.a, h + c + K.l(22, 96, 232, 96, 'lo d'));
    h += K.f(v.t, K.r(266, 54, 34, 126, 'fn d', 3) + K.t(283, 44, '14 puntos', 's') + K.t(283, 198, 'total', 's tm'));
    h += K.f(v.k, K.r(266, 153, 34, 27, 'fa', 2) + K.r(266, 117, 34, 36, 'fa', 2) + K.r(266, 90, 34, 27, 'fa', 2) + K.t(283, 141, '10', 'b'));
    h += K.f(v.f, K.r(266, 54, 34, 36, 'fg', 2) + K.t(283, 78, '4', 'b tg') + K.t(170, 224, '14 − 10 = 4', 'b tg'));
    return h + K.f(v.e, VV.chip(170, 240, 'antes de pedirlo, calcúlalo', 'fo'));
  };

  // ── Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado; n resalta el dato de cada momento.
  // Lección 1, muestra: tres camisetas de 20 mil y la oferta de 50 mil; luego lo ahorrado sobre la base buena o la mala.
  const camiseta = (K, x, y, cls) => K.p([[x - 18, y], [x - 7, y - 6], [x + 7, y - 6], [x + 18, y], [x + 13, y + 10], [x + 10, y + 8], [x + 10, y + 34], [x - 10, y + 34], [x - 10, y + 8], [x - 13, y + 10]], cls);
  const camisetasExamen = (K, n) => {
    let h = '';
    [44, 104, 164].forEach(x => { h += camiseta(K, x, 20, 'fa') + K.t(x, 72, '20 mil', 's tm'); });
    h += K.r(206, 14, 122, 50, 'fc', 8) + K.t(267, 34, 'las 3 por', 's tm') + K.t(267, 54, '50 mil', 'b ta');
    const U = 3.4, bar = (y, q, cls, et) => K.r(20, y, q * U, 16, cls, 3) + K.t(28 + 60 * U, y + 12, et, 's', 'start');
    if (n >= 1) h += bar(88, 60, 'fn', 'sin oferta: 60') + bar(112, 50, 'fg', 'con oferta: 50') + K.r(20 + 50 * U, 112, 10 * U, 16, 'fo', 3) + K.t(20, 148, 'ahorro: 10', 's to', 'start');
    if (n === 2) h += K.t(330, 146, '10 ÷ 50: base mala', 's tf', 'end');
    if (n === 3) h += K.t(330, 146, '10 ÷ 60 ≈ 16.7 %', 'b to', 'end');
    return h;
  };
  // Lección 1, «Tu turno»: cinco partidos, dos ganados.
  const partidosExamen = K => {
    let h = K.t(170, 22, 'de cada 5 partidos', 's tm');
    for (let i = 0; i < 5; i++) { const x = 70 + i * 50, g = i < 2; h += K.c(x, 62, 18, g ? 'fa' : 'fn') + K.t(x, 67, g ? 'G' : '', 'b'); }
    return h + K.t(170, 106, 'G: ganado', 's tm');
  };
  // Lección 2, muestra: los números del 1 al 14 con los primos en color; la suma de la pareja en filas de dos (par si no sobra).
  const PRI = [2, 3, 5, 7, 11, 13];
  const primosExamen = (K, n) => {
    const X = k => 20 + (k - 1) * 23, par = { 1: [3, 5], 2: [4, 9], 3: [2, 7] }[n] || [];
    let h = '';
    for (let k = 1; k <= 14; k++) {
      const en = par.includes(k), cls = en ? (n === 2 ? 'ff' : 'fo') : PRI.includes(k) ? 'fa' : 'fn';
      h += K.r(X(k) - 11, 16, 22, 24, cls, 4) + K.t(X(k), 33, k, PRI.includes(k) || en ? 's' : 's tm');
    }
    h += K.r(X(1) - 11, 50, 14, 10, 'fa', 3) + K.t(X(1) + 8, 59, 'primo', 's tm', 'start');
    if (n === 2) return h + K.t(170, 96, '4 y 9 no son primos', 's tf');
    if (n === 1 || n === 3) {
      const s = par[0] + par[1];
      for (let i = 0; i < s; i++) { const sobra = s % 2 && i === s - 1; h += K.c(60 + Math.floor(i / 2) * 22, 84 + (i % 2) * 22, 7, sobra ? 'ff' : 'fg'); }
      h += K.t(180, 92, `${par[0]} + ${par[1]} = ${s}`, 'b', 'start') + K.t(180, 112, s % 2 ? 'sobra uno: impar' : 'en parejas: par', s % 2 ? 's tf' : 's to', 'start');
    }
    return h;
  };
  // Lección 3, muestra: los grados del colegio; el 11 tiene 120 y el 30 % es de todo el colegio.
  const colegioExamen = (K, n) => {
    const G = ['6°', '7°', '8°', '9°', '10°', '11°'], bus = [0.5, 0.2, 0.4, 0.15, 0.35], X = i => 26 + i * 50;
    let h = K.r(20, 8, 300, 26, 'fc', 8) + K.t(170, 26, 'el 30 % de todo el colegio usa bus', 's');
    G.forEach((g, i) => {
      const once = i === 5;
      h += K.r(X(i), 50, 40, 80, once ? (n === 3 ? 'fo' : 'fa') : 'fn', 4) + K.t(X(i) + 20, 148, g, once ? 'b' : 's tm');
      if (n >= 1 && !once) h += K.r(X(i), 130 - 80 * bus[i], 40, 80 * bus[i], 'fg', 3);
    });
    h += K.t(X(5) + 20, 94, '120', 'b');
    if (n >= 1) h += K.t(X(5) + 20, 116, '¿bus?', 's');
    h += K.t(20, 168, 'total del colegio: ?', 's tm', 'start');
    if (n === 2) h += K.t(320, 168, '¿30 % de 120? no se sabe', 's tf', 'end');
    if (n === 3) h += K.t(320, 168, 'falta el % propio de 11°', 's to', 'end');
    return h;
  };
  // Lección 3, «Tu turno»: el terreno triangular con su base de 40 m.
  const terrenoExamen = K => K.p([[60, 120], [280, 120], [200, 30]], 'fa') + K.l(60, 120, 280, 120, 'lm gr') + K.t(170, 140, '40 m', 'b');

  xpAmplia('icf-ma-argumenta-1', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: afirmación y razón',
        xpMira('dibujo', 'Antes de validar: una **afirmación** es una frase que puede ser verdadera o falsa, y una **razón** dice por qué.', { dib: revisa, v: { e: 0, a: 0, p: 0, r: 0, b: 0, x: 0, f: 0 }, alto: 248 }, [
          ['En «Plantear ecuaciones» comprobaste un valor llevándolo al enunciado.', { e: 1 }],
          ['Una afirmación se puede revisar: es verdadera o es falsa.', { a: 1 }],
          ['La razón dice por qué: cinco por tres da quince.', { r: 1, p: 1 }],
          ['Esta otra suena bien, pero hay que revisarla.', { b: 1 }],
          ['El 14 es par y termina en cuatro: la afirmación es falsa.', { x: 1 }],
          ['Razonar es mostrar la razón, no solo decir la respuesta.', { f: 1 }],
        ], 'Una afirmación se revisa con una razón o con un caso.'),
        xpHaz('hoja', 'Subraya la afirmación **verdadera**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Todo número que termina en 0 es par.'], ['Todo número de dos cifras es mayor que 50.'], ['Todo múltiplo de 3 es impar.']], pista: 'Prueba cada frase con dos o tres números.' }, 'Terminar en 0 es ser múltiplo de 10, y 10 es par.')],
    ],
    despues: [
      ['Más difícil: la razón que suena bien',
        xpMira('dibujo', 'Un razonamiento puede **sonar** lógico y tener la conclusión falsa. Camila dice:', { dib: subeBaja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, x: 0, q: '' }, alto: 248 }, [
          ['La conclusión: el precio quedó igual.', { a: 1 }],
          ['La razón parece cierta: más veinte y menos veinte se anulan.', { b: 1 }],
          ['Se prueba con un precio: cien sube a ciento veinte.', { c: 1 }, '$100 \\cdot 1.2 = 120$'],
          ['El 20 % que baja se saca de 120, no de 100.', { d: 1 }, '$120 \\cdot 0.8 = 96$'],
          ['Quedó en 96: la conclusión es falsa.', { e: 1, x: 1, q: 'falso: quedó en 96' }],
          ['Prueba con un número antes de creerle a la razón.', { q: 'primero, prueba con un número' }],
        ], 'Antes de aceptar una razón, pruébala con un número.'),
        xpHaz('hoja', 'Dani: «Si duplico el lado de un cuadrado, su área se duplica». Subraya lo que sirve para revisarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Lado 3: área 9. Lado 6: área 36.'], ['Un cuadrado tiene 4 lados iguales.'], ['El doble de 3 es 6.']], pista: 'Busca la que calcula el área antes y después.' }, 'De 9 pasa a 36: se multiplica por 4, no por 2.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda: «3 camisetas de 20 mil por solo 50 mil: ahorras más del 15 %». ¿Es cierto?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque se ahorran 10 de 60, más del 15 %.'], ['Sí, porque 50 es menos que 60.'], ['No, porque el descuento es de 10 mil, no de 15.'], ['Sí, porque 10 es el 20 % de 50.']],
        figura: { alto: 156, alt: 'Tres camisetas de 20 mil cada una y el letrero de la oferta: las tres por 50 mil.', dib: camisetasExamen } }, [
        ['Primero tu cuenta: sin oferta son 60 y se ahorran 10.', { fig: 1 }, '$10 \\div 60 \\approx 16.7\\,\\%$'],
        ['Pasa del 15 %: se descartan las que dicen «No».', { tacha: [2], nota: { 2: 'dice No' } }],
        ['Esta es cierta, pero no prueba que pase del 15 %.', { luz: [1], nota: { 1: 'no lo prueba' } }],
        ['Esta saca el porcentaje sobre 50: la base es el precio de antes.', { luz: [3], nota: { 3: 'base mala' }, fig: 2 }],
        ['Esta compara lo ahorrado con lo que costaba: sirve.', { luz: [0], nota: { 0: 'sirve' }, fig: 3 }],
      ], 'Decide Sí o No con tu cuenta y luego elige el «porque» que lo demuestra.'),
      xpHaz('hoja', 'Andrés: «Si gano 2 de cada 5 partidos, gano más de la mitad». Subraya la respuesta correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 de 5 es el 40 %.'], ['No, porque 2 de 5 es el 40 %, menos de la mitad.'], ['No, porque 5 es impar.'], ['Sí, porque gana dos partidos.']],
        figura: { alto: 116, alt: 'Cinco partidos en fila; los dos primeros están marcados como ganados.', dib: partidosExamen }, pista: 'Decide primero Sí o No con tu cuenta; después mira si el «porque» lo demuestra.' }, '$2 \\div 5 = 0.4$, que es menos que 0.5.')],
    cierre: 'Haz tu propia cuenta, decide Sí o No y elige la razón que de verdad lo demuestra.',
  });

  xpAmplia('icf-ma-argumenta-2', {
    conecta: 'icf-ma-argumenta-1',
    desde: [
      ['Desde cero: todos, algunos y ninguno',
        xpMira('dibujo', 'Tres palabras mandan en una afirmación: **todos**, **algunos** y **ninguno**. Mira este salón de ocho.', { dib: salon, v: { g: 0, x: 0, t: '' }, alto: 150 }, [
          ['En la lección anterior viste que una afirmación puede ser verdadera o falsa.', {}],
          ['Si los ocho usan gafas, «todos usan gafas» es verdad.', { g: 8, t: 'todos' }],
          ['Si uno no usa, ya no son todos: esa persona es el contraejemplo.', { g: 7, x: 1, t: 'uno no: ya no son todos' }],
          ['«Algunos usan gafas» se cumple con que haya uno solo.', { g: 1, x: 0, t: 'algunos' }],
          ['«Ninguno usa gafas» cae si aparece uno con gafas.', { t: 'ninguno: falso' }],
        ], 'Un «todos» cae con un solo caso en contra: el contraejemplo.'),
        xpHaz('hoja', '«Todos los meses tienen 30 días o más». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Enero'], ['Febrero'], ['Abril']], pista: 'Busca un mes que no cumpla la frase.' }, 'Febrero tiene 28 o 29 días.')],
    ],
    despues: [
      ['Más difícil: negativos, ceros y decimales',
        xpMira('dibujo', 'Los contraejemplos difíciles se esconden en los **negativos**, el **cero** y los **decimales**.', { dib: areas, v: { c: 0, s: 0, a: 5, b: 2, k: 0, f: 0, q: '' }, alto: 248 }, [
          ['La frase compara dos números y sus cuadrados.', { c: 1 }],
          ['Con cinco y dos, la frase funciona.', { s: 1, q: '5 > 2 y 25 > 4: se cumple' }],
          ['Con uno y menos tres: uno es mayor, pero su cuadrado es menor.', { a: 1, b: -3, q: '1 > −3, pero 1 < 9' }],
          ['Un solo caso así basta para decir que es falsa.', { k: 1, q: 'la frase es falsa' }],
          ['Con positivos sí es cierta: así se arregla.', { a: 4, b: 3, f: 1, q: '4 > 3 y 16 > 9' }],
        ], 'Si los positivos no la tumban, prueba con negativos, cero o decimales.'),
        xpHaz('hoja', '«Al dividir un número entre 2, el resultado es menor que el número». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10'], ['−4'], ['3']], pista: 'Prueba con un número negativo.' }, '$-4 \\div 2 = -2$, y $-2$ es mayor que $-4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Afirmación: «La suma de dos números primos siempre es par». ¿Qué pareja muestra que es **falsa**?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 y 5: suman 8'], ['2 y 7: suman 9'], ['4 y 9: suman 13'], ['7 y 7: suman 14']],
        figura: { alto: 128, alt: 'Los números del 1 al 14 en casillas, con los primos 2, 3, 5, 7, 11 y 13 en color.', dib: primosExamen } }, [
        ['Un contraejemplo cumple la condición y falla la conclusión.', {}],
        ['Estos son primos y suman par: apoyan la frase, no la tumban.', { luz: [0], nota: { 0: 'cumple' }, fig: 1 }],
        ['Esta tampoco: catorce es par.', { luz: [3], nota: { 3: 'cumple' } }],
        ['Suma impar, pero cuatro y nueve no son primos: no cuenta.', { luz: [2], nota: { 2: 'no son primos' }, fig: 2 }],
        ['Dos y siete son primos y suman nueve: la tumba.', { luz: [1], nota: { 1: 'contraejemplo' }, fig: 3 }],
        ['El dos, el único primo par, suele ser la clave.', { luz: [1] }],
      ], 'El contraejemplo debe cumplir la condición: si no, no cuenta.'),
      xpHaz('hoja', 'Afirmación: «Todo número que termina en 4 es múltiplo de 4». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['24'], ['44'], ['14'], ['40']], pista: 'Debe terminar en 4 y no dividirse exacto entre 4.' }, '14 termina en 4 y $14 \\div 4 = 3.5$.')],
    cierre: 'Un contraejemplo cumple la condición y falla la conclusión; búscalo en negativos, el cero y el 2.',
  });

  xpAmplia('icf-ma-argumenta-3', {
    conecta: 'icf-ma-ecuaciones-3',
    desde: [
      ['Desde cero: pregunta y datos',
        xpMira('dibujo', 'Todo problema tiene una **pregunta** (lo que se quiere saber) y unos **datos** (lo que ya se sabe).', { dib: cuadernos, v: { e: 0, a: 0, c: 0, t: 0, p: 0 }, alto: 212 }, [
          ['En «Sistemas» viste que con dos cosas desconocidas hacen falta dos pistas.', { e: 1 }],
          ['La pregunta es lo que se quiere saber.', { a: 1 }],
          ['Los datos son lo que ya se sabe.', { c: 1 }],
          ['Con cuántos cuadernos no basta: falta el precio.', { t: 1 }],
          ['Con los dos datos sale una sola respuesta: doce mil.', { p: 1 }],
        ], 'La información alcanza cuando deja una sola respuesta.'),
        xpHaz('hoja', 'Se quiere el alto de una caja cuyo volumen es 60. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El color de la caja'], ['El área de la base'], ['El peso de la caja']], pista: 'El volumen es el área de la base por el alto.' }, 'Con el área de la base: alto = 60 ÷ base.')],
    ],
    despues: [
      ['Más difícil: el dato escondido',
        xpMira('dibujo', 'A veces el dato no aparece escrito, pero **se puede sacar** de otros. ¿Cuál fue la cuarta nota de Ana?', { dib: notas, v: { a: 0, t: 0, k: 0, f: 0, e: 0 }, alto: 256 }, [
          ['Parece que falta la cuarta nota.', { a: 1 }],
          ['Pero el promedio esconde el total de puntos.', { t: 1 }, '$3.5 \\cdot 4 = 14$'],
          ['Las tres notas conocidas suman diez.', { k: 1 }, '$3 + 4 + 3 = 10$'],
          ['La que falta es cuatro: la información sí alcanza.', { f: 1 }],
          ['Antes de decir «falta un dato», mira si se puede calcular.', { e: 1 }],
        ], 'Un promedio por la cantidad de datos da el total.'),
        xpHaz('hoja', 'Un bus salió a las 7:10 y llegó a las 9:40, siempre a 60 km/h. Subraya lo que **sí** se puede saber.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La distancia recorrida'], ['El número de pasajeros'], ['El precio del pasaje']], pista: 'Del reloj sale el tiempo; con la velocidad, ¿qué más sale?' }, 'Viajó 2.5 h: $2.5 \\cdot 60 = 150$ km.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En grado 11 hay 120 estudiantes y el 30 % de **todo** el colegio usa bus. ¿Qué dato falta para saber cuántos de 11 usan bus?', { letras: ['A', 'B', 'C', 'D'], paras: [['El total de estudiantes del colegio.'], ['El porcentaje de los de 11 que usa bus.'], ['Cuántos buses tiene el colegio.'], ['Ninguno: son 36.']],
        figura: { alto: 178, alt: 'Los grados del colegio de sexto a once; once tiene 120 estudiantes. Arriba: el 30 % de todo el colegio usa bus. El total del colegio no se sabe.', dib: colegioExamen } }, [
        ['Primero, qué se pregunta: los de once que usan bus.', {}],
        ['El 30 % es de todo el colegio, no de once.', { fig: 1 }],
        ['Esta aplica ese 30 % a once: supone lo que no se sabe.', { luz: [3], nota: { 3: 'supone' }, fig: 2 }],
        ['Con el total del colegio solo se sabe cuántos usan bus en todo.', { luz: [0], nota: { 0: 'no basta' }, fig: 1 }],
        ['Los buses no dicen quién los usa.', { luz: [2], nota: { 2: 'sobra' } }],
        ['El porcentaje propio de once sí da una sola respuesta.', { luz: [1], nota: { 1: 'falta este' }, fig: 3 }],
      ], 'El dato que falta es el que deja una sola respuesta a lo que se pregunta.'),
      xpHaz('hoja', 'Se quiere el área de un terreno triangular y se sabe que su base mide 40 m. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El perímetro del terreno.'], ['La altura sobre esa base.'], ['El precio del metro cuadrado.'], ['Ninguno: el área es 20 m².']],
        figura: { alto: 150, alt: 'Un terreno triangular con la base marcada: 40 m.', dib: terrenoExamen }, pista: 'El área de un triángulo es base por altura entre dos.' }, 'Con la altura h: área $= 40 \\cdot h \\div 2$.')],
    cierre: 'Lee la pregunta, saca lo que se puede calcular y pide solo el dato que deja una respuesta.',
  });
}
;
//#archivo js/explora-icf-ma-9.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Columnas de saldo: s es simple, c compuesto (años mostrados n).
  const cols = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 4; i++) { const a = 200 * (1 + 0.5 * i) / 12, b = 200 * 1.5 ** i / 12, x = 34 + i * 60; h += K.f(v.n - i + 1, K.r(x, 150 - a, 20, a, 'fa', 2) + K.f(v.c, K.r(x + 23, 150 - b, 20, b, 'fg', 2)) + K.t(x + 20, 166, i, 's tm')); } return h + K.t(170, 20, v.t, 'ta'); };
  // Barra de precio: q es el porcentaje que queda.
  const barra = (v, K) => K.r(50, 60, 240, 46, 'fc', 3) + K.r(50, 60, v.q * 2.4, 46, 'fa', 3) + K.t(50 + v.q * 1.2, 89, `${Math.round(v.q)} %`, 'b') + K.t(170, 30, v.t, 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Interés simple: sobre el capital (la columna va cortada) se apila cada mes el mismo bloque de 6.
  const bloques = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '200 mil al 3 % mensual') + K.l(20, 190, 322, 190, 'lm'));
    for (let m = 0; m <= 3; m++) {
      const x = 36 + 76 * m;
      let c = K.r(x, 130, 46, 60, 'fa', 3) + K.pl([[x - 3, 165], [x + 12, 157], [x + 30, 165], [x + 49, 157]], 'lm gr') + K.t(x + 23, 182, '200', 's') +
        K.t(x + 23, 207, m ? `mes ${m}` : 'hoy', 's tm') + K.t(x + 23, 123 - 22 * m, 200 + 6 * m, 'b');
      for (let k = 0; k < m; k++) c += K.r(x, 108 - 22 * k, 46, 21, 'fg', 3) + K.t(x + 23, 123 - 22 * k, '+6', 's');
      h += K.f(m ? lim(v.n - m + 1) : v.a, c);
    }
    return h + K.f(v.i, `<g class="xv-flota">${VV.chip(148, 42, 'interés de un mes: 6 mil', 'fg')}</g>`);
  };
  // La tasa y el tiempo en el mismo periodo: se cuentan casillas de un mes.
  const meses = (v, K) => {
    const X = i => 16 + 22 * i;
    const fila2 = (y, rot, n, tono, cifra, total, cls) => {
      let s = K.t(16, y - 8, rot, 's tm', 'start');
      for (let i = 0; i < 12; i++) s += K.r(X(i), y, 20, 22, 'fc', 3) + K.f(lim(n - i), K.r(X(i), y, 20, 22, tono, 3) + K.t(X(i) + 10, y + 15, cifra, 's'));
      return s + K.f(lim(n), K.t(309, y + 17, total, `b ${cls}`));
    };
    let h = K.f(lim(v.n1), fila2(28, '2 % mensual, por 6 meses', v.n1, 'fa', '2', `${2 * Math.round(v.n1)} %`, 'ta'));
    h += K.f(lim(v.n2), fila2(82, '2 % mensual, por 1 año', v.n2, 'fg', '2', `${2 * Math.round(v.n2)} %`, 'tg'));
    h += K.f(v.n3, fila2(142, '12 % anual, por 1 mes', v.n3, 'ff', '1', '1 %', 'tf') + K.r(15, 141, 264, 24, 'fn d', 4));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.c - i), K.t(X(i) + 10, 118, i + 1, 's tg'));
    return h + K.f(v.x, K.pl([[13, 79], [39, 79], [39, 107], [13, 107], [13, 79]], 'lf gr') + K.t(170, 188, '2 % · 1 para un año: ¡mal!', 'tf'));
  };
  // IVA: ir es multiplicar por 1.19; volver, dividir. Quitar el 19 % del total no regresa.
  const iva = (v, K) => {
    let h = K.f(v.a, K.r(30, 46, 240, 30, 'fa', 3) + K.t(150, 66, '300 sin IVA', 's'));
    h += K.f(v.b, K.r(270, 46, 45.6, 30, 'fg', 3) + K.t(293, 66, '57', 's'));
    h += K.f(v.c, K.l(30, 36, 315.6, 36, 'lm') + K.l(30, 31, 30, 41, 'lm') + K.l(315.6, 31, 315.6, 41, 'lm') + K.t(172, 26, 'con IVA: 357', 'b'));
    h += K.f(v.d, VV.flecha(70, 108, 270, 108, 'lg gr', { fluye: true }) + K.t(170, 100, '· 1.19', 'tg') + VV.flecha(270, 136, 70, 136, 'la gr', { fluye: true }) + K.t(170, 128, '÷ 1.19', 'ta'));
    const queda = 357 - 67.83 * v.e;
    return h + K.f(lim(v.e * 3), K.l(270, 158, 270, 194, 'lm d') + K.t(284, 156, '300', 's tm', 'start') + K.r(30, 162, 0.8 * queda, 28, 'ff', 3) +
      K.t(145, 181, '357 − 19 % = 289.17', 's') + K.t(170, 214, 'no vuelve a 300: faltan 10.83', 's tf'));
  };
  // Una deuda de 300: la cuota se parte en interés y abono; solo el abono la achica. Todo a la misma escala.
  const cuota = (v, K) => {
    const deuda = 300 - 50 * v.q;
    let h = K.t(30, 20, 'deuda', 's tm', 'start') + K.f(v.a, K.r(30, 28, 0.9 * deuda, 30, 'fa', 3) + K.t(30 + 0.45 * deuda, 48, `${Math.round(deuda)} mil`, 's'));
    h += K.f(v.q, K.r(30 + 0.9 * deuda, 28, 0.9 * (300 - deuda), 30, 'fg d', 2));
    h += K.f(v.b, K.t(30, 82, 'cuota', 's tm', 'start') + K.r(30, 90, 8.1 * v.b, 24, 'ff', 1) + K.t(30, 133, 'interés 9', 's tf', 'start'));
    h += K.f(v.c, K.r(39, 90, 45 * v.c, 24, 'fg', 2) + K.t(116, 133, 'abono 50', 's tg', 'start') + K.t(180, 108, 'cuota: 9 + 50 = 59', '', 'start'));
    h += K.f(v.q, VV.flecha(88, 88, 270, 62, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(30, 156, 'solo los intereses, ampliados', 's tm', 'start') + K.t(78, 181, 'mes 1', 's', 'end') + K.r(88, 168, 126, 18, 'ff', 3) + K.t(222, 182, '9 mil', 's tf', 'start') +
      K.t(78, 207, 'mes 2', 's', 'end') + K.r(88, 194, 105, 18, 'ff', 3) + K.t(201, 208, '7.5 mil', 's tf', 'start'));
  };

  xpLec('icf-ma-finanzas-1', [
    ['Simple: suma lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: con interés **simple** cada periodo **suma lo mismo**.', { dib: bloques, v: { a: 0, i: 0, n: 0 }, alto: 212 }, [
        ['Se prestan 200 mil al 3 % mensual simple.', { a: 1 }],
        ['El interés de un mes son seis mil.', { i: 1 }, '$0.03 \\cdot 200 = 6$'],
        ['Al primer mes se deben 206 mil.', { n: 1 }],
        ['Al segundo se suman otros seis.', { n: 2 }],
        ['Y al tercero, los mismos seis.', { n: 3 }, '$200 + 3 \\cdot 6 = 218$'],
      ], 'Capital por tasa por tiempo: siempre lo mismo.'),
      xpHaz('fichas', 'Se prestan 150 mil al 6 % mensual simple. Pon el interés de un mes y el de cinco.', { slots: fila('un mes', 'cinco meses'), fichas: ['9', '45', '6', '30', '180'], meta: ['9', '45'], alto: 96, pista: 'Saca el 6 % de 150 y repítelo.' }, '$0.06 \\cdot 150 = 9$ y $5 \\cdot 9 = 45$.')],
    ['Compuesto: multiplica',
      xpMira('dibujo', 'Segunda idea: con interés **compuesto** cada periodo **multiplica** lo que hay.', { dib: cols, v: { n: 0, c: 0, t: '200 mil al 50 %' }, alto: 176 }, [
        ['Hoy hay 200 mil en los dos ahorros.', { n: 0, c: 1 }],
        ['Al año 1 dan lo mismo: 300 mil.', { n: 1 }, '$200 \\cdot 1.5 = 300$'],
        ['Al año 2 el compuesto ya va adelante.', { n: 2 }, '$300 \\cdot 1.5 = 450$'],
        ['El simple suma cien; el otro gana sobre lo ganado.', { n: 3 }],
        ['Cada año la distancia es mayor.', { n: 4, t: 'simple y compuesto' }],
      ], 'El interés también gana interés.'),
      xpHaz('fichas', 'Se ponen 1 000 al 10 % anual compuesto. Pon el saldo de los años 1 y 2.', { slots: fila('año 1', 'año 2'), fichas: ['1 100', '1 210', '1 200', '1 010', '1 300'], meta: ['1 100', '1 210'], alto: 96, pista: 'El segundo año se saca el 10 % de lo que ya había.' }, '$1\\,000 \\cdot 1.1 \\cdot 1.1 = 1\\,210$.')],
    ['El mismo periodo',
      xpMira('dibujo', 'Tercera idea: la **tasa** y el **tiempo** deben hablar del mismo periodo.', { dib: meses, v: { n1: 0, n2: 0, n3: 0, x: 0, c: 0 }, alto: 198 }, [
        ['Mes con mes: son seis veces.', { n1: 6 }],
        ['Un año son doce meses: doce veces.', { n2: 12 }],
        ['Con interés simple, un mes es la doceava parte.', { n3: 1 }],
        ['Usar un uno cuando son meses es el error típico.', { x: 1 }],
        ['Primero se cuentan los periodos.', { c: 12 }],
      ], 'Cuenta cuántos periodos de la tasa caben en el tiempo.'),
      xpHaz('hoja', '5 % trimestral simple durante un año. Subraya el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['5 %'], ['60 %'], ['20 %']], pista: '¿Cuántos trimestres tiene un año?' }, '$4 \\cdot 5 = 20$ %.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'A: 100 mil al 12 % anual simple. B: 100 mil al 11 % anual compuesto. Subraya quién tiene más a los **2 años**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A'], ['B'], ['Igual']], pista: 'Calcula los dos saldos del año 2.' }, 'A tiene 124; B, $100 \\cdot 1.11^2 = 123.21$.')],
  ], 'Sumar lo mismo, multiplicar por lo mismo y cuidar el periodo.');

  xpLec('icf-ma-finanzas-2', [
    ['El IVA',
      xpMira('dibujo', 'Empecemos por la idea: con IVA del 19 % se multiplica por 1.19; para **volver** se **divide**.', { dib: iva, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
        ['Sin IVA cuesta 300 mil.', { a: 1 }],
        ['El IVA son 57 mil.', { b: 1 }, '$0.19 \\cdot 300 = 57$'],
        ['Con IVA se pagan 357 mil.', { c: 1 }, '$300 \\cdot 1.19 = 357$'],
        ['Para volver, se divide entre 1.19.', { d: 1 }, '$357 \\div 1.19 = 300$'],
        ['Quitar el 19 % de 357 no devuelve a 300.', { e: 1 }],
      ], 'Ir: por 1.19. Volver: entre 1.19.'),
      xpHaz('fichas', 'Con un impuesto del 10 % se pagan 550 mil. Pon el precio sin impuesto y el impuesto.', { slots: fila('sin impuesto', 'impuesto'), fichas: ['500', '50', '495', '55', '540'], meta: ['500', '50'], alto: 96, pista: 'Divide entre 1.1.' }, '$550 \\div 1.1 = 500$: el impuesto son 50.')],
    ['Descuento sobre descuento',
      xpMira('dibujo', 'Segunda idea: el segundo descuento se hace sobre **lo que quedó**.', { dib: barra, v: { q: 100, t: 'precio completo' }, alto: 130 }, [
        ['El precio completo es el 100 %.', {}],
        ['Con 50 % queda la mitad.', { q: 50, t: '50 % menos' }],
        ['Otro 20 % se saca de esa mitad.', { q: 40, t: 'y 20 % de lo que quedó' }, '$0.5 \\cdot 0.8 = 0.4$'],
        ['Queda el 40 %: un descuento del 60 %.', { t: 'descuento total: 60 %' }],
        ['No es el 70 %: los porcentajes no se suman.', {}],
      ], 'Se multiplican las partes que quedan.'),
      xpHaz('fichas', '10 % de descuento y después otro 10 %. Pon el porcentaje que queda y el descuento total.', { slots: fila('queda', 'descuento'), fichas: ['81', '19', '80', '20', '90'], meta: ['81', '19'], alto: 96, pista: 'Multiplica 0.9 por 0.9.' }, '$0.9 \\cdot 0.9 = 0.81$: descuento del 19 %.')],
    ['La cuota',
      xpMira('dibujo', 'Tercera idea: cada cuota paga **interés** y **abona** a la deuda.', { dib: cuota, v: { a: 0, b: 0, c: 0, q: 0, e: 0 }, alto: 220 }, [
        ['Se deben 300 mil al 3 % mensual.', { a: 1 }],
        ['El interés del mes son nueve mil.', { b: 1 }, '$0.03 \\cdot 300 = 9$'],
        ['Además se abonan cincuenta a la deuda.', { c: 1 }, '$9 + 50 = 59$'],
        ['Solo el abono baja la deuda.', { q: 1 }, '$300 - 50 = 250$'],
        ['El mes siguiente el interés será menor.', { e: 1 }, '$0.03 \\cdot 250 = 7.5$'],
      ], 'Interés de lo que se debe, más lo que se abona.'),
      xpHaz('hoja', 'Se deben 400 mil y se paga una cuota de 60, de los cuales 12 son interés. Subraya lo que queda debiendo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['340 mil'], ['352 mil'], ['388 mil']], pista: 'Separa el interés del abono.' }, 'Se abonan 48: $400 - 48 = 352$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una moto vale 4 000 mil. Subraya la forma de pago en que se **paga menos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 cuotas de 350'], ['5 % de descuento de contado'], ['1 000 ya y 10 cuotas de 290']], pista: 'Halla el total de cada una.' }, '4 200, 3 800 y 3 900: gana la de contado.')],
  ], 'Dividir para volver, multiplicar lo que queda y separar el interés.');
}
;
//#archivo js/explora-icf-ma-9-pasos.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es el capital,
// la tasa y un multiplicador hasta las tablas de saldo y los pasos con error que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Capital (barra larga), interés i (pedazo que se suma) y el total s.
  const plata = (v, K) => K.r(40, 60, 240, 40, 'fa', 3) + K.t(160, 86, 'capital', 'b') +
    K.f(v.i, K.r(284, 60, 24, 40, 'fg', 3) + K.t(296, 50, 'interés', 's tg')) +
    K.f(v.s, K.cota(40, 118, 308, 118, 'capital + interés')) + K.t(170, 30, v.t || '', 'ta');
  // Precio: el 100 % es la barra punteada; q es el porcentaje que se paga (más de 100 si hay impuesto).
  const precio = (v, K) => {
    const q = v.q, w = Math.min(q, 100) * 2.2;
    return K.r(30, 60, 220, 40, 'fn', 3) + K.r(30, 60, w, 40, 'fa', 3) + K.f(q > 100.5 ? 1 : 0, K.r(252, 60, (q - 100) * 2.2, 40, 'fg', 3)) +
      K.t(30 + w / 2, 86, `${Math.round(q)} %`, 'b') + K.t(170, 132, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Descuento e IVA en los dos órdenes: las barras recorren cada paso y terminan en el mismo sitio.
  const orden = (v, K) => {
    const valor = (t, medio) => (t <= 1 ? 1000 + (medio - 1000) * t : medio + (1071 - medio) * (t - 1));
    const num = x => (x >= 1000 ? `1 ${String(x - 1000).padStart(3, '0')}` : String(x));
    const fila2 = (y, rot, t, medio, tono) => {
      const x = valor(t, medio);
      return K.f(lim(t * 4), K.t(40, y - 7, rot, 's tm', 'start') + K.r(40, y, 0.2 * x, 22, tono, 3) + K.t(46 + 0.2 * x, y + 17, num(Math.round(x)), 'b', 'start'));
    };
    let h = fila2(28, v.a > 1.2 ? 'con IVA: 1 190; después, − 10 %' : 'primero IVA, después descuento', v.a, 1190, 'fa') +
      fila2(78, v.b > 1.2 ? 'con descuento: 900; después, + 19 %' : 'primero descuento, después IVA', v.b, 900, 'fg');
    h += K.f(v.k, K.l(254.2, 24, 254.2, 108, 'lo d') + K.t(254, 123, 'iguales', 's to'));
    h += K.f(v.w, K.t(40, 135, '− 10 % + 19 % = + 9 %: ¡mal!', 's tf', 'start') + K.r(40, 142, 200 + 18 * v.w, 22, 'ff', 3) + K.t(46 + 200 + 18 * v.w, 159, num(Math.round(1000 + 90 * v.w)), 'b tf', 'start'));
    return h + K.f(v.r, K.t(170, 192, 'sube 19 % y baja 10 %', 'b ta') + K.t(170, 213, 'en total, un 7.1 % más que el precio', 's'));
  };
  // Cuánto tarda en duplicarse: recta (simple) contra curva (compuesto), a escala desde ×1.
  const duplica = (v, K) => {
    const E = VV.ejes(46, 190, 262, 150, { xmax: 10, ymin: 1, ymax: 2.4, xp: 2, xl: 'años' }), P = (t, y) => [E.px(t), E.py(y)];
    const s = v.s, c = v.c, comp = t => Math.pow(1.1, t), pts = [];
    for (let t = 0; t < c; t += 0.25) pts.push(P(t, comp(t)));
    pts.push(P(c, comp(c)));
    let h = E.h + K.t(40, E.py(1) + 4, '×1', 's tm', 'end') + K.t(40, E.py(2) + 4, '×2', 's tm', 'end') + K.l(...P(0, 2), ...P(10, 2), 'lm d') + K.t(52, E.py(2) - 7, 'el doble', 's tm', 'start');
    h += K.f(lim(s * 3), K.l(...P(0, 1), ...P(s, 1 + 0.1 * s), 'la gr') + K.t(E.px(5) + 10, E.py(1.5) + 17, 'simple', 's ta', 'start'));
    h += K.f(lim(s) * (1 - lim(s - 1)), K.l(...P(1, 1), ...P(1, 1.1), 'lg gr') + K.t(E.px(1) - 2, E.py(1.1) - 9, '+0.1', 's tg', 'end'));
    h += K.f(lim(s - 9), VV.punto(...P(10, 2), 'fA', 5) + K.t(332, E.py(2) - 15, '10 años', 's ta', 'end'));
    h += K.f(lim(c), VV.curva(pts, 'lg gr') + K.t(60, 40, 'compuesto: × 1.1 cada año', 's tg', 'start'));
    if (c > 6.5) {
      const dos = c >= 7.5;
      h += VV.punto(...P(c, comp(c)), 'fG', 5) + K.t(E.px(c) - 8, E.py(comp(c)) - 12, dos ? '8 años' : `×${comp(c).toFixed(2)}`, 's tg', 'end');
    }
    return h + K.f(v.e, K.l(...P(8, 1.8), ...P(8, comp(8)), 'lf gr') + K.t(252, 173, 'interés sobre interés', 's tf', 'end'));
  };

  xpAmplia('icf-ma-finanzas-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: capital, interés y tasa',
        xpMira('dibujo', 'Antes de las fórmulas: el **interés** es lo que se paga por usar plata ajena, y es un **porcentaje** de esa plata.', { dib: plata, v: { i: 0, s: 0, t: '' }, alto: 150 }, [
          ['En «Porcentajes y cambios» viste que el 10 % es la décima parte.', {}],
          ['El capital es la plata que se presta o se ahorra.', { t: 'capital: 200 mil' }],
          ['El interés es lo que se paga por usar esa plata.', { i: 1, t: 'interés' }],
          ['La tasa dice qué porcentaje del capital es el interés.', { t: 'tasa: 10 % al año' }],
          ['El 10 % de 200 mil son 20 mil en un año.', { t: '10 % de 200 = 20' }, '$0.10 \\cdot 200 = 20$'],
          ['Al final se devuelve el capital más el interés.', { s: 1, t: '200 + 20 = 220 mil' }],
        ], 'Interés = tasa por capital; al final se paga capital más interés.'),
        xpHaz('fichas', 'Se ahorran 300 mil al 5 % anual. Pon el interés de un año y lo que hay al final de ese año.', { slots: fila('interés', 'al final'), fichas: ['15', '315', '5', '305', '350'], meta: ['15', '315'], alto: 96, pista: 'El 1 % de 300 es 3; el 5 % son cinco veces eso.' }, '$0.05 \\cdot 300 = 15$ y $300 + 15 = 315$.')],
    ],
    despues: [
      ['Más difícil: ¿cuándo se duplica?',
        xpMira('dibujo', 'Una pregunta típica: cuánto tarda la plata en **duplicarse**, con simple y con compuesto, al 10 % anual.', { dib: duplica, v: { s: 0, c: 0, e: 0 }, alto: 228 }, [
        ['Al 10 % simple, cada año suma la décima parte del inicio.', { s: 1 }],
        ['Para sumar otro capital completo hacen falta diez años.', { s: 10 }, '$10 \\cdot 10\\,\\% = 100\\,\\%$'],
        ['En compuesto, se multiplica por 1.1 año tras año.', { c: 7 }, '$1.1^7 \\approx 1.95$'],
        ['En el año ocho ya pasa del doble.', { c: 8 }, '$1.1^8 \\approx 2.14$'],
        ['El compuesto llega antes porque el interés también gana interés.', { e: 1 }],
      ], 'El compuesto se duplica antes: el interés gana interés.'),
        xpHaz('fichas', 'Al 15 % anual, pon el primer año en que el capital se duplica con interés simple y con compuesto.', { slots: fila('simple', 'compuesto'), fichas: ['7', '5', '6', '4', '15'], meta: ['7', '5'], alto: 96, pista: 'En simple cuenta cuántos 15 % hacen 100 %; en compuesto multiplica por 1.15 hasta pasar de 2.' }, 'Simple: 7 años (105 %). Compuesto: $1.15^5 \\approx 2.01$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se ahorran 100 mil al 10 % anual **compuesto**. ¿Qué tabla muestra el saldo, en miles, en los años 0, 1, 2 y 3?', { letras: ['A', 'B', 'C', 'D'], paras: [['100, 110, 121, 133.1'], ['100, 110, 120, 130'], ['110, 121, 133.1, 146.41'], ['0, 10, 21, 33.1']] }, [
        ['Mira primero el punto de partida: en el año cero hay cien.', {}],
        ['Esta empieza en 110: tiene la forma buena y el arranque malo.', { luz: [2], nota: { 2: 'arranque malo' } }],
        ['Esta muestra solo el interés ganado, no el saldo.', { luz: [3], nota: { 3: 'solo interés' } }],
        ['Esta sube siempre diez: es interés simple.', { luz: [1], nota: { 1: 'simple' } }],
        ['Esta multiplica por 1.1 desde cien: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$121 \\cdot 1.1 = 133.1$'],
      ], 'Revisa el punto de partida y si cada paso suma o multiplica.'),
      xpHaz('hoja', 'Una deuda de 50 mil crece al 20 % mensual compuesto. Subraya la tabla de los meses 0, 1, 2 y 3, en miles.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['50, 60, 70, 80'], ['60, 72, 86.4, 103.68'], ['50, 60, 72, 86.4'], ['0, 10, 22, 36.4']], pista: 'Revisa el mes 0 y si cada paso suma lo mismo o multiplica por lo mismo.' }, '$50 \\cdot 1.2 = 60$, $60 \\cdot 1.2 = 72$ y $72 \\cdot 1.2 = 86.4$.')],
    cierre: 'El interés es un porcentaje del dinero: simple suma lo mismo, compuesto multiplica; revisa siempre el arranque.',
  });

  xpAmplia('icf-ma-finanzas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: el multiplicador',
        xpMira('dibujo', 'Un descuento quita un pedazo del precio y un impuesto lo agrega. Todo se resume en un **multiplicador**.', { dib: precio, v: { q: 100, t: '' }, alto: 145 }, [
          ['En la lección anterior viste que el interés es un porcentaje que se suma.', {}],
          ['El precio completo es el cien por ciento.', { t: 'precio completo' }],
          ['Un descuento del 30 % quita un pedazo: queda el 70 %.', { q: 70, t: 'descuento del 30 %' }, '$1 - 0.30 = 0.70$'],
          ['Por eso lo que se paga es el precio por 0.7.', { t: 'se multiplica por 0.7' }],
          ['Un impuesto del 19 % agrega un pedazo: queda el 119 %.', { q: 119, t: 'impuesto del 19 %' }],
          ['Ese precio es el de antes por 1.19.', { t: 'se multiplica por 1.19' }, '$1 + 0.19 = 1.19$'],
        ], 'Descuento: 1 menos el porcentaje. Aumento: 1 más el porcentaje.'),
        xpHaz('fichas', 'Pon el multiplicador de un descuento del 15 % y el de un aumento del 8 %.', { slots: fila('descuento', 'aumento'), fichas: ['0.85', '1.08', '0.15', '1.8', '0.92'], meta: ['0.85', '1.08'], alto: 96, pista: 'Al 1 réstale o súmale el porcentaje escrito como decimal.' }, '$1 - 0.15 = 0.85$ y $1 + 0.08 = 1.08$.')],
    ],
    despues: [
      ['Más difícil: descuento e IVA juntos',
        xpMira('dibujo', 'Un televisor de 1 000 mil tiene 10 % de descuento y paga IVA del 19 %. ¿Importa el orden?', { dib: orden, v: { a: 0, b: 0, k: 0, w: 0, r: 0 }, alto: 220 }, [
          ['Con el IVA primero son 1 190; con el descuento después, 1 071.', { a: 2 }, '$1\\,000 \\cdot 1.19 \\cdot 0.9$'],
          ['Con el descuento primero son 900; con el IVA después, 1 071.', { b: 2 }, '$1\\,000 \\cdot 0.9 \\cdot 1.19$'],
          ['Da lo mismo: son multiplicaciones y el orden no importa.', { k: 1 }],
          ['Trampa: restar 10 y sumar 19 como si fuera un 9 % más.', { w: 1 }, '$1\\,000 \\cdot 1.09 = 1\\,090$'],
          ['El cambio real es por 1.071: un 7.1 % más.', { r: 1 }, '$1.19 \\cdot 0.9 = 1.071$'],
        ], 'Los porcentajes seguidos se multiplican, no se suman.'),
        xpHaz('fichas', 'Unos tenis de 200 mil tienen 25 % de descuento y luego IVA del 19 %. Pon el precio con descuento y el precio final.', { slots: fila('con descuento', 'final'), fichas: ['150', '178.5', '188', '169', '238'], meta: ['150', '178.5'], alto: 96, pista: 'Multiplica por 0.75 y después por 1.19.' }, '$200 \\cdot 0.75 = 150$ y $150 \\cdot 1.19 = 178.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un celular cuesta 595 mil **con** IVA del 19 %. Para hallar el precio sin IVA, Laura hizo estos pasos. ¿En cuál está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['Paso 1: el IVA es del 19 %.'], ['Paso 2: el 19 % de 595 es 113.05.'], ['Paso 3: 595 − 113.05 = 481.95.'], ['Paso 4: sin IVA cuesta 481.95.']] }, [
        ['Haz tu cuenta primero: sin IVA es 595 entre 1.19.', {}, '$595 \\div 1.19 = 500$'],
        ['El primer paso es cierto: el IVA es del 19 %.', { luz: [0], nota: { 0: 'bien' } }],
        ['Aquí saca el 19 % de 595, que ya trae IVA: la base está mal.', { luz: [1], nota: { 1: 'error' } }],
        ['Los pasos tres y cuatro hacen bien su cuenta, pero arrastran el error.', { luz: [2, 3], nota: { 2: 'arrastra', 3: 'arrastra' } }],
        ['El error está donde nace, no donde se nota.', { luz: [1] }],
      ], 'Busca el primer paso que falla: los siguientes solo lo arrastran.'),
      xpHaz('hoja', 'Se deben 500 mil al 2 % mensual y se paga una cuota de 80 mil. Subraya el paso **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Interés del mes: 2 % de 500 = 10.'], ['Abono a la deuda: 80 − 10 = 70.'], ['Deuda nueva: 500 − 80 = 420.'], ['El mes siguiente el interés será menor.']], pista: 'Solo el abono baja la deuda; el interés no.' }, 'La deuda nueva es $500 - 70 = 430$.')],
    cierre: 'Cada porcentaje es un multiplicador; para quitar el IVA se divide, y solo el abono baja la deuda.',
  });
}
;
//#archivo js/explora-icf-ma-10.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Parábola y = −(x − 2)(x − 10)/4 con eje e y vértice v; c enciende los ceros.
  const para = (v, K) => { const X = x => 30 + x * 23, Y = y => 140 - y * 26; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => -(x - 2) * (x - 10) / 4, X, Y, 2, 10) + K.f(v.c, K.c(X(2), 140, 5, 'fF') + K.c(X(10), 140, 5, 'fF') + K.t(X(2), 158, 2, 's') + K.t(X(10), 158, 10, 's')) + K.f(v.e, K.l(X(6), 20, X(6), 140, 'lg d') + K.t(X(6), 158, 6, 's')) + K.f(v.v, K.c(X(6), Y(4), 6, 'fg') + K.t(X(6) + 14, Y(4) - 6, '4', 's', 'start')); };
  // Barras que multiplican por k.
  const expo = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 5; i++) { const q = v.k > 1 ? 4 * v.k ** i : 128 * v.k ** i; h += K.f(v.n - i + 1, K.r(34 + i * 48, 150 - Math.min(132, q), 34, Math.min(132, q), 'fa', 2) + K.t(51 + i * 48, 166, i, 's tm')); } return h + K.t(170, 16, v.t, 'ta'); };
  // Onda con media m y amplitud a; q enciende el periodo.
  const onda = (v, K) => { const X = x => 24 + x * 24, Y = y => 140 - y * 10; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => 6 + 4 * Math.sin(x * Math.PI / 3), X, Y, 0, 12) + K.f(v.m, K.l(24, Y(6), 320, Y(6), 'lg d') + K.t(330, Y(6) + 4, 6, 's tg')) + K.f(v.a, K.l(X(1.5), Y(6), X(1.5), Y(10), 'lo gr') + K.t(X(1.5) + 8, Y(8) + 4, 4, 's', 'start')) + K.f(v.q, K.l(X(1.5), 24, X(7.5), 24, 'la') + K.t(X(4.5), 18, 'periodo 6', 's ta')) + K.t(170, 162, v.t, 's tm'); };
  // Máquina: entra x, sale y.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r, 'b') + K.l(40, 70, 112, 70, 'gr') + K.l(228, 70, 300, 70, 'gr') + K.t(70, 60, Math.round(v.x), 'b') + K.f(v.s, K.t(268, 60, Math.round(v.y), 'b')) + K.t(170, 130, v.t, 'ta');
  const c01 = x => Math.max(0, Math.min(1, x));
  // y = x² − 7x + 12: un punto baja por la curva hasta donde la altura es cero.
  const ceros = (v, K) => {
    const X = x => 40 + (x - 1) * 54, Y = y => 134 - y * 14, f = x => x * x - 7 * x + 12, x = v.x;
    let h = K.t(170, 20, 'y = x² − 7x + 12', 'b') + K.f(v.f, K.t(170, 44, '= (x − 3)(x − 4)', 'b tg'));
    h += K.l(24, 134, 316, 134, 'lm') + K.f(v.a, K.l(24, 134, 316, 134, 'lg gr') + K.t(318, 154, 'altura 0', 's tg', 'end'));
    [1, 2, 3, 4, 5].forEach(i => { h += K.t(X(i), 154, i, (i === 3 && v.p > 0.5) || (i === 4 && v.c > 0.5) ? 'b tg' : 's tm'); });
    h += curva(K, f, X, Y, 1.2, 5.8) + K.f(v.p, K.c(X(3), 134, 6, 'fF')) + K.f(v.c, K.c(X(4), 134, 6, 'fF'));
    h += K.l(X(x), 134, X(x), Y(f(x)), 'la gr') + VV.punto(X(x), Y(f(x)), 'fA', 5);
    h += K.f(c01(v.f * (1 - 2 * v.p)), K.t(170, 188, '3 · 4 = 12   y   3 + 4 = 7', 'ta'));
    const cero = q => (Math.abs(q) < 0.005 ? 'fg' : 'fc');
    h += K.f(c01(2 * v.p - 1), VV.chip(62, 182, `x − 3 = ${K.sig(x - 3)}`, cero(x - 3)) + VV.chip(174, 182, `x − 4 = ${K.sig(x - 4)}`, cero(x - 4)) + VV.chip(284, 182, `y = ${K.sig(f(x))}`, cero(f(x))));
    return h + K.f(v.s, K.t(170, 216, 'x − 3 = 0 cuando x = 3, no −3', 's tf'));
  };
  // El signo de x²: la parábola se voltea; después, el ingreso p(40 − p) con sus ceros y su máximo.
  const abre = (v, K) => {
    const a = v.a, antes = c01(1 - 2 * v.i), luego = c01(2 * v.i - 1);
    let h = '';
    h += K.f(antes, K.t(170, 22, `y = ${K.sig(Math.round(a * 10) / 10)}x²`, 'b') + K.l(34, 118, 306, 118, 'lm') +
      curva(K, x => a * x * x, x => 170 + x * 40, y => 118 - y * 9, -2, 2, a < 0 ? 'lg gr' : 'la gr') + K.c(170, 118, 6, 'fF') +
      VV.flecha(58, 118, 58, 118 - a * 30, a < 0 ? 'lg gr' : 'la gr', { fluye: true }) +
      K.f(Math.abs(a) / 1.5, VV.chip(170, a > 0 ? 144 : 92, a > 0 ? 'mínimo' : 'máximo', a > 0 ? 'fa' : 'fg')));
    const X = p => 40 + p * 6.5, Y = y => 180 - y * 0.31, I = p => p * (40 - p);
    let g = K.t(170, 22, 'p(40 − p) = 40p − p²', 'b') + K.l(28, 180, 316, 180, 'lm') + K.t(318, 198, 'p', 's tm', 'end');
    if (v.q > 0.02) g += curva(K, I, X, Y, 0, 40 * v.q, 'lg gr');
    g += K.t(X(0), 198, '0', 's tm') + K.f(v.c, K.c(X(0), 180, 6, 'fF') + K.c(X(40), 180, 6, 'fF') + K.t(X(40), 198, '40', 's') +
      K.l(X(20), Y(400), X(20), 180, 'la d') + K.t(X(20), 198, '20', 's ta') + K.t(170, 216, 'mitad de 0 y 40', 's tm'));
    g += K.f(v.m, K.l(X(v.p), 180, X(v.p), Y(I(v.p)), 'la gr') + VV.punto(X(v.p), Y(I(v.p)), 'fA', 5) + K.f(c01((v.p - 17) / 3), K.t(170, 41, 'máximo: 400', 's tg')));
    return h + K.f(luego, g);
  };
  // Escalera de potencias: el logaritmo cuenta los saltos.
  const escalones = (v, K) => {
    const B = { dos: ['1', '2', '4', '8', '16', '32'], diez: ['1', '10', '…', '1 000', '10 000'], gran: ['1', '10', '…', '…', '…', '10⁵', '10⁶'] }[v.b];
    const gap = B.length > 6 ? 46 : 56, X = i => 170 + (i - (B.length - 1) / 2) * gap, por = v.b === 'dos' ? '×2' : '×10', fin = Math.round(v.n + v.m);
    let h = K.t(170, 24, v.r, 'tm');
    B.forEach((s, i) => { h += K.r(X(i) - 21, 92, 42, 36, i === fin ? 'fg' : i < fin ? 'fa' : 'fc', 8) + K.t(X(i), 115, s, 's'); });
    for (let k = 0; k < B.length - 1; k++) {
      const f = c01(v.n + v.m - k), oro = k >= Math.round(v.n);
      h += K.f(f, `<path class="xl ${oro ? 'lg' : 'la'} gr" d="M${K.n(X(k))} 84 Q${K.n(X(k) + gap / 2)} 52 ${K.n(X(k + 1))} 84"/>` + K.t(X(k) + gap / 2, 56, por, oro ? 's tg' : 's ta'));
    }
    return h + K.f(c01(fin), K.t(170, 154, fin === 1 ? '1 salto' : `${fin} saltos`, 's tm')) + K.t(170, 188, v.t, 'b ta');
  };
  // Un punto que gira: su altura es el seno.
  const giro = (v, K) => {
    const cx = 96, cy = 112, R = 72, q = K.at(cx, cy, R, v.g), s = Math.sin(v.g * Math.PI / 180), y = cy - R * s;
    let h = K.arc(cx, cy, R, 0, 360, 'lm') + K.l(14, cy, 182, cy, 'lm') + K.l(cx, cy, q[0], q[1], 'la gr') + K.arc(cx, cy, 18, 0, v.g % 360, 'la');
    h += K.f(v.h, K.l(q[0], cy, q[0], q[1], 'lg gr') + K.l(q[0], q[1], 232, y, 'lg d')) + VV.punto(q[0], q[1], 'fA', 6) + K.t(cx, 210, `${Math.round(v.g)}°`, 'b ta');
    h += K.l(240, cy - R, 240, cy + R, 'lm') + K.t(256, cy - R + 4, '1', 's tm', 'start') + K.t(256, cy + 4, '0', 's tm', 'start') + K.t(256, cy + R + 4, '−1', 's tm', 'start');
    h += K.f(v.h, K.r(233, Math.min(cy, y), 14, Math.abs(cy - y), 'fg', 3) + K.t(292, 102, 'seno', 's tm') + K.t(292, 128, K.sig(Math.round(s * 100) / 100 || 0), 'b tg'));
    return h + K.f(v.r, K.l(190, cy - R, 250, cy - R, 'lf d') + K.l(190, cy + R, 250, cy + R, 'lf d') + K.t(292, 30, 'tope: 1', 's tf') + K.t(292, 206, 'fondo: −1', 's tf'));
  };
  // Máquina con límites: lo que puede entrar y lo que puede salir, sobre la recta.
  const entra = (v, K) => {
    const X = x => 40 + (x + 3) * 26;
    let h = K.t(170, 20, v.h, 'ta') + K.r(112, 38, 116, 56, 'fa', 10) + K.t(170, 72, v.r, 'b') + VV.chip(46, 66, v.e, v.m > 0.5 ? 'ff' : 'fc') +
      VV.flecha(88, 66, 108, 66, 'lm', { fluye: true });
    h += K.f(v.m, K.l(90, 40, 104, 54, 'lf gr') + K.l(104, 40, 90, 54, 'lf gr'));
    if (v.s) h += VV.flecha(232, 66, 262, 66, 'la', { fluye: true }) + VV.chip(290, 66, v.s, 'fg');
    h += K.l(26, 142, 332, 142, 'lm');
    for (let i = -3; i <= 8; i++) h += K.l(X(i), 138, X(i), 146, 'lm') + K.t(X(i), 166, K.sig(i), 's tm');
    h += K.f(v.l, K.l(X(v.lo), 142, 332, 142, 'la gr'));
    h += K.f(v.o, K.c(X(7), 142, 7, 'fop') + `<circle class="xl lf gr" cx="${X(7)}" cy="142" r="7"/>`) + K.f(v.c, K.c(X(v.lo), 142, 7, 'fA'));
    for (let i = 0; i <= 8; i++) h += K.f(c01(v.d * 9 - i), K.c(X(i), 142, 6, 'fA'));
    h += K.f(v.z, [0.5, -2].map(x => K.l(X(x) - 6, 120, X(x) + 6, 132, 'lf gr') + K.l(X(x) + 6, 120, X(x) - 6, 132, 'lf gr')).join(''));
    return h + K.t(170, 198, v.t, 'tg');
  };
  // y = 2x − 10 y sus dos cortes.
  const cortes = (v, K) => {
    const X = x => 70 + x * 30, Y = y => 70 - y * 10, p = v.p;
    let h = K.l(30, 70, 316, 70, 'lm') + K.l(70, 10, 70, 194, 'lm') + K.t(320, 62, 'x', 's tm') + K.t(58, 18, 'y', 's tm') + K.t(240, 150, 'y = 2x − 10', 'b ta');
    h += K.f(v.a, K.l(70, 10, 70, 194, 'lg gr') + K.c(X(0), Y(-10), 6, 'fg') + K.t(82, 178, '(0, −10)', 's tg', 'start'));
    h += K.f(v.b, K.l(30, 70, 316, 70, 'lf gr'));
    if (v.l > 0.02) h += K.l(X(0), Y(-10), X(8 * v.l), Y(16 * v.l - 10), 'la gr');
    h += K.f(v.b, VV.punto(X(p), Y(2 * p - 10), 'fF', 5)) + K.f(c01(p - 4), K.t(212, 58, '(5, 0)', 's tf', 'end'));
    return h + K.t(170, 216, v.t, 'ta');
  };

  // Trayectorias sobre la figura (spec 2026-12-03-ma-interactiva): un campo con suelo. Se arrastra el punto más alto del salto,
  // los pies de la curva y los instantes de una pelota.
  const arcoT = (K, f, X, Y, a, b, cls) => (b - a < 0.01 ? '' : K.pl(Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return [X(x), Y(f(x))]; }), cls));
  const suelo = (K, X, y, a, b, paso = 1) => { let s = K.l(16, y, 324, y, 'gr'); for (let x = a; x <= b; x += paso) s += K.l(X(x), y, X(x), y + 6, 'lm') + K.t(X(x), y + 20, String(x).replace('-', '−'), 's tm'); return s; };
  const salto = (v, K) => {
    const X = x => 30 + x * 30, Y = y => 150 - y * 24, f = x => 4 * (1 - ((x - v.x) / (v.x - 1)) ** 2), cae = 2 * v.x - 1;
    return suelo(K, X, 150, 0, 9) + K.l(X(7), 150, X(7), 124, 'lm') + K.p([[X(7), 124], [X(7) + 13, 129], [X(7), 134]], cae === 7 ? 'fo' : 'fG') + K.c(X(1), 150, 5, 'fA')
      + arcoT(K, f, X, Y, 1, v.x, 'la gr') + arcoT(K, f, X, Y, v.x, Math.min(cae, 9.6), 'la d') + K.l(X(v.x), 150, X(v.x), Y(4), 'lg d');
  };
  const pies = (v, K) => {
    const X = x => 185 + x * 22, Y = y => 56 - y * 3.4, f = x => (x - v.a) * (x - v.b);
    return suelo(K, X, 56, -7, 5) + arcoT(K, f, X, Y, v.a, v.b, 'la gr') + arcoT(K, f, X, Y, v.a - 0.8, v.a, 'la d') + arcoT(K, f, X, Y, v.b, v.b + 0.8, 'la d') + K.t(170, 22, 'y = (x − 2)(x + 5)', 'ta');
  };
  const tiempos = (v, K) => {
    const X = t => 40 + t * 34, Y = h => 156 - Math.max(0, h) * 2.4, h = t => -5 * t * t + 30 * t;
    const bola = (t, cls, et) => K.l(X(t), 156, X(t), Y(h(t)), `${cls === 'fG' ? 'lg' : 'la'} d`) + K.c(X(t), Y(h(t)), 8, cls) + K.t(X(t), Y(h(t)) - 14, et, `s ${cls === 'fG' ? 'tg' : 'ta'}`);
    return suelo(K, X, 156, 0, 8) + K.t(312, 192, 'segundos', 's tm', 'end') + bola(v.m, 'fG', 'más alto') + bola(v.c, 'fA', 'cae');
  };

  xpLec('icf-ma-curvas-1', [
    ['Simetría',
      xpMira('dibujo', 'Empecemos por la idea: la parábola es **simétrica** y su vértice está en el medio.', { dib: para, v: { c: 0, e: 0, v: 0 }, alto: 168 }, [
        ['Un chorro sube y baja dibujando esta curva.', {}],
        ['Sale en dos y cae en diez.', { c: 1 }],
        ['El eje está a mitad de camino.', { e: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['Ahí está el punto más alto.', { v: 1 }],
        ['En el eje está dónde; en la altura, cuánto.', {}],
      ], 'El eje está entre dos puntos de igual altura.'),
      xpHaz('dibujo', 'Un salto empieza en **1 m** y debe caer en la bandera, en **7 m**. Arrastra el **punto más alto** de lado: la bajada es el espejo de la subida.', { dib: salto, v: { x: 2 }, metas: { x: 4 }, alto: 180,
        manijas: [{ k: 'x', min: 2, max: 8, paso: 1, cara: 'h', en: v => [30 + v.x * 30, 54], de: x => (x - 30) / 30 }],
        lee: v => `sube en $${v.x - 1}$ m, baja en otros $${v.x - 1}$: cae en $${2 * v.x - 1}$`, dice: () => 'Busca la mitad entre 1 y 7.' }, '$\\tfrac{1 + 7}{2} = 4$: el eje está en la mitad, a 3 de la salida y a 3 de la caída.')],
    ['Los ceros',
      xpMira('dibujo', 'Segunda idea: los **ceros** salen de escribirla como **producto**.', { dib: ceros, v: { x: 1.3, a: 0, f: 0, p: 0, c: 0, s: 0 }, alto: 228 }, [
        ['Se busca dónde la altura es cero.', { a: 1, x: 2 }],
        ['Multiplicados dan doce; sumados, siete.', { f: 1, x: 2.5 }],
        ['Un producto es cero si un factor es cero.', { p: 1, x: 3 }],
        ['Por eso hay dos cortes.', { c: 1, x: 4 }],
        ['Cuidado con el signo: x − 3 es cero cuando x vale 3.', { s: 1, x: 3 }],
      ], 'Producto igual a 0: alguno de los dos es 0.'),
      xpHaz('dibujo', 'La curva es $y = (x - 2)(x + 5)$. Arrastra sus dos pies a los **ceros**: los lugares donde vale 0.', { dib: pies, v: { a: -1, b: 1 }, metas: { a: -5, b: 2 }, alto: 190,
        manijas: [{ k: 'a', min: -7, max: 5, paso: 1, cara: 'h', en: v => [185 + v.a * 22, 56], de: x => (x - 185) / 22, limita: v => v.a < v.b }, { k: 'b', min: -7, max: 5, paso: 1, cara: 'h', en: v => [185 + v.b * 22, 56], de: x => (x - 185) / 22, limita: v => v.a < v.b }],
        lee: v => `en $${v.a}$ vale $${(v.a - 2) * (v.a + 5)}$ · en $${v.b}$ vale $${(v.b - 2) * (v.b + 5)}$`, dice: () => 'Mira qué x hace 0 cada paréntesis.' }, '$x + 5 = 0$ da $-5$; $x - 2 = 0$ da 2.')],
    ['Máximo o mínimo',
      xpMira('dibujo', 'Tercera idea: el **signo** de x² dice hacia dónde **abre**.', { dib: abre, v: { a: 0.2, i: 0, q: 0, c: 0, m: 0, p: 0 }, alto: 224 }, [
        ['Positivo: abre hacia arriba, hay mínimo.', { a: 2 }],
        ['Negativo: abre hacia abajo, hay máximo.', { a: -2 }],
        ['Aquí, al multiplicar, queda menos p al cuadrado.', { i: 1, q: 1 }],
        ['Sus ceros son cero y cuarenta.', { c: 1 }, '$\\tfrac{0 + 40}{2} = 20$'],
        ['El máximo se halla reemplazando.', { m: 1, p: 20 }, '$20 \\cdot 20 = 400$'],
      ], 'Ceros, mitad y reemplazo.'),
      xpHaz('hoja', 'Subraya la que tiene **máximo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['y = x² − 9'], ['y = 9 − x²'], ['y = (x + 9)²']], pista: 'Busca el x² negativo.' }, 'Con $-x^2$ abre hacia abajo.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La altura de una pelota es $h = -5t^2 + 30t$. Arrastra un punto al instante en que está **más alto** y el otro al instante en que **cae** al suelo.', { dib: tiempos, v: { m: 1, c: 4 }, metas: { m: 3, c: 6 }, alto: 200,
        manijas: [{ k: 'm', min: 0, max: 6, paso: 1, cara: 'h', en: v => [40 + v.m * 34, 156 - Math.max(0, -5 * v.m * v.m + 30 * v.m) * 2.4], de: x => (x - 40) / 34 }, { k: 'c', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + v.c * 34, 156 - Math.max(0, -5 * v.c * v.c + 30 * v.c) * 2.4], de: x => (x - 40) / 34 }],
        lee: v => `$h(${v.m}) = ${-5 * v.m * v.m + 30 * v.m}$ · $h(${v.c}) = ${-5 * v.c * v.c + 30 * v.c}$`, dice: () => 'Vale 0 al salir y al caer; lo más alto está en medio.' }, '$-5t(t - 6) = 0$: cae en 6 y el eje es 3, donde llega a 45 m.')],
  ], 'Simetría, ceros y signo.');

  xpLec('icf-ma-curvas-2', [
    ['Por lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en una exponencial cada paso **multiplica** por lo mismo.', { dib: expo, v: { n: 0, k: 2, t: 'por 2' }, alto: 176 }, [
        ['Se empieza con cuatro.', {}],
        ['Cada paso duplica lo que hay.', { n: 2 }],
        ['Al principio parece poco.', { n: 3 }],
        ['Después se dispara hacia arriba.', { n: 5 }, '$4 \\cdot 2^5 = 128$'],
        ['Eso no lo hace una recta.', {}],
      ], 'Inicio por base a la x.'),
      xpHaz('fichas', 'y = 5 · 3ˣ. Pon el valor en x = 0 y en x = 2.', { slots: fila('x = 0', 'x = 2'), fichas: ['5', '45', '0', '30', '15'], meta: ['5', '45'], alto: 96, pista: 'Todo número no cero a la cero es 1.' }, '$5 \\cdot 1 = 5$ y $5 \\cdot 9 = 45$.')],
    ['También baja',
      xpMira('dibujo', 'Segunda idea: con base entre **0 y 1** baja, sin llegar a **0**.', { dib: expo, v: { n: 0, k: 0.5, t: 'por 0.5' }, alto: 176 }, [
        ['Hay ciento veintiocho gramos.', {}],
        ['Cada hora queda la mitad.', { n: 1 }],
        ['Y la mitad de la mitad.', { n: 2 }, '$128 \\cdot 0.5^2 = 32$'],
        ['Cada vez baja menos.', { n: 4 }],
        ['Se acerca a cero y no llega.', { n: 5 }],
      ], 'Perder 20 % es quedar con 0.8.'),
      xpHaz('fichas', 'Cada año se pierde el 25 %. Pon por cuánto se multiplica y lo que queda de 80 en un año.', { slots: fila('por', 'queda'), fichas: ['0.75', '60', '0.25', '20', '55'], meta: ['0.75', '60'], alto: 96, pista: 'Piensa en la parte que queda.' }, '$80 \\cdot 0.75 = 60$.')],
    ['El logaritmo',
      xpMira('dibujo', 'Tercera idea: el **logaritmo** pregunta por el **exponente**.', { dib: escalones, v: { n: 0, m: 0, b: 'dos', r: 'base 2: cada salto multiplica', t: '' }, alto: 204 }, [
        ['A qué exponente se eleva dos para dar ocho.', { n: 3, t: 'log₂ 8 = 3' }],
        ['En base diez cuenta los ceros.', { n: 4, b: 'diez', r: 'base 10: cada salto multiplica', t: 'log₁₀ 10 000 = 4' }],
        ['Al multiplicar, los exponentes se suman.', { n: 3, m: 2, b: 'dos', r: 'base 2: cada salto multiplica', t: '3 + 2 = 5' }],
        ['Es la misma cuenta, vista de otro modo.', { t: '8 · 4 = 32 = 2⁵' }],
        ['Por eso sirve para números enormes.', { n: 6, m: 0, b: 'gran', r: 'base 10: cada salto multiplica', t: 'log₁₀ 1 000 000 = 6' }],
      ], 'El logaritmo es el exponente que falta.'),
      xpHaz('fichas', 'Pon log₂ 64 y log₁₀ 100.', { slots: fila('log₂ 64', 'log₁₀ 100'), fichas: ['6', '2', '32', '10', '8'], meta: ['6', '2'], alto: 96, pista: 'Pregunta por el exponente.' }, '$2^6 = 64$ y $10^2 = 100$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un video tiene 100 vistas y se triplica cada día. Subraya el día en que pasa de 2 500.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Día 2'], ['Día 3'], ['Día 8']], pista: 'Multiplica por 3 día tras día.' }, '300, 900, 2 700.')],
  ], 'Multiplicar, bajar sin llegar y buscar el exponente.');

  xpLec('icf-ma-curvas-3', [
    ['Se repite',
      xpMira('dibujo', 'Empecemos por la idea: el **periodo** es lo que tarda en **repetirse**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: '' }, alto: 170 }, [
        ['Este nivel sube y baja.', {}],
        ['De una cresta a la siguiente hay un periodo.', { q: 1 }],
        ['Pasado ese tiempo hace lo mismo.', { t: 'se repite cada 6' }],
        ['De cresta a valle hay medio periodo.', {}],
        ['Con el periodo se sabe lo que pasará.', {}],
      ], 'De cresta a cresta: un periodo.'),
      xpHaz('fichas', 'Un péndulo hace 10 idas y vueltas en 40 s. Pon el periodo y el tiempo de cresta a valle.', { slots: fila('periodo', 'medio'), fichas: ['4', '2', '10', '40', '8'], meta: ['4', '2'], alto: 96, pista: 'Divide el tiempo entre las repeticiones.' }, '$40 \\div 10 = 4$ y la mitad, 2.')],
    ['Centro y amplitud',
      xpMira('dibujo', 'Segunda idea: la **amplitud** se mide desde la **línea media**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: 'de 2 a 10' }, alto: 170 }, [
        ['Va de dos a diez.', {}],
        ['La línea media está en seis.', { m: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['De ahí al máximo hay cuatro.', { a: 1 }, '$10 - 6 = 4$'],
        ['De mínimo a máximo hay dos amplitudes.', {}],
        ['Se escribe seis más cuatro por el seno.', { t: 'y = 6 + 4 sen(…)' }],
      ], 'Centro más y menos amplitud.'),
      xpHaz('fichas', 'Una onda va de 5 a 25. Pon la línea media y la amplitud.', { slots: fila('media', 'amplitud'), fichas: ['15', '10', '20', '30', '5'], meta: ['15', '10'], alto: 96, pista: 'Busca el centro primero.' }, '$\\tfrac{5 + 25}{2} = 15$ y $25 - 15 = 10$.')],
    ['El seno',
      xpMira('dibujo', 'Tercera idea: el **seno** es la **altura** de un punto que gira: de **−1 a 1**.', { dib: giro, v: { g: 0, h: 0, r: 0 }, alto: 220 }, [
        ['Empieza a la derecha, sin altura.', { h: 1 }],
        ['A los treinta grados sube la mitad.', { g: 30 }],
        ['En lo más alto vale uno.', { g: 90 }],
        ['Abajo vale menos uno.', { g: 270 }],
        ['Nunca pasa de ahí.', { g: 450, r: 1 }],
      ], 'El seno va de −1 a 1.'),
      xpHaz('hoja', 'Subraya el valor que el seno **no** puede tener.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.3'], ['−1'], ['1.2']], pista: 'Va de −1 a 1.' }, '1.2 se sale.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un resorte: y = 8 + 3 sen(…). Pon el máximo y el mínimo.', { slots: fila('máximo', 'mínimo'), fichas: ['11', '5', '8', '3', '24'], meta: ['11', '5'], alto: 96, pista: 'El seno llega a 1 y a −1.' }, '$8 + 3$ y $8 - 3$.')],
  ], 'Periodo, centro con amplitud y seno.');

  xpLec('icf-ma-curvas-4', [
    ['Una sola salida',
      xpMira('dibujo', 'Empecemos por la idea: en una **función** cada entrada tiene **una sola** salida.', { dib: maq, v: { r: '2x + 1', x: 3, y: 7, s: 0, t: '' }, alto: 146 }, [
        ['A la máquina entra un tres.', {}],
        ['Sale un siete, siempre.', { s: 1 }, '$2 \\cdot 3 + 1 = 7$'],
        ['Dos entradas pueden dar la misma salida.', { r: 'x²', x: -3, y: 9, t: '3 y −3 dan 9' }],
        ['Pero una entrada no puede dar dos.', { t: 'una entrada, una salida' }],
        ['Si da dos, no es función.', {}],
      ], 'Una entrada, una salida.'),
      xpHaz('hoja', 'Subraya la que **no** es función.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(1, 5), (2, 5)'], ['(3, 1), (3, 2)'], ['(0, 0), (4, 8)']], pista: 'Busca una entrada repetida.' }, 'El 3 tiene dos salidas.')],
    ['Dominio y rango',
      xpMira('dibujo', 'Segunda idea: **dominio**, lo que puede entrar; **rango**, lo que puede salir.', { dib: entra, v: { h: 'dominio: lo que puede entrar', r: '1 ÷ (x − 7)', e: 'x = 5', s: '', m: 0, lo: -3, l: 0, o: 0, c: 0, d: 0, z: 0, t: '' }, alto: 208 }, [
        ['No se puede dividir entre cero.', { e: 'x = 7', m: 1, l: 1, o: 1, t: 'x = 7 no entra' }],
        ['Ni sacar raíz cuadrada de un negativo.', { r: '√(x − 1)', e: 'x = 0', lo: 1, o: 0, c: 1, t: 'entran desde 1' }],
        ['Un cuadrado nunca es negativo.', { h: 'rango: lo que puede salir', r: 'x²', e: 'x = −1', s: '1', m: 0, lo: 0, t: 'salen desde 0' }],
        ['El contexto también pone límites.', { h: 'el contexto pone límites', r: 'boletas', e: '0, 1, 2…', s: '', l: 0, c: 0, d: 1, t: 'solo 0, 1, 2, 3…' }],
        ['No hay media boleta ni menos dos.', { z: 1, t: 'ni media boleta ni −2' }],
      ], 'Entra: dominio. Sale: rango.'),
      xpHaz('hoja', 'Subraya el valor que **no** puede entrar en 8 ÷ (x + 2).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['−2'], ['0'], ['2']], pista: 'Busca cuál hace 0 el denominador.' }, '$-2 + 2 = 0$.')],
    ['Cortes',
      xpMira('dibujo', 'Tercera idea: sobre un eje, la **otra** coordenada es **0**.', { dib: cortes, v: { l: 0, a: 0, b: 0, p: 0, t: '' }, alto: 226 }, [
        ['Tomemos y igual a dos x menos diez.', { l: 1 }],
        ['En el eje y, la x es cero.', { a: 1, t: 'eje y: x = 0' }, '$2 \\cdot 0 - 10 = -10$'],
        ['En el eje x, la y es cero.', { b: 1, p: 2.5, t: 'eje x: y = 0' }, '$0 = 2x - 10$'],
        ['Se despeja: x es cinco.', { p: 5 }],
        ['Son dos cuentas distintas, una por eje.', { t: 'x = 0 da un corte; y = 0, el otro' }],
      ], 'Eje y: x = 0. Eje x: y = 0.'),
      xpHaz('fichas', 'y = 3x + 12. Pon el corte con el eje y y con el eje x.', { slots: fila('eje y', 'eje x'), fichas: ['12', '−4', '4', '3', '−12'], meta: ['12', '−4'], alto: 96, pista: 'Cambia por 0 la x y después la y.' }, 'Con $x = 0$, 12; con $y = 0$, $-4$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un taxi cobra 5 + 2k (miles) por k kilómetros, hasta 30 km. Subraya el **rango**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['De 0 a 30'], ['De 0 a 65'], ['De 5 a 65']], pista: 'Halla el menor y el mayor cobro.' }, 'Con 0 km, 5; con 30, 65.')],
  ], 'Una salida, lo que entra y sale, y los cortes.');
}
;
//#archivo js/explora-icf-ma-10-pasos.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano, las
// potencias y lo que se repite hasta las gráficas, tablas y expresiones que el examen pide reconocer.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Puntos de y = x²: aparecen n de la lista; c une la curva.
  const PX = [0, 1, 2, 3, -1, -2, -3];
  const cuadrado = (v, K) => {
    const X = x => 170 + x * 40, Y = y => 170 - y * 16;
    let h = K.l(40, Y(0), 300, Y(0), 'lm') + K.l(170, 16, 170, Y(0), 'lm');
    for (let i = -3; i <= 3; i++) if (i) h += K.t(X(i), Y(0) + 16, String(i).replace('-', '−'), 's tm');
    h += K.f(v.c, curva(K, x => x * x, X, Y, -3, 3));
    PX.slice(0, Math.round(v.n)).forEach(x => { h += K.c(X(x), Y(x * x), 5, 'fF') + K.t(X(x) + (x < 0 ? -9 : 9), Y(x * x) - 6, x * x, 's', x < 0 ? 'end' : 'start'); });
    return h;
  };
  // Balón h = −t² + 8t: c los ceros, e el eje, v el vértice.
  const balon = (v, K) => {
    const X = t => 40 + t * 30, Y = h => 160 - h * 8;
    return K.l(30, 160, 300, 160, 'lm') + curva(K, t => -t * t + 8 * t, X, Y, 0, 8) +
      K.f(v.c, K.c(X(0), 160, 5, 'fF') + K.c(X(8), 160, 5, 'fF') + K.t(X(0), 178, '0 s', 's') + K.t(X(8), 178, '8 s', 's')) +
      K.f(v.e, K.l(X(4), 26, X(4), 160, 'lg d') + K.t(X(4), 178, '4 s', 's tg')) +
      K.f(v.v, K.c(X(4), Y(16), 6, 'fg') + K.t(X(4) + 12, Y(16) + 4, '16 m', 'b', 'start'));
  };
  // Cuatro gráficas pequeñas (altura contra tiempo, en 0..1); n: rótulo de cada una.
  const GR = [t => 3.6 * t * (1 - t), t => 0.3 + 2.1 * t - 2.4 * t * t, t => 0.3 - t + 1.2 * t * t, t => 0.3 - 0.3 * t];
  const graficas = (v, K) => GR.map((f, i) => {
    const ox = 14 + (i % 2) * 166, oy = 10 + Math.floor(i / 2) * 92, X = t => ox + 20 + t * 126, Y = h => oy + 72 - h * 60;
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.l(ox + 20, oy + 72, ox + 150, oy + 72, 'lm') + K.l(ox + 20, oy + 8, ox + 20, oy + 72, 'lm') +
      curva(K, f, X, Y, 0, 1) + K.t(ox + 14, oy + 24, 'ABCD'[i], 'b') + K.t(ox + 148, oy + 20, (v.n || [])[i] || '', 's tm', 'end');
  }).join('') + K.t(170, 206, v.t || '', 'ta');
  // Rueda de radio 10 m (70 px): cabina en el ángulo g; h dibuja su altura sobre el centro.
  const rueda = (v, K) => {
    const q = K.at(110, 100, 70, v.g);
    return K.arc(110, 100, 70, 0, 360, 'lm') + K.l(30, 100, 290, 100, 'lr') + K.l(110, 100, q[0], q[1], 'la gr') + K.c(q[0], q[1], 8, 'fa') +
      K.f(v.h, K.l(q[0], q[1], q[0], 100, 'lg d')) + K.l(250, 100, 250, q[1], 'lo gr') + K.c(250, q[1], 5, 'fF') + K.t(262, q[1] + 4, v.r || '', 's', 'start') +
      K.t(110, 190, v.t || '', 'ta');
  };
  // Marea y = 3 + 2 sen(2πt/12), de 0 a 12 h: m línea media, a amplitud, h medio periodo, q periodo.
  const marea = (v, K) => {
    const X = t => 30 + t * 22, Y = y => 150 - y * 22;
    return K.l(30, 150, 300, 150, 'lm') + [0, 3, 6, 9, 12].map(t => K.t(X(t), 166, `${t} h`, 's tm')).join('') + curva(K, t => 3 + 2 * Math.sin(t * Math.PI / 6), X, Y, 0, 12) +
      K.f(v.m, K.l(30, Y(3), 300, Y(3), 'lg d') + K.t(306, Y(3) + 4, '3', 's tg', 'start')) +
      K.f(v.a, K.l(X(3), Y(3), X(3), Y(5), 'lo gr') + K.t(X(3) + 8, Y(4) + 4, '2', 's', 'start')) +
      K.f(v.h, K.l(X(3), 22, X(9), 22, 'lg') + K.t(X(6), 16, 'medio periodo: 6 h', 's tg')) +
      K.f(v.q, K.l(X(0), 34, X(12), 34, 'la') + K.t(X(6), 46, 'periodo: 12 h', 's ta'));
  };
  // Máquina: entra x, sale y con la regla r.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r || '', 'b') + K.ar(40, 70, 112, 70, 'gr') + K.ar(228, 70, 300, 70, 'gr') +
    K.t(70, 60, String(Math.round(v.x)), 'b') + K.f(v.s, K.t(268, 60, String(Math.round(v.y)), 'b')) + K.t(170, 132, v.t || '', 'ta');
  // Tanque V = 500 − 25t: e el inicio, c el final, d el dominio y el rango.
  const tanque = (v, K) => {
    const X = t => 50 + t * 12, Y = q => 160 - q * 0.26;
    return K.l(50, 160, 300, 160, 'lm') + K.l(50, 20, 50, 160, 'lm') + K.l(X(0), Y(500), X(20), Y(0), 'la gr') +
      K.f(v.e, K.c(X(0), Y(500), 6, 'fF') + K.t(34, Y(500) + 4, '500 L', 's tm', 'end')) +
      K.f(v.c, K.c(X(20), Y(0), 6, 'fF') + K.t(X(20), 178, '20 min', 's tm')) +
      K.f(v.d, K.l(X(0), 188, X(20), 188, 'lo gr') + K.t(X(10), 204, 'dominio: 0 a 20 min', 's') + K.l(42, Y(0), 42, Y(500), 'lg gr') + K.t(150, 40, 'rango: 0 a 500 L', 's tg'));
  };
  // Una bacteria que se parte en dos cada hora: cada hija sale del lugar de su madre.
  const bacterias = (v, K) => {
    const X = (L, i) => 76 + (i + 0.5) * 232 / 2 ** L, Y = L => 28 + L * 48;
    let h = '';
    for (let L = 0; L <= 3; L++) {
      const f = L ? Math.max(0, Math.min(1, v.h - L + 1)) : 1;
      if (f <= 0.01) continue;
      let g = K.t(14, Y(L) + 4, `hora ${L}`, 's tm', 'start') + K.t(326, Y(L) + 5, 2 ** L, 'b ta', 'end');
      for (let i = 0; i < 2 ** L; i++) {
        const mx = L ? X(L - 1, Math.floor(i / 2)) : X(0, 0), my = L ? Y(L - 1) : Y(0), x = K.lerp(mx, X(L, i), f), y = K.lerp(my, Y(L), f);
        if (L) g += K.l(mx, my + 12, x, y - 12, 'lm');
        g += `<g class="xv-flota" style="--xd:${K.n(-((i * 7 + L) % 9) / 3)}s">${K.c(x, y, 11, L % 2 ? 'fg' : 'fa')}${K.c(x - 3, y - 2, 2.5, 'fk')}</g>`;
      }
      h += K.f(f, g);
    }
    return h + K.f(v.f, K.t(176, 218, 'y = 2', 'b ta', 'end') + K.t(179, 208, 't', 'tg', 'start'));
  };
  // Dos tablas en barras: sumar lo mismo frente a multiplicar por lo mismo; z aleja la vista hasta el paso 10.
  const crecen = (v, K) => {
    const esc = K.lerp(3.4, 0.066, v.z), base = 150;
    let h = K.t(86, 18, v.a > 0.5 ? 'A: lineal' : 'tabla A', 'ta') + K.t(244, 18, v.b > 0.5 ? 'B: exponencial' : 'tabla B', 'tg');
    [[[3, 6, 9, 12, 30], 12, 'fa', v.a, '+3', 's ta'], [[3, 6, 12, 24, 1536], 182, 'fg', v.b, '×2', 's tg']].forEach(([d, x0, tono, ver, op, cls]) => {
      h += K.l(x0 - 4, base, x0 + 142, base, 'lm');
      d.forEach((q, i) => {
        const f = i < 4 ? Math.max(0, Math.min(1, v.n - i)) : v.z, x = x0 + i * 29, alto = Math.min(q * esc * f, 102);
        h += K.f(f, K.r(x, base - alto, 22, alto, tono, Math.min(3, alto / 2)) + K.t(x + 11, base - alto - 6, q > 999 ? '1 536' : q, 's'));
        if (i < 3) h += K.f(ver * Math.max(0, Math.min(1, v.n - i - 1)), K.t(x + 25.5, 170, op, cls));
      });
      h += K.f(v.z, K.t(x0 + 127, 188, 'paso 10', 's tm'));
    });
    return h + K.t(170, 210, v.t, 'ta');
  };
  // Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado; n avanza con los momentos de la muestra.
  // El dron en la terraza de 10 m.
  const figDron = K => {
    let h = K.r(0, 128, 340, 22, 'su sn', 0) + K.l(0, 128, 340, 128, 'lm') + K.r(40, 48, 70, 80, 'fz', 2);
    for (let i = 0; i < 3; i++) h += K.r(52 + i * 18, 62, 10, 12, 'fc', 1) + K.r(52 + i * 18, 92, 10, 12, 'fc', 1);
    h += K.l(64, 30, 86, 30, 'lm') + K.l(60, 27, 68, 27, 'lm') + K.l(82, 27, 90, 27, 'lm') + K.r(66, 32, 18, 9, 'fA', 3) + K.l(70, 41, 68, 47, 'lm') + K.l(80, 41, 82, 47, 'lm');
    return h + K.cota(126, 48, 126, 128, '10 m', 'ta') + K.t(170, 44, 'despega de la terraza', 's tm', 'start') + K.t(250, 118, 'suelo: 0 m', 's tm');
  };
  // Los peces del lago: 400 en cuatro cuartos; n = 1 se va un cuarto; n = 2 los años 1 y 2.
  const figPeces = (K, n) => {
    const B = 140, Y = q => B - q * 0.25, bar = (x, q, cls) => K.r(x, Y(q), 44, B - Y(q), cls, 3);
    let h = K.l(16, B, 324, B, 'lm') + K.t(330, 18, 'cada año se va el 25 % de los que hay', 's tm', 'end');
    for (let i = 0; i < 4; i++) h += K.r(30, Y(100 * (i + 1)), 44, 25, n >= 1 && i === 3 ? 'fn d' : 'fa', 2);
    h += K.t(52, Y(400) - 6, '400', 's ta') + K.t(52, B + 16, 'año 0', 's tm');
    if (n === 1) h += K.t(82, Y(350) + 4, '−25 %: 100', 's tf', 'start') + K.t(82, Y(150) + 4, 'quedan 300: el 75 %', 's ta', 'start');
    if (n >= 2) {
      h += bar(150, 300, 'fa') + K.t(172, Y(300) - 6, '300', 's ta') + K.t(172, B + 16, 'año 1', 's tm');
      h += bar(260, 225, 'fa') + K.t(282, Y(225) - 6, '225', 's ta') + K.t(282, B + 16, 'año 2', 's tm');
      h += K.t(112, Y(300) + 22, '× 0.75', 's to') + K.t(227, Y(225) + 22, '× 0.75', 's to');
    }
    return h;
  };
  // El carro de 60 millones.
  const figCarro = K => K.r(0, 112, 340, 18, 'su sn', 0) + K.l(0, 112, 340, 112, 'lm') + K.p([[66, 74], [84, 52], [126, 52], [144, 74]], 'fa') + K.r(36, 72, 136, 28, 'fa', 8) +
    K.r(90, 57, 16, 14, 'fc', 2) + K.r(110, 57, 16, 14, 'fc', 2) + K.c(70, 102, 11, 'fk') + K.c(140, 102, 11, 'fk') + K.c(70, 102, 4, 'fz') + K.c(140, 102, 4, 'fz') +
    K.r(196, 26, 122, 46, 'fc', 8) + K.t(257, 46, '60 millones', 'b ta') + K.t(257, 64, 'hoy', 's tm') + K.t(257, 96, 'cada año: −15 %', 's tm');
  // El cuarto frío: entre −4 y 6 °C, ciclo de 8 h. n = 1 el centro, 2 la amplitud, 3 el periodo.
  const figFrio = (K, n) => {
    const X = t => 50 + t * 15, Y = T => 90 - T * 11;
    let h = K.l(X(0), 18, X(0), Y(-4) + 4, 'lm') + K.l(X(0), Y(0), X(16), Y(0), 'lm');
    [[6, '6 °C'], [-4, '−4 °C']].forEach(([T, et]) => { h += K.l(X(0), Y(T), X(16), Y(T), 'lg d') + K.t(X(0) - 6, Y(T) + 4, et, 's tg', 'end'); });
    h += K.t(X(0) - 6, Y(0) + 4, '0', 's tm', 'end');
    [0, 8, 16].forEach(t => { h += K.l(X(t), Y(-4) - 3, X(t), Y(-4) + 3, 'lm') + K.t(X(t), Y(-4) + 18, `${t} h`, 's tm'); });
    h += K.l(X(0), Y(-4), X(16), Y(-4), 'lr') + curva(K, t => 1 + 5 * Math.sin(t * Math.PI / 4), X, Y, 0, 16);
    if (n >= 1) h += K.l(X(0), Y(1), X(16), Y(1), 'lo d') + K.t(330, Y(1) - 5, 'centro 1', 's to', 'end');
    if (n >= 2) h += K.cota(X(2), Y(6), X(2), Y(1), '5', 'to');
    if (n >= 3) h += K.l(X(0), 11, X(8), 11, 'lm') + K.l(X(0), 7, X(0), 15, 'lm') + K.l(X(8), 7, X(8), 15, 'lm') + K.t(X(8) + 6, 15, '8 h: un ciclo', 's ta', 'start');
    return h;
  };
  // El brillo de la luz: de 20 a 80, se repite cada 2 s.
  const figLuz = K => {
    const X = t => 60 + t * 60, Y = b => 130 - b * 1.2;
    let h = K.l(X(0), 18, X(0), Y(0), 'lm') + K.l(X(0), Y(0), X(4) + 10, Y(0), 'lm') + K.t(X(0) + 6, 18, 'brillo', 's tm', 'start');
    [[80, '80'], [20, '20']].forEach(([b, et]) => { h += K.l(X(0), Y(b), X(4), Y(b), 'lg d') + K.t(X(0) - 6, Y(b) + 4, et, 's tg', 'end'); });
    for (let t = 0; t <= 4; t++) h += K.l(X(t), Y(0) - 3, X(t), Y(0) + 3, 'lm') + K.t(X(t), Y(0) + 17, t ? `${t} s` : '0', 's tm');
    return h + curva(K, t => 50 + 30 * Math.sin(Math.PI * t), X, Y, 0, 4);
  };
  // f(x) = (x − 1)(x − 5): n = 1 los ceros, 2 el corte con el eje y, 3 la curva y su punto más bajo.
  const figF = (K, n) => {
    const X = x => 110 + x * 34, Y = y => 110 - y * 12;
    let h = K.l(X(-1), Y(0), X(6.4), Y(0), 'lm') + K.l(X(0), Y(-4.6), X(0), Y(6.2), 'lm');
    for (let x = 1; x <= 6; x++) h += K.l(X(x), Y(0) - 3, X(x), Y(0) + 3, 'lm') + (x === 1 || x === 5 ? '' : K.t(X(x), Y(0) + 17, x, 's tm'));
    for (let y = -4; y <= 6; y += 2) if (y) h += K.l(X(0) - 3, Y(y), X(0) + 3, Y(y), 'lm');
    h += K.t(330, 24, 'f(x) = (x − 1)(x − 5)', 'ta', 'end');
    if (n >= 3) h += curva(K, x => (x - 1) * (x - 5), X, Y, -0.15, 6) + K.c(X(3), Y(-4), 5, 'fG') + K.t(X(3) + 10, Y(-4) + 4, 'mínimo −4', 's tg', 'start');
    h += n >= 1 ? K.c(X(1), Y(0), 5, 'fF') + K.c(X(5), Y(0), 5, 'fF') + K.t(X(1) + 7, Y(0) - 8, '1', 's ta', 'start') + K.t(X(5) - 7, Y(0) - 8, '5', 's ta', 'end')
      : K.t(X(1) + 7, Y(0) - 8, '1', 's tm', 'start') + K.t(X(5) - 7, Y(0) - 8, '5', 's tm', 'end');
    if (n >= 2) h += K.c(X(0), Y(5), 5, 'fA') + K.t(X(0) - 8, Y(5) + 4, '5', 's ta', 'end');
    return h;
  };
  // g(x) = 2x − 8 con x entre 0 y 10: solo el dominio, en la recta.
  const figG = K => {
    const X = x => 40 + x * 26;
    let h = K.t(170, 24, 'g(x) = 2x − 8', 'b') + K.t(170, 50, 'entra x de 0 a 10', 's tm') + K.l(26, 76, 318, 76, 'lm') + K.r(X(0), 72, X(10) - X(0), 8, 'fa', 3);
    for (let x = 0; x <= 10; x++) h += K.l(X(x), 72, X(x), 80, 'lm') + (x % 2 ? '' : K.t(X(x), 98, x, 's tm'));
    return h + K.c(X(0), 76, 5, 'fA') + K.c(X(10), 76, 5, 'fA');
  };

  xpAmplia('icf-ma-curvas-1', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: el plano y el cuadrado',
        xpMira('dibujo', 'Antes de la parábola: cada punto del plano es una pareja (x, y), y **x²** es x por x.', { dib: cuadrado, v: { n: 0, c: 0 }, alto: 192 }, [
          ['En «Pendiente como razón de cambio» viste que en una recta y sube siempre lo mismo.', {}],
          ['Cada punto es una pareja: cuánto a la derecha y cuánto arriba.', { n: 1 }],
          ['Si y es x por x, con uno da uno y con dos da cuatro.', { n: 3 }, '$1^2 = 1, \\; 2^2 = 4$'],
          ['Los saltos crecen: uno, tres, cinco. No es una recta.', { n: 4 }, '$3^2 = 9$'],
          ['Con negativos da lo mismo: menos dos al cuadrado es cuatro.', { n: 7 }, '$(-2)^2 = 4$'],
          ['Al unir los puntos sale una parábola, simétrica, con su punto más bajo en el centro.', { n: 7, c: 1 }],
        ], 'En y = x² los saltos crecen y la curva es simétrica.'),
        xpHaz('dibujo', 'Para $y = x^2$, sube cada punto a su altura: el de $x = 4$ y el de $x = -5$.', { dib: (v, K) => { const X = x => 170 + x * 28, Y = y => 184 - y * 6; let s = K.l(16, 184, 324, 184, 'gr'); for (let x = -5; x <= 5; x++) s += K.l(X(x), 184, X(x), 190, 'lm') + K.t(X(x), 204, String(x).replace('-', '−'), 's tm'); for (let y = 5; y <= 25; y += 5) s += K.l(X(-5) - 4, Y(y), X(5) + 4, Y(y), 'lr') + K.t(X(5) + 10, Y(y) + 4, y, 's tm', 'start'); if (v.a === 16 && v.b === 25) s += K.pl(Array.from({ length: 41 }, (_, i) => { const x = -5 + i / 4; return [X(x), Y(x * x)]; }), 'lg gr'); return s + K.l(X(4), 184, X(4), Y(v.a), 'la d') + K.l(X(-5), 184, X(-5), Y(v.b), 'la d'); }, v: { a: 0, b: 0 }, metas: { a: 16, b: 25 }, alto: 214,
          manijas: [{ k: 'a', min: 0, max: 25, paso: 1, cara: 'v', en: v => [170 + 4 * 28, 184 - v.a * 6], de: (x, y) => (184 - y) / 6 }, { k: 'b', min: 0, max: 25, paso: 1, cara: 'v', en: v => [170 - 5 * 28, 184 - v.b * 6], de: (x, y) => (184 - y) / 6 }],
          lee: v => `$(4, ${v.a})$ y $(-5, ${v.b})$`, dice: () => 'Multiplica el número por sí mismo; menos por menos da más.' }, '$4 \\cdot 4 = 16$ y $(-5)(-5) = 25$.')],
    ],
    despues: [
      ['Más difícil: tiempo o altura',
        xpMira('dibujo', 'De la misma curva se preguntan **tres** cosas distintas. Un balón: $h = -t^2 + 8t$, en metros y segundos.', { dib: balon, v: { c: 0, e: 0, v: 0 }, alto: 186 }, [
          ['El balón sale del suelo y vuelve a él a los ocho segundos.', { c: 1 }, '$-t(t - 8) = 0$'],
          ['Sube durante la mitad del tiempo: cuatro segundos.', { e: 1 }],
          ['La altura máxima se halla reemplazando ese tiempo.', { v: 1 }, '$-16 + 32 = 16$'],
          ['Trampa: dar el 4 cuando piden la altura, o el 16 cuando piden el tiempo.', {}],
          ['Mira siempre qué pide y en qué unidad: metros o segundos.', {}],
        ], 'Ceros: cuándo sale y cae. Mitad: cuándo está arriba. Reemplazo: qué tan alto.'),
        xpHaz('dibujo', 'Una pelota: $h = -2t^2 + 12t$, en metros y segundos. Arrastra el **punto más alto**: su instante y su altura.', { dib: (v, K) => { const X = t => 40 + t * 40, Y = h => 170 - h * 7, f = t => v.y * (1 - ((t - v.x) / v.x) ** 2), arco = (a, b, cls) => K.pl(Array.from({ length: 31 }, (_, i) => { const t = a + (b - a) * i / 30; return [X(t), Y(f(t))]; }), cls); let s = K.l(16, 170, 324, 170, 'gr'); for (let t = 0; t <= 7; t++) s += K.l(X(t), 170, X(t), 176, 'lm') + K.t(X(t), 190, t, 's tm'); for (let h = 4; h <= 20; h += 4) s += K.l(X(0) - 4, Y(h), X(7), Y(h), 'lr') + K.t(X(0) - 8, Y(h) + 4, h, 's tm', 'end'); return s + arco(0, v.x, 'la gr') + arco(v.x, Math.min(2 * v.x, 7), 'la d') + K.c(X(0), 170, 5, 'fA'); }, v: { x: 1, y: 4 }, metas: { x: 3, y: 18 }, alto: 200,
          manijas: [{ k: ['x', 'y'], min: [1, 2], max: [6, 20], paso: [1, 2], cara: 'xy', en: v => [40 + v.x * 40, 170 - v.y * 7], de: (x, y) => [(x - 40) / 40, (170 - y) / 7] }],
          lee: v => `en $t = ${v.x}$ la fórmula da $${-2 * v.x * v.x + 12 * v.x}$ m`, dice: () => 'Busca los ceros, toma la mitad y reemplaza.' }, 'Ceros 0 y 6; en $t = 3$: $-18 + 36 = 18$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una piedra se lanza hacia arriba desde un puente de 15 m y cae al río. ¿Qué gráfica de altura contra tiempo la representa?', { dib: graficas, v: { n: ['', '', '', ''], t: '' }, alto: 214 }, [
        ['La piedra sale de 15 m: la gráfica debe empezar arriba del suelo.', { t: 'empieza en 15 m' }],
        ['Esta sube y baja, pero empieza en cero: punto de partida malo.', { n: ['partida mala', '', '', ''] }],
        ['Esta abre hacia arriba: la piedra no baja primero.', { n: ['partida mala', '', 'forma mala', ''] }],
        ['Esta es una recta: la piedra no baja siempre igual.', { n: ['partida mala', '', 'forma mala', 'es recta'] }],
        ['Esta empieza en 15, sube, frena y cae: sirve.', { n: ['partida mala', 'sirve', 'forma mala', 'es recta'] }],
      ], 'En una gráfica mira el punto de partida, la forma y el final.'),
      xpHaz('hoja', 'Un dron despega de una terraza de 10 m, sube un rato y luego baja hasta el suelo. Subraya la descripción de su gráfica.', { figura: { alto: 150, alt: 'Una terraza a 10 m del suelo con un dron encima, listo para despegar.', dib: figDron }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Empieza en 0, sube y vuelve a 0.'], ['Empieza en 10, sube y termina en 0.'], ['Empieza en 10 y baja siempre.'], ['Empieza en 10, baja y luego sube.']], pista: 'Revisa dónde empieza, qué hace primero y dónde termina.' }, 'Parte de 10, sube primero y termina en el suelo.')],
    cierre: 'x² da saltos que crecen y una curva simétrica; mira partida, forma y si piden tiempo o altura.',
  });

  xpAmplia('icf-ma-curvas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: qué es una potencia',
        xpMira('dibujo', 'Una **potencia** es una multiplicación repetida: la **base** se multiplica tantas veces como dice el **exponente**.', { dib: bacterias, v: { h: 0, f: 0 }, alto: 228 }, [
          ['En «Interés simple y compuesto» viste que el compuesto multiplica cada año.', {}],
          ['Una bacteria se parte en dos cada hora: a la hora uno hay dos.', { h: 1 }],
          ['A la hora dos, cada una se parte otra vez: cuatro.', { h: 2 }, '$2 \\cdot 2 = 4$'],
          ['A la hora tres hay ocho: dos multiplicado tres veces.', { h: 3 }, '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$'],
          ['La base es el dos; el exponente, las horas. Se escribe y = 2 a la t.', { f: 1 }, '$y = 2^t$'],
        ], 'Base: lo que se multiplica. Exponente: cuántas veces.'),
        xpHaz('fichas', 'Pon el valor de $5^3$ y el de $2^6$.', { slots: fila('5³', '2⁶'), fichas: ['125', '64', '15', '12', '32'], meta: ['125', '64'], alto: 96, pista: 'Multiplica la base por sí misma tantas veces como diga el exponente.' }, '$5 \\cdot 5 \\cdot 5 = 125$ y $2^6 = 64$.')],
    ],
    despues: [
      ['Más difícil: ¿lineal o exponencial?',
        xpMira('dibujo', 'Al comienzo una tabla lineal y una exponencial se parecen. Para distinguirlas, **resta** o **divide** datos seguidos.', { dib: crecen, v: { n: 0, a: 0, b: 0, z: 0, t: '' }, alto: 218 }, [
          ['Las dos empiezan en tres y siguen en seis.', { n: 2 }],
          ['En A las diferencias son siempre tres: es lineal.', { n: 4, a: 1 }],
          ['En B cada dato entre el anterior da siempre dos: es exponencial.', { b: 1 }],
          ['En el paso diez, A va en 30 y B ya pasa de 1 500.', { z: 1 }, '$3 \\cdot 2^9 = 1\\,536$'],
          ['Diferencia constante: lineal. Cociente constante: exponencial.', { t: 'resta o divide datos seguidos' }],
        ], 'Resta: si da igual, es lineal. Divide: si da igual, es exponencial.'),
        xpHaz('hoja', 'Subraya la tabla que crece de forma **exponencial**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['5, 10, 15, 20'], ['5, 15, 45, 135'], ['5, 8, 11, 14']], pista: 'Divide cada número entre el anterior.' }, 'Cada dato es el anterior por 3.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lago tiene 400 peces y cada año pierde el 25 % de los que hay. ¿Qué expresión da los peces después de t años?', { figura: { alto: 164, alt: 'Una barra de 400 peces partida en cuatro cuartos; cada año se va uno de los cuartos de lo que hay.', dib: figPeces }, letras: ['A', 'B', 'C', 'D'], paras: [['400 · 0.25ᵗ'], ['400 − 0.25t'], ['400 · 0.75ᵗ'], ['0.75 · 400t']] }, [
        ['Pierde un cuarto cada año: queda el 75 % de lo que había.', { fig: 1 }, '$1 - 0.25 = 0.75$'],
        ['Esta multiplica por lo que se pierde, no por lo que queda.', { luz: [0], nota: { 0: 'tasa, no lo que queda' } }],
        ['Esta resta siempre lo mismo: sería una recta.', { luz: [1], nota: { 1: 'lineal' } }],
        ['Esta pone la t multiplicando: crecería en vez de bajar.', { luz: [3], nota: { 3: 'crece' } }],
        ['Esta multiplica cada año por 0.75: sirve.', { luz: [2], nota: { 2: 'sirve' }, fig: 2 }, '$400 \\cdot 0.75 = 300$'],
      ], 'En la base va lo que queda: 1 menos la pérdida.'),
      xpHaz('hoja', 'Un carro de 60 millones pierde el 15 % de su valor cada año. Subraya su valor, en millones, después de t años.', { figura: { alto: 130, alt: 'Un carro con su etiqueta: 60 millones hoy y pierde el 15 % cada año.', dib: figCarro }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['60 · 0.15ᵗ'], ['60 − 0.15t'], ['60 · 1.15ᵗ'], ['60 · 0.85ᵗ']], pista: 'Piensa en el porcentaje que queda, no en el que se pierde.' }, 'Queda el 85 % cada año: $60 \\cdot 0.85^t$.')],
    cierre: 'Exponencial multiplica por lo mismo: divide datos seguidos y pon en la base lo que queda.',
  });

  xpAmplia('icf-ma-curvas-3', {
    conecta: 'icf-ma-forma-4',
    desde: [
      ['Desde cero: lo que se repite',
        xpMira('dibujo', 'Algo es **periódico** si se repite igual cada cierto tiempo, como un semáforo o una rueda de chicago.', { dib: rueda, v: { g: 0, h: 0, r: '', t: '' }, alto: 200 }, [
          ['En «Razones trigonométricas» viste que el seno es el cateto opuesto sobre la hipotenusa.', {}],
          ['Una cabina da vueltas en una rueda de 10 m de radio.', { g: 90, r: '10 m', t: 'arriba: 10 m sobre el centro' }],
          ['Su altura sobre el centro es el radio por el seno del ángulo.', { g: 30, h: 1, r: '5 m', t: 'a 30°: 10 · sen 30°' }, '$10 \\cdot 0.5 = 5$'],
          ['Abajo del centro, la altura es negativa.', { g: 270, h: 0, r: '−10 m', t: 'abajo: −10 m' }],
          ['Al completar la vuelta todo se repite: eso es un periodo.', { g: 360, r: '0 m', t: 'una vuelta: un periodo' }],
        ], 'Lo periódico se repite; la altura en una rueda es radio por seno.'),
        xpHaz('fichas', 'Una rueda tiene radio 8 m. Pon la altura de la cabina sobre el centro a 90° y a 30°.', { slots: fila('a 90°', 'a 30°'), fichas: ['8', '4', '−8', '0', '16'], meta: ['8', '4'], alto: 96, pista: 'A 90° está en lo más alto; el seno de 30° es la mitad.' }, '$8 \\cdot 1 = 8$ y $8 \\cdot 0.5 = 4$.')],
    ],
    despues: [
      ['Más difícil: leer una marea',
        xpMira('dibujo', 'Una tabla de mareas da la altura del agua cada tres horas: 3, 5, 3, 1 y 3 m. De ahí salen centro, amplitud y periodo.', { dib: marea, v: { m: 0, a: 0, h: 0, q: 0 }, alto: 176 }, [
          ['Va de uno a cinco metros: la línea media es tres.', { m: 1 }, '$\\tfrac{1 + 5}{2} = 3$'],
          ['La amplitud es dos, no cuatro: se mide desde el medio.', { a: 1 }, '$5 - 3 = 2$'],
          ['De la marea alta a la baja pasan seis horas: es medio periodo.', { h: 1 }],
          ['El periodo completo es de doce horas.', { q: 1 }],
          ['Trampa: dar el seis como periodo o el cuatro como amplitud.', {}],
        ], 'Amplitud desde el centro; de alto a bajo es medio periodo.'),
        xpHaz('fichas', 'Una boya sube y baja entre 2 m y 8 m y tarda 5 s de lo más alto a lo más bajo. Pon la amplitud y el periodo.', { slots: fila('amplitud', 'periodo (s)'), fichas: ['3', '10', '6', '5', '2.5'], meta: ['3', '10'], alto: 96, pista: 'El centro es 5; de arriba a abajo es medio periodo.' }, '$8 - 5 = 3$ y $2 \\cdot 5 = 10$ s.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un cuarto frío oscila entre −4 °C y 6 °C y repite su ciclo cada 8 horas. ¿Qué expresión lo describe?', { figura: { alto: 170, alt: 'La temperatura del cuarto sube y baja entre −4 °C y 6 °C y se repite cada 8 horas.', dib: figFrio }, letras: ['A', 'B', 'C', 'D'], paras: [['T = 1 + 5 · sen(…), periodo 8 h'], ['T = 1 + 10 · sen(…), periodo 8 h'], ['T = 2 + 4 · sen(…), periodo 8 h'], ['T = 1 + 5 · sen(…), periodo 4 h']] }, [
        ['Primero el centro: la mitad entre menos cuatro y seis es uno.', { fig: 1 }, '$\\tfrac{-4 + 6}{2} = 1$'],
        ['La amplitud va del centro al máximo: cinco.', { fig: 2 }, '$6 - 1 = 5$'],
        ['Esta usa todo el rango como amplitud: llegaría a once.', { luz: [1], nota: { 1: 'rango, no amplitud' } }],
        ['Esta tiene el centro mal: no baja hasta menos cuatro.', { luz: [2], nota: { 2: 'centro malo' } }, '$2 - 4 = -2$'],
        ['Esta tiene centro y amplitud bien, pero el periodo a la mitad.', { luz: [3], nota: { 3: 'medio periodo' }, fig: 3 }],
        ['Esta cumple las tres cosas: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Revisa centro, amplitud y periodo, una cosa a la vez.'),
      xpHaz('hoja', 'El brillo de una luz va de 20 a 80 y se repite cada 2 s. Subraya la expresión que lo describe.', { figura: { alto: 156, alt: 'El brillo de la luz sube y baja entre 20 y 80 y se repite cada 2 segundos.', dib: figLuz }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['B = 50 + 60 · sen(…), periodo 2 s'], ['B = 50 + 30 · sen(…), periodo 1 s'], ['B = 50 + 30 · sen(…), periodo 2 s'], ['B = 30 + 50 · sen(…), periodo 2 s']], pista: 'Halla el centro y luego la distancia del centro al máximo.' }, 'Centro 50, amplitud 30 y periodo 2 s.')],
    cierre: 'Lo periódico se repite: centro a la mitad, amplitud desde el centro y periodo de cresta a cresta.',
  });

  xpAmplia('icf-ma-curvas-4', {
    conecta: 'icf-ma-curvas-1',
    desde: [
      ['Desde cero: entrada y salida',
        xpMira('dibujo', 'Una **función** es una regla, como una máquina: le entra un número y le sale otro.', { dib: maq, v: { r: 'x + 3', x: 2, y: 5, s: 0, t: '' }, alto: 146 }, [
          ['En «Cuadráticas» hallaste alturas reemplazando el tiempo en una fórmula.', {}],
          ['La regla de esta máquina es sumar tres.', { t: 'regla: sumar 3' }],
          ['Si entra dos, sale cinco.', { s: 1, t: 'entra 2, sale 5' }, '$2 + 3 = 5$'],
          ['La entrada se llama x y la salida, y.', { t: 'x entra, y sale' }],
          ['Cada pareja es un punto del plano: aquí, el (2, 5).', { t: 'punto (2, 5)' }],
        ], 'Una función toma una entrada x y da una salida y.'),
        xpHaz('fichas', 'La regla es «el doble menos uno». Pon la salida cuando entra 4 y cuando entra 0.', { slots: fila('entra 4', 'entra 0'), fichas: ['7', '−1', '8', '1', '3'], meta: ['7', '−1'], alto: 96, pista: 'Primero el doble y después quita uno.' }, '$2 \\cdot 4 - 1 = 7$ y $2 \\cdot 0 - 1 = -1$.')],
    ],
    despues: [
      ['Más difícil: el contexto pone límites',
        xpMira('dibujo', 'En un problema real, la fórmula vale **solo mientras tenga sentido**. Un tanque: $V = 500 - 25t$.', { dib: tanque, v: { e: 0, c: 0, d: 0 }, alto: 212 }, [
          ['Un tanque de 500 litros pierde 25 litros por minuto.', {}],
          ['El tiempo no puede ser negativo: empieza en cero, con 500 litros.', { e: 1 }],
          ['Se vacía cuando V es cero: a los veinte minutos.', { c: 1 }, '$500 \\div 25 = 20$'],
          ['Dominio: de 0 a 20 minutos. Rango: de 0 a 500 litros.', { d: 1 }],
          ['Trampa: dar minutos cuando piden el rango, que va en litros.', {}],
        ], 'Dominio en la unidad de lo que entra; rango en la de lo que sale.'),
        xpHaz('fichas', 'Un celular tiene 80 % de batería y gasta 4 % por hora. Pon cuántas horas dura y el mayor valor del rango.', { slots: fila('horas', 'mayor %'), fichas: ['20', '80', '100', '4', '16'], meta: ['20', '80'], alto: 96, pista: 'Divide la batería entre lo que gasta en una hora.' }, '$80 \\div 4 = 20$ h; la batería va de 0 a 80 %.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para $f(x) = (x - 1)(x - 5)$, ¿qué afirmación es correcta?', { figura: { alto: 180, alt: 'El plano cartesiano con la fórmula de f; los cortes y la curva aparecen con la explicación.', dib: figF }, letras: ['A', 'B', 'C', 'D'], paras: [['Corta el eje x en −1 y en −5.'], ['Corta el eje y en 5.'], ['Su valor mínimo es 5.'], ['Corta el eje x en 1 y en 5, y el eje y en −5.']] }, [
        ['Con y igual a cero salen los cortes con el eje x: uno y cinco.', { fig: 1 }, '$x - 1 = 0 \\; o \\; x - 5 = 0$'],
        ['Con x igual a cero sale el corte con el eje y.', { fig: 2 }, '$(-1)(-5) = 5$'],
        ['Esta cambia los signos de los ceros.', { luz: [0], nota: { 0: 'signos' } }],
        ['Esta confunde el corte con el eje y con el punto más bajo.', { luz: [2], nota: { 2: 'mínimo −4' }, fig: 3 }, '$f(3) = 2 \\cdot (-2) = -4$'],
        ['Esta tiene los ceros bien y el corte con y mal: media verdad.', { luz: [3], nota: { 3: 'media verdad' } }],
        ['Corta el eje y en cinco: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Eje x: y = 0. Eje y: x = 0. Una opción a medias es falsa.'),
      xpHaz('hoja', '$g(x) = 2x - 8$, con x entre 0 y 10. Subraya la afirmación correcta.', { figura: { alto: 110, alt: 'La recta numérica con el dominio de g marcado, de 0 a 10.', dib: figG }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Corta el eje x en 8.'], ['Su rango va de −8 a 12.'], ['Su dominio va de −8 a 12.'], ['Corta el eje y en 4.']], pista: 'Calcula g en los bordes del dominio y donde vale cero.' }, '$g(0) = -8$ y $g(10) = 12$.')],
    cierre: 'Una salida por entrada; dominio lo que entra, rango lo que sale, y cada corte con su cero.',
  });
}
;
//#archivo js/explora-icf-ma-11.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U, red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const L = [[1, 1], [3, 1], [1, 3]], poli = (K, ps, c) => K.p(ps.map(([a, b]) => [X(a), Y(b)]), c);
  // Triángulo y su imagen: t traslada, e refleja en y, g gira, k amplía.
  const mov = (v, K) => { const q = v.g * Math.PI / 180, f = ([a, b]) => { let m = a * v.k + v.dx, n = b * v.k + v.dy; m *= v.e; return [m * Math.cos(q) - n * Math.sin(q), m * Math.sin(q) + n * Math.cos(q)]; }; return red(K) + poli(K, L, 'fa') + poli(K, L.map(f), 'fg') + K.t(170, 204, v.t, 'ta'); };
  // Torres vistas.
  const H = [[1, 2], [3, 1]];
  const torres = (v, K) => { let s = ''; for (let r = 1; r >= 0; r--) for (let c = 1; c >= 0; c--) for (let z = 0; z < H[r][c]; z++) s += K.caja(K.iso([96, 150], 26, c, r, z), 26, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); return s + K.f(v.f, [3, 2].map((n, c) => Array.from({ length: n }, (_, z) => K.r(232 + c * 32, 130 - z * 32, 30, 30, 'fa', 2)).join('')).join('') + K.t(263, 182, 'de frente', 's ta')) + K.t(170, 202, v.t, 'ta'); };
  // Tira de cuatro y dos tapas; d enciende las opuestas.
  const CE = [['1', 1, 1], ['2', 2, 1], ['3', 3, 1], ['4', 4, 1], ['5', 2, 0], ['6', 2, 2]], molde = (v, K) => CE.map(([t, c, f], i) => { const par = [0, 2].includes(i) ? v.a : [1, 3].includes(i) ? v.b : v.c; return K.r(40 + c * 46, 14 + f * 46, 44, 44, par > 0.5 ? (i < 2 || i === 4 || i > 0 ? ['fa', 'fg', 'fa', 'fg', 'ff', 'ff'][i] : 'fc') : 'fc', 3) + K.t(62 + c * 46, 42 + f * 46, t, 'b'); }).join('') + K.t(170, 176, v.t, 'ta');
  // Plano polar: giro g y pasos r.
  const polar = (v, K) => { const q = K.at(150, 100, v.r * 24, v.g); return [1, 2, 3].map(i => K.arc(150, 100, i * 24, 0, 360, 'lr')).join('') + K.l(70, 100, 260, 100, 'lm') + K.l(150, 20, 150, 180, 'lm') + K.arc(150, 100, 18, 0, Math.max(0.3, v.g), 'lo gr') + K.l(150, 100, ...q, 'la gr') + K.c(...q, 6, 'fF') + K.t(170, 202, v.t, 'ta'); };
  // Cuatro cuerpos y sus moldes: las piezas se abren desde la base.
  const desarrollos = (v, K) => {
    const fin = v.ok > 0.5, rot = (x, y, s, f) => K.t(x, y, s, f > 0.5 ? (fin ? 's tg' : 's ta') : 's tm');
    let h = rot(85, 112, fin ? 'prisma: 5 caras' : v.a > 0.5 ? 'prisma: 3 rectángulos' : 'prisma', v.a) +
      rot(255, 112, fin ? 'pirámide: 5 caras' : v.b > 0.5 ? 'pirámide: 4 triángulos' : 'pirámide', v.b) +
      rot(85, 232, fin ? 'cilindro: 3 piezas' : v.c > 0.5 ? 'cilindro: 2 círculos' : 'cilindro', v.c) +
      rot(255, 232, fin ? 'cono: 2 piezas' : v.d > 0.5 ? 'cono: 1 sector' : 'cono', v.d);
    const a = v.a, w = 30 * a;
    h += K.f(a, K.r(70 - w, 34, 30, 36, 'fa', 2) + K.r(70 + w, 34, 30, 36, 'fa', 2) + K.r(70, 34, 30, 36, 'fa', 2) +
      K.p([[70, 34], [100, 34], [85, 34 - 26 * a]], 'fg') + K.p([[70, 70], [100, 70], [85, 70 + 26 * a]], 'fg'));
    const b = 26 * v.b;
    h += K.f(v.b, K.p([[237, 36], [273, 36], [255, 36 - b]], 'fa') + K.p([[237, 72], [273, 72], [255, 72 + b]], 'fa') +
      K.p([[237, 36], [237, 72], [237 - b, 54]], 'fa') + K.p([[273, 36], [273, 72], [273 + b, 54]], 'fa') + K.r(237, 36, 36, 36, 'fg', 0));
    const c = v.c;
    h += K.f(c, K.c(85, 163 - 26 * c, 13, 'fg') + K.c(85, 171 + 26 * c, 13, 'fg') + K.r(44, 150, 82, 34, 'fa', 2));
    const d = v.d;
    h += K.f(d, K.sec(255, 130, 54, 270 - 60 * d, 270 + 60 * d, 'fa') + K.c(255, 166 + 36 * d, 18, 'fg'));
    return h;
  };
  // Dos puntos: se resta para hallar los lados y se promedia para el medio.
  const restas = (v, K) => {
    const X = x => 36 + x * 18, Y = y => 220 - y * 18;   // la misma escala en los dos ejes
    let h = '';
    for (let i = 1; i <= 9; i++) h += K.l(X(i), Y(0), X(i), Y(11), 'ls');
    for (let j = 1; j <= 11; j++) h += K.l(X(0), Y(j), X(9), Y(j), 'ls');
    h += K.l(X(0), Y(0), X(9) + 6, Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(11) - 6, 'lm');
    const c = v.c;
    h += K.f(c, K.l(X(1), Y(2), X(1 + 6 * c), Y(2), 'la gr') + K.l(X(7), Y(2), X(7), Y(2 + 8 * c), 'lg gr') + K.t(X(4), Y(2) + 17, '6', 'b ta') + K.t(X(7) + 8, Y(5), '8', 'b tg', 'start'));
    h += K.f(v.h, K.l(X(1), Y(2), X(1 + 6 * v.h), Y(2 + 8 * v.h), 'lf gr') + K.t(X(4) - 12, Y(6) - 8, '10', 'b tf', 'end'));
    h += K.f(v.p, VV.punto(X(1), Y(2), 'fA', 5) + VV.punto(X(7), Y(10), 'fA', 5) + K.t(X(1) - 4, Y(2) + 17, '(1, 2)', 's', 'start') + K.t(X(7), Y(10) - 12, '(7, 10)', 's'));
    h += K.f(v.m, K.c(X(1 + 3 * v.m), Y(2 + 4 * v.m), 7, 'fG') + K.t(X(4) + 11, Y(6) + 15, '(4, 6)', 's tg', 'start'));
    return h + K.f(v.r, K.t(292, 70, 'restar', 's tm') + K.t(292, 92, '6 y 8', 'b ta') + K.t(292, 140, 'promediar', 's tm') + K.t(292, 162, '(4, 6)', 'b tg'));
  };
  // Una sala en perspectiva: derecha, fondo y altura hasta el bombillo.
  const sala = (v, K) => {
    const I = (x, y, z) => K.iso([146, 200], 20, x, y, z), L = (a, b, cls) => K.l(a[0], a[1], b[0], b[1], cls), p = I(v.x, v.y, v.z);
    let h = K.p([I(0, 0, 0), I(5, 0, 0), I(5, 4, 0), I(0, 4, 0)], 'fc');
    [[5, 0], [5, 4], [0, 4]].forEach(([x, y]) => { h += L(I(x, y, 0), I(x, y, 6), 'ls'); });
    h += L(I(0, 0, 6), I(5, 0, 6), 'ls') + L(I(5, 0, 6), I(5, 4, 6), 'ls') + L(I(5, 4, 6), I(0, 4, 6), 'ls') + L(I(0, 4, 6), I(0, 0, 6), 'ls');
    h += L(I(0, 0, 0), I(5.5, 0, 0), 'lm') + L(I(0, 0, 0), I(0, 4.6, 0), 'lm') + L(I(0, 0, 0), I(0, 0, 6), 'lm') +
      K.t(I(5.5, 0, 0)[0] + 8, I(5.5, 0, 0)[1] + 4, 'x', 's tm') + K.t(I(0, 4.6, 0)[0] - 8, I(0, 4.6, 0)[1] + 4, 'y', 's tm') + K.t(I(0, 0, 6)[0] - 10, I(0, 0, 6)[1] + 4, 'z', 's tm');
    if (v.x > 0.05) h += L(I(0, 0, 0), I(v.x, 0, 0), 'la gr') + K.f(v.x / 4, K.t(I(2, 0, 0)[0] + 10, I(2, 0, 0)[1] + 18, Math.round(v.x), 'b ta'));
    if (v.y > 0.05) h += L(I(v.x, 0, 0), I(v.x, v.y, 0), 'lg gr') + K.f(v.y / 2, K.t(I(4, 1, 0)[0] + 14, I(4, 1, 0)[1] - 3, Math.round(v.y), 'b tg'));
    if (v.z > 0.05) h += L(I(v.x, v.y, 0), p, 'lf gr') + K.f(v.z / 5, K.t(I(4, 2, 2.5)[0] + 10, I(4, 2, 2.5)[1] + 4, Math.round(v.z), 'b tf', 'start'));
    h += K.f(v.d, L(I(0, 0, 0), I(4 * v.d, 2 * v.d, 5 * v.d), 'd') + K.t(I(2, 1, 2.5)[0] - 8, I(2, 1, 2.5)[1] - 2, '≈ 6.7', 's', 'end'));
    h += K.f(v.b, `<g class="xv-flota">${VV.punto(p[0], p[1], 'fG', 7)}</g>`);
    return h + K.t(292, 100, '(x, y, z)', 's tm') + K.t(292, 124, `(${Math.round(v.x)}, ${Math.round(v.y)}, ${Math.round(v.z)})`, 'b ta');
  };

  xpLec('icf-ma-espacio-1', [
    ['Trasladar y reflejar',
      xpMira('dibujo', 'Empecemos por la idea: **trasladar** mueve todo igual; **reflejar** pasa al otro lado.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Este triángulo está arriba a la derecha.', {}],
        ['Se traslada: cada punto se mueve lo mismo.', { dx: -4, dy: -3, t: '4 a la izquierda, 3 abajo' }],
        ['A cada coordenada se le suma lo suyo.', {}, '$(1, 1) \\to (-3, -2)$'],
        ['Ahora se refleja en el eje vertical.', { dx: 0, dy: 0, e: -1, t: 'reflejo en el eje y' }],
        ['Queda igual de lejos: la x cambia de signo.', {}, '$(3, 1) \\to (-3, 1)$'],
      ], 'Trasladar suma; reflejar cambia un signo.'),
      xpHaz('fichas', 'Pon la imagen de (2, −1) al trasladarlo 3 arriba, y al reflejarlo en el eje x.', { slots: fila('trasladado', 'reflejado'), fichas: ['(2, 2)', '(2, 1)', '(5, −1)', '(−2, −1)'], meta: ['(2, 2)', '(2, 1)'], alto: 96, pista: 'Arriba cambia la y; el eje x cambia su signo.' }, '$-1 + 3 = 2$ y $-1$ pasa a 1.')],
    ['Rotar',
      xpMira('dibujo', 'Segunda idea: al **rotar**, cada punto gira sin cambiar su **distancia** al centro.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['El centro está en el origen.', {}],
        ['Un cuarto de vuelta contra el reloj.', { g: 90, t: '90°' }, '$(3, 1) \\to (-1, 3)$'],
        ['Media vuelta: cambian los dos signos.', { g: 180, t: '180°' }, '$(3, 1) \\to (-3, -1)$'],
        ['Tres cuartos de vuelta.', { g: 270, t: '270°' }],
        ['Los lados y los ángulos no cambiaron.', {}],
      ], 'Gira sin cambiar de tamaño ni de forma.'),
      xpHaz('fichas', 'Pon la imagen de (0, 5) con 90° contra el reloj y con 180°.', { slots: fila('90°', '180°'), fichas: ['(−5, 0)', '(0, −5)', '(5, 0)', '(0, 5)'], meta: ['(−5, 0)', '(0, −5)'], alto: 96, pista: 'Lo de arriba pasa a la izquierda.' }, 'Un cuarto: a la izquierda; media vuelta: abajo.')],
    ['Homotecia',
      xpMira('dibujo', 'Tercera idea: la **homotecia** multiplica las distancias al **centro**.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Factor uno: queda igual.', { t: 'factor 1' }],
        ['Con la mitad, todo se encoge.', { k: 0.5, t: 'factor 0.5' }, '$(3, 1) \\to (1.5, 0.5)$'],
        ['Con 1.3, se agranda.', { k: 1.3, t: 'factor 1.3' }],
        ['Con factor negativo, pasa al otro lado.', { k: -1, t: 'factor −1' }],
        ['Los lados van por el factor; el área, por su cuadrado.', {}],
      ], 'Lados por k; área por k al cuadrado.'),
      xpHaz('fichas', 'Un cuadrado de lado 3 se amplía con factor 2. Pon el lado y el área nuevos.', { slots: fila('lado', 'área'), fichas: ['6', '36', '18', '9', '5'], meta: ['6', '36'], alto: 96, pista: 'Halla el lado y después el área.' }, '$3 \\cdot 2 = 6$ y $6 \\cdot 6 = 36$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un punto (4, 0) gira 90° contra el reloj y luego se traslada 2 a la derecha. Subraya dónde queda.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(6, 4)'], ['(2, 4)'], ['(−2, 4)']], pista: 'Haz un movimiento a la vez.' }, '$(4, 0) \\to (0, 4) \\to (2, 4)$.')],
  ], 'Sumar, cambiar signos, girar y multiplicar.');

  xpLec('icf-ma-espacio-2', [
    ['Vistas',
      xpMira('dibujo', 'Empecemos por la idea: de cada lado solo se ve la torre **más alta**.', { dib: torres, v: { f: 0, t: '' }, alto: 210 }, [
        ['Hay cuatro torres: dos adelante y dos atrás.', {}],
        ['Adelante miden uno y dos.', { t: 'adelante: 1 y 2' }],
        ['Atrás miden tres y uno.', { t: 'atrás: 3 y 1' }],
        ['De frente se ven tres y dos.', { f: 1, t: 'la más alta de cada columna' }],
        ['En total hay siete cubos.', {}, '$1 + 2 + 3 + 1 = 7$'],
      ], 'La vista muestra la más alta; el total suma todas.'),
      xpHaz('fichas', 'Una columna tiene torres de 4, 2 y 1. Pon lo que se ve de frente y los cubos que tiene.', { slots: fila('se ve', 'tiene'), fichas: ['4', '7', '2', '1', '8'], meta: ['4', '7'], alto: 96, pista: 'La más alta y la suma.' }, 'Se ve la de 4; hay $4 + 2 + 1 = 7$.')],
    ['Desarrollos',
      xpMira('dibujo', 'Segunda idea: en un molde, **salta una** cara para hallar la **opuesta**.', { dib: molde, v: { a: 0, b: 0, c: 0, t: '' }, alto: 186 }, [
        ['Cuatro caras en fila dan la vuelta.', {}],
        ['La primera y la tercera quedan opuestas.', { a: 1, t: '1 frente a 3' }],
        ['La segunda y la cuarta también.', { b: 1, t: '2 frente a 4' }],
        ['Las tapas, una frente a la otra.', { c: 1, t: '5 frente a 6' }],
        ['Dos caras opuestas nunca se tocan.', {}],
      ], 'En fila, salta una.'),
      xpHaz('hoja', 'En una tira M-N-O-P de un cubo, subraya la opuesta de **N**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['M'], ['O'], ['P']], pista: 'Salta una cara.' }, 'N, se salta O, y sigue P.')],
    ['Otros cuerpos',
      xpMira('dibujo', 'Tercera idea: cada cuerpo tiene su **molde**.', { dib: desarrollos, v: { a: 0, b: 0, c: 0, d: 0, ok: 0 }, alto: 240 }, [
        ['Un rectángulo por cada lado de la base.', { a: 1 }],
        ['Un triángulo por cada lado de la base.', { b: 1 }],
        ['El rectángulo da la vuelta al círculo.', { c: 1 }],
        ['El sector se cierra en punta.', { d: 1 }],
        ['Al doblarlo no debe sobrar ni faltar cara.', { ok: 1 }],
      ], 'Cuenta bases y caras.'),
      xpHaz('fichas', 'Prisma de base hexagonal. Pon cuántos hexágonos y cuántos rectángulos lleva su molde.', { slots: fila('hexágonos', 'rectángulos'), fichas: ['2', '6', '1', '8', '4'], meta: ['2', '6'], alto: 96, pista: 'Dos bases y una cara por lado.' }, 'Dos bases y seis caras.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De frente se ve un rectángulo y desde arriba un círculo. Subraya el cuerpo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cilindro'], ['Cono'], ['Esfera']], pista: 'Descarta por la vista de frente.' }, 'El cono se vería como triángulo y la esfera, como círculo.')],
  ], 'La más alta, salta una y cada cuerpo con su molde.');

  xpLec('icf-ma-espacio-3', [
    ['Cartesianas',
      xpMira('dibujo', 'Empecemos por la idea: con **restas** se hallan lados y con **promedios**, el medio.', { dib: restas, v: { p: 0, c: 0, h: 0, m: 0, r: 0 }, alto: 238 }, [
        ['Dos puntos en el plano.', { p: 1 }],
        ['Se restan las x y se restan las y.', { c: 1 }, '$7 - 1 = 6, \\; 10 - 2 = 8$'],
        ['Con Pitágoras sale la distancia.', { h: 1 }, '$\\sqrt{36 + 64} = 10$'],
        ['Con promedios, el punto medio.', { m: 1 }, '$\\tfrac{1 + 7}{2} = 4$'],
        ['Restar para medir, promediar para el medio.', { r: 1 }],
      ], 'Restar para medir; promediar para el medio.'),
      xpHaz('fichas', 'De (2, 1) a (5, 5). Pon la distancia y la x del punto medio.', { slots: fila('distancia', 'x del medio'), fichas: ['5', '3.5', '7', '3', '4'], meta: ['5', '3.5'], alto: 96, pista: 'Los lados miden 3 y 4.' }, '$\\sqrt{9 + 16} = 5$ y $\\tfrac{2 + 5}{2} = 3.5$.')],
    ['Polares',
      xpMira('dibujo', 'Segunda idea: en **polares** se **gira** y se **camina**.', { dib: polar, v: { g: 0, r: 2, t: '' }, alto: 210 }, [
        ['Se empieza mirando a la derecha.', { t: '2 pasos a 0°' }],
        ['Un cuarto de vuelta: arriba.', { g: 90, t: '2 pasos a 90°' }],
        ['Media vuelta: a la izquierda.', { g: 180, r: 3, t: '3 pasos a 180°' }],
        ['Se gira contra el reloj.', { g: 225, t: '3 pasos a 225°' }],
        ['Una vuelta más no cambia nada.', {}, '$225 + 360 = 585$'],
      ], 'Giro desde la derecha y pasos.'),
      xpHaz('hoja', 'Subraya el punto polar de (0, 7).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['7 pasos a 0°'], ['7 pasos a 90°'], ['90 pasos a 7°']], pista: '¿Hacia dónde está?' }, 'Está arriba: un cuarto de vuelta.')],
    ['En el espacio',
      xpMira('dibujo', 'Tercera idea: en **3D** se agrega la **altura**, z.', { dib: sala, v: { b: 0, x: 0, y: 0, z: 0, d: 0 }, alto: 218 }, [
        ['Un bombillo está en una sala.', { b: 1 }],
        ['Cuatro metros hacia la derecha.', { x: 4 }],
        ['Dos metros hacia el fondo.', { y: 2 }],
        ['Y cinco de altura.', { z: 5 }, '$(4, 2, 5)$'],
        ['La distancia suma tres cuadrados.', { d: 1 }, '$\\sqrt{16 + 4 + 25}$'],
      ], 'Derecha, fondo y altura.'),
      xpHaz('fichas', 'De (0, 0, 0) a (2, 6, 9). Pon la suma de los cuadrados y la distancia.', { slots: fila('suma', 'distancia'), fichas: ['121', '11', '17', '81', '9'], meta: ['121', '11'], alto: 96, pista: 'Suma 4, 36 y 81.' }, '$\\sqrt{121} = 11$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un barco está a 8 pasos, a 270° del faro. Subraya dónde está.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Al norte (arriba)'], ['Al oeste (izquierda)'], ['Al sur (abajo)']], pista: 'Tres cuartos de vuelta desde la derecha.' }, 'Derecha, arriba, izquierda, abajo.')],
  ], 'Restar, girar y agregar la altura.');
}
;
//#archivo js/explora-icf-ma-11-pasos.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde ubicar un
// punto, contar caras y medir con restas hasta los movimientos, vistas y distancias que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const sg = n => String(n).replace('-', '−');
  // Cuadrícula de −4 a 4 con un punto (px, py) y sus guías.
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U;
  const red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const punto = (v, K) => red(K) + K.l(X(v.px), Y(0), X(v.px), Y(v.py), 'lg d') + K.l(X(0), Y(v.py), X(v.px), Y(v.py), 'lg d') +
    K.c(X(v.px), Y(v.py), 6, 'fF') + K.t(170, 198, v.t || '', 'ta');
  // Cubo grande con una cara (c), una arista (a) y un vértice (p) resaltados.
  const cubo = (v, K) => {
    const o = [150, 160], u = 64, I = (x, y, z) => K.iso(o, u, x, y, z);
    return K.caja(o, u, 1, 1, 1, 'fa', false) + K.f(v.c, K.p([I(0, 0, 1), I(1, 0, 1), I(1, 1, 1), I(0, 1, 1)], 'fg')) +
      K.f(v.a, K.l(...I(0, 0, 0), ...I(0, 0, 1), 'lo gr')) + K.f(v.p, K.c(...I(0, 0, 1), 7, 'fF')) + K.t(170, 196, v.t || '', 'ta');
  };
  // Dos moldes de seis cuadrados: la cruz (a) y la fila (b); x tacha la fila.
  const moldes = (v, K) => {
    const q = (x, y, cls) => K.r(x, y, 22, 22, cls, 2);
    let h = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]].map(([c, f]) => q(30 + c * 24, 30 + f * 24, v.a ? 'fg' : 'fc')).join('');
    h += Array.from({ length: 6 }, (_, i) => q(182 + i * 24, 54, v.b ? 'fa' : 'fc')).join('');
    return h + K.f(v.a, K.t(78, 122, 'cierra', 's tg')) + K.f(v.b, K.t(254, 122, 'no cierra', 's ta')) +
      K.f(v.x, K.l(178, 50, 330, 80, 'lo gr') + K.l(178, 80, 330, 50, 'lo gr')) + K.t(170, 150, v.t || '', 'ta');
  };
  // Torre de cubos (columnas de 3, 1 y 1) y cuatro vistas posibles; n: rótulo de cada vista.
  const VI = [[3, 1, 1], [1, 1, 1], [1, 1, 3], [5]];
  const vistas = (v, K) => {
    let h = '';
    [[2, 0], [1, 0], [0, 0], [0, 1], [0, 2]].forEach(([c, z]) => { h += K.caja(K.iso([40, 140], 22, c, 0, z), 22, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); });
    VI.forEach((cols, i) => {
      const ox = 146 + (i % 2) * 98, oy = 8 + Math.floor(i / 2) * 92;
      h += K.r(ox, oy, 92, 86, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 86, oy + 18, (v.n || [])[i] || '', 's tm', 'end');
      cols.forEach((n, c) => { for (let z = 0; z < n; z++) h += K.r(ox + 26 + c * 14, oy + 70 - z * 11, 13, 10, 'fa', 1); });
    });
    return h + K.t(70, 178, v.t || '', 's ta');
  };
  // Cuadrícula de 0 a 8: de (1, 1) a (3, 5) en escalera (h, vv) y en línea recta (d).
  const G = x => 90 + x * 20, H = y => 180 - y * 20;
  const escalera = (v, K) => {
    let h = '';
    for (let i = 0; i <= 8; i++) h += K.l(G(i), H(0), G(i), H(8), i ? 'lr' : 'lm') + K.l(G(0), H(i), G(8), H(i), i ? 'lr' : 'lm');
    return h + K.c(G(1), H(1), 6, 'fa') + K.c(G(3), H(5), 6, 'fa') + K.t(G(1) - 8, H(1) + 16, '(1, 1)', 's', 'end') + K.t(G(3) + 10, H(5) - 6, '(3, 5)', 's', 'start') +
      K.f(v.h, K.l(G(1), H(1), G(3), H(1), 'lo gr') + K.t(G(2), H(1) + 16, '2', 'b')) +
      K.f(v.vv, K.l(G(3), H(1), G(3), H(5), 'lg gr') + K.t(G(3) + 10, H(3), '4', 'b', 'start')) +
      K.f(v.d, K.l(G(1), H(1), G(3), H(5), 'la gr') + K.t(G(1) - 6, H(3), '√20', 'b ta', 'end'));
  };
  // Polar: 10 m a g grados desde (50, 170), 12 px por metro; x e y encienden las proyecciones.
  const dron = (v, K) => {
    const q = K.at(50, 170, 120, v.g);
    return K.l(30, 170, 320, 170, 'lm') + K.l(50, 20, 50, 186, 'lm') + K.arc(50, 170, 28, 0, Math.max(0.3, v.g), 'lo gr') + K.t(88, 160, `${Math.round(v.g)}°`, 's') +
      K.l(50, 170, q[0], q[1], 'la gr') + K.c(q[0], q[1], 7, 'fF') + K.t(q[0] + 10, q[1] - 6, '10 m', 's', 'start') +
      K.f(v.y, K.l(q[0], q[1], q[0], 170, 'lg d') + K.t(q[0] + 8, (q[1] + 170) / 2, 'altura 5', 's tg', 'start')) +
      K.f(v.x, K.l(50, 178, q[0], 178, 'lo gr') + K.t((50 + q[0]) / 2, 196, 'a la derecha 8.7', 's'));
  };
  // El punto (2, 1) con dos órdenes de los mismos movimientos: una recta para cada orden.
  const ordenes = (v, K) => {
    const Q = x => 170 + x * 25;
    const recta = y => {
      let s = K.l(14, y, 326, y, 'lm') + K.l(170, y - 30, 170, y + 8, 'lm d');
      for (let i = -5; i <= 5; i++) s += K.l(Q(i), y - 3, Q(i), y + 3, 'lm') + K.t(Q(i), y + 18, K.sig(i), 's tm');
      return s + `<circle class="xl lm" cx="${Q(2)}" cy="${y - 8}" r="6"/>`;
    };
    const arco = (a, b, y, alto) => `<path class="xl lf d" d="M${Q(a)} ${y} Q${(Q(a) + Q(b)) / 2} ${y - alto} ${Q(b)} ${y}"/>` + K.l(Q(b), y, Q(b) + 9, y - 2, 'lf') + K.l(Q(b), y, Q(b) + 4, y - 9, 'lf');
    let h = K.t(14, 22, '1: reflejar, luego correr', 's ta', 'start') + recta(78) + K.t(Q(2) + 9, 64, '(2, 1)', 's tm', 'start');
    h += K.f(v.h, arco(2, -2, 66, 46) + K.c(Q(-2), 70, 6, 'fa') + VV.flecha(Q(-2) + 8, 70, Q(1) - 8, 70, 'la gr', { fluye: true }) + K.t(Q(-2) - 10, 66, '(−2, 1)', 's tm', 'end') + K.t(Q(1), 119, '(1, 1)', 'b ta'));
    h += VV.punto(Q(v.a), 70, 'fA', 6);
    h += K.t(14, 138, '2: correr, luego reflejar', 's tg', 'start') + recta(178) + K.t(Q(2) - 9, 168, '(2, 1)', 's tm', 'end');
    h += K.f(v.c, VV.flecha(Q(2) + 8, 170, Q(5) - 8, 170, 'lg gr', { fluye: true }) + K.t(Q(5), 158, '(5, 1)', 's tm'));
    h += K.f(v.r, arco(5, -5, 166, 40) + K.t(Q(-5) + 6, 222, '(−5, 1)', 'b tg')) + VV.punto(Q(v.b), 170, 'fG', 6);
    return h + K.f(v.f, K.t(214, 222, 'dos lugares distintos', 'tf'));
  };

  // Figuras de «Así lo pregunta el examen» (escena hoja): los datos del problema, sin la respuesta.
  // Lección 1, muestra: el triángulo y su imagen en la cuadrícula de −4 a 4; n enciende la prueba de cada opción.
  const TRI = [[1, 1], [4, 1], [1, 3]], TRI2 = [[-1, 1], [-4, 1], [-1, 3]];
  const enR = P => P.map(([x, y]) => [X(x), Y(y)]);
  const triExamen = (K, n) => {
    let h = red(K) + K.t(X(4) + 6, Y(0) + 4, 'x', 's tm', 'start') + K.t(X(0), Y(4) - 6, 'y', 's tm');
    h += K.p(enR(TRI2), 'fa') + K.p(enR(TRI), 'fg') + K.t(X(2.2), Y(-0.6), 'antes', 's tg') + K.t(X(-2.2), Y(-0.6), 'después', 's ta');
    if (n === 1) h += K.p(enR(TRI.map(([x, y]) => [x - 2, y])), 'fn d') + K.ar(X(4), Y(3.4), X(2), Y(3.4), 'lf gr') + K.t(X(3), Y(3.65), '−2', 's tf');
    if (n === 2) h += K.p(enR(TRI.map(([x, y]) => [-x, -y])), 'fn d') + K.t(X(-2.5), Y(-3.6), 'media vuelta', 's tf');
    if (n === 3) h += K.p(enR(TRI.map(([x, y]) => [x, -y])), 'fn d') + K.t(X(2.5), Y(-3.6), 'reflejo en x', 's tf');
    if (n === 4) h += K.l(X(0), Y(-4), X(0), Y(4), 'la gr') + TRI.map(([x, y]) => K.l(X(x), Y(y), X(-x), Y(y), 'lo d')).join('');
    return h;
  };
  // Lección 1, «Tu turno»: el cuadrado de lado 2 y el de lado 6, en una cuadrícula de 0 a 9.
  const QX = x => 92 + x * 17, QY = y => 176 - y * 17;
  const cuadExamen = K => {
    let h = '';
    for (let i = 0; i <= 9; i++) h += K.l(QX(i), QY(0), QX(i), QY(9), i ? 'lr' : 'lm') + K.l(QX(0), QY(i), QX(9), QY(i), i ? 'lr' : 'lm');
    [3, 6, 9].forEach(i => { h += K.t(QX(i), QY(0) + 15, i, 's tm') + K.t(QX(0) - 6, QY(i) + 4, i, 's tm', 'end'); });
    h += K.r(QX(3), QY(9), 6 * 17, 6 * 17, 'fa', 0) + K.r(QX(1), QY(3), 2 * 17, 2 * 17, 'fg', 0);
    h += K.c(QX(1), QY(1), 5, 'fk') + K.c(QX(3), QY(3), 5, 'fk');
    return h + K.t(QX(1) + 8, QY(1) + 16, '(1, 1)', 's tg', 'start') + K.t(QX(3) + 8, QY(3) + 16, '(3, 3)', 's ta', 'start') + K.t(QX(0) - 6, QY(0) + 15, '0', 's tm', 'end');
  };
  // Lección 2, «Tu turno»: la fila de 4 cubos con uno encima del segundo, y el ojo que mira de frente.
  const filaExamen = K => {
    const o = [112, 150], u = 26;
    let h = '';
    [[3, 0], [2, 0], [1, 0], [1, 1], [0, 0]].forEach(([c, z]) => { h += K.caja(K.iso(o, u, c, 0, z), u, 1, 1, 1, z ? 'cu b' : 'cu', false); });
    const E = K.iso(o, u, 2, -2.6, 0.3), A = K.iso(o, u, 2, -0.3, 0.5);
    return h + K.l(E[0], E[1], A[0], A[1], 'lm d') + K.c(E[0], E[1], 8, 'fc') + K.c(E[0], E[1], 3.5, 'fk') + K.t(E[0] + 14, E[1] + 4, 'de frente', 's tm', 'start');
  };
  // Lección 3: la esquina del cuarto en perspectiva (x a la derecha, y al fondo, z arriba).
  const esquina = (K, P, L, gancho) => {
    const O = P(0, 0, 0), F = P(gancho[0], gancho[1], 0), B = P(...gancho), Xe = P(gancho[0], 0, 0);
    let h = K.p([O, P(L[0], 0, 0), P(L[0], L[1], 0), P(0, L[1], 0)], 'fc');
    h += K.l(...O, ...P(L[0], 0, 0), 'lm') + K.l(...O, ...P(0, L[1], 0), 'lm') + K.l(...O, ...P(0, 0, L[2]), 'lm');
    h += K.t(P(L[0], 0, 0)[0] + 6, P(L[0], 0, 0)[1] + 4, 'x', 's tm', 'start') +K.t(P(0, L[1], 0)[0] + 6, P(0, L[1], 0)[1] - 4, 'y', 's tm', 'start') + K.t(P(0, 0, L[2])[0] - 8, P(0, 0, L[2])[1] + 4, 'z', 's tm', 'end');
    h += K.l(...O, ...Xe, 'lm d') + K.l(...Xe, ...F, 'lm d') + K.l(...F, ...B, 'lm d') + `<ellipse class="xf fM" cx="${K.n(F[0])}" cy="${K.n(F[1])}" rx="7" ry="3"/>`;
    h += K.t((O[0] + Xe[0]) / 2, O[1] + 16, gancho[0], 's tm') + K.t((Xe[0] + F[0]) / 2 - 6, (Xe[1] + F[1]) / 2 - 2, gancho[1], 's tm', 'end') + K.t(F[0] + 8, (F[1] + B[1]) / 2 + 4, gancho[2], 's tm', 'start');
    return { h: h + K.c(...O, 4, 'fk') + K.t(O[0] - 8, O[1] + 4, '(0, 0, 0)', 's tm', 'end'), O, F, B, Xe };
  };
  const PB = (x, y, z) => [96 + x * 22 + y * 14, 186 - y * 9 - z * 11];
  const bodegaExamen = (K, n) => {
    const e = esquina(K, PB, [5, 5, 13], [3, 4, 12]);
    let h = e.h;
    if (n === 1) h += K.pl([e.O, e.Xe, e.F, e.B], 'lo gr') + K.t(330, 64, '3 + 4 + 12,', 's tf', 'end') + K.t(330, 80, 'por las aristas', 's tf', 'end');
    if (n === 2) h += K.l(...e.O, ...e.F, 'lg gr') + K.t((e.O[0] + e.F[0]) / 2 - 4, (e.O[1] + e.F[1]) / 2 - 6, '5', 'b tg', 'end');
    if (n >= 3) h += K.l(...e.O, ...e.B, 'la gr');
    if (n === 4) h += K.t((e.O[0] + e.B[0]) / 2 - 8, (e.O[1] + e.B[1]) / 2, '13', 'b ta', 'end');
    return h + K.r(e.B[0] - 9, e.B[1] - 9, 18, 18, 'fg', 3) + K.t(e.B[0] + 14, e.B[1] + 4, '(3, 4, 12)', 's ta', 'start');
  };
  const PC = (x, y, z) => [86 + x * 22 + y * 14, 172 - y * 9 - z * 14];
  const cableExamen = K => {
    const e = esquina(K, PC, [7, 3, 6], [6, 2, 3]);
    return e.h + K.l(...e.O, ...e.B, 'la') + K.c(e.B[0], e.B[1], 5, 'fg') + K.t(e.B[0] + 4, e.B[1] - 12, '(6, 2, 3)', 's ta');
  };

  xpAmplia('icf-ma-espacio-1', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: ubicar un punto',
        xpMira('dibujo', 'Para mover figuras hay que saber **ubicar** puntos: cada uno tiene dos números, primero x y después y.', { dib: punto, v: { px: 0, py: 0, t: '(0, 0): el centro' }, alto: 206 }, [
          ['En «Tales y semejanza» viste figuras con la misma forma y distinto tamaño.', {}],
          ['El punto (2, 3) está dos a la derecha y tres arriba del centro.', { px: 2, py: 3, t: '(2, 3)' }],
          ['Los negativos van a la izquierda o hacia abajo.', { px: -3, py: -1, t: '(−3, −1)' }],
          ['El primer número siempre es el de los lados; el segundo, el de altura.', { px: 1, py: -2, t: '(1, −2)' }],
          ['Mover una figura es cambiar los números de sus puntos.', { px: 3, py: -2, t: '(1, −2) → (3, −2)' }],
        ], 'Primero x (lados) y después y (altura); los negativos van a la izquierda o abajo.'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(-2, 3)$.', { dib: punto, v: { px: 1, py: -1, t: '' }, alto: 206, metas: { px: -2, py: 3 },
          manijas: [{ k: ['px', 'py'], min: -4, max: 4, paso: 1, en: v => [X(v.px), Y(v.py)], de: (x, y) => [(x - 170) / U, (100 - y) / U] }],
          dice: v => `Está en (${sg(v.px)}, ${sg(v.py)}).`, pista: 'Dos a la izquierda y tres arriba.' }, '$(-2, 3)$: dos a la izquierda, tres arriba.')],
    ],
    despues: [
      ['Más difícil: el orden de los movimientos',
        xpMira('dibujo', 'Con **dos** movimientos seguidos, el **orden** puede cambiar el resultado. Punto (2, 1).', { dib: ordenes, v: { a: 2, h: 0, c: 0, b: 2, r: 0, f: 0 }, alto: 232 }, [
          ['Orden 1: reflejar en el eje y y luego correr 3 a la derecha.', { a: -2 }],
          ['Reflejar da (−2, 1); correr tres da (1, 1).', { a: 1, h: 1 }, '$-2 + 3 = 1$'],
          ['Orden 2: primero correr 3 a la derecha da (5, 1).', { b: 5, c: 1 }],
          ['Y reflejar (5, 1) da (−5, 1): otro lugar.', { b: -5, r: 1 }],
          ['Haz los movimientos uno a la vez y en el orden que dicen.', { f: 1 }],
        ], 'Un movimiento a la vez y en el orden del enunciado.'),
        xpHaz('fichas', 'El punto (3, 2) gira 180° con centro en el origen y luego baja 4. Pon el punto tras el giro y el final.', { slots: fila('tras el giro', 'final'), fichas: ['(−3, −2)', '(−3, −6)', '(3, −2)', '(−3, 2)', '(−7, −2)'], meta: ['(−3, −2)', '(−3, −6)'], alto: 96, pista: 'Media vuelta cambia los dos signos; bajar cambia la y.' }, '$(3, 2) \\to (-3, -2) \\to (-3, -6)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un triángulo con vértices (1, 1), (4, 1) y (1, 3) pasa a (−1, 1), (−4, 1) y (−1, 3). ¿Qué movimiento se hizo?', { letras: ['A', 'B', 'C', 'D'], paras: [['Traslación de 2 a la izquierda.'], ['Reflexión en el eje y.'], ['Rotación de 180°.'], ['Reflexión en el eje x.']],
        figura: { alto: 196, alt: 'El triángulo de vértices (1, 1), (4, 1) y (1, 3) y su imagen en (−1, 1), (−4, 1) y (−1, 3), en una cuadrícula.', dib: triExamen } }, [
        ['Compara punto por punto: la x cambia de signo y la y se queda.', { fig: 0 }],
        ['Correr dos a la izquierda sirve para el primer punto, pero no para (4, 1).', { luz: [0], nota: { 0: 'un solo punto' }, fig: 1 }, '$4 - 2 = 2$'],
        ['La media vuelta también cambiaría el signo de la y.', { luz: [2], nota: { 2: 'cambia y' }, fig: 2 }],
        ['El reflejo en el eje x cambiaría la y, no la x.', { luz: [3], nota: { 3: 'cambia y' }, fig: 3 }],
        ['Cambia solo el signo de x: es el reflejo en el eje y.', { luz: [1], nota: { 1: 'sirve' }, fig: 4 }],
      ], 'Revisa todos los vértices, no solo uno.'),
      xpHaz('hoja', 'Un cuadrado de lado 2 con un vértice en (1, 1) pasa a tener lado 6 y ese vértice en (3, 3). Subraya el movimiento.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Traslación de 2 a la derecha y 2 arriba.'], ['Homotecia de factor 3 con centro en el origen.'], ['Rotación de 90°.'], ['Homotecia de factor 2 con centro en el origen.']],
        figura: { alto: 196, alt: 'Un cuadrado de lado 2 con un vértice en (1, 1) y el cuadrado de lado 6 con ese vértice en (3, 3).', dib: cuadExamen }, pista: 'Mira qué pasó con el tamaño, no solo con un vértice.' }, 'El lado pasa de 2 a 6 y $(1, 1) \\to (3, 3)$: factor 3.')],
    cierre: 'Cada movimiento cambia los números de los puntos; hazlos en orden y revisa todos los vértices.',
  });

  xpAmplia('icf-ma-espacio-2', {
    conecta: 'icf-ma-medida-3',
    desde: [
      ['Desde cero: caras, aristas y vértices',
        xpMira('dibujo', 'Un cuerpo sólido tiene **caras** (las partes planas), **aristas** (los bordes) y **vértices** (las esquinas).', { dib: cubo, v: { c: 0, a: 0, p: 0, t: '' }, alto: 204 }, [
          ['En «Volumen y capacidad» contaste cubitos para medir lo que cabe en una caja.', {}],
          ['Las caras son los cuadrados planos: un cubo tiene seis.', { c: 1, t: '6 caras' }],
          ['Donde se juntan dos caras hay una arista: tiene doce.', { a: 1, t: '12 aristas' }],
          ['Donde se juntan tres aristas hay un vértice: tiene ocho.', { p: 1, t: '8 vértices' }],
          ['Desde un solo lado se ven, como máximo, tres caras.', { t: 'se ven 3 de 6' }],
        ], 'Caras planas, aristas en los bordes y vértices en las esquinas.'),
        xpHaz('fichas', 'Una caja de zapatos es un prisma rectangular. Pon cuántas caras y cuántas aristas tiene.', { slots: fila('caras', 'aristas'), fichas: ['6', '12', '8', '4', '24'], meta: ['6', '12'], alto: 96, pista: 'Tiene la misma forma que un cubo, aunque sus lados sean distintos.' }, 'Como el cubo: 6 caras y 12 aristas.')],
    ],
    despues: [
      ['Más difícil: el molde que no cierra',
        xpMira('dibujo', 'No toda figura de seis cuadrados se dobla en un cubo. Compara una **cruz** con una **fila**.', { dib: moldes, v: { a: 0, b: 0, x: 0, t: '' }, alto: 160 }, [
          ['La cruz sí cierra: cuatro dan la vuelta y dos tapan.', { a: 1 }],
          ['Seis en fila no: al dar la vuelta, la quinta cae sobre la primera.', { b: 1, x: 1 }],
          ['Regla útil: más de cuatro en una fila nunca cierra.', { t: 'más de 4 en fila: no' }],
          ['Y las dos tapas deben quedar a lados distintos de la tira.', { t: 'una tapa arriba, otra abajo' }],
        ], 'Cuatro en fila como máximo y una tapa a cada lado.'),
        xpHaz('hoja', 'Subraya el molde que **sí** se dobla en un cubo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fila de 4, con una tapa arriba y otra abajo del segundo cuadrado.'], ['Fila de 5, con una tapa arriba.'], ['Fila de 4, con dos tapas arriba, una junto a la otra.']], pista: 'Más de cuatro en fila no cierra, y dos tapas del mismo lado chocan.' }, 'Es la cruz: cuatro dan la vuelta y las tapas quedan opuestas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una fila de 3 cubos tiene 2 cubos más encima del de la izquierda. ¿Qué se ve **de frente**?', { dib: vistas, v: { n: ['', '', '', ''], t: '' }, alto: 196 }, [
        ['De frente se ve, en cada columna, la torre más alta.', { t: 'columnas: 3, 1 y 1' }],
        ['Esta es la vista desde arriba: tres cuadrados en fila.', { n: ['', 'arriba', '', ''] }],
        ['Esta está al revés: así se vería desde atrás.', { n: ['', 'arriba', 'atrás', ''] }],
        ['Esta apila todos los cubos: suma en vez de mirar.', { n: ['', 'arriba', 'atrás', 'suma'] }],
        ['Columna de tres a la izquierda y dos sueltos: sirve.', { n: ['sirve', 'arriba', 'atrás', 'suma'] }],
      ], 'Cada vista muestra la torre más alta de cada columna, desde su lado.'),
      xpHaz('hoja', 'Una fila de 4 cubos tiene 1 cubo más encima del **segundo** desde la izquierda. Subraya las alturas que se ven de frente, de izquierda a derecha.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['1, 2, 1, 1'], ['1, 1, 2, 1'], ['2, 1, 1, 1'], ['5']],
        figura: { alto: 170, alt: 'Una fila de 4 cubos con un cubo más encima del segundo desde la izquierda, y un ojo que la mira de frente.', dib: filaExamen }, pista: 'Cuenta columna por columna, de izquierda a derecha.' }, 'Solo la segunda columna tiene dos cubos.')],
    cierre: 'Caras, aristas y vértices; cada vista muestra la torre más alta, y no todo molde se dobla en cubo.',
  });

  xpAmplia('icf-ma-espacio-3', {
    conecta: 'icf-ma-espacio-1',
    desde: [
      ['Desde cero: medir con restas',
        xpMira('dibujo', 'Para medir entre dos puntos se camina en **escalera** y después se usa **Pitágoras**.', { dib: escalera, v: { h: 0, vv: 0, d: 0 }, alto: 196 }, [
          ['En la lección de movimientos ubicaste puntos con dos números en el plano.', {}],
          ['A la derecha se camina dos: tres menos uno.', { h: 1 }, '$3 - 1 = 2$'],
          ['Hacia arriba se camina cuatro: cinco menos uno.', { vv: 1 }, '$5 - 1 = 4$'],
          ['La línea recta es la hipotenusa de ese triángulo.', { d: 1 }, '$\\sqrt{2^2 + 4^2} = \\sqrt{20}$'],
          ['Mide un poco menos de cinco: la raíz no siempre es exacta.', {}, '$\\sqrt{20} \\approx 4.47$'],
        ], 'Restas para los lados y Pitágoras para la recta.'),
        xpHaz('fichas', 'De (1, 2) a (6, 14). Pon cuánto se camina hacia arriba y la distancia en línea recta.', { slots: fila('arriba', 'distancia'), fichas: ['12', '13', '5', '17', '169'], meta: ['12', '13'], alto: 96, pista: 'Resta las y; después usa Pitágoras con 5 y 12.' }, '$\\sqrt{25 + 144} = \\sqrt{169} = 13$.')],
    ],
    despues: [
      ['Más difícil: de polar a cartesiano',
        xpMira('dibujo', 'La cuerda de una cometa mide **10 m** y forma **30°** con el piso. ¿Qué tan alta está y cuánto se alejó?', { dib: dron, v: { g: 0, x: 0, y: 0 }, alto: 200 }, [
          ['El ángulo se mide desde la derecha, contra el reloj.', { g: 30 }],
          ['Su altura es la distancia por el seno: cinco metros.', { y: 1 }, '$10 \\cdot \\tfrac{1}{2} = 5$'],
          ['Lo que avanza a la derecha es la distancia por el coseno.', { x: 1 }, '$10 \\cdot 0.87 \\approx 8.7$'],
          ['Trampa: un rumbo de brújula se mide desde el norte, no desde la derecha.', {}],
          ['Lee siempre desde dónde y hacia dónde se mide el ángulo.', {}],
        ], 'Altura: distancia por seno. Avance: distancia por coseno.'),
        xpHaz('fichas', 'Un punto está a 6 pasos a 150°. Pon su altura y hacia qué lado queda.', { slots: [{ x: 110, y: 46, w: 84, et: 'altura' }, { x: 230, y: 46, w: 104, et: 'lado' }], fichas: ['3', 'izquierda', 'derecha', '5.2', '6'], meta: ['3', 'izquierda'], alto: 96, pista: 'El seno de 150° es igual al de 30°; pasado 90° se está a la izquierda.' }, '$6 \\cdot 0.5 = 3$, a la izquierda del centro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una bodega la esquina es (0, 0, 0). Una caja está en (3, 4, 12), en metros. ¿A qué distancia está de la esquina?', { letras: ['A', 'B', 'C', 'D'], paras: [['19 m'], ['5 m'], ['13 m'], ['169 m']],
        figura: { alto: 204, alt: 'La esquina de la bodega en perspectiva y la caja en (3, 4, 12): 3 por x, 4 por y y 12 hacia arriba.', dib: bodegaExamen } }, [
        ['En el espacio se suman tres cuadrados, uno por cada dirección.', { fig: 0 }, '$9 + 16 + 144 = 169$'],
        ['Esta suma las coordenadas: camina por las aristas, no en línea recta.', { luz: [0], nota: { 0: 'por las aristas' }, fig: 1 }],
        ['Esta solo mira el piso: olvida la altura.', { luz: [1], nota: { 1: 'sin altura' }, fig: 2 }, '$\\sqrt{9 + 16} = 5$'],
        ['Esta se quedó sin sacar la raíz.', { luz: [3], nota: { 3: 'sin raíz' }, fig: 3 }],
        ['La raíz de 169 es trece: sirve.', { luz: [2], nota: { 2: 'sirve' }, fig: 4 }],
      ], 'Tres cuadrados, se suman y se saca la raíz.'),
      xpHaz('hoja', 'Un cable va de la esquina (0, 0, 0) de un cuarto a un gancho en (6, 2, 3), en metros. Subraya el largo del cable tenso.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['11 m'], ['7 m'], ['49 m'], ['√40 m']],
        figura: { alto: 196, alt: 'La esquina del cuarto en perspectiva y el cable tenso hasta el gancho en (6, 2, 3).', dib: cableExamen }, pista: 'Eleva al cuadrado las tres coordenadas, suma y saca la raíz.' }, '$\\sqrt{36 + 4 + 9} = \\sqrt{49} = 7$.')],
    cierre: 'Restas para los lados y Pitágoras para la distancia; en polares, desde la derecha; en 3D, tres cuadrados.',
  });
}
;
//#archivo js/explora-icf-ma-12.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones» (Explora). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const eje = (K, y) => { const X = x => 30 + x * 28; let h = K.l(30, y, 310, y, 'lm'); for (let i = 0; i <= 10; i++) h += K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  // Tres datos alrededor del 5, a distancia s; m enciende el promedio y c los cuadrados.
  const datos = (v, K) => { const [X, h] = eje(K, 110); return h + K.f(v.c, K.r(X(5), 110 - v.s * 28, v.s * 28, v.s * 28, 'fg', 0)) + [5 - v.s, 5, 5 + v.s].map(x => K.c(X(x), 98, 7, 'fa')).join('') + K.f(v.m, K.l(X(5), 40, X(5), 110, 'lo d') + K.t(X(5) - 8, 44, 'promedio', 's tm', 'end')) + K.t(170, 152, v.t, 'ta'); };
  // Caja 1-3-5-8-10: k tramos encendidos.
  const caja = (v, K) => { const [X, h] = eje(K, 110), Q = [1, 3, 5, 8, 10]; return h + K.l(X(1), 70, X(10), 70, 'gr') + K.r(X(3), 54, X(8) - X(3), 32, 'fa', 2) + K.l(X(5), 54, X(5), 86, 'lg gr') + [0, 1, 2, 3].map(i => K.f(v.k - i, K.l(X(Q[i]), 34, X(Q[i + 1]), 34, i % 2 ? 'lo gr' : 'la gr') + K.t((X(Q[i]) + X(Q[i + 1])) / 2, 26, '25 %', 's'))).join('') + K.t(170, 152, v.t, 'ta'); };
  // Nube con pendiente s (1, −1 o 0) y línea l.
  const R = [0.4, -0.5, 0.2, -0.3, 0.5, -0.2, 0.3, -0.4], nube = (v, K) => { const X = x => 50 + x * 27, Y = y => 130 - y * 13; return K.l(40, 130, 310, 130, 'lm') + K.l(40, 10, 40, 130, 'lm') + R.map((r, i) => K.c(X(i + 1), Y(4.5 + v.s * (i - 3.5) + r * (2 + 5 * v.d)), 5, 'fa')).join('') + K.f(v.l, K.l(X(0.5), Y(4.5 - v.s * 4), X(8.5), Y(4.5 + v.s * 4), 'lg d')) + K.t(170, 156, v.t, 'ta'); };
  // Dos círculos con zonas: n solo A, centro, solo B, fuera.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(84, 28, 'A', 'b ta') + K.t(256, 28, 'B', 'b tg') + K.f(v.b, K.t(170, 78, '4', 'b')) + K.f(v.a, K.t(112, 78, '6', 'b') + K.t(228, 78, '3', 'b')) + K.f(v.u, K.t(300, 128, '7', 'b')) + K.t(170, 162, v.t, 'ta');
  // Camino que recorre la mitad de lo que falta.
  const mitad = (v, K) => { const q = 1 - 0.5 ** v.n; return K.l(30, 80, 310, 80, 'lm') + K.r(30, 70, 280 * q, 20, 'fa', 2) + K.t(30, 108, '0', 's') + K.t(310, 108, '1', 's') + K.t(170, 140, v.t, 'ta'); };
  const c01 = x => Math.max(0, Math.min(1, x));
  // Dos datos y su desviación: off corre todos, k los multiplica y c trae un grupo más parejo.
  const desviacion = (v, K) => {
    const X = x => 26 + x * 6, k = v.k, sd = Math.round(5 * k), dos = v.c > 0.5;
    let h = K.t(20, 22, dos ? 'A: desviación 5' : `varianza: ${Math.round(25 * k * k)}`, dos ? 'ta' : 'tm', 'start') +
      K.t(20, 44, dos ? 'B: desviación 2' : `desviación: ${sd}`, dos ? 'tg' : 'b ta', 'start');
    h += K.f(v.off / 100, K.t(320, 22, '+100 a cada dato', 's tg', 'end')) + K.f((k - 1) / 2, K.t(320, 44, '×3 a cada dato', 's tg', 'end'));
    h += K.l(18, 150, 322, 150, 'lm');
    for (let t = 0; t <= 40; t += 10) h += K.l(X(t), 146, X(t), 154, 'lm') + K.t(X(t), 172, t + Math.round(v.off), 's tm');
    h += K.f(v.q, K.r(X(10 * k), 150 - 30 * k, 30 * k, 30 * k, 'fg', 0)) + K.l(X(10 * k), 52, X(10 * k), 156, 'lm d');
    h += VV.punto(X(5 * k), 142, 'fA', 6) + VV.punto(X(15 * k), 142, 'fA', 6);
    h += K.l(X(10 * k), 188, X(15 * k), 188, 'la gr') + K.t(X(12.5 * k), 206, sd, 'b ta');
    h += K.f(v.c, K.l(X(30), 80, X(30), 118, 'lm d') + VV.punto(X(28), 102, 'fG', 6) + VV.punto(X(32), 102, 'fG', 6) + K.l(X(30), 124, X(32), 124, 'lg gr') + K.t(X(30), 70, 'B', 'b tg') + K.t(X(5), 118, 'A', 'b ta'));
    return h + K.f(v.f, K.t(226, 206, 'B es más parejo, no «mejor»', 's tf'));
  };
  // 200 personas en fila (cada punto, 5): las de menor puntaje que Ana.
  const percentil = (v, K) => {
    let h = K.t(170, 18, '200 personas, de menor a mayor puntaje', 's tm');
    for (let i = 0; i < Math.round(v.n); i++) {
      const x = 58 + (i % 10) * 25, y = 40 + Math.floor(i / 10) * 24;
      h += i === 30 && v.b > 29 ? VV.punto(x, y, 'fG', 8) : K.c(x, y, 8, i < Math.round(v.b) ? 'fa' : 'fc');
    }
    h += K.f(v.b - 29, K.t(44, 116, 'Ana', 's tg', 'end'));
    h += K.t(170, 135, 'cada punto: 5 personas', 's tm');
    h += K.f(v.d, VV.barra(40, 160, 260, 16, 0.75 * v.d, 'fA', '150 por debajo', v.p > 0.5 ? '75 %' : '') + K.t(170, 196, '150 ÷ 200 = 0.75', 'ta'));
    h += K.f(v.p, K.t(170, 220, 'percentil 75', 'b tg'));
    return h + K.f(v.l, K.t(170, 238, 'es su lugar, no su nota', 's tf'));
  };
  // Siete datos en orden: mediana, medio de cada mitad y la caja.
  const cuartiles = (v, K) => {
    const D = [2, 3, 5, 6, 9, 11, 14], C = i => 37 + 44 * i, X = x => 30 + x * 20;
    let h = '';
    D.forEach((d, i) => {
      const t = i === 3 && v.m > 0.5 ? 'fg' : (i === 1 && v.a > 0.5) || (i === 5 && v.b > 0.5) ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(C(i) - 19, 30, 38, 34, t, 8) + K.t(C(i), 52, d, 'b'));
    });
    h += K.f(v.m, K.t(C(3), 20, 'mediana', 's tg'));
    h += K.f(v.a, K.l(18, 75, 144, 75, 'la gr') + K.t(C(1), 20, 'Q1', 's ta'));
    h += K.f(v.b, K.l(194, 75, 322, 75, 'la gr') + K.t(C(5), 20, 'Q3', 's ta'));
    h += K.f(v.c, K.l(24, 160, 320, 160, 'lm') + K.l(X(2), 130, X(14), 130, 'gr') + K.r(X(3), 116, (X(11) - X(3)) * v.c, 28, 'fa', 3) + K.l(X(6), 116, X(6), 144, 'lg gr') +
      [2, 3, 6, 11, 14].map(x => K.l(X(x), 156, X(x), 164, 'lm') + K.t(X(x), 178, x, 's tm')).join('') + K.t(X(8.5), 104, 'caja: 11 − 3 = 8', 'tg'));
    return h;
  };
  // Paraguas y choques suben juntos: la lluvia mueve a los dos.
  const causa = (v, K) => {
    let h = VV.chip(62, 116, 'paraguas', 'fa') + VV.chip(278, 116, 'choques', 'fg');
    [0, 1, 2].forEach(i => {
      const alto = [20, 36, 52][i] * v.a, choque = K.lerp(alto, 12 * v.a, v.e);
      h += K.f(v.a, K.r(36 + i * 20, 204 - alto, 14, alto, 'fa', 3) + K.r(250 + i * 20, 204 - choque, 14, choque, 'fg', 3));
    });
    h += K.l(26, 204, 100, 204, 'lm') + K.l(240, 204, 314, 204, 'lm');
    h += K.f(v.x, VV.flecha(108, 116, 232, 116, 'lm') + K.l(160, 106, 180, 126, 'lf gr') + K.l(180, 106, 160, 126, 'lf gr'));
    h += K.f(v.l * (1 - 0.8 * v.e), K.c(146, 44, 17, 'fc') + K.c(170, 34, 22, 'fc') + K.c(196, 45, 16, 'fc') + K.r(134, 44, 74, 18, 'fc', 9) + K.t(171, 48, 'lluvia', 's ta') +
      VV.particulas(142, 66, 58, 26, 9, { tono: 'fA', r: 2.5, t: 0.5, a: 9 }) + VV.flecha(132, 62, 82, 98, 'la gr', { fluye: true }) + VV.flecha(210, 62, 260, 98, 'la gr', { fluye: true }));
    h += K.f(v.e, K.t(170, 160, 'día seco', 's tm') + K.t(170, 180, 'se reparten', 's') + K.t(170, 196, 'paraguas', 's'));
    h += K.f(v.e, K.t(170, 226, 'los choques no suben', 'tg'));
    return h + K.f(v.z, VV.chip(170, 30, 'o casualidad', 'ff'));
  };
  // Una misma cantidad escrita de varias formas, y uno que no termina ni se repite.
  const mismo = (v, K) => {
    let h = K.t(170, 22, v.t, 'b ta') + K.r(30, 34, 280, 30, 'fc', 4) + K.r(30, 34, 112, 30, 'fa', 4);
    for (let i = 1; i < 5; i++) h += K.l(30 + i * 56, 34, 30 + i * 56, 64, 'gr');
    h += K.f(v.d, [0, 1, 2, 3, 4].map(i => K.l(58 + i * 56, 34, 58 + i * 56, 64, 'lm')).join(''));
    h += K.f(v.c, Array.from({ length: 99 }, (_, i) => ((i + 1) % 10 ? K.l(32.8 + i * 2.8, 34, 32.8 + i * 2.8, 40, 'ls') : '')).join(''));
    h += K.f(v.m, K.l(30, 80, 310, 80, 'lm') + K.t(30, 98, '0', 's tm') + K.t(310, 98, '1', 's tm') + VV.punto(30 + 280 * 0.4 * v.m, 80, 'fA', 5) + K.t(142, 98, '0.4', 's ta'));
    h += K.f(v.u, K.r(30, 112, 280, 22, 'fc', 4) + K.r(30, 112, 280 / 3, 22, 'fg', 4) + K.l(30 + 280 / 3, 112, 30 + 280 / 3, 134, 'gr') + K.l(30 + 560 / 3, 112, 30 + 560 / 3, 134, 'gr') +
      K.t(170, 154, '1/3 = 0.33… racional', 's tg'));
    const X = x => 30 + (x - 1) * 280;
    return h + K.f(v.r, K.t(170, 182, '√3 = 1.<tspan>7320508…</tspan> irracional', 's tf') + K.l(30, 200, 310, 200, 'lm') +
      [1, 1.7, 1.8, 2].map(x => K.l(X(x), 196, X(x), 204, 'lm') + K.t(X(x), 220, x, 's tm')).join('') + VV.punto(X(K.lerp(1, 1.732, v.r)), 200, 'fF', 5));
  };
  // Sumar exige décimos iguales; «de» es el cruce de dos franjas.
  const partes = (v, K) => {
    let h = K.r(30, 20, 280, 28, 'fc', 3) + K.f(1 - v.s, K.r(30, 60, 280, 28, 'fc', 3)) + K.r(30, 20, 140 * v.p, 28, 'fa', 3) +
      K.r(K.lerp(30, 170, v.s), K.lerp(60, 20, v.s), 56 * v.p, 28, 'fg', 3);
    h += K.f(v.t, Array.from({ length: 9 }, (_, i) => K.l(58 + i * 28, 20, 58 + i * 28, 48, 'lm') + K.f(1 - v.s, K.l(58 + i * 28, 60, 58 + i * 28, 88, 'lm'))).join(''));
    h += K.t(170, 112, v.s > 0.5 ? '5/10 + 2/10 = 7/10' : v.t > 0.5 ? '5/10 + 2/10' : '1/2 + 1/5', 'b ta');
    let g = K.r(100, 132, 140, 90, 'fc', 0) + K.r(100, 132, 84 * v.a, 90, 'fa', 0) + K.r(100, 132, 140, 60 * v.a, 'fg', 0);
    for (let i = 1; i < 5; i++) g += K.l(100 + i * 28, 132, 100 + i * 28, 222, 'lm');
    g += K.l(100, 162, 240, 162, 'lm') + K.l(100, 192, 240, 192, 'lm') + K.t(92, 167, '2/3', 'tg', 'end') + K.t(142, 242, '3/5', 'ta');
    h += K.f(v.a, g);
    return h + K.f(v.r, K.r(100, 132, 84, 60, 'fn', 0) + K.l(100, 192, 184, 192, 'lf gr') + K.l(184, 132, 184, 192, 'lf gr') +
      K.t(252, 156, '6 de 15', 'tf', 'start') + K.t(252, 180, '= 2/5', 'b tf', 'start'));
  };
  // La coma salta lugar por lugar y el exponente lleva la cuenta.
  const cientifica = (v, K) => {
    const sup = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n], n = Math.round(7 - v.c), m = Math.round(v.d - 1);
    let h = K.t(170, 18, '7 200 000', 'ta');
    '7200000'.split('').forEach((d, i) => { h += K.f(v.h * 7 - i, K.r(46 + i * 36, 42, 32, 34, i ? 'fc' : 'fa', 6) + K.t(62 + i * 36, 65, d, 'b')); });
    for (let j = 0; j < 6; j++) { const x = 296 - j * 36; h += K.f(7 - v.c - j, `<path class="xl lg" d="M${x} 38 Q${x - 18} 22 ${x - 36} 38"/>`); }
    h += K.c(44 + v.c * 36, 80, 5, 'fF');
    const mant = String(7200000 / 10 ** n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    h += K.t(170, 108, `${n > 3 ? Number((7.2 * 10 ** (6 - n)).toFixed(1)) : mant} · 10${sup(n)}`, 'b ta');
    h += K.f(v.q, `<circle class="xl lf d" cx="80" cy="80" r="11"/>` + VV.chip(170, 132, 'adelante: entre 1 y 10', 'fg'));
    let g = '';
    '0003'.split('').forEach((d, i) => { g += K.r(100 + i * 36, 152, 32, 34, i === 3 ? 'fa' : 'fc', 6) + K.t(116 + i * 36, 175, d, 'b'); });
    g += K.c(98 + v.d * 36, 190, 5, 'fF') + K.t(170, 214, `${Number((0.003 * 10 ** m).toFixed(3))} · 10${m ? '⁻' + sup(m) : sup(0)}`, 'b tg');
    h += K.f(v.s, g);
    return h + K.f(v.m, K.t(170, 240, '10⁶ · 10² = 10⁸, porque 6 + 2 = 8', 'tf'));
  };
  // Dos conjuntos en un universo: se enciende la región de cada operación.
  const operaciones = (v, K) => {
    const T = 42.55, B = 157.45, zona = (f, cls, d) => K.f(f, `<path class="xf ${cls} sn" d="${d}"/>`);
    let h = K.r(14, 14, 312, 168, 'fn', 8) + K.t(28, 34, 'U', 'tm');
    h += zona(v.k, 'ff', 'M14 14 H326 V182 H14 Z M60 100 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0 Z').replace('class=', 'fill-rule="evenodd" class=');
    h += zona(v.a, 'fa', `M170 ${T} A70 70 0 1 0 170 ${B} A70 70 0 0 1 170 ${T} Z`) + zona(v.i, 'fg', `M170 ${T} A70 70 0 0 1 170 ${B} A70 70 0 0 1 170 ${T} Z`) +
      zona(v.b, 'fa', `M170 ${T} A70 70 0 1 1 170 ${B} A70 70 0 0 0 170 ${T} Z`);
    h += K.arc(130, 100, 70, 0, 360, 'la gr') + K.arc(210, 100, 70, 0, 360, 'lg gr') + K.t(66, 42, 'A', 'b ta') + K.t(272, 42, 'B', 'b tg');
    h += K.f(v.n, [[1, 104, 86], [2, 104, 126], [3, 170, 86], [4, 170, 126], [5, 240, 106], [6, 38, 164], [7, 304, 164]].map(([t, x, y]) => K.t(x, y, t, 'b')).join(''));
    return h + K.t(170, 206, v.t, 'ta');
  };
  // Cantan y bailan: la barra suma de más y se corre para contar una sola vez lo repetido.
  const union = (v, K) => {
    let h = K.f(v.l, `<path class="xf ff sn" d="M170 30.8 A56 56 0 0 1 170 109.2 A56 56 0 0 1 170 30.8 Z"/>`) + K.arc(130, 70, 56, 0, 360, 'la gr') + K.arc(210, 70, 56, 0, 360, 'lg gr');
    const p = (x, y, cls) => K.c(x, y, 5, cls);
    h += K.f(v.a, [[96, 52], [118, 52], [88, 74], [110, 74], [132, 74], [96, 96], [118, 96]].map(([x, y]) => p(x, y, 'fA')).join('') +
      [46, 58, 70, 82, 94].map(y => p(170, y, 'fF')).join('') + [[226, 52], [248, 64], [228, 88], [250, 90]].map(([x, y]) => p(x, y, 'fG')).join('') +
      K.t(46, 20, 'cantan: 12', 's ta') + K.t(296, 20, 'bailan: 9', 's tg'));
    h += K.f(v.l, K.t(170, 144, 'las dos: 5', 's tf'));
    const x = 190 - v.q * 65;
    h += K.f(v.d, K.r(34, 156, 156, 20, 'fa', 3) + K.r(x, 156, 117, 20, 'fg', 3) + K.r(125, 156, 65, 20, 'ff', 3) + K.r(x, 156, 65, 20, 'ff', 3) +
      K.t(170, 196, v.q > 0.5 ? `21 − 5 = 16 en alguno` : '12 + 9 = 21: sobran 5', 'ta'));
    return h + K.f(v.c, K.t(170, 220, '12 + 9 − 16 = 5 en las dos', 'tf'));
  };
  // Sucesión aritmética sobre la recta: saltos iguales de 6.
  const saltos = (v, K) => {
    const X = q => 20 + q * 5, n = Math.round(v.n);
    let h = K.t(170, 28, `saltos: ${n}`, 'b ta') + K.l(24, 100, 326, 100, 'lm');
    for (let i = 0; i <= 9; i++) {
      const x = X(4 + 6 * i), f = i ? c01(v.n - i + 1) : v.s;
      if (i) h += K.f(f, `<path class="xl lg" d="M${x - 30} 94 Q${x - 15} 62 ${x} 94"/>` + K.t(x - 15, 70, '+6', 's tg'));
      h += K.f(f, VV.punto(x, 100, 'fA', 5) + K.t(x, 122, 4 + 6 * i, 's')) + K.f(v.l * f, K.t(x, 142, i + 1, 's tm'));
    }
    h += K.f(v.l, K.t(170, 160, 'arriba el valor; abajo el lugar', 's tm'));
    return h + K.f(v.f, K.l(40, 172, 310, 172, 'lf gr') + K.l(40, 166, 40, 178, 'lf') + K.l(310, 166, 310, 178, 'lf') + K.t(170, 196, '4 + 9 · 6 = 4 + 54 = 58', 'b tf'));
  };
  // Barras de una sucesión: multiplicar por lo mismo, o ninguna de las dos.
  const razon = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.l(24, 170, 320, 170, 'lm');
    [v.a, v.b, v.c, v.d, v.e].forEach((q, i) => {
      const x = 34 + i * 60;
      const alto = Math.min(q * v.k, 126);
      if (q > 0.5) h += K.r(x, 170 - alto, 40, alto, i === 4 ? 'fg' : 'fa', Math.min(4, alto / 2)) + K.t(x + 20, 164 - alto, Math.round(q), 's');
    });
    (v.g || []).forEach((s, i) => { h += K.t(84 + i * 60, 190, s, 's tg'); });
    (v.r || []).forEach((s, i) => { h += K.t(84 + i * 60, 210, s, 's tf'); });
    return h;
  };

  xpLec('icf-ma-dispersion-1', [
    ['Regados o juntos',
      xpMira('dibujo', 'Empecemos por la idea: con el **mismo promedio**, los datos pueden estar juntos o **regados**.', { dib: datos, v: { s: 1, m: 0, c: 0, t: '' }, alto: 162 }, [
        ['Tres datos: cuatro, cinco y seis.', { m: 1 }],
        ['Ahora tres, cinco y siete: igual promedio.', { s: 2 }],
        ['Y uno, cinco y nueve: más regados.', { s: 4, t: 'mismo promedio, más dispersión' }],
        ['El rango mira solo los extremos.', {}, '$9 - 1 = 8$'],
        ['Hace falta mirar a todos los datos.', {}],
      ], 'Rango: el mayor menos el menor.'),
      xpHaz('fichas', 'Datos 2, 6, 7 y 13. Pon el promedio y el rango.', { slots: fila('promedio', 'rango'), fichas: ['7', '11', '6.5', '13', '28'], meta: ['7', '11'], alto: 96, pista: 'Suma y reparte; resta los extremos.' }, '$28 \\div 4 = 7$ y $13 - 2 = 11$.')],
    ['Varianza',
      xpMira('dibujo', 'Segunda idea: la **varianza** promedia los **cuadrados** de las desviaciones.', { dib: datos, v: { s: 2, m: 1, c: 0, t: '' }, alto: 162 }, [
        ['Las desviaciones son menos dos, cero y dos.', {}],
        ['Suman cero: por eso no sirven solas.', {}, '$-2 + 0 + 2 = 0$'],
        ['Se elevan al cuadrado.', { c: 1 }, '$4 + 0 + 4 = 8$'],
        ['Y esos cuadrados se promedian.', { t: 'varianza: 8 entre 3' }, '$8 \\div 3 \\approx 2.67$'],
        ['Más lejos, cuadrados más grandes.', { s: 3, t: 'varianza: 18 entre 3' }],
      ], 'Restar, elevar, promediar.'),
      xpHaz('fichas', 'Datos 4 y 10. Pon la suma de los cuadrados de las desviaciones y la varianza.', { slots: fila('suma', 'varianza'), fichas: ['18', '9', '6', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'El promedio es 7: se apartan 3.' }, '$9 + 9 = 18$ y $18 \\div 2 = 9$.')],
    ['Desviación estándar',
      xpMira('dibujo', 'Tercera idea: la **desviación estándar** es la **raíz** de la varianza.', { dib: desviacion, v: { q: 0, off: 0, k: 1, c: 0, f: 0 }, alto: 214 }, [
        ['Vuelve a la unidad de los datos.', { q: 1 }],
        ['Correr los datos no los separa.', { off: 100 }],
        ['Multiplicar sí los separa.', { off: 0, k: 3 }],
        ['Sirve para saber quién es más regular.', { k: 1, q: 0, c: 1 }],
        ['No dice quién es mejor, sino más parejo.', { f: 1 }],
      ], 'Raíz de la varianza.'),
      xpHaz('hoja', 'Dos máquinas llenan botellas de 500 mL en promedio. Subraya la **más confiable**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Desviación de 1 mL'], ['Desviación de 12 mL'], ['Da igual: mismo promedio']], pista: 'Busca la que varía menos.' }, 'Varía menos: casi todas quedan cerca de 500.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La varianza de unos tiempos (en s) es 36. Pon la desviación, y la desviación si todos tardan 4 s más.', { slots: fila('desviación', 'con 4 s más'), fichas: ['6', '6', '10', '18', '40'], meta: ['6', '6'], alto: 96, pista: 'Correr los datos no los separa.' }, '$\\sqrt{36} = 6$, y no cambia.')],
  ], 'Rango, cuadrados y raíz.');

  xpLec('icf-ma-dispersion-2', [
    ['Percentil',
      xpMira('dibujo', 'Empecemos por la idea: el **percentil** dice qué porcentaje queda **por debajo**.', { dib: percentil, v: { n: 0, b: 0, d: 0, p: 0, l: 0 }, alto: 246 }, [
        ['Doscientas personas hicieron una prueba.', { n: 40 }],
        ['Ciento cincuenta sacaron menos que Ana.', { b: 30 }],
        ['Se divide entre el total.', { d: 1 }],
        ['Ana está en el percentil 75.', { p: 1 }],
        ['No es su nota: es su lugar entre los demás.', { l: 1 }],
      ], 'Los de abajo entre el total.'),
      xpHaz('fichas', 'De 80 personas, 56 están por debajo. Pon el percentil y cuántas no están por debajo.', { slots: fila('percentil', 'no están'), fichas: ['70', '24', '56', '80', '30'], meta: ['70', '24'], alto: 96, pista: 'Divide 56 entre 80.' }, '$56 \\div 80 = 70\\%$ y $80 - 56 = 24$.')],
    ['La caja',
      xpMira('dibujo', 'Segunda idea: la caja parte los datos en **cuatro** grupos **iguales**.', { dib: caja, v: { k: 0, t: '' }, alto: 162 }, [
        ['Bigotes en uno y diez; caja de tres a ocho.', {}],
        ['La cuarta parte está hasta el primer corte.', { k: 1 }],
        ['La línea de adentro es la mediana.', { k: 2, t: 'mediana 5' }],
        ['La caja guarda la mitad central.', { k: 3, t: 'de 3 a 8: la mitad' }],
        ['Cada tramo tiene igual cantidad de datos.', { k: 4, t: 'tramo largo: más regados' }],
      ], 'Cuatro tramos, un cuarto en cada uno.'),
      xpHaz('fichas', 'Cuartiles 8, 11 y 20. Pon el largo de la caja y el porcentaje de datos hasta 11.', { slots: fila('caja', '%'), fichas: ['12', '50', '9', '25', '75'], meta: ['12', '50'], alto: 96, pista: '11 es la mediana.' }, '$20 - 8 = 12$ y la mitad queda hasta 11.')],
    ['Hallar los cortes',
      xpMira('dibujo', 'Tercera idea: se **ordena** y se busca el **medio** de cada mitad.', { dib: cuartiles, v: { n: 0, m: 0, a: 0, b: 0, c: 0 }, alto: 186 }, [
        ['Datos en orden: 2, 3, 5, 6, 9, 11 y 14.', { n: 7 }],
        ['El del medio es seis.', { m: 1 }],
        ['A la izquierda: 2, 3 y 5. Su medio es tres.', { a: 1 }],
        ['A la derecha: 9, 11 y 14. Su medio es once.', { b: 1 }],
        ['La caja mide ocho.', { c: 1 }, '$11 - 3 = 8$'],
      ], 'Ordenar, el medio y el medio de cada mitad.'),
      xpHaz('fichas', 'Datos: 1, 4, 4, 7, 8, 10 y 13. Pon el primer cuartil y la mediana.', { slots: fila('Q1', 'mediana'), fichas: ['4', '7', '8', '10', '1'], meta: ['4', '7'], alto: 96, pista: 'El del medio y el medio de los tres primeros.' }, 'El cuarto es 7; el medio de 1, 4 y 4 es 4.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'La caja de M va de 30 a 34; la de N, de 20 a 45. Subraya lo que se puede asegurar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['N tiene más datos'], ['La mitad central de M es más pareja'], ['M tiene mayor promedio']], pista: 'Compara el largo de las cajas.' }, 'La caja de M es más corta; lo demás no se sabe.')],
  ], 'Por debajo, cuatro tramos y el medio de cada mitad.');

  xpLec('icf-ma-dispersion-3', [
    ['La nube',
      xpMira('dibujo', 'Empecemos por la idea: en la **nube**, cada punto es un caso con **dos** datos.', { dib: nube, v: { s: 0.9, d: 0, l: 0, t: '' }, alto: 166 }, [
        ['Estos puntos suben de izquierda a derecha.', { t: 'correlación positiva' }],
        ['La línea de tendencia pasa por la mitad.', { l: 1 }],
        ['Si bajan, la correlación es negativa.', { s: -0.9, t: 'correlación negativa' }],
        ['Si no hay rumbo, casi no hay relación.', { s: 0, d: 1, l: 0, t: 'casi ninguna' }],
        ['Con la línea se puede predecir.', { s: 0.9, d: 0, l: 1, t: 'predecir' }],
      ], 'Sube, baja o no tiene rumbo.'),
      xpHaz('hoja', 'Subraya el par con correlación **negativa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Estudio y nota'], ['Velocidad y tiempo de viaje'], ['Estatura y talla de zapato']], pista: 'Una sube y la otra baja.' }, 'Más rápido, menos tiempo.')],
    ['Qué tan fuerte',
      xpMira('dibujo', 'Segunda idea: el **coeficiente** va de **−1 a 1**; cerca de los extremos es **fuerte**.', { dib: nube, v: { s: 1, d: -0.4, l: 1, t: 'r = 1' }, alto: 166 }, [
        ['Todos en línea y subiendo: uno.', {}],
        ['Algo regados: cerca de 0.9.', { d: 0.2, t: 'r ≈ 0.9' }],
        ['Muy regados: mucho más débil.', { s: 0.4, d: 0.6, t: 'r ≈ 0.3' }],
        ['En línea y bajando: menos uno.', { s: -1, d: -0.4, t: 'r = −1' }],
        ['El signo da el sentido, no la fuerza.', {}],
      ], 'Signo: sentido. Cercanía a 1 o −1: fuerza.'),
      xpHaz('hoja', 'Subraya la correlación **más fuerte**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.6'], ['0.1'], ['−0.92']], pista: 'No mires el signo: mira qué tan lejos está de 0.' }, '−0.92 está más cerca de −1.')],
    ['No es causa',
      xpMira('dibujo', 'Tercera idea: **ir juntas no es causar**.', { dib: causa, v: { a: 0, x: 0, l: 0, e: 0, z: 0 }, alto: 236 }, [
        ['Los días con más paraguas hay más choques.', { a: 1 }],
        ['Pero los paraguas no tienen la culpa.', { x: 1 }],
        ['Una tercera cosa mueve a las dos.', { l: 1 }],
        ['Un experimento cambia una sola cosa: paraguas en un día seco.', { e: 1 }],
        ['También puede ser pura casualidad.', { z: 1, e: 0, l: 0 }],
      ], 'Busca la tercera cosa.'),
      xpHaz('hoja', 'Los pueblos con más cigüeñas tienen más bebés. Subraya la mejor explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los pueblos grandes tienen más techos y más familias'], ['Las cigüeñas traen bebés'], ['Los bebés atraen cigüeñas']], pista: '¿Qué hace aumentar las dos cosas?' }, 'El tamaño del pueblo explica las dos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La tendencia es y = 2x + 15. Pon lo que predice para x = 10 y el x en que predice 25.', { slots: fila('x = 10', 'y = 25'), fichas: ['35', '5', '25', '10', '65'], meta: ['35', '5'], alto: 96, pista: 'Reemplaza y después despeja.' }, '$20 + 15 = 35$ y $(25 - 15) \\div 2 = 5$.')],
  ], 'Rumbo, fuerza y cuidado con la causa.');

  xpLec('icf-ma-numeros-1', [
    ['El mismo número',
      xpMira('dibujo', 'Empecemos por la idea: una fracción, un decimal y un porcentaje pueden ser el **mismo** número.', { dib: mismo, v: { d: 0, m: 0, c: 0, u: 0, r: 0, t: '2/5' }, alto: 228 }, [
        ['Dos quintos son cuatro décimos.', { d: 1, t: '2/5 = 4/10' }],
        ['Es decir, cero punto cuatro.', { m: 1, t: '2/5 = 4/10 = 0.4' }],
        ['O cuarenta de cada cien.', { c: 1, t: '2/5 = 0.4 = 40 %' }],
        ['Un tercio se repite: es racional.', { u: 1 }],
        ['Este ni termina ni se repite.', { r: 1 }],
      ], 'La raya de la fracción es una división.'),
      xpHaz('fichas', 'Pon 9/20 como decimal y 0.08 como porcentaje.', { slots: fila('9/20', '0.08'), fichas: ['0.45', '8 %', '0.92', '80 %', '9.20'], meta: ['0.45', '8 %'], alto: 96, pista: 'Lleva 9/20 a denominador 100.' }, '$\\tfrac{45}{100}$ y $\\tfrac{8}{100}$.')],
    ['Sumar y multiplicar',
      xpMira('dibujo', 'Segunda idea: para **sumar** hacen falta partes **iguales**; para **multiplicar**, no.', { dib: partes, v: { p: 0, t: 0, s: 0, a: 0, r: 0 }, alto: 250 }, [
        ['Medios y quintos son de distinto tamaño.', { p: 1 }],
        ['Se pasan todos a décimos.', { t: 1 }],
        ['Y se suman: siete décimos.', { s: 1 }],
        ['«De» se vuelve multiplicación.', { a: 1 }],
        ['Se multiplica arriba y abajo.', { r: 1 }],
      ], 'Sumar: igualar partes. De: multiplicar.'),
      xpHaz('fichas', 'Pon 1/4 + 1/6, y 3/4 de 2/3.', { slots: fila('suma', 'de'), fichas: ['5/12', '1/2', '2/10', '5/7', '1/12'], meta: ['5/12', '1/2'], alto: 96, pista: 'Usa doceavos en la suma.' }, '$\\tfrac{3 + 2}{12}$ y $\\tfrac{6}{12}$.')],
    ['Notación científica',
      xpMira('dibujo', 'Tercera idea: un número **entre 1 y 10** por una **potencia de 10**.', { dib: cientifica, v: { h: 0, c: 7, q: 0, d: 1, s: 0, m: 0 }, alto: 250 }, [
        ['Siete millones doscientos mil.', { h: 1 }, '$7\\,200\\,000$'],
        ['El número queda entre uno y diez.', { q: 1 }],
        ['La coma corrió seis lugares.', { c: 1 }, '$7.2 \\cdot 10^6$'],
        ['Los pequeños llevan exponente negativo.', { s: 1, d: 4 }, '$0.003 = 3 \\cdot 10^{-3}$'],
        ['Al multiplicar, los exponentes se suman.', { m: 1 }, '$10^6 \\cdot 10^2 = 10^8$'],
      ], 'Grandes: positivo. Pequeños: negativo.'),
      xpHaz('fichas', 'Pon el exponente de 950 000 y el de 0.00095, con 9.5 adelante.', { slots: fila('950 000', '0.00095'), fichas: ['5', '−4', '4', '−5', '6'], meta: ['5', '−4'], alto: 96, pista: 'Cuenta los lugares que corre la coma.' }, '$9.5 \\cdot 10^5$ y $9.5 \\cdot 10^{-4}$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un libro de 2 · 10² hojas mide 2 · 10⁻² m de grueso. Subraya el grueso de cada hoja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10⁴ m'], ['10⁻⁴ m'], ['4 · 10⁰ m']], pista: 'Divide y resta los exponentes.' }, '$\\tfrac{2}{2} = 1$ y $-2 - 2 = -4$.')],
  ], 'El mismo número, partes iguales y potencias.');

  xpLec('icf-ma-numeros-2', [
    ['Cuatro zonas',
      xpMira('dibujo', 'Empecemos por la idea: con **dos** grupos hay **cuatro** zonas.', { dib: venn, v: { a: 0, b: 0, u: 0, t: '' }, alto: 172 }, [
        ['Veinte personas; diez en A y siete en B.', { t: '20 en total' }],
        ['Cuatro están en los dos: al centro.', { b: 1 }],
        ['Quedan seis solo en A y tres solo en B.', { a: 1 }, '$10 - 4 \\; y \\; 7 - 4$'],
        ['Los demás quedan afuera.', { u: 1 }, '$20 - 13 = 7$'],
        ['Se llena del centro hacia afuera.', { t: 'del centro hacia afuera' }],
      ], 'Centro, lunas y afuera.'),
      xpHaz('fichas', 'De 30: 18 en A, 14 en B y 8 en los dos. Pon solo A y los de afuera.', { slots: fila('solo A', 'afuera'), fichas: ['10', '6', '18', '8', '2'], meta: ['10', '6'], alto: 96, pista: 'Empieza por el centro.' }, '$18 - 8 = 10$; $30 - 24 = 6$.')],
    ['Operaciones',
      xpMira('dibujo', 'Segunda idea: **unión**, **intersección**, **diferencia** y **complemento**.', { dib: operaciones, v: { n: 0, a: 0, i: 0, b: 0, k: 0, t: '' }, alto: 214 }, [
        ['Dos conjuntos con elementos comunes.', { n: 1, t: 'A y B comparten el 3 y el 4' }],
        ['En alguno de los dos, sin repetir.', { a: 1, i: 1, b: 1, t: 'unión: {1, 2, 3, 4, 5}' }],
        ['En los dos a la vez.', { a: 0, b: 0, t: 'intersección: {3, 4}' }],
        ['En A, pero no en B.', { a: 1, i: 0, t: 'A − B: {1, 2}' }],
        ['Todo lo demás del universo.', { a: 0, k: 1, t: 'complemento de A: {5, 6, 7}' }],
      ], 'Alguno, los dos, uno y no el otro, lo demás.'),
      xpHaz('hoja', 'P = {a, e, o} y Q = {e, i}. Subraya **P − Q**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['{e}'], ['{i}'], ['{a, o}']], pista: 'Quita de P lo que también está en Q.' }, 'La e está en los dos: quedan a y o.')],
    ['Contar la unión',
      xpMira('dibujo', 'Tercera idea: al sumar, los **repetidos** se cuentan **dos** veces.', { dib: union, v: { a: 0, l: 0, d: 0, q: 0, c: 0 }, alto: 228 }, [
        ['Doce cantan y nueve bailan.', { a: 1 }],
        ['Cinco hacen las dos cosas.', { l: 1 }],
        ['Al sumar se contaron dos veces.', { d: 1 }, '$12 + 9 = 21$'],
        ['Se quitan una vez.', { q: 1 }, '$21 - 5 = 16$'],
        ['Con esa cuenta también se halla el cruce.', { c: 1 }, '$12 + 9 - 16 = 5$'],
      ], 'Sumar y quitar una vez lo repetido.'),
      xpHaz('fichas', 'En alguno hay 40; A tiene 25 y B, 23. Pon los de los dos y los de solo B.', { slots: fila('los dos', 'solo B'), fichas: ['8', '15', '48', '17', '23'], meta: ['8', '15'], alto: 96, pista: 'Suma y resta lo que pasa de 40.' }, '$48 - 40 = 8$ y $23 - 8 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De 100 hogares, 70 tienen internet y 50 televisión por cable; 15 no tienen nada. Subraya cuántos tienen las dos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['20'], ['35'], ['85']], pista: 'Quita primero los 15.' }, '$70 + 50 - 85 = 35$.')],
  ], 'Zonas, operaciones y repetidos.');

  xpLec('icf-ma-numeros-3', [
    ['Sumar lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en la **aritmética** siempre se **suma** lo mismo.', { dib: saltos, v: { s: 0, n: 0, f: 0, l: 0 }, alto: 206 }, [
        ['Empieza en cuatro y suma seis.', { s: 1 }],
        ['El segundo es diez.', { n: 1 }],
        ['Al lugar diez se llega con nueve saltos.', { n: 9 }, '$9 \\cdot 6 = 54$'],
        ['Cuatro más 54 son 58.', { f: 1 }],
        ['Siempre un salto menos que el lugar.', { l: 1 }],
      ], 'Primero más (lugar − 1) saltos.'),
      xpHaz('fichas', '9, 13, 17… Pon el salto y el término del lugar 6.', { slots: fila('salto', 'lugar 6'), fichas: ['4', '29', '33', '24', '6'], meta: ['4', '29'], alto: 96, pista: 'Son cinco saltos.' }, '$9 + 5 \\cdot 4 = 29$.')],
    ['Multiplicar por lo mismo',
      xpMira('dibujo', 'Segunda idea: en la **geométrica** siempre se **multiplica** por lo mismo.', { dib: razon, v: { a: 0, b: 0, c: 0, d: 0, e: 0, k: 1.5, g: [], r: [], t: '' }, alto: 218 }, [
        ['Se divide uno entre el anterior: dos.', { a: 5, b: 10, c: 20, d: 40, g: ['× 2', '× 2', '× 2'], t: '5, 10, 20, 40' }],
        ['También puede ir bajando.', { a: 81, b: 27, c: 9, d: 3, g: ['× 1/3', '× 1/3', '× 1/3'], t: '81, 27, 9, 3' }],
        ['Cuatro pasos para el lugar cinco.', { a: 5, b: 10, c: 20, d: 40, e: 80, g: ['× 2', '× 2', '× 2', '× 2'], t: 'lugar 5: 5 · 2⁴ = 80' }],
        ['Los saltos crecen: no es ni una ni otra.', { a: 1, b: 3, c: 6, d: 10, e: 0, k: 10, g: ['+ 2', '+ 3', '+ 4'], t: '1, 3, 6, 10' }],
        ['Resta y divide para saber.', { r: ['× 3', '× 2', '× 1.67'] }],
      ], 'Primero por razón a la (lugar − 1).'),
      xpHaz('fichas', '2, 10, 50… Pon la razón y el lugar 5.', { slots: fila('razón', 'lugar 5'), fichas: ['5', '1250', '250', '8', '6250'], meta: ['5', '1250'], alto: 96, pista: 'Multiplica por 5 cuatro veces.' }, '$2 \\cdot 5^4 = 1\\,250$.')],
    ['El límite',
      xpMira('dibujo', 'Tercera idea: algunas sucesiones se **acercan** a un número sin pasarlo.', { dib: mitad, v: { n: 0, t: '' }, alto: 150 }, [
        ['Cada paso recorre la mitad de lo que falta.', {}],
        ['Primero se recorre la mitad.', { n: 1, t: '1/2' }, '$\\tfrac12$'],
        ['Luego van tres cuartos del camino.', { n: 2, t: '3/4' }],
        ['Luego van siete octavos del camino.', { n: 3, t: '7/8' }],
        ['Se acerca a uno todo lo que se quiera.', { n: 8, t: 'se acerca a 1' }],
      ], 'El límite es a donde se acerca.'),
      xpHaz('hoja', 'Subraya a qué se acerca 7 − 1/n.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['7'], ['6'], ['0']], pista: 'Piensa en un n enorme.' }, 'La fracción casi desaparece.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un remedio: 20 mg hoy y cada día la mitad. Subraya a cuánto se acerca el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['30 mg'], ['40 mg'], ['Crece sin parar']], pista: 'Siempre falta lo último que se tomó.' }, '$20 + 10 + 5 + \\ldots$ se acerca a 40.')],
  ], 'Sumar, multiplicar y acercarse.');
}
;
//#archivo js/explora-icf-ma-12-pasos.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones», paso a paso (spec
// 2026-11-28-preicfes-paso-a-paso): desde el promedio, la mediana, la fracción y el conjunto hasta lo que pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Ahorros de cuatro amigos (a, b, c, e, en miles); m enciende el promedio 5 y d las desviaciones.
  const ahorros = (v, K) => {
    const Y = q => 150 - q * 14;
    return [v.a, v.b, v.c, v.e].map((q, i) => {
      const x = 60 + i * 64;
      return K.r(x, Y(q), 36, q * 14, 'fa', 3) + K.t(x + 18, 168, String(Math.round(q)), 's tm') + K.f(v.d, K.l(x + 18, Y(q), x + 18, Y(5), 'lo gr'));
    }).join('') + K.l(40, 150, 320, 150, 'lm') + K.f(v.m, K.l(40, Y(5), 320, Y(5), 'lg d') + K.t(322, Y(5) + 4, '5', 's tg', 'start')) + K.t(170, 22, v.t || '', 'ta');
  };
  // Siete tiempos que se ordenan (o de 0 a 1); m resalta la mediana.
  const DES = [9, 3, 7, 1, 12, 5, 8], ORD = [...DES].sort((a, b) => a - b);
  const ordena = (v, K) => DES.map((n, i) => {
    const x = K.lerp(40 + i * 43, 40 + ORD.indexOf(n) * 43, v.o);
    return K.r(x - 16, 50, 32, 32, v.m && n === 7 ? 'fg' : 'fc', 4) + K.t(x, 72, n, 'b');
  }).join('') + K.f(v.m, K.t(169, 110, 'mediana: 7', 's tg')) + K.t(170, 128, v.t || '', 'ta');
  // Dos cajas sobre una recta de 0 a 12: A (2, 4, 6, 7, 10) y B (3, 5, 8, 11, 12).
  const cajas = (v, K) => {
    const X = x => 30 + x * 23, una = (q, y, cls) => K.l(X(q[0]), y + 12, X(q[4]), y + 12, 'gr') + K.r(X(q[1]), y, X(q[3]) - X(q[1]), 24, cls, 2) +
      K.f(v.m, K.l(X(q[2]), y, X(q[2]), y + 24, 'lo gr'));
    let h = K.l(30, 140, 310, 140, 'lm');
    for (let i = 0; i <= 12; i += 2) h += K.t(X(i), 158, i, 's tm');
    return h + una([2, 4, 6, 7, 10], 40, 'fa') + una([3, 5, 8, 11, 12], 90, 'fg') + K.t(16, 57, 'A', 'b ta') + K.t(16, 107, 'B', 'b tg') +
      K.f(v.q, K.l(X(8), 82, X(12), 82, 'lg gr') + K.t(X(10), 78, 'la mitad de B', 's tg')) + K.f(v.l, K.t(170, 22, 'caja más larga: más regados', 's')) + K.t(170, 176, v.t || '', 'ta');
  };
  // Horas de estudio y puntaje: aparecen n puntos; l guía de Ana; r tendencia; o un punto raro; e predicción lejana.
  const PT = [[1, 30], [2, 40], [3, 42], [4, 55], [5, 58], [6, 70]];
  const nube = (v, K) => {
    const X = x => 50 + x * 36, Y = y => 160 - y * 1.8;
    let h = K.l(40, 160, 320, 160, 'lm') + K.l(40, 20, 40, 160, 'lm') + K.t(318, 176, 'horas', 's tm', 'end') + K.t(46, 18, 'puntaje', 's tm', 'start');
    for (let i = 1; i <= 6; i++) h += K.t(X(i), 176, i, 's tm');
    h += K.f(v.r, K.l(X(0.6), Y(26.8), X(6.4), Y(73.2), 'lg d'));
    h += K.f(v.e, K.l(X(6.4), Y(73.2), X(7.4), Y(81.2), 'lo d') + K.t(X(7.4), Y(81.2) + 24, '¿?', 'b', 'end'));
    h += PT.slice(0, Math.round(v.n)).map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('');
    h += K.f(v.l, K.l(X(2), Y(40), X(2), 160, 'lg d') + K.l(40, Y(40), X(2), Y(40), 'lg d') + K.t(X(2) + 8, Y(40) - 6, 'Ana (2, 40)', 's', 'start'));
    return h + K.f(v.o, K.c(X(5.5), Y(22), 6, 'fF') + K.t(X(5.5) - 10, Y(22) + 4, 'raro', 's', 'end'));
  };
  // Barra partida en d pedazos iguales, con n pintados.
  const barra = (v, K) => {
    const d = Math.round(v.d), w = 260 / d;
    let h = '';
    for (let i = 0; i < d; i++) h += K.r(40 + i * w, 50, w - 3, 40, i < Math.round(v.n) ? 'fa' : 'fc', 3);
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Un conjunto: e pone a martes y miércoles adentro; f pone el lunes afuera.
  const conjunto = (v, K) => K.r(16, 8, 308, 140, 'fn', 6) + K.c(130, 80, 62, 'fa') + K.t(312, 28, 'días de la semana', 's tm', 'end') + K.t(130, 32, 'empiezan por m', 's ta') +
    K.f(v.e, K.t(130, 76, 'martes', 'b') + K.t(130, 100, 'miércoles', 'b')) + K.f(v.f, K.t(260, 90, 'lunes', 'b')) + K.t(170, 170, v.t || '', 'ta');
  // Venn de fútbol (F) y baloncesto (B) en un grupo de 40.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(80, 28, 'F', 'b ta') + K.t(262, 28, 'B', 'b tg') +
    K.f(v.b, K.t(170, 78, '7', 'b')) + K.f(v.a, K.t(112, 78, '11', 'b')) + K.f(v.c, K.t(228, 78, '8', 'b')) + K.f(v.u, K.t(300, 128, '14', 'b')) + K.t(170, 160, v.t || '', 'ta');
  // Cuatro diagramas de teatro (T) y canto (C); n: rótulo de cada uno.
  const DG = [[[45, 40, 22], [115, 40, 22]], [[80, 44, 16], [80, 40, 34]], [[80, 40, 34], [80, 44, 16]], [[64, 40, 26], [100, 40, 26]]];
  const diagramas = (v, K) => DG.map((cs, i) => {
    const ox = 14 + (i % 2) * 166, oy = 8 + Math.floor(i / 2) * 92;
    const [t, c] = cs, nt = i === 2 ? 'C' : 'T';
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 150, oy + 18, (v.n || [])[i] || '', 's tm', 'end') +
      (i === 1 ? K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg') + K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') : i === 2 ? K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')
        : K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')) +
      (i === 1 ? K.t(ox + 80, oy + 52, 'T', 's') + K.t(ox + 80, oy + 24, 'C', 's') : i === 2 ? K.t(ox + 80, oy + 52, 'C', 's') + K.t(ox + 80, oy + 24, 'T', 's')
        : K.t(ox + t[0] - (i === 3 ? 10 : 0), oy + 48, nt, 's') + K.t(ox + c[0] + (i === 3 ? 10 : 0), oy + 48, 'C', 's'));
  }).join('') + K.t(170, 196, v.t || '', 'ta');
  // n cuadrados hechos con palillos.
  const palillos = (v, K) => {
    const n = Math.round(v.n), x0 = 40, y0 = 40, s = 44;
    let h = '';
    for (let k = 0; k <= n; k++) h += K.l(x0 + k * s, y0, x0 + k * s, y0 + s, 'la gr');
    for (let k = 0; k < n; k++) h += K.l(x0 + k * s, y0, x0 + (k + 1) * s, y0, 'la gr') + K.l(x0 + k * s, y0 + s, x0 + (k + 1) * s, y0 + s, 'la gr');
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Dos grupos con el mismo rango: puntos apilados sobre dos rectas.
  const engano = (v, K) => {
    const X = x => 20 + x * 32, L = [[76, [[2, 0], [5, 0], [5, 1], [5, 2], [8, 0]], 'fA'], [176, [[2, 0], [2, 1], [5, 0], [8, 0], [8, 1]], 'fG']];
    let h = K.f(v.p, K.l(X(5), 24, X(5), 80, 'lm d') + K.l(X(5), 124, X(5), 180, 'lm d') + K.t(X(5), 16, 'promedio 5', 's tm'));
    L.forEach(([y, d, tono], g) => {
      h += K.l(X(1), y, X(9), y, 'lm') + K.t(20, y - 8, 'AB'[g], g ? 'b tg' : 'b ta');
      d.forEach(([x, k], i) => { h += K.f(v.d * 5 - i, K.c(X(x), y - 11 - k * 15, 6.5, tono)); });
      h += K.f(v.r, K.l(X(2), y + 12, X(8), y + 12, 'lf gr') + K.l(X(2), y + 6, X(2), y + 18, 'lf') + K.l(X(8), y + 6, X(8), y + 18, 'lf') + K.t(X(3.5), y + 30, 'rango 6', 's tf'));
    });
    h += K.f(v.a, `<ellipse class="xl la d" cx="${X(5)}" cy="50" rx="16" ry="28"/>` + K.t(322, 46, 'apretado', 's ta', 'end'));
    h += K.f(v.b, VV.flecha(X(5) - 6, 136, X(2) + 6, 136, 'lg gr', { fluye: true }) + VV.flecha(X(5) + 6, 136, X(8) - 6, 136, 'lg gr', { fluye: true }) +
      K.t(X(3.5), 129, '3', 's tg') + K.t(X(6.5), 129, '3', 's tg') + K.t(322, 130, 'regado', 's tg', 'end'));
    h += K.f(v.e, K.t(322, 106, 'desviación ≈ 1.9', 's ta', 'end') + K.t(322, 206, 'desviación ≈ 2.7', 's tg', 'end'));
    return h + K.f(v.m, K.t(170, 228, 'B está más disperso', 'tg'));
  };
  // 3/8, 0.4 y 35 %: cada uno como barra y todos sobre la misma recta.
  const comparar = (v, K) => {
    let h = K.f(v.a, VV.barra(20, 28, 300, 14, 0.375 * v.a, 'fA', '3/8 = 3 ÷ 8', '0.<tspan>375</tspan>')) +
      K.f(v.b, VV.barra(20, 70, 300, 14, 0.4 * v.b, 'fG', '0.4', '0.<tspan>400</tspan>')) + K.f(v.c, VV.barra(20, 112, 300, 14, 0.35 * v.c, 'fF', '35 % = 35 ÷ 100', '0.<tspan>350</tspan>'));
    const X = x => 40 + (x - 0.3) * 1733;
    h += K.f(v.o, K.l(24, 176, 320, 176, 'lm') + [0.3, 0.35, 0.4, 0.45].map(x => K.l(X(x), 171, X(x), 181, 'lm') + K.t(X(x), 198, x.toFixed(2), 's tm')).join('') +
      [[0.35, '35 %', 'fF', 'tf'], [0.375, '3/8', 'fA', 'ta'], [0.4, '0.4', 'fG', 'tg']].map(([x, s, f, c]) => VV.punto(X(K.lerp(0.3, x, v.o)), 176, f, 6) + K.t(X(x), 156, s, 's ' + c)).join(''));
    return h + K.f(v.t, VV.flecha(X(0.375), 226, X(0.375), 206, 'la') + VV.chip(X(0.375), 240, 'queda en medio', 'fa'));
  };
  // Diez términos en barras: el décimo solo, o todos emparejados en cinco columnas de 24.
  const parejas = (v, K) => {
    const X = i => 22 + i * 30, A = i => (3 + 2 * i) * 5, p = v.p;
    let h = K.t(170, 20, p > 0.5 ? 'cinco parejas de 24' : '3, 5, 7… cada vez 2 más', 'tm') + K.l(14, 170, 326, 170, 'lm');
    for (let i = 0; i < 10; i++) {
      const arriba = i > 4, j = arriba ? 9 - i : i, x = K.lerp(X(i), X(j), p), pie = arriba ? 170 - p * A(j) : 170;
      const tono = i === 9 && v.t > 0.5 ? 'ff' : arriba && p > 0.5 ? 'fg' : i === 9 && v.k > 0.5 ? 'fg' : v.s > 0.5 ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(x, pie - A(i), 22, A(i), tono, 3) + K.f(1 - 20 * p, K.t(x + 11, pie - A(i) - 6, 3 + 2 * i, i === 9 && v.k > 0.5 ? 'b tg' : 's')));
    }
    for (let j = 0; j < 5; j++) h += K.f(4 * p - 3, K.t(X(j) + 11, 44, '24', 's tg'));
    h += K.f(4 * p - 3, K.t(248, 108, '5 · 24', 'b ta') + K.t(248, 134, '= 120', 'b ta'));
    h += K.f(v.k * (1 - v.t), K.t(170, 196, 'término 10: 3 + 9 · 2 = 21', 'tg'));
    return h + K.f(2 * v.t - 1, K.t(170, 196, 'término 10: 21, pero la suma: 120', 'tf'));
  };

  xpAmplia('icf-ma-dispersion-1', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: qué tan lejos del promedio',
        xpMira('dibujo', 'Antes de la varianza: la **desviación** de un dato es cuánto se aleja del **promedio**.', { dib: ahorros, v: { a: 2, b: 4, c: 6, e: 8, m: 0, d: 0, t: '' }, alto: 180 }, [
          ['En «Promedio, mediana y moda» viste que el promedio reparte todo en partes iguales.', {}],
          ['Cuatro amigos ahorraron 2, 4, 6 y 8 mil.', { t: 'ahorros en miles' }],
          ['Si lo juntan y lo reparten igual, cada uno tendría cinco.', { m: 1, t: 'promedio: 5' }, '$20 \\div 4 = 5$'],
          ['La desviación de cada dato es lo que le falta o le sobra para llegar al promedio.', { d: 1 }],
          ['El de 2 queda a tres por debajo; el de 8, a tres por encima.', { t: 'se alejan 3, 1, 1 y 3' }],
          ['La dispersión dice qué tan lejos quedan, en general, del promedio.', {}],
        ], 'Desviación: distancia de un dato al promedio.'),
        xpHaz('fichas', 'Datos: 10, 12, 14 y 16. Pon el promedio y cuánto se aleja de él el 10.', { slots: fila('promedio', 'se aleja'), fichas: ['13', '3', '6', '12', '52'], meta: ['13', '3'], alto: 96, pista: 'Suma, reparte entre 4 y luego resta.' }, '$52 \\div 4 = 13$ y $13 - 10 = 3$.')],
    ],
    despues: [
      ['Más difícil: el rango engaña',
        xpMira('dibujo', 'El **rango** solo mira los dos extremos. Dos grupos pueden tener el mismo rango y estar regados de forma muy distinta.', { dib: engano, v: { d: 0, p: 0, r: 0, a: 0, b: 0, m: 0, e: 0 }, alto: 236 }, [
          ['Los dos grupos van de dos a ocho y su promedio es cinco.', { d: 1, p: 1, r: 1 }, '$25 \\div 5 = 5$'],
          ['En A, tres datos están justo en el promedio.', { a: 1 }],
          ['En B, cuatro datos están a tres de distancia.', { b: 1 }],
          ['B está más disperso aunque el rango sea igual.', { m: 1 }],
          ['Por eso la desviación estándar mira a todos los datos.', { e: 1 }],
        ], 'El rango mira dos datos; la desviación mira a todos.'),
        xpHaz('hoja', 'Los tres grupos tienen promedio 7. Subraya el de **mayor** desviación estándar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['7, 7, 7, 7'], ['4, 6, 8, 10'], ['1, 7, 7, 13']], pista: 'Mira qué tan lejos del 7 quedan los datos, y cuánto pesan los lejanos.' }, 'Se alejan 6, 0, 0 y 6: sus cuadrados suman 72.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos atletas tienen el mismo promedio, 12.0 s, en 100 m. La desviación de Juan es 0.2 s y la de Pedro, 0.9 s. ¿Qué conclusión es válida?', { letras: ['A', 'B', 'C', 'D'], paras: [['Juan es más rápido.'], ['Los tiempos de Juan son más parejos.'], ['Pedro corrió más carreras.'], ['Pedro siempre corre más lento.']] }, [
        ['La desviación dice qué tan parejos son, no quién gana.', {}],
        ['Con el mismo promedio, ninguno es más rápido en general.', { luz: [0], nota: { 0: 'no lo dice' } }],
        ['La desviación no cuenta cuántas carreras hubo.', { luz: [2], nota: { 2: 'no lo dice' } }],
        ['«Siempre» es un absoluto que los datos no permiten.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Menor desviación: tiempos más parecidos entre sí. Sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Menor desviación es más parejo, no mejor ni más rápido.'),
      xpHaz('hoja', 'Dos panaderías venden en promedio 50 panes al día; la desviación de A es 4 y la de B, 15. Subraya la conclusión válida.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['A vende más panes.'], ['B nunca vende 50 panes.'], ['Las ventas de A cambian menos de un día a otro.'], ['B tiene más clientes.']], pista: 'La desviación mide cuánto cambian los datos, no cuánto se vende.' }, 'Desviación 4 frente a 15: A es más estable.')],
    cierre: 'La dispersión mide qué tan lejos del promedio quedan los datos; menor desviación es más parejo, no mejor.',
  });

  xpAmplia('icf-ma-dispersion-2', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: ordenar y el del medio',
        xpMira('dibujo', 'Percentiles y cajas se construyen con una sola idea: **ordenar** los datos y buscar el **del medio**.', { dib: ordena, v: { o: 0, m: 0, t: '' }, alto: 140 }, [
          ['En «Promedio, mediana y moda» viste que la mediana es el dato del medio.', {}],
          ['Siete tiempos de llegada, en minutos, en desorden.', { t: 'en desorden' }],
          ['Primero se ordenan de menor a mayor.', { o: 1, t: 'en orden' }],
          ['El del medio deja tres a cada lado: es siete.', { m: 1, t: 'tres a cada lado' }],
          ['Con un número par de datos, se promedian los dos del centro.', { t: 'par: promedio de los dos centrales' }],
        ], 'Ordena; la mediana deja la misma cantidad de datos a cada lado.'),
        xpHaz('fichas', 'Datos: 6, 2, 9, 4, 11, 7. Pon los dos del centro y la mediana.', { slots: fila('centro 1', 'centro 2', 'mediana'), fichas: ['6', '7', '6.5', '4', '9'], meta: ['6', '7', '6.5'], alto: 96, pista: 'Ordena primero; con seis datos, el medio queda entre el tercero y el cuarto.' }, '2, 4, 6, 7, 9, 11: la mediana es $\\tfrac{6 + 7}{2} = 6.5$.')],
    ],
    despues: [
      ['Más difícil: comparar dos cajas',
        xpMira('dibujo', 'El examen pone **dos cajas** juntas y pide comparar. Cada caja tiene un cuarto de los datos en cada tramo.', { dib: cajas, v: { m: 0, q: 0, l: 0, t: '' }, alto: 184 }, [
          ['La línea de adentro es la mediana: seis en A y ocho en B.', { m: 1 }],
          ['La mediana no es el promedio: el promedio puede ser otro.', { t: 'mediana no es promedio' }],
          ['En B, la mitad de los datos pasa de ocho; en A, menos de la cuarta parte.', { q: 1 }],
          ['Una caja más larga indica datos más regados, no más datos.', { l: 1 }],
          ['Las dos pueden tener la misma cantidad de datos.', { t: 'mismo número de datos' }],
        ], 'La caja muestra dónde está cada cuarto, no cuántos datos hay.'),
        xpHaz('hoja', 'Una caja tiene mínimo 10, cuartiles 20, 25 y 30, y máximo 50. Subraya qué parte de los datos está entre 20 y 30.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['25 %'], ['50 %'], ['75 %']], pista: 'Entre el primer y el tercer cuartil está la caja.' }, 'La caja guarda la mitad central: dos cuartos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una prueba de 400 estudiantes, Sara quedó en el percentil 90. ¿Qué afirmación es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sara sacó 90 puntos.'], ['Sara respondió bien el 90 % de las preguntas.'], ['Unos 360 estudiantes sacaron menos que Sara.'], ['Solo 10 estudiantes sacaron más que Sara.']] }, [
        ['El percentil es un lugar en la fila, no una nota.', {}],
        ['Esta toma el 90 como puntaje.', { luz: [0], nota: { 0: 'no es nota' } }],
        ['Esta lo toma como el porcentaje de preguntas buenas.', { luz: [1], nota: { 1: 'no es aciertos' } }],
        ['Esta confunde el 10 % con 10 personas: serían cuarenta.', { luz: [3], nota: { 3: '10 % no es 10' } }, '$0.10 \\cdot 400 = 40$'],
        ['El 90 % de 400 son 360 por debajo: sirve.', { luz: [2], nota: { 2: 'sirve' } }, '$0.9 \\cdot 400 = 360$'],
      ], 'Percentil p: el p % de los datos queda por debajo.'),
      xpHaz('hoja', 'De 250 aspirantes, Tomás quedó en el percentil 60. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Tomás sacó 60 puntos.'], ['Unos 150 aspirantes sacaron menos que Tomás.'], ['60 aspirantes sacaron más que él.'], ['Tomás acertó el 60 % de la prueba.']], pista: 'El percentil dice qué parte de los aspirantes quedó por debajo.' }, '$0.6 \\cdot 250 = 150$ por debajo.')],
    cierre: 'Ordena y busca el medio; la caja parte en cuartos y el percentil es un lugar en la fila, no una nota.',
  });

  xpAmplia('icf-ma-dispersion-3', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: un punto por persona',
        xpMira('dibujo', 'Un **diagrama de dispersión** pone un punto por cada caso, con **dos** datos: uno en cada eje.', { dib: nube, v: { n: 0, l: 0, r: 0, o: 0, e: 0 }, alto: 184 }, [
          ['En «Pendiente como razón de cambio» viste que una recta que sube tiene pendiente positiva.', {}],
          ['Aquí cada punto es una persona: horas de estudio y puntaje.', { n: 1 }],
          ['Ana estudió dos horas y sacó 40: su punto va en (2, 40).', { n: 2, l: 1 }],
          ['Con más personas aparece una nube de puntos.', { n: 6, l: 0 }],
          ['Si la nube sube, a más horas suele haber más puntaje.', { r: 1 }],
        ], 'Cada punto es un caso con dos datos; la nube muestra cómo van juntos.'),
        xpHaz('hoja', 'Cada punto es un día: temperatura y helados vendidos. La nube sube. Subraya lo que se puede leer.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los días más calientes suelen venderse más helados.'], ['Cada grado más vende exactamente 10 helados más.'], ['El calor no tiene relación con los helados.']], pista: 'Una nube que sube dice «suele», no «exactamente».' }, 'Una nube que sube: correlación positiva.')],
    ],
    despues: [
      ['Más difícil: el punto raro y predecir lejos',
        xpMira('dibujo', 'Dos trampas: un **punto raro** que cambia la lectura y **predecir** muy lejos de los datos medidos.', { dib: nube, v: { n: 6, l: 0, r: 1, o: 0, e: 0 }, alto: 184 }, [
          ['Esta nube sube con claridad.', {}],
          ['Aparece un punto raro: mucho estudio y poco puntaje.', { o: 1 }],
          ['Debilita la correlación, pero no la vuelve negativa.', {}],
          ['Otra trampa: alargar la línea muy lejos de los datos.', { e: 1 }],
          ['Con datos de 1 a 6 horas, predecir para 20 horas no es confiable.', {}],
        ], 'Un punto raro debilita; predecir fuera de los datos no es confiable.'),
        xpHaz('hoja', 'Con niños de 2 a 10 años, la línea es estatura = 6 · edad + 80, en cm. Subraya la predicción **menos** confiable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['A los 5 años: 110 cm'], ['A los 8 años: 128 cm'], ['A los 40 años: 320 cm']], pista: 'Busca la edad que queda fuera de los datos medidos.' }, 'Los 40 años están lejos de los datos: nadie mide 3.2 m.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En 30 ciudades, donde hay más bibliotecas hay menos delitos (r = −0.7). ¿Qué conclusión se apoya en los datos?', { letras: ['A', 'B', 'C', 'D'], paras: [['Construir bibliotecas baja los delitos.'], ['Hay una relación negativa y bastante fuerte entre las dos.'], ['No hay relación porque r es negativo.'], ['Toda ciudad con muchas bibliotecas tiene pocos delitos.']] }, [
        ['Los datos muestran que van juntas, no que una cause la otra.', {}],
        ['Esta afirma una causa: haría falta un experimento.', { luz: [0], nota: { 0: 'causa' } }],
        ['Esta lee el signo como si no hubiera relación.', { luz: [2], nota: { 2: 'signo' } }],
        ['Esta generaliza a todas: una correlación admite excepciones.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Negativa y bastante fuerte, sin hablar de causa: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Correlación dice sentido y fuerza; nunca causa ni «todos».'),
      xpHaz('hoja', 'En 50 familias, las que tienen más carros gastan más en comida (r = 0.6). Subraya la conclusión que se apoya en los datos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Comprar un carro hace gastar más en comida.'], ['Las familias con más carros suelen gastar más en comida.'], ['No hay relación: 0.6 está lejos de 1.'], ['Toda familia con dos carros gasta más que una con uno.']], pista: 'Descarta las que hablan de causa, de siempre o de ninguna relación.' }, 'Positiva y moderada: «suelen», sin causa.')],
    cierre: 'Cada punto es un caso; la nube dice si van juntas y qué tan fuerte, pero ir juntas no es causar.',
  });

  xpAmplia('icf-ma-numeros-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('dibujo', 'Una **fracción** parte un entero en pedazos iguales y toma algunos.', { dib: barra, v: { d: 5, n: 0, t: '' }, alto: 136 }, [
          ['En «Porcentajes y cambios» viste que el 25 % es la cuarta parte.', {}],
          ['El de abajo, el denominador, dice en cuántos pedazos iguales se parte.', { t: 'denominador: 5 pedazos' }],
          ['El de arriba, el numerador, dice cuántos pedazos se toman.', { n: 3, t: '3/5' }],
          ['La raya es una división: tres entre cinco da 0.6.', { t: '3/5 = 0.6' }, '$3 \\div 5 = 0.6$'],
          ['Y 0.6 es lo mismo que 60 de cada 100: el 60 %.', { t: '3/5 = 0.6 = 60 %' }],
        ], 'Abajo, en cuántas partes; arriba, cuántas se toman.'),
        xpHaz('fichas', 'Una barra está partida en 8 pedazos iguales y se pintan 2. Pon la fracción simplificada y su decimal.', { slots: fila('fracción', 'decimal'), fichas: ['1/4', '0.25', '1/8', '0.28', '4/2'], meta: ['1/4', '0.25'], alto: 96, pista: 'Dos de ocho es lo mismo que una de cuatro.' }, '$\\tfrac{2}{8} = \\tfrac{1}{4} = 0.25$.')],
    ],
    despues: [
      ['Más difícil: comparar formas distintas',
        xpMira('dibujo', 'Para comparar números escritos de distinta forma, se pasan **todos a decimal**. ¿Cuál es mayor: 3/8, 0.4 o 35 %?', { dib: comparar, v: { a: 0, b: 0, c: 0, o: 0, t: 0 }, alto: 254 }, [
          ['Tres octavos es tres entre ocho.', { a: 1 }, '$3 \\div 8 = 0.375$'],
          ['Al decimal se le agregan ceros para comparar cifra por cifra.', { b: 1 }],
          ['El porcentaje se divide entre cien.', { c: 1 }],
          ['Ya en decimales, se ordenan sin problema.', { o: 1 }],
          ['Trampa: creer que 3/8 es grande porque el ocho es grande.', { t: 1 }],
        ], 'Todo a decimal, con las mismas cifras, y después se compara.'),
        xpHaz('fichas', 'Pon el **mayor** y el **menor** de: 2/3, 0.6 y 65 %.', { slots: fila('mayor', 'menor'), fichas: ['2/3', '0.6', '65 %'], meta: ['2/3', '0.6'], alto: 96, pista: 'Pasa todos a decimal: 2 entre 3 da 0.666…' }, '0.666…, 0.6 y 0.65.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una célula mide $2 \\cdot 10^{-5}$ m y un grano de arena, $5 \\cdot 10^{-4}$ m. ¿Cuántas veces más grande es el grano?', { letras: ['A', 'B', 'C', 'D'], paras: [['2.5 veces'], ['25 veces'], ['250 veces'], ['0.04 veces']] }, [
        ['Cuántas veces más grande: se divide el grande entre el pequeño.', {}, '$\\tfrac{5 \\cdot 10^{-4}}{2 \\cdot 10^{-5}}$'],
        ['Los números de adelante: cinco entre dos es 2.5.', {}],
        ['Las potencias se restan: menos cuatro menos menos cinco es uno.', {}, '$10^{-4 - (-5)} = 10^1$'],
        ['Esta olvidó la potencia de diez.', { luz: [0], nota: { 0: 'sin la potencia' } }],
        ['Esta dividió al revés: daría menos de uno.', { luz: [3], nota: { 3: 'al revés' } }],
        ['2.5 por 10 da 25: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Divide los números de adelante y resta los exponentes.'),
      xpHaz('hoja', 'Un glóbulo rojo mide $8 \\cdot 10^{-6}$ m y una hormiga, $4 \\cdot 10^{-3}$ m. Subraya cuántas veces más larga es la hormiga.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['50 veces'], ['500 veces'], ['5 000 veces'], ['0.002 veces']], pista: 'Divide los números de adelante y resta los exponentes; 4 entre 8 da 0.5.' }, '$0.5 \\cdot 10^{3} = 500$.')],
    cierre: 'Fracción, decimal y porcentaje son el mismo número; para comparar, a decimal; en potencias, resta exponentes.',
  });

  xpAmplia('icf-ma-numeros-2', {
    conecta: 'icf-ma-azar-4',
    desde: [
      ['Desde cero: qué es un conjunto',
        xpMira('dibujo', 'Un **conjunto** es una colección bien definida: se sabe con seguridad quién está y quién no.', { dib: conjunto, v: { e: 0, f: 0, t: '' }, alto: 180 }, [
          ['En «Tablas y eventos dependientes» contaste casos en una tabla de dos entradas.', {}],
          ['Ejemplo: los días de la semana que empiezan por m.', { t: 'el rectángulo es el universo' }],
          ['Martes y miércoles cumplen: son sus elementos y van adentro.', { e: 1, t: 'elementos: adentro' }],
          ['El lunes no empieza por m: queda afuera, pero en el universo.', { f: 1, t: 'el resto: afuera' }],
          ['«Los días bonitos» no sería un conjunto: depende del gusto.', { t: 'bien definido: sin gustos' }],
        ], 'Conjunto: se sabe quién está; el rectángulo es el universo.'),
        xpHaz('hoja', 'Subraya la colección que **sí** es un conjunto bien definido.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las canciones bonitas'], ['Los números pares menores que 10'], ['Las personas altas del barrio']], pista: 'Busca la que no depende del gusto de cada quien.' }, '{2, 4, 6, 8}: no hay duda de quién está.')],
    ],
    despues: [
      ['Más difícil: «juega fútbol» no es «solo fútbol»',
        xpMira('dibujo', 'De 40 estudiantes, 18 juegan fútbol, 15 baloncesto y 7 los dos. Las palabras **solo** y **ninguno** mandan.', { dib: venn, v: { a: 0, b: 0, c: 0, u: 0, t: '' }, alto: 172 }, [
          ['«Juegan fútbol» incluye a los que también juegan baloncesto.', { t: '18 incluye a los 7' }],
          ['Siete juegan los dos: van al centro.', { b: 1, t: 'centro: 7' }],
          ['Solo fútbol: dieciocho menos siete, once.', { a: 1, t: 'solo F: 11' }, '$18 - 7 = 11$'],
          ['Solo baloncesto: quince menos siete, ocho.', { c: 1, t: 'solo B: 8' }, '$15 - 7 = 8$'],
          ['Ninguno: cuarenta menos los que están adentro.', { u: 1, t: 'ninguno: 14' }, '$40 - 26 = 14$'],
          ['Trampa: restar 18 y 15 de 40 sin quitar el cruce.', {}, '$40 - 33 = 7$'],
        ], 'Llena el centro primero; «solo» resta el cruce.'),
        xpHaz('fichas', 'De 50 personas, 30 leen noticias en el celular, 25 en papel y 12 de las dos formas. Pon solo papel y ninguna.', { slots: fila('solo papel', 'ninguna'), fichas: ['13', '7', '25', '12', '5'], meta: ['13', '7'], alto: 96, pista: 'Empieza por el centro, 12, y después cuenta los de adentro.' }, '$25 - 12 = 13$; adentro hay 43 y $50 - 43 = 7$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Todos los que hacen teatro (T) también cantan (C), pero algunos que cantan no hacen teatro. ¿Qué diagrama lo representa?', { dib: diagramas, v: { n: ['', '', '', ''], t: '' }, alto: 200 }, [
        ['«Todos los de teatro cantan»: nadie de teatro queda fuera de canto.', { t: 'T no se sale de C' }],
        ['Separados diría que nadie hace las dos cosas.', { n: ['nadie ambas', '', '', ''] }],
        ['Aquí canto está dentro de teatro: está invertido.', { n: ['nadie ambas', '', 'invertido', ''] }],
        ['Al cruzarse, queda gente de teatro que no canta.', { n: ['nadie ambas', '', 'invertido', 'T sobra'] }],
        ['Teatro dentro de canto, y canto con gente de sobra: sirve.', { n: ['nadie ambas', 'sirve', 'invertido', 'T sobra'] }],
      ], '«Todos los A son B»: el círculo de A va dentro del de B.'),
      xpHaz('hoja', 'Todas las aves tienen plumas y ningún reptil tiene plumas. Subraya cómo quedan los conjuntos de reptiles (R) y aves (A).', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['R y A se cruzan.'], ['R queda dentro de A.'], ['R y A quedan separados.'], ['A queda dentro de R.']], pista: 'Si un reptil no tiene plumas, ¿puede ser ave?' }, 'Ningún reptil es ave: no se tocan.')],
    cierre: 'Un conjunto deja claro quién está; llena el diagrama del centro hacia afuera y lee bien «todos» y «solo».',
  });

  xpAmplia('icf-ma-numeros-3', {
    conecta: 'icf-ma-curvas-2',
    desde: [
      ['Desde cero: una lista con lugares',
        xpMira('dibujo', 'Una **sucesión** es una lista en orden: primero, segundo, tercero… Cada lugar tiene su número.', { dib: palillos, v: { n: 0, t: '' }, alto: 136 }, [
          ['En «Exponenciales y logarítmicas» viste cantidades que se multiplican paso a paso.', {}],
          ['Con palillos, un cuadrado usa cuatro.', { n: 1, t: 'lugar 1: 4 palillos' }],
          ['Dos cuadrados pegados usan siete: el lado del medio se comparte.', { n: 2, t: '4, 7' }],
          ['Tres usan diez: cada cuadrado nuevo suma tres.', { n: 3, t: '4, 7, 10' }],
          ['Para el lugar n: uno más tres por n.', { n: 4, t: 'lugar n: 1 + 3n' }, '$1 + 3 \\cdot 4 = 13$'],
        ], 'La regla del lugar n permite saltar a cualquier término.'),
        xpHaz('fichas', 'Con la regla 1 + 3n, pon cuántos palillos usan 10 cuadrados y cuántos cuadrados se hacen con 61 palillos.', { slots: fila('10 cuadrados', 'con 61'), fichas: ['31', '20', '30', '21', '40'], meta: ['31', '20'], alto: 96, pista: 'Reemplaza n = 10; para 61, quita uno y divide entre tres.' }, '$1 + 30 = 31$ y $(61 - 1) \\div 3 = 20$.')],
    ],
    despues: [
      ['Más difícil: término o suma',
        xpMira('dibujo', 'El examen distingue **el término** de un lugar y **la suma** de varios. Sucesión 3, 5, 7…', { dib: parejas, v: { n: 0, k: 0, s: 0, p: 0, t: 0 }, alto: 206 }, [
          ['La sucesión 3, 5, 7… suma dos cada vez.', { n: 10 }],
          ['El término diez está a nueve saltos del tres.', { k: 1 }, '$3 + 9 \\cdot 2 = 21$'],
          ['La suma de los diez primeros junta todos los términos.', { k: 0, s: 1 }],
          ['Se emparejan primero y último: cinco parejas de 24.', { p: 1 }, '$5 \\cdot 24 = 120$'],
          ['Trampa: responder 21 cuando piden la suma.', { k: 1, t: 1 }],
        ], 'Término: un lugar. Suma: todos hasta ese lugar.'),
        xpHaz('fichas', '2, 6, 10, 14… Pon el término 8 y la suma de los 8 primeros.', { slots: fila('término 8', 'suma de 8'), fichas: ['30', '128', '32', '34', '256'], meta: ['30', '128'], alto: 96, pista: 'Siete saltos de 4; luego empareja el primero con el último.' }, '$2 + 7 \\cdot 4 = 30$ y $4 \\cdot 32 = 128$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tira de papel de 2 m se dobla por la mitad una y otra vez. ¿Qué afirmación sobre su largo es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Tras el tercer doblez mide 0.5 m.'], ['Su largo se acerca a 0.'], ['Pierde 0.5 m en cada doblez.'], ['Tras 4 dobleces mide 0.']] }, [
        ['Cada doblez multiplica el largo por un medio: 1, 0.5, 0.25…', {}, '$2 \\cdot \\tfrac{1}{2} = 1$'],
        ['Esta cuenta un doblez de menos: 0.5 m es tras el segundo.', { luz: [0], nota: { 0: 'un paso menos' } }],
        ['Esta resta siempre lo mismo: sería aritmética.', { luz: [2], nota: { 2: 'resta' } }],
        ['Esta dice que llega a cero: solo se acerca.', { luz: [3], nota: { 3: 'no llega' } }],
        ['El largo se achica sin fin hacia cero: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Multiplicar por menos de 1 acerca a cero sin llegar.'),
      xpHaz('hoja', 'Un tanque pierde la mitad de su agua cada semana; hoy tiene 80 litros. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En 2 semanas tiene 40 litros.'], ['Cada semana pierde 40 litros.'], ['El agua se acerca a 0 sin llegar a 0.'], ['En 4 semanas queda vacío.']], pista: 'Escribe 80, 40, 20, 10… y mira qué hace la lista.' }, '80, 40, 20, 10, 5… cada vez la mitad.')],
    cierre: 'Una sucesión es una lista con lugares: halla la regla, separa término de suma y mira a qué se acerca.',
  });
}
;
//#archivo js/explora-icf-cn.js
// Preicfes · Ciencias Naturales, mundo 1 «Indagación Científica» (Explora, escenas «hoja» y «dibujo»). Experimentos cortos propios.
{
  const n1 = x => String(Math.round(x * 10) / 10);
  // Dos vasos con hielo: lo que queda (0 a 1) en cada uno y lo que cambia entre ellos.
  const vasos = (v, K) => [[90, v.a, v.ra], [250, v.b, v.rb]].map(([x, h, r]) => K.pl([[x - 40, 40], [x - 34, 150], [x + 34, 150], [x + 40, 40]], 'lm') + K.r(x - 26, 146 - 90 * h, 52, 90 * h, 'fa', 6) + K.t(x, 172, r, 's')).join('') + K.f(v.f, K.t(170, 24, v.txt, 'ta'));
  // Puntos sobre ejes: datos [x, y], con X de 0 a 5 y Y de 0 a hi.
  const X = x => 52 + x * 52, Y = (y, hi) => 160 - y / hi * 130;
  const ejes = (K, hi, st, ex, ey) => { let h = K.l(52, 160, 322, 160, 'lm') + K.l(52, 160, 52, 22, 'lm') + K.t(187, 194, ex, 's tm') + K.t(56, 16, ey, 's tm', 'start'); for (let k = 0; k <= hi; k += st) h += K.l(52, Y(k, hi), 318, Y(k, hi), 'ls') + K.t(46, Y(k, hi) + 4, k, 's tm', 'end'); for (let k = 1; k <= 5; k++) h += K.t(X(k), 176, k, 's tm'); return h; };
  const puntos = (v, K) => ejes(K, 50, 10, 'cucharadas de sal', 'minutos') + [[1, 40], [2, 34], [3, 28], [4, 22]].map(([x, y], i) => K.f(v.n - i, K.c(X(x), Y(y, 50), 6, 'fA'))).join('') + K.f(v.l, K.l(X(0.6), Y(42.4, 50), X(4.3), Y(20.2, 50), 'lg')) + K.f(v.q, K.l(X(4.3), Y(20.2, 50), X(5), Y(16, 50), 'lg d') + K.t(X(5), Y(16, 50) - 10, '?', 'ta'));
  // Tres materas con distinta agua (y una de control): qué se cambia, qué se mide y qué se deja igual.
  const papeles = (v, K) => {
    const mata = (x, alto, gotas, f) => {
      let s = '';
      const t = 170 - 8 - alto;
      s += K.l(x, 170, x, t, 'lo gr') + `<ellipse class="xf fo" cx="${x - 9}" cy="${K.n(t + 8 + alto * 0.35)}" rx="10" ry="5"/><ellipse class="xf fo" cx="${x + 9}" cy="${K.n(t + 4)}" rx="10" ry="5"/>`;
      s += K.p([[x - 22, 170], [x + 22, 170], [x + 16, 196], [x - 16, 196]], v.c > 0.5 ? 'fg' : 'fc') + K.l(x - 19, 176, x + 19, 176, 'lm');
      for (let k = 0; k < gotas; k++) s += K.f(f, `<g class="xv-flota" style="--xd:${-k * 0.5}s">${K.c(x, 18 + k * 15, 5.5, 'fa')}</g>`);
      return s;
    };
    let h = [0, 1, 2].map(i => mata(54 + i * 76, 8 + [22, 42, 62][i] * v.b, i + 1, v.a)).join('');
    h += K.f(v.e, mata(290, 8 + 42 * v.b, 2, v.e) + K.t(290, 66, 'lo de', 's tf') + K.t(290, 82, 'siempre', 's tf') + K.t(290, 210, 'control', 's tf'));
    h += K.f(v.c, `<g class="xv-late">${K.c(16, 22, 10, 'fG')}</g>`);
    [0, 1, 2].forEach(i => {
      const t = 162 - (8 + [22, 42, 62][i] * v.b);
      h += K.f(v.d, VV.flecha(54 + i * 76, 26 + (i + 1) * 15, 54 + i * 76, t - 8, 'lg', { fluye: true }));
    });
    h += K.f(v.a, K.t(30, 224, 'se cambia: el agua', 'ta', 'start')) + K.f(v.b, K.t(30, 241, 'se mide: la altura', 'tg', 'start'));
    return h + K.f(v.c, K.t(30, 257, 'igual en todas: tierra y sol', 's tm', 'start'));
  };
  // Tres frases y una prueba: la hipótesis predice; si los puntos la contradicen, se cambia ella.
  const hipotesis = (v, K) => {
    const turno = v.d > 0.5 ? 0 : v.c > 0.5 ? 2 : v.b > 0.5 ? 1 : v.a > 0.5 ? 0 : -1;   // la frase de la que se habla
    let h = [['más abono, más crece', 'hipótesis', v.a], ['las plantas son bonitas', 'opinión', v.b], ['¿crecen con abono?', 'pregunta', v.c]]
      .map(([s, tag, f], i) => VV.chip(112, 20 + i * 32, s, i === turno ? 'fa' : 'fc') + K.f(f, VV.chip(280, 20 + i * 32, tag, i ? 'fc' : 'fg'))).join('');
    const E = VV.ejes(70, 222, 214, 96, { xl: 'abono', yl: 'altura' });
    h += E.h + K.f(v.l, K.l(84, 204, 84 + 188 * v.l, 204 - 70 * v.l, v.d > 0.5 ? 'lm d' : 'la d') + K.f(1 - v.d, K.t(272, 120, 'predice', 's ta', 'end')));
    h += [182, 178, 184, 180].map((y, i) => K.f(v.d * 4 - i, VV.punto(104 + i * 48, y, 'fG', 6))).join('');
    h += K.f(v.d, K.l(264, 126, 280, 142, 'lf gr') + K.l(280, 126, 264, 142, 'lf gr') + K.l(90, 181, 280, 181, 'lg d') + K.t(284, 168, 'se cambia', 's tf'));
    return h + K.f(v.e, [0, 1, 2, 3].map(i => `<circle class="xl lf" cx="${104 + i * 48}" cy="${[182, 178, 184, 180][i]}" r="12"/>`).join('') + K.t(168, 244, 'los datos no se retocan', 's tf'));
  };
  // Veinte pilas probadas: hasta dónde llega cada conclusión.
  const pilas = (v, K) => {
    const pila = (x, y, tono) => K.r(x + 5, y - 4, 6, 4, tono, 1) + K.r(x, y, 16, 18, tono, 3);
    let h = '';
    for (let i = 0; i < Math.round(20 * v.a); i++) h += pila(26 + (i % 5) * 24, 34 + Math.floor(i / 5) * 24, 'fa');
    h += K.f(v.a, K.t(82, 142, '20 pilas: 9 h', 'ta'));
    h += K.f(v.v, '<rect class="xl lo gr" x="16" y="22" width="132" height="104" rx="8"/>');
    h += K.f(v.m, Array.from({ length: 12 }, (_, i) => { const x = 206 + (i % 4) * 26, y = 38 + Math.floor(i / 4) * 28; return pila(x, y, 'fc') + K.t(x + 8, y + 13, '?', 's tm'); }).join('') +
      '<rect class="xl lf d" x="8" y="14" width="324" height="116" rx="10"/>' + K.t(250, 142, '¿otras marcas?', 's tf'));
    h += K.f(v.k, VV.chip(268, 158, '¿por el color?', 'ff') + VV.flecha(214, 158, 150, 118, 'lf', { fluye: true }));
    h += K.f(v.v, K.t(20, 184, 'esas 20 duraron 9 h: válida', 'to', 'start'));
    h += K.f(v.m, K.t(20, 204, 'todas las marcas: dice de más', 'tf', 'start'));
    h += K.f(v.k, K.t(20, 224, 'por su color: inventa la causa', 'tf', 'start'));
    return h + K.f(v.z, VV.chip(70, 246, 'todos', 'ff') + VV.chip(170, 246, 'siempre', 'ff') + VV.chip(272, 246, 'porque', 'ff'));
  };
  // Cuatro medidas del mismo experimento sobre una escala de segundos.
  const repite = (v, K) => {
    const Q = x => 90 + (x - 4) * 40, D = [5.1, 5.0, 8.7, 4.9];
    let h = K.f(v.g * (1 - v.s), K.r(Q(4.7), 26, Q(5.3) - Q(4.7), 138, 'fa', 8)) + K.l(82, 170, 334, 170, 'lm');
    for (let t = 4; t <= 10; t++) h += K.l(Q(t), 166, Q(t), 174, 'lm') + K.t(Q(t), 188, t, 's tm');
    h += K.t(320, 160, 'segundos', 's tm', 'end');
    D.forEach((d, i) => {
      const y = 44 + i * 30, f = Math.max(0, Math.min(1, v.n - i)) * (i === 2 ? 1 : 1 - 0.85 * v.s);
      h += K.f(f, K.t(14, y + 4, `medida ${i + 1}`, 's tm', 'start') + K.l(82, y, Q(d), y, 'ls') + VV.punto(Q(d), y, i === 2 && v.r > 0.5 ? 'fF' : 'fA', 6) + K.t(Q(d) + 13, y + 4, d.toFixed(1), 's', 'start'));
    });
    h += K.f(v.g * (1 - v.s) * (1 - v.p), K.t(Q(5), 18, 'se parecen', 's ta'));
    h += K.f(v.r * (1 - v.p), K.t(Q(8.7), 86, 'sospechosa', 's tf'));
    h += K.f(v.s, K.t(250, 140, '¿quién lo notaría?', 's tf'));
    h += K.f(v.p, K.l(Q(5), 28, Q(5), 164, 'lg gr') + K.l(Q(5.925), 28, Q(5.925), 164, 'lf d'));
    return h + K.f(v.p, K.t(170, 210, 'promedio sin el raro: 5.0 s', 'tg') + K.t(170, 230, 'con el raro: 5.9 s', 'tf'));
  };

  xpLec('icf-cn-indaga-1', [
    ['Cambiar una sola cosa',
      xpMira('dibujo', 'Empecemos por la idea: para saber si algo influye, se cambia **solo eso**.', { dib: vasos, v: { a: 1, b: 1, ra: 'con sal', rb: 'sin sal', f: 0, txt: '' }, alto: 186 }, [
        ['Dos vasos con el mismo hielo. A uno se le echa sal.', {}],
        ['A los diez minutos, el de sal se derritió más.', { a: 0.3, b: 0.7 }],
        ['Como solo cambió la sal, la diferencia es por la sal.', { f: 1, txt: 'solo cambió la sal' }],
        ['Pero si el de sal estuviera además al sol…', { f: 1, txt: '¿sal o sol?', ra: 'sal y sol', rb: 'sin sal, sombra' }],
        ['…no se sabría cuál de las dos cosas lo derritió.', {}],
      ], 'Si cambian dos cosas a la vez, no se sabe cuál fue.'),
      xpHaz('hoja', '¿El color del vaso influye en que se caliente el agua? Subraya la prueba que sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Vaso negro al sol, blanco a la sombra.'], ['Vaso negro y blanco, iguales, los dos al sol.'], ['Vaso negro lleno, blanco a la mitad.']], pista: 'En esa cambian dos cosas. Busca la que solo cambia el color.' }, 'Solo debe ser distinto el color.')],
    ['Los nombres de las variables',
      xpMira('dibujo', 'Segunda idea: en todo experimento hay tres papeles.', { dib: papeles, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 260 }, [
        ['Lo que el investigador cambia a propósito: el agua.', { a: 1 }],
        ['Lo que mide para ver el efecto: cuánto crecen.', { b: 1 }],
        ['Lo que deja igual para no confundirse.', { c: 1 }],
        ['La dependiente «depende» de la que se cambió.', { d: 1 }],
        ['Y un grupo sin el cambio sirve de comparación: el control.', { e: 1, d: 0 }],
      ], 'Independiente: se cambia. Dependiente: se mide. Controlada: igual.'),
      xpHaz('hoja', 'Se prueban tres jabones en manchas iguales y se mide cuánto tardan en salir. Pon los papeles.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['dependiente', 'controlada', 'independiente'], meta: [2, 0, 1], paras: [['El jabón'], ['El tiempo'], ['La mancha']], pista: 'Pregunta qué se cambia, qué se mide y qué se deja igual.' }, 'El jabón se cambia, el tiempo se mide, la mancha es igual.')],
    ['Una hipótesis se puede tumbar',
      xpMira('dibujo', 'Tercera idea: una **hipótesis** es una respuesta que los datos pueden desmentir.', { dib: hipotesis, v: { a: 0, l: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 252 }, [
        ['Esta dice qué pasará: se puede medir y fallar.', { a: 1, l: 1 }],
        ['Esta es un gusto: ninguna regla la mide.', { b: 1 }],
        ['Esta pregunta, todavía no responde.', { c: 1 }],
        ['Si los datos la contradicen, se cambia la hipótesis.', { d: 1 }],
        ['Los datos no se cambian para darle la razón.', { e: 1 }],
      ], 'Una hipótesis dice algo que se puede medir y que puede resultar falso.'),
      xpHaz('hoja', 'Subraya la hipótesis que se puede poner a prueba.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El perro es el mejor animal.'], ['¿Duermen mucho los gatos?'], ['Un gato duerme más horas que un perro.'], ['Los gatos son misteriosos.']], pista: 'Esa pregunta u opina. Busca la que se puede medir con un reloj.' }, 'Horas de sueño: se miden y se comparan.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se quiere saber si el agua caliente disuelve más rápido el azúcar. **Tacha** las dos cosas que **no** deben cambiar.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Cuánta azúcar se echa'], ['La temperatura del agua'], ['Cuánta agua hay']], pista: 'Alguna de las tachadas es justo lo que se quiere estudiar.' }, 'Solo la temperatura cambia.')],
  ], 'Cambia una cosa, mide otra, deja lo demás igual y acepta lo que digan los datos.');

  xpLec('icf-cn-indaga-2', [
    ['Leer la tendencia',
      xpMira('dibujo', 'Empecemos por la idea: más que un dato suelto, importa **hacia dónde van** todos.', { dib: puntos, v: { n: 0, l: 0, q: 0 }, alto: 200 }, [
        ['Con una cucharada de sal, el hielo tarda 40 minutos en derretirse.', { n: 1 }],
        ['Con dos, 34; con tres, 28; con cuatro, 22.', { n: 4 }],
        ['Todos bajan: a más sal, menos tiempo.', { l: 1 }],
        ['Y bajan parejo: 6 minutos por cucharada.', {}, '$40 - 34 = 6 \\qquad 28 - 22 = 6$'],
        ['Para cinco cucharadas se puede predecir, no asegurar.', { q: 1 }, '$22 - 6 = 16$'],
      ], 'Mira si sube, baja o sigue igual, y cuánto en cada paso.'),
      xpHaz('dibujo', 'Con 1, 2 y 3 cucharadas de levadura, una masa tarda 48, 40 y 32 minutos en crecer. Si sigue igual, lleva el punto a lo que tardaría con **4**.', { dib: (v, K) => ejes(K, 50, 10, 'cucharadas de levadura', 'minutos') + [[1, 48], [2, 40], [3, 32]].map(([x, y]) => K.c(X(x), Y(y, 50), 6, 'fA')).join('') + K.l(X(4), 160, X(4), Y(v.y, 50), 'lm d'), v: { y: 44 }, metas: { y: 24 }, alto: 200, manijas: [{ k: 'y', min: 0, max: 50, paso: 2, r: 10, en: v => [X(4), Y(v.y, 50)], de: (x, y) => (160 - y) / 130 * 50 }],
        lee: v => `$32 \\to ${n1(v.y)}$`, dice: v => `De 3 a 4 cucharadas cambiaría ${Math.abs(32 - v.y)} minutos.` }, 'Baja 8 en cada paso: $32 - 8 = 24$.')],
    ['Qué se puede concluir',
      xpMira('dibujo', 'Segunda idea: una conclusión no puede decir **más** que los datos.', { dib: pilas, v: { a: 0, v: 0, m: 0, k: 0, z: 0 }, alto: 260 }, [
        ['Estos son los datos: veinte pilas de una marca, 9 horas.', { a: 1 }],
        ['Esta dice justo lo que se midió.', { v: 1 }],
        ['Esta habla de marcas que nadie probó.', { m: 1 }],
        ['Esta da una causa que nadie investigó.', { k: 1 }],
        ['Cuidado con «todos», «siempre» y «porque».', { z: 1 }],
      ], 'Si habla de algo que no se midió, dice de más.'),
      xpHaz('hoja', 'En 30 casas con huerta se gastó menos en mercado que en 30 sin huerta. **Tacha** las dos que dicen de más.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['En todo el país pasa lo mismo.'], ['Esas 30 casas con huerta gastaron menos.'], ['La huerta cura enfermedades.']], pista: 'Alguna de las tachadas dice justo lo que se midió.' }, 'Ni el país ni las enfermedades se midieron.')],
    ['Repetir y medir bien',
      xpMira('dibujo', 'Tercera idea: una medida puede fallar; **repetir** descubre el error.', { dib: repite, v: { n: 0, g: 0, r: 0, s: 0, p: 0 }, alto: 238 }, [
        ['Cuatro veces el mismo experimento.', { n: 4 }],
        ['Tres se parecen: alrededor de 5 segundos.', { g: 1 }],
        ['Una se aparta: algo pasó al medir.', { r: 1 }],
        ['Si solo se hubiera medido esa, el error no se vería.', { s: 1 }],
        ['Con muchos datos se usa el promedio, revisando los raros.', { s: 0, p: 1 }],
      ], 'Una sola medida no muestra su error; varias, sí.'),
      xpHaz('hoja', 'Subraya la medida que habría que **repetir**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['21.2 °C'], ['12.1 °C'], ['21.0 °C'], ['21.3 °C']], pista: 'Esa se parece a las otras. Busca la que se aparta.' }, 'Parece que cambiaron las cifras de lugar.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Con 10, 20 y 30 g de abono la planta creció 4, 7 y 7 cm. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['A más abono, siempre crece más.'], ['De 20 a 30 g no creció más.'], ['Con 40 g va a morir.']], pista: 'Esa no cuadra con los tres datos o habla de algo que no se probó.' }, 'De 20 a 30 g siguió en 7 cm: eso dicen los datos.')],
  ], 'Lee la tendencia, no concluyas de más y repite para ver el error.');
}
;
//#archivo js/explora-icf-cn-pasos.js
// Preicfes · Ciencias Naturales, mundo 1 «Indagación Científica», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Laboratorio: una planta que crece (v.a de 0 a 1) junto a otra que no recibe nada; rótulos opcionales.
  const dosPlantas = (v, K) => X.foto(X.planta(100, 166, 34 + 34 * (v.a || 0), 1, { flor: v.flor }) + X.planta(240, 166, 34 + 10 * (v.a || 0), 0.9) +
    (v.r ? X.rot(100, 188, v.r1 || 'con abono') + X.rot(240, 188, v.r2 || 'sin abono') : '') + (v.lupa ? X.lupa(300, 40, 18) : '') +
    (v.preg ? X.rot(170, 26, v.preg, 'oscuro') : ''), 200, 'lab');
  // Botas y gripa suben en los mismos meses: la lluvia empuja las dos.
  const juntas = (v, K) => {
    const serie = (d, cls, f, tono) => {
      const q = d.map((y, i) => [44 + i * 50, 222 - y]), n = 1 + 5 * f, pts = q.slice(0, Math.floor(n + 1e-6));
      if (f < 0.02) return '';
      return VV.curva(pts, cls + ' gr') + pts.map(p => K.c(p[0], p[1], 4, tono)).join('');
    };
    let h = K.l(30, 222, 312, 222, 'lm') + K.t(310, 240, 'meses', 's tm', 'end') +
      serie([14, 24, 42, 62, 72, 50], 'la', v.a, 'fA') + serie([6, 13, 30, 46, 58, 34], 'lg', v.a, 'fG');
    h += VV.chip(58, 118, 'botas', 'fa') + VV.chip(282, 118, 'gripa', 'fg');
    h += K.f(v.t, VV.flecha(96, 118, 244, 118, 'lf', { fluye: v.x < 0.5 }) + K.t(170, 108, '¿causa?', 's tf'));
    h += K.f(v.x, K.l(161, 125, 179, 141, 'lf gr') + K.l(179, 125, 161, 141, 'lf gr'));
    h += K.f(v.l, K.c(146, 34, 15, 'fc') + K.c(169, 26, 20, 'fc') + K.c(194, 35, 14, 'fc') + K.r(134, 34, 72, 17, 'fc', 8) + K.t(170, 38, 'invierno', 's ta') +
      VV.particulas(140, 54, 62, 28, 10, { tono: 'fA', r: 2.5, t: 0.5, a: 9 }) + VV.flecha(130, 52, 76, 100, 'la gr', { fluye: true }) + VV.flecha(210, 52, 264, 100, 'la gr', { fluye: true }));
    return h + K.f(v.e, K.t(140, 246, 'causa: solo con experimento', 'tf'));
  };

  xpAmplia('icf-cn-indaga-1', {
    conecta: 'icf-cn-medir-4',
    desde: [
      ['Desde cero: qué es investigar',
        xpMira('dibujo', 'Antes de las palabras difíciles: **investigar** es hacerle una pregunta a la naturaleza y dejar que ella responda.', { dib: dosPlantas, v: { a: 0 }, alto: 200 }, [
          ['Ya sabes medir y leer relaciones. Investigar empieza con algo que llama la atención.', { lupa: 1 }],
          ['Por ejemplo: ¿el abono hace crecer más a una planta?', { lupa: 1, preg: '¿el abono ayuda?' }],
          ['Se arma una prueba: dos plantas, solo una recibe abono.', { r: 1, preg: '¿el abono ayuda?' }],
          ['Pasan los días y se mide cuánto crece cada una.', { r: 1, a: 1 }],
          ['La medida, no la opinión, responde la pregunta.', { r: 1, a: 1, flor: 1 }],
        ], 'Investigar es preguntar, probar, medir y responder con los datos.'),
        xpHaz('hoja', 'Una buena pregunta de investigación se puede responder **midiendo**. Subraya la que sí se puede investigar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['¿Es linda la rosa?'], ['¿Las plantas son felices?'], ['¿Una planta crece más con 4 horas de luz que con 2?']], pista: 'Esa pregunta no tiene una regla ni un instrumento que la mida. Busca la que dice qué se puede contar.' }, 'Horas de luz y centímetros se miden: esa sí se investiga.')],
    ],
    despues: [
      ['Más difícil: el grupo de control',
        xpMira('dibujo', 'Un paso más: la planta **sin** abono no sobra. Es el **control**, la que deja ver si el abono hizo algo.', { dib: dosPlantas, v: { a: 0, r: 1 }, alto: 200 }, [
          ['Imagina que solo hubiera una planta con abono.', { r: 1, r2: 'no está' }],
          ['Creció 10 cm. ¿Mucho o poco? No hay con qué comparar.', { a: 1, r: 1, r2: 'no está' }],
          ['Con el control al lado sí se ve la diferencia.', { a: 1, r: 1 }],
          ['El control vive igual: misma luz, agua y tierra.', { a: 1, r: 1, r2: 'control' }],
          ['Solo le falta lo que se está probando.', { a: 1, r: 1, r2: 'control', flor: 1 }],
        ], 'El grupo de control es igual a los demás, pero sin lo que se prueba.'),
        xpHaz('hoja', 'Se prueba si un jarabe calma la tos en 20 personas. Subraya el grupo que sirve de **control**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10 personas que toman el jarabe.'], ['10 personas parecidas que toman agua con azúcar.'], ['Personas que no tienen tos.']], pista: 'El control se parece en todo al grupo que recibe el jarabe y solo le falta el jarabe.' }, 'Se parecen en todo y no reciben el jarabe: ese es el control.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen casi nunca te piden la definición: te muestran **varios diseños** y preguntan cuál sirve.', { letras: ['A', 'B', 'C', 'D'], paras: [['Dos vasos al sol: uno con tapa, otro sin tapa.'], ['Un vaso con tapa al sol y otro sin tapa a la sombra.'], ['Un solo vaso con tapa.'], ['Dos vasos sin tapa al sol.']] }, [
          ['La pregunta: ¿la tapa evita que el agua se evapore?', {}],
          ['Esta cambia dos cosas: la tapa y el sol. Trampa.', { luz: [1], nota: { 1: 'dos cambios' } }],
          ['Esta no tiene con qué comparar.', { luz: [2], nota: { 2: 'sin control' } }],
          ['Esta no cambia la tapa: no prueba nada.', { luz: [3], nota: { 3: 'nada cambia' } }],
          ['Solo cambia la tapa: ese diseño responde.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Descarta los diseños que cambian dos cosas o que no tienen con qué comparar.'),
      xpHaz('hoja', 'Se quiere saber si la **temperatura** del agua cambia lo que tarda en disolverse un dulce. Subraya el diseño correcto.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Agua fría con un dulce entero y agua caliente con un dulce molido.'], ['Agua caliente con un dulce, una sola vez.'], ['Agua fría y caliente con dulces distintos.'], ['Agua fría y caliente, el mismo dulce y la misma cantidad de agua.']], pista: 'En esa cambia algo más que la temperatura, o no hay con qué comparar.' }, 'Solo cambia la temperatura: lo demás queda igual.')],
    cierre: 'Pregunta medible, una sola cosa cambia, un control para comparar.',
  });

  // Laboratorio: un vaso con agua al sol, su termómetro, el cronómetro y la tabla que se va llenando (v.k filas).
  const FILAS = [['0 min', '18 °C'], ['5 min', '21 °C'], ['10 min', '24 °C'], ['15 min', '27 °C']];
  const tomaDatos = (v, K) => X.foto(X.sol(40, 30, 16) + X.vaso(96, 166, 74, 96, 0.62, 'agua') + X.termometro(110, 160, 112, 0.25 + 0.12 * Math.min(4, v.k || 1), '') +
    X.cronometro(178, 62, 22, ['00:00', '00:00', '05:00', '10:00', '15:00'][Math.min(4, v.k || 0)]) +
    (v.k ? X.rot(268, 30, 'tiempo · °C', 'oscuro') : '') + FILAS.slice(0, v.k || 0).map(([a, b], i) => X.rot(268, 56 + i * 24, `${a} · ${b}`)).join('') +
    (v.par ? X.flecha(214, 56 + 24 * (v.k - 1) - 4, 236, 56 + 24 * (v.k - 1) - 4) : ''), 200, 'lab');

  xpAmplia('icf-cn-indaga-2', {
    conecta: 'icf-cn-indaga-1',
    desde: [
      ['Desde cero: qué es un dato',
        xpMira('dibujo', 'Antes de concluir hay que tener **datos**. Mira cómo nacen en un experimento sencillo: un vaso de agua al sol.', { dib: tomaDatos, v: { k: 0 }, alto: 200 }, [
          ['En la lección de variables viste que se cambia una cosa y se mide otra.', {}],
          ['Aquí cambia el tiempo al sol y se mide la temperatura del agua.', { k: 1 }],
          ['Un dato es una medida con su unidad: 18 °C, no «está fresca».', { k: 1 }],
          ['Se mide cada cinco minutos y se anota en orden: eso es una tabla.', { k: 3 }],
          ['Cada fila junta lo que cambió con lo que se midió.', { k: 4, par: 1 }],
          ['Esos pares, dibujados como puntos, forman una gráfica.', { k: 4 }],
        ], 'Un dato es una medida con número y unidad; la tabla los ordena en parejas.'),
        xpHaz('hoja', 'Un dato sirve para comparar porque tiene **número y unidad**. Subraya el que sí es un dato.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El agua se sentía calientica.'], ['A los 10 minutos, el agua marcó 24 °C.'], ['Al rato el vaso estaba como tibio.']], pista: 'Esa frase describe una sensación. Busca la que trae un número con su unidad.' }, 'Número, unidad y momento: con eso se puede comparar.')],
    ],
    despues: [
      ['Más difícil: ir juntos no es causar',
        xpMira('dibujo', 'Un paso más: que dos cosas **suban juntas** no prueba que una cause la otra. Puede haber una tercera detrás.', { dib: juntas, v: { a: 0, t: 0, x: 0, l: 0, e: 0 }, alto: 254 }, [
          ['Dos datos que suben al mismo tiempo.', { a: 1 }],
          ['Es tentador decir que uno causa el otro.', { t: 1 }],
          ['Pero nadie hizo un experimento con botas.', { x: 1 }],
          ['Hay una tercera cosa que mueve a las dos: el invierno.', { l: 1 }],
          ['Para hablar de causa hay que cambiar una sola cosa y controlar el resto.', { e: 1 }],
        ], 'Ir juntos es una relación; para decir «causa» hace falta un experimento controlado.'),
        xpHaz('hoja', 'En una ciudad, los barrios con más árboles midieron menos calor en la tarde. Subraya lo que esos datos **sí** permiten decir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sembrar un árbol baja la temperatura 5 °C.'], ['Donde había más árboles se midió menos calor.'], ['Los árboles son la única causa del fresco.']], pista: 'Esa frase pone un número o una causa que nadie probó. Busca la que repite lo medido.' }, 'Solo se midió que van juntos: eso es lo que se puede afirmar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Tres vasos con 50, 100 y 150 mL de agua, al sol: en una hora bajaron 4, 4 y 4 mL. Preguntan qué conclusión **apoyan** los datos.', { letras: ['A', 'B', 'C', 'D'], paras: [['A más agua en el vaso, más agua se evapora.'], ['En esa hora, la cantidad de agua no cambió lo que se evaporó.'], ['El agua siempre se evapora 4 mL por hora.'], ['Se evaporan 4 mL porque el sol calienta la superficie.']] }, [
        ['Antes de leer opciones, mira los datos: 4, 4 y 4.', {}],
        ['Esta suena lógica, pero los datos dicen lo contrario.', { luz: [0], nota: { 0: 'contra los datos' } }],
        ['Esta dice «siempre»: solo se midió una hora, un día.', { luz: [2], nota: { 2: 'absoluto' } }],
        ['Esta da una causa que el experimento no puso a prueba.', { luz: [3], nota: { 3: 'causa sin probar' } }],
        ['Esta dice justo lo que se midió: es la respuesta.', { luz: [1], nota: { 1: 'apoyada' } }],
      ], 'La buena repite lo medido; las trampas contradicen, generalizan o inventan causas.'),
      xpHaz('hoja', 'Lechugas con 2, 4 y 6 horas de luz al día pesaron 80, 120 y 160 g al mes. Subraya la conclusión que apoyan los datos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Con 10 horas pesarán 240 g sin falta.'], ['Las lechugas crecen solo por la luz.'], ['En este ensayo, a más horas de luz, más pesaron.'], ['La luz no influye en el peso de las lechugas.']], pista: 'Esa opción asegura algo que no se midió, dice «solo» o contradice la tabla.' }, 'Dice lo que pasó en el ensayo, sin «siempre» ni «solo».')],
    cierre: 'Un dato es una medida; concluye solo lo que muestran los datos, sin causas ni «siempre» de más.',
  });
}
;
//#archivo js/explora-icf-cn-medir.js
// Preicfes · Ciencias · mundo base «Medir y Leer Datos» (spec 2026-11-30-preicfes-cn-medir): explicación de cada lección, desde
// cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con ilustraciones XLAB: la regla, la probeta, la balanza, el
// dinamómetro y gráficas sobre papel. Los «Tu turno» se hacen sobre la escena (arrastrar una marca, poner fichas o notas al
// margen); solo la práctica del examen es A–D. Ejemplos propios, distintos de los de los ejercicios.
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 90, et: e }));
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const un = x => String(n(x));

  // La regla de 0 a 10 cm con un objeto de a hasta b (en cm) y, si se pide, la barra de lo que se lleva medido (l).
  const regla = v => {
    const X0 = 20, W = 300, px = c => X0 + c * W / 10;
    let s = `<rect x="${n(px(v.a))}" y="62" width="${n(Math.max(0, px(v.b) - px(v.a)))}" height="18" rx="5" fill="#d7263d"/>`;
    if (v.l != null) s += `<rect x="${n(px(v.a))}" y="88" width="${n(Math.max(0, v.l * W / 10))}" height="8" rx="4" fill="#1f5f9e"/>`;
    s += `<rect x="${X0 - 9}" y="104" width="${W + 18}" height="30" rx="3" fill="#f0d08a" stroke="#a37a2c"/>`;
    for (let k = 0; k <= 100; k += 1) s += `<line x1="${n(px(k / 10))}" y1="104" x2="${n(px(k / 10))}" y2="${k % 10 ? (k % 5 ? 109 : 113) : 118}" stroke="#5a4214" stroke-width="${k % 10 ? 0.6 : 1.1}"/>`;
    for (let c = 0; c <= 10; c++) s += T(px(c), 130, c, '#3b2a12', 10);
    return X.foto(s + T(170, 149, 'cm', '#f6efdc', 11) + (v.t ? X.rot(170, 26, v.t, 'oscuro') : ''), 160, 'papel');
  };
  // La escalera de unidades: cuatro escalones con el factor entre ellos; k = cuántos se ven.
  const escalera = v => {
    const nom = v.nom || ['km', 'm', 'cm', 'mm'], por = v.por || ['×1000', '×100', '×10'];
    let s = '';
    nom.slice(0, Math.round(v.k)).forEach((t, i) => {
      s += `<rect x="${14 + i * 80}" y="${34 + i * 26}" width="68" height="30" rx="6" fill="${i ? '#dfe9ef' : '#f0d9a8'}" stroke="#5d7684"/>` + T(48 + i * 80, 54 + i * 26, t, '#1d2328', 13);
      if (i) s += T(14 + i * 80, 24 + i * 26, por[i - 1], '#a3242a', 11);
      if (v.val) s += T(48 + i * 80, 80 + i * 26, v.val[i] || '', '#1f5f9e', 11);
    });
    return X.foto(s + (v.t ? X.rot(170, 180, v.t, 'oscuro') : ''), 196, 'lab');
  };
  // Instrumentos: v.i = 'balanza' | 'probeta' | 'resorte' | 'tres'; los textos salen de los datos.
  const mesa = v => {
    let s = '';
    if (v.i === 'balanza' || v.i === 'tres') s += X.balanza(v.i === 'tres' ? 70 : 170, 168, v.lec || '') + (v.obj ? `<rect x="${v.i === 'tres' ? 50 : 150}" y="112" width="40" height="26" rx="5" fill="#7a5229"/>` : '');
    if (v.i === 'probeta' || v.i === 'tres') s += X.probeta(v.i === 'tres' ? 176 : 130, 168, 120, v.niv ?? 0.4, 'agua', v.pl || '') + (v.pied ? `<circle cx="${v.i === 'tres' ? 176 : 130}" cy="152" r="9" fill="#7d8288"/>` : '');
    if (v.i === 'resorte' || v.i === 'tres') s += X.resorte(v.i === 'tres' ? 276 : 170, 30, v.n != null ? n(40 + v.n * 0.6) : (v.est ?? 60), v.peso || '') + (v.n != null ? T(250, 60, `${Math.round(v.n)} N`, '#a3242a', 14) : '');
    return X.foto(s + (v.r ? X.rot(170, 190, v.r, 'oscuro') : ''), 204, 'lab');
  };
  // Dos probetas: antes y después de meter una piedra, con la marca que se mueve (v.sube).
  const dos = v => {
    let s = X.probeta(96, 168, 130, v.antes / 100, 'agua', `${Math.round(v.antes)} mL`);
    if (v.piedra) s += X.probeta(220, 168, 130, v.despues / 100, 'agua', `${Math.round(v.despues)} mL`) + `<circle cx="220" cy="152" r="10" fill="#7d8288"/>`;
    if (v.r) s += X.rot(170, 182, v.r, 'oscuro');
    if (v.q != null) s += T(170, 28, `piedra: ${typeof v.q === 'number' ? Math.round(v.q) : v.q} mL`, '#a3242a', 13);
    return X.foto(s, 190, 'lab');
  };
  // Un gráfico sobre papel. v { pts: [[x,y]…], k: cuántos tramos, m: [x, y] marcador, ex, ey, xm, ym, sx, sy, rot }
  const grafica = v => {
    const x0 = 54, y0 = 158, W = 260, H = 126, px = a => x0 + a / v.xm * W, py = b => y0 - b / v.ym * H;
    let s = `<rect x="8" y="8" width="324" height="196" rx="8" fill="#fffdf6" stroke="#c9b98a"/>`;
    for (let a = 0; a <= v.xm; a += v.sx) s += `<line x1="${n(px(a))}" y1="${y0}" x2="${n(px(a))}" y2="${y0 - H}" stroke="#e3dcc2"/>` + T(px(a), y0 + 15, a, '#5d5a4a', 10);
    for (let b = 0; b <= v.ym; b += v.sy) s += `<line x1="${x0}" y1="${n(py(b))}" x2="${x0 + W}" y2="${n(py(b))}" stroke="#e3dcc2"/>` + T(x0 - 8, py(b) + 4, b, '#5d5a4a', 10, 'end');
    s += `<line x1="${x0}" y1="${y0}" x2="${x0 + W + 6}" y2="${y0}" stroke="#1d2328" stroke-width="1.6"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - H - 8}" stroke="#1d2328" stroke-width="1.6"/>`;
    s += T(x0 + W / 2, y0 + 32, v.ex, '#1f5f9e', 11) + T(x0 - 40, 22, v.ey, '#a3242a', 11, 'start');
    const k = Math.round(v.k ?? 99);
    (v.pts || []).slice(0, k + 1).forEach((q, i, a) => { if (i) s += `<line x1="${n(px(a[i - 1][0]))}" y1="${n(py(a[i - 1][1]))}" x2="${n(px(q[0]))}" y2="${n(py(q[1]))}" stroke="#a3242a" stroke-width="2.6"/>`; s += `<circle cx="${n(px(q[0]))}" cy="${n(py(q[1]))}" r="4" fill="#a3242a"/>`; });
    (v.otra || []).forEach((q, i, a) => { if (i) s += `<line x1="${n(px(a[i - 1][0]))}" y1="${n(py(a[i - 1][1]))}" x2="${n(px(q[0]))}" y2="${n(py(q[1]))}" stroke="#1f7a4d" stroke-width="2.6"/>`; });
    const M = v.mx != null ? [v.mx, v.my] : v.m;
    if (M) s += `<line x1="${n(px(M[0]))}" y1="${y0}" x2="${n(px(M[0]))}" y2="${n(py(M[1]))}" stroke="#1f5f9e" stroke-dasharray="4 3"/><line x1="${x0}" y1="${n(py(M[1]))}" x2="${n(px(M[0]))}" y2="${n(py(M[1]))}" stroke="#1f5f9e" stroke-dasharray="4 3"/><circle cx="${n(px(M[0]))}" cy="${n(py(M[1]))}" r="7" fill="#1f5f9e"/>`;
    if (v.d) s += T(px(v.d[0]), py(v.d[1]) - 10, v.d[2], '#1d2328', 11);
    return X.foto(s + (v.r ? X.rot(190, 24, v.r, 'oscuro') : ''), 212, 'mesa');
  };
  const libreG = (xm, ym, sx, sy) => [{ k: ['mx', 'my'], min: [0, 0], max: [xm, ym], paso: [sx, sy], r: 12, en: v => [54 + v.mx / xm * 260, 158 - v.my / ym * 126], de: (a, b) => [(a - 54) / 260 * xm, (158 - b) / 126 * ym] }];
  // Cuadrados de baldosas: lado l; y barras de proporción: p panes → precio.
  const patio = v => {
    const l = Math.round(v.l), c = Math.min(22, 120 / Math.max(1, l)), x0 = 170 - l * c / 2;
    let s = '';
    for (let i = 0; i < l * l; i++) s += `<rect x="${n(x0 + (i % l) * c)}" y="${n(24 + Math.floor(i / l) * c)}" width="${n(c - 1.5)}" height="${n(c - 1.5)}" rx="2" fill="${(i % l + Math.floor(i / l)) % 2 ? '#c9965f' : '#e0b57d'}"/>`;
    return X.foto(s + T(170, 24 + l * c + 20, `lado ${l} → área ${l * l}`, '#3b2a12', 13), 180, 'papel');
  };
  const barras = v => {
    const items = v.items, max = v.max || Math.max(...items.map(a => a[1]));
    let s = '';
    if (v.st) for (let q = 0; q <= max; q += v.st) { const y = n(140 - q / max * 110); s += `<line x1="40" y1="${y}" x2="320" y2="${y}" stroke="#9aa3a8" stroke-width=".7"/>` + T(34, y + 3, q, '#1d2328', 9, 'end'); }
    items.forEach(([t, h], i) => { const x = 60 + i * 80, hh = h / max * 110; s += `<rect x="${x}" y="${n(140 - hh)}" width="50" height="${n(hh)}" rx="4" fill="${i % 2 ? '#1f5f9e' : '#a3242a'}"/>` + T(x + 25, 134 - hh, h, '#1d2328', 12) + T(x + 25, 157, t, '#ffffff', 11); });
    return X.foto(s + (v.r ? X.rot(170, 24, v.r, 'oscuro') : ''), 176, 'lab');
  };

  // Valores de partida: todo lo que un momento cambia existe desde el principio.
  const RV = o => ({ a: 0, b: 5, l: null, t: '', ...o });
  const EV = o => ({ k: 4, val: null, t: '', nom: null, por: null, ...o });
  const MV = o => ({ i: 'tres', lec: '', obj: 0, niv: 0.4, pl: '', pied: 0, est: 60, peso: '', r: '', n: null, ...o });
  const DV = o => ({ antes: 50, despues: 50, piedra: 0, q: null, r: '', ...o });
  const GV = o => ({ pts: [], k: 99, otra: null, m: null, mx: null, my: null, ex: 'tiempo', ey: 'valor', xm: 8, ym: 16, sx: 1, sy: 2, d: null, r: '', ...o });
  // Cuatro magnitudes en escena: un viaje, una cucharada, una persona en la balanza y un reloj.
  const magnitudes = (v, K) => {
    let h = K.f(v.a, K.r(10, 62, 14, 38, 'fa', 2) + K.r(14, 50, 8, 12, 'fa', 1) + K.r(66, 74, 14, 26, 'fa', 2) + K.r(60, 82, 8, 18, 'fa', 1) + K.l(10, 106, 80, 106, 'lm') +
      VV.carro(24 + 40 * v.a, 106, { w: 22, rueda: v.a * 700 }) + VV.chip(43, 148, 'km', 'fa'));
    h += K.f(v.b, `<ellipse class="xf fc" cx="116" cy="90" rx="21" ry="11"/><ellipse class="xf fg" cx="116" cy="90" rx="13" ry="5.5"/>` + K.l(137, 89, 162, 68, 'gr') +
      `<g class="xv-flota">${K.c(112, 62, 5, 'fg')}${K.c(120, 46, 3.5, 'fg')}</g>` + VV.chip(128, 148, 'mL', 'fg'));
    h += K.f(v.c, K.c(213, 38, 10, 'fa') + K.l(213, 48, 213, 76, 'gr') + K.l(213, 56, 198, 70, 'gr') + K.l(213, 56, 228, 70, 'gr') + K.l(213, 76, 202, 96, 'gr') + K.l(213, 76, 224, 96, 'gr') +
      K.r(188, 98, 50, 16, 'fc', 5) + K.c(213, 106, 4, 'ff') + VV.chip(213, 148, 'kg', 'ff'));
    h += K.f(v.d, K.c(298, 82, 26, 'fc') + K.r(294, 49, 8, 7, 'fc', 2) + K.l(298, 82, 310, 90, 'lm') + `<g class="xv-orbita" style="transform-origin:298px 82px">${K.l(298, 82, 298, 63, 'la gr')}</g>`);
    return h + K.f(v.d, ['largo', 'volumen', 'masa', 'tiempo'].map((s, i) => K.t([43, 128, 213, 298][i], 184, s, 'ta')).join(''));
  };
  // Una hora partida en 60 minutos y un minuto en 60 segundos.
  const reloj = (v, K) => {
    const esfera = (cx, cy, R, k, cls, tono) => {
      let s = K.c(cx, cy, R, 'fc') + (k > 0.2 ? K.sec(cx, cy, R - 12, 90, 90 - 6 * k, tono) : '');
      for (let i = 0; i < 60; i++) { const a = K.at(cx, cy, R - (i % 5 ? 6 : 9), 90 - 6 * i), b = K.at(cx, cy, R - 2, 90 - 6 * i); s += K.l(a[0], a[1], b[0], b[1], i < Math.round(k) ? cls : 'ls'); }
      const m = K.at(cx, cy, R - 14, 90 - 6 * k);
      return s + K.l(cx, cy, m[0], m[1], cls + ' gr') + K.c(cx, cy, 3.5, 'fk');
    };
    let h = K.f(v.a, K.t(20, 22, 'm y L:', 's tm', 'start') + VV.chip(110, 18, '× 10', 'fc') + VV.chip(182, 18, '× 100', 'fc') + VV.chip(262, 18, '× 1 000', 'fc'));
    h += esfera(90, 106, 60, v.m, 'la', 'fa') + esfera(254, 106, 46, v.s, 'lg', 'fg');
    h += K.t(90, 190, v.m > 59 ? '1 h = 60 min' : '1 hora', v.m > 59 ? 'ta' : 'tm') + K.t(254, 190, v.s > 59 ? '1 min = 60 s' : '1 minuto', v.s > 59 ? 'tg' : 'tm');
    return h + K.f(v.t, K.t(170, 222, '60 × 60 = 3 600 s en 1 h', 'b tf'));
  };
  // La misma persona (70 kg) colgada de un dinamómetro en la Tierra y en la Luna: el estirón es el peso, a escala.
  const lunas = (v, K) => {
    const col = (x, lugar, g, largo, peso, tono, masa) => {
      let d = `M${x} 24`;
      for (let k = 1; k <= 8; k++) d += ` L${x + (k === 8 ? 0 : k % 2 ? 9 : -9)} ${K.n(24 + (16 + largo) * k / 8)}`;
      return K.l(x - 28, 22, x + 28, 22, 'gr') + `<path class="xl lm" d="${d}"/>` + VV.bloque(x, 40 + largo + 36, 58, 36, masa, tono) + VV.num(x, 178, peso, 'N', 'tg') + K.t(x, 202, lugar, '') + K.t(x, 222, g, 's tm');
    };
    let h = col(88, 'Tierra', v.g > 0.5 ? '10 N por kg' : '', 70 * v.e, v.e > 0.02 ? Math.round(700 * v.e) : '?', v.m > 0.5 ? 'fa' : 'fc', '70 kg');
    h += K.f(v.g, VV.flecha(136, 58, 136, 58 + 90, 'lf gr', { fluye: true }) + VV.flecha(296, 62, 296, 62 + 90 * 0.16, 'lf gr') + K.t(170, 100, 'gravedad', 's tf'));
    h += K.f(v.g, col(252, 'Luna', '1.6 N por kg', 11.2 * v.l, v.l > 0.02 ? Math.round(112 * v.l) : '?', v.m > 0.5 ? 'fa' : 'fc', '70 kg'));
    return h + K.f(v.m, VV.chip(170, 36, 'misma masa', 'fa'));
  };
  // Tres tablas con la misma prueba: se duplica la primera cantidad y se mira la otra (3 px por unidad).
  const duplica = (v, K) => {
    let h = K.t(170, 20, 'una cantidad se duplica: 2 → 4', 'ta') + K.l(14, 150, 326, 150, 'lm');
    [[60, 6, 12, v.a, '× 2', 'directa'], [170, 12, 6, v.b, '÷ 2', 'inversa'], [280, 8, 32, v.c, '× 4', 'al cuadrado']].forEach(([x, a, b, f, op, nom]) => {
      const q = K.lerp(a, b, Math.max(0, Math.min(1, f * 2 - 1))), g = Math.min(1, f * 2);
      h += K.f(f, K.r(x - 33, 150 - 3 * a * g, 28, 3 * a * g, 'fa', 3) + K.t(x - 19, 144 - 3 * a * g, a, 's') + K.r(x + 5, 150 - 3 * q * g, 28, 3 * q * g, 'fg', 3) + K.t(x + 19, 144 - 3 * q * g, Math.round(q), 's') +
        K.t(x - 19, 168, '2', 's ta') + K.t(x + 19, 168, '4', 's tg') + VV.chip(x, 192, op, 'fc') + K.t(x, 224, nom, 'tg'));
    });
    return h + K.f(v.d, VV.flecha(60, 240, 280, 240, 'lm', { fluye: true }) + K.t(170, 256, 'mira por cuánto cambia la otra', 's tf'));
  };

  // ------------------------------------------------------------------------------------------------- 1 · unidades y prefijos
  xpLec('icf-cn-medir-1', [
    ['Elegir la unidad',
      xpMira('dibujo', 'Cada medida tiene su unidad: para lo enorme, las grandes; para lo diminuto, las pequeñas.', { dib: magnitudes, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 196 }, [
        ['Entre ciudades hay muchísimos metros: mejor kilómetros.', { a: 1 }],
        ['El jarabe de una cuchara es muy poco: mililitros.', { b: 1 }],
        ['La masa de una persona se dice en kilogramos.', { c: 1 }],
        ['Pregunta primero qué magnitud es: largo, masa, volumen o tiempo.', { d: 1 }],
      ], 'Primero la magnitud (largo, masa, volumen, tiempo); después, el tamaño de la unidad.'),
      xpHaz('hoja', 'Pon al margen la unidad que usarías.', { modo: 'margen', rotulos: ['segundos', 'milímetros', 'kilogramos'], meta: [1, 2, 0], paras: [['El grueso de una moneda'], ['La masa de un perro'], ['Lo que tarda un corredor en 100 metros']], pista: 'Piensa primero si es algo de largo, de masa o de tiempo.' }, 'La moneda se mide en milímetros, el perro en kilogramos y la carrera en segundos.')],
    ['Los prefijos',
      xpMira('dibujo', 'Un **prefijo** dice cuántas veces la unidad: **kilo** es mil, **centi** una centésima y **mili** una milésima.', { dib: escalera, v: EV({ k: 2 }), alto: 196 }, [
        ['Un kilómetro son mil metros: el prefijo kilo quiere decir mil.', { k: 2, t: 'kilo = mil' }],
        ['Un metro tiene cien centímetros: centi es la centésima parte.', { k: 3, t: 'centi = centésima' }],
        ['Y cada centímetro tiene diez milímetros: un metro son mil milímetros.', { k: 4, t: 'mili = milésima' }],
        ['Los mismos prefijos sirven con gramos y litros: kilogramo, mililitro.', { k: 4, t: 'kg y mL' }],
      ], 'Kilo: ×1 000. Centi: ÷100. Mili: ÷1 000. Sirven con metros, gramos y litros.'),
      xpHaz('fichas', 'Pon qué significa cada prefijo.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'kilo', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'centi', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'mili', ex: -166, ey: 5 }], fichas: ['mil veces', 'la centésima', 'la milésima', 'cien veces', 'diez veces'], meta: ['mil veces', 'la centésima', 'la milésima'], alto: 168, pista: 'Recuerda: un kilómetro son muchos metros; un centímetro es un pedacito.' }, 'Kilo: mil veces; centi: la centésima; mili: la milésima.')],
    ['Convertir sin enredos',
      xpMira('dibujo', 'Si la unidad nueva es **más pequeña**, salen más: se multiplica. Si es **más grande**, se divide.', { dib: escalera, v: EV({ k: 4 }), alto: 196 }, [
        ['Convirtamos 6 kilómetros: bajamos un escalón y multiplicamos por mil.', { k: 4, val: ['6', '6 000'], t: '6 km = 6 000 m' }],
        ['Bajamos otro: cada metro son cien centímetros.', { k: 4, val: ['6', '6 000', '600 000'], t: '× 100' }],
        ['Al subir se hace lo contrario: 250 cm entre 100 son 2.5 metros.', { k: 4, val: ['', '2.5', '250'], t: '÷ 100' }],
        ['El número cambia, pero la medida es la misma.', { k: 4, val: ['', '2.5', '250'], t: 'misma medida' }],
      ], 'Bajar un escalón multiplica; subirlo divide. La medida no cambia.'),
      xpHaz('fichas', 'Completa las conversiones.', { slots: fila('4 L en mL', '800 m en km'), fichas: ['4 000', '0.8', '400', '8', '40'], meta: ['4 000', '0.8'], alto: 96, pista: 'A una unidad más pequeña se multiplica; a una más grande se divide.' }, '$4$ L $= 4\\,000$ mL y $800$ m $= 0.8$ km.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ciclista recorre 3 vueltas de 800 m. Pon los metros y los kilómetros totales.', { slots: fila('en metros', 'en kilómetros'), fichas: ['2 400', '2.4', '24', '803'], meta: ['2 400', '2.4'], alto: 96, pista: 'Primero suma las tres vueltas; después cambia de unidad.' }, '$3 \\cdot 800 = 2\\,400$ m $= 2.4$ km.')],
  ], 'Medir es comparar con una unidad; los prefijos kilo, centi y mili cambian su tamaño.');

  xpAmplia('icf-cn-medir-1', {
    conecta: null,
    desde: [
      ['Desde cero: medir es comparar',
        xpMira('dibujo', '**Medir** es contar cuántas veces cabe una unidad en algo. Para el largo, la regla trae centímetros.', { dib: regla, v: RV({ a: 0, b: 5, l: 0 }), alto: 160 }, [
          ['Esta barra roja se va a medir con la regla.', { l: 0 }],
          ['Contamos centímetros uno por uno: 1, 2, 3…', { l: 3, t: '3 cm' }],
          ['Llegamos al final: 5 centímetros. La barra mide 5 cm.', { l: 5, t: '5 cm' }],
          ['Entre dos centímetros hay diez espacios iguales: cada uno es un milímetro.', { l: 5, t: '1 cm = 10 mm' }],
        ], 'Medir es comparar con una unidad: en la regla, centímetros y sus diez milímetros.'),
        xpHaz('dibujo', 'Arrastra la barra azul hasta que mida lo mismo que la roja.', { dib: regla, v: RV({ a: 0, b: 7.5, l: 0 }), metas: { l: 7.5 }, alto: 200,
          manijas: [{ k: 'l', min: 0, max: 10, paso: 0.5, et: 'largo (cm)' }], lee: v => `$${un(v.l)}$ cm` }, 'La barra roja mide 7.5 cm: 7 centímetros y 5 milímetros.')],
      ['Desde cero: cuando no empieza en cero',
        xpMira('dibujo', 'Si el objeto **no empieza en el cero**, el largo es la **resta**: marca del final menos marca del comienzo.', { dib: regla, v: RV({ a: 3, b: 7, l: null }), alto: 160 }, [
          ['La barra empieza en 3 y termina en 7.', { t: 'de 3 a 7' }],
          ['No mide 7: el trozo antes del 3 no es barra.', { t: 'no mide 7' }],
          ['Mide lo que hay entre las dos marcas: 7 menos 3.', { l: 4, t: '7 − 3 = 4' }],
          ['Siempre se resta: la barra azul mide 4 cm.', { l: 4, t: '4 cm' }],
        ], 'Largo = marca del final − marca del comienzo.'),
        xpHaz('dibujo', 'La barra roja empieza en 2. Arrastra la azul hasta que mida lo mismo.', { dib: regla, v: RV({ a: 2, b: 8.5, l: 0 }), metas: { l: 6.5 }, alto: 200,
          manijas: [{ k: 'l', min: 0, max: 10, paso: 0.5, et: 'largo (cm)' }], lee: v => `$${un(v.l)}$ cm` }, '$8.5 - 2 = 6.5$ cm.')],
    ],
    despues: [
      ['Más difícil: el tiempo va de sesenta en sesenta',
        xpMira('dibujo', 'El tiempo **no** va de diez en diez: una hora son 60 minutos y un minuto, 60 segundos.', { dib: reloj, v: { a: 0, m: 0, s: 0, t: 0 }, alto: 236 }, [
          ['Con metros y litros se multiplica o se divide por diez, cien o mil.', { a: 1 }],
          ['Con el tiempo no: una hora trae sesenta minutos.', { m: 60 }],
          ['Cada minuto trae sesenta segundos.', { s: 60 }],
          ['Por eso una hora son 60 por 60: 3 600 segundos.', { t: 1 }],
        ], 'El tiempo se convierte de 60 en 60, no de 10 en 10.'),
        xpHaz('fichas', 'Completa los cambios de tiempo.', { slots: fila('2 h en min', '3 min en s'), fichas: ['120', '180', '200', '30', '36'], meta: ['120', '180'], alto: 96, pista: 'Cada hora trae 60 minutos y cada minuto 60 segundos.' }, '$2 \\cdot 60 = 120$ min y $3 \\cdot 60 = 180$ s.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen casi siempre hay que **cambiar de unidad** antes de comparar o dividir.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Una botella de 1.2 L se sirve en vasos de 150 mL. ¿Cuántos vasos se llenan?'], ['0.8'], ['8'], ['80'], ['1 050']] }, [
        ['Primero la misma unidad: 1.2 litros son 1 200 mililitros.', { luz: [0] }],
        ['La A trata 150 mL como si fueran 1.5 L: unidades mezcladas.', { luz: [1], nota: { 1: 'unidades mezcladas' } }],
        ['La C y la D confunden la operación o el sentido.', { luz: [3, 4], nota: { 3: 'diez veces más', 4: 'restó' } }],
        ['1 200 entre 150 son 8 vasos. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Convierte a la misma unidad antes de operar y pregunta si el resultado tiene sentido.'),
      xpHaz('hoja', '$2.5$ km más $400$ m son:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['402.5 m'], ['6.5 km'], ['2.9 km'], ['29 km']], pista: 'Pasa los metros a kilómetros antes de sumar.' }, '$400$ m $= 0.4$ km y $2.5 + 0.4 = 2.9$ km.')],
    cierre: 'Medir es comparar con una unidad. Con kilo, centi y mili se multiplica o se divide; el largo es la resta de las marcas.',
  });

  // --------------------------------------------------------------------------------------------- 2 · masa, volumen y peso
  xpLec('icf-cn-medir-2', [
    ['La masa y la balanza',
      xpMira('dibujo', 'La **masa** es cuánta materia tiene algo. Se mide con la **balanza**, en gramos o kilogramos.', { dib: mesa, v: MV({ i: 'balanza', lec: '0 g' }), alto: 204 }, [
        ['La balanza vacía marca cero.', { lec: '0 g' }],
        ['Ponemos un bloque encima y marca su masa.', { obj: 1, lec: '500 g' }],
        ['Si se juntan dos masas de 200 g y una de 100 g, también marca 500 g.', { obj: 1, lec: '500 g', r: '200 + 200 + 100' }],
        ['La masa no cambia aunque el bloque viaje: es la misma materia.', { obj: 1, lec: '500 g', r: 'misma materia' }],
      ], 'La masa es cuánta materia hay: se mide con balanza, en g o kg.'),
      xpHaz('fichas', 'Un objeto equilibra una balanza con $300$ g, $200$ g y $50$ g. Pon su masa.', { slots: fila('masa'), fichas: ['550 g', '500 g', '350 g', '250 g'], meta: ['550 g'], alto: 96, pista: 'Los dos lados de la balanza tienen la misma masa.' }, '$300 + 200 + 50 = 550$ g.')],
    ['El volumen y la probeta',
      xpMira('dibujo', 'El **volumen** es cuánto espacio ocupa algo. Una piedra sube el agua justo lo que ocupa.', { dib: dos, v: DV({}), alto: 190 }, [
        ['La probeta marca 50 mililitros de agua sola.', {}],
        ['Metemos una piedra: el agua sube.', { piedra: 1, despues: 62 }],
        ['La piedra ocupa lo que subió: de 50 a 62.', { piedra: 1, despues: 62, q: '?' }],
        ['62 menos 50 son 12 mL: el volumen de la piedra.', { piedra: 1, despues: 62, q: 12 }],
        ['También se cuenta en cubitos de 1 cm³; cada uno es 1 mL.', { piedra: 1, despues: 62, q: 12, r: '1 cm³ = 1 mL' }],
        ['Un cubo de 1 m de lado es 1 m³: le caben 1 000 litros.', { piedra: 1, despues: 62, q: 12, r: '1 m³ = 1 000 L' }],
      ], 'Volumen de un objeto sumergido = nivel con él − nivel sin él.'),
      xpHaz('dibujo', 'El agua marcaba 30 mL y con la piedra, 48 mL. Arrastra el volumen de la piedra.', { dib: dos, v: DV({ antes: 30, despues: 48, piedra: 1, q: 0 }), metas: { q: 18 }, alto: 190,
        manijas: [{ k: 'q', min: 0, max: 60, paso: 1, et: 'volumen (mL)' }], lee: v => `$${v.q}$ mL` }, '$48 - 30 = 18$ mL.')],
    ['El peso y la gravedad',
      xpMira('dibujo', 'El **peso** es la fuerza con que la gravedad hala. Se mide en **newtons** con un resorte: el dinamómetro.', { dib: mesa, v: MV({ i: 'resorte', est: 40 }), alto: 204 }, [
        ['Un resorte vacío casi no se estira.', { est: 40 }],
        ['Con 1 kg colgado en la Tierra, se estira y marca unos 10 N.', { est: 80, peso: '1 kg', r: 'Tierra: 10 N' }],
        ['El mismo kilo en la Luna estira menos: allí la gravedad es menor.', { est: 52, peso: '1 kg', r: 'Luna: 1.6 N' }],
        ['La masa sigue siendo 1 kg; lo que cambió es el peso.', { est: 52, peso: '1 kg', r: 'peso ≠ masa' }],
      ], 'Peso = masa × gravedad. En la Tierra, unos 10 N por cada kg; en la Luna, unos 1.6.'),
      xpHaz('dibujo', 'Una mochila de 6 kg está en la Tierra, con 10 N por kg. Arrastra su peso.', { dib: mesa, v: MV({ i: 'resorte', peso: '6 kg', n: 0 }), metas: { n: 60 }, alto: 244,
        manijas: [{ k: 'n', min: 0, max: 100, paso: 5, et: 'newtons' }], lee: v => `$${v.n}$ N` }, '$6 \\cdot 10 = 60$ N.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una persona de 50 kg en la Tierra (10 N por kg). Pon su masa y su peso.', { slots: fila('masa', 'peso'), fichas: ['50 kg', '500 N', '50 N', '500 kg'], meta: ['50 kg', '500 N'], alto: 96, pista: 'Los kilos son la materia; los newtons, la fuerza.' }, 'Masa 50 kg y peso 500 N.')],
  ], 'Masa, volumen y peso son cosas distintas: materia, espacio y fuerza.');

  xpAmplia('icf-cn-medir-2', {
    conecta: 'icf-cn-medir-1',
    desde: [
      ['Desde cero: tres preguntas distintas',
        xpMira('dibujo', 'De un mismo objeto se pueden preguntar **tres cosas**: cuánta materia, cuánto espacio y con qué fuerza cae.', { dib: mesa, v: MV({ i: 'tres' }), alto: 204 }, [
          ['En la lección anterior viste las unidades. Ahora veremos qué mide cada instrumento.', { i: 'tres', r: 'tres instrumentos' }],
          ['La balanza compara materia: la masa.', { i: 'tres', obj: 1, lec: '0.5 kg', r: 'balanza: masa' }],
          ['La probeta marca cuánto espacio ocupa un líquido: el volumen.', { i: 'tres', niv: 0.6, r: 'probeta: volumen' }],
          ['El resorte se estira con la fuerza de la gravedad: el peso.', { i: 'tres', est: 90, r: 'resorte: peso' }],
        ], 'Masa con balanza, volumen con probeta y peso con dinamómetro.'),
        xpHaz('hoja', 'Pon al margen qué se está preguntando.', { modo: 'margen', rotulos: ['peso', 'masa', 'volumen'], meta: [1, 2, 0], paras: [['¿Cuánta materia tiene la bolsa de arroz?'], ['¿Cuánto espacio ocupa el jugo en la jarra?'], ['¿Con qué fuerza jala la gravedad la maleta?']], pista: 'Materia, espacio o fuerza: cada una tiene su palabra.' }, 'Materia es masa, espacio es volumen y fuerza de la gravedad es peso.')],
    ],
    despues: [
      ['Más difícil: la misma masa, distinto peso',
        xpMira('dibujo', 'Al viajar, la **masa no cambia**; el **peso** sí, porque cambia la gravedad.', { dib: lunas, v: { e: 0, g: 0, m: 0, l: 0 }, alto: 232 }, [
          ['En la Tierra, 70 kg pesan unos 700 N.', { e: 1 }],
          ['En la Luna, la gravedad es unas seis veces menor.', { g: 1 }],
          ['La masa sigue en 70 kg: es la misma persona.', { m: 1 }],
          ['El peso baja a unos 112 N: la Luna jala menos.', { l: 1, m: 0 }],
        ], 'Cambiar de lugar cambia el peso, no la masa.'),
        xpHaz('hoja', 'Pon al margen qué pasa al llevar una caja a la Luna.', { modo: 'margen', rotulos: ['disminuye', 'queda igual'], meta: [1, 0], paras: [['La masa de la caja'], ['El peso de la caja']], pista: 'Una mide materia y la otra fuerza de la gravedad.' }, 'La masa queda igual y el peso disminuye.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se mezclan las palabras. Separa **materia**, **espacio** y **fuerza** antes de elegir.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Un bloque metido en una probeta sube el agua de 20 mL a 35 mL. Su volumen es:'], ['35 mL'], ['15 mL'], ['55 mL'], ['20 mL']] }, [
        ['El nivel sube justo lo que ocupa el bloque.', { luz: [0] }],
        ['La A es el nivel con el bloque, no el bloque.', { luz: [1], nota: { 1: 'nivel final' } }],
        ['La C suma y la D es el agua sola.', { luz: [3, 4], nota: { 3: 'suma', 4: 'sin bloque' } }],
        ['35 menos 20 son 15 mL. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Volumen sumergido: nivel final menos nivel inicial.'),
      xpHaz('hoja', 'En la Luna, un astronauta de 60 kg tiene:', { modo: 'toca', letras: ABCD, meta: [0], paras: [['60 kg de masa y menos peso'], ['menos masa y el mismo peso'], ['más masa y más peso'], ['0 kg de masa']], pista: '¿La materia cambia al viajar?' }, 'La masa es la misma y, como la gravedad es menor, pesa menos.')],
    cierre: 'Masa: materia (balanza, kg). Volumen: espacio (probeta, mL). Peso: fuerza (dinamómetro, N), que cambia con la gravedad.',
  });

  // ------------------------------------------------------------------------------------------------ 3 · gráficas de dos ejes
  const BUS = [[0, 0], [2, 4], [4, 8], [6, 8], [8, 4]];
  xpLec('icf-cn-medir-3', [
    ['Leer un punto y una barra',
      xpMira('dibujo', 'Para leer un dato: **sube** desde el eje de abajo hasta la línea y mira a la **izquierda**.', { dib: grafica, v: GV({ pts: BUS, ex: 'minutos', ey: 'km', ym: 10 }), alto: 212 }, [
        ['La línea cuenta el viaje de un bus: tiempo abajo y distancia a la izquierda.', {}],
        ['¿Dónde estaba a los 2 minutos? Subimos desde el 2.', { m: [2, 4] }],
        ['Al llegar a la línea miramos a la izquierda: 4 kilómetros.', { m: [2, 4], r: '2 min → 4 km' }],
        ['A los 4 minutos, subimos desde el 4: marca 8 kilómetros.', { m: [4, 8], r: '4 min → 8 km' }],
      ], 'Un dato son dos números: el del eje de abajo y el de la izquierda.'),
      xpMira('dibujo', 'En una gráfica de **barras** se mira cuánto vale cada línea antes de leer.', { dib: barras, v: { items: [['lun', 30]], max: 80, st: 20, r: '' }, alto: 176 }, [
        ['Cada línea de esta gráfica vale 20.', { items: [['lun', 40]], r: 'líneas de 20 en 20' }],
        ['Si la barra toca una línea, se lee ese número: 40.', { items: [['lun', 40]], r: '40' }],
        ['Si queda a mitad de camino entre 20 y 40, es 30.', { items: [['lun', 40], ['mar', 30]], r: 'mitad: 30' }],
        ['Si queda a tres cuartos del camino entre 40 y 60, es 55.', { items: [['lun', 40], ['mar', 30], ['mié', 55]], r: 'tres cuartos: 55' }],
      ], 'Mira cuánto vale cada línea y qué parte del camino alcanza la barra.'),
      xpHaz('dibujo', 'A los 6 minutos el bus estaba en 8 km. Arrastra el punto azul a ese dato.', { dib: grafica, v: GV({ pts: [], ex: 'minutos', ey: 'km', ym: 10, mx: 0, my: 0 }), metas: { mx: 6, my: 8 }, alto: 212,
        manijas: libreG(8, 10, 1, 2), lee: v => `(${v.mx}, ${v.my})` }, 'En 6 min, 8 km: el punto (6, 8).')],
    ['Sube, quieto o baja',
      xpMira('dibujo', 'La **forma** de la línea cuenta una historia: si sube, crece; si es horizontal, no cambia; si baja, disminuye.', { dib: grafica, v: GV({ pts: BUS, ex: 'minutos', ey: 'km', ym: 10, k: 0 }), alto: 212 }, [
        ['En los primeros minutos la línea sube: el bus se aleja.', { k: 2, r: 'sube' }],
        ['Entre el minuto 4 y el 6 la línea es horizontal: está quieto.', { k: 3, r: 'horizontal' }],
        ['Del 6 al 8 la línea baja: se devuelve.', { k: 4, r: 'baja' }],
        ['No hay que mirar el color ni el largo: solo si sube, queda o baja.', { k: 4, r: 'la forma' }],
      ], 'Sube: crece. Horizontal: no cambia. Baja: disminuye.'),
      xpHaz('hoja', 'La gráfica es de la distancia de un perro a su casa. Pon qué hace en cada tramo.', { modo: 'margen', rotulos: ['está quieto', 'regresa', 'se aleja'], meta: [2, 0, 1], paras: [['Tramo A: la línea sube'], ['Tramo B: la línea es horizontal'], ['Tramo C: la línea baja']], pista: 'Piensa qué le pasa a la distancia si la línea sube, queda igual o baja.' }, 'Sube: se aleja; horizontal: está quieto; baja: regresa.')],
    ['Qué tan rápido',
      xpMira('dibujo', 'Para saber **qué tan rápido** cambia: lo que **sube** dividido entre lo que **avanza**.', { dib: grafica, v: GV({ pts: [[0, 0], [8, 16]], ex: 'minutos', ey: 'litros' }), alto: 212 }, [
        ['Esta línea muestra el agua que entra a una caneca.', {}],
        ['En el minuto 2 hay 4 litros.', { m: [2, 4], r: '(2, 4)' }],
        ['En el minuto 5 hay 10 litros.', { m: [5, 10], r: '(5, 10)' }],
        ['Subió 6 litros en 3 minutos: entran 2 litros por minuto.', { m: [5, 10], r: '6 ÷ 3 = 2' }],
      ], 'Rapidez del cambio = lo que sube ÷ lo que avanza.'),
      xpHaz('fichas', 'Una caneca pasa de 3 L a 15 L en 4 minutos. Completa.', { slots: fila('cuánto sube', 'por minuto'), fichas: ['12 L', '3 L', '4 L', '18 L'], meta: ['12 L', '3 L'], alto: 96, pista: 'Resta los litros y reparte entre los minutos.' }, '$15 - 3 = 12$ L y $12 \\div 4 = 3$ L por minuto.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En el segundo 5 un robot había avanzado 10 m. Arrastra el punto a ese dato.', { dib: grafica, v: GV({ pts: [[0, 0], [3, 6]], ex: 'segundos', ey: 'm', xm: 8, ym: 16, mx: 0, my: 0 }), metas: { mx: 5, my: 10 }, alto: 212,
        manijas: libreG(8, 16, 1, 2), lee: v => `(${v.mx}, ${v.my})` }, 'Segundo 5 abajo y 10 m a la izquierda: (5, 10).')],
  ], 'Abajo lo que se escoge, a la izquierda lo que se mide; la forma cuenta la historia.');

  xpAmplia('icf-cn-medir-3', {
    conecta: 'icf-cn-medir-2',
    desde: [
      ['Desde cero: dos ejes',
        xpMira('dibujo', 'Una **gráfica** muestra cómo cambia algo. El eje de **abajo** lleva lo que se escoge; el de la **izquierda**, lo que se mide.', { dib: grafica, v: GV({ pts: [], ex: 'hora', ey: '°C', xm: 6, ym: 24, sy: 4 }), alto: 212 }, [
          ['Antes viste cómo se miden masas y volúmenes. Ahora, cómo se dibujan.', { r: 'dos ejes' }],
          ['El eje de abajo es la hora: tú decides cuándo medir.', { r: 'abajo: la hora' }],
          ['El de la izquierda es la temperatura: lo que sale al medir.', { r: 'izquierda: °C' }],
          ['Cada eje debe decir qué es y en qué unidad.', { r: 'nombre y unidad' }],
        ], 'Abajo, lo que se escoge; a la izquierda, lo que se mide, cada uno con su unidad.'),
        xpHaz('hoja', 'Pon al margen en qué eje va cada cosa de un experimento con plantas.', { modo: 'margen', rotulos: ['eje de la izquierda', 'eje de abajo'], meta: [1, 0], paras: [['Los días que pasan'], ['La altura de la planta']], pista: 'Una la eliges para saber cuándo medir; la otra la mides.' }, 'Los días van abajo y la altura a la izquierda.')],
    ],
    despues: [
      ['Más difícil: comparar dos líneas',
        xpMira('dibujo', 'Con **dos líneas** en la misma gráfica, la que sube **más empinada** cambia más rápido.', { dib: grafica, v: GV({ pts: [[0, 0], [8, 16]], otra: [[0, 0], [8, 8]], ex: 'minutos', ey: 'litros' }), alto: 212 }, [
          ['Roja y verde: dos llaves llenando dos tanques.', {}],
          ['La roja llega a 16 litros en 8 minutos.', { r: 'roja: 2 L/min' }],
          ['La verde llega a 8 en los mismos 8 minutos.', { r: 'verde: 1 L/min' }],
          ['La roja es más empinada: llena el doble de rápido.', { r: 'más empinada, más rápida' }],
        ], 'Más empinada la línea, más rápido el cambio.'),
        xpHaz('hoja', 'En la misma gráfica, la línea A llega a 20 m en 4 s y la B a 12 m en 4 s. Toca la más rápida.', { modo: 'toca', meta: [0], paras: [['La línea A'], ['La línea B'], ['Van igual']], pista: 'Compara lo que sube cada una en el mismo tiempo.' }, 'A sube 20 m en 4 s y B solo 12: A es más rápida.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'El examen pregunta qué pasa en un tramo o cuál es el valor en un punto.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En una gráfica de distancia y tiempo, entre el segundo 3 y el 6 la línea es horizontal. El objeto:'], ['avanza rápido'], ['está quieto'], ['se devuelve'], ['acelera']] }, [
        ['Horizontal: la distancia no cambia con el tiempo.', { luz: [0] }],
        ['La A y la D piden que la línea suba.', { luz: [1, 4], nota: { 1: 'debería subir', 4: 'debería subir más' } }],
        ['La C pediría una línea que baja.', { luz: [3], nota: { 3: 'debería bajar' } }],
        ['Quieto: la B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Mira qué le pasa a lo que está a la izquierda mientras avanza el tiempo.'),
      xpHaz('hoja', 'En una gráfica, al día 2 hay 6 cm y al día 5 hay 15 cm. La planta crece:', { modo: 'toca', letras: ABCD, meta: [1], paras: [['9 cm por día'], ['3 cm por día'], ['15 cm por día'], ['1 cm por día']], pista: 'Cuánto subió, dividido entre los días que pasaron.' }, '$(15 - 6) \\div (5 - 2) = 3$ cm por día.')],
    cierre: 'Abajo lo que se escoge, a la izquierda lo que se mide. La forma dice qué pasa y la inclinación, qué tan rápido.',
  });

  // ------------------------------------------------------------------------------------- 4 · directa, inversa y al cuadrado
  xpLec('icf-cn-medir-4', [
    ['Directa',
      xpMira('dibujo', 'Es **directa** cuando al duplicar una, la otra también se duplica: se mantiene el mismo **cociente**.', { dib: barras, v: { items: [['2 panes', 1000]], max: 4000, r: 'cada pan: 500' }, alto: 176 }, [
        ['Cada pan cuesta 500 pesos. Dos panes, mil pesos.', { items: [['2 panes', 1000]] }],
        ['Cuatro panes: el doble de panes, el doble de precio.', { items: [['2 panes', 1000], ['4 panes', 2000]] }],
        ['Ocho panes: otra vez al doble, cuatro mil.', { items: [['2 panes', 1000], ['4 panes', 2000], ['8 panes', 4000]] }],
        ['Siempre que se divide el precio entre los panes sale 500.', { items: [['2 panes', 1000], ['4 panes', 2000], ['8 panes', 4000]], r: 'precio ÷ panes = 500' }],
      ], 'Directa: el cociente se mantiene; si una se duplica, la otra también.'),
      xpHaz('fichas', 'Con el mismo precio por pan, completa.', { slots: fila('6 panes', '10 panes'), fichas: ['3 000', '5 000', '2 500', '1 000'], meta: ['3 000', '5 000'], alto: 96, pista: 'Cada pan vale 500.' }, '$6 \\cdot 500 = 3\\,000$ y $10 \\cdot 500 = 5\\,000$.')],
    ['Inversa',
      xpMira('dibujo', 'Es **inversa** cuando al duplicar una, la otra queda a la **mitad**: se mantiene el mismo **producto**.', { dib: barras, v: { items: [['1 camión', 24]], max: 24, r: 'horas para mover la arena' }, alto: 176 }, [
        ['Un camión mueve la arena en 24 horas.', { items: [['1 camión', 24]] }],
        ['Con dos camiones iguales, la mitad: 12 horas.', { items: [['1 camión', 24], ['2 camiones', 12]] }],
        ['Con cuatro, otra vez a la mitad: 6 horas.', { items: [['1 camión', 24], ['2 camiones', 12], ['4 camiones', 6]] }],
        ['Camiones por horas siempre da 24: el mismo trabajo repartido.', { items: [['1 camión', 24], ['2 camiones', 12], ['4 camiones', 6]], r: 'camiones × horas = 24' }],
      ], 'Inversa: el producto se mantiene; si una se duplica, la otra queda a la mitad.'),
      xpHaz('fichas', 'La misma arena: pon las horas.', { slots: fila('3 camiones', '8 camiones'), fichas: ['8 h', '3 h', '72 h', '16 h'], meta: ['8 h', '3 h'], alto: 96, pista: 'Camiones por horas debe dar 24.' }, '$24 \\div 3 = 8$ h y $24 \\div 8 = 3$ h.')],
    ['Al cuadrado',
      xpMira('dibujo', 'Algunas cosas crecen con el **cuadrado**: al duplicar una, la otra se multiplica por **cuatro**.', { dib: patio, v: { l: 1 }, alto: 180 }, [
        ['Un patio de lado 1 necesita una baldosa.', { l: 1 }],
        ['Con lado 2, el doble, necesita cuatro: se multiplicó por 4.', { l: 2 }],
        ['Con lado 3, necesita nueve: tres veces el lado, nueve veces el área.', { l: 3 }],
        ['La regla: el área es lado por lado, el lado al cuadrado.', { l: 4 }],
      ], 'Al cuadrado: si una se multiplica por 2, la otra por 4; si por 3, por 9.'),
      xpHaz('dibujo', 'Arrastra el lado hasta que el patio use **36** baldosas.', { dib: patio, v: { l: 1 }, metas: { l: 6 }, alto: 232,
        manijas: [{ k: 'l', min: 1, max: 8, paso: 1, et: 'lado' }], lee: v => `$${Math.round(v.l)} \\cdot ${Math.round(v.l)} = ${Math.round(v.l) ** 2}$` }, '$6 \\cdot 6 = 36$ baldosas.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen cómo se relaciona cada pareja.', { modo: 'margen', rotulos: ['al cuadrado', 'directa', 'inversa'], meta: [1, 2, 0], paras: [['Litros de gasolina y lo que se paga'], ['Personas que limpian un salón y tiempo que tardan'], ['Lado de un tapete cuadrado y su área']], pista: 'Duplica la primera y mira qué le pasa a la otra.' }, 'Gasolina y pago: directa; personas y tiempo: inversa; lado y área: al cuadrado.')],
  ], 'Directa: cociente fijo. Inversa: producto fijo. Al cuadrado: la otra se multiplica por el cuadrado.');

  xpAmplia('icf-cn-medir-4', {
    conecta: 'icf-cn-medir-3',
    desde: [
      ['Desde cero: cambia una, ¿y la otra?',
        xpMira('dibujo', 'En una **relación** entre dos cantidades, se cambia una y se mira qué hace la **otra**.', { dib: barras, v: { items: [['1 hora', 20]], max: 60, r: 'km recorridos' }, alto: 176 }, [
          ['Antes leíste gráficas. Ahora veremos cómo se relacionan sus dos ejes.', { items: [['1 hora', 20]] }],
          ['Una bicicleta a 20 km por hora recorre 20 km en una hora.', { items: [['1 hora', 20]] }],
          ['En dos horas, 40: la distancia también creció.', { items: [['1 hora', 20], ['2 horas', 40]] }],
          ['Y en tres, 60. Mira cómo cambia una cuando cambia la otra.', { items: [['1 hora', 20], ['2 horas', 40], ['3 horas', 60]] }],
        ], 'Para reconocer una relación, cambia una cantidad y observa la otra.'),
        xpHaz('fichas', 'La bicicleta sigue a 20 km por hora. Pon la distancia.', { slots: fila('en 4 horas'), fichas: ['80 km', '24 km', '60 km', '40 km'], meta: ['80 km'], alto: 96, pista: 'Cada hora son 20 km.' }, '$4 \\cdot 20 = 80$ km.')],
    ],
    despues: [
      ['Más difícil: reconocer sin saber el tema',
        xpMira('dibujo', 'Para reconocer la relación no importa el tema: **duplica** una y mira.', { dib: duplica, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 260 }, [
          ['De 2 a 4 se duplicó; la otra de 6 a 12: directa.', { a: 1 }],
          ['Aquí la otra bajó de 12 a 6, a la mitad: inversa.', { b: 1 }],
          ['Y aquí subió de 8 a 32, por cuatro: al cuadrado.', { c: 1 }],
          ['Esa es la prueba: duplica y mira el factor.', { d: 1 }],
        ], 'Duplica una: ×2 directa, ÷2 inversa, ×4 al cuadrado.'),
        xpHaz('hoja', 'Pon al margen la relación de cada tabla.', { modo: 'margen', rotulos: ['inversa', 'al cuadrado', 'directa'], meta: [2, 0, 1], paras: [['3 → 15 y 6 → 30'], ['3 → 20 y 6 → 10'], ['3 → 9 y 6 → 36']], pista: 'De 3 a 6 se duplicó. ¿Por cuánto se multiplicó la otra?' }, 'La primera es directa, la segunda inversa y la tercera al cuadrado.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen suele preguntar qué pasa con una cantidad cuando se cambia otra.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La energía de un carro en movimiento crece con el cuadrado de la rapidez. Si la rapidez se duplica, la energía:'], ['se duplica'], ['se multiplica por 3'], ['se multiplica por 4'], ['no cambia']] }, [
        ['Al cuadrado: el factor de la rapidez se multiplica por sí mismo.', { luz: [0] }],
        ['La A sería si fuera directa.', { luz: [1], nota: { 1: 'directa' } }],
        ['La B no sale de multiplicar el factor por sí mismo.', { luz: [2], nota: { 2: 'no es el cuadrado' } }],
        ['2 por 2 es 4: la C es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Al cuadrado: multiplica el factor por sí mismo.'),
      xpHaz('hoja', 'En un gas, apretar más (presión) achica el volumen en la misma proporción. Con el doble de presión, el volumen:', { modo: 'toca', letras: ABCD, meta: [1], paras: [['se duplica'], ['se reduce a la mitad'], ['se multiplica por 4'], ['no cambia']], pista: 'Presión y volumen se mueven en sentido contrario con el mismo producto.' }, 'El producto presión × volumen se mantiene: el volumen queda a la mitad.')],
    cierre: 'Directa: cociente fijo. Inversa: producto fijo. Al cuadrado: la otra crece con el cuadrado.',
  });
}
;
//#archivo js/explora-icf-cn-particulas.js
// Preicfes · Ciencias · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con ilustraciones XLAB: átomos como bolitas,
// frascos de partículas y vasos cuyas partículas se agitan. Los «Tu turno» se hacen sobre la escena; solo la práctica del examen
// es A–D. Ejemplos propios, distintos de los de los ejercicios.
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 90, et: e }));
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;

  // Cada clase de átomo, con su tono y su símbolo.
  const TONO = { H: ['#eef3f6', '#1d2328'], O: ['#c8283c', '#ffffff'], C: ['#3a4046', '#ffffff'], N: ['#2862a8', '#ffffff'], He: ['#6a4fb3', '#ffffff'] };
  const bola = (x, y, e, r = 16) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${TONO[e][0]}" stroke="#46545c" stroke-width="1.2"/>` + T(x, y + r * 0.35, e, TONO[e][1], n(r * 0.95));
  const MOL = { h: ['H'], o: ['O'], he: ['He'], h2: ['H', 'H'], o2: ['O', 'O'], n2: ['N', 'N'], agua: ['H', 'O', 'H'], co2: ['O', 'C', 'O'], ozono: ['O', 'O', 'O'], amo: ['H', 'N', 'H', 'H'], metano: ['H', 'C', 'H', 'H', 'H'] };
  // Una molécula: en fila (dos o tres) o con los demás alrededor del centro (la segunda bola).
  const molecula = (x, y, m, r = 16) => {
    const a = MOL[m];
    if (a.length === 1) return bola(x, y, a[0], r);
    if (a.length === 2) return bola(x - r * 0.75, y, a[0], r) + bola(x + r * 0.75, y, a[1], r);
    if (m === 'co2') return bola(x - r * 1.5, y, a[0], r) + bola(x + r * 1.5, y, a[2], r) + bola(x, y, a[1], r);
    if (a.length === 3) return bola(x - r * 1.35, y + r * 0.4, a[0], r) + bola(x + r * 1.35, y + r * 0.4, a[2], r) + bola(x, y - r * 0.35, a[1], r);
    const otros = a.filter((_, i) => i !== 1);
    return otros.map((e, i) => { const g = Math.PI / 2 + i * 2 * Math.PI / otros.length; return bola(x + Math.cos(g) * r * 1.5, y - Math.sin(g) * r * 1.5, e, r); }).join('') + bola(x, y, a[1], r);
  };
  // v { m: molécula, c: cuántas copias, f: rótulo bajo el dibujo, r: rótulo arriba }. Con v.k se dibujan k átomos de v.e en fila;
  // con v.sh o v.so van arriba esos átomos sueltos de H y de O y debajo las moléculas.
  const bolas = v => {
    let s = '';
    if (v.k != null) for (let i = 0; i < Math.round(v.k); i++) s += bola(170 + (i - (Math.round(v.k) - 1) / 2) * 36, 80, v.e, 17);
    else if (v.sh || v.so) {
      const l = [...Array(Math.round(v.sh || 0)).fill('H'), ...Array(Math.round(v.so || 0)).fill('O')];
      s += l.map((e, i) => bola(170 + (i - (l.length - 1) / 2) * 30, 48, e, 12)).join('');
      for (let i = 0; i < Math.round(v.c); i++) s += molecula(170 + (i % 3 - (Math.min(3, Math.round(v.c)) - 1) / 2) * 104, 94 + Math.floor(i / 3) * 40, v.m, 12);
    } else if (v.m === 'cuatro') s += ['H', 'O', 'C', 'N'].map((e, i) => bola(60 + i * 74, 80, e, 22)).join('');
    else for (let i = 0; i < Math.round(v.c); i++) { const c = Math.round(v.c), cols = Math.min(3, c), fil = Math.floor(i / 3); s += molecula(170 + (i % 3 - (cols - 1) / 2) * 104, (c > 3 ? 48 : 82) + fil * 54, v.m, c > 1 ? 15 : 22); }
    return X.foto(s + (v.f ? T(170, 130, v.f, '#1d2328', 14) : '') + (v.r ? X.rot(170, 20, v.r, 'oscuro') : ''), v.alto || 168, 'lab');
  };
  // Un frasco con partículas de hasta dos clases: v { a, b, ta, tb, r }.
  const frasco = v => {
    let s = '<rect x="30" y="30" width="280" height="132" rx="22" fill="#ffffff" fill-opacity=".55" stroke="#5d7684" stroke-width="2"/><rect x="40" y="22" width="260" height="10" rx="5" fill="#7a5229"/>';
    const l = [];
    for (let i = 0; i < Math.max(Math.round(v.a), Math.round(v.b)); i++) { if (i < Math.round(v.a)) l.push(v.ta); if (i < Math.round(v.b)) l.push(v.tb); }
    s += l.slice(0, 10).map((m, i) => molecula(70 + (i % 5) * 50 + Math.floor(i / 5) * 8, 68 + Math.floor(i / 5) * 56, m, 9)).join('');
    return X.foto(s + (v.r ? X.rot(170, 182, v.r, 'oscuro') : ''), 196, 'lab');
  };
  // Vasos con partículas; la estela crece con la temperatura. v { ta, tb, tf, d: flecha, g: el segundo es más grande, r }.
  const uno = (x, t, w = 90, k = 9) => {
    let s = `<rect x="${n(x - w / 2)}" y="38" width="${w}" height="104" rx="10" fill="#ffffff" fill-opacity=".6" stroke="#5d7684" stroke-width="2"/>`;
    const largo = 8 + t / 100 * 18, col = t > 55 ? '#c8283c' : t > 25 ? '#a36a12' : '#2862a8', cols = w > 100 ? 5 : 3;
    for (let i = 0; i < k; i++) {
      const px = x + ((i % cols) - (cols - 1) / 2) * 26, py = 62 + Math.floor(i / cols) * 30, g = (i * 73) % 360 * Math.PI / 180;
      s += `<line x1="${n(px - Math.cos(g) * largo)}" y1="${n(py - Math.sin(g) * largo)}" x2="${n(px)}" y2="${n(py)}" stroke="${col}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/><circle cx="${n(px)}" cy="${n(py)}" r="6" fill="${col}"/>`;
    }
    return s + X.rot(x, 160, `${Math.round(t)} °C`, 'oscuro');
  };
  const vasos = v => {
    let s = '';
    if (v.tf != null) s = uno(60, v.ta) + uno(170, v.tb) + uno(280, v.tf) + T(224, 96, '→', '#1d2328', 20) + T(280, 28, 'juntos', '#1d2328', 11);
    else if (v.tb != null) {
      s = uno(78, v.ta) + uno(256, v.tb, v.g ? 140 : 90, v.g ? 15 : 9);
      const d = Math.round(v.d || 0), x0 = 128, x1 = v.g ? 182 : 208;
      if (d) s += `<line x1="${x0}" y1="90" x2="${x1}" y2="90" stroke="#a36a12" stroke-width="5"/><path d="${d > 0 ? `M${x1 + 8} 90 l-14 -10 v20z` : `M${x0 - 8} 90 l14 -10 v20z`}" fill="#a36a12"/>`;
    } else s = uno(170, v.ta);
    const H = v.alto || 176;
    return X.foto(s + (v.r ? X.rot(170, 18, v.r, 'oscuro') : ''), H, 'lab');
  };

  const BV = o => ({ m: 'agua', c: 1, k: null, e: 'O', f: '', r: '', alto: 168, sh: 0, so: 0, ...o });
  const FV = o => ({ a: 5, b: 0, ta: 'o2', tb: 'agua', r: '', ...o });
  const VT = o => ({ ta: 20, tb: null, tf: null, d: 0, g: 0, r: '', alto: 176, ...o });
  // Un átomo en trazo plano: H claro, O naranja, He dorado.
  const atomo = (K, x, y, e, r = 14) => K.c(x, y, r, { H: 'fc', O: 'ff', He: 'fg' }[e]) + K.t(x, y + 4, e, 's');
  const flota = (d, s) => `<g class="xv-flota" style="--xd:${d}s">${s}</g>`;
  // Helio suelto en un globo, oxígeno de a dos y agua de a tres: los átomos se acercan y se unen.
  const unidos = (v, K) => {
    let h = K.f(v.a, `<ellipse class="xl lm" cx="62" cy="76" rx="50" ry="60"/>` + K.p([[56, 142], [68, 142], [62, 135]], 'fc') + K.l(62, 142, 62, 152, 'lm') +
      flota(0, atomo(K, 46, 52, 'He')) + flota(-1.1, atomo(K, 80, 82, 'He')) + flota(-2.2, atomo(K, 50, 108, 'He')));
    const s = 11 + 24 * (1 - v.b);
    h += K.f(v.b, flota(-0.6, atomo(K, 172 - s, 80, 'O') + atomo(K, 172 + s, 80, 'O')));
    const a = 17 + 12 * (1 - v.c), b = 13 + 24 * (1 - v.c);
    h += K.f(v.c, flota(-1.7, atomo(K, 282 - a, 80 + b, 'H', 12) + atomo(K, 282 + a, 80 + b, 'H', 12) + atomo(K, 282, 78, 'O', 16)));
    h += K.f(v.a, VV.chip(62, 168, 'átomo', 'fg')) + K.f(v.b, VV.chip(172, 168, 'molécula', 'ff')) + K.f(v.c, VV.chip(282, 168, 'molécula', 'fa'));
    return h + K.f(v.d, K.t(62, 200, '1 solo', 'ta') + K.t(172, 200, '2 unidos', 'ta') + K.t(282, 200, '3 unidos', 'ta'));
  };
  // Dos vasos que se ven iguales y un frasco de aire; al mirar las partículas se ve cuántas sustancias hay.
  const parejos = (v, K) => {
    const vaso = (x, liquido) => (liquido > 0.01 ? K.f(liquido, K.r(x - 38, 56, 76, 90, 'fa', 6)) : '') + K.pl([[x - 44, 34], [x - 38, 150], [x + 38, 150], [x + 44, 34]], 'lm gr');
    let h = vaso(60, v.v * (1 - 0.75 * v.a)) + vaso(170, v.v * (1 - 0.75 * v.b));
    h += K.f(v.a, VV.particulas(24, 60, 72, 86, 12, { tono: 'fA', r: 5, a: 12, semilla: 3 }));
    h += K.f(v.b, VV.particulas(134, 60, 72, 86, 9, { tono: 'fA', r: 5, a: 12, semilla: 8 }) + VV.particulas(134, 60, 72, 86, 5, { tono: 'fG', r: 4, a: 14, semilla: 21 }));
    h += K.f(v.c, K.r(236, 34, 88, 116, 'fn', 14) + VV.particulas(240, 40, 80, 104, 5, { tono: 'fG', r: 4.5, a: 30, t: 1, semilla: 5 }) +
      VV.particulas(240, 40, 80, 104, 3, { tono: 'fF', r: 4.5, a: 30, t: 1, semilla: 14 }) + VV.particulas(240, 40, 80, 104, 2, { tono: 'fM', r: 4.5, a: 30, t: 1, semilla: 31 }));
    h += K.t(60, 172, 'agua pura', 's') + K.t(170, 172, 'agua con sal', 's') + K.f(v.c, K.t(280, 172, 'aire', 's'));
    h += K.f(v.a, VV.chip(60, 198, 'compuesto', 'fa')) + K.f(v.b, VV.chip(170, 198, 'mezcla', 'fg')) + K.f(v.c, VV.chip(280, 198, 'mezcla', 'fg'));
    return h + K.t(170, 18, v.t, 'ta');
  };
  // Un café con su termómetro, la energía que sale hacia la mano y hacia el hielo.
  const viaja = (v, K) => {
    let h = K.r(44, 78, 66, 74, 'fc', 10) + `<path class="xl gr" d="M110 94 C132 94 132 132 110 132"/>` + K.r(50, 90, 54, 56, 'fg', 7) +
      VV.particulas(53, 94, 48, 48, 9, { tono: 'fF', r: 3.5, a: 9, t: 0.5 }) + K.t(77, 174, 'café', 's tm');
    h += K.r(16, 44, 10, 100, 'fc', 5) + K.l(21, 142, 21, 142 - 66 * v.t - 6, 'lf gr') + K.c(21, 148, 9, 'fF');
    h += K.f(v.t, K.t(12, 28, '70 °C', 'b tf', 'start'));
    h += K.f(v.c, VV.flecha(136, 98, 172, 98, 'lf gr', { fluye: true }) + VV.flecha(136, 124, 172, 124, 'lf gr', { fluye: true }) + K.t(154, 82, 'calor', 's tf'));
    h += K.r(178, 100, 36, 46, 'fc', 12) + [0, 1, 2, 3].map(i => K.r(178 + i * 9.4, 78 + [8, 0, 3, 10][i], 8, 34, 'fc', 4)).join('') + K.t(196, 174, 'mano', 's tm');
    h += K.f(v.h, K.r(260, 92, 52, 52, 'fa', 8) + K.l(268, 104, 282, 98, 'lm') + K.t(286, 174, 'hielo', 's tm') + VV.flecha(286, 46, 286, 86, 'lf gr', { fluye: true }) +
      VV.flecha(228, 118, 256, 118, 'lf gr', { fluye: true }) + K.t(286, 36, 'calor entra', 's tf'));
    return h + K.f(v.r, K.t(170, 202, 'temperatura: la tiene un cuerpo', 'ta') + K.t(170, 224, 'calor: pasa de un cuerpo a otro', 'tf'));
  };

  // --------------------------------------------------------------------------------------------------- 1 · átomo y molécula
  xpLec('icf-cn-particulas-1', [
    ['El numerito de la fórmula',
      xpMira('dibujo', 'La **fórmula** de una molécula dice qué átomos tiene y cuántos de cada uno.', { dib: bolas, v: BV({ m: 'co2' }), alto: 168 }, [
        ['La fórmula CO₂ dice que hay carbono y oxígeno.', { m: 'co2', f: 'CO₂' }],
        ['El numerito va con el símbolo de antes: el 2 es del oxígeno.', { m: 'co2', f: 'CO₂', r: 'dos O' }],
        ['Si un símbolo no tiene numerito, hay uno solo: un carbono.', { m: 'co2', f: 'CO₂', r: 'un C' }],
        ['En total, esta molécula tiene tres átomos unidos.', { m: 'co2', f: '1 + 2 = 3 átomos' }],
      ], 'El numerito cuenta los átomos del símbolo que tiene antes; sin numerito, es uno.'),
      xpHaz('dibujo', 'El ozono es **O₃**. Arrastra cuántos átomos de oxígeno tiene una molécula.', { dib: bolas, v: BV({ k: 0, e: 'O', f: 'O₃', alto: 190 }), metas: { k: 3 }, alto: 190,
        manijas: [{ k: 'k', min: 0, max: 6, paso: 1, et: 'átomos de O' }], lee: v => `$${Math.round(v.k)}$ átomos` }, 'En O₃ el numerito 3 es del oxígeno: tres átomos.')],
    ['Varias moléculas',
      xpMira('dibujo', 'Un **número grande** adelante cuenta **moléculas**.', { dib: bolas, v: BV({ c: 1 }), alto: 168 }, [
        ['Esto es una molécula de agua: H₂O.', { c: 1, f: 'H₂O' }],
        ['2 H₂O son dos moléculas de agua separadas.', { c: 2, f: '2 H₂O' }],
        ['Cada una trae dos de hidrógeno: en total cuatro.', { c: 2, f: 'H: 2 × 2 = 4' }],
        ['Y un oxígeno cada una: en total dos.', { c: 2, f: 'O: 2 × 1 = 2' }],
      ], 'Número grande: cuántas moléculas. Numerito: cuántos átomos en cada una.'),
      xpHaz('fichas', 'En **3 H₂O**, pon cuántos átomos hay de cada clase.', { slots: fila('de H', 'de O'), fichas: ['6', '3', '2', '5'], meta: ['6', '3'], alto: 96, pista: 'Cuenta una molécula y repítela tres veces.' }, 'Tres moléculas con 2 de H y 1 de O: 6 y 3.')],
    ['Átomo o molécula',
      xpMira('dibujo', 'Un **átomo** es una sola bolita; una **molécula** son varias bolitas unidas.', { dib: unidos, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 210 }, [
        ['El helio de un globo anda en átomos sueltos.', { a: 1 }],
        ['El oxígeno del aire va de a dos: es una molécula.', { b: 1 }],
        ['El agua también es molécula, con átomos distintos.', { c: 1 }],
        ['Para saberlo, mira cuántos átomos van unidos.', { d: 1 }],
      ], 'Si dos o más átomos van unidos, es una molécula.'),
      xpHaz('hoja', 'Toca las que son **moléculas**.', { modo: 'toca', meta: [0, 2], paras: [['N₂'], ['Ne, un átomo solo'], ['NH₃'], ['Ar, un átomo solo']], pista: 'Busca las que unen dos o más átomos.' }, 'N₂ y NH₃ unen varios átomos; Ne y Ar andan solos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Hay **2 moléculas de C₂H₄**. Pon los átomos de C, los de H y el total.', { slots: fila('de C', 'de H', 'total'), fichas: ['4', '8', '12', '2', '6'], meta: ['4', '8', '12'], alto: 96, pista: 'Primero una molécula: dos C y cuatro H. Después, dos.' }, '4 de carbono, 8 de hidrógeno y 12 en total.')],
  ], 'Todo está hecho de átomos; unidos forman moléculas, y la fórmula los cuenta.');

  xpAmplia('icf-cn-particulas-1', {
    conecta: 'icf-cn-indaga-2',
    desde: [
      ['Desde cero: todo está hecho de átomos',
        xpMira('dibujo', 'El agua, el aire y tu piel están hechos de **átomos**: bolitas pequeñísimas.', { dib: bolas, v: BV({ m: 'cuatro' }), alto: 168 }, [
          ['En la lección de datos sacaste conclusiones. Ahora: ¿de qué está hecho todo?', { m: 'cuatro' }],
          ['Las cosas están hechas de átomos, tan pequeños que no se ven.', { m: 'cuatro' }],
          ['Cada clase tiene su símbolo: H es hidrógeno y O es oxígeno.', { m: 'cuatro', r: 'H y O' }],
          ['Cada símbolo empieza en mayúscula: He o Cl son un solo átomo.', { m: 'cuatro' }],
          ['C es carbono y N es nitrógeno: están en el aire y en tu cuerpo.', { m: 'cuatro', r: 'C y N' }],
        ], 'Todo está hecho de átomos, y cada clase de átomo tiene su símbolo.'),
        xpHaz('fichas', 'Pon el **símbolo** de cada átomo.', { slots: fila('carbono', 'oxígeno', 'nitrógeno'), fichas: ['C', 'O', 'N', 'H'], meta: ['C', 'O', 'N'], alto: 96, pista: 'En estos tres, el símbolo es la primera letra del nombre.' }, 'Carbono C, oxígeno O y nitrógeno N.')],
      ['Desde cero: átomos que se juntan',
        xpMira('dibujo', 'Cuando varios átomos se **unen**, forman una **molécula**.', { dib: bolas, v: BV({ m: 'h', c: 2 }), alto: 168 }, [
          ['Dos átomos de hidrógeno sueltos van cada uno por su lado.', { m: 'h', c: 2, f: 'sueltos' }],
          ['Si se unen, forman una molécula que se mueve como una sola pieza.', { m: 'h2', c: 1, f: 'H₂' }],
          ['Un oxígeno con dos hidrógenos forma una molécula de agua.', { m: 'agua', c: 1, f: 'agua' }],
          ['Una gota de agua guarda muchísimas moléculas como estas.', { m: 'agua', c: 6, f: '' }],
        ], 'Una molécula es un grupo de átomos unidos.'),
        xpHaz('hoja', 'Pon al margen qué es cada cosa.', { modo: 'margen', rotulos: ['un átomo suelto', 'una molécula', 'muchas moléculas'], meta: [1, 0, 2], paras: [['Dos oxígenos unidos entre sí'], ['Un helio solo'], ['El agua de un balde']], pista: 'Cuenta cuántas piezas separadas hay y cuántos átomos une cada una.' }, 'Dos unidos: molécula; uno solo: átomo; un balde: muchísimas moléculas.')],
    ],
    despues: [
      ['Más difícil: lo que se acaba primero',
        xpMira('dibujo', 'Para armar moléculas hacen falta **todos** sus átomos: manda el que se acaba primero.', { dib: bolas, v: BV({ c: 0, sh: 4, so: 1 }), alto: 168 }, [
          ['Tienes cuatro átomos de H y uno de O sueltos.', { c: 0, sh: 4, so: 1, f: '4 H y 1 O' }],
          ['Cada molécula de agua gasta dos H y un O.', { c: 1, sh: 2, so: 0, f: 'gasta 2 H y 1 O' }],
          ['El hidrógeno alcanzaría para dos moléculas.', { c: 1, sh: 2, so: 0, f: 'H: alcanza para 2' }],
          ['Pero solo hay un oxígeno: sale una molécula y sobran dos H.', { c: 1, sh: 2, so: 0, f: 'sobran 2 H' }],
        ], 'Cuenta para cuántas alcanza cada clase de átomo: manda la menor.'),
        xpHaz('dibujo', 'Con **6 H** y **2 O**, arrastra cuántas moléculas de agua se arman.', { dib: bolas, v: BV({ c: 0, sh: 6, so: 2, f: '', alto: 200 }), metas: { c: 2 }, alto: 200,
          manijas: [{ k: 'c', min: 0, max: 5, paso: 1, et: 'moléculas' }], lee: v => `$${Math.round(v.c)}$ moléculas` }, 'El H alcanza para 3, pero solo hay 2 O: salen 2.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen te dan una fórmula y preguntan **cuántos átomos** hay en total.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['¿Cuántos átomos hay en 2 moléculas de SO₃?'], ['4'], ['6'], ['8'], ['5']] }, [
        ['Primero una molécula: un azufre, S, y tres O: cuatro átomos.', { luz: [0] }],
        ['La A se queda en una sola molécula.', { luz: [1], nota: { 1: 'una sola' } }],
        ['La B cuenta solo los oxígenos y la D suma 2 + 3.', { luz: [2, 4], nota: { 2: 'solo O', 4: 'mal sumado' } }],
        ['Dos moléculas de cuatro átomos son ocho. La C es correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Cuenta una molécula completa y multiplica por cuántas hay.'),
      xpHaz('hoja', '¿Qué representa **4 H₂**?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Una molécula de 6 átomos'], ['Cuatro moléculas de 2 átomos'], ['Dos moléculas de 4 átomos'], ['Cuatro átomos sueltos']], pista: 'El número grande cuenta moléculas; el pequeño, átomos de cada una.' }, '4 H₂ son cuatro moléculas, cada una con dos hidrógenos.')],
    cierre: 'Átomo: una bolita. Molécula: átomos unidos. El numerito cuenta átomos y el número grande, moléculas.',
  });

  // -------------------------------------------------------------------------------------- 2 · elemento, compuesto y mezcla
  xpLec('icf-cn-particulas-2', [
    ['Elemento',
      xpMira('dibujo', 'Un **elemento** tiene **una sola clase de átomo**.', { dib: frasco, v: FV({ a: 6, ta: 'he' }) }, [
        ['Este frasco tiene helio: átomos sueltos, todos iguales.', { a: 6, b: 0, ta: 'he', r: 'elemento' }],
        ['Este tiene nitrógeno: moléculas de dos átomos iguales.', { a: 6, ta: 'n2', r: 'elemento' }],
        ['Aunque vayan de a dos, sigue habiendo una sola clase de átomo.', { a: 6, ta: 'n2', r: 'solo N' }],
        ['Suelto o en moléculas: una clase de átomo es un elemento.', { a: 6, ta: 'o2', r: 'solo O' }],
      ], 'Elemento: una sola clase de átomo, suelto o en moléculas.'),
      xpHaz('hoja', 'Toca los **elementos**.', { modo: 'toca', meta: [0, 3], paras: [['Neón: Ne'], ['Sal de mesa: NaCl'], ['Amoníaco: NH₃'], ['Cloro: Cl₂']], pista: 'Cuenta las clases de símbolo, no cuántos átomos hay.' }, 'Ne y Cl₂ tienen un solo símbolo.')],
    ['Compuesto',
      xpMira('dibujo', 'Un **compuesto** une átomos de **clases distintas** dentro de cada partícula.', { dib: frasco, v: FV({ a: 6, ta: 'agua' }) }, [
        ['Este frasco tiene agua: cada molécula une H y O.', { a: 6, ta: 'agua', r: 'compuesto' }],
        ['Todas son iguales: es una sola sustancia.', { a: 6, ta: 'agua', r: 'una sustancia' }],
        ['Y siempre en la misma proporción: dos H por cada O.', { a: 6, ta: 'agua', r: '2 H y 1 O' }],
        ['Separar H y O exige romper moléculas: colar no sirve.', { a: 6, ta: 'agua', r: 'átomos unidos' }],
      ], 'Compuesto: átomos distintos unidos siempre en la misma proporción.'),
      xpHaz('hoja', 'Pon al margen qué es cada sustancia.', { modo: 'margen', rotulos: ['compuesto', 'elemento'], meta: [1, 0], paras: [['Hierro: Fe'], ['Metano: CH₄']], pista: 'Mira cuántas clases de símbolo aparecen.' }, 'El hierro es un elemento y el metano un compuesto.')],
    ['Mezcla',
      xpMira('dibujo', 'En una **mezcla** hay sustancias distintas **juntas, sin unirse**.', { dib: frasco, v: FV({ a: 4, b: 3, ta: 'n2', tb: 'o2' }) }, [
        ['Aquí hay moléculas de nitrógeno y de oxígeno revueltas.', { a: 4, b: 3, ta: 'n2', tb: 'o2', r: 'mezcla' }],
        ['Cada molécula sigue siendo la misma de antes.', { a: 4, b: 3, ta: 'n2', tb: 'o2', r: 'sin unirse' }],
        ['La proporción puede cambiar: más de una o de otra.', { a: 6, b: 1, ta: 'n2', tb: 'o2', r: 'sigue siendo mezcla' }],
        ['Las mezclas se separan colando, filtrando, evaporando o con un imán.', { a: 4, b: 3, ta: 'n2', tb: 'o2', r: 'se pueden separar' }],
      ], 'Mezcla: sustancias juntas, en cualquier proporción, que se separan sin romper moléculas.'),
      xpHaz('fichas', 'Pon la forma más sencilla de separar cada mezcla.', { slots: fila('arroz y arvejas', 'azúcar y agua'), fichas: ['colar', 'evaporar', 'usar un imán', 'congelar'], meta: ['colar', 'evaporar'], alto: 96, pista: 'En una se ven pedazos de distinto tamaño; en la otra, uno queda disuelto.' }, 'El arroz y las arvejas se separan colando; el azúcar queda al evaporar el agua.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Toca las **mezclas**.', { modo: 'toca', meta: [1, 2], paras: [['Oxígeno puro'], ['Jugo de limón con agua'], ['Arena con piedritas'], ['Sal pura: NaCl']], pista: 'Busca las que juntan varias sustancias.' }, 'El jugo con agua y la arena con piedras reúnen varias sustancias.')],
  ], 'Elemento: una clase de átomo. Compuesto: clases distintas unidas. Mezcla: sustancias juntas.');

  xpAmplia('icf-cn-particulas-2', {
    conecta: 'icf-cn-particulas-1',
    desde: [
      ['Desde cero: una clase o varias',
        xpMira('dibujo', 'Primera pregunta ante cualquier muestra: ¿todas sus **partículas** son iguales?', { dib: frasco, v: FV({ a: 6 }) }, [
          ['En la lección anterior armaste moléculas. Ahora miremos un frasco lleno.', { a: 6, b: 0, ta: 'o2' }],
          ['Aquí todas las partículas son iguales: es una sola sustancia.', { a: 6, b: 0, ta: 'o2', r: 'una sustancia' }],
          ['Aquí hay dos clases de partícula revueltas.', { a: 3, b: 3, ta: 'o2', tb: 'agua', r: 'dos sustancias' }],
          ['Una sola clase es sustancia pura; varias clases, mezcla.', { a: 3, b: 3, ta: 'o2', tb: 'agua' }],
        ], 'Una sola clase de partícula: sustancia pura. Varias: mezcla.'),
        xpHaz('dibujo', 'Arrastra el control hasta que en el frasco quede **una sola sustancia**.', { dib: frasco, v: FV({ a: 3, b: 3, ta: 'o2', tb: 'agua' }), metas: { b: 0 }, alto: 240,
          manijas: [{ k: 'b', min: 0, max: 5, paso: 1, et: 'moléculas de agua' }], lee: v => `$${Math.round(v.b)}$ de agua` }, 'Sin moléculas de agua solo queda oxígeno: una sustancia.')],
    ],
    despues: [
      ['Más difícil: parecen iguales',
        xpMira('dibujo', 'A simple vista no siempre se sabe: hay que pensar en las **partículas**.', { dib: parejos, v: { v: 0, a: 0, b: 0, c: 0, t: '' }, alto: 214 }, [
          ['El agua pura y el agua salada se ven igual.', { v: 1, t: 'a simple vista: iguales' }],
          ['La pura tiene una sola sustancia: es un compuesto.', { a: 1, t: 'mirando las partículas' }],
          ['La salada tiene dos sustancias: es una mezcla.', { b: 1 }],
          ['El aire parece vacío, pero es una mezcla de gases.', { c: 1 }],
        ], 'Que algo se vea parejo no lo hace puro: cuenta cuántas sustancias tiene.'),
        xpHaz('hoja', 'Toca lo que se ve parejo pero **es una mezcla**.', { modo: 'toca', meta: [0, 2], paras: [['Vinagre de cocina: agua y ácido'], ['Alcohol puro'], ['Café ya colado'], ['Oro puro']], pista: 'Piensa si lleva una sola sustancia o varias.' }, 'El vinagre y el café colado juntan varias sustancias.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen suelen describir las partículas y preguntar **qué es** la muestra.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Un recipiente tiene solo moléculas iguales, cada una con un átomo de C y dos de O. Contiene:'], ['un elemento'], ['una mezcla de dos elementos'], ['un compuesto'], ['átomos sueltos']] }, [
        ['Todas las moléculas son iguales: una sola sustancia.', { luz: [0] }],
        ['La B habla de mezcla, y no hay partículas distintas.', { luz: [2], nota: { 2: 'no hay mezcla' } }],
        ['La A y la D no sirven: hay dos clases de átomo unidas.', { luz: [1, 4], nota: { 1: 'dos clases', 4: 'van unidos' } }],
        ['Átomos distintos unidos en moléculas iguales: es un compuesto.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Primero cuántas clases de partícula; después, cuántas clases de átomo en cada una.'),
      xpHaz('hoja', 'Un frasco tiene moléculas H₂ y moléculas O₂ revueltas. Es:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['un compuesto'], ['un solo elemento'], ['una mezcla de dos elementos'], ['agua']], pista: 'Las dos clases de molécula, ¿están unidas entre sí?' }, 'Son dos elementos juntos sin unirse: una mezcla.')],
    cierre: 'Cuenta clases de partícula (sustancias) y clases de átomo: así separas elemento, compuesto y mezcla.',
  });

  // ----------------------------------------------------------------------------- 3 · calor y temperatura en las partículas
  xpLec('icf-cn-particulas-3', [
    ['El calor viaja',
      xpMira('dibujo', 'Al tocarse algo caliente y algo frío, sus partículas **chocan** y pasa energía: el **calor**.', { dib: vasos, v: VT({ ta: 90, tb: 10 }) }, [
        ['A la izquierda, partículas rápidas; a la derecha, lentas.', { ta: 90, tb: 10, d: 0 }],
        ['Al ponerlos en contacto, las rápidas chocan con las lentas.', { ta: 90, tb: 10, d: 0, r: 'chocan' }],
        ['En cada choque, las rápidas les entregan energía.', { ta: 90, tb: 10, d: 1, r: 'pasa energía' }],
        ['Esa energía que pasa se llama calor y va de lo caliente a lo frío.', { ta: 90, tb: 10, d: 1, r: 'calor' }],
      ], 'El calor es energía que pasa de lo más caliente a lo más frío.'),
      xpHaz('dibujo', 'Un vaso está a **15 °C** y otro a **70 °C**. Arrastra la flecha del calor.', { dib: vasos, v: VT({ ta: 15, tb: 70, d: 0, alto: 214 }), metas: { d: -1 }, alto: 214,
        manijas: [{ k: 'd', min: -1, max: 1, paso: 1, et: 'flecha' }], lee: v => (Math.round(v.d) > 0 ? 'hacia la derecha' : Math.round(v.d) < 0 ? 'hacia la izquierda' : 'no pasa') }, 'Sale del vaso de 70 °C, a la derecha, y llega al de 15 °C.')],
    ['Hasta empatar',
      xpMira('dibujo', 'El calor sigue pasando **mientras haya diferencia** de temperatura.', { dib: vasos, v: VT({ ta: 80, tb: 20, d: 1 }) }, [
        ['Un vaso a 80 grados toca otro igual a 20 grados.', { ta: 80, tb: 20, d: 1 }],
        ['El caliente baja y el frío sube.', { ta: 65, tb: 35, d: 1 }],
        ['Cuando quedan iguales, ya no pasa calor.', { ta: 50, tb: 50, d: 0, r: 'empatados' }],
        ['Como los dos son iguales de grandes, quedan en la mitad.', { ta: 50, tb: 50, d: 0, r: 'mitad de 80 y 20' }],
      ], 'El paso de calor termina cuando las temperaturas se igualan.'),
      xpHaz('dibujo', 'Juntas dos vasos iguales, de **10 °C** y **70 °C**. Arrastra la temperatura final.', { dib: vasos, v: VT({ ta: 10, tb: 70, tf: 0, alto: 214 }), metas: { tf: 40 }, alto: 244,
        manijas: [{ k: 'tf', min: 0, max: 100, paso: 5, et: 'temperatura final' }], lee: v => `$${Math.round(v.tf)}$ °C` }, 'Dos vasos iguales quedan en la mitad: 40 °C.')],
    ['Temperatura no es calor',
      xpMira('dibujo', 'La **temperatura** se lee en el termómetro; el **calor** es energía que **viaja**.', { dib: viaja, v: { t: 0, c: 0, h: 0, r: 0 }, alto: 234 }, [
        ['El número que lees es la temperatura.', { t: 1 }],
        ['La energía que sale del café es calor.', { c: 1 }],
        ['No existe un frío que viaje: lo que se mueve es calor.', { h: 1 }],
        ['Una cosa tiene temperatura; el calor pasa entre cosas.', { r: 1 }],
      ], 'La temperatura describe un cuerpo; el calor es energía que pasa de uno a otro.'),
      xpHaz('hoja', 'Toca las frases que hablan de **calor**.', { modo: 'toca', meta: [1, 3], paras: [['La nevera está a 4 °C.'], ['La olla le pasa energía a la cuchara.'], ['Mi cuerpo está a 37 °C.'], ['Por la ventana se escapa energía de la casa.']], pista: 'El calor es algo que viaja de un lugar a otro.' }, 'La olla y la ventana hablan de energía que pasa.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una cubeta a 90 °C se junta con otra igual a 30 °C. Pon quién entrega calor y en cuánto quedan.', { slots: fila('entrega', 'quedan en'), fichas: ['la de 90', 'la de 30', '60 °C', '120 °C'], meta: ['la de 90', '60 °C'], alto: 96, pista: 'El calor sale de la más caliente; las iguales quedan en la mitad.' }, 'Entrega la de 90 °C y quedan en 60 °C.')],
  ], 'Más temperatura, más agitación; el calor pasa de lo caliente a lo frío hasta empatar.');

  xpAmplia('icf-cn-particulas-3', {
    conecta: 'icf-cn-particulas-2',
    desde: [
      ['Desde cero: partículas inquietas',
        xpMira('dibujo', 'Las partículas **nunca están quietas**: se mueven y chocan.', { dib: vasos, v: VT({ ta: 20 }) }, [
          ['En la lección anterior viste partículas en un frasco. Hoy se mueven.', { ta: 20 }],
          ['Aun en un vaso quieto, las partículas se están moviendo.', { ta: 20, r: 'se mueven' }],
          ['Al calentar, se mueven más rápido: mira sus estelas.', { ta: 85, r: 'más rápido' }],
          ['Al enfriar, se mueven más despacio.', { ta: 5, r: 'más despacio' }],
        ], 'Las partículas siempre se mueven: más rápido cuanto más caliente.'),
        xpHaz('dibujo', 'Arrastra la temperatura hasta **90 °C** y mira la agitación.', { dib: vasos, v: VT({ ta: 10, alto: 214 }), metas: { ta: 90 }, alto: 214,
          manijas: [{ k: 'ta', min: 0, max: 100, paso: 10, et: 'temperatura' }], lee: v => `$${Math.round(v.ta)}$ °C` }, 'A 90 °C las partículas se agitan mucho más.')],
      ['Desde cero: qué marca el termómetro',
        xpMira('dibujo', 'La **temperatura** dice qué tan agitadas están las partículas, **en promedio**.', { dib: vasos, v: VT({ ta: 30, tb: 75 }) }, [
          ['Dos vasos: uno marca 30 grados y el otro 75.', { ta: 30, tb: 75 }],
          ['En el de 75, las partículas se agitan más.', { ta: 30, tb: 75, r: 'derecha: más' }],
          ['No todas van igual: la temperatura resume a todas.', { ta: 30, tb: 75, r: 'un promedio' }],
          ['El termómetro no cuenta cuántas partículas hay, solo su agitación.', { ta: 30, tb: 75 }],
        ], 'Temperatura: la agitación promedio de las partículas.'),
        xpHaz('hoja', 'Pon al margen cómo se agitan las partículas.', { modo: 'margen', rotulos: ['las más agitadas', 'las menos agitadas', 'en medio'], meta: [1, 0, 2], paras: [['Helado a −5 °C'], ['Aceite a 150 °C'], ['Agua de la llave a 20 °C']], pista: 'Ordena las tres temperaturas.' }, 'El aceite se agita más, el helado menos y el agua queda en medio.')],
    ],
    despues: [
      ['Más difícil: igual temperatura, distinta energía',
        xpMira('dibujo', 'Dos cosas a la **misma temperatura** pueden guardar **cantidades de energía** muy distintas.', { dib: vasos, v: VT({ ta: 60, tb: 60, g: 1 }) }, [
          ['Los dos recipientes marcan 60 grados.', { ta: 60, tb: 60, g: 1 }],
          ['Sus partículas se agitan igual en promedio.', { ta: 60, tb: 60, g: 1, r: 'igual agitación' }],
          ['Pero el grande tiene muchas más partículas moviéndose.', { ta: 60, tb: 60, g: 1, r: 'más partículas' }],
          ['Guarda más energía, y aun así no le pasa calor al pequeño.', { ta: 60, tb: 60, g: 1, d: 0, r: 'no pasa calor' }],
        ], 'La temperatura no depende de la cantidad; la energía guardada, sí.'),
        xpHaz('hoja', 'Una piscina y un balde están a 25 °C. Toca lo **cierto**.', { modo: 'toca', meta: [0, 2], paras: [['La piscina guarda más energía.'], ['La piscina está más caliente.'], ['Entre los dos no pasa calor.'], ['El balde le pasa calor a la piscina.']], pista: 'Misma temperatura: piensa qué cambia por tener más partículas.' }, 'Más partículas guardan más energía, y a igual temperatura no hay paso de calor.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen describen un contacto y preguntan **qué pasa** con el calor.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Una barra de metal a 90 °C se sumerge en agua a 20 °C. Durante un rato:'], ['el frío del agua entra en la barra'], ['pasa calor de la barra al agua'], ['las dos conservan su temperatura'], ['pasa calor del agua a la barra']] }, [
        ['La barra está más caliente que el agua.', { luz: [0] }],
        ['La A habla de frío que viaja, y eso no ocurre.', { luz: [1], nota: { 1: 'el frío no viaja' } }],
        ['La C y la D niegan o voltean el paso de calor.', { luz: [3, 4], nota: { 3: 'sí cambian', 4: 'al revés' } }],
        ['El calor va de la barra caliente al agua. La B es correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Compara temperaturas: el calor sale siempre del cuerpo más caliente.'),
      xpHaz('hoja', 'Dos bloques iguales, a 40 °C y 80 °C, se tocan en una caja aislada hasta dejar de cambiar. Quedan:', { modo: 'toca', letras: ABCD, meta: [3], paras: [['quedan a 120 °C'], ['el de 80 sigue a 80'], ['quedan a 40 °C'], ['quedan a 60 °C']], pista: 'Son iguales: piensa quién entrega y dónde se encuentran.' }, 'Uno entrega lo que el otro recibe y quedan en la mitad: 60 °C.')],
    cierre: 'Temperatura es agitación promedio; calor es energía que va de lo caliente a lo frío hasta empatar.',
  });
}
;
//#archivo js/explora-icf-cn-organelos.js
// Preicfes · Ciencias · mundo «Dentro de la Célula» (spec 2026-12-01-preicfes-cn-organelos): explicación de cada lección,
// desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Las células se dibujan con sus partes que van apareciendo,
// los procesos como cajas y flechas y cada lección tiene una ilustración XLAB. Los «Tu turno» se hacen sobre la escena; solo la
// práctica del examen es A–D. Ejemplos propios, distintos de los de los ejercicios. Las piezas de dibujo (OGX) las usa también
// js/explora-det-icf-cn-organelos.js.
const OGX = (() => {
  const n = v => Math.round(v * 100) / 100;
  const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}"/>`;
  const aro = (x, y, rx, ry, cls) => `<ellipse class="xl ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}"/>`;
  const via = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const mito = (K, x, y, s = 1) => el(x, y, 17 * s, 10 * s, 'ff') + K.pl([[x - 11 * s, y], [x - 7 * s, y - 5 * s], [x - 3 * s, y + 5 * s], [x + s, y - 5 * s], [x + 5 * s, y + 5 * s], [x + 9 * s, y - 2 * s]], 'lf');
  const cloro = (K, x, y, s = 1) => el(x, y, 16 * s, 10 * s, 'fo') + [-7, 0, 7].map(d => K.l(x + d * s, y - 5 * s, x + d * s, y + 5 * s, 'lo')).join('');
  const nucleo = (K, x, y, r = 20) => K.c(x, y, r, 'fv') + K.c(x + r * 0.25, y - r * 0.2, r * 0.28, 'fv');
  const ribos = (K, l) => l.map(([x, y]) => K.c(x, y, 2.4, 'fk')).join('');

  // Dónde está cada parte y a qué altura va su nombre, a la derecha.
  const NOMBRE = { par: 'pared', mem: 'membrana', cit: 'citoplasma', nuc: 'núcleo', mit: 'mitocondria', rib: 'ribosomas', vac: 'vacuola', clo: 'cloroplasto', adn: 'ADN', fla: 'flagelo' };
  const SITIO = {
    animal: { mem: [[150, 46], 40], rib: [[142, 76], 72], nuc: [[90, 96], 104], mit: [[130, 134], 136], cit: [[100, 164], 170] },
    vegetal: { par: [[160, 22], 22], mem: [[168, 36], 46], rib: [[140, 66], 70], vac: [[104, 92], 94], clo: [[150, 128], 118], nuc: [[60, 146], 142], cit: [[96, 168], 166], mit: [[116, 150], 190] },
    bacteria: { par: [[150, 55], 34], mem: [[158, 66], 62], adn: [[96, 100], 90], rib: [[144, 112], 118], cit: [[80, 124], 146], fla: [[190, 100], 174] },
  };
  const nombres = (v, K, tipo) => String(v.l || '').split(' ').filter(k => SITIO[tipo][k]).map(k => {
    const [[x, y], yl] = SITIO[tipo][k];
    return K.l(x, y, 212, yl, 'lm') + K.c(x, y, 3.5, 'fk') + K.t(218, yl + 4, NOMBRE[k], 's', 'start');
  }).join('');
  // v: par, mem, cit, nuc, mit, rib, vac, clo de 0 a 1 · l: partes con nombre · t: rótulo de abajo.
  const celula = (v, K) => K.f(v.cit, el(100, 104, 80, 72, 'fa')) + K.f(v.mem, aro(100, 104, 80, 72, 'la gr')) + K.f(v.nuc, nucleo(K, 88, 94, 27)) +
    K.f(v.mit, mito(K, 130, 134) + mito(K, 54, 132, 0.9)) + K.f(v.rib, ribos(K, [[142, 76], [152, 94], [56, 66], [48, 98], [110, 52]])) + nombres(v, K, 'animal') + (v.t ? K.t(100, 200, v.t, 's ta') : '');
  const vegetal = (v, K) => K.f(v.par, via('M34 22 H164 Q182 22 182 40 V166 Q182 184 164 184 H34 Q16 184 16 166 V40 Q16 22 34 22 Z', 'xl lg gr')) +
    K.f(v.cit, K.r(26, 32, 146, 142, 'fa', 14)) + K.f(v.mem, via('M40 32 H158 Q172 32 172 46 V160 Q172 174 158 174 H40 Q26 174 26 160 V46 Q26 32 40 32 Z', 'xl la')) +
    K.f(v.vac, el(92, 92, 44, 34, 'fc') + aro(92, 92, 44, 34, 'la')) + K.f(v.clo, cloro(K, 150, 128) + cloro(K, 146, 52) + cloro(K, 44, 122, 0.9)) +
    K.f(v.nuc, nucleo(K, 60, 150, 17)) + K.f(v.mit, mito(K, 116, 150, 0.85)) + K.f(v.rib, ribos(K, [[140, 66], [156, 90], [40, 62], [96, 46], [150, 156]])) + nombres(v, K, 'vegetal') + (v.t ? K.t(99, 204, v.t, 's ta') : '');
  const bacteria = (v, K) => K.f(v.par, K.r(22, 50, 168, 100, 'fn', 48) + via('M70 50 H142 Q190 50 190 100 Q190 150 142 150 H70 Q22 150 22 100 Q22 50 70 50 Z', 'xl lg gr')) +
    K.f(v.cit, K.r(30, 58, 152, 84, 'fa', 40)) + K.f(v.mem, K.r(30, 58, 152, 84, 'fn', 40) + via('M70 58 H142 Q182 58 182 100 Q182 142 142 142 H70 Q30 142 30 100 Q30 58 70 58 Z', 'xl la')) +
    K.f(v.adn, via('M66 92 C80 70 110 120 118 92 C128 66 96 72 98 100 C100 130 62 122 66 92 Z', 'xl lf')) + K.f(v.rib, ribos(K, [[52, 84], [140, 80], [144, 112], [124, 126], [60, 118], [158, 96]])) +
    K.f(v.fla, via('M190 100 q7 -16 3 -28 q-4 -14 6 -22', 'xl la gr')) + nombres(v, K, 'bacteria') + (v.t ? K.t(106, 196, v.t, 's ta') : '');

  // Cajas con texto y flechas que van apareciendo según v.k. caja: [x, y, ancho, texto, tono, turno, segundo renglón].
  const pasos = (cajas, flechas = []) => (v, K) => cajas.map(([x, y, w, t, tono, k, t2]) => K.f((v.k || 0) - k + 1,
    K.r(x - w / 2, y - (t2 ? 22 : 15), w, t2 ? 44 : 30, tono, 9) + K.t(x, y + (t2 ? -3 : 5), t, 's') + (t2 ? K.t(x, y + 15, t2, 's tm') : ''))).join('') +
    flechas.map(([a, b, c, d, cls, k]) => K.f((v.k || 0) - k + 1, K.ar(a, b, c, d, cls))).join('') + (v.t ? K.t(170, v.ty || 190, v.t, 's ta') : '');
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.f(v[`f${i + 1}`], K.r(8, y - 22, 162, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(174, y - 22, 162, 32, 'fo', 8) + K.t(255, y - 2, b, 's'));
    });
    return h;
  };
  return { n, el, aro, via, mito, cloro, nucleo, ribos, celula, vegetal, bacteria, pasos, malBien };
})();

{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const { el, aro, via, mito, cloro, nucleo, ribos, celula, vegetal, bacteria, pasos } = OGX;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));

  // =================================================================================================== 1 · las partes
  const CA = o => ({ cit: 0, mem: 0, nuc: 0, mit: 0, rib: 0, l: '', t: '', ...o });
  // Microscopio y lo que se ve por él: v.k 0 nada, 1 célula animal, 2 célula de planta.
  const ocular = (v, K) => {
    let s = X.microscopio(78, 168, 1.05) + `<path d="M96 52 L176 62 M96 64 L176 122" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" opacity=".7"/>` +
      `<circle cx="236" cy="92" r="66" fill="#f6f3e8" stroke="#2f3539" stroke-width="6"/>`;
    if (Math.round(v.k) === 1) s += X.celula(232, 92, 44, 'animal');
    if (Math.round(v.k) === 2) s += X.celula(236, 92, 44, 'vegetal');
    if (v.r) s += X.rot(236, 182, v.r, 'oscuro');
    return X.foto(s, 200, 'lab');
  };
  // Dos células lado a lado: a la de la planta se le suman pared, vacuola y cloroplastos.
  const dos = (v, K) => {
    let h = el(82, 96, 62, 56, 'fa') + aro(82, 96, 62, 56, 'la gr') + nucleo(K, 74, 88, 18) + mito(K, 106, 122, 0.8) + mito(K, 52, 118, 0.7);
    h += K.r(194, 40, 126, 112, 'fa', 14) + aro(0, -99, 1, 1, 'la') + nucleo(K, 218, 132, 14) + mito(K, 266, 134, 0.7);
    h += K.f(v.p, K.r(188, 34, 138, 124, 'fn', 18) + via('M206 34 H308 Q326 34 326 52 V140 Q326 158 308 158 H206 Q188 158 188 140 V52 Q188 34 206 34 Z', 'xl lg gr'));
    h += K.f(v.v, el(246, 88, 32, 26, 'fc') + aro(246, 88, 32, 26, 'la'));
    h += K.f(v.c, cloro(K, 300, 110, 0.9) + cloro(K, 296, 58, 0.9) + cloro(K, 212, 62, 0.8));
    return h + K.t(82, 20, 'célula animal', 's') + K.t(257, 20, 'célula vegetal', 's to') + (v.t ? K.t(170, 188, v.t, 's ta') : '');
  };

  xpLec('icf-cn-organelos-1', [
    ['Membrana, citoplasma y núcleo',
      xpMira('dibujo', 'Casi todas las células de animales y plantas tienen **tres partes** básicas. Míralas aparecer una por una.', { dib: celula, v: CA({}), alto: 210 }, [
        ['La membrana es una capa muy fina que envuelve toda la célula.', { mem: 1, l: 'mem' }],
        ['Funciona como una portería: deja pasar unas sustancias y frena otras.', { l: 'mem', t: 'controla el paso' }],
        ['Dentro está el citoplasma: un relleno gelatinoso, casi todo agua.', { cit: 1, l: 'mem cit', t: 'ahí ocurren reacciones' }],
        ['El núcleo es una bolsa redonda que guarda casi todo el ADN.', { nuc: 1, l: 'mem cit nuc', t: 'las instrucciones' }],
        ['ADN es la molécula que lleva las instrucciones para construir y mantener la célula.', { l: 'mem cit nuc', t: 'ADN: instrucciones' }],
      ], 'Membrana envuelve, citoplasma rellena y núcleo guarda casi todo el ADN.'),
      xpHaz('hoja', 'Pon al margen el nombre de cada parte.', { modo: 'margen', rotulos: ['membrana', 'citoplasma', 'núcleo'], meta: [2, 0, 1], paras: [['La esfera con las instrucciones'], ['El borde que decide quién pasa'], ['El gel que llena el interior']], pista: 'Una está por fuera, otra rellena y otra guarda instrucciones.' }, 'El ADN va en el núcleo, el borde es la membrana y el relleno es el citoplasma.')],
    ['Organelos con oficio',
      xpMira('dibujo', 'Dentro del citoplasma hay **organelos**: partes pequeñas, cada una con su propio oficio.', { dib: celula, v: CA({ cit: 1, mem: 1, nuc: 1 }), alto: 210 }, [
        ['Organelo quiere decir pequeño órgano: una parte que hace una tarea.', { t: 'cada uno, su oficio' }],
        ['Las mitocondrias sacan del alimento energía que la célula puede usar.', { mit: 1, l: 'mit', t: 'energía útil' }],
        ['Los ribosomas son puntitos que arman las proteínas, como una máquina de ensamblar.', { rib: 1, l: 'mit rib', t: 'fabrican proteínas' }],
        ['Los ribosomas no tienen membrana, y por eso muchos libros los llaman estructuras.', { l: 'mit rib', t: 'en casi toda célula' }],
        ['El núcleo, con su ADN, da las instrucciones que los ribosomas siguen.', { l: 'nuc mit rib', t: 'trabajan en equipo' }],
      ], 'Mitocondrias: energía útil. Ribosomas: proteínas. Núcleo: instrucciones.'),
      xpHaz('fichas', 'Pon quién hace cada oficio en la célula.', { slots: fila('proteínas', 'energía útil'), fichas: ['ribosomas', 'mitocondrias', 'membrana'], meta: ['ribosomas', 'mitocondrias'], alto: 96, pista: 'Unos son puntitos que arman; los otros tienen pliegues por dentro.' }, 'Los ribosomas arman proteínas y las mitocondrias entregan energía útil.')],
    ['Animal y vegetal',
      xpMira('dibujo', 'La célula de una **planta** tiene lo mismo que la animal y, además, **tres cosas** propias.', { dib: dos, v: { p: 0, v: 0, c: 0, t: '' }, alto: 200 }, [
        ['Las dos tienen membrana, citoplasma, núcleo, mitocondrias y ribosomas.', { t: 'en común' }],
        ['La vegetal suma una pared firme por fuera de la membrana: le da forma.', { p: 1, t: '1 · pared' }],
        ['Suma una vacuola grande: una bolsa de agua que la mantiene firme.', { v: 1, t: '2 · vacuola grande' }],
        ['Y en sus partes verdes tiene cloroplastos, que usan la luz para hacer azúcar.', { c: 1, t: '3 · cloroplastos' }],
        ['Por eso un tallo se sostiene sin huesos: pared y agua lo mantienen derecho.', { t: 'se sostiene' }],
      ], 'La vegetal añade pared, vacuola grande y, en lo verde, cloroplastos.'),
      xpHaz('hoja', 'Toca lo que tiene la célula de una **hoja** y **no** la célula de tu piel.', { modo: 'toca', meta: [0, 2], paras: [['Pared firme'], ['Membrana'], ['Cloroplastos'], ['Mitocondrias']], pista: 'Descarta lo que tienen las dos clases de célula.' }, 'La pared y los cloroplastos son de la hoja; membrana y mitocondrias están en las dos.')],
    ['La bacteria: sin núcleo',
      xpMira('dibujo', 'Una **bacteria** es un ser vivo de **una sola célula**, mucho más pequeña y sencilla.', { dib: bacteria, v: { par: 0, cit: 0, mem: 0, adn: 0, rib: 0, fla: 0, l: '', t: '' }, alto: 204 }, [
        ['También tiene membrana y citoplasma, y casi siempre una pared por fuera.', { mem: 1, cit: 1, par: 1, l: 'par mem cit' }],
        ['Su ADN no está encerrado: flota en una zona del citoplasma.', { adn: 1, l: 'mem adn', t: 'sin núcleo' }],
        ['Tiene ribosomas, porque necesita fabricar proteínas como todas.', { rib: 1, l: 'adn rib' }],
        ['No tiene mitocondrias ni cloroplastos. Algunas nadan con una cola, el flagelo.', { fla: 1, l: 'adn rib fla' }],
        ['A las células sin núcleo se les llama procariotas; a las que sí lo tienen, eucariotas.', { l: 'adn', t: 'procariota: sin núcleo' }],
      ], 'Bacteria: célula procariota, sin núcleo ni mitocondrias, con ADN en el citoplasma.'),
      xpHaz('fichas', 'Pon el nombre de cada clase de célula.', { slots: fila('con núcleo', 'sin núcleo'), fichas: ['eucariota', 'procariota', 'organelo'], meta: ['eucariota', 'procariota'], alto: 96, pista: 'La bacteria es de las que no tienen núcleo y su nombre empieza por «pro».' }, 'Con núcleo: eucariota. Sin núcleo: procariota.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Tres muestras: una con núcleo y **sin** pared, otra con pared y cloroplastos y otra **sin** núcleo. Pon de qué es cada una.', { slots: fila('muestra 1', 'muestra 2', 'muestra 3'), fichas: ['animal', 'planta', 'bacteria', 'virus'], meta: ['animal', 'planta', 'bacteria'], alto: 96, pista: 'Mira primero cuál no tiene núcleo y cuál tiene partes verdes.' }, 'Sin pared: animal. Con cloroplastos: planta. Sin núcleo: bacteria.')],
  ], 'La célula tiene partes con oficios, y según cuáles tenga se sabe de qué clase es.');

  xpAmplia('icf-cn-organelos-1', {
    conecta: 'icf-cn-celula-3',
    desde: [
      ['Desde cero: la célula por el microscopio',
        xpMira('dibujo', 'Un **microscopio** es un aparato con lentes que **agranda** lo diminuto. Con él se ven las células.', { dib: ocular, v: { k: 0, r: '' }, alto: 200 }, [
          ['Ya viste que el ADN de una célula lleva las recetas. Ahora miremos la célula entera.', { k: 0 }],
          ['A simple vista, la piel de tu mejilla se ve lisa y sin divisiones.', { k: 0, r: 'a simple vista' }],
          ['Al microscopio aparecen unidades separadas: esta es una célula animal.', { k: 1, r: 'célula animal' }],
          ['En una hoja se ven otras, con forma más de caja: son células vegetales.', { k: 2, r: 'célula vegetal' }],
          ['Cada una está viva: toma sustancias, gasta energía y puede dar origen a otras.', { k: 2, r: 'unidad viva' }],
        ], 'La célula es la unidad más pequeña que está viva; el microscopio permite verla.'),
        xpHaz('hoja', 'Toca las frases **ciertas** sobre las células.', { modo: 'toca', meta: [0, 2], paras: [['Una célula está viva'], ['Solo los animales tienen células'], ['Casi todas necesitan microscopio para verse'], ['Una piedra está hecha de células']], pista: 'Piensa qué seres están hechos de células y qué tan grandes son.' }, 'Las células están vivas y casi todas son diminutas.')],
    ],
    despues: [
      ['Más difícil: células que se salen de la regla',
        xpMira('dibujo', 'No todas las células tienen todo. Cada una conserva lo que sirve para **su trabajo**.', { dib: pasos([
          [80, 40, 140, 'glóbulo rojo', 'ff', 1, 'sin núcleo al madurar'], [260, 40, 140, 'célula de raíz', 'fg', 2, 'sin cloroplastos'],
          [80, 116, 140, 'hongo', 'fa', 3, 'no hace fotosíntesis'], [260, 116, 140, 'virus', 'fc', 4, 'no es una célula']]), v: { k: 0, t: '', ty: 172 }, alto: 184 }, [
          ['El glóbulo rojo de las personas pierde su núcleo al madurar: así carga más oxígeno.', { k: 1 }],
          ['La célula de una raíz es vegetal, pero no tiene cloroplastos: bajo tierra no hay luz.', { k: 2 }],
          ['Los hongos tienen núcleo y pared, pero no cloroplastos: no hacen fotosíntesis.', { k: 3 }],
          ['Un virus no tiene membrana propia de célula ni ribosomas: solo se copia dentro de otra.', { k: 4 }],
          ['Por eso, ante un caso nuevo, mira qué partes tiene y para qué le sirven.', { t: 'mira las partes y su oficio' }],
        ], 'Una célula puede carecer de una parte si su trabajo no la necesita.'),
        xpHaz('fichas', 'Pon qué le **falta** a cada célula.', { slots: fila('de raíz', 'glóbulo rojo'), fichas: ['cloroplastos', 'núcleo', 'membrana'], meta: ['cloroplastos', 'núcleo'], alto: 96, pista: 'Una vive a oscuras y la otra deja espacio para llevar oxígeno.' }, 'La raíz no tiene cloroplastos y el glóbulo rojo maduro no tiene núcleo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen describen lo que se ve al microscopio y preguntan **de qué ser vivo** puede venir.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['Se ven células sin núcleo, con pared y ribosomas. Provienen de:'], ['un perro'], ['una planta'], ['una bacteria'], ['un hongo']] }, [
        ['La pista más fuerte es que no hay núcleo.', { luz: [0] }],
        ['El perro y el hongo tienen células con núcleo: quedan fuera.', { luz: [1, 4], nota: { 1: 'con núcleo', 4: 'con núcleo' } }],
        ['La planta tiene pared, pero también núcleo.', { luz: [2], nota: { 2: 'con núcleo' } }],
        ['Solo la bacteria no tiene núcleo. La C es correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Busca primero la característica que descarta más opciones.'),
      xpHaz('hoja', 'Se ven células con núcleo y sin pared ni cloroplastos. Provienen de:', { modo: 'toca', letras: ABCD, meta: [1], paras: [['una hoja de lechuga'], ['el hígado de una vaca'], ['una bacteria del suelo'], ['el tallo de un frijol']], pista: 'Con núcleo descartas una opción; sin pared descartas las plantas.' }, 'Núcleo sin pared ni cloroplastos: una célula animal.')],
    cierre: 'Membrana y citoplasma en toda célula; ADN en casi todas; núcleo en las eucariotas; cada organelo, su oficio.',
  });

  // =============================================================================================== 2 · respiración celular
  // Lo que entra y sale de la célula en la respiración: v.k cuántas cajas van.
  const RESP = pasos([[70, 36, 108, 'glucosa', 'fg', 1], [70, 86, 108, 'oxígeno', 'fa', 2], [270, 36, 108, 'CO₂', 'fc', 4], [270, 86, 108, 'agua', 'fv', 5], [170, 140, 150, 'energía útil', 'fo', 6]],
    [[126, 42, 150, 54, 'la gr', 1], [126, 82, 150, 70, 'la gr', 2], [192, 54, 214, 42, 'lg gr', 4], [192, 70, 214, 82, 'lg gr', 5], [170, 90, 170, 122, 'lo gr', 6]]);
  const resp = (v, K) => K.f((v.k || 0) - 2, K.c(170, 62, 24, 'ff') + K.t(170, 67, 'célula', 's')) + RESP(v, K);
  // Una mitocondria por dentro y las moneditas de energía (ATP) que salen.
  const dentro = (v, K) => {
    let h = el(104, 84, 86, 52, 'ff') + aro(104, 84, 86, 52, 'lf gr') + K.pl([[36, 84], [52, 52], [70, 116], [90, 48], [110, 120], [130, 52], [150, 114], [168, 80]], 'lf');
    h += K.t(104, 156, 'mitocondria', 's tf') + K.f(v.a, K.ar(2, 36, 36, 56, 'la gr') + K.t(26, 20, 'oxígeno', 's ta')) + K.f(v.b, K.t(30, 180, 'glucosa ya partida', 's tg', 'start') + K.ar(34, 164, 50, 126, 'lg gr'));
    for (let i = 0; i < 6; i++) h += K.f((v.n || 0) - i, K.c(234 + (i % 2) * 44, 40 + Math.floor(i / 2) * 42, 17, 'fo') + K.t(234 + (i % 2) * 44, 44 + Math.floor(i / 2) * 42, 'ATP', 's'));
    return h + K.f(v.n, K.t(256, 180, 'energía en moléculas', 's to'));
  };
  // Una persona que va del reposo a la carrera: v.e de 0 a 1.
  const correr = (v, K) => {
    const e = v.e || 0, x = 66 + 70 * e;
    const s = X.persona(x, 150, 1 + 0.05 * e, '#c8553d') + X.cronometro(280, 60, 24, v.r || '00:00') + X.rot(262, 112, `aire: ${Math.round(12 + 28 * e)} veces/min`, 'oscuro') +
      X.rot(104, 24, e < 0.2 ? 'en reposo' : e < 0.7 ? 'caminando rápido' : 'corriendo', 'claro');
    return X.foto(s, 186, 'campo');
  };

  xpLec('icf-cn-organelos-2', [
    ['La respiración celular',
      xpMira('dibujo', 'La **respiración celular** es la reacción con la que la célula saca energía de su alimento usando oxígeno.', { dib: resp, v: { k: 0, t: '', ty: 176 }, alto: 190 }, [
        ['Entra glucosa, el azúcar que viene de la comida.', { k: 1 }],
        ['Entra oxígeno, el gas que tomas del aire.', { k: 2 }],
        ['Dentro de la célula, los átomos se reorganizan paso a paso.', { k: 3 }],
        ['Sale dióxido de carbono, que se escribe CO₂, y sale agua.', { k: 5 }],
        ['Y se libera energía: una parte la aprovecha la célula y otra se vuelve calor.', { k: 6 }],
      ], 'Glucosa y oxígeno entran; CO₂, agua y energía salen.'),
      xpHaz('hoja', 'Pon al margen si cada sustancia **entra** o **sale** de la respiración.', { modo: 'margen', rotulos: ['la célula la gasta', 'sale como producto'], meta: [1, 0, 1, 0], paras: [['Dióxido de carbono'], ['Oxígeno'], ['Agua'], ['Glucosa']], pista: 'La célula gasta su azúcar y el gas que respiras; lo demás resulta.' }, 'Se gastan glucosa y oxígeno; salen CO₂ y agua.')],
    ['La mitocondria y el ATP',
      xpMira('dibujo', 'La mayor parte de la respiración ocurre en las **mitocondrias**. Allí la energía se guarda en **ATP**.', { dib: dentro, v: { a: 0, b: 0, n: 0 }, alto: 190 }, [
        ['La respiración empieza en el citoplasma, donde la glucosa se parte en dos.', { b: 1 }],
        ['Esos pedazos entran a la mitocondria, y allí se usa el oxígeno.', { a: 1 }],
        ['Los pliegues de adentro dan mucha superficie para hacer reacciones.', {}],
        ['La energía queda guardada en moléculas pequeñas llamadas ATP.', { n: 3 }],
        ['El ATP es como monedas: la célula las gasta para moverse, construir y transportar.', { n: 6 }],
      ], 'En la mitocondria se usa el oxígeno y se carga ATP, la energía que la célula gasta.'),
      xpHaz('fichas', 'Completa la idea de la energía.', { slots: fila('se hace en', 'se guarda como'), fichas: ['mitocondria', 'ATP', 'núcleo', 'agua'], meta: ['mitocondria', 'ATP'], alto: 96, pista: 'El primero es un organelo con pliegues; el segundo, una molécula con tres letras.' }, 'La mayor parte ocurre en la mitocondria y la energía queda como ATP.')],
    ['Más esfuerzo, más respiración',
      xpMira('dibujo', 'Cuando te mueves más, tus músculos gastan más ATP y por eso **respiran** más.', { dib: correr, v: { e: 0, r: '' }, alto: 186 }, [
        ['En reposo, el cuerpo respira despacio: gasta poca energía.', { e: 0 }],
        ['Al caminar rápido, los músculos necesitan más ATP.', { e: 0.45, r: '02:00' }],
        ['Para hacerlo piden más glucosa y más oxígeno.', { e: 0.45, r: '02:00' }],
        ['Al correr, respiras y late tu corazón más rápido para llevar el oxígeno.', { e: 1, r: '05:00' }],
        ['También sale más CO₂ y sientes calor: parte de la energía se libera así.', { e: 1, r: '05:00' }],
      ], 'A más actividad, más oxígeno y glucosa gastados, más CO₂ y más calor.'),
      xpHaz('hoja', 'Un ciclista acelera. Toca lo que **aumenta** en sus piernas.', { modo: 'toca', meta: [0, 1, 3], paras: [['El oxígeno que gastan'], ['El CO₂ que producen'], ['La cantidad de núcleos'], ['El calor que liberan']], pista: 'Piensa en la reacción: más trabajo es más reacción.' }, 'Gastan más oxígeno, sacan más CO₂ y sueltan más calor.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una lombriz en un frasco cerrado: pon qué gas **baja** y qué gas **sube** en el aire del frasco.', { slots: fila('baja', 'sube'), fichas: ['oxígeno', 'CO₂', 'glucosa'], meta: ['oxígeno', 'CO₂'], alto: 96, pista: 'La lombriz respira: uno lo gasta y el otro lo suelta.' }, 'Baja el oxígeno y sube el dióxido de carbono.')],
  ], 'La respiración celular convierte glucosa y oxígeno en CO₂, agua y energía útil.');

  xpAmplia('icf-cn-organelos-2', {
    conecta: 'icf-cn-organelos-1',
    desde: [
      ['Desde cero: glucosa y oxígeno',
        xpMira('dibujo', 'Antes de la reacción, los dos ingredientes: la **glucosa** y el **oxígeno**.', { dib: pasos([
          [90, 40, 150, 'pan, arroz, fruta', 'fg', 1], [250, 40, 130, 'aire', 'fa', 3], [90, 112, 130, 'glucosa', 'fg', 2, 'un azúcar: C₆H₁₂O₆'], [250, 112, 130, 'oxígeno', 'fa', 4, 'un gas: O₂']],
        [[90, 58, 90, 88, 'lg gr', 2], [250, 58, 250, 88, 'la gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['Recuerda las partes de la célula: ahora veremos qué hace en las mitocondrias.', { k: 0 }],
          ['De alimentos como el pan o la fruta el cuerpo obtiene azúcares.', { k: 1 }],
          ['El más usado es la glucosa. Su fórmula dice 6 carbonos, 12 hidrógenos y 6 oxígenos.', { k: 2 }],
          ['El otro ingrediente está en el aire que inhalas.', { k: 3 }],
          ['Es el oxígeno, O₂: dos átomos de oxígeno unidos.', { k: 4, t: 'los dos llegan por la sangre' }],
        ], 'Glucosa: el azúcar que sale de la comida. Oxígeno: el gas que llega con el aire.'),
        xpHaz('fichas', 'Pon de dónde sale cada ingrediente.', { slots: fila('glucosa', 'oxígeno'), fichas: ['comida', 'aire', 'huesos'], meta: ['comida', 'aire'], alto: 96, pista: 'Uno se come y el otro se inhala.' }, 'La glucosa viene de la comida y el oxígeno del aire.')],
    ],
    despues: [
      ['Más difícil: contar moléculas',
        xpMira('dibujo', 'La reacción tiene una **receta fija**: por cada glucosa van **seis** de cada una de las otras.', { dib: pasos([
          [60, 40, 92, '1 glucosa', 'fg', 1], [170, 40, 106, '6 de oxígeno', 'fa', 2], [100, 130, 92, '6 de CO₂', 'fc', 3], [240, 130, 92, '6 de agua', 'fv', 4]],
        [[170, 62, 170, 104, 'la gr', 3]]), v: { k: 0, t: '', ty: 178 }, alto: 190 }, [
          ['Con una glucosa se empieza.', { k: 1 }],
          ['La acompañan seis moléculas de oxígeno.', { k: 2 }],
          ['De la reacción salen seis moléculas de dióxido de carbono.', { k: 3 }],
          ['Y salen seis moléculas de agua.', { k: 4 }],
          ['Con varias glucosas, cada seis se repite: con 5 glucosas son 30 de cada una.', { t: '5 glucosas: 5 × 6 = 30' }],
        ], 'C₆H₁₂O₆ + 6 O₂ da 6 CO₂ + 6 H₂O + energía: la regla del seis.'),
        xpHaz('casillas', 'Usa la regla del seis y completa.', { filas: [{ tex: 'Oxígeno, 4 glucosas', r: '24' }, { tex: 'CO₂, 7 glucosas', r: '42' }], fichas: ['24', '42', '10', '13', '36'], pista: 'Multiplica seis por el número de glucosas.' }, '$4 \\cdot 6 = 24$ y $7 \\cdot 6 = 42$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen suelen **medir un gas** en un experimento y preguntar qué proceso lo explica.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['En un frasco con grillos baja el oxígeno. La mejor explicación es:'], ['los grillos fabrican oxígeno'], ['los grillos hacen respiración celular'], ['el frasco absorbe el gas'], ['los grillos hacen fotosíntesis']] }, [
        ['El dato es que el oxígeno disminuye.', { luz: [0] }],
        ['Si lo fabricaran, subiría; la A dice lo contrario del dato.', { luz: [1], nota: { 1: 'al revés' } }],
        ['El vidrio no gasta oxígeno y los animales no hacen fotosíntesis.', { luz: [3, 4], nota: { 3: 'sin razón', 4: 'no pueden' } }],
        ['Sus células gastan oxígeno al respirar. La B es correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Relaciona el gas que cambia con el proceso que lo gasta o lo produce.'),
      xpHaz('hoja', 'Una levadura en agua con azúcar produce burbujas de un gas. Lo más probable es que sea:', { modo: 'toca', letras: ABCD, meta: [0], paras: [['CO₂ que sueltan sus células'], ['oxígeno de su fotosíntesis'], ['nitrógeno que sale del azúcar'], ['aire que fabrica el vaso']], pista: 'La levadura es un hongo: no hace fotosíntesis.' }, 'La levadura gasta azúcar y suelta CO₂.')],
    cierre: 'Toda célula viva gasta glucosa para cargar ATP; con oxígeno, deja CO₂ y agua.',
  });

  // ====================================================================================================== 3 · fotosíntesis
  const hoja = (K, x, y, w, ang = 0, cls = 'fo') => `<g transform="rotate(${ang} ${x} ${y})">${via(`M${x} ${y} C${x + w * 0.25} ${y - w * 0.36} ${x + w * 0.75} ${y - w * 0.36} ${x + w} ${y} C${x + w * 0.75} ${y + w * 0.36} ${x + w * 0.25} ${y + w * 0.36} ${x} ${y} Z`, `xf ${cls}`)}${K.l(x + 4, y, x + w - 6, y, 'lo')}</g>`;
  // La receta sobre una hoja: v.l luz, v.c CO₂, v.a agua, v.g glucosa, v.o oxígeno.
  const receta = (v, K) => {
    let h = hoja(K, 90, 96, 160, 0) + K.l(30, 150, 92, 98, 'lo gr');
    h += K.f(v.l, K.c(170, 18, 11, 'fG') + K.ar(170, 32, 170, 60, 'lg gr') + K.t(190, 22, 'luz', 's tg', 'start'));
    h += K.f(v.c, K.ar(54, 40, 104, 70, 'la gr') + K.t(46, 32, 'CO₂', 's ta'));
    h += K.f(v.a, K.ar(24, 176, 56, 140, 'la gr') + K.t(14, 194, 'agua', 's ta', 'start'));
    h += K.f(v.g, K.r(176, 160, 96, 28, 'fg', 9) + K.t(224, 179, 'glucosa', 's') + K.ar(180, 128, 204, 156, 'lg gr'));
    h += K.f(v.o, K.ar(236, 70, 286, 40, 'lg gr') + K.t(296, 32, 'oxígeno', 's tg'));
    return h + (v.t ? K.t(170, 212, v.t, 's ta') : '');
  };
  // El cloroplasto con sus pilas verdes donde está la clorofila.
  const cp = (v, K) => {
    let h = el(150, 90, 120, 58, 'fo') + aro(150, 90, 120, 58, 'lo gr');
    for (let i = 0; i < 4; i++) h += K.f(v.p, [0, 1, 2, 3].map(j => K.r(66 + i * 46, 68 + j * 12, 30, 8, 'fo', 4)).join(''));
    h += K.f(v.luz, K.ar(28, 16, 66, 54, 'lg gr') + K.t(30, 14, 'luz', 's tg'));
    h += K.f(v.cl, K.l(228, 74, 282, 42, 'lm') + K.t(280, 34, 'clorofila', 's to'));
    h += K.f(v.g, K.ar(230, 140, 286, 168, 'lg gr') + K.t(290, 186, 'azúcar', 's tg'));
    return h + K.t(120, 172, 'cloroplasto', 's to') + (v.t ? K.t(170, 202, v.t, 's ta') : '');
  };
  // Una planta con su lámpara: v.d distancia (0 cerca, 1 lejos), v.b burbujas.
  const luzPlanta = (v, K) => {
    const d = v.d || 0, lx = 36 + 70 * d;
    let s = X.vaso(244, 162, 96, 112, 0.8, 'agua') + `<path d="M244 156 q-8 -30 6 -62" stroke="#2f7d2a" stroke-width="3" fill="none"/>`;
    for (let i = 0; i < 5; i++) s += `<ellipse cx="${232 + (i % 2) * 26}" cy="${148 - i * 12}" rx="13" ry="5" transform="rotate(${i % 2 ? -25 : 25} ${232 + (i % 2) * 26} ${148 - i * 12})" fill="url(#xlb-hoja)"/>`;
    for (let i = 0; i < Math.round(v.b || 0); i++) s += `<circle cx="${226 + (i * 17) % 40}" cy="${64 + (i * 23) % 60}" r="2.4" fill="none" stroke="#ffffff" stroke-width="1.1"/>`;
    s += X.lampara(lx, 166, 1) + X.rot(170, 22, v.r || 'planta de agua', 'oscuro');
    return X.foto(s, 196, 'lab');
  };

  xpLec('icf-cn-organelos-3', [
    ['La receta de la fotosíntesis',
      xpMira('dibujo', 'La **fotosíntesis** es la reacción con la que la planta **fabrica su alimento** usando luz.', { dib: receta, v: { l: 0, c: 0, a: 0, g: 0, o: 0, t: '' }, alto: 222 }, [
        ['La hoja recibe luz, del sol o de una lámpara.', { l: 1 }],
        ['Toma del aire dióxido de carbono, CO₂.', { c: 1 }],
        ['Recibe agua, que sube desde la raíz por el tallo.', { a: 1 }],
        ['Con la energía de la luz une esos átomos y forma glucosa, un azúcar.', { g: 1, t: 'su energía queda guardada' }],
        ['Y libera oxígeno al aire.', { o: 1, t: 'CO₂ + agua + luz → glucosa + oxígeno' }],
      ], 'CO₂ y agua, con la energía de la luz, dan glucosa y oxígeno.'),
      xpHaz('fichas', 'Pon lo que **entra** y lo que **sale**.', { slots: fila('entra gas', 'sale gas'), fichas: ['CO₂', 'oxígeno', 'helio'], meta: ['CO₂', 'oxígeno'], alto: 96, pista: 'Es al revés de lo que haces al respirar.' }, 'Entra dióxido de carbono y sale oxígeno.')],
    ['El cloroplasto y la clorofila',
      xpMira('dibujo', 'La fotosíntesis ocurre en los **cloroplastos**, gracias a un pigmento verde: la **clorofila**.', { dib: cp, v: { p: 0, luz: 0, cl: 0, g: 0, t: '' }, alto: 212 }, [
        ['Un cloroplasto es un organelo con membranas apiladas por dentro.', { p: 1 }],
        ['En esas pilas está la clorofila, un pigmento: una sustancia que da color.', { cl: 1, t: 'pigmento verde' }],
        ['La clorofila capta la energía de la luz, sobre todo roja y azul.', { luz: 1 }],
        ['La luz verde la refleja más, y por eso vemos verdes las hojas.', { t: 'refleja el verde' }],
        ['Con esa energía el cloroplasto fabrica el azúcar.', { g: 1, t: 'aquí se hace el azúcar' }],
      ], 'La clorofila del cloroplasto capta la luz y con esa energía se fabrica azúcar.'),
      xpHaz('hoja', 'Toca las frases **ciertas**.', { modo: 'toca', meta: [1, 3], paras: [['La clorofila está en el núcleo'], ['La clorofila capta la luz'], ['Los animales tienen cloroplastos'], ['El cloroplasto fabrica azúcar']], pista: 'Recuerda dónde está el pigmento verde y quién lo tiene.' }, 'La clorofila está en el cloroplasto, capta luz y allí se fabrica azúcar.')],
    ['La luz marca el ritmo',
      xpMira('dibujo', 'Mientras más **luz** recibe una planta, más rápido hace fotosíntesis, **hasta cierto punto**.', { dib: luzPlanta, v: { d: 1, b: 1, r: '' }, alto: 196 }, [
        ['Una planta de agua suelta burbujas de oxígeno: se pueden contar.', { d: 1, b: 2 }],
        ['Con la lámpara lejos llega poca luz y salen pocas burbujas.', { d: 1, b: 3, r: 'lejos: pocas' }],
        ['Al acercarla llega más luz y salen más burbujas.', { d: 0.4, b: 8, r: 'más cerca: más' }],
        ['Muy cerca ya no sube mucho: otra cosa, como el CO₂, empieza a faltar.', { d: 0, b: 9, r: 'hasta un tope' }],
        ['Para saber si fue la luz, solo se cambia la distancia y se deja igual lo demás.', { d: 0, b: 9, r: 'control: lo demás igual' }],
      ], 'Más luz, más fotosíntesis, hasta que otro factor la limita.'),
      xpHaz('fichas', 'Con la misma planta, pon las burbujas de cada montaje.', { slots: fila('lámpara cerca', 'lámpara lejos'), fichas: ['40', '8', '0'], meta: ['40', '8'], alto: 96, pista: 'Con la lámpara encendida siempre llega algo de luz.' }, 'Cerca salen más: 40; lejos, menos: 8.')],
    ['De día y de noche',
      xpMira('dibujo', 'La planta **respira siempre** y hace **fotosíntesis solo con luz**.', { dib: pasos([
        [90, 34, 150, 'de día con sol', 'fg', 1], [250, 34, 150, 'de noche', 'fc', 3], [90, 90, 150, 'fotosíntesis', 'fo', 2, 'y respiración'], [250, 90, 150, 'respiración', 'ff', 4, 'sin fotosíntesis'],
        [90, 148, 150, 'sale oxígeno', 'fa', 5, 'en total'], [250, 148, 150, 'sale CO₂', 'fa', 6, 'en total']]), v: { k: 0, t: '', ty: 192 }, alto: 204 }, [
        ['De día, con buena luz, ocurren los dos procesos al tiempo.', { k: 2 }],
        ['De noche no hay luz: la fotosíntesis se detiene.', { k: 3 }],
        ['La respiración continúa, porque las células siguen gastando energía.', { k: 4 }],
        ['Con mucho sol la fotosíntesis va más rápido: en total sale oxígeno.', { k: 5 }],
        ['A oscuras solo respira: toma oxígeno y suelta CO₂.', { k: 6 }],
      ], 'Respiración: todo el día. Fotosíntesis: solo con luz.'),
      xpHaz('hoja', 'Pon al margen qué ocurre en la mata.', { modo: 'margen', rotulos: ['solo respiración', 'los dos procesos'], meta: [1, 0], paras: [['A mediodía, al sol'], ['A las dos de la madrugada']], pista: 'Uno de los dos procesos necesita luz.' }, 'Con sol ocurren los dos; a oscuras, solo respira.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una pecera con plantas, al sol hay burbujas y a oscuras no. Pon qué gas forma las burbujas y qué las hace posibles.', { slots: fila('gas', 'necesita'), fichas: ['oxígeno', 'luz', 'CO₂', 'sal'], meta: ['oxígeno', 'luz'], alto: 96, pista: 'Piensa en el producto gaseoso de la fotosíntesis.' }, 'Las burbujas son oxígeno de la fotosíntesis, que necesita luz.')],
  ], 'La fotosíntesis usa luz, agua y CO₂ para fabricar azúcar y liberar oxígeno.');

  xpAmplia('icf-cn-organelos-3', {
    conecta: 'icf-cn-organelos-2',
    desde: [
      ['Desde cero: lo que entra a la planta',
        xpMira('dibujo', 'Una planta toma cosas por **dos puertas**: las **hojas** y las **raíces**.', { dib: receta, v: { l: 0, c: 0, a: 0, g: 0, o: 0, t: '' }, alto: 222 }, [
          ['En la respiración viste células que gastan azúcar. Ahora veremos quién lo fabrica.', {}],
          ['Las raíces absorben agua del suelo, con sales minerales disueltas.', { a: 1, t: 'raíz: agua y sales' }],
          ['En las hojas hay poros diminutos llamados estomas.', { c: 1, t: 'estomas: poros' }],
          ['Por los estomas entra el CO₂ del aire.', { c: 1, t: 'CO₂ entra por la hoja' }],
          ['Y la hoja, plana y delgada, recibe mucha luz.', { l: 1, t: 'la hoja capta la luz' }],
        ], 'Raíz: agua y sales. Hoja: CO₂ por los estomas, y luz.'),
        xpHaz('fichas', 'Pon por dónde entra cada cosa.', { slots: fila('el agua', 'el CO₂'), fichas: ['raíz', 'hoja', 'flor'], meta: ['raíz', 'hoja'], alto: 96, pista: 'Una está en el suelo y la otra en el aire.' }, 'El agua entra por la raíz y el CO₂ por la hoja.')],
    ],
    despues: [
      ['Más difícil: un ciclo con la respiración',
        xpMira('dibujo', 'Fotosíntesis y respiración forman un **ciclo**: lo que sale de una entra en la otra.', { dib: pasos([
          [170, 26, 170, 'fotosíntesis', 'fo', 1, 'en el cloroplasto'], [170, 154, 170, 'respiración', 'ff', 3, 'en la mitocondria'], [48, 90, 92, 'azúcar', 'fg', 2, 'y oxígeno'], [292, 90, 92, 'CO₂', 'fa', 4, 'y agua']],
        [[86, 30, 56, 66, 'lg gr', 2], [56, 114, 86, 148, 'lg gr', 3], [254, 148, 284, 114, 'la gr', 4], [284, 66, 254, 30, 'la gr', 5]]), v: { k: 0, t: '', ty: 194 }, alto: 206 }, [
          ['La fotosíntesis ocurre en el cloroplasto.', { k: 1 }],
          ['Sus productos son glucosa y oxígeno.', { k: 2 }],
          ['La respiración los gasta en la mitocondria.', { k: 3 }],
          ['De ella salen dióxido de carbono y agua.', { k: 4 }],
          ['La planta puede usarlos otra vez en la fotosíntesis. La luz pone la energía.', { k: 5, t: 'la luz mantiene el ciclo' }],
        ], 'Los productos de un proceso son los ingredientes del otro; la energía entra como luz.'),
        xpHaz('fichas', 'Pon lo que fabrica cada organelo para el otro.', { slots: fila('cloroplasto', 'mitocondria'), fichas: ['oxígeno', 'CO₂', 'luz'], meta: ['oxígeno', 'CO₂'], alto: 96, pista: 'El gas que respiras sale de uno; el que exhalas, del otro.' }, 'El cloroplasto entrega oxígeno y la mitocondria CO₂.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen cambian **una condición** en un experimento y preguntan qué explica el resultado.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['Dos plantas iguales: una al sol y otra en un armario. Solo la primera creció. Lo mejor es decir que:'], ['la oscura no recibió agua'], ['sin luz no hay fotosíntesis'], ['la oscura no respira'], ['el sol le da tierra']] }, [
        ['Lo único distinto entre las dos fue la luz.', { luz: [0] }],
        ['El agua no se cambió: la A inventa una diferencia.', { luz: [1], nota: { 1: 'no cambió' } }],
        ['La C es falsa: respira siempre. La D no tiene sentido.', { luz: [3, 4], nota: { 3: 'falsa', 4: 'no' } }],
        ['Sin luz no fabrica alimento y crece menos. La B es correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Mira qué variable cambió: la explicación tiene que salir de ella.'),
      xpHaz('hoja', 'A dos peceras con plantas se les pone luz. Solo a una se le quita el CO₂ del agua. Esa suelta menos burbujas porque:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['el CO₂ le daba calor'], ['la luz se apagó'], ['falta un ingrediente de la fotosíntesis'], ['el agua se volvió sal']], pista: 'Piensa en el papel del gas que se quitó en la receta.' }, 'Sin CO₂ falta un ingrediente y la fotosíntesis va más lento.')],
    cierre: 'La planta toma agua y CO₂, usa luz en sus cloroplastos y entrega azúcar y oxígeno.',
  });

  // ================================================================================================== 4 · alimento y enzimas
  // Tres grupos de alimentos que van apareciendo.
  const GRUPOS = pasos([[62, 34, 108, 'carbohidratos', 'fg', 1], [62, 76, 108, 'arroz, yuca', 'fc', 1], [62, 118, 108, 'energía rápida', 'fc', 2],
    [170, 34, 100, 'grasas', 'fa', 3], [170, 76, 100, 'aceite, maní', 'fc', 3], [170, 118, 100, 'reserva', 'fc', 4],
    [278, 34, 108, 'proteínas', 'ff', 5], [278, 76, 108, 'fríjol, carne', 'fc', 5], [278, 118, 108, 'construyen', 'fc', 6]]);
  // Una enzima con su hueco: v.a acerca la molécula, v.b la corta, v.m acerca una que no encaja.
  const enzima = (v, K) => {
    const a = v.a || 0, b = v.b || 0, m = v.m || 0;
    let h = via('M40 62 H128 L128 82 L104 100 L128 118 L128 146 H40 Q24 146 24 130 V78 Q24 62 40 62 Z', 'xf fv') + K.t(70, 108, 'enzima', 's');
    const x = 232 - 124 * a;
    h += K.f(1 - m, `<g transform="translate(${OGX.n(b * 54)} ${OGX.n(-b * 26)})">${via(`M${x} 100 L${x + 24} 82 L${x + 24} 100 Z`, 'xf fg')}</g><g transform="translate(${OGX.n(b * 54)} ${OGX.n(b * 26)})">${via(`M${x} 100 L${x + 24} 100 L${x + 24} 118 Z`, 'xf fg')}</g>`);
    h += K.f(m, K.r(236 - 84 * m, 82, 36, 36, 'ff', 4) + K.f(2 * m - 1, K.t(188, 142, 'no encaja', 's tf')));
    return h + (v.t ? K.t(170, 178, v.t, 's ta') : '') + K.f(1 - b - m, K.t(240, 146, 'su molécula', 's tg'));
  };
  // Cuánto trabaja una enzima del cuerpo según la temperatura.
  const PTS = [[0, 5], [10, 15], [20, 35], [30, 75], [37, 100], [45, 55], [55, 8], [70, 0]];
  const curva = (v, K) => {
    const g = VV.ejes(52, 150, 250, 116, { xmax: 70, ymax: 100, xp: 10, yp: 25, xl: '°C', yl: 'actividad' });
    const k = Math.max(0, Math.min(PTS.length, Math.round(v.k || 0)));
    return g.h + VV.curva(PTS.slice(0, k).map(([t, a]) => [g.px(t), g.py(a)])) + PTS.slice(0, k).map(([t, a]) => K.c(g.px(t), g.py(a), 3.5, 'fA')).join('') +
      K.f(v.o, K.l(g.px(37), g.py(100), g.px(37), 150, 'lo d')) + (v.t ? K.t(214, 22, v.t, 's ta') : '');
  };
  // El mismo almidón en dos tubos de saliva: uno con saliva fresca y otro con saliva hervida.
  const saliva = (v, K) => {
    const c = v.c || 0;
    const s = X.tubo(104, 154, 100, 0.5, c > 0.5 ? 'te' : 'morado') + X.tubo(236, 154, 100, 0.5, 'morado') + X.termometro(40, 154, 100, 0.37, '37 °C') +
      X.rot(104, 176, 'saliva fresca') + X.rot(236, 176, 'saliva hervida') + (v.r ? X.rot(170, 26, v.r, 'oscuro') : '');
    return X.foto(s, 196, 'lab');
  };

  xpLec('icf-cn-organelos-4', [
    ['Tres grupos de alimentos',
      xpMira('dibujo', 'La comida trae tres grandes clases de moléculas: **carbohidratos**, **grasas** y **proteínas**.', { dib: GRUPOS, v: { k: 0, t: '', ty: 176 }, alto: 150 }, [
        ['Los carbohidratos son azúcares y almidones, como el arroz o la yuca.', { k: 1 }],
        ['Son la fuente de energía que el cuerpo usa más rápido.', { k: 2 }],
        ['Las grasas están en el aceite, el maní o el aguacate.', { k: 3 }],
        ['Guardan mucha energía de reserva. Sustancias parecidas forman las membranas.', { k: 4 }],
        ['Las proteínas vienen en el fríjol, la carne, el huevo o la leche.', { k: 5 }],
        ['Sirven sobre todo para construir y reparar el cuerpo.', { k: 6 }],
      ], 'Carbohidratos: energía rápida. Grasas: reserva. Proteínas: construir y reparar.'),
      xpHaz('hoja', 'Pon al margen el grupo que más aporta cada alimento.', { modo: 'margen', rotulos: ['carbohidratos', 'grasas', 'proteínas'], meta: [2, 0, 1], paras: [['Pescado'], ['Plátano maduro'], ['Mantequilla']], pista: 'Piensa cuál es dulce o harinoso, cuál es grasoso y cuál construye el cuerpo.' }, 'Pescado: proteínas. Plátano: carbohidratos. Mantequilla: grasas.')],
    ['Cortar para absorber',
      xpMira('dibujo', 'Las moléculas grandes **no pasan** a la sangre: la **digestión** las corta en pedazos pequeños.', { dib: pasos([
        [60, 34, 100, 'boca', 'fa', 1], [170, 34, 100, 'estómago', 'fa', 2], [280, 34, 100, 'intestino', 'fa', 3, 'delgado'], [280, 112, 100, 'sangre', 'ff', 4], [150, 112, 120, 'células', 'fo', 5]],
      [[112, 34, 118, 34, 'la gr', 2], [222, 34, 228, 34, 'la gr', 3], [280, 60, 280, 94, 'lf gr', 4], [228, 112, 212, 112, 'lf gr', 5]]), v: { k: 0, t: '', ty: 170 }, alto: 182 }, [
        ['La digestión empieza en la boca: se mastica y la saliva empieza a cortar el almidón.', { k: 1 }],
        ['En el estómago, que es ácido, empiezan a cortarse las proteínas.', { k: 2 }],
        ['En el intestino delgado se termina de cortar casi todo, incluidas las grasas.', { k: 3 }],
        ['Los pedazos pequeños atraviesan la pared del intestino y terminan en la sangre.', { k: 4 }],
        ['Cada célula los recibe para sacar energía o armar sus propias moléculas.', { k: 5 }],
      ], 'Digerir es cortar moléculas grandes en piezas que puedan pasar a la sangre.'),
      xpHaz('fichas', 'Pon dónde empieza a cortarse cada cosa.', { slots: fila('el almidón', 'la proteína'), fichas: ['boca', 'estómago', 'pulmón'], meta: ['boca', 'estómago'], alto: 96, pista: 'Uno empieza donde masticas y el otro donde hay ácido.' }, 'El almidón empieza en la boca y la proteína en el estómago.')],
    ['Las enzimas y su forma',
      xpMira('dibujo', 'Las **enzimas** son los obreros de ese trabajo: **aceleran** reacciones. Cada una tiene **forma propia**.', { dib: enzima, v: { a: 0, b: 0, m: 0, t: '' }, alto: 190 }, [
        ['Casi todas las enzimas son proteínas, con un hueco de forma precisa.', { t: 'sitio activo: el hueco' }],
        ['Su molécula encaja en el hueco, como una llave en su cerradura.', { a: 1, t: 'encaja' }],
        ['Allí la reacción ocurre muchísimo más rápido: la molécula se corta.', { a: 1, b: 1, t: 'se corta' }],
        ['Los pedazos salen y la enzima queda igual, lista para otra.', { a: 0, b: 1, t: 'no se gasta' }],
        ['Una molécula con otra forma no encaja: esa enzima no la corta.', { b: 0, m: 1, t: 'cada una, la suya' }],
      ], 'Una enzima acelera una reacción, encaja con su molécula y no se gasta.'),
      xpHaz('hoja', 'Toca las frases **ciertas** sobre una enzima.', { modo: 'toca', meta: [0, 2], paras: [['Acelera una reacción'], ['Se gasta toda al primer uso'], ['Encaja con ciertas moléculas'], ['Sirve igual para cualquier cosa']], pista: 'Recuerda la llave y la cerradura.' }, 'Acelera y encaja con su molécula; no se gasta ni sirve para todo.')],
    ['El calor y la acidez',
      xpMira('dibujo', 'La forma de una enzima es delicada: la **temperatura** cambia cuánto trabaja.', { dib: curva, v: { k: 0, o: 0, t: '' }, alto: 192 }, [
        ['En frío las moléculas se mueven poco y la enzima trabaja despacio.', { k: 2, t: 'frío: lenta' }],
        ['Al calentar, chocan más y la actividad sube.', { k: 4, t: 'sube' }],
        ['Cerca de 37 grados, la de tu cuerpo trabaja mejor: es su temperatura óptima.', { k: 5, o: 1, t: 'óptima: 37 °C' }],
        ['Mucho más caliente, la proteína pierde su forma: se desnaturaliza.', { k: 7, o: 1, t: 'pierde la forma' }],
        ['Sin forma ya no encaja nada y la actividad cae a cero.', { k: 8, o: 1, t: 'no trabaja' }],
      ], 'Frío: lenta. Temperatura óptima: máxima. Calor fuerte: pierde la forma.'),
      xpHaz('fichas', 'Una enzima del cuerpo en tres baños. Pon cómo trabaja.', { slots: fila('a 4 °C', 'a 37 °C', 'a 90 °C'), fichas: ['lenta', 'muy bien', 'dañada', 'crece'], meta: ['lenta', 'muy bien', 'dañada'], alto: 96, pista: 'Mira la gráfica: dos extremos y una temperatura ideal.' }, 'Lenta en frío, muy bien a 37 °C y dañada al calor fuerte.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ablandador de carne trae una enzima. Pon qué molécula corta y qué le pasa si se hierve antes.', { slots: fila('corta', 'si se hierve'), fichas: ['proteínas', 'no funciona', 'almidón', 'mejora'], meta: ['proteínas', 'no funciona'], alto: 96, pista: 'La carne es sobre todo de un grupo; el calor fuerte daña la forma.' }, 'Corta proteínas y, hervida, pierde su forma.')],
  ], 'La comida se corta en piezas con enzimas que encajan y que el calor fuerte puede dañar.');

  xpAmplia('icf-cn-organelos-4', {
    conecta: 'icf-cn-organelos-2',
    desde: [
      ['Desde cero: moléculas hechas de piezas',
        xpMira('dibujo', 'Muchas moléculas de la comida son **cadenas** de piezas pequeñas, como un collar.', { dib: pasos([
          [60, 36, 92, 'glucosa', 'fg', 1], [170, 36, 92, 'glucosa', 'fg', 1], [280, 36, 92, 'glucosa', 'fg', 1], [60, 114, 92, 'amino-', 'ff', 3, 'ácido 1'], [170, 114, 92, 'amino-', 'ff', 3, 'ácido 2'], [280, 114, 92, 'amino-', 'ff', 3, 'ácido 3']],
        [[108, 36, 122, 36, 'lg gr', 2], [218, 36, 232, 36, 'lg gr', 2], [108, 114, 122, 114, 'lf gr', 4], [218, 114, 232, 114, 'lf gr', 4]]), v: { k: 0, t: '', ty: 168 }, alto: 180 }, [
          ['Ya viste que las células gastan glucosa. Ahora veamos de dónde la sacan.', { k: 0 }],
          ['El almidón de la comida está hecho de muchas glucosas.', { k: 1 }],
          ['Van unidas en cadenas muy largas: aquí se dibujan solo tres.', { k: 2, t: 'almidón' }],
          ['Las proteínas son cadenas de otras piezas: los aminoácidos.', { k: 3 }],
          ['Hay unos veinte aminoácidos comunes, y su orden decide qué proteína es.', { k: 4, t: 'proteína' }],
        ], 'El almidón es una cadena de glucosas; una proteína, de aminoácidos.'),
        xpHaz('fichas', 'Pon de qué piezas está hecha cada cadena.', { slots: fila('almidón', 'proteína'), fichas: ['glucosas', 'aminoácidos', 'células'], meta: ['glucosas', 'aminoácidos'], alto: 96, pista: 'Una es de un azúcar y la otra de piezas con «amino».' }, 'Almidón: glucosas. Proteína: aminoácidos.')],
    ],
    despues: [
      ['Más difícil: leer un experimento',
        xpMira('dibujo', 'Con **yodo** el almidón se pone azul oscuro. Si el almidón ya se cortó, ese color **no aparece**.', { dib: saliva, v: { c: 0, r: '' }, alto: 196 }, [
          ['Dos tubos con almidón y saliva a 37 grados. Al probarlos con yodo, ambos se ven oscuros.', { c: 0, r: 'al empezar' }],
          ['En la saliva fresca hay amilasa activa.', { c: 0, r: 'amilasa' }],
          ['Minutos después, la prueba de ese tubo sale clara: el almidón fue cortado.', { c: 1, r: 'sale claro' }],
          ['En el tubo con saliva hervida la prueba sigue oscura: su amilasa se dañó.', { c: 1, r: 'sigue oscuro' }],
          ['Como solo cambió el hervido, el calor es la causa de la diferencia.', { c: 1, r: 'una sola variable' }],
        ], 'Para atribuir el resultado a una causa, los tubos deben diferir solo en ella.'),
        xpHaz('fichas', 'Pon el color final de cada tubo.', { slots: fila('con enzima', 'sin enzima'), fichas: ['claro', 'oscuro', 'verde'], meta: ['claro', 'oscuro'], alto: 96, pista: 'El color oscuro indica que todavía hay almidón.' }, 'Con enzima se aclara; sin ella sigue oscuro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen muestran resultados de una enzima y preguntan **qué se puede concluir**.', { letras: ['caso', 'A', 'B', 'C', 'D'], paras: [['Una enzima cortó mucho a pH 2 y casi nada a pH 8. Se puede concluir que:'], ['trabaja mejor en medio ácido'], ['trabaja mejor en medio básico'], ['el pH no le importa'], ['es un carbohidrato']] }, [
        ['El pH dice qué tan ácido es un medio: bajo es ácido.', { luz: [0] }],
        ['La B invierte los datos: a pH 8 casi no cortó.', { luz: [2], nota: { 2: 'al revés' } }],
        ['La C contradice los resultados y la D no se midió.', { luz: [3, 4], nota: { 3: 'sí cambió', 4: 'no se midió' } }],
        ['Cortó mucho a pH 2: prefiere el medio ácido. La A es correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Escoge solo lo que los datos muestran, sin añadir nada que no se midió.'),
      xpHaz('hoja', 'Una enzima cortó 2, 9 y 3 gramos a 15, 35 y 55 °C. Lo mejor es concluir que:', { modo: 'toca', letras: ABCD, meta: [3], paras: [['el calor siempre ayuda'], ['a 15 °C está destruida'], ['trabaja igual a todo'], ['de las tres, a 35 °C trabajó más']], pista: 'Compara las tres cantidades sin ir más allá de lo medido.' }, 'Con los tres datos, el máximo fue a 35 °C.')],
    cierre: 'Comer es recibir moléculas grandes; las enzimas las cortan y la célula usa las piezas.',
  });
}
