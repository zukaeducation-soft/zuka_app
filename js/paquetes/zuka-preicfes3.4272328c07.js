// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/sc-kit.js
// Sociales del Preicfes: juegos de historia, Estado, fuentes, economía y sistemas (spec 2026-12-06-sociales-mapas). Kit SOC (el nombre SC ya lo usa js/viz.js): 11
// juegos HTML de manipular una escena dibujada, con el contrato de siempre y sin avisos de acierto mientras se juega (sirven en las
// evaluaciones). Estilos en css/sociales.css (raíz .sc); sin colores en este archivo: los dibujos llevan clases y variables de la
// gama. Las personas son DIB.persona (discontinuo-kit.js) y los lugares, LC.escena (lc-kit.js). Iconos de hechos: SOC.ICONOS.
//
// ── Los juegos (params → state) ──────────────────────────────────────────────────────────────────────────────────────────────
//   sc-linea    { desde, hasta, hechos: [{ t, a: año | [a, b], icono? }], modo: 'ubica' | 'ordena' | 'periodo', tol?, extra?: [t] }
//               ubica   → { anos: [año|null] } (cada hecho a su año, con tolerancia tol; por defecto (hasta − desde) / 40)
//               ordena  → { orden: [hecho|null] } (casillas de antes a después)
//               periodo → { fill: [t|null] } (cada llave, un periodo [a, b], recibe su nombre; extra = nombres trampa)
//   sc-causa    modo 'cadena' { cadena: [t] (de la causa a la consecuencia), trampas?: [t], fija?: [i] }      → { fill: [t|null] }
//               modo 'ramas'  { hecho, causas: [t], consecuencias: [t], trampas?: [t] }                       → { fill: [t|null] }
//                             (primero las casillas de causas y luego las de consecuencias; dentro de cada rama, sin orden)
//   sc-red      { problema, dimensiones: [t], efectos: [{ t, d }], aristas: [[i, j]] (flecha del efecto i al j) } → { en: [d], aristas: [[i, j]] }
//   sc-poder    { modo: 'ramas' | 'niveles', salas?: [{ t, sub?, icono? }], lema?: rótulo del edificio, ayuda?, fichas: [{ t, sala }] }               → { en: [sala|null] }
//   sc-puerta   { puertas: [t | { t, sub }], ayuda?: texto de arriba, aviso?: texto del error, casos: [{ t, p, nombre?, persona?: { ropa, pelo, piel, pc, cara } }] } → { en: [puerta|null] }
//   sc-actores  { lugar?, actores: [{ nombre, rol, persona? }], modo: 'intereses', frases: [{ t, de }] }           → { en: [actor|null] }
//               { …, modo: 'acepta', propuesta, acepta: ['si' | 'condicion' | 'no'], tres?: true }               → { marca: [valor|null] }
//   sc-fuente   { fuente: { tipo: 'carta'|'periodico'|'caricatura'|'afiche'|'foto'|'discurso'|'constitucion', titulo?, texto: [trozo] | t,
//                 ficha: { autor, fecha, lugar, medio? }, esc?, pie?, icono? }, modo, … }
//               modo 'prueba'   { afirmaciones: [{ t, prueba: bool }] }                                       → { en: [0 prueba | 1 no |null] }
//               modo 'contexto' { casillas: [rótulo], answer: [t], extra: [t] }                              → { fill: [t|null] }
//               modo 'toca'     { idea, sostienen: [índice de trozo] }                                       → { marcas: [i] }
//   sc-mercado  { bien, hecho, curva: 'oferta' | 'demanda', dir: 1 | -1 (1 = a la derecha: hay más a cada precio), modo: 'corre' | 'lee' }
//               corre → { demanda: s, oferta: s } (corrimiento de −3 a 3)     lee → { q, p } (el nuevo equilibrio, de a 0.5)
//   sc-grafica  { tipo: 'barras' | 'lineas' | 'piramide', titulo, unidad?, etiquetas: [t], series: [{ nombre, valores }], fuente?,
//                 afirmaciones: [{ t, v: 'apoya' | 'contradice' | 'nodice' }] }                                    → { en: [0|1|2|null] }
//               (pirámide: etiquetas de los grupos de edad de abajo arriba; dos series, hombres y mujeres, en porcentaje)
//   sc-urna     modo 'curules'  { titulo?, bancadas: [{ nombre, curules }], mayoria: 'absoluta' | 'calificada', minima?: bool } → { si: [i] }
//               modo 'participa' { censo, umbral (fracción), base: 'participacion' | 'si', si?: fracción del sí, paso?: 5,
//                                  pide?: 'minima' | 'valida', que? }                                            → { participacion: % }
//   sc-camino   { titulo?, pasos: [t] (en orden), extra?: [t], fija?: [i] }                                       → { fill: [t|null] }
//   Todos: grade, solve, respuesta(params) (la buena en texto corto), errores [{ si, dice, ej }] sin la respuesta.
const SOC = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const crudo = s => String(s ?? '').replace(/\*+/g, '');
  const zoom = () => (typeof zk === 'function' ? zk() : 1);
  const quieto = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const semilla = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return h >>> 0; };
  const mezcla = (n, sem) => {
    let s = (sem >>> 0) || 1;
    const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (n > 1 && a.every((v, i) => v === i)) a.push(a.shift());
    return a;
  };
  const igual = (a, b) => Array.isArray(a) && a.length === b.length && a.every((x, i) => x === b[i]);
  const mismos = (a, b) => igual([...(a || [])].map(String).sort(), [...b].map(String).sort());
  const romano = n => { let r = ''; for (const [v, s] of [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += s; n -= v; } return r; };
  const siglo = a => (a > 0 ? Math.floor((a - 1) / 100) + 1 : -Math.floor(-a / 100) - 1);
  const anoTxt = a => (a < 0 ? `${-a} a. C.` : String(a));
  let uid = 0;

  // ── iconos de hechos (24 × 24): trazo fino y una mancha de segundo tono ────────────────────────────────────────────────────
  // [trazo, mancha]. Se nombran en los datos: { t: 'Llegan los barcos', icono: 'barco' }.
  const ICONOS = {
    barco: ['M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6M12 6l-5 6h5M2 23c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1', 'M3 15h18l-3 5H6z'],
    corona: ['M4 17 3 7l5 4 4-7 4 7 5-4-1 10zM4 20h16', 'M4 17 3 7l5 4 4-7 4 7 5-4-1 10z'],
    pluma: ['M20 3C11 4 6 10 5 19M5 19c6 0 11-4 13-10M9 14l4-1M5 19l-2 2', 'M20 3C11 4 6 10 5 19c6 0 11-4 15-16z'],
    fabrica: ['M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17zM6 18h2M11 18h2M16 18h2M19 4c0-2 2-1 2-3', 'M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17z'],
    urna: ['M4 11h16v10H4zM8 15h8M9 3h6v8H9z', 'M4 11h16v10H4z'],
    ferrocarril: ['M3 16V7h8v9M11 10h6l4 6H3M5 7V4h3M2 16h20M8 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM19 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0z', 'M3 7h8v9H3z'],
    bandera: ['M5 21V3M5 4h13l-3 4 3 4H5', 'M5 4h13l-3 4 3 4H5z'],
    libro: ['M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z', 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z'],
    balanza: ['M12 3v18M7 21h10M4 7h16M6 7l-3 7h6zM18 7l-3 7h6z', 'M3 14a3 3 0 0 0 6 0zM15 14a3 3 0 0 0 6 0z'],
    mano: ['M7 11V5a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-14 0v-2a2 2 0 0 1 4 0', 'M5 12h14v2a7 7 0 0 1-14 0z'],
    espada: ['M19 3 8 14M19 3h-4M19 3v4M6 12l6 6M4 18l2 2M3 21l3-3', ''],
    iglesia: ['M12 2v4M10 4h4M6 21V11l6-5 6 5v10M10 21v-5h4v5M3 21h18', 'M6 11l6-5 6 5v10H6z'],
    casa: ['M3 11 12 3l9 8M5 9v12h14V9M10 21v-6h4v6', 'M5 9 12 3l7 6v12H5z'],
    capitolio: ['M3 9h18L12 3zM5 9v10M9 9v10M15 9v10M19 9v10M3 21h18M3 19h18', 'M3 9h18L12 3z'],
    mazo: ['M14 4l6 6M11 7l6 6M12.5 5.5l-4 4M17.5 10.5l-4 4M10.5 10.5 3 18M3 21h10', 'M14 4l6 6-3 3-6-6z'],
    moneda: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v2M12 16v2', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'],
    mapa: ['M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15', 'M9 3l6 3v15l-6-3z'],
    cafe: ['M12 3c-5 3-5 15 0 18M12 3c5 3 5 15 0 18M12 3c-1 6 1 12 0 18', 'M12 3c5 3 5 15 0 18-5-3-5-15 0-18z'],
    paloma: ['M3 14c4 0 7-2 9-6 1 3 3 5 7 5l2-3-2-1M12 8C10 5 7 4 4 5c1 4 4 6 8 6M3 14c3 4 8 5 13 3', 'M3 14c4 0 7-2 9-6 1 3 3 5 7 5-2 5-9 7-16 1z'],
    grupo: ['M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 1 0 0-6M21 20c0-3-2-5-4-5', 'M3 20c0-3 3-5 6-5s6 2 6 5z'],
    persona: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6', 'M4 21c0-4 4-6 8-6s8 2 8 6z'],
    periodico: ['M4 4h13v16H6a2 2 0 0 1-2-2zM17 8h3v10a2 2 0 0 1-2 2M7 8h7M7 12h7M7 16h4', 'M7 8h7v2H7z'],
    megafono: ['M3 10v4h3l7 4V6L6 10zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12', 'M3 10v4h3l7 4V6L6 10z'],
    carta: ['M3 6h18v12H3zM3 6l9 7 9-7', 'M3 6h18v12H3z'],
    reloj: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'],
    mundo: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'],
    petroleo: ['M8 21 12 3l4 18M9 16h6M10 11h4M5 21h14M12 3v-1', 'M8 21 12 3l4 18z'],
    montana: ['M2 20 9 7l4 6 3-4 6 11zM7.5 10l1.5 1 1.5-1', 'M2 20 9 7l4 6 3-4 6 11z'],
    escudo: ['M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4', 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z'],
    fuego: ['M12 22c4 0 7-3 7-7 0-5-4-6-5-11-2 3-3 5-3 7-1-1-2-2-2-4-2 2-4 5-4 8 0 4 3 7 7 7z', 'M12 22c2 0 3-2 3-4 0-2-2-3-3-5-1 2-3 3-3 5s1 4 3 4z'],
    computador: ['M3 5h18v11H3zM8 21h8M12 16v5', 'M3 5h18v11H3z'],
    avion: ['M2 13l8-2 4-8h2l-1 8 6 1 1 2-7 1-2 6h-2l-1-6-8-1z', 'M10 11l4-8h2l-1 8z'],
    ancla: ['M12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 6v15M5 13a7 7 0 0 0 14 0M8 10h8', ''],
    hoja: ['M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8', 'M5 19C5 9 11 4 20 4c0 9-5 15-15 15z'],
    grafica: ['M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3', 'M7 11h2v5H7zM11 8h2v8h-2z'],
    pin: ['M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z'],
    cadena: ['M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1', ''],
    rio: ['M3 6c4 0 4 3 8 3s4-3 8-3M3 12c4 0 4 3 8 3s4-3 8-3M3 18c4 0 4 3 8 3s4-3 8-3', ''],
    tierra: ['M3 18h18M5 18c1-4 3-6 7-6s6 2 7 6M12 12V6M9 8l3-2 3 2', 'M5 18c1-4 3-6 7-6s6 2 7 6z'],
    puerta: ['M6 21V5a6 6 0 0 1 12 0v16M3 21h18M14 13h.01', 'M6 21V5a6 6 0 0 1 12 0v16z'],
    acerca: ['M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15.5 15.5 21 21M7.5 10.5h6M10.5 7.5v6', 'M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14z'],
    aleja: ['M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15.5 15.5 21 21M7.5 10.5h6', 'M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14z'],
  };
  const ico = (n, cls = '') => {
    const x = ICONOS[n];
    if (!x) return '';
    return `<svg viewBox="0 0 24 24" class="sc-ico${cls ? ` ${cls}` : ''}" aria-hidden="true" focusable="false">${x[1] ? `<path class="sc-i2" d="${x[1]}"/>` : ''}<path d="${x[0]}"/></svg>`;
  };

  // ── personas y lugares ───────────────────────────────────────────────────────────────────────────────────────────────────
  const ROPA = { a: 'var(--z-azul)', c: 'var(--z-cian)', t: 'var(--z-turquesa)', l: 'var(--z-lima)', p: 'var(--z-profundo)' };
  const vivo = s => s.replace(/<[^>]+>/g, tag => {
    const vars = []; const t = tag.replace(/\s(fill|stroke)="(var\([^"]+\))"/g, (_, k, v) => { vars.push(`${k}:${v}`); return ''; });
    return vars.length ? t.replace(/\s*(\/?)>$/, ` style="${vars.join(';')}"$1>`) : tag;
  });
  const BRAZOS = { normal: [[-22, -18], [22, -18]], arriba: [[-28, -84], [28, -84]], senala: [[-22, -18], [44, -52]], pecho: [[-6, -32], [6, -32]],
    piensa: [[-22, -18], [8, -60]], cruza: [[9, -30], [-9, -30]], saluda: [[-22, -18], [30, -88]] };
  const ROPAS = 'atclp';
  function persona(x, y, s, q = {}, k = 0) {
    if (typeof DIB === 'undefined' || !DIB.persona) return '';
    return DIB.persona(x, y, s, { pelo: q.pelo || ['corto', 'largo', 'canas', 'corto'][k % 4], c: ROPA[q.ropa || ROPAS[k % 5]], pc: DIB.PELOS?.[q.pc ?? k % 3], piel: DIB.PIELES?.[q.piel ?? k % 3],
      cara: q.cara || 'serio', gafas: q.gafas, brazos: BRAZOS[q.brazos] || q.brazos });
  }
  // Retrato: cabeza y hombros de una persona.
  const retrato = (q, k, cls = 'sc-retrato') => vivo(`<svg viewBox="-26 -94 52 56" class="${cls}" aria-hidden="true" focusable="false"><circle cx="0" cy="-66" r="25" class="sc-aura"/>${persona(0, 0, 1, q, k)}</svg>`);
  const escena = (e, cls) => (typeof LC !== 'undefined' && LC.escena ? LC.escena(e, cls) : '');

  // ── piezas comunes ───────────────────────────────────────────────────────────────────────────────────────────────────────
  const caja = (host, cls) => { const b = document.createElement('div'); b.className = `sc ${cls}`; host.appendChild(b); return b; };
  const fichaH = (i, html, cls = '') => `<button type="button" class="sc-ficha${cls ? ` ${cls}` : ''}" data-ficha="${i}">${html}</button>`;
  const metaH = (m, inner, cls = '', label = '', tag = 'div') => `<${tag} class="sc-meta${cls ? ` ${cls}` : ''}" data-meta="${m}" role="button" tabindex="0"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</${tag}>`;
  const ayuda = t => `<p class="sc-ayuda">${t}</p>`;

  // Arrastrar fichas (data-ficha) a metas (data-meta) o de vuelta al banco (data-banco). soltar(ficha, meta | -1, el, evento).
  function arrastre(b, soltar) {
    let d = null, recien = false;
    const bajo = e => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const tt = el?.closest('[data-meta],[data-banco]');
      return tt && b.contains(tt) ? tt : null;
    };
    const down = e => { const fi = e.target.closest('[data-ficha]'); if (!fi || b.dataset.lock || (e.button != null && e.button > 0)) return; d = { fi, id: e.pointerId, x: e.clientX, y: e.clientY, mov: false, g: null }; };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
        d.mov = true; d.g = d.fi.cloneNode(true); d.g.classList.add('sc-fantasma'); d.g.removeAttribute('data-ficha');
        d.g.style.width = `${Math.min(d.fi.getBoundingClientRect().width / zoom(), 280)}px`;
        document.body.appendChild(d.g); d.fi.classList.add('sc-alzada');
        try { d.fi.setPointerCapture(d.id); } catch (_) { /* sin captura también sirve */ }
      }
      if (!d.mov) return;
      e.preventDefault();
      d.g.style.left = `${e.clientX / (typeof zk === 'function' ? zk() : 1)}px`; d.g.style.top = `${e.clientY / (typeof zk === 'function' ? zk() : 1)}px`;
      const tt = bajo(e);
      b.querySelectorAll('.sc-sobre').forEach(x => x !== tt && x.classList.remove('sc-sobre'));
      if (tt && tt !== d.fi) tt.classList.add('sc-sobre');
      b.dispatchEvent(new CustomEvent('sc-mueve', { detail: { x: e.clientX, y: e.clientY, sobre: tt } }));
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null;
      was.g?.remove(); was.fi.classList.remove('sc-alzada'); b.querySelectorAll('.sc-sobre').forEach(x => x.classList.remove('sc-sobre'));
      b.dispatchEvent(new CustomEvent('sc-mueve', { detail: null }));
      if (!was.mov) return;
      const tt = bajo(e);
      recien = true; setTimeout(() => { recien = false; }, 60);
      if (tt) soltar(+was.fi.dataset.ficha, tt.dataset.meta != null ? +tt.dataset.meta : -1, tt, e);
    };
    const key = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]:not(button)')) { e.preventDefault(); e.target.click(); } };
    b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('keydown', key);
    return { recien: () => recien, quita() { b.removeEventListener('pointerdown', down); b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); b.removeEventListener('keydown', key); } };
  }

  // Flechas dibujadas entre elementos de la caja (svg.sc-flechas dentro de un contenedor con position: relative).
  function flechas(cont, pares) {
    let svg = cont.querySelector(':scope > .sc-flechas');
    if (!svg) return;
    const R = cont.getBoundingClientRect(), z = zoom(), W = R.width / z, H = R.height / z;
    if (!W || !H) return;
    svg.setAttribute('viewBox', `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);
    const id = svg.dataset.id;
    const box = el => { const r = el.getBoundingClientRect(); return { x: (r.left - R.left) / z, y: (r.top - R.top) / z, w: r.width / z, h: r.height / z }; };
    const borde = (bx, tx, ty) => {   // punto del borde de la caja bx en la recta hacia (tx, ty)
      const cx = bx.x + bx.w / 2, cy = bx.y + bx.h / 2, dx = tx - cx, dy = ty - cy;
      const k = Math.min(Math.abs((bx.w / 2 + 3) / (dx || 1e-6)), Math.abs((bx.h / 2 + 3) / (dy || 1e-6)));
      return [cx + dx * k, cy + dy * k];
    };
    svg.innerHTML = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="sc-punta"/></marker></defs>` +
      pares.filter(p => p.de && p.a).map((p, n) => {
        const A = box(p.de), B = box(p.a);
        const solapan = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x) > Math.min(A.w, B.w) * 0.5;
        if (p.lado && Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y) > Math.min(A.h, B.h) * 0.5) {   // en la misma fila: un arco por encima
          const ax = A.x + A.w / 2, bx = B.x + B.w / 2, top = Math.max(4, Math.min(A.y, B.y) - 12 - Math.min(34, Math.abs(bx - ax) * 0.08));   // los arcos largos suben por encima de los rótulos
          return `<path d="M${ax.toFixed(1)} ${A.y.toFixed(1)} C${ax.toFixed(1)} ${top.toFixed(1)} ${bx.toFixed(1)} ${top.toFixed(1)} ${bx.toFixed(1)} ${(B.y - 3).toFixed(1)}" class="sc-flecha ${p.cls || ''}" marker-end="url(#${id})"/>`;
        }
        const okD = A.x + A.w > W - 40 && B.x + B.w > W - 40, okI = A.x < 40 && B.x < 40;   // costados libres (sin otra caja al lado)
        if (p.lado && solapan && (okD || okI) && (A.y + A.h < B.y || B.y + B.h < A.y)) {   // una encima de otra: la flecha va por el costado, sin tapar texto
          const der = okD && (B.y > A.y || !okI), ax = der ? A.x + A.w : A.x, bx = der ? B.x + B.w : B.x, ay = A.y + A.h / 2, by = B.y + B.h / 2;
          const ex = der ? Math.min(W - 3 - (n % 3) * 5, Math.max(ax, bx) + 14 - (n % 3) * 5) : Math.max(3 + (n % 3) * 5, Math.min(ax, bx) - 14 + (n % 3) * 5);
          return `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)} C${ex.toFixed(1)} ${ay.toFixed(1)} ${ex.toFixed(1)} ${by.toFixed(1)} ${(bx + (der ? 3 : -3)).toFixed(1)} ${by.toFixed(1)}" class="sc-flecha ${p.cls || ''}" marker-end="url(#${id})"/>`;
        }
        const [x1, y1] = borde(A, B.x + B.w / 2, B.y + B.h / 2), [x2, y2] = borde(B, A.x + A.w / 2, A.y + A.h / 2);
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, nx = -(y2 - y1) * (p.curva ?? 0.12), ny = (x2 - x1) * (p.curva ?? 0.12);
        return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" class="sc-flecha ${p.cls || ''}" marker-end="url(#${id})"/>`;
      }).join('');
  }
  const capaFlechas = () => `<svg class="sc-flechas" data-id="scf${++uid}" aria-hidden="true" focusable="false"></svg>`;
  const observa = (el, f) => { if (typeof ResizeObserver === 'undefined') return { disconnect() {} }; const o = new ResizeObserver(() => f()); o.observe(el); return o; };

  // Motor de fichas y metas. slots: una ficha por meta (fill[m] = ficha); cajas: muchas por meta (en[ficha] = meta).
  // cfg = { tipo, fichas: [html], metas, orden?, auto?, ini?, fijas?: { meta: ficha }, pinta(st, h), estado(st), sol() → st, listo?(st),
  //         despues?(b, st, h), toque?(e, st, h) → true si lo manejó }
  function tablero(host, cls, cfg, api) {
    const b = caja(host, cls), n = cfg.fichas.length, fijas = cfg.fijas || {};
    const st = cfg.tipo === 'slots' ? { fill: Array(cfg.metas).fill(-1) } : { en: cfg.ini ? [...cfg.ini] : Array(n).fill(-1) };
    for (const [m, i] of Object.entries(fijas)) st.fill[m] = i;
    let sel = null, locked = false;
    const esFija = i => Object.values(fijas).includes(i);
    const puesta = i => (cfg.tipo === 'slots' ? st.fill.indexOf(i) : st.en[i]);
    const put = (i, m) => {
      if (esFija(i) || fijas[m] != null) return;
      if (cfg.tipo === 'slots') { const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; st.fill[m] = i; } else st.en[i] = m;
    };
    const quitar = i => { if (esFija(i)) return; if (cfg.tipo === 'slots') { const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; } else st.en[i] = cfg.ini ? cfg.ini[i] : -1; };
    const h = {
      ficha: (i, extra = '') => fichaH(i, cfg.fichas[i], [sel === i ? 'sel' : '', esFija(i) ? 'fija' : '', extra].filter(Boolean).join(' ')),
      banco: (vacio = 'Todas las fichas están puestas.') => (locked ? '' : `<div class="sc-banco" data-banco="1" aria-label="Fichas">${Array.from({ length: n }, (_, k) => (cfg.orden ? cfg.orden[k] : k)).filter(i => puesta(i) < 0).map(i => h.ficha(i)).join('') || `<span class="sc-vacio">${vacio}</span>`}</div>`),
      dentro: m => (cfg.tipo === 'slots' ? (st.fill[m] >= 0 ? [st.fill[m]] : []) : st.en.map((mm, i) => (mm === m ? i : -1)).filter(i => i >= 0)),
      meta: (m, vacio = '', extra = '', label = '', tag = 'div') => {
        const ds = h.dentro(m), dentro = ds.map(i => h.ficha(i, 'puesta')).join('') || vacio;
        return metaH(m, dentro, [cfg.tipo === 'slots' && ds.length ? 'llena' : '', locked ? 'bien' : '', fijas[m] != null ? 'fija' : '', extra].filter(Boolean).join(' '), label, tag);
      },
      st, locked: () => locked, sel: () => sel,
    };
    const render = () => { b.innerHTML = cfg.pinta(st, h); if (locked) b.dataset.lock = '1'; cfg.despues?.(b, st, h); };
    const listo = () => (cfg.listo ? cfg.listo(st) : cfg.tipo === 'slots' ? st.fill.every(x => x >= 0) : st.en.every(x => x >= 0));
    const cambio = () => { api.sfx?.tap?.(); render(); api.ready(listo()); };
    const dr = arrastre(b, (i, m) => { if (locked) return; if (m < 0) quitar(i); else put(i, m); sel = null; cambio(); });
    b.addEventListener('click', e => {
      if (locked || dr.recien()) return;
      if (cfg.toque && cfg.toque(e, st, h, cambio)) return;
      const fi = e.target.closest('[data-ficha]'), me = e.target.closest('[data-meta]');
      if (fi) {
        const i = +fi.dataset.ficha;
        if (esFija(i)) return;
        if (sel != null && sel !== i && me) { put(sel, +me.dataset.meta); sel = null; cambio(); return; }
        if (puesta(i) >= 0 && st.en?.[i] !== cfg.ini?.[i] && !(sel != null && me)) { if (cfg.tipo === 'slots' || !cfg.ini) { quitar(i); sel = null; } else sel = sel === i ? null : i; }
        else if (cfg.auto && cfg.tipo === 'slots' && st.fill.indexOf(-1) >= 0 && puesta(i) < 0) { put(i, st.fill.indexOf(-1)); sel = null; }
        else sel = sel === i ? null : i;
        cambio(); return;
      }
      if (me) { const m = +me.dataset.meta; if (sel != null) { put(sel, m); sel = null; } else if (cfg.tipo === 'slots' && st.fill[m] >= 0) quitar(st.fill[m]); cambio(); return; }
      if (e.target.closest('[data-banco]') && sel != null) { quitar(sel); sel = null; cambio(); }
    });
    const ro = observa(b, () => cfg.despues?.(b, st, h));
    render(); api.ready(listo());
    return {
      b, render,
      inst: {
        loaded: Promise.resolve(),
        getState: () => cfg.estado(st),
        lock() { locked = true; sel = null; cfg.bloquea?.(); Object.assign(st, JSON.parse(JSON.stringify(cfg.sol()))); render(); },
        destroy() { dr.quita(); ro.disconnect(); b.remove(); },
        peek: () => ({ st, solve: cfg.sol() }),
      },
    };
  }
  const corto = (s, n = 12) => { const w = crudo(s).split(/\s+/); return w.length > n ? `${w.slice(0, n).join(' ')}…` : crudo(s); };

  // ══ sc-linea ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const objetivo = h => (Array.isArray(h.a) ? h.a[0] : h.a);
  const tolDe = p => p.tol ?? Math.max(1, Math.round((p.hasta - p.desde) / 40));
  const ordenAnos = p => p.hechos.map((h, i) => i).sort((a, b) => objetivo(p.hechos[a]) - objetivo(p.hechos[b]));
  const fichaHecho = h => `${h.icono ? ico(h.icono) : ''}<span>${fmt(h.t)}</span>`;
  // Las marcas del eje: bandas de siglo y rayas con su año, según cuántos px caben por año.
  function rayas(desde, hasta, ancho) {
    const ppa = ancho / (hasta - desde);
    const paso = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000].find(s => s * ppa >= 46) || 1000;
    const out = [];
    for (let a = Math.ceil(desde / paso) * paso; a <= hasta; a += paso) out.push(a);
    return { paso, out, ppa };
  }
  const lineaJ = {
    errores: [
      { si: (s, p) => p.modo !== 'ordena' && p.modo !== 'periodo' && Array.isArray(s?.anos) && s.anos.some(x => x == null), dice: () => 'Todavía hay hechos sin ubicar en la línea: arrastra cada tarjeta hasta su punto del eje.', ej: p => ({ anos: p.hechos.map(() => null) }) },
      {
        si: (s, p) => p.modo !== 'ordena' && p.modo !== 'periodo' && Array.isArray(s?.anos) && s.anos.every(x => x != null) && p.hechos.some((h, i) => p.hechos.some((g, j) => objetivo(h) < objetivo(g) && s.anos[i] > s.anos[j])),
        dice: () => 'Hay dos hechos en el orden equivocado: piensa cuál tuvo que pasar primero para que el otro fuera posible.',
        ej: p => { const o = ordenAnos(p), a = p.hechos.map(objetivo); [a[o[0]], a[o[o.length - 1]]] = [a[o[o.length - 1]], a[o[0]]]; return { anos: a }; },
      },
      {
        si: (s, p) => p.modo !== 'ordena' && p.modo !== 'periodo' && Array.isArray(s?.anos) && s.anos.every(x => x != null) && s.anos.some((x, i) => Math.abs(x - objetivo(p.hechos[i])) > tolDe(p)),
        dice: () => 'El orden puede estar bien, pero algún hecho quedó lejos de su año: acerca la línea para ver las décadas y afina la posición.',
        ej: p => ({ anos: p.hechos.map((h, i) => objetivo(h) + (i === 0 ? (objetivo(h) - p.desde > (p.hasta - p.desde) / 2 ? -1 : 1) * (tolDe(p) * 3 + 1) : 0)) }),
      },
      { si: (s, p) => p.modo === 'ordena' && Array.isArray(s?.orden) && s.orden[0] !== ordenAnos(p)[0], dice: () => 'La fila no empieza por el hecho más antiguo: busca el que no necesita de ningún otro para ocurrir.', ej: p => ({ orden: ordenAnos(p).reverse() }) },
      { si: (s, p) => p.modo === 'ordena' && Array.isArray(s?.orden) && !igual(s.orden, ordenAnos(p)), dice: () => 'Hay hechos cambiados de lugar: fíjate cuál fue causa o requisito del otro, y cuál pasó en otro siglo.', ej: p => { const o = ordenAnos(p); [o[o.length - 1], o[o.length - 2]] = [o[o.length - 2], o[o.length - 1]]; return { orden: o }; } },
      { si: (s, p) => p.modo === 'periodo' && Array.isArray(s?.fill) && s.fill.some(t => t != null && (p.extra || []).includes(t)), dice: () => 'Uno de los nombres que pusiste no corresponde a ningún periodo de esta línea: mira los años que abarca cada llave.', ej: p => ({ fill: p.hechos.map((h, i) => (i === 0 && p.extra?.length ? p.extra[0] : h.t)) }) },
      { si: (s, p) => p.modo === 'periodo' && Array.isArray(s?.fill) && p.hechos.some((h, i) => s.fill[i] !== h.t), dice: () => 'Hay periodos con el nombre cruzado: lee en qué siglo empieza y termina cada llave y recuerda qué vino primero.', ej: p => { const f = p.hechos.map(h => h.t); if (f.length > 1) [f[0], f[1]] = [f[1], f[0]]; return { fill: f }; } },
    ],
    grade(s, p) {
      const sol = ordenAnos(p).map(i => `${anoTxt(objetivo(p.hechos[i]))}${Array.isArray(p.hechos[i].a) ? `–${anoTxt(p.hechos[i].a[1])}` : ''}: ${crudo(p.hechos[i].t)}`).join(' · ');
      if (p.modo === 'ordena') return { ok: igual(s?.orden, ordenAnos(p)), solution: sol };
      if (p.modo === 'periodo') return { ok: Array.isArray(s?.fill) && p.hechos.every((h, i) => s.fill[i] === h.t), solution: sol };
      return { ok: Array.isArray(s?.anos) && s.anos.length === p.hechos.length && s.anos.every((x, i) => x != null && Math.abs(x - objetivo(p.hechos[i])) <= tolDe(p)), solution: sol };
    },
    solve: p => (p.modo === 'ordena' ? { orden: ordenAnos(p) } : p.modo === 'periodo' ? { fill: p.hechos.map(h => h.t) } : { anos: p.hechos.map(objetivo) }),
    respuesta: p => (p.modo === 'ordena' ? crudo(p.hechos[ordenAnos(p)[0]].t) : p.modo === 'periodo' ? crudo(p.hechos[0].t) : `${crudo(p.hechos[0].t)} ${anoTxt(objetivo(p.hechos[0]))}`),
    create(host, p, api) {
      if (p.modo === 'ordena') return lineaOrdena(host, p, api);
      return lineaEje(host, p, api);
    },
  };
  // El eje con zoom (ubica y periodo).
  function lineaEje(host, p, api) {
    const periodo = p.modo === 'periodo', span = p.hasta - p.desde;
    const fichasT = periodo ? [...new Set([...p.hechos.map(h => h.t), ...(p.extra || [])])] : null;
    const st = periodo ? { fill: p.hechos.map(() => -1) } : { anos: p.hechos.map(() => null) };
    const orden = mezcla(periodo ? fichasT.length : p.hechos.length, semilla(JSON.stringify(p.hechos)));
    let z = 1, sel = null, locked = false, guia = null;
    const b = caja(host, `sc-linea ${periodo ? 'periodo' : 'ubica'}`);
    const pct = a => 4 + ((a - p.desde) / span) * 92;   // márgenes de 4 % para que los rótulos de los extremos no se corten
    const fichas = periodo ? fichasT.map(t => `<span>${fmt(t)}</span>`) : p.hechos.map(fichaHecho);
    const puesta = i => (periodo ? st.fill.indexOf(i) >= 0 : st.anos[i] != null);
    b.innerHTML = `${ayuda(periodo ? 'Cada llave abarca un periodo. Arrastra (o toca y suelta) su nombre en la llave.' : 'Arrastra cada hecho hasta su año en la línea. Acerca para ver las décadas.')}
      <div class="sc-zoom" role="group" aria-label="Acercar la línea"><button type="button" class="sc-btn menos" aria-label="Alejar">${ico('aleja')}<span>Alejar</span></button><span class="sc-escala" aria-live="polite"></span><button type="button" class="sc-btn mas" aria-label="Acercar">${ico('acerca')}<span>Acercar</span></button></div>
      <div class="sc-eje-marco"><div class="sc-eje-scroll"><div class="sc-eje" data-meta="${periodo ? -9 : 0}" aria-label="Línea de tiempo de ${anoTxt(p.desde)} a ${anoTxt(p.hasta)}"></div></div></div><div class="sc-banco-l"></div>`;
    const $ = s => b.querySelector(s), scroll = $('.sc-eje-scroll'), eje = $('.sc-eje');
    if (!periodo) eje.setAttribute('role', 'button'), eje.tabIndex = 0;
    const anoEn = cx => { const r = eje.getBoundingClientRect(); return Math.round(p.desde + Math.max(0, Math.min(1, ((cx - r.left) / r.width - 0.04) / 0.92)) * span); };
    const render = () => {
      const W = (scroll.clientWidth || 320) * z;
      eje.style.width = `${z * 100}%`;
      const { paso, out } = rayas(p.desde, p.hasta, W);
      $('.sc-escala').textContent = paso >= 100 ? 'Siglos' : paso >= 10 ? 'Décadas' : 'Años';
      $('.menos').disabled = z <= 1; $('.mas').disabled = z >= 8 || span / z < 8;
      // bandas de siglo
      let bandas = '';
      for (let c = siglo(p.desde); c <= siglo(p.hasta); c++) {
        const a0 = Math.max(p.desde, c > 0 ? (c - 1) * 100 : c * 100), a1 = Math.min(p.hasta, c > 0 ? c * 100 : (c + 1) * 100);
        if (a1 <= a0) continue;
        bandas += `<div class="sc-siglo s${c % 2 ? 1 : 0}" style="left:${pct(a0)}%;width:${pct(a1) - pct(a0)}%"><span>${c > 0 ? `s. ${romano(c)}` : `s. ${romano(-c)} a. C.`}</span></div>`;
      }
      const ticks = out.map(a => `<span class="sc-raya${a % 100 === 0 ? ' grande' : ''}" style="left:${pct(a)}%"><i>${esc(anoTxt(a))}</i></span>`).join('');
      // hitos puestos, en renglones para que no se pisen
      let arriba = '';
      if (periodo) {
        const filas = [];
        arriba = p.hechos.map((h, k) => {
          const x0 = pct(h.a[0]), x1 = pct(h.a[1]), cx = ((x0 + x1) / 2 / 100) * W, ancho = Math.max(120, ((x1 - x0) / 100) * W);
          let f = 0; while ((filas[f] || []).some(([a, z2]) => cx - ancho / 2 < z2 && cx + ancho / 2 > a)) f++;
          (filas[f] = filas[f] || []).push([cx - ancho / 2 - 6, cx + ancho / 2 + 6]);
          const i = st.fill[k], cls = locked ? ' bien' : i >= 0 ? ' llena' : '';
          return `<div class="sc-llave f${f}" style="left:${x0}%;width:${x1 - x0}%;--fila:${f}"><svg class="sc-llave-t" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1 Q1 6 6 6 H44 Q50 6 50 11 Q50 6 56 6 H94 Q99 6 99 1"/></svg>
            ${metaH(k, i >= 0 ? fichaH(i, fichas[i], `puesta${sel === i ? ' sel' : ''}`) : '<span class="sc-vacio">¿qué periodo?</span>', `sc-llave-m${cls}`, `Periodo de ${anoTxt(h.a[0])} a ${anoTxt(h.a[1])}`)}</div>`;
        }).join('');
        eje.style.setProperty('--filas', filas.length || 1);
      } else {
        const filas = [], lista = p.hechos.map((h, i) => [i, st.anos[i]]).filter(x => x[1] != null).sort((a, c) => a[1] - c[1]);
        arriba = lista.map(([i, a]) => {
          const cx = (pct(a) / 100) * W, m = (scroll.clientWidth || 320) >= 640 ? 84 : 62; let f = 0;   // en computador, tarjetas más anchas
          while ((filas[f] || []).some(([a0, a1]) => cx - m < a1 && cx + m > a0)) f++;
          (filas[f] = filas[f] || []).push([cx - m, cx + m]);
          return `<button type="button" class="sc-hito${locked ? ' bien' : ''}${sel === i ? ' sel' : ''}" data-ficha="${i}" style="left:${pct(a)}%;--fila:${f}" aria-label="${esc(crudo(p.hechos[i].t))}, en ${anoTxt(a)}. Flechas para mover">
            <span class="sc-hito-c">${fichas[i]}</span><b class="sc-hito-a">${esc(anoTxt(a))}</b><i class="sc-hito-p" aria-hidden="true"></i></button>`;
        }).join('');
        eje.style.setProperty('--filas', Math.max(1, filas.length));
      }
      eje.innerHTML = `<div class="sc-bandas">${bandas}</div><div class="sc-recta" aria-hidden="true">${ticks}</div>${arriba}${guia != null ? `<span class="sc-guia" style="left:${pct(guia)}%"><b>${esc(anoTxt(guia))}</b></span>` : ''}`;
      const ban = $('.sc-banco-l');
      ban.innerHTML = locked ? '' : `<div class="sc-banco" data-banco="1" aria-label="Fichas">${orden.filter(i => !puesta(i)).map(i => fichaH(i, fichas[i], sel === i ? 'sel' : '')).join('') || '<span class="sc-vacio">Todo está en la línea.</span>'}</div>`;
      if (locked) b.dataset.lock = '1';
    };
    const listo = () => (periodo ? st.fill.every(x => x >= 0) : st.anos.every(x => x != null));
    const cambio = () => { api.sfx?.tap?.(); render(); api.ready(listo()); };
    const pon = (i, m, e) => {
      if (periodo) { if (m === -9) return; if (m < 0) { const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; return; } if (m === -9) return; const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; st.fill[m] = i; return; }
      if (m < 0) st.anos[i] = null; else st.anos[i] = anoEn(e.clientX);
    };
    const dr = arrastre(b, (i, m, el, e) => { if (locked) return; pon(i, m, e); sel = null; guia = null; cambio(); });
    b.addEventListener('sc-mueve', e => { if (periodo) return; const d = e.detail; const g = d && d.sobre === eje ? anoEn(d.x) : null; if (g !== guia) { guia = g; const gEl = eje.querySelector('.sc-guia'); if (gEl) gEl.remove(); if (g != null) eje.insertAdjacentHTML('beforeend', `<span class="sc-guia" style="left:${pct(g)}%"><b>${esc(anoTxt(g))}</b></span>`); } });
    const acerca = (nz, cx) => {
      nz = Math.max(1, Math.min(8, nz)); if (nz === z) return;
      const r = scroll.getBoundingClientRect(), fx = cx != null ? (cx - r.left) : r.width / 2;
      const frac = (scroll.scrollLeft + fx) / (scroll.scrollWidth || 1);
      z = nz; render(); scroll.scrollLeft = frac * scroll.scrollWidth - fx; api.sfx?.tap?.();
    };
    b.addEventListener('click', e => {
      if (locked || dr.recien()) return;
      if (e.target.closest('.mas')) return acerca(z * 2);
      if (e.target.closest('.menos')) return acerca(z / 2);
      const fi = e.target.closest('[data-ficha]'), me = e.target.closest('[data-meta]');
      if (fi) {
        const i = +fi.dataset.ficha;
        if (periodo && puesta(i) && !(sel != null && me && sel !== i)) { pon(i, -1); sel = null; }
        else if (periodo && sel != null && me && sel !== i) { pon(sel, +me.dataset.meta); sel = null; }
        else sel = sel === i ? null : i;
        cambio(); return;
      }
      if (me && sel != null) { const m = +me.dataset.meta; if (periodo ? m >= 0 : true) { pon(sel, m, e); sel = null; cambio(); } return; }
      if (e.target.closest('[data-banco]') && sel != null) { pon(sel, -1); sel = null; cambio(); }
    });
    b.addEventListener('keydown', e => {
      const hi = e.target.closest('.sc-hito'); if (!hi || locked) return;
      const i = +hi.dataset.ficha, d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
      if (!d) return;
      e.preventDefault(); st.anos[i] = Math.max(p.desde, Math.min(p.hasta, st.anos[i] + d * (e.shiftKey ? 10 : 1))); render(); api.ready(listo());
      b.querySelector(`.sc-hito[data-ficha="${i}"]`)?.focus();
    });
    // pellizco y rueda con Ctrl para acercar
    const dedos = new Map(); let base = 0;
    scroll.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') dedos.set(e.pointerId, [e.clientX, e.clientY]); if (dedos.size === 2) { const [a, c] = [...dedos.values()]; base = Math.hypot(a[0] - c[0], a[1] - c[1]); } });
    scroll.addEventListener('pointermove', e => {
      if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, [e.clientX, e.clientY]);
      if (dedos.size === 2 && base) { const [a, c] = [...dedos.values()], dd = Math.hypot(a[0] - c[0], a[1] - c[1]); if (dd / base > 1.45) { acerca(z * 2, (a[0] + c[0]) / 2); base = dd; } else if (dd / base < 0.69) { acerca(z / 2, (a[0] + c[0]) / 2); base = dd; } }
    });
    const suelta = e => { dedos.delete(e.pointerId); if (dedos.size < 2) base = 0; };
    scroll.addEventListener('pointerup', suelta); scroll.addEventListener('pointercancel', suelta);
    scroll.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); acerca(e.deltaY < 0 ? z * 2 : z / 2, e.clientX); }, { passive: false });
    const ro = observa(scroll, () => render());
    render(); api.ready(false);
    return {
      loaded: Promise.resolve(),
      getState: () => (periodo ? { fill: st.fill.map(i => (i >= 0 ? fichasT[i] : null)) } : { anos: [...st.anos] }),
      lock() { locked = true; sel = null; if (periodo) st.fill = p.hechos.map(h => fichasT.indexOf(h.t)); else st.anos = p.hechos.map(objetivo); render(); },
      destroy() { dr.quita(); ro.disconnect(); b.remove(); },
      peek: () => ({ st, z, acerca, solve: lineaJ.solve(p) }),
    };
  }
  function lineaOrdena(host, p, api) {
    const n = p.hechos.length, buena = ordenAnos(p);
    const t = tablero(host, 'sc-linea ordena', {
      tipo: 'slots', metas: n, auto: true, fichas: p.hechos.map(fichaHecho), orden: mezcla(n, semilla(JSON.stringify(p.hechos))),
      pinta: (st, h) => `${ayuda('Ordena los hechos en la línea: el más antiguo a la izquierda (arriba en el celular).')}
        <div class="sc-fila-t"><span class="sc-antes">Antes</span><ol class="sc-paradas">${Array.from({ length: n }, (_, m) => `<li class="sc-parada"><i aria-hidden="true"></i>${h.meta(m, '<span class="sc-vacio">suelta aquí</span>', '', `Lugar ${m + 1} de ${n}`)}</li>`).join('')}</ol><span class="sc-despues">Después</span></div>${h.banco()}`,
      estado: st => ({ orden: st.fill.map(i => (i >= 0 ? i : null)) }), sol: () => ({ fill: [...buena] }),
    }, api);
    return t.inst;
  }

  // ══ sc-causa ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const causaFichas = p => (p.modo === 'ramas' ? [...p.causas, ...p.consecuencias, ...(p.trampas || [])] : [...p.cadena, ...(p.trampas || [])]);
  const causaBuena = p => (p.modo === 'ramas' ? [...p.causas, ...p.consecuencias] : [...p.cadena]);
  const causaOk = (s, p) => {
    const f = s?.fill; if (!Array.isArray(f)) return false;
    if (p.modo === 'ramas') { const nc = p.causas.length; return mismos(f.slice(0, nc), p.causas) && mismos(f.slice(nc), p.consecuencias); }
    return igual(f, p.cadena);
  };
  const causaJ = {
    errores: [
      { si: (s, p) => Array.isArray(s?.fill) && s.fill.some(t => (p.trampas || []).includes(t)), dice: () => 'Una de las fichas que pusiste ocurrió en la misma época, pero no produjo lo que sigue: pregúntate «si eso no hubiera pasado, ¿igual habría ocurrido lo otro?».', ej: p => { const f = causaBuena(p); if (p.trampas?.length) f[p.modo === 'ramas' ? 0 : f.length - 2 >= 0 ? Math.max(0, f.length - 2) : 0] = p.trampas[0]; return { fill: f }; } },
      { si: (s, p) => p.modo === 'ramas' && Array.isArray(s?.fill) && (s.fill.slice(0, p.causas.length).some(t => p.consecuencias.includes(t)) || s.fill.slice(p.causas.length).some(t => p.causas.includes(t))), dice: () => 'Algo que vino después del hecho quedó como causa (o al revés): una causa siempre ocurre antes y lo empuja; una consecuencia aparece por él.', ej: p => { const f = causaBuena(p); [f[0], f[p.causas.length]] = [f[p.causas.length], f[0]]; return { fill: f }; } },
      { si: (s, p) => p.modo !== 'ramas' && Array.isArray(s?.fill) && !s.fill.some(t => (p.trampas || []).includes(t)) && !igual(s.fill, p.cadena), dice: () => 'Los eslabones están, pero hay dos en el orden equivocado: cada uno debe ser la causa del que le sigue.', ej: p => { const f = [...p.cadena]; const k = (p.fija || []).includes(f.length - 1) ? 1 : f.length - 1; [f[k], f[k - 1]] = [f[k - 1], f[k]]; return { fill: f }; } },
    ],
    grade: (s, p) => ({ ok: causaOk(s, p), solution: p.modo === 'ramas' ? `Causas: ${p.causas.map(crudo).join('; ')} → ${crudo(p.hecho)} → Consecuencias: ${p.consecuencias.map(crudo).join('; ')}` : p.cadena.map(crudo).join(' → ') }),
    solve: p => ({ fill: causaBuena(p) }),
    respuesta: p => crudo(p.modo === 'ramas' ? p.causas[0] : p.cadena[p.cadena.length - 1]),
    create(host, p, api) {
      const fs = causaFichas(p), ramas = p.modo === 'ramas', fijas = {};
      if (!ramas) (p.fija || []).forEach(m => { fijas[m] = m; });
      const buena = causaBuena(p).map(t => fs.indexOf(t));
      const t = tablero(host, `sc-causa ${ramas ? 'ramas' : 'cadena'}`, {
        tipo: 'slots', metas: buena.length, auto: true, fijas, fichas: fs.map(x => `<span>${fmt(x)}</span>`), orden: mezcla(fs.length, semilla(fs.join('|'))),
        pinta: (st, h) => {
          if (ramas) {
            const nc = p.causas.length;
            return `${ayuda('Lleva cada ficha a su rama: lo que provocó el hecho a la izquierda, lo que vino por él a la derecha. Sobran fichas.')}
              <div class="sc-arbol"><div class="sc-rama c"><b class="sc-rotulo">${ico('cadena')}Causas</b>${p.causas.map((_, k) => h.meta(k, '<span class="sc-vacio">causa</span>', 'sc-eslabon', `Causa ${k + 1}`)).join('')}</div>
              <div class="sc-nudo"><span class="sc-kick">El hecho</span><b>${fmt(p.hecho)}</b></div>
              <div class="sc-rama q"><b class="sc-rotulo">${ico('fuego')}Consecuencias</b>${p.consecuencias.map((_, k) => h.meta(nc + k, '<span class="sc-vacio">consecuencia</span>', 'sc-eslabon', `Consecuencia ${k + 1}`)).join('')}</div>${capaFlechas()}</div>${h.banco('Las fichas que quedan no son causa ni consecuencia.')}`;
          }
          return `${ayuda('Arma la cadena: cada eslabón provoca el siguiente. Sobran fichas que pasaron al tiempo pero no son causa.')}
            <div class="sc-serpiente">${p.cadena.map((_, m) => `<div class="sc-paso-c" style="--k:${m}"><span class="sc-num">${m + 1}</span>${h.meta(m, '<span class="sc-vacio">eslabón</span>', 'sc-eslabon', `Eslabón ${m + 1}`)}</div>`).join('')}${capaFlechas()}</div>${h.banco('Las fichas que quedan no hacen parte de la cadena.')}`;
        },
        despues: (b, st) => {
          if (ramas) {
            const cont = b.querySelector('.sc-arbol'), nudo = b.querySelector('.sc-nudo'), ms = [...b.querySelectorAll('.sc-arbol [data-meta]')], nc = p.causas.length;
            flechas(cont, ms.map((m, k) => (k < nc ? { de: m, a: nudo, cls: st.fill[k] >= 0 ? 'llena' : '' } : { de: nudo, a: m, cls: st.fill[k] >= 0 ? 'llena' : '' })));
          } else {
            const cont = b.querySelector('.sc-serpiente'), ms = [...b.querySelectorAll('.sc-serpiente [data-meta]')];
            flechas(cont, ms.slice(1).map((m, k) => ({ de: ms[k], a: m, cls: st.fill[k] >= 0 && st.fill[k + 1] >= 0 ? 'llena' : '', curva: 0.18 })));
          }
        },
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fs[i] : null)) }), sol: () => ({ fill: [...buena] }),
      }, api);
      return t.inst;
    },
  };

  // ══ sc-red ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const clave = a => `${a[0]}>${a[1]}`;
  const redJ = {
    errores: [
      { si: (s, p) => Array.isArray(s?.en) && p.efectos.some((e, i) => s.en[i] != null && s.en[i] >= 0 && s.en[i] !== e.d), dice: () => 'Un efecto quedó en una dimensión que no es la suya: pregúntate a qué toca primero (el bolsillo, la convivencia, la naturaleza, las decisiones públicas o las costumbres).', ej: p => ({ en: p.efectos.map((e, i) => (i === 0 ? (e.d + 1) % p.dimensiones.length : e.d)), aristas: p.aristas }) },
      { si: (s, p) => Array.isArray(s?.aristas) && s.aristas.some(a => !p.aristas.some(b => clave(b) === clave(a)) && p.aristas.some(b => clave(b) === clave([a[1], a[0]]))), dice: () => 'Hay una flecha al revés: la flecha sale de lo que provoca y llega a lo que resulta.', ej: p => ({ en: p.efectos.map(e => e.d), aristas: p.aristas.map((a, k) => (k === 0 ? [a[1], a[0]] : a)) }) },
      { si: (s, p) => Array.isArray(s?.aristas) && p.aristas.some(a => !s.aristas.some(b => clave(b) === clave(a))), dice: () => 'Faltan conexiones: busca qué efecto empuja a otro. Si pasa lo primero, ¿eso provoca lo segundo?', ej: p => ({ en: p.efectos.map(e => e.d), aristas: p.aristas.slice(1) }) },
      { si: (s, p) => Array.isArray(s?.aristas) && s.aristas.some(a => !p.aristas.some(b => clave(b) === clave(a))), dice: () => 'Sobran flechas: dos efectos pueden pasar al mismo tiempo sin que uno cause el otro.', ej: p => { const n = p.efectos.length; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && !p.aristas.some(a => clave(a) === clave([i, j]) || clave(a) === clave([j, i]))) return { en: p.efectos.map(e => e.d), aristas: [...p.aristas, [i, j]] }; return { en: p.efectos.map(e => e.d), aristas: [...p.aristas, [0, 0]] }; } },
    ],
    grade: (s, p) => ({
      ok: Array.isArray(s?.en) && p.efectos.every((e, i) => s.en[i] === e.d) && Array.isArray(s?.aristas) && mismos(s.aristas.map(clave), p.aristas.map(clave)),
      solution: `${p.dimensiones.map((d, k) => `${d}: ${p.efectos.filter(e => e.d === k).map(e => crudo(e.t)).join('; ') || '—'}`).join(' · ')}. Flechas: ${p.aristas.map(a => `${corto(p.efectos[a[0]].t, 5)} → ${corto(p.efectos[a[1]].t, 5)}`).join('; ')}`,
    }),
    solve: p => ({ en: p.efectos.map(e => e.d), aristas: p.aristas.map(a => [...a]) }),
    respuesta: p => crudo(p.efectos[0].t),
    create(host, p, api) {
      let modo = 'ubica', a0 = null; const ar = [];
      const t = tablero(host, 'sc-red', {
        tipo: 'cajas', metas: p.dimensiones.length, fichas: p.efectos.map(e => `<span>${fmt(e.t)}</span>`), orden: mezcla(p.efectos.length, semilla(p.problema)),
        listo: st => st.en.every(x => x >= 0) && ar.length > 0,
        pinta: (st, h) => `<div class="sc-modos" role="radiogroup" aria-label="Qué hacer"><button type="button" role="radio" aria-checked="${modo === 'ubica'}" class="sc-modo${modo === 'ubica' ? ' on' : ''}" data-modo="ubica">${ico('pin')}Ubicar efectos</button><button type="button" role="radio" aria-checked="${modo === 'une'}" class="sc-modo${modo === 'une' ? ' on' : ''}" data-modo="une">${ico('cadena')}Trazar flechas</button></div>
          ${ayuda(modo === 'ubica' ? 'Suelta cada efecto en su dimensión del problema.' : 'Toca un efecto y luego el que provoca: se dibuja la flecha. Tócalos otra vez para borrarla.')}
          <div class="sc-telar${modo === 'une' ? ' une' : ''}"><div class="sc-nucleo"><span class="sc-kick">El problema</span><b>${fmt(p.problema)}</b></div>
          <div class="sc-dims">${p.dimensiones.map((d, m) => `<div class="sc-dim d${m % 5}"><b class="sc-rotulo">${esc(d)}</b>${h.meta(m, '<span class="sc-vacio">efectos</span>', 'sc-zona', `Dimensión ${d}`)}</div>`).join('')}</div>${capaFlechas()}</div>
          ${modo === 'ubica' ? h.banco('Todos los efectos están ubicados: ahora traza las flechas.') : ''}`,
        despues: b => {
          const cont = b.querySelector('.sc-telar'), nucleo = b.querySelector('.sc-nucleo');
          const el = i => b.querySelector(`.sc-telar [data-ficha="${i}"]`);
          b.querySelectorAll('.sc-telar [data-ficha]').forEach(x => x.classList.toggle('origen', +x.dataset.ficha === a0));
          const dims = [...b.querySelectorAll('.sc-dim')], columna = dims.length > 1 && Math.abs(dims[0].offsetLeft - dims[1].offsetLeft) < 2;
          flechas(cont, (columna ? [] : dims.map(d => ({ de: nucleo, a: d, cls: 'radio', curva: 0 }))).concat(ar.map(a => ({ de: el(a[0]), a: el(a[1]), cls: 'llena', lado: true }))));
        },
        toque: (e, st, h, cambio) => {
          const md = e.target.closest('[data-modo]');
          if (md) { modo = md.dataset.modo; a0 = null; cambio(); return true; }
          if (modo !== 'une') return false;
          const fi = e.target.closest('.sc-telar [data-ficha]');
          if (!fi) return true;
          const i = +fi.dataset.ficha;
          if (a0 == null) a0 = i;
          else if (a0 === i) a0 = null;
          else { const k = ar.findIndex(a => a[0] === a0 && a[1] === i); if (k >= 0) ar.splice(k, 1); else ar.push([a0, i]); a0 = null; }
          cambio(); return true;
        },
        estado: st => ({ en: st.en.map(x => (x >= 0 ? x : null)), aristas: ar.map(a => [...a]) }),
        bloquea: () => { ar.splice(0, ar.length, ...p.aristas.map(a => [...a])); modo = 'une'; a0 = null; },
        sol: () => ({ en: p.efectos.map(e => e.d) }),
      }, api);
      return t.inst;
    },
  };

  // ══ sc-poder ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const SALAS = {
    ramas: [{ t: 'Rama Legislativa', sub: 'hace las leyes', icono: 'pluma' }, { t: 'Rama Ejecutiva', sub: 'gobierna y ejecuta', icono: 'bandera' }, { t: 'Rama Judicial', sub: 'juzga', icono: 'balanza' },
      { t: 'Órganos de control', sub: 'vigilan', icono: 'escudo' }, { t: 'Organización electoral', sub: 'organiza elecciones', icono: 'urna' }],
    niveles: [{ t: 'Nación', sub: 'todo el país', icono: 'capitolio' }, { t: 'Departamento', sub: 'una región', icono: 'mapa' }, { t: 'Municipio', sub: 'un pueblo o ciudad', icono: 'casa' }],
  };
  const salasDe = p => p.salas || SALAS[p.modo === 'niveles' ? 'niveles' : 'ramas'];
  const poderJ = {
    errores: [
      { si: (s, p) => Array.isArray(s?.en) && p.fichas.some((f, i) => s.en[i] != null && s.en[i] >= 0 && s.en[i] !== f.sala), dice: (s, p) => (p.modo === 'niveles' ? 'Algo quedó en un nivel que no le toca: piensa hasta dónde llega su poder, si a todo el país, a una región o a un solo municipio.' : 'Alguna pieza quedó en una sala que no le toca: pregúntate qué hace (hacer leyes, gobernar, juzgar, vigilar o cuidar las elecciones).'), ej: p => ({ en: p.fichas.map((f, i) => (i === 0 ? (f.sala + 1) % salasDe(p).length : f.sala)) }) },
    ],
    grade: (s, p) => ({ ok: Array.isArray(s?.en) && p.fichas.every((f, i) => s.en[i] === f.sala), solution: salasDe(p).map((sa, k) => `${sa.t}: ${p.fichas.filter(f => f.sala === k).map(f => crudo(f.t)).join(', ') || '—'}`).join(' · ') }),
    solve: p => ({ en: p.fichas.map(f => f.sala) }),
    respuesta: p => crudo(p.fichas[0].t),
    create(host, p, api) {
      const salas = salasDe(p), niveles = p.modo === 'niveles';
      const sala = (m, extra = '', h) => `<div class="sc-sala s${m}${extra}"><header>${salas[m].icono ? ico(salas[m].icono) : ''}<div><b>${esc(salas[m].t)}</b>${salas[m].sub ? `<small>${esc(salas[m].sub)}</small>` : ''}</div></header>${h.meta(m, '<span class="sc-vacio">suelta aquí</span>', 'sc-zona', salas[m].t)}</div>`;
      const t = tablero(host, `sc-poder ${niveles ? 'niveles' : 'ramas'}`, {
        tipo: 'cajas', metas: salas.length, fichas: p.fichas.map(f => `<span>${fmt(f.t)}</span>`), orden: mezcla(p.fichas.length, semilla(p.fichas.map(f => f.t).join('|'))),
        pinta: (st, h) => {
          if (niveles) {
            return `${ayuda(p.ayuda || 'Lleva cada autoridad o tarea al nivel del Estado donde actúa.')}<div class="sc-piramide">${salas.map((_, m) => sala(m, ' piso', h)).join('')}<div class="sc-suelo" aria-hidden="true"></div></div>${h.banco()}`;
          }
          const tres = Math.min(3, salas.length);
          return `${ayuda(p.ayuda || 'Suelta cada institución, cargo o función en su lugar dentro del edificio del Estado.')}
            <div class="sc-edificio"><svg class="sc-fronton" viewBox="0 0 320 64" preserveAspectRatio="none" aria-hidden="true"><path class="sc-f1" d="M6 60 L160 6 L314 60 Z"/><path class="sc-f2" d="M40 54 L160 14 L280 54 Z"/><path class="sc-f3" d="M2 58 H318 V64 H2 Z"/></svg>
            <p class="sc-lema-e">${esc(p.lema || (p.salas ? 'El Estado' : 'El poder público'))}</p><div class="sc-naves">${salas.slice(0, tres).map((_, m) => sala(m, ' nave', h)).join('<span class="sc-columna" aria-hidden="true"></span>')}</div>
            ${salas.length > tres ? `<p class="sc-lema-e chico">Órganos autónomos</p><div class="sc-zocalo">${salas.slice(tres).map((_, k) => sala(tres + k, ' ala', h)).join('')}</div>` : ''}
            <div class="sc-gradas" aria-hidden="true"><i></i><i></i><i></i></div></div>${h.banco()}`;
        },
        estado: st => ({ en: st.en.map(x => (x >= 0 ? x : null)) }), sol: () => ({ en: p.fichas.map(f => f.sala) }),
      }, api);
      return t.inst;
    },
  };

  // ══ sc-puerta ══════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const puertaT = x => (typeof x === 'string' ? x : x.t);
  const puertaJ = {
    errores: [
      { si: (s, p) => Array.isArray(s?.en) && p.casos.some((c, i) => s.en[i] != null && s.en[i] >= 0 && s.en[i] !== c.p), dice: (s, p) => p.aviso || (p.ayuda ? 'Algún caso llegó a una puerta que no le corresponde: relee qué pide cada caso y qué significa cada puerta.' : 'Algún caso llegó a una puerta que no lo resuelve: fíjate si se pide proteger un derecho de una persona, obtener información, cuidar un bien de todos, que se cumpla una norma, la libertad o decidir algo en las urnas.'), ej: p => ({ en: p.casos.map((c, i) => (i === 0 ? (c.p + 1) % p.puertas.length : c.p)) }) },
    ],
    grade: (s, p) => ({ ok: Array.isArray(s?.en) && p.casos.every((c, i) => s.en[i] === c.p), solution: p.casos.map(c => `${c.nombre ? `${c.nombre}: ` : ''}${corto(c.t, 9)} → ${puertaT(p.puertas[c.p])}`).join(' · ') }),
    solve: p => ({ en: p.casos.map(c => c.p) }),
    respuesta: p => puertaT(p.puertas[p.casos[0].p]),
    create(host, p, api) {
      const fichas = p.casos.map((c, k) => `${retrato(c.persona || {}, k)}<span class="sc-caso-t">${c.nombre ? `<b>${esc(c.nombre)}</b>` : ''}${fmt(c.t)}</span>`);
      const t = tablero(host, 'sc-puerta', {
        tipo: 'cajas', metas: p.puertas.length, fichas, orden: mezcla(p.casos.length, semilla(p.casos.map(c => c.t).join('|'))),
        pinta: (st, h) => `${ayuda(p.ayuda || 'Lleva a cada persona a la puerta del mecanismo que le sirve.')}
          <div class="sc-pasillo">${p.puertas.map((x, m) => `<div class="sc-puerta-d">${metaH(m, `<svg class="sc-hoja" viewBox="0 0 80 110" aria-hidden="true"><path class="sc-marco-p" d="M4 108 V40 A36 36 0 0 1 76 40 V108 Z"/><path class="sc-hoja-p" d="M12 108 V42 A28 28 0 0 1 68 42 V108 Z"/><path class="sc-tabla" d="M20 60 H60 M20 80 H60 M40 18 V108"/><circle class="sc-pomo" cx="58" cy="78" r="3"/></svg><div class="sc-placa"><b>${esc(puertaT(x))}</b>${typeof x === 'object' && x.sub ? `<small>${esc(x.sub)}</small>` : ''}</div><div class="sc-cola">${h.dentro(m).map(i => h.ficha(i, 'puesta mini')).join('')}</div>`, `sc-umbral${h.locked() ? ' bien' : ''}`, puertaT(x))}</div>`).join('')}</div>${h.banco('Todos los casos encontraron una puerta.')}`,
        estado: st => ({ en: st.en.map(x => (x >= 0 ? x : null)) }), sol: () => ({ en: p.casos.map(c => c.p) }),
      }, api);
      return t.inst;
    },
  };

  // ══ sc-actores ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const POSTURA = { si: 'Acepta', condicion: 'Con condiciones', no: 'Rechaza' };
  const posturas = p => (p.tres || p.acepta.includes('condicion') ? ['si', 'condicion', 'no'] : ['si', 'no']);
  const actoresJ = {
    errores: [
      { si: (s, p) => p.modo !== 'acepta' && Array.isArray(s?.en) && p.frases.some((f, i) => s.en[i] != null && s.en[i] >= 0 && s.en[i] !== f.de), dice: () => 'Alguna frase quedó en boca de quien no la diría: piensa qué gana y qué pierde cada actor con la situación.', ej: p => ({ en: p.frases.map((f, i) => (i === 0 ? (f.de + 1) % p.actores.length : f.de)) }) },
      { si: (s, p) => p.modo === 'acepta' && Array.isArray(s?.marca) && p.acepta.some((v, i) => s.marca[i] != null && s.marca[i] !== v), dice: () => 'Alguien quedó con una postura que no va con sus intereses: mira qué cambia la propuesta para cada persona y qué le preocupa.', ej: p => ({ marca: p.acepta.map((v, i) => (i === 0 ? (v === 'no' ? 'si' : 'no') : v)) }) },
    ],
    grade(s, p) {
      if (p.modo === 'acepta') return { ok: Array.isArray(s?.marca) && p.acepta.every((v, i) => s.marca[i] === v), solution: p.actores.map((a, i) => `${a.nombre}: ${POSTURA[p.acepta[i]]}`).join(' · ') };
      return { ok: Array.isArray(s?.en) && p.frases.every((f, i) => s.en[i] === f.de), solution: p.frases.map(f => `${p.actores[f.de].nombre}: «${corto(f.t, 9)}»`).join(' · ') };
    },
    solve: p => (p.modo === 'acepta' ? { marca: [...p.acepta] } : { en: p.frases.map(f => f.de) }),
    respuesta: p => (p.modo === 'acepta' ? `${p.actores[0].nombre}: ${POSTURA[p.acepta[0]]}` : crudo(p.frases[0].t)),
    create(host, p, api) {
      const n = p.actores.length;
      const fondo = () => {
        const gente = p.actores.map((a, k) => ({ x: Math.round((320 * (k + 0.5)) / n), s: 0.92, cara: 'serio', ...(a.persona || {}), ropa: a.persona?.ropa || ROPAS[k % 5] }));
        return escena({ lugar: p.lugar || 'parque', gente }, 'sc-lugar');
      };
      const cab = a => `<div class="sc-actor-c"><b>${esc(a.nombre)}</b><small>${esc(a.rol || '')}</small></div>`;
      if (p.modo === 'acepta') {
        const ops = posturas(p), b = caja(host, 'sc-actores acepta'), marca = p.actores.map(() => null);
        let locked = false;
        const render = () => {
          b.innerHTML = `${ayuda('Lee la propuesta y enciende en el semáforo de cada actor la postura que tomaría.')}<div class="sc-propuesta">${ico('megafono')}<div><span class="sc-kick">La propuesta</span><p>${fmt(p.propuesta)}</p></div></div>
            <div class="sc-escena" style="--n:${n}">${fondo()}<div class="sc-actores-g">${p.actores.map((a, k) => `<div class="sc-actor">${cab(a)}<div class="sc-semaforo" role="radiogroup" aria-label="Postura de ${esc(a.nombre)}">${ops.map(v => {
              const on = (locked ? p.acepta[k] : marca[k]) === v;
              return `<button type="button" role="radio" aria-checked="${on}" class="sc-luz l-${v}${on ? ' on' : ''}" data-k="${k}" data-v="${v}"><i aria-hidden="true"></i><span>${POSTURA[v]}</span></button>`;
            }).join('')}</div></div>`).join('')}</div></div>`;
          if (locked) b.dataset.lock = '1';
        };
        b.addEventListener('click', e => { if (locked) return; const l = e.target.closest('.sc-luz'); if (!l) return; const k = +l.dataset.k; marca[k] = marca[k] === l.dataset.v ? null : l.dataset.v; api.sfx?.tap?.(); render(); api.ready(marca.every(x => x != null)); });
        render(); api.ready(false);
        return { loaded: Promise.resolve(), getState: () => ({ marca: [...marca] }), lock() { locked = true; render(); }, destroy() { b.remove(); }, peek: () => ({ marca, solve: [...p.acepta] }) };
      }
      const t = tablero(host, 'sc-actores intereses', {
        tipo: 'cajas', metas: n, fichas: p.frases.map(f => `<span>«${fmt(f.t)}»</span>`), orden: mezcla(p.frases.length, semilla(p.frases.map(f => f.t).join('|'))),
        pinta: (st, h) => `${ayuda('¿Quién diría cada frase? Arrástrala hasta esa persona.')}<div class="sc-escena" style="--n:${n}">${fondo()}<div class="sc-actores-g">${p.actores.map((a, k) => `<div class="sc-actor">${cab(a)}${h.meta(k, '<span class="sc-vacio">sus frases</span>', 'sc-zona globo', `Frases de ${a.nombre}`)}</div>`).join('')}</div></div>${h.banco()}`,
        estado: st => ({ en: st.en.map(x => (x >= 0 ? x : null)) }), sol: () => ({ en: p.frases.map(f => f.de) }),
      }, api);
      return t.inst;
    },
  };

  // ══ sc-fuente ══════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const TIPOS_F = { carta: 'Carta', periodico: 'Periódico de época', caricatura: 'Caricatura', afiche: 'Afiche', foto: 'Fotografía', discurso: 'Discurso', constitucion: 'Texto constitucional' };
  const trozos = f => (Array.isArray(f.texto) ? f.texto : [f.texto || '']);
  // La fuente dibujada como objeto. o = { toca, marcas, bien: [i], ficha: HTML que reemplaza la ficha }
  function fuenteH(f, o = {}) {
    const tipo = TIPOS_F[f.tipo] ? f.tipo : 'carta', fi = f.ficha || {};
    const tz = trozos(f).map((x, i) => {
      const m = o.marcas?.includes(i), cl = ['sc-trozo', m ? 'on' : '', o.bien ? (o.bien.includes(i) ? 'bien' : m ? 'mal' : '') : ''].filter(Boolean).join(' ');
      return o.toca ? `<span class="${cl}" data-t="${i}" role="button" tabindex="0" aria-pressed="${!!m}">${fmt(x)}</span>` : `<span class="${cl}">${fmt(x)}</span>`;
    }).join(' ');
    const ficha = o.ficha ?? `<dl class="sc-ficha-f">${fi.autor ? `<div><dt>Autor</dt><dd>${esc(fi.autor)}</dd></div>` : ''}${fi.fecha ? `<div><dt>Fecha</dt><dd>${esc(fi.fecha)}</dd></div>` : ''}${fi.lugar ? `<div><dt>Lugar</dt><dd>${esc(fi.lugar)}</dd></div>` : ''}${fi.medio ? `<div><dt>Medio</dt><dd>${esc(fi.medio)}</dd></div>` : ''}</dl>`;
    const tit = f.titulo ? fmt(f.titulo) : '';
    const C = {
      carta: () => `<div class="sc-papel carta"><p class="sc-fecha-c">${esc(fi.lugar ? `${fi.lugar}, ` : '')}${esc(fi.fecha || '')}</p>${tit ? `<p class="sc-saludo">${tit}</p>` : ''}<p class="sc-manuscrito">${tz}</p>${fi.autor ? `<p class="sc-firma-c">${esc(fi.autor)}</p>` : ''}<svg class="sc-sello" viewBox="0 0 60 60" aria-hidden="true"><path class="sc-lacre" d="M30 4c6 3 10-1 15 4s1 9 6 15-2 9 0 14-6 7-8 12-8 2-13 6-9-2-14-3-4-8-9-12 0-9-2-14 6-8 6-13 9-4 14-6 9 0 5-3z"/><circle class="sc-lacre2" cx="30" cy="30" r="13"/><path class="sc-lacre3" d="M24 36 L30 22 L36 36 M26 31 H34"/></svg></div>`,
      periodico: () => `<div class="sc-papel periodico"><header class="sc-cabecera"><span>${esc(fi.fecha || '')}</span><b>${esc(fi.medio || 'El Correo de la Tarde')}</b><span>${esc(fi.lugar || '')}</span></header>${tit ? `<h4 class="sc-titular">${tit}</h4>` : ''}<p class="sc-columnas">${tz}</p></div>`,
      caricatura: () => `<figure class="sc-papel caricatura"><div class="sc-vineta">${escena(f.esc || { lugar: 'calle', gente: [{ x: 110, brazos: 'senala', cara: 'grita' }, { x: 220, cara: 'sorpresa', brazos: 'arriba' }] }, 'sc-dib')}</div><figcaption>${tz}</figcaption>${tit ? `<p class="sc-tit-car">${tit}</p>` : ''}</figure>`,
      afiche: () => `<div class="sc-papel afiche"><div class="sc-sol-a" aria-hidden="true">${ico(f.icono || 'megafono', 'grande')}</div>${tit ? `<h4 class="sc-grito">${tit}</h4>` : ''}<p class="sc-consigna">${tz}</p><p class="sc-pie-a">${esc([fi.autor, fi.fecha, fi.lugar].filter(Boolean).join(' · '))}</p></div>`,
      foto: () => `<figure class="sc-papel foto"><div class="sc-placa-foto">${escena(f.esc || { lugar: 'calle', gente: [{ x: 100 }, { x: 160, ropa: 'p' }, { x: 220, ropa: 't' }] }, 'sc-dib')}</div><figcaption>${tit ? `<b>${tit}</b> ` : ''}${tz}</figcaption></figure>`,
      discurso: () => `<div class="sc-papel discurso"><svg class="sc-atril" viewBox="0 0 120 70" aria-hidden="true"><path class="sc-at1" d="M30 70 L38 30 H82 L90 70 Z"/><rect class="sc-at2" x="34" y="24" width="52" height="8" rx="2"/><path class="sc-at3" d="M60 24 V8"/><circle class="sc-at4" cx="60" cy="6" r="4"/></svg><div>${tit ? `<h4 class="sc-tit-d">${tit}</h4>` : ''}<p class="sc-dicho">${tz}</p></div></div>`,
      constitucion: () => `<div class="sc-papel constitucion"><p class="sc-escudo-c">${ico('escudo')}</p>${tit ? `<h4 class="sc-art">${tit}</h4>` : ''}<p class="sc-norma">${tz}</p></div>`,
    };
    return `<article class="sc-fuente-d f-${tipo}" aria-label="${esc(TIPOS_F[tipo])}"><span class="sc-tipo-f">${esc(TIPOS_F[tipo])}</span>${C[tipo]()}${ficha}</article>`;
  }
  const fuenteJ = {
    errores: [
      { si: (s, p) => p.modo === 'prueba' && Array.isArray(s?.en) && p.afirmaciones.some((a, i) => !a.prueba && s.en[i] === 0), dice: () => 'Pusiste como probado algo que la fuente no muestra: una fuente prueba lo que su autor vio, dijo o registró, no lo que pasó después ni lo que pensaban otros.', ej: p => ({ en: p.afirmaciones.map(a => 0) }) },
      { si: (s, p) => p.modo === 'prueba' && Array.isArray(s?.en) && p.afirmaciones.some((a, i) => a.prueba && s.en[i] === 1), dice: () => 'Dejaste por fuera algo que la fuente sí registra: vuelve a mirarla y busca la frase o el detalle que lo muestra.', ej: p => ({ en: p.afirmaciones.map(() => 1) }) },
      { si: (s, p) => p.modo === 'contexto' && Array.isArray(s?.fill) && s.fill.some(t => (p.extra || []).includes(t)), dice: () => 'Uno de los datos de la ficha no sale de la fuente: el autor, la fecha y el propósito se leen en el documento mismo.', ej: p => ({ fill: p.answer.map((x, i) => (i === p.answer.length - 1 && p.extra?.length ? p.extra[0] : x)) }) },
      { si: (s, p) => p.modo === 'contexto' && Array.isArray(s?.fill) && p.answer.some((x, i) => s.fill[i] !== x), dice: () => 'Hay datos de la ficha cruzados: quién la hizo, cuándo y para qué son preguntas distintas.', ej: p => { const f = [...p.answer]; [f[0], f[1]] = [f[1], f[0]]; return { fill: f }; } },
      { si: (s, p) => p.modo === 'toca' && Array.isArray(s?.marcas) && s.marcas.some(i => !p.sostienen.includes(i)), dice: () => 'Marcaste un trozo que habla del tema pero no sostiene la idea: busca el que, si lo quitas, deja la idea sin apoyo.', ej: p => ({ marcas: trozos(p.fuente).map((_, i) => i).filter(i => !p.sostienen.includes(i)).slice(0, 1) }) },
      { si: (s, p) => p.modo === 'toca' && Array.isArray(s?.marcas) && p.sostienen.some(i => !s.marcas.includes(i)), dice: () => 'Falta algún trozo que también sostiene la idea: vuelve a leer la fuente completa.', ej: p => ({ marcas: p.sostienen.slice(1) }) },
    ],
    grade(s, p) {
      if (p.modo === 'contexto') return { ok: Array.isArray(s?.fill) && p.answer.every((x, i) => s.fill[i] === x), solution: p.casillas.map((c, i) => `${c}: ${crudo(p.answer[i])}`).join(' · ') };
      if (p.modo === 'toca') return { ok: Array.isArray(s?.marcas) && mismos(s.marcas, p.sostienen), solution: p.sostienen.map(i => `«${crudo(trozos(p.fuente)[i])}»`).join(' ') };
      return { ok: Array.isArray(s?.en) && p.afirmaciones.every((a, i) => s.en[i] === (a.prueba ? 0 : 1)), solution: `Lo prueba: ${p.afirmaciones.filter(a => a.prueba).map(a => crudo(a.t)).join('; ') || '—'} · No lo prueba: ${p.afirmaciones.filter(a => !a.prueba).map(a => crudo(a.t)).join('; ') || '—'}` };
    },
    solve: p => (p.modo === 'contexto' ? { fill: [...p.answer] } : p.modo === 'toca' ? { marcas: [...p.sostienen].sort((a, b) => a - b) } : { en: p.afirmaciones.map(a => (a.prueba ? 0 : 1)) }),
    respuesta: p => (p.modo === 'contexto' ? crudo(p.answer.slice().sort((a, b) => b.length - a.length)[0]) : p.modo === 'toca' ? crudo(trozos(p.fuente)[p.sostienen[0]]) : crudo((p.afirmaciones.find(a => a.prueba) || p.afirmaciones[0]).t)),
    create(host, p, api) {
      if (p.modo === 'toca') {
        const b = caja(host, 'sc-fuente toca'), marcas = []; let locked = false;
        const render = () => { b.innerHTML = `${ayuda('Toca en la fuente los trozos que sostienen la idea: todos y solo esos.')}<div class="sc-idea">${ico('pin')}<div><span class="sc-kick">La idea</span><p>${fmt(p.idea)}</p></div></div>${fuenteH(p.fuente, { toca: !locked, marcas: locked ? p.sostienen : marcas, bien: locked ? p.sostienen : null })}`; if (locked) b.dataset.lock = '1'; };
        b.addEventListener('click', e => { if (locked) return; const t = e.target.closest('[data-t]'); if (!t) return; const i = +t.dataset.t, k = marcas.indexOf(i); if (k >= 0) marcas.splice(k, 1); else marcas.push(i); api.sfx?.tap?.(); render(); api.ready(marcas.length > 0); });
        b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-t]')) { e.preventDefault(); e.target.click(); } });
        render(); api.ready(false);
        return { loaded: Promise.resolve(), getState: () => ({ marcas: [...marcas].sort((a, c) => a - c) }), lock() { locked = true; render(); }, destroy() { b.remove(); }, peek: () => ({ marcas, solve: p.sostienen }) };
      }
      if (p.modo === 'contexto') {
        const fs = [...new Set([...p.answer, ...(p.extra || [])])];
        const t = tablero(host, 'sc-fuente contexto', {
          tipo: 'slots', metas: p.casillas.length, auto: true, fichas: fs.map(x => `<span>${fmt(x)}</span>`), orden: mezcla(fs.length, semilla(fs.join('|'))),
          pinta: (st, h) => `${ayuda('Completa la ficha de la fuente: arrastra quién la hizo, cuándo y para qué. Sobran datos.')}${fuenteH({ ...p.fuente, ficha: {} }, {
            ficha: `<dl class="sc-ficha-f vacia">${p.casillas.map((c, m) => `<div><dt>${esc(c)}</dt><dd>${h.meta(m, '<span class="sc-vacio">?</span>', '', c)}</dd></div>`).join('')}</dl>`,
          })}${h.banco()}`,
          estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fs[i] : null)) }), sol: () => ({ fill: p.answer.map(x => fs.indexOf(x)) }),
        }, api);
        return t.inst;
      }
      const t = tablero(host, 'sc-fuente prueba', {
        tipo: 'cajas', metas: 2, fichas: p.afirmaciones.map(a => `<span>${fmt(a.t)}</span>`), orden: mezcla(p.afirmaciones.length, semilla(p.afirmaciones.map(a => a.t).join('|'))),
        pinta: (st, h) => `${ayuda('¿Qué puede probar esta fuente? Suelta cada afirmación en su bandeja.')}${fuenteH(p.fuente)}
          <div class="sc-bandejas"><div class="sc-bandeja si"><b class="sc-rotulo">${ico('escudo')}La fuente lo prueba</b>${h.meta(0, '<span class="sc-vacio">suelta aquí</span>', 'sc-zona', 'La fuente lo prueba')}</div><div class="sc-bandeja no"><b class="sc-rotulo">${ico('reloj')}No lo prueba</b>${h.meta(1, '<span class="sc-vacio">suelta aquí</span>', 'sc-zona', 'No lo prueba')}</div></div>${h.banco()}`,
        estado: st => ({ en: st.en.map(x => (x >= 0 ? x : null)) }), sol: () => ({ en: p.afirmaciones.map(a => (a.prueba ? 0 : 1)) }),
      }, api);
      return t.inst;
    },
  };

  // ══ sc-mercado ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
  // Demanda: Q = 9 − P + sD. Oferta: Q = P − 1 + sO. Equilibrio: P = (10 + sD − sO) / 2.
  const equilibrio = (sD, sO) => { const P = (10 + sD - sO) / 2; return { p: P, q: 9 - P + sD }; };
  const corrido = p => p.d ?? 2 * (p.dir < 0 ? -1 : 1);
  const nuevo = p => (p.curva === 'oferta' ? equilibrio(0, corrido(p)) : equilibrio(corrido(p), 0));
  const sentido = (a, b) => (b > a + 1e-9 ? 'sube' : b < a - 1e-9 ? 'baja' : 'no cambia');
  const mercadoJ = {
    errores: [
      { si: (s, p) => p.modo !== 'lee' && s && typeof s === 'object' && 'demanda' in s && s.demanda !== 0 && s.oferta !== 0, dice: () => 'Moviste las dos curvas: este hecho cambia solo a un lado del mercado, el de quienes compran o el de quienes venden.', ej: () => ({ demanda: 1, oferta: 1 }) },
      { si: (s, p) => p.modo !== 'lee' && s && typeof s === 'object' && 'demanda' in s && s[p.curva] === 0 && s[p.curva === 'oferta' ? 'demanda' : 'oferta'] !== 0, dice: () => 'Moviste la curva de quien no cambió: pregúntate si el hecho cambia cuánto quieren comprar las personas o cuánto pueden vender los productores.', ej: p => ({ demanda: p.curva === 'oferta' ? 2 : 0, oferta: p.curva === 'oferta' ? 0 : 2 }) },
      { si: (s, p) => p.modo !== 'lee' && s && typeof s === 'object' && 'demanda' in s && Math.sign(s[p.curva]) === -Math.sign(p.dir) && s[p.curva === 'oferta' ? 'demanda' : 'oferta'] === 0, dice: () => 'Es la curva que cambia, pero la corriste hacia el lado contrario: con este hecho, ¿hay más o menos de ese bien a cada precio?', ej: p => ({ demanda: p.curva === 'demanda' ? -2 * p.dir : 0, oferta: p.curva === 'oferta' ? -2 * p.dir : 0 }) },
      { si: (s, p) => p.modo === 'lee' && s && typeof s === 'object' && s.q != null && (Math.abs(s.q - nuevo(p).q) > 0.5 || Math.abs(s.p - nuevo(p).p) > 0.5), dice: () => 'Tu punto no está donde se cruzan las dos curvas de ahora: el nuevo equilibrio está en el cruce de la curva que se movió con la que se quedó quieta.', ej: () => ({ q: 4, p: 5 }) },
    ],
    grade(s, p) {
      const e = nuevo(p), txt = `${p.curva === 'oferta' ? 'La oferta' : 'La demanda'} se corre a la ${p.dir > 0 ? 'derecha' : 'izquierda'}: el precio ${sentido(5, e.p)} y la cantidad ${sentido(4, e.q)}.`;
      if (p.modo === 'lee') return { ok: !!s && s.q != null && Math.abs(s.q - e.q) <= 0.5 && Math.abs(s.p - e.p) <= 0.5, solution: txt };
      const otra = p.curva === 'oferta' ? 'demanda' : 'oferta';
      return { ok: !!s && Math.sign(s[p.curva] || 0) === Math.sign(p.dir) && (s[otra] || 0) === 0, solution: txt };
    },
    solve: p => (p.modo === 'lee' ? { ...nuevo(p) } : { demanda: p.curva === 'demanda' ? corrido(p) : 0, oferta: p.curva === 'oferta' ? corrido(p) : 0 }),
    respuesta: p => (p.modo === 'lee' ? `el precio ${sentido(5, nuevo(p).p)} y la cantidad ${sentido(4, nuevo(p).q)}` : `${p.curva} a la ${p.dir > 0 ? 'derecha' : 'izquierda'}`),
    create(host, p, api) {
      const lee = p.modo === 'lee', W = 320, H = 250, X0 = 44, Y0 = 212, K = 15.5;   // 1 unidad = K px
      const X = q => X0 + q * K, Y = pp => Y0 - pp * K;
      const st = lee ? { q: 2, p: 9 } : { demanda: 0, oferta: 0 };
      let locked = false, drag = null;
      const b = caja(host, `sc-mercado ${lee ? 'lee' : 'corre'}`);
      const recta = (tipo, s, cls) => {   // segmento de la curva dentro del plano: P de 0.5 a 10
        const q = pp => (tipo === 'demanda' ? 9 - pp + s : pp - 1 + s), a = 0.6, c = 10.6;
        const d = `M${X(q(a)).toFixed(1)} ${Y(a).toFixed(1)} L${X(q(c)).toFixed(1)} ${Y(c).toFixed(1)}`;
        return `<path class="${cls}" d="${d}"/>${!lee && /sc-curva/.test(cls) ? `<path class="sc-hit" data-curva="${tipo}" d="${d}"/>` : ''}`;
      };
      const asa = tipo => { const s = lee ? (p.curva === tipo ? corrido(p) : 0) : st[tipo], pp = tipo === 'demanda' ? 9.2 : 9.2, q = tipo === 'demanda' ? 9 - pp + s : pp - 1 + s; return [X(q), Y(pp)]; };
      const render = () => {
        const sD = lee ? (p.curva === 'demanda' ? corrido(p) : 0) : (locked ? mercadoJ.solve(p).demanda : st.demanda);
        const sO = lee ? (p.curva === 'oferta' ? corrido(p) : 0) : (locked ? mercadoJ.solve(p).oferta : st.oferta);
        const e0 = equilibrio(0, 0), e = equilibrio(sD, sO), pt = lee ? (locked ? nuevo(p) : st) : e;
        const grid = Array.from({ length: 11 }, (_, k) => `<path class="sc-cuad" d="M${X(k)} ${Y(0)} V${Y(11.5)} M${X0} ${Y(k)} H${X(15)}"/>`).join('');
        const mov = (sD !== 0 || sO !== 0);
        const asas = lee ? '' : ['demanda', 'oferta'].map(tipo => { const [x, y] = asa(tipo); return `<g class="sc-asa a-${tipo}" data-curva="${tipo}" role="slider" tabindex="0" aria-label="Curva de ${tipo}. Flechas para correrla" aria-valuemin="-3" aria-valuemax="3" aria-valuenow="${st[tipo]}"><circle class="sc-asa-h" cx="${x}" cy="${y}" r="22"/><circle class="sc-asa-c" cx="${x}" cy="${y}" r="9"/><path class="sc-asa-f" d="M${x - 5} ${y} h10 M${x - 5} ${y} l3 -3 M${x - 5} ${y} l3 3 M${x + 5} ${y} l-3 -3 M${x + 5} ${y} l-3 3"/></g>`; }).join('');
        b.innerHTML = `<div class="sc-hecho">${ico('periodico')}<div><span class="sc-kick">Noticia</span><p>${fmt(p.hecho)}</p></div></div>
          ${ayuda(lee ? 'Una curva ya se corrió. Arrastra el punto hasta el nuevo equilibrio: mira qué pasa con el precio y la cantidad.' : 'Arrastra la curva que cambia con la noticia, hacia el lado que toca. El punto de equilibrio se mueve solo.')}
          <svg class="sc-plano" viewBox="0 0 ${W} ${H}" role="img" aria-label="Oferta y demanda de ${esc(p.bien)}">
            <g class="sc-plaza" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path class="sc-toldo t${k % 2}" d="M${150 + k * 21} 14 h21 l-3 14 h-15 z"/>`).join('')}</g>
            ${grid}<path class="sc-ejes" d="M${X0} ${Y(11.6)} V${Y0} H${X(15.4)}"/><text class="sc-eje-t" x="${X0 - 6}" y="${Y(11.6) - 6}">Precio</text><text class="sc-eje-t" x="${X(15.4)}" y="${Y0 + 26}" text-anchor="end">Cantidad de ${esc(p.bien)}</text>
            ${mov || lee ? recta('demanda', 0, 'sc-viejo') + recta('oferta', 0, 'sc-viejo') : ''}
            ${recta('demanda', sD, 'sc-curva c-demanda')}${recta('oferta', sO, 'sc-curva c-oferta')}
            <text class="sc-curva-t t-demanda" x="${X(9 - 0.8 + sD) + 6}" y="${Y(0.8)}">D</text><text class="sc-curva-t t-oferta" x="${X(10.4 - 1 + sO) + 6}" y="${Y(10.4) + 4}">O</text>
            ${mov || lee ? `<circle class="sc-eq-viejo" cx="${X(e0.q)}" cy="${Y(e0.p)}" r="4"/>` : ''}
            <path class="sc-guias" d="M${X0} ${Y(pt.p)} H${X(pt.q)} V${Y0}"/><text class="sc-lect" x="${X0 - 6}" y="${Y(pt.p) + 4}" text-anchor="end">${(Math.round(pt.p * 10) / 10).toString().replace('.', ',')}</text><text class="sc-lect" x="${X(pt.q)}" y="${Y0 + 13}" text-anchor="middle">${(Math.round(pt.q * 10) / 10).toString().replace('.', ',')}</text>
            <g class="sc-eq${lee ? ' movil' : ''}"${lee ? ' role="slider" tabindex="0" aria-label="Punto de equilibrio. Flechas para moverlo"' : ''}><circle class="sc-eq-h" cx="${X(pt.q)}" cy="${Y(pt.p)}" r="20"/><circle class="sc-eq-c" cx="${X(pt.q)}" cy="${Y(pt.p)}" r="7"/></g>${asas}
          </svg>
          <p class="sc-lectura">${lee ? `Con tu punto: precio ${(Math.round(pt.p * 10) / 10).toString().replace('.', ',')} (antes 5) · cantidad ${(Math.round(pt.q * 10) / 10).toString().replace('.', ',')} (antes 4)` : `Equilibrio: precio ${String(e.p).replace('.', ',')} · cantidad ${String(e.q).replace('.', ',')}`}</p>`;
        if (locked) b.dataset.lock = '1';
      };
      const svgPt = e => { const sv = b.querySelector('.sc-plano'), r = sv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
      b.addEventListener('pointerdown', e => {
        if (locked) return;
        const g = e.target.closest('.sc-asa, .sc-eq.movil');
        let tipo = g?.dataset.curva || (g ? 'eq' : null);
        if (!tipo && !lee && e.target.closest('.sc-hit')) tipo = e.target.closest('.sc-hit').dataset.curva;
        if (!tipo) return;
        e.preventDefault(); const [x0] = svgPt(e);
        drag = { tipo, id: e.pointerId, x0, s0: tipo === 'eq' ? 0 : st[tipo] };
        try { b.setPointerCapture(e.pointerId); } catch (_) { /* sin captura también sirve */ }
      });
      b.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        e.preventDefault(); const [x, y] = svgPt(e);
        if (drag.tipo === 'eq') { const q = Math.max(0, Math.min(14, Math.round(((x - X0) / K) * 2) / 2)), pp = Math.max(0, Math.min(11, Math.round(((Y0 - y) / K) * 2) / 2)); if (q !== st.q || pp !== st.p) { st.q = q; st.p = pp; render(); api.ready(true); } return; }
        const s = Math.max(-3, Math.min(3, Math.round(drag.s0 + (x - drag.x0) / K)));
        if (s !== st[drag.tipo]) { st[drag.tipo] = s; render(); api.ready(st.demanda !== 0 || st.oferta !== 0); }
      });
      const fin = e => { if (drag && e.pointerId === drag.id) { drag = null; api.sfx?.tap?.(); } };
      b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
      b.addEventListener('keydown', e => {
        if (locked) return;
        const g = e.target.closest('.sc-asa, .sc-eq.movil'); if (!g) return;
        const dx = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, dy = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0;
        if (!dx && !dy) return; e.preventDefault();
        if (g.dataset.curva) { st[g.dataset.curva] = Math.max(-3, Math.min(3, st[g.dataset.curva] + dx)); api.ready(st.demanda !== 0 || st.oferta !== 0); }
        else { st.q = Math.max(0, Math.min(14, st.q + dx * 0.5)); st.p = Math.max(0, Math.min(11, st.p + dy * 0.5)); api.ready(true); }
        render(); b.querySelector(g.dataset.curva ? `.sc-asa[data-curva="${g.dataset.curva}"]` : '.sc-eq.movil')?.focus();
      });
      render(); api.ready(false);
      return { loaded: Promise.resolve(), getState: () => ({ ...st }), lock() { locked = true; Object.assign(st, mercadoJ.solve(p)); render(); }, destroy() { b.remove(); }, peek: () => ({ st, solve: mercadoJ.solve(p) }) };
    },
  };

  // ══ sc-grafica ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const VEREDICTO = ['La gráfica lo apoya', 'Lo contradice', 'No lo dice'], V = { apoya: 0, contradice: 1, nodice: 2 };
  function graficaSVG(p) {
    const W = 320, H = p.tipo === 'piramide' ? 40 + p.etiquetas.length * 22 : 210;
    const num = v => String(Math.round(v * 10) / 10).replace('.', ',');
    if (p.tipo === 'piramide') {
      const [hs, ms] = p.series, max = Math.max(...hs.valores, ...ms.valores), cx = 160, ancho = 120, fila = 22;
      return `<svg class="sc-graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(crudo(p.titulo))}"><text class="sc-leyenda" x="${cx - 14}" y="14" text-anchor="end">${esc(hs.nombre)}</text><text class="sc-leyenda" x="${cx + 14}" y="14">${esc(ms.nombre)}</text>
        ${p.etiquetas.map((et, k) => { const y = H - 14 - (k + 1) * fila, wh = (hs.valores[k] / max) * ancho, wm = (ms.valores[k] / max) * ancho; return `<rect class="sc-barra s0" x="${cx - 14 - wh}" y="${y}" width="${wh}" height="${fila - 4}" rx="2"/><rect class="sc-barra s1" x="${cx + 14}" y="${y}" width="${wm}" height="${fila - 4}" rx="2"/><text class="sc-et" x="${cx}" y="${y + fila / 2 + 2}" text-anchor="middle">${esc(et)}</text><text class="sc-val" x="${cx - 18 - wh}" y="${y + fila / 2 + 2}" text-anchor="end">${num(hs.valores[k])}</text><text class="sc-val" x="${cx + 18 + wm}" y="${y + fila / 2 + 2}">${num(ms.valores[k])}</text>`; }).join('')}
        <path class="sc-ejes" d="M${cx - 14} ${H - 12} V20 M${cx + 14} ${H - 12} V20"/></svg>`;
    }
    const todos = p.series.flatMap(s => s.valores), max = Math.max(...todos) * 1.12 || 1, min = Math.min(0, ...todos);
    const X0 = 38, X1 = 312, Y0 = 176, Y1 = 22, n = p.etiquetas.length, Y = v => Y0 - ((v - min) / (max - min)) * (Y0 - Y1);
    const paso = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 5000].find(s => (max - min) / s <= 5) || 10000;
    const lineas = []; for (let v = Math.ceil(min / paso) * paso; v <= max; v += paso) lineas.push(v);
    const grid = lineas.map(v => `<path class="sc-cuad" d="M${X0} ${Y(v)} H${X1}"/><text class="sc-val" x="${X0 - 4}" y="${Y(v) + 4}" text-anchor="end">${num(v)}</text>`).join('');
    const cw = (X1 - X0) / n, ets = p.etiquetas.map((et, k) => `<text class="sc-et" x="${X0 + cw * (k + 0.5)}" y="${Y0 + 15}" text-anchor="middle">${esc(et)}</text>`).join('');
    let cuerpo = '';
    if (p.tipo === 'lineas') {
      cuerpo = p.series.map((s, j) => `<path class="sc-serie s${j % 4}" d="${s.valores.map((v, k) => `${k ? 'L' : 'M'}${(X0 + cw * (k + 0.5)).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ')}"/>${s.valores.map((v, k) => `<circle class="sc-pt s${j % 4}" cx="${X0 + cw * (k + 0.5)}" cy="${Y(v)}" r="3.5"/>`).join('')}`).join('');
    } else {
      const ns = p.series.length, bw = Math.min(26, (cw - 8) / ns);
      cuerpo = p.series.map((s, j) => s.valores.map((v, k) => { const x = X0 + cw * (k + 0.5) - (ns * bw) / 2 + j * bw; return `<rect class="sc-barra s${j % 4}" x="${x.toFixed(1)}" y="${Math.min(Y(v), Y(0)).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${Math.abs(Y(0) - Y(v)).toFixed(1)}" rx="2"/>${ns === 1 ? `<text class="sc-val" x="${(x + bw / 2 - 1).toFixed(1)}" y="${(Math.min(Y(v), Y(0)) - 4).toFixed(1)}" text-anchor="middle">${num(v)}</text>` : ''}`; }).join('')).join('');
    }
    const ley = p.series.length > 1 ? `<g class="sc-ley">${p.series.map((s, j) => `<rect class="sc-barra s${j % 4}" x="${X0 + j * 110}" y="${H - 14}" width="10" height="10" rx="2"/><text class="sc-leyenda" x="${X0 + 14 + j * 110}" y="${H - 5}">${esc(s.nombre)}</text>`).join('')}</g>` : '';
    return `<svg class="sc-graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(crudo(p.titulo))}">${grid}<path class="sc-ejes" d="M${X0} ${Y1 - 8} V${Y0} H${X1}"/>${cuerpo}${ets}${ley}${p.unidad ? `<text class="sc-leyenda" x="${X0}" y="12">${esc(p.unidad)}</text>` : ''}</svg>`;
  }
  const graficaJ = {
    errores: [
      { si: (s, p) => Array.isArray(s?.en) && p.afirmaciones.some((a, i) => a.v === 'nodice' && (s.en[i] === 0 || s.en[i] === 1)), dice: () => 'Juzgaste con la gráfica una idea que no está en sus datos (habla de causas, del futuro o de algo que no se midió): de eso la gráfica no dice nada.', ej: p => ({ en: p.afirmaciones.map(a => (a.v === 'nodice' ? 0 : V[a.v])) }) },
      { si: (s, p) => Array.isArray(s?.en) && p.afirmaciones.some((a, i) => (a.v === 'apoya' && s.en[i] === 1) || (a.v === 'contradice' && s.en[i] === 0)), dice: () => 'Hay una afirmación al revés: compara con cuidado qué barra o qué punto es mayor y en qué año, antes de decidir si apoya o contradice.', ej: p => ({ en: p.afirmaciones.map(a => (a.v === 'apoya' ? 1 : a.v === 'contradice' ? 0 : 2)) }) },
      { si: (s, p) => Array.isArray(s?.en) && p.afirmaciones.some((a, i) => a.v !== 'nodice' && s.en[i] === 2), dice: () => 'Dijiste que la gráfica no dice algo que sí se puede leer en ella: busca el dato en los ejes y en las barras.', ej: p => ({ en: p.afirmaciones.map(() => 2) }) },
    ],
    grade: (s, p) => ({ ok: Array.isArray(s?.en) && p.afirmaciones.every((a, i) => s.en[i] === V[a.v]), solution: VEREDICTO.map((v, k) => `${v}: ${p.afirmaciones.filter(a => V[a.v] === k).map(a => crudo(a.t)).join('; ') || '—'}`).join(' · ') }),
    solve: p => ({ en: p.afirmaciones.map(a => V[a.v]) }),
    respuesta: p => crudo((p.afirmaciones.find(a => a.v === 'apoya') || p.afirmaciones[0]).t),
    create(host, p, api) {
      const t = tablero(host, 'sc-grafica', {
        tipo: 'cajas', metas: 3, fichas: p.afirmaciones.map(a => `<span>${fmt(a.t)}</span>`), orden: mezcla(p.afirmaciones.length, semilla(p.afirmaciones.map(a => a.t).join('|'))),
        pinta: (st, h) => `${ayuda('Lee la gráfica y suelta cada afirmación donde va.')}<figure class="sc-lamina"><figcaption><b>${fmt(p.titulo)}</b></figcaption>${graficaSVG(p)}${p.fuente ? `<p class="sc-fuente-g">Fuente: ${esc(p.fuente)}</p>` : ''}</figure>
          <div class="sc-bandejas tres">${VEREDICTO.map((v, m) => `<div class="sc-bandeja v${m}"><b class="sc-rotulo">${esc(v)}</b>${h.meta(m, '<span class="sc-vacio">suelta aquí</span>', 'sc-zona', v)}</div>`).join('')}</div>${h.banco()}`,
        estado: st => ({ en: st.en.map(x => (x >= 0 ? x : null)) }), sol: () => ({ en: p.afirmaciones.map(a => V[a.v]) }),
      }, api);
      return t.inst;
    },
  };

  // ══ sc-urna ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const totalCur = p => p.bancadas.reduce((a, x) => a + x.curules, 0);
  const necesita = p => (p.mayoria === 'calificada' ? Math.ceil((totalCur(p) * 2) / 3) : Math.floor(totalCur(p) / 2) + 1);
  const suma = (p, si) => si.reduce((a, i) => a + (p.bancadas[i]?.curules || 0), 0);
  const curulesOk = (p, si) => { const s = suma(p, si), need = necesita(p); return s >= need && (!p.minima || si.every(i => s - p.bancadas[i].curules < need)); };
  const coalicion = p => {
    const n = p.bancadas.length; let mejor = null;
    for (let m = 1; m < 1 << n; m++) { const si = []; for (let i = 0; i < n; i++) if (m & (1 << i)) si.push(i); if (curulesOk(p, si) && (!mejor || si.length < mejor.length || (si.length === mejor.length && suma(p, si) < suma(p, mejor)))) mejor = si; }
    return mejor || [];
  };
  const pasoU = p => p.paso || 5;
  const cumple = (p, pct) => (p.base === 'si' ? (pct / 100) * (p.si ?? 0.5) : pct / 100) >= p.umbral - 1e-9;
  const minima = p => { for (let pct = pasoU(p); pct <= 100; pct += pasoU(p)) if (cumple(p, pct)) return pct; return 100; };
  const miles = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const urnaJ = {
    errores: [
      { si: (s, p) => p.modo !== 'participa' && Array.isArray(s?.si) && suma(p, s.si) < necesita(p), dice: () => 'Con esas bancadas no alcanzan los votos: cuenta cuántas curules hacen falta para pasar de la mitad (o llegar a los dos tercios).', ej: () => ({ si: [] }) },
      { si: (s, p) => p.modo !== 'participa' && p.minima && Array.isArray(s?.si) && suma(p, s.si) >= necesita(p) && !curulesOk(p, s.si), dice: () => 'Alcanzan, pero sobra alguien: si quitas una bancada, la mayoría se sostiene. En una coalición mínima nadie sobra.', ej: p => ({ si: p.bancadas.map((_, i) => i) }) },
      { si: (s, p) => p.modo === 'participa' && s?.participacion != null && !cumple(p, s.participacion), dice: () => 'Con esa participación no se llega al umbral: compara los votos que cuentan con el mínimo que exige la regla.', ej: p => ({ participacion: Math.max(0, minima(p) - pasoU(p)) }) },
      { si: (s, p) => p.modo === 'participa' && p.pide !== 'valida' && s?.participacion != null && cumple(p, s.participacion) && s.participacion !== minima(p), dice: () => 'Se cumple, pero no es lo mínimo: baja la participación hasta el punto exacto en que todavía se alcanza el umbral.', ej: p => ({ participacion: Math.min(100, minima(p) + 2 * pasoU(p)) }) },
    ],
    grade(s, p) {
      if (p.modo === 'participa') {
        const m = minima(p), v = s?.participacion;
        return { ok: v != null && cumple(p, v) && (p.pide === 'valida' || v === m), solution: `Con ${m} % de participación (${miles((p.censo * m) / 100)} votos${p.base === 'si' ? `, ${miles((p.censo * m * (p.si ?? 0.5)) / 100)} por el sí` : ''}) se alcanza el umbral de ${miles(p.censo * p.umbral)} votos.` };
      }
      const c = coalicion(p);
      return { ok: Array.isArray(s?.si) && curulesOk(p, s.si), solution: `Se necesitan ${necesita(p)} de ${totalCur(p)} curules. Por ejemplo: ${c.map(i => `${p.bancadas[i].nombre} (${p.bancadas[i].curules})`).join(' + ')} = ${suma(p, c)}.` };
    },
    solve: p => (p.modo === 'participa' ? { participacion: minima(p) } : { si: coalicion(p) }),
    respuesta: p => (p.modo === 'participa' ? `${minima(p)} %` : coalicion(p).map(i => p.bancadas[i].nombre).join(' y ')),
    create(host, p, api) {
      if (p.modo === 'participa') return urnaParticipa(host, p, api);
      const n = p.bancadas.length, tot = totalCur(p), need = necesita(p);
      // Hemiciclo: curules en arcos, de izquierda a derecha por bancada.
      const filas = Math.max(2, Math.min(8, Math.round(Math.sqrt(tot / 4)))), radios = Array.from({ length: filas }, (_, k) => 62 + k * (filas > 1 ? 78 / (filas - 1) : 0));
      const largo = radios.reduce((a, r) => a + r, 0), cupo = radios.map(r => Math.round((r / largo) * tot));
      cupo[filas - 1] += tot - cupo.reduce((a, x) => a + x, 0);
      const sillas = []; radios.forEach((r, k) => { for (let j = 0; j < cupo[k]; j++) { const t = Math.PI * (1 - (cupo[k] > 1 ? j / (cupo[k] - 1) : 0.5)); sillas.push({ x: 160 + r * Math.cos(t), y: 162 - r * Math.sin(t), t }); } });
      sillas.sort((a, c) => c.t - a.t);
      const dueno = []; p.bancadas.forEach((x, i) => { for (let j = 0; j < x.curules; j++) dueno.push(i); });
      const rS = Math.max(2.4, Math.min(9, 0.36 * Math.min(...radios.map((r, k) => (Math.PI * r) / Math.max(1, cupo[k] - 1))), 0.4 * (filas > 1 ? 78 / (filas - 1) : 40)));
      const t = tablero(host, 'sc-urna curules', {
        tipo: 'cajas', metas: 2, ini: p.bancadas.map(() => 1), fichas: p.bancadas.map((x, i) => `<i class="sc-punto b${i % 6}" aria-hidden="true"></i><span>${esc(x.nombre)}</span><b class="sc-cur">${x.curules}</b>`),
        listo: st => st.en.some(x => x === 0),
        pinta: (st, h) => {
          const si = st.en.map((m, i) => (m === 0 ? i : -1)).filter(i => i >= 0), s = suma(p, si);
          return `${ayuda(`Arma la mayoría ${p.mayoria === 'calificada' ? 'calificada (dos tercios)' : 'absoluta (la mitad más uno)'}${p.minima ? ' con una coalición mínima: que ninguna bancada sobre' : ''}. Lleva las bancadas al bloque del sí.`)}
            <figure class="sc-hemi"><svg viewBox="0 0 320 172" role="img" aria-label="Hemiciclo de ${tot} curules">${sillas.map((c, k) => `<circle class="sc-silla b${dueno[k] % 6}${si.includes(dueno[k]) ? ' si' : ''}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${rS.toFixed(1)}"/>`).join('')}
            <path class="sc-mitad" d="M160 ${(162 - radios[filas - 1] - rS - 2).toFixed(1)} V${(162 - radios[filas - 1] - rS - 10).toFixed(1)}"/><text class="sc-cuenta" x="160" y="150" text-anchor="middle">${s}</text><text class="sc-cuenta-s" x="160" y="166" text-anchor="middle">votos por el sí</text></svg>
            <figcaption><span>${p.titulo ? esc(p.titulo) : 'Curules'}: <b>${tot}</b></span><span>Mayoría ${p.mayoria === 'calificada' ? 'calificada' : 'absoluta'}: <b>${need}</b></span><span>Sí: <b>${s}</b></span></figcaption></figure>
            <div class="sc-bloques"><div class="sc-bloque si"><b class="sc-rotulo">${ico('mano')}Votan sí</b>${h.meta(0, '<span class="sc-vacio">trae bancadas</span>', 'sc-zona', 'Votan sí')}</div><div class="sc-bloque no"><b class="sc-rotulo">${ico('grupo')}No acompañan</b>${h.meta(1, '<span class="sc-vacio">vacío</span>', 'sc-zona', 'No acompañan')}</div></div>`;
        },
        estado: st => ({ si: st.en.map((m, i) => (m === 0 ? i : -1)).filter(i => i >= 0) }),
        sol: () => { const c = coalicion(p); return { en: p.bancadas.map((_, i) => (c.includes(i) ? 0 : 1)) }; },
      }, api);
      return t.inst;
    },
  };
  function urnaParticipa(host, p, api) {
    const b = caja(host, 'sc-urna participa'), paso = pasoU(p), st = { participacion: 0 };
    let locked = false;
    b.innerHTML = `${ayuda(p.que || (p.pide === 'valida' ? 'Ajusta la participación para que la votación sea válida.' : 'Ajusta la participación hasta el mínimo con el que la votación es válida.'))}
      <div class="sc-urna-v"></div><label class="sc-dial"><span>Participación <b class="sc-pct">0 %</b></span><input type="range" min="0" max="100" step="${paso}" value="0" aria-label="Participación en porcentaje"></label>`;
    const vivo2 = b.querySelector('.sc-urna-v'), rango = b.querySelector('input[type=range]');
    const render = () => {
      const v = locked ? minima(p) : st.participacion, votos = (p.censo * v) / 100, si = votos * (p.si ?? 0.5), umbral = p.censo * p.umbral;
      const nSi = Math.round(v * (p.si ?? 0.5)), umbralK = Math.ceil(p.umbral * 100 - 1e-9);
      const gente = Array.from({ length: 100 }, (_, k) => `<i class="sc-votante${k < v ? (p.base === 'si' ? (k < nSi ? ' si' : ' no') : ' vota') : ''}${k === umbralK - 1 ? ' umbral' : ''}" aria-hidden="true"></i>`).join('');
      vivo2.innerHTML = `<div class="sc-pueblo" role="img" aria-label="Cada figura es el 1 % del censo">${gente}</div>
        <dl class="sc-cuentas"><div><dt>Censo</dt><dd>${miles(p.censo)}</dd></div><div><dt>Votan</dt><dd>${miles(votos)}</dd></div>${p.base === 'si' ? `<div><dt>Por el sí (${Math.round((p.si ?? 0.5) * 100)} %)</dt><dd>${miles(si)}</dd></div>` : ''}<div class="u"><dt>Umbral: ${p.base === 'si' ? 'votos por el sí' : 'votantes'}, al menos el ${String(Math.round(p.umbral * 1000) / 10).replace('.', ',')} % del censo</dt><dd>${miles(umbral)}</dd></div></dl>`;
      b.querySelector('.sc-pct').textContent = `${v} %`; rango.value = v; rango.disabled = locked;
      if (locked) b.dataset.lock = '1';
    };
    rango.addEventListener('input', () => { if (locked) return; st.participacion = +rango.value; render(); api.ready(true); });
    b.addEventListener('click', e => { if (locked) return; const g = e.target.closest('.sc-votante'); if (!g) return; const k = [...b.querySelectorAll('.sc-votante')].indexOf(g); st.participacion = Math.min(100, Math.ceil((k + 1) / paso) * paso); api.sfx?.tap?.(); render(); api.ready(true); });
    render(); api.ready(false);
    return { loaded: Promise.resolve(), getState: () => ({ ...st }), lock() { locked = true; st.participacion = minima(p); render(); }, destroy() { b.remove(); }, peek: () => ({ st, solve: minima(p) }) };
  }

  // ══ sc-camino ══════════════════════════════════════════════════════════════════════════════════════════════════════════════
  const caminoJ = {
    errores: [
      { si: (s, p) => Array.isArray(s?.fill) && s.fill.some(t => (p.extra || []).includes(t)), dice: () => 'Una de las estaciones que pusiste no hace parte de este trámite: revisa quién interviene de verdad en cada paso.', ej: p => ({ fill: p.pasos.map((x, i) => (i === 1 && p.extra?.length ? p.extra[0] : x)) }) },
      { si: (s, p) => Array.isArray(s?.fill) && s.fill[0] != null && s.fill[0] !== p.pasos[0], dice: () => 'El camino no empieza así: busca el paso que pone en marcha todo, el que no necesita de ningún otro antes.', ej: p => ({ fill: [...p.pasos].reverse() }) },
      { si: (s, p) => Array.isArray(s?.fill) && !s.fill.some(t => (p.extra || []).includes(t)) && !igual(s.fill, p.pasos), dice: () => 'Hay estaciones cambiadas: cada paso necesita que el anterior ya haya ocurrido (no se sanciona antes de aprobar, ni se decide antes de pedir).', ej: p => { const f = [...p.pasos]; const k = f.length - 1; [f[k], f[k - 1]] = [f[k - 1], f[k]]; return { fill: f }; } },
    ],
    grade: (s, p) => ({ ok: igual(s?.fill, p.pasos), solution: p.pasos.map((x, i) => `${i + 1}. ${crudo(x)}`).join(' → ') }),
    solve: p => ({ fill: [...p.pasos] }),
    respuesta: p => crudo(p.pasos[p.pasos.length - 1]),
    create(host, p, api) {
      const fs = [...p.pasos, ...(p.extra || [])], n = p.pasos.length, fijas = {};
      (p.fija || []).forEach(m => { fijas[m] = m; });
      const t = tablero(host, 'sc-camino', {
        tipo: 'slots', metas: n, auto: true, fijas, fichas: fs.map(x => `<span>${fmt(x)}</span>`), orden: mezcla(fs.length, semilla(fs.join('|'))),
        pinta: (st, h) => `${ayuda('Pon las estaciones del camino en orden. Sobran pasos que no hacen parte del trámite.')}${p.titulo ? `<p class="sc-ruta-t">${ico('pin')}${fmt(p.titulo)}</p>` : ''}
          <div class="sc-sendero${h.locked() ? ' llego' : ''}" style="--n:${n}"><svg class="sc-via" viewBox="0 0 60 ${n * 100}" preserveAspectRatio="none" aria-hidden="true"><path class="sc-via-b" d="M30 0 ${Array.from({ length: n }, (_, k) => `Q${k % 2 ? 52 : 8} ${k * 100 + 50} 30 ${(k + 1) * 100}`).join(' ')}"/><path class="sc-via-l" d="M30 0 ${Array.from({ length: n }, (_, k) => `Q${k % 2 ? 52 : 8} ${k * 100 + 50} 30 ${(k + 1) * 100}`).join(' ')}"/></svg>
          <span class="sc-caminante" aria-hidden="true">${vivo(`<svg viewBox="-24 -100 48 104">${persona(0, 0, 1, { ropa: 'a', brazos: 'saluda', cara: 'feliz' }, 1)}</svg>`)}</span>
          <ol class="sc-estaciones">${Array.from({ length: n }, (_, m) => `<li class="sc-estacion"><span class="sc-hito-n">${m + 1}</span>${h.meta(m, '<span class="sc-vacio">paso</span>', '', `Estación ${m + 1}`)}</li>`).join('')}</ol>
          <span class="sc-meta-f" aria-hidden="true">${ico('bandera')}</span></div>${h.banco('Las fichas que quedan no hacen parte del camino.')}`,
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fs[i] : null)) }), sol: () => ({ fill: p.pasos.map((_, i) => i) }),
      }, api);
      return t.inst;
    },
  };

  // Los errores son de un modo: con los datos de otro modo (o un estado raro) no saltan ni se caen.
  const seguro = j => { j.errores = j.errores.map(x => ({ ...x, si: (s, p) => { try { return !!x.si(s, p); } catch (_) { return false; } }, ...(x.ej ? { ej: p => { try { return x.ej(p); } catch (_) { return {}; } } } : {}) })); return j; };
  [lineaJ, causaJ, redJ, poderJ, puertaJ, actoresJ, fuenteJ, mercadoJ, graficaJ, urnaJ, caminoJ].forEach(seguro);
  const JUEGOS = { 'sc-linea': lineaJ, 'sc-causa': causaJ, 'sc-red': redJ, 'sc-poder': poderJ, 'sc-puerta': puertaJ, 'sc-actores': actoresJ, 'sc-fuente': fuenteJ,
    'sc-mercado': mercadoJ, 'sc-grafica': graficaJ, 'sc-urna': urnaJ, 'sc-camino': caminoJ };
  return { JUEGOS, ICONOS, ico, persona, retrato, fuenteH, graficaSVG, romano, siglo, equilibrio, coalicion, necesita, minima, SALAS, TIPOS_F, POSTURA, VEREDICTO };
})();

for (const [k, v] of Object.entries(SOC.JUEGOS)) GAMES[k] = v;
;
//#archivo js/games/inferir-escena.js
// Ejercicios de lectura sobre la hoja · Preicfes «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir). Van por datos.
{
  const { esc, completo, hoja, zona, zonas, toca } = HOJA;
  // Dos pistas arriba y, debajo, lo que juntas permiten saber. Sobran fichas: detalles y conclusiones que se pasan.
  zonas('suma-pistas', {
    varias: true, rot: (p, i) => ['pista', 'deducción'][i],
    escena: p => `${hoja(p, { nums: p.nums })}<div class="hj-marco"><small>dos pistas del texto</small>${zona(0, 'las pistas', '', 'las pistas')}</div><div class="hj-marco"><small>entonces se puede saber que…</small>${zona(1, 'la deducción', '', 'la deducción')}</div>${completo(p.doc)}`,
    ayuda: 'Lleva arriba las dos pistas y abajo lo que juntas permiten saber. Sobran fichas.',
  });
  // Se tachan las palabras que opinan; lo que queda es el hecho.
  const trozos = p => p.texto.split('|');
  toca('quita-opinion', {
    modo: 'tacha', claves: p => trozos(p).map((_, i) => i).filter(i => i % 2),
    texto: p => `Queda: ${trozos(p).filter((_, i) => !p.va.includes(i)).join('').replace(/\s+/g, ' ').replace(/ ([,.;])/g, '$1').trim()}`,
    ayuda: 'Toca una palabra para tacharla; otro toque la devuelve.',
    escena: (p, T) => `<article class="hj-hoja hj-orden"><p>${trozos(p).map((t, i) => (i % 2 ? T(i, t) : esc(t))).join('')}</p></article>${completo(p.doc)}`,
  });
}
;
//#archivo js/explora-atmosfera.js
// Atmósfera de la lección (spec 2026-12-04-matematicas-lista): detrás de la explicación, cada mundo de Matemáticas del Preicfes
// lleva un motivo propio dibujado a línea fina (rectas que suben, parábolas, cubos, una balanza…) que se mueve muy despacio y
// se desplaza un poco al pasar de paso. Es adorno: no lleva texto, no recibe toques y se queda quieto con «reducir movimiento».
// Los colores salen de la lección (clases .atm-*, final de css/explora.css): aquí no se escribe ninguno.
// Va después de explora-viva.js.
const ATM = (() => {
  const W = 360, H = 640;
  const n = v => Math.round(v * 10) / 10;
  const L = (x1, y1, x2, y2, c = '') => `<line class="atm-l ${c}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
  const P = (d, c = '', at = '') => `<path class="atm-l ${c}"${at ? ' ' + at : ''} d="${d}"/>`;
  const C = (x, y, r, c = 'atm-p', at = '') => `<circle class="${c}"${at ? ' ' + at : ''} cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
  const R = (x, y, w, h, c = 'atm-l', at = '') => `<rect class="${c}"${at ? ' ' + at : ''} x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="2"/>`;
  const G = (c, s, st = '') => `<g class="${c}"${st ? ` style="${st}"` : ''}>${s}</g>`;
  const rep = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  // Azar que no cambia: la misma lámina cada vez.
  const azar = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const curva = (f, x0, x1, paso = 8) => { let d = ''; for (let x = x0; x <= x1; x += paso) d += `${d ? 'L' : 'M'}${n(x)} ${n(f(x))}`; return d; };
  const cubo = (x, y, a) => { const h = a * 0.5, w = a * 0.87; return P(`M${n(x)} ${n(y)}l${n(w)} ${n(-h)}l${n(w)} ${n(h)}l${n(-w)} ${n(h)}zM${n(x)} ${n(y)}v${n(a)}l${n(w)} ${n(h)}l${n(w)} ${n(-h)}v${n(-a)}M${n(x + w)} ${n(y + h)}v${n(a)}`); };

  // Los puntos de cada cara de un dado (del 1 al 5), sobre una cuadrícula de 3 × 3.
  const CARAS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8]];

  const motivos = {
    // Valor posicional: columnas de bloques, cada una más alta que la anterior.
    cuentas: () => rep(4, i => G('atm-respira', rep(3 + i * 2, j => R(40 + i * 84, 560 - j * 26 - i * 30, 46, 18)), `--atm-d:${i * 0.9}s`)),
    // La recta numérica y sus saltos.
    numeros: () => G('atm-deriva', L(-20, 470, 380, 470) + rep(13, i => L(i * 30, 462, i * 30, 478)) + rep(5, i => P(`M${60 + i * 60} 470q30 ${-58 - i * 10} 60 0`, 'atm-s'))) + rep(6, i => C(40 + i * 62, 150 + (i % 2) * 40, 3 + (i % 3))),
    // Cuadrados que se duplican.
    potencias: () => G('atm-gira', rep(5, i => R(180 - 12 * 2 ** i / 2, 330 - 12 * 2 ** i / 2, 12 * 2 ** i, 12 * 2 ** i)), 'transform-origin:180px 330px;--atm-t:140s'),
    // Dos barras con las mismas partes: la misma razón a otra escala.
    proporcion: () => G('atm-deriva', R(30, 150, 120, 16) + rep(3, i => L(60 + i * 30, 150, 60 + i * 30, 166)) + R(30, 500, 300, 40) + rep(3, i => L(105 + i * 75, 500, 105 + i * 75, 540)) + L(30, 166, 30, 500, 'atm-s') + L(150, 166, 330, 500, 'atm-s')),
    // Cien casillas.
    base: () => rep(10, i => rep(10, j => C(45 + i * 30, 185 + j * 30, (i + j) % 7 === 0 ? 4 : 1.6, (i * 3 + j) % 11 === 0 ? 'atm-p atm-respira' : 'atm-p'))),
    // Rayitas de conteo que se vuelven barras.
    frecuencias: () => rep(5, i => G('atm-respira', rep(4, j => L(34 + i * 64 + j * 9, 150, 34 + i * 64 + j * 9, 182)) + L(28 + i * 64, 178, 70 + i * 64, 154) + R(34 + i * 64, 560 - [70, 130, 190, 110, 50][i], 36, [70, 130, 190, 110, 50][i]), `--atm-d:${i * 0.7}s`)),
    // Barras y la línea del centro.
    datos: () => rep(7, i => R(28 + i * 46, 540 - [60, 120, 210, 260, 190, 110, 50][i], 30, [60, 120, 210, 260, 190, 110, 50][i])) + L(10, 540, 350, 540) + L(180, 240, 180, 560, 'atm-s atm-respira'),
    // Una nube de puntos alrededor de una tendencia.
    dispersion: () => { const r = azar(7); return L(20, 560, 340, 180, 'atm-s') + rep(34, i => { const x = 30 + r() * 300; return C(x, 570 - x * 1.15 + (r() - 0.5) * 150, 2.2 + r() * 2.4, i % 9 ? 'atm-p' : 'atm-p atm-respira'); }); },
    // Dados y lo que cae.
    azar: () => { const r = azar(11); return rep(5, i => { const x = 40 + r() * 250, y = 130 + i * 92, a = 44; return G('atm-flota', R(x, y, a, a) + CARAS[(i * 2) % 5].map(k => C(x + 11 + (k % 3) * 11, y + 11 + Math.floor(k / 3) * 11, 2.6)).join(''), `--atm-d:${i * 0.8}s`); }); },
    // La regla y el transportador.
    medida: () => L(24, 120, 24, 600) + rep(25, i => L(24, 120 + i * 20, i % 5 ? 34 : 44, 120 + i * 20)) + P('M70 520a130 130 0 0 1 260 0', 'atm-s') + G('atm-vaiven', L(200, 520, 290, 430), 'transform-origin:200px 520px') + rep(7, i => L(200 + 122 * Math.cos(Math.PI * (i + 1) / 8), 520 - 122 * Math.sin(Math.PI * (i + 1) / 8), 200 + 130 * Math.cos(Math.PI * (i + 1) / 8), 520 - 130 * Math.sin(Math.PI * (i + 1) / 8))),
    // El triángulo rectángulo con sus tres cuadrados.
    forma: () => G('atm-vaiven', P('M120 400h120v-90z') + R(120, 400, 120, 120) + R(240, 310, 90, 90) + P('M120 400l-90 -120l120 -90l90 120', 'atm-s'), 'transform-origin:180px 400px;--atm-a:3deg'),
    // Cubos apilados, en isométrico.
    espacio: () => G('atm-flota', cubo(96, 330, 56) + cubo(144.7, 358, 56) + cubo(144.7, 302, 56) + cubo(48, 420, 40) + cubo(232, 250, 34)),
    // Rectas con la misma pendiente y una que la cambia.
    lineal: () => G('atm-deriva', rep(6, i => L(-20, 660 - i * 70, 380, 380 - i * 70, i === 2 ? '' : 'atm-s')) + L(-20, 600, 380, 90) + rep(4, i => C(60 + i * 80, 558 - i * 56 + 0, 3))),
    // La balanza: los dos lados pesan lo mismo.
    ecuaciones: () => L(180, 300, 180, 520) + P('M130 520h100') + G('atm-vaiven', L(60, 300, 300, 300) + L(60, 300, 60, 360) + L(300, 300, 300, 360) + P('M30 360h60') + P('M270 360h60') + R(44, 334, 14, 24) + R(62, 334, 14, 24) + C(300, 346, 12, 'atm-l'), 'transform-origin:180px 300px;--atm-a:4deg'),
    // Parábolas de una misma familia.
    curvas: () => G('atm-deriva', rep(5, i => P(curva(x => 560 - (0.9 + i * 0.45) * (1 - ((x - 180) / (170 - i * 22)) ** 2) * 160, 180 - (170 - i * 22), 180 + (170 - i * 22)), i === 2 ? '' : 'atm-s')) + L(0, 560, 360, 560)),
    // El dinero que crece cada período un poco más.
    finanzas: () => P(curva(x => 560 - 46 * 1.0064 ** x, 10, 350)) + rep(7, i => G('atm-respira', R(22 + i * 46, 560 - 46 * 1.0064 ** (22 + i * 46), 30, 46 * 1.0064 ** (22 + i * 46), 'atm-l atm-s'), `--atm-d:${i * 0.5}s`)) + rep(3, i => C(280 + i * 14, 150 + i * 10, 15, 'atm-l')),
    // Razones que llevan a una conclusión.
    argumenta: () => { const N = [[90, 180], [270, 180], [180, 300], [90, 430], [270, 430], [180, 540]]; const E = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]]; return E.map(([a, b]) => L(N[a][0], N[a][1] + 16, N[b][0], N[b][1] - 16, 'atm-s atm-fluye')).join('') + N.map(([x, y], i) => C(x, y, 16, i === 5 ? 'atm-l atm-respira' : 'atm-l')).join(''); },
  };

  // ── Ciencias Naturales (spec 2026-12-04-ciencias-lista): el aparato o la estructura de cada mundo. ──
  const elip = (cx, cy, rx, ry, c = '') => P(`M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0z`, c);
  const polar = (cx, cy, r, g) => [cx + r * Math.cos(g * Math.PI / 180), cy + r * Math.sin(g * Math.PI / 180)];
  const ciencias = {
    // La probeta graduada con su menisco, una gota y la regla.
    medir: () => P('M140 170v330a12 12 0 0 0 12 12h56a12 12 0 0 0 12 -12v-330') + rep(15, i => L(220, 200 + i * 20, i % 5 ? 208 : 198, 200 + i * 20)) + G('atm-respira', P('M141 330q39 12 78 0')) + G('atm-flota', P('M180 104q-13 22 0 28q13 -6 0 -28z')) + L(30, 584, 330, 584) + rep(16, i => L(30 + i * 20, 584, 30 + i * 20, i % 5 ? 576 : 568)),
    // Tres tubos con distinto nivel (uno es el control), la lupa y la tabla de datos.
    indaga: () => rep(3, i => P(`M${90 + i * 70} 300v150a16 16 0 0 0 32 0v-150`, i ? '' : 'atm-s') + L(86 + i * 70, 300, 126 + i * 70, 300) + L(90 + i * 70, 410 - i * 34, 122 + i * 70, 410 - i * 34)) + G('atm-flota', C(250, 180, 34, 'atm-l') + L(274, 204, 304, 234)) + rep(4, i => L(60, 522 + i * 22, 300, 522 + i * 22)) + L(140, 522, 140, 588) + L(220, 522, 220, 588),
    // Moléculas de agua: un oxígeno y dos hidrógenos, a 104.5°.
    particulas: () => [[80, 170], [262, 214], [150, 322], [284, 404], [88, 470], [212, 546]].map(([x, y], i) => { const g = i * 50, a = polar(x, y, 24, g + 37.75), b = polar(x, y, 24, g + 142.25); return G('atm-flota', L(x, y, a[0], a[1]) + L(x, y, b[0], b[1]) + C(x, y, 13, 'atm-l', 'data-a="O"') + C(a[0], a[1], 7, 'atm-l', 'data-a="H"') + C(b[0], b[1], 7, 'atm-l', 'data-a="H"'), `--atm-d:${i * 1.3}s`); }).join(''),
    // Los tres estados: partículas en red, juntas y sueltas.
    materia: () => { const r = azar(5); return rep(4, i => rep(6, j => C(105 + j * 30, 482 + i * 26, 9, 'atm-l'))) + G('atm-flota', rep(11, () => C(96 + r() * 168, 330 + r() * 90, 9, 'atm-l'))) + G('atm-deriva', rep(6, () => { const x = 70 + r() * 220, y = 130 + r() * 130, g = r() * 360, p = polar(x, y, 24, g); return C(x, y, 9, 'atm-l') + L(x, y, p[0], p[1], 'atm-s'); })); },
    // Un lanzamiento: la posición a tiempos iguales y la velocidad en cada una.
    movimiento: () => G('atm-deriva', P(curva(x => 520 - ((x - 30) / 38 * 8 - ((x - 30) / 38) ** 2) * 22, 30, 334, 4), 'atm-s') + rep(9, t => C(30 + t * 38, 520 - (t * 8 - t * t) * 22, 5) + L(30 + t * 38, 520 - (t * 8 - t * t) * 22, 49 + t * 38, 520 - (t * 8 - t * t) * 22 - (8 - 2 * t) * 5.5))) + L(0, 526, 360, 526),
    // El átomo de sodio: 2, 8 y 1 electrones por capa.
    atomo: () => C(180, 330, 11) + [2, 8, 1].map((k, c) => C(180, 330, 50 + c * 50, 'atm-l atm-s') + G('atm-gira', rep(k, e => { const p = polar(180, 330, 50 + c * 50, e * 360 / k + c * 25); return C(p[0], p[1], 4.5, 'atm-p', `data-capa="${c + 1}"`); }), `transform-origin:180px 330px;--atm-t:${90 + c * 60}s`)).join(''),
    // El péndulo y la rampa: la energía cambia de forma.
    energia: () => L(120, 150, 240, 150) + P('M89 400a266 266 0 0 0 182 0', 'atm-s') + G('atm-vaiven', L(180, 150, 180, 400) + C(180, 416, 16, 'atm-l'), 'transform-origin:180px 150px;--atm-a:14deg') + P('M30 500q80 120 170 70t130 -60') + L(30, 600, 330, 600) + rep(3, i => L(30 + i * 150, 600, 30 + i * 150, [500, 594, 524][i], 'atm-s')),
    // La membrana: dos capas de fosfolípidos y un canal por donde pasa lo que no cabe entre ellos.
    celula: () => rep(11, i => { const x = 20 + i * 32; return i === 5 ? R(166, 238, 28, 124) : C(x, 250, 9, 'atm-l') + L(x - 3, 259, x - 3, 294) + L(x + 3, 259, x + 3, 294) + C(x, 350, 9, 'atm-l') + L(x - 3, 341, x - 3, 306) + L(x + 3, 341, x + 3, 306); }) + G('atm-flota', C(180, 190, 4) + C(180, 300, 4) + C(180, 420, 4)) + rep(5, i => C(50 + i * 66, 150 + (i % 2) * 30, 3)) + rep(3, i => C(90 + i * 90, 470 + (i % 2) * 40, 3)),
    // La mitocondria con sus crestas y el cloroplasto con sus pilas de tilacoides.
    organelos: () => G('atm-flota', elip(180, 230, 124, 60) + rep(8, i => P(`M${96 + i * 24} ${i % 2 ? 186 : 274}v${i % 2 ? 52 : -52}`))) + G('atm-flota', elip(180, 450, 132, 64) + rep(4, i => G('atm-respira', rep(3, j => R(92 + i * 48, 430 + j * 13, 32, 8)), `--atm-d:${i * 0.8}s`)), '--atm-d:4s'),
    // El matraz: burbujas que suben mientras la reacción avanza.
    reacciones: () => P('M150 180h60M160 180v110l-70 190a14 14 0 0 0 12 20h156a14 14 0 0 0 12 -20l-70 -190v-110') + L(112, 420, 248, 420, 'atm-s') + rep(6, i => G('atm-flota', C(140 + (i * 37) % 84, 440 + (i * 23) % 44, 3 + (i % 3) * 1.5, 'atm-l'), `--atm-d:${i * 1.1}s`)) + L(60, 580, 300, 580, 'atm-fluye') + P('M290 572l10 8l-10 8'),
    // La pirámide trófica: cada nivel recibe menos energía que el de abajo.
    ecosistemas: () => rep(4, i => R(40 + i * 38, 520 - i * 70, 280 - i * 76, 56, 'atm-l', `data-nivel="${i}"`)) + rep(3, i => L(180, 518 - i * 70, 180, 508 - i * 70, 'atm-fluye')) + G('atm-respira', C(290, 130, 24, 'atm-l') + rep(8, i => { const a = polar(290, 130, 32, i * 45), b = polar(290, 130, 42, i * 45); return L(a[0], a[1], b[0], b[1]); })) + L(268, 152, 200, 300, 'atm-s atm-fluye'),
    // El gas en su cilindro: el émbolo sube y baja con los choques.
    gases: () => { const r = azar(3); return P('M110 160v380h140v-380') + G('atm-flota', L(110, 250, 250, 250) + L(180, 250, 180, 150) + L(150, 150, 210, 150)) + G('atm-deriva', rep(12, () => { const x = 126 + r() * 108, y = 290 + r() * 230, p = polar(x, y, 16, r() * 360); return C(x, y, 5) + L(x, y, p[0], p[1], 'atm-s'); })); },
    // La doble hélice: dos hebras y los peldaños que las unen.
    herencia: () => { const h = s => { let d = ''; for (let y = 90; y <= 570; y += 6) d += `${d ? 'L' : 'M'}${n(180 + s * 62 * Math.sin(y / 38))} ${y}`; return d; }; return G('atm-deriva', P(h(1), '', 'data-hebra') + P(h(-1), '', 'data-hebra') + rep(24, i => { const y = 96 + i * 20, w = 62 * Math.sin(y / 38); return Math.abs(w) < 14 ? '' : L(180 - w, y, 180 + w, y, i % 2 ? 'atm-s' : ''); })); },
    // Tres ondas: a mayor frecuencia, menor longitud; y los frentes que salen de una fuente.
    ondas: () => G('atm-deriva', rep(3, i => P(curva(x => 170 + i * 130 + 30 * Math.sin(x / (30 - i * 9)), -20, 380, 4), i === 1 ? '' : 'atm-s'))) + rep(4, i => G('atm-respira', C(300, 590, 20 + i * 28, 'atm-l'), `--atm-d:${i * 0.9}s`)),
    // Un circuito cerrado: la pila, la resistencia y el bombillo; la corriente da la vuelta.
    electrico: () => P('M70 220h220v240h-220z', 'atm-fluye', 'data-circuito') + L(168, 202, 168, 238) + L(186, 211, 186, 229) + P('M130 460l8 -12l14 24l14 -24l14 24l14 -24l14 24l8 -12') + G('atm-respira', C(290, 340, 20, 'atm-l') + P('M278 328l24 24M302 328l-24 24')) + rep(3, i => L(40, 540 + i * 26, 320, 540 + i * 26, 'atm-s')) + C(70, 340, 4),
    // El planeta, un satélite que lo rodea y un engranaje: ciencia y tecnología sobre el mismo mundo.
    cts: () => C(180, 320, 90, 'atm-l') + elip(180, 320, 38, 90, 'atm-s') + L(90, 320, 270, 320, 'atm-s') + P('M104 270q76 26 152 0M104 370q76 -26 152 0', 'atm-s') + C(180, 320, 140, 'atm-l atm-s') + G('atm-gira', R(312, 312, 16, 16) + L(304, 320, 296, 320) + L(328, 320, 336, 320), 'transform-origin:180px 320px;--atm-t:150s') + G('atm-gira', C(70, 560, 20, 'atm-l') + C(70, 560, 6) + rep(8, i => { const a = polar(70, 560, 20, i * 45), b = polar(70, 560, 30, i * 45); return L(a[0], a[1], b[0], b[1]); }), 'transform-origin:70px 560px;--atm-t:100s'),
  };

  const A = {
    W, H, motivos, ciencias,
    // El mundo de una lección de Matemáticas o de Ciencias del Preicfes («icf-ma-<mundo>-N», «icf-cn-<mundo>-N»), o null.
    de: id => { const m = /^icf-(ma|cn)-([a-z]+)-\d+$/.exec(String(id)); return m && (m[1] === 'ma' ? motivos : ciencias)[m[2]] ? m[2] : null; },
    svg: mundo => (motivos[mundo] || ciencias[mundo] ? `<svg class="atm" data-atm="${mundo}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g class="atm-capa">${(motivos[mundo] || ciencias[mundo])()}</g></svg>` : ''),
    // Pone el motivo detrás de la explicación (una sola vez).
    pon(root, id) {
      const m = A.de(id);
      if (!m || !root || root.querySelector('.atm')) return null;
      root.insertAdjacentHTML('afterbegin', A.svg(m));
      root.classList.add('con-atm');
      return root.firstElementChild;
    },
    // Al cambiar de paso, el motivo se corre un poco: se siente que se avanza por un lugar.
    mueve(root, i) { const s = root && root.querySelector('.atm-capa'); if (s) s.style.setProperty('--atm-x', -((i * 7) % 28) + 'px'); },
  };
  return A;
})();
;
//#archivo js/explora-territorio.js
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
;
//#archivo js/explora-icf-lc.js
// Preicfes · Lectura Crítica, mundo 1 «Lo que Dice el Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-literal-1', [
  ['Volver al texto',
    xpMira('hoja', 'Empecemos por la idea: la respuesta casi siempre **está escrita**. Hay que volver a buscarla.', { paras: [['La feria abre los jueves.', 'Desde agosto, también los domingos.'], ['Los puestos de comida cierran a las seis.']] }, [
      ['Te preguntan: ¿qué días abre la feria?', {}],
      ['De memoria dirías «los jueves».', { luz: [0] }],
      ['Pero el texto agrega algo: también los domingos.', { luz: [1], sello: { 1: 'dato' } }],
      ['Con las dos oraciones la respuesta está completa.', { luz: [0, 1] }],
      ['Recordar no es lo mismo que leer: vuelve y señala.', {}],
    ], 'La respuesta se señala con el dedo en el texto, no se recuerda.'),
    xpHaz('hoja', 'Subraya la oración que dice **por qué** cerró la biblioteca.', { modo: 'toca', meta: [2], paras: [['La biblioteca cerró el lunes.', 'Tenía doce mil libros.'], ['Una gotera dañó el techo de la sala.', 'Volverá a abrir en marzo.']], pista: 'Esa no dice la causa del cierre.' }, 'El dato que responde «por qué» es la causa.')],
  ['Qué hace cada párrafo',
    xpMira('hoja', 'Segunda idea: cada párrafo tiene un **oficio** dentro del texto.', { paras: [['Cada año se botan toneladas de ropa.'], ['Pasa porque sale muy barata y dura poco.'], ['En un barrio abrieron un taller para remendar.'], ['Reparar es la mejor manera de no comprar.']] }, [
      ['El primero muestra un problema.', { luz: [0], nota: { 0: 'problema' } }],
      ['El segundo dice por qué pasa.', { luz: [1], nota: { 1: 'causa' } }],
      ['El tercero da un ejemplo de salida.', { luz: [2], nota: { 2: 'ejemplo' } }],
      ['El último recoge todo en una idea.', { luz: [3], nota: { 3: 'conclusión' } }],
      ['Con ese mapa sabes a qué párrafo volver.', {}],
    ], 'No preguntes de qué habla un párrafo: pregunta qué hace.'),
    xpHaz('hoja', 'Pon al margen qué hace cada párrafo.', { modo: 'margen', rotulos: ['propone', 'plantea el problema', 'da un ejemplo'], meta: [1, 2, 0], paras: [['El parque está oscuro de noche.'], ['El viernes, por ejemplo, un niño se cayó.'], ['La junta debería poner tres lámparas.']], pista: 'Alguno no va ahí. Busca «por ejemplo» y «debería».' }, 'Las palabras «por ejemplo» y «debería» delatan el oficio.')],
  ['Dice, se deduce o no está',
    xpMira('hoja', 'Tercera idea: una opción puede estar **escrita**, **deducirse** o ser **inventada**.', { letras: ['1', 'a', 'b', 'c'], paras: [['El tren salió a las ocho y llegó a las once.'], ['El tren salió a las ocho.'], ['El viaje duró tres horas.'], ['El tren iba lleno.']] }, [
      ['Arriba está todo lo que sabemos.', { luz: [0] }],
      ['Que salió a las ocho está escrito.', { luz: [0, 1], nota: { 1: 'lo dice' } }],
      ['Que duró tres horas sale de juntar las dos horas.', { luz: [0, 2], nota: { 2: 'se deduce' } }],
      ['Que iba lleno no sale de ninguna parte.', { luz: [3], nota: { 3: 'no está' } }],
      ['Sonar posible no basta: hay que poder señalar de dónde sale.', {}],
    ], 'Si no puedes señalar de dónde sale, la opción es inventada.'),
    xpHaz('hoja', 'Texto: «Nora riega el jardín cada noche desde que no llueve». **Tacha** las dos inventadas.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Nora riega de noche.'], ['Nora odia el verano.'], ['Cuando llovía no regaba todas las noches.'], ['El jardín es de su abuela.']], pista: 'Alguna de las tachadas sale de «desde que no llueve».' }, 'Lo del verano y la abuela suena posible, pero nadie lo escribió.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La rana vive en el páramo, canta al amanecer y come mosquitos». De la rana se dice todo, **EXCEPTO**… Subráyala.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Dónde vive'], ['Cuándo canta'], ['Cuánto mide'], ['Qué come']], pista: 'Esa sí está en la oración. Busca la que se queda sin lugar.' }, 'En un EXCEPTO, la respuesta es la que no encuentras.')],
], 'Vuelve al texto, usa el mapa de párrafos y pide siempre la prueba escrita.');

xpLec('icf-lc-literal-2', [
  ['La palabra en su lugar',
    xpMira('hoja', 'Empecemos por la idea: una palabra vale lo que vale **en esa oración**.', { letras: ['A', 'B', 'C'], paras: [['El río', 'corre', 'hacia el sur.'], ['Ana', 'corre', 'con los gastos.'], ['El rumor', 'corre', 'por el barrio.']] }, [
      ['Tres veces la misma palabra.', { luz: [1, 4, 7] }],
      ['El río corre: fluye.', { luz: [0, 1, 2], nota: { 0: 'fluye' } }],
      ['Ana corre con los gastos: los paga.', { luz: [3, 4, 5], nota: { 1: 'paga' } }],
      ['El rumor corre: se extiende.', { luz: [6, 7, 8], nota: { 2: 'se extiende' } }],
      ['La prueba: cambia la palabra y lee la oración completa.', {}],
    ], 'Prueba cada opción en la oración: se queda la que no cambia el sentido.'),
    xpHaz('hoja', 'Pon al margen lo que significa «levantar» en cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['construir', 'alzar', 'despertar'], meta: [1, 2, 0], paras: [['Levantar la caja del piso.'], ['Levantar al niño a las seis.'], ['Levantar una casa en un año.']], pista: 'Alguna no encaja: ponla en la oración y léela.' }, 'Caja, niño y casa dicen cuál es el sentido.')],
  ['Hilos hacia atrás',
    xpMira('hoja', 'Segunda idea: palabras como «ella», «lo» o «este» **apuntan** a algo ya dicho.', { paras: [['La jardinera', 'trasplantó', 'el rosal', 'en mayo.'], ['Ella', 'sabía que', 'este', 'no aguanta el sol.']] }, [
      ['Alguien sabía algo: «Ella». ¿Quién es?', { luz: [4] }],
      ['Femenino y sabe algo: es la jardinera.', { luz: [0, 4], sello: { 4: 'jardinera' } }],
      ['Y algo no aguanta el sol: «este». ¿Qué es?', { luz: [6] }],
      ['Masculino y es una planta: el rosal.', { luz: [2, 6], sello: { 6: 'rosal' } }],
      ['Género, número y sentido: las tres pruebas.', {}],
      ['Si al ponerlo en su lugar suena absurdo, no era ese.', {}],
    ], 'Busca hacia atrás lo que concuerda en género, número y sentido.'),
    xpHaz('hoja', 'Subraya a qué apunta **«las»** en «… y las guardó en el cajón».', { modo: 'toca', meta: [2], paras: [['Pedro abrió', 'el sobre,', 'contó las monedas', 'sobre la mesa', 'y las guardó en el cajón.']], pista: 'Debe ser femenino, plural y caber en un cajón.' }, '«Las» es femenino y plural: solo las monedas.')],
  ['Bisagras y signos',
    xpMira('hoja', 'Tercera idea: conectores y signos dicen **cómo se unen** las ideas.', { paras: [['Llovió toda la noche;', 'sin embargo,', 'el río no creció.'], ['Por eso', 'nadie evacuó.'], ['Hubo un solo «héroe»:', 'el que llegó tarde a todo.']] }, [
      ['«Sin embargo» opone: se esperaba que creciera.', { luz: [1], nota: { 0: 'contraste' } }],
      ['«Por eso» trae la consecuencia.', { luz: [3], nota: { 1: 'consecuencia' } }],
      ['Las comillas de «héroe» no citan: se burlan.', { luz: [5], nota: { 2: 'ironía' } }],
      ['Y los dos puntos anuncian la explicación.', { luz: [5, 6] }],
      ['Tapa el conector y di tú qué pasa entre las dos ideas.', {}],
    ], 'El conector dice si la idea choca, resulta o suma; el signo, cómo leerla.'),
    xpHaz('hoja', 'Subraya el conector que anuncia una **consecuencia**.', { modo: 'toca', meta: [3], paras: [['Aunque', 'el bus llegó tarde,', 'nadie protestó;'], ['así que', 'salimos tranquilos', 'y además', 'cantando.']], pista: 'Ese no presenta un resultado. Busca el conector que lo anuncia.' }, '«Así que» trae lo que resulta.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La ley buscaba frenar la tala; no obstante, esta aumentó». Subraya a qué apunta **«esta»**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['la ley'], ['la tala'], ['la búsqueda']], pista: 'Ponla en su lugar: ¿qué pudo aumentar, si la ley quería frenarlo?' }, '«Esta» recoge lo más cercano, y solo la tala aumenta.')],
], 'Prueba la palabra en su oración, tira el hilo hacia atrás y lee los conectores.');
;
//#archivo js/explora-icf-lc-pasos.js
// Preicfes · Lectura Crítica, mundo 1 «Lo que Dice el Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero (dato, oración, párrafo, contexto, referente), sube al caso que despista y termina mostrando cómo
// lo pregunta el examen, con las trampas de cada opción. Textos breves propios.
{
  xpAmplia('icf-lc-literal-1', {
    conecta: 'icf-lc-bases-4',
    desde: [
      ['Desde cero: qué es un dato',
        xpMira('hoja', 'Antes de las palabras difíciles: un **texto** es un grupo de oraciones sobre algo. Cada **dato** es una cosa que el texto afirma.', { paras: [['La tienda de doña Rosa abre a las seis.'], ['Vende pan, leche y huevos.'], ['Los sábados les fía a los vecinos.']] }, [
          ['Ya leíste por párrafos. Ahora, más de cerca: un texto corto de tres oraciones.', { luz: [0, 1, 2] }],
          ['Cada oración afirma algo: eso es un dato.', { luz: [0], nota: { 0: 'dato' } }],
          ['Este dato dice qué vende la tienda.', { luz: [1], nota: { 1: 'dato' } }],
          ['Y este dice cuándo fía y a quién.', { luz: [2], nota: { 2: 'dato' } }],
          ['Una pregunta literal pide un dato que está escrito.', {}],
          ['Leer con lupa es buscar ese dato, palabra por palabra.', {}],
        ], 'Un dato es lo que el texto afirma; la pregunta literal lo pide tal cual.'),
        xpHaz('hoja', 'Pregunta: **¿quién** viaja gratis? Subraya la oración que lo responde.', { modo: 'toca', meta: [2], paras: [['El bus a Girardot sale cada hora.'], ['El pasaje cuesta 35 000 pesos.'], ['Los niños menores de cinco años no pagan.']], pista: 'Esa oración habla del horario o del precio. Busca la que dice quién no paga.' }, 'La respuesta está escrita: los niños menores de cinco años.')],
      ['Desde cero: oración y párrafo',
        xpMira('hoja', 'Otra pieza básica: la **oración** y el **párrafo**. Con ellas se arma todo texto.', { paras: [['Mi barrio tiene una cancha.', 'Allí juegan los niños por la tarde.'], ['El año pasado se dañó la malla.', 'Los vecinos hicieron una rifa para arreglarla.']] }, [
          ['Una oración empieza con mayúscula y termina en punto.', { luz: [0] }],
          ['Esta es otra oración: dice algo más.', { luz: [1] }],
          ['Juntas forman un párrafo: las dos hablan de la cancha.', { luz: [0, 1], nota: { 0: 'párrafo 1' } }],
          ['Con el punto aparte empieza otro párrafo.', { luz: [2], nota: { 1: 'párrafo 2' } }],
          ['Este segundo párrafo cuenta un problema y su arreglo.', { luz: [2, 3] }],
        ], 'Oración: una idea con su punto. Párrafo: varias oraciones sobre lo mismo.'),
        xpHaz('hoja', 'Pon al margen de qué habla cada párrafo.', { modo: 'margen', rotulos: ['lo que cambió', 'cómo es el lugar'], meta: [1, 0], paras: [['La biblioteca queda junto al parque.', 'Tiene dos pisos.'], ['En enero pintaron las paredes.', 'También cambiaron las sillas.']], pista: 'Alguno no va ahí: uno describe el lugar y otro cuenta lo que se hizo.' }, 'Uno describe y el otro cuenta un cambio.')],
    ],
    despues: [
      ['Más difícil: cierto, pero no está',
        xpMira('hoja', 'Un paso más: la opción más peligrosa es la que **es verdad en el mundo**, pero el texto no la dice.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El café crece mejor a la sombra de árboles altos, que lo protegen del sol fuerte.'], ['La sombra protege al café del sol fuerte.'], ['Colombia vende mucho café a otros países.'], ['El café nunca crece al sol.']] }, [
          ['Arriba, el texto. Abajo, tres opciones.', { luz: [0] }],
          ['La primera dice lo mismo con otras palabras.', { luz: [1], nota: { 1: 'lo dice' } }],
          ['La segunda es cierta en el mundo, pero el texto no la dice.', { luz: [2], tacha: [2], nota: { 2: 'no está' } }],
          ['La tercera usa «nunca»: el texto dice «mejor», no «solo».', { luz: [3], tacha: [3], nota: { 3: 'exagera' } }],
          ['Palabras como nunca, siempre y todos piden una prueba igual de fuerte.', {}],
        ], 'Que algo sea verdad en el mundo no basta: tiene que estar en el texto.'),
        xpHaz('hoja', 'Texto: «La guadua crece rápido y se usa para construir casas en el Eje Cafetero». **Tacha** las dos que el texto no dice.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1, 2], paras: [['La guadua sirve para construir.'], ['La guadua es la planta más rápida del mundo.'], ['La guadua es más barata que el ladrillo.']], pista: 'Una de las tachadas sí está en el texto, dicha de otra forma.' }, 'Lo del mundo entero y lo del ladrillo nadie lo escribió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen la pregunta literal empieza con «Según el texto…». Las opciones falsas casi siempre **suenan bien**.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En la vereda, la escuela tiene una sola maestra. Ella enseña a los cinco grados en el mismo salón, por turnos.'], ['La maestra enseña a varios grados en un salón.'], ['La escuela necesita más maestras.'], ['Todos los niños de la vereda estudian allí.'], ['Los cinco grados tienen salones distintos.']] }, [
        ['La pregunta: según el texto, ¿qué es cierto de la escuela?', { luz: [0] }],
        ['B puede ser verdad, pero el texto no lo dice: es una opinión.', { luz: [2], nota: { 2: 'no está' } }],
        ['C usa «todos»: el texto no habla de todos los niños.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['D usa las palabras del texto, pero dice lo contrario.', { luz: [4], nota: { 4: 'lo cambia' } }],
        ['A dice lo mismo con otras palabras: esa es.', { luz: [1], nota: { 1: 'lo dice' } }],
        ['Antes de elegir, señala en el texto la frase que la respalda.', { luz: [0, 1] }],
      ], 'La correcta se puede señalar en el texto; las trampas suenan bien, pero no.'),
      xpHaz('hoja', 'Texto: «El mercado campesino llega a la plaza cada quince días, con frutas de seis veredas». Según el texto, ¿qué es cierto?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El mercado es más barato que el supermercado.'], ['Llega todas las semanas.'], ['Trae frutas de varias veredas.'], ['Todas las frutas del pueblo vienen de ahí.']], pista: 'Esa opción suena posible, pero no la puedes señalar en el texto. Busca la que repite el dato con otras palabras.' }, 'Seis veredas son varias: el dato está escrito.')],
    cierre: 'Señala el dato en el texto, mira qué hace cada párrafo y desconfía de lo que suena bien pero no está.',
  });

  xpAmplia('icf-lc-literal-2', {
    conecta: 'icf-lc-literal-1',
    desde: [
      ['Desde cero: contexto y referente',
        xpMira('hoja', 'Antes de las palabras difíciles: una palabra puede tener **varios sentidos**, y algunas palabras solo **apuntan** a otras.', { paras: [['Juan', 'tomó', 'el bus.'], ['Juan', 'tomó', 'una decisión.'], ['Juan', 'lo', 'perdió por llegar tarde.']] }, [
          ['En la lección de datos del texto viste que la respuesta se señala, no se recuerda.', {}],
          ['Aquí «tomó» significa subirse al bus.', { luz: [1, 2], nota: { 0: 'se subió' } }],
          ['Aquí la misma palabra significa decidir.', { luz: [4, 5], nota: { 1: 'decidió' } }],
          ['El sentido depende de las palabras vecinas: eso es el contexto.', { luz: [1, 4] }],
          ['«Lo» no dice nada solo: apunta al bus, su referente.', { luz: [7], sello: { 7: 'el bus' } }],
          ['Contexto para el sentido; referente para lo que se apunta.', {}],
        ], 'Contexto: las palabras vecinas dan el sentido. Referente: aquello a lo que apunta un «lo» o un «ella».'),
        xpHaz('hoja', '«Marta compró una mesa y la pintó de verde». Subraya el **referente** de «la».', { modo: 'toca', meta: [2], paras: [['Marta', 'compró', 'una mesa', 'y la pintó de verde.']], pista: 'Pon cada opción en lugar de «la»: ¿qué se pinta de verde?' }, 'Lo que se pinta de verde es la mesa.')],
    ],
    despues: [
      ['Más difícil: el sinónimo que no encaja',
        xpMira('hoja', 'Un paso más: un sinónimo de diccionario puede **romper** la oración. Siempre se prueba en el texto.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El equipo', 'sufrió', 'una dura', 'derrota.'], ['El equipo sufrió una rígida derrota.'], ['El equipo sufrió una lenta derrota.'], ['El equipo sufrió una dolorosa derrota.']] }, [
          ['Te piden cambiar «dura» sin cambiar el sentido.', { luz: [2] }],
          ['«Rígida» es sinónimo de dura, pero de una piedra.', { luz: [4], tacha: [4], nota: { 1: 'otro sentido' } }],
          ['«Lenta» cabe en la oración, pero dice otra cosa.', { luz: [5], tacha: [5], nota: { 2: 'cambia' } }],
          ['En una derrota, «dura» habla de dolor, no de algo sólido.', { luz: [2] }],
          ['«Dolorosa» conserva lo que la oración quería decir.', { luz: [6], nota: { 3: 'encaja' } }],
        ], 'El sinónimo correcto es el que sirve en esa oración, no en el diccionario.'),
        xpHaz('hoja', '«La empresa **despidió** a veinte trabajadores». Subraya lo que significa en esta oración.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Les dijo adiós.'], ['Los sacó del empleo.'], ['Los acompañó a la puerta.']], pista: 'Esa opción es otro sentido de «despedir», el de las visitas. Piensa en un trabajo.' }, 'Con «trabajadores» al lado, despedir es quitar el empleo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el texto, la palabra X puede reemplazarse por…» o «la expresión Y se refiere a…».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La junta pidió arreglar la vía. El municipio aceptó, pero la obra se frenó por falta de plata.'], ['se detuvo'], ['se calmó'], ['se aceleró'], ['se canceló para siempre']] }, [
        ['La pregunta: ¿qué palabra puede reemplazar a «frenó»?', { luz: [0] }],
        ['B sirve para calmar a una persona brava, no para una obra.', { luz: [2], nota: { 2: 'otro sentido' } }],
        ['C dice lo contrario: sentido opuesto en la misma oración.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D exagera: el texto no dice que no vuelva a empezar.', { luz: [4], nota: { 4: 'absoluto' } }],
        ['A conserva el sentido: la obra se detuvo.', { luz: [1], nota: { 1: 'encaja' } }],
        ['Método: lee la oración con cada opción y escucha si cambia.', {}],
      ], 'Pon cada opción en la oración: la que no cambia el sentido es la buena.'),
      xpHaz('hoja', '«La rectora habló con los padres. Ellos le contaron que el bus llega tarde». Subraya a quién se refiere «ellos».', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['A la rectora'], ['A los padres'], ['Al bus'], ['A los niños del bus']], pista: '«Ellos» es masculino y plural: busca quién se nombró antes y cabe en esa forma.' }, 'Los padres son los únicos nombrados en masculino plural.')],
    cierre: 'Prueba cada palabra en su oración, busca el referente hacia atrás y no te fíes del sinónimo del diccionario.',
  });
}
;
//#archivo js/explora-icf-lc-bases.js
// Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases): explicación de cada lección,
// desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja»: el texto es la escena. Los «Tu turno»
// se hacen sobre el texto (subrayar, tachar, poner una nota al margen); solo la práctica del examen trae opciones A–D. Textos
// breves propios, distintos de los de los ejercicios (js/courses/preicfes-lc-bases.js).
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  xpLec('icf-lc-bases-1', [
    ['Tema e idea principal',
      xpMira('hoja', 'El **tema** dice de qué habla un texto. La **idea principal** dice qué afirma el texto sobre ese tema.', { paras: [['Las abejas visitan miles de flores al día.'], ['Al pasar de una a otra, llevan polen.'], ['Sin ese polen, muchas plantas no darían fruto.']] }, [
        ['El tema es fácil de ver: las abejas.', { luz: [0], nota: { 0: 'tema' } }],
        ['Pero ¿qué dice el texto de las abejas?', {}],
        ['Que llevan polen de una flor a otra.', { luz: [1] }],
        ['Y que sin ese polen muchas plantas no darían fruto.', { luz: [2] }],
        ['La idea principal: las abejas ayudan a que las plantas den fruto.', { luz: [1, 2], nota: { 2: 'idea principal' } }],
      ], 'El tema dice de qué habla el texto; la idea principal, qué dice de ese tema.'),
      xpHaz('hoja', 'Subraya la oración que dice la **idea principal**: las demás son ejemplos.', { modo: 'toca', meta: [0], paras: [['Los perros hacen muchos trabajos.', 'Guían a personas que no ven,', 'buscan gente bajo los escombros', 'y cuidan rebaños.']], pista: 'Esa es un ejemplo. Busca la oración que reúne a todas las demás.' }, 'Los tres trabajos son ejemplos de la primera oración: los perros hacen muchos trabajos.')],
    ['Dónde se esconde la idea',
      xpMira('hoja', 'La idea principal suele estar **al comienzo** o **al final**. Es la oración que recoge a las demás.', { paras: [['Antes, en la vereda, los niños estudiaban con velas.'], ['El año pasado llegaron paneles solares a cada casa.'], ['Ahora hay luz para leer y la tienda abre de noche.'], ['La energía del sol cambió la vida de la vereda.']] }, [
        ['A veces la idea principal va primero y después vienen los ejemplos.', {}],
        ['Otras veces llega al final, después de contar lo que pasó.', {}],
        ['Aquí las tres primeras cuentan los hechos: antes, la llegada y ahora.', { luz: [0, 1, 2] }],
        ['La última los recoge todos: esa es la idea principal.', { luz: [3], nota: { 3: 'idea principal' } }],
        ['Pregúntale a cada oración: ¿esta resume a las otras?', {}],
      ], 'La idea principal suele estar al comienzo o al final: es la oración que recoge a las demás.'),
      xpHaz('hoja', 'Subraya la oración que **recoge** a las demás.', { modo: 'toca', meta: [3], paras: [['El parque tenía basura en los prados.'], ['Los vecinos hicieron una jornada de limpieza.'], ['Sembraron flores y pintaron las bancas.'], ['Entre todos, el parque volvió a ser un lugar bonito.']], pista: 'Esa cuenta un solo hecho. Busca la que dice lo que lograron todos esos hechos juntos.' }, 'La última recoge la basura, la limpieza y las flores: el parque volvió a ser bonito.')],
    ['Ni detalle ni exageración',
      xpMira('hoja', 'Una buena idea principal tiene la **talla justa**: no se queda en un detalle ni dice más que el texto.', { letras: ['texto', '1', '2', '3'], paras: [['Las lluvias dañaron la vía y varias veredas quedaron incomunicadas una semana.'], ['La vía se dañó.'], ['Las lluvias dejaron incomunicadas varias veredas.'], ['Las lluvias destruyeron todo el país.']] }, [
        ['Arriba, el texto. Abajo, tres resúmenes.', { luz: [0] }],
        ['El primero es cierto, pero se queda en una parte: un detalle.', { luz: [1], nota: { 1: 'detalle' } }],
        ['El tercero dice «todo el país»: el texto habla de varias veredas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['El segundo cubre todo el texto sin agregar nada: es el justo.', { luz: [2], nota: { 2: 'justa' } }],
        ['Desconfía de palabras como «todo», «siempre» o «nunca».', {}],
      ], 'La idea justa cubre todo el texto; un detalle se queda corto y una exageración dice más de lo escrito.'),
      xpHaz('hoja', '«El colegio abrió una biblioteca con libros de las familias y los niños leen más». Pon al margen la talla de cada resumen.', { modo: 'margen', rotulos: ['justa', 'dice de más', 'se queda en un detalle'], meta: [2, 0, 1], paras: [['Las familias donaron libros.'], ['Una biblioteca nueva hizo que los niños leyeran más.'], ['Ahora todos los niños del país leen.']], pista: 'Ese resumen no tiene esa talla. Compara cuánto del texto cubre cada uno.' }, 'Los libros donados son un detalle; «todos los niños del país» exagera; la del medio es la justa.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que dice la idea principal de **todo** el texto.', { modo: 'toca', meta: [4], paras: [['Doña Inés vende empanadas en la esquina del colegio.', 'Las hace desde las cuatro de la mañana.'], ['Con ese negocio pagó el estudio de sus tres hijos.'], ['Hoy uno es enfermero y otra, profesora.'], ['Su puesto de empanadas le cambió el futuro a su familia.']], pista: 'Esa oración cuenta un hecho. Busca la que reúne todo lo que pasó.' }, 'La última oración recoge todo: el puesto de empanadas le cambió el futuro a su familia.')],
  ], 'El tema es de qué habla el texto; la idea principal, qué dice de él, con la talla justa.');

  xpAmplia('icf-lc-bases-1', {
    conecta: null,
    desde: [
      ['Desde cero: de qué habla un texto',
        xpMira('hoja', 'Antes de responder nada, una pregunta sencilla: **¿de qué hablan todas las oraciones?** Eso es el tema.', { paras: [['Título: Gatos de día, gatos de noche'], ['Los gatos duermen casi todo el día.'], ['Cazan de noche, cuando hay silencio.'], ['Por eso, de día, buscan un rincón tibio.']] }, [
          ['Antes de leer, el título ya avisa de qué se va a hablar.', { luz: [0], nota: { 0: 'el aviso' } }],
          ['Tres oraciones. ¿De qué hablan todas?', { luz: [1, 2, 3] }],
          ['La primera habla de gatos que duermen; la segunda, de gatos que cazan.', { luz: [1, 2] }],
          ['La tercera, de gatos que buscan dónde dormir.', { luz: [3] }],
          ['Todas hablan de lo mismo, como anunciaba el título: los gatos. Ese es el tema.', { luz: [0, 1, 2, 3], nota: { 1: 'tema: los gatos' } }],
        ], 'El tema es de qué hablan todas las oraciones. El título suele anunciarlo antes de leer.'),
        xpHaz('hoja', 'Pon al margen el **tema** de cada grupo de oraciones.', { modo: 'margen', rotulos: ['la lluvia', 'un partido', 'las abejas'], meta: [0, 2, 1], paras: [['Ayer llovió toda la tarde.', 'Las calles se llenaron de charcos.'], ['Las abejas visitan las flores.', 'Con el néctar hacen miel.'], ['El partido terminó dos a uno.', 'El gol llegó en el último minuto.']], pista: 'Ese no es el tema de ese grupo. Mira de qué hablan sus dos oraciones.' }, 'Cada grupo habla de una sola cosa: la lluvia, las abejas y un partido.'),
        xpHaz('hoja', 'Una oración se coló. Subraya la que **no habla del tema**.', { modo: 'toca', meta: [2], paras: [['El río Magdalena es el principal río de Colombia.'], ['Atraviesa el país de sur a norte.'], ['Mi primo tiene una bicicleta roja.'], ['Desemboca en el mar Caribe, cerca de Barranquilla.']], pista: 'Esa sí habla del río. Busca la que habla de otra cosa.' }, 'Todas hablan del río Magdalena, menos la de la bicicleta.')],
    ],
    despues: [
      ['Más difícil: la idea que no está escrita',
        xpMira('hoja', 'A veces **ninguna oración** dice la idea principal. Entonces hay que armarla con lo que tienen en común todas.', { paras: [['En marzo, la quebrada se secó.'], ['En abril, se murieron los peces.'], ['En mayo, los vecinos tuvieron que comprar agua.']] }, [
          ['Ninguna de las tres resume a las otras.', {}],
          ['Hay que juntarlas: ¿qué tienen en común?', { luz: [0, 1, 2] }],
          ['Todo empezó cuando la quebrada se secó.', { luz: [0], nota: { 0: 'la causa' } }],
          ['Los peces y la compra de agua son sus consecuencias.', { luz: [1, 2] }],
          ['Idea armada: la sequía de la quebrada trajo problemas al pueblo.', { luz: [0, 1, 2] }],
        ], 'Si ninguna oración dice la idea principal, se arma juntando lo que tienen en común todas.'),
        xpHaz('hoja', '«El bus pasa cada hora. La carretera tiene huecos. El puesto de salud queda a dos horas.» **Tacha** las dos que no sirven como idea principal.', { modo: 'tacha', meta: [1, 2], paras: [['Llegar a los servicios es difícil en la vereda.'], ['El bus es amarillo.'], ['En la vereda nadie se enferma.']], pista: 'Esa sí junta las tres oraciones. Tacha las que no salen del texto.' }, 'La idea armada es que llegar a los servicios es difícil. El color del bus no está y que nadie se enferme es inventado.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen, la idea principal se pregunta así: «¿Cuál enunciado expresa mejor la idea principal del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La radio comunitaria transmite las noticias de la vereda, avisa cuándo llega el médico y pone la música de las fiestas. Para muchos, es la voz del pueblo.'], ['La radio pone música en las fiestas.'], ['La radio comunitaria es la voz que une al pueblo.'], ['Todas las radios del país son comunitarias.'], ['El médico llega a la vereda.']] }, [
        ['Primero, el tema: la radio comunitaria.', { luz: [0] }],
        ['La A es un detalle: la música es solo una de las tres cosas.', { luz: [1], nota: { 1: 'detalle' } }],
        ['La C exagera: el texto habla de una radio, no de todas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['La D no habla del tema: habla del médico.', { luz: [4], nota: { 4: 'otro tema' } }],
        ['La B recoge todo el texto. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Descarta los detalles, las exageraciones y lo que habla de otro tema: queda la idea justa.'),
      xpHaz('hoja', '«Los manglares frenan las olas y son casa de peces y cangrejos. Sin ellos, la costa quedaría desprotegida.» Toca la idea principal.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Los cangrejos viven en los manglares.'], ['Los manglares protegen la costa y la vida que hay en ella.'], ['Todas las costas del mundo tienen manglares.'], ['Las olas son muy fuertes.']], pista: 'Esa opción es un detalle o dice de más. Busca la que recoge todo el texto.' }, 'Los manglares protegen la costa y a los animales: eso recoge las dos oraciones.')],
    cierre: 'El tema es de qué habla el texto; la idea principal, qué dice de él: al comienzo, al final o armada, con la talla justa.',
  });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  xpLec('icf-lc-bases-2', [
    ['Las pistas alrededor',
      xpMira('hoja', 'El texto deja **pistas** junto a la palabra difícil: la explica, da un ejemplo o dice lo contrario.', { paras: [['La niña era', 'tímida:', 'casi nunca hablaba en clase.'], ['Hay animales', 'nocturnos,', 'como el búho y el murciélago.'], ['El arcoíris es', 'efímero;', 'las montañas, en cambio, duran siempre.']] }, [
        ['Tímida: lo que sigue a los dos puntos la explica.', { luz: [1, 2], nota: { 0: 'explica' } }],
        ['Nocturnos: el búho y el murciélago son ejemplos.', { luz: [4, 5], nota: { 1: 'ejemplo' } }],
        ['Efímero: «en cambio» lo opone a algo que dura siempre.', { luz: [7, 8], nota: { 2: 'contraste' } }],
        ['Así se sabe que efímero es lo que dura poco.', { sello: { 7: 'dura poco' } }],
        ['Ojo: «como» también compara con algo de otra clase: «suave como una almohada».', {}],
        ['Explicación, ejemplo, comparación y contraste: pistas distintas.', {}],
      ], 'Las pistas están alrededor de la palabra: una explicación, un ejemplo o un contraste.'),
      xpHaz('hoja', 'Pon al margen qué tipo de pista ayuda en cada oración.', { modo: 'margen', rotulos: ['contrasta', 'explica', 'da un ejemplo'], meta: [1, 2, 0], paras: [['La fruta estaba', 'madura,', 'es decir, lista para comer.'], ['Hay deportes', 'acuáticos,', 'como la natación y el remo.'], ['Juan es', 'locuaz;', 'su hermano, en cambio, casi no habla.']], pista: 'Esa pista es de otro tipo. Mira la palabra que viene después: «es decir», «como» o «en cambio».' }, '«Es decir» explica, «como» da ejemplos y «en cambio» contrasta.')],
    ['Palabras que apuntan',
      xpMira('hoja', 'Palabras como **lo**, **ella**, **esos** o **uno** no dicen nada solas: **apuntan** a algo dicho antes.', { paras: [['Laura', 'encontró', 'un perro', 'en la calle.'], ['Lo', 'llevó a su casa', 'y le puso agua.']] }, [
        ['¿Qué llevó Laura a su casa? El texto dice «lo».', { luz: [4] }],
        ['Busca hacia atrás algo masculino y singular.', {}],
        ['«Un perro»: es masculino, es uno y se puede llevar.', { luz: [2, 4], sello: { 4: 'el perro' } }],
        ['Ponlo en su lugar: «llevó el perro a su casa». Tiene sentido.', {}],
      ], 'Una palabra que apunta se entiende buscando hacia atrás lo que concuerda en género, número y sentido.'),
      xpHaz('hoja', 'Subraya a qué apunta **«ella»** en «… y ella les dio la bienvenida».', { modo: 'toca', meta: [2], paras: [['Los niños', 'llegaron a la escuela.', 'La maestra', 'los esperaba en la puerta', 'y ella les dio la bienvenida.']], pista: 'Debe ser femenino, singular y poder dar la bienvenida.' }, '«Ella» es femenino y singular, y quien da la bienvenida es la maestra.')],
    ['Probar el significado',
      xpMira('hoja', 'Una palabra puede tener **varios significados**. Se queda el que encaja en la oración.', { paras: [['Me senté en el', 'banco', 'del parque.'], ['Fui al', 'banco', 'a pagar la luz.']] }, [
        ['La misma palabra, dos veces: banco.', { luz: [1, 4] }],
        ['En el parque, un banco es un asiento.', { luz: [0, 1, 2], nota: { 0: 'asiento' } }],
        ['Para pagar, un banco es una entidad de dinero.', { luz: [3, 4, 5], nota: { 1: 'entidad' } }],
        ['La prueba: cambia la palabra por el significado y lee toda la oración.', {}],
      ], 'Se prueba cada significado dentro de la oración: se queda el que no cambia el sentido.'),
      xpHaz('hoja', 'Pon al margen qué quiere decir **«pesado»** en cada oración.', { modo: 'margen', rotulos: ['muy profundo', 'que pesa mucho', 'cansón, aburrido'], meta: [1, 2, 0], paras: [['La maleta estaba', 'pesada.'], ['El viaje fue', 'pesado', 'y largo.'], ['Tenía un sueño', 'pesado', 'y no oyó la alarma.']], pista: 'Ese significado no encaja en esa oración. Ponlo en lugar de la palabra y léela.' }, 'La maleta pesa, el viaje cansa y el sueño es profundo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'No sabes qué es **reciclar**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['En la escuela aprendimos a reciclar:', 'transformar el papel y el plástico usados en cosas nuevas', 'en vez de botarlos.']], pista: 'Ese trozo no dice qué es reciclar. Mira lo que viene justo después de los dos puntos.' }, 'Los dos puntos anuncian la explicación: reciclar es transformar lo usado en cosas nuevas.')],
  ], 'No te detengas: busca la pista alrededor, tira el hilo hacia atrás y prueba el significado en la oración.');

  xpAmplia('icf-lc-bases-2', {
    conecta: 'icf-lc-bases-1',
    desde: [
      ['Desde cero: no te detengas',
        xpMira('hoja', 'Una palabra que no conoces **no es una pared**. Sigue leyendo: casi siempre la explicación está al lado.', { paras: [['El cóndor es un ave', 'carroñera:', 'se alimenta de animales muertos.'], ['La guadua', '(una caña gigante)', 'crece en el Eje Cafetero.']] }, [
          ['En la lección anterior buscamos el tema. Ahora, una palabra rara: carroñera.', { luz: [1] }],
          ['Muchos dejan de leer aquí. No hace falta.', {}],
          ['Sigue leyendo: los dos puntos traen la explicación.', { luz: [2] }],
          ['Carroñera: que se alimenta de animales muertos.', { luz: [1, 2], sello: { 1: 'come animales muertos' } }],
          ['Los paréntesis también aclaran: la guadua es una caña gigante.', { luz: [3, 4], sello: { 4: 'aclara' } }],
        ], 'Ante una palabra rara, sigue leyendo: la explicación suele estar al lado.'),
        xpHaz('hoja', 'No sabes qué es una **vereda**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['Mi tía vive en una vereda,', 'una zona del campo con casas separadas,', 'a una hora del pueblo.']], pista: 'Ese trozo no dice qué es una vereda. Busca el que viene justo después de la palabra.' }, 'Después de la coma viene la explicación: una zona del campo con casas separadas.'),
        xpHaz('hoja', 'Subraya la palabra que el texto explica con **«es decir»**.', { modo: 'toca', meta: [1], paras: [['El río estaba', 'crecido,', 'es decir,', 'tenía mucha más agua que de costumbre.']], pista: 'Esa no es la palabra que se explica. Busca la que va justo antes de «es decir».' }, '«Es decir» explica la palabra anterior: crecido, con mucha más agua que de costumbre.')],
    ],
    despues: [
      ['Más difícil: palabras que no se dicen en serio',
        xpMira('hoja', 'A veces una expresión **no se dice en serio**: no hay que leerla al pie de la letra.', { paras: [['Esa noticia', 'cayó como un baldado de agua fría', 'en la familia.']] }, [
          ['¿Alguien echó agua fría? No.', { luz: [1] }],
          ['Es una forma de decir: la noticia llegó de golpe y dolió.', { sello: { 1: 'sorpresa triste' } }],
          ['La pista es la situación: una noticia y una familia.', { luz: [0, 2] }],
          ['Pregúntate qué sentiría alguien en esa situación.', {}],
        ], 'Si una expresión no tiene sentido al pie de la letra, piensa qué se quiere decir en esa situación.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada expresión.', { modo: 'margen', rotulos: ['lo regañó', 'es muy hábil', 'se puso muy nervioso'], meta: [1, 2, 0], paras: [['Mi abuelo tiene', 'manos de oro', 'para arreglar radios.'], ['Antes del examen,', 'se le hizo un nudo en el estómago.'], ['El profesor', 'le jaló las orejas', 'por llegar tarde.']], pista: 'Esa no es la idea de esa expresión. Piensa en la situación de la oración.' }, 'Manos de oro es ser hábil; el nudo en el estómago son los nervios; jalar las orejas es regañar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se pregunta: «En el texto, la palabra **húmedo** significa». Se prueba cada opción en la oración.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El bosque de niebla es húmedo: las nubes lo atraviesan casi todos los días.'], ['Seco'], ['Con mucha agua en el aire'], ['Muy oscuro'], ['Lleno de animales']] }, [
        ['Los dos puntos traen la pista: las nubes lo atraviesan.', { luz: [0] }],
        ['La A dice lo contrario: con nubes todos los días no es seco.', { luz: [1], nota: { 1: 'contrario' } }],
        ['La C y la D pueden ser ciertas de un bosque, pero no son lo que dice la palabra.', { luz: [3, 4], nota: { 3: 'otra idea', 4: 'otra idea' } }],
        ['La B encaja con la pista: nubes es agua en el aire. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'La opción correcta encaja con la pista del texto y no cambia el sentido de la oración.'),
      xpHaz('hoja', '«Tras la sequía, el río quedó exhausto: apenas un hilo de agua bajaba entre las piedras.» Toca lo que significa **exhausto** aquí.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Muy limpio'], ['Casi sin agua'], ['Muy ruidoso'], ['Lleno de peces']], pista: 'Esa opción no encaja con «apenas un hilo de agua». Lee lo que viene después de los dos puntos.' }, 'Después de los dos puntos dice que apenas bajaba un hilo de agua: exhausto es casi sin agua.')],
    cierre: 'Ante una palabra rara, sigue leyendo: busca la pista, tira el hilo hacia atrás y prueba el significado en la oración.',
  });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  xpLec('icf-lc-bases-3', [
    ['Sumar y oponer',
      xpMira('hoja', 'Algunos conectores **suman** una idea y otros la **oponen**.', { paras: [['Ana estudia de día', 'y además', 'trabaja de noche.'], ['Ana estudia mucho;', 'sin embargo,', 'perdió el examen.']] }, [
        ['«Y además» suma: Ana hace las dos cosas.', { luz: [1], nota: { 0: 'suma' } }],
        ['«Sin embargo» opone: se esperaba otra cosa.', { luz: [4], nota: { 1: 'opone' } }],
        ['Quien estudia mucho debería pasar. Por eso sorprende.', { luz: [3, 5] }],
        ['Otros que suman: también, y. Otros que oponen: pero, en cambio.', {}],
      ], '«Y», «además» y «también» suman; «pero», «sin embargo» y «en cambio» oponen.'),
      xpHaz('hoja', 'Pon al margen qué hace el conector de cada oración.', { modo: 'margen', rotulos: ['opone', 'suma'], meta: [1, 0], paras: [['El pan estaba caliente', 'y además', 'era barato.'], ['El pan estaba caliente,', 'pero', 'se había quemado.']], pista: 'Ese conector hace otra cosa. ¿Lo segundo se agrega a lo primero o va en contra?' }, '«Y además» agrega algo bueno; «pero» presenta algo en contra.')],
    ['Ejemplo y orden',
      xpMira('hoja', 'Hay conectores que traen un **ejemplo** y otros que ponen las cosas **en orden**.', { paras: [['Hay frutas de clima frío,', 'por ejemplo,', 'la fresa y la mora.'], ['Primero', 'se lava la fruta;', 'luego', 'se pica;', 'finalmente', 'se sirve.']] }, [
        ['«Por ejemplo» trae casos de lo que se acaba de decir.', { luz: [1, 2], nota: { 0: 'ejemplo' } }],
        ['«Primero», «luego» y «finalmente» ordenan en el tiempo.', { luz: [3, 5, 7], nota: { 1: 'orden' } }],
        ['Con ellos se sabe qué va antes y qué va después.', {}],
        ['Para ordenar razones se usa «en primer lugar» y «en segundo lugar».', {}],
      ], '«Por ejemplo» y «como» traen un caso; «primero», «luego» y «finalmente» ordenan.'),
      xpHaz('hoja', 'Subraya el conector que anuncia un **ejemplo**.', { modo: 'toca', meta: [1], paras: [['Hay deportes de equipo,', 'como', 'el fútbol,', 'y además', 'deportes individuales.']], pista: 'Ese no presenta un caso. Busca la palabra que va justo antes del fútbol.' }, '«Como» presenta el fútbol como ejemplo de deporte de equipo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen qué hace cada párrafo según el conector con que empieza.', { modo: 'margen', rotulos: ['muestra lo contrario', 'agrega otra razón', 'presenta una consecuencia'], meta: [1, 2, 0], paras: [['Además,', 'la bicicleta no contamina.'], ['Por eso,', 'cada vez más gente la usa.'], ['Sin embargo,', 'faltan ciclorrutas seguras.']], pista: 'Ese no es el oficio de ese conector. Léelo y di si suma, concluye u opone.' }, '«Además» agrega, «por eso» concluye y «sin embargo» opone.')],
  ], 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen, dan ejemplos u ordenan.');

  xpAmplia('icf-lc-bases-3', {
    conecta: 'icf-lc-bases-2',
    desde: [
      ['Desde cero: qué es un conector',
        xpMira('hoja', 'Un **conector** es una palabra que une dos ideas y dice **cómo** se relacionan, como una bisagra.', { paras: [['Llovió mucho.', 'Por eso', 'se suspendió el partido.']] }, [
          ['Antes leímos palabras sueltas. Ahora miramos las que unen ideas.', {}],
          ['Dos ideas: llovió y se suspendió el partido.', { luz: [0, 2] }],
          ['En medio hay una bisagra: «por eso».', { luz: [1] }],
          ['Dice que lo segundo pasó a causa de lo primero.', { sello: { 1: 'consecuencia' } }],
          ['Si cambias la bisagra, cambia la relación entre las ideas.', {}],
        ], 'Un conector une dos ideas y dice cómo se relacionan.'),
        xpHaz('hoja', 'Subraya el **conector** que une estas dos ideas.', { modo: 'toca', meta: [1], paras: [['Quería ir al río,', 'pero', 'empezó a llover.']], pista: 'Ese trozo es una idea. Busca la palabra pequeña que las une.' }, '«Pero» une las dos ideas: quería ir y empezó a llover.')],
      ['Por qué y entonces: causa y consecuencia',
        xpMira('hoja', 'Otros conectores dicen **por qué** pasa algo (la causa) o **qué resulta** (la consecuencia).', { paras: [['El puente se cayó', 'porque', 'el río creció.'], ['El río creció;', 'por eso', 'el puente se cayó.']] }, [
          ['La misma historia, contada de dos maneras.', {}],
          ['«Porque» presenta la causa: el río creció.', { luz: [1, 2], nota: { 0: 'causa' } }],
          ['«Por eso» presenta la consecuencia: el puente se cayó.', { luz: [4, 5], nota: { 1: 'consecuencia' } }],
          ['Causa: porque, pues, ya que. Consecuencia: por eso, así que, por lo tanto.', {}],
        ], '«Porque», «pues» y «ya que» dan la causa; «por eso», «así que» y «por lo tanto», la consecuencia.'),
        xpHaz('hoja', 'Pon al margen qué presenta el conector en cada oración.', { modo: 'margen', rotulos: ['la consecuencia', 'la causa'], meta: [1, 0], paras: [['No salimos', 'porque', 'hacía frío.'], ['Hacía frío,', 'así que', 'no salimos.']], pista: 'Ese no es. ¿Lo que sigue al conector dice por qué pasó o qué resultó?' }, '«Porque» da la causa (el frío); «así que» da la consecuencia (no salir).')],
    ],
    despues: [
      ['Más difícil: «aunque» y lo que de verdad importa',
        xpMira('hoja', '**«Aunque»** reconoce algo, pero lo importante viene en la **otra parte** de la oración.', { paras: [['Aunque', 'el camino era largo,', 'llegamos a tiempo.']] }, [
          ['«Aunque» reconoce algo: el camino era largo.', { luz: [0, 1] }],
          ['Pero lo que importa viene después: llegamos a tiempo.', { luz: [2], sello: { 2: 'lo importante' } }],
          ['Es como decir: era largo, pero llegamos.', {}],
          ['«Sin embargo» funciona igual: lo que sigue pesa más.', {}],
        ], 'Con «aunque» o «sin embargo», lo que de verdad dice el autor está en la otra parte.'),
        xpHaz('hoja', 'Subraya la parte que dice **lo que de verdad importa** para quien escribe.', { modo: 'toca', meta: [2], paras: [['Aunque', 'la película era larga,', 'nadie se aburrió.']], pista: 'Esa parte solo se reconoce. Busca lo que viene después de la coma.' }, 'Que la película era larga se reconoce; lo importante es que nadie se aburrió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué conector completa una oración o qué relación marca uno.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El café es una bebida muy popular; ___, muchas personas no lo toman de noche.'], ['por eso'], ['además'], ['sin embargo'], ['por ejemplo']] }, [
        ['Primero di tú qué hace la segunda idea: ¿suma, opone o resulta?', { luz: [0] }],
        ['Es popular, pero de noche no lo toman: las ideas chocan.', {}],
        ['La A diría que no tomarlo de noche resulta de ser popular. No.', { luz: [1], nota: { 1: 'no resulta' } }],
        ['La B y la D suman o dan un caso, y aquí las ideas chocan.', { luz: [2, 4], nota: { 2: 'no suma', 4: 'no es caso' } }],
        ['La C opone. Es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Antes de mirar las opciones, di qué hace la segunda idea frente a la primera.'),
      xpHaz('hoja', '«La carretera estaba cerrada; ___, tuvimos que dar la vuelta por el pueblo.» Toca el conector que completa la oración.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['sin embargo'], ['por lo tanto'], ['por ejemplo'], ['además']], pista: 'Ese conector no marca un resultado. ¿Dar la vuelta es consecuencia de que la vía esté cerrada?' }, 'Dar la vuelta es la consecuencia de la carretera cerrada: «por lo tanto».')],
    cierre: 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen u ordenan. Con «aunque», lo importante va después.',
  });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  xpLec('icf-lc-bases-4', [
    ['Primero la pregunta',
      xpMira('hoja', 'Ante un texto largo, se lee **primero la pregunta**: dice dónde buscar y qué buscar.', { paras: [['Según', 'el párrafo 2,', '¿qué hacen', 'los voluntarios', 'los sábados?']] }, [
        ['La pregunta tiene partes que guían.', {}],
        ['«El párrafo 2» dice dónde buscar.', { luz: [1], sello: { 1: 'dónde' } }],
        ['«Los voluntarios» dice de quién se habla.', { luz: [3], sello: { 3: 'de quién' } }],
        ['«Qué hacen los sábados» dice qué se busca.', { luz: [2, 4], sello: { 4: 'qué' } }],
        ['Con eso no hay que releer todo: se va directo al párrafo 2.', {}],
      ], 'Antes de leer las opciones, mira qué pide la pregunta: dónde buscar y qué buscar.'),
      xpHaz('hoja', 'Subraya el trozo de la pregunta que dice **dónde** buscar.', { modo: 'toca', meta: [1], paras: [['¿Qué dice', 'el último párrafo', 'sobre', 'los precios?']], pista: 'Ese trozo dice qué se busca, no dónde. Busca el que nombra una parte del texto.' }, '«El último párrafo» dice dónde buscar; «los precios», qué buscar.')],
    ['Resumir cada parte',
      xpMira('hoja', 'Cada etiqueta del mapa es una **idea pequeña**. Juntas, en orden, son el **resumen** del texto.', { paras: [['1 · empezó con diez mesas'], ['2 · llegaron editoriales de otras ciudades'], ['3 · hoy recibe miles de visitantes'], ['4 · quieren llevarla a los barrios']] }, [
        ['Este es el mapa de un texto sobre una feria del libro.', { luz: [0, 1, 2, 3] }],
        ['Cada etiqueta dice lo que hace un párrafo.', { luz: [0] }],
        ['Se juntan en orden: empezó pequeña y creció.', { luz: [0, 1] }],
        ['Hoy es grande y quiere ir a los barrios.', { luz: [2, 3] }],
        ['Lo que no está en el mapa, como un detalle, no va en el resumen.', {}],
      ], 'Un resumen junta las etiquetas del mapa en orden; los detalles se quedan por fuera.'),
      xpHaz('hoja', 'Este resumen tiene dos oraciones que sobran: **tacha** las dos.', { modo: 'tacha', meta: [1, 3], paras: [['El salón no tenía ventiladores.'], ['La pintura era verde.'], ['Los padres compraron tres en un bazar.'], ['Un padre llevó tamales.'], ['Ahora los niños se concentran mejor.']], pista: 'Esa oración hace falta. Tacha las que son detalles.' }, 'El problema, la compra y el resultado hacen falta; la pintura y los tamales son detalles.')],
    ['El mapa lleva a la respuesta',
      xpMira('hoja', 'Con el mapa no hay que releer todo: se va **directo** al párrafo donde está la respuesta.', { paras: [['1 · el comienzo de la feria'], ['2 · cómo creció'], ['3 · cómo es hoy'], ['4 · los planes']] }, [
        ['Pregunta: ¿qué quieren hacer los organizadores?', {}],
        ['Querer hacer algo es un plan.', {}],
        ['El mapa dice que los planes están en el párrafo 4.', { luz: [3], nota: { 3: 'aquí' } }],
        ['Se lee solo ese párrafo, con calma.', {}],
      ], 'El mapa sirve para ir directo al párrafo de la respuesta.'),
      xpHaz('hoja', 'Con este mapa, ¿en qué párrafo buscas **cuánto costaron** los ventiladores? Tócalo.', { modo: 'toca', meta: [1], paras: [['1 · el calor del salón'], ['2 · el bazar y la compra'], ['3 · los niños ahora']], pista: 'Ese párrafo no habla de comprar. Busca el que habla de la compra.' }, 'El precio está donde se cuenta la compra: el párrafo 2.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pregunta: ¿qué hizo el pueblo **después** de la inundación? Toca el párrafo donde está la respuesta.', { modo: 'toca', meta: [2], paras: [['El río se desbordó en octubre.'], ['El agua entró a cuarenta casas.'], ['Después, los vecinos sembraron árboles en la orilla.'], ['Hoy el río tiene un muro de árboles.']], pista: 'Ese párrafo no cuenta lo que hizo el pueblo. Busca el que empieza con «Después».' }, '«Después» anuncia lo que hicieron los vecinos: sembrar árboles en la orilla.')],
  ], 'Lee primero la pregunta, ponle una etiqueta a cada párrafo y usa el mapa para ir directo a la respuesta.');

  xpAmplia('icf-lc-bases-4', {
    conecta: 'icf-lc-bases-3',
    desde: [
      ['Desde cero: un párrafo a la vez',
        xpMira('hoja', 'Un texto largo asusta, pero no se lee de un tirón: se lee **un párrafo a la vez** y se le pone una etiqueta.', { paras: [['La feria del libro empezó con diez mesas en la plaza.'], ['Al año siguiente llegaron editoriales de otras ciudades.'], ['Hoy recibe miles de visitantes y tiene talleres para niños.'], ['Los organizadores quieren llevarla a los barrios.']] }, [
          ['Los conectores ya nos ayudaron a unir ideas. Ahora, párrafos enteros.', {}],
          ['Lee el primero y ponle una etiqueta: cómo empezó.', { luz: [0], nota: { 0: 'el comienzo' } }],
          ['El siguiente: cómo creció.', { luz: [1], nota: { 1: 'crece' } }],
          ['Luego, cómo es hoy.', { luz: [2], nota: { 2: 'hoy' } }],
          ['Y al final, lo que viene: los planes.', { luz: [3], nota: { 3: 'los planes' } }],
        ], 'Un texto largo se lee párrafo a párrafo, poniéndole a cada uno una etiqueta corta.'),
        xpHaz('hoja', 'Pon al margen la etiqueta de cada párrafo.', { modo: 'margen', rotulos: ['el resultado', 'el problema', 'la solución'], meta: [1, 2, 0], paras: [['El salón no tenía ventiladores y hacía mucho calor.'], ['Los padres hicieron un bazar y compraron tres.'], ['Ahora los niños se concentran mejor en las tardes.']], pista: 'Esa etiqueta no va con ese párrafo. ¿Cuenta lo que pasaba, lo que se hizo o lo que cambió?' }, 'Primero el problema, luego la solución y al final el resultado.')],
    ],
    despues: [
      ['Más difícil: las preguntas EXCEPTO',
        xpMira('hoja', 'En una pregunta **EXCEPTO** se busca cada opción en el texto. La que **no está** es la respuesta.', { paras: [['El mercado vende', 'frutas,', 'verduras', 'y queso.']] }, [
          ['La pregunta: el mercado vende todo esto, EXCEPTO… frutas, verduras, queso o pescado.', {}],
          ['Se busca cada opción. Frutas: sí está.', { luz: [1] }],
          ['Verduras: sí. Queso: también.', { luz: [2, 3] }],
          ['Pescado no aparece: esa es la respuesta.', {}],
          ['En un texto largo, el mapa dice en qué párrafo buscar cada opción.', {}],
        ], 'En una pregunta EXCEPTO se busca cada opción; la que no está en el texto es la respuesta.'),
        xpHaz('hoja', '«(1) El barrio tiene biblioteca. (2) También tiene un parque.» Pon al margen dónde está cada cosa.', { modo: 'margen', rotulos: ['no está', 'párrafo 2', 'párrafo 1'], meta: [2, 1, 0], paras: [['Una biblioteca'], ['Un parque'], ['Un cine']], pista: 'Revisa: ¿el texto nombra eso y en qué parte?' }, 'La biblioteca está en el 1 y el parque en el 2; el cine no está: en una pregunta EXCEPTO, esa sería la respuesta.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Con un texto largo, el examen pregunta qué hace un párrafo o dónde está un dato. El mapa responde.', { letras: ['mapa', 'A', 'B', 'C', 'D'], paras: [['1 · cómo nació el club · 2 · quiénes van · 3 · qué leen · 4 · qué les falta'], ['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']] }, [
        ['La pregunta: para saber qué libros leen, ¿a qué párrafo vas?', { luz: [0] }],
        ['La A habla de cómo nació el club, no de los libros.', { luz: [1], nota: { 1: 'el origen' } }],
        ['La B habla de las personas, no de los libros.', { luz: [2], nota: { 2: 'las personas' } }],
        ['La D habla de lo que falta.', { luz: [4], nota: { 4: 'lo que falta' } }],
        ['«Qué leen» está en el párrafo 3. La C es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Ponle etiqueta a cada párrafo y la pregunta te dice a cuál ir.'),
      xpHaz('hoja', 'Mapa: 1 · la idea; 2 · cómo funciona; 3 · los resultados; 4 · los problemas. ¿Dónde se habla de lo que le falta al proyecto? Tócalo.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']], pista: 'Ese párrafo habla de otra cosa. ¿Lo que falta es un resultado o un problema?' }, 'Lo que le falta al proyecto es un problema: párrafo 4.')],
    cierre: 'Lee primero la pregunta, avanza un párrafo a la vez con su etiqueta y usa el mapa para responder, también en las preguntas EXCEPTO.',
  });
}
;
//#archivo js/explora-icf-lc-inferir.js
// Preicfes · Lectura Crítica · mundo base «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja». Los «Tu turno» se hacen sobre
// el texto; solo la práctica del examen trae opciones A–D. Textos breves propios, distintos de los de los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------------- 1 · deducir con pistas
  xpLec('icf-lc-inferir-1', [
    ['Pista más pista',
      xpMira('hoja', 'Una pista sola deja muchas puertas abiertas. **Dos o tres juntas** dejan casi una sola.', { paras: [['El perro ladra junto a la puerta.'], ['Trae la correa en el hocico.'], ['Son las cinco, la hora de su paseo.']] }, [
        ['Un perro que ladra puede tener hambre o susto.', { luz: [0] }],
        ['Si además trae la correa, quedan menos posibilidades.', { luz: [0, 1] }],
        ['Y como es la hora del paseo, ya casi no hay duda.', { luz: [0, 1, 2] }],
        ['Deducción: el perro quiere salir a la calle.', { nota: { 2: 'quiere salir' } }],
      ], 'Varias pistas juntas hacen mucho más segura una deducción.'),
      xpHaz('hoja', 'Toca las **dos** pistas que juntas muestran que alguien acaba de cocinar.', { modo: 'toca', meta: [0, 1], paras: [['La olla todavía está caliente.'], ['En el aire huele a cilantro.'], ['La cocina tiene baldosas blancas.'], ['El reloj de la pared es antiguo.']], pista: 'Esa no cambia si alguien cocina o no. Busca lo que solo pasa cuando se acaba de cocinar.' }, 'La olla caliente y el olor muestran que hace poco se cocinó; las baldosas y el reloj no dicen nada de eso.')],
    ['Causas y sentimientos',
      xpMira('hoja', 'Los **gestos** y las **acciones** dejan ver cómo se siente alguien y por qué pasa algo.', { paras: [['Camila miró el reloj por quinta vez.'], ['Movía el pie sin parar.'], ['Cuando oyó su nombre, respiró hondo.']] }, [
        ['Ninguna oración dice cómo se siente Camila.', {}],
        ['Pero mira el reloj una y otra vez: está esperando algo.', { luz: [0] }],
        ['Mueve el pie sin parar: no está tranquila.', { luz: [1] }],
        ['Al oír su nombre respira hondo: le toca a ella.', { luz: [2] }],
        ['Deducción: Camila está nerviosa porque espera su turno.', { nota: { 1: 'nerviosa' } }],
      ], 'Los gestos y las acciones muestran sentimientos que el texto no nombra.'),
      xpHaz('hoja', 'Pon al margen cómo se siente cada persona.', { modo: 'margen', rotulos: ['siente orgullo', 'siente tristeza', 'siente miedo'], meta: [2, 0, 1], paras: [['Al ver la sombra,', 'Leo se tapó hasta la cabeza.'], ['Mostró el diploma a todos', 'y no paraba de sonreír.'], ['Guardó la foto de su abuela', 'y se quedó mirando el piso.']], pista: 'Ese sentimiento no explica lo que hace. Mira sus gestos.' }, 'Taparse muestra miedo, mostrar el diploma orgullo y mirar el piso con la foto, tristeza.')],
    ['Sin pasarse',
      xpMira('hoja', 'Una deducción dice **solo lo que las pistas permiten**. Si inventa, es una suposición.', { letras: ['texto', '1', '2'], paras: [['La vecina sale cada mañana con una caja de herramientas.'], ['Quizá su trabajo es arreglar cosas.'], ['Es la mejor electricista del país.']] }, [
        ['Hay una sola pista: la caja de herramientas.', { luz: [0] }],
        ['Se puede pensar que en su trabajo usa herramientas.', { luz: [1], nota: { 1: 'se deduce' } }],
        ['Que sea la mejor del país no sale de ninguna parte.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['Antes de aceptar una idea, señala la pista que la apoya.', { luz: [0, 1] }],
      ], 'Si no puedes señalar la pista, no es una deducción: es una suposición.'),
      xpHaz('hoja', '«El niño llegó con las rodillas raspadas y la bicicleta torcida.» **Tacha** las dos ideas que se pasan.', { modo: 'tacha', meta: [1, 2], paras: [['Parece que se cayó de la bicicleta.'], ['Nunca volverá a montar.'], ['Lo atropelló un camión rojo.']], pista: 'Esa sí tiene dos pistas que la apoyan. Tacha las que nadie puede señalar en el texto.' }, 'La caída tiene pistas; que no vuelva a montar y el camión rojo son inventos.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** pistas que muestran que esta familia se está mudando.', { modo: 'toca', meta: [0, 1], paras: [['La sala estaba llena de cajas marcadas.'], ['Los cuadros ya no colgaban en las paredes.'], ['El gato dormía junto a la ventana.'], ['Era un martes por la tarde.']], pista: 'Eso puede pasar cualquier día en cualquier casa. Busca lo que solo se ve cuando alguien se va.' }, 'Las cajas marcadas y las paredes sin cuadros apuntan a una mudanza.')],
  ], 'Deducir es saber lo que no está escrito a partir de pistas que sí lo están, sin pasarse.');

  xpAmplia('icf-lc-inferir-1', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: lo que no se dice',
        xpMira('hoja', 'Un texto no lo cuenta todo. A veces hay que **leer entre líneas**.', { paras: [['Juan entró a la casa empapado.'], ['Traía los zapatos llenos de barro.'], ['Dejó un paraguas roto junto a la puerta.']] }, [
          ['En la lección de las voces viste quién dice cada cosa. Hoy: lo que nadie dice.', {}],
          ['El texto no dice en ningún lado que haya llovido.', {}],
          ['Pero Juan entró empapado, con barro y con un paraguas.', { luz: [0, 1, 2] }],
          ['Con esas pistas se sabe que afuera llovió.', { nota: { 2: 'llovió' } }],
          ['Eso es deducir: saber algo no escrito gracias a pistas que sí lo están.', {}],
        ], 'Deducir es saber algo que no está escrito gracias a pistas que sí lo están.'),
        xpHaz('hoja', 'Toca las **pistas** de que van a celebrar un cumpleaños.', { modo: 'toca', meta: [0, 1, 3], paras: [['En la mesa había una torta con nueve velas.'], ['Del techo colgaban globos.'], ['La casa queda en la carrera quinta.'], ['Todos esperaban escondidos para gritar.']], pista: 'La dirección no cambia si hay fiesta o no. Toca lo que solo pasa en una celebración.' }, 'La torta, los globos y la gente escondida anuncian un cumpleaños sorpresa.'),
        xpHaz('hoja', 'Pon al margen lo que se **deduce** de cada escena.', { modo: 'margen', rotulos: ['es de madrugada', 'tiene mucho frío', 'va a viajar'], meta: [1, 0, 2], paras: [['Ana tiritaba', 'y se frotaba los brazos.'], ['Los faroles seguían encendidos', 'y empezaban a cantar los gallos.'], ['Cerró la maleta', 'y revisó el pasaje.']], pista: 'Esa idea no sale de esas pistas. Piensa en qué momento o situación pasa algo así.' }, 'Tiritar muestra frío, los gallos con faroles la madrugada y la maleta con el pasaje, un viaje.')],
    ],
    despues: [
      ['Más difícil: decir lo contrario',
        xpMira('hoja', 'A veces las pistas muestran que alguien quiere decir **lo contrario** de lo que dice.', { paras: [['Andrés llegó una hora tarde.'], ['La profesora miró el reloj y arrugó la frente.'], ['«¡Qué puntual!», le dijo.']] }, [
          ['La frase dice una cosa: que Andrés es puntual.', { luz: [2] }],
          ['Pero llegó una hora tarde.', { luz: [0] }],
          ['Y ella arruga la frente mientras mira el reloj.', { luz: [1] }],
          ['Las pistas muestran que quiso decir lo contrario.', { nota: { 2: 'al revés' } }],
          ['Es una ironía: un reclamo vestido de elogio.', {}],
        ], 'Cuando las pistas chocan con las palabras, alguien puede estar diciendo lo contrario.'),
        xpHaz('hoja', '«—Qué rico almuerzo —dijo Nico…» Toca la pista que muestra que **no** le gustó.', { modo: 'toca', meta: [1], paras: [['—Qué rico almuerzo —dijo Nico,'], ['y empujó el plato lleno hacia el centro.'], ['Era la una de la tarde.']], pista: 'Busca lo que hace con la comida, no lo que dice ni la hora.' }, 'Si le gustara, comería: empujar el plato lleno muestra lo contrario de sus palabras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta así: «De la información anterior **se puede deducir** que…».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Desde que abrieron la ciclorruta, el parqueadero de bicicletas del colegio no alcanza.'], ['Más estudiantes llegan en bicicleta.'], ['Todos los estudiantes tienen bicicleta.'], ['La ciclorruta está pintada de azul.'], ['El colegio cerró el parqueadero.']] }, [
        ['La pista: el parqueadero de bicicletas ya no alcanza.', { luz: [0] }],
        ['La B dice «todos»: la pista no llega tan lejos.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['La C habla de un color que nadie menciona.', { luz: [3], nota: { 3: 'sin pista' } }],
        ['La D choca con el texto: el parqueadero se usa.', { luz: [4], nota: { 4: 'contradice' } }],
        ['La A sale de la pista: es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Descarta lo que exagera, lo que no tiene pista y lo que contradice el texto.'),
      xpHaz('hoja', '«Don Luis ahora abre a las cinco y pone un termo de tinto en la puerta.» ¿Qué se puede deducir?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Ya no vende pan.'], ['Quiere atraer a quienes madrugan.'], ['Todo el barrio toma tinto.'], ['Va a cerrar la tienda.']], pista: 'Esa opción no tiene pista o dice de más. Piensa para quién sirve abrir temprano con tinto.' }, 'Abrir temprano y ofrecer tinto muestra que busca clientes madrugadores.')],
    cierre: 'Deducir es juntar pistas: lo que se ve en los gestos y los hechos, sin inventar ni exagerar.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · para qué se escribió
  xpLec('icf-lc-inferir-2', [
    ['La forma delata',
      xpMira('hoja', 'La **fuente**, los **verbos** y la **forma** avisan para qué se escribió.', { paras: [['Fuente: manual de la licuadora'], ['1. Desconecta el aparato antes de limpiarlo.'], ['Fuente: columna de opinión'], ['Creo que el barrio merece un parque.']] }, [
        ['La fuente avisa antes de leer: un manual enseña a usar algo.', { luz: [0] }],
        ['Sus verbos dan órdenes y los pasos van numerados.', { luz: [1] }],
        ['Una columna de opinión quiere defender una idea.', { luz: [2] }],
        ['«Creo» y «merece» delatan que busca convencer.', { luz: [3] }],
      ], 'La fuente, los verbos y la forma adelantan para qué se escribió un texto.'),
      xpHaz('hoja', 'Toca la oración que delata que este texto quiere **convencer**.', { modo: 'toca', meta: [2], paras: [['El parque mide media hectárea.'], ['Tiene dos canchas y un columpio.'], ['¡Firma para que no lo vendan!']], pista: 'Esa solo da un dato. Busca la que te pide algo.' }, '«¡Firma!» le pide al lector que actúe; las otras dos solo describen.')],
    ['Cuatro propósitos',
      xpMira('hoja', 'Casi todo texto busca una de cuatro cosas: **informar**, **contar**, **instruir** o **convencer**.', { paras: [['El dengue se transmite por la picadura de un zancudo.'], ['Mi abuelo tuvo dengue y pasó una semana en cama.'], ['Voltea las vasijas donde se acumule agua.'], ['¡Cuida hoy mismo tu patio!']] }, [
        ['Informar es dar datos sin pedirte nada.', { luz: [0], nota: { 0: 'informa' } }],
        ['Contar es narrar lo que le pasó a alguien.', { luz: [1], nota: { 1: 'cuenta' } }],
        ['Instruir es decir cómo se hace algo.', { luz: [2], nota: { 2: 'instruye' } }],
        ['Convencer es pedirte que pienses o hagas algo.', { luz: [3], nota: { 3: 'convence' } }],
      ], 'Informa quien da datos, cuenta quien narra, instruye quien da pasos y convence quien pide.'),
      xpHaz('hoja', 'Pon al margen lo que hace cada texto.', { modo: 'margen', rotulos: ['instruye', 'informa', 'cuenta'], meta: [1, 2, 0], paras: [['Las plantas fabrican su alimento en las hojas.'], ['Aquella tarde, Rita perdió su sombrero.'], ['Lava, pela y pica la fruta.']], pista: 'Ese rótulo no va ahí. ¿Da un dato, narra algo o dice qué hacer?' }, 'Las hojas son un dato, el sombrero una historia y lavar la fruta, un paso.')],
    ['La parte y el todo',
      xpMira('hoja', 'Un texto puede **contar** o **informar** en una parte para lograr **otra cosa** en conjunto.', { paras: [['Mi prima se cayó por culpa del andén roto.'], ['En la cuadra hay siete huecos más.'], ['La alcaldía tiene que arreglarlo ya.']] }, [
        ['La primera oración cuenta un caso.', { luz: [0], nota: { 0: 'cuenta' } }],
        ['La segunda da un dato.', { luz: [1], nota: { 1: 'informa' } }],
        ['La última pide algo.', { luz: [2], nota: { 2: 'pide' } }],
        ['El caso y el dato sirven para apoyar la petición.', { luz: [0, 1] }],
        ['Por eso el propósito de todo el texto es convencer.', { luz: [2] }],
      ], 'El propósito de todo el texto es aquello a lo que sirven sus partes.'),
      xpHaz('hoja', '«El caño trae basura. Mi hijo vio allí un pez muerto. ¡Limpiémoslo el sábado!» **Tacha** lo que no es el propósito.', { modo: 'tacha', meta: [0, 2], paras: [['Enseñar cómo viven los peces.'], ['Lograr que limpien el caño.'], ['Contar la vida de un niño.']], pista: 'Ese sí es lo que busca el texto. Tacha los que solo tocan un detalle.' }, 'El pez y el niño son parte del argumento: el texto quiere que limpien el caño.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que muestra **para qué** se escribió todo el texto.', { modo: 'toca', meta: [2], paras: [['Cada año, muchos perros quedan en la calle.'], ['Manchas pasó dos inviernos bajo un puente.'], ['Antes de comprar un perro, adopta uno.']], pista: 'Esa cuenta o informa. Busca la que le pide algo a quien lee.' }, 'El dato y la historia de Manchas apoyan la petición: adoptar.')],
  ], 'Para saber el propósito, mira la fuente, los verbos y, sobre todo, lo que el texto busca lograr en conjunto.');

  xpAmplia('icf-lc-inferir-2', {
    conecta: 'icf-lc-inferir-1',
    desde: [
      ['Desde cero: todo texto busca algo',
        xpMira('hoja', 'Nadie escribe porque sí: detrás de cada texto hay un **para qué**.', { paras: [['Receta: pica dos tomates.'], ['Noticia: ayer subió el río.'], ['Aviso: ¡cierra la llave!']] }, [
          ['En la lección de las pistas dedujiste lo que no estaba escrito.', {}],
          ['Hoy se deduce para qué escribió cada autor.', {}],
          ['La receta quiere que hagas algo paso a paso.', { luz: [0] }],
          ['La noticia quiere que sepas lo que pasó.', { luz: [1] }],
          ['El aviso quiere que actúes enseguida.', { luz: [2] }],
        ], 'Todo texto se escribe para algo: informar, contar, enseñar a hacer o convencer.'),
        xpHaz('hoja', 'Pon al margen qué quiere cada texto.', { modo: 'margen', rotulos: ['que lo apoyes', 'que oigas una historia', 'que sepas hacer algo'], meta: [2, 0, 1], paras: [['Corta el papel y dóblalo por la mitad.'], ['Compra en la tienda del barrio: ¡apóyala!'], ['Había una vez un sapo que quería volar.']], pista: 'Ese no es el propósito de ese texto. ¿Te enseña, te pide o te cuenta?' }, 'Doblar enseña a hacer, «apóyala» pide algo y el sapo abre una historia.'),
        xpHaz('hoja', 'Toca los textos que solo quieren **informar**.', { modo: 'toca', meta: [0, 2], paras: [['El museo abre de martes a domingo.'], ['¡No te pierdas el mejor museo!'], ['La entrada cuesta 5 000 pesos.'], ['Una noche, el celador del museo vio un dragón.']], pista: 'Ese te anima a ir o te cuenta una historia. Busca los que solo dan un dato.' }, 'El horario y el precio son datos; el otro invita y el último narra.')],
    ],
    despues: [
      ['Más difícil: el propósito disfrazado',
        xpMira('hoja', 'Un texto puede **parecer** un cuento o una noticia y querer **vender** o convencer.', { paras: [['Pedro siempre llegaba cansado al trabajo.'], ['Un día probó el colchón Nube.'], ['Hoy duerme feliz. ¡Pide el tuyo!']] }, [
          ['Al comienzo parece un cuento sobre Pedro.', { luz: [0, 1] }],
          ['Pero mira cómo termina.', { luz: [2] }],
          ['«Pide el tuyo» le habla directo a quien lee.', { nota: { 2: 'la petición' } }],
          ['Es publicidad: la historia está ahí para vender.', { nota: { 1: 'quiere vender' } }],
        ], 'Aunque empiece como cuento, mira el final: ahí se ve lo que de verdad busca.'),
        xpHaz('hoja', 'Toca la parte que delata que esta «noticia» es en realidad **publicidad**.', { modo: 'toca', meta: [1], paras: [['Expertos recuerdan la importancia de tomar agua.'], ['Por eso las botellas Manantial son su única opción.'], ['El cuerpo la necesita todos los días.']], pista: 'Eso podría salir en una noticia. Busca la parte que empuja a comprar una marca.' }, 'Nombrar una marca como «única opción» muestra que quieren vender.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál es el **propósito principal** del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Lavarse las manos evita enfermedades. Moja, enjabona y frota veinte segundos. ¡Hazlo antes de comer!'], ['Contar la historia del jabón.'], ['Lograr que la gente se lave bien las manos.'], ['Vender una marca de toallas.'], ['Describir una cocina.']] }, [
        ['El texto informa, da pasos y termina pidiendo algo.', { luz: [0] }],
        ['La A habla de una historia que nadie cuenta.', { luz: [1], nota: { 1: 'no está' } }],
        ['La C y la D hablan de cosas que ni se nombran.', { luz: [3, 4] }],
        ['La B recoge el dato, los pasos y la petición.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'El propósito principal debe explicar todas las partes del texto, no solo una.'),
      xpHaz('hoja', '«El colibrí bate las alas muy rápido y puede quedarse quieto en el aire.» ¿Para qué se escribió?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['Para convencer de comprar un colibrí.'], ['Para enseñar a cazar aves.'], ['Para contar un recuerdo de infancia.'], ['Para informar cómo es el colibrí.']], pista: 'El texto no pide nada ni narra un recuerdo. ¿Qué hace con los datos?' }, 'Solo describe cómo vuela el ave: su propósito es informar.')],
    cierre: 'Informar, contar, instruir o convencer: la fuente, los verbos y el final delatan el propósito.',
  });

  // --------------------------------------------------------------------------------------------------- 3 · hecho y opinión
  xpLec('icf-lc-inferir-3', [
    ['Palabras que avisan',
      xpMira('hoja', 'Algunas palabras **avisan** que viene una opinión.', { paras: [['Para mí, el mango es la mejor fruta.'], ['Deberían sembrar más árboles.'], ['La finca produce mango en junio.']] }, [
        ['«Para mí» avisa que viene un juicio personal.', { luz: [0] }],
        ['«La mejor» califica: otra persona puede pensar distinto.', { nota: { 0: 'opinión' } }],
        ['«Deberían» dice cómo tendrían que ser las cosas.', { luz: [1], nota: { 1: 'opinión' } }],
        ['La tercera dice cuándo produce: eso se puede revisar.', { luz: [2], nota: { 2: 'hecho' } }],
      ], '«Creo», «mejor», «deberían» o «lamentablemente» suelen anunciar una opinión.'),
      xpHaz('hoja', 'Toca las **palabras que avisan** una opinión.', { modo: 'toca', meta: [1, 4], paras: [['La obra,', 'lamentablemente,', 'empezó en abril.'], ['El puente', 'debería', 'tener barandas.']], pista: 'Eso dice qué cosa es o cuándo pasó. Busca la palabra que juzga o pide.' }, '«Lamentablemente» juzga y «debería» dice cómo tendría que ser el puente.')],
    ['Lo que alguien dijo',
      xpMira('hoja', 'Que alguien opine algo **es un hecho**; lo que opina **sigue siendo opinión**.', { paras: [['El alcalde habló el lunes en la radio.'], ['«Este es el parque más lindo del país».']] }, [
        ['Que habló el lunes se puede revisar en la grabación.', { luz: [0], nota: { 0: 'hecho' } }],
        ['Las comillas guardan la voz de otra persona.', { luz: [1] }],
        ['Lo que dijo es un juicio suyo.', { luz: [1], nota: { 1: 'opinión' } }],
        ['Que lo diga una autoridad no lo vuelve un hecho.', { luz: [0, 1] }],
      ], 'Reportar una opinión no la convierte en un hecho.'),
      xpHaz('hoja', 'Pon al margen qué es cada parte.', { modo: 'margen', rotulos: ['opinión citada', 'hecho que se reporta'], meta: [1, 0], paras: [['La entrenadora declaró tras el partido:'], ['«Jugamos como reinas».']], pista: 'Piensa cuál se puede comprobar con una grabación y cuál es un juicio.' }, 'Que declaró es comprobable; «como reinas» es lo que ella opina.')],
    ['Opinión con apoyo',
      xpMira('hoja', 'Los **hechos** pueden apoyar una opinión sin convertirla en hecho.', { paras: [['Conviene poner un semáforo en la esquina.'], ['En un año hubo seis choques allí.'], ['Además, la esquina es muy fea.']] }, [
        ['La primera es una opinión: dice qué conviene.', { luz: [0], nota: { 0: 'opinión' } }],
        ['La segunda es un hecho que la apoya.', { luz: [1], nota: { 1: 'apoyo' } }],
        ['La tercera es otra opinión y no apoya el semáforo.', { luz: [2], nota: { 2: 'no apoya' } }],
        ['Con buenos hechos, una opinión pesa más.', { luz: [0, 1] }],
      ], 'Una opinión con hechos pesa más, pero sigue siendo opinión.'),
      xpHaz('hoja', 'Toca el **hecho** que apoya la idea de arreglar la gotera del salón.', { modo: 'toca', meta: [1], paras: [['El salón es feísimo.'], ['Ayer se mojaron tres computadores.'], ['A nadie debería gustarle ese salón.']], pista: 'Esa es un juicio. Busca algo que se pueda contar y que muestre el daño.' }, 'Los tres computadores mojados se pueden comprobar y muestran por qué arreglarla.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** oraciones que se pueden comprobar.', { modo: 'toca', meta: [0, 2], paras: [['La feria fue el sábado.'], ['Estuvo espectacular.'], ['Se vendieron 80 boletas.'], ['Ojalá la repitan pronto.']], pista: 'Esa dice cómo le pareció a alguien o qué desea. Busca fechas y cuentas.' }, 'La fecha y las boletas se revisan; «espectacular» y «ojalá» son juicios y deseos.')],
  ], 'Un hecho se comprueba; una opinión se juzga. Las palabras que califican o piden la delatan.');

  xpAmplia('icf-lc-inferir-3', {
    conecta: 'icf-lc-inferir-2',
    desde: [
      ['Desde cero: se comprueba o se juzga',
        xpMira('hoja', 'Hay oraciones que se **comprueban** y oraciones que se **discuten**.', { paras: [['La cancha mide 28 metros de largo.'], ['La cancha es la más bonita.']] }, [
          ['En la lección del propósito viste textos que informan y textos que convencen.', {}],
          ['Esta oración se revisa con un metro.', { luz: [0], nota: { 0: 'hecho' } }],
          ['Esta otra depende del gusto de cada quien.', { luz: [1], nota: { 1: 'opinión' } }],
          ['Si ninguna medida o registro puede decidirlo, es una opinión.', { luz: [1] }],
          ['Los hechos sirven para informar; las opiniones suelen querer convencer.', {}],
        ], 'Un hecho se puede comprobar; una opinión dice lo que alguien juzga o prefiere.'),
        xpHaz('hoja', 'Toca las oraciones que son **hechos**.', { modo: 'toca', meta: [0, 2], paras: [['El colegio tiene 12 salones.'], ['Las clases de arte son aburridas.'], ['El recreo dura 30 minutos.'], ['El uniforme es horrible.']], pista: 'Esa depende de quién la diga. Busca lo que se puede contar o medir.' }, 'Los salones se cuentan y el recreo se mide con un reloj.'),
        xpHaz('hoja', 'Ahora **tacha** las opiniones.', { modo: 'tacha', meta: [1, 3], paras: [['El bus pasa a las 6:15.'], ['Es el peor bus de la ciudad.'], ['El pasaje cuesta 2 900 pesos.'], ['Viajar en él es un fastidio.']], pista: 'Eso se puede revisar con un reloj o un recibo. Tacha lo que juzga.' }, '«El peor» y «un fastidio» juzgan; la hora y el pasaje se comprueban.')],
    ],
    despues: [
      ['Más difícil: la opinión disfrazada',
        xpMira('hoja', 'Algunas opiniones se **visten de hecho** para que nadie las discuta.', { paras: [['Es un hecho que el fútbol es el mejor deporte.'], ['En el curso, 18 de 30 prefieren el fútbol.'], ['Todo el mundo sabe que es el más emocionante.']] }, [
          ['Empezar con «es un hecho» no vuelve hecho un juicio.', { luz: [0], nota: { 0: 'opinión' } }],
          ['Los 18 de 30 sí se pueden contar en el curso.', { luz: [1], nota: { 1: 'hecho' } }],
          ['«Todo el mundo sabe» presiona, pero no prueba nada.', { luz: [2], nota: { 2: 'opinión' } }],
          ['Y ojo: algo comprobable puede resultar falso; por eso se revisa.', { luz: [1] }],
        ], 'Una opinión puede vestirse de hecho: pregunta qué cuenta o registro la probaría.'),
        xpHaz('hoja', 'Toca el único **hecho**.', { modo: 'toca', meta: [1], paras: [['Sin duda, es la canción más bella.'], ['La canción dura tres minutos.'], ['Cualquiera sabe que su letra es genial.']], pista: 'Esa suena segura, pero juzga. Busca lo que se puede medir.' }, 'La duración se mide; «sin duda» y «cualquiera sabe» no prueban nada.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál de los siguientes enunciados es una **opinión**?».', { letras: ABCD, paras: [['La biblioteca abrió en 2019.'], ['Tiene tres mil libros.'], ['Es el lugar más agradable del pueblo.'], ['Cierra los domingos.']] }, [
        ['La A se revisa en un documento: es un hecho.', { luz: [0] }],
        ['La B se puede contar libro por libro.', { luz: [1] }],
        ['La D se comprueba yendo un domingo.', { luz: [3] }],
        ['La C juzga con «más agradable»: es la opinión.', { luz: [2], nota: { 2: 'opinión' } }],
      ], 'Descarta lo que se puede contar, medir o revisar: lo que queda juzgando es la opinión.'),
      xpHaz('hoja', '¿Cuál de estos enunciados es un **hecho**? Tócalo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Cada empanada cuesta 2 000 pesos.'], ['Comer empanada alegra la tarde.'], ['Deberían hacerlas más grandes.'], ['Son las más ricas del barrio.']], pista: 'Esa depende del gusto o dice cómo deberían ser. Busca lo que se comprueba.' }, 'El precio se revisa al pagar; las demás son gustos o deseos.')],
    cierre: 'Hecho es lo que se comprueba; opinión, lo que se juzga, aunque venga citada o disfrazada.',
  });
}
;
//#archivo js/explora-icf-lc-2.js
// Preicfes · Lectura Crítica, mundo 2 «Cómo se Arma un Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-estructura-1', [
  ['El oficio de un párrafo',
    xpMira('hoja', 'Empecemos por la idea: un párrafo se entiende por lo que **hace** frente al anterior.', { paras: [['El semáforo dura doce segundos.'], ['Una persona mayor necesita veinte para cruzar.'], ['Se podría alargar solo de día.'], ['Quienes manejan dirán que habrá trancón.'], ['Pero un trancón se espera; una vida, no.']] }, [
      ['El primero da un dato.', { luz: [0], nota: { 0: 'dato' } }],
      ['El segundo muestra por qué es un problema.', { luz: [1], nota: { 1: 'problema' } }],
      ['El tercero propone algo.', { luz: [2], nota: { 2: 'propuesta' } }],
      ['El cuarto deja hablar a quien no está de acuerdo.', { luz: [3], nota: { 3: 'objeción' } }],
      ['Y el último le responde.', { luz: [4], nota: { 4: 'respuesta' } }],
    ], 'Dato, problema, propuesta, objeción, respuesta: cada uno trabaja para el otro.'),
    xpHaz('hoja', 'Pon al margen el oficio de cada párrafo.', { modo: 'margen', rotulos: ['objeción', 'propuesta', 'problema'], meta: [2, 1, 0], paras: [['El patio se inunda cada mes.'], ['Conviene abrir un desagüe.'], ['Algunos creen que es muy costoso.']], pista: 'Alguno no va ahí: busca «conviene» y «algunos creen».' }, '«Conviene» propone y «algunos creen» objeta.')],
  ['Las primeras palabras',
    xpMira('hoja', 'Segunda idea: los **comienzos** anuncian lo que viene.', { paras: [['La primera causa', 'es el ruido.'], ['Por ejemplo,', 'un taladro a medianoche.'], ['En conclusión,', 'hay que fijar un horario.']] }, [
      ['«La primera causa»: espera otra más.', { luz: [0], nota: { 0: 'vendrá otra' } }],
      ['«Por ejemplo»: un caso de lo dicho.', { luz: [2], nota: { 1: 'ejemplo' } }],
      ['«En conclusión»: lo que resulta de todo.', { luz: [4], nota: { 2: 'cierre' } }],
      ['Con solo los comienzos ya tienes el mapa.', { luz: [0, 2, 4] }],
      ['Si un comienzo no encaja con el anterior, el orden está mal.', {}],
    ], 'Lee los comienzos: ahí está el mapa del texto.'),
    xpHaz('hoja', 'Subraya el comienzo que anuncia una **segunda** razón.', { modo: 'toca', meta: [2], paras: [['Hay que sembrar árboles.', 'Dan sombra.'], ['Además,', 'sus raíces detienen la lluvia.'], ['Por eso', 'la plaza los necesita.']], pista: 'Ese no suma otra razón. Busca la palabra que agrega.' }, '«Además» suma otra razón a la anterior.')],
  ['Sostener o adornar',
    xpMira('hoja', 'Tercera idea: no todo **sostiene** la idea; algo solo la adorna.', { letras: ['idea', 'a', 'b', 'c'], paras: [['La feria ayuda al barrio.'], ['Da trabajo a cuarenta familias.'], ['Las carpas son azules.'], ['Los arriendos se pagan con sus ventas.']] }, [
      ['Arriba está la idea.', { luz: [0] }],
      ['El trabajo la sostiene.', { luz: [1], nota: { 1: 'sostiene' } }],
      ['El color de las carpas no cambia nada.', { luz: [2], tacha: [2], nota: { 2: 'adorna' } }],
      ['Pagar arriendos también la sostiene.', { luz: [3], nota: { 3: 'sostiene' } }],
      ['La prueba: quítala y mira si la idea sigue igual de firme.', {}],
    ], 'Si al quitarla la idea no pierde fuerza, era un adorno.'),
    xpHaz('hoja', 'Idea: «La bicicleta ahorra dinero». **Tacha** las dos que no la sostienen.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['No usa gasolina.'], ['Es roja.'], ['Repararla cuesta poco.'], ['Se inventó hace dos siglos.']], pista: 'Alguna de las tachadas habla de gastar menos.' }, 'El color y la fecha no hablan de dinero.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Los peces mueren. Primero se pensó en un veneno. Sin embargo, el agua estaba limpia». Subraya la función de la última.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Da un ejemplo de veneno.'], ['Concluye que hubo veneno.'], ['Descarta lo que se pensó.']], pista: 'Mira qué hace «Sin embargo» con la idea anterior.' }, '«Sin embargo» tumba la explicación del veneno.')],
], 'Oficio, comienzos y sostén: así se arma un texto.');

xpLec('icf-lc-estructura-2', [
  ['Oponer y limitar',
    xpMira('hoja', 'Empecemos por la idea: hay conectores que **chocan** y otros que **ponen un tope**.', { paras: [['Estudió mucho;', 'sin embargo,', 'perdió.'], ['El carro es rápido;', 'ahora bien,', 'gasta demasiado.'], ['Aunque', 'llovía,', 'salimos.']] }, [
      ['«Sin embargo»: pasó lo contrario de lo esperado.', { luz: [1], nota: { 0: 'choca' } }],
      ['«Ahora bien»: no lo niega, le pone un tope.', { luz: [4], nota: { 1: 'limita' } }],
      ['«Aunque»: hay un obstáculo que no bastó.', { luz: [6], nota: { 2: 'no bastó' } }],
      ['También: pero, no obstante, en cambio.', {}],
      ['Tapa el conector: ¿las ideas van al mismo lado o no?', {}],
    ], 'Sin embargo opone, ahora bien limita y aunque reconoce un obstáculo.'),
    xpHaz('hoja', 'Subraya la oración en la que dos ideas **chocan**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Además, trajo pan.'], ['Prometió venir, pero no llegó.'], ['Llegó, así que comimos.']], pista: 'En esa las ideas se suman o una resulta de la otra.' }, '«Pero» opone la promesa y lo que pasó.')],
  ['Causa y consecuencia',
    xpMira('hoja', 'Segunda idea: mira si el conector trae la **causa** o el **resultado**.', { paras: [['El río creció', 'ya que', 'llovió tres días.'], ['Llovió tres días;', 'por lo tanto,', 'el río creció.']] }, [
      ['Los mismos dos hechos.', { luz: [0, 2] }],
      ['Después de «ya que» viene la causa.', { luz: [1, 2], nota: { 0: 'trae la causa' } }],
      ['Después de «por lo tanto», el resultado.', { luz: [4, 5], nota: { 1: 'trae el resultado' } }],
      ['Con la causa: porque, puesto que, debido a.', {}],
      ['Con el resultado: por eso, así que, de modo que.', {}],
    ], 'Ya que y porque: causa. Por lo tanto y por eso: resultado.'),
    xpHaz('hoja', 'Subraya la **causa**: «La tienda cerró puesto que nadie compraba».', { modo: 'toca', meta: [2], paras: [['La tienda cerró', 'puesto que', 'nadie compraba.']], pista: 'Pregunta por qué cerró. La respuesta es la causa.' }, 'Va después de «puesto que».')],
  ['Sumar, ejemplificar, recoger',
    xpMira('hoja', 'Tercera idea: otros conectores **agregan**, **muestran** o **resumen**.', { paras: [['Además,', 'da empleo.'], ['Por ejemplo,', 'a diez panaderos.'], ['Es decir,', 'mueve la economía.'], ['En resumen,', 'conviene cuidarlo.']] }, [
      ['«Además» agrega otra idea del mismo lado.', { luz: [0], nota: { 0: 'suma' } }],
      ['«Por ejemplo» muestra un caso.', { luz: [2], nota: { 1: 'caso' } }],
      ['«Es decir» lo dice de otra manera.', { luz: [4], nota: { 2: 'repite distinto' } }],
      ['«En resumen» recoge lo dicho.', { luz: [6], nota: { 3: 'recoge' } }],
      ['Si cambias uno por otro de su familia, el sentido sigue.', {}],
    ], 'Además suma, por ejemplo muestra, es decir aclara, en resumen recoge.'),
    xpHaz('hoja', 'Pon al margen lo que hace cada conector.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['aclara', 'suma', 'muestra un caso'], meta: [1, 2, 0], paras: [['Incluso, …'], ['Así, en mi barrio, …'], ['O sea, …']], pista: 'Alguno no va ahí: prueba con una frase tuya.' }, '«Incluso» suma, «en mi barrio» es un caso y «o sea» aclara.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La cosecha fue buena. ___, los precios bajaron y nadie ganó». Subraya el conector.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Por ejemplo'], ['Es decir'], ['No obstante'], ['Además de eso, por suerte']], pista: 'Con una buena cosecha se esperaba ganar. ¿Qué pasó?' }, 'Se esperaba lo contrario: hace falta oponer.')],
], 'Choca, limita, causa, resultado, suma o recoge: di qué hace y escoge.');

xpLec('icf-lc-estructura-3', [
  ['¿Quién habla?',
    xpMira('hoja', 'Empecemos por la idea: en un texto pueden sonar **varias voces**.', { paras: [['Llegué al muelle de noche.'], ['«Ese barco no vuelve»,', 'dijo el pescador.'], ['Según la capitanía,', 'había salido el martes.'], ['Pienso que', 'nadie quería preocuparse.']] }, [
      ['«Llegué»: habla el narrador.', { luz: [0], nota: { 0: 'narrador' } }],
      ['Las comillas traen la voz del pescador.', { luz: [1, 2], nota: { 1: 'pescador' } }],
      ['«Según» trae la voz de la capitanía.', { luz: [3], nota: { 2: 'capitanía' } }],
      ['«Pienso que» vuelve al narrador: es su opinión.', { luz: [5], nota: { 3: 'opina el narrador' } }],
      ['Una idea sin marca es de quien escribe.', {}],
    ], 'Comillas, «según» y «pienso» dicen de quién es cada idea.'),
    xpHaz('hoja', 'Subraya la oración que **no** es del narrador.', { modo: 'toca', meta: [1], paras: [['El parque estaba vacío.', '«Aquí espantan», advirtió la niña.', 'Yo me senté en la banca.']], pista: 'Esa la cuenta quien narra. Busca las comillas.' }, 'Las comillas son de la niña.')],
  ['Directa o indirecta',
    xpMira('hoja', 'Segunda idea: se puede **citar** con las palabras exactas o **contar** lo que otro dijo.', { paras: [['«No tengo miedo»,', 'dijo Ana.'], ['Ana dijo que', 'no tenía miedo.'], ['Ana negó', 'tener miedo.']] }, [
      ['Con comillas: sus palabras exactas.', { luz: [0], nota: { 0: 'directa' } }],
      ['Con «dijo que»: las cuenta otro.', { luz: [2], nota: { 1: 'indirecta' } }],
      ['El verbo cambia: «tengo» pasa a «tenía».', { luz: [0, 3] }],
      ['«Negó» ya interpreta lo que dijo.', { luz: [4], nota: { 2: 'interpreta' } }],
      ['El verbo de decir puede traer un juicio: confesó, insistió.', {}],
    ], 'Comillas: exacta. «Que»: contada. Y el verbo puede juzgar.'),
    xpHaz('hoja', 'Subraya la cita **indirecta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['«Cierro a las ocho», avisó Leo.'], ['Leo avisó que cerraba a las ocho.'], ['Leo cierra a las ocho.']], pista: 'Esa trae las palabras exactas o no cita a nadie.' }, '«Avisó que» cuenta lo que Leo dijo.')],
  ['Voces que no coinciden',
    xpMira('hoja', 'Tercera idea: dos voces pueden contar **lo mismo** y sonar distinto.', { paras: [['El alcalde habla de una «reubicación».'], ['Los vendedores la llaman desalojo.'], ['El periódico dice que se movieron los puestos.']] }, [
      ['Los tres hablan del mismo hecho.', { luz: [0, 1, 2] }],
      ['El alcalde escoge una palabra suave.', { luz: [0], nota: { 0: 'la suaviza' } }],
      ['Los vendedores, una dura.', { luz: [1], nota: { 1: 'la denuncia' } }],
      ['El periódico intenta no juzgar.', { luz: [2], nota: { 2: 'neutral' } }],
      ['La palabra escogida muestra el interés de cada uno.', {}],
    ], 'Cada voz escoge sus palabras según lo que quiere mostrar.'),
    xpHaz('hoja', 'Pon al margen cómo cuenta cada voz la misma multa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['se queja', 'informa', 'la celebra'], meta: [1, 2, 0], paras: [['Le cobraron cien mil pesos.'], ['Por fin hicieron justicia.'], ['Me robaron cien mil pesos.']], pista: 'Alguno no va ahí: mira qué palabra juzga.' }, '«Por fin» celebra y «robaron» se queja.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Según la directora, el coro mejoró. A mí me sonó igual». Subraya quién cree que mejoró.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La directora'], ['Quien escribe'], ['El coro']], pista: 'Busca de quién es la idea que va después de «según».' }, '«Según» le da la idea a la directora.')],
], 'Marca de voz, manera de citar y palabra escogida.');
;
//#archivo js/explora-icf-lc-2-pasos.js
// Preicfes · Lectura Crítica, mundo 2 «Cómo se Arma un Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): función de un
// fragmento, conector y voz definidos desde cero; luego el caso que despista y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-estructura-1', {
    conecta: 'icf-lc-literal-1',
    desde: [
      ['Desde cero: el texto es un equipo',
        xpMira('hoja', 'Antes de las palabras difíciles: un texto es como un equipo de fútbol. Cada **párrafo** juega en una posición distinta.', { paras: [['La cancha del barrio no tiene luz.'], ['Por eso nadie juega después de las seis.'], ['Si se ponen dos lámparas, se podría jugar de noche.']] }, [
          ['En la lección de datos del texto viste que cada párrafo tiene un oficio.', {}],
          ['Como en un equipo: uno defiende, otro arma y otro ataca.', {}],
          ['Este párrafo presenta la situación.', { luz: [0], nota: { 0: 'situación' } }],
          ['Este cuenta lo que pasa por esa situación.', { luz: [1], nota: { 1: 'consecuencia' } }],
          ['Y este propone una salida.', { luz: [2], nota: { 2: 'propuesta' } }],
          ['A ese papel de cada parte se le llama su función.', {}],
        ], 'La función de un párrafo es el papel que cumple dentro del texto.'),
        xpHaz('hoja', 'Pon al margen la función de cada párrafo.', { modo: 'margen', rotulos: ['propuesta', 'situación', 'consecuencia'], meta: [1, 2, 0], paras: [['El puesto de salud abre solo los martes.'], ['Así que muchos enfermos viajan dos horas.'], ['Abrirlo tres días evitaría esos viajes.']], pista: 'Alguno no va ahí: busca «así que» y lo que «evitaría».' }, '«Así que» trae la consecuencia y «evitaría» propone.')],
    ],
    despues: [
      ['Más difícil: función no es tema',
        xpMira('hoja', 'Un paso más: preguntar por la función **no** es preguntar de qué habla, sino **para qué está** ese fragmento.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Las motos deberían pagar menos peaje: ocupan menos vía. Mi primo, por ejemplo, paga lo mismo que un camión.'], ['Habla de un primo y un camión.'], ['Da un caso que apoya la propuesta.'], ['Concluye el texto.']] }, [
          ['Te preguntan por la oración del primo.', { luz: [0] }],
          ['La a dice de qué habla, no qué hace.', { luz: [1], tacha: [1], nota: { 1: 'solo el tema' } }],
          ['La c no sirve: va al final, pero no recoge nada.', { luz: [3], tacha: [3], nota: { 3: 'no cierra' } }],
          ['«Por ejemplo» delata su oficio: muestra un caso.', { luz: [0] }],
          ['Y ese caso apoya lo que se propone.', { luz: [2], nota: { 2: 'su función' } }],
        ], 'Función es para qué está. Se responde con un verbo: muestra, apoya, objeta, concluye.'),
        xpHaz('hoja', '«Hay que proteger a las abejas. Sin ellas, el café daría menos fruto». ¿Qué función cumple la segunda oración?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Habla del café.'], ['Da una razón para la primera.'], ['Cambia de tema.']], pista: 'Esa dice de qué habla o no mira la primera oración. Pregunta para qué está.' }, 'Responde por qué hay que protegerlas: es una razón.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el texto, la oración 3 cumple la función de…». Mira qué hace frente a lo anterior.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['(1) Muchos creen que leer en el celular no es leer. (2) Sin embargo, los mensajes y las noticias también son textos. (3) Claro, un libro pide más atención que un chat.'], ['presentar una idea que el autor comparte'], ['reconocer un límite de lo que el autor defiende'], ['dar un ejemplo de un libro'], ['concluir que los libros sobran']] }, [
        ['La pregunta: ¿qué función cumple la oración 3?', { luz: [0] }],
        ['A falla: el autor no comparte la idea del comienzo, la discute.', { luz: [1], nota: { 1: 'al revés' } }],
        ['C repite la palabra «libro», pero la oración no da un ejemplo.', { luz: [3], nota: { 3: 'misma palabra' } }],
        ['D dice algo que el texto nunca afirma.', { luz: [4], nota: { 4: 'no está' } }],
        ['«Claro» concede: el autor acepta una parte del otro lado.', { luz: [2], nota: { 2: 'concede' } }],
      ], 'La función se ve en la palabra que abre el fragmento y en su relación con lo anterior.'),
      xpHaz('hoja', '«Que el mercado abra de noche: así comprarán los que trabajan. Mi vecina sale a las siete y no alcanza». ¿Qué función cumple la última oración?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Propone abrir de noche.'], ['Muestra un caso que apoya la propuesta.'], ['Presenta una objeción.'], ['Concluye que el mercado debe cerrar.']], pista: 'Esa confunde lo que propone el texto con lo que hace esta oración. Mira si da un caso.' }, 'La vecina es un caso que apoya abrir de noche.')],
    cierre: 'Pregunta para qué está cada parte: dato, problema, propuesta, objeción o ejemplo.',
  });

  xpAmplia('icf-lc-estructura-2', {
    conecta: 'icf-lc-literal-2',
    desde: [
      ['Desde cero: qué es un conector',
        xpMira('hoja', 'Antes de las palabras difíciles: un **conector** es una palabra que une dos ideas, como una bisagra une la puerta y la pared.', { paras: [['Hizo sol', 'y', 'fuimos al río.'], ['Hizo sol,', 'pero', 'no fuimos al río.'], ['Hizo sol,', 'por eso', 'fuimos al río.']] }, [
          ['En la lección de palabras y referencias viste que «sin embargo» opone.', {}],
          ['Las tres oraciones empiezan igual: hizo sol.', { luz: [0, 3, 6] }],
          ['«Y» solo suma: pasó una cosa y otra.', { luz: [1], nota: { 0: 'suma' } }],
          ['«Pero» avisa que pasó algo inesperado.', { luz: [4], nota: { 1: 'opone' } }],
          ['«Por eso» dice que una cosa llevó a la otra.', { luz: [7], nota: { 2: 'consecuencia' } }],
          ['Cambia el conector y cambia la relación entre las ideas.', {}],
        ], 'El conector dice la relación entre dos ideas: suma, opone, causa o resultado.'),
        xpHaz('hoja', 'Pon al margen qué relación hace cada conector.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['opone', 'suma', 'resultado'], meta: [1, 0, 2], paras: [['Llegó temprano y saludó a todos.'], ['Llegó temprano, pero la puerta estaba cerrada.'], ['Llegó temprano, así que consiguió puesto.']], pista: 'Alguno no va ahí: tapa el conector y di qué pasa entre las dos ideas.' }, '«Y» suma, «pero» opone y «así que» trae el resultado.')],
    ],
    despues: [
      ['Más difícil: mismas palabras, otra relación',
        xpMira('hoja', 'Un paso más: la trampa favorita usa **las mismas palabras** del texto y les cambia la relación.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El pueblo creció porque llegó la carretera.'], ['La carretera llegó porque el pueblo creció.'], ['Llegó la carretera y, por eso, el pueblo creció.'], ['El pueblo creció, aunque llegó la carretera.']] }, [
          ['En el texto, la carretera es la causa.', { luz: [0], nota: { 0: 'causa: carretera' } }],
          ['La a usa las mismas palabras, pero voltea causa y efecto.', { luz: [1], tacha: [1], nota: { 1: 'al revés' } }],
          ['La b dice lo mismo con otro conector de la misma familia.', { luz: [2], nota: { 2: 'mismo sentido' } }],
          ['La c pone «aunque»: como si la carretera estorbara.', { luz: [3], tacha: [3], nota: { 3: 'otra relación' } }],
          ['Antes de elegir, di en voz baja qué causa qué.', {}],
        ], 'Revisa la flecha: qué causa qué y qué se opone a qué. Las palabras iguales engañan.'),
        xpHaz('hoja', 'Texto: «Bajaron las ventas, ya que subió el precio». **Tacha** las dos que cambian la relación.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Subió el precio porque bajaron las ventas.'], ['Subió el precio; por eso bajaron las ventas.'], ['Bajaron las ventas, aunque subió el precio.']], pista: 'Alguna de las tachadas dice lo mismo que el texto. Busca cuál pone el precio como causa.' }, 'Solo una deja el precio como causa de las ventas bajas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué conector completa el texto?» o «¿qué relación hay entre las dos oraciones?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La tienda bajó los precios. ___, vendió menos que el mes pasado.'], ['Por lo tanto'], ['Sin embargo'], ['Es decir'], ['Por ejemplo']] }, [
        ['Lee lo que se espera: bajar precios debería subir las ventas.', { luz: [0] }],
        ['Pero vendió menos: pasó lo contrario de lo esperado.', { luz: [0], nota: { 0: 'choque' } }],
        ['A trae un resultado: diría que bajar precios hizo vender menos.', { luz: [1], nota: { 1: 'resultado' } }],
        ['C aclara y D da un caso: ninguna opone.', { luz: [3, 4], nota: { 3: 'aclara', 4: 'un caso' } }],
        ['B opone: es la que marca el choque.', { luz: [2], nota: { 2: 'opone' } }],
      ], 'Primero di qué relación hay entre las ideas; después busca el conector que la nombra.'),
      xpHaz('hoja', '«Ese año llovió muy poco. ___, la cosecha de papa fue pequeña». Subraya el conector que completa el texto.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En cambio'], ['Aun así'], ['Por eso'], ['O sea']], pista: 'Ese conector opone o aclara. Aquí la segunda idea resulta de la primera.' }, 'La cosecha pequeña resulta de la poca lluvia.')],
    cierre: 'Di qué relación hay entre las ideas y escoge el conector que la nombra, sin dejarte llevar por palabras iguales.',
  });

  xpAmplia('icf-lc-estructura-3', {
    conecta: 'icf-lc-estructura-2',
    desde: [
      ['Desde cero: qué es una voz',
        xpMira('hoja', 'Antes de las palabras difíciles: la **voz** es quien dice cada idea. No siempre es quien escribe.', { paras: [['Escribo esto desde la tienda de mi papá.'], ['Él dice: «Los clientes ya no fían».'], ['La radio informa que subió el arroz.']] }, [
          ['En la lección de conectores viste que las palabras pequeñas marcan relaciones.', {}],
          ['Ahora la pregunta es otra: ¿quién dice cada cosa?', {}],
          ['«Escribo» es la voz de quien escribe el texto.', { luz: [0], nota: { 0: 'quien escribe' } }],
          ['Las comillas traen la voz del papá, con sus palabras.', { luz: [1], nota: { 1: 'el papá' } }],
          ['«Informa que» trae la voz de la radio, contada por otro.', { luz: [2], nota: { 2: 'la radio' } }],
          ['Un texto puede tener varias voces: hay que separarlas.', {}],
        ], 'Voz: quien dice cada idea. Las comillas y verbos como «dice» o «informa» la marcan.'),
        xpHaz('hoja', 'Subraya la idea que es de **quien escribe**, no de otra voz.', { modo: 'toca', meta: [1], paras: [['El médico dice que caminar ayuda.', 'Yo creo que bailar también ayuda.', 'Mi tía asegura que el café da energía.']], pista: 'Esa idea tiene otro dueño: mira el verbo «dice» o «asegura».' }, '«Yo creo» marca la voz de quien escribe.')],
    ],
    despues: [
      ['Más difícil: para qué se cita a alguien',
        xpMira('hoja', 'Un paso más: el autor cita a alguien **para algo**: apoyarse, discutirle o mostrar otra mirada.', { paras: [['«Las bibliotecas sobran», dijo un concejal.', 'Yo pienso lo contrario.'], ['«Aquí hice mis tareas», cuenta una exalumna.', 'Por eso hay que cuidarla.']] }, [
          ['Aquí cita al concejal para discutirle.', { luz: [0, 1], nota: { 0: 'para discutirle' } }],
          ['Cuidado: la idea de que sobran no es del autor.', { luz: [0], sello: { 0: 'del concejal' } }],
          ['Aquí cita a la exalumna para apoyarse.', { luz: [2, 3], nota: { 1: 'para apoyarse' } }],
          ['La cita da un caso que sostiene lo que el autor pide.', { luz: [3] }],
          ['Pregunta siempre: ¿el autor está de acuerdo con quien cita?', {}],
        ], 'Citar no es estar de acuerdo: mira si el autor se apoya en la cita o la discute.'),
        xpHaz('hoja', '«Un vecino dijo: “El parque es peligroso”. Pero desde que hay luces, juegan ahí cien niños». ¿Para qué se cita al vecino?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Para apoyar que el parque es peligroso.'], ['Para presentar una idea que el autor discute.'], ['Para contar quién cuida el parque.']], pista: 'Mira qué viene después de «pero».' }, 'El «pero» muestra que el autor no está de acuerdo con el vecino.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Según el autor…» en un texto con varias voces. La trampa es darle al autor la idea de otro.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Para algunos padres, el celular en el colegio distrae. La rectora, en cambio, dice que bien usado ayuda a investigar. Yo creo que lo importante es enseñar a usarlo.'], ['el celular distrae'], ['el celular ayuda a investigar'], ['hay que enseñar a usar el celular'], ['hay que prohibir el celular']] }, [
        ['La pregunta: según el autor, ¿qué es lo importante?', { luz: [0] }],
        ['A es la idea de algunos padres, no del autor.', { luz: [1], nota: { 1: 'de los padres' } }],
        ['B es de la rectora: «dice que» se la da a ella.', { luz: [2], nota: { 2: 'de la rectora' } }],
        ['D no la dice nadie en el texto.', { luz: [4], nota: { 4: 'no está' } }],
        ['«Yo creo» marca la voz del autor: es la C.', { luz: [3], nota: { 3: 'del autor' } }],
      ], 'Antes de responder «según el autor», busca la marca de su voz: yo creo, pienso, considero.'),
      xpHaz('hoja', '«El entrenador asegura que el equipo está listo. Los hinchas dudan. Yo pienso que falta un buen arquero». Según el autor, ¿qué pasa?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El equipo está listo.'], ['Nadie confía en el equipo.'], ['Al equipo le falta un buen arquero.'], ['El equipo va a perder la final.']], pista: 'Esa idea es de otra voz o no la dice nadie. Busca la marca «yo pienso».' }, '«Yo pienso» es la voz del autor: falta un arquero.')],
    cierre: 'Separa las voces, pregunta para qué se cita a cada una y dale al autor solo lo que él dice.',
  });
}
;
//#archivo js/explora-icf-lc-3.js
// Preicfes · Lectura Crítica, mundo 3 «Tesis y Argumentos» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-argumento-1', [
  ['Tema y tesis',
    xpMira('hoja', 'Empecemos por la idea: el **tema** es de qué se habla; la **tesis**, lo que se quiere que aceptes.', { letras: ['A', 'B', 'C', 'D'], paras: [['Los perros en los parques'], ['Hay doce perros en el parque.'], ['Los perros deberían ir con correa.'], ['¿Van con correa?']] }, [
      ['Esto es un tema: no afirma nada.', { luz: [0], nota: { 0: 'tema' } }],
      ['Esto es un dato: se cuenta.', { luz: [1], nota: { 1: 'dato' } }],
      ['Esto se puede discutir: es la tesis.', { luz: [2], nota: { 2: 'tesis' } }],
      ['Y esto pregunta, no defiende.', { luz: [3], nota: { 3: 'pregunta' } }],
      ['La prueba: ¿alguien podría decir que no está de acuerdo?', { luz: [2] }],
    ], 'Tesis: una afirmación que se defiende y se puede discutir.'),
    xpHaz('hoja', 'Subraya la **tesis**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Las tareas de vacaciones'], ['Duran tres semanas.'], ['¿Quién las revisa?'], ['Las tareas de vacaciones no enseñan.']], pista: 'Esa no se puede discutir: es un tema, un dato o una pregunta.' }, 'Con esa alguien podría no estar de acuerdo.')],
  ['Razones y adornos',
    xpMira('hoja', 'Segunda idea: una **razón** responde «¿por qué?».', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Hay que cerrar esa calle los domingos.'], ['Los niños no tienen dónde jugar.'], ['Es la calle novena.'], ['En otro barrio bajaron los accidentes.']] }, [
      ['La tesis: cerrar la calle.', { luz: [0] }],
      ['¿Por qué? No hay dónde jugar.', { luz: [1], nota: { 1: 'razón' } }],
      ['El número de la calle no responde por qué.', { luz: [2], tacha: [2], nota: { 2: 'adorno' } }],
      ['¿Por qué? Porque funcionó en otra parte.', { luz: [3], nota: { 3: 'razón con prueba' } }],
      ['Une la razón y la tesis con «porque»: si suena, sirve.', {}],
    ], 'Prueba: tesis + porque + razón. Si no une, no es una razón.'),
    xpHaz('hoja', 'Tesis: «El colegio debe abrir la biblioteca el sábado». **Tacha** las dos que no son razones.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Tiene puertas azules.'], ['Muchos no tienen dónde estudiar.'], ['El sábado va después del viernes.'], ['En semana está llena.']], pista: 'Alguna de las tachadas sí responde por qué.' }, 'Las puertas y el calendario no responden por qué.')],
  ['El otro lado',
    xpMira('hoja', 'Tercera idea: un buen argumento trae **lo que dirían otros** y lo contesta.', { paras: [['Propongo huertas en los techos.'], ['Se dirá que pesan mucho.'], ['Es cierto en techos de zinc.'], ['Pero en placas de cemento resisten.']] }, [
      ['Primero, lo que se propone: la tesis.', { luz: [0], nota: { 0: 'se propone algo' } }],
      ['«Se dirá» trae la objeción.', { luz: [1], nota: { 1: 'contraargumento' } }],
      ['«Es cierto» le reconoce una parte.', { luz: [2], nota: { 2: 'concesión' } }],
      ['Y «pero» responde a la objeción.', { luz: [3], nota: { 3: 'respuesta' } }],
      ['Nombrar una objeción no es estar de acuerdo con ella.', { luz: [1] }],
    ], '«Se dirá» objeta, «es cierto» concede y «pero» responde.'),
    xpHaz('hoja', 'Pon al margen el papel de cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['respuesta', 'tesis', 'contraargumento'], meta: [1, 2, 0], paras: [['Conviene reducir el uniforme.'], ['Algunos dirán que así habrá burlas por la ropa.'], ['Sin embargo, donde se hizo no aumentaron.']], pista: 'Alguna no va ahí: busca «conviene», «dirán» y «sin embargo».' }, 'Se propone, se objeta y se responde.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El puente está viejo. Hay que cerrarlo: tiene grietas, aunque sea bonito». Subraya la **tesis**.', { modo: 'toca', meta: [1], paras: [['El puente está viejo.', 'Hay que cerrarlo:', 'tiene grietas,', 'aunque sea bonito.']], pista: 'Esa es un dato, una razón o una concesión.' }, '«Hay que» pide algo que otros pueden discutir.')],
], 'Tema no es tesis; la razón responde por qué; y la objeción se contesta.');

xpLec('icf-lc-argumento-2', [
  ['Más firme o más débil',
    xpMira('hoja', 'Empecemos por la idea: un dato nuevo **fortalece** o **debilita** si cambia lo que crees.', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Leer de noche ayuda a dormir.'], ['Quienes leyeron se durmieron antes.'], ['Quienes leyeron también apagaron el celular.'], ['Los libros eran de pasta dura.']] }, [
      ['Arriba está la tesis que se defiende.', { luz: [0] }],
      ['Se durmieron antes: la hace más creíble.', { luz: [1], nota: { 1: 'fortalece' } }],
      ['Apagaron el celular: quizá fue eso.', { luz: [2], nota: { 2: 'debilita' } }],
      ['La pasta no cambia nada.', { luz: [3], nota: { 3: 'no pesa' } }],
      ['Pregunta: con este dato, ¿creo más, menos o igual?', {}],
    ], 'Otra causa posible es una de las maneras más fuertes de debilitar.'),
    xpHaz('hoja', 'Tesis: «El nuevo semáforo redujo los choques». Subraya el dato que la **debilita**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hubo la mitad de choques.'], ['Ese mes cerraron la avenida por obras.'], ['El semáforo tiene tres luces.']], pista: 'Ese la apoya o no pesa. Busca otra causa posible.' }, 'Con la avenida cerrada habría menos choques de todos modos.')],
  ['De pocos a todos',
    xpMira('hoja', 'Segunda idea: de **pocos casos** no se concluye sobre **todos**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Tres vecinos míos madrugan y son alegres.'], ['Esos tres madrugan y son alegres.'], ['Todo el que madruga es alegre.'], ['Madrugar da alegría.']] }, [
      ['Esto es lo que se vio.', { luz: [0] }],
      ['Esta dice justo lo visto.', { luz: [1], nota: { 1: 'alcance justo' } }],
      ['Esta salta a todos.', { luz: [2], nota: { 2: 'generaliza' } }],
      ['Esta además inventa una causa.', { luz: [3], nota: { 3: 'inventa causa' } }],
      ['Cuidado con todos, siempre, nunca y porque.', {}],
    ], 'La conclusión no puede ser más grande que la prueba.'),
    xpHaz('hoja', 'En dos colegios visitados la huerta bajó la basura. **Tacha** las dos que dicen de más.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['La huerta baja la basura en todos los colegios.'], ['En esos dos, bajó la basura.'], ['Sin huerta, la basura siempre sube.']], pista: 'Alguna de las tachadas dice justo lo que se vio.' }, '«Todos» y «siempre» van más allá de dos colegios.')],
  ['Dato, ejemplo o imagen',
    xpMira('hoja', 'Tercera idea: no todo lo que **convence** prueba.', { paras: [['De 50 casas, 30 ahorraron agua.'], ['Mi tía ahorró agua.'], ['El agua es como la paciencia: se acaba.'], ['Un experto lo recomienda.']] }, [
      ['Un conteo prueba bastante.', { luz: [0], nota: { 0: 'dato' } }],
      ['Un caso muestra, pero es uno solo.', { luz: [1], nota: { 1: 'ejemplo' } }],
      ['Una comparación hace ver, no prueba.', { luz: [2], nota: { 2: 'imagen' } }],
      ['Una autoridad pesa si sabe de eso.', { luz: [3], nota: { 3: 'autoridad' } }],
      ['Un texto los mezcla; tú debes separarlos.', {}],
    ], 'Dato, ejemplo, imagen y autoridad no pesan lo mismo.'),
    xpHaz('hoja', 'Pon al margen con qué convence cada una.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['imagen', 'dato', 'ejemplo'], meta: [1, 2, 0], paras: [['Ocho de cada diez lo usan.'], ['En mi cuadra, don Luis lo usa.'], ['Es un paraguas para el alma.']], pista: 'Alguna no va ahí: ¿cuenta, muestra un caso o compara?' }, 'Contar, mostrar un caso y comparar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Tesis: «Los grupos pequeños aprenden más». Subraya el dato que la **fortalece**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Los salones son verdes.'], ['Un grupo grande sacó la mejor nota.'], ['Con los mismos profesores, los grupos pequeños subieron más.']], pista: 'Ese no pesa o va en contra.' }, 'Con todo lo demás igual, subieron más.')],
], 'Pesa cada dato, cuida el alcance y separa lo que prueba de lo que adorna.');
;
//#archivo js/explora-icf-lc-3-pasos.js
// Preicfes · Lectura Crítica, mundo 3 «Tesis y Argumentos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): argumento, tesis,
// premisa y peso de una razón definidos desde cero; luego la tesis que llega al final, lo que fortalece sin parecerlo y las trampas
// del examen (tema frente a tesis, lo que habla del tema pero no pesa). Textos breves propios.
{
  xpAmplia('icf-lc-argumento-1', {
    conecta: 'icf-lc-inferir-3',
    desde: [
      ['Desde cero: qué es argumentar',
        xpMira('hoja', 'Antes de las palabras difíciles: **argumentar** es dar razones para que otro acepte una idea. Lo haces cuando pides permiso para salir.', { paras: [['Ma, déjame ir al paseo.'], ['Ya hice las tareas.'], ['Va la profesora y volvemos a las cinco.']] }, [
          ['En la lección de hecho y opinión viste que una opinión se puede discutir.', {}],
          ['Argumentar es defenderla para convencer a alguien.', {}],
          ['Lo que se quiere lograr es la tesis: ir al paseo.', { luz: [0], nota: { 0: 'tesis' } }],
          ['Lo que se da para lograrlo son las razones.', { luz: [1, 2], nota: { 1: 'razón', 2: 'razón' } }],
          ['Tesis más razones forman un argumento.', { luz: [0, 1, 2] }],
          ['Si nadie pudiera estar en desacuerdo, no haría falta argumentar.', {}],
        ], 'Argumento: una tesis (lo que se quiere que aceptes) y las razones que la apoyan.'),
        xpHaz('hoja', 'Subraya la **tesis**: lo que se quiere que aceptes.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El parque necesita canecas.'], ['La gente bota la basura en el pasto.'], ['Los perros riegan las bolsas.']], pista: 'Esa es una razón: responde por qué. Busca lo que se pide.' }, 'Las otras dos responden por qué hacen falta las canecas.')],
    ],
    despues: [
      ['Más difícil: la tesis que llega al final',
        xpMira('hoja', 'Un paso más: las razones también se llaman **premisas**. Y la tesis no siempre va al comienzo: a veces llega de última.', { paras: [['Los buses pasan llenos a las seis.'], ['Muchos estudiantes llegan tarde a primera hora.'], ['A las seis y media pasa un bus vacío.'], ['Por eso, el colegio debería entrar media hora después.']] }, [
          ['Premisa: una afirmación que sirve de base a otra.', {}],
          ['Estas tres son premisas: dan datos.', { luz: [0, 1, 2], nota: { 0: 'premisa', 1: 'premisa', 2: 'premisa' } }],
          ['«Por eso» anuncia lo que se concluye de ellas.', { luz: [3] }],
          ['Esa es la tesis, aunque llegue de última.', { luz: [3], nota: { 3: 'tesis' } }],
          ['Busca lo que se pide; no te fíes del lugar.', {}],
        ], 'Premisa: la base. Tesis: lo que se concluye y se pide, esté donde esté.'),
        xpHaz('hoja', 'Subraya la **tesis** de este texto.', { modo: 'toca', meta: [2], paras: [['En la vereda no hay señal.', 'Los niños no pueden hacer tareas en línea.', 'La alcaldía debería poner una antena.', 'Ya lo hizo el pueblo vecino.']], pista: 'Esa es una premisa: da un dato. Busca la que pide algo que se puede discutir.' }, '«Debería» pide algo: esa es la tesis, aunque no esté al final.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál es la tesis del texto?». La trampa más común es una opción que dice **el tema**.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Las ciclorrutas se llenan de motos. Los ciclistas tienen que bajarse a la calle. La ciudad debe multar a las motos que las usen.'], ['las ciclorrutas de la ciudad'], ['las motos ocupan las ciclorrutas'], ['la ciudad debe multar a las motos que usan las ciclorrutas'], ['las motos deben desaparecer']] }, [
        ['La pregunta: ¿cuál es la tesis del texto?', { luz: [0] }],
        ['A es el tema: de qué se habla, sin afirmar nada.', { luz: [1], nota: { 1: 'tema' } }],
        ['B es una premisa: un dato que sostiene la tesis.', { luz: [2], nota: { 2: 'premisa' } }],
        ['D exagera: el texto no pide eso.', { luz: [4], nota: { 4: 'exagera' } }],
        ['C es lo que se pide y se puede discutir: la tesis.', { luz: [3], nota: { 3: 'tesis' } }],
      ], 'Tesis: lo que el autor defiende. No es el tema ni un dato de apoyo.'),
      xpHaz('hoja', '«En el pueblo no hay dónde reciclar. Las bolsas terminan en la quebrada. El municipio debe poner puntos de reciclaje». ¿Cuál es la tesis?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El reciclaje en el pueblo.'], ['Las bolsas terminan en la quebrada.'], ['El municipio debe poner puntos de reciclaje.'], ['Nadie en el pueblo recicla.']], pista: 'Esa es el tema, un dato o una exageración. Busca lo que se pide.' }, 'Lo que se pide al municipio es la tesis.')],
    cierre: 'La tesis es lo que se defiende; las premisas la sostienen; el tema solo dice de qué se habla.',
  });

  xpAmplia('icf-lc-argumento-2', {
    conecta: 'icf-lc-argumento-1',
    desde: [
      ['Desde cero: un argumento se puede pesar',
        xpMira('hoja', 'Antes de las palabras difíciles: un argumento es como una mesa. Las razones son las patas, y unas sostienen más que otras.', { letras: ['tesis', 'a', 'b'], paras: [['Esta tienda es la más barata del barrio.'], ['Comparé diez productos y aquí costaban menos.'], ['Me lo dijo el dueño.']] }, [
          ['En la lección de tesis y razones viste que la razón responde «por qué».', {}],
          ['Arriba está la tesis que se defiende.', { luz: [0] }],
          ['Comparar diez productos es una pata firme.', { luz: [1], nota: { 1: 'firme' } }],
          ['Que lo diga el dueño es una pata débil: a él le conviene.', { luz: [2], nota: { 2: 'débil' } }],
          ['Fortalecer es poner una pata más firme; debilitar, aflojar una.', {}],
        ], 'Una razón pesa más si se puede comprobar y si quien la da no gana nada.'),
        xpHaz('hoja', 'Tesis: «La nueva cancha sintética atrae más gente». Subraya la razón más **firme**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El entrenador dice que se ve bonita.'], ['Antes iban 40 personas al mes; ahora van 120.'], ['La cancha es verde.']], pista: 'Esa no se puede comprobar o no responde por qué. Busca algo que se cuente.' }, 'Contar a la gente antes y después es una pata firme.')],
    ],
    despues: [
      ['Más difícil: descartar la otra causa',
        xpMira('hoja', 'Un paso más: también **fortalece** descartar otra causa. Si quitas la duda, la tesis queda más firme.', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Las clases de música subieron las notas de matemáticas.'], ['Los de música también tenían más horas de tutoría.'], ['Los dos grupos tenían las mismas tutorías.'], ['La profesora de música es nueva.']] }, [
          ['Arriba está la tesis.', { luz: [0] }],
          ['La a trae otra causa posible: debilita.', { luz: [1], nota: { 1: 'debilita' } }],
          ['La b quita esa duda: los grupos eran iguales en tutorías.', { luz: [2], nota: { 2: 'fortalece' } }],
          ['Sin otra diferencia, la música queda como explicación.', { luz: [0, 2] }],
          ['La c no cambia nada: no pesa.', { luz: [3], nota: { 3: 'no pesa' } }],
        ], 'Debilita lo que trae otra causa; fortalece lo que la descarta.'),
        xpHaz('hoja', 'Tesis: «El nuevo horario de la ruta bajó las llegadas tarde». Subraya el dato que la **fortalece**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ese mes abrieron un puente que acorta el camino.'], ['En ese tiempo no cambió nada más en el colegio ni en las vías.'], ['La ruta es amarilla.']], pista: 'Ese dato trae otra causa o no pesa. Busca el que descarta otras explicaciones.' }, 'Si nada más cambió, el horario queda como explicación.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál afirmación **debilita** el argumento?». La trampa es la opción que habla del tema pero no pesa.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Desde que el barrio tiene cámaras, bajaron los robos. Las cámaras evitan el delito.'], ['Las cámaras son costosas.'], ['Ese mismo año llegó una patrulla fija al barrio.'], ['Los vecinos están contentos con las cámaras.'], ['Las cámaras nunca fallan.']] }, [
        ['La pregunta: ¿qué debilita la idea de que las cámaras evitan robos?', { luz: [0] }],
        ['A habla de las cámaras, pero el precio no cambia la causa.', { luz: [1], nota: { 1: 'no pesa' } }],
        ['C habla de gusto, no de robos: tampoco pesa.', { luz: [3], nota: { 3: 'no pesa' } }],
        ['D más bien apoya, y además es un absoluto.', { luz: [4], nota: { 4: 'apoya' } }],
        ['B trae otra causa posible: la patrulla. Esa debilita.', { luz: [2], nota: { 2: 'debilita' } }],
      ], 'Para debilitar una causa, busca otra explicación del mismo resultado.'),
      xpHaz('hoja', '«Los que desayunan bien sacan mejores notas. Desayunar mejora el estudio». ¿Qué debilita el argumento?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El desayuno tiene frutas.'], ['Los que desayunan bien también duermen más horas.'], ['Muchos colegios dan desayuno.'], ['Todos los que desayunan ganan el año.']], pista: 'Esa opción habla del desayuno, pero no cambia la causa. Busca otra explicación de las notas.' }, 'Dormir más es otra causa posible de las buenas notas.')],
    cierre: 'Pesa cada razón: lo comprobable sostiene, otra causa debilita y descartarla fortalece.',
  });
}
;
//#archivo js/explora-icf-lc-4.js
// Preicfes · Lectura Crítica, mundo 4 «Textos Literarios» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-literario-1', [
  ['¿Quién cuenta?',
    xpMira('hoja', 'Empecemos por la idea: el **narrador** es la voz que cuenta, no quien firma el libro.', { letras: ['A', 'B', 'C'], paras: [['Yo vi caer el árbol y corrí.'], ['Él vio caer el árbol y corrió.'], ['Ella temía, aunque nadie lo supo nunca.']] }, [
      ['«Yo vi»: quien cuenta está dentro de la historia.', { luz: [0], nota: { 0: 'primera persona' } }],
      ['«Él vio»: lo cuenta alguien desde afuera.', { luz: [1], nota: { 1: 'tercera persona' } }],
      ['Si sabe lo que nadie supo, lo sabe todo.', { luz: [2], nota: { 2: 'sabe todo' } }],
      ['Un narrador niño puede tener un autor de ochenta años.', {}],
      ['Por eso no digas «el autor» cuando habla el narrador.', {}],
    ], 'Yo: dentro. Él o ella: desde afuera. El autor inventa esa voz.'),
    xpHaz('hoja', 'Subraya la que cuenta alguien **de adentro** de la historia.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Marta abrió la carta y lloró.'], ['El viejo pensaba en el mar.'], ['Mi hermana abrió la carta y no quiso leérmela.']], pista: 'Busca «mi», «me» o «yo».' }, '«Mi hermana» y «leérmela»: quien cuenta es un personaje.')],
  ['Por lo que hacen',
    xpMira('hoja', 'Segunda idea: un personaje se conoce por **sus actos**, más que por lo que le dicen.', { paras: [['Todos decían que Elías era tacaño.'], ['Cada mes dejaba pan en la puerta de la viuda.'], ['Golpeaba y se iba antes de que abriera.']] }, [
      ['Esto es lo que otros dicen de él.', { luz: [0], nota: { 0: 'lo que dicen' } }],
      ['Esto es lo que hace de verdad.', { luz: [1], nota: { 1: 'lo que hace' } }],
      ['Y lo hace sin que lo vean: no busca aplausos.', { luz: [2], nota: { 2: 'sin ser visto' } }],
      ['Conclusión: es generoso, aunque digan otra cosa.', { luz: [1, 2] }],
      ['El texto nunca usó esa palabra: la dedujiste.', {}],
    ], 'Mira lo que hace y di qué muestra: eso se deduce.'),
    xpHaz('hoja', '«Revisó tres veces la cerradura, se acostó y volvió a levantarse». Subraya lo que muestra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tiene mucho sueño.'], ['Está intranquilo.'], ['Es cerrajero.']], pista: '¿Por qué alguien revisa tantas veces lo mismo?' }, 'Revisar y levantarse otra vez muestran inquietud.')],
  ['Lo que cambia',
    xpMira('hoja', 'Tercera idea: un cuento vive de **un cambio**.', { paras: [['Iris le temía al perro de la esquina.'], ['Una noche de lluvia lo oyó llorar.'], ['Salió con una toalla.'], ['Hoy duerme a los pies de su cama.']] }, [
      ['Al comienzo hay una situación: le teme.', { luz: [0], nota: { 0: 'comienzo' } }],
      ['Algo la rompe: lo oye llorar.', { luz: [1], nota: { 1: 'conflicto' } }],
      ['El personaje decide y actúa.', { luz: [2], nota: { 2: 'decisión' } }],
      ['Al final, algo ya no es igual.', { luz: [3], nota: { 3: 'final' } }],
      ['Compara el principio con el final y tendrás el tema.', { luz: [0, 3] }],
    ], 'Comienzo, conflicto, decisión y final: el tema está en el cambio.'),
    xpHaz('hoja', 'Pon al margen qué es cada parte.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['final', 'comienzo', 'conflicto'], meta: [1, 2, 0], paras: [['Joel nunca cantaba en público.'], ['Un día enfermó el solista y nadie más sabía la letra.'], ['Ahora le piden otra.']], pista: 'Alguna no va ahí: busca «nunca», «un día» y «ahora».' }, '«Nunca» abre, «un día» rompe y «ahora» cierra.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Mi abuelo no sabía leer. Cada noche abría el periódico, pasaba las hojas despacio y me decía: “Hoy no hay nada”». Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Al abuelo le aburrían las noticias.'], ['Al abuelo le daba pena no saber leer.'], ['El periódico venía en blanco.']], pista: 'Junta que no sabía leer con lo que hacía cada noche.' }, 'Finge leer ante su nieto: le daba pena no saber.')],
], 'Di quién cuenta, mira lo que hacen y compara el comienzo con el final.');

xpLec('icf-lc-literario-2', [
  ['Como y es',
    xpMira('hoja', 'Empecemos por la idea: una **imagen** dice una cosa con otra.', { paras: [['Sus manos eran ásperas.'], ['Sus manos eran como corteza.'], ['Sus manos, dos raíces viejas.']] }, [
      ['Esto es literal: describe tal cual.', { luz: [0], nota: { 0: 'literal' } }],
      ['Con «como» se comparan dos cosas.', { luz: [1], nota: { 1: 'símil' } }],
      ['Sin «como», una cosa pasa a ser la otra.', { luz: [2], nota: { 2: 'metáfora' } }],
      ['Las tres hablan de manos gastadas por el trabajo.', { luz: [0, 1, 2] }],
      ['Pregunta siempre en qué se parecen las dos cosas.', {}],
    ], 'Símil: con «como». Metáfora: una cosa es la otra.'),
    xpHaz('hoja', 'Subraya la **metáfora**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La noche es un pozo.'], ['La noche es como un pozo.'], ['La noche es oscura.']], pista: 'Una compara con «como» y otra es literal.' }, 'Dice que la noche **es** un pozo, sin «como».')],
  ['Dar vida y exagerar',
    xpMira('hoja', 'Segunda idea: se puede **dar vida** a las cosas o **exagerar** para que se sienta.', { paras: [['La puerta se quejó al abrir.'], ['Esperé mil años en esa fila.'], ['Qué puntual: llegaste dos horas tarde.']] }, [
      ['Una puerta no se queja: le dieron rasgos de persona.', { luz: [0], nota: { 0: 'personificación' } }],
      ['Nadie espera mil años: es una exageración.', { luz: [1], nota: { 1: 'hipérbole' } }],
      ['Y aquí se dice lo contrario de lo que se piensa.', { luz: [2], nota: { 2: 'ironía' } }],
      ['Ninguna quiere engañar: quieren que sientas algo.', {}],
      ['Traduce: ¿qué pasó de verdad?', {}],
    ], 'Dar vida, exagerar o decir lo contrario: traduce a lo que pasó.'),
    xpHaz('hoja', 'Pon al margen la figura de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['ironía', 'personificación', 'hipérbole'], meta: [1, 2, 0], paras: [['El viento leía los periódicos de la plaza.'], ['Tengo un millón de tareas.'], ['¡Qué silencio!, dijo en medio del ruido.']], pista: 'Alguna no va ahí: ¿da vida, exagera o dice lo contrario?' }, 'El viento lee, un millón exagera y el silencio es ironía.')],
  ['Objetos que cargan algo',
    xpMira('hoja', 'Tercera idea: un **símbolo** es un objeto que carga con algo más.', { paras: [['En la mesa siempre había un plato de más.'], ['Nadie lo usaba, nadie lo quitaba.'], ['El día que llegó la carta, mamá lo guardó.']] }, [
      ['Un plato de más no es solo loza.', { luz: [0], nota: { 0: 'objeto' } }],
      ['Que nadie lo quite muestra que alguien falta.', { luz: [1], nota: { 1: 'espera' } }],
      ['Guardarlo es dejar de esperar.', { luz: [2], nota: { 2: 'cambio' } }],
      ['El plato es la espera de esa familia.', { luz: [0, 2] }],
      ['Un símbolo se nota porque vuelve y porque algo le pasa.', {}],
    ], 'Símbolo: un objeto que vuelve y cambia con los personajes.'),
    xpHaz('hoja', 'Al comienzo la ventana está clausurada; al final ella la abre y entra el sol. Subraya lo que representa abrirla.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Que hace calor.'], ['Que la ventana es nueva.'], ['Que vuelve a vivir hacia afuera.']], pista: '¿Qué cambió en ella, además de la ventana?' }, 'Pasa de encerrada a abierta: la ventana es ella.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El reloj de la sala se murió el mismo día que el abuelo, y nadie quiso darle cuerda». Subraya lo que sugiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El reloj era de mala calidad.'], ['La familia detuvo su vida por la pérdida.'], ['Nadie sabía darle cuerda.']], pista: 'Mira qué personifica y qué significa no querer darle cuerda.' }, 'El reloj detenido representa a la familia en duelo.')],
], 'Reconoce la figura, tradúcela y pregunta qué carga el objeto.');

xpLec('icf-lc-literario-3', [
  ['La voz del poema',
    xpMira('hoja', 'Empecemos por la idea: en un poema habla **una voz**, que no es el poeta.', { paras: [['Soy la silla del patio,'], ['guardo el peso de los que se fueron.'], ['Nadie me pregunta por mis piernas.']] }, [
      ['¿Quién habla? Una silla, no una persona.', { luz: [0], nota: { 0: 'la voz' } }],
      ['Nos cuenta lo que siente: guarda ausencias.', { luz: [1], nota: { 1: 'lo que siente' } }],
      ['Y se queja con un poco de humor.', { luz: [2], nota: { 2: 'el tono' } }],
      ['El poeta la inventó para decir algo suyo.', {}],
      ['Pregunta primero quién habla y a quién.', {}],
    ], 'La voz poética habla; el poeta la inventa.'),
    xpHaz('hoja', '«Río, llévame la pena / que no la quiero contar». Subraya a quién le habla la voz.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Al río'], ['A la pena'], ['A los lectores']], pista: '¿A quién nombra antes de pedir algo?' }, 'Nombra al río y le pide que se lleve la pena.')],
  ['Repetir y sonar',
    xpMira('hoja', 'Segunda idea: en un poema se **repite** para que algo pese.', { paras: [['Vuelvo a la casa,'], ['vuelvo a la puerta,'], ['vuelvo a tu nombre.'], ['Y no estás.']] }, [
      ['«Vuelvo» empieza tres versos: es una anáfora.', { luz: [0, 1, 2], nota: { 0: 'anáfora' } }],
      ['Cada vuelta lo acerca más a alguien.', { luz: [2] }],
      ['El cuarto verso rompe la repetición.', { luz: [3], nota: { 3: 'se rompe' } }],
      ['Ahí está el golpe: la persona no está.', { luz: [3] }],
      ['Donde se rompe el ritmo suele estar lo importante.', {}],
    ], 'La repetición pesa; donde se rompe, está el golpe.'),
    xpHaz('hoja', 'Subraya el verso que **rompe** la repetición.', { modo: 'toca', letras: ['1', '2', '3', '4'], meta: [3], paras: [['Nadie apagó la luz,'], ['nadie cerró la puerta,'], ['nadie lloró en la sala.'], ['Solo el perro lo supo.']], pista: 'Tres versos empiezan igual.' }, '«Solo el perro» rompe la serie de «nadie».')],
  ['Tema y tono',
    xpMira('hoja', 'Tercera idea: el **tema** es de qué habla en el fondo; el **tono**, con qué sentimiento.', { paras: [['Cosía mi abuela botones,'], ['cosía la tarde al mantel,'], ['y una noche, sin hilo,'], ['se nos descosió.']] }, [
      ['En la superficie, una abuela que cose.', { luz: [0], nota: { 0: 'superficie' } }],
      ['Coser la tarde: unía a la familia.', { luz: [1] }],
      ['Sin hilo y descosida: murió.', { luz: [2, 3], nota: { 3: 'lo que pasó' } }],
      ['Tema: la pérdida de quien une a una familia.', { luz: [1, 3] }],
      ['Tono: tierno y triste, sin gritar.', {}],
    ], 'Superficie, fondo y sentimiento: tema y tono.'),
    xpHaz('hoja', '«Mi escuela tiene goteras, / tiene un balde por pupitre, / y aun así me sé de memoria / el color de su campana». Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Furioso'], ['Cariñoso, a pesar de todo'], ['Indiferente']], pista: 'Mira qué viene después de «aun así».' }, '«Aun así» cambia la queja por cariño.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El mar no tiene memoria, / por eso canta. / Yo, que sí tengo, / lo escucho». Subraya lo que sugiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El mar olvida a los pescadores.'], ['La voz sabe cantar mejor.'], ['Recordar le impide a la voz estar alegre.']], pista: 'Compara por qué canta uno y por qué el otro solo escucha.' }, 'Quien recuerda no canta: escucha. La memoria pesa.')],
], 'Quién habla, qué se repite, de qué trata y con qué sentimiento.');
;
//#archivo js/explora-icf-lc-4-pasos.js
// Preicfes · Lectura Crítica, mundo 4 «Textos Literarios», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): texto literario,
// narrador, personaje, sentido figurado, verso, estrofa y voz poética definidos desde cero; luego el narrador que sabe poco, la
// figura que cambia con el contexto, el tono que choca con las palabras y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-literario-1', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: qué es un texto literario',
        xpMira('hoja', 'Antes de las palabras difíciles: un **texto literario** inventa un mundo con palabras: un cuento, una novela, un poema.', { paras: [['Una noticia: «El martes llovió en Pasto».'], ['Un cuento: «Esa tarde la lluvia llegó a Pasto buscando a alguien».']] }, [
          ['En la lección de voces viste que no siempre habla quien escribe.', {}],
          ['La noticia informa un hecho real.', { luz: [0], nota: { 0: 'informa' } }],
          ['El cuento inventa: la lluvia busca a alguien.', { luz: [1], nota: { 1: 'inventa' } }],
          ['En un cuento, la voz que cuenta se llama narrador.', { luz: [1] }],
          ['Los seres a quienes les pasa la historia son los personajes.', {}],
          ['Y lo que les pasa, en orden, es la trama.', {}],
        ], 'Literatura: un mundo inventado. Narrador: quien cuenta. Personajes: a quienes les pasa.'),
        xpHaz('hoja', 'Pon al margen qué es cada parte del cuento.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['personaje', 'narrador', 'trama'], meta: [1, 0, 2], paras: [['«Yo lo vi todo desde la ventana».'], ['Don Tulio, el zapatero del barrio.'], ['Perdió su martillo, lo buscó y lo encontró.']], pista: 'Alguno no va ahí: ¿quién cuenta, a quién le pasa y qué pasa?' }, 'El «yo» cuenta, don Tulio vive la historia y lo que pasa es la trama.')],
    ],
    despues: [
      ['Más difícil: el narrador que sabe poco',
        xpMira('hoja', 'Un paso más: un narrador puede **equivocarse** o saber poco. Lo que él cree no siempre es lo que pasó.', { paras: [['Yo tenía seis años y estaba seguro:'], ['papá se iba cada lunes porque le gustaba el bus.'], ['Volvía cansado, con olor a cemento y las manos rotas.']] }, [
          ['Narra un niño de seis años.', { luz: [0], nota: { 0: 'narrador niño' } }],
          ['Él cree que el papá viaja por gusto.', { luz: [1], nota: { 1: 'lo que cree' } }],
          ['Pero las pistas dicen otra cosa: cemento y manos rotas.', { luz: [2], nota: { 2: 'las pistas' } }],
          ['El lector entiende más que el narrador: el papá trabaja duro.', { luz: [1, 2] }],
          ['No confundas lo que cree el narrador con lo que muestra el texto.', {}],
        ], 'Si el narrador sabe poco, las pistas dicen más que sus palabras.'),
        xpHaz('hoja', '«Mi hermana dice que ya no le gusta bailar. Cada noche, con la puerta cerrada, se oye música y el piso cruje». Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Odia la música.'], ['Sigue bailando a escondidas.'], ['El piso está dañado.']], pista: 'Junta lo que dice la hermana con lo que se oye cada noche.' }, 'Lo que hace contradice lo que dice: sigue bailando.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Del personaje se puede afirmar que…». La buena sale de **lo que hace**, no de lo que dicen de él.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Todos llamaban a Rubiela «la brava». Pero cuando el perro del vecino se enfermó, ella pasó la noche cuidándolo y nunca lo contó.'], ['Es brava, como dicen todos.'], ['Es cariñosa, aunque no lo muestre.'], ['Es veterinaria.'], ['Odia a los vecinos.']] }, [
        ['La pregunta: ¿qué se puede afirmar de Rubiela?', { luz: [0] }],
        ['A repite lo que dicen otros, no lo que ella hace.', { luz: [1], nota: { 1: 'lo que dicen' } }],
        ['C inventa un oficio que el texto no menciona.', { luz: [3], nota: { 3: 'no está' } }],
        ['D contradice lo que hizo por el perro del vecino.', { luz: [4], nota: { 4: 'al revés' } }],
        ['B sale de sus actos: cuida y no lo cuenta.', { luz: [2], nota: { 2: 'se deduce' } }],
      ], 'El personaje se conoce por sus actos; las opiniones de otros pueden ser la trampa.'),
      xpHaz('hoja', '«Mi abuela guardaba las cartas del abuelo en una caja. Nunca la abría, pero la limpiaba cada día». Subraya lo que se deduce de la abuela.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Tenía muchas cajas.'], ['Las cartas no le importaban.'], ['Cuidaba un recuerdo valioso.'], ['El abuelo vivía con ella.']], pista: 'Junta las dos acciones: no abrirla y limpiarla cada día.' }, 'Limpiar la caja cada día muestra que el recuerdo le importa.')],
    cierre: 'Distingue autor y narrador, mira lo que hacen los personajes y compara el comienzo con el final.',
  });

  xpAmplia('icf-lc-literario-2', {
    conecta: 'icf-lc-literario-1',
    desde: [
      ['Desde cero: literal y figurado',
        xpMira('hoja', 'Antes de las palabras difíciles: el **sentido literal** es lo que dicen las palabras tal cual; el **figurado**, lo que quieren decir.', { paras: [['Me muero de hambre.'], ['Ese examen fue un hueso.'], ['Mi mamá tiene un corazón de oro.']] }, [
          ['En la lección del narrador viste que las pistas dicen más que las palabras.', {}],
          ['Nadie se muere por almorzar tarde: es una manera de hablar.', { luz: [0], nota: { 0: 'mucha hambre' } }],
          ['Un examen no es un hueso: se dice que fue difícil.', { luz: [1], nota: { 1: 'difícil' } }],
          ['Un corazón de oro no brilla: habla de bondad.', { luz: [2], nota: { 2: 'bondad' } }],
          ['Las usas a diario: se llaman figuras.', {}],
          ['Leer una figura es traducirla a lo que de verdad pasa.', {}],
        ], 'Literal: lo que dicen las palabras. Figurado: lo que quieren decir. Las figuras se traducen.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['está muy cansado', 'es muy pequeño', 'está muy bravo'], meta: [1, 2, 0], paras: [['Ese apartamento es una caja de fósforos.'], ['Juan echa humo por las orejas.'], ['Llegué muerto del trabajo.']], pista: 'Alguno no va ahí: traduce cada frase a lo que pasa de verdad.' }, 'Una caja diminuta, humo de rabia y un cansancio enorme.')],
    ],
    despues: [
      ['Más difícil: la figura cambia con el contexto',
        xpMira('hoja', 'Un paso más: una figura no tiene un sentido fijo. El **contexto** de la historia decide qué quiere decir.', { paras: [['Cuando el hijo se fue, la casa quedó en invierno.'], ['Cuando nació la niña, se acabó el invierno de la casa.'], ['En Bogotá el invierno trae aguaceros.']] }, [
          ['Aquí «invierno» no habla del clima: habla de tristeza.', { luz: [0], nota: { 0: 'tristeza' } }],
          ['Aquí la misma imagen se cierra: volvió la alegría.', { luz: [1], nota: { 1: 'fin de la tristeza' } }],
          ['Y aquí «invierno» es literal: la temporada de lluvias.', { luz: [2], nota: { 2: 'literal' } }],
          ['La palabra es la misma; el contexto cambia el sentido.', { luz: [0, 2] }],
          ['Pregunta qué pasó en la historia cuando aparece la figura.', {}],
        ], 'El sentido de una figura sale de lo que pasa en la historia, no del diccionario.'),
        xpHaz('hoja', '«Después de la pelea, entre los dos hermanos se levantó un muro». Subraya lo que significa el muro.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Construyeron una pared en la casa.'], ['Dejaron de hablarse.'], ['Se volvieron más fuertes.']], pista: 'Esa lectura es literal o no sale de la pelea. ¿Qué pasa entre dos personas después de pelear?' }, 'El muro es la distancia que dejó la pelea.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «La expresión X tiene el mismo sentido que…». Hay que traducir la figura sin quedarse en sus palabras.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Desde que cerró la fábrica, el pueblo es un reloj parado».'], ['el pueblo tiene un reloj dañado'], ['en el pueblo la vida se detuvo'], ['el pueblo llega tarde a todo'], ['el pueblo desapareció']] }, [
        ['La pregunta: ¿qué quiere decir «un reloj parado»?', { luz: [0] }],
        ['A lo toma literal: la trampa de las mismas palabras.', { luz: [1], nota: { 1: 'literal' } }],
        ['C usa la idea de tiempo, pero cambia el sentido.', { luz: [3], nota: { 3: 'otro sentido' } }],
        ['D exagera: el pueblo sigue ahí, solo quieto.', { luz: [4], nota: { 4: 'exagera' } }],
        ['B traduce la figura: sin la fábrica, nada se mueve.', { luz: [2], nota: { 2: 'mismo sentido' } }],
      ], 'Traduce la figura a lo que pasó en la historia y busca la opción que lo diga.'),
      xpHaz('hoja', '«Cuando le dieron la noticia, a Marina se le vino el mundo encima». ¿Qué expresión tiene el mismo sentido?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Marina se cayó.'], ['Marina sintió un dolor enorme.'], ['Hubo un temblor.'], ['Marina se puso contenta.']], pista: 'Esa opción toma la frase al pie de la letra o le cambia el sentimiento.' }, 'Que el mundo se le venga encima es sentir un golpe enorme.')],
    cierre: 'Traduce cada figura a lo que pasa en la historia: el contexto decide su sentido.',
  });

  xpAmplia('icf-lc-literario-3', {
    conecta: 'icf-lc-literario-2',
    desde: [
      ['Desde cero: verso, estrofa y voz poética',
        xpMira('hoja', 'Antes de las palabras difíciles: un **poema** se escribe en renglones cortos, los **versos**. Un grupo de versos es una **estrofa**.', { paras: [['La lluvia toca el techo,', 'cuenta los días que faltan.'], ['Yo, desde la cama,', 'le contesto con mi calma.']] }, [
          ['En la lección de figuras viste que una imagen dice una cosa con otra.', {}],
          ['Cada renglón corto es un verso.', { luz: [0], nota: { 0: 'verso' } }],
          ['Los versos juntos forman una estrofa.', { luz: [0, 1], nota: { 0: 'estrofa 1' } }],
          ['Quien habla en el poema es la voz poética: aquí, un «yo».', { luz: [2], nota: { 1: 'voz poética' } }],
          ['La voz no es el poeta: es alguien que él inventa.', {}],
        ], 'Verso: un renglón. Estrofa: un grupo de versos. Voz poética: quien habla en el poema.'),
        xpHaz('hoja', '«Soy el bus de la última ruta, / llevo cansancio y canciones». Subraya quién es la **voz poética**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El poeta'], ['Un bus'], ['Los pasajeros']], pista: 'Busca quién dice «soy».' }, 'Habla un bus: el poeta le prestó la voz.')],
    ],
    despues: [
      ['Más difícil: el tono que choca con las palabras',
        xpMira('hoja', 'Un paso más: un poema puede hablar de algo alegre con un **tono** triste. En ese choque está el sentido.', { paras: [['Qué bonita la fiesta,'], ['todos bailan en la sala;'], ['yo cuido tu silla vacía'], ['por si vuelves a la casa.']] }, [
          ['Empieza alegre: una fiesta bonita.', { luz: [0, 1], nota: { 0: 'alegría' } }],
          ['El tercer verso cambia todo: una silla vacía.', { luz: [2], nota: { 2: 'ausencia' } }],
          ['La voz no baila: espera a alguien que no está.', { luz: [2, 3] }],
          ['El tono final es triste, aunque haya fiesta.', { luz: [3], nota: { 3: 'tono triste' } }],
          ['Tema: la ausencia en medio de la alegría de otros.', { luz: [0, 2] }],
        ], 'Cuando la alegría de afuera choca con la voz, el tono está en lo que siente la voz.'),
        xpHaz('hoja', '«Me regalaron un balcón frente al mar, / y yo, que no sé nadar, / lo miro de lejos, con miedo». Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Feliz'], ['Temeroso'], ['Burlón']], pista: 'Mira cómo dice la voz que mira el mar.' }, 'El regalo es bonito, pero la voz mira «con miedo».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el poema, la voz poética…» o «el tono del poema es…». Las trampas confunden la voz con el poeta.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Soy la quebrada del pueblo: / me tiraron llantas y botellas, / y aun así les doy agua cada mañana».'], ['El poeta vive junto a una quebrada.'], ['La quebrada reprocha el daño, pero sigue dando.'], ['La quebrada está feliz con su basura.'], ['El poema enseña a reciclar llantas.']] }, [
        ['La pregunta: ¿qué expresa la voz poética?', { luz: [0] }],
        ['A confunde la voz con el poeta: aquí habla la quebrada.', { luz: [1], nota: { 1: 'no es el poeta' } }],
        ['C ignora el reproche: nadie está feliz con llantas encima.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D convierte el poema en una lección que no da.', { luz: [4], nota: { 4: 'no está' } }],
        ['B junta la queja y el «aun así»: esa es.', { luz: [2], nota: { 2: 'sí' } }],
      ], 'Pregunta quién habla, de qué se queja y qué cambia después de palabras como «aun así».'),
      xpHaz('hoja', '«Me fui del campo a la ciudad grande; / tengo luz, tengo ruido, tengo prisa, / y cada noche sueño con gallinas». ¿Qué expresa la voz?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Odia el campo.'], ['Extraña la vida del campo.'], ['Le encanta la prisa.'], ['El poeta cría gallinas.']], pista: 'Mira con qué sueña cada noche y qué viene después de tanto «tengo».' }, 'Tiene de todo, pero sueña con el campo: lo extraña.')],
    cierre: 'En un poema, pregunta quién habla, con qué tono y qué cambia cuando se rompe lo que se repite.',
  });
}
;
//#archivo js/explora-icf-lc-5.js
// Preicfes · Lectura Crítica, mundo 5 «Textos Filosóficos» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-filosofico-1', [
  ['Una pregunta distinta',
    xpMira('hoja', 'Empecemos por la idea: una pregunta **filosófica** no se cierra con más datos.', { letras: ['A', 'B', 'C', 'D'], paras: [['¿Cuánto mide esta mesa?'], ['¿Qué hace que algo sea una mesa?'], ['¿Quién ganó el partido?'], ['¿Qué es ganar justamente?']] }, [
      ['Esta se contesta con un metro.', { luz: [0], nota: { 0: 'con datos' } }],
      ['Esta no: hay que pensar qué entendemos por mesa.', { luz: [1], nota: { 1: 'filosófica' } }],
      ['Esta se contesta mirando el marcador.', { luz: [2], nota: { 2: 'con datos' } }],
      ['Esta pregunta qué significa una idea.', { luz: [3], nota: { 3: 'filosófica' } }],
      ['La prueba: ¿un dato nuevo cerraría la discusión?', { luz: [1, 3] }],
    ], 'Si un dato la cierra, no es filosófica.'),
    xpHaz('hoja', 'Subraya la pregunta **filosófica**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['¿Cuántos años vive un perro?'], ['¿Dónde se inventó el ajedrez?'], ['¿Tienen derechos los animales?']], pista: 'Busca la que no se cierra averiguando un dato.' }, 'Hay que pensar qué es un derecho y quién lo tiene.')],
  ['Probar y objetar',
    xpMira('hoja', 'Segunda idea: el filósofo **prueba** una respuesta y le **busca problemas**.', { paras: [['¿Qué es un amigo?'], ['Alguien que siempre está de acuerdo conmigo.'], ['Pero entonces un adulador sería el mejor amigo.'], ['Un amigo es quien quiere mi bien, aunque me contradiga.']] }, [
      ['Primero, se hace la pregunta.', { luz: [0], nota: { 0: 'pregunta' } }],
      ['Después, una respuesta que suena bien.', { luz: [1], nota: { 1: 'se prueba' } }],
      ['Y un caso que la pone en problemas.', { luz: [2], nota: { 2: 'objeción' } }],
      ['Por eso la cambia por una mejor.', { luz: [3], tacha: [1], nota: { 3: 'nueva respuesta' } }],
      ['Lo que se descarta no es lo que el autor defiende.', { luz: [1], tacha: [1] }],
    ], 'Pregunta, intento, objeción y nueva respuesta.'),
    xpHaz('hoja', 'Pon al margen el papel de cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['objeción', 'lo que defiende', 'se prueba'], meta: [2, 0, 1], paras: [['Ser valiente sería no sentir miedo.'], ['Pero quien no conoce el peligro no es valiente: es imprudente.'], ['Ser valiente es actuar bien a pesar del miedo.']], pista: 'Alguna no va ahí: busca «sería», «pero» y la que queda al final.' }, 'Se prueba, se objeta y se defiende otra.')],
  ['Imaginar para pensar',
    xpMira('hoja', 'Tercera idea: un **experimento mental** imagina un caso para probar una idea.', { paras: [['Idea: ser feliz es sentir placer.'], ['Supongamos una máquina que da placer para siempre.'], ['Habría que vivir conectado, sin amigos ni proyectos.'], ['¿Aceptarías? Si no, la felicidad es más que placer.']] }, [
      ['Esta es la idea que se quiere probar.', { luz: [0], nota: { 0: 'idea' } }],
      ['«Supongamos» abre un caso imaginado.', { luz: [1], nota: { 1: 'caso imaginado' } }],
      ['El caso se lleva hasta el final.', { luz: [2] }],
      ['Y se pregunta si aceptamos el resultado.', { luz: [3], nota: { 3: 'prueba' } }],
      ['No importa si la máquina existe: prueba la idea.', { luz: [1] }],
    ], '«Supongamos que…»: un caso para poner a prueba una idea.'),
    xpHaz('hoja', '«Supongamos que un anillo te hace invisible. ¿Seguirías siendo honesto?». Subraya para qué sirve el caso.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Para pensar si somos honestos solo porque nos ven.'], ['Para probar que hay anillos mágicos.'], ['Para contar un cuento de fantasía.']], pista: 'Pregunta qué idea se pone a prueba.' }, 'Prueba si la honestidad depende de que nos vean.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Dicen que toda ley es justa. Pero hubo leyes que permitían esclavos. Sostengo que la justicia es la medida de la ley». Subraya lo que **defiende** el autor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Que toda ley es justa.'], ['Que hubo esclavitud.'], ['Que las leyes se juzgan según la justicia.']], pista: 'Busca lo que viene después de «sostengo».' }, 'La primera se descarta, la segunda es el ejemplo y la tercera es la tesis.')],
], 'Reconoce la pregunta, sigue los intentos y encuentra lo que queda en pie.');

xpLec('icf-lc-filosofico-2', [
  ['Definir y distinguir',
    xpMira('hoja', 'Empecemos por la idea: el autor le pone **nombre** a una idea y la **separa** de otra.', { paras: [['Llamaré «información» a un dato suelto.'], ['Llamaré «saber» a un dato que sé usar.'], ['Tener mil datos no es saber.']] }, [
      ['«Llamaré» anuncia una definición.', { luz: [0], nota: { 0: 'definición' } }],
      ['Y otra: son dos ideas distintas.', { luz: [1], nota: { 1: 'definición' } }],
      ['La diferencia: una se usa y la otra no.', { luz: [0, 1] }],
      ['Con la distinción saca una consecuencia.', { luz: [2], nota: { 2: 'consecuencia' } }],
      ['Usa sus palabras como él las definió, no como siempre.', {}],
    ], 'Busca «llamaré», «entiendo por» y qué separa una idea de otra.'),
    xpHaz('hoja', 'Según esas definiciones, subraya un caso de **saber**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Recitar la fórmula sin entenderla'], ['Usar la fórmula para arreglar una bomba'], ['Guardar la fórmula en el celular']], pista: 'Saber, aquí, es poder usar el dato.' }, 'Usarla para algo es saber; tenerla, información.')],
  ['Ejemplo y analogía',
    xpMira('hoja', 'Segunda idea: un **ejemplo** es un caso; una **analogía** compara con otra cosa.', { paras: [['La costumbre nos vuelve ciegos.'], ['Por ejemplo, ya no oigo el tren que pasa por mi casa.'], ['Es como unas gafas: terminas por no verlas.']] }, [
      ['Esta es la idea general.', { luz: [0], nota: { 0: 'idea' } }],
      ['El tren es un caso de esa idea: ejemplo.', { luz: [1], nota: { 1: 'ejemplo' } }],
      ['Las gafas no son una costumbre: se comparan.', { luz: [2], nota: { 2: 'analogía' } }],
      ['El ejemplo muestra; la analogía ayuda a imaginar.', { luz: [1, 2] }],
      ['Pregunta en qué se parecen las dos cosas.', { luz: [0, 2] }],
    ], 'Ejemplo: un caso. Analogía: otra cosa que se le parece.'),
    xpHaz('hoja', 'Idea: «Una promesa nos ata». Pon al margen qué es cada oración.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['analogía', 'ejemplo'], meta: [1, 0], paras: [['Dije que iría y fui, aunque llovía.'], ['Es un nudo que uno mismo aprieta.']], pista: 'Mira cuál es un caso de prometer y cuál es otra cosa.' }, 'Ir aunque llueva es un caso; el nudo es una comparación.')],
  ['Objetar y precisar',
    xpMira('hoja', 'Tercera idea: una buena objeción **obliga a precisar**.', { paras: [['Mentir siempre está mal.'], ['Se objetará: ¿y una fiesta sorpresa?'], ['Es cierto.'], ['Preciso: está mal engañar para aprovecharse.']] }, [
      ['Esta es la primera versión: muy amplia.', { luz: [0], nota: { 0: 'primera versión' } }],
      ['La objeción trae un caso que no encaja.', { luz: [1], nota: { 1: 'objeción' } }],
      ['El autor la acepta: es honesto.', { luz: [2], nota: { 2: 'acepta' } }],
      ['Y ajusta su idea para que resista.', { luz: [3], nota: { 3: 'precisa' } }],
      ['Aceptar una objeción no es abandonar la idea.', { luz: [0, 3] }],
    ], 'Objeción, reconocimiento y una idea más precisa.'),
    xpHaz('hoja', '«Todo el que trabaja merece pago. Dirán: ¿y quien ayuda a su madre? Preciso: hablo del trabajo hecho para un desconocido». Subraya lo que cambió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Ya no cree que haya que pagar.'], ['Cree que la madre debe pagar.'], ['Redujo los casos a los que se aplica su idea.']], pista: 'Compara la idea antes y después de «preciso».' }, 'Sigue siendo su idea, pero para menos casos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un autor dice: «Respeto es tomar en serio al otro; miedo, evitarlo». Subraya el caso de **respeto**, según el autor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Callar para que no se enoje'], ['Discutirle con razones lo que dijo'], ['Cruzar la calle para no verlo']], pista: 'Usa la definición del autor, no la de siempre.' }, 'Discutir con razones es tomarlo en serio; lo demás es evitarlo.')],
], 'Usa las palabras como el autor las define y sigue cómo las ajusta.');
;
//#archivo js/explora-icf-lc-5-pasos.js
// Preicfes · Lectura Crítica, mundo 5 «Textos Filosóficos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): filosofía, concepto,
// definición y contraejemplo desde cero; luego lo que el autor expone para tumbarlo, la palabra que redefine y las trampas del examen
// (estrategia argumentativa, sinónimo de siempre frente a la definición del autor). Textos breves propios.
{
  xpAmplia('icf-lc-filosofico-1', {
    conecta: 'icf-lc-argumento-1',
    desde: [
      ['Desde cero: qué es la filosofía',
        xpMira('hoja', 'Antes de las palabras difíciles: la **filosofía** se pregunta por lo que damos por hecho: qué es justo, qué es verdad, qué es un amigo.', { paras: [['¿Cuánto cuesta el pasaje del bus?'], ['¿Es justo que el pasaje cueste igual para todos?']] }, [
          ['En la lección de tesis viste que un argumento defiende una idea con razones.', {}],
          ['La primera pregunta se responde mirando la tarifa.', { luz: [0], nota: { 0: 'con un dato' } }],
          ['La segunda no: hay que pensar qué es justo.', { luz: [1], nota: { 1: 'filosófica' } }],
          ['Un texto filosófico responde esas preguntas con argumentos.', {}],
          ['Por eso tiene tesis, razones y objeciones, como ya viste.', {}],
        ], 'La filosofía pregunta por lo que damos por hecho y responde con argumentos, no con datos.'),
        xpHaz('hoja', '**Tacha** las dos preguntas que se cierran con un dato.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['¿A qué hora abre el banco?'], ['¿Qué hace que una promesa obligue?'], ['¿Cuántos habitantes tiene Neiva?'], ['¿Es bueno decir siempre la verdad?']], pista: 'Alguna de las tachadas no se cierra averiguando un dato.' }, 'La hora y los habitantes se averiguan; las otras se piensan.')],
    ],
    despues: [
      ['Más difícil: lo que el autor expone para tumbarlo',
        xpMira('hoja', 'Un paso más: el filósofo expone ideas **para tumbarlas**. Un **contraejemplo** es el caso que muestra que una idea general falla.', { paras: [['Se dice que lo que hace la mayoría es lo correcto.'], ['Pero una vez la mayoría del salón se burló de un compañero.'], ['Entonces, que muchos lo hagan no lo vuelve correcto.']] }, [
          ['Primero, una idea general que el autor expone.', { luz: [0], nota: { 0: 'se expone' } }],
          ['Luego un caso que no encaja: el contraejemplo.', { luz: [1], nota: { 1: 'contraejemplo' } }],
          ['Con ese caso, la idea general cae.', { luz: [0], tacha: [0] }],
          ['Lo que el autor defiende está al final.', { luz: [2], nota: { 2: 'tesis' } }],
          ['Trampa: elegir la idea expuesta como si fuera del autor.', { luz: [0] }],
        ], 'Un contraejemplo tumba una idea general; lo que se expone para tumbarlo no es la tesis.'),
        xpHaz('hoja', '«Dicen que quien estudia mucho siempre gana. Mi hermano estudió noches enteras y perdió». Subraya el **contraejemplo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Quien estudia mucho siempre gana.'], ['El hermano estudió mucho y perdió.'], ['Estudiar de noche cansa.']], pista: 'Busca el caso que no cumple la idea general.' }, 'Un solo caso que no cumple basta para tumbar un «siempre».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué estrategia usa el autor?». Hay que nombrar **cómo** argumenta: caso imaginado, contraejemplo, definición.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Imagina que pudieras saber todo lo que piensan los demás. ¿Seguirías teniendo amigos? Tal vez la amistad necesita que no lo sepamos todo».'], ['Cita a un experto en amistad.'], ['Plantea un caso imaginado para probar una idea.'], ['Da los datos de una encuesta.'], ['Cuenta una historia real de su vida.']] }, [
        ['La pregunta: ¿qué estrategia usa el autor?', { luz: [0] }],
        ['A falla: no hay ninguna cita de nadie.', { luz: [1], nota: { 1: 'no está' } }],
        ['C falla: no hay ningún número ni encuesta.', { luz: [3], nota: { 3: 'no está' } }],
        ['D falla: «imagina» no cuenta algo que pasó.', { luz: [4], nota: { 4: 'no es real' } }],
        ['B: «imagina que» abre un experimento mental.', { luz: [2], nota: { 2: 'estrategia' } }],
      ], 'Nombra la estrategia por sus marcas: «imagina» es un caso pensado; «por ejemplo», un caso real.'),
      xpHaz('hoja', '«Dicen que mentir siempre daña. Pero si miento para esconder a un amigo de quien lo persigue, lo salvo». ¿Qué estrategia usa el autor?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Usa un contraejemplo.'], ['Cita una autoridad.'], ['Da una estadística.'], ['Define la palabra amigo.']], pista: 'Esa estrategia no aparece en el texto. Mira qué hace el caso del amigo con la idea general.' }, 'El caso del amigo tumba el «siempre»: es un contraejemplo.')],
    cierre: 'Reconoce la pregunta filosófica, sigue lo que se prueba y se descarta, y nombra la estrategia.',
  });

  xpAmplia('icf-lc-filosofico-2', {
    conecta: 'icf-lc-filosofico-1',
    desde: [
      ['Desde cero: qué es un concepto',
        xpMira('hoja', 'Antes de las palabras difíciles: un **concepto** es la idea que hay detrás de una palabra. «Silla» junta a todas las sillas, aunque sean distintas.', { paras: [['Una silla de madera, una de plástico y una de ruedas.'], ['Las tres sirven para que se siente una persona.'], ['Una piedra donde me siento no es una silla.']] }, [
          ['En la lección de la pregunta filosófica viste que se piensa qué es algo.', {}],
          ['Estas cosas se ven muy distintas.', { luz: [0] }],
          ['Pero tienen algo en común: eso es el concepto.', { luz: [1], nota: { 1: 'lo común' } }],
          ['Definir es decir ese algo común en una frase.', {}],
          ['Y la definición sirve para dejar casos por fuera.', { luz: [2], nota: { 2: 'queda por fuera' } }],
        ], 'Concepto: la idea común detrás de una palabra. Definir es decirla y marcar sus límites.'),
        xpHaz('hoja', 'Definición: «Un juego es una actividad con reglas que se hace por gusto». Subraya lo que **no** es un juego, según ella.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Parqués con los primos.'], ['Lavar la loza porque toca.'], ['Fútbol en el recreo.']], pista: 'Mira las dos condiciones: reglas y por gusto.' }, 'Lavar la loza no se hace por gusto: queda por fuera.')],
    ],
    despues: [
      ['Más difícil: la palabra que el autor redefine',
        xpMira('hoja', 'Un paso más: el autor puede usar una palabra común con un sentido **suyo**. Si respondes con el sentido de siempre, caes.', { paras: [['En este ensayo, «pobreza» no es solo falta de dinero.'], ['Llamo pobreza a no poder elegir cómo vivir.'], ['Así, alguien con plata pero sin libertad es pobre.']] }, [
          ['Primero avisa que la palabra no tiene su sentido de siempre.', { luz: [0], nota: { 0: 'aviso' } }],
          ['«Llamo» trae la definición del autor.', { luz: [1], nota: { 1: 'su definición' } }],
          ['Con ella, un rico puede ser pobre.', { luz: [2], nota: { 2: 'consecuencia' } }],
          ['Eso suena raro solo si usas el sentido común de pobreza.', { luz: [2] }],
          ['En filosofía, las palabras significan lo que el autor definió.', {}],
        ], 'Si el autor define una palabra, responde con su definición, no con la de todos los días.'),
        xpHaz('hoja', 'Con esa definición de pobreza, subraya el caso de una persona **pobre**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Gana poco, pero eligió su oficio y su lugar.'], ['Tiene dinero, pero no puede salir ni decidir nada.'], ['Compra lo que quiere y viaja.']], pista: 'Usa la definición del autor: no poder elegir cómo vivir.' }, 'Según el autor, es pobre quien no puede elegir, aunque tenga plata.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Para el autor, X significa…». La trampa es el sentido de diccionario que el autor no usa.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Entiendo por generosidad no dar lo que sobra, sino dar tiempo a quien lo necesita».'], ['dar las cosas que sobran'], ['regalar mucho dinero'], ['dedicar tiempo a quien lo necesita'], ['nunca pensar en uno mismo']] }, [
        ['La pregunta: para el autor, ¿qué es generosidad?', { luz: [0] }],
        ['A es justo lo que el autor dice que no es.', { luz: [1], nota: { 1: 'descartado' } }],
        ['B usa el sentido de siempre, no el del autor.', { luz: [2], nota: { 2: 'sentido común' } }],
        ['D exagera con un absoluto: «nunca».', { luz: [4], nota: { 4: 'absoluto' } }],
        ['C repite la definición con otras palabras.', { luz: [3], nota: { 3: 'su definición' } }],
      ], 'Busca «entiendo por» o «llamo» y responde con esa definición, no con la de siempre.'),
      xpHaz('hoja', '«Llamo disciplina no a obedecer, sino a cumplir lo que uno mismo se propuso». Según el autor, ¿qué caso es disciplina?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Hacer lo que manda el profesor sin pensar.'], ['Terminar el curso que uno decidió hacer.'], ['Hacer lo que todos hacen.'], ['No tener ninguna obligación.']], pista: 'Esa opción usa el sentido de siempre. Aplica la definición: cumplir lo que uno se propuso.' }, 'Terminar lo que uno mismo decidió es disciplina para el autor.')],
    cierre: 'Busca cómo define el autor cada concepto, úsalo así y separa el ejemplo de la analogía.',
  });
}
;
//#archivo js/explora-icf-lc-6.js
// Preicfes · Lectura Crítica, mundo 6 «Textos Discontinuos» (Explora, escena «hoja»). Piezas cortas propias, dibujadas
// (spec 2026-11-30-discontinuos-dibujados): `paras` describe cada pieza para quien no la ve.
const DIS = (() => {
  const pz = (t, f, o = {}) => ({ t, f, ...o });
  const fig = (t, f, alt, o = {}) => pz(t, f, { alt, ...o });
  const vi = (esc, g = [], f = [], o = {}) => pz('vineta', f, { esc, g, ...o });
  const perro = [pz('titular', ['¿Cuánto duerme tu perro?'], { esc: 'perro' }), pz('dato', ['Cachorro: 18 horas.', 'Adulto: 13.']), pz('flecha', ['Más juego', 'Mejor sueño']), pz('menuda', ['Datos de 60 perros de ciudad.'])];
  return { pz, fig, vi, perro };
})();

xpLec('icf-lc-discontinuo-1', [
  ['Cada parte hace algo',
    xpMira('hoja', 'Empecemos por la idea: una infografía no se lee en fila; **cada parte** hace algo.', { letras: ['título', 'tabla', 'flecha', 'nota'], piezas: DIS.perro, paras: [['¿Cuánto duerme tu perro?'], ['Cachorro: 18 horas. Adulto: 13.'], ['Más juego → mejor sueño'], ['Datos de 60 perros de ciudad.']] }, [
      ['El título pregunta y dice el tema.', { luz: [0], nota: { 0: 'tema' } }],
      ['La tabla da las cantidades.', { luz: [1], nota: { 1: 'cuánto' } }],
      ['La flecha une dos cosas.', { luz: [2], nota: { 2: 'qué lleva a qué' } }],
      ['La nota dice de dónde salen los datos.', { luz: [3], nota: { 3: 'de dónde' } }],
      ['Con eso sabes dónde buscar cada respuesta.', {}],
    ], 'Título, tabla, flecha y nota: cada una responde algo distinto.'),
    xpHaz('hoja', '¿Dónde buscarías si los datos valen para perros de finca? Subráyalo.', { modo: 'toca', letras: ['título', 'tabla', 'flecha', 'nota'], meta: [3], piezas: DIS.perro, paras: [['¿Cuánto duerme tu perro?'], ['Cachorro: 18 horas. Adulto: 13.'], ['Más juego → mejor sueño'], ['Datos de 60 perros de ciudad.']], pista: 'Busca la parte que dice a quiénes se midió.' }, 'La nota aclara que son perros de ciudad.')],
  ['Tamaño y color',
    xpMira('hoja', 'Segunda idea: la **forma** también habla.', { piezas: [DIS.pz('enorme', ['¡Gratis!']), DIS.pz('rojo', ['Solo hoy']), DIS.pz('menuda', ['Aplican condiciones.'])], paras: [['LETRA ENORME: «¡Gratis!»'], ['Fondo rojo: «Solo hoy»'], ['letra pequeña: aplican condiciones']] }, [
      ['Lo enorme se ve primero.', { luz: [0], nota: { 0: 'se destaca' } }],
      ['El rojo hace sentir urgencia.', { luz: [1], nota: { 1: 'apura' } }],
      ['Lo pequeño se lee de último, o no se lee.', { luz: [2], nota: { 2: 'se esconde' } }],
      ['Y a veces es lo más importante.', { luz: [2] }],
      ['Pregunta qué se destaca y qué se esconde.', { luz: [0, 2] }],
    ], 'Grande y rojo atraen; lo pequeño también dice.'),
    xpHaz('hoja', 'Mira el envase de este yogur. Subraya lo que busca el diseño.', { modo: 'toca', figura: DIS.fig('yogur', ['0 % grasa', '22 g de azúcar'], 'Envase de yogur con «0 % grasa» en letras enormes y «22 g de azúcar» en letra pequeña y gris.'), letras: ['A', 'B', 'C'], meta: [1], paras: [['Que se note el azúcar.'], ['Que parezca saludable.'], ['Que se lea todo por igual.']], pista: '¿Qué ves primero?' }, 'Destaca lo que conviene y disimula el azúcar.')],
  ['Números con nota',
    xpMira('hoja', 'Tercera idea: un número necesita su **total** y su **nota**.', { paras: [['Barrio A: 30 robos. Barrio B: 20.'], ['A: 60 000 personas. B: 10 000.'], ['A: 1 por cada 2 000. B: 1 por cada 500.']] }, [
      ['Parece que A está peor.', { luz: [0] }],
      ['Pero A tiene mucha más gente.', { luz: [1], nota: { 1: 'el total' } }],
      ['Por persona, B está peor.', { luz: [2], nota: { 2: 'comparado' } }],
      ['El mismo dato cambia con su total.', { luz: [0, 2] }],
      ['Antes de comparar, busca de cuántos se habla.', {}],
    ], 'Compara con el total: no solo cuenta cuántos, sino de cuántos.'),
    xpHaz('hoja', 'Curso A: 6 perdieron de 30. Curso B: 5 perdieron de 20. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Le fue peor a A, porque son 6.'], ['Les fue igual.'], ['Le fue peor a B: uno de cada cuatro.']], pista: 'Saca la parte de cada curso.' }, '6 de 30 es un quinto; 5 de 20, un cuarto.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Mira la etiqueta del jugo. Subraya lo que se concluye.', { modo: 'toca', figura: DIS.fig('jugo', ['Jugo de mora', 'Contenido de fruta: 8 %'], 'Etiqueta con una foto enorme de moras, el nombre «Jugo de mora» y, en letra pequeña, «Contenido de fruta: 8 %».'), letras: ['A', 'B', 'C'], meta: [0], paras: [['La imagen sugiere más fruta de la que hay.'], ['Es casi todo mora.'], ['La etiqueta miente sobre el porcentaje.']], pista: 'Compara la foto con el número.' }, 'El dato está, pero la foto da otra idea.')],
], 'Mira qué hace cada parte, qué se destaca y con qué total se compara.');

xpLec('icf-lc-discontinuo-2', [
  ['Globos y cartelas',
    xpMira('hoja', 'Empecemos por la idea: en un cómic, el **borde** y el lugar del texto dicen quién habla y cómo.', { letras: ['1', '2', '3', '4'], piezas: [DIS.pz('globo', ['Ya voy.'], { g: 'liso' }), DIS.pz('globo', ['Qué pereza…'], { g: 'nube' }), DIS.pz('globo', ['¡YA VOY!'], { g: 'grito' }), DIS.pz('globo', ['Dos horas después…'], { g: 'cartela' })], paras: [['Globo liso: «Ya voy».'], ['Globo de nube: «Qué pereza».'], ['Globo con puntas: «¡YA VOY!»'], ['Cartela: «Dos horas después…»']] }, [
      ['Liso: lo dice en voz normal.', { luz: [0], nota: { 0: 'habla' } }],
      ['Nube: lo piensa y nadie lo oye.', { luz: [1], nota: { 1: 'piensa' } }],
      ['Con puntas: lo grita.', { luz: [2], nota: { 2: 'grita' } }],
      ['La cartela es la voz que narra.', { luz: [3], nota: { 3: 'narra' } }],
      ['Lo que dice y lo que piensa no coinciden: ahí está el chiste.', { luz: [0, 1] }],
    ], 'Liso habla, nube piensa, puntas grita, cartela narra.'),
    xpHaz('hoja', 'Pon al margen qué hace cada texto.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['grita', 'narra', 'piensa'], meta: [2, 0, 1], piezas: [DIS.pz('globo', ['Ojalá no me vea.'], { g: 'nube' }), DIS.pz('globo', ['¡CUIDADO!'], { g: 'grito' }), DIS.pz('globo', ['Esa noche…'], { g: 'cartela' })], paras: [['Nube: «Ojalá no me vea».'], ['Puntas: «¡CUIDADO!»'], ['Recuadro: «Esa noche…»']], pista: 'Alguna no va ahí: mira el borde de cada uno.' }, 'La nube piensa, las puntas gritan y el recuadro narra.')],
  ['Planos y color',
    xpMira('hoja', 'Segunda idea: el **plano** y el **color** cambian lo que sientes.', { piezas: [DIS.vi('nina-patio', [], [], { bn: true }), DIS.vi('ojos', [], [], { bn: true }), DIS.vi('mano')], paras: [['Plano general: una niña diminuta en un patio enorme.'], ['Primer plano: sus ojos.'], ['Última viñeta, de repente a color: alguien le da la mano.']] }, [
      ['Verla diminuta la hace ver sola.', { luz: [0], nota: { 0: 'soledad' } }],
      ['Acercarse a los ojos muestra lo que siente.', { luz: [1], nota: { 1: 'emoción' } }],
      ['El color aparece con la compañía.', { luz: [2], nota: { 2: 'cambio' } }],
      ['Nadie dijo «estaba triste».', { luz: [0, 1] }],
      ['El dibujo lo dijo.', { luz: [2] }],
    ], 'Lejos empequeñece, cerca emociona, el color marca un cambio.'),
    xpHaz('hoja', 'Mira cómo está dibujado el jefe. Subraya lo que sugiere.', { modo: 'toca', figura: DIS.fig('vineta', [], 'Un jefe gigante, visto desde abajo, con las manos en la cintura, junto a un empleado diminuto.', { esc: 'jefe', g: [] }), letras: ['A', 'B', 'C'], meta: [0], paras: [['El poder que tiene sobre el otro'], ['Que el empleado es un niño'], ['Que el edificio es alto']], pista: '¿Qué sientes al ver a alguien desde abajo?' }, 'El ángulo hace sentir el poder.')],
  ['Entre viñetas',
    xpMira('hoja', 'Tercera idea: lo que **no se dibuja** lo completas tú.', { piezas: [DIS.vi('jarron'), DIS.vi('barre'), DIS.vi('mira-mesa')], paras: [['Viñeta 1: un jarrón en la mesa; un balón en el aire.'], ['Viñeta 2: un niño barre, con cara inocente.'], ['Viñeta 3: la mamá mira la mesa vacía.']] }, [
      ['Aquí el jarrón está entero.', { luz: [0] }],
      ['Aquí ya se está limpiando algo.', { luz: [1] }],
      ['¿Qué pasó en medio? El balón lo rompió.', { luz: [0, 1], nota: { 1: 'lo completas tú' } }],
      ['No se ve, pero se deduce.', {}],
      ['El humor está en lo que todos sabemos.', { luz: [2] }],
    ], 'Une una viñeta con la siguiente: lo que falta se deduce.'),
    xpHaz('hoja', 'Mira las dos viñetas. Subraya lo que se deduce.', { modo: 'toca', figura: [DIS.fig('vineta', [], 'Primera viñeta: un gato mira una pecera con un pez.', { esc: 'gato', g: [] }), DIS.fig('vineta', [], 'Segunda viñeta: el gato está mojado y el pez sigue en la pecera.', { esc: 'gato-mojado', g: [] })], letras: ['A', 'B', 'C'], meta: [2], paras: [['El gato se comió el pez.'], ['Llovió en la sala.'], ['El gato intentó sacarlo y no pudo.']], pista: 'Une las dos viñetas.' }, 'Está mojado y el pez sigue: lo intentó sin éxito.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Mira la viñeta. Subraya lo que critica.', { modo: 'toca', figura: DIS.fig('vineta', ['Al menos usted me escucha.'], 'En una mesa todos miran el celular, y el abuelo le sirve sopa a una silla vacía mientras le habla.', { esc: 'sopa', g: ['liso:der'] }), letras: ['A', 'B', 'C'], meta: [1], paras: [['La comida del abuelo'], ['Que la familia está, pero no se atiende'], ['Que falta una persona en la mesa']], pista: 'Compara a quién le habla con quienes están presentes.' }, 'Prefiere una silla a quienes no lo oyen.')],
], 'Lee el borde, el plano, el color y lo que ocurre entre viñetas.');

xpLec('icf-lc-discontinuo-3', [
  ['Varias piezas, un tema',
    xpMira('hoja', 'Empecemos por la idea: una página puede mezclar **titular, dato, voz y foto** sobre lo mismo.', { letras: ['titular', 'dato', 'voz', 'foto'], piezas: [DIS.pz('titular', ['El río volvió a tener peces']), DIS.pz('dato', ['De 3 especies a 11 en cinco años']), DIS.pz('voz', ['Yo no pescaba desde niño, dice Luis.']), DIS.pz('foto', ['La orilla, antes y ahora'], { esc: 'rio' })], paras: [['«El río volvió a tener peces»'], ['De 3 especies a 11 en cinco años'], ['«Yo no pescaba desde niño», dice Luis'], ['Pie de foto: la orilla, antes y ahora']] }, [
      ['El titular da la noticia.', { luz: [0], nota: { 0: 'qué pasó' } }],
      ['El dato dice cuánto.', { luz: [1], nota: { 1: 'cuánto' } }],
      ['La voz dice qué significó para alguien.', { luz: [2], nota: { 2: 'para quién' } }],
      ['La foto deja comparar.', { luz: [3], nota: { 3: 'cómo se ve' } }],
      ['Cada una aporta lo que las otras no tienen.', {}],
    ], 'Pregunta qué se sabría solo con cada pieza.'),
    xpHaz('hoja', 'Subraya la pieza que dice **cuánto** cambió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], piezas: [DIS.pz('voz', ['Nos cambió la vida, cuenta Rosa.']), DIS.pz('dato', ['La basura bajó de 40 a 12 toneladas.']), DIS.pz('foto', ['La cuadra, hoy'], { esc: 'cuadra' })], paras: [['«Nos cambió la vida», cuenta Rosa.'], ['La basura bajó de 40 a 12 toneladas.'], ['Foto: una cuadra limpia.']], pista: 'Busca números.' }, 'La voz y la foto no dicen cuánto.')],
  ['Completan o contradicen',
    xpMira('hoja', 'Segunda idea: una pieza puede **completar** a otra o **contradecirla**.', { piezas: [DIS.pz('dato', ['Encuesta: 9 de cada 10 exalumnos que contestaron tienen empleo.']), DIS.pz('mensaje', ['No contesté porque me dio pena no tener.']), null, null], paras: [['Encuesta: 9 de cada 10 exalumnos que contestaron tienen empleo.'], ['Mensaje: «No contesté porque me dio pena no tener».'], ['Conclusión posible: casi todos tienen empleo.'], ['Conclusión justa: casi todos los que contestaron lo tienen.']] }, [
      ['La encuesta muestra una parte.', { luz: [0] }],
      ['El mensaje trae a quien falta.', { luz: [1], nota: { 1: 'falta en la encuesta' } }],
      ['Con ese mensaje, la primera ya no se sostiene.', { luz: [2], tacha: [2] }],
      ['Esta conclusión usa las dos piezas.', { luz: [3], nota: { 3: 'justa' } }],
      ['Busca siempre quién no respondió.', { luz: [1] }],
    ], 'Una pieza puede mostrar lo que otra deja por fuera.'),
    xpHaz('hoja', 'Mira esta encuesta de una página web. Subraya lo que falta.', { modo: 'toca', figura: [DIS.fig('dato', ['El 95 % usa internet a diario.'], 'Cifra grande de una encuesta publicada en una página web.'), DIS.fig('menuda', ['Nota: se respondió por internet.'], 'Debajo, una nota en letra pequeña y gris.')], letras: ['A', 'B', 'C'], meta: [2], paras: [['Un dibujo más grande'], ['El color de la página'], ['Quienes no tienen internet']], pista: '¿Quién no pudo responder?' }, 'Sin ellos, el 95 % dice de más.')],
  ['Concluir con todo',
    xpMira('hoja', 'Tercera idea: la mejor conclusión **cabe en todas las piezas**.', { piezas: [DIS.pz('tabla', ['Basura recogida', 'Parque: bajó', 'Río: subió'], { n: 2 }), DIS.pz('voz', ['Da gusto jugar aquí, dice un niño del parque.']), null, null], paras: [['Tabla: menos basura en el parque, más en el río.'], ['Voz: «Da gusto jugar aquí», dice un niño del parque.'], ['«La basura se acabó».'], ['«La basura bajó en el parque y subió en el río».']] }, [
      ['La tabla muestra los dos lugares.', { luz: [0] }],
      ['La voz habla de uno solo.', { luz: [1], nota: { 1: 'una parte' } }],
      ['Esta conclusión se olvida del río.', { luz: [2], tacha: [2] }],
      ['Esta cabe en la tabla y en la voz.', { luz: [3], nota: { 3: 'cabe en las dos' } }],
      ['Revisa tu conclusión con cada pieza.', {}],
    ], 'Si una pieza la contradice, la conclusión dice de más.'),
    xpHaz('hoja', 'Mira la tabla y la voz. Subraya la conclusión que cabe en **las dos**.', { modo: 'toca', figura: [DIS.fig('tabla', ['Resultados del curso', 'Pasaron: 8', 'No pasaron: 2'], 'Tabla con cuántos estudiantes de diez pasaron.', { n: 2 }), DIS.fig('voz', ['A mí nadie me explicó.'], 'Un estudiante habla en un globo.', { cara: 'triste' })], letras: ['A', 'B', 'C'], meta: [0], paras: [['La mayoría pasó, pero a alguien le faltó apoyo.'], ['A todos les fue bien.'], ['El curso fue un fracaso.']], pista: 'Prueba cada una con la tabla y con la voz.' }, 'Solo la primera respeta el dato y la voz.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Mira el titular, la gráfica y la foto. Subraya la crítica **justa** al titular.', { modo: 'toca', figura: [DIS.fig('titular', ['Ciudad feliz'], 'Titular de periódico en letras grandes.'), DIS.fig('barras', ['¿Cómo se sienten? (de cada 10)', 'Bien: 6', 'No tan bien: 4'], 'Gráfica de barras con dos grupos de personas.', { v: [6, 4], c: ['bien', 'gris'], tope: 10 }), DIS.fig('foto', [], 'Foto de un parque lleno de gente.', { esc: 'parque-lleno' })], letras: ['A', 'B', 'C'], meta: [1], paras: [['Es mentira: nadie está bien.'], ['Generaliza: 4 de cada 10 no se sienten bien.'], ['La foto debería ser más grande.']], pista: 'Compara la palabra del titular con el dato.' }, 'El titular dice de toda la ciudad lo que vale para seis de diez.')],
], 'Qué aporta cada pieza, quién falta y qué conclusión cabe en todas.');
;
//#archivo js/explora-icf-lc-6-pasos.js
// Preicfes · Lectura Crítica, mundo 6 «Textos Discontinuos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): texto continuo y
// discontinuo, viñeta, globo, caricatura, ironía y texto mixto desde cero (con piezas dibujadas de XLAB: periódico y cartel); luego
// la gráfica que no dice la causa, la ironía de la caricatura, la foto que no prueba y las trampas del examen. Piezas breves propias.
{
  const X = XLAB;
  // Una hoja de periódico (se lee en fila) junto a un cartel de precios (se lee por partes).
  const dosTextos = v => X.foto(X.periodico(18, 26, 140, 124, 'Sube el pan', { nombre: 'EL BARRIO' }) +
    X.aviso(182, 26, 140, 124, ['PRECIOS DE HOY', 'Pan: 500', 'Leche: 4 000', 'Huevo: 700'], 'papel') +
    (v.a ? X.rot(88, 182, 'en fila') : '') + (v.b ? X.rot(252, 182, 'por partes') : '') + (v.c ? X.flecha(330, 8, 306, 44, '#ffd23f') : ''), 200, 'mesa');
  // Una página de periódico con titular, foto y columnas; rótulos opcionales.
  const pagina = v => X.foto(X.periodico(40, 14, 260, 150, 'Vuelven las ranas', { foto: 1, nombre: 'EL VECINO' }) +
    (v.t ? X.rot(250, 46, 'titular', 'oscuro') : '') + (v.f ? X.rot(87, 104, 'foto', 'oscuro') : '') + (v.c ? X.rot(220, 132, 'texto', 'oscuro') : ''), 200, 'mesa');

  xpAmplia('icf-lc-discontinuo-1', {
    conecta: 'icf-lc-estructura-1',
    desde: [
      ['Desde cero: en fila o por partes',
        xpMira('dibujo', 'Antes de las palabras difíciles: hay textos que se leen **en fila** y textos que se leen **por partes**.', { dib: dosTextos, v: {}, alto: 200 }, [
          ['En la lección de la función del párrafo viste que cada parte tiene un oficio.', {}],
          ['Una noticia se lee en fila: renglón tras renglón.', { a: 1 }],
          ['A eso se le llama texto continuo.', { a: 1 }],
          ['Un cartel de precios no se lee en fila: se salta de un dato a otro.', { a: 1, b: 1 }],
          ['Es un texto discontinuo, como tablas, avisos, gráficas y cómics.', { a: 1, b: 1 }],
          ['Cada pedazo cumple un oficio: el título dice de qué trata.', { a: 1, b: 1, c: 1 }],
        ], 'Continuo: se lee en fila. Discontinuo: por partes, como un cartel, una tabla o un cómic.'),
        xpHaz('hoja', 'Subraya los dos textos **discontinuos**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Una carta a la abuela.'], ['El horario de buses de la terminal.'], ['Un cuento de terror.'], ['La tabla de posiciones del torneo.']], pista: 'Alguno se lee en fila, renglón tras renglón. Busca los que se leen saltando.' }, 'El horario y la tabla se leen saltando de casilla en casilla.')],
    ],
    despues: [
      ['Más difícil: lo que la tabla no dice',
        xpMira('hoja', 'Un paso más: una tabla muestra **cuánto**, pero no siempre **por qué**. La trampa es leer una causa que no está.', { letras: ['tabla', 'a', 'b', 'c'], piezas: [DIS.pz('tabla', ['Enero y abril en el barrio', 'Sombrillas vendidas, enero: 100', 'Sombrillas vendidas, abril: 300', 'Gripas en el colegio, enero: 10', 'Gripas en el colegio, abril: 30'], { n: 4 }), null, null, null], paras: [['Sombrillas vendidas: enero 100, abril 300. Gripas en el colegio: enero 10, abril 30.'], ['En abril se vendió el triple de sombrillas.'], ['Las sombrillas causan gripa.'], ['En abril llovió más.']] }, [
          ['La tabla da cuatro números.', { luz: [0] }],
          ['La a solo lee los números: está bien.', { luz: [1], nota: { 1: 'lo dice' } }],
          ['La b inventa una causa: suben juntas, pero eso no prueba nada.', { luz: [2], tacha: [2], nota: { 2: 'causa inventada' } }],
          ['La c puede ser cierta, pero la tabla no habla de lluvia.', { luz: [3], tacha: [3], nota: { 3: 'no está' } }],
          ['Que dos cosas suban juntas no dice que una cause la otra.', {}],
        ], 'Lee lo que muestran los números; la causa y lo que no aparece, no.'),
        xpHaz('hoja', 'Mira la infografía de la biblioteca. Subraya lo que **sí** dice.', { modo: 'toca', figura: DIS.fig('barras', ['Visitas a la biblioteca', 'Lunes: 20', 'Sábado: 80'], 'Dos barras: la del sábado es mucho más larga que la del lunes.', { v: [20, 80], c: ['gris', 'bien'] }), letras: ['A', 'B', 'C'], meta: [0], paras: [['El sábado fueron cuatro veces más personas.'], ['El sábado la gente lee más libros.'], ['Los lunes la biblioteca está cerrada.']], pista: 'Esa opción va más allá de los números. Busca la que solo los compara.' }, '80 es cuatro veces 20: eso es todo lo que dice.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Según la tabla, es correcto afirmar que…». Compara con el **total**, no solo con el número grande.', { letras: ['tabla', 'A', 'B', 'C', 'D'], piezas: [DIS.pz('tabla', ['¿Cómo llegas al colegio?', 'Grado 6 (40 estudiantes): 20 a pie', 'Grado 11 (100 estudiantes): 30 a pie'], { n: 2 }), null, null, null, null], paras: [['¿Cómo llegas al colegio? Grado 6 (40 estudiantes): 20 a pie. Grado 11 (100 estudiantes): 30 a pie.'], ['En grado 11 caminan más, porque son 30.'], ['En grado 6 camina la mitad; en grado 11, menos de un tercio.'], ['Los de grado 11 son perezosos.'], ['Nadie en grado 11 llega en bus.']] }, [
        ['La pregunta: ¿qué es correcto afirmar según la tabla?', { luz: [0] }],
        ['A mira el número grande y olvida el total: trampa.', { luz: [1], nota: { 1: 'sin total' } }],
        ['C es una opinión que la tabla no da.', { luz: [3], nota: { 3: 'opinión' } }],
        ['D usa «nadie»: la tabla no habla del bus.', { luz: [4], nota: { 4: 'no está' } }],
        ['B compara cada número con su total: 20 de 40 y 30 de 100.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'En una tabla, compara cada cantidad con su total y no leas lo que no aparece.'),
      xpHaz('hoja', 'Según la tabla, ¿qué es correcto?', { modo: 'toca', figura: DIS.fig('tabla', ['Casas sin luz', 'Barrio A (50 casas): 10 sin luz', 'Barrio B (20 casas): 8 sin luz'], 'Tabla de dos barrios, con sus casas y cuántas están sin luz.', { n: 2 }), letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['A está peor, porque son 10 casas.'], ['B está peor: 4 de cada 10 casas no tienen luz.'], ['En B la luz es más cara.'], ['Todas las casas de A tienen luz.']], pista: 'Esa opción olvida el total o dice algo que la tabla no trae. Saca la parte de cada barrio.' }, '10 de 50 son 2 de cada 10; 8 de 20 son 4 de cada 10.')],
    cierre: 'En un texto discontinuo, mira qué hace cada parte, compara con el total y no leas causas que no están.',
  });

  xpAmplia('icf-lc-discontinuo-2', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: cómo se lee un cómic',
        xpMira('hoja', 'Antes de las palabras difíciles: un **cómic** cuenta con dibujos en cuadros, las **viñetas**. Se leen de izquierda a derecha y de arriba abajo.', { letras: ['1', '2', '3'], piezas: [DIS.vi('lluvia'), DIS.vi('botas'), DIS.vi('charco')], paras: [['Viñeta 1: una niña mira la lluvia por la ventana.'], ['Viñeta 2: busca sus botas debajo de la cama.'], ['Viñeta 3: salta en un charco, feliz.']] }, [
          ['En la lección de voces viste que un texto puede tener varias voces.', {}],
          ['En un cómic, cada cuadro es una viñeta.', { luz: [0], nota: { 0: 'viñeta' } }],
          ['Se leen en orden, como los renglones.', { luz: [0, 1, 2] }],
          ['El orden cuenta una historia: mira, busca, salta.', { luz: [1, 2], nota: { 1: 'luego', 2: 'al final' } }],
          ['Las voces de los personajes van en globos; el narrador, en recuadros.', {}],
        ], 'Viñeta: cada cuadro. Globos: las voces de los personajes. Recuadro: el narrador.'),
        xpHaz('hoja', 'Pon al margen qué es cada elemento del cómic.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['globo', 'viñeta', 'recuadro'], meta: [1, 0, 2], paras: [['El cuadro donde está dibujada una escena.'], ['El espacio donde va lo que dice un personaje.'], ['La caja donde habla el narrador.']], pista: 'Alguno no va ahí: ¿dibujo, voz del personaje o voz del narrador?' }, 'Viñeta para la escena, globo para el personaje, recuadro para el narrador.')],
    ],
    despues: [
      ['Más difícil: la ironía de la caricatura',
        xpMira('hoja', 'Un paso más: una **caricatura** critica con humor. Muchas usan **ironía**: dicen lo contrario de lo que muestran.', { piezas: [DIS.vi('alcalde'), DIS.pz('globo', ['¡Nuestras vías son un ejemplo!'], { g: 'liso', c: '#33415f', calvo: true }), DIS.pz('globo', ['Inauguración de obras'], { g: 'cartela' })], paras: [['Dibujo: una calle llena de huecos y un carro hundido hasta el techo.'], ['Globo del alcalde: «¡Nuestras vías son un ejemplo!».'], ['Recuadro: «Inauguración de obras».']] }, [
          ['El dibujo muestra un desastre.', { luz: [0], nota: { 0: 'lo que se ve' } }],
          ['El globo dice que todo está perfecto.', { luz: [1], nota: { 1: 'lo que dice' } }],
          ['El choque entre lo que se ve y lo que se dice es la ironía.', { luz: [0, 1] }],
          ['La caricatura no elogia al alcalde: lo critica.', { luz: [1] }],
          ['Trampa: creer que el autor piensa lo que dice el personaje.', {}],
        ], 'Ironía: lo dicho choca con lo mostrado. El autor critica; no comparte la frase del personaje.'),
        xpHaz('hoja', 'Mira la caricatura. Subraya lo que critica.', { modo: 'toca', figura: DIS.fig('vineta', ['¡Qué agua tan pura!'], 'Un pez con tapabocas habla en medio de un río lleno de basura.', { esc: 'rio-pez', g: ['liso:centro'] }), letras: ['A', 'B', 'C'], meta: [1], paras: [['Que los peces usen tapabocas.'], ['La contaminación del río.'], ['Que el agua esté limpia.']], pista: 'Compara lo que dice el pez con lo que se ve en el dibujo.' }, 'El pez dice lo contrario de lo que se ve: es ironía.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En la viñeta, la frase del personaje…» o «¿qué critica la caricatura?». Separa la voz del personaje de la del autor.', { letras: ['viñeta', 'A', 'B', 'C', 'D'], piezas: [DIS.vi('bolsas', ['liso:der'], ['Yo sí cuido el planeta: traje mi termo.']), null, null, null, null], paras: [['Un señor carga diez bolsas plásticas. Globo: «Yo sí cuido el planeta: traje mi termo».'], ['El señor cuida el planeta, como él dice.'], ['Critica a quien dice cuidar el planeta y no lo hace.'], ['Los termos dañan el planeta.'], ['El autor vende bolsas plásticas.']] }, [
        ['La pregunta: ¿qué critica la caricatura?', { luz: [0] }],
        ['A le cree al personaje: confunde su voz con la del autor.', { luz: [1], nota: { 1: 'cree al personaje' } }],
        ['C toma una palabra del dibujo y le cambia el sentido.', { luz: [3], nota: { 3: 'misma palabra' } }],
        ['D inventa algo sobre el autor.', { luz: [4], nota: { 4: 'no está' } }],
        ['B ve el choque entre las bolsas y lo que dice.', { luz: [2], nota: { 2: 'ironía' } }],
      ], 'En un cómic, compara lo que dice el personaje con lo que muestra el dibujo.'),
      xpHaz('hoja', 'Mira la viñeta del hospital. ¿Qué expresa?', { modo: 'toca', figura: DIS.fig('vineta', ['Atención cinco estrellas.'], 'Pacientes en el piso del pasillo de un hospital; el gerente, sonriente, habla en un globo.', { esc: 'hospital', g: ['liso:der'] }), letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El hospital atiende muy bien.'], ['Una crítica a la mala atención del hospital.'], ['El gerente es médico.'], ['Todos los hospitales del país son malos.']], pista: 'Esa opción le cree al personaje o generaliza. Compara el globo con el dibujo.' }, 'Lo que dice el gerente choca con lo que se ve: es una crítica.')],
    cierre: 'En un cómic, lee las viñetas en orden, separa la voz del personaje de la del autor y busca la ironía.',
  });

  xpAmplia('icf-lc-discontinuo-3', {
    conecta: 'icf-lc-discontinuo-1',
    desde: [
      ['Desde cero: una página con muchas piezas',
        xpMira('dibujo', 'Antes de las palabras difíciles: una página de periódico mezcla **piezas**: titular, foto y texto. Cada una aporta algo.', { dib: pagina, v: {}, alto: 200 }, [
          ['En la lección de infografías viste que cada parte responde algo distinto.', {}],
          ['El titular resume la noticia en pocas palabras.', { t: 1 }],
          ['La foto deja ver lo que pasó.', { t: 1, f: 1 }],
          ['El texto explica con detalle y da los datos.', { t: 1, f: 1, c: 1 }],
          ['Juntas forman un texto mixto: parte continua y parte discontinua.', { t: 1, f: 1, c: 1 }],
        ], 'Un texto mixto junta piezas en fila (el texto) y piezas sueltas (titular, foto, tabla).'),
        xpHaz('hoja', 'Pon al margen la pieza que responde cada pregunta.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['la foto', 'el titular', 'la tabla'], meta: [1, 2, 0], paras: [['¿Qué pasó, en pocas palabras?'], ['¿Cuántos hubo cada año?'], ['¿Cómo se veía el lugar?']], pista: 'Alguna no va ahí: ¿resume, cuenta o muestra?' }, 'El titular resume, la tabla cuenta y la foto muestra.')],
    ],
    despues: [
      ['Más difícil: la foto que no prueba',
        xpMira('hoja', 'Un paso más: una foto muestra **un momento y un lugar**. No prueba lo que pasa en todas partes ni todo el tiempo.', { letras: ['pieza', 'a', 'b', 'c'], piezas: [DIS.pz('foto', ['Domingo en el barrio Las Flores'], { esc: 'cancha' }), null, null, null], paras: [['Foto: una cancha llena de niños jugando. Pie: «Domingo en el barrio Las Flores».'], ['Ese domingo había niños jugando en esa cancha.'], ['En la ciudad los niños juegan mucho.'], ['La cancha siempre está llena.']] }, [
          ['La foto muestra un domingo, en un barrio.', { luz: [0], nota: { 0: 'un momento' } }],
          ['La a se queda en lo que se ve.', { luz: [1], nota: { 1: 'alcanza' } }],
          ['La b salta de un barrio a toda la ciudad.', { luz: [2], tacha: [2], nota: { 2: 'generaliza' } }],
          ['La c salta de un día a siempre.', { luz: [3], tacha: [3], nota: { 3: 'absoluto' } }],
          ['El pie de foto dice el cuándo y el dónde: úsalo.', { luz: [0] }],
        ], 'Una foto vale para su momento y su lugar; lo demás dice de más.'),
        xpHaz('hoja', 'Mira la foto y su pie. **Tacha** las dos que dicen de más.', { modo: 'tacha', figura: DIS.fig('foto', ['Ruta 12, martes a las 3 de la tarde'], 'Foto de un bus vacío en la calle.', { esc: 'bus' }), letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Nadie usa la ruta 12.'], ['Ese martes, a esa hora, el bus iba vacío.'], ['Los buses de la ciudad andan vacíos.']], pista: 'Alguna de las tachadas se queda en lo que muestra la foto.' }, '«Nadie» y «los buses de la ciudad» van más allá de una foto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «De la noticia y la gráfica se puede concluir…». La buena **cabe en todas las piezas** a la vez.', { letras: ['piezas', 'A', 'B', 'C', 'D'], piezas: [DIS.pz('grupo', [], { partes: [DIS.pz('titular', ['Más turistas en el pueblo']), DIS.pz('barras', ['Turistas al año', 'Antes: 2 000', 'Ahora: 5 000'], { v: [2000, 5000], c: ['gris', 'bien'] }), DIS.pz('voz', ['Vendo más, pero el arriendo se me duplicó, dice una vendedora.'])] }), null, null, null, null], paras: [['Titular: «Más turistas en el pueblo». Gráfica: de 2 000 a 5 000 turistas en un año. Una vendedora: «Vendo más, pero el arriendo se me duplicó».'], ['A todos en el pueblo les fue mejor.'], ['La vendedora vende menos que antes.'], ['Llegaron más turistas, aunque no todo fue ganancia.'], ['Los turistas subieron el arriendo a propósito.']] }, [
        ['La pregunta: ¿qué se concluye de las tres piezas juntas?', { luz: [0] }],
        ['A choca con la voz de la vendedora: generaliza.', { luz: [1], nota: { 1: 'generaliza' } }],
        ['B dice lo contrario de lo que ella cuenta.', { luz: [2], nota: { 2: 'al revés' } }],
        ['D inventa una intención que nadie mencionó.', { luz: [4], nota: { 4: 'no está' } }],
        ['C cabe en el titular, en la gráfica y en la voz.', { luz: [3], nota: { 3: 'cabe en todo' } }],
      ], 'Prueba cada conclusión contra cada pieza: si una la contradice, descártala.'),
      xpHaz('hoja', 'Mira el titular, la foto y la voz. ¿Qué se concluye?', { modo: 'toca', figura: [DIS.fig('titular', ['El parque se renovó'], 'Titular de periódico en letras grandes.'), DIS.fig('foto', [], 'Foto del parque con juegos nuevos; a un lado, un abuelo de pie con bastón.', { esc: 'parque-nuevo' }), DIS.fig('voz', ['Quitaron las bancas y no tengo dónde sentarme, dice un abuelo.'], 'El abuelo habla en un globo.', { cara: 'triste' })], letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El parque quedó perfecto para todos.'], ['Hubo cambios que no sirvieron a todos.'], ['Al abuelo no le gustan los parques.'], ['El parque sigue igual.']], pista: 'Esa opción choca con alguna pieza. Pruébala con el titular, la foto y la voz.' }, 'Hay juegos nuevos, pero el abuelo perdió su banca.')],
    cierre: 'En un texto mixto, pregunta qué aporta cada pieza y escoge la conclusión que cabe en todas.',
  });
}
;
//#archivo js/explora-icf-lc-7.js
// Preicfes · Lectura Crítica, mundo 7 «Evaluar un Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-evalua-1', [
  ['Lo que se da por hecho',
    xpMira('hoja', 'Empecemos por la idea: un **supuesto** no se escribe, pero la idea lo necesita.', { letras: ['idea', 'a', 'b', 'c'], paras: [['Hay que poner más buses para que la gente deje el carro.'], ['Si hay más buses, la gente los usará.'], ['Los buses son grandes.'], ['La gente deja el carro por gusto.']] }, [
      ['Esta es la idea escrita.', { luz: [0], nota: { 0: 'lo dice' } }],
      ['Si esto no fuera cierto, la idea se cae.', { luz: [1], nota: { 1: 'lo supone' } }],
      ['Esto es cierto, pero la idea no lo necesita.', { luz: [2], tacha: [2] }],
      ['Esto tampoco hace falta para que funcione.', { luz: [3], tacha: [3] }],
      ['La prueba: niégalo y mira si la idea aguanta.', { luz: [0, 1] }],
    ], 'Supuesto: si lo niegas, la idea se cae.'),
    xpHaz('hoja', '«Regalen libros y los niños leerán más». Subraya el **supuesto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los libros son de papel.'], ['Los niños no leen porque no tienen libros.'], ['Los niños son pequeños.']], pista: 'Niega cada uno y mira cuál tumba la idea.' }, 'Si no leyeran por otra razón, regalar no bastaría.')],
  ['Para qué escribe',
    xpMira('hoja', 'Segunda idea: la **intención** es lo que el autor busca en ti.', { paras: [['«Vuelva a mirar su plato antes de botarlo».'], ['«En 2020 se botaron mil toneladas».'], ['«Ese plato lo sembró alguien como su abuelo».']] }, [
      ['Aquí invita a hacer algo.', { luz: [0], nota: { 0: 'mover a actuar' } }],
      ['Aquí informa con un dato.', { luz: [1], nota: { 1: 'informar' } }],
      ['Aquí busca que sientas.', { luz: [2], nota: { 2: 'conmover' } }],
      ['Todo junto: que no desperdicies comida.', { luz: [0, 1, 2] }],
      ['La intención es del texto completo, no de una frase.', {}],
    ], 'Pregunta qué haría un lector convencido.'),
    xpHaz('hoja', 'Un texto cuenta tres accidentes y termina: «¿Y usted, se abrochó?». Subraya la intención.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Narrar historias tristes'], ['Vender carros'], ['Que el lector use el cinturón']], pista: 'Mira a quién va dirigida la última pregunta.' }, 'Los relatos sirven para mover al lector.')],
  ['Recursos y honestidad',
    xpMira('hoja', 'Tercera idea: mira **con qué** convence y si **reconoce límites**.', { paras: [['Una anécdota de su vecina'], ['Una ironía: «claro, la culpa es del perro»'], ['«No sé si fue por eso»']] }, [
      ['La anécdota muestra un caso, no prueba todos.', { luz: [0], nota: { 0: 'muestra' } }],
      ['La ironía critica diciendo lo contrario.', { luz: [1], nota: { 1: 'critica' } }],
      ['Reconocer una duda da confianza.', { luz: [2], nota: { 2: 'honesto' } }],
      ['Quien nunca duda merece más revisión.', {}],
      ['El recurso no hace verdadera la idea.', { luz: [0, 1] }],
    ], 'Caso, ironía, duda: cada recurso tiene su efecto.'),
    xpHaz('hoja', 'Subraya la frase que **reconoce un límite**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Está probado sin discusión.'], ['Puede que influyera también el clima.'], ['Todos lo saben.']], pista: 'Busca la que deja una duda.' }, '«Puede que» admite otra explicación.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Desde que cerramos la ventana nadie se resfrió. La ventana era la culpable». Subraya el supuesto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Nada más cambió en ese tiempo.'], ['La ventana era de vidrio.'], ['Hacía calor.']], pista: 'Si otra cosa hubiera cambiado, ¿seguiría siendo la ventana?' }, 'Si cambió algo más, la ventana podría no ser la causa.')],
], 'Busca lo que supone, para qué escribe y con qué convence.');

xpLec('icf-lc-evalua-2', [
  ['¿Alcanza para decir eso?',
    xpMira('hoja', 'Empecemos por la idea: un enunciado es válido si su **respaldo alcanza**.', { letras: ['dato', 'a', 'b'], paras: [['12 personas tomaron té y 9 durmieron mejor.'], ['El té hace dormir a todo el mundo.'], ['En ese grupo, la mayoría durmió mejor.']] }, [
      ['Este es el respaldo: doce personas.', { luz: [0] }],
      ['«Todo el mundo» va mucho más allá.', { luz: [1], tacha: [1], nota: { 1: 'dice de más' } }],
      ['Esto es justo lo que se vio.', { luz: [2], nota: { 2: 'alcanza' } }],
      ['Y falta comparar con quien no tomó té.', { luz: [0] }],
      ['Pregunta: ¿cuántos, quiénes y comparados con qué?', {}],
    ], 'Cuántos, quiénes y comparados con qué.'),
    xpHaz('hoja', 'Se probó un champú en 8 amigas del fabricante. Subraya lo que **sí** se puede decir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Sirve para todas las mujeres.'], ['Es el mejor del mercado.'], ['Esas ocho personas dieron su opinión.']], pista: 'Busca lo que no va más allá de las ocho.' }, 'Pocas y elegidas: no alcanza para más.')],
  ['Trampas con nombre',
    xpMira('hoja', 'Segunda idea: hay **trampas** que parecen razones.', { paras: [['«Siempre se ha hecho así».'], ['«¿Qué va a saber ese muchacho?».'], ['«Si no es blanco, es negro».'], ['«Lo natural no daña».']] }, [
      ['La costumbre no prueba que sea bueno.', { luz: [0], nota: { 0: 'costumbre' } }],
      ['Atacar a quien habla no responde la idea.', { luz: [1], nota: { 1: 'ataque' } }],
      ['Hay más de dos opciones.', { luz: [2], nota: { 2: 'falsa elección' } }],
      ['El veneno de víbora es natural.', { luz: [3], nota: { 3: 'generaliza' } }],
      ['Con nombre se reconocen más rápido.', {}],
    ], 'Costumbre, ataque, falsa elección y generalización.'),
    xpHaz('hoja', 'Pon al margen la trampa de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['ataque', 'costumbre', 'falsa elección'], meta: [1, 2, 0], paras: [['Mi abuelo lo hacía y vivió noventa.'], ['O compras este celular o te quedas atrás.'], ['Usted ni siquiera terminó el colegio.']], pista: 'Alguna no va ahí: ¿mira al pasado, deja dos salidas o ataca a alguien?' }, 'Pasado, dos salidas y ataque.')],
  ['¿Quién habla?',
    xpMira('hoja', 'Tercera idea: revisa más a quien **tiene un interés**.', { letras: ['1', '2', '3'], paras: [['Vendedor: «Nuestro colchón cura la espalda».'], ['Estudio: «Se probó en 30; no se comparó».'], ['Letra gris: «Resultados pueden variar».']] }, [
      ['Quien vende gana si le crees.', { luz: [0], nota: { 0: 'interés' } }],
      ['Quien investiga dice sus límites.', { luz: [1], nota: { 1: 'límites' } }],
      ['La letra gris confiesa lo que la grande calla.', { luz: [2], nota: { 2: 'confiesa' } }],
      ['Tener interés no es mentir, pero exige revisar.', { luz: [0] }],
      ['Busca otra voz sin ese interés.', {}],
    ], 'Interés, límites y letra pequeña.'),
    xpHaz('hoja', 'Subraya la fuente que conviene revisar con **más** cuidado sobre una bebida.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La empresa que la fabrica'], ['Una nutricionista sin relación con ella'], ['Un estudio con grupo de comparación']], pista: '¿Quién gana si le creen?' }, 'La empresa tiene interés en que se venda.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Nadie ha probado que no funcione; entonces funciona». Subraya el error.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ataca a una persona.'], ['Que no se haya refutado no lo prueba.'], ['Usa la costumbre.']], pista: 'No tener prueba en contra no es tener prueba a favor.' }, 'La falta de prueba no es una prueba.')],
], 'Mide el respaldo, nombra la trampa y mira quién habla.');

xpLec('icf-lc-evalua-3', [
  ['Valores',
    xpMira('hoja', 'Empecemos por la idea: detrás de una postura hay un **valor**.', { letras: ['1', '2', '3'], paras: [['«Primero los que llegaron primero».'], ['«Primero los que más lo necesitan».'], ['«Que cada uno decida».']] }, [
      ['Aquí se valora el orden de llegada.', { luz: [0], nota: { 0: 'orden' } }],
      ['Aquí se valora la necesidad.', { luz: [1], nota: { 1: 'solidaridad' } }],
      ['Aquí, la libertad de cada quien.', { luz: [2], nota: { 2: 'libertad' } }],
      ['Nadie dijo la palabra: se nota en lo que pide.', {}],
      ['Dos personas pueden valorar cosas distintas sin mentir.', { luz: [0, 1] }],
    ], 'Mira qué pone primero: ese es su valor.'),
    xpHaz('hoja', '«Que paguen más los que más ganan». Subraya el valor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Libertad individual'], ['Justicia en el reparto'], ['Respeto a la tradición']], pista: '¿Qué quiere igualar?' }, 'Busca que la carga se reparta según lo que se tiene.')],
  ['Imágenes que delatan',
    xpMira('hoja', 'Segunda idea: una **comparación** muestra cómo se ve el mundo.', { paras: [['«La escuela es una fábrica».'], ['«La escuela es un jardín».'], ['«La escuela es una cancha».']] }, [
      ['Fábrica: produce cosas iguales.', { luz: [0], nota: { 0: 'resultados' } }],
      ['Jardín: cada uno crece a su paso.', { luz: [1], nota: { 1: 'cuidado' } }],
      ['Cancha: alguien gana y alguien pierde.', { luz: [2], nota: { 2: 'competencia' } }],
      ['La misma escuela, tres miradas.', { luz: [0, 1, 2] }],
      ['Pregunta qué destaca y qué esconde la imagen.', {}],
    ], 'La imagen destaca algo y esconde lo demás.'),
    xpHaz('hoja', '«El bosque es un banco de madera». Subraya lo que **esconde** esa imagen.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Que se puede vender'], ['Que tiene madera'], ['Que es hogar de seres vivos']], pista: 'Un banco guarda algo para gastar: ¿qué queda por fuera?' }, 'Lo muestra como dinero y calla la vida.')],
  ['Acuerdos y choques',
    xpMira('hoja', 'Tercera idea: dos textos pueden **coincidir** en un hecho y **chocar** en lo que proponen.', { paras: [['Uno: «Hubo injusticia. Pongan una placa».'], ['Otro: «Hubo injusticia. Quiten el busto».'], ['Coinciden en el hecho.'], ['Chocan en la salida.']] }, [
      ['El primero reconoce algo y propone.', { luz: [0] }],
      ['El segundo reconoce lo mismo.', { luz: [1] }],
      ['Ninguno niega el hecho.', { luz: [2], nota: { 2: 'acuerdo' } }],
      ['La diferencia está en qué hacer.', { luz: [3], nota: { 3: 'choque' } }],
      ['Antes de decir que se oponen, busca en qué están de acuerdo.', {}],
    ], 'Separa el hecho, el valor y la propuesta.'),
    xpHaz('hoja', 'Uno: «Hay ruido; multen». Otro: «Hay ruido; eduquen». Subraya en qué **coinciden**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['En que hay un problema'], ['En multar'], ['En educar']], pista: 'Mira la primera parte de cada frase.' }, 'Los dos ven el ruido; difieren en la salida.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Esos edificios viejos son arrugas: se ven mal, pero cuentan quién eres». Subraya lo que valora.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo nuevo'], ['La memoria de la ciudad'], ['El ahorro']], pista: '¿Qué dice que cuentan las arrugas?' }, 'Compara lo viejo con lo que cuenta la propia historia.')],
], 'Qué pone primero, qué imagen usa y en qué coincide con otros.');
;
//#archivo js/explora-icf-lc-7-pasos.js
// Preicfes · Lectura Crítica, mundo 7 «Evaluar un Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): supuesto, enunciado
// válido, muestra, valor y visión del mundo desde cero; luego supuesto frente a premisa, la muestra que no representa, la palabra que
// delata una mirada y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-evalua-1', {
    conecta: 'icf-lc-argumento-1',
    desde: [
      ['Desde cero: lo que se da por hecho',
        xpMira('hoja', 'Antes de las palabras difíciles: al hablar damos cosas **por hecho**. Si digo «lleva sombrilla», doy por hecho que va a llover.', { paras: [['«Lleva sombrilla».'], ['Lo que se da por hecho: va a llover.'], ['«Apúrate, que cierran».'], ['Lo que se da por hecho: el lugar cierra pronto.']] }, [
          ['En la lección de tesis viste que una tesis se apoya en razones.', {}],
          ['Algunas razones no se escriben: se dan por hechas.', {}],
          ['Nadie dijo «va a llover», pero el consejo lo necesita.', { luz: [0, 1], nota: { 1: 'supuesto' } }],
          ['Aquí tampoco se dice la hora, pero se supone que es pronto.', { luz: [2, 3], nota: { 3: 'supuesto' } }],
          ['Eso que se da por hecho y no se escribe es un supuesto.', {}],
        ], 'Supuesto: una idea que no se escribe, pero que la frase necesita para tener sentido.'),
        xpHaz('hoja', '«Ponte la chaqueta, que vamos a la finca de la abuela en el páramo». Subraya lo que se **supone**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La finca es grande.'], ['Allá hace frío.'], ['La chaqueta es azul.']], pista: 'Pregunta por qué alguien diría eso: ¿qué tiene que ser cierto?' }, 'Sin frío, el consejo de la chaqueta no tendría sentido.')],
    ],
    despues: [
      ['Más difícil: supuesto frente a premisa',
        xpMira('hoja', 'Un paso más: el supuesto **no está escrito**. Si la opción ya aparece en el texto, no es el supuesto: es una premisa.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El colegio debe tener psicóloga, porque muchos estudiantes están tristes.'], ['Muchos estudiantes están tristes.'], ['Una psicóloga puede ayudar a quien está triste.'], ['Las psicólogas ganan poco.']] }, [
          ['Arriba está el argumento completo.', { luz: [0] }],
          ['La a ya está escrita: es la premisa, no el supuesto.', { luz: [1], nota: { 1: 'premisa' } }],
          ['La b no está escrita, y sin ella la idea no tiene sentido.', { luz: [2], nota: { 2: 'supuesto' } }],
          ['Niégala: si no ayudara, ¿para qué pedirla?', { luz: [2] }],
          ['La c no hace falta para que la idea funcione.', { luz: [3], tacha: [3], nota: { 3: 'no hace falta' } }],
        ], 'El supuesto no está escrito; la premisa sí. Niega la opción: si la idea se cae, era el supuesto.'),
        xpHaz('hoja', '«Hay que poner más policías en la plaza, porque ahí roban mucho». Subraya el **supuesto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['En la plaza roban mucho.'], ['Con más policías robarían menos.'], ['La plaza es bonita.']], pista: 'Esa ya está escrita o no hace falta. Niega cada una y mira cuál tumba la idea.' }, 'Si más policías no cambiaran nada, la propuesta se caería.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «El autor da por sentado que…». La trampa es la opción que **ya está escrita** o la que es cierta pero no hace falta.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Para que los jóvenes lean más, la biblioteca debe prestar libros por celular».'], ['La biblioteca tiene libros.'], ['Los jóvenes usan el celular y leerían en él.'], ['Los jóvenes deben leer más.'], ['Todos los jóvenes odian los libros de papel.']] }, [
        ['La pregunta: ¿qué da por sentado el autor?', { luz: [0] }],
        ['A es cierta, pero no es lo que la propuesta necesita.', { luz: [1], nota: { 1: 'no hace falta' } }],
        ['C ya está escrita: es la meta del texto.', { luz: [3], nota: { 3: 'ya está' } }],
        ['D exagera con «todos» y «odian».', { luz: [4], nota: { 4: 'absoluto' } }],
        ['B: si no leyeran en el celular, la propuesta se cae.', { luz: [2], nota: { 2: 'supuesto' } }],
      ], 'Niega cada opción: la que tumba la idea es el supuesto.'),
      xpHaz('hoja', '«Si el colegio vende fruta en la tienda, los estudiantes comerán más sano». ¿Qué da por sentado el autor?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['La tienda del colegio es pequeña.'], ['Todos los estudiantes odian la fruta.'], ['El colegio tiene tienda.'], ['Si hay fruta a la venta, los estudiantes la comprarán.']], pista: 'Esa opción no hace falta, exagera o ya está escrita. Niega cada una: ¿cuál tumba la idea?' }, 'Si nadie la comprara, vender fruta no cambiaría nada.')],
    cierre: 'Busca lo que el texto da por hecho, para qué escribe y con qué recursos convence.',
  });

  xpAmplia('icf-lc-evalua-2', {
    conecta: 'icf-lc-argumento-2',
    desde: [
      ['Desde cero: qué es un enunciado válido',
        xpMira('hoja', 'Antes de las palabras difíciles: un **enunciado** es una frase que afirma algo. Es **válido** si lo que lo sostiene alcanza.', { paras: [['Enunciado: «Esta panadería hace el mejor pan del barrio».'], ['Respaldo 1: «Me gusta».'], ['Respaldo 2: «Diez vecinos probaron el pan de las cinco panaderías del barrio y ganó esta».']] }, [
          ['En la lección de fortalecer y debilitar viste que unas razones pesan más.', {}],
          ['Este es el enunciado: afirma algo.', { luz: [0], nota: { 0: 'enunciado' } }],
          ['«Me gusta» es un gusto: no alcanza para decir «el mejor».', { luz: [1], nota: { 1: 'no alcanza' } }],
          ['Comparar todas con varios vecinos sí se acerca.', { luz: [2], nota: { 2: 'alcanza más' } }],
          ['Válido no es lo mismo que cierto: es bien sostenido.', {}],
        ], 'Un enunciado es válido cuando su respaldo alcanza para lo que afirma.'),
        xpHaz('hoja', 'Enunciado: «El río más largo del país es el Magdalena». Subraya el respaldo que **alcanza**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo dijo un amigo.'], ['Un mapa oficial compara el largo de todos los ríos del país.'], ['Es un río muy famoso.']], pista: 'Ese respaldo es un rumor o una fama. Busca el que compara.' }, 'Para decir «el más largo» hay que comparar con todos.')],
    ],
    despues: [
      ['Más difícil: la muestra que no representa',
        xpMira('hoja', 'Un paso más: para hablar de **todos**, los que se preguntan deben parecerse a todos. Si no, la **muestra** no representa.', { paras: [['Se preguntó a 200 personas a la salida de un gimnasio.'], ['El 90 % dijo hacer ejercicio cada semana.'], ['Titular: «Casi todo el país hace ejercicio».']] }, [
          ['Muestra: el grupo al que se le pregunta.', { luz: [0], nota: { 0: 'muestra' } }],
          ['¿Dónde se preguntó? A la salida de un gimnasio.', { luz: [0] }],
          ['Ahí casi todos hacen ejercicio: el resultado era de esperar.', { luz: [1] }],
          ['El titular salta de ese grupo a todo el país.', { luz: [2], tacha: [2], nota: { 2: 'no representa' } }],
          ['Pregunta siempre a quién se preguntó y dónde.', {}],
        ], 'Una muestra representa si se parece al grupo completo; si no, la conclusión dice de más.'),
        xpHaz('hoja', 'Una encuesta hecha en un concierto de rock concluye que el rock es la música favorita de la ciudad. Subraya el problema.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hubo muchas preguntas.'], ['Solo se preguntó a gente que ya escogió ir al rock.'], ['El rock es ruidoso.']], pista: '¿A quién le preguntaron, y se parece a toda la ciudad?' }, 'Quien va a un concierto de rock no representa a toda la ciudad.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Por qué el enunciado no es válido?». Mira **cuántos**, **quiénes** y con qué se comparó.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Un estudiante usó una aplicación de inglés un mes y subió su nota. Concluye: «La aplicación mejora el inglés de cualquiera».'], ['Porque las aplicaciones son caras.'], ['Porque un solo caso no alcanza para hablar de cualquiera.'], ['Porque el inglés es difícil.'], ['Porque el estudiante mintió.']] }, [
        ['La pregunta: ¿por qué la conclusión no es válida?', { luz: [0] }],
        ['A habla del precio: no toca el respaldo.', { luz: [1], nota: { 1: 'no pesa' } }],
        ['C es una opinión sobre el inglés, no sobre la prueba.', { luz: [3], nota: { 3: 'no pesa' } }],
        ['D acusa sin pruebas: el texto no dice que mintiera.', { luz: [4], nota: { 4: 'no está' } }],
        ['B: de un solo caso no se salta a cualquiera.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Un enunciado no es válido si dice de más: pocos casos, muestra rara o sin comparar.'),
      xpHaz('hoja', '«En mi cuadra, tres familias compraron perro y están más felices. Tener perro hace feliz a toda familia». ¿Por qué no es válido?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Porque los perros comen mucho.'], ['Porque tres familias de una cuadra no alcanzan para toda familia.'], ['Porque las familias mienten.'], ['Porque los gatos son mejores.']], pista: 'Esa razón no toca el respaldo. Mira cuántos casos hay y a quiénes se aplica la conclusión.' }, 'Tres casos de una cuadra no sostienen un «toda familia».')],
    cierre: 'Mide el respaldo: cuántos, quiénes y comparados con qué. Si no alcanza, el enunciado dice de más.',
  });

  xpAmplia('icf-lc-evalua-3', {
    conecta: 'icf-lc-evalua-1',
    desde: [
      ['Desde cero: qué es un valor',
        xpMira('hoja', 'Antes de las palabras difíciles: un **valor** es algo que una persona considera importante: la salud, la familia, la libertad, el dinero.', { paras: [['Ana rechazó un trabajo mejor pagado para cuidar a su mamá.'], ['Pedro cambió de trabajo porque le pagaban el doble.']] }, [
          ['En la lección de supuestos viste que no todo se escribe.', {}],
          ['Los valores casi nunca se escriben: se notan en lo que se elige.', {}],
          ['Ana pone primero a su familia.', { luz: [0], nota: { 0: 'la familia' } }],
          ['Pedro pone primero el ingreso.', { luz: [1], nota: { 1: 'el dinero' } }],
          ['Ninguno miente: valoran cosas distintas.', { luz: [0, 1] }],
        ], 'Valor: lo que alguien pone primero. Se descubre mirando lo que elige.'),
        xpHaz('hoja', '«Prefiero un barrio con árboles, aunque quede lejos del trabajo». Subraya el valor que pone primero.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La cercanía'], ['La naturaleza'], ['El ahorro']], pista: '¿Qué escoge, aunque le cueste otra cosa?' }, 'Acepta quedar lejos con tal de tener árboles.')],
    ],
    despues: [
      ['Más difícil: la palabra que delata una mirada',
        xpMira('hoja', 'Un paso más: una sola palabra puede delatar cómo ve el mundo el autor: su **visión del mundo**.', { paras: [['Uno: «El gasto en bibliotecas es muy alto».'], ['Otro: «La inversión en bibliotecas es muy alta».']] }, [
          ['Los dos hablan de la misma plata.', { luz: [0, 1] }],
          ['«Gasto» hace pensar en plata que se va.', { luz: [0], nota: { 0: 'se pierde' } }],
          ['«Inversión» hace pensar en plata que vuelve con ganancia.', { luz: [1], nota: { 1: 'da fruto' } }],
          ['El primero ve las bibliotecas como una carga.', { luz: [0] }],
          ['El segundo, como algo que deja beneficios.', { luz: [1] }],
        ], 'La palabra escogida delata la visión del mundo: qué ve el autor como carga y qué como valor.'),
        xpHaz('hoja', 'Pon al margen cómo ve cada uno a los vendedores del andén.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['como un problema', 'como trabajadores'], meta: [0, 1], paras: [['«Los invasores del andén volvieron».'], ['«Los vendedores volvieron a su sitio de trabajo».']], pista: 'Alguno no va ahí: mira qué palabra usa cada uno para nombrarlos.' }, '«Invasores» los ve como problema; «sitio de trabajo», como trabajadores.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué valor defiende el autor?». La trampa es un valor bonito que el texto **no** pone primero.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Construir el estadio en el humedal sería un error. Las aves y el agua que guarda ese lugar no se reponen con ninguna obra».'], ['La diversión de los hinchas.'], ['La protección de la naturaleza.'], ['El progreso económico de la ciudad.'], ['La justicia entre ricos y pobres.']] }, [
        ['La pregunta: ¿qué valor defiende el autor?', { luz: [0] }],
        ['A habla del estadio, pero el autor no la defiende.', { luz: [1], nota: { 1: 'no la pone primero' } }],
        ['C es lo que el autor está dispuesto a dejar de lado.', { luz: [3], nota: { 3: 'lo deja de lado' } }],
        ['D es un valor importante, pero el texto no habla de eso.', { luz: [4], nota: { 4: 'no está' } }],
        ['B: lo que no se repone es lo que más le importa.', { luz: [2], nota: { 2: 'su valor' } }],
      ], 'El valor del autor es lo que prefiere cuando hay que escoger. Un valor bonito ajeno al texto es trampa.'),
      xpHaz('hoja', '«No quiero que mi hijo sea el mejor del salón; quiero que ayude al que se queda atrás». ¿Qué valor defiende el autor?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['La competencia'], ['La solidaridad'], ['La obediencia'], ['La riqueza']], pista: 'Esa opción es lo que el autor deja en segundo lugar o algo que no menciona.' }, 'Ayudar al que se queda atrás vale más que ganar.')],
    cierre: 'Mira qué pone primero el autor, qué palabras escoge y en qué coincide o choca con otros.',
  });
}
;
//#archivo js/explora-icf-lc-8.js
// Preicfes · Lectura Crítica, mundo 8 «Comparar Textos» (Explora, escena «hoja»). Parejas cortas propias.
xpLec('icf-lc-comparar-1', [
  ['Lo que comparten',
    xpMira('hoja', 'Empecemos por la idea: primero busca qué **comparten** dos textos.', { letras: ['1', '2', 'sí', 'no'], paras: [['Las bicicletas reducen el ruido y el humo.'], ['Mi bicicleta cruje, pero me lleva.'], ['Los dos hablan de bicicletas.'], ['Los dos hablan del humo.']] }, [
      ['El primero informa un efecto.', { luz: [0] }],
      ['El segundo cuenta algo personal.', { luz: [1] }],
      ['El tema es común.', { luz: [0, 1, 2], nota: { 2: 'vale en los dos' } }],
      ['El humo solo está en uno.', { luz: [3], tacha: [3] }],
      ['Para decir «los dos», debe estar en los dos.', {}],
    ], '«Los dos» exige encontrarlo en cada uno.'),
    xpHaz('hoja', 'T1: «Leer en voz alta une a la familia». T2: «Mi papá leía y todos callábamos». Subraya lo que vale en **los dos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Leer es obligatorio.'], ['Leer en voz alta reúne a la gente.'], ['El papá lee mal.']], pista: 'Busca la idea que puedas señalar en ambos.' }, 'Uno lo afirma y el otro lo muestra.')],
  ['Propósito y tono',
    xpMira('hoja', 'Segunda idea: el mismo tema puede tener **otro propósito** y **otro tono**.', { paras: [['«Hierva el agua cinco minutos».'], ['«Esa agua, dice mi tía, tiene más bichos que el circo».'], ['«El 30 % de los pozos no es potable».']] }, [
      ['Aquí se dan instrucciones.', { luz: [0], nota: { 0: 'instruir' } }],
      ['Aquí, en cambio, se bromea.', { luz: [1], nota: { 1: 'humor' } }],
      ['Aquí se informa con un dato.', { luz: [2], nota: { 2: 'informar' } }],
      ['Las tres hablan del agua.', { luz: [0, 1, 2] }],
      ['Pregunta qué busca cada uno en ti.', {}],
    ], 'Instruir, informar, divertir, convencer, conmover.'),
    xpHaz('hoja', 'Pon al margen el propósito de cada texto sobre un volcán.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['advertir', 'informar', 'conmover'], meta: [1, 2, 0], paras: [['Mide 5 321 metros y está activo.'], ['Abuela, tu casa quedó debajo de la ceniza.'], ['Si oye la sirena, salga de inmediato.']], pista: 'Alguna no va ahí: ¿da datos, hace sentir o avisa?' }, 'Datos, emoción y aviso.')],
  ['Cómo se relacionan',
    xpMira('hoja', 'Tercera idea: un texto puede **ejemplificar**, **ampliar**, **matizar** o **contradecir** a otro.', { letras: ['T1', 'a', 'b', 'c'], paras: [['Caminar hace bien.'], ['Doña Inés camina y ya no usa bastón.'], ['Caminar hace bien, salvo con calor extremo.'], ['Caminar no sirve para nada.']] }, [
      ['Esta es la idea del primero.', { luz: [0] }],
      ['Un caso la muestra.', { luz: [1], nota: { 1: 'ejemplifica' } }],
      ['Una condición la limita.', { luz: [2], nota: { 2: 'matiza' } }],
      ['Y esta la niega.', { luz: [3], nota: { 3: 'contradice' } }],
      ['Matizar no es contradecir: pone un límite.', { luz: [2] }],
    ], 'Ejemplifica, amplía, matiza o contradice.'),
    xpHaz('hoja', 'T1: «Las redes informan rápido». T2: «Rápido no siempre es cierto: verifique». Subraya la relación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['T2 ejemplifica a T1.'], ['T2 matiza a T1.'], ['T2 repite a T1.']], pista: '¿Niega que informen rápido o le pone un límite?' }, 'No lo niega: agrega una condición.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'T1: «El mural cubre una pared rota». T2: «Pintar no arregla grietas». Subraya lo que T2 le **objetaría** a T1.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Que taparla no resuelve el daño'], ['Que los murales son feos'], ['Que no hay paredes rotas']], pista: 'Usa la idea de T2 sobre lo que cuenta T1.' }, 'Cubrir no es reparar.')],
], 'Qué comparten, qué busca cada uno y cómo se relacionan.');

xpLec('icf-lc-comparar-2', [
  ['La tesis de cada uno',
    xpMira('hoja', 'Empecemos por la idea: di en una frase **qué propone** cada uno.', { letras: ['T1', 'T2', 'mal', 'bien'], paras: [['Cierren la pista: hace ruido.'], ['No la cierren: pónganle horario.'], ['T1 habla de ruido y T2 de horas.'], ['T1 pide cerrar; T2, regular.']] }, [
      ['El primero propone cerrar.', { luz: [0], nota: { 0: 'cerrar' } }],
      ['El segundo, poner horario.', { luz: [1], nota: { 1: 'regular' } }],
      ['Esto nombra temas, no tesis.', { luz: [2], tacha: [2] }],
      ['Esto sí compara lo que proponen.', { luz: [3], nota: { 3: 'compara tesis' } }],
      ['El ruido lo reconocen los dos.', { luz: [0, 1] }],
    ], 'Tesis contra tesis, no tema contra tema.'),
    xpHaz('hoja', 'T1: «Más tareas, más disciplina». T2: «Más juego, más curiosidad». Subraya la mejor comparación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Los dos hablan de niños.'], ['T1 es largo y T2 corto.'], ['T1 valora la disciplina y T2, la curiosidad.']], pista: 'Busca la que dice qué defiende cada uno.' }, 'Compara lo que cada uno pone primero.')],
  ['Cómo responde',
    xpMira('hoja', 'Segunda idea: un texto puede **conceder**, **refutar** o **atacar**.', { paras: [['«Es cierto que cuesta».'], ['«Pero ahorra en dos años».'], ['«Usted qué va a saber».'], ['«Su propio dato dice seis años».']] }, [
      ['Reconoce algo del otro.', { luz: [0], nota: { 0: 'concede' } }],
      ['Y responde con una razón.', { luz: [1], nota: { 1: 'refuta' } }],
      ['Esto habla de la persona.', { luz: [2], tacha: [2], nota: { 2: 'ataca' } }],
      ['Esto usa el dato del otro.', { luz: [3], nota: { 3: 'usa su dato' } }],
      ['Usar el dato del otro suele ser lo más fuerte.', { luz: [3] }],
    ], 'Conceder, refutar, atacar o usar su propio dato.'),
    xpHaz('hoja', 'Pon al margen qué hace cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['refuta', 'ataca', 'concede'], meta: [2, 0, 1], paras: [['Tiene razón en que es lejos.'], ['Pero el bus llega en diez minutos.'], ['Usted siempre se queja.']], pista: 'Alguna no va ahí: ¿acepta, responde o habla de la persona?' }, 'Acepta, responde y habla de la persona.')],
  ['Lo que nadie contestó',
    xpMira('hoja', 'Tercera idea: mira qué argumento **quedó sin respuesta**.', { letras: ['A1', 'A2', 'B'], paras: [['A: la obra da empleo.'], ['A: y acorta el viaje.'], ['B: el viaje se acorta solo seis años.']] }, [
      ['A dio dos razones.', { luz: [0, 1] }],
      ['B respondió la del viaje.', { luz: [2, 1], nota: { 1: 'respondida' } }],
      ['La del empleo sigue en pie.', { luz: [0], nota: { 0: 'sin respuesta' } }],
      ['Eso no prueba que A tenga razón en todo.', {}],
      ['Pero señala qué le falta a B.', { luz: [0] }],
    ], 'Pon cada razón con su respuesta: mira cuál quedó sola.'),
    xpHaz('hoja', 'A: «El perro cuida y acompaña». B: «Una alarma cuida igual». Subraya lo que B **no** respondió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que cuida'], ['Que acompaña'], ['Que ladra']], pista: 'Empareja cada razón con su respuesta.' }, 'La alarma no acompaña: esa razón quedó en pie.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'T1: «El zoológico educa: vienen mil niños». T2: «Vienen, comen helado y se van». Subraya qué hace T2.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Acepta el dato y niega lo que T1 concluye.'], ['Niega que vengan niños.'], ['Apoya la conclusión de T1.']], pista: '¿Discute que vengan o que aprendan?' }, 'Reconoce que vienen, pero no que eso eduque.')],
], 'Tesis, respuesta y lo que quedó sin contestar.');
;
//#archivo js/explora-icf-lc-8-pasos.js
// Preicfes · Lectura Crítica, mundo 8 «Comparar Textos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): comparar, propósito y
// postura desde cero; luego ampliar frente a ejemplificar, qué le respondería un autor al otro y las trampas del examen (matizar no
// es contradecir, invertir las posturas, darle a uno la idea del otro). Parejas breves propias.
{
  xpAmplia('icf-lc-comparar-1', {
    conecta: 'icf-lc-evalua-3',
    desde: [
      ['Desde cero: leer dos textos a la vez',
        xpMira('hoja', 'Antes de las palabras difíciles: comparar dos textos es como comparar dos fotos del mismo sitio: qué se repite y qué cambia.', { letras: ['T1', 'T2'], paras: [['«La plaza de mercado abre a las cinco y vende frutas de la región».'], ['«Desde niña voy a la plaza con mi abuela; huele a guayaba y a café».']] }, [
          ['En la lección de valores viste que dos textos pueden coincidir y chocar.', {}],
          ['Primero busca el tema: los dos hablan de la plaza.', { luz: [0, 1], nota: { 0: 'la plaza', 1: 'la plaza' } }],
          ['T1 informa: horarios y productos.', { luz: [0], nota: { 0: 'informa' } }],
          ['T2 cuenta un recuerdo: olores y la abuela.', { luz: [1], nota: { 1: 'recuerda' } }],
          ['Mismo tema, distinto propósito: eso ya es comparar.', {}],
        ], 'Comparar es buscar el tema común y ver qué hace distinto cada texto.'),
        xpHaz('hoja', 'T1: «El café colombiano se vende en muchos países». T2: «El tinto de mi papá a las cinco despierta la casa». Subraya lo que comparten.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Hablan del café.'], ['Dan cifras.'], ['Hablan del papá.']], pista: 'Esa solo está en uno. Busca lo que puedas señalar en los dos.' }, 'El café está en los dos; el papá, solo en uno.')],
    ],
    despues: [
      ['Más difícil: ampliar o ejemplificar',
        xpMira('hoja', 'Un paso más: cuando dos textos van del mismo lado, mira si el segundo **muestra un caso** o **agrega algo nuevo**.', { letras: ['T1', 'a', 'b', 'c'], paras: [['«Caminar media hora al día protege el corazón».'], ['«Mi tío camina cada mañana y su médico lo felicitó».'], ['«Además, caminar mejora el ánimo».'], ['«Caminar media hora es bueno para el corazón».']] }, [
          ['Arriba está la idea de T1.', { luz: [0] }],
          ['La a es un caso de lo que dice T1: ejemplifica.', { luz: [1], nota: { 1: 'ejemplifica' } }],
          ['La b suma un beneficio nuevo: amplía.', { luz: [2], nota: { 2: 'amplía' } }],
          ['La c solo repite T1 con otras palabras.', { luz: [3], nota: { 3: 'repite' } }],
          ['Ninguna contradice: todas van del mismo lado.', { luz: [1, 2, 3] }],
        ], 'Ejemplificar: un caso de lo mismo. Ampliar: algo nuevo del mismo lado. Repetir: lo mismo dicho distinto.'),
        xpHaz('hoja', 'T1: «Leer en voz alta mejora la pronunciación». Pon al margen qué hace cada texto con T1.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['repite', 'ejemplifica', 'amplía'], meta: [1, 2, 0], paras: [['«Mi hija lee cuentos en voz alta y ya no se traba».'], ['«Además, leer en voz alta ayuda a recordar».'], ['«Leer en voz alta hace que uno pronuncie mejor».']], pista: 'Alguno no va ahí: ¿es un caso, algo nuevo o lo mismo?' }, 'La hija es un caso, recordar es algo nuevo y la última repite.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué relación hay entre el texto 1 y el texto 2?». Las trampas confunden **matizar** con contradecir.', { letras: ['textos', 'A', 'B', 'C', 'D'], paras: [['T1: «Las vacunas protegen a los niños». T2: «Las vacunas protegen, pero hay que ponerlas a tiempo».'], ['T2 contradice a T1.'], ['T2 matiza a T1: le agrega una condición.'], ['T2 repite a T1.'], ['T2 no habla del mismo tema.']] }, [
        ['La pregunta: ¿qué relación hay entre T1 y T2?', { luz: [0] }],
        ['A falla: T2 no niega que las vacunas protejan.', { luz: [1], nota: { 1: 'no niega' } }],
        ['C falla: T2 agrega algo que T1 no dice.', { luz: [3], nota: { 3: 'agrega' } }],
        ['D falla: los dos hablan de vacunas.', { luz: [4], nota: { 4: 'mismo tema' } }],
        ['B: «pero hay que…» pone una condición. Eso es matizar.', { luz: [2], nota: { 2: 'matiza' } }],
      ], 'Contradecir niega; matizar acepta y pone un límite; ampliar agrega; ejemplificar muestra un caso.'),
      xpHaz('hoja', 'T1: «El reciclaje reduce la basura». T2: «En mi conjunto separamos todo y el camión ya lleva la mitad de bolsas». ¿Qué relación hay?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['T2 contradice a T1.'], ['T2 matiza a T1.'], ['T2 da un caso que ejemplifica a T1.'], ['T2 cambia de tema.']], pista: 'Esa relación no encaja: ¿T2 niega, pone un límite o muestra un caso?' }, 'El conjunto es un caso de lo que dice T1.')],
    cierre: 'Busca el tema común, el propósito de cada uno y si uno ejemplifica, amplía, matiza o contradice al otro.',
  });

  xpAmplia('icf-lc-comparar-2', {
    conecta: 'icf-lc-comparar-1',
    desde: [
      ['Desde cero: qué es una postura',
        xpMira('hoja', 'Antes de las palabras difíciles: una **postura** es el lado en que se pone alguien frente a un asunto: a favor, en contra o con condiciones.', { paras: [['Asunto: ¿uniforme obligatorio en el colegio?'], ['Laura: «Sí, así nadie se fija en la ropa».'], ['Tomás: «No, cada uno debe vestirse como quiera».'], ['Sara: «Sí, pero solo para las salidas».']] }, [
          ['En la lección de dos textos viste que uno puede matizar al otro.', {}],
          ['Este es el asunto que se discute.', { luz: [0], nota: { 0: 'asunto' } }],
          ['Laura está a favor y da su razón.', { luz: [1], nota: { 1: 'a favor' } }],
          ['Tomás está en contra.', { luz: [2], nota: { 2: 'en contra' } }],
          ['Sara acepta, con una condición: matiza.', { luz: [3], nota: { 3: 'con condición' } }],
          ['Cada postura tiene su tesis y sus razones.', {}],
        ], 'Postura: el lado de cada uno frente al asunto. Puede ser a favor, en contra o con condiciones.'),
        xpHaz('hoja', 'Asunto: ¿cerrar la calle los sábados para el mercado? Pon al margen la postura de cada voz.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['con condición', 'en contra', 'a favor'], meta: [2, 0, 1], paras: [['«Sí, se mueve la economía».'], ['«Sí, pero solo hasta mediodía».'], ['«No, la ambulancia no podría pasar».']], pista: 'Alguno no va ahí: busca «sí», «sí, pero» y «no».' }, '«Sí» apoya, «sí, pero» pone condición y «no» se opone.')],
    ],
    despues: [
      ['Más difícil: qué le respondería uno al otro',
        xpMira('hoja', 'Un paso más: a veces hay que imaginar **qué le diría** un autor al otro. Usa la idea del primero contra lo que dice el segundo.', { letras: ['T1', 'T2', 'a', 'b'], paras: [['«Hay que construir más vías para acabar el trancón».'], ['«Más vías atraen más carros; el trancón vuelve».'], ['T2 le diría a T1: las vías nuevas se llenarán pronto.'], ['T2 le diría a T1: hay que hacer vías más anchas.']] }, [
          ['T1 propone una salida: más vías.', { luz: [0], nota: { 0: 'propone' } }],
          ['T2 da una razón que choca con esa salida.', { luz: [1], nota: { 1: 'su idea' } }],
          ['La a usa la idea de T2 contra la propuesta de T1.', { luz: [2], nota: { 2: 'responde' } }],
          ['La b le da la razón a T1: invierte la postura de T2.', { luz: [3], tacha: [3], nota: { 3: 'al revés' } }],
          ['Primero di la tesis de cada uno; después, cómo chocan.', {}],
        ], 'Para saber qué respondería un autor, aplica su idea a lo que propone el otro.'),
        xpHaz('hoja', 'T1: «Multar a quien bote basura limpiará el río». T2: «La gente bota basura porque el camión no pasa». ¿Qué le diría T2 a T1?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Que sin camión, las multas no bastan.'], ['Que las multas deben ser más altas.'], ['Que el río es muy largo.']], pista: 'Esa respuesta no usa la idea de T2. ¿Qué dice T2 que causa la basura?' }, 'Si la causa es el camión, multar no resuelve el problema.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿En qué coinciden los dos autores?» o «¿qué diría el autor 2 del autor 1?». Hay trampas que invierten las posturas.', { letras: ['textos', 'A', 'B', 'C', 'D'], paras: [['T1: «El festival del río debe cancelarse: deja toneladas de basura». T2: «La basura es un problema, sí; pongamos canecas en vez de cancelarlo».'], ['Los dos quieren cancelar el festival.'], ['Coinciden en que hay un problema de basura, no en la salida.'], ['T2 niega que haya basura.'], ['T1 propone poner canecas.']] }, [
        ['La pregunta: ¿en qué coinciden y en qué no?', { luz: [0] }],
        ['A invierte la postura de T2: él no quiere cancelar.', { luz: [1], nota: { 1: 'invierte' } }],
        ['C contradice el «sí» de T2: él acepta el problema.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D le da a T1 la propuesta de T2.', { luz: [4], nota: { 4: 'cambia el dueño' } }],
        ['B separa el hecho común de las salidas distintas.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Separa en cada texto el hecho, la postura y la salida: así ves en qué coinciden y en qué chocan.'),
      xpHaz('hoja', 'T1: «Madrugar a entrenar forma el carácter». T2: «Forma el carácter, sí, pero entrenar cansado causa lesiones». ¿En qué coinciden?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['En que hay que madrugar.'], ['En que entrenar puede formar el carácter.'], ['En que entrenar siempre causa lesiones.'], ['En que el carácter no importa.']], pista: 'Esa opción le da a uno la idea del otro o exagera. Busca lo que aceptan los dos.' }, 'El «sí» de T2 acepta lo del carácter; difieren en lo demás.')],
    cierre: 'Di la tesis de cada uno, cómo responde el otro y qué quedó sin contestar.',
  });
}
;
//#archivo js/explora-icf-sc.js
// Preicfes · Sociales y Ciudadanas, mundo 1 «Constitución y Estado» (Explora, escena «hoja»). Casos cortos propios.
xpLec('icf-sc-constitucion-1', [
  ['Estado social de derecho',
    xpMira('hoja', 'Empecemos por la idea: el artículo 1 dice que Colombia es un Estado **social** y **de derecho**.', { paras: [['Un gobernador quiere cerrar una emisora que lo critica.'], ['Ninguna ley se lo permite.'], ['En un pueblo no hay agua potable.'], ['El Estado tiene que buscar cómo llevarla.']] }, [
      ['El gobernador quiere hacer su voluntad.', { luz: [0] }],
      ['No puede: todos, también él, están bajo la ley.', { luz: [0, 1], nota: { 1: 'de derecho' } }],
      ['Ahora otro caso: falta algo básico para vivir.', { luz: [2] }],
      ['No basta con no estorbar: el Estado debe garantizarlo.', { luz: [2, 3], nota: { 3: 'social' } }],
      ['De derecho pone límites; social pone deberes.', {}],
    ], 'De derecho: todos bajo la ley. Social: el Estado garantiza vida digna.'),
    xpHaz('hoja', 'Pon al margen qué parte de la definición se ve en cada caso.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['social', 'de derecho'], meta: [1, 0], paras: [['Una ministra debe obedecer un fallo.'], ['Se crea un subsidio para ancianos pobres.']], pista: 'Pregunta si el caso pone un límite al poder o atiende una necesidad.' }, 'Obedecer el fallo es un límite; el subsidio, un deber social.')],
  ['Tres ramas',
    xpMira('hoja', 'Segunda idea: el poder se **divide** para que nadie lo tenga todo.', { paras: [['El Congreso aprueba una ley de bosques.'], ['El presidente la hace cumplir.'], ['Un juez resuelve la pelea por un bosque.']] }, [
      ['Hacer las leyes: rama legislativa.', { luz: [0], nota: { 0: 'legislativa' } }],
      ['Gobernar y hacerlas cumplir: rama ejecutiva.', { luz: [1], nota: { 1: 'ejecutiva' } }],
      ['Resolver conflictos según la ley: rama judicial.', { luz: [2], nota: { 2: 'judicial' } }],
      ['Gobernadores y alcaldes también son de la ejecutiva.', { luz: [1] }],
      ['Si uno hiciera las tres cosas, nadie podría frenarlo.', {}],
    ], 'Legislativa hace leyes, ejecutiva gobierna, judicial decide conflictos.'),
    xpHaz('hoja', 'Pon al margen la rama de cada uno.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['judicial', 'legislativa', 'ejecutiva'], meta: [2, 0, 1], paras: [['Una alcaldesa abre un centro de salud.'], ['Un magistrado niega una demanda.'], ['Una senadora propone una ley.']], pista: 'Mira el verbo: ¿gobierna, decide un conflicto o propone leyes?' }, 'El verbo de cada oración dice la rama.')],
  ['Los que vigilan',
    xpMira('hoja', 'Tercera idea: fuera de las ramas hay **órganos de control** que vigilan.', { paras: [['¿Se gastó bien el dinero público?'], ['¿Un funcionario incumplió su deber?'], ['¿Quién ayuda a un ciudadano a reclamar?']] }, [
      ['La Contraloría sigue el dinero público.', { luz: [0], nota: { 0: 'Contraloría' } }],
      ['La Procuraduría investiga la conducta de los funcionarios.', { luz: [1], nota: { 1: 'Procuraduría' } }],
      ['La Defensoría y las personerías acompañan al ciudadano.', { luz: [2], nota: { 2: 'Defensoría' } }],
      ['No hacen leyes ni gobiernan: vigilan a quienes lo hacen.', {}],
      ['Dinero, conducta y derechos: tres preguntas distintas.', { luz: [0, 1, 2] }],
    ], 'Contraloría: dinero. Procuraduría: conducta. Defensoría: derechos.'),
    xpHaz('hoja', 'Subraya el caso que le toca a la **Contraloría**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un inspector maltrata a una usuaria.'], ['Se pagó una cancha que no existe.'], ['Una vecina no sabe cómo pedir una cita.']], pista: 'Busca el caso donde se siguió mal el rastro del dinero.' }, 'El rastro del dinero público es de la Contraloría.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un alcalde quiere contratar una obra sin permiso del concejo. Subraya la **mejor** razón para impedirlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['La obra es fea.'], ['El concejo es más popular.'], ['Nadie debe decidir solo sobre el dinero público.']], pista: 'Esa es un gusto o una comparación. Busca la razón que habla de repartir el poder.' }, 'La división del poder es lo que está en juego.')],
], 'Todos bajo la ley, con deberes sociales, poder dividido y alguien que vigile.');

xpLec('icf-sc-constitucion-2', [
  ['¿De quién es el derecho?',
    xpMira('hoja', 'Empecemos por la idea: antes de escoger la herramienta, mira **de quién** es el derecho.', { paras: [['A Luis no le entregan su medicina.'], ['Le niegan la matrícula por su religión.'], ['Una fábrica envenena el aire del barrio.'], ['Privatizan el andén de una calle.']] }, [
      ['La salud y la vida de una persona: derecho fundamental.', { luz: [0], nota: { 0: 'fundamental' } }],
      ['La igualdad y la educación también.', { luz: [1], nota: { 1: 'fundamental' } }],
      ['El aire es de todos a la vez: derecho colectivo.', { luz: [2], nota: { 2: 'colectivo' } }],
      ['El espacio público también es de todos.', { luz: [3], nota: { 3: 'colectivo' } }],
      ['Si al resolverlo ganan todos por igual, es colectivo.', {}],
    ], 'Fundamental: de cada persona. Colectivo: de todos a la vez.'),
    xpHaz('hoja', 'Subraya los **dos** casos de derechos colectivos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 3], paras: [['Talan el único bosque del municipio.'], ['A Eva la despiden por enfermarse.'], ['Detienen a Iván sin orden.'], ['Cierran la plaza para un negocio.']], pista: 'Alguno le pasa a una sola persona. Busca lo que es de todos.' }, 'El bosque y la plaza son de todos.')],
  ['Las herramientas',
    xpMira('hoja', 'Segunda idea: cada problema tiene su **mecanismo**.', { paras: [['Pedir una respuesta a una autoridad.'], ['Proteger un derecho fundamental.'], ['Proteger un derecho colectivo.'], ['Exigir que se cumpla una norma.'], ['Defender la libertad de un detenido.']] }, [
      ['Para pedir respuesta: derecho de petición.', { luz: [0], nota: { 0: 'petición' } }],
      ['Para lo fundamental: acción de tutela.', { luz: [1], nota: { 1: 'tutela' } }],
      ['Para lo de todos: acción popular.', { luz: [2], nota: { 2: 'popular' } }],
      ['Si la norma existe y la ignoran: acción de cumplimiento.', { luz: [3], nota: { 3: 'cumplimiento' } }],
      ['Si alguien está preso ilegalmente: habeas corpus.', { luz: [4], nota: { 4: 'habeas corpus' } }],
    ], 'Respuesta, derecho fundamental, derecho de todos, norma o libertad.'),
    xpHaz('hoja', 'Pon al margen el mecanismo de cada caso.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['acción popular', 'derecho de petición', 'tutela'], meta: [2, 0, 1], paras: [['Le niegan una operación urgente.'], ['Botan escombros en la laguna.'], ['Quiere saber cuánto costó una obra.']], pista: 'Pregunta si es de una persona, de todos o si solo busca una respuesta.' }, 'Vida de alguien, laguna de todos y una pregunta.')],
  ['La tutela y su condición',
    xpMira('hoja', 'Tercera idea: la tutela es rápida, pero **no sirve para todo**.', { paras: [['La pone cualquier persona, sin abogado.'], ['El juez decide en diez días como máximo.'], ['Procede si no hay otro medio eficaz.'], ['O para evitar un daño que no se puede reparar.']] }, [
      ['La puede poner cualquiera: no necesita abogado.', { luz: [0], nota: { 0: 'quién' } }],
      ['Y el juez la decide en diez días, a lo sumo.', { luz: [1], nota: { 1: 'cuándo' } }],
      ['Pero solo si no hay otro camino eficaz.', { luz: [2], nota: { 2: 'condición' } }],
      ['O si el daño no da espera y hay que actuar ya.', { luz: [3] }],
      ['Cobrar una deuda, por ejemplo, tiene otro camino.', {}],
    ], 'Tutela: derecho fundamental en juego y ningún otro medio eficaz.'),
    xpHaz('hoja', '**Tacha** los dos casos en los que la tutela **no** es el camino.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['Le suspenden una quimioterapia.'], ['Un amigo no le paga un préstamo.'], ['El vecino le vendió un carro dañado.'], ['No dejan entrar a un niño al colegio por su pelo.']], pista: 'Alguna de las tachadas toca la vida, la salud o la igualdad.' }, 'Deudas y compras tienen otros jueces y otros caminos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Una ley ordena publicar los contratos y la alcaldía no lo hace. Subraya el mecanismo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Habeas corpus'], ['Acción de tutela'], ['Acción de cumplimiento'], ['Derecho al voto']], pista: 'Ya hay una norma: lo que falta no es un derecho nuevo.' }, 'La norma existe; se exige que se cumpla.')],
], 'De quién es el derecho, qué se reclama y si hay otro camino: ahí sale la herramienta.');
;
//#archivo js/explora-icf-sc-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 1 «Constitución y Estado», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Plaza de una ciudad: capitolio, la Constitución en papel viejo y gente; v elige qué aparece.
  const plaza = v => X.foto((v.cap ? X.edificio(262, 166, 120, 'capitolio') : '') +
    (v.doc ? X.documento(14, 14, 132, 92, ['Art. 1: Estado social', 'Art. 113: ramas'], { titulo: 'Constitución', sello: '1991' }) : '') +
    (v.gente ? X.persona(56, 178, 0.8, '#3f6fb5') + X.persona(96, 180, 0.85, '#3f9b6a') + X.persona(172, 178, 0.82, '#b5493f', v.cartel ? { cartel: v.cartel } : {}) : '') +
    (v.r ? X.rot(170, 194, v.r, 'oscuro') : ''), 204, 'ciudad');
  // Un hospital, una persona que reclama y la carta con que reclama.
  const reclamo = v => X.foto((v.hosp ? X.edificio(250, 166, 130, 'hospital') : '') +
    (v.pers ? X.persona(120, 180, 0.9, '#7a4fb5', v.cartel ? { cartel: v.cartel } : {}) : '') +
    (v.doc ? X.documento(12, 18, 96, 84, ['Señores:', 'pido mi', 'medicina.'], { titulo: 'Carta' }) : '') +
    (v.r ? X.rot(170, 194, v.r, 'oscuro') : ''), 204, 'ciudad');

  xpAmplia('icf-sc-constitucion-1', {
    conecta: 'icf-sc-bases-3',
    desde: [
      ['Desde cero: el Estado y su Constitución',
        xpMira('dibujo', 'Antes de las palabras difíciles: un **Estado** es un país organizado, y la **Constitución**, su reglamento más alto.', { dib: plaza, v: {}, alto: 204 }, [
          ['En la lección anterior viste que un Estado junta territorio, gente y autoridades.', { cap: 1 }],
          ['La gente vive en el territorio y elige a muchas de esas autoridades.', { cap: 1, gente: 1 }],
          ['Las reglas más altas del país están escritas en un papel: la Constitución.', { cap: 1, gente: 1, doc: 1 }],
          ['La de Colombia es de 1991 y reemplazó a la de 1886.', { cap: 1, gente: 1, doc: 1, r: 'Constitución de 1991' }],
          ['Es como el reglamento de un torneo: obliga a jugadores y también a árbitros.', { cap: 1, gente: 1, doc: 1, cartel: 'Reglas' }],
        ], 'Estado: territorio, gente y autoridades. Constitución: las reglas más altas, que obligan a todos.'),
        xpHaz('hoja', 'Subraya lo que la **Constitución** sí hace.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fija reglas que obligan a todos, también a los gobernantes.'], ['Dice cuál es el mejor equipo de fútbol del país.'], ['Cambia sola cada vez que llega un presidente nuevo.']], pista: 'Piensa en el reglamento del torneo: ¿a quién obliga y quién lo cambia a su antojo?' }, 'Las reglas más altas obligan a todos y no cambian al gusto de nadie.')],
    ],
    despues: [
      ['Más difícil: ramas y control en un mismo caso',
        xpMira('hoja', 'Un paso más: en un caso real aparecen **varios** actores a la vez, y cada uno hace solo su parte.', { paras: [['El Congreso aprueba dinero para computadores de colegios.'], ['El Ministerio firma el contrato y los reparte.'], ['La Contraloría encuentra que se pagaron caros.'], ['Un juez condena al contratista por fraude.']] }, [
          ['Primero se aprueba el gasto: eso lo hace la rama legislativa.', { luz: [0], nota: { 0: 'legislativa' } }],
          ['Firmar y repartir es gobernar: rama ejecutiva.', { luz: [1], nota: { 1: 'ejecutiva' } }],
          ['Revisar si el dinero rindió es del órgano de control.', { luz: [2], nota: { 2: 'control' } }],
          ['Castigar un delito lo decide un juez: rama judicial.', { luz: [3], nota: { 3: 'judicial' } }],
          ['Trampa común: creer que la Contraloría castiga delitos. Ella revisa el dinero.', { luz: [2] }],
        ], 'En un mismo caso, cada actor hace solo su parte: aprobar, ejecutar, vigilar o juzgar.'),
        xpHaz('hoja', 'Un gobernador firma un decreto que choca con una ley. Subraya quién puede **anularlo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La Contraloría, porque vigila el dinero.'], ['Un juez, porque decide si el decreto respeta las normas de arriba.'], ['Otro gobernador, porque tiene el mismo cargo.']], pista: 'Anular por chocar con una norma es resolver un conflicto según la ley. ¿Qué rama hace eso?' }, 'Decidir si una norma choca con otra es tarea de los jueces.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'El examen no pide recitar el artículo: te da una **propuesta** y pregunta qué principio se afecta.', { letras: ['A', 'B', 'C', 'D'], paras: [['La separación de poderes, porque el gobierno controlaría a los jueces.'], ['El Estado social, porque los jueces ganarían menos.'], ['La descentralización, porque hay jueces en las regiones.'], ['Ninguno, porque el presidente fue elegido por la mayoría.']] }, [
          ['La propuesta: el presidente nombra y retira jueces cuando quiera.', {}],
          ['Esta usa una palabra real, pero el sueldo no es lo que cambia. Trampa.', { luz: [1], nota: { 1: 'no responde' } }],
          ['Esta suena técnica y no tiene nada que ver con el caso.', { luz: [2], nota: { 2: 'fuera de tema' } }],
          ['Esta acepta todo por venir de la mayoría: ni ella está sobre la Constitución.', { luz: [3], nota: { 3: 'autoridad' } }],
          ['Si el que gobierna también manda a los jueces, nadie lo frena.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Busca qué cambia de verdad en la propuesta y descarta lo que solo suena bien.'),
      xpHaz('hoja', 'Un concejo aprueba que el alcalde gaste sin rendir cuentas a nadie. Subraya lo que más se **debilita**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La rama judicial, porque los jueces trabajarían menos.'], ['La democracia, porque el concejo fue elegido.'], ['El control, porque nadie revisaría el gasto público.'], ['El Estado social, porque el alcalde ayuda a los pobres.']], pista: 'Pregunta qué deja de pasar si nadie pide cuentas del dinero. Una opción dice algo cierto que no responde.' }, 'Sin rendir cuentas, nadie vigila el dinero público.')],
    cierre: 'Estado bajo la ley y con deberes sociales; tres ramas que se reparten el poder y órganos que vigilan.',
  });

  xpAmplia('icf-sc-constitucion-2', {
    conecta: 'icf-sc-constitucion-1',
    desde: [
      ['Desde cero: qué es un derecho',
        xpMira('dibujo', 'Desde el principio: un **derecho** no es un favor. Es algo que te deben respetar o garantizar.', { dib: reclamo, v: {}, alto: 204 }, [
          ['En la lección de las ramas viste que todos, también el Estado, están bajo la ley.', { hosp: 1 }],
          ['Esa ley te reconoce derechos: cosas que te deben dar o respetar.', { hosp: 1 }],
          ['Si no te entregan la medicina que necesitas, se afecta tu derecho a la salud.', { hosp: 1, pers: 1 }],
          ['Un mecanismo es la herramienta para reclamarlo, como una carta o una demanda corta.', { hosp: 1, pers: 1, doc: 1 }],
          ['Es como la garantía de un celular: dice a dónde ir si algo falla.', { hosp: 1, pers: 1, doc: 1, cartel: 'Mi salud', r: 'derecho + mecanismo' }],
        ], 'Derecho: lo que te deben respetar o dar. Mecanismo: la herramienta para reclamarlo.'),
        xpHaz('hoja', 'Subraya lo que es un **derecho**, no un favor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que el alcalde te salude en la calle.'], ['Estudiar la primaria gratis en un colegio del Estado.'], ['Que te inviten a la fiesta de la cuadra.']], pista: 'Un favor depende del gusto de otro. Busca lo que el Estado te debe aunque no le caigas bien.' }, 'La educación básica en colegios del Estado es un derecho, no un regalo.')],
    ],
    despues: [
      ['Más difícil: una herramienta lleva a otra',
        xpMira('hoja', 'Un paso más: a veces una herramienta **no funciona** y se pasa a otra.', { paras: [['Ana pide por escrito copia de su historia clínica.'], ['Pasan tres semanas y nadie le responde.'], ['Sin esa copia no le programan una cirugía.'], ['Pone una tutela por su derecho de petición y su salud.']] }, [
          ['Primero usa el derecho de petición: pide algo por escrito.', { luz: [0], nota: { 0: 'petición' } }],
          ['La ley da un plazo corto para responder, y ese plazo ya pasó.', { luz: [1], nota: { 1: 'sin respuesta' } }],
          ['Ahora, además, su salud está en riesgo.', { luz: [2] }],
          ['Que no respondan una petición viola un derecho fundamental: cabe la tutela.', { luz: [3], nota: { 3: 'tutela' } }],
          ['Trampa común: pensar que la petición y la tutela son lo mismo. Una pide; la otra protege.', {}],
        ], 'Si una petición no recibe respuesta, se puede pedir protección con una tutela.'),
        xpHaz('hoja', 'El ruido de una discoteca afecta a todo un barrio, y un bebé enfermo no puede dormir. Subraya la lectura **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Solo cabe el habeas corpus, porque nadie descansa.'], ['No hay mecanismo: el ruido no afecta ningún derecho.'], ['El ruido de todos va por acción popular; si la salud del bebé corre riesgo grave, cabe la tutela.']], pista: 'Hay dos problemas a la vez: uno es de todos y otro de una persona. ¿Cuál opción los separa?' }, 'Lo colectivo va por acción popular; el riesgo grave de una persona, por tutela.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Formato que sale mucho: **«Sí/No, porque…»**. Decide primero tú y luego mira la razón.', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque están en juego su educación y su igualdad, y no hay otro medio tan rápido.'], ['Sí, porque la tutela sirve para cualquier problema.'], ['No, porque solo los colombianos tienen derechos.'], ['No, porque primero debe poner una acción popular.']] }, [
          ['El caso: a Pedro le niegan un cupo escolar por ser extranjero. ¿Procede la tutela?', {}],
          ['Esta dice Sí, pero con una razón absoluta: la tutela no sirve para todo.', { luz: [1], nota: { 1: 'absoluto' } }],
          ['Esta es falsa: los extranjeros también tienen derechos en Colombia.', { luz: [2], nota: { 2: 'prejuicio' } }],
          ['Esta cambia la herramienta: la acción popular es para lo de todos.', { luz: [3], nota: { 3: 'herramienta' } }],
          ['Derecho fundamental en juego y sin otro camino eficaz: esa es la razón.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'En el Sí/No, la conclusión puede ser buena y la razón falsa: revisa las dos.'),
      xpHaz('hoja', 'Una empresa rellena el humedal de un barrio. Un vecino quiere frenarlo. Subraya el mecanismo y su razón.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Tutela, porque el humedal es propiedad del vecino.'], ['Habeas corpus, porque se están llevando algo.'], ['Acción popular, porque el humedal es un derecho colectivo.'], ['Derecho de petición, porque obliga a la empresa a parar.']], pista: 'Pregunta de quién es el humedal. Ojo: pedir información no obliga a nadie a detener una obra.' }, 'El ambiente es de todos: acción popular.')],
    cierre: 'Mira de quién es el derecho, qué se reclama y si hay otro camino: ahí sale la herramienta.',
  });
}
;
//#archivo js/explora-icf-sc-bases.js
// Preicfes · Sociales y Ciudadanas · mundo base «Tiempo, Mapa y Estado» (spec 2026-11-30-preicfes-sc-bases): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con ilustraciones XLAB: una línea de tiempo en papel,
// un mapa esquemático de Colombia y la cancha del barrio. Los «Tu turno» se hacen sobre la escena (mover la marca en la línea,
// llevar el barco o el punto en el mapa, poner fichas o notas al margen); solo la práctica del examen es A–D.
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 92, et: e }));
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#3b2a12', tam = 10, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

  // ------------------------------------------------------------------------------------------------ la línea de tiempo
  // v { lo, hi, cada: años entre marcas, sig: 1 muestra los siglos, y: la marca que se mueve (o null), marcas: [[año, rótulo]],
  //     k: cuántas marcas se ven, tramo: [a, b] (llave entre dos años), t: rótulo de arriba }
  const linea = v => {
    const X0 = 24, X1 = 316, Y = 96, xa = a => X0 + (a - v.lo) / (v.hi - v.lo) * (X1 - X0);
    let s = `<rect x="10" y="44" width="320" height="96" rx="6" fill="#efe2c2" stroke="#9c7b45"/><line x1="${X0}" y1="${Y}" x2="${X1}" y2="${Y}" stroke="#6b4f22" stroke-width="2.4"/>`;
    for (let a = Math.ceil(v.lo / v.cada) * v.cada; a <= v.hi; a += v.cada) s += `<line x1="${n(xa(a))}" y1="${Y - 5}" x2="${n(xa(a))}" y2="${Y + 5}" stroke="#6b4f22"/>` + T(xa(a), Y + 18, a, '#6b4f22', 9);
    if (v.sig) for (let c = Math.floor((v.lo - 1) / 100) + 1; (c - 1) * 100 + 1 <= v.hi; c++) {
      const a = Math.max(v.lo, (c - 1) * 100 + 1), b = Math.min(v.hi, c * 100);
      if (b - a < 30) continue;
      s += `<rect x="${n(xa(a))}" y="${Y - 34}" width="${n(xa(b) - xa(a))}" height="14" rx="3" fill="${c % 2 ? '#d9c08a' : '#c9ab6a'}" opacity=".8"/>` + T((xa(a) + xa(b)) / 2, Y - 23, `siglo ${ROM[c] || c}`, '#3b2a12', 9);
    }
    (v.marcas || []).slice(0, v.k ?? 99).forEach(([a, r], i) => { s += `<circle cx="${n(xa(a))}" cy="${Y}" r="5" fill="#a3242a"/>` + T(xa(a), i % 2 ? Y + 40 : Y + 30, r, '#3b2a12', 9); });
    if (v.tramo) { const [a, b] = v.tramo; s += `<path d="M${n(xa(a))} ${Y - 10} L${n(xa(a))} ${Y - 16} L${n(xa(b))} ${Y - 16} L${n(xa(b))} ${Y - 10}" fill="none" stroke="#a3242a" stroke-width="2"/>` + T((xa(a) + xa(b)) / 2, Y - 22, v.dur || '', '#a3242a', 10); }
    if (v.y != null) s += `<path d="M${n(xa(v.y))} ${Y - 4} l-7 -14 h14 z" fill="#1f5f9e"/>` + (v.mudo ? '' : T(xa(v.y), Y - 22, Math.round(v.y), '#1f5f9e', 11));
    return X.foto(s + (v.t ? X.rot(170, 24, v.t, 'oscuro') : ''), 160, 'papel');
  };

  // ------------------------------------------------------------------------------------------------- el mapa de Colombia
  // Contorno esquemático (longitud, latitud) con la misma escala en los dos ejes; el norte arriba.
  const COL = [[-71.7, 12.45], [-71.1, 12.1], [-71.3, 11.8], [-72.2, 11.1], [-72.5, 10.0], [-73.0, 9.2], [-72.4, 8.4], [-72.4, 7.4], [-71.9, 7.0], [-70.1, 6.9], [-69.4, 6.1], [-67.8, 6.2],
    [-67.5, 5.6], [-67.8, 4.5], [-67.3, 3.5], [-67.8, 2.8], [-67.1, 1.8], [-67.1, 1.1], [-69.8, 1.7], [-69.6, 0.6], [-70.0, 0.6], [-70.0, -0.2], [-69.6, -0.5], [-69.4, -1.3], [-69.9, -4.2],
    [-70.7, -3.8], [-71.7, -2.2], [-72.9, -2.4], [-73.6, -1.3], [-74.8, -0.2], [-75.3, -0.1], [-77.4, 0.4], [-78.1, 0.9], [-78.9, 1.4], [-78.6, 2.5], [-77.6, 3.8], [-77.4, 5.4], [-77.4, 6.7],
    [-77.9, 7.2], [-77.4, 8.6], [-76.8, 8.0], [-76.3, 8.9], [-75.6, 9.5], [-75.5, 10.4], [-74.8, 11.0], [-74.2, 11.2], [-73.3, 11.3], [-72.6, 11.7]];
  const MX = lon => 110 + (lon + 79) * 11.5, MY = lat => 12 + (12.6 - lat) * 11.5;
  const CIU = [['Bogotá', -74.08, 4.6, 1], ['Medellín', -75.57, 6.25], ['Cali', -76.53, 3.45], ['Barranquilla', -74.8, 10.97], ['Leticia', -69.94, -4.15]];
  const REG = [['Caribe', -74.3, 9.4], ['Andina', -73.5, 7.4], ['Pacífica', -75.9, 5.0], ['Orinoquía', -70.2, 5.6], ['Amazonía', -71.6, 0.2]];
  const rosa = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#f6efdc" stroke="#6b4f22"/><path d="M${x} ${y - 14} L${x + 4} ${y} L${x} ${y + 14} L${x - 4} ${y} Z" fill="#a3242a"/><path d="M${x - 14} ${y} L${x} ${y - 4} L${x + 14} ${y} L${x} ${y + 4} Z" fill="#6b4f22" opacity=".7"/>` +
    T(x, y - 19, 'N', '#a3242a', 9) + T(x, y + 27, 'S', '#3b2a12', 9) + T(x + 22, y + 3, 'E', '#3b2a12', 9) + T(x - 22, y + 3, 'O', '#3b2a12', 9);
  // Un país vecino: su nombre sobre una placa color tierra, para que no se confunda con el mar.
  const pais = (t, x, y) => `<rect x="${n(x - t.length * 3 - 6)}" y="${n(y - 10)}" width="${n(t.length * 6 + 12)}" height="14" rx="7" fill="#8a7a52" stroke="#5d4a2a"/>` + T(x, y + 1, t, '#fdf6e3', 9);
  // v { rosa, mares, vecinos, ciu, reg, isla, escala, conv, barco, x, y (punto que se mueve), punto: 1 lo dibuja, t }
  const mapa = v => {
    let s = `<polygon points="${COL.map(([a, b]) => `${n(MX(a))},${n(MY(b))}`).join(' ')}" fill="#e9d9a6" stroke="#7a5b2a" stroke-width="1.4"/>`;
    if (v.mares) s += T(150, 12, 'mar Caribe', '#ffffff', 10, 'middle', 700) + T(62, 116, 'océano', '#ffffff', 10, 'middle', 700) + T(62, 128, 'Pacífico', '#ffffff', 10, 'middle', 700);
    if (v.vecinos) s += [['Panamá', 84, 66], ['Venezuela', 300, 58], ['Brasil', 292, 166], ['Perú', 168, 212], ['Ecuador', 104, 172]].map(([t, x, y]) => pais(t, x, y)).join('');
    if (v.reg) s += REG.map(([t, a, b]) => T(MX(a), MY(b), t, '#3b5d2e', 9, 'middle', 700)).join('');
    if (v.isla) s += `<rect x="14" y="16" width="64" height="40" rx="4" fill="#dcecf5" stroke="#7a9bb0"/><circle cx="34" cy="34" r="3" fill="#e9d9a6" stroke="#7a5b2a"/>` + T(46, 50, 'San Andrés', '#3b2a12', 8) + (v.reg ? T(46, 26, 'Insular', '#3b5d2e', 8, 'middle', 700) : '');
    if (v.ciu) s += CIU.map(([t, a, b, cap]) => (cap ? `<path d="M${n(MX(a))} ${n(MY(b) - 5)} l1.6 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4 z" fill="#a3242a"/>` : `<circle cx="${n(MX(a))}" cy="${n(MY(b))}" r="2.6" fill="#2b2b2b"/>`) + T(MX(a) + 5, MY(b) + 3, t, '#2b2b2b', 8, 'start')).join('');
    if (v.conv) s += `<rect x="252" y="182" width="84" height="34" rx="3" fill="#f6efdc" stroke="#9c7b45"/><circle cx="262" cy="193" r="2.6" fill="#2b2b2b"/>` + T(268, 196, 'ciudad', '#3b2a12', 8, 'start') + `<path d="M262 202 l1.6 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4 z" fill="#a3242a"/>` + T(268, 210, 'capital', '#3b2a12', 8, 'start');
    if (v.escala) s += `<line x1="16" y1="206" x2="68" y2="206" stroke="#ffffff" stroke-width="2"/><line x1="16" y1="202" x2="16" y2="210" stroke="#ffffff"/><line x1="68" y1="202" x2="68" y2="210" stroke="#ffffff"/>` + T(42, 200, '500 km', '#ffffff', 8);
    if (v.rosa) s += rosa(300, 112);
    if (v.punto && v.x != null) s += v.barco
      ? `<path d="M${n(v.x - 10)} ${n(v.y)} h20 l-4 6 h-12 z" fill="#8a5a33" stroke="#5b3a1f"/><path d="M${n(v.x)} ${n(v.y - 14)} v13 l9 -2 z" fill="#f4f6f7" stroke="#7a9bb0"/>`
      : `<circle cx="${n(v.x)}" cy="${n(v.y)}" r="6" fill="#1f5f9e" stroke="#fff" stroke-width="1.5"/>`;
    return X.foto(s + (v.t ? X.rot(170, 230, v.t, 'oscuro') : ''), 244, 'agua');
  };
  // ¿El punto (en el dibujo) cae dentro del contorno de Colombia? Y la Amazonía: dentro, al sur de 2.5° y al oriente de −75.5°.
  const lonDe = x => (x - 110) / 11.5 - 79, latDe = y => 12.6 - (y - 12) / 11.5;
  const dentro = (x, y) => { const lo = lonDe(x), la = latDe(y); let ad = false; for (let i = 0, j = COL.length - 1; i < COL.length; j = i++) { const [xi, yi] = COL[i], [xj, yj] = COL[j]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) ad = !ad; } return ad; };
  const amazonia = v => dentro(v.x, v.y) && latDe(v.y) < 2.5 && lonDe(v.x) > -75.5;
  const arrastra = [{ k: ['x', 'y'], min: [6, 6], max: [334, 236], paso: [2, 2], r: 12, en: v => [v.x, v.y], de: (a, b) => [a, b] }];

  // --------------------------------------------------------------------------------------------- la cancha del barrio
  // v { cancha, gente, cartel, lider, grito, plaza, r }
  const cancha = v => X.foto(
    (v.plaza ? X.edificio(272, 168, 112, 'capitolio') : '') +
    (v.cancha ? `<rect x="22" y="128" width="200" height="44" rx="3" fill="#6f9b55" stroke="#fff" stroke-width="1.5"/><line x1="122" y1="128" x2="122" y2="172" stroke="#fff" stroke-width="1.5"/><circle cx="122" cy="150" r="8" fill="none" stroke="#fff" stroke-width="1.5"/>` : '') +
    (v.cartel ? X.documento(236, 16, 96, 92, ['turnos de 1 hora', 'recoger basura', 'hasta las 10 p. m.'], { titulo: 'Reglas' }) : '') +
    (v.gente ? X.persona(50, 176, 0.75, '#3f6fb5') + X.persona(90, 178, 0.8, '#3f9b6a') + X.persona(140, 176, 0.78, '#b5873f') : '') +
    (v.lider ? X.persona(190, 180, 0.85, '#7a4fb5', { cartel: v.lider }) : '') +
    (v.grito ? X.persona(64, 112, 0.7, '#b5493f', { cartel: v.grito }) : '') +
    (v.r ? X.rot(170, 24, v.r, 'oscuro') : ''), 204, 'ciudad');

  // Valores de partida de cada dibujo: todo lo que un momento cambia tiene que existir desde el principio.
  const LV = o => ({ marcas: [], k: 0, t: '', sig: 0, tramo: null, dur: '', y: null, ...o });
  const MV = o => ({ rosa: 0, mares: 0, vecinos: 0, ciu: 0, reg: 0, isla: 0, escala: 0, conv: 0, barco: 0, punto: 0, x: null, y: null, t: '', ...o });
  const CV = o => ({ cancha: 0, gente: 0, cartel: 0, lider: '', grito: '', plaza: 0, r: '', ...o });

  // ----------------------------------------------------------------------------- 1 · siglos, décadas y líneas de tiempo
  xpLec('icf-sc-bases-1', [
    ['El siglo de un año',
      xpMira('dibujo', 'Para saber el **siglo** de un año de cuatro cifras: se toman sus dos primeras cifras y se les **suma uno**.', { dib: linea, v: LV({ lo: 1400, hi: 2030, cada: 100, sig: 1, marcas: [], k: 0, t: '' }), alto: 160 }, [
        ['Los siglos se cuentan desde el año 1: el primer siglo va del 1 al 100.', { t: 'siglo = 100 años' }],
        ['Por eso el siglo XV va de 1401 a 1500, y el siglo XX de 1901 a 2000.', { t: 'del 01 al 00' }],
        ['Tomemos 1492: sus dos primeras cifras son 14.', { marcas: [[1492, '1492']], k: 1, t: '14 + 1 = 15' }],
        ['14 más uno es 15: 1492 es del siglo XV.', { marcas: [[1492, '1492']], k: 1, t: 'siglo XV' }],
        ['Y 1886: 18 más uno es 19, siglo XIX.', { marcas: [[1492, '1492'], [1886, '1886']], k: 2, t: 'siglo XIX' }],
      ], 'El siglo de un año: sus dos primeras cifras más uno. 1492 es del XV y 1886, del XIX.'),
      xpHaz('fichas', 'Pon a cada año su siglo.', { slots: fila('1538', '1945', '2026'), fichas: ['XVI', 'XX', 'XXI', 'XV', 'XIX'], meta: ['XVI', 'XX', 'XXI'], alto: 96, pista: 'Toma las dos primeras cifras de cada año y súmales uno.' }, '15 + 1 = XVI, 19 + 1 = XX y 20 + 1 = XXI.')],
    ['Cuánto tiempo pasó',
      xpMira('dibujo', 'Para saber **cuánto tiempo** pasó entre dos hechos, se **resta**: el año más reciente menos el más antiguo.', { dib: linea, v: LV({ lo: 1900, hi: 2030, cada: 20, marcas: [], k: 0, t: '' }), alto: 160 }, [
        ['En un pueblo llegó la radio en 1940 y la televisión en 1975.', { marcas: [[1940, 'radio'], [1975, 'televisión']], k: 2 }],
        ['¿Cuántos años pasaron? Se resta 1975 menos 1940.', { marcas: [[1940, 'radio'], [1975, 'televisión']], k: 2, tramo: [1940, 1975], dur: '?' }],
        ['Pasaron 35 años: la llave muestra ese tramo.', { marcas: [[1940, 'radio'], [1975, 'televisión']], k: 2, tramo: [1940, 1975], dur: '35 años', t: '1975 − 1940 = 35' }],
        ['Al revés también sirve: 40 años después de 1940 es 1980.', { marcas: [[1940, 'radio']], k: 1, tramo: [1940, 1980], dur: '40 años', t: '1940 + 40 = 1980' }],
      ], 'Cuánto pasó: el año más reciente menos el más antiguo. Cuándo será: el año más los años que pasan.'),
      xpHaz('dibujo', 'La radio llegó al pueblo en 1950. Arrastra la marca al año en que cumplió **40 años**.', { dib: linea, v: LV({ lo: 1900, hi: 2030, cada: 20, marcas: [[1950, 'radio']], k: 1, y: 1900, mudo: 1, t: '' }), metas: { y: 1990 }, alto: 200,
        manijas: [{ k: 'y', min: 1900, max: 2030, paso: 10, et: 'año' }] }, '$1950 + 40 = 1990$.')],
    ['La línea de tiempo',
      xpMira('dibujo', 'Una **línea de tiempo** pone los hechos de izquierda a derecha: del más **antiguo** al más **reciente**.', { dib: linea, v: LV({ lo: 1500, hi: 2030, cada: 100, marcas: [[1538, 'Bogotá'], [1819, 'Boyacá'], [1991, 'Constitución']], k: 0, t: '' }), alto: 160 }, [
        ['Bogotá se fundó en 1538: va a la izquierda, porque es lo más antiguo.', { k: 1, t: '1538' }],
        ['La Batalla de Boyacá fue en 1819: queda en el medio.', { k: 2, t: '1819' }],
        ['La Constitución actual es de 1991: va a la derecha.', { k: 3, t: '1991' }],
        ['De un vistazo se ve qué vino antes y qué después.', { k: 3, t: 'antes → después' }],
      ], 'En una línea de tiempo los hechos van del más antiguo, a la izquierda, al más reciente, a la derecha.'),
      xpHaz('dibujo', 'En esta línea de 1800 a 2000, arrastra la marca al año de la **Constitución de 1886**.', { dib: linea, v: LV({ lo: 1800, hi: 2000, cada: 50, marcas: [], k: 0, y: 1800, mudo: 1, t: '' }), metas: { y: 1886 }, alto: 200,
        manijas: [{ k: 'y', min: 1800, max: 2000, paso: 2, et: 'año' }], lee: v => `$${v.y}$` }, '1886 queda entre 1850 y 1900, más cerca de 1900.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una abuela nació en 1948. Arrastra la marca al año en que cumplió **50 años**.', { dib: linea, v: LV({ lo: 1940, hi: 2030, cada: 10, marcas: [[1948, 'nace']], k: 1, y: 1940, mudo: 1, t: '' }), metas: { y: 1998 }, alto: 200,
        manijas: [{ k: 'y', min: 1940, max: 2030, paso: 2, et: 'año' }] }, '$1948 + 50 = 1998$.')],
  ], 'Siglo: dos primeras cifras más uno. Duración: una resta. Línea de tiempo: del más antiguo al más reciente.');

  xpAmplia('icf-sc-bases-1', {
    conecta: null,
    desde: [
      ['Desde cero: año, década y siglo',
        xpMira('dibujo', 'Para contar la historia se usan tres medidas: el **año**, la **década** (diez años) y el **siglo** (cien años).', { dib: linea, v: LV({ lo: 1900, hi: 2030, cada: 10, marcas: [], k: 0, t: '' }), alto: 160 }, [
          ['Cada rayita de esta línea es una década: diez años.', { t: 'una rayita = 10 años' }],
          ['La década de 1960 son los años de 1960 a 1969.', { tramo: [1960, 1969], dur: 'década de 1960', t: 'década de 1960' }],
          ['Diez décadas forman un siglo: cien años.', { tramo: [1901, 2000], dur: 'siglo XX', t: '100 años' }],
          ['El siglo XX va de 1901 a 2000; el XXI empezó en 2001.', { tramo: [1901, 2000], dur: 'siglo XX', marcas: [[2001, 'siglo XXI']], k: 1, t: 'el XXI empezó en 2001' }],
        ], 'Década: diez años. Siglo: cien años. El siglo XX va de 1901 a 2000.'),
        xpHaz('fichas', 'Completa: pon cuántos años tiene cada medida.', { slots: fila('una década', 'un siglo', 'medio siglo'), fichas: ['10 años', '100 años', '50 años', '1 000 años', '20 años'], meta: ['10 años', '100 años', '50 años'], alto: 96, pista: 'Una década son diez años; un siglo, diez décadas.' }, 'Una década, 10 años; un siglo, 100; medio siglo, 50.')],
    ],
    despues: [
      ['Más difícil: los años que terminan en 00',
        xpMira('dibujo', 'El truco de las dos cifras falla en los años que terminan en **00**: esos cierran un siglo, no abren otro.', { dib: linea, v: LV({ lo: 1650, hi: 1750, cada: 25, sig: 1, marcas: [], k: 0, t: '' }), alto: 160 }, [
          ['El siglo XVII va de 1601 a 1700.', { t: 'siglo XVII: 1601 – 1700' }],
          ['El año 1700 es el último del siglo XVII.', { marcas: [[1700, '1700']], k: 1, t: '1700 → siglo XVII' }],
          ['Con el truco daría 17 más uno, siglo XVIII: ¡error!', { marcas: [[1700, '1700']], k: 1, t: 'el truco falla' }],
          ['Al año siguiente, 1701, sí empieza el siglo XVIII.', { marcas: [[1700, '1700'], [1701, '1701']], k: 2, t: '1701 → siglo XVIII' }],
        ], 'Un año que termina en 00 es el último de su siglo: 1700 es del XVII y 1701 abre el XVIII.'),
        xpHaz('fichas', 'Pon a cada año su siglo. ¡Cuidado con los que terminan en 00!', { slots: fila('1800', '1801', '2000'), fichas: ['XVIII', 'XIX', 'XX', 'XXI', 'XVII'], meta: ['XVIII', 'XIX', 'XX'], alto: 96, pista: 'Un año terminado en 00 es el último de su siglo.' }, '1800 cierra el XVIII, 1801 abre el XIX y 2000 cierra el XX.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen, el tiempo se pregunta con siglos, duraciones o el orden de los hechos.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La Independencia de la Nueva Granada ocurrió entre 1810 y 1819. Eso fue en el siglo:'], ['XVIII'], ['XIX'], ['XX'], ['XVII']] }, [
        ['Los años son 1810 y 1819: sus primeras cifras son 18.', { luz: [0] }],
        ['18 más uno es 19: siglo XIX. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
        ['La A usa las dos cifras sin sumar uno: ese es el error común.', { luz: [1], nota: { 1: '18 sin sumar' } }],
        ['La C se pasa un siglo hacia adelante y la D, dos hacia atrás.', { luz: [3, 4], nota: { 3: 'muy tarde', 4: 'muy temprano' } }],
      ], 'Antes de elegir, haz la cuenta: dos primeras cifras más uno.'),
      xpHaz('hoja', 'La rebelión de los Comuneros fue en 1781. Eso fue en el siglo:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['XVII'], ['VIII'], ['XVIII'], ['XIX']], pista: 'Toma las dos primeras cifras de 1781 y súmales uno.' }, '17 más uno es 18: siglo XVIII.')],
    cierre: 'Década: diez años; siglo: cien. Siglo de un año: dos primeras cifras más uno (salvo los terminados en 00). Duración: una resta.',
  });

  // ---------------------------------------------------------------------------------------------- 2 · el mapa de Colombia
  // Sobre el mapa real (paso territorio, js/explora-territorio.js): la cámara se acerca, se encienden departamentos y vecinos.
  const REGS = {
    Caribe: ['CO-ATL', 'CO-BOL', 'CO-CES', 'CO-COR', 'CO-LAG', 'CO-MAG', 'CO-SUC'],
    Andina: ['CO-ANT', 'CO-BOY', 'CO-CAL', 'CO-CAU', 'CO-CUN', 'CO-DC', 'CO-HUI', 'CO-NAR', 'CO-NSA', 'CO-QUI', 'CO-RIS', 'CO-SAN', 'CO-TOL', 'CO-VAC'],
    Pacífica: ['CO-CHO'], Orinoquía: ['CO-ARA', 'CO-CAS', 'CO-MET', 'CO-VID'], Amazonía: ['CO-AMA', 'CO-CAQ', 'CO-GUA', 'CO-GUV', 'CO-PUT', 'CO-VAU'], Insular: ['CO-SAP'],
  }, REGK = { Caribe: 'k1', Andina: 'k2', Pacífica: 'k3', Orinoquía: 'k4', Amazonía: 'k5', Insular: 'k6' };
  const DEP = r => Object.fromEntries(REGS[r].map(id => [id, REGK[r]]));
  xpLec('icf-sc-bases-2', [
    ['Los puntos cardinales',
      terrHaz({ texto: 'La **rosa de los vientos** dice dónde queda cada punto cardinal. Casi siempre, el **norte** está arriba.',
        idea: 'Con el norte arriba: abajo el sur, a la derecha el oriente y a la izquierda el occidente.', base: 'colombia', capas: { rosa: true },
        momentos: [
          { dice: 'La rosa marca el norte con una N: arriba. Allí está Punta Gallinas, en La Guajira.', marcas: [{ lon: -71.67, lat: 12.46, t: 'norte', icono: 'estrella' }] },
          { dice: 'Abajo queda el sur: Leticia, junto al río Amazonas.', marcas: [{ en: 'Leticia', t: 'sur', icono: 'estrella' }] },
          { dice: 'A la derecha, el oriente o este; a la izquierda, el occidente u oeste, sobre el Pacífico.', marcas: [{ lon: -67.6, lat: 3.9, t: 'oriente', icono: 'estrella' }, { lon: -78.8, lat: 1.8, t: 'occidente', icono: 'estrella' }] },
          { dice: 'Entre dos puntos hay direcciones intermedias: arriba a la derecha es el nororiente.', enciende: ['CO-ARA'] },
        ] }),
      terrHaz({ texto: 'Toca el país vecino que queda al **oriente** de Colombia.', idea: 'El oriente queda a la derecha del mapa: allí está Venezuela.',
        base: 'mundo', caja: 'suramerica', enciende: ['COL'], meta: ['VEN'], pide: 'El oriente es la derecha del mapa, con el norte arriba.',
        notas: { PAN: 'Panamá queda arriba y a la izquierda: al noroccidente.', BRA: 'Brasil queda abajo y a la derecha: al suroriente.', ECU: 'Ecuador queda al suroccidente.', PER: 'Perú queda al sur.' } })],
    ['Colombia en el mapa',
      terrHaz({ texto: 'En el mapa de Suramérica se ve qué mares y qué países tiene Colombia alrededor.', idea: 'Colombia: Caribe al norte, Pacífico al occidente y cinco vecinos alrededor.',
        base: 'mundo', caja: 'suramerica',
        momentos: [
          { dice: 'Este es Colombia, en la esquina del noroccidente de Suramérica.', enciende: ['COL'] },
          { dice: 'Al norte, el mar Caribe; al occidente, el océano Pacífico: tiene costas en los dos.', caja: ['COL', 'PAN', 'VEN', 'ECU'] },
          { dice: 'Por tierra: al oriente, Venezuela; al suroriente, Brasil.', pinta: { VEN: 'k2', BRA: 'k2' }, nombres: ['VEN', 'BRA'] },
          { dice: 'Al sur, Perú; al suroccidente, Ecuador; al noroccidente, Panamá.', pinta: { PER: 'k3', ECU: 'k3', PAN: 'k3' }, nombres: ['PER', 'ECU', 'PAN'] },
        ] }),
      xpHaz('fichas', 'Pon a cada vecino donde queda.', { slots: fila('al oriente', 'al sur', 'al noroccidente'), fichas: ['Venezuela', 'Perú', 'Panamá', 'Chile', 'Bolivia'], meta: ['Venezuela', 'Perú', 'Panamá'], alto: 96, pista: 'Mira el mapa con la rosa: el oriente queda a la derecha.' }, 'Venezuela al oriente, Perú al sur y Panamá al noroccidente.')],
    ['Regiones y departamentos',
      terrHaz({ texto: 'Por su naturaleza, Colombia tiene **seis regiones**. Por su organización, **departamentos** y un Distrito Capital.',
        idea: 'Seis regiones naturales y 32 departamentos con el Distrito Capital, Bogotá.', base: 'colombia',
        momentos: [
          { dice: 'Al norte, la región Caribe, con sus llanuras y playas.', pinta: DEP('Caribe') },
          { dice: 'Por el centro, la Andina: las tres cordilleras, donde vive la mayoría de la gente.', pinta: DEP('Andina') },
          { dice: 'Junto al Pacífico, la región Pacífica: el Chocó, una de las zonas más lluviosas del mundo.', pinta: DEP('Pacífica') },
          { dice: 'Al oriente, las llanuras de la Orinoquía; al sur, la selva de la Amazonía.', pinta: { ...DEP('Orinoquía'), ...DEP('Amazonía') } },
          { dice: 'Las islas de San Andrés y Providencia forman la región Insular.', pinta: DEP('Insular'), nombres: ['CO-SAP'] },
          { dice: 'Cada pedazo con su borde es un departamento: son 32, más Bogotá, el Distrito Capital.', apaga: true, capas: { capitales: true }, enciende: ['CO-DC'] },
        ] }),
      terrHaz({ texto: 'Toca los **tres** departamentos de la Amazonía que tienen frontera con **Brasil**.', idea: 'Guainía, Vaupés y Amazonas limitan con Brasil.',
        base: 'colombia', caja: 'Amazonía', pinta: DEP('Amazonía'), meta: ['CO-GUA', 'CO-VAU', 'CO-AMA'], pide: 'Brasil queda al suroriente: busca los departamentos del borde derecho de abajo.',
        notas: { 'CO-CAQ': 'Caquetá es de la Amazonía, pero no llega a la frontera.', 'CO-PUT': 'Putumayo limita con Ecuador y Perú, no con Brasil.', 'CO-GUV': 'Guaviare queda en el interior: no toca ninguna frontera.', 'CO-VID': 'Vichada es de la Orinoquía y limita con Venezuela.' } })],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un mapa, **1 cm = 100 km**. Bogotá y Medellín están a **2.4 cm**. Pon la distancia real.', { slots: fila('distancia real'), fichas: ['240 km', '24 km', '102.4 km', '2.4 km'], meta: ['240 km'], alto: 96, pista: 'La escala se multiplica: centímetros por lo que vale cada uno.' }, '$2.4 \\cdot 100 = 240$ km, en línea recta.')],
  ], 'Norte arriba; Caribe al norte, Pacífico al occidente y cinco vecinos; seis regiones; la escala se multiplica.');

  xpAmplia('icf-sc-bases-2', {
    conecta: 'icf-sc-bases-1',
    desde: [
      ['Desde cero: qué es un mapa',
        terrHaz({ texto: 'Un **mapa** es un dibujo de un territorio visto desde arriba y hecho más pequeño. Trae ayudas para leerlo.',
          idea: 'Un mapa trae título, orientación, convenciones y escala.', base: 'colombia', capas: { rosa: false, escala: false, rios: false },
          momentos: [
            { dice: 'La línea de tiempo ordenaba hechos. El mapa ordena lugares: esto es Colombia vista desde arriba.' },
            { dice: 'El título dice qué muestra: este es un mapa de los departamentos de Colombia.', capas: { rotulos: true } },
            { dice: 'La rosa de los vientos dice dónde está el norte.', capas: { rosa: true } },
            { dice: 'Las convenciones explican los símbolos: aquí, cada punto es una capital y la línea azul, un río.', capas: { capitales: true, rios: true } },
            { dice: 'La escala dice cuánto mide de verdad cada pedazo del mapa.', capas: { escala: true } },
          ] }),
        xpHaz('fichas', 'Pon cada ayuda del mapa en lo que hace.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'dice qué muestra', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'señala el norte', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'explica símbolos', ex: -166, ey: 5 }], fichas: ['el título', 'la rosa de los vientos', 'las convenciones', 'la escala'], meta: ['el título', 'la rosa de los vientos', 'las convenciones'], alto: 168, pista: 'Una de las cuatro ayudas sobra: piensa qué hace cada una.' }, 'Título, rosa de los vientos y convenciones; la escala mide distancias.')],
    ],
    despues: [
      ['Más difícil: dónde queda una cosa respecto a otra',
        terrHaz({ texto: 'Las direcciones se dicen **respecto a un lugar**: Leticia está al suroriente de Bogotá, pero al oriente de Ecuador.',
          idea: 'Para decir dónde queda algo, primero fija desde dónde miras y luego combina norte o sur con oriente u occidente.', base: 'colombia', capas: { rosa: true },
          momentos: [
            { dice: 'Pon el dedo en Bogotá, la capital.', marcas: [{ en: 'Bogotá', t: 'Bogotá', icono: 'ciudad' }] },
            { dice: 'Leticia está abajo y a la derecha de Bogotá.', marcas: [{ en: 'Leticia', t: 'Leticia', icono: 'ciudad' }], ruta: { por: ['Bogotá', 'Leticia'], k: 2 } },
            { dice: 'Abajo es sur y a la derecha es oriente: Leticia queda al suroriente de Bogotá.', enciende: ['CO-AMA'] },
            { dice: 'Barranquilla, en cambio, está arriba: al norte de Bogotá.', marcas: [{ en: 'Barranquilla', t: 'Barranquilla', icono: 'puerto' }], ruta: { por: ['Bogotá', 'Barranquilla'], k: 1 } },
          ] }),
        xpHaz('fichas', 'Mirando desde Bogotá, pon dónde queda cada ciudad.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'Barranquilla', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'Leticia', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'Cali', ex: -166, ey: 5 }], fichas: ['al norte', 'al suroriente', 'al suroccidente', 'al nororiente'], meta: ['al norte', 'al suroriente', 'al suroccidente'], alto: 168, pista: 'Mira el mapa: arriba es norte, abajo sur, derecha oriente e izquierda occidente.' }, 'Barranquilla al norte, Leticia al suroriente y Cali al suroccidente de Bogotá.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta por direcciones, regiones o distancias con la escala.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En un mapa, 1 cm equivale a 20 km. Dos pueblos están separados por 6 cm. La distancia real es de:'], ['26 km'], ['120 km'], ['3.3 km'], ['600 km']] }, [
        ['La escala se multiplica: 6 centímetros por 20 kilómetros.', { luz: [0] }],
        ['La A suma 6 más 20: ese es el error más común.', { luz: [1], nota: { 1: 'sumó' } }],
        ['La C divide 20 entre 6 y la D usa 100 en vez de 20.', { luz: [3, 4], nota: { 3: 'dividió', 4: 'otra escala' } }],
        ['6 por 20 son 120 km. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Con la escala se multiplica: centímetros del mapa por lo que vale cada uno.'),
      xpHaz('hoja', 'Pasto queda cerca de la frontera con Ecuador. Mirando desde Bogotá, Pasto queda al:', { modo: 'toca', letras: ABCD, meta: [1], paras: [['norte'], ['suroccidente'], ['oriente'], ['nororiente']], pista: 'Ecuador está abajo y a la izquierda de Bogotá en el mapa.' }, 'Pasto queda abajo y a la izquierda de Bogotá: al suroccidente.')],
    cierre: 'Un mapa se lee con título, orientación, convenciones y escala. Colombia: dos mares, cinco vecinos, seis regiones y 32 departamentos.',
  });

  // ---------------------------------------------------------------------------------------- 3 · norma, autoridad y Estado
  xpLec('icf-sc-bases-3', [
    ['Tres clases de normas',
      xpMira('hoja', 'No todas las normas son iguales: cambia **quién** las exige y **qué pasa** si se rompen.', { paras: [['Ser sincero con los amigos.'], ['Saludar a los vecinos.'], ['Respetar el semáforo en rojo.']] }, [
        ['La primera depende de la conciencia: es una norma moral.', { luz: [0], nota: { 0: 'moral' } }],
        ['La segunda es una costumbre: quien no saluda recibe una mala mirada. Es social.', { luz: [1], nota: { 1: 'social' } }],
        ['La tercera es una ley: si no se cumple, el Estado pone una multa. Es jurídica.', { luz: [2], nota: { 2: 'jurídica' } }],
        ['La pregunta clave: ¿qué pasa si alguien la rompe?', {}],
      ], 'Moral: la conciencia. Social: la mirada del grupo. Jurídica: una sanción del Estado.'),
      xpHaz('hoja', 'Pon al margen qué clase de norma es cada una.', { modo: 'margen', rotulos: ['jurídica', 'moral', 'social'], meta: [1, 2, 0], paras: [['Decir la verdad aunque nadie se entere.'], ['Dar las gracias cuando te ayudan.'], ['Llevar el SOAT vigente del carro.']], pista: 'Esa no es la clase de esa norma. Pregúntate qué pasa si alguien no la cumple.' }, 'Decir la verdad sin testigos es moral, dar las gracias es social y llevar el SOAT es jurídica.')],
    ['La autoridad legítima',
      xpMira('dibujo', 'Una **autoridad** tiene el poder reconocido de decidir. Es **legítima** si llega por un camino aceptado y respeta las reglas.', { dib: cancha, v: CV({ cancha: 1 }), alto: 204 }, [
        ['En la cancha, alguien tiene que organizar los turnos.', { cancha: 1, gente: 1, r: '¿quién decide?' }],
        ['El que grita más fuerte no es una autoridad: solo impone.', { cancha: 1, gente: 1, grito: 'yo mando', r: 'imponer no es autoridad' }],
        ['La presidenta de la junta fue elegida por los vecinos.', { cancha: 1, gente: 1, lider: 'elegida', r: 'llegó por elección' }],
        ['Y hace cumplir las reglas que se acordaron, sin pasarse de ellas.', { cancha: 1, gente: 1, lider: 'elegida', cartel: 1, r: 'actúa dentro de las reglas' }],
      ], 'Autoridad legítima: llega por un camino aceptado, como una elección, y actúa dentro de las reglas.'),
      xpHaz('hoja', 'Pon al margen si cada autoridad es legítima o no.', { modo: 'margen', rotulos: ['no es legítima', 'es legítima'], meta: [1, 0], paras: [['Una rectora nombrada según la ley aplica el manual de convivencia.'], ['Un vecino cobra por usar el parque porque es el más fuerte.']], pista: 'Revisa cómo llegó cada uno y si actúa dentro de las reglas.' }, 'La rectora fue nombrada según la ley y aplica las reglas; el vecino solo impone por la fuerza.')],
    ['El Estado',
      xpMira('dibujo', 'Por encima de la junta está el **Estado**: un territorio, una población y un poder político organizado.', { dib: cancha, v: CV({}), alto: 204 }, [
        ['El Estado tiene un territorio: la tierra, los ríos y los mares del país.', { cancha: 1, r: 'territorio' }],
        ['Tiene una población: las personas que viven allí.', { cancha: 1, gente: 1, r: 'población' }],
        ['Y un poder político organizado, que en Colombia sigue la Constitución.', { cancha: 1, gente: 1, plaza: 1, r: 'poder político' }],
        ['Cuando un conflicto supera al barrio, se acude a una autoridad del Estado.', { cancha: 1, gente: 1, plaza: 1, lider: 'junta', r: 'se acude al Estado' }],
      ], 'Estado: territorio, población y poder político organizado según la Constitución.'),
      xpHaz('fichas', 'Pon cada cosa en el elemento del Estado al que pertenece.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'territorio', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'población', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'poder político', ex: -166, ey: 5 }], fichas: ['ríos y montañas', 'los habitantes', 'las autoridades', 'el himno', 'los equipos de fútbol'], meta: ['ríos y montañas', 'los habitantes', 'las autoridades'], alto: 168, pista: 'Piensa en la tierra, en la gente y en quien toma las decisiones.' }, 'Los ríos y montañas son territorio; los habitantes, población; el gobierno, poder político.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un vecino dañó el andén y no quiere arreglarlo. La junta no puede multarlo. Subraya a quién puede **acudir** para que cumpla.', { modo: 'toca', meta: [2], paras: [['El vecino más fuerte de la cuadra'], ['Los jugadores de la cancha'], ['La inspección de policía'], ['El dueño de la tienda']], pista: 'Solo una de estas es una autoridad que puede hacer cumplir una norma.' }, 'La inspección de policía es una autoridad del Estado: puede hacer cumplir la norma.')],
  ], 'Hay normas morales, sociales y jurídicas; la autoridad es legítima si llega bien y respeta las reglas; el Estado reúne territorio, población y poder.');

  xpAmplia('icf-sc-bases-3', {
    conecta: 'icf-sc-bases-2',
    desde: [
      ['Desde cero: para qué sirven las reglas',
        xpMira('dibujo', 'Una **norma** es una regla que dice cómo comportarse. Sirve para que muchos puedan compartir algo sin pelear.', { dib: cancha, v: CV({}), alto: 204 }, [
          ['El mapa mostraba el territorio. Ahora miramos a la gente que vive en él.', { cancha: 1, r: 'una cancha, muchos jugadores' }],
          ['Sin reglas, todos quieren la cancha a la vez y hay peleas.', { cancha: 1, gente: 1, grito: '¡es mía!', r: 'sin reglas' }],
          ['Los vecinos se reúnen y acuerdan turnos, basura y horario.', { cancha: 1, gente: 1, r: 'acuerdo' }],
          ['Escriben las reglas en un cartel: ahora todos las conocen.', { cancha: 1, gente: 1, cartel: 1, r: 'reglas claras' }],
        ], 'Una norma dice cómo comportarse y permite compartir sin pelear.'),
        xpHaz('fichas', 'Pon cada regla del cartel en el problema que resuelve.', { slots: [{ x: 236, y: 28, w: 190, h: 40, et: 'cancha acaparada', ex: -166, ey: 5 }, { x: 236, y: 78, w: 190, h: 40, et: 'queda basura', ex: -166, ey: 5 }, { x: 236, y: 128, w: 190, h: 40, et: 'ruido de noche', ex: -166, ey: 5 }], fichas: ['turnos de una hora', 'recoger la basura', 'cerrar a las diez', 'usar uniforme'], meta: ['turnos de una hora', 'recoger la basura', 'cerrar a las diez'], alto: 168, pista: 'Cada regla responde a una queja. El uniforme no responde a ninguna.' }, 'Turnos contra el acaparamiento, basura contra el desorden y horario contra el ruido.')],
    ],
    despues: [
      ['Más difícil: cuando una autoridad se pasa',
        xpMira('hoja', 'Una autoridad legítima puede **dejar de actuar bien** si hace algo que las reglas no le permiten.', { paras: [['El rector organiza los horarios del colegio.'], ['El rector cobra una multa que ninguna norma permite.']] }, [
          ['El rector es una autoridad: fue nombrado según la ley.', {}],
          ['Organizar horarios está dentro de lo que le permiten las reglas.', { luz: [0], nota: { 0: 'puede' } }],
          ['Cobrar una multa que ninguna norma permite es pasarse de sus reglas.', { luz: [1], nota: { 1: 'se pasa' } }],
          ['La legitimidad no es un cheque en blanco: hay que respetar los límites.', {}],
        ], 'Ser autoridad no permite todo: cada una actúa dentro de lo que las reglas le permiten.'),
        xpHaz('hoja', 'Pon al margen si cada autoridad actúa dentro de sus reglas o se pasa.', { modo: 'margen', rotulos: ['se pasa de sus reglas', 'actúa dentro de sus reglas'], meta: [1, 0], paras: [['La presidenta de la junta convoca una reunión.'], ['La presidenta vende la cancha sin consultar a nadie.']], pista: 'Pregúntate si alguna regla le permite hacer eso.' }, 'Convocar reuniones es su tarea; vender la cancha sin consultar es pasarse.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué hace legítima una autoridad o qué clase de norma es una regla.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En un conjunto de casas, la administradora, elegida por la asamblea, fijó un horario para la piscina. Su autoridad es legítima porque:'], ['es la vecina más antigua'], ['fue elegida y actúa según las reglas del conjunto'], ['tiene la llave de la piscina'], ['los vecinos le temen']] }, [
        ['Busca cómo llegó al cargo y si actúa dentro de las reglas.', { luz: [0] }],
        ['La A y la C hablan de antigüedad o de una llave: eso no da autoridad.', { luz: [1, 3], nota: { 1: 'antigüedad', 3: 'una llave' } }],
        ['La D habla de miedo: eso es imponer, no autoridad legítima.', { luz: [4], nota: { 4: 'miedo' } }],
        ['Fue elegida y fija un horario como le permiten las reglas: la B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'La autoridad legítima viene de un camino aceptado y de actuar dentro de las reglas, no de la fuerza ni del miedo.'),
      xpHaz('hoja', 'Una norma que obliga a todos y que el Estado hace cumplir con una multa es una norma:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['moral'], ['social'], ['jurídica'], ['de cortesía']], pista: '¿Quién la hace cumplir y con qué?' }, 'La hace cumplir el Estado con una sanción: es jurídica.')],
    cierre: 'Normas morales, sociales y jurídicas; autoridad legítima por elección y dentro de las reglas; el Estado: territorio, población y poder.',
  });
}
;
//#archivo js/explora-icf-sc-ciudadania.js
// Preicfes · Sociales y Ciudadanas · mundo base «Derechos y Diversidad» (spec 2026-11-30-preicfes-sc-ciudadania):
// explicación de cada lección, desde cero y paso a paso, con ilustraciones XLAB (la petición de Camila, los niveles del Estado y la
// pared de saludos del museo). Los «Tu turno» se hacen sobre la escena (fichas y notas al margen); solo la práctica del examen es
// A–D. Ejemplos propios, distintos de los de los ejercicios (js/courses/preicfes-sc-ciudadania.js).
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  // En columna y con el rótulo encima: las fichas largas no se pisan en el celular.
  const fila = (...et) => et.map((e, i) => ({ x: 170, y: 40 + i * 62, w: 300, h: 36, et: e, ex: 0, ey: -24 }));
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#3b2a12', tam = 10, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;

  // La ventanilla: el colegio, quien pide, la carta y quien atiende. v { cole, pide, carta, atiende, r }
  const ventanilla = v => X.foto(
    (v.cole ? X.edificio(262, 166, 120, v.cole === 'hospital' ? 'hospital' : 'colegio') : '') +
    (v.carta ? X.documento(14, 14, 120, 88, ['Señores:', 'solicito la', 'copia pedida.'], { titulo: 'Petición' }) : '') +
    (v.pide ? X.persona(150, 180, 0.85, '#3f6fb5', typeof v.pide === 'string' ? { cartel: v.pide } : {}) : '') +
    (v.atiende ? X.persona(214, 180, 0.85, '#7a4fb5', typeof v.atiende === 'string' ? { cartel: v.atiende } : {}) : '') +
    (v.r ? X.rot(170, 196, v.r, 'oscuro') : ''), 210, 'ciudad');

  // Los niveles del Estado: tres franjas que aparecen; en cada una, quien gobierna y quien hace las normas. v { k, nor, r }
  const NIV = [['Nación', 'presidente', 'Congreso · leyes'], ['Departamento', 'gobernador', 'asamblea · ordenanzas'], ['Municipio', 'alcalde', 'concejo · acuerdos']];
  const niveles = v => {
    let s = '';
    NIV.forEach(([t, a, b], i) => {
      if (i >= Math.round(v.k)) return;
      const y = 24 + i * 52, w = 300 - i * 50, x = 170 - w / 2;
      s += `<rect x="${n(x)}" y="${y}" width="${n(w)}" height="44" rx="6" fill="${['#e9d9a6', '#dcc98f', '#cdb877'][i]}" stroke="#7a5b2a"/>` + T(170, y + 18, t, '#3b2a12', 12, 'middle', 700) +
        T(170, y + 35, v.nor ? `${a} · ${b}` : a, '#5d4a2a', 10);
    });
    return X.foto(s + (v.r ? X.rot(170, 196, v.r, 'oscuro') : ''), 210, 'papel');
  };

  // La pared de saludos: tarjetas con el nombre de cada lengua y personas que la miran. v { k, gente, r }
  const LENG = ['castellano', 'wayuunaiki', 'creole', 'palenquero', 'nasa yuwe'];
  const pared = v => X.foto(
    LENG.slice(0, Math.round(v.k)).map((t, i) => X.documento(14 + (i % 3) * 106, 14 + Math.floor(i / 3) * 62, 96, 54, ['un saludo'], { titulo: t })).join('') +
    (v.gente ? X.persona(70, 190, 0.7, '#3f6fb5') + X.persona(160, 192, 0.75, '#b5873f') + X.persona(250, 190, 0.72, '#3f9b6a') : '') +
    (v.r ? X.rot(170, 200, v.r, 'oscuro') : ''), 214, 'ciudad');

  // Valores de partida: todo lo que un momento cambia existe desde el principio.
  const VV = o => ({ cole: 0, pide: 0, carta: 0, atiende: 0, r: '', ...o });
  const NV = o => ({ k: 0, nor: 0, r: '', ...o });
  const PV = o => ({ k: 0, gente: 0, r: '', ...o });

  // ---------------------------------------------------------------------------------------- 1 · derecho, deber o favor
  xpLec('icf-sc-ciudadania-1', [
    ['Derecho, deber o favor',
      xpMira('hoja', 'Tres palabras que se confunden: **derecho**, **deber** y **favor**. La diferencia está en quién está obligado.', { paras: [['Que el hospital público atienda una urgencia.'], ['Respetar la fila del bus.'], ['Que un amigo te preste su cuaderno.']] }, [
        ['La urgencia se puede exigir: es un derecho.', { luz: [0], nota: { 0: 'derecho' } }],
        ['Respetar la fila es una obligación de cada uno: es un deber.', { luz: [1], nota: { 1: 'deber' } }],
        ['Nadie obliga al amigo a prestar el cuaderno: es un favor.', { luz: [2], nota: { 2: 'favor' } }],
        ['Un derecho se exige; un deber se cumple; un favor se agradece.', {}],
        ['Ojo con el lado desde el que miras: lo que te deben es tu derecho; lo que te toca, tu deber.', {}],
      ], 'Un derecho se exige, un deber se cumple y un favor se agradece.'),
      xpHaz('hoja', 'Pon al margen qué es cada cosa.', { modo: 'margen', rotulos: ['favor', 'derecho', 'deber'], meta: [1, 2, 0], paras: [['Que el colegio público te reciba.'], ['Cuidar el agua del barrio.'], ['Que tu prima te lleve en su moto.']], pista: 'Pregúntate quién está obligado: tú, alguien contigo o nadie.' }, 'Que te reciban es un derecho, cuidar el agua es un deber y que te lleven es un favor.')],
    ['Un derecho se exige',
      xpMira('dibujo', 'Si alguien te niega un derecho, no tienes que pedirlo como favor: lo **reclamas**.', { dib: ventanilla, v: VV({ cole: 'hospital' }), alto: 210 }, [
        ['Un señor pide en el hospital público la historia clínica de su hija.', { cole: 'hospital', pide: 1, atiende: 1, r: 'pide la historia clínica' }],
        ['Le responden que vuelva cuando haya tiempo.', { cole: 'hospital', pide: 1, atiende: 'otro día', r: '«vuelva otro día»' }],
        ['Él no ruega: escribe una petición respetuosa.', { cole: 'hospital', pide: 1, atiende: 1, carta: 1, r: 'derecho de petición' }],
        ['La entidad está obligada a responder. Si un derecho fundamental sigue en peligro, está la tutela.', { cole: 'hospital', pide: 1, atiende: 1, carta: 1, r: 'responder es su deber' }],
      ], 'Un derecho se reclama con herramientas como el derecho de petición o la tutela; no se ruega.'),
      xpHaz('hoja', 'Pon al margen si cada cosa se agradece o se exige.', { modo: 'margen', rotulos: ['se exige', 'se agradece'], meta: [1, 0], paras: [['Que una amiga te comparta su almuerzo.'], ['Recibir respuesta a tu petición.']], pista: 'Si alguien está obligado a hacerlo, se exige.' }, 'Compartir el almuerzo es un favor y se agradece; recibir respuesta es tu derecho y se exige.')],
    ['Derechos y deberes van juntos',
      xpMira('hoja', 'A cada derecho le corresponde el **deber** de alguien. Y quien tiene un derecho también tiene deberes.', { paras: [['Derecho a estudiar', '→', 'deber del Estado de dar cupo.'], ['Derecho a un ambiente sano', '→', 'deber de no botar basura al río.']] }, [
        ['Tu derecho a estudiar obliga al Estado a darte un cupo.', { luz: [0, 2], nota: { 0: 'derecho → deber' } }],
        ['Tu derecho a un ambiente sano viene con el deber de cuidarlo.', { luz: [3, 5], nota: { 1: 'derecho → deber' } }],
        ['Por eso no hay derechos sueltos: siempre hay alguien a quien le toca algo.', {}],
        ['Y quien tiene derechos también tiene deberes con los demás.', {}],
      ], 'A cada derecho le corresponde un deber, de una autoridad o de cada persona.'),
      xpHaz('fichas', 'Pon a cada derecho el deber que va con él.', { slots: fila('derecho a un ambiente sano', 'derecho a ser atendido en el hospital'), fichas: ['no botar basura al río', 'atender sin demoras injustas', 'prestar el carro', 'saludar a todos'], meta: ['no botar basura al río', 'atender sin demoras injustas'], alto: 190, pista: 'Piensa qué tiene que hacer alguien para que ese derecho se cumpla.' }, 'El ambiente sano exige no contaminar; ser atendido exige que el hospital atienda.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Clasifica lo que pasó en el barrio.', { slots: fila('derecho', 'deber', 'favor'), fichas: ['recibir respuesta', 'cuidar el parque', 'que un vecino te preste sal', 'botar basura'], meta: ['recibir respuesta', 'cuidar el parque', 'que un vecino te preste sal'], alto: 190, pista: 'Se exige, se cumple o se agradece.' }, 'Recibir respuesta es un derecho, cuidar el parque es un deber y que un vecino preste sal es un favor.')],
  ], 'Un derecho se exige, un deber se cumple y un favor se agradece; derechos y deberes van juntos.');

  xpAmplia('icf-sc-ciudadania-1', {
    conecta: 'icf-sc-constitucion-2',
    desde: [
      ['Desde cero: qué es un derecho',
        xpMira('dibujo', 'Un **derecho** es algo que una persona puede **exigir** porque una norma se lo reconoce.', { dib: ventanilla, v: VV({}), alto: 210 }, [
          ['En la lección de mecanismos viste la petición y la tutela. Aquí veremos qué se puede exigir.', { cole: 1 }],
          ['Una estudiante va al colegio: tiene derecho a estudiar.', { cole: 1, pide: 1, r: 'derecho a estudiar' }],
          ['Ese derecho no depende de que alguien sea amable: una norma se lo reconoce.', { cole: 1, pide: 1, atiende: 1, r: 'lo reconoce una norma' }],
          ['Por eso se puede exigir, incluso por escrito.', { cole: 1, pide: 1, atiende: 1, carta: 1, r: 'se puede exigir' }],
        ], 'Un derecho es algo que se puede exigir porque una norma lo reconoce.'),
        xpHaz('fichas', 'Pon en cada lugar lo que corresponde.', { slots: fila('lo puedes exigir', 'lo debes cumplir'), fichas: ['que te atiendan en urgencias', 'respetar a los demás', 'que te regalen un dulce', 'ganar siempre'], meta: ['que te atiendan en urgencias', 'respetar a los demás'], alto: 190, pista: 'Un derecho se exige; un deber se cumple. Un regalo no es ninguno de los dos.' }, 'La atención de urgencias se exige; respetar a los demás se cumple.')],
    ],
    despues: [
      ['Más difícil: los derechos tienen límites',
        xpMira('hoja', 'Tener un derecho no permite todo: los derechos de una persona **terminan donde empiezan** los de los demás.', { paras: [['Opinar en la asamblea del colegio.'], ['Poner música a todo volumen a medianoche.']] }, [
          ['Opinar en la asamblea es usar el derecho a expresarse.', { luz: [0], nota: { 0: 'usa su derecho' } }],
          ['La música a medianoche también parece libertad…', { luz: [1] }],
          ['…pero pisa el derecho de los vecinos a descansar: se pasa del límite.', { luz: [1], nota: { 1: 'se pasa' } }],
          ['La pregunta clave: ¿esto afecta el derecho de otra persona?', {}],
        ], 'Un derecho se usa sin pisar los derechos de los demás.'),
        xpHaz('hoja', 'Pon al margen si cada persona usa su derecho o se pasa del límite.', { modo: 'margen', rotulos: ['se pasa del límite', 'usa su derecho'], meta: [1, 0], paras: [['Publicar una opinión sobre la tienda del barrio.'], ['Publicar mentiras sobre una compañera para humillarla.']], pista: 'Pregúntate si esa acción daña el derecho de otra persona.' }, 'Opinar es usar el derecho a expresarse; humillar con mentiras pisa los derechos de la compañera.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta si algo es un derecho, un deber o un favor, casi siempre con un caso.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Un funcionario de la alcaldía dice que contestará una petición «cuando pueda, como un favor». Según la Constitución, contestarla es:'], ['un favor que se agradece'], ['un deber de la autoridad'], ['un derecho del funcionario'], ['algo opcional']] }, [
        ['La petición es un derecho del ciudadano: la autoridad debe responder.', { luz: [0] }],
        ['La A y la D tratan la respuesta como si fuera voluntaria: no lo es.', { luz: [1, 4], nota: { 1: 'no es favor', 4: 'no es opcional' } }],
        ['La C confunde a quién le toca: el derecho es del ciudadano.', { luz: [3], nota: { 3: 'al revés' } }],
        ['Contestar es un deber de la autoridad. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Si alguien está obligado a hacerlo, no es un favor: es su deber.'),
      xpHaz('hoja', 'Un compañero se queda una hora más para explicarte una tarea. Eso es:', { modo: 'toca', letras: ABCD, meta: [3], paras: [['un derecho tuyo'], ['un deber de él'], ['una norma jurídica'], ['un favor']], pista: '¿Él está obligado a quedarse?' }, 'Nadie lo obliga: es un favor.')],
    cierre: 'Un derecho se exige, un deber se cumple y un favor se agradece. Derechos y deberes van juntos, y cada derecho tiene un límite.',
  });

  // ----------------------------------------------------------------- 2 · el Estado completo: niveles, cortes y Registraduría
  xpLec('icf-sc-ciudadania-2', [
    ['Quién manda en cada nivel',
      xpMira('dibujo', 'En cada nivel hay **quien gobierna** y **quien hace las normas**, y cada norma tiene su nombre.', { dib: niveles, v: NV({ k: 3 }), alto: 210 }, [
        ['En la Nación gobierna el presidente; el Congreso hace las leyes.', { k: 3, nor: 1, r: 'leyes' }],
        ['En el departamento, el gobernador; la asamblea expide ordenanzas.', { k: 3, nor: 1, r: 'ordenanzas' }],
        ['En el municipio, el alcalde; el concejo expide acuerdos.', { k: 3, nor: 1, r: 'acuerdos' }],
        ['Presidente, gobernadores y alcaldes se eligen por voto para cuatro años.', { k: 3, nor: 1, r: 'cuatro años' }],
      ], 'Ley del Congreso, ordenanza de la asamblea y acuerdo del concejo.'),
      xpHaz('hoja', 'Pon al margen qué norma expide cada corporación.', { modo: 'margen', rotulos: ['acuerdos', 'leyes', 'ordenanzas'], meta: [1, 2, 0], paras: [['El Congreso de la República'], ['La asamblea departamental'], ['El concejo municipal']], pista: 'Cada corporación tiene su propia clase de norma: recuerda la lista de la explicación.' }, 'El Congreso expide leyes, la asamblea ordenanzas y el concejo acuerdos.')],
    ['Las altas cortes',
      xpMira('hoja', 'Entre las **altas cortes**, tres conviene conocer primero: cada una decide un tipo de caso.', { paras: [['Corte Constitucional:', 'cuida la Constitución y revisa tutelas.'], ['Corte Suprema de Justicia:', 'la más alta en lo penal, lo civil y lo laboral.'], ['Consejo de Estado:', 'demandas contra decisiones de las autoridades.']] }, [
        ['Si una ley parece ir contra la Constitución, decide la Corte Constitucional.', { luz: [0, 1], nota: { 0: 'la Constitución' } }],
        ['Un delito, un contrato o un despido pueden llegar, al final, a la Corte Suprema.', { luz: [2, 3], nota: { 1: 'justicia ordinaria' } }],
        ['Una demanda contra una autoridad empieza en un juzgado administrativo y puede llegar al Consejo de Estado.', { luz: [4, 5], nota: { 2: 'el Estado es parte' } }],
        ['Pregúntate de qué se trata el caso antes de pensar en la corte.', {}],
      ], 'Constitucional: la Constitución. Suprema: lo penal, civil y laboral. Consejo de Estado: cabeza de las demandas contra las autoridades.'),
      xpHaz('hoja', 'Pon al margen qué alta corte decide cada caso.', { modo: 'margen', rotulos: ['Consejo de Estado', 'Corte Constitucional', 'Corte Suprema de Justicia'], meta: [1, 2, 0], paras: [['Una ley parece ir contra la Constitución.'], ['Un caso de un robo llega a la corte más alta de lo penal.'], ['Alguien demanda una decisión de una gobernación.']], pista: 'Primero mira de qué trata el caso: la Constitución, un delito o una decisión del Estado.' }, 'La ley dudosa va a la Corte Constitucional, el robo a la Corte Suprema y la demanda contra la gobernación al Consejo de Estado.')],
    ['Las elecciones y los documentos',
      xpMira('dibujo', 'Para que el voto sea confiable existe la **organización electoral**: la Registraduría y el Consejo Nacional Electoral.', { dib: ventanilla, v: VV({}), alto: 210 }, [
        ['La Registraduría organiza las elecciones.', { pide: 1, r: 'organiza elecciones' }],
        ['También expide la tarjeta de identidad y, a los dieciocho años, la cédula.', { pide: 'cédula', r: 'documentos de identidad' }],
        ['El Consejo Nacional Electoral vigila a los partidos y las campañas.', { pide: 1, atiende: 'partidos', r: 'vigila partidos' }],
        ['Ojo: las dos son electorales, pero hacen cosas distintas.', { pide: 'cédula', atiende: 'partidos', r: 'dos tareas distintas' }],
      ], 'La Registraduría organiza elecciones y expide documentos; el Consejo Nacional Electoral vigila partidos y campañas.'),
      xpHaz('fichas', 'Pon a cada tarea la entidad que la hace.', { slots: fila('expide la tarjeta de identidad', 'vigila a los partidos'), fichas: ['Registraduría', 'Consejo Nacional Electoral', 'Congreso', 'Corte Suprema'], meta: ['Registraduría', 'Consejo Nacional Electoral'], alto: 190, pista: 'Una entidad expide documentos y la otra mira a quienes hacen campaña.' }, 'La Registraduría expide los documentos y el Consejo Nacional Electoral vigila a los partidos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Pon cada asunto con su autoridad. La segunda es una demanda contra una decisión de la gobernación.', { slots: fila('hueco en la calle', 'decisión demandada', 'nueva tarjeta de identidad'), fichas: ['alcaldía', 'Consejo de Estado', 'Registraduría', 'Congreso'], meta: ['alcaldía', 'Consejo de Estado', 'Registraduría'], alto: 190, pista: 'Pregúntate de qué territorio es cada asunto y de qué tipo es el caso.' }, 'El hueco a la alcaldía, la demanda al Consejo de Estado y la tarjeta a la Registraduría.')],
  ], 'Tres niveles con su gobierno y sus normas, tres de las altas cortes, y la Registraduría para votar y tener documentos.');

  xpAmplia('icf-sc-ciudadania-2', {
    conecta: 'icf-sc-ciudadania-1',
    desde: [
      ['Desde cero: un Estado por niveles',
        xpMira('dibujo', 'El Estado no es un solo edificio: está organizado en **tres niveles** territoriales.', { dib: niveles, v: NV({ k: 0 }), alto: 210 }, [
          ['Ya sabes qué se puede exigir. Ahora veremos a quién se le exige.', { k: 0 }],
          ['Arriba, la Nación: lo que vale para todo el país.', { k: 1, r: 'todo el país' }],
          ['En medio, cada departamento, como Antioquia o Nariño.', { k: 2, r: 'un departamento' }],
          ['Abajo, cada municipio, el más cercano a la gente.', { k: 3, r: 'un municipio' }],
        ], 'Nación, departamento y municipio: tres niveles con sus propias autoridades.'),
        xpHaz('fichas', 'Pon a quien gobierna en cada nivel.', { slots: fila('país', 'departamento', 'municipio'), fichas: ['presidente', 'gobernador', 'alcalde', 'rector', 'juez'], meta: ['presidente', 'gobernador', 'alcalde'], alto: 190, pista: 'El rector y el juez no gobiernan un territorio.' }, 'Presidente, gobernador y alcalde.')],
    ],
    despues: [
      ['Más difícil: cada nivel en su asunto',
        xpMira('dibujo', 'Un mismo problema puede ser de un nivel o de otro según **a quién afecta**.', { dib: niveles, v: NV({ k: 3 }), alto: 210 }, [
          ['Un parque del barrio afecta a un municipio: va a la alcaldía.', { k: 3, r: 'barrio → alcaldía' }],
          ['Una vía que une varios municipios puede ser del departamento.', { k: 3, r: 'varios municipios → gobernación' }],
          ['Una ley para todo el país la hace el Congreso.', { k: 3, nor: 1, r: 'todo el país → Congreso' }],
        ['Si reclamas en el nivel equivocado, te mandan a otra puerta: pregunta primero a quién afecta.', { k: 3, r: 'primero: ¿a quién afecta?' }],
        ], 'Pregúntate a qué territorio afecta el asunto para saber a qué nivel acudir.'),
        xpHaz('hoja', 'Pon al margen a qué autoridad le toca cada asunto.', { modo: 'margen', rotulos: ['gobernación', 'alcaldía'], meta: [1, 0], paras: [['Arreglar el parque del barrio.'], ['Arreglar una vía que une varios municipios del departamento.']], pista: '¿Afecta a un solo municipio o a varios del departamento?' }, 'El parque es del municipio; la vía entre municipios, del departamento.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué institución hace qué. Ojo con las que suenan parecido.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Una joven cumple dieciocho años y quiere sacar su cédula para votar. Debe acudir a:'], ['el Consejo Nacional Electoral'], ['la Corte Constitucional'], ['la Registraduría Nacional del Estado Civil'], ['la asamblea departamental']] }, [
        ['La cédula es un documento de identidad.', { luz: [0] }],
        ['La A suena electoral, pero vigila partidos: no expide cédulas.', { luz: [1], nota: { 1: 'vigila partidos' } }],
        ['La B cuida la Constitución y la D expide ordenanzas.', { luz: [2, 4], nota: { 2: 'Constitución', 4: 'ordenanzas' } }],
        ['La Registraduría expide los documentos. La C es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Para cada institución, recuerda su tarea: la Registraduría expide documentos y organiza elecciones.'),
      xpHaz('hoja', 'Un vecino cree que una ley va contra la Constitución. Puede demandarla ante:', { modo: 'toca', letras: ABCD, meta: [0], paras: [['la Corte Constitucional'], ['la Registraduría'], ['el concejo municipal'], ['la alcaldía']], pista: '¿Qué corte cuida la Constitución?' }, 'La Corte Constitucional decide si una ley va contra la Constitución.')],
    cierre: 'Tres niveles con su gobierno, tres de las altas cortes y la Registraduría para votar y tener documentos.',
  });

  // -------------------------------------------------------------------------------------------------- 3 · un país diverso
  xpLec('icf-sc-ciudadania-3', [
    ['Los grupos étnicos',
      xpMira('hoja', 'El Estado reconoce **grupos étnicos** con historia, costumbres y, a veces, lengua propias.', { paras: [['Pueblos indígenas,', 'como los wayuu, los nasa o los emberá.'], ['Comunidades negras o afrocolombianas,', 'sobre todo en el Pacífico y el Caribe.'], ['Raizales, palenqueros y pueblo Rrom.']] }, [
        ['Hay más de cien pueblos indígenas, cada uno con su historia.', { luz: [0, 1], nota: { 0: 'indígenas' } }],
        ['Las comunidades negras viven en muchas regiones, sobre todo en las costas.', { luz: [2, 3], nota: { 1: 'afrocolombianas' } }],
        ['Los raizales son del archipiélago, los palenqueros de San Basilio y el pueblo Rrom es el gitano.', { luz: [4], nota: { 2: 'tres grupos más' } }],
        ['Todos son colombianos y todos tienen los mismos derechos.', { luz: [0, 2, 4] }],
      ], 'Grupos étnicos: indígenas, afrocolombianos, raizales, palenqueros y pueblo Rrom.'),
      xpHaz('hoja', 'Pon al margen de qué grupo se habla en cada oración.', { modo: 'margen', rotulos: ['raizales', 'palenqueros', 'pueblos indígenas'], meta: [1, 2, 0], paras: [['Viven en San Basilio de Palenque.'], ['Tienen resguardos, como los wayuu de La Guajira.'], ['Viven en el archipiélago de San Andrés.']], pista: 'Fíjate en el lugar: el archipiélago, San Basilio o un resguardo.' }, 'San Basilio es de los palenqueros, los resguardos de los indígenas y el archipiélago de los raizales.')],
    ['Las lenguas',
      xpMira('dibujo', 'En Colombia se hablan muchas lenguas. El **castellano** es oficial en todo el país; las demás, en sus territorios.', { dib: pared, v: PV({ k: 1 }), alto: 214 }, [
        ['El castellano sirve en todo el país.', { k: 1, r: 'oficial en todo el país' }],
        ['El wayuunaiki es oficial en el territorio wayuu.', { k: 2, r: 'oficial en su territorio' }],
        ['El creole en San Andrés y la lengua palenquera en San Basilio.', { k: 4, r: 'creole y palenquero' }],
        ['Y más de sesenta lenguas indígenas, como el nasa yuwe del Cauca.', { k: 5, gente: 1, r: 'muchas lenguas' }],
      ], 'El castellano es oficial en todo el país y las lenguas de los grupos étnicos, en sus territorios.'),
      xpHaz('fichas', 'Pon cada lengua donde es oficial.', { slots: fila('en todo el país', 'solo en su territorio'), fichas: ['castellano', 'nasa yuwe', 'portugués', 'francés'], meta: ['castellano', 'nasa yuwe'], alto: 190, pista: 'El portugués y el francés no son lenguas oficiales de Colombia.' }, 'El castellano en todo el país; el nasa yuwe, en su territorio.')],
    ['Derechos de los grupos étnicos',
      xpMira('hoja', 'La diversidad trae **derechos concretos**: territorios colectivos y la **consulta previa**.', { paras: [['Resguardo:', 'territorio indígena de la comunidad, que no se vende.'], ['Título colectivo:', 'tierras de una comunidad negra, de todos.'], ['Consulta previa:', 'se pregunta antes de un proyecto en el territorio.']] }, [
        ['El resguardo es de toda la comunidad indígena: no se puede vender.', { luz: [0, 1], nota: { 0: 'resguardo' } }],
        ['Las comunidades negras pueden tener títulos colectivos sobre sus tierras.', { luz: [2, 3], nota: { 1: 'título colectivo' } }],
        ['Antes de una mina o una represa en su territorio, hay que consultar al grupo.', { luz: [4, 5], nota: { 2: 'consulta previa' } }],
        ['Son derechos de las comunidades, no favores del gobierno.', {}],
      ], 'Resguardos, títulos colectivos y consulta previa protegen a los grupos étnicos.'),
      xpHaz('hoja', 'Pon al margen qué derecho se nombra en cada caso.', { modo: 'margen', rotulos: ['resguardo', 'consulta previa'], meta: [1, 0], paras: [['Antes de una represa en un territorio indígena, se pregunta a la comunidad.'], ['Una tierra que es de toda la comunidad indígena y no se vende.']], pista: '¿Es preguntar antes o es la tierra de la comunidad?' }, 'Preguntar antes de la represa es la consulta previa; la tierra de la comunidad es el resguardo.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una escuela del Vaupés quiere enseñar a leer en tucano y en castellano. Pon lo que dice la Constitución.', { slots: fila('¿puede hacerlo?'), fichas: ['sí puede', 'no puede', 'solo con permiso del Congreso'], meta: ['sí puede'], alto: 190, pista: 'Recuerda dónde son oficiales las lenguas de los grupos étnicos.' }, 'Sí: el tucano es oficial en su territorio, así que la escuela puede enseñar en las dos lenguas.')],
  ], 'Colombia es pluriétnica y multicultural: grupos étnicos con lenguas oficiales en sus territorios, tierras colectivas y consulta previa.');

  xpAmplia('icf-sc-ciudadania-3', {
    conecta: 'icf-sc-ciudadania-2',
    desde: [
      ['Desde cero: qué es la diversidad',
        xpMira('dibujo', 'Colombia es un país **pluriétnico** y **multicultural**: muchos pueblos y muchas formas de vivir en un mismo Estado.', { dib: pared, v: PV({}), alto: 214 }, [
          ['El Estado tiene niveles e instituciones. Ahora miramos a su gente.', { gente: 1 }],
          ['Pluriétnico: viven varios pueblos con historias propias.', { gente: 1, r: 'varios pueblos' }],
          ['Multicultural: conviven muchas formas de vivir, de creer y de hablar.', { gente: 1, k: 3, r: 'muchas culturas' }],
          ['La Constitución reconoce y protege esa diversidad.', { gente: 1, k: 5, r: 'se reconoce y se protege' }],
        ], 'Pluriétnico: varios pueblos. Multicultural: muchas formas de vivir. La Constitución protege esa diversidad.'),
        xpHaz('fichas', 'Pon cada palabra con lo que significa.', { slots: fila('pluriétnico', 'multicultural'), fichas: ['varios pueblos', 'muchas formas de vivir', 'muchas ciudades', 'una sola lengua'], meta: ['varios pueblos', 'muchas formas de vivir'], alto: 190, pista: '«Étnico» habla de pueblos; «cultural», de formas de vivir.' }, 'Pluriétnico: varios pueblos. Multicultural: muchas formas de vivir.')],
    ],
    despues: [
      ['Más difícil: igualdad sin discriminación',
        xpMira('hoja', 'Reconocer la diversidad también es **no discriminar**: nadie vale menos por su origen, su lengua o su religión.', { paras: [['Un hospital atiende a un anciano en su propia lengua.'], ['Una tienda no contrata a alguien por su acento costeño.']] }, [
          ['Atender al anciano en su lengua respeta la igualdad.', { luz: [0], nota: { 0: 'respeta' } }],
          ['No contratar a alguien por su acento es tratarlo peor por su origen.', { luz: [1], nota: { 1: 'discrimina' } }],
          ['La pregunta clave: ¿se trata distinto a alguien por quién es?', {}],
          ['La Constitución dice que todas las personas nacen libres e iguales.', { luz: [0, 1] }],
        ], 'Discriminar es tratar peor a alguien por su origen, su lengua o su religión; la Constitución lo prohíbe.'),
        xpHaz('hoja', 'Pon al margen si cada caso respeta la igualdad o discrimina.', { modo: 'margen', rotulos: ['discrimina', 'respeta la igualdad'], meta: [1, 0], paras: [['Un colegio ofrece clases en castellano y en la lengua de la comunidad.'], ['Un bus no deja subir a una familia por su ropa tradicional.']], pista: '¿Alguien recibe un trato peor por quién es?' }, 'Las clases en dos lenguas respetan la igualdad; negar el bus por la ropa tradicional discrimina.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta por los derechos de los grupos étnicos y por la igualdad.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Una empresa quiere construir una represa que inundaría parte de un territorio afrocolombiano. Antes de hacerlo debe:'], ['pedir permiso solo al alcalde'], ['consultar previamente a la comunidad'], ['comprar las tierras a una persona'], ['avisar después de construir']] }, [
        ['El proyecto afecta a un grupo étnico en su territorio.', { luz: [0] }],
        ['La A deja por fuera a la comunidad y la D llega tarde.', { luz: [1, 4], nota: { 1: 'sin la comunidad', 4: 'tarde' } }],
        ['La C olvida que esas tierras son colectivas.', { luz: [3], nota: { 3: 'son colectivas' } }],
        ['Hay que consultar antes. La B es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Si un proyecto afecta a un grupo étnico en su territorio, se le consulta antes.'),
      xpHaz('hoja', 'Que en el resguardo se pueda estudiar en la lengua de la comunidad se explica porque:', { modo: 'toca', letras: ABCD, meta: [2], paras: [['el castellano está prohibido'], ['lo decide cada profesor'], ['las lenguas étnicas son oficiales en sus territorios'], ['así lo ordena la Registraduría']], pista: '¿Dónde son oficiales las lenguas de los grupos étnicos?' }, 'Las lenguas de los grupos étnicos son oficiales en sus territorios.')],
    cierre: 'Colombia es pluriétnica y multicultural: lenguas oficiales en sus territorios, tierras colectivas, consulta previa e igualdad.',
  });
}
;
//#archivo js/explora-icf-sc-2.js
// Preicfes · Sociales, mundo 2 «Participación y Control» (Explora, escena «hoja»). Casos cortos propios.
xpLec('icf-sc-participacion-1', [
  ['Elegir y decidir',
    xpMira('hoja', 'Empecemos por la idea: se puede **elegir a quien decide** o **decidir** directamente.', { paras: [['Votar por una gobernadora.'], ['Votar si se deroga una norma.'], ['El Congreso aprueba una ley.'], ['Firmar un proyecto ciudadano.']] }, [
      ['Elegir a alguien: democracia representativa.', { luz: [0], nota: { 0: 'representativa' } }],
      ['Decidir con el voto: participativa.', { luz: [1], nota: { 1: 'participativa' } }],
      ['Si deciden los elegidos, es representativa.', { luz: [2], nota: { 2: 'representativa' } }],
      ['Si actúan los ciudadanos, participativa.', { luz: [3], nota: { 3: 'participativa' } }],
      ['Colombia reconoce las dos desde 1991.', {}],
    ], 'Representativa: eligen y otros deciden. Participativa: deciden los ciudadanos.'),
    xpHaz('hoja', 'Subraya los **dos** casos de democracia participativa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['Elegir concejales.'], ['Responder una consulta popular.'], ['Votar un referendo.'], ['Un senador presenta un proyecto.']], pista: 'En alguna decide un elegido, no la gente.' }, 'En la consulta y el referendo decide la gente.')],
  ['Cada mecanismo, su uso',
    xpMira('hoja', 'Segunda idea: pregunta **qué se somete** a la gente.', { paras: [['¿Aprueba esta norma?'], ['¿Apoya esta decisión del presidente?'], ['¿Está de acuerdo con este proyecto del municipio?'], ['Hablemos del parque, sin votar.']] }, [
      ['Si se vota una norma, es un referendo.', { luz: [0], nota: { 0: 'referendo' } }],
      ['Una decisión del presidente: plebiscito.', { luz: [1], nota: { 1: 'plebiscito' } }],
      ['Un asunto de interés público: consulta popular.', { luz: [2], nota: { 2: 'consulta' } }],
      ['Conversar con el concejo: cabildo abierto.', { luz: [3], nota: { 3: 'cabildo' } }],
      ['Presentar una norma con firmas: iniciativa.', {}],
    ], 'Norma: referendo. Presidente: plebiscito. Asunto: consulta. Hablar: cabildo.'),
    xpHaz('hoja', 'Pon al margen el mecanismo.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['cabildo abierto', 'referendo', 'plebiscito'], meta: [1, 2, 0], paras: [['Votar para derogar una ley.'], ['El presidente pide apoyo a su política.'], ['Discutir con el concejo un problema.']], pista: 'Alguno no va ahí: ¿norma, decisión o conversación?' }, 'Ley, decisión presidencial y conversación.')],
  ['Retirar del cargo',
    xpMira('hoja', 'Tercera idea: la **revocatoria** tiene condiciones.', { letras: ['A', 'B', 'C', 'D'], paras: [['Alcaldesa con dos años que no cumple su programa.'], ['Presidente.'], ['Senador.'], ['Gobernador con tres meses.']] }, [
      ['A la alcaldesa sí se la puede revocar.', { luz: [0], nota: { 0: 'sí' } }],
      ['Al presidente no se le puede revocar.', { luz: [1], tacha: [1], nota: { 1: 'no' } }],
      ['A los congresistas tampoco.', { luz: [2], tacha: [2], nota: { 2: 'no' } }],
      ['El gobernador aún no: falta que pase un año.', { luz: [3], nota: { 3: 'todavía no' } }],
      ['Es por incumplir el programa de gobierno o por descontento ciudadano.', { luz: [0] }],
    ], 'Solo alcaldes y gobernadores, y después de un año.'),
    xpHaz('hoja', '**Tacha** a quienes **no** se les puede revocar el mandato.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 3], paras: [['Una representante a la Cámara'], ['Un gobernador con dos años'], ['Una alcaldesa con quince meses'], ['La presidenta']], pista: 'Alguna de las tachadas es alcalde o gobernador con más de un año.' }, 'Ni congresistas ni presidentes.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un pueblo quiere proponer un acuerdo al concejo reuniendo firmas. Subraya el mecanismo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Plebiscito'], ['Revocatoria'], ['Iniciativa popular'], ['Tutela']], pista: 'No apoyan al presidente ni retiran a nadie: presentan una norma.' }, 'Presentar una norma con firmas es una iniciativa.')],
], 'Quién decide, qué se somete y a quién se aplica.');

xpLec('icf-sc-participacion-2', [
  ['Dinero, conducta, delito',
    xpMira('hoja', 'Empecemos por la idea: una misma falta abre **preguntas distintas**.', { paras: [['Pagaron un hospital que no se construyó.'], ['¿Cuánto dinero se perdió?'], ['¿El director incumplió su deber?'], ['¿Hubo un delito?']] }, [
      ['Arriba está la falta.', { luz: [0] }],
      ['Por el dinero pregunta la Contraloría.', { luz: [1], nota: { 1: 'Contraloría' } }],
      ['Por la conducta, la Procuraduría.', { luz: [2], nota: { 2: 'Procuraduría' } }],
      ['Por el delito, la Fiscalía.', { luz: [3], nota: { 3: 'Fiscalía' } }],
      ['Una respuesta no reemplaza a las otras.', {}],
    ], 'Contraloría: dinero. Procuraduría: conducta. Fiscalía: delito.'),
    xpHaz('hoja', 'Pon al margen quién pregunta.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['Fiscalía', 'Contraloría', 'Procuraduría'], meta: [1, 2, 0], paras: [['¿Quién devuelve lo pagado de más?'], ['¿El inspector abusó de su cargo y debe ser sancionado?'], ['¿Hay que acusarlo ante un juez penal?']], pista: 'Busca dinero, sanción o acusación.' }, 'Devolver, sancionar y acusar.')],
  ['¿Dónde están?',
    xpMira('hoja', 'Segunda idea: no todos son **organismos de control**.', { paras: [['Contraloría'], ['Procuraduría'], ['Defensoría y personerías'], ['Fiscalía']] }, [
      ['La Contraloría es de control: el fiscal, del dinero.', { luz: [0], nota: { 0: 'control' } }],
      ['La Procuraduría dirige el Ministerio Público: control.', { luz: [1], nota: { 1: 'control' } }],
      ['La Defensoría y las personerías también son Ministerio Público.', { luz: [2], nota: { 2: 'control' } }],
      ['La Fiscalía no: es de la rama judicial.', { luz: [3], nota: { 3: 'rama judicial' } }],
      ['Investigar delitos no es lo mismo que vigilar el gasto.', {}],
    ], 'La Fiscalía investiga delitos, pero es de la rama judicial.'),
    xpHaz('hoja', '**Tacha** lo que **no** es un organismo de control.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Contraloría'], ['Fiscalía'], ['Procuraduría'], ['Congreso']], pista: 'Alguna de las tachadas vigila el dinero o la conducta.' }, 'La Fiscalía es judicial y el Congreso, legislativo.')],
  ['Los ojos de la gente',
    xpMira('hoja', 'Tercera idea: una **veeduría** vigila, pero no castiga.', { letras: ['A', 'B', 'C', 'D'], paras: [['Pedir copia del contrato.'], ['Visitar la obra.'], ['Multar al contratista.'], ['Denunciar ante la Contraloría.']] }, [
      ['Pedir información: sí puede.', { luz: [0], nota: { 0: 'sí' } }],
      ['Mirar y comparar: sí.', { luz: [1], nota: { 1: 'sí' } }],
      ['Multar: no, eso es del Estado.', { luz: [2], tacha: [2], nota: { 2: 'no' } }],
      ['Denunciar lo que encontró: sí.', { luz: [3], nota: { 3: 'sí' } }],
      ['Es control social: lo hacen los ciudadanos.', {}],
    ], 'La veeduría pide, mira y denuncia; sancionar es del Estado.'),
    xpHaz('hoja', 'Subraya lo que **sí** puede hacer una veeduría.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Encarcelar al alcalde'], ['Revisar lo que se pagó'], ['Firmar el contrato']], pista: 'Esa es tarea de jueces o de la alcaldía.' }, 'Revisar es vigilar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Una funcionaria atiende solo a sus amigos, sin que se pierda dinero. Subraya quién la investiga.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Contraloría'], ['Congreso'], ['Procuraduría']], pista: 'No se perdió dinero: se discute su conducta.' }, 'La conducta de un funcionario es de la Procuraduría.')],
], 'Cada quien con su pregunta, y la gente con los ojos abiertos.');

xpLec('icf-sc-participacion-3', [
  ['La regla mayor',
    xpMira('hoja', 'Empecemos por la idea: las normas tienen **escalones**.', { paras: [['Constitución'], ['Ley del Congreso'], ['Acuerdo de un concejo'], ['Regla de un colegio']] }, [
      ['Arriba está la Constitución.', { luz: [0], nota: { 0: 'manda más' } }],
      ['Debajo, las leyes del Congreso.', { luz: [1] }],
      ['Debajo, lo que decide un concejo.', { luz: [2] }],
      ['Y las reglas de cada institución.', { luz: [3], nota: { 3: 'manda menos' } }],
      ['Si una de abajo contradice a la de arriba, no vale.', { luz: [0] }],
    ], 'Ninguna norma puede contradecir a la Constitución.'),
    xpHaz('hoja', 'La Constitución protege la libertad de cultos. Subraya la norma que **no** valdría.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Un acuerdo crea un parque.'], ['Una ley sube un impuesto.'], ['Un colegio público obliga a rezar.']], pista: 'Esa no choca con la libertad de cultos.' }, 'Obligar a rezar choca con la regla mayor.')],
  ['Tres caminos',
    xpMira('hoja', 'Segunda idea: para reformarla hay **tres caminos**.', { paras: [['El Congreso la discute en ocho debates.'], ['Los ciudadanos votan sí o no a un texto.'], ['El pueblo elige a quienes la van a reformar.']] }, [
      ['En el Congreso: acto legislativo.', { luz: [0], nota: { 0: 'acto legislativo' } }],
      ['Dos períodos seguidos: no es de un día para otro.', { luz: [0] }],
      ['Con el voto sobre un texto: referendo.', { luz: [1], nota: { 1: 'referendo' } }],
      ['Con miembros elegidos para eso: asamblea constituyente.', { luz: [2], nota: { 2: 'constituyente' } }],
      ['Los tres son más difíciles que hacer una ley.', {}],
    ], 'Acto legislativo, referendo o asamblea constituyente.'),
    xpHaz('hoja', 'Pon al margen el camino.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['referendo', 'acto legislativo', 'constituyente'], meta: [2, 0, 1], paras: [['Se eligen setenta miembros para redactarla.'], ['La gente vota un artículo nuevo.'], ['Senado y Cámara la debaten ocho veces.']], pista: 'Mira quién discute o quién vota.' }, 'Miembros elegidos, voto y Congreso.')],
  ['¿Por qué tan difícil?',
    xpMira('hoja', 'Tercera idea: la **lentitud** tiene un para qué.', { paras: [['Una mayoría de un día quiere quitarle el voto a un grupo.'], ['Con ocho debates el país alcanza a enterarse.'], ['La Corte revisa el trámite.'], ['Y mira que no la reemplacen por otra.']] }, [
      ['Las mayorías cambian; los derechos deben quedar.', { luz: [0], nota: { 0: 'riesgo' } }],
      ['El tiempo permite discutir.', { luz: [1], nota: { 1: 'freno' } }],
      ['La Corte Constitucional vigila el procedimiento.', { luz: [2], nota: { 2: 'vigila' } }],
      ['Reformar es cambiar partes; sustituir es cambiarla por otra.', { luz: [3], nota: { 3: 'límite' } }],
      ['Debe poder cambiarse, pero no por un impulso.', {}],
    ], 'La dificultad protege a quien hoy es minoría.'),
    xpHaz('hoja', 'Subraya la **mejor** razón para exigir varios debates.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Así el Congreso trabaja más.'], ['Así se discute antes de tocar derechos.'], ['Así nunca se cambia.']], pista: 'Esa no explica para qué sirve la demora.' }, 'Dar tiempo a la discusión protege derechos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un acuerdo municipal prohíbe un partido político. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Contradice la Constitución y no puede mantenerse.'], ['Reforma la Constitución en ese municipio.'], ['Vale si lo firma el alcalde.']], pista: 'Recuerda los escalones: ¿quién está arriba?' }, 'Una norma de abajo no cambia la de arriba.')],
], 'Arriba la Constitución, tres caminos para cambiarla y buenas razones para que cueste.');
;
//#archivo js/explora-icf-sc-2-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 2 «Participación y Control», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const gente = (x, s = 0.8) => X.persona(x, 178, s, '#3f6fb5') + X.persona(x + 32, 180, s + 0.02, '#b5493f') + X.persona(x + 64, 178, s, '#3f9b6a');
  // Puesto de votación en un colegio, con la fila y la urna (v.e: el voto entra de 0 a 1).
  const votacion = v => X.foto((v.cole ? X.edificio(80, 166, 120, 'colegio') : '') + (v.gente ? gente(178) : '') +
    (v.urna ? X.urna(298, 176, 0.75, v.e || 0) : '') + (v.r ? X.rot(170, 196, v.r, 'oscuro') : ''), 206, 'ciudad');
  // Una obra pública con su contrato, el dinero de todos y una veedora que mira.
  const vigila = v => X.foto((v.cole ? X.edificio(262, 166, 120, 'colegio') : '') +
    (v.doc ? X.documento(12, 14, 112, 84, ['Obra: colegio', 'Valor pagado'], { titulo: 'Contrato' }) : '') +
    (v.plata ? X.billete(132, 24, 78, '$ 10 000') + X.moneda(226, 36, 12, '$') + X.moneda(254, 46, 12, '$') : '') +
    (v.gente ? X.persona(150, 182, 0.85, '#7a4fb5', { cartel: 'Veeduría' }) : '') + (v.r ? X.rot(170, 198, v.r, 'oscuro') : ''), 208, 'ciudad');
  // Un conjunto de casas que quiere cambiar su reglamento.
  const reforma = v => X.foto((v.casa ? X.edificio(70, 166, 100, 'casa') : '') +
    (v.doc ? X.documento(200, 14, 126, 88, ['Art. 1: horarios', 'Art. 2: mascotas'], { titulo: 'Reglamento' }) : '') +
    (v.gente ? X.persona(150, 180, 0.8, '#3f6fb5') + X.persona(186, 182, 0.82, '#b5493f') : '') + (v.urna ? X.urna(282, 178, 0.68, v.e || 0) : '') +
    (v.r ? X.rot(170, 198, v.r, 'oscuro') : ''), 208, 'ciudad');

  xpAmplia('icf-sc-participacion-1', {
    conecta: 'icf-sc-ciudadania-2',
    desde: [
      ['Desde cero: qué es participar',
        xpMira('dibujo', 'Desde el principio: **participar** es tomar parte en las decisiones que te afectan. Votar es la forma más conocida.', { dib: votacion, v: { cole: 1 }, alto: 206 }, [
          ['Ya viste que la Registraduría organiza las elecciones; votar es la forma más conocida de participar.', { cole: 1 }],
          ['Participar es tomar parte en lo que se decide sobre tu barrio o tu país.', { cole: 1, gente: 1 }],
          ['Votar es lo más conocido: en el colegio del barrio se arma la fila y la urna.', { cole: 1, gente: 1, urna: 1, e: 0.2 }],
          ['Si eliges a quien decide por ti, es democracia representativa.', { cole: 1, gente: 1, urna: 1, e: 1, r: 'representativa' }],
          ['Si la gente vota el asunto mismo, es participación directa.', { cole: 1, gente: 1, urna: 1, e: 1, r: 'directa' }],
        ], 'Representativa: eliges quién decide. Directa: la gente decide el asunto; la Constitución combina las dos.'),
        xpHaz('hoja', 'Subraya el caso en que la gente **decide directamente** el asunto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los vecinos eligen a su concejal.'], ['Los habitantes votan Sí o No a cambiar el nombre del municipio.'], ['El concejo aprueba los impuestos del año.']], pista: 'En dos de ellas decide alguien elegido. Busca dónde la gente vota el tema mismo.' }, 'Votar el nombre del pueblo es decidir el asunto directamente.')],
    ],
    despues: [
      ['Más difícil: ganar no siempre basta',
        xpMira('hoja', 'Un paso más: una consulta popular obliga solo si gana la mitad más uno **y** vota suficiente gente.', { paras: [['En un municipio hay 30 000 inscritos para votar.'], ['A la consulta van 8 000 personas.'], ['7 500 votan Sí y 500 votan No.'], ['Se pide que vote al menos un tercio de los inscritos.']] }, [
          ['Ganar no basta: también se necesita que vote bastante gente.', { luz: [3], nota: { 3: 'la regla' } }],
          ['Un tercio de 30 000 inscritos son 10 000 votantes.', { luz: [0, 3], nota: { 0: 'mínimo 10 000' } }],
          ['Votaron 8 000: no se llegó al mínimo.', { luz: [1], nota: { 1: 'faltan 2 000' } }],
          ['Aunque el Sí arrasó, la consulta no obliga.', { luz: [2], nota: { 2: 'no obliga' } }],
          ['Trampa común: mirar solo quién ganó y olvidar cuántos votaron.', {}],
        ], 'Una consulta obliga si gana la mitad más uno y vota al menos un tercio de los inscritos.'),
        xpHaz('hoja', 'Un pueblo tiene 12 000 inscritos. En su consulta votan 4 500 y el Sí saca 3 000. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['No obliga, porque el Sí no llegó a 4 500 votos.'], ['Obliga: votó más de un tercio (4 000) y el Sí pasó de la mitad.'], ['No obliga, porque votó menos de la mitad del pueblo.']], pista: 'Saca primero el tercio de 12 000. Luego mira si el Sí pasó de la mitad de los que votaron.' }, 'Votaron 4 500 de un mínimo de 4 000, y 3 000 es más de la mitad.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'El examen da un **objetivo** de un grupo y pregunta qué mecanismo le sirve, con su razón.', { letras: ['A', 'B', 'C', 'D'], paras: [['Revocatoria, porque el alcalde no ha hecho parques.'], ['Cabildo abierto, porque permite discutir un tema con el concejo en público.'], ['Plebiscito, porque los jóvenes pueden convocarlo.'], ['Tutela, porque los parques son un derecho fundamental.']] }, [
          ['El objetivo: unos jóvenes quieren que el concejo discuta en público la falta de parques.', {}],
          ['Esta castiga al alcalde, pero ellos quieren discutir, no sacarlo. Fuera de la pregunta.', { luz: [0], nota: { 0: 'otro objetivo' } }],
          ['Esta invierte quién convoca: el plebiscito lo convoca el presidente.', { luz: [2], nota: { 2: 'invertido' } }],
          ['Esta usa una herramienta de reclamo, no de participación.', { luz: [3], nota: { 3: 'otra herramienta' } }],
          ['Hablar con el concejo en público: eso es el cabildo abierto.', { luz: [1], nota: { 1: 'sirve' } }],
        ], 'Lee el objetivo exacto del grupo: discutir, decidir, proponer o retirar a alguien.'),
      xpHaz('hoja', 'Un municipio quiere que sus habitantes decidan si cambian el horario de la feria anual. Subraya el mecanismo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Plebiscito, porque lo convoca el alcalde.'], ['Revocatoria, porque cambia algo del pueblo.'], ['Cabildo abierto, porque allí la gente vota.'], ['Consulta popular, porque se pregunta un asunto del municipio.']], pista: 'Una opción cambia quién convoca y otra dice que en el cabildo se vota. Busca la que pregunta un asunto.' }, 'Preguntar un asunto del municipio es una consulta popular.')],
    cierre: 'Eliges quién decide o decides tú; cada mecanismo tiene su asunto, y una consulta obliga solo si vota bastante gente.',
  });

  xpAmplia('icf-sc-participacion-2', {
    conecta: 'icf-sc-constitucion-1',
    desde: [
      ['Desde cero: por qué alguien vigila',
        xpMira('dibujo', 'Desde el principio: lo **público** es de todos, y por eso alguien tiene que mirar cómo se usa.', { dib: vigila, v: { cole: 1 }, alto: 208 }, [
          ['En la lección del Estado conociste a la Contraloría, la Procuraduría y la Defensoría.', { cole: 1 }],
          ['El dinero del Estado sale sobre todo de los impuestos que pagamos.', { cole: 1, plata: 1 }],
          ['Ese dinero se gasta con contratos: papeles que dicen qué se hace y a qué precio.', { cole: 1, plata: 1, doc: 1 }],
          ['Si nadie revisa, la obra puede quedar a medias o el dinero irse para amigos.', { cole: 1, plata: 1, doc: 1, r: '¿quién revisa?' }],
          ['Es como la vaca de un paseo: todos quieren ver en qué se gastó.', { cole: 1, plata: 1, doc: 1, gente: 1 }],
        ], 'Lo público es de todos: por eso se revisa el dinero y la conducta de quienes lo manejan.'),
        xpHaz('hoja', 'Subraya de dónde sale, **sobre todo**, el dinero público.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Del bolsillo del alcalde de turno.'], ['De los impuestos que pagan personas y empresas.'], ['De los bancos, que se lo regalan al Estado.']], pista: 'Piensa en la vaca del paseo: ¿quién pone la plata?' }, 'Los impuestos de todos sostienen lo público.')],
    ],
    despues: [
      ['Más difícil: una falta, tres sanciones',
        xpMira('hoja', 'Un paso más: una sola falta puede traer **varias** sanciones, una por cada pregunta.', { paras: [['Una veeduría ve que un comedor escolar pagado no existe.'], ['Lleva las pruebas a los organismos de control y a la Fiscalía.'], ['La Procuraduría destituye al funcionario.'], ['Luego la Fiscalía lo acusa y la Contraloría le cobra el dinero.']] }, [
          ['La veeduría mira y denuncia; no castiga a nadie.', { luz: [0], nota: { 0: 'veeduría' } }],
          ['Con la denuncia, cada entidad abre su propia investigación.', { luz: [1] }],
          ['La Procuraduría juzga la conducta del funcionario y lo puede destituir.', { luz: [2], nota: { 2: 'disciplinaria' } }],
          ['La Fiscalía persigue el delito y la Contraloría busca recuperar el dinero.', { luz: [3], nota: { 3: 'penal y fiscal' } }],
          ['Trampa común: creer que una sanción impide las otras. Responden preguntas distintas.', {}],
        ], 'Una falta puede tener sanción disciplinaria, penal y fiscal: cada una responde algo distinto.'),
        xpHaz('hoja', 'A un funcionario ya lo destituyó la Procuraduría por un contrato amañado. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ya no lo pueden investigar por nada más.'], ['La Fiscalía todavía puede acusarlo si hubo delito.'], ['La veeduría debe ponerle una multa.']], pista: 'La destitución responde a su conducta. ¿Quién responde si hubo delito?' }, 'Conducta y delito son preguntas distintas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'El examen cuenta un caso y pregunta **qué entidad** actúa y por qué. Cada opción falsa tiene su trampa.', { letras: ['A', 'B', 'C', 'D'], paras: [['La Fiscalía, porque toda pérdida de dinero es un delito.'], ['La Defensoría, porque la salud es un derecho.'], ['La Contraloría, porque vigila cómo se gasta el dinero público.'], ['El Congreso, porque aprueba las leyes de salud.']] }, [
          ['El caso: un hospital público pagó ambulancias que nunca llegaron. ¿Quién revisa el gasto?', {}],
          ['Esta generaliza: no toda pérdida es delito, y la pregunta es por el gasto.', { luz: [0], nota: { 0: 'generaliza' } }],
          ['Esta suena noble, pero responde otra pregunta: la de los derechos.', { luz: [1], nota: { 1: 'atractiva' } }],
          ['Esta trae una rama que hace leyes, no que revisa este contrato.', { luz: [3], nota: { 3: 'otra rama' } }],
          ['El rastro del dinero público lo sigue la Contraloría.', { luz: [2], nota: { 2: 'sirve' } }],
        ], 'Pregunta qué se investiga: dinero, conducta, delito o derechos. La palabra clave elige la entidad.'),
      xpHaz('hoja', 'A una señora su EPS le niega una cita y no sabe a quién acudir en su municipio. Subraya quién la **orienta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['La Contraloría municipal, porque la EPS maneja dinero.'], ['La Personería, porque defiende los derechos de la gente del municipio.'], ['La Fiscalía, porque negar una cita siempre es delito.'], ['El concejo, porque aprobó el presupuesto.']], pista: 'Ella no pregunta por dinero ni por delitos: necesita que la ayuden con un derecho.' }, 'La Personería acompaña a las personas en su municipio.')],
    cierre: 'Lo público se vigila: dinero, conducta y delito tienen su entidad, y la gente mira y denuncia.',
  });

  xpAmplia('icf-sc-participacion-3', {
    conecta: 'icf-sc-participacion-1',
    desde: [
      ['Desde cero: por qué cuesta cambiar las reglas',
        xpMira('dibujo', 'Desde el principio: **reformar** es cambiar una regla que ya existe. Las reglas más importantes piden más.', { dib: reforma, v: { casa: 1 }, alto: 208 }, [
          ['En la lección de participación viste el referendo: la gente vota una norma.', { casa: 1, urna: 1 }],
          ['Reformar es cambiar o añadir algo a una regla que ya existe.', { casa: 1, doc: 1 }],
          ['En un conjunto de casas, el reglamento no lo cambia un solo vecino.', { casa: 1, doc: 1, gente: 1 }],
          ['Se necesita una asamblea y más votos que de costumbre.', { casa: 1, doc: 1, gente: 1, urna: 1, e: 1 }],
          ['Con la Constitución pasa igual, pero con pasos aún más exigentes.', { casa: 1, doc: 1, gente: 1, urna: 1, e: 1, r: 'más pasos, más votos' }],
        ], 'Reformar es cambiar una regla existente; las más importantes piden más pasos y más votos.'),
        xpHaz('hoja', 'Subraya qué es **reformar** la Constitución.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cumplirla al pie de la letra.'], ['Cambiar o añadir algo a su texto por un camino permitido.'], ['Desobedecerla cuando no gusta.']], pista: 'Reformar no es obedecer ni desobedecer: es tocar el texto mismo.' }, 'Se cambia el texto, por el camino que ella misma fija.')],
    ],
    despues: [
      ['Más difícil: los pasos y el límite',
        xpMira('hoja', 'Un paso más: el **acto legislativo** del Congreso tiene muchos pasos, y la Corte revisa que se cumplan.', { paras: [['Un acto legislativo pasa por ocho debates en el Congreso.'], ['Se reparten en dos periodos de sesiones seguidos.'], ['La Corte Constitucional revisa que se cumplieran los pasos.'], ['El Congreso puede reformar, pero no reemplazar los pilares de la Constitución.']] }, [
          ['Ocho debates: no basta una votación rápida.', { luz: [0], nota: { 0: '8 debates' } }],
          ['Y en dos periodos, para que haya tiempo de pensarlo.', { luz: [1], nota: { 1: 'tiempo' } }],
          ['Después, la Corte mira si el camino se respetó.', { luz: [2], nota: { 2: 'Corte' } }],
          ['Ha dicho que reformar no es sustituir: no se puede borrar, por ejemplo, la división del poder.', { luz: [3], nota: { 3: 'límite' } }],
          ['Trampa común: pensar que con muchos votos se puede cambiar cualquier cosa.', {}],
        ], 'Ocho debates, la Corte revisa el camino y reformar no es reemplazar los pilares.'),
        xpHaz('hoja', 'Un acto legislativo se aprobó en un solo debate «porque era urgente». Subraya lo más **probable**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La Corte lo puede declarar inválido por saltarse los pasos.'], ['Vale, porque la urgencia permite saltar pasos.'], ['Vale, porque el presidente estaba de acuerdo.']], pista: 'Recuerda quién revisa el camino de una reforma y cuántos debates pide.' }, 'Sin los ocho debates, el camino no se respetó.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'El examen pide el **argumento que apoya** una idea. Aquí: que reformar la Constitución sea difícil.', { letras: ['A', 'B', 'C', 'D'], paras: [['Un cambio tan grande debe contar con muchos, para no quitarles derechos a las minorías.'], ['La Constitución de 1991 no se puede cambiar nunca.'], ['Los congresistas ganan más si nadie la cambia.'], ['Todo cambio a las reglas es malo para el país.']] }, [
          ['Se pide una razón que sostenga la idea, no cualquier frase a favor.', {}],
          ['Esta es falsa: hay tres caminos para cambiarla.', { luz: [1], nota: { 1: 'falsa' } }],
          ['Esta inventa un motivo que nada en el caso muestra.', { luz: [2], nota: { 2: 'inventa' } }],
          ['Esta generaliza con «todo»: sin datos, no sostiene nada.', { luz: [3], nota: { 3: 'absoluto' } }],
          ['Proteger a quien hoy es minoría sí explica por qué debe costar.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Un buen argumento explica el porqué sin absolutos ni motivos inventados.'),
      xpHaz('hoja', 'Se quiere cambiar un artículo por **referendo**. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El presidente lo decide solo, sin votación.'], ['El Congreso lo aprueba por ley y luego la gente vota el texto.'], ['Lo aprueba un juez en diez días.'], ['Basta con reunir firmas, sin votación.']], pista: 'En un referendo siempre vota la gente. Antes, alguien tiene que aprobar llevarlo a las urnas.' }, 'Ley del Congreso y voto de la gente.')],
    cierre: 'La Constitución manda; se reforma por tres caminos exigentes, y reformar no es reemplazar.',
  });
}
;
//#archivo js/explora-icf-sc-3.js
// Preicfes · Sociales, mundo 3 «Perspectivas e Intereses» (Explora, escena «hoja»). Casos cortos propios.
xpLec('icf-sc-perspectivas-1', [
  ['Posición e interés',
    xpMira('hoja', 'Empecemos por la idea: una cosa es **lo que se pide** y otra, **para qué**.', { paras: [['«¡Que cierren la discoteca!»', 'Quieren dormir.'], ['«¡Que no la cierren!»', 'Necesitan el empleo.']] }, [
      ['Unos vecinos piden cerrarla: es su posición.', { luz: [0], nota: { 0: 'posición' } }],
      ['¿Para qué? Para dormir: es su interés.', { luz: [1] }],
      ['Los empleados piden lo contrario.', { luz: [2], nota: { 1: 'posición' } }],
      ['¿Para qué? Para conservar el trabajo.', { luz: [3] }],
      ['Las posiciones chocan; los intereses quizá no: bajar el volumen.', { luz: [1, 3] }],
    ], 'Posición: qué pide. Interés: para qué lo pide.'),
    xpHaz('hoja', 'Subraya el **interés** de fondo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['No al peaje.'], ['Poder llevar la cosecha sin perder plata.'], ['Que se vaya la empresa.']], pista: 'Esa dice qué se pide, no para qué.' }, 'Es la respuesta a «¿para qué?».')],
  ['Muchos actores',
    xpMira('hoja', 'Segunda idea: casi nunca hay **solo dos** lados.', { paras: [['Una mina quiere entrar a un pueblo.'], ['Los agricultores: temen por el agua.'], ['Los transportadores: esperan viajes.'], ['La alcaldía: quiere impuestos.'], ['Los que no han nacido: no pueden hablar.']] }, [
      ['De aquí nace el conflicto.', { luz: [0], nota: { 0: 'de aquí parte' } }],
      ['Unos temen perder algo.', { luz: [1], nota: { 1: 'agua' } }],
      ['Otros esperan ganar algo.', { luz: [2], nota: { 2: 'trabajo' } }],
      ['La autoridad también tiene su interés.', { luz: [3], nota: { 3: 'impuestos' } }],
      ['Y hay quienes no están en la mesa.', { luz: [4], nota: { 4: 'ausentes' } }],
    ], 'Pregunta quién gana, quién pierde, quién decide y quién falta.'),
    xpHaz('hoja', 'Van a mover el mercado. Pon al margen el interés de cada actor.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['comprar cerca', 'vender', 'espacio para buses'], meta: [1, 0, 2], paras: [['Los puestos'], ['Las familias del barrio'], ['La secretaría de transporte']], pista: 'Alguno no va ahí: ¿quién compra, quién vende, quién ordena el tránsito?' }, 'Cada actor quiere algo distinto del mismo lugar.')],
  ['Mismo lado, distinta razón',
    xpMira('hoja', 'Tercera idea: se puede **coincidir** por razones distintas, y **diferir** dentro de un grupo.', { paras: [['Una bióloga: no talen, hay aves.'], ['Un hotelero: no talen, vienen turistas.'], ['Un joven: talen, quiero empleo.'], ['Otra joven: no talen, allí crecí.']] }, [
      ['La bióloga se opone por las aves.', { luz: [0] }],
      ['El hotelero también, pero por negocio.', { luz: [0, 1], nota: { 1: 'coincide' } }],
      ['Un joven está a favor.', { luz: [2] }],
      ['Otra joven, en contra.', { luz: [2, 3], nota: { 3: 'mismo grupo, distinta' } }],
      ['No digas «los jóvenes quieren»: di cuáles.', {}],
    ], 'Coincidir no es pensar igual, y un grupo no es una sola voz.'),
    xpHaz('hoja', 'Subraya la frase que **generaliza** mal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Algunos comerciantes apoyan.'], ['La mayoría de los padres duda.'], ['Los campesinos se oponen a todo.']], pista: 'Esa dice «algunos» o «la mayoría».' }, '«Los campesinos» y «todo» borran las diferencias.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un colegio prohíbe el celular. La mamá: «lo necesito para saber de él». Subraya una salida que **atienda su interés**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Un teléfono en la secretaría para avisar.'], ['Prohibirlo también en la casa.'], ['Que cambie de colegio.']], pista: 'Ella no pide el celular: pide poder saber de él.' }, 'Atiende el «para qué» sin el celular.')],
], 'Pregunta para qué, mira quiénes son y no los juntes a la fuerza.');

xpLec('icf-sc-perspectivas-2', [
  ['El lente',
    xpMira('hoja', 'Empecemos por la idea: cada quien mira con su **cosmovisión**.', { paras: [['Un cerro.'], ['El geólogo: hay oro.'], ['La comunidad indígena: es sagrado.'], ['El alpinista: es un reto.']] }, [
      ['Todos miran el mismo cerro.', { luz: [0], nota: { 0: 'el mismo lugar' } }],
      ['Para el geólogo es un recurso.', { luz: [1], nota: { 1: 'recurso' } }],
      ['Para la comunidad es un ser con el que se convive.', { luz: [2], nota: { 2: 'sagrado' } }],
      ['Para el alpinista, una meta.', { luz: [3], nota: { 3: 'reto' } }],
      ['La cosmovisión sale de la fe, el oficio, la edad y lo vivido.', {}],
    ], 'Cosmovisión: la manera de ver el mundo desde la que se actúa.'),
    xpHaz('hoja', 'Subraya la conducta que se explica por una **creencia religiosa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Vende barato al final del día.'], ['No trabaja los sábados, su día santo.'], ['Madruga para evitar el trancón.']], pista: 'Esa se explica por dinero o por tiempo.' }, '«Día santo» muestra la creencia.')],
  ['Prejuicio',
    xpMira('hoja', 'Segunda idea: un **prejuicio** juzga a un grupo **antes de conocer**.', { paras: [['Los de ese barrio son peligrosos.'], ['Juan, de ese barrio, robó.'], ['En ese barrio hubo dos robos este año.']] }, [
      ['Juzga a todos sin un hecho: prejuicio.', { luz: [0], nota: { 0: 'prejuicio' } }],
      ['Habla de una persona y un hecho.', { luz: [1], nota: { 1: 'un hecho' } }],
      ['Da un conteo que se puede revisar.', { luz: [2], nota: { 2: 'dato' } }],
      ['De Juan no se sigue nada sobre los demás.', { luz: [1] }],
      ['La pregunta: ¿qué dato lo sostiene y de cuántos?', { luz: [0] }],
    ], 'Todo un grupo, sin conocerlo y sin datos: prejuicio.'),
    xpHaz('hoja', 'Subraya los **dos** prejuicios.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 3], paras: [['Las mujeres manejan mal.'], ['Ayer hubo un choque.'], ['En mayo hubo doce multas.'], ['Los viejos no entienden nada.']], pista: 'Alguna de las subrayadas es un hecho que se puede contar.' }, 'Juzgan a todo un grupo.')],
  ['La misma acción',
    xpMira('hoja', 'Tercera idea: una **misma acción** puede tener motivos distintos.', { paras: [['Siembra árboles.'], ['Porque ama el bosque.'], ['Porque le descuentan impuestos.'], ['Porque su abuelo lo hacía.']] }, [
      ['Tres personas hacen lo mismo.', { luz: [0] }],
      ['Una, por una convicción.', { luz: [1], nota: { 1: 'ambiental' } }],
      ['Otra, por un beneficio.', { luz: [2], nota: { 2: 'económico' } }],
      ['Y otra, por una tradición familiar.', { luz: [3], nota: { 3: 'cultural' } }],
      ['El examen pregunta por el motivo, no solo por la acción.', {}],
    ], 'Busca la razón que la persona da, no la que tú supondrías.'),
    xpHaz('hoja', 'Pon al margen el motivo de no comer carne.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['religioso', 'salud', 'cuidado animal'], meta: [1, 2, 0], paras: [['El médico se lo pidió.'], ['No quiere que sufran.'], ['Es época de ayuno en su fe.']], pista: 'Alguno no va ahí: busca médico, sufrir y fe.' }, 'La misma dieta, tres motivos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«No lo contrato: los jóvenes son irresponsables». Subraya la mejor **crítica**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Los jóvenes son mejores que los viejos.'], ['Él debería vestirse distinto.'], ['Lo juzga por su edad, sin conocer cómo trabaja.']], pista: 'Esa cae en otro prejuicio o cambia de tema.' }, 'Señala el prejuicio sin crear otro.')],
], 'Todos llevamos lente; el prejuicio es no querer mirar.');

xpLec('icf-sc-perspectivas-3', [
  ['¿A quién deja por fuera?',
    xpMira('hoja', 'Empecemos por la idea: toda solución **atiende** unos intereses y deja otros.', { paras: [['Problema: mucho trancón.'], ['Peaje en el centro.'], ['Más buses.'], ['Horarios escalonados.']] }, [
      ['Un problema, varias salidas.', { luz: [0], nota: { 0: 'el problema' } }],
      ['El peaje reduce carros, pero pesa a quien gana poco.', { luz: [1], nota: { 1: '¿y el que gana poco?' } }],
      ['Más buses ayudan a muchos, pero cuestan.', { luz: [2], nota: { 2: '¿y el dinero?' } }],
      ['Los horarios son baratos, si las empresas aceptan.', { luz: [3], nota: { 3: '¿y las empresas?' } }],
      ['Para cada una: ¿quién gana y quién queda por fuera?', {}],
    ], 'No hay solución sin alguien que pierda algo: búscalo.'),
    xpHaz('hoja', 'Cierran una vía a los carros para dársela a las bicicletas. Subraya a quien **más** puede perjudicar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ciclistas'], ['Una ambulancia que usa esa vía'], ['Peatones']], pista: 'Ese gana espacio o seguridad.' }, 'La ambulancia perdería tiempo valioso.')],
  ['¿Se puede hacer?',
    xpMira('hoja', 'Segunda idea: una buena idea puede no ser **viable**.', { paras: [['Un hospital en cada vereda.'], ['Una lancha ambulancia.'], ['Un decreto: «prohibido enfermarse».']] }, [
      ['El hospital ayudaría, pero no alcanza el dinero.', { luz: [0], nota: { 0: 'costo' } }],
      ['La lancha cuesta menos y llega.', { luz: [1], nota: { 1: 'viable' } }],
      ['El decreto no se puede cumplir.', { luz: [2], tacha: [2], nota: { 2: 'imposible' } }],
      ['Mira costo, tiempo y quién la hace cumplir.', {}],
      ['Viable no es perfecta: es que se puede hacer.', { luz: [1] }],
    ], 'Viable: alcanza el dinero, el tiempo y hay quién la cumpla.'),
    xpHaz('hoja', 'Falta agua **hoy** en una escuela. Subraya la salida que sirve **ya**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Un carrotanque.'], ['Un acueducto en tres años.'], ['Una campaña para ahorrar el próximo invierno.']], pista: 'Esa sirve, pero más adelante.' }, 'Hoy hace falta agua; lo demás es de largo plazo.')],
  ['¿La van a cumplir?',
    xpMira('hoja', 'Tercera idea: se cumple más lo que **se construyó entre todos**.', { paras: [['Una regla impuesta: nadie la cumple.'], ['Una regla acordada: cada quien propuso.'], ['Un registro que todos pueden ver.']] }, [
      ['Si llega desde arriba, se busca cómo evadirla.', { luz: [0], nota: { 0: 'impuesta' } }],
      ['Si ayudaste a hacerla, la cuidas.', { luz: [1], nota: { 1: 'acordada' } }],
      ['Y se cumple si se puede comprobar.', { luz: [2], nota: { 2: 'a la vista' } }],
      ['Justa, hecha entre todos y comprobable.', { luz: [1, 2] }],
      ['El examen pregunta quién la aceptaría y por qué.', {}],
    ], 'Acordada, justa y que se pueda comprobar.'),
    xpHaz('hoja', 'Hay basura en el parque. Subraya la salida con **más** probabilidad de cumplirse.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un aviso que dice «prohibido».'], ['Turnos que los vecinos acordaron y publican.'], ['Multas que nadie cobra.']], pista: 'Esa no la acordó nadie o no hay quién la haga cumplir.' }, 'Acordada y a la vista.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Pescadores y bañistas usan la misma playa. Subraya la salida que atiende **a los dos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Prohibir la pesca.'], ['Cerrar la playa.'], ['Pesca al amanecer y baño de día.']], pista: 'Esa deja por fuera a uno o a ambos.' }, 'Usan el mismo lugar a horas distintas.')],
], 'A quién atiende, si se puede y si la van a cumplir.');
;
//#archivo js/explora-icf-sc-3-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 3 «Perspectivas e Intereses», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Un lote con árboles que unos quieren de parque y otros de parqueadero; la alcaldía decide.
  const lote = v => X.foto((v.arb ? X.arbol(150, 168, 0.9) + X.arbol(196, 170, 0.75) : '') +
    (v.a ? X.persona(60, 180, 0.85, '#3f9b6a', { cartel: 'Parque sí' }) : '') + (v.b ? X.persona(250, 180, 0.85, '#b5493f', { cartel: 'Parqueo' }) : '') +
    (v.al ? X.edificio(306, 166, 60, 'capitolio', { bandera: false }) : '') + (v.r ? X.rot(170, 198, v.r, 'oscuro') : ''), 208, 'ciudad');
  // Un río visto por dos personas distintas.
  const lente = v => X.foto((v.rio ? X.rio(188, 16) : '') + (v.arb ? X.arbol(40, 168, 0.8) + X.arbol(300, 166, 0.9) : '') +
    (v.a ? X.persona(110, 172, 0.85, '#d08a2c', { cartel: 'Represa' }) : '') + (v.b ? X.persona(226, 172, 0.85, '#6b4fa0', { cartel: 'Sagrado' }) : '') +
    (v.r ? X.rot(170, 26, v.r, 'oscuro') : ''), 206, 'campo');
  // Un acuerdo entre vecinos, escrito en un acta.
  const acuerdo = v => X.foto((v.cole ? X.edificio(256, 166, 120, 'colegio') : '') +
    (v.gente ? X.persona(110, 180, 0.82, '#3f6fb5') + X.persona(150, 182, 0.84, '#b5493f', v.cartel ? { cartel: v.cartel } : {}) : '') +
    (v.doc ? X.documento(12, 14, 112, 84, ['1. Turnos', '2. Revisión'], { titulo: 'Acta' }) : '') + (v.r ? X.rot(170, 198, v.r, 'oscuro') : ''), 208, 'ciudad');

  xpAmplia('icf-sc-perspectivas-1', {
    conecta: 'icf-sc-participacion-3',
    desde: [
      ['Desde cero: conflicto y actores',
        xpMira('dibujo', 'Desde el principio: un **conflicto** no es una pelea a golpes. Es cuando lo que unos quieren no cabe con lo que quieren otros.', { dib: lote, v: { arb: 1 }, alto: 208 }, [
          ['En la lección de reformas viste que las reglas protegen a quien hoy es minoría.', { arb: 1 }],
          ['Un conflicto aparece cuando dos o más quieren cosas que no caben a la vez.', { arb: 1, a: 1 }],
          ['Aquí, unos quieren el lote como parque y otros, como parqueadero.', { arb: 1, a: 1, b: 1 }],
          ['Actor es todo el que gana, pierde o decide algo en el caso, como la alcaldía.', { arb: 1, a: 1, b: 1, al: 1 }],
          ['Truco: arma en tu cabeza una tabla con tres columnas.', { arb: 1, a: 1, b: 1, al: 1, r: 'actor · qué quiere · por qué' }],
        ], 'Conflicto: deseos que no caben a la vez. Actor: quien gana, pierde o decide. Tabla: actor, qué quiere, por qué.'),
        xpHaz('hoja', 'En el caso del lote, subraya un **actor** que cuenta aunque no hable en la reunión.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los niños que juegan allí cada tarde.'], ['La marca del cemento del andén.'], ['Un turista que pasó una vez.']], pista: 'Actor es quien gana o pierde algo con la decisión. ¿Quién pierde si no hay parque?' }, 'Los niños pierden su lugar de juego: son actores.')],
    ],
    despues: [
      ['Más difícil: la tabla con un actor escondido',
        xpMira('hoja', 'Un paso más: llena la tabla con un caso de **cuatro** actores y busca al que nadie nombra.', { paras: [['Pescadores: quieren el río limpio, porque viven de la pesca.'], ['Empresa minera: quiere sacar oro, porque es su negocio.'], ['Alcaldía: quiere regalías, porque con ellas hace obras.'], ['Familias río abajo: nadie las invitó a la reunión.']] }, [
          ['Cada fila responde lo mismo: actor, qué quiere y por qué.', { luz: [0, 1, 2] }],
          ['Pescadores y minera chocan: unos necesitan el río limpio y la otra lo puede ensuciar.', { luz: [0, 1], nota: { 0: 'choca', 1: 'choca' } }],
          ['La alcaldía parece neutral, pero también gana con la mina.', { luz: [2], nota: { 2: 'interesada' } }],
          ['El más fácil de olvidar: quien sufre el efecto y no está en la mesa.', { luz: [3], nota: { 3: 'ausente' } }],
          ['Trampa común: confundir lo que alguien pide con la razón que lo mueve.', {}],
        ], 'Con la tabla ves los choques, los intereses escondidos y a quien no está en la mesa.'),
        xpHaz('hoja', 'Un colegio pasará su jornada a la tarde; solo se reúnen profesores y directivos. Subraya al actor **ausente**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El rector, que convocó la reunión.'], ['Los profesores, que votaron el cambio.'], ['Las familias que trabajan de tarde y recogen a los niños.']], pista: 'Busca a quien le cambia la vida con la decisión y no estaba sentado allí.' }, 'Las familias cargan el cambio y nadie las oyó.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una pregunta típica: **¿qué actor tendría más razones para oponerse?** Usa la tabla, no tu gusto.', { letras: ['A', 'B', 'C', 'D'], paras: [['Las agencias de turismo, porque ganarían clientes.'], ['Los campesinos que siembran café allí, porque perderían dónde cultivar.'], ['Los turistas, porque les gusta el café.'], ['Todos los habitantes, porque nadie quiere cambios.']] }, [
          ['El caso: convertir una vereda cafetera en zona de turismo de aventura.', {}],
          ['Esta invierte el lado: las agencias ganan, así que estarían a favor.', { luz: [0], nota: { 0: 'invertida' } }],
          ['Esta da una razón que no sale del caso.', { luz: [2], nota: { 2: 'sin razón' } }],
          ['Esta generaliza con «todos» y «nadie».', { luz: [3], nota: { 3: 'generaliza' } }],
          ['En la tabla, los cafeteros pierden su tierra de trabajo: ellos se oponen.', { luz: [1], nota: { 1: 'sirve' } }],
        ], 'Pregunta quién pierde y por qué; descarta lados invertidos y generalizaciones.'),
      xpHaz('hoja', 'Una ciudad prohíbe las ventas ambulantes en el centro para despejar andenes. Subraya el **conflicto** más probable.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Entre peatones y turistas, porque caminan distinto.'], ['Ninguno, porque la norma ya se aprobó.'], ['Entre vendedores, que pierden su ingreso, y quienes quieren andenes libres.'], ['Entre vendedores y bancos, porque cobran intereses.']], pista: 'Arma la tabla: ¿quién pierde con la norma y quién gana con ella?' }, 'Pierden los vendedores y ganan los que caminan: ahí choca.')],
    cierre: 'Actor, qué quiere y por qué: así ves quién choca, quién gana escondido y quién falta en la mesa.',
  });

  xpAmplia('icf-sc-perspectivas-2', {
    conecta: 'icf-sc-perspectivas-1',
    desde: [
      ['Desde cero: el lente de cada uno',
        xpMira('dibujo', 'Desde el principio: dos personas pueden mirar **el mismo río** y ver cosas distintas.', { dib: lente, v: { rio: 1 }, alto: 206 }, [
          ['En la lección de actores viste que cada uno quiere algo por una razón.', { rio: 1 }],
          ['Esa razón sale muchas veces de cómo ve el mundo: su cosmovisión.', { rio: 1, arb: 1 }],
          ['Para una ingeniera, el río puede ser agua para una represa.', { rio: 1, arb: 1, a: 1 }],
          ['Para un pueblo indígena, puede ser parte sagrada de su territorio.', { rio: 1, arb: 1, a: 1, b: 1 }],
          ['Es como unas gafas de color: todos llevamos unas, aunque no las notemos.', { rio: 1, arb: 1, a: 1, b: 1, r: 'cada quien, su lente' }],
        ], 'Cosmovisión: el lente desde el que alguien ve el mundo y decide qué vale.'),
        xpHaz('hoja', 'Subraya la frase que muestra una **cosmovisión** sobre la tierra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El lote mide 300 metros cuadrados.'], ['La tierra es nuestra madre: no se vende.'], ['El bus a la vereda pasa a las seis.']], pista: 'Dos frases solo dan datos. Busca la que dice qué vale la tierra para alguien.' }, 'Ver la tierra como madre es una manera de mirar el mundo.')],
    ],
    despues: [
      ['Más difícil: el prejuicio disfrazado de dato',
        xpMira('hoja', 'Un paso más: a veces el prejuicio **trae un caso real** para parecer razonable.', { paras: [['«Los del barrio Alto no pagan: no les fíe».'], ['«Tres del barrio Alto me quedaron debiendo».'], ['«El registro dice que el 5 % de los clientes del barrio no pagó».'], ['«Hay que mirar el historial de cada cliente».']] }, [
          ['Esta juzga a todo un barrio: prejuicio de los clásicos.', { luz: [0], nota: { 0: 'prejuicio' } }],
          ['Esta trae casos reales, pero tres no hablan por todo un barrio.', { luz: [1], nota: { 1: 'pocos casos' } }],
          ['Esta mira todo el grupo y muestra lo contrario: casi todos pagan.', { luz: [2], nota: { 2: 'dato' } }],
          ['Esta juzga a cada persona por lo que hizo, no por su grupo.', { luz: [3], nota: { 3: 'sin prejuicio' } }],
          ['Trampa: un caso cierto no vuelve justa una generalización.', {}],
        ], 'El prejuicio se delata cuando salta de unos pocos a todos.'),
        xpHaz('hoja', 'Subraya la frase que **generaliza** a partir de pocos casos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['En la encuesta, 8 de cada 10 usuarios calificaron bien el servicio.'], ['Este conductor tiene tres multas por exceso de velocidad.'], ['Dos turistas extranjeros me robaron: los extranjeros son ladrones.']], pista: 'Busca el salto: unos pocos casos y después una frase sobre todo un grupo.' }, 'De dos turistas pasa a «los extranjeros»: generaliza.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una pregunta típica: **¿qué supuesto o prejuicio hay en la frase?** Busca lo que da por cierto sin decirlo.', { letras: ['A', 'B', 'C', 'D'], paras: [['Que los campesinos, como grupo, no valoran el estudio.'], ['Que el colegio cuesta demasiado dinero.'], ['Que el funcionario también es campesino.'], ['Que la vereda queda lejos de la ciudad.']] }, [
          ['La frase: «Para qué un colegio en la vereda, si los campesinos no quieren estudiar».', {}],
          ['Esta puede ser cierta en el mundo, pero la frase no lo supone.', { luz: [1], nota: { 1: 'no está' } }],
          ['Esta inventa un dato que la frase no da.', { luz: [2], nota: { 2: 'inventa' } }],
          ['Esta es otra idea razonable que no explica la frase.', { luz: [3], nota: { 3: 'otra idea' } }],
          ['La frase supone algo de todo un grupo, sin preguntarle: ese es el prejuicio.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'El supuesto es lo que la frase necesita creer para sonar lógica.'),
      xpHaz('hoja', 'Una empresa no contrata mujeres para manejar camiones: «no tienen la fuerza». Subraya la mejor **crítica**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Las mujeres manejan mejor que los hombres.'], ['Juzga a todas por su grupo y no mide la capacidad de cada aspirante.'], ['La empresa debería vender los camiones.'], ['Manejar camiones es un trabajo aburrido.']], pista: 'Una opción responde con otro prejuicio. Busca la que señala el error de juzgar al grupo.' }, 'Señala el prejuicio sin crear otro.')],
    cierre: 'Todos miramos con un lente; el prejuicio salta de pocos casos a todo un grupo y se ve en lo que da por cierto.',
  });

  xpAmplia('icf-sc-perspectivas-3', {
    conecta: 'icf-sc-perspectivas-1',
    desde: [
      ['Desde cero: qué es una salida',
        xpMira('dibujo', 'Desde el principio: una **solución** es una salida que termina o baja un conflicto. Casi nunca deja a todos felices.', { dib: acuerdo, v: { cole: 1 }, alto: 208 }, [
          ['En la lección de actores viste que cada uno quiere algo por una razón.', { cole: 1 }],
          ['Una solución es una salida que termina o baja el conflicto.', { cole: 1, gente: 1 }],
          ['Casi nunca todos ganan todo: cada uno cede algo.', { cole: 1, gente: 1, r: 'cada uno cede algo' }],
          ['Se cumple más si los actores la discuten y queda por escrito.', { cole: 1, gente: 1, doc: 1 }],
          ['Como el control del televisor: turnos acordados antes de que empiece la pelea.', { cole: 1, gente: 1, doc: 1, cartel: 'Acuerdo' }],
        ], 'Solución: salida que baja el conflicto; se cumple más si se acuerda y cada uno cede.'),
        xpHaz('hoja', 'Dos hermanos pelean por el único computador de la casa. Subraya la salida **acordada**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El papá lo esconde para siempre.'], ['Hacen juntos un horario por turnos y lo pegan en la nevera.'], ['El mayor lo usa porque es el mayor.']], pista: 'Dos salidas las impone alguien. Busca la que hicieron los dos.' }, 'La hicieron los dos y quedó a la vista.')],
    ],
    despues: [
      ['Más difícil: lo que no se negocia',
        xpMira('hoja', 'Un paso más: una salida es **incompatible** con un grupo si choca con algo que para él no se negocia.', { paras: [['Que la carretera pase por el sitio sagrado, con un pago al resguardo.'], ['Hacer la consulta previa con el resguardo para decidir el trazado.'], ['Que la empresa decida sola, porque es la que paga.'], ['Que no haya carretera ni otro arreglo, sin oír a nadie.']] }, [
          ['Para el resguardo, el sitio sagrado no tiene precio: pagar no lo arregla.', { luz: [0], nota: { 0: 'incompatible' } }],
          ['Decidir sin ellos choca con la consulta previa, que es su derecho.', { luz: [2], nota: { 2: 'excluye' } }],
          ['Cerrarlo todo sin oír a nadie deja sin vía a quienes la necesitan.', { luz: [3], nota: { 3: 'no oye' } }],
          ['La consulta previa busca un trazado que los dos puedan aceptar.', { luz: [1], nota: { 1: 'compatible' } }],
          ['Trampa: creer que todo se arregla con dinero. Hay valores que no se venden.', {}],
        ], 'Una salida es incompatible si choca con lo que un grupo considera innegociable.'),
        xpHaz('hoja', 'Una comunidad religiosa no trabaja los sábados. Subraya la salida **incompatible** con ella.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Dejar que cambien el turno del sábado por uno del domingo.'], ['Repartir los turnos según lo que cada empleado pueda.'], ['Obligar a todos los empleados a trabajar todos los sábados.']], pista: 'Busca la salida que no le deja ningún espacio a lo que para ellos no se negocia.' }, 'Obligar el sábado choca de frente con su creencia.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿qué propuesta tiene más probabilidad de ser aceptada por los dos grupos?**', { letras: ['A', 'B', 'C', 'D'], paras: [['Cerrar la cancha, porque el descanso es un derecho.'], ['Jugar hasta las 9 p. m., en un horario acordado entre vecinos y jugadores y revisado cada mes.'], ['Dejar todo igual, porque el deporte es sano.'], ['Que los vecinos se muden a otro barrio.']] }, [
          ['El caso: los vecinos quieren dormir y unos jugadores usan de noche una cancha iluminada.', {}],
          ['Esta suena justa, pero solo atiende a los vecinos.', { luz: [0], nota: { 0: 'un lado' } }],
          ['Esta también suena bien, pero solo atiende a los jugadores.', { luz: [2], nota: { 2: 'un lado' } }],
          ['Esta no se puede cumplir: no es viable.', { luz: [3], nota: { 3: 'inviable' } }],
          ['Acordada por los dos, con límite y revisión: atiende a ambos.', { luz: [1], nota: { 1: 'sirve' } }],
        ], 'La salida que dura atiende a los dos lados, se puede cumplir y se revisa.'),
      xpHaz('hoja', 'En un pueblo turístico falta agua en verano; hoteles y campesinos la necesitan. Subraya la salida que atiende **a los dos**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Darles toda el agua a los hoteles, que traen dinero.'], ['Prohibir el turismo para siempre.'], ['Que cada uno saque lo que pueda.'], ['Cupos y turnos acordados en un comité de hoteles y campesinos.']], pista: 'Descarta las que dejan a un grupo sin nada o que nadie controla.' }, 'Cupos acordados entre los dos grupos.')],
    cierre: 'A quién atiende, si choca con algo innegociable, si se puede cumplir y si la acordaron todos.',
  });
}
;
//#archivo js/explora-icf-sc-4.js
// Preicfes · Sociales y Ciudadanas, mundo 4 «Fuentes y Argumentos» (Explora, escena «hoja»). Casos propios.
xpLec('icf-sc-fuentes-1', [
  ['Primaria o secundaria',
    xpMira('hoja', 'Empecemos por la idea: una fuente **primaria** es de la época; una **secundaria** la estudia después.', { letras: ['A', 'B', 'C', 'D'], paras: [['Un diario de 1948.'], ['Un libro de hoy sobre 1948.'], ['Una foto tomada ese día.'], ['Una película de este año.']] }, [
      ['El diario lo escribió alguien que estaba allí.', { luz: [0], nota: { 0: 'primaria' } }],
      ['El libro estudia esa época con otras fuentes.', { luz: [1], nota: { 1: 'secundaria' } }],
      ['La foto también es de ese momento.', { luz: [2], nota: { 2: 'primaria' } }],
      ['La película cuenta, pero se hizo mucho después.', { luz: [3], nota: { 3: 'secundaria' } }],
      ['Ser primaria la hace cercana, no verdadera.', { luz: [0, 2] }],
    ], 'Primaria: de la época. Secundaria: la estudia. Ninguna es verdad automática.'),
    xpHaz('hoja', 'Se estudia una epidemia de 1918. Subraya la fuente **primaria**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un documental de 2020'], ['El registro de un cementerio de 1918'], ['Un artículo de una historiadora actual']], pista: '¿Cuál se hizo mientras ocurría?' }, 'El registro se llenó en 1918.')],
  ['Quién, para quién, para qué',
    xpMira('hoja', 'Segunda idea: pregunta **quién** la hizo, **para quién** y **para qué**.', { paras: [['Aviso de 1930: «Compre tierra: aquí no llueve de más».'], ['Carta de 1930: «Otra vez se inundó la cosecha, hermana».'], ['Acta de 1930: «Se aprueban 300 pesos para un dique».']] }, [
      ['El aviso quiere vender tierra.', { luz: [0], nota: { 0: 'vender' } }],
      ['La carta le cuenta algo a una hermana.', { luz: [1], nota: { 1: 'contar' } }],
      ['El acta deja constancia de un gasto.', { luz: [2], nota: { 2: 'constar' } }],
      ['La carta y el acta desmienten el aviso.', { luz: [1, 2], tacha: [0] }],
      ['Dos fuentes con fines distintos que coinciden pesan más.', { luz: [1, 2] }],
    ], 'El propósito explica lo que una fuente muestra y lo que calla.'),
    xpHaz('hoja', 'Una empresa publica: «Nuestro humo es vapor». Subraya la **mejor razón** para revisarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A la empresa le conviene que se crea.'], ['El aviso tiene letra pequeña.'], ['Las empresas siempre mienten.']], pista: 'Piensa en el propósito, sin exagerar.' }, 'Tiene interés en que se crea: hay que comparar. «Siempre» dice de más.')],
  ['El contexto y el silencio',
    xpMira('hoja', 'Tercera idea: ponla en **su contexto** y mira **quién falta**.', { paras: [['1957: las colombianas votan por primera vez.'], ['Periódico de 1954: «La política no es para damas».'], ['Falta: la voz de ellas.']] }, [
      ['El dato de la época: aún no votaban.', { luz: [0], nota: { 0: 'contexto' } }],
      ['La frase se entiende en su época.', { luz: [1] }],
      ['Entenderla no es estar de acuerdo.', { luz: [1], nota: { 1: 'idea de su tiempo' } }],
      ['Y falta una voz: la de las mujeres.', { luz: [2], nota: { 2: 'silencio' } }],
      ['Busca una fuente que la traiga.', {}],
    ], 'Contexto para entender; silencio para saber qué más buscar.'),
    xpHaz('hoja', 'De una huelga solo se guardan el informe del patrón y el del alcalde. Subraya la voz que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['La del patrón'], ['La del gobierno local'], ['La de los huelguistas']], pista: '¿Quién hizo la huelga?' }, 'Nadie guardó lo que dijeron los trabajadores.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un mapa de 1890 deja en blanco una selva donde vivían varios pueblos. Subraya lo que muestra ese blanco.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que allí no vivía nadie.'], ['Lo que sus autores no conocían o no tenían en cuenta.'], ['Que el mapa es falso en todo.']], pista: 'El blanco habla de quien dibuja.' }, 'El silencio del mapa dice algo de quienes lo hicieron.')],
], 'De cuándo es, para qué se hizo, qué pasaba entonces y quién falta.');

xpLec('icf-sc-fuentes-2', [
  ['Qué mide cada una',
    xpMira('hoja', 'Empecemos por la idea: cada fuente **mide una cosa**.', { letras: ['A', 'B', 'C'], paras: [['Quejas en la alcaldía: 40.'], ['Encuesta: 6 de cada 10 oyen ruido.'], ['Medidor: 72 decibeles de noche.']] }, [
      ['Las quejas cuentan a quienes se quejaron.', { luz: [0], nota: { 0: 'quejas' } }],
      ['La encuesta cuenta lo que la gente dice.', { luz: [1], nota: { 1: 'percepción' } }],
      ['El medidor cuenta el sonido en un lugar.', { luz: [2], nota: { 2: 'sonido' } }],
      ['Pocas quejas no prueban que haya silencio.', { luz: [0] }],
      ['Quizá quejarse sea difícil o inútil.', {}],
    ], 'Pregunta qué se contó exactamente: solo eso queda probado.'),
    xpHaz('hoja', '«Bajaron las quejas por basura». Subraya lo que queda **probado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['La ciudad está más limpia.'], ['La gente está contenta.'], ['Se presentaron menos quejas.']], pista: '¿Qué se contó exactamente?' }, 'Se contaron quejas, no basura ni alegría.')],
  ['Los límites',
    xpMira('hoja', 'Segunda idea: toda fuente **deja algo por fuera**.', { paras: [['Encuesta por internet sobre el uso de internet.'], ['100 % dice que se conecta.'], ['Nadie sin conexión pudo responder.'], ['«Toda la ciudad tiene internet».']] }, [
      ['Mira cómo se hizo la encuesta.', { luz: [0], nota: { 0: 'por internet' } }],
      ['El resultado parece perfecto: cien por ciento.', { luz: [1] }],
      ['Pero quienes no tienen red no respondieron.', { luz: [2], nota: { 2: 'por fuera' } }],
      ['El dato es exacto; la conclusión, falsa.', { luz: [1], tacha: [3] }],
      ['Busca siempre a quién no se le preguntó.', {}],
    ], 'Busca a quién deja por fuera la fuente.'),
    xpHaz('hoja', 'Para saber cuánto lee la ciudad preguntaron a la salida de una librería. Subraya el **límite**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Allí hay más lectores que en el resto.'], ['La librería era pequeña.'], ['Preguntaron en la calle.']], pista: '¿Quiénes salen de una librería?' }, 'La muestra favorece a quienes ya leen.')],
  ['Comparar y medir las palabras',
    xpMira('hoja', 'Tercera idea: compara fuentes y **no digas de más**.', { paras: [['Fuente 1: bajaron las multas.'], ['Fuente 2: subieron los choques.'], ['«La gente maneja mejor».'], ['«Bajaron las multas y subieron los choques».']] }, [
      ['Una fuente apunta a un lado.', { luz: [0] }],
      ['La otra apunta al lado contrario.', { luz: [1] }],
      ['Esta conclusión solo mira la primera.', { luz: [2], tacha: [2], nota: { 2: 'dice de más' } }],
      ['Esta dice lo que se sabe.', { luz: [3], nota: { 3: 'justa' } }],
      ['Quizá bajaron las multas porque hay menos control.', {}],
    ], 'Compara, di lo que se sabe y busca otra explicación.'),
    xpHaz('hoja', 'Un hospital reporta más casos de una enfermedad tras comprar un equipo para detectarla. Subraya la lectura **prudente**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La enfermedad se disparó.'], ['Se detectan más casos, quizá por el equipo.'], ['El equipo causa la enfermedad.']], pista: '¿Qué más cambió además de los casos?' }, 'Detectar más no es lo mismo que haya más.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un colegio dice: «Nuestro plan sirvió: las notas subieron». Ese año también cambiaron los exámenes. Subraya lo que haría falta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Más fotos del plan.'], ['Notas de otro colegio con esos exámenes y sin el plan.'], ['Saber quién lo propuso.']], pista: 'Hay que separar el plan del cambio de exámenes.' }, 'Comparar con quien no tuvo plan separa las dos causas.')],
], 'Qué mide, a quién deja fuera y qué otra explicación cabe.');

xpLec('icf-sc-fuentes-3', [
  ['Leer una caricatura',
    xpMira('hoja', 'Empecemos por la idea: una caricatura **opina** exagerando y con símbolos.', { paras: [['Un puente gigante cortado por la mitad.'], ['Un alcalde corta la cinta, sonriente.'], ['La gente cruza en canoa.']] }, [
      ['Lo enorme llama la atención: la obra incompleta.', { luz: [0], nota: { 0: 'exageración' } }],
      ['La cinta es símbolo de inaugurar.', { luz: [1], nota: { 1: 'símbolo' } }],
      ['La canoa muestra que nada cambió.', { luz: [2], nota: { 2: 'contraste' } }],
      ['Opina que se inauguran obras sin terminar.', { luz: [1, 2] }],
      ['Para entenderla hay que saber de qué puente habla.', {}],
    ], 'Qué agranda, qué simboliza y qué contrasta: ahí está la opinión.'),
    xpHaz('hoja', 'Dibujo: un árbol pequeño con cien regaderas oficiales encima y la tierra seca. Subraya la opinión.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Los árboles necesitan sombra.'], ['Hay que comprar regaderas.'], ['Hay muchos anuncios y poca acción.']], pista: 'Hay regaderas, pero ¿cae agua?' }, 'Cien regaderas y tierra seca: mucho anuncio, nada de agua.')],
  ['La ironía',
    xpMira('hoja', 'Segunda idea: la **ironía** dice una cosa para que se entienda otra.', { paras: [['Dibujo: una fila que da la vuelta a la manzana.'], ['Letrero: «Trámite exprés».'], ['Lo que se entiende: es lentísimo.']] }, [
      ['Esto es lo que se ve en el dibujo.', { luz: [0], nota: { 0: 'se ve' } }],
      ['Esto es lo que dice el letrero.', { luz: [1], nota: { 1: 'se dice' } }],
      ['No coinciden: ahí está la ironía.', { luz: [0, 1] }],
      ['El lector entiende lo contrario.', { luz: [2], nota: { 2: 'se entiende' } }],
      ['Busca el choque entre la frase y la escena.', {}],
    ], 'Ironía: la frase choca con la escena.'),
    xpHaz('hoja', 'Subraya la frase que sería **irónica** sobre un bus repleto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['«El bus va lleno».'], ['«Viaje con toda comodidad».'], ['«Faltan buses».']], pista: 'Debe chocar con lo que se ve.' }, '«Comodidad» choca con un bus repleto.')],
  ['Leer un discurso',
    xpMira('hoja', 'Tercera idea: en un discurso, separa **razones** de **recursos**.', { paras: [['«Bajaremos la tarifa 5 %, con ahorro en energía».'], ['«Ellos odian esta ciudad».'], ['«O me apoyan, o se acaba todo».']] }, [
      ['Aquí hay un dato y cómo se paga: razón.', { luz: [0], nota: { 0: 'razón' } }],
      ['Aquí ataca a personas, no a ideas.', { luz: [1], nota: { 1: 'ataque' } }],
      ['Aquí finge que solo hay dos salidas.', { luz: [2], nota: { 2: 'falsa elección' } }],
      ['Quita los recursos: ¿qué queda?', { tacha: [1, 2] }],
      ['Lo que queda es lo que se puede revisar.', { luz: [0], tacha: [1, 2] }],
    ], 'Quita ataques y falsas elecciones: lo que queda se revisa.'),
    xpHaz('hoja', 'Pon al margen qué es cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['falsa elección', 'razón', 'ataque'], meta: [2, 0, 1], paras: [['«Ese señor no sabe ni hablar».'], ['«O construimos la vía, o el pueblo muere».'], ['«La vía reduce el viaje de tres horas a una».']], pista: 'Alguna no va ahí: ¿habla de la persona, deja solo dos salidas o da un dato?' }, 'Ataca, obliga a elegir y, al final, da una razón.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un cartel muestra un candado sobre una boca y dice: «Participa». Subraya lo que critica.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Que se invite a opinar sin dejar hablar.'], ['Que la gente hable demasiado.'], ['Que los candados sean caros.']], pista: 'Compara la imagen con la palabra.' }, 'La imagen calla y la palabra invita: ironía.')],
], 'Qué exagera, con qué choca y qué queda cuando quitas los recursos.');
;
//#archivo js/explora-icf-sc-4-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 4 «Fuentes y Argumentos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Un escritorio de archivo: una carta vieja, un periódico y la lupa.
  const archivo = v => X.foto((v.doc ? X.documento(14, 16, 140, 112, ['Querida madre:', 'aquí en la mina', 'todo es duro.'], { titulo: 'Carta', fecha: '1885' }) : '') +
    (v.per ? X.periodico(184, 20, 140, 112, 'Llega el tren', { foto: 1 }) : '') + (v.lupa ? X.lupa(150, 150, 20) : '') +
    (v.r ? X.rot(250, 172, v.r, 'oscuro') : ''), 196, 'papel');
  // Un periódico con su titular y la encuesta en que se apoya.
  const prueba = v => X.foto((v.per ? X.periodico(14, 18, 146, 116, 'Todos quieren ciclorrutas') : '') +
    (v.doc ? X.documento(190, 18, 136, 104, ['200 personas', 'solo barrio Norte', '70 % dice sí'], { titulo: 'Encuesta' }) : '') +
    (v.lupa ? X.lupa(176, 150, 20) : '') + (v.r ? X.rot(250, 168, v.r, 'oscuro') : ''), 196, 'papel');
  // Una caricatura: un político enorme y la gente diminuta.
  const caricatura = v => X.foto((v.per ? X.periodico(12, 14, 118, 96, 'Opinión', { nombre: 'LA VOZ' }) : '') +
    (v.big ? X.persona(238, 178, 1.5, '#2b3440') + X.rot(238, 30, 'Lo prometo todo') : '') +
    (v.chicos ? X.persona(170, 182, 0.42, '#3f9b6a') + X.persona(190, 182, 0.42, '#b5493f') + X.persona(306, 182, 0.42, '#3f6fb5') : '') +
    (v.r ? X.rot(110, 150, v.r, 'oscuro') : ''), 206, 'ciudad');

  xpAmplia('icf-sc-fuentes-1', {
    conecta: 'icf-sc-perspectivas-2',
    desde: [
      ['Desde cero: qué es una fuente',
        xpMira('dibujo', 'Desde el principio: una **fuente** es todo lo que nos deja saber algo del pasado. Hay que leerla como a un testigo.', { dib: archivo, v: { doc: 1 }, alto: 196 }, [
          ['En la lección de cosmovisiones viste que cada quien mira con su lente.', { doc: 1 }],
          ['Una fuente es toda huella del pasado: cartas, fotos, periódicos, cuentas, objetos.', { doc: 1, per: 1 }],
          ['Quien la hizo también tenía su lente, y eso queda en lo que escribió.', { doc: 1, per: 1, r: '¿quién la hizo?' }],
          ['Leerla es como oír un chisme: preguntas quién lo cuenta, cuándo y para qué.', { doc: 1, per: 1, lupa: 1 }],
          ['Por eso, lo primero que se busca es el autor y la fecha.', { doc: 1, per: 1, lupa: 1, r: 'autor y fecha' }],
        ], 'Fuente: huella del pasado. Lo primero: quién la hizo, cuándo y desde qué lente.'),
        xpHaz('hoja', 'Subraya lo que **sí** es una fuente para estudiar la vida en una hacienda del siglo XIX.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El libro de cuentas de la hacienda, escrito en esa época.'], ['Una película de acción estrenada este año.'], ['Tu opinión sobre las haciendas.']], pista: 'Una fuente es una huella que dejó ese tiempo. ¿Cuál viene de entonces?' }, 'El libro de cuentas es una huella de la época.')],
    ],
    despues: [
      ['Más difícil: la misma fuente, dos usos',
        xpMira('hoja', 'Un paso más: una fuente con interés puede ser mala para un dato y **muy buena** para otra pregunta.', { paras: [['Un afiche oficial de hace 80 años dice: «En nuestro país no hay pobres».'], ['Como prueba de que no había pobres, sirve poco.'], ['Como prueba de cómo quería verse el gobierno, sirve mucho.'], ['Todo depende de la pregunta que le hagas.']] }, [
          ['El afiche se hizo para convencer, no para informar.', { luz: [0], nota: { 0: 'propaganda' } }],
          ['Si preguntas si había pobres, no le puedes creer sin más.', { luz: [1], nota: { 1: 'débil' } }],
          ['Si preguntas qué quería mostrar el gobierno, es una prueba directa.', { luz: [2], nota: { 2: 'fuerte' } }],
          ['La utilidad de una fuente cambia con la pregunta.', { luz: [3] }],
          ['Trampa: botar una fuente por tener interés. Hasta lo que exagera dice algo.', {}],
        ], 'Una fuente interesada puede fallar en un dato y servir para entender a quien la hizo.'),
        xpHaz('hoja', 'El diario de un capataz dice que «los peones trabajan felices». Subraya para qué **sí** sirve bien.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Para probar que los peones eran felices.'], ['Para saber cómo veía el capataz a los peones.'], ['Para saber cuánto ganan hoy los peones.']], pista: 'El capataz tenía interés en que todo se viera bien. ¿De quién habla mejor su diario?' }, 'El diario muestra la mirada del capataz.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿la fuente le sirve a la investigadora?** con opciones de Sí y No y su porqué.', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque es una fuente primaria de la época.'], ['Sí, porque los registros oficiales siempre dicen la verdad.'], ['No, porque toda fuente vieja es falsa.'], ['No del todo, porque la fuente no registra a las mujeres; habría que buscar otras.']] }, [
          ['El caso: quiere saber cómo vivían las mujeres de un pueblo minero hacia 1900 y solo tiene la nómina de la mina.', {}],
          ['Ser de la época no basta: hay que ver si habla del tema.', { luz: [0], nota: { 0: 'no basta' } }],
          ['«Siempre» y «oficial» son trampa: aceptar por autoridad.', { luz: [1], nota: { 1: 'autoridad' } }],
          ['«Toda fuente vieja» generaliza: lo viejo no es falso.', { luz: [2], nota: { 2: 'generaliza' } }],
          ['La nómina solo pagaba a hombres: las mujeres no aparecen. Falta buscar más.', { luz: [3], nota: { 3: 'sirve' } }],
        ], 'Pregunta si la fuente habla de lo que se investiga y a quién deja por fuera.'),
      xpHaz('hoja', 'Un historiador quiere saber qué mercancías entraban al puerto de Cartagena hacia 1780. Subraya la fuente que **más** le sirve.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Una novela de piratas escrita hace poco.'], ['Los libros de impuestos del puerto de esa época, que anotaban cada carga.'], ['La opinión de un turista que visita hoy la ciudad.'], ['Un mapa actual de Cartagena.']], pista: 'Busca la fuente que es de ese tiempo y que mide justo lo que él pregunta.' }, 'Es de la época y anota cada carga.')],
    cierre: 'De cuándo es, quién la hizo y para qué, de quién habla y de quién calla, y qué pregunta le haces.',
  });

  xpAmplia('icf-sc-fuentes-2', {
    conecta: 'icf-sc-fuentes-1',
    desde: [
      ['Desde cero: qué es una prueba',
        xpMira('dibujo', 'Desde el principio: una **prueba** es lo que hace más creíble una afirmación. Pero cada fuente prueba poco.', { dib: prueba, v: { per: 1 }, alto: 196 }, [
          ['En la lección anterior viste que una fuente sirve según la pregunta que le hagas.', { per: 1 }],
          ['Una prueba es lo que vuelve más creíble una afirmación.', { per: 1, doc: 1 }],
          ['Pero una fuente solo prueba lo que midió, y donde lo midió.', { per: 1, doc: 1, r: '¿qué midió?' }],
          ['El titular habla de «todos», y la encuesta fue en un solo barrio.', { per: 1, doc: 1, r: '¿dónde?' }],
          ['Es como probar la sopa con una cucharada: sirve si la revolviste bien.', { per: 1, doc: 1, lupa: 1 }],
        ], 'Una fuente prueba lo que midió, donde lo midió: ni un paso más.'),
        xpHaz('hoja', 'En la encuesta del barrio Norte, el 70 % quiere ciclorrutas. Subraya lo que queda **probado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que toda la ciudad quiere ciclorrutas.'], ['Que la mayoría de los encuestados del barrio Norte las quiere.'], ['Que las ciclorrutas bajan los accidentes.']], pista: 'Mira a quién preguntaron y qué les preguntaron. No digas más que eso.' }, 'Solo se preguntó en un barrio, y solo por el gusto.')],
    ],
    despues: [
      ['Más difícil: apoya, debilita o no pesa',
        xpMira('hoja', 'Un paso más: el examen pone una **tesis** y varios datos. Cada dato la apoya, la debilita o no pesa.', { paras: [['Tesis: la ciclorruta bajó los accidentes de la avenida.'], ['Tras abrirla, los accidentes bajaron de 40 a 22 al año.'], ['En otra avenida sin ciclorruta, los accidentes no cambiaron.'], ['Ese mismo año pusieron cámaras de velocidad en la avenida.'], ['A los ciclistas les gusta el color de la ciclorruta.']] }, [
          ['Pon cada dato junto a la tesis: ¿la deja más firme o más débil?', { luz: [0], nota: { 0: 'tesis' } }],
          ['Bajar de 40 a 22 apoya la tesis.', { luz: [1], nota: { 1: 'apoya' } }],
          ['Que la otra avenida no cambiara la apoya más: es una comparación.', { luz: [2], nota: { 2: 'apoya' } }],
          ['Las cámaras son otra explicación posible: la debilitan.', { luz: [3], nota: { 3: 'debilita' } }],
          ['El color no dice nada de accidentes: no pesa.', { luz: [4], nota: { 4: 'no pesa' } }],
          ['Trampa: un dato verdadero no siempre sirve para la tesis.', {}],
        ], 'Cada dato apoya, debilita o no pesa; otra causa posible siempre debilita.'),
        xpHaz('hoja', 'Tesis: «el comedor escolar mejoró la asistencia». Subraya el dato que la **debilita**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La asistencia subió del 80 % al 92 %.'], ['Ese mismo año empezó un bus gratis al colegio.'], ['Los niños dicen que la comida es rica.']], pista: 'Busca el dato que ofrece otra explicación para la misma subida.' }, 'El bus también pudo subir la asistencia.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿qué haría falta para sostener la conclusión?** Busca lo que separa las explicaciones.', { letras: ['A', 'B', 'C', 'D'], paras: [['Saber si la gente dejó de denunciar, por ejemplo porque cerraron la estación.'], ['Que el alcalde lo repita en televisión.'], ['Que un 30 % es un número grande.'], ['Nada, porque las cifras oficiales no se discuten.']] }, [
          ['El caso: las denuncias por robo bajaron 30 % y la alcaldía concluye que hay menos robos.', {}],
          ['Repetirlo no lo vuelve cierto: es aceptar por autoridad.', { luz: [1], nota: { 1: 'autoridad' } }],
          ['El tamaño del número no separa las dos explicaciones.', { luz: [2], nota: { 2: 'no pesa' } }],
          ['Toda cifra se puede revisar: «no se discute» es trampa.', { luz: [3], nota: { 3: 'absoluto' } }],
          ['Denuncias no son robos: si la gente dejó de denunciar, la conclusión cae.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Pregunta qué midió la fuente y qué otra cosa pudo producir el mismo número.'),
      xpHaz('hoja', 'Un estudio halla que quienes desayunan sacan mejores notas. Subraya la lectura **prudente**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Desayunar causa buenas notas en todos.'], ['El estudio es falso porque habla de comida.'], ['Van juntos, pero puede haber otra causa, como el apoyo de la familia.'], ['Hay que obligar a todos a desayunar.']], pista: 'Que dos cosas vayan juntas, ¿prueba cuál causa cuál? Busca la que no dice de más.' }, 'Juntas no es por: falta descartar otras causas.')],
    cierre: 'Qué mide la fuente, dónde lo midió, si cada dato apoya o debilita y qué otra explicación cabe.',
  });

  xpAmplia('icf-sc-fuentes-3', {
    conecta: 'icf-sc-fuentes-1',
    desde: [
      ['Desde cero: un dibujo que opina',
        xpMira('dibujo', 'Desde el principio: una **caricatura** no es una foto. Es un dibujo hecho para dar una opinión.', { dib: caricatura, v: { per: 1 }, alto: 206 }, [
          ['En la lección de fuentes viste que toda fuente tiene autor, fecha y propósito.', { per: 1 }],
          ['Una caricatura es un dibujo que opina: no informa, toma partido.', { per: 1, big: 1 }],
          ['Exagera lo que quiere criticar: aquí, el político es enorme.', { per: 1, big: 1, r: 'exagera' }],
          ['Y lo compara con algo: la gente se ve diminuta a su lado.', { per: 1, big: 1, chicos: 1 }],
          ['Leerla es preguntar qué agranda, qué achica y qué quiere que pienses.', { per: 1, big: 1, chicos: 1, r: '¿qué agranda?' }],
        ], 'La caricatura opina exagerando y comparando: pregunta qué agranda y qué achica.'),
        xpHaz('hoja', 'En la caricatura hay un político gigante y gente diminuta. Subraya la **opinión**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El político se siente muy por encima de la gente.'], ['El político es muy alto en la vida real.'], ['A la gente le gusta mirar hacia arriba.']], pista: 'La caricatura no mide estaturas: el tamaño es un símbolo. ¿De qué?' }, 'El tamaño simboliza poder y distancia.')],
    ],
    despues: [
      ['Más difícil: qué sostiene un discurso',
        xpMira('hoja', 'Un paso más: en un discurso se mezclan **datos**, citas famosas y ataques. Solo unos sostienen la propuesta.', { paras: [['«Como dijo un premio Nobel, la educación lo cambia todo».'], ['«El año pasado, 3 de cada 10 jóvenes de las veredas dejaron el colegio».'], ['«Mi rival nunca estudió en un colegio público».'], ['«Por eso propongo transporte escolar gratis en las veredas».']] }, [
          ['Citar a un famoso adorna, pero no prueba la propuesta.', { luz: [0], nota: { 0: 'autoridad' } }],
          ['Este es un dato que se puede revisar: sí es una razón.', { luz: [1], nota: { 1: 'dato' } }],
          ['Esto ataca a la persona; no discute la idea.', { luz: [2], nota: { 2: 'ataque' } }],
          ['Esta es la propuesta: el dato le da apoyo; la cita y el ataque, no.', { luz: [3], nota: { 3: 'propuesta' } }],
          ['Trampa: aceptar una idea solo porque la dijo alguien importante.', {}],
        ], 'Solo los datos revisables apoyan la propuesta; citas famosas y ataques no la prueban.'),
        xpHaz('hoja', 'Subraya la frase que **sí** da una razón revisable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['«Un gran pensador estaría de acuerdo conmigo».'], ['«En el barrio hay un solo médico para 9 000 personas».'], ['«Mis rivales son unos mentirosos».']], pista: 'Una razón revisable se puede contar o comprobar. Las otras se apoyan en alguien.' }, 'Médicos y personas se pueden contar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿qué critica la caricatura?** La respuesta junta la imagen con la frase.', { letras: ['A', 'B', 'C', 'D'], paras: [['Que la publicidad oficial dice lo contrario de lo que se ve.'], ['Que todos los ríos del país están sucios.'], ['Que los carteles de la orilla son feos.'], ['Que la gente no debe bañarse en el río.']] }, [
          ['La imagen: un río lleno de basura y un cartel que dice «Río limpio, gracias a nosotros».', {}],
          ['Esta generaliza: el dibujo muestra un río, no todos.', { luz: [1], nota: { 1: 'generaliza' } }],
          ['Esta se queda en lo literal: no habla del choque.', { luz: [2], nota: { 2: 'literal' } }],
          ['Esta da un consejo que el dibujo no da.', { luz: [3], nota: { 3: 'fuera' } }],
          ['La frase choca con la escena: critica la propaganda que no cumple.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'En la caricatura, la crítica está en el choque entre lo que se dice y lo que se ve.'),
      xpHaz('hoja', 'Un candidato dice: «O aprueban mi plan, o el barrio se hunde en el caos». Subraya la **estrategia** que usa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Da un dato verificable sobre el barrio.'], ['Presenta solo dos salidas, como si no hubiera otras.'], ['Cita a una autoridad reconocida.'], ['Reconoce los argumentos de su rival.']], pista: 'Cuenta las salidas que deja la frase. ¿Hay de verdad solo esas?' }, 'Es una falsa elección: deja solo dos caminos.')],
    cierre: 'Qué exagera, con qué choca la frase y qué queda cuando quitas citas famosas y ataques.',
  });
}
;
//#archivo js/explora-icf-sc-5.js
// Preicfes · Sociales y Ciudadanas, mundo 5 «Problemas Complejos» (Explora, escena «hoja»). Casos propios.
xpLec('icf-sc-sistemico-1', [
  ['Detonante y fondo',
    xpMira('hoja', 'Empecemos por la idea: algo **dispara** el hecho y algo lo **venía preparando**.', { letras: ['A', 'B', 'C', 'D'], paras: [['Un bombillo se fundió y hubo protesta.'], ['Llevaban un año sin alumbrado en la cuadra.'], ['Hubo tres robos ese mes.'], ['Nadie respondía las cartas.']] }, [
      ['El bombillo fue lo último: el detonante.', { luz: [0], nota: { 0: 'detonante' } }],
      ['Un año a oscuras lo venía preparando.', { luz: [1], nota: { 1: 'de fondo' } }],
      ['Los robos también pesaban.', { luz: [2], nota: { 2: 'de fondo' } }],
      ['Y que nadie respondiera.', { luz: [3], nota: { 3: 'de fondo' } }],
      ['Cambiar solo el bombillo no resuelve el fondo.', { luz: [0] }],
    ], 'El detonante dispara; las causas de fondo explican.'),
    xpHaz('hoja', 'Una fábrica estalló por una chispa. Subraya la causa **de fondo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La chispa'], ['Años sin revisar los tanques'], ['El ruido del estallido']], pista: 'Busca lo que venía de tiempo atrás.' }, 'La chispa dispara; la falta de revisión lo preparó.')],
  ['En cadena y en círculo',
    xpMira('hoja', 'Segunda idea: una consecuencia puede ser **causa** de otra, y volver al principio.', { paras: [['Baja la venta de una panadería.'], ['Despide a dos personas.'], ['Ellas compran menos en el barrio.'], ['Bajan más las ventas.']] }, [
      ['Primero baja la venta.', { luz: [0], nota: { 0: 'causa' } }],
      ['Por eso despide a dos personas.', { luz: [1], nota: { 1: 'consecuencia' } }],
      ['Y ese despido causa otra cosa.', { luz: [1, 2], nota: { 2: 'y otra más' } }],
      ['Que vuelve a bajar las ventas: un círculo.', { luz: [3, 0], nota: { 3: 'vuelve al inicio' } }],
      ['Para romperlo basta con cambiar un punto.', {}],
    ], 'Sigue las flechas: algunas vuelven al comienzo.'),
    xpHaz('hoja', 'Pon al margen el orden de la cadena.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['primero', 'segundo', 'tercero'], meta: [2, 0, 1], paras: [['Los niños faltan a clase.'], ['Se daña el puente.'], ['El bus deja de pasar.']], pista: 'Alguna no va ahí: ¿qué tuvo que pasar antes?' }, 'Se daña el puente, el bus no pasa y los niños faltan.')],
  ['Juntas no es por',
    xpMira('hoja', 'Tercera idea: que dos cosas pasen **juntas** no prueba que una **cause** la otra.', { paras: [['En enero llegó una familia nueva.'], ['En enero subió el precio del agua.'], ['«El agua subió por ellos».'], ['Ese mes subió en todo el país.']] }, [
      ['Dos hechos en el mismo mes.', { luz: [0, 1], nota: { 0: 'a la vez' } }],
      ['Alguien los une sin prueba.', { luz: [2], nota: { 2: 'sin prueba' } }],
      ['Otro dato muestra otra explicación.', { luz: [3], nota: { 3: 'otra causa' } }],
      ['Entonces se descarta la acusación.', { tacha: [2], luz: [3] }],
      ['Busca siempre qué más cambió.', {}],
    ], 'Antes de culpar, busca qué más cambió y compara casos.'),
    xpHaz('hoja', '«Desde que pintaron la escuela hay más gripa». Subraya la mejor pregunta para revisarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['¿Subió también en escuelas sin pintar?'], ['¿De qué color la pintaron?'], ['¿Quién la pintó?']], pista: 'Compara con un lugar donde no se hizo.' }, 'Si subió en todas, la pintura no es la causa.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Con la sequía bajó el río y hubo pelea por el agua entre dos veredas que llevaban años sin acuerdo de turnos. Subraya la causa **de fondo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['La pelea'], ['La sequía de este año'], ['No tener acuerdo de turnos']], pista: 'La sequía disparó; ¿qué faltaba desde antes?' }, 'Sin acuerdo, cualquier sequía dispara la pelea.')],
], 'Separa lo que dispara, sigue la cadena y no confundas junto con por.');

xpLec('icf-sc-sistemico-2', [
  ['Las dimensiones',
    xpMira('hoja', 'Empecemos por la idea: un problema tiene varias **dimensiones** a la vez.', { letras: ['A', 'B', 'C', 'D'], paras: [['Da empleo a cien personas.'], ['Seca un humedal.'], ['Tapa un camino sagrado.'], ['Falta un permiso.']] }, [
      ['Empleo y dinero: económica.', { luz: [0], nota: { 0: 'económica' } }],
      ['Agua y animales: ambiental.', { luz: [1], nota: { 1: 'ambiental' } }],
      ['Creencias y costumbres: cultural.', { luz: [2], nota: { 2: 'cultural' } }],
      ['Permisos y normas: legal.', { luz: [3], nota: { 3: 'legal' } }],
      ['El mismo proyecto toca las cuatro.', { luz: [0, 1, 2, 3] }],
    ], 'Económica, ambiental, cultural, legal, política, social.'),
    xpHaz('hoja', 'Pon al margen la dimensión.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['cultural', 'económica', 'ambiental'], meta: [2, 0, 1], paras: [['El ruido espanta las aves.'], ['Se pierde la fiesta del patrono.'], ['Sube el precio del arriendo.']], pista: 'Alguna no va ahí: ¿naturaleza, costumbres o dinero?' }, 'Aves, fiesta y arriendo: ambiental, cultural y económica.')],
  ['Chocan',
    xpMira('hoja', 'Segunda idea: mejorar una dimensión puede **empeorar** otra.', { paras: [['Prohibir vender en la acera:'], ['se camina mejor,'], ['pero veinte familias pierden su ingreso.']] }, [
      ['La medida parece sencilla.', { luz: [0] }],
      ['Mejora el uso de la calle.', { luz: [1], nota: { 1: 'mejora lo urbano' } }],
      ['Y empeora lo económico.', { luz: [2], nota: { 2: 'empeora lo económico' } }],
      ['No hay un bueno y un malo: hay un choque.', { luz: [1, 2] }],
      ['Nombrarlo bien ayuda a buscar una salida.', {}],
    ], 'Di qué mejora y qué empeora: ese es el choque.'),
    xpHaz('hoja', 'Se cierra un parque de noche: hay menos robos, pero los jóvenes pierden su lugar. Subraya el choque.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Economía contra ambiente'], ['Seguridad contra vida social'], ['Cultura contra ley']], pista: 'Nombra lo que gana y lo que se pierde.' }, 'Gana la seguridad y pierde el encuentro de los jóvenes.')],
  ['Ceder en cada una',
    xpMira('hoja', 'Tercera idea: una buena salida **cede un poco** en cada dimensión.', { paras: [['Opción 1: se prohíbe todo.'], ['Opción 2: no se toca nada.'], ['Opción 3: puestos por turnos y una franja libre.']] }, [
      ['La primera solo cuida la calle.', { luz: [0], nota: { 0: 'solo una' } }],
      ['La segunda solo cuida el ingreso.', { luz: [1], nota: { 1: 'solo una' } }],
      ['La tercera cuida algo de las dos.', { luz: [2], nota: { 2: 'cede en ambas' } }],
      ['Nadie gana todo, pero se puede sostener.', { luz: [2] }],
      ['Pregunta quién aceptaría cada opción.', {}],
    ], 'La salida que atiende varias dimensiones dura más.'),
    xpHaz('hoja', 'Una fábrica contamina, pero da empleo. Subraya la salida que atiende **las dos** cosas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Cerrarla mañana'], ['Dejarla igual'], ['Darle un plazo para poner filtros']], pista: 'Busca la que cuida el aire y el trabajo.' }, 'El plazo protege el empleo y limpia el aire.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Una vía rápida acorta el viaje, pero parte en dos una reserva y un pueblo. Subraya la propuesta que atiende **más** dimensiones.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Túneles para animales y un puente peatonal'], ['Doble ancho para ir más rápido'], ['Una estatua a la entrada']], pista: 'Cuenta a cuántos afectados ayuda cada una.' }, 'Los túneles cuidan la reserva y el puente, al pueblo.')],
], 'Nombra las dimensiones, di cuáles chocan y busca ceder en cada una.');

xpLec('icf-sc-sistemico-3', [
  ['Lo que no se busca',
    xpMira('hoja', 'Empecemos por la idea: la gente **se acomoda**, y aparecen efectos que nadie quería.', { paras: [['Se paga por cada rata muerta.'], ['Bajan las ratas.'], ['Alguien empieza a criarlas para cobrar.']] }, [
      ['La medida busca menos ratas.', { luz: [0], nota: { 0: 'medida' } }],
      ['Al comienzo funciona: efecto buscado.', { luz: [1], nota: { 1: 'buscado' } }],
      ['Pero alguien se acomoda a la regla.', { luz: [2], nota: { 2: 'no buscado' } }],
      ['Y el resultado es lo contrario.', { luz: [2] }],
      ['Pregunta qué hará la gente al día siguiente.', {}],
    ], 'Efecto no buscado: lo que produce la gente al acomodarse.'),
    xpHaz('hoja', 'Se regalan bolsas de tela y la gente las bota como si fueran de plástico. Subraya el efecto **no buscado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Menos bolsas plásticas'], ['Más basura de tela'], ['La gente recibe bolsas']], pista: '¿Para eso se regalaron?' }, 'Nadie quería más basura.')],
  ['Para quién',
    xpMira('hoja', 'Segunda idea: la misma regla **pesa distinto** según quién la cargue.', { paras: [['Regla: pagar 50 mil por una cita.'], ['Para Ana es lo de un café.'], ['Para Luis es lo de tres días.'], ['Promedio: «todos pueden pagar».']] }, [
      ['La regla es igual para los dos.', { luz: [0] }],
      ['A Ana casi no le pesa.', { luz: [1], nota: { 1: 'pesa poco' } }],
      ['A Luis le quita tres días de comida.', { luz: [2], nota: { 2: 'pesa mucho' } }],
      ['El promedio esconde esa diferencia.', { luz: [3], tacha: [3] }],
      ['Mira siempre los efectos por grupos.', { luz: [1, 2] }],
    ], 'Pregunta a quién le pesa más y qué esconde el promedio.'),
    xpHaz('hoja', 'Un trámite solo se puede hacer por internet. Subraya a quién le pesa **más**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['A quien tiene datos en el celular'], ['A quien trabaja con computador'], ['A quien vive en una vereda sin señal']], pista: '¿Quién no puede cumplirla?' }, 'La regla es igual, pero sin señal no se puede cumplir.')],
  ['Medir y corregir',
    xpMira('hoja', 'Tercera idea: una buena medida dice **qué va a medir** y se deja corregir.', { paras: [['Meta: menos accidentes.'], ['Se mide: número de multas.'], ['Se mide: heridos por mes.'], ['Si en un año no baja, se cambia.']] }, [
      ['La meta es tener menos accidentes.', { luz: [0], nota: { 0: 'meta' } }],
      ['Contar multas no mide accidentes.', { luz: [1], tacha: [1] }],
      ['Contar heridos sí se acerca.', { luz: [2], nota: { 2: 'mide la meta' } }],
      ['Y hay una regla para corregir.', { luz: [3], nota: { 3: 'se corrige' } }],
      ['Mide lo que importa, no lo más fácil.', {}],
    ], 'Mide la meta y decide antes cuándo corregir.'),
    xpHaz('hoja', 'Meta: que los niños lean mejor. Subraya lo que **mide** la meta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cuánto comprenden de un texto nuevo'], ['Cuántos libros se compraron'], ['Cuántas fotos se tomaron']], pista: 'Busca lo que habla de leer, no de comprar.' }, 'Comprar no es leer: se mide la comprensión.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Para bajar el ruido se multó a los bares. Ahora la fiesta se hace en las casas. Subraya lo que **faltó** pensar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['De qué color era la multa'], ['Qué haría la gente después de la multa'], ['Cuántos bares había antes']], pista: 'Piensa en cómo se acomoda la gente.' }, 'El ruido no desapareció: se mudó.')],
], 'Qué hará la gente, a quién le pesa y cómo sabremos si sirvió.');
;
//#archivo js/explora-icf-sc-5-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 5 «Problemas Complejos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Una fábrica junto a un río con peces; con `bota`, sale un chorro sucio al río.
  const rioFab = v => X.foto((v.rio ? X.rio(188, 18) : '') + (v.peces ? X.pez(70, 192, 0.55) + X.pez(150, 190, 0.5, '#e0b030') : '') +
    (v.fab ? X.edificio(256, 172, 120, 'fabrica', { humo: v.humo ? 1 : 0 }) : '') + (v.bota ? '<path d="M214 166 L214 180 Q210 188 196 189" stroke="#5b4a2a" stroke-width="5" fill="none"/><ellipse cx="168" cy="190" rx="44" ry="6" fill="#6b5a3a" opacity=".75"/>' : '') +
    (v.r ? X.rot(110, 30, v.r, 'oscuro') : ''), 212, 'campo');
  // Un pueblo con sus casas, una fábrica, el río y dos personas que piden cosas distintas.
  const caras = v => X.foto((v.rio ? X.rio(192, 14) : '') + (v.casa ? X.edificio(52, 172, 80, 'casa') : '') + (v.fab ? X.edificio(272, 172, 110, 'fabrica') : '') +
    (v.a ? X.persona(140, 180, 0.8, '#d08a2c', { cartel: 'Empleo' }) : '') + (v.b ? X.persona(200, 180, 0.8, '#3f9b6a', { cartel: 'Agua' }) : '') +
    (v.r ? X.rot(170, 26, v.r, 'oscuro') : ''), 212, 'campo');
  // La alcaldía saca una medida y la gente se acomoda.
  const medida = v => X.foto((v.cap ? X.edificio(264, 166, 110, 'capitolio') : '') +
    (v.doc ? X.documento(12, 14, 120, 86, ['Desde el lunes:', 'nueva regla'], { titulo: 'Decreto', sello: 'A' }) : '') +
    (v.gente ? X.persona(150, 180, 0.8, '#3f6fb5') + X.persona(182, 182, 0.82, '#b5493f') + X.persona(214, 180, 0.8, '#3f9b6a') : '') +
    (v.r ? X.rot(170, 198, v.r, 'oscuro') : ''), 208, 'ciudad');

  xpAmplia('icf-sc-sistemico-1', {
    conecta: 'icf-sc-fuentes-2',
    desde: [
      ['Desde cero: causa y consecuencia',
        xpMira('dibujo', 'Desde el principio: una **causa** hace que algo pase; una **consecuencia** es lo que resulta.', { dib: rioFab, v: { rio: 1, peces: 1 }, alto: 212 }, [
          ['En la lección de pruebas viste que un mismo dato puede tener otra explicación.', { rio: 1, peces: 1 }],
          ['Una causa es lo que hace que algo pase; la consecuencia es lo que resulta.', { rio: 1, peces: 1, fab: 1, humo: 1 }],
          ['La fábrica bota residuos al río: esa es una causa.', { rio: 1, peces: 1, fab: 1, humo: 1, bota: 1, r: 'causa' }],
          ['Los peces desaparecen: esa es una consecuencia.', { rio: 1, peces: 0, fab: 1, humo: 1, bota: 1, r: 'consecuencia' }],
          ['Como fichas de dominó: una tumba a la siguiente, siempre en orden.', { rio: 1, peces: 0, fab: 1, humo: 1, bota: 1, r: 'causa → consecuencia' }],
        ], 'Causa: lo que hace que algo pase. Consecuencia: lo que resulta. Van en orden, como fichas de dominó.'),
        xpHaz('hoja', '«Llovió una semana entera y el río se desbordó». Subraya la **consecuencia**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Llovió una semana entera.'], ['El río se desbordó.'], ['Era el mes de octubre.']], pista: 'La consecuencia es lo que resultó. ¿Qué pasó por culpa de lo otro?' }, 'El desborde resultó de la lluvia.')],
    ],
    despues: [
      ['Más difícil: consecuencia cercana y lejana',
        xpMira('hoja', 'Un paso más: las consecuencias van en **eslabones**. Unas aparecen enseguida y otras mucho después.', { paras: [['Cierran la única fábrica del pueblo.'], ['Cien personas quedan sin empleo.'], ['Las tiendas venden menos.'], ['Algunas familias se van a la ciudad y baja la matrícula del colegio.']] }, [
          ['La consecuencia directa aparece enseguida: se pierde el empleo.', { luz: [0, 1], nota: { 1: 'directa' } }],
          ['Sin salario, la gente compra menos en las tiendas.', { luz: [2], nota: { 2: 'segunda' } }],
          ['Más lejos: familias que se van y un colegio con menos niños.', { luz: [3], nota: { 3: 'lejana' } }],
          ['Cuantos más eslabones, más otras causas pueden meterse en el camino.', {}],
          ['Trampa: si piden la consecuencia directa, no elijas la lejana aunque sea cierta.', {}],
        ], 'Distingue la consecuencia directa de las lejanas: cada eslabón suma otras causas posibles.'),
        xpHaz('hoja', 'Sube el precio del pasaje de bus. Subraya la consecuencia **más directa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los usuarios gastan más para moverse.'], ['Meses después baja la venta de ropa en el centro.'], ['Cambia el clima de la ciudad.']], pista: 'La directa no necesita otros eslabones en el medio.' }, 'Pagar más por el pasaje pasa enseguida.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿cuál es la causa de fondo?** Una opción será el detonante, que suena muy lógico.', { letras: ['A', 'B', 'C', 'D'], paras: [['La lluvia fuerte de la última semana.'], ['La pérdida de humedales y quebradas que recogían el agua.'], ['Que la gente no quiere a su ciudad.'], ['Que el alcalde lleva poco tiempo.']] }, [
          ['El caso: las inundaciones aumentaron tras diez años de tapar humedales y quebradas con cemento.', {}],
          ['La lluvia dispara la inundación, pero llueve igual que antes: es el detonante.', { luz: [0], nota: { 0: 'detonante' } }],
          ['Esta juzga a la gente sin ningún dato del caso.', { luz: [2], nota: { 2: 'sin dato' } }],
          ['Esta solo coincide en el tiempo: juntas no es por.', { luz: [3], nota: { 3: 'coincidencia' } }],
          ['Sin dónde guardar el agua, cualquier aguacero inunda: esa es la causa de fondo.', { luz: [1], nota: { 1: 'sirve' } }],
        ], 'La causa de fondo venía preparando el problema; el detonante solo lo disparó.'),
      xpHaz('hoja', 'Cerraron un puerto y, meses después, bajaron las ventas de los restaurantes cercanos. Subraya la **cadena** correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Los restaurantes subieron precios y por eso cerró el puerto.'], ['Menos barcos y viajeros, menos clientes, menos ventas.'], ['Bajaron las ventas porque cambió el menú.'], ['Las ventas bajas hicieron cerrar el puerto.']], pista: 'Revisa el orden de las flechas: ¿qué pasó primero? Una opción trae una causa sin dato.' }, 'Del cierre a los clientes y de los clientes a las ventas.')],
    cierre: 'Separa detonante y causa de fondo, sigue la cadena eslabón por eslabón y no confundas juntas con por.',
  });

  xpAmplia('icf-sc-sistemico-2', {
    conecta: 'icf-sc-sistemico-1',
    desde: [
      ['Desde cero: un problema con varias caras',
        xpMira('dibujo', 'Desde el principio: un problema es como un dado. Según la **cara** que mires, ves una cosa distinta.', { dib: caras, v: { rio: 1, fab: 1 }, alto: 212 }, [
          ['En la lección anterior viste que una causa trae consecuencias en cadena.', { rio: 1, fab: 1 }],
          ['Esas consecuencias caen en varias dimensiones: caras de un mismo problema.', { rio: 1, fab: 1, casa: 1 }],
          ['La fábrica da empleo: esa es la cara económica.', { rio: 1, fab: 1, casa: 1, a: 1 }],
          ['Si el río se ensucia, es la cara ambiental.', { rio: 1, fab: 1, casa: 1, a: 1, b: 1 }],
          ['También hay cara social, cultural, legal y política, según qué se toque.', { rio: 1, fab: 1, casa: 1, a: 1, b: 1, r: 'seis caras' }],
        ], 'Un problema tiene varias caras: económica, ambiental, social, cultural, legal y política.'),
        xpHaz('hoja', 'Subraya la frase de la dimensión **ambiental**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La fábrica paga buenos salarios.'], ['Los peces del río están desapareciendo.'], ['El concejo cambió la norma de usos del suelo.']], pista: 'Lo ambiental habla de la naturaleza: agua, aire, animales, plantas.' }, 'Los peces del río son la cara ambiental.')],
    ],
    despues: [
      ['Más difícil: el choque cambia con el tiempo',
        xpMira('hoja', 'Un paso más: mira las dimensiones **y el tiempo**. Quien pierde hoy puede ganar mañana.', { paras: [['Se prohíbe pescar en la ciénaga tres meses al año.'], ['Los peces se reproducen y vuelven a aumentar.'], ['Los pescadores pierden su ingreso esos meses.'], ['Se les paga un apoyo mientras dura la veda.']] }, [
          ['Prohibir la pesca unos meses deja que los peces se reproduzcan.', { luz: [0, 1], nota: { 1: 'ambiental' } }],
          ['Hoy, los pescadores pierden su ingreso: choque económico.', { luz: [2], nota: { 2: 'corto plazo' } }],
          ['Pero en unos años habrá más peces, y esos pescadores ganan.', { luz: [1], nota: { 1: 'largo plazo' } }],
          ['El apoyo durante la veda cubre el hueco del corto plazo.', { luz: [3], nota: { 3: 'puente' } }],
          ['Trampa: mirar un solo momento. La pérdida de hoy puede ser la ganancia de mañana.', {}],
        ], 'Mira las dimensiones y el tiempo: lo que hoy pierde un grupo puede ganarlo mañana.'),
        xpHaz('hoja', 'Una ciudad cobra por entrar en carro al centro. Subraya la lectura que mira **corto y largo plazo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Hoy molesta a quienes manejan; con el tiempo puede bajar el trancón y el humo.'], ['Es solo un cobro más y no cambia nada.'], ['Es buena porque todo el mundo usa bicicleta.']], pista: 'Busca la opción que dice qué pasa ahora y qué pasa después.' }, 'Molestia hoy, menos trancón y humo después.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿qué dimensiones entran en choque?** Las dos tienen que salir del caso.', { letras: ['A', 'B', 'C', 'D'], paras: [['La económica, por los turistas, y la ambiental, porque el páramo produce agua.'], ['La cultural y la deportiva, porque los turistas hacen deporte.'], ['Ninguna, porque los aeropuertos traen progreso.'], ['Solo la política, porque el alcalde decide.']] }, [
          ['El caso: un municipio quiere hacer un aeropuerto en un páramo para traer turistas.', {}],
          ['Esta inventa una dimensión que el caso no trae.', { luz: [1], nota: { 1: 'inventa' } }],
          ['Esta suena positiva, pero niega el choque que el caso muestra.', { luz: [2], nota: { 2: 'atractiva' } }],
          ['Esta reduce todo a quién decide.', { luz: [3], nota: { 3: 'reduce' } }],
          ['Turistas que traen dinero contra un páramo que da agua: ahí chocan.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Nombra qué mejora y qué empeora en el caso: esas son las dimensiones que chocan.'),
      xpHaz('hoja', 'Plan: tumbar las casas de bahareque de un barrio antiguo para hacer edificios modernos. Subraya la dimensión que se **descuida** más.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['La económica, porque los edificios valen más.'], ['La cultural, porque se pierde una arquitectura que es memoria del barrio.'], ['La ambiental, porque los edificios dan sombra.'], ['Ninguna, porque modernizar siempre es mejor.']], pista: 'Pregunta qué se pierde que no se puede volver a comprar.' }, 'Las casas antiguas son memoria: dimensión cultural.')],
    cierre: 'Nombra las caras del problema, di cuáles chocan, mira el tiempo y busca ceder en cada una.',
  });

  xpAmplia('icf-sc-sistemico-3', {
    conecta: 'icf-sc-sistemico-2',
    desde: [
      ['Desde cero: qué es intervenir',
        xpMira('dibujo', 'Desde el principio: **intervenir** es actuar a propósito para cambiar un problema. Y la gente siempre responde.', { dib: medida, v: { cap: 1 }, alto: 208 }, [
          ['En la lección anterior viste que un problema tiene caras que chocan.', { cap: 1 }],
          ['Intervenir es actuar a propósito sobre él: una ley, un programa, un cobro.', { cap: 1, doc: 1 }],
          ['Toda intervención tiene una meta: lo que se quiere lograr.', { cap: 1, doc: 1, r: 'meta' }],
          ['Y la gente responde: cambia lo que hace para acomodarse.', { cap: 1, doc: 1, gente: 1 }],
          ['Como apretar un globo: lo que hundes por un lado sale por otro.', { cap: 1, doc: 1, gente: 1, r: 'la gente se acomoda' }],
        ], 'Intervenir es actuar para cambiar un problema; tiene una meta y la gente se acomoda.'),
        xpHaz('hoja', 'Subraya cuál es una **intervención**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Llovió más de lo normal en abril.'], ['Un barrio cumplió 50 años.'], ['El alcalde crea un programa de comedores escolares.']], pista: 'Una intervención la hace alguien a propósito para cambiar algo.' }, 'El programa es una acción hecha a propósito.')],
    ],
    despues: [
      ['Más difícil: cuando sale al revés',
        xpMira('hoja', 'Un paso más: una medida puede lograr **lo contrario** de lo que buscaba.', { paras: [['Un jardín infantil multa a los padres que recogen tarde a los niños.'], ['Antes, llegar tarde daba vergüenza.'], ['Ahora muchos piensan: «pago y listo».'], ['Los retrasos aumentan en vez de bajar.']] }, [
          ['La meta era clara: que los padres llegaran a tiempo.', { luz: [0], nota: { 0: 'meta' } }],
          ['Pero la multa cambió el sentido de llegar tarde.', { luz: [1] }],
          ['Lo volvió un servicio que se paga: ya no da vergüenza.', { luz: [2], nota: { 2: 'se acomodan' } }],
          ['Resultado: más retrasos. El efecto fue el contrario.', { luz: [3], nota: { 3: 'al revés' } }],
          ['Trampa: suponer que la gente obedece sin pensar. Responde a la regla nueva.', {}],
        ], 'Una medida puede lograr lo contrario si cambia cómo la gente entiende lo que hace.'),
        xpHaz('hoja', 'Para cuidar un parque, empiezan a cobrar la entrada. Subraya el efecto **no buscado** más probable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Las familias pobres dejan de ir y se quedan sin dónde jugar.'], ['El parque recibe dinero para mantenerse.'], ['Los árboles crecen más rápido.']], pista: 'Uno es justo lo que se buscaba. El no buscado le cae a alguien que nadie tuvo en cuenta.' }, 'Nadie quería dejar sin parque a quien no puede pagar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿qué efecto no esperado es más probable?** Piensa cómo se acomodaría la gente.', { letras: ['A', 'B', 'C', 'D'], paras: [['La gente compra varias botellas pequeñas y toma lo mismo.'], ['Las gaseosas desaparecen del país.'], ['La venta de agua sube un 100 %.'], ['Nadie vuelve a tomar gaseosa.']] }, [
          ['El caso: un impuesto alto, solo a las gaseosas de botella grande, para que se tome menos.', {}],
          ['Esta exagera: un impuesto no borra un producto.', { luz: [1], nota: { 1: 'exagera' } }],
          ['Esta inventa una cifra que el caso no da.', { luz: [2], nota: { 2: 'inventa' } }],
          ['Esta es absoluta: «nadie» casi nunca es verdad.', { luz: [3], nota: { 3: 'absoluto' } }],
          ['El impuesto deja libre la botella pequeña: la gente se pasa a ella.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'El efecto no esperado sale de ver por dónde se escapa la gente de la regla.'),
      xpHaz('hoja', 'Meta: bajar las muertes en las vías. Subraya lo que de verdad **mide** si se logró.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El número de multas que se pusieron.'], ['Los kilómetros de vía pintados.'], ['Las muertes en las vías por cada 100 000 habitantes, antes y después.'], ['Los afiches repartidos en la campaña.']], pista: 'Tres opciones miden lo que se hizo, no lo que se quería lograr.' }, 'Mide la meta misma, antes y después.')],
    cierre: 'Qué busca la medida, cómo se acomodará la gente, a quién le pesa y cómo sabremos si sirvió.',
  });
}
;
//#archivo js/explora-icf-sc-6.js
// Preicfes · Sociales y Ciudadanas, mundo 6 «Historia de Colombia» (Explora, escena «hoja»).
xpLec('icf-sc-historia-1', [
  ['El orden colonial',
    xpMira('hoja', 'Empecemos por la idea: en la Colonia, el **origen** decidía casi todo.', { letras: ['1', '2', '3', '4'], paras: [['Peninsulares: los altos cargos'], ['Criollos: tierras y estudios, poco poder'], ['Indígenas: tributo y trabajo; mestizos: oficios y pocos derechos'], ['Africanos esclavizados: sin libertad']] }, [
      ['Arriba, los nacidos en España.', { luz: [0], nota: { 0: 'mandan' } }],
      ['Sus descendientes americanos tenían dinero, no mando.', { luz: [1] }],
      ['Abajo se trabajaba, y los indígenas pagaban tributo.', { luz: [2] }],
      ['Y en la base, personas tratadas como propiedad.', { luz: [3], nota: { 3: 'sin libertad' } }],
      ['El comercio también lo controlaba España.', {}],
    ], 'Cargos, comercio y vida según el origen.'),
    xpHaz('hoja', 'Subraya a quiénes molestaba tener dinero y **no** los cargos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los peninsulares'], ['Los criollos'], ['Los esclavizados']], pista: 'Tenían estudios y tierras.' }, 'Los criollos tenían riqueza y poco poder.')],
  ['Resistir',
    xpMira('hoja', 'Segunda idea: ese orden **nunca fue tranquilo**.', { paras: [['Huir y fundar un palenque'], ['Pleitear por el resguardo'], ['Marchar contra un impuesto'], ['Guardar una lengua']] }, [
      ['Los esclavizados que huían hicieron palenques.', { luz: [0] }],
      ['Los indígenas usaron la ley para defender tierra.', { luz: [1] }],
      ['En 1781 marcharon los comuneros.', { luz: [2], nota: { 2: 'comuneros' } }],
      ['Conservar la cultura también es resistir.', { luz: [3] }],
      ['No toda resistencia lleva armas.', { luz: [1, 3] }],
    ], 'Palenques, pleitos, marchas y memoria.'),
    xpHaz('hoja', 'Pon al margen cómo resistían.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['con la ley', 'con la cultura', 'con la protesta'], meta: [2, 0, 1], paras: [['Romper un edicto en la plaza'], ['Presentar un pleito'], ['Cantar en la lengua de los abuelos']], pista: 'Alguna no va ahí: ¿usa la plaza, un tribunal o la memoria?' }, 'Protesta, ley y cultura.')],
  ['Cambios y permanencias',
    xpMira('hoja', 'Tercera idea: una época nueva trae **cambios** y **permanencias**.', { paras: [['Ya no manda el rey.'], ['Hay ciudadanos, no súbditos.'], ['Sigue la esclavitud hasta 1851.'], ['Votan solo algunos hombres.']] }, [
      ['Esto cambió: la autoridad.', { luz: [0], nota: { 0: 'cambio' } }],
      ['Esto también: la palabra ciudadano.', { luz: [1], nota: { 1: 'cambio' } }],
      ['Esto duró más de treinta años todavía.', { luz: [2], nota: { 2: 'permanencia' } }],
      ['Y esto limitaba la ciudadanía.', { luz: [3], nota: { 3: 'permanencia' } }],
      ['Pregunta siempre: ¿cambió para quién?', { luz: [1, 3] }],
    ], 'Una fecha no cambia todo: mira qué siguió.'),
    xpHaz('hoja', 'Subraya la **permanencia** después de la independencia.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Se forma una república.'], ['Se escribe una constitución.'], ['Las haciendas siguen con esclavizados.']], pista: 'Busca lo que no cambió.' }, 'La esclavitud siguió hasta 1851.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'En 1808 Napoleón apresó al rey de España. Subraya por qué eso importó tanto en América.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Dejó en duda quién tenía derecho a gobernar.'], ['Acabó con la esclavitud.'], ['Subió el precio del tabaco.']], pista: 'Si no hay rey, ¿en nombre de quién se manda?' }, 'Sin rey, varias ciudades formaron juntas.')],
], 'Mira el orden, la resistencia y lo que cambió y siguió.');

xpLec('icf-sc-historia-2', [
  ['Tres preguntas',
    xpMira('hoja', 'Empecemos por la idea: el siglo XIX discutió **tres preguntas**.', { letras: ['1', '2', '3'], paras: [['¿Manda el centro o las regiones?'], ['¿Qué lugar tiene la Iglesia?'], ['¿Quién puede votar?']] }, [
      ['La primera: centralismo o federalismo.', { luz: [0], nota: { 0: 'poder' } }],
      ['La segunda: la Iglesia en la educación y el Estado.', { luz: [1], nota: { 1: 'religión' } }],
      ['La tercera: quién es ciudadano.', { luz: [2], nota: { 2: 'ciudadanía' } }],
      ['Cada constitución respondía distinto.', { luz: [0, 1, 2] }],
      ['Por eso se escribieron tantas.', {}],
    ], 'Centro o regiones, Iglesia y voto.'),
    xpHaz('hoja', '«Cada estado tendrá su ejército». Subraya la pregunta que responde.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Centro o regiones'], ['Iglesia y Estado'], ['Quién vota']], pista: '¿Quién gana poder con esa regla?' }, 'Da poder a las regiones: federalismo.')],
  ['Dos partidos',
    xpMira('hoja', 'Segunda idea: a mitad de siglo nacen **dos partidos**, con ideas distintas en general.', { paras: [['Conservadores: centro fuerte'], ['Conservadores: Iglesia, base del orden'], ['Liberales: regiones y libertades'], ['Liberales: Iglesia separada del Estado']] }, [
      ['Unos querían un centro fuerte.', { luz: [0] }],
      ['Y a la Iglesia en el centro de la vida.', { luz: [1] }],
      ['Otros, más libertades y regiones.', { luz: [2] }],
      ['Y separar Iglesia y Estado.', { luz: [3] }],
      ['Muchos heredaban el partido de su familia.', {}],
    ], 'En general: centro e Iglesia; regiones y libertades.'),
    xpHaz('hoja', 'Pon al margen el partido que, en general, lo defendía.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['liberal', 'conservador'], meta: [1, 0], paras: [['La Iglesia dirige la educación'], ['Libertad de cultos']], pista: 'Alguna no va ahí: piensa en el lugar de la Iglesia.' }, 'Educación con la Iglesia, conservador; libertad de cultos, liberal.')],
  ['El péndulo',
    xpMira('hoja', 'Tercera idea: el país fue **de un extremo a otro**.', { paras: [['1863, Rionegro: federal'], ['Nueve estados con ejército'], ['1886, Regeneración: central'], ['Presidente fuerte e Iglesia en la educación'], ['Mientras tanto: el café crece']] }, [
      ['En 1863, las regiones mandan.', { luz: [0, 1], nota: { 0: 'liberal' } }],
      ['En 1886, vuelve el centro.', { luz: [2, 3], nota: { 2: 'conservadora' } }],
      ['Cada giro dejó por fuera a alguien.', { luz: [0, 2] }],
      ['El siglo acabó en guerra y sin Panamá.', {}],
      ['Y el café cambió la economía.', { luz: [4], nota: { 4: 'economía' } }],
    ], 'Rionegro federal, 1886 central, y el café al fondo.'),
    xpHaz('hoja', 'Subraya lo que es de la **Regeneración**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Estados soberanos con ejército'], ['Un presidente fuerte y un país unitario'], ['Separación total de Iglesia y Estado']], pista: 'Es la de 1886.' }, 'La Regeneración centralizó el poder.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Una región cobraba sus propios impuestos y elegía sus leyes; veinte años después, todo se decide en Bogotá. Subraya el cambio.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['De conservador a liberal'], ['De católico a laico'], ['De federalismo a centralismo']], pista: 'Mira dónde se decide antes y después.' }, 'El poder pasó de la región al centro.')],
], 'Tres preguntas, dos partidos y un péndulo.');

xpLec('icf-sc-historia-3', [
  ['De la huelga al 9 de abril',
    xpMira('hoja', 'Empecemos por la idea: el siglo XX abrió con **obreros, reformas y rechazo**.', { paras: [['1928: huelga de las bananeras'], ['Años treinta: reformas liberales'], ['Parte del país las teme'], ['1948: asesinan a Gaitán']] }, [
      ['Los obreros se organizan y los reprimen.', { luz: [0] }],
      ['Llegan el derecho a la huelga y más escuelas.', { luz: [1], nota: { 1: 'reformas' } }],
      ['No todos están de acuerdo.', { luz: [2] }],
      ['La muerte de Gaitán multiplica la violencia.', { luz: [3], nota: { 3: 'multiplica' } }],
      ['Ya venía: no empezó ese día.', { luz: [2, 3] }],
    ], 'La violencia venía de antes; el 9 de abril la multiplicó.'),
    xpHaz('hoja', 'Subraya lo que es **correcto** sobre el 9 de abril.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Creó de la nada la violencia.'], ['Agravó una violencia que ya existía.'], ['Terminó con la violencia.']], pista: 'Recuerda que ya había conflicto entre partidos.' }, 'Fue un agravante, no el origen.')],
  ['Un pacto con puerta cerrada',
    xpMira('hoja', 'Segunda idea: el **Frente Nacional** redujo una guerra y dejó otra por fuera.', { paras: [['Liberales y conservadores se turnan el poder.'], ['Baja la guerra entre ellos.'], ['Otros grupos casi no pueden participar.'], ['Nacen guerrillas, en plena Guerra Fría.']] }, [
      ['El pacto: turnarse dieciséis años.', { luz: [0], nota: { 0: 'pacto' } }],
      ['Lo buscado: menos guerra entre partidos.', { luz: [1], nota: { 1: 'buscado' } }],
      ['Lo no buscado: otros quedan por fuera.', { luz: [2], nota: { 2: 'no buscado' } }],
      ['Es una de las causas de lo que siguió.', { luz: [2, 3] }],
      ['El mundo también influyó.', { luz: [3] }],
    ], 'Menos guerra entre dos; menos espacio para los demás.'),
    xpHaz('hoja', 'Un líder campesino, sin partido, quería ser alcalde en 1960. Subraya lo más probable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Lo nombran por sus ideas.'], ['Gana porque hay muchos partidos.'], ['No puede: los cargos son de los dos partidos.']], pista: 'Recuerda entre quiénes se repartía el poder.' }, 'El pacto repartía los cargos entre dos.')],
  ['Víctimas y paz',
    xpMira('hoja', 'Tercera idea: las víctimas fueron sobre todo **civiles**, y la paz se ha **intentado** varias veces.', { paras: [['Guerrillas, paramilitares, narcotráfico y agentes del Estado'], ['La mayoría de las víctimas: civiles'], ['1990: el M-19 deja las armas'], ['1991: nueva Constitución'], ['2016: acuerdo con las FARC']] }, [
      ['Varios actores cometieron crímenes.', { luz: [0] }],
      ['La población civil puso la mayoría.', { luz: [1], nota: { 1: 'víctimas' } }],
      ['Un grupo dejó las armas y entró a la política.', { luz: [2], nota: { 2: 'paz' } }],
      ['Una asamblea plural cambió las reglas.', { luz: [3], nota: { 3: 'paz' } }],
      ['Y hubo un acuerdo que aún se cumple a medias.', { luz: [4], nota: { 4: 'paz' } }],
    ], 'Reconocer a las víctimas y contar también los intentos de paz.'),
    xpHaz('hoja', 'Pon al margen de qué habla cada dato.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['intento de paz', 'víctimas', 'origen'], meta: [1, 2, 0], paras: [['Millones de desplazados'], ['Sin espacio político y con tierra mal repartida'], ['Un grupo entrega sus armas']], pista: 'Alguna no va ahí: ¿qué sufrieron, por qué empezó o cómo se buscó salir?' }, 'Víctimas, origen e intento de paz.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Alguien dice: «El conflicto tuvo una sola causa y un solo culpable». Subraya la mejor respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sí, fue la Guerra Fría.'], ['No: se cruzaron tierra, exclusión, contexto mundial y narcotráfico.'], ['No tuvo causas.']], pista: 'Cuidado con «una sola».' }, 'Fue un proceso con varias causas y varios responsables.')],
], 'Varias causas, varios actores, víctimas civiles e intentos de paz.');
;
//#archivo js/explora-icf-sc-6-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 6 «Historia de Colombia», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const T = (x, y, s, c, tam = 10, peso = 600) => `<text x="${x}" y="${y}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">${s}</text>`;
  // Línea de tiempo sobre una tira de papel: [x, año, rótulo]; se encienden las k primeras marcas.
  const linea = (pts, k = 0) => `<rect x="12" y="140" width="316" height="52" rx="6" fill="#efe2c2" stroke="#9c7b45"/><line x1="24" y1="160" x2="316" y2="160" stroke="#6b4f22" stroke-width="2"/>` +
    pts.map(([x, a, b], i) => { const on = i < k; return `<circle cx="${x}" cy="160" r="${on ? 6 : 4}" fill="${on ? '#a3242a' : '#b9a27a'}"/>` + T(x, 152, a, on ? '#3b2a12' : '#8c7650', 10) + T(x, 182, b, on ? '#3b2a12' : '#8c7650', 10, on ? 600 : 500); }).join('');
  // El acta de 1810 y la línea de tiempo de la independencia.
  const acta = v => X.foto((v.doc ? X.documento(14, 10, 160, 112, ['Santafé, julio de 1810', 'Se forma una junta', 'de gobierno.'], { titulo: 'Acta', sello: 'J' }) : '') +
    linea([[44, 'h. 1550', 'Colonia'], [140, '1810', 'Junta'], [222, '1819', 'Boyacá'], [298, '1851', 'Abolición']], v.t || 0) +
    (v.r ? X.rot(258, 62, v.r, 'oscuro') : ''), 200, 'papel');
  // Dos constituciones del siglo XIX, una federal y otra central.
  const cartas = v => X.foto((v.docs ? X.documento(14, 12, 146, 104, ['Nueve estados', 'soberanos'], { titulo: 'Rionegro', fecha: '1863' }) +
    X.documento(180, 12, 146, 104, ['Un poder central', 'en Bogotá'], { titulo: 'Constitución', fecha: '1886' }) : '') +
    linea([[44, '1819', 'Boyacá'], [126, '1863', 'Rionegro'], [212, '1886', 'Regeneración'], [298, '1899', 'Mil Días']], v.t || 0) +
    (v.r ? X.rot(170, 128, v.r, 'oscuro') : ''), 200, 'papel');
  // Una fábrica de comienzos del siglo XX con obreros en huelga y el periódico del día.
  const huelga = v => X.foto((v.fab ? X.edificio(262, 166, 120, 'fabrica') : '') + (v.per ? X.periodico(12, 12, 124, 92, 'Huelga', { nombre: 'EL OBRERO' }) : '') +
    (v.gente ? X.persona(120, 182, 0.8, '#5a5a5a') + X.persona(156, 184, 0.84, '#6b4423', v.cartel ? { cartel: v.cartel } : {}) + X.persona(196, 182, 0.8, '#3f4f6b') : '') +
    (v.r ? X.rot(170, 200, v.r, 'oscuro') : ''), 210, 'ciudad');

  xpAmplia('icf-sc-historia-1', {
    conecta: 'icf-sc-constitucion-1',
    desde: [
      ['Desde cero: colonia, criollos e independencia',
        xpMira('dibujo', 'Desde el principio: tres palabras para entender cómo Colombia dejó de depender de España.', { dib: acta, v: { doc: 1 }, alto: 200 }, [
          ['En Constitución y Estado viste qué es un Estado. Aquí verás cómo nació el nuestro.', { doc: 1 }],
          ['Detonante: lo que hace estallar algo. Causa de fondo: lo que lo venía preparando.', { doc: 1 }],
          ['Colonia: casi tres siglos en que España gobernó estas tierras desde lejos.', { doc: 1, t: 1 }],
          ['Criollos: hijos de españoles nacidos aquí; con riqueza, pero sin los cargos altos.', { doc: 1, t: 1, r: 'criollos' }],
          ['El 20 de julio de 1810 se firmó en Santafé el acta de una junta de gobierno.', { doc: 1, t: 2 }],
          ['La batalla de Boyacá, el 7 de agosto de 1819, aseguró la independencia.', { doc: 1, t: 3 }],
        ], 'Colonia: España gobernaba desde lejos. Criollos: ricos sin poder. 1810 abrió el camino y 1819 lo aseguró.'),
        xpHaz('hoja', 'Subraya quién era un **criollo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Un hijo de españoles nacido en Popayán.'], ['Un funcionario nacido en Sevilla y enviado a Santafé.'], ['Un pueblo indígena del altiplano.']], pista: 'Criollo: de familia española, pero nacido de este lado del mar.' }, 'Hijo de españoles nacido en América: criollo.')],
    ],
    despues: [
      ['Más difícil: razones de afuera y de adentro',
        xpMira('hoja', 'Un paso más: la independencia no tuvo **una** causa. Se juntaron ideas de afuera y malestar de adentro.', { paras: [['Las ideas de la Ilustración llegaban en libros prohibidos.'], ['Antonio Nariño imprimió los Derechos del Hombre y fue encarcelado.'], ['Los criollos estaban cansados de no llegar a los cargos altos.'], ['Las reformas de la Corona subieron impuestos y controles.']] }, [
          ['Ideas de afuera: libertad e igualdad, que circulaban en secreto.', { luz: [0], nota: { 0: 'ideas' } }],
          ['Nariño las imprimió y lo encarcelaron: esas ideas daban miedo.', { luz: [1], nota: { 1: 'ideas' } }],
          ['Razón de adentro: el malestar criollo por el poder que no tenían.', { luz: [2], nota: { 2: 'fondo' } }],
          ['Más impuestos y controles desde España aumentaron ese malestar.', { luz: [3], nota: { 3: 'fondo' } }],
          ['Trampa: explicar la independencia con una sola causa. Se juntaron varias.', {}],
        ], 'La independencia juntó ideas de afuera y malestar de adentro, que un detonante hizo estallar.'),
        xpHaz('hoja', 'Subraya una causa **de fondo** de la independencia, no un detonante.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un pleito por un florero un día de mercado.'], ['El malestar de los criollos por no llegar a los cargos altos.'], ['La llegada de un visitante español ese mismo día.']], pista: 'La causa de fondo venía de años atrás; el detonante pasa en un día.' }, 'El malestar criollo venía de mucho antes.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: una **fuente de la época** y la pregunta «¿qué muestra?». Cuidado con leerla con ojos de hoy.', { letras: ['A', 'B', 'C', 'D'], paras: [['Que protestaban contra impuestos y funcionarios, sin rechazar todavía al rey.'], ['Que ya querían la independencia total de España.'], ['Que el rey había quitado los impuestos.'], ['Que en la Nueva Granada todos estaban de acuerdo.']] }, [
          ['La fuente: en 1781 unos rebeldes contra nuevos impuestos gritaban «Viva el rey y muera el mal gobierno».', {}],
          ['Esta es un anacronismo: la independencia llegó casi treinta años después.', { luz: [1], nota: { 1: 'anacronismo' } }],
          ['Esta invierte lo que pasaba: protestaban porque subían los impuestos.', { luz: [2], nota: { 2: 'invertida' } }],
          ['Esta generaliza: una protesta muestra desacuerdo, no unanimidad.', { luz: [3], nota: { 3: 'generaliza' } }],
          ['«Viva el rey» y «muera el mal gobierno»: contra los funcionarios, no contra el rey.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Lee la fuente con los ojos de su época: no le pongas ideas que llegaron después.'),
      xpHaz('hoja', 'Una carta de 1812 se queja de que la guerra entre los mismos patriotas arruina el comercio. Subraya el **contexto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La Guerra de los Mil Días.'], ['La llegada de Colón.'], ['La Patria Boba, cuando centralistas y federalistas se enfrentaron.'], ['El Frente Nacional.']], pista: 'Mira el año de la carta y busca qué pasaba entre la junta de 1810 y la reconquista española.' }, 'Entre 1810 y 1816 los patriotas pelearon entre sí.')],
    cierre: 'Mira el orden colonial, las causas de afuera y de adentro, la resistencia y lo que cambió y siguió.',
  });

  xpAmplia('icf-sc-historia-2', {
    conecta: 'icf-sc-historia-1',
    desde: [
      ['Desde cero: un país por armar',
        xpMira('dibujo', 'Desde el principio: ganar la independencia era el comienzo. Después había que **armar** el país.', { dib: cartas, v: {}, alto: 200 }, [
          ['En la lección anterior viste cómo se logró la independencia, entre 1810 y 1819.', { t: 1 }],
          ['Después tocaba decidir: ¿quién manda, cómo y desde dónde?', { t: 1, r: '¿quién manda?' }],
          ['Por eso hubo varias constituciones: cada una respondía distinto.', { t: 3, docs: 1, r: '' }],
          ['Centralismo: decide la capital. Federalismo: cada región decide mucho.', { t: 3, docs: 1, r: 'centro o regiones' }],
          ['Como una familia que discute si las reglas las pone la mamá o cada hijo en su cuarto.', { t: 3, docs: 1 }],
        ], 'Tras la independencia hubo que armar el país: centralismo o federalismo, en varias constituciones.'),
        xpHaz('hoja', 'Subraya una idea **federalista**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cada región hace sus propias leyes de educación.'], ['Todo se decide en la capital.'], ['El presidente nombra a todos los gobernadores.']], pista: 'Federalismo: el poder se reparte entre las regiones.' }, 'Que cada región haga sus leyes es federalismo.')],
    ],
    despues: [
      ['Más difícil: guerras civiles y un país que se parte',
        xpMira('hoja', 'Un paso más: las ideas distintas no se discutieron solo con votos. El siglo XIX terminó en **guerra**.', { paras: [['En el siglo XIX hubo varias guerras civiles entre los partidos.'], ['La más larga, la de los Mil Días, fue de 1899 a 1902.'], ['Dejó un país débil y endeudado.'], ['En 1903 Panamá se separó, con apoyo de Estados Unidos.']] }, [
          ['Las diferencias entre partidos terminaron varias veces en guerras.', { luz: [0] }],
          ['La de los Mil Días cerró el siglo con miles de muertos.', { luz: [1], nota: { 1: '1899 a 1902' } }],
          ['Después, el país quedó pobre y dividido.', { luz: [2], nota: { 2: 'consecuencia' } }],
          ['Debilitado, no pudo impedir que Panamá se separara.', { luz: [3], nota: { 3: '1903' } }],
          ['Trampa: dar una sola causa. El interés de Estados Unidos pesó, y también la guerra interna.', {}],
        ], 'Las guerras civiles debilitaron al país; Panamá se separó en 1903 en ese contexto.'),
        xpHaz('hoja', 'Subraya la lectura **más completa** de la separación de Panamá.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Fue solo culpa de Estados Unidos.'], ['Pesaron el interés de Estados Unidos en el canal y un país debilitado por la guerra.'], ['Panamá se separó porque no le gustaba el café.']], pista: 'La más completa junta lo de afuera con lo de adentro.' }, 'Interés de afuera y debilidad de adentro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: una **fuente con fecha** y la pregunta «¿con qué proceso se relaciona?».', { letras: ['A', 'B', 'C', 'D'], paras: [['Con la Regeneración, que centralizó el poder y se alió con la Iglesia.'], ['Con el Olimpo Radical, que separó la Iglesia del Estado.'], ['Con la junta de gobierno de 1810.'], ['Con la Constitución de 1991.']] }, [
          ['La fuente: un acuerdo de 1887 le da a la Iglesia católica un papel central en la educación.', {}],
          ['Esta invierte la posición: los radicales querían alejar a la Iglesia.', { luz: [1], nota: { 1: 'invertida' } }],
          ['Esta queda casi ochenta años antes: anacronismo.', { luz: [2], nota: { 2: 'otra época' } }],
          ['Esta queda un siglo después, con otra Constitución.', { luz: [3], nota: { 3: 'otra época' } }],
          ['1887, poder central e Iglesia en la educación: la Regeneración.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Ubica la fecha y la idea de la fuente; descarta épocas equivocadas y posiciones invertidas.'),
      xpHaz('hoja', 'En 1863 una constitución crea nueve estados con mucho poder propio. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Era centralista, porque todo se decidía en Bogotá.'], ['Era federalista, porque las regiones tenían mucho poder.'], ['Era de la Regeneración, que dio la Constitución de 1886.'], ['Fue la que abolió la esclavitud, en 1851.']], pista: 'Nueve estados con poder propio: ¿centro o regiones? Revisa también las fechas.' }, 'Rionegro repartió el poder entre los estados.')],
    cierre: 'Centro o regiones, Iglesia y voto: dos partidos, varias constituciones, guerras y un péndulo.',
  });

  xpAmplia('icf-sc-historia-3', {
    conecta: 'icf-sc-historia-2',
    desde: [
      ['Desde cero: palabras del siglo XX',
        xpMira('dibujo', 'Desde el principio: el siglo XX trae palabras nuevas. Conocerlas evita confundir épocas y actores.', { dib: huelga, v: { per: 1 }, alto: 210 }, [
          ['En la lección del siglo XIX viste las guerras entre los dos partidos.', { per: 1 }],
          ['En el siglo XX llegaron fábricas, obreros y peleas por el salario.', { per: 1, fab: 1, gente: 1 }],
          ['Una huelga es parar el trabajo, todos juntos, para exigir algo.', { per: 1, fab: 1, gente: 1, cartel: '8 horas' }],
          ['La Violencia, con mayúscula, fue la ola de muertes entre liberales y conservadores a mitad de siglo.', { per: 1, fab: 1, gente: 1, cartel: '8 horas', r: 'la Violencia' }],
          ['Después nacieron guerrillas y paramilitares: grupos armados por fuera de la ley.', { per: 1, fab: 1, gente: 1, cartel: '8 horas', r: 'grupos armados' }],
        ], 'Siglo XX: obreros y huelgas, la Violencia entre partidos y luego guerrillas y paramilitares.'),
        xpHaz('hoja', 'Subraya qué es una **huelga**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los trabajadores dejan de trabajar juntos para exigir algo.'], ['Un día de fiesta nacional.'], ['Una guerra entre dos países.']], pista: 'Piensa en el cartel de los obreros: ¿qué hacen para que los oigan?' }, 'Parar juntos para exigir: huelga.')],
    ],
    despues: [
      ['Más difícil: lo que origina y lo que alimenta',
        xpMira('hoja', 'Un paso más: separa lo que **originó** el conflicto de lo que lo **alimentó** y lo alargó.', { paras: [['Muchos campesinos no tenían tierra propia.'], ['Las guerrillas crecieron donde el Estado casi no llegaba.'], ['El narcotráfico dio dinero a guerrillas y paramilitares.'], ['Millones de personas fueron desplazadas de sus tierras.']] }, [
          ['La tierra mal repartida fue una causa de fondo.', { luz: [0], nota: { 0: 'fondo' } }],
          ['Donde el Estado no llegaba, los grupos armados ocuparon su lugar.', { luz: [1], nota: { 1: 'ausencia' } }],
          ['El narcotráfico fue combustible: alargó y empeoró la guerra.', { luz: [2], nota: { 2: 'combustible' } }],
          ['Y la tierra volvió a aparecer como consecuencia: el desplazamiento.', { luz: [3], nota: { 3: 'consecuencia' } }],
          ['Trampa: confundir lo que alimenta un conflicto con lo que lo originó.', {}],
        ], 'La tierra está en el fondo y en las consecuencias; el narcotráfico alimentó y alargó la guerra.'),
        xpHaz('hoja', 'Subraya lo que **alimentó** el conflicto más que originarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['La tierra mal repartida desde antes.'], ['La exclusión de otros partidos durante el Frente Nacional.'], ['El dinero del narcotráfico.']], pista: 'Busca lo que llegó cuando el conflicto ya existía y le dio más fuerza.' }, 'El narcotráfico llegó después y le dio dinero a la guerra.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: un **testimonio** y la pregunta «¿qué fenómeno muestra?». Lee cada palabra del relato.', { letras: ['A', 'B', 'C', 'D'], paras: [['El desplazamiento forzado, que golpeó sobre todo a civiles del campo.'], ['Una mudanza por gusto a la ciudad.'], ['Una reforma agraria que entregó tierras.'], ['Que los campesinos fueron los culpables de la guerra.']] }, [
          ['El testimonio: «Nos sacaron de la finca en una noche y llegamos a la ciudad sin nada».', {}],
          ['Esta ignora «nos sacaron»: no fue por gusto.', { luz: [1], nota: { 1: 'ignora' } }],
          ['Esta invierte lo que pasó: perdieron la tierra, no la recibieron.', { luz: [2], nota: { 2: 'invertida' } }],
          ['Esta culpa a las víctimas: prejuicio sin ningún dato.', { luz: [3], nota: { 3: 'prejuicio' } }],
          ['Salir a la fuerza y sin nada: desplazamiento forzado.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'En un testimonio, las palabras exactas («nos sacaron») deciden la respuesta.'),
      xpHaz('hoja', 'Un informe muestra que la mayoría de las víctimas del conflicto fueron civiles. Subraya la conclusión que **se apoya** en él.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Que solo murieron combatientes.'], ['Que el conflicto golpeó sobre todo a quienes no tenían armas.'], ['Que el conflicto ya terminó por completo.'], ['Que los civiles empezaron la guerra.']], pista: 'Civil es quien no tiene armas. Busca la que dice lo mismo que el dato, sin agregar.' }, 'Civiles: los que no portaban armas.')],
    cierre: 'Varias causas y varios actores: tierra, Estado ausente, narcotráfico, víctimas civiles e intentos de paz.',
  });
}
;
//#archivo js/explora-icf-sc-7.js
// Preicfes · Sociales y Ciudadanas, mundo 7 «Historia del Mundo» (Explora, escena «hoja»).
xpLec('icf-sc-mundo-1', [
  ['Dos clases de revolución',
    xpMira('hoja', 'Empecemos por la idea: unas revoluciones cambian **quién manda**; otra cambió **cómo se produce**.', { letras: ['1', '2', '3', '4'], paras: [['1776: trece colonias se independizan'], ['1789: Francia contra el poder absoluto'], ['1791–1804: Haití'], ['Inglaterra: vapor y fábricas']] }, [
      ['Aquí se cambia de gobierno.', { luz: [0], nota: { 0: 'política' } }],
      ['Aquí cae el poder absoluto.', { luz: [1], nota: { 1: 'política' } }],
      ['Aquí se liberan los esclavizados.', { luz: [2], nota: { 2: 'política' } }],
      ['Aquí cambia el trabajo.', { luz: [3], nota: { 3: 'industrial' } }],
      ['Ocurrieron casi a la vez.', {}],
    ], 'Políticas: quién manda. Industrial: cómo se produce.'),
    xpHaz('hoja', 'Subraya la que cambió **cómo se produce**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['La de Haití'], ['La francesa'], ['La del vapor en Inglaterra']], pista: 'Busca máquinas.' }, 'El vapor movió telares, trenes y barcos.')],
  ['¿Derechos para todos?',
    xpMira('hoja', 'Segunda idea: la palabra era **«todos»**; la práctica, no.', { paras: [['«Todos nacen iguales»'], ['Mujeres: sin voto'], ['Indígenas: sin tierra'], ['Esclavizados: sin libertad'], ['Haití: los esclavizados lo toman en serio']] }, [
      ['Así decían los papeles.', { luz: [0] }],
      ['La mitad de la gente quedaba por fuera.', { luz: [1], nota: { 1: 'por fuera' } }],
      ['Y otros pueblos también.', { luz: [2, 3], nota: { 2: 'por fuera', 3: 'por fuera' } }],
      ['En Haití hicieron cumplir la palabra.', { luz: [4], nota: { 4: 'la cumplen' } }],
      ['Pregunta siempre quién entra en «todos».', { luz: [0] }],
    ], 'Compara lo que se proclama con quién queda por fuera.'),
    xpHaz('hoja', 'Subraya por qué Haití preocupó a los dueños de esclavos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Porque vendía azúcar'], ['Porque mostró que los esclavizados podían vencer'], ['Porque era una isla']], pista: '¿Qué podría repetirse en otras partes?' }, 'Era un ejemplo posible para los demás.')],
  ['Fábricas y nuevas ideas',
    xpMira('hoja', 'Tercera idea: la fábrica trajo **riqueza**, **obreros** y **nuevas ideas**.', { paras: [['Más productos y ciudades grandes'], ['Jornadas de doce horas, niños obreros'], ['Sindicatos y leyes'], ['Liberalismo y socialismo']] }, [
      ['Se produce mucho más.', { luz: [0] }],
      ['Pero quienes trabajan viven mal.', { luz: [1], nota: { 1: 'conflicto' } }],
      ['Se organizan para pedir derechos.', { luz: [2], nota: { 2: 'respuesta' } }],
      ['Y se discute cómo repartir.', { luz: [3], nota: { 3: 'ideas' } }],
      ['El voto se amplía despacio.', {}],
    ], 'Del conflicto salen sindicatos, leyes e ideas.'),
    xpHaz('hoja', 'Pon al margen la idea de cada persona.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['liberalismo', 'socialismo'], meta: [1, 0], paras: [['Un obrero: «La fábrica debería ser de todos».'], ['Un dueño: «Que el gobierno no toque mi negocio».']], pista: 'Alguna no va ahí: ¿quién quiere compartir y quién, que no se metan?' }, 'El obrero, socialismo; el dueño, liberalismo.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'En 1789 un panadero francés paga impuestos y un conde no. Subraya qué cuestionó la revolución.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los privilegios de nacimiento'], ['El precio de los telares'], ['La esclavitud en Haití']], pista: '¿Por qué el conde no paga?' }, 'Los estamentos daban privilegios según el nacimiento.')],
], 'Qué cambió, para quién y qué lucha quedó abierta.');

xpLec('icf-sc-mundo-2', [
  ['La chispa y la pólvora',
    xpMira('hoja', 'Empecemos por la idea: en 1914 un disparo fue la **chispa**; la **pólvora** llevaba años.', { paras: [['Colonias y mercados en disputa'], ['Dos alianzas'], ['Nacionalismo y prestigio'], ['Sarajevo, 1914']] }, [
      ['Las potencias competían por el mundo.', { luz: [0], nota: { 0: 'de fondo' } }],
      ['Si una peleaba, arrastraba a las otras.', { luz: [1], nota: { 1: 'de fondo' } }],
      ['Y cada una quería ser la primera.', { luz: [2], nota: { 2: 'de fondo' } }],
      ['El atentado lo disparó todo.', { luz: [3], nota: { 3: 'detonante' } }],
      ['Sin alianzas quizá habría sido un conflicto local.', { luz: [1] }],
    ], 'Colonias, alianzas y nacionalismo; Sarajevo, la chispa.'),
    xpHaz('hoja', 'Subraya lo que convirtió un atentado en una guerra de **muchos países**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El arma usada'], ['El sistema de alianzas'], ['El mes de junio']], pista: '¿Qué obligaba a unos a entrar por otros?' }, 'Cada aliado arrastró a los demás.')],
  ['De una guerra a otra',
    xpMira('hoja', 'Segunda idea: la paz mal hecha y la **crisis** abonaron la segunda guerra.', { paras: [['1919: Versalles culpa a Alemania'], ['1929: crisis mundial'], ['1933: Hitler, por vías legales'], ['1939: invasión de Polonia'], ['Holocausto: unos seis millones de judíos']] }, [
      ['Vienen pagos y humillación.', { luz: [0] }],
      ['Después, desempleo y miedo.', { luz: [1] }],
      ['Alguien ofrece orden y culpables.', { luz: [2], nota: { 2: 'acaba la democracia' } }],
      ['Y empieza otra guerra.', { luz: [3] }],
      ['El racismo se volvió política de Estado.', { luz: [4], nota: { 4: 'genocidio' } }],
    ], 'Humillación, crisis, dictadura, guerra y genocidio.'),
    xpHaz('hoja', 'Subraya lo que es **correcto** sobre la llegada de Hitler al poder.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Fue un golpe militar.'], ['Ocurrió antes de Versalles.'], ['Llegó por vías legales y luego acabó la democracia.']], pista: 'Las democracias también se pueden perder desde adentro.' }, 'Usó la ley para llegar y después la destruyó.')],
  ['Una guerra fría… para ellas',
    xpMira('hoja', 'Tercera idea: dos **bloques** no se atacan de frente y pelean en otros países.', { paras: [['1945: ONU; 1948: Derechos Humanos'], ['Estados Unidos, capitalista'], ['Unión Soviética, comunista'], ['Corea, Vietnam, Angola, Centroamérica'], ['1989: cae el Muro']] }, [
      ['Después del horror, reglas para todos.', { luz: [0] }],
      ['Pero los vencedores se dividen.', { luz: [1, 2] }],
      ['Con bombas atómicas, pelear de frente sería el fin.', { luz: [1, 2], nota: { 1: 'no se atacan' } }],
      ['La guerra ocurre en otras tierras.', { luz: [3], nota: { 3: 'muy caliente' } }],
      ['El Muro cae y, dos años después, la Unión Soviética.', { luz: [4] }],
    ], 'Fría entre potencias, caliente en otros países.'),
    xpHaz('hoja', 'Subraya por qué las dos potencias **no** se atacaron directamente.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Podían destruirse mutuamente.'], ['Eran aliadas.'], ['Quedaban muy cerca.']], pista: 'Piensa en las armas que tenían.' }, 'El miedo a la destrucción las frenó.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'En 1973 un militar derroca a un presidente elegido y dice: «Evité el comunismo». Subraya el contexto que lo explica.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La Primera Guerra Mundial'], ['La Guerra Fría en América Latina'], ['La Revolución Industrial']], pista: 'Mira la fecha y la palabra que usa para justificarse.' }, 'El miedo al comunismo justificó golpes.')],
], 'Chispa y pólvora, crisis y dictadura, dos bloques.');

xpLec('icf-sc-mundo-3', [
  ['Dejar de ser colonia',
    xpMira('hoja', 'Empecemos por la idea: en treinta años casi todas las **colonias** fueron países.', { paras: [['Europa, débil tras la guerra'], ['Pueblos que no esperan más'], ['India, 1947: sin violencia'], ['Argelia, 1962: con guerra']] }, [
      ['Una causa: las potencias estaban débiles.', { luz: [0], nota: { 0: 'causa' } }],
      ['Otra, más importante: la gente se organizó.', { luz: [1], nota: { 1: 'causa' } }],
      ['Un camino: desobedecer sin violencia.', { luz: [2] }],
      ['Otro camino fue la guerra.', { luz: [3] }],
      ['Los dos tuvieron costos.', { luz: [2, 3] }],
    ], 'Dos causas y dos caminos.'),
    xpHaz('hoja', 'Subraya un ejemplo de **desobediencia civil** no violenta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Poner una bomba'], ['Fabricar sal aunque esté prohibido'], ['Cobrar un impuesto']], pista: 'Incumplir una norma injusta sin dañar a nadie.' }, 'Gandhi caminó hasta el mar para hacer sal.')],
  ['Rayas y leyes',
    xpMira('hoja', 'Segunda idea: quedaron **fronteras** ajenas y **leyes** que separaban.', { paras: [['Fronteras africanas trazadas en Europa'], ['Pueblos partidos, guerras después'], ['Sudáfrica: apartheid desde 1948'], ['1994: votan todos; Mandela, presidente']] }, [
      ['Se trazaron con regla y sin preguntar.', { luz: [0] }],
      ['Muchas guerras nacieron ahí.', { luz: [1], nota: { 1: 'herencia' } }],
      ['El color decidía dónde vivir.', { luz: [2], nota: { 2: 'segregación' } }],
      ['Se acabó tras una larga lucha.', { luz: [3], nota: { 3: 'cambio' } }],
      ['Tener bandera no borra lo heredado.', { luz: [0, 1] }],
    ], 'La independencia no borra las rayas ni las leyes.'),
    xpHaz('hoja', 'Subraya lo que era el **apartheid**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Una alianza militar'], ['Un impuesto a la sal'], ['La separación por color hecha ley']], pista: 'Decidía dónde podía estar cada persona.' }, 'Era segregación legal.')],
  ['Movimientos sociales',
    xpMira('hoja', 'Tercera idea: un **movimiento social** es gente organizada para cambiar algo injusto.', { paras: [['No es un partido'], ['No es un ejército'], ['Marcha, boicot, huelga, arte, ley'], ['Casi nunca gana todo; a veces cambia lo posible']] }, [
      ['No busca llegar a gobernar.', { luz: [0] }],
      ['Ni usa las armas.', { luz: [1] }],
      ['Estas son sus herramientas.', { luz: [2], nota: { 2: 'herramientas' } }],
      ['Y así cambia leyes y costumbres.', { luz: [3] }],
      ['Derechos civiles, mujeres, estudiantes, pueblos indígenas.', {}],
    ], 'Organizarse, fuera de las instituciones, para cambiar algo.'),
    xpHaz('hoja', 'Pon al margen la herramienta.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['huelga', 'boicot', 'ley'], meta: [1, 2, 0], paras: [['Nadie compra ese producto'], ['Se presenta un proyecto al Congreso'], ['Los trabajadores paran']], pista: 'Alguna no va ahí: ¿dejar de comprar, de trabajar o ir al Congreso?' }, 'Boicot, ley y huelga.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Unos vecinos dejan de usar un bus que cobra más a los del cerro, hasta que cambian la tarifa. Subraya qué es.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Un boicot de un movimiento social'], ['Un golpe de Estado'], ['Una descolonización']], pista: 'Dejan de usar algo para exigir un cambio.' }, 'Como el boicot de los buses de 1955.')],
], 'Caminos, herencias y gente que se organiza.');
;
//#archivo js/explora-icf-sc-7-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 7 «Historia del Mundo», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const T = (x, y, s, c = '#1d2328', tam = 11, peso = 600) => `<text x="${x}" y="${y}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const bola = (x, y, r, c, s) => `<circle cx="${x}" cy="${y + 2}" r="${r}" fill="#000" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#3b2a12" stroke-width=".8"/>` + (s ? T(x, y + 4, s, '#fff', r > 20 ? 11 : 8) : '');
  // La plaza de una revolución: el parlamento, la urna, la gente y la declaración.
  const plaza = v => X.foto((v.cap ? X.edificio(270, 166, 110, 'capitolio', { bandera: false }) : '') + (v.urna ? X.urna(170, 178, 0.68, v.e || 0) : '') +
    (v.gente ? X.persona(70, 180, 0.8, '#3f6fb5') + X.persona(104, 182, 0.82, '#b5493f') : '') +
    (v.doc ? X.documento(12, 12, 128, 88, ['Libres e iguales', 'en derechos'], { titulo: 'Declaración', fecha: '1789' }) : '') +
    (v.r ? X.rot(220, 198, v.r, 'oscuro') : ''), 208, 'ciudad');
  // Mapa esquemático sobre una mesa: dos potencias, sus aliados y, al final, los dos bloques.
  const mapa = v => {
    const b = v.bloques, A = b ? 'EE. UU.' : 'Potencia 1', B = b ? 'URSS' : 'Potencia 2';
    let s = `<rect x="14" y="14" width="312" height="172" rx="8" fill="#e9e2cf" stroke="#9c7b45"/>`;
    if (v.doc && !v.a) s += X.documento(110, 40, 124, 92, ['Si atacan a uno,', 'responden todos'], { titulo: 'Tratado' });
    if (v.a) {
      if (v.al) s += [[40, 52], [42, 148], [100, 162]].map(([x, y]) => `<line x1="96" y1="100" x2="${x}" y2="${y}" stroke="#2c5d9a" stroke-width="2" stroke-dasharray="4 3"/>` + bola(x, y, 12, '#7fa6d8')).join('') +
        [[300, 46], [298, 154], [206, 38]].map(([x, y]) => `<line x1="244" y1="100" x2="${x}" y2="${y}" stroke="#9a3c2c" stroke-width="2" stroke-dasharray="4 3"/>` + bola(x, y, 12, '#d89a8f')).join('');
      s += bola(96, 100, 36, '#3f6fb5', A) + bola(244, 100, 38, '#b5493f', B);
      if (b) s += `<line x1="170" y1="56" x2="170" y2="150" stroke="#1d2328" stroke-width="3" stroke-dasharray="6 4"/>` + X.rot(170, 176, 'Guerra Fría', 'oscuro');
    }
    return X.foto(s + (v.r ? X.rot(170, 176, v.r, 'oscuro') : ''), 200, 'papel');
  };
  // Una marcha pacífica y el periódico que la cuenta.
  const marcha = v => X.foto((v.per ? X.periodico(12, 12, 124, 92, 'Marcha pacífica') : '') +
    (v.gente ? X.persona(160, 180, 0.8, '#3f6fb5') + X.persona(196, 182, 0.84, '#7a4fb5', { cartel: 'Iguales' }) + X.persona(250, 180, 0.8, '#3f9b6a') + X.persona(286, 182, 0.84, '#b5493f', { cartel: 'Votar' }) : '') +
    (v.r ? X.rot(170, 200, v.r, 'oscuro') : ''), 210, 'ciudad');

  xpAmplia('icf-sc-mundo-1', {
    conecta: 'icf-sc-historia-1',
    desde: [
      ['Desde cero: rey, ciudadanos y revolución',
        xpMira('dibujo', 'Desde el principio: tres palabras para entender las revoluciones de hace más de dos siglos.', { dib: plaza, v: { cap: 1 }, alto: 208 }, [
          ['En la lección de la independencia viste que llegaban ideas de libertad desde Europa.', { cap: 1 }],
          ['Monarquía absoluta: un rey que hace las leyes, gobierna y juzga sin rendir cuentas.', { cap: 1, r: 'manda uno solo' }],
          ['Democracia: el poder sale de los ciudadanos, que votan y eligen.', { cap: 1, r: 'mandan los ciudadanos', gente: 1, urna: 1, e: 1 }],
          ['Revolución: un cambio grande y rápido que pasa de un orden a otro.', { cap: 1, r: 'revolución', gente: 1, urna: 1, e: 1, doc: 1 }],
          ['Es como cambiar las reglas del juego, no solo el jugador.', { cap: 1, r: 'otras reglas', gente: 1, urna: 1, e: 1, doc: 1 }],
        ], 'Monarquía absoluta: uno manda solo. Democracia: mandan los ciudadanos. Revolución: cambiar las reglas.'),
        xpHaz('hoja', 'Subraya el rasgo de una **monarquía absoluta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El rey hace las leyes, gobierna y juzga sin rendir cuentas.'], ['Los ciudadanos eligen a sus gobernantes cada cuatro años.'], ['Un congreso puede frenar al gobierno.']], pista: 'En la absoluta nadie le pone límites al rey. ¿Cuál no tiene límites?' }, 'Todo el poder en una sola persona.')],
    ],
    despues: [
      ['Más difícil: revoluciones en cadena',
        xpMira('hoja', 'Un paso más: las revoluciones se **encadenaron**. Ordénalas y verás quién pudo influir en quién.', { paras: [['1776: trece colonias británicas declaran su independencia.'], ['1789: en Francia cae el orden de privilegios por nacimiento.'], ['1804: Haití se independiza, fundado por antiguos esclavizados.'], ['1810: juntas de gobierno en la América española.']] }, [
          ['Primero, unas colonias se separan de su rey: un ejemplo posible para otros.', { luz: [0], nota: { 0: 'ejemplo' } }],
          ['Luego, en Francia, se ataca el privilegio por nacimiento.', { luz: [1], nota: { 1: 'ideas' } }],
          ['Haití va más lejos: los esclavizados se liberan y fundan un país.', { luz: [2], nota: { 2: 'más lejos' } }],
          ['Esas noticias e ideas llegan a la América española en 1810.', { luz: [3], nota: { 3: 'aquí' } }],
          ['Trampa: invertir el orden. Algo no puede influir en lo que pasó antes.', {}],
        ], 'Las revoluciones se encadenaron: 1776, 1789, 1804 y 1810. Cada una solo influye en las que vienen después.'),
        xpHaz('hoja', 'Subraya lo que **no** pudo influir en la independencia de las trece colonias, en 1776.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las ideas de libertad de pensadores ingleses.'], ['La Revolución francesa de 1789.'], ['Los impuestos británicos a las colonias.']], pista: 'Mira los años: una de ellas pasó después de 1776.' }, '1789 es posterior: no pudo influir en 1776.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: una **fuente** y la pregunta por su uso correcto. Cuidado con hacerle decir de más.', { letras: ['A', 'B', 'C', 'D'], paras: [['Muestra las condiciones de trabajo que llevaron a leyes de protección a la infancia.'], ['Prueba que en toda Europa los niños trabajaban 12 horas.'], ['Muestra que la industria no le cambió la vida a nadie.'], ['Prueba que los niños preferían la fábrica a la escuela.']] }, [
          ['La fuente: un informe inglés de 1833 cuenta que niños de 9 años trabajaban 12 horas en fábricas de algodón.', {}],
          ['Esta generaliza: un informe inglés no habla por toda Europa.', { luz: [1], nota: { 1: 'generaliza' } }],
          ['Esta contradice la fuente: la fábrica cambió la vida de esos niños.', { luz: [2], nota: { 2: 'contradice' } }],
          ['Esta inventa lo que los niños pensaban: la fuente no lo dice.', { luz: [3], nota: { 3: 'inventa' } }],
          ['Esta usa la fuente para lo que sí muestra: condiciones que pedían leyes.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Usa la fuente para lo que muestra: ni más lugares, ni más gente, ni pensamientos que no dice.'),
      xpHaz('hoja', 'En la Francia revolucionaria se proclamó la igualdad, pero para votar había que pagar impuestos. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Todos los franceses votaban desde 1789.'], ['La igualdad proclamada convivía con exclusiones en la práctica.'], ['La revolución quitó todos los derechos.'], ['Solo votaban las mujeres.']], pista: 'Compara lo que se dijo con quién podía votar de verdad.' }, 'Se proclamó para todos, pero no todos votaban.')],
    cierre: 'Qué cambió y para quién, en qué orden pasó y qué lucha quedó abierta.',
  });

  xpAmplia('icf-sc-mundo-2', {
    conecta: 'icf-sc-mundo-1',
    desde: [
      ['Desde cero: potencias, alianzas y bloques',
        xpMira('dibujo', 'Desde el principio: para entender las guerras del siglo XX hacen falta tres palabras.', { dib: mapa, v: { doc: 1 }, alto: 200 }, [
          ['En la lección de las revoluciones viste cómo las ideas cruzaban fronteras.', { doc: 1 }],
          ['Una potencia es un país con mucho poder militar y económico.', { doc: 1, a: 1 }],
          ['Una alianza es un pacto: si atacan a uno, los demás lo defienden.', { doc: 1, a: 1, al: 1 }],
          ['Como un pleito de colegio: un empujón y entran los amigos de cada lado.', { doc: 1, a: 1, al: 1, r: 'un empujón, todos entran' }],
          ['Después de 1945 quedaron dos bloques: Estados Unidos y la Unión Soviética.', { doc: 1, a: 1, al: 1, r: '', bloques: 1 }],
        ], 'Potencia: país con mucho poder. Alianza: pacto de defensa. Tras 1945, dos bloques enfrentados.'),
        xpHaz('hoja', 'Subraya qué es una **alianza**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Un pacto entre países para defenderse si atacan a uno.'], ['Una guerra entre dos ciudades.'], ['Un país con mucho petróleo.']], pista: 'Piensa en el pleito del colegio: ¿por qué entran los amigos?' }, 'Un pacto de defensa mutua.')],
    ],
    despues: [
      ['Más difícil: lo que se aprendió de la guerra',
        xpMira('hoja', 'Un paso más: después de 1945, el mundo creó **reglas nuevas** para que el horror no se repitiera.', { paras: [['1945: termina la guerra y nace la ONU.'], ['1948: Declaración Universal de los Derechos Humanos.'], ['En Núremberg se juzgó a líderes nazis.'], ['La idea: hay crímenes que ofenden a toda la humanidad.']] }, [
          ['El horror de la guerra empujó a crear la ONU, para resolver conflictos hablando.', { luz: [0], nota: { 0: 'ONU' } }],
          ['En 1948 se escribieron derechos para toda persona, en cualquier país.', { luz: [1], nota: { 1: 'derechos' } }],
          ['Por primera vez se juzgó a líderes por crímenes contra la humanidad.', { luz: [2], nota: { 2: 'juicio' } }],
          ['Cumplir órdenes no sirvió de excusa para un genocidio.', { luz: [3] }],
          ['Trampa: creer que la ONU acabó con las guerras. Hubo muchas después de 1945.', {}],
        ], 'Tras la Segunda Guerra nacieron la ONU, los derechos humanos universales y los juicios por crímenes graves.'),
        xpHaz('hoja', 'Subraya lo que **cambió** con la Declaración de 1948.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Se acabaron todas las guerras del mundo.'], ['Cada país quedó libre de tratar a su gente como quisiera.'], ['Se reconocieron derechos para toda persona, sin importar su país.']], pista: 'Una opción exagera y otra dice lo contrario. Busca la que habla de «toda persona».' }, 'Derechos para toda persona, en cualquier lugar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: un **hecho de la Guerra Fría** y la pregunta «¿por qué fue tan grave?».', { letras: ['A', 'B', 'C', 'D'], paras: [['Porque podía desatar una guerra nuclear directa entre las dos potencias.'], ['Porque Cuba quería invadir Estados Unidos.'], ['Porque los misiles eran de la Segunda Guerra.'], ['Porque la ONU había prohibido las islas.']] }, [
          ['El hecho: en 1962 la Unión Soviética puso misiles en Cuba, muy cerca de Estados Unidos.', {}],
          ['Esta exagera: el peligro no era una invasión cubana.', { luz: [1], nota: { 1: 'exagera' } }],
          ['Esta mezcla épocas: la Segunda Guerra había terminado en 1945.', { luz: [2], nota: { 2: 'anacronismo' } }],
          ['Esta no tiene ningún sentido histórico.', { luz: [3], nota: { 3: 'absurda' } }],
          ['Misiles cerca del rival: las dos potencias quedaron a un paso de chocar de frente.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Ubica el hecho en su época y pregunta qué ponía en riesgo.'),
      xpHaz('hoja', 'Un cartel alemán de 1930 culpa a un grupo religioso de la crisis económica. Subraya lo que **muestra** esa fuente.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Que ese grupo causó la crisis de 1929.'], ['Que en Alemania no hubo crisis.'], ['Que la propaganda solo informaba.'], ['Cómo la propaganda buscaba un culpable, preparando la persecución.']], pista: 'El cartel tiene interés en culpar. ¿Prueba lo que acusa o muestra a quien lo hizo?' }, 'Una fuente con interés muestra a quien la hizo, no prueba lo que acusa.')],
    cierre: 'Chispa y pólvora, crisis y dictaduras, reglas nuevas después de 1945 y dos bloques enfrentados.',
  });

  xpAmplia('icf-sc-mundo-3', {
    conecta: 'icf-sc-mundo-2',
    desde: [
      ['Desde cero: colonia y movimiento social',
        xpMira('dibujo', 'Desde el principio: dos ideas para la segunda mitad del siglo XX, cuando muchos pueblos pidieron su lugar.', { dib: marcha, v: { per: 1 }, alto: 210 }, [
          ['En la lección de la Guerra Fría viste un mundo partido en dos bloques.', { per: 1 }],
          ['Colonia: territorio gobernado por otro país, que se lleva sus riquezas.', { per: 1, r: 'colonia' }],
          ['Descolonizar es dejar de ser colonia y volverse un país independiente.', { per: 1, r: 'descolonizar' }],
          ['Un movimiento social es gente organizada para cambiar algo que ve injusto.', { per: 1, r: 'movimiento social', gente: 1 }],
          ['Como un salón que se pone de acuerdo para pedir algo juntos, no cada uno solo.', { per: 1, r: 'juntos', gente: 1 }],
        ], 'Colonia: gobernada por otro país. Descolonizar: independizarse. Movimiento social: gente organizada contra algo injusto.'),
        xpHaz('hoja', 'Subraya un **movimiento social**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Mujeres que se organizan durante años para conseguir el voto.'], ['Una persona que se queja sola en su casa.'], ['Un partido de fútbol del domingo.']], pista: 'Busca gente organizada, por tiempo largo, para cambiar algo injusto.' }, 'Organizadas y por años: movimiento social.')],
    ],
    despues: [
      ['Más difícil: la ley llega antes que la práctica',
        xpMira('hoja', 'Un paso más: los logros de un movimiento llegan **por partes**. Mira el caso de Colombia.', { paras: [['1954: en Colombia se reconoce el voto de las mujeres.'], ['1957: votan por primera vez, en un plebiscito.'], ['1991: la Constitución reconoce la diversidad étnica y cultural.'], ['Aun así, la igualdad real sigue siendo una tarea.']] }, [
          ['Un movimiento puede tardar décadas: el voto femenino llegó aquí en 1954.', { luz: [0], nota: { 0: 'ley' } }],
          ['Y se usó por primera vez tres años después.', { luz: [1], nota: { 1: 'práctica' } }],
          ['En 1991 se reconoció que Colombia es un país diverso.', { luz: [2], nota: { 2: 'Constitución' } }],
          ['Pero una ley escrita no cambia de un día para otro la vida diaria.', { luz: [3], nota: { 3: 'tarea' } }],
          ['Trampa: creer que el logro legal acabó el problema. Ley y práctica son distintas.', {}],
        ], 'Los logros de un movimiento llegan por partes: primero la ley, después la práctica.'),
        xpHaz('hoja', 'Una ley prohíbe pagarles menos a las mujeres por el mismo trabajo. Subraya lo que **no** se puede concluir solo con eso.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Que ya no existe ninguna diferencia de salario.'], ['Que pagar menos por eso es ilegal.'], ['Que existe una norma sobre esos salarios.']], pista: 'Una ley dice lo que debe pasar. ¿Dice lo que ya pasa?' }, 'La ley no prueba que la práctica cambió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: un **caso histórico** y la pregunta «¿qué afirmación es correcta?». Busca la que no generaliza.', { letras: ['A', 'B', 'C', 'D'], paras: [['La descolonización tuvo caminos distintos: unos negociados y otros por guerra.'], ['Todas las colonias se independizaron sin violencia.'], ['Argelia era una colonia británica.'], ['Después de la independencia no quedó ningún problema.']] }, [
          ['El caso: Argelia se independizó de Francia en 1962, tras una guerra de ocho años.', {}],
          ['Esta generaliza con «todas»: el caso mismo la desmiente.', { luz: [1], nota: { 1: 'generaliza' } }],
          ['Esta cambia el dato: la metrópoli era Francia.', { luz: [2], nota: { 2: 'dato falso' } }],
          ['Esta es absoluta: fronteras y desigualdades siguieron.', { luz: [3], nota: { 3: 'absoluto' } }],
          ['Hubo independencias pactadas y otras por guerra: esta lo dice sin exagerar.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Descarta lo que generaliza, cambia datos o dice «ningún»; queda la afirmación prudente.'),
      xpHaz('hoja', 'Unos estudiantes se sientan en silencio en una cafetería que no atiende a personas negras, aunque los saquen. Subraya la **herramienta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Una huelga, porque dejan de trabajar.'], ['Una sentada: desobediencia civil no violenta.'], ['Una guerra de guerrillas.'], ['Un referendo.']], pista: 'No trabajan allí ni votan nada: ocupan un lugar en paz para mostrar una injusticia.' }, 'Ocupar en paz un lugar injusto: una sentada.')],
    cierre: 'Caminos distintos para dejar de ser colonia, gente que se organiza y leyes que llegan antes que la práctica.',
  });
}
;
//#archivo js/explora-icf-sc-8.js
// Preicfes · Sociales y Ciudadanas, mundo 8 «Territorio y Ambiente» (Explora, escena «hoja»).
xpLec('icf-sc-geografia-1', [
  ['Regiones y altura',
    xpMira('hoja', 'Empecemos por la idea: seis regiones y un clima que depende de la **altura**.', { letras: ['1', '2', '3', '4'], paras: [['Andina: montañas y mucha gente'], ['Caribe y Pacífica: costas; una seca, otra lluviosa'], ['Orinoquía y Amazonía: enormes y poco pobladas'], ['Insular: islas']] }, [
      ['En la Andina vive la mayoría.', { luz: [0] }],
      ['Dos costas muy distintas.', { luz: [1], nota: { 1: 'seca y lluviosa' } }],
      ['Más de la mitad del país, con poca gente.', { luz: [2], nota: { 2: 'baja densidad' } }],
      ['Y las islas, rodeadas de mar.', { luz: [3] }],
      ['Cada mil metros que se suben, unos seis grados menos.', {}, '$1\\,000 \\text{ m} \\to 6\\,^\\circ\\text{C menos}$'],
    ], 'Seis regiones; al subir mil metros, unos seis grados menos.'),
    xpHaz('hoja', 'Al nivel del mar hay 28 °C. Subraya la temperatura aproximada a 3 000 m.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['28 °C'], ['10 °C'], ['22 °C']], pista: 'Baja unos seis grados por cada mil metros.' }, '$28 - 18 = 10$.')],
  ['Mapas que escogen',
    xpMira('hoja', 'Segunda idea: un mapa **escoge** qué mostrar y a qué **escala**.', { paras: [['Político: límites'], ['Físico: relieve y ríos'], ['Temático: un asunto'], ['1 : 1 000 000 → 1 cm son 10 km'], ['1 : 10 000 → 1 cm son 100 m']] }, [
      ['Este mapa muestra las fronteras.', { luz: [0] }],
      ['Este, montañas y agua.', { luz: [1] }],
      ['Este, una sola cosa: lluvias, empleo…', { luz: [2] }],
      ['Con esta escala cabe un país.', { luz: [3], nota: { 3: 'poco detalle' } }],
      ['Con esta, un barrio y sus calles.', { luz: [4], nota: { 4: 'mucho detalle' } }],
    ], 'Qué muestra, qué deja fuera y cuánto redujo.'),
    xpHaz('hoja', 'En un mapa 1 : 50 000, dos pueblos están a 4 cm. Subraya la distancia real.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['50 km'], ['20 km'], ['2 km']], pista: 'Cada centímetro son 50 000 cm: 500 metros.' }, '$4 \\cdot 500 = 2\\,000$ m.')],
  ['La población se mueve',
    xpMira('hoja', 'Tercera idea: la población se **concentra**, se **mueve** y **envejece**.', { paras: [['Densidad: habitantes por km²'], ['Del campo a la ciudad'], ['Por decisión o a la fuerza'], ['Pirámide: base que se encoge, punta que crece']] }, [
      ['No importa solo cuántos: también en cuánto espacio.', { luz: [0] }],
      ['Hoy, tres de cada cuatro viven en ciudades.', { luz: [1], nota: { 1: 'migración' } }],
      ['Unos eligieron; otros huyeron.', { luz: [2] }],
      ['Nacen menos y se vive más.', { luz: [3], nota: { 3: 'envejece' } }],
      ['El dibujo anuncia qué hará falta.', { luz: [3] }],
    ], 'Densidad, migración y pirámide.'),
    xpHaz('hoja', 'A: 10 000 personas en 50 km². B: 12 000 en 120 km². Subraya el de **mayor densidad**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A'], ['B'], ['Igual']], pista: 'Divide personas entre kilómetros cuadrados.' }, 'A: 200 por km²; B: 100.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'La pirámide de un municipio tiene la base muy ancha. Subraya lo que más va a necesitar pronto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hogares para ancianos'], ['Cupos en jardines y primaria'], ['Menos maestros']], pista: '¿Qué edades están en la base?' }, 'En la base están los niños.')],
], 'Altura, mapas y gente que se mueve.');

xpLec('icf-sc-geografia-2', [
  ['Renovable no es infinito',
    xpMira('hoja', 'Empecemos por la idea: **renovable** se recupera, si se usa con medida.', { paras: [['Agua, bosque, viento'], ['Petróleo, carbón'], ['Bosque talado más rápido de lo que crece']] }, [
      ['Estos se recuperan con el tiempo.', { luz: [0], nota: { 0: 'renovables' } }],
      ['Estos tardan millones de años.', { luz: [1], nota: { 1: 'no renovables' } }],
      ['Pero este se acaba igual.', { luz: [2], tacha: [2] }],
      ['Importa la velocidad a la que se usa.', { luz: [2] }],
      ['Cuidar es no gastar más de lo que vuelve.', {}],
    ], 'Se recupera si se usa despacio.'),
    xpHaz('hoja', 'Un río recibe 100 litros por segundo y se sacan 130. Subraya lo que pasará.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Nada: el agua es renovable.'], ['El río irá bajando.'], ['El río crecerá.']], pista: 'Compara lo que entra con lo que sale.' }, 'Sale más de lo que entra.')],
  ['Tres patas',
    xpMira('hoja', 'Segunda idea: lo **sostenible** tiene tres patas: economía, sociedad y ambiente.', { paras: [['Da empleo'], ['No expulsa a nadie'], ['Cuida el agua'], ['Da empleo y envenena el río'], ['Cuida el río y expulsa a su gente']] }, [
      ['Esta es la pata económica.', { luz: [0], nota: { 0: 'económica' } }],
      ['Esta es la pata social.', { luz: [1], nota: { 1: 'social' } }],
      ['Y esta es la pata ambiental.', { luz: [2], nota: { 2: 'ambiental' } }],
      ['Aquí falta una: cojea.', { luz: [3], tacha: [3] }],
      ['Aquí falta otra: también cojea.', { luz: [4], tacha: [3, 4] }],
    ], 'Si falla una, no es sostenible.'),
    xpHaz('hoja', 'Subraya el proyecto **más sostenible**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Hotel que seca la laguna y da empleo'], ['Parque cerrado, sin los que vivían allí'], ['Ecoturismo manejado por la comunidad, con límite de visitas']], pista: 'Revisa las tres patas en cada uno.' }, 'Da ingreso, incluye a la gente y cuida el lugar.')],
  ['Quién está en la mesa',
    xpMira('hoja', 'Tercera idea: toda decisión sobre el territorio **reparte** ganancias y pérdidas.', { paras: [['Empresa: gana'], ['Ciudad: gana agua'], ['Campesino: pierde su siembra'], ['Consulta, audiencias, ordenamiento']] }, [
      ['Primero: alguien gana dinero.', { luz: [0] }],
      ['Alguien gana un servicio.', { luz: [1] }],
      ['Alguien pierde su sustento.', { luz: [2], nota: { 2: '¿está en la mesa?' } }],
      ['Estas reglas buscan que se le oiga.', { luz: [3], nota: { 3: 'que se oiga' } }],
      ['Un mapa sin casas es peligroso.', { luz: [2] }],
    ], 'Pregunta quién gana, quién pierde y quién decide.'),
    xpHaz('hoja', 'Se hará una represa y el plano no muestra viviendas. Subraya la mejor pregunta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['¿Quién vive allí y qué dice?'], ['¿De qué color será?'], ['¿Quién dibujó el plano más bonito?']], pista: 'Piensa qué deja por fuera el plano.' }, 'Hay que oír a quienes viven en el lugar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'En un país poco industrial, la mayor emisión de gases viene de talar bosques. Subraya la medida que más ayudaría.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cerrar todas las fábricas'], ['Frenar la deforestación con alternativas para quienes viven de ella'], ['Pintar los techos de verde']], pista: 'Ataca la mayor fuente sin olvidar a la gente.' }, 'Va a la fuente principal y cuida la pata social.')],
], 'Usar con medida, tres patas y oír a todos.');
;
//#archivo js/explora-icf-sc-8-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 8 «Territorio y Ambiente», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Una montaña en el campo con termómetros a dos alturas.
  const montana = v => X.foto((v.m ? `<path d="M6 176 L118 62 L170 40 L222 64 L334 176 Z" fill="#7d8f62" stroke="#5d6e46"/><path d="M8 176 L118 62 L170 40 L170 176 Z" fill="#000" opacity=".08"/>` +
      `<path d="M150 50 L170 40 L192 52 L182 58 L170 52 L160 58Z" fill="#f4f6f7"/>` : '') +
    (v.t1 ? X.termometro(44, 172, 60, 0.85, '30 °C') : '') + (v.t2 ? X.termometro(250, 118, 50, 0.4, '18 °C') + X.rot(250, 136, '2 000 m') : '') +
    (v.r ? X.rot(170, 24, v.r, 'oscuro') : ''), 210, 'campo');
  // Un bosque junto al río: los árboles que quedan (v.arb de 0 a 5) y los tocones de los talados.
  const bosque = v => {
    const xs = [40, 92, 144, 196, 248], k = Math.round(v.arb ?? 5);
    return X.foto((v.sol ? X.sol(300, 36, 18) : '') + (v.rio ? X.rio(190, 14) : '') +
      xs.map((x, i) => (i < k ? X.arbol(x, 170, 0.8) : (v.tocones ? `<rect x="${x - 6}" y="160" width="12" height="10" rx="2" fill="#8a5a33" stroke="#5b3a1f"/><ellipse cx="${x}" cy="160" rx="6" ry="2.5" fill="#c99a64"/>` : ''))).join('') +
      (v.r ? X.rot(170, 24, v.r, 'oscuro') : ''), 210, 'campo');
  };

  xpAmplia('icf-sc-geografia-1', {
    conecta: 'icf-sc-constitucion-1',
    desde: [
      ['Desde cero: región, clima y altura',
        xpMira('dibujo', 'Desde el principio: una **región** es una zona con rasgos en común. En Colombia, el clima depende mucho de la **altura**.', { dib: montana, v: { m: 1 }, alto: 210 }, [
          ['En Constitución y Estado viste que todo Estado tiene un territorio. Ahora lo recorremos.', { m: 1 }],
          ['Una región es una zona que comparte rasgos: relieve, clima, gente o economía.', { m: 1, r: 'región' }],
          ['Hay seis regiones naturales: Andina, Caribe, Pacífica, Orinoquía, Amazonía e Insular.', { m: 1, r: 'seis regiones' }],
          ['Cerca del ecuador no hay estaciones fuertes: el clima cambia sobre todo con la altura.', { m: 1, r: 'altura', t1: 1 }],
          ['Subir la montaña es como abrir la nevera: cada piso, más frío.', { m: 1, r: 'más alto, más frío', t1: 1, t2: 1 }],
        ], 'Región: zona con rasgos comunes. En Colombia, a más altura, menos temperatura.'),
        xpHaz('hoja', 'Subraya lo que más explica que haga frío en un pueblo de montaña colombiano.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que en ese pueblo es invierno en diciembre.'], ['Que está a mucha altura sobre el nivel del mar.'], ['Que tiene muchos habitantes.']], pista: 'En el trópico no hay estaciones fuertes. ¿Qué cambia al subir la montaña?' }, 'La altura enfría el clima.')],
    ],
    despues: [
      ['Más difícil: escala y densidad juntas',
        xpMira('hoja', 'Un paso más: a veces hay que usar **la escala y la densidad** en el mismo problema.', { paras: [['En un mapa a escala 1 : 100 000, un municipio mide 3 cm por 2 cm.'], ['1 cm del mapa son 100 000 cm reales: 1 km.'], ['El municipio mide 3 km por 2 km: 6 km².'], ['Si viven 18 000 personas, hay 3 000 por km².']] }, [
          ['Primero, la escala: cuánto vale cada centímetro del mapa.', { luz: [0], nota: { 0: 'escala' } }],
          ['100 000 cm son 1 000 m: un kilómetro por cada centímetro.', { luz: [1], nota: { 1: '1 cm = 1 km' } }],
          ['La escala se aplica a cada lado, y después se multiplica: 3 por 2.', { luz: [2], nota: { 2: '6 km²' } }],
          ['La densidad es gente dividida por área: 18 000 entre 6.', { luz: [3], nota: { 3: '3 000 por km²' } }],
          ['Trampa: dividir por el área del mapa sin convertir. Primero se pasa cada lado a kilómetros.', {}],
        ], 'Convierte cada lado con la escala, multiplica para el área y divide la gente por el área.'),
        xpHaz('hoja', 'Mapa a escala 1 : 50 000. Una vereda mide 6 cm por 2 cm y viven 900 personas. Subraya su **densidad**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['75 personas por km².'], ['300 personas por km².'], ['18 personas por km².']], pista: 'Cada centímetro vale medio kilómetro. Convierte los dos lados antes de multiplicar.' }, '3 km por 1 km son 3 km²; 900 entre 3 da 300.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: un **cambio en la población** y la pregunta «¿qué es más probable?».', { letras: ['A', 'B', 'C', 'D'], paras: [['Aumenta la demanda de colegios y de vivienda.'], ['La población envejece rápidamente.'], ['Baja la densidad del municipio.'], ['Cambia el clima del municipio.']] }, [
          ['El caso: a un municipio llegan muchas familias jóvenes desde el campo.', {}],
          ['Esta invierte el efecto: llegan jóvenes, la población se rejuvenece.', { luz: [1], nota: { 1: 'invertida' } }],
          ['Esta también invierte: más gente en la misma área sube la densidad.', { luz: [2], nota: { 2: 'invertida' } }],
          ['Esta se sale del tema: la gente no cambia la altura ni el clima.', { luz: [3], nota: { 3: 'fuera' } }],
          ['Familias jóvenes traen niños y necesitan casa: colegios y vivienda.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Pregunta quién llega o se va y qué necesita: de ahí sale el efecto probable.'),
      xpHaz('hoja', 'Barranquilla está casi al nivel del mar y Tunja, a unos 2 800 m. Subraya lo que mejor explica su diferencia de temperatura.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La distancia de cada una a Bogotá.'], ['El número de habitantes.'], ['La altura: al subir, baja la temperatura.'], ['Que Tunja queda al sur del ecuador.']], pista: 'Una opción tiene un dato falso de ubicación. Busca el rasgo del relieve.' }, 'Tunja está mucho más alta: es más fría.')],
    cierre: 'Regiones con rasgos comunes, clima que baja con la altura, mapas con escala y gente que se concentra y se mueve.',
  });

  xpAmplia('icf-sc-geografia-2', {
    conecta: 'icf-sc-geografia-1',
    desde: [
      ['Desde cero: recursos que se reponen y que se acaban',
        xpMira('dibujo', 'Desde el principio: un **recurso natural** es algo de la naturaleza que la gente usa para vivir o producir.', { dib: bosque, v: { arb: 5 }, alto: 210 }, [
          ['En la lección de regiones viste que cada zona tiene su relieve y su clima.', { arb: 5 }],
          ['Un recurso natural es lo que usamos de la naturaleza: agua, suelo, bosque, petróleo.', { arb: 5, rio: 1 }],
          ['Renovable: se repone con el tiempo, como un bosque. No renovable: se acaba, como el petróleo.', { arb: 5, rio: 1, sol: 1 }],
          ['Pero si se tala más rápido de lo que crece, el bosque también se acaba.', { arb: 2, rio: 1, sol: 1, tocones: 1 }],
          ['Es como una alcancía: si sacas más de lo que metes, se vacía.', { arb: 2, rio: 1, sol: 1, tocones: 1, r: 'sacar menos de lo que entra' }],
        ], 'Recurso: lo que usamos de la naturaleza. Renovable se repone si se usa con medida; no renovable se acaba.'),
        xpHaz('hoja', 'Subraya el recurso **no renovable**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El carbón de una mina.'], ['La madera de un bosque sembrado.'], ['El agua de la lluvia.']], pista: 'Busca el que tardó millones de años en formarse y no vuelve a crecer.' }, 'El carbón no se repone a escala humana.')],
    ],
    despues: [
      ['Más difícil: gana uno aquí, paga otro allá',
        xpMira('hoja', 'Un paso más: en un territorio, quien gana y quien paga **no viven en el mismo lugar**.', { paras: [['En la parte alta de una cuenca se tala el bosque para potreros.'], ['El ganadero tiene más pasto.'], ['Abajo, la quebrada se seca en verano y se desborda en invierno.'], ['Quien gana y quien paga no viven en el mismo sitio.']] }, [
          ['Arriba se cambia bosque por potrero.', { luz: [0], nota: { 0: 'arriba' } }],
          ['El beneficio se queda con quien taló.', { luz: [1], nota: { 1: 'gana' } }],
          ['El costo baja con el agua: sequías y crecientes.', { luz: [2], nota: { 2: 'paga' } }],
          ['Por eso se mira la cuenca entera, no solo un predio.', { luz: [3] }],
          ['Trampa: juzgar un proyecto solo donde se hace. Sus efectos viajan.', {}],
        ], 'El beneficio y el costo pueden quedar en lugares distintos: mira la cuenca entera.'),
        xpHaz('hoja', 'Un pueblo pide cuidar un páramo que queda lejos. Subraya la **mejor razón**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El páramo guarda y regula el agua que llega al pueblo.'], ['El páramo se ve bonito en las fotos.'], ['El páramo queda cerca de la capital.']], pista: 'Piensa en la cuenca: ¿qué baja del páramo hasta el pueblo?' }, 'El agua del pueblo nace allá arriba.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿qué pregunta ayuda más a evaluar si un proyecto es sostenible?** Busca las tres patas.', { letras: ['A', 'B', 'C', 'D'], paras: [['¿Cuánto dinero dejará el primer año?'], ['¿Dará empleo a la gente del lugar sin destruir los humedales que regulan el agua?'], ['¿Le gusta el proyecto al gobernador?'], ['¿Hay proyectos así en otros países?']] }, [
          ['El caso: sembrar palma en una zona de humedales para dar empleo.', {}],
          ['Esta mira una sola pata, la económica, y a corto plazo.', { luz: [0], nota: { 0: 'una pata' } }],
          ['Esta acepta por autoridad: el gusto de alguien no mide nada.', { luz: [2], nota: { 2: 'autoridad' } }],
          ['Esta no dice nada sobre este lugar.', { luz: [3], nota: { 3: 'no pesa' } }],
          ['Esta junta gente, economía y ambiente: las tres patas.', { luz: [1], nota: { 1: 'sirve' } }],
        ], 'Sostenible: economía, sociedad y ambiente a la vez, en ese lugar y con el tiempo.'),
      xpHaz('hoja', 'Una ciudad crece hacia una zona que se inunda. Subraya la medida que atiende **al ambiente y a la gente**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Construir allí sin estudios, porque hay demanda.'], ['Prohibir toda construcción en la ciudad.'], ['Dejar la zona inundable como parque y ofrecer vivienda segura en otro lugar.'], ['Rellenar el humedal con escombros.']], pista: 'Descarta lo que ignora el agua y lo que deja a la gente sin casa.' }, 'Cuida el humedal y da vivienda segura.')],
    cierre: 'Usar con medida, mirar las tres patas y recordar que el costo puede caerle a otro, río abajo.',
  });
}
;
//#archivo js/explora-icf-sc-9.js
// Preicfes · Sociales y Ciudadanas, mundo 9 «Economía y Globalización» (Explora, escenas «dibujo» y «hoja»).
{
  // Oferta y demanda: o y d corren las curvas; e enciende el equilibrio.
  const curvas = (v, K) => { const x0 = 70, x1 = 270, X = (x0 + x1) / 2 + (v.o + v.d) / 2, Y = 96 + (v.o - v.d) / 2; return K.l(60, 20, 60, 176, 'lm') + K.l(60, 176, 290, 176, 'lm') + K.t(54, 18, 'precio', 's tm', 'start') + K.t(290, 190, 'cantidad', 's tm', 'end') + K.l(110 + v.o, 156, 230 + v.o, 36, 'la gr') + K.t(234 + v.o, 34, 'oferta', 's ta', 'start') + K.l(110 + v.d, 36, 230 + v.d, 156, 'lg gr') + K.t(234 + v.d, 166, 'demanda', 's tg', 'start') + K.f(v.e, K.l(60, Y, X, Y, 'lm') + K.c(X, Y, 6, 'fF')); };

  xpLec('icf-sc-economia-1', [
    ['Oferta y demanda',
      xpMira('dibujo', 'Empecemos por la idea: el precio sale del cruce entre **oferta** y **demanda**.', { dib: curvas, v: { o: 0, d: 0, e: 0 }, alto: 198 }, [
        ['Si sube el precio, se quiere comprar menos.', {}],
        ['Y se quiere vender más.', {}],
        ['Donde coinciden está el equilibrio.', { e: 1 }],
        ['Si se daña la cosecha, la oferta baja: sube el precio.', { o: -36 }],
        ['Si todos lo buscan, sube la demanda: también sube.', { o: 0, d: 36 }],
      ], 'Menos oferta o más demanda: sube el precio.'),
      xpHaz('hoja', 'Hubo tanta piña que se dañaba en los camiones. Subraya qué pasó con su precio.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Subió'], ['Bajó'], ['Quedó igual']], pista: '¿Aumentó lo que se ofrece o lo que se quiere?' }, 'Más oferta con la misma demanda: baja.')],
    ['Quién manda',
      xpMira('hoja', 'Segunda idea: importa **cuántos venden** y si **se ponen de acuerdo**.', { paras: [['Muchos puestos de jugo'], ['Una sola empresa de luz'], ['Cuatro fábricas pactan el precio'], ['El Estado vigila']] }, [
        ['Con muchos, ninguno manda.', { luz: [0], nota: { 0: 'competencia' } }],
        ['Con uno solo, no hay a dónde ir.', { luz: [1], nota: { 1: 'monopolio' } }],
        ['Este pacto secreto es ilegal.', { luz: [2], nota: { 2: 'cartel' } }],
        ['Por eso hay reglas y multas.', { luz: [3] }],
        ['También hay daños que pagan otros: externalidades.', {}],
      ], 'Competencia, monopolio y cartel.'),
      xpHaz('hoja', 'Pon al margen qué es cada caso.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['cartel', 'externalidad', 'monopolio'], meta: [2, 0, 1], paras: [['Un solo tren lleva a la isla.'], ['Dos cines acuerdan subir la boleta.'], ['El ruido de un bar no deja dormir al barrio.']], pista: 'Alguna no va ahí: ¿un vendedor, un pacto o un daño?' }, 'Uno solo, un pacto y un daño a terceros.')],
    ['Impuestos',
      xpMira('hoja', 'Tercera idea: pregunta **cuándo se paga** y **a quién le pesa más**.', { paras: [['Renta: según lo que se gana'], ['IVA: al comprar'], ['Cobra más proporción a quien más tiene'], ['Pesa más sobre quien menos tiene']] }, [
        ['Este depende de la persona.', { luz: [0], nota: { 0: 'directo' } }],
        ['Este lo paga cualquiera que compre.', { luz: [1], nota: { 1: 'indirecto' } }],
        ['Así, el que más tiene pone más.', { luz: [2], nota: { 2: 'progresivo' } }],
        ['Así, al que menos tiene le duele más.', { luz: [3], nota: { 3: 'regresivo' } }],
        ['Igual en pesos no es igual en peso.', {}],
      ], 'Directo o indirecto; progresivo o regresivo.'),
      xpHaz('hoja', 'Subraya el cobro **más progresivo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['50 mil por persona'], ['5 % a todos'], ['2 % al que gana poco y 20 % al que gana mucho']], pista: 'Busca el que cobra mayor proporción al que más gana.' }, 'La proporción aumenta con el ingreso.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se fija la libra de queso en la mitad de lo que cuesta producirla. Subraya lo más probable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Escasez y venta a escondidas'], ['Más queso en las tiendas'], ['Mejor queso']], pista: '¿Qué harán los que venden?' }, 'Los vendedores ofrecen menos a ese precio.')],
  ], 'El cruce, cuántos venden y a quién le pesa.');

  xpLec('icf-sc-economia-2', [
    ['Inflación',
      xpMira('hoja', 'Empecemos por la idea: hay **inflación** cuando sube **casi todo**.', { letras: ['1', '2', '3', '4'], paras: [['Canasta de ayer: 200 mil'], ['Canasta de hoy: 216 mil'], ['Sueldo: sigue en un millón'], ['Alcanza para menos']] }, [
        ['La misma canasta, un año después.', { luz: [0, 1] }],
        ['Subió ocho de cada cien.', { luz: [1], nota: { 1: '+8 %' } }, '$16 \\div 200 = 0.08$'],
        ['El recibo dice lo mismo.', { luz: [2], nota: { 2: 'nominal' } }],
        ['Pero ahora compra menos cosas.', { luz: [3], nota: { 3: 'real' } }],
        ['Para quedar igual, debía subir 8 %.', {}],
      ], 'Nominal es en pesos; real, en compras.'),
      xpHaz('hoja', 'El sueldo subió 6 % y los precios 9 %. Subraya lo que pasó con el salario **real**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Subió'], ['Bajó'], ['Quedó igual']], pista: '¿Qué subió más rápido?' }, 'Los precios corrieron más que el sueldo.')],
    ['Quién es desempleado',
      xpMira('hoja', 'Segunda idea: cuenta como **desempleado** quien **busca y no encuentra**.', { paras: [['Busca y no encuentra'], ['Trabaja sin contrato'], ['No trabaja ni busca'], ['Tasa = desempleados ÷ fuerza laboral']] }, [
        ['Este sí cuenta: es desempleado.', { luz: [0], nota: { 0: 'desempleado' } }],
        ['Este trabaja, pero es informal.', { luz: [1], nota: { 1: 'ocupado' } }],
        ['Este no entra en la cuenta.', { luz: [2], tacha: [2] }],
        ['La fuerza laboral son los dos primeros.', { luz: [0, 1, 3] }],
        ['Si muchos dejan de buscar, la tasa baja sin empleos.', {}],
      ], 'Buscar y no encontrar.'),
      xpHaz('hoja', 'En un pueblo, 90 trabajan, 10 buscan y 50 no buscan. Subraya la tasa de desempleo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['40 %'], ['10 %'], ['60 %']], pista: 'Los que no buscan no entran.' }, '$10 \\div 100 = 10$ %.')],
    ['Pobreza y reparto',
      xpMira('hoja', 'Tercera idea: **cuánto falta** y **cómo se reparte** son preguntas distintas.', { paras: [['¿Alcanza la canasta?'], ['¿Hay agua, escuela y salud?'], ['¿Cómo se reparte?'], ['Promedio: 10. Uno tiene 91 y nueve tienen 1']] }, [
        ['Esta mira solo el ingreso.', { luz: [0], nota: { 0: 'pobreza monetaria' } }],
        ['Mira las condiciones de vida.', { luz: [1], nota: { 1: 'multidimensional' } }],
        ['Y esta mira las diferencias.', { luz: [2], nota: { 2: 'desigualdad' } }],
        ['El promedio esconde el reparto.', { luz: [3] }, '$(91 + 9) \\div 10 = 10$'],
        ['El Gini va de 0, todos igual, a 1.', { luz: [2] }],
      ], 'Lo que falta y cómo se reparte.'),
      xpHaz('hoja', 'El Gini de A es 0.28 y el de B, 0.55. Subraya el país más **desigual**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['A'], ['B'], ['No se puede saber']], pista: 'Más cerca de 1, más desigual.' }, '0.55 está más lejos del reparto igual.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'El banco central baja la tasa de interés. Subraya el efecto más probable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Se gasta menos'], ['Los préstamos son más caros'], ['Se gasta más y los precios pueden subir']], pista: 'Piensa en los préstamos.' }, 'Créditos baratos: más gasto y más presión en los precios.')],
  ], 'Lo que alcanza, quién busca y cómo se reparte.');

  xpLec('icf-sc-economia-3', [
    ['Una red',
      xpMira('hoja', 'Empecemos por la idea: un objeto puede ser hecho por **muchos países**.', { paras: [['Metal de Chile'], ['Pantalla de Corea'], ['Programas de Irlanda'], ['Armado en México'], ['Vendido en Pasto']] }, [
        ['Un celular empieza en una mina.', { luz: [0] }],
        ['La pantalla llega de otro continente.', { luz: [1] }],
        ['Los programas viajan por internet.', { luz: [2] }],
        ['Lo arman en otro lugar.', { luz: [3] }],
        ['Y lo compra alguien en Nariño.', { luz: [4] }],
      ], 'Comercio, dinero, información y personas.'),
      xpHaz('hoja', 'Subraya lo que **más** aceleró esa red.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Transporte e internet más baratos'], ['Que nació el comercio'], ['Que hay menos países']], pista: 'El comercio es muy antiguo.' }, 'La velocidad es lo nuevo.')],
    ['Abrir la puerta',
      xpMira('hoja', 'Segunda idea: al bajar los **aranceles**, unos ganan y otros arriesgan.', { paras: [['Arancel: se cobra al entrar'], ['Vende afuera'], ['Compra más barato'], ['Compite con gigantes']] }, [
        ['Sin él, lo de afuera entra más barato.', { luz: [0] }],
        ['El exportador encuentra clientes.', { luz: [1], nota: { 1: 'gana' } }],
        ['El comprador ahorra un poco.', { luz: [2], nota: { 2: 'gana' } }],
        ['El pequeño productor puede quebrar.', { luz: [3], nota: { 3: 'arriesga' } }],
        ['La pregunta es quién lo prepara y lo apoya.', {}],
      ], 'La puerta se abre en los dos sentidos.'),
      xpHaz('hoja', 'Entran zapatos muy baratos sin arancel. Pon al margen quién gana y quién arriesga.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['arriesga', 'gana'], meta: [1, 0], paras: [['Quien compra zapatos'], ['El taller que los hace en el barrio']], pista: 'Alguna no va ahí: ¿le baja el precio o le llega competencia?' }, 'El comprador ahorra; el taller compite.')],
    ['También viajan',
      xpMira('hoja', 'Tercera idea: viajan **costumbres**, **reglas** y **problemas**.', { paras: [['Música y comidas'], ['Empresas en muchos países'], ['Crisis y virus'], ['ONU, FMI, OMC']] }, [
        ['Se mezclan: a eso le dicen glocal.', { luz: [0] }],
        ['Buscan mercado y costos bajos.', { luz: [1] }],
        ['Lo de allá golpea acá.', { luz: [2] }],
        ['Estos intentan coordinar respuestas.', { luz: [3] }],
        ['Y no todos los países pesan igual allí.', { luz: [3] }],
      ], 'Lo bueno y lo malo cruzan fronteras.'),
      xpHaz('hoja', 'Subraya el ejemplo de lo **glocal**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un carro importado'], ['Rap en lengua nasa'], ['Un arancel']], pista: 'Busca algo mundial mezclado con algo local.' }, 'Un género mundial en una lengua local.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un país baja sus reglas ambientales para atraer fábricas. Subraya el mejor argumento en **contra**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El daño lo pagan sus habitantes'], ['Llegan empleos'], ['Las fábricas son grandes']], pista: 'Piensa quién asume el costo.' }, 'Es una externalidad: otros pagan el daño.')],
  ], 'Red, puertas y cosas que cruzan.');
}
;
//#archivo js/explora-icf-sc-9-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 9 «Economía y Globalización», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Un puesto de plaza de mercado con su toldo, el vendedor, la fruta y una compradora con un billete.
  const puesto = v => {
    let s = '';
    if (v.puesto) {
      s += `<path d="M48 46 L212 46 L202 70 L58 70Z" fill="#d7263d"/>` + [0, 1, 2, 3].map(k => `<path d="M${68 + k * 40} 46 L${88 + k * 40} 46 L${85 + k * 40} 70 L${71 + k * 40} 70Z" fill="#fff" opacity=".85"/>`).join('') +
        `<rect x="62" y="70" width="4" height="96" fill="#6b4423"/><rect x="194" y="70" width="4" height="96" fill="#6b4423"/>`;
      if (v.vende) s += X.persona(130, 132, 0.8, '#3f9b6a');
      s += `<rect x="56" y="122" width="148" height="44" rx="3" fill="#9a6b42" stroke="#6b4423"/>` +
        [['#f39c32', 78], ['#e2c23b', 104], ['#5c9e3c', 130], ['#f39c32', 156], ['#e2c23b', 182]].map(([c, x]) => `<circle cx="${x}" cy="114" r="9" fill="${c}" stroke="#000" stroke-opacity=".2"/><circle cx="${x - 3}" cy="111" r="2.5" fill="#fff" opacity=".4"/>`).join('');
    }
    if (v.compra) s += X.persona(256, 182, 0.85, '#7a4fb5');
    if (v.plata) s += X.billete(268, 104, 56, '$ 5 000');
    return X.foto(s + (v.r ? X.rot(170, 200, v.r, 'oscuro') : ''), 210, 'ciudad');
  };
  // Dos recibos del mismo mercado, antes y ahora, y el billete que ya no alcanza igual.
  const recibos = v => X.foto((v.antes ? X.documento(14, 14, 148, 104, ['Arroz: $ 3 000', 'Huevos: $ 12 000', 'Total: $ 15 000'], { titulo: 'Antes' }) : '') +
    (v.ahora ? X.documento(180, 14, 148, 104, ['Arroz: $ 3 600', 'Huevos: $ 14 400', 'Total: $ 18 000'], { titulo: 'Ahora' }) : '') +
    (v.plata ? X.billete(126, 136, 90, '$ 15 000') : '') + (v.r ? X.rot(170, 196, v.r, 'oscuro') : ''), 208, 'mesa');
  // Un barco de contenedores en el mar.
  const barco = v => {
    let s = '';
    if (v.barco) {
      s += `<path d="M34 150 L306 150 L286 182 L54 182Z" fill="#2b3440"/><rect x="34" y="150" width="272" height="5" fill="#c0392b"/><rect x="262" y="104" width="34" height="46" fill="#e9eef0" stroke="#56646c"/>` +
        `<rect x="268" y="112" width="22" height="6" fill="#7fa6d8"/>`;
      if (v.cont) [['#c0392b', '#3f6fb5', '#e2a03b'], ['#3f9b6a', '#e2a03b', '#c0392b']].forEach((fila, r) => { for (let k = 0; k < 9; k++) s += `<rect x="${52 + k * 23}" y="${136 - r * 15}" width="21" height="13" fill="${fila[k % 3]}" stroke="#000" stroke-opacity=".3"/>`; });
    }
    return X.foto(s + (v.r ? X.rot(170, 30, v.r, 'oscuro') : ''), 206, 'agua');
  };

  xpAmplia('icf-sc-economia-1', {
    conecta: 'icf-sc-geografia-2',
    desde: [
      ['Desde cero: mercado, oferta y demanda',
        xpMira('dibujo', 'Desde el principio: un **mercado** no es solo la plaza. Es cualquier lugar donde unos venden y otros compran.', { dib: puesto, v: { puesto: 1 }, alto: 210 }, [
          ['En la lección de recursos viste que lo que se acaba se vuelve escaso.', { puesto: 1 }],
          ['Un mercado es cualquier lugar donde unos venden y otros compran.', { puesto: 1, vende: 1, compra: 1 }],
          ['Oferta: cuánto quieren vender. Demanda: cuánto quieren comprar.', { puesto: 1, vende: 1, compra: 1, r: 'oferta y demanda' }],
          ['El precio es lo que se paga, y sale del tira y afloje entre los dos lados.', { puesto: 1, vende: 1, compra: 1, plata: 1, r: 'precio' }],
          ['Como en una subasta: si muchos quieren lo poco que hay, el precio sube.', { puesto: 1, vende: 1, compra: 1, plata: 1, r: 'poco y muy pedido: sube' }],
        ], 'Mercado: unos venden y otros compran. El precio sale de cruzar oferta y demanda.'),
        xpHaz('hoja', 'Llega el Día de la Madre y todos quieren flores; los cultivos son los mismos. Subraya qué pasa con el **precio**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Sube, porque crece la demanda con la misma oferta.'], ['Baja, porque hay muchas flores.'], ['No cambia nunca.']], pista: 'Recuerda la subasta: ¿hay más gente queriendo lo mismo que había?' }, 'Más demanda con la misma oferta: sube.')],
    ],
    despues: [
      ['Más difícil: dos cambios a la vez',
        xpMira('hoja', 'Un paso más: a veces cambian **la oferta y la demanda al mismo tiempo**. Mira hacia dónde empuja cada una.', { paras: [['Una sequía daña buena parte de la cosecha de cebolla.'], ['Al mismo tiempo, llegan más turistas a comer al pueblo.'], ['Menos oferta y más demanda empujan el precio hacia arriba.'], ['Si una empujara arriba y otra abajo, no se sabría sin cifras.']] }, [
          ['La sequía baja la oferta: hay menos cebolla.', { luz: [0], nota: { 0: 'oferta baja' } }],
          ['Los turistas suben la demanda: más gente la quiere.', { luz: [1], nota: { 1: 'demanda sube' } }],
          ['Las dos empujan al mismo lado: el precio sube con seguridad.', { luz: [2], nota: { 2: 'sube' } }],
          ['Si empujaran a lados distintos, el resultado dependería de cuál pesa más.', { luz: [3], nota: { 3: 'depende' } }],
          ['Trampa: afirmar «sube» cuando dos fuerzas se oponen. Sin datos, no se sabe.', {}],
        ], 'Si oferta y demanda empujan al mismo lado, el precio se sabe; si se oponen, depende de cuál pesa más.'),
        xpHaz('hoja', 'Mejora la cosecha de mango y, a la vez, se ponen de moda los jugos de mango. Subraya lo **correcto** sobre el precio.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Seguro baja, porque hay más mango.'], ['Seguro sube, porque se venden más jugos.'], ['No se sabe sin cifras: la oferta empuja abajo y la demanda, arriba.']], pista: 'Mira hacia dónde empuja cada cambio. ¿Van al mismo lado?' }, 'Dos fuerzas opuestas: depende de cuál pese más.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **un impuesto** y la pregunta «¿qué tipo es y a quién le pesa más?».', { letras: ['A', 'B', 'C', 'D'], paras: [['Es indirecto y pesa más, en proporción, a quien gana menos.'], ['Es directo, porque se cobra sobre el ingreso de cada uno.'], ['Es progresivo, porque los ricos compran más.'], ['No lo paga nadie, porque lo cobra la tienda.']] }, [
          ['El caso: un impuesto a las bebidas azucaradas, igual por botella para ricos y pobres.', {}],
          ['Esta confunde: va en el precio de la botella, no sobre el ingreso.', { luz: [1], nota: { 1: 'confunde' } }],
          ['Esta suena lógica, pero progresivo es cobrar más proporción a quien más gana.', { luz: [2], nota: { 2: 'trampa' } }],
          ['Esta invierte quién paga: la tienda lo cobra, pero lo paga el comprador.', { luz: [3], nota: { 3: 'invertida' } }],
          ['Igual valor para todos: el que gana menos entrega una parte mayor de su ingreso.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Pregunta cuándo se paga el impuesto y qué parte del ingreso se lleva a cada uno.'),
      xpHaz('hoja', 'En un pueblo hay una sola empresa de buses, que sube el pasaje al doble. Mucha gente sigue pagando. Subraya lo que mejor lo **explica**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Hay mucha competencia entre empresas.'], ['No hay otra empresa a la cual cambiarse: es un monopolio.'], ['La demanda de buses desapareció.'], ['El gobierno bajó el pasaje.']], pista: 'Si el precio sube al doble y nadie se cambia, ¿a dónde podrían irse?' }, 'Sin competencia, el único vendedor fija el precio.')],
    cierre: 'El precio sale del cruce de oferta y demanda; importa cuántos venden y a quién le pesa cada impuesto.',
  });

  xpAmplia('icf-sc-economia-2', {
    conecta: 'icf-sc-economia-1',
    desde: [
      ['Desde cero: lo que alcanza tu plata',
        xpMira('dibujo', 'Desde el principio: lo que importa no es cuántos billetes tienes, sino **cuánto alcanzan a comprar**.', { dib: recibos, v: { antes: 1 }, alto: 208 }, [
          ['En la lección de precios viste que cada precio sale de la oferta y la demanda.', { antes: 1 }],
          ['Inflación es cuando suben los precios de casi todo, no de una sola cosa.', { antes: 1, ahora: 1 }],
          ['El mismo mercado pasó de $ 15 000 a $ 18 000: un 20 % más caro.', { antes: 1, ahora: 1, r: '20 % más caro' }],
          ['Con el mismo billete de antes, ahora llevas menos cosas.', { antes: 1, ahora: 1, plata: 1, r: 'alcanza para menos' }],
          ['Como un globo que se desinfla: el billete es el mismo, pero rinde menos.', { antes: 1, ahora: 1, plata: 1, r: 'menos poder de compra' }],
        ], 'Inflación: suben casi todos los precios y el mismo dinero alcanza para menos.'),
        xpHaz('hoja', 'Subraya qué es **inflación**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Suben los precios de casi todo durante un tiempo.'], ['Sube solo el precio del tomate una semana.'], ['Se imprimen menos billetes.']], pista: 'Inflación no es una sola cosa cara: es casi todo, y por un tiempo.' }, 'Casi todo sube: eso es inflación.')],
    ],
    despues: [
      ['Más difícil: el promedio que esconde',
        xpMira('hoja', 'Un paso más: una cifra promedio **no le pasa igual a todos**. Mira qué compra cada hogar.', { paras: [['Un hogar pobre gasta la mitad de su ingreso en comida.'], ['Un hogar rico gasta una décima parte en comida.'], ['Este año la comida subió mucho más que lo demás.'], ['La misma inflación golpea más al hogar pobre.']] }, [
          ['En el hogar pobre, la comida es casi todo el gasto.', { luz: [0], nota: { 0: 'la mitad' } }],
          ['En el hogar rico, la comida es una parte pequeña.', { luz: [1], nota: { 1: 'una décima' } }],
          ['Si la comida sube más que lo demás…', { luz: [2] }],
          ['…el golpe es mayor para quien más gasta en comida.', { luz: [3], nota: { 3: 'pesa más' } }],
          ['Trampa: pensar que una cifra promedio le pasa igual a todos.', {}],
        ], 'Una inflación promedio no golpea igual: pesa más a quien gasta más en lo que más sube.'),
        xpHaz('hoja', 'El ingreso promedio de un pueblo subió, pero casi todo el aumento fue para cinco familias. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La mayoría de las familias mejoró mucho.'], ['El promedio subió, aunque la mayoría casi no cambió.'], ['Bajó la desigualdad.']], pista: 'Un promedio puede subir porque unos pocos suben mucho. ¿Qué le pasó a la mayoría?' }, 'Pocos subieron mucho: el promedio esconde al resto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **«Sí/No, porque…»** sobre quién cuenta como desempleado. Decide primero y luego mira la razón.', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque no tiene contrato.'], ['No, porque trabaja: su trabajo es informal.'], ['Sí, porque gana poco.'], ['No, porque los vendedores no aparecen en ninguna estadística.']] }, [
          ['El caso: una vendedora ambulante trabaja todos los días. ¿Cuenta como desempleada?', {}],
          ['Esta confunde no tener contrato con no tener trabajo.', { luz: [0], nota: { 0: 'confunde' } }],
          ['Esta confunde ganar poco con estar desempleada: eso es otra cosa.', { luz: [2], nota: { 2: 'confunde' } }],
          ['Esta trae un dato falso: el trabajo informal sí se mide.', { luz: [3], nota: { 3: 'falso' } }],
          ['Trabaja, aunque sin contrato ni seguridad social: es informal, no desempleada.', { luz: [1], nota: { 1: 'sirve' } }],
        ], 'Desempleado: busca y no encuentra. Informal: trabaja sin contrato. Pobre: no le alcanza.'),
      xpHaz('hoja', 'La tasa de desempleo no cambió en dos años, pero más gente dejó de buscar trabajo por cansancio. Subraya la lectura **prudente**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El empleo mejoró mucho.'], ['La tasa quieta puede esconder gente que ya no busca y no se cuenta.'], ['Todos encontraron trabajo.'], ['La tasa de desempleo no sirve para nada.']], pista: 'Quien deja de buscar ya no cuenta como desempleado. ¿Qué le hace eso a la tasa?' }, 'Dejar de buscar saca gente de la cuenta.')],
    cierre: 'Lo que alcanza la plata, quién busca y no encuentra, quién trabaja informal y cómo se reparte lo que hay.',
  });

  xpAmplia('icf-sc-economia-3', {
    conecta: 'icf-sc-economia-1',
    desde: [
      ['Desde cero: comprar y vender entre países',
        xpMira('dibujo', 'Desde el principio: los países también **compran y venden** entre sí, y casi todo viaja en barco.', { dib: barco, v: { barco: 1 }, alto: 206 }, [
          ['En la lección de precios viste cómo se cruzan oferta y demanda.', { barco: 1 }],
          ['Exportar es venderle a otro país; importar es comprarle.', { barco: 1, r: 'exportar e importar' }],
          ['Colombia exporta, por ejemplo, café y flores, e importa celulares y maquinaria.', { barco: 1, cont: 1, r: 'café sale, celulares entran' }],
          ['Un arancel es un impuesto a lo que entra de afuera.', { barco: 1, cont: 1, r: 'arancel' }],
          ['Globalización: países cada vez más conectados por comercio, dinero, ideas y personas.', { barco: 1, cont: 1, r: 'globalización' }],
        ], 'Exportar es vender afuera, importar es comprar afuera; el arancel cobra lo que entra.'),
        xpHaz('hoja', 'Subraya un caso de **importación** para Colombia.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un caficultor del Huila vende café a Japón.'], ['Una tienda de Medellín compra computadores hechos en Asia.'], ['Un bogotano compra arepas en Bogotá.']], pista: 'Importar es comprarle a otro país. ¿Quién trae algo de afuera?' }, 'Los computadores entran de afuera.')],
    ],
    despues: [
      ['Más difícil: la cadena se rompe lejos',
        xpMira('hoja', 'Un paso más: hoy un producto pasa por **varios países**. Un problema lejano puede sentirse aquí.', { paras: [['Un celular se diseña en un país, sus piezas se hacen en otro y se arma en un tercero.'], ['Una fábrica de chips lejana se detiene por una inundación.'], ['Faltan piezas y se arman menos celulares.'], ['Aquí suben los precios aunque nada pasó en Colombia.']] }, [
          ['Hoy un producto viaja por varios países antes de llegar a tus manos.', { luz: [0], nota: { 0: 'cadena' } }],
          ['Si un eslabón se rompe lejos…', { luz: [1], nota: { 1: 'falla' } }],
          ['…se produce menos: baja la oferta.', { luz: [2], nota: { 2: 'oferta baja' } }],
          ['Y el precio sube aquí, aunque el problema fue allá.', { luz: [3], nota: { 3: 'efecto aquí' } }],
          ['Trampa: buscar solo causas locales. En una red, lo lejano también pesa.', {}],
        ], 'En una economía conectada, un problema lejano puede subir precios aquí por la cadena.'),
        xpHaz('hoja', 'Sube mucho el precio mundial del trigo. Colombia importa casi todo su trigo. Subraya el efecto **más probable**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Sube el precio del pan.'], ['Baja el precio del pan.'], ['No pasa nada, porque el trigo es de afuera.']], pista: 'El pan se hace con trigo. Si el trigo que se compra afuera cuesta más…' }, 'Lo que se importa más caro encarece el pan.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: **¿qué actor tiene más razones para oponerse?** Arma la tabla de quién gana y quién pierde.', { letras: ['A', 'B', 'C', 'D'], paras: [['Los cultivadores de maíz del país, que competirían con maíz más barato.'], ['Las familias que compran maíz, porque pagarían más.'], ['Los importadores, porque venderían más.'], ['Nadie, porque el libre comercio beneficia a todos por igual.']] }, [
          ['El caso: un tratado quita el arancel al maíz importado, más barato que el nacional.', {}],
          ['Esta invierte: las familias pagarían menos, no más.', { luz: [1], nota: { 1: 'invertida' } }],
          ['Esta también invierte: los importadores ganan, así que estarían a favor.', { luz: [2], nota: { 2: 'invertida' } }],
          ['Esta generaliza: abrir la puerta siempre deja ganadores y perdedores.', { luz: [3], nota: { 3: 'generaliza' } }],
          ['Quienes producen aquí compiten con algo más barato: ellos se oponen.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Al bajar un arancel ganan quienes compran e importan; arriesgan quienes producen aquí.'),
      xpHaz('hoja', 'Una empresa extranjera abre una planta en Colombia porque aquí los salarios son más bajos que en su país. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Lo hace para pagar los salarios más altos del mundo.'], ['Crea empleo aquí, pero podría irse si halla salarios más bajos en otra parte.'], ['Solo trae ventajas, sin ningún riesgo.'], ['No tiene relación con la globalización.']], pista: 'Descarta lo que contradice el caso y lo que dice «solo» o «ningún».' }, 'Empleo hoy, con el riesgo de que se vaya.')],
    cierre: 'Países conectados: lo que entra y sale, quién gana y quién arriesga, y problemas lejanos que llegan aquí.',
  });
}
;
//#archivo js/explora-icf-sc-10.js
// Preicfes · Sociales y Ciudadanas, mundo 10 «Modelos para Decidir» (Explora, escena «hoja»).
xpLec('icf-sc-modelos-1', [
  ['Tres que se confunden',
    xpMira('hoja', 'Empecemos por la idea: **Estado**, **gobierno** y **nación** no son lo mismo.', { paras: [['Organización con leyes y territorio'], ['Personas que dirigen por un tiempo'], ['Grupo que se siente unido'], ['Una nación en dos Estados']] }, [
      ['Esta continúa con los años.', { luz: [0], nota: { 0: 'Estado' } }],
      ['Estas cambian en las elecciones.', { luz: [1], nota: { 1: 'gobierno' } }],
      ['Este comparte historia o lengua.', { luz: [2], nota: { 2: 'nación' } }],
      ['Por eso no siempre coinciden.', { luz: [3] }],
      ['Si nadie manda sobre el Estado, es soberano.', { luz: [0] }],
    ], 'Organización, personas y sentimiento de grupo.'),
    xpHaz('hoja', 'Pon al margen el concepto.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['nación', 'Estado', 'gobierno'], meta: [2, 0, 1], paras: [['El gabinete que termina en agosto'], ['El pueblo gitano, en muchos países'], ['El que sigue obligado por un tratado, gane quien gane']], pista: 'Alguna no va ahí: ¿cambia con las elecciones o se siente unida?' }, 'Cambia, se siente unido y continúa.')],
  ['Poder y legitimidad',
    xpMira('hoja', 'Segunda idea: se puede mandar por **fuerza** o con **legitimidad**.', { paras: [['Obedecen por miedo'], ['Obedecen porque lo reconocen'], ['Ley bien aprobada'], ['Ley que casi todos sienten injusta']] }, [
      ['Sin la amenaza, no obedecerían.', { luz: [0], nota: { 0: 'fuerza' } }],
      ['Aquí aceptan su derecho a mandar.', { luz: [1], nota: { 1: 'legitimidad' } }],
      ['Cumplir las reglas la hace legal.', { luz: [2], nota: { 2: 'legal' } }],
      ['Puede ser legal y no legítima.', { luz: [3], nota: { 3: 'poco legítima' } }],
      ['Una cosa es la norma; otra, que la acepten.', {}],
    ], 'Legal: según la norma. Legítimo: reconocido.'),
    xpHaz('hoja', 'Subraya el caso **legal pero poco legítimo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un robo'], ['Un impuesto aprobado que todo el pueblo rechaza'], ['Una elección limpia y aceptada']], pista: 'Debe cumplir la norma y no ser reconocido.' }, 'Se aprobó según la norma, pero casi nadie lo acepta.')],
  ['Mirar a la gente',
    xpMira('hoja', 'Tercera idea: **clase**, **etnia** y **género** son capas; la **cultura** se aprende.', { paras: [['Ingresos y trabajo'], ['Origen y cultura'], ['Lo que se espera de hombres y mujeres'], ['Juzgar con mi medida'], ['Entender sus razones']] }, [
      ['Esta es la clase social.', { luz: [0], nota: { 0: 'clase' } }],
      ['Esta es la etnia.', { luz: [1], nota: { 1: 'etnia' } }],
      ['Y este es el género.', { luz: [2], nota: { 2: 'género' } }],
      ['Frente a otra cultura, esto es etnocentrismo.', { luz: [3] }],
      ['Y esto es relativismo, con los derechos como límite.', { luz: [4] }],
    ], 'Capas que se cruzan y culturas que se entienden.'),
    xpHaz('hoja', 'Subraya la frase **etnocentrista**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['«¿Por qué celebran así?»'], ['«Celebran de otra forma»'], ['«Celebran mal: lo correcto es como aquí»']], pista: 'Busca la que juzga con la medida propia.' }, 'Pone lo propio como la medida de todo.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Una nieta de campesinos sin escuela llega a ser médica. Subraya el concepto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Movilidad social'], ['Soberanía'], ['Etnocentrismo']], pista: '¿Qué cambió en su familia?' }, 'Cambió de posición social.')],
], 'Tres que se confunden, dos modos de mandar y capas.');

xpLec('icf-sc-modelos-2', [
  ['Un modelo',
    xpMira('hoja', 'Empecemos por la idea: un **modelo** simplifica para **comparar**, como un mapa.', { paras: [['Quién decide'], ['Quién es dueño'], ['Quién paga'], ['Quién queda por fuera']] }, [
      ['Un mapa no es el territorio.', {}],
      ['Estas preguntas sirven para cualquier propuesta.', { luz: [0, 1] }],
      ['También sirven estas otras dos.', { luz: [2, 3] }],
      ['Se comparan respuestas, no nombres.', {}],
      ['La realidad casi siempre mezcla.', {}],
    ], 'Cuatro preguntas para comparar.'),
    xpHaz('hoja', 'Subraya la mejor razón para usar modelos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Dicen qué gobierno es el bueno'], ['Ayudan a comparar ideas complicadas'], ['Describen cada detalle de un país']], pista: 'Simplifican: ¿para qué?' }, 'Simplificar permite comparar.')],
  ['Cuatro lógicas',
    xpMira('hoja', 'Segunda idea: hay varias **lógicas** sobre lo que debe hacer el Estado.', { paras: [['Estado pequeño y mercado'], ['Mercado, impuestos y derechos para todos'], ['Empresas de todos'], ['Asamblea y vida en común']] }, [
      ['Esta pone primero la libertad.', { luz: [0], nota: { 0: 'liberal' } }],
      ['Esta reparte para igualar.', { luz: [1], nota: { 1: 'bienestar' } }],
      ['Esta prefiere la propiedad común.', { luz: [2], nota: { 2: 'socialista' } }],
      ['Esta, la comunidad y sus costumbres.', { luz: [3], nota: { 3: 'comunitaria' } }],
      ['Cada una recibe críticas serias.', {}],
    ], 'Libertad, igualdad, propiedad común y comunidad.'),
    xpHaz('hoja', 'Pon al margen la lógica de cada medida.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['bienestar', 'comunitaria', 'liberal'], meta: [2, 0, 1], paras: [['Vender los buses públicos a quien compita mejor'], ['Pensión para todos, pagada con impuestos'], ['El cabildo reparte las tierras según la costumbre']], pista: 'Alguna no va ahí: ¿mercado, reparto o asamblea?' }, 'Competir, repartir y decidir en comunidad.')],
  ['Evaluar una decisión',
    xpMira('hoja', 'Tercera idea: ante una decisión, mira **valor**, **beneficio** y **costo**.', { paras: [['«Cobrar por entrar al parque»'], ['Valor: quien lo usa lo paga'], ['Gana: el mantenimiento'], ['Pierde: quien no puede pagar']] }, [
      ['Esta es la decisión.', { luz: [0] }],
      ['Detrás hay un valor.', { luz: [1] }],
      ['Alguien se beneficia de ella.', { luz: [2] }],
      ['Y alguien queda por fuera.', { luz: [3] }],
      ['Se puede ajustar: gratis para algunos.', {}],
    ], 'Qué valor, quién gana y quién queda por fuera.'),
    xpHaz('hoja', 'Se propone educación privada con becas solo para los mejores. Subraya la mejor **crítica** desde la igualdad.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los colegios competirían'], ['Quedan por fuera quienes no pagan ni ganan beca'], ['Habría muchos uniformes']], pista: 'Desde la igualdad, ¿quién preocupa?' }, 'Deja por fuera a una parte.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un país tiene empresas privadas y salud pública gratuita. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Es un modelo puro'], ['No tiene modelo'], ['Mezcla lógicas']], pista: 'Casi ningún país usa uno solo.' }, 'Mercado y derechos: una mezcla.')],
], 'Simplificar, cuatro lógicas y evaluar.');
;
//#archivo js/explora-icf-sc-10-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 10 «Modelos para Decidir», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Tres maneras de mandar en una plaza: la fuerza, el dinero y unas reglas aceptadas.
  const poder = v => X.foto((v.cap ? X.edificio(272, 166, 106, 'capitolio') : '') +
    (v.doc ? X.documento(12, 8, 112, 72, ['Horario de', 'la cuadra'], { titulo: 'Reglas', sello: 'JAC' }) : '') +
    (v.plata ? X.billete(138, 22, 74, '$ 20 000') : '') +
    (v.gente ? X.persona(150, 182, 0.8, '#3f6fb5') + X.persona(184, 184, 0.82, '#b5493f') : '') +
    (v.guardia ? X.persona(70, 182, 0.9, '#2b3440', { cartel: '¡Obedece!' }) : '') + (v.r ? X.rot(220, 200, v.r, 'oscuro') : ''), 210, 'ciudad');
  // La maqueta de una casa sobre la mesa, junto a su plano.
  const maqueta = v => X.foto((v.casa ? X.edificio(104, 166, 112, 'casa') : '') +
    (v.plano ? X.documento(200, 12, 128, 100, ['Sala', 'Cocina', 'Dos cuartos'], { titulo: 'Plano' }) : '') +
    (v.r ? X.rot(170, 186, v.r, 'oscuro') : ''), 200, 'mesa');

  xpAmplia('icf-sc-modelos-1', {
    conecta: 'icf-sc-constitucion-1',
    desde: [
      ['Desde cero: qué es el poder',
        xpMira('dibujo', 'Desde el principio: el **poder** es lograr que otros hagan algo. Lo importante es **de dónde** sale.', { dib: poder, v: { cap: 1 }, alto: 210 }, [
          ['En Constitución y Estado viste que un Estado tiene autoridades que gobiernan.', { cap: 1 }],
          ['Poder es lograr que otros hagan algo que no habrían hecho solos.', { cap: 1, gente: 1 }],
          ['Puede venir de la fuerza: se obedece por miedo al castigo.', { cap: 1, gente: 1, guardia: 1, r: 'fuerza' }],
          ['Puede venir del dinero: se paga para que algo se haga.', { cap: 1, gente: 1, guardia: 1, plata: 1, r: 'dinero' }],
          ['O de la autoridad: la gente reconoce que quien manda tiene derecho a hacerlo.', { cap: 1, gente: 1, guardia: 1, plata: 1, doc: 1, r: 'autoridad' }],
        ], 'Poder: lograr que otros actúen. Puede venir de la fuerza, del dinero o de una autoridad reconocida.'),
        xpHaz('hoja', 'Subraya el caso de poder por **autoridad reconocida**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un ladrón obliga a entregar un celular.'], ['Los vecinos cumplen el horario de la junta porque la eligieron y aceptan sus reglas.'], ['Una empresa paga para que hablen bien de ella.']], pista: 'Busca a quien obedecen sin miedo y sin pago, porque aceptan su derecho a mandar.' }, 'Obedecen porque reconocen a la junta.')],
    ],
    despues: [
      ['Más difícil: legal, legítimo, los dos o ninguno',
        xpMira('hoja', 'Un paso más: **legal** y **legítimo** pueden ir juntos, separados o faltar los dos.', { paras: [['Un presidente elegido gobierna según la ley y la mayoría lo acepta.'], ['Una ley se aprobó con todas las reglas, pero casi nadie la acepta.'], ['Una protesta pacífica sin permiso, contra una injusticia que muchos reconocen.'], ['Un grupo armado cobra «impuestos» a la fuerza.']] }, [
          ['Legal y legítimo: cumple la norma y la gente lo acepta.', { luz: [0], nota: { 0: 'los dos' } }],
          ['Legal, pero poco legítimo: siguió las reglas y no convence.', { luz: [1], nota: { 1: 'solo legal' } }],
          ['Puede ser legítimo sin ser legal: muchos lo ven justo aunque rompa una norma.', { luz: [2], nota: { 2: 'solo legítimo' } }],
          ['Ni legal ni legítimo: solo fuerza.', { luz: [3], nota: { 3: 'ninguno' } }],
          ['Trampa: creer que legal y legítimo siempre van juntos.', {}],
        ], 'Legal: según la norma. Legítimo: aceptado como justo. Pueden ir juntos, separados o faltar los dos.'),
        xpHaz('hoja', 'La esclavitud fue legal en Colombia hasta que la abolió la ley de 1851. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Ser legal no la volvía justa: muchos la rechazaban ya entonces.'], ['Era legítima, porque era legal.'], ['Era ilegal desde 1810.']], pista: 'Una opción confunde legal con legítimo y otra cambia la fecha.' }, 'Legal no es lo mismo que justo o aceptado.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: un caso y **«¿qué concepto lo describe mejor?»**. Las opciones son palabras que se confunden.', { letras: ['A', 'B', 'C', 'D'], paras: [['Poder por la fuerza, sin legitimidad.'], ['Gobierno legítimo, porque la gente obedece.'], ['Estado de derecho, porque hay reglas.'], ['Nación, porque viven juntos.']] }, [
          ['El caso: un grupo armado controla un pueblo, pone reglas y cobra; la gente obedece por miedo.', {}],
          ['Obedecer por miedo no es aceptar: esta confunde obediencia con legitimidad.', { luz: [1], nota: { 1: 'confunde' } }],
          ['Tener reglas no es Estado de derecho: el que manda no está bajo ninguna ley.', { luz: [2], nota: { 2: 'confunde' } }],
          ['Vivir juntos no es lo que se pregunta: se pregunta cómo se manda.', { luz: [3], nota: { 3: 'fuera' } }],
          ['Miedo y castigo, sin aceptación: poder por la fuerza.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Busca de dónde sale la obediencia: miedo, pago o reconocimiento.'),
      xpHaz('hoja', 'Cambia el presidente, pero los ministerios, las leyes y los jueces siguen. Subraya lo que **muestra**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Que la nación desaparece en cada elección.'], ['Que el gobierno es lo mismo que el Estado.'], ['Que el gobierno cambia y el Estado permanece.'], ['Que los jueces dependen del presidente.']], pista: 'Fíjate en qué se fue y qué se quedó.' }, 'Se fue el gobierno; el Estado siguió.')],
    cierre: 'De dónde sale el poder, si es legal o legítimo, qué es Estado, gobierno y nación, y las capas de cada persona.',
  });

  xpAmplia('icf-sc-modelos-2', {
    conecta: 'icf-sc-modelos-1',
    desde: [
      ['Desde cero: qué es un modelo',
        xpMira('dibujo', 'Desde el principio: un **modelo** es una versión simple de algo complicado, hecha para pensarlo mejor.', { dib: maqueta, v: { casa: 1 }, alto: 200 }, [
          ['En la lección anterior viste el poder, la legitimidad, el Estado y el gobierno.', { casa: 1 }],
          ['Un modelo es una versión simple de algo complicado, para pensarlo mejor.', { casa: 1, r: 'versión simple' }],
          ['Como la maqueta de una casa: no tiene tubos, pero deja ver si caben los cuartos.', { casa: 1, plano: 1, r: 'maqueta' }],
          ['En la sociedad, un modelo responde: quién decide, quién produce y quién reparte.', { casa: 1, plano: 1, r: 'decide · produce · reparte' }],
          ['Lo que deja por fuera también importa: ninguna maqueta es la casa.', { casa: 1, plano: 1, r: 'simplifica a propósito' }],
        ], 'Modelo: versión simple de algo complejo; sirve para pensar y comparar, pero deja cosas por fuera.'),
        xpHaz('hoja', 'La maqueta de un colegio no muestra los enchufes. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Igual sirve para ver si caben los salones.'], ['No sirve para nada, porque le faltan detalles.'], ['Es igual al colegio real.']], pista: 'Un modelo simplifica a propósito. ¿Para qué sigue sirviendo?' }, 'Simplifica, pero responde su pregunta.')],
    ],
    despues: [
      ['Más difícil: la misma palabra, dos propuestas',
        xpMira('hoja', 'Un paso más: dos modelos pueden defender la **misma palabra**, como «igualdad», y pedir cosas distintas.', { paras: [['Igualdad de oportunidades: todos parten de la misma línea.'], ['Igualdad de resultados: todos llegan a algo parecido.'], ['Becas para quien no puede pagar buscan lo primero.'], ['Un ingreso mínimo para todos se acerca a lo segundo.']] }, [
          ['Dos personas pueden decir «igualdad» y pedir cosas distintas.', {}],
          ['Oportunidades: que nadie arranque con desventaja.', { luz: [0], nota: { 0: 'oportunidades' } }],
          ['Resultados: que nadie quede muy por debajo al final.', { luz: [1], nota: { 1: 'resultados' } }],
          ['Las becas apuntan al arranque; un ingreso mínimo, a la llegada.', { luz: [2, 3], nota: { 2: 'arranque', 3: 'llegada' } }],
          ['Trampa: creer que la misma palabra significa lo mismo en dos discursos.', {}],
        ], 'Una misma palabra, como igualdad, puede pedir cosas distintas: mira qué propone cada uno.'),
        xpHaz('hoja', 'Subraya la medida que busca **igualdad de oportunidades**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Dar a todas las familias el mismo ingreso, sin importar el trabajo.'], ['Clases de refuerzo gratis para quienes empiezan con atraso.'], ['Subir el impuesto a los cigarrillos.']], pista: 'Oportunidades se fija en el arranque: ¿quién empieza con desventaja?' }, 'El refuerzo empareja el punto de partida.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pregunta típica: una decisión pública y **«¿cuál es la crítica más fuerte desde tal lógica?»**.', { letras: ['A', 'B', 'C', 'D'], paras: [['Las familias pobres podrían quedar sin agua si no pueden pagar.'], ['Las empresas privadas siempre roban.'], ['Cobrar por consumo es ilegal.'], ['El agua del municipio sabe mal.']] }, [
          ['La decisión: una empresa privada manejará el agua y cobrará según el consumo. Lógica: igualdad.', {}],
          ['Esta generaliza con «siempre»: no es una crítica, es un prejuicio.', { luz: [1], nota: { 1: 'generaliza' } }],
          ['Esta trae un dato falso: cobrar por consumo es común.', { luz: [2], nota: { 2: 'falso' } }],
          ['Esta no tiene que ver con la lógica pedida.', { luz: [3], nota: { 3: 'fuera' } }],
          ['La igualdad pregunta quién queda por fuera: los que no pueden pagar.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Lee qué lógica pide la pregunta y busca a quién deja por fuera la decisión.'),
      xpHaz('hoja', 'Una comunidad decide en asamblea cómo usar el bosque que comparte. Subraya la **lógica** que se ve.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Mercado: cada quien compra su parte.'], ['Decisión comunitaria sobre un bien común.'], ['Monarquía: decide un rey.'], ['Ninguna, porque no hay Estado.']], pista: 'Mira quién decide y de quién es el bosque.' }, 'Decide la comunidad sobre lo que es de todos.')],
    cierre: 'Simplificar para comparar, distinguir lógicas aunque usen la misma palabra y evaluar a quién deja por fuera.',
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
;
//#archivo js/explora-icf-cn-2.js
// Preicfes · Ciencias Naturales, mundo 2 «Célula y Organismos» (Explora, escenas «hoja» y «dibujo»). Ejemplos propios.
{
  // Célula con puntos de soluto adentro y afuera; r es su tamaño y f la flecha del agua (1 entra, −1 sale).
  const AD = [[150, 90], [175, 110], [195, 85], [165, 125], [185, 130], [150, 110]], AF = [[40, 50], [60, 140], [300, 60], [280, 145], [50, 95], [310, 105], [90, 40], [255, 35]];
  const celula = (v, K) => K.r(20, 20, 300, 160, 'fn', 8) + K.c(170, 105, v.r, 'fa') + AD.slice(0, Math.round(v.d)).map(([x, y]) => K.c(x, y, 5, 'fF')).join('') + AF.slice(0, Math.round(v.a)).map(([x, y]) => K.c(x, y, 5, 'fF')).join('') + (v.f > 0.5 ? K.ar(62, 105, 105, 105, 'lg gr') + K.ar(278, 105, 235, 105, 'lg gr') : v.f < -0.5 ? K.ar(105, 105, 62, 105, 'lg gr') + K.ar(235, 105, 278, 105, 'lg gr') : '') + K.t(170, 198, v.t || '', 's ta');
  // Curva: valores en cuatro horas, con un nivel normal punteado.
  const curva = (v, K) => { const X = i => 60 + i * 78, Y = q => 170 - q * 0.55; return K.l(50, 170, 320, 170, 'lm') + K.l(50, 20, 50, 170, 'lm') + K.l(50, Y(90), 320, Y(90), 'lg d') + K.t(318, Y(90) + 14, 'normal', 's tg', 'end') + K.pl(v.q.slice(0, v.n).map((q, i) => [X(i), Y(q)]), 'la gr') + v.q.slice(0, v.n).map((q, i) => K.c(X(i), Y(q), 5, 'fA') + K.t(X(i), Y(q) - 10, q, 's')).join('') + ['0 h', '1 h', '2 h', '3 h'].map((t, i) => K.t(X(i), 188, t, 's tm')).join(''); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Tres pasos por la membrana: el oxígeno y el agua cruzan solos; el sodio necesita una bomba con energía.
  const gasto = (v, K) => {
    const va = (a, b, f) => [a[0] + (b[0] - a[0]) * tope(f), a[1] + (b[1] - a[1]) * tope(f)];
    const o2 = ([x, y]) => K.c(x - 3.5, y, 4, 'fA') + K.c(x + 3.5, y, 4, 'fA');
    let h = K.r(163, 26, 14, 174, 'fc', 7) + K.t(78, 18, 'afuera', 's tm') + K.t(170, 18, 'membrana', 's tm') + K.t(262, 18, 'adentro', 's tm') + K.l(14, 82, 326, 82, 'ls') + K.l(14, 140, 326, 140, 'ls');
    h += K.t(14, 38, 'oxígeno', 's ta', 'start') + [[28, 56], [52, 70], [96, 54], [38, 70], [74, 62]].map(o2).join('') + [[214, 70], [296, 66]].map(o2).join('') +
      [[[120, 70], [200, 58]], [[142, 52], [236, 62]], [[118, 46], [262, 74]]].map(([a, b], i) => o2(va(a, b, v.o * 1.4 - i * 0.2))).join('') + K.f(tope(v.o), VV.chip(290, 42, 'sin gasto'));
    h += K.t(14, 98, 'agua', 's ta', 'start') + [[200, 120], [226, 130], [254, 116], [282, 128], [306, 118], [240, 108], [52, 126]].map(([x, y]) => K.r(x - 3, y - 3, 7, 7, 'fG', 1)).join('') +
      [[34, 112], [68, 130], [96, 114]].map(([x, y]) => K.c(x, y, 6, 'fa')).join('') + [[[128, 108], [214, 106]], [[144, 128], [268, 132]], [[116, 126], [190, 130]]].map(([a, b], i) => { const [x, y] = va(a, b, v.w * 1.4 - i * 0.2); return K.c(x, y, 6, 'fa'); }).join('') +
      K.f(tope(v.w), VV.chip(290, 98, 'sin gasto'));
    const on = v.e > 0.05 && v.p > 0.05;
    h += K.t(14, 156, 'sodio', 's tf', 'start') + [[28, 174], [50, 190], [66, 170], [90, 186], [104, 168], [40, 160 + 34]].map(([x, y]) => K.c(x, y, 5.5, 'fF')).join('') + [[304, 190]].map(([x, y]) => K.c(x, y, 5.5, 'fF')).join('') +
      K.f(tope(v.p * 2), `<g class="${on ? 'xv-gira' : ''}">${K.c(170, 178, 16, 'fg') + K.l(170, 166, 170, 190, 'gr') + K.l(158, 178, 182, 178, 'gr') + K.l(162, 170, 178, 186, 'lg') + K.l(178, 170, 162, 186, 'lg')}</g>`) +
      [[[214, 178], [128, 182]], [[246, 190], [140, 166]], [[272, 188], [122, 194]]].map(([a, b], i) => { const [x, y] = va(a, b, v.p - i); return K.c(x, y, 5.5, 'fF'); }).join('');
    return h + K.f(tope(v.p * 2), VV.chip(290, 156, on ? 'con gasto' : 'detenida', on ? 'fg' : 'fc') + K.t(102, 224, 'energía', 's tm', 'end') + VV.barra(110, 214, 140, 12, v.e, 'fg'));
  };
  // Cambio, aviso, respuesta y efecto en círculo; en el centro, lo que el cuerpo cuida.
  const aviso = (v, K) => {
    const az = v.az > 0.5, N = az ? ['azúcar', 'páncreas', 'insulina', 'células'] : ['frío', 'cerebro', 'temblor', 'calor'];
    const P = [[62, 58], [278, 58], [278, 168], [62, 168]], C = ['fa', 'fg', 'ff', 'fa'];
    let h = K.t(62, 18, 'cambio', 's tm') + K.t(278, 18, 'aviso', 's tm') + K.t(278, 218, 'respuesta', 's tm') + K.t(62, 218, 'efecto', 's tm');
    h += P.map(([x, y], i) => { const g = K.c(x, y, 31, v.n > i + 0.5 ? C[i] : 'fc') + K.f(tope(v.n - i), K.t(x, y + 4, N[i], 's')); return i === 2 && !az && v.n > 2.5 ? `<g class="xv-vibra">${g}</g>` : g; }).join('');
    h += K.f(tope(v.n - 1), VV.flecha(98, 58, 242, 58, 'lg gr', { fluye: true })) + K.f(tope(v.n - 2), VV.flecha(278, 93, 278, 133, 'lf gr', { fluye: true })) +
      K.f(tope(v.n - 3), VV.flecha(242, 168, 98, 168, 'la gr', { fluye: true })) + K.f(v.c, VV.flecha(62, 133, 62, 93, 'la gr', { fluye: true }));
    const alto = 54 * tope(v.t);
    return h + K.r(163, 88, 14, 54, 'fc', 7) + K.r(163, 142 - alto, 14, alto, az ? 'fg' : 'ff', 7) + K.l(150, 101.5, 190, 101.5, 'lm d') + K.t(170, 156, az ? 'sangre' : 'cuerpo', 's tm');
  };
  // Un punto a la fracción t de un recorrido quebrado.
  const porRuta = (P, t) => {
    const d = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1]));
    let k = tope(t) * d.reduce((a, b) => a + b, 0);
    for (let i = 0; i < d.length; i++) { if (k <= d[i]) { const f = d[i] ? k / d[i] : 0; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; } k -= d[i]; }
    return P[P.length - 1];
  };
  // Los sistemas trabajan juntos: la comida se parte, la sangre la lleva, entra oxígeno y salen desechos.
  const equipo = (v, K) => {
    const falla = v.x > 0.5;
    let h = VV.chip(60, 22, 'digestivo', 'fg') + VV.chip(272, 22, 'respiratorio', 'fa') + K.r(14, 92, 312, 24, 'ff', 12) +
      VV.flecha(24, 104, 62, 104, falla ? 'lm' : 'lf', { fluye: !falla }) + VV.flecha(240, 104, 272, 104, falla ? 'lm' : 'lf', { fluye: !falla }) + K.t(14, 134, 'circulatorio', 's tf', 'start') +
      K.c(170, 180, 32, falla ? 'fc' : 'fv') + K.t(170, 185, 'célula', 's') + VV.chip(290, 192, 'excretor');
    h += K.f(1 - v.d, K.r(46, 44, 28, 26, 'fg', 7));
    for (let i = 0; i < 4; i++) {
      const sale = [60 + (i - 1.5) * 18 * v.d, 57], [x, y] = porRuta([sale, [78 + i * 11, 104], [148 + i * 13, 104], [156 + i * 9.5, 165]], v.s);
      h += K.f(tope(v.d * 3) * (1 - 0.75 * v.x), K.c(x, y, 5.5, 'fG'));
    }
    for (let i = 0; i < 3; i++) { const [x, y] = porRuta([[258 + i * 14, 54], [244 + i * 10, 104], [186 + i * 9, 104], [160 + i * 10, 198]], v.o * 1.3 - i * 0.15); h += K.f(1 - 0.75 * v.x, K.c(x, y, 5, 'fA')); }
    for (let i = 0; i < 3; i++) { const t = v.r * 1.4 - i * 0.2, [x, y] = porRuta([[192, 172], [214, 104], [262 + i * 14, 104], [264 + i * 20, 168]], t); h += K.f(tope(t * 5), K.c(x, y, 5, 'fF')); }
    return h + K.f(v.x, K.l(98, 88, 126, 120, 'lf gr') + K.l(126, 88, 98, 120, 'lf gr') + K.t(170, 230, 'sin reparto, nada llega', 's tf'));
  };
  // El ADN se queda en el núcleo; la copia en ARN sale.
  const copia = (v, K) => {
    const X = i => 92 + i * 52;
    let h = K.r(18, 14, 304, 150, 'fn d', 44) + K.t(46, 34, 'núcleo', 's tm', 'start') + K.t(318, 232, 'citoplasma', 's tm', 'end');
    h += K.f(v.adn, K.l(86, 45, 294, 45, 'la gr') + ['T', 'A', 'G', 'C'].map((b, i) => K.r(X(i), 48, 40, 30, 'fa', 7) + K.t(X(i) + 20, 69, b, 'b')).join('') + K.t(58, 69, 'ADN', 's ta'));
    h += ['A', 'U', 'C', 'G'].map((b, i) => {
      const f = tope([v.a, v.b, v.c, v.c][i]), y = 82 + 14 * f + 82 * v.s;
      return K.f(f * (1 - v.s), K.l(X(i) + 20, 79, X(i) + 20, y - 1, 'lm d')) + K.f(f, K.r(X(i), y, 40, 30, 'fg', 7) + K.t(X(i) + 20, y + 21, b, 'b'));
    }).join('');
    return h + K.f(v.a, K.t(58, 117 + 82 * v.s, 'ARN', 's tg')) + K.f(v.s, VV.flecha(309, 126, 309, 196, 'lg gr', { fluye: true }) + K.t(150, 232, 'ARN mensajero', 'tg'));
  };
  // El ribosoma recorre el ARN de tres en tres y arma la cadena de aminoácidos.
  const codones = (v, K) => {
    const X = i => 20 + i * 31 + Math.floor(i / 3) * 10 * v.g + 10 * (1 - v.g), C = k => 65 + k * 103;
    let h = K.f(v.a1, K.r(15 + v.r * 103, 120, 100, 46, 'fa', 20) + K.t(65 + v.r * 103, 184, 'ribosoma', 's ta'));
    h += [...'AUGGAAGUA'].map((b, i) => K.r(X(i), 128, 28, 30, 'fg', 7) + K.t(X(i) + 14, 149, b, 'b')).join('');
    h += [0, 1, 2].map(k => K.f(v.g, K.l(X(3 * k), 170, X(3 * k) + 90, 170, 'lg') + K.t(X(3 * k) + 45, 200, `codón ${k + 1}`, 's tm'))).join('');
    h += [['met', 'fa'], ['glu', 'fg'], ['val', 'ff']].map(([s, c], k) => {
      const f = tope([v.a1, v.a2, v.a3][k]), x = C(k) + (170 + (k - 1) * 50 - C(k)) * v.j, y = 92 - 30 * f;
      return K.f(f * (1 - v.j), K.l(C(k), 87, C(k), 117, 'lm d')) + K.f(f, K.c(x, y, 22, c) + K.t(x, y + 5, s, ''));
    }).join('');
    return h + K.f(v.j, K.l(142, 62, 148, 62, 'gr') + K.l(192, 62, 198, 62, 'gr') + K.t(170, 24, 'proteína', 'ta'));
  };
  // Cambiar una letra afecta un codón; quitarla corre todos los grupos.
  const mutacion = (v, K) => {
    const fila = (y, letras, marca, tono) => letras.map((b, i) => K.r(20 + i * 28, y, 26, 26, i === marca ? tono : 'fc', 6) + K.t(33 + i * 28, y + 19, b, 'b')).join('');
    const bola = (y, s, tono) => VV.flecha(110, y, 134, y, 'lm') + K.c(156, y, 17, tono) + K.t(156, y + 5, s, '');
    let h = fila(14, ['G', 'A', v.a > 0.5 ? 'G' : 'A'], v.a > 0.5 ? 2 : -1, 'fg') + bola(27, 'glu', 'fa') + K.f(v.a, VV.chip(254, 27, 'sin efecto', 'fa'));
    h += K.f(v.b, fila(58, ['G', 'U', 'A'], 1, 'fg') + bola(71, 'val', 'ff') + VV.chip(254, 71, 'cambia uno', 'ff'));
    const X = i => 20 + i * 30 + Math.floor(i / 3) * 12;
    h += K.f(v.q, K.t(20, 110, 'quitar una letra: todo se corre', 's tf', 'start'));
    h += [...'AUGGAAGUA'].map((b, i) => {
      if (i === 1) return K.f(1 - v.q, K.r(X(1), 120 + 24 * v.q, 26, 26, v.q > 0.01 ? 'ff' : 'fc', 6) + K.t(X(1) + 13, 139 + 24 * v.q, b, 'b'));
      const x = i > 1 ? X(i) + (X(i - 1) - X(i)) * v.q : X(i);
      return K.r(x, 120, 26, 26, 'fc', 6) + K.t(x + 13, 139, b, 'b');
    }).join('');
    h += [0, 1, 2].map(k => K.l(X(3 * k), 152, X(3 * k + 2) + 26, 152, v.q > 0.5 ? 'lf gr' : 'lm')).join('');
    const A = [0, 1, 2.8, 3.8, 4.8, 6.6, 7.6, 8.6], B = [0, 1, 2, 3.8, 4.8, 5.8, 7.6, 8.6];
    h += K.f(v.d, [...'UNSOLMÁS'].map((b, i) => K.t(93 + 18 * (A[i] + (B[i] - A[i]) * v.e), 190, b, 'b ta')).join(''));
    return h + K.f(v.f, K.r(15, 53, 92, 36, 'fn', 9) + K.r(15, 115, 303, 36, 'fn', 9) + K.t(170, 222, 'cambiar: 1 codón · quitar: todos', 's tg'));
  };

  xpLec('icf-cn-celula-1', [
    ['El agua busca lo salado',
      xpMira('dibujo', 'Empecemos por la idea: por la membrana pasa el **agua**, casi no la sal.', { dib: celula, v: { r: 52, d: 5, a: 2, f: 0, t: '' }, alto: 206 }, [
        ['Los puntos son sal disuelta: hay más adentro.', { t: 'más sal adentro' }],
        ['El agua va hacia donde hay más sal: entra.', { f: 1, t: 'el agua entra' }],
        ['La célula se hincha.', { r: 64, f: 0, t: '' }],
        ['Ahora hay más sal afuera.', { r: 52, a: 8, d: 3, t: 'más sal afuera' }],
        ['El agua sale y la célula se encoge: eso es la ósmosis.', { f: -1, r: 40, t: 'el agua sale' }],
      ], 'Ósmosis: el agua va hacia donde hay más sustancia disuelta.'),
      xpHaz('hoja', '¿Dónde **entra** agua a la célula? Subraya los dos casos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Fríjol seco en agua pura'], ['Pepino en sal'], ['Ciruela pasa en agua'], ['Carne salada']], pista: 'En alguna hay más sal afuera que adentro.' }, 'En agua pura hay más soluto dentro: entra.')],
    ['A favor o en contra',
      xpMira('dibujo', 'Segunda idea: ir **a favor** no gasta energía; ir **en contra**, sí.', { dib: gasto, v: { o: 0, w: 0, p: 0, e: 0 }, alto: 236 }, [
        ['De mucho a poco: solo. Es difusión.', { o: 1 }],
        ['La ósmosis tampoco gasta.', { w: 1 }],
        ['De poco a mucho, en contra: cuesta.', { p: 1, e: 1 }],
        ['Es como subir agua con una bomba: transporte activo.', { p: 3, e: 0.55 }],
        ['Si la célula se queda sin energía, esto se detiene.', { e: 0 }],
      ], 'A favor es gratis; en contra hace falta energía.'),
      xpHaz('hoja', 'Subraya el caso que **gasta** energía.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Perfume que se riega por el cuarto'], ['Célula que mete yodo donde ya hay más'], ['Agua que entra a una pasa']], pista: 'Esa va de más a menos, o es ósmosis.' }, 'Meter donde ya hay más va en contra.')],
    ['Con pared o sin pared',
      xpMira('dibujo', 'Tercera idea: la **pared** de las plantas evita que la célula reviente.', { dib: (v, K) => K.f(v.p, K.r(100, 35, 140, 140, 'fc', 10)) + celula(v, K), v: { r: 48, d: 5, a: 1, f: 1, t: '', p: 0 }, alto: 206 }, [
        ['Un glóbulo rojo en agua destilada.', { t: 'glóbulo rojo' }],
        ['Entra agua y se hincha…', { r: 68, t: 'se hincha' }],
        ['…hasta que puede romperse: no tiene pared.', { r: 74, t: 'puede romperse' }],
        ['Una célula vegetal sí la tiene.', { r: 50, p: 1, t: 'célula vegetal' }],
        ['Se llena hasta donde la pared deja y queda rígida.', { r: 66, t: 'rígida' }],
      ], 'Con pared, la célula se pone rígida; sin ella, puede reventar.'),
      xpHaz('hoja', 'Pon al margen lo que le pasa a cada una en agua pura.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['puede romperse', 'queda rígida'], meta: [1, 0], paras: [['Célula de tomate'], ['Glóbulo rojo']], pista: '¿Cuál de las dos tiene pared?' }, 'El tomate tiene pared; el glóbulo, no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Riegan una planta con agua muy salada. Subraya lo que ocurre.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Las raíces se llenan de agua.'], ['La pared desaparece.'], ['Sale agua de las raíces y se marchita.']], pista: '¿Dónde quedó más sal: en el suelo o en la raíz?' }, 'Hay más sal afuera: el agua sale.')],
  ], 'El agua va a lo salado, en contra cuesta energía y la pared protege.');

  xpLec('icf-cn-celula-2', [
    ['Volver al equilibrio',
      xpMira('dibujo', 'Empecemos por la idea: **homeostasis** es mantener el interior estable.', { dib: curva, v: { q: [90, 150, 110, 92], n: 1 }, alto: 200 }, [
        ['Azúcar en la sangre antes de comer: 90.', {}],
        ['Una hora después de comer sube.', { n: 2 }],
        ['El cuerpo responde y empieza a bajar.', { n: 3 }],
        ['A las tres horas volvió cerca del comienzo.', { n: 4 }],
        ['No importa que suba: importa que vuelva.', {}],
      ], 'Homeostasis: ante un cambio, el cuerpo vuelve a su valor.'),
      xpHaz('hoja', 'Temperatura de tres personas al inicio, tras correr y una hora después. Subraya a quien **no** recuperó el equilibrio.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['36.5 → 37.8 → 36.6'], ['36.6 → 38.9 → 38.7'], ['36.4 → 37.5 → 36.5']], pista: 'Esa volvió a su valor del comienzo.' }, 'B sigue en 38.7: no volvió.')],
    ['El cuerpo se avisa',
      xpMira('dibujo', 'Segunda idea: hay un **aviso**, una **respuesta** y un **efecto**.', { dib: aviso, v: { n: 0, t: 0.75, c: 0, az: 0 }, alto: 226 }, [
        ['Primero ocurre un cambio: hace frío.', { n: 1, t: 0.4 }],
        ['Algo lo detecta y avisa.', { n: 2 }],
        ['El cuerpo responde con un movimiento.', { n: 3, t: 0.48 }],
        ['Y el efecto corrige el cambio.', { n: 4, c: 1, t: 0.75 }],
        ['Con el azúcar es igual: páncreas, insulina y células.', { az: 1 }],
      ], 'Cambio, aviso, respuesta y efecto que lo corrige.'),
      xpHaz('hoja', 'Hace mucho calor. Pon al margen cada parte.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['respuesta', 'efecto', 'aviso'], meta: [2, 0, 1], paras: [['La piel detecta el calor.'], ['Las glándulas sudan.'], ['El cuerpo se enfría.']], pista: 'Alguno no va ahí: ¿detecta, actúa o corrige?' }, 'Detectar, sudar y enfriarse.')],
    ['Nadie trabaja solo',
      xpMira('dibujo', 'Tercera idea: los sistemas **dependen** unos de otros.', { dib: equipo, v: { d: 0, s: 0, o: 0, r: 0, x: 0 }, alto: 238 }, [
        ['El digestivo deja la comida en moléculas pequeñas.', { d: 1 }],
        ['Sin sangre que las lleve, no llegan a las células.', { s: 1 }],
        ['Sin oxígeno, la célula no aprovecha bien la glucosa.', { o: 1 }],
        ['Y los desechos salen por los riñones.', { r: 1 }],
        ['Si uno falla, los demás lo sienten.', { x: 1 }],
      ], 'Romper, repartir, respirar y limpiar: un solo equipo.'),
      xpHaz('hoja', 'Subraya el sistema que **reparte** el oxígeno por el cuerpo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Respiratorio'], ['Circulatorio'], ['Excretor']], pista: 'Ese lo toma del aire o limpia: ¿quién lo lleva?' }, 'Uno lo toma del aire y el otro lo reparte.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Al subir una montaña alta hay menos oxígeno y el corazón se acelera. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Así llega más oxígeno por minuto a las células.'], ['El corazón fabrica oxígeno.'], ['Con el frío se contrae.']], pista: '¿Qué gana el cuerpo si la sangre pasa más veces?' }, 'Más vueltas de sangre compensan el poco oxígeno.')],
  ], 'Vuelve al equilibrio, se avisa y trabaja en equipo.');

  xpLec('icf-cn-celula-3', [
    ['Copiar la receta',
      xpMira('dibujo', 'Empecemos por la idea: el ADN no sale del núcleo; sale una **copia**.', { dib: copia, v: { adn: 0, a: 0, b: 0, c: 0, s: 0 }, alto: 240 }, [
        ['Arriba, cuatro letras de ADN.', { adn: 1 }],
        ['La T se copia como A.', { a: 1 }],
        ['La A se copia como U: el ARN no usa T.', { b: 1 }],
        ['La G se copia como C y la C como G.', { c: 1 }],
        ['La copia es el ARN mensajero: transcripción.', { s: 1 }],
      ], 'Transcripción: A con U, T con A, G con C y C con G.'),
      xpHaz('fichas', 'ADN: A C T. Pon su ARN mensajero.', { slots: [0, 1, 2].map(i => ({ x: 90 + i * 80, y: 46, w: 56, et: ['A', 'C', 'T'][i] })), fichas: ['U', 'G', 'A', 'T', 'C'], meta: ['U', 'G', 'A'], alto: 96, pista: 'El ARN no tiene T.' }, 'A con U, C con G y T con A.')],
    ['Leer de tres en tres',
      xpMira('dibujo', 'Segunda idea: el ribosoma lee **tripletas**, los codones.', { dib: codones, v: { g: 0, r: 0, a1: 0, a2: 0, a3: 0, j: 0 }, alto: 208 }, [
        ['Nueve letras de ARN son tres codones.', { g: 1 }, '$9 \\div 3 = 3$'],
        ['Cada codón indica un aminoácido.', { a1: 1 }],
        ['GAA indica ácido glutámico.', { a2: 1, r: 1 }],
        ['Y el codón GUA indica valina.', { a3: 1, r: 2 }],
        ['Unidos en fila forman la proteína: traducción.', { j: 1 }],
      ], 'Tres letras, un codón; un codón, un aminoácido.'),
      xpHaz('fichas', 'Un ARN de 18 letras. Pon cuántos codones tiene y cuántos aminoácidos indica (sin contar señales de parada).', { slots: [{ x: 110, y: 46, w: 90, et: 'codones' }, { x: 230, y: 46, w: 90, et: 'aminoácidos' }], fichas: ['6', '6', '18', '9', '54'], meta: ['6', '6'], alto: 96, pista: 'Divide entre 3; hay un aminoácido por codón.' }, '$18 \\div 3 = 6$ y uno por cada codón.')],
    ['Cuando cambia una letra',
      xpMira('dibujo', 'Tercera idea: una **mutación** puede no hacer nada o cambiarlo todo.', { dib: mutacion, v: { a: 0, b: 0, q: 0, d: 0, e: 0, f: 0 }, alto: 232 }, [
        ['GAA y GAG indican lo mismo: la proteína no cambia.', { a: 1 }],
        ['GUA indica otro: puede cambiar.', { b: 1 }],
        ['Si se quita o agrega una letra, todo se corre.', { q: 1 }],
        ['Como leer con los espacios mal puestos.', { d: 1, e: 1 }],
        ['Por eso quitar una suele ser peor que cambiar una.', { f: 1 }],
      ], 'Cambiar una letra afecta un codón; quitar una, todos los que siguen.'),
      xpHaz('hoja', 'Subraya el cambio que **más** puede dañar la proteína.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cambiar GAA por GAG'], ['Quitar la segunda letra del gen'], ['Cambiar una letra del último codón']], pista: 'Ese afecta un solo codón.' }, 'Quitarla corre todos los grupos desde el comienzo.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'ADN: C T T. Pon su ARN y el aminoácido (GAA: glutámico, GUA: valina).', { slots: [{ x: 110, y: 46, w: 90, et: 'ARN' }, { x: 230, y: 46, w: 110, et: 'aminoácido' }], fichas: ['GAA', 'glutámico', 'GTT', 'valina', 'GUA'], meta: ['GAA', 'glutámico'], alto: 96, pista: 'C con G y T con A.' }, 'CTT se copia GAA, que indica ácido glutámico.')],
  ], 'Copiar, leer de a tres y cuidar las letras.');
}
;
//#archivo js/explora-icf-cn-2-pasos.js
// Preicfes · Ciencias Naturales, mundo 2 «Célula y Organismos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB, n = x => Math.round(x * 100) / 100;

  // Microscopio y lo que se ve en el ocular: k = 0 nada, 1 célula animal, 2 célula vegetal; r1, r2: rótulos.
  const ocular = (v, K) => {
    const cx = 236, cy = 92;
    let s = X.microscopio(78, 168, 1.05) + `<path d="M96 52 L${cx - 60} ${cy - 30} M96 64 L${cx - 60} ${cy + 30}" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" opacity=".7"/>` +
      `<circle cx="${cx}" cy="${cy}" r="70" fill="#000" opacity=".25" filter="url(#xlb-sombra)"/><circle cx="${cx}" cy="${cy}" r="66" fill="#f6f3e8" stroke="#2f3539" stroke-width="6"/>`;
    if (v.k === 1) s += X.celula(cx - 4, cy, 44, 'animal');
    if (v.k === 2) s += X.celula(cx, cy, 44, 'vegetal');
    if (v.r1) s += X.rot(cx, 182, v.r1, 'oscuro');
    if (v.r2) s += X.rot(cx + 46, 22, v.r2, 'oscuro');
    if (v.r3) s += X.rot(78, 22, v.r3);
    return X.foto(s, 200, 'lab');
  };
  // Dos vasos con sal disuelta: a y b granos, nivel na y nb.
  const granos = (x, y, h, nivel, cant) => {
    const ly = y - 3 - (h - 10) * nivel;
    return Array.from({ length: cant }, (_, i) => `<circle cx="${n(x - 24 + ((i * 29) % 48))}" cy="${n(ly + 8 + ((i * 17) % Math.max(6, y - ly - 14)))}" r="2.6" fill="#ffffff" stroke="#8aa9b8" stroke-width=".7"/>`).join('');
  };
  const concentra = (v, K) => X.foto(X.vaso(96, 166, 74, 96, v.na ?? 0.7, 'agua') + granos(96, 166, 96, v.na ?? 0.7, v.a || 0) +
    X.vaso(244, 166, 74, 96, v.nb ?? 0.7, 'agua') + granos(244, 166, 96, v.nb ?? 0.7, v.b || 0) +
    (v.ra ? X.rot(96, 188, v.ra) : '') + (v.rb ? X.rot(244, 188, v.rb) : '') + (v.t ? X.rot(170, 24, v.t, 'oscuro') : ''), 200, 'lab');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const tope = x => Math.max(0, Math.min(1, x));
  // Un glóbulo rojo: el agua entra y sale a la vez; r es su tamaño, e y s cuánta agua entra y sale.
  const globulo = (v, K) => {
    const r = v.r, le = 12 + 66 * v.e, ls = 12 + 66 * v.s;
    // Afuera, con a = 6, la misma cantidad de sal por área que adentro: 22 puntos alrededor.
    const fuera = [];
    [36, 66, 126, 150].forEach((y, j) => [24, 60, 96, 132, 168, 204, 240, 276, 312].forEach((x, i) => { if (Math.hypot(x - 170, y - 96) > 69) fuera.push([x + ((i + j) % 3 - 1) * 4, y, (i * 7 + j * 5) % 26]); }));
    let h = fuera.sort((a, b) => a[2] - b[2] || a[0] - b[0]).slice(0, Math.round(v.a / 6 * 22)).map(([x, y]) => K.c(x, y, 4.5, 'fk')).join('');
    h += K.c(170, 96, r, 'ff') + [[-18, -12], [14, -18], [0, 4], [-14, 18], [20, 12], [2, -28]].map(([x, y]) => K.c(170 + x, 96 + y, 4.5, 'fk')).join('') + K.f(v.ref, K.c(170, 96, 46, 'fn d'));
    h += K.f(tope(v.e * 3), VV.flecha(165 - r - le, 96, 165 - r, 96, 'la gr', { fluye: true })) + K.f(tope(v.s * 3), VV.flecha(175 + r, 96, 175 + r + ls, 96, 'lg gr', { fluye: true }));
    h += VV.barra(24, 178, 130, 11, v.e, 'fa', 'agua que entra') + VV.barra(186, 178, 130, 11, v.s, 'fg', 'agua que sale');
    return h + K.t(170, 20, ['', 'el agua va y viene', 'afuera: menos sal', 'se hincha', 'suero: igual sal', 'queda como estaba'][Math.round(v.k)], 'ta') + K.t(170, 214, 'los puntos son sal', 's tm');
  };
  // El riñón guarda o suelta agua para que la sangre quede en su punto (c: de aguada −1 a concentrada 1).
  const rinon = (v, K) => {
    const a = 108 * v.a, u = 108 * v.u;
    let h = K.t(66, 26, 'sangre', 's tf') + K.t(276, 26, 'orina', 's tg') + K.r(24, 36, 84, 114, 'fn', 10) + K.r(27, 147 - a, 78, a, 'ff', 6);
    h += [[14, .12], [40, .3], [62, .16], [24, .5], [52, .6], [68, .44], [12, .76], [36, .84], [58, .78], [68, .9]].map(([x, f]) => K.c(30 + x, 145 - a * f * 0.96, 3.5, 'fk')).join('');
    h += `<path class="xf fv" d="M152 60 C202 50 214 142 160 138 C132 136 144 118 158 110 C170 102 166 90 154 88 C132 82 132 66 152 60 Z"/>` + K.t(170, 160, 'riñón', 's tm');
    h += K.r(240, 36, 72, 114, 'fn', 10) + K.f(0.22 + 0.78 * v.osc, K.r(243, 147 - u, 66, u, 'fG', 6));
    h += K.f(v.g, VV.flecha(144, 124, 111, 124, 'la gr', { fluye: true })) + K.f(v.s, VV.flecha(202, 96, 236, 96, 'lg gr', { fluye: true }));
    h += K.l(60, 188, 280, 188, 'lm') + K.l(170, 179, 170, 197, 'lo gr') + VV.punto(170 + 100 * v.c, 188, 'fA', 7) + K.t(60, 212, 'aguada', 's tm') + K.t(170, 212, 'justa', 's to') + K.t(276, 212, 'concentrada', 's tm');
    return h + K.f(v.h, VV.chip(170, 235, 'homeostasis', 'fo'));
  };
  // Una célula se vuelve dos con el mismo libro; cada una enciende una receta distinta.
  const recetas = (v, K) => {
    const cel = (x, lit, tono) => K.c(x, 92, 54, 'fv') + [0, 1, 2, 3, 4].map(i => K.r(x - 26, 66 + i * 12, 52, 8, 'fc', 4)).join('') + K.f(lit[1], K.r(x - 26, 66 + lit[0] * 12, 52, 8, tono, 4));
    const xa = 170 - 82 * v.s, xb = 170 + 82 * v.s;
    let h = cel(xa, [1, v.p], 'fG') + cel(xb, [3, v.q], 'fF') + K.f(1 - tope(v.s * 3), K.t(170, 168, 'una sola célula', 's tm'));
    h += K.f(v.o, VV.flecha(12, 82, 58, 82, 'lg gr', { fluye: true }) + VV.flecha(328, 106, 282, 106, 'lf gr', { fluye: true }));
    h += K.f(tope(v.s * 2 - 1), K.t(88, 166, 'piel', '') + K.t(252, 166, 'ojo', ''));
    h += K.f(v.p, VV.onda(50, 180, 76, 4, 25, 0, 'lg gr') + VV.onda(50, 192, 76, 4, 25, 0.5, 'lg gr') + VV.chip(88, 216, 'queratina', 'fg'));
    h += K.f(v.q, VV.particulas(214, 172, 76, 28, 9, { tono: 'fF', r: 4, a: 8 }) + VV.chip(252, 216, 'pigmentos', 'ff'));
    return h + K.f(v.m, VV.chip(170, 20, 'mismo ADN', 'fa'));
  };

  xpAmplia('icf-cn-celula-1', {
    conecta: 'icf-cn-indaga-2',
    desde: [
      ['Desde cero: qué es una célula',
        xpMira('dibujo', 'Todo ser vivo está hecho de **células**. Son tan pequeñas que para verlas hace falta un microscopio.', { dib: ocular, v: { k: 0 }, alto: 200 }, [
          ['En la lección de datos viste que se concluye solo con lo que se observa y se mide.', { r3: 'microscopio' }],
          ['Al microscopio, una muestra de mejilla deja ver formas redondeadas: células.', { k: 1 }],
          ['La célula es la pieza más pequeña que está viva, como un ladrillo en una casa.', { k: 1 }],
          ['La envuelve la membrana, una bolsa fina que escoge qué entra y qué sale.', { k: 1, r1: 'membrana' }],
          ['Adentro, el núcleo guarda las instrucciones de la célula.', { k: 1, r1: 'membrana', r2: 'núcleo' }],
          ['Las de las plantas tienen además una pared dura por fuera, como una caja.', { k: 2, r1: 'pared + membrana', r2: 'núcleo' }],
        ], 'La célula es la unidad viva: membrana que escoge, núcleo que manda y, en plantas, pared.'),
        xpHaz('hoja', 'Cada parte tiene su oficio. Subraya la parte que **escoge** qué entra y qué sale de la célula.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El núcleo'], ['La membrana'], ['La pared de las plantas']], pista: 'Esa parte guarda instrucciones o solo da firmeza. Busca la bolsa que deja pasar unas cosas y otras no.' }, 'La membrana es la puerta: deja pasar unas sustancias y otras no.')],
      ['Desde cero: qué es estar concentrado',
        xpMira('dibujo', 'Para entender cómo se mueve el agua hacen falta tres palabras: **soluto**, **solvente** y **concentración**.', { dib: concentra, v: { a: 0, b: 0, na: 0.7, nb: 0.7 }, alto: 200 }, [
          ['Se echa sal en agua: la sal es el soluto y el agua, el solvente.', { a: 8, ra: 'sal en agua' }],
          ['Concentración es cuánta sal hay en cada porción de agua.', { a: 8, ra: '8 granos' }],
          ['Al lado, la misma sal en la mitad del agua.', { a: 8, b: 8, nb: 0.35, ra: '8 granos', rb: '8 granos' }],
          ['Esa está más concentrada, como un jugo cargado.', { a: 8, b: 8, nb: 0.35, ra: 'menos concentrada', rb: 'más concentrada' }],
          ['La de la izquierda es como un jugo aguado.', { a: 8, b: 8, nb: 0.35, ra: 'menos concentrada', rb: 'más concentrada' }],
          ['La membrana deja pasar el agua, casi no la sal: eso decide hacia dónde va.', { a: 8, b: 8, nb: 0.35, t: 'pasa el agua, no la sal' }],
        ], 'Más soluto en la misma agua, o el mismo soluto en menos agua: más concentrado.'),
        xpHaz('hoja', 'Subraya el vaso **más concentrado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['200 mL de agua con 2 cucharadas de sal'], ['100 mL de agua con 2 cucharadas de sal'], ['200 mL de agua con 1 cucharada de sal']], pista: 'Compara cuánta sal le toca a cada porción de agua, no solo cuánta sal hay.' }, 'La misma sal en menos agua: le toca más a cada porción.')],
    ],
    despues: [
      ['Más difícil: el agua no se detiene',
        xpMira('dibujo', 'Un paso más: el agua cruza la membrana **en los dos sentidos**. Lo que cuenta es hacia dónde pasa más.', { dib: globulo, v: { e: 0, s: 0, a: 6, r: 46, ref: 0, k: 0 }, alto: 222 }, [
          ['El agua entra y sale todo el tiempo de cada célula.', { e: 0.5, s: 0.5, k: 1 }],
          ['Agua pura en la sangre: afuera queda menos concentrado.', { a: 1, k: 2 }],
          ['Entra mucha más agua de la que sale: el glóbulo se hincha.', { e: 1, s: 0.25, r: 62, k: 3 }],
          ['Con igual concentración, entra tanta como sale.', { a: 6, e: 0.5, s: 0.5, r: 46, k: 4 }],
          ['La célula ni se hincha ni se arruga: queda como estaba.', { ref: 1, k: 5 }],
        ], 'Con igual concentración el agua sigue pasando, pero entra tanta como sale.'),
        xpHaz('hoja', 'Unas fresas picadas se dejan con mucho azúcar encima y sueltan jugo. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El azúcar entra a las fresas y las infla.'], ['Afuera quedó más concentrado: sale agua de sus células.'], ['El azúcar rompe la pared y la derrite.']], pista: '¿Dónde quedó más soluto: dentro de la fresa o en el azúcar de afuera?' }, 'El agua va hacia lo más concentrado: sale de la fresa.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un estudiante afirma: «una tajada de zanahoria en agua muy salada gana masa». El examen pregunta si tiene razón y **por qué**.', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque la sal entra y la hace pesar más.'], ['Sí, porque el agua siempre entra a las células.'], ['No, porque pierde agua: afuera está más concentrado.'], ['No, porque la membrana no deja pasar el agua.']] }, [
        ['Decide tú primero: más sal afuera, el agua sale. Pierde masa.', {}],
        ['Esta suena científica, pero la sal casi no cruza.', { luz: [0], nota: { 0: 'razón falsa' } }],
        ['Esta dice «siempre»: depende de dónde hay más soluto.', { luz: [1], nota: { 1: 'absoluto' } }],
        ['Esta dice «No», pero su razón es falsa: el agua sí pasa.', { luz: [3], nota: { 3: 'buen no, mal porqué' } }],
        ['Esta tiene la conclusión y la razón correctas.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Decide el Sí o el No con tu cuenta y luego revisa que el «porque» sea cierto.'),
      xpHaz('hoja', 'Trozos de mango deshidratado pasan la noche en agua de la llave. Alguien dice que se hinchan. ¿Tiene razón?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Sí, porque dentro del mango hay más azúcar y el agua entra.'], ['Sí, porque el agua gasta energía para entrar.'], ['No, porque el agua sale hacia donde hay menos azúcar.'], ['No, porque el mango seco ya no tiene células.']], pista: 'Mira dónde hay más soluto, y si la razón dice algo que no es cierto.' }, 'Adentro está más concentrado: el agua entra sin gastar energía.')],
    cierre: 'Membrana que escoge, agua que va a lo más concentrado, energía para ir en contra y pared que aguanta.',
  });

  // Niveles: célula, tejido, órgano, sistema y organismo (k cuántos se ven).
  const corazon = (x, y, s) => `<path d="M${n(x)} ${n(y + 16 * s)} C${n(x - 22 * s)} ${n(y)} ${n(x - 18 * s)} ${n(y - 18 * s)} ${n(x - 6 * s)} ${n(y - 14 * s)} C${n(x - 2 * s)} ${n(y - 13 * s)} ${n(x)} ${n(y - 10 * s)} ${n(x)} ${n(y - 8 * s)} C${n(x)} ${n(y - 10 * s)} ${n(x + 2 * s)} ${n(y - 13 * s)} ${n(x + 6 * s)} ${n(y - 14 * s)} C${n(x + 18 * s)} ${n(y - 18 * s)} ${n(x + 22 * s)} ${n(y)} ${n(x)} ${n(y + 16 * s)}Z" fill="url(#xlb-l-rojo)" stroke="#8b1222" stroke-width="1.2"/>` +
    `<path d="M${n(x - 8 * s)} ${n(y - 6 * s)} q4 -4 8 -2" stroke="#fff" stroke-opacity=".5" fill="none"/>`;
  const tejido = (x, y) => [0, 1, 2].flatMap(i => [0, 1, 2].map(j => `<rect x="${n(x - 24 + i * 16)}" y="${n(y - 24 + j * 16)}" width="15" height="15" rx="4" fill="url(#xlb-celula)" stroke="#b5527d" stroke-width=".8"/><circle cx="${n(x - 16.5 + i * 16)}" cy="${n(y - 16.5 + j * 16)}" r="2.6" fill="url(#xlb-nucleo)"/>`)).join('');
  const sistema = (x, y) => `<path d="M${x} ${y - 26} C${x + 30} ${y - 26} ${x + 30} ${y + 30} ${x} ${y + 30} C${x - 30} ${y + 30} ${x - 30} ${y - 26} ${x} ${y - 26}" stroke="#c0392b" stroke-width="3" fill="none"/>` +
    `<path d="M${x - 4} ${y - 30} C${x - 36} ${y - 34} ${x - 36} ${y + 36} ${x - 4} ${y + 34}" stroke="#2949b8" stroke-width="2.4" fill="none" opacity=".85"/>` + corazon(x, y, 0.9);
  const niveles = (v, K) => {
    const P = [[36, 'célula'], [102, 'tejido'], [170, 'órgano'], [236, 'sistema'], [302, 'organismo']], k = v.k || 0;
    let s = '';
    if (k >= 1) s += X.celula(36, 100, 18, 'animal');
    if (k >= 2) s += tejido(102, 100);
    if (k >= 3) s += corazon(170, 98, 1.5);
    if (k >= 4) s += sistema(236, 98);
    if (k >= 5) s += X.persona(302, 160, 1.2, '#3f6fb5');
    for (let i = 1; i < Math.min(k, 5); i++) s += X.flecha(P[i - 1][0] + 22, 150, P[i][0] - 22, 150);
    P.slice(0, k).forEach(([x, t]) => { s += X.rot(x, 182, t); });
    if (v.t) s += X.rot(170, 24, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-celula-2', {
    conecta: 'icf-cn-celula-1',
    desde: [
      ['Desde cero: de la célula al cuerpo',
        xpMira('dibujo', 'Un cuerpo tiene billones de células, pero no están revueltas: se organizan por **niveles**, de lo más pequeño a lo más grande.', { dib: niveles, v: { k: 0 }, alto: 200 }, [
          ['En la lección de transporte viste que cada célula toma y saca sustancias por su membrana.', { k: 1 }],
          ['Muchas células parecidas juntas forman un tejido, como ladrillos en un muro.', { k: 2 }],
          ['Varios tejidos forman un órgano, como el corazón.', { k: 3 }],
          ['Órganos que trabajan juntos forman un sistema: corazón, venas y arterias.', { k: 4 }],
          ['Todos los sistemas juntos forman el organismo: tú.', { k: 5 }],
          ['Mantener estable el interior de todo eso se llama homeostasis.', { k: 5, t: 'homeostasis = estable por dentro' }],
        ], 'Célula, tejido, órgano, sistema y organismo: cada nivel está hecho del anterior.'),
        xpHaz('hoja', 'Pon al margen el nivel de cada cosa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['sistema', 'órgano', 'tejido'], meta: [1, 2, 0], paras: [['El estómago'], ['Una capa de células del músculo'], ['Boca, estómago e intestinos trabajando juntos']], pista: 'Alguno no va ahí: ¿es una capa de células, una pieza o un equipo de piezas?' }, 'Capa de células: tejido. Pieza: órgano. Equipo: sistema.')],
    ],
    despues: [
      ['Más difícil: el riñón y el agua',
        xpMira('dibujo', 'Un caso que mezcla esta lección con la anterior: el riñón cuida que la sangre no quede ni muy **aguada** ni muy **concentrada**.', { dib: rinon, v: { a: 0.65, c: 0, u: 0.3, osc: 0.5, g: 0, s: 0, h: 0 }, alto: 250 }, [
          ['Sin beber, la sangre se concentra.', { a: 0.45, c: 0.9 }],
          ['El riñón guarda agua: la orina sale poca y oscura.', { u: 0.12, osc: 1, g: 1, c: 0.35, a: 0.55 }],
          ['Con mucha agua, la sangre se diluye.', { a: 0.95, c: -0.9, g: 0 }],
          ['El riñón suelta el sobrante: orina abundante y clara.', { u: 0.85, osc: 0, s: 1, c: -0.15, a: 0.72 }],
          ['Dos respuestas opuestas para una misma meta: eso es homeostasis.', { c: 0, a: 0.65, u: 0.4, osc: 0.5, s: 0, h: 1 }],
        ], 'El riñón guarda o suelta agua para que la sangre quede con la misma concentración.'),
        xpHaz('hoja', 'Un ciclista suda dos litros y no bebe nada. Subraya lo que hace su riñón.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Suelta más agua para limpiar el cuerpo.'], ['Guarda agua: orina poca y concentrada.'], ['Deja de funcionar hasta que beba.']], pista: 'Al sudar, la sangre perdió agua. ¿Qué conviene: soltar más o guardar?' }, 'Perdió agua: el riñón la guarda para no concentrar la sangre.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se mide cada hora la temperatura de una persona que pasa de un cuarto frío a uno caliente. ¿Qué serie muestra que **mantiene el equilibrio**?', { letras: ['A', 'B', 'C', 'D'], paras: [['36.5 → 33.0 → 39.0 °C'], ['36.5 → 36.7 → 36.6 °C'], ['36.5 → 37.5 → 38.5 °C'], ['La misma del cuarto en cada hora']] }, [
        ['Homeostasis no es que nada cambie: es volver cerca del valor normal.', {}],
        ['Esta sigue al cuarto: baja con el frío y sube con el calor.', { luz: [0], nota: { 0: 'sigue al ambiente' } }],
        ['Esta sube y no vuelve: el equilibrio se perdió.', { luz: [2], nota: { 2: 'no vuelve' } }],
        ['Esta confunde el cuerpo con el aire del cuarto.', { luz: [3], nota: { 3: 'otra cosa' } }],
        ['Esta cambia muy poco y se queda cerca de 36.5: es la respuesta.', { luz: [1], nota: { 1: 'equilibrio' } }],
      ], 'En las series busca la que se queda cerca de su valor aunque el ambiente cambie.'),
      xpHaz('hoja', 'La temperatura de un lagarto sube y baja con la del sol; la de un perro casi no cambia. ¿Qué lo explica?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['El perro regula su temperatura por dentro; el lagarto depende del ambiente.'], ['El lagarto no tiene células.'], ['El perro no tiene sangre.'], ['Los dos regulan su temperatura de la misma forma.']], pista: 'Hay opciones falsas sobre el cuerpo o que contradicen lo que dice la pregunta. ¿Quién se mantiene estable?' }, 'El perro mantiene su temperatura; el lagarto usa el sol.')],
    cierre: 'Células en niveles, un interior que vuelve a su valor y sistemas que trabajan en equipo.',
  });

  // Célula con núcleo y la doble hélice del ADN al lado (k: 0 hélice, 1 letras, 2 gen, 3 proteína).
  const BASE = 'ATGCGTACCATG', PAR = { A: 'T', T: 'A', G: 'C', C: 'G' }, COL = { A: '#e2544a', T: '#f2c230', G: '#3fb56a', C: '#3f8ee0' };
  const helice = (v, K) => {
    const k = v.k || 0, x0 = 150, dx = 15, yc = 92, A = 34;
    let s = X.celula(66, 96, 44, 'animal') + `<path d="M74 86 L${x0 - 6} 46 M74 108 L${x0 - 6} 140" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" opacity=".8"/>` +
      `<rect x="${x0 - 8}" y="40" width="${dx * 12 + 10}" height="106" rx="10" fill="#0d1a2b" opacity=".85"/>`;
    const y1 = i => yc + A * Math.sin(i * 0.55), y2 = i => yc - A * Math.sin(i * 0.55);
    for (let i = 0; i < 12; i++) {
      const x = x0 + 4 + i * dx, a = y1(i), b = y2(i), m = (a + b) / 2, B = BASE[i];
      if (Math.abs(a - b) < 8) continue;
      s += `<line x1="${n(x)}" y1="${n(a)}" x2="${n(x)}" y2="${n(m)}" stroke="${COL[B]}" stroke-width="5"/><line x1="${n(x)}" y1="${n(m)}" x2="${n(x)}" y2="${n(b)}" stroke="${COL[PAR[B]]}" stroke-width="5"/>`;
      const letra = (y, L) => `<text x="${n(x)}" y="${n(y)}" fill="${COL[L]}" font-size="9" font-weight="700" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">${L}</text>`;
      if (k >= 1) s += letra(Math.max(a, b) + 13, a > b ? B : PAR[B]) + letra(Math.min(a, b) - 6, a > b ? PAR[B] : B);
    }
    const tira = f => `<polyline points="${Array.from({ length: 45 }, (_, j) => { const i = j / 4; return `${n(x0 + 4 + i * dx)},${n(f(i))}`; }).join(' ')}" stroke="url(#xlb-metal)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    s += tira(y1) + tira(y2);
    if (k >= 2) s += `<path d="M${x0 + 2} 34 v-6 h${dx * 6} v6" stroke="#ffe25a" stroke-width="2" fill="none"/>` + X.rot(x0 + 2 + dx * 3, 22, 'un gen = una receta', 'oscuro');
    if (k >= 3) s += [0, 1, 2, 3, 4, 5].map(j => `<circle cx="${n(x0 + 10 + j * 22)}" cy="170" r="8" fill="${['#e2544a', '#3fb56a', '#3f8ee0', '#f2c230', '#c79bf0', '#e2544a'][j]}" stroke="#1d2328" stroke-width=".8"/>`).join('') + X.rot(x0 + 64, 192, 'proteína: aminoácidos en fila');
    if (v.r) s += X.rot(66, 168, v.r);
    return X.foto(s, 206, 'lab');
  };

  xpAmplia('icf-cn-celula-3', {
    conecta: 'icf-cn-celula-1',
    desde: [
      ['Desde cero: un recetario en cada célula',
        xpMira('dibujo', 'En el núcleo hay una molécula larguísima, el **ADN**. Es como un libro de recetas que dice qué fabricar y cómo.', { dib: helice, v: { k: 0 }, alto: 206 }, [
          ['En la lección de la célula viste que el núcleo guarda las instrucciones.', { r: 'núcleo' }],
          ['Esas instrucciones son el ADN: dos tiras enrolladas como una escalera torcida.', {}],
          ['Está escrito con solo cuatro letras: A, T, G y C.', { k: 1 }],
          ['Las letras van en parejas fijas: A con T y G con C.', { k: 1 }],
          ['Un gen es un tramo del ADN: una receta para una proteína.', { k: 2 }],
          ['Las proteínas son los platos que hacen el trabajo, como la queratina del pelo.', { k: 3 }],
        ], 'ADN: el recetario. Gen: una receta. Proteína: lo que se fabrica con ella.'),
        xpHaz('hoja', 'En el ADN cada letra tiene una pareja fija. Subraya la pareja correcta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['A con G'], ['G con C'], ['T con C']], pista: 'En el ADN la A siempre va con la T. ¿Con quién queda la G?' }, 'A con T y G con C: así se arman los peldaños.')],
    ],
    despues: [
      ['Más difícil: el mismo libro, otras recetas',
        xpMira('dibujo', 'Algo que confunde: casi todas tus células tienen **el mismo ADN**. Entonces, ¿por qué una neurona no se parece a una célula de la piel?', { dib: recetas, v: { s: 0, o: 0, p: 0, q: 0, m: 0 }, alto: 232 }, [
          ['Todas vienen de una sola célula: copiaron el mismo libro.', { s: 1 }],
          ['Pero cada una abre el libro en páginas distintas.', { o: 1 }],
          ['La de la piel fabrica queratina.', { p: 1 }],
          ['La del ojo fabrica las proteínas que captan la luz.', { q: 1 }],
          ['Distintas proteínas, distinto trabajo, mismo ADN.', { m: 1 }],
        ], 'Las células de un cuerpo comparten el ADN y se diferencian por los genes que leen.'),
        xpHaz('hoja', 'Subraya lo cierto sobre una neurona y una célula del hígado de la misma persona.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tienen ADN distinto.'], ['Tienen el mismo ADN, pero leen genes distintos.'], ['La neurona no tiene ADN.']], pista: 'Las dos vienen de la misma primera célula. ¿Qué cambia entonces?' }, 'El libro es el mismo; las recetas que se leen, no.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tramo de ADN dice **TAC CGA**. Se copia a ARN y se lee. El examen pregunta qué afirmación es correcta.', { letras: ['A', 'B', 'C', 'D'], paras: [['El ARN es TAC CGA, igual al ADN.'], ['El ARN es AUG GCU e indica dos aminoácidos.'], ['El ARN es ATG GCT, con T.'], ['El ARN es AUG GCU e indica seis aminoácidos.']] }, [
        ['Haz tú la copia: T da A, A da U, C da G y G da C.', {}, '$\\text{TAC} \\to \\text{AUG} \\qquad \\text{CGA} \\to \\text{GCU}$'],
        ['Esta no copia nada: deja el ADN igual.', { luz: [0], nota: { 0: 'sin copiar' } }],
        ['Esta usa T: el ARN no tiene T, tiene U.', { luz: [2], nota: { 2: 'T en el ARN' } }],
        ['Esta cuenta letras, no codones: son 6 letras y 2 codones.', { luz: [3], nota: { 3: 'letras ≠ codones' } }],
        ['Copia bien y cuenta de tres en tres: es la respuesta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Copia letra por letra, cambia T por U y cuenta aminoácidos de tres en tres.'),
      xpHaz('hoja', 'Un tramo de ADN dice **GGA TTC**. ¿Cuál es su ARN y cuántos aminoácidos indica?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['CCT AAG, dos aminoácidos'], ['GGA UUC, dos aminoácidos'], ['CCU AAG, dos aminoácidos'], ['CCU AAG, seis aminoácidos']], pista: 'Revisa tres cosas: que cada letra cambie por su pareja, que no quede T y que cuentes de a tres.' }, 'GGA da CCU y TTC da AAG: dos codones, dos aminoácidos.')],
    cierre: 'ADN en el núcleo, copia en ARN con U, lectura de tres en tres y mismas recetas en todo el cuerpo.',
  });
}
;
//#archivo js/explora-icf-cn-3.js
// Preicfes · Ciencias Naturales, mundo 3 «Movimiento y Fuerzas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  // Gráfica posición contra tiempo: q son las posiciones de 0 a 4 s; n cuántas se ven.
  const X = t => 56 + t * 62, Y = q => 168 - q * 1.5;
  const pos = (v, K) => K.l(56, 168, 318, 168, 'lm') + K.l(56, 168, 56, 18, 'lm') + [0, 30, 60, 90].map(k => K.l(56, Y(k), 314, Y(k), 'ls') + K.t(48, Y(k) + 4, k, 's tm', 'end')).join('') + [0, 1, 2, 3, 4].map(t => K.t(X(t), 184, t, 's tm')).join('') + K.t(318, 200, 'segundos', 's tm', 'end') + K.t(60, 14, 'metros', 's tm', 'start') + K.pl(v.q.slice(0, v.n).map((q, t) => [X(t), Y(q)]), 'la gr') + v.q.slice(0, v.n).map((q, t) => K.c(X(t), Y(q), 5, 'fA')).join('') + K.t(190, 30, v.t || '', 'ta');
  // Caja con fuerzas hacia la derecha (d) y hacia la izquierda (i).
  const caja = (v, K) => K.l(20, 150, 320, 150, 'lm') + K.r(140, 100, 60, 50, 'fa', 4) + (v.d > 1 ? K.ar(200, 125, 200 + v.d, 125, 'lg gr') + K.t(204 + v.d / 2, 112, `${Math.round(v.d * 2)} N`, 's tg') : '') + (v.i > 1 ? K.ar(140, 125, 140 - v.i, 125, 'lf gr') + K.t(136 - v.i / 2, 112, `${Math.round(v.i * 2)} N`, 's tf') : '') + K.t(170, 40, v.t || '', 'ta') + K.t(170, 180, v.p || '', 's tm');
  // Torre: dos bolas que caen; y es la altura que han bajado (0 a 1).
  const torre = (v, K) => K.r(40, 30, 30, 140, 'fn', 2) + K.l(20, 172, 320, 172, 'lm') + K.c(120, 40 + v.y * 122, v.r1, 'fA') + K.c(210, 40 + v.z * 122, v.r2, 'fG') + K.t(120, 22, v.a || '', 's ta') + K.t(210, 22, v.b || '', 's tg') + K.t(170, 194, v.t || '', 's tm');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Tres viajes de 0 a 100 m en 20 s: con dos paradas (t), sin parar (u) y de regreso (r).
  const viajes = (v, K) => {
    const X = m => 40 + m * 2.6, tramos = [[0, 0], [5, 40], [9, 40], [14, 75], [16, 75], [20, 100]];
    const conParadas = t => { for (let i = 1; i < tramos.length; i++) { const [a, p] = tramos[i - 1], [b, q] = tramos[i]; if (t <= b) return p + (q - p) * (t - a) / (b - a); } return 100; };
    const via = (y, rot) => K.l(40, y, 300, y, 'lm') + K.t(40, y - 38, rot, 's tm', 'start');
    const media = y => K.f(v.m, VV.chip(298, y - 36, '5 m/s', 'fg'));
    let h = via(66, 'con dos paradas') + K.f(v.p, VV.chip(X(40), 83, 'paró', 'fc', 'tm') + VV.chip(X(75), 83, 'paró', 'fc', 'tm')) +
      VV.carro(X(conParadas(v.t)), 66, { w: 34, rueda: -v.t * 90 }) + media(66);
    h += K.f(v.b, via(132, 'sin parar') + VV.carro(X(5 * v.u), 132, { w: 34, tono: 'fg', rueda: -v.u * 90 }) + media(132));
    h += K.f(clip(v.r * 4), via(198, 'de regreso') + VV.carro(X(100 - 100 * v.r), 198, { w: 34, tono: 'ff', rueda: v.r * 1800 }) + VV.chip(276, 162, '−5 m/s', 'ff') +
      VV.flecha(X(100 - 100 * v.r) + 56, 188, X(100 - 100 * v.r) + 22, 188, 'lf gr', { fluye: v.s > 0.5 }));
    h += K.f(v.s, K.t(170, 232, 'el − dice hacia dónde va', 'tf'));
    return h + K.t(40, 216, '0 m', 's tm') + K.t(300, 216, '100 m', 's tm') + VV.num(176, 28, Math.round(v.b > 0.01 ? v.u : v.t), 's', 'ta');
  };
  // Tres carritos con la misma salida: la distancia recorrida es proporcional a la aceleración.
  const empujones = (v, K) => {
    const carril = (y, f, m, prog, d, tono, visto) => {
      const x = 92 + d * prog, largo = f * 0.6;
      let s = K.l(14, y, 326, y, 'lm') + K.t(14, y - 47, `${f} N · ${m} kg`, 's', 'start') + VV.flecha(x - 22 - largo, y - 13, x - 22, y - 13, 'lg gr', { fluye: prog > 0.02 && prog < 0.98 }) +
        VV.carro(x, y, { w: 40, tono, rueda: -prog * d * 4 });
      for (let k = 0; k < m / 10; k++) s += K.r(x - 7, y - 30 - k * 12, 16, 10, 'fc', 2);
      return K.f(visto, s + K.f(clip((prog - 0.8) * 5), VV.chip(284, y - 45, `${f / m} m/s²`, 'fg')));
    };
    return carril(66, 40, 10, v.a, 90, 'fa', 1) + carril(134, 80, 10, v.b, 180, 'fa', clip(v.b * 6)) +
      carril(202, 40, 20, v.c, 45, v.l > 0.5 ? 'ff' : 'fa', clip(v.c * 6)) + K.f(v.l, K.t(236, 191, 'como un camión lleno', 's tf')) +
      K.f(v.f, K.t(170, 234, 'F = m · a', 'B ta'));
  };
  // Tres parejas de empujones: iguales, contrarios y cada uno sobre un cuerpo distinto.
  const pares = (v, K) => {
    const par = (y, f, izq, der, dibujo) => K.f(f, dibujo + VV.flecha(146, y, 146 - 62 * f, y, 'lf gr', { fluye: true }) + VV.flecha(194, y, 194 + 62 * f, y, 'la gr', { fluye: true }) +
      K.t(110, y + 20, izq, v.o > 0.5 ? 's tf' : 's tm') + K.t(230, y + 20, der, v.o > 0.5 ? 's ta' : 's tm') +
      K.f(v.i, K.t(56, y + 5, '=', 'b', 'end') + K.t(284, y + 5, '=', 'b', 'start')));
    const bote = `<path class="xf fc" d="M146 30 L194 30 L184 48 L156 48 Z" style="stroke:var(--ink)"/>` + K.l(170, 24, 150, 56, 'lg gr') + VV.onda(40, 70, 260, 3, 40, v.i, 'la');
    const pie = K.c(170, 96, 8, 'fa') + K.l(170, 104, 166, 124, '') + K.l(166, 124, 156, 142, '') + K.l(166, 124, 182, 134, '') + K.l(182, 134, 180, 142, '') + VV.suelo(144, 40, 300);
    const cohete = `<path class="xf fa" d="M150 188 L186 188 L202 200 L186 212 L150 212 Z"/>` + VV.particulas(122, 190, 24, 20, 7, { tono: 'ff', r: 3, t: 0.45, a: 9 });
    return par(38, v.a, 'sobre el agua', 'sobre el bote', bote) + par(122, v.b, 'sobre el suelo', 'sobre el pie', pie) + par(200, v.c, 'sobre el gas', 'sobre el cohete', cohete) +
      K.f(v.o, K.t(170, 240, 'no se anulan: son dos cuerpos', 'tg'));
  };
  // La misma masa colgada de un resorte en tres lugares: el estirón es el peso.
  const resortes = (v, K) => {
    const col = (x, lugar, w, largo, visto, tono, flota) => {
      let d = `M${x} 26`;
      for (let k = 1; k <= 8; k++) d += ` L${x + (k === 8 ? 0 : k % 2 ? 8 : -8)} ${K.n(26 + (14 + largo) * k / 8)}`;
      const y = 40 + largo;
      return K.f(visto, K.l(x - 24, 24, x + 24, 24, 'gr') + `<path class="xl lm" d="${d}"/>` + `<g class="${flota ? 'xv-flota' : ''}">` + VV.bloque(x, y + 36, 56, 36, '60 kg', tono) + `</g>` +
        VV.num(x, 164, w, 'N', 'tg') + K.t(x, 188, lugar, 's tm'));
    };
    return col(58, 'Tierra', v.a > 0.02 ? Math.round(600 * v.a) : '?', 60 * v.a, 1, 'fa', false) + col(170, 'Luna', v.b > 0.02 ? Math.round(100 * v.b) : '?', 10 * v.b, v.l, 'fa', false) +
      col(282, 'lejos de todo', v.s > 0.5 ? '≈ 0' : '?', 0, v.s, 'fa', true) +
      K.f(v.u, VV.chip(104, 214, 'masa: kg', 'fa') + VV.chip(236, 214, 'peso: N', 'fg'));
  };
  // Lanzar desde una montaña muy alta: cada vez más rápido, hasta que se cae «alrededor» de la Tierra.
  const orbita = (v, K) => {
    const cx = 170, cy = 142, R = 66, r0 = 88;
    const vuelo = (grados, k, cls) => {
      if (k < 0.02) return '';
      const pts = [];
      for (let i = 0; i <= 24; i++) { const q = k * i / 24; pts.push(K.at(cx, cy, r0 - (r0 - R) * q * q, 90 - grados * q)); }
      const u = pts.at(-1);
      return K.pl(pts, cls) + K.c(u[0], u[1], 4.5, 'fk');
    };
    let h = `<circle class="xf fo" cx="${cx}" cy="${cy}" r="${R}"/>` + K.t(cx, cy + 5, 'Tierra', 'to') + K.p([[cx - 12, cy - R + 1], [cx, cy - r0 + 4], [cx + 12, cy - R + 1]], 'fc');
    h += vuelo(34, v.a, 'lm gr') + vuelo(92, v.b, 'lg gr');
    if (v.c > 0.02) h += v.c >= 0.99 ? `<circle class="xl la gr" cx="${cx}" cy="${cy}" r="${r0}"/>` : K.arc(cx, cy, r0, 90, 90 - 359 * v.c, 'la gr');
    h += K.f(v.d, `<g class="xv-orbita" style="transform-origin:${cx}px ${cy}px">${VV.punto(cx, cy - r0, 'fA', 6)}</g>`);
    h += K.f(v.n, `<g class="xv-orbita" style="transform-origin:${cx}px ${cy}px;--xd:-.35s">${K.c(cx, cy - r0, 5, 'fG')}</g>` + K.t(cx, 254, 'nave y astronauta caen juntos', 'tg'));
    return h + K.f(v.a * (1 - clip(v.b * 3)), K.t(222, 66, 'despacio', 's tm', 'start')) + K.f(v.b * (1 - clip(v.c * 3)), K.t(266, 104, 'más rápido', 's tg', 'start')) +
      K.f(v.c, K.t(cx, 24, 'órbita', 'ta'));
  };

  xpLec('icf-cn-movimiento-1', [
    ['La gráfica cuenta un viaje',
      xpMira('dibujo', 'Empecemos por la idea: la gráfica muestra **dónde está** en cada momento.', { dib: pos, v: { q: [0, 20, 40, 60, 80], n: 1, t: '' }, alto: 206 }, [
        ['A los cero segundos está en cero.', {}],
        ['Cada segundo avanza 20 metros.', { n: 5 }, '$20 \\text{ m cada segundo}$'],
        ['Una recta: la velocidad no cambia.', { t: 'constante' }],
        ['Si se queda en 40, la línea es horizontal: está quieto.', { q: [0, 20, 40, 40, 40], t: 'quieto desde 2 s' }],
        ['Si baja, se devuelve.', { q: [0, 30, 60, 40, 20], t: 'se devuelve' }],
      ], 'Recta: velocidad constante. Horizontal: quieto. Baja: se devuelve.'),
      xpHaz('hoja', 'La posición fue 0, 10, 20, 20, 20 m. Subraya lo que pasó.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Avanzó todo el tiempo.'], ['Avanzó y luego se quedó quieto.'], ['Se devolvió.']], pista: 'Mira si los números cambian al final.' }, 'De 20 a 20 no cambia: quieto.')],
    ['Más rápido o más lento',
      xpMira('dibujo', 'Segunda idea: la **inclinación** es la velocidad.', { dib: pos, v: { q: [0, 10, 20, 30, 40], n: 5, t: '10 m/s' }, alto: 206 }, [
        ['Diez metros por segundo: poca inclinación.', {}],
        ['Veinte metros por segundo: más empinada.', { q: [0, 20, 40, 60, 80], t: '20 m/s' }],
        ['Si cada segundo avanza más, la línea se curva.', { q: [0, 5, 20, 45, 80], t: 'acelera' }],
        ['Avanza 5, 15, 25 y 35: gana 10 cada vez.', {}, '$15 - 5 = 25 - 15 = 10$'],
        ['Eso es acelerar: cambiar la velocidad.', {}],
      ], 'Velocidad: cuánto cambia la posición. Aceleración: cuánto cambia la velocidad.'),
      xpHaz('fichas', 'Un carro pasa de 12 a 20 m/s en 4 s. Pon cuánto cambió la velocidad y la aceleración.', { slots: [{ x: 110, y: 46, w: 90, et: 'cambio (m/s)' }, { x: 230, y: 46, w: 90, et: 'm/s cada s' }], fichas: ['8', '2', '32', '5', '3'], meta: ['8', '2'], alto: 96, pista: 'Resta las velocidades y reparte en 4 segundos.' }, '$20 - 12 = 8$ y $8 \\div 4 = 2$.')],
    ['Media y signo',
      xpMira('dibujo', 'Tercera idea: la **media** mira todo el viaje y el **signo**, el sentido.', { dib: viajes, v: { t: 0, u: 0, b: 0, m: 0, p: 0, r: 0, s: 0 }, alto: 240 }, [
        ['La media es toda la distancia entre todo el tiempo.', { t: 20, m: 1 }, '$100 \\div 20 = 5$'],
        ['Sin parar da lo mismo.', { b: 1, u: 20 }, '$100 \\div 20 = 5$'],
        ['Por eso la media no cuenta las paradas.', { p: 1 }],
        ['De regreso la velocidad es −5.', { r: 1 }],
        ['El menos indica el sentido, no que vaya despacio.', { s: 1 }],
      ], 'Media: total entre total. Signo: hacia dónde.'),
      xpHaz('fichas', 'Una ciclista hace 30 km en 2 horas, con una parada de media hora incluida. Pon su velocidad media y la que llevó mientras rodaba.', { slots: [{ x: 110, y: 46, w: 90, et: 'media (km/h)' }, { x: 230, y: 46, w: 90, et: 'rodando' }], fichas: ['15', '20', '12', '60', '17'], meta: ['15', '20'], alto: 96, pista: 'La media usa las 2 horas; rodando fue hora y media.' }, '$30 \\div 2 = 15$ y $30 \\div 1.5 = 20$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Dos gráficas de posición se cruzan a los 3 s. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A los 3 s están en el mismo lugar.'], ['A los 3 s van igual de rápido.'], ['Chocan y se detienen.']], pista: 'El eje vertical es la posición.' }, 'El cruce es la misma posición, no la misma velocidad.')],
  ], 'Lee el eje, mira la inclinación y separa media, signo y lugar.');

  xpLec('icf-cn-movimiento-2', [
    ['Juntar las fuerzas',
      xpMira('dibujo', 'Empecemos por la idea: importa la **fuerza neta**, la que resulta de juntar todas.', { dib: caja, v: { d: 30, i: 0, t: '', p: '' }, alto: 196 }, [
        ['Sesenta newtons hacia la derecha.', { t: 'neta: 60 N' }],
        ['El piso frena con veinte: se restan.', { i: 10, t: 'neta: 40 N' }, '$60 - 20 = 40$'],
        ['Si frena con sesenta, la neta es cero.', { i: 30, t: 'neta: 0 N' }, '$60 - 60 = 0$'],
        ['Con neta cero no cambia su movimiento.', { p: 'quieta sigue quieta; si iba, sigue igual' }],
        ['No quiere decir que no haya fuerzas.', {}],
      ], 'Mismo sentido se suma; contrario se resta. Neta cero: no cambia.'),
      xpHaz('dibujo', 'Empujan con 80 N a la derecha. Mueve el roce hasta que la neta sea **30 N**.', { dib: (v, K) => caja({ d: 40, i: v.r / 2, t: `neta: ${80 - v.r} N` }, K), v: { r: 10 }, metas: { r: 50 }, alto: 240, manijas: [{ k: 'r', min: 0, max: 80, paso: 10, et: 'roce (N)' }], lee: v => `$80 - ${v.r} = ${80 - v.r}$`, dice: () => 'El roce va en sentido contrario.' }, '$80 - 50 = 30$.')],
    ['Fuerza, masa y aceleración',
      xpMira('dibujo', 'Segunda idea: la aceleración es la fuerza neta **repartida** en la masa.', { dib: empujones, v: { a: 0, b: 0, c: 0, l: 0, f: 0 }, alto: 244 }, [
        ['Cuarenta newtons sobre diez kilos.', { a: 1 }, '$40 \\div 10 = 4$'],
        ['El doble de fuerza: el doble de aceleración.', { b: 1 }, '$80 \\div 10 = 8$'],
        ['El doble de masa: la mitad.', { c: 1 }, '$40 \\div 20 = 2$'],
        ['Por eso un camión lleno arranca lento.', { l: 1 }],
        ['Se escribe: fuerza neta igual a masa por aceleración.', { f: 1 }, '$F = m \\cdot a$'],
      ], 'Más fuerza, más aceleración; más masa, menos.'),
      xpHaz('fichas', 'Fuerza neta 90 N, masa 30 kg. Pon la aceleración, y la que habría con 60 kg.', { slots: [{ x: 110, y: 46, w: 90, et: 'con 30 kg' }, { x: 230, y: 46, w: 90, et: 'con 60 kg' }], fichas: ['3', '1.5', '6', '2 700', '60'], meta: ['3', '1.5'], alto: 96, pista: 'Divide la fuerza entre la masa.' }, '$90 \\div 30 = 3$ y $90 \\div 60 = 1.5$.')],
    ['Fuerzas por pares',
      xpMira('dibujo', 'Tercera idea: si empujas algo, te **empuja** igual y al contrario.', { dib: pares, v: { a: 0, b: 0, c: 0, i: 0, o: 0 }, alto: 248 }, [
        ['Empujas el agua y ella empuja el bote.', { a: 1 }],
        ['Caminar es que el suelo te empuje.', { b: 1 }],
        ['El cohete sube porque el gas lo empuja.', { c: 1 }],
        ['Son iguales y contrarias.', { i: 1 }],
        ['No se anulan: actúan sobre objetos distintos.', { o: 1 }],
      ], 'Acción y reacción: iguales, contrarias y sobre cuerpos distintos.'),
      xpHaz('hoja', 'Pateas un balón. Subraya la **pareja** de esa fuerza.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El peso del balón'], ['El balón empuja tu pie'], ['El roce del pasto']], pista: 'Debe ser entre los mismos dos: pie y balón.' }, 'Pie y balón se empujan mutuamente.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un tren va recto a 70 km/h sin cambiar. Subraya lo cierto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['No actúa ninguna fuerza.'], ['La del motor es mayor que el roce.'], ['Las fuerzas se equilibran: la neta es cero.']], pista: 'Su movimiento no cambia. ¿Qué dice eso de la neta?' }, 'Velocidad constante: neta cero, aunque haya fuerzas.')],
  ], 'Junta las fuerzas, reparte en la masa y busca la pareja.');

  xpLec('icf-cn-movimiento-3', [
    ['Caer igual',
      xpMira('dibujo', 'Empecemos por la idea: sin aire, **todo cae igual**.', { dib: torre, v: { y: 0, z: 0, r1: 9, r2: 14, a: '1 kg', b: '3 kg', t: '' }, alto: 202 }, [
        ['Dos bolas de masa distinta.', {}],
        ['Se sueltan al tiempo…', { y: 0.5, z: 0.5 }],
        ['…y llegan al tiempo.', { y: 1, z: 1, t: 'llegan juntas' }],
        ['Cada segundo ganan unos 10 m/s.', { t: '10, 20, 30 m/s' }, '$10 \\to 20 \\to 30$'],
        ['En el aire una pluma se demora: el aire la frena.', { t: '' }],
      ], 'Sin aire, la masa no cambia la caída: unos 10 m/s más cada segundo.'),
      xpHaz('fichas', 'Se suelta una piedra. Pon su velocidad a los 2 y a los 5 segundos (10 m/s más cada segundo).', { slots: [{ x: 110, y: 46, w: 90, et: 'a los 2 s' }, { x: 230, y: 46, w: 90, et: 'a los 5 s' }], fichas: ['20', '50', '10', '12', '25'], meta: ['20', '50'], alto: 96, pista: 'Empieza en cero y gana 10 en cada segundo.' }, '$2 \\cdot 10$ y $5 \\cdot 10$.')],
    ['Masa y peso',
      xpMira('dibujo', 'Segunda idea: la **masa** es materia; el **peso**, la fuerza con que te atraen.', { dib: resortes, v: { a: 0, l: 0, b: 0, s: 0, u: 0 }, alto: 232 }, [
        ['En la Tierra, 60 kilos y 600 newtons.', { a: 1 }, '$60 \\cdot 10 = 600$'],
        ['En la Luna, la misma masa.', { l: 1 }],
        ['Pero pesa seis veces menos.', { b: 1 }, '$600 \\div 6 = 100$'],
        ['Lejos de todo, la masa sigue ahí.', { s: 1 }],
        ['Kilogramos para masa; newtons para peso.', { u: 1 }],
      ], 'La masa no cambia de lugar a lugar; el peso, sí.'),
      xpHaz('fichas', 'Una roca de 12 kg pesa 120 N en la Tierra. En la Luna, pon su masa y su peso.', { slots: [{ x: 110, y: 46, w: 90, et: 'masa (kg)' }, { x: 230, y: 46, w: 90, et: 'peso (N)' }], fichas: ['12', '20', '2', '120', '720'], meta: ['12', '20'], alto: 96, pista: 'La masa no cambia; el peso es la sexta parte.' }, 'Masa 12 kg y peso $120 \\div 6 = 20$ N.')],
    ['Orbitar es caer',
      xpMira('dibujo', 'Tercera idea: una **órbita** es caer mientras se avanza de lado.', { dib: orbita, v: { a: 0, b: 0, c: 0, d: 0, n: 0 }, alto: 262 }, [
        ['Toda bola lanzada cae.', { a: 1 }],
        ['Con más velocidad llega más lejos.', { b: 1 }],
        ['Si va muy rápido, el suelo se curva al mismo ritmo.', { c: 1 }],
        ['Cae siempre, pero no llega.', { d: 1 }],
        ['Por eso flotan los astronautas: caen con su nave.', { n: 1 }],
      ], 'La Luna sí cae: cae alrededor de la Tierra.'),
      xpHaz('hoja', '¿Por qué flota una astronauta en la estación? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Allá no hay gravedad.'], ['No tiene masa.'], ['Cae junto con la estación.']], pista: 'La gravedad llega hasta allá y la masa no se pierde.' }, 'Ella y la estación caen a la vez.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se sueltan al tiempo, en el vacío, un tornillo y un papel. Subraya lo que ocurre.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Llegan al tiempo.'], ['Llega antes el tornillo.'], ['El papel flota.']], pista: 'En el vacío no hay aire que frene al papel.' }, 'Sin aire, caen igual.')],
  ], 'Caer igual, pesar distinto y orbitar cayendo.');
}
;
//#archivo js/explora-icf-cn-3-pasos.js
// Preicfes · Ciencias Naturales, mundo 3 «Movimiento y Fuerzas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB, n = x => Math.round(x * 100) / 100;
  const txt = (x, y, s, c = '#1d2328', t = 10) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${t}" font-weight="600" style="text-anchor:middle;font-family:Jost,system-ui,sans-serif">${s}</text>`;

  // Una calle con marcas cada 10 m, una persona en la posición p (m) y un cronómetro.
  const calle = (v, K) => {
    const xm = m => 34 + m * 5.4, p = v.p || 0;
    let s = `<rect x="0" y="150" width="340" height="16" fill="#8d8f8f"/><path d="M0 158 H340" stroke="#f4f4f4" stroke-width="1.5" stroke-dasharray="10 8"/>` +
      `<rect x="${xm(0) - 2}" y="70" width="4" height="80" fill="#5b646a"/><rect x="${xm(0) - 18}" y="62" width="36" height="14" rx="2" fill="#2f7d4a"/>` + txt(xm(0), 72, 'esquina', '#ffffff', 8);
    for (let m = 0; m <= 50; m += 10) s += `<rect x="${n(xm(m) - 1)}" y="166" width="2" height="8" fill="#ffffff"/>` + txt(xm(m), 186, `${m} m`, '#ffffff', 9);
    s += X.persona(xm(p), 150, 0.95, '#c0392b') + X.cronometro(296, 46, 22, v.c || '00:00');
    if (v.r) s += X.rot(Math.min(212, Math.max(76, xm(p))), 40, v.r, 'oscuro');
    return X.foto(s, 200, 'campo', 166);
  };
  // Gráfica de velocidad contra tiempo: m = 1 horizontal en 10, 2 sube, 3 pegada al cero.
  const vel = (v, K) => {
    const Xs = t => 56 + t * 62, Y = q => 160 - q * 5;
    let h = K.l(56, 160, 318, 160, 'lm') + K.l(56, 160, 56, 30, 'lm') + [0, 10, 20].map(q => K.l(56, Y(q), 314, Y(q), 'ls') + K.t(48, Y(q) + 4, q, 's tm', 'end')).join('') +
      [0, 1, 2, 3, 4].map(t => K.t(Xs(t), 176, t, 's tm')).join('') + K.t(318, 194, 'segundos', 's tm', 'end') + K.t(60, 22, 'velocidad (m/s)', 's tm', 'start');
    const L = { 1: [10, 10, 10, 10, 10], 2: [0, 5, 10, 15, 20], 3: [0, 0, 0, 0, 0] }[v.m];
    if (L) h += K.pl(L.map((q, t) => [Xs(t), Y(q)]), 'la gr');
    if (v.t) h += K.t(200, 50, v.t, 'ta');
    return h;
  };

  // El libro quieto sobre la mesa y la Tierra: dos fuerzas en equilibrio y el par del peso.
  const clip = x => Math.max(0, Math.min(1, x));
  const libro = (v, K) => {
    let h = `<circle class="xf fo" cx="170" cy="372" r="180"/>` + K.t(170, 222, 'Tierra', 's to') +
      K.r(96, 98, 148, 8, 'fc', 3) + K.l(112, 106, 112, 193, 'lm') + K.l(228, 106, 228, 193, 'lm') + K.r(122, 78, 96, 20, 'fa', 4) + K.t(170, 93, 'libro', 's');
    h += K.f(v.f, VV.flecha(146, 80, 146, 80 + 58 * clip(v.f), 'lf gr') + K.t(138, 132, 'peso', 's tf', 'end') +
      VV.flecha(194, 78, 194, 78 - 58 * clip(v.f), 'la gr') + K.t(202, 32, 'la mesa', 's ta', 'start'));
    h += K.f(v.e, VV.chip(60, 34, 'iguales', 'fc'));
    h += K.f(v.q, `<ellipse class="xl lg d" cx="170" cy="88" rx="70" ry="22"/>` + VV.chip(292, 68, 'mismo', 'fg') + VV.chip(292, 98, 'cuerpo', 'fg'));
    h += K.f(v.d, K.t(52, 158, 'par: en dos', 's') + K.t(52, 174, 'cuerpos', 's'));
    h += K.f(v.p, VV.flecha(146, 214, 146, 214 - 58 * clip(v.p), 'lf gr', { fluye: true }) + VV.chip(262, 150, 'el par', 'ff') + K.t(262, 180, 'libro ↔ Tierra', 's tf'));
    return h;
  };
  xpAmplia('icf-cn-movimiento-1', {
    conecta: 'icf-cn-indaga-2',
    desde: [
      ['Desde cero: dónde estás y cuánto tardas',
        xpMira('dibujo', 'Para describir un viaje bastan dos medidas: **dónde** está algo y **cuándo**. Con ellas sale la velocidad.', { dib: calle, v: { p: 0 }, alto: 200 }, [
          ['En la lección de datos viste que una tabla junta lo que cambia con lo que se mide.', {}],
          ['Posición: dónde está algo, contado desde un punto cero, aquí la esquina.', { r: 'posición: 0 m' }],
          ['Como cuando dices «estoy a 20 metros de la esquina».', { p: 20, r: 'posición: 20 m' }],
          ['El tiempo se mide con un cronómetro: llegó ahí a los 10 segundos.', { p: 20, c: '00:10', r: '20 m a los 10 s' }],
          ['Velocidad: cuántos metros avanza en cada segundo.', { p: 20, c: '00:10', r: '2 m cada segundo' }, '$20 \\div 10 = 2$'],
          ['Si cada segundo avanza lo mismo, la velocidad es constante.', { p: 40, c: '00:20', r: '40 m a los 20 s' }],
        ], 'Posición: dónde está. Tiempo: cuándo. Velocidad: cuánto avanza en cada segundo.'),
        xpHaz('hoja', 'Cada medida tiene su unidad. Subraya la que es una **velocidad**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['30 metros'], ['5 segundos'], ['3 metros cada segundo']], pista: 'Esa es solo una distancia o solo un tiempo. La velocidad junta las dos.' }, 'Metros por cada segundo: distancia repartida en el tiempo.')],
    ],
    despues: [
      ['Más difícil: la gráfica de velocidad',
        xpMira('dibujo', 'La trampa más común: confundir la gráfica de **posición** con la de **velocidad**. Mira qué dice el eje vertical.', { dib: vel, v: { m: 0 }, alto: 200 }, [
          ['Ahora el eje vertical no dice dónde está, sino qué tan rápido va.', {}],
          ['Una línea horizontal aquí no es quieto: va siempre a 10 m/s.', { m: 1, t: 'velocidad constante' }],
          ['Una línea que sube es acelerar: cada segundo va más rápido.', { m: 2, t: 'acelera' }],
          ['Quieto, en esta gráfica, es estar pegado al cero.', { m: 3, t: 'quieto' }],
          ['Antes de leer cualquier gráfica, mira qué dice cada eje.', {}],
        ], 'En velocidad contra tiempo, horizontal es rapidez constante; quieto es estar en cero.'),
        xpHaz('hoja', 'En una gráfica de **velocidad** contra tiempo, la línea es horizontal en 15 m/s. Subraya lo que pasa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Está quieto.'], ['Va siempre a 15 m/s.'], ['Está frenando.']], pista: 'Esa sería la lectura de una gráfica de posición. Aquí el eje dice velocidad.' }, 'La velocidad no cambia: va parejo a 15 m/s.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un bus sale del paradero, avanza parejo 3 minutos, se detiene 2 en un semáforo y sigue. ¿Qué tabla de **posiciones** (m, cada minuto) lo representa?', { letras: ['A', 'B', 'C', 'D'], paras: [['0, 400, 800, 1200, 1200, 1200, 1600'], ['0, 400, 800, 1200, 0, 0, 400'], ['0, 400, 800, 1200, 1600, 2000, 2400'], ['200, 600, 1000, 1400, 1400, 1400, 1800']] }, [
        ['Revisa tres cosas: dónde empieza, cómo cambia y dónde se repite.', {}],
        ['Esta vuelve al cero: confunde detenerse con regresar.', { luz: [1], nota: { 1: 'regresa' } }],
        ['Esta nunca se detiene: le falta el semáforo.', { luz: [2], nota: { 2: 'no para' } }],
        ['Esta tiene la forma buena, pero no sale del paradero, sale de 200.', { luz: [3], nota: { 3: 'mal comienzo' } }],
        ['Sale de 0, avanza parejo, repite 1200 dos veces y sigue.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'En las tablas de posición, quieto es repetir el número; volver es que baje.'),
      xpHaz('hoja', 'Una ciclista arranca quieta y cada segundo va más rápido. ¿Qué tabla de posiciones (m, cada segundo) la representa?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['0, 3, 6, 9, 12'], ['0, 1, 4, 9, 16'], ['0, 5, 5, 5, 5'], ['16, 9, 4, 1, 0']], pista: 'Calcula cuánto avanza en cada segundo. Si va más rápido, cada salto debe ser mayor que el anterior.' }, 'Avanza 1, 3, 5 y 7: cada segundo más que el anterior.')],
    cierre: 'Lee qué dice cada eje: en posición, horizontal es quieto; en velocidad, horizontal es ir parejo.',
  });

  // Soporte con resorte (l = 0 suelto, 1 estirado con la pesa) y una caja que se empuja (e).
  const fuerza = (v, K) => {
    let s = X.soporte(40, 166, 150, 140) + X.resorte(96, 34, v.l ? 76 : 44, v.pesa ? '1 kg' : '');
    s += `<rect x="200" y="122" width="76" height="44" rx="3" fill="#b8844f" stroke="#6b4423"/><path d="M204 136 H272 M204 150 H272" stroke="#6b4423" stroke-width=".8" opacity=".6"/>`;
    if (v.e) s += X.flecha(146, 144, 196, 144) + X.rot(168, 118, v.re || '', 'oscuro');
    if (v.rr) s += X.rot(150, 66, v.rr);
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-movimiento-2', {
    conecta: 'icf-cn-movimiento-1',
    desde: [
      ['Desde cero: qué es una fuerza',
        xpMira('dibujo', 'Para cambiar un movimiento hace falta una **fuerza**. Veamos qué es y cómo se mide.', { dib: fuerza, v: {}, alto: 200 }, [
          ['En la lección de movimiento viste que acelerar es cambiar la velocidad.', {}],
          ['Una fuerza es un empujón o un jalón: lo que puede cambiar un movimiento.', { e: 1, re: 'empujón' }],
          ['Tiene tamaño y dirección: no es igual empujar de lado que hacia arriba.', { e: 1, re: 'tamaño y dirección' }],
          ['Se mide en newtons. Un resorte la mide: entre más se estira, más fuerza.', { e: 1, re: 'empujón', rr: 'dinamómetro' }],
          ['Una bolsa de un kilo lo estira con unos 10 newtons: su peso.', { e: 1, re: 'empujón', l: 1, pesa: 1, rr: '1 kg ≈ 10 N' }],
        ], 'Una fuerza empuja o hala, tiene tamaño y dirección y se mide en newtons.'),
        xpHaz('hoja', 'Subraya lo que **sí** es una fuerza.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La rapidez de un bus'], ['El jalón de una cuerda sobre un balde'], ['La masa de una piedra']], pista: 'Esa describe qué tan rápido va algo o cuánta materia tiene. Busca un empujón o un jalón.' }, 'El jalón de la cuerda tiene tamaño y dirección: es una fuerza.')],
    ],
    despues: [
      ['Más difícil: equilibrio no es acción y reacción',
        xpMira('dibujo', 'Una confusión que el examen aprovecha: dos fuerzas iguales y contrarias **no siempre** son un par de acción y reacción.', { dib: libro, v: { f: 0, e: 0, q: 0, d: 0, p: 0 }, alto: 232 }, [
          ['Sobre el libro hay dos fuerzas: peso y empuje de la mesa.', { f: 1 }],
          ['Son iguales y contrarias, y el libro sigue quieto.', { e: 1 }],
          ['Pero las dos están sobre el mismo cuerpo: eso es equilibrio.', { q: 1 }],
          ['Un par de acción y reacción actúa sobre cuerpos distintos.', { d: 1 }],
          ['La Tierra hala al libro y el libro hala a la Tierra: ese es el par.', { p: 1 }],
        ], 'Equilibrio: fuerzas sobre el mismo cuerpo. Par: entre dos cuerpos, una sobre cada uno.'),
        xpHaz('hoja', 'Una lámpara cuelga quieta de un cable. Subraya la pareja de acción y reacción del **peso** de la lámpara.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El cable hala la lámpara hacia arriba.'], ['La lámpara hala a la Tierra hacia arriba.'], ['El techo sostiene el cable.']], pista: 'El peso es entre la Tierra y la lámpara. Su pareja debe ser entre esos mismos dos.' }, 'Si la Tierra hala la lámpara, la lámpara hala a la Tierra.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un ascensor sube con velocidad constante. Alguien afirma que el cable hala **más** de lo que pesa el ascensor. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque si sube, la fuerza hacia arriba debe ganar.'], ['Sí, porque un cable siempre hala más que el peso.'], ['No, porque con velocidad constante la neta es cero: hala igual al peso.'], ['No, porque sobre el ascensor no actúa ninguna fuerza.']] }, [
        ['Decide primero: velocidad constante, nada cambia. Neta cero.', {}],
        ['Esta es la intuición de todos los días, y es falsa.', { luz: [0], nota: { 0: 'intuición' } }],
        ['Esta dice «siempre»: al arrancar sí gana, pero ya no.', { luz: [1], nota: { 1: 'absoluto' } }],
        ['Buen «No», mala razón: hay peso y hay jalón del cable.', { luz: [3], nota: { 3: 'razón falsa' } }],
        ['Esta tiene la conclusión y el porqué correctos.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Velocidad constante, en cualquier dirección, quiere decir fuerza neta cero.'),
      xpHaz('hoja', 'Una caja de 20 kg recibe 100 N hacia la derecha y 40 N hacia la izquierda. ¿Qué le pasa?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Acelera hacia la derecha, 3 m/s más cada segundo.'], ['Acelera 7 m/s más cada segundo, sumando las fuerzas.'], ['Acelera 5 m/s más cada segundo, sin restar la de 40 N.'], ['Se queda quieta porque hay fuerzas contrarias.']], pista: 'Primero la neta: las contrarias se restan. Después reparte entre la masa.' }, 'Neta $100 - 40 = 60$ N y $60 \\div 20 = 3$.')],
    cierre: 'Fuerza neta: se suman o se restan; se reparte en la masa; equilibrio y par de acción no son lo mismo.',
  });

  // La Tierra con personas paradas alrededor y objetos que caen hacia el centro.
  const tierra = (v, K) => {
    const cx = 170, cy = 110, R = 50, k = v.k || 0;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="#7fb8e6" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#xlb-l-azul)"/>` +
      `<path d="M${cx - 30} ${cy - 30} q18 -14 30 -2 q10 12 -4 22 q-16 6 -26 -6z M${cx + 8} ${cy + 6} q22 -8 30 8 q2 20 -18 24 q-18 -6 -12 -32z M${cx - 40} ${cy + 12} q10 -4 14 8 q-4 12 -14 6z" fill="url(#xlb-hoja)" opacity=".9"/>` +
      `<circle cx="${cx - 18}" cy="${cy - 22}" r="16" fill="#fff" opacity=".12"/>`;
    if (k >= 3) [0, 90, 180, 270].forEach(a => { s += `<g transform="rotate(${a} ${cx} ${cy})">${X.persona(cx, cy - R, 0.7, ['#c0392b', '#3f6fb5', '#2f7d4a', '#8e44ad'][a / 90])}</g>`; });
    if (k >= 2) (k >= 3 ? [45, 135, 225, 315] : [45]).forEach(a => {
      const r = Math.PI * (a - 90) / 180, P = d => [cx + d * Math.cos(r), cy + d * Math.sin(r)];
      s += `<circle cx="${n(P(100)[0])}" cy="${n(P(100)[1])}" r="7" fill="url(#xlb-l-rojo)" stroke="#8b1222"/>` + X.flecha(...P(90), ...P(64), '#ffe25a');
    });
    if (k >= 4) s += X.rot(cx, 218, 'el jalón de la Tierra sobre ti: tu peso', 'oscuro');
    if (v.t) s += X.rot(cx, 16, v.t);
    return X.foto(s, 228, 'noche');
  };
  // Dos hojas que caen: a (bola) y b (plana), de 0 (arriba) a 1 (piso).
  const hojas = (v, K) => {
    const y = f => 40 + f * 112, ya = y(v.a || 0), yb = y(v.b || 0);
    let s = `<circle cx="110" cy="${n(ya)}" r="13" fill="#f4f6f7" stroke="#9aa5ab"/><path d="M100 ${n(ya - 4)} l8 6 l6 -9 M104 ${n(ya + 7)} l9 -3 l5 6" stroke="#9aa5ab" fill="none"/>` +
      `<g transform="rotate(-8 230 ${n(yb)})"><rect x="200" y="${n(yb - 2)}" width="62" height="4" fill="#f4f6f7" stroke="#9aa5ab"/></g>`;
    if (v.aire) s += [210, 230, 250].map(x => X.flecha(x, yb + 30, x, yb + 10, '#7fd3ff')).join('') + X.rot(300, yb + 24, 'aire');
    if (v.r) s += X.rot(110, 190, 'hoja en bola') + X.rot(230, 190, 'hoja plana');
    if (v.t) s += X.rot(170, 20, v.t, 'oscuro');
    return X.foto(s, 200, 'lab');
  };

  xpAmplia('icf-cn-movimiento-3', {
    conecta: 'icf-cn-movimiento-2',
    desde: [
      ['Desde cero: qué es la gravedad',
        xpMira('dibujo', 'Si sueltas algo, cae. La fuerza que lo hala se llama **gravedad**, y funciona igual en cualquier lugar del planeta.', { dib: tierra, v: { k: 1 }, alto: 228 }, [
          ['En la lección de fuerzas viste que una fuerza cambia el movimiento y se mide en newtons.', {}],
          ['La gravedad es una fuerza de atracción: todo lo que tiene masa atrae a lo demás.', { k: 1, t: 'todo lo que tiene masa atrae' }],
          ['La Tierra tiene muchísima masa: por eso su jalón se nota tanto.', { k: 2 }],
          ['Todo cae hacia su centro: «abajo» es hacia el centro, también al otro lado.', { k: 3 }],
          ['Ese jalón de la Tierra sobre ti es tu peso.', { k: 4 }],
        ], 'La gravedad atrae todo hacia el centro de la Tierra; ese jalón es el peso.'),
        xpHaz('hoja', 'Subraya hacia dónde cae una piedra que se suelta en la Antártida.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hacia el espacio, porque allá está «abajo» en el mapa.'], ['Hacia el centro de la Tierra, como en todas partes.'], ['Hacia el norte, donde hay más tierra.']], pista: 'El mapa no decide para dónde se cae. ¿Hacia dónde hala la Tierra?' }, 'En todo el planeta, abajo es hacia el centro de la Tierra.')],
    ],
    despues: [
      ['Más difícil: con aire, la forma importa',
        xpMira('dibujo', 'En el vacío todo cae igual. Pero aquí hay aire, y el aire **frena** según la forma. Mira dos hojas de papel idénticas.', { dib: hojas, v: { a: 0, b: 0 }, alto: 200 }, [
          ['Dos hojas iguales: una arrugada en bola y otra plana.', { r: 1 }],
          ['Tienen la misma masa, así que pesan lo mismo.', { r: 1, t: 'mismo peso' }],
          ['Se sueltan juntas: la bola llega primero.', { a: 1, b: 0.4 }],
          ['La hoja plana empuja más aire y el aire la frena más.', { a: 1, b: 0.45, aire: 1 }],
          ['No es el peso: es cuánta superficie choca con el aire.', { a: 1, b: 1 }],
          ['Por eso un paracaídas grande baja despacio.', { a: 1, b: 1, t: 'más superficie, más freno' }],
        ], 'Con aire, la forma cambia la caída: más superficie, más freno, aunque el peso sea igual.'),
        xpHaz('hoja', 'Un paracaidista abre el paracaídas y baja más despacio. Subraya por qué.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Pierde masa al abrirlo.'], ['El paracaídas empuja mucho aire y el aire lo frena.'], ['Allá arriba se acaba la gravedad.']], pista: 'Su masa y la gravedad siguen iguales. ¿Qué cambió al abrir la tela?' }, 'Más superficie empuja más aire: más freno.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se suelta una llave desde un balcón, sin contar el aire. ¿Qué tabla muestra su **velocidad** (m/s) cada segundo?', { letras: ['A', 'B', 'C', 'D'], paras: [['0, 10, 20, 30'], ['0, 10, 10, 10'], ['0, 5, 20, 45'], ['10, 20, 30, 40']] }, [
        ['Recuerda: parte quieta y gana unos 10 m/s cada segundo.', {}],
        ['Esta deja de ganar velocidad: la gravedad no se apaga.', { luz: [1], nota: { 1: 'no acelera' } }],
        ['Esos son los metros que baja, no su velocidad: otro eje.', { luz: [2], nota: { 2: 'es la distancia' } }],
        ['Esta tiene buen ritmo, pero no parte de cero: se soltó quieta.', { luz: [3], nota: { 3: 'mal comienzo' } }],
        ['Parte de 0 y suma 10 cada segundo: es la respuesta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Fíjate qué mide la tabla: velocidad suma 10 cada segundo; distancia crece cada vez más.'),
      xpHaz('hoja', 'En el vacío se sueltan juntas una bola de 2 kg y otra de 6 kg. ¿Qué afirmación es correcta?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['La de 6 kg cae tres veces más rápido.'], ['Caen igual, pero la de 6 kg pesa tres veces más.'], ['Caen igual porque pesan lo mismo.'], ['La de 2 kg llega primero por ser liviana.']], pista: 'Separa dos ideas: cómo caen y cuánto pesan. Una opción acierta en lo primero con una razón falsa.' }, 'Caen igual; el peso sí depende de la masa.')],
    cierre: 'Todo cae hacia el centro de la Tierra; sin aire caen igual, pero el peso depende de la masa.',
  });
}
