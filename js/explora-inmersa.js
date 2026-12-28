// Explora · inmersa (spec 2026-12-27-icfes-inmersivo). Va después de explora-simula.js y de tres.js. Un laboratorio dentro de
// la explicación: una escena en 3D grande que se gira y se manipula, una gráfica en 2D enlazada (lo que pasa en la escena se
// dibuja al mismo tiempo, y su punto también se arrastra) y mandos con su número. Antes de mover, el estudiante predice.
//
// Un mundo son datos y dos funciones de dibujo:
//   INM.mundos['nombre'] = {
//     titulo, v: { k: valor }, mandos: { k: { n: 'Rapidez', u: 'm/s', min, max, paso, c: 'a', dec? } },
//     calc(v) → r            (puro: la ciencia; aquí no se dibuja nada)
//     lee(v, r), dice(v, r)  (la cuenta en TeX y la frase con que la escena responde)
//     datos(v, r, t) → [{ n, x, c }]   (números grandes sobre la escena)
//     camara: { en, mira }, dura?: s | (v, r) → s   (dura: el experimento corre al soltar un mando y termina en ese tiempo)
//     monta(T, K, L) → c     (las piezas), cambia(c, v, r, L) (un mando se movió), cuadro(c, v, r, t, dt, L) (cada cuadro)
//     grafs(v, r) → [{ x: { n, de, a }, y: { n, de, a }, curvas: [{ p: [[x, y]], c, cls?: 'fan'|'area', n? }],
//                      punto?(v, r, t) → [x, y, c] | [[x, y, c]…], marcas?: [{ x?, y?, t }],
//                      viva?(v, r, t) → [{ p, c }]   (una curva que cambia en cada cuadro)
//                      asas?: [{ k, en: [x, y], c, de(x, y) → valor }] }]
//   }
//   inmHaz('nombre', texto, { v, mueve: ['k'], predice: { q, ops, bien, porque }, hasta(r, v) → bool, sol: { k } }, idea)
// Sin WebGL o con «reducir movimiento» quedan la gráfica, los mandos y la meta: la lección se aprende igual.
const INM = { mundos: {} };

