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
