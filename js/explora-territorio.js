// Explora · territorio (spec 2026-12-06-sociales-mapas). Va después de explora.js. Un mapa real (SCM, js/games/sc-mapa-kit.js)
// que cambia por momentos: se encienden territorios, la cámara se acerca a una región, una ruta avanza, aparecen marcas con su
// fecha. Sirve para explicaciones que corren solas (como cualquier `muestra`) y, con `meta`, para un «Tu turno» en el que se
// toca el lugar pedido. Con «reducir movimiento» salta al cuadro final de cada momento.
//
// Para escribir una lección: terrHaz(o) arma el paso.
//   terrHaz({ cap?, texto, idea, base: 'colombia' | 'mundo', caja?, capas?: { relieve, rios, capitales, regiones, rotulos },
//             momentos: [momento] })                 → explicación que corre sola (tipo 'muestra', escena 'territorio')
//   terrHaz({ cap?, texto, idea, base, caja?, capas?, meta: [ids], pide?, notas?: { id: 'por qué no es ese' }, …momento })
//                                                    → «Tu turno»: tocar los territorios de `meta` (todos); lo de momento es el fondo
//   momento = { dice (≤ 115 letras), caja?: [x, y, w, h] | región | id | [ids]   (la cámara viaja allí),
//               enciende?: [ids], pinta?: { id: 'k1'…'k6' | 'q1'…'q5' }, apaga?: true (borra lo encendido y pintado antes),
//               ruta?: [lugar] | { por: [lugar], k?: 1|2|3 }   (se dibuja avanzando; las rutas anteriores se quedan),
//               marcas?: [{ en | lon, lat | x, y, t, fecha?, icono? }], nombres?: [ids] (rótulos que deben verse),
//               quita?: 'rutas' | 'marcas' | 'todo', capas?: { … } }
//   Cada momento suma a lo anterior: así la historia se arma sobre el mapa. lugar = id | capital | [x, y] | { lon, lat }.
//   Ejemplo: terrHaz({ texto: 'Bolívar cruzó los Andes en 1819.', idea: 'La campaña unió Venezuela y la Nueva Granada.',
//     base: 'colombia', momentos: [{ dice: 'Sale de los Llanos…', caja: 'Orinoquía', marcas: [{ en: 'CO-CAS', t: 'Pore', fecha: 'jun 1819' }] }, …] })
// Muestra completa: tests/sc-mapa-muestras.js (leccionTerritorio).

// El estado del mapa después de aplicar los momentos 0…n (puro: sirve para saltar al final).
function terrSuma(momentos, hasta = momentos.length - 1, ini = {}) {
  let e = { caja: ini.caja, clases: { ...(ini.clases || {}) }, rutas: [...(ini.rutas || [])], marcas: [...(ini.marcas || [])], nombres: [...(ini.nombres || [])], capas: { ...(ini.capas || {}) } };
  for (let i = 0; i <= hasta && i < momentos.length; i++) e = terrPaso(e, momentos[i]);
  return e;
}
function terrPaso(e, m) {
  e = { ...e, clases: { ...e.clases }, rutas: [...e.rutas], marcas: [...e.marcas], nombres: [...e.nombres], capas: { ...e.capas } };
  if (m.apaga || m.quita === 'todo') e.clases = {};
  if (m.quita === 'rutas' || m.quita === 'todo') e.rutas = [];
  if (m.quita === 'marcas' || m.quita === 'todo') e.marcas = [];
  if (m.caja != null) e.caja = m.caja;
  for (const id of m.enciende || []) e.clases[id] = 'on';
  Object.assign(e.clases, m.pinta || {});
  if (m.ruta) e.rutas.push(Array.isArray(m.ruta) ? { por: m.ruta } : m.ruta);
  e.marcas.push(...(m.marcas || []));
  for (const id of m.nombres || m.enciende || []) if (!e.nombres.includes(id)) e.nombres.push(id);
  Object.assign(e.capas, m.capas || {});
  return e;
}

XP.territorio = {
  ini: () => ({ sel: [] }),
  ok: (s, p) => Array.isArray(p.meta) && p.meta.length > 0 && p.meta.every(id => s.sel.includes(id)),
  sol: p => ({ sel: [...(p.meta || [])] }),
  lee: () => '',
  dice(s, p) {
    if (!p.meta) return '';
    const n = p.meta.filter(id => s.sel.includes(id)).length, N = p.meta.length;
    if (!n) return p.pide || (N > 1 ? `Toca en el mapa los ${N} lugares que se piden.` : 'Toca en el mapa el lugar que se pide.');
    return n < N ? `Llevas ${n} de ${N}.` : 'Ahí está: míralo en el mapa.';
  },
  // Por qué un territorio tocado no es el que se pide (nunca dice cuál es).
  falla: (p, id, nom) => p.notas?.[id] || `Ese es ${nom}. Vuelve a leer la pista y mira el mapa otra vez.`,
};