(() => {
  const n1 = x => String(Math.round(x * 10) / 10), W = 340, H = 168, MX = 38, MY = 26, TOP = 20, DER = 14;
  INM.num = (x, d = 1) => (+x.toFixed(d) === 0 ? '0' : String(+x.toFixed(d))).replace('-', '−').replace(/\B(?=(\d{3})+(?=$|\.))/g, m => (Math.abs(x) >= 10000 ? ' ' : m));
  INM.mapa = g => {
    const ax = (W - MX - DER) / (g.x.a - g.x.de), ay = (H - MY - TOP) / (g.y.a - g.y.de);
    return { X: x => MX + (x - g.x.de) * ax, Y: y => H - MY - (y - g.y.de) * ay, x: X => (X - MX) / ax + g.x.de, y: Y => (H - MY - Y) / ay + g.y.de };
  };
  // Paso «redondo» para las marcas de un eje: de 3 a 6 marcas.
  INM.paso = (de, a) => { const b = (a - de) / 5, p = 10 ** Math.floor(Math.log10(b)); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= b * 0.999); };
  const linea = (m, pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(m.X(x))} ${n1(m.Y(y))}`).join('');

  // La parte quieta de una gráfica: ejes, marcas, curvas y asas.
  INM.graf = (g, k = 0) => {
    const m = INM.mapa(g); let s = '';
    const px = g.x.paso || INM.paso(g.x.de, g.x.a), py = g.y.paso || INM.paso(g.y.de, g.y.a), eps = 1e-6;
    for (let x = Math.ceil(g.x.de / px - eps) * px; x <= g.x.a + eps; x += px) s += `<path class="inm-rej" d="M${n1(m.X(x))} ${TOP}V${H - MY}"/><text class="inm-t" x="${n1(m.X(x))}" y="${H - MY + 13}" text-anchor="middle">${INM.num(x, 2)}</text>`;
    for (let y = Math.ceil(g.y.de / py - eps) * py; y <= g.y.a + eps; y += py) s += `<path class="inm-rej" d="M${MX} ${n1(m.Y(y))}H${W - DER}"/><text class="inm-t" x="${MX - 5}" y="${n1(m.Y(y) + 3.5)}" text-anchor="end">${INM.num(y, 2)}</text>`;
    const y0 = g.y.de < 0 && g.y.a > 0 ? m.Y(0) : H - MY;
    s += `<path class="inm-eje" d="M${MX} ${TOP - 4}V${H - MY}M${MX} ${n1(y0)}H${W - DER + 4}"/><text class="inm-n" x="${MX - 4}" y="${TOP - 9}">${esc(g.y.n)}</text><text class="inm-n" x="${W - DER + 2}" y="${H - 2}" text-anchor="end">${esc(g.x.n)}</text>`;
    s += `<clipPath id="inm-c${k}"><rect x="${MX}" y="${TOP - 6}" width="${W - MX - DER + 5}" height="${H - MY - TOP + 7}"/></clipPath><g clip-path="url(#inm-c${k})">`;
    for (const c of g.curvas || []) {
      if (!c.p.length) continue;
      if (c.cls === 'area') s += `<path class="inm-area z-${c.c}" d="${linea(m, c.p)}L${n1(m.X(c.p.at(-1)[0]))} ${n1(m.Y(Math.max(0, g.y.de)))}L${n1(m.X(c.p[0][0]))} ${n1(m.Y(Math.max(0, g.y.de)))}Z"/>`;
      else s += `<path class="inm-cur z-${c.c}${c.cls ? ' ' + c.cls : ''}" d="${linea(m, c.p)}"/>`;
    }
    s += '</g>';
    for (const c of g.curvas || []) if (c.n) { const [x, y] = c.en || c.p.at(-1); s += `<text class="inm-r z-${c.c}" x="${n1(Math.min(W - DER, m.X(x)))}" y="${n1(Math.max(TOP + 4, m.Y(y) - 6))}" text-anchor="${c.lado || 'end'}">${esc(c.n)}</text>`; }
    const izq = q => m.X(q.x) > (MX + W - DER) / 2;
    for (const q of g.marcas || []) {
      if (q.y != null) s += `<path class="inm-meta" d="M${MX} ${n1(m.Y(q.y))}H${W - DER}"/><text class="inm-r" x="${W - DER}" y="${n1(m.Y(q.y) - 5)}" text-anchor="end">${esc(q.t || '')}</text>`;
      if (q.x != null) s += `<path class="inm-meta" d="M${n1(m.X(q.x))} ${TOP}V${H - MY}"/><text class="inm-r" x="${n1(m.X(q.x) + (izq(q) ? -4 : 4))}" y="${TOP + 7}"${izq(q) ? ' text-anchor="end"' : ''}>${esc(q.t || '')}</text>`;
    }
    return s;
  };
  INM.curva = (f, de, a, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = de + (a - de) * i / n; return [x, f(x)]; });

  // ---------------------------------------------------------------------------------------------------------- piezas 3D
  // Lo que TRES no trae: superficies que ondulan, piezas torneadas, nubes de partículas de colores, rastros y luces.
  INM.piezas = T => {
    const T3 = T.THREE, col = c => new T3.Color().setStyle(T.tinta(c));
    const K = {
      col,
      // Perfil [r, y] que gira alrededor del eje: vasos, émbolos, bombillos.
      torno: (perfil, op = {}) => T.pon(new T3.Mesh(new T3.LatheGeometry(perfil.map(([r, y]) => new T3.Vector2(r, y)), op.seg || 56), T.mat(op.c || 'b', { doble: true, ...op })), op),
      varilla(a, b, r, op = {}) { const A = new T3.Vector3(...a), d = new T3.Vector3(...b).sub(A), m = new T3.Mesh(new T3.CylinderGeometry(r, r, d.length(), 14), T.mat(op.c || 'gris', op)); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize()); return T.pon(m, { ...op, en: undefined }); },
      // Rejilla nx × nz de alto cambiante: `pinta(f, color?)` con f(x, z) → y y color(x, y, z) → THREE.Color.
      superficie(op) {
        const [w, d] = op.t, [nx, nz] = op.n, g = new T3.PlaneGeometry(w, d, nx, nz); g.rotateX(-Math.PI / 2);
        const cs = new Float32Array(g.attributes.position.count * 3).fill(1); g.setAttribute('color', new T3.BufferAttribute(cs, 3));
        const mt = T.mat(op.c || 'blanco', { doble: true, propia: 0, ...op }); mt.vertexColors = !!op.colores;
        const m = T.pon(new T3.Mesh(g, mt), op), P = g.attributes.position;
        m.userData.pinta = (f, color) => { for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = f(x, z, i); P.setY(i, y); if (color) { const c = color(x, y, z, i); cs[i * 3] = c.r; cs[i * 3 + 1] = c.g; cs[i * 3 + 2] = c.b; } } P.needsUpdate = true; if (color) g.attributes.color.needsUpdate = true; g.computeVertexNormals(); };
        return m;
      },
      // Muchas esferas de una vez. pon(k, x, y, z, escala?) y color(k, c); al final, `lista()`.
      nube(n, op = {}) {
        const mt = T.mat('blanco', { propia: 0.12, rugoso: 0.3, ...op }); mt.color.set(0xffffff); mt.emissive.set(op.brillo ? T.tinta(op.c || 'b') : 0x000000);
        const g = new T3.InstancedMesh(op.caja ? new T3.BoxGeometry(...op.caja) : new T3.SphereGeometry(op.r || 0.1, 18, 12), mt, n), m4 = new T3.Matrix4(), q = new T3.Quaternion(), p = new T3.Vector3(), e = new T3.Vector3();
        T.pon(g, op); g.frustumCulled = false; const c0 = col(op.c || 'b'); for (let k = 0; k < n; k++) { g.setColorAt(k, c0); g.setMatrixAt(k, m4.makeScale(0, 0, 0)); }
        const colores = {}, N = { g, n, pon(k, x, y, z, s = 1) { g.setMatrixAt(k, m4.compose(p.set(x, y, z), q, e.setScalar(s))); }, color(k, c) { g.setColorAt(k, typeof c === 'string' ? (colores[c] ||= col(c)) : c); N.pinto = true; }, lista() { g.instanceMatrix.needsUpdate = true; if (N.pinto && g.instanceColor) g.instanceColor.needsUpdate = true; N.pinto = false; } };
        return N;
      },
      // Rastro: una hilera de cuentas; `pinta(puntos, hasta)`.
      rastro(n, op = {}) { const N = K.nube(n, { r: 0.07, sombra: false, ...op }); return { ...N, pinta(pts, hasta = pts.length) { for (let k = 0; k < n; k++) k < hasta && pts[k] ? N.pon(k, ...pts[k]) : N.pon(k, 0, -99, 0, 0); N.lista(); } }; },
      luz(c, en, k = 0, d = 12) { const l = new T3.PointLight(col(c), k, d, 1.6); l.position.set(...en); T.mundo.add(l); return l; },
      // Resplandor redondo que mira a la cámara (bombillo, chispa, llama).
      halo(c, t, en) {
        const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), gr = x.createRadialGradient(32, 32, 1, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
        const s = new T3.Sprite(new T3.SpriteMaterial({ map: new T3.CanvasTexture(cv), color: col(c), transparent: true, depthWrite: false, blending: T.claro() ? T3.NormalBlending : T3.AdditiveBlending })); s.scale.setScalar(t); s.position.set(...en); T.mundo.add(s); return s;
      },
      // Mesa: la losa donde se apoya todo.
      mesa(w = 11, d = 6.5, y = 0) { T.piso({ y: y - 0.3 }); return T.caja({ t: [w, 0.3, d], c: 'n', en: [0, y - 0.15, 0], redondo: 0.3, rugoso: 0.5, propia: 0.35 }); },
    };
    return K;
  };
  INM.azar = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };   // el mismo azar siempre
  INM.zig = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };                             // rebote entre 0 y 1

  // ------------------------------------------------------------------------------------------------------------- el paso
  function inmHaz(nombre, texto, o, idea) {
    const M = INM.mundos[nombre];
    if (!M) throw new Error(`inmHaz: no hay mundo «${nombre}»`);
    return { tipo: 'inmersa', mundo: nombre, texto, idea, v: { ...M.v, ...o.v }, mueve: o.mueve || Object.keys(M.mandos), sol: o.sol, predice: o.predice || null, solo: o.solo,
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)), cumple: v => !!o.hasta(M.calc(v), v) };
  }
  globalThis.inmHaz = inmHaz;
  // Mete laboratorios en una lección ya escrita: { 'Capítulo': [pasos] }, al final del capítulo (después de su explicación).
  globalThis.inmSuma = (id, porCap) => { INM.lecciones = INM.lecciones || {}; const l = Object.values(porCap).flat(); (INM.lecciones[id] ||= []).push(...l); xpSuma(id, porCap); if (!(XP_SUMA[id] -= l.length)) delete XP_SUMA[id]; };   // XP_SUMA cuenta la otra práctica añadida; los laboratorios, INM.lecciones

  XP.inmersa = { ...XP.simula, lee: (s, p) => (p.predice && s.pred == null ? '' : p.lee(s.v)), dice: (s, p) => (p.predice && s.pred == null ? 'Primero elige qué crees que va a pasar. Después lo compruebas.' : XP.simula.dice(s, p)) };

  XPD.inmersa = (stage, p, s, api) => {
    const M = INM.mundos[p.mundo], pre = p.predice, con3d = typeof TRES !== 'undefined' && TRES.puede();
    let v = { ...s.v }, r = M.calc(v), T = null, c = null, K = null, muerto = false, reloj = 0, antes = null, m3 = {}, usado = false, sucio = true;
    const GR = M.grafs(v, r).length, dura = () => (typeof M.dura === 'function' ? M.dura(v, r) : M.dura || 0);
    let FIN = dura();
    stage.innerHTML = `${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}">${tex(o)}</button>`).join('')}</div></div>` : ''}
      <div class="inm${con3d ? '' : ' sin3d'}">
        <div class="inm-izq">${con3d ? `<div class="inm-3d" style="--asp:${Math.max(1.1, M.aspecto || 1.3)}"><p class="mq-carga">Preparando la escena…</p></div>` : ''}
          <div class="inm-mandos">${p.mueve.map(k => { const q = M.mandos[k]; return `<label class="inm-mando z-${q.c || 'a'}"><span>${esc(q.n)}</span><b></b><input type="range" data-k="${k}" min="${q.min}" max="${q.max}" step="${q.paso}" aria-label="${esc(q.n)}"></label>`; }).join('')}</div></div>
        <div class="inm-lado"><div class="inm-datos"></div>
          ${Array.from({ length: GR }, (_, k) => `<svg class="inm-graf" data-g="${k}" viewBox="0 0 ${W} ${H}" role="group"><g class="inm-fijo"></g><g class="inm-vivo"></g><g class="inm-asas"></g></svg>`).join('')}
        </div></div>`;
    const raiz = stage.lastElementChild, svgs = [...raiz.querySelectorAll('.inm-graf')], datos = raiz.querySelector('.inm-datos'), caja3 = raiz.querySelector('.inm-3d');
    const L = { get v() { return v; }, get t() { return reloj; }, reinicia() { reloj = 0; }, solo: p.solo, mueve: p.mueve,
      // Una pieza de la escena que también es un mando: se arrastra en 3D y mueve el mismo valor.
      asa3(obj, k, op) { if (!p.mueve.includes(k)) return null; const q = M.mandos[k]; return m3[k] = T.arrastra(obj, { eje: 'y', de: q.min, a: q.max, paso: q.paso, valor: v[k], nombre: q.n, ...op, al: (x, d) => { if (d === 'dedo') pon(k, x, false); }, alSoltar: x => pon(k, x, true) }); } };
    let gs = [], mapas = [];

    function quietas() {
      gs = M.grafs(v, r); mapas = gs.map(INM.mapa);
      svgs.forEach((sv, i) => {
        sv.querySelector('.inm-fijo').innerHTML = INM.graf(gs[i], i);
        sv.setAttribute('aria-label', `Gráfica de ${gs[i].y.n} según ${gs[i].x.n}. ${M.dice(v, r)}`);
        const as = (gs[i].asas || []).filter(a => p.mueve.includes(a.k)), caja = sv.querySelector('.inm-asas');
        if (caja.childElementCount !== as.length) caja.innerHTML = as.map(a => `<g class="inm-asa z-${a.c || 'd'}" data-k="${a.k}" tabindex="0" role="slider" aria-label="${esc(M.mandos[a.k].n)}" aria-valuemin="${M.mandos[a.k].min}" aria-valuemax="${M.mandos[a.k].max}"><circle class="toque" r="22"/><circle class="aro" r="11"/><circle class="bola" r="6"/></g>`).join('');
        as.forEach((a, j) => { const g = caja.children[j]; g.setAttribute('transform', `translate(${n1(mapas[i].X(a.en[0]))} ${n1(mapas[i].Y(a.en[1]))})`); g.setAttribute('aria-valuenow', v[a.k]); });
      });
      for (const inp of raiz.querySelectorAll('.inm-mando input')) { const q = M.mandos[inp.dataset.k]; inp.value = v[inp.dataset.k]; inp.style.setProperty('--v', (v[inp.dataset.k] - q.min) / (q.max - q.min) * 100 + '%'); inp.parentNode.querySelector('b').textContent = `${INM.num(v[inp.dataset.k], 2)}${q.u ? ' ' + q.u : ''}`; }
      vivas();
    }
    let datosYa = '';
    function vivas() {
      gs.forEach((g, i) => {
        if (!g.punto) return;
        const q = g.punto(v, r, reloj), l = !q ? [] : Array.isArray(q[0]) ? q : [q];
        const cur = (g.viva?.(v, r, reloj) || []).map(u => `<path class="inm-cur z-${u.c}" d="${linea(mapas[i], u.p)}"/>`).join('');
        svgs[i].querySelector('.inm-vivo').innerHTML = cur + l.map(([x, y, cl]) => `<circle class="inm-pt z-${cl || 'd'}" cx="${n1(mapas[i].X(x))}" cy="${n1(mapas[i].Y(y))}" r="5"/>`).join('');
      });
      const h = (M.datos?.(v, r, reloj) || []).map(d => `<span class="z-${d.c || 'a'}"><small>${esc(d.n)}</small><b>${esc(d.x)}</b></span>`).join('');
      if (h !== datosYa) datos.innerHTML = datosYa = h;
    }
    function pon(k, x, fin) {
      const q = M.mandos[k], val = xpClamp(+(Math.round((x - q.min) / q.paso) * q.paso + q.min).toFixed(4), q.min, q.max), cambia = val !== v[k];
      usado = true;
      if (cambia) { v = { ...v, [k]: val }; r = M.calc(v); FIN = dura(); XS.tick((val - q.min) / (q.max - q.min) * 18 - 6); xpTick(); sucio = true; if (FIN) reloj = con3d && T ? 0 : FIN; for (const j in m3) if (m3[j].valor !== v[j]) m3[j].pon(v[j], 'fuera'); quietas(); }
      if (cambia || fin) { s = { ...s, v: { ...v } }; api.set(s, !fin); if (fin) { if (FIN && T) reloj = 0; pinta(); } }
    }
    function pinta() {
      if (!pre) return;
      const fin = XP.inmersa.ok(s, p);
      stage.querySelectorAll('.xs-op').forEach((b, k) => { b.classList.toggle('on', s.pred === k); b.disabled = s.pred != null; b.classList.toggle('bien', fin && k === pre.bien); b.classList.toggle('mal', fin && s.pred === k && k !== pre.bien); });
      stage.querySelector('.xs-pre').classList.toggle('dicha', s.pred != null);   // ya respondida, se recoge: el espacio es para la escena
      raiz.classList.toggle('xs-espera', s.pred == null); raiz.querySelector('.inm-lado').inert = raiz.querySelector('.inm-mandos').inert = s.pred == null;
      if (caja3) caja3.inert = s.pred == null;
    }
    // Mandos y asas de la gráfica.
    const mandos = raiz.querySelector('.inm-mandos');
    mandos.oninput = e => { if (e.target.dataset.k) pon(e.target.dataset.k, +e.target.value, false); };
    mandos.onchange = e => { if (e.target.dataset.k) pon(e.target.dataset.k, +e.target.value, true); };
    let dedo = null;
    svgs.forEach((sv, i) => {
      const lee = e => { const b = sv.getBoundingClientRect(); return [mapas[i].x((e.clientX - b.left) / b.width * W), mapas[i].y((e.clientY - b.top) / b.height * H)]; };
      const asa = k => gs[i].asas.find(a => a.k === k);
      sv.onpointerdown = e => { const g = e.target.closest('.inm-asa'); if (!g || dedo) return; dedo = { id: e.pointerId, k: g.dataset.k }; try { sv.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ } sv.classList.add('drag'); e.preventDefault(); };
      sv.onpointermove = e => { if (dedo?.id === e.pointerId) pon(dedo.k, asa(dedo.k).de(...lee(e), v), false); };
      sv.onpointerup = sv.onpointercancel = e => { if (dedo?.id !== e.pointerId) return; const k = dedo.k; dedo = null; sv.classList.remove('drag'); pon(k, v[k], true); };
      sv.onkeydown = e => { const g = e.target.closest('.inm-asa'), d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!g || !d) return; e.preventDefault(); e.stopPropagation(); pon(g.dataset.k, v[g.dataset.k] + d * M.mandos[g.dataset.k].paso, true); };
    });
    stage.onclick = e => { const b = e.target.closest('.xs-op'); if (!b || s.pred != null) return; s = { ...s, pred: +b.dataset.k }; xpTick(); XS.pop(); api.set(s); reloj = con3d ? 0 : quieto(); pinta(); raiz.querySelector('.inm-mando input')?.focus({ preventScroll: true }); };
    if (!con3d) reloj = quieto();
    quietas(); pinta();

    function quieto() { return FIN || 7.99; }   // sin 3D no hay reloj: se ve el final, o la ventana de 8 s completa
    function sin3() { T?.destruye(); T = null; caja3?.remove(); raiz.classList.add('sin3d'); reloj = quieto(); vivas(); }
    if (con3d) TRES.listo(9000).then(ok => {
      if (muerto) return;
      if (!ok) return sin3();
      try {
        caja3.textContent = '';
        T = TRES.monta(caja3, { titulo: M.titulo, camara: M.camara, fijo: true, fov: M.fov || 34, orbita: { thMax: 1.5, phMin: 0.35, phMax: 1.52, min: 5, max: 40, ...M.orbita } });
        let f0 = 0;
        // Al abrir, la cámara de la escena; si después cambia el tamaño, solo la distancia: el giro del estudiante se respeta.
        const encuadra = (w, h) => { if (!w || !h) return; const f = Math.max(1, (M.aspecto || 1.3) / (w / h)), a = M.camara.en, b = M.camara.mira; if (f0) { T.aleja(f / f0); f0 = f; return; } f0 = f; T.camara(a.map((x, i) => b[i] + (x - b[i]) * f), b, 0); };
        T.alMedir = encuadra; encuadra(caja3.clientWidth, caja3.clientHeight);
        K = INM.piezas(T); c = M.monta(T, K, L, v, r) || {};
        T.cada(t => {
          const dt = antes == null ? 0 : Math.min(0.05, t - antes); antes = t;
          if (!T) return; if (sucio) { sucio = false; M.cambia?.(c, v, r, L); }
          if (!pre || s.pred != null) reloj += dt;
          const tt = FIN ? Math.min(FIN, reloj) : reloj;
          try { M.cuadro?.(c, v, r, tt, dt, L); } catch (e) { console.warn('inmersa', p.mundo, e); return sin3(); }
          if (!FIN || reloj <= FIN + 0.1) vivas();
        });
      } catch (e) { console.warn('inmersa', p.mundo, e); sin3(); }
    });
    stage._inmersa = { pon, resuelve: () => { if (pre && s.pred == null) { s = { ...s, pred: pre.bien }; api.set(s); pinta(); } for (const k in p.sol) pon(k, p.sol[k], true); }, get T() { return T; } };   // para el robot
    return () => { muerto = true; T?.destruye(); T = null; };
  };
})();
