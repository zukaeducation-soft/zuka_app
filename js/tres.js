// TRES: escenario 3D de la app (specs 2026-12-09-clase-3d-narrada y 2026-12-27-icfes-inmersivo; lo usan los pasos `maqueta` e
// `inmersa` de Explora). Usa three.js (js/vendor/three.min.js, global
// THREE), que se baja la primera vez que una escena lo pide. Tres partes:
//   TRES.monta(host, opts) → T: escenario con luces, sombras suaves, órbita con el dedo, etiquetas HTML con TeX, piezas en la
//     gama de la marca (T.caja, T.esfera, T.cilindro, T.tubo, T.flecha, T.linea, T.plano, T.ejes, T.curva, T.etiqueta…),
//     movimiento (T.anima, T.camara, T.cada) y manos (T.toca, T.arrastra: un mando con su deslizador accesible, T.dice).
//   TRES.lamina(T, svg) → convierte un dibujo de Explora (SVG) en piezas con volumen sobre una lámina, y lo sigue cuando cambia.
//   TRES.escenas['<mundo>'] → la maqueta de un mundo (archivos js/tres-<mundo>.js), con estados por lección y capítulo.
// Sin WebGL, con «reducir movimiento» o si three.js no carga, `TRES.puede()` es falso y la clase sigue en 2D.
const TRES = (() => {
  let carga = null, gl = null;
  const quieto = () => (typeof xpStill === 'function' ? xpStill() : false);
  const puede = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined' || quieto() || TRES.apagado) return false;
    if (gl == null) {
      try { const c = document.createElement('canvas'); gl = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); }
      catch (e) { gl = false; }
    }
    return gl;
  };
  function cargar() {
    if (typeof THREE !== 'undefined') return Promise.resolve(THREE);
    return carga ||= new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = 'js/vendor/three.min.js?v=187b'; s.async = true;
      s.onload = () => (typeof THREE !== 'undefined' ? res(THREE) : rej(new Error('three')));
      s.onerror = () => { carga = null; rej(new Error('three')); };
      document.head.appendChild(s);
    });
  }
  // Espera three.js como mucho `ms`; si tarda más, la clase sigue en 2D.
  const listo = (ms = 5000) => Promise.race([cargar().then(() => true), new Promise(r => setTimeout(() => r(false), ms))]).catch(() => false);

  // --- colores: la gama de la marca, leída de las variables del tema (así cambian con claro y oscuro) ---
  function tinta(nombre) {
    const css = getComputedStyle(document.documentElement), v = n => css.getPropertyValue(n).trim();
    const base = { a: v('--z-azul') || '#0066ff', b: v('--z-cian') || '#00c9ef', c: v('--z-turquesa') || '#00c990', d: v('--z-lima') || '#78e600',
      n: v('--z-profundo') || '#082344', ok: v('--ok') || '#22c55e', bad: v('--bad') || '#ef4444', oro: v('--gold') || '#f5b400',
      tinta: v('--ink') || '#eef4ff', gris: v('--mute') || '#8a94a8', fondo: v('--bg') || '#07080f', carta: v('--card') || '#111522', blanco: '#ffffff' };
    if (base[nombre]) return base[nombre];
    const m = /^([abcdn])([13])$/.exec(nombre || '');   // a1 claro, a3 oscuro
    if (m) { const c = new THREE.Color(base[m[1]]); return '#' + c.lerp(new THREE.Color(m[2] === '1' ? '#ffffff' : '#000000'), m[2] === '1' ? 0.38 : 0.35).getHexString(); }
    return nombre || base.a;
  }
  const claro = () => document.documentElement.dataset.theme === 'light';

  // Estudio de luz: un cuarto con paneles que brillan, convertido en reflejos para el vidrio y el metal (sin bajar imágenes).
  function estudio(renderer) {
    const T3 = THREE, cuarto = new T3.Scene(), caja = new T3.BoxGeometry(1, 1, 1), sueltos = [caja];
    const pon = (c, k, t, en, dentro) => { const m = new T3.MeshBasicMaterial({ color: new T3.Color(c).multiplyScalar(k), side: dentro ? T3.BackSide : T3.FrontSide }); sueltos.push(m); const o = new T3.Mesh(caja, m); o.scale.set(...t); o.position.set(...en); cuarto.add(o); };
    pon('#8fa3bd', 0.62, [20, 12, 20], [0, 3, 0], true);
    pon('#ffffff', 9, [7, 0.1, 5], [-2, 8.8, 1]);        // techo
    pon('#ffffff', 5, [0.1, 6, 4], [-9.8, 3.5, 3]);      // ventana de un lado
    pon('#bfe9ff', 3.2, [0.1, 5, 6], [9.8, 3, -2]);      // relleno frío
    pon('#ffffff', 2.6, [5, 3, 0.1], [3, 4, 9.8]);
    const g = new T3.PMREMGenerator(renderer), rt = g.fromScene(cuarto, 0.03);
    g.dispose(); sueltos.forEach(x => x.dispose());
    return rt;
  }

  // ---------------------------------------------------------------------------------------------------------- escenario
  function monta(host, o = {}) {
    const T3 = THREE;
    const raiz = document.createElement('div');
    raiz.className = 'tres';
    raiz.innerHTML = '<canvas class="tres-lienzo" tabindex="0" role="img"></canvas><div class="tres-etqs" aria-hidden="true"></div><div class="tres-dice" role="status" hidden></div><div class="tres-mandos"></div><div class="tres-teclas" aria-label="Piezas que se pueden tocar"></div>';
    host.appendChild(raiz);
    const lienzo = raiz.querySelector('canvas'), capa = raiz.querySelector('.tres-etqs'), cartel = raiz.querySelector('.tres-dice'), mandos = raiz.querySelector('.tres-mandos');
    lienzo.setAttribute('aria-label', o.titulo || 'Escena en 3D: arrastra para girarla');
    const renderer = new T3.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'low-power' });
    const tactil = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    renderer.setPixelRatio(Math.min(tactil ? 1.5 : 2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
    renderer.toneMapping = T3.NeutralToneMapping ?? T3.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
    const scene = new T3.Scene();
    let luzEstudio = null;
    try { luzEstudio = estudio(renderer); scene.environment = luzEstudio.texture; scene.environmentIntensity = 0.55; } catch (e) { /* sin reflejos */ }
    const camera = new T3.PerspectiveCamera(o.fov || 38, 1, 0.1, 400);
    const luces = new T3.Group(); scene.add(luces);
    const HEMI = luzEstudio ? 0.85 : 1.6, hemi = new T3.HemisphereLight(0xeef4ff, 0x40506a, HEMI); luces.add(hemi);
    const sol = new T3.DirectionalLight(0xffffff, 2.2); sol.position.set(-6, 10, 9); sol.castShadow = true;
    sol.shadow.mapSize.set(tactil ? 512 : 1024, tactil ? 512 : 1024); sol.shadow.radius = 5; sol.shadow.bias = -0.0005;
    Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 60 });
    luces.add(sol, sol.target);
    const relleno = new T3.DirectionalLight(0x9fd8ff, 0.45); relleno.position.set(8, 3, -4); luces.add(relleno);
    const mundo = new T3.Group(); scene.add(mundo);

    // Órbita: ángulos alrededor de `mira`. El dedo gira; la rueda o dos dedos acercan. Quieta, la escena «respira» un poco.
    const orb = { th: 0, ph: 1.2, r: 12, vth: 0, vph: 0, mira: new T3.Vector3(), min: 4, max: 40, phMin: 0.25, phMax: 1.5, thMax: Math.PI, base: 0 };
    function ponCamara(en, mira) {
      orb.mira.set(...mira);
      const d = new T3.Vector3(...en).sub(orb.mira);
      orb.r = d.length(); orb.ph = Math.acos(Math.max(-1, Math.min(1, d.y / orb.r))); orb.th = Math.atan2(d.x, d.z); orb.base = orb.th;
    }
    ponCamara(o.camara?.en || [0, 5, 12], o.camara?.mira || [0, 0, 0]);
    if (o.orbita) Object.assign(orb, o.orbita);
    const t0 = performance.now();
    // Encuadre solo: cada tanto se mira dónde cae lo visible en pantalla; si algo se sale por un lado, la cámara se aleja
    // poco a poco, y si sobra mucho espacio, vuelve. Así una maqueta ancha cabe en un celular de pie sin tocar su código.
    orb.ajuste = 1; let ajusteMeta = 1, encuadreT = 0;
    const caja3 = new T3.Box3(), esq = new T3.Vector3();
    function encuadre(t) {
      if (o.fijo || t - encuadreT < 250) return;
      encuadreT = t;
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      mundo.updateMatrixWorld(true);
      const cv = vistaAct !== '3d' ? cajaVisible() : null;   // en plano: lo mismo que eligió la vista
      if (cv) for (let i = 0; i < 8; i++) {
        esq.set(i & 1 ? cv.max.x : cv.min.x, i & 2 ? cv.max.y : cv.min.y, i & 4 ? cv.max.z : cv.min.z).project(camera);
        x0 = Math.min(x0, esq.x); x1 = Math.max(x1, esq.x); y0 = Math.min(y0, esq.y); y1 = Math.max(y1, esq.y);
      }
      if (!cv) mundo.traverseVisible(m => {
        if (!m.isMesh || m.userData.sinEncuadre || !m.geometry) return;
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        caja3.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
        // una losa plana y ancha (la mesa o el tablero de fondo) puede asomarse cortada: no cuenta
        const ex = caja3.max.x - caja3.min.x, ey = caja3.max.y - caja3.min.y, ez = caja3.max.z - caja3.min.z;
        if (Math.max(ex, ez) > 7 && Math.min(ex, ey, ez) < 0.45) return;
        for (let i = 0; i < 8; i++) {
          esq.set(i & 1 ? caja3.max.x : caja3.min.x, i & 2 ? caja3.max.y : caja3.min.y, i & 4 ? caja3.max.z : caja3.min.z).project(camera);
          if (esq.z > 1) continue;
          x0 = Math.min(x0, esq.x); x1 = Math.max(x1, esq.x); y0 = Math.min(y0, esq.y); y1 = Math.max(y1, esq.y);
        }
      });
      const cw = capa.clientWidth || 1, ch = capa.clientHeight || 1;
      for (const e of etqs) if (e.rect && !e.el.classList.contains('num')) {
        x0 = Math.min(x0, e.rect[0] / cw * 2 - 1); x1 = Math.max(x1, e.rect[2] / cw * 2 - 1);
        y1 = Math.max(y1, 1 - e.rect[1] / ch * 2); y0 = Math.min(y0, 1 - e.rect[3] / ch * 2);
      }
      if (x0 > x1) return;
      const sale = Math.max(x1, -x0, y1, -y0);   // 1 = justo en el borde
      if (sale > 0.94) ajusteMeta = Math.min(2.6, orb.ajuste * Math.min(1.25, sale / 0.88));
      else if (sale < 0.72) ajusteMeta = Math.max(0.6, orb.ajuste * Math.max(0.85, sale / 0.82));   // sobra espacio: se acerca
    }
    function colocaCamara(t) {
      if (!arrastrando) { encuadre(t); orb.ajuste += (ajusteMeta - orb.ajuste) * 0.08; }
      const sway = quieto() || arrastrando || o.fijo || vistaAct !== '3d' ? 0 : Math.sin((t - t0) / 3200) * 0.035;
      const th = orb.th + sway, s = Math.sin(orb.ph);
      const r = orb.r * (o.fijo ? 1 : orb.ajuste);   // el encuadre solo (abajo) acerca o aleja según quepa lo visible
      camera.position.set(orb.mira.x + r * s * Math.sin(th), orb.mira.y + r * Math.cos(orb.ph), orb.mira.z + r * s * Math.cos(th));
      camera.lookAt(orb.mira);
    }

    // Etiquetas HTML (con TeX) pegadas a un punto o a una pieza.
    const etqs = new Set();
    const v3 = new T3.Vector3();
    function etiqueta(txt, op = {}) {
      const el = document.createElement('div');
      el.className = `tres-etq${op.cls ? ' ' + op.cls : ''}`;
      el.innerHTML = typeof tex === 'function' ? tex(String(txt)) : String(txt);
      if (op.c) el.style.setProperty('--etq', tinta(op.c));
      capa.appendChild(el);
      const e = { el, en: op.en ? new T3.Vector3(...op.en) : null, obj: op.obj || null, off: op.off || [0, 0, 0], visible: true };
      etqs.add(e);
      e.quita = () => { el.remove(); etqs.delete(e); };
      e.texto = t => { el.innerHTML = typeof tex === 'function' ? tex(String(t)) : String(t); e.wh = null; };
      e.ver = b => { e.visible = b; el.style.display = b ? '' : 'none'; };
      return e;
    }
    // Cada etiqueta va sobre su punto, pero sin salirse del cuadro ni montarse en otra: si choca, baja o sube lo justo.
    function pintaEtqs() {
      const w = capa.clientWidth, h = capa.clientHeight, puestas = T.tapado ? T.tapado(w, h) : [];   // `T.tapado`: cajas { x, y, w, h } que otro botón ocupa
      const lista = [];
      for (const e of etqs) {
        e.rect = null;
        if (!e.visible) continue;
        let oculta = false; for (let o = e.obj; o; o = o.parent) if (!o.visible) { oculta = true; break; }
        e.el.style.display = oculta ? 'none' : '';
        if (oculta) continue;
        if (e.obj) { e.obj.getWorldPosition(v3); v3.x += e.off[0]; v3.y += e.off[1]; v3.z += e.off[2]; } else v3.copy(e.en);
        v3.project(camera);
        const fuera = v3.z > 1;
        e.el.style.opacity = fuera ? 0 : '';
        if (fuera) continue;
        if (!e.wh) e.wh = [e.el.offsetWidth || 40, e.el.offsetHeight || 20];
        lista.push({ e, x: (v3.x + 1) / 2 * w, y: (1 - v3.y) / 2 * h });
      }
      lista.sort((a, b) => (a.e.el.classList.contains('num') - b.e.el.classList.contains('num')) || a.y - b.y);
      for (const q of lista) {
        const [ew, eh] = q.e.wh;
        q.e.rect = [q.x - ew / 2, q.y - eh / 2, q.x + ew / 2, q.y + eh / 2];   // donde quería ir (para el encuadre)
        let x = Math.max(ew / 2 + 4, Math.min(w - ew / 2 - 4, q.x)), y = Math.max(eh / 2 + 4, Math.min(h - eh / 2 - 4, q.y));
        if (!q.e.el.classList.contains('num')) {
          for (let vuelta = 0; vuelta < 8; vuelta++) {
            const choca = puestas.find(p => Math.abs(p.x - x) < (p.w + ew) / 2 + 2 && Math.abs(p.y - y) < (p.h + eh) / 2 + 2);
            if (!choca) break;
            y = choca.y + (choca.h + eh) / 2 + 3;
            if (y > h - eh / 2 - 4) y = choca.y - (choca.h + eh) / 2 - 3;
          }
          puestas.push({ x, y, w: ew, h: eh });
        }
        q.e.el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    }

    // Materiales y piezas
    const usados = new Set();
    // Un material que ya nadie usa se libera (una maqueta que se repinta en cada paso de un mando crea muchos).
    function sueltaMat(m) { for (const x of [].concat(m || [])) if (usados.has(x)) { usados.delete(x); x.dispose(); } }
    function mat(c = 'a', op = {}) {
      // Muy transparente = vidrio (liso, con barniz que refleja el estudio); `metal` de 0.4 o más = metal pulido.
      const vidrio = op.vidrio || (op.opac != null && op.opac <= 0.3), metal = (op.metal ?? 0) >= 0.4;
      const m = new (vidrio ? T3.MeshPhysicalMaterial : T3.MeshStandardMaterial)({ color: new T3.Color().setStyle(tinta(c)), roughness: op.rugoso ?? (vidrio ? 0.06 : metal ? 0.26 : 0.42), metalness: metal ? 0.88 : op.metal ?? 0.04,
        transparent: op.opac != null && op.opac < 1, opacity: op.opac ?? 1, emissive: op.brillo ? new T3.Color().setStyle(tinta(op.brillo === true ? c : op.brillo)) : 0x000000,
        emissiveIntensity: op.brillo ? 0.55 : 0, side: op.doble ? T3.DoubleSide : T3.FrontSide });
      if (vidrio) { m.clearcoat = 1; m.clearcoatRoughness = 0.04; m.depthWrite = false; m.envMapIntensity = 1.6; }
      if (metal) { m.envMapIntensity = 1.5; m.color.lerp(new T3.Color(0xffffff), 0.42); }   // el metal pulido refleja: con su tinta entera se ve casi negro
      if (!op.brillo && op.propia !== 0) { m.emissive.copy(m.color); m.emissiveIntensity = op.propia ?? (metal ? 0.05 : 0.2); }   // luz propia: los colores no se apagan
      usados.add(m); return m;
    }
    function pon(obj, op = {}) {
      if (op.en) obj.position.set(...op.en);
      if (op.rot) obj.rotation.set(...op.rot);
      if (op.esc != null) Array.isArray(op.esc) ? obj.scale.set(...op.esc) : obj.scale.setScalar(op.esc);
      obj.traverse(x => { if (x.isMesh) { x.castShadow = op.sombra !== false; x.receiveShadow = true; } });
      (op.dentro || mundo).add(obj);
      if (op.etq) obj.userData.etq = etiqueta(op.etq, { obj, off: op.etqOff || [0, 0.6, 0], c: op.etqC });
      return obj;
    }
    const malla = (g, c, op) => pon(new T3.Mesh(g, mat(c, op)), op);
    const V = a => new T3.Vector3(...a);
    const T = {
      THREE: T3, scene, camera, renderer, mundo, raiz, tinta, claro,
      grupo: (op = {}) => pon(new T3.Group(), op),
      caja: (op = {}) => { const [w, h, d] = op.t || [1, 1, 1]; return malla(new T3.RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * (op.redondo ?? 0.12)), op.c, op); },
      esfera: (op = {}) => malla(new T3.SphereGeometry(op.r || 0.5, 40, 24), op.c, op),
      cilindro: (op = {}) => malla(new T3.CylinderGeometry(op.r ?? 0.4, op.r2 ?? op.r ?? 0.4, op.h || 1, 40), op.c, op),
      cono: (op = {}) => malla(new T3.ConeGeometry(op.r || 0.4, op.h || 1, 40), op.c, op),
      toro: (op = {}) => malla(new T3.TorusGeometry(op.r || 1, op.grosor || 0.08, 16, 80), op.c, op),
      // Tubo por puntos (un cable, una trayectoria). `cerrado` para un circuito.
      tubo: (pts, op = {}) => malla(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts.map(V), !!op.cerrado, 'catmullrom', op.tension ?? 0.2), op.seg || 120, op.r || 0.06, 10, !!op.cerrado), op.c || 'n1', op),
      linea: (pts, op = {}) => T.tubo(pts, { r: op.r || 0.025, tension: 0, seg: Math.max(2, pts.length * 8), ...op }),
      flecha(de, a, op = {}) {
        const A = V(de), B = V(a), d = B.clone().sub(A), L = d.length(), g = new T3.Group(), pc = Math.min(L * 0.35, op.punta || 0.45), r = op.r || 0.06;
        const cuerpo = new T3.Mesh(new T3.CylinderGeometry(r, r, Math.max(0.001, L - pc), 16), mat(op.c || 'b', op)); cuerpo.position.y = (L - pc) / 2;
        const punta = new T3.Mesh(new T3.ConeGeometry(r * 2.6, pc, 24), mat(op.c || 'b', op)); punta.position.y = L - pc / 2;
        g.add(cuerpo, punta); g.position.copy(A); g.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize());
        return pon(g, { ...op, en: undefined });
      },
      plano: (op = {}) => { const [w, d] = op.t || [10, 10]; const m = malla(new T3.PlaneGeometry(w, d), op.c || 'n', { ...op, rot: op.rot || [-Math.PI / 2, 0, 0], rugoso: 0.9 }); m.castShadow = false; return m; },
      // Sombra en el piso sin piso visible.
      piso: (op = {}) => { const m = new T3.Mesh(new T3.PlaneGeometry(op.t || 40, op.t || 40), new T3.ShadowMaterial({ opacity: claro() ? 0.16 : 0.32 })); m.rotation.x = -Math.PI / 2; m.position.y = op.y ?? 0; m.receiveShadow = true; m.userData.sinEncuadre = true; mundo.add(m); return m; },
      // Ejes con marcas: x e y (y z si se pide), en unidades de la escena.
      ejes(op = {}) {
        const g = T.grupo({ dentro: op.dentro }), [x0, x1] = op.x || [-5, 5], [y0, y1] = op.y || [-3, 3], c = op.c || 'gris';
        T.flecha([x0, 0, 0], [x1 + 0.4, 0, 0], { c, r: 0.025, punta: 0.3, dentro: g });
        T.flecha([0, y0, 0], [0, y1 + 0.4, 0], { c, r: 0.025, punta: 0.3, dentro: g });
        if (op.z) T.flecha([0, 0, op.z[0]], [0, 0, op.z[1] + 0.4], { c, r: 0.025, punta: 0.3, dentro: g });
        const paso = op.paso || 1;
        if (op.marcas !== false) {
          for (let x = Math.ceil(x0 / paso) * paso; x <= x1; x += paso) if (x) { T.caja({ t: [0.03, 0.22, 0.03], c, en: [x, 0, 0], dentro: g, sombra: false }); if (op.numeros !== false) etiqueta(String(+x.toFixed(2)), { en: [x, -0.38, 0], cls: 'num' }); }
          for (let y = Math.ceil(y0 / paso) * paso; y <= y1; y += paso) if (y) { T.caja({ t: [0.22, 0.03, 0.03], c, en: [0, y, 0], dentro: g, sombra: false }); if (op.numeros !== false) etiqueta(String(+y.toFixed(2)), { en: [-0.4, y, 0], cls: 'num' }); }
        }
        if (op.ex) etiqueta(op.ex, { en: [x1 + 0.7, 0, 0], cls: 'eje' });
        if (op.ey) etiqueta(op.ey, { en: [0, y1 + 0.8, 0], cls: 'eje' });
        return g;
      },
      // Gráfica y = f(x) como un tubo, de x0 a x1 (se recorta a `y`).
      curva(f, op = {}) {
        const [a, b] = op.x || [-5, 5], n = op.n || 120, pts = [];
        for (let k = 0; k <= n; k++) { const x = a + (b - a) * k / n, y = f(x); if (Number.isFinite(y) && (!op.y || (y >= op.y[0] && y <= op.y[1]))) pts.push([x, y, op.z || 0]); }
        return pts.length > 1 ? T.tubo(pts, { r: op.r || 0.05, c: op.c || 'b', tension: 0.1, seg: n * 2, ...op }) : T.grupo();
      },
      etiqueta,
      // Partículas: n esferitas que se mueven con `mueve(p, t, k)` (p = posición, la escena la escribe).
      particulas(n, op = {}) {
        const g = new T3.InstancedMesh(new T3.SphereGeometry(op.r || 0.08, 12, 8), mat(op.c || 'b', op), n), m4 = new T3.Matrix4(), p = new T3.Vector3();
        pon(g, op); g.castShadow = false;
        const pos = Array.from({ length: n }, (_, k) => op.ini ? new T3.Vector3(...op.ini(k)) : new T3.Vector3());
        const pinta = t => { pos.forEach((q, k) => { if (op.mueve) op.mueve(q, t, k); m4.makeTranslation(q.x, q.y, q.z); g.setMatrixAt(k, m4); }); g.instanceMatrix.needsUpdate = true; };
        pinta(0); if (op.mueve) T.cada(t => pinta(t));
        g.userData.pos = pos; return g;
      },
      color(obj, c) { obj.traverse(x => { if (x.material?.color) x.material.color.setStyle(tinta(c)); }); },
      brillo(obj, b = true, c) { obj.traverse(x => { if (x.material?.emissive) { x.material.emissive.setStyle(tinta(c || '#ffffff')); if (c) x.material.emissive.setStyle(tinta(c)); x.material.emissiveIntensity = b ? 0.6 : 0; } }); },
      ver(obj, b) { obj.visible = !!b; if (obj.userData.etq) obj.userData.etq.ver(!!b); },
      quita(obj) { obj.userData.etq?.quita(); obj.parent?.remove(obj); obj.traverse(x => { if (x.isMesh) { x.geometry.dispose(); sueltaMat(x.material); } }); },
    };

    // Movimiento: tweens con arranque y frenada suaves; con «reducir movimiento», el valor final.
    const loops = new Set(), tweens = new Set();
    T.cada = fn => { loops.add(fn); return () => loops.delete(fn); };
    const suave = k => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
    const resorte = k => 1 - Math.cos(k * Math.PI * 2.6) * Math.exp(-6 * k);
    T.tween = (ms, on, op = {}) => new Promise(res => {
      if (quieto() || !ms) { on(1); return res(); }
      const tw = { t0: performance.now(), ms, on, res, curva: op.resorte ? resorte : suave };
      tweens.add(tw);
    });
    T.anima = (obj, a, ms = 700, op = {}) => {
      const de = { en: obj.position.clone(), rot: obj.rotation.clone(), esc: obj.scale.clone() };
      const en = a.en ? V(a.en) : null, rot = a.rot ? new T3.Euler(...a.rot) : null, esc = a.esc != null ? (Array.isArray(a.esc) ? V(a.esc) : new T3.Vector3().setScalar(a.esc)) : null;
      const mats = []; if (a.opac != null || a.c) obj.traverse(x => { if (x.material) mats.push([x.material, x.material.opacity, x.material.color?.clone()]); });
      const cA = a.c ? new T3.Color().setStyle(tinta(a.c)) : null;
      return T.tween(ms, k => {
        if (en) obj.position.lerpVectors(de.en, en, k);
        if (rot) obj.rotation.set(de.rot.x + (rot.x - de.rot.x) * k, de.rot.y + (rot.y - de.rot.y) * k, de.rot.z + (rot.z - de.rot.z) * k);
        if (esc) obj.scale.lerpVectors(de.esc, esc, k);
        for (const [m, o0, c0] of mats) { if (a.opac != null) { m.transparent = true; m.opacity = o0 + (a.opac - o0) * Math.min(1, k); } if (cA && c0) m.color.lerpColors(c0, cA, Math.min(1, k)); }
      }, op);
    };
    let camaraActo = false, camId = 0;   // camaraActo: el acto movió la cámara; camId: el vuelo de cámara vigente
    T.camara = (en, mira = [orb.mira.x, orb.mira.y, orb.mira.z], ms = 900) => {
      camaraActo = true; const yo = ++camId;
      const a = { th: orb.th, ph: orb.ph, r: orb.r, m: orb.mira.clone() };
      ponCamara(en, mira);
      const b = { th: orb.th, ph: orb.ph, r: orb.r, m: orb.mira.clone() };
      Object.assign(orb, { th: a.th, ph: a.ph, r: a.r }); orb.mira.copy(a.m);
      let dth = b.th - a.th; dth = Math.atan2(Math.sin(dth), Math.cos(dth));
      return T.tween(ms, k => { if (vistaAct !== '3d' || yo !== camId) return; orb.th = a.th + dth * k; orb.ph = a.ph + (b.ph - a.ph) * k; orb.r = a.r + (b.r - a.r) * k; orb.mira.lerpVectors(a.m, b.m, k); orb.base = orb.th; });
    };
    T.orbita = op => Object.assign(orb, op);
    T.aleja = k => { orb.r *= k; };   // más lejos o más cerca sin tocar el giro del estudiante

    // Toques y mandos. Lo que se toca sobresale al pasar el dedo; un mando se arrastra sobre su eje y tiene su deslizador.
    const ray = new T3.Raycaster(), pt = new T3.Vector2(), tocables = new Map(), arrastres = new Map();
    // Con teclado: cada pieza tocable tiene un botón (invisible hasta recibir el foco) con el nombre de su etiqueta.
    const teclas = raiz.querySelector('.tres-teclas');
    const nombreDe = o => {
      if (o.userData?.nombre) return o.userData.nombre;
      for (const e of etqs) for (let p = e.obj; p; p = p.parent) if (p === o) return e.el.textContent.trim();
      for (const e of etqs) if (e.obj) for (let p = o; p; p = p.parent) if (p === e.obj) return e.el.textContent.trim();
      return '';
    };
    const pintaTeclas = () => {
      teclas.textContent = ''; let k = 0;
      for (const [o, fn] of tocables) {
        if (o.userData?.sinTecla) continue;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'tres-tecla';
        b.textContent = `Tocar: ${(nombreDe(o) || `pieza ${++k}`).slice(0, 60)}`;
        b._o = o; b.onclick = () => { if (typeof XS !== 'undefined') XS.pop?.(); levanta(o); fn(o); };
        teclas.appendChild(b);
      }
      vistaTeclas();
    };
    const vistaTeclas = () => { for (const b of teclas.children) { let v = true; for (let p = b._o; p; p = p.parent) if (!p.visible) { v = false; break; } b.hidden = !v; } };
    let teclaT = 0, teclaVista = 0;
    const tocaCambia = () => { clearTimeout(teclaT); teclaT = setTimeout(pintaTeclas, 0); };
    T.toca = (obj, fn) => { if (fn) tocables.set(obj, fn); else tocables.delete(obj); tocaCambia(); return () => { tocables.delete(obj); tocaCambia(); }; };
    T.dice = (txt, ms = 4200) => {
      cartel.innerHTML = typeof tex === 'function' ? tex(String(txt)) : String(txt); cartel.hidden = false;
      clearTimeout(cartel._t); cartel._t = setTimeout(() => { cartel.hidden = true; }, ms);
      T.alDecir?.(String(txt));
    };
    T.arrastra = (obj, op) => {
      // op: { eje: 'x'|'y'|'z', de, a, paso, valor, nombre, al(v), mapa(v) → posición en el eje }
      const ejeV = { x: new T3.Vector3(1, 0, 0), y: new T3.Vector3(0, 1, 0), z: new T3.Vector3(0, 0, 1) }[op.eje || 'x'];
      const de = op.de ?? 0, a = op.a ?? 1, paso = op.paso || (a - de) / 100;
      const enEje = v => (op.mapa ? op.mapa(v) : v);
      const fila = document.createElement('label');
      fila.className = 'tres-mando';
      fila.innerHTML = `<span>${op.nombre || 'Mueve'}</span><input type="range" min="${de}" max="${a}" step="${paso}" value="${op.valor ?? de}"><output></output>`;
      mandos.appendChild(fila);
      const inp = fila.querySelector('input'), out = fila.querySelector('output');
      const m = { obj, op, ejeV, valor: op.valor ?? de };
      m.pon = (v, desde) => {
        v = Math.min(a, Math.max(de, Math.round((v - de) / paso) * paso + de)); v = +v.toFixed(6);
        if (v === m.valor && desde !== 'ini') return;
        m.valor = v; inp.value = v; out.textContent = op.texto ? op.texto(v) : String(+v.toFixed(3));
        const p = enEje(v); obj.position[op.eje || 'x'] = p;
        if (desde !== 'ini') { if (typeof XS !== 'undefined') XS.tick?.(((v - de) / ((a - de) || 1)) * 18 - 6); }
        op.al?.(v, desde);
      };
      inp.oninput = () => m.pon(+inp.value, 'barra');
      arrastres.set(obj, m);
      m.pon(m.valor, 'ini');
      m.quita = () => { fila.remove(); arrastres.delete(obj); };
      return m;
    };
    let arrastrando = null, pinzaD = 0, ultimo = null, movido = 0;
    const toLocal = e => { const r = lienzo.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); };
    function golpe(mapa) {
      ray.setFromCamera(pt, camera);
      const objs = [...mapa.keys()].filter(o => seVe(o));
      const hit = ray.intersectObjects(objs, true)[0];
      if (!hit) return null;
      let o = hit.object; while (o && !mapa.has(o)) o = o.parent;
      return o ? { o, hit } : null;
    }
    const dedos = new Map();
    lienzo.addEventListener('pointerdown', e => {
      dedos.set(e.pointerId, [e.clientX, e.clientY]);
      try { lienzo.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      if (dedos.size === 2) { const [p1, p2] = [...dedos.values()]; pinzaD = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]); arrastrando = { tipo: 'pinza' }; return; }
      toLocal(e); movido = 0;
      const g = golpe(arrastres);
      if (g) {
        const m = arrastres.get(g.o), plano = new T3.Plane(), n = camera.getWorldDirection(new T3.Vector3()).negate();
        plano.setFromNormalAndCoplanarPoint(n, g.hit.point);
        arrastrando = { tipo: 'mando', m, plano, de: g.hit.point.clone(), v0: m.valor };
        raiz.classList.add('agarra'); return;
      }
      arrastrando = { tipo: 'orbita', x: e.clientX, y: e.clientY };
      ultimo = performance.now();
    });
    lienzo.addEventListener('pointermove', e => {
      if (dedos.has(e.pointerId)) dedos.set(e.pointerId, [e.clientX, e.clientY]);
      if (!arrastrando) {   // al pasar el ratón: la mano sobre lo que se toca o se arrastra
        if (e.pointerType === 'mouse') { toLocal(e); raiz.classList.toggle('mano', !!(golpe(arrastres) || golpe(tocables))); }
        return;
      }
      if (arrastrando.tipo === 'pinza' && dedos.size === 2) {
        const [p1, p2] = [...dedos.values()], d = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
        orb.r = Math.min(orb.max, Math.max(orb.min, orb.r * pinzaD / (d || 1))); pinzaD = d; return;
      }
      if (arrastrando.tipo === 'mando') {
        toLocal(e); ray.setFromCamera(pt, camera);
        const q = new T3.Vector3(); if (!ray.ray.intersectPlane(arrastrando.plano, q)) return;
        const { m } = arrastrando, dl = q.sub(arrastrando.de).dot(m.ejeV);
        const op = m.op, de = op.de ?? 0, a = op.a ?? 1, p0 = op.mapa ? op.mapa(arrastrando.v0) : arrastrando.v0;
        // del desplazamiento en el eje al valor: se invierte el mapa con una búsqueda (el mapa es creciente)
        const meta = p0 + dl; let lo = de, hi = a;
        for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; ((op.mapa ? op.mapa(mid) : mid) < meta) ? lo = mid : hi = mid; }
        m.pon((lo + hi) / 2, 'dedo'); movido++; return;
      }
      const dx = e.clientX - arrastrando.x, dy = e.clientY - arrastrando.y;
      arrastrando.x = e.clientX; arrastrando.y = e.clientY; movido += Math.abs(dx) + Math.abs(dy);
      if (vistaAct !== '3d') return;   // una vista plana no se gira: es un dibujo
      orb.vth = -dx * 0.008; orb.vph = -dy * 0.006;
      orb.th += orb.vth; orb.ph = Math.min(orb.phMax, Math.max(orb.phMin, orb.ph + orb.vph));
      orb.th = Math.max(orb.base - orb.thMax, Math.min(orb.base + orb.thMax, orb.th));
    });
    const suelta = e => {
      dedos.delete(e.pointerId);
      if (arrastrando?.tipo === 'mando') { raiz.classList.remove('agarra'); arrastrando.m.op.alSoltar?.(arrastrando.m.valor); }
      else if (arrastrando?.tipo === 'orbita' && movido < 6) {   // un toque quieto: tocar una pieza
        toLocal(e); const g = golpe(tocables);
        if (g) { if (typeof XS !== 'undefined') XS.pop?.(); levanta(g.o); tocables.get(g.o)(g.o); }
      }
      if (!dedos.size) arrastrando = null;
    };
    lienzo.addEventListener('pointerup', suelta); lienzo.addEventListener('pointercancel', suelta);
    lienzo.addEventListener('wheel', e => { if (!e.ctrlKey) return;   // la rueda sola desplaza la lección; con Ctrl o pellizco, acerca
      e.preventDefault(); orb.r = Math.min(orb.max, Math.max(orb.min, orb.r * (1 + Math.sign(e.deltaY) * 0.08))); }, { passive: false });
    lienzo.onkeydown = (e => {   // como propiedad: explora.js corta las teclas y se las pasa así a la escena
      const d = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, -0.08], ArrowDown: [0, 0.08] }[e.key];
      if (!d || vistaAct !== '3d') return; e.preventDefault(); e.stopPropagation();
      orb.th = Math.max(orb.base - orb.thMax, Math.min(orb.base + orb.thMax, orb.th + d[0])); orb.ph = Math.min(orb.phMax, Math.max(orb.phMin, orb.ph + d[1]));
    });
    function levanta(o) { if (o.userData.alza) return o.userData.alza(); const y = o.position.y; if (o.userData.alto) return; o.userData.alto = true; T.anima(o, { en: [o.position.x, y + 0.25, o.position.z] }, 220).then(() => T.anima(o, { en: [o.position.x, y, o.position.z] }, 420, { resorte: true })).then(() => { o.userData.alto = false; }); }

    // Vista: '3d' (la de la maqueta, se gira) o plana, para lo que es un dibujo (una recta, barras, una gráfica, un tablero):
    // 'frente' o 'arriba', casi sin perspectiva, sin girar y sin sombras. 'plano' elige sola: desde arriba si lo visible está
    // tendido sobre la mesa, de frente si está de pie, y nunca mirando a lo largo de algo que se arrastra (no se podría mover).
    let vistaAct = '3d', vista3 = null;
    const pisos = [];
    // Lo visible, sin el piso. Una losa ancha y delgada solo es «la mesa» si es mucho más grande que lo que tiene encima:
    // una barra de fracciones también es ancha y delgada, y esa sí es el dibujo.
    function cajaVisible() {
      const caja = new T3.Box3(), losas = [];
      mundo.updateMatrixWorld(true);
      mundo.traverseVisible(m => {
        if (!m.isMesh || m.userData.sinEncuadre || !m.geometry) return;
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);
        const ex = b.max.x - b.min.x, ey = b.max.y - b.min.y, ez = b.max.z - b.min.z;
        if (Math.max(ex, ez) > 7 && Math.min(ex, ey, ez) < 0.45) losas.push(b); else caja.union(b);
      });
      // la mesa es la losa más grande, y solo si es mucho mayor que todo lo demás junto
      const area = c => { const s = c.getSize(new T3.Vector3()); return Math.max(s.x * s.z, s.x * s.y, 1e-6); };
      losas.sort((p, q) => area(q) - area(p));
      const resto = caja.clone(); losas.slice(1).forEach(b => resto.union(b));
      losas.forEach((b, i) => { if (i > 0 || resto.isEmpty() || area(b) < area(resto) * 2.5) caja.union(b); });
      return caja.isEmpty() ? null : caja;
    }
    const seVe = obj => { for (let p = obj; p; p = p.parent) if (!p.visible) return false; return true; };
    T.vista = (modo = '3d') => {
      const caja = modo === '3d' ? null : cajaVisible();
      if (modo !== '3d' && !caja) modo = '3d';
      const tam = caja?.getSize(new T3.Vector3());
      const ejes = new Set([...arrastres.values()].filter(m => seVe(m.obj)).map(m => m.op.eje || 'x'));
      if ((modo === 'frente' && ejes.has('z')) || (modo === 'arriba' && ejes.has('y'))) modo = 'plano';   // el dedo no podría moverlo
      if (modo === 'plano') {
        const tendido = tam.z > tam.y * 1.15;
        modo = tendido && !ejes.has('y') ? 'arriba' : !ejes.has('z') ? 'frente' : !ejes.has('y') ? 'arriba' : '3d';
      }
      if (!vista3) vista3 = { th: orb.th, ph: orb.ph, r: orb.r, mira: orb.mira.clone(), fov: camera.fov, min: orb.min, max: orb.max, base: orb.base };
      vistaAct = modo;
      raiz.classList.toggle('plano', modo !== '3d');
      lienzo.setAttribute('aria-label', modo === '3d' ? (o.titulo || 'Escena en 3D: arrastra para girarla') : 'Dibujo: toca las piezas y mueve los mandos');
      orb.vth = 0; orb.ajuste = ajusteMeta = 1;
      if (modo === '3d') {
        if (!camaraActo) { Object.assign(orb, { th: vista3.th, ph: vista3.ph, r: vista3.r, base: vista3.base }); orb.mira.copy(vista3.mira); }
        Object.assign(orb, { min: vista3.min, max: vista3.max });
        camera.fov = vista3.fov; camera.up.set(0, 1, 0);
        hemi.intensity = HEMI; scene.environmentIntensity = 0.55; sol.intensity = 2.2; relleno.intensity = 0.45; sol.castShadow = true;
        pisos.forEach(m => { m.visible = true; }); pisos.length = 0;
      } else {
        camera.fov = 12;   // casi sin perspectiva: se lee como un dibujo
        caja.getCenter(orb.mira);
        const alto = modo === 'frente' ? tam.y : tam.z, ancho = tam.x, asp = camera.aspect || 1;
        orb.r = Math.max(alto, ancho / asp, 1) * 0.62 / Math.tan(camera.fov * Math.PI / 360) + (modo === 'frente' ? tam.z : tam.y) / 2;
        orb.th = 0; orb.ph = modo === 'frente' ? Math.PI / 2 : 1e-4;
        orb.min = orb.r * 0.4; orb.max = orb.r * 2.5;   // la rueda y la pinza acercan o alejan desde aquí, sin saltar
        camera.up.set(0, modo === 'frente' ? 1 : 0, modo === 'frente' ? 0 : -1);   // desde arriba, el fondo de la mesa queda arriba
        hemi.intensity = 2.7; scene.environmentIntensity = 0; sol.intensity = 0.9; relleno.intensity = 0.15; sol.castShadow = false;
        mundo.traverse(m => { if (m.userData.sinEncuadre && m.visible && !pisos.includes(m)) pisos.push(m); });
        pisos.forEach(m => { m.visible = false; });
      }
      camera.updateProjectionMatrix(); quietoDesde = 0;
      return modo;
    };
    T.vistaActual = () => vistaAct;
    // Foto del lienzo con las etiquetas encima (para la galería del robot).
    T.foto = (q = 0.72) => {
      mide(); colocaCamara(performance.now()); renderer.render(scene, camera); pintaEtqs();
      const c = document.createElement('canvas'); c.width = lienzo.width; c.height = lienzo.height;
      const g = c.getContext('2d'), k = c.width / (w || 1), cs = getComputedStyle(raiz);
      g.fillStyle = cs.getPropertyValue('--bg') || '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(lienzo, 0, 0);
      for (const e of etqs) {
        if (e.el.style.display === 'none' || !e.rect) continue;
        const [x0, y0, x1, y1] = e.rect.map(v => v * k);
        g.fillStyle = 'rgba(255,255,255,.88)'; g.fillRect(x0, y0, x1 - x0, y1 - y0);
        g.fillStyle = '#0b1b3f'; g.font = `${Math.round(11 * k)}px sans-serif`; g.textBaseline = 'middle';
        g.fillText(e.el.textContent.slice(0, 40), x0 + 3 * k, (y0 + y1) / 2, x1 - x0 - 4 * k);
      }
      return c.toDataURL('image/jpeg', q);
    };
    T.nuevoActo = () => { camId++; if (vistaAct !== '3d') { camaraActo = false; T.vista('3d'); } camaraActo = false; };

    // Tamaño, ciclo y limpieza
    let w = 0, h = 0, vivo = true, pausa = false;
    const mide = () => { const nw = raiz.clientWidth, nh = raiz.clientHeight; if (!nw || !nh || (nw === w && nh === h)) return; w = nw; h = nh; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); T.alMedir?.(w, h); };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(mide) : null; ro?.observe(raiz);
    // Sin nada que se mueva (ni tweens, ni ciclos, ni dedo, ni inercia, ni cámara acercándose), no se vuelve a dibujar.
    let quietoDesde = 0, ultimaFirma = '';
    T.despierta = () => { quietoDesde = 0; };
    const ciclo = t => {
      if (!vivo) return;
      mide();
      const firma = `${w}x${h}|${orb.th.toFixed(4)}|${orb.ph.toFixed(4)}|${orb.r.toFixed(3)}|${orb.ajuste.toFixed(3)}|${orb.mira.x.toFixed(3)},${orb.mira.y.toFixed(3)},${orb.mira.z.toFixed(3)}`;
      const activo = tweens.size || loops.size || arrastrando || Math.abs(orb.vth) > 1e-4 || firma !== ultimaFirma || !o.fijo;
      ultimaFirma = firma;
      if (!activo) { if (!quietoDesde) quietoDesde = t; if (t - quietoDesde > 300) return; } else quietoDesde = 0;
      for (const tw of [...tweens]) { const k = Math.min(1, (t - tw.t0) / tw.ms); tw.on(tw.curva(k)); if (k >= 1) { tweens.delete(tw); tw.on(1); tw.res(); } }
      if (!arrastrando && (Math.abs(orb.vth) > 1e-4)) { orb.th = Math.max(orb.base - orb.thMax, Math.min(orb.base + orb.thMax, orb.th + orb.vth)); orb.vth *= 0.9; }
      for (const f of loops) f(t / 1000);
      colocaCamara(t);
      renderer.render(scene, camera);
      pintaEtqs();
      if (t - teclaVista > 400) { teclaVista = t; vistaTeclas(); }
    };
    renderer.setAnimationLoop(ciclo);
    T.pausa = b => { pausa = !!b; quietoDesde = 0; renderer.setAnimationLoop(pausa || !vivo ? null : ciclo); raiz.classList.toggle('quieta', pausa); };
    // Quita lo que se montó (piezas, etiquetas, toques, mandos, ciclos) y deja el escenario listo para otra cosa.
    T.limpia = () => {
      for (const f of [...arrastres.values()]) f.quita();
      tocables.clear(); loops.clear();
      for (const tw of [...tweens]) { tweens.delete(tw); tw.res(); }
      for (const e of [...etqs]) e.quita();
      for (const c of [...mundo.children]) { mundo.remove(c); c.traverse(x => { if (x.isMesh || x.isInstancedMesh) { x.geometry.dispose(); x.material?.map?.dispose?.(); } }); }
      usados.forEach(m => m.dispose()); usados.clear();
      cartel.hidden = true;
    };
    // Un alcance: todo lo que se añada después (piezas, etiquetas, toques, mandos, ciclos) se puede deshacer junto.
    T.alcance = () => {
      const ya = { m: new Set(mundo.children), e: new Set(etqs), t: new Set(tocables.keys()), a: new Set(arrastres.keys()), l: new Set(loops) };
      return () => {
        for (const [o, m] of [...arrastres]) if (!ya.a.has(o)) m.quita();
        for (const o of [...tocables.keys()]) if (!ya.t.has(o)) tocables.delete(o);
        tocaCambia();
        for (const f of [...loops]) if (!ya.l.has(f)) loops.delete(f);
        for (const e of [...etqs]) if (!ya.e.has(e)) e.quita();
        for (const c of [...mundo.children]) if (!ya.m.has(c)) T.quita(c);
        cartel.hidden = true;
      };
    };
    T.olvida = m => usados.delete(m);
    T.destruye = () => { vivo = false; T.limpia(); renderer.setAnimationLoop(null); ro?.disconnect(); luzEstudio?.dispose(); renderer.dispose(); renderer.forceContextLoss?.(); raiz.remove(); };
    T.mat = mat; T.pon = pon;
    mide();
    return T;
  }

  // ---------------------------------------------------------------------------------------------- lámina: SVG → piezas 3D
  // El dibujo de siempre se pinta fuera de la vista; cada pieza (relleno, trazo o texto) pasa a 3D con su color ya resuelto
  // (las variables de CSS se leen con getComputedStyle), en su lugar y con algo de grosor. Las piezas que no cambian se quedan;
  // las nuevas entran con un resorte; las que se van se apagan. Una pieza tocada se levanta.
  const HOJAS = ['path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'text'];
  function lamina(T, svg, o = {}) {
    const T3 = THREE, vb = svg.viewBox.baseVal, W = vb.width || 340, H = vb.height || 200, ancho = o.ancho || 10, s = ancho / W;
    const raizG = new T3.Group(); T.mundo.add(raizG);
    raizG.scale.set(s, -s, s); raizG.position.set(-ancho / 2, (H * s) / 2 + 0.15, 0);   // y del SVG hacia abajo
    const tabla = T.caja({ t: [ancho + 0.5, H * s + 0.5, 0.22], c: claro() ? 'blanco' : 'carta', en: [0, 0.15, -0.16], redondo: 0.25, rugoso: 0.92, metal: 0, propia: 0.3 });
    const piezas = new Map();   // firma → { g, firma, tipo }
    const loader = new T3.SVGLoader();
    const num = v => +parseFloat(v || 0).toFixed(2);
    const color = (v, el) => {
      if (!v || v === 'none' || v === 'transparent' || /^rgba\(.*,\s*0\)$/.test(v)) return null;
      if (v.startsWith('url(')) {   // degradado: su primer color
        const id = /#([^")]+)/.exec(v)?.[1], st = id && svg.querySelector(`#${CSS.escape(id)} stop`);
        return st ? getComputedStyle(st).stopColor || st.getAttribute('stop-color') : null;
      }
      return v;
    };
    function hojas() {
      const out = [];
      // VIVA hace entrar las piezas con el.animate (la regla CSS no las para): se terminan antes de leer colores y opacidades.
      try { svg.getAnimations?.({ subtree: true }).forEach(a => { try { a.finish(); } catch (e) {} }); } catch (e) {}
      for (const el of svg.querySelectorAll(HOJAS.join(','))) {
        if (el.closest('defs, clipPath, mask, pattern, marker, linearGradient, radialGradient')) continue;
        if (el.tagName === 'text' && el.parentElement?.closest('text')) continue;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        let op = 1; for (let n = el; n && n !== svg; n = n.parentElement) op *= +getComputedStyle(n).opacity;
        if (op < 0.03) continue;
        const fill = color(cs.fill, el), stroke = color(cs.stroke, el), sw = parseFloat(cs.strokeWidth) || 0;
        if (!fill && !(stroke && sw > 0)) continue;
        const m = svg.getScreenCTM()?.inverse().multiply(el.getScreenCTM() || svg.getScreenCTM());
        if (!m) continue;
        const mat = [m.a, m.b, m.c, m.d, m.e, m.f].map(x => +x.toFixed(3));
        const geo = el.tagName === 'text' ? el.textContent : ['d', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'width', 'height', 'x1', 'y1', 'x2', 'y2', 'points'].map(a => el.getAttribute(a) ?? '').join('|');
        const fo = +cs.fillOpacity, so = +cs.strokeOpacity;
        out.push({ el, cs, fill, stroke, sw, op, fo, so, mat, firma: [el.tagName, geo, fill, stroke, sw, op.toFixed(2), fo, so, mat.join(','), el.tagName === 'text' ? cs.font : ''].join('§'), estilo: [el.tagName, fill, stroke, sw].join('§') });
      }
      return out;
    }
    function texto(h, z) {
      const el = h.el; let bb; try { bb = el.getBBox(); } catch (e) { return null; }
      if (!bb.width || !bb.height) return null;
      const k = 8, cv = document.createElement('canvas'), pad = 2;
      cv.width = Math.ceil((bb.width + pad * 2) * k); cv.height = Math.ceil((bb.height + pad * 2) * k);
      const c = cv.getContext('2d');
      c.scale(k, k); c.font = `${h.cs.fontStyle} ${h.cs.fontWeight} ${h.cs.fontSize} ${h.cs.fontFamily}`;
      c.textBaseline = 'alphabetic'; c.fillStyle = h.fill || h.stroke || '#fff';
      // la línea base: el renglón de getBBox empieza arriba; el texto se dibuja desde x de la caja
      const mt = c.measureText('Hg'), asc = mt.fontBoundingBoxAscent ?? parseFloat(h.cs.fontSize) * 0.8;
      if (h.stroke && h.sw > 0 && h.fill) { c.lineWidth = h.sw; c.strokeStyle = h.stroke; c.lineJoin = 'round'; c.strokeText(el.textContent, pad, pad + asc); }
      c.fillText(el.textContent, pad, pad + asc);
      const tx = new T3.CanvasTexture(cv); tx.colorSpace = T3.SRGBColorSpace; tx.anisotropy = 4;
      const m = new T3.Mesh(new T3.PlaneGeometry(bb.width + pad * 2, bb.height + pad * 2), new T3.MeshBasicMaterial({ map: tx, transparent: true, opacity: h.op, depthWrite: false }));
      m.position.set(bb.x - pad + (bb.width + pad * 2) / 2, bb.y - pad + (bb.height + pad * 2) / 2, 0);
      m.scale.y = -1;   // el grupo voltea y; el texto vuelve a quedar derecho
      const g = new T3.Group(); g.add(m);
      g.matrixAutoUpdate = false; g.matrix.set(h.mat[0], h.mat[2], 0, h.mat[4], h.mat[1], h.mat[3], 0, h.mat[5], 0, 0, 1, z, 0, 0, 0, 1);
      return g;
    }
    function forma(h, z, alto) {
      if (h.el.tagName === 'text') return texto(h, z);
      const clon = h.el.cloneNode(false);
      for (const a of ['class', 'style', 'transform', 'fill', 'stroke', 'stroke-width', 'opacity', 'fill-opacity', 'stroke-opacity', 'stroke-dasharray']) clon.removeAttribute(a);
      clon.setAttribute('fill', h.fill || 'none'); clon.setAttribute('stroke', h.stroke || 'none'); clon.setAttribute('stroke-width', h.sw);
      clon.setAttribute('stroke-linecap', h.cs.strokeLinecap); clon.setAttribute('stroke-linejoin', h.cs.strokeLinejoin);
      let data; try { data = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg">${clon.outerHTML}</svg>`); } catch (e) { return null; }
      const g = new T3.Group();
      for (const p of data.paths) {
        const st = p.userData.style;
        if (h.fill && st.fill !== 'none') {
          const shapes = T3.SVGLoader.createShapes(p);
          if (shapes.length) {
            const geo = alto > 0 ? new T3.ExtrudeGeometry(shapes, { depth: alto, bevelEnabled: false, curveSegments: 18 }) : new T3.ShapeGeometry(shapes, 18);
            const mm = T.mat(h.fill, { opac: h.op * (isNaN(h.fo) ? 1 : h.fo), rugoso: 0.55, doble: true, propia: 0.22 });
            const me = new T3.Mesh(geo, mm); me.castShadow = alto > 0; me.receiveShadow = true; g.add(me);
          }
        }
        if (h.stroke && h.sw > 0) {
          const sty = T3.SVGLoader.getStrokeStyle(h.sw, h.stroke, h.cs.strokeLinejoin, h.cs.strokeLinecap, 4);
          const mm = new T3.MeshBasicMaterial({ color: new T3.Color().setStyle(h.stroke), transparent: h.op * (isNaN(h.so) ? 1 : h.so) < 1, opacity: h.op * (isNaN(h.so) ? 1 : h.so), side: T3.DoubleSide, depthWrite: h.op >= 1 });
          for (const sp of p.subPaths) {
            const geo = T3.SVGLoader.pointsToStroke(sp.getPoints(), sty);
            if (geo) { const me = new T3.Mesh(geo, mm); me.position.z = (alto || 0) + 0.05; g.add(me); }
          }
        }
      }
      if (!g.children.length) return null;
      g.matrixAutoUpdate = false;
      g.matrix.set(h.mat[0], h.mat[2], 0, h.mat[4], h.mat[1], h.mat[3], 0, h.mat[5], 0, 0, 1, z, 0, 0, 0, 1);
      return g;
    }
    // Cada pieza en su grupo «capa» (lo que se anima: z y escala), con la forma dentro (en coordenadas del SVG).
    const altoDe = h => (h.fill && h.el.tagName !== 'text' && h.el.tagName !== 'line' ? 5 : 0);
    // Cada pieza se apoya sobre lo que tapa: su base es la cima más alta de las piezas anteriores que se le cruzan.
    function capas(hs) {
      const cajas = hs.map(h => {
        let b; try { b = h.el.getBBox(); } catch (e) { return null; }
        const [a, bb, c, d, e, f] = h.mat, p = h.sw / 2;
        const xs = [], ys = [];
        for (const [x, y] of [[b.x - p, b.y - p], [b.x + b.width + p, b.y - p], [b.x - p, b.y + b.height + p], [b.x + b.width + p, b.y + b.height + p]]) { xs.push(a * x + c * y + e); ys.push(bb * x + d * y + f); }
        return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      });
      const zs = [];
      hs.forEach((h, k) => {
        let z = 0.6; const q = cajas[k];
        for (let j = 0; j < k; j++) { const o = cajas[j]; if (q && o && o[0] < q[2] && q[0] < o[2] && o[1] < q[3] && q[1] < o[3]) z = Math.max(z, zs[j] + Math.max(altoDe(hs[j]), 0.3) + 0.5); }
        zs.push(z);
      });
      return zs;
    }
    function crea(h, k, nueva, z) {
      const alto = altoDe(h);
      const f = forma(h, 0, alto); if (!f) return null;
      const capa = new T3.Group(); capa.add(f); capa.position.z = z;
      raizG.add(capa);
      const pz = { g: capa, firma: h.firma, estilo: h.estilo, el: h.el, z };
      if (h.fill && h.el.tagName !== 'text') {   // tocar una pieza la levanta un momento
        capa.userData.sinTecla = true;   // levantar una pieza del dibujo es un adorno: no necesita botón de teclado
        T.toca(capa, () => {});
        capa.userData.alza = () => { if (capa.userData.alto) return; capa.userData.alto = true; const z0 = pz.z;
          T.tween(200, q => { capa.position.z = z0 + 8 * q; }).then(() => T.tween(520, q => { capa.position.z = z0 + 8 * (1 - q); }, { resorte: true })).then(() => { capa.userData.alto = false; }); };
      }
      if (nueva && !quieto()) {
        capa.position.z = z + 18; capa.scale.set(1, 1, 0.01);
        T.tween(520, q => { capa.position.z = z + 18 * (1 - q); capa.scale.z = Math.max(0.01, q); }, { resorte: true });
      }
      return pz;
    }
    function borra(pz, suave) {
      const fin = () => { T.toca(pz.g, null); raizG.remove(pz.g); pz.g.traverse(x => { if (x.isMesh) { x.geometry.dispose(); x.material.map?.dispose(); x.material.dispose(); T.olvida?.(x.material); } }); };
      if (!suave || quieto()) return fin();
      const mats = []; pz.g.traverse(x => { if (x.material) { x.material.transparent = true; mats.push([x.material, x.material.opacity]); } });
      T.tween(260, q => mats.forEach(([m, o0]) => { m.opacity = o0 * (1 - q); })).then(fin);
    }
    let primera = true;
    function actualiza() {
      const hs = hojas(), zs = capas(hs), viejas = new Map([...piezas]); piezas.clear();
      const libres = [];
      hs.forEach((h, k) => {
        const ya = viejas.get(h.firma + '#' + k) || [...viejas.entries()].find(([key, p]) => p.firma === h.firma)?.[1];
        if (ya) {   // igual que antes: se queda (si cambió de capa, se acomoda)
          for (const [key, p] of viejas) if (p === ya) { viejas.delete(key); break; }
          const z = zs[k]; if (ya.z !== z) { ya.z = z; ya.g.position.z = z; }
          piezas.set(h.firma + '#' + k, ya);
        } else libres.push([h, k]);
      });
      // Lo que cambió de forma o de lugar con el mismo estilo (algo que se mueve): se reemplaza sin entrada.
      const porEstilo = new Map(); for (const [key, p] of viejas) { if (!porEstilo.has(p.estilo)) porEstilo.set(p.estilo, []); porEstilo.get(p.estilo).push([key, p]); }
      for (const [h, k] of libres) {
        const par = porEstilo.get(h.estilo)?.shift();
        if (par) { viejas.delete(par[0]); borra(par[1], false); }
        const pz = crea(h, k, !primera && !par, zs[k]);
        if (pz) piezas.set(h.firma + '#' + k, pz);
      }
      for (const p of viejas.values()) borra(p, true);
      primera = false;
    }
    // El dibujo cambia (momentos de la explicación): se sigue con un observador, a lo sumo diez veces por segundo.
    let pend = 0;
    const obs = new MutationObserver(() => { if (pend) return; pend = setTimeout(() => { pend = 0; actualiza(); }, 90); });
    obs.observe(svg, { subtree: true, childList: true, attributes: true, characterData: true });
    actualiza();
    // Encuadre: la lámina entera a la vista, un poco inclinada.
    const encuadra = (ms = 0) => {
      const alto = H * s + 0.6, an = ancho + 0.8, vf = T.camera.fov * Math.PI / 180, asp = T.camera.aspect || 1;
      const d = Math.max(alto / 2 / Math.tan(vf / 2), an / 2 / Math.tan(vf / 2) / asp) * 1.08;
      const en = [-d * 0.2, d * 0.14, d * 0.97], mira = [0, 0.05, 0];
      if (ms) return T.camara(en, mira, ms);
      T.camara(en, mira, 0); return Promise.resolve();
    };
    T.orbita({ thMax: 0.75, phMin: 0.75, phMax: 2.0, min: 4, max: 60 });
    encuadra();
    const antes = T.alMedir; T.alMedir = () => { encuadra(); antes?.(); };
    return {
      grupo: raizG, actualiza, encuadra,
      destruye() { obs.disconnect(); clearTimeout(pend); T.alMedir = antes; for (const p of piezas.values()) borra(p, false); piezas.clear(); T.quita(tabla); T.mundo.remove(raizG); },
    };
  }

  // ------------------------------------------------------------------------------------------------- maqueta de un mundo
  // TRES.escenas['<mundo>'] = { titulo, camara: { en, mira }, monta(T) → ctx, actos: { '<lección>': { k: acto } } }
  // acto = { invita, pon(T, ctx), meta?: { cumple(ctx) → bool, bien } }: va antes del paso k de la explicación. La maqueta se
  // arma una vez por clase; cada acto pone su estado y lo que añade (mandos, toques, etiquetas) se quita al terminar.
  function maqueta(T, id) {
    const def = TRES.escena(id);
    if (!def) return null;
    if (def.camara) T.camara(def.camara.en, def.camara.mira, 0);
    if (def.orbita) T.orbita(def.orbita);
    const ctx = def.monta(T) || {};
    let deshace = null;
    return {
      def, ctx,
      acto: k => def.actos?.[id]?.[k] || null,
      ve(k) {
        deshace?.(); deshace = null;
        const a = def.actos?.[id]?.[k]; if (!a) return null;
        deshace = T.alcance();
        T.nuevoActo?.();
        a.pon?.(T, ctx);
        T.vista?.(TRES.vistaDe(id, k));
        return a;
      },
      cumple: k => { const a = def.actos?.[id]?.[k]; return !a?.meta || !!a.meta.cumple(ctx); },
      suelta() { deshace?.(); deshace = null; },
      destruye() { deshace?.(); deshace = null; },
    };
  }

  // ¿2D o 3D? (pedido del 2026-12-09: «hay lecciones que quedan mejor en 2D, sobre todo las de matemáticas»). Un acto va en
  // 3D solo si el espacio es la idea (sólidos, volúmenes, átomos, células, aparatos, mapas); lo que es un dibujo (rectas,
  // barras, gráficas, curvas, tableros, líneas del tiempo, textos) va en vista plana. vistaMundo da la vista de todo un mundo
  // y vistas, la de un acto suelto ('lección': { paso: vista }). Lo que no está en ninguna de las dos va en 3D.
  const PLANO = 'plano';
  const vistaMundo = {};
  for (const m of ['argumenta', 'azar', 'base', 'cuentas', 'curvas', 'datos', 'dispersion', 'ecuaciones', 'espacio', 'finanzas', 'forma',
    'frecuencias', 'lineal', 'medida', 'numeros', 'potencias', 'proporcion']) vistaMundo[`icf-ma-${m}`] = PLANO;
  const tresD = '3d';
  const vistas = {
    // Matemáticas: lo espacial sigue en 3D
    'icf-ma-espacio-2': { 0: tresD, 3: tresD, 5: tresD },        // esquinas del cubo, torres y sus vistas, el molde que se dobla
    'icf-ma-espacio-3': { 7: tresD },                            // el bombillo en tres coordenadas
    'icf-ma-medida-3': { 5: tresD, 13: tresD, 21: tresD },       // capas de cubitos, el cono en el cilindro, las caras de la caja
    'icf-ma-forma-3': { 0: 'frente', 7: tresD },                 // la foto que se amplía; el cuadrado y el cubo que crecen
    'icf-ma-cuentas-1': { 4: tresD, 8: tresD, 22: tresD },       // los bloques de base diez
    // Matemáticas: lo que está de pie (torres, balanzas, jarras, escaleras, la rueda, la rampa) se mira de frente
    'icf-ma-base-4': { 15: 'frente', 19: 'frente' }, 'icf-ma-cuentas-2': { 19: 'frente' },
    'icf-ma-dispersion-1': { 3: 'frente', 5: 'frente', 14: 'frente' }, 'icf-ma-ecuaciones-2': { 9: 'frente' },
    'icf-ma-finanzas-1': { 11: 'frente', 20: 'frente' }, 'icf-ma-forma-2': { 0: 'frente' }, 'icf-ma-forma-4': { 0: 'frente' },
    'icf-ma-medida-2': { 3: 'frente' }, 'icf-ma-potencias-2': { 3: 'frente', 7: 'frente', 13: 'frente' },
    'icf-ma-proporcion-1': { 10: 'frente', 26: 'frente' }, 'icf-ma-proporcion-4': { 26: 'frente' },
    // Ciencias: reglas, barras y gráficas
    'icf-cn-medir-1': { 4: PLANO, 8: PLANO }, 'icf-cn-medir-3': { 9: PLANO, 16: PLANO }, 'icf-cn-medir-4': { 21: PLANO },
    'icf-cn-indaga-2': { 7: PLANO, 23: PLANO }, 'icf-cn-ondas-1': { 9: PLANO }, 'icf-cn-ecosistemas-1': { 13: 'frente' },
    // Sociales: barras y la escala de un mapa
    'icf-sc-economia-2': { 6: PLANO }, 'icf-sc-sistemico-2': { 6: 'frente' }, 'icf-sc-bases-2': { 12: PLANO },
    // Inglés: líneas del tiempo, relojes, números, la casa vista desde arriba y textos
    'icf-en-gramatica-1': { 8: PLANO, 16: PLANO, 18: PLANO }, 'icf-en-verbos-2': { 24: PLANO }, 'icf-en-modales-3': { 28: PLANO },
    'icf-en-avisos-2': { 22: PLANO }, 'icf-en-base-2': { 10: PLANO, 17: 'frente' }, 'icf-en-base-3': { 8: PLANO },
    'icf-en-dialogos-1': { 6: 'frente' }, 'icf-en-verbos-1': { 32: PLANO }, 'icf-en-corto-1': { 2: PLANO }, 'icf-en-corto-2': { 2: PLANO },
    // Lectura: lo que pasa sobre el texto (hilos, lupa, renglones, párrafos)
    'icf-lc-literal-1': { 8: PLANO }, 'icf-lc-literal-2': { 8: PLANO }, 'icf-lc-bases-1': { 0: PLANO }, 'icf-lc-bases-2': { 16: PLANO },
    'icf-lc-bases-4': { 16: PLANO, 22: PLANO }, 'icf-lc-discontinuo-1': { 2: PLANO }, 'icf-lc-discontinuo-3': { 2: PLANO },
    'icf-lc-inferir-1': { 7: PLANO }, 'icf-lc-estructura-1': { 4: PLANO }, 'icf-lc-comparar-2': { 2: PLANO },
  };
  const vistaDe = (id, k) => vistas[id]?.[k] || vistaMundo[String(id).replace(/-\d+$/, '')] || tresD;
  // La lámina 3D de los dibujos de la explicación: apagada (el dibujo 2D con sus animaciones explica mejor). Para probarla en
  // un mundo, poner su prefijo en `laminas`.
  const laminas = [];
  const laminaEn = id => laminas.some(p => String(id).startsWith(p));

  return { puede, cargar, listo, monta, lamina, maqueta, tinta, escenas: {}, apagado: false, vistaMundo, vistas, vistaDe, laminas, laminaEn,
    // La maqueta del mundo de una lección: 'icf-cn-electrico-2' → TRES.escenas['icf-cn-electrico'].
    escena: id => TRES.escenas[String(id).replace(/-\d+$/, '')] || null };
})();