XPD.territorio = (stage, p, s, api) => {
  if (typeof SCM === 'undefined') { stage.innerHTML = ''; const f = () => {}; f.anima = (m, done) => { done(); return () => {}; }; f.salta = () => {}; return f; }
  const muestra = Array.isArray(p.momentos) && !p.meta;
  stage.innerHTML = '<div class="xp-terr"></div>';
  const box = stage.firstChild;
  const capas = { base: p.base || 'colombia', caja: p.caja, ...(p.capas || {}) };
  const fondo = muestra ? terrSuma([], -1, { caja: p.caja }) : terrPaso(terrSuma([], -1, { caja: p.caja }), { ...p, dice: '' });
  const m = SCM.monta(box, { ...capas, caja: fondo.caja ?? p.caja, aspecto: p.aspecto });
  let estado = fondo, parar = null;
  const aplica = (e, nuevas) => {
    m.pinta({ ...e.clases, ...(muestra ? {} : Object.fromEntries(s.sel.map(id => [id, 'on']))) });
    m.pon({ rutas: e.rutas, marcas: e.marcas, nombres: e.nombres, ...e.capas }, nuevas);
  };
  aplica(estado);

  if (muestra) {
    // Explicación: cada momento suma al mapa; la cámara viaja y luego aparece lo nuevo.
    let n = -1;
    const f = () => { parar?.(); m.destroy(); };
    f.anima = (mo, done) => {
      parar?.();
      n = p.momentos.indexOf(mo); if (n < 0) n = 0;
      const antes = estado, despues = terrPaso(antes, mo);
      const nuevas = { rutas: despues.rutas.map((_, i) => i).filter(i => i >= antes.rutas.length), marcas: despues.marcas.map((_, i) => i).filter(i => i >= antes.marcas.length) };
      estado = despues;
      let t = 0;
      const fin = () => { aplica(despues, nuevas); t = setTimeout(done, SCM.quieto() ? 0 : (nuevas.rutas.length ? 1300 : 500)); };
      if (mo.caja != null && JSON.stringify(mo.caja) !== JSON.stringify(antes.caja)) { aplica({ ...despues, rutas: antes.rutas, marcas: antes.marcas }); parar = m.camara(mo.caja, 1200, fin); } else fin();
      const p0 = parar;
      parar = () => { p0?.(); clearTimeout(t); };
      return parar;
    };
    f.salta = momentos => { parar?.(); estado = terrSuma(momentos, momentos.length - 1, { caja: p.caja }); m.camara(estado.caja ?? p.caja, 0); aplica(estado); };
    f.mover = () => {};
    return f;
  }

  // «Tu turno»: tocar los lugares pedidos. Lo que no va se marca un momento, se explica y no se suma.
  let malo = null, tm = 0;
  const oye = SCM.escucha(m, id => {
    if (XP.territorio.ok(s, p)) return;
    clearTimeout(tm);
    if (malo) { m.clase(malo, 'mal', false); malo = null; }
    if (p.meta.includes(id)) {
      if (s.sel.includes(id)) return;
      s = { sel: [...s.sel, id] }; m.clase(id, 'on'); xpTick(); XS.pop(); api.nota(''); api.set(s);
    } else {
      malo = id; m.clase(id, 'mal'); XS.nope(); api.nota(XP.territorio.falla(p, id, SCM.nombre(capas.base, id)));
      tm = setTimeout(() => { if (malo) m.clase(malo, 'mal', false); malo = null; }, 1600);
    }
  });
  s.sel.forEach(id => m.clase(id, 'on'));
  return () => { clearTimeout(tm); oye.quita(); m.destroy(); };
};

// El ayudante para las lecciones: explicación que corre sola o «Tu turno», según traiga `meta`.
function terrHaz(o) {
  const { texto, idea, cap, momentos, meta, base = 'colombia', caja, capas, aspecto, ...resto } = o;
  if (!meta) return { ...(cap != null ? { cap } : {}), tipo: 'muestra', escena: 'territorio', texto, idea, en: { base, caja, capas, aspecto }, momentos };
  return { ...(cap != null ? { cap } : {}), tipo: 'territorio', texto, idea, base, caja, capas, aspecto, meta, ...resto };
}
