// Sociales del Preicfes: mapas reales (spec 2026-12-06-sociales-mapas). Kit SCM y los juegos de mapa sc-ubica, sc-pinta,
// sc-ruta y sc-tematico. Datos de js/games/sc-geo.js (SC_GEO: contornos de Natural Earth, relieve de AWS Terrain Tiles).
// Estilos en css/sociales-mapas.css (raíz .scm); sin colores en este archivo: todo lleva clases y variables de la gama.
// Juegos HTML con el contrato de siempre, sin avisos de acierto mientras se juega (sirven en las evaluaciones).
//
// ── El mapa ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
//   SCM.carta(o) → SVG (texto).   SCM.monta(host, o) → mapa vivo { el, svg, camara, clase, pinta, pon, aMapa, enPunto, cerca,
//     elige, destroy }.   o = {
//     base: 'colombia' | 'mundo',
//     caja: [x, y, w, h] | 'Caribe' | 'Andina' | 'Pacífica' | 'Orinoquía' | 'Amazonía' | 'Insular' (Colombia)
//           | 'suramerica' | 'america' | 'norteamerica' | 'caribe' | 'europa' | 'africa' | 'asia' | 'oceania' | 'oriente' (mundo)
//           | id | [ids]   (se encuadran esos territorios),
//     relieve (true en Colombia), rios (true en Colombia), capitales: true | 'nombres', regiones (Colombia por región natural),
//     rotulos: true | false, nombres: [ids] (rótulos que salen siempre, con línea guía si no caben), mares (true),
//     rosa (true), escala (true en Colombia), clases: { id: 'on' | 'k1'…'k6' | 'q1'…'q5' | 'atenua' | 'sel' },
//     marcas: [{ x, y | lon, lat | en: id o capital, t?, fecha?, icono?: 'batalla'|'ciudad'|'puerto'|'mina'|'cafe'|'barco'|
//              'bandera'|'estrella'|'fabrica'|'pueblo', k? }],
//     rutas: [{ por: [lugar], k?: 1|2|3, flecha?: true }]   (lugar = id | capital | [x, y] | { lon, lat }),
//     aspecto: ancho/alto del marco (por defecto el de la caja), ancho: px que se suponen al dibujar como texto (340) }
//   Estados por clase en cada territorio: .on (encendido), .k1…k6 (categorías), .q1…q5 (escala de un mapa temático), .sel,
//   .atenua. SCM.punto(base, lugar) → [x, y]; SCM.nombre(base, id) → nombre; SCM.cajaDe(base, caja) → [x, y, w, h].
//
// ── Los juegos ───────────────────────────────────────────────────────────────────────────────────────────────────────────
//   sc-ubica    { base, caja?, q?, fichas: [{ t, a: id | capital | [x, y] | { lon, lat }, radio? }], extra?: [{ t }], capas? }
//               state { en: [{ id, p } | null] }   (fichas y luego extra; las extra no tienen lugar y se quedan sin poner)
//   sc-pinta    { base, caja?, q?, cats: ['…'], meta: { id: cat }, fijos?: { id: cat }, capas? }      state { c: { id: índice } }
//   sc-ruta     { base, caja? (por defecto, todos los lugares), q?, lugares: [{ id, t, p?: [x, y] | en?: id o capital | lon, lat }], orden: [ids], extra?: [lugar] }
//               state { orden: [ids] }
//   sc-tematico { base, caja?, q?, titulo, fuente?, leyenda: [{ t, k }], datos: { id: k }, escala?: 'seq' | 'cat',
//                 afirma: [{ t, v: 'si' | 'no' | 'falso' }], cajas?: [3 rótulos]       state { en: [0 | 1 | 2 | -1] }
//               o bien cumple: [ids]  (tocar los territorios que cumplen q)                state { sel: [ids] }
//   capas = lo mismo que en o (relieve, rios, capitales, regiones, rotulos, marcas, rutas…).
//   Todos: errores [{ si, dice, ej }] sin la respuesta; respuesta(params) da la respuesta buena en texto corto.
const SCM = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const geo = () => (typeof SC_GEO !== 'undefined' ? SC_GEO : null);
  const r1 = v => Math.round(v * 10) / 10;

  // ── proyección del mundo (Equal Earth, la misma de tools/sc-geo.py) ───────────────────────────────────────────────────
  const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, MW = 1000;
  function pm(lon, lat) {
    const th = Math.asin(Math.sqrt(3) / 2 * Math.sin(lat * Math.PI / 180)), t2 = th * th, t6 = t2 * t2 * t2;
    const x = 2 * Math.sqrt(3) * (lon * Math.PI / 180) * Math.cos(th) / (3 * (9 * A4 * t6 * t2 + 7 * A3 * t6 + 3 * A2 * t2 + A1));
    const y = th * (A1 + A2 * t2 + A3 * t6 + A4 * t6 * t2), s = MW / (2 * 2.7066);
    return [MW / 2 + x * s, 1.3173 * s - y * s];
  }
  const CONT = { 'North America': 'Norteamérica', 'South America': 'Suramérica', Europe: 'Europa', Asia: 'Asia', Africa: 'África', Oceania: 'Oceanía', 'Seven seas (open ocean)': 'Islas' };
  const REGIONES = ['Caribe', 'Andina', 'Pacífica', 'Orinoquía', 'Amazonía', 'Insular'];
  const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');

  // ── las bases ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const BASES = {};
  // Caja y área de un contorno (con sus huecos e islas), a partir de los números del path.
  function medida(d) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, area = 0;
    for (const sub of String(d).split(/(?=M)/)) {
      const n = (sub.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      let a = 0;
      for (let i = 0; i + 1 < n.length; i += 2) {
        const x = n[i], y = n[i + 1], xn = n[(i + 2) % n.length], yn = n[(i + 3) % n.length];
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        a += x * yn - xn * y;
      }
      area += Math.abs(a) / 2;
    }
    return { bb: [x0, y0, x1 - x0, y1 - y0], area };
  }
  function base(nombre) {
    const G = geo();
    nombre = nombre === 'mundo' ? 'mundo' : 'colombia';
    if (BASES[nombre]) return BASES[nombre];
    if (!G) return { id: nombre, w: 300, h: 412, ts: [], por: {}, vecinos: [], rios: [], capitales: [] };
    let B;
    if (nombre === 'colombia') {
      const C = G.colombia;
      B = { id: 'colombia', w: C.w, h: C.h, ts: C.deps.map(t => ({ id: t.id, n: t.n, r: t.r, d: t.d, c: t.c })), vecinos: C.vecinos, rios: C.rios,
        capitales: C.capitales, relieve: C.relieve, altura: C.altura, sai: C.sai, p: (lon, lat) => C.p(lon, lat), kmU: 111.2 / C.k };
    } else {
      const M = G.mundo;
      B = { id: 'mundo', w: M.w, h: M.h, ts: M.paises.map(t => ({ id: t.id, n: t.n, r: CONT[t.k] || t.k, d: t.d, c: t.c })), vecinos: [], rios: [], capitales: [], p: pm };
    }
    B.por = {};
    for (const t of B.ts) { Object.assign(t, medida(t.d)); B.por[t.id] = t; }
    return (BASES[nombre] = B);
  }
  const nombre = (b, id) => { const B = base(b); return B.por[id]?.n || (B.capitales.find(c => c.n === id) || {}).n || String(id ?? ''); };
  // Un lugar → punto del lienzo: id de territorio (su centro), capital, [x, y] o { lon, lat }.
  function punto(b, ref) {
    const B = base(b);
    if (ref == null) return null;
    if (Array.isArray(ref) && typeof ref[0] === 'number') return ref;
    if (typeof ref === 'object') {
      if (ref.p) return punto(b, ref.p);
      if (ref.en != null) return punto(b, ref.en);
      if (ref.dep != null) return punto(b, ref.dep);
      if (ref.lon != null) return B.p(ref.lon, ref.lat);
      if (ref.x != null) return [ref.x, ref.y];
      return null;
    }
    if (B.por[ref]) return B.por[ref].c;
    const cap = B.capitales.find(c => c.n === ref);
    return cap ? cap.p : null;
  }

  // ── cajas (lo que se ve) ──────────────────────────────────────────────────────────────────────────────────────────────
  const CAJAS_MUNDO = { suramerica: [-92, 14, -30, -57], america: [-170, 74, -30, -57], norteamerica: [-170, 74, -50, 8], caribe: [-92, 27, -58, 6],
    centroamerica: [-95, 24, -75, 6], europa: [-25, 71, 45, 34], africa: [-20, 38, 55, -36], asia: [25, 78, 150, -12], oceania: [105, 6, 180, -48],
    oriente: [24, 43, 66, 11], mundo: [-180, 84, 180, -60] };
  function cajaLonLat([lo0, la1, lo1, la0]) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
      const [x, y] = pm(lo0 + (lo1 - lo0) * i / 6, la0 + (la1 - la0) * j / 6);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    return [x0, y0, x1 - x0, y1 - y0];
  }
  const union = bbs => { const x0 = Math.min(...bbs.map(b => b[0])), y0 = Math.min(...bbs.map(b => b[1])), x1 = Math.max(...bbs.map(b => b[0] + b[2])), y1 = Math.max(...bbs.map(b => b[1] + b[3])); return [x0, y0, x1 - x0, y1 - y0]; };
  const holgura = (c, k = 0.12) => [c[0] - c[2] * k, c[1] - c[3] * k, c[2] * (1 + 2 * k), c[3] * (1 + 2 * k)];
  function cajaDe(b, c) {
    const B = base(b), todo = [0, 0, B.w, B.h];
    if (c == null || c === 'colombia' || c === 'mundo' || c === 'todo') return B.id === 'mundo' && c !== 'todo' ? cajaLonLat(CAJAS_MUNDO.mundo) : todo;
    if (Array.isArray(c) && c.length === 4 && c.every(v => typeof v === 'number')) return c;
    if (typeof c === 'string' && B.id === 'mundo' && CAJAS_MUNDO[slug(c).replace(/-/g, '')]) return cajaLonLat(CAJAS_MUNDO[slug(c).replace(/-/g, '')]);
    if (typeof c === 'string' && B.id === 'colombia' && REGIONES.includes(c)) {
      if (c === 'Insular') return holgura(B.sai, 0.05);
      return holgura(union(B.ts.filter(t => t.r === c && t.id !== 'CO-SAP').map(t => t.bb)), 0.08);
    }
    const ids = [].concat(c).filter(id => B.por[id]);
    if (ids.length) return holgura(union(ids.map(id => B.por[id].bb)), ids.length === 1 ? 0.6 : 0.15);
    const pts = [].concat(c).map(x => punto(b, x)).filter(Boolean);
    if (pts.length) return holgura(union(pts.map(p => [p[0], p[1], 0, 0])), 0.5);
    return todo;
  }
  // Ajusta una caja a una proporción (ancho/alto) sin cortar lo pedido, con un mínimo para no acercar de más.
  function ajusta(B, c, ar) {
    let [x, y, w, h] = c;
    const min = B.w * (B.id === 'mundo' ? 0.06 : 0.1);
    if (w < min) { x -= (min - w) / 2; w = min; }
    if (h < min / (ar || 1)) { y -= (min / (ar || 1) - h) / 2; h = min / (ar || 1); }
    if (!ar) ar = Math.max(0.72, Math.min(1.75, w / h));
    if (w / h < ar) { const nw = h * ar; x -= (nw - w) / 2; w = nw; } else { const nh = w / ar; y -= (nh - h) / 2; h = nh; }
    return [r1(x), r1(y), r1(w), r1(h)];
  }

  // ── iconos de las marcas (24 × 24, de trazo) ─────────────────────────────────────────────────────────────────────────
  const ICONOS = {
    batalla: 'M5 5l14 14M19 5L5 19M4 8l4-4M16 4l4 4M4 16l4 4M20 16l-4 4', ciudad: 'M4 20V10l5-3v13M9 20V5l6 3v12M15 20v-8l5 2v6M3 20h18',
    puerto: 'M12 4v16M8 8h8M5 13a7 7 0 0 0 14 0M12 4a1.5 1.5 0 1 0 0 .1', mina: 'M4 20l7-12M14 4l6 6-3 3-6-6zM3 20h8',
    cafe: 'M12 3c-4 3-4 15 0 18M12 3c4 3 4 15 0 18M7 7c3 1 7 1 10 0', barco: 'M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6', bandera: 'M5 21V4M5 4h12l-3 4 3 4H5',
    estrella: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z', fabrica: 'M3 20V11l5 3v-3l5 3V6h4v14zM3 20h18', pueblo: 'M4 12l8-7 8 7M6 10v10h12V10M10 20v-5h4v5',
  };

  // ── el dibujo ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  let serie = 0;
  const opciones = o => {
    const col = (o.base || 'colombia') !== 'mundo';
    return { relieve: col, rios: col, capitales: false, regiones: false, rotulos: true, mares: true, rosa: true, escala: col, ...o };
  };
  // Lo fijo del mapa (mar, costa, territorios, relieve, ríos). Las capas que dependen del acercamiento van en «din».
  function fijo(B, o, P) {
    const vbFull = [-B.w, -B.h, B.w * 3, B.h * 3];
    const defs = [];
    defs.push(`<linearGradient id="${P}-mar" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" class="scm-mar0"/><stop offset="1" class="scm-mar1"/></linearGradient>`);
    defs.push(`<g id="${P}-tierra">${B.ts.map(t => `<path id="${P}-t-${t.id}" d="${t.d}"/>`).join('')}</g>`);
    // Un clipPath no acepta <use> de un grupo: va un <use> por contorno.
    const usos = B.ts.map(t => `<use href="#${P}-t-${t.id}"/>`).join('');
    defs.push(`<clipPath id="${P}-ct">${usos}</clipPath>`);
    if (B.vecinos.length) defs.push(`<g id="${P}-vec">${B.vecinos.map((v, i) => `<path id="${P}-v-${i}" d="${v.d}"/>`).join('')}</g><clipPath id="${P}-cv">${usos}${B.vecinos.map((_, i) => `<use href="#${P}-v-${i}"/>`).join('')}</clipPath>`);
    if (o.relieve && B.altura) {
      defs.push(`<filter id="${P}-alt" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="a"/>`
        + `<feComponentTransfer in="a" result="b"><feFuncA type="gamma" amplitude="1" exponent="1.5" offset="0"/></feComponentTransfer><feFlood class="scm-alt-tinta"/><feComposite in2="b" operator="in"/></filter>`);
    }
    let h = `<defs>${defs.join('')}</defs>`;
    h += `<rect class="scm-mar" x="${vbFull[0]}" y="${vbFull[1]}" width="${vbFull[2]}" height="${vbFull[3]}" fill="url(#${P}-mar)"/>`;
    if (B.id === 'mundo') {   // retícula de meridianos y paralelos cada 30°
      const ls = [];
      for (let lon = -180; lon <= 180; lon += 30) ls.push('M' + Array.from({ length: 19 }, (_, i) => pm(lon, -60 + i * (144 / 18)).map(r1).join(',')).join('L'));
      for (let lat = -60; lat <= 60; lat += 30) ls.push('M' + Array.from({ length: 37 }, (_, i) => pm(-180 + i * 10, lat).map(r1).join(',')).join('L'));
      h += `<path class="scm-grat" d="${ls.join('')}"/>`;
    }
    if (B.sai) h += `<rect class="scm-recuadro" x="${B.sai[0]}" y="${B.sai[1]}" width="${B.sai[2]}" height="${B.sai[3]}" rx="2"/>`;
    // Costa doble: dos trazos del mar claro por fuera de la tierra (los cubre el relleno por dentro).
    const costa = `<use href="#${P}-tierra"/>${B.vecinos.length ? `<use href="#${P}-vec"/>` : ''}`;
    h += `<g class="scm-costa2">${costa}</g><g class="scm-costa1">${costa}</g>`;
    if (B.vecinos.length) h += `<g class="scm-vecinos">${B.vecinos.map(v => `<path d="${v.d}" data-vec="${v.id}"/>`).join('')}</g>`;
    const cls = o.clases || {};
    const reg = t => (o.regiones && t.r ? ` r-${slug(t.r)}` : '');
    h += `<g class="scm-ts">${B.ts.map(t => `<use href="#${P}-t-${t.id}" data-id="${t.id}" class="scm-t${reg(t)}${cls[t.id] ? ` ${cls[t.id]}` : ''}"/>`).join('')}</g>`;
    if (o.relieve && B.altura) h += `<image class="scm-altura" href="${B.altura}" x="0" y="0" width="${B.w}" height="${B.h}" preserveAspectRatio="none" filter="url(#${P}-alt)" clip-path="url(#${P}-ct)"/>`;
    if (o.relieve && B.relieve) h += `<image class="scm-relieve" href="${B.relieve}" x="0" y="0" width="${B.w}" height="${B.h}" preserveAspectRatio="none" clip-path="url(#${P}-cv)"/>`;
    h += `<g class="scm-bordes">${B.ts.map(t => `<use href="#${P}-t-${t.id}" data-id="${t.id}" class="scm-b${cls[t.id] ? ` ${cls[t.id]}` : ''}"/>`).join('')}</g>`;
    if (B.vecinos.length) h += `<g class="scm-vborde">${B.vecinos.map(v => `<path d="${v.d}"/>`).join('')}</g>`;
    if (o.rios && B.rios.length) h += `<g class="scm-rios">${B.rios.map(r => `<path d="${r.d}"><title>${esc(r.n)}</title></path>`).join('')}</g>`;
    return h;
  }

  // Rótulos sin pisarse: primero los forzados, luego los grandes; un nombre que no cabe en su territorio no sale (sale al acercar).
  function rotulos(B, vb, u, o) {
    const out = [], puestos = [], fs = (B.id === 'mundo' ? 11 : 10.5) * u;
    const choca = (r, pad = 2 * u) => puestos.some(q => r[0] < q[0] + q[2] + pad && r[0] + r[2] + pad > q[0] && r[1] < q[1] + q[3] + pad && r[1] + r[3] + pad > q[1]);
    const dentro = (x, y) => x > vb[0] && x < vb[0] + vb[2] && y > vb[1] && y < vb[1] + vb[3];
    const lineas = n => { if (n.length <= 11 || !/\s/.test(n)) return [n]; const ws = n.split(' '); let best = [n], bd = Infinity; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), d = Math.max(a.length, b.length); if (d < bd) { bd = d; best = [a, b]; } } return best; };
    const caja = (x, y, ls) => { const w = Math.max(...ls.map(l => l.length)) * fs * 0.56, h = ls.length * fs * 1.08; return [x - w / 2, y - h / 2, w, h]; };
    const txt = (x, y, ls, cls = '') => `<text class="scm-rot${cls}" x="${r1(x)}" y="${r1(y - (ls.length - 1) * fs * 0.54)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.32 * 100) / 100}px">${ls.map((l, i) => `<tspan x="${r1(x)}" dy="${i ? r1(fs * 1.08 * 100) / 100 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
    // Las cosas ya dibujadas (marcas, lugares) ocupan sitio.
    (o.ocupa || []).forEach(r => puestos.push(r));
    const forz = new Set(o.nombres || []);
    const lista = B.ts.filter(t => dentro(t.c[0], t.c[1]) && (o.sai !== false || t.id !== 'CO-SAP')).sort((a, b) => (forz.has(b.id) - forz.has(a.id)) || b.area - a.area);
    for (const t of lista) {
      const n = B.id === 'colombia' && t.id === 'CO-SAP' ? 'San Andrés' : t.n, ls = lineas(n), r = caja(t.c[0], t.c[1], ls);
      const cabe = r[2] <= t.bb[2] * 1.1 && r[3] <= t.bb[3] * 1.05;
      if (forz.has(t.id)) {
        if (cabe && !choca(r)) { puestos.push(r); out.push(txt(t.c[0], t.c[1], ls, ' f')); continue; }
        // Fuera de su territorio, con una línea guía.
        const d = Math.max(t.bb[2], t.bb[3]) / 2 + 14 * u;
        for (const [dx, dy] of [[1, -0.6], [-1, -0.6], [1, 0.6], [-1, 0.6], [0, -1], [0, 1]]) {
          const x = t.c[0] + dx * d, y = t.c[1] + dy * d, q = caja(x, y, ls);
          if (!choca(q) && dentro(x, y)) {
            puestos.push(q);
            out.push(`<path class="scm-guia" d="M${r1(t.c[0])},${r1(t.c[1])}L${r1(x - Math.sign(dx) * q[2] / 2)},${r1(y)}"/>` + txt(x, y, ls, ' f'));
            break;
          }
        }
        continue;
      }
      if (o.rotulos === false || !cabe || choca(r)) continue;
      puestos.push(r); out.push(txt(t.c[0], t.c[1], ls));
    }
    return out.join('');
  }
  function mares(B, u) {
    const fs = 10 * u, t = (x, y, s, rot = 0) => `<text class="scm-agua" x="${r1(x)}" y="${r1(y)}" style="font-size:${r1(fs * 100) / 100}px"${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ''}>${esc(s)}</text>`;
    if (B.id === 'colombia') return t(...B.p(-75.2, 12.35), 'Mar Caribe') + t(...B.p(-78.5, 3.2), 'Océano Pacífico', -62);
    return t(...pm(-38, 22), 'Océano Atlántico') + t(...pm(-128, 6), 'Océano Pacífico') + t(...pm(78, -22), 'Océano Índico');
  }
  function rosa(vb, u) {
    const s = 16 * u, x = vb[0] + vb[2] - s * 1.4, y = vb[1] + s * 1.6;
    return `<g class="scm-rosa" transform="translate(${r1(x)} ${r1(y)}) scale(${r1(s / 10 * 1000) / 1000})"><circle r="8.5" class="scm-rosa-aro"/><path d="M0-9L2.4 0H-2.4Z" class="scm-rosa-n"/><path d="M0 9L2.4 0H-2.4Z" class="scm-rosa-s"/><path d="M-6 0H6" class="scm-rosa-l"/><text y="-11" font-size="7.5" class="scm-rosa-t">N</text></g>`;
  }
  function escalaG(B, vb, u) {
    if (!B.kmU) return '';
    const anchoKm = vb[2] * B.kmU * 0.28, pasos = [25, 50, 100, 200, 300, 500], km = pasos.reduce((a, p) => (p <= anchoKm ? p : a), 25), w = km / B.kmU;
    const x = vb[0] + 12 * u, y = vb[1] + vb[3] - 12 * u, fs = 9.5 * u;
    return `<g class="scm-escala"><rect x="${r1(x)}" y="${r1(y - 3 * u)}" width="${r1(w / 2)}" height="${r1(3 * u)}" class="a"/><rect x="${r1(x + w / 2)}" y="${r1(y - 3 * u)}" width="${r1(w / 2)}" height="${r1(3 * u)}" class="b"/>`
      + `<text x="${r1(x)}" y="${r1(y - 6 * u)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.3 * 100) / 100}px">0</text><text x="${r1(x + w)}" y="${r1(y - 6 * u)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.3 * 100) / 100}px" text-anchor="middle">${km} km</text></g>`;
  }
  // Curva suave por puntos (Catmull-Rom).
  function curva(pts) {
    if (pts.length < 2) return '';
    let d = `M${pts[0].map(r1).join(',')}`;
    if (pts.length === 2) {   // un tramo: un arco suave
      const [a, b] = pts, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
      return `${d}Q${r1(mx - dy * 0.14)},${r1(my + dx * 0.14)} ${b.map(r1).join(',')}`;
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)},${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)},${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2.map(r1).join(',')}`;
    }
    return d;
  }
  // Punta de flecha en p, mirando de q a p.
  const punta = (p, q, u, cls = '') => { const a = Math.atan2(p[1] - q[1], p[0] - q[0]), s = 6 * u, f = (k, l) => `${r1(p[0] + Math.cos(a + k) * l)},${r1(p[1] + Math.sin(a + k) * l)}`; return `<path class="scm-punta${cls}" d="M${f(0, s * 0.4)}L${f(2.6, s)}L${f(-2.6, s)}Z"/>`; };
  function rutaSVG(B, ruta, u, nueva) {
    const pts = (ruta.por || ruta).map(x => punto(B.id, x)).filter(Boolean);
    if (pts.length < 2) return '';
    const d = curva(pts), k = ruta.k || 1;
    // La punta va al final, mirando por donde llega la curva (un punto un poco antes en la misma curva).
    const a = pts[pts.length - 2], b = pts[pts.length - 1];
    const q = pts.length === 2 ? [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.14, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.14] : a;
    return `<g class="scm-ruta k${k}${nueva ? ' nueva' : ''}"><path class="scm-ruta-halo" d="${d}"/><path class="scm-ruta-l" d="${d}" pathLength="1"/>${ruta.flecha === false ? '' : punta(b, q, u)}</g>`;
  }
  function marcaSVG(B, m, u, nueva) {
    const p = punto(B.id, m);
    if (!p) return '';
    const s = 1.1 * u, ico = ICONOS[m.icono];
    const pin = ico
      ? `<g class="scm-pin${m.k ? ` k${m.k}` : ''}" transform="translate(${r1(p[0])} ${r1(p[1])}) scale(${r1(s * 1000) / 1000})"><path class="scm-pin-gota" d="M0 0C-3 -6 -9 -9 -9 -16a9 9 0 0 1 18 0c0 7-6 10-9 16z"/><g transform="translate(-6 -22) scale(.5)"><path class="scm-pin-ico" d="${ico}"/></g></g>`
      : `<circle class="scm-punto${m.k ? ` k${m.k}` : ''}" cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(4 * u * 100) / 100}"/>`;
    const fs = 10.5 * u, dy = ico ? -27 * u : -7 * u;
    const t = m.t ? `<text class="scm-rot m" x="${r1(p[0])}" y="${r1(p[1] + dy)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.34 * 100) / 100}px">${esc(m.t)}</text>` : '';
    const f = m.fecha ? `<g class="scm-fecha"><rect x="${r1(p[0] - String(m.fecha).length * fs * 0.33 - 3 * u)}" y="${r1(p[1] + dy - fs * 2.2)}" width="${r1(String(m.fecha).length * fs * 0.66 + 6 * u)}" height="${r1(fs * 1.3)}" rx="${r1(fs * 0.4)}"/><text x="${r1(p[0])}" y="${r1(p[1] + dy - fs * 1.2)}" style="font-size:${r1(fs * 0.86 * 100) / 100}px">${esc(m.fecha)}</text></g>` : '';
    return `<g class="scm-marca${nueva ? ' nueva' : ''}">${pin}${t}${f}</g>`;
  }
  // El recuadro de San Andrés solo tiene sentido con el país entero a la vista (o al mirar la región Insular).
  const conRecuadro = (B, vb) => !!B.sai && (vb[2] >= B.w * 0.75 || (vb[0] < B.sai[0] + B.sai[2] && vb[1] < B.sai[1] + B.sai[3] && vb[2] < B.sai[2] * 2.5));
  const enRecuadro = (B, q) => !!B.sai && q[0] >= B.sai[0] && q[0] <= B.sai[0] + B.sai[2] && q[1] >= B.sai[1] && q[1] <= B.sai[1] + B.sai[3];
  // Lo que cambia con el acercamiento: capitales, rutas, marcas, rótulos, mares, rosa y escala.
  function capaDin(B, o, vb, u, extra = {}) {
    let h = '';
    const sai = conRecuadro(B, vb);
    if (o.mares) h += mares(B, u);
    if (o.capitales && B.capitales.length) {
      const caps = B.capitales.filter(c => sai || !enRecuadro(B, c.p));
      h += caps.map(c => (c.k === 0
        ? `<g class="scm-cap0"><circle cx="${c.p[0]}" cy="${c.p[1]}" r="${r1(4.2 * u * 100) / 100}"/><circle cx="${c.p[0]}" cy="${c.p[1]}" r="${r1(1.8 * u * 100) / 100}" class="c"/></g>`
        : `<circle class="scm-cap" cx="${c.p[0]}" cy="${c.p[1]}" r="${r1(2.2 * u * 100) / 100}"/>`)).join('');
      if (o.capitales === 'nombres') h += caps.map(c => `<text class="scm-rot c" x="${r1(c.p[0] + 4 * u)}" y="${r1(c.p[1] + 3.2 * u)}" style="font-size:${r1(9.5 * u * 100) / 100}px;stroke-width:${r1(3 * u * 100) / 100}px">${esc(c.n)}</text>`).join('');
    }
    const nuevas = extra.nuevas || {};
    (o.rutas || []).forEach((r, i) => { h += rutaSVG(B, r, u, nuevas.rutas?.includes(i)); });
    if (extra.antes) h += extra.antes(u);
    const ocupa = [];
    (o.marcas || []).forEach((m, i) => {
      h += marcaSVG(B, m, u, nuevas.marcas?.includes(i));
      const p = punto(B.id, m);
      if (p && m.t) ocupa.push([p[0] - m.t.length * 3 * u, p[1] - (m.icono ? 34 : 14) * u, m.t.length * 6 * u, 12 * u]);
    });
    if (o.rotulos !== false || (o.nombres || []).length) h += rotulos(B, vb, u, { ...o, sai, ocupa: [...ocupa, ...(extra.ocupa ? extra.ocupa(u) : [])] });
    if (extra.despues) h += extra.despues(u);
    if (o.rosa) h += rosa(vb, u);
    if (o.escala) h += escalaG(B, vb, u);
    return h;
  }

  function carta(o = {}) {
    o = opciones(o);
    const B = base(o.base), P = `scm${++serie}`, vb = ajusta(B, cajaDe(B.id, o.caja), o.aspecto), u = vb[2] / (o.ancho || 340);
    const pintado = !!o.regiones || Object.values(o.clases || {}).some(c => /[kq]\d/.test(c));
    return `<svg class="scm-svg${B.sai && !conRecuadro(B, vb) ? ' sin-sai' : ''}${pintado ? ' pintado' : ''}" viewBox="${vb.join(' ')}" role="img" aria-label="${esc(o.alt || (B.id === 'mundo' ? 'Mapa del mundo' : 'Mapa de Colombia'))}" data-base="${B.id}">${fijo(B, o, P)}<g class="scm-din">${capaDin(B, o, vb, u)}</g></svg>`;
  }

  // ── el mapa vivo ──────────────────────────────────────────────────────────────────────────────────────────────────────
  const quieto = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function monta(host, o0 = {}) {
    let o = opciones(o0);
    const B = base(o.base), P = `scm${++serie}`;
    const c0 = cajaDe(B.id, o.caja), ar = o.aspecto || Math.max(0.72, Math.min(1.75, c0[2] / c0[3]));
    let vb = ajusta(B, c0, ar), anim = 0, extra = {};
    const el = document.createElement('div');
    el.className = 'scm-mapa';
    el.style.setProperty('--scm-ar', String(r1(ar * 1000) / 1000));
    el.innerHTML = `<svg class="scm-svg" viewBox="${vb.join(' ')}" role="img" aria-label="${esc(o.alt || (B.id === 'mundo' ? 'Mapa del mundo' : 'Mapa de Colombia'))}" data-base="${B.id}">${fijo(B, o, P)}<g class="scm-din"></g></svg>`;
    host.appendChild(el);
    const svg = el.firstChild, din = svg.querySelector('.scm-din');
    svg.classList.toggle('pintado', !!o.regiones || Object.values(o.clases || {}).some(c => /[kq]\d/.test(c)));
    const ancho = () => svg.clientWidth || svg.getBoundingClientRect().width || o.ancho || 340;
    const u = () => vb[2] / ancho();
    const dib = (nuevas) => { svg.classList.toggle('sin-sai', !!B.sai && !conRecuadro(B, vb)); din.innerHTML = capaDin(B, o, vb, u(), { ...extra, nuevas }); };
    const fija = v => { vb = v; svg.setAttribute('viewBox', v.map(r1).join(' ')); };
    const tPath = id => svg.querySelector(`#${P}-t-${CSS.escape(id)}`);
    const api = {
      el, svg, B, P,
      get vb() { return vb; },
      opciones: () => o,
      // Cambia capas u opciones (marcas, rutas, nombres…) y redibuja lo que depende de ellas.
      pon(cambios, nuevas) { o = { ...o, ...cambios }; dib(nuevas); },
      extra(e) { extra = e || {}; dib(); },
      dib,
      // Mueve la cámara a una caja con un recorrido suave (con «reducir movimiento», salta).
      camara(caja, ms = 1100, done) {
        cancelAnimationFrame(anim);
        const v1 = ajusta(B, cajaDe(B.id, caja), ar), v0 = vb.slice();
        if (quieto() || !ms || typeof requestAnimationFrame !== 'function') { fija(v1); dib(); done?.(); return () => {}; }
        let t0 = 0;
        const paso = t => {
          t0 ||= t;
          const k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
          fija(v0.map((a, i) => a + (v1[i] - a) * e));
          if (k < 1) anim = requestAnimationFrame(paso); else { dib(); done?.(); }
        };
        anim = requestAnimationFrame(paso);
        return () => cancelAnimationFrame(anim);
      },
      clase(id, cls, on = true) { svg.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach(x => x.classList.toggle(cls, on)); },
      limpia(re = /^(on|sel|mal|atenua|k\d|q\d)$/) { svg.querySelectorAll('[data-id]').forEach(x => [...x.classList].forEach(c => re.test(c) && x.classList.remove(c))); },
      // Pinta varios a la vez: { id: 'k1' | 'on' | … }, quitando las clases de estado anteriores.
      pinta(mapa) {
        api.limpia();
        for (const [id, c] of Object.entries(mapa || {})) String(c).split(/\s+/).filter(Boolean).forEach(k => api.clase(id, k));
        svg.classList.toggle('pintado', !!o.regiones || Object.values(mapa || {}).some(c => /[kq]\d/.test(c)));   // con colores, las alturas se apagan
      },
      // Coordenadas del lienzo desde las del dedo (el marco y la caja tienen la misma proporción).
      aMapa(cx, cy) { const r = svg.getBoundingClientRect(); return [vb[0] + (cx - r.left) / r.width * vb[2], vb[1] + (cy - r.top) / r.height * vb[3]]; },
      aPantalla(x, y) { const r = svg.getBoundingClientRect(); return [r.left + (x - vb[0]) / vb[2] * r.width, r.top + (y - vb[1]) / vb[3] * r.height]; },
      enPunto(x, y) {
        const pt = typeof DOMPoint === 'function' ? new DOMPoint(x, y) : { x, y };
        const sinSai = svg.classList.contains('sin-sai');
        for (const t of B.ts) {
          if (sinSai && t.id === 'CO-SAP') continue;
          const [bx, by, bw, bh] = t.bb;
          if (x < bx || x > bx + bw || y < by || y > by + bh) continue;
          const pa = tPath(t.id);
          try { if (pa?.isPointInFill(pt)) return t.id; } catch (_) { /* navegador viejo */ }
        }
        return null;
      },
      // Territorios a menos de rpx píxeles del punto (el de debajo primero).
      cerca(x, y, rpx = 14) {
        const r = rpx * u(), vistos = [], debajo = api.enPunto(x, y);
        if (debajo) vistos.push(debajo);
        for (let k = 0; k < 8; k++) {
          const a = k * Math.PI / 4, id = api.enPunto(x + Math.cos(a) * r, y + Math.sin(a) * r);
          if (id && !vistos.includes(id)) vistos.push(id);
        }
        return vistos;
      },
      chico: id => { const t = B.por[id]; return !t || Math.min(t.bb[2], t.bb[3]) / u() < 26; },
      destroy() { cancelAnimationFrame(anim); el.remove(); },
    };
    dib();
    // Al cambiar el ancho, los rótulos se recalculan con su tamaño en pantalla.
    let ro = null, w0 = 0;
    if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(() => { const w = ancho(); if (Math.abs(w - w0) > 4) { w0 = w; dib(); } }); ro.observe(svg); }
    const d0 = api.destroy; api.destroy = () => { ro?.disconnect(); d0(); };
    return api;
  }

  // ── tocar un territorio en el celular: lupa al arrastrar y elección cuando hay varios pequeños ─────────────────────────
  // Lupa: un círculo sobre el dedo con el mapa aumentado y una cruz; dice el nombre de lo que hay debajo.
  function lupa(m) {
    let el = null, clon = null, rot = null;
    return {
      ver(cx, cy) {
        const [x, y] = m.aMapa(cx, cy), zk1 = typeof zk === 'function' ? zk() : 1;
        if (!el) {
          el = document.createElement('div'); el.className = 'scm-lupa'; el.setAttribute('aria-hidden', 'true');
          clon = m.svg.cloneNode(true); clon.removeAttribute('role'); clon.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
          // El clon usa las definiciones del original (mismos ids): solo le faltan los <defs>, que se quedan.
          el.appendChild(clon); rot = document.createElement('span'); rot.className = 'scm-lupa-n'; el.appendChild(rot);
          document.body.appendChild(el);
        }
        const R = (m.vb[2] / (m.svg.clientWidth || 340)) * 30;   // 60 px de diámetro de mapa en 120 px de lupa: ×2
        clon.setAttribute('viewBox', `${r1(x - R)} ${r1(y - R)} ${r1(2 * R)} ${r1(2 * R)}`);
        const arriba = cy / zk1 > 150;
        el.style.left = `${cx / zk1}px`; el.style.top = `${cy / zk1 + (arriba ? -96 : 96)}px`;
        const id = m.enPunto(x, y); rot.textContent = id ? nombre(m.B.id, id) : '';
        rot.hidden = !id;
        return id;
      },
      quita() { el?.remove(); el = null; clon = null; },
    };
  }
  // Elección entre territorios cercanos (botones de 44 px) cuando el toque cae sobre algo pequeño.
  function eleccion(m, cx, cy, ids, cb) {
    m.el.querySelector('.scm-elige')?.remove();
    const r = m.el.getBoundingClientRect(), zk1 = typeof zk === 'function' ? zk() : 1;
    const box = document.createElement('div');
    box.className = 'scm-elige'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '¿Cuál quisiste tocar?');
    box.innerHTML = `<span class="scm-elige-t">¿Cuál?</span>${ids.slice(0, 6).map(id => `<button type="button" data-elige="${esc(id)}">${esc(nombre(m.B.id, id))}</button>`).join('')}<button type="button" class="scm-elige-x" data-elige="" aria-label="Cerrar">×</button>`;
    m.el.appendChild(box);
    const bw = box.offsetWidth || 180, bh = box.offsetHeight || 120;
    const x = Math.max(4, Math.min((cx - r.left) / zk1 - bw / 2, r.width / zk1 - bw - 4)), y = Math.max(4, Math.min((cy - r.top) / zk1 + 14, r.height / zk1 - bh - 4));
    box.style.left = `${x}px`; box.style.top = `${y}px`;
    box.querySelector('button')?.focus?.({ preventScroll: true });
    box.onclick = e => { const b = e.target.closest('[data-elige]'); if (!b) return; e.stopPropagation(); box.remove(); if (b.dataset.elige) cb(b.dataset.elige); };
  }
  // Escucha toques y arrastres sobre el mapa: cb(id, [x, y]) con el territorio elegido (o null) y el punto del lienzo.
  //   o.solo: ids que se pueden elegir (los demás no cuentan); o.punto: también avisa toques en el mar (id null).
  function escucha(m, cb, o = {}) {
    const lu = lupa(m);
    let d = null, recien = false;
    const vale = id => id && (!o.solo || o.solo.includes(id));
    const down = e => { if (m.el.dataset.lock || (e.button != null && e.button > 0) || e.target.closest('.scm-elige')) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, mov: false }; };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 9) { d.mov = true; try { m.svg.setPointerCapture(d.id); } catch (_) { /* sin captura */ } }
      if (!d.mov) return;
      e.preventDefault(); lu.ver(e.clientX, e.clientY);
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null; lu.quita();
      if (e.type === 'pointercancel') return;
      const p = m.aMapa(e.clientX, e.clientY);
      recien = true; setTimeout(() => { recien = false; }, 60);
      if (was.mov) { const id = m.enPunto(...p); if (vale(id)) cb(id, p); else if (o.punto) cb(null, p); return; }
      const ids = m.cerca(p[0], p[1], 15).filter(vale);
      if (!ids.length) { if (o.punto) cb(null, p); return; }
      const debajo = m.enPunto(...p);
      if (ids.length === 1 || (vale(debajo) && !ids.some(m.chico))) cb(vale(debajo) ? debajo : ids[0], p);
      else eleccion(m, e.clientX, e.clientY, ids, id => cb(id, B_centro(m, id)));
    };
    const key = e => { const t = e.target.closest?.('[data-id].scm-t'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const id = t.dataset.id; if (vale(id)) cb(id, B_centro(m, id)); } };
    m.svg.addEventListener('pointerdown', down); m.svg.addEventListener('pointermove', move); m.svg.addEventListener('pointerup', up); m.svg.addEventListener('pointercancel', up);
    m.svg.addEventListener('keydown', key);
    // Con teclado: los territorios que se pueden elegir reciben el foco.
    m.svg.querySelectorAll('.scm-t').forEach(t => { if (vale(t.dataset.id)) { t.setAttribute('tabindex', '0'); t.setAttribute('role', 'button'); t.setAttribute('aria-label', nombre(m.B.id, t.dataset.id)); } });
    return { recien: () => recien, lupa: lu, quita() { lu.quita(); m.svg.removeEventListener('pointerdown', down); m.svg.removeEventListener('pointermove', move); m.svg.removeEventListener('pointerup', up); m.svg.removeEventListener('pointercancel', up); m.svg.removeEventListener('keydown', key); } };
  }
  const B_centro = (m, id) => m.B.por[id]?.c || null;

  // ── piezas comunes de los juegos ──────────────────────────────────────────────────────────────────────────────────────
  const caja = (host, cls) => { const b = document.createElement('div'); b.className = `scm ${cls}`; host.appendChild(b); return b; };
  const pregunta = q => (q ? `<p class="scm-q">${fmt(q)}</p>` : '');
  const capasDe = p => ({ base: p.base, caja: p.caja, ...(p.capas || {}) });
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const semilla = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return h >>> 0; };
  function mezcla(n, sem) {
    let s = (sem >>> 0) || 1;
    const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (n > 1 && a.every((v, i) => v === i)) a.push(a.shift());
    return a;
  }
  // Arrastre de fichas HTML (data-ficha) con fantasma; soltar(i, cx, cy) decide dónde cayó. Al pasar sobre el mapa, sobre(cx, cy).
  function arrastre(b, soltar, sobre, fuera) {
    let d = null, recien = false;
    const down = e => { const fi = e.target.closest('[data-ficha]'); if (!fi || b.dataset.lock || (e.button != null && e.button > 0)) return; d = { fi, id: e.pointerId, x: e.clientX, y: e.clientY, mov: false, g: null }; };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
        d.mov = true; d.g = d.fi.cloneNode(true); d.g.classList.add('scm-fantasma'); d.g.removeAttribute('data-ficha');
        document.body.appendChild(d.g); d.fi.classList.add('alzada');
        try { d.fi.setPointerCapture(d.id); } catch (_) { /* sin captura */ }
      }
      if (!d.mov) return;
      e.preventDefault();
      d.g.style.left = `${e.clientX / (typeof zk === 'function' ? zk() : 1)}px`; d.g.style.top = `${e.clientY / (typeof zk === 'function' ? zk() : 1)}px`;
      d.g.classList.toggle('sobre-mapa', !!sobre?.(e.clientX, e.clientY));
      const tt = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-meta]');
      b.querySelectorAll('.sobre').forEach(x => x !== tt && x.classList.remove('sobre'));
      if (tt && b.contains(tt)) tt.classList.add('sobre');
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null;
      was.g?.remove(); was.fi.classList.remove('alzada'); b.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
      fuera?.();
      if (!was.mov || e.type === 'pointercancel') return;
      recien = true; setTimeout(() => { recien = false; }, 60);
      soltar(+was.fi.dataset.ficha, e.clientX, e.clientY);
    };
    b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
    return { recien: () => recien, quita() { b.removeEventListener('pointerdown', down); b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); } };
  }
  const lista = xs => { const a = xs.filter(Boolean); return a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a.at(-1)}`; };

  // ── sc-ubica ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  // El destino de una ficha: { id } si es un territorio, { p, radio } si es un punto (capital, coordenadas).
  function destino(p, f) {
    const B = base(p.base);
    if (typeof f.a === 'string' && B.por[f.a]) return { id: f.a };
    const pt = punto(B.id, f.a);
    return { p: pt, radio: f.radio || p.radio || B.w * (B.id === 'mundo' ? 0.03 : 0.045) };
  }
  const bienPuesta = (p, f, e) => {
    if (!e) return false;
    const dd = destino(p, f);
    if (dd.id) return e.id === dd.id;
    return !!(dd.p && e.p && Math.hypot(e.p[0] - dd.p[0], e.p[1] - dd.p[1]) <= dd.radio);
  };
  const nomDestino = (p, f) => { const dd = destino(p, f); return dd.id ? nombre(p.base, dd.id) : (typeof f.a === 'string' ? f.a : f.lugar || 'su punto'); };
  const ubica = {
    grade(s, p) {
      const en = s?.en || [], n = p.fichas.length;
      const ok = p.fichas.every((f, i) => bienPuesta(p, f, en[i])) && (p.extra || []).every((_, j) => !en[n + j]);
      return { ok, solution: p.fichas.map(f => `${f.t} → ${nomDestino(p, f)}`).join('; ') };
    },
    solve: p => ({ en: [...p.fichas.map(f => { const dd = destino(p, f); return dd.id ? { id: dd.id, p: base(p.base).por[dd.id].c } : { id: null, p: dd.p }; }), ...(p.extra || []).map(() => null)] }),
    respuesta: p => lista(p.fichas.map(f => nomDestino(p, f))),
    errores: [
      { si: (s, p) => (p.extra || []).some((_, j) => s?.en?.[p.fichas.length + j]), dice: () => 'Una ficha que pusiste no tiene lugar en este mapa: no todo lo que aparece en la lista ocurre o se encuentra aquí. Devuélvela.', ej: p => ({ en: [...ubica.solve(p).en.slice(0, p.fichas.length), ...(p.extra || []).map((_, j) => (j === 0 ? { id: null, p: [10, 10] } : null))] }) },
      { si: (s, p) => p.fichas.some((f, i) => s?.en?.[i] && !bienPuesta(p, f, s.en[i])), dice: (s, p) => { const i = p.fichas.findIndex((f, k) => s.en[k] && !bienPuesta(p, f, s.en[k])); return `«${p.fichas[i].t}» quedó en otro lugar. Fíjate en lo que dice el mapa: la costa, las montañas, los ríos y los vecinos ayudan a ubicarse.`; }, ej: p => ({ en: p.fichas.map((f, i) => (i === 0 ? { id: '__otro', p: [-999, -999] } : ubica.solve(p).en[i])) }) },
      { si: (s, p) => p.fichas.some((_, i) => !s?.en?.[i]), dice: () => 'Todavía falta ubicar alguna ficha: arrástrala hasta su lugar en el mapa o tócala y luego toca el mapa.', ej: p => ({ en: p.fichas.map(() => null) }) },
    ],
    create(host, p, api) {
      const B = base(p.base), fichas = [...p.fichas.map(f => f.t), ...(p.extra || []).map(f => f.t)], n = fichas.length;
      const orden = mezcla(n, semilla(fichas.join('|')));
      const st = { en: Array(n).fill(null) };
      let sel = null, locked = false;
      const b = caja(host, 'scm-ubica');
      b.innerHTML = `${pregunta(p.q)}<div class="scm-lienzo"></div><div class="scm-banco" aria-label="Fichas"></div><ol class="scm-puestas" aria-label="Fichas puestas"></ol>`;
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p) });
      const banco = b.querySelector('.scm-banco'), puestas = b.querySelector('.scm-puestas');
      const num = i => st.en.slice(0, i + 1).filter(Boolean).length;
      const pinta = () => {
        m.limpia();
        st.en.forEach(e => { if (e?.id && B.por[e.id]) m.clase(e.id, locked ? 'on' : 'k1'); });
        // Las fichas puestas: alfileres numerados en el mapa.
        m.extra({
          antes: uu => st.en.map((e, i) => (e?.p ? `<g class="scm-ficha-pin${locked ? ' bien' : ''}" transform="translate(${r1(e.p[0])} ${r1(e.p[1])}) scale(${r1(uu * 1000) / 1000})"><path d="M0 0C-3-6-10-9-10-17a10 10 0 0 1 20 0c0 8-7 11-10 17z"/><text y="-13">${num(i)}</text></g>` : '')).join(''),
          ocupa: uu => st.en.filter(e => e?.p).map(e => [e.p[0] - 10 * uu, e.p[1] - 28 * uu, 20 * uu, 28 * uu]),
        });
        banco.innerHTML = orden.filter(i => !st.en[i]).map(i => `<button type="button" class="scm-ficha${sel === i ? ' sel' : ''}" data-ficha="${i}" aria-pressed="${sel === i}">${fmt(fichas[i])}</button>`).join('')
          || '<span class="scm-vacio">Todas las fichas están en el mapa.</span>';
        puestas.innerHTML = st.en.map((e, i) => (e ? `<li><button type="button" class="scm-puesta" data-ficha="${i}" data-quita="${i}"><b>${num(i)}</b><span>${fmt(fichas[i])}</span><small>${e.id && B.por[e.id] ? esc(B.por[e.id].n) : 'en el mapa'}</small></button></li>` : '')).join('');
        puestas.hidden = !st.en.some(Boolean);
        b.classList.toggle('lleva', sel != null);
        if (locked) b.dataset.lock = '1';
      };
      const listo = () => st.en.filter(Boolean).length >= p.fichas.length;
      const pon = (i, id, pt) => { st.en[i] = { id: id || null, p: pt }; sel = null; api.sfx?.tap?.(); pinta(); api.ready(listo()); };
      const sobreMapa = (cx, cy) => { const r = m.svg.getBoundingClientRect(); return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom; };
      const lu = lupa(m);
      const dr = arrastre(b, (i, cx, cy) => {
        if (locked) return;
        if (!sobreMapa(cx, cy)) { if (st.en[i] && !banco.contains(document.elementFromPoint(cx, cy))) return; st.en[i] = null; pinta(); api.ready(listo()); return; }
        const pt = m.aMapa(cx, cy); pon(i, m.enPunto(...pt), pt);
      }, (cx, cy) => { const s = sobreMapa(cx, cy); if (s) lu.ver(cx, cy); else lu.quita(); return s; }, () => lu.quita());
      const oye = escucha(m, (id, pt) => { if (locked || sel == null) return; pon(sel, id, pt || B.por[id]?.c); }, { punto: true });
      b.addEventListener('click', e => {
        if (locked || dr.recien()) return;
        const q = e.target.closest('[data-quita]');
        if (q) { st.en[+q.dataset.quita] = null; api.sfx?.tap?.(); pinta(); api.ready(listo()); return; }
        const fi = e.target.closest('.scm-banco [data-ficha]');
        if (fi) { const i = +fi.dataset.ficha; sel = sel === i ? null : i; pinta(); }
      });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => JSON.parse(JSON.stringify(st)),
        lock() { locked = true; sel = null; Object.assign(st, ubica.solve(p)); pinta(); },
        destroy() { dr.quita(); oye.quita(); lu.quita(); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: ubica.solve(p), mapa: m }),
      };
    },
  };

  // ── sc-pinta ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const metaIdx = p => Object.fromEntries(Object.entries(p.meta || {}).map(([id, c]) => [id, p.cats.indexOf(c)]));
  const pintaJ = {
    grade(s, p) {
      const c = s?.c || {}, M = metaIdx(p), fijos = p.fijos || {};
      // Cada territorio de la pregunta con su categoría, y nada pintado fuera de ella (los fijos ya vienen pintados).
      const ok = Object.entries(M).every(([id, k]) => c[id] === k) && Object.keys(c).every(id => c[id] == null || id in M || id in fijos);
      return { ok, solution: p.cats.filter(cat => Object.values(p.meta).includes(cat)).map(cat => `${cat}: ${lista(Object.keys(p.meta).filter(id => p.meta[id] === cat).map(id => nombre(p.base, id)))}`).join('; ') };
    },
    solve: p => ({ c: metaIdx(p) }),
    respuesta: p => { const ids = Object.keys(p.meta); return `${nombre(p.base, ids[0])} en ${p.meta[ids[0]]}`; },
    errores: [
      { si: (s, p) => { const M = metaIdx(p); return Object.entries(s?.c || {}).some(([id, k]) => id in M && k !== M[id]); }, dice: () => 'Hay territorios pintados con otra categoría. Vuelve a la leyenda: piensa qué tienen en común los que van juntos y busca dónde quedan en el mapa.', ej: p => { const M = metaIdx(p), id = Object.keys(M)[0]; return { c: { ...M, [id]: (M[id] + 1) % p.cats.length } }; } },
      { si: (s, p) => Object.keys(s?.c || {}).some(id => !(id in (p.meta || {})) && !(id in (p.fijos || {})) && s.c[id] != null), dice: () => 'Pintaste un territorio que no entra en ninguna categoría de esta pregunta. Usa el borrador para dejarlo sin color.', ej: p => ({ c: { ...metaIdx(p), __otro: 0 } }) },
      { si: (s, p) => Object.keys(p.meta || {}).some(id => (s?.c || {})[id] == null), dice: () => 'Faltan territorios por pintar: el contador de abajo dice cuántos van. Elige el color en la leyenda y toca cada uno.', ej: () => ({ c: {} }) },
    ],
    create(host, p, api) {
      const B = base(p.base), fijos = p.fijos || {}, M = metaIdx(p);
      const st = { c: {} };
      let pincel = 0, locked = false;
      const b = caja(host, 'scm-pinta');
      b.innerHTML = `${pregunta(p.q)}<div class="scm-leyenda" role="radiogroup" aria-label="Colores">${p.cats.map((c, i) => `<button type="button" role="radio" class="scm-pincel" data-pincel="${i}"><i class="scm-mues k${i + 1}"></i>${esc(c)}</button>`).join('')}<button type="button" role="radio" class="scm-pincel borra" data-pincel="-1"><i class="scm-mues borra"></i>Borrador</button></div>
        <div class="scm-lienzo"></div><p class="scm-cuenta" aria-live="polite"></p>`;
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p), relieve: p.capas?.relieve ?? B.id === 'colombia', rios: p.capas?.rios ?? false });
      const total = Object.keys(p.meta).length;
      const pinta = () => {
        const mapa = {};
        for (const [id, c] of Object.entries(fijos)) mapa[id] = `k${p.cats.indexOf(c) + 1} fijo`;
        for (const [id, k] of Object.entries(st.c)) if (k != null) mapa[id] = `k${k + 1}`;
        m.pinta(mapa);
        b.querySelectorAll('[data-pincel]').forEach(x => { const on = +x.dataset.pincel === pincel; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
        const n = Object.values(st.c).filter(k => k != null).length;
        b.querySelector('.scm-cuenta').textContent = `Pintados: ${n}${total ? ` · la pregunta tiene ${total}` : ''}`;
        if (locked) b.dataset.lock = '1';
      };
      const solo = B.ts.map(t => t.id).filter(id => !(id in fijos));
      const oye = escucha(m, id => {
        if (locked) return;
        if (pincel < 0 || st.c[id] === pincel) delete st.c[id]; else st.c[id] = pincel;
        api.sfx?.tap?.(); pinta(); api.ready(Object.keys(st.c).length > 0);
      }, { solo });
      b.addEventListener('click', e => { const x = e.target.closest('[data-pincel]'); if (x && !locked) { pincel = +x.dataset.pincel; pinta(); } });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ c: { ...st.c } }),
        lock() { locked = true; st.c = { ...M }; pinta(); },
        destroy() { oye.quita(); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: pintaJ.solve(p), mapa: m }),
      };
    },
  };

  // ── sc-ruta ───────────────────────────────────────────────────────────────────────────────────────────────────────────
  const lugaresDe = p => [...p.lugares, ...(p.extra || [])];
  const nomLugar = (p, id) => (lugaresDe(p).find(l => l.id === id) || {}).t || id;
  const rutaJ = {
    grade: (s, p) => ({ ok: igual(s?.orden || [], p.orden), solution: p.orden.map(id => nomLugar(p, id)).join(' → ') }),
    solve: p => ({ orden: [...p.orden] }),
    respuesta: p => p.orden.map(id => nomLugar(p, id)).join(' → '),
    errores: [
      { si: (s, p) => (s?.orden || []).length > 0 && s.orden[0] !== p.orden[0], dice: () => 'El recorrido no arranca donde empezó la historia. Relee el enunciado: ¿de dónde salieron primero?', ej: p => ({ orden: [...p.orden].reverse() }) },
      { si: (s, p) => (s?.orden || []).some(id => !p.orden.includes(id)), dice: () => 'Tu recorrido pasa por un lugar que no hace parte de esta historia. Deshaz ese tramo.', ej: p => ({ orden: [...p.orden, (p.extra || [])[0]?.id || '__otro'] }) },
      { si: (s, p) => (s?.orden || []).length > 0 && s.orden[0] === p.orden[0] && !igual(s.orden, p.orden) && s.orden.every(id => p.orden.includes(id)) && s.orden.length === p.orden.length, dice: () => 'Arrancas bien, pero el orden cambia en el camino. Ubica cada parada en el tiempo: ¿qué tuvo que pasar antes para llegar a la siguiente?', ej: p => ({ orden: [p.orden[0], ...p.orden.slice(1).reverse()] }) },
      { si: (s, p) => (s?.orden || []).length < p.orden.length && (s?.orden || []).every((id, i) => id === p.orden[i]), dice: () => 'El recorrido va bien pero se queda corto: faltan paradas por unir.', ej: p => ({ orden: p.orden.slice(0, 1) }) },
    ],
    create(host, p, api) {
      const B = base(p.base), L = lugaresDe(p), pts = Object.fromEntries(L.map(l => [l.id, punto(B.id, l.p || l.en || l.dep || l)]));
      const st = { orden: [] };
      let locked = false, nueva = -1;
      const b = caja(host, 'scm-ruta');
      b.innerHTML = `${pregunta(p.q)}<div class="scm-lienzo"></div><div class="scm-acciones"><button type="button" class="scm-btn" data-acc="atras">Deshacer el último tramo</button><button type="button" class="scm-btn" data-acc="borra">Empezar de nuevo</button></div><ol class="scm-paradas" aria-label="Tu recorrido"></ol>`;
      // Sin caja, el mapa encuadra todos los lugares (también los que sobran).
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p), caja: p.caja ?? Object.values(pts).filter(Boolean), rotulos: p.capas?.rotulos ?? false });
      // Rótulo de cada lugar a un lado, sin pisarse.
      const rotular = uu => {
        const ocup = [], out = [];
        for (const l of L) {
          const q = pts[l.id]; if (!q) continue;
          const fs = 11 * uu, w = String(l.t).length * fs * 0.56 + 4 * uu, h = fs * 1.2;
          const ops = [[10, 0, 'start'], [-10, 0, 'end'], [0, -13, 'middle'], [0, 17, 'middle']];
          let pick = ops[0];
          for (const o2 of ops) {
            const x = q[0] + o2[0] * uu - (o2[2] === 'end' ? w : o2[2] === 'middle' ? w / 2 : 0), y = q[1] + o2[1] * uu - h * 0.7;
            const r = [x, y, w, h];
            if (!ocup.some(z => r[0] < z[0] + z[2] && r[0] + r[2] > z[0] && r[1] < z[1] + z[3] && r[1] + r[3] > z[1])) { pick = o2; ocup.push(r); break; }
          }
          const k = st.orden.indexOf(l.id);
          out.push(`<text class="scm-rot l${k >= 0 ? ' en' : ''}" x="${r1(q[0] + pick[0] * uu)}" y="${r1(q[1] + pick[1] * uu + fs * 0.35)}" text-anchor="${pick[2]}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.34 * 100) / 100}px">${esc(l.t)}</text>`);
        }
        return out.join('');
      };
      const pinta = () => {
        const ruta = st.orden.length > 1 ? st.orden.map(id => pts[id]) : null;
        m.extra({
          antes: uu => (ruta ? ruta.slice(1).map((q, i) => rutaSVG(B, { por: [ruta[i], q], k: locked ? 2 : 1 }, uu, i === nueva - 1)).join('') : ''),
          despues: uu => L.map(l => {
            const q = pts[l.id]; if (!q) return '';
            const k = st.orden.indexOf(l.id);
            return `<g class="scm-lugar${k >= 0 ? ' en' : ''}${k === st.orden.length - 1 && k >= 0 ? ' ult' : ''}" data-lugar="${esc(l.id)}" transform="translate(${r1(q[0])} ${r1(q[1])}) scale(${r1(uu * 1000) / 1000})" role="button" tabindex="0" aria-label="${esc(l.t)}${k >= 0 ? `, parada ${k + 1}` : ''}"><circle r="22" class="scm-lugar-toque"/><circle r="${k >= 0 ? 10 : 6.5}" class="scm-lugar-o"/>${k >= 0 ? `<text y="4.2">${k + 1}</text>` : ''}</g>`;
          }).join('') + rotular(uu),
          ocupa: uu => L.map(l => pts[l.id]).filter(Boolean).map(q => [q[0] - 60 * uu, q[1] - 10 * uu, 120 * uu, 20 * uu]),
        });
        b.querySelector('.scm-paradas').innerHTML = st.orden.map((id, i) => `<li><b>${i + 1}</b>${esc(nomLugar(p, id))}</li>`).join('') || '<li class="scm-vacio">Toca el punto donde empieza el recorrido.</li>';
        b.querySelectorAll('[data-acc]').forEach(x => { x.disabled = locked || !st.orden.length; });
        if (locked) b.dataset.lock = '1';
        nueva = -1;
      };
      const toca = id => {
        if (locked || !pts[id]) return;
        const k = st.orden.indexOf(id);
        if (k >= 0) st.orden = st.orden.slice(0, k + 1); else { st.orden.push(id); nueva = st.orden.length - 1; }
        api.sfx?.tap?.(); pinta(); api.ready(st.orden.length > 1);
      };
      // El lugar más cercano al dedo (zona de toque de 22 px).
      const cercano = (cx, cy) => {
        const [x, y] = m.aMapa(cx, cy), uu = m.vb[2] / (m.svg.clientWidth || 340);
        let best = null, bd = 24 * uu;
        for (const l of L) { const q = pts[l.id]; if (!q) continue; const dd = Math.hypot(q[0] - x, q[1] - y); if (dd < bd) { bd = dd; best = l.id; } }
        return best;
      };
      // Tocar un lugar o arrastrar del último lugar al siguiente (la línea sigue al dedo).
      let d = null;
      const down = e => { if (locked || (e.button != null && e.button > 0)) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, mov: false, de: cercano(e.clientX, e.clientY) }; };
      const move = e => {
        if (!d || e.pointerId !== d.id) return;
        if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 9) { d.mov = true; try { m.svg.setPointerCapture(d.id); } catch (_) { /* sin captura */ } }
        if (!d.mov || !d.de) return;
        e.preventDefault();
        const a = pts[d.de], q = m.aMapa(e.clientX, e.clientY);
        let g = m.svg.querySelector('.scm-hilo');
        if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'path'); g.setAttribute('class', 'scm-hilo'); m.svg.appendChild(g); }
        g.setAttribute('d', `M${r1(a[0])},${r1(a[1])}L${r1(q[0])},${r1(q[1])}`);
      };
      const up = e => {
        if (!d || e.pointerId !== d.id) return;
        const was = d; d = null; m.svg.querySelector('.scm-hilo')?.remove();
        if (e.type === 'pointercancel') return;
        const a = cercano(e.clientX, e.clientY);
        if (!was.mov) { if (a) toca(a); return; }
        if (!was.de || !a || a === was.de) return;
        if (!st.orden.length) toca(was.de);
        else if (st.orden.at(-1) !== was.de) toca(was.de);
        toca(a);
      };
      const key = e => { const g = e.target.closest?.('[data-lugar]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toca(g.dataset.lugar); } };
      m.svg.addEventListener('pointerdown', down); m.svg.addEventListener('pointermove', move); m.svg.addEventListener('pointerup', up); m.svg.addEventListener('pointercancel', up); m.svg.addEventListener('keydown', key);
      b.addEventListener('click', e => {
        const x = e.target.closest('[data-acc]'); if (!x || locked) return;
        if (x.dataset.acc === 'atras') st.orden.pop(); else st.orden = [];
        api.sfx?.tap?.(); pinta(); api.ready(st.orden.length > 1);
      });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ orden: [...st.orden] }),
        lock() { locked = true; st.orden = [...p.orden]; pinta(); },
        destroy() { m.svg.removeEventListener('pointerdown', down); m.svg.removeEventListener('pointermove', move); m.svg.removeEventListener('pointerup', up); m.svg.removeEventListener('pointercancel', up); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: rutaJ.solve(p), mapa: m, toca }),
      };
    },
  };

  // ── sc-tematico ───────────────────────────────────────────────────────────────────────────────────────────────────────
  const VEREDICTO = { si: 0, no: 1, falso: 2 };
  const CAJAS_T = ['El mapa lo muestra', 'El mapa no lo dice', 'El mapa lo contradice'];
  const vIdx = v => (typeof v === 'number' ? v : VEREDICTO[v] ?? 0);
  const tematico = {
    grade(s, p) {
      if (p.cumple) {
        const sel = [...(s?.sel || [])].sort(), m = [...p.cumple].sort();
        return { ok: igual(sel, m), solution: lista(p.cumple.map(id => nombre(p.base, id))) };
      }
      const cj = p.cajas || CAJAS_T;
      return { ok: p.afirma.every((a, i) => (s?.en || [])[i] === vIdx(a.v)), solution: p.afirma.map(a => `«${a.t}»: ${cj[vIdx(a.v)].toLowerCase()}`).join('; ') };
    },
    solve: p => (p.cumple ? { sel: [...p.cumple].sort() } : { en: p.afirma.map(a => vIdx(a.v)) }),
    respuesta: p => (p.cumple ? lista(p.cumple.map(id => nombre(p.base, id))) : (p.cajas || CAJAS_T)[vIdx(p.afirma[0].v)].toLowerCase()),
    errores: [
      { si: (s, p) => !p.cumple && p.afirma.some((a, i) => vIdx(a.v) === 1 && s?.en?.[i] === 0), dice: () => 'Una afirmación dice más de lo que muestra el mapa: el mapa solo informa lo que está en su leyenda y su título; las causas, los planes o las opiniones no se ven en él.', ej: p => ({ en: (p.afirma || []).map(a => (vIdx(a.v) === 1 ? 0 : vIdx(a.v))) }) },
      { si: (s, p) => !p.cumple && p.afirma.some((a, i) => vIdx(a.v) === 0 && s?.en?.[i] === 2), dice: () => 'Hay una afirmación que el mapa sí respalda y la marcaste como contradicha. Compara el color de cada territorio con la leyenda antes de decidir.', ej: p => ({ en: (p.afirma || []).map(a => (vIdx(a.v) === 0 ? 2 : vIdx(a.v))) }) },
      { si: (s, p) => !p.cumple && p.afirma.some((a, i) => s?.en?.[i] != null && s.en[i] >= 0 && s.en[i] !== vIdx(a.v)), dice: () => 'Alguna afirmación no está en su caja. Para cada una pregúntate: ¿el color de los territorios lo confirma, lo niega o no dice nada de eso?', ej: p => ({ en: (p.afirma || []).map(a => (vIdx(a.v) + 1) % 3) }) },
      { si: (s, p) => !p.cumple && p.afirma.some((_, i) => s?.en?.[i] == null || s.en[i] < 0), dice: () => 'Falta poner alguna afirmación en una de las cajas.', ej: p => ({ en: (p.afirma || []).map(() => -1) }) },
      { si: (s, p) => !!p.cumple && (s?.sel || []).some(id => !p.cumple.includes(id)), dice: () => 'Marcaste un territorio que no cumple la condición: mira su color y búscalo en la leyenda.', ej: p => ({ sel: [...(p.cumple || []), '__otro'] }) },
      { si: (s, p) => !!p.cumple && p.cumple.some(id => !(s?.sel || []).includes(id)), dice: () => 'Falta marcar territorios que también cumplen la condición. Recorre el mapa de nuevo, color por color.', ej: p => ({ sel: (p.cumple || []).slice(1) }) },
    ],
    create(host, p, api) {
      const B = base(p.base), cj = p.cajas || CAJAS_T, cat = p.escala === 'cat';
      const st = p.cumple ? { sel: [] } : { en: p.afirma.map(() => -1) };
      let locked = false, selF = null, lee = null;
      const b = caja(host, `scm-tematico${p.cumple ? ' cumple' : ''}`);
      const clsK = k => `${cat ? 'k' : 'q'}${k}`;
      b.innerHTML = `${pregunta(p.q)}<figure class="scm-figura"><figcaption class="scm-titulo">${fmt(p.titulo || '')}</figcaption><div class="scm-lienzo"></div>
        <ul class="scm-ley">${p.leyenda.map(l => `<li><i class="scm-mues ${clsK(l.k)}"></i>${fmt(l.t)}</li>`).join('')}</ul>${p.fuente ? `<p class="scm-fuente">${fmt(p.fuente)}</p>` : ''}<p class="scm-lee" aria-live="polite"></p></figure>
        ${p.cumple ? '' : `<div class="scm-banco" aria-label="Afirmaciones"></div><div class="scm-cajas">${cj.map((t, k) => `<div class="scm-caja-v v${k}" data-meta="${k}" role="button" tabindex="0"><span class="scm-caja-t">${esc(t)}</span><div class="scm-caja-in"></div></div>`).join('')}</div>`}`;
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p), relieve: p.capas?.relieve ?? false, rios: p.capas?.rios ?? false, clases: Object.fromEntries(Object.entries(p.datos).map(([id, k]) => [id, clsK(k)])) });
      const leyendaDe = id => (p.leyenda.find(l => l.k === p.datos[id]) || {}).t;
      const pinta = () => {
        const mapa = Object.fromEntries(Object.entries(p.datos).map(([id, k]) => [id, clsK(k)]));
        if (p.cumple) for (const id of st.sel) mapa[id] = `${mapa[id] || ''} sel`;
        if (lee) mapa[lee] = `${mapa[lee] || ''} on`;
        m.pinta(mapa);
        b.querySelector('.scm-lee').innerHTML = lee ? `<b>${esc(nombre(B.id, lee))}</b> · ${leyendaDe(lee) ? fmt(leyendaDe(lee)) : 'sin dato'}` : (p.cumple ? 'Toca los territorios que cumplen la condición.' : 'Toca un territorio para leer su dato.');
        if (!p.cumple) {
          const orden = mezcla(p.afirma.length, semilla(p.afirma.map(a => a.t).join('|')));
          const ficha = i => `<button type="button" class="scm-ficha${selF === i ? ' sel' : ''}" data-ficha="${i}">${fmt(p.afirma[i].t)}</button>`;
          b.querySelector('.scm-banco').innerHTML = orden.filter(i => st.en[i] < 0).map(ficha).join('') || '<span class="scm-vacio">Todas las afirmaciones están en una caja.</span>';
          b.querySelectorAll('.scm-caja-v').forEach(c => { const k = +c.dataset.meta; c.querySelector('.scm-caja-in').innerHTML = st.en.map((v, i) => (v === k ? ficha(i) : '')).join(''); });
          b.classList.toggle('lleva', selF != null);
        } else b.querySelector('.scm-lee').insertAdjacentHTML('beforeend', ` <span class="scm-gris">· marcados: ${st.sel.length}</span>`);
        if (locked) b.dataset.lock = '1';
      };
      const oye = escucha(m, id => {
        if (locked && !p.cumple) { lee = id; pinta(); return; }
        if (locked) return;
        lee = id;
        if (p.cumple) { st.sel = st.sel.includes(id) ? st.sel.filter(x => x !== id) : [...st.sel, id].sort(); api.sfx?.tap?.(); api.ready(st.sel.length > 0); }
        pinta();
      }, { solo: p.cumple ? B.ts.map(t => t.id) : Object.keys(p.datos) });
      const dr = p.cumple ? null : arrastre(b, (i, cx, cy) => {
        if (locked) return;
        const c = document.elementFromPoint(cx, cy)?.closest('[data-meta]');
        st.en[i] = c ? +c.dataset.meta : -1; selF = null; api.sfx?.tap?.(); pinta(); api.ready(st.en.every(v => v >= 0));
      });
      b.addEventListener('click', e => {
        if (locked || p.cumple || dr?.recien()) return;
        const fi = e.target.closest('[data-ficha]'), c = e.target.closest('[data-meta]');
        if (fi && !(selF != null && c)) {
          const i = +fi.dataset.ficha;
          if (st.en[i] >= 0) { st.en[i] = -1; selF = null; } else selF = selF === i ? null : i;
          api.sfx?.tap?.(); pinta(); api.ready(st.en.every(v => v >= 0)); return;
        }
        if (c && selF != null) { st.en[selF] = +c.dataset.meta; selF = null; api.sfx?.tap?.(); pinta(); api.ready(st.en.every(v => v >= 0)); }
      });
      b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-meta]')) { e.preventDefault(); e.target.click(); } });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => JSON.parse(JSON.stringify(st)),
        lock() { locked = true; selF = null; Object.assign(st, tematico.solve(p)); pinta(); },
        destroy() { oye.quita(); dr?.quita(); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: tematico.solve(p), mapa: m }),
      };
    },
  };

  const JUEGOS = { 'sc-ubica': ubica, 'sc-pinta': pintaJ, 'sc-ruta': rutaJ, 'sc-tematico': tematico };
  const respuesta = (juego, p) => JUEGOS[juego]?.respuesta(p) ?? '';
  return { base, carta, monta, escucha, lupa, punto, nombre, cajaDe, ajusta, pm, curva, rutaSVG, marcaSVG, ICONOS, REGIONES, CONT, CAJAS_MUNDO, JUEGOS, respuesta, quieto };
})();

if (typeof GAMES !== 'undefined') for (const [k, v] of Object.entries(SCM.JUEGOS)) GAMES[k] = v;
