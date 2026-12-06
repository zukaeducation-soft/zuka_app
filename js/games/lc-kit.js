// Lectura Crítica del Preicfes que se ve como la vida real (spec 2026-12-05-lectura-creativa). Kit LC: pinta el texto de cada
// lección en su forma (revista, periódico, chat, cómic…) y trae los 12 juegos lc-. Juegos HTML con el contrato de siempre, sin
// avisos de acierto mientras se juega (sirven en las evaluaciones). Estilos en css/lectura-viva.css (raíz .lv); sin colores en
// este archivo: los dibujos llevan clases y variables de la gama. Las personas de los cómics son DIB.persona (discontinuo-kit.js).
//
// ── El texto ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
//   doc = { forma, titulo?, ficha?: { … según la forma }, partes: [parte] }
//   parte = 'texto' | { t: 'texto', sub?, cita?, quien?, lado?, hora?, min?, estrellas?, cifra?, icono?, barra?, tipo?, coro?,
//                       moraleja?, acot?, p? }        (párrafo, mensaje, estrofa, paso, panel, intervención…)
//         | { globos: [{ t, quien?: i, tipo?: 'dice'|'piensa'|'grita'|'susurra'|'cartucho'|'ono' }], esc, pie? }   (viñeta)
//   En los textos: **negrita**, *cursiva*, «\n» parte versos o renglones y [[palabra]] marca un hueco (lc-puente).
//   Unidades: cada parte se parte en frases (en las viñetas, un globo; en los poemas, un verso). Las referencias de los juegos
//   (prueban, pistas, sobran) son índices de esas unidades en orden o un trozo del texto de la unidad: 'el río creció'.
//   Con unidad: 'parte' las referencias son partes enteras (párrafos, viñetas, mensajes).
//   esc (escena de una viñeta o ficha.esc) = nombre de DIB.ESCENAS | { lugar, noche?, gente: [{ x, ropa: 'a'|'c'|'t'|'l'|'p',
//     pelo: 'corto'|'largo'|'canas'|'calvo', pc: 0-4, piel: 0-2, cara: 'feliz'|'serio'|'triste'|'sorpresa'|'grita'|'cerrados'|
//     'abajo', gafas?, delantal?, brazos: 'normal'|'arriba'|'senala'|'senalaIzq'|'pecho'|'piensa'|'saluda'|'cruza', s?, espalda?,
//     sentado?, robot? }], cosas: [{ t: 'mesa'|'ventana'|'puerta'|'reloj'|'taza'|'libro'|'celular'|'carta'|'lupa'|'arbol'|
//     'lampara'|'cuadro'|'estante'|'pizarra'|'signo'|'huella'|'caja'|'planta'|'pajaro'|'gato'|'luna'|'nube'|'sol'|'edificio',
//     x, y?, w?, h?, s?, texto? }] }      lugar: casa | calle | parque | aula | tienda | oficina | cocina | biblioteca | bosque | rio
//
// Fichas por forma (todas opcionales):
//   revista { revista, numero, seccion, bajada, autor, esc }          divulgacion { seccion, autor, glosario: { término: def } }
//   receta { tiempo, porciones, ingredientes: [] }                     reportaje { antetitulo, bajada, autor, lugar, esc, pie }
//   periodico { medio, fecha, seccion, bajada, ciudad }                correo { de, para, asunto, fecha, firma }
//   blog { blog, autor, fecha, etiquetas: [], comentarios, megusta }   folleto { lema, icono, contacto }
//   entrevista { entrevistado, cargo, autor, bajada } (parte.quien 'P' pregunta, 'R' respuesta)
//   comic-misterio { caso, autor }  comic { serie, autor }             afiche { lema, fecha, lugar, organiza, icono, esc }
//   foro { foro, tema } (parte.quien, estrellas, fecha)               infografia { bajada, fuente } (parte.cifra, icono, barra)
//   web { url, sitio, nav: [] } (parte.tipo 'texto'|'destacado'|'video'|'boton'|'lateral'|'comentario')
//   cuento { autor, capitulo, esc }  fabula { autor, esc } (parte.moraleja)  leyenda { region, esc }
//   poema { autor, tipo: 'poema'|'cancion', album } (parte.coro)       columna { autor, cargo, seccion } (parte.cita)
//   debate { pregunta, lados: ['A favor', 'En contra'] } (parte.lado 'a'|'b'|'m', quien)
//   discurso { orador, ocasion, lugar } (parte.acot)                    chat { grupo, miembros, yo, fecha } (parte.quien, hora)
//   dialogo { personajes: [], lugar } (parte.quien, acot)              podcast { programa, episodio, duracion } (parte.quien, min)
//   resenas { textos: [{ titulo, autor, medio, estrellas }, …] } (parte.lado 0|1)
//   carta-editor { medio, textos: [{ titulo, firma }, { titulo, firma }] } (parte.lado 0 carta, 1 respuesta)
//
//   LC.doc(doc, o) → HTML.  o = { frases (unidades en <span data-f>), toca (unidades tocables), tocaParte, fr(n) → clase de la
//     unidad n, cp(i) → clase de la parte i, orden: [i] (orden en que salen las partes), reemplaza(i) → HTML en lugar de la parte,
//     contenido(i) → HTML dentro de la parte, hueco(k, palabra) → HTML del hueco k, globo(i, j) → HTML dentro del globo, clase }
//
// ── Los juegos ───────────────────────────────────────────────────────────────────────────────────────────────────────────
//   lc-ritmo     { doc, q, opciones, answer, porque?, ppm? }                                        state { pick, ppm }
//   lc-vineta    modo 'globo' { doc, vineta, globo, opciones, answer }                              state { pick }
//                modo 'orden' { doc, fija?: [i] }   (las viñetas en su orden bueno)                  state { orden: [i] }
//                modo 'falta' { doc, vineta, opciones: [viñeta], answer }                           state { pick }
//   lc-evidencia { doc, afirmacion, prueban: [ref], unidad? }                                       state { marcas: [n] }
//   lc-puente    { doc (con [[conector]] en las partes), extra: [] }                                state { fill: [texto|null] }
//   lc-titular   { doc?, casillas: ['Tema', 'Qué se dice'], answer: [], extra: [], detalles?: [] }  state { fill: [texto|null] }
//   lc-balanza   { doc?, tesis, datos: [{ t, efecto: 'fortalece'|'debilita'|'neutro' }] }           state { pos: [efecto|null] }
//   lc-voces     { doc?, voces: [{ nombre, rol }], citas: [{ t, de: i }] }                          state { asig: [i|null] }
//   lc-ordena    { doc, fija?: [i] }   (las partes en su orden bueno)                                state { orden: [i] }
//   lc-detective { doc, pistas: [ref], conclusiones, answer, unidad?, holgura?: 1, porque? }        state { marcas: [n], pick }
//   lc-tijera    { doc, sobran: [ref], unidad? }                                                    state { tachadas: [n] }
//   lc-lupa      { doc?, frase, palabra, opciones, answer }                                          state { pick }
//   lc-esquema   { doc, casillas: [{ parte: i, rotulo? }], answer: [función], extra: [] }           state { fill: [texto|null] }
//   Todos: errores [{ si, dice, ej }] sin la respuesta; LC.respuesta(juego, params) da la respuesta buena en texto corto.
const LC = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const FORMAS = ['revista', 'divulgacion', 'receta', 'reportaje', 'periodico', 'correo', 'blog', 'folleto', 'entrevista', 'comic-misterio',
    'afiche', 'foro', 'infografia', 'comic', 'web', 'cuento', 'fabula', 'poema', 'columna', 'debate', 'discurso', 'chat', 'leyenda',
    'dialogo', 'podcast', 'resenas', 'carta-editor'];
  const NOMBRES = { revista: 'Revista juvenil', divulgacion: 'Artículo de divulgación', receta: 'Receta', reportaje: 'Reportaje', periodico: 'Periódico',
    correo: 'Correo electrónico', blog: 'Blog', folleto: 'Folleto', entrevista: 'Entrevista', 'comic-misterio': 'Cómic de misterio', afiche: 'Afiche',
    foro: 'Foro de reseñas', infografia: 'Infografía', comic: 'Cómic', web: 'Página web', cuento: 'Cuento', fabula: 'Fábula', poema: 'Poema',
    columna: 'Columna de opinión', debate: 'Debate', discurso: 'Discurso', chat: 'Chat', leyenda: 'Leyenda', dialogo: 'Diálogo', podcast: 'Podcast',
    resenas: 'Dos reseñas', 'carta-editor': 'Carta al editor y respuesta' };

  // ── el texto como datos ───────────────────────────────────────────────────────────────────────────────────────────────
  const crudo = t => String(t ?? '').replace(/\[\[(.+?)\]\]/g, '$1');
  const bruto = pa => (pa == null ? '' : typeof pa === 'string' ? pa : pa.globos ? pa.globos.map(g => g.t).join(' ') : String(pa.t ?? ''));
  const texto = pa => crudo(bruto(pa));
  const frasesDe = t => (String(t).match(/[^.!?…]+(?:[.!?…]+["»”)']*|$)/g) || []).map(s => s.trim()).filter(Boolean);
  // Las unidades de una parte, con sus marcas [[ ]] todavía.
  const trozosBrutos = pa => {
    if (pa && typeof pa === 'object' && pa.globos) return pa.globos.map(g => String(g.t));
    const t = bruto(pa);
    return /\n/.test(t) ? t.split('\n').map(s => s.trim()).filter(Boolean) : frasesDe(t);
  };
  const partes = d => (d?.partes || []).map(texto);
  const cuentaPal = t => String(t).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const palabras = d => cuentaPal(partes(d).join(' '));
  const unidades = d => (d?.partes || []).flatMap((pa, p) => trozosBrutos(pa).map((t, k) => ({ p, k, t: crudo(t) })));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const lista = (d, unidad) => (unidad === 'parte' ? partes(d).map((t, p) => ({ p, t })) : unidades(d));
  // Referencias → índices de unidad (o de parte), sin repetir y en orden.
  const ref = (d, refs, unidad) => {
    const us = lista(d, unidad);
    return [...new Set((refs || []).map(r => (typeof r === 'number' ? r : us.findIndex(u => norm(u.t).includes(norm(r))))))].filter(i => i >= 0 && i < us.length).sort((a, b) => a - b);
  };
  const huecosDe = d => (d?.partes || []).flatMap(pa => [...bruto(pa).matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]));
  const igualSet = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ordenado = a => [...new Set(a || [])].map(Number).sort((x, y) => x - y);

  // Conectores y la relación que dibujan.
  const RELACIONES = {
    causa: ['porque', 'ya que', 'puesto que', 'debido a que', 'pues', 'dado que', 'gracias a que', 'a causa de'],
    consecuencia: ['por eso', 'por lo tanto', 'así que', 'en consecuencia', 'por consiguiente', 'de modo que', 'por ende', 'de ahí que', 'entonces'],
    contraste: ['pero', 'sin embargo', 'aunque', 'no obstante', 'en cambio', 'a pesar de', 'mientras que', 'por el contrario', 'sino'],
    adicion: ['además', 'también', 'y', 'asimismo', 'incluso', 'más aún', 'de igual forma', 'por otra parte'],
    ejemplo: ['por ejemplo', 'como', 'es decir', 'o sea', 'en otras palabras', 'tal como'],
    tiempo: ['luego', 'después', 'primero', 'finalmente', 'antes', 'mientras', 'al final', 'cuando', 'más tarde'],
    condicion: ['si', 'siempre que', 'a menos que', 'con tal de que', 'en caso de que'],
  };
  const REL_NOMBRE = { causa: 'causa', consecuencia: 'consecuencia', contraste: 'contraste', adicion: 'suma', ejemplo: 'ejemplo', tiempo: 'tiempo', condicion: 'condición', otra: 'unión' };
  const relacion = c => { const n = norm(c); for (const [k, v] of Object.entries(RELACIONES)) if (v.some(x => norm(x) === n)) return k; return 'otra'; };

  // Orden revuelto pero fijo (el mismo ejercicio siempre igual).
  const semilla = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return h >>> 0; };
  const mezcla = (n, sem) => {
    // Fisher–Yates con un generador fijo por semilla (mulberry32): revuelve bien aun con pocas fichas, y nunca deja el orden
    // original (las fichas buenas suelen ir primero en los datos).
    let s = (sem >>> 0) || 1;
    const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (n > 1 && a.every((v, i) => v === i)) a.push(a.shift());
    return a;
  };
  // Un desorden que no sea el orden bueno; las partes fijas se quedan en su sitio.
  const desorden = (n, sem, fijas = []) => {
    const mov = Array.from({ length: n }, (_, i) => i).filter(i => !fijas.includes(i));
    let m = mezcla(mov.length, sem).map(k => mov[k]);
    if (m.length > 1 && m.every((x, k) => x === mov[k])) m = [...m.slice(1), m[0]];
    let j = 0;
    return Array.from({ length: n }, (_, i) => (fijas.includes(i) ? i : m[j++]));
  };

  // ── iconos (24 × 24, de trazo) ──────────────────────────────────────────────────────────────────────────────────────────
  const ICONOS = {
    persona: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6', gota: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
    libro: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z', reloj: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    celular: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2', hoja: 'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8',
    rayo: 'M13 2 4 14h7l-1 8 9-12h-7z', casa: 'M3 11 12 3l9 8M5 9v12h14V9M10 21v-6h4v6', bus: 'M5 4h14v13H5zM5 11h14M8 20v-3M16 20v-3',
    corazon: 'M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z', estrella: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
    moneda: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v2M12 16v2', arbol: 'M12 22v-6M6 16h12l-6-13z',
    grafica: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3', megafono: 'M3 10v4h3l7 4V6L6 10zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12', check: 'M5 12l5 5 9-10',
    alerta: 'M12 3 2 20h20zM12 9v5M12 17h.01', pin: 'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    plato: 'M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 2-3 5-3 8h3v10', lupa: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15 15l6 6',
    micro: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3', musica: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    calendario: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5', mundo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    sobre: 'M3 6h18v12H3zM3 6l9 7 9-7', play: 'M8 5v14l11-7z', comenta: 'M4 5h16v11H9l-5 4z', mano: 'M7 11V5a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-14 0v-2a2 2 0 0 1 4 0',
    tijera: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 7.5 20 19M8.5 16.5 20 5',
  };
  const ico = (n, cls = '') => (ICONOS[n] ? `<svg viewBox="0 0 24 24" class="lv-ico${cls ? ` ${cls.split(' ').map(w => `i-${w}`).join(' ')}` : ''}" aria-hidden="true" focusable="false"><path d="${ICONOS[n]}"/></svg>` : '');
  const estrellas = n => (n == null ? '' : `<span class="lv-estrellas" role="img" aria-label="${n} de 5 estrellas">${[1, 2, 3, 4, 5].map(k => ico('estrella', k <= n ? 'on' : '')).join('')}</span>`);
  const tono = s => 'abcde'[semilla(s) % 5];
  const iniciales = s => String(s || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
  const ava = (nombre, cls = '') => `<span class="lv-ava t-${tono(nombre)}${cls ? ` ${cls}` : ''}" aria-hidden="true">${esc(iniciales(nombre))}</span>`;

  // ── escenas (SVG con clases; las personas son DIB.persona) ─────────────────────────────────────────────────────────────
  const r = (x, y, w, h, k, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${k}" ${e}/>`;
  const c = (x, y, rr, k, e = '') => `<circle cx="${x}" cy="${y}" r="${rr}" class="${k}" ${e}/>`;
  const pa = (d, k, e = '') => `<path d="${d}" class="${k}" ${e}/>`;
  const g = (x, y, s, dentro) => `<g transform="translate(${x} ${y}) scale(${s})">${dentro}</g>`;
  const ROPA = { a: 'var(--z-azul)', c: 'var(--z-cian)', t: 'var(--z-turquesa)', l: 'var(--z-lima)', p: 'var(--z-profundo)' };
  const BRAZOS = { normal: [[-22, -18], [22, -18]], arriba: [[-28, -84], [28, -84]], senala: [[-22, -18], [44, -52]], senalaIzq: [[-44, -52], [22, -18]],
    pecho: [[-6, -32], [6, -32]], piensa: [[-22, -18], [8, -60]], saluda: [[-22, -18], [30, -88]], cruza: [[9, -30], [-9, -30]] };
  const LUGARES = {
    casa: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + pa('M0 126 H320', 's-linea'),
    cocina: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => r(i * 40, 0, 40, 30, 's-baldosa', 0)).join('') + r(180, 86, 140, 40, 's-mueble') + r(176, 82, 148, 8, 's-c', 2) + pa('M0 126 H320', 's-linea'),
    calle: () => r(0, 0, 320, 150, 's-cielo') + [[10, 40, 60], [80, 22, 54], [146, 50, 48], [206, 30, 56], [270, 46, 50]].map(([x, y, w]) => r(x, y, w, 120 - y, 's-edificio', 2) + [0, 1, 2].map(k => r(x + 8 + k * 16, y + 10, 8, 10, 's-vidrio')).join('')).join('') + r(0, 118, 320, 32, 's-gris') + pa('M0 134 H320', 's-linea', 'stroke-dasharray="14 10"'),
    parque: () => r(0, 0, 320, 150, 's-cielo') + c(278, 28, 14, 's-sol') + r(0, 104, 320, 46, 's-pasto') + g(30, 108, 1, arbolG()) + g(292, 110, 0.9, arbolG()) + pa('M0 150 Q160 96 320 128', 's-camino'),
    aula: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + r(70, 18, 180, 70, 's-p', 4) + r(66, 14, 188, 78, 's-marco', 6, 'fill="none"') + pa('M90 40 h60 M90 54 h90 M90 68 h40', 's-tiza') + pa('M0 126 H320', 's-linea'),
    tienda: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + [24, 58, 92].map(y => r(10, y, 120, 5, 's-mueble') + [0, 1, 2, 3, 4].map(k => r(16 + k * 22, y - 18, 16, 18, ['s-a', 's-c', 's-t', 's-l', 's-p'][(k + y) % 5], 2)).join('')).join('') + r(190, 92, 120, 34, 's-mueble', 3) + pa('M0 126 H320', 's-linea'),
    oficina: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + r(200, 16, 100, 70, 's-vidrio', 3) + pa('M250 16 V86 M200 50 H300', 's-linea') + r(196, 84, 108, 6, 's-mueble') + pa('M0 126 H320', 's-linea'),
    biblioteca: () => r(0, 0, 320, 150, 's-pared') + r(0, 126, 320, 24, 's-piso') + [12, 214].map(x => r(x, 10, 94, 116, 's-mueble', 2) + [22, 52, 82].map(y => [0, 1, 2, 3, 4, 5].map(k => r(x + 6 + k * 14, y, 11, 24, ['s-a', 's-c', 's-t', 's-l', 's-claro', 's-p'][(k + y) % 6], 1)).join('')).join('')).join('') + pa('M0 126 H320', 's-linea'),
    bosque: () => r(0, 0, 320, 150, 's-cielo') + r(0, 110, 320, 40, 's-pasto') + [[18, 1.1], [70, 0.8], [250, 1], [300, 1.2], [130, 0.6], [200, 0.7]].map(([x, s]) => g(x, 114, s, arbolG())).join(''),
    rio: () => r(0, 0, 320, 150, 's-cielo') + r(0, 96, 320, 54, 's-pasto') + pa('M0 120 Q80 104 160 122 T320 116 V150 H0 Z', 's-agua') + pa('M30 132 h20 M120 138 h26 M220 130 h18', 's-ola'),
  };
  function arbolG() { return r(-4, -26, 8, 26, 's-tronco') + c(0, -42, 19, 's-copa') + c(-13, -31, 11, 's-copa2') + c(13, -31, 11, 's-copa2'); }
  const COSAS = {
    mesa: o => { const w = o.w || 110, x = o.x, y = o.y ?? 100; return r(x, y, w, 7, 's-mueble', 2) + r(x + 8, y + 7, 6, 126 - y - 7, 's-mueble') + r(x + w - 14, y + 7, 6, 126 - y - 7, 's-mueble'); },
    ventana: o => r(o.x, o.y ?? 18, o.w || 70, o.h || 54, 's-vidrio', 3) + r(o.x, o.y ?? 18, o.w || 70, o.h || 54, 's-marco', 3, 'fill="none"') + pa(`M${o.x + (o.w || 70) / 2} ${o.y ?? 18} v${o.h || 54}`, 's-linea'),
    puerta: o => r(o.x, o.y ?? 40, o.w || 44, 126 - (o.y ?? 40), 's-mueble', 3) + c(o.x + (o.w || 44) - 8, 88, 3, 's-l'),
    reloj: o => c(o.x, o.y ?? 30, o.s ? 14 * o.s : 14, 's-blanco', 'stroke-width="2"') + c(o.x, o.y ?? 30, o.s ? 14 * o.s : 14, 's-marco', 'fill="none"') + pa(`M${o.x} ${(o.y ?? 30)} v-9 M${o.x} ${(o.y ?? 30)} l7 3`, 's-linea'),
    taza: o => g(o.x, o.y ?? 100, o.s || 1, pa('M-8 -12 H8 V-3 Q8 2 3 2 H-3 Q-8 2 -8 -3 Z', 's-c') + pa('M8 -9 q7 0 5 6 q-2 3 -5 2', 's-linea') + pa('M-3 -17 q-3 -4 0 -7 M3 -17 q3 -4 0 -7', 's-vapor')),
    libro: o => g(o.x, o.y ?? 100, o.s || 1, r(-14, -6, 28, 6, 's-a', 1) + r(-12, -11, 26, 5, 's-l', 1) + r(-13, -16, 24, 5, 's-t', 1)),
    celular: o => g(o.x, o.y ?? 80, o.s || 1, r(-7, -13, 14, 26, 's-p', 3) + r(-5, -10, 10, 18, 's-vidrio', 1)),
    carta: o => g(o.x, o.y ?? 100, o.s || 1, r(-14, -10, 28, 18, 's-blanco', 1) + pa('M-14 -10 L0 0 L14 -10', 's-linea') + r(-14, -10, 28, 18, 's-marco', 1, 'fill="none"')),
    lupa: o => g(o.x, o.y ?? 60, o.s || 1, c(0, 0, 11, 's-vidrio') + c(0, 0, 11, 's-marco', 'fill="none" stroke-width="3"') + pa('M8 8 L20 20', 's-mango')),
    arbol: o => g(o.x, o.y ?? 126, o.s || 1, arbolG()),
    lampara: o => pa(`M${o.x} 0 V${(o.y ?? 30) - 10}`, 's-linea') + pa(`M${o.x - 16} ${o.y ?? 30} Q${o.x} ${(o.y ?? 30) - 22} ${o.x + 16} ${o.y ?? 30} Z`, 's-l') + `<ellipse cx="${o.x}" cy="${(o.y ?? 30) + 50}" rx="46" ry="40" class="s-luz"/>`,
    cuadro: o => r(o.x, o.y ?? 20, o.w || 46, o.h || 34, 's-marco', 2, 'fill="none" stroke-width="3"') + r(o.x + 3, (o.y ?? 20) + 3, (o.w || 46) - 6, (o.h || 34) - 6, 's-cielo') + pa(`M${o.x + 4} ${(o.y ?? 20) + (o.h || 34) - 4} l12 -14 10 8 8 -6 10 12`, 's-t', 'stroke-width="0"'),
    estante: o => r(o.x, o.y ?? 30, o.w || 80, 5, 's-mueble') + [0, 1, 2, 3].map(k => r(o.x + 6 + k * 16, (o.y ?? 30) - 20, 12, 20, ['s-a', 's-c', 's-t', 's-l'][k], 1)).join(''),
    pizarra: o => r(o.x, o.y ?? 16, o.w || 120, o.h || 60, 's-p', 4) + (o.texto ? `<text x="${o.x + 10}" y="${(o.y ?? 16) + 24}" class="s-txt">${esc(o.texto)}</text>` : ''),
    signo: o => `<text x="${o.x}" y="${o.y ?? 40}" class="s-signo">${esc(o.texto || '?')}</text>`,
    huella: o => g(o.x, o.y ?? 140, o.s || 1, `<ellipse cx="0" cy="0" rx="5" ry="8" class="s-huella"/>` + [-5, -2, 2, 5].map((x, k) => c(x, -11 - (k % 3 === 0 ? 0 : 2), 1.8, 's-huella')).join('')),
    caja: o => g(o.x, o.y ?? 126, o.s || 1, r(-18, -28, 36, 28, 's-carton', 2) + pa('M-18 -18 H18 M0 -28 V-18', 's-linea')),
    planta: o => g(o.x, o.y ?? 126, o.s || 1, pa('M-9 -16 H9 L6 0 H-6 Z', 's-t') + pa('M0 -16 q-12 -12 -6 -26 M0 -16 q10 -14 4 -30 M0 -16 q0 -16 0 -22', 's-tallo')),
    pajaro: o => g(o.x, o.y ?? 40, o.s || 1, `<ellipse cx="0" cy="0" rx="10" ry="7" class="s-a"/>` + c(8, -5, 5, 's-a') + pa('M12 -5 l6 2 -6 2 Z', 's-l') + pa('M-4 -2 q-8 -8 -12 2', 's-c') + c(9, -6, 1.2, 's-tinta')),
    gato: o => g(o.x, o.y ?? 126, o.s || 0.8, `<ellipse cx="0" cy="-16" rx="17" ry="16" class="s-gato"/>` + c(0, -38, 12, 's-gato') + pa('M-11 -44 L-11 -58 L-2 -50 Z M11 -44 L11 -58 L2 -50 Z', 's-gato') + c(-4, -39, 2, 's-l') + c(4, -39, 2, 's-l') + pa('M15 -8 q20 4 16 -20', 's-cola')),
    luna: o => c(o.x, o.y ?? 28, 12, 's-luna') + c((o.x) + 6, (o.y ?? 28) - 4, 10, 's-cielo'),
    sol: o => c(o.x, o.y ?? 28, 13, 's-sol'),
    nube: o => g(o.x, o.y ?? 30, o.s || 1, c(-12, 2, 9, 's-blanco') + c(0, -4, 12, 's-blanco') + c(13, 2, 9, 's-blanco') + r(-14, 2, 28, 9, 's-blanco', 4)),
    edificio: o => r(o.x, o.y ?? 40, o.w || 50, 126 - (o.y ?? 40), 's-edificio', 2) + [0, 1].map(k => r(o.x + 8 + k * 20, (o.y ?? 40) + 10, 10, 12, 's-vidrio')).join(''),
  };
  // Las variables CSS en atributos de presentación se pasan a style, que todos los navegadores leen.
  const vivo = s => s.replace(/<[^>]+>/g, tag => {
    const vars = []; const t = tag.replace(/\s(fill|stroke)="(var\([^"]+\))"/g, (_, k, v) => { vars.push(`${k}:${v}`); return ''; });
    return vars.length ? t.replace(/\s*(\/?)>$/, ` style="${vars.join(';')}"$1>`) : tag;
  });
  function persona(q) {
    if (typeof DIB === 'undefined' || !DIB.persona) return '';
    const y = q.y ?? 138, s = q.s ?? 1.1;
    if (q.robot) return DIB.robot(q.x, y, s, { brazos: BRAZOS[q.brazos] || q.brazos });
    return DIB.persona(q.x, y, s, { pelo: q.pelo || 'corto', c: ROPA[q.ropa] || ROPA.a, pc: DIB.PELOS?.[q.pc ?? 0], piel: DIB.PIELES?.[q.piel ?? 0],
      cara: q.cara || 'feliz', gafas: q.gafas, delantal: q.delantal, brazos: BRAZOS[q.brazos] || q.brazos, espalda: q.espalda, sentado: q.sentado });
  }
  function escena(e, cls = '') {
    if (!e) return '';
    if (typeof e === 'string') return typeof DIB !== 'undefined' && DIB.ESCENAS?.[e] ? `<div class="lv-dib ${cls}">${DIB.ESCENAS[e]()}</div>` : '';
    const L = LUGARES[e.lugar] || LUGARES.casa;
    const dentro = L(e) + (e.cosas || []).map(o => (COSAS[o.t] ? COSAS[o.t](o) : '')).join('') + (e.gente || []).map(persona).join('');
    return vivo(`<svg viewBox="0 0 320 150" class="lv-art${e.noche ? ' noche' : ''}${cls ? ` ${cls}` : ''}" aria-hidden="true" focusable="false">${dentro}</svg>`);
  }

  // ── LC.doc ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  function doc(d, o = {}) {
    d = d || {};
    const forma = FORMAS.includes(d.forma) ? d.forma : 'revista', ps = d.partes || [], f = d.ficha || {};
    const offs = [], hoffs = []; let acc = 0, hacc = 0;
    ps.forEach((x, i) => { offs[i] = acc; hoffs[i] = hacc; acc += trozosBrutos(x).length; hacc += (bruto(x).match(/\[\[/g) || []).length; });
    const glos = forma === 'divulgacion' && f.glosario ? Object.keys(f.glosario).sort((a, b) => b.length - a.length) : [];
    const glosa = h => {
      if (!glos.length) return h;
      const re = new RegExp(`(^|[^\\p{L}])(${glos.map(k => esc(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?=[^\\p{L}]|$)`, 'giu');
      return h.replace(re, (m, a, w) => `${a}<dfn class="lv-dfn">${w}</dfn>`);
    };
    const linea = (s, nk) => String(s).split(/\[\[(.+?)\]\]/).map((seg, j) => (j % 2 ? (o.hueco ? o.hueco(nk(), seg) : esc(seg)) : glosa(fmt(seg)))).join('').replace(/\n/g, '<br>');
    const fr = (n, inner, tag = 'span', cls = '') => `<${tag} class="lv-fr${cls ? ` ${cls}` : ''}${o.fr?.(n) ? ` ${o.fr(n)}` : ''}" data-f="${n}"${o.toca ? ' role="button" tabindex="0"' : ''}>${inner}</${tag}>`;
    const cont = i => {
      const cc = o.contenido?.(i);
      if (cc != null) return cc;
      let hk = hoffs[i]; const nk = () => hk++, x = ps[i], verso = /\n/.test(bruto(x));
      if (!o.frases) return linea(bruto(x), nk);
      return trozosBrutos(x).map((s, k) => fr(offs[i] + k, linea(s, nk))).join(verso ? '<br>' : ' ');
    };
    const ob = i => (ps[i] && typeof ps[i] === 'object' ? ps[i] : {});
    // Una parte: su caja con data-p, su clase y lo que la decora (subtítulo, número, nombre…).
    const P = (i, cls = '', antes = '', despues = '') => {
      const rr = o.reemplaza?.(i);
      if (rr != null) return rr;
      const extra = [cls, o.cp?.(i), ob(i).sub ? 'con-sub' : ''].filter(Boolean).join(' ');
      return `<div class="lv-p${extra ? ` ${extra}` : ''}" data-p="${i}"${o.tocaParte ? ' role="button" tabindex="0"' : ''}>${antes}${ob(i).sub ? `<h4 class="lv-sub">${fmt(ob(i).sub)}</h4>` : ''}${cont(i)}${despues}</div>`;
    };
    const orden = (o.orden || ps.map((_, i) => i)).filter(i => i < ps.length);
    const todas = (cls = '', antes, despues) => orden.map((i, k) => P(i, typeof cls === 'function' ? cls(i, k) : cls, antes ? antes(i, k) : '', despues ? despues(i, k) : '')).join('');
    const t = d.titulo ? fmt(d.titulo) : '';
    const tit = (cls = 'lv-tit', tag = 'h3') => (t ? `<${tag} class="${cls}">${t}</${tag}>` : '');
    const ilus = (e, pie) => (e ? `<figure class="lv-foto">${escena(e)}${pie ? `<figcaption>${fmt(pie)}</figcaption>` : ''}</figure>` : '');
    // Viñetas: cartuchos arriba, globos con su cola hacia quien habla, la escena con sus onomatopeyas.
    const vineta = (i, k, extra = '') => {
      const rr = o.reemplaza?.(i);
      if (rr != null) return rr;
      const v = ob(i), gente = (v.esc && typeof v.esc === 'object' && v.esc.gente) || [];
      const lado = gg => { const q = gente[gg.quien]; if (!q) return 'centro'; return q.x < 125 ? 'izq' : q.x > 195 ? 'der' : 'centro'; };
      const gl = (v.globos || []).map((gg, j) => {
        const tipo = gg.tipo || 'dice', n = offs[i] + j, ins = o.globo?.(i, j) ?? linea(gg.t, () => 0);
        const cls = `lv-g ${tipo} ${tipo === 'cartucho' || tipo === 'ono' ? '' : lado(gg)}`;
        return o.frases ? fr(n, ins, 'p', cls) : `<p class="${cls}">${ins}</p>`;
      });
      const de = re => (v.globos || []).map((gg, j) => [gg, j]).filter(([gg]) => re.test(gg.tipo || 'dice')).map(([, j]) => gl[j]).join('');
      const extraCls = [extra, o.cp?.(i)].filter(Boolean).join(' ');
      return `<figure class="lv-vin lv-p${extraCls ? ` ${extraCls}` : ''}" data-p="${i}"${o.tocaParte ? ' role="button" tabindex="0"' : ''}><span class="lv-vin-n" aria-hidden="true">${k + 1}</span>${de(/^cartucho$/)}<div class="lv-globos">${de(/^(dice|piensa|grita|susurra)$/)}</div><div class="lv-esc">${escena(v.esc)}${de(/^ono$/)}</div>${v.pie ? `<figcaption class="lv-vin-pie">${fmt(v.pie)}</figcaption>` : ''}</figure>`;
    };
    const vinetas = (cls = '') => orden.map((i, k) => vineta(i, k, cls)).join('');
    const firma = s => (s ? `<p class="lv-firma">${fmt(s)}</p>` : '');
    const chip = (s, i = '') => (s ? `<span class="lv-chip">${i ? ico(i) : ''}${fmt(s)}</span>` : '');

    const F = {
      revista: () => `<header class="lv-cab"><span class="lv-marca">${esc(f.revista || 'Órbita')}</span><span class="lv-num">${esc(f.numero || 'Edición juvenil')}</span></header>
        ${f.seccion ? `<p class="lv-kicker">${esc(f.seccion)}</p>` : ''}${tit()}${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}${ilus(f.esc)}
        <div class="lv-cuerpo">${todas((i, k) => [k === 0 ? 'cap' : '', ob(i).cita ? 'lv-cita' : ''].join(' '))}</div>${firma(f.autor && `Por ${f.autor}`)}`,
      divulgacion: () => `<header class="lv-cab">${ico('hoja')}<span>${esc(f.seccion || 'Ciencia para todos')}</span></header>${tit()}${firma(f.autor)}
        <div class="lv-con-glos"><div class="lv-cuerpo">${todas()}</div>${glos.length ? `<aside class="lv-glos"><h4>Glosario</h4><dl>${Object.entries(f.glosario).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${fmt(v)}</dd>`).join('')}</dl></aside>` : ''}</div>`,
      receta: () => `<header class="lv-cab">${ico('plato')}<span>Receta</span></header>${tit()}<div class="lv-meta">${chip(f.tiempo, 'reloj')}${chip(f.porciones, 'persona')}</div>
        ${f.ingredientes ? `<div class="lv-ingr"><h4>Ingredientes</h4><ul>${f.ingredientes.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div>` : ''}
        <h4 class="lv-pasos-t">Preparación</h4><div class="lv-pasos">${todas('lv-paso', (i, k) => `<span class="lv-paso-n" aria-hidden="true">${k + 1}</span>`)}</div>`,
      reportaje: () => `${ilus(f.esc, f.pie)}${f.antetitulo ? `<p class="lv-kicker">${esc(f.antetitulo)}</p>` : ''}${tit()}${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}
        <p class="lv-byline">${f.autor ? `Texto: ${esc(f.autor)}` : 'Reportaje'}${f.lugar ? ` · ${ico('pin')}${esc(f.lugar)}` : ''}</p><div class="lv-cuerpo">${todas((i, k) => (k === 0 ? 'cap' : ''))}</div>`,
      periodico: () => `<header class="lv-mancheta"><span>${esc(f.fecha || '')}</span><b>${esc(f.medio || 'El Diario Escolar')}</b><span>${esc(f.ciudad || '')}</span></header>
        ${f.seccion ? `<p class="lv-seccion">${esc(f.seccion)}</p>` : ''}${tit()}${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}<div class="lv-columnas">${todas((i, k) => (k === 0 ? 'lv-lead' : ''))}</div>`,
      correo: () => `<div class="lv-ventana"><i></i><i></i><i></i><span>${ico('sobre')}Bandeja de entrada</span></div>
        <div class="lv-campos">${ava(f.de || 'Remitente', 'grande')}<div><p><b>${esc(f.de || '')}</b>${f.fecha ? `<span class="lv-gris">${esc(f.fecha)}</span>` : ''}</p>${f.para ? `<p class="lv-gris">Para: ${esc(f.para)}</p>` : ''}</div></div>
        <h3 class="lv-asunto">${t || esc(f.asunto || '')}</h3><div class="lv-cuerpo">${todas()}</div>${firma(f.firma)}`,
      blog: () => `<header class="lv-cab"><span class="lv-marca">${esc(f.blog || 'Mi blog')}</span></header><div class="lv-autor">${ava(f.autor || 'Autor')}<div><b>${esc(f.autor || '')}</b><span class="lv-gris">${esc(f.fecha || '')}</span></div></div>
        ${tit()}${f.etiquetas ? `<p class="lv-etiq">${f.etiquetas.map(x => `<span>#${esc(x)}</span>`).join('')}</p>` : ''}<div class="lv-cuerpo">${todas()}</div>
        <footer class="lv-pie">${ico('corazon')}${esc(f.megusta ?? 0)} ${ico('comenta')}${esc(f.comentarios ?? 0)} comentarios</footer>`,
      folleto: () => `<div class="lv-pliegos"><section class="lv-portada">${ico(f.icono || 'megafono', 'grande')}${tit()}${f.lema ? `<p class="lv-lema">${fmt(f.lema)}</p>` : ''}</section>
        ${todas('lv-panel', i => (ob(i).icono ? ico(ob(i).icono, 'panel') : ''))}${f.contacto ? `<section class="lv-contacto">${ico('pin')}<p>${fmt(f.contacto)}</p></section>` : ''}</div>`,
      entrevista: () => `<header class="lv-cab"><span class="lv-kicker">Entrevista</span></header><div class="lv-entrevistado">${ava(f.entrevistado || 'Invitado', 'grande')}<div>${tit()}<p class="lv-gris">${esc(f.entrevistado || '')}${f.cargo ? `, ${esc(f.cargo)}` : ''}</p></div></div>
        ${f.bajada ? `<p class="lv-bajada">${fmt(f.bajada)}</p>` : ''}<div class="lv-cuerpo">${todas(i => (ob(i).quien === 'P' || ob(i).p ? 'lv-preg' : ob(i).quien ? 'lv-resp' : ''),
          i => (ob(i).quien === 'P' || ob(i).p ? '<b class="lv-quien">Pregunta</b>' : ob(i).quien ? `<b class="lv-quien">${esc(ob(i).quien === 'R' ? (f.entrevistado || 'Respuesta').split(' ')[0] : ob(i).quien)}</b>` : ''))}</div>${firma(f.autor && `Entrevista de ${f.autor}`)}`,
      'comic-misterio': () => `<header class="lv-cab"><span class="lv-caso">${ico('lupa')}${esc(f.caso || 'Caso abierto')}</span>${tit()}</header><div class="lv-tira">${vinetas()}</div>${firma(f.autor)}`,
      afiche: () => `<div class="lv-cartel"><p class="lv-org">${esc(f.organiza || '')}</p>${tit('lv-tit lv-grande')}${f.lema ? `<p class="lv-lema">${fmt(f.lema)}</p>` : ''}${f.esc ? ilus(f.esc) : `<div class="lv-sello">${ico(f.icono || 'megafono')}</div>`}
        <div class="lv-puntos">${todas('lv-punto', () => ico('check'))}</div><div class="lv-meta">${chip(f.fecha, 'calendario')}${chip(f.lugar, 'pin')}</div><div class="lv-recorte" aria-hidden="true">${'<i></i>'.repeat(6)}</div></div>`,
      foro: () => `<header class="lv-cab"><span>${ico('comenta')}${esc(f.foro || 'Foro')}</span>${f.tema ? `<span class="lv-gris">› ${esc(f.tema)}</span>` : ''}</header>${tit()}
        <div class="lv-hilo">${todas('lv-post', i => `<div class="lv-post-cab">${ava(ob(i).quien || 'Anónimo')}<b>${esc(ob(i).quien || 'Anónimo')}</b>${estrellas(ob(i).estrellas)}<span class="lv-gris">${esc(ob(i).fecha || '')}</span></div>`)}</div>`,
      infografia: () => `${tit('lv-tit lv-centro')}${f.bajada ? `<p class="lv-bajada lv-centro">${fmt(f.bajada)}</p>` : ''}<div class="lv-tiles">${todas((i, k) => `lv-tile t-${'abcde'[k % 5]}`,
        i => `${ob(i).icono ? ico(ob(i).icono, 'tile') : ''}${ob(i).cifra ? `<b class="lv-cifra">${fmt(ob(i).cifra)}</b>` : ''}`, i => (ob(i).barra != null ? `<span class="lv-barra" style="--w:${Math.max(0, Math.min(100, ob(i).barra))}%" aria-hidden="true"></span>` : ''))}</div>${f.fuente ? `<p class="lv-fuente">Fuente: ${fmt(f.fuente)}</p>` : ''}`,
      comic: () => `<header class="lv-cab"><span class="lv-serie">${esc(f.serie || 'Historieta')}</span>${tit()}</header><div class="lv-tira">${vinetas()}</div>${firma(f.autor)}`,
      web: () => `<div class="lv-nav"><i></i><i></i><i></i><span class="lv-url">${ico('mundo')}${esc(f.url || 'www.ejemplo.co')}</span></div>
        <header class="lv-sitio"><b>${esc(f.sitio || 'Sitio')}</b>${f.nav ? `<nav>${f.nav.map(x => `<span>${esc(x)}</span>`).join('')}</nav>` : ''}</header>${tit()}
        <div class="lv-web">${todas(i => `lv-w-${ob(i).tipo || 'texto'}`, i => (ob(i).tipo === 'video' ? `<span class="lv-video" aria-hidden="true">${ico('play')}</span>` : ob(i).tipo === 'comentario' ? ava(ob(i).quien || 'Visitante') + `<b class="lv-quien">${esc(ob(i).quien || 'Visitante')}</b>` : ''))}</div>`,
      cuento: () => `<div class="lv-pagina">${f.capitulo ? `<p class="lv-capitulo">${esc(f.capitulo)}</p>` : ''}${tit()}${f.autor ? `<p class="lv-autor-c">${esc(f.autor)}</p>` : ''}${ilus(f.esc)}<div class="lv-cuerpo">${todas((i, k) => (k === 0 ? 'cap' : ''))}</div><p class="lv-folio" aria-hidden="true">— 7 —</p></div>`,
      fabula: () => `<div class="lv-libro">${ilus(f.esc)}${tit()}${f.autor ? `<p class="lv-autor-c">${esc(f.autor)}</p>` : ''}<div class="lv-cuerpo">${todas(i => (ob(i).moraleja ? 'lv-moraleja' : ''), i => (ob(i).moraleja ? '<b class="lv-quien">Moraleja</b>' : ''))}</div></div>`,
      poema: () => (f.tipo === 'cancion'
        ? `<div class="lv-disco"><span class="lv-caratula">${ico('musica', 'grande')}</span><div>${tit()}<p class="lv-gris">${esc(f.autor || '')}${f.album ? ` · ${esc(f.album)}` : ''}</p><span class="lv-pista" aria-hidden="true"><i></i></span></div></div>`
        : `${tit('lv-tit lv-centro')}`) + `<div class="lv-estrofas">${todas(i => (ob(i).coro ? 'lv-coro' : ''), i => (ob(i).coro ? '<b class="lv-quien">Coro</b>' : ''))}</div>${f.tipo !== 'cancion' ? firma(f.autor) : ''}`,
      columna: () => `<header class="lv-cab"><span class="lv-kicker">${esc(f.seccion || 'Opinión')}</span></header><div class="lv-columnista">${ava(f.autor || 'Columnista', 'grande')}<div><b>${esc(f.autor || '')}</b><span class="lv-gris">${esc(f.cargo || '')}</span></div></div>${tit()}
        <div class="lv-cuerpo">${todas(i => (ob(i).cita ? 'lv-cita' : ''))}</div>`,
      debate: () => {
        const lados = f.lados || ['A favor', 'En contra'];
        return `<header class="lv-cab lv-centro"><span class="lv-kicker">Debate</span>${f.pregunta ? `<h3 class="lv-tit">${fmt(f.pregunta)}</h3>` : tit()}<div class="lv-bandos"><span class="b-a">${esc(lados[0])}</span><b>vs</b><span class="b-b">${esc(lados[1])}</span></div></header>
          <div class="lv-turnos">${todas(i => `lv-turno l-${ob(i).lado || 'm'}`, i => `<b class="lv-quien">${esc(ob(i).quien || (ob(i).lado === 'a' ? lados[0] : ob(i).lado === 'b' ? lados[1] : 'Moderación'))}</b>`)}</div>`;
      },
      discurso: () => `<header class="lv-atril"><svg viewBox="0 0 120 70" class="lv-podio" aria-hidden="true">${pa('M30 70 L38 30 H82 L90 70 Z', 's-p')}${r(34, 24, 52, 8, 's-a', 2)}${pa('M60 24 V8', 's-linea')}${c(60, 6, 4, 's-l')}${pa('M44 46 h32', 's-linea')}</svg>
        <div>${tit()}<p class="lv-gris">${esc(f.orador || '')}${f.ocasion ? ` · ${esc(f.ocasion)}` : ''}${f.lugar ? ` · ${esc(f.lugar)}` : ''}</p></div></header><div class="lv-cuerpo">${todas(i => (ob(i).acot ? 'lv-acot' : ''))}</div>`,
      chat: () => `<div class="lv-movil"><div class="lv-estado" aria-hidden="true"><span>9:41</span><span>●●● ▮</span></div><header class="lv-grupo">${ava(f.grupo || 'Grupo')}<div><b>${esc(f.grupo || t || 'Chat')}</b><span>${esc(f.miembros || '')}</span></div></header>
        <div class="lv-msjs">${f.fecha ? `<p class="lv-dia">${esc(f.fecha)}</p>` : ''}${todas(i => `lv-msj ${ob(i).quien && ob(i).quien === f.yo ? 'yo' : `t-${tono(ob(i).quien || '')}`}`,
          i => (ob(i).quien && ob(i).quien !== f.yo ? `<b class="lv-quien">${esc(ob(i).quien)}</b>` : ''), i => (ob(i).hora ? `<small class="lv-hora">${esc(ob(i).hora)}</small>` : ''))}</div></div>`,
      leyenda: () => `<div class="lv-pergamino">${f.region ? `<p class="lv-region">${esc(f.region)}</p>` : ''}${tit()}<span class="lv-orla" aria-hidden="true"></span>${ilus(f.esc)}<div class="lv-cuerpo">${todas((i, k) => (k === 0 ? 'cap' : ''))}</div><span class="lv-orla" aria-hidden="true"></span></div>`,
      dialogo: () => `<header class="lv-cab"><span class="lv-kicker">Diálogo</span>${tit()}${f.personajes ? `<p class="lv-reparto">${f.personajes.map(x => `<span>${esc(x)}</span>`).join('')}</p>` : ''}${f.lugar ? `<p class="lv-acot">${fmt(f.lugar)}</p>` : ''}</header>
        <div class="lv-guion">${todas(i => (ob(i).acot ? 'lv-acot' : 'lv-parla'), i => (ob(i).quien ? `<b class="lv-quien">${esc(ob(i).quien)}</b>` : ''))}</div>`,
      podcast: () => `<div class="lv-player"><span class="lv-caratula">${ico('micro', 'grande')}</span><div><p class="lv-gris">${esc(f.programa || 'Podcast')}${f.episodio ? ` · ${esc(f.episodio)}` : ''}</p>${tit()}
        <span class="lv-onda" aria-hidden="true">${Array.from({ length: 36 }, (_, k) => `<i style="--h:${20 + ((k * 37) % 70)}%"></i>`).join('')}</span><span class="lv-gris">${ico('play')}${esc(f.duracion || '')}</span></div></div>
        <p class="lv-kicker">Transcripción</p><div class="lv-trans">${todas('lv-linea', i => `${ob(i).min ? `<small class="lv-min">${esc(ob(i).min)}</small>` : ''}${ob(i).quien ? `<b class="lv-quien">${esc(ob(i).quien)}</b>` : ''}`)}</div>`,
      resenas: () => {
        const tx = f.textos || [{}, {}];
        return `${tit('lv-tit lv-centro')}<div class="lv-dos">${[0, 1].map(l => `<section class="lv-resena r-${l}"><header>${ava(tx[l]?.autor || `Reseña ${l + 1}`)}<div><b>${fmt(tx[l]?.titulo || `Reseña ${l + 1}`)}</b><span class="lv-gris">${esc(tx[l]?.autor || '')}${tx[l]?.medio ? ` · ${esc(tx[l].medio)}` : ''}</span>${estrellas(tx[l]?.estrellas)}</div></header>
          ${orden.filter(i => (ob(i).lado || 0) === l).map(i => P(i)).join('')}</section>`).join('')}</div>`;
      },
      'carta-editor': () => {
        const tx = f.textos || [{}, {}];
        return `<header class="lv-mancheta chica"><b>${esc(f.medio || 'El Diario Escolar')}</b><span>Cartas de los lectores</span></header>${tit()}<div class="lv-cartas">${[0, 1].map(l => `<section class="lv-carta c-${l}"><p class="lv-kicker">${l ? 'Responde la redacción' : 'Carta'}</p>${tx[l]?.titulo ? `<h4 class="lv-sub">${fmt(tx[l].titulo)}</h4>` : ''}
          ${orden.filter(i => (ob(i).lado || 0) === l).map(i => P(i)).join('')}${firma(tx[l]?.firma)}</section>`).join('')}</div>`;
      },
    };
    return `<article class="lv-doc lv-f-${forma}${o.clase ? ` ${o.clase}` : ''}" data-forma="${forma}" aria-label="${esc(NOMBRES[forma])}${d.titulo ? `: ${esc(crudo(d.titulo))}` : ''}">${F[forma]()}</article>`;
  }

  // ── piezas comunes de los juegos ──────────────────────────────────────────────────────────────────────────────────────
  const caja = (host, cls) => { const b = document.createElement('div'); b.className = `lv ${cls}`; host.appendChild(b); return b; };
  const zoom = () => (typeof zk === 'function' ? zk() : 1);
  const quieto = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fichaH = (i, html, cls = '') => `<button type="button" class="lv-ficha${cls ? ` ${cls}` : ''}" data-ficha="${i}">${html}</button>`;
  const metaH = (m, inner, cls = '', label = '') => `<span class="lv-meta-h${cls ? ` ${cls}` : ''}" data-meta="${m}" role="button" tabindex="0"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</span>`;
  // Arrastrar fichas (data-ficha) a metas (data-meta). El toque lo maneja cada juego con click.
  function arrastre(b, soltar) {
    let d = null, recien = false;
    const bajo = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const tt = el?.closest('[data-meta]'); return tt && b.contains(tt) ? tt : null; };
    const down = e => { const fi = e.target.closest('[data-ficha]'); if (!fi || b.dataset.lock || (e.button != null && e.button > 0)) return; d = { fi, id: e.pointerId, x: e.clientX, y: e.clientY, mov: false, g: null }; };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
        // Una asa arrastra toda su parte; el fantasma es una copia sin marcas.
        const base = d.fi.classList.contains('lv-asa') ? d.fi.closest('[data-meta]') || d.fi : d.fi;
        d.mov = true; d.g = base.cloneNode(true); d.g.classList.add('lv-fantasma'); d.g.querySelectorAll('[data-ficha],[data-meta]').forEach(x => { x.removeAttribute('data-ficha'); x.removeAttribute('data-meta'); }); d.g.removeAttribute('data-ficha'); d.g.removeAttribute('data-meta');
        d.g.style.width = `${Math.min(base.getBoundingClientRect().width / zoom(), 300)}px`;
        (b.closest('.lv-raiz') || document.body).appendChild(d.g); d.fi.classList.add('lv-alzada');
        try { d.fi.setPointerCapture(d.id); } catch (_) { /* sin captura también sirve */ }
      }
      if (!d.mov) return;
      e.preventDefault();
      d.g.style.left = `${e.clientX / (typeof zk === 'function' ? zk() : 1)}px`; d.g.style.top = `${e.clientY / (typeof zk === 'function' ? zk() : 1)}px`;
      const tt = bajo(e);
      b.querySelectorAll('.lv-sobre').forEach(x => x !== tt && x.classList.remove('lv-sobre'));
      if (tt && tt !== d.fi) tt.classList.add('lv-sobre');
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null;
      was.g?.remove(); was.fi.classList.remove('lv-alzada'); b.querySelectorAll('.lv-sobre').forEach(x => x.classList.remove('lv-sobre'));
      if (!was.mov) return;
      const tt = bajo(e);
      recien = true; setTimeout(() => { recien = false; }, 60);
      if (tt) soltar(+was.fi.dataset.ficha, +tt.dataset.meta, tt);
    };
    const key = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]:not(button)')) { e.preventDefault(); e.target.click(); } };
    b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('keydown', key);
    return { recien: () => recien, quita() { b.removeEventListener('pointerdown', down); b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); b.removeEventListener('keydown', key); } };
  }
  const enunciado = (cls, html) => (html ? `<div class="lv-tarjeta ${cls}">${html}</div>` : '');

  // Motor de fichas y metas. slots: una ficha por meta (fill[m] = ficha); cajas: muchas fichas por meta (en[ficha] = meta).
  // cfg = { tipo, fichas: [html], metas: n, auto?, pinta(st, h) → HTML, estado(st) → state, sol: state de la solución → st }
  function motor(host, cls, cfg, api) {
    const b = caja(host, cls), n = cfg.fichas.length;
    const st = cfg.tipo === 'slots' ? { fill: Array(cfg.metas).fill(-1) } : { en: Array(n).fill(-1) };
    let sel = null, locked = false, sol = null;
    const puesta = i => (cfg.tipo === 'slots' ? st.fill.indexOf(i) : st.en[i]);
    const put = (i, m) => {
      if (cfg.tipo === 'slots') { const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; st.fill[m] = i; } else st.en[i] = m;
    };
    const quitar = i => { if (cfg.tipo === 'slots') { const ya = st.fill.indexOf(i); if (ya >= 0) st.fill[ya] = -1; } else st.en[i] = -1; };
    const h = {
      ficha: (i, extra = '') => fichaH(i, cfg.fichas[i], [sel === i ? 'sel' : '', extra].filter(Boolean).join(' ')),
      banco: () => `<div class="lv-banco" aria-label="Fichas">${Array.from({ length: n }, (_, k) => (cfg.orden ? cfg.orden[k] : k)).filter(i => puesta(i) < 0).map(i => h.ficha(i)).join('') || '<span class="lv-vacio">Todas las fichas están puestas.</span>'}</div>`,
      meta: (m, vacio = '', extra = '', label = '') => {
        const dentro = cfg.tipo === 'slots' ? (st.fill[m] >= 0 ? h.ficha(st.fill[m], 'puesta') : vacio) : st.en.map((mm, i) => (mm === m ? h.ficha(i, 'puesta') : '')).join('') || vacio;
        const marca = locked && sol ? (cfg.tipo === 'slots' ? (st.fill[m] === sol.fill[m] ? ' bien' : ' mal') : '') : '';
        return metaH(m, dentro, `${cfg.tipo === 'slots' && st.fill[m] >= 0 ? 'llena' : ''}${marca} ${extra}`.trim(), label);
      },
      st, locked: () => locked,
    };
    const render = () => { b.innerHTML = cfg.pinta(st, h); if (locked) b.dataset.lock = '1'; };
    const listo = () => (cfg.listo ? cfg.listo(st) : cfg.tipo === 'slots' ? st.fill.every(x => x >= 0) : st.en.every(x => x >= 0));
    const cambio = () => { api.sfx?.tap?.(); render(); api.ready(listo()); };
    const dr = arrastre(b, (i, m) => { if (locked) return; put(i, m); sel = null; cambio(); });
    b.addEventListener('click', e => {
      if (locked || dr.recien()) return;
      const fi = e.target.closest('[data-ficha]'), me = e.target.closest('[data-meta]');
      if (fi) {
        const i = +fi.dataset.ficha;
        if (puesta(i) >= 0 && !(sel != null && me)) { quitar(i); sel = null; } else if (cfg.auto && cfg.tipo === 'slots' && st.fill.indexOf(-1) >= 0) { put(i, st.fill.indexOf(-1)); sel = null; } else sel = sel === i ? null : i;
        cambio(); return;
      }
      if (me) { const m = +me.dataset.meta; if (sel != null) { put(sel, m); sel = null; } else if (cfg.tipo === 'slots' && st.fill[m] >= 0) quitar(st.fill[m]); cambio(); }
    });
    render();
    return {
      loaded: Promise.resolve(),
      getState: () => cfg.estado(st),
      lock() { locked = true; sol = cfg.sol(); Object.assign(st, JSON.parse(JSON.stringify(sol))); render(); },
      destroy() { dr.quita(); b.remove(); },
      peek: () => ({ st, solve: cfg.sol() }),
    };
  }

  // ── lc-ritmo ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const PPM = { min: 120, max: 400, paso: 20 };
  const ajusta = v => Math.max(PPM.min, Math.min(PPM.max, Math.round((+v || 200) / PPM.paso) * PPM.paso));
  const eleccion = (p, extra) => ({
    errores: [{ si: (s, pp) => s?.pick != null && s.pick !== pp.answer, dice: (s, pp) => pp.porque?.[s?.pick] || extra, ej: pp => ({ pick: (pp.answer + 1) % pp.opciones.length, ppm: 200 }) }],
  });
  const ritmo = {
    ...eleccion(null, 'Esa respuesta no se apoya en lo que dice el texto. Prueba a leer más despacio y fíjate en la idea que se repite.'),
    grade: (s, p) => ({ ok: s?.pick === p.answer, solution: String(p.opciones[p.answer]) }),
    solve: p => ({ pick: p.answer, ppm: ajusta(p.ppm || 200) }),
    ajusta, PPM,
    create(host, p, api) {
      const us = unidades(p.doc), pal = us.map(u => Math.max(1, cuentaPal(u.t))), total = pal.reduce((a, x) => a + x, 0);
      const st = { pick: null, ppm: ajusta(p.ppm || (typeof S !== 'undefined' && S.ritmo) || 200) };
      let fase = 'listo', k = -1, tm = null, locked = false;
      const b = caja(host, 'lv-ritmo');
      b.innerHTML = `<div class="lv-mando" role="group" aria-label="Lectura guiada">
          <button type="button" class="lv-btn atras" aria-label="Frase anterior">${ico('play', 'giro')}</button>
          <button type="button" class="lv-btn principal juega" aria-label="Empezar">${ico('play')}<span>Empezar</span></button>
          <label class="lv-vel"><span>Velocidad <b class="lv-ppm">${st.ppm}</b> palabras por minuto</span><input type="range" min="${PPM.min}" max="${PPM.max}" step="${PPM.paso}" value="${st.ppm}" aria-label="Palabras por minuto"></label>
        </div><div class="lv-avance" aria-hidden="true"><i></i></div><div class="lv-texto">${doc(p.doc, { frases: true })}</div>
        <div class="lv-fin" hidden><p class="lv-dato" role="status"></p><p class="lv-q"></p><div class="lv-opts" role="radiogroup"></div><button type="button" class="lv-otra">Leer otra vez</button></div>`;
      const $ = s => b.querySelector(s), frs = [...b.querySelectorAll('.lv-texto .lv-fr')];
      const pinta = () => {
        frs.forEach((el, i) => { el.classList.toggle('ahora', i === k); el.classList.toggle('leida', k >= 0 && i < k); el.classList.toggle('falta', k >= 0 && i > k); });
        const jb = $('.juega');
        jb.innerHTML = fase === 'lee' ? `<svg viewBox="0 0 24 24" class="lv-ico" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg><span>Pausa</span>` : `${ico('play')}<span>${fase === 'listo' ? 'Empezar' : 'Seguir'}</span>`;
        jb.setAttribute('aria-label', fase === 'lee' ? 'Pausa' : 'Seguir leyendo');
        $('.lv-avance i').style.width = `${Math.round(100 * pal.slice(0, Math.max(0, k + (fase === 'fin' ? 1 : 0))).reduce((a, x) => a + x, 0) / total)}%`;
        if (k >= 0 && frs[k] && fase === 'lee') frs[k].scrollIntoView?.({ block: 'nearest', behavior: quieto() ? 'auto' : 'smooth' });
      };
      const opciones = () => {
        $('.lv-opts').innerHTML = p.opciones.map((o, i) => {
          const cc = locked ? (i === p.answer ? ' bien' : i === st.pick ? ' mal' : '') : i === st.pick ? ' sel' : '';
          return `<button type="button" class="lv-opt${cc}" role="radio" aria-checked="${i === st.pick}" data-i="${i}">${fmt(o)}</button>`;
        }).join('');
      };
      const termina = () => {
        clearTimeout(tm); fase = 'fin'; k = us.length;
        b.classList.add('plegado'); $('.lv-fin').hidden = false;
        $('.lv-dato').textContent = `Leíste ${total} palabras a ${st.ppm} palabras por minuto. Ahora, sin mirar:`;
        $('.lv-q').innerHTML = fmt(p.q); opciones(); pinta();
        if (typeof S !== 'undefined' && S) { S.ritmo = st.ppm; if (typeof save === 'function') try { save(); } catch (_) { /* guardar no es esencial */ } }
      };
      const paso = () => {
        clearTimeout(tm);
        if (fase !== 'lee') return;
        if (k >= us.length) { termina(); return; }
        pinta();
        tm = setTimeout(() => { k++; paso(); }, Math.max(600, (pal[k] / st.ppm) * 60000));
      };
      b.addEventListener('click', e => {
        if (locked) return;
        if (e.target.closest('.juega')) { if (fase === 'lee') { fase = 'pausa'; clearTimeout(tm); pinta(); } else if (fase !== 'fin') { if (k < 0) k = 0; fase = 'lee'; paso(); } api.sfx?.tap?.(); return; }
        if (e.target.closest('.atras')) { if (fase === 'fin') return; k = Math.max(0, k - 1); if (fase === 'lee') paso(); else { fase = fase === 'listo' ? 'pausa' : fase; pinta(); } return; }
        if (e.target.closest('.lv-otra')) { b.classList.remove('plegado'); $('.lv-fin').hidden = true; fase = 'pausa'; k = 0; pinta(); return; }
        const o = e.target.closest('.lv-opt');
        if (o) { st.pick = +o.dataset.i; api.sfx?.tap?.(); opciones(); api.ready(true); }
      });
      $('input[type=range]').addEventListener('input', e => { st.ppm = ajusta(e.target.value); $('.lv-ppm').textContent = st.ppm; if (fase === 'lee') paso(); });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ ...st }),
        lock() { locked = true; clearTimeout(tm); if (fase !== 'fin') termina(); opciones(); $('.lv-otra').hidden = true; b.dataset.lock = '1'; },
        destroy() { clearTimeout(tm); b.remove(); },
        peek: () => ({ fase, k, unidades: us.length, st, solve: p.answer, termina }),
      };
    },
  };

  // ── elegir con una ficha que se suelta en un solo hueco (lc-lupa, lc-vineta globo y falta) ──────────────────────────────
  const unaFicha = (cls, fichas, pinta, p, api, host) => motor(host, cls, {
    tipo: 'slots', metas: 1, auto: true, fichas, orden: mezcla(fichas.length, semilla(JSON.stringify(p).slice(0, 400))),
    pinta, estado: s => ({ pick: s.fill[0] >= 0 ? s.fill[0] : null }), sol: () => ({ fill: [p.answer] }),
  }, api);

  // ── lc-vineta ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const reordenar = {
    errores: [
      { si: (s, p) => Array.isArray(s?.orden) && s.orden[0] !== 0, dice: () => 'El texto no arranca así: busca la parte que presenta la situación sin depender de nada anterior.', ej: p => ({ orden: (p.doc?.partes || []).map((_, i) => i).reverse() }) },
      { si: (s, p) => Array.isArray(s?.orden) && s.orden[0] === 0 && s.orden.filter((x, i) => x !== i).length === 2, dice: () => 'Casi: dos partes están cambiadas. Busca las palabras que exigen algo antes (luego, por eso, al final, ella).', ej: p => { const n = (p.doc?.partes || []).length, o = Array.from({ length: n }, (_, i) => i); if (n > 2) [o[n - 1], o[n - 2]] = [o[n - 2], o[n - 1]]; return { orden: o }; } },
      { si: (s, p) => Array.isArray(s?.orden) && !s.orden.every((x, i) => x === i), dice: () => 'El orden todavía no cuenta la historia completa: sigue el tiempo y las causas de una parte a la siguiente.', ej: p => ({ orden: (p.doc?.partes || []).map((_, i) => i).reverse() }) },
    ],
    grade: (s, p) => ({ ok: Array.isArray(s?.orden) && s.orden.length === (p.doc?.partes || []).length && s.orden.every((x, i) => x === i), solution: partes(p.doc).map((tt, i) => `${i + 1}. ${tt.length > 60 ? `${tt.slice(0, 57)}…` : tt}`).join(' ') }),
    solve: p => ({ orden: (p.doc?.partes || []).map((_, i) => i) }),
    create(host, p, api, cls = 'lv-ordena', titulo = 'Toca dos partes para cambiarlas de lugar, o arrastra una sobre otra.') {
      const n = (p.doc?.partes || []).length, fijas = p.fija || [];
      let orden = desorden(n, semilla(partes(p.doc).join('|')), fijas), sel = null, locked = false;
      const b = caja(host, cls);
      const render = () => {
        b.innerHTML = `<p class="lv-ayuda">${titulo}</p>${doc(p.doc, {
          orden, clase: 'lv-movible',
          cp: i => [fijas.includes(i) ? 'fija' : '', sel === i ? 'sel' : '', locked ? 'bien' : ''].filter(Boolean).join(' '),
        }).replace(/(<(?:div|figure) class="(?:lv-p|lv-vin lv-p)[^"]*" data-p="(\d+)")([^>]*>)/g, (m, a, i, z) => (fijas.includes(+i) || locked ? m
          : `${a} data-meta="${i}" role="button" tabindex="0" aria-label="Parte en el lugar ${orden.indexOf(+i) + 1}"${z}<span class="lv-asa" data-ficha="${i}" aria-hidden="true"><svg viewBox="0 0 24 24" class="lv-ico"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg></span>`))}`;
        if (locked) b.dataset.lock = '1';
      };
      const cambia = (a, z) => { if (a === z || fijas.includes(a) || fijas.includes(z)) return; const ia = orden.indexOf(a), iz = orden.indexOf(z); [orden[ia], orden[iz]] = [orden[iz], orden[ia]]; api.sfx?.tap?.(); render(); api.ready(true); };
      const dr = arrastre(b, (a, z) => { if (!locked) { sel = null; cambia(a, z); } });
      b.addEventListener('click', e => {
        if (locked || dr.recien()) return;
        const el = e.target.closest('[data-meta]'); if (!el) return;
        const i = +el.dataset.meta;
        if (sel == null) { sel = i; render(); } else { const a = sel; sel = null; if (a === i) render(); else cambia(a, i); }
      });
      render(); api.ready(true);
      return {
        loaded: Promise.resolve(),
        getState: () => ({ orden: [...orden] }),
        lock() { locked = true; orden = orden.map((_, i) => i); render(); },
        destroy() { dr.quita(); b.remove(); },
        peek: () => ({ orden, solve: orden.map((_, i) => i) }),
      };
    },
  };
  const vinetaJ = {
    errores: [
      { si: (s, p) => p.modo === 'orden' && reordenar.errores.some(e => e.si(s, p)), dice: (s, p) => reordenar.errores.find(e => e.si(s, p)).dice(), ej: p => ({ orden: (p.doc?.partes || []).map((_, i) => i).reverse() }) },
      { si: (s, p) => p.modo === 'falta' && s?.pick != null && s.pick !== p.answer, dice: () => 'Esa viñeta no une lo que pasa antes con lo que pasa después: mira qué cambia entre las dos de los lados.', ej: p => ({ pick: ((p.answer ?? 0) + 1) % (p.opciones?.length || 2) }) },
      { si: (s, p) => p.modo !== 'orden' && p.modo !== 'falta' && s?.pick != null && s.pick !== p.answer, dice: () => 'Ese globo no encaja: mira la cara del personaje y lo que se responde en la viñeta siguiente.', ej: p => ({ pick: ((p.answer ?? 0) + 1) % (p.opciones?.length || 2) }) },
    ],
    grade: (s, p) => (p.modo === 'orden' ? reordenar.grade(s, p) : { ok: s?.pick === p.answer, solution: p.modo === 'falta' ? texto(p.opciones[p.answer]) : crudo(p.opciones[p.answer]) }),
    solve: p => (p.modo === 'orden' ? reordenar.solve(p) : { pick: p.answer }),
    create(host, p, api) {
      if (p.modo === 'orden') return reordenar.create(host, p, api, 'lv-vineta orden', 'Las viñetas se revolvieron. Toca dos para cambiarlas de lugar, o arrastra una sobre otra.');
      if (p.modo === 'falta') {
        const mini = v => `<span class="lv-mini">${doc({ forma: p.doc.forma, partes: [v] }, { clase: 'mini' }).replace(/<span class="lv-vin-n"[^>]*>\d+<\/span>/, '')}</span>`;
        return unaFicha('lv-vineta falta', p.opciones.map(mini), (st, h) => `<p class="lv-ayuda">Falta una viñeta. Arrastra (o toca) la que completa la historia.</p>${doc(p.doc, {
          reemplaza: i => (i === p.vineta ? `<figure class="lv-vin lv-hueco-vin">${h.meta(0, '<span class="lv-q-grande" aria-hidden="true">?</span><span>Suelta aquí la viñeta</span>', '', 'Viñeta que falta')}</figure>` : null),
        })}${h.locked() ? '' : h.banco()}`, p, api, host);
      }
      return unaFicha('lv-vineta globo', p.opciones.map(fmt), (st, h) => `<p class="lv-ayuda">Un globo quedó vacío. Arrastra (o toca) lo que dice el personaje.</p>${doc(p.doc, {
        globo: (i, j) => (i === p.vineta && j === p.globo ? h.meta(0, '<span class="lv-vacio">…</span>', 'en-globo', 'Globo vacío') : null),
      })}${h.locked() ? '' : h.banco()}`, p, api, host);
    },
  };

  // ── marcar unidades del texto (lc-evidencia, lc-tijera, lc-detective) ─────────────────────────────────────────────────
  function marcador(host, cls, p, api, o) {
    const b = caja(host, cls), porParte = p.unidad === 'parte';
    const st = { marcas: [], pick: null }; let locked = false;
    const buenas = ref(p.doc, p[o.campo], p.unidad);
    const render = () => {
      const clase = n => { const m = st.marcas.includes(n); if (!locked) return m ? o.on : ''; return [m ? o.on : '', buenas.includes(n) ? 'bien' : m ? 'mal' : ''].filter(Boolean).join(' '); };
      b.innerHTML = `${o.arriba ? o.arriba(st, locked) : ''}<div class="lv-texto">${doc(p.doc, porParte ? { tocaParte: !locked, cp: clase } : { frases: true, toca: !locked, fr: clase })}</div>${o.abajo ? o.abajo(st, locked) : ''}`;
      if (locked) b.dataset.lock = '1';
    };
    b.addEventListener('click', e => {
      if (locked) return;
      const opt = e.target.closest('.lv-opt');
      if (opt) { st.pick = +opt.dataset.i; api.sfx?.tap?.(); render(); api.ready(o.listo(st)); return; }
      const el = e.target.closest(porParte ? '[data-p]' : '[data-f]');
      if (!el || !b.querySelector('.lv-texto').contains(el)) return;
      const n = +(porParte ? el.dataset.p : el.dataset.f);
      st.marcas = st.marcas.includes(n) ? st.marcas.filter(x => x !== n) : [...st.marcas, n].sort((a, c2) => a - c2);
      api.sfx?.tap?.(); render(); api.ready(o.listo(st));
    });
    b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]:not(button)')) { e.preventDefault(); e.target.click(); } });
    render();
    return {
      loaded: Promise.resolve(),
      getState: () => o.estado(st),
      lock() { locked = true; render(); },
      destroy() { b.remove(); },
      peek: () => ({ st, solve: buenas }),
    };
  }
  const textoRef = (p, campo) => { const us = lista(p.doc, p.unidad), i = ref(p.doc, p[campo], p.unidad)[0]; return i == null ? '' : us[i].t; };
  const evidencia = {
    errores: [
      { si: (s, p) => (s?.marcas || []).some(n => !ref(p.doc, p.prueban, p.unidad).includes(n)), dice: () => 'Marcaste algo que habla del tema pero no prueba la afirmación: pregúntate si, sin esa frase, la afirmación perdería apoyo.', ej: p => { const b = ref(p.doc, p.prueban, p.unidad), n = lista(p.doc, p.unidad).length; return { marcas: ordenado([...b, Array.from({ length: n }, (_, i) => i).find(i => !b.includes(i))]) }; } },
      { si: (s, p) => ref(p.doc, p.prueban, p.unidad).some(n => !(s?.marcas || []).includes(n)), dice: () => 'Falta al menos una frase que también la prueba: revisa todo el texto, no solo el primer párrafo.', ej: p => ({ marcas: ref(p.doc, p.prueban, p.unidad).slice(1) }) },
    ],
    grade: (s, p) => ({ ok: igualSet(ordenado(s?.marcas), ref(p.doc, p.prueban, p.unidad)), solution: ref(p.doc, p.prueban, p.unidad).map(i => `«${lista(p.doc, p.unidad)[i].t}»`).join(' ') }),
    solve: p => ({ marcas: ref(p.doc, p.prueban, p.unidad) }),
    create: (host, p, api) => marcador(host, 'lv-evidencia', p, api, {
      campo: 'prueban', on: 'marca', listo: st => st.marcas.length > 0, estado: st => ({ marcas: [...st.marcas] }),
      arriba: () => enunciado('lv-afirma', `<span class="lv-kicker">Afirmación</span><p>${fmt(p.afirmacion)}</p><small>Toca las frases del texto que la prueban: todas y solo esas.</small>`),
    }),
  };
  const tijera = {
    errores: [
      { si: (s, p) => (s?.tachadas || []).some(n => !ref(p.doc, p.sobran, p.unidad).includes(n)), dice: () => 'Cortaste una idea que el resumen necesita: sin ella, ¿se entiende todavía de qué trata el texto?', ej: p => { const b = ref(p.doc, p.sobran, p.unidad), n = lista(p.doc, p.unidad).length; return { tachadas: ordenado([...b, Array.from({ length: n }, (_, i) => i).find(i => !b.includes(i))]) }; } },
      { si: (s, p) => ref(p.doc, p.sobran, p.unidad).some(n => !(s?.tachadas || []).includes(n)), dice: () => 'Todavía sobra algo: los ejemplos, las repeticiones y los detalles no van en un resumen.', ej: p => ({ tachadas: ref(p.doc, p.sobran, p.unidad).slice(1) }) },
    ],
    grade: (s, p) => ({ ok: igualSet(ordenado(s?.tachadas), ref(p.doc, p.sobran, p.unidad)), solution: lista(p.doc, p.unidad).filter((_, i) => !ref(p.doc, p.sobran, p.unidad).includes(i)).map(u => u.t).join(' ') }),
    solve: p => ({ tachadas: ref(p.doc, p.sobran, p.unidad) }),
    create: (host, p, api) => marcador(host, 'lv-tijera', p, api, {
      campo: 'sobran', on: 'tacha', listo: st => st.marcas.length > 0, estado: st => ({ tachadas: [...st.marcas] }),
      arriba: () => enunciado('lv-afirma', `${ico('tijera', 'grande')}<p>Toca lo que sobra para que quede el resumen: ejemplos, repeticiones y detalles.</p>`),
      abajo: st => { const us = lista(p.doc, p.unidad), q = us.filter((_, i) => !st.marcas.includes(i)); return `<p class="lv-contador" aria-live="polite">Queda un resumen de ${cuentaPal(q.map(u => u.t).join(' '))} palabras (de ${cuentaPal(us.map(u => u.t).join(' '))}).</p>`; },
    }),
  };
  const opcionesH = (ops, pick, locked, answer) => `<div class="lv-opts" role="radiogroup">${ops.map((o, i) => `<button type="button" class="lv-opt${locked ? (i === answer ? ' bien' : i === pick ? ' mal' : '') : i === pick ? ' sel' : ''}" role="radio" aria-checked="${i === pick}" data-i="${i}">${fmt(o)}</button>`).join('')}</div>`;
  const detective = {
    errores: [
      { si: (s, p) => s?.pick != null && s.pick !== p.answer, dice: (s, p) => p.porque?.[s.pick] || 'Esa conclusión va más allá de las pistas: elige la que se sigue de lo que marcaste, sin inventar nada.', ej: p => ({ marcas: ref(p.doc, p.pistas, p.unidad), pick: (p.answer + 1) % p.conclusiones.length }) },
      { si: (s, p) => ref(p.doc, p.pistas, p.unidad).some(n => !(s?.marcas || []).includes(n)), dice: () => 'Falta marcar al menos una pista que sostiene la conclusión: un detective anota todas las que usa.', ej: p => ({ marcas: ref(p.doc, p.pistas, p.unidad).slice(1), pick: p.answer }) },
      { si: (s, p) => (s?.marcas || []).length > ref(p.doc, p.pistas, p.unidad).length + (p.holgura ?? 1), dice: () => 'Marcaste frases que no son pistas de nada: quédate con las que de verdad llevan a la conclusión.', ej: p => ({ marcas: lista(p.doc, p.unidad).map((_, i) => i), pick: p.answer }) },
    ],
    grade: (s, p) => { const b = ref(p.doc, p.pistas, p.unidad), m = ordenado(s?.marcas); return { ok: s?.pick === p.answer && b.every(n => m.includes(n)) && m.length <= b.length + (p.holgura ?? 1), solution: `${crudo(p.conclusiones[p.answer])} Pistas: ${b.map(i => `«${lista(p.doc, p.unidad)[i].t}»`).join(' ')}` }; },
    solve: p => ({ marcas: ref(p.doc, p.pistas, p.unidad), pick: p.answer }),
    create: (host, p, api) => marcador(host, 'lv-detective', p, api, {
      campo: 'pistas', on: 'pista', listo: st => st.marcas.length > 0 && st.pick != null, estado: st => ({ marcas: [...st.marcas], pick: st.pick }),
      arriba: () => enunciado('lv-afirma', `${ico('lupa', 'grande')}<p>Toca las pistas en el texto. Después elige la conclusión que esas pistas sostienen.</p>`),
      abajo: (st, locked) => `<div class="lv-libreta"><p class="lv-kicker">${ico('lupa')}Pistas marcadas: ${st.marcas.length}</p><p class="lv-q">¿Qué se puede concluir?</p>${opcionesH(p.conclusiones, st.pick, locked, p.answer)}</div>`,
    }),
  };

  // ── lc-puente ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const RELICO = { causa: 'M20 12H4M10 6l-6 6 6 6', consecuencia: 'M4 12h16M14 6l6 6-6 6', contraste: 'M4 8h12l-3-3M20 16H8l3 3', adicion: 'M12 5v14M5 12h14', ejemplo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v.01M12 11v6', tiempo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', condicion: 'M9 9a3 3 0 1 1 4 2.8c-1 .5-1 1.2-1 2.2M12 17v.01', otra: 'M5 12h14' };
  const relH = cc => { const k = relacion(cc); return `<span class="lv-rel r-${k}"><svg viewBox="0 0 24 24" class="lv-ico" aria-hidden="true"><path d="${RELICO[k]}"/></svg>${REL_NOMBRE[k]}</span>`; };
  const puente = {
    errores: [
      { si: (s, p) => huecosDe(p.doc).some((h, i) => s?.fill?.[i] != null && relacion(s.fill[i]) !== relacion(h)), dice: () => 'Una unión pide otra relación: mira si lo que sigue es una causa, una consecuencia, un contraste o algo que se suma.', ej: p => { const hs = huecosDe(p.doc), o = (p.extra || []).find(x => relacion(x) !== relacion(hs[0])); return { fill: hs.map((h, i) => (i === 0 && o ? o : h)) }; } },
      { si: (s, p) => huecosDe(p.doc).some((h, i) => s?.fill?.[i] != null && norm(s.fill[i]) !== norm(h)), dice: () => 'La relación va bien, pero esa palabra no encaja en la frase: revisa la puntuación y lo que va justo antes y después.', ej: p => { const hs = huecosDe(p.doc), o = (p.extra || []).find(x => relacion(x) === relacion(hs[0]) && norm(x) !== norm(hs[0])); return { fill: hs.map((h, i) => (i === 0 && o ? o : h)) }; } },
    ],
    grade: (s, p) => { const hs = huecosDe(p.doc); return { ok: hs.length > 0 && hs.every((h, i) => norm(s?.fill?.[i] ?? '') === norm(h)), solution: hs.join(' · ') }; },
    solve: p => ({ fill: huecosDe(p.doc) }),
    create(host, p, api) {
      const hs = huecosDe(p.doc), fichas = [...hs, ...(p.extra || [])];
      return motor(host, 'lv-puente', {
        tipo: 'slots', metas: hs.length, auto: true, fichas: fichas.map(esc), orden: mezcla(fichas.length, semilla(hs.join('|'))),
        pinta: (st, h) => `<p class="lv-ayuda">Arrastra (o toca) el conector que va en cada unión. Debajo se dibuja la relación que crea.</p>${doc(p.doc, {
          hueco: k => `<span class="lv-union">${h.meta(k, '<span class="lv-vacio">conector</span>', '', `Unión ${k + 1}`)}${st.fill[k] >= 0 ? relH(fichas[st.fill[k]]) : ''}</span>`,
        })}${h.locked() ? '' : h.banco()}`,
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fichas[i] : null)) }), sol: () => ({ fill: hs.map((_, i) => i) }),
      }, api);
    },
  };

  // ── lc-titular ────────────────────────────────────────────────────────────────────────────────────────────────────────
  const titular = {
    errores: [
      { si: (s, p) => p.answer.length === 2 && s?.fill?.[0] === p.answer[1] && s?.fill?.[1] === p.answer[0], dice: () => 'Las piezas sirven, pero están cruzadas: primero va de qué se habla y luego lo que se dice de eso.', ej: p => ({ fill: [...p.answer].reverse() }) },
      { si: (s, p) => (s?.fill || []).some(x => (p.detalles || []).includes(x)), dice: () => 'Elegiste un detalle: el titular habla de todo el texto, no de un solo dato o ejemplo.', ej: p => ({ fill: p.answer.map((x, i) => (i === p.answer.length - 1 && p.detalles?.[0] ? p.detalles[0] : x)) }) },
      { si: (s, p) => p.answer.some((x, i) => s?.fill?.[i] !== x), dice: () => 'Ese titular no recoge la idea de todo el texto: lee el título, la primera y la última frase y busca lo que se repite.', ej: p => ({ fill: p.answer.map((x, i) => (i === 0 && p.extra?.[0] ? p.extra[0] : x)) }) },
    ],
    grade: (s, p) => ({ ok: p.answer.every((x, i) => s?.fill?.[i] === x), solution: p.answer.join(' ') }),
    solve: p => ({ fill: [...p.answer] }),
    create(host, p, api) {
      const fichas = [...p.answer, ...(p.extra || [])], cas = p.casillas || ['Tema', 'Qué se dice'];
      return motor(host, 'lv-titular', {
        tipo: 'slots', metas: p.answer.length, auto: true, fichas: fichas.map(fmt), orden: mezcla(fichas.length, semilla(p.answer.join('|'))),
        pinta: (st, h) => `${p.doc ? `<div class="lv-texto">${doc(p.doc)}</div>` : ''}<div class="lv-portadilla"><p class="lv-kicker">${esc(p.rotulo || 'Arma el titular')}</p><div class="lv-casillas">${p.answer.map((_, m) => `<div class="lv-casilla">${h.meta(m, '<span class="lv-vacio">…</span>', '', cas[m] || `Casilla ${m + 1}`)}<small>${esc(cas[m] || '')}</small></div>`).join('')}</div></div>${h.locked() ? '' : h.banco()}`,
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fichas[i] : null)) }), sol: () => ({ fill: p.answer.map((_, i) => i) }),
      }, api);
    },
  };

  // ── lc-balanza ────────────────────────────────────────────────────────────────────────────────────────────────────────
  const EFECTOS = ['fortalece', 'debilita', 'neutro'], EF_NOMBRE = ['Fortalece', 'Debilita', 'No afecta'];
  const balanza = {
    errores: [
      { si: (s, p) => p.datos.some((d, i) => d.efecto === 'neutro' && s?.pos?.[i] && s.pos[i] !== 'neutro'), dice: () => 'Uno de los datos habla del tema pero no toca la tesis: aunque fuera cierto, no la hace más ni menos creíble.', ej: p => ({ pos: p.datos.map(d => (d.efecto === 'neutro' ? 'fortalece' : d.efecto)) }) },
      { si: (s, p) => p.datos.some((d, i) => d.efecto !== 'neutro' && s?.pos?.[i] && s.pos[i] !== d.efecto && s.pos[i] !== 'neutro'), dice: () => 'Hay un dato en el platillo contrario: pregúntate si, de ser cierto, la tesis queda más creíble o menos.', ej: p => ({ pos: p.datos.map(d => (d.efecto === 'fortalece' ? 'debilita' : d.efecto === 'debilita' ? 'fortalece' : d.efecto)) }) },
      { si: (s, p) => p.datos.some((d, i) => s?.pos?.[i] !== d.efecto), dice: () => 'Algún dato que sí mueve la tesis quedó como si no la afectara: relee la tesis y compárala con el dato.', ej: p => ({ pos: p.datos.map(d => (d.efecto === 'neutro' ? d.efecto : 'neutro')) }) },
    ],
    grade: (s, p) => ({ ok: p.datos.every((d, i) => s?.pos?.[i] === d.efecto), solution: p.datos.map(d => `${EF_NOMBRE[EFECTOS.indexOf(d.efecto)]}: ${crudo(d.t)}`).join(' · ') }),
    solve: p => ({ pos: p.datos.map(d => d.efecto) }),
    create(host, p, api) {
      return motor(host, 'lv-balanza', {
        tipo: 'cajas', metas: 3, fichas: p.datos.map(d => fmt(d.t)), orden: mezcla(p.datos.length, semilla(p.tesis)),
        pinta: (st, h) => {
          const nF = st.en.filter(x => x === 0).length, nD = st.en.filter(x => x === 1).length, ang = Math.max(-16, Math.min(16, (nD - nF) * 6));
          const plato = (x, k) => `<g class="lv-plato" style="transform:translate(${x}px,${k}px)">${pa('M-34 0 h68 l-10 12 h-48 Z', 's-plato')}${pa('M-30 0 L0 -34 L30 0', 's-hilo')}</g>`;
          const dy = Math.sin(ang * Math.PI / 180) * 90;
          return `${p.doc ? `<div class="lv-texto">${doc(p.doc)}</div>` : ''}<div class="lv-tesis"><span class="lv-kicker">Tesis</span><p>${fmt(p.tesis)}</p></div>
            <svg viewBox="0 0 320 120" class="lv-fiel" aria-hidden="true">${pa('M160 112 V30 M138 112 h44', 's-poste')}<g style="transform:rotate(${ang}deg);transform-origin:160px 30px;transition:transform var(--mk-medio, .3s)">${pa('M70 30 H250', 's-brazo')}${c(160, 30, 6, 's-eje')}</g>
            ${plato(70, 64 - dy)}${plato(250, 64 + dy)}<text x="70" y="${100 - dy}" class="s-rot">+ ${nF}</text><text x="250" y="${100 + dy}" class="s-rot">− ${nD}</text></svg>
            <div class="lv-cajas">${EFECTOS.map((e, m) => `<div class="lv-caja c-${e}"><b>${EF_NOMBRE[m]}</b>${h.meta(m, '<span class="lv-vacio">Suelta aquí</span>', 'lv-zona', EF_NOMBRE[m])}</div>`).join('')}</div>${h.locked() ? '' : h.banco()}`;
        },
        estado: st => ({ pos: st.en.map(m => (m >= 0 ? EFECTOS[m] : null)) }), sol: () => ({ en: p.datos.map(d => EFECTOS.indexOf(d.efecto)) }),
      }, api);
    },
  };

  // ── lc-voces ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const voces = {
    errores: [{ si: (s, p) => p.citas.some((cc, i) => s?.asig?.[i] !== cc.de), dice: () => 'Una cita está con quien no la dijo: mira las comillas, los dos puntos y el verbo que la presenta (afirma, cuenta, critica).', ej: p => ({ asig: p.citas.map((cc, i) => (i === 0 ? (cc.de + 1) % p.voces.length : cc.de)) }) }],
    grade: (s, p) => ({ ok: p.citas.every((cc, i) => s?.asig?.[i] === cc.de), solution: p.citas.map(cc => `${p.voces[cc.de].nombre}: «${crudo(cc.t)}»`).join(' · ') }),
    solve: p => ({ asig: p.citas.map(cc => cc.de) }),
    create(host, p, api) {
      return motor(host, 'lv-voces', {
        tipo: 'cajas', metas: p.voces.length, fichas: p.citas.map(cc => `«${fmt(cc.t)}»`), orden: mezcla(p.citas.length, semilla(p.citas.map(cc => cc.t).join('|'))),
        pinta: (st, h) => `${p.doc ? `<div class="lv-texto">${doc(p.doc)}</div>` : ''}<p class="lv-ayuda">Arrastra (o toca) cada cita hasta quien la dice.</p><div class="lv-quienes">${p.voces.map((v, m) => `<div class="lv-voz">${ava(v.nombre)}<div><b>${esc(v.nombre)}</b>${v.rol ? `<span class="lv-rol">${esc(v.rol)}</span>` : ''}</div>${h.meta(m, '<span class="lv-vacio">Suelta aquí sus palabras</span>', 'lv-zona', v.nombre)}</div>`).join('')}</div>${h.locked() ? '' : h.banco()}`,
        estado: st => ({ asig: st.en.map(m => (m >= 0 ? m : null)) }), sol: () => ({ en: p.citas.map(cc => cc.de) }),
      }, api);
    },
  };

  // ── lc-lupa ───────────────────────────────────────────────────────────────────────────────────────────────────────────
  const lupa = {
    errores: [{ si: (s, p) => s?.pick != null && s.pick !== p.answer, dice: (s, p) => p.porque?.[s.pick] || 'Ese significado existe, pero aquí no encaja: relee la frase con él y mira si conserva el sentido de lo que viene antes y después.', ej: p => ({ pick: (p.answer + 1) % p.opciones.length }) }],
    grade: (s, p) => ({ ok: s?.pick === p.answer, solution: `${p.palabra}: ${crudo(p.opciones[p.answer])}` }),
    solve: p => ({ pick: p.answer }),
    create(host, p, api) {
      const marca = h => { let hecho = false; return h.replace(new RegExp(`(>[^<]*?)(${p.palabra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i'), (m, a, w) => { if (hecho) return m; hecho = true; return `${a}<mark class="lv-pal">${w}</mark>`; }); };
      const [antes, despues] = (() => { const i = p.frase.toLowerCase().indexOf(p.palabra.toLowerCase()); return i < 0 ? [p.frase + ' ', ''] : [p.frase.slice(0, i), p.frase.slice(i + p.palabra.length)]; })();
      return unaFicha('lv-lupa', p.opciones.map(fmt), (st, h) => `${p.doc ? `<div class="lv-texto">${marca(doc(p.doc))}</div>` : ''}
        <div class="lv-lente"><svg viewBox="0 0 24 24" class="lv-ico lupa-g" aria-hidden="true"><path d="${ICONOS.lupa}"/></svg><p class="lv-frase">${fmt(antes)}<mark class="lv-pal">${esc(p.palabra)}</mark>${fmt(despues)}</p>
        <p class="lv-relee"><span class="lv-kicker">Se lee así</span>${fmt(antes)}${h.meta(0, '<span class="lv-vacio">suelta un significado</span>', 'en-frase', 'Significado')}${fmt(despues)}</p></div>${h.locked() ? '' : h.banco()}`, p, api, host);
    },
  };

  // ── lc-esquema ────────────────────────────────────────────────────────────────────────────────────────────────────────
  const esquema = {
    errores: [
      { si: (s, p) => p.answer.filter((x, i) => s?.fill?.[i] !== x).length === 2 && p.answer.every(x => (s?.fill || []).includes(x)), dice: () => 'Dos funciones están cruzadas: lee la primera y la última frase de cada parte y pregúntate qué hace (presenta, explica, da un ejemplo, concluye).', ej: p => { const f = [...p.answer]; [f[0], f[1]] = [f[1], f[0]]; return { fill: f }; } },
      { si: (s, p) => p.answer.some((x, i) => s?.fill?.[i] !== x), dice: () => 'Alguna parte quedó con una función que no cumple: fíjate en para qué está ese párrafo, no solo en de qué habla.', ej: p => ({ fill: p.answer.map((x, i) => (i === 0 && p.extra?.[0] ? p.extra[0] : x)) }) },
    ],
    grade: (s, p) => ({ ok: p.answer.every((x, i) => s?.fill?.[i] === x), solution: p.casillas.map((cc, i) => `${cc.rotulo || `Parte ${cc.parte + 1}`}: ${p.answer[i]}`).join(' · ') }),
    solve: p => ({ fill: [...p.answer] }),
    create(host, p, api) {
      const fichas = [...new Set([...p.answer, ...(p.extra || [])])], ts = partes(p.doc);
      const corto = s => { const w = s.split(/\s+/); return w.length > 9 ? `${w.slice(0, 9).join(' ')}…` : s; };
      return motor(host, 'lv-esquema', {
        tipo: 'slots', metas: p.casillas.length, auto: true, fichas: fichas.map(fmt), orden: mezcla(fichas.length, semilla(p.answer.join('|'))),
        pinta: (st, h) => `<div class="lv-texto">${doc(p.doc, { cp: i => `num n${i + 1}` })}</div><div class="lv-mapa"><p class="lv-raiz-m">${fmt(p.doc?.titulo || 'El texto')}</p><div class="lv-ramas">${p.casillas.map((cc, m) => `<div class="lv-rama"><b>${esc(cc.rotulo || `Párrafo ${cc.parte + 1}`)}</b><small>${esc(corto(ts[cc.parte] || ''))}</small>${h.meta(m, '<span class="lv-vacio">¿qué hace?</span>', '', `Función de ${cc.rotulo || `la parte ${cc.parte + 1}`}`)}</div>`).join('')}</div></div>${h.locked() ? '' : h.banco()}`,
        estado: st => ({ fill: st.fill.map(i => (i >= 0 ? fichas[i] : null)) }), sol: () => ({ fill: p.answer.map(x => fichas.indexOf(x)) }),
      }, api);
    },
  };

  const ordena = { ...reordenar, create: (host, p, api) => reordenar.create(host, p, api) };
  const JUEGOS = { 'lc-ritmo': ritmo, 'lc-vineta': vinetaJ, 'lc-evidencia': evidencia, 'lc-puente': puente, 'lc-titular': titular, 'lc-balanza': balanza,
    'lc-voces': voces, 'lc-ordena': ordena, 'lc-detective': detective, 'lc-tijera': tijera, 'lc-lupa': lupa, 'lc-esquema': esquema };

  // La respuesta buena en texto corto (para comprobar que la pista no la regala).
  function respuesta(juego, p) {
    switch (juego) {
      case 'lc-ritmo': case 'lc-lupa': return crudo(p.opciones[p.answer]);
      case 'lc-detective': return crudo(p.conclusiones[p.answer]);
      case 'lc-vineta': return p.modo === 'orden' ? texto(p.doc?.partes?.[0]) : p.modo === 'falta' ? texto(p.opciones[p.answer]) : crudo(p.opciones[p.answer]);
      case 'lc-ordena': return texto(p.doc?.partes?.[0]);
      case 'lc-evidencia': return textoRef(p, 'prueban');
      case 'lc-tijera': return textoRef(p, 'sobran');
      case 'lc-puente': return huecosDe(p.doc).slice().sort((a, b) => b.length - a.length)[0] || '';
      case 'lc-titular': return p.answer.join(' ');
      case 'lc-balanza': return crudo((p.datos.find(d => d.efecto !== 'neutro') || p.datos[0]).t);
      case 'lc-voces': return crudo(p.citas[0].t);
      case 'lc-esquema': return p.answer[0];
      default: return '';
    }
  }

  return { FORMAS, NOMBRES, doc, escena, texto, partes, palabras, cuentaPal, unidades, frasesDe, ref, huecosDe, RELACIONES, relacion, respuesta, JUEGOS, ICONOS, ico, LUGARES, COSAS, desorden, mezcla };
})();

for (const [k, v] of Object.entries(LC.JUEGOS)) GAMES[k] = v;
